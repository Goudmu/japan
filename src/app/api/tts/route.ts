import { NextResponse } from 'next/server';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const ALLOWED_VOICES = new Set([
  'ja-JP-NanamiNeural',
  'ja-JP-KeitaNeural',
]);

const DEFAULT_VOICE = 'ja-JP-NanamiNeural';
const DEFAULT_RATE = '-6%';
const MAX_TEXT_LENGTH = 500;
const MAX_CACHE_ENTRIES = 300;

// In-memory LRU cache on the server so repeated Japanese phrases return instantly
const audioCache = new Map<string, Uint8Array>();

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getCachedAudio(key: string): Uint8Array | undefined {
  const hit = audioCache.get(key);
  if (hit) {
    // Refresh LRU order
    audioCache.delete(key);
    audioCache.set(key, hit);
  }
  return hit;
}

function setCachedAudio(key: string, data: Uint8Array): void {
  if (audioCache.has(key)) {
    audioCache.delete(key);
  } else if (audioCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = audioCache.keys().next().value;
    if (oldestKey !== undefined) {
      audioCache.delete(oldestKey);
    }
  }
  audioCache.set(key, data);
}

function normalizeRate(rawRate: string | null): string {
  if (!rawRate) return DEFAULT_RATE;
  const trimmed = rawRate.trim();
  if (/^[+-]?\d{1,2}%$/.test(trimmed)) {
    return trimmed;
  }
  return DEFAULT_RATE;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawText = searchParams.get('text') ?? '';
  const text = rawText.trim();

  if (!text) {
    return NextResponse.json({ error: 'Missing text parameter' }, { status: 400 });
  }
  if (text.length > MAX_TEXT_LENGTH) {
    return NextResponse.json(
      { error: `Text exceeds maximum length of ${MAX_TEXT_LENGTH} characters` },
      { status: 400 }
    );
  }

  const requestedVoice = searchParams.get('voice') ?? DEFAULT_VOICE;
  const voice = ALLOWED_VOICES.has(requestedVoice)
    ? requestedVoice
    : DEFAULT_VOICE;
  const rate = normalizeRate(searchParams.get('rate'));

  const cacheKey = `${voice}|${rate}|${text}`;
  const cached = getCachedAudio(cacheKey);
  if (cached) {
    return new NextResponse(Buffer.from(cached), {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-TTS-Cache': 'HIT',
      },
    });
  }

  const tts = new MsEdgeTTS({
    connectionTimeoutMs: 8000,
    synthesisTimeoutMs: 15000,
  });

  try {
    await tts.setMetadata(
      voice,
      OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3
    );

    const safeText = escapeXml(text);
    const { audioStream } = tts.toStream(safeText, { rate });

    const chunks: Buffer[] = [];
    for await (const chunk of audioStream) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }

    const audioBuffer = Buffer.concat(chunks);
    if (audioBuffer.length === 0) {
      return NextResponse.json(
        { error: 'No audio generated' },
        { status: 502 }
      );
    }

    setCachedAudio(cacheKey, new Uint8Array(audioBuffer));

    return new NextResponse(audioBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-TTS-Cache': 'MISS',
      },
    });
  } catch (err) {
    console.error('[api/tts] Edge TTS synthesis failed:', err);
    return NextResponse.json(
      { error: 'TTS synthesis failed' },
      { status: 502 }
    );
  } finally {
    try {
      tts.close();
    } catch {
      // ignore close errors
    }
  }
}
