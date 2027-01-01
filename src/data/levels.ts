import { ROADMAP_DATA, TOTAL_ROADMAP_ITEMS, type RoadmapPhase } from './roadmap';
import { ALL_KANJI_LIST, KANJI_GROUPS, type KanjiEntry, type KanjiGroup } from './kanji';
import { ALL_VOCAB_LIST, VOCAB_RAW_GROUPS, type VocabEntry, type VocabMainGroup } from './vocab';
import { ALL_BUNPOU_LIST, BUNPOU_GROUPS, type BunpouEntry, type BunpouGroup } from './bunpou';
import { QUIZ_TOPIC_GROUPS, buildQuestionsForTopic, type QuizTopicGroup } from './quiz';

import { N4_ROADMAP_DATA, N4_TOTAL_ROADMAP_ITEMS } from './n4/roadmap';
import { N4_ALL_KANJI_LIST, N4_KANJI_GROUPS } from './n4/kanji';
import { N4_ALL_VOCAB_LIST, N4_VOCAB_RAW_GROUPS } from './n4/vocab';
import { N4_ALL_BUNPOU_LIST, N4_BUNPOU_GROUPS } from './n4/bunpou';
import { N4_QUIZ_TOPIC_GROUPS } from './n4/quiz';

export type JlptLevel = 'n5' | 'n4';

export interface LevelConfig {
  level: JlptLevel;
  label: string;
  title: string;
  tagline: string;
  description: string;
  roadmapTargetLabel: string;
  roadmapDescription: string;
  bunpouSubtitle: string;
  quizNavDescription: string;
  quizNavProgressLabel: string;
  includeAksara: boolean;
  includeDictation: boolean;
  roadmapData: RoadmapPhase[];
  totalRoadmapItems: number;
  kanjiGroups: KanjiGroup[];
  allKanjiList: KanjiEntry[];
  vocabGroups: VocabMainGroup[];
  allVocabList: VocabEntry[];
  bunpouGroups: BunpouGroup[];
  allBunpouList: BunpouEntry[];
  quizTopicGroups: QuizTopicGroup[];
  totalQuizCount: number;
}

function countAllQuiz(groups: QuizTopicGroup[]): number {
  return groups.reduce(
    (sum, g) => sum + buildQuestionsForTopic(g, 'all').length,
    0
  );
}

export const LEVEL_CONFIGS: Record<JlptLevel, LevelConfig> = {
  n5: {
    level: 'n5',
    label: 'N5',
    title: 'JLPT N5',
    tagline: 'Dasar & Pemula',
    description:
      'Pondasi bahasa Jepang mulai dari Hiragana & Katakana, 104 Kanji dasar, 472 kosakata harian, 61 pola tata bahasa, hingga ratusan latihan soal & video dictation.',
    roadmapTargetLabel: 'Target 12 Minggu • 4 Fase',
    roadmapDescription: 'Target 12 minggu • 4 fase belajar terstruktur',
    bunpouSubtitle:
      'Kuasai partikel dasar, bentuk ～て, pola perbandingan, alasan, hingga perubahan kondisi.',
    quizNavDescription: '8 unit × 10 tahapan (8 tipe soal lengkap) + Video Dictation N5',
    quizNavProgressLabel: 'Kosakata, Furigana, Isian, Susun, Dialog, Cerita, Gambar, Listening v4',
    includeAksara: true,
    includeDictation: true,
    roadmapData: ROADMAP_DATA,
    totalRoadmapItems: TOTAL_ROADMAP_ITEMS,
    kanjiGroups: KANJI_GROUPS,
    allKanjiList: ALL_KANJI_LIST,
    vocabGroups: VOCAB_RAW_GROUPS,
    allVocabList: ALL_VOCAB_LIST,
    bunpouGroups: BUNPOU_GROUPS,
    allBunpouList: ALL_BUNPOU_LIST,
    quizTopicGroups: QUIZ_TOPIC_GROUPS,
    totalQuizCount: countAllQuiz(QUIZ_TOPIC_GROUPS),
  },
  n4: {
    level: 'n4',
    label: 'N4',
    title: 'JLPT N4',
    tagline: 'Menengah Dasar',
    description:
      'Lanjutan setelah N5: bentuk potensial, pengandaian (～ば/～たら/～なら), pasif, kausatif, memberi-menerima, keigo dasar, serta ratusan kosakata lengkap N4, Kanji & Kuis N4.',
    roadmapTargetLabel: 'Target 16 Minggu • 4 Fase',
    roadmapDescription: 'Target 16 minggu • 4 fase belajar terstruktur',
    bunpouSubtitle:
      'Kuasai bentuk potensial, pengandaian, pasif, kausatif, memberi-menerima, dugaan, hingga keigo dasar.',
    quizNavDescription: '12 unit × 10 tahapan (8 tipe soal lengkap) JLPT N4',
    quizNavProgressLabel: 'Kosakata, Furigana, Isian, Susun, Dialog, Cerita, Gambar, Listening v4',
    includeAksara: false,
    includeDictation: false,
    roadmapData: N4_ROADMAP_DATA,
    totalRoadmapItems: N4_TOTAL_ROADMAP_ITEMS,
    kanjiGroups: N4_KANJI_GROUPS,
    allKanjiList: N4_ALL_KANJI_LIST,
    vocabGroups: N4_VOCAB_RAW_GROUPS,
    allVocabList: N4_ALL_VOCAB_LIST,
    bunpouGroups: N4_BUNPOU_GROUPS,
    allBunpouList: N4_ALL_BUNPOU_LIST,
    quizTopicGroups: N4_QUIZ_TOPIC_GROUPS,
    totalQuizCount: countAllQuiz(N4_QUIZ_TOPIC_GROUPS),
  },
};

export function getLevelConfig(level: JlptLevel): LevelConfig {
  return LEVEL_CONFIGS[level];
}
