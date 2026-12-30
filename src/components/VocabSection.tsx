'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ALL_VOCAB_LIST,
  VOCAB_RAW_GROUPS,
  type VocabEntry,
  type VocabMainGroup,
} from '@/data/vocab';
import {
  getVocabShadowTarget,
  getVocabSpeechText,
  shuffleArray,
} from '@/lib/utils';

type VocabViewMode = 'list' | 'flashcard' | 'quiz' | 'write';
type VocabQuizType = 'jp-to-id' | 'id-to-jp';
type WriteOrder = 'random' | 'sequential';

interface NormPoint {
  x: number;
  y: number;
}

interface VocabQuizStep {
  target: VocabEntry;
  options: VocabEntry[];
  selectedId: string | null;
  isCorrect: boolean | null;
}

interface VocabSectionProps {
  vocabMastered: Set<string>;
  onToggleMastered: (id: string) => void;
  speakJP: (text: string) => void;
  levelLabel?: string;
  vocabGroups?: VocabMainGroup[];
  allVocabList?: VocabEntry[];
}

function buildVocabOptions(
  target: VocabEntry,
  queue: VocabEntry[],
  fallbackPool: VocabEntry[] = ALL_VOCAB_LIST
): VocabEntry[] {
  const source = (queue.length >= 4 ? queue : fallbackPool).filter(
    (x) => x.id !== target.id
  );
  return shuffleArray([target, ...shuffleArray(source).slice(0, 3)]);
}

export default function VocabSection({
  vocabMastered,
  onToggleMastered,
  speakJP,
  levelLabel = 'N5',
  vocabGroups = VOCAB_RAW_GROUPS,
  allVocabList = ALL_VOCAB_LIST,
}: VocabSectionProps) {
  const [viewMode, setViewMode] = useState<VocabViewMode>('list');
  const [mainCat, setMainCat] = useState<string>('all');
  const [subCat, setSubCat] = useState<string>('all');
  const [search, setSearch] = useState<string>('');

  // Flashcard state
  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  // Quiz state (unique shuffled queue per category)
  const [excludeMastered, setExcludeMastered] = useState(false);
  const [quizType, setQuizType] = useState<VocabQuizType>('jp-to-id');
  const [showFurigana, setShowFurigana] = useState(true);
  const [quizQueue, setQuizQueue] = useState<VocabEntry[]>([]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizMissed, setQuizMissed] = useState<VocabEntry[]>([]);
  const [quizStep, setQuizStep] = useState<VocabQuizStep | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);
  const quizTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Writing practice state
  const [writeOrder, setWriteOrder] = useState<WriteOrder>('random');
  const [writeShowHint, setWriteShowHint] = useState(true);
  const [writePool, setWritePool] = useState<VocabEntry[]>(allVocabList);
  const [writePos, setWritePos] = useState(0);
  const [strokes, setStrokes] = useState<NormPoint[][]>([]);
  const [revealed, setRevealed] = useState(false);
  const [showShadow, setShowShadow] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const strokesRef = useRef<NormPoint[][]>([]);
  const currentStrokeRef = useRef<NormPoint[] | null>(null);
  const isDrawingRef = useRef(false);

  const clearQuizTimer = useCallback(() => {
    if (quizTimerRef.current) {
      clearTimeout(quizTimerRef.current);
      quizTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearQuizTimer();
  }, [clearQuizTimer]);

  const filterVocab = useCallback(
    (mCat: string, sCat: string) => {
      return allVocabList.filter((v) => {
        if (mCat !== 'all' && v.mainId !== mCat) return false;
        if (sCat !== 'all' && v.subId !== sCat) return false;
        return true;
      });
    },
    [allVocabList]
  );

  const filteredList = useMemo(
    () => filterVocab(mainCat, subCat),
    [filterVocab, mainCat, subCat]
  );

  const getPracticePool = useCallback(
    (list: VocabEntry[], hideMastered: boolean) => {
      if (!hideMastered) return list;
      return list.filter((v) => !vocabMastered.has(v.id));
    },
    [vocabMastered]
  );

  const practiceList = useMemo(
    () => getPracticePool(filteredList, excludeMastered),
    [getPracticePool, filteredList, excludeMastered]
  );

  const activeCategoryLabel = useMemo(() => {
    if (subCat !== 'all') {
      for (const g of vocabGroups) {
        const sub = g.subcategories.find((s) => s.subId === subCat);
        if (sub) return `${g.mainShort} • ${sub.subTitle}`;
      }
    }
    if (mainCat !== 'all') {
      const g = vocabGroups.find((x) => x.mainId === mainCat);
      if (g) return g.mainTitle;
    }
    return `Semua Kosakata (${allVocabList.length})`;
  }, [allVocabList.length, mainCat, subCat, vocabGroups]);

  const speakVocab = useCallback(
    (v: VocabEntry) => {
      speakJP(getVocabSpeechText(v));
    },
    [speakJP]
  );

  const startQuizSession = useCallback(
    (pool: VocabEntry[]) => {
      clearQuizTimer();
      const shuffled = shuffleArray(pool);
      setQuizQueue(shuffled);
      setQuizIdx(0);
      setQuizScore(0);
      setQuizMissed([]);
      setQuizFinished(false);
      if (shuffled.length > 0) {
        setQuizStep({
          target: shuffled[0],
          options: buildVocabOptions(shuffled[0], shuffled, allVocabList),
          selectedId: null,
          isCorrect: null,
        });
      } else {
        setQuizStep(null);
      }
    },
    [allVocabList, clearQuizTimer]
  );

  const resetWritingItemState = useCallback(() => {
    strokesRef.current = [];
    currentStrokeRef.current = null;
    isDrawingRef.current = false;
    setStrokes([]);
    setRevealed(false);
    setShowShadow(false);
  }, []);

  const rebuildWritePool = useCallback(
    (list: VocabEntry[], order: WriteOrder) => {
      const nextPool = order === 'random' ? shuffleArray(list) : [...list];
      setWritePool(nextPool);
      setWritePos(0);
      resetWritingItemState();
    },
    [resetWritingItemState]
  );

  const applyCategoryChange = (nextMain: string, nextSub: string) => {
    setMainCat(nextMain);
    setSubCat(nextSub);
    setCardIdx(0);
    setCardFlipped(false);
    const nextList = filterVocab(nextMain, nextSub);
    const nextPracticePool = getPracticePool(nextList, excludeMastered);
    if (viewMode === 'quiz') {
      startQuizSession(nextPracticePool);
    }
    if (viewMode === 'write') {
      rebuildWritePool(nextPracticePool, writeOrder);
    }
  };

  const handleViewModeChange = (mode: VocabViewMode) => {
    setViewMode(mode);
    if (mode === 'quiz') {
      startQuizSession(practiceList);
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
      startQuizSession(nextPool);
    }
    if (viewMode === 'write') {
      rebuildWritePool(nextPool, writeOrder);
    }
  };

  const navigateWrite = (direction: 'prev' | 'next' | 'random') => {
    if (writePool.length === 0) return;
    const currentItem = writePool[writePos];
    if (excludeMastered && currentItem && vocabMastered.has(currentItem.id)) {
      const remaining = writePool.filter((v) => !vocabMastered.has(v.id));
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

  const handleAnswerVocabQuiz = (selectedId: string) => {
    if (!quizStep || quizStep.selectedId !== null) return;
    const target = quizStep.target;
    const correct = selectedId === target.id;

    if (correct) {
      setQuizScore((s) => s + 1);
    } else {
      setQuizMissed((prev) => [...prev, target]);
    }

    setQuizStep({
      ...quizStep,
      selectedId,
      isCorrect: correct,
    });
    speakVocab(target);

    const nextIdx = quizIdx + 1;
    clearQuizTimer();
    quizTimerRef.current = setTimeout(() => {
      setQuizIdx(nextIdx);
      if (nextIdx >= quizQueue.length) {
        setQuizFinished(true);
      } else {
        const nextTarget = quizQueue[nextIdx];
        setQuizStep({
          target: nextTarget,
          options: buildVocabOptions(nextTarget, quizQueue, allVocabList),
          selectedId: null,
          isCorrect: null,
        });
      }
    }, 1150);
  };

  // Writing Canvas
  const currentWritingVocab = writePool[writePos] ?? null;

  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || canvas.width === 0 || canvas.height === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const dpr = window.devicePixelRatio || 1;

    ctx.clearRect(0, 0, w, h);

    // 4-column + horizontal guide lines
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

    // Auto-sized reference shadow
    if (showShadow && currentWritingVocab) {
      const shadowText = getVocabShadowTarget(currentWritingVocab);
      if (shadowText) {
        ctx.save();
        ctx.fillStyle = 'rgba(225, 29, 72, 0.24)';
        let fontSize = Math.round(h * 0.56);
        ctx.font = `700 ${fontSize}px "Noto Sans JP", sans-serif`;
        const maxWidth = w * 0.88;
        const measured = ctx.measureText(shadowText).width;
        if (measured > maxWidth && measured > 0) {
          fontSize = Math.max(20, Math.floor(fontSize * (maxWidth / measured)));
          ctx.font = `700 ${fontSize}px "Noto Sans JP", sans-serif`;
        }
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(shadowText, w / 2, h / 2 + h * 0.03);
        ctx.restore();
      }
    }

    // User strokes
    const allStrokes = currentStrokeRef.current
      ? [...strokesRef.current, currentStrokeRef.current]
      : strokesRef.current;

    ctx.save();
    ctx.strokeStyle = '#0f172a';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(4, h * 0.028);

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
  }, [currentWritingVocab, showShadow]);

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
  }, [viewMode, strokes, showShadow, currentWritingVocab, redrawCanvas]);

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

  const handleWriteSelectChange = (val: string) => {
    if (val === 'all') {
      applyCategoryChange('all', 'all');
    } else if (val.startsWith('main:')) {
      applyCategoryChange(val.slice(5), 'all');
    } else if (val.startsWith('sub:')) {
      const targetSub = val.slice(4);
      const parentGroup = vocabGroups.find((g) =>
        g.subcategories.some((s) => s.subId === targetSub)
      );
      applyCategoryChange(parentGroup ? parentGroup.mainId : 'all', targetSub);
    }
  };

  const writeSelectValue =
    subCat !== 'all'
      ? `sub:${subCat}`
      : mainCat !== 'all'
        ? `main:${mainCat}`
        : 'all';

  // Grouped dictionary list
  const groupedVocabList = useMemo(() => {
    const q = search.trim().toLowerCase();
    const matched = filteredList.filter((v) => {
      if (!q) return true;
      return (
        v.w.toLowerCase().includes(q) ||
        v.r.toLowerCase().includes(q) ||
        v.m.toLowerCase().includes(q)
      );
    });

    const bySub = new Map<
      string,
      { subId: string; mainShort: string; subTitle: string; items: VocabEntry[] }
    >();
    matched.forEach((v) => {
      const existing = bySub.get(v.subId);
      if (existing) {
        existing.items.push(v);
      } else {
        bySub.set(v.subId, {
          subId: v.subId,
          mainShort: v.mainShort,
          subTitle: v.subTitle,
          items: [v],
        });
      }
    });
    return Array.from(bySub.values());
  }, [filteredList, search]);

  const mainPills = useMemo(
    () => [
      { id: 'all', label: `Semua (${allVocabList.length})` },
      ...vocabGroups.map((g) => {
        const total = g.subcategories.reduce((s, x) => s + x.items.length, 0);
        return { id: g.mainId, label: `${g.mainShort} (${total})` };
      }),
    ],
    [allVocabList.length, vocabGroups]
  );

  const subPills = useMemo(() => {
    const activeMainGroups =
      mainCat === 'all'
        ? vocabGroups
        : vocabGroups.filter((g) => g.mainId === mainCat);
    return [
      { id: 'all', label: 'Semua Sub-kategori' },
      ...activeMainGroups.flatMap((g) =>
        g.subcategories.map((sub) => ({
          id: sub.subId,
          label: `${sub.subTitle} (${sub.items.length})`,
        }))
      ),
    ];
  }, [mainCat, vocabGroups]);

  const masteredCount = useMemo(
    () => allVocabList.filter((item) => vocabMastered.has(item.id)).length,
    [allVocabList, vocabMastered]
  );
  const masteredPct = allVocabList.length
    ? Math.round((masteredCount / allVocabList.length) * 100)
    : 0;

  const safeCardIdx =
    filteredList.length > 0 ? cardIdx % filteredList.length : 0;
  const currentCard = filteredList[safeCardIdx] ?? allVocabList[0];
  const isCurrentCardMastered = vocabMastered.has(currentCard.id);
  const isCurrentWritingMastered = currentWritingVocab
    ? vocabMastered.has(currentWritingVocab.id)
    : false;

  const quizTotal = quizQueue.length;
  const quizPct = quizTotal ? Math.round((quizScore / quizTotal) * 100) : 0;
  const hasWritingReading = Boolean(
    currentWritingVocab?.r && currentWritingVocab.r.trim()
  );

  return (
    <section className="space-y-6">
      {/* Header, Progress & Controls Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-indigojp-50 text-indigojp-700 text-xs font-bold">
                {allVocabList.length} Kosakata • Kata Kerja, Sifat &amp; Benda
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Kamus &amp; Latihan Kosakata JLPT {levelLabel}
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Pelajari kosakata inti {levelLabel} lengkap dengan bacaan hiragana,
              pelafalan audio, flashcard, dan kuis.
            </p>
          </div>

          <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl px-4 py-3 flex items-center gap-3 self-start md:self-center">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-sm shadow-2xs">
              ✓
            </div>
            <div>
              <div className="text-xs font-semibold text-emerald-800">
                Progres Hafalan Kosakata
              </div>
              <div className="text-sm sm:text-base font-bold text-emerald-900">
                {masteredCount} / {allVocabList.length} Kata Hafal (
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
                ['list', '📚 Daftar Kamus'],
                ['flashcard', '🎴 Flashcard 3D'],
                ['quiz', '⚡ Kuis Kosakata'],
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

          {viewMode === 'list' && (
            <div className="relative w-full md:w-64 xl:w-72">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari kata Jepang, hiragana, arti..."
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sakura-500/30 focus:border-sakura-500"
              />
              <span className="absolute left-3 top-2.5 text-slate-400 text-sm">
                🔍
              </span>
            </div>
          )}
        </div>

        {/* Main Category Tabs (Scrollable on HP, wrapped on Tablet/Laptop) */}
        <div className="flex flex-nowrap md:flex-wrap overflow-x-auto no-scrollbar gap-2 pb-0.5 md:pb-0">
          {mainPills.map((p) => {
            const active = mainCat === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => applyCategoryChange(p.id, 'all')}
                className={`whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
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

        {/* Subcategory Filter Pills (Scrollable strip on HP, wrapped on Tablet/Laptop) */}
        <div className="flex flex-nowrap md:flex-wrap overflow-x-auto no-scrollbar gap-1.5 pt-2 border-t border-slate-100 pb-0.5 md:pb-0">
          {subPills.map((p) => {
            const active = subCat === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => applyCategoryChange(mainCat, p.id)}
                className={`whitespace-nowrap shrink-0 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-semibold border transition-all cursor-pointer ${
                  active
                    ? 'bg-sakura-600 text-white border-sakura-600'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-sakura-50 hover:text-sakura-700 hover:border-sakura-200'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* VIEW 1: GROUPED DICTIONARY LIST */}
      {viewMode === 'list' && (
        <div className="space-y-6">
          {groupedVocabList.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
              Tidak ada kosakata yang cocok dengan pencarian &ldquo;
              <strong>{search}</strong>&rdquo;.
            </div>
          ) : (
            groupedVocabList.map((group) => {
              const masteredInSub = group.items.filter((v) =>
                vocabMastered.has(v.id)
              ).length;
              return (
                <div
                  key={group.subId}
                  className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-indigojp-600">
                        {group.mainShort}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        {group.subTitle}
                      </h3>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        masteredInSub === group.items.length
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {masteredInSub} / {group.items.length} Hafal
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-2.5 md:gap-3 xl:gap-3.5">
                    {group.items.map((v) => {
                      const mastered = vocabMastered.has(v.id);
                      return (
                        <div
                          key={v.id}
                          className={`rounded-xl border p-3.5 xl:p-4 flex items-center justify-between gap-3 transition-all ${
                            mastered
                              ? 'bg-emerald-50/40 border-emerald-200'
                              : 'bg-slate-50/50 border-slate-200/80 hover:border-indigojp-200'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-baseline gap-1.5">
                              <span className="font-jp font-bold text-base md:text-lg xl:text-lg 2xl:text-xl text-slate-900">
                                {v.w}
                              </span>
                              {v.r && (
                                <span className="font-jp text-xs md:text-sm font-medium text-indigojp-700">
                                  ({v.r})
                                </span>
                              )}
                            </div>
                            <div className="text-xs sm:text-sm md:text-[15px] xl:text-base text-slate-600 mt-0.5">
                              {v.m}
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => speakVocab(v)}
                              title="Dengar"
                              className="p-2 rounded-lg bg-white hover:bg-indigojp-50 text-indigojp-600 border border-slate-200 text-xs transition-colors cursor-pointer"
                            >
                              🔊
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleMastered(v.id)}
                              className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                                mastered
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'bg-white text-slate-500 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700'
                              }`}
                            >
                              {mastered ? '✓' : '☆'}
                            </button>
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

      {/* VIEW 2: 3D VOCABULARY FLASHCARD */}
      {viewMode === 'flashcard' && (
        <div className="w-full md:max-w-2xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-5xl mx-auto space-y-5 xl:space-y-6">
          <div className="flex items-center justify-between text-xs sm:text-sm xl:text-base font-semibold text-slate-500 px-1">
            <span>
              Kartu {safeCardIdx + 1} dari {filteredList.length}
            </span>
            <span className="px-3 py-1 rounded-full bg-indigojp-50 text-indigojp-700">
              {currentCard.mainShort} • {currentCard.subTitle}
            </span>
          </div>

          <div
            className="perspective-1000 w-full h-80 sm:h-96 md:h-[400px] xl:h-[440px] 2xl:h-[480px] cursor-pointer select-none"
            onClick={() => setCardFlipped((f) => !f)}
          >
            <div
              className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
                cardFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front Face */}
              <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border-2 border-slate-200 shadow-md p-6 md:p-8 xl:p-10 flex flex-col items-center justify-center text-center">
                <span className="text-xs md:text-sm xl:text-base font-semibold uppercase tracking-wider text-slate-400 mb-3">
                  {currentCard.subTitle}
                </span>
                <h3 className="font-jp text-4xl sm:text-5xl md:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-slate-900 mb-6 px-2">
                  {currentCard.w}
                </h3>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakVocab(currentCard);
                  }}
                  className="px-5 py-2.5 rounded-full bg-indigojp-50 hover:bg-indigojp-100 text-indigojp-700 text-sm md:text-base xl:text-lg font-semibold transition-colors flex items-center gap-2 cursor-pointer"
                >
                  🔊 Dengar Pelafalan
                </button>
                <span className="absolute bottom-5 text-xs md:text-sm text-slate-400">
                  Ketuk kartu untuk melihat cara baca &amp; arti ↻
                </span>
              </div>

              {/* Back Face */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 bg-indigojp-900 text-white rounded-3xl border-2 border-indigojp-800 shadow-md p-6 md:p-8 xl:p-10 flex flex-col items-center justify-center text-center">
                <div className="font-jp text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold text-sakura-300 mb-2">
                  {currentCard.w}
                </div>
                <div className="font-jp text-lg sm:text-xl md:text-2xl xl:text-3xl font-medium text-indigojp-200 mb-5">
                  {currentCard.r || '—'}
                </div>
                <div className="w-full max-w-xl bg-white/10 rounded-2xl p-4 md:p-6">
                  <span className="block text-xs md:text-sm uppercase tracking-wider text-indigojp-200 font-semibold mb-1.5">
                    Arti Bahasa Indonesia
                  </span>
                  <h3 className="text-2xl sm:text-3xl md:text-3xl xl:text-4xl font-bold text-white">
                    {currentCard.m}
                  </h3>
                </div>
                <span className="absolute bottom-5 text-xs md:text-sm text-indigojp-300">
                  Ketuk untuk kembali ke depan ↻
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 md:gap-3">
            <button
              type="button"
              onClick={() => {
                setCardIdx(
                  (i) => (i - 1 + filteredList.length) % filteredList.length
                );
                setCardFlipped(false);
              }}
              className="py-3 md:py-3.5 px-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm md:text-base transition-colors shadow-2xs cursor-pointer"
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
              className="py-3 md:py-3.5 px-3 rounded-xl bg-white border border-slate-200 hover:bg-indigojp-50 text-indigojp-700 font-semibold text-xs sm:text-sm md:text-base transition-colors shadow-2xs cursor-pointer"
            >
              🔀 Acak Kartu
            </button>
            <button
              type="button"
              onClick={() => onToggleMastered(currentCard.id)}
              className={`py-3 md:py-3.5 px-3 rounded-xl border font-semibold text-xs sm:text-sm md:text-base transition-colors shadow-2xs cursor-pointer ${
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
              className="py-3 md:py-3.5 px-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm md:text-base transition-colors shadow-2xs cursor-pointer"
            >
              Berikutnya →
            </button>
          </div>
        </div>
      )}

      {/* VIEW 3: QUICK VOCABULARY QUIZ */}
      {viewMode === 'quiz' && (
        <div className="bg-white rounded-2xl md:rounded-3xl border border-slate-200 p-5 sm:p-6 md:p-8 lg:p-9 xl:p-10 2xl:p-12 shadow-sm w-full md:max-w-3xl lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto text-center">
          {!quizFinished && !quizStep ? (
            <div className="py-6 space-y-5">
              <div className="text-5xl md:text-6xl">🎉</div>
              <div className="space-y-2">
                <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs sm:text-sm font-bold">
                  {activeCategoryLabel}
                </span>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900">
                  Semua Kosakata Sudah Hafal!
                </h3>
                <p className="text-sm md:text-base text-slate-600 max-w-md mx-auto">
                  Seluruh {filteredList.length} kosakata pada kategori ini sudah
                  ditandai hafal. Matikan opsi &ldquo;Lewati Hafal&rdquo; jika
                  ingin tetap berlatih.
                </p>
              </div>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleToggleExcludeMastered}
                  className="px-6 py-3 rounded-xl bg-indigojp-700 hover:bg-indigojp-800 text-white font-semibold text-sm md:text-base transition-colors shadow-sm cursor-pointer"
                >
                  Tampilkan Semua Kosakata
                </button>
              </div>
            </div>
          ) : !quizFinished && quizStep ? (
            <div className="space-y-5 md:space-y-6 xl:space-y-7">
              <div className="flex flex-wrap items-center justify-between gap-2.5 text-xs sm:text-sm md:text-[15px] xl:text-base">
                <div className="flex flex-wrap items-center gap-2 md:gap-2.5">
                  <div className="inline-flex bg-slate-100 p-1 rounded-xl">
                    <button
                      type="button"
                      onClick={() => {
                        setQuizType('jp-to-id');
                        startQuizSession(practiceList);
                      }}
                      className={`px-3 md:px-4 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                        quizType === 'jp-to-id'
                          ? 'bg-white text-sakura-600 shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Jepang → Arti
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setQuizType('id-to-jp');
                        startQuizSession(practiceList);
                      }}
                      className={`px-3 md:px-4 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                        quizType === 'id-to-jp'
                          ? 'bg-white text-sakura-600 shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Arti → Jepang
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowFurigana((v) => !v)}
                    title="Tampilkan atau sembunyikan furigana kanji"
                    className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm xl:text-base font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                      showFurigana
                        ? 'bg-indigojp-50 text-indigojp-700 border-indigojp-200 hover:bg-indigojp-100'
                        : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span className="font-jp font-bold">ふ</span>
                    <span>Furigana: {showFurigana ? 'ON' : 'OFF'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleExcludeMastered}
                    title="Jangan munculkan kosakata yang sudah ditandai hafal"
                    className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm xl:text-base font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                      excludeMastered
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                        : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span>{excludeMastered ? '✓' : '☆'}</span>
                    <span>Lewati Hafal: {excludeMastered ? 'ON' : 'OFF'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-2 md:gap-2.5">
                  <span className="font-bold text-slate-600 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
                    Soal {Math.min(quizIdx + 1, quizTotal)} / {quizTotal}
                  </span>
                  <span className="font-bold text-slate-700 bg-indigojp-50/70 px-3.5 py-1.5 rounded-xl border border-indigojp-100">
                    Skor: <span className="text-indigojp-700">{quizScore}</span>{' '}
                    / {quizTotal}
                  </span>
                </div>
              </div>

              {/* Subcategory Progress Bar */}
              <div className="w-full h-2 md:h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sakura-600 rounded-full transition-all duration-300"
                  style={{
                    width: `${
                      quizTotal ? Math.round((quizIdx / quizTotal) * 100) : 0
                    }%`,
                  }}
                />
              </div>

              <div className="space-y-2">
                <span className="inline-block px-3.5 py-1 rounded-full bg-indigojp-50 text-indigojp-700 text-xs sm:text-sm md:text-base font-semibold">
                  {quizStep.target.mainShort} • {quizStep.target.subTitle}
                </span>
                <p className="text-sm sm:text-base md:text-lg xl:text-xl text-slate-500 font-medium">
                  {quizType === 'jp-to-id'
                    ? 'Apa arti dari kosakata berikut?'
                    : 'Manakah bahasa Jepang dari arti berikut?'}
                </p>
              </div>

              <div className="w-full max-w-md md:max-w-xl xl:max-w-2xl 2xl:max-w-3xl mx-auto flex flex-col items-center justify-center px-6 py-7 md:py-9 xl:py-11 2xl:py-12 rounded-3xl bg-slate-50 border-2 border-slate-200">
                {quizType === 'jp-to-id' ? (
                  <>
                    <span className="font-jp text-4xl sm:text-5xl md:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-slate-900 leading-tight">
                      {quizStep.target.w}
                    </span>
                    {showFurigana && quizStep.target.r && (
                      <span className="font-jp text-base sm:text-lg md:text-xl xl:text-2xl text-indigojp-700 font-medium mt-2">
                        {quizStep.target.r}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => speakVocab(quizStep.target)}
                      className="mt-4 px-4 py-1.5 rounded-full bg-white hover:bg-indigojp-50 border border-slate-200 text-xs sm:text-sm md:text-base text-indigojp-600 hover:text-sakura-600 font-semibold transition-colors cursor-pointer"
                    >
                      🔊 Dengar Pelafalan
                    </button>
                  </>
                ) : (
                  <span className="text-2xl sm:text-3xl md:text-3xl xl:text-4xl 2xl:text-5xl font-bold text-slate-900 leading-snug">
                    {quizStep.target.m}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 xl:gap-5">
                {quizStep.options.map((opt) => {
                  const isSelected = quizStep.selectedId === opt.id;
                  const stateClasses =
                    isSelected && quizStep.isCorrect
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                      : isSelected && quizStep.isCorrect === false
                        ? 'border-sakura-500 bg-sakura-50 text-sakura-700'
                        : 'border-slate-200 bg-white hover:bg-indigojp-50 hover:border-indigojp-300 text-slate-800';

                  if (quizType === 'jp-to-id') {
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={quizStep.selectedId !== null}
                        onClick={() => handleAnswerVocabQuiz(opt.id)}
                        className={`py-4 md:py-5 xl:py-6 2xl:py-7 px-5 md:px-6 rounded-2xl border-2 font-semibold text-base sm:text-lg md:text-lg xl:text-xl 2xl:text-2xl transition-all cursor-pointer ${stateClasses}`}
                      >
                        {opt.m}
                      </button>
                    );
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={quizStep.selectedId !== null}
                      onClick={() => handleAnswerVocabQuiz(opt.id)}
                      className={`py-4 md:py-5 xl:py-6 2xl:py-7 px-5 md:px-6 rounded-2xl border-2 font-jp font-bold text-lg sm:text-xl md:text-2xl xl:text-2xl 2xl:text-3xl transition-all flex flex-col items-center justify-center cursor-pointer ${stateClasses}`}
                    >
                      <span>{opt.w}</span>
                      {opt.r && showFurigana && (
                        <span className="text-xs sm:text-sm md:text-base xl:text-lg font-medium text-indigojp-600 mt-1">
                          {opt.r}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div
                className={`min-h-7 text-sm sm:text-base md:text-lg xl:text-xl font-semibold ${
                  quizStep.isCorrect === true
                    ? 'text-emerald-600'
                    : quizStep.isCorrect === false
                      ? 'text-sakura-600'
                      : ''
                }`}
              >
                {quizStep.isCorrect === true &&
                  `✓ Benar! ${quizStep.target.w}${
                    quizStep.target.r ? ` (${quizStep.target.r})` : ''
                  } = ${quizStep.target.m}`}
                {quizStep.isCorrect === false &&
                  `✗ Jawaban benar: ${quizStep.target.w}${
                    quizStep.target.r ? ` (${quizStep.target.r})` : ''
                  } = ${quizStep.target.m}`}
              </div>
            </div>
          ) : (
            /* Completed Subcategory Score Summary */
            <div className="py-3 space-y-6">
              <div className="text-5xl md:text-6xl">
                {quizPct >= 90 ? '🏆' : quizPct >= 70 ? '🎉' : '💪'}
              </div>
              <div>
                <span className="inline-block px-3.5 py-1 rounded-full bg-indigojp-50 text-indigojp-700 text-xs sm:text-sm md:text-base font-bold mb-2">
                  {activeCategoryLabel}
                </span>
                <h3 className="text-2xl md:text-3xl xl:text-4xl font-bold text-slate-900">
                  Semua Kosakata Selesai!
                </h3>
                <p className="text-sm md:text-base xl:text-lg text-slate-600 mt-1.5">
                  {quizPct === 100
                    ? 'Sempurna! Kamu menguasai seluruh kosakata pada kategori ini!'
                    : 'Seluruh kosakata pada kategori ini telah selesai tanpa pengulangan.'}
                </p>
              </div>

              <div className="inline-flex flex-col items-center px-10 py-5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-400 mb-1">
                  Skor Akhir
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl md:text-5xl font-bold text-sakura-600">
                    {quizScore}
                  </span>
                  <span className="text-lg md:text-2xl font-semibold text-slate-400">
                    / {quizTotal}
                  </span>
                </div>
                <span className="mt-1.5 text-xs sm:text-sm font-bold text-emerald-700 bg-emerald-50 px-3 py-0.5 rounded-full border border-emerald-200">
                  {quizPct}% Benar
                </span>
              </div>

              {quizMissed.length > 0 && (
                <div className="text-left bg-sakura-50/50 border border-sakura-100 rounded-2xl p-4 md:p-6 space-y-3">
                  <div className="text-xs sm:text-sm font-bold text-sakura-700 uppercase tracking-wider">
                    Perlu Diulang ({quizMissed.length} Kata)
                  </div>
                  <div className="max-h-56 overflow-y-auto divide-y divide-sakura-100/80 pr-1">
                    {quizMissed.map((v) => (
                      <div
                        key={v.id}
                        className="py-2.5 flex items-center justify-between gap-3 text-sm md:text-base xl:text-lg"
                      >
                        <div>
                          <span className="font-jp font-bold text-slate-900">
                            {v.w}
                          </span>
                          {v.r && (
                            <span className="font-jp text-indigojp-700 ml-1.5">
                              ({v.r})
                            </span>
                          )}
                        </div>
                        <span className="text-slate-600 text-right">{v.m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => startQuizSession(practiceList)}
                  className="px-7 py-3.5 rounded-xl bg-sakura-600 hover:bg-sakura-700 text-white font-semibold text-sm md:text-base xl:text-lg transition-colors shadow-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  ↺ Ulangi Kuis dari Awal
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* VIEW 4: VOCABULARY WRITING PRACTICE */}
      {viewMode === 'write' && (
        <div className="bg-white rounded-2xl md:rounded-3xl border border-slate-200 p-5 sm:p-6 md:p-8 xl:p-10 shadow-sm w-full md:max-w-3xl lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto space-y-5 md:space-y-6">
          {/* Category & Order Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="flex-1">
              <label
                htmlFor="vw-group-select"
                className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1"
              >
                Pilih Kelompok Latihan
              </label>
              <select
                id="vw-group-select"
                value={writeSelectValue}
                onChange={(e) => handleWriteSelectChange(e.target.value)}
                className="w-full sm:w-auto min-w-[240px] max-w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sakura-500/30 focus:border-sakura-500"
              >
                <option value="all">
                  Semua Kosakata ({allVocabList.length} Kata)
                </option>
                {vocabGroups.map((g) => {
                  const groupTotal = g.subcategories.reduce(
                    (sum, s) => sum + s.items.length,
                    0
                  );
                  return (
                    <optgroup key={g.mainId} label={g.mainTitle}>
                      <option value={`main:${g.mainId}`}>
                        Semua {g.mainShort} ({groupTotal})
                      </option>
                      {g.subcategories.map((sub) => (
                        <option key={sub.subId} value={`sub:${sub.subId}`}>
                          ↳ {sub.subTitle} ({sub.items.length})
                        </option>
                      ))}
                    </optgroup>
                  );
                })}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start sm:self-end">
              <button
                type="button"
                onClick={handleToggleExcludeMastered}
                title="Jangan munculkan kosakata yang sudah ditandai hafal"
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

          {!currentWritingVocab ? (
            <div className="py-8 text-center space-y-4">
              <div className="text-5xl">🎉</div>
              <div className="space-y-1.5">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Semua Kosakata Sudah Hafal!
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Seluruh {filteredList.length} kosakata pada kategori ini sudah
                  ditandai hafal. Pilih kategori lain atau matikan opsi
                  &ldquo;Lewati Hafal&rdquo; untuk tetap berlatih menulis.
                </p>
              </div>
              <button
                type="button"
                onClick={handleToggleExcludeMastered}
                className="px-5 py-2.5 rounded-xl bg-indigojp-700 hover:bg-indigojp-800 text-white font-semibold text-sm transition-colors shadow-sm cursor-pointer"
              >
                Tampilkan Semua Kosakata
              </button>
            </div>
          ) : (
            <>
          {/* Prompt Clue Card */}
          <div className="rounded-2xl bg-indigojp-50/60 border border-indigojp-100 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-white text-indigojp-700 border border-indigojp-100 text-xs font-semibold">
                  {currentWritingVocab.mainShort} •{' '}
                  {currentWritingVocab.subTitle}
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  Tuliskan bahasa Jepang dari arti berikut:
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {currentWritingVocab.m}
              </h3>
              <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs sm:text-sm">
                {hasWritingReading ? (
                  <>
                    {writeShowHint && (
                      <div className="flex items-center gap-1.5">
                        <span className="px-1.5 py-0.5 rounded bg-sakura-100 text-sakura-700 font-bold text-[10px]">
                          BACA
                        </span>
                        <span className="font-jp font-bold text-slate-800">
                          {currentWritingVocab.r}
                        </span>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => setWriteShowHint((h) => !h)}
                      className={`px-2.5 py-1 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                        writeShowHint
                          ? 'bg-indigojp-50 text-indigojp-700 border-indigojp-200 hover:bg-indigojp-100'
                          : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      ふ Bacaan: {writeShowHint ? 'ON' : 'OFF'}
                    </button>
                  </>
                ) : (
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-xs font-medium">
                    Tulis dalam Hiragana / Katakana
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => speakVocab(currentWritingVocab)}
                  className="px-2.5 py-1 rounded-lg bg-white hover:bg-sakura-50 text-sakura-600 border border-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                >
                  🔊 Dengar
                </button>
              </div>
            </div>

            {/* Mystery / Revealed Preview Box */}
            <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-2 bg-white rounded-2xl border border-indigojp-100 px-4 py-3 min-w-[120px] sm:max-w-[200px] text-center shadow-2xs shrink-0">
              <span className="text-[11px] font-semibold text-slate-400">
                Jawaban
              </span>
              <div className="space-y-0.5">
                <div
                  className={
                    revealed
                      ? 'font-jp text-xl sm:text-2xl font-bold text-sakura-600 select-none break-words'
                      : 'font-jp text-2xl sm:text-3xl font-bold text-slate-300 select-none break-keep'
                  }
                >
                  {revealed ? currentWritingVocab.w : '？'}
                </div>
                {revealed && currentWritingVocab.r && (
                  <div className="font-jp text-xs font-medium text-indigojp-700">
                    {currentWritingVocab.r}
                  </div>
                )}
              </div>
              {revealed && (
                <button
                  type="button"
                  onClick={() => onToggleMastered(currentWritingVocab.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                    isCurrentWritingMastered
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700'
                  }`}
                >
                  {isCurrentWritingMastered ? '✓ Hafal' : '☆ Hafal'}
                </button>
              )}
            </div>
          </div>

          {/* Drawing Canvas Wrapper (Wide 16:9 Strip) */}
          <div className="space-y-3">
            <div
              ref={containerRef}
              className="relative w-full max-w-[560px] md:max-w-[640px] xl:max-w-[760px] 2xl:max-w-[860px] aspect-[16/9] mx-auto rounded-2xl border-2 border-slate-300 bg-white shadow-inner overflow-hidden touch-none select-none"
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
                  Bayangan kosakata{' '}
                  <strong className="font-jp text-sakura-600 text-base">
                    {currentWritingVocab.r
                      ? `${currentWritingVocab.w} (${currentWritingVocab.r})`
                      : currentWritingVocab.w}
                  </strong>{' '}
                  ditampilkan! Cocokkan bentuk huruf &amp; goresan tulisanmu.
                </>
              ) : (
                <>
                  Tuliskan kosakata di atas kotak panduan, lalu klik{' '}
                  <strong>Cek Jawaban</strong> untuk memunculkan bayangannya.
                </>
              )}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  if (strokesRef.current.length === 0) return;
                  const next = strokesRef.current.slice(0, -1);
                  strokesRef.current = next;
                  setStrokes(next);
                }}
                className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm transition-colors shadow-2xs cursor-pointer"
              >
                ↩ Undo
              </button>
              <button
                type="button"
                onClick={() => {
                  strokesRef.current = [];
                  currentStrokeRef.current = null;
                  setStrokes([]);
                }}
                className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm transition-colors shadow-2xs cursor-pointer"
              >
                🗑️ Hapus Kanvas
              </button>
              {!revealed ? (
                <button
                  type="button"
                  onClick={() => {
                    setRevealed(true);
                    setShowShadow(true);
                    speakVocab(currentWritingVocab);
                  }}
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
              🔀 Kata Acak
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
