'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  DICTATION_CATEGORY_META,
  type DictationSentence,
  type DictationVideoLesson,
} from '@/data/dictation/types';
import { hasKanji, shuffleArray } from '@/lib/utils';
import FuriganaText from './FuriganaText';

// Minimal YouTube IFrame Player API types
interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getCurrentTime: () => number;
  getPlayerState: () => number;
  setPlaybackRate: (rate: number) => void;
  destroy: () => void;
}

interface YTPlayerOptions {
  videoId: string;
  playerVars?: Record<string, string | number>;
  events?: {
    onReady?: () => void;
    onStateChange?: (event: { data: number }) => void;
  };
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: YTPlayerOptions
  ) => YTPlayerInstance;
  PlayerState: {
    UNSTARTED: number;
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window unavailable'));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevReady?.();
      if (window.YT?.Player) {
        resolve(window.YT);
      } else {
        reject(new Error('YouTube IFrame API failed to initialize'));
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => {
        ytApiPromise = null;
        reject(new Error('Failed to load YouTube IFrame API'));
      };
      document.head.appendChild(tag);
    }
  });

  return ytApiPromise;
}

function formatTime(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function normalizeJpSentence(text: string): string {
  return text.replace(/[\s　。、？！?!.,「」『』・]/g, '');
}

interface TokenChip {
  id: number;
  text: string;
  isDistractor: boolean;
}

interface MissedDictation {
  sentence: DictationSentence;
  userAnswer: string;
}

interface DictationQuizRunnerProps {
  lesson: DictationVideoLesson;
  onExit: () => void;
  speakJP: (text: string) => void;
}

type ClipStatus = 'loading' | 'ready' | 'playing' | 'paused_for_answer';

function createShuffledPool(
  s: DictationSentence | null,
  withDistractors: boolean
): TokenChip[] {
  if (!s) return [];
  const correctChips: TokenChip[] = s.tokens.map((text, i) => ({
    id: i,
    text,
    isDistractor: false,
  }));
  const distractorChips: TokenChip[] =
    withDistractors && s.distractors?.length
      ? s.distractors.map((text, i) => ({
          id: s.tokens.length + i,
          text,
          isDistractor: true,
        }))
      : [];
  return shuffleArray([...correctChips, ...distractorChips]);
}

const PROGRESS_STORAGE_KEY = 'nihongo_n5_dictation_progress_v1';

interface SavedDictationProgress {
  idx: number;
  doneIds: string[];
}

function loadLessonProgress(lessonId: string): SavedDictationProgress | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, SavedDictationProgress>;
    return map[lessonId] ?? null;
  } catch {
    return null;
  }
}

function saveLessonProgress(lessonId: string, progress: SavedDictationProgress) {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    const map: Record<string, SavedDictationProgress> = raw
      ? (JSON.parse(raw) as Record<string, SavedDictationProgress>)
      : {};
    map[lessonId] = progress;
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

export default function DictationQuizRunner({
  lesson,
  onExit,
  speakJP,
}: DictationQuizRunnerProps) {
  const initialSaved = useMemo(() => loadLessonProgress(lesson.id), [lesson.id]);
  const initialIdx =
    initialSaved &&
    initialSaved.idx >= 0 &&
    initialSaved.idx < lesson.sentences.length
      ? initialSaved.idx
      : 0;

  const [idx, setIdx] = useState(initialIdx);
  const [doneIds, setDoneIds] = useState<string[]>(
    () => initialSaved?.doneIds ?? []
  );
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<MissedDictation[]>([]);

  // Player state
  const playerContainerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const [playerReady, setPlayerReady] = useState(false);
  const [playerError, setPlayerError] = useState<string | null>(null);
  const [clipStatus, setClipStatus] = useState<ClipStatus>('loading');
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [maskSubtitles, setMaskSubtitles] = useState<boolean>(
    Boolean(lesson.hasBurnedInSubtitles)
  );

  // Answer state
  const [includeDistractors, setIncludeDistractors] = useState(false);
  const [pool, setPool] = useState<TokenChip[]>(() =>
    createShuffledPool(lesson.sentences[initialIdx] ?? null, false)
  );
  const [picked, setPicked] = useState<number[]>([]);
  const [locked, setLocked] = useState(false);
  const [lastIsCorrect, setLastIsCorrect] = useState<boolean | null>(null);
  const [furiganaMode, setFuriganaMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Set<number>>(() => new Set());
  const [hintsUsed, setHintsUsed] = useState(0);

  const currentSentence = lesson.sentences[idx] ?? null;
  const currentSentenceRef = useRef<DictationSentence | null>(currentSentence);
  useEffect(() => {
    currentSentenceRef.current = currentSentence;
  }, [currentSentence]);

  const resetForSentence = useCallback(
    (s: DictationSentence | null, withDistractors: boolean) => {
      setPool(createShuffledPool(s, withDistractors));
      setPicked([]);
      setLocked(false);
      setLastIsCorrect(null);
      setRevealedIds(new Set());
      setHintsUsed(0);
    },
    []
  );

  // Play current clip helper
  const playClip = useCallback(
    (sentence: DictationSentence | null, offsetSec = 0) => {
      const p = playerRef.current;
      if (!p || !sentence) return;
      const start = Math.max(0, sentence.startSec + offsetSec);
      try {
        p.setPlaybackRate(playbackRate);
      } catch {
        // Ignore if rate is unsupported
      }
      p.seekTo(start, true);
      p.playVideo();
      setClipStatus('playing');
    },
    [playbackRate]
  );

  // Initialize YouTube Player once per lesson
  useEffect(() => {
    let cancelled = false;
    let pollTimer: number | null = null;

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled || !playerContainerRef.current) return;

        // Clear any leftover mount node
        playerContainerRef.current.innerHTML = '';
        const mountEl = document.createElement('div');
        mountEl.className = 'w-full h-full';
        playerContainerRef.current.appendChild(mountEl);

        const initialStart = Math.floor(
          lesson.sentences[initialIdx]?.startSec ?? 0
        );

        const player = new YT.Player(mountEl, {
          videoId: lesson.youtubeId,
          playerVars: {
            start: initialStart,
            rel: 0,
            modestbranding: 1,
            cc_load_policy: 0,
            playsinline: 1,
            iv_load_policy: 3,
          },
          events: {
            onReady: () => {
              if (cancelled) return;
              setPlayerReady(true);
              setClipStatus('ready');
              const startSent = currentSentenceRef.current ?? lesson.sentences[0];
              if (startSent) {
                player.seekTo(startSent.startSec, true);
                player.pauseVideo();
              }
            },
            onStateChange: (ev) => {
              if (cancelled) return;
              const s = currentSentenceRef.current;
              if (!s) return;
              if (ev.data === YT.PlayerState.PLAYING) {
                const now = player.getCurrentTime();
                // If user hits Play after auto-pause at endSec, replay this sentence from startSec
                if (now >= s.endSec - 0.15 || now < s.startSec - 1.5) {
                  player.seekTo(s.startSec, true);
                }
                setClipStatus('playing');
              } else if (ev.data === YT.PlayerState.PAUSED) {
                const now = player.getCurrentTime();
                if (now >= s.endSec - 0.25) {
                  setClipStatus('paused_for_answer');
                }
              }
            },
          },
        });

        playerRef.current = player;

        // Poll currentTime to auto-pause precisely at endSec
        pollTimer = window.setInterval(() => {
          const p = playerRef.current;
          const s = currentSentenceRef.current;
          if (!p || !s) return;
          try {
            const state = p.getPlayerState();
            if (state === YT.PlayerState.PLAYING) {
              const t = p.getCurrentTime();
              if (t >= s.endSec) {
                p.pauseVideo();
                setClipStatus('paused_for_answer');
              }
            }
          } catch {
            // Player might still be initializing
          }
        }, 80);
      })
      .catch(() => {
        if (!cancelled) {
          setPlayerError(
            'Gagal memuat YouTube Player. Pastikan koneksi internet aktif dan YouTube tidak diblokir.'
          );
        }
      });

    return () => {
      cancelled = true;
      if (pollTimer !== null) window.clearInterval(pollTimer);
      try {
        playerRef.current?.destroy();
      } catch {
        // Ignore cleanup errors
      }
      playerRef.current = null;
    };
  }, [lesson.youtubeId, lesson.sentences, initialIdx]);

  // Apply playbackRate immediately when user changes speed
  const handleChangeSpeed = (rate: number) => {
    setPlaybackRate(rate);
    try {
      playerRef.current?.setPlaybackRate(rate);
    } catch {
      // Ignore
    }
  };

  const toggleChipFurigana = (tokenId: number) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(tokenId)) next.delete(tokenId);
      else next.add(tokenId);
      return next;
    });
  };

  const handlePickChip = (poolIdx: number) => {
    if (locked) return;
    const tok = pool[poolIdx];
    if (!tok) return;
    if (furiganaMode && hasKanji(tok.text)) {
      toggleChipFurigana(tok.id);
      return;
    }
    if (!picked.includes(poolIdx)) {
      setPicked((prev) => [...prev, poolIdx]);
    }
  };

  const handleRemoveChip = (slotPos: number) => {
    if (locked) return;
    const poolIdx = picked[slotPos];
    const tok = pool[poolIdx];
    if (furiganaMode && tok && hasKanji(tok.text)) {
      toggleChipFurigana(tok.id);
      return;
    }
    setPicked((prev) => prev.filter((_, i) => i !== slotPos));
  };

  const handleHint = () => {
    if (locked || !currentSentence) return;
    // Find the first position where picked differs from expected tokens, or next empty slot
    let matchCount = 0;
    while (
      matchCount < picked.length &&
      matchCount < currentSentence.tokens.length &&
      pool[picked[matchCount]]?.text === currentSentence.tokens[matchCount]
    ) {
      matchCount++;
    }
    if (matchCount >= currentSentence.tokens.length) return;

    const neededText = currentSentence.tokens[matchCount];
    const keptPrefix = picked.slice(0, matchCount);
    const usedSet = new Set(keptPrefix);
    const targetPoolIdx = pool.findIndex(
      (chip, pIdx) => !usedSet.has(pIdx) && chip.text === neededText
    );
    if (targetPoolIdx !== -1) {
      setPicked([...keptPrefix, targetPoolIdx]);
      setHintsUsed((h) => h + 1);
    }
  };

  const handleCheckAnswer = () => {
    if (locked || !currentSentence) return;
    if (picked.length === 0) return;

    const userSentence = picked.map((i) => pool[i].text).join('');
    const normUser = normalizeJpSentence(userSentence);
    const validTargets = [
      currentSentence.tokens.join(''),
      currentSentence.jp,
      ...(currentSentence.altSentences ?? []),
    ].map(normalizeJpSentence);

    const isCorrect = validTargets.includes(normUser);
    setLocked(true);
    setLastIsCorrect(isCorrect);
    const nextDone = doneIds.includes(currentSentence.id)
      ? doneIds
      : [...doneIds, currentSentence.id];
    setDoneIds(nextDone);
    saveLessonProgress(lesson.id, { idx, doneIds: nextDone });
    if (isCorrect) {
      setScore((s) => s + 1);
    } else {
      setMissed((prev) => [
        ...prev,
        { sentence: currentSentence, userAnswer: userSentence },
      ]);
    }
  };

  const jumpToSentence = (targetIdx: number, autoPlay = true) => {
    if (targetIdx < 0 || targetIdx >= lesson.sentences.length) return;
    setIdx(targetIdx);
    saveLessonProgress(lesson.id, { idx: targetIdx, doneIds });
    const targetSentence = lesson.sentences[targetIdx];
    resetForSentence(targetSentence, includeDistractors);
    if (autoPlay) {
      setTimeout(() => {
        playClip(targetSentence);
      }, 60);
    }
  };

  const handleNextSentence = () => {
    const nextIdx = idx + 1;
    if (nextIdx >= lesson.sentences.length) {
      try {
        playerRef.current?.pauseVideo();
      } catch {
        // Ignore
      }
      setFinished(true);
      return;
    }
    jumpToSentence(nextIdx, true);
  };

  const handleRestartLesson = () => {
    setIdx(0);
    setScore(0);
    setMissed([]);
    setDoneIds([]);
    saveLessonProgress(lesson.id, { idx: 0, doneIds: [] });
    setFinished(false);
    resetForSentence(lesson.sentences[0] ?? null, includeDistractors);
    setTimeout(() => {
      if (lesson.sentences[0]) {
        playClip(lesson.sentences[0]);
      }
    }, 100);
  };

  const handleToggleDistractors = () => {
    if (locked) return;
    const nextVal = !includeDistractors;
    setIncludeDistractors(nextVal);
    resetForSentence(currentSentence, nextVal);
  };

  const catMeta = DICTATION_CATEGORY_META[lesson.category];
  const totalCount = lesson.sentences.length;
  const pct = totalCount ? Math.round((score / totalCount) * 100) : 0;

  const canCheck = useMemo(() => {
    if (!currentSentence || locked) return false;
    if (includeDistractors) return picked.length > 0;
    return picked.length === currentSentence.tokens.length;
  }, [currentSentence, locked, includeDistractors, picked.length]);

  if (finished) {
    return (
      <div className="w-full md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl md:rounded-3xl border border-slate-200 p-6 sm:p-8 md:p-10 shadow-sm text-center space-y-6">
          <div className="text-5xl md:text-6xl">
            {pct >= 90 ? '🏆' : pct >= 70 ? '🎉' : '🎧'}
          </div>
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-sakura-50 text-sakura-700 text-xs sm:text-sm font-bold mb-2">
              🎬 Video Dictation • {lesson.channel}
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900">
              Dictation Selesai!
            </h3>
            <p className="text-sm md:text-base text-slate-600 mt-1">
              {lesson.title}
            </p>
          </div>

          <div className="inline-flex flex-col items-center px-8 py-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
              Skor Dictation
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-4xl font-bold text-sakura-600">
                {score}
              </span>
              <span className="text-lg font-semibold text-slate-400">
                / {totalCount}
              </span>
            </div>
            <span className="mt-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-0.5 rounded-full border border-emerald-200">
              {pct}% Benar
            </span>
          </div>

          {missed.length > 0 && (
            <div className="text-left bg-sakura-50/50 border border-sakura-100 rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-sakura-700">
                Evaluasi Kalimat yang Perlu Dilatih ({missed.length})
              </div>
              <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                {missed.map(({ sentence, userAnswer }, mIdx) => (
                  <div
                    key={`${sentence.id}-${mIdx}`}
                    className="rounded-xl bg-white border border-sakura-100 p-3.5 space-y-1.5 text-xs sm:text-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-indigojp-50 text-indigojp-700 text-[11px] font-bold">
                        ⏱️ {formatTime(sentence.startSec)} –{' '}
                        {formatTime(sentence.endSec)}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakJP(sentence.jp)}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigojp-50 text-indigojp-700 text-[11px] font-semibold cursor-pointer"
                      >
                        🔊 Dengar
                      </button>
                    </div>
                    <div className="text-[11px] text-sakura-600 font-semibold">
                      Jawabanmu: {userAnswer}
                    </div>
                    <div className="font-jp font-bold text-slate-900 text-sm sm:text-base">
                      <FuriganaText text={sentence.jp} />
                    </div>
                    <div className="text-xs text-slate-600">
                      Arti: {sentence.artiId}
                    </div>
                    {sentence.exp && (
                      <div className="text-xs text-slate-500">
                        <FuriganaText text={sentence.exp} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestartLesson}
              className="px-5 py-3 rounded-xl bg-sakura-600 hover:bg-sakura-700 text-white font-semibold text-sm transition-colors shadow-sm cursor-pointer"
            >
              ↺ Ulangi Video Ini
            </button>
            <button
              type="button"
              onClick={onExit}
              className="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold text-sm transition-colors cursor-pointer"
            >
              📋 Kembali ke Latihan Soal
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentSentence) return null;

  return (
    <div className="w-full md:max-w-3xl lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto space-y-5">
      <div className="bg-white rounded-2xl md:rounded-3xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-5">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3.5 border-b border-slate-100">
          <button
            type="button"
            onClick={onExit}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            ← Pilih Topik
          </button>
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
            <span className="px-3 py-1 rounded-full bg-indigojp-50 text-indigojp-700 font-bold">
              {catMeta.icon} Video Dictation ({lesson.level})
            </span>
            <span className="px-3 py-1 rounded-xl bg-slate-100 text-slate-700 font-bold">
              Kalimat {idx + 1} / {totalCount}
            </span>
            <span className="px-3 py-1 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
              Skor: {score}
            </span>
          </div>
        </div>

        {/* Progress Bar + Sentence Jump Navigator */}
        <div className="space-y-2.5">
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigojp-600 to-sakura-600 rounded-full transition-all duration-300"
              style={{
                width: `${Math.round(((idx + 1) / totalCount) * 100)}%`,
              }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={idx <= 0}
                onClick={() => jumpToSentence(idx - 1, true)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 font-semibold cursor-pointer disabled:cursor-not-allowed"
              >
                ◀ Sebelumnya
              </button>
              <button
                type="button"
                disabled={idx >= totalCount - 1}
                onClick={() => jumpToSentence(idx + 1, true)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 font-semibold cursor-pointer disabled:cursor-not-allowed"
              >
                Lewati ▶
              </button>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="dictation-jump-select"
                className="text-slate-500 font-semibold hidden sm:inline"
              >
                Lompat ke:
              </label>
              <select
                id="dictation-jump-select"
                value={idx}
                onChange={(e) => jumpToSentence(Number(e.target.value), true)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 font-semibold text-xs cursor-pointer"
              >
                {lesson.sentences.map((s, sIdx) => {
                  const isDone = doneIds.includes(s.id);
                  return (
                    <option key={s.id} value={sIdx}>
                      {isDone ? '✓ ' : ''}#{sIdx + 1} ({formatTime(s.startSec)}–
                      {formatTime(s.endSec)})
                    </option>
                  );
                })}
              </select>
            </div>
          </div>
        </div>

        {/* Video Info Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              {lesson.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Channel: <span className="font-semibold text-slate-700">{lesson.channel}</span>{' '}
              • Klip:{' '}
              <span className="font-mono font-semibold text-indigojp-700">
                {formatTime(currentSentence.startSec)} –{' '}
                {formatTime(currentSentence.endSec)}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {clipStatus === 'playing' && (
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold animate-pulse">
                ▶ Memutar kalimat... (akan otomatis jeda)
              </span>
            )}
            {clipStatus === 'paused_for_answer' && (
              <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold">
                ⏸ Dijeda — Susun kalimat yang kamu dengar!
              </span>
            )}
            {clipStatus === 'ready' && (
              <span className="px-3 py-1 rounded-full bg-indigojp-50 text-indigojp-700 border border-indigojp-100 text-xs font-bold">
                🎧 Klik &ldquo;Putar Kalimat&rdquo; untuk mendengar
              </span>
            )}
            {clipStatus === 'loading' && (
              <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-semibold">
                Memuat YouTube Player...
              </span>
            )}
          </div>
        </div>

        {/* YouTube Player Box */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 shadow-inner">
          <div ref={playerContainerRef} className="w-full h-full" />

          {/* Optional Subtitle Cover Mask (for videos with burned-in subtitles) */}
          {maskSubtitles && !locked && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-slate-950 via-slate-950/95 to-slate-950/75 backdrop-blur-md flex items-end justify-center pb-3 px-4">
              <span className="text-[11px] sm:text-xs font-semibold text-slate-200 bg-white/10 border border-white/15 px-3 py-1 rounded-full">
                🙈 Area subtitle ditutup otomatis selama dictation (otomatis terbuka setelah cek jawaban)
              </span>
            </div>
          )}

          {playerError && (
            <div className="absolute inset-0 bg-slate-900/95 text-white flex flex-col items-center justify-center p-6 text-center gap-3">
              <span className="text-3xl">⚠️</span>
              <p className="text-sm max-w-md text-slate-200">{playerError}</p>
              <a
                href={lesson.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-sakura-600 text-white text-xs font-semibold"
              >
                Buka Video di YouTube ↗
              </a>
            </div>
          )}
        </div>

        {/* Video Playback Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={!playerReady}
              onClick={() => playClip(currentSentence)}
              className="px-4 py-2.5 rounded-xl bg-indigojp-700 hover:bg-indigojp-800 disabled:bg-slate-300 text-white text-xs sm:text-sm font-semibold transition-colors shadow-2xs cursor-pointer disabled:cursor-not-allowed"
            >
              {clipStatus === 'playing'
                ? '🔁 Ulangi dari Awal Kalimat'
                : '▶ Putar Kalimat Ini'}
            </button>
            <button
              type="button"
              disabled={!playerReady}
              onClick={() => playClip(currentSentence, -0.5)}
              title="Mulai 0.5 detik lebih awal"
              className="px-3 py-2.5 rounded-xl bg-white hover:bg-indigojp-50 border border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50"
            >
              ⏪ -0.5 dtk
            </button>
            <button
              type="button"
              onClick={() => speakJP(currentSentence.jp)}
              title="Dengar pengucapan jelas (TTS bantu)"
              className="px-3 py-2.5 rounded-xl bg-white hover:bg-indigojp-50 border border-slate-200 text-slate-600 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              🔊 Suara Bantu
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Speed pills */}
            <div className="inline-flex items-center bg-white border border-slate-200 rounded-xl p-0.5 text-xs font-bold">
              {[0.75, 1, 1.25].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleChangeSpeed(r)}
                  className={`px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    playbackRate === r
                      ? 'bg-indigojp-700 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {r}x
                </button>
              ))}
            </div>

            {/* Subtitle mask toggle */}
            <button
              type="button"
              onClick={() => setMaskSubtitles((m) => !m)}
              className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                maskSubtitles
                  ? 'bg-indigojp-50 text-indigojp-700 border-indigojp-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {maskSubtitles ? '🙈 Tutup Subtitle: ON' : '👁️ Tutup Subtitle: OFF'}
            </button>
          </div>
        </div>

        {/* Word Bank Helper Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <p className="text-sm sm:text-base font-semibold text-slate-600">
            Susun kata-kata yang diucapkan pada kalimat ini:
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {currentSentence.distractors &&
              currentSentence.distractors.length > 0 && (
                <button
                  type="button"
                  disabled={locked}
                  onClick={handleToggleDistractors}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 ${
                    includeDistractors
                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  🎯 +Kata Pengecoh: {includeDistractors ? 'ON' : 'OFF'}
                </button>
              )}
            <button
              type="button"
              onClick={() => setFuriganaMode((m) => !m)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                furiganaMode
                  ? 'bg-sakura-50 text-sakura-700 border-sakura-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-indigojp-50'
              }`}
            >
              🔍 Mode Klik Furigana: {furiganaMode ? 'AKTIF' : 'OFF'}
            </button>
          </div>
        </div>

        {/* Answer Construction Slot */}
        <div className="min-h-[84px] md:min-h-[96px] p-4 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-300 flex flex-wrap items-center gap-2.5">
          {picked.length === 0 ? (
            <span className="text-sm md:text-base text-slate-400">
              Dengarkan klip video di atas, lalu ketuk potongan kata di bawah secara berurutan...
            </span>
          ) : (
            picked.map((poolIdx, slotPos) => {
              const tok = pool[poolIdx];
              if (!tok) return null;
              const showF = revealedIds.has(tok.id);
              return (
                <div
                  key={`picked-${tok.id}-${slotPos}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigojp-700 text-white px-4 py-2.5 font-jp font-bold text-base sm:text-lg md:text-xl shadow-2xs"
                >
                  <button
                    type="button"
                    disabled={locked}
                    onClick={() => handleRemoveChip(slotPos)}
                    className="text-left cursor-pointer disabled:cursor-default"
                  >
                    {showF ? (
                      <FuriganaText text={tok.text} plainOnly forceShow />
                    ) : (
                      tok.text
                    )}
                  </button>
                  {hasKanji(tok.text) && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleChipFurigana(tok.id);
                      }}
                      title="Tampilkan furigana"
                      className="ml-1 px-2 py-0.5 rounded bg-white/20 hover:bg-white/30 text-xs font-jp cursor-pointer"
                    >
                      ふ
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Shuffled Word Bank */}
        <div className="flex flex-wrap gap-2.5 justify-center py-1">
          {pool.map((tok, poolIdx) => {
            const used = picked.includes(poolIdx);
            const showF = revealedIds.has(tok.id);
            const kanjiPresent = hasKanji(tok.text);
            return (
              <div
                key={`bank-${tok.id}`}
                className={`inline-flex items-center rounded-xl border-2 transition-all ${
                  used
                    ? 'border-slate-100 bg-slate-100 text-slate-300 pointer-events-none'
                    : 'border-slate-200 bg-white hover:border-indigojp-300 hover:bg-indigojp-50/50 text-slate-800 shadow-2xs'
                }`}
              >
                <button
                  type="button"
                  disabled={used || locked}
                  onClick={() => handlePickChip(poolIdx)}
                  className="px-4 py-2.5 md:px-5 md:py-3 font-jp font-bold text-base sm:text-lg md:text-xl cursor-pointer disabled:cursor-default"
                >
                  {showF ? (
                    <FuriganaText text={tok.text} plainOnly forceShow />
                  ) : (
                    tok.text
                  )}
                </button>
                {!used && kanjiPresent && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleChipFurigana(tok.id);
                    }}
                    title="Tampilkan/sembunyikan furigana"
                    className={`mr-2 px-2 py-1 rounded-lg text-xs font-jp font-bold border transition-colors cursor-pointer ${
                      showF
                        ? 'bg-sakura-100 text-sakura-700 border-sakura-200'
                        : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-sakura-50 hover:text-sakura-600'
                    }`}
                  >
                    ふ
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Buttons */}
        {!locked && (
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => setPicked((prev) => prev.slice(0, -1))}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm cursor-pointer"
            >
              ↩ Undo
            </button>
            <button
              type="button"
              onClick={() => setPicked([])}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm cursor-pointer"
            >
              🗑️ Reset
            </button>
            <button
              type="button"
              onClick={handleHint}
              className="px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 hover:bg-amber-100 text-amber-800 font-semibold text-xs sm:text-sm cursor-pointer"
            >
              💡 Hint 1 Kata {hintsUsed > 0 ? `(${hintsUsed})` : ''}
            </button>
            <button
              type="button"
              disabled={!canCheck}
              onClick={handleCheckAnswer}
              className={`px-6 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-colors shadow-sm ${
                canCheck
                  ? 'bg-sakura-600 hover:bg-sakura-700 text-white cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              ✓ Cek Jawaban
            </button>
          </div>
        )}

        {/* Feedback Box */}
        {locked && (
          <div
            className={`rounded-2xl border-2 p-5 space-y-3.5 ${
              lastIsCorrect
                ? 'bg-emerald-50/70 border-emerald-200'
                : 'bg-sakura-50/70 border-sakura-200'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">{lastIsCorrect ? '✅' : '❌'}</span>
                <span
                  className={`font-bold text-base sm:text-lg ${
                    lastIsCorrect ? 'text-emerald-800' : 'text-sakura-800'
                  }`}
                >
                  {lastIsCorrect
                    ? 'Tepat sekali! Telinga N5-mu tajam!'
                    : 'Belum tepat — simak kalimat aslinya di bawah:'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => playClip(currentSentence)}
                className="px-3.5 py-2 rounded-xl bg-white hover:bg-indigojp-50 text-indigojp-700 border border-slate-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                🔁 Putar Ulang Klip Video
              </button>
            </div>

            <div className="font-jp text-lg sm:text-xl md:text-2xl font-bold text-slate-900 leading-relaxed">
              <FuriganaText text={currentSentence.jp} />
            </div>

            <div className="text-sm md:text-base font-medium text-slate-700">
              Arti: {currentSentence.artiId}
            </div>

            {currentSentence.exp && (
              <div className="text-sm text-slate-600 bg-white/85 rounded-xl p-3.5 border border-slate-200/70">
                <strong>Pembahasan:</strong>{' '}
                <FuriganaText text={currentSentence.exp} />
              </div>
            )}

            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={handleNextSentence}
                className="px-6 py-3 rounded-xl bg-indigojp-700 hover:bg-indigojp-800 text-white text-sm md:text-base font-semibold transition-colors shadow-sm cursor-pointer"
              >
                {idx + 1 >= totalCount
                  ? 'Lihat Hasil Dictation →'
                  : 'Kalimat Berikutnya ▶'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
