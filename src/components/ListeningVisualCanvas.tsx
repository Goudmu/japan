'use client';

import React from 'react';
import type {
  ListeningVisualScene,
  LvBodyScene,
  LvCalendarScene,
  LvClockScene,
  LvItemsScene,
  LvPersonCardScene,
  LvRouteScene,
  LvSpatialScene,
  LvWeatherScene,
  PinNumber,
  VisualTone,
} from '@/data/listening-visual/types';

const TONE_MAP: Record<VisualTone, { bg: string; stroke: string }> = {
  slate: { bg: '#f1f5f9', stroke: '#64748b' },
  indigo: { bg: '#e0e7ff', stroke: '#4f46e5' },
  sakura: { bg: '#ffe4e6', stroke: '#e11d48' },
  emerald: { bg: '#d1fae5', stroke: '#059669' },
  amber: { bg: '#fef3c7', stroke: '#d97706' },
  sky: { bg: '#e0f2fe', stroke: '#0284c7' },
  rose: { bg: '#fce7f3', stroke: '#db2777' },
  violet: { bg: '#ede9fe', stroke: '#7c3aed' },
};

function PinBadge({ x, y, pin }: { x: number; y: number; pin: PinNumber }) {
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r="12"
        fill="#1e1b4b"
        stroke="#ffffff"
        strokeWidth="2.2"
      />
      <text
        x={x}
        y={y + 0.5}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="12"
        fontWeight="700"
        fill="#ffffff"
      >
        {pin}
      </text>
    </g>
  );
}

/* ============================================================================
   1. CLOCK (Pure analog clock + sky icon, zero text labels)
   ============================================================================ */
function SingleClockSvg({
  hour,
  minute,
  cx,
  cy,
  r,
}: {
  hour: number;
  minute: number;
  cx: number;
  cy: number;
  r: number;
}) {
  const toRad = (deg: number) => ((deg - 90) * Math.PI) / 180;
  const minuteDeg = minute * 6;
  const hourDeg = ((hour % 12) + minute / 60) * 30;
  const hx = cx + Math.cos(toRad(hourDeg)) * (r * 0.52);
  const hy = cy + Math.sin(toRad(hourDeg)) * (r * 0.52);
  const mx = cx + Math.cos(toRad(minuteDeg)) * (r * 0.76);
  const my = cy + Math.sin(toRad(minuteDeg)) * (r * 0.76);

  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 4} fill="#eef2ff" stroke="#312e81" strokeWidth="3.5" />
      <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = toRad(i * 30);
        const isQuarter = i % 3 === 0;
        const r1 = r - (isQuarter ? 10 : 6);
        const r2 = r - 2;
        return (
          <line
            key={i}
            x1={cx + Math.cos(angle) * r1}
            y1={cy + Math.sin(angle) * r1}
            x2={cx + Math.cos(angle) * r2}
            y2={cy + Math.sin(angle) * r2}
            stroke={isQuarter ? '#1e293b' : '#94a3b8'}
            strokeWidth={isQuarter ? 2.5 : 1.5}
            strokeLinecap="round"
          />
        );
      })}
      {[12, 3, 6, 9].map((num) => {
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
            fontSize={r > 52 ? '13' : '11'}
            fontWeight="800"
            fill="#1e293b"
          >
            {num}
          </text>
        );
      })}
      <line
        x1={cx}
        y1={cy}
        x2={hx}
        y2={hy}
        stroke="#1e1b4b"
        strokeWidth="4.8"
        strokeLinecap="round"
      />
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
    </g>
  );
}

function ClockCanvas({ spec, compact }: { spec: LvClockScene; compact?: boolean }) {
  const skyBg =
    spec.sky === 'night'
      ? '#1e1b4b'
      : spec.sky === 'evening'
        ? '#ffedd5'
        : spec.sky === 'morning'
          ? '#fef9c3'
          : '#f0f9ff';
  const skyIcon =
    spec.sky === 'night'
      ? '🌙'
      : spec.sky === 'evening'
        ? '🌇'
        : spec.sky === 'morning'
          ? '🌅'
          : spec.sky === 'noon'
            ? '☀️'
            : null;

  return (
    <svg
      viewBox="0 0 320 190"
      className={`w-full ${compact ? 'max-h-36' : 'max-w-md mx-auto'} rounded-xl border border-slate-200 shadow-2xs`}
      role="img"
      aria-label="Ilustrasi jam"
    >
      <rect x="0" y="0" width="320" height="190" fill={skyBg} />
      {skyIcon && (
        <text x="286" y="34" textAnchor="middle" fontSize="26">
          {skyIcon}
        </text>
      )}
      {spec.secondClock ? (
        <>
          <SingleClockSvg hour={spec.hour} minute={spec.minute} cx={92} cy={98} r={54} />
          <text
            x="160"
            y="102"
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="26"
            fontWeight="800"
            fill={spec.sky === 'night' ? '#c7d2fe' : '#6366f1'}
          >
            →
          </text>
          <SingleClockSvg
            hour={spec.secondClock.hour}
            minute={spec.secondClock.minute}
            cx={228}
            cy={98}
            r={54}
          />
        </>
      ) : (
        <SingleClockSvg hour={spec.hour} minute={spec.minute} cx={160} cy={96} r={68} />
      )}
    </svg>
  );
}

/* ============================================================================
   2. SPATIAL SCENE (Room / Desk / Table / Park / Shop — 100% text-free)
   ============================================================================ */
function SpatialCanvas({ spec, compact }: { spec: LvSpatialScene; compact?: boolean }) {
  const bgColors: Record<LvSpatialScene['backdrop'], { wall: string; floor: string }> = {
    room: { wall: '#fefce8', floor: '#fde68a' },
    desk: { wall: '#f0f9ff', floor: '#e2e8f0' },
    table: { wall: '#fff7ed', floor: '#fed7aa' },
    park: { wall: '#e0f2fe', floor: '#bbf7d0' },
    classroom: { wall: '#f8fafc', floor: '#e2e8f0' },
    shop: { wall: '#fdf2f8', floor: '#fbcfe8' },
    kitchen: { wall: '#ecfdf5', floor: '#d1fae5' },
    plain: { wall: '#f8fafc', floor: '#f1f5f9' },
  };
  const pal = bgColors[spec.backdrop];

  const fontSizeFor = (s?: 'sm' | 'md' | 'lg' | 'xl') => {
    if (s === 'sm') return 22;
    if (s === 'lg') return 36;
    if (s === 'xl') return 44;
    return 29;
  };

  return (
    <svg
      viewBox="0 0 320 200"
      className={`w-full ${compact ? 'max-h-36' : 'max-w-md mx-auto'} rounded-xl border border-slate-200 shadow-2xs`}
      role="img"
      aria-label="Ilustrasi suasana"
    >
      <rect x="0" y="0" width="320" height="130" fill={pal.wall} />
      <rect x="0" y="130" width="320" height="70" fill={pal.floor} />
      <line x1="0" y1="130" x2="320" y2="130" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Anchor surface */}
      {spec.surface === 'desk' && (
        <g>
          <rect x="65" y="102" width="190" height="14" rx="4" fill="#b45309" stroke="#78350f" strokeWidth="1.5" />
          <rect x="78" y="116" width="12" height="62" rx="2" fill="#92400e" />
          <rect x="230" y="116" width="12" height="62" rx="2" fill="#92400e" />
        </g>
      )}
      {spec.surface === 'table' && (
        <g>
          <ellipse cx="160" cy="112" rx="108" ry="22" fill="#d97706" stroke="#92400e" strokeWidth="2" />
          <rect x="151" y="130" width="18" height="48" fill="#92400e" />
          <ellipse cx="160" cy="178" rx="40" ry="7" fill="#78350f" />
        </g>
      )}
      {spec.surface === 'bed' && (
        <g>
          <rect x="70" y="106" width="180" height="42" rx="8" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2" />
          <rect x="76" y="96" width="42" height="16" rx="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="66" y="88" width="10" height="74" rx="3" fill="#78350f" />
          <rect x="244" y="118" width="10" height="44" rx="3" fill="#78350f" />
        </g>
      )}
      {spec.surface === 'chair' && (
        <g>
          <rect x="122" y="68" width="76" height="44" rx="8" fill="#fed7aa" stroke="#c2410c" strokeWidth="2" />
          <rect x="116" y="110" width="88" height="14" rx="4" fill="#ea580c" />
          <rect x="124" y="124" width="10" height="52" fill="#9a3412" />
          <rect x="186" y="124" width="10" height="52" fill="#9a3412" />
        </g>
      )}
      {spec.surface === 'shelf' && (
        <g>
          <rect x="52" y="34" width="216" height="136" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
          <line x1="52" y1="80" x2="268" y2="80" stroke="#b45309" strokeWidth="3" />
          <line x1="52" y1="126" x2="268" y2="126" stroke="#b45309" strokeWidth="3" />
        </g>
      )}
      {spec.surface === 'box' && (
        <g>
          <rect x="100" y="90" width="120" height="82" rx="8" fill="#fde68a" stroke="#b45309" strokeWidth="2.5" />
          <line x1="100" y1="108" x2="220" y2="108" stroke="#d97706" strokeWidth="2" strokeDasharray="5 3" />
        </g>
      )}
      {spec.surface === 'tray' && (
        <g>
          <rect x="34" y="42" width="252" height="120" rx="18" fill="#ffffff" stroke="#cbd5e1" strokeWidth="3" />
          <rect x="44" y="52" width="232" height="100" rx="12" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
        </g>
      )}

      {/* Scene Objects */}
      {spec.objects.map((obj, idx) => {
        const fs = fontSizeFor(obj.size);
        return (
          <g key={idx}>
            {obj.bg && (
              <circle
                cx={obj.x}
                cy={obj.y}
                r={fs * 0.72}
                fill={obj.bg}
                stroke={obj.highlight ? '#e11d48' : '#cbd5e1'}
                strokeWidth={obj.highlight ? 2.5 : 1.5}
              />
            )}
            {obj.highlight && !obj.bg && (
              <circle
                cx={obj.x}
                cy={obj.y}
                r={fs * 0.75}
                fill="none"
                stroke="#e11d48"
                strokeWidth="2.5"
                strokeDasharray="4 3"
              />
            )}
            <text
              x={obj.x}
              y={obj.y + 2}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={fs}
            >
              {obj.icon}
            </text>
            {obj.count !== undefined && obj.count > 1 && (
              <g>
                <circle
                  cx={obj.x + fs * 0.52}
                  cy={obj.y + fs * 0.4}
                  r="11"
                  fill="#e11d48"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <text
                  x={obj.x + fs * 0.52}
                  y={obj.y + fs * 0.4 + 0.5}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="11"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  ×{obj.count}
                </text>
              </g>
            )}
            {obj.pin && (
              <PinBadge x={obj.x - fs * 0.55} y={obj.y - fs * 0.5} pin={obj.pin} />
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* ============================================================================
   3. PERSON CARD (Characters with accessories, shirt colors, heights — NO text)
   ============================================================================ */
function PersonCanvas({ spec, compact }: { spec: LvPersonCardScene; compact?: boolean }) {
  const count = spec.people.length;
  const cardW = count === 1 ? 150 : count === 2 ? 128 : count === 3 ? 92 : 70;
  const gap = count === 4 ? 8 : 14;
  const totalW = count * cardW + (count - 1) * gap;
  const startX = (320 - totalW) / 2;

  return (
    <svg
      viewBox="0 0 320 200"
      className={`w-full ${compact ? 'max-h-36' : 'max-w-md mx-auto'} rounded-xl border border-slate-200 bg-slate-50 shadow-2xs`}
      role="img"
      aria-label="Ilustrasi orang"
    >
      <rect x="0" y="0" width="320" height="200" fill="#f8fafc" />
      <line x1="16" y1="178" x2="304" y2="178" stroke="#cbd5e1" strokeWidth="2" />

      {spec.people.map((p, i) => {
        const x = startX + i * (cardW + gap);
        const cx = x + cardW / 2;
        const hOffset = p.height === 'tall' ? 0 : p.height === 'short' ? 30 : 15;
        const cardY = 22 + hOffset;
        const cardH = 152 - hOffset;
        const shirt = p.shirtColor || '#e0e7ff';

        return (
          <g key={i}>
            <rect
              x={x}
              y={cardY}
              width={cardW}
              height={cardH}
              rx="14"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="1.8"
            />
            {/* Pure color torso bar */}
            <rect
              x={x + 10}
              y={cardY + cardH - 42}
              width={cardW - 20}
              height="32"
              rx="10"
              fill={shirt}
              stroke="#94a3b8"
              strokeWidth="1.2"
            />
            {/* Main avatar */}
            <text
              x={cx}
              y={cardY + 46}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={count >= 4 ? '32' : '42'}
            >
              {p.avatar}
            </text>
            {/* Mood badge */}
            {p.mood && (
              <text
                x={x + cardW - 14}
                y={cardY + 18}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="18"
              >
                {p.mood}
              </text>
            )}
            {/* Accessories strip */}
            {p.accessories && p.accessories.length > 0 && (
              <text
                x={cx}
                y={cardY + cardH - 25}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={count >= 4 ? '15' : '19'}
              >
                {p.accessories.join(' ')}
              </text>
            )}
            {p.pin && <PinBadge x={x + 14} y={cardY + 14} pin={p.pin} />}
          </g>
        );
      })}
    </svg>
  );
}

/* ============================================================================
   4. ROUTE / MAP (Icon-only landmarks + roads + arrow path, NO text)
   ============================================================================ */
function RouteCanvas({ spec, compact }: { spec: LvRouteScene; compact?: boolean }) {
  const markerId = React.useId();
  return (
    <svg
      viewBox="0 0 320 200"
      className={`w-full ${compact ? 'max-h-36' : 'max-w-md mx-auto'} rounded-xl border border-slate-200 shadow-2xs`}
      role="img"
      aria-label="Ilustrasi peta"
    >
      <rect x="0" y="0" width="320" height="200" fill="#f1f5f9" />

      {spec.hRoads.map((ry, i) => (
        <g key={`hr-${i}`}>
          <rect x="0" y={ry - 12} width="320" height="24" fill="#cbd5e1" />
          <line x1="0" y1={ry} x2="320" y2={ry} stroke="#ffffff" strokeWidth="1.5" strokeDasharray="7 5" />
        </g>
      ))}
      {spec.vRoads.map((rx, i) => (
        <g key={`vr-${i}`}>
          <rect x={rx - 12} y="0" width="24" height="200" fill="#cbd5e1" />
          <line x1={rx} y1="0" x2={rx} y2="200" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="7 5" />
        </g>
      ))}
      {spec.hRoads.map((ry, hi) =>
        spec.vRoads.map((rx, vi) => (
          <rect key={`ix-${hi}-${vi}`} x={rx - 12} y={ry - 12} width="24" height="24" fill="#cbd5e1" />
        ))
      )}

      {spec.path && spec.path.length >= 2 && (
        <g>
          <defs>
            <marker
              id={markerId}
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
            points={spec.path.map(([x, y]) => `${x},${y}`).join(' ')}
            fill="none"
            stroke="#e11d48"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            markerEnd={`url(#${markerId})`}
          />
        </g>
      )}

      {spec.landmarks.map((lm, i) => {
        const pal = TONE_MAP[lm.tone ?? 'indigo'];
        return (
          <g key={`lm-${i}`}>
            <rect
              x={lm.x - 22}
              y={lm.y - 20}
              width="44"
              height="40"
              rx="10"
              fill={pal.bg}
              stroke={pal.stroke}
              strokeWidth="2"
            />
            <text
              x={lm.x}
              y={lm.y + 1}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="22"
            >
              {lm.icon}
            </text>
            {lm.pin && <PinBadge x={lm.x + 20} y={lm.y - 18} pin={lm.pin} />}
          </g>
        );
      })}

      {spec.start && (
        <circle
          cx={spec.start.x}
          cy={spec.start.y}
          r="8"
          fill="#e11d48"
          stroke="#ffffff"
          strokeWidth="2.5"
        />
      )}
    </svg>
  );
}

/* ============================================================================
   5. WEATHER & NATURE (Sky, landscape, thermometer bar — NO text)
   ============================================================================ */
function WeatherCanvas({ spec, compact }: { spec: LvWeatherScene; compact?: boolean }) {
  const skyFill: Record<LvWeatherScene['sky'], string> = {
    sunny: '#bae6fd',
    cloudy: '#cbd5e1',
    rainy: '#94a3b8',
    snowy: '#e2e8f0',
    sunset: '#fed7aa',
    night: '#1e1b4b',
  };
  const skySymbol: Record<LvWeatherScene['sky'], string> = {
    sunny: '☀️',
    cloudy: '☁️',
    rainy: '🌧️',
    snowy: '❄️',
    sunset: '🌇',
    night: '🌙',
  };
  const tempFill =
    spec.tempLevel === 'hot'
      ? { h: 52, color: '#ef4444' }
      : spec.tempLevel === 'warm'
        ? { h: 38, color: '#f59e0b' }
        : spec.tempLevel === 'cool'
          ? { h: 24, color: '#38bdf8' }
          : { h: 12, color: '#3b82f6' };

  return (
    <svg
      viewBox="0 0 320 200"
      className={`w-full ${compact ? 'max-h-36' : 'max-w-md mx-auto'} rounded-xl border border-slate-200 shadow-2xs`}
      role="img"
      aria-label="Ilustrasi cuaca dan alam"
    >
      <rect x="0" y="0" width="320" height="135" fill={skyFill[spec.sky]} />
      <rect
        x="0"
        y="135"
        width="320"
        height="65"
        fill={spec.sky === 'snowy' ? '#f8fafc' : '#86efac'}
      />

      {spec.hasMountain && (
        <g>
          <polygon points="30,135 120,48 210,135" fill="#64748b" />
          <polygon points="94,73 120,48 146,73 132,69 120,76 108,69" fill="#ffffff" />
        </g>
      )}
      {spec.hasRiver && (
        <path
          d="M 145 135 Q 175 160 155 200 L 195 200 Q 210 160 175 135 Z"
          fill="#38bdf8"
        />
      )}
      {spec.hasSea && (
        <rect x="0" y="135" width="320" height="65" fill="#38bdf8" />
      )}

      {/* Sky icon */}
      <text x="42" y="38" textAnchor="middle" dominantBaseline="central" fontSize="32">
        {skySymbol[spec.sky]}
      </text>

      {/* Optional visual thermometer (no numbers/text) */}
      {spec.tempLevel && (
        <g transform="translate(284, 24)">
          <rect x="-8" y="0" width="16" height="64" rx="8" fill="#ffffff" stroke="#475569" strokeWidth="2" />
          <rect
            x="-4"
            y={60 - tempFill.h}
            width="8"
            height={tempFill.h}
            rx="4"
            fill={tempFill.color}
          />
          <circle cx="0" cy="64" r="10" fill={tempFill.color} stroke="#475569" strokeWidth="2" />
        </g>
      )}

      {spec.elements.map((el, i) => (
        <g key={i}>
          <text
            x={el.x}
            y={el.y}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={el.size === 'lg' ? 38 : el.size === 'sm' ? 22 : 30}
          >
            {el.icon}
          </text>
          {el.pin && <PinBadge x={el.x - 18} y={el.y - 18} pin={el.pin} />}
        </g>
      ))}
    </svg>
  );
}

/* ============================================================================
   6. BODY / FACE SILHOUETTE (Glowing spots + optional pins, NO text)
   ============================================================================ */
function BodyCanvas({ spec, compact }: { spec: LvBodyScene; compact?: boolean }) {
  return (
    <svg
      viewBox="0 0 240 200"
      className={`w-full ${compact ? 'max-h-36' : 'max-w-sm mx-auto'} rounded-xl border border-slate-200 bg-slate-50 shadow-2xs`}
      role="img"
      aria-label="Ilustrasi bagian tubuh"
    >
      <rect x="0" y="0" width="240" height="200" fill="#f8fafc" />
      {spec.mode === 'face' ? (
        <g>
          {/* Ears */}
          <ellipse cx="64" cy="102" rx="12" ry="18" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
          <ellipse cx="176" cy="102" rx="12" ry="18" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
          {/* Head */}
          <ellipse cx="120" cy="102" rx="54" ry="64" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
          {/* Hair */}
          <path d="M 68 82 Q 120 24 172 82 Q 150 56 120 56 Q 90 56 68 82 Z" fill="#334155" />
          {/* Eyes */}
          <circle cx="98" cy="96" r="5" fill="#1e293b" />
          <circle cx="142" cy="96" r="5" fill="#1e293b" />
          {/* Nose */}
          <path d="M 120 100 L 116 116 L 124 116" fill="none" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
          {/* Mouth */}
          <path d="M 104 134 Q 120 144 136 134" fill="none" stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          {/* Head */}
          <circle cx="120" cy="36" r="20" fill="#fef3c7" stroke="#64748b" strokeWidth="2" />
          {/* Neck */}
          <rect x="114" y="55" width="12" height="10" fill="#fef3c7" />
          {/* Torso */}
          <rect x="94" y="65" width="52" height="62" rx="14" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2" />
          {/* Arms */}
          <line x1="94" y1="76" x2="62" y2="118" stroke="#64748b" strokeWidth="11" strokeLinecap="round" />
          <line x1="146" y1="76" x2="178" y2="118" stroke="#64748b" strokeWidth="11" strokeLinecap="round" />
          {/* Legs */}
          <line x1="108" y1="127" x2="102" y2="180" stroke="#475569" strokeWidth="12" strokeLinecap="round" />
          <line x1="132" y1="127" x2="138" y2="180" stroke="#475569" strokeWidth="12" strokeLinecap="round" />
        </g>
      )}

      {spec.spots.map((s, i) => (
        <g key={i}>
          {s.pulse && (
            <circle cx={s.x} cy={s.y} r="18" fill="#f43f5e" fillOpacity="0.22" />
          )}
          <circle
            cx={s.x}
            cy={s.y}
            r="9"
            fill="#e11d48"
            stroke="#ffffff"
            strokeWidth="2.5"
          />
          {s.pin && <PinBadge x={s.x + 18} y={s.y - 14} pin={s.pin} />}
        </g>
      ))}
    </svg>
  );
}

/* ============================================================================
   7. CALENDAR (Pure numeral grid + icon/color markers, NO text labels)
   ============================================================================ */
function CalendarCanvas({ spec, compact }: { spec: LvCalendarScene; compact?: boolean }) {
  const markMap = new Map(spec.marks.map((m) => [m.day, m]));
  const cells: (number | null)[] = [
    ...Array.from({ length: spec.startWeekday }, () => null),
    ...Array.from({ length: spec.daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div
      className={`bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs ${
        compact ? 'text-[10px]' : 'max-w-sm mx-auto text-xs'
      }`}
    >
      <div className="bg-indigojp-700 text-white px-3 py-1.5 flex items-center justify-between">
        <span className="font-bold">📅 {spec.monthNum}</span>
        <div className="flex gap-1">
          <span className="w-2 h-2 rounded-full bg-sakura-400" />
          <span className="w-2 h-2 rounded-full bg-amber-300" />
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
        </div>
      </div>
      <div className="grid grid-cols-7 gap-0.5 p-1.5">
        {cells.map((day, idx) => {
          const mk = day !== null ? markMap.get(day) : undefined;
          const col = idx % 7;
          const toneCls =
            mk?.tone === 'emerald'
              ? 'bg-emerald-100 text-emerald-900 ring-2 ring-emerald-500'
              : mk?.tone === 'amber'
                ? 'bg-amber-100 text-amber-900 ring-2 ring-amber-500'
                : mk?.tone === 'indigo'
                  ? 'bg-indigojp-100 text-indigojp-900 ring-2 ring-indigojp-500'
                  : mk
                    ? 'bg-sakura-100 text-sakura-900 ring-2 ring-sakura-500'
                    : col === 0
                      ? 'text-sakura-600'
                      : col === 6
                        ? 'text-indigojp-600'
                        : 'text-slate-700';

          return (
            <div
              key={idx}
              className={`${
                compact ? 'h-6' : 'h-9'
              } rounded-md flex flex-col items-center justify-center relative font-bold ${
                day === null ? '' : toneCls
              }`}
            >
              {day !== null && (
                <>
                  <span className="leading-none">{day}</span>
                  {mk?.icon && (
                    <span className={compact ? 'text-[9px] leading-none' : 'text-xs leading-none'}>
                      {mk.icon}
                    </span>
                  )}
                  {mk?.pin && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-indigojp-900 text-white text-[9px] flex items-center justify-center">
                      {mk.pin}
                    </span>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   8. ITEMS GRID / ROW (Pure icon + count + color + size comparison, NO text)
   ============================================================================ */
function ItemsCanvas({ spec, compact }: { spec: LvItemsScene; compact?: boolean }) {
  const cols =
    spec.items.length <= 2
      ? 'grid-cols-2'
      : spec.items.length === 3
        ? 'grid-cols-3'
        : 'grid-cols-2';

  return (
    <div
      className={`rounded-xl border border-slate-200 bg-slate-50/90 ${
        compact ? 'p-2.5' : 'p-4 max-w-md mx-auto'
      }`}
    >
      <div className={`grid ${cols} ${compact ? 'gap-2' : 'gap-3'}`}>
        {spec.items.map((it, idx) => {
          const iconSize =
            it.scale === 'lg'
              ? compact
                ? 'text-3xl'
                : 'text-5xl'
              : it.scale === 'sm'
                ? compact
                  ? 'text-lg'
                  : 'text-2xl'
                : compact
                  ? 'text-2xl'
                  : 'text-4xl';

          return (
            <div
              key={idx}
              style={
                it.colorHex
                  ? {
                      backgroundColor: `${it.colorHex}20`,
                      borderColor: it.colorHex,
                    }
                  : undefined
              }
              className={`relative rounded-xl border-2 bg-white flex flex-col items-center justify-center ${
                compact ? 'py-2.5 px-2 min-h-[60px]' : 'py-4 px-3 min-h-[92px]'
              } ${!it.colorHex ? 'border-slate-200' : ''}`}
            >
              {it.pin && (
                <span className="absolute top-1.5 left-1.5 w-6 h-6 rounded-full bg-indigojp-900 text-white text-xs font-bold flex items-center justify-center shadow-2xs">
                  {it.pin}
                </span>
              )}
              {it.colorHex && (
                <span
                  style={{ backgroundColor: it.colorHex }}
                  className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full border border-white shadow-2xs"
                />
              )}
              <div className={`flex items-center justify-center gap-0.5 flex-wrap ${it.crossed ? 'opacity-35' : ''}`}>
                {Array.from({ length: Math.min(it.count ?? 1, 5) }).map((_, cIdx) => (
                  <span key={cIdx} className={`${iconSize} leading-none select-none`}>
                    {it.icon}
                  </span>
                ))}
              </div>
              {it.count !== undefined && it.count > 5 && (
                <span className="mt-1 px-2 py-0.5 rounded-full bg-indigojp-700 text-white text-xs font-bold">
                  ×{it.count}
                </span>
              )}
              {it.crossed && (
                <span className="absolute inset-0 flex items-center justify-center text-3xl font-black text-sakura-600/80 select-none">
                  ✕
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function ListeningVisualCanvas({
  scene,
  compact = false,
}: {
  scene: ListeningVisualScene;
  compact?: boolean;
}) {
  switch (scene.kind) {
    case 'clock':
      return <ClockCanvas spec={scene} compact={compact} />;
    case 'spatial':
      return <SpatialCanvas spec={scene} compact={compact} />;
    case 'person':
      return <PersonCanvas spec={scene} compact={compact} />;
    case 'route':
      return <RouteCanvas spec={scene} compact={compact} />;
    case 'weather':
      return <WeatherCanvas spec={scene} compact={compact} />;
    case 'body':
      return <BodyCanvas spec={scene} compact={compact} />;
    case 'calendar':
      return <CalendarCanvas spec={scene} compact={compact} />;
    case 'items':
      return <ItemsCanvas spec={scene} compact={compact} />;
  }
}
