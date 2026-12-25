import type { QuizReadingRaw } from './types';
import { READINGS_NOUN_PEOPLE } from './noun-people';
import { READINGS_NOUN_PEOPLE_PART2 } from './noun-people-part2';
import { READINGS_NOUN_TIME } from './noun-time';
import { READINGS_NOUN_TIME_PART2 } from './noun-time-part2';
import { READINGS_NOUN_PLACE } from './noun-place';
import { READINGS_NOUN_PLACE_PART2 } from './noun-place-part2';
import { READINGS_NOUN_FOOD } from './noun-food';
import { READINGS_NOUN_FOOD_PART2 } from './noun-food-part2';
import { READINGS_NOUN_THINGS } from './noun-things';
import { READINGS_NOUN_THINGS_PART2 } from './noun-things-part2';
import { READINGS_NOUN_BODY } from './noun-body';
import { READINGS_NOUN_BODY_PART2 } from './noun-body-part2';
import { READINGS_NOUN_NATURE } from './noun-nature';
import { READINGS_NOUN_NATURE_PART2 } from './noun-nature-part2';
import { READINGS_NOUN_TRANSPORT } from './noun-transport';
import { READINGS_NOUN_TRANSPORT_PART2 } from './noun-transport-part2';
import { READINGS_NOUN_GENERAL } from './noun-general';
import { READINGS_NOUN_GENERAL_PART2 } from './noun-general-part2';

export type {
  QuizReadingParagraph,
  QuizReadingSubQuestion,
  QuizReadingRaw,
} from './types';

export const QUIZ_READINGS_BY_TOPIC: Record<string, QuizReadingRaw[]> = {
  'noun-people': [...READINGS_NOUN_PEOPLE, ...READINGS_NOUN_PEOPLE_PART2],
  'noun-time': [...READINGS_NOUN_TIME, ...READINGS_NOUN_TIME_PART2],
  'noun-place': [...READINGS_NOUN_PLACE, ...READINGS_NOUN_PLACE_PART2],
  'noun-food': [...READINGS_NOUN_FOOD, ...READINGS_NOUN_FOOD_PART2],
  'noun-things': [...READINGS_NOUN_THINGS, ...READINGS_NOUN_THINGS_PART2],
  'noun-body': [...READINGS_NOUN_BODY, ...READINGS_NOUN_BODY_PART2],
  'noun-nature': [...READINGS_NOUN_NATURE, ...READINGS_NOUN_NATURE_PART2],
  'noun-transport': [
    ...READINGS_NOUN_TRANSPORT,
    ...READINGS_NOUN_TRANSPORT_PART2,
  ],
  'noun-general': [...READINGS_NOUN_GENERAL, ...READINGS_NOUN_GENERAL_PART2],
};
