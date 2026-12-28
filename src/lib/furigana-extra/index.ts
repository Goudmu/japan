import { FURIGANA_NOUN_PEOPLE } from './noun-people';
import { FURIGANA_NOUN_TIME } from './noun-time';
import { FURIGANA_NOUN_PLACE } from './noun-place';
import { FURIGANA_NOUN_FOOD } from './noun-food';
import { FURIGANA_NOUN_THINGS } from './noun-things';
import { FURIGANA_NOUN_BODY } from './noun-body';
import { FURIGANA_NOUN_NATURE } from './noun-nature';
import { FURIGANA_NOUN_TRANSPORT } from './noun-transport';
import { FURIGANA_NOUN_GENERAL } from './noun-general';

/** Gabungan kamus furigana tambahan per kelompok kata (dipakai oleh furigana.ts). */
export const QUIZ_TOPIC_FURIGANA: Record<string, string> = {
  ...FURIGANA_NOUN_PEOPLE,
  ...FURIGANA_NOUN_TIME,
  ...FURIGANA_NOUN_PLACE,
  ...FURIGANA_NOUN_FOOD,
  ...FURIGANA_NOUN_THINGS,
  ...FURIGANA_NOUN_BODY,
  ...FURIGANA_NOUN_NATURE,
  ...FURIGANA_NOUN_TRANSPORT,
  ...FURIGANA_NOUN_GENERAL,
};
