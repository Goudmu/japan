import type { QuizListeningVisualRaw } from './types';

/**
 * Unit 1: Salam Kenal & Kehidupan Sosial (10 stages, 1 listening_visual per stage)
 */
export const N5_LV_UNIT_1: QuizListeningVisualRaw[] = [
  // Stage 1: Perkenalan Diri & Sapaan (choose_image)
  {
    mode: 'choose_image',
    title: 'Perkenalan di Sekolah',
    situation: 'Dengarkan perkenalan diri, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: 'はじめまして。私はさくらです。めがねをかけています。',
        id: 'Salam kenal. Saya Sakura. Saya memakai kacamata.',
      },
    ],
    questionJp: 'どの人ですか。',
    questionId: 'Orang yang mana?',
    optionScenes: [
      { kind: 'person', people: [{ avatar: '👩', shirtColor: '#fbcfe8', accessories: ['👓'] }] },
      { kind: 'person', people: [{ avatar: '👩', shirtColor: '#bfdbfe', accessories: ['👒'] }] },
      { kind: 'person', people: [{ avatar: '👨', shirtColor: '#bbf7d0', accessories: ['👓'] }] },
      { kind: 'person', people: [{ avatar: '👩', shirtColor: '#fde68a', accessories: ['☂️'] }] },
    ],
    options: ['めがねの女の人', 'ぼうしの女の人', 'めがねの男の人', 'かさの女の人'],
    optionsId: ['Perempuan berkacamata', 'Perempuan bertopi', 'Laki-laki berkacamata', 'Perempuan berpayung'],
    answerIdx: 0,
    exp: 'Sakura adalah perempuan yang memakai kacamata (めがねをかけています).',
    level: 'easy',
  },
  // Stage 2: Orang Tua & Keluarga Inti (explain_image)
  {
    mode: 'explain_image',
    title: 'Foto Keluarga',
    situation: 'Perhatikan gambar tanpa keterangan berikut dan dengarkan penjelasannya.',
    lines: [
      {
        speaker: 'A',
        jp: 'これは私の家族です。赤いシャツの人が母です。',
        id: 'Ini keluarga saya. Orang yang memakai kemeja merah adalah ibu.',
      },
      {
        speaker: 'B',
        jp: 'ああ、きれいな人ですね。',
        id: 'Oh, orang yang cantik ya.',
      },
    ],
    questionJp: 'お母さんはどの人ですか。',
    questionId: 'Ibu adalah orang yang mana?',
    scene: {
      kind: 'person',
      people: [
        { avatar: '👨', shirtColor: '#3b82f6', pin: '①' },
        { avatar: '👩', shirtColor: '#ef4444', pin: '②' },
        { avatar: '👦', shirtColor: '#22c55e', pin: '③' },
        { avatar: '👧', shirtColor: '#eab308', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Orang ①', 'Orang ②', 'Orang ③', 'Orang ④'],
    answerIdx: 1,
    exp: 'Audio menjelaskan: 赤いシャツの人が母です (orang berkemeja merah adalah ibu) → yaitu nomor ②.',
    level: 'easy',
  },
  // Stage 3: Kakak, Adik & Saudara (verify_image)
  {
    mode: 'verify_image',
    title: 'Cek Gambar Saudara',
    situation: 'Lihat gambar dan dengarkan kalimatnya. Apakah sesuai dengan gambar?',
    lines: [
      {
        speaker: 'A',
        jp: '兄は弟より背が高いです。',
        id: 'Kakak laki-laki lebih tinggi daripada adik laki-laki.',
      },
    ],
    questionJp: '絵と合っていますか。',
    questionId: 'Apakah sesuai dengan gambar?',
    scene: {
      kind: 'person',
      people: [
        { avatar: '👨', shirtColor: '#6366f1', height: 'tall' },
        { avatar: '👦', shirtColor: '#38bdf8', height: 'short' },
      ],
    },
    options: ['⭕ 正しい', '❌ ちがう'],
    optionsId: ['Sesuai dengan gambar', 'Tidak sesuai dengan gambar'],
    answerIdx: 0,
    exp: 'Pada gambar, laki-laki dewasa (兄) tampak lebih tinggi (背が高い) daripada anak laki-laki (弟) → Sesuai (⭕).',
    level: 'easy',
  },
  // Stage 4: Teman, Pacar & Kenalan (action_result)
  {
    mode: 'action_result',
    title: 'Teman yang Datang',
    situation: 'Dengarkan percakapan tentang teman yang datang, lalu pilih gambar hasilnya.',
    lines: [
      {
        speaker: 'A',
        jp: '今、男の友達が二人います。もうすぐ女の友達が一人来ます。',
        id: 'Sekarang ada dua teman laki-laki. Sebentar lagi satu teman perempuan akan datang.',
      },
    ],
    questionJp: 'どの絵になりますか。',
    questionId: 'Akan menjadi gambar yang mana?',
    optionScenes: [
      {
        kind: 'person',
        people: [
          { avatar: '👨', shirtColor: '#93c5fd' },
          { avatar: '👨', shirtColor: '#a5b4fc' },
          { avatar: '👩', shirtColor: '#fbcfe8' },
        ],
      },
      {
        kind: 'person',
        people: [
          { avatar: '👩', shirtColor: '#fbcfe8' },
          { avatar: '👩', shirtColor: '#fde68a' },
          { avatar: '👨', shirtColor: '#93c5fd' },
        ],
      },
      {
        kind: 'person',
        people: [
          { avatar: '👨', shirtColor: '#93c5fd' },
          { avatar: '👩', shirtColor: '#fbcfe8' },
        ],
      },
      {
        kind: 'person',
        people: [
          { avatar: '👨', shirtColor: '#93c5fd' },
          { avatar: '👨', shirtColor: '#a5b4fc' },
          { avatar: '👨', shirtColor: '#bbf7d0' },
        ],
      },
    ],
    options: ['男2人・女1人', '女2人・男1人', '男1人・女1人', '男3人'],
    optionsId: ['2 laki-laki & 1 perempuan', '2 perempuan & 1 laki-laki', '1 laki-laki & 1 perempuan', '3 laki-laki'],
    answerIdx: 0,
    exp: 'Awalnya 2 teman laki-laki (二人), lalu datang 1 teman perempuan (一人) → total 2 laki-laki dan 1 perempuan.',
    level: 'medium',
  },
  // Stage 5: Guru, Pelajar & Profesi (choose_image)
  {
    mode: 'choose_image',
    title: 'Profesi Orang Tua',
    situation: 'Dengarkan percakapan tentang pekerjaan, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: 'お父さんの仕事は何ですか。',
        id: 'Apa pekerjaan ayahmu?',
      },
      {
        speaker: 'B',
        jp: '病院で働いています。医者です。',
        id: 'Bekerja di rumah sakit. Beliau dokter.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'person', people: [{ avatar: '👨‍🏫', shirtColor: '#e0e7ff', accessories: ['📖'] }] },
      { kind: 'person', people: [{ avatar: '👨‍⚕️', shirtColor: '#d1fae5', accessories: ['🏥'] }] },
      { kind: 'person', people: [{ avatar: '👮‍♂️', shirtColor: '#dbeafe', accessories: ['🚓'] }] },
      { kind: 'person', people: [{ avatar: '👨‍🍳', shirtColor: '#fef3c7', accessories: ['🍳'] }] },
    ],
    options: ['先生', '医者', '警察官', '料理人'],
    optionsId: ['Guru', 'Dokter', 'Polisi', 'Koki'],
    answerIdx: 1,
    exp: 'Ayahnya bekerja di rumah sakit sebagai dokter (医者です).',
    level: 'easy',
  },
  // Stage 6: Nama, Alamat & Kontak (explain_image)
  {
    mode: 'explain_image',
    title: 'Barang di Meja',
    situation: 'Lihat gambar tanpa teks, lalu dengarkan benda mana yang dicari.',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、電話番号を書いた紙はどれですか。',
        id: 'Permisi, kertas yang bertuliskan nomor telepon yang mana ya?',
      },
      {
        speaker: 'B',
        jp: 'あ、携帯電話の右にある紙です。',
        id: 'Oh, kertas yang ada di sebelah kanan ponsel.',
      },
    ],
    questionJp: 'どれですか。',
    questionId: 'Yang mana?',
    scene: {
      kind: 'spatial',
      backdrop: 'desk',
      surface: 'desk',
      objects: [
        { x: 96, y: 84, icon: '📄', pin: '①' },
        { x: 160, y: 84, icon: '📱', size: 'lg' },
        { x: 224, y: 84, icon: '📄', pin: '②' },
        { x: 118, y: 152, icon: '📄', pin: '③' },
        { x: 204, y: 152, icon: '📄', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Kertas ①', 'Kertas ②', 'Kertas ③', 'Kertas ④'],
    answerIdx: 1,
    exp: 'Audio menyebut 携帯電話の右にある紙 (kertas di sebelah kanan ponsel) → yaitu nomor ②.',
    level: 'medium',
  },
  // Stage 7: Bertemu & Berbincang (verify_image)
  {
    mode: 'verify_image',
    title: 'Di Depan Stasiun',
    situation: 'Lihat gambar dan dengarkan pernyataan berikut. Benar atau salah?',
    lines: [
      {
        speaker: 'A',
        jp: '駅の前で友達と二人で話しています。',
        id: 'Saya sedang mengobrol berdua dengan teman di depan stasiun.',
      },
    ],
    questionJp: '絵と合っていますか。',
    questionId: 'Apakah sesuai dengan gambar?',
    scene: {
      kind: 'spatial',
      backdrop: 'park',
      surface: 'none',
      objects: [
        { x: 160, y: 74, icon: '🏫', size: 'xl' },
        { x: 136, y: 150, icon: '🧑', size: 'lg' },
        { x: 184, y: 150, icon: '👩', size: 'lg' },
      ],
    },
    options: ['⭕ 正しい', '❌ ちがう'],
    optionsId: ['Sesuai dengan gambar', 'Tidak sesuai dengan gambar'],
    answerIdx: 1,
    exp: 'Audio mengatakan di depan stasiun (駅の前), tetapi gambar menunjukkan gedung sekolah (🏫), bukan stasiun → Tidak sesuai (❌).',
    level: 'medium',
  },
  // Stage 8: Memberi & Menerima (action_result)
  {
    mode: 'action_result',
    title: 'Hadiah untuk Teman',
    situation: 'Dengarkan apa yang diberikan kepada teman, lalu pilih gambar hasilnya.',
    lines: [
      {
        speaker: 'A',
        jp: '誕生日に友達に花と本をあげました。',
        id: 'Saat ulang tahun saya memberi bunga dan buku kepada teman.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '💐' }, { icon: '📘' }] },
      { kind: 'items', items: [{ icon: '🎂' }, { icon: '📘' }] },
      { kind: 'items', items: [{ icon: '💐' }, { icon: '⌚' }] },
      { kind: 'items', items: [{ icon: '🎁' }, { icon: '☕' }] },
    ],
    options: ['花と本', 'ケーキと本', '花と時計', 'プレゼントとコーヒー'],
    optionsId: ['Bunga dan buku', 'Kue dan buku', 'Bunga dan jam', 'Kado dan kopi'],
    answerIdx: 0,
    exp: 'Audio mengatakan 花と本をあげました (memberi bunga 💐 dan buku 📘).',
    level: 'medium',
  },
  // Stage 9: Sifat Ramah & Kesukaan (choose_image)
  {
    mode: 'choose_image',
    title: 'Kesukaan Teman',
    situation: 'Dengarkan apa yang disukai pembicara, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: '犬が好きですか。',
        id: 'Apakah kamu suka anjing?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、犬はあまり好きじゃありません。猫が大好きです。',
        id: 'Tidak, saya kurang suka anjing. Saya sangat suka kucing.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '🐶', scale: 'lg' }, { icon: '❤️', scale: 'md' }] },
      { kind: 'items', items: [{ icon: '🐱', scale: 'lg' }, { icon: '❤️', scale: 'md' }] },
      { kind: 'items', items: [{ icon: '🐦', scale: 'lg' }, { icon: '❤️', scale: 'md' }] },
      { kind: 'items', items: [{ icon: '🐟', scale: 'lg' }, { icon: '❤️', scale: 'md' }] },
    ],
    options: ['犬が好き', '猫が大好き', '鳥が好き', '魚が好き'],
    optionsId: ['Suka anjing', 'Sangat suka kucing', 'Suka burung', 'Suka ikan'],
    answerIdx: 1,
    exp: 'Pembicara B berkata 猫が大好きです (sangat suka kucing 🐱).',
    level: 'easy',
  },
  // Stage 10: Tantangan Akhir Unit 1 (explain_image)
  {
    mode: 'explain_image',
    title: 'Mencari Tanaka-san',
    situation: 'Perhatikan 4 orang tanpa nama ini, lalu dengarkan ciri-ciri Tanaka-san.',
    lines: [
      {
        speaker: 'A',
        jp: '田中さんはどの人ですか。',
        id: 'Tanaka-san orang yang mana?',
      },
      {
        speaker: 'B',
        jp: 'あの背が高くて、黒い帽子をかぶっている男の人です。',
        id: 'Laki-laki yang tinggi dan memakai topi hitam itu.',
      },
    ],
    questionJp: 'どの人ですか。',
    questionId: 'Orang yang mana?',
    scene: {
      kind: 'person',
      people: [
        { avatar: '👨', shirtColor: '#e2e8f0', accessories: ['🎩'], height: 'short', pin: '①' },
        { avatar: '👩', shirtColor: '#fbcfe8', accessories: ['🎩'], height: 'tall', pin: '②' },
        { avatar: '👨', shirtColor: '#94a3b8', accessories: ['🎩'], height: 'tall', pin: '③' },
        { avatar: '👨', shirtColor: '#bfdbfe', accessories: ['👓'], height: 'tall', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Orang ①', 'Orang ②', 'Orang ③', 'Orang ④'],
    answerIdx: 2,
    exp: 'Tanaka-san adalah laki-laki (男の人), tinggi (背が高くて), dan memakai topi hitam (黒い帽子) → nomor ③.',
    level: 'hard',
  },
];
