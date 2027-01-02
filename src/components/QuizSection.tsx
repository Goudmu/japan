'use client';

import React, { useMemo, useState, useSyncExternalStore } from 'react';
import {
  QUIZ_TOPIC_GROUPS,
  QUIZ_TYPE_META,
  buildQuestionsForStage,
  buildQuestionsForTopic,
  type QuizDialogQuestion,
  type QuizListeningQuestion,
  type QuizListeningVisualQuestion,
  type QuizQuestion,
  type QuizQuestionType,
  type QuizStage,
  type QuizTopicGroup,
  type QuizTypeFilter,
} from '@/data/quiz';
import {
  pickDialogSpeakerPair,
  type GeminiVoiceName,
  type SpeakDialogPayload,
} from '@/lib/tts-voices';
import { hasKanji, shuffleArray } from '@/lib/utils';
import {
  DICTATION_CATEGORY_META,
  DICTATION_VIDEO_LESSONS,
  type DictationVideoCategory,
  type DictationVideoLesson,
} from '@/data/dictation';
import DictationQuizRunner from './DictationQuizRunner';
import FuriganaText from './FuriganaText';
import ListeningVisualCanvas from './ListeningVisualCanvas';
import QuizVisualDiagram from './QuizVisualDiagram';

type QuizScreen = 'lobby' | 'unit_stages' | 'active' | 'result' | 'dictation';
type QuizLengthMode = '10' | 'all';

const STAGE_PROGRESS_STORAGE_KEY = 'nihongo_stage_progress_v1';
const stageStoreListeners = new Set<() => void>();

function subscribeStageProgress(cb: () => void): () => void {
  stageStoreListeners.add(cb);
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', cb);
  }
  return () => {
    stageStoreListeners.delete(cb);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', cb);
    }
  };
}

function getStageProgressSnapshot(): string {
  if (typeof window === 'undefined') return '[]';
  try {
    return localStorage.getItem(STAGE_PROGRESS_STORAGE_KEY) || '[]';
  } catch {
    return '[]';
  }
}

function getStageProgressServerSnapshot(): string {
  return '[]';
}

interface TokenItem {
  id: number;
  text: string;
}

interface MissedItem {
  q: QuizQuestion;
  userAnswer: string;
}

type TypeStatsMap = Record<QuizQuestionType, { correct: number; total: number }>;

function emptyTypeStats(): TypeStatsMap {
  return {
    vocab: { correct: 0, total: 0 },
    furigana: { correct: 0, total: 0 },
    grammar: { correct: 0, total: 0 },
    arrange: { correct: 0, total: 0 },
    dialog: { correct: 0, total: 0 },
    reading: { correct: 0, total: 0 },
    image: { correct: 0, total: 0 },
    listening_v4: { correct: 0, total: 0 },
    listening_visual: { correct: 0, total: 0 },
  };
}

interface QuizSectionProps {
  speakJP: (text: string, voiceOverride?: GeminiVoiceName) => void;
  speakDialog: (payload: SpeakDialogPayload) => void;
  levelLabel?: string;
  topicGroups?: QuizTopicGroup[];
  showDictation?: boolean;
}

function buildDialogSpeechPayload(q: QuizDialogQuestion): SpeakDialogPayload {
  const speakers = pickDialogSpeakerPair(q.uid);
  const lines = q.lines.map((line) => ({
    speaker: line.speaker,
    text: line.jp.replace(/___([123])___/g, (_, idxStr: string) => {
      const slotIdx = Number(idxStr) - 1;
      return q.answers[slotIdx] ?? '';
    }),
  }));
  return {
    id: q.uid,
    speakers: {
      A: speakers.A.id,
      B: speakers.B.id,
    },
    lines,
  };
}

function buildListeningSpeechPayload(
  q: QuizListeningQuestion
): SpeakDialogPayload {
  const speakers = pickDialogSpeakerPair(q.uid);
  return {
    id: q.uid,
    speakers: {
      A: speakers.A.id,
      B: speakers.B.id,
    },
    lines: q.lines.map((line) => ({
      speaker: line.speaker,
      text: line.jp,
    })),
    provider: 'elevenlabs',
    model: 'eleven_v4',
  };
}

function getListeningVisualSpeakers(q: QuizListeningVisualQuestion) {
  const seed = `${q.title}|${q.lines[0]?.jp ?? ''}`;
  return pickDialogSpeakerPair(seed);
}

function buildListeningVisualSpeechPayload(
  q: QuizListeningVisualQuestion
): SpeakDialogPayload {
  const speakers = getListeningVisualSpeakers(q);
  return {
    id: q.uid,
    speakers: {
      A: speakers.A.id,
      B: speakers.B.id,
    },
    lines: q.lines.map((line) => ({
      speaker: line.speaker,
      text: line.jp,
    })),
    provider: 'elevenlabs',
  };
}

const LISTENING_VISUAL_MODE_META: Record<
  QuizListeningVisualQuestion['mode'],
  { badge: string; hint: string }
> = {
  explain_image: {
    badge: '🖼️ Gambar Polos + Penjelasan Audio',
    hint: 'Gambar tidak memiliki keterangan teks — dengarkan audio untuk memahami isi gambar lalu pilih jawaban.',
  },
  choose_image: {
    badge: '🎧 Dengar Audio → Pilih Gambar',
    hint: 'Dengarkan penjelasan audio, lalu pilih 1 dari 4 gambar yang paling sesuai.',
  },
  verify_image: {
    badge: '⭕❌ Cek Kebenaran Gambar',
    hint: 'Lihat gambar dan dengarkan pernyataan audio — tentukan apakah sesuai (⭕) atau tidak (❌).',
  },
  action_result: {
    badge: '🧭 Instruksi Audio → Pilih Hasil',
    hint: 'Ikuti instruksi atau perubahan dalam audio, lalu pilih gambar hasil akhirnya.',
  },
};

export default function QuizSection({
  speakJP,
  speakDialog,
  levelLabel = 'N5',
  topicGroups = QUIZ_TOPIC_GROUPS,
  showDictation = true,
}: QuizSectionProps) {
  const [screen, setScreen] = useState<QuizScreen>('lobby');
  const [typeFilter, setTypeFilter] = useState<QuizTypeFilter>('all');
  const [lengthMode, setLengthMode] = useState<QuizLengthMode>('10');
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);
  const [activeStageId, setActiveStageId] = useState<string | null>(null);
  const completedStagesRaw = useSyncExternalStore(
    subscribeStageProgress,
    getStageProgressSnapshot,
    getStageProgressServerSnapshot
  );
  const completedStages = useMemo(() => {
    try {
      const parsed = JSON.parse(completedStagesRaw) as unknown;
      if (Array.isArray(parsed)) {
        return new Set(parsed.filter((x): x is string => typeof x === 'string'));
      }
    } catch {
      // ignore parse errors
    }
    return new Set<string>();
  }, [completedStagesRaw]);
  const [vocabPreviewTopicId, setVocabPreviewTopicId] = useState<string | null>(
    null
  );

  const markStageCompleted = (stageId: string) => {
    if (completedStages.has(stageId)) return;
    const next = new Set(completedStages);
    next.add(stageId);
    try {
      localStorage.setItem(
        STAGE_PROGRESS_STORAGE_KEY,
        JSON.stringify([...next])
      );
      stageStoreListeners.forEach((cb) => cb());
    } catch {
      // ignore storage errors
    }
  };
  const [vocabPreviewPos, setVocabPreviewPos] = useState<
    'all' | 'verb' | 'noun' | 'adj'
  >('all');
  const [activeDictationLesson, setActiveDictationLesson] =
    useState<DictationVideoLesson | null>(null);
  const [dictationCatFilter, setDictationCatFilter] = useState<
    'all' | DictationVideoCategory
  >('all');
  const [dictationDurationFilter, setDictationDurationFilter] = useState<
    'all' | 'short' | 'long'
  >('all');

  const parseDurationSec = (label: string): number => {
    const parts = label.split(':').map((n) => Number(n) || 0);
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    return parts[0] ?? 0;
  };

  // Active session state
  const [queue, setQueue] = useState<QuizQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [locked, setLocked] = useState(false);
  const [lastIsCorrect, setLastIsCorrect] = useState<boolean | null>(null);
  const [selectedChoiceIdx, setSelectedChoiceIdx] = useState<number | null>(
    null
  );
  const [missed, setMissed] = useState<MissedItem[]>([]);
  const [typeStats, setTypeStats] = useState<TypeStatsMap>(emptyTypeStats);

  // Arrange state
  const [arrangePool, setArrangePool] = useState<TokenItem[]>([]);
  const [arrangePicked, setArrangePicked] = useState<number[]>([]);
  const [arrangeFuriganaMode, setArrangeFuriganaMode] = useState(false);
  const [arrangeRevealedIds, setArrangeRevealedIds] = useState<Set<number>>(
    () => new Set()
  );

  // Dialog state
  const [dialogBank, setDialogBank] = useState<TokenItem[]>([]);
  const [dialogSlots, setDialogSlots] = useState<
    [number | null, number | null, number | null]
  >([null, null, null]);
  const [dialogActiveSlot, setDialogActiveSlot] = useState(0);
  const [dialogShowFurigana, setDialogShowFurigana] = useState(false);
  const [dialogShowTranslation, setDialogShowTranslation] = useState(false);

  // Reading (Cerita) state
  const [readingAnswers, setReadingAnswers] = useState<
    [number | null, number | null, number | null]
  >([null, null, null]);
  const [readingShowFurigana, setReadingShowFurigana] = useState(false);
  const [readingShowTranslation, setReadingShowTranslation] = useState(false);

  // Image (Gambar JLPT) state
  const [imageShowFurigana, setImageShowFurigana] = useState(false);
  const [imageShowTranslation, setImageShowTranslation] = useState(false);

  // Listening (聴解 JLPT) state
  const [listeningShowTranscript, setListeningShowTranscript] = useState(false);
  const [listeningShowFurigana, setListeningShowFurigana] = useState(false);
  const [listeningShowTranslation, setListeningShowTranslation] =
    useState(false);

  const currentQuestion = queue[idx] ?? null;

  const prepareQuestionState = (q: QuizQuestion | undefined) => {
    setLocked(false);
    setLastIsCorrect(null);
    setSelectedChoiceIdx(null);

    if (!q) return;

    if (q.type === 'arrange') {
      setArrangePool(
        shuffleArray(q.tokens.map((text, i) => ({ id: i, text })))
      );
      setArrangePicked([]);
      setArrangeFuriganaMode(false);
      setArrangeRevealedIds(new Set());
    } else if (q.type === 'dialog') {
      const rawBank = [...q.answers, ...q.distractors].map((text, i) => ({
        id: i,
        text,
      }));
      setDialogBank(shuffleArray(rawBank));
      setDialogSlots([null, null, null]);
      setDialogActiveSlot(0);
    } else if (q.type === 'reading') {
      setReadingAnswers([null, null, null]);
    } else if (
      q.type === 'listening_v4' ||
      q.type === 'listening_visual'
    ) {
      setListeningShowTranscript(false);
    }
  };

  const startDictationLesson = (lesson: DictationVideoLesson) => {
    setActiveDictationLesson(lesson);
    setScreen('dictation');
  };

  const buildBalancedSessionQueue = (
    pool: QuizQuestion[],
    isAllFilter: boolean,
    mode: QuizLengthMode
  ): QuizQuestion[] => {
    if (mode !== '10') return shuffleArray(pool);
    if (!isAllFilter) return shuffleArray(pool).slice(0, 10);

    const byType = new Map<QuizQuestionType, QuizQuestion[]>();
    for (const q of pool) {
      const arr = byType.get(q.type) ?? [];
      arr.push(q);
      byType.set(q.type, arr);
    }

    if (byType.size >= 4) {
      const picked: QuizQuestion[] = [];
      const leftovers: QuizQuestion[] = [];
      for (const [, list] of byType) {
        const s = shuffleArray(list);
        picked.push(s[0]);
        leftovers.push(...s.slice(1));
      }
      const need = Math.max(0, 10 - picked.length);
      return shuffleArray([
        ...picked,
        ...shuffleArray(leftovers).slice(0, need),
      ]).slice(0, 10);
    }

    return shuffleArray(pool).slice(0, 10);
  };

  const startTopicQuiz = (topicId: string) => {
    setActiveTopicId(topicId);
    setActiveStageId(null);
    let pool: QuizQuestion[] = [];
    if (topicId === 'all') {
      pool = topicGroups.flatMap((g) => buildQuestionsForTopic(g, typeFilter));
    } else {
      const grp = topicGroups.find((g) => g.id === topicId);
      if (!grp) return;
      pool = buildQuestionsForTopic(grp, typeFilter);
    }
    if (pool.length === 0) return;

    const nextQueue = buildBalancedSessionQueue(
      pool,
      typeFilter === 'all',
      lengthMode
    );
    setQueue(nextQueue);
    setIdx(0);
    setScore(0);
    setMissed([]);
    setTypeStats(emptyTypeStats());
    prepareQuestionState(nextQueue[0]);
    setScreen('active');
  };

  const openUnitStages = (unitId: string) => {
    setSelectedUnitId(unitId);
    setActiveTopicId(unitId);
    setScreen('unit_stages');
  };

  const startStageQuiz = (unit: QuizTopicGroup, stage: QuizStage) => {
    const pool = buildQuestionsForStage(unit, stage, typeFilter);
    if (pool.length === 0) return;
    setSelectedUnitId(unit.id);
    setActiveTopicId(unit.id);
    setActiveStageId(stage.id);
    const nextQueue = buildBalancedSessionQueue(
      pool,
      typeFilter === 'all',
      lengthMode
    );
    setQueue(nextQueue);
    setIdx(0);
    setScore(0);
    setMissed([]);
    setTypeStats(emptyTypeStats());
    prepareQuestionState(nextQueue[0]);
    setScreen('active');
  };

  const recordOutcome = (
    q: QuizQuestion,
    isCorrect: boolean,
    userAnswer: string
  ) => {
    setLocked(true);
    setLastIsCorrect(isCorrect);
    setTypeStats((prev) => ({
      ...prev,
      [q.type]: {
        total: prev[q.type].total + 1,
        correct: prev[q.type].correct + (isCorrect ? 1 : 0),
      },
    }));
    if (isCorrect) {
      setScore((s) => s + 1);
    } else {
      setMissed((prev) => [...prev, { q, userAnswer }]);
    }
    if (q.type === 'dialog') {
      speakDialog(buildDialogSpeechPayload(q));
    } else if (
      q.type !== 'reading' &&
      q.type !== 'listening_v4' &&
      q.type !== 'listening_visual'
    ) {
      speakJP(q.fullJp);
    }
  };

  const handleChoiceAnswer = (choiceIdx: number) => {
    if (locked || !currentQuestion) return;
    if (
      currentQuestion.type !== 'vocab' &&
      currentQuestion.type !== 'furigana' &&
      currentQuestion.type !== 'grammar' &&
      currentQuestion.type !== 'image' &&
      currentQuestion.type !== 'listening_v4' &&
      currentQuestion.type !== 'listening_visual'
    ) {
      return;
    }
    setSelectedChoiceIdx(choiceIdx);
    const isCorrect = choiceIdx === currentQuestion.answerIdx;
    recordOutcome(currentQuestion, isCorrect, currentQuestion.options[choiceIdx]);
  };

  // Arrange handlers
  const toggleArrangeChipFurigana = (tokenId: number) => {
    setArrangeRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(tokenId)) next.delete(tokenId);
      else next.add(tokenId);
      return next;
    });
  };

  const handlePickArrangeToken = (poolIdx: number) => {
    if (locked) return;
    const tok = arrangePool[poolIdx];
    if (!tok) return;
    if (arrangeFuriganaMode && hasKanji(tok.text)) {
      toggleArrangeChipFurigana(tok.id);
      return;
    }
    if (!arrangePicked.includes(poolIdx)) {
      setArrangePicked((prev) => [...prev, poolIdx]);
    }
  };

  const handleRemoveArrangeToken = (slotPos: number) => {
    if (locked) return;
    const poolIdx = arrangePicked[slotPos];
    const tok = arrangePool[poolIdx];
    if (arrangeFuriganaMode && tok && hasKanji(tok.text)) {
      toggleArrangeChipFurigana(tok.id);
      return;
    }
    setArrangePicked((prev) => prev.filter((_, i) => i !== slotPos));
  };

  const handleSubmitArrange = () => {
    if (locked || !currentQuestion || currentQuestion.type !== 'arrange') return;
    if (arrangePicked.length < currentQuestion.tokens.length) return;
    const userSentence = arrangePicked
      .map((i) => arrangePool[i].text)
      .join('');
    const isCorrect = currentQuestion.validSentences.includes(userSentence);
    recordOutcome(currentQuestion, isCorrect, userSentence);
  };

  // Dialog handlers
  const handleSelectDialogBlank = (slotIdx: number) => {
    if (locked) return;
    setDialogSlots((prev) => {
      if (prev[slotIdx] === null) return prev;
      const next: [number | null, number | null, number | null] = [...prev];
      next[slotIdx] = null;
      return next;
    });
    setDialogActiveSlot(slotIdx);
  };

  const handlePickDialogToken = (bankId: number) => {
    if (locked) return;
    const next: [number | null, number | null, number | null] = [...dialogSlots];
    let targetSlot = dialogActiveSlot;
    if (next[targetSlot] !== null) {
      const firstEmpty = next.findIndex((x) => x === null);
      if (firstEmpty !== -1) targetSlot = firstEmpty;
    }
    next[targetSlot] = bankId;
    setDialogSlots(next);
    const nextEmpty = next.findIndex((x) => x === null);
    if (nextEmpty !== -1) setDialogActiveSlot(nextEmpty);
  };

  const handleUndoDialogToken = () => {
    if (locked) return;
    const next: [number | null, number | null, number | null] = [...dialogSlots];
    for (let i = 2; i >= 0; i--) {
      if (next[i] !== null) {
        next[i] = null;
        setDialogSlots(next);
        setDialogActiveSlot(i);
        break;
      }
    }
  };

  const handleSubmitDialog = () => {
    if (locked || !currentQuestion || currentQuestion.type !== 'dialog') return;
    if (dialogSlots.some((x) => x === null)) return;
    const userAnswers = dialogSlots.map((id) => {
      const tok = dialogBank.find((t) => t.id === id);
      return tok ? tok.text : '';
    });
    const isCorrect = userAnswers.every(
      (ans, i) => ans === currentQuestion.answers[i]
    );
    recordOutcome(
      currentQuestion,
      isCorrect,
      userAnswers.map((a, i) => `(${i + 1}) ${a}`).join(', ')
    );
  };

  // Reading handlers
  const handleSelectReadingOption = (subIdx: number, optIdx: number) => {
    if (locked || !currentQuestion || currentQuestion.type !== 'reading') return;
    setReadingAnswers((prev) => {
      const next: [number | null, number | null, number | null] = [...prev];
      next[subIdx] = optIdx;
      return next;
    });
  };

  const handleSubmitReading = () => {
    if (locked || !currentQuestion || currentQuestion.type !== 'reading') return;
    if (readingAnswers.some((x) => x === null)) return;
    const correctCount = currentQuestion.questions.reduce(
      (acc, sq, i) => acc + (readingAnswers[i] === sq.answerIdx ? 1 : 0),
      0
    );
    const isCorrect = correctCount === currentQuestion.questions.length;
    const summary = readingAnswers
      .map((ansIdx, i) => {
        const letter = ansIdx !== null ? String.fromCharCode(65 + ansIdx) : '-';
        const right = ansIdx === currentQuestion.questions[i].answerIdx;
        return `(${i + 1}) ${letter}${right ? '✓' : '✗'}`;
      })
      .join(', ');
    recordOutcome(
      currentQuestion,
      isCorrect,
      `Benar ${correctCount}/3 • ${summary}`
    );
  };

  const handleNextQuestion = () => {
    const nextIdx = idx + 1;
    if (nextIdx >= queue.length) {
      if (activeStageId) {
        markStageCompleted(activeStageId);
      }
      setScreen('result');
    } else {
      setIdx(nextIdx);
      prepareQuestionState(queue[nextIdx]);
    }
  };

  // Lobby counts
  const availableTypes = useMemo(() => {
    const counts: Record<QuizQuestionType, number> = {
      vocab: 0,
      furigana: 0,
      grammar: 0,
      arrange: 0,
      dialog: 0,
      reading: 0,
      image: 0,
      listening_v4: 0,
      listening_visual: 0,
    };
    for (const g of topicGroups) {
      counts.vocab += g.vocabItems ? g.vocabItems.length : 0;
      counts.furigana += g.furigana.length;
      counts.grammar += g.grammar.length;
      counts.arrange += g.arrange.length;
      counts.dialog += g.dialog.length;
      counts.reading += g.reading.length;
      counts.image += g.image.length;
      counts.listening_v4 += g.listeningV4.length;
      counts.listening_visual += g.listeningVisual ? g.listeningVisual.length : 0;
    }
    return counts;
  }, [topicGroups]);

  const vocabPreviewTopic = useMemo(
    () => topicGroups.find((g) => g.id === vocabPreviewTopicId) ?? null,
    [topicGroups, vocabPreviewTopicId]
  );

  const allFilteredCount = useMemo(
    () =>
      topicGroups.reduce(
        (sum, g) => sum + buildQuestionsForTopic(g, typeFilter).length,
        0
      ),
    [topicGroups, typeFilter]
  );
  const allSessionCount =
    lengthMode === '10' ? Math.min(10, allFilteredCount) : allFilteredCount;

  const resultTotal = queue.length;
  const resultPct = resultTotal ? Math.round((score / resultTotal) * 100) : 0;
  const activeTopicObj = topicGroups.find((g) => g.id === activeTopicId);
  const selectedUnitObj = topicGroups.find((g) => g.id === selectedUnitId) ?? null;
  const activeStageObj =
    activeTopicObj?.stages?.find((s) => s.id === activeStageId) ?? null;
  const nextStageObj =
    activeTopicObj?.stages && activeStageObj
      ? activeTopicObj.stages.find(
          (s) => s.stageNumber === activeStageObj.stageNumber + 1
        ) ?? null
      : null;

  return (
    <section className="space-y-6">
      {/* LOBBY VIEW */}
      {screen === 'lobby' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigojp-50 text-indigojp-700 text-xs font-bold">
                    {topicGroups.length} Kelompok Topik
                    {showDictation ? ' + 1 Kelompok Video Dictation' : ''}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Latihan Soal Interaktif JLPT {levelLabel}
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  Pilih kelompok topik, tipe soal, serta jumlah soal (10 acak
                  atau full semua). Klik kanji pada soal untuk memunculkan
                  furigana.
                </p>
              </div>

              <div className="inline-flex bg-slate-100 p-1 rounded-xl self-start md:self-center shrink-0">
                <button
                  type="button"
                  onClick={() => setLengthMode('10')}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    lengthMode === '10'
                      ? 'bg-white text-sakura-600 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  🎲 10 Soal Acak
                </button>
                <button
                  type="button"
                  onClick={() => setLengthMode('all')}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    lengthMode === 'all'
                      ? 'bg-white text-sakura-600 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  📚 Full Semua Soal
                </button>
              </div>
            </div>

            {/* Type Filter Pills (Scrollable strip on HP, wrapped on Tablet/Laptop) */}
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Filter Tipe Soal
              </div>
              <div className="flex flex-nowrap md:flex-wrap overflow-x-auto no-scrollbar gap-2 pb-0.5 md:pb-0">
                {(
                  [
                    ['all', '✨ Semua Tipe (Campuran)'],
                    ['vocab', '🗂️ Kosakata (Arti)'],
                    ['furigana', '🔤 1. Tebak Furigana'],
                    ['grammar', '🧩 2. Tata Bahasa (Isian)'],
                    ['arrange', '🧱 3. Susun Kalimat (ID → JP)'],
                    ['dialog', '💬 4. Percakapan (Dialog)'],
                    ['reading', '📖 5. Bacaan Cerita (JLPT)'],
                    ['image', '🖼️ 6. Soal Gambar (JLPT)'],
                    ['listening_v4', '🎧 7. Listening (聴解)'],
                    ['listening_visual', '🎧🖼️ 8. Listening + Gambar'],
                  ] as const
                )
                  .filter(([t]) => t === 'all' || availableTypes[t] > 0)
                  .map(([t, label]) => {
                  const active = typeFilter === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTypeFilter(t)}
                      className={`whitespace-nowrap shrink-0 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                        active
                          ? 'bg-indigojp-700 text-white border-indigojp-700 shadow-2xs'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-indigojp-50 hover:text-indigojp-700'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Topic Cards Grid: 1-col on HP, 2-col on Tablet, 3-col on Laptop, 4-col on Large Screen */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 xl:gap-5">
            {/* Mixed All Topics Card */}
            <div className="bg-gradient-to-br from-indigojp-800 to-indigojp-900 text-white rounded-2xl p-5 xl:p-6 shadow-sm flex flex-col justify-between gap-4 border border-indigojp-700">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 xl:w-11 xl:h-11 rounded-xl bg-white/15 flex items-center justify-center text-xl xl:text-2xl">
                    🎯
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white/15 text-xs font-bold">
                    {allFilteredCount} Soal Tersedia
                  </span>
                </div>
                <h3 className="text-base md:text-lg xl:text-xl font-bold">
                  Semua Topik (Campuran)
                </h3>
                <p className="text-xs sm:text-sm xl:text-[15px] text-indigojp-200">
                  Latihan acak lintas {topicGroups.length} kelompok kosakata &amp;
                  tata bahasa {levelLabel}.
                </p>
              </div>
              <button
                type="button"
                disabled={allSessionCount === 0}
                onClick={() => startTopicQuiz('all')}
                className="w-full py-2.5 xl:py-3 px-4 rounded-xl bg-sakura-600 hover:bg-sakura-500 disabled:opacity-50 text-white text-xs sm:text-sm xl:text-base font-semibold transition-colors shadow-sm cursor-pointer"
              >
                Mulai ({allSessionCount} Soal) →
              </button>
            </div>

            {topicGroups.map((g) => {
              const avail = buildQuestionsForTopic(g, typeFilter).length;
              const sessionCount =
                lengthMode === '10' ? Math.min(10, avail) : avail;
              const vocabItems = g.vocabItems ?? [];
              const verbCount = vocabItems.filter((v) => v.pos === 'verb').length;
              const nounCount = vocabItems.filter((v) => v.pos === 'noun').length;
              const adjCount = vocabItems.filter((v) => v.pos === 'adj').length;
              const unitStages = g.stages ?? [];
              const hasStages = unitStages.length > 0;
              const doneStageCount = hasStages
                ? unitStages.filter((s) => completedStages.has(s.id)).length
                : 0;
              return (
                <div
                  key={g.id}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-indigojp-300 p-5 xl:p-6 shadow-sm flex flex-col justify-between gap-4 transition-all"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-10 h-10 xl:w-11 xl:h-11 rounded-xl bg-indigojp-50 flex items-center justify-center text-xl xl:text-2xl shrink-0">
                          {g.icon}
                        </span>
                        {g.unitLabel && (
                          <span className="px-2.5 py-0.5 rounded-full bg-sakura-50 text-sakura-700 border border-sakura-100 text-[11px] font-bold">
                            {g.unitLabel}
                          </span>
                        )}
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold shrink-0">
                        {hasStages
                          ? `${unitStages.length} Tahap • ${avail} Soal`
                          : `${avail} Soal`}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-base md:text-lg xl:text-xl font-bold text-slate-900 leading-snug">
                        {g.title}
                      </h3>
                      {g.subtitle && (
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                          {g.subtitle}
                        </p>
                      )}
                    </div>
                    {hasStages && (
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                          <span>Progres Tahapan</span>
                          <span className="text-emerald-700 font-bold">
                            {doneStageCount} / {unitStages.length} Selesai
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-500 to-indigojp-600 rounded-full transition-all"
                            style={{
                              width: `${Math.round(
                                (doneStageCount / unitStages.length) * 100
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    )}
                    {vocabItems.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-[11px] font-semibold">
                        <span className="px-2 py-0.5 rounded-md bg-indigojp-50 text-indigojp-700 border border-indigojp-100">
                          ⚡ {verbCount} KK
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-100">
                          🏷️ {nounCount} KB
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-sakura-50 text-sakura-700 border border-sakura-100">
                          ✨ {adjCount} KS
                        </span>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-1.5 text-xs text-slate-500">
                      {vocabItems.length > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100">
                          🗂️ {vocabItems.length}
                        </span>
                      )}
                      {g.furigana.length > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100">
                          🔤 {g.furigana.length}
                        </span>
                      )}
                      {g.grammar.length > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100">
                          🧩 {g.grammar.length}
                        </span>
                      )}
                      {g.arrange.length > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100">
                          🧱 {g.arrange.length}
                        </span>
                      )}
                      {g.dialog.length > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100">
                          💬 {g.dialog.length}
                        </span>
                      )}
                      {g.reading.length > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100">
                          📖 {g.reading.length}
                        </span>
                      )}
                      {g.image.length > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100">
                          🖼️ {g.image.length}
                        </span>
                      )}
                      {g.listeningV4.length > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100">
                          🎧 {g.listeningV4.length}
                        </span>
                      )}
                      {g.listeningVisual && g.listeningVisual.length > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-sakura-50 border border-sakura-100 text-sakura-700 font-semibold">
                          🎧🖼️ {g.listeningVisual.length}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    {vocabItems.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setVocabPreviewTopicId(g.id);
                          setVocabPreviewPos('all');
                        }}
                        className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        📋 Lihat Daftar Kosakata ({vocabItems.length} Kata)
                      </button>
                    )}
                    {hasStages ? (
                      <button
                        type="button"
                        onClick={() => openUnitStages(g.id)}
                        className="w-full py-2.5 xl:py-3 px-4 rounded-xl bg-indigojp-700 hover:bg-indigojp-800 text-white text-xs sm:text-sm xl:text-base font-semibold transition-colors shadow-2xs cursor-pointer"
                      >
                        🗺️ Buka {unitStages.length} Tahapan →
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={sessionCount === 0}
                        onClick={() => startTopicQuiz(g.id)}
                        className="w-full py-2.5 xl:py-3 px-4 rounded-xl bg-indigojp-50 hover:bg-indigojp-700 disabled:opacity-50 text-indigojp-700 hover:text-white text-xs sm:text-sm xl:text-base font-semibold transition-colors cursor-pointer"
                      >
                        Mulai ({sessionCount} Soal) →
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* DEDICATED NEW GROUP: YOUTUBE VIDEO DICTATION */}
          {showDictation && (
          <div className="bg-gradient-to-br from-slate-900 via-indigojp-900 to-indigojp-800 rounded-2xl md:rounded-3xl border border-indigojp-700/80 p-5 sm:p-6 md:p-7 shadow-sm space-y-5 text-white">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-sakura-500/20 border border-sakura-400/40 text-sakura-200 text-xs font-bold">
                    ✨ Kelompok Baru • Khusus Audio/Video Asli
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-indigojp-100 text-xs font-bold">
                    {DICTATION_VIDEO_LESSONS.length} Video Tersedia
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold flex items-center gap-2">
                  <span>🎬</span>
                  <span>Video Dictation (YouTube N5)</span>
                </h3>
                <p className="text-xs sm:text-sm text-indigojp-200 max-w-3xl">
                  Latihan menyimak dari video YouTube bahasa Jepang level N5
                  (vlog, podcast, listening). Video akan otomatis jeda di setiap
                  kalimat, lalu kamu menyusun opsi kata yang diucapkan!
                </p>
              </div>

              {/* Category & Duration Filter Pills for Dictation Videos */}
              <div className="flex flex-col sm:items-end gap-2 shrink-0">
                <div className="flex flex-nowrap md:flex-wrap overflow-x-auto no-scrollbar gap-1.5 pb-0.5 md:pb-0">
                  {(
                    [
                      ['all', '✨ Semua'],
                      ['listening', '🎧 Listening'],
                      ['vlog', '📹 Vlog'],
                      ['podcast', '🎙️ Podcast'],
                      ['conversation', '💬 Percakapan'],
                    ] as const
                  ).map(([catKey, label]) => {
                    const active = dictationCatFilter === catKey;
                    const count =
                      catKey === 'all'
                        ? DICTATION_VIDEO_LESSONS.length
                        : DICTATION_VIDEO_LESSONS.filter(
                            (v) => v.category === catKey
                          ).length;
                    return (
                      <button
                        key={catKey}
                        type="button"
                        onClick={() => setDictationCatFilter(catKey)}
                        className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'bg-sakura-600 text-white border-sakura-500 shadow-2xs'
                            : 'bg-white/10 text-indigojp-100 border-white/15 hover:bg-white/20'
                        }`}
                      >
                        {label} ({count})
                      </button>
                    );
                  })}
                </div>

                <div className="inline-flex bg-white/10 border border-white/15 p-0.5 rounded-xl self-start sm:self-end text-[11px] font-semibold">
                  {(
                    [
                      ['all', '⏱️ Semua Durasi'],
                      ['short', '⚡ < 30 Menit'],
                      ['long', '🔥 30+ Menit'],
                    ] as const
                  ).map(([durKey, label]) => {
                    const active = dictationDurationFilter === durKey;
                    const count =
                      durKey === 'all'
                        ? DICTATION_VIDEO_LESSONS.length
                        : DICTATION_VIDEO_LESSONS.filter((v) => {
                            const sec = parseDurationSec(v.durationLabel);
                            return durKey === 'long' ? sec >= 1800 : sec < 1800;
                          }).length;
                    return (
                      <button
                        key={durKey}
                        type="button"
                        onClick={() => setDictationDurationFilter(durKey)}
                        className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                          active
                            ? 'bg-white text-indigojp-900 shadow-2xs'
                            : 'text-indigojp-100 hover:bg-white/10'
                        }`}
                      >
                        {label} ({count})
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {DICTATION_VIDEO_LESSONS.filter((lesson) => {
                const matchCat =
                  dictationCatFilter === 'all' ||
                  lesson.category === dictationCatFilter;
                const sec = parseDurationSec(lesson.durationLabel);
                const matchDur =
                  dictationDurationFilter === 'all' ||
                  (dictationDurationFilter === 'long'
                    ? sec >= 1800
                    : sec < 1800);
                return matchCat && matchDur;
              }).map((lesson) => {
                const cat = DICTATION_CATEGORY_META[lesson.category];
                return (
                  <div
                    key={lesson.id}
                    className="bg-white text-slate-900 rounded-2xl overflow-hidden border border-white/15 shadow-sm flex flex-col justify-between transition-transform hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="relative aspect-video bg-slate-900 overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`https://i.ytimg.com/vi/${lesson.youtubeId}/hqdefault.jpg`}
                          alt={lesson.title}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-slate-950/80 text-white text-[11px] font-bold backdrop-blur-xs">
                          {cat.icon} {cat.label}
                        </span>
                        <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-slate-950/85 text-white text-[11px] font-mono font-bold">
                          {lesson.durationLabel}
                        </span>
                      </div>

                      <div className="p-4 sm:p-5 space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-indigojp-700 truncate">
                            📺 {lesson.channel}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-sakura-50 text-sakura-700 font-bold shrink-0">
                            {lesson.sentences.length} Kalimat
                          </span>
                        </div>
                        <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                          {lesson.title}
                        </h4>
                        <p className="text-xs text-slate-600 line-clamp-3">
                          {lesson.descriptionId}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 sm:px-5 pb-4 sm:pb-5">
                      <button
                        type="button"
                        onClick={() => startDictationLesson(lesson)}
                        className="w-full py-2.5 px-4 rounded-xl bg-sakura-600 hover:bg-sakura-700 text-white text-xs sm:text-sm font-semibold transition-colors shadow-2xs cursor-pointer"
                      >
                        ▶ Mulai Dictation ({lesson.sentences.length} Kalimat)
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          )}
        </div>
      )}

      {/* DUOLINGO-STYLE 10 STAGES VIEW PER UNIT */}
      {screen === 'unit_stages' &&
        selectedUnitObj &&
        selectedUnitObj.stages && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setScreen('lobby')}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      ← Semua Unit
                    </button>
                    {selectedUnitObj.unitLabel && (
                      <span className="px-2.5 py-0.5 rounded-full bg-sakura-50 text-sakura-700 border border-sakura-100 text-xs font-bold">
                        {selectedUnitObj.unitLabel}
                      </span>
                    )}
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                      {
                        selectedUnitObj.stages.filter((s) =>
                          completedStages.has(s.id)
                        ).length
                      }{' '}
                      / {selectedUnitObj.stages.length} Tahap Selesai
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <span>{selectedUnitObj.icon}</span>
                    <span>{selectedUnitObj.title}</span>
                  </h2>
                  {selectedUnitObj.subtitle && (
                    <p className="text-sm text-slate-600">
                      {selectedUnitObj.subtitle}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 self-start md:self-center shrink-0">
                  {selectedUnitObj.vocabItems &&
                    selectedUnitObj.vocabItems.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setVocabPreviewTopicId(selectedUnitObj.id);
                          setVocabPreviewPos('all');
                        }}
                        className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                      >
                        📋 Kosakata Unit ({selectedUnitObj.vocabItems.length})
                      </button>
                    )}
                  <button
                    type="button"
                    onClick={() => startTopicQuiz(selectedUnitObj.id)}
                    className="px-3.5 py-2 rounded-xl bg-sakura-600 hover:bg-sakura-700 text-white text-xs sm:text-sm font-semibold transition-colors shadow-2xs cursor-pointer"
                  >
                    🎲 Campuran Seluruh Unit
                  </button>
                </div>
              </div>

              {/* Filter & Length Controls for Stage */}
              <div className="pt-3 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex flex-nowrap md:flex-wrap overflow-x-auto no-scrollbar gap-1.5 pb-0.5 md:pb-0">
                  {(
                    [
                      ['all', '✨ Semua Tipe'],
                      ['vocab', '🗂️ Kosakata'],
                      ['furigana', '🔤 Furigana'],
                      ['grammar', '🧩 Tata Bahasa'],
                      ['arrange', '🧱 Susun'],
                      ['dialog', '💬 Dialog'],
                      ['reading', '📖 Cerita'],
                      ['image', '🖼️ Gambar'],
                      ['listening_v4', '🎧 Listening (eleven_v4)'],
                      ['listening_visual', '🎧🖼️ Listen + Gambar'],
                    ] as const
                  )
                    .filter(([t]) => t === 'all' || availableTypes[t] > 0)
                    .map(([t, label]) => {
                    const active = typeFilter === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTypeFilter(t)}
                        className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'bg-indigojp-700 text-white border-indigojp-700 shadow-2xs'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-indigojp-50 hover:text-indigojp-700'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                <div className="inline-flex bg-slate-100 p-1 rounded-xl self-start lg:self-center shrink-0">
                  <button
                    type="button"
                    onClick={() => setLengthMode('10')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      lengthMode === '10'
                        ? 'bg-white text-sakura-600 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    🎲 10 Soal Acak
                  </button>
                  <button
                    type="button"
                    onClick={() => setLengthMode('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      lengthMode === 'all'
                        ? 'bg-white text-sakura-600 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    📚 Full Tahap
                  </button>
                </div>
              </div>
            </div>

            {/* 10 Stage Path Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedUnitObj.stages.map((stage) => {
                const isDone = completedStages.has(stage.id);
                const availCount = buildQuestionsForStage(
                  selectedUnitObj,
                  stage,
                  typeFilter
                ).length;
                const sessionCount =
                  lengthMode === '10'
                    ? Math.min(10, availCount)
                    : availCount;
                return (
                  <div
                    key={stage.id}
                    className={`rounded-2xl border p-5 shadow-sm flex flex-col justify-between gap-4 transition-all ${
                      isDone
                        ? 'bg-emerald-50/40 border-emerald-200 hover:border-emerald-300'
                        : 'bg-white border-slate-200 hover:border-indigojp-300'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-11 h-11 rounded-2xl font-bold text-base flex items-center justify-center shrink-0 shadow-2xs ${
                              isDone
                                ? 'bg-emerald-600 text-white'
                                : 'bg-gradient-to-br from-indigojp-600 to-indigojp-800 text-white'
                            }`}
                          >
                            {isDone ? '✓' : stage.stageNumber}
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-indigojp-600">
                                Tahap {stage.stageNumber} / 10
                              </span>
                              {isDone && (
                                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                                  Selesai
                                </span>
                              )}
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                              {stage.title}
                            </h3>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold shrink-0">
                          {availCount} Soal
                        </span>
                      </div>

                      {/* Stage Vocabulary Chips */}
                      <div className="space-y-1.5">
                        <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                          Kosakata Tahap Ini ({stage.vocabItems.length} kata)
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {stage.vocabItems.map((v, vIdx) => (
                            <span
                              key={`${stage.id}-v-${vIdx}`}
                              title={`${v.w}${v.r ? ` (${v.r})` : ''} — ${v.m}`}
                              className={`px-2 py-0.5 rounded-lg text-xs font-jp font-semibold border ${
                                v.pos === 'verb'
                                  ? 'bg-indigojp-50/70 text-indigojp-800 border-indigojp-100'
                                  : v.pos === 'adj'
                                    ? 'bg-sakura-50/70 text-sakura-800 border-sakura-100'
                                    : 'bg-amber-50/70 text-amber-900 border-amber-100'
                              }`}
                            >
                              {v.w}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Active Question Type Counts */}
                      <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-600">
                        {stage.vocabItems.length > 0 && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100">
                            🗂️ {stage.vocabItems.length}
                          </span>
                        )}
                        {stage.furigana.length > 0 && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100">
                            🔤 {stage.furigana.length}
                          </span>
                        )}
                        {stage.grammar.length > 0 && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100">
                            🧩 {stage.grammar.length}
                          </span>
                        )}
                        {stage.arrange.length > 0 && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100">
                            🧱 {stage.arrange.length}
                          </span>
                        )}
                        {stage.dialog.length > 0 && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100">
                            💬 {stage.dialog.length}
                          </span>
                        )}
                        {stage.reading.length > 0 && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100">
                            📖 {stage.reading.length}
                          </span>
                        )}
                        {stage.image.length > 0 && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100">
                            🖼️ {stage.image.length}
                          </span>
                        )}
                        {stage.listeningV4.length > 0 && (
                          <span className="px-2 py-0.5 rounded-md bg-indigojp-50 border border-indigojp-100 text-indigojp-700 font-semibold">
                            🎧 {stage.listeningV4.length} (v4)
                          </span>
                        )}
                        {stage.listeningVisual &&
                          stage.listeningVisual.length > 0 && (
                            <span className="px-2 py-0.5 rounded-md bg-sakura-50 border border-sakura-100 text-sakura-700 font-semibold">
                              🎧🖼️ {stage.listeningVisual.length}
                            </span>
                          )}
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={sessionCount === 0}
                      onClick={() => startStageQuiz(selectedUnitObj, stage)}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50 ${
                        isDone
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          : 'bg-indigojp-50 hover:bg-indigojp-700 text-indigojp-700 hover:text-white'
                      }`}
                    >
                      {isDone
                        ? `↺ Latih Ulang Tahap ${stage.stageNumber} (${sessionCount} Soal)`
                        : `▶ Mulai Tahap ${stage.stageNumber} (${sessionCount} Soal) →`}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      {/* YOUTUBE DICTATION RUNNER */}
      {screen === 'dictation' && activeDictationLesson && (
        <DictationQuizRunner
          key={activeDictationLesson.id}
          lesson={activeDictationLesson}
          onExit={() => setScreen('lobby')}
          speakJP={speakJP}
        />
      )}

      {/* ACTIVE QUIZ RUNNER */}
      {screen === 'active' && currentQuestion && (
        <div className="w-full md:max-w-3xl lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto space-y-5 xl:space-y-6">
          <div className="bg-white rounded-2xl md:rounded-3xl border border-slate-200 p-5 sm:p-6 md:p-8 xl:p-10 2xl:p-11 shadow-sm space-y-5 md:space-y-6 xl:space-y-7">
            {/* Top Status Row */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3.5 border-b border-slate-100">
              <button
                type="button"
                onClick={() =>
                  setScreen(activeStageId && selectedUnitObj ? 'unit_stages' : 'lobby')
                }
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm xl:text-base font-semibold transition-colors cursor-pointer"
              >
                {activeStageId && selectedUnitObj ? '← Daftar Tahapan' : '← Pilih Topik'}
              </button>
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm xl:text-base">
                <span className="px-3 py-1 rounded-full bg-indigojp-50 text-indigojp-700 font-bold">
                  {currentQuestion.topicTitle}
                </span>
                <span className="px-3 py-1 rounded-full bg-sakura-50 text-sakura-700 font-bold">
                  {QUIZ_TYPE_META[currentQuestion.type].label}
                </span>
                <span className="px-3 py-1 rounded-xl bg-slate-100 text-slate-700 font-bold">
                  Soal {idx + 1} / {queue.length}
                </span>
                <span className="px-3 py-1 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                  Skor: {score}
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigojp-600 to-sakura-600 rounded-full transition-all duration-300"
                style={{
                  width: `${
                    queue.length ? Math.round((idx / queue.length) * 100) : 0
                  }%`,
                }}
              />
            </div>

            {/* Interactive Furigana Tip */}
            <div className="flex items-center justify-between gap-2 text-xs sm:text-sm xl:text-[15px] text-slate-500 bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5">
              <span>
                💡 Ketuk kosakata berkanji (bergaris titik) untuk
                memunculkan/menyembunyikan furigana kecil.
              </span>
            </div>

            {/* TYPE 0: VOCABULARY DRILL (JP -> ID / ID -> JP) */}
            {currentQuestion.type === 'vocab' && (
              <div key={currentQuestion.uid} className="space-y-5 md:space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm sm:text-base md:text-lg xl:text-xl font-semibold text-slate-500">
                    {currentQuestion.direction === 'jp2id'
                      ? 'Pilih arti bahasa Indonesia yang tepat untuk kosakata berikut:'
                      : 'Pilih kosakata bahasa Jepang yang tepat untuk arti berikut:'}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-indigojp-50 text-indigojp-700 border border-indigojp-100 text-xs font-bold">
                      {currentQuestion.pos === 'verb'
                        ? '⚡ Kata Kerja'
                        : currentQuestion.pos === 'adj'
                          ? '✨ Kata Sifat'
                          : '🏷️ Kata Benda'}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">
                      {currentQuestion.direction === 'jp2id'
                        ? 'JP → ID'
                        : 'ID → JP'}
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-8 xl:p-10 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-3">
                  {currentQuestion.direction === 'jp2id' ? (
                    <>
                      <div className="font-jp text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 leading-snug">
                        <FuriganaText text={currentQuestion.promptText} />
                      </div>
                      {currentQuestion.promptReading && (
                        <div className="font-jp text-sm sm:text-base text-slate-500">
                          {currentQuestion.promptReading}
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => speakJP(currentQuestion.fullJp)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white hover:bg-indigojp-50 border border-slate-200 text-indigojp-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                      >
                        🔊 Dengar Pelafalan
                      </button>
                    </>
                  ) : (
                    <div className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 leading-snug">
                      “{currentQuestion.promptText}”
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 xl:gap-5">
                  {currentQuestion.options.map((opt, optIdx) => {
                    let style =
                      'border-slate-200 bg-white hover:bg-indigojp-50 hover:border-indigojp-300 text-slate-800';
                    if (locked) {
                      if (optIdx === currentQuestion.answerIdx) {
                        style =
                          'border-emerald-500 bg-emerald-50 text-emerald-800';
                      } else if (
                        optIdx === selectedChoiceIdx &&
                        !lastIsCorrect
                      ) {
                        style = 'border-sakura-500 bg-sakura-50 text-sakura-700';
                      }
                    }
                    const optReading = currentQuestion.optionReadings?.[optIdx];
                    return (
                      <button
                        key={`${currentQuestion.uid}-vopt-${optIdx}`}
                        type="button"
                        disabled={locked}
                        onClick={() => handleChoiceAnswer(optIdx)}
                        className={`py-4 md:py-5 px-5 md:px-6 rounded-2xl border-2 transition-all text-left flex items-center gap-3.5 cursor-pointer disabled:cursor-default ${style}`}
                      >
                        <span className="w-8 h-8 md:w-9 md:h-9 rounded-xl bg-slate-100 text-slate-600 text-sm md:text-base font-sans font-bold flex items-center justify-center shrink-0">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <div className="min-w-0">
                          <div
                            className={
                              currentQuestion.direction === 'id2jp'
                                ? 'font-jp font-bold text-lg sm:text-xl md:text-2xl'
                                : 'font-semibold text-sm sm:text-base md:text-lg'
                            }
                          >
                            {currentQuestion.direction === 'id2jp' ? (
                              <FuriganaText text={opt} />
                            ) : (
                              opt
                            )}
                          </div>
                          {currentQuestion.direction === 'id2jp' &&
                            optReading && (
                              <div className="font-jp text-xs sm:text-sm text-slate-500 mt-0.5">
                                {optReading}
                              </div>
                            )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TYPE 1 & 2: FURIGANA / GRAMMAR */}
            {(currentQuestion.type === 'furigana' ||
              currentQuestion.type === 'grammar') && (
              <div key={currentQuestion.uid} className="space-y-5 md:space-y-6">
                <p className="text-sm sm:text-base md:text-lg xl:text-xl font-semibold text-slate-500">
                  {currentQuestion.type === 'furigana'
                    ? 'Pilih cara baca (furigana) yang tepat untuk kata bergaris bawah:'
                    : 'Pilih partikel / bentuk tata bahasa yang tepat untuk melengkapi kalimat:'}
                </p>
                <div className="p-6 md:p-8 xl:p-10 2xl:p-12 rounded-2xl bg-slate-50 border border-slate-200 font-jp text-2xl sm:text-3xl md:text-3xl xl:text-4xl 2xl:text-[42px] font-bold text-slate-900 leading-loose text-center">
                  <FuriganaText
                    text={currentQuestion.promptHtml}
                    skipUnderlined={currentQuestion.type === 'furigana'}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 xl:gap-5">
                  {currentQuestion.options.map((opt, optIdx) => {
                    let style =
                      'border-slate-200 bg-white hover:bg-indigojp-50 hover:border-indigojp-300 text-slate-800';
                    if (locked) {
                      if (optIdx === currentQuestion.answerIdx) {
                        style =
                          'border-emerald-500 bg-emerald-50 text-emerald-800';
                      } else if (
                        optIdx === selectedChoiceIdx &&
                        !lastIsCorrect
                      ) {
                        style = 'border-sakura-500 bg-sakura-50 text-sakura-700';
                      }
                    }
                    return (
                      <button
                        key={`${currentQuestion.uid}-opt-${optIdx}`}
                        type="button"
                        disabled={locked}
                        onClick={() => handleChoiceAnswer(optIdx)}
                        className={`py-4 md:py-5 xl:py-6 px-5 md:px-6 rounded-2xl border-2 font-jp font-bold text-lg sm:text-xl md:text-xl xl:text-2xl 2xl:text-[26px] transition-all text-left flex items-center gap-3.5 cursor-pointer disabled:cursor-default ${style}`}
                      >
                        <span className="w-8 h-8 md:w-9 md:h-9 xl:w-10 xl:h-10 rounded-xl bg-slate-100 text-slate-600 text-sm md:text-base font-sans font-bold flex items-center justify-center shrink-0">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>
                          {currentQuestion.type === 'grammar' ? (
                            <FuriganaText text={opt} />
                          ) : (
                            opt
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TYPE 3: ARRANGE SENTENCE (ID -> JP) */}
            {currentQuestion.type === 'arrange' && (
              <div key={currentQuestion.uid} className="space-y-5 md:space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm sm:text-base md:text-lg xl:text-xl font-semibold text-slate-500">
                    Susun potongan kata Jepang untuk kalimat berikut:
                  </p>
                  <button
                    type="button"
                    onClick={() => setArrangeFuriganaMode((m) => !m)}
                    className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm xl:text-base font-semibold transition-colors cursor-pointer ${
                      arrangeFuriganaMode
                        ? 'bg-sakura-50 text-sakura-700 border-sakura-200'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-indigojp-50'
                    }`}
                  >
                    🔍 Mode Klik Furigana:{' '}
                    {arrangeFuriganaMode ? 'AKTIF' : 'OFF'}
                  </button>
                </div>

                <div className="p-5 sm:p-6 md:p-7 xl:p-8 rounded-2xl bg-indigojp-50/60 border border-indigojp-100 text-center">
                  <span className="block text-xs md:text-sm font-bold uppercase tracking-wider text-indigojp-500 mb-1.5">
                    Bahasa Indonesia
                  </span>
                  <p className="text-lg sm:text-xl md:text-2xl xl:text-3xl font-bold text-slate-900">
                    “{currentQuestion.artiId}”
                  </p>
                </div>

                {/* Answer Construction Slot */}
                <div className="min-h-[88px] md:min-h-[104px] p-4 md:p-5 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-300 flex flex-wrap items-center gap-2.5 md:gap-3">
                  {arrangePicked.length === 0 ? (
                    <span className="text-sm md:text-base xl:text-lg text-slate-400">
                      Ketuk potongan kata di bawah secara berurutan...
                    </span>
                  ) : (
                    arrangePicked.map((poolIdx, slotPos) => {
                      const tok = arrangePool[poolIdx];
                      const showF = arrangeRevealedIds.has(tok.id);
                      return (
                        <div
                          key={`picked-${tok.id}-${slotPos}`}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-indigojp-700 text-white px-4 py-2.5 md:px-5 md:py-3 font-jp font-bold text-base sm:text-lg md:text-xl xl:text-2xl shadow-2xs"
                        >
                          <button
                            type="button"
                            disabled={locked}
                            onClick={() => handleRemoveArrangeToken(slotPos)}
                            className="text-left cursor-pointer disabled:cursor-default"
                          >
                            {showF ? (
                              <FuriganaText
                                text={tok.text}
                                plainOnly
                                forceShow
                              />
                            ) : (
                              tok.text
                            )}
                          </button>
                          {hasKanji(tok.text) && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleArrangeChipFurigana(tok.id);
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
                <div className="flex flex-wrap gap-2.5 md:gap-3 justify-center py-2">
                  {arrangePool.map((tok, poolIdx) => {
                    const used = arrangePicked.includes(poolIdx);
                    const showF = arrangeRevealedIds.has(tok.id);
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
                          onClick={() => handlePickArrangeToken(poolIdx)}
                          className="px-4 py-3 md:px-5 md:py-3.5 font-jp font-bold text-base sm:text-lg md:text-xl xl:text-2xl cursor-pointer disabled:cursor-default"
                        >
                          {showF ? (
                            <FuriganaText
                              text={tok.text}
                              plainOnly
                              forceShow
                            />
                          ) : (
                            tok.text
                          )}
                        </button>
                        {!used && kanjiPresent && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleArrangeChipFurigana(tok.id);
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

                {/* Arrange Action Controls */}
                {!locked && (
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        setArrangePicked((prev) => prev.slice(0, -1))
                      }
                      className="px-5 py-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm md:text-base cursor-pointer"
                    >
                      ↩ Undo
                    </button>
                    <button
                      type="button"
                      onClick={() => setArrangePicked([])}
                      className="px-5 py-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm md:text-base cursor-pointer"
                    >
                      🗑️ Reset
                    </button>
                    <button
                      type="button"
                      disabled={
                        arrangePicked.length < currentQuestion.tokens.length
                      }
                      onClick={handleSubmitArrange}
                      className={`px-6 py-3 rounded-xl font-semibold text-sm md:text-base transition-colors shadow-sm ${
                        arrangePicked.length === currentQuestion.tokens.length
                          ? 'bg-sakura-600 hover:bg-sakura-700 text-white cursor-pointer'
                          : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      ✓ Cek Jawaban
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* TYPE 4: DIALOG FILL-IN-THE-BLANK (PERCAKAPAN) */}
            {currentQuestion.type === 'dialog' && (
              <div key={currentQuestion.uid} className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div>
                    <span className="text-xs sm:text-sm font-bold text-indigojp-600 uppercase tracking-wider">
                      Percakapan
                    </span>
                    <h4 className="text-lg md:text-xl xl:text-2xl font-bold text-slate-900">
                      {currentQuestion.title}
                    </h4>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setDialogShowFurigana((v) => !v)}
                      className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        dialogShowFurigana
                          ? 'bg-indigojp-50 text-indigojp-700 border-indigojp-200'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      ふ Furigana: {dialogShowFurigana ? 'ON' : 'OFF'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDialogShowTranslation((v) => !v)}
                      className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        dialogShowTranslation
                          ? 'bg-sakura-50 text-sakura-700 border-sakura-200'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      🇮🇩 Arti: {dialogShowTranslation ? 'ON' : 'OFF'}
                    </button>
                  </div>
                </div>

                {/* Speaker Voice Legend */}
                {(() => {
                  const dialogSpeakers = pickDialogSpeakerPair(
                    currentQuestion.uid
                  );
                  return (
                    <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200/80 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigojp-50 text-indigojp-700 font-semibold border border-indigojp-100">
                          <span className="w-4 h-4 rounded-full bg-indigojp-700 text-white inline-flex items-center justify-center text-[10px] font-bold">
                            A
                          </span>
                          <span>
                            {dialogSpeakers.A.emoji}{' '}
                            {dialogSpeakers.A.shortLabel}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sakura-50 text-sakura-700 font-semibold border border-sakura-100">
                          <span className="w-4 h-4 rounded-full bg-sakura-600 text-white inline-flex items-center justify-center text-[10px] font-bold">
                            B
                          </span>
                          <span>
                            {dialogSpeakers.B.emoji}{' '}
                            {dialogSpeakers.B.shortLabel}
                          </span>
                        </span>
                      </div>
                      {locked && (
                        <button
                          type="button"
                          onClick={() =>
                            speakDialog(
                              buildDialogSpeechPayload(currentQuestion)
                            )
                          }
                          className="px-2.5 py-1 rounded-lg bg-indigojp-50 hover:bg-indigojp-100 text-indigojp-700 border border-indigojp-200 text-[11px] font-semibold transition-colors cursor-pointer"
                        >
                          🔊 Putar Dialog (2 Suara)
                        </button>
                      )}
                    </div>
                  );
                })()}

                {/* Dialog Bubbles */}
                <div className="space-y-3.5 bg-slate-50/80 border border-slate-200 rounded-2xl p-4 md:p-5 xl:p-6">
                  {currentQuestion.lines.map((line, lineIdx) => {
                    const isA = line.speaker === 'A';
                    const parts = line.jp.split(/(___[123]___)/g);
                    const dialogSpeakers = pickDialogSpeakerPair(
                      currentQuestion.uid
                    );
                    const lineVoice = isA
                      ? dialogSpeakers.A.id
                      : dialogSpeakers.B.id;
                    const hasBlank = /___[123]___/.test(line.jp);
                    const completedLineText = line.jp.replace(
                      /___([123])___/g,
                      (_, idxStr: string) =>
                        currentQuestion.answers[Number(idxStr) - 1] ?? ''
                    );
                    const canPlayLine = locked || !hasBlank;
                    return (
                      <div
                        key={`${currentQuestion.uid}-line-${lineIdx}`}
                        className="flex items-start gap-3 md:gap-3.5"
                      >
                        <span
                          className={`w-9 h-9 md:w-10 md:h-10 rounded-full shrink-0 flex items-center justify-center text-sm font-bold ${
                            isA
                              ? 'bg-indigojp-700 text-white'
                              : 'bg-sakura-600 text-white'
                          }`}
                        >
                          {line.speaker}
                        </span>
                        <div className="flex-1 bg-white rounded-2xl border border-slate-200/80 px-4 py-3.5 md:px-5 md:py-4 shadow-2xs space-y-1.5">
                          <div className="flex items-start justify-between gap-2.5">
                            <div className="font-jp text-base sm:text-lg md:text-xl xl:text-[22px] 2xl:text-2xl font-medium text-slate-900 leading-loose flex-1">
                            {parts.map((part, pIdx) => {
                              const match = part.match(/^___([123])___$/);
                              if (!match) {
                                return (
                                  <FuriganaText
                                    key={`part-${pIdx}`}
                                    text={part}
                                    forceShow={dialogShowFurigana}
                                  />
                                );
                              }
                              const slotIdx = Number(match[1]) - 1;
                              const bankId = dialogSlots[slotIdx];
                              const tok =
                                bankId !== null
                                  ? dialogBank.find((t) => t.id === bankId) ??
                                    null
                                  : null;
                              const isActive =
                                !locked && dialogActiveSlot === slotIdx;

                              let slotStyle =
                                'bg-white border-slate-300 text-slate-400';
                              if (locked && tok) {
                                const right =
                                  tok.text === currentQuestion.answers[slotIdx];
                                slotStyle = right
                                  ? 'bg-emerald-100 border-emerald-500 text-emerald-800'
                                  : 'bg-sakura-100 border-sakura-500 text-sakura-700';
                              } else if (tok) {
                                slotStyle = isActive
                                  ? 'bg-indigojp-700 border-sakura-500 text-white ring-2 ring-sakura-300'
                                  : 'bg-indigojp-700 border-indigojp-700 text-white';
                              } else if (isActive) {
                                slotStyle =
                                  'bg-sakura-50 border-sakura-500 text-sakura-600 ring-2 ring-sakura-200';
                              }

                              return (
                                <button
                                  key={`slot-${slotIdx}`}
                                  type="button"
                                  disabled={locked}
                                  onClick={() =>
                                    handleSelectDialogBlank(slotIdx)
                                  }
                                  className={`inline-flex items-center justify-center min-w-[76px] md:min-w-[88px] mx-1 px-3 py-0.5 rounded-lg border-2 font-jp font-bold text-base sm:text-lg md:text-xl align-baseline transition-all cursor-pointer disabled:cursor-default ${slotStyle}`}
                                >
                                  {tok ? (
                                    <FuriganaText
                                      text={tok.text}
                                      plainOnly
                                      forceShow={dialogShowFurigana}
                                    />
                                  ) : (
                                    `(${slotIdx + 1})`
                                  )}
                                </button>
                              );
                            })}
                            </div>
                            {canPlayLine && (
                              <button
                                type="button"
                                onClick={() =>
                                  speakJP(completedLineText, lineVoice)
                                }
                                title={`Dengar suara pembicara ${line.speaker}`}
                                className="shrink-0 w-8 h-8 md:w-9 md:h-9 rounded-lg bg-slate-50 hover:bg-indigojp-50 text-slate-500 hover:text-indigojp-700 border border-slate-200 flex items-center justify-center text-sm transition-colors cursor-pointer mt-0.5"
                              >
                                🔊
                              </button>
                            )}
                          </div>
                          {dialogShowTranslation && (
                            <div className="text-xs sm:text-sm md:text-base text-slate-500 pt-1.5 border-t border-slate-100">
                              {line.id}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Word Bank */}
                <div className="space-y-2.5">
                  <div className="text-xs sm:text-sm md:text-base font-semibold text-slate-500 text-center">
                    {locked ? (
                      'Pilihan kata percakapan:'
                    ) : (
                      <>
                        Ketuk pilihan jawaban untuk mengisi kotak{' '}
                        <strong>({dialogActiveSlot + 1})</strong>:
                      </>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2.5 md:gap-3 justify-center">
                    {dialogBank.map((tok) => {
                      const used = dialogSlots.includes(tok.id);
                      return (
                        <button
                          key={`dbank-${tok.id}`}
                          type="button"
                          disabled={used || locked}
                          onClick={() => handlePickDialogToken(tok.id)}
                          className={`px-4 py-3 md:px-5 md:py-3.5 rounded-xl border-2 font-jp font-bold text-base sm:text-lg md:text-xl transition-all ${
                            used
                              ? 'border-slate-100 bg-slate-100 text-slate-300 cursor-not-allowed'
                              : 'border-slate-200 bg-white hover:border-indigojp-300 hover:bg-indigojp-50 text-slate-800 shadow-2xs cursor-pointer'
                          }`}
                        >
                          <FuriganaText
                            text={tok.text}
                            plainOnly
                            forceShow={dialogShowFurigana}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {!locked && (
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleUndoDialogToken}
                      className="px-5 py-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm md:text-base cursor-pointer"
                    >
                      ↩ Hapus Terakhir
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDialogSlots([null, null, null]);
                        setDialogActiveSlot(0);
                      }}
                      className="px-5 py-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm md:text-base cursor-pointer"
                    >
                      🗑️ Reset
                    </button>
                    <button
                      type="button"
                      disabled={dialogSlots.some((x) => x === null)}
                      onClick={handleSubmitDialog}
                      className={`px-6 py-3 rounded-xl font-semibold text-sm md:text-base transition-colors shadow-sm ${
                        dialogSlots.every((x) => x !== null)
                          ? 'bg-sakura-600 hover:bg-sakura-700 text-white cursor-pointer'
                          : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      ✓ Cek Jawaban
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* TYPE 5: READING COMPREHENSION STORY (BACAAN CERITA JLPT) */}
            {currentQuestion.type === 'reading' && (
              <div key={currentQuestion.uid} className="space-y-5 xl:space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-xs sm:text-sm font-bold text-indigojp-600 uppercase tracking-wider">
                      Bacaan Cerita (読解 • 3 Soal JLPT)
                    </span>
                    <h4 className="font-jp text-xl sm:text-2xl xl:text-3xl font-bold text-slate-900 mt-0.5 leading-relaxed">
                      <FuriganaText
                        text={currentQuestion.titleJp}
                        forceShow={readingShowFurigana}
                      />
                    </h4>
                    {readingShowTranslation && (
                      <p className="text-sm md:text-base font-medium text-sakura-700 mt-1">
                        {currentQuestion.title}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setReadingShowFurigana((v) => !v)}
                      className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        readingShowFurigana
                          ? 'bg-indigojp-50 text-indigojp-700 border-indigojp-200'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      ふ Furigana: {readingShowFurigana ? 'ON' : 'OFF'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setReadingShowTranslation((v) => !v)}
                      className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        readingShowTranslation
                          ? 'bg-sakura-50 text-sakura-700 border-sakura-200'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      🇮🇩 Terjemahan: {readingShowTranslation ? 'ON' : 'OFF'}
                    </button>
                  </div>
                </div>

                {/* Split 2-column on Laptop & Large Screen: Story left, Questions right */}
                <div className="space-y-5 xl:space-y-0 xl:grid xl:grid-cols-12 xl:gap-7 xl:items-start">
                  {/* Story Paragraphs */}
                  <div className="xl:col-span-6 xl:sticky xl:top-24 space-y-4 bg-slate-50/90 border border-slate-200 rounded-2xl p-4 sm:p-5 md:p-6">
                    {currentQuestion.paragraphs.map((para, pIdx) => (
                      <div
                        key={`${currentQuestion.uid}-p-${pIdx}`}
                        className="bg-white rounded-xl border border-slate-200/80 p-4 md:p-5 shadow-2xs space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-indigojp-500">
                            Paragraf {pIdx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => speakJP(para.jp)}
                            className="px-3 py-1 rounded-lg bg-slate-50 hover:bg-indigojp-50 text-slate-600 hover:text-indigojp-700 border border-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                          >
                            🔊 Dengar
                          </button>
                        </div>
                        <p className="font-jp text-base sm:text-lg md:text-xl xl:text-xl 2xl:text-[22px] font-medium text-slate-900 leading-[2.3] indent-4">
                          <FuriganaText
                            text={para.jp}
                            forceShow={readingShowFurigana}
                          />
                        </p>
                        {readingShowTranslation && (
                          <p className="text-sm md:text-base text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                            {para.id}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* 3 JLPT Multiple-Choice Sub-Questions */}
                  <div className="xl:col-span-6 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h5 className="text-xs sm:text-sm md:text-base font-bold text-slate-700 uppercase tracking-wider">
                        Pertanyaan Pemahaman Bacaan
                      </h5>
                      <span className="text-xs sm:text-sm font-semibold text-slate-500">
                        {readingAnswers.filter((x) => x !== null).length} / 3
                        terjawab
                      </span>
                    </div>

                    {currentQuestion.questions.map((sq, subIdx) => {
                      const pickedIdx = readingAnswers[subIdx];
                      const subRight = locked && pickedIdx === sq.answerIdx;
                      return (
                        <div
                          key={`${currentQuestion.uid}-sq-${subIdx}`}
                          className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 transition-colors ${
                            locked
                              ? subRight
                                ? 'bg-emerald-50/40 border-emerald-200'
                                : 'bg-sakura-50/40 border-sakura-200'
                              : 'bg-white border-slate-200'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="space-y-1">
                              <span className="inline-block px-2.5 py-0.5 rounded-md bg-indigojp-50 text-indigojp-700 text-xs font-bold">
                                Soal {subIdx + 1}
                              </span>
                              <p className="font-jp text-base sm:text-lg md:text-xl font-bold text-slate-900 leading-relaxed">
                                <FuriganaText
                                  text={sq.questionJp}
                                  forceShow={readingShowFurigana}
                                />
                              </p>
                              {readingShowTranslation && (
                                <p className="text-sm md:text-base text-slate-600">
                                  {sq.questionId}
                                </p>
                              )}
                            </div>
                            {locked && (
                              <span
                                className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-bold ${
                                  subRight
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : 'bg-sakura-100 text-sakura-700'
                                }`}
                              >
                                {subRight ? '✓ Benar' : '✗ Salah'}
                              </span>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2 gap-2.5">
                            {sq.options.map((opt, optIdx) => {
                              let optStyle =
                                'border-slate-200 bg-white hover:bg-indigojp-50/60 hover:border-indigojp-300 text-slate-800';
                              if (locked) {
                                if (optIdx === sq.answerIdx) {
                                  optStyle =
                                    'border-emerald-500 bg-emerald-50 text-emerald-800';
                                } else if (
                                  optIdx === pickedIdx &&
                                  optIdx !== sq.answerIdx
                                ) {
                                  optStyle =
                                    'border-sakura-500 bg-sakura-50 text-sakura-700';
                                } else {
                                  optStyle =
                                    'border-slate-200 bg-white/70 text-slate-500';
                                }
                              } else if (optIdx === pickedIdx) {
                                optStyle =
                                  'border-indigojp-600 bg-indigojp-50 text-indigojp-900 shadow-2xs';
                              }

                              return (
                                <button
                                  key={`${currentQuestion.uid}-sq-${subIdx}-opt-${optIdx}`}
                                  type="button"
                                  disabled={locked}
                                  onClick={() =>
                                    handleSelectReadingOption(subIdx, optIdx)
                                  }
                                  className={`py-3.5 px-4 rounded-xl border-2 text-left flex items-start gap-3 transition-all cursor-pointer disabled:cursor-default ${optStyle}`}
                                >
                                  <span
                                    className={`w-7 h-7 mt-0.5 rounded-lg text-xs sm:text-sm font-sans font-bold flex items-center justify-center shrink-0 ${
                                      !locked && optIdx === pickedIdx
                                        ? 'bg-indigojp-700 text-white'
                                        : 'bg-slate-100 text-slate-600'
                                    }`}
                                  >
                                    {String.fromCharCode(65 + optIdx)}
                                  </span>
                                  <span className="flex-1 space-y-0.5">
                                    <span className="block font-jp font-bold text-base sm:text-lg leading-relaxed">
                                      <FuriganaText
                                        text={opt}
                                        forceShow={readingShowFurigana}
                                      />
                                    </span>
                                    {readingShowTranslation &&
                                      sq.optionsId[optIdx] && (
                                        <span className="block text-xs sm:text-sm font-sans font-normal text-slate-500">
                                          {sq.optionsId[optIdx]}
                                        </span>
                                      )}
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          {locked && (
                            <div className="text-sm md:text-base text-slate-700 bg-white/90 rounded-xl p-3.5 border border-slate-200/80">
                              <strong>Pembahasan Soal {subIdx + 1}:</strong>{' '}
                              <FuriganaText
                                text={sq.exp}
                                forceShow={readingShowFurigana}
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}

                    {!locked && (
                      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => setReadingAnswers([null, null, null])}
                          className="px-5 py-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm md:text-base cursor-pointer"
                        >
                          🗑️ Reset Pilihan
                        </button>
                        <button
                          type="button"
                          disabled={readingAnswers.some((x) => x === null)}
                          onClick={handleSubmitReading}
                          className={`px-6 py-3 rounded-xl font-semibold text-sm md:text-base transition-colors shadow-sm ${
                            readingAnswers.every((x) => x !== null)
                              ? 'bg-sakura-600 hover:bg-sakura-700 text-white cursor-pointer'
                              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                          }`}
                        >
                          ✓ Cek Semua Jawaban
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TYPE 6: IMAGE / VISUAL QUESTION (SOAL GAMBAR JLPT) */}
            {currentQuestion.type === 'image' && (
              <div key={currentQuestion.uid} className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-lg bg-indigojp-50 text-indigojp-700 border border-indigojp-200 text-xs sm:text-sm font-bold">
                      🖼️ {currentQuestion.visualTag}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setImageShowFurigana((v) => !v)}
                      className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        imageShowFurigana
                          ? 'bg-indigojp-50 text-indigojp-700 border-indigojp-200'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      ふ Furigana: {imageShowFurigana ? 'ON' : 'OFF'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageShowTranslation((v) => !v)}
                      className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        imageShowTranslation
                          ? 'bg-sakura-50 text-sakura-700 border-sakura-200'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      🇮🇩 Arti: {imageShowTranslation ? 'ON' : 'OFF'}
                    </button>
                  </div>
                </div>

                {/* Split 2-column on Laptop & Large Screen: Diagram left, Question + Options right */}
                <div className="space-y-5 xl:space-y-0 xl:grid xl:grid-cols-12 xl:gap-7 xl:items-start">
                  {/* Diagram Card */}
                  <div className="xl:col-span-6 p-4 sm:p-5 md:p-6 rounded-2xl bg-slate-50/90 border border-slate-200">
                    <QuizVisualDiagram spec={currentQuestion.visual} />
                  </div>

                  <div className="xl:col-span-6 space-y-4">
                    {/* Question Prompt */}
                    <div className="p-4 sm:p-5 md:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
                      <div className="flex items-start justify-between gap-2.5">
                        <p className="font-jp text-lg sm:text-xl md:text-2xl xl:text-2xl 2xl:text-[26px] font-bold text-slate-900 leading-relaxed">
                          <FuriganaText
                            text={currentQuestion.questionJp}
                            forceShow={imageShowFurigana}
                          />
                        </p>
                        <button
                          type="button"
                          onClick={() => speakJP(currentQuestion.questionJp)}
                          className="shrink-0 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-indigojp-50 text-slate-600 hover:text-indigojp-700 border border-slate-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                        >
                          🔊 Soal
                        </button>
                      </div>
                      {imageShowTranslation && (
                        <p className="text-sm md:text-base text-slate-600">
                          {currentQuestion.questionId}
                        </p>
                      )}
                    </div>

                    {/* 4 Options */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2 gap-3 md:gap-3.5">
                      {currentQuestion.options.map((opt, optIdx) => {
                        let style =
                          'border-slate-200 bg-white hover:bg-indigojp-50 hover:border-indigojp-300 text-slate-800';
                        if (locked) {
                          if (optIdx === currentQuestion.answerIdx) {
                            style =
                              'border-emerald-500 bg-emerald-50 text-emerald-800';
                          } else if (
                            optIdx === selectedChoiceIdx &&
                            !lastIsCorrect
                          ) {
                            style =
                              'border-sakura-500 bg-sakura-50 text-sakura-700';
                          }
                        }
                        return (
                          <button
                            key={`${currentQuestion.uid}-img-opt-${optIdx}`}
                            type="button"
                            disabled={locked}
                            onClick={() => handleChoiceAnswer(optIdx)}
                            className={`py-4 md:py-4.5 px-4 md:px-5 rounded-2xl border-2 text-left flex items-start gap-3 transition-all cursor-pointer disabled:cursor-default ${style}`}
                          >
                            <span className="w-8 h-8 mt-0.5 rounded-lg bg-slate-100 text-slate-600 text-sm font-sans font-bold flex items-center justify-center shrink-0">
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span className="flex-1 space-y-0.5">
                              <span className="block font-jp font-bold text-base sm:text-lg md:text-xl leading-relaxed">
                                <FuriganaText
                                  text={opt}
                                  forceShow={imageShowFurigana}
                                />
                              </span>
                              {imageShowTranslation &&
                                currentQuestion.optionsId[optIdx] && (
                                  <span className="block text-xs sm:text-sm font-sans font-normal text-slate-500">
                                    {currentQuestion.optionsId[optIdx]}
                                  </span>
                                )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TYPE 7: LISTENING (聴解 JLPT - v4) */}
            {currentQuestion.type === 'listening_v4' && (() => {
              const listeningSpeakers = pickDialogSpeakerPair(
                currentQuestion.uid
              );
              const showScript = locked || listeningShowTranscript;
              return (
                <div key={currentQuestion.uid} className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-indigojp-50 text-indigojp-700 border border-indigojp-200 text-xs font-bold">
                        🎧 聴解 · {currentQuestion.title}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setListeningShowFurigana((v) => !v)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                          listeningShowFurigana
                            ? 'bg-indigojp-50 text-indigojp-700 border-indigojp-200'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        あ Furigana: {listeningShowFurigana ? 'ON' : 'OFF'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setListeningShowTranslation((v) => !v)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                          listeningShowTranslation
                            ? 'bg-sakura-50 text-sakura-700 border-sakura-200'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        🇮🇩 Arti: {listeningShowTranslation ? 'ON' : 'OFF'}
                      </button>
                    </div>
                  </div>

                  {/* JLPT Audio Player Panel */}
                  <div className="rounded-2xl bg-gradient-to-br from-indigojp-900 to-indigojp-800 text-white p-5 md:p-6 xl:p-7 space-y-4 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-indigojp-200">
                        Situasi Percakapan (JLPT {levelLabel})
                      </span>
                      <div className="flex items-center gap-1.5 text-xs">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/15 font-semibold">
                          A: {listeningSpeakers.A.emoji}{' '}
                          {listeningSpeakers.A.shortLabel}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-white/15 font-semibold">
                          B: {listeningSpeakers.B.emoji}{' '}
                          {listeningSpeakers.B.shortLabel}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base md:text-lg text-indigojp-100 leading-relaxed">
                      {currentQuestion.situation}
                    </p>

                    <div className="flex flex-wrap items-center gap-2.5 md:gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          speakDialog(
                            buildListeningSpeechPayload(currentQuestion)
                          )
                        }
                        className="px-5 py-3 rounded-xl bg-sakura-600 hover:bg-sakura-500 text-white text-sm md:text-base font-bold shadow-sm transition-colors flex items-center gap-2 cursor-pointer"
                      >
                        <span>🎧</span>
                        <span>Putar Audio Percakapan (2 Suara)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => speakJP(currentQuestion.questionJp)}
                        className="px-4 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm md:text-base font-semibold transition-colors cursor-pointer"
                      >
                        🔊 Dengar Pertanyaan
                      </button>
                      {!locked && (
                        <button
                          type="button"
                          onClick={() => setListeningShowTranscript((v) => !v)}
                          className="ml-auto px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-indigojp-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                        >
                          {listeningShowTranscript
                            ? '🙈 Sembunyikan Transkrip'
                            : '📝 Intip Transkrip'}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Collapsible Transcript (hidden before answering unless toggled) */}
                  {showScript && (
                    <div className="space-y-3 bg-slate-50/90 border border-slate-200 rounded-2xl p-4 md:p-5">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Transkrip Percakapan
                      </div>
                      {currentQuestion.lines.map((line, lineIdx) => {
                        const isA = line.speaker === 'A';
                        const lineVoice = isA
                          ? listeningSpeakers.A.id
                          : listeningSpeakers.B.id;
                        return (
                          <div
                            key={`${currentQuestion.uid}-l-${lineIdx}`}
                            className="flex items-start gap-3"
                          >
                            <span
                              className={`w-8 h-8 md:w-9 md:h-9 rounded-full shrink-0 flex items-center justify-center text-xs sm:text-sm font-bold ${
                                isA
                                  ? 'bg-indigojp-700 text-white'
                                  : 'bg-sakura-600 text-white'
                              }`}
                            >
                              {line.speaker}
                            </span>
                            <div className="flex-1 bg-white rounded-xl border border-slate-200/80 px-4 py-3 space-y-1.5">
                              <div className="flex items-start justify-between gap-2.5">
                                <div className="font-jp text-base sm:text-lg md:text-xl font-medium text-slate-900 leading-relaxed flex-1">
                                  <FuriganaText
                                    text={line.jp}
                                    forceShow={listeningShowFurigana}
                                  />
                                </div>
                                <button
                                  type="button"
                                  onClick={() => speakJP(line.jp, lineVoice)}
                                  title={`Dengar baris pembicara ${line.speaker}`}
                                  className="shrink-0 w-8 h-8 rounded-lg bg-slate-50 hover:bg-indigojp-50 text-slate-500 hover:text-indigojp-700 border border-slate-200 flex items-center justify-center text-sm transition-colors cursor-pointer"
                                >
                                  🔊
                                </button>
                              </div>
                              {(locked || listeningShowTranslation) && (
                                <div className="text-xs sm:text-sm md:text-base text-slate-500 pt-1.5 border-t border-slate-100">
                                  {line.id}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Question Box */}
                  <div className="rounded-2xl bg-white border border-slate-200 p-4 md:p-5 space-y-2">
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="font-jp text-lg sm:text-xl md:text-2xl font-bold text-slate-900 leading-relaxed">
                        <FuriganaText
                          text={currentQuestion.questionJp}
                          forceShow={listeningShowFurigana}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => speakJP(currentQuestion.questionJp)}
                        className="shrink-0 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-indigojp-50 text-slate-600 hover:text-indigojp-700 border border-slate-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                      >
                        🔊 Soal
                      </button>
                    </div>
                    {listeningShowTranslation && (
                      <div className="text-sm md:text-base text-slate-500">
                        {currentQuestion.questionId}
                      </div>
                    )}
                  </div>

                  {/* 4 Choices */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                    {currentQuestion.options.map((opt, cIdx) => {
                      let btnStyle =
                        'bg-white border-slate-200 hover:border-indigojp-400 hover:bg-indigojp-50/40 text-slate-900';
                      if (locked) {
                        if (cIdx === currentQuestion.answerIdx) {
                          btnStyle =
                            'bg-emerald-50 border-emerald-500 text-emerald-800 ring-1 ring-emerald-200';
                        } else if (cIdx === selectedChoiceIdx) {
                          btnStyle =
                            'bg-sakura-50 border-sakura-500 text-sakura-700';
                        } else {
                          btnStyle =
                            'bg-slate-50 border-slate-200 text-slate-400 opacity-75';
                        }
                      }
                      return (
                        <button
                          key={`${currentQuestion.uid}-opt-${cIdx}`}
                          type="button"
                          disabled={locked}
                          onClick={() => handleChoiceAnswer(cIdx)}
                          className={`p-4 md:p-5 rounded-2xl border-2 text-left transition-all cursor-pointer disabled:cursor-default ${btnStyle}`}
                        >
                          <div className="flex items-start gap-3">
                            <span className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {cIdx + 1}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="font-jp text-base sm:text-lg md:text-xl font-bold leading-snug">
                                <FuriganaText
                                  text={opt}
                                  forceShow={listeningShowFurigana}
                                />
                              </div>
                              {(listeningShowTranslation || locked) && (
                                <div className="text-xs sm:text-sm text-slate-500 mt-1">
                                  {currentQuestion.optionsId[cIdx]}
                                </div>
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* TYPE 8: LISTENING + IMAGE (聴解＋絵) */}
            {currentQuestion.type === 'listening_visual' && (() => {
              const lvSpeakers = getListeningVisualSpeakers(currentQuestion);
              const modeMeta = LISTENING_VISUAL_MODE_META[currentQuestion.mode];
              const isMultiSpeaker = currentQuestion.lines.length >= 2;
              const showScript = locked || listeningShowTranscript;
              const isImageOptionMode =
                (currentQuestion.mode === 'choose_image' ||
                  currentQuestion.mode === 'action_result') &&
                Boolean(currentQuestion.optionScenes);

              const playMainAudio = () => {
                if (isMultiSpeaker) {
                  speakDialog(
                    buildListeningVisualSpeechPayload(currentQuestion)
                  );
                } else if (currentQuestion.lines[0]) {
                  speakJP(currentQuestion.lines[0].jp, lvSpeakers.A.id);
                }
              };

              return (
                <div key={currentQuestion.uid} className="space-y-4">
                  {/* Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-sakura-50 text-sakura-700 border border-sakura-200 text-xs font-bold">
                        {modeMeta.badge}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-indigojp-50 text-indigojp-700 border border-indigojp-200 text-xs font-semibold">
                        {currentQuestion.title}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setListeningShowFurigana((v) => !v)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                          listeningShowFurigana
                            ? 'bg-indigojp-50 text-indigojp-700 border-indigojp-200'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        あ Furigana: {listeningShowFurigana ? 'ON' : 'OFF'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setListeningShowTranslation((v) => !v)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                          listeningShowTranslation
                            ? 'bg-sakura-50 text-sakura-700 border-sakura-200'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        🇮🇩 Arti: {listeningShowTranslation ? 'ON' : 'OFF'}
                      </button>
                    </div>
                  </div>

                  {/* Audio Player Panel */}
                  <div className="rounded-2xl bg-gradient-to-br from-indigojp-900 to-indigojp-800 text-white p-5 md:p-6 space-y-3.5 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-indigojp-200">
                        Listening + Gambar (JLPT {levelLabel})
                      </span>
                      <div className="flex items-center gap-1.5 text-xs">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/15 font-semibold">
                          {isMultiSpeaker ? 'A' : 'Narator'}: {lvSpeakers.A.emoji}{' '}
                          {lvSpeakers.A.shortLabel}
                        </span>
                        {isMultiSpeaker && (
                          <span className="px-2.5 py-0.5 rounded-full bg-white/15 font-semibold">
                            B: {lvSpeakers.B.emoji} {lvSpeakers.B.shortLabel}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-indigojp-100 leading-relaxed">
                      {currentQuestion.situation}
                    </p>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={playMainAudio}
                        className="px-5 py-3 rounded-xl bg-sakura-600 hover:bg-sakura-500 text-white text-sm md:text-base font-bold shadow-sm transition-colors flex items-center gap-2 cursor-pointer"
                      >
                        <span>🎧</span>
                        <span>
                          {isMultiSpeaker
                            ? 'Putar Audio Percakapan (2 Suara)'
                            : 'Putar Audio Penjelasan'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => speakJP(currentQuestion.questionJp)}
                        className="px-4 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                      >
                        🔊 Dengar Pertanyaan
                      </button>
                      {!locked && (
                        <button
                          type="button"
                          onClick={() => setListeningShowTranscript((v) => !v)}
                          className="ml-auto px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-indigojp-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                        >
                          {listeningShowTranscript
                            ? '🙈 Sembunyikan Transkrip'
                            : '📝 Intip Transkrip'}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Collapsible Transcript */}
                  {showScript && (
                    <div className="space-y-2.5 bg-slate-50/90 border border-slate-200 rounded-2xl p-4 md:p-5">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Transkrip Audio
                      </div>
                      {currentQuestion.lines.map((line, lineIdx) => {
                        const isA = line.speaker === 'A';
                        const lineVoice = isA
                          ? lvSpeakers.A.id
                          : lvSpeakers.B.id;
                        return (
                          <div
                            key={`${currentQuestion.uid}-lv-line-${lineIdx}`}
                            className="flex items-start gap-3"
                          >
                            <span
                              className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-bold ${
                                isA
                                  ? 'bg-indigojp-700 text-white'
                                  : 'bg-sakura-600 text-white'
                              }`}
                            >
                              {line.speaker}
                            </span>
                            <div className="flex-1 bg-white rounded-xl border border-slate-200/80 px-4 py-3 space-y-1">
                              <div className="flex items-start justify-between gap-2">
                                <div className="font-jp text-base sm:text-lg font-medium text-slate-900 leading-relaxed flex-1">
                                  <FuriganaText
                                    text={line.jp}
                                    forceShow={listeningShowFurigana}
                                  />
                                </div>
                                <button
                                  type="button"
                                  onClick={() => speakJP(line.jp, lineVoice)}
                                  className="shrink-0 w-8 h-8 rounded-lg bg-slate-50 hover:bg-indigojp-50 text-slate-500 hover:text-indigojp-700 border border-slate-200 flex items-center justify-center text-sm transition-colors cursor-pointer"
                                >
                                  🔊
                                </button>
                              </div>
                              {(locked || listeningShowTranslation) && (
                                <div className="text-xs sm:text-sm text-slate-500 pt-1 border-t border-slate-100">
                                  {line.id}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Main Label-Free Image (for explain_image / verify_image) */}
                  {currentQuestion.scene && (
                    <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/90 border border-slate-200 space-y-2">
                      <div className="text-center text-[11px] font-semibold text-slate-400">
                        {modeMeta.hint}
                      </div>
                      <ListeningVisualCanvas scene={currentQuestion.scene} />
                    </div>
                  )}

                  {/* Question Box */}
                  <div className="rounded-2xl bg-white border border-slate-200 p-4 md:p-5 space-y-1.5">
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="font-jp text-lg sm:text-xl md:text-2xl font-bold text-slate-900 leading-relaxed">
                        <FuriganaText
                          text={currentQuestion.questionJp}
                          forceShow={listeningShowFurigana}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => speakJP(currentQuestion.questionJp)}
                        className="shrink-0 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-indigojp-50 text-slate-600 hover:text-indigojp-700 border border-slate-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                      >
                        🔊 Soal
                      </button>
                    </div>
                    {listeningShowTranslation && (
                      <div className="text-sm text-slate-500">
                        {currentQuestion.questionId}
                      </div>
                    )}
                  </div>

                  {/* Options Area */}
                  {isImageOptionMode && currentQuestion.optionScenes ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 md:gap-4">
                      {currentQuestion.optionScenes.map((optScene, cIdx) => {
                        let cardStyle =
                          'bg-white border-slate-200 hover:border-indigojp-400 hover:bg-indigojp-50/30';
                        if (locked) {
                          if (cIdx === currentQuestion.answerIdx) {
                            cardStyle =
                              'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200';
                          } else if (cIdx === selectedChoiceIdx) {
                            cardStyle =
                              'bg-sakura-50 border-sakura-500 ring-2 ring-sakura-200';
                          } else {
                            cardStyle =
                              'bg-slate-50 border-slate-200 opacity-65';
                          }
                        }
                        return (
                          <button
                            key={`${currentQuestion.uid}-imgopt-${cIdx}`}
                            type="button"
                            disabled={locked}
                            onClick={() => handleChoiceAnswer(cIdx)}
                            className={`p-3 sm:p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer disabled:cursor-default space-y-2.5 ${cardStyle}`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="w-7 h-7 rounded-lg bg-indigojp-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
                                {String.fromCharCode(65 + cIdx)}
                              </span>
                              {locked && (
                                <span className="text-xs font-bold text-slate-700 truncate">
                                  {cIdx === currentQuestion.answerIdx
                                    ? '✓ Benar'
                                    : cIdx === selectedChoiceIdx
                                      ? '✗ Pilihanmu'
                                      : ''}
                                </span>
                              )}
                            </div>
                            <ListeningVisualCanvas scene={optScene} compact />
                            {locked && (
                              <div className="pt-1 border-t border-slate-200/70 space-y-0.5">
                                <div className="font-jp text-xs sm:text-sm font-bold text-slate-800">
                                  <FuriganaText
                                    text={currentQuestion.options[cIdx] ?? ''}
                                    forceShow={listeningShowFurigana}
                                  />
                                </div>
                                {currentQuestion.optionsId[cIdx] && (
                                  <div className="text-[11px] sm:text-xs text-slate-500">
                                    {currentQuestion.optionsId[cIdx]}
                                  </div>
                                )}
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div
                      className={`grid grid-cols-1 ${
                        currentQuestion.mode === 'verify_image'
                          ? 'sm:grid-cols-2'
                          : 'sm:grid-cols-2'
                      } gap-3 md:gap-4`}
                    >
                      {currentQuestion.options.map((opt, cIdx) => {
                        let btnStyle =
                          'bg-white border-slate-200 hover:border-indigojp-400 hover:bg-indigojp-50/40 text-slate-900';
                        if (locked) {
                          if (cIdx === currentQuestion.answerIdx) {
                            btnStyle =
                              'bg-emerald-50 border-emerald-500 text-emerald-800 ring-1 ring-emerald-200';
                          } else if (cIdx === selectedChoiceIdx) {
                            btnStyle =
                              'bg-sakura-50 border-sakura-500 text-sakura-700';
                          } else {
                            btnStyle =
                              'bg-slate-50 border-slate-200 text-slate-400 opacity-75';
                          }
                        }
                        return (
                          <button
                            key={`${currentQuestion.uid}-lvopt-${cIdx}`}
                            type="button"
                            disabled={locked}
                            onClick={() => handleChoiceAnswer(cIdx)}
                            className={`p-4 md:p-5 rounded-2xl border-2 text-left transition-all cursor-pointer disabled:cursor-default ${btnStyle}`}
                          >
                            <div className="flex items-start gap-3">
                              <span className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                                {String.fromCharCode(65 + cIdx)}
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="font-jp text-base sm:text-lg md:text-xl font-bold leading-snug">
                                  <FuriganaText
                                    text={opt}
                                    forceShow={listeningShowFurigana}
                                  />
                                </div>
                                {(listeningShowTranslation || locked) &&
                                  currentQuestion.optionsId[cIdx] && (
                                    <div className="text-xs sm:text-sm text-slate-500 mt-1">
                                      {currentQuestion.optionsId[cIdx]}
                                    </div>
                                  )}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Shared Feedback & Explanation Box */}
            {locked && lastIsCorrect !== null && (
              <div
                className={`rounded-2xl border p-5 md:p-6 space-y-3.5 ${
                  lastIsCorrect
                    ? 'bg-emerald-50/70 border-emerald-200'
                    : 'bg-sakura-50/70 border-sakura-200'
                }`}
              >
                {currentQuestion.type === 'reading' ? (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div
                        className={`text-base md:text-lg xl:text-xl font-bold ${
                          lastIsCorrect ? 'text-emerald-700' : 'text-sakura-700'
                        }`}
                      >
                        {lastIsCorrect
                          ? '✓ Sempurna! Semua 3 pertanyaan bacaan benar.'
                          : `✗ Benar ${currentQuestion.questions.reduce((acc, sq, i) => acc + (readingAnswers[i] === sq.answerIdx ? 1 : 0), 0)} / 3 pertanyaan — Periksa pembahasan tiap soal di atas.`}
                      </div>
                      <p className="text-xs sm:text-sm md:text-base text-slate-600 mt-0.5">
                        Aktifkan tombol Terjemahan atau Furigana di atas untuk
                        meninjau kembali isi cerita.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="px-6 py-3 rounded-xl bg-indigojp-700 hover:bg-indigojp-800 text-white text-sm md:text-base font-semibold transition-colors shadow-sm cursor-pointer"
                    >
                      {idx + 1 >= queue.length
                        ? 'Lihat Hasil Akhir →'
                        : 'Soal Berikutnya →'}
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div
                        className={`text-base md:text-lg xl:text-xl font-bold ${
                          lastIsCorrect ? 'text-emerald-700' : 'text-sakura-700'
                        }`}
                      >
                        {lastIsCorrect
                          ? '✓ Jawaban Benar!'
                          : '✗ Kurang Tepat — Perhatikan Jawaban Benar:'}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (currentQuestion.type === 'dialog') {
                            speakDialog(
                              buildDialogSpeechPayload(currentQuestion)
                            );
                          } else if (
                            currentQuestion.type === 'listening_v4'
                          ) {
                            speakDialog(
                              buildListeningSpeechPayload(currentQuestion)
                            );
                          } else if (
                            currentQuestion.type === 'listening_visual'
                          ) {
                            if (currentQuestion.lines.length >= 2) {
                              speakDialog(
                                buildListeningVisualSpeechPayload(
                                  currentQuestion
                                )
                              );
                            } else if (currentQuestion.lines[0]) {
                              const lvSp =
                                getListeningVisualSpeakers(currentQuestion);
                              speakJP(currentQuestion.lines[0].jp, lvSp.A.id);
                            }
                          } else {
                            speakJP(currentQuestion.fullJp);
                          }
                        }}
                        className="px-3.5 py-2 rounded-xl bg-white hover:bg-indigojp-50 text-indigojp-700 border border-slate-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                      >
                        {currentQuestion.type === 'dialog' ||
                        currentQuestion.type === 'listening_v4' ||
                        (currentQuestion.type === 'listening_visual' &&
                          currentQuestion.lines.length >= 2)
                          ? '🔊 Dengar Dialog (2 Suara)'
                          : '🔊 Dengar Kalimat'}
                      </button>
                    </div>
                    <div className="font-jp text-lg sm:text-xl md:text-2xl font-bold text-slate-900 leading-relaxed">
                      <FuriganaText text={currentQuestion.fullJp} />
                    </div>
                    <div className="text-sm md:text-base xl:text-lg font-medium text-slate-700">
                      Arti: {currentQuestion.artiId}
                    </div>
                    <div className="text-sm md:text-base text-slate-600 bg-white/80 rounded-xl p-3.5 md:p-4 border border-slate-200/70">
                      <strong>Pembahasan:</strong>{' '}
                      <FuriganaText text={currentQuestion.exp} />
                    </div>
                    <div className="pt-1 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="px-6 py-3 rounded-xl bg-indigojp-700 hover:bg-indigojp-800 text-white text-sm md:text-base font-semibold transition-colors shadow-sm cursor-pointer"
                      >
                        {idx + 1 >= queue.length
                          ? 'Lihat Hasil Akhir →'
                          : 'Soal Berikutnya →'}
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* QUIZ RESULT SUMMARY */}
      {screen === 'result' && (
        <div className="w-full md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl md:rounded-3xl border border-slate-200 p-6 sm:p-8 md:p-10 shadow-sm text-center space-y-6">
            <div className="text-5xl md:text-6xl">
              {resultPct >= 90 ? '🏆' : resultPct >= 70 ? '🎉' : '💪'}
            </div>
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-indigojp-50 text-indigojp-700 text-xs sm:text-sm md:text-base font-bold mb-2">
                {activeTopicObj ? activeTopicObj.title : 'Semua Topik (Campuran)'}
              </span>
              <h3 className="text-2xl md:text-3xl xl:text-4xl font-bold text-slate-900">
                Latihan Selesai!
              </h3>
              <p className="text-sm md:text-base xl:text-lg text-slate-600 mt-1.5">
                {resultPct >= 85
                  ? `Luar biasa! Pemahaman ${levelLabel} kamu sangat mantap.`
                  : 'Bagus! Cek evaluasi di bawah untuk memperkuat materi yang masih salah.'}
              </p>
            </div>

            <div className="inline-flex flex-col items-center px-8 py-4 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Skor Akhir
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-4xl font-bold text-sakura-600">
                  {score}
                </span>
                <span className="text-lg font-semibold text-slate-400">
                  / {resultTotal}
                </span>
              </div>
              <span className="mt-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-0.5 rounded-full border border-emerald-200">
                {resultPct}% Benar
              </span>
            </div>

            {/* Type Breakdown */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-left">
              {(
                Object.entries(typeStats) as [
                  QuizQuestionType,
                  { correct: number; total: number },
                ][]
              )
                .filter(([, st]) => st.total > 0)
                .map(([t, st]) => (
                  <div
                    key={t}
                    className="rounded-xl bg-slate-50 border border-slate-200 p-3"
                  >
                    <div className="text-[11px] font-semibold text-slate-500">
                      {QUIZ_TYPE_META[t].short}
                    </div>
                    <div className="text-base font-bold text-slate-900 mt-0.5">
                      {st.correct} / {st.total}
                    </div>
                  </div>
                ))}
            </div>

            {/* Missed Questions Review */}
            {missed.length > 0 && (
              <div className="text-left bg-sakura-50/50 border border-sakura-100 rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-sakura-700">
                  Evaluasi Soal yang Salah ({missed.length})
                </div>
                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  {missed.map(({ q, userAnswer }, mIdx) => (
                    <div
                      key={`${q.uid}-${mIdx}`}
                      className="rounded-xl bg-white border border-sakura-100 p-3.5 space-y-1.5 text-xs sm:text-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-indigojp-50 text-indigojp-700 text-[11px] font-bold">
                          {QUIZ_TYPE_META[q.type].label}
                        </span>
                        <span className="text-[11px] text-sakura-600 font-semibold">
                          Jawabanmu: {userAnswer}
                        </span>
                      </div>
                      <div className="font-jp font-bold text-slate-900 text-sm sm:text-base">
                        <FuriganaText
                          text={q.type === 'reading' ? q.titleJp : q.fullJp}
                        />
                      </div>
                      <div className="text-xs text-slate-600">
                        {q.type === 'reading' ? q.title : q.artiId}
                      </div>
                      <div className="text-xs text-slate-500">
                        <FuriganaText text={q.exp} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {nextStageObj && activeTopicObj && (
                <button
                  type="button"
                  onClick={() => startStageQuiz(activeTopicObj, nextStageObj)}
                  className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors shadow-sm cursor-pointer"
                >
                  ▶ Lanjut ke Tahap {nextStageObj.stageNumber} →
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  if (activeTopicObj && activeStageObj) {
                    startStageQuiz(activeTopicObj, activeStageObj);
                  } else if (activeTopicId) {
                    startTopicQuiz(activeTopicId);
                  } else {
                    setScreen('lobby');
                  }
                }}
                className="px-5 py-3 rounded-xl bg-sakura-600 hover:bg-sakura-700 text-white font-semibold text-sm transition-colors shadow-sm cursor-pointer"
              >
                ↺ Ulangi Latihan Ini
              </button>
              {activeStageObj && selectedUnitObj && (
                <button
                  type="button"
                  onClick={() => setScreen('unit_stages')}
                  className="px-5 py-3 rounded-xl bg-indigojp-50 hover:bg-indigojp-100 border border-indigojp-200 text-indigojp-700 font-semibold text-sm transition-colors cursor-pointer"
                >
                  🗺️ Kembali ke 10 Tahapan
                </button>
              )}
              <button
                type="button"
                onClick={() => setScreen('lobby')}
                className="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold text-sm transition-colors cursor-pointer"
              >
                📋 Pilih Kelompok Lain
              </button>
            </div>
          </div>
        </div>
      )}
      {/* UNIT VOCABULARY PREVIEW MODAL */}
      {vocabPreviewTopic && vocabPreviewTopic.vocabItems && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
          onClick={() => setVocabPreviewTopicId(null)}
        >
          <div
            className="bg-white rounded-2xl md:rounded-3xl border border-slate-200 shadow-xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-6 border-b border-slate-100 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{vocabPreviewTopic.icon}</span>
                  {vocabPreviewTopic.unitLabel && (
                    <span className="px-2.5 py-0.5 rounded-full bg-sakura-50 text-sakura-700 border border-sakura-100 text-xs font-bold">
                      {vocabPreviewTopic.unitLabel}
                    </span>
                  )}
                  <span className="px-2.5 py-0.5 rounded-full bg-indigojp-50 text-indigojp-700 text-xs font-bold">
                    {vocabPreviewTopic.vocabItems.length} Kosakata
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                  {vocabPreviewTopic.title}
                </h3>
                {vocabPreviewTopic.subtitle && (
                  <p className="text-xs sm:text-sm text-slate-500">
                    {vocabPreviewTopic.subtitle}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setVocabPreviewTopicId(null)}
                className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-sm flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Tutup"
              >
                ✕
              </button>
            </div>

            <div className="px-4 sm:px-6 py-3 border-b border-slate-100 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['all', '✨ Semua'],
                    ['verb', '⚡ Kata Kerja'],
                    ['noun', '🏷️ Kata Benda'],
                    ['adj', '✨ Kata Sifat'],
                  ] as const
                ).map(([posKey, label]) => {
                  const count =
                    posKey === 'all'
                      ? vocabPreviewTopic.vocabItems!.length
                      : vocabPreviewTopic.vocabItems!.filter(
                          (v) => v.pos === posKey
                        ).length;
                  const active = vocabPreviewPos === posKey;
                  return (
                    <button
                      key={posKey}
                      type="button"
                      onClick={() => setVocabPreviewPos(posKey)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-indigojp-700 text-white border-indigojp-700'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-indigojp-50'
                      }`}
                    >
                      {label} ({count})
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => {
                  const id = vocabPreviewTopic.id;
                  setVocabPreviewTopicId(null);
                  startTopicQuiz(id);
                }}
                className="px-3.5 py-1.5 rounded-xl bg-sakura-600 hover:bg-sakura-700 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Mulai Latihan Unit Ini →
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {vocabPreviewTopic.vocabItems
                .filter(
                  (v) => vocabPreviewPos === 'all' || v.pos === vocabPreviewPos
                )
                .map((item, vIdx) => (
                  <div
                    key={`${vocabPreviewTopic.id}-pv-${vIdx}`}
                    className="rounded-xl border border-slate-200 bg-white p-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-jp font-bold text-base text-slate-900">
                          {item.w}
                        </span>
                        {item.r && (
                          <span className="font-jp text-xs text-slate-500">
                            {item.r}
                          </span>
                        )}
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                            item.pos === 'verb'
                              ? 'bg-indigojp-50 text-indigojp-700'
                              : item.pos === 'adj'
                                ? 'bg-sakura-50 text-sakura-700'
                                : 'bg-amber-50 text-amber-800'
                          }`}
                        >
                          {item.pos === 'verb'
                            ? 'KK'
                            : item.pos === 'adj'
                              ? 'KS'
                              : 'KB'}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        {item.m}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakJP(item.w)}
                      className="w-8 h-8 rounded-lg bg-slate-50 hover:bg-indigojp-50 border border-slate-200 text-indigojp-700 text-xs flex items-center justify-center shrink-0 cursor-pointer"
                      title="Dengar pelafalan"
                    >
                      🔊
                    </button>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
