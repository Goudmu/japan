import type { QuizListeningVisualRaw } from './types';

/**
 * Unit 2: Rutinitas Harian & Kalender (10 stages, 1 listening_visual per stage)
 */
export const N5_LV_UNIT_2: QuizListeningVisualRaw[] = [
  // Stage 1: Pagi, Siang, Sore & Malam (choose_image)
  {
    mode: 'choose_image',
    title: 'Jam Bangun Pagi',
    situation: 'Dengarkan waktu bangun pembicara, lalu pilih gambar jam yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: '毎朝、六時半に起きます。',
        id: 'Setiap pagi saya bangun pukul 6:30.',
      },
    ],
    questionJp: '何時ですか。',
    questionId: 'Pukul berapa?',
    optionScenes: [
      { kind: 'clock', hour: 6, minute: 0, sky: 'morning' },
      { kind: 'clock', hour: 6, minute: 30, sky: 'morning' },
      { kind: 'clock', hour: 7, minute: 30, sky: 'morning' },
      { kind: 'clock', hour: 6, minute: 30, sky: 'night' },
    ],
    options: ['朝6:00', '朝6:30', '朝7:30', '夜6:30'],
    optionsId: ['Pagi 6:00', 'Pagi 6:30', 'Pagi 7:30', 'Malam 6:30'],
    answerIdx: 1,
    exp: '毎朝六時半 (setiap pagi pukul 6:30) → jam 6:30 dengan ikon matahari pagi (🌅).',
    level: 'easy',
  },
  // Stage 2: Hari Ini, Kemarin & Besok (explain_image)
  {
    mode: 'explain_image',
    title: 'Tanggal di Kalender',
    situation: 'Lihat kalender polos berikut dan dengarkan hari apa ujian diadakan.',
    lines: [
      {
        speaker: 'A',
        jp: '今日は十日です。テストはあさってです。',
        id: 'Hari ini tanggal 10. Ujiannya lusa.',
      },
    ],
    questionJp: 'テストはいつですか。',
    questionId: 'Kapan ujiannya?',
    scene: {
      kind: 'calendar',
      monthNum: 5,
      startWeekday: 2,
      daysInMonth: 31,
      marks: [
        { day: 9, tone: 'amber', pin: '①' },
        { day: 10, tone: 'indigo', icon: '📍' },
        { day: 11, tone: 'emerald', pin: '②' },
        { day: 12, tone: 'sakura', pin: '③' },
        { day: 13, tone: 'amber', pin: '④' },
      ],
    },
    options: ['① (9日)', '② (11日)', '③ (12日)', '④ (13日)'],
    optionsId: ['Tanggal 9', 'Tanggal 11', 'Tanggal 12', 'Tanggal 13'],
    answerIdx: 2,
    exp: 'Hari ini (今日) tanggal 10, maka lusa (あさって) adalah 2 hari setelahnya yaitu tanggal 12 → ③.',
    level: 'easy',
  },
  // Stage 3: Rutinitas Setiap Hari (verify_image)
  {
    mode: 'verify_image',
    title: 'Cek Jam Tidur',
    situation: 'Lihat gambar jam dan dengarkan kalimatnya. Sesuai atau tidak?',
    lines: [
      {
        speaker: 'A',
        jp: '毎晩、十時に寝ます。',
        id: 'Setiap malam saya tidur pukul 10.',
      },
    ],
    questionJp: '絵と合っていますか。',
    questionId: 'Apakah sesuai dengan gambar?',
    scene: { kind: 'clock', hour: 11, minute: 0, sky: 'night' },
    options: ['⭕ 正しい', '❌ ちがう'],
    optionsId: ['Sesuai dengan gambar', 'Tidak sesuai dengan gambar'],
    answerIdx: 1,
    exp: 'Audio mengatakan pukul 10 malam (十時), tetapi jam pada gambar menunjukkan pukul 11:00 → Tidak sesuai (❌).',
    level: 'easy',
  },
  // Stage 4: Minggu Ini & Bulan Depan (action_result)
  {
    mode: 'action_result',
    title: 'Perubahan Jadwal Rapat',
    situation: 'Dengarkan perubahan waktu rapat, lalu pilih gambar jam hasil akhirnya.',
    lines: [
      {
        speaker: 'A',
        jp: '会議は二時からでしたが、一時間遅くなりました。',
        id: 'Rapatnya semula mulai pukul 2, tetapi mundur 1 jam.',
      },
    ],
    questionJp: '何時からですか。',
    questionId: 'Mulai pukul berapa?',
    optionScenes: [
      { kind: 'clock', hour: 1, minute: 0, sky: 'noon' },
      { kind: 'clock', hour: 2, minute: 0, sky: 'noon' },
      { kind: 'clock', hour: 3, minute: 0, sky: 'noon' },
      { kind: 'clock', hour: 4, minute: 0, sky: 'noon' },
    ],
    options: ['1:00', '2:00', '3:00', '4:00'],
    optionsId: ['Pukul 1:00', 'Pukul 2:00', 'Pukul 3:00', 'Pukul 4:00'],
    answerIdx: 2,
    exp: 'Semula pukul 2 (二時), lalu mundur 1 jam (一時間遅くなりました) → menjadi pukul 3:00.',
    level: 'medium',
  },
  // Stage 5: Tahun Ini & Ulang Tahun (choose_image)
  {
    mode: 'choose_image',
    title: 'Tanggal Ulang Tahun',
    situation: 'Dengarkan tanggal ulang tahun pembicara, lalu pilih kalender yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: '誕生日はいつですか。',
        id: 'Kapan ulang tahunmu?',
      },
      {
        speaker: 'B',
        jp: '八月十五日です。',
        id: 'Tanggal 15 Agustus.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'calendar', monthNum: 8, startWeekday: 1, daysInMonth: 31, marks: [{ day: 5, icon: '🎂', tone: 'sakura' }] },
      { kind: 'calendar', monthNum: 8, startWeekday: 1, daysInMonth: 31, marks: [{ day: 15, icon: '🎂', tone: 'sakura' }] },
      { kind: 'calendar', monthNum: 7, startWeekday: 1, daysInMonth: 31, marks: [{ day: 15, icon: '🎂', tone: 'sakura' }] },
      { kind: 'calendar', monthNum: 8, startWeekday: 1, daysInMonth: 31, marks: [{ day: 25, icon: '🎂', tone: 'sakura' }] },
    ],
    options: ['8月5日', '8月15日', '7月15日', '8月25日'],
    optionsId: ['5 Agustus', '15 Agustus', '15 Juli', '25 Agustus'],
    answerIdx: 1,
    exp: '八月十五日 adalah bulan 8 (Agustus) tanggal 15.',
    level: 'easy',
  },
  // Stage 6: Bangun, Bekerja & Tidur (explain_image)
  {
    mode: 'explain_image',
    title: 'Jam Kerja Kantor',
    situation: 'Perhatikan gambar jam mulai dan selesai kerja, lalu dengarkan pertanyaannya.',
    lines: [
      {
        speaker: 'A',
        jp: '毎日九時から五時まで働きます。',
        id: 'Setiap hari saya bekerja dari pukul 9 sampai pukul 5.',
      },
    ],
    questionJp: '何時間働きますか。',
    questionId: 'Bekerja berapa jam?',
    scene: {
      kind: 'clock',
      hour: 9,
      minute: 0,
      sky: 'morning',
      secondClock: { hour: 5, minute: 0 },
    },
    options: ['六時間', '七時間', '八時間', '九時間'],
    optionsId: ['6 jam', '7 jam', '8 jam', '9 jam'],
    answerIdx: 2,
    exp: 'Dari pukul 9 pagi sampai pukul 5 sore (9:00 → 17:00) adalah 8 jam (八時間).',
    level: 'medium',
  },
  // Stage 7: Bersih-Bersih & Mencuci (verify_image)
  {
    mode: 'verify_image',
    title: 'Cek Aktivitas Akhir Pekan',
    situation: 'Lihat gambar aktivitas di kamar dan dengarkan pernyataannya.',
    lines: [
      {
        speaker: 'A',
        jp: '日曜日に部屋を掃除して、洗濯もします。',
        id: 'Di hari Minggu saya membersihkan kamar dan mencuci pakaian juga.',
      },
    ],
    questionJp: '絵と合っていますか。',
    questionId: 'Apakah sesuai dengan gambar?',
    scene: {
      kind: 'items',
      items: [{ icon: '🧹', scale: 'lg' }, { icon: '🧺', scale: 'lg' }],
    },
    options: ['⭕ 正しい', '❌ ちがう'],
    optionsId: ['Sesuai dengan gambar', 'Tidak sesuai dengan gambar'],
    answerIdx: 0,
    exp: 'Gambar menampilkan sapu (掃除 / bersih-bersih) dan keranjang cucian (洗濯 / mencuci) → Sesuai (⭕).',
    level: 'easy',
  },
  // Stage 8: Sibuk, Senggang & Libur (action_result)
  {
    mode: 'action_result',
    title: 'Hari Libur Minggu Ini',
    situation: 'Dengarkan kapan hari libur toko, lalu pilih kalender yang benar.',
    lines: [
      {
        speaker: 'A',
        jp: 'この店は毎週水曜日が休みです。今週は十日が水曜日です。',
        id: 'Toko ini libur setiap hari Rabu. Minggu ini hari Rabu adalah tanggal 10.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'calendar', monthNum: 4, startWeekday: 1, daysInMonth: 30, marks: [{ day: 10, icon: '🔒', tone: 'sakura' }] },
      { kind: 'calendar', monthNum: 4, startWeekday: 1, daysInMonth: 30, marks: [{ day: 11, icon: '🔒', tone: 'sakura' }] },
      { kind: 'calendar', monthNum: 4, startWeekday: 1, daysInMonth: 30, marks: [{ day: 9, icon: '🔒', tone: 'sakura' }] },
      { kind: 'calendar', monthNum: 4, startWeekday: 1, daysInMonth: 30, marks: [{ day: 14, icon: '🔒', tone: 'sakura' }] },
    ],
    options: ['10日が休み', '11日が休み', '9日が休み', '14日が休み'],
    optionsId: ['Libur tanggal 10', 'Libur tanggal 11', 'Libur tanggal 9', 'Libur tanggal 14'],
    answerIdx: 0,
    exp: 'Toko libur hari Rabu, dan Rabu minggu ini adalah tanggal 10 (十日).',
    level: 'medium',
  },
  // Stage 9: Jam, Ponsel & Jadwal (choose_image)
  {
    mode: 'choose_image',
    title: 'Benda di Sebelah Tempat Tidur',
    situation: 'Dengarkan posisi benda di kamar tidur, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: 'ベッドの横に時計と携帯電話があります。',
        id: 'Di samping tempat tidur ada jam dan ponsel.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      {
        kind: 'spatial',
        backdrop: 'room',
        surface: 'bed',
        objects: [
          { x: 274, y: 122, icon: '⏰' },
          { x: 274, y: 158, icon: '📱' },
        ],
      },
      {
        kind: 'spatial',
        backdrop: 'room',
        surface: 'bed',
        objects: [
          { x: 274, y: 122, icon: '📚' },
          { x: 274, y: 158, icon: '☕' },
        ],
      },
      {
        kind: 'spatial',
        backdrop: 'room',
        surface: 'bed',
        objects: [
          { x: 160, y: 92, icon: '⏰' },
          { x: 196, y: 92, icon: '👓' },
        ],
      },
      {
        kind: 'spatial',
        backdrop: 'room',
        surface: 'bed',
        objects: [
          { x: 274, y: 122, icon: '📺' },
          { x: 274, y: 158, icon: '🎧' },
        ],
      },
    ],
    options: ['時計と携帯', '本とコーヒー', '時計とめがね', 'テレビとイヤホン'],
    optionsId: ['Jam dan ponsel di samping kasur', 'Buku dan kopi', 'Jam dan kacamata di atas kasur', 'TV dan earphone'],
    answerIdx: 0,
    exp: 'Di samping tempat tidur (ベッドの横) ada jam (⏰) dan ponsel (📱).',
    level: 'medium',
  },
  // Stage 10: Tantangan Akhir Unit 2 (explain_image)
  {
    mode: 'explain_image',
    title: 'Jadwal Film Sore',
    situation: 'Perhatikan jam mulai dan selesai film, lalu dengarkan penjelasannya.',
    lines: [
      {
        speaker: 'A',
        jp: '映画は四時十五分に始まります。二時間あります。',
        id: 'Filmnya mulai pukul 4:15. Durasinya dua jam.',
      },
    ],
    questionJp: '映画は何時に終わりますか。',
    questionId: 'Filmnya selesai pukul berapa?',
    scene: { kind: 'clock', hour: 4, minute: 15, sky: 'evening' },
    options: ['五時十五分', '六時十五分', '六時半', '七時十五分'],
    optionsId: ['Pukul 5:15', 'Pukul 6:15', 'Pukul 6:30', 'Pukul 7:15'],
    answerIdx: 1,
    exp: 'Mulai pukul 4:15 (四時十五分) + 2 jam (二時間) = selesai pukul 6:15 (六時十五分).',
    level: 'hard',
  },
];
