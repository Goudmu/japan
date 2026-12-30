'use client';

import React, { useMemo, useState } from 'react';
import {
  ALL_BUNPOU_LIST,
  BUNPOU_GROUPS,
  type BunpouEntry,
  type BunpouGroup,
} from '@/data/bunpou';

interface BunpouSectionProps {
  bunpouMastered: Set<string>;
  onToggleMastered: (id: string) => void;
  speakJP: (text: string) => void;
  levelLabel?: string;
  bunpouGroups?: BunpouGroup[];
  allBunpouList?: BunpouEntry[];
  subtitle?: string;
}

export default function BunpouSection({
  bunpouMastered,
  onToggleMastered,
  speakJP,
  levelLabel = 'N5',
  bunpouGroups = BUNPOU_GROUPS,
  allBunpouList = ALL_BUNPOU_LIST,
  subtitle = 'Kuasai partikel dasar, bentuk ～て, pola perbandingan, alasan, hingga perubahan kondisi.',
}: BunpouSectionProps) {
  const [category, setCategory] = useState<string>('all');
  const [search, setSearch] = useState<string>('');

  const masteredCount = useMemo(
    () => allBunpouList.filter((item) => bunpouMastered.has(item.id)).length,
    [allBunpouList, bunpouMastered]
  );
  const masteredPct = allBunpouList.length
    ? Math.round((masteredCount / allBunpouList.length) * 100)
    : 0;

  const pills = useMemo(
    () => [
      { id: 'all', label: `Semua (${allBunpouList.length})` },
      ...bunpouGroups.map((g) => ({
        id: g.id,
        label: `${g.shortTitle} (${g.items.length})`,
      })),
    ],
    [allBunpouList.length, bunpouGroups]
  );

  const filteredGroups = useMemo(() => {
    const q = search.trim().toLowerCase();
    const groups =
      category === 'all'
        ? bunpouGroups
        : bunpouGroups.filter((g) => g.id === category);

    return groups
      .map((group) => {
        const items = group.items.filter((item) => {
          if (!q) return true;
          const exText = item.examples
            .map((e) => `${e.jp} ${e.romaji} ${e.id}`)
            .join(' ')
            .toLowerCase();
          return (
            item.pattern.toLowerCase().includes(q) ||
            item.title.toLowerCase().includes(q) ||
            item.desc.toLowerCase().includes(q) ||
            exText.includes(q)
          );
        });
        return { ...group, filteredItems: items };
      })
      .filter((g) => g.filteredItems.length > 0);
  }, [bunpouGroups, category, search]);

  return (
    <section className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-sakura-50 text-sakura-700 text-xs font-bold">
                {allBunpouList.length} Pola • {bunpouGroups.length} Kelompok
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Tata Bahasa JLPT {levelLabel} (Bunpou)
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">{subtitle}</p>
          </div>

          <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl px-4 py-3 flex items-center gap-3 self-start md:self-center">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-sm shadow-2xs">
              ✓
            </div>
            <div>
              <div className="text-xs font-semibold text-emerald-800">
                Progres Hafalan Bunpou
              </div>
              <div className="text-sm sm:text-base font-bold text-emerald-900">
                {masteredCount} / {allBunpouList.length} Pola Hafal (
                {masteredPct}%)
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex flex-nowrap md:flex-wrap overflow-x-auto no-scrollbar gap-2 pb-0.5 md:pb-0">
            {pills.map((p) => {
              const active = category === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setCategory(p.id)}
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
          <div className="relative w-full md:w-64 shrink-0">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari pola, partikel, contoh..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sakura-500/30 focus:border-sakura-500"
            />
            <span className="absolute left-3 top-2.5 text-slate-400 text-sm">
              🔍
            </span>
          </div>
        </div>
      </div>

      {/* Grouped Bunpou Cards */}
      <div className="space-y-6">
        {filteredGroups.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
            Tidak ada pola tata bahasa yang cocok dengan pencarian &ldquo;
            <strong>{search}</strong>&rdquo;.
          </div>
        ) : (
          filteredGroups.map((group) => {
            const masteredInGroup = group.items.filter((x) =>
              bunpouMastered.has(x.id)
            ).length;
            return (
              <div key={group.id} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    {group.title}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white border border-slate-200 text-slate-600">
                    {masteredInGroup} / {group.items.length} Hafal
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 xl:gap-5">
                  {group.filteredItems.map((item) => {
                    const mastered = bunpouMastered.has(item.id);
                    return (
                      <div
                        key={item.id}
                        className={`bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between gap-4 transition-all ${
                          mastered
                            ? 'border-emerald-300 bg-emerald-50/20'
                            : 'border-slate-200'
                        }`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="inline-block font-jp font-bold text-base sm:text-lg text-sakura-600">
                                {item.pattern}
                              </span>
                              <h4 className="text-sm font-bold text-slate-900 mt-0.5">
                                {item.title}
                              </h4>
                            </div>
                            <button
                              type="button"
                              onClick={() => onToggleMastered(item.id)}
                              className={`shrink-0 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                                mastered
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700'
                              }`}
                            >
                              {mastered ? '✓ Hafal' : '☆ Hafal'}
                            </button>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>

                        <div className="space-y-2 pt-3 border-t border-slate-100">
                          {item.examples.map((ex, exIdx) => (
                            <div
                              key={`${item.id}-ex-${exIdx}`}
                              className="rounded-xl bg-slate-50 border border-slate-100 p-3 flex items-start justify-between gap-2.5"
                            >
                              <div className="min-w-0 space-y-0.5">
                                <div className="font-jp text-sm font-bold text-slate-900">
                                  {ex.jp}
                                </div>
                                <div className="text-[11px] font-medium text-indigojp-600">
                                  {ex.romaji}
                                </div>
                                <div className="text-xs text-slate-600">
                                  {ex.id}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => speakJP(ex.jp)}
                                title="Dengar contoh kalimat"
                                className="shrink-0 p-2 rounded-lg bg-white hover:bg-sakura-50 text-sakura-600 border border-slate-200 text-xs transition-colors cursor-pointer"
                              >
                                🔊
                              </button>
                            </div>
                          ))}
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
    </section>
  );
}
