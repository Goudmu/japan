import type { KanjiEntry } from '@/data/kanji';
import type { VocabEntry } from '@/data/vocab';

export function shuffleArray<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function hasKanji(str: string): boolean {
  return /[\u4e00-\u9faf]/.test(str || '');
}

export function simpleHash(str: string): string {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

export function normalizeIdentifier(id: string): string {
  return String(id || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9@._-]/g, '');
}

export function getKanjiSpeechText(kanjiObj: KanjiEntry): string {
  if (kanjiObj.reading) {
    return kanjiObj.reading;
  }
  if (kanjiObj.kun && kanjiObj.kun !== '—') {
    return kanjiObj.kun.split('・')[0].replace(/[()]/g, '');
  }
  if (kanjiObj.on && kanjiObj.on !== '—') {
    return kanjiObj.on.split('・')[0];
  }
  return kanjiObj.word || kanjiObj.k;
}

export function getKanjiReadingLabel(kanjiObj: KanjiEntry): string {
  if (kanjiObj.reading) {
    return kanjiObj.reading;
  }
  const parts: string[] = [];
  if (kanjiObj.kun && kanjiObj.kun !== '—') parts.push(kanjiObj.kun);
  if (kanjiObj.on && kanjiObj.on !== '—') parts.push(kanjiObj.on);
  return parts.join(' / ');
}

export function getVocabSpeechText(vocabObj: VocabEntry): string {
  return (vocabObj.r || vocabObj.w).split('/')[0].trim();
}

export function getVocabShadowTarget(vocabObj: VocabEntry): string {
  return vocabObj.w.split('/')[0].trim();
}
