import type { QuizReadingRaw } from '@/data/readings/types';
import { N5_NEW_READINGS_BY_UNIT } from '../new-readings';
import { N5_READINGS_UNIT_1_A } from './unit-1-a';
import { N5_READINGS_UNIT_1_B } from './unit-1-b';
import { N5_READINGS_UNIT_1_C } from './unit-1-c';
import { N5_READINGS_UNIT_2_A } from './unit-2-a';
import { N5_READINGS_UNIT_2_B } from './unit-2-b';
import { N5_READINGS_UNIT_2_C } from './unit-2-c';
import { N5_READINGS_UNIT_3_A } from './unit-3-a';
import { N5_READINGS_UNIT_3_B } from './unit-3-b';
import { N5_READINGS_UNIT_3_C } from './unit-3-c';
import { N5_READINGS_UNIT_4_A } from './unit-4-a';
import { N5_READINGS_UNIT_4_B } from './unit-4-b';
import { N5_READINGS_UNIT_4_C } from './unit-4-c';
import { N5_READINGS_UNIT_5_A } from './unit-5-a';
import { N5_READINGS_UNIT_5_B } from './unit-5-b';
import { N5_READINGS_UNIT_5_C } from './unit-5-c';
import { N5_READINGS_UNIT_6_A } from './unit-6-a';
import { N5_READINGS_UNIT_6_B } from './unit-6-b';
import { N5_READINGS_UNIT_6_C } from './unit-6-c';
import { N5_READINGS_UNIT_7_A } from './unit-7-a';
import { N5_READINGS_UNIT_7_B } from './unit-7-b';
import { N5_READINGS_UNIT_7_C } from './unit-7-c';
import { N5_READINGS_UNIT_8_A } from './unit-8-a';
import { N5_READINGS_UNIT_8_B } from './unit-8-b';
import { N5_READINGS_UNIT_8_C } from './unit-8-c';

export const N5_ALL_READINGS_BY_UNIT: Record<string, QuizReadingRaw[]> = {
  'n5-unit-1': [
    ...(N5_NEW_READINGS_BY_UNIT['n5-unit-1'] ?? []),
    ...N5_READINGS_UNIT_1_A,
    ...N5_READINGS_UNIT_1_B,
    ...N5_READINGS_UNIT_1_C,
  ],
  'n5-unit-2': [
    ...(N5_NEW_READINGS_BY_UNIT['n5-unit-2'] ?? []),
    ...N5_READINGS_UNIT_2_A,
    ...N5_READINGS_UNIT_2_B,
    ...N5_READINGS_UNIT_2_C,
  ],
  'n5-unit-3': [
    ...(N5_NEW_READINGS_BY_UNIT['n5-unit-3'] ?? []),
    ...N5_READINGS_UNIT_3_A,
    ...N5_READINGS_UNIT_3_B,
    ...N5_READINGS_UNIT_3_C,
  ],
  'n5-unit-4': [
    ...(N5_NEW_READINGS_BY_UNIT['n5-unit-4'] ?? []),
    ...N5_READINGS_UNIT_4_A,
    ...N5_READINGS_UNIT_4_B,
    ...N5_READINGS_UNIT_4_C,
  ],
  'n5-unit-5': [
    ...(N5_NEW_READINGS_BY_UNIT['n5-unit-5'] ?? []),
    ...N5_READINGS_UNIT_5_A,
    ...N5_READINGS_UNIT_5_B,
    ...N5_READINGS_UNIT_5_C,
  ],
  'n5-unit-6': [
    ...(N5_NEW_READINGS_BY_UNIT['n5-unit-6'] ?? []),
    ...N5_READINGS_UNIT_6_A,
    ...N5_READINGS_UNIT_6_B,
    ...N5_READINGS_UNIT_6_C,
  ],
  'n5-unit-7': [
    ...(N5_NEW_READINGS_BY_UNIT['n5-unit-7'] ?? []),
    ...N5_READINGS_UNIT_7_A,
    ...N5_READINGS_UNIT_7_B,
    ...N5_READINGS_UNIT_7_C,
  ],
  'n5-unit-8': [
    ...(N5_NEW_READINGS_BY_UNIT['n5-unit-8'] ?? []),
    ...N5_READINGS_UNIT_8_A,
    ...N5_READINGS_UNIT_8_B,
    ...N5_READINGS_UNIT_8_C,
  ],
};
