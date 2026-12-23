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

type TabKey = 'roadmap' | 'aksara' | 'kanji' | 'kosakata' | 'bunpou' | 'kuis';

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

  // Web Speech API (ja-JP)
  const speakJP = useCallback(
    (text: string) => {
      if (soundMuted || !text) return;
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'ja-JP';
        utter.rate = 0.92;
        const voices = window.speechSynthesis.getVoices();
        const jpVoice = voices.find(
          (v) => v.lang && v.lang.toLowerCase().startsWith('ja')
        );
        if (jpVoice) utter.voice = jpVoice;
        window.speechSynthesis.speak(utter);
      } catch {
        // ignore speech synthesis errors
      }
    },
    [soundMuted]
  );

  const toggleSoundMuted = () => {
    setSoundMuted((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SOUND_MUTE_KEY, String(next));
      } catch {
        // ignore
      }
      if (
        next &&
        typeof window !== 'undefined' &&
        'speechSynthesis' in window
      ) {
        window.speechSynthesis.cancel();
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

  const roadmapPercent = useMemo(() => {
    const done = ROADMAP_DATA.reduce(
      (sum, phase) =>
        sum + phase.items.filter((it) => roadmapDone.has(it.id)).length,
      0
    );
    return TOTAL_ROADMAP_ITEMS
      ? Math.round((done / TOTAL_ROADMAP_ITEMS) * 100)
      : 0;
  }, [roadmapDone]);

  const statusDotClass = (() => {
    if (!account) return cloudEnabled ? 'bg-amber-400' : 'bg-slate-400';
    if (syncState === 'syncing') return 'bg-amber-400 animate-pulse';
    if (syncState === 'error') return 'bg-sakura-500';
    return 'bg-emerald-500';
  })();

  const navTabs: {
    key: TabKey;
    icon: string;
    label: string;
    badge?: number;
    badgeTone?: 'sakura' | 'indigo';
  }[] = [
    { key: 'roadmap', icon: '🗺️', label: 'Roadmap' },
    { key: 'aksara', icon: 'あ', label: 'Aksara' },
    {
      key: 'kanji',
      icon: '漢',
      label: 'Kanji N5',
      badge: ALL_KANJI_LIST.length,
      badgeTone: 'sakura',
    },
    {
      key: 'kosakata',
      icon: '📖',
      label: 'Kosakata',
      badge: ALL_VOCAB_LIST.length,
      badgeTone: 'indigo',
    },
    {
      key: 'bunpou',
      icon: '📘',
      label: 'Tata Bahasa',
      badge: ALL_BUNPOU_LIST.length,
      badgeTone: 'sakura',
    },
    {
      key: 'kuis',
      icon: '✍️',
      label: 'Latihan Soal',
      badge: TOTAL_QUIZ_COUNT,
      badgeTone: 'indigo',
    },
  ];

  return (
    <>
      {/* ================= HEADER & NAVIGATION ================= */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Brand Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sakura-600 text-white flex items-center justify-center font-jp font-bold text-xl shadow-sm">
                日
              </div>
              <div>
                <h1 className="font-bold text-slate-900 text-base sm:text-lg leading-tight tracking-tight">
                  Nihongo <span className="text-sakura-600">N5</span>
                </h1>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
                  Panduan &amp; Roadmap JLPT N5
                </p>
              </div>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Global Progress Pill (Desktop) */}
              <div className="hidden md:flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-full px-4 py-1.5">
                <span className="text-xs font-medium text-slate-600">
                  Progres Roadmap
                </span>
                <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-sakura-600 rounded-full transition-all duration-500"
                    style={{ width: `${roadmapPercent}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-indigojp-700">
                  {roadmapPercent}%
                </span>
              </div>

              {/* Sound Mute/Unmute Toggle */}
              <button
                type="button"
                onClick={toggleSoundMuted}
                title="Matikan / nyalakan suara pelafalan"
                aria-label="Matikan atau nyalakan suara pelafalan"
                className={`flex items-center gap-1.5 border rounded-full px-3 py-1.5 transition-all shadow-2xs text-xs font-semibold cursor-pointer ${
                  soundMuted
                    ? 'bg-sakura-50 hover:bg-sakura-100 border-sakura-200 text-sakura-700'
                    : 'bg-white hover:bg-indigojp-50/70 border-slate-200 hover:border-indigojp-200 text-slate-700'
                }`}
              >
                <span>{soundMuted ? '🔇' : '🔊'}</span>
                <span className="hidden sm:inline">
                  {soundMuted ? 'Mati' : 'Suara'}
                </span>
              </button>

              {/* Account & Cloud Sync Button */}
              <button
                type="button"
                onClick={() => setAccountModalOpen(true)}
                className="flex items-center gap-2 bg-white hover:bg-indigojp-50/70 border border-slate-200 hover:border-indigojp-200 rounded-full px-3 sm:px-3.5 py-1.5 transition-all shadow-2xs cursor-pointer"
              >
                <span className={`w-2 h-2 rounded-full ${statusDotClass}`} />
                <span className="text-xs font-semibold text-slate-700 max-w-[110px] sm:max-w-[150px] truncate">
                  {account
                    ? account.displayName || account.email
                    : cloudEnabled
                      ? 'Masuk / Sinkron'
                      : 'Akun (Lokal)'}
                </span>
                <span className="text-xs text-indigojp-600">☁️</span>
              </button>
            </div>
          </div>

          {/* Main Tab Navigation */}
          <nav
            aria-label="Navigasi Utama"
            className="flex gap-1 overflow-x-auto no-scrollbar -mb-px pt-1"
          >
            {navTabs.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`whitespace-nowrap px-4 py-3 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 cursor-pointer ${
                    active
                      ? 'border-sakura-600 text-sakura-600'
                      : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                  {tab.badge !== undefined && (
                    <span
                      className={`text-[11px] px-1.5 py-0.5 rounded-full font-bold ${
                        tab.badgeTone === 'sakura'
                          ? 'bg-sakura-50 text-sakura-600'
                          : 'bg-indigojp-50 text-indigojp-700'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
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
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-slate-200 bg-white py-5 mt-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center text-xs text-slate-500">
          Nihongo N5 • Belajar Bahasa Jepang Mandiri dengan Terstruktur •
          頑張ってね！(Ganbatte ne!)
        </div>
      </footer>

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

      {/* ================= TOAST NOTIFICATION ================= */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-5 right-5 z-50 transform transition-all duration-300 bg-slate-900 text-white text-xs sm:text-sm font-medium px-4 py-3 rounded-xl shadow-lg pointer-events-none ${
          toastVisible
            ? 'translate-y-0 opacity-100'
            : 'translate-y-20 opacity-0'
        }`}
      >
        {toastMsg || 'Notifikasi'}
      </div>
    </>
  );
}
