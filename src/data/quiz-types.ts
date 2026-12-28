export type QuizDifficultyLevel = 'easy' | 'medium' | 'hard';

export const QUIZ_LEVEL_META: Record<
  QuizDifficultyLevel,
  { label: string; short: string }
> = {
  easy: { label: 'Mudah (Easy)', short: 'Easy' },
  medium: { label: 'Sedang (Medium)', short: 'Medium' },
  hard: { label: 'Sulit (Hard)', short: 'Hard' },
};
