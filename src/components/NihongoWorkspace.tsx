'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { getLevelConfig, type JlptLevel } from '@/data/levels';
import { simpleHash } from '@/lib/utils';
import {
  AUDIO_MANIFEST_URL,
  buildDialogAudioKey,
  buildSingleAudioKey,
  DEFAULT_TTS_VOICE_MODE,
  getVoiceOption,
  isTTSVoiceMode,
  resolveVoiceForText,
  type GeminiVoiceName,
  type SpeakDialogPayload,
  type TTSVoiceMode,
} from '@/lib/tts-voices';
import {
  createClient as createSupabaseClient,
  isSupabaseConfigured,
} from '@/lib/supabase/client';
import type { Json } from '@/lib/supabase/database.types';
import {
  addOrResetKanjiRecall,
  formatIndonesianDate,
  isRecallDue,
  markRecallForgotten,
  markRecallRemembered,
  mergeKanjiRecallMaps,
  parseKanjiRecallMap,
  removeKanjiFromRecall,
  type KanjiRecallMap,
} from '@/lib/kanji-recall';

import RoadmapSection from '@/components/RoadmapSection';
import AksaraSection from '@/components/AksaraSection';
import KanjiSection from '@/components/KanjiSection';
import RecallSection from '@/components/RecallSection';
import VocabSection from '@/components/VocabSection';
import BunpouSection from '@/components/BunpouSection';
import QuizSection from '@/components/QuizSection';
import AccountModal, {
  type AccountProfile,
  type AuthActionResult,
  type SyncState,
} from '@/components/AccountModal';
import AppShell, {
  type NavTabItem,
  type TabKey,
} from '@/components/AppShell';

interface ProgressSnapshot {
  roadmapDone: string[];
  kanjiMastered: string[];
  kanjiRecall?: KanjiRecallMap;
  vocabMastered: string[];
  bunpouMastered: string[];
  updatedAt: number;
}

export const LOCAL_STORAGE_KEY = 'nihongo_n5_progress_v2';
const SOUND_MUTE_KEY = 'nihongo_n5_sound_muted';
const VOICE_MODE_KEY = 'nihongo_n5_voice_mode_v1';
const DEVICE_UID_KEY = 'nihongo_n5_device_uid_v1';

function formatAuthError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('invalid login credentials')) {
    return 'Email atau kata sandi salah.';
  }
  if (lower.includes('email not confirmed')) {
    return 'Email belum diverifikasi. Silakan cek kotak masuk email kamu terlebih dahulu.';
  }
  if (lower.includes('already registered')) {
    return 'Email ini sudah terdaftar. Silakan gunakan tab Masuk Akun.';
  }
  if (lower.includes('password should be at least')) {
    return 'Kata sandi minimal 6 karakter.';
  }
  if (lower.includes('rate limit')) {
    return 'Terlalu banyak percobaan. Coba lagi beberapa saat lagi.';
  }
  return message;
}

function userToProfile(user: User, fallbackName?: string): AccountProfile {
  const metaName =
    typeof user.user_metadata?.display_name === 'string'
      ? user.user_metadata.display_name.trim()
      : '';
  const email = user.email || '';
  const emailPrefix = email.includes('@') ? email.split('@')[0] : email;
  return {
    id: user.id,
    email,
    displayName: fallbackName?.trim() || metaName || emailPrefix || 'Pengguna',
  };
}

function formatSyncTime(date: Date): string {
  return date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

interface NihongoWorkspaceProps {
  level: JlptLevel;
}

export default function NihongoWorkspace({ level }: NihongoWorkspaceProps) {
  const config = useMemo(() => getLevelConfig(level), [level]);
  const [activeTab, setActiveTab] = useState<TabKey>('roadmap');
  const [soundMuted, setSoundMuted] = useState(false);
  const [ttsVoiceMode, setTtsVoiceMode] = useState<TTSVoiceMode>(
    DEFAULT_TTS_VOICE_MODE
  );

  // Static audio manifest (/audio/manifest.json) + runtime blob cache
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const ttsAbortRef = useRef<AbortController | null>(null);
  const ttsBlobCacheRef = useRef<Map<string, string>>(new Map());
  const staticAudioManifestRef = useRef<Record<string, string>>({});

  // Persisted progress sets (shared across N5 & N4 using level-distinct IDs)
  const [roadmapDone, setRoadmapDone] = useState<Set<string>>(() => new Set());
  const [kanjiMastered, setKanjiMastered] = useState<Set<string>>(
    () => new Set()
  );
  const [kanjiRecall, setKanjiRecall] = useState<KanjiRecallMap>(() => ({}));
  const [vocabMastered, setVocabMastered] = useState<Set<string>>(
    () => new Set()
  );
  const [bunpouMastered, setBunpouMastered] = useState<Set<string>>(
    () => new Set()
  );
  const [hydrated, setHydrated] = useState(false);

  // Supabase Auth & Cloud Sync state
  const supabase = useMemo(() => createSupabaseClient(), []);
  const cloudEnabled = isSupabaseConfigured() && supabase !== null;
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [account, setAccount] = useState<AccountProfile | null>(null);
  const [syncState, setSyncState] = useState<SyncState>(
    cloudEnabled ? 'connecting' : 'local'
  );
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [deviceUid, setDeviceUid] = useState<string>('Sesi Lokal Perangkat');

  // Latest progress ref for async cloud sync callbacks
  const progressRef = useRef({
    roadmapDone,
    kanjiMastered,
    kanjiRecall,
    vocabMastered,
    bunpouMastered,
  });
  useEffect(() => {
    progressRef.current = {
      roadmapDone,
      kanjiMastered,
      kanjiRecall,
      vocabMastered,
      bunpouMastered,
    };
  }, [roadmapDone, kanjiMastered, kanjiRecall, vocabMastered, bunpouMastered]);

  const skipNextCloudPushRef = useRef(false);
  const cloudPushTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const accountRef = useRef<AccountProfile | null>(null);
  useEffect(() => {
    accountRef.current = account;
  }, [account]);

  // Toast state
  const [toastMsg, setToastMsg] = useState<string>('');
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (cloudPushTimerRef.current) clearTimeout(cloudPushTimerRef.current);
    };
  }, []);

  // Upsert progress row to public.user_progress
  const pushProgressToSupabase = useCallback(
    async (
      profile: AccountProfile,
      sets: {
        roadmapDone: Set<string>;
        kanjiMastered: Set<string>;
        kanjiRecall: KanjiRecallMap;
        vocabMastered: Set<string>;
        bunpouMastered: Set<string>;
      }
    ) => {
      if (!supabase) return false;
      setSyncState('syncing');
      const { error } = await supabase.from('user_progress').upsert(
        {
          user_id: profile.id,
          display_name: profile.displayName,
          roadmap_done: Array.from(sets.roadmapDone),
          kanji_mastered: Array.from(sets.kanjiMastered),
          kanji_recall: sets.kanjiRecall as unknown as Json,
          vocab_mastered: Array.from(sets.vocabMastered),
          bunpou_mastered: Array.from(sets.bunpouMastered),
        },
        { onConflict: 'user_id' }
      );
      if (error) {
        setSyncState('error');
        return false;
      }
      setSyncState('synced');
      setLastSyncedAt(formatSyncTime(new Date()));
      return true;
    },
    [supabase]
  );

  // Pull progress from Supabase (with optional merge with local device state)
  const syncFromSupabase = useCallback(
    async (
      user: User,
      options: { mergeWithLocal?: boolean; preferredDisplayName?: string } = {}
    ) => {
      if (!supabase) return;
      const { mergeWithLocal = false, preferredDisplayName } = options;
      setSyncState('syncing');

      const { data, error } = await supabase
        .from('user_progress')
        .select(
          'display_name, roadmap_done, kanji_mastered, kanji_recall, vocab_mastered, bunpou_mastered'
        )
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) {
        setSyncState('error');
        return;
      }

      const baseProfile = userToProfile(
        user,
        preferredDisplayName || data?.display_name || undefined
      );
      setAccount(baseProfile);

      if (!data) {
        await pushProgressToSupabase(baseProfile, progressRef.current);
        return;
      }

      const local = progressRef.current;
      const remoteRecall = parseKanjiRecallMap(data.kanji_recall);
      const nextSets = mergeWithLocal
        ? {
            roadmapDone: new Set([
              ...local.roadmapDone,
              ...(data.roadmap_done || []),
            ]),
            kanjiMastered: new Set([
              ...local.kanjiMastered,
              ...(data.kanji_mastered || []),
            ]),
            kanjiRecall: mergeKanjiRecallMaps(local.kanjiRecall, remoteRecall),
            vocabMastered: new Set([
              ...local.vocabMastered,
              ...(data.vocab_mastered || []),
            ]),
            bunpouMastered: new Set([
              ...local.bunpouMastered,
              ...(data.bunpou_mastered || []),
            ]),
          }
        : {
            roadmapDone: new Set(data.roadmap_done || []),
            kanjiMastered: new Set(data.kanji_mastered || []),
            kanjiRecall: remoteRecall,
            vocabMastered: new Set(data.vocab_mastered || []),
            bunpouMastered: new Set(data.bunpou_mastered || []),
          };

      skipNextCloudPushRef.current = true;
      setRoadmapDone(nextSets.roadmapDone);
      setKanjiMastered(nextSets.kanjiMastered);
      setKanjiRecall(nextSets.kanjiRecall);
      setVocabMastered(nextSets.vocabMastered);
      setBunpouMastered(nextSets.bunpouMastered);

      if (mergeWithLocal) {
        await pushProgressToSupabase(baseProfile, nextSets);
      } else {
        setSyncState('synced');
        setLastSyncedAt(formatSyncTime(new Date()));
      }
    },
    [supabase, pushProgressToSupabase]
  );

  // Load persisted local data on mount (client-only to prevent hydration mismatch)
  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const muted = localStorage.getItem(SOUND_MUTE_KEY) === 'true';
        setSoundMuted(muted);

        const savedVoice = localStorage.getItem(VOICE_MODE_KEY);
        if (isTTSVoiceMode(savedVoice)) {
          setTtsVoiceMode(savedVoice);
        }

        let uid = localStorage.getItem(DEVICE_UID_KEY);
        if (!uid) {
          uid = `local-${simpleHash(`${Date.now()}-${Math.random()}`)}`;
          localStorage.setItem(DEVICE_UID_KEY, uid);
        }
        setDeviceUid(uid);

        const rawProg = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (rawProg) {
          const data = JSON.parse(rawProg) as Partial<ProgressSnapshot>;
          setRoadmapDone(
            new Set(Array.isArray(data.roadmapDone) ? data.roadmapDone : [])
          );
          setKanjiMastered(
            new Set(Array.isArray(data.kanjiMastered) ? data.kanjiMastered : [])
          );
          setKanjiRecall(parseKanjiRecallMap(data.kanjiRecall));
          setVocabMastered(
            new Set(Array.isArray(data.vocabMastered) ? data.vocabMastered : [])
          );
          setBunpouMastered(
            new Set(
              Array.isArray(data.bunpouMastered) ? data.bunpouMastered : []
            )
          );
        }
      } catch {
        // ignore malformed storage
      } finally {
        setHydrated(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Initialize Supabase Auth listener after local hydration
  useEffect(() => {
    if (!hydrated || !supabase) return;
    let active = true;

    supabase.auth
      .getUser()
      .then(({ data: { user } }) => {
        if (!active) return;
        if (user) {
          void syncFromSupabase(user, { mergeWithLocal: false });
        } else {
          setAccount(null);
          setSyncState('local');
        }
      })
      .catch(() => {
        if (active) setSyncState('local');
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      if (event === 'SIGNED_OUT' || !session?.user) {
        setAccount(null);
        setSyncState('local');
        setLastSyncedAt(null);
      } else if (event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED') {
        setAccount((prev) =>
          userToProfile(session.user, prev?.displayName)
        );
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [hydrated, supabase, syncFromSupabase]);

  // Persist progress locally + debounced upsert to Supabase when signed in
  useEffect(() => {
    if (!hydrated) return;

    const snapshot: ProgressSnapshot = {
      roadmapDone: Array.from(roadmapDone),
      kanjiMastered: Array.from(kanjiMastered),
      kanjiRecall,
      vocabMastered: Array.from(vocabMastered),
      bunpouMastered: Array.from(bunpouMastered),
      updatedAt: Date.now(),
    };
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // ignore storage errors
    }

    if (skipNextCloudPushRef.current) {
      skipNextCloudPushRef.current = false;
      return;
    }

    const activeAccount = accountRef.current;
    if (!supabase || !activeAccount) return;

    if (cloudPushTimerRef.current) clearTimeout(cloudPushTimerRef.current);
    cloudPushTimerRef.current = setTimeout(() => {
      void pushProgressToSupabase(activeAccount, {
        roadmapDone,
        kanjiMastered,
        kanjiRecall,
        vocabMastered,
        bunpouMastered,
      });
    }, 400);
  }, [
    hydrated,
    roadmapDone,
    kanjiMastered,
    kanjiRecall,
    vocabMastered,
    bunpouMastered,
    supabase,
    pushProgressToSupabase,
  ]);

  const stopCurrentAudio = useCallback(() => {
    if (ttsAbortRef.current) {
      ttsAbortRef.current.abort();
      ttsAbortRef.current = null;
    }
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current.currentTime = 0;
      activeAudioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore speech synthesis cancel errors
      }
    }
  }, []);

  // Clean up audio & cached blob URLs on unmount, and preload static audio manifest once
  useEffect(() => {
    let active = true;
    void fetch(AUDIO_MANIFEST_URL)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: unknown) => {
        if (active && data && typeof data === 'object') {
          staticAudioManifestRef.current = data as Record<string, string>;
        }
      })
      .catch(() => {
        // manifest optional before pre-generation
      });

    const cache = ttsBlobCacheRef.current;
    return () => {
      active = false;
      stopCurrentAudio();
      cache.forEach((url) => URL.revokeObjectURL(url));
      cache.clear();
    };
  }, [stopCurrentAudio]);

  // Fallback to browser Web Speech API (preferring natural/neural voices)
  const speakWithWebSpeech = useCallback((text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ja-JP';
      utter.rate = 0.92;
      const voices = window.speechSynthesis.getVoices();
      const jpVoices = voices.filter(
        (v) => v.lang && v.lang.toLowerCase().startsWith('ja')
      );
      const preferredVoice =
        jpVoices.find((v) => /natural|neural|nanami|keita/i.test(v.name)) ||
        jpVoices[0];
      if (preferredVoice) utter.voice = preferredVoice;
      window.speechSynthesis.speak(utter);
    } catch {
      // ignore speech synthesis errors
    }
  }, []);

  // Helper to cache and play a fetched audio blob URL
  const cacheAndPlayBlob = useCallback(
    (cacheKey: string, blob: Blob, fallbackText: string) => {
      const objectUrl = URL.createObjectURL(blob);
      const cache = ttsBlobCacheRef.current;
      if (cache.size >= 200) {
        const oldestKey = cache.keys().next().value;
        if (oldestKey !== undefined) {
          const oldestUrl = cache.get(oldestKey);
          if (oldestUrl) URL.revokeObjectURL(oldestUrl);
          cache.delete(oldestKey);
        }
      }
      cache.set(cacheKey, objectUrl);

      const audio = new Audio(objectUrl);
      activeAudioRef.current = audio;
      audio.onended = () => {
        if (activeAudioRef.current === audio) {
          activeAudioRef.current = null;
        }
      };
      audio.onerror = () => {
        if (activeAudioRef.current === audio) {
          activeAudioRef.current = null;
        }
        speakWithWebSpeech(fallbackText);
      };
      void audio.play().catch(() => {
        if (activeAudioRef.current === audio) {
          activeAudioRef.current = null;
        }
        speakWithWebSpeech(fallbackText);
      });
    },
    [speakWithWebSpeech]
  );

  // Play pre-generated static audio from public/audio first; fall back to /api/tts only if missing
  const speakJP = useCallback(
    (text: string, voiceOverride?: GeminiVoiceName) => {
      const cleaned = text.trim();
      if (soundMuted || !cleaned || typeof window === 'undefined') return;

      stopCurrentAudio();

      const voice = voiceOverride ?? resolveVoiceForText(ttsVoiceMode, cleaned);
      const cacheKey = buildSingleAudioKey(voice, cleaned);

      const staticUrl = staticAudioManifestRef.current[cacheKey];
      const cachedUrl = staticUrl || ttsBlobCacheRef.current.get(cacheKey);
      if (cachedUrl) {
        const audio = new Audio(cachedUrl);
        activeAudioRef.current = audio;
        audio.onended = () => {
          if (activeAudioRef.current === audio) {
            activeAudioRef.current = null;
          }
        };
        audio.onerror = () => {
          if (activeAudioRef.current === audio) {
            activeAudioRef.current = null;
          }
          speakWithWebSpeech(cleaned);
        };
        void audio.play().catch(() => {
          if (activeAudioRef.current === audio) {
            activeAudioRef.current = null;
          }
          speakWithWebSpeech(cleaned);
        });
        return;
      }

      const controller = new AbortController();
      ttsAbortRef.current = controller;

      void fetch(
        `/api/tts?text=${encodeURIComponent(cleaned)}&voice=${encodeURIComponent(voice)}`,
        { signal: controller.signal }
      )
        .then(async (res) => {
          if (!res.ok) throw new Error(`TTS HTTP ${res.status}`);
          const blob = await res.blob();
          if (controller.signal.aborted) return;
          cacheAndPlayBlob(cacheKey, blob, cleaned);
        })
        .catch((err: unknown) => {
          if (err instanceof DOMException && err.name === 'AbortError') {
            return;
          }
          speakWithWebSpeech(cleaned);
        });
    },
    [
      soundMuted,
      ttsVoiceMode,
      stopCurrentAudio,
      cacheAndPlayBlob,
      speakWithWebSpeech,
    ]
  );

  // Multi-speaker dialog TTS
  const speakDialog = useCallback(
    (payload: SpeakDialogPayload) => {
      if (
        soundMuted ||
        typeof window === 'undefined' ||
        payload.lines.length === 0
      ) {
        return;
      }

      const cleanedLines = payload.lines
        .map((line) => ({
          speaker: line.speaker,
          text: line.text.trim(),
        }))
        .filter((line) => line.text.length > 0);
      if (cleanedLines.length === 0) return;

      stopCurrentAudio();

      const fallbackText = cleanedLines.map((l) => l.text).join(' ');
      const baseKey = buildDialogAudioKey(payload.speakers, cleanedLines);
      const cacheKey = payload.provider
        ? `${payload.provider}|${payload.model || 'eleven_v4'}|${baseKey}`
        : baseKey;

      const staticUrl = staticAudioManifestRef.current[baseKey];
      const cachedUrl = staticUrl || ttsBlobCacheRef.current.get(cacheKey);
      if (cachedUrl) {
        const audio = new Audio(cachedUrl);
        activeAudioRef.current = audio;
        audio.onended = () => {
          if (activeAudioRef.current === audio) {
            activeAudioRef.current = null;
          }
        };
        audio.onerror = () => {
          if (activeAudioRef.current === audio) {
            activeAudioRef.current = null;
          }
          speakWithWebSpeech(fallbackText);
        };
        void audio.play().catch(() => {
          if (activeAudioRef.current === audio) {
            activeAudioRef.current = null;
          }
          speakWithWebSpeech(fallbackText);
        });
        return;
      }

      const controller = new AbortController();
      ttsAbortRef.current = controller;

      void fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          speakers: payload.speakers,
          lines: cleanedLines,
          ...(payload.provider ? { provider: payload.provider } : {}),
          ...(payload.model ? { model: payload.model } : {}),
        }),
        signal: controller.signal,
      })
        .then(async (res) => {
          if (!res.ok) throw new Error(`Dialog TTS HTTP ${res.status}`);
          const blob = await res.blob();
          if (controller.signal.aborted) return;
          cacheAndPlayBlob(cacheKey, blob, fallbackText);
        })
        .catch((err: unknown) => {
          if (err instanceof DOMException && err.name === 'AbortError') {
            return;
          }
          speakWithWebSpeech(fallbackText);
        });
    },
    [soundMuted, stopCurrentAudio, cacheAndPlayBlob, speakWithWebSpeech]
  );

  const handleChangeTtsVoiceMode = useCallback(
    (nextMode: TTSVoiceMode) => {
      setTtsVoiceMode(nextMode);
      stopCurrentAudio();
      try {
        localStorage.setItem(VOICE_MODE_KEY, nextMode);
      } catch {
        // ignore
      }
      if (nextMode === 'auto') {
        showToast('🎭 Suara: Beragam (Cowok, Cewek, Muda & Senior)');
      } else {
        const opt = getVoiceOption(nextMode);
        showToast(`${opt.emoji} Suara: ${opt.label}`);
      }
    },
    [stopCurrentAudio, showToast]
  );

  const toggleSoundMuted = () => {
    setSoundMuted((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SOUND_MUTE_KEY, String(next));
      } catch {
        // ignore
      }
      if (next) {
        stopCurrentAudio();
      }
      showToast(
        next
          ? '🔇 Suara pelafalan dimatikan'
          : '🔊 Suara pelafalan diaktifkan'
      );
      return next;
    });
  };

  // Mastery toggle callbacks
  const toggleRoadmapItem = useCallback((id: string) => {
    setRoadmapDone((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const resetRoadmap = useCallback(() => {
    const levelItemIds = new Set(
      config.roadmapData.flatMap((phase) => phase.items.map((it) => it.id))
    );
    setRoadmapDone((prev) => {
      const next = new Set(prev);
      levelItemIds.forEach((id) => next.delete(id));
      return next;
    });
    showToast(`↺ Progres Roadmap ${config.label} telah direset.`);
  }, [config.label, config.roadmapData, showToast]);

  const toggleKanjiMastered = useCallback((kanjiChar: string) => {
    setKanjiMastered((prev) => {
      const next = new Set(prev);
      if (next.has(kanjiChar)) next.delete(kanjiChar);
      else next.add(kanjiChar);
      return next;
    });
  }, []);

  // Kanji Recall (Day 1 - Day 7) callbacks
  const handleAddOrResetRecall = useCallback(
    (kanjiChar: string) => {
      const result = addOrResetKanjiRecall(
        progressRef.current.kanjiRecall,
        kanjiChar
      );
      setKanjiRecall(result.nextMap);
      setKanjiMastered((prev) => {
        if (!prev.has(kanjiChar)) return prev;
        const next = new Set(prev);
        next.delete(kanjiChar);
        return next;
      });
      if (result.wasReset && result.previousDay && result.previousDay > 1) {
        showToast(
          `🔁 Kanji 「${kanjiChar}」 direset dari Day ${result.previousDay} ke Day 1.`
        );
      } else if (result.wasReset) {
        showToast(`🔁 Kanji 「${kanjiChar}」 tetap di Recall Day 1.`);
      } else {
        showToast(`🔁 Kanji 「${kanjiChar}」 masuk Recall (Day 1 / 7).`);
      }
    },
    [showToast]
  );

  const handleMarkRecallRemembered = useCallback(
    (kanjiChar: string) => {
      const result = markRecallRemembered(
        progressRef.current.kanjiRecall,
        kanjiChar
      );
      if (result.lockedUntil) {
        showToast(
          `🔒 Kanji 「${kanjiChar}」 baru bisa dibuka pada ${formatIndonesianDate(result.lockedUntil, 'long')}.`
        );
        return;
      }
      setKanjiRecall(result.nextMap);
      if (result.graduated) {
        setKanjiMastered((prev) => {
          const next = new Set(prev);
          next.add(kanjiChar);
          return next;
        });
        showToast(
          `🏆 Selamat! Kanji 「${kanjiChar}」 lulus Recall 7 hari & ditandai Hafal!`
        );
      } else if (result.nextDay && result.nextReviewDate) {
        showToast(
          `✅ Mantap! Kanji 「${kanjiChar}」 naik ke Day ${result.nextDay} / 7 (terbuka ${formatIndonesianDate(result.nextReviewDate, 'short')}).`
        );
      }
    },
    [showToast]
  );

  const handleMarkRecallForgotten = useCallback(
    (kanjiChar: string) => {
      const result = markRecallForgotten(
        progressRef.current.kanjiRecall,
        kanjiChar
      );
      if (result.lockedUntil) {
        showToast(
          `🔒 Kanji 「${kanjiChar}」 baru bisa dibuka pada ${formatIndonesianDate(result.lockedUntil, 'long')}.`
        );
        return;
      }
      setKanjiRecall(result.nextMap);
      setKanjiMastered((prev) => {
        if (!prev.has(kanjiChar)) return prev;
        const next = new Set(prev);
        next.delete(kanjiChar);
        return next;
      });
      if (result.previousDay && result.previousDay > 1) {
        showToast(
          `↺ Lupa di Day ${result.previousDay}! Kanji 「${kanjiChar}」 ulang dari Day 1.`
        );
      } else {
        showToast(
          `🔁 Kanji 「${kanjiChar}」 tetap di Day 1. Semangat ulang lagi!`
        );
      }
    },
    [showToast]
  );

  const handleRemoveRecall = useCallback(
    (kanjiChar: string) => {
      setKanjiRecall((prev) => removeKanjiFromRecall(prev, kanjiChar));
      showToast(`🗑️ Kanji 「${kanjiChar}」 dihapus dari daftar Recall.`);
    },
    [showToast]
  );

  const toggleVocabMastered = useCallback((vocabId: string) => {
    setVocabMastered((prev) => {
      const next = new Set(prev);
      if (next.has(vocabId)) next.delete(vocabId);
      else next.add(vocabId);
      return next;
    });
  }, []);

  const toggleBunpouMastered = useCallback((bunpouId: string) => {
    setBunpouMastered((prev) => {
      const next = new Set(prev);
      if (next.has(bunpouId)) next.delete(bunpouId);
      else next.add(bunpouId);
      return next;
    });
  }, []);

  // Supabase Auth handlers
  const handleAccountRegister = async (
    displayNameRaw: string,
    emailRaw: string,
    password: string
  ): Promise<AuthActionResult> => {
    if (!supabase) {
      return { ok: false, error: 'Supabase belum dikonfigurasi.' };
    }
    const displayName = displayNameRaw.trim();
    const email = emailRaw.trim().toLowerCase();

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { display_name: displayName },
      },
    });

    if (error) {
      return { ok: false, error: formatAuthError(error.message) };
    }

    if (data.user && data.session) {
      await syncFromSupabase(data.user, {
        mergeWithLocal: true,
        preferredDisplayName: displayName,
      });
      showToast(`✅ Akun ${displayName || email} berhasil dibuat & tersinkron!`);
      return { ok: true };
    }

    showToast('📧 Cek email kamu untuk konfirmasi pendaftaran!');
    return {
      ok: true,
      info: 'Pendaftaran berhasil! Silakan klik tautan konfirmasi yang dikirim ke email kamu, lalu masuk melalui tab Masuk Akun.',
    };
  };

  const handleAccountLogin = async (
    emailRaw: string,
    password: string,
    mergeProgress: boolean
  ): Promise<AuthActionResult> => {
    if (!supabase) {
      return { ok: false, error: 'Supabase belum dikonfigurasi.' };
    }
    const email = emailRaw.trim().toLowerCase();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return { ok: false, error: formatAuthError(error.message) };
    }

    if (data.user) {
      await syncFromSupabase(data.user, { mergeWithLocal: mergeProgress });
      const profile = userToProfile(data.user);
      showToast(`☁️ Berhasil masuk sebagai ${profile.displayName}!`);
    }
    return { ok: true };
  };

  const handleAccountLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setAccount(null);
    setSyncState('local');
    setLastSyncedAt(null);
    showToast('Keluar dari akun. Progres tetap tersimpan di perangkat ini.');
  };

  const handleManualSync = async () => {
    if (!supabase || !account) return;
    const ok = await pushProgressToSupabase(account, progressRef.current);
    showToast(
      ok
        ? '☁️ Progres berhasil disinkronkan ke Supabase!'
        : '⚠️ Gagal sinkronisasi. Periksa koneksi internetmu.'
    );
  };

  const handleCopyUid = async () => {
    const idToCopy = account ? account.id : deviceUid;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(idToCopy);
      } else {
        const ta = document.createElement('textarea');
        ta.value = idToCopy;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast('📋 ID berhasil disalin!');
    } catch {
      showToast('Gagal menyalin ID.');
    }
  };

  // Level-scoped progress counters
  const roadmapDoneCount = useMemo(
    () =>
      config.roadmapData.reduce(
        (sum, phase) =>
          sum + phase.items.filter((it) => roadmapDone.has(it.id)).length,
        0
      ),
    [config.roadmapData, roadmapDone]
  );

  const kanjiDoneCount = useMemo(
    () =>
      config.allKanjiList.filter((item) => kanjiMastered.has(item.k)).length,
    [config.allKanjiList, kanjiMastered]
  );

  const recallActiveCount = useMemo(
    () =>
      config.allKanjiList.filter((item) => Boolean(kanjiRecall[item.k])).length,
    [config.allKanjiList, kanjiRecall]
  );

  const recallDueCount = useMemo(
    () =>
      config.allKanjiList.filter((item) => {
        const entry = kanjiRecall[item.k];
        return entry ? isRecallDue(entry) : false;
      }).length,
    [config.allKanjiList, kanjiRecall]
  );

  const vocabDoneCount = useMemo(
    () =>
      config.allVocabList.filter((item) => vocabMastered.has(item.id)).length,
    [config.allVocabList, vocabMastered]
  );

  const bunpouDoneCount = useMemo(
    () =>
      config.allBunpouList.filter((item) => bunpouMastered.has(item.id)).length,
    [config.allBunpouList, bunpouMastered]
  );

  const roadmapPercent = config.totalRoadmapItems
    ? Math.round((roadmapDoneCount / config.totalRoadmapItems) * 100)
    : 0;

  const navTabs: NavTabItem[] = useMemo(() => {
    const tabs: NavTabItem[] = [
      {
        key: 'roadmap',
        icon: '🗺️',
        label: 'Roadmap',
        shortLabel: 'Roadmap',
        description: config.roadmapDescription,
        progressLabel: `${roadmapDoneCount}/${config.totalRoadmapItems} selesai`,
      },
    ];

    if (config.includeAksara) {
      tabs.push({
        key: 'aksara',
        icon: 'あ',
        label: 'Aksara',
        shortLabel: 'Aksara',
        description: 'Tabel Gojuon Hiragana & Katakana dengan audio',
        progressLabel: 'Hiragana & Katakana',
      });
    }

    tabs.push(
      {
        key: 'kanji',
        icon: '漢',
        label: `Kanji ${config.label}`,
        shortLabel: 'Kanji',
        description: 'Daftar kanji, flashcard 3D, kuis & latihan menulis',
        badge: config.allKanjiList.length,
        badgeTone: 'sakura',
        progressLabel: `${kanjiDoneCount}/${config.allKanjiList.length} hafal`,
      },
      {
        key: 'recall',
        icon: '🔁',
        label: 'Recall Kanji',
        shortLabel: 'Recall',
        description: 'Ulang kanji yang lupa selama 7 hari (Day 1 – Day 7)',
        badge: recallDueCount > 0 ? recallDueCount : recallActiveCount,
        badgeTone: recallDueCount > 0 ? 'sakura' : 'indigo',
        progressLabel:
          recallActiveCount === 0
            ? 'Belum ada kanji lupa'
            : recallDueCount > 0
              ? `${recallDueCount} siap • ${recallActiveCount} aktif`
              : `${recallActiveCount} aktif • beres hari ini`,
      },
      {
        key: 'kosakata',
        icon: '📖',
        label: 'Kosakata',
        shortLabel: 'Kata',
        description: `Kamus kosakata ${config.label}, flashcard, kuis & menulis`,
        badge: config.allVocabList.length,
        badgeTone: 'indigo',
        progressLabel: `${vocabDoneCount}/${config.allVocabList.length} hafal`,
      },
      {
        key: 'bunpou',
        icon: '📘',
        label: 'Tata Bahasa',
        shortLabel: 'Bunpou',
        description: `Pola kalimat & tata bahasa ${config.label}`,
        badge: config.allBunpouList.length,
        badgeTone: 'sakura',
        progressLabel: `${bunpouDoneCount}/${config.allBunpouList.length} hafal`,
      },
      {
        key: 'kuis',
        icon: '✍️',
        label: 'Latihan Soal',
        shortLabel: 'Kuis',
        description: config.quizNavDescription,
        badge: config.totalQuizCount,
        badgeTone: 'indigo',
        progressLabel: config.quizNavProgressLabel,
      }
    );

    return tabs;
  }, [
    bunpouDoneCount,
    config,
    kanjiDoneCount,
    recallActiveCount,
    recallDueCount,
    roadmapDoneCount,
    vocabDoneCount,
  ]);

  return (
    <>
      <AppShell
        level={level}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        navTabs={navTabs}
        roadmapPercent={roadmapPercent}
        stats={{
          roadmapDone: roadmapDoneCount,
          roadmapTotal: config.totalRoadmapItems,
          kanjiDone: kanjiDoneCount,
          kanjiTotal: config.allKanjiList.length,
          vocabDone: vocabDoneCount,
          vocabTotal: config.allVocabList.length,
          bunpouDone: bunpouDoneCount,
          bunpouTotal: config.allBunpouList.length,
        }}
        soundMuted={soundMuted}
        onToggleSound={toggleSoundMuted}
        ttsVoiceMode={ttsVoiceMode}
        onChangeTtsVoiceMode={handleChangeTtsVoiceMode}
        account={account}
        cloudEnabled={cloudEnabled}
        syncState={syncState}
        lastSyncedAt={lastSyncedAt}
        onOpenAccountModal={() => setAccountModalOpen(true)}
        toastMsg={toastMsg}
        toastVisible={toastVisible}
      >
        {activeTab === 'roadmap' && (
          <RoadmapSection
            roadmapDone={roadmapDone}
            onToggleItem={toggleRoadmapItem}
            onResetRoadmap={resetRoadmap}
            levelLabel={config.label}
            targetLabel={config.roadmapTargetLabel}
            roadmapData={config.roadmapData}
          />
        )}

        {activeTab === 'aksara' && config.includeAksara && (
          <AksaraSection speakJP={speakJP} />
        )}

        {activeTab === 'kanji' && (
          <KanjiSection
            kanjiMastered={kanjiMastered}
            onToggleMastered={toggleKanjiMastered}
            kanjiRecall={kanjiRecall}
            onAddToRecall={handleAddOrResetRecall}
            speakJP={speakJP}
            levelLabel={config.label}
            kanjiGroups={config.kanjiGroups}
            allKanjiList={config.allKanjiList}
          />
        )}

        {activeTab === 'recall' && (
          <RecallSection
            allKanjiList={config.allKanjiList}
            kanjiMastered={kanjiMastered}
            kanjiRecall={kanjiRecall}
            onAddOrResetRecall={handleAddOrResetRecall}
            onMarkRemembered={handleMarkRecallRemembered}
            onMarkForgotten={handleMarkRecallForgotten}
            onRemoveRecall={handleRemoveRecall}
            onOpenKanjiTab={() => setActiveTab('kanji')}
            speakJP={speakJP}
            levelLabel={config.label}
          />
        )}

        {activeTab === 'kosakata' && (
          <VocabSection
            vocabMastered={vocabMastered}
            onToggleMastered={toggleVocabMastered}
            speakJP={speakJP}
            levelLabel={config.label}
            vocabGroups={config.vocabGroups}
            allVocabList={config.allVocabList}
          />
        )}

        {activeTab === 'bunpou' && (
          <BunpouSection
            bunpouMastered={bunpouMastered}
            onToggleMastered={toggleBunpouMastered}
            speakJP={speakJP}
            levelLabel={config.label}
            bunpouGroups={config.bunpouGroups}
            allBunpouList={config.allBunpouList}
            subtitle={config.bunpouSubtitle}
          />
        )}

        {activeTab === 'kuis' && (
          <QuizSection
            speakJP={speakJP}
            speakDialog={speakDialog}
            levelLabel={config.label}
            topicGroups={config.quizTopicGroups}
            showDictation={config.includeDictation}
          />
        )}
      </AppShell>

      {/* ================= ACCOUNT & SYNC MODAL ================= */}
      <AccountModal
        isOpen={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
        account={account}
        cloudEnabled={cloudEnabled}
        syncState={syncState}
        lastSyncedAt={lastSyncedAt}
        deviceUid={deviceUid}
        levelLabel={config.label}
        stats={{
          roadmap: roadmapDoneCount,
          kanji: kanjiDoneCount,
          vocab: vocabDoneCount,
          bunpou: bunpouDoneCount,
        }}
        totals={{
          roadmap: config.totalRoadmapItems,
          kanji: config.allKanjiList.length,
          vocab: config.allVocabList.length,
          bunpou: config.allBunpouList.length,
        }}
        onLogin={handleAccountLogin}
        onRegister={handleAccountRegister}
        onLogout={handleAccountLogout}
        onManualSync={handleManualSync}
        onCopyUid={handleCopyUid}
      />
    </>
  );
}
