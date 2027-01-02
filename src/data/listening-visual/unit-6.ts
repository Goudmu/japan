import type { QuizListeningVisualRaw } from './types';

/**
 * Unit 6: Navigasi Kota & Perjalanan (10 stages, 1 listening_visual per stage)
 */
export const N5_LV_UNIT_6: QuizListeningVisualRaw[] = [
  // Stage 1: Kereta, Bus & Kendaraan (choose_image)
  {
    mode: 'choose_image',
    title: 'Kendaraan ke Sekolah',
    situation: 'Dengarkan kendaraan apa yang dipakai ke sekolah, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: '毎日どうやって学校へ行きますか。',
        id: 'Setiap hari bagaimana kamu pergi ke sekolah?',
      },
      {
        speaker: 'B',
        jp: '自転車で行きます。',
        id: 'Saya pergi naik sepeda.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '🚲', scale: 'lg' }] },
      { kind: 'items', items: [{ icon: '🚌', scale: 'lg' }] },
      { kind: 'items', items: [{ icon: '🚃', scale: 'lg' }] },
      { kind: 'items', items: [{ icon: '🚕', scale: 'lg' }] },
    ],
    options: ['自転車', 'バス', '電車', 'タクシー'],
    optionsId: ['Sepeda', 'Bus', 'Kereta', 'Taksi'],
    answerIdx: 0,
    exp: '自転車で行きます berarti pergi naik sepeda (🚲).',
    level: 'easy',
  },
  // Stage 2: Stasiun, Bandara & Tiket (explain_image)
  {
    mode: 'explain_image',
    title: 'Tujuan Perjalanan',
    situation: 'Lihat 4 tempat tanpa teks di peta berikut, lalu dengarkan ke mana mereka pergi.',
    lines: [
      {
        speaker: 'A',
        jp: 'あした飛行機で大阪へ行きますから、朝早く空港へ行きます。',
        id: 'Besok karena pergi ke Osaka naik pesawat, pagi-pagi saya pergi ke bandara.',
      },
    ],
    questionJp: 'どこへ行きますか。',
    questionId: 'Pergi ke mana?',
    scene: {
      kind: 'items',
      items: [
        { icon: '🚉', pin: '①' },
        { icon: '✈️', pin: '②' },
        { icon: '🏨', pin: '③' },
        { icon: '🏦', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Stasiun ①', 'Bandara ②', 'Hotel ③', 'Bank ④'],
    answerIdx: 1,
    exp: '空港へ行きます berarti pergi ke bandara (✈️) → nomor ②.',
    level: 'easy',
  },
  // Stage 3: Atas, Bawah, Kanan & Kiri (verify_image)
  {
    mode: 'verify_image',
    title: 'Cek Posisi Bola',
    situation: 'Lihat gambar posisi bola dan kotak, lalu dengarkan kalimatnya.',
    lines: [
      {
        speaker: 'A',
        jp: 'ボールは箱の右にあります。',
        id: 'Bolanya ada di sebelah kanan kotak.',
      },
    ],
    questionJp: '絵と合っていますか。',
    questionId: 'Apakah sesuai dengan gambar?',
    scene: {
      kind: 'spatial',
      backdrop: 'plain',
      surface: 'box',
      objects: [{ x: 64, y: 148, icon: '⚽', size: 'lg' }],
    },
    options: ['⭕ 正しい', '❌ ちがう'],
    optionsId: ['Sesuai dengan gambar', 'Tidak sesuai dengan gambar'],
    answerIdx: 1,
    exp: 'Pada gambar, bola berada di sebelah kiri kotak (左), bukan kanan (右) → Tidak sesuai (❌).',
    level: 'easy',
  },
  // Stage 4: Depan, Belakang & Sebelah (action_result)
  {
    mode: 'action_result',
    title: 'Menaruh Tas di Kamar',
    situation: 'Dengarkan instruksi penempatan tas, lalu pilih gambar hasilnya.',
    lines: [
      {
        speaker: 'A',
        jp: 'かばんを椅子の右に置いてください。',
        id: 'Tolong taruh tas di sebelah kanan kursi.',
      },
    ],
    questionJp: 'どの絵になりますか。',
    questionId: 'Akan menjadi gambar yang mana?',
    optionScenes: [
      {
        kind: 'spatial',
        backdrop: 'room',
        surface: 'chair',
        objects: [{ x: 242, y: 148, icon: '🎒', size: 'lg' }],
      },
      {
        kind: 'spatial',
        backdrop: 'room',
        surface: 'chair',
        objects: [{ x: 78, y: 148, icon: '🎒', size: 'lg' }],
      },
      {
        kind: 'spatial',
        backdrop: 'room',
        surface: 'chair',
        objects: [{ x: 160, y: 98, icon: '🎒', size: 'lg' }],
      },
      {
        kind: 'spatial',
        backdrop: 'room',
        surface: 'chair',
        objects: [{ x: 160, y: 158, icon: '🎒', size: 'lg' }],
      },
    ],
    options: ['椅子の右', '椅子の左', '椅子の上', '椅子の下'],
    optionsId: ['Sebelah kanan kursi', 'Sebelah kiri kursi', 'Di atas kursi', 'Di bawah kursi'],
    answerIdx: 0,
    exp: '椅子の右に置いてください = taruh di sebelah kanan kursi.',
    level: 'easy',
  },
  // Stage 5: Utara, Selatan, Timur & Barat (choose_image)
  {
    mode: 'choose_image',
    title: 'Posisi Taman di Peta',
    situation: 'Dengarkan lokasi taman terhadap stasiun, lalu pilih peta yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: '公園は駅の北にあります。',
        id: 'Taman ada di sebelah utara stasiun.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      {
        kind: 'route',
        hRoads: [100],
        vRoads: [160],
        landmarks: [
          { x: 160, y: 46, icon: '🌳', tone: 'emerald' },
          { x: 160, y: 154, icon: '🚉', tone: 'indigo' },
        ],
      },
      {
        kind: 'route',
        hRoads: [100],
        vRoads: [160],
        landmarks: [
          { x: 160, y: 46, icon: '🚉', tone: 'indigo' },
          { x: 160, y: 154, icon: '🌳', tone: 'emerald' },
        ],
      },
      {
        kind: 'route',
        hRoads: [100],
        vRoads: [160],
        landmarks: [
          { x: 76, y: 100, icon: '🌳', tone: 'emerald' },
          { x: 244, y: 100, icon: '🚉', tone: 'indigo' },
        ],
      },
      {
        kind: 'route',
        hRoads: [100],
        vRoads: [160],
        landmarks: [
          { x: 76, y: 100, icon: '🚉', tone: 'indigo' },
          { x: 244, y: 100, icon: '🌳', tone: 'emerald' },
        ],
      },
    ],
    options: ['駅の北（上）', '駅の南（下）', '駅の西（左）', '駅の東（右）'],
    optionsId: ['Utara stasiun (atas)', 'Selatan stasiun (bawah)', 'Barat stasiun (kiri)', 'Timur stasiun (kanan)'],
    answerIdx: 0,
    exp: '駅の北 berarti sebelah utara (bagian atas peta) dari stasiun (🚉).',
    level: 'medium',
  },
  // Stage 6: Jalan, Jembatan & Simpang (explain_image)
  {
    mode: 'explain_image',
    title: 'Mencari Kantor Pos di Peta',
    situation: 'Perhatikan peta polos tanpa nama jalan berikut, lalu ikuti petunjuk arahnya.',
    lines: [
      {
        speaker: 'A',
        jp: '郵便局はどこですか。',
        id: 'Di mana kantor pos?',
      },
      {
        speaker: 'B',
        jp: 'この道をまっすぐ行って、交差点で右に曲がってください。',
        id: 'Jalan lurus di jalan ini, lalu belok kanan di perempatan.',
      },
    ],
    questionJp: '郵便局はどこですか。',
    questionId: 'Kantor pos ada di mana?',
    scene: {
      kind: 'route',
      hRoads: [100],
      vRoads: [160],
      start: { x: 160, y: 178 },
      landmarks: [
        { x: 160, y: 38, icon: '🏢', tone: 'slate', pin: '①' },
        { x: 70, y: 100, icon: '🏢', tone: 'slate', pin: '②' },
        { x: 252, y: 100, icon: '🏢', tone: 'sakura', pin: '③' },
        { x: 70, y: 162, icon: '🏢', tone: 'slate', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Gedung ① (lurus)', 'Gedung ② (belok kiri)', 'Gedung ③ (belok kanan)', 'Gedung ④ (kiri bawah)'],
    answerIdx: 2,
    exp: 'Dari titik merah di bawah, lurus ke atas lalu belok kanan di perempatan (右に曲がってください) → gedung nomor ③.',
    level: 'medium',
  },
  // Stage 7: Bank, Kantor Pos & Hotel (verify_image)
  {
    mode: 'verify_image',
    title: 'Cek Lokasi Bank',
    situation: 'Lihat peta icon-only berikut dan dengarkan kalimatnya.',
    lines: [
      {
        speaker: 'A',
        jp: '銀行は病院とホテルの間にあります。',
        id: 'Bank ada di antara rumah sakit dan hotel.',
      },
    ],
    questionJp: '絵と合っていますか。',
    questionId: 'Apakah sesuai dengan gambar?',
    scene: {
      kind: 'route',
      hRoads: [148],
      vRoads: [],
      landmarks: [
        { x: 68, y: 86, icon: '🏥', tone: 'emerald' },
        { x: 160, y: 86, icon: '🏦', tone: 'indigo' },
        { x: 252, y: 86, icon: '🏨', tone: 'amber' },
      ],
    },
    options: ['⭕ 正しい', '❌ ちがう'],
    optionsId: ['Sesuai dengan gambar', 'Tidak sesuai dengan gambar'],
    answerIdx: 0,
    exp: 'Bank (🏦) berada tepat di antara rumah sakit (🏥) dan hotel (🏨) → Sesuai (⭕).',
    level: 'easy',
  },
  // Stage 8: Naik, Turun & Berbelok (action_result)
  {
    mode: 'action_result',
    title: 'Arah Berbelok di Perempatan',
    situation: 'Dengarkan rute berjalan kaki berikut, lalu pilih peta dengan panah yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: 'まっすぐ行って、最初の角を左に曲がります。',
        id: 'Berjalan lurus, lalu belok kiri di sudut pertama.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Peta yang mana?',
    optionScenes: [
      {
        kind: 'route',
        hRoads: [96],
        vRoads: [160],
        start: { x: 160, y: 176 },
        path: [[160, 176], [160, 96], [68, 96]],
        landmarks: [],
      },
      {
        kind: 'route',
        hRoads: [96],
        vRoads: [160],
        start: { x: 160, y: 176 },
        path: [[160, 176], [160, 96], [252, 96]],
        landmarks: [],
      },
      {
        kind: 'route',
        hRoads: [96],
        vRoads: [160],
        start: { x: 160, y: 176 },
        path: [[160, 176], [160, 32]],
        landmarks: [],
      },
      {
        kind: 'route',
        hRoads: [96],
        vRoads: [160],
        start: { x: 68, y: 96 },
        path: [[68, 96], [160, 96], [160, 176]],
        landmarks: [],
      },
    ],
    options: ['まっすぐ→左', 'まっすぐ→右', 'ずっとまっすぐ', '右→下'],
    optionsId: ['Lurus lalu belok kiri', 'Lurus lalu belok kanan', 'Lurus terus', 'Ke kanan lalu turun'],
    answerIdx: 0,
    exp: 'まっすぐ行って、左に曲がります = jalan lurus dari bawah, lalu belok ke kiri.',
    level: 'medium',
  },
  // Stage 9: Peta Kota & Jarak Tempuh (choose_image)
  {
    mode: 'choose_image',
    title: 'Transfer Kereta ke Bus',
    situation: 'Dengarkan cara pergi ke desa, lalu pilih urutan kendaraan yang benar.',
    lines: [
      {
        speaker: 'A',
        jp: 'まず電車に乗って、それからバスに乗り換えます。',
        id: 'Pertama naik kereta, setelah itu pindah naik bus.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '🚃' }, { icon: '➡️' }, { icon: '🚌' }] },
      { kind: 'items', items: [{ icon: '🚌' }, { icon: '➡️' }, { icon: '🚃' }] },
      { kind: 'items', items: [{ icon: '✈️' }, { icon: '➡️' }, { icon: '🚕' }] },
      { kind: 'items', items: [{ icon: '🚲' }, { icon: '➡️' }, { icon: '🚢' }] },
    ],
    options: ['電車 → バス', 'バス → 電車', '飛行機 → タクシー', '自転車 → 船'],
    optionsId: ['Kereta lalu bus', 'Bus lalu kereta', 'Pesawat lalu taksi', 'Sepeda lalu kapal'],
    answerIdx: 0,
    exp: 'まず電車に乗って、それからバスに乗り換えます = kereta (🚃) lalu bus (🚌).',
    level: 'easy',
  },
  // Stage 10: Tantangan Akhir Unit 6 (explain_image)
  {
    mode: 'explain_image',
    title: 'Titik Pertemuan di Dekat Stasiun',
    situation: 'Lihat peta tanpa teks ini dan dengarkan di mana mereka akan bertemu.',
    lines: [
      {
        speaker: 'A',
        jp: 'どこで会いましょうか。',
        id: 'Ayo kita bertemu di mana?',
      },
      {
        speaker: 'B',
        jp: '駅の前の喫茶店で会いましょう。',
        id: 'Ayo bertemu di kafe depan stasiun.',
      },
    ],
    questionJp: 'どこで会いますか。',
    questionId: 'Bertemu di mana?',
    scene: {
      kind: 'route',
      hRoads: [100],
      vRoads: [160],
      landmarks: [
        { x: 90, y: 52, icon: '🚉', tone: 'indigo' },
        { x: 90, y: 152, icon: '☕', tone: 'amber', pin: '①' },
        { x: 230, y: 52, icon: '🏦', tone: 'slate', pin: '②' },
        { x: 230, y: 152, icon: '🏥', tone: 'emerald', pin: '③' },
        { x: 160, y: 36, icon: '📮', tone: 'sakura', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Kafe ① (depan stasiun)', 'Bank ②', 'Rumah sakit ③', 'Kantor pos ④'],
    answerIdx: 0,
    exp: '駅の前の喫茶店 berarti kafe (☕) di depan stasiun (🚉) → nomor ①.',
    level: 'hard',
  },
];
