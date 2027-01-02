import type { N5VocabThemeResolved } from './vocab-themes';
import type { N5UnitQuizContent } from './quiz-content';
import { N5_UNIT_STAGE_META } from './stage-meta';
import { LEGACY_CHOICE_BASE_BY_TOPIC } from './legacy-choice-base';
import { N5_ALL_DIALOGS_BY_UNIT } from './dialogs';
import { N5_ALL_READINGS_BY_UNIT } from './readings';
import { N5_ALL_LISTENING_BY_UNIT } from './listening';
import { N5_LISTENING_VISUAL_BY_UNIT_STAGES } from '@/data/listening-visual';
import { QUIZ_EXTRA_BY_TOPIC } from '@/data/quiz-extra';
import { QUIZ_VISUALS_BY_TOPIC } from '@/data/visuals';
import type {
  QuizArrangeTuple,
  QuizChoiceTuple,
  QuizDialogRaw,
  QuizDifficultyLevel,
  QuizListeningRaw,
  QuizReadingRaw,
  QuizStage,
  QuizTopicVocabRef,
  QuizVisualRaw,
} from '@/data/quiz';

const PRIMARY_LEGACY_TOPIC_BY_UNIT: Record<string, string> = {
  'n5-unit-1': 'noun-people',
  'n5-unit-2': 'noun-time',
  'n5-unit-3': 'noun-general',
  'n5-unit-4': 'noun-food',
  'n5-unit-5': 'noun-things',
  'n5-unit-6': 'noun-transport',
  'n5-unit-7': 'noun-body',
  'n5-unit-8': 'noun-nature',
};

/**
 * Legacy topic `noun-place` spans places across all 8 units (school, library,
 * restaurant, department store, station, hospital, park, etc.), so it is
 * distributed evenly across all 8 units as a shared natural N5 pool.
 */
const SHARED_LEGACY_TOPIC = 'noun-place';

const LEVEL_RANK: Record<QuizDifficultyLevel, number> = {
  easy: 0,
  medium: 1,
  hard: 2,
};

/**
 * Partition all vocab of an N5 unit into 10 balanced stages (round-robin by POS so every stage
 * mixes Kata Kerja + Kata Benda + Kata Sifat).
 */
export function partitionUnitVocabInto10(
  vocabItems: QuizTopicVocabRef[]
): QuizTopicVocabRef[][] {
  const buckets: QuizTopicVocabRef[][] = Array.from({ length: 10 }, () => []);
  const verbs = vocabItems.filter((v) => v.pos === 'verb');
  const nouns = vocabItems.filter((v) => v.pos === 'noun');
  const adjs = vocabItems.filter((v) => v.pos === 'adj');

  verbs.forEach((v, i) => buckets[i % 10].push(v));
  nouns.forEach((n, i) => buckets[(i + 3) % 10].push(n));
  adjs.forEach((a, i) => buckets[(i + 7) % 10].push(a));

  return buckets;
}

function normalizeKey(text: string): string {
  return text.replace(/[\s　。、！？!?「」『』（）()]/g, '');
}

/**
 * Distributes a unit's items (sorted easy -> medium -> hard) across 10 stages.
 * When a unit has fewer than 10 items (e.g. 5), spreads them evenly across stages 1..10
 * (e.g. stages 1, 3, 5, 7, 9). When >= 10, slices into 10 balanced contiguous chunks.
 */
function distributeUnitItemsInto10Stages<T>(
  items: T[],
  getLevel: (item: T) => QuizDifficultyLevel
): T[][] {
  const sorted = [...items].sort(
    (a, b) => LEVEL_RANK[getLevel(a)] - LEVEL_RANK[getLevel(b)]
  );
  const stages: T[][] = Array.from({ length: 10 }, () => []);
  const total = sorted.length;
  if (total === 0) return stages;

  if (total < 10) {
    for (let i = 0; i < total; i++) {
      const stageIdx = Math.floor((i * 10) / total);
      stages[stageIdx].push(sorted[i]);
    }
    return stages;
  }

  const baseSize = Math.floor(total / 10);
  const remainder = total % 10;
  let cursor = 0;
  for (let s = 0; s < 10; s++) {
    const size = baseSize + (s < remainder ? 1 : 0);
    stages[s] = sorted.slice(cursor, cursor + size);
    cursor += size;
  }
  return stages;
}

/**
 * Distributes curated hand-written items across 8 N5 units with zero duplicates,
 * prioritizing each unit's seed + primary thematic pool, then balancing with the
 * shared N5 pool (`noun-place`), and finally slicing each unit into 10 stages
 * ordered from easy -> medium -> hard.
 */
function distributeCuratedAcrossUnits<T>(
  unitIds: string[],
  getSeedForUnit: (unitId: string) => T[],
  getLegacyForTopic: (legacyTopic: string) => T[],
  getKey: (item: T) => string,
  getLevel: (item: T) => QuizDifficultyLevel
): Record<string, T[][]> {
  const globalSeen = new Set<string>();
  const unitBuckets: Record<string, T[]> = Object.fromEntries(
    unitIds.map((id) => [id, []])
  );

  const tryAdd = (unitId: string, item: T): boolean => {
    const k = getKey(item);
    if (globalSeen.has(k)) return false;
    globalSeen.add(k);
    unitBuckets[unitId].push(item);
    return true;
  };

  for (const unitId of unitIds) {
    for (const item of getSeedForUnit(unitId)) {
      tryAdd(unitId, item);
    }
  }

  for (const unitId of unitIds) {
    const legacyTopic = PRIMARY_LEGACY_TOPIC_BY_UNIT[unitId];
    if (!legacyTopic) continue;
    for (const item of getLegacyForTopic(legacyTopic)) {
      tryAdd(unitId, item);
    }
  }

  const sharedItems = getLegacyForTopic(SHARED_LEGACY_TOPIC)
    .filter((item) => !globalSeen.has(getKey(item)))
    .sort((a, b) => LEVEL_RANK[getLevel(a)] - LEVEL_RANK[getLevel(b)]);

  for (const item of sharedItems) {
    let targetUnit = unitIds[0];
    let minLen = unitBuckets[targetUnit].length;
    for (let i = 1; i < unitIds.length; i++) {
      const uid = unitIds[i];
      if (unitBuckets[uid].length < minLen) {
        minLen = unitBuckets[uid].length;
        targetUnit = uid;
      }
    }
    tryAdd(targetUnit, item);
  }

  const stagesByUnit: Record<string, T[][]> = {};
  for (const unitId of unitIds) {
    stagesByUnit[unitId] = distributeUnitItemsInto10Stages(
      unitBuckets[unitId],
      getLevel
    );
  }

  return stagesByUnit;
}

export function buildAllN5UnitsStages(
  themes: N5VocabThemeResolved[],
  seedContentByUnit: Record<string, N5UnitQuizContent>
): Record<string, QuizStage[]> {
  const unitIds = themes.map((t) => t.id);

  const furiganaByUnit = distributeCuratedAcrossUnits<QuizChoiceTuple>(
    unitIds,
    (uid) => seedContentByUnit[uid]?.furigana ?? [],
    (topic) => [
      ...(LEGACY_CHOICE_BASE_BY_TOPIC[topic]?.furigana ?? []),
      ...(QUIZ_EXTRA_BY_TOPIC[topic]?.furigana ?? []),
    ],
    (item) => normalizeKey(item[3]),
    (item) => item[6]
  );

  const grammarByUnit = distributeCuratedAcrossUnits<QuizChoiceTuple>(
    unitIds,
    (uid) => seedContentByUnit[uid]?.grammar ?? [],
    (topic) => [
      ...(LEGACY_CHOICE_BASE_BY_TOPIC[topic]?.grammar ?? []),
      ...(QUIZ_EXTRA_BY_TOPIC[topic]?.grammar ?? []),
    ],
    (item) => normalizeKey(item[3]),
    (item) => item[6]
  );

  const arrangeByUnit = distributeCuratedAcrossUnits<QuizArrangeTuple>(
    unitIds,
    (uid) => seedContentByUnit[uid]?.arrange ?? [],
    (topic) => [
      ...(LEGACY_CHOICE_BASE_BY_TOPIC[topic]?.arrange ?? []),
      ...(QUIZ_EXTRA_BY_TOPIC[topic]?.arrange ?? []),
    ],
    (item) => normalizeKey(item[1].join('')),
    (item) => item[3]
  );

  const imageByUnit = distributeCuratedAcrossUnits<QuizVisualRaw>(
    unitIds,
    () => [],
    (topic) => QUIZ_VISUALS_BY_TOPIC[topic] ?? [],
    (item) => normalizeKey(`${item.visual.kind}:${item.questionJp}:${item.fullJp}`),
    (item) => item.level
  );

  const result: Record<string, QuizStage[]> = {};

  for (const theme of themes) {
    const meta = N5_UNIT_STAGE_META[theme.id];
    const vocabBuckets = partitionUnitVocabInto10(theme.vocabItems);
    const dialogBuckets = distributeUnitItemsInto10Stages<QuizDialogRaw>(
      N5_ALL_DIALOGS_BY_UNIT[theme.id] ?? [],
      (item) => item.level
    );
    const readingBuckets = distributeUnitItemsInto10Stages<QuizReadingRaw>(
      N5_ALL_READINGS_BY_UNIT[theme.id] ?? [],
      (item) => item.level
    );
    const listeningBuckets = distributeUnitItemsInto10Stages<QuizListeningRaw>(
      N5_ALL_LISTENING_BY_UNIT[theme.id] ?? [],
      (item) => item.level
    );
    const listeningVisualStages =
      N5_LISTENING_VISUAL_BY_UNIT_STAGES[theme.id] ?? [];

    result[theme.id] = vocabBuckets.map((stageVocab, idx) => {
      const stageNumber = idx + 1;
      const title = meta?.stageTitles[idx] ?? `Tahap ${stageNumber}`;
      return {
        id: `${theme.id}-s${stageNumber}`,
        stageNumber,
        title,
        vocabItems: stageVocab,
        furigana: furiganaByUnit[theme.id][idx],
        grammar: grammarByUnit[theme.id][idx],
        arrange: arrangeByUnit[theme.id][idx],
        dialog: dialogBuckets[idx],
        reading: readingBuckets[idx],
        image: imageByUnit[theme.id][idx],
        listeningV4: listeningBuckets[idx],
        listeningVisual: listeningVisualStages[idx] ?? [],
      };
    });
  }

  return result;
}
