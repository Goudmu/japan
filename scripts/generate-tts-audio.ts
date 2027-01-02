import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

import { AKSARA_DATA } from '../src/data/aksara';
import { ALL_KANJI_LIST } from '../src/data/kanji';
import { ALL_VOCAB_LIST } from '../src/data/vocab';
import { ALL_BUNPOU_LIST } from '../src/data/bunpou';
import { getAllQuizItems } from '../src/data/quiz';
import { getKanjiSpeechText, getVocabSpeechText } from '../src/lib/utils';
import {
  buildDialogAudioKey,
  buildSingleAudioKey,
  getVoiceOption,
  pickDialogSpeakerPair,
  resolveVoiceForText,
  type DialogTurnInput,
  type GeminiVoiceName,
  type TTSVoiceOption,
} from '../src/lib/tts-voices';

type Category =
  | 'aksara'
  | 'kanji'
  | 'vocab'
  | 'bunpou'
  | 'quiz'
  | 'reading'
  | 'dialog'
  | 'listening_v4'
  | 'listening_visual';

interface SingleJob {
  kind: 'single';
  category: Category;
  key: string;
  voice: GeminiVoiceName;
  text: string;
}

interface DialogJob {
  kind: 'dialog';
  category: 'dialog' | 'listening_v4' | 'listening_visual';
  key: string;
  speakers: { A: GeminiVoiceName; B: GeminiVoiceName };
  lines: DialogTurnInput[];
}

type AudioJob = SingleJob | DialogJob;

const ROOT = process.cwd();
const AUDIO_DIR = path.join(ROOT, 'public', 'audio');
const SINGLE_DIR = path.join(AUDIO_DIR, 'single');
const DIALOG_DIR = path.join(AUDIO_DIR, 'dialog');
const MANIFEST_PATH = path.join(AUDIO_DIR, 'manifest.json');
const DEFAULT_GEMINI_TTS_MODEL = 'gemini-3.8-flash-tts';
const DEFAULT_VOICEVOX_URL = 'http://127.0.0.1:50021';
const DEFAULT_ELEVENLABS_MODEL = 'eleven_multilingual_v2';

type TTSProvider = 'elevenlabs' | 'gcloud' | 'voicevox' | 'gemini' | 'edge';

function loadEnvLocal(): void {
  const envPath = path.join(ROOT, '.env.local');
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

function hasFfmpeg(): boolean {
  try {
    execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

function sha16(input: string): string {
  return crypto.createHash('sha256').update(input).digest('hex').slice(0, 16);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Strip artificial quiz-spacing between Japanese characters (e.g. "お名前は 何 ですか。" -> "お名前は何ですか。")
 * so TTS engines read natural phrasing and respect 。 and 、 punctuation cleanly.
 */
function cleanJapaneseForTTS(text: string): string {
  return text
    .replace(
      /(?<=[\u3000-\u303F\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\uFF00-\uFFEF])\s+(?=[\u3000-\u303F\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\uFF00-\uFFEF])/g,
      ''
    )
    .trim();
}

function pcmToWav(
  pcm: Buffer,
  sampleRate = 24000,
  channels = 1,
  bitsPerSample = 16
): Buffer {
  const byteRate = (sampleRate * channels * bitsPerSample) / 8;
  const blockAlign = (channels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);

  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcm.length, 40);

  return Buffer.concat([header, pcm]);
}

function extractGeminiAudio(payload: unknown): {
  buffer: Buffer;
  ext: 'wav' | 'mp3';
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
    const inline =
      part.inlineData ??
      (part.inline_data
        ? { data: part.inline_data.data, mimeType: part.inline_data.mime_type }
        : undefined);
    if (!inline?.data) continue;
    const raw = Buffer.from(inline.data, 'base64');
    if (raw.length === 0) continue;

    const mime = (inline.mimeType || 'audio/wav').toLowerCase();
    if (mime.includes('mpeg') || mime.includes('mp3')) {
      return { buffer: raw, ext: 'mp3' };
    }
    if (
      mime.includes('wav') ||
      (raw.length >= 4 && raw.subarray(0, 4).toString('ascii') === 'RIFF')
    ) {
      return { buffer: raw, ext: 'wav' };
    }
    const rateMatch = mime.match(/rate=(\d+)/);
    const sampleRate = rateMatch ? Number(rateMatch[1]) || 24000 : 24000;
    return { buffer: pcmToWav(raw, sampleRate, 1, 16), ext: 'wav' };
  }
  return null;
}

async function callGeminiTTS(
  body: Record<string, unknown>,
  apiKey: string,
  model: string
): Promise<{ buffer: Buffer; ext: 'wav' | 'mp3' }> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

  let attempt = 0;
  while (attempt < 4) {
    attempt += 1;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(body),
    });

    if (res.status === 429 || res.status >= 500) {
      const waitMs = attempt * 2500;
      console.warn(
        `  [retry ${attempt}/4] HTTP ${res.status}, menunggu ${waitMs}ms...`
      );
      await sleep(waitMs);
      continue;
    }

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`Gemini HTTP ${res.status}: ${errText.slice(0, 240)}`);
    }

    const json = (await res.json()) as unknown;
    const extracted = extractGeminiAudio(json);
    if (!extracted) {
      throw new Error('Gemini TTS tidak mengembalikan data audio');
    }
    return extracted;
  }

  throw new Error('Gemini TTS gagal setelah 4 percobaan');
}

async function synthesizeGeminiSingle(
  text: string,
  voice: TTSVoiceOption,
  apiKey: string,
  model: string
): Promise<{ buffer: Buffer; ext: 'wav' | 'mp3' }> {
  return callGeminiTTS(
    {
      contents: [{ role: 'user', parts: [{ text }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voice.id },
          },
        },
      },
    },
    apiKey,
    model
  );
}

async function synthesizeGeminiDialog(
  lines: DialogTurnInput[],
  speakerA: TTSVoiceOption,
  speakerB: TTSVoiceOption,
  apiKey: string,
  model: string
): Promise<{ buffer: Buffer; ext: 'wav' | 'mp3' }> {
  try {
    return await callGeminiTTS(
      {
        contents: [
          {
            role: 'user',
            parts: lines.map((line) => ({
              text: line.text,
              speechMetadata: { speaker: line.speaker },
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
      },
      apiKey,
      model
    );
  } catch {
    const transcript = lines
      .map((line) => `${line.speaker}: ${line.text}`)
      .join('\n');
    return callGeminiTTS(
      {
        contents: [{ role: 'user', parts: [{ text: transcript }] }],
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
      },
      apiKey,
      model
    );
  }
}

async function synthesizeEdgeSingle(
  text: string,
  voice: TTSVoiceOption
): Promise<{ buffer: Buffer; ext: 'mp3' }> {
  const tts = new MsEdgeTTS({
    connectionTimeoutMs: 10000,
    synthesisTimeoutMs: 20000,
  });
  try {
    await tts.setMetadata(
      voice.edgeFallback.voice,
      OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3
    );
    const { audioStream } = tts.toStream(escapeXml(text), {
      rate: voice.edgeFallback.rate,
      pitch: voice.edgeFallback.pitch,
    });
    const chunks: Buffer[] = [];
    for await (const chunk of audioStream) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    const buf = Buffer.concat(chunks);
    if (buf.length === 0) throw new Error('Edge TTS empty audio');
    return { buffer: buf, ext: 'mp3' };
  } finally {
    try {
      tts.close();
    } catch {
      // ignore
    }
  }
}

async function synthesizeEdgeDialog(
  lines: DialogTurnInput[],
  speakerA: TTSVoiceOption,
  speakerB: TTSVoiceOption
): Promise<{ buffer: Buffer; ext: 'mp3' }> {
  const parts: Buffer[] = [];
  for (const line of lines) {
    const voice = line.speaker === 'A' ? speakerA : speakerB;
    const res = await synthesizeEdgeSingle(line.text, voice);
    parts.push(res.buffer);
  }
  return { buffer: Buffer.concat(parts), ext: 'mp3' };
}

function extractWavPcm(wav: Buffer): {
  pcm: Buffer;
  sampleRate: number;
  channels: number;
  bitsPerSample: number;
} {
  let sampleRate = 24000;
  let channels = 1;
  let bitsPerSample = 16;
  let offset = 12; // skip 'RIFF' + size + 'WAVE'

  while (offset + 8 <= wav.length) {
    const chunkId = wav.subarray(offset, offset + 4).toString('ascii');
    const chunkSize = wav.readUInt32LE(offset + 4);
    const dataStart = offset + 8;

    if (chunkId === 'fmt ' && dataStart + 16 <= wav.length) {
      channels = wav.readUInt16LE(dataStart + 2);
      sampleRate = wav.readUInt32LE(dataStart + 4);
      bitsPerSample = wav.readUInt16LE(dataStart + 14);
    } else if (chunkId === 'data') {
      const dataEnd = Math.min(dataStart + chunkSize, wav.length);
      return {
        pcm: wav.subarray(dataStart, dataEnd),
        sampleRate,
        channels,
        bitsPerSample,
      };
    }

    offset = dataStart + chunkSize + (chunkSize % 2);
  }

  return {
    pcm: wav.subarray(44),
    sampleRate,
    channels,
    bitsPerSample,
  };
}

async function fetchVoicevoxAvailableSpeakers(
  baseUrl: string
): Promise<Set<number>> {
  const res = await fetch(`${baseUrl}/speakers`);
  if (!res.ok) {
    throw new Error(`VOICEVOX /speakers HTTP ${res.status}`);
  }
  const speakers = (await res.json()) as Array<{
    styles?: Array<{ id?: number }>;
  }>;
  const ids = new Set<number>();
  for (const sp of speakers) {
    for (const style of sp.styles ?? []) {
      if (typeof style.id === 'number') {
        ids.add(style.id);
      }
    }
  }
  return ids;
}

function pickVoicevoxSpeakerId(
  voice: TTSVoiceOption,
  availableIds: Set<number>
): number {
  if (availableIds.has(voice.voicevox.speakerId)) {
    return voice.voicevox.speakerId;
  }
  // Safe fallback if a specific character wasn't bundled in this VOICEVOX version
  const fallbackIds =
    voice.gender === 'male' ? [13, 11, 21, 12, 3] : [2, 8, 10, 20, 3];
  for (const id of fallbackIds) {
    if (availableIds.has(id)) return id;
  }
  const first = availableIds.values().next().value;
  return typeof first === 'number' ? first : 2;
}

async function synthesizeVoicevoxSingle(
  text: string,
  voice: TTSVoiceOption,
  baseUrl: string,
  availableIds: Set<number>
): Promise<{ buffer: Buffer; ext: 'wav' }> {
  const speakerId = pickVoicevoxSpeakerId(voice, availableIds);
  const queryUrl = `${baseUrl}/audio_query?text=${encodeURIComponent(text)}&speaker=${speakerId}`;
  const queryRes = await fetch(queryUrl, { method: 'POST' });
  if (!queryRes.ok) {
    throw new Error(`VOICEVOX /audio_query HTTP ${queryRes.status}`);
  }
  const queryJson = (await queryRes.json()) as Record<string, unknown>;
  queryJson.speedScale = voice.voicevox.speedScale;

  const synthUrl = `${baseUrl}/synthesis?speaker=${speakerId}`;
  const synthRes = await fetch(synthUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(queryJson),
  });
  if (!synthRes.ok) {
    throw new Error(`VOICEVOX /synthesis HTTP ${synthRes.status}`);
  }

  const arrayBuf = await synthRes.arrayBuffer();
  const buffer = Buffer.from(arrayBuf);
  if (buffer.length <= 44) {
    throw new Error('VOICEVOX returned empty audio');
  }
  return { buffer, ext: 'wav' };
}

async function synthesizeVoicevoxDialog(
  lines: DialogTurnInput[],
  speakerA: TTSVoiceOption,
  speakerB: TTSVoiceOption,
  baseUrl: string,
  availableIds: Set<number>
): Promise<{ buffer: Buffer; ext: 'wav' }> {
  const pcmChunks: Buffer[] = [];
  let sampleRate = 24000;
  let channels = 1;
  let bitsPerSample = 16;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const voice = line.speaker === 'A' ? speakerA : speakerB;
    const { buffer } = await synthesizeVoicevoxSingle(
      line.text,
      voice,
      baseUrl,
      availableIds
    );
    const parsed = extractWavPcm(buffer);
    sampleRate = parsed.sampleRate;
    channels = parsed.channels;
    bitsPerSample = parsed.bitsPerSample;
    pcmChunks.push(parsed.pcm);

    // Insert a natural 320ms pause between turns
    if (i < lines.length - 1) {
      const pauseSamples = Math.round(sampleRate * 0.32);
      const bytesPerSample = (bitsPerSample / 8) * channels;
      pcmChunks.push(Buffer.alloc(pauseSamples * bytesPerSample));
    }
  }

  const combinedWav = pcmToWav(
    Buffer.concat(pcmChunks),
    sampleRate,
    channels,
    bitsPerSample
  );
  return { buffer: combinedWav, ext: 'wav' };
}

interface GcloudAuth {
  accessToken: string;
  quotaProject?: string;
}

function base64UrlEncode(input: Buffer | string): string {
  const buf = typeof input === 'string' ? Buffer.from(input, 'utf8') : input;
  return buf
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

async function getAccessTokenFromServiceAccount(
  keyFilePath: string
): Promise<GcloudAuth> {
  const raw = fs.readFileSync(keyFilePath, 'utf8');
  const creds = JSON.parse(raw) as {
    client_email?: string;
    private_key?: string;
    project_id?: string;
    token_uri?: string;
  };
  if (!creds.client_email || !creds.private_key) {
    throw new Error(
      `File Service Account tidak valid (client_email / private_key tidak ditemukan): ${keyFilePath}`
    );
  }

  const now = Math.floor(Date.now() / 1000);
  const tokenUri = creds.token_uri || 'https://oauth2.googleapis.com/token';
  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claimSet = base64UrlEncode(
    JSON.stringify({
      iss: creds.client_email,
      scope: 'https://www.googleapis.com/auth/cloud-platform',
      aud: tokenUri,
      iat: now,
      exp: now + 3600,
    })
  );

  const unsignedJwt = `${header}.${claimSet}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(unsignedJwt);
  const signature = base64UrlEncode(signer.sign(creds.private_key));
  const assertion = `${unsignedJwt}.${signature}`;

  const res = await fetch(tokenUri, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(
      `Gagal menukar token Service Account (HTTP ${res.status}): ${errText.slice(0, 200)}`
    );
  }

  const json = (await res.json()) as { access_token?: string };
  if (!json.access_token) {
    throw new Error('OAuth2 tidak mengembalikan access_token');
  }
  return {
    accessToken: json.access_token,
    quotaProject: creds.project_id,
  };
}

async function resolveGcloudAuth(): Promise<GcloudAuth> {
  const directToken = process.env.GOOGLE_CLOUD_ACCESS_TOKEN?.trim();
  const explicitProject = process.env.GOOGLE_CLOUD_PROJECT?.trim();
  if (directToken) {
    return { accessToken: directToken, quotaProject: explicitProject };
  }

  const saPath = process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim();
  if (saPath) {
    const resolvedPath = path.isAbsolute(saPath)
      ? saPath
      : path.resolve(ROOT, saPath);
    if (!fs.existsSync(resolvedPath)) {
      throw new Error(
        `GOOGLE_APPLICATION_CREDENTIALS tidak ditemukan: ${resolvedPath}`
      );
    }
    return getAccessTokenFromServiceAccount(resolvedPath);
  }

  // Try gcloud CLI if installed and logged in
  try {
    const token = execFileSync('gcloud', ['auth', 'print-access-token'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (token) {
      let project = explicitProject;
      if (!project) {
        try {
          project = execFileSync('gcloud', ['config', 'get-value', 'project'], {
            encoding: 'utf8',
            stdio: ['ignore', 'pipe', 'ignore'],
          }).trim();
        } catch {
          // ignore
        }
      }
      return { accessToken: token, quotaProject: project || undefined };
    }
  } catch {
    // gcloud not installed or not logged in
  }

  throw new Error(
    'Kredensial OAuth2 Google Cloud belum ditemukan. Set GOOGLE_APPLICATION_CREDENTIALS=path/ke/service-account.json di .env.local (atau login via gcloud CLI).'
  );
}

async function callGcloudTTS(
  text: string,
  voice: TTSVoiceOption,
  encoding: 'MP3' | 'LINEAR16',
  auth: GcloudAuth
): Promise<Buffer> {
  const endpoint = 'https://texttospeech.googleapis.com/v1/text:synthesize';
  const voiceName = `ja-JP-Chirp3-HD-${voice.id}`;
  const body = {
    input: { text },
    voice: {
      languageCode: 'ja-JP',
      name: voiceName,
    },
    audioConfig:
      encoding === 'MP3'
        ? { audioEncoding: 'MP3' }
        : { audioEncoding: 'LINEAR16', sampleRateHertz: 24000 },
  };

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${auth.accessToken}`,
  };
  if (auth.quotaProject) {
    headers['X-Goog-User-Project'] = auth.quotaProject;
  }

  let attempt = 0;
  while (attempt < 4) {
    attempt += 1;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });

    if (res.status === 429 || res.status >= 500) {
      const waitMs = attempt * 2000;
      console.warn(
        `  [retry ${attempt}/4] HTTP ${res.status}, menunggu ${waitMs}ms...`
      );
      await sleep(waitMs);
      continue;
    }

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(
        `Google Cloud TTS HTTP ${res.status}: ${errText.slice(0, 260)}`
      );
    }

    const json = (await res.json()) as { audioContent?: string };
    if (!json.audioContent) {
      throw new Error('Google Cloud TTS tidak mengembalikan audioContent');
    }
    return Buffer.from(json.audioContent, 'base64');
  }

  throw new Error('Google Cloud TTS gagal setelah 4 percobaan');
}

async function synthesizeGcloudSingle(
  text: string,
  voice: TTSVoiceOption,
  auth: GcloudAuth
): Promise<{ buffer: Buffer; ext: 'mp3' }> {
  const buffer = await callGcloudTTS(text, voice, 'MP3', auth);
  return { buffer, ext: 'mp3' };
}

async function synthesizeGcloudDialog(
  lines: DialogTurnInput[],
  speakerA: TTSVoiceOption,
  speakerB: TTSVoiceOption,
  auth: GcloudAuth
): Promise<{ buffer: Buffer; ext: 'wav' }> {
  const pcmChunks: Buffer[] = [];
  let sampleRate = 24000;
  let channels = 1;
  let bitsPerSample = 16;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const voice = line.speaker === 'A' ? speakerA : speakerB;
    const wavBuf = await callGcloudTTS(line.text, voice, 'LINEAR16', auth);
    const parsed = extractWavPcm(wavBuf);
    sampleRate = parsed.sampleRate;
    channels = parsed.channels;
    bitsPerSample = parsed.bitsPerSample;
    pcmChunks.push(parsed.pcm);

    if (i < lines.length - 1) {
      const pauseSamples = Math.round(sampleRate * 0.32);
      const bytesPerSample = (bitsPerSample / 8) * channels;
      pcmChunks.push(Buffer.alloc(pauseSamples * bytesPerSample));
    }
  }

  const combinedWav = pcmToWav(
    Buffer.concat(pcmChunks),
    sampleRate,
    channels,
    bitsPerSample
  );
  return { buffer: combinedWav, ext: 'wav' };
}

interface ElevenLabsVoiceInfo {
  voice_id: string;
  name: string;
  gender: 'female' | 'male' | 'unknown';
  age: 'young' | 'middle' | 'old' | 'unknown';
  isJapanese: boolean;
}

async function fetchElevenLabsVoices(
  apiKey: string
): Promise<ElevenLabsVoiceInfo[]> {
  const res = await fetch('https://api.elevenlabs.io/v1/voices', {
    headers: { 'xi-api-key': apiKey },
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(
      `ElevenLabs /v1/voices HTTP ${res.status}: ${errText.slice(0, 200)}`
    );
  }
  const data = (await res.json()) as {
    voices?: Array<{
      voice_id?: string;
      name?: string;
      labels?: Record<string, string>;
    }>;
  };
  const list: ElevenLabsVoiceInfo[] = [];
  for (const v of data.voices ?? []) {
    if (!v.voice_id) continue;
    const genderRaw = (v.labels?.gender || '').toLowerCase();
    const ageRaw = (v.labels?.age || '').toLowerCase();
    const accentRaw = `${v.labels?.accent || ''} ${v.labels?.language || ''} ${v.name || ''}`.toLowerCase();

    const gender: ElevenLabsVoiceInfo['gender'] = genderRaw.includes('female')
      ? 'female'
      : genderRaw.includes('male')
        ? 'male'
        : 'unknown';
    const age: ElevenLabsVoiceInfo['age'] = ageRaw.includes('young')
      ? 'young'
      : ageRaw.includes('old') || ageRaw.includes('senior')
        ? 'old'
        : ageRaw.includes('middle')
          ? 'middle'
          : 'unknown';
    const isJapanese =
      accentRaw.includes('japan') || accentRaw.includes('ja');

    list.push({
      voice_id: v.voice_id,
      name: v.name || v.voice_id,
      gender,
      age,
      isJapanese,
    });
  }
  return list;
}

function buildElevenLabsVoiceMap(
  voices: ElevenLabsVoiceInfo[]
): Map<GeminiVoiceName, ElevenLabsVoiceInfo> {
  const map = new Map<GeminiVoiceName, ElevenLabsVoiceInfo>();
  if (voices.length === 0) return map;

  // Prefer Japanese voices first if user added any, then match gender + age
  const sortFor = (
    gender: 'female' | 'male',
    ageGroup: 'muda' | 'dewasa' | 'matang'
  ) => {
    const targetAge =
      ageGroup === 'muda' ? 'young' : ageGroup === 'matang' ? 'old' : 'middle';
    return [...voices].sort((a, b) => {
      const score = (v: ElevenLabsVoiceInfo) =>
        (v.gender === gender ? 100 : 0) +
        (v.isJapanese ? 30 : 0) +
        (v.age === targetAge ? 20 : v.age === 'middle' ? 5 : 0);
      return score(b) - score(a);
    });
  };

  const usedIds = new Set<string>();
  const personas: Array<{
    id: GeminiVoiceName;
    gender: 'female' | 'male';
    ageGroup: 'muda' | 'dewasa' | 'matang';
  }> = [
    { id: 'Leda', gender: 'female', ageGroup: 'muda' },
    { id: 'Zephyr', gender: 'female', ageGroup: 'muda' },
    { id: 'Kore', gender: 'female', ageGroup: 'dewasa' },
    { id: 'Aoede', gender: 'female', ageGroup: 'dewasa' },
    { id: 'Sulafat', gender: 'female', ageGroup: 'matang' },
    { id: 'Gacrux', gender: 'female', ageGroup: 'matang' },
    { id: 'Puck', gender: 'male', ageGroup: 'muda' },
    { id: 'Fenrir', gender: 'male', ageGroup: 'muda' },
    { id: 'Charon', gender: 'male', ageGroup: 'dewasa' },
    { id: 'Orus', gender: 'male', ageGroup: 'dewasa' },
    { id: 'Algenib', gender: 'male', ageGroup: 'matang' },
  ];

  for (const p of personas) {
    const ranked = sortFor(p.gender, p.ageGroup);
    const sameGenderUnused = ranked.find(
      (v) => v.gender === p.gender && !usedIds.has(v.voice_id)
    );
    const chosen = sameGenderUnused ?? ranked[0];
    usedIds.add(chosen.voice_id);
    map.set(p.id, chosen);
  }
  return map;
}

function normalizeMp3Volume(mp3Buffer: Buffer): Buffer {
  if (!hasFfmpeg()) return mp3Buffer;
  const tmpDir = fs.mkdtempSync(path.join(AUDIO_DIR, '.tmp-norm-'));
  try {
    const inPath = path.join(tmpDir, 'in.mp3');
    const outPath = path.join(tmpDir, 'out.mp3');
    fs.writeFileSync(inPath, mp3Buffer);
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-i',
        inPath,
        '-af',
        'loudnorm=I=-16:TP=-1.5:LRA=11',
        '-ar',
        '44100',
        '-ac',
        '1',
        '-codec:a',
        'libmp3lame',
        '-b:a',
        '64k',
        outPath,
      ],
      { stdio: 'ignore' }
    );
    return fs.readFileSync(outPath);
  } catch {
    return mp3Buffer;
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

async function synthesizeElevenLabsSingle(
  text: string,
  voice: TTSVoiceOption,
  apiKey: string,
  modelId: string,
  voiceMap: Map<GeminiVoiceName, ElevenLabsVoiceInfo>
): Promise<{ buffer: Buffer; ext: 'mp3' }> {
  const chosen = voiceMap.get(voice.id);
  if (!chosen) {
    throw new Error(`Tidak ada voice ElevenLabs yang tersedia untuk ${voice.id}`);
  }

  const spokenText = cleanJapaneseForTTS(text);
  const endpoint = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(chosen.voice_id)}?output_format=mp3_44100_64`;
  const payload: Record<string, unknown> = {
    text: spokenText,
    model_id: modelId,
    voice_settings: {
      stability: 0.65,
      similarity_boost: 0.78,
      speed: 0.92,
    },
  };
  // Only Flash/Turbo v2.5 accept explicit language_code; Multilingual v2 auto-detects Japanese
  if (modelId.includes('2_5')) {
    payload.language_code = 'ja';
  }

  let attempt = 0;
  while (attempt < 4) {
    attempt += 1;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
      },
      body: JSON.stringify(payload),
    });

    if (res.status === 429 || res.status >= 500) {
      const waitMs = attempt * 2000;
      console.warn(
        `  [retry ${attempt}/4] HTTP ${res.status}, menunggu ${waitMs}ms...`
      );
      await sleep(waitMs);
      continue;
    }

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(
        `ElevenLabs HTTP ${res.status}: ${errText.slice(0, 260)}`
      );
    }

    const rawBuffer = Buffer.from(await res.arrayBuffer());
    if (rawBuffer.length === 0) {
      throw new Error('ElevenLabs returned empty audio');
    }
    return { buffer: normalizeMp3Volume(rawBuffer), ext: 'mp3' };
  }

  throw new Error('ElevenLabs gagal setelah 4 percobaan');
}

function concatMp3WithPause(mp3Buffers: Buffer[], pauseSec = 0.32): Buffer {
  if (mp3Buffers.length === 1) return mp3Buffers[0];
  if (!hasFfmpeg()) {
    return Buffer.concat(mp3Buffers);
  }

  const tmpDir = fs.mkdtempSync(path.join(AUDIO_DIR, '.tmp-el-'));
  try {
    const turnPaths: string[] = [];
    for (let i = 0; i < mp3Buffers.length; i += 1) {
      const p = path.join(tmpDir, `turn-${i}.mp3`);
      fs.writeFileSync(p, mp3Buffers[i]);
      turnPaths.push(p);
    }

    const silencePath = path.join(tmpDir, 'silence.mp3');
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-f',
        'lavfi',
        '-i',
        'anullsrc=r=44100:cl=mono',
        '-t',
        String(pauseSec),
        '-codec:a',
        'libmp3lame',
        '-b:a',
        '64k',
        silencePath,
      ],
      { stdio: 'ignore' }
    );

    const concatList: string[] = [];
    for (let i = 0; i < turnPaths.length; i += 1) {
      concatList.push(`file '${turnPaths[i].replace(/\\/g, '/')}'`);
      if (i < turnPaths.length - 1) {
        concatList.push(`file '${silencePath.replace(/\\/g, '/')}'`);
      }
    }
    const listPath = path.join(tmpDir, 'list.txt');
    fs.writeFileSync(listPath, concatList.join('\n'), 'utf8');

    const outPath = path.join(tmpDir, 'out.mp3');
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-f',
        'concat',
        '-safe',
        '0',
        '-i',
        listPath,
        '-codec:a',
        'libmp3lame',
        '-b:a',
        '64k',
        outPath,
      ],
      { stdio: 'ignore' }
    );
    return fs.readFileSync(outPath);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

async function synthesizeElevenLabsDialog(
  lines: DialogTurnInput[],
  speakerA: TTSVoiceOption,
  speakerB: TTSVoiceOption,
  apiKey: string,
  modelId: string,
  voiceMap: Map<GeminiVoiceName, ElevenLabsVoiceInfo>,
  pauseSec = 0.32
): Promise<{ buffer: Buffer; ext: 'mp3'; reusedLines: number }> {
  const turnBuffers: Buffer[] = [];
  let reusedLines = 0;
  for (const line of lines) {
    const voice = line.speaker === 'A' ? speakerA : speakerB;
    const lineKey = buildSingleAudioKey(voice.id, line.text);
    const lineHash = sha16(lineKey);
    const existingLineMp3 = path.join(SINGLE_DIR, `${lineHash}.mp3`);

    if (fs.existsSync(existingLineMp3) && fs.statSync(existingLineMp3).size > 0) {
      turnBuffers.push(fs.readFileSync(existingLineMp3));
      reusedLines += 1;
      continue;
    }

    const { buffer } = await synthesizeElevenLabsSingle(
      line.text,
      voice,
      apiKey,
      modelId,
      voiceMap
    );
    fs.writeFileSync(existingLineMp3, buffer);
    turnBuffers.push(buffer);
  }
  return {
    buffer: concatMp3WithPause(turnBuffers, pauseSec),
    ext: 'mp3',
    reusedLines,
  };
}

function saveAudioFile(
  targetBasePath: string,
  buffer: Buffer,
  ext: 'wav' | 'mp3',
  compressToMp3: boolean
): string {
  if (ext === 'wav' && compressToMp3) {
    const tmpWav = `${targetBasePath}.tmp.wav`;
    const outMp3 = `${targetBasePath}.mp3`;
    fs.writeFileSync(tmpWav, buffer);
    try {
      execFileSync(
        'ffmpeg',
        ['-y', '-i', tmpWav, '-codec:a', 'libmp3lame', '-b:a', '64k', outMp3],
        { stdio: 'ignore' }
      );
      fs.unlinkSync(tmpWav);
      return outMp3;
    } catch {
      // Fallback to raw wav if ffmpeg conversion fails
      const outWav = `${targetBasePath}.wav`;
      fs.renameSync(tmpWav, outWav);
      return outWav;
    }
  }

  const outPath = `${targetBasePath}.${ext}`;
  fs.writeFileSync(outPath, buffer);
  return outPath;
}

function collectAllJobs(onlyFilter: Set<Category> | null): AudioJob[] {
  const jobsByKey = new Map<string, AudioJob>();

  const addSingle = (
    category: Category,
    rawText: string,
    voiceOverride?: GeminiVoiceName
  ) => {
    if (onlyFilter && !onlyFilter.has(category)) return;
    const text = rawText.trim();
    if (!text) return;
    const voice = voiceOverride ?? resolveVoiceForText('auto', text);
    const key = buildSingleAudioKey(voice, text);
    if (!jobsByKey.has(key)) {
      jobsByKey.set(key, { kind: 'single', category, key, voice, text });
    }
  };

  // 1. Aksara
  for (const item of AKSARA_DATA) {
    if (item) addSingle('aksara', item.h);
  }

  // 2. Kanji
  for (const k of ALL_KANJI_LIST) {
    addSingle('kanji', getKanjiSpeechText(k));
  }

  // 3. Vocab
  for (const v of ALL_VOCAB_LIST) {
    addSingle('vocab', getVocabSpeechText(v));
  }

  // 4. Bunpou examples
  for (const b of ALL_BUNPOU_LIST) {
    for (const ex of b.examples) {
      addSingle('bunpou', ex.jp);
    }
  }

  // 5. Quiz (furigana, grammar, arrange, image, reading, dialog)
  const allQuiz = getAllQuizItems('all');
  for (const q of allQuiz) {
    if (q.type === 'dialog') {
      if (onlyFilter && !onlyFilter.has('dialog')) continue;
      const speakers = pickDialogSpeakerPair(q.uid);
      const completedLines: DialogTurnInput[] = q.lines.map((line) => ({
        speaker: line.speaker,
        text: line.jp.replace(/___([123])___/g, (_, idxStr: string) => {
          const slotIdx = Number(idxStr) - 1;
          return q.answers[slotIdx] ?? '';
        }),
      }));

      // Per-line clip with that speaker's exact voice FIRST so the full dialog can stitch them with 0 extra API credits
      for (const line of completedLines) {
        const lineVoice = line.speaker === 'A' ? speakers.A.id : speakers.B.id;
        addSingle('dialog', line.text, lineVoice);
      }

      // Full multi-speaker dialog clip
      const dialogKey = buildDialogAudioKey(
        { A: speakers.A.id, B: speakers.B.id },
        completedLines
      );
      if (!jobsByKey.has(dialogKey)) {
        jobsByKey.set(dialogKey, {
          kind: 'dialog',
          category: 'dialog',
          key: dialogKey,
          speakers: { A: speakers.A.id, B: speakers.B.id },
          lines: completedLines,
        });
      }
    } else if (q.type === 'listening_v4') {
      const cat = 'listening_v4' as const;
      if (onlyFilter && !onlyFilter.has(cat)) continue;
      const speakers = pickDialogSpeakerPair(q.uid);
      const listeningLines: DialogTurnInput[] = q.lines.map((line) => ({
        speaker: line.speaker,
        text: line.jp,
      }));

      // Per-line clips FIRST so full listening dialog stitches with 0 extra credits
      for (const line of listeningLines) {
        const lineVoice = line.speaker === 'A' ? speakers.A.id : speakers.B.id;
        addSingle(cat, line.text, lineVoice);
      }

      // Full multi-speaker listening dialog clip
      const dialogKey = buildDialogAudioKey(
        { A: speakers.A.id, B: speakers.B.id },
        listeningLines
      );
      if (!jobsByKey.has(dialogKey)) {
        jobsByKey.set(dialogKey, {
          kind: 'dialog',
          category: cat,
          key: dialogKey,
          speakers: { A: speakers.A.id, B: speakers.B.id },
          lines: listeningLines,
        });
      }

      // Listening question audio
      addSingle(cat, q.questionJp);
    } else if (q.type === 'listening_visual') {
      const cat = 'listening_visual' as const;
      if (onlyFilter && !onlyFilter.has(cat)) continue;
      const speakerSeed = `${q.title}|${q.lines[0]?.jp ?? ''}`;
      const speakers = pickDialogSpeakerPair(speakerSeed);
      const lvLines: DialogTurnInput[] = q.lines.map((line) => ({
        speaker: line.speaker,
        text: line.jp,
      }));

      // Per-line clips FIRST so multi-turn audio stitches with 0 extra credits
      for (const line of lvLines) {
        const lineVoice = line.speaker === 'A' ? speakers.A.id : speakers.B.id;
        addSingle(cat, line.text, lineVoice);
      }

      if (lvLines.length >= 2) {
        const dialogKey = buildDialogAudioKey(
          { A: speakers.A.id, B: speakers.B.id },
          lvLines
        );
        if (!jobsByKey.has(dialogKey)) {
          jobsByKey.set(dialogKey, {
            kind: 'dialog',
            category: cat,
            key: dialogKey,
            speakers: { A: speakers.A.id, B: speakers.B.id },
            lines: lvLines,
          });
        }
      }

      // Listening+Visual question prompt audio (heavily deduplicated across 80 stages)
      addSingle(cat, q.questionJp);
    } else if (q.type === 'reading') {
      for (const para of q.paragraphs) {
        addSingle('reading', para.jp);
      }
      for (const subQ of q.questions) {
        addSingle('reading', subQ.questionJp);
      }
    } else {
      addSingle('quiz', q.fullJp);
    }
  }

  return Array.from(jobsByKey.values());
}

async function main() {
  loadEnvLocal();

  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const forceOverwrite = args.includes('--force');
  const noCompress = args.includes('--no-compress');
  const onlyArg = args.find((a) => a.startsWith('--only='));
  const limitArg = args.find((a) => a.startsWith('--limit='));
  const delayArg = args.find((a) => a.startsWith('--delay='));
  const providerArg = args.find((a) => a.startsWith('--provider='));
  const modelArg = args.find((a) => a.startsWith('--model='));
  const voicevoxUrlArg = args.find((a) => a.startsWith('--voicevox-url='));

  const onlyFilter = onlyArg
    ? new Set(
        onlyArg
          .slice('--only='.length)
          .split(',')
          .map((s) => s.trim() as Category)
          .filter(Boolean)
      )
    : null;
  const limit = limitArg ? Number(limitArg.slice('--limit='.length)) : null;

  const apiKey = process.env.GEMINI_API_KEY?.trim() || '';
  const elevenLabsApiKey = process.env.ELEVENLABS_API_KEY?.trim() || '';
  const elevenLabsModel =
    modelArg?.slice('--model='.length) ||
    process.env.ELEVENLABS_MODEL_ID?.trim() ||
    DEFAULT_ELEVENLABS_MODEL;
  const model =
    process.env.GEMINI_TTS_MODEL?.trim() || DEFAULT_GEMINI_TTS_MODEL;
  const voicevoxUrl = (
    voicevoxUrlArg?.slice('--voicevox-url='.length) ||
    process.env.VOICEVOX_URL?.trim() ||
    DEFAULT_VOICEVOX_URL
  ).replace(/\/$/, '');

  const hasGcloudCreds = Boolean(
    process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim() ||
      process.env.GOOGLE_CLOUD_ACCESS_TOKEN?.trim()
  );

  const provider: TTSProvider =
    (providerArg?.slice('--provider='.length) as TTSProvider | undefined) ??
    (elevenLabsApiKey
      ? 'elevenlabs'
      : hasGcloudCreds
        ? 'gcloud'
        : apiKey
          ? 'gemini'
          : 'voicevox');

  // Local VOICEVOX has no rate limits; gcloud/elevenlabs ~150ms; Gemini defaults to 350ms
  const delayMs = delayArg
    ? Number(delayArg.slice('--delay='.length))
    : provider === 'voicevox'
      ? 0
      : provider === 'gcloud' || provider === 'elevenlabs'
        ? 150
        : 350;

  const allJobs = collectAllJobs(onlyFilter);
  const counts: Record<Category, number> = {
    aksara: 0,
    kanji: 0,
    vocab: 0,
    bunpou: 0,
    quiz: 0,
    reading: 0,
    dialog: 0,
    listening_v4: 0,
    listening_visual: 0,
  };
  let dialogMultiCount = 0;
  let listeningV4MultiCount = 0;
  let listeningVisualMultiCount = 0;
  for (const job of allJobs) {
    counts[job.category] += 1;
    if (job.kind === 'dialog' && job.category === 'dialog') dialogMultiCount += 1;
    if (job.kind === 'dialog' && job.category === 'listening_v4') listeningV4MultiCount += 1;
    if (job.kind === 'dialog' && job.category === 'listening_visual') listeningVisualMultiCount += 1;
  }

  const providerLabel =
    provider === 'elevenlabs'
      ? `ElevenLabs (${elevenLabsModel} + loudnorm)`
      : provider === 'gcloud'
        ? 'Google Cloud TTS (Chirp 3: HD — ja-JP-Chirp3-HD-*)'
        : provider === 'voicevox'
          ? `VOICEVOX Lokal (${voicevoxUrl})`
          : provider === 'gemini'
            ? `Gemini TTS (${model})`
            : 'Edge Neural TTS (Gratis)';

  console.log('\n=== Nihongo N5 Static Audio Generator ===');
  console.log(`Provider  : ${providerLabel}`);
  console.log(`Compress  : ${!noCompress && hasFfmpeg() ? 'MP3 64kbps (via ffmpeg)' : 'WAV/MP3 native'}`);
  console.log('Rincian audio unik:');
  console.log(`  - Aksara  : ${counts.aksara}`);
  console.log(`  - Kanji   : ${counts.kanji}`);
  console.log(`  - Kosakata: ${counts.vocab}`);
  console.log(`  - Bunpou  : ${counts.bunpou}`);
  console.log(`  - Kuis    : ${counts.quiz}`);
  console.log(`  - Reading  : ${counts.reading}`);
  console.log(`  - Dialog   : ${counts.dialog} (${dialogMultiCount} dialog 2-suara + ${counts.dialog - dialogMultiCount} baris per pembicara)`);
  console.log(`  - Listen v4: ${counts.listening_v4} (${listeningV4MultiCount} dialog 2-suara + ${counts.listening_v4 - listeningV4MultiCount} baris & pertanyaan)`);
  console.log(`  - Listen+Img: ${counts.listening_visual} (${listeningVisualMultiCount} dialog 2-suara + ${counts.listening_visual - listeningVisualMultiCount} baris & pertanyaan)`);
  console.log(`TOTAL       : ${allJobs.length} file audio\n`);

  if (dryRun) {
    console.log('Mode --dry-run selesai (tidak ada request API atau file ditulis).');
    return;
  }

  let elevenLabsVoiceMap = new Map<GeminiVoiceName, ElevenLabsVoiceInfo>();
  if (provider === 'elevenlabs') {
    if (!elevenLabsApiKey) {
      console.error('ERROR: ELEVENLABS_API_KEY belum diisi di .env.local!');
      console.error(
        'Daftar gratis di https://elevenlabs.io -> Developers / API Keys -> buat API key, lalu tambahkan ELEVENLABS_API_KEY=... di .env.local.'
      );
      process.exit(1);
    }
    try {
      const voices = await fetchElevenLabsVoices(elevenLabsApiKey);
      elevenLabsVoiceMap = buildElevenLabsVoiceMap(voices);
      console.log(
        `ElevenLabs terhubung! Ditemukan ${voices.length} suara di akun kamu.\n`
      );
    } catch (err) {
      console.error(
        `ERROR: Gagal terhubung ke ElevenLabs: ${err instanceof Error ? err.message : String(err)}`
      );
      process.exit(1);
    }
  }

  let gcloudAuth: GcloudAuth | null = null;
  if (provider === 'gcloud') {
    try {
      gcloudAuth = await resolveGcloudAuth();
      console.log(
        `Google Cloud OAuth2 terautentikasi!${gcloudAuth.quotaProject ? ` (Project: ${gcloudAuth.quotaProject})` : ''}\n`
      );
    } catch (err) {
      console.error(
        `ERROR: ${err instanceof Error ? err.message : String(err)}`
      );
      process.exit(1);
    }
  }

  if (provider === 'gemini' && !apiKey) {
    console.error(
      'ERROR: GEMINI_API_KEY belum diisi di .env.local! Tambahkan GEMINI_API_KEY atau jalankan dengan --provider=voicevox / --provider=edge.'
    );
    process.exit(1);
  }

  let voicevoxSpeakerIds = new Set<number>();
  if (provider === 'voicevox') {
    try {
      voicevoxSpeakerIds = await fetchVoicevoxAvailableSpeakers(voicevoxUrl);
      console.log(
        `VOICEVOX terhubung! Ditemukan ${voicevoxSpeakerIds.size} style suara lokal.\n`
      );
    } catch (err) {
      console.error(
        `ERROR: Tidak bisa terhubung ke VOICEVOX di ${voicevoxUrl}.`
      );
      console.error(
        'Pastikan aplikasi VOICEVOX sudah di-install dan sedang dibuka di komputer kamu (default port 50021).'
      );
      console.error(
        `Detail: ${err instanceof Error ? err.message : String(err)}`
      );
      process.exit(1);
    }
  }

  fs.mkdirSync(SINGLE_DIR, { recursive: true });
  fs.mkdirSync(DIALOG_DIR, { recursive: true });

  const manifest: Record<string, string> = fs.existsSync(MANIFEST_PATH)
    ? (JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8')) as Record<string, string>)
    : {};

  const compressToMp3 = !noCompress && hasFfmpeg();
  const targetJobs = limit && limit > 0 ? allJobs.slice(0, limit) : allJobs;

  let generated = 0;
  let skipped = 0;
  let failed = 0;

  const saveManifest = () => {
    fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf8');
  };

  for (let i = 0; i < targetJobs.length; i += 1) {
    const job = targetJobs[i];
    const hash = sha16(job.key);
    const subDir = job.kind === 'dialog' ? 'dialog' : 'single';
    const basePath = path.join(AUDIO_DIR, subDir, hash);

    // Check if already downloaded (.mp3 or .wav) unless --force is set
    const existingMp3 = `${basePath}.mp3`;
    const existingWav = `${basePath}.wav`;
    if (!forceOverwrite && fs.existsSync(existingMp3) && fs.statSync(existingMp3).size > 0) {
      manifest[job.key] = `/audio/${subDir}/${hash}.mp3`;
      skipped += 1;
      continue;
    }
    if (!forceOverwrite && fs.existsSync(existingWav) && fs.statSync(existingWav).size > 0) {
      manifest[job.key] = `/audio/${subDir}/${hash}.wav`;
      skipped += 1;
      continue;
    }

    const label =
      job.kind === 'dialog'
        ? `[dialog ${job.speakers.A}/${job.speakers.B}] ${job.lines[0]?.text.slice(0, 24)}...`
        : `[${job.category} · ${job.voice}] ${job.text.slice(0, 32)}`;
    process.stdout.write(
      `(${i + 1}/${targetJobs.length}) Generating ${label} ... `
    );

    try {
      let result: { buffer: Buffer; ext: 'wav' | 'mp3' };
      let stitchedLocally = false;
      if (job.kind === 'dialog') {
        const spA = getVoiceOption(job.speakers.A);
        const spB = getVoiceOption(job.speakers.B);
        if (provider === 'elevenlabs') {
          const elRes = await synthesizeElevenLabsDialog(
            job.lines,
            spA,
            spB,
            elevenLabsApiKey,
            elevenLabsModel,
            elevenLabsVoiceMap,
            job.category === 'listening_visual' && job.lines.length >= 5
              ? 0.58
              : 0.32
          );
          result = { buffer: elRes.buffer, ext: elRes.ext };
          stitchedLocally = elRes.reusedLines === job.lines.length;
        } else if (provider === 'gcloud' && gcloudAuth) {
          result = await synthesizeGcloudDialog(
            job.lines,
            spA,
            spB,
            gcloudAuth
          );
        } else if (provider === 'voicevox') {
          result = await synthesizeVoicevoxDialog(
            job.lines,
            spA,
            spB,
            voicevoxUrl,
            voicevoxSpeakerIds
          );
        } else if (provider === 'gemini') {
          result = await synthesizeGeminiDialog(
            job.lines,
            spA,
            spB,
            apiKey,
            model
          );
        } else {
          result = await synthesizeEdgeDialog(job.lines, spA, spB);
        }
      } else {
        const voiceOpt = getVoiceOption(job.voice);
        if (provider === 'elevenlabs') {
          result = await synthesizeElevenLabsSingle(
            job.text,
            voiceOpt,
            elevenLabsApiKey,
            elevenLabsModel,
            elevenLabsVoiceMap
          );
        } else if (provider === 'gcloud' && gcloudAuth) {
          result = await synthesizeGcloudSingle(
            job.text,
            voiceOpt,
            gcloudAuth
          );
        } else if (provider === 'voicevox') {
          result = await synthesizeVoicevoxSingle(
            job.text,
            voiceOpt,
            voicevoxUrl,
            voicevoxSpeakerIds
          );
        } else if (provider === 'gemini') {
          result = await synthesizeGeminiSingle(
            job.text,
            voiceOpt,
            apiKey,
            model
          );
        } else {
          result = await synthesizeEdgeSingle(job.text, voiceOpt);
        }
      }

      const savedFile = saveAudioFile(
        basePath,
        result.buffer,
        result.ext,
        compressToMp3
      );
      const relUrl = `/audio/${subDir}/${path.basename(savedFile)}`;
      manifest[job.key] = relUrl;
      generated += 1;
      console.log(
        `OK (${Math.round(fs.statSync(savedFile).size / 1024)} KB)${stitchedLocally ? ' [stitched 0 kredit]' : ''}`
      );

      if (generated % 10 === 0) {
        saveManifest();
      }
      if (delayMs > 0 && !stitchedLocally) {
        await sleep(delayMs);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      failed += 1;
      console.log(`GAGAL: ${msg}`);
      if (msg.includes('quota_exceeded')) {
        console.error(
          '\nKredit ElevenLabs habis — menghentikan proses agar tidak mengulang error.'
        );
        break;
      }
    }
  }

  saveManifest();
  console.log('\n=== Selesai ===');
  console.log(`Baru dibuat : ${generated}`);
  console.log(`Sudah ada   : ${skipped}`);
  console.log(`Gagal       : ${failed}`);
  console.log(`Manifest    : public/audio/manifest.json (${Object.keys(manifest).length} entri)\n`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
