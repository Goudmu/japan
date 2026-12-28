export type QuizDifficultyLevel = 'easy' | 'medium' | 'hard';

export const QUIZ_LEVEL_META: Record<
  QuizDifficultyLevel,
  { label: string; short: string }
> = {
  easy: { label: 'Mudah (Easy)', short: 'Easy' },
  medium: { label: 'Sedang (Medium)', short: 'Medium' },
  hard: { label: 'Sulit (Hard)', short: 'Hard' },
};

export type QuizChoiceTuple = [
  promptHtml: string,
  options: string[],
  answerIdx: number,
  fullJp: string,
  artiId: string,
  exp: string,
  level: QuizDifficultyLevel,
];

export type QuizArrangeTuple =
  | [artiId: string, tokens: string[], exp: string, level: QuizDifficultyLevel]
  | [
      artiId: string,
      tokens: string[],
      exp: string,
      level: QuizDifficultyLevel,
      altSentences: string[],
    ];

export interface QuizExtraGroupData {
  furigana: QuizChoiceTuple[];
  grammar: QuizChoiceTuple[];
  arrange: QuizArrangeTuple[];
}
