import type { QuizListeningVisualRaw } from './types';

/**
 * Unit 5: Busana, Kamar & Transaksi Toko (10 stages, 1 listening_visual per stage)
 */
export const N5_LV_UNIT_5: QuizListeningVisualRaw[] = [
  // Stage 1: Ruangan & Bagian Rumah (choose_image)
  {
    mode: 'choose_image',
    title: 'Kucing di Kamar',
    situation: 'Dengarkan di mana kucing berada, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: '猫はテーブルの下にいます。',
        id: 'Kucingnya ada di bawah meja.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      {
        kind: 'spatial',
        backdrop: 'room',
        surface: 'table',
        objects: [{ x: 160, y: 158, icon: '🐱', size: 'lg' }],
      },
      {
        kind: 'spatial',
        backdrop: 'room',
        surface: 'table',
        objects: [{ x: 160, y: 88, icon: '🐱', size: 'lg' }],
      },
      {
        kind: 'spatial',
        backdrop: 'room',
        surface: 'bed',
        objects: [{ x: 160, y: 92, icon: '🐱', size: 'lg' }],
      },
      {
        kind: 'spatial',
        backdrop: 'room',
        surface: 'box',
        objects: [{ x: 160, y: 86, icon: '🐱', size: 'lg' }],
      },
    ],
    options: ['テーブルの下', 'テーブルの上', 'ベッドの上', '箱の中'],
    optionsId: ['Di bawah meja', 'Di atas meja', 'Di atas kasur', 'Di dalam kotak'],
    answerIdx: 0,
    exp: 'テーブルの下にいます berarti kucing ada di bawah meja.',
    level: 'easy',
  },
  // Stage 2: Pakaian Atasan & Bawahan (explain_image)
  {
    mode: 'explain_image',
    title: 'Memilih Pakaian di Toko',
    situation: 'Perhatikan 4 pakaian tanpa keterangan ini, lalu dengarkan mana yang dibeli.',
    lines: [
      {
        speaker: 'A',
        jp: '青いシャツと白いズボン、どちらがいいですか。',
        id: 'Kemeja biru dan celana putih, mana yang bagus?',
      },
      {
        speaker: 'B',
        jp: '青いシャツを買います。',
        id: 'Saya akan membeli kemeja biru.',
      },
    ],
    questionJp: 'どれを買いますか。',
    questionId: 'Membeli yang mana?',
    scene: {
      kind: 'items',
      items: [
        { icon: '👕', colorHex: '#ef4444', pin: '①' },
        { icon: '👕', colorHex: '#3b82f6', pin: '②' },
        { icon: '👖', colorHex: '#94a3b8', pin: '③' },
        { icon: '👗', colorHex: '#22c55e', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Pakaian ① (kemeja merah)', 'Pakaian ② (kemeja biru)', 'Pakaian ③ (celana)', 'Pakaian ④ (gaun hijau)'],
    answerIdx: 1,
    exp: '青いシャツを買います berarti membeli kemeja biru → nomor ②.',
    level: 'easy',
  },
  // Stage 3: Sepatu, Topi & Kacamata (verify_image)
  {
    mode: 'verify_image',
    title: 'Cek Aksesori yang Dipakai',
    situation: 'Lihat gambar orang ini dan dengarkan kalimatnya. Benar atau salah?',
    lines: [
      {
        speaker: 'A',
        jp: '赤い帽子をかぶって、傘を持っています。',
        id: 'Dia memakai topi merah dan membawa payung.',
      },
    ],
    questionJp: '絵と合っていますか。',
    questionId: 'Apakah sesuai dengan gambar?',
    scene: {
      kind: 'person',
      people: [{ avatar: '👩', shirtColor: '#fecdd3', accessories: ['🧢', '☂️'] }],
    },
    options: ['⭕ 正しい', '❌ ちがう'],
    optionsId: ['Sesuai dengan gambar', 'Tidak sesuai dengan gambar'],
    answerIdx: 1,
    exp: 'Di gambar topinya biru (🧢), bukan topi merah (赤い帽子) → Tidak sesuai (❌).',
    level: 'medium',
  },
  // Stage 4: Warna & Ukuran Barang (action_result)
  {
    mode: 'action_result',
    title: 'Memilih Kotak yang Tepat',
    situation: 'Dengarkan ciri kotak yang diminta, lalu pilih gambar kotak yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: '小さい箱じゃなくて、大きくて赤い箱をください。',
        id: 'Bukan kotak kecil, tolong berikan kotak yang besar dan merah.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '📦', scale: 'lg', colorHex: '#ef4444' }] },
      { kind: 'items', items: [{ icon: '📦', scale: 'sm', colorHex: '#ef4444' }] },
      { kind: 'items', items: [{ icon: '📦', scale: 'lg', colorHex: '#3b82f6' }] },
      { kind: 'items', items: [{ icon: '📦', scale: 'sm', colorHex: '#eab308' }] },
    ],
    options: ['大きくて赤い箱', '小さくて赤い箱', '大きくて青い箱', '小さくて黄色い箱'],
    optionsId: ['Kotak besar & merah', 'Kotak kecil & merah', 'Kotak besar & biru', 'Kotak kecil & kuning'],
    answerIdx: 0,
    exp: '大きくて赤い箱 = kotak yang besar (scale lg) dan berwarna merah (#ef4444).',
    level: 'easy',
  },
  // Stage 5: Elektronik & Benda Kamar (choose_image)
  {
    mode: 'choose_image',
    title: 'Menyalakan Elektronik',
    situation: 'Dengarkan apa yang diminta di kamar, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: '暗いですね。電気をつけてください。',
        id: 'Gelap ya. Tolong nyalakan lampunya.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '💡', scale: 'lg', colorHex: '#f59e0b' }, { icon: '✨', scale: 'md' }] },
      { kind: 'items', items: [{ icon: '📺', scale: 'lg' }, { icon: '🔊', scale: 'md' }] },
      { kind: 'items', items: [{ icon: '📷', scale: 'lg' }, { icon: '✨', scale: 'md' }] },
      { kind: 'items', items: [{ icon: '📻', scale: 'lg' }, { icon: '🎵', scale: 'md' }] },
    ],
    options: ['電気をつける', 'テレビをつける', 'カメラを使う', 'ラジオを聞く'],
    optionsId: ['Menyalakan lampu', 'Menyalakan TV', 'Memakai kamera', 'Mendengar radio'],
    answerIdx: 0,
    exp: '電気をつけてください berarti tolong nyalakan lampu (💡✨).',
    level: 'easy',
  },
  // Stage 6: Belanja di Supermarket (explain_image)
  {
    mode: 'explain_image',
    title: 'Barang yang Dicari di Kamar',
    situation: 'Lihat gambar tanpa teks berikut dan dengarkan benda mana yang hilang.',
    lines: [
      {
        speaker: 'A',
        jp: 'かぎがありません。どこですか。',
        id: 'Kuncinya tidak ada. Di mana ya?',
      },
      {
        speaker: 'B',
        jp: 'テレビの隣にありますよ。',
        id: 'Ada di sebelah TV lho.',
      },
    ],
    questionJp: 'かぎはどこですか。',
    questionId: 'Di mana kuncinya?',
    scene: {
      kind: 'spatial',
      backdrop: 'room',
      surface: 'desk',
      objects: [
        { x: 160, y: 80, icon: '📺', size: 'lg' },
        { x: 222, y: 88, icon: '🔑', pin: '①' },
        { x: 160, y: 158, icon: '🔑', pin: '②' },
        { x: 86, y: 158, icon: '🔑', pin: '③' },
        { x: 160, y: 40, icon: '🔑', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Posisi ① (sebelah TV)', 'Posisi ② (bawah meja)', 'Posisi ③ (lantai kiri)', 'Posisi ④ (atas TV)'],
    answerIdx: 0,
    exp: 'テレビの隣 berarti di sebelah TV → nomor ①.',
    level: 'medium',
  },
  // Stage 7: Dompet, Uang & Membayar (verify_image)
  {
    mode: 'verify_image',
    title: 'Cek Isi Tas',
    situation: 'Lihat isi tas berikut dan dengarkan pernyataan pembicara.',
    lines: [
      {
        speaker: 'A',
        jp: 'かばんの中に財布とハンカチが入っています。',
        id: 'Di dalam tas ada dompet dan sapu tangan.',
      },
    ],
    questionJp: '絵と合っていますか。',
    questionId: 'Apakah sesuai dengan gambar?',
    scene: {
      kind: 'items',
      items: [{ icon: '👛', scale: 'lg' }, { icon: '🧣', scale: 'lg' }],
    },
    options: ['⭕ 正しい', '❌ ちがう'],
    optionsId: ['Sesuai dengan gambar', 'Tidak sesuai dengan gambar'],
    answerIdx: 0,
    exp: 'Gambar menampilkan dompet (👛) dan sapu tangan/kain (🧣) → Sesuai (⭕).',
    level: 'easy',
  },
  // Stage 8: Meminjam & Mengirim Surat (action_result)
  {
    mode: 'action_result',
    title: 'Mengirim Surat',
    situation: 'Dengarkan apa yang ditempel dan dikirim, lalu pilih gambar hasilnya.',
    lines: [
      {
        speaker: 'A',
        jp: '封筒に切手を二枚貼って、手紙を出しました。',
        id: 'Saya menempel dua perangko di amplop lalu mengirim surat.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '✉️' }, { icon: '🏷️', count: 2 }] },
      { kind: 'items', items: [{ icon: '✉️' }, { icon: '🏷️', count: 1 }] },
      { kind: 'items', items: [{ icon: '📦' }, { icon: '🏷️', count: 2 }] },
      { kind: 'items', items: [{ icon: '✉️', count: 2 }, { icon: '✏️' }] },
    ],
    options: ['封筒＋切手2枚', '封筒＋切手1枚', '箱＋切手2枚', '封筒2枚＋鉛筆'],
    optionsId: ['Amplop + 2 perangko', 'Amplop + 1 perangko', 'Kotak + 2 perangko', '2 amplop + pensil'],
    answerIdx: 0,
    exp: '封筒に切手を二枚貼って berarti amplop (✉️) dengan 2 perangko (×2).',
    level: 'medium',
  },
  // Stage 9: Hadiah & Oleh-Oleh (choose_image)
  {
    mode: 'choose_image',
    title: 'Oleh-Oleh dari Jepang',
    situation: 'Dengarkan oleh-oleh yang dibeli di toko, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: '家族へのお土産に、きれいなお茶碗と靴下を買いました。',
        id: 'Untuk oleh-oleh keluarga, saya membeli mangkuk nasi yang bagus dan kaus kaki.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '🥣' }, { icon: '🧦' }] },
      { kind: 'items', items: [{ icon: '👟' }, { icon: '👒' }] },
      { kind: 'items', items: [{ icon: '🍵' }, { icon: '🍰' }] },
      { kind: 'items', items: [{ icon: '👓' }, { icon: '👜' }] },
    ],
    options: ['お茶碗と靴下', '靴と帽子', 'お茶とケーキ', 'めがねとかばん'],
    optionsId: ['Mangkuk dan kaus kaki', 'Sepatu dan topi', 'Teh dan kue', 'Kacamata dan tas'],
    answerIdx: 0,
    exp: 'お茶碗 (mangkuk 🥣) dan 靴下 (kaus kaki 🧦).',
    level: 'medium',
  },
  // Stage 10: Tantangan Akhir Unit 5 (explain_image)
  {
    mode: 'explain_image',
    title: 'Barang yang Rusak',
    situation: 'Perhatikan 4 benda elektronik tanpa teks ini dan dengarkan mana yang rusak.',
    lines: [
      {
        speaker: 'A',
        jp: 'きのうカメラを落として、壊れてしまいました。',
        id: 'Kemarin saya menjatuhkan kamera, dan jadi rusak.',
      },
    ],
    questionJp: 'どれが壊れましたか。',
    questionId: 'Mana yang rusak?',
    scene: {
      kind: 'items',
      items: [
        { icon: '📱', pin: '①' },
        { icon: '⌚', pin: '②' },
        { icon: '📷', pin: '③' },
        { icon: '💻', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Ponsel ①', 'Jam tangan ②', 'Kamera ③', 'Laptop ④'],
    answerIdx: 2,
    exp: 'カメラが壊れてしまいました berarti kamera (📷) rusak → nomor ③.',
    level: 'hard',
  },
];
