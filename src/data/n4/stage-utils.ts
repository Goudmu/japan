import { N4_ALL_VOCAB_LIST } from './vocab';
import type { QuizDifficultyLevel, QuizTopicVocabRef } from '@/data/quiz';

const VOCAB_META_BY_WORD = new Map(N4_ALL_VOCAB_LIST.map((v) => [v.w, v]));

export function getN4SubId(w: string): string {
  return VOCAB_META_BY_WORD.get(w)?.subId ?? '';
}

export function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function stageDifficulty(stageNum: number): QuizDifficultyLevel {
  if (stageNum <= 3) return 'easy';
  if (stageNum <= 7) return 'medium';
  return 'hard';
}

/**
 * Distributes difficulty nicely across 15 slots in a stage while still respecting stage progression.
 */
export function slotDifficulty(
  stageNum: number,
  slot: number
): QuizDifficultyLevel {
  if (stageNum <= 3) {
    if (slot < 7) return 'easy';
    if (slot < 13) return 'medium';
    return 'hard';
  }
  if (stageNum <= 7) {
    if (slot < 4) return 'easy';
    if (slot < 11) return 'medium';
    return 'hard';
  }
  if (slot < 2) return 'easy';
  if (slot < 7) return 'medium';
  return 'hard';
}

export function pickAt<T>(arr: T[], idx: number): T {
  return arr[((idx % arr.length) + arr.length) % arr.length];
}

export function uniqueWords(
  items: QuizTopicVocabRef[],
  count: number,
  offset: number
): QuizTopicVocabRef[] {
  const out: QuizTopicVocabRef[] = [];
  const used = new Set<string>();
  if (items.length === 0) return out;
  for (let i = 0; i < items.length * 2 && out.length < count; i++) {
    const cand = items[(offset + i) % items.length];
    if (!used.has(cand.w)) {
      used.add(cand.w);
      out.push(cand);
    }
  }
  return out;
}

export function shuffleWithAnswer<T>(
  correct: T,
  distractors: [T, T, T],
  seed: number
): { options: [T, T, T, T]; answerIdx: number } {
  const arr: T[] = [correct, distractors[0], distractors[1], distractors[2]];
  let s = seed || 13;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return {
    options: [arr[0], arr[1], arr[2], arr[3]],
    answerIdx: arr.indexOf(correct),
  };
}

export function shufflePairOptions(
  correctJp: string,
  correctId: string,
  distJp: [string, string, string],
  distId: [string, string, string],
  seed: number
): {
  options: [string, string, string, string];
  optionsId: [string, string, string, string];
  answerIdx: number;
} {
  const pairs: Array<{ jp: string; id: string; ok: boolean }> = [
    { jp: correctJp, id: correctId, ok: true },
    { jp: distJp[0], id: distId[0], ok: false },
    { jp: distJp[1], id: distId[1], ok: false },
    { jp: distJp[2], id: distId[2], ok: false },
  ];
  let s = seed || 29;
  for (let i = pairs.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = pairs[i];
    pairs[i] = pairs[j];
    pairs[j] = tmp;
  }
  return {
    options: [pairs[0].jp, pairs[1].jp, pairs[2].jp, pairs[3].jp],
    optionsId: [pairs[0].id, pairs[1].id, pairs[2].id, pairs[3].id],
    answerIdx: pairs.findIndex((p) => p.ok),
  };
}

/**
 * Ensures 2 dialog distractors never collide with any of the 3 answers or with each other.
 */
export function ensureUniqueDialogDistractors(
  answers: [string, string, string],
  candidates: string[],
  fallbacks: string[]
): [string, string] {
  const used = new Set<string>(answers);
  const out: string[] = [];
  for (const c of [...candidates, ...fallbacks]) {
    if (c && !used.has(c)) {
      used.add(c);
      out.push(c);
      if (out.length === 2) break;
    }
  }
  while (out.length < 2) {
    const fb = `別のもの${out.length + 1}`;
    if (!used.has(fb)) {
      used.add(fb);
      out.push(fb);
    }
  }
  return [out[0], out[1]];
}

export function capitalizeId(s: string): string {
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}
