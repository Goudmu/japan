import { NextResponse } from 'next/server';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import {
  getVoiceOption,
  type DialogTurnInput,
  type TTSVoiceOption,
} from '@/lib/tts-voices';

const DEFAULT_GEMINI_TTS_MODEL = 'gemini-3.8-flash-tts';
const MAX_TEXT_LENGTH = 500;
const MAX_DIALOG_LINES = 20;
const MAX_DIALOG_TOTAL_CHARS = 2000;
const MAX_CACHE_ENTRIES = 300;
const GEMINI_TIMEOUT_MS = 20000;

interface CachedAudio {
  data: Uint8Array;
  contentType: string;
  provider: 'elevenlabs' | 'gemini' | 'edge';
}

interface ElevenLabsVoiceMeta {
  voice_id: string;
  gender: 'female' | 'male' | 'unknown';
  isJapanese: boolean;
}

let cachedElevenLabsVoices: ElevenLabsVoiceMeta[] | null = null;

async function getElevenLabsVoices(
  apiKey: string
): Promise<ElevenLabsVoiceMeta[]> {
  if (cachedElevenLabsVoices && cachedElevenLabsVoices.length > 0) {
    return cachedElevenLabsVoices;
  }
  const res = await fetch('https://api.elevenlabs.io/v1/voices', {
    headers: { 'xi-api-key': apiKey },
  });
  if (!res.ok) {
    throw new Error(`ElevenLabs /v1/voices HTTP ${res.status}`);
  }
  const data = (await res.json()) as {
    voices?: Array<{
      voice_id?: string;
      name?: string;
      labels?: Record<string, string>;
    }>;
  };
  const list: ElevenLabsVoiceMeta[] = [];
  for (const v of data.voices ?? []) {
    if (!v.voice_id) continue;
    const genderRaw = (v.labels?.gender || '').toLowerCase();
    const accentRaw = `${v.labels?.accent || ''} ${v.labels?.language || ''} ${v.name || ''}`.toLowerCase();
    const gender: ElevenLabsVoiceMeta['gender'] = genderRaw.includes('female')
      ? 'female'
      : genderRaw.includes('male')
        ? 'male'
        : 'unknown';
    list.push({
      voice_id: v.voice_id,
      gender,
      isJapanese: accentRaw.includes('japan') || accentRaw.includes('ja'),
    });
  }
  cachedElevenLabsVoices = list;
  return list;
}

function pickElevenLabsVoiceId(
  voices: ElevenLabsVoiceMeta[],
  targetGender: 'female' | 'male',
  excludeId?: string
): string | null {
  if (voices.length === 0) return null;
  const ranked = [...voices].sort((a, b) => {
    const score = (v: ElevenLabsVoiceMeta) =>
      (v.gender === targetGender ? 100 : 0) +
      (v.isJapanese ? 30 : 0) +
      (excludeId && v.voice_id === excludeId ? -50 : 0);
    return score(b) - score(a);
  });
  return ranked[0]?.voice_id ?? null;
}

async function synthesizeElevenLabsDialog(
  lines: DialogTurnInput[],
  speakerA: TTSVoiceOption,
  speakerB: TTSVoiceOption,
  apiKey: string,
  modelId: string
): Promise<Buffer> {
  const voices = await getElevenLabsVoices(apiKey);
  const voiceIdA = pickElevenLabsVoiceId(voices, speakerA.gender);
  const voiceIdB = pickElevenLabsVoiceId(
    voices,
    speakerB.gender,
    voiceIdA ?? undefined
  );
  if (!voiceIdA || !voiceIdB) {
    throw new Error('No ElevenLabs voices available');
  }

  const buffers: Buffer[] = [];
  for (const line of lines) {
    const voiceId = line.speaker === 'A' ? voiceIdA : voiceIdB;
    const endpoint = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_64`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
      },
      body: JSON.stringify({
        text: line.text,
        model_id: modelId,
        voice_settings: {
          stability: 0.65,
          similarity_boost: 0.78,
          speed: 0.92,
        },
      }),
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(
        `ElevenLabs HTTP ${res.status}: ${errText.slice(0, 180)}`
      );
    }
    const chunk = Buffer.from(await res.arrayBuffer());
    if (chunk.length > 0) buffers.push(chunk);
  }
  if (buffers.length === 0) {
    throw new Error('ElevenLabs returned empty audio');
  }
  return Buffer.concat(buffers);
}

// In-memory LRU cache on the server so repeated Japanese phrases & dialogs return instantly
const audioCache = new Map<string, CachedAudio>();

function getCachedAudio(key: string): CachedAudio | undefined {
  const hit = audioCache.get(key);
  if (hit) {
    audioCache.delete(key);
    audioCache.set(key, hit);
  }
  return hit;
}

function setCachedAudio(key: string, entry: CachedAudio): void {
  if (audioCache.has(key)) {
    audioCache.delete(key);
  } else if (audioCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = audioCache.keys().next().value;
    if (oldestKey !== undefined) {
      audioCache.delete(oldestKey);
    }
  }
  audioCache.set(key, entry);
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizeRate(rawRate: string | null, fallback: string): string {
  if (!rawRate) return fallback;
  const trimmed = rawRate.trim();
  if (/^[+-]?\d{1,2}%$/.test(trimmed)) {
    return trimmed;
  }
  return fallback;
}

/**
 * Wrap raw 16-bit signed little-endian mono PCM into a standard RIFF WAV container.
 */
function pcmToWav(pcm: Buffer, sampleRate = 24000, channels = 1, bitsPerSample = 16): Buffer {
  const byteRate = (sampleRate * channels * bitsPerSample) / 8;
  const blockAlign = (channels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);

  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16); // Subchunk1Size (PCM)
  header.writeUInt16LE(1, 20); // AudioFormat (1 = PCM)
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcm.length, 40);

  return Buffer.concat([header, pcm]);
}

function extractAudioFromGeminiResponse(payload: unknown): {
  buffer: Buffer;
  contentType: string;
} | null {
  if (!payload || typeof payload !== 'object') return null;
  const candidates = (payload as { candidates?: unknown[] }).candidates;
  if (!Array.isArray(candidates) || candidates.length === 0) return null;

  const first = candidates[0] as {
    content?: {
      parts?: Array<{
        inlineData?: { data?: string; mimeType?: string };
        inline_data?: { data?: string; mime_type?: string };
      }>;
    };
  };
  const parts = first?.content?.parts;
  if (!Array.isArray(parts)) return null;

  for (const part of parts) {
    const inline = part.inlineData ?? (part.inline_data
      ? { data: part.inline_data.data, mimeType: part.inline_data.mime_type }
      : undefined);
    if (!inline?.data) continue;

    const rawBytes = Buffer.from(inline.data, 'base64');
    if (rawBytes.length === 0) continue;

    const mime = (inline.mimeType || 'audio/wav').toLowerCase();
    // Already a playable container (WAV / MP3 / OGG)
    if (
      mime.includes('wav') ||
      (rawBytes.length >= 4 && rawBytes.subarray(0, 4).toString('ascii') === 'RIFF')
    ) {
      return { buffer: rawBytes, contentType: 'audio/wav' };
    }
    if (mime.includes('mpeg') || mime.includes('mp3')) {
      return { buffer: rawBytes, contentType: 'audio/mpeg' };
    }
    if (mime.includes('ogg')) {
      return { buffer: rawBytes, contentType: 'audio/ogg' };
    }

    // Raw Linear PCM (e.g. audio/L16;codec=pcm;rate=24000)
    const rateMatch = mime.match(/rate=(\d+)/);
    const sampleRate = rateMatch ? Number(rateMatch[1]) || 24000 : 24000;
    return {
      buffer: pcmToWav(rawBytes, sampleRate, 1, 16),
      contentType: 'audio/wav',
    };
  }

  return null;
}

async function callGeminiTTS(body: Record<string, unknown>): Promise<{
  buffer: Buffer;
  contentType: string;
}> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const model =
    process.env.GEMINI_TTS_MODEL?.trim() || DEFAULT_GEMINI_TTS_MODEL;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), GEMINI_TIMEOUT_MS);

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`Gemini TTS HTTP ${res.status}: ${errText.slice(0, 240)}`);
    }

    const json = (await res.json()) as unknown;
    const extracted = extractAudioFromGeminiResponse(json);
    if (!extracted) {
      throw new Error('Gemini TTS returned no audio payload');
    }
    return extracted;
  } finally {
    clearTimeout(timeout);
  }
}

async function synthesizeGeminiSingle(
  text: string,
  voice: TTSVoiceOption
): Promise<{ buffer: Buffer; contentType: string }> {
  return callGeminiTTS({
    contents: [
      {
        role: 'user',
        parts: [{ text }],
      },
    ],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName: voice.id,
          },
        },
      },
    },
  });
}

async function synthesizeGeminiDialog(
  lines: DialogTurnInput[],
  speakerA: TTSVoiceOption,
  speakerB: TTSVoiceOption
): Promise<{ buffer: Buffer; contentType: string }> {
  // Primary: native multi-speaker turn-level parts with speechMetadata
  try {
    return await callGeminiTTS({
      contents: [
        {
          role: 'user',
          parts: lines.map((line) => ({
            text: line.text,
            speechMetadata: {
              speaker: line.speaker,
            },
          })),
        },
      ],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          multiSpeakerVoiceConfig: {
            speakerVoiceConfigs: [
              {
                speaker: 'A',
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: speakerA.id },
                },
              },
              {
                speaker: 'B',
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: speakerB.id },
                },
              },
            ],
          },
        },
      },
    });
  } catch (primaryErr) {
    // Secondary fallback for older Gemini TTS models that expect labeled transcript text
    const transcript = lines
      .map((line) => `${line.speaker}: ${line.text}`)
      .join('\n');
    try {
      return await callGeminiTTS({
        contents: [
          {
            role: 'user',
            parts: [{ text: transcript }],
          },
        ],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            multiSpeakerVoiceConfig: {
              speakerVoiceConfigs: [
                {
                  speaker: 'A',
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: speakerA.id },
                  },
                },
                {
                  speaker: 'B',
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: speakerB.id },
                  },
                },
              ],
            },
          },
        },
      });
    } catch {
      throw primaryErr;
    }
  }
}

async function synthesizeEdgeSingle(
  text: string,
  voice: TTSVoiceOption,
  rateOverride?: string | null
): Promise<Buffer> {
  const tts = new MsEdgeTTS({
    connectionTimeoutMs: 8000,
    synthesisTimeoutMs: 15000,
  });

  try {
    await tts.setMetadata(
      voice.edgeFallback.voice,
      OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3
    );

    const safeText = escapeXml(text);
    const rate = normalizeRate(rateOverride ?? null, voice.edgeFallback.rate);
    const { audioStream } = tts.toStream(safeText, {
      rate,
      pitch: voice.edgeFallback.pitch,
    });

    const chunks: Buffer[] = [];
    for await (const chunk of audioStream) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }

    const audioBuffer = Buffer.concat(chunks);
    if (audioBuffer.length === 0) {
      throw new Error('Edge TTS returned empty audio');
    }
    return audioBuffer;
  } finally {
    try {
      tts.close();
    } catch {
      // ignore close errors
    }
  }
}

async function synthesizeEdgeDialog(
  lines: DialogTurnInput[],
  speakerA: TTSVoiceOption,
  speakerB: TTSVoiceOption
): Promise<Buffer> {
  // Synthesize each speaker turn with its distinct Edge voice + pitch/rate, then concatenate MP3 frames
  const turnBuffers: Buffer[] = [];
  for (const line of lines) {
    const voice = line.speaker === 'A' ? speakerA : speakerB;
    const buf = await synthesizeEdgeSingle(line.text, voice);
    turnBuffers.push(buf);
  }
  return Buffer.concat(turnBuffers);
}

function buildAudioResponse(
  entry: CachedAudio,
  cacheStatus: 'HIT' | 'MISS'
): NextResponse {
  return new NextResponse(Buffer.from(entry.data), {
    status: 200,
    headers: {
      'Content-Type': entry.contentType,
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-TTS-Cache': cacheStatus,
      'X-TTS-Provider': entry.provider,
    },
  });
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawText = searchParams.get('text') ?? '';
  const text = rawText.trim();

  if (!text) {
    return NextResponse.json(
      { error: 'Missing text parameter' },
      { status: 400 }
    );
  }
  if (text.length > MAX_TEXT_LENGTH) {
    return NextResponse.json(
      { error: `Text exceeds maximum length of ${MAX_TEXT_LENGTH} characters` },
      { status: 400 }
    );
  }

  const voiceOption = getVoiceOption(searchParams.get('voice'));
  const rawRate = searchParams.get('rate');
  const hasGeminiKey = Boolean(process.env.GEMINI_API_KEY?.trim());
  const cacheKey = `single|${hasGeminiKey ? 'gemini' : 'edge'}|${voiceOption.id}|${rawRate ?? ''}|${text}`;

  const cached = getCachedAudio(cacheKey);
  if (cached) {
    return buildAudioResponse(cached, 'HIT');
  }

  // 1. Try Gemini TTS first when GEMINI_API_KEY is configured
  if (hasGeminiKey) {
    try {
      const { buffer, contentType } = await synthesizeGeminiSingle(
        text,
        voiceOption
      );
      const entry: CachedAudio = {
        data: new Uint8Array(buffer),
        contentType,
        provider: 'gemini',
      };
      setCachedAudio(cacheKey, entry);
      return buildAudioResponse(entry, 'MISS');
    } catch (err) {
      console.warn(
        '[api/tts] Gemini TTS failed, falling back to Edge TTS:',
        err instanceof Error ? err.message : err
      );
    }
  }

  // 2. Fallback to Microsoft Edge Neural TTS with persona-matched voice & pitch
  try {
    const buffer = await synthesizeEdgeSingle(text, voiceOption, rawRate);
    const entry: CachedAudio = {
      data: new Uint8Array(buffer),
      contentType: 'audio/mpeg',
      provider: 'edge',
    };
    setCachedAudio(cacheKey, entry);
    return buildAudioResponse(entry, 'MISS');
  } catch (err) {
    console.error('[api/tts] Edge TTS fallback failed:', err);
    return NextResponse.json({ error: 'TTS synthesis failed' }, { status: 502 });
  }
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  if (!payload || typeof payload !== 'object') {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const body = payload as {
    speakers?: { A?: string; B?: string };
    lines?: Array<{ speaker?: string; text?: string }>;
    provider?: string;
    model?: string;
  };

  if (!Array.isArray(body.lines) || body.lines.length === 0) {
    return NextResponse.json(
      { error: 'Missing dialog lines' },
      { status: 400 }
    );
  }
  if (body.lines.length > MAX_DIALOG_LINES) {
    return NextResponse.json(
      { error: `Dialog exceeds maximum of ${MAX_DIALOG_LINES} turns` },
      { status: 400 }
    );
  }

  const cleanedLines: DialogTurnInput[] = [];
  let totalChars = 0;
  for (const item of body.lines) {
    const speaker = item?.speaker === 'B' ? 'B' : 'A';
    const text = typeof item?.text === 'string' ? item.text.trim() : '';
    if (!text) continue;
    totalChars += text.length;
    cleanedLines.push({ speaker, text });
  }

  if (cleanedLines.length === 0) {
    return NextResponse.json(
      { error: 'Dialog lines contain no speakable text' },
      { status: 400 }
    );
  }
  if (totalChars > MAX_DIALOG_TOTAL_CHARS) {
    return NextResponse.json(
      {
        error: `Dialog text exceeds maximum length of ${MAX_DIALOG_TOTAL_CHARS} characters`,
      },
      { status: 400 }
    );
  }

  const speakerA = getVoiceOption(body.speakers?.A ?? 'Puck');
  const speakerB = getVoiceOption(body.speakers?.B ?? 'Leda');
  const elevenLabsKey = process.env.ELEVENLABS_API_KEY?.trim() || '';
  const wantElevenLabs =
    body.provider === 'elevenlabs' && Boolean(elevenLabsKey);
  const elevenModel =
    typeof body.model === 'string' && body.model.trim()
      ? body.model.trim()
      : 'eleven_v4';
  const hasGeminiKey = Boolean(process.env.GEMINI_API_KEY?.trim());
  const transcriptKey = cleanedLines
    .map((l) => `${l.speaker}:${l.text}`)
    .join('|');
  const cacheProviderTag = wantElevenLabs
    ? `elevenlabs:${elevenModel}`
    : hasGeminiKey
      ? 'gemini'
      : 'edge';
  const cacheKey = `dialog|${cacheProviderTag}|${speakerA.id}|${speakerB.id}|${transcriptKey}`;

  const cached = getCachedAudio(cacheKey);
  if (cached) {
    return buildAudioResponse(cached, 'HIT');
  }

  // 0. Try ElevenLabs (eleven_v4) multi-speaker TTS when requested and ELEVENLABS_API_KEY is configured
  if (wantElevenLabs) {
    try {
      const buffer = await synthesizeElevenLabsDialog(
        cleanedLines,
        speakerA,
        speakerB,
        elevenLabsKey,
        elevenModel
      );
      const entry: CachedAudio = {
        data: new Uint8Array(buffer),
        contentType: 'audio/mpeg',
        provider: 'elevenlabs',
      };
      setCachedAudio(cacheKey, entry);
      return buildAudioResponse(entry, 'MISS');
    } catch (err) {
      console.warn(
        `[api/tts] ElevenLabs (${elevenModel}) dialog TTS failed, falling back:`,
        err instanceof Error ? err.message : err
      );
    }
  }

  // 1. Try Gemini multi-speaker TTS when GEMINI_API_KEY is configured
  if (hasGeminiKey) {
    try {
      const { buffer, contentType } = await synthesizeGeminiDialog(
        cleanedLines,
        speakerA,
        speakerB
      );
      const entry: CachedAudio = {
        data: new Uint8Array(buffer),
        contentType,
        provider: 'gemini',
      };
      setCachedAudio(cacheKey, entry);
      return buildAudioResponse(entry, 'MISS');
    } catch (err) {
      console.warn(
        '[api/tts] Gemini multi-speaker TTS failed, falling back to Edge TTS:',
        err instanceof Error ? err.message : err
      );
    }
  }

  // 2. Fallback: Edge TTS synthesized per speaker turn so A and B still sound distinct
  try {
    const buffer = await synthesizeEdgeDialog(cleanedLines, speakerA, speakerB);
    const entry: CachedAudio = {
      data: new Uint8Array(buffer),
      contentType: 'audio/mpeg',
      provider: 'edge',
    };
    setCachedAudio(cacheKey, entry);
    return buildAudioResponse(entry, 'MISS');
  } catch (err) {
    console.error('[api/tts] Edge dialog TTS fallback failed:', err);
    return NextResponse.json(
      { error: 'Dialog TTS synthesis failed' },
      { status: 502 }
    );
  }
}
