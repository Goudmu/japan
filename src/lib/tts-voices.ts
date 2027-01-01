export type GeminiVoiceName =
  | 'Leda'
  | 'Zephyr'
  | 'Kore'
  | 'Aoede'
  | 'Sulafat'
  | 'Gacrux'
  | 'Puck'
  | 'Fenrir'
  | 'Charon'
  | 'Orus'
  | 'Algenib';

export type TTSVoiceMode = 'auto' | GeminiVoiceName;

export type VoiceGender = 'female' | 'male';
export type VoiceAgeGroup = 'muda' | 'dewasa' | 'matang';

export interface TTSVoiceOption {
  id: GeminiVoiceName;
  label: string;
  shortLabel: string;
  gender: VoiceGender;
  ageGroup: VoiceAgeGroup;
  emoji: string;
  description: string;
  voicevox: {
    speakerId: number;
    character: string;
    speedScale: number;
  };
  edgeFallback: {
    voice: 'ja-JP-NanamiNeural' | 'ja-JP-KeitaNeural';
    pitch: string;
    rate: string;
  };
}

export const TTS_VOICES: TTSVoiceOption[] = [
  {
    id: 'Leda',
    label: 'Cewek Muda (Leda)',
    shortLabel: 'Cewek Muda',
    gender: 'female',
    ageGroup: 'muda',
    emoji: '👧',
    description: 'Ceria, muda, dan enerjik',
    voicevox: { speakerId: 8, character: '春日部つむぎ', speedScale: 0.96 },
    edgeFallback: { voice: 'ja-JP-NanamiNeural', pitch: '+6Hz', rate: '-3%' },
  },
  {
    id: 'Zephyr',
    label: 'Cewek Cerah (Zephyr)',
    shortLabel: 'Cewek Cerah',
    gender: 'female',
    ageGroup: 'muda',
    emoji: '👩',
    description: 'Jernih, ringan, mudah dipahami',
    voicevox: { speakerId: 10, character: '雨晴はう', speedScale: 0.94 },
    edgeFallback: { voice: 'ja-JP-NanamiNeural', pitch: '+2Hz', rate: '-6%' },
  },
  {
    id: 'Kore',
    label: 'Cewek Dewasa (Kore)',
    shortLabel: 'Cewek Dewasa',
    gender: 'female',
    ageGroup: 'dewasa',
    emoji: '👩‍💼',
    description: 'Tegas, rapi, artikulasi jelas',
    voicevox: { speakerId: 2, character: '四国めたん', speedScale: 0.94 },
    edgeFallback: { voice: 'ja-JP-NanamiNeural', pitch: '-3Hz', rate: '-7%' },
  },
  {
    id: 'Aoede',
    label: 'Cewek Santai (Aoede)',
    shortLabel: 'Cewek Santai',
    gender: 'female',
    ageGroup: 'dewasa',
    emoji: '👩',
    description: 'Natural, lembut, dan rileks',
    voicevox: { speakerId: 20, character: 'もち子さん', speedScale: 0.93 },
    edgeFallback: { voice: 'ja-JP-NanamiNeural', pitch: '-5Hz', rate: '-8%' },
  },
  {
    id: 'Sulafat',
    label: 'Cewek Hangat (Sulafat)',
    shortLabel: 'Cewek Hangat',
    gender: 'female',
    ageGroup: 'matang',
    emoji: '👩‍🏫',
    description: 'Ramah, hangat, seperti guru',
    voicevox: { speakerId: 16, character: '九州そら', speedScale: 0.92 },
    edgeFallback: { voice: 'ja-JP-NanamiNeural', pitch: '-8Hz', rate: '-10%' },
  },
  {
    id: 'Gacrux',
    label: 'Wanita Senior (Gacrux)',
    shortLabel: 'Wanita Senior',
    gender: 'female',
    ageGroup: 'matang',
    emoji: '👵',
    description: 'Matang, tenang, berwibawa',
    voicevox: { speakerId: 23, character: 'WhiteCUL', speedScale: 0.9 },
    edgeFallback: { voice: 'ja-JP-NanamiNeural', pitch: '-11Hz', rate: '-12%' },
  },
  {
    id: 'Puck',
    label: 'Cowok Muda (Puck)',
    shortLabel: 'Cowok Muda',
    gender: 'male',
    ageGroup: 'muda',
    emoji: '🧑',
    description: 'Lincah, ekspresif, bersemangat',
    voicevox: { speakerId: 12, character: '白上虎太郎', speedScale: 0.95 },
    edgeFallback: { voice: 'ja-JP-KeitaNeural', pitch: '+6Hz', rate: '-3%' },
  },
  {
    id: 'Fenrir',
    label: 'Cowok Enerjik (Fenrir)',
    shortLabel: 'Cowok Enerjik',
    gender: 'male',
    ageGroup: 'muda',
    emoji: '👨',
    description: 'Antusias, kuat, dan dinamis',
    voicevox: { speakerId: 11, character: '玄野武宏', speedScale: 0.95 },
    edgeFallback: { voice: 'ja-JP-KeitaNeural', pitch: '+2Hz', rate: '-5%' },
  },
  {
    id: 'Charon',
    label: 'Cowok Dewasa (Charon)',
    shortLabel: 'Cowok Dewasa',
    gender: 'male',
    ageGroup: 'dewasa',
    emoji: '👨‍💼',
    description: 'Tenang, informatif, jelas',
    voicevox: { speakerId: 21, character: '剣崎雌雄', speedScale: 0.93 },
    edgeFallback: { voice: 'ja-JP-KeitaNeural', pitch: '-3Hz', rate: '-7%' },
  },
  {
    id: 'Orus',
    label: 'Cowok Tegas (Orus)',
    shortLabel: 'Cowok Tegas',
    gender: 'male',
    ageGroup: 'dewasa',
    emoji: '👨‍🏫',
    description: 'Stabil, tegas, seperti narator',
    voicevox: { speakerId: 13, character: '青山龍星', speedScale: 0.92 },
    edgeFallback: { voice: 'ja-JP-KeitaNeural', pitch: '-7Hz', rate: '-9%' },
  },
  {
    id: 'Algenib',
    label: 'Pria Senior (Algenib)',
    shortLabel: 'Pria Senior',
    gender: 'male',
    ageGroup: 'matang',
    emoji: '👴',
    description: 'Suara berat, matang, dan dalam',
    voicevox: { speakerId: 42, character: 'ちび式じい', speedScale: 0.9 },
    edgeFallback: { voice: 'ja-JP-KeitaNeural', pitch: '-12Hz', rate: '-12%' },
  },
];

export const TTS_VOICE_MAP: Record<GeminiVoiceName, TTSVoiceOption> =
  TTS_VOICES.reduce(
    (acc, v) => {
      acc[v.id] = v;
      return acc;
    },
    {} as Record<GeminiVoiceName, TTSVoiceOption>
  );

export const DEFAULT_TTS_VOICE_MODE: TTSVoiceMode = 'auto';
export const DEFAULT_GEMINI_VOICE: GeminiVoiceName = 'Kore';

export function isGeminiVoiceName(value: string | null | undefined): value is GeminiVoiceName {
  if (!value) return false;
  return Object.prototype.hasOwnProperty.call(TTS_VOICE_MAP, value);
}

export function isTTSVoiceMode(value: string | null | undefined): value is TTSVoiceMode {
  return value === 'auto' || isGeminiVoiceName(value);
}

export function getVoiceOption(id: string | null | undefined): TTSVoiceOption {
  if (isGeminiVoiceName(id)) {
    return TTS_VOICE_MAP[id];
  }
  return TTS_VOICE_MAP[DEFAULT_GEMINI_VOICE];
}

function stableHash(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/**
 * Resolve a concrete GeminiVoiceName for single-utterance playback.
 * When mode === 'auto', deterministically selects across all diverse voices
 * (male/female, young/adult/mature) so repeated clicks hit cache while
 * different cards & questions never sound monotonous.
 */
export function resolveVoiceForText(
  mode: TTSVoiceMode,
  text: string
): GeminiVoiceName {
  if (mode !== 'auto') return mode;
  const idx = stableHash(text.trim()) % TTS_VOICES.length;
  return TTS_VOICES[idx].id;
}

/**
 * Curated contrasting speaker pairs for 2-speaker dialog questions (A & B).
 * Every pair mixes distinct gender and/or age groups so each speaker is immediately distinguishable.
 */
export const DIALOG_SPEAKER_PAIRS: ReadonlyArray<{
  A: GeminiVoiceName;
  B: GeminiVoiceName;
}> = [
  { A: 'Puck', B: 'Leda' }, // Cowok Muda <-> Cewek Muda
  { A: 'Zephyr', B: 'Charon' }, // Cewek Cerah <-> Cowok Dewasa
  { A: 'Algenib', B: 'Aoede' }, // Pria Senior <-> Cewek Santai
  { A: 'Gacrux', B: 'Fenrir' }, // Wanita Senior <-> Cowok Enerjik
  { A: 'Kore', B: 'Orus' }, // Cewek Dewasa <-> Cowok Tegas
  { A: 'Charon', B: 'Sulafat' }, // Cowok Dewasa <-> Cewek Hangat
  { A: 'Leda', B: 'Algenib' }, // Cewek Muda <-> Pria Senior
  { A: 'Puck', B: 'Gacrux' }, // Cowok Muda <-> Wanita Senior
];

export function pickDialogSpeakerPair(seed: string): {
  A: TTSVoiceOption;
  B: TTSVoiceOption;
} {
  const pair =
    DIALOG_SPEAKER_PAIRS[stableHash(seed) % DIALOG_SPEAKER_PAIRS.length];
  return {
    A: TTS_VOICE_MAP[pair.A],
    B: TTS_VOICE_MAP[pair.B],
  };
}

export interface DialogTurnInput {
  speaker: 'A' | 'B';
  text: string;
}

export interface SpeakDialogPayload {
  id: string;
  speakers: {
    A: GeminiVoiceName;
    B: GeminiVoiceName;
  };
  lines: DialogTurnInput[];
  provider?: 'elevenlabs';
  model?: string;
}

export const AUDIO_MANIFEST_URL = '/audio/manifest.json';

export function buildSingleAudioKey(
  voice: GeminiVoiceName,
  text: string
): string {
  return `single|${voice}|${text.trim()}`;
}

export function buildDialogAudioKey(
  speakers: { A: GeminiVoiceName; B: GeminiVoiceName },
  lines: DialogTurnInput[]
): string {
  const normalized = lines
    .map((l) => `${l.speaker}:${l.text.trim()}`)
    .filter((s) => s.length > 2)
    .join('|');
  return `dialog|${speakers.A}|${speakers.B}|${normalized}`;
}
