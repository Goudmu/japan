import type { QuizDifficultyLevel } from '../quiz-types';

export interface QuizDialogLine {
  /** Pembicara A atau B */
  speaker: 'A' | 'B';
  /** Kalimat bahasa Jepang (boleh berisi blank ___1___, ___2___, ___3___) */
  jp: string;
  /** Terjemahan bahasa Indonesia (versi lengkap, tanpa blank) */
  id: string;
}

export interface QuizDialogRaw {
  /** Judul percakapan dalam bahasa Indonesia */
  title: string;
  /** Minimal 3 baris per pembicara (total minimal 6 baris) */
  lines: QuizDialogLine[];
  /** Jawaban benar untuk ___1___, ___2___, ___3___ secara berurutan */
  answers: [string, string, string];
  /** Token pengecoh (minimal 2, tidak boleh sama dengan jawaban) */
  distractors: string[];
  /** Pembahasan jawaban dalam bahasa Indonesia */
  exp: string;
  /** Tingkat kesulitan soal */
  level: QuizDifficultyLevel;
}
