'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AKSARA_DATA, VALID_AKSARA, type AksaraItem } from '@/data/aksara';
import { shuffleArray } from '@/lib/utils';

interface AksaraSectionProps {
  speakJP: (text: string) => void;
}

interface AksaraQuizState {
  target: AksaraItem;
  options: AksaraItem[];
  selectedRomaji: string | null;
  isCorrect: boolean | null;
}

function createAksaraQuestion(): AksaraQuizState {
  const target = VALID_AKSARA[Math.floor(Math.random() * VALID_AKSARA.length)];
  const distractors = shuffleArray(
    VALID_AKSARA.filter((x) => x.r !== target.r)
  ).slice(0, 3);
  const options = shuffleArray([target, ...distractors]);
  return {
    target,
    options,
    selectedRomaji: null,
    isCorrect: null,
  };
}

export default function AksaraSection({ speakJP }: AksaraSectionProps) {
  const [script, setScript] = useState<'hiragana' | 'katakana'>('hiragana');
  const [quizMode, setQuizMode] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(0);

  const [quizScore, setQuizScore] = useState(0);
  const [quizTotal, setQuizTotal] = useState(0);
  const [quizQuestion, setQuizQuestion] = useState<AksaraQuizState | null>(
    null
  );
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearPendingTimer();
  }, [clearPendingTimer]);

  const isHira = script === 'hiragana';
  const currentItem = AKSARA_DATA[selectedIdx] ?? VALID_AKSARA[0];

  const handleSetScript = (nextScript: 'hiragana' | 'katakana') => {
    setScript(nextScript);
    if (quizMode) {
      clearPendingTimer();
      setQuizQuestion(createAksaraQuestion());
    }
  };

  const handleToggleQuiz = () => {
    clearPendingTimer();
    setQuizMode((prev) => {
      const next = !prev;
      if (next) {
        setQuizScore(0);
        setQuizTotal(0);
        setQuizQuestion(createAksaraQuestion());
      }
      return next;
    });
  };

  const handleSelectAksara = (idx: number) => {
    const item = AKSARA_DATA[idx];
    if (!item) return;
    setSelectedIdx(idx);
    speakJP(item.h);
  };

  const handleAnswerQuiz = (romaji: string) => {
    if (!quizQuestion || quizQuestion.selectedRomaji !== null) return;
    const correct = romaji === quizQuestion.target.r;
    setQuizTotal((t) => t + 1);
    if (correct) {
      setQuizScore((s) => s + 1);
    }
    setQuizQuestion({
      ...quizQuestion,
      selectedRomaji: romaji,
      isCorrect: correct,
    });
    speakJP(quizQuestion.target.h);

    clearPendingTimer();
    timerRef.current = setTimeout(() => {
      setQuizQuestion(createAksaraQuestion());
    }, 950);
  };

  return (
    <section className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Aksara Dasar (Gojuon)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Klik kartu huruf untuk mendengar pelafalan bahasa Jepang asli.
            </p>
          </div>

          {/* Mode & Script Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => handleSetScript('hiragana')}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                  isHira
                    ? 'bg-white text-sakura-600 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Hiragana (あ)
              </button>
              <button
                type="button"
                onClick={() => handleSetScript('katakana')}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                  !isHira
                    ? 'bg-white text-sakura-600 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Katakana (ア)
              </button>
            </div>
            <button
              type="button"
              onClick={handleToggleQuiz}
              className="px-4 py-2 rounded-xl bg-indigojp-700 hover:bg-indigojp-800 text-white text-sm font-semibold transition-colors shadow-sm cursor-pointer"
            >
              {quizMode ? '📋 Kembali ke Tabel' : '⚡ Mode Kuis Kilat'}
            </button>
          </div>
        </div>

        {/* Selected Character Detail Banner */}
        {!quizMode && (
          <div className="mt-5 p-4 rounded-xl bg-indigojp-50/70 border border-indigojp-100 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-white border border-indigojp-200 flex items-center justify-center font-jp text-3xl font-bold text-indigojp-800 shadow-sm shrink-0">
                {isHira ? currentItem.h : currentItem.k}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-slate-900">
                    {currentItem.r}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-white text-indigojp-700 font-semibold border border-indigojp-100">
                    {isHira ? 'Hiragana' : 'Katakana'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  {currentItem.hint}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => speakJP(currentItem.h)}
              className="p-3 rounded-xl bg-white hover:bg-sakura-50 text-sakura-600 border border-slate-200 transition-colors shadow-sm cursor-pointer"
              title="Putar Suara"
            >
              🔊
            </button>
          </div>
        )}
      </div>

      {/* Aksara Table View */}
      {!quizMode && (
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
          <div className="grid grid-cols-5 gap-2 sm:gap-3 max-w-2xl mx-auto">
            {AKSARA_DATA.map((item, idx) => {
              if (!item) {
                return <div key={`spacer-${idx}`} className="aspect-square" />;
              }
              const char = isHira ? item.h : item.k;
              const selected = selectedIdx === idx;
              return (
                <button
                  key={`${item.r}-${idx}`}
                  type="button"
                  onClick={() => handleSelectAksara(idx)}
                  className={`aspect-square rounded-2xl border flex flex-col items-center justify-center transition-all shadow-2xs cursor-pointer ${
                    selected
                      ? 'bg-sakura-600 text-white border-sakura-600 scale-[1.03]'
                      : 'bg-white hover:bg-indigojp-50/70 text-slate-900 border-slate-200 hover:border-indigojp-200'
                  }`}
                >
                  <span className="font-jp text-2xl sm:text-3xl font-bold leading-none">
                    {char}
                  </span>
                  <span
                    className={`text-[11px] sm:text-xs font-semibold mt-1.5 ${
                      selected ? 'text-sakura-100' : 'text-slate-500'
                    }`}
                  >
                    {item.r}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Aksara Quick Quiz View */}
      {quizMode && quizQuestion && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm max-w-xl mx-auto text-center">
          <div className="flex items-center justify-between text-sm mb-6">
            <span className="px-3 py-1 rounded-full bg-sakura-50 text-sakura-700 font-semibold">
              {isHira ? 'Kuis Hiragana' : 'Kuis Katakana'}
            </span>
            <span className="font-bold text-slate-700">
              Skor: <span className="text-indigojp-700">{quizScore}</span> /{' '}
              <span>{quizTotal}</span>
            </span>
          </div>

          <p className="text-sm text-slate-500 mb-2">
            Apa bacaan (romaji) dari huruf ini?
          </p>
          <div className="inline-flex flex-col items-center justify-center w-36 h-36 rounded-3xl bg-slate-50 border-2 border-slate-200 mb-6">
            <span className="font-jp text-6xl font-bold text-slate-900">
              {isHira ? quizQuestion.target.h : quizQuestion.target.k}
            </span>
            <button
              type="button"
              onClick={() => speakJP(quizQuestion.target.h)}
              className="mt-2 text-xs text-indigojp-600 hover:text-sakura-600 font-semibold cursor-pointer"
            >
              🔊 Dengar
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            {quizQuestion.options.map((opt) => {
              const isSelected = quizQuestion.selectedRomaji === opt.r;
              let btnClass =
                'py-3.5 px-4 rounded-xl border-2 border-slate-200 bg-white hover:bg-indigojp-50 hover:border-indigojp-300 font-bold text-lg text-slate-800 transition-all cursor-pointer';
              if (isSelected && quizQuestion.isCorrect) {
                btnClass =
                  'py-3.5 px-4 rounded-xl border-2 border-emerald-500 bg-emerald-50 font-bold text-lg text-emerald-800';
              } else if (isSelected && quizQuestion.isCorrect === false) {
                btnClass =
                  'py-3.5 px-4 rounded-xl border-2 border-sakura-500 bg-sakura-50 font-bold text-lg text-sakura-700';
              }
              return (
                <button
                  key={opt.r}
                  type="button"
                  disabled={quizQuestion.selectedRomaji !== null}
                  onClick={() => handleAnswerQuiz(opt.r)}
                  className={btnClass}
                >
                  {opt.r}
                </button>
              );
            })}
          </div>

          <div
            className={`h-6 text-sm font-semibold ${
              quizQuestion.isCorrect === true
                ? 'text-emerald-600'
                : quizQuestion.isCorrect === false
                  ? 'text-sakura-600'
                  : ''
            }`}
          >
            {quizQuestion.isCorrect === true &&
              `✓ Benar! Dibaca "${quizQuestion.target.r}".`}
            {quizQuestion.isCorrect === false &&
              `✗ Kurang tepat. Jawaban benar: "${quizQuestion.target.r}".`}
          </div>
        </div>
      )}
    </section>
  );
}
