import type { QuizListeningRaw } from '@/data/listening/types';
import { N5_NEW_LISTENING_BY_UNIT } from '../new-listening';
import { N5_LISTENING_UNIT_1_A } from './unit-1-a';
import { N5_LISTENING_UNIT_1_B } from './unit-1-b';
import { N5_LISTENING_UNIT_2_A } from './unit-2-a';
import { N5_LISTENING_UNIT_2_B } from './unit-2-b';
import { N5_LISTENING_UNIT_3_A } from './unit-3-a';
import { N5_LISTENING_UNIT_3_B } from './unit-3-b';
import { N5_LISTENING_UNIT_4_A } from './unit-4-a';
import { N5_LISTENING_UNIT_4_B } from './unit-4-b';
import { N5_LISTENING_UNIT_5_A } from './unit-5-a';
import { N5_LISTENING_UNIT_5_B } from './unit-5-b';
import { N5_LISTENING_UNIT_6_A } from './unit-6-a';
import { N5_LISTENING_UNIT_6_B } from './unit-6-b';
import { N5_LISTENING_UNIT_7_A } from './unit-7-a';
import { N5_LISTENING_UNIT_7_B } from './unit-7-b';
import { N5_LISTENING_UNIT_8_A } from './unit-8-a';
import { N5_LISTENING_UNIT_8_B } from './unit-8-b';

export const N5_ALL_LISTENING_BY_UNIT: Record<string, QuizListeningRaw[]> = {
  'n5-unit-1': [
    ...(N5_NEW_LISTENING_BY_UNIT['n5-unit-1'] ?? []),
    ...N5_LISTENING_UNIT_1_A,
    ...N5_LISTENING_UNIT_1_B,
  ],
  'n5-unit-2': [
    ...(N5_NEW_LISTENING_BY_UNIT['n5-unit-2'] ?? []),
    ...N5_LISTENING_UNIT_2_A,
    ...N5_LISTENING_UNIT_2_B,
  ],
  'n5-unit-3': [
    ...(N5_NEW_LISTENING_BY_UNIT['n5-unit-3'] ?? []),
    ...N5_LISTENING_UNIT_3_A,
    ...N5_LISTENING_UNIT_3_B,
  ],
  'n5-unit-4': [
    ...(N5_NEW_LISTENING_BY_UNIT['n5-unit-4'] ?? []),
    ...N5_LISTENING_UNIT_4_A,
    ...N5_LISTENING_UNIT_4_B,
  ],
  'n5-unit-5': [
    ...(N5_NEW_LISTENING_BY_UNIT['n5-unit-5'] ?? []),
    ...N5_LISTENING_UNIT_5_A,
    ...N5_LISTENING_UNIT_5_B,
  ],
  'n5-unit-6': [
    ...(N5_NEW_LISTENING_BY_UNIT['n5-unit-6'] ?? []),
    ...N5_LISTENING_UNIT_6_A,
    ...N5_LISTENING_UNIT_6_B,
  ],
  'n5-unit-7': [
    ...(N5_NEW_LISTENING_BY_UNIT['n5-unit-7'] ?? []),
    ...N5_LISTENING_UNIT_7_A,
    ...N5_LISTENING_UNIT_7_B,
  ],
  'n5-unit-8': [
    ...(N5_NEW_LISTENING_BY_UNIT['n5-unit-8'] ?? []),
    ...N5_LISTENING_UNIT_8_A,
    ...N5_LISTENING_UNIT_8_B,
  ],
};
