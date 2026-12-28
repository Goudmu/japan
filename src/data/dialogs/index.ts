import type { QuizDialogRaw } from './types';
import { DIALOGS_NOUN_PEOPLE } from './noun-people';
import { DIALOGS_NOUN_PEOPLE_PART2 } from './noun-people-part2';
import { DIALOGS_NOUN_PEOPLE_PART3 } from './noun-people-part3';
import { DIALOGS_NOUN_TIME } from './noun-time';
import { DIALOGS_NOUN_TIME_PART2 } from './noun-time-part2';
import { DIALOGS_NOUN_TIME_PART3 } from './noun-time-part3';
import { DIALOGS_NOUN_PLACE } from './noun-place';
import { DIALOGS_NOUN_PLACE_PART2 } from './noun-place-part2';
import { DIALOGS_NOUN_PLACE_PART3 } from './noun-place-part3';
import { DIALOGS_NOUN_FOOD } from './noun-food';
import { DIALOGS_NOUN_FOOD_PART2 } from './noun-food-part2';
import { DIALOGS_NOUN_FOOD_PART3 } from './noun-food-part3';
import { DIALOGS_NOUN_THINGS } from './noun-things';
import { DIALOGS_NOUN_THINGS_PART2 } from './noun-things-part2';
import { DIALOGS_NOUN_THINGS_PART3 } from './noun-things-part3';
import { DIALOGS_NOUN_BODY } from './noun-body';
import { DIALOGS_NOUN_BODY_PART2 } from './noun-body-part2';
import { DIALOGS_NOUN_BODY_PART3 } from './noun-body-part3';
import { DIALOGS_NOUN_NATURE } from './noun-nature';
import { DIALOGS_NOUN_NATURE_PART2 } from './noun-nature-part2';
import { DIALOGS_NOUN_NATURE_PART3 } from './noun-nature-part3';
import { DIALOGS_NOUN_TRANSPORT } from './noun-transport';
import { DIALOGS_NOUN_TRANSPORT_PART2 } from './noun-transport-part2';
import { DIALOGS_NOUN_TRANSPORT_PART3 } from './noun-transport-part3';
import { DIALOGS_NOUN_GENERAL } from './noun-general';
import { DIALOGS_NOUN_GENERAL_PART2 } from './noun-general-part2';
import { DIALOGS_NOUN_GENERAL_PART3 } from './noun-general-part3';

export type { QuizDialogLine, QuizDialogRaw } from './types';

export const QUIZ_DIALOGS_BY_TOPIC: Record<string, QuizDialogRaw[]> = {
  'noun-people': [
    ...DIALOGS_NOUN_PEOPLE,
    ...DIALOGS_NOUN_PEOPLE_PART2,
    ...DIALOGS_NOUN_PEOPLE_PART3,
  ],
  'noun-time': [
    ...DIALOGS_NOUN_TIME,
    ...DIALOGS_NOUN_TIME_PART2,
    ...DIALOGS_NOUN_TIME_PART3,
  ],
  'noun-place': [
    ...DIALOGS_NOUN_PLACE,
    ...DIALOGS_NOUN_PLACE_PART2,
    ...DIALOGS_NOUN_PLACE_PART3,
  ],
  'noun-food': [
    ...DIALOGS_NOUN_FOOD,
    ...DIALOGS_NOUN_FOOD_PART2,
    ...DIALOGS_NOUN_FOOD_PART3,
  ],
  'noun-things': [
    ...DIALOGS_NOUN_THINGS,
    ...DIALOGS_NOUN_THINGS_PART2,
    ...DIALOGS_NOUN_THINGS_PART3,
  ],
  'noun-body': [
    ...DIALOGS_NOUN_BODY,
    ...DIALOGS_NOUN_BODY_PART2,
    ...DIALOGS_NOUN_BODY_PART3,
  ],
  'noun-nature': [
    ...DIALOGS_NOUN_NATURE,
    ...DIALOGS_NOUN_NATURE_PART2,
    ...DIALOGS_NOUN_NATURE_PART3,
  ],
  'noun-transport': [
    ...DIALOGS_NOUN_TRANSPORT,
    ...DIALOGS_NOUN_TRANSPORT_PART2,
    ...DIALOGS_NOUN_TRANSPORT_PART3,
  ],
  'noun-general': [
    ...DIALOGS_NOUN_GENERAL,
    ...DIALOGS_NOUN_GENERAL_PART2,
    ...DIALOGS_NOUN_GENERAL_PART3,
  ],
};
