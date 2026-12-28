import type { QuizExtraGroupData } from '../quiz-types';
import { QUIZ_EXTRA_NOUN_PEOPLE } from './noun-people';
import { QUIZ_EXTRA_NOUN_TIME } from './noun-time';
import { QUIZ_EXTRA_NOUN_PLACE } from './noun-place';
import { QUIZ_EXTRA_NOUN_FOOD } from './noun-food';
import { QUIZ_EXTRA_NOUN_THINGS } from './noun-things';
import { QUIZ_EXTRA_NOUN_BODY } from './noun-body';
import { QUIZ_EXTRA_NOUN_NATURE } from './noun-nature';
import { QUIZ_EXTRA_NOUN_TRANSPORT } from './noun-transport';
import { QUIZ_EXTRA_NOUN_GENERAL } from './noun-general';

export const QUIZ_EXTRA_BY_TOPIC: Record<string, QuizExtraGroupData> = {
  'noun-people': QUIZ_EXTRA_NOUN_PEOPLE,
  'noun-time': QUIZ_EXTRA_NOUN_TIME,
  'noun-place': QUIZ_EXTRA_NOUN_PLACE,
  'noun-food': QUIZ_EXTRA_NOUN_FOOD,
  'noun-things': QUIZ_EXTRA_NOUN_THINGS,
  'noun-body': QUIZ_EXTRA_NOUN_BODY,
  'noun-nature': QUIZ_EXTRA_NOUN_NATURE,
  'noun-transport': QUIZ_EXTRA_NOUN_TRANSPORT,
  'noun-general': QUIZ_EXTRA_NOUN_GENERAL,
};
