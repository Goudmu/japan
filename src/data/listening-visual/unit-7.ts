import type { QuizListeningVisualRaw } from './types';

/**
 * Unit 7: Fisik, Kesehatan & Perawatan (10 stages, 1 listening_visual per stage)
 */
export const N5_LV_UNIT_7: QuizListeningVisualRaw[] = [
  // Stage 1: Kepala, Wajah & Pancaindra (choose_image)
  {
    mode: 'choose_image',
    title: 'Bagian Wajah yang Sakit',
    situation: 'Dengarkan bagian wajah mana yang sakit, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: 'どうしましたか。',
        id: 'Ada apa?',
      },
      {
        speaker: 'B',
        jp: 'きのうから耳がとても痛いんです。',
        id: 'Sejak kemarin telinga saya sangat sakit.',
      },
    ],
    questionJp: 'どこが痛いですか。',
    questionId: 'Bagian mana yang sakit?',
    optionScenes: [
      { kind: 'body', mode: 'face', spots: [{ x: 64, y: 102, pulse: true }] },
      { kind: 'body', mode: 'face', spots: [{ x: 98, y: 96, pulse: true }] },
      { kind: 'body', mode: 'face', spots: [{ x: 120, y: 112, pulse: true }] },
      { kind: 'body', mode: 'face', spots: [{ x: 120, y: 136, pulse: true }] },
    ],
    options: ['耳', '目', '鼻', '口'],
    optionsId: ['Telinga', 'Mata', 'Hidung', 'Mulut'],
    answerIdx: 0,
    exp: '耳がとても痛いんです = telinga (耳) sangat sakit.',
    level: 'easy',
  },
  // Stage 2: Tangan, Kaki & Tubuh (explain_image)
  {
    mode: 'explain_image',
    title: 'Pemeriksaan Tubuh',
    situation: 'Perhatikan gambar tubuh tanpa keterangan ini, lalu dengarkan bagian mana yang terluka.',
    lines: [
      {
        speaker: 'A',
        jp: 'サッカーをして、足をけがしました。',
        id: 'Saat bermain sepak bola, kaki saya cedera.',
      },
    ],
    questionJp: 'どこをけがしましたか。',
    questionId: 'Bagian mana yang cedera?',
    scene: {
      kind: 'body',
      mode: 'full',
      spots: [
        { x: 120, y: 36, pin: '①' },
        { x: 66, y: 112, pin: '②' },
        { x: 120, y: 102, pin: '③' },
        { x: 136, y: 168, pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Kepala ①', 'Tangan ②', 'Perut ③', 'Kaki ④'],
    answerIdx: 3,
    exp: '足 (あし) berarti kaki → titik nomor ④.',
    level: 'easy',
  },
  // Stage 3: Kebersihan & Mandi (verify_image)
  {
    mode: 'verify_image',
    title: 'Cek Kebiasaan Pagi',
    situation: 'Lihat gambar barang di kamar mandi dan dengarkan kalimatnya.',
    lines: [
      {
        speaker: 'A',
        jp: 'ご飯の後で、毎日歯を磨きます。',
        id: 'Setelah makan, setiap hari saya menggosok gigi.',
      },
    ],
    questionJp: '絵と合っていますか。',
    questionId: 'Apakah sesuai dengan gambar?',
    scene: {
      kind: 'items',
      items: [{ icon: '🪥', scale: 'lg' }, { icon: '🦷', scale: 'lg' }],
    },
    options: ['⭕ 正しい', '❌ ちがう'],
    optionsId: ['Sesuai dengan gambar', 'Tidak sesuai dengan gambar'],
    answerIdx: 0,
    exp: '歯を磨きます = menggosok gigi (🪥 🦷) → Sesuai (⭕).',
    level: 'easy',
  },
  // Stage 4: Berjalan, Lari & Berenang (action_result)
  {
    mode: 'action_result',
    title: 'Olahraga di Hari Minggu',
    situation: 'Dengarkan olahraga apa yang dipilih hari ini, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: 'いつも公園を走りますが、今日はプールで泳ぎます。',
        id: 'Biasanya saya berlari di taman, tapi hari ini saya berenang di kolam renang.',
      },
    ],
    questionJp: '今日は何をしますか。',
    questionId: 'Hari ini melakukan apa?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '🏊', scale: 'lg' }] },
      { kind: 'items', items: [{ icon: '🏃', scale: 'lg' }] },
      { kind: 'items', items: [{ icon: '🚶', scale: 'lg' }] },
      { kind: 'items', items: [{ icon: '😴', scale: 'lg' }] },
    ],
    options: ['泳ぐ', '走る', '歩く', '休む'],
    optionsId: ['Berenang', 'Berlari', 'Berjalan', 'Istirahat'],
    answerIdx: 0,
    exp: '今日はプールで泳ぎます = hari ini berenang (🏊).',
    level: 'medium',
  },
  // Stage 5: Flu, Demam & Gejala (choose_image)
  {
    mode: 'choose_image',
    title: 'Gejala Sakit Perut',
    situation: 'Dengarkan keluhan pasien, lalu pilih gambar yang tepat.',
    lines: [
      {
        speaker: 'A',
        jp: 'さっきから、お腹がとても痛いです。',
        id: 'Dari tadi perut saya sangat sakit.',
      },
    ],
    questionJp: 'どこが痛いですか。',
    questionId: 'Bagian mana yang sakit?',
    optionScenes: [
      { kind: 'body', mode: 'full', spots: [{ x: 120, y: 102, pulse: true }] },
      { kind: 'body', mode: 'full', spots: [{ x: 120, y: 36, pulse: true }] },
      { kind: 'body', mode: 'full', spots: [{ x: 64, y: 116, pulse: true }] },
      { kind: 'body', mode: 'full', spots: [{ x: 104, y: 174, pulse: true }] },
    ],
    options: ['お腹', '頭', '手', '足'],
    optionsId: ['Perut', 'Kepala', 'Tangan', 'Kaki'],
    answerIdx: 0,
    exp: 'お腹がとても痛いです = perut (お腹) sangat sakit.',
    level: 'easy',
  },
  // Stage 6: Pergi ke Rumah Sakit (explain_image)
  {
    mode: 'explain_image',
    title: 'Cara Minum Obat',
    situation: 'Perhatikan gambar 4 benda tanpa teks berikut dan dengarkan saran dokter.',
    lines: [
      {
        speaker: 'A',
        jp: '風邪ですね。この薬を飲んで、今日はゆっくり休んでください。',
        id: 'Ini flu ya. Tolong minum obat ini dan istirahat santai hari ini.',
      },
    ],
    questionJp: '何をもらいましたか。',
    questionId: 'Mendapatkan apa?',
    scene: {
      kind: 'items',
      items: [
        { icon: '💊', pin: '①' },
        { icon: '🧼', pin: '②' },
        { icon: '🧻', pin: '③' },
        { icon: '🪥', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Obat ①', 'Sabun ②', 'Tisu ③', 'Sikat gigi ④'],
    answerIdx: 0,
    exp: '薬を飲んで berarti minum obat (💊) → nomor ①.',
    level: 'easy',
  },
  // Stage 7: Obat & Istirahat Cukup (verify_image)
  {
    mode: 'verify_image',
    title: 'Cek Kondisi Teman',
    situation: 'Lihat gambar wajah teman berikut dan dengarkan kalimatnya.',
    lines: [
      {
        speaker: 'A',
        jp: '山田さんは熱があって、元気じゃありません。',
        id: 'Yamada-san sedang demam dan tidak sehat/bugar.',
      },
    ],
    questionJp: '絵と合っていますか。',
    questionId: 'Apakah sesuai dengan gambar?',
    scene: {
      kind: 'person',
      people: [{ avatar: '👨', shirtColor: '#bae6fd', mood: '🤒', accessories: ['🌡️'] }],
    },
    options: ['⭕ 正しい', '❌ ちがう'],
    optionsId: ['Sesuai dengan gambar', 'Tidak sesuai dengan gambar'],
    answerIdx: 0,
    exp: 'Gambar menunjukkan orang dengan ekspresi demam (🤒) dan termometer (🌡️) → Sesuai (⭕).',
    level: 'easy',
  },
  // Stage 8: Kuat, Lemah & Bentuk (action_result)
  {
    mode: 'action_result',
    title: 'Memilih Tas yang Ringan',
    situation: 'Dengarkan percakapan tentang berat barang, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: '大きい荷物は重いですから、小さいかばんだけ持って行きます。',
        id: 'Karena barang besar itu berat, saya hanya membawa tas kecil saja.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '👜', scale: 'sm' }] },
      { kind: 'items', items: [{ icon: '🧳', scale: 'lg' }] },
      { kind: 'items', items: [{ icon: '🧳', scale: 'lg' }, { icon: '👜', scale: 'sm' }] },
      { kind: 'items', items: [{ icon: '📦', scale: 'lg', count: 2 }] },
    ],
    options: ['小さいかばんだけ', '大きい荷物だけ', '両方持つ', '大きい箱2つ'],
    optionsId: ['Hanya tas kecil', 'Hanya koper besar', 'Membawa keduanya', '2 kotak besar'],
    answerIdx: 0,
    exp: '小さいかばんだけ持って行きます = hanya membawa tas kecil (👜).',
    level: 'medium',
  },
  // Stage 9: Menjaga Kebugaran (choose_image)
  {
    mode: 'choose_image',
    title: 'Mencuci Tangan dengan Sabun',
    situation: 'Dengarkan nasihat kesehatan berikut, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: '外から帰ったら、石鹸でよく手を洗いましょう。',
        id: 'Setelah pulang dari luar, ayo cuci tangan bersih-bersih dengan sabun.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '🧼' }, { icon: '🫧' }, { icon: '🙌' }] },
      { kind: 'items', items: [{ icon: '🪥' }, { icon: '🦷' }] },
      { kind: 'items', items: [{ icon: '💊' }, { icon: '💧' }] },
      { kind: 'items', items: [{ icon: '🛌' }, { icon: '🌙' }] },
    ],
    options: ['石鹸で手を洗う', '歯を磨く', '薬を飲む', '早く寝る'],
    optionsId: ['Cuci tangan pakai sabun', 'Gosok gigi', 'Minum obat', 'Tidur cepat'],
    answerIdx: 0,
    exp: '石鹸でよく手を洗いましょう = mencuci tangan dengan sabun (🧼🫧🙌).',
    level: 'easy',
  },
  // Stage 10: Tantangan Akhir Unit 7 (explain_image)
  {
    mode: 'explain_image',
    title: 'Pemeriksaan di Klinik',
    situation: 'Perhatikan gambar wajah tanpa teks ini, lalu dengarkan bagian mana yang diperiksa dokter.',
    lines: [
      {
        speaker: 'A',
        jp: 'のどを見ますから、大きく口を開けてください。',
        id: 'Saya akan memeriksa tenggorokan, jadi tolong buka mulut lebar-lebar.',
      },
    ],
    questionJp: 'どこを開けますか。',
    questionId: 'Membuka bagian mana?',
    scene: {
      kind: 'body',
      mode: 'face',
      spots: [
        { x: 98, y: 96, pin: '①' },
        { x: 176, y: 102, pin: '②' },
        { x: 120, y: 112, pin: '③' },
        { x: 120, y: 136, pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Mata ①', 'Telinga ②', 'Hidung ③', 'Mulut ④'],
    answerIdx: 3,
    exp: '口を開けてください berarti tolong buka mulut (口) → titik nomor ④.',
    level: 'hard',
  },
];
