import type { QuizListeningRaw } from '../listening/types';
import {
  LISTENING_V4_NOUN_PEOPLE,
  LISTENING_V4_NOUN_TIME,
  LISTENING_V4_NOUN_PLACE,
} from './group-1';
import {
  LISTENING_V4_NOUN_FOOD,
  LISTENING_V4_NOUN_THINGS,
  LISTENING_V4_NOUN_BODY,
} from './group-2';
import {
  LISTENING_V4_NOUN_NATURE,
  LISTENING_V4_NOUN_TRANSPORT,
  LISTENING_V4_NOUN_GENERAL,
} from './group-3';
import { EXTRA_LISTENING_V4_NOUN_PEOPLE } from './extra-noun-people';
import { EXTRA_LISTENING_V4_NOUN_TIME } from './extra-noun-time';
import { EXTRA_LISTENING_V4_NOUN_PLACE } from './extra-noun-place';
import { EXTRA_LISTENING_V4_NOUN_FOOD } from './extra-noun-food';
import { EXTRA_LISTENING_V4_NOUN_THINGS } from './extra-noun-things';
import { EXTRA_LISTENING_V4_NOUN_BODY } from './extra-noun-body';
import { EXTRA_LISTENING_V4_NOUN_NATURE } from './extra-noun-nature';
import { EXTRA_LISTENING_V4_NOUN_TRANSPORT } from './extra-noun-transport';
import { EXTRA_LISTENING_V4_NOUN_GENERAL } from './extra-noun-general';

export const QUIZ_LISTENING_V4_BY_TOPIC: Record<string, QuizListeningRaw[]> = {
  'noun-people': [
    ...LISTENING_V4_NOUN_PEOPLE,
    ...EXTRA_LISTENING_V4_NOUN_PEOPLE,
  ],
  'noun-time': [...LISTENING_V4_NOUN_TIME, ...EXTRA_LISTENING_V4_NOUN_TIME],
  'noun-place': [...LISTENING_V4_NOUN_PLACE, ...EXTRA_LISTENING_V4_NOUN_PLACE],
  'noun-food': [...LISTENING_V4_NOUN_FOOD, ...EXTRA_LISTENING_V4_NOUN_FOOD],
  'noun-things': [
    ...LISTENING_V4_NOUN_THINGS,
    ...EXTRA_LISTENING_V4_NOUN_THINGS,
  ],
  'noun-body': [...LISTENING_V4_NOUN_BODY, ...EXTRA_LISTENING_V4_NOUN_BODY],
  'noun-nature': [
    ...LISTENING_V4_NOUN_NATURE,
    ...EXTRA_LISTENING_V4_NOUN_NATURE,
  ],
  'noun-transport': [
    ...LISTENING_V4_NOUN_TRANSPORT,
    ...EXTRA_LISTENING_V4_NOUN_TRANSPORT,
  ],
  'noun-general': [
    ...LISTENING_V4_NOUN_GENERAL,
    ...EXTRA_LISTENING_V4_NOUN_GENERAL,
  ],
};
