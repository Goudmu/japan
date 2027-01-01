'use client';

import React from 'react';
import Link from 'next/link';
import type { AccountProfile, SyncState } from '@/components/AccountModal';
import { TTS_VOICES, type TTSVoiceMode } from '@/lib/tts-voices';

export type JlptLevel = 'n5' | 'n4';

export type TabKey =
  | 'roadmap'
  | 'aksara'
  | 'kanji'
  | 'recall'
  | 'kosakata'
  | 'bunpou'
  | 'kuis';

export interface NavTabItem {
  key: TabKey;
  icon: string;
  label: string;
  shortLabel: string;
  description: string;
  badge?: number;
  badgeTone?: 'sakura' | 'indigo';
  progressLabel?: string;
}

interface AppShellProps {
  level?: JlptLevel;
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
  navTabs: NavTabItem[];
  roadmapPercent: number;
  stats: {
    roadmapDone: number;
    roadmapTotal: number;
    kanjiDone: number;
    kanjiTotal: number;
    vocabDone: number;
    vocabTotal: number;
    bunpouDone: number;
    bunpouTotal: number;
  };
  soundMuted: boolean;
  onToggleSound: () => void;
  ttsVoiceMode: TTSVoiceMode;
  onChangeTtsVoiceMode: (mode: TTSVoiceMode) => void;
  account: AccountProfile | null;
  cloudEnabled: boolean;
  syncState: SyncState;
  lastSyncedAt: string | null;
  onOpenAccountModal: () => void;
  toastMsg: string;
  toastVisible: boolean;
  children: React.ReactNode;
}

export default function AppShell({
  level = 'n5',
  activeTab,
  onSelectTab,
  navTabs,
  roadmapPercent,
  stats,
  soundMuted,
  onToggleSound,
  ttsVoiceMode,
  onChangeTtsVoiceMode,
  account,
  cloudEnabled,
  syncState,
  lastSyncedAt,
  onOpenAccountModal,
  toastMsg,
  toastVisible,
  children,
}: AppShellProps) {
  const currentTab = navTabs.find((t) => t.key === activeTab) ?? navTabs[0];
  const levelLabel = level === 'n4' ? 'N4' : 'N5';
  const otherLevel: JlptLevel = level === 'n4' ? 'n5' : 'n4';
  const otherLevelLabel = otherLevel.toUpperCase();
  const mobileGridClass =
    navTabs.length === 5
      ? 'grid-cols-5'
      : navTabs.length === 6
        ? 'grid-cols-6'
        : 'grid-cols-7';

  const statusDotClass = (() => {
    if (!account) return cloudEnabled ? 'bg-amber-400' : 'bg-slate-400';
    if (syncState === 'syncing') return 'bg-amber-400 animate-pulse';
    if (syncState === 'error') return 'bg-sakura-500';
    return 'bg-emerald-500';
  })();

  const syncSubtitle = (() => {
    if (!account) {
      return cloudEnabled ? 'Masuk untuk sinkronisasi' : 'Tersimpan lokal';
    }
    if (syncState === 'syncing') return 'Menyimpan ke cloud...';
    if (syncState === 'error') return 'Gagal sinkronisasi';
    return lastSyncedAt ? `Sinkron ${lastSyncedAt}` : 'Cloud aktif';
  })();

  const kanjiPct = stats.kanjiTotal
    ? Math.round((stats.kanjiDone / stats.kanjiTotal) * 100)
    : 0;
  const vocabPct = stats.vocabTotal
    ? Math.round((stats.vocabDone / stats.vocabTotal) * 100)
    : 0;
  const bunpouPct = stats.bunpouTotal
    ? Math.round((stats.bunpouDone / stats.bunpouTotal) * 100)
    : 0;
  const overallPct = Math.round(
    (roadmapPercent + kanjiPct + vocabPct + bunpouPct) / 4
  );

  const femaleVoices = TTS_VOICES.filter((v) => v.gender === 'female');
  const maleVoices = TTS_VOICES.filter((v) => v.gender === 'male');

  const renderVoiceOptions = () => (
    <>
      <option value="auto">🎭 Beragam (Acak)</option>
      <optgroup label="Suara Perempuan">
        {femaleVoices.map((v) => (
          <option key={v.id} value={v.id}>
            {v.emoji} {v.label}
          </option>
        ))}
      </optgroup>
      <optgroup label="Suara Laki-laki">
        {maleVoices.map((v) => (
          <option key={v.id} value={v.id}>
            {v.emoji} {v.label}
          </option>
        ))}
      </optgroup>
    </>
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#fafaf9] text-slate-800">
      {/* =====================================================================
          TABLET UI (md .. < xl): COMPACT LEFT NAVIGATION RAIL
         ===================================================================== */}
      <aside
        aria-label="Navigasi Tablet"
        className="hidden md:flex xl:hidden flex-col items-center justify-between w-22 shrink-0 sticky top-0 h-screen bg-white border-r border-slate-200/90 py-4 px-2 z-40 shadow-2xs"
      >
        {/* Top Brand + Nav Rail */}
        <div className="flex flex-col items-center gap-3 w-full">
          <Link
            href="/"
            title="Kembali ke Menu Utama"
            className="w-11 h-11 rounded-2xl bg-sakura-600 text-white flex items-center justify-center font-jp font-bold text-xl shadow-sm hover:bg-sakura-700 transition-colors"
          >
            日
          </Link>

          <Link
            href={`/${otherLevel}`}
            title={`Pindah ke JLPT ${otherLevelLabel}`}
            className="w-full py-1.5 px-1 rounded-xl bg-indigojp-50 hover:bg-indigojp-100 text-indigojp-700 border border-indigojp-200/80 text-[10px] font-bold text-center transition-colors"
          >
            {levelLabel} → {otherLevelLabel}
          </Link>

          <nav className="flex flex-col items-center gap-1.5 w-full">
            {navTabs.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => onSelectTab(tab.key)}
                  title={tab.label}
                  className={`relative w-full py-2.5 px-1 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                    active
                      ? 'bg-sakura-50 text-sakura-600 shadow-2xs ring-1 ring-sakura-200/80'
                      : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {active && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-sakura-600" />
                  )}
                  <span className="text-lg leading-none">{tab.icon}</span>
                  <span className="text-[10px] font-bold leading-tight text-center truncate max-w-full">
                    {tab.shortLabel}
                  </span>
                  {tab.key === 'recall' && tab.badge !== undefined && tab.badge > 0 && (
                    <span className="absolute top-1 right-1 min-w-4 h-4 px-1 rounded-full bg-sakura-600 text-white text-[9px] font-bold flex items-center justify-center">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Rail Controls */}
        <div className="flex flex-col items-center gap-2.5 w-full pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onToggleSound}
            title={soundMuted ? 'Nyalakan suara' : 'Matikan suara'}
            aria-label="Matikan atau nyalakan suara pelafalan"
            className={`w-11 h-11 rounded-2xl border flex items-center justify-center text-base transition-all cursor-pointer ${
              soundMuted
                ? 'bg-sakura-50 border-sakura-200 text-sakura-700'
                : 'bg-slate-50 hover:bg-indigojp-50 border-slate-200 text-slate-700'
            }`}
          >
            {soundMuted ? '🔇' : '🔊'}
          </button>

          <button
            type="button"
            onClick={onOpenAccountModal}
            title={
              account
                ? `${account.displayName || account.email} (${syncSubtitle})`
                : 'Akun & Sinkronisasi'
            }
            className="relative w-11 h-11 rounded-2xl bg-indigojp-700 hover:bg-indigojp-800 text-white flex items-center justify-center font-bold text-sm shadow-sm transition-colors cursor-pointer"
          >
            {account
              ? (account.displayName || account.email || 'U')[0].toUpperCase()
              : '☁️'}
            <span
              className={`absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${statusDotClass}`}
            />
          </button>
        </div>
      </aside>

      {/* =====================================================================
          LAPTOP (xl) & LAYAR BESAR (>= 2xl): FULL STUDY WORKSPACE SIDEBAR
         ===================================================================== */}
      <aside
        aria-label="Navigasi Laptop dan Layar Besar"
        className="hidden xl:flex flex-col justify-between w-72 2xl:w-80 shrink-0 sticky top-0 h-screen bg-white border-r border-slate-200/90 p-5 2xl:p-6 z-40 overflow-y-auto"
      >
        <div className="space-y-6">
          {/* Brand Header */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 px-1">
              <Link
                href="/"
                className="flex items-center gap-3 min-w-0 group"
                title="Kembali ke Menu Utama"
              >
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sakura-500 to-sakura-700 text-white flex items-center justify-center font-jp font-bold text-2xl shadow-sm shrink-0 group-hover:scale-105 transition-transform">
                  日
                </div>
                <div className="min-w-0">
                  <h1 className="font-bold text-slate-900 text-lg leading-tight tracking-tight">
                    Nihongo <span className="text-sakura-600">{levelLabel}</span>
                  </h1>
                  <p className="text-xs text-slate-500 font-medium truncate">
                    Studio Belajar JLPT {levelLabel}
                  </p>
                </div>
              </Link>
              <Link
                href="/"
                title="Menu Utama"
                className="shrink-0 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-600 hover:text-slate-900 text-[11px] font-bold transition-colors"
              >
                🏠 Menu
              </Link>
            </div>

            {/* Level Switcher Pill (N5 <-> N4) */}
            <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl">
              <Link
                href="/n5"
                className={`py-1.5 px-2 rounded-lg text-xs font-bold text-center transition-all ${
                  level === 'n5'
                    ? 'bg-white text-sakura-600 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                🌸 JLPT N5
              </Link>
              <Link
                href="/n4"
                className={`py-1.5 px-2 rounded-lg text-xs font-bold text-center transition-all ${
                  level === 'n4'
                    ? 'bg-white text-indigojp-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ⛩️ JLPT N4
              </Link>
            </div>
          </div>

          {/* Live Mastery Overview Widget */}
          <div className="rounded-2xl bg-gradient-to-br from-indigojp-900 via-indigojp-800 to-slate-900 text-white p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigojp-200">
                Penguasaan JLPT {levelLabel}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-white/15 text-xs font-bold">
                {overallPct}%
              </span>
            </div>
            <div className="w-full h-2 bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-sakura-400 to-sakura-500 rounded-full transition-all duration-500"
                style={{ width: `${overallPct}%` }}
              />
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
              <div className="bg-white/10 rounded-xl px-2.5 py-1.5 flex items-center justify-between">
                <span className="text-indigojp-200">Roadmap</span>
                <span className="font-bold">{roadmapPercent}%</span>
              </div>
              <div className="bg-white/10 rounded-xl px-2.5 py-1.5 flex items-center justify-between">
                <span className="text-indigojp-200">Kanji</span>
                <span className="font-bold">
                  {stats.kanjiDone}/{stats.kanjiTotal}
                </span>
              </div>
              <div className="bg-white/10 rounded-xl px-2.5 py-1.5 flex items-center justify-between">
                <span className="text-indigojp-200">Kosakata</span>
                <span className="font-bold">
                  {stats.vocabDone}/{stats.vocabTotal}
                </span>
              </div>
              <div className="bg-white/10 rounded-xl px-2.5 py-1.5 flex items-center justify-between">
                <span className="text-indigojp-200">Bunpou</span>
                <span className="font-bold">
                  {stats.bunpouDone}/{stats.bunpouTotal}
                </span>
              </div>
            </div>
          </div>

          {/* Primary Navigation Menu */}
          <nav className="space-y-1">
            <div className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Modul Belajar
            </div>
            {navTabs.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => onSelectTab(tab.key)}
                  className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-sakura-50 text-sakura-700 font-bold shadow-2xs ring-1 ring-sakura-200/80'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 font-semibold'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center text-base shrink-0 ${
                        active
                          ? 'bg-sakura-600 text-white shadow-2xs'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {tab.icon}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm 2xl:text-[15px] leading-tight truncate">
                        {tab.label}
                      </div>
                      {tab.progressLabel && (
                        <div className="text-[11px] 2xl:text-xs font-medium text-slate-400 truncate mt-0.5">
                          {tab.progressLabel}
                        </div>
                      )}
                    </div>
                  </div>
                  {tab.badge !== undefined && (
                    <span
                      className={`shrink-0 text-[11px] px-2 py-0.5 rounded-full font-bold ${
                        active
                          ? 'bg-sakura-600 text-white'
                          : tab.badgeTone === 'sakura'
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

        {/* Bottom Sidebar Controls: Sound & Account Card */}
        <div className="space-y-2.5 pt-4 mt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onToggleSound}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
              soundMuted
                ? 'bg-sakura-50 border-sakura-200 text-sakura-700'
                : 'bg-slate-50 hover:bg-indigojp-50 border-slate-200 text-slate-700'
            }`}
          >
            <span className="flex items-center gap-2">
              <span>{soundMuted ? '🔇' : '🔊'}</span>
              <span>Suara Pelafalan JP</span>
            </span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                soundMuted
                  ? 'bg-sakura-200/70 text-sakura-800'
                  : 'bg-emerald-100 text-emerald-700'
              }`}
            >
              {soundMuted ? 'MATI' : 'AKTIF'}
            </span>
          </button>

          <label className="block space-y-1">
            <span className="text-[11px] font-semibold text-slate-500 px-1">
              Karakter Suara
            </span>
            <select
              value={ttsVoiceMode}
              disabled={soundMuted}
              onChange={(e) =>
                onChangeTtsVoiceMode(e.target.value as TTSVoiceMode)
              }
              aria-label="Pilih karakter suara pelafalan"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:border-indigojp-300 focus:outline-none focus:ring-2 focus:ring-indigojp-200 disabled:opacity-50 cursor-pointer"
            >
              {renderVoiceOptions()}
            </select>
          </label>

          <button
            type="button"
            onClick={onOpenAccountModal}
            className="w-full flex items-center gap-3 p-3 rounded-2xl bg-slate-50 hover:bg-indigojp-50/70 border border-slate-200 hover:border-indigojp-200 transition-all text-left cursor-pointer"
          >
            <div className="relative w-10 h-10 rounded-xl bg-indigojp-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
              {account
                ? (account.displayName || account.email || 'U')[0].toUpperCase()
                : '☁️'}
              <span
                className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${statusDotClass}`}
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-slate-900 truncate">
                {account
                  ? account.displayName || account.email
                  : cloudEnabled
                    ? 'Masuk / Sinkron Cloud'
                    : 'Mode Lokal'}
              </div>
              <div className="text-[11px] text-slate-500 truncate">
                {syncSubtitle}
              </div>
            </div>
            <span className="text-slate-400 text-xs">›</span>
          </button>
        </div>
      </aside>

      {/* =====================================================================
          CONTENT COLUMN (MOBILE TOP BAR + TABLET/LAPTOP TOP BAR + MAIN)
         ===================================================================== */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* ---------- MOBILE TOP APP BAR (< md) ---------- */}
        <header className="md:hidden sticky top-0 z-30 bg-white/92 backdrop-blur-md border-b border-slate-200/80 px-3.5 h-14 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Link
              href="/"
              aria-label="Kembali ke Menu Utama"
              title="Menu Utama"
              className="w-9 h-9 rounded-xl bg-sakura-600 text-white flex items-center justify-center font-jp font-bold text-lg shadow-2xs shrink-0"
            >
              日
            </Link>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-slate-900 text-sm truncate">
                  {currentTab.label}
                </span>
                <Link
                  href={`/${otherLevel}`}
                  title={`Ganti ke JLPT ${otherLevelLabel}`}
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-sakura-50 text-sakura-600 border border-sakura-200/70 shrink-0"
                >
                  {levelLabel} ⇄
                </Link>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-sakura-600 rounded-full transition-all duration-500"
                    style={{ width: `${roadmapPercent}%` }}
                  />
                </div>
                <span className="text-[10px] font-semibold text-slate-500">
                  {roadmapPercent}% Roadmap
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <select
              value={ttsVoiceMode}
              disabled={soundMuted}
              onChange={(e) =>
                onChangeTtsVoiceMode(e.target.value as TTSVoiceMode)
              }
              aria-label="Pilih karakter suara pelafalan"
              className="h-9 max-w-[116px] px-2 rounded-xl border border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigojp-200 disabled:opacity-50 cursor-pointer truncate"
            >
              {renderVoiceOptions()}
            </select>
            <button
              type="button"
              onClick={onToggleSound}
              aria-label="Matikan atau nyalakan suara pelafalan"
              className={`w-9 h-9 rounded-xl border flex items-center justify-center text-sm transition-colors cursor-pointer ${
                soundMuted
                  ? 'bg-sakura-50 border-sakura-200 text-sakura-700'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              {soundMuted ? '🔇' : '🔊'}
            </button>
            <button
              type="button"
              onClick={onOpenAccountModal}
              aria-label="Akun dan Sinkronisasi"
              className="relative flex items-center gap-1.5 h-9 px-2.5 rounded-xl bg-indigojp-50 border border-indigojp-200 text-indigojp-700 text-xs font-bold cursor-pointer"
            >
              <span className={`w-2 h-2 rounded-full ${statusDotClass}`} />
              <span className="max-w-[72px] truncate">
                {account
                  ? (account.displayName || account.email).split(' ')[0]
                  : 'Akun'}
              </span>
            </button>
          </div>
        </header>

        {/* ---------- TABLET CONTEXT HEADER (md .. < xl) ---------- */}
        <header className="hidden md:flex xl:hidden sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-6 h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-sakura-50 text-sakura-600 flex items-center justify-center text-lg shrink-0">
              {currentTab.icon}
            </span>
            <div className="min-w-0">
              <h2 className="font-bold text-slate-900 text-base leading-tight truncate">
                {currentTab.label}
              </h2>
              <p className="text-xs text-slate-500 truncate">
                {currentTab.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <select
              value={ttsVoiceMode}
              disabled={soundMuted}
              onChange={(e) =>
                onChangeTtsVoiceMode(e.target.value as TTSVoiceMode)
              }
              aria-label="Pilih karakter suara pelafalan"
              className="h-9 max-w-[168px] px-2.5 rounded-full border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 hover:border-indigojp-300 focus:outline-none focus:ring-2 focus:ring-indigojp-200 disabled:opacity-50 cursor-pointer"
            >
              {renderVoiceOptions()}
            </select>
            <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200 rounded-full px-3.5 py-1.5">
              <span className="text-xs font-semibold text-slate-600">
                Roadmap
              </span>
              <div className="w-20 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sakura-600 rounded-full transition-all duration-500"
                  style={{ width: `${roadmapPercent}%` }}
                />
              </div>
              <span className="text-xs font-bold text-indigojp-700">
                {roadmapPercent}%
              </span>
            </div>
            <div className="hidden lg:flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-emerald-50 border border-emerald-200/80 px-3 py-1.5 rounded-full">
              <span className="text-emerald-600">✓</span>
              <span>
                {stats.kanjiDone + stats.vocabDone + stats.bunpouDone} Materi
                Hafal
              </span>
            </div>
          </div>
        </header>

        {/* ---------- LAPTOP & LAYAR BESAR TOP BAR (>= xl) ---------- */}
        <header className="hidden xl:flex sticky top-0 z-30 bg-[#fafaf9]/90 backdrop-blur-md border-b border-slate-200/70 px-7 2xl:px-10 h-16 2xl:h-18 items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="text-xs 2xl:text-sm font-semibold text-slate-400 hover:text-indigojp-700 transition-colors"
            >
              Menu Utama
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-xs 2xl:text-sm font-bold text-sakura-600">
              JLPT {levelLabel}
            </span>
            <span className="text-slate-300">/</span>
            <span className="inline-flex items-center gap-2 text-sm 2xl:text-base font-bold text-slate-900">
              <span>{currentTab.icon}</span>
              <span>{currentTab.label}</span>
            </span>
            <span className="text-xs 2xl:text-sm text-slate-500 hidden 2xl:inline">
              — {currentTab.description}
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs 2xl:text-sm font-semibold text-slate-600 shadow-2xs">
              🗺️ Roadmap {roadmapPercent}%
            </span>
            <span className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs 2xl:text-sm font-semibold text-slate-600 shadow-2xs">
              漢 {stats.kanjiDone}/{stats.kanjiTotal}
            </span>
            <span className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs 2xl:text-sm font-semibold text-slate-600 shadow-2xs">
              📖 {stats.vocabDone}/{stats.vocabTotal}
            </span>
            <span className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs 2xl:text-sm font-semibold text-slate-600 shadow-2xs">
              📘 {stats.bunpouDone}/{stats.bunpouTotal}
            </span>
          </div>
        </header>

        {/* ---------- MAIN WORKSPACE CONTENT ---------- */}
        <main className="flex-1 w-full max-w-none md:max-w-[960px] lg:max-w-[1140px] xl:max-w-[1320px] 2xl:max-w-[1640px] mx-auto px-3.5 sm:px-5 md:px-6 lg:px-7 xl:px-8 2xl:px-10 pt-4 sm:pt-5 md:pt-6 xl:pt-7 pb-24 md:pb-10">
          {children}
        </main>

        {/* ---------- FOOTER (TABLET, LAPTOP & LAYAR BESAR) ---------- */}
        <footer className="hidden md:block border-t border-slate-200/80 bg-white/80 py-4 mt-4">
          <div className="w-full md:max-w-[960px] lg:max-w-[1140px] xl:max-w-[1320px] 2xl:max-w-[1640px] mx-auto px-6 lg:px-7 xl:px-8 2xl:px-10 flex items-center justify-between text-xs 2xl:text-sm text-slate-500">
            <span>
              Nihongo {levelLabel} • Belajar Bahasa Jepang Mandiri dengan Terstruktur
            </span>
            <span className="font-jp font-medium text-slate-600">
              頑張ってね！(Ganbatte ne!)
            </span>
          </div>
        </footer>
      </div>

      {/* =====================================================================
          MOBILE BOTTOM NAVIGATION BAR (< md)
         ===================================================================== */}
      <nav
        aria-label="Navigasi Bawah HP"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_rgba(15,23,42,0.06)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className={`grid ${mobileGridClass} px-1 py-1.5`}>
          {navTabs.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onSelectTab(tab.key)}
                className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 px-0.5 rounded-xl transition-all cursor-pointer ${
                  active
                    ? 'text-sakura-600 bg-sakura-50/90'
                    : 'text-slate-500 active:bg-slate-100'
                }`}
              >
                {tab.key === 'recall' && tab.badge !== undefined && tab.badge > 0 && (
                  <span className="absolute top-0.5 right-1 min-w-4 h-4 px-1 rounded-full bg-sakura-600 text-white text-[9px] font-bold flex items-center justify-center">
                    {tab.badge}
                  </span>
                )}
                <span
                  className={`text-lg leading-none transition-transform ${
                    active ? 'scale-110' : ''
                  }`}
                >
                  {tab.icon}
                </span>
                <span
                  className={`text-[10px] leading-tight truncate max-w-full ${
                    active ? 'font-bold' : 'font-medium'
                  }`}
                >
                  {tab.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* =====================================================================
          TOAST NOTIFICATION (ABOVE BOTTOM NAV ON HP, BOTTOM-RIGHT ON TABLET/LAPTOP)
         ===================================================================== */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:right-6 z-50 transform transition-all duration-300 bg-slate-900 text-white text-xs sm:text-sm font-medium px-4 py-3 rounded-2xl shadow-xl text-center md:text-left pointer-events-none ${
          toastVisible
            ? 'translate-y-0 opacity-100'
            : 'translate-y-20 opacity-0'
        }`}
      >
        {toastMsg || 'Notifikasi'}
      </div>
    </div>
  );
}
