import type { QuizListeningVisualRaw } from './types';

/**
 * Unit 8: Musim, Alam & Akhir Pekan (10 stages, 1 listening_visual per stage)
 */
export const N5_LV_UNIT_8: QuizListeningVisualRaw[] = [
  // Stage 1: Empat Musim di Jepang (choose_image)
  {
    mode: 'choose_image',
    title: 'Musim Favorit',
    situation: 'Dengarkan musim apa yang disukai pembicara, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: 'どの季節が一番好きですか。',
        id: 'Musim mana yang paling kamu suka?',
      },
      {
        speaker: 'B',
        jp: '春です。桜の花がきれいに咲きますから。',
        id: 'Musim semi. Karena bunga sakura mekar dengan indah.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'weather', sky: 'sunny', tempLevel: 'warm', elements: [{ x: 160, y: 132, icon: '🌸', size: 'lg' }, { x: 96, y: 146, icon: '🌸' }] },
      { kind: 'weather', sky: 'sunny', tempLevel: 'hot', hasSea: true, elements: [{ x: 160, y: 152, icon: '🏖️', size: 'lg' }] },
      { kind: 'weather', sky: 'sunset', tempLevel: 'cool', elements: [{ x: 160, y: 132, icon: '🍁', size: 'lg' }, { x: 96, y: 146, icon: '🍂' }] },
      { kind: 'weather', sky: 'snowy', tempLevel: 'cold', elements: [{ x: 160, y: 136, icon: '⛄', size: 'lg' }] },
    ],
    options: ['春（桜）', '夏（海）', '秋（紅葉）', '冬（雪）'],
    optionsId: ['Musim semi (sakura)', 'Musim panas (laut)', 'Musim gugur (daun merah)', 'Musim dingin (salju)'],
    answerIdx: 0,
    exp: '春です。桜の花がきれいに咲きます = musim semi dengan bunga sakura (🌸).',
    level: 'easy',
  },
  // Stage 2: Cuaca, Hujan & Salju (explain_image)
  {
    mode: 'explain_image',
    title: 'Prakiraan Cuaca Besok',
    situation: 'Lihat 4 simbol cuaca tanpa teks berikut, lalu dengarkan cuaca besok.',
    lines: [
      {
        speaker: 'A',
        jp: '今日は晴れていますが、あしたは雨が降ります。',
        id: 'Hari ini cerah, tetapi besok akan turun hujan.',
      },
    ],
    questionJp: 'あしたの天気はどれですか。',
    questionId: 'Cuaca besok yang mana?',
    scene: {
      kind: 'items',
      items: [
        { icon: '☀️', pin: '①' },
        { icon: '☁️', pin: '②' },
        { icon: '🌧️', pin: '③' },
        { icon: '❄️', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Cerah ①', 'Berawan ②', 'Hujan ③', 'Salju ④'],
    answerIdx: 2,
    exp: 'あしたは雨が降ります = besok turun hujan (🌧️) → nomor ③.',
    level: 'easy',
  },
  // Stage 3: Langit, Matahari & Bintang (verify_image)
  {
    mode: 'verify_image',
    title: 'Cek Langit Malam',
    situation: 'Lihat gambar langit berikut dan dengarkan kalimatnya. Benar atau salah?',
    lines: [
      {
        speaker: 'A',
        jp: '今晩は雲がなくて、星がたくさん見えます。',
        id: 'Malam ini tidak ada awan, banyak bintang yang terlihat.',
      },
    ],
    questionJp: '絵と合っていますか。',
    questionId: 'Apakah sesuai dengan gambar?',
    scene: {
      kind: 'weather',
      sky: 'night',
      elements: [
        { x: 120, y: 46, icon: '⭐', size: 'md' },
        { x: 196, y: 38, icon: '✨', size: 'md' },
        { x: 248, y: 66, icon: '⭐', size: 'sm' },
      ],
    },
    options: ['⭕ 正しい', '❌ ちがう'],
    optionsId: ['Sesuai dengan gambar', 'Tidak sesuai dengan gambar'],
    answerIdx: 0,
    exp: 'Gambar menunjukkan langit malam dengan bulan dan banyak bintang tanpa awan → Sesuai (⭕).',
    level: 'easy',
  },
  // Stage 4: Gunung, Sungai & Laut (action_result)
  {
    mode: 'action_result',
    title: 'Rencana Liburan Akhir Pekan',
    situation: 'Dengarkan perubahan rencana liburan, lalu pilih gambar tujuannya.',
    lines: [
      {
        speaker: 'A',
        jp: '海へ行きたかったですが、遠いので、山へ登ることにしました。',
        id: 'Saya tadinya ingin pergi ke laut, tapi karena jauh, saya memutuskan mendaki gunung.',
      },
    ],
    questionJp: 'どこへ行きますか。',
    questionId: 'Pergi ke mana?',
    optionScenes: [
      { kind: 'weather', sky: 'sunny', hasMountain: true, elements: [{ x: 232, y: 146, icon: '🌲' }] },
      { kind: 'weather', sky: 'sunny', hasSea: true, elements: [{ x: 160, y: 158, icon: '⛵' }] },
      { kind: 'weather', sky: 'sunny', hasRiver: true, elements: [{ x: 90, y: 156, icon: '🎣' }] },
      { kind: 'weather', sky: 'cloudy', elements: [{ x: 160, y: 138, icon: '🏙️', size: 'lg' }] },
    ],
    options: ['山', '海', '川', '町'],
    optionsId: ['Gunung', 'Laut', 'Sungai', 'Kota'],
    answerIdx: 0,
    exp: '山へ登ることにしました = memutuskan mendaki gunung.',
    level: 'medium',
  },
  // Stage 5: Pohon, Bunga & Taman (choose_image)
  {
    mode: 'choose_image',
    title: 'Pemandangan di Taman',
    situation: 'Dengarkan suasana taman berikut, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: '大きい木の下に犬が一匹います。',
        id: 'Di bawah pohon besar ada satu ekor anjing.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      {
        kind: 'spatial',
        backdrop: 'park',
        surface: 'none',
        objects: [
          { x: 160, y: 84, icon: '🌳', size: 'xl' },
          { x: 160, y: 156, icon: '🐶', size: 'lg' },
        ],
      },
      {
        kind: 'spatial',
        backdrop: 'park',
        surface: 'none',
        objects: [
          { x: 160, y: 84, icon: '🌳', size: 'xl' },
          { x: 160, y: 156, icon: '🐱', size: 'lg' },
        ],
      },
      {
        kind: 'spatial',
        backdrop: 'park',
        surface: 'none',
        objects: [
          { x: 160, y: 84, icon: '🌳', size: 'xl' },
          { x: 160, y: 50, icon: '🐦', size: 'md' },
        ],
      },
      {
        kind: 'spatial',
        backdrop: 'park',
        surface: 'none',
        objects: [
          { x: 160, y: 84, icon: '🌳', size: 'xl' },
          { x: 136, y: 156, icon: '🐶' },
          { x: 186, y: 156, icon: '🐶' },
        ],
      },
    ],
    options: ['木の下に犬1匹', '木の下に猫1匹', '木の上に鳥', '木の下に犬2匹'],
    optionsId: ['1 anjing di bawah pohon', '1 kucing di bawah pohon', 'Burung di atas pohon', '2 anjing di bawah pohon'],
    answerIdx: 0,
    exp: '大きい木の下に犬が一匹います = 1 ekor anjing (🐶) di bawah pohon besar (🌳).',
    level: 'easy',
  },
  // Stage 6: Hewan Peliharaan & Burung (explain_image)
  {
    mode: 'explain_image',
    title: 'Hewan di Taman',
    situation: 'Perhatikan gambar taman tanpa teks ini dan dengarkan hewan mana yang sedang terbang.',
    lines: [
      {
        speaker: 'A',
        jp: 'あ、見て！白い鳥が空を飛んでいますよ。',
        id: 'Eh, lihat! Burung putih sedang terbang di langit lho.',
      },
    ],
    questionJp: 'どれですか。',
    questionId: 'Yang mana?',
    scene: {
      kind: 'weather',
      sky: 'sunny',
      elements: [
        { x: 224, y: 54, icon: '🕊️', pin: '①' },
        { x: 90, y: 156, icon: '🐶', pin: '②' },
        { x: 170, y: 158, icon: '🐱', pin: '③' },
        { x: 252, y: 160, icon: '🐢', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Burung ①', 'Anjing ②', 'Kucing ③', 'Kura-kura ④'],
    answerIdx: 0,
    exp: '白い鳥が空を飛んでいます = burung putih (🕊️) yang terbang di langit → nomor ①.',
    level: 'easy',
  },
  // Stage 7: Musik, Lagu & Film (verify_image)
  {
    mode: 'verify_image',
    title: 'Cek Hobi Musik',
    situation: 'Lihat gambar hobi berikut dan dengarkan kalimatnya.',
    lines: [
      {
        speaker: 'A',
        jp: '私の趣味はギターを弾くことです。',
        id: 'Hobi saya adalah bermain gitar.',
      },
    ],
    questionJp: '絵と合っていますか。',
    questionId: 'Apakah sesuai dengan gambar?',
    scene: {
      kind: 'items',
      items: [{ icon: '🎹', scale: 'lg' }, { icon: '🎵', scale: 'md' }],
    },
    options: ['⭕ 正しい', '❌ ちがう'],
    optionsId: ['Sesuai dengan gambar', 'Tidak sesuai dengan gambar'],
    answerIdx: 1,
    exp: 'Audio mengatakan bermain gitar (ギター), sedangkan gambar menunjukkan piano (🎹) → Tidak sesuai (❌).',
    level: 'easy',
  },
  // Stage 8: Hobi & Pesta Santai (action_result)
  {
    mode: 'action_result',
    title: 'Acara Hari Sabtu',
    situation: 'Dengarkan rencana hari Sabtu, lalu pilih gambar kegiatannya.',
    lines: [
      {
        speaker: 'A',
        jp: '土曜日は映画館で映画を見てから、家でパーティーをします。',
        id: 'Hari Sabtu setelah menonton film di bioskop, kami mengadakan pesta di rumah.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'items', items: [{ icon: '🎬' }, { icon: '➡️' }, { icon: '🎉' }] },
      { kind: 'items', items: [{ icon: '🎉' }, { icon: '➡️' }, { icon: '🎬' }] },
      { kind: 'items', items: [{ icon: '🎵' }, { icon: '➡️' }, { icon: '✈️' }] },
      { kind: 'items', items: [{ icon: '📚' }, { icon: '➡️' }, { icon: '🏊' }] },
    ],
    options: ['映画 → パーティー', 'パーティー → 映画', '音楽 → 旅行', '読書 → 水泳'],
    optionsId: ['Nonton film lalu pesta', 'Pesta lalu nonton film', 'Musik lalu wisata', 'Membaca lalu berenang'],
    answerIdx: 0,
    exp: '映画を見てから、パーティーをします = nonton film (🎬) dulu, baru pesta (🎉).',
    level: 'medium',
  },
  // Stage 9: Suasana & Perasaan Hati (choose_image)
  {
    mode: 'choose_image',
    title: 'Cuaca dan Suhu Hari Ini',
    situation: 'Dengarkan kondisi cuaca dan suhu hari ini, lalu pilih gambar yang sesuai.',
    lines: [
      {
        speaker: 'A',
        jp: '今日は雪が降って、とても寒いです。',
        id: 'Hari ini turun salju dan sangat dingin.',
      },
    ],
    questionJp: 'どの絵ですか。',
    questionId: 'Gambar yang mana?',
    optionScenes: [
      { kind: 'weather', sky: 'snowy', tempLevel: 'cold', elements: [{ x: 160, y: 144, icon: '⛄', size: 'lg' }] },
      { kind: 'weather', sky: 'sunny', tempLevel: 'hot', elements: [{ x: 160, y: 144, icon: '🌻', size: 'lg' }] },
      { kind: 'weather', sky: 'rainy', tempLevel: 'cool', elements: [{ x: 160, y: 144, icon: '☂️', size: 'lg' }] },
      { kind: 'weather', sky: 'cloudy', tempLevel: 'warm', elements: [{ x: 160, y: 144, icon: '🌳', size: 'lg' }] },
    ],
    options: ['雪・とても寒い', '晴れ・とても暑い', '雨・涼しい', '曇り・暖かい'],
    optionsId: ['Salju & sangat dingin', 'Cerah & sangat panas', 'Hujan & sejuk', 'Berawan & hangat'],
    answerIdx: 0,
    exp: '雪が降って、とても寒いです = turun salju (❄️⛄) dengan termometer dingin (biru rendah).',
    level: 'easy',
  },
  // Stage 10: Tantangan Akhir Unit 8 (explain_image)
  {
    mode: 'explain_image',
    title: 'Kenangan Liburan',
    situation: 'Lihat 4 foto kenangan tanpa teks berikut, lalu dengarkan tempat mana yang paling menyenangkan.',
    lines: [
      {
        speaker: 'A',
        jp: '旅行はどうでしたか。',
        id: 'Bagaimana liburannya?',
      },
      {
        speaker: 'B',
        jp: 'とても楽しかったです。特にきれいな海が一番素敵でした。',
        id: 'Sangat menyenangkan. Terutama laut yang indah adalah yang paling mengagumkan.',
      },
    ],
    questionJp: '一番素敵だったのはどれですか。',
    questionId: 'Mana yang paling indah/mengagumkan?',
    scene: {
      kind: 'items',
      items: [
        { icon: '🏔️', pin: '①' },
        { icon: '🏖️', pin: '②' },
        { icon: '🏯', pin: '③' },
        { icon: '🎡', pin: '④' },
      ],
    },
    options: ['①', '②', '③', '④'],
    optionsId: ['Gunung ①', 'Laut/Pantai ②', 'Kastil ③', 'Taman hiburan ④'],
    answerIdx: 1,
    exp: 'きれいな海が一番素敵でした = laut yang indah (🏖️) → nomor ②.',
    level: 'hard',
  },
];
