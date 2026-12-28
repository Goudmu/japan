'use client';

import React from 'react';
import type {
  BodyDiagramSpec,
  CalendarSpec,
  CityMapSpec,
  ClockSpec,
  FloorGuideSpec,
  MenuBoardSpec,
  NatureSceneSpec,
  NoticeBoardSpec,
  PeopleChartSpec,
  QuizVisualSpec,
  RoomPlanSpec,
  RouteMapSpec,
  TimetableSpec,
  WeatherMapSpec,
} from '@/data/visuals/types';

const TONE_FILL: Record<string, { bg: string; stroke: string; text: string }> = {
  slate: { bg: '#f8fafc', stroke: '#94a3b8', text: '#1e293b' },
  indigo: { bg: '#eef2ff', stroke: '#6366f1', text: '#312e81' },
  sakura: { bg: '#fff1f2', stroke: '#f43f5e', text: '#be123c' },
  emerald: { bg: '#ecfdf5', stroke: '#10b981', text: '#065f46' },
  amber: { bg: '#fffbeb', stroke: '#f59e0b', text: '#92400e' },
  sky: { bg: '#f0f9ff', stroke: '#0ea5e9', text: '#075985' },
};

/* ============================================================================
   1. ANALOG CLOCK (時計)
   ============================================================================ */
function AnalogClock({
  hour,
  minute,
  label,
  sublabel,
  period,
}: ClockSpec['clocks'][number]) {
  const cx = 80;
  const cy = 80;
  const r = 64;

  const minuteDeg = minute * 6;
  const hourDeg = ((hour % 12) + minute / 60) * 30;

  const toRad = (deg: number) => ((deg - 90) * Math.PI) / 180;
  const hx = cx + Math.cos(toRad(hourDeg)) * 34;
  const hy = cy + Math.sin(toRad(hourDeg)) * 34;
  const mx = cx + Math.cos(toRad(minuteDeg)) * 49;
  const my = cy + Math.sin(toRad(minuteDeg)) * 49;

  const periodBadge =
    period === 'morning' || period === 'am'
      ? { icon: '☀️', text: period === 'morning' ? 'あさ (AM)' : '午前 (AM)', cls: 'bg-amber-50 text-amber-800 border-amber-200' }
      : period === 'evening'
        ? { icon: '🌇', text: 'ゆうがた (PM)', cls: 'bg-orange-50 text-orange-800 border-orange-200' }
        : period === 'night' || period === 'pm'
          ? { icon: '🌙', text: period === 'night' ? 'よる (PM)' : '午後 (PM)', cls: 'bg-indigojp-50 text-indigojp-800 border-indigojp-200' }
          : null;

  return (
    <div className="flex flex-col items-center gap-2">
      {label && (
        <span className="px-2.5 py-0.5 rounded-full bg-indigojp-50 text-indigojp-700 border border-indigojp-200 font-jp text-xs font-bold">
          {label}
        </span>
      )}
      <svg
        viewBox="0 0 160 160"
        className="w-40 h-40 sm:w-44 sm:h-44 md:w-48 md:h-48 2xl:w-52 2xl:h-52 drop-shadow-2xs"
        role="img"
        aria-label={`Jam analog ${hour}:${String(minute).padStart(2, '0')}`}
      >
        <circle cx={cx} cy={cy} r={r + 4} fill="#eef2ff" stroke="#312e81" strokeWidth="3.5" />
        <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

        {/* Minute ticks */}
        {Array.from({ length: 60 }).map((_, i) => {
          const isHour = i % 5 === 0;
          const angle = toRad(i * 6);
          const r1 = isHour ? r - 9 : r - 4;
          const r2 = r - 1;
          return (
            <line
              key={i}
              x1={cx + Math.cos(angle) * r1}
              y1={cy + Math.sin(angle) * r1}
              x2={cx + Math.cos(angle) * r2}
              y2={cy + Math.sin(angle) * r2}
              stroke={isHour ? '#1e293b' : '#cbd5e1'}
              strokeWidth={isHour ? 2.2 : 1}
              strokeLinecap="round"
            />
          );
        })}

        {/* Numbers 1..12 */}
        {Array.from({ length: 12 }).map((_, idx) => {
          const num = idx + 1;
          const angle = toRad(num * 30);
          const nx = cx + Math.cos(angle) * (r - 19);
          const ny = cy + Math.sin(angle) * (r - 19);
          return (
            <text
              key={num}
              x={nx}
              y={ny}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="12.5"
              fontWeight="700"
              fill="#1e293b"
            >
              {num}
            </text>
          );
        })}

        {/* Hour hand (short, thick) */}
        <line
          x1={cx}
          y1={cy}
          x2={hx}
          y2={hy}
          stroke="#1e1b4b"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Minute hand (long, sakura) */}
        <line
          x1={cx}
          y1={cy}
          x2={mx}
          y2={my}
          stroke="#e11d48"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx={cx} cy={cy} r="4.5" fill="#1e1b4b" />
        <circle cx={cx} cy={cy} r="2" fill="#ffffff" />
      </svg>

      {periodBadge && (
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-jp font-bold ${periodBadge.cls}`}
        >
          <span>{periodBadge.icon}</span>
          <span>{periodBadge.text}</span>
        </span>
      )}
      {sublabel && (
        <span className="font-jp text-xs font-semibold text-slate-600">
          {sublabel}
        </span>
      )}
    </div>
  );
}

function ClockDiagram({ spec }: { spec: ClockSpec }) {
  return (
    <div className="space-y-3 text-center">
      {spec.title && (
        <div className="font-jp text-sm font-bold text-slate-800">{spec.title}</div>
      )}
      <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 py-1">
        {spec.clocks.map((c, i) => (
          <React.Fragment key={i}>
            <AnalogClock {...c} />
            {spec.clocks.length === 2 && i === 0 && (
              <span className="text-2xl font-bold text-indigojp-400 select-none">
                →
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
      {spec.caption && (
        <p className="font-jp text-xs text-slate-500">{spec.caption}</p>
      )}
    </div>
  );
}

/* ============================================================================
   2. CALENDAR (カレンダー)
   ============================================================================ */
function CalendarDiagram({ spec }: { spec: CalendarSpec }) {
  const weekdays = ['日', '月', '火', '水', '木', '金', '土'];
  const highlightMap = new Map(spec.highlights.map((h) => [h.day, h]));
  const cells: (number | null)[] = [
    ...Array.from({ length: spec.startWeekday }, () => null),
    ...Array.from({ length: spec.daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div className="max-w-lg xl:max-w-none mx-auto bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
      <div className="bg-indigojp-700 text-white px-4 py-2.5 flex items-center justify-between">
        <span className="font-jp font-bold text-sm sm:text-base md:text-lg">
          📅 {spec.monthLabel}
        </span>
        <span className="text-[11px] font-jp text-indigojp-200">カレンダー</span>
      </div>
      <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50">
        {weekdays.map((wd, i) => (
          <div
            key={wd}
            className={`py-1.5 text-center font-jp text-xs font-bold ${
              i === 0
                ? 'text-sakura-600'
                : i === 6
                  ? 'text-indigojp-600'
                  : 'text-slate-600'
            }`}
          >
            {wd}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 p-2 gap-1">
        {cells.map((day, idx) => {
          const hl = day !== null ? highlightMap.get(day) : undefined;
          const col = idx % 7;
          let toneCls = 'text-slate-700';
          if (col === 0) toneCls = 'text-sakura-600';
          if (col === 6) toneCls = 'text-indigojp-600';

          let boxCls = 'bg-white';
          if (hl) {
            if (hl.tone === 'indigo') boxCls = 'bg-indigojp-100 text-indigojp-800 ring-2 ring-indigojp-500';
            else if (hl.tone === 'emerald') boxCls = 'bg-emerald-100 text-emerald-800 ring-2 ring-emerald-500';
            else if (hl.tone === 'amber') boxCls = 'bg-amber-100 text-amber-800 ring-2 ring-amber-500';
            else boxCls = 'bg-sakura-100 text-sakura-800 ring-2 ring-sakura-500';
          }

          return (
            <div
              key={idx}
              className={`min-h-[42px] rounded-lg flex flex-col items-center justify-center p-0.5 transition-colors ${
                day === null ? 'bg-transparent' : boxCls
              }`}
            >
              {day !== null && (
                <>
                  <span
                    className={`text-xs sm:text-sm font-bold leading-none ${
                      hl ? '' : toneCls
                    }`}
                  >
                    {day}
                  </span>
                  {hl?.label && (
                    <span className="font-jp text-[9px] font-bold leading-tight mt-0.5 text-center truncate max-w-full px-0.5">
                      {hl.label}
                    </span>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
      {spec.legend && spec.legend.length > 0 && (
        <div className="px-3 py-2 bg-slate-50 border-t border-slate-100 flex flex-wrap gap-2 justify-center">
          {spec.legend.map((item, i) => (
            <span
              key={i}
              className="font-jp text-[11px] font-semibold text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded-md"
            >
              {item}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   3. CITY MAP / STREET LAYOUT (地図・町の図)
   ============================================================================ */
function CityMapDiagram({ spec }: { spec: CityMapSpec }) {
  return (
    <div className="space-y-2">
      {spec.title && (
        <div className="text-center font-jp text-sm font-bold text-slate-800">
          {spec.title}
        </div>
      )}
      <svg
        viewBox="0 0 400 260"
        className="w-full max-w-xl xl:max-w-none mx-auto rounded-xl border border-slate-200 bg-[#f7f8fa] shadow-2xs"
        role="img"
        aria-label={spec.title || 'Peta kota JLPT N5'}
      >
        {/* Subtle grass/block background */}
        <rect x="0" y="0" width="400" height="260" fill="#f1f5f9" />

        {/* Horizontal Roads */}
        {spec.hRoads.map((ry, i) => (
          <g key={`hr-${i}`}>
            <rect x="0" y={ry - 14} width="400" height="28" fill="#cbd5e1" />
            <line
              x1="0"
              y1={ry}
              x2="400"
              y2={ry}
              stroke="#ffffff"
              strokeWidth="1.5"
              strokeDasharray="8 6"
            />
          </g>
        ))}

        {/* Vertical Roads */}
        {spec.vRoads.map((rx, i) => (
          <g key={`vr-${i}`}>
            <rect x={rx - 14} y="0" width="28" height="260" fill="#cbd5e1" />
            <line
              x1={rx}
              y1="0"
              x2={rx}
              y2="260"
              stroke="#ffffff"
              strokeWidth="1.5"
              strokeDasharray="8 6"
            />
          </g>
        ))}

        {/* Intersection clean patches */}
        {spec.hRoads.map((ry, hi) =>
          spec.vRoads.map((rx, vi) => (
            <rect
              key={`ix-${hi}-${vi}`}
              x={rx - 14}
              y={ry - 14}
              width="28"
              height="28"
              fill="#cbd5e1"
            />
          ))
        )}

        {/* Route Polyline with Arrow */}
        {spec.route && spec.route.length >= 2 && (
          <g>
            <defs>
              <marker
                id="jlpt-arrow"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48" />
              </marker>
            </defs>
            <polyline
              points={spec.route.map(([x, y]) => `${x},${y}`).join(' ')}
              fill="none"
              stroke="#e11d48"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              markerEnd="url(#jlpt-arrow)"
            />
          </g>
        )}

        {/* Buildings */}
        {spec.buildings.map((b, i) => {
          const palette = TONE_FILL[b.tone ?? (b.highlight ? 'sakura' : 'slate')];
          return (
            <g key={`bld-${i}`}>
              <rect
                x={b.x}
                y={b.y}
                width={b.w}
                height={b.h}
                rx="8"
                fill={palette.bg}
                stroke={b.highlight ? '#e11d48' : palette.stroke}
                strokeWidth={b.highlight ? 2.5 : 1.5}
              />
              <text
                x={b.x + b.w / 2}
                y={b.y + b.h / 2 - (b.sublabel ? 5 : 0)}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="12"
                fontWeight="700"
                fill={palette.text}
                className="font-jp"
              >
                {b.icon ? `${b.icon} ${b.label}` : b.label}
              </text>
              {b.sublabel && (
                <text
                  x={b.x + b.w / 2}
                  y={b.y + b.h / 2 + 11}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="9.5"
                  fontWeight="600"
                  fill="#64748b"
                  className="font-jp"
                >
                  {b.sublabel}
                </text>
              )}
            </g>
          );
        })}

        {/* Start point */}
        {spec.startPoint && (
          <g>
            <circle
              cx={spec.startPoint.x}
              cy={spec.startPoint.y}
              r="9"
              fill="#e11d48"
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            <text
              x={spec.startPoint.x}
              y={spec.startPoint.y + 19}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#be123c"
              className="font-jp"
            >
              {spec.startPoint.label || 'いまここ'}
            </text>
          </g>
        )}

        {/* Compass */}
        {spec.showCompass && (
          <g transform="translate(362, 34)">
            <circle cx="0" cy="0" r="24" fill="#ffffff" fillOpacity="0.92" stroke="#cbd5e1" strokeWidth="1.2" />
            <line x1="0" y1="-11" x2="0" y2="11" stroke="#64748b" strokeWidth="1.2" />
            <line x1="-11" y1="0" x2="11" y2="0" stroke="#64748b" strokeWidth="1.2" />
            <polygon points="0,-13 -3.5,-6 3.5,-6" fill="#e11d48" />
            <text x="0" y="-15" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#be123c" className="font-jp">
              北
            </text>
            <text x="0" y="21" textAnchor="middle" fontSize="8" fontWeight="700" fill="#475569" className="font-jp">
              南
            </text>
            <text x="16" y="3" textAnchor="middle" fontSize="8" fontWeight="700" fill="#475569" className="font-jp">
              東
            </text>
            <text x="-16" y="3" textAnchor="middle" fontSize="8" fontWeight="700" fill="#475569" className="font-jp">
              西
            </text>
          </g>
        )}
      </svg>
      {spec.caption && (
        <p className="text-center font-jp text-xs text-slate-500">{spec.caption}</p>
      )}
    </div>
  );
}

/* ============================================================================
   4. ROOM / HOUSE FLOOR PLAN (部屋の図・見取り図)
   ============================================================================ */
function RoomPlanDiagram({ spec }: { spec: RoomPlanSpec }) {
  return (
    <div className="space-y-2">
      {spec.title && (
        <div className="text-center font-jp text-sm font-bold text-slate-800">
          {spec.title}
        </div>
      )}
      <svg
        viewBox="0 0 400 250"
        className="w-full max-w-xl xl:max-w-none mx-auto rounded-xl border border-slate-200 bg-white shadow-2xs"
        role="img"
        aria-label={spec.title || 'Denah ruangan JLPT N5'}
      >
        {/* Floor */}
        <rect x="20" y="20" width="360" height="210" rx="6" fill="#fefce8" stroke="#334155" strokeWidth="3.5" />

        {/* Subtle grid */}
        <line x1="20" y1="125" x2="380" y2="125" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="200" y1="20" x2="200" y2="230" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4" />

        {/* Optional interior walls */}
        {spec.walls?.map(([x1, y1, x2, y2], i) => (
          <line key={`w-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#475569" strokeWidth="3" />
        ))}

        {/* Window */}
        {spec.window && (
          <g>
            {spec.window.side === 'top' || spec.window.side === 'bottom' ? (
              <rect
                x={spec.window.x - 36}
                y={spec.window.side === 'top' ? 16 : 226}
                width="72"
                height="8"
                rx="2"
                fill="#bae6fd"
                stroke="#0284c7"
                strokeWidth="1.5"
              />
            ) : (
              <rect
                x={spec.window.side === 'left' ? 16 : 376}
                y={spec.window.y - 34}
                width="8"
                height="68"
                rx="2"
                fill="#bae6fd"
                stroke="#0284c7"
                strokeWidth="1.5"
              />
            )}
            <text
              x={spec.window.x}
              y={
                spec.window.side === 'top'
                  ? 11
                  : spec.window.side === 'bottom'
                    ? 245
                    : spec.window.y
              }
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#0369a1"
              className="font-jp"
            >
              {spec.window.label || 'まど'}
            </text>
          </g>
        )}

        {/* Door */}
        {spec.door && (
          <g>
            <rect
              x={spec.door.x - 24}
              y={spec.door.side === 'bottom' ? 225 : spec.door.side === 'top' ? 15 : spec.door.y - 5}
              width="48"
              height="10"
              rx="2"
              fill="#fde68a"
              stroke="#b45309"
              strokeWidth="1.5"
            />
            <text
              x={spec.door.x}
              y={spec.door.side === 'bottom' ? 245 : spec.door.side === 'top' ? 12 : spec.door.y + 16}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#92400e"
              className="font-jp"
            >
              {spec.door.label || 'ドア'}
            </text>
          </g>
        )}

        {/* Furniture / Room Items */}
        {spec.items.map((it, i) => {
          const palette = TONE_FILL[it.tone ?? (it.highlight ? 'sakura' : 'indigo')];
          return (
            <g key={`rm-${i}`}>
              {it.shape === 'round' ? (
                <ellipse
                  cx={it.x + it.w / 2}
                  cy={it.y + it.h / 2}
                  rx={it.w / 2}
                  ry={it.h / 2}
                  fill={palette.bg}
                  stroke={it.highlight ? '#e11d48' : palette.stroke}
                  strokeWidth={it.highlight ? 2.4 : 1.5}
                />
              ) : (
                <rect
                  x={it.x}
                  y={it.y}
                  width={it.w}
                  height={it.h}
                  rx="8"
                  fill={palette.bg}
                  stroke={it.highlight ? '#e11d48' : palette.stroke}
                  strokeWidth={it.highlight ? 2.4 : 1.5}
                />
              )}
              <text
                x={it.x + it.w / 2}
                y={it.y + it.h / 2}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="11.5"
                fontWeight="700"
                fill={palette.text}
                className="font-jp"
              >
                {it.icon ? `${it.icon} ${it.label}` : it.label}
              </text>
            </g>
          );
        })}

        {/* Small Markers (cat, bag, person, etc.) */}
        {spec.markers?.map((m, i) => {
          const palette = TONE_FILL[m.tone ?? 'sakura'];
          return (
            <g key={`mk-${i}`}>
              <rect
                x={m.x - 32}
                y={m.y - 13}
                width="64"
                height="26"
                rx="13"
                fill={palette.bg}
                stroke={palette.stroke}
                strokeWidth="2"
              />
              <text
                x={m.x}
                y={m.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="11"
                fontWeight="700"
                fill={palette.text}
                className="font-jp"
              >
                {m.icon ? `${m.icon}${m.label}` : m.label}
              </text>
            </g>
          );
        })}
      </svg>
      {spec.caption && (
        <p className="text-center font-jp text-xs text-slate-500">{spec.caption}</p>
      )}
    </div>
  );
}

/* ============================================================================
   5. FLOOR GUIDE (デパート・ビルの案内)
   ============================================================================ */
function FloorGuideDiagram({ spec }: { spec: FloorGuideSpec }) {
  return (
    <div className="max-w-lg xl:max-w-none mx-auto bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
      <div className="bg-indigojp-800 text-white px-4 py-2.5 text-center font-jp font-bold text-sm sm:text-base md:text-lg">
        🏢 {spec.buildingName}
      </div>
      <div className="divide-y divide-slate-200">
        {spec.floors.map((fl) => (
          <div
            key={fl.floor}
            className={`flex items-center gap-3 px-4 py-2.5 ${
              fl.highlight ? 'bg-sakura-50/70' : 'bg-white'
            }`}
          >
            <span
              className={`w-12 py-1 rounded-lg text-center font-bold text-xs shrink-0 ${
                fl.highlight
                  ? 'bg-sakura-600 text-white'
                  : 'bg-indigojp-50 text-indigojp-700 border border-indigojp-200'
              }`}
            >
              {fl.floor}
            </span>
            <div className="flex flex-wrap items-center gap-1.5 flex-1">
              {fl.icon && <span className="text-base">{fl.icon}</span>}
              {fl.items.map((item, idx) => (
                <span
                  key={idx}
                  className="font-jp text-xs sm:text-sm font-semibold text-slate-800 bg-slate-50 border border-slate-200 px-2.5 py-0.5 rounded-lg"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      {spec.caption && (
        <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 text-center font-jp text-xs text-slate-500">
          {spec.caption}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   6. MENU / PRICE BOARD (メニュー・値段表)
   ============================================================================ */
function MenuBoardDiagram({ spec }: { spec: MenuBoardSpec }) {
  return (
    <div className="max-w-lg xl:max-w-none mx-auto bg-amber-50/40 rounded-xl border-2 border-amber-200 overflow-hidden shadow-2xs">
      <div className="bg-amber-100/80 border-b border-amber-200 px-4 py-2.5 text-center">
        <div className="font-jp font-bold text-sm sm:text-base md:text-lg text-amber-950">
          {spec.shopName}
        </div>
        {spec.subtitle && (
          <div className="font-jp text-[11px] font-semibold text-amber-800">
            {spec.subtitle}
          </div>
        )}
      </div>
      <div className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
        {spec.items.map((it, i) => (
          <div
            key={i}
            className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border ${
              it.highlight
                ? 'bg-sakura-50 border-sakura-300'
                : 'bg-white border-amber-200/70'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xl shrink-0">{it.icon}</span>
              <div className="min-w-0">
                <div className="font-jp text-xs sm:text-sm font-bold text-slate-900 truncate">
                  {it.name}
                </div>
                {it.note && (
                  <div className="font-jp text-[10px] text-slate-500">
                    {it.note}
                  </div>
                )}
              </div>
            </div>
            <span className="font-jp text-xs sm:text-sm font-bold text-sakura-700 shrink-0">
              {it.price}
            </span>
          </div>
        ))}
      </div>
      {spec.footer && (
        <div className="px-4 py-2 bg-amber-100/50 border-t border-amber-200 text-center font-jp text-xs font-semibold text-amber-900">
          {spec.footer}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   7. TIMETABLE (時間割・時刻表)
   ============================================================================ */
function TimetableDiagram({ spec }: { spec: TimetableSpec }) {
  return (
    <div className="max-w-xl xl:max-w-none mx-auto bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
      <div className="bg-indigojp-700 text-white px-4 py-2.5 text-center font-jp font-bold text-sm md:text-base">
        📋 {spec.title}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-center border-collapse font-jp text-xs sm:text-sm md:text-base">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="py-2 px-2 font-bold text-slate-500 border-r border-slate-200">
                #
              </th>
              {spec.columns.map((col, i) => (
                <th
                  key={i}
                  className="py-2 px-2 font-bold text-indigojp-800 border-r last:border-r-0 border-slate-200"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {spec.rows.map((row, rIdx) => (
              <tr key={rIdx}>
                <td className="py-2 px-2 font-bold text-slate-600 bg-slate-50 border-r border-slate-200 whitespace-nowrap">
                  {row.header}
                </td>
                {row.cells.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`py-2 px-2 border-r last:border-r-0 border-slate-200 font-semibold ${
                      row.highlightCol === cIdx
                        ? 'bg-sakura-50 text-sakura-700 font-bold'
                        : 'text-slate-800'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {spec.footer && (
        <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 text-center font-jp text-xs text-slate-600">
          {spec.footer}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   8. NOTICE BOARD / TICKET / POSTER (お知らせ・案内)
   ============================================================================ */
function NoticeBoardDiagram({ spec }: { spec: NoticeBoardSpec }) {
  return (
    <div className="max-w-lg xl:max-w-none mx-auto bg-white rounded-xl border-2 border-indigojp-200 overflow-hidden shadow-2xs">
      <div className="bg-indigojp-50 border-b border-indigojp-200 px-4 py-3 text-center space-y-1">
        {spec.badge && (
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-sakura-600 text-white font-jp text-xs font-bold">
            {spec.badge}
          </span>
        )}
        <div className="font-jp font-bold text-base md:text-lg text-indigojp-900">
          {spec.title}
        </div>
      </div>
      <div className="divide-y divide-slate-100 px-4 py-1">
        {spec.rows.map((r, i) => (
          <div
            key={i}
            className={`py-2.5 flex items-baseline justify-between gap-3 ${
              r.highlight ? 'text-sakura-700' : 'text-slate-800'
            }`}
          >
            <span className="font-jp text-xs sm:text-sm font-bold text-slate-500 shrink-0">
              {r.label}
            </span>
            <span className="font-jp text-sm sm:text-base font-bold text-right">
              {r.value}
            </span>
          </div>
        ))}
      </div>
      {spec.note && (
        <div className="px-4 py-2 bg-amber-50/70 border-t border-amber-200/70 font-jp text-xs font-semibold text-amber-900 text-center">
          ※ {spec.note}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   9. WEATHER MAP (天気予報)
   ============================================================================ */
function WeatherMapDiagram({ spec }: { spec: WeatherMapSpec }) {
  const weatherIcon: Record<WeatherMapSpec['cities'][number]['weather'], string> = {
    sunny: '☀️',
    rain: '☔',
    cloudy: '☁️',
    snow: '⛄',
    windy: '💨',
  };

  return (
    <div className="space-y-2">
      <div className="text-center font-jp text-sm font-bold text-slate-800">
        {spec.title}
      </div>
      <svg
        viewBox="0 0 400 240"
        className="w-full max-w-xl xl:max-w-none mx-auto rounded-xl border border-sky-200 bg-sky-50 shadow-2xs"
        role="img"
        aria-label={spec.title}
      >
        {/* Stylized Japan archipelago islands */}
        <path
          d="M 275 24 Q 320 20 340 48 Q 332 74 295 72 Q 268 62 275 24 Z"
          fill="#dcfce7"
          stroke="#86efac"
          strokeWidth="2"
        />
        <path
          d="M 110 155 Q 155 125 225 112 Q 262 85 288 85 Q 304 118 265 150 Q 210 175 130 182 Z"
          fill="#dcfce7"
          stroke="#86efac"
          strokeWidth="2"
        />
        <path
          d="M 65 170 Q 98 162 104 195 Q 92 222 65 210 Z"
          fill="#dcfce7"
          stroke="#86efac"
          strokeWidth="2"
        />

        {spec.cities.map((c, i) => (
          <g key={i} transform={`translate(${c.x}, ${c.y})`}>
            <rect
              x="-44"
              y="-24"
              width="88"
              height="48"
              rx="10"
              fill={c.highlight ? '#fff1f2' : '#ffffff'}
              stroke={c.highlight ? '#e11d48' : '#94a3b8'}
              strokeWidth={c.highlight ? 2.2 : 1.4}
            />
            <text
              x="0"
              y="-8"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#1e293b"
              className="font-jp"
            >
              {c.name}
            </text>
            <text x="0" y="13" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
              {weatherIcon[c.weather]} {c.temp}
            </text>
          </g>
        ))}
      </svg>
      {spec.caption && (
        <p className="text-center font-jp text-xs text-slate-500">{spec.caption}</p>
      )}
    </div>
  );
}

/* ============================================================================
   10. BODY / FACE DIAGRAM (体の図)
   ============================================================================ */
function BodyDiagram({ spec }: { spec: BodyDiagramSpec }) {
  return (
    <div className="space-y-2">
      <div className="text-center font-jp text-sm font-bold text-slate-800">
        {spec.title}
      </div>
      <svg
        viewBox="0 0 400 260"
        className="w-full max-w-xl xl:max-w-none mx-auto rounded-xl border border-slate-200 bg-white shadow-2xs"
        role="img"
        aria-label={spec.title}
      >
        {spec.mode === 'face' ? (
          <g>
            {/* Face outline */}
            <circle cx="200" cy="132" r="72" fill="#ffedd5" stroke="#9a3412" strokeWidth="2.5" />
            {/* Hair */}
            <path
              d="M 130 120 Q 134 55 200 55 Q 266 55 270 120 Q 245 88 200 90 Q 155 88 130 120 Z"
              fill="#334155"
            />
            {/* Ears */}
            <ellipse cx="126" cy="134" rx="10" ry="16" fill="#ffedd5" stroke="#9a3412" strokeWidth="2" />
            <ellipse cx="274" cy="134" rx="10" ry="16" fill="#ffedd5" stroke="#9a3412" strokeWidth="2" />
            {/* Eyes */}
            <circle cx="174" cy="126" r="6" fill="#1e293b" />
            <circle cx="226" cy="126" r="6" fill="#1e293b" />
            {/* Nose */}
            <path d="M 200 132 L 195 150 L 205 150" fill="none" stroke="#9a3412" strokeWidth="2.2" strokeLinecap="round" />
            {/* Mouth */}
            <path d="M 180 168 Q 200 184 220 168" fill="none" stroke="#be123c" strokeWidth="3" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            {/* Head */}
            <circle cx="200" cy="48" r="24" fill="#ffedd5" stroke="#334155" strokeWidth="2.2" />
            <circle cx="192" cy="45" r="2.5" fill="#1e293b" />
            <circle cx="208" cy="45" r="2.5" fill="#1e293b" />
            <path d="M 193 56 Q 200 61 207 56" fill="none" stroke="#334155" strokeWidth="1.8" strokeLinecap="round" />
            {/* Neck */}
            <rect x="193" y="72" width="14" height="10" fill="#ffedd5" stroke="#334155" strokeWidth="1.8" />
            {/* Torso */}
            <rect x="168" y="82" width="64" height="78" rx="14" fill="#e0e7ff" stroke="#312e81" strokeWidth="2.2" />
            {/* Left & Right Arms */}
            <line x1="168" y1="94" x2="128" y2="142" stroke="#334155" strokeWidth="12" strokeLinecap="round" />
            <line x1="168" y1="94" x2="128" y2="142" stroke="#e0e7ff" strokeWidth="8" strokeLinecap="round" />
            <circle cx="124" cy="147" r="8" fill="#ffedd5" stroke="#334155" strokeWidth="1.8" />

            <line x1="232" y1="94" x2="272" y2="142" stroke="#334155" strokeWidth="12" strokeLinecap="round" />
            <line x1="232" y1="94" x2="272" y2="142" stroke="#e0e7ff" strokeWidth="8" strokeLinecap="round" />
            <circle cx="276" cy="147" r="8" fill="#ffedd5" stroke="#334155" strokeWidth="1.8" />

            {/* Legs */}
            <rect x="174" y="160" width="20" height="72" rx="8" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
            <rect x="206" y="160" width="20" height="72" rx="8" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
            {/* Feet */}
            <ellipse cx="180" cy="236" rx="14" ry="7" fill="#475569" />
            <ellipse cx="220" cy="236" rx="14" ry="7" fill="#475569" />
          </g>
        )}

        {/* Callout Pointers */}
        {spec.pointers.map((p, i) => (
          <g key={i}>
            <line
              x1={p.labelX}
              y1={p.labelY}
              x2={p.targetX}
              y2={p.targetY}
              stroke={p.highlight ? '#e11d48' : '#6366f1'}
              strokeWidth={p.highlight ? 2.5 : 1.8}
              strokeDasharray={p.highlight ? undefined : '4 3'}
            />
            <circle
              cx={p.targetX}
              cy={p.targetY}
              r={p.highlight ? 5.5 : 4}
              fill={p.highlight ? '#e11d48' : '#4f46e5'}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <rect
              x={p.labelX - 30}
              y={p.labelY - 13}
              width="60"
              height="26"
              rx="13"
              fill={p.highlight ? '#e11d48' : '#eef2ff'}
              stroke={p.highlight ? '#be123c' : '#6366f1'}
              strokeWidth="1.8"
            />
            <text
              x={p.labelX}
              y={p.labelY}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="11.5"
              fontWeight="700"
              fill={p.highlight ? '#ffffff' : '#312e81'}
              className="font-jp"
            >
              {p.label}
            </text>
          </g>
        ))}
      </svg>
      {spec.caption && (
        <p className="text-center font-jp text-xs text-slate-500">{spec.caption}</p>
      )}
    </div>
  );
}

/* ============================================================================
   11. PEOPLE CHART (家族・並び順・座席表)
   ============================================================================ */
function PeopleChartDiagram({ spec }: { spec: PeopleChartSpec }) {
  if (spec.layout === 'family-tree') {
    const rows = [0, 1, 2].map((r) => spec.people.filter((p) => (p.row ?? 0) === r)).filter((r) => r.length > 0);
    return (
      <div className="max-w-lg mx-auto bg-white rounded-xl border border-slate-200 p-4 space-y-3 shadow-2xs">
        <div className="text-center font-jp text-sm font-bold text-slate-800">
          {spec.title}
        </div>
        <div className="space-y-3">
          {rows.map((row, rIdx) => (
            <div key={rIdx} className="flex flex-wrap items-center justify-center gap-3">
              {row.map((p) => (
                <div
                  key={p.id}
                  className={`px-3.5 py-2 rounded-xl border-2 text-center min-w-[92px] ${
                    p.highlight
                      ? 'bg-sakura-50 border-sakura-500 text-sakura-800'
                      : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                >
                  <div className="text-2xl leading-none">{p.icon}</div>
                  <div className="font-jp text-xs font-bold mt-1">{p.name}</div>
                  {p.sublabel && (
                    <div className="font-jp text-[10px] text-slate-500">{p.sublabel}</div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
        {spec.caption && (
          <p className="text-center font-jp text-xs text-slate-500">{spec.caption}</p>
        )}
      </div>
    );
  }

  if (spec.layout === 'seating') {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-xl border border-slate-200 p-4 space-y-3 shadow-2xs">
        <div className="text-center font-jp text-sm font-bold text-slate-800">
          {spec.title}
        </div>
        <div className="mx-auto w-44 py-1.5 rounded-lg bg-emerald-800 text-white text-center font-jp text-xs font-bold">
          こくばん (Papan Tulis)
        </div>
        <div className="grid grid-cols-3 gap-2.5 pt-1">
          {spec.people.map((p) => (
            <div
              key={p.id}
              className={`p-2.5 rounded-xl border-2 text-center ${
                p.highlight
                  ? 'bg-sakura-50 border-sakura-500 text-sakura-800'
                  : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            >
              <div className="text-xl leading-none">{p.icon}</div>
              <div className="font-jp text-xs font-bold mt-1">{p.name}</div>
              {p.sublabel && (
                <div className="font-jp text-[10px] text-slate-500">{p.sublabel}</div>
              )}
            </div>
          ))}
        </div>
        {spec.caption && (
          <p className="text-center font-jp text-xs text-slate-500">{spec.caption}</p>
        )}
      </div>
    );
  }

  // lineup
  return (
    <div className="max-w-lg mx-auto bg-white rounded-xl border border-slate-200 p-4 space-y-3 shadow-2xs">
      <div className="text-center font-jp text-sm font-bold text-slate-800">
        {spec.title}
      </div>
      <div className="flex items-end justify-center gap-3 sm:gap-5 pt-2 pb-1 border-b-2 border-slate-200">
        {spec.people.map((p) => {
          const hClass =
            p.height === 4
              ? 'h-32'
              : p.height === 3
                ? 'h-26'
                : p.height === 2
                  ? 'h-22'
                  : 'h-18';
          return (
            <div key={p.id} className="flex flex-col items-center gap-1">
              {p.badge && (
                <span className="px-2 py-0.5 rounded-full bg-indigojp-50 text-indigojp-700 font-jp text-[10px] font-bold">
                  {p.badge}
                </span>
              )}
              <div
                className={`w-16 sm:w-20 ${hClass} rounded-t-2xl border-2 flex flex-col items-center justify-center px-1 ${
                  p.highlight
                    ? 'bg-sakura-50 border-sakura-500 text-sakura-800'
                    : 'bg-indigojp-50/60 border-indigojp-200 text-slate-800'
                }`}
              >
                <span className="text-2xl sm:text-3xl leading-none">{p.icon}</span>
                <span className="font-jp text-[11px] font-bold mt-1 text-center leading-tight">
                  {p.name}
                </span>
              </div>
              {p.sublabel && (
                <span className="font-jp text-[10px] font-semibold text-slate-500">
                  {p.sublabel}
                </span>
              )}
            </div>
          );
        })}
      </div>
      {spec.caption && (
        <p className="text-center font-jp text-xs text-slate-500">{spec.caption}</p>
      )}
    </div>
  );
}

/* ============================================================================
   12. TRAIN / BUS ROUTE MAP (路線図)
   ============================================================================ */
function RouteMapDiagram({ spec }: { spec: RouteMapSpec }) {
  return (
    <div className="max-w-lg mx-auto bg-white rounded-xl border border-slate-200 p-4 space-y-3 shadow-2xs">
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
        <span className="font-jp text-sm font-bold text-indigojp-800">
          🚆 {spec.lineName}
        </span>
        <span className="text-[11px] font-jp font-semibold text-slate-400">
          路線図
        </span>
      </div>
      <div className="flex items-start justify-between gap-1 overflow-x-auto py-2 px-1">
        {spec.stations.map((st, idx) => (
          <React.Fragment key={st.name}>
            <div className="flex flex-col items-center min-w-[68px] text-center">
              <div
                className={`w-6 h-6 rounded-full border-4 flex items-center justify-center text-[10px] font-bold ${
                  st.highlight
                    ? 'bg-sakura-600 border-sakura-200 text-white'
                    : st.isStart
                      ? 'bg-indigojp-700 border-indigojp-200 text-white'
                      : 'bg-white border-indigojp-500 text-indigojp-700'
                }`}
              >
                {idx + 1}
              </div>
              <span
                className={`font-jp text-xs font-bold mt-1.5 ${
                  st.highlight ? 'text-sakura-700' : 'text-slate-900'
                }`}
              >
                {st.name}
              </span>
              {st.fare && (
                <span className="font-jp text-[10px] font-semibold text-emerald-700 mt-0.5">
                  {st.fare}
                </span>
              )}
              {st.transfer && (
                <span className="font-jp text-[9px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 mt-0.5">
                  {st.transfer}
                </span>
              )}
            </div>
            {idx < spec.stations.length - 1 && (
              <div className="flex-1 min-w-[28px] flex flex-col items-center pt-2">
                <div className="w-full h-1.5 bg-indigojp-500 rounded-full" />
                {st.time && (
                  <span className="font-jp text-[10px] font-bold text-slate-500 mt-1 whitespace-nowrap">
                    {st.time}
                  </span>
                )}
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      {spec.caption && (
        <p className="text-center font-jp text-xs text-slate-500">{spec.caption}</p>
      )}
    </div>
  );
}

/* ============================================================================
   13. NATURE SCENE (自然・景色の図)
   ============================================================================ */
function NatureSceneDiagram({ spec }: { spec: NatureSceneSpec }) {
  const skyFill =
    spec.sky === 'sunset'
      ? '#ffedd5'
      : spec.sky === 'rainy'
        ? '#cbd5e1'
        : spec.sky === 'cloudy'
          ? '#e2e8f0'
          : '#e0f2fe';

  return (
    <div className="space-y-2">
      {spec.title && (
        <div className="text-center font-jp text-sm font-bold text-slate-800">
          {spec.title}
        </div>
      )}
      <svg
        viewBox="0 0 400 240"
        className="w-full max-w-xl xl:max-w-none mx-auto rounded-xl border border-slate-200 shadow-2xs"
        role="img"
        aria-label={spec.title || 'Ilustrasi alam JLPT N5'}
      >
        {/* Sky */}
        <rect x="0" y="0" width="400" height="150" fill={skyFill} />
        {/* Ground */}
        <rect x="0" y="145" width="400" height="95" fill="#dcfce7" />

        {/* Mountain */}
        {spec.hasMountain && (
          <g>
            <polygon points="30,150 130,42 230,150" fill="#94a3b8" />
            <polygon points="103,71 130,42 157,71 142,66 130,74 118,66" fill="#ffffff" />
            <polygon points="175,150 265,68 355,150" fill="#64748b" />
          </g>
        )}

        {/* Sea */}
        {spec.hasSea && <rect x="0" y="145" width="400" height="52" fill="#38bdf8" />}

        {/* River */}
        {spec.hasRiver && (
          <path
            d="M 190 145 Q 160 185 210 240 L 255 240 Q 205 185 225 145 Z"
            fill="#60a5fa"
          />
        )}

        {/* Elements */}
        {spec.elements.map((el, i) => {
          const iconSize = el.size === 'lg' ? 30 : el.size === 'sm' ? 18 : 24;
          return (
            <g key={i} transform={`translate(${el.x}, ${el.y})`}>
              {el.highlight && (
                <circle
                  cx="0"
                  cy="0"
                  r="24"
                  fill="#fff1f2"
                  fillOpacity="0.85"
                  stroke="#e11d48"
                  strokeWidth="2.2"
                />
              )}
              <text
                x="0"
                y="0"
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={iconSize}
              >
                {el.icon}
              </text>
              <rect
                x="-30"
                y="15"
                width="60"
                height="18"
                rx="9"
                fill="#ffffff"
                fillOpacity="0.92"
                stroke={el.highlight ? '#e11d48' : '#cbd5e1'}
                strokeWidth="1.2"
              />
              <text
                x="0"
                y="24"
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="10"
                fontWeight="700"
                fill={el.highlight ? '#be123c' : '#1e293b'}
                className="font-jp"
              >
                {el.label}
              </text>
            </g>
          );
        })}
      </svg>
      {spec.caption && (
        <p className="text-center font-jp text-xs text-slate-500">{spec.caption}</p>
      )}
    </div>
  );
}

/* ============================================================================
   MAIN DISPATCHER COMPONENT
   ============================================================================ */
export default function QuizVisualDiagram({ spec }: { spec: QuizVisualSpec }) {
  switch (spec.kind) {
    case 'clock':
      return <ClockDiagram spec={spec} />;
    case 'calendar':
      return <CalendarDiagram spec={spec} />;
    case 'city-map':
      return <CityMapDiagram spec={spec} />;
    case 'room-plan':
      return <RoomPlanDiagram spec={spec} />;
    case 'floor-guide':
      return <FloorGuideDiagram spec={spec} />;
    case 'menu-board':
      return <MenuBoardDiagram spec={spec} />;
    case 'timetable':
      return <TimetableDiagram spec={spec} />;
    case 'notice-board':
      return <NoticeBoardDiagram spec={spec} />;
    case 'weather-map':
      return <WeatherMapDiagram spec={spec} />;
    case 'body-diagram':
      return <BodyDiagram spec={spec} />;
    case 'people-chart':
      return <PeopleChartDiagram spec={spec} />;
    case 'route-map':
      return <RouteMapDiagram spec={spec} />;
    case 'nature-scene':
      return <NatureSceneDiagram spec={spec} />;
  }
}
