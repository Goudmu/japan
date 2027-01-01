import type { QuizTopicVocabRef, QuizVisualRaw } from '@/data/quiz';
import type { N5VocabThemeResolved } from './vocab-themes';
import type { N5UnitStageMeta } from './stage-meta';
import { cleanPrimaryMeaning, cleanPrimaryWord } from './jp-conjugate';
import {
  hashSeed,
  pickAt,
  shufflePairOptions,
  slotDifficulty,
  uniqueWords,
} from './stage-utils';

export const N5_IMAGES_PER_STAGE = 15;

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
  const suffix = period === 'am' ? 'pagi (AM)' : 'siang/sore (PM)';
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
  theme: N5VocabThemeResolved,
  stageVocab: QuizTopicVocabRef[],
  stageNum: number,
  meta: N5UnitStageMeta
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

  const shortNouns = stageNouns.filter(
    (n) => cleanPrimaryWord(n.w).length <= 6
  );
  const svgNounPool = shortNouns.length >= 6 ? shortNouns : stageNouns;

  const stageTitle = meta.stageTitles[stageNum - 1];

  const times = ['9:00', '10:30', '13:00', '15:30', '18:00'];
  const pricesNum = [250, 380, 500, 650, 800, 950, 1200];
  const floors = ['1F', '2F', '3F', '4F'];
  const floorJpMap: Record<string, string> = {
    '1F': '一階（1F）',
    '2F': '二階（2F）',
    '3F': '三階（3F）',
    '4F': '四階（4F）',
  };

  for (let slot = 0; slot < N5_IMAGES_PER_STAGE; slot++) {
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
          visualTag: 'Papan Info (お知らせ)',
          visual: {
            kind: 'notice-board',
            badge: `${theme.unitLabel} • Tahap ${stageNum}`,
            title: `${meta.locationJp}のお知らせ`,
            rows: [
              { label: 'テーマ', value: `${w0}・${w1}` },
              { label: '時間', value: `${targetTime}〜`, highlight: true },
              { label: '場所', value: meta.locationJp },
              { label: '持ち物', value: w2 },
            ],
            note: `※${w3}は入口で聞いてください。`,
          },
          questionJp: `このお知らせを見てください。${w0}は何時から始まりますか。`,
          questionId: `Lihat papan pengumuman ini. Acara ${m0.toLowerCase()} dimulai pukul berapa?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${w0}は${targetTime}から始まります。`,
          artiId: `${m0} dimulai pukul ${targetTime}.`,
          exp: `Pada baris 時間 (waktu) tertulis ${targetTime}〜.`,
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
          exp: `Pada denah lantai, ${w1} (${m1}) berada di ${floorJpMap[targetFloor]}.`,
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
            title: `${stageTitle}・一週間の予定`,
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
          questionJp: `表を見てください。${w1}はいつですか。`,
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
        // 4. Analog Clock (Single): Membaca Jam N5
        const clockPresets: Array<{
          hour: number;
          minute: number;
          period: 'am' | 'pm';
        }> = [
          { hour: 7, minute: 0, period: 'am' },
          { hour: 8, minute: 30, period: 'am' },
          { hour: 9, minute: 15, period: 'am' },
          { hour: 10, minute: 30, period: 'am' },
          { hour: 1, minute: 15, period: 'pm' },
          { hour: 2, minute: 30, period: 'pm' },
          { hour: 3, minute: 45, period: 'pm' },
          { hour: 4, minute: 30, period: 'pm' },
          { hour: 5, minute: 15, period: 'pm' },
          { hour: 6, minute: 30, period: 'pm' },
        ];
        const chosen =
          clockPresets[(stageNum + theme.unitNumber) % clockPresets.length];
        const alt1 =
          clockPresets[(stageNum + theme.unitNumber + 2) % clockPresets.length];
        const alt2 =
          clockPresets[(stageNum + theme.unitNumber + 4) % clockPresets.length];
        const alt3 =
          clockPresets[(stageNum + theme.unitNumber + 6) % clockPresets.length];

        const shuffled = shufflePairOptions(
          formatClockJp(chosen.period, chosen.hour, chosen.minute),
          formatClockId(chosen.period, chosen.hour, chosen.minute),
          [
            formatClockJp(alt1.period, alt1.hour, alt1.minute),
            formatClockJp(alt2.period, alt2.hour, alt2.minute),
            formatClockJp(alt3.period, alt3.hour, alt3.minute),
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
            title: `${w0}の始まる時間`,
            clocks: [
              {
                hour: chosen.hour,
                minute: chosen.minute,
                label: chosen.period === 'am' ? '午前' : '午後',
                sublabel: meta.locationJp,
                period: chosen.period,
              },
            ],
            caption: `時計を見て正しい時間を答えてください。`,
          },
          questionJp: `時計を見てください。${w0}は何時からですか。`,
          questionId: `Lihat jam analog. Pukul berapa ${m0.toLowerCase()} dimulai?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${w0}は${formatClockJp(chosen.period, chosen.hour, chosen.minute)}からです。`,
          artiId: `${m0} mulai ${formatClockId(chosen.period, chosen.hour, chosen.minute).toLowerCase()}.`,
          exp: `Jarum pendek di angka ${chosen.hour} dan jarum panjang di menit ${chosen.minute} (${chosen.period === 'am' ? '午前' : '午後'}).`,
          level,
        });
        break;
      }

      case 4: {
        // 5. Dual Analog Clocks: Menghitung Lama Waktu
        const startHour = 9 + (stageNum % 4); // 9..12 -> keep <= 10
        const sHr = startHour > 10 ? 9 : startHour;
        const durationMin = [60, 90, 120, 150][stageNum % 4];
        const endTotal = sHr * 60 + durationMin;
        const eHr = Math.floor(endTotal / 60);
        const eMin = endTotal % 60;
        const durLabelMap: Record<number, { jp: string; id: string }> = {
          60: { jp: '一時間', id: '1 jam' },
          90: { jp: '一時間半', id: '1 jam 30 menit' },
          120: { jp: '二時間', id: '2 jam' },
          150: { jp: '二時間半', id: '2 jam 30 menit' },
        };
        const targetDur = durLabelMap[durationMin];
        const wrongDurs = Object.entries(durLabelMap)
          .filter(([k]) => Number(k) !== durationMin)
          .map(([, v]) => v);
        const shuffled = shufflePairOptions(
          targetDur.jp,
          targetDur.id,
          [wrongDurs[0].jp, wrongDurs[1].jp, wrongDurs[2].jp],
          [wrongDurs[0].id, wrongDurs[1].id, wrongDurs[2].id],
          seed ^ 0x44
        );
        out.push({
          visualTag: 'Durasi Jam (所要時間)',
          visual: {
            kind: 'clock',
            title: `${w1}の時間（始まり〜終わり）`,
            clocks: [
              { hour: sHr, minute: 0, label: '始まり', period: 'am' },
              {
                hour: eHr > 12 ? eHr - 12 : eHr,
                minute: eMin,
                label: '終わり',
                period: eHr >= 12 ? 'pm' : 'am',
              },
            ],
            caption: `${meta.locationJp}での練習時間`,
          },
          questionJp: `二つの時計を見てください。${w1}はどのぐらいの時間ですか。`,
          questionId: `Lihat kedua jam. Berapa lama kegiatan ${m1.toLowerCase()} berlangsung?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${w1}は${targetDur.jp}です。`,
          artiId: `${m1} berlangsung selama ${targetDur.id}.`,
          exp: `Dari ${sHr}:00 sampai ${eHr}:${String(eMin).padStart(2, '0')} adalah ${targetDur.id} (${targetDur.jp}).`,
          level,
        });
        break;
      }

      case 5: {
        // 6. Calendar: Tebak Hari dari Tanggal
        const month = ((theme.unitNumber + stageNum) % 12) + 1;
        const startWeekday = (theme.unitNumber + stageNum) % 7;
        const eventDay = 8 + ((stageNum * 3) % 14); // 8..21
        const eventWeekday = (startWeekday + eventDay - 1) % 7;
        const wrongDays = [1, 2, 4].map((d) => (eventWeekday + d) % 7);
        const shuffled = shufflePairOptions(
          WEEKDAYS_JP[eventWeekday],
          WEEKDAYS_ID[eventWeekday],
          [
            WEEKDAYS_JP[wrongDays[0]],
            WEEKDAYS_JP[wrongDays[1]],
            WEEKDAYS_JP[wrongDays[2]],
          ],
          [
            WEEKDAYS_ID[wrongDays[0]],
            WEEKDAYS_ID[wrongDays[1]],
            WEEKDAYS_ID[wrongDays[2]],
          ],
          seed ^ 0x55
        );
        out.push({
          visualTag: 'Kalender (カレンダー)',
          visual: {
            kind: 'calendar',
            monthLabel: `${month}月`,
            startWeekday,
            daysInMonth: 30,
            highlights: [
              { day: eventDay, label: shortSvgLabel(w0, 4), tone: 'sakura', ring: true },
              { day: Math.min(28, eventDay + 5), label: '休み', tone: 'indigo' },
            ],
            legend: [`${eventDay}日：${w0}`],
          },
          questionJp: `カレンダーを見てください。${month}月${eventDay}日は何曜日ですか。`,
          questionId: `Lihat kalender. Tanggal ${eventDay} bulan ${month} adalah hari apa?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${month}月${eventDay}日は${WEEKDAYS_JP[eventWeekday]}です。`,
          artiId: `Tanggal ${eventDay} bulan ${month} adalah ${WEEKDAYS_ID[eventWeekday]}.`,
          exp: `Pada kalender bulan ${month}, tanggal ${eventDay} berada di kolom ${WEEKDAYS_JP[eventWeekday]}.`,
          level,
        });
        break;
      }

      case 6: {
        // 7. Calendar: Tebak Tanggal Agenda
        const month = ((theme.unitNumber + stageNum + 3) % 12) + 1;
        const startWeekday = (stageNum + 2) % 7;
        const d1 = 4 + (stageNum % 4);
        const d2 = 12 + (stageNum % 5);
        const d3 = 20 + (stageNum % 5);
        const d4 = 26;
        const shuffled = shufflePairOptions(
          `${month}月${formatDayJp(d2)}`,
          `Tanggal ${d2} bulan ${month}`,
          [
            `${month}月${formatDayJp(d1)}`,
            `${month}月${formatDayJp(d3)}`,
            `${month}月${formatDayJp(d4)}`,
          ],
          [
            `Tanggal ${d1} bulan ${month}`,
            `Tanggal ${d3} bulan ${month}`,
            `Tanggal ${d4} bulan ${month}`,
          ],
          seed ^ 0x66
        );
        out.push({
          visualTag: 'Kalender Agenda (予定表)',
          visual: {
            kind: 'calendar',
            monthLabel: `${month}月の予定`,
            startWeekday,
            daysInMonth: 30,
            highlights: [
              { day: d1, label: shortSvgLabel(w0, 4), tone: 'indigo' },
              { day: d2, label: shortSvgLabel(w1, 4), tone: 'sakura', ring: true },
              { day: d3, label: shortSvgLabel(w2, 4), tone: 'emerald' },
            ],
            legend: [
              `${d1}日：${w0}`,
              `${d2}日：${w1}`,
              `${d3}日：${w2}`,
            ],
          },
          questionJp: `カレンダーを見てください。${w1}の予定は何日ですか。`,
          questionId: `Lihat kalender. Tanggal berapa agenda ${m1.toLowerCase()}?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${w1}の予定は${month}月${d2}日です。`,
          artiId: `Agenda ${m1.toLowerCase()} adalah tanggal ${d2} bulan ${month}.`,
          exp: `Di kalender, ${w1} (${m1}) ditandai pada tanggal ${d2} (${formatDayJp(d2)}).`,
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
          `${p1}円`,
          formatYenId(p1),
          [`${p0}円`, `${p2}円`, `${p3}円`],
          [formatYenId(p0), formatYenId(p2), formatYenId(p3)],
          seed ^ 0x77
        );
        out.push({
          visualTag: 'Daftar Harga (価格表)',
          visual: {
            kind: 'menu-board',
            shopName: meta.locationJp,
            subtitle: `${stageTitle}の値段`,
            items: [
              { icon: '🔹', name: w0, price: formatYen(p0) },
              { icon: '⭐', name: w1, price: formatYen(p1), highlight: true, note: 'おすすめ' },
              { icon: '🔸', name: w2, price: formatYen(p2) },
              { icon: '▪️', name: w3, price: formatYen(p3) },
            ],
            footer: '※税込みの値段です。',
          },
          questionJp: `価格表を見てください。${w1}はいくらですか。`,
          questionId: `Lihat daftar harga. Berapa harga ${m1.toLowerCase()}?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${w1}は${p1}円です。`,
          artiId: `Harga ${m1.toLowerCase()} adalah ${formatYenId(p1)}.`,
          exp: `Di daftar harga, ${w1} (${m1}) tertulis ${formatYen(p1)} (${p1}円).`,
          level,
        });
        break;
      }

      case 8: {
        // 9. Menu / Price Board: Hitung Total 2 Item
        const pA = 200 + ((stageNum * 50) % 250);
        const pB = 350 + ((theme.unitNumber * 50) % 250);
        const pC = pA + 150;
        const total = pA + pB;
        const shuffled = shufflePairOptions(
          `${total}円`,
          formatYenId(total),
          [`${total - 100}円`, `${total + 100}円`, `${total + 200}円`],
          [
            formatYenId(total - 100),
            formatYenId(total + 100),
            formatYenId(total + 200),
          ],
          seed ^ 0x88
        );
        out.push({
          visualTag: 'Hitung Harga (合計金額)',
          visual: {
            kind: 'menu-board',
            shopName: `${meta.locationJp}の売店`,
            subtitle: 'お買い物リスト',
            items: [
              { icon: '1️⃣', name: w0, price: formatYen(pA), highlight: true },
              { icon: '2️⃣', name: w2, price: formatYen(pB), highlight: true },
              { icon: '3️⃣', name: w3, price: formatYen(pC) },
            ],
            footer: '全部でいくらになりますか？',
          },
          questionJp: `${w0}を一つと${w2}を一つ買います。全部でいくらですか。`,
          questionId: `Membeli satu ${m0.toLowerCase()} dan satu ${m2.toLowerCase()}. Total semuanya berapa?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `全部で${total}円です。`,
          artiId: `Total semuanya adalah ${formatYenId(total)}.`,
          exp: `${w0} (${pA}円) + ${w2} (${pB}円) = ${total}円.`,
          level,
        });
        break;
      }

      case 9: {
        // 10. City Map: Posisi Relatif (隣 / 前)
        const shuffled = shufflePairOptions(
          `${sw1}の隣です`,
          `Di sebelah ${sm1.toLowerCase()}`,
          [
            `${sw2}の中です`,
            `${sw3}の後ろです`,
            `駅のずっと遠くです`,
          ],
          [
            `Di dalam ${sm2.toLowerCase()}`,
            `Di belakang ${sm3.toLowerCase()}`,
            `Sangat jauh dari stasiun`,
          ],
          seed ^ 0x99
        );
        out.push({
          visualTag: 'Peta Kota (地図)',
          visual: {
            kind: 'city-map',
            title: `${meta.locationJp}の近くの地図`,
            hRoads: [130],
            vRoads: [200],
            showCompass: true,
            buildings: [
              { x: 40, y: 30, w: 120, h: 70, label: shortSvgLabel(sw0, 5), tone: 'sakura', highlight: true, icon: '⭐' },
              { x: 240, y: 30, w: 120, h: 70, label: shortSvgLabel(sw1, 5), tone: 'indigo', icon: '🏢' },
              { x: 40, y: 165, w: 120, h: 70, label: shortSvgLabel(sw2, 5), tone: 'emerald', icon: '🌳' },
              { x: 240, y: 165, w: 120, h: 70, label: shortSvgLabel(sw3, 5), tone: 'amber', icon: '🏪' },
            ],
            caption: `上（北）側の並びに注目してください。`,
          },
          questionJp: `地図を見てください。${sw0}はどこにありますか。`,
          questionId: `Lihat peta kota. Di mana letak ${sm0.toLowerCase()}?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${sw0}は${sw1}の隣にあります。`,
          artiId: `${sm0} berada di sebelah ${sm1.toLowerCase()}.`,
          exp: `Di sisi utara jalan, ${sw0} terletak tepat di sebelah (隣) ${sw1}.`,
          level,
        });
        break;
      }

      case 10: {
        // 11. City Map: Tebak Nomor ①〜④
        const targetIdx = stageNum % 4;
        const markers = ['①', '②', '③', '④'] as const;
        const targetMark = markers[targetIdx];
        const wrongMarks = markers.filter((_, i) => i !== targetIdx);
        const dirHints = [
          { jp: '北の角を左へ曲がった所', id: 'setelah belok kiri di sudut utara' },
          { jp: '北の角を右へ曲がった所', id: 'setelah belok kanan di sudut utara' },
          { jp: '南の角を左へ曲がった所', id: 'setelah belok kiri di sudut selatan' },
          { jp: '南の角を右へ曲がった所', id: 'setelah belok kanan di sudut selatan' },
        ];
        const hint = dirHints[targetIdx];
        const shuffled = shufflePairOptions(
          `${targetMark}です`,
          `Nomor ${targetMark}`,
          [`${wrongMarks[0]}です`, `${wrongMarks[1]}です`, `${wrongMarks[2]}です`],
          [`Nomor ${wrongMarks[0]}`, `Nomor ${wrongMarks[1]}`, `Nomor ${wrongMarks[2]}`],
          seed ^ 0xaa
        );
        out.push({
          visualTag: 'Peta Arah (道案内)',
          visual: {
            kind: 'city-map',
            title: `${sw0}への道案内`,
            hRoads: [130],
            vRoads: [200],
            showCompass: true,
            startPoint: { x: 200, y: 245, label: '今ここ' },
            buildings: [
              { x: 45, y: 32, w: 115, h: 68, label: '①', sublabel: shortSvgLabel(sw0, 4), tone: targetIdx === 0 ? 'sakura' : 'slate', highlight: targetIdx === 0 },
              { x: 240, y: 32, w: 115, h: 68, label: '②', sublabel: shortSvgLabel(sw1, 4), tone: targetIdx === 1 ? 'sakura' : 'slate', highlight: targetIdx === 1 },
              { x: 45, y: 162, w: 115, h: 68, label: '③', sublabel: shortSvgLabel(sw2, 4), tone: targetIdx === 2 ? 'sakura' : 'slate', highlight: targetIdx === 2 },
              { x: 240, y: 162, w: 115, h: 68, label: '④', sublabel: shortSvgLabel(sw3, 4), tone: targetIdx === 3 ? 'sakura' : 'slate', highlight: targetIdx === 3 },
            ],
            caption: `北・南・左・右の向きを確認しましょう。`,
          },
          questionJp: `地図を見てください。「${hint.jp}」はどれですか。`,
          questionId: `Lihat peta. Manakah lokasi "${hint.id}"?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${hint.jp}は${targetMark}です。`,
          artiId: `Lokasi ${hint.id} adalah ${targetMark}.`,
          exp: `Mengikuti arah kompas (${hint.jp}), posisi yang dituju adalah ${targetMark}.`,
          level,
        });
        break;
      }

      case 11: {
        // 12. Room Plan: Denah Ruangan
        const shuffled = shufflePairOptions(
          `窓の近くです`,
          `Di dekat jendela`,
          [`ドアの外です`, `部屋の真ん中です`, `床の下です`],
          [`Di luar pintu`, `Di tengah ruangan`, `Di bawah lantai`],
          seed ^ 0xbb
        );
        out.push({
          visualTag: 'Denah Ruangan (部屋の見取り図)',
          visual: {
            kind: 'room-plan',
            title: `${meta.actorJp}の部屋（${stageTitle}）`,
            roomLabel: meta.locationJp,
            window: { x: 140, y: 12, side: 'top', label: '窓' },
            door: { x: 160, y: 238, side: 'bottom', label: 'ドア' },
            items: [
              { x: 135, y: 36, w: 130, h: 52, label: shortSvgLabel(sw0, 5), icon: '⭐', tone: 'sakura', highlight: true },
              { x: 32, y: 120, w: 100, h: 64, label: shortSvgLabel(sw1, 5), icon: '🪑', tone: 'indigo' },
              { x: 268, y: 120, w: 100, h: 64, label: shortSvgLabel(sw2, 5), icon: '📚', tone: 'amber' },
            ],
            caption: `窓とドアの位置を確認してください。`,
          },
          questionJp: `部屋の図を見てください。${sw0}はどこにありますか。`,
          questionId: `Lihat denah ruangan. Di mana letak ${sm0.toLowerCase()}?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          fullJp: `${sw0}は窓の近くにあります。`,
          artiId: `${sm0} berada di dekat jendela.`,
          exp: `Pada denah ruangan, ${sw0} (${sm0}) berada tepat di dekat 窓 (jendela) di sisi atas.`,
          level,
        });
        break;
      }

      case 12: {
        // 13. Route Map: Peta Rute Kereta
        const f1 = 160 + (stageNum % 3) * 20;
        const f2 = f1 + 80;
        const f3 = f2 + 100;
        const askFare = stageNum % 2 === 1;
        if (!askFare) {
          const shuffled = shufflePairOptions(
            `二十分かかります`,
            `Memakan waktu 20 menit`,
            [`五分かかります`, `十分かかります`, `一時間かかります`],
            [`Memakan waktu 5 menit`, `Memakan waktu 10 menit`, `Memakan waktu 1 jam`],
            seed ^ 0xcc
          );
          out.push({
            visualTag: 'Rute Kereta (路線図)',
            visual: {
              kind: 'route-map',
              lineName: `${theme.unitLabel}ライン`,
              stations: [
                { name: shortSvgLabel(sw0, 5), time: '0分', fare: '¥0', isStart: true },
                { name: shortSvgLabel(sw1, 5), time: '10分', fare: formatYen(f1) },
                { name: shortSvgLabel(sw2, 5), time: '20分', fare: formatYen(f2), highlight: true },
                { name: shortSvgLabel(sw3, 5), time: '35分', fare: formatYen(f3) },
              ],
              caption: `${sw0}駅からの時間と運賃`,
            },
            questionJp: `路線図を見てください。${sw0}から${sw2}まで何分かかりますか。`,
            questionId: `Lihat peta rute. Berapa menit dari ${sm0.toLowerCase()} ke ${sm2.toLowerCase()}?`,
            options: shuffled.options,
            optionsId: shuffled.optionsId,
            answerIdx: shuffled.answerIdx,
            fullJp: `${sw0}から${sw2}まで二十分かかります。`,
            artiId: `Dari ${sm0.toLowerCase()} ke ${sm2.toLowerCase()} memakan waktu 20 menit.`,
            exp: `Pada stasiun tujuan ${sw2} tertulis waktu tempuh 20分 (二十分).`,
            level,
          });
        } else {
          const shuffled = shufflePairOptions(
            `${f3}円です`,
            formatYenId(f3),
            [`${f1}円です`, `${f2}円です`, `${f3 + 120}円です`],
            [formatYenId(f1), formatYenId(f2), formatYenId(f3 + 120)],
            seed ^ 0xcd
          );
          out.push({
            visualTag: 'Tarif Kereta (運賃表)',
            visual: {
              kind: 'route-map',
              lineName: `${theme.unitLabel}ライン`,
              stations: [
                { name: shortSvgLabel(sw0, 5), time: '0分', fare: '¥0', isStart: true },
                { name: shortSvgLabel(sw1, 5), time: '8分', fare: formatYen(f1) },
                { name: shortSvgLabel(sw2, 5), time: '18分', fare: formatYen(f2) },
                { name: shortSvgLabel(sw3, 5), time: '30分', fare: formatYen(f3), highlight: true },
              ],
              caption: `${sw0}駅からの切符の値段`,
            },
            questionJp: `路線図を見てください。${sw0}から${sw3}までの切符はいくらですか。`,
            questionId: `Lihat peta rute. Berapa harga tiket dari ${sm0.toLowerCase()} ke ${sm3.toLowerCase()}?`,
            options: shuffled.options,
            optionsId: shuffled.optionsId,
            answerIdx: shuffled.answerIdx,
            fullJp: `${sw0}から${sw3}までの切符は${f3}円です。`,
            artiId: `Tiket dari ${sm0.toLowerCase()} ke ${sm3.toLowerCase()} adalah ${formatYenId(f3)}.`,
            exp: `Pada stasiun tujuan ${sw3} tercantum tarif ${formatYen(f3)} (${f3}円).`,
            level,
          });
        }
        break;
      }

      case 13: {
        // 14. People Chart: Denah Kursi / Perbandingan
        if (stageNum % 2 === 0) {
          const extraNames = [
            { jp: '田中さん', id: 'Tanaka', icon: '👨' },
            { jp: '山田さん', id: 'Yamada', icon: '👩' },
            { jp: '佐藤さん', id: 'Sato', icon: '🧑' },
            { jp: '鈴木さん', id: 'Suzuki', icon: '👧' },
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
                { id: 's5', name: meta.partnerJp, sublabel: '後ろ・真ん中', icon: '🧑‍🎓' },
                { id: 's6', name: extraNames[3].jp, sublabel: '後ろ・右', icon: extraNames[3].icon },
              ],
              caption: `上が前です。${w0}のクラスの席順`,
            },
            questionJp: `座席表を見てください。${meta.actorJp}のすぐ後ろに座っているのはだれですか。`,
            questionId: `Lihat denah tempat duduk. Siapa yang duduk tepat di belakang ${meta.actorId}?`,
            options: shuffled.options,
            optionsId: shuffled.optionsId,
            answerIdx: shuffled.answerIdx,
            fullJp: `${meta.actorJp}の後ろに${meta.partnerJp}が座っています。`,
            artiId: `Di belakang ${meta.actorId} duduk ${meta.partnerId}.`,
            exp: `${meta.actorJp} duduk di 前・真ん中, sehingga yang duduk tepat di belakangnya (後ろ・真ん中) adalah ${meta.partnerJp}.`,
            level,
          });
        } else {
          const members = [
            { jp: meta.actorJp, id: meta.actorId, icon: '🌟', val: 95, h: 4 },
            { jp: meta.partnerJp, id: meta.partnerId, icon: '🧑', val: 85, h: 3 },
            { jp: '田中さん', id: 'Tanaka', icon: '👩', val: 75, h: 2 },
            { jp: '山田さん', id: 'Yamada', icon: '👦', val: 65, h: 1 },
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
              caption: `4人の${w0}テストの結果`,
            },
            questionJp: askTop
              ? `グラフを見てください。テストが一番よかったのはだれですか。`
              : `グラフを見てください。点数が一番低いのはだれですか。`,
            questionId: askTop
              ? `Lihat grafik. Siapa yang nilainya paling tinggi?`
              : `Lihat grafik. Siapa yang nilainya paling rendah?`,
            options: shuffled.options,
            optionsId: shuffled.optionsId,
            answerIdx: shuffled.answerIdx,
            fullJp: askTop
              ? `一番よかったのは${target.jp}です。`
              : `一番低いのは${target.jp}です。`,
            artiId: askTop
              ? `Yang paling tinggi adalah ${target.id}.`
              : `Yang paling rendah adalah ${target.id}.`,
            exp: `Pada grafik, ${target.jp} mendapat ${target.val}点 (${askTop ? 'tertinggi' : 'terendah'}).`,
            level,
          });
        }
        break;
      }

      default: {
        // 15. Visual Spesial Tematik Unit (Body Diagram utk Unit 7, Weather Map / Nature Scene utk Unit 8, dll)
        if (theme.id === 'n5-unit-7') {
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
                title: `顔のパーツ（${stageTitle}）`,
                mode: 'face',
                pointers: faceParts.map((p, i) => ({
                  targetX: p.tx,
                  targetY: p.ty,
                  labelX: p.lx,
                  labelY: p.ly,
                  label: p.label,
                  highlight: i === tIdx,
                })),
                caption: '赤い番号のところを答えてください。',
              },
              questionJp: `図を見てください。${target.label}はどこですか。`,
              questionId: `Lihat gambar wajah. Bagian mana yang ditunjuk ${target.label}?`,
              options: shuffled.options,
              optionsId: shuffled.optionsId,
              answerIdx: shuffled.answerIdx,
              fullJp: `${target.label}は${target.jp}です。`,
              artiId: `${target.label} adalah ${target.id.toLowerCase()}.`,
              exp: `Panah ${target.label} menunjuk ke ${target.jp} (${target.id}).`,
              level,
            });
          } else {
            const bodyParts = [
              { label: '①', jp: '頭', id: 'Kepala', tx: 200, ty: 42, lx: 80, ly: 46 },
              { label: '②', jp: '手', id: 'Tangan', tx: 124, ty: 147, lx: 65, ly: 147 },
              { label: '③', jp: 'お腹', id: 'Perut', tx: 200, ty: 132, lx: 325, ly: 125 },
              { label: '④', jp: '足', id: 'Kaki', tx: 216, ty: 200, lx: 325, ly: 200 },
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
                title: `病院の体の図（${stageTitle}）`,
                mode: 'full',
                pointers: bodyParts.map((p, i) => ({
                  targetX: p.tx,
                  targetY: p.ty,
                  labelX: p.lx,
                  labelY: p.ly,
                  label: p.label,
                  highlight: i === tIdx,
                })),
                caption: '赤い番号のところを確認してください。',
              },
              questionJp: `「今朝から${target.label}が痛いです。」どこが痛いですか。`,
              questionId: `"Sejak pagi ini ${target.label} sakit." Bagian mana yang sakit?`,
              options: shuffled.options,
              optionsId: shuffled.optionsId,
              answerIdx: shuffled.answerIdx,
              fullJp: `今朝から${target.jp}が痛いです。`,
              artiId: `Sejak pagi ini ${target.id.toLowerCase()} sakit.`,
              exp: `Pada diagram tubuh, ${target.label} menunjuk ke ${target.jp} (${target.id}).`,
              level,
            });
          }
        } else if (theme.id === 'n5-unit-8' || stageNum % 3 === 1) {
          const askWarmest = stageNum % 2 === 1;
          const cities = [
            { x: 90, y: 80, name: shortSvgLabel(sw0, 5), full: sw0, id: sm0, weather: 'rain' as const, temp: 18, wJp: '雨', wId: 'Hujan' },
            { x: 205, y: 112, name: shortSvgLabel(sw1, 5), full: sw1, id: sm1, weather: 'sunny' as const, temp: 26, wJp: '晴れ', wId: 'Cerah' },
            { x: 308, y: 88, name: shortSvgLabel(sw2, 5), full: sw2, id: sm2, weather: 'cloudy' as const, temp: 20, wJp: '曇り', wId: 'Mendung' },
            { x: 210, y: 192, name: shortSvgLabel(sw3, 5), full: sw3, id: sm3, weather: 'snow' as const, temp: 2, wJp: '雪', wId: 'Salju' },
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
              title: `明日の天気（${stageTitle}）`,
              cities: cities.map((c) => ({
                x: c.x,
                y: c.y,
                name: c.name,
                weather: c.weather,
                temp: `${c.temp}℃`,
                highlight: c === target,
              })),
              caption: '天気マークと気温を見てください。',
            },
            questionJp: askWarmest
              ? `天気図を見てください。明日いちばん暖かくて晴れなのはどこですか。`
              : `天気図を見てください。明日いちばん寒くて雪が降るのはどこですか。`,
            questionId: askWarmest
              ? `Lihat peta cuaca. Di mana yang paling hangat dan cerah besok?`
              : `Lihat peta cuaca. Di mana yang paling dingin dan turun salju besok?`,
            options: shuffled.options,
            optionsId: shuffled.optionsId,
            answerIdx: shuffled.answerIdx,
            fullJp: `${target.full}が${target.wJp}で${target.temp}度です。`,
            artiId: `${target.id} ${target.wId.toLowerCase()} dengan suhu ${target.temp}°C.`,
            exp: `Pada peta cuaca, ${target.full} bertanda ${target.wJp} (${target.temp}℃).`,
            level,
          });
        } else if (stageNum % 3 === 2) {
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
            visualTag: 'Pemandangan (絵の質問)',
            visual: {
              kind: 'nature-scene',
              title: `${meta.locationJp}の絵（${stageTitle}）`,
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
              caption: '赤い丸の中を見てください。',
            },
            questionJp: `絵を見てください。赤い丸の中にあるものは何ですか。`,
            questionId: `Lihat gambar. Apa yang ada di dalam lingkaran merah?`,
            options: shuffled.options,
            optionsId: shuffled.optionsId,
            answerIdx: shuffled.answerIdx,
            fullJp: `赤い丸の中にあるのは${sw1}です。`,
            artiId: `Yang ada di dalam lingkaran merah adalah ${sm1.toLowerCase()}.`,
            exp: `Di tengah gambar, elemen yang dilingkari merah adalah ${sw1} (${sm1}).`,
            level,
          });
        } else {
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
            visualTag: 'Jam Buka (営業時間)',
            visual: {
              kind: 'notice-board',
              badge: `開いている時間`,
              title: `${meta.locationJp}（${w0}）`,
              rows: [
                { label: '月〜金', value: '午前 9:00 〜 午後 6:00' },
                { label: '土・日', value: '午前 10:00 〜 午後 5:00' },
                {
                  label: '休み',
                  value: WEEKDAYS_JP[closedIdx],
                  highlight: true,
                },
                { label: '担当', value: meta.actorJp },
              ],
              note: `※${w1}について質問があれば受付までどうぞ。`,
            },
            questionJp: `お知らせを見てください。${meta.locationJp}の休みは何曜日ですか。`,
            questionId: `Lihat papan info. Hari libur ${meta.locationId} adalah hari apa?`,
            options: shuffled.options,
            optionsId: shuffled.optionsId,
            answerIdx: shuffled.answerIdx,
            fullJp: `${meta.locationJp}の休みは${WEEKDAYS_JP[closedIdx]}です。`,
            artiId: `Hari libur ${meta.locationId} adalah ${WEEKDAYS_ID[closedIdx]}.`,
            exp: `Pada baris 休み (libur) tertulis ${WEEKDAYS_JP[closedIdx]} (${WEEKDAYS_ID[closedIdx]}).`,
            level,
          });
        }
        break;
      }
    }
  }

  return out;
}
