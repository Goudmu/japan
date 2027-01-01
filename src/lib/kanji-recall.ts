export type RecallDay = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export const RECALL_DAYS: readonly RecallDay[] = [1, 2, 3, 4, 5, 6, 7];

export interface KanjiRecallEntry {
  kanji: string;
  day: RecallDay;
  /** Local calendar date 'YYYY-MM-DD' when the kanji is due for review */
  nextReviewDate: string;
  /** Local calendar date 'YYYY-MM-DD' when last reviewed, or null if never reviewed */
  lastReviewedDate: string | null;
  /** Epoch ms when first added to Recall */
  addedAt: number;
  /** Number of times this kanji was forgotten and reset back to Day 1 */
  resetCount: number;
}

export type KanjiRecallMap = Record<string, KanjiRecallEntry>;

/**
 * Returns local calendar date in 'YYYY-MM-DD' format.
 */
export function getLocalDateString(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Adds a number of calendar days to a 'YYYY-MM-DD' string.
 */
export function addCalendarDays(dateStr: string, days: number): string {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    const fallback = new Date();
    fallback.setDate(fallback.getDate() + days);
    return getLocalDateString(fallback);
  }
  const dt = new Date(parts[0], parts[1] - 1, parts[2]);
  dt.setDate(dt.getDate() + days);
  return getLocalDateString(dt);
}

const ID_MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

const ID_MONTHS_LONG = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

/**
 * Formats 'YYYY-MM-DD' into Indonesian date string, e.g. '1 Jan 2027' or '1 Januari 2027'.
 */
export function formatIndonesianDate(
  dateStr: string,
  style: 'short' | 'long' = 'short'
): string {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return dateStr;
  }
  const [y, m, d] = parts;
  const months = style === 'long' ? ID_MONTHS_LONG : ID_MONTHS_SHORT;
  const monthLabel = months[m - 1] ?? String(m);
  return `${d} ${monthLabel} ${y}`;
}

/**
 * Formats a 'YYYY-MM-DD' date string into a friendly Indonesian label relative to today.
 */
export function formatRecallScheduleLabel(
  nextReviewDate: string,
  today: string = getLocalDateString()
): string {
  if (nextReviewDate <= today) {
    return 'Siap diulang hari ini';
  }
  return `Terkunci s/d ${formatIndonesianDate(nextReviewDate, 'short')}`;
}

/**
 * Returns true if the recall entry is due today (or overdue).
 */
export function isRecallDue(
  entry: KanjiRecallEntry,
  today: string = getLocalDateString()
): boolean {
  return entry.nextReviewDate <= today;
}

/**
 * Sanitizes an unknown JSON value (from localStorage or Supabase) into a valid KanjiRecallMap.
 */
export function parseKanjiRecallMap(raw: unknown): KanjiRecallMap {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {};
  }
  const today = getLocalDateString();
  const result: KanjiRecallMap = {};

  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!value || typeof value !== 'object') continue;
    const obj = value as Record<string, unknown>;
    const kanji = typeof obj.kanji === 'string' && obj.kanji ? obj.kanji : key;
    const dayNum = Number(obj.day);
    const day: RecallDay =
      dayNum >= 1 && dayNum <= 7 ? (Math.floor(dayNum) as RecallDay) : 1;
    const nextReviewDate =
      typeof obj.nextReviewDate === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(obj.nextReviewDate)
        ? obj.nextReviewDate
        : today;
    const lastReviewedDate =
      typeof obj.lastReviewedDate === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(obj.lastReviewedDate)
        ? obj.lastReviewedDate
        : null;
    const addedAt =
      typeof obj.addedAt === 'number' && Number.isFinite(obj.addedAt)
        ? obj.addedAt
        : Date.now();
    const resetCount =
      typeof obj.resetCount === 'number' && obj.resetCount >= 0
        ? Math.floor(obj.resetCount)
        : 0;

    result[kanji] = {
      kanji,
      day,
      nextReviewDate,
      lastReviewedDate,
      addedAt,
      resetCount,
    };
  }

  return result;
}

/**
 * Merges local and cloud KanjiRecallMaps, keeping the more recently updated entry per kanji.
 */
export function mergeKanjiRecallMaps(
  local: KanjiRecallMap,
  remote: KanjiRecallMap
): KanjiRecallMap {
  const merged: KanjiRecallMap = { ...remote };
  for (const [k, localEntry] of Object.entries(local)) {
    const remoteEntry = merged[k];
    if (!remoteEntry) {
      merged[k] = localEntry;
      continue;
    }
    const localTouch = localEntry.lastReviewedDate || '';
    const remoteTouch = remoteEntry.lastReviewedDate || '';
    if (
      localTouch > remoteTouch ||
      (localTouch === remoteTouch && localEntry.addedAt >= remoteEntry.addedAt)
    ) {
      merged[k] = localEntry;
    }
  }
  return merged;
}

/**
 * Adds a kanji to Recall at Day 1 (or resets it to Day 1 if it already exists).
 */
export function addOrResetKanjiRecall(
  map: KanjiRecallMap,
  kanji: string,
  today: string = getLocalDateString()
): { nextMap: KanjiRecallMap; wasReset: boolean; previousDay: RecallDay | null } {
  const existing = map[kanji];
  if (existing) {
    return {
      nextMap: {
        ...map,
        [kanji]: {
          ...existing,
          day: 1,
          nextReviewDate: today,
          lastReviewedDate: today,
          resetCount: existing.resetCount + 1,
        },
      },
      wasReset: true,
      previousDay: existing.day,
    };
  }

  return {
    nextMap: {
      ...map,
      [kanji]: {
        kanji,
        day: 1,
        nextReviewDate: today,
        lastReviewedDate: null,
        addedAt: Date.now(),
        resetCount: 0,
      },
    },
    wasReset: false,
    previousDay: null,
  };
}

/**
 * Marks a kanji in Recall as REMEMBERED.
 * Strictly restricted: cannot advance if `nextReviewDate > today`.
 * - If Day 1..6: advances to Day + 1, locked until tomorrow.
 * - If Day 7: graduates (removed from Recall map) and returns `graduated: true`.
 */
export function markRecallRemembered(
  map: KanjiRecallMap,
  kanji: string,
  today: string = getLocalDateString()
): {
  nextMap: KanjiRecallMap;
  graduated: boolean;
  nextDay: RecallDay | null;
  lockedUntil: string | null;
  nextReviewDate: string | null;
} {
  const existing = map[kanji];
  if (!existing) {
    return {
      nextMap: map,
      graduated: false,
      nextDay: null,
      lockedUntil: null,
      nextReviewDate: null,
    };
  }

  if (existing.nextReviewDate > today) {
    return {
      nextMap: map,
      graduated: false,
      nextDay: null,
      lockedUntil: existing.nextReviewDate,
      nextReviewDate: existing.nextReviewDate,
    };
  }

  if (existing.day >= 7) {
    const nextMap = { ...map };
    delete nextMap[kanji];
    return {
      nextMap,
      graduated: true,
      nextDay: null,
      lockedUntil: null,
      nextReviewDate: null,
    };
  }

  const nextDay = (existing.day + 1) as RecallDay;
  const nextDate = addCalendarDays(today, 1);
  return {
    nextMap: {
      ...map,
      [kanji]: {
        ...existing,
        day: nextDay,
        lastReviewedDate: today,
        nextReviewDate: nextDate,
      },
    },
    graduated: false,
    nextDay,
    lockedUntil: null,
    nextReviewDate: nextDate,
  };
}

/**
 * Marks a kanji in Recall as FORGOTTEN — resets immediately to Day 1 (due today).
 * Strictly restricted: if already in Recall and locked for a future date, cannot be reviewed early.
 */
export function markRecallForgotten(
  map: KanjiRecallMap,
  kanji: string,
  today: string = getLocalDateString()
): {
  nextMap: KanjiRecallMap;
  previousDay: RecallDay | null;
  lockedUntil: string | null;
} {
  const existing = map[kanji];
  if (!existing) {
    const added = addOrResetKanjiRecall(map, kanji, today);
    return { nextMap: added.nextMap, previousDay: null, lockedUntil: null };
  }

  if (existing.nextReviewDate > today) {
    return {
      nextMap: map,
      previousDay: existing.day,
      lockedUntil: existing.nextReviewDate,
    };
  }

  return {
    nextMap: {
      ...map,
      [kanji]: {
        ...existing,
        day: 1,
        lastReviewedDate: today,
        nextReviewDate: today,
        resetCount: existing.resetCount + 1,
      },
    },
    previousDay: existing.day,
    lockedUntil: null,
  };
}

/**
 * Removes a kanji from Recall without graduating it.
 */
export function removeKanjiFromRecall(
  map: KanjiRecallMap,
  kanji: string
): KanjiRecallMap {
  if (!(kanji in map)) return map;
  const next = { ...map };
  delete next[kanji];
  return next;
}
