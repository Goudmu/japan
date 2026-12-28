import type { QuizDifficultyLevel } from '../quiz-types';

export interface QuizListeningLine {
  speaker: 'A' | 'B';
  jp: string;
  id: string;
}

export interface QuizListeningRaw {
  /** Judul singkat soal listening (Bahasa Indonesia) */
  title: string;
  /** Konteks situasi ala JLPT N5 Choukai */
  situation: string;
  /** Percakapan 2 pembicara (4-6 baris) */
  lines: QuizListeningLine[];
  /** Pertanyaan dalam bahasa Jepang */
  questionJp: string;
  /** Terjemahan pertanyaan dalam bahasa Indonesia */
  questionId: string;
  /** 4 pilihan jawaban dalam bahasa Jepang */
  options: [string, string, string, string];
  /** Terjemahan 4 pilihan jawaban dalam bahasa Indonesia */
  optionsId: [string, string, string, string];
  /** Indeks jawaban benar (0..3) */
  answerIdx: number;
  /** Pembahasan jawaban dalam bahasa Indonesia */
  exp: string;
  /** Tingkat kesulitan soal */
  level: QuizDifficultyLevel;
}
