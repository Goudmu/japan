export type DictationVideoCategory =
  | 'podcast'
  | 'vlog'
  | 'listening'
  | 'conversation';

export const DICTATION_CATEGORY_META: Record<
  DictationVideoCategory,
  { label: string; icon: string }
> = {
  listening: { label: 'Listening N5', icon: '🎧' },
  podcast: { label: 'Podcast N5', icon: '🎙️' },
  vlog: { label: 'Vlog Jepang', icon: '📹' },
  conversation: { label: 'Percakapan', icon: '💬' },
};

export interface DictationSentence {
  id: string;
  /** Exact start time in seconds on the YouTube video */
  startSec: number;
  /** Exact end time in seconds where the video auto-pauses */
  endSec: number;
  /** Full Japanese sentence (natural N5 Japanese) */
  jp: string;
  /** Ordered word/phrase tokens matching the spoken sentence */
  tokens: string[];
  /** Optional distractor tokens for challenge mode */
  distractors?: string[];
  /** Alternative valid joined strings (if multiple orders are acceptable) */
  altSentences?: string[];
  /** Indonesian translation */
  artiId: string;
  /** Optional short Indonesian explanation of key N5 grammar/vocabulary */
  exp?: string;
}

export interface DictationVideoLesson {
  id: string;
  youtubeId: string;
  youtubeUrl: string;
  title: string;
  channel: string;
  category: DictationVideoCategory;
  level: 'N5';
  durationLabel: string;
  descriptionId: string;
  hasBurnedInSubtitles?: boolean;
  subtitleMaskHint?: string;
  sentences: DictationSentence[];
}
