import {
  QUIZ_LEVEL_META,
  type QuizDifficultyLevel,
} from './quiz-types';
import {
  QUIZ_READINGS_BY_TOPIC,
  type QuizReadingParagraph,
  type QuizReadingRaw,
  type QuizReadingSubQuestion,
} from './readings';
import {
  QUIZ_VISUALS_BY_TOPIC,
  type QuizVisualRaw,
  type QuizVisualSpec,
} from './visuals';
import {
  QUIZ_LISTENING_BY_TOPIC,
  type QuizListeningLine,
  type QuizListeningRaw,
} from './listening';
import { QUIZ_LISTENING_V4_BY_TOPIC } from './listening-v4';
import {
  QUIZ_DIALOGS_BY_TOPIC,
  type QuizDialogLine,
  type QuizDialogRaw,
} from './dialogs';

export { QUIZ_LEVEL_META };
export type {
  QuizDifficultyLevel,
  QuizDialogLine,
  QuizDialogRaw,
  QuizReadingParagraph,
  QuizReadingRaw,
  QuizReadingSubQuestion,
  QuizVisualRaw,
  QuizVisualSpec,
  QuizListeningLine,
  QuizListeningRaw,
};

export type QuizQuestionType =
  | 'furigana'
  | 'grammar'
  | 'arrange'
  | 'dialog'
  | 'reading'
  | 'image'
  | 'listening'
  | 'listening_v4';
export type QuizTypeFilter = 'all' | QuizQuestionType;

export type QuizChoiceTuple = [
  promptHtml: string,
  options: string[],
  answerIdx: number,
  fullJp: string,
  artiId: string,
  exp: string,
  level: QuizDifficultyLevel,
];

export type QuizArrangeTuple =
  | [artiId: string, tokens: string[], exp: string, level: QuizDifficultyLevel]
  | [
      artiId: string,
      tokens: string[],
      exp: string,
      level: QuizDifficultyLevel,
      altSentences: string[],
    ];

export interface QuizTopicGroupBase {
  id: string;
  icon: string;
  title: string;
  furigana: QuizChoiceTuple[];
  grammar: QuizChoiceTuple[];
  arrange: QuizArrangeTuple[];
}

export interface QuizTopicGroup extends QuizTopicGroupBase {
  dialog: QuizDialogRaw[];
  reading: QuizReadingRaw[];
  image: QuizVisualRaw[];
  listening: QuizListeningRaw[];
  listeningV4: QuizListeningRaw[];
}

export interface QuizChoiceQuestion {
  uid: string;
  topicId: string;
  topicTitle: string;
  type: 'furigana' | 'grammar';
  level: QuizDifficultyLevel;
  promptHtml: string;
  options: string[];
  answerIdx: number;
  fullJp: string;
  artiId: string;
  exp: string;
}

export interface QuizArrangeQuestion {
  uid: string;
  topicId: string;
  topicTitle: string;
  type: 'arrange';
  level: QuizDifficultyLevel;
  artiId: string;
  tokens: string[];
  fullJp: string;
  validSentences: string[];
  exp: string;
}

export interface QuizDialogQuestion {
  uid: string;
  topicId: string;
  topicTitle: string;
  type: 'dialog';
  level: QuizDifficultyLevel;
  title: string;
  lines: QuizDialogLine[];
  answers: [string, string, string];
  distractors: string[];
  fullJp: string;
  artiId: string;
  exp: string;
}

export interface QuizReadingQuestion {
  uid: string;
  topicId: string;
  topicTitle: string;
  type: 'reading';
  level: QuizDifficultyLevel;
  title: string;
  titleJp: string;
  paragraphs: QuizReadingParagraph[];
  questions: [
    QuizReadingSubQuestion,
    QuizReadingSubQuestion,
    QuizReadingSubQuestion,
  ];
  fullJp: string;
  artiId: string;
  exp: string;
}

export interface QuizImageQuestion {
  uid: string;
  topicId: string;
  topicTitle: string;
  type: 'image';
  level: QuizDifficultyLevel;
  visualTag: string;
  visual: QuizVisualSpec;
  questionJp: string;
  questionId: string;
  options: [string, string, string, string];
  optionsId: [string, string, string, string];
  answerIdx: number;
  fullJp: string;
  artiId: string;
  exp: string;
}

export interface QuizListeningQuestion {
  uid: string;
  topicId: string;
  topicTitle: string;
  type: 'listening' | 'listening_v4';
  level: QuizDifficultyLevel;
  title: string;
  situation: string;
  lines: QuizListeningLine[];
  questionJp: string;
  questionId: string;
  options: [string, string, string, string];
  optionsId: [string, string, string, string];
  answerIdx: number;
  fullJp: string;
  artiId: string;
  exp: string;
}

export type QuizQuestion =
  | QuizChoiceQuestion
  | QuizArrangeQuestion
  | QuizDialogQuestion
  | QuizReadingQuestion
  | QuizImageQuestion
  | QuizListeningQuestion;

export const QUIZ_TYPE_META: Record<QuizQuestionType, { label: string; short: string }> = {
  furigana: { label: '🔤 Tebak Furigana', short: 'Furigana' },
  grammar: { label: '🧩 Tata Bahasa', short: 'Tata Bahasa' },
  arrange: { label: '🧱 Susun Kalimat', short: 'Susun' },
  dialog: { label: '💬 Percakapan', short: 'Percakapan' },
  reading: { label: '📖 Bacaan Cerita', short: 'Cerita' },
  image: { label: '🖼️ Soal Gambar', short: 'Gambar' },
  listening: { label: '🎧 Listening (聴解)', short: 'Listening' },
  listening_v4: {
    label: '🎙️ Listening Baru (Coba Eleven_v4)',
    short: 'Listening v4',
  },
};

const RAW_QUIZ_TOPIC_GROUPS: QuizTopicGroupBase[] = [
  {
    id: 'noun-people',
    icon: '👤',
    title: 'Orang, Keluarga & Profesi',
    furigana: [
      ['<u>両親</u>は 町に 住んでいます。', ['きょうだい', 'かぞく', 'りょうしん', 'ともだち'], 2, '両親は町に住んでいます。', 'Kedua orang tua saya tinggal di kota kecil.', 'Kanji 両親 dibaca りょうしん (ryoushin = kedua orang tua).', 'hard'],
      ['あの <u>男</u>の 人は 会社員です。', ['おんな', 'おとこ', 'おとな', 'こども'], 1, 'あの男の人は会社員です。', 'Laki-laki itu adalah karyawan perusahaan.', 'Kanji 男 dibaca おとこ (otoko = laki-laki).', 'easy'],
      ['<u>女</u>の 人が 歌を 歌っています。', ['おんな', 'おとこ', 'はは', 'あね'], 0, '女の人が歌を歌っています。', 'Perempuan itu sedang menyanyi.', 'Kanji 女 dibaca おんな (onna = perempuan).', 'easy'],
      ['<u>大人</u>の 切符を 二枚 ください。', ['こども', 'おとな', 'ひとり', 'ふたり'], 1, '大人の切符を二枚ください。', 'Tolong dua lembar tiket dewasa.', 'Kanji 大人 dibaca おとな (otona = orang dewasa).', 'medium'],
      ['<u>赤ちゃん</u>が 静かに 寝ています。', ['あかちゃん', 'こども', 'おとうと', 'いもうと'], 0, '赤ちゃんが静かに寝ています。', 'Bayi itu sedang tidur dengan tenang.', 'Kanji 赤ちゃん dibaca あかちゃん (akachan = bayi).', 'medium'],
      ['<u>彼</u>は 英語が 上手です。', ['かのじょ', 'かれ', 'わたし', 'あに'], 1, '彼は英語が上手です。', 'Dia (laki-laki) pandai bahasa Inggris.', 'Kanji 彼 dibaca かれ (kare = dia laki-laki).', 'easy'],
      ['<u>彼女</u>は 大学で 勉強しています。', ['かれ', 'はは', 'かのじょ', 'あね'], 2, '彼女は大学で勉強しています。', 'Dia (perempuan) sedang belajar di universitas.', 'Kanji 彼女 dibaca かのじょ (kanojo = dia perempuan).', 'medium'],
      ['<u>お父さん</u>は 今 家に いますか。', ['おかあさん', 'おにいさん', 'おとうさん', 'おねえさん'], 2, 'お父さんは今家にいますか。', 'Apakah ayahmu ada di rumah sekarang?', 'Kanji お父さん dibaca おとうさん (otousan = ayah orang lain/panggilan).', 'hard'],
      ['<u>お母さん</u>に 手紙を 書きました。', ['おとうさん', 'おかあさん', 'おねえさん', 'おばさん'], 1, 'お母さんに手紙を書きました。', 'Saya menulis surat untuk ibu.', 'Kanji お母さん dibaca おかあさん (okaasan = ibu orang lain/panggilan).', 'hard'],
      ['<u>兄</u>は 毎日 電車で 通います。', ['あに', 'あね', 'おとうと', 'ちち'], 0, '兄は毎日電車で通います。', 'Kakak laki-laki saya pulang-pergi naik kereta setiap hari.', 'Kanji 兄 dibaca あに (ani = kakak laki-laki sendiri).', 'easy'],
      ['<u>姉</u>は デパートで 働いています。', ['はは', 'いもうと', 'あね', 'あに'], 2, '姉はデパートで働いています。', 'Kakak perempuan saya bekerja di department store.', 'Kanji 姉 dibaca あね (ane = kakak perempuan sendiri).', 'easy'],
      ['<u>弟</u>は サッカーが 大好きです。', ['おとうと', 'いもうと', 'あに', 'こども'], 0, '弟はサッカーが大好きです。', 'Adik laki-laki saya sangat suka sepak bola.', 'Kanji 弟 dibaca おとうと (otouto = adik laki-laki).', 'easy'],
      ['<u>妹</u>と 一緒に 買い物しました。', ['あね', 'いもうと', 'おとうと', 'ともだち'], 1, '妹と一緒に買い物しました。', 'Saya berbelanja bersama adik perempuan.', 'Kanji 妹 dibaca いもうと (imouto = adik perempuan).', 'medium'],
      ['<u>兄弟</u>は 何人 いますか。', ['りょうしん', 'かぞく', 'きょうだい', 'ともだち'], 2, '兄弟は何人いますか。', 'Ada berapa saudara kandung?', 'Kanji 兄弟 dibaca きょうだい (kyoudai = saudara kandung).', 'hard'],
      ['この クラスに <u>生徒</u>が 二十人 います。', ['せんせい', 'せいと', 'いしゃ', 'てんいん'], 1, 'このクラスに生徒が二十人います。', 'Di kelas ini ada 20 murid.', 'Kanji 生徒 dibaca せいと (seito = murid).', 'medium'],
      ['<u>学生</u>の 時、よく 図書館へ 行きました。', ['がくせい', 'せんせい', 'せいと', 'かいしゃいん'], 0, '学生の時、よく図書館へ行きました。', 'Saat masih mahasiswa, saya sering pergi ke perpustakaan.', 'Kanji 学生 dibaca がくせい (gakusei = pelajar/mahasiswa).', 'medium'],
      ['<u>会社員</u>の 仕事は 忙しいです。', ['りゅうがくせい', 'けいさつかん', 'かいしゃいん', 'てんいん'], 2, '会社員の仕事は忙しいです。', 'Pekerjaan karyawan perusahaan sibuk.', 'Kanji 会社員 dibaca かいしゃいん (kaishain = karyawan perusahaan).', 'hard'],
      ['<u>警察官</u>に 道を 聞きました。', ['かいしゃいん', 'てんいん', 'いしゃ', 'けいさつかん'], 3, '警察官に道を聞きました。', 'Saya bertanya jalan kepada polisi.', 'Kanji 警察官 dibaca けいさつかん (keisatsukan = polisi).', 'hard'],
      ['<u>店員</u>さんが 笑顔で 挨拶しました。', ['てんいん', 'いしゃ', 'せんせい', 'がくせい'], 0, '店員さんが笑顔で挨拶しました。', 'Pegawai toko menyapa dengan senyuman.', 'Kanji 店員 dibaca てんいん (tenin = pegawai toko).', 'medium'],
      ['あの <u>人</u>の 名前を 知っていますか。', ['おとこ', 'おんな', 'ひと', 'こ'], 2, 'あの人の名前を知っていますか。', 'Apakah kamu tahu nama orang itu?', 'Kanji 人 dibaca ひと (hito = orang).', 'easy'],
      ['<u>外国人</u>の 友達が できました。', ['にほんじん', 'がいこくじん', 'りゅうがくせい', 'かいしゃいん'], 1, '外国人の友達ができました。', 'Saya mendapat teman orang asing.', 'Kanji 外国人 dibaca がいこくじん (gaikokujin = orang asing).', 'hard']
    ],
    grammar: [
      ['おとうとは あね（　　）せが たかいです。', ['から', 'まで', 'より', 'ので'], 2, '弟は姉より背が高いです。', 'Adik laki-laki lebih tinggi daripada kakak perempuan.', 'Pola perbandingan "A lebih ... daripada B" adalah A は B より ～.', 'medium'],
      ['あには まいにち かいしゃ（　　）はたらきます。', ['に', 'で', 'を', 'へ'], 1, '兄は毎日会社で働きます。', 'Kakak laki-laki setiap hari bekerja di perusahaan.', 'Partikel で menandai tempat aktivitas bekerja berlangsung.', 'easy'],
      ['かれは がくせい（　　）。（Bukan）', ['です', 'でした', 'じゃありません', 'います'], 2, '彼は学生じゃありません。', 'Dia bukan pelajar.', 'Bentuk negatif nominal sopan adalah じゃありません.', 'medium'],
      ['わたしは ともだち（　　）あいます。', ['を', 'で', 'に', 'へ'], 2, '私は友達に会います。', 'Saya bertemu teman.', 'Kata kerja 会う (bertemu) selalu memakai partikel に.', 'easy'],
      ['ははは わたしに セーターを（　　）。', ['あげました', 'くれました', 'もらいました', 'かしました'], 1, '母は私にセーターをくれました。', 'Ibu memberi saya sweter.', 'Pemberian dari orang lain kepada pembicara (私に) memakai くれる.', 'hard'],
      ['いしゃに くすりを（　　）。', ['あげました', 'くれました', 'もらいました', 'わたしました'], 2, '医者に薬をもらいました。', 'Saya menerima obat dari dokter.', 'Pola [Pemberi] に [Benda] を もらう menyatakan menerima dari seseorang.', 'hard'],
      ['あねは ピアノを ひく の（　　）すきです。', ['を', 'に', 'で', 'が'], 3, '姉はピアノを弾くのが好きです。', 'Kakak perempuan suka bermain piano.', 'Objek dari 好きです ditandai partikel が.', 'easy'],
      ['こどもたち（　　）こうえんで あそんでいます。', ['を', 'が', 'に', 'へ'], 1, '子供たちが公園で遊んでいます。', 'Anak-anak sedang bermain di taman.', 'Partikel が menandai subjek yang melakukan aksi.', 'easy'],
      ['せんせい、ここを おしえて（　　）。', ['います', 'ください', 'あります', 'なります'], 1, '先生、ここを教えてください。', 'Guru, tolong ajari bagian ini.', 'Permintaan sopan menggunakan bentuk ～て + ください.', 'hard'],
      ['ちちは とても（　　）ひとです。', ['やさしい', 'やさしく', 'やさしいな', 'やさしの'], 0, '父はとても優しい人です。', 'Ayah adalah orang yang sangat baik hati.', 'Kata Sifat い (優しい) langsung diletakkan sebelum kata benda ひと.', 'medium'],
      ['かのじょは まいあさ ろくじに おき（　　）、コーヒーを のみます。', ['て', 'た', 'ない', 'ます'], 0, '彼女は毎朝六時に起きて、コーヒーを飲みます。', 'Dia setiap pagi bangun jam 6 lalu minum kopi.', 'Urutan aksi dihubungkan dengan bentuk ～て (起きて).', 'medium'],
      ['あかちゃんが ねています（　　）、しずかに して ください。', ['が', 'から', 'けれど', 'より'], 1, '赤ちゃんが寝ていますから、静かにしてください。', 'Karena bayi sedang tidur, tolong tenang.', 'Partikel から menyatakan alasan ("karena").', 'hard'],
      ['てんいんさん（　　）この くつの ねだんを ききました。', ['を', 'で', 'に', 'へ'], 2, '店員さんにこの靴の値段を聞きました。', 'Saya bertanya harga sepatu ini kepada pegawai toko.', 'Orang yang ditanyai (聞く = bertanya) ditandai partikel に.', 'easy'],
      ['おとうさんは げんき（　　）か。', ['な', 'の', 'です', 'に'], 2, 'お父さんは元気ですか。', 'Apakah ayahmu sehat?', 'Kalimat tanya sopan kata sifat な memakai ですか.', 'medium'],
      ['りょうしんは らいねん けっこん（　　）いいました。', ['が', 'を', 'と', 'に'], 2, '兄は来年結婚すると言いました。', 'Kakak berkata akan menikah tahun depan.', 'Kutipan ucapan selalu memakai partikel と sebelum 言いました.', 'hard'],
      ['きょうだいの なかで、あにが（　　）おおきいです。', ['いちばん', 'どちら', 'より', 'ほど'], 0, '兄弟の中で、兄が一番大きいです。', 'Di antara saudara kandung, kakak laki-laki paling besar.', 'Superlatif dalam kelompok memakai ～の中で一番.', 'hard'],
      ['かのじょは にほんごが（　　）です。', ['じょうず', 'じょうずな', 'じょうずに', 'じょうずの'], 0, '彼女は日本語が上手です。', 'Dia pandai bahasa Jepang.', 'Sebelum です, Kata Sifat な (上手) tanpa な.', 'medium'],
      ['ともだちと いっしょに えいがを み（　　）。（Mengajak sopan）', ['ますか', 'ませんか', 'ましたか', 'ていますか'], 1, '友達と一緒に映画を見ませんか。', 'Maukah menonton film bersama teman?', '～ませんか dipakai untuk mengajak dengan sopan.', 'medium'],
      ['いもうとは まだ こども（　　）。', ['です', 'ます', 'います', 'あります'], 0, '妹はまだ子供です。', 'Adik perempuan saya masih anak-anak.', 'Kata benda di akhir kalimat sopan ditutup dengan です.', 'easy'],
      ['やまださんは わたしに てつだって（　　）。', ['あげました', 'くれました', 'もらいました', 'しました'], 1, '山田さんは私に手伝ってくれました。', 'Yamada membantu saya.', 'Saat orang lain melakukan kebaikan untuk pembicara (私), gunakan ～てくれました.', 'hard'],
      ['おとなも こども（　　）たのしく あそべます。', ['は', 'が', 'も', 'を'], 2, '大人も子供も楽しく遊べます。', 'Baik orang dewasa maupun anak-anak bisa bermain dengan senang.', 'Pola Aも Bも menyatakan "baik A maupun B".', 'easy']
    ],
    arrange: [
      ['Saya pergi ke sekolah bersama teman.', ['私は', '友達', 'と', '学校へ', '行きます。'], 'Urutan alami: Subjek は + Partner と + Tujuan へ + Kata Kerja.', 'medium'],
      ['Dia (perempuan) bukan pelajar.', ['彼女は', '学生', 'じゃ', 'ありません。'], 'Negatif nominal sopan memakai じゃありません.', 'medium'],
      ['Kakak perempuan bekerja di bank.', ['姉は', '銀行', 'で', '働いています。'], 'Tempat bekerja ditandai partikel で.', 'medium'],
      ['Bayi itu sedang tidur di kamar.', ['赤ちゃんが', '部屋で', '寝て', 'います。'], 'Sedang berlangsung memakai bentuk ～ています.', 'medium'],
      ['Saya bertanya jalan kepada polisi.', ['警察官', 'に', '道を', '聞きました。'], 'Orang yang ditanyai memakai に, objek 道を.', 'easy'],
      ['Keluarga saya berempat.', ['私の', '家族は', '四人', 'です。'], 'Jumlah anggota keluarga: 家族は四人です.', 'easy'],
      ['Kakak laki-laki saya punya dua teman.', ['兄は', '友達が', '二人', 'います。'], 'Keberadaan orang memakai が + jumlah + います.', 'medium'],
      ['Saya menerima surat dari ibu.', ['母', 'に', '手紙を', 'もらいました。'], 'Pola menerima: [Pemberi] に [Benda] を もらいました.', 'hard'],
      ['Adik laki-laki saya suka sepak bola.', ['弟は', 'サッカー', 'が', '好きです。'], 'Objek 好きです memakai partikel が.', 'easy'],
      ['Pegawai toko itu sangat ramah.', ['あの', '店員さんは', 'とても', '親切です。'], 'あの diikuti 店員さん, lalu とても親切です.', 'easy'],
      ['Saya bertemu dokter di rumah sakit.', ['病院で', '医者', 'に', '会いました。'], 'Tempat memakai で, orang yang ditemui memakai に.', 'easy'],
      ['Pelajar asing itu pandai bahasa Jepang.', ['あの', '留学生は', '日本語が', '上手です。'], 'Bahasa yang dikuasai memakai が上手です.', 'hard'],
      ['Kedua orang tua saya tinggal di desa.', ['両親は', '村', 'に', '住んでいます。'], 'Tempat tinggal memakai に住んでいます.', 'medium'],
      ['Kakak saya memberi saya buku.', ['兄は', '私に', '本を', 'くれました。'], 'Memberi kepada saya memakai くれました.', 'hard'],
      ['Guru sedang mengajar di ruang kelas.', ['先生は', '教室で', '教えて', 'います。'], 'Tempat mengajar 教室で + 教えています.', 'medium'],
      ['Dia (laki-laki) adalah mahasiswa universitas.', ['彼は', '大学の', '学生', 'です。'], '大学の学生 berarti mahasiswa universitas.', 'easy'],
      ['Anak-anak sedang bermain di taman.', ['子供たちが', '公園で', '遊んで', 'います。'], 'Subjek 子供たちが + tempat 公園で + 遊んでいます.', 'hard'],
      ['Saya membantu ibu di dapur.', ['台所で', '母', 'を', '手伝います。'], 'Tempat 台所で + objek 母を + 手伝います.', 'hard'],
      ['Di kelas ini ada sepuluh murid.', ['この教室に', '生徒が', '十人', 'います。'], 'Keberadaan murid memakai に + が + jumlah + います.', 'hard'],
      ['Ayah saya lebih sibuk daripada ibu.', ['父は', '母', 'より', '忙しいです。'], 'Perbandingan: Aは Bより [Kata Sifat] です.', 'hard'],
      ['Orang itu adalah kakak laki-laki Yamada.', ['あの人は', '山田さんの', 'お兄さん', 'です。'], '山田さんのお兄さん berarti kakak laki-lakinya Yamada.', 'easy']
    ]
  },
  {
    id: 'noun-time',
    icon: '📅',
    title: 'Waktu, Kalender & Musim',
    furigana: [
      ['<u>午前</u>九時に 会社へ 行きます。', ['ごご', 'ごぜん', 'じかん', 'ゆうがた'], 1, '午前九時に会社へ行きます。', 'Pergi ke perusahaan jam 9 pagi.', 'Kanji 午前 dibaca ごぜん (gozen = pagi / AM).', 'medium'],
      ['<u>時間</u>が ありませんから、急ぎます。', ['じかん', 'とけい', 'いま', 'やすみ'], 0, '時間がありませんから、急ぎます。', 'Karena tidak ada waktu, saya terburu-buru.', 'Kanji 時間 dibaca じかん (jikan = waktu).', 'easy'],
      ['<u>今</u>、何時ですか。', ['きょう', 'いま', 'あさ', 'ひる'], 1, '今、何時ですか。', 'Sekarang jam berapa?', 'Kanji 今 dibaca いま (ima = sekarang).', 'easy'],
      ['<u>朝</u>、パンと 卵を 食べます。', ['ひる', 'よる', 'あさ', 'ゆうがた'], 2, '朝、パンと卵を食べます。', 'Pagi hari saya makan roti dan telur.', 'Kanji 朝 dibaca あさ (asa = pagi).', 'easy'],
      ['<u>昼</u>に 友達と 会います。', ['あさ', 'ひる', 'ばん', 'ごぜん'], 1, '昼に友達と会います。', 'Siang hari saya bertemu teman.', 'Kanji 昼 dibaca ひる (hiru = siang).', 'easy'],
      ['<u>夕方</u>に 空が 赤く なりました。', ['ごぜん', 'ごご', 'ゆうがた', 'まいばん'], 2, '夕方に空が赤くなりました。', 'Sore hari langit menjadi merah.', 'Kanji 夕方 dibaca ゆうがた (yuugata = sore).', 'medium'],
      ['<u>夜</u>、静かに 本を 読みます。', ['あさ', 'ひる', 'よる', 'はる'], 2, '夜、静かに本を読みます。', 'Malam hari saya membaca buku dengan tenang.', 'Kanji 夜 dibaca よる (yoru = malam).', 'easy'],
      ['<u>午後</u>三時に 会議が あります。', ['ごぜん', 'ごご', 'ゆうがた', 'じかん'], 1, '午後三時に会議があります。', 'Jam 3 siang ada rapat.', 'Kanji 午後 dibaca ごご (gogo = siang/sore / PM).', 'medium'],
      ['<u>毎朝</u> 公園を 走ります。', ['まいにち', 'まいばん', 'まいあさ', 'まいしゅう'], 2, '毎朝公園を走ります。', 'Setiap pagi saya berlari di taman.', 'Kanji 毎朝 dibaca まいあさ (maiasa = setiap pagi).', 'medium'],
      ['<u>毎晩</u> 十時に 寝ます。', ['まいあさ', 'まいばん', 'まいとし', 'まいつき'], 1, '毎晩十時に寝ます。', 'Setiap malam saya tidur jam 10.', 'Kanji 毎晩 dibaca まいばん (maiban = setiap malam).', 'medium'],
      ['<u>毎月</u> 両親に 電話します。', ['まいしゅう', 'まいつき', 'まいとし', 'まいにち'], 1, '毎月両親に電話します。', 'Setiap bulan saya menelepon orang tua.', 'Kanji 毎月 dibaca まいつき (maitsuki = setiap bulan).', 'hard'],
      ['<u>毎年</u> 夏に 海へ 行きます。', ['まいしゅう', 'まいつき', 'まいとし', 'ことし'], 2, '毎年夏に海へ行きます。', 'Setiap tahun di musim panas pergi ke laut.', 'Kanji 毎年 dibaca まいとし (maitoshi = setiap tahun).', 'hard'],
      ['<u>今週</u>の 金曜日に テストが あります。', ['せんしゅう', 'こんしゅう', 'らいしゅう', 'まいしゅう'], 1, '今週の金曜日にテストがあります。', 'Hari Jumat minggu ini ada ujian.', 'Kanji 今週 dibaca こんしゅう (konshuu = minggu ini).', 'hard'],
      ['<u>先週</u>、新しい 靴を 買いました。', ['せんしゅう', 'こんしゅう', 'らいしゅう', 'せんげつ'], 0, '先週、新しい靴を買いました。', 'Minggu lalu saya membeli sepatu baru.', 'Kanji 先週 dibaca せんしゅう (senshuu = minggu lalu).', 'hard'],
      ['<u>来週</u>、東京へ 出張します。', ['せんしゅう', 'こんしゅう', 'らいしゅう', 'らいげつ'], 2, '来週、東京へ出張します。', 'Minggu depan saya dinas ke Tokyo.', 'Kanji 来週 dibaca らいしゅう (raishuu = minggu depan).', 'hard'],
      ['<u>今月</u>は とても 忙しいです。', ['せんげつ', 'こんげつ', 'らいげつ', 'ことし'], 1, '今月はとても忙しいです。', 'Bulan ini sangat sibuk.', 'Kanji 今月 dibaca こんげつ (kongetsu = bulan ini).', 'medium'],
      ['<u>先月</u>、新しい 部屋に 引っ越しました。', ['せんげつ', 'こんげつ', 'らいげつ', 'きょねん'], 0, '先月、新しい部屋に引っ越しました。', 'Bulan lalu saya pindah ke kamar baru.', 'Kanji 先月 dibaca せんげつ (sengetsu = bulan lalu).', 'hard'],
      ['<u>今年</u>は 日本語を 頑張ります。', ['きょねん', 'ことし', 'らいねん', 'こんげつ'], 1, '今年は日本語を頑張ります。', 'Tahun ini saya semangat belajar bahasa Jepang.', 'Kanji 今年 dibaca ことし (kotoshi = tahun ini).', 'hard'],
      ['<u>週末</u>は 家で ゆっくり 休みます。', ['やすみ', 'しゅうまつ', 'きせつ', 'まいしゅう'], 1, '週末は家でゆっくり休みます。', 'Akhir pekan saya istirahat santai di rumah.', 'Kanji 週末 dibaca しゅうまつ (shuumatsu = akhir pekan).', 'medium'],
      ['日本の <u>秋</u>は 涼しいです。', ['はる', 'なつ', 'あき', 'ふゆ'], 2, '日本の秋は涼しいです。', 'Musim gugur di Jepang sejuk.', 'Kanji 秋 dibaca あき (aki = musim gugur).', 'easy'],
      ['<u>冬</u>は 毎日 とても 寒いです。', ['はる', 'なつ', 'あき', 'ふゆ'], 3, '冬は毎日とても寒いです。', 'Musim dingin setiap hari sangat dingin.', 'Kanji 冬 dibaca ふゆ (fuyu = musim dingin).', 'easy']
    ],
    grammar: [
      ['あしたは やすみですから、はやく おき（　　）いいです。', ['ないで', 'なくても', 'ては', 'てから'], 1, '明日は休みですから、早く起きなくてもいいです。', 'Karena besok libur, tidak perlu bangun cepat.', 'Pola "tidak perlu/tidak harus" adalah ～なくてもいいです.', 'hard'],
      ['まいばん 十一じ（　　）ねます。', ['を', 'で', 'に', 'へ'], 2, '毎晩十一時に寝ます。', 'Setiap malam tidur jam 11.', 'Waktu spesifik (jam) ditandai dengan partikel に.', 'easy'],
      ['きのうは とても あつ（　　）です。', ['い', 'かった', 'くなかった', 'でした'], 1, '昨日はとても暑かったです。', 'Kemarin sangat panas.', 'Bentuk lampau positif Kata Sifat い: 暑い → 暑かったです.', 'easy'],
      ['しゅうまつは 本を よんだり、テレビを み（　　）します。', ['て', 'たり', 'ながら', 'から'], 1, '週末は本を読んだり、テレビを見たりします。', 'Akhir pekan membaca buku, menonton TV, dll.', 'Pasangan ～たり adalah ～たりします.', 'medium'],
      ['らいげつ くにへ かえる（　　）です。', ['こと', 'つもり', 'ほう', 'とき'], 1, '来月国へ帰るつもりです。', 'Bulan depan berencana pulang ke negara asal.', 'Bentuk kamus + つもりです menyatakan rencana/niat.', 'hard'],
      ['あさごはんを たべた（　　）、はを みがきます。', ['まえに', 'あとで', 'ながら', 'より'], 1, '朝ご飯を食べたあとで、歯を磨きます。', 'Setelah sarapan, menggosok gigi.', 'Kata kerja bentuk ～た (食べた) + あとで berarti "setelah".', 'hard'],
      ['いま なんじです（　　）。', ['ね', 'よ', 'か', 'の'], 2, '今何時ですか。', 'Sekarang jam berapa?', 'Kalimat tanya diakhiri partikel か.', 'easy'],
      ['きょねんの ふゆは あまり さむく（　　）。', ['ありました', 'ありませんでした', 'でした', 'じゃありません'], 1, '去年の冬はあまり寒くありませんでした。', 'Musim dingin tahun lalu tidak terlalu dingin.', 'Bentuk lampau negatif Kata Sifat い: 寒くありませんでした.', 'medium'],
      ['はる（　　）あきと どちらが すきですか。', ['に', 'で', 'と', 'を'], 2, '春と秋とどちらが好きですか。', 'Antara musim semi dan musim gugur, mana yang lebih suka?', 'Pola tanya perbandingan dua hal: Aと Bと どちらが.', 'hard'],
      ['ごご 三じ（　　）ここへ きて ください。', ['まで', 'までに', 'から', 'より'], 1, '午後三時までにここへ来てください。', 'Tolong datang ke sini paling lambat jam 3 sore.', 'までに menyatakan batas waktu ("paling lambat ...").', 'medium'],
      ['まいにち にほんごを 二じかん（　　）べんきょうします。', ['ごろ', 'ぐらい', 'から', 'まで'], 1, '毎日日本語を二時間ぐらい勉強します。', 'Setiap hari belajar bahasa Jepang sekitar 2 jam.', 'Untuk durasi ("sekitar/kira-kira"), gunakan ぐらい (sedangkan ごろ untuk titik jam).', 'easy'],
      ['まいあさ 七じ（　　）いえを でます。', ['ごろ', 'ぐらい', 'より', 'だけ'], 0, '毎朝七時ごろ家を出ます。', 'Setiap pagi keluar rumah sekitar jam 7.', 'Untuk perkiraan titik waktu (jam 7), gunakan ごろ.', 'easy'],
      ['ことしは いそがしい（　　）、りょこうへ いけません。', ['が', 'ので', 'けれど', 'より'], 1, '今年は忙しいので、旅行へ行けません。', 'Karena tahun ini sibuk, tidak bisa pergi berwisata.', 'ので menyatakan alasan ("karena").', 'hard'],
      ['せんしゅうの にちようびは ひま（　　）。', ['です', 'でした', 'かった', 'ます'], 1, '先週の日曜日は暇でした。', 'Hari Minggu minggu lalu senggang.', 'Bentuk lampau Kata Sifat な (暇) adalah 暇でした.', 'medium'],
      ['もう よる おそいです（　　）、かえりましょう。', ['が', 'から', 'けれど', 'より'], 1, 'もう夜遅いですから、帰りましょう。', 'Karena malam sudah larut, ayo pulang.', 'から menghubungkan alasan dengan ajakan 帰りましょう.', 'hard'],
      ['らいしゅう テストが ある（　　）おもいます。', ['が', 'を', 'と', 'に'], 2, '来週テストがあると思います。', 'Menurut saya minggu depan ada ujian.', 'Bentuk biasa + と思います menyatakan pendapat/dugaan.', 'medium'],
      ['まいとし なつやすみに うみへ（　　）。', ['いきます', 'いきました', 'いっています', 'いって'], 0, '毎年夏休みに海へ行きます。', 'Setiap tahun saat libur musim panas pergi ke laut.', 'Kebiasaan rutin (毎年) memakai bentuk sopan sekarang ～ます.', 'easy'],
      ['じかんが あります（　　）、ゆっくり たべましょう。', ['が', 'から', 'けれど', 'より'], 1, '時間がありますから、ゆっくり食べましょう。', 'Karena ada waktu, ayo makan dengan santai.', 'から menyatakan sebab ("karena ada waktu").', 'hard'],
      ['あきに なって、すずしく（　　）。', ['しました', 'なりました', 'いました', 'ありました'], 1, '秋になって、涼しくなりました。', 'Masuk musim gugur, menjadi sejuk.', 'Perubahan alami Kata Sifat い: 涼しく + なりました.', 'medium'],
      ['きのうは やすみ（　　）。（Bukan）', ['じゃありません', 'じゃありませんでした', 'ありません', 'いませんでした'], 1, '昨日は休みじゃありませんでした。', 'Kemarin bukan hari libur.', 'Lampau negatif nominal sopan adalah じゃありませんでした.', 'medium'],
      ['あさっての ごぜん（　　）ひまですか。', ['は', 'を', 'で', 'へ'], 0, 'あさっての午前は暇ですか。', 'Apakah lusa pagi senggang?', 'Partikel は menandai topik waktu yang ditanyakan.', 'easy']
    ],
    arrange: [
      ['Minggu lalu saya pergi ke laut.', ['先週', '海', 'へ', '行き', 'ました。'], 'Karena 先週 (minggu lalu), gunakan bentuk lampau 行きました.', 'medium'],
      ['Sekarang jam berapa?', ['今、', '何時', 'です', 'か。'], 'Kalimat tanya jam: 今、何時ですか.', 'medium'],
      ['Besok adalah hari libur.', ['明日', 'は', '休み', 'です。'], 'Kalimat nominal sederhana: 明日は休みです.', 'easy'],
      ['Setiap malam saya tidur jam 10.', ['毎晩', '10時', 'に', '寝ます。'], 'Jam spesifik diikuti partikel に sebelum 寝ます.', 'medium'],
      ['Bulan depan saya berencana pulang ke negara asal.', ['来月', '国へ', '帰る', 'つもりです。'], 'Bentuk kamus 帰る + つもりです menyatakan rencana.', 'hard'],
      ['Musim dingin tahun lalu sangat dingin.', ['去年の', '冬は', 'とても', '寒かったです。'], 'Lampau Kata Sifat い: 寒い → 寒かったです.', 'easy'],
      ['Setiap pagi saya berlari di taman.', ['毎朝', '公園', 'を', '走ります。'], 'Area lari (公園) diikuti を走ります.', 'easy'],
      ['Saya minum kopi setelah makan siang.', ['昼ご飯の', 'あとで', 'コーヒーを', '飲みます。'], 'Kata benda + のあとで berarti "setelah".', 'hard'],
      ['Saat senggang, saya membaca buku.', ['暇な', 'とき、', '本を', '読みます。'], 'Kata Sifat な (暇) memakai な sebelum とき.', 'medium'],
      ['Karena besok sibuk, saya tidak pergi.', ['明日は', '忙しいので、', '行き', 'ません。'], '忙しいので (karena sibuk) + 行きません.', 'hard'],
      ['Antara musim semi dan musim gugur, mana yang lebih suka?', ['春と', '秋と', 'どちらが', '好きですか。'], 'Perbandingan dua hal: Aと Bと どちらが好きですか.', 'hard', ['秋と春とどちらが好きですか。']],
      ['Sebaiknya cepat tidur.', ['早く', '寝た', 'ほうが', 'いいです。'], 'Pola saran: bentuk ～た (寝た) + ほうがいいです.', 'hard'],
      ['Setiap tahun pergi ke gunung saat musim panas.', ['毎年', '夏に', '山へ', '行きます。'], '毎年 + 夏に + 山へ行きます.', 'easy'],
      ['Sore hari langit menjadi gelap.', ['夕方に', '空が', '暗く', 'なりました。'], '暗くなりました menyatakan perubahan menjadi gelap.', 'easy'],
      ['Minggu ini tidak perlu datang ke sekolah.', ['今週は', '学校へ', '来なくても', 'いいです。'], '来なくてもいいです berarti "tidak perlu datang".', 'hard'],
      ['Bulan lalu saya membeli komputer baru.', ['先月', '新しい', 'パソコンを', '買いました。'], '先月 (bulan lalu) menggunakan lampau 買いました.', 'easy'],
      ['Jam 3 siang ada kelas bahasa Jepang.', ['午後3時に', '日本語の', '授業が', 'あります。'], 'Jam 3 sore 午後3時に + 日本語の授業があります.', 'medium'],
      ['Kemarin bukan hari Minggu.', ['昨日は', '日曜日', 'じゃ', 'ありませんでした。'], 'Lampau negatif nominal: じゃありませんでした.', 'medium'],
      ['Setiap bulan saya menelepon orang tua.', ['毎月', '両親', 'に', '電話します。'], 'Penerima telepon ditandai partikel に.', 'easy'],
      ['Saya membaca koran sebelum bekerja.', ['仕事の', 'まえに', '新聞を', '読みます。'], 'Kata benda + のまえに berarti "sebelum".', 'hard'],
      ['Tahun ini saya ingin pergi ke Jepang.', ['今年', '日本へ', '行きたい', 'です。'], 'Keinginan pergi memakai 行きたいです.', 'medium']
    ]
  },
  {
    id: 'noun-place',
    icon: '🏫',
    title: 'Tempat & Bangunan',
    furigana: [
      ['<u>外国</u>へ 旅行したいです。', ['くに', 'まち', 'むら', 'がいこく'], 3, '外国へ旅行したいです。', 'Ingin berwisata ke luar negeri.', 'Kanji 外国 dibaca がいこく (gaikoku = luar negeri).', 'medium'],
      ['この <u>場所</u>は とても 静かです。', ['ばしょ', 'まち', 'にわ', 'へや'], 0, 'この場所はとても静かです。', 'Tempat ini sangat tenang.', 'Kanji 場所 dibaca ばしょ (basho = tempat).', 'medium'],
      ['<u>家</u>の 前に 大きい 木が あります。', ['いえ', 'へや', 'みせ', 'えき'], 0, '家の前に大きい木があります。', 'Di depan rumah ada pohon besar.', 'Kanji 家 dibaca いえ (ie = rumah).', 'medium'],
      ['私の <u>部屋</u>は 二階に あります。', ['だいどころ', 'げんかん', 'へや', 'にわ'], 2, '私の部屋は二階にあります。', 'Kamar saya ada di lantai dua.', 'Kanji 部屋 dibaca へや (heya = kamar/ruangan).', 'hard'],
      ['<u>お手洗い</u>は あそこです。', ['おふろ', 'おてあらい', 'げんかん', 'だいどころ'], 1, 'お手洗いはあそこです。', 'Toilet ada di sebelah sana.', 'Kanji お手洗い dibaca おてあらい (otearai = toilet).', 'hard'],
      ['毎晩 <u>お風呂</u>に 入ります。', ['おてあらい', 'おふろ', 'へや', 'にわ'], 1, '毎晩お風呂に入ります。', 'Setiap malam saya mandi berendam.', 'Kanji お風呂 dibaca おふろ (ofuro = kamar mandi/bak mandi).', 'medium'],
      ['<u>庭</u>で 犬が 遊んでいます。', ['にわ', 'みち', 'はし', 'かど'], 0, '庭で犬が遊んでいます。', 'Anjing sedang bermain di halaman rumah.', 'Kanji 庭 dibaca にわ (niwa = halaman/taman rumah).', 'easy'],
      ['<u>学校</u>まで 歩いて 十分です。', ['だいがく', 'がっこう', 'かいしゃ', 'ぎんこう'], 1, '学校まで歩いて十分です。', 'Sampai sekolah 10 menit jalan kaki.', 'Kanji 学校 dibaca がっこう (gakkou = sekolah).', 'hard'],
      ['<u>教室</u>に 学生が います。', ['きょうしつ', 'としょかん', 'がっこう', 'びょういん'], 0, '教室に学生がいます。', 'Di ruang kelas ada pelajar.', 'Kanji 教室 dibaca きょうしつ (kyoushitsu = ruang kelas).', 'medium'],
      ['兄は 東京の <u>大学</u>に 通っています。', ['がっこう', 'だいがく', 'かいしゃ', 'くうこう'], 1, '兄は東京の大学に通っています。', 'Kakak saya kuliah di universitas di Tokyo.', 'Kanji 大学 dibaca だいがく (daigaku = universitas).', 'hard'],
      ['父の <u>会社</u>は 駅の 近くです。', ['かいしゃ', 'ぎんこう', 'こうばん', 'びょういん'], 0, '父の会社は駅の近くです。', 'Perusahaan ayah dekat stasiun.', 'Kanji 会社 dibaca かいしゃ (kaisha = perusahaan).', 'medium'],
      ['<u>駅</u>で 友達を 待ちます。', ['みせ', 'えき', 'はし', 'まち'], 1, '駅で友達を待ちます。', 'Menunggu teman di stasiun.', 'Kanji 駅 dibaca えき (eki = stasiun).', 'easy'],
      ['<u>公園</u>で 桜を 見ました。', ['こうばん', 'こうえん', 'くうこう', 'びょういん'], 1, '公園で桜を見ました。', 'Melihat sakura di taman.', 'Kanji 公園 dibaca こうえん (kouen = taman).', 'hard'],
      ['あの <u>店</u>の パンは 美味しいです。', ['みせ', 'いえ', 'えき', 'まち'], 0, 'あの店のパンは美味しいです。', 'Roti di toko itu enak.', 'Kanji 店 dibaca みせ (mise = toko).', 'easy'],
      ['<u>映画館</u>で 新しい 映画を 見ました。', ['としょかん', 'えいがかん', 'きっさてん', 'ゆうびんきょく'], 1, '映画館で新しい映画を見ました。', 'Menonton film baru di bioskop.', 'Kanji 映画館 dibaca えいがかん (eigakan = bioskop).', 'hard'],
      ['<u>交番</u>は 駅の 前に あります。', ['こうえん', 'こうさてん', 'こうばん', 'ぎんこう'], 2, '交番は駅の前にあります。', 'Pos polisi ada di depan stasiun.', 'Kanji 交番 dibaca こうばん (kouban = pos polisi).', 'hard'],
      ['大きい <u>橋</u>を 渡りました。', ['みち', 'かど', 'はし', 'むら'], 2, '大きい橋を渡りました。', 'Saya menyeberangi jembatan besar.', 'Kanji 橋 dibaca はし (hashi = jembatan).', 'easy'],
      ['この <u>道</u>を 真っ直ぐ 行って ください。', ['みち', 'はし', 'かど', 'まち'], 0, 'この道を真っ直ぐ行ってください。', 'Tolong jalan lurus di jalan ini.', 'Kanji 道 dibaca みち (michi = jalan).', 'medium'],
      ['次の <u>角</u>を 左に 曲がります。', ['はし', 'みち', 'かど', 'えき'], 2, '次の角を左に曲がります。', 'Belok kiri di pojok jalan berikutnya.', 'Kanji 角 dibaca かど (kado = sudut/pojok jalan).', 'easy'],
      ['私の <u>国</u>は インドネシアです。', ['まち', 'むら', 'くに', 'がいこく'], 2, '私の国はインドネシアです。', 'Negara saya adalah Indonesia.', 'Kanji 国 dibaca くに (kuni = negara).', 'easy'],
      ['この <u>村</u>は 山に 囲まれています。', ['まち', 'むら', 'くに', 'にわ'], 1, 'この村は山に囲まれています。', 'Desa ini dikelilingi gunung.', 'Kanji 村 dibaca むら (mura = desa).', 'easy']
    ],
    grammar: [
      ['えいがかんへ えいがを み（　　）いきます。', ['で', 'を', 'に', 'が'], 2, '映画館へ映画を見に行きます。', 'Pergi ke bioskop untuk menonton film.', 'Bentuk akar ます (見) + に + 行きます menyatakan tujuan pergi.', 'easy'],
      ['レストラン（　　）ばんごはんを たべました。', ['に', 'で', 'へ', 'を'], 1, 'レストランで晩ご飯を食べました。', 'Makan malam di restoran.', 'Tempat aktivitas makan ditandai partikel で.', 'easy'],
      ['（　　）は としょかんです。しずかに して ください。', ['これ', 'この', 'ここ', 'どれ'], 2, 'ここは図書館です。静かにしてください。', 'Di sini perpustakaan. Tolong tenang.', 'Kata tunjuk tempat ("di sini") adalah ここ.', 'hard'],
      ['えきの まえに タクシーが（　　）。', ['います', 'あります', 'します', 'いきます'], 1, '駅の前にタクシーがあります。', 'Di depan stasiun ada taksi.', 'Taksi adalah benda mati sehingga memakai あります.', 'hard'],
      ['きっさてん（　　）ともだちと はなしました。', ['に', 'へ', 'で', 'を'], 2, '喫茶店で友達と話しました。', 'Berbicara dengan teman di kafe.', 'Aktivitas berbicara di kafe memakai partikel で.', 'easy'],
      ['この まちは とても（　　）です。', ['にぎやか', 'にぎやかな', 'にぎやかに', 'にぎやかの'], 0, 'この町はとても賑やかです。', 'Kota ini sangat ramai.', 'Sebelum です, Kata Sifat な (賑やか) tanpa な.', 'hard'],
      ['へやを きれいに（　　）ました。', ['なり', 'し', 'あり', 'い'], 1, '部屋をきれいにしました。', 'Saya membersihkan (membuat bersih) kamar.', 'Membuat jadi bersih secara sengaja memakai ～にしました.', 'easy'],
      ['その みち（　　）まっすぐ いって ください。', ['に', 'で', 'を', 'へ'], 2, 'その道を真っ直ぐ行ってください。', 'Tolong jalan lurus menyusuri jalan itu.', 'Jalan yang dilalui (行く/歩く) memakai partikel を.', 'medium'],
      ['おふろ（　　）はいってから、ねます。', ['を', 'で', 'に', 'へ'], 2, 'お風呂に入ってから、寝ます。', 'Tidur setelah masuk bak mandi.', 'Kata kerja 入る (masuk) memakai partikel に.', 'hard'],
      ['びょういんへ（　　）なければ なりません。', ['いき', 'いか', 'いっ', 'いく'], 1, '病院へ行かなければなりません。', 'Harus pergi ke rumah sakit.', 'Pola kewajiban memakai bentuk ～ない (行かない → 行かなければ).', 'hard'],
      ['としょかんの ほんを かり（　　）いきます。', ['で', 'を', 'に', 'が'], 2, '図書館の本を借りに行きます。', 'Pergi untuk meminjam buku perpustakaan.', 'Tujuan pergi: bentuk akar ます (借り) + に + 行きます.', 'easy'],
      ['この ホテルは ゆうめい（　　）、とても きれいです。', ['で', 'て', 'な', 'に'], 0, 'このホテルは有名で、とてもきれいです。', 'Hotel ini terkenal dan sangat bersih.', 'Menghubungkan Kata Sifat な (有名) memakai で.', 'medium'],
      ['スーパーは よる 十じ（　　）あいています。', ['から', 'まで', 'より', 'ので'], 1, 'スーパーは夜十時まで開いています。', 'Supermarket buka sampai jam 10 malam.', 'Partikel まで berarti "sampai".', 'medium'],
      ['こうえんで しゃしんを とって（　　）いいですか。', ['は', 'が', 'も', 'を'], 2, '公園で写真を撮ってもいいですか。', 'Bolehkah mengambil foto di taman?', 'Meminta izin menggunakan ～てもいいですか.', 'hard'],
      ['くうこうは ここから とても（　　）です。', ['とおい', 'とおく', 'とおいな', 'とおいの'], 0, '空港はここからとても遠いです。', 'Bandara sangat jauh dari sini.', 'Kata Sifat い di akhir kalimat sopan tetap 遠いです.', 'medium'],
      ['ゆうびんきょくは ぎんこうと ほんやの（　　）に あります。', ['なか', 'うえ', 'あいだ', 'そと'], 2, '郵便局は銀行と本屋の間にあります。', 'Kantor pos ada di antara bank dan toko buku.', 'Pola "di antara A dan B" adalah AとBの間に.', 'hard'],
      ['あそこ（　　）デパートが あります。', ['を', 'で', 'に', 'へ'], 2, 'あそこにデパートがあります。', 'Di sana ada department store.', 'Lokasi keberadaan benda (あります) ditandai partikel に.', 'medium'],
      ['だいがくの まえで バス（　　）おります。', ['に', 'で', 'を', 'へ'], 2, '大学の前でバスを降ります。', 'Turun bus di depan universitas.', 'Turun dari kendaraan (降りる) memakai partikel を.', 'easy'],
      ['まいにち へやを そうじ（　　）います。', ['して', 'し', 'する', 'した'], 0, '毎日部屋を掃除しています。', 'Setiap hari membersihkan kamar.', 'Kebiasaan berulang / sedang berlangsung memakai ～ています.', 'medium'],
      ['この へやは ひろい（　　）、あかるいです。', ['が', 'し', 'の', 'に'], 1, 'この部屋は広いし、明るいです。', 'Kamar ini sudah luas, terang lagi.', 'Pola ～し menghubungkan dua sifat positif yang sejalan.', 'easy'],
      ['げんかんで くつを ぬいで（　　）。', ['います', 'ください', 'あります', 'なります'], 1, '玄関で靴を脱いでください。', 'Tolong lepas sepatu di pintu masuk.', 'Instruksi sopan memakai ～てください.', 'medium']
    ],
    arrange: [
      ['Saya ingin pergi ke luar negeri.', ['外国', 'へ', '行きたい', 'です。'], 'Arah tujuan 外国へ diikuti bentuk keinginan 行きたいです.', 'medium'],
      ['Di sini adalah ruang kelas saya.', ['ここは', '私の', '教室', 'です。'], 'Kata tunjuk tempat ここは diikuti 私の教室です.', 'easy'],
      ['Saya meminjam buku di perpustakaan.', ['図書館', 'で', '本を', '借ります。'], 'Aktivitas meminjam di tempat memakai で.', 'medium'],
      ['Kamar saya luas dan terang.', ['私の部屋は', '広くて、', '明るい', 'です。'], 'Kata Sifat い disambung dengan ～くて (広くて).', 'hard'],
      ['Di depan rumah ada halaman.', ['家の', '前に', '庭が', 'あります。'], 'Posisi 家の前に diikuti keberadaan 庭があります.', 'medium'],
      ['Tolong jalan lurus di jalan ini.', ['この道を', '真っ直ぐ', '行って', 'ください。'], 'この道を + 真っ直ぐ行ってください.', 'hard'],
      ['Saya membeli prangko di kantor pos.', ['郵便局', 'で', '切手を', '買いました。'], 'Tempat membeli 郵便局で + 切手を買いました.', 'medium'],
      ['Bandara jauh dari stasiun.', ['空港は', '駅から', '遠い', 'です。'], 'Titik awal jarak memakai から (駅から).', 'hard'],
      ['Di taman ada banyak orang.', ['公園に', '人が', 'たくさん', 'います。'], 'Keberadaan orang memakai に + が + います.', 'hard'],
      ['Hotel ini terkenal dan bersih.', ['このホテルは', '有名で、', 'きれい', 'です。'], 'Kata Sifat な disambung dengan で (有名で).', 'medium'],
      ['Saya masuk kamar mandi setiap malam.', ['毎晩', 'お風呂', 'に', '入ります。'], 'Kata kerja 入る memakai partikel に.', 'medium'],
      ['Di sebelah universitas ada kafe.', ['大学の', '隣に', '喫茶店が', 'あります。'], '大学の隣に + 喫茶店があります.', 'hard'],
      ['Saya menonton film di bioskop.', ['映画館', 'で', '映画を', '見ました。'], 'Tempat menonton memakai で.', 'easy'],
      ['Tolong lepas sepatu di pintu masuk.', ['玄関で', '靴を', '脱いで', 'ください。'], 'Tempat melepas 玄関で + 靴を脱いでください.', 'easy'],
      ['Pos polisi ada di dekat stasiun.', ['交番は', '駅の', '近くに', 'あります。'], '駅の近くに (di dekat stasiun) + あります.', 'hard'],
      ['Saya makan malam di restoran.', ['レストラン', 'で', '晩ご飯を', '食べました。'], 'Tempat makan レストランで + 晩ご飯を食べました.', 'easy'],
      ['Negara saya panas sepanjang tahun.', ['私の', '国は', 'とても', '暑いです。'], '私の国は + とても暑いです.', 'easy'],
      ['Saya menyeberangi jembatan lalu belok kanan.', ['橋を渡って、', '右へ', '曲がり', 'ます。'], '橋を渡って menyambung aksi ke 右へ曲がります.', 'medium'],
      ['Department store itu ramai sekali.', ['あの', 'デパートは', 'とても', '賑やかです。'], 'あのデパートは + とても賑やかです.', 'easy'],
      ['Ibu sedang memasak di dapur.', ['母は', '台所で', '料理して', 'います。'], 'Tempat 台所で + sedang berlangsung 料理しています.', 'hard'],
      ['Saya pergi ke rumah sakit bersama ayah.', ['父と', '病院', 'へ', '行きました。'], 'Partner 父と + tujuan 病院へ + 行きました.', 'easy']
    ]
  },
  {
    id: 'noun-food',
    icon: '🍱',
    title: 'Makanan & Minuman',
    furigana: [
      ['<u>鶏肉</u>の 料理が 好きです。', ['ぎゅうにく', 'ぶたにく', 'とりにく', 'やさい'], 2, '鶏肉の料理が好きです。', 'Suka masakan daging ayam.', 'Kanji 鶏肉 dibaca とりにく (toriniku = daging ayam).', 'hard'],
      ['日本の <u>食べ物</u>は 美味しいです。', ['のみもの', 'たべもの', 'くだもの', 'りょうり'], 1, '日本の食べ物は美味しいです。', 'Makanan Jepang enak.', 'Kanji 食べ物 dibaca たべもの (tabemono = makanan).', 'hard'],
      ['冷たい <u>飲み物</u>を ください。', ['たべもの', 'のみもの', 'くだもの', 'おかし'], 1, '冷たい飲み物をください。', 'Tolong minuman dingin.', 'Kanji 飲み物 dibaca のみもの (nomimono = minuman).', 'hard'],
      ['毎日 <u>ご飯</u>を 食べます。', ['ごはん', 'おちゃ', 'おさけ', 'おかし'], 0, '毎日ご飯を食べます。', 'Setiap hari makan nasi.', 'Kanji ご飯 dibaca ごはん (gohan = nasi/makanan).', 'easy'],
      ['十二時に <u>昼ご飯</u>を 食べます。', ['あさごはん', 'ひるごはん', 'ばんごはん', 'たべもの'], 1, '十二時に昼ご飯を食べます。', 'Makan siang jam 12.', 'Kanji 昼ご飯 dibaca ひるごはん (hirugohan = makan siang).', 'hard'],
      ['家族と <u>晩ご飯</u>を 食べました。', ['あさごはん', 'ひるごはん', 'ばんごはん', 'りょうり'], 2, '家族と晩ご飯を食べました。', 'Makan malam bersama keluarga.', 'Kanji 晩ご飯 dibaca ばんごはん (bangohan = makan malam).', 'hard'],
      ['スーパーで <u>肉</u>を 買いました。', ['さかな', 'にく', 'たまご', 'やさい'], 1, 'スーパーで肉を買いました。', 'Membeli daging di supermarket.', 'Kanji 肉 dibaca にく (niku = daging).', 'easy'],
      ['<u>豚肉</u>は 食べません。', ['ぎゅうにく', 'とりにく', 'ぶたにく', 'さかな'], 2, '豚肉は食べません。', 'Saya tidak makan daging babi.', 'Kanji 豚肉 dibaca ぶたにく (butaniku = daging babi).', 'medium'],
      ['新鮮な <u>魚</u>を 焼きました。', ['にく', 'たまご', 'さかな', 'やさい'], 2, '新鮮な魚を焼きました。', 'Saya memanggang ikan segar.', 'Kanji 魚 dibaca さかな (sakana = ikan).', 'medium'],
      ['<u>塩</u>を 少し 入れて ください。', ['さとう', 'しお', 'しょうゆ', 'みず'], 1, '塩を少し入れてください。', 'Tolong masukkan sedikit garam.', 'Kanji 塩 dibaca しお (shio = garam).', 'easy'],
      ['姉は <u>料理</u>が 上手です。', ['りょうり', 'おかし', 'くだもの', 'のみもの'], 0, '姉は料理が上手です。', 'Kakak perempuan pandai memasak.', 'Kanji 料理 dibaca りょうり (ryouri = masakan).', 'medium'],
      ['冷たい <u>水</u>を 飲みました。', ['おちゃ', 'みず', 'おさけ', 'しお'], 1, '冷たい水を飲みました。', 'Saya minum air dingin.', 'Kanji 水 dibaca みず (mizu = air).', 'easy'],
      ['熱い <u>お茶</u>を どうぞ。', ['こうちゃ', 'おちゃ', 'おさけ', 'みず'], 1, '熱いお茶をどうぞ。', 'Silakan teh hijau panas.', 'Kanji お茶 dibaca おちゃ (ocha = teh hijau).', 'medium'],
      ['午後に <u>紅茶</u>を 飲みます。', ['おちゃ', 'こうちゃ', 'ぎゅうにゅう', 'おさけ'], 1, '午後に紅茶を飲みます。', 'Sore hari saya minum teh hitam.', 'Kanji 紅茶 dibaca こうちゃ (koucha = teh hitam).', 'medium'],
      ['父は <u>お酒</u>を あまり 飲みません。', ['おちゃ', 'おかし', 'おさけ', 'みず'], 2, '父はお酒をあまり飲みません。', 'Ayah tidak terlalu banyak minum sake.', 'Kanji お酒 dibaca おさけ (osake = minuman beralkohol/sake).', 'easy'],
      ['この ケーキは <u>甘い</u>です。', ['からい', 'あまい', 'おいしい', 'つめたい'], 1, 'このケーキは甘いです。', 'Kue ini manis.', 'Kanji 甘い dibaca あまい (amai = manis).', 'easy'],
      ['インドネシアの 料理は <u>辛い</u>です。', ['あまい', 'からい', 'あつい', 'やすい'], 1, 'インドネシアの料理は辛いです。', 'Masakan Indonesia pedas.', 'Kanji 辛い dibaca からい (karai = pedas).', 'medium'],
      ['この 魚は とても <u>美味しい</u>です。', ['あたらしい', 'おいしい', 'たのしい', 'やさしい'], 1, 'この魚はとても美味しいです。', 'Ikan ini sangat enak.', 'Kanji 美味しい dibaca おいしい (oishii = enak).', 'hard'],
      ['<u>熱い</u> コーヒーに 気をつけて ください。', ['つめたい', 'あつい', 'あまい', 'からい'], 1, '熱いコーヒーに気をつけてください。', 'Hati-hati dengan kopi panas.', 'Kanji 熱い dibaca あつい (atsui = panas untuk benda).', 'easy'],
      ['<u>冷たい</u> ジュースが 飲みたいです。', ['あつい', 'あたたかい', 'つめたい', 'すずしい'], 2, '冷たいジュースが飲みたいです。', 'Saya ingin minum jus dingin.', 'Kanji 冷たい dibaca つめたい (tsumetai = dingin untuk benda).', 'medium'],
      ['母と 一緒に <u>晩ご飯</u>を 作ります。', ['あさごはん', 'ひるごはん', 'ばんごはん', 'おかし'], 2, '母と一緒に晩ご飯を作ります。', 'Membuat makan malam bersama ibu.', 'Kanji 晩ご飯 dibaca ばんごはん (bangohan = makan malam).', 'hard']
    ],
    grammar: [
      ['すしと ラーメンと（　　）が すきですか。', ['どれ', 'どこ', 'どちら', 'だれ'], 2, 'すしとラーメンとどちらが好きですか。', 'Antara sushi dan ramen, mana yang lebih suka?', 'Membandingkan dua hal selalu menggunakan どちら.', 'hard'],
      ['おちゃを のみ（　　）。（Ingin minum）', ['ます', 'たいです', 'ほしいです', 'ください'], 1, 'お茶を飲みたいです。', 'Saya ingin minum teh.', 'Keinginan melakukan aktivitas: akar ます (飲み) + たいです.', 'hard'],
      ['コーヒーに さとうを いれ（　　）ください。', ['て', 'た', 'ない', 'ます'], 0, 'コーヒーに砂糖を入れてください。', 'Tolong masukkan gula ke kopi.', 'Permintaan sopan memakai bentuk ～て + ください.', 'medium'],
      ['この りんごは あまく（　　）、おいしいです。', ['で', 'て', 'に', 'の'], 1, 'このりんごは甘くて、美味しいです。', 'Apel ini manis dan enak.', 'Menghubungkan Kata Sifat い: 甘い → 甘くて.', 'medium'],
      ['くだもの（　　）なかで みかんが いちばん すきです。', ['に', 'で', 'の', 'を'], 2, '果物の中でみかんが一番好きです。', 'Di antara buah-buahan, paling suka jeruk.', 'Pola superlatif: ～の中で一番.', 'medium'],
      ['わたしは ぶたにくを たべ（　　）。（Tidak makan）', ['ます', 'ません', 'ました', 'ています'], 1, '私は豚肉を食べません。', 'Saya tidak makan daging babi.', 'Negatif sopan kata kerja adalah ～ません.', 'easy'],
      ['この りょうりは とても からい（　　）。（Memberi tahu）', ['ね', 'よ', 'か', 'の'], 1, 'この料理はとても辛いですよ。', 'Masakan ini sangat pedas lho.', 'Partikel よ memberi tahu informasi baru kepada lawan bicara.', 'easy'],
      ['きのうの ばんごはんは おいし（　　）です。', ['い', 'かった', 'でした', 'くない'], 1, '昨日の晩ご飯は美味しかったです。', 'Makan malam kemarin enak.', 'Lampau Kata Sifat い: 美味しい → 美味しかったです.', 'easy'],
      ['おさけを のん（　　）はいけません。', ['で', 'て', 'だ', 'た'], 0, 'お酒を飲んではいけません。', 'Tidak boleh minum minuman beralkohol.', 'Bentuk ～て dari 飲む adalah 飲んで, lalu + はいけません.', 'easy'],
      ['テレビを み（　　）、ばんごはんを たべます。', ['たり', 'ながら', 'から', 'ので'], 1, 'テレビを見ながら、晩ご飯を食べます。', 'Makan malam sambil menonton TV.', 'Dua aksi bersamaan memakai akar ます (見) + ながら.', 'hard'],
      ['にほんの りょうりを たべた（　　）が あります。', ['もの', 'こと', 'とき', 'ほう'], 1, '日本の料理を食べたことがあります。', 'Saya pernah makan masakan Jepang.', 'Pengalaman ("pernah") memakai bentuk ～た + ことがあります.', 'hard'],
      ['もう あさごはんを たべ（　　）。', ['ます', 'ました', 'ません', 'ていません'], 1, 'もう朝ご飯を食べました。', 'Sudah makan sarapan.', 'Pola もう ～ました menyatakan sudah selesai.', 'easy'],
      ['わたしは コーヒーより こうちゃ（　　）ほうが すきです。', ['が', 'を', 'の', 'に'], 2, '私はコーヒーより紅茶のほうが好きです。', 'Dibanding kopi, saya lebih suka teh hitam.', 'Kata benda + のほうが menyatakan pilihan lebih unggul.', 'hard'],
      ['やさいを たくさん たべた（　　）いいです。', ['ことが', 'ほうが', 'のが', 'ときが'], 1, '野菜をたくさん食べたほうがいいです。', 'Sebaiknya makan banyak sayuran.', 'Memberi saran memakai bentuk ～た + ほうがいいです.', 'hard'],
      ['たまごを 三つ（　　）かいました。', ['だけ', 'より', 'から', 'まで'], 0, '卵を三つだけ買いました。', 'Saya hanya membeli tiga butir telur.', 'だけ berarti "hanya".', 'easy'],
      ['ぎゅうにゅうを のむ（　　）、コップを あらいます。', ['まえに', 'あとで', 'ながら', 'から'], 0, '牛乳を飲むまえに、コップを洗います。', 'Sebelum minum susu, mencuci gelas.', 'Bentuk kamus (飲む) + まえに berarti "sebelum".', 'hard'],
      ['この パンは やすい（　　）、あまり おいしくありません。', ['から', 'ので', 'ですが', 'し'], 2, 'このパンは安いですが、あまり美味しくありません。', 'Roti ini murah, tetapi tidak terlalu enak.', 'Kontras antara murah dan tidak enak memakai ですが.', 'medium'],
      ['みずを のみ（　　）。（Ayo minum）', ['ます', 'ません', 'ましょう', 'ました'], 2, '水を飲みましょう。', 'Ayo minum air.', 'Ajakan langsung "ayo" memakai ～ましょう.', 'medium'],
      ['いっしょに コーヒーを のみ（　　）。（Maukah minum?）', ['ますか', 'ませんか', 'ましたか', 'ていますか'], 1, '一緒にコーヒーを飲みませんか。', 'Maukah minum kopi bersama?', 'Ajakan sopan memakai ～ませんか.', 'medium'],
      ['あさごはんを たべ（　　）がっこうへ いきました。', ['ないで', 'なくて', 'ません', 'なく'], 0, '朝ご飯を食べないで学校へ行きました。', 'Pergi ke sekolah tanpa sarapan.', 'Bentuk ～ないで menyatakan "tanpa melakukan ...".', 'easy'],
      ['さかなは にく（　　）やすいです。', ['から', 'まで', 'より', 'ので'], 2, '魚は肉より安いです。', 'Ikan lebih murah daripada daging.', 'Perbandingan "lebih ... daripada" memakai より.', 'medium']
    ],
    arrange: [
      ['Saya ingin minum jus dingin.', ['冷たい', 'ジュース', 'を', '飲みたいです。'], 'Kata sifat 冷たい menerangkan ジュース, lalu 飲みたいです.', 'hard'],
      ['Setiap pagi saya minum susu.', ['毎朝', '牛乳', 'を', '飲みます。'], '毎朝 + objek 牛乳を + 飲みます.', 'easy'],
      ['Masakan ini sangat pedas lho.', ['この料理は', 'とても', '辛いです', 'よ。'], 'Partikel akhir よ menekankan informasi baru.', 'easy'],
      ['Saya pernah makan ikan Jepang.', ['日本の', '魚を', '食べた', 'ことがあります。'], 'Pola pengalaman: 食べたことがあります.', 'hard'],
      ['Di antara buah, paling suka jeruk.', ['果物の中で', 'みかんが', '一番', '好きです。'], 'Superlatif: 果物の中で + みかんが一番好きです.', 'medium'],
      ['Saya makan malam sambil menonton TV.', ['テレビを', '見ながら', '晩ご飯を', '食べます。'], 'Aksi penyerta テレビを見ながら + aksi utama.', 'hard'],
      ['Sebaiknya makan banyak sayuran.', ['野菜を', 'たくさん', '食べた', 'ほうがいいです。'], 'Saran positif memakai 食べたほうがいいです.', 'hard'],
      ['Saya tidak makan daging babi.', ['私は', '豚肉', 'を', '食べません。'], 'Bentuk negatif sopan 食べません.', 'easy'],
      ['Tolong masukkan sedikit garam.', ['塩を', '少し', '入れて', 'ください。'], '塩を + 少し + 入れてください.', 'medium'],
      ['Roti ini manis dan enak.', ['このパンは', '甘くて、', '美味しい', 'です。'], '甘くて menyambungkan dua kata sifat い.', 'medium'],
      ['Dibanding kopi, lebih suka teh hitam.', ['コーヒーより', '紅茶の', 'ほうが', '好きです。'], 'Pola perbandingan: Bより Aのほうが 好きです.', 'hard'],
      ['Ayo minum teh hijau panas.', ['熱い', 'お茶を', '飲み', 'ましょう。'], 'Ajakan langsung memakai 飲みましょう.', 'medium'],
      ['Kue ini murah, tetapi enak.', ['このお菓子は', '安いですが、', '美味しい', 'です。'], 'Kontras memakai ですが ("tetapi").', 'medium'],
      ['Makan malam kemarin sangat enak.', ['昨日の', '晩ご飯は', 'とても', '美味しかったです。'], 'Lampau 美味しい adalah 美味しかったです.', 'easy'],
      ['Sudah minum kopi pagi ini.', ['もう', 'コーヒー', 'を', '飲みました。'], 'Pola もう ～ました berarti "sudah".', 'easy'],
      ['Saya suka masakan daging ayam.', ['私は', '鶏肉の', '料理が', '好きです。'], '鶏肉の料理 + が好きです.', 'medium'],
      ['Saya ingin membeli daging sapi dan sayuran.', ['牛肉と', '野菜を', '買いたい', 'です。'], '牛肉と野菜を + 買いたいです.', 'hard', ['野菜と牛肉を買いたいです。']],
      ['Hati-hati dengan teh panas.', ['熱い', 'お茶に', '気をつけて', 'ください。'], 'Ungkapan hati-hati memakai ～に気をつけてください.', 'medium'],
      ['Bolehkah saya minum air ini?', ['この水を', '飲んで', 'もいい', 'ですか。'], 'Meminta izin memakai ～てもいいですか.', 'hard'],
      ['Tidak boleh minum bir di sini.', ['ここで', 'ビールを', '飲んでは', 'いけません。'], 'Larangan memakai ～てはいけません.', 'easy'],
      ['Saya memasak masakan Jepang bersama ibu.', ['母と', '日本の料理を', '作り', 'ます。'], '母と (bersama ibu) + 日本の料理を作ります.', 'easy']
    ]
  },
  {
    id: 'noun-things',
    icon: '🎒',
    title: 'Benda Sehari-hari, Rumah & Pakaian',
    furigana: [
      ['<u>鉛筆</u>で 名前を 書いて ください。', ['けしごむ', 'えんぴつ', 'かみ', 'きっぷ'], 1, '鉛筆で名前を書いてください。', 'Tolong tulis nama dengan pensil.', 'Kanji 鉛筆 dibaca えんぴつ (enpitsu = pensil).', 'hard'],
      ['この <u>物</u>は とても 重いです。', ['もの', 'はこ', 'さら', 'かみ'], 0, 'この物はとても重いです。', 'Barang ini sangat berat.', 'Kanji 物 dibaca もの (mono = barang/benda).', 'easy'],
      ['<u>椅子</u>に 座って ください。', ['つくえ', 'いす', 'まど', 'かぎ'], 1, '椅子に座ってください。', 'Tolong duduk di kursi.', 'Kanji 椅子 dibaca いす (isu = kursi).', 'medium'],
      ['<u>本棚</u>に 辞書が あります。', ['ほんだな', 'れいぞうこ', 'つくえ', 'でんき'], 0, '本棚に辞書があります。', 'Di rak buku ada kamus.', 'Kanji 本棚 dibaca ほんだな (hondana = rak buku).', 'hard'],
      ['暑いから <u>窓</u>を 開けました。', ['まど', 'かぎ', 'かみ', 'はこ'], 0, '暑いから窓を開けました。', 'Karena panas, saya membuka jendela.', 'Kanji 窓 dibaca まど (mado = jendela).', 'easy'],
      ['部屋の <u>鍵</u>を なくしました。', ['かさ', 'かぎ', 'くつ', 'さら'], 1, '部屋の鍵をなくしました。', 'Saya menghilangkan kunci kamar.', 'Kanji 鍵 dibaca かぎ (kagi = kunci).', 'easy'],
      ['<u>電話</u>を かけても いいですか。', ['でんき', 'でんわ', 'とけい', 'てがみ'], 1, '電話をかけてもいいですか。', 'Bolehkah saya menelepon?', 'Kanji 電話 dibaca でんわ (denwa = telepon).', 'medium'],
      ['<u>携帯電話</u>で 写真を 撮ります。', ['でんわばんごう', 'けいたいでんわ', 'れいぞうこ', 'ほんだな'], 1, '携帯電話で写真を撮ります。', 'Mengambil foto dengan ponsel.', 'Kanji 携帯電話 dibaca けいたいでんわ (keitaidenwa = ponsel).', 'hard'],
      ['部屋を 出る時、<u>電気</u>を 消します。', ['でんわ', 'でんき', 'てんき', 'げんき'], 1, '部屋を出る時、電気を消します。', 'Saat keluar kamar, mematikan lampu.', 'Kanji 電気 dibaca でんき (denki = listrik/lampu).', 'hard'],
      ['<u>雑誌</u>を 読みながら 待ちます。', ['しんぶん', 'じしょ', 'ざっし', 'てがみ'], 2, '雑誌を読みながら待ちます。', 'Menunggu sambil membaca majalah.', 'Kanji 雑誌 dibaca ざっし (zasshi = majalah).', 'medium'],
      ['白い <u>紙</u>に 絵を 書きました。', ['かみ', 'かぎ', 'かさ', 'はこ'], 0, '白い紙に絵を書きました。', 'Saya menggambar di kertas putih.', 'Kanji 紙 dibaca かみ (kami = kertas).', 'easy'],
      ['<u>消しゴム</u>を 貸して ください。', ['えんぴつ', 'けしごむ', 'ふうとう', 'きっぷ'], 1, '消しゴムを貸してください。', 'Tolong pinjamkan penghapus.', 'Kanji 消しゴム dibaca けしごむ (keshigomu = penghapus).', 'medium'],
      ['<u>お金</u>を 払ってから 出ます。', ['おかね', 'おかし', 'おみやげ', 'おちゃ'], 0, 'お金を払ってから出ます。', 'Keluar setelah membayar uang.', 'Kanji お金 dibaca おかね (okane = uang).', 'easy'],
      ['新しい <u>靴</u>を 履きました。', ['ふく', 'くつ', 'かさ', 'ぼうし'], 1, '新しい靴を履きました。', 'Saya memakai sepatu baru.', 'Kanji 靴 dibaca くつ (kutsu = sepatu).', 'easy'],
      ['白い <u>靴下</u>を 買いました。', ['くつ', 'くつした', 'ようふく', 'きもの'], 1, '白い靴下を買いました。', 'Saya membeli kaus kaki putih.', 'Kanji 靴下 dibaca くつした (kutsushita = kaus kaki).', 'hard'],
      ['お正月に <u>着物</u>を 着ました。', ['ようふく', 'きもの', 'たべもの', 'のみもの'], 1, 'お正月に着物を着ました。', 'Saat Tahun Baru saya memakai kimono.', 'Kanji 着物 dibaca きもの (kimono = kimono).', 'hard'],
      ['日差しが 強いから <u>帽子</u>を かぶります。', ['めがね', 'ぼうし', 'くつ', 'ふく'], 1, '日差しが強いから帽子をかぶります。', 'Karena sinar matahari terik, saya memakai topi.', 'Kanji 帽子 dibaca ぼうし (boushi = topi).', 'medium'],
      ['<u>石鹸</u>で 手を 洗います。', ['くすり', 'せっけん', 'ちゃわん', 'ふうとう'], 1, '石鹸で手を洗います。', 'Mencuci tangan dengan sabun.', 'Kanji 石鹸 dibaca せっけん (sekken = sabun).', 'hard'],
      ['<u>薬</u>を 飲んでから 寝ました。', ['くすり', 'きって', 'きっぷ', 'ちず'], 0, '薬を飲んでから寝ました。', 'Tidur setelah minum obat.', 'Kanji 薬 dibaca くすり (kusuri = obat).', 'easy'],
      ['駅の <u>切符</u>を 買いました。', ['きって', 'きっぷ', 'ちず', 'てがみ'], 1, '駅の切符を買いました。', 'Saya membeli tiket stasiun.', 'Kanji 切符 dibaca きっぷ (kippu = tiket).', 'medium'],
      ['<u>地図</u>を 見ながら 歩きます。', ['しゃしん', 'ちず', 'てがみ', 'じしょ'], 1, '地図を見ながら歩きます。', 'Berjalan sambil melihat peta.', 'Kanji 地図 dibaca ちず (chizu = peta).', 'medium']
    ],
    grammar: [
      ['これは にほんの ほん（　　）。（Bukan）', ['です', 'でした', 'じゃありません', 'います'], 2, 'これは日本の本じゃありません。', 'Ini bukan buku Jepang.', 'Bentuk negatif nominal sopan adalah じゃありません.', 'medium'],
      ['でんきを つけ（　　）ください。', ['て', 'た', 'ない', 'ます'], 0, '電気をつけてください。', 'Tolong nyalakan lampunya.', 'Permintaan sopan memakai bentuk ～て + ください.', 'easy'],
      ['あね（　　）じしょを かりました。', ['を', 'で', 'に', 'へ'], 2, '姉に辞書を借りました。', 'Saya meminjam kamus dari kakak perempuan.', 'Orang tempat kita meminjam (借りる) ditandai partikel に (atau から).', 'easy'],
      ['ともだちに ペンを かして（　　）。', ['あげました', 'くれました', 'もらいました', 'ありました'], 0, '友達にペンを貸してあげました。', 'Saya meminjamkan pulpen kepada teman.', 'Melakukan kebaikan untuk orang lain memakai ～てあげました.', 'hard'],
      ['その かばんは わたし（　　）です。', ['の', 'を', 'に', 'で'], 0, 'そのかばんは私のです。', 'Tas itu milik saya.', '私の (milik saya) memakai partikel kepemilikan の.', 'medium'],
      ['カメラ（　　）しゃしんを とりました。', ['に', 'で', 'を', 'へ'], 1, 'カメラで写真を撮りました。', 'Mengambil foto dengan kamera.', 'Alat yang digunakan (カメラ) ditandai partikel で.', 'easy'],
      ['くつを ぬいで（　　）、へやに はいります。', ['まで', 'から', 'ながら', 'ので'], 1, '靴を脱いでから、部屋に入ります。', 'Masuk kamar setelah melepas sepatu.', '～てから berarti "setelah melakukan ...".', 'hard'],
      ['あかい シャツを（　　）います。', ['きて', 'はいて', 'かぶって', 'かけて'], 0, '赤いシャツを着ています。', 'Sedang memakai kemeja merah.', 'Memakai atasan/kemeja (シャツ) memakai kata kerja 着る (着ています).', 'easy'],
      ['くろい ズボンを（　　）います。', ['きて', 'はいて', 'かぶって', 'かけて'], 1, '黒いズボンを履いています。', 'Sedang memakai celana panjang hitam.', 'Memakai bawahan/sepatu (ズボン) memakai kata kerja 履く (履いています).', 'medium'],
      ['めがねを（　　）います。', ['きて', 'はいて', 'かぶって', 'かけて'], 3, '眼鏡をかけています。', 'Sedang memakai kacamata.', 'Memakai kacamata (眼鏡) selalu memakai かける (かけています).', 'easy'],
      ['ぼうしを（　　）います。', ['きて', 'はいて', 'かぶって', 'かけて'], 2, '帽子をかぶっています。', 'Sedang memakai topi.', 'Memakai topi (帽子) selalu memakai かぶる (かぶっています).', 'medium'],
      ['この とけいは ふるい（　　）、よく うごきます。', ['から', 'ので', 'ですが', 'し'], 2, 'この時計は古いですが、よく動きます。', 'Jam ini lama, tetapi berfungsi baik.', 'Kontras antara lama dan masih bagus memakai ですが.', 'medium'],
      ['まどを しめて（　　）いいですか。', ['は', 'が', 'も', 'を'], 2, '窓を閉めてもいいですか。', 'Bolehkah saya menutup jendela?', 'Meminta izin memakai ～てもいいですか.', 'medium'],
      ['あついから、エアコンを つけ（　　）。（Ayo nyalakan）', ['ます', 'ません', 'ましょう', 'ました'], 2, '暑いから、エアコンをつけましょう。', 'Karena panas, ayo nyalakan AC.', 'Ajakan langsung memakai ～ましょう.', 'hard'],
      ['この はこの なか（　　）なにが ありますか。', ['で', 'を', 'に', 'へ'], 2, 'この箱の中に何がありますか。', 'Di dalam kotak ini ada apa?', 'Lokasi keberadaan (中) memakai partikel に.', 'easy'],
      ['ノート（　　）えんぴつなどを かいました。', ['に', 'で', 'や', 'を'], 2, 'ノートや鉛筆などを買いました。', 'Membeli buku catatan, pensil, dll.', 'Pasangan など untuk menyebut sebagian contoh adalah や.', 'easy'],
      ['その くすりは まいにち のま（　　）なりません。', ['なくても', 'なければ', 'ないで', 'ては'], 1, 'その薬は毎日飲まなければなりません。', 'Obat itu harus diminum setiap hari.', 'Kewajiban memakai pola ～なければなりません.', 'hard'],
      ['あたらしい ふくを かいたい（　　）、おかねが ありません。', ['から', 'ので', 'ですが', 'し'], 2, '新しい服を買いたいですが、お金がありません。', 'Ingin beli baju baru, tetapi tidak punya uang.', 'Kontras dihubungkan dengan ですが.', 'hard'],
      ['これと それと（　　）が あなたの さいふですか。', ['どれ', 'どこ', 'どちら', 'だれ'], 2, 'これとそれとどちらがあなたの財布ですか。', 'Antara ini dan itu, mana dompetmu?', 'Memilih di antara dua benda memakai どちら.', 'hard'],
      ['テーブルの うえに おさらが（　　）。', ['います', 'あります', 'します', 'いきます'], 1, 'テーブルの上にお皿があります。', 'Di atas meja ada piring.', 'Piring adalah benda mati sehingga memakai あります.', 'medium'],
      ['へやを でる とき、でんきを けした（　　）いいです。', ['ことが', 'ほうが', 'のが', 'ときが'], 1, '部屋を出る時、電気を消したほうがいいです。', 'Saat keluar kamar, sebaiknya matikan lampu.', 'Pola saran memakai bentuk ～た + ほうがいいです.', 'hard']
    ],
    arrange: [
      ['Saya menulis surat dengan pulpen.', ['ボールペン', 'で', '手紙を', '書きます。'], 'Partikel で menandai alat tulis (ボールペン).', 'easy'],
      ['Tolong nyalakan lampunya.', ['電気', 'を', 'つけて', 'ください。'], '電気を + つけてください.', 'medium'],
      ['Saya meminjam kamus dari teman.', ['友達', 'に', '辞書を', '借りました。'], 'Meminjam dari teman memakai 友達に.', 'easy'],
      ['Di rak buku ada banyak buku.', ['本棚に', '本が', 'たくさん', 'あります。'], 'Keberadaan buku memakai に + が + あります.', 'medium'],
      ['Saya memakai sepatu baru.', ['新しい', '靴', 'を', '履きました。'], 'Sepatu memakai kata kerja 履く (履きました).', 'easy'],
      ['Saya sedang memakai kacamata.', ['私は', '眼鏡を', 'かけて', 'います。'], 'Kacamata memakai かける (かけています).', 'medium'],
      ['Di dalam kulkas ada susu.', ['冷蔵庫の', '中に', '牛乳が', 'あります。'], '冷蔵庫の中に + 牛乳があります.', 'hard'],
      ['Saya makan sup dengan sendok.', ['スプーン', 'で', 'スープを', '飲みます。'], 'Alat makan スプーン diikuti partikel で.', 'easy'],
      ['Tolong tutup pintu itu.', ['その', 'ドアを', '閉めて', 'ください。'], 'そのドアを + 閉めてください.', 'easy'],
      ['Saya membeli kemeja dan celana panjang.', ['シャツと', 'ズボンを', '買い', 'ました。'], 'Partikel と menghubungkan シャツ dan ズボン.', 'medium', ['ズボンとシャツを買いました。']],
      ['Saya berjalan sambil melihat peta.', ['地図を', '見ながら', '歩き', 'ます。'], '地図を見ながら (sambil melihat peta) + 歩きます.', 'hard'],
      ['Bolehkah saya meminjam penghapus?', ['消しゴムを', '借りて', 'もいい', 'ですか。'], 'Meminta izin memakai ～てもいいですか.', 'hard'],
      ['Saya mengambil foto dengan kamera.', ['カメラ', 'で', '写真を', '撮りました。'], 'Alat カメラ memakai partikel で.', 'easy'],
      ['Jam tangan itu mahal, tetapi bagus.', ['あの時計は', '高いですが、', 'いい', 'です。'], 'Kontras memakai ですが.', 'medium'],
      ['Saya mencuci tangan dengan sabun.', ['石鹸', 'で', '手を', '洗います。'], 'Bahan/alat pencuci 石鹸 memakai partikel で.', 'hard'],
      ['Ayo beli tiket di stasiun.', ['駅で', '切符を', '買い', 'ましょう。'], 'Tempat 駅で + 切符を買いましょう.', 'hard'],
      ['Saya ingin kamera baru.', ['新しい', 'カメラ', 'が', 'ほしいです。'], 'Keinginan benda memakai がほしいです.', 'medium'],
      ['Saya lupa dompet di kamar.', ['部屋に', '財布を', '忘れ', 'ました。'], 'Tempat barang tertinggal memakai 部屋に.', 'easy'],
      ['Obat ini harus diminum setiap malam.', ['この薬は', '毎晩', '飲まなければ', 'なりません。'], 'Kewajiban memakai 飲まなければなりません.', 'hard'],
      ['Tolong duduk di kursi ini.', ['この', '椅子に', '座って', 'ください。'], 'Tujuan duduk memakai 椅子に座ってください.', 'medium'],
      ['Saat keluar kamar, saya mematikan AC.', ['部屋を出る時、', 'エアコンを', '消し', 'ます。'], '部屋を出る時 (saat keluar kamar) + エアコンを消します.', 'hard']
    ]
  },
  {
    id: 'noun-body',
    icon: '🖐️',
    title: 'Bagian Tubuh',
    furigana: [
      ['<u>鼻</u>が 高いですね。', ['はな', 'は', 'くち', 'みみ'], 0, '鼻が高いですね。', 'Hidungnya mancung ya.', 'Kanji 鼻 dibaca はな (hana = hidung).', 'easy'],
      ['<u>口</u>を 開けて ください。', ['くち', 'は', 'め', 'みみ'], 0, '口を開けてください。', 'Tolong buka mulut.', 'Kanji 口 dibaca くち (kuchi = mulut).', 'easy'],
      ['<u>首</u>が 少し 痛いです。', ['あたま', 'かお', 'くび', 'あし'], 2, '首が少し痛いです。', 'Leher saya sedikit sakit.', 'Kanji 首 dibaca くび (kubi = leher).', 'easy'],
      ['石鹸で <u>手</u>を 洗いました。', ['あし', 'て', 'かお', 'は'], 1, '石鹸で手を洗いました。', 'Mencuci tangan dengan sabun.', 'Kanji 手 dibaca て (te = tangan).', 'hard'],
      ['<u>頭</u>が いい 学生ですね。', ['あたま', 'からだ', 'かお', 'くび'], 0, '頭がいい学生ですね。', 'Pelajar yang pintar ya.', 'Kanji 頭 dibaca あたま (頭がいい = pintar).', 'medium'],
      ['この 人は <u>背</u>が 高いです。', ['くび', 'せ', 'て', 'あし'], 1, 'この人は背が高いです。', 'Orang ini badannya tinggi.', 'Kanji 背 dibaca せ (背が高い = tinggi badan).', 'medium'],
      ['昨日 たくさん 走ったから <u>体</u>が 痛いです。', ['からだ', 'あたま', 'おなか', 'こえ'], 0, '昨日たくさん走ったから体が痛いです。', 'Karena kemarin banyak berlari, badan saya pegal/sakit.', 'Kanji 体 dibaca からだ (karada = tubuh).', 'hard'],
      ['<u>目</u>を 閉じて 休んで ください。', ['みみ', 'め', 'くち', 'はな'], 1, '目を閉じて休んでください。', 'Tolong tutup mata dan beristirahat.', 'Kanji 目 dibaca め (me = mata).', 'medium'],
      ['<u>耳</u>が よく 聞こえません。', ['め', 'はな', 'みみ', 'くち'], 2, '耳がよく聞こえません。', 'Telinga saya tidak begitu jelas mendengar.', 'Kanji 耳 dibaca みみ (mimi = telinga).', 'easy'],
      ['<u>歯</u>が 痛いので 病院へ 行きます。', ['は', 'はな', 'め', 'て'], 0, '歯が痛いので病院へ行きます。', 'Karena sakit gigi, saya pergi ke rumah sakit.', 'Kanji 歯 dibaca は (ha = gigi).', 'hard'],
      ['赤ちゃんの <u>手</u>は 小さいです。', ['あし', 'て', 'かお', 'くち'], 1, '赤ちゃんの手は小さいです。', 'Tangan bayi kecil.', 'Kanji 手 dibaca て (te = tangan).', 'medium'],
      ['<u>足</u>が 速いですね。', ['て', 'あし', 'くび', 'め'], 1, '足が速いですね。', 'Larinya cepat ya.', 'Kanji 足 dibaca あし (足が速い = cepat berlari).', 'easy'],
      ['<u>顔</u>の 色が 悪いですよ。', ['かお', 'あたま', 'からだ', 'こえ'], 0, '顔の色が悪いですよ。', 'Warna wajahmu pucat/kurang sehat lho.', 'Kanji 顔 dibaca かお (kao = wajah).', 'medium'],
      ['<u>お腹</u>が 痛く なりました。', ['おなか', 'あたま', 'からだ', 'くび'], 0, 'お腹が痛くなりました。', 'Perut saya menjadi sakit.', 'Kanji お腹 dibaca おなか (onaka = perut).', 'easy'],
      ['先生の <u>声</u>は 優しいです。', ['おと', 'こえ', 'くち', 'うた'], 1, '先生の声は優しいです。', 'Suara guru lembut.', 'Kanji 声 dibaca こえ (koe = suara orang/hewan).', 'hard'],
      ['<u>首</u>に マフラーを 巻きます。', ['くび', 'あたま', 'て', 'あし'], 0, '首にマフラーを巻きます。', 'Melilitkan syal di leher.', 'Kanji 首 dibaca くび (kubi = leher).', 'easy'],
      ['甘い 物を 食べすぎて <u>太り</u>ました。', ['やせ', 'ふとり', 'つかれ', 'いたみ'], 1, '甘い物を食べすぎて太りました。', 'Terlalu banyak makan manis jadi gemuk.', 'Kanji 太り dibaca ふとり (太る = menjadi gemuk).', 'hard'],
      ['運動して 少し <u>痩せ</u>ました。', ['ふとり', 'やせ', 'ねむ', 'わか'], 1, '運動して少し痩せました。', 'Berolahraga lalu menjadi sedikit kurus.', 'Kanji 痩せ dibaca やせ (痩せる = menjadi kurus).', 'hard'],
      ['<u>若い</u> 人は 元気ですね。', ['わかい', 'ながい', 'おもい', 'つよい'], 0, '若い人は元気ですね。', 'Anak muda bersemangat ya.', 'Kanji 若い dibaca わかい (wakai = muda).', 'hard'],
      ['今日は とても <u>眠い</u>です。', ['いたい', 'ねむい', 'おもい', 'かるい'], 1, '今日はとても眠いです。', 'Hari ini sangat mengantuk.', 'Kanji 眠い dibaca ねむい (nemui = mengantuk).', 'medium'],
      ['熱い <u>体</u>を 冷やします。', ['あたま', 'かお', 'からだ', 'おなか'], 2, '熱い体を冷やします。', 'Mendinginkan tubuh yang panas.', 'Kanji 体 dibaca からだ (karada = tubuh).', 'medium']
    ],
    grammar: [
      ['からだ（　　）いい たべものを たべます。', ['を', 'で', 'に', 'へ'], 2, '体にいい食べ物を食べます。', 'Makan makanan yang baik untuk tubuh.', 'Ungkapan "baik bagi tubuh" memakai partikel に: 体にいい.', 'easy'],
      ['てを あらって（　　）、ごはんを たべて ください。', ['まで', 'から', 'ながら', 'より'], 1, '手を洗ってから、ご飯を食べてください。', 'Tolong makan setelah mencuci tangan.', '～てから berarti "setelah melakukan ...".', 'hard'],
      ['めが つかれた（　　）、すこし やすみます。', ['が', 'ので', 'けれど', 'より'], 1, '目が疲れたので、少し休みます。', 'Karena mata lelah, saya istirahat sebentar.', 'ので menghubungkan sebab dan akibat secara halus.', 'hard'],
      ['はが いたいですから、びょういんへ いった（　　）いいです。', ['ことが', 'ほうが', 'のが', 'ときが'], 1, '歯が痛いですから、病院へ行ったほうがいいです。', 'Karena sakit gigi, sebaiknya pergi ke rumah sakit.', 'Saran menggunakan bentuk ～た + ほうがいいです.', 'hard'],
      ['かおを あらって、はを みがき（　　）。', ['ます', 'て', 'た', 'ない'], 0, '顔を洗って、歯を磨きます。', 'Mencuci muka, lalu menggosok gigi.', 'Penutup kalimat sopan untuk kebiasaan adalah ～ます.', 'medium'],
      ['その ひとは こえ（　　）きれいです。', ['を', 'に', 'で', 'が'], 3, 'その人は声がきれいです。', 'Orang itu suaranya indah.', 'Pola sifat fisik: [Topik] は [Bagian Tubuh] が [Kata Sifat].', 'easy'],
      ['あしが いたい（　　）、きょうは はしりません。', ['が', 'から', 'けれど', 'より'], 1, '足が痛いから、今日は走りません。', 'Karena kaki sakit, hari ini tidak berlari.', 'から menyatakan alasan ("karena").', 'medium'],
      ['くちを あけ（　　）ください。', ['て', 'た', 'ない', 'ます'], 0, '口を開けてください。', 'Tolong buka mulut.', 'Instruksi sopan memakai ～てください.', 'easy'],
      ['あたまが いたい とき、この くすりを（　　）。', ['のみます', 'のんだ', 'のんで', 'のまない'], 0, '頭が痛い時、この薬を飲みます。', 'Saat sakit kepala, saya minum obat ini.', 'Kalimat utama kebiasaan sopan memakai 飲みます.', 'medium'],
      ['あまり ねなかったから、とても ねむく（　　）。', ['しました', 'なりました', 'ありました', 'いました'], 1, 'あまり寝なかったから、とても眠くなりました。', 'Karena tidak banyak tidur, menjadi sangat mengantuk.', 'Perubahan perasaan memakai ～く + なりました.', 'hard'],
      ['はしり（　　）て、あしが いたいです。', ['たい', 'すぎ', 'ながら', 'てい'], 1, '走りすぎて、足が痛いです。', 'Karena terlalu banyak berlari, kaki sakit.', 'Akar ます (走り) + すぎる berarti "terlalu banyak".', 'hard'],
      ['からだを じょうぶ（　　）したいです。', ['く', 'に', 'な', 'の'], 1, '体を丈夫にしたいです。', 'Ingin membuat tubuh menjadi kuat.', 'Kata Sifat な (丈夫) + にする berarti membuat menjadi kuat.', 'easy'],
      ['ちちは せが たかい（　　）、あしが ながいです。', ['が', 'し', 'の', 'に'], 1, '父は背が高いし、足が長いです。', 'Ayah sudah tinggi badannya, kakinya panjang lagi.', 'Pola ～し menyebut beberapa ciri sekaligus.', 'easy'],
      ['みぎの て（　　）ペンを もちます。', ['に', 'で', 'を', 'へ'], 1, '右の手でペンを持ちます。', 'Memegang pulpen dengan tangan kanan.', 'Alat/bagian tubuh yang dipakai (右手) ditandai partikel で.', 'easy'],
      ['きのうは おなかが いたく（　　）。（Tidak sakit）', ['ないです', 'ありませんでした', 'でした', 'じゃありません'], 1, '昨日はお腹が痛くありませんでした。', 'Kemarin perut saya tidak sakit.', 'Lampau negatif Kata Sifat い: 痛くありませんでした.', 'medium'],
      ['かおを あらい（　　）。（Ayo cuci muka）', ['ます', 'ません', 'ましょう', 'ました'], 2, '顔を洗いましょう。', 'Ayo cuci muka.', 'Ajakan langsung memakai ～ましょう.', 'medium'],
      ['めを こすら（　　）ください。', ['なくて', 'ないで', 'ません', 'なく'], 1, '目をこすらないでください。', 'Tolong jangan menggosok mata.', 'Larangan sopan memakai bentuk ない + でください.', 'medium'],
      ['あには わたし（　　）あしが はやいです。', ['から', 'まで', 'より', 'ので'], 2, '兄は私より足が速いです。', 'Kakak laki-laki lebih cepat berlari daripada saya.', 'Perbandingan memakai より.', 'medium'],
      ['シャワーを あびて（　　）、ばんごはんを たべます。', ['まで', 'から', 'ながら', 'より'], 1, 'シャワーを浴びてから、晩ご飯を食べます。', 'Makan malam setelah mandi shower.', '～てから berarti "setelah".', 'hard'],
      ['おなかが すいた（　　）、なにか たべましょう。', ['が', 'ので', 'けれど', 'より'], 1, 'お腹がすいたので、何か食べましょう。', 'Karena perut lapar, ayo makan sesuatu.', 'ので menyatakan alasan ("karena lapar").', 'hard'],
      ['あかちゃんは めが まるく（　　）、かわいいです。', ['で', 'て', 'に', 'の'], 1, '赤ちゃんは目が丸くて、かわいいです。', 'Bayi bermata bulat dan lucu.', 'Kata Sifat い disambung dengan ～くて (丸くて).', 'easy']
    ],
    arrange: [
      ['Perut saya sakit.', ['私は', 'お腹', 'が', '痛いです。'], 'Rasa sakit pada tubuh menggunakan partikel が: お腹が痛いです.', 'easy'],
      ['Tolong buka mulut.', ['口', 'を', '開けて', 'ください。'], '口を + 開けてください.', 'medium'],
      ['Karena mata lelah, saya beristirahat.', ['目が', '疲れたので、', '休み', 'ます。'], '目が疲れたので (karena mata lelah) + 休みます.', 'hard'],
      ['Orang itu suaranya indah.', ['あの人は', '声', 'が', 'きれいです。'], 'Pola ciri: あの人は声がきれいです.', 'easy'],
      ['Karena sakit gigi, sebaiknya pergi ke rumah sakit.', ['歯が痛いので、', '病院へ', '行った', 'ほうがいいです。'], 'Alasan 歯が痛いので + saran 行ったほうがいいです.', 'hard'],
      ['Saya memegang pulpen dengan tangan kanan.', ['右の手で', 'ペン', 'を', '持ちます。'], 'Bagian tubuh yang dipakai (右の手で) + ペンを持ちます.', 'medium'],
      ['Kakak laki-laki saya badannya tinggi.', ['兄は', '背', 'が', '高いです。'], 'Ungkapan tinggi badan: 背が高いです.', 'easy'],
      ['Sayuran baik untuk tubuh.', ['野菜は', '体', 'に', 'いいです。'], 'Baik untuk tubuh memakai 体にいいです.', 'easy'],
      ['Saya makan setelah mandi shower.', ['シャワーを', '浴びてから', 'ご飯を', '食べます。'], 'シャワーを浴びてから + ご飯を食べます.', 'hard'],
      ['Leher saya sedikit sakit.', ['首が', '少し', '痛い', 'です。'], '首が + 少し + 痛いです.', 'easy'],
      ['Tangan bayi sangat kecil.', ['赤ちゃんの', '手は', 'とても', '小さいです。'], '赤ちゃんの手は + とても小さいです.', 'medium'],
      ['Karena perut lapar, ayo makan.', ['お腹が', 'すいたので、', '食べ', 'ましょう。'], 'お腹がすいたので + 食べましょう.', 'hard'],
      ['Wajah ibu selalu ceria.', ['母の', '顔は', 'いつも', '明るいです。'], '母の顔は + いつも明るいです.', 'medium'],
      ['Telinga kanan saya sakit.', ['右の', '耳', 'が', '痛いです。'], '右の耳が + 痛いです.', 'easy'],
      ['Saya menjadi sangat mengantuk.', ['とても', '眠く', 'なり', 'ました。'], '眠い → 眠くなりました.', 'easy'],
      ['Kakak saya larinya lebih cepat daripada saya.', ['兄は', '私より', '足が', '速いです。'], '兄は私より + 足が速いです.', 'hard'],
      ['Tolong tutup mata dan istirahat.', ['目を', '閉じて', '休んで', 'ください。'], '目を閉じて (tutup mata lalu) + 休んでください.', 'medium'],
      ['Saya menggosok gigi setiap pagi.', ['毎朝', '歯', 'を', '磨きます。'], '毎朝 + 歯を磨きます.', 'medium'],
      ['Karena terlalu banyak makan manis, jadi gemuk.', ['甘い物を', '食べすぎて、', '太り', 'ました。'], '食べすぎて + 太りました.', 'hard'],
      ['Saat sakit kepala, saya minum obat.', ['頭が', '痛い時、', '薬を', '飲みます。'], '頭が痛い時 + 薬を飲みます.', 'hard'],
      ['Teman saya pintar (kepalanya bagus).', ['私の', '友達は', '頭が', 'いいです。'], 'Ungkapan pintar dalam bahasa Jepang: 頭がいいです.', 'medium']
    ]
  },
  {
    id: 'noun-nature',
    icon: '🌸',
    title: 'Alam, Cuaca & Hewan',
    furigana: [
      ['夜、<u>星</u>が きれいに 見えます。', ['つき', 'たいよう', 'ほし', 'くも'], 2, '夜、星がきれいに見えます。', 'Malam hari bintang terlihat indah.', 'Kanji 星 dibaca ほし (hoshi = bintang).', 'medium'],
      ['<u>太陽</u>が 東から 昇ります。', ['たいよう', 'つき', 'ほし', 'くも'], 0, '太陽が東から昇ります。', 'Matahari terbit dari timur.', 'Kanji 太陽 dibaca たいよう (taiyou = matahari).', 'hard'],
      ['今夜の <u>月</u>は 丸いですね。', ['ほし', 'つき', 'そら', 'くも'], 1, '今夜の月は丸いですね。', 'Bulan malam ini bulat ya.', 'Kanji 月 dibaca つき (tsuki = bulan di langit).', 'medium'],
      ['空に 白い <u>雲</u>が あります。', ['ゆき', 'あめ', 'くも', 'かぜ'], 2, '空に白い雲があります。', 'Di langit ada awan putih.', 'Kanji 雲 dibaca くも (kumo = awan).', 'easy'],
      ['高い <u>山</u>に 登りました。', ['かわ', 'うみ', 'やま', 'いけ'], 2, '高い山に登りました。', 'Saya mendaki gunung yang tinggi.', 'Kanji 山 dibaca やま (yama = gunung).', 'easy'],
      ['<u>川</u>の 水は 冷たいです。', ['かわ', 'うみ', 'いけ', 'あめ'], 0, '川の水は冷たいです。', 'Air sungai dingin.', 'Kanji 川 dibaca かわ (kawa = sungai).', 'easy'],
      ['公園に 大きな <u>木</u>が あります。', ['はな', 'き', 'やま', 'いけ'], 1, '公園に大きな木があります。', 'Di taman ada pohon besar.', 'Kanji 木 dibaca き (ki = pohon).', 'medium'],
      ['母に 赤い <u>花</u>を あげました。', ['き', 'はな', 'ほし', 'つき'], 1, '母に赤い花をあげました。', 'Saya memberi ibu bunga merah.', 'Kanji 花 dibaca はな (hana = bunga).', 'medium'],
      ['<u>犬</u>と 一緒に 散歩します。', ['ねこ', 'いぬ', 'とり', 'さかな'], 1, '犬と一緒に散歩します。', 'Jalan-jalan bersama anjing.', 'Kanji 犬 dibaca いぬ (inu = anjing).', 'medium'],
      ['<u>猫</u>が 椅子の上で 寝ています。', ['いぬ', 'とり', 'ねこ', 'どうぶつ'], 2, '猫が椅子の上で寝ています。', 'Kucing sedang tidur di atas kursi.', 'Kanji 猫 dibaca ねこ (neko = kucing).', 'medium'],
      ['明日は <u>晴れ</u>だと 思います。', ['くもり', 'はれ', 'あめ', 'ゆき'], 1, '明日は晴れだと思います。', 'Menurut saya besok cerah.', 'Kanji 晴れ dibaca はれ (hare = cerah).', 'medium'],
      ['今日は 朝から <u>曇って</u> います。', ['はれて', 'くもって', 'ふって', 'ふいて'], 1, '今日は朝から曇っています。', 'Hari ini mendung sejak pagi.', 'Kanji 曇って dibaca くもって (曇る = mendung).', 'hard'],
      ['強い 風が <u>吹いて</u> います。', ['ふって', 'ふいて', 'さいて', 'とんで'], 1, '強い風が吹いています。', 'Angin kencang sedang bertiup.', 'Kanji 吹いて dibaca ふいて (吹く = bertiup).', 'hard'],
      ['桜の 花が <u>咲き</u>ました。', ['ふき', 'さき', 'ふり', 'とび'], 1, '桜の花が咲きました。', 'Bunga sakura sudah mekar.', 'Kanji 咲き dibaca さき (咲く = mekar).', 'easy'],
      ['海で <u>泳ぐ</u>のが 好きです。', ['あるく', 'はしる', 'およぐ', 'のぼる'], 2, '海で泳ぐのが好きです。', 'Saya suka berenang di laut.', 'Kanji 泳ぐ dibaca およぐ (oyogu = berenang).', 'easy'],
      ['鳥が <u>飛んで</u> います。', ['とんで', 'のぼって', 'およいで', 'はしって'], 0, '鳥が飛んでいます。', 'Burung sedang terbang.', 'Kanji 飛んで dibaca とんで (飛ぶ = terbang).', 'easy'],
      ['富士山に <u>登った</u> ことが あります。', ['およいだ', 'とんだ', 'のぼった', 'あるいた'], 2, '富士山に登ったことがあります。', 'Pernah mendaki Gunung Fuji.', 'Kanji 登った dibaca のぼった (登る = mendaki).', 'hard'],
      ['空が <u>青い</u>ですね。', ['あかい', 'しろい', 'あおい', 'くろい'], 2, '空が青いですね。', 'Langitnya biru ya.', 'Kanji 青い dibaca あおい (aoi = biru).', 'easy'],
      ['<u>白い</u> 雪が 降っています。', ['しろい', 'くろい', 'あかい', 'きいろい'], 0, '白い雪が降っています。', 'Salju putih sedang turun.', 'Kanji 白い dibaca しろい (shiroi = putih).', 'hard'],
      ['<u>黄色い</u> 花が 咲きました。', ['あかい', 'あおい', 'きいろい', 'ちゃいろい'], 2, '黄色い花が咲きました。', 'Bunga kuning bermekaran.', 'Kanji 黄色い dibaca きいろい (kiiroi = kuning).', 'hard'],
      ['<u>涼しい</u> 風が 吹いています。', ['あたたかい', 'すずしい', 'あつい', 'さむい'], 1, '涼しい風が吹いています。', 'Angin sejuk sedang bertiup.', 'Kanji 涼しい dibaca すずしい (suzushii = sejuk).', 'hard']
    ],
    grammar: [
      ['かわで およぐ（　　）が すきです。', ['は', 'に', 'の', 'で'], 2, '川で泳ぐのが好きです。', 'Suka berenang di sungai.', 'Nominalisasi kata kerja kamus sebelum が好きです memakai の (atau こと).', 'medium'],
      ['きょうは ゆきが ふって（　　）。', ['あります', 'います', 'なります', 'します'], 1, '今日は雪が降っています。', 'Hari ini sedang turun salju.', 'Fenomena yang sedang berlangsung memakai ～ています.', 'medium'],
      ['かぜが つよい（　　）、そとへ でません。', ['が', 'から', 'けれど', 'より'], 1, '風が強いから、外へ出ません。', 'Karena angin kencang, saya tidak keluar.', 'から menghubungkan alasan dengan akibat.', 'hard'],
      ['いけの なかに さかなが（　　）。', ['あります', 'います', 'します', 'なります'], 1, '池の中に魚がいます。', 'Di dalam kolam ada ikan.', 'Ikan adalah makhluk hidup sehingga memakai います.', 'easy'],
      ['やまは うみ（　　）すずしいです。', ['から', 'まで', 'より', 'ので'], 2, '山は海より涼しいです。', 'Gunung lebih sejuk daripada laut.', 'Perbandingan memakai より.', 'hard'],
      ['どうぶつ（　　）なかで ねこが いちばん すきです。', ['に', 'で', 'の', 'を'], 2, '動物の中で猫が一番好きです。', 'Di antara hewan, paling suka kucing.', 'Superlatif: ～の中で一番.', 'easy'],
      ['あめが ふりました（　　）、すずしく なりました。', ['から', 'が', 'けれど', 'より'], 0, '雨が降りましたから、涼しくなりました。', 'Karena turun hujan, menjadi sejuk.', 'から menyatakan hubungan sebab-akibat.', 'hard'],
      ['いぬと いっしょに こうえん（　　）さんぽします。', ['に', 'を', 'へ', 'が'], 1, '犬と一緒に公園を散歩します。', 'Jalan-jalan melintasi taman bersama anjing.', 'Tempat yang dilalui saat 散歩する/歩く memakai partikel を.', 'easy'],
      ['うみは とても きれいだ（　　）おもいます。', ['が', 'を', 'と', 'に'], 2, '海はとてもきれいだと思います。', 'Menurut saya laut sangat indah.', 'Pendapat memakai bentuk biasa + と思います.', 'hard'],
      ['にわに あかい はなが（　　）。', ['います', 'あります', 'いきます', 'します'], 1, '庭に赤い花があります。', 'Di halaman ada bunga merah.', 'Tumbuhan/bunga (花) memakai あります.', 'hard'],
      ['あしたは はれる（　　）おもいます。', ['が', 'を', 'と', 'に'], 2, '明日は晴れると思います。', 'Menurut saya besok cerah.', 'Kata kerja bentuk kamus (晴れる) + と思います.', 'hard'],
      ['よるに なって、さむく（　　）。', ['しました', 'なりました', 'いました', 'ありました'], 1, '夜になって、寒くなりました。', 'Masuk malam hari, menjadi dingin.', 'Perubahan suhu memakai 寒くなりました.', 'medium'],
      ['きのうは いい てんき（　　）。', ['です', 'でした', 'かった', 'ます'], 1, '昨日はいい天気でした。', 'Kemarin cuacanya bagus.', 'Lampau nominal (天気) memakai でした.', 'easy'],
      ['この かわで およいで（　　）。（Tidak boleh）', ['もいいです', 'はいけません', 'ください', 'います'], 1, 'この川で泳いではいけません。', 'Tidak boleh berenang di sungai ini.', 'Larangan keras memakai ～てはいけません.', 'medium'],
      ['きの うえに とりが 三ば（　　）。', ['あります', 'います', 'します', 'なります'], 1, '木の上に鳥が三羽います。', 'Di atas pohon ada tiga ekor burung.', 'Burung adalah makhluk hidup sehingga memakai います.', 'medium'],
      ['うみへ いって、およいだり しゃしんを とっ（　　）しました。', ['て', 'たり', 'ながら', 'から'], 1, '海へ行って、泳いだり写真を撮ったりしました。', 'Pergi ke laut lalu berenang, berfoto, dll.', 'Pasangan ～たり adalah ～たりしました.', 'medium'],
      ['あめが ふって いますから、かさを もって いった（　　）いいです。', ['ことが', 'ほうが', 'のが', 'ときが'], 1, '雨が降っていますから、傘を持って行ったほうがいいです。', 'Karena sedang hujan, sebaiknya bawa payung.', 'Saran memakai bentuk ～た + ほうがいいです.', 'hard'],
      ['そらが とても あおい（　　）ね。', ['です', 'ます', 'な', 'の'], 0, '空がとても青いですね。', 'Langitnya sangat biru ya.', 'Kata Sifat い (青い) + ですね.', 'easy'],
      ['ふゆは ゆきが ふる こと（　　）あります。', ['を', 'に', 'で', 'が'], 3, '冬は雪が降ることがあります。', 'Saat musim dingin kadang-kadang turun salju.', 'Pola "kadang-kadang" adalah bentuk kamus + ことがあります.', 'easy'],
      ['この ねこは しろく（　　）、とても かわいいです。', ['で', 'て', 'に', 'の'], 1, 'この猫は白くて、とてもかわいいです。', 'Kucing ini putih dan sangat lucu.', 'Kata Sifat い disambung dengan ～くて (白くて).', 'easy'],
      ['やまに のぼる のは たのしい（　　）、つかれます。', ['から', 'ので', 'ですが', 'し'], 2, '山に登るのは楽しいですが、疲れます。', 'Mendaki gunung menyenangkan, tetapi melelahkan.', 'Kontras dihubungkan dengan ですが.', 'medium']
    ],
    arrange: [
      ['Di sungai ada ikan.', ['川', 'に', '魚が', 'います。'], 'Keberadaan ikan di sungai memakai 川に魚がいます.', 'easy'],
      ['Hari ini sedang turun salju.', ['今日は', '雪', 'が', '降っています。'], '雪が降っています berarti sedang turun salju.', 'medium'],
      ['Di langit ada awan putih.', ['空に', '白い', '雲が', 'あります。'], '空に + 白い雲があります.', 'medium'],
      ['Gunung lebih sejuk daripada laut.', ['山は', '海', 'より', '涼しいです。'], 'Perbandingan: 山は海より涼しいです.', 'hard'],
      ['Angin kencang sedang bertiup.', ['強い', '風', 'が', '吹いています。'], '強い風が + 吹いています.', 'medium'],
      ['Bunga sakura sudah mekar.', ['桜の', '花が', '咲き', 'ました。'], '桜の花が + 咲きました.', 'easy'],
      ['Di antara hewan, paling suka anjing.', ['動物の中で', '犬が', '一番', '好きです。'], 'Superlatif: 動物の中で犬が一番好きです.', 'hard'],
      ['Tidak boleh berenang di sungai ini.', ['この川で', '泳いでは', 'いけ', 'ません。'], 'Larangan memakai 泳いではいけません.', 'easy'],
      ['Menurut saya besok cerah.', ['明日は', '晴れる', 'と', '思います。'], '晴れる + と思います menyatakan dugaan/pendapat.', 'hard'],
      ['Kucing sedang tidur di atas kursi.', ['猫が', '椅子の上で', '寝て', 'います。'], '猫が + 椅子の上で + 寝ています.', 'hard'],
      ['Saya jalan-jalan bersama anjing di taman.', ['犬と', '公園を', '散歩', 'します。'], 'Partner 犬と + area 公園を + 散歩します.', 'easy'],
      ['Malam hari bintang terlihat indah.', ['夜、', '星が', 'きれいに', '見えます。'], 'きれいに見えます berarti terlihat dengan indah.', 'easy'],
      ['Air sungai sangat dingin.', ['川の', '水は', 'とても', '冷たいです。'], '川の水は + とても冷たいです.', 'medium'],
      ['Karena angin kencang, saya tidak keluar.', ['風が', '強いから、', '外へ', '出ません。'], '風が強いから + 外へ出ません.', 'hard'],
      ['Matahari terbit dari timur.', ['太陽が', '東から', '昇り', 'ます。'], '太陽が + 東から + 昇ります.', 'medium'],
      ['Di kolam taman ada ikan.', ['公園の', '池に', '魚が', 'います。'], '公園の池に + 魚がいます.', 'medium'],
      ['Hari ini mendung sejak pagi.', ['今日は', '朝から', '曇って', 'います。'], '朝から (sejak pagi) + 曇っています.', 'medium'],
      ['Saya memberi ibu bunga merah.', ['母に', '赤い', '花を', 'あげました。'], 'Penerima 母に + 赤い花を + あげました.', 'hard'],
      ['Kucing ini putih dan lucu.', ['この猫は', '白くて、', 'かわいい', 'です。'], '白くて menyambungkan dua kata sifat い.', 'easy'],
      ['Bulan malam ini bulat sekali ya.', ['今夜の', '月は', '丸いです', 'ね。'], '今夜の月は + 丸いですね.', 'easy'],
      ['Burung sedang terbang di langit biru.', ['鳥が', '青い空を', '飛んで', 'います。'], 'Area terbang 青い空を + 飛んでいます.', 'hard']
    ]
  },
  {
    id: 'noun-transport',
    icon: '🚆',
    title: 'Transportasi & Arah/Posisi',
    furigana: [
      ['<u>自動車</u>を 運転します。', ['じてんしゃ', 'でんしゃ', 'じどうしゃ', 'ちかてつ'], 2, '自動車を運転します。', 'Mengemudikan mobil.', 'Kanji 自動車 dibaca じどうしゃ (jidousha = mobil).', 'hard'],
      ['父は 新しい <u>車</u>を 買いました。', ['くるま', 'ふね', 'でんしゃ', 'じてんしゃ'], 0, '父は新しい車を買いました。', 'Ayah membeli mobil baru.', 'Kanji 車 dibaca くるま (kuruma = mobil).', 'medium'],
      ['机の <u>上</u>に 本が あります。', ['した', 'うえ', 'まえ', 'なか'], 1, '机の上に本があります。', 'Di atas meja ada buku.', 'Kanji 上 dibaca うえ (ue = atas).', 'easy'],
      ['椅子の <u>下</u>に 猫が います。', ['うえ', 'した', 'よこ', 'そと'], 1, '椅子の下に猫がいます。', 'Di bawah kursi ada kucing.', 'Kanji 下 dibaca した (shita = bawah).', 'medium'],
      ['駅の <u>前</u>で 友達を 待ちます。', ['うしろ', 'まえ', 'となり', 'ちかく'], 1, '駅の前で友達を待ちます。', 'Menunggu teman di depan stasiun.', 'Kanji 前 dibaca まえ (mae = depan).', 'medium'],
      ['交差点を <u>右</u>に 曲がって ください。', ['ひだり', 'みぎ', 'きた', 'にし'], 1, '交差点を右に曲がってください。', 'Tolong belok kanan di persimpangan.', 'Kanji 右 dibaca みぎ (migi = kanan).', 'medium'],
      ['銀行は <u>左</u>に あります。', ['みぎ', 'ひだり', 'まえ', 'うしろ'], 1, '銀行は左にあります。', 'Bank ada di sebelah kiri.', 'Kanji 左 dibaca ひだり (hidari = kiri).', 'easy'],
      ['箱の <u>中</u>に 何が ありますか。', ['そと', 'なか', 'あいだ', 'よこ'], 1, '箱の中に何がありますか。', 'Di dalam kotak ada apa?', 'Kanji 中 dibaca なか (naka = dalam/tengah).', 'medium'],
      ['<u>外</u>は 雨が 降っています。', ['なか', 'そと', 'うえ', 'した'], 1, '外は雨が降っています。', 'Di luar sedang turun hujan.', 'Kanji 外 dibaca そと (soto = luar).', 'easy'],
      ['駅の <u>近く</u>に スーパーが あります。', ['となり', 'ちかく', 'よこ', 'あいだ'], 1, '駅の近くにスーパーがあります。', 'Di dekat stasiun ada supermarket.', 'Kanji 近く dibaca ちかく (chikaku = dekat).', 'easy'],
      ['テレビの <u>横</u>に 時計が あります。', ['まえ', 'うしろ', 'よこ', 'なか'], 2, 'テレビの横に時計があります。', 'Di samping TV ada jam.', 'Kanji 横 dibaca よこ (yoko = samping).', 'medium'],
      ['学校と 駅の <u>間</u>に 公園が あります。', ['あいだ', 'となり', 'ちかく', 'そと'], 0, '学校と駅の間に公園があります。', 'Di antara sekolah dan stasiun ada taman.', 'Kanji 間 dibaca あいだ (aida = antara).', 'hard'],
      ['<u>南</u>の 海は 暖かいです。', ['きた', 'みなみ', 'ひがし', 'にし'], 1, '南の海は暖かいです。', 'Laut selatan hangat.', 'Kanji 南 dibaca みなみ (minami = selatan).', 'easy'],
      ['太陽は <u>西</u>に 沈みます。', ['ひがし', 'にし', 'きた', 'みなみ'], 1, '太陽は西に沈みます。', 'Matahari terbenam di barat.', 'Kanji 西 dibaca にし (nishi = barat).', 'medium'],
      ['この 道を <u>真っ直ぐ</u> 行きます。', ['まっすぐ', 'ちかく', 'となり', 'うしろ'], 0, 'この道を真っ直ぐ行きます。', 'Jalan lurus menyusuri jalan ini.', 'Kanji 真っ直ぐ dibaca まっすぐ (massugu = lurus).', 'hard'],
      ['次の 駅で <u>降り</u>ます。', ['のり', 'おり', 'とまり', 'まち'], 1, '次の駅で降ります。', 'Turun di stasiun berikutnya.', 'Kanji 降り dibaca おり (降りる = turun kendaraan).', 'easy'],
      ['毎朝 八時の 電車に <u>乗り</u>ます。', ['おり', 'のり', 'つき', 'まがり'], 1, '毎朝八時の電車に乗ります。', 'Setiap pagi naik kereta jam 8.', 'Kanji 乗り dibaca のり (乗る = naik kendaraan).', 'hard'],
      ['バスが ここに <u>止まり</u>ます。', ['とまり', 'わたり', 'まがり', 'あるき'], 0, 'バスがここに止まります。', 'Bus berhenti di sini.', 'Kanji 止まり dibaca とまり (止まる = berhenti).', 'easy'],
      ['空港に 午後三時に <u>着き</u>ました。', ['のり', 'おり', 'つき', 'まち'], 2, '空港に午後三時に着きました。', 'Tiba di bandara jam 3 sore.', 'Kanji 着き dibaca つき (着く = tiba/sampai).', 'hard'],
      ['駅まで <u>歩いて</u> 行きます。', ['はしって', 'あるいて', 'とんで', 'わたって'], 1, '駅まで歩いて行きます。', 'Pergi ke stasiun dengan berjalan kaki.', 'Kanji 歩いて dibaca あるいて (歩く = berjalan kaki).', 'hard'],
      ['<u>自転車</u>は 駅の 前に 置きました。', ['じどうしゃ', 'じてんしゃ', 'でんしゃ', 'ちかてつ'], 1, '自転車は駅の前に置きました。', 'Saya meletakkan sepeda di depan stasiun.', 'Kanji 自転車 dibaca じてんしゃ (jitensha = sepeda).', 'hard']
    ],
    grammar: [
      ['じてんしゃ（　　）のる ことが できます。', ['を', 'で', 'に', 'が'], 2, '自転車に乗ることができます。', 'Bisa naik sepeda.', 'Kata kerja 乗る tetap menggunakan partikel に untuk kendaraannya.', 'medium'],
      ['ひこうき（　　）ほっかいどうへ いきました。', ['に', 'で', 'を', 'へ'], 1, '飛行機で北海道へ行きました。', 'Pergi ke Hokkaido naik pesawat.', 'Alat transportasi (飛行機) memakai partikel で.', 'easy'],
      ['でんしゃを おりて（　　）、バスに のります。', ['まで', 'から', 'ながら', 'より'], 1, '電車を降りてから、バスに乗ります。', 'Setelah turun kereta, naik bus.', 'Urutan aksi "setelah" memakai ～てから.', 'hard'],
      ['バスと ちかてつと（　　）が はやいですか。', ['どれ', 'どこ', 'どちら', 'だれ'], 2, 'バスと地下鉄とどちらが速いですか。', 'Antara bus dan kereta bawah tanah, mana yang lebih cepat?', 'Membandingkan dua hal memakai どちら.', 'hard'],
      ['タクシーは べんり（　　）、たかいです。', ['ですが', 'ですから', 'ので', 'し'], 0, 'タクシーは便利ですが、高いです。', 'Taksi praktis, tetapi mahal.', 'Kontras dihubungkan dengan ですが.', 'easy'],
      ['みちを わたる とき、みぎと ひだりを み（　　）ください。', ['て', 'た', 'ない', 'ます'], 0, '道を渡る時、右と左を見てください。', 'Saat menyeberang jalan, tolong lihat kanan dan kiri.', 'Permintaan sopan memakai bentuk ～て + ください.', 'medium'],
      ['えき（　　）あるいて ごふんです。', ['に', 'で', 'まで', 'を'], 2, '駅まで歩いて五分です。', 'Sampai stasiun 5 menit jalan kaki.', 'Titik akhir jarak memakai まで.', 'easy'],
      ['ここに くるまを とめて（　　）。（Tidak boleh）', ['もいいです', 'はいけません', 'ください', 'います'], 1, 'ここに車を止めてはいけません。', 'Tidak boleh memarkir/menghentikan mobil di sini.', 'Larangan memakai ～てはいけません.', 'hard'],
      ['いすの した（　　）かばんが あります。', ['で', 'を', 'に', 'へ'], 2, '椅子の下にかばんがあります。', 'Di bawah kursi ada tas.', 'Posisi keberadaan (下) ditandai partikel に.', 'easy'],
      ['くうこうへ バスで いった（　　）いいです。', ['ことが', 'ほうが', 'のが', 'ときが'], 1, '空港へバスで行ったほうがいいです。', 'Sebaiknya pergi ke bandara naik bus.', 'Saran memakai bentuk ～た + ほうがいいです.', 'hard'],
      ['ふねに のった（　　）が ありません。', ['もの', 'こと', 'とき', 'ほう'], 1, '船に乗ったことがありません。', 'Saya belum pernah naik kapal laut.', 'Pengalaman ("tidak pernah") memakai ～たことがありません.', 'hard'],
      ['くるまを うんてんする こと（　　）できます。', ['を', 'に', 'で', 'が'], 3, '車を運転することができます。', 'Bisa mengemudikan mobil.', 'Kemampuan memakai ～ことができます.', 'medium'],
      ['あめが ふっていますから、タクシーで いき（　　）。（Ayo pergi）', ['ます', 'ません', 'ましょう', 'ました'], 2, '雨が降っていますから、タクシーで行きましょう。', 'Karena sedang hujan, ayo pergi naik taksi.', 'Ajakan langsung memakai ～ましょう.', 'hard'],
      ['ひだり（　　）まがると、ぎんこうが あります。', ['を', 'で', 'へ', 'が'], 2, '左へ曲がると、銀行があります。', 'Kalau belok kiri, ada bank.', 'Arah belok memakai に atau へ (di opsi ini へ).', 'medium'],
      ['とうきょうから おおさかまで でんしゃで 三じかん（　　）かかります。', ['ごろ', 'ぐらい', 'から', 'より'], 1, '東京から大阪まで電車で三時間ぐらいかかります。', 'Dari Tokyo sampai Osaka naik kereta butuh sekitar 3 jam.', 'Perkiraan durasi memakai ぐらい.', 'medium'],
      ['そと（　　）さむいですから、コートを きて ください。', ['は', 'を', 'で', 'へ'], 0, '外は寒いですから、コートを着てください。', 'Karena di luar dingin, tolong pakai mantel.', '外は menjadi topik kalimat.', 'medium'],
      ['でんしゃの なかで でんわを かけ（　　）ください。', ['なくて', 'ないで', 'ません', 'なく'], 1, '電車の中で電話をかけないでください。', 'Tolong jangan menelepon di dalam kereta.', 'Larangan sopan memakai bentuk ない + でください.', 'hard'],
      ['わたしの いえは えき（　　）ちかいです。', ['に', 'で', 'から', 'を'], 2, '私の家は駅から近いです。', 'Rumah saya dekat dari stasiun.', 'Jarak dari suatu titik memakai から (駅から近い).', 'easy'],
      ['じてんしゃは くるま（　　）やすいです。', ['から', 'まで', 'より', 'ので'], 2, '自転車は車より安いです。', 'Sepeda lebih murah daripada mobil.', 'Perbandingan memakai より.', 'medium'],
      ['つぎの こうさてん（　　）ひだりに まがります。', ['に', 'で', 'を', 'へ'], 2, '次の交差点を左に曲がります。', 'Belok kiri di persimpangan berikutnya.', 'Persimpangan yang dibeloki memakai partikel を.', 'easy'],
      ['でんしゃは もう えきに つき（　　）。', ['ます', 'ました', 'ません', 'ています'], 1, '電車はもう駅に着きました。', 'Kereta sudah tiba di stasiun.', 'Pola もう ～ました berarti "sudah".', 'easy']
    ],
    arrange: [
      ['Ayo pergi naik kereta bawah tanah.', ['地下鉄', 'で', '行き', 'ましょう。'], 'Ajakan "ayo" menggunakan akhiran ～ましょう.', 'medium'],
      ['Di bawah kursi ada kucing.', ['椅子の', '下に', '猫が', 'います。'], 'Kucing makhluk hidup memakai います.', 'medium'],
      ['Tolong belok kanan di persimpangan.', ['交差点を', '右に', '曲がって', 'ください。'], '交差点を + 右に曲がってください.', 'medium'],
      ['Saya naik kereta setiap pagi.', ['毎朝', '電車', 'に', '乗ります。'], 'Naik kendaraan memakai に乗ります.', 'easy'],
      ['Taksi praktis, tetapi mahal.', ['タクシーは', '便利ですが、', '高い', 'です。'], 'Kontras memakai ですが.', 'easy'],
      ['Saya belum pernah naik kapal laut.', ['船に', '乗った', 'ことが', 'ありません。'], 'Pengalaman negatif: ～たことがありません.', 'hard'],
      ['Di samping TV ada jam.', ['テレビの', '横に', '時計が', 'あります。'], 'テレビの横に + 時計があります.', 'medium'],
      ['Saya pergi ke sekolah dengan berjalan kaki.', ['学校へ', '歩いて', '行き', 'ます。'], '歩いて行きます berarti pergi dengan berjalan kaki.', 'easy'],
      ['Saya bisa mengemudikan mobil.', ['車を', '運転する', 'ことが', 'できます。'], '運転する + ことができます.', 'hard'],
      ['Tidak boleh memarkir mobil di sini.', ['ここに', '車を', '止めては', 'いけません。'], 'Larangan memakai 止めてはいけません.', 'hard'],
      ['Kereta sudah tiba di stasiun.', ['電車は', 'もう', '駅に', '着きました。'], 'もう + 駅に着きました.', 'easy'],
      ['Setelah turun kereta, naik bus.', ['電車を', '降りてから、', 'バスに', '乗ります。'], '降りてから (setelah turun) + バスに乗ります.', 'hard'],
      ['Antara bus dan kereta, mana yang lebih cepat?', ['バスと', '電車と', 'どちらが', '速いですか。'], 'Perbandingan tanya: Aと Bと どちらが速いですか.', 'hard', ['電車とバスとどちらが速いですか。']],
      ['Tolong jangan menelepon di dalam kereta.', ['電車の中で', '電話を', 'かけないで', 'ください。'], 'Larangan sopan memakai かけないでください.', 'hard'],
      ['Rumah saya dekat dari stasiun.', ['私の家は', '駅から', '近い', 'です。'], '駅から近い berarti dekat dari stasiun.', 'medium'],
      ['Di belakang sekolah ada taman.', ['学校の', '後ろに', '公園が', 'あります。'], '学校の後ろに + 公園があります.', 'medium'],
      ['Laut selatan hangat dan indah.', ['南の', '海は', '暖かくて、', 'きれいです。'], '暖かくて menyambungkan dua sifat.', 'easy'],
      ['Sepeda lebih murah daripada mobil.', ['自転車は', '車', 'より', '安いです。'], 'Perbandingan: 自転車は車より安いです.', 'hard'],
      ['Di luar sedang turun hujan.', ['外は', '雨', 'が', '降っています。'], '外は + 雨が降っています.', 'easy'],
      ['Saya meletakkan sepeda di depan toko.', ['店の前に', '自転車を', '置き', 'ました。'], 'Lokasi peletakan 店の前に + 自転車を置きました.', 'easy'],
      ['Ayo pergi ke bandara naik pesawat.', ['飛行機', 'で', '日本へ', '行きましょう。'], 'Sarana transportasi 飛行機で + 日本へ行きましょう.', 'medium']
    ]
  },
  {
    id: 'noun-general',
    icon: '📚',
    title: 'Bahasa, Sekolah & Umum',
    furigana: [
      ['<u>番号</u>を 教えて ください。', ['じゅうしょ', 'ばんごう', 'しつもん', 'びょうき'], 1, '番号を教えてください。', 'Tolong beri tahu nomornya.', 'Kanji 番号 dibaca ばんごう (bangou = nomor).', 'hard'],
      ['<u>日本語</u>の 勉強は 楽しいです。', ['えいご', 'にほんご', 'ことば', 'いみ'], 1, '日本語の勉強は楽しいです。', 'Belajar bahasa Jepang menyenangkan.', 'Kanji 日本語 dibaca にほんご (nihongo = bahasa Jepang).', 'hard'],
      ['<u>英語</u>を 話す ことが できます。', ['にほんご', 'えいご', 'ことば', 'うた'], 1, '英語を話すことができます。', 'Saya bisa berbicara bahasa Inggris.', 'Kanji 英語 dibaca えいご (eigo = bahasa Inggris).', 'medium'],
      ['この 漢字の <u>意味</u>を 教えて ください。', ['いみ', 'こたえ', 'もんだい', 'しつもん'], 0, 'この漢字の意味を教えてください。', 'Tolong beri tahu arti kanji ini.', 'Kanji 意味 dibaca いみ (imi = arti/makna).', 'medium'],
      ['正しい <u>答え</u>を 選んで ください。', ['しつもん', 'こたえ', 'もんだい', 'れんしゅう'], 1, '正しい答えを選んでください。', 'Tolong pilih jawaban yang benar.', 'Kanji 答え dibaca こたえ (kotae = jawaban).', 'easy'],
      ['毎日 漢字の <u>練習</u>を します。', ['じゅぎょう', 'しゅくだい', 'れんしゅう', 'もんだい'], 2, '毎日漢字の練習をします。', 'Setiap hari latihan kanji.', 'Kanji 練習 dibaca れんしゅう (renshuu = latihan).', 'hard'],
      ['この <u>問題</u>は 少し 難しいです。', ['こたえ', 'しつもん', 'もんだい', 'いみ'], 2, 'この問題は少し難しいです。', 'Soal ini sedikit sulit.', 'Kanji 問題 dibaca もんだい (mondai = soal/masalah).', 'hard'],
      ['あなたの <u>名前</u>は 何ですか。', ['なまえ', 'じゅうしょ', 'ばんごう', 'しごと'], 0, 'あなたの名前は何ですか。', 'Siapa namamu?', 'Kanji 名前 dibaca なまえ (namae = nama).', 'medium'],
      ['<u>電話番号</u>を メモしました。', ['じゅうしょ', 'でんわばんごう', 'なまえ', 'ばんごう'], 1, '電話番号をメモしました。', 'Saya mencatat nomor telepon.', 'Kanji 電話番号 dibaca でんわばんごう (denwabangou = nomor telepon).', 'hard'],
      ['父の <u>仕事</u>は 医者です。', ['しゅみ', 'しごと', 'りょこう', 'じゅぎょう'], 1, '父の仕事は医者です。', 'Pekerjaan ayah saya adalah dokter.', 'Kanji 仕事 dibaca しごと (shigoto = pekerjaan).', 'medium'],
      ['日本の <u>歌</u>を 歌いました。', ['おんがく', 'うた', 'えいが', 'おと'], 1, '日本の歌を歌いました。', 'Saya menyanyikan lagu Jepang.', 'Kanji 歌 dibaca うた (uta = lagu).', 'easy'],
      ['面白い <u>映画</u>を 見ました。', ['おんがく', 'えいが', 'りょこう', 'うた'], 1, '面白い映画を見ました。', 'Saya menonton film yang menarik.', 'Kanji 映画 dibaca えいが (eiga = film).', 'medium'],
      ['<u>病気</u>で 学校を 休みました。', ['かぜ', 'ねつ', 'びょうき', 'くすり'], 2, '病気で学校を休みました。', 'Saya libur sekolah karena sakit.', 'Kanji 病気 dibaca びょうき (byouki = penyakit).', 'hard'],
      ['<u>熱</u>が ありますから、寝ます。', ['かぜ', 'ねつ', 'びょうき', 'おと'], 1, '熱がありますから、寝ます。', 'Karena demam, saya tidur.', 'Kanji 熱 dibaca ねつ (netsu = demam).', 'easy'],
      ['どんな <u>色</u>が 好きですか。', ['おと', 'いろ', 'うた', 'いみ'], 1, 'どんな色が好きですか。', 'Warna seperti apa yang kamu suka?', 'Kanji 色 dibaca いろ (iro = warna).', 'easy'],
      ['外から 大きい <u>音</u>が 聞こえました。', ['こえ', 'おと', 'うた', 'いろ'], 1, '外から大きい音が聞こえました。', 'Terdengar suara/bunyi besar dari luar.', 'Kanji 音 dibaca おと (oto = suara benda/bunyi).', 'easy'],
      ['新しい 言葉を <u>覚え</u>ました。', ['わすれ', 'おぼえ', 'ならい', 'おしえ'], 1, '新しい言葉を覚えました。', 'Saya sudah menghafal kata baru.', 'Kanji 覚え dibaca おぼえ (覚える = menghafal/mengingat).', 'easy'],
      ['先生に 日本語を <u>習って</u> います。', ['おしえて', 'ならって', 'おぼえて', 'わすれて'], 1, '先生に日本語を習っています。', 'Saya sedang belajar bahasa Jepang dari guru.', 'Kanji 習って dibaca ならって (習う = belajar dari seseorang).', 'medium'],
      ['授業は 五時に <u>終わり</u>ます。', ['はじまり', 'おわり', 'やすみ', 'わかり'], 1, '授業は五時に終わります。', 'Pelajaran selesai jam 5.', 'Kanji 終わり dibaca おわり (終わる = selesai).', 'easy'],
      ['テストの 時間が <u>始まり</u>ました。', ['おわり', 'はじまり', 'わかり', 'やすみ'], 1, 'テストの時間が始まりました。', 'Waktu ujian sudah dimulai.', 'Kanji 始まり dibaca はじまり (始まる = mulai).', 'medium'],
      ['この 仕事は とても <u>大切</u>です。', ['たいへん', 'たいせつ', 'かんたん', 'じょうぶ'], 1, 'この仕事はとても大切です。', 'Pekerjaan ini sangat penting.', 'Kanji 大切 dibaca たいせつ (taisetsu = penting).', 'hard']
    ],
    grammar: [
      ['しゅみは えいがを みる（　　）です。', ['もの', 'こと', 'とき', 'ほう'], 1, '趣味は映画を見ることです。', 'Hobi saya adalah menonton film.', 'Nominalisasi kata kerja kamus di akhir kalimat hobi memakai こと.', 'easy'],
      ['しつもん（　　）ありますか。', ['を', 'が', 'に', 'で'], 1, '質問がありますか。', 'Apakah ada pertanyaan?', 'Keberadaan pertanyaan ditandai partikel が (質問があります).', 'easy'],
      ['まだ しゅくだいを して（　　）。', ['います', 'いません', 'ました', 'ません'], 1, 'まだ宿題をしていません。', 'Belum mengerjakan PR.', 'Pola "belum" selalu menggunakan まだ ～ていません.', 'medium'],
      ['ねつが あります（　　）、きょうは やすみます。', ['が', 'から', 'けれど', 'より'], 1, '熱がありますから、今日は休みます。', 'Karena demam, hari ini saya istirahat/libur.', 'から menyatakan alasan ("karena").', 'hard'],
      ['まいにち れんしゅうすれ（　　）、じょうずに なります。', ['ば', 'と', 'から', 'ので'], 0, '毎日練習すれば、上手になります。', 'Kalau latihan setiap hari, akan menjadi pandai.', 'Bentuk pengandaian / kondisi dasar atau pola 毎日練習すると/すれば.', 'medium'],
      ['あした テストが あるので、べんきょうし（　　）なりません。', ['なくても', 'なければ', 'ないで', 'ては'], 1, '明日テストがあるので、勉強しなければなりません。', 'Karena besok ada ujian, harus belajar.', 'Kewajiban memakai ～なければなりません.', 'hard'],
      ['えいごと にほんごと（　　）が むずかしいですか。', ['どれ', 'どこ', 'どちら', 'だれ'], 2, '英語と日本語とどちらが難しいですか。', 'Antara bahasa Inggris dan bahasa Jepang, mana yang lebih sulit?', 'Membandingkan dua hal memakai どちら.', 'hard'],
      ['スポーツ（　　）なかで サッカーが いちばん すきです。', ['に', 'で', 'の', 'を'], 2, 'スポーツの中でサッカーが一番好きです。', 'Di antara olahraga, paling suka sepak bola.', 'Superlatif: ～の中で一番.', 'medium'],
      ['せんせい（　　）にほんごを ならっています。', ['を', 'で', 'に', 'へ'], 2, '先生に日本語を習っています。', 'Saya belajar bahasa Jepang dari guru.', 'Orang tempat kita belajar (習う) ditandai partikel に.', 'medium'],
      ['この もんだいの こたえ（　　）わかりません。', ['を', 'に', 'で', 'が'], 3, 'この問題の答えが分かりません。', 'Saya tidak mengerti jawaban soal ini.', 'Objek dari 分かる (mengerti) ditandai partikel が.', 'easy'],
      ['あした パーティーに いく（　　）です。', ['こと', 'つもり', 'ほう', 'とき'], 1, '明日パーティーに行くつもりです。', 'Besok berencana pergi ke pesta.', 'Rencana/niat memakai bentuk kamus + つもりです.', 'medium'],
      ['かぜを ひいた とき、くすりを のんだ（　　）いいです。', ['ことが', 'ほうが', 'のが', 'ときが'], 1, '風邪をひいた時、薬を飲んだほうがいいです。', 'Saat masuk angin, sebaiknya minum obat.', 'Memberi saran memakai bentuk ～た + ほうがいいです.', 'hard'],
      ['にほんごが すこし じょうず（　　）なりました。', ['く', 'に', 'な', 'の'], 1, '日本語が少し上手になりました。', 'Bahasa Jepang saya menjadi sedikit pandai.', 'Perubahan Kata Sifat な (上手) memakai に + なります.', 'medium'],
      ['しごとが おわって（　　）、ともだちと あいます。', ['まで', 'から', 'ながら', 'より'], 1, '仕事が終わってから、友達と会います。', 'Setelah pekerjaan selesai, bertemu teman.', '～てから berarti "setelah ...".', 'hard'],
      ['じゅぎょうは 十じ（　　）はじまります。', ['を', 'で', 'に', 'へ'], 2, '授業は十時に始まります。', 'Pelajaran dimulai jam 10.', 'Waktu spesifik jam ditandai partikel に.', 'easy'],
      ['ここに じゅうしょを かいて（　　）いいですか。', ['は', 'が', 'も', 'を'], 2, 'ここに住所を書いてもいいですか。', 'Bolehkah saya menulis alamat di sini?', 'Meminta izin memakai ～てもいいですか.', 'medium'],
      ['テストの とき、じしょを つかって（　　）。（Tidak boleh）', ['もいいです', 'はいけません', 'ください', 'います'], 1, 'テストの時、辞書を使ってはいけません。', 'Saat ujian, tidak boleh memakai kamus.', 'Larangan memakai ～てはいけません.', 'hard'],
      ['うたを うたう の（　　）すきです。', ['を', 'に', 'で', 'が'], 3, '歌を歌うのが好きです。', 'Saya suka menyanyi lagu.', 'Nominalisasi 歌を歌うの + が好きです.', 'easy'],
      ['この えいがは おもしろい（　　）。（Memberi tahu）', ['ね', 'よ', 'か', 'の'], 1, 'この映画は面白いですよ。', 'Film ini menarik lho.', 'Partikel よ menekankan informasi kepada lawan bicara.', 'easy'],
      ['びょうき（　　）かいしゃを やすみました。', ['に', 'で', 'を', 'へ'], 1, '病気で会社を休みました。', 'Libur kerja karena sakit.', 'Partikel で dipakai untuk menyatakan sebab berupa kata benda (病気で).', 'easy'],
      ['あしたは やすみですから、べんきょうし（　　）いいです。', ['ないで', 'なくても', 'ては', 'てから'], 1, '明日は休みですから、勉強しなくてもいいです。', 'Karena besok libur, tidak perlu belajar.', 'Pola "tidak perlu" adalah ～なくてもいいです.', 'hard']
    ],
    arrange: [
      ['Saya tidak mengerti arti kata ini.', ['この言葉の', '意味が', '分かり', 'ません。'], 'Objek kata kerja 分かる ditandai dengan partikel が.', 'easy'],
      ['Apakah ada pertanyaan?', ['質問', 'が', 'あります', 'か。'], '質問がありますか berarti apakah ada pertanyaan.', 'easy'],
      ['Belum mengerjakan PR.', ['まだ', '宿題を', 'して', 'いません。'], 'Pola まだ ～ていません menyatakan "belum".', 'medium'],
      ['Saya bisa berbicara bahasa Inggris.', ['英語を', '話す', 'ことが', 'できます。'], '英語を話す + ことができます.', 'hard'],
      ['Pelajaran dimulai jam 9.', ['授業は', '9時', 'に', '始まります。'], 'Waktu jam 9 diikuti に sebelum 始まります.', 'medium'],
      ['Saya belajar bahasa Jepang dari guru.', ['先生に', '日本語を', '習って', 'います。'], 'Guru (先生に) + 日本語を習っています.', 'medium'],
      ['Di antara olahraga, paling suka sepak bola.', ['スポーツの中で', 'サッカーが', '一番', '好きです。'], 'Superlatif: スポーツの中でサッカーが一番好きです.', 'medium'],
      ['Karena demam, hari ini saya istirahat.', ['熱が', 'あるので、', '今日は', '休みます。'], 'Alasan 熱があるので + 今日は休みます.', 'hard'],
      ['Saat ujian tidak boleh memakai kamus.', ['テストの時、', '辞書を', '使っては', 'いけません。'], 'Larangan memakai 使ってはいけません.', 'hard'],
      ['Saya sudah menghafal kata baru.', ['新しい', '言葉を', '覚え', 'ました。'], '新しい言葉を + 覚えました.', 'easy'],
      ['Saya suka menyanyi lagu Jepang.', ['日本の', '歌を歌う', 'のが', '好きです。'], 'Nominalisasi 歌を歌うの + が好きです.', 'medium'],
      ['Setelah pekerjaan selesai, saya pulang.', ['仕事が', '終わってから、', '帰り', 'ます。'], '仕事が終わってから + 帰ります.', 'hard'],
      ['Bahasa Jepang menjadi sedikit pandai.', ['日本語が', '少し', '上手に', 'なりました。'], 'Perubahan Kata Sifat な: 上手になりました.', 'hard'],
      ['Saya libur sekolah karena sakit.', ['病気で', '学校', 'を', '休みました。'], 'Sebab kata benda 病気で + 学校を休みました.', 'easy'],
      ['Film ini sangat menarik lho.', ['この映画は', 'とても', '面白いです', 'よ。'], 'Partikel よ di akhir kalimat memberi tahu informasi.', 'medium'],
      ['Besok berencana pergi ke pesta.', ['明日', 'パーティーへ', '行く', 'つもりです。'], '行く + つもりです menyatakan rencana.', 'hard'],
      ['Warna apa yang kamu suka?', ['どんな', '色が', '好き', 'ですか。'], 'どんな色 (warna seperti apa) + が好きですか.', 'easy'],
      ['Terdengar suara besar dari luar.', ['外から', '大きい', '音が', '聞こえました。'], '外から + 大きい音が聞こえました.', 'medium'],
      ['Soal ini sangat mudah.', ['この', '問題は', 'とても', '簡単です。'], 'この問題は + とても簡単です.', 'easy'],
      ['Saya tidak mengerti jawaban soal ini.', ['この問題の', '答えが', '分かり', 'ません。'], '答えが分かりません berarti tidak tahu jawabannya.', 'easy'],
      ['Karena besok ada ujian, harus belajar.', ['明日テストが', 'あるので、', '勉強しなければ', 'なりません。'], 'Alasan あるので + kewajiban 勉強しなければなりません.', 'hard']
    ]
  }
];

export const QUIZ_TOPIC_GROUPS: QuizTopicGroup[] = RAW_QUIZ_TOPIC_GROUPS.map(
  (group) => ({
    ...group,
    dialog: QUIZ_DIALOGS_BY_TOPIC[group.id] ?? [],
    reading: QUIZ_READINGS_BY_TOPIC[group.id] ?? [],
    image: QUIZ_VISUALS_BY_TOPIC[group.id] ?? [],
    listening: QUIZ_LISTENING_BY_TOPIC[group.id] ?? [],
    listeningV4: QUIZ_LISTENING_V4_BY_TOPIC[group.id] ?? [],
  })
);

export function buildQuestionsForTopic(
  topicGroup: QuizTopicGroup,
  typeFilter: QuizTypeFilter = 'all'
): QuizQuestion[] {
  const items: QuizQuestion[] = [];

  if (typeFilter === 'all' || typeFilter === 'furigana') {
    (topicGroup.furigana || []).forEach((q, idx) => {
      items.push({
        uid: `${topicGroup.id}-f-${idx}`,
        topicId: topicGroup.id,
        topicTitle: topicGroup.title,
        type: 'furigana',
        level: q[6],
        promptHtml: q[0],
        options: q[1],
        answerIdx: q[2],
        fullJp: q[3],
        artiId: q[4],
        exp: q[5],
      });
    });
  }

  if (typeFilter === 'all' || typeFilter === 'grammar') {
    (topicGroup.grammar || []).forEach((q, idx) => {
      items.push({
        uid: `${topicGroup.id}-g-${idx}`,
        topicId: topicGroup.id,
        topicTitle: topicGroup.title,
        type: 'grammar',
        level: q[6],
        promptHtml: q[0],
        options: q[1],
        answerIdx: q[2],
        fullJp: q[3],
        artiId: q[4],
        exp: q[5],
      });
    });
  }

  if (typeFilter === 'all' || typeFilter === 'arrange') {
    (topicGroup.arrange || []).forEach((q, idx) => {
      const correctSentence = q[1].join('');
      const altSentences = Array.isArray(q[4]) ? q[4] : [];
      items.push({
        uid: `${topicGroup.id}-a-${idx}`,
        topicId: topicGroup.id,
        topicTitle: topicGroup.title,
        type: 'arrange',
        level: q[3],
        artiId: q[0],
        tokens: q[1],
        fullJp: correctSentence,
        validSentences: [correctSentence, ...altSentences],
        exp: q[2],
      });
    });
  }

  if (typeFilter === 'all' || typeFilter === 'dialog') {
    (topicGroup.dialog || []).forEach((d, idx) => {
      const fullLines = d.lines.map((line) =>
        line.jp
          .replace('___1___', d.answers[0])
          .replace('___2___', d.answers[1])
          .replace('___3___', d.answers[2])
      );
      items.push({
        uid: `${topicGroup.id}-d-${idx}`,
        topicId: topicGroup.id,
        topicTitle: topicGroup.title,
        type: 'dialog',
        level: d.level,
        title: d.title,
        lines: d.lines,
        answers: d.answers,
        distractors: d.distractors,
        fullJp: fullLines.join(' '),
        artiId: d.lines.map((l) => `${l.speaker}: ${l.id}`).join(' / '),
        exp: d.exp,
      });
    });
  }

  if (typeFilter === 'all' || typeFilter === 'reading') {
    (topicGroup.reading || []).forEach((r, idx) => {
      items.push({
        uid: `${topicGroup.id}-r-${idx}`,
        topicId: topicGroup.id,
        topicTitle: topicGroup.title,
        type: 'reading',
        level: r.level,
        title: r.title,
        titleJp: r.titleJp,
        paragraphs: r.paragraphs,
        questions: r.questions,
        fullJp: r.paragraphs.map((p) => p.jp).join(' '),
        artiId: r.paragraphs.map((p) => p.id).join(' '),
        exp: r.questions
          .map((sq, qIdx) => `(${qIdx + 1}) ${sq.exp}`)
          .join(' '),
      });
    });
  }

  if (typeFilter === 'all' || typeFilter === 'image') {
    (topicGroup.image || []).forEach((img, idx) => {
      items.push({
        uid: `${topicGroup.id}-img-${idx}`,
        topicId: topicGroup.id,
        topicTitle: topicGroup.title,
        type: 'image',
        level: img.level,
        visualTag: img.visualTag,
        visual: img.visual,
        questionJp: img.questionJp,
        questionId: img.questionId,
        options: img.options,
        optionsId: img.optionsId,
        answerIdx: img.answerIdx,
        fullJp: img.fullJp,
        artiId: img.artiId,
        exp: img.exp,
      });
    });
  }

  if (typeFilter === 'all' || typeFilter === 'listening') {
    (topicGroup.listening || []).forEach((item, idx) => {
      items.push({
        uid: `${topicGroup.id}-l-${idx}`,
        topicId: topicGroup.id,
        topicTitle: topicGroup.title,
        type: 'listening',
        level: item.level,
        title: item.title,
        situation: item.situation,
        lines: item.lines,
        questionJp: item.questionJp,
        questionId: item.questionId,
        options: item.options,
        optionsId: item.optionsId,
        answerIdx: item.answerIdx,
        fullJp: `${item.questionJp} → ${item.options[item.answerIdx]}`,
        artiId: `${item.questionId} → ${item.optionsId[item.answerIdx]}`,
        exp: item.exp,
      });
    });
  }

  if (typeFilter === 'all' || typeFilter === 'listening_v4') {
    (topicGroup.listeningV4 || []).forEach((item, idx) => {
      items.push({
        uid: `${topicGroup.id}-lv4-${idx}`,
        topicId: topicGroup.id,
        topicTitle: topicGroup.title,
        type: 'listening_v4',
        level: item.level,
        title: item.title,
        situation: item.situation,
        lines: item.lines,
        questionJp: item.questionJp,
        questionId: item.questionId,
        options: item.options,
        optionsId: item.optionsId,
        answerIdx: item.answerIdx,
        fullJp: `${item.questionJp} → ${item.options[item.answerIdx]}`,
        artiId: `${item.questionId} → ${item.optionsId[item.answerIdx]}`,
        exp: item.exp,
      });
    });
  }

  return items;
}

export function getAllQuizItems(typeFilter: QuizTypeFilter = 'all'): QuizQuestion[] {
  return QUIZ_TOPIC_GROUPS.flatMap((g) => buildQuestionsForTopic(g, typeFilter));
}
