'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { ROADMAP_DATA, TOTAL_ROADMAP_ITEMS } from '@/data/roadmap';
import { ALL_KANJI_LIST } from '@/data/kanji';
import { ALL_VOCAB_LIST } from '@/data/vocab';
import { ALL_BUNPOU_LIST } from '@/data/bunpou';
import { getAllQuizItems } from '@/data/quiz';
import { simpleHash } from '@/lib/utils';
import {
  createClient as createSupabaseClient,
  isSupabaseConfigured,
} from '@/lib/supabase/client';

import RoadmapSection from '@/components/RoadmapSection';
import AksaraSection from '@/components/AksaraSection';
import KanjiSection from '@/components/KanjiSection';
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
  vocabMastered: string[];
  bunpouMastered: string[];
  updatedAt: number;
}

const LOCAL_STORAGE_KEY = 'nihongo_n5_progress_v2';
const SOUND_MUTE_KEY = 'nihongo_n5_sound_muted';
const DEVICE_UID_KEY = 'nihongo_n5_device_uid_v1';

const TOTAL_QUIZ_COUNT = getAllQuizItems('all').length;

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

export default function NihongoN5Page() {
  const [activeTab, setActiveTab] = useState<TabKey>('roadmap');
  const [soundMuted, setSoundMuted] = useState(false);

  // Edge Neural TTS audio playback refs & client blob cache
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const ttsAbortRef = useRef<AbortController | null>(null);
  const ttsBlobCacheRef = useRef<Map<string, string>>(new Map());

  // Persisted progress sets
  const [roadmapDone, setRoadmapDone] = useState<Set<string>>(() => new Set());
  const [kanjiMastered, setKanjiMastered] = useState<Set<string>>(
    () => new Set()
  );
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
    vocabMastered,
    bunpouMastered,
  });
  useEffect(() => {
    progressRef.current = {
      roadmapDone,
      kanjiMastered,
      vocabMastered,
      bunpouMastered,
    };
  }, [roadmapDone, kanjiMastered, vocabMastered, bunpouMastered]);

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
          'display_name, roadmap_done, kanji_mastered, vocab_mastered, bunpou_mastered'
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
        // Brand-new account: seed cloud row with current device progress
        await pushProgressToSupabase(baseProfile, progressRef.current);
        return;
      }

      const local = progressRef.current;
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
            vocabMastered: new Set(data.vocab_mastered || []),
            bunpouMastered: new Set(data.bunpou_mastered || []),
          };

      skipNextCloudPushRef.current = true;
      setRoadmapDone(nextSets.roadmapDone);
      setKanjiMastered(nextSets.kanjiMastered);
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
        vocabMastered,
        bunpouMastered,
      });
    }, 400);
  }, [
    hydrated,
    roadmapDone,
    kanjiMastered,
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

  // Clean up audio & cached blob URLs on unmount
  useEffect(() => {
    const cache = ttsBlobCacheRef.current;
    return () => {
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

  // Microsoft Edge Neural TTS via /api/tts (with client blob cache & Web Speech fallback)
  const speakJP = useCallback(
    (text: string) => {
      const cleaned = text.trim();
      if (soundMuted || !cleaned || typeof window === 'undefined') return;

      stopCurrentAudio();

      const playUrl = (url: string) => {
        const audio = new Audio(url);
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
      };

      const cachedUrl = ttsBlobCacheRef.current.get(cleaned);
      if (cachedUrl) {
        playUrl(cachedUrl);
        return;
      }

      const controller = new AbortController();
      ttsAbortRef.current = controller;

      void fetch(`/api/tts?text=${encodeURIComponent(cleaned)}`, {
        signal: controller.signal,
      })
        .then(async (res) => {
          if (!res.ok) throw new Error(`TTS HTTP ${res.status}`);
          const blob = await res.blob();
          if (controller.signal.aborted) return;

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
          cache.set(cleaned, objectUrl);
          playUrl(objectUrl);
        })
        .catch((err: unknown) => {
          if (err instanceof DOMException && err.name === 'AbortError') {
            return;
          }
          speakWithWebSpeech(cleaned);
        });
    },
    [soundMuted, stopCurrentAudio, speakWithWebSpeech]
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
    setRoadmapDone(new Set());
    showToast('↺ Progres Roadmap telah direset.');
  }, [showToast]);

  const toggleKanjiMastered = useCallback((kanjiChar: string) => {
    setKanjiMastered((prev) => {
      const next = new Set(prev);
      if (next.has(kanjiChar)) next.delete(kanjiChar);
      else next.add(kanjiChar);
      return next;
    });
  }, []);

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

    // Email confirmation enabled in Supabase Auth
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

  const roadmapDoneCount = useMemo(
    () =>
      ROADMAP_DATA.reduce(
        (sum, phase) =>
          sum + phase.items.filter((it) => roadmapDone.has(it.id)).length,
        0
      ),
    [roadmapDone]
  );

  const roadmapPercent = TOTAL_ROADMAP_ITEMS
    ? Math.round((roadmapDoneCount / TOTAL_ROADMAP_ITEMS) * 100)
    : 0;

  const navTabs: NavTabItem[] = [
    {
      key: 'roadmap',
      icon: '🗺️',
      label: 'Roadmap',
      shortLabel: 'Roadmap',
      description: 'Target 12 minggu • 4 fase belajar terstruktur',
      progressLabel: `${roadmapDoneCount}/${TOTAL_ROADMAP_ITEMS} selesai`,
    },
    {
      key: 'aksara',
      icon: 'あ',
      label: 'Aksara',
      shortLabel: 'Aksara',
      description: 'Tabel Gojuon Hiragana & Katakana dengan audio',
      progressLabel: 'Hiragana & Katakana',
    },
    {
      key: 'kanji',
      icon: '漢',
      label: 'Kanji N5',
      shortLabel: 'Kanji',
      description: 'Daftar kanji, flashcard 3D, kuis & latihan menulis',
      badge: ALL_KANJI_LIST.length,
      badgeTone: 'sakura',
      progressLabel: `${kanjiMastered.size}/${ALL_KANJI_LIST.length} hafal`,
    },
    {
      key: 'kosakata',
      icon: '📖',
      label: 'Kosakata',
      shortLabel: 'Kata',
      description: 'Kamus kosakata N5, flashcard, kuis & menulis',
      badge: ALL_VOCAB_LIST.length,
      badgeTone: 'indigo',
      progressLabel: `${vocabMastered.size}/${ALL_VOCAB_LIST.length} hafal`,
    },
    {
      key: 'bunpou',
      icon: '📘',
      label: 'Tata Bahasa',
      shortLabel: 'Bunpou',
      description: 'Pola kalimat, partikel & contoh percakapan',
      badge: ALL_BUNPOU_LIST.length,
      badgeTone: 'sakura',
      progressLabel: `${bunpouMastered.size}/${ALL_BUNPOU_LIST.length} hafal`,
    },
    {
      key: 'kuis',
      icon: '✍️',
      label: 'Latihan Soal',
      shortLabel: 'Kuis',
      description: '5 tipe soal interaktif lintas 9 topik JLPT N5',
      badge: TOTAL_QUIZ_COUNT,
      badgeTone: 'indigo',
      progressLabel: 'Furigana, Isian, Susun, Dialog, Cerita',
    },
  ];

  return (
    <>
      <AppShell
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        navTabs={navTabs}
        roadmapPercent={roadmapPercent}
        stats={{
          roadmapDone: roadmapDoneCount,
          roadmapTotal: TOTAL_ROADMAP_ITEMS,
          kanjiDone: kanjiMastered.size,
          kanjiTotal: ALL_KANJI_LIST.length,
          vocabDone: vocabMastered.size,
          vocabTotal: ALL_VOCAB_LIST.length,
          bunpouDone: bunpouMastered.size,
          bunpouTotal: ALL_BUNPOU_LIST.length,
        }}
        soundMuted={soundMuted}
        onToggleSound={toggleSoundMuted}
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
          />
        )}

        {activeTab === 'aksara' && <AksaraSection speakJP={speakJP} />}

        {activeTab === 'kanji' && (
          <KanjiSection
            kanjiMastered={kanjiMastered}
            onToggleMastered={toggleKanjiMastered}
            speakJP={speakJP}
          />
        )}

        {activeTab === 'kosakata' && (
          <VocabSection
            vocabMastered={vocabMastered}
            onToggleMastered={toggleVocabMastered}
            speakJP={speakJP}
          />
        )}

        {activeTab === 'bunpou' && (
          <BunpouSection
            bunpouMastered={bunpouMastered}
            onToggleMastered={toggleBunpouMastered}
            speakJP={speakJP}
          />
        )}

        {activeTab === 'kuis' && <QuizSection speakJP={speakJP} />}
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
        stats={{
          roadmap: roadmapDone.size,
          kanji: kanjiMastered.size,
          vocab: vocabMastered.size,
          bunpou: bunpouMastered.size,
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
