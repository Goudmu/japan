import type { QuizTopicVocabRef, QuizVisualRaw } from '@/data/quiz';
import type { N4VocabThemeResolved } from './vocab-themes';
import type { N4UnitStageMeta } from './stage-meta';
import { cleanPrimaryMeaning, cleanPrimaryWord } from './jp-conjugate';
import {
  capitalizeId,
  hashSeed,
  pickAt,
  shufflePairOptions,
  slotDifficulty,
  uniqueWords,
} from './stage-utils';

export const N4_IMAGES_PER_STAGE = 15;

const WEEKDAYS_JP = [
  '日曜日',
  '月曜日',
  '火曜日',
  '水曜日',
  '木曜日',
  '金曜日',
  '土曜日',
] as const;

const WEEKDAYS_ID = [
  'Hari Minggu',
  'Hari Senin',
  'Hari Selasa',
  'Hari Rabu',
  'Hari Kamis',
  'Hari Jumat',
  'Hari Sabtu',
] as const;

const JP_HOURS: Record<number, string> = {
  1: '一時',
  2: '二時',
  3: '三時',
  4: '四時',
  5: '五時',
  6: '六時',
  7: '七時',
  8: '八時',
  9: '九時',
  10: '十時',
  11: '十一時',
  12: '十二時',
};

const JP_MINUTES: Record<number, string> = {
  0: '',
  15: '十五分',
  30: '半',
  45: '四十五分',
};

function formatClockJp(
  period: 'am' | 'pm',
  hour: number,
  minute: number
): string {
  const prefix = period === 'am' ? '午前' : '午後';
  return `${prefix}${JP_HOURS[hour] ?? `${hour}時`}${JP_MINUTES[minute] ?? `${minute}分`}`;
}

function formatClockId(
  period: 'am' | 'pm',
  hour: number,
  minute: number
): string {
  const suffix = period === 'am' ? 'pagi/AM' : 'siang/sore (PM)';
  const mm = String(minute).padStart(2, '0');
  return `Pukul ${hour}:${mm} ${suffix}`;
}

function formatYen(amount: number): string {
  return `¥${amount.toLocaleString('en-US')}`;
}

function formatYenId(amount: number): string {
  return `${amount.toLocaleString('id-ID')} yen`;
}

function formatDayJp(day: number): string {
  const special: Record<number, string> = {
    1: '一日（ついたち）',
    2: '二日（ふつか）',
    3: '三日（みっか）',
    4: '四日（よっか）',
    5: '五日（いつか）',
    6: '六日（むいか）',
    7: '七日（なのか）',
    8: '八日（ようか）',
    9: '九日（ここのか）',
    10: '十日（とおか）',
    14: '十四日（じゅうよっか）',
    20: '二十日（はつか）',
    24: '二十四日（にじゅうよっか）',
  };
  return special[day] ?? `${day}日`;
}

function shortSvgLabel(text: string, maxLen = 6): string {
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen - 1)}…`;
}

export function buildImagesForStage(
  theme: N4VocabThemeResolved,
  stageVocab: QuizTopicVocabRef[],
  stageNum: number,
  meta: N4UnitStageMeta
): QuizVisualRaw[] {
  const out: QuizVisualRaw[] = [];

  const stageNouns = uniqueWords(
    [
      ...stageVocab.filter((v) => v.pos === 'noun'),
      ...theme.vocabItems.filter((v) => v.pos === 'noun'),
    ],
    24,
    (stageNum - 1) * 3
  );

  // Prefer concise nouns (<= 6 chars) for SVG map/room boxes when possible
  const shortNouns = stageNouns.filter(
    (n) => cleanPrimaryWord(n.w).length <= 6
  );
  const svgNounPool = shortNouns.length >= 6 ? shortNouns : stageNouns;

  const stageTitle = meta.stageTitles[stageNum - 1];

  const times = ['9:00', '10:30', '13:00', '15:30', '18:00'];
  const pricesNum = [350, 480, 650, 800, 950, 1200, 1500];
  const floors = ['1F', '2F', '3F', '4F'];
  const floorJpMap: Record<string, string> = {
    '1F': '一階（1F）',
    '2F': '二階（2F）',
    '3F': '三階（3F）',
    '4F': '四階（4F）',
  };

  for (let slot = 0; slot < N4_IMAGES_PER_STAGE; slot++) {
    const level = slotDifficulty(stageNum, slot);
    const seed = hashSeed(`${theme.id}-s${stageNum}-img-${slot}`);

    const n0 = pickAt(stageNouns, slot);
    const n1 = pickAt(stageNouns, slot + 1);
    const n2 = pickAt(stageNouns, slot + 2);
    const n3 = pickAt(stageNouns, slot + 3);
    const w0 = cleanPrimaryWord(n0.w);
    const m0 = cleanPrimaryMeaning(n0.m);
    const w1 = cleanPrimaryWord(n1.w);
    const m1 = cleanPrimaryMeaning(n1.m);
    const w2 = cleanPrimaryWord(n2.w);
    const m2 = cleanPrimaryMeaning(n2.m);
    const w3 = cleanPrimaryWord(n3.w);
    const m3 = cleanPrimaryMeaning(n3.m);

    const sn0 = pickAt(svgNounPool, slot);
    const sn1 = pickAt(svgNounPool, slot + 1);
    const sn2 = pickAt(svgNounPool, slot + 2);
    const sn3 = pickAt(svgNounPool, slot + 3);
    const sw0 = cleanPrimaryWord(sn0.w);
    const sm0 = cleanPrimaryMeaning(sn0.m);
    const sw1 = cleanPrimaryWord(sn1.w);
    const sm1 = cleanPrimaryMeaning(sn1.m);
    const sw2 = cleanPrimaryWord(sn2.w);
    const sm2 = cleanPrimaryMeaning(sn2.m);
    const sw3 = cleanPrimaryWord(sn3.w);
    const sm3 = cleanPrimaryMeaning(sn3.m);

    switch (slot) {
      case 0: {
        // 1. Notice Board: Jam Mulai Kegiatan
        const targetTime = times[(stageNum + slot) % times.length];
        const otherTimes = times
          .filter((t) => t !== targetTime)
          .slice(0, 3) as [string, string, string];
        const shuffled = shufflePairOptions(
          `${targetTime}から`,
          `Mulai pukul ${targetTime}`,
          [
            `${otherTimes[0]}から`,
            `${otherTimes[1]}から`,
            `${otherTimes[2]}から`,
          ],
          [
            `Mulai pukul ${otherTimes[0]}`,
            `Mulai pukul ${otherTimes[1]}`,
            `Mulai pukul ${otherTimes[2]}`,
          ],
          seed
        );
        out.push({
          visualTag: 'Papan Info (案内板)',
          visual: {
            kind: 'notice-board',
            badge: `${theme.unitLabel} • Tahap ${stageNum}`,
            title: `${meta.locationJp}のご案内`,
            rows: [
              { label: 'テーマ', value: `${w0}・${w1}` },
              { label: '開始時間', value: `${targetTime}〜`, highlight: true },
              { label: '場所', value: meta.locationJp },
              { label: '持ち物', value: w2 },
            ],
            note: `※${w3}は入口の受付で確認してください。`,
          },
          questionJp: `この案内によると、${w0}は何時から始まりますか。`,
          questionId: `Menurut papan informasi ini, acara ${m0.toLowerCase()} dimulai pukul berapa?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${w0}は${targetTime}から始まります。`,
          artiId: `${m0} dimulai pukul ${targetTime}.`,
          exp: `Pada baris 開始時間 (jam mulai) tertulis ${targetTime}〜.`,
          level,
        });
        break;
      }

      case 1: {
        // 2. Floor Guide: Denah Lantai Gedung
        const targetFloor = floors[(stageNum + 1) % floors.length];
        const otherFloors = floors.filter((f) => f !== targetFloor) as [
          string,
          string,
          string,
        ];
        const shuffled = shufflePairOptions(
          floorJpMap[targetFloor],
          `Lantai ${targetFloor}`,
          [
            floorJpMap[otherFloors[0]],
            floorJpMap[otherFloors[1]],
            floorJpMap[otherFloors[2]],
          ],
          [
            `Lantai ${otherFloors[0]}`,
            `Lantai ${otherFloors[1]}`,
            `Lantai ${otherFloors[2]}`,
          ],
          seed ^ 0x11
        );
        const nonTargetWords = [w0, w2, w3];
        let ntIdx = 0;
        const floorList = floors.map((fl) => {
          const isTarget = fl === targetFloor;
          const label = isTarget ? w1 : nonTargetWords[ntIdx++ % 3];
          return {
            floor: fl,
            items: [label],
            icon: isTarget ? '⭐' : theme.icon,
            highlight: isTarget,
          };
        });
        out.push({
          visualTag: 'Denah Lantai (フロア案内)',
          visual: {
            kind: 'floor-guide',
            buildingName: meta.locationJp,
            floors: floorList.reverse(),
            caption: `${stageTitle}のフロア案内`,
          },
          questionJp: `フロア案内を見てください。${w1}は何階にありますか。`,
          questionId: `Lihat denah lantai. Di lantai berapa ${m1.toLowerCase()} berada?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${w1}は${floorJpMap[targetFloor]}にあります。`,
          artiId: `${m1} berada di lantai ${targetFloor}.`,
          exp: `Pada denah lantai, ${w1} (${m1}) terletak di ${floorJpMap[targetFloor]}.`,
          level,
        });
        break;
      }

      case 2: {
        // 3. Timetable: Jadwal Mingguan
        const dayCols = ['月', '水', '金'];
        const highlightIdx = stageNum % 3;
        const targetDayJp = `${dayCols[highlightIdx]}曜日`;
        const targetDayId =
          highlightIdx === 0
            ? 'Hari Senin'
            : highlightIdx === 1
              ? 'Hari Rabu'
              : 'Hari Jumat';
        const shuffled = shufflePairOptions(
          `${targetDayJp}の午後`,
          `${targetDayId} siang`,
          ['火曜日の朝', '木曜日の夜', '日曜日の午前'],
          ['Hari Selasa pagi', 'Hari Kamis malam', 'Hari Minggu pagi'],
          seed ^ 0x22
        );
        out.push({
          visualTag: 'Jadwal (スケジュール)',
          visual: {
            kind: 'timetable',
            title: `${stageTitle}・週間スケジュール`,
            columns: ['月曜日', '水曜日', '金曜日'],
            rows: [
              { header: '午前', cells: [w0, w2, w3] },
              {
                header: '午後',
                cells: [
                  highlightIdx === 0 ? w1 : w3,
                  highlightIdx === 1 ? w1 : w0,
                  highlightIdx === 2 ? w1 : w2,
                ],
                highlightCol: highlightIdx,
              },
            ],
            footer: `担当：${meta.actorJp}`,
          },
          questionJp: `スケジュール表を見てください。${w1}はいつですか。`,
          questionId: `Lihat tabel jadwal. Kapan jadwal untuk ${m1.toLowerCase()}?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${w1}は${targetDayJp}の午後です。`,
          artiId: `${m1} dijadwalkan pada ${targetDayId} siang.`,
          exp: `Pada baris 午後 (siang), ${w1} (${m1}) berada di kolom ${targetDayJp}.`,
          level,
        });
        break;
      }

      case 3: {
        // 4. Analog Clock (Single): Membaca Jam
        const clockPresets: Array<{
          hour: number;
          minute: number;
          period: 'am' | 'pm';
        }> = [
          { hour: 7, minute: 15, period: 'am' },
          { hour: 8, minute: 30, period: 'am' },
          { hour: 9, minute: 45, period: 'am' },
          { hour: 10, minute: 15, period: 'am' },
          { hour: 1, minute: 30, period: 'pm' },
          { hour: 2, minute: 45, period: 'pm' },
          { hour: 3, minute: 15, period: 'pm' },
          { hour: 4, minute: 30, period: 'pm' },
          { hour: 5, minute: 45, period: 'pm' },
          { hour: 6, minute: 15, period: 'pm' },
        ];
        const chosen = clockPresets[(stageNum + theme.unitNumber) % clockPresets.length];
        const alt1 = clockPresets[(stageNum + theme.unitNumber + 2) % clockPresets.length];
        const alt2 = clockPresets[(stageNum + theme.unitNumber + 4) % clockPresets.length];
        const alt3 = clockPresets[(stageNum + theme.unitNumber + 6) % clockPresets.length];

        const correctJp = `${formatClockJp(chosen.period, chosen.hour, chosen.minute)}です`;
        const correctId = formatClockId(chosen.period, chosen.hour, chosen.minute);

        const shuffled = shufflePairOptions(
          correctJp,
          correctId,
          [
            `${formatClockJp(alt1.period, alt1.hour, alt1.minute)}です`,
            `${formatClockJp(alt2.period, alt2.hour, alt2.minute)}です`,
            `${formatClockJp(alt3.period, alt3.hour, alt3.minute)}です`,
          ],
          [
            formatClockId(alt1.period, alt1.hour, alt1.minute),
            formatClockId(alt2.period, alt2.hour, alt2.minute),
            formatClockId(alt3.period, alt3.hour, alt3.minute),
          ],
          seed ^ 0x33
        );
        out.push({
          visualTag: 'Jam Analog (時計)',
          visual: {
            kind: 'clock',
            title: `${w0}の集合時間`,
            clocks: [
              {
                hour: chosen.hour,
                minute: chosen.minute,
                period: chosen.period,
                label: shortSvgLabel(w0, 7),
              },
            ],
            caption: `${meta.locationJp}での開始時刻を確認しましょう。`,
          },
          questionJp: `時計を見てください。${w0}の集合は何時ですか。`,
          questionId: `Lihat jam analog. Jam berapa waktu berkumpul untuk ${m0.toLowerCase()}?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${w0}の集合は${correctJp}。`,
          artiId: `Waktu berkumpul untuk ${m0.toLowerCase()} adalah ${correctId.toLowerCase()}.`,
          exp: `Jarum pendek menunjuk jam ${chosen.hour} dan jarum panjang di menit ${String(chosen.minute).padStart(2, '0')} (${chosen.period === 'am' ? '午前/AM' : '午後/PM'}), dibaca ${correctJp}.`,
          level,
        });
        break;
      }

      case 4: {
        // 5. Dual Analog Clocks: Menghitung Durasi
        const durationPresets = [
          { h1: 9, m1: 0, h2: 10, m2: 30, jp: '一時間半', id: '1 jam 30 menit' },
          { h1: 10, m1: 0, h2: 12, m2: 0, jp: '二時間', id: '2 jam' },
          { h1: 1, m1: 30, h2: 4, m2: 0, jp: '二時間半', id: '2 jam 30 menit' },
          { h1: 2, m1: 0, h2: 5, m2: 0, jp: '三時間', id: '3 jam' },
          { h1: 9, m1: 30, h2: 10, m2: 30, jp: '一時間', id: '1 jam' },
        ];
        const chosenIdx = (stageNum + theme.unitNumber) % durationPresets.length;
        const chosen = durationPresets[chosenIdx];
        const others = durationPresets
          .filter((_, idx) => idx !== chosenIdx)
          .slice(0, 3);

        const shuffled = shufflePairOptions(
          `${chosen.jp}です`,
          chosen.id,
          [
            `${others[0].jp}です`,
            `${others[1].jp}です`,
            `${others[2].jp}です`,
          ],
          [others[0].id, others[1].id, others[2].id],
          seed ^ 0x44
        );
        out.push({
          visualTag: 'Durasi Jam (所要時間)',
          visual: {
            kind: 'clock',
            title: `${stageTitle}の所要時間`,
            clocks: [
              {
                hour: chosen.h1,
                minute: chosen.m1,
                label: '開始',
                sublabel: `${chosen.h1}:${String(chosen.m1).padStart(2, '0')}`,
              },
              {
                hour: chosen.h2,
                minute: chosen.m2,
                label: '終了',
                sublabel: `${chosen.h2}:${String(chosen.m2).padStart(2, '0')}`,
              },
            ],
            caption: `${meta.actorJp}が${meta.locationJp}で参加する時間`,
          },
          questionJp: `二つの時計を見てください。開始から終了まで何時間かかりますか。`,
          questionId: `Lihat dua jam tersebut. Berapa lama durasi dari mulai sampai selesai?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `開始から終了まで${chosen.jp}かかります。`,
          artiId: `Dari mulai hingga selesai memakan waktu ${chosen.id}.`,
          exp: `Mulai pukul ${chosen.h1}:${String(chosen.m1).padStart(2, '0')} dan selesai pukul ${chosen.h2}:${String(chosen.m2).padStart(2, '0')}, sehingga durasinya ${chosen.id} (${chosen.jp}).`,
          level,
        });
        break;
      }

      case 5: {
        // 6. Calendar: Tebak Hari dari Tanggal
        const monthNum = ((theme.unitNumber + stageNum) % 12) + 1;
        const startWeekday = (theme.unitNumber * 2 + stageNum) % 7;
        const daysInMonth = monthNum === 2 ? 28 : [4, 6, 9, 11].includes(monthNum) ? 30 : 31;
        const eventDay = 8 + ((stageNum * 3) % 14); // 8..21
        const restDay = eventDay + 5 <= daysInMonth ? eventDay + 5 : eventDay - 4;
        const weekdayIdx = (startWeekday + (eventDay - 1)) % 7;

        const wrongDays = [1, 2, 3].map((d) => (weekdayIdx + d) % 7);
        const shuffled = shufflePairOptions(
          `${WEEKDAYS_JP[weekdayIdx]}です`,
          WEEKDAYS_ID[weekdayIdx],
          [
            `${WEEKDAYS_JP[wrongDays[0]]}です`,
            `${WEEKDAYS_JP[wrongDays[1]]}です`,
            `${WEEKDAYS_JP[wrongDays[2]]}です`,
          ],
          [
            WEEKDAYS_ID[wrongDays[0]],
            WEEKDAYS_ID[wrongDays[1]],
            WEEKDAYS_ID[wrongDays[2]],
          ],
          seed ^ 0x55
        );
        out.push({
          visualTag: 'Kalender • Hari (カレンダー)',
          visual: {
            kind: 'calendar',
            monthLabel: `${monthNum}月（${stageTitle}）`,
            startWeekday,
            daysInMonth,
            highlights: [
              { day: eventDay, label: shortSvgLabel(w0, 4), tone: 'sakura' },
              { day: restDay, label: '休み', tone: 'emerald' },
            ],
            legend: [
              `🔴 ${eventDay}日：${w0}の会`,
              `🟢 ${restDay}日：お休み`,
            ],
          },
          questionJp: `カレンダーを見てください。${w0}の会は何曜日ですか。`,
          questionId: `Lihat kalender. Kegiatan ${m0.toLowerCase()} jatuh pada hari apa?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${w0}の会は${WEEKDAYS_JP[weekdayIdx]}です。`,
          artiId: `Kegiatan ${m0.toLowerCase()} jatuh pada ${WEEKDAYS_ID[weekdayIdx]}.`,
          exp: `Tanggal ${eventDay} (${w0}の会) berada di kolom ${WEEKDAYS_JP[weekdayIdx][0]}, yaitu ${WEEKDAYS_JP[weekdayIdx]} (${WEEKDAYS_ID[weekdayIdx]}).`,
          level,
        });
        break;
      }

      case 6: {
        // 7. Calendar: Tebak Tanggal Agenda
        const monthNum = ((theme.unitNumber + stageNum + 3) % 12) + 1;
        const startWeekday = (theme.unitNumber + stageNum * 2) % 7;
        const daysInMonth = monthNum === 2 ? 28 : [4, 6, 9, 11].includes(monthNum) ? 30 : 31;
        const d1 = 4 + (stageNum % 4); // 4..7
        const d2 = 12 + (stageNum % 5); // 12..16
        const d3 = 20 + (stageNum % 5); // 20..24
        const d4 = Math.min(daysInMonth, d3 + 3);

        const shuffled = shufflePairOptions(
          formatDayJp(d2),
          `Tanggal ${d2}`,
          [formatDayJp(d1), formatDayJp(d3), formatDayJp(d4)],
          [`Tanggal ${d1}`, `Tanggal ${d3}`, `Tanggal ${d4}`],
          seed ^ 0x66
        );
        out.push({
          visualTag: 'Kalender • Tanggal (予定表)',
          visual: {
            kind: 'calendar',
            monthLabel: `${monthNum}月の予定`,
            startWeekday,
            daysInMonth,
            highlights: [
              { day: d1, label: shortSvgLabel(w0, 4), tone: 'indigo' },
              { day: d2, label: shortSvgLabel(w1, 4), tone: 'sakura' },
              { day: d3, label: shortSvgLabel(w2, 4), tone: 'amber' },
            ],
            legend: [
              `🔵 ${d1}日：${w0}`,
              `🔴 ${d2}日：${w1}`,
              `🟡 ${d3}日：${w2}`,
            ],
          },
          questionJp: `カレンダーの予定表によると、${w1}の予定は何日ですか。`,
          questionId: `Menurut jadwal di kalender, agenda ${m1.toLowerCase()} jatuh pada tanggal berapa?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${w1}の予定は${monthNum}月${d2}日です。`,
          artiId: `Agenda ${m1.toLowerCase()} jatuh pada tanggal ${d2}.`,
          exp: `Pada kalender dan keterangan di bawahnya, ${w1} (${m1}) ditandai pada tanggal ${d2} (${formatDayJp(d2)}).`,
          level,
        });
        break;
      }

      case 7: {
        // 8. Menu / Price Board: Cek Harga Satu Item
        const baseIdx = (stageNum + theme.unitNumber) % 4;
        const p0 = pricesNum[baseIdx];
        const p1 = pricesNum[baseIdx + 1];
        const p2 = pricesNum[baseIdx + 2];
        const p3 = pricesNum[baseIdx + 3];

        const shuffled = shufflePairOptions(
          formatYen(p1),
          formatYenId(p1),
          [formatYen(p0), formatYen(p2), formatYen(p3)],
          [formatYenId(p0), formatYenId(p2), formatYenId(p3)],
          seed ^ 0x77
        );
        out.push({
          visualTag: 'Daftar Harga (価格表)',
          visual: {
            kind: 'menu-board',
            shopName: meta.locationJp,
            subtitle: stageTitle,
            items: [
              { icon: theme.icon, name: w0, price: formatYen(p0) },
              {
                icon: '⭐',
                name: w1,
                price: formatYen(p1),
                note: 'おすすめ',
                highlight: true,
              },
              { icon: theme.icon, name: w2, price: formatYen(p2) },
              { icon: theme.icon, name: w3, price: formatYen(p3) },
            ],
            footer: '税込価格（ぜいこみ）',
          },
          questionJp: `価格表を見てください。${w1}はいくらですか。`,
          questionId: `Lihat daftar harga. Berapa harga ${m1.toLowerCase()}?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${w1}は${p1}円です。`,
          artiId: `Harga ${m1.toLowerCase()} adalah ${formatYenId(p1)}.`,
          exp: `Pada daftar harga, ${w1} (${m1}) tertera seharga ${formatYen(p1)}.`,
          level,
        });
        break;
      }

      case 8: {
        // 9. Menu / Price Board: Hitung Total 2 Item
        const pA = 300 + ((stageNum * 50) % 250); // 300..500
        const pB = 450 + ((theme.unitNumber * 50) % 300); // 450..700
        const pC = pA + 200;
        const pD = pB + 250;
        const total = pA + pB;

        const shuffled = shufflePairOptions(
          `${total}円（${formatYen(total)}）`,
          formatYenId(total),
          [
            `${total - 100}円（${formatYen(total - 100)}）`,
            `${total + 150}円（${formatYen(total + 150)}）`,
            `${total + 300}円（${formatYen(total + 300)}）`,
          ],
          [
            formatYenId(total - 100),
            formatYenId(total + 150),
            formatYenId(total + 300),
          ],
          seed ^ 0x88
        );
        out.push({
          visualTag: 'Hitung Total (合計金額)',
          visual: {
            kind: 'menu-board',
            shopName: `${meta.locationJp}・売店`,
            subtitle: '本日のメニュー・料金',
            items: [
              { icon: '🔖', name: w0, price: formatYen(pA), highlight: true },
              { icon: '🔖', name: w2, price: formatYen(pB), highlight: true },
              { icon: theme.icon, name: w1, price: formatYen(pC) },
              { icon: theme.icon, name: w3, price: formatYen(pD) },
            ],
            footer: '※2つ合わせて購入できます',
          },
          questionJp: `${w0}を一つと${w2}を一つ買います。合わせていくらですか。`,
          questionId: `Membeli satu ${m0.toLowerCase()} dan satu ${m2.toLowerCase()}. Totalnya berapa?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${w0}と${w2}で合わせて${total}円です。`,
          artiId: `Total ${m0.toLowerCase()} dan ${m2.toLowerCase()} adalah ${formatYenId(total)}.`,
          exp: `${w0} (${formatYen(pA)}) + ${w2} (${formatYen(pB)}) = ${formatYen(total)}.`,
          level,
        });
        break;
      }

      case 9: {
        // 10. City Map: Posisi Relatif (隣 / 向かい)
        const askNeighbor = stageNum % 2 === 1;
        const targetWord = askNeighbor ? sw1 : sw2;
        const targetMeaning = askNeighbor ? sm1 : sm2;
        const wrongWords = askNeighbor
          ? ([sw0, sw2, sw3] as [string, string, string])
          : ([sw0, sw1, sw3] as [string, string, string]);
        const wrongMeanings = askNeighbor
          ? ([sm0, sm2, sm3] as [string, string, string])
          : ([sm0, sm1, sm3] as [string, string, string]);

        const shuffled = shufflePairOptions(
          `${targetWord}があります`,
          `Ada ${targetMeaning.toLowerCase()}`,
          [
            `${wrongWords[0]}があります`,
            `${wrongWords[1]}があります`,
            `${wrongWords[2]}があります`,
          ],
          [
            `Ada ${wrongMeanings[0].toLowerCase()}`,
            `Ada ${wrongMeanings[1].toLowerCase()}`,
            `Ada ${wrongMeanings[2].toLowerCase()}`,
          ],
          seed ^ 0x99
        );
        out.push({
          visualTag: 'Peta Area (周辺地図)',
          visual: {
            kind: 'city-map',
            title: `${meta.locationJp}の周辺地図`,
            hRoads: [130],
            vRoads: [200],
            buildings: [
              {
                x: 26,
                y: 28,
                w: 146,
                h: 74,
                label: shortSvgLabel(sw0, 6),
                icon: '📍',
                tone: 'indigo',
              },
              {
                x: 228,
                y: 28,
                w: 146,
                h: 74,
                label: shortSvgLabel(sw1, 6),
                icon: theme.icon,
                tone: 'sakura',
                highlight: askNeighbor,
              },
              {
                x: 26,
                y: 158,
                w: 146,
                h: 74,
                label: shortSvgLabel(sw2, 6),
                icon: '🏢',
                tone: 'emerald',
                highlight: !askNeighbor,
              },
              {
                x: 228,
                y: 158,
                w: 146,
                h: 74,
                label: shortSvgLabel(sw3, 6),
                icon: '🌳',
                tone: 'amber',
              },
            ],
            showCompass: true,
          },
          questionJp: askNeighbor
            ? `地図を見てください。${sw0}の隣（右）に何がありますか。`
            : `地図を見てください。${sw0}の向かい（南側）に何がありますか。`,
          questionId: askNeighbor
            ? `Lihat peta. Ada apa di sebelah kanan ${sm0.toLowerCase()}?`
            : `Lihat peta. Ada apa di seberang selatan ${sm0.toLowerCase()}?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: askNeighbor
            ? `${sw0}の隣に${targetWord}があります。`
            : `${sw0}の向かいに${targetWord}があります。`,
          artiId: askNeighbor
            ? `Di sebelah ${sm0.toLowerCase()} ada ${targetMeaning.toLowerCase()}.`
            : `Di seberang ${sm0.toLowerCase()} ada ${targetMeaning.toLowerCase()}.`,
          exp: askNeighbor
            ? `Di sebelah kanan ${sw0} melintasi jalan vertikal terdapat ${sw1} (${sm1}).`
            : `Di seberang selatan (bawah) ${sw0} melintasi jalan horizontal terdapat ${sw2} (${sm2}).`,
          level,
        });
        break;
      }

      case 10: {
        // 11. City Map: Tebak Nomor ①〜④
        const clues = [
          {
            ans: '①',
            clueJp: `${sw0}の左（西側）にあります`,
            clueId: `ada di sebelah kiri (barat) ${sm0.toLowerCase()}`,
          },
          {
            ans: '②',
            clueJp: `${sw0}の右（東側）にあります`,
            clueId: `ada di sebelah kanan (timur) ${sm0.toLowerCase()}`,
          },
          {
            ans: '③',
            clueJp: `${sw1}の右（東側）にあります`,
            clueId: `ada di sebelah kanan (timur) ${sm1.toLowerCase()}`,
          },
          {
            ans: '④',
            clueJp: `②の向かい（南側）にあります`,
            clueId: `ada di seberang selatan ②`,
          },
        ];
        const chosenClue = clues[(stageNum + theme.unitNumber) % clues.length];
        const allNums = ['①', '②', '③', '④'];
        const wrongNums = allNums.filter((n) => n !== chosenClue.ans) as [
          string,
          string,
          string,
        ];

        const shuffled = shufflePairOptions(
          `${chosenClue.ans} です`,
          `Nomor ${chosenClue.ans}`,
          [
            `${wrongNums[0]} です`,
            `${wrongNums[1]} です`,
            `${wrongNums[2]} です`,
          ],
          [
            `Nomor ${wrongNums[0]}`,
            `Nomor ${wrongNums[1]}`,
            `Nomor ${wrongNums[2]}`,
          ],
          seed ^ 0xaa
        );
        out.push({
          visualTag: 'Peta Lokasi (番号マップ)',
          visual: {
            kind: 'city-map',
            title: `目的地はどこ？（${stageTitle}）`,
            hRoads: [130],
            vRoads: [152],
            buildings: [
              {
                x: 22,
                y: 28,
                w: 108,
                h: 74,
                label: '①',
                tone: chosenClue.ans === '①' ? 'sakura' : 'slate',
                highlight: chosenClue.ans === '①',
              },
              {
                x: 178,
                y: 28,
                w: 102,
                h: 74,
                label: shortSvgLabel(sw0, 5),
                icon: theme.icon,
                tone: 'emerald',
              },
              {
                x: 292,
                y: 28,
                w: 88,
                h: 74,
                label: '②',
                tone: chosenClue.ans === '②' ? 'sakura' : 'slate',
                highlight: chosenClue.ans === '②',
              },
              {
                x: 22,
                y: 158,
                w: 108,
                h: 74,
                label: shortSvgLabel(sw1, 5),
                icon: '🚉',
                tone: 'indigo',
              },
              {
                x: 178,
                y: 158,
                w: 102,
                h: 74,
                label: '③',
                tone: chosenClue.ans === '③' ? 'sakura' : 'slate',
                highlight: chosenClue.ans === '③',
              },
              {
                x: 292,
                y: 158,
                w: 88,
                h: 74,
                label: '④',
                tone: chosenClue.ans === '④' ? 'sakura' : 'slate',
                highlight: chosenClue.ans === '④',
              },
            ],
            showCompass: true,
          },
          questionJp: `「探している場所は${chosenClue.clueJp}。」どの番号ですか。`,
          questionId: `"Tempat yang dicari ${chosenClue.clueId}." Nomor manakah itu?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${chosenClue.clueJp}から、${chosenClue.ans}です。`,
          artiId: `Karena ${chosenClue.clueId}, jawabannya adalah ${chosenClue.ans}.`,
          exp: `Berdasarkan peta, bangunan yang ${chosenClue.clueId} adalah ${chosenClue.ans}.`,
          level,
        });
        break;
      }

      case 11: {
        // 12. Room Plan: Denah Ruangan / Area
        const targetPos = stageNum % 2 === 0 ? 'middle' : 'right';
        const correctJp =
          targetPos === 'middle'
            ? `${sw0}と${sw2}の間です`
            : `${sw1}の右です`;
        const correctId =
          targetPos === 'middle'
            ? `Di antara ${sm0.toLowerCase()} dan ${sm2.toLowerCase()}`
            : `Di sebelah kanan ${sm1.toLowerCase()}`;

        const distJp: [string, string, string] =
          targetPos === 'middle'
            ? [`${sw0}の左です`, `入口の外です`, `${sw3}の後ろです`]
            : [`${sw0}の左です`, `入口の外です`, `${sw0}と${sw1}の間です`];
        const distId: [string, string, string] =
          targetPos === 'middle'
            ? [
                `Di sebelah kiri ${sm0.toLowerCase()}`,
                `Di luar pintu masuk`,
                `Di belakang ${sm3.toLowerCase()}`,
              ]
            : [
                `Di sebelah kiri ${sm0.toLowerCase()}`,
                `Di luar pintu masuk`,
                `Di antara ${sm0.toLowerCase()} dan ${sm1.toLowerCase()}`,
              ];

        const shuffled = shufflePairOptions(
          correctJp,
          correctId,
          distJp,
          distId,
          seed ^ 0xbb
        );
        const askedWord = targetPos === 'middle' ? sw1 : sw2;
        const askedMeaning = targetPos === 'middle' ? sm1 : sm2;

        out.push({
          visualTag: 'Denah Ruangan (見取り図)',
          visual: {
            kind: 'room-plan',
            title: `${meta.locationJp}の室内見取り図`,
            door: { x: 200, y: 230, side: 'bottom', label: '入口' },
            window: { x: 200, y: 12, side: 'top', label: '窓' },
            items: [
              {
                x: 30,
                y: 40,
                w: 104,
                h: 72,
                label: shortSvgLabel(sw0, 5),
                icon: '📦',
                tone: 'indigo',
              },
              {
                x: 148,
                y: 40,
                w: 104,
                h: 72,
                label: shortSvgLabel(sw1, 5),
                icon: theme.icon,
                tone: targetPos === 'middle' ? 'sakura' : 'emerald',
                highlight: targetPos === 'middle',
              },
              {
                x: 266,
                y: 40,
                w: 104,
                h: 72,
                label: shortSvgLabel(sw2, 5),
                icon: '✨',
                tone: targetPos === 'right' ? 'sakura' : 'sky',
                highlight: targetPos === 'right',
              },
              {
                x: 30,
                y: 146,
                w: 122,
                h: 64,
                label: shortSvgLabel(sw3, 5),
                icon: '🗂️',
                tone: 'amber',
              },
              {
                x: 250,
                y: 146,
                w: 120,
                h: 64,
                label: '受付',
                icon: '🛎️',
                tone: 'slate',
              },
            ],
            caption: '上が窓側、下が入口です。',
          },
          questionJp: `見取り図を見てください。${askedWord}はどこにありますか。`,
          questionId: `Lihat denah ruangan. Di mana letak ${askedMeaning.toLowerCase()}?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${askedWord}は${correctJp}。`,
          artiId: `${capitalizeId(askedMeaning)} berada ${correctId.toLowerCase()}.`,
          exp: `Pada denah ruangan, baris atas dari kiri ke kanan adalah ${sw0} → ${sw1} → ${sw2}, sehingga ${askedWord} berada ${correctId.toLowerCase()}.`,
          level,
        });
        break;
      }

      case 12: {
        // 13. Route Map: Peta Rute Kereta (Transit / Waktu / Tarif)
        const mode = stageNum % 3;
        const t1 = 10 + (stageNum % 5);
        const t2 = t1 + 12;
        const t3 = t2 + 14;
        const f2 = 240 + (stageNum % 3) * 40;
        const f3 = f2 + 160;

        if (mode === 0) {
          const shuffled = shufflePairOptions(
            w1,
            m1,
            [w0, w2, w3],
            [m0, m2, m3],
            seed ^ 0xcc
          );
          out.push({
            visualTag: 'Rute Kereta (路線図)',
            visual: {
              kind: 'route-map',
              lineName: `急行ライン・${stageTitle}`,
              stations: [
                { name: w0, time: '0分', isStart: true },
                { name: w1, time: `${t1}分`, transfer: '乗換', highlight: true },
                { name: w2, time: `${t2}分`, fare: formatYen(f2) },
                { name: w3, time: `${t3}分`, fare: formatYen(f3) },
              ],
              caption: `※${t1}分のところで急行に乗り換えできます。`,
            },
            questionJp: `路線図を見てください。乗り換えができるのはどこですか。`,
            questionId: `Lihat peta rute. Di titik mana kita bisa transit (乗り換え)?`,
            options: shuffled.options,
            optionsId: shuffled.optionsId,
            answerIdx: shuffled.answerIdx,
            fullJp: `${w1}で乗り換えができます。`,
            artiId: `Kita bisa transit di ${m1}.`,
            exp: `Pada peta rute, label 乗換 (transit) berada di ${w1} (${m1}).`,
            level,
          });
        } else if (mode === 1) {
          const shuffled = shufflePairOptions(
            `${t2}分かかります`,
            `Memakan waktu ${t2} menit`,
            [`${t1}分かかります`, `${t3}分かかります`, `${t3 + 10}分かかります`],
            [
              `Memakan waktu ${t1} menit`,
              `Memakan waktu ${t3} menit`,
              `Memakan waktu ${t3 + 10} menit`,
            ],
            seed ^ 0xcd
          );
          out.push({
            visualTag: 'Rute Kereta (所要時間)',
            visual: {
              kind: 'route-map',
              lineName: `快速ライン・${stageTitle}`,
              stations: [
                { name: w0, time: '0分', isStart: true },
                { name: w1, time: `${t1}分`, transfer: '乗換' },
                { name: w2, time: `${t2}分`, fare: formatYen(f2), highlight: true },
                { name: w3, time: `${t3}分`, fare: formatYen(f3) },
              ],
              caption: `${w0}から出発したときの目安時間です。`,
            },
            questionJp: `${w0}から${w2}まで何分かかりますか。`,
            questionId: `Dari ${m0.toLowerCase()} sampai ${m2.toLowerCase()} memakan waktu berapa menit?`,
            options: shuffled.options,
            optionsId: shuffled.optionsId,
            answerIdx: shuffled.answerIdx,
            fullJp: `${w0}から${w2}まで${t2}分かかります。`,
            artiId: `Dari ${m0.toLowerCase()} sampai ${m2.toLowerCase()} memakan waktu ${t2} menit.`,
            exp: `Di bawah stasiun ${w2} tertera waktu tempuh ${t2}分 (${t2} menit).`,
            level,
          });
        } else {
          const shuffled = shufflePairOptions(
            `${f3}円（${formatYen(f3)}）`,
            formatYenId(f3),
            [
              `${f2}円（${formatYen(f2)}）`,
              `${f2 - 80}円（${formatYen(f2 - 80)}）`,
              `${f3 + 120}円（${formatYen(f3 + 120)}）`,
            ],
            [
              formatYenId(f2),
              formatYenId(f2 - 80),
              formatYenId(f3 + 120),
            ],
            seed ^ 0xce
          );
          out.push({
            visualTag: 'Rute Kereta (運賃案内)',
            visual: {
              kind: 'route-map',
              lineName: `直通ライン・${stageTitle}`,
              stations: [
                { name: w0, time: '0分', isStart: true },
                { name: w1, time: `${t1}分`, transfer: '乗換' },
                { name: w2, time: `${t2}分`, fare: formatYen(f2) },
                { name: w3, time: `${t3}分`, fare: formatYen(f3), highlight: true },
              ],
              caption: `運賃は${w0}からの片道料金です。`,
            },
            questionJp: `${w0}から${w3}までの片道運賃はいくらですか。`,
            questionId: `Berapa tarif sekali jalan dari ${m0.toLowerCase()} ke ${m3.toLowerCase()}?`,
            options: shuffled.options,
            optionsId: shuffled.optionsId,
            answerIdx: shuffled.answerIdx,
            fullJp: `${w0}から${w3}までの運賃は${f3}円です。`,
            artiId: `Tarif dari ${m0.toLowerCase()} ke ${m3.toLowerCase()} adalah ${formatYenId(f3)}.`,
            exp: `Pada titik tujuan ${w3} tercantum tarif ${formatYen(f3)}.`,
            level,
          });
        }
        break;
      }

      case 13: {
        // 14. People Chart: Denah Tempat Duduk / Perbandingan
        if (stageNum % 2 === 0) {
          // Seating chart (2 rows x 3 cols)
          const extraNames = [
            { jp: '高橋さん', id: 'Takahashi', icon: '👨' },
            { jp: '伊藤さん', id: 'Ito', icon: '👩' },
            { jp: '渡辺さん', id: 'Watanabe', icon: '🧑' },
            { jp: '中村さん', id: 'Nakamura', icon: '👧' },
          ];
          const shuffled = shufflePairOptions(
            `${meta.partnerJp}です`,
            meta.partnerId,
            [
              `${extraNames[0].jp}です`,
              `${extraNames[1].jp}です`,
              `${extraNames[2].jp}です`,
            ],
            [extraNames[0].id, extraNames[1].id, extraNames[2].id],
            seed ^ 0xdd
          );
          out.push({
            visualTag: 'Denah Kursi (座席表)',
            visual: {
              kind: 'people-chart',
              title: `${meta.locationJp}の座席表（${stageTitle}）`,
              layout: 'seating',
              people: [
                { id: 's1', name: extraNames[0].jp, sublabel: '前・左', icon: extraNames[0].icon },
                { id: 's2', name: meta.actorJp, sublabel: '前・真ん中', icon: '🙋', highlight: true },
                { id: 's3', name: extraNames[1].jp, sublabel: '前・右', icon: extraNames[1].icon },
                { id: 's4', name: extraNames[2].jp, sublabel: '後ろ・左', icon: extraNames[2].icon },
                { id: 's5', name: meta.partnerJp, sublabel: '後ろ・真ん中', icon: '🧑‍💻' },
                { id: 's6', name: extraNames[3].jp, sublabel: '後ろ・右', icon: extraNames[3].icon },
              ],
              caption: `上が前です。${w0}の説明会での席順`,
            },
            questionJp: `座席表を見てください。${meta.actorJp}のすぐ後ろに座っているのはだれですか。`,
            questionId: `Lihat denah tempat duduk. Siapa yang duduk tepat di belakang ${meta.actorId}?`,
            options: shuffled.options,
            optionsId: shuffled.optionsId,
            answerIdx: shuffled.answerIdx,
            fullJp: `${meta.actorJp}の後ろに${meta.partnerJp}が座っています。`,
            artiId: `Di belakang ${meta.actorId} duduk ${meta.partnerId}.`,
            exp: `${meta.actorJp} duduk di 前・真ん中 (depan tengah), sehingga yang duduk tepat di belakangnya (後ろ・真ん中) adalah ${meta.partnerJp}.`,
            level,
          });
        } else {
          // Lineup comparison
          const members = [
            { jp: meta.actorJp, id: meta.actorId, icon: '🌟', val: 92, h: 4 },
            { jp: meta.partnerJp, id: meta.partnerId, icon: '🧑', val: 84, h: 3 },
            { jp: '木村さん', id: 'Kimura', icon: '👩', val: 76, h: 2 },
            { jp: '小林さん', id: 'Kobayashi', icon: '👦', val: 68, h: 1 },
          ];
          const askTop = theme.unitNumber % 2 === 1;
          const target = askTop ? members[0] : members[3];
          const others = members.filter((m) => m.jp !== target.jp);
          const shuffled = shufflePairOptions(
            `${target.jp}です`,
            target.id,
            [`${others[0].jp}です`, `${others[1].jp}です`, `${others[2].jp}です`],
            [others[0].id, others[1].id, others[2].id],
            seed ^ 0xde
          );
          out.push({
            visualTag: 'Perbandingan (グラフ比較)',
            visual: {
              kind: 'people-chart',
              title: `${w0}テストの点数（${stageTitle}）`,
              layout: 'lineup',
              people: members.map((m) => ({
                id: m.id,
                name: m.jp,
                sublabel: `${m.val}点`,
                icon: m.icon,
                height: m.h,
                highlight: m.jp === target.jp,
                badge: m.jp === members[0].jp ? '1位' : undefined,
              })),
              caption: `4人の${w0}に関するスコア比較`,
            },
            questionJp: askTop
              ? `グラフを見てください。${w0}の点数が一番高いのはだれですか。`
              : `グラフを見てください。${w0}の点数が一番低いのはだれですか。`,
            questionId: askTop
              ? `Lihat grafik. Siapa yang mendapat skor ${m0.toLowerCase()} paling tinggi?`
              : `Lihat grafik. Siapa yang mendapat skor ${m0.toLowerCase()} paling rendah?`,
            options: shuffled.options,
            optionsId: shuffled.optionsId,
            answerIdx: shuffled.answerIdx,
            fullJp: askTop
              ? `一番点数が高いのは${target.jp}です。`
              : `一番点数が低いのは${target.jp}です。`,
            artiId: askTop
              ? `Yang skornya paling tinggi adalah ${target.id}.`
              : `Yang skornya paling rendah adalah ${target.id}.`,
            exp: `Pada grafik, ${target.jp} memiliki nilai ${target.val}点 (${askTop ? 'tertinggi' : 'terendah'} di antara keempat orang).`,
            level,
          });
        }
        break;
      }

      default: {
        // 15. Visual Spesial Tematik Unit (Body Diagram / Weather Map / Nature Scene / Notice Board Libur)
        if (theme.id === 'n4-unit-3') {
          // Unit 3: Body Diagram (face on odd stages, full body on even stages)
          if (stageNum % 2 === 1) {
            const faceParts = [
              { label: '①', jp: '目', id: 'Mata', tx: 174, ty: 126, lx: 70, ly: 95 },
              { label: '②', jp: '耳', id: 'Telinga', tx: 126, ty: 134, lx: 62, ly: 162 },
              { label: '③', jp: '鼻', id: 'Hidung', tx: 200, ty: 145, lx: 330, ly: 125 },
              { label: '④', jp: '口', id: 'Mulut', tx: 200, ty: 174, lx: 330, ly: 185 },
            ];
            const tIdx = Math.floor(stageNum / 2) % faceParts.length;
            const target = faceParts[tIdx];
            const others = faceParts.filter((_, i) => i !== tIdx);
            const shuffled = shufflePairOptions(
              `${target.jp}です`,
              target.id,
              [`${others[0].jp}です`, `${others[1].jp}です`, `${others[2].jp}です`],
              [others[0].id, others[1].id, others[2].id],
              seed ^ 0xee
            );
            out.push({
              visualTag: 'Diagram Wajah (顔の図)',
              visual: {
                kind: 'body-diagram',
                title: `診察チェック・顔の部位（${stageTitle}）`,
                mode: 'face',
                pointers: faceParts.map((p, i) => ({
                  targetX: p.tx,
                  targetY: p.ty,
                  labelX: p.lx,
                  labelY: p.ly,
                  label: p.label,
                  highlight: i === tIdx,
                })),
                caption: '赤く強調された番号の部位を答えてください。',
              },
              questionJp: `図を見てください。${target.label}が指している部位はどこですか。`,
              questionId: `Lihat diagram wajah. Bagian mana yang ditunjuk nomor ${target.label}?`,
              options: shuffled.options,
              optionsId: shuffled.optionsId,
              answerIdx: shuffled.answerIdx,
              fullJp: `${target.label}は${target.jp}です。`,
              artiId: `Nomor ${target.label} adalah ${target.id.toLowerCase()}.`,
              exp: `Panah ${target.label} menunjuk langsung ke ${target.jp} (${target.id}).`,
              level,
            });
          } else {
            const bodyParts = [
              { label: '①', jp: '頭', id: 'Kepala', tx: 200, ty: 42, lx: 80, ly: 46 },
              { label: '②', jp: '腕・手', id: 'Lengan / Tangan', tx: 124, ty: 147, lx: 65, ly: 147 },
              { label: '③', jp: 'お腹・胃', id: 'Perut / Lambung', tx: 200, ty: 132, lx: 325, ly: 125 },
              { label: '④', jp: '足・膝', id: 'Kaki / Lutut', tx: 216, ty: 200, lx: 325, ly: 200 },
            ];
            const tIdx = (stageNum / 2) % bodyParts.length;
            const target = bodyParts[tIdx];
            const others = bodyParts.filter((_, i) => i !== tIdx);
            const shuffled = shufflePairOptions(
              `${target.jp}が痛いです`,
              `${target.id} yang sakit`,
              [
                `${others[0].jp}が痛いです`,
                `${others[1].jp}が痛いです`,
                `${others[2].jp}が痛いです`,
              ],
              [
                `${others[0].id} yang sakit`,
                `${others[1].id} yang sakit`,
                `${others[2].id} yang sakit`,
              ],
              seed ^ 0xef
            );
            out.push({
              visualTag: 'Diagram Tubuh (体の図)',
              visual: {
                kind: 'body-diagram',
                title: `病院の問診図（${stageTitle}）`,
                mode: 'full',
                pointers: bodyParts.map((p, i) => ({
                  targetX: p.tx,
                  targetY: p.ty,
                  labelX: p.lx,
                  labelY: p.ly,
                  label: p.label,
                  highlight: i === tIdx,
                })),
                caption: '患者さんが指している番号を確認してください。',
              },
              questionJp: `「朝から${target.label}が痛いです。」どこが痛いですか。`,
              questionId: `"Sejak pagi ${target.label} terasa sakit." Bagian mana yang sakit?`,
              options: shuffled.options,
              optionsId: shuffled.optionsId,
              answerIdx: shuffled.answerIdx,
              fullJp: `朝から${target.jp}が痛いです。`,
              artiId: `Sejak pagi ${target.id.toLowerCase()} terasa sakit.`,
              exp: `Pada diagram tubuh, ${target.label} menunjuk bagian ${target.jp} (${target.id}).`,
              level,
            });
          }
        } else if (
          theme.id === 'n4-unit-11' ||
          theme.id === 'n4-unit-10' ||
          stageNum % 3 === 1
        ) {
          // Weather Map
          const askWarmest = stageNum % 2 === 1;
          const cities = [
            { x: 90, y: 80, name: shortSvgLabel(sw0, 5), full: sw0, id: sm0, weather: 'rain' as const, temp: 18, wJp: '雨', wId: 'Hujan' },
            { x: 205, y: 112, name: shortSvgLabel(sw1, 5), full: sw1, id: sm1, weather: 'sunny' as const, temp: 25, wJp: '晴れ', wId: 'Cerah' },
            { x: 308, y: 88, name: shortSvgLabel(sw2, 5), full: sw2, id: sm2, weather: 'cloudy' as const, temp: 20, wJp: '曇り', wId: 'Mendung' },
            { x: 210, y: 192, name: shortSvgLabel(sw3, 5), full: sw3, id: sm3, weather: 'snow' as const, temp: 3, wJp: '雪', wId: 'Salju' },
          ];
          const target = askWarmest ? cities[1] : cities[3];
          const others = cities.filter((c) => c !== target);
          const shuffled = shufflePairOptions(
            `${target.full}（${target.wJp}・${target.temp}℃）`,
            `${target.id} (${target.wId}, ${target.temp}°C)`,
            [
              `${others[0].full}（${others[0].wJp}・${others[0].temp}℃）`,
              `${others[1].full}（${others[1].wJp}・${others[1].temp}℃）`,
              `${others[2].full}（${others[2].wJp}・${others[2].temp}℃）`,
            ],
            [
              `${others[0].id} (${others[0].wId}, ${others[0].temp}°C)`,
              `${others[1].id} (${others[1].wId}, ${others[1].temp}°C)`,
              `${others[2].id} (${others[2].wId}, ${others[2].temp}°C)`,
            ],
            seed ^ 0xf1
          );
          out.push({
            visualTag: 'Peta Cuaca (天気図)',
            visual: {
              kind: 'weather-map',
              title: `明日の天気予報（${stageTitle}）`,
              cities: cities.map((c) => ({
                x: c.x,
                y: c.y,
                name: c.name,
                weather: c.weather,
                temp: `${c.temp}℃`,
                highlight: c === target,
              })),
              caption: '天気マークと気温を確認してください。',
            },
            questionJp: askWarmest
              ? `天気図によると、明日いちばん暖かくて晴れなのはどこですか。`
              : `天気図によると、明日いちばん寒くて雪が降るのはどこですか。`,
            questionId: askWarmest
              ? `Menurut peta cuaca, di mana yang paling hangat dan cerah besok?`
              : `Menurut peta cuaca, di mana yang paling dingin dan bersalju besok?`,
            options: shuffled.options,
            optionsId: shuffled.optionsId,
            answerIdx: shuffled.answerIdx,
            fullJp: `${target.full}が${target.wJp}で${target.temp}度です。`,
            artiId: `${target.id} ${target.wId.toLowerCase()} dengan suhu ${target.temp}°C.`,
            exp: `Pada peta cuaca, ${target.full} bertanda ${target.wJp} dengan suhu ${target.temp}℃.`,
            level,
          });
        } else if (stageNum % 3 === 2) {
          // Nature Scene: Pemandangan & Elemen Sorotan
          const skies: Array<'sunny' | 'sunset' | 'rainy' | 'cloudy'> = [
            'sunny',
            'sunset',
            'cloudy',
            'rainy',
          ];
          const sky = skies[(theme.unitNumber + stageNum) % skies.length];
          const shuffled = shufflePairOptions(
            `${sw1}です`,
            sm1,
            [`${sw0}です`, `${sw2}です`, `${sw3}です`],
            [sm0, sm2, sm3],
            seed ^ 0xf2
          );
          out.push({
            visualTag: 'Pemandangan (風景図)',
            visual: {
              kind: 'nature-scene',
              title: `${meta.locationJp}の風景（${stageTitle}）`,
              sky,
              hasMountain: true,
              hasRiver: stageNum % 2 === 0,
              hasSea: stageNum % 2 === 1,
              elements: [
                { x: 85, y: 175, icon: '🌲', label: shortSvgLabel(sw0, 5), size: 'md' },
                { x: 200, y: 120, icon: theme.icon, label: shortSvgLabel(sw1, 5), size: 'lg', highlight: true },
                { x: 315, y: 175, icon: '🏠', label: shortSvgLabel(sw2, 5), size: 'md' },
                { x: 295, y: 95, icon: '🕊️', label: shortSvgLabel(sw3, 5), size: 'sm' },
              ],
              caption: '赤い丸で強調されているものを確認しましょう。',
            },
            questionJp: `絵を見てください。赤い丸で強調されているものは何ですか。`,
            questionId: `Lihat gambar pemandangan. Benda/elemen apakah yang dilingkari merah?`,
            options: shuffled.options,
            optionsId: shuffled.optionsId,
            answerIdx: shuffled.answerIdx,
            fullJp: `赤い丸で強調されているのは${sw1}です。`,
            artiId: `Yang dilingkari merah adalah ${sm1.toLowerCase()}.`,
            exp: `Pada gambar, elemen yang diberi lingkaran merah di tengah adalah ${sw1} (${sm1}).`,
            level,
          });
        } else {
          // Notice Board: Hari Libur / Tutup (定休日)
          const closedIdx = (theme.unitNumber + stageNum) % 7;
          const wrongClosed = [1, 2, 4].map((d) => (closedIdx + d) % 7);
          const shuffled = shufflePairOptions(
            `${WEEKDAYS_JP[closedIdx]}です`,
            WEEKDAYS_ID[closedIdx],
            [
              `${WEEKDAYS_JP[wrongClosed[0]]}です`,
              `${WEEKDAYS_JP[wrongClosed[1]]}です`,
              `${WEEKDAYS_JP[wrongClosed[2]]}です`,
            ],
            [
              WEEKDAYS_ID[wrongClosed[0]],
              WEEKDAYS_ID[wrongClosed[1]],
              WEEKDAYS_ID[wrongClosed[2]],
            ],
            seed ^ 0xf3
          );
          out.push({
            visualTag: 'Jam Operasional (営業時間)',
            visual: {
              kind: 'notice-board',
              badge: `営業時間のご案内`,
              title: `${meta.locationJp}（${w0}）`,
              rows: [
                { label: '平日', value: '午前 9:30 〜 午後 7:00' },
                { label: '土日祝', value: '午前 10:00 〜 午後 6:00' },
                {
                  label: '定休日（休み）',
                  value: WEEKDAYS_JP[closedIdx],
                  highlight: true,
                },
                { label: 'お問い合わせ', value: `担当：${meta.actorJp}` },
              ],
              note: `※${w1}の受付は閉館30分前までです。`,
            },
            questionJp: `案内を見てください。${meta.locationJp}の休みは何曜日ですか。`,
            questionId: `Lihat papan informasi. Hari libur/tutup ${meta.locationId} adalah hari apa?`,
            options: shuffled.options,
            optionsId: shuffled.optionsId,
            answerIdx: shuffled.answerIdx,
            fullJp: `${meta.locationJp}の休みは${WEEKDAYS_JP[closedIdx]}です。`,
            artiId: `Hari libur ${meta.locationId} adalah ${WEEKDAYS_ID[closedIdx]}.`,
            exp: `Pada baris 定休日（休み） tertulis ${WEEKDAYS_JP[closedIdx]} (${WEEKDAYS_ID[closedIdx]}).`,
            level,
          });
        }
        break;
      }
    }
  }

  return out;
}
