import type { QuizReadingRaw } from './types';
import { READINGS_NOUN_PEOPLE } from './noun-people';
import { READINGS_NOUN_TIME } from './noun-time';
import { READINGS_NOUN_PLACE } from './noun-place';
import { READINGS_NOUN_FOOD } from './noun-food';
import { READINGS_NOUN_THINGS } from './noun-things';
import { READINGS_NOUN_BODY } from './noun-body';
import { READINGS_NOUN_NATURE } from './noun-nature';
import { READINGS_NOUN_TRANSPORT } from './noun-transport';
import { READINGS_NOUN_GENERAL } from './noun-general';

export type {
  QuizReadingParagraph,
  QuizReadingSubQuestion,
  QuizReadingRaw,
} from './types';

export const QUIZ_READINGS_BY_TOPIC: Record<string, QuizReadingRaw[]> = {
  'noun-people': READINGS_NOUN_PEOPLE,
  'noun-time': READINGS_NOUN_TIME,
  'noun-place': READINGS_NOUN_PLACE,
  'noun-food': READINGS_NOUN_FOOD,
  'noun-things': READINGS_NOUN_THINGS,
  'noun-body': READINGS_NOUN_BODY,
  'noun-nature': READINGS_NOUN_NATURE,
  'noun-transport': READINGS_NOUN_TRANSPORT,
  'noun-general': READINGS_NOUN_GENERAL,
};
