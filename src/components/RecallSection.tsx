'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { KanjiEntry } from '@/data/kanji';
import {
  RECALL_DAYS,
  formatIndonesianDate,
  formatRecallScheduleLabel,
  getLocalDateString,
  isRecallDue,
  type KanjiRecallEntry,
  type KanjiRecallMap,
  type RecallDay,
} from '@/lib/kanji-recall';
import {
  getKanjiReadingLabel,
  getKanjiSpeechText,
  shuffleArray,
} from '@/lib/utils';

type RecallViewMode = 'board' | 'flashcard' | 'quiz' | 'write';
type DayFilter = 'all' | RecallDay;
type RecallQuizType = 'meaning' | 'reading';

interface NormPoint {
  x: number;
  y: number;
}

interface RecallCardItem {
  kanji: KanjiEntry;
  entry: KanjiRecallEntry;
  due: boolean;
}

interface RecallQuizQuestion {
  item: RecallCardItem;
  options: KanjiEntry[];
  selectedK: string | null;
  isCorrect: boolean | null;
}

interface RecallSectionProps {
  allKanjiList: KanjiEntry[];
  kanjiMastered: Set<string>;
  kanjiRecall: KanjiRecallMap;
  onAddOrResetRecall: (kanjiChar: string) => void;
  onMarkRemembered: (kanjiChar: string) => void;
  onMarkForgotten: (kanjiChar: string) => void;
  onRemoveRecall: (kanjiChar: string) => void;
  onOpenKanjiTab: () => void;
  speakJP: (text: string) => void;
  levelLabel?: string;
}

function buildRecallQuizOptions(
  target: KanjiEntry,
  allKanjiList: KanjiEntry[]
): KanjiEntry[] {
  const usedReadings = new Set<string>([target.reading]);
  const usedArtis = new Set<string>([target.arti]);
  const distractors: KanjiEntry[] = [];

  for (const candidate of shuffleArray(allKanjiList)) {
    if (candidate.k === target.k) continue;
    if (usedReadings.has(candidate.reading) || usedArtis.has(candidate.arti)) {
      continue;
    }
    usedReadings.add(candidate.reading);
    usedArtis.add(candidate.arti);
    distractors.push(candidate);
    if (distractors.length === 3) break;
  }

  return shuffleArray([target, ...distractors]);
}

export default function RecallSection({
  allKanjiList,
  kanjiMastered,
  kanjiRecall,
  onAddOrResetRecall,
  onMarkRemembered,
  onMarkForgotten,
  onRemoveRecall,
  onOpenKanjiTab,
  speakJP,
  levelLabel = 'N5',
}: RecallSectionProps) {
  const today = getLocalDateString();

  const [viewMode, setViewMode] = useState<RecallViewMode>('board');
  const [selectedDay, setSelectedDay] = useState<DayFilter>('all');

  // Add-kanji picker state
  const [showPicker, setShowPicker] = useState(false);
  const [pickerSearch, setPickerSearch] = useState('');

  // Flashcard review state
  const [flashcardRevealed, setFlashcardRevealed] = useState(false);
  const [sessionStats, setSessionStats] = useState({
    advanced: 0,
    graduated: 0,
    reset: 0,
  });

  // Quiz review state
  const [quizType, setQuizType] = useState<RecallQuizType>('meaning');
  const [quizState, setQuizState] = useState<RecallQuizQuestion | null>(null);

  // Writing practice state
  const [writeIdx, setWriteIdx] = useState(0);
  const [writeStrokes, setWriteStrokes] = useState<NormPoint[][]>([]);
  const [writeRevealed, setWriteRevealed] = useState(false);
  const [writeShowShadow, setWriteShowShadow] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const strokesRef = useRef<NormPoint[][]>([]);
  const currentStrokeRef = useRef<NormPoint[] | null>(null);
  const isDrawingRef = useRef(false);

  const speakKanji = useCallback(
    (kanjiObj: KanjiEntry) => {
      speakJP(getKanjiSpeechText(kanjiObj));
    },
    [speakJP]
  );

  // Map kanji char -> KanjiEntry for current level
  const kanjiByChar = useMemo(() => {
    const map = new Map<string, KanjiEntry>();
    for (const item of allKanjiList) {
      map.set(item.k, item);
    }
    return map;
  }, [allKanjiList]);

  // All active recall items for this JLPT level
  const allRecallItems: RecallCardItem[] = useMemo(() => {
    const list: RecallCardItem[] = [];
    for (const entry of Object.values(kanjiRecall)) {
      const kanji = kanjiByChar.get(entry.kanji);
      if (!kanji) continue;
      list.push({
        kanji,
        entry,
        due: isRecallDue(entry, today),
      });
    }
    // Sort by Day ascending, due items first, then oldest addedAt first
    list.sort((a, b) => {
      if (a.entry.day !== b.entry.day) return a.entry.day - b.entry.day;
      if (a.due !== b.due) return a.due ? -1 : 1;
      return a.entry.addedAt - b.entry.addedAt;
    });
    return list;
  }, [kanjiRecall, kanjiByChar, today]);

  // Counts per Day (1..7)
  const dayBuckets = useMemo(() => {
    const buckets: Record<RecallDay, RecallCardItem[]> = {
      1: [],
      2: [],
      3: [],
      4: [],
      5: [],
      6: [],
      7: [],
    };
    for (const item of allRecallItems) {
      buckets[item.entry.day].push(item);
    }
    return buckets;
  }, [allRecallItems]);

  const totalActive = allRecallItems.length;
  const totalDueToday = useMemo(
    () => allRecallItems.filter((item) => item.due).length,
    [allRecallItems]
  );

  // Items matching selected Day filter
  const dayFilteredItems = useMemo(() => {
    if (selectedDay === 'all') return allRecallItems;
    return dayBuckets[selectedDay];
  }, [allRecallItems, dayBuckets, selectedDay]);

  // Practice queue: strictly restricted to kanji due today (nextReviewDate <= today)
  const practiceQueue = useMemo(
    () => dayFilteredItems.filter((item) => item.due),
    [dayFilteredItems]
  );

  // Earliest unlock date among locked kanji in the currently selected Day filter
  const nextLockedUnlockDate = useMemo(() => {
    const locked = dayFilteredItems
      .filter((item) => !item.due)
      .map((item) => item.entry.nextReviewDate)
      .sort();
    return locked[0] ?? null;
  }, [dayFilteredItems]);

  const currentFlashcard = practiceQueue[0] ?? null;
  const safeWriteIdx =
    practiceQueue.length > 0 ? writeIdx % practiceQueue.length : 0;
  const currentWriteItem = practiceQueue[safeWriteIdx] ?? null;

  const resetWritingItemState = useCallback(() => {
    strokesRef.current = [];
    currentStrokeRef.current = null;
    isDrawingRef.current = false;
    setWriteStrokes([]);
    setWriteRevealed(false);
    setWriteShowShadow(false);
  }, []);

  // Canvas drawing for Recall Writing mode
  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || canvas.width === 0 || canvas.height === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const dpr = window.devicePixelRatio || 1;

    ctx.clearRect(0, 0, w, h);

    // Guide lines (4-column + horizontal midline)
    ctx.save();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = Math.max(1, dpr);
    ctx.setLineDash([6 * dpr, 6 * dpr]);
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    for (let i = 1; i <= 3; i++) {
      const x = (w * i) / 4;
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    ctx.stroke();
    ctx.restore();

    // Auto-sized reference shadow for full kanji / word
    if (writeShowShadow && currentWriteItem) {
      const shadowText = currentWriteItem.kanji.word;
      ctx.save();
      ctx.fillStyle = 'rgba(225, 29, 72, 0.24)';
      let fontSize = Math.round(h * 0.62);
      ctx.font = `700 ${fontSize}px "Noto Sans JP", sans-serif`;
      const maxWidth = w * 0.88;
      const measured = ctx.measureText(shadowText).width;
      if (measured > maxWidth && measured > 0) {
        fontSize = Math.max(24, Math.floor(fontSize * (maxWidth / measured)));
        ctx.font = `700 ${fontSize}px "Noto Sans JP", sans-serif`;
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(shadowText, w / 2, h / 2 + h * 0.03);
      ctx.restore();
    }

    // User strokes
    const allStrokes = currentStrokeRef.current
      ? [...strokesRef.current, currentStrokeRef.current]
      : strokesRef.current;

    ctx.save();
    ctx.strokeStyle = '#0f172a';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(4, Math.min(w, h) * 0.024);

    allStrokes.forEach((stroke) => {
      if (!stroke || stroke.length === 0) return;
      ctx.beginPath();
      ctx.moveTo(stroke[0].x * w, stroke[0].y * h);
      if (stroke.length === 1) {
        ctx.lineTo(stroke[0].x * w + 0.1, stroke[0].y * h + 0.1);
      } else {
        for (let i = 1; i < stroke.length; i++) {
          ctx.lineTo(stroke[i].x * w, stroke[i].y * h);
        }
      }
      ctx.stroke();
    });
    ctx.restore();
  }, [currentWriteItem, writeShowShadow]);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    redrawCanvas();
  }, [redrawCanvas]);

  useEffect(() => {
    if (viewMode !== 'write') return;
    const frame = requestAnimationFrame(() => resizeCanvas());
    const container = containerRef.current;
    const observer =
      typeof ResizeObserver !== 'undefined' && container
        ? new ResizeObserver(() => resizeCanvas())
        : null;
    if (observer && container) observer.observe(container);
    window.addEventListener('resize', resizeCanvas);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [viewMode, resizeCanvas, currentWriteItem]);

  useEffect(() => {
    if (viewMode === 'write') {
      redrawCanvas();
    }
  }, [viewMode, writeStrokes, writeShowShadow, currentWriteItem, redrawCanvas]);

  const getNormPoint = (clientX: number, clientY: number): NormPoint => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (clientY - rect.top) / rect.height)),
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    currentStrokeRef.current = [getNormPoint(e.clientX, e.clientY)];
    redrawCanvas();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !currentStrokeRef.current) return;
    e.preventDefault();
    currentStrokeRef.current.push(getNormPoint(e.clientX, e.clientY));
    redrawCanvas();
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    if (currentStrokeRef.current && currentStrokeRef.current.length > 0) {
      const next = [...strokesRef.current, currentStrokeRef.current];
      strokesRef.current = next;
      setWriteStrokes(next);
    }
    currentStrokeRef.current = null;
    redrawCanvas();
  };

  const handleUndoStroke = () => {
    if (strokesRef.current.length === 0) return;
    const next = strokesRef.current.slice(0, -1);
    strokesRef.current = next;
    setWriteStrokes(next);
  };

  const handleClearCanvas = () => {
    strokesRef.current = [];
    currentStrokeRef.current = null;
    setWriteStrokes([]);
  };

  const handleCheckWriting = () => {
    if (!currentWriteItem) return;
    setWriteRevealed(true);
    setWriteShowShadow(true);
    speakKanji(currentWriteItem.kanji);
  };

  const handleWriteRemember = () => {
    if (!currentWriteItem) return;
    const isGraduating = currentWriteItem.entry.day >= 7;
    onMarkRemembered(currentWriteItem.kanji.k);
    setSessionStats((prev) => ({
      ...prev,
      advanced: isGraduating ? prev.advanced : prev.advanced + 1,
      graduated: isGraduating ? prev.graduated + 1 : prev.graduated,
    }));
    resetWritingItemState();
  };

  const handleWriteForgot = () => {
    if (!currentWriteItem) return;
    onMarkForgotten(currentWriteItem.kanji.k);
    setSessionStats((prev) => ({
      ...prev,
      reset: prev.reset + 1,
    }));
    if (practiceQueue.length > 1) {
      setWriteIdx((i) => (i + 1) % practiceQueue.length);
    }
    resetWritingItemState();
  };

  const navigateRecallWrite = (direction: 'prev' | 'next') => {
    if (practiceQueue.length <= 1) return;
    setWriteIdx((i) =>
      direction === 'prev'
        ? (i - 1 + practiceQueue.length) % practiceQueue.length
        : (i + 1) % practiceQueue.length
    );
    resetWritingItemState();
  };

  // Picker candidates (kanji in this level not yet in Recall)
  const pickerCandidates = useMemo(() => {
    const q = pickerSearch.trim().toLowerCase();
    return allKanjiList.filter((item) => {
      if (kanjiRecall[item.k]) return false;
      if (!q) return true;
      return (
        item.word.includes(q) ||
        item.k.includes(q) ||
        item.reading.toLowerCase().includes(q) ||
        item.arti.toLowerCase().includes(q) ||
        item.on.toLowerCase().includes(q) ||
        item.kun.toLowerCase().includes(q)
      );
    });
  }, [allKanjiList, kanjiRecall, pickerSearch]);

  const startQuizWithQueue = useCallback(
    (queue: RecallCardItem[]) => {
      const next = queue[0];
      if (!next) {
        setQuizState(null);
        return;
      }
      setQuizState({
        item: next,
        options: buildRecallQuizOptions(next.kanji, allKanjiList),
        selectedK: null,
        isCorrect: null,
      });
    },
    [allKanjiList]
  );

  const handleChangeViewMode = (mode: RecallViewMode) => {
    setViewMode(mode);
    setFlashcardRevealed(false);
    if (mode === 'quiz') {
      startQuizWithQueue(practiceQueue);
    }
    if (mode === 'write') {
      setWriteIdx(0);
      resetWritingItemState();
    }
  };

  const handleSelectDay = (day: DayFilter) => {
    setSelectedDay(day);
    setFlashcardRevealed(false);
    setWriteIdx(0);
    resetWritingItemState();
    if (viewMode === 'quiz') {
      const nextFiltered = day === 'all' ? allRecallItems : dayBuckets[day];
      const nextQueue = nextFiltered.filter((it) => it.due);
      startQuizWithQueue(nextQueue);
    }
  };

  const handleFlashcardRemember = () => {
    if (!currentFlashcard) return;
    const isGraduating = currentFlashcard.entry.day >= 7;
    onMarkRemembered(currentFlashcard.kanji.k);
    setSessionStats((prev) => ({
      ...prev,
      advanced: isGraduating ? prev.advanced : prev.advanced + 1,
      graduated: isGraduating ? prev.graduated + 1 : prev.graduated,
    }));
    setFlashcardRevealed(false);
  };

  const handleFlashcardForgot = () => {
    if (!currentFlashcard) return;
    onMarkForgotten(currentFlashcard.kanji.k);
    setSessionStats((prev) => ({
      ...prev,
      reset: prev.reset + 1,
    }));
    setFlashcardRevealed(false);
  };

  const handleAnswerRecallQuiz = (selectedK: string) => {
    if (!quizState || quizState.selectedK !== null) return;
    const target = quizState.item.kanji;
    const correct = selectedK === target.k;
    setQuizState({
      ...quizState,
      selectedK,
      isCorrect: correct,
    });
    speakKanji(target);
  };

  const handleCommitQuizAndNext = () => {
    if (!quizState || quizState.isCorrect === null) return;
    const targetK = quizState.item.kanji.k;
    const isGraduating = quizState.item.entry.day >= 7;
    const remainingAfter = practiceQueue.filter((it) => it.kanji.k !== targetK);

    if (quizState.isCorrect) {
      onMarkRemembered(targetK);
      setSessionStats((prev) => ({
        ...prev,
        advanced: isGraduating ? prev.advanced : prev.advanced + 1,
        graduated: isGraduating ? prev.graduated + 1 : prev.graduated,
      }));
    } else {
      onMarkForgotten(targetK);
      setSessionStats((prev) => ({
        ...prev,
        reset: prev.reset + 1,
      }));
    }

    // Move to next item in queue (or null if done)
    if (remainingAfter.length > 0) {
      startQuizWithQueue(remainingAfter);
    } else if (!quizState.isCorrect && (selectedDay === 'all' || selectedDay === 1)) {
      // If forgotten, it stays in Day 1; let user re-drill if it was the last item
      setQuizState({
        item: {
          ...quizState.item,
          entry: { ...quizState.item.entry, day: 1, nextReviewDate: today },
          due: true,
        },
        options: buildRecallQuizOptions(quizState.item.kanji, allKanjiList),
        selectedK: null,
        isCorrect: null,
      });
    } else {
      setQuizState(null);
    }
  };

  return (
    <section className="space-y-6">
      {/* HEADER & OVERVIEW CARD */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-sakura-50 text-sakura-700 text-xs font-bold">
                🔁 Sistem Recall 7 Hari • Day 1 – Day 7
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-indigojp-50 text-indigojp-700 text-xs font-bold">
                JLPT {levelLabel}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">
                📅 Hari ini: {formatIndonesianDate(today, 'long')}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Recall Kanji (Mengulang yang Lupa)
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Kanji yang lupa akan masuk ke <strong>Day 1</strong> dan perlu
              diulang selama <strong>7 hari berturut-turut</strong> hingga lulus
              menjadi Hafal. Day berikutnya{' '}
              <strong>terkunci sampai tanggal jadwalnya tiba</strong>, dan jika
              lupa di hari ke berapa pun, progres otomatis{' '}
              <strong>kembali ke Day 1</strong>.
            </p>
          </div>

          {/* Summary Stat Pills */}
          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-center">
            <div
              className={`rounded-2xl px-4 py-2.5 border flex items-center gap-3 ${
                totalDueToday > 0
                  ? 'bg-sakura-50/90 border-sakura-200'
                  : 'bg-emerald-50/80 border-emerald-200'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm text-white shadow-2xs ${
                  totalDueToday > 0 ? 'bg-sakura-600' : 'bg-emerald-600'
                }`}
              >
                {totalDueToday > 0 ? totalDueToday : '✓'}
              </div>
              <div>
                <div
                  className={`text-[11px] font-semibold ${
                    totalDueToday > 0 ? 'text-sakura-700' : 'text-emerald-700'
                  }`}
                >
                  Siap Diulang Hari Ini
                </div>
                <div
                  className={`text-sm font-bold ${
                    totalDueToday > 0 ? 'text-sakura-900' : 'text-emerald-900'
                  }`}
                >
                  {totalDueToday > 0
                    ? `${totalDueToday} Kanji Menunggu`
                    : 'Semua Beres Hari Ini!'}
                </div>
              </div>
            </div>

            <div className="rounded-2xl px-4 py-2.5 bg-indigojp-50/70 border border-indigojp-200 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigojp-700 text-white flex items-center justify-center font-bold text-sm shadow-2xs">
                {totalActive}
              </div>
              <div>
                <div className="text-[11px] font-semibold text-indigojp-700">
                  Total Aktif di Recall
                </div>
                <div className="text-sm font-bold text-indigojp-900">
                  {totalActive} Kanji (Day 1–7)
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mode Switcher & Add Kanji Action */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="flex sm:inline-flex flex-nowrap overflow-x-auto no-scrollbar bg-slate-100 p-1 rounded-xl gap-1">
            {(
              [
                ['board', '📋 Papan Day 1–7'],
                ['flashcard', '🎴 Latihan Flashcard'],
                ['quiz', '⚡ Kuis Recall'],
                ['write', '✍️ Latihan Menulis'],
              ] as const
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => handleChangeViewMode(mode)}
                className={`whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  viewMode === mode
                    ? 'bg-white text-sakura-600 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowPicker((prev) => !prev)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                showPicker
                  ? 'bg-slate-200 text-slate-800'
                  : 'bg-sakura-600 hover:bg-sakura-700 text-white shadow-2xs'
              }`}
            >
              {showPicker ? '✕ Tutup Pilihan' : '＋ Tambah Kanji ke Day 1'}
            </button>
          </div>
        </div>

        {/* 7-DAY PIPELINE BAR (DAY 1 .. DAY 7) */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Tahap Pengulangan (Day 1 – Day 7)
            </span>
            <button
              type="button"
              onClick={() => handleSelectDay('all')}
              className={`text-xs font-semibold px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                selectedDay === 'all'
                  ? 'bg-indigojp-700 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Semua Day ({totalActive})
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {RECALL_DAYS.map((day) => {
              const items = dayBuckets[day];
              const dueCount = items.filter((it) => it.due).length;
              const isLockedDay = items.length > 0 && dueCount === 0;
              const earliestDate = isLockedDay
                ? items
                    .map((it) => it.entry.nextReviewDate)
                    .sort()[0]
                : null;
              const active = selectedDay === day;
              const isFinalDay = day === 7;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => handleSelectDay(day)}
                  className={`relative rounded-xl border p-3 text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-indigojp-700 text-white border-indigojp-700 shadow-sm'
                      : dueCount > 0
                        ? 'bg-white hover:bg-indigojp-50/60 border-slate-200 hover:border-indigojp-300 text-slate-800'
                        : isLockedDay
                          ? 'bg-slate-100/80 hover:bg-slate-100 border-slate-200 text-slate-600'
                          : 'bg-slate-50/70 hover:bg-slate-100/80 border-slate-200/70 text-slate-500'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span
                      className={`text-xs font-bold ${
                        active ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {isLockedDay ? '🔒 ' : ''}Day {day}
                    </span>
                    {isFinalDay && (
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                          active
                            ? 'bg-white/20 text-white'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        🏆 Lulus
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline justify-between gap-1">
                    <span
                      className={`text-lg font-extrabold leading-none ${
                        active ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {items.length}
                    </span>
                    <span
                      className={`text-[10px] font-semibold truncate ${
                        active
                          ? 'text-indigojp-100'
                          : dueCount > 0
                            ? 'text-sakura-600'
                            : 'text-slate-500'
                      }`}
                    >
                      {dueCount > 0
                        ? `${dueCount} siap`
                        : earliestDate
                          ? formatIndonesianDate(earliestDate, 'short')
                          : 'kosong'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* EXPANDABLE MANUAL KANJI PICKER */}
      {showPicker && (
        <div className="bg-white rounded-2xl border-2 border-sakura-200 p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Tambah Kanji ke Recall (Day 1)
              </h3>
              <p className="text-xs text-slate-500">
                Pilih kanji yang belum kamu hafal agar masuk ke jadwal ulang 7
                hari.
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                value={pickerSearch}
                onChange={(e) => setPickerSearch(e.target.value)}
                placeholder="Cari kanji, bacaan, arti..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-sakura-500/30 focus:border-sakura-500"
              />
              <span className="absolute left-3 top-2 text-slate-400 text-sm">
                🔍
              </span>
            </div>
          </div>

          {pickerCandidates.length === 0 ? (
            <div className="text-center py-6 text-sm text-slate-500">
              {pickerSearch
                ? 'Tidak ada kanji yang cocok dengan pencarian.'
                : 'Semua kanji pada level ini sudah ada di daftar Recall.'}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 max-h-72 overflow-y-auto pr-1">
              {pickerCandidates.map((item) => {
                const isMastered = kanjiMastered.has(item.k);
                return (
                  <button
                    key={item.k}
                    type="button"
                    onClick={() => onAddOrResetRecall(item.k)}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 hover:border-sakura-400 hover:bg-sakura-50/60 bg-slate-50/50 text-left transition-all cursor-pointer group"
                  >
                    <span className="w-10 h-10 rounded-lg bg-white border border-slate-200 group-hover:border-sakura-300 flex items-center justify-center font-jp font-bold text-lg text-slate-900 shrink-0">
                      {item.word.length <= 2 ? item.word : item.k}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-slate-900 truncate">
                        {item.arti}
                      </div>
                      <div className="text-[11px] font-jp text-slate-500 truncate">
                        {item.reading}
                      </div>
                      {isMastered && (
                        <span className="text-[10px] font-semibold text-emerald-600">
                          ✓ Hafal
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* EMPTY STATE WHEN NO KANJI IN RECALL */}
      {totalActive === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center shadow-sm space-y-4">
          <div className="text-5xl">🧠</div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              Belum Ada Kanji di Daftar Recall
            </h3>
            <p className="text-sm text-slate-600">
              Saat belajar di menu <strong>Kanji</strong>, klik tombol{' '}
              <strong>🔁 Lupa</strong> pada kanji yang belum hafal — atau jika
              kamu salah menjawab di <strong>Kuis Kanji Kilat</strong>, kanji
              tersebut akan otomatis masuk ke <strong>Day 1</strong> di sini.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setShowPicker(true)}
              className="px-4 py-2.5 rounded-xl bg-sakura-600 hover:bg-sakura-700 text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
            >
              ＋ Pilih Kanji Manual
            </button>
            <button
              type="button"
              onClick={onOpenKanjiTab}
              className="px-4 py-2.5 rounded-xl bg-indigojp-50 hover:bg-indigojp-100 text-indigojp-700 border border-indigojp-200 font-semibold text-sm transition-colors cursor-pointer"
            >
              漢 Buka Menu Kanji {levelLabel}
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* ===============================================================
              VIEW 1: BOARD / LIST BY DAY 1–7
             =============================================================== */}
          {viewMode === 'board' && (
            <div className="space-y-5">
              {dayFilteredItems.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
                  Belum ada kanji di <strong>Day {selectedDay}</strong>.
                </div>
              ) : (
                (selectedDay === 'all' ? RECALL_DAYS : [selectedDay]).map(
                  (day) => {
                    const items = dayBuckets[day];
                    if (items.length === 0) return null;
                    const dueInDay = items.filter((it) => it.due).length;
                    const earliestDayUnlock =
                      dueInDay === 0
                        ? items.map((it) => it.entry.nextReviewDate).sort()[0]
                        : null;

                    return (
                      <div
                        key={day}
                        className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`px-3 py-1 rounded-xl text-xs sm:text-sm font-bold ${
                                dueInDay > 0
                                  ? 'bg-indigojp-700 text-white'
                                  : 'bg-slate-200 text-slate-700'
                              }`}
                            >
                              {dueInDay === 0 ? '🔒 ' : ''}Day {day} / 7
                            </span>
                            <h3 className="text-sm sm:text-base font-bold text-slate-900">
                              {day === 7
                                ? 'Hari Terakhir — Ingat = Lulus & Hafal! 🏆'
                                : `Pengulangan Hari ke-${day}`}
                            </h3>
                          </div>
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                                dueInDay > 0
                                  ? 'bg-sakura-50 text-sakura-700 border border-sakura-200'
                                  : 'bg-slate-100 text-slate-600 border border-slate-200'
                              }`}
                            >
                              {dueInDay > 0
                                ? `${dueInDay} siap diulang`
                                : earliestDayUnlock
                                  ? `🔒 Terbuka ${formatIndonesianDate(earliestDayUnlock, 'short')}`
                                  : 'Terkunci'}
                            </span>
                            {dueInDay > 0 ? (
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedDay(day);
                                  setViewMode('flashcard');
                                  setFlashcardRevealed(false);
                                }}
                                className="px-3 py-1 rounded-lg bg-indigojp-50 hover:bg-indigojp-100 text-indigojp-700 text-xs font-bold transition-colors cursor-pointer"
                              >
                                ▶ Latih Day {day}
                              </button>
                            ) : (
                              <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-400 text-xs font-semibold select-none">
                                🔒 Belum Waktunya
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                          {items.map(({ kanji, entry, due }) => {
                            const wordLen = kanji.word.length;
                            const wordSizeClass =
                              wordLen === 1
                                ? 'text-3xl'
                                : wordLen === 2
                                  ? 'text-2xl'
                                  : wordLen === 3
                                    ? 'text-lg'
                                    : 'text-base';
                            return (
                              <div
                                key={kanji.k}
                                className={`rounded-2xl border p-4 transition-all flex flex-col justify-between gap-3 ${
                                  due
                                    ? 'bg-sakura-50/30 border-sakura-200/90'
                                    : 'bg-slate-50/60 border-slate-200/80'
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <button
                                    type="button"
                                    onClick={() => speakKanji(kanji)}
                                    title="Dengar pelafalan"
                                    className={`min-w-15 h-14 px-2.5 shrink-0 rounded-xl bg-white border border-slate-200 hover:border-sakura-300 flex items-center justify-center font-jp ${wordSizeClass} font-bold text-slate-900 shadow-2xs transition-colors cursor-pointer whitespace-nowrap`}
                                  >
                                    {kanji.word}
                                  </button>

                                  <div className="min-w-0 flex-1 space-y-1">
                                    <div className="flex items-start justify-between gap-2">
                                      <div className="font-bold text-sm text-slate-900 leading-snug">
                                        {kanji.arti}
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => onRemoveRecall(kanji.k)}
                                        title="Hapus dari daftar Recall"
                                        className="text-slate-400 hover:text-sakura-600 text-xs font-bold px-1.5 py-0.5 rounded-md hover:bg-sakura-50 transition-colors cursor-pointer"
                                      >
                                        ✕
                                      </button>
                                    </div>
                                    <div className="text-xs text-slate-700 font-jp font-semibold">
                                      {kanji.reading}
                                    </div>
                                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                                      <span
                                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                          due
                                            ? 'bg-sakura-100 text-sakura-700'
                                            : 'bg-slate-200/80 text-slate-600'
                                        }`}
                                      >
                                        {formatRecallScheduleLabel(
                                          entry.nextReviewDate,
                                          today
                                        )}
                                      </span>
                                      {entry.resetCount > 0 && (
                                        <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                                          ↺ Ulang {entry.resetCount}x
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>

                                {/* 7-Day Progress Segments */}
                                <div className="space-y-2">
                                  <div className="grid grid-cols-7 gap-1">
                                    {RECALL_DAYS.map((d) => (
                                      <div
                                        key={d}
                                        className={`h-1.5 rounded-full ${
                                          d < entry.day
                                            ? 'bg-emerald-500'
                                            : d === entry.day
                                              ? due
                                                ? 'bg-sakura-500'
                                                : 'bg-indigojp-500'
                                              : 'bg-slate-200'
                                        }`}
                                      />
                                    ))}
                                  </div>

                                  {/* Quick Review Action Buttons (Strictly Locked Until Due Date) */}
                                  {due ? (
                                    <div className="grid grid-cols-2 gap-2">
                                      <button
                                        type="button"
                                        onClick={() => onMarkForgotten(kanji.k)}
                                        className="py-1.5 px-2.5 rounded-xl bg-white hover:bg-sakura-50 border border-slate-200 hover:border-sakura-300 text-sakura-700 text-xs font-semibold transition-colors cursor-pointer"
                                      >
                                        ✕ Lupa (Day 1)
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          onMarkRemembered(kanji.k)
                                        }
                                        className="py-1.5 px-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors cursor-pointer"
                                      >
                                        {entry.day >= 7
                                          ? '🏆 Ingat (Lulus!)'
                                          : `✓ Ingat (→ Day ${entry.day + 1})`}
                                      </button>
                                    </div>
                                  ) : (
                                    <div className="py-2 px-3 rounded-xl bg-slate-100 border border-slate-200/90 text-slate-500 text-[11px] font-semibold text-center select-none">
                                      🔒 Terkunci — Baru bisa dibuka{' '}
                                      <span className="text-slate-700 font-bold">
                                        {formatIndonesianDate(
                                          entry.nextReviewDate,
                                          'long'
                                        )}
                                      </span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  }
                )
              )}
            </div>
          )}

          {/* ===============================================================
              VIEW 2: FLASHCARD RECALL SESSION
             =============================================================== */}
          {viewMode === 'flashcard' && (
            <div className="max-w-xl mx-auto space-y-4">
              {!currentFlashcard ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-sm space-y-4">
                  <div className="text-5xl">
                    {nextLockedUnlockDate ? '🔒' : '🎉'}
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-bold text-slate-900">
                      {nextLockedUnlockDate
                        ? selectedDay === 'all'
                          ? 'Semua Sesi Hari Ini Selesai & Terkunci!'
                          : `Day ${selectedDay} Belum Bisa Dibuka`
                        : 'Sesi Recall Hari Ini Selesai!'}
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      {nextLockedUnlockDate
                        ? `Day berikutnya baru bisa dibuka pada tanggal ${formatIndonesianDate(nextLockedUnlockDate, 'long')}. Kembali lagi di tanggal tersebut ya!`
                        : 'Tidak ada kanji lagi yang harus diulang hari ini.'}
                    </p>
                  </div>
                  {(sessionStats.advanced > 0 ||
                    sessionStats.graduated > 0 ||
                    sessionStats.reset > 0) && (
                    <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
                      <span className="px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        ✓ Naik Day: {sessionStats.advanced}
                      </span>
                      <span className="px-3 py-1.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                        🏆 Lulus 7 Hari: {sessionStats.graduated}
                      </span>
                      <span className="px-3 py-1.5 rounded-full bg-sakura-50 text-sakura-700 border border-sakura-200">
                        ↺ Ulang Day 1: {sessionStats.reset}
                      </span>
                    </div>
                  )}
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setViewMode('board')}
                      className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Kembali ke Papan Day 1–7
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500 px-1">
                    <span>
                      Sisa antrean: <strong>{practiceQueue.length}</strong>{' '}
                      kanji
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-indigojp-700 text-white font-bold">
                        Day {currentFlashcard.entry.day} / 7
                      </span>
                      {currentFlashcard.entry.resetCount > 0 && (
                        <span className="px-2 py-1 rounded-full bg-amber-100 text-amber-800 font-bold">
                          ↺ {currentFlashcard.entry.resetCount}x
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card */}
                  <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-md p-6 sm:p-8 text-center space-y-5">
                    <div className="flex items-center justify-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">
                        {currentFlashcard.kanji.groupTitle}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          currentFlashcard.due
                            ? 'bg-sakura-50 text-sakura-700'
                            : 'bg-indigojp-50 text-indigojp-700'
                        }`}
                      >
                        {formatRecallScheduleLabel(
                          currentFlashcard.entry.nextReviewDate,
                          today
                        )}
                      </span>
                    </div>

                    <div
                      className={`font-jp font-bold text-slate-900 py-3 ${
                        currentFlashcard.kanji.word.length <= 1
                          ? 'text-7xl sm:text-8xl'
                          : currentFlashcard.kanji.word.length === 2
                            ? 'text-6xl sm:text-7xl'
                            : currentFlashcard.kanji.word.length === 3
                              ? 'text-5xl sm:text-6xl'
                              : 'text-4xl sm:text-5xl'
                      }`}
                    >
                      {currentFlashcard.kanji.word}
                    </div>

                    <button
                      type="button"
                      onClick={() => speakKanji(currentFlashcard.kanji)}
                      className="px-4 py-2 rounded-full bg-indigojp-50 hover:bg-indigojp-100 text-indigojp-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                    >
                      🔊 Dengar Pelafalan
                    </button>

                    {!flashcardRevealed ? (
                      <div className="pt-3 border-t border-slate-100">
                        <p className="text-xs sm:text-sm text-slate-500 mb-4">
                          Ingat dulu cara baca dan artinya di kepalamu, lalu klik
                          tombol di bawah untuk mengecek.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setFlashcardRevealed(true);
                            speakKanji(currentFlashcard.kanji);
                          }}
                          className="w-full py-3.5 px-5 rounded-2xl bg-indigojp-700 hover:bg-indigojp-800 text-white font-bold text-sm sm:text-base shadow-sm transition-colors cursor-pointer"
                        >
                          👁️ Lihat Jawaban
                        </button>
                      </div>
                    ) : (
                      <div className="pt-4 border-t border-slate-100 space-y-4">
                        <div className="rounded-2xl bg-indigojp-900 text-white p-4 sm:p-5 space-y-2">
                          <div className="font-jp text-lg font-bold text-sakura-300">
                            {currentFlashcard.kanji.reading}
                          </div>
                          <div className="text-2xl font-bold text-white">
                            {currentFlashcard.kanji.arti}
                          </div>
                          <div className="grid grid-cols-2 gap-2 pt-2 text-left text-xs">
                            <div className="bg-white/10 rounded-xl p-2.5">
                              <span className="block text-[10px] uppercase text-indigojp-200 font-semibold">
                                Onyomi
                              </span>
                              <span className="font-jp font-bold text-sm">
                                {currentFlashcard.kanji.on}
                              </span>
                            </div>
                            <div className="bg-white/10 rounded-xl p-2.5">
                              <span className="block text-[10px] uppercase text-indigojp-200 font-semibold">
                                Kunyomi
                              </span>
                              <span className="font-jp font-bold text-sm text-sakura-200">
                                {currentFlashcard.kanji.kun}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <button
                            type="button"
                            onClick={handleFlashcardForgot}
                            className="py-3.5 px-4 rounded-2xl bg-sakura-50 hover:bg-sakura-100 border-2 border-sakura-300 text-sakura-700 font-bold text-sm transition-colors cursor-pointer"
                          >
                            ❌ Masih Lupa (Ulang Day 1)
                          </button>
                          <button
                            type="button"
                            onClick={handleFlashcardRemember}
                            className="py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
                          >
                            {currentFlashcard.entry.day >= 7
                              ? '🏆 Ingat! Lulus 7 Hari'
                              : `✅ Ingat! Lanjut Day ${currentFlashcard.entry.day + 1}`}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {/* ===============================================================
              VIEW 3: MULTIPLE-CHOICE RECALL QUIZ
             =============================================================== */}
          {viewMode === 'quiz' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm max-w-xl mx-auto text-center space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <div className="inline-flex bg-slate-100 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setQuizType('meaning')}
                    className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                      quizType === 'meaning'
                        ? 'bg-white text-sakura-600 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Tebak Arti
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuizType('reading')}
                    className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                      quizType === 'reading'
                        ? 'bg-white text-sakura-600 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Tebak Bacaan
                  </button>
                </div>

                {quizState && (
                  <span className="px-3 py-1 rounded-full bg-indigojp-700 text-white text-xs font-bold">
                    Day {quizState.item.entry.day} / 7 • Sisa{' '}
                    {practiceQueue.length}
                  </span>
                )}
              </div>

              {!quizState ? (
                <div className="py-6 space-y-4">
                  <div className="text-5xl">
                    {nextLockedUnlockDate ? '🔒' : '🎉'}
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-bold text-slate-900">
                      {nextLockedUnlockDate
                        ? selectedDay === 'all'
                          ? 'Kuis Recall Hari Ini Selesai & Terkunci!'
                          : `Kuis Day ${selectedDay} Belum Bisa Dibuka`
                        : 'Kuis Recall Hari Ini Selesai!'}
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      {nextLockedUnlockDate
                        ? `Kanji pada tahap berikutnya baru bisa diujikan pada tanggal ${formatIndonesianDate(nextLockedUnlockDate, 'long')}.`
                        : 'Semua kanji yang siap diulang hari ini telah selesai diujikan.'}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setViewMode('board')}
                      className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Kembali ke Papan Day 1–7
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-sm text-slate-500">
                    {quizType === 'meaning'
                      ? 'Apa arti dari Kanji Recall berikut?'
                      : 'Bagaimana cara baca dari Kanji Recall berikut?'}
                  </p>

                  <div className="inline-flex flex-col items-center justify-center min-w-44 px-6 h-36 rounded-3xl bg-slate-50 border-2 border-slate-200">
                    <span
                      className={`font-jp font-bold text-slate-900 ${
                        quizState.item.kanji.word.length <= 2
                          ? 'text-5xl sm:text-6xl'
                          : quizState.item.kanji.word.length === 3
                            ? 'text-4xl sm:text-5xl'
                            : 'text-3xl sm:text-4xl'
                      }`}
                    >
                      {quizState.item.kanji.word}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakKanji(quizState.item.kanji)}
                      className="mt-2 text-xs text-indigojp-600 hover:text-sakura-600 font-semibold cursor-pointer"
                    >
                      🔊 Dengar
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {quizState.options.map((opt) => {
                      const label =
                        quizType === 'meaning'
                          ? opt.arti
                          : getKanjiReadingLabel(opt);
                      const isSelected = quizState.selectedK === opt.k;
                      const isRightOption =
                        quizState.selectedK !== null &&
                        opt.k === quizState.item.kanji.k;

                      let btnClass = `py-3.5 px-4 rounded-xl border-2 border-slate-200 bg-white hover:bg-indigojp-50 hover:border-indigojp-300 font-semibold text-sm sm:text-base text-slate-800 transition-all cursor-pointer ${
                        quizType === 'reading' ? 'font-jp' : ''
                      }`;
                      if (isRightOption) {
                        btnClass = `py-3.5 px-4 rounded-xl border-2 border-emerald-500 bg-emerald-50 font-semibold text-sm sm:text-base text-emerald-800 ${
                          quizType === 'reading' ? 'font-jp' : ''
                        }`;
                      } else if (isSelected && quizState.isCorrect === false) {
                        btnClass = `py-3.5 px-4 rounded-xl border-2 border-sakura-500 bg-sakura-50 font-semibold text-sm sm:text-base text-sakura-700 ${
                          quizType === 'reading' ? 'font-jp' : ''
                        }`;
                      }

                      return (
                        <button
                          key={opt.k}
                          type="button"
                          disabled={quizState.selectedK !== null}
                          onClick={() => handleAnswerRecallQuiz(opt.k)}
                          className={btnClass}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>

                  {quizState.isCorrect !== null && (
                    <div className="space-y-3 pt-1">
                      <div
                        className={`text-sm font-semibold ${
                          quizState.isCorrect
                            ? 'text-emerald-600'
                            : 'text-sakura-600'
                        }`}
                      >
                        {quizState.isCorrect
                          ? quizState.item.entry.day >= 7
                            ? `🏆 Benar! ${quizState.item.kanji.word} lulus 7 hari Recall!`
                            : `✓ Benar! Naik ke Day ${quizState.item.entry.day + 1}`
                          : `✗ Salah! ${quizState.item.kanji.word} = ${quizState.item.kanji.arti} (${getKanjiReadingLabel(quizState.item.kanji)}) — kembali ke Day 1`}
                      </div>
                      <button
                        type="button"
                        onClick={handleCommitQuizAndNext}
                        className={`w-full py-3 px-4 rounded-xl font-bold text-sm text-white transition-colors cursor-pointer ${
                          quizState.isCorrect
                            ? 'bg-emerald-600 hover:bg-emerald-700'
                            : 'bg-sakura-600 hover:bg-sakura-700'
                        }`}
                      >
                        {quizState.isCorrect
                          ? quizState.item.entry.day >= 7
                            ? 'Luluskan & Lanjut →'
                            : `Simpan ke Day ${quizState.item.entry.day + 1} & Lanjut →`
                          : 'Reset ke Day 1 & Lanjut →'}
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* ===============================================================
              VIEW 4: RECALL WRITING PRACTICE
             =============================================================== */}
          {viewMode === 'write' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-sm max-w-2xl mx-auto space-y-5">
              {!currentWriteItem ? (
                <div className="py-8 text-center space-y-4">
                  <div className="text-5xl">
                    {nextLockedUnlockDate ? '🔒' : '🎉'}
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-bold text-slate-900">
                      {nextLockedUnlockDate
                        ? selectedDay === 'all'
                          ? 'Latihan Menulis Hari Ini Selesai & Terkunci!'
                          : `Day ${selectedDay} Belum Bisa Dibuka`
                        : 'Latihan Menulis Recall Hari Ini Selesai!'}
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      {nextLockedUnlockDate
                        ? `Kanji pada tahap berikutnya baru bisa dilatih menulis pada tanggal ${formatIndonesianDate(nextLockedUnlockDate, 'long')}.`
                        : 'Semua kanji yang siap diulang hari ini sudah selesai dilatih.'}
                    </p>
                  </div>
                  {(sessionStats.advanced > 0 ||
                    sessionStats.graduated > 0 ||
                    sessionStats.reset > 0) && (
                    <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
                      <span className="px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        ✓ Naik Day: {sessionStats.advanced}
                      </span>
                      <span className="px-3 py-1.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                        🏆 Lulus 7 Hari: {sessionStats.graduated}
                      </span>
                      <span className="px-3 py-1.5 rounded-full bg-sakura-50 text-sakura-700 border border-sakura-200">
                        ↺ Ulang Day 1: {sessionStats.reset}
                      </span>
                    </div>
                  )}
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setViewMode('board')}
                      className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Kembali ke Papan Day 1–7
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Status Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 text-xs font-semibold">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-indigojp-700 text-white font-bold">
                        Day {currentWriteItem.entry.day} / 7
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-full font-semibold ${
                          currentWriteItem.due
                            ? 'bg-sakura-50 text-sakura-700 border border-sakura-200'
                            : 'bg-indigojp-50 text-indigojp-700 border border-indigojp-200'
                        }`}
                      >
                        {formatRecallScheduleLabel(
                          currentWriteItem.entry.nextReviewDate,
                          today
                        )}
                      </span>
                      {currentWriteItem.entry.resetCount > 0 && (
                        <span className="px-2 py-1 rounded-full bg-amber-100 text-amber-800 font-bold">
                          ↺ Ulang {currentWriteItem.entry.resetCount}x
                        </span>
                      )}
                    </div>
                    <span className="text-slate-600 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 font-bold">
                      {safeWriteIdx + 1} / {practiceQueue.length}
                    </span>
                  </div>

                  {/* Prompt Clue Card */}
                  <div className="rounded-2xl bg-indigojp-50/60 border border-indigojp-100 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-white text-indigojp-700 border border-indigojp-100 text-xs font-semibold">
                          {currentWriteItem.kanji.groupTitle}
                        </span>
                        <span className="text-xs text-slate-500 font-medium">
                          Tuliskan kanji untuk arti &amp; bacaan berikut:
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                        {currentWriteItem.kanji.arti}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 pt-1 text-xs sm:text-sm">
                        <div className="flex items-center gap-1.5">
                          <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 font-bold text-[10px]">
                            BACA
                          </span>
                          <span className="font-jp font-bold text-slate-900">
                            {currentWriteItem.kanji.reading}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="px-1.5 py-0.5 rounded bg-sakura-100 text-sakura-700 font-bold text-[10px]">
                            KUN
                          </span>
                          <span className="font-jp font-bold text-slate-700">
                            {currentWriteItem.kanji.kun}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="px-1.5 py-0.5 rounded bg-indigojp-100 text-indigojp-700 font-bold text-[10px]">
                            ON
                          </span>
                          <span className="font-jp font-bold text-slate-700">
                            {currentWriteItem.kanji.on}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakKanji(currentWriteItem.kanji)}
                          className="px-2.5 py-1 rounded-lg bg-white hover:bg-sakura-50 text-sakura-600 border border-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          🔊 Dengar
                        </button>
                      </div>
                    </div>

                    {/* Mystery / Revealed Kanji Preview Box */}
                    <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-2 bg-white rounded-2xl border border-indigojp-100 px-4 py-3 min-w-[120px] sm:max-w-[180px] text-center shadow-2xs shrink-0">
                      <span className="text-[11px] font-semibold text-slate-400">
                        Jawaban
                      </span>
                      <div
                        className={`font-jp font-bold select-none whitespace-nowrap ${
                          writeRevealed
                            ? currentWriteItem.kanji.word.length <= 2
                              ? 'text-3xl sm:text-4xl text-sakura-600'
                              : 'text-2xl sm:text-3xl text-sakura-600'
                            : 'text-4xl text-slate-300'
                        }`}
                      >
                        {writeRevealed ? currentWriteItem.kanji.word : '？'}
                      </div>
                    </div>
                  </div>

                  {/* Drawing Canvas Wrapper */}
                  <div className="space-y-3">
                    <div
                      ref={containerRef}
                      className="relative w-full max-w-[520px] aspect-[16/9] mx-auto rounded-2xl border-2 border-slate-300 bg-white shadow-inner overflow-hidden touch-none select-none"
                    >
                      <canvas
                        ref={canvasRef}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                        onPointerCancel={handlePointerUp}
                        className="block w-full h-full cursor-crosshair"
                      />
                      <div className="absolute top-2.5 left-3 pointer-events-none text-[11px] font-semibold text-slate-400 bg-white/85 px-2 py-0.5 rounded-md border border-slate-100">
                        Goresan:{' '}
                        <span className="text-slate-700 font-bold">
                          {writeStrokes.length}
                        </span>
                      </div>
                      {writeShowShadow && (
                        <div className="absolute top-2.5 right-3 pointer-events-none text-[11px] font-semibold text-sakura-700 bg-sakura-50/95 px-2 py-0.5 rounded-md border border-sakura-200">
                          Bayangan Aktif
                        </div>
                      )}
                    </div>

                    <p className="text-center text-xs sm:text-sm font-medium text-slate-500 min-h-5">
                      {writeRevealed ? (
                        <>
                          Bayangan{' '}
                          <strong className="font-jp text-sakura-600 text-base">
                            {currentWriteItem.kanji.word}
                          </strong>{' '}
                          ditampilkan! Cocokkan goresanmu, lalu pilih apakah
                          sudah ingat atau masih lupa.
                        </>
                      ) : (
                        <>
                          Goreskan kanji di atas kotak panduan, lalu klik{' '}
                          <strong>Cek Jawaban</strong> untuk memunculkan
                          bayangannya.
                        </>
                      )}
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={handleUndoStroke}
                        className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm transition-colors shadow-2xs cursor-pointer"
                      >
                        ↩ Undo
                      </button>
                      <button
                        type="button"
                        onClick={handleClearCanvas}
                        className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm transition-colors shadow-2xs cursor-pointer"
                      >
                        🗑️ Hapus Kanvas
                      </button>
                      {!writeRevealed ? (
                        <button
                          type="button"
                          onClick={handleCheckWriting}
                          className="px-5 py-2.5 rounded-xl bg-sakura-600 hover:bg-sakura-700 text-white font-semibold text-xs sm:text-sm transition-colors shadow-sm cursor-pointer"
                        >
                          👁️ Cek Jawaban
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setWriteShowShadow((s) => !s)}
                          className="px-4 py-2.5 rounded-xl bg-indigojp-50 hover:bg-indigojp-100 text-indigojp-700 border border-indigojp-200 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                        >
                          {writeShowShadow
                            ? '🙈 Sembunyikan Bayangan'
                            : '👁️ Tampilkan Bayangan'}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Recall Self-Evaluation Buttons after Reveal */}
                  {writeRevealed && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={handleWriteForgot}
                        className="py-3 px-4 rounded-2xl bg-sakura-50 hover:bg-sakura-100 border-2 border-sakura-300 text-sakura-700 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                      >
                        ❌ Masih Lupa / Salah Tulis (Ulang Day 1)
                      </button>
                      <button
                        type="button"
                        onClick={handleWriteRemember}
                        className="py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
                      >
                        {currentWriteItem.entry.day >= 7
                          ? '🏆 Bisa Tulis! Lulus 7 Hari'
                          : `✅ Bisa Tulis! Lanjut Day ${currentWriteItem.entry.day + 1}`}
                      </button>
                    </div>
                  )}

                  {/* Queue Navigation */}
                  {practiceQueue.length > 1 && (
                    <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => navigateRecallWrite('prev')}
                        className="py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                      >
                        ← Kanji Sebelumnya
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateRecallWrite('next')}
                        className="py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                      >
                        Kanji Berikutnya →
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}
