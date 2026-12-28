import type { QuizDifficultyLevel } from '../quiz-types';

export interface QuizReadingParagraph {
  /** Minimal 5 kalimat bahasa Jepang level JLPT N5 */
  jp: string;
  /** Terjemahan bahasa Indonesia dari paragraf */
  id: string;
}

export interface QuizReadingSubQuestion {
  /** Pertanyaan pilihan ganda ala JLPT dalam bahasa Jepang */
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
}

export interface QuizReadingRaw {
  /** Judul cerita dalam bahasa Indonesia */
  title: string;
  /** Judul cerita dalam bahasa Jepang */
  titleJp: string;
  /** Minimal 3 paragraf, masing-masing minimal 5 kalimat */
  paragraphs: QuizReadingParagraph[];
  /** Tepat 3 soal pilihan ganda tentang isi cerita */
  questions: [
    QuizReadingSubQuestion,
    QuizReadingSubQuestion,
    QuizReadingSubQuestion,
  ];
  /** Tingkat kesulitan soal */
  level: QuizDifficultyLevel;
}
