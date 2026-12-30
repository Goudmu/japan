'use client';

import React, { useState } from 'react';
import { ROADMAP_DATA, type RoadmapPhase } from '@/data/roadmap';

interface RoadmapSectionProps {
  roadmapDone: Set<string>;
  onToggleItem: (id: string) => void;
  onResetRoadmap: () => void;
  levelLabel?: string;
  targetLabel?: string;
  roadmapData?: RoadmapPhase[];
}

export default function RoadmapSection({
  roadmapDone,
  onToggleItem,
  onResetRoadmap,
  levelLabel = 'N5',
  targetLabel = 'Target 12 Minggu • 4 Fase',
  roadmapData = ROADMAP_DATA,
}: RoadmapSectionProps) {
  const [showResetModal, setShowResetModal] = useState(false);

  const totalItems = roadmapData.reduce(
    (sum, phase) => sum + phase.items.length,
    0
  );
  const doneCount = roadmapData.reduce(
    (sum, phase) =>
      sum + phase.items.filter((item) => roadmapDone.has(item.id)).length,
    0
  );
  const percent = totalItems
    ? Math.round((doneCount / totalItems) * 100)
    : 0;

  return (
    <section className="space-y-4 md:space-y-6">
      {/* Hero / Progress Overview Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 xl:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4">
          <div>
            <span className="inline-block px-2.5 py-1 rounded-full bg-sakura-50 text-sakura-700 text-xs font-semibold mb-2">
              {targetLabel}
            </span>
            <h2 className="text-lg sm:text-xl xl:text-2xl font-bold text-slate-900">
              Roadmap Belajar JLPT {levelLabel}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Centang materi yang sudah kamu kuasai. Progres tersimpan otomatis
              di perangkatmu.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowResetModal(true)}
            className="self-start sm:self-center px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-sakura-50 hover:text-sakura-700 hover:border-sakura-200 transition-colors cursor-pointer shrink-0"
          >
            ↺ Reset Progres
          </button>
        </div>

        {/* Progress Bar + Laptop Phase Summary Strip */}
        <div className="bg-slate-50 rounded-xl p-3.5 sm:p-4 border border-slate-100 space-y-3">
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <span className="font-semibold text-slate-700">
              Progres Keseluruhan
            </span>
            <span className="font-bold text-indigojp-700">
              {doneCount}/{totalItems} Materi ({percent}%)
            </span>
          </div>
          <div className="w-full h-2.5 sm:h-3 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigojp-600 to-sakura-600 rounded-full transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
          <div className="hidden xl:grid grid-cols-4 gap-2.5 pt-1">
            {roadmapData.map((phase) => {
              const pDone = phase.items.filter((it) =>
                roadmapDone.has(it.id)
              ).length;
              const pTotal = phase.items.length;
              const done = pDone === pTotal;
              return (
                <div
                  key={`summary-${phase.id}`}
                  className={`rounded-xl px-3 py-2 border text-xs flex items-center justify-between ${
                    done
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      : 'bg-white border-slate-200/80 text-slate-700'
                  }`}
                >
                  <span className="font-bold">{phase.phase}</span>
                  <span className="font-semibold">
                    {pDone}/{pTotal}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Phases Container: 1-col on HP, 2-col board on Tablet & Laptop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 xl:gap-5 items-start">
        {roadmapData.map((phase) => {
          const pDone = phase.items.filter((it) =>
            roadmapDone.has(it.id)
          ).length;
          const pTotal = phase.items.length;
          const pPct = Math.round((pDone / pTotal) * 100);
          const allDone = pDone === pTotal;

          return (
            <div
              key={phase.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        allDone
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-indigojp-50 text-indigojp-700'
                      }`}
                    >
                      {phase.phase} • {phase.weeks}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {pDone}/{pTotal} selesai
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    {phase.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                    {phase.desc}
                  </p>
                </div>
                <div className="w-full sm:w-28 h-2 bg-slate-100 rounded-full overflow-hidden shrink-0">
                  <div
                    className={`h-full ${
                      allDone ? 'bg-emerald-500' : 'bg-sakura-600'
                    } rounded-full transition-all duration-300`}
                    style={{ width: `${pPct}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                {phase.items.map((item) => {
                  const checked = roadmapDone.has(item.id);
                  return (
                    <label
                      key={item.id}
                      className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer select-none ${
                        checked
                          ? 'bg-emerald-50/50 border-emerald-200/80 text-slate-500'
                          : 'bg-slate-50/50 border-slate-200/70 hover:bg-indigojp-50/40 text-slate-800'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleItem(item.id)}
                        className="mt-0.5 w-4 h-4 rounded border-slate-300 text-sakura-600 focus:ring-sakura-500 cursor-pointer accent-sakura-600"
                      />
                      <span
                        className={`text-sm font-medium ${
                          checked ? 'line-through' : ''
                        }`}
                      >
                        {item.text}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Custom Reset Modal (Bottom Sheet on HP, Centered on Tablet/Laptop) */}
      {showResetModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-4"
          onClick={() => setShowResetModal(false)}
        >
          <div
            className="bg-white rounded-t-3xl md:rounded-2xl max-w-sm w-full p-6 pb-8 md:pb-6 shadow-xl border-t md:border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:hidden flex justify-center -mt-2 mb-3">
              <div className="w-10 h-1.5 rounded-full bg-slate-200" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              Reset Progres Roadmap?
            </h3>
            <p className="text-sm text-slate-600 mb-6">
              Semua centang materi pada Roadmap akan dikembalikan ke 0% dan
              disimpan ke akunmu.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetRoadmap();
                  setShowResetModal(false);
                }}
                className="px-4 py-2 rounded-xl bg-sakura-600 hover:bg-sakura-700 text-white text-sm font-semibold cursor-pointer"
              >
                Ya, Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
