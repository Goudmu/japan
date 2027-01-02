import type { QuizListeningVisualRaw } from './types';
import { N5_LV_UNIT_1 } from './unit-1';
import { N5_LV_UNIT_2 } from './unit-2';
import { N5_LV_UNIT_3 } from './unit-3';
import { N5_LV_UNIT_4 } from './unit-4';
import { N5_LV_UNIT_5 } from './unit-5';
import { N5_LV_UNIT_6 } from './unit-6';
import { N5_LV_UNIT_7 } from './unit-7';
import { N5_LV_UNIT_8 } from './unit-8';
import { N5_LV_UNIT_1_EXT } from './unit-1-ext';
import { N5_LV_UNIT_2_EXT } from './unit-2-ext';
import { N5_LV_UNIT_3_EXT } from './unit-3-ext';
import { N5_LV_UNIT_4_EXT } from './unit-4-ext';
import { N5_LV_UNIT_5_EXT } from './unit-5-ext';
import { N5_LV_UNIT_6_EXT } from './unit-6-ext';
import { N5_LV_UNIT_7_EXT } from './unit-7-ext';
import { N5_LV_UNIT_8_EXT } from './unit-8-ext';

export * from './types';

function mergeUnitStages(
  base10: QuizListeningVisualRaw[],
  ext10: QuizListeningVisualRaw[][]
): QuizListeningVisualRaw[][] {
  return Array.from({ length: 10 }, (_, idx) => {
    const first = base10[idx] ? [base10[idx]] : [];
    const extras = ext10[idx] ?? [];
    return [...first, ...extras];
  });
}

/**
 * 240 hand-crafted N5 Listening + Image questions:
 * 8 Units × 10 Stages × 3 questions per stage:
 * - Q1: Warm-up (concise N5 visual listening)
 * - Q2 & Q3: Complex JLPT N5 exam-style 6-7 turn dialogs (30+ seconds) with authentic distractors
 */
export const N5_LISTENING_VISUAL_BY_UNIT_STAGES: Record<
  string,
  QuizListeningVisualRaw[][]
> = {
  'n5-unit-1': mergeUnitStages(N5_LV_UNIT_1, N5_LV_UNIT_1_EXT),
  'n5-unit-2': mergeUnitStages(N5_LV_UNIT_2, N5_LV_UNIT_2_EXT),
  'n5-unit-3': mergeUnitStages(N5_LV_UNIT_3, N5_LV_UNIT_3_EXT),
  'n5-unit-4': mergeUnitStages(N5_LV_UNIT_4, N5_LV_UNIT_4_EXT),
  'n5-unit-5': mergeUnitStages(N5_LV_UNIT_5, N5_LV_UNIT_5_EXT),
  'n5-unit-6': mergeUnitStages(N5_LV_UNIT_6, N5_LV_UNIT_6_EXT),
  'n5-unit-7': mergeUnitStages(N5_LV_UNIT_7, N5_LV_UNIT_7_EXT),
  'n5-unit-8': mergeUnitStages(N5_LV_UNIT_8, N5_LV_UNIT_8_EXT),
};

export const N5_LISTENING_VISUAL_BY_UNIT: Record<
  string,
  QuizListeningVisualRaw[]
> = Object.fromEntries(
  Object.entries(N5_LISTENING_VISUAL_BY_UNIT_STAGES).map(([unitId, stages]) => [
    unitId,
    stages.flat(),
  ])
);
