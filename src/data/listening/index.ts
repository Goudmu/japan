import type { QuizListeningRaw } from './types';
import {
  LISTENING_NOUN_PEOPLE,
  LISTENING_NOUN_TIME,
  LISTENING_NOUN_PLACE,
} from './group-1';
import {
  LISTENING_NOUN_FOOD,
  LISTENING_NOUN_THINGS,
  LISTENING_NOUN_BODY,
} from './group-2';
import {
  LISTENING_NOUN_NATURE,
  LISTENING_NOUN_TRANSPORT,
  LISTENING_NOUN_GENERAL,
} from './group-3';

export type { QuizListeningLine, QuizListeningRaw } from './types';

export const QUIZ_LISTENING_BY_TOPIC: Record<string, QuizListeningRaw[]> = {
  'noun-people': LISTENING_NOUN_PEOPLE,
  'noun-time': LISTENING_NOUN_TIME,
  'noun-place': LISTENING_NOUN_PLACE,
  'noun-food': LISTENING_NOUN_FOOD,
  'noun-things': LISTENING_NOUN_THINGS,
  'noun-body': LISTENING_NOUN_BODY,
  'noun-nature': LISTENING_NOUN_NATURE,
  'noun-transport': LISTENING_NOUN_TRANSPORT,
  'noun-general': LISTENING_NOUN_GENERAL,
};
