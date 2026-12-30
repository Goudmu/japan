'use client';

import React, { useState } from 'react';
import { TOTAL_ROADMAP_ITEMS } from '@/data/roadmap';
import { ALL_KANJI_LIST } from '@/data/kanji';
import { ALL_VOCAB_LIST } from '@/data/vocab';
import { ALL_BUNPOU_LIST } from '@/data/bunpou';

export interface AccountProfile {
  id: string;
  email: string;
  displayName: string;
}

export type SyncState = 'local' | 'connecting' | 'syncing' | 'synced' | 'error';

export interface AuthActionResult {
  ok: boolean;
  error?: string;
  info?: string;
}

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  account: AccountProfile | null;
  cloudEnabled: boolean;
  syncState: SyncState;
  lastSyncedAt: string | null;
  deviceUid: string;
  stats: {
    roadmap: number;
    kanji: number;
    vocab: number;
    bunpou: number;
  };
  totals?: {
    roadmap: number;
    kanji: number;
    vocab: number;
    bunpou: number;
  };
  levelLabel?: string;
  onLogin: (
    email: string,
    password: string,
    mergeProgress: boolean
  ) => Promise<AuthActionResult>;
  onRegister: (
    displayName: string,
    email: string,
    password: string
  ) => Promise<AuthActionResult>;
  onLogout: () => Promise<void>;
  onManualSync: () => Promise<void>;
  onCopyUid: () => void;
}

export default function AccountModal({
  isOpen,
  onClose,
  account,
  cloudEnabled,
  syncState,
  lastSyncedAt,
  deviceUid,
  stats,
  totals,
  levelLabel = 'N5',
  onLogin,
  onRegister,
  onLogout,
  onManualSync,
  onCopyUid,
}: AccountModalProps) {
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [mergeProgress, setMergeProgress] = useState(true);
  const [loginError, setLoginError] = useState('');

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regError, setRegError] = useState('');
  const [regInfo, setRegInfo] = useState('');

  const [submitting, setSubmitting] = useState(false);

  const resolvedTotals = totals ?? {
    roadmap: TOTAL_ROADMAP_ITEMS,
    kanji: ALL_KANJI_LIST.length,
    vocab: ALL_VOCAB_LIST.length,
    bunpou: ALL_BUNPOU_LIST.length,
  };

  if (!isOpen) return null;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setSubmitting(true);
    try {
      const res = await onLogin(loginEmail, loginPassword, mergeProgress);
      if (!res.ok) {
        setLoginError(res.error || 'Gagal masuk ke akun.');
      } else {
        setLoginEmail('');
        setLoginPassword('');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    setRegInfo('');
    setSubmitting(true);
    try {
      const res = await onRegister(regName, regEmail, regPassword);
      if (!res.ok) {
        setRegError(res.error || 'Gagal membuat akun.');
      } else if (res.info) {
        setRegInfo(res.info);
        setRegPassword('');
      } else {
        setRegName('');
        setRegEmail('');
        setRegPassword('');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogoutClick = async () => {
    setSubmitting(true);
    try {
      await onLogout();
    } finally {
      setSubmitting(false);
    }
  };

  const handleSyncClick = async () => {
    setSubmitting(true);
    try {
      await onManualSync();
    } finally {
      setSubmitting(false);
    }
  };

  const syncBadgeLabel = (() => {
    if (!cloudEnabled) return 'Lokal';
    if (!account) return 'Belum Masuk';
    if (syncState === 'syncing') return 'Menyimpan...';
    if (syncState === 'error') return 'Gagal Sync';
    return 'Cloud Aktif';
  })();

  const syncBadgeStyle = (() => {
    if (!cloudEnabled || !account) {
      return 'bg-slate-100 text-slate-600 border-slate-200';
    }
    if (syncState === 'syncing') {
      return 'bg-amber-50 text-amber-700 border-amber-200';
    }
    if (syncState === 'error') {
      return 'bg-sakura-50 text-sakura-700 border-sakura-200';
    }
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  })();

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-3xl md:rounded-3xl max-w-md xl:max-w-lg w-full max-h-[92vh] overflow-y-auto p-5 pb-7 md:p-6 xl:p-7 shadow-2xl border-t md:border border-slate-200 md:my-auto space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Bottom-Sheet Drag Indicator */}
        <div className="md:hidden flex justify-center -mt-1 pb-1">
          <div className="w-10 h-1.5 rounded-full bg-slate-200" />
        </div>

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigojp-50 text-indigojp-700 text-[11px] font-bold mb-1">
              ☁️ Supabase Cloud Sync
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              Akun &amp; Sinkronisasi
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Masuk dengan email yang sama di laptop, HP, dan tablet agar
              progres belajar JLPT {levelLabel} selalu tersinkronisasi.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Tutup"
          >
            ✕
          </button>
        </div>

        {/* Current Sync Status Banner */}
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Status Sesi Saat Ini
            </div>
            <div className="text-sm font-bold text-slate-900 truncate">
              {account
                ? `Akun Aktif: ${account.displayName || account.email}`
                : cloudEnabled
                  ? 'Mode Tamu (Tersimpan di Browser)'
                  : 'Mode Penyimpanan Lokal'}
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              {account
                ? lastSyncedAt
                  ? `Terakhir sinkron: ${lastSyncedAt}`
                  : 'Progres otomatis tersinkronisasi ke Supabase.'
                : cloudEnabled
                  ? 'Masuk atau daftar akun untuk sinkronisasi lintas perangkat.'
                  : 'Konfigurasi Supabase belum ditemukan di environment.'}
            </div>
          </div>
          <span
            className={`shrink-0 px-2.5 py-1 rounded-full border text-[11px] font-bold ${syncBadgeStyle}`}
          >
            {syncBadgeLabel}
          </span>
        </div>

        {/* LOGGED-IN ACCOUNT VIEW */}
        {account ? (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-indigojp-50/70 border border-indigojp-100 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-indigojp-700 text-white flex items-center justify-center font-bold text-lg shadow-2xs">
                  {(account.displayName || account.email || 'U')[0].toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-base font-bold text-slate-900 truncate">
                    {account.displayName || account.email}
                  </div>
                  <div className="text-xs font-medium text-indigojp-700 truncate">
                    {account.email}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-indigojp-100 text-xs">
                <div className="bg-white rounded-xl p-2.5 border border-indigojp-100/80">
                  <span className="text-slate-400 block">
                    Roadmap {levelLabel}
                  </span>
                  <span className="font-bold text-slate-800">
                    {stats.roadmap} / {resolvedTotals.roadmap}
                  </span>
                </div>
                <div className="bg-white rounded-xl p-2.5 border border-indigojp-100/80">
                  <span className="text-slate-400 block">
                    Kanji {levelLabel} Hafal
                  </span>
                  <span className="font-bold text-slate-800">
                    {stats.kanji} / {resolvedTotals.kanji}
                  </span>
                </div>
                <div className="bg-white rounded-xl p-2.5 border border-indigojp-100/80">
                  <span className="text-slate-400 block">
                    Kosakata {levelLabel} Hafal
                  </span>
                  <span className="font-bold text-slate-800">
                    {stats.vocab} / {resolvedTotals.vocab}
                  </span>
                </div>
                <div className="bg-white rounded-xl p-2.5 border border-indigojp-100/80">
                  <span className="text-slate-400 block">
                    Tata Bahasa {levelLabel} Hafal
                  </span>
                  <span className="font-bold text-slate-800">
                    {stats.bunpou} / {resolvedTotals.bunpou}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={submitting || syncState === 'syncing'}
                onClick={handleSyncClick}
                className="py-2.5 px-4 rounded-xl border border-indigojp-200 bg-indigojp-50 hover:bg-indigojp-100 text-indigojp-700 font-semibold text-xs sm:text-sm transition-colors cursor-pointer disabled:opacity-60"
              >
                ↻ Sinkronkan
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleLogoutClick}
                className="py-2.5 px-4 rounded-xl border border-sakura-200 bg-sakura-50/70 hover:bg-sakura-100 text-sakura-700 font-semibold text-xs sm:text-sm transition-colors cursor-pointer disabled:opacity-60"
              >
                Keluar Akun
              </button>
            </div>
          </div>
        ) : (
          /* AUTH FORM VIEW (LOGIN / REGISTER) */
          <div className="space-y-4">
            <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('login');
                  setLoginError('');
                  setRegError('');
                  setRegInfo('');
                }}
                className={`py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  authTab === 'login'
                    ? 'bg-white text-sakura-600 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Masuk Akun
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('register');
                  setLoginError('');
                  setRegError('');
                  setRegInfo('');
                }}
                className={`py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  authTab === 'register'
                    ? 'bg-white text-sakura-600 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Buat Akun Baru
              </button>
            </div>

            {authTab === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                <div>
                  <label
                    htmlFor="login-email"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Email
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="contoh: budi@email.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sakura-500/30 focus:border-sakura-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="login-password"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Kata Sandi
                  </label>
                  <input
                    id="login-password"
                    type="password"
                    required
                    minLength={6}
                    autoComplete="current-password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sakura-500/30 focus:border-sakura-500"
                  />
                </div>
                <label className="flex items-center gap-2.5 text-xs text-slate-600 cursor-pointer select-none pt-0.5">
                  <input
                    type="checkbox"
                    checked={mergeProgress}
                    onChange={(e) => setMergeProgress(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-sakura-600 focus:ring-sakura-500 accent-sakura-600"
                  />
                  <span>
                    Gabungkan progres perangkat ini dengan progres di cloud
                  </span>
                </label>
                {loginError && (
                  <div className="text-xs font-semibold text-sakura-600 bg-sakura-50 border border-sakura-200 rounded-xl p-2.5">
                    {loginError}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={submitting || !cloudEnabled}
                  className="w-full py-3 px-4 rounded-xl bg-indigojp-700 hover:bg-indigojp-800 text-white font-semibold text-sm transition-colors shadow-sm cursor-pointer disabled:opacity-60"
                >
                  {submitting
                    ? 'Menghubungkan...'
                    : 'Masuk & Sinkronkan Perangkat'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
                <div>
                  <label
                    htmlFor="reg-display-name"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Nama Panggilan
                  </label>
                  <input
                    id="reg-display-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="contoh: Budi Santoso"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sakura-500/30 focus:border-sakura-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="reg-email"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Email
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="contoh: budi@email.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sakura-500/30 focus:border-sakura-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="reg-password"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Buat Kata Sandi
                  </label>
                  <input
                    id="reg-password"
                    type="password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sakura-500/30 focus:border-sakura-500"
                  />
                </div>
                {regError && (
                  <div className="text-xs font-semibold text-sakura-600 bg-sakura-50 border border-sakura-200 rounded-xl p-2.5">
                    {regError}
                  </div>
                )}
                {regInfo && (
                  <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5">
                    {regInfo}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={submitting || !cloudEnabled}
                  className="w-full py-3 px-4 rounded-xl bg-sakura-600 hover:bg-sakura-700 text-white font-semibold text-sm transition-colors shadow-sm cursor-pointer disabled:opacity-60"
                >
                  {submitting
                    ? 'Mendaftarkan...'
                    : 'Daftar Akun & Simpan Progres Saat Ini'}
                </button>
              </form>
            )}
          </div>
        )}

        {/* User / Session ID Footer */}
        <div className="pt-3 border-t border-slate-100">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] font-semibold text-slate-400">
              {account ? 'Supabase User ID' : 'ID Sesi Perangkat (Lokal)'}
            </span>
            <button
              type="button"
              onClick={onCopyUid}
              className="text-[11px] font-semibold text-indigojp-600 hover:text-sakura-600 transition-colors cursor-pointer"
            >
              📋 Salin ID
            </button>
          </div>
          <div className="text-[11px] font-mono text-slate-500 bg-slate-50 border border-slate-200/80 rounded-lg px-2.5 py-1.5 break-all select-all">
            {account ? account.id : deviceUid}
          </div>
        </div>
      </div>
    </div>
  );
}
