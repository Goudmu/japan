import type { QuizReadingRaw } from './types';
import { READINGS_NOUN_PEOPLE } from './noun-people';
import { READINGS_NOUN_PEOPLE_PART2 } from './noun-people-part2';
import { READINGS_NOUN_PEOPLE_PART3 } from './noun-people-part3';
import { READINGS_NOUN_PEOPLE_PART4 } from './noun-people-part4';
import { READINGS_NOUN_PEOPLE_PART5 } from './noun-people-part5';
import { READINGS_NOUN_TIME } from './noun-time';
import { READINGS_NOUN_TIME_PART2 } from './noun-time-part2';
import { READINGS_NOUN_TIME_PART3 } from './noun-time-part3';
import { READINGS_NOUN_TIME_PART4 } from './noun-time-part4';
import { READINGS_NOUN_TIME_PART5 } from './noun-time-part5';
import { READINGS_NOUN_PLACE } from './noun-place';
import { READINGS_NOUN_PLACE_PART2 } from './noun-place-part2';
import { READINGS_NOUN_PLACE_PART3 } from './noun-place-part3';
import { READINGS_NOUN_PLACE_PART4 } from './noun-place-part4';
import { READINGS_NOUN_PLACE_PART5 } from './noun-place-part5';
import { READINGS_NOUN_FOOD } from './noun-food';
import { READINGS_NOUN_FOOD_PART2 } from './noun-food-part2';
import { READINGS_NOUN_FOOD_PART3 } from './noun-food-part3';
import { READINGS_NOUN_FOOD_PART4 } from './noun-food-part4';
import { READINGS_NOUN_FOOD_PART5 } from './noun-food-part5';
import { READINGS_NOUN_THINGS } from './noun-things';
import { READINGS_NOUN_THINGS_PART2 } from './noun-things-part2';
import { READINGS_NOUN_THINGS_PART3 } from './noun-things-part3';
import { READINGS_NOUN_THINGS_PART4 } from './noun-things-part4';
import { READINGS_NOUN_THINGS_PART5 } from './noun-things-part5';
import { READINGS_NOUN_BODY } from './noun-body';
import { READINGS_NOUN_BODY_PART2 } from './noun-body-part2';
import { READINGS_NOUN_BODY_PART3 } from './noun-body-part3';
import { READINGS_NOUN_BODY_PART4 } from './noun-body-part4';
import { READINGS_NOUN_BODY_PART5 } from './noun-body-part5';
import { READINGS_NOUN_NATURE } from './noun-nature';
import { READINGS_NOUN_NATURE_PART2 } from './noun-nature-part2';
import { READINGS_NOUN_NATURE_PART3 } from './noun-nature-part3';
import { READINGS_NOUN_NATURE_PART4 } from './noun-nature-part4';
import { READINGS_NOUN_NATURE_PART5 } from './noun-nature-part5';
import { READINGS_NOUN_TRANSPORT } from './noun-transport';
import { READINGS_NOUN_TRANSPORT_PART2 } from './noun-transport-part2';
import { READINGS_NOUN_TRANSPORT_PART3 } from './noun-transport-part3';
import { READINGS_NOUN_TRANSPORT_PART4 } from './noun-transport-part4';
import { READINGS_NOUN_TRANSPORT_PART5 } from './noun-transport-part5';
import { READINGS_NOUN_GENERAL } from './noun-general';
import { READINGS_NOUN_GENERAL_PART2 } from './noun-general-part2';
import { READINGS_NOUN_GENERAL_PART3 } from './noun-general-part3';
import { READINGS_NOUN_GENERAL_PART4 } from './noun-general-part4';
import { READINGS_NOUN_GENERAL_PART5 } from './noun-general-part5';

export type {
  QuizReadingParagraph,
  QuizReadingSubQuestion,
  QuizReadingRaw,
} from './types';

export const QUIZ_READINGS_BY_TOPIC: Record<string, QuizReadingRaw[]> = {
  'noun-people': [
    ...READINGS_NOUN_PEOPLE,
    ...READINGS_NOUN_PEOPLE_PART2,
    ...READINGS_NOUN_PEOPLE_PART3,
    ...READINGS_NOUN_PEOPLE_PART4,
    ...READINGS_NOUN_PEOPLE_PART5,
  ],
  'noun-time': [
    ...READINGS_NOUN_TIME,
    ...READINGS_NOUN_TIME_PART2,
    ...READINGS_NOUN_TIME_PART3,
    ...READINGS_NOUN_TIME_PART4,
    ...READINGS_NOUN_TIME_PART5,
  ],
  'noun-place': [
    ...READINGS_NOUN_PLACE,
    ...READINGS_NOUN_PLACE_PART2,
    ...READINGS_NOUN_PLACE_PART3,
    ...READINGS_NOUN_PLACE_PART4,
    ...READINGS_NOUN_PLACE_PART5,
  ],
  'noun-food': [
    ...READINGS_NOUN_FOOD,
    ...READINGS_NOUN_FOOD_PART2,
    ...READINGS_NOUN_FOOD_PART3,
    ...READINGS_NOUN_FOOD_PART4,
    ...READINGS_NOUN_FOOD_PART5,
  ],
  'noun-things': [
    ...READINGS_NOUN_THINGS,
    ...READINGS_NOUN_THINGS_PART2,
    ...READINGS_NOUN_THINGS_PART3,
    ...READINGS_NOUN_THINGS_PART4,
    ...READINGS_NOUN_THINGS_PART5,
  ],
  'noun-body': [
    ...READINGS_NOUN_BODY,
    ...READINGS_NOUN_BODY_PART2,
    ...READINGS_NOUN_BODY_PART3,
    ...READINGS_NOUN_BODY_PART4,
    ...READINGS_NOUN_BODY_PART5,
  ],
  'noun-nature': [
    ...READINGS_NOUN_NATURE,
    ...READINGS_NOUN_NATURE_PART2,
    ...READINGS_NOUN_NATURE_PART3,
    ...READINGS_NOUN_NATURE_PART4,
    ...READINGS_NOUN_NATURE_PART5,
  ],
  'noun-transport': [
    ...READINGS_NOUN_TRANSPORT,
    ...READINGS_NOUN_TRANSPORT_PART2,
    ...READINGS_NOUN_TRANSPORT_PART3,
    ...READINGS_NOUN_TRANSPORT_PART4,
    ...READINGS_NOUN_TRANSPORT_PART5,
  ],
  'noun-general': [
    ...READINGS_NOUN_GENERAL,
    ...READINGS_NOUN_GENERAL_PART2,
    ...READINGS_NOUN_GENERAL_PART3,
    ...READINGS_NOUN_GENERAL_PART4,
    ...READINGS_NOUN_GENERAL_PART5,
  ],
};
