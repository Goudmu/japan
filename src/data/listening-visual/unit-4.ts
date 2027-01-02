import type { QuizListeningVisualRaw } from './types';

/**
 * Unit 4: Meja Makan & Jajanan Harian (10 stages, 1 listening_visual per stage)
 */
export const N5_LV_UNIT_4: QuizListeningVisualRaw[] = [
  // Stage 1: Sarapan & Makan Siang (choose_image)
  {
    mode: 'choose_image',
    title: 'Menu Sarapan',
    situation: 'Dengarkan apa yang dimakan saat sarapan, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: '今朝、パンと卵を食べました。牛乳も飲みました。',
        id: 'Pagi ini saya makan roti dan telur. Saya juga minum susu.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '🍞' }, { icon: '🥚' }, { icon: '🥛' }] },
      { kind: 'items', items: [{ icon: '🍚' }, { icon: '🐟' }, { icon: '🍵' }] },
      { kind: 'items', items: [{ icon: '🍞' }, { icon: '🍎' }, { icon: '☕' }] },
      { kind: 'items', items: [{ icon: '🍜' }, { icon: '🥚' }, { icon: '🥤' }] },
    ],
    options: ['パン・卵・牛乳', 'ご飯・魚・お茶', 'パン・りんご・コーヒー', 'ラーメン・卵・ジュース'],
    optionsId: ['Roti, telur & susu', 'Nasi, ikan & teh', 'Roti, apel & kopi', 'Ramen, telur & jus'],
    answerIdx: 0,
    exp: 'Audio menyebut パン (roti 🍞), 卵 (telur 🥚), dan 牛乳 (susu 🥛).',
    level: 'easy',
  },
  // Stage 2: Daging, Ikan & Telur (explain_image)
  {
    mode: 'explain_image',
    title: 'Pilihan Lauk Makan Malam',
    situation: 'Perhatikan 4 bahan makanan berikut dan dengarkan mana yang akan dimasak.',
    lines: [
      {
        speaker: 'A',
        jp: '今晩は肉にしますか、魚にしますか。',
        id: 'Malam ini mau daging atau ikan?',
      },
      {
        speaker: 'B',
        jp: 'きのう肉を食べましたから、今日は魚にしましょう。',
        id: 'Karena kemarin sudah makan daging, hari ini ayo makan ikan saja.',
      },
    ],
    questionJp: '今晩は何を食べますか。',
    questionId: 'Malam ini makan apa?',
    scene: {
      kind: 'items',
      items: [
        { icon: '🥩', pin: '①' },
        { icon: '🐟', pin: '②' },
        { icon: '🥚', pin: '③' },
        { icon: '🥗', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Daging ①', 'Ikan ②', 'Telur ③', 'Sayur ④'],
    answerIdx: 1,
    exp: 'Pembicara B berkata 今日は魚にしましょう (hari ini ayo makan ikan 🐟) → nomor ②.',
    level: 'easy',
  },
  // Stage 3: Sayur, Buah & Camilan (verify_image)
  {
    mode: 'verify_image',
    title: 'Cek Jumlah Buah',
    situation: 'Lihat gambar buah di nampan dan dengarkan jumlahnya. Benar atau salah?',
    lines: [
      {
        speaker: 'A',
        jp: 'りんごを三つとみかんを二つ買いました。',
        id: 'Saya membeli tiga apel dan dua jeruk.',
      },
    ],
    questionJp: '絵と合っていますか。',
    questionId: 'Apakah sesuai dengan gambar?',
    scene: {
      kind: 'items',
      items: [
        { icon: '🍎', count: 2 },
        { icon: '🍊', count: 3 },
      ],
    },
    options: ['⭕ 正しい', '❌ ちがう'],
    optionsId: ['Sesuai dengan gambar', 'Tidak sesuai dengan gambar'],
    answerIdx: 1,
    exp: 'Audio mengatakan 3 apel dan 2 jeruk, sedangkan gambar menampilkan 2 apel dan 3 jeruk (terbalik) → Tidak sesuai (❌).',
    level: 'easy',
  },
  // Stage 4: Air, Teh & Minuman (action_result)
  {
    mode: 'action_result',
    title: 'Pesanan Minuman Berubah',
    situation: 'Dengarkan perubahan pesanan di kafe, lalu pilih gambar pesanan akhirnya.',
    lines: [
      {
        speaker: 'A',
        jp: 'コーヒーを二つください。あ、すみません、一つはお茶にしてください。',
        id: 'Tolong dua kopi. Eh maaf, yang satu tolong ganti jadi teh.',
      },
    ],
    questionJp: 'どの絵になりますか。',
    questionId: 'Pesanan akhirnya yang mana?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '☕', count: 2 }] },
      { kind: 'items', items: [{ icon: '☕' }, { icon: '🍵' }] },
      { kind: 'items', items: [{ icon: '🍵', count: 2 }] },
      { kind: 'items', items: [{ icon: '☕' }, { icon: '🧃' }] },
    ],
    options: ['コーヒー2つ', 'コーヒー1つ・お茶1つ', 'お茶2つ', 'コーヒー1つ・ジュース1つ'],
    optionsId: ['2 kopi', '1 kopi & 1 teh', '2 teh', '1 kopi & 1 jus'],
    answerIdx: 1,
    exp: 'Semula 2 kopi, lalu satu diganti teh (一つはお茶にしてください) → 1 kopi (☕) dan 1 teh (🍵).',
    level: 'medium',
  },
  // Stage 5: Alat Makan di Meja (choose_image)
  {
    mode: 'choose_image',
    title: 'Susunan Alat Makan',
    situation: 'Dengarkan posisi alat makan di meja, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: 'お皿の左にフォーク、右にナイフを置いてください。',
        id: 'Tolong taruh garpu di sebelah kiri piring, dan pisau di sebelah kanan.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      {
        kind: 'spatial',
        backdrop: 'table',
        surface: 'tray',
        objects: [
          { x: 92, y: 102, icon: '🍴' },
          { x: 160, y: 102, icon: '🍽️', size: 'lg' },
          { x: 228, y: 102, icon: '🔪' },
        ],
      },
      {
        kind: 'spatial',
        backdrop: 'table',
        surface: 'tray',
        objects: [
          { x: 92, y: 102, icon: '🔪' },
          { x: 160, y: 102, icon: '🍽️', size: 'lg' },
          { x: 228, y: 102, icon: '🍴' },
        ],
      },
      {
        kind: 'spatial',
        backdrop: 'table',
        surface: 'tray',
        objects: [
          { x: 92, y: 102, icon: '🥢' },
          { x: 160, y: 102, icon: '🍽️', size: 'lg' },
          { x: 228, y: 102, icon: '🥄' },
        ],
      },
      {
        kind: 'spatial',
        backdrop: 'table',
        surface: 'tray',
        objects: [
          { x: 160, y: 74, icon: '🍴' },
          { x: 160, y: 124, icon: '🍽️', size: 'lg' },
        ],
      },
    ],
    options: ['左フォーク・右ナイフ', '左ナイフ・右フォーク', '左はし・右スプーン', '上フォーク'],
    optionsId: ['Kiri garpu, kanan pisau', 'Kiri pisau, kanan garpu', 'Kiri sumpit, kanan sendok', 'Atas garpu'],
    answerIdx: 0,
    exp: 'Di sebelah kiri piring ada garpu (左にフォーク), dan di sebelah kanan ada pisau (右にナイフ).',
    level: 'medium',
  },
  // Stage 6: Memasak di Dapur (explain_image)
  {
    mode: 'explain_image',
    title: 'Mencari Barang di Dapur',
    situation: 'Perhatikan gambar dapur polos berikut, lalu dengarkan di mana garam disimpan.',
    lines: [
      {
        speaker: 'A',
        jp: '塩はどこにありますか。',
        id: 'Di mana garamnya?',
      },
      {
        speaker: 'B',
        jp: '冷蔵庫の上にありますよ。',
        id: 'Ada di atas kulkas lho.',
      },
    ],
    questionJp: '塩はどこですか。',
    questionId: 'Di mana garamnya?',
    scene: {
      kind: 'spatial',
      backdrop: 'kitchen',
      surface: 'none',
      objects: [
        { x: 160, y: 122, icon: '🧊', size: 'xl' },
        { x: 160, y: 66, icon: '🧂', pin: '①' },
        { x: 96, y: 132, icon: '🧂', pin: '②' },
        { x: 224, y: 132, icon: '🧂', pin: '③' },
        { x: 160, y: 174, icon: '🧂', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Posisi ① (atas)', 'Posisi ② (kiri)', 'Posisi ③ (kanan)', 'Posisi ④ (bawah)'],
    answerIdx: 0,
    exp: '冷蔵庫の上 berarti di atas kulkas → nomor ①.',
    level: 'easy',
  },
  // Stage 7: Memesan di Restoran (verify_image)
  {
    mode: 'verify_image',
    title: 'Cek Pesanan Restoran',
    situation: 'Lihat nampan makanan berikut dan dengarkan pesanan pelanggan.',
    lines: [
      {
        speaker: 'A',
        jp: 'カレーとサラダと水をください。',
        id: 'Tolong kari, salad, dan air putih.',
      },
    ],
    questionJp: '絵と合っていますか。',
    questionId: 'Apakah sesuai dengan gambar?',
    scene: {
      kind: 'items',
      items: [{ icon: '🍛' }, { icon: '🥗' }, { icon: '💧' }],
    },
    options: ['⭕ 正しい', '❌ ちがう'],
    optionsId: ['Sesuai dengan gambar', 'Tidak sesuai dengan gambar'],
    answerIdx: 0,
    exp: 'Nampan berisi kari (🍛), salad (🥗), dan air putih (💧) → Sesuai (⭕).',
    level: 'easy',
  },
  // Stage 8: Kafe & Kopi Santai (action_result)
  {
    mode: 'action_result',
    title: 'Menambah Gula dan Susu',
    situation: 'Dengarkan cara minum kopi pembicara, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: 'コーヒーに砂糖を入れますか。',
        id: 'Apakah kamu memasukkan gula ke kopi?',
      },
      {
        speaker: 'B',
        jp: '砂糖は入れません。牛乳だけ入れます。',
        id: 'Saya tidak pakai gula. Hanya pakai susu saja.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '☕' }, { icon: '🥛' }, { icon: '🧊', crossed: true }] },
      { kind: 'items', items: [{ icon: '☕' }, { icon: '🍬' }, { icon: '🥛', crossed: true }] },
      { kind: 'items', items: [{ icon: '☕' }, { icon: '🍬' }, { icon: '🥛' }] },
      { kind: 'items', items: [{ icon: '☕' }, { icon: '🍋' }] },
    ],
    options: ['コーヒー＋牛乳だけ', 'コーヒー＋砂糖だけ', 'コーヒー＋砂糖＋牛乳', 'コーヒー＋レモン'],
    optionsId: ['Kopi + susu saja', 'Kopi + gula saja', 'Kopi + gula + susu', 'Kopi + lemon'],
    answerIdx: 0,
    exp: 'Pembicara B berkata 砂糖は入れません、牛乳だけ入れます (tanpa gula, hanya susu 🥛).',
    level: 'medium',
  },
  // Stage 9: Aneka Rasa & Suhu (choose_image)
  {
    mode: 'choose_image',
    title: 'Minuman Dingin atau Panas',
    situation: 'Dengarkan minuman apa yang diinginkan, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: '今日は暑いですから、冷たいオレンジジュースが飲みたいです。',
        id: 'Karena hari ini panas, saya ingin minum jus jeruk dingin.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '🍊' }, { icon: '🧊' }, { icon: '🥤' }] },
      { kind: 'items', items: [{ icon: '☕' }, { icon: '♨️' }] },
      { kind: 'items', items: [{ icon: '🍵' }, { icon: '♨️' }] },
      { kind: 'items', items: [{ icon: '🍎' }, { icon: '🧊' }, { icon: '🥤' }] },
    ],
    options: ['冷たいオレンジジュース', '熱いコーヒー', '熱いお茶', '冷たいりんごジュース'],
    optionsId: ['Jus jeruk dingin', 'Kopi panas', 'Teh panas', 'Jus apel dingin'],
    answerIdx: 0,
    exp: '冷たいオレンジジュース = jus jeruk dingin (🍊 + 🧊 + 🥤).',
    level: 'easy',
  },
  // Stage 10: Tantangan Akhir Unit 4 (explain_image)
  {
    mode: 'explain_image',
    title: 'Di Meja Restoran',
    situation: 'Lihat gambar 4 makanan tanpa label berikut dan dengarkan mana yang tidak dimakan.',
    lines: [
      {
        speaker: 'A',
        jp: '辛い料理は食べられません。甘いお菓子が欲しいです。',
        id: 'Saya tidak bisa makan masakan pedas. Saya mau camilan manis.',
      },
    ],
    questionJp: 'どれが欲しいですか。',
    questionId: 'Ingin yang mana?',
    scene: {
      kind: 'items',
      items: [
        { icon: '🌶️', pin: '①' },
        { icon: '🍰', pin: '②' },
        { icon: '🍋', pin: '③' },
        { icon: '🧂', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Makanan ① (pedas)', 'Makanan ② (kue manis)', 'Makanan ③ (asam)', 'Makanan ④ (asin)'],
    answerIdx: 1,
    exp: '甘いお菓子 berarti camilan/kue manis (🍰) → nomor ②.',
    level: 'hard',
  },
];
