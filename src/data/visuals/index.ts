import type { QuizVisualRaw } from './types';
import { VISUALS_NOUN_PEOPLE } from './noun-people';
import { VISUALS_NOUN_PEOPLE_PART2 } from './noun-people-part2';
import { VISUALS_NOUN_PEOPLE_PART3 } from './noun-people-part3';
import { VISUALS_NOUN_TIME } from './noun-time';
import { VISUALS_NOUN_TIME_PART2 } from './noun-time-part2';
import { VISUALS_NOUN_TIME_PART3 } from './noun-time-part3';
import { VISUALS_NOUN_PLACE } from './noun-place';
import { VISUALS_NOUN_PLACE_PART2 } from './noun-place-part2';
import { VISUALS_NOUN_PLACE_PART3 } from './noun-place-part3';
import { VISUALS_NOUN_FOOD } from './noun-food';
import { VISUALS_NOUN_FOOD_PART2 } from './noun-food-part2';
import { VISUALS_NOUN_FOOD_PART3 } from './noun-food-part3';
import { VISUALS_NOUN_THINGS } from './noun-things';
import { VISUALS_NOUN_THINGS_PART2 } from './noun-things-part2';
import { VISUALS_NOUN_THINGS_PART3 } from './noun-things-part3';
import { VISUALS_NOUN_BODY } from './noun-body';
import { VISUALS_NOUN_BODY_PART2 } from './noun-body-part2';
import { VISUALS_NOUN_BODY_PART3 } from './noun-body-part3';
import { VISUALS_NOUN_NATURE } from './noun-nature';
import { VISUALS_NOUN_NATURE_PART2 } from './noun-nature-part2';
import { VISUALS_NOUN_NATURE_PART3 } from './noun-nature-part3';
import { VISUALS_NOUN_TRANSPORT } from './noun-transport';
import { VISUALS_NOUN_TRANSPORT_PART2 } from './noun-transport-part2';
import { VISUALS_NOUN_TRANSPORT_PART3 } from './noun-transport-part3';
import { VISUALS_NOUN_GENERAL } from './noun-general';
import { VISUALS_NOUN_GENERAL_PART2 } from './noun-general-part2';
import { VISUALS_NOUN_GENERAL_PART3 } from './noun-general-part3';

export type { QuizVisualRaw, QuizVisualSpec } from './types';

export const QUIZ_VISUALS_BY_TOPIC: Record<string, QuizVisualRaw[]> = {
  'noun-people': [
    ...VISUALS_NOUN_PEOPLE,
    ...VISUALS_NOUN_PEOPLE_PART2,
    ...VISUALS_NOUN_PEOPLE_PART3,
  ],
  'noun-time': [
    ...VISUALS_NOUN_TIME,
    ...VISUALS_NOUN_TIME_PART2,
    ...VISUALS_NOUN_TIME_PART3,
  ],
  'noun-place': [
    ...VISUALS_NOUN_PLACE,
    ...VISUALS_NOUN_PLACE_PART2,
    ...VISUALS_NOUN_PLACE_PART3,
  ],
  'noun-food': [
    ...VISUALS_NOUN_FOOD,
    ...VISUALS_NOUN_FOOD_PART2,
    ...VISUALS_NOUN_FOOD_PART3,
  ],
  'noun-things': [
    ...VISUALS_NOUN_THINGS,
    ...VISUALS_NOUN_THINGS_PART2,
    ...VISUALS_NOUN_THINGS_PART3,
  ],
  'noun-body': [
    ...VISUALS_NOUN_BODY,
    ...VISUALS_NOUN_BODY_PART2,
    ...VISUALS_NOUN_BODY_PART3,
  ],
  'noun-nature': [
    ...VISUALS_NOUN_NATURE,
    ...VISUALS_NOUN_NATURE_PART2,
    ...VISUALS_NOUN_NATURE_PART3,
  ],
  'noun-transport': [
    ...VISUALS_NOUN_TRANSPORT,
    ...VISUALS_NOUN_TRANSPORT_PART2,
    ...VISUALS_NOUN_TRANSPORT_PART3,
  ],
  'noun-general': [
    ...VISUALS_NOUN_GENERAL,
    ...VISUALS_NOUN_GENERAL_PART2,
    ...VISUALS_NOUN_GENERAL_PART3,
  ],
};
