import type { QuizListeningVisualRaw } from './types';

/**
 * Unit 3: Ruang Kelas & Belajar Bahasa (10 stages, 1 listening_visual per stage)
 */
export const N5_LV_UNIT_3: QuizListeningVisualRaw[] = [
  // Stage 1: Sekolah & Ruang Kelas (choose_image)
  {
    mode: 'choose_image',
    title: 'Benda di Meja Kelas',
    situation: 'Dengarkan benda apa yang ada di atas meja, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: '机の上に本が二冊と鉛筆が一本あります。',
        id: 'Di atas meja ada dua buku dan satu pensil.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      {
        kind: 'spatial',
        backdrop: 'classroom',
        surface: 'desk',
        objects: [
          { x: 132, y: 84, icon: '📘', count: 2 },
          { x: 198, y: 86, icon: '✏️' },
        ],
      },
      {
        kind: 'spatial',
        backdrop: 'classroom',
        surface: 'desk',
        objects: [
          { x: 132, y: 84, icon: '📘' },
          { x: 198, y: 86, icon: '✏️', count: 2 },
        ],
      },
      {
        kind: 'spatial',
        backdrop: 'classroom',
        surface: 'desk',
        objects: [
          { x: 132, y: 84, icon: '📘', count: 3 },
          { x: 198, y: 86, icon: '💻' },
        ],
      },
      {
        kind: 'spatial',
        backdrop: 'classroom',
        surface: 'desk',
        objects: [
          { x: 160, y: 84, icon: '💻' },
          { x: 214, y: 86, icon: '✏️' },
        ],
      },
    ],
    options: ['本2冊・鉛筆1本', '本1冊・鉛筆2本', '本3冊・パソコン', 'パソコン・鉛筆1本'],
    optionsId: ['2 buku & 1 pensil', '1 buku & 2 pensil', '3 buku & laptop', 'Laptop & 1 pensil'],
    answerIdx: 0,
    exp: 'Audio menyebut 本が二冊と鉛筆が一本 (2 buku dan 1 pensil) di atas meja.',
    level: 'easy',
  },
  // Stage 2: Alat Tulis & Buku Catatan (explain_image)
  {
    mode: 'explain_image',
    title: 'Meminjam Alat Tulis',
    situation: 'Perhatikan 4 benda polos berikut, lalu dengarkan benda mana yang dipinjam.',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、ボールペンを貸してください。',
        id: 'Permisi, tolong pinjamkan pulpen.',
      },
      {
        speaker: 'B',
        jp: 'はい、どうぞ。',
        id: 'Ya, silakan.',
      },
    ],
    questionJp: 'どれを借りますか。',
    questionId: 'Meminjam yang mana?',
    scene: {
      kind: 'items',
      items: [
        { icon: '✏️', pin: '①' },
        { icon: '🖊️', pin: '②' },
        { icon: '📒', pin: '③' },
        { icon: '✂️', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Benda ①', 'Benda ②', 'Benda ③', 'Benda ④'],
    answerIdx: 1,
    exp: 'ボールペン berarti pulpen (🖊️) → yaitu nomor ②.',
    level: 'easy',
  },
  // Stage 3: Membaca & Menulis (verify_image)
  {
    mode: 'verify_image',
    title: 'Cek Kegiatan Belajar',
    situation: 'Lihat gambar dan dengarkan kalimatnya. Apakah sesuai?',
    lines: [
      {
        speaker: 'A',
        jp: '男の子はパソコンで仕事をしています。',
        id: 'Anak laki-laki itu sedang bekerja memakai komputer.',
      },
    ],
    questionJp: '絵と合っていますか。',
    questionId: 'Apakah sesuai dengan gambar?',
    scene: {
      kind: 'person',
      people: [{ avatar: '👦', shirtColor: '#bfdbfe', accessories: ['📖', '✏️'] }],
    },
    options: ['⭕ 正しい', '❌ ちがう'],
    optionsId: ['Sesuai dengan gambar', 'Tidak sesuai dengan gambar'],
    answerIdx: 1,
    exp: 'Gambar menunjukkan buku dan pensil (📖 ✏️), bukan komputer (パソコン) → Tidak sesuai (❌).',
    level: 'easy',
  },
  // Stage 4: Belajar Bahasa Jepang (action_result)
  {
    mode: 'action_result',
    title: 'Merapikan Meja',
    situation: 'Dengarkan instruksi guru untuk menaruh kamus, lalu pilih gambar hasilnya.',
    lines: [
      {
        speaker: 'A',
        jp: '辞書をかばんの中に入れてください。ノートは机の上に置いてください。',
        id: 'Tolong masukkan kamus ke dalam tas. Tolong taruh buku catatan di atas meja.',
      },
    ],
    questionJp: 'どの絵になりますか。',
    questionId: 'Akan menjadi gambar yang mana?',
    optionScenes: [
      {
        kind: 'spatial',
        backdrop: 'classroom',
        surface: 'desk',
        objects: [
          { x: 155, y: 84, icon: '📒' },
          { x: 155, y: 156, icon: '🎒', size: 'lg' },
          { x: 175, y: 148, icon: '📕', size: 'sm' },
        ],
      },
      {
        kind: 'spatial',
        backdrop: 'classroom',
        surface: 'desk',
        objects: [
          { x: 155, y: 84, icon: '📕' },
          { x: 155, y: 156, icon: '🎒', size: 'lg' },
          { x: 175, y: 148, icon: '📒', size: 'sm' },
        ],
      },
      {
        kind: 'spatial',
        backdrop: 'classroom',
        surface: 'desk',
        objects: [
          { x: 132, y: 84, icon: '📕' },
          { x: 186, y: 84, icon: '📒' },
          { x: 155, y: 156, icon: '🎒', size: 'lg' },
        ],
      },
      {
        kind: 'spatial',
        backdrop: 'classroom',
        surface: 'desk',
        objects: [
          { x: 155, y: 156, icon: '🎒', size: 'lg' },
          { x: 120, y: 156, icon: '📒' },
        ],
      },
    ],
    options: ['ノートが机の上・辞書がかばんの中', '辞書が机の上・ノートがかばんの中', '両方机の上', 'ノートが床'],
    optionsId: ['Buku catatan di meja, kamus di tas', 'Kamus di meja, catatan di tas', 'Keduanya di meja', 'Catatan di lantai'],
    answerIdx: 0,
    exp: 'Kamus (📕) masuk ke dalam tas (かばんの中), buku catatan (📒) tetap di atas meja (机の上).',
    level: 'medium',
  },
  // Stage 5: Bertanya & Menjawab (choose_image)
  {
    mode: 'choose_image',
    title: 'Membuka atau Menutup Jendela',
    situation: 'Dengarkan permintaan di kelas, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: 'ちょっと暑いですから、窓を開けてください。',
        id: 'Karena agak panas, tolong buka jendelanya.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '🪟', scale: 'lg' }, { icon: '🌬️', scale: 'md' }] },
      { kind: 'items', items: [{ icon: '🚪', scale: 'lg' }, { icon: '🔒', scale: 'md' }] },
      { kind: 'items', items: [{ icon: '💡', scale: 'lg' }, { icon: '❌', scale: 'md' }] },
      { kind: 'items', items: [{ icon: '📖', scale: 'lg' }, { icon: '🔒', scale: 'md' }] },
    ],
    options: ['窓を開ける', 'ドアを閉める', '電気を消す', '本を閉じる'],
    optionsId: ['Membuka jendela', 'Menutup pintu', 'Mematikan lampu', 'Menutup buku'],
    answerIdx: 0,
    exp: '窓を開けてください berarti "tolong buka jendela" (🪟 + udara segar 🌬️).',
    level: 'easy',
  },
  // Stage 6: Perpustakaan & Kamus (explain_image)
  {
    mode: 'explain_image',
    title: 'Rak Buku Perpustakaan',
    situation: 'Perhatikan rak buku tanpa tulisan ini dan dengarkan di mana kamus bahasa Jepang berada.',
    lines: [
      {
        speaker: 'A',
        jp: '日本語の辞書はどこですか。',
        id: 'Di mana kamus bahasa Jepang?',
      },
      {
        speaker: 'B',
        jp: '一番上の段の右です。',
        id: 'Di rak paling atas sebelah kanan.',
      },
    ],
    questionJp: 'どこですか。',
    questionId: 'Di mana?',
    scene: {
      kind: 'spatial',
      backdrop: 'classroom',
      surface: 'shelf',
      objects: [
        { x: 102, y: 58, icon: '📕', pin: '①' },
        { x: 218, y: 58, icon: '📕', pin: '②' },
        { x: 102, y: 104, icon: '📘', pin: '③' },
        { x: 218, y: 148, icon: '📗', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Posisi ①', 'Posisi ②', 'Posisi ③', 'Posisi ④'],
    answerIdx: 1,
    exp: '一番上の段の右 berarti rak paling atas (一番上) di sebelah kanan (右) → nomor ②.',
    level: 'medium',
  },
  // Stage 7: Pekerjaan Rumah & Ujian (verify_image)
  {
    mode: 'verify_image',
    title: 'Cek Jumlah Soal PR',
    situation: 'Lihat gambar buku & kalender, lalu dengarkan pernyataannya.',
    lines: [
      {
        speaker: 'A',
        jp: '宿題は金曜日に出します。',
        id: 'PR dikumpulkan pada hari Jumat.',
      },
    ],
    questionJp: '絵と合っていますか。',
    questionId: 'Apakah sesuai dengan gambar?',
    scene: {
      kind: 'calendar',
      monthNum: 6,
      startWeekday: 0, // Sun=1, Mon=2, Tue=3, Wed=4, Thu=5, Fri=6
      daysInMonth: 30,
      marks: [{ day: 6, icon: '📝', tone: 'emerald' }],
    },
    options: ['⭕ 正しい', '❌ ちがう'],
    optionsId: ['Sesuai dengan gambar', 'Tidak sesuai dengan gambar'],
    answerIdx: 0,
    exp: 'Pada kalender (kolom 0 = Minggu, kolom 5 = Jumat), tanggal 6 berada di kolom hari Jumat dengan ikon 📝 → Sesuai (⭕).',
    level: 'medium',
  },
  // Stage 8: Mengajar & Menghafal (action_result)
  {
    mode: 'action_result',
    title: 'Menulis di Papan',
    situation: 'Dengarkan perintah guru, lalu pilih gambar yang sesuai dengan hasil perintahnya.',
    lines: [
      {
        speaker: 'A',
        jp: 'まず本を読んでください。それから、ノートに書いてください。',
        id: 'Pertama tolong baca buku. Setelah itu, tolong tulis di buku catatan.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '📖' }, { icon: '➡️' }, { icon: '✍️' }] },
      { kind: 'items', items: [{ icon: '✍️' }, { icon: '➡️' }, { icon: '📖' }] },
      { kind: 'items', items: [{ icon: '🎧' }, { icon: '➡️' }, { icon: '🗣️' }] },
      { kind: 'items', items: [{ icon: '💻' }, { icon: '➡️' }, { icon: '😴' }] },
    ],
    options: ['読む → 書く', '書く → 読む', '聞く → 話す', 'パソコン → 寝る'],
    optionsId: ['Membaca lalu menulis', 'Menulis lalu membaca', 'Mendengar lalu bicara', 'Komputer lalu tidur'],
    answerIdx: 0,
    exp: 'Urutannya: まず本を読む (baca buku 📖) → それからノートに書く (menulis ✍️).',
    level: 'easy',
  },
  // Stage 9: Mudah, Sulit & Mahir (choose_image)
  {
    mode: 'choose_image',
    title: 'Tebal dan Tipis Buku',
    situation: 'Dengarkan buku mana yang diminta, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: '厚くて新しい本をください。',
        id: 'Tolong berikan buku yang tebal dan baru.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '📚', scale: 'lg', colorHex: '#3b82f6' }, { icon: '✨', scale: 'md' }] },
      { kind: 'items', items: [{ icon: '📄', scale: 'sm', colorHex: '#94a3b8' }, { icon: '✨', scale: 'md' }] },
      { kind: 'items', items: [{ icon: '📚', scale: 'lg', colorHex: '#92400e' }, { icon: '🕸️', scale: 'md' }] },
      { kind: 'items', items: [{ icon: '📄', scale: 'sm', colorHex: '#92400e' }, { icon: '🕸️', scale: 'md' }] },
    ],
    options: ['厚くて新しい本', '薄くて新しい本', '厚くて古い本', '薄くて古い本'],
    optionsId: ['Buku tebal & baru', 'Buku tipis & baru', 'Buku tebal & lama', 'Buku tipis & lama'],
    answerIdx: 0,
    exp: '厚くて新しい本 berarti buku yang tebal (📚) dan baru (✨).',
    level: 'medium',
  },
  // Stage 10: Tantangan Akhir Unit 3 (explain_image)
  {
    mode: 'explain_image',
    title: 'Barang yang Tertinggal',
    situation: 'Perhatikan barang-barang di kelas berikut dan dengarkan benda mana yang tertinggal.',
    lines: [
      {
        speaker: 'A',
        jp: 'あれ、かばんに辞書はありますが、消しゴムがありません。',
        id: 'Lho, di tas ada kamus, tapi penghapus tidak ada.',
      },
      {
        speaker: 'B',
        jp: 'あ、椅子の下にありますよ。',
        id: 'Oh, ada di bawah kursi lho.',
      },
    ],
    questionJp: '消しゴムはどこですか。',
    questionId: 'Di mana penghapusnya?',
    scene: {
      kind: 'spatial',
      backdrop: 'classroom',
      surface: 'chair',
      objects: [
        { x: 160, y: 98, icon: '🧽', pin: '①' },
        { x: 160, y: 158, icon: '🧽', pin: '②' },
        { x: 84, y: 146, icon: '🧽', pin: '③' },
        { x: 236, y: 146, icon: '🧽', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Posisi ① (atas kursi)', 'Posisi ② (bawah kursi)', 'Posisi ③ (kiri kursi)', 'Posisi ④ (kanan kursi)'],
    answerIdx: 1,
    exp: 'Audio mengatakan 椅子の下にあります (ada di bawah kursi) → posisi nomor ②.',
    level: 'hard',
  },
];
