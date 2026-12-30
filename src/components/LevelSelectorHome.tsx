'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { LEVEL_CONFIGS, type JlptLevel } from '@/data/levels';
import { LOCAL_STORAGE_KEY } from '@/components/NihongoWorkspace';

interface SavedLevelProgress {
  roadmapDone: number;
  kanjiDone: number;
  vocabDone: number;
  bunpouDone: number;
  overallPct: number;
}

function emptyProgress(): SavedLevelProgress {
  return {
    roadmapDone: 0,
    kanjiDone: 0,
    vocabDone: 0,
    bunpouDone: 0,
    overallPct: 0,
  };
}

function computeLevelProgress(
  level: JlptLevel,
  roadmapSet: Set<string>,
  kanjiSet: Set<string>,
  vocabSet: Set<string>,
  bunpouSet: Set<string>
): SavedLevelProgress {
  const cfg = LEVEL_CONFIGS[level];
  const roadmapDone = cfg.roadmapData.reduce(
    (sum, p) => sum + p.items.filter((it) => roadmapSet.has(it.id)).length,
    0
  );
  const kanjiDone = cfg.allKanjiList.filter((k) => kanjiSet.has(k.k)).length;
  const vocabDone = cfg.allVocabList.filter((v) => vocabSet.has(v.id)).length;
  const bunpouDone = cfg.allBunpouList.filter((b) =>
    bunpouSet.has(b.id)
  ).length;

  const rPct = cfg.totalRoadmapItems
    ? (roadmapDone / cfg.totalRoadmapItems) * 100
    : 0;
  const kPct = cfg.allKanjiList.length
    ? (kanjiDone / cfg.allKanjiList.length) * 100
    : 0;
  const vPct = cfg.allVocabList.length
    ? (vocabDone / cfg.allVocabList.length) * 100
    : 0;
  const bPct = cfg.allBunpouList.length
    ? (bunpouDone / cfg.allBunpouList.length) * 100
    : 0;

  return {
    roadmapDone,
    kanjiDone,
    vocabDone,
    bunpouDone,
    overallPct: Math.round((rPct + kPct + vPct + bPct) / 4),
  };
}

export default function LevelSelectorHome() {
  const [progress, setProgress] = useState<
    Record<JlptLevel, SavedLevelProgress>
  >({
    n5: emptyProgress(),
    n4: emptyProgress(),
  });

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (!raw) return;
        const data = JSON.parse(raw) as {
          roadmapDone?: string[];
          kanjiMastered?: string[];
          vocabMastered?: string[];
          bunpouMastered?: string[];
        };
        const roadmapSet = new Set(
          Array.isArray(data.roadmapDone) ? data.roadmapDone : []
        );
        const kanjiSet = new Set(
          Array.isArray(data.kanjiMastered) ? data.kanjiMastered : []
        );
        const vocabSet = new Set(
          Array.isArray(data.vocabMastered) ? data.vocabMastered : []
        );
        const bunpouSet = new Set(
          Array.isArray(data.bunpouMastered) ? data.bunpouMastered : []
        );

        setProgress({
          n5: computeLevelProgress(
            'n5',
            roadmapSet,
            kanjiSet,
            vocabSet,
            bunpouSet
          ),
          n4: computeLevelProgress(
            'n4',
            roadmapSet,
            kanjiSet,
            vocabSet,
            bunpouSet
          ),
        });
      } catch {
        // ignore malformed storage
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const cards: Array<{
    level: JlptLevel;
    emblem: string;
    icon: string;
    badgeText: string;
    accentCardClass: string;
    accentBadgeClass: string;
    accentBarClass: string;
    accentBtnClass: string;
    highlights: string[];
  }> = [
    {
      level: 'n5',
      emblem: '初',
      icon: '🌸',
      badgeText: 'Level Pemula • Dasar',
      accentCardClass:
        'hover:border-sakura-300 hover:shadow-md focus-within:ring-sakura-200',
      accentBadgeClass: 'bg-sakura-50 text-sakura-700 border-sakura-200/80',
      accentBarClass: 'from-sakura-500 to-sakura-600',
      accentBtnClass:
        'bg-sakura-600 hover:bg-sakura-700 text-white shadow-sm',
      highlights: [
        'Hiragana & Katakana',
        `${LEVEL_CONFIGS.n5.allKanjiList.length} Kanji`,
        `${LEVEL_CONFIGS.n5.allVocabList.length} Kosakata`,
        `${LEVEL_CONFIGS.n5.allBunpouList.length} Tata Bahasa`,
        `${LEVEL_CONFIGS.n5.totalQuizCount}+ Soal & Video Dictation`,
      ],
    },
    {
      level: 'n4',
      emblem: '進',
      icon: '⛩️',
      badgeText: 'Level Menengah Dasar • Baru',
      accentCardClass:
        'hover:border-indigojp-300 hover:shadow-md focus-within:ring-indigojp-200',
      accentBadgeClass:
        'bg-indigojp-50 text-indigojp-700 border-indigojp-200/80',
      accentBarClass: 'from-indigojp-500 to-indigojp-700',
      accentBtnClass:
        'bg-indigojp-700 hover:bg-indigojp-800 text-white shadow-sm',
      highlights: [
        'Roadmap 16 Minggu',
        `${LEVEL_CONFIGS.n4.allKanjiList.length} Kanji`,
        `${LEVEL_CONFIGS.n4.allVocabList.length} Kosakata`,
        `${LEVEL_CONFIGS.n4.allBunpouList.length} Pola Tata Bahasa`,
        `${LEVEL_CONFIGS.n4.totalQuizCount} Soal Latihan N4`,
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#fafaf9] text-slate-800">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sakura-500 to-sakura-700 text-white flex items-center justify-center font-jp font-bold text-xl shadow-sm">
              日
            </div>
            <div>
              <span className="font-bold text-slate-900 text-base sm:text-lg tracking-tight block leading-tight">
                Nihongo <span className="text-sakura-600">Studio</span>
              </span>
              <span className="text-[11px] sm:text-xs text-slate-500 font-medium block">
                Pembelajaran Mandiri Bahasa Jepang JLPT
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/n5"
              className="px-3 py-1.5 rounded-xl bg-sakura-50 hover:bg-sakura-100 text-sakura-700 text-xs font-bold transition-colors"
            >
              N5
            </Link>
            <Link
              href="/n4"
              className="px-3 py-1.5 rounded-xl bg-indigojp-50 hover:bg-indigojp-100 text-indigojp-700 text-xs font-bold transition-colors"
            >
              N4
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16 space-y-8 sm:space-y-10">
        {/* Hero Section */}
        <section className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-2xs text-xs font-semibold text-slate-600">
            <span className="font-jp text-sakura-600 font-bold">日本語能力試験</span>
            <span className="text-slate-300">•</span>
            <span>Menu Utama Pilihan Level</span>
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-[42px] font-bold text-slate-900 tracking-tight leading-tight">
            Pilih Level <span className="text-sakura-600">JLPT</span> yang Ingin
            Kamu Pelajari
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Belajar bahasa Jepang mandiri secara terstruktur dengan Roadmap,
            Kanji, Kosakata, Tata Bahasa, audio pelafalan, dan latihan soal
            interaktif. Progres N5 &amp; N4 tersimpan otomatis di perangkat dan
            tersinkronisasi ke akunmu.
          </p>
        </section>

        {/* Level Selection Cards */}
        <section
          aria-label="Pilihan Level JLPT"
          className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6"
        >
          {cards.map((card) => {
            const cfg = LEVEL_CONFIGS[card.level];
            const prog = progress[card.level];
            return (
              <div
                key={card.level}
                className={`group bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm transition-all flex flex-col justify-between gap-6 ${card.accentCardClass}`}
              >
                <div className="space-y-5">
                  {/* Top Row */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${card.accentBadgeClass}`}
                      >
                        <span>{card.icon}</span>
                        <span>{card.badgeText}</span>
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                        {cfg.title}
                        <span className="ml-2 text-base sm:text-lg font-semibold text-slate-400">
                          — {cfg.tagline}
                        </span>
                      </h2>
                    </div>

                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-slate-900 text-white flex flex-col items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                      <span className="font-jp text-2xl sm:text-3xl font-bold leading-none">
                        {card.emblem}
                      </span>
                      <span className="text-[10px] font-bold tracking-wider text-slate-300 mt-1">
                        {cfg.label}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {cfg.description}
                  </p>

                  {/* Curriculum Pills */}
                  <div className="flex flex-wrap gap-2">
                    {card.highlights.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Live Local Progress Box */}
                  <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-600">
                        Progres Penguasaan {cfg.label}
                      </span>
                      <span className="font-bold text-slate-900">
                        {prog.overallPct}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${card.accentBarClass} rounded-full transition-all duration-500`}
                        style={{ width: `${prog.overallPct}%` }}
                      />
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-[11px] text-slate-600">
                      <div className="bg-white rounded-lg px-2 py-1.5 border border-slate-200/70 flex items-center justify-between">
                        <span>Roadmap</span>
                        <strong className="text-slate-900">
                          {prog.roadmapDone}/{cfg.totalRoadmapItems}
                        </strong>
                      </div>
                      <div className="bg-white rounded-lg px-2 py-1.5 border border-slate-200/70 flex items-center justify-between">
                        <span>Kanji</span>
                        <strong className="text-slate-900">
                          {prog.kanjiDone}/{cfg.allKanjiList.length}
                        </strong>
                      </div>
                      <div className="bg-white rounded-lg px-2 py-1.5 border border-slate-200/70 flex items-center justify-between">
                        <span>Kata</span>
                        <strong className="text-slate-900">
                          {prog.vocabDone}/{cfg.allVocabList.length}
                        </strong>
                      </div>
                      <div className="bg-white rounded-lg px-2 py-1.5 border border-slate-200/70 flex items-center justify-between">
                        <span>Bunpou</span>
                        <strong className="text-slate-900">
                          {prog.bunpouDone}/{cfg.allBunpouList.length}
                        </strong>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <Link
                  href={`/${card.level}`}
                  className={`w-full py-3.5 px-5 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all ${card.accentBtnClass}`}
                >
                  <span>Mulai Belajar {cfg.title}</span>
                  <span className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
              </div>
            );
          })}
        </section>

        {/* Bottom Guidance Strip */}
        <section className="rounded-2xl bg-gradient-to-br from-indigojp-900 via-indigojp-800 to-slate-900 text-white p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-indigojp-200">
              Panduan Memilih Level
            </div>
            <p className="text-sm sm:text-base font-medium text-white/95">
              Baru mulai dari nol? Pilih <strong>JLPT N5</strong> untuk
              menguasai Hiragana, Katakana, dan tata bahasa dasar. Sudah paham
              dasar N5? Lanjutkan ke <strong>JLPT N4</strong>.
            </p>
          </div>
          <span className="font-jp text-sm sm:text-base font-semibold text-sakura-300 shrink-0">
            一歩ずつ頑張ろう！
          </span>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-white/80 py-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Nihongo Studio • Belajar Bahasa Jepang JLPT N5 &amp; N4 Mandiri
          </span>
          <span className="font-jp font-medium text-slate-600">
            頑張ってね！(Ganbatte ne!)
          </span>
        </div>
      </footer>
    </div>
  );
}
