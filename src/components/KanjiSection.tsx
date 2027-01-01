'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ALL_KANJI_LIST,
  KANJI_GROUPS,
  type KanjiEntry,
  type KanjiGroup,
} from '@/data/kanji';
import {
  getKanjiReadingLabel,
  getKanjiSpeechText,
  shuffleArray,
} from '@/lib/utils';
import type { KanjiRecallMap } from '@/lib/kanji-recall';

type KanjiViewMode = 'group' | 'flashcard' | 'quiz' | 'write';
type KanjiQuizType = 'meaning' | 'reading';
type WriteOrder = 'random' | 'sequential';

interface NormPoint {
  x: number;
  y: number;
}

interface KanjiQuizState {
  target: KanjiEntry;
  options: KanjiEntry[];
  selectedK: string | null;
  isCorrect: boolean | null;
}

interface KanjiSectionProps {
  kanjiMastered: Set<string>;
  onToggleMastered: (kanjiChar: string) => void;
  kanjiRecall?: KanjiRecallMap;
  onAddToRecall?: (kanjiChar: string) => void;
  speakJP: (text: string) => void;
  levelLabel?: string;
  kanjiGroups?: KanjiGroup[];
  allKanjiList?: KanjiEntry[];
}

function buildKanjiQuestion(
  pool: KanjiEntry[],
  fallbackPool: KanjiEntry[] = ALL_KANJI_LIST
): KanjiQuizState | null {
  if (pool.length === 0) return null;
  const target = pool[Math.floor(Math.random() * pool.length)];
  const source = pool.length >= 4 ? pool : fallbackPool;
  const usedReadings = new Set<string>([target.reading]);
  const usedArtis = new Set<string>([target.arti]);
  const distractors: KanjiEntry[] = [];

  for (const candidate of shuffleArray(source)) {
    if (candidate.k === target.k) continue;
    if (usedReadings.has(candidate.reading) || usedArtis.has(candidate.arti)) {
      continue;
    }
    usedReadings.add(candidate.reading);
    usedArtis.add(candidate.arti);
    distractors.push(candidate);
    if (distractors.length === 3) break;
  }

  const options = shuffleArray([target, ...distractors]);
  return {
    target,
    options,
    selectedK: null,
    isCorrect: null,
  };
}

export default function KanjiSection({
  kanjiMastered,
  onToggleMastered,
  kanjiRecall = {},
  onAddToRecall,
  speakJP,
  levelLabel = 'N5',
  kanjiGroups = KANJI_GROUPS,
  allKanjiList = ALL_KANJI_LIST,
}: KanjiSectionProps) {
  const [viewMode, setViewMode] = useState<KanjiViewMode>('group');
  const [category, setCategory] = useState<string>('all');
  const [search, setSearch] = useState<string>('');

  // Flashcard state
  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  // Quiz state
  const [excludeMastered, setExcludeMastered] = useState(false);
  const [quizType, setQuizType] = useState<KanjiQuizType>('meaning');
  const [quizScore, setQuizScore] = useState(0);
  const [quizTotal, setQuizTotal] = useState(0);
  const [quizQuestion, setQuizQuestion] = useState<KanjiQuizState | null>(null);
  const quizTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Writing practice state
  const [writeOrder, setWriteOrder] = useState<WriteOrder>('random');
  const [writePool, setWritePool] = useState<KanjiEntry[]>(allKanjiList);
  const [writePos, setWritePos] = useState(0);
  const [strokes, setStrokes] = useState<NormPoint[][]>([]);
  const [revealed, setRevealed] = useState(false);
  const [showShadow, setShowShadow] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const strokesRef = useRef<NormPoint[][]>([]);
  const currentStrokeRef = useRef<NormPoint[] | null>(null);
  const isDrawingRef = useRef(false);

  const filteredList = useMemo(() => {
    if (category === 'all') return allKanjiList;
    return allKanjiList.filter((item) => item.groupId === category);
  }, [allKanjiList, category]);

  const getPracticePool = useCallback(
    (list: KanjiEntry[], hideMastered: boolean) => {
      if (!hideMastered) return list;
      return list.filter((item) => !kanjiMastered.has(item.k));
    },
    [kanjiMastered]
  );

  const practiceList = useMemo(
    () => getPracticePool(filteredList, excludeMastered),
    [getPracticePool, filteredList, excludeMastered]
  );

  const speakKanji = useCallback(
    (kanjiObj: KanjiEntry) => {
      speakJP(getKanjiSpeechText(kanjiObj));
    },
    [speakJP]
  );

  const clearQuizTimer = useCallback(() => {
    if (quizTimerRef.current) {
      clearTimeout(quizTimerRef.current);
      quizTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearQuizTimer();
  }, [clearQuizTimer]);

  const resetWritingItemState = useCallback(() => {
    strokesRef.current = [];
    currentStrokeRef.current = null;
    isDrawingRef.current = false;
    setStrokes([]);
    setRevealed(false);
    setShowShadow(false);
  }, []);

  const rebuildWritePool = useCallback(
    (list: KanjiEntry[], order: WriteOrder) => {
      const nextPool = order === 'random' ? shuffleArray(list) : [...list];
      setWritePool(nextPool);
      setWritePos(0);
      resetWritingItemState();
    },
    [resetWritingItemState]
  );

  const handleCategoryChange = (nextCat: string) => {
    setCategory(nextCat);
    setCardIdx(0);
    setCardFlipped(false);
    const nextList =
      nextCat === 'all'
        ? allKanjiList
        : allKanjiList.filter((item) => item.groupId === nextCat);
    const nextPracticePool = getPracticePool(nextList, excludeMastered);

    if (viewMode === 'quiz') {
      clearQuizTimer();
      setQuizQuestion(buildKanjiQuestion(nextPracticePool, allKanjiList));
    }
    if (viewMode === 'write') {
      rebuildWritePool(nextPracticePool, writeOrder);
    }
  };

  const handleViewModeChange = (mode: KanjiViewMode) => {
    setViewMode(mode);
    if (mode === 'quiz') {
      clearQuizTimer();
      setQuizQuestion(buildKanjiQuestion(practiceList, allKanjiList));
    }
    if (mode === 'write') {
      rebuildWritePool(practiceList, writeOrder);
    }
  };

  const handleToggleExcludeMastered = () => {
    const next = !excludeMastered;
    setExcludeMastered(next);
    const nextPool = getPracticePool(filteredList, next);
    if (viewMode === 'quiz') {
      clearQuizTimer();
      setQuizQuestion(buildKanjiQuestion(nextPool, allKanjiList));
    }
    if (viewMode === 'write') {
      rebuildWritePool(nextPool, writeOrder);
    }
  };

  const navigateWrite = (direction: 'prev' | 'next' | 'random') => {
    if (writePool.length === 0) return;
    const currentItem = writePool[writePos];
    if (excludeMastered && currentItem && kanjiMastered.has(currentItem.k)) {
      const remaining = writePool.filter((item) => !kanjiMastered.has(item.k));
      setWritePool(remaining);
      if (remaining.length === 0) {
        setWritePos(0);
      } else if (direction === 'prev') {
        setWritePos((writePos - 1 + remaining.length) % remaining.length);
      } else if (direction === 'random') {
        setWritePos(Math.floor(Math.random() * remaining.length));
      } else {
        setWritePos(writePos % remaining.length);
      }
      resetWritingItemState();
      return;
    }

    if (direction === 'prev') {
      setWritePos((p) => (p - 1 + writePool.length) % writePool.length);
    } else if (direction === 'next') {
      setWritePos((p) => (p + 1) % writePool.length);
    } else {
      if (writePool.length <= 1) return;
      let nextPos = writePos;
      while (nextPos === writePos) {
        nextPos = Math.floor(Math.random() * writePool.length);
      }
      setWritePos(nextPos);
    }
    resetWritingItemState();
  };

  // Current writing item
  const currentWritingKanji = writePool[writePos] ?? null;

  // Canvas drawing
  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || canvas.width === 0 || canvas.height === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const dpr = window.devicePixelRatio || 1;

    ctx.clearRect(0, 0, w, h);

    // Guide lines (4-column + horizontal midline for full words)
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
    if (showShadow && currentWritingKanji) {
      const shadowText = currentWritingKanji.word;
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
  }, [currentWritingKanji, showShadow]);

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
  }, [viewMode, resizeCanvas]);

  useEffect(() => {
    if (viewMode === 'write') {
      redrawCanvas();
    }
  }, [viewMode, strokes, showShadow, currentWritingKanji, redrawCanvas]);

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
      setStrokes(next);
    }
    currentStrokeRef.current = null;
    redrawCanvas();
  };

  const handleUndoStroke = () => {
    if (strokesRef.current.length === 0) return;
    const next = strokesRef.current.slice(0, -1);
    strokesRef.current = next;
    setStrokes(next);
  };

  const handleClearCanvas = () => {
    strokesRef.current = [];
    currentStrokeRef.current = null;
    setStrokes([]);
  };

  const handleCheckWriting = () => {
    if (!currentWritingKanji) return;
    setRevealed(true);
    setShowShadow(true);
    speakKanji(currentWritingKanji);
  };

  const handleAnswerKanjiQuiz = (selectedK: string) => {
    if (!quizQuestion || quizQuestion.selectedK !== null) return;
    const target = quizQuestion.target;
    const correct = selectedK === target.k;
    setQuizTotal((t) => t + 1);
    if (correct) {
      setQuizScore((s) => s + 1);
    } else if (onAddToRecall) {
      onAddToRecall(target.k);
    }
    setQuizQuestion({
      ...quizQuestion,
      selectedK,
      isCorrect: correct,
    });
    speakKanji(target);
    clearQuizTimer();
    quizTimerRef.current = setTimeout(() => {
      setQuizQuestion(buildKanjiQuestion(practiceList, allKanjiList));
    }, 1200);
  };

  // Filtered groups for Group view
  const filteredGroups = useMemo(() => {
    const q = search.trim().toLowerCase();
    const groupsToShow =
      category === 'all'
        ? kanjiGroups
        : kanjiGroups.filter((g) => g.id === category);

    return groupsToShow
      .map((group) => ({
        ...group,
        filteredItems: group.items.filter((item) => {
          if (!q) return true;
          return (
            item.word.includes(q) ||
            item.reading.toLowerCase().includes(q) ||
            item.k.includes(q) ||
            item.on.toLowerCase().includes(q) ||
            item.kun.toLowerCase().includes(q) ||
            item.arti.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((g) => g.filteredItems.length > 0);
  }, [category, kanjiGroups, search]);

  const masteredCount = useMemo(
    () => allKanjiList.filter((item) => kanjiMastered.has(item.k)).length,
    [allKanjiList, kanjiMastered]
  );
  const masteredPct = allKanjiList.length
    ? Math.round((masteredCount / allKanjiList.length) * 100)
    : 0;

  const safeCardIdx =
    filteredList.length > 0 ? cardIdx % filteredList.length : 0;
  const currentCard = filteredList[safeCardIdx] ?? allKanjiList[0];
  const isCurrentCardMastered = kanjiMastered.has(currentCard.k);
  const currentCardRecall = kanjiRecall[currentCard.k];
  const isCurrentWritingMastered = currentWritingKanji
    ? kanjiMastered.has(currentWritingKanji.k)
    : false;
  const currentWritingRecall = currentWritingKanji
    ? kanjiRecall[currentWritingKanji.k]
    : undefined;

  const categoryPills = useMemo(
    () => [
      { id: 'all', label: `Semua (${allKanjiList.length})` },
      ...kanjiGroups.map((g) => ({
        id: g.id,
        label: `${g.shortTitle} (${g.items.length})`,
      })),
    ],
    [allKanjiList.length, kanjiGroups]
  );

  return (
    <section className="space-y-6">
      {/* Header, Progress & Controls Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-sakura-50 text-sakura-700 text-xs font-bold">
                {allKanjiList.length} Kanji • {kanjiGroups.length} Kelompok
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Daftar &amp; Latihan Kanji JLPT {levelLabel}
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Pelajari kata utuh berkanji, cara baca, Onyomi, Kunyomi, arti, dan
              tandai yang sudah kamu kuasai.
            </p>
          </div>

          {/* Progress Pill */}
          <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl px-4 py-3 flex items-center gap-3 self-start md:self-center">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-sm shadow-2xs">
              ✓
            </div>
            <div>
              <div className="text-xs font-semibold text-emerald-800">
                Progres Hafalan Kanji
              </div>
              <div className="text-sm sm:text-base font-bold text-emerald-900">
                {masteredCount} / {allKanjiList.length} Kanji Hafal (
                {masteredPct}%)
              </div>
            </div>
          </div>
        </div>

        {/* View Mode Switcher & Search Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex md:inline-flex flex-nowrap md:flex-wrap overflow-x-auto no-scrollbar bg-slate-100 p-1 rounded-xl gap-1">
            {(
              [
                ['group', '🗂️ Tampilan Kelompok'],
                ['flashcard', '🎴 Flashcard 3D'],
                ['quiz', '⚡ Kuis Kanji Kilat'],
                ['write', '✍️ Latihan Menulis'],
              ] as const
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => handleViewModeChange(mode)}
                className={`whitespace-nowrap shrink-0 px-3 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  viewMode === mode
                    ? 'bg-white text-sakura-600 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {viewMode === 'group' && (
            <div className="relative w-full md:w-64 xl:w-72">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari kata, kanji, bacaan, arti..."
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sakura-500/30 focus:border-sakura-500"
              />
              <span className="absolute left-3 top-2.5 text-slate-400 text-sm">
                🔍
              </span>
            </div>
          )}
        </div>

        {/* 7 Category Filter Pills (Scrollable strip on HP, wrapped on Tablet/Laptop) */}
        <div className="flex flex-nowrap md:flex-wrap overflow-x-auto no-scrollbar gap-2 pb-0.5 md:pb-0">
          {categoryPills.map((p) => {
            const active = category === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleCategoryChange(p.id)}
                className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  active
                    ? 'bg-indigojp-700 text-white border-indigojp-700 shadow-2xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-indigojp-50 hover:text-indigojp-700'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* VIEW 1: GROUPED KANJI DIRECTORY */}
      {viewMode === 'group' && (
        <div className="space-y-6">
          {filteredGroups.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
              Tidak ada Kanji yang cocok dengan pencarian &ldquo;
              <strong>{search}</strong>&rdquo;.
            </div>
          ) : (
            filteredGroups.map((group) => {
              const masteredInGroup = group.items.filter((it) =>
                kanjiMastered.has(it.k)
              ).length;
              return (
                <div
                  key={group.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      {group.title}
                    </h3>
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        masteredInGroup === group.items.length
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {masteredInGroup} / {group.items.length} Hafal
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3">
                    {group.filteredItems.map((item) => {
                      const mastered = kanjiMastered.has(item.k);
                      const wordLen = item.word.length;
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
                          key={item.k}
                          className={`rounded-2xl border p-4 transition-all flex items-start gap-3.5 ${
                            mastered
                              ? 'bg-emerald-50/40 border-emerald-200'
                              : 'bg-slate-50/50 border-slate-200/80 hover:border-indigojp-200'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              speakKanji({
                                ...item,
                                groupId: group.id,
                                groupTitle: group.title,
                              })
                            }
                            title="Dengar pelafalan"
                            className={`min-w-16 h-14 px-2.5 shrink-0 rounded-xl bg-white border border-slate-200 hover:border-sakura-300 flex items-center justify-center font-jp ${wordSizeClass} font-bold text-slate-900 shadow-2xs transition-colors cursor-pointer whitespace-nowrap`}
                          >
                            {item.word}
                          </button>
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex items-start justify-between gap-2">
                              <div className="font-bold text-sm text-slate-900 leading-snug">
                                {item.arti}
                              </div>
                              <div className="flex items-center gap-1 shrink-0">
                                {onAddToRecall && (
                                  <button
                                    type="button"
                                    onClick={() => onAddToRecall(item.k)}
                                    title={
                                      kanjiRecall[item.k]
                                        ? `Di Recall Day ${kanjiRecall[item.k].day} — klik jika lupa lagi (reset Day 1)`
                                        : 'Masukkan ke Recall (Day 1)'
                                    }
                                    className={`px-2 py-0.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                                      kanjiRecall[item.k]
                                        ? 'bg-sakura-600 text-white border-sakura-600'
                                        : 'bg-white text-sakura-600 border-sakura-200 hover:bg-sakura-50'
                                    }`}
                                  >
                                    {kanjiRecall[item.k]
                                      ? `🔁 D${kanjiRecall[item.k].day}`
                                      : '🔁 Lupa'}
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => onToggleMastered(item.k)}
                                  className={`px-2 py-0.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                                    mastered
                                      ? 'bg-emerald-600 text-white border-emerald-600'
                                      : 'bg-white text-slate-500 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700'
                                  }`}
                                >
                                  {mastered ? '✓ Hafal' : '☆ Hafal'}
                                </button>
                              </div>
                            </div>
                            <div className="text-xs text-slate-700 flex items-center gap-1.5">
                              <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 font-bold text-[10px]">
                                BACA
                              </span>
                              <span className="font-jp font-semibold truncate">
                                {item.reading}
                              </span>
                            </div>
                            <div className="text-xs text-slate-600 flex items-center gap-1.5">
                              <span className="px-1.5 py-0.5 rounded bg-indigojp-100 text-indigojp-700 font-bold text-[10px]">
                                ON
                              </span>
                              <span className="font-jp font-medium truncate">
                                {item.on}
                              </span>
                            </div>
                            <div className="text-xs text-slate-600 flex items-center gap-1.5">
                              <span className="px-1.5 py-0.5 rounded bg-sakura-100 text-sakura-700 font-bold text-[10px]">
                                KUN
                              </span>
                              <span className="font-jp font-medium truncate">
                                {item.kun}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* VIEW 2: 3D KANJI FLASHCARD */}
      {viewMode === 'flashcard' && (
        <div className="max-w-xl mx-auto space-y-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 px-1">
            <span>
              Kartu {safeCardIdx + 1} dari {filteredList.length}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-indigojp-50 text-indigojp-700">
              {currentCard.groupTitle}
            </span>
          </div>

          <div
            className="perspective-1000 w-full h-80 sm:h-88 cursor-pointer select-none"
            onClick={() => setCardFlipped((f) => !f)}
          >
            <div
              className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
                cardFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front Face */}
              <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border-2 border-slate-200 shadow-md p-6 flex flex-col items-center justify-center text-center">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                  {currentCard.groupTitle}
                </span>
                <h3
                  className={`font-jp font-bold text-slate-900 mb-6 ${
                    currentCard.word.length <= 1
                      ? 'text-7xl sm:text-8xl'
                      : currentCard.word.length === 2
                        ? 'text-6xl sm:text-7xl'
                        : currentCard.word.length === 3
                          ? 'text-5xl sm:text-6xl'
                          : 'text-4xl sm:text-5xl'
                  }`}
                >
                  {currentCard.word}
                </h3>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakKanji(currentCard);
                  }}
                  className="px-4 py-2 rounded-full bg-indigojp-50 hover:bg-indigojp-100 text-indigojp-700 text-sm font-semibold transition-colors flex items-center gap-2 cursor-pointer"
                >
                  🔊 Dengar Pelafalan
                </button>
                <span className="absolute bottom-4 text-xs text-slate-400">
                  Ketuk kartu untuk melihat bacaan &amp; arti ↻
                </span>
              </div>

              {/* Back Face */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 bg-indigojp-900 text-white rounded-3xl border-2 border-indigojp-800 shadow-md p-6 flex flex-col items-center justify-center text-center">
                <div className="font-jp text-3xl font-bold text-sakura-300 mb-0.5">
                  {currentCard.word}
                </div>
                <div className="font-jp text-base sm:text-lg font-semibold text-indigojp-200 mb-1.5">
                  {currentCard.reading}
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                  {currentCard.arti}
                </h3>

                <div className="w-full grid grid-cols-2 gap-3 text-left">
                  <div className="bg-white/10 rounded-2xl p-3">
                    <span className="block text-[11px] uppercase tracking-wider text-indigojp-200 font-semibold mb-1">
                      Onyomi ({currentCard.k})
                    </span>
                    <p className="font-jp text-sm sm:text-base font-bold text-white">
                      {currentCard.on}
                    </p>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-3">
                    <span className="block text-[11px] uppercase tracking-wider text-indigojp-200 font-semibold mb-1">
                      Kunyomi ({currentCard.k})
                    </span>
                    <p className="font-jp text-sm sm:text-base font-bold text-sakura-200">
                      {currentCard.kun}
                    </p>
                  </div>
                </div>
                <span className="absolute bottom-4 text-xs text-indigojp-300">
                  Ketuk untuk kembali ke depan ↻
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setCardIdx(
                  (i) => (i - 1 + filteredList.length) % filteredList.length
                );
                setCardFlipped(false);
              }}
              className="py-3 px-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm transition-colors shadow-2xs cursor-pointer"
            >
              ← Sebelumnya
            </button>
            <button
              type="button"
              onClick={() => {
                if (filteredList.length <= 1) return;
                let nextIdx = safeCardIdx;
                while (nextIdx === safeCardIdx) {
                  nextIdx = Math.floor(Math.random() * filteredList.length);
                }
                setCardIdx(nextIdx);
                setCardFlipped(false);
              }}
              className="py-3 px-3 rounded-xl bg-white border border-slate-200 hover:bg-indigojp-50 text-indigojp-700 font-semibold text-xs sm:text-sm transition-colors shadow-2xs cursor-pointer"
            >
              🔀 Acak Kartu
            </button>
            <button
              type="button"
              onClick={() => onToggleMastered(currentCard.k)}
              className={`py-3 px-3 rounded-xl border font-semibold text-xs sm:text-sm transition-colors shadow-2xs cursor-pointer ${
                isCurrentCardMastered
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700'
              }`}
            >
              {isCurrentCardMastered ? '✓ Sudah Hafal' : '☆ Tandai Hafal'}
            </button>
            <button
              type="button"
              onClick={() => {
                setCardIdx((i) => (i + 1) % filteredList.length);
                setCardFlipped(false);
              }}
              className="py-3 px-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm transition-colors shadow-2xs cursor-pointer"
            >
              Berikutnya →
            </button>
          </div>

          {onAddToRecall && (
            <button
              type="button"
              onClick={() => onAddToRecall(currentCard.k)}
              className={`w-full py-2.5 px-4 rounded-xl border font-semibold text-xs sm:text-sm transition-colors shadow-2xs cursor-pointer ${
                currentCardRecall
                  ? 'bg-sakura-600 hover:bg-sakura-700 text-white border-sakura-600'
                  : 'bg-sakura-50 hover:bg-sakura-100 text-sakura-700 border-sakura-200'
              }`}
            >
              {currentCardRecall
                ? `🔁 Sudah di Recall (Day ${currentCardRecall.day}/7) — Klik jika lupa lagi (Reset Day 1)`
                : '🔁 Lupa Kanji Ini — Masukkan ke Recall (Day 1)'}
            </button>
          )}
        </div>
      )}

      {/* VIEW 3: QUICK KANJI QUIZ */}
      {viewMode === 'quiz' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm max-w-xl mx-auto text-center">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-6">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    setQuizType('meaning');
                    clearQuizTimer();
                    setQuizQuestion(buildKanjiQuestion(practiceList, allKanjiList));
                  }}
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
                  onClick={() => {
                    setQuizType('reading');
                    clearQuizTimer();
                    setQuizQuestion(buildKanjiQuestion(practiceList, allKanjiList));
                  }}
                  className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                    quizType === 'reading'
                      ? 'bg-white text-sakura-600 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Tebak Bacaan
                </button>
              </div>
              <button
                type="button"
                onClick={handleToggleExcludeMastered}
                title="Jangan munculkan kanji yang sudah ditandai hafal"
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  excludeMastered
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                    : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span>{excludeMastered ? '✓' : '☆'}</span>
                <span>Lewati Hafal: {excludeMastered ? 'ON' : 'OFF'}</span>
              </button>
            </div>
            <span className="font-bold text-slate-700 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
              Skor: <span className="text-indigojp-700">{quizScore}</span> /{' '}
              <span>{quizTotal}</span>
            </span>
          </div>

          {!quizQuestion ? (
            <div className="py-6 space-y-4">
              <div className="text-5xl">🎉</div>
              <div className="space-y-1.5">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Semua Kanji Sudah Hafal!
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Seluruh {filteredList.length} kanji pada kelompok ini sudah
                  ditandai hafal. Pilih kelompok lain atau matikan opsi
                  &ldquo;Lewati Hafal&rdquo; jika ingin tetap berlatih.
                </p>
              </div>
              <button
                type="button"
                onClick={handleToggleExcludeMastered}
                className="px-5 py-2.5 rounded-xl bg-indigojp-700 hover:bg-indigojp-800 text-white font-semibold text-sm transition-colors shadow-sm cursor-pointer"
              >
                Tampilkan Semua Kanji
              </button>
            </div>
          ) : (
            <>

          <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigojp-50 text-indigojp-700 text-xs font-semibold mb-2">
            {quizQuestion.target.groupTitle}
          </span>
          <p className="text-sm text-slate-500 mb-3">
            {quizType === 'meaning'
              ? 'Apa arti dari Kanji / Kata berikut?'
              : 'Bagaimana cara baca dari Kanji / Kata berikut?'}
          </p>

          <div className="inline-flex flex-col items-center justify-center min-w-44 px-6 h-36 rounded-3xl bg-slate-50 border-2 border-slate-200 mb-6">
            <span
              className={`font-jp font-bold text-slate-900 ${
                quizQuestion.target.word.length <= 2
                  ? 'text-5xl sm:text-6xl'
                  : quizQuestion.target.word.length === 3
                    ? 'text-4xl sm:text-5xl'
                    : 'text-3xl sm:text-4xl'
              }`}
            >
              {quizQuestion.target.word}
            </span>
            <button
              type="button"
              onClick={() => speakKanji(quizQuestion.target)}
              className="mt-2 text-xs text-indigojp-600 hover:text-sakura-600 font-semibold cursor-pointer"
            >
              🔊 Dengar
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            {quizQuestion.options.map((opt) => {
              const label =
                quizType === 'meaning' ? opt.arti : getKanjiReadingLabel(opt);
              const isSelected = quizQuestion.selectedK === opt.k;
              let btnClass = `py-3.5 px-4 rounded-xl border-2 border-slate-200 bg-white hover:bg-indigojp-50 hover:border-indigojp-300 font-semibold text-sm sm:text-base text-slate-800 transition-all cursor-pointer ${
                quizType === 'reading' ? 'font-jp' : ''
              }`;
              if (isSelected && quizQuestion.isCorrect) {
                btnClass = `py-3.5 px-4 rounded-xl border-2 border-emerald-500 bg-emerald-50 font-semibold text-sm sm:text-base text-emerald-800 ${
                  quizType === 'reading' ? 'font-jp' : ''
                }`;
              } else if (isSelected && quizQuestion.isCorrect === false) {
                btnClass = `py-3.5 px-4 rounded-xl border-2 border-sakura-500 bg-sakura-50 font-semibold text-sm sm:text-base text-sakura-700 ${
                  quizType === 'reading' ? 'font-jp' : ''
                }`;
              }
              return (
                <button
                  key={opt.k}
                  type="button"
                  disabled={quizQuestion.selectedK !== null}
                  onClick={() => handleAnswerKanjiQuiz(opt.k)}
                  className={btnClass}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div
            className={`min-h-6 text-sm font-semibold ${
              quizQuestion.isCorrect === true
                ? 'text-emerald-600'
                : quizQuestion.isCorrect === false
                  ? 'text-sakura-600'
                  : ''
            }`}
          >
            {quizQuestion.isCorrect === true &&
              `✓ Benar! ${quizQuestion.target.word} = ${quizQuestion.target.arti} (${getKanjiReadingLabel(quizQuestion.target)})`}
            {quizQuestion.isCorrect === false &&
              `✗ Jawaban benar: ${quizQuestion.target.word} = ${quizQuestion.target.arti} (${getKanjiReadingLabel(quizQuestion.target)})${onAddToRecall ? ' • 🔁 Masuk Recall Day 1' : ''}`}
          </div>
            </>
          )}
        </div>
      )}

      {/* VIEW 4: KANJI WRITING PRACTICE */}
      {viewMode === 'write' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-sm max-w-2xl mx-auto space-y-5">
          {/* Group & Order Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="flex-1">
              <label
                htmlFor="kw-group-select"
                className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1"
              >
                Pilih Kelompok Latihan
              </label>
              <select
                id="kw-group-select"
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full sm:w-auto min-w-[230px] px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sakura-500/30 focus:border-sakura-500"
              >
                <option value="all">
                  Semua Kelompok ({allKanjiList.length} Kanji)
                </option>
                {kanjiGroups.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.title} ({g.items.length})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start sm:self-end">
              <button
                type="button"
                onClick={handleToggleExcludeMastered}
                title="Jangan munculkan kanji yang sudah ditandai hafal"
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  excludeMastered
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                    : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span>{excludeMastered ? '✓' : '☆'}</span>
                <span>Lewati Hafal: {excludeMastered ? 'ON' : 'OFF'}</span>
              </button>
              <div className="inline-flex bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    setWriteOrder('random');
                    rebuildWritePool(practiceList, 'random');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    writeOrder === 'random'
                      ? 'bg-white text-sakura-600 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  🔀 Random
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setWriteOrder('sequential');
                    rebuildWritePool(practiceList, 'sequential');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    writeOrder === 'sequential'
                      ? 'bg-white text-sakura-600 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  📋 Berurutan
                </button>
              </div>
              <span className="text-xs font-bold text-slate-600 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
                {writePool.length > 0 ? writePos + 1 : 0} / {writePool.length}
              </span>
            </div>
          </div>

          {!currentWritingKanji ? (
            <div className="py-8 text-center space-y-4">
              <div className="text-5xl">🎉</div>
              <div className="space-y-1.5">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Semua Kanji Sudah Hafal!
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Seluruh {filteredList.length} kanji pada kelompok ini sudah
                  ditandai hafal. Pilih kelompok lain atau matikan opsi
                  &ldquo;Lewati Hafal&rdquo; untuk tetap berlatih menulis.
                </p>
              </div>
              <button
                type="button"
                onClick={handleToggleExcludeMastered}
                className="px-5 py-2.5 rounded-xl bg-indigojp-700 hover:bg-indigojp-800 text-white font-semibold text-sm transition-colors shadow-sm cursor-pointer"
              >
                Tampilkan Semua Kanji
              </button>
            </div>
          ) : (
            <>
          {/* Prompt Clue Card */}
          <div className="rounded-2xl bg-indigojp-50/60 border border-indigojp-100 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-white text-indigojp-700 border border-indigojp-100 text-xs font-semibold">
                  {currentWritingKanji.groupTitle}
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  Tuliskan kanji untuk arti &amp; bacaan berikut:
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {currentWritingKanji.arti}
              </h3>
              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs sm:text-sm">
                <div className="flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 font-bold text-[10px]">
                    BACA
                  </span>
                  <span className="font-jp font-bold text-slate-900">
                    {currentWritingKanji.reading}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-sakura-100 text-sakura-700 font-bold text-[10px]">
                    KUN
                  </span>
                  <span className="font-jp font-bold text-slate-700">
                    {currentWritingKanji.kun}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-indigojp-100 text-indigojp-700 font-bold text-[10px]">
                    ON
                  </span>
                  <span className="font-jp font-bold text-slate-700">
                    {currentWritingKanji.on}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => speakKanji(currentWritingKanji)}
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
                  revealed
                    ? currentWritingKanji.word.length <= 2
                      ? 'text-3xl sm:text-4xl text-sakura-600'
                      : 'text-2xl sm:text-3xl text-sakura-600'
                    : 'text-4xl text-slate-300'
                }`}
              >
                {revealed ? currentWritingKanji.word : '？'}
              </div>
              {revealed && (
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onToggleMastered(currentWritingKanji.k)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                      isCurrentWritingMastered
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700'
                    }`}
                  >
                    {isCurrentWritingMastered ? '✓ Hafal' : '☆ Hafal'}
                  </button>
                  {onAddToRecall && (
                    <button
                      type="button"
                      onClick={() => onAddToRecall(currentWritingKanji.k)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                        currentWritingRecall
                          ? 'bg-sakura-600 text-white border-sakura-600'
                          : 'bg-sakura-50 text-sakura-700 border-sakura-200 hover:bg-sakura-100'
                      }`}
                    >
                      {currentWritingRecall
                        ? `🔁 D${currentWritingRecall.day}`
                        : '🔁 Lupa'}
                    </button>
                  )}
                </div>
              )}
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
                  {strokes.length}
                </span>
              </div>
              {showShadow && (
                <div className="absolute top-2.5 right-3 pointer-events-none text-[11px] font-semibold text-sakura-700 bg-sakura-50/95 px-2 py-0.5 rounded-md border border-sakura-200">
                  Bayangan Aktif
                </div>
              )}
            </div>

            <p className="text-center text-xs sm:text-sm font-medium text-slate-500 min-h-5">
              {revealed ? (
                <>
                  Bayangan{' '}
                  <strong className="font-jp text-sakura-600 text-base">
                    {currentWritingKanji.word}
                  </strong>{' '}
                  ditampilkan! Cocokkan bentuk &amp; proporsi goresanmu.
                </>
              ) : (
                <>
                  Goreskan kata/kanji di atas kotak panduan, lalu klik{' '}
                  <strong>Cek Jawaban</strong> untuk memunculkan bayangannya.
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
              {!revealed ? (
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
                  onClick={() => setShowShadow((s) => !s)}
                  className="px-4 py-2.5 rounded-xl bg-indigojp-50 hover:bg-indigojp-100 text-indigojp-700 border border-indigojp-200 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  {showShadow
                    ? '🙈 Sembunyikan Bayangan'
                    : '👁️ Tampilkan Bayangan'}
                </button>
              )}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => navigateWrite('prev')}
              className="py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              ← Sebelumnya
            </button>
            <button
              type="button"
              onClick={() => navigateWrite('random')}
              className="py-2.5 px-3 rounded-xl bg-indigojp-50 hover:bg-indigojp-100 border border-indigojp-200 text-indigojp-700 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              🔀 Kanji Acak
            </button>
            <button
              type="button"
              onClick={() => navigateWrite('next')}
              className="py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              Berikutnya →
            </button>
          </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}
