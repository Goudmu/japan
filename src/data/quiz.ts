import {
  QUIZ_LEVEL_META,
  type QuizArrangeTuple,
  type QuizChoiceTuple,
  type QuizDifficultyLevel,
} from './quiz-types';
import {
  type QuizReadingParagraph,
  type QuizReadingRaw,
  type QuizReadingSubQuestion,
} from './readings';
import {
  type QuizVisualRaw,
  type QuizVisualSpec,
} from './visuals/types';
import {
  type QuizListeningLine,
  type QuizListeningRaw,
} from './listening/types';
import {
  type ListeningVisualMode,
  type ListeningVisualScene,
  type QuizListeningVisualRaw,
} from './listening-visual/types';
import {
  type QuizDialogLine,
  type QuizDialogRaw,
} from './dialogs';
import { N5_QUIZ_TOPIC_GROUPS } from './n5/quiz';

export { QUIZ_LEVEL_META };
export type {
  QuizArrangeTuple,
  QuizChoiceTuple,
  QuizDifficultyLevel,
  QuizDialogLine,
  QuizDialogRaw,
  QuizReadingParagraph,
  QuizReadingRaw,
  QuizReadingSubQuestion,
  QuizVisualRaw,
  QuizVisualSpec,
  QuizListeningLine,
  QuizListeningRaw,
  ListeningVisualMode,
  ListeningVisualScene,
  QuizListeningVisualRaw,
};

export type QuizQuestionType =
  | 'vocab'
  | 'furigana'
  | 'grammar'
  | 'arrange'
  | 'dialog'
  | 'reading'
  | 'image'
  | 'listening_v4'
  | 'listening_visual';
export type QuizTypeFilter = 'all' | QuizQuestionType;

export interface QuizTopicVocabRef {
  w: string;
  r: string;
  m: string;
  pos: 'verb' | 'noun' | 'adj';
}

export interface QuizTopicGroupBase {
  id: string;
  icon: string;
  title: string;
  unitLabel?: string;
  subtitle?: string;
  vocabItems?: QuizTopicVocabRef[];
  furigana: QuizChoiceTuple[];
  grammar: QuizChoiceTuple[];
  arrange: QuizArrangeTuple[];
}

export interface QuizStage {
  id: string;
  stageNumber: number;
  title: string;
  vocabItems: QuizTopicVocabRef[];
  furigana: QuizChoiceTuple[];
  grammar: QuizChoiceTuple[];
  arrange: QuizArrangeTuple[];
  dialog: QuizDialogRaw[];
  reading: QuizReadingRaw[];
  image: QuizVisualRaw[];
  listeningV4: QuizListeningRaw[];
  listeningVisual?: QuizListeningVisualRaw[];
}

export interface QuizTopicGroup extends QuizTopicGroupBase {
  dialog: QuizDialogRaw[];
  reading: QuizReadingRaw[];
  image: QuizVisualRaw[];
  listeningV4: QuizListeningRaw[];
  listeningVisual?: QuizListeningVisualRaw[];
  stages?: QuizStage[];
}

export interface QuizChoiceQuestion {
  uid: string;
  topicId: string;
  topicTitle: string;
  type: 'furigana' | 'grammar';
  level: QuizDifficultyLevel;
  promptHtml: string;
  options: string[];
  answerIdx: number;
  fullJp: string;
  artiId: string;
  exp: string;
}

export interface QuizArrangeQuestion {
  uid: string;
  topicId: string;
  topicTitle: string;
  type: 'arrange';
  level: QuizDifficultyLevel;
  artiId: string;
  tokens: string[];
  fullJp: string;
  validSentences: string[];
  exp: string;
}

export interface QuizDialogQuestion {
  uid: string;
  topicId: string;
  topicTitle: string;
  type: 'dialog';
  level: QuizDifficultyLevel;
  title: string;
  lines: QuizDialogLine[];
  answers: [string, string, string];
  distractors: string[];
  fullJp: string;
  artiId: string;
  exp: string;
}

export interface QuizReadingQuestion {
  uid: string;
  topicId: string;
  topicTitle: string;
  type: 'reading';
  level: QuizDifficultyLevel;
  title: string;
  titleJp: string;
  paragraphs: QuizReadingParagraph[];
  questions: [
    QuizReadingSubQuestion,
    QuizReadingSubQuestion,
    QuizReadingSubQuestion,
  ];
  fullJp: string;
  artiId: string;
  exp: string;
}

export interface QuizImageQuestion {
  uid: string;
  topicId: string;
  topicTitle: string;
  type: 'image';
  level: QuizDifficultyLevel;
  visualTag: string;
  visual: QuizVisualSpec;
  questionJp: string;
  questionId: string;
  options: [string, string, string, string];
  optionsId: [string, string, string, string];
  answerIdx: number;
  fullJp: string;
  artiId: string;
  exp: string;
}

export interface QuizListeningQuestion {
  uid: string;
  topicId: string;
  topicTitle: string;
  type: 'listening_v4';
  level: QuizDifficultyLevel;
  title: string;
  situation: string;
  lines: QuizListeningLine[];
  questionJp: string;
  questionId: string;
  options: [string, string, string, string];
  optionsId: [string, string, string, string];
  answerIdx: number;
  fullJp: string;
  artiId: string;
  exp: string;
}

export interface QuizListeningVisualQuestion {
  uid: string;
  topicId: string;
  topicTitle: string;
  type: 'listening_visual';
  level: QuizDifficultyLevel;
  mode: ListeningVisualMode;
  title: string;
  situation: string;
  lines: QuizListeningLine[];
  questionJp: string;
  questionId: string;
  scene?: ListeningVisualScene;
  optionScenes?: [
    ListeningVisualScene,
    ListeningVisualScene,
    ListeningVisualScene,
    ListeningVisualScene,
  ];
  options: string[];
  optionsId: string[];
  answerIdx: number;
  fullJp: string;
  artiId: string;
  exp: string;
}

export interface QuizVocabQuestion {
  uid: string;
  topicId: string;
  topicTitle: string;
  type: 'vocab';
  level: QuizDifficultyLevel;
  direction: 'jp2id' | 'id2jp';
  pos: 'verb' | 'noun' | 'adj';
  promptText: string;
  promptReading: string;
  options: string[];
  optionReadings?: string[];
  answerIdx: number;
  fullJp: string;
  artiId: string;
  exp: string;
}

export type QuizQuestion =
  | QuizVocabQuestion
  | QuizChoiceQuestion
  | QuizArrangeQuestion
  | QuizDialogQuestion
  | QuizReadingQuestion
  | QuizImageQuestion
  | QuizListeningQuestion
  | QuizListeningVisualQuestion;

export const QUIZ_TYPE_META: Record<
  QuizQuestionType,
  { label: string; short: string }
> = {
  vocab: { label: '🗂️ Kosakata (Arti)', short: 'Kosakata' },
  furigana: { label: '🔤 Tebak Furigana', short: 'Furigana' },
  grammar: { label: '🧩 Tata Bahasa', short: 'Tata Bahasa' },
  arrange: { label: '🧱 Susun Kalimat', short: 'Susun' },
  dialog: { label: '💬 Percakapan', short: 'Percakapan' },
  reading: { label: '📖 Bacaan Cerita', short: 'Cerita' },
  image: { label: '🖼️ Soal Gambar', short: 'Gambar' },
  listening_v4: { label: '🎧 Listening (聴解)', short: 'Listening' },
  listening_visual: {
    label: '🎧🖼️ Listening + Gambar',
    short: 'Listen+Gambar',
  },
};

export const QUIZ_TOPIC_GROUPS: QuizTopicGroup[] = N5_QUIZ_TOPIC_GROUPS;

const POS_LABEL_ID: Record<QuizTopicVocabRef['pos'], string> = {
  verb: 'Kata Kerja',
  noun: 'Kata Benda',
  adj: 'Kata Sifat',
};

function deterministicHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function deterministicPick<T>(arr: T[], count: number, seed: number): T[] {
  const copy = [...arr];
  let s = seed || 1;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy.slice(0, count);
}

export function buildQuestionsForTopic(
  topicGroup: QuizTopicGroup,
  typeFilter: QuizTypeFilter = 'all',
  vocabDistractorPool?: QuizTopicVocabRef[]
): QuizQuestion[] {
  const items: QuizQuestion[] = [];

  if (
    (typeFilter === 'all' || typeFilter === 'vocab') &&
    topicGroup.vocabItems &&
    topicGroup.vocabItems.length > 0
  ) {
    const allVocab = topicGroup.vocabItems;
    const distractorSource =
      vocabDistractorPool && vocabDistractorPool.length >= 4
        ? vocabDistractorPool
        : allVocab;
    if (distractorSource.length >= 4) {
      allVocab.forEach((entry, idx) => {
        const seed = deterministicHash(`${topicGroup.id}-v-${idx}-${entry.w}`);
        const direction: 'jp2id' | 'id2jp' = seed % 5 < 3 ? 'jp2id' : 'id2jp';
        const samePosPool = distractorSource.filter(
          (v) => v.w !== entry.w && v.m !== entry.m && v.pos === entry.pos
        );
        const fallbackPool = distractorSource.filter(
          (v) => v.w !== entry.w && v.m !== entry.m && v.pos !== entry.pos
        );
        const pickedSame = deterministicPick(samePosPool, 3, seed ^ 0x9e3779b9);
        const needed = 3 - pickedSame.length;
        const distractors =
          needed > 0
            ? [
                ...pickedSame,
                ...deterministicPick(fallbackPool, needed, seed ^ 0x85ebca6b),
              ]
            : pickedSame;

        const combined = deterministicPick(
          [entry, ...distractors],
          4,
          seed ^ 0xc2b2ae35
        );
        const answerIdx = combined.findIndex((c) => c.w === entry.w);
        const readingSuffix = entry.r ? ` (${entry.r})` : '';
        const posLabel = POS_LABEL_ID[entry.pos];

        if (direction === 'jp2id') {
          items.push({
            uid: `${topicGroup.id}-v-${idx}`,
            topicId: topicGroup.id,
            topicTitle: topicGroup.title,
            type: 'vocab',
            level: entry.pos === 'verb' ? 'medium' : 'easy',
            direction: 'jp2id',
            pos: entry.pos,
            promptText: entry.w,
            promptReading: entry.r,
            options: combined.map((c) => c.m),
            answerIdx,
            fullJp: entry.w,
            artiId: entry.m,
            exp: `${entry.w}${readingSuffix} [${posLabel}] berarti "${entry.m}".`,
          });
        } else {
          items.push({
            uid: `${topicGroup.id}-v-${idx}`,
            topicId: topicGroup.id,
            topicTitle: topicGroup.title,
            type: 'vocab',
            level: entry.pos === 'verb' ? 'medium' : 'easy',
            direction: 'id2jp',
            pos: entry.pos,
            promptText: entry.m,
            promptReading: '',
            options: combined.map((c) => c.w),
            optionReadings: combined.map((c) => c.r),
            answerIdx,
            fullJp: entry.w,
            artiId: entry.m,
            exp: `"${entry.m}" dalam bahasa Jepang [${posLabel}] adalah ${entry.w}${readingSuffix}.`,
          });
        }
      });
    }
  }

  if (typeFilter === 'all' || typeFilter === 'furigana') {
    (topicGroup.furigana || []).forEach((q, idx) => {
      items.push({
        uid: `${topicGroup.id}-f-${idx}`,
        topicId: topicGroup.id,
        topicTitle: topicGroup.title,
        type: 'furigana',
        level: q[6],
        promptHtml: q[0],
        options: q[1],
        answerIdx: q[2],
        fullJp: q[3],
        artiId: q[4],
        exp: q[5],
      });
    });
  }

  if (typeFilter === 'all' || typeFilter === 'grammar') {
    (topicGroup.grammar || []).forEach((q, idx) => {
      items.push({
        uid: `${topicGroup.id}-g-${idx}`,
        topicId: topicGroup.id,
        topicTitle: topicGroup.title,
        type: 'grammar',
        level: q[6],
        promptHtml: q[0],
        options: q[1],
        answerIdx: q[2],
        fullJp: q[3],
        artiId: q[4],
        exp: q[5],
      });
    });
  }

  if (typeFilter === 'all' || typeFilter === 'arrange') {
    (topicGroup.arrange || []).forEach((q, idx) => {
      const correctSentence = q[1].join('');
      const altSentences = Array.isArray(q[4]) ? q[4] : [];
      items.push({
        uid: `${topicGroup.id}-a-${idx}`,
        topicId: topicGroup.id,
        topicTitle: topicGroup.title,
        type: 'arrange',
        level: q[3],
        artiId: q[0],
        tokens: q[1],
        fullJp: correctSentence,
        validSentences: [correctSentence, ...altSentences],
        exp: q[2],
      });
    });
  }

  if (typeFilter === 'all' || typeFilter === 'dialog') {
    (topicGroup.dialog || []).forEach((d, idx) => {
      const fullLines = d.lines.map((line) =>
        line.jp
          .replace('___1___', d.answers[0])
          .replace('___2___', d.answers[1])
          .replace('___3___', d.answers[2])
      );
      items.push({
        uid: `${topicGroup.id}-d-${idx}`,
        topicId: topicGroup.id,
        topicTitle: topicGroup.title,
        type: 'dialog',
        level: d.level,
        title: d.title,
        lines: d.lines,
        answers: d.answers,
        distractors: d.distractors,
        fullJp: fullLines.join(' '),
        artiId: d.lines.map((l) => `${l.speaker}: ${l.id}`).join(' / '),
        exp: d.exp,
      });
    });
  }

  if (typeFilter === 'all' || typeFilter === 'reading') {
    (topicGroup.reading || []).forEach((r, idx) => {
      items.push({
        uid: `${topicGroup.id}-r-${idx}`,
        topicId: topicGroup.id,
        topicTitle: topicGroup.title,
        type: 'reading',
        level: r.level,
        title: r.title,
        titleJp: r.titleJp,
        paragraphs: r.paragraphs,
        questions: r.questions,
        fullJp: r.paragraphs.map((p) => p.jp).join(' '),
        artiId: r.paragraphs.map((p) => p.id).join(' '),
        exp: r.questions
          .map((sq, qIdx) => `(${qIdx + 1}) ${sq.exp}`)
          .join(' '),
      });
    });
  }

  if (typeFilter === 'all' || typeFilter === 'image') {
    (topicGroup.image || []).forEach((img, idx) => {
      items.push({
        uid: `${topicGroup.id}-img-${idx}`,
        topicId: topicGroup.id,
        topicTitle: topicGroup.title,
        type: 'image',
        level: img.level,
        visualTag: img.visualTag,
        visual: img.visual,
        questionJp: img.questionJp,
        questionId: img.questionId,
        options: img.options,
        optionsId: img.optionsId,
        answerIdx: img.answerIdx,
        fullJp: img.fullJp,
        artiId: img.artiId,
        exp: img.exp,
      });
    });
  }

  if (typeFilter === 'all' || typeFilter === 'listening_v4') {
    (topicGroup.listeningV4 || []).forEach((item, idx) => {
      items.push({
        uid: `${topicGroup.id}-lv4-${idx}`,
        topicId: topicGroup.id,
        topicTitle: topicGroup.title,
        type: 'listening_v4',
        level: item.level,
        title: item.title,
        situation: item.situation,
        lines: item.lines,
        questionJp: item.questionJp,
        questionId: item.questionId,
        options: item.options,
        optionsId: item.optionsId,
        answerIdx: item.answerIdx,
        fullJp: `${item.questionJp} → ${item.options[item.answerIdx]}`,
        artiId: `${item.questionId} → ${item.optionsId[item.answerIdx]}`,
        exp: item.exp,
      });
    });
  }

  if (typeFilter === 'all' || typeFilter === 'listening_visual') {
    (topicGroup.listeningVisual || []).forEach((item, idx) => {
      items.push({
        uid: `${topicGroup.id}-lvis-${idx}`,
        topicId: topicGroup.id,
        topicTitle: topicGroup.title,
        type: 'listening_visual',
        level: item.level,
        mode: item.mode,
        title: item.title,
        situation: item.situation,
        lines: item.lines,
        questionJp: item.questionJp,
        questionId: item.questionId,
        scene: item.scene,
        optionScenes: item.optionScenes,
        options: item.options,
        optionsId: item.optionsId,
        answerIdx: item.answerIdx,
        fullJp: `${item.lines.map((l) => l.jp).join(' ')}`,
        artiId: `${item.lines.map((l) => l.id).join(' ')}`,
        exp: item.exp,
      });
    });
  }

  return items;
}

export function buildQuestionsForStage(
  topicGroup: QuizTopicGroup,
  stage: QuizStage,
  typeFilter: QuizTypeFilter = 'all'
): QuizQuestion[] {
  const virtualGroup: QuizTopicGroup = {
    id: stage.id,
    icon: topicGroup.icon,
    title: `${topicGroup.unitLabel ? `${topicGroup.unitLabel} • ` : ''}Tahap ${stage.stageNumber}: ${stage.title}`,
    vocabItems: stage.vocabItems,
    furigana: stage.furigana,
    grammar: stage.grammar,
    arrange: stage.arrange,
    dialog: stage.dialog,
    reading: stage.reading,
    image: stage.image,
    listeningV4: stage.listeningV4,
    listeningVisual: stage.listeningVisual,
  };
  return buildQuestionsForTopic(
    virtualGroup,
    typeFilter,
    topicGroup.vocabItems
  );
}

export function getAllQuizItems(
  typeFilter: QuizTypeFilter = 'all'
): QuizQuestion[] {
  return QUIZ_TOPIC_GROUPS.flatMap((g) => buildQuestionsForTopic(g, typeFilter));
}
