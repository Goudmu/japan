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

export type {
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
];

export type QuizArrangeTuple =
  | [artiId: string, tokens: string[], exp: string]
  | [artiId: string, tokens: string[], exp: string, altSentences: string[]];

export interface QuizDialogLine {
  speaker: 'A' | 'B';
  jp: string;
  id: string;
}

export interface QuizDialogRaw {
  title: string;
  lines: QuizDialogLine[];
  answers: [string, string, string];
  distractors: string[];
  exp: string;
}

export interface QuizTopicGroupBase {
  id: string;
  icon: string;
  title: string;
  furigana: QuizChoiceTuple[];
  grammar: QuizChoiceTuple[];
  arrange: QuizArrangeTuple[];
  dialog: QuizDialogRaw[];
}

export interface QuizTopicGroup extends QuizTopicGroupBase {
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
      ['<u>両親</u>は 町に 住んでいます。', ['きょうだい', 'かぞく', 'りょうしん', 'ともだち'], 2, '両親は町に住んでいます。', 'Kedua orang tua saya tinggal di kota kecil.', 'Kanji 両親 dibaca りょうしん (ryoushin = kedua orang tua).'],
      ['あの <u>男</u>の 人は 会社員です。', ['おんな', 'おとこ', 'おとな', 'こども'], 1, 'あの男の人は会社員です。', 'Laki-laki itu adalah karyawan perusahaan.', 'Kanji 男 dibaca おとこ (otoko = laki-laki).'],
      ['<u>女</u>の 人が 歌を 歌っています。', ['おんな', 'おとこ', 'はは', 'あね'], 0, '女の人が歌を歌っています。', 'Perempuan itu sedang menyanyi.', 'Kanji 女 dibaca おんな (onna = perempuan).'],
      ['<u>大人</u>の 切符を 二枚 ください。', ['こども', 'おとな', 'ひとり', 'ふたり'], 1, '大人の切符を二枚ください。', 'Tolong dua lembar tiket dewasa.', 'Kanji 大人 dibaca おとな (otona = orang dewasa).'],
      ['<u>赤ちゃん</u>が 静かに 寝ています。', ['あかちゃん', 'こども', 'おとうと', 'いもうと'], 0, '赤ちゃんが静かに寝ています。', 'Bayi itu sedang tidur dengan tenang.', 'Kanji 赤ちゃん dibaca あかちゃん (akachan = bayi).'],
      ['<u>彼</u>は 英語が 上手です。', ['かのじょ', 'かれ', 'わたし', 'あに'], 1, '彼は英語が上手です。', 'Dia (laki-laki) pandai bahasa Inggris.', 'Kanji 彼 dibaca かれ (kare = dia laki-laki).'],
      ['<u>彼女</u>は 大学で 勉強しています。', ['かれ', 'はは', 'かのじょ', 'あね'], 2, '彼女は大学で勉強しています。', 'Dia (perempuan) sedang belajar di universitas.', 'Kanji 彼女 dibaca かのじょ (kanojo = dia perempuan).'],
      ['<u>お父さん</u>は 今 家に いますか。', ['おかあさん', 'おにいさん', 'おとうさん', 'おねえさん'], 2, 'お父さんは今家にいますか。', 'Apakah ayahmu ada di rumah sekarang?', 'Kanji お父さん dibaca おとうさん (otousan = ayah orang lain/panggilan).'],
      ['<u>お母さん</u>に 手紙を 書きました。', ['おとうさん', 'おかあさん', 'おねえさん', 'おばさん'], 1, 'お母さんに手紙を書きました。', 'Saya menulis surat untuk ibu.', 'Kanji お母さん dibaca おかあさん (okaasan = ibu orang lain/panggilan).'],
      ['<u>兄</u>は 毎日 電車で 通います。', ['あに', 'あね', 'おとうと', 'ちち'], 0, '兄は毎日電車で通います。', 'Kakak laki-laki saya pulang-pergi naik kereta setiap hari.', 'Kanji 兄 dibaca あに (ani = kakak laki-laki sendiri).'],
      ['<u>姉</u>は デパートで 働いています。', ['はは', 'いもうと', 'あね', 'あに'], 2, '姉はデパートで働いています。', 'Kakak perempuan saya bekerja di department store.', 'Kanji 姉 dibaca あね (ane = kakak perempuan sendiri).'],
      ['<u>弟</u>は サッカーが 大好きです。', ['おとうと', 'いもうと', 'あに', 'こども'], 0, '弟はサッカーが大好きです。', 'Adik laki-laki saya sangat suka sepak bola.', 'Kanji 弟 dibaca おとうと (otouto = adik laki-laki).'],
      ['<u>妹</u>と 一緒に 買い物しました。', ['あね', 'いもうと', 'おとうと', 'ともだち'], 1, '妹と一緒に買い物しました。', 'Saya berbelanja bersama adik perempuan.', 'Kanji 妹 dibaca いもうと (imouto = adik perempuan).'],
      ['<u>兄弟</u>は 何人 いますか。', ['りょうしん', 'かぞく', 'きょうだい', 'ともだち'], 2, '兄弟は何人いますか。', 'Ada berapa saudara kandung?', 'Kanji 兄弟 dibaca きょうだい (kyoudai = saudara kandung).'],
      ['この クラスに <u>生徒</u>が 二十人 います。', ['せんせい', 'せいと', 'いしゃ', 'てんいん'], 1, 'このクラスに生徒が二十人います。', 'Di kelas ini ada 20 murid.', 'Kanji 生徒 dibaca せいと (seito = murid).'],
      ['<u>学生</u>の 時、よく 図書館へ 行きました。', ['がくせい', 'せんせい', 'せいと', 'かいしゃいん'], 0, '学生の時、よく図書館へ行きました。', 'Saat masih mahasiswa, saya sering pergi ke perpustakaan.', 'Kanji 学生 dibaca がくせい (gakusei = pelajar/mahasiswa).'],
      ['<u>会社員</u>の 仕事は 忙しいです。', ['りゅうがくせい', 'けいさつかん', 'かいしゃいん', 'てんいん'], 2, '会社員の仕事は忙しいです。', 'Pekerjaan karyawan perusahaan sibuk.', 'Kanji 会社員 dibaca かいしゃいん (kaishain = karyawan perusahaan).'],
      ['<u>警察官</u>に 道を 聞きました。', ['かいしゃいん', 'てんいん', 'いしゃ', 'けいさつかん'], 3, '警察官に道を聞きました。', 'Saya bertanya jalan kepada polisi.', 'Kanji 警察官 dibaca けいさつかん (keisatsukan = polisi).'],
      ['<u>店員</u>さんが 笑顔で 挨拶しました。', ['てんいん', 'いしゃ', 'せんせい', 'がくせい'], 0, '店員さんが笑顔で挨拶しました。', 'Pegawai toko menyapa dengan senyuman.', 'Kanji 店員 dibaca てんいん (tenin = pegawai toko).'],
      ['あの <u>人</u>の 名前を 知っていますか。', ['おとこ', 'おんな', 'ひと', 'こ'], 2, 'あの人の名前を知っていますか。', 'Apakah kamu tahu nama orang itu?', 'Kanji 人 dibaca ひと (hito = orang).'],
      ['<u>外国人</u>の 友達が できました。', ['にほんじん', 'がいこくじん', 'りゅうがくせい', 'かいしゃいん'], 1, '外国人の友達ができました。', 'Saya mendapat teman orang asing.', 'Kanji 外国人 dibaca がいこくじん (gaikokujin = orang asing).']
    ],
    grammar: [
      ['おとうとは あね（　　）せが たかいです。', ['から', 'まで', 'より', 'ので'], 2, '弟は姉より背が高いです。', 'Adik laki-laki lebih tinggi daripada kakak perempuan.', 'Pola perbandingan "A lebih ... daripada B" adalah A は B より ～.'],
      ['あには まいにち かいしゃ（　　）はたらきます。', ['に', 'で', 'を', 'へ'], 1, '兄は毎日会社で働きます。', 'Kakak laki-laki setiap hari bekerja di perusahaan.', 'Partikel で menandai tempat aktivitas bekerja berlangsung.'],
      ['かれは がくせい（　　）。（Bukan）', ['です', 'でした', 'じゃありません', 'います'], 2, '彼は学生じゃありません。', 'Dia bukan pelajar.', 'Bentuk negatif nominal sopan adalah じゃありません.'],
      ['わたしは ともだち（　　）あいます。', ['を', 'で', 'に', 'へ'], 2, '私は友達に会います。', 'Saya bertemu teman.', 'Kata kerja 会う (bertemu) selalu memakai partikel に.'],
      ['ははは わたしに セーターを（　　）。', ['あげました', 'くれました', 'もらいました', 'かしました'], 1, '母は私にセーターをくれました。', 'Ibu memberi saya sweter.', 'Pemberian dari orang lain kepada pembicara (私に) memakai くれる.'],
      ['いしゃに くすりを（　　）。', ['あげました', 'くれました', 'もらいました', 'わたしました'], 2, '医者に薬をもらいました。', 'Saya menerima obat dari dokter.', 'Pola [Pemberi] に [Benda] を もらう menyatakan menerima dari seseorang.'],
      ['あねは ピアノを ひく の（　　）すきです。', ['を', 'に', 'で', 'が'], 3, '姉はピアノを弾くのが好きです。', 'Kakak perempuan suka bermain piano.', 'Objek dari 好きです ditandai partikel が.'],
      ['こどもたち（　　）こうえんで あそんでいます。', ['を', 'が', 'に', 'へ'], 1, '子供たちが公園で遊んでいます。', 'Anak-anak sedang bermain di taman.', 'Partikel が menandai subjek yang melakukan aksi.'],
      ['せんせい、ここを おしえて（　　）。', ['います', 'ください', 'あります', 'なります'], 1, '先生、ここを教えてください。', 'Guru, tolong ajari bagian ini.', 'Permintaan sopan menggunakan bentuk ～て + ください.'],
      ['ちちは とても（　　）ひとです。', ['やさしい', 'やさしく', 'やさしいな', 'やさしの'], 0, '父はとても優しい人です。', 'Ayah adalah orang yang sangat baik hati.', 'Kata Sifat い (優しい) langsung diletakkan sebelum kata benda ひと.'],
      ['かのじょは まいあさ ろくじに おき（　　）、コーヒーを のみます。', ['て', 'た', 'ない', 'ます'], 0, '彼女は毎朝六時に起きて、コーヒーを飲みます。', 'Dia setiap pagi bangun jam 6 lalu minum kopi.', 'Urutan aksi dihubungkan dengan bentuk ～て (起きて).'],
      ['あかちゃんが ねています（　　）、しずかに して ください。', ['が', 'から', 'けれど', 'より'], 1, '赤ちゃんが寝ていますから、静かにしてください。', 'Karena bayi sedang tidur, tolong tenang.', 'Partikel から menyatakan alasan ("karena").'],
      ['てんいんさん（　　）この くつの ねだんを ききました。', ['を', 'で', 'に', 'へ'], 2, '店員さんにこの靴の値段を聞きました。', 'Saya bertanya harga sepatu ini kepada pegawai toko.', 'Orang yang ditanyai (聞く = bertanya) ditandai partikel に.'],
      ['おとうさんは げんき（　　）か。', ['な', 'の', 'です', 'に'], 2, 'お父さんは元気ですか。', 'Apakah ayahmu sehat?', 'Kalimat tanya sopan kata sifat な memakai ですか.'],
      ['りょうしんは らいねん けっこん（　　）いいました。', ['が', 'を', 'と', 'に'], 2, '兄は来年結婚すると言いました。', 'Kakak berkata akan menikah tahun depan.', 'Kutipan ucapan selalu memakai partikel と sebelum 言いました.'],
      ['きょうだいの なかで、あにが（　　）おおきいです。', ['いちばん', 'どちら', 'より', 'ほど'], 0, '兄弟の中で、兄が一番大きいです。', 'Di antara saudara kandung, kakak laki-laki paling besar.', 'Superlatif dalam kelompok memakai ～の中で一番.'],
      ['かのじょは にほんごが（　　）です。', ['じょうず', 'じょうずな', 'じょうずに', 'じょうずの'], 0, '彼女は日本語が上手です。', 'Dia pandai bahasa Jepang.', 'Sebelum です, Kata Sifat な (上手) tanpa な.'],
      ['ともだちと いっしょに えいがを み（　　）。（Mengajak sopan）', ['ますか', 'ませんか', 'ましたか', 'ていますか'], 1, '友達と一緒に映画を見ませんか。', 'Maukah menonton film bersama teman?', '～ませんか dipakai untuk mengajak dengan sopan.'],
      ['いもうとは まだ こども（　　）。', ['です', 'ます', 'います', 'あります'], 0, '妹はまだ子供です。', 'Adik perempuan saya masih anak-anak.', 'Kata benda di akhir kalimat sopan ditutup dengan です.'],
      ['やまださんは わたしに てつだって（　　）。', ['あげました', 'くれました', 'もらいました', 'しました'], 1, '山田さんは私に手伝ってくれました。', 'Yamada membantu saya.', 'Saat orang lain melakukan kebaikan untuk pembicara (私), gunakan ～てくれました.'],
      ['おとなも こども（　　）たのしく あそべます。', ['は', 'が', 'も', 'を'], 2, '大人も子供も楽しく遊べます。', 'Baik orang dewasa maupun anak-anak bisa bermain dengan senang.', 'Pola Aも Bも menyatakan "baik A maupun B".']
    ],
    arrange: [
      ['Saya pergi ke sekolah bersama teman.', ['私は', '友達', 'と', '学校へ', '行きます。'], 'Urutan alami: Subjek は + Partner と + Tujuan へ + Kata Kerja.'],
      ['Dia (perempuan) bukan pelajar.', ['彼女は', '学生', 'じゃ', 'ありません。'], 'Negatif nominal sopan memakai じゃありません.'],
      ['Kakak perempuan bekerja di bank.', ['姉は', '銀行', 'で', '働いています。'], 'Tempat bekerja ditandai partikel で.'],
      ['Bayi itu sedang tidur di kamar.', ['赤ちゃんが', '部屋で', '寝て', 'います。'], 'Sedang berlangsung memakai bentuk ～ています.'],
      ['Saya bertanya jalan kepada polisi.', ['警察官', 'に', '道を', '聞きました。'], 'Orang yang ditanyai memakai に, objek 道を.'],
      ['Keluarga saya berempat.', ['私の', '家族は', '四人', 'です。'], 'Jumlah anggota keluarga: 家族は四人です.'],
      ['Kakak laki-laki saya punya dua teman.', ['兄は', '友達が', '二人', 'います。'], 'Keberadaan orang memakai が + jumlah + います.'],
      ['Saya menerima surat dari ibu.', ['母', 'に', '手紙を', 'もらいました。'], 'Pola menerima: [Pemberi] に [Benda] を もらいました.'],
      ['Adik laki-laki saya suka sepak bola.', ['弟は', 'サッカー', 'が', '好きです。'], 'Objek 好きです memakai partikel が.'],
      ['Pegawai toko itu sangat ramah.', ['あの', '店員さんは', 'とても', '親切です。'], 'あの diikuti 店員さん, lalu とても親切です.'],
      ['Saya bertemu dokter di rumah sakit.', ['病院で', '医者', 'に', '会いました。'], 'Tempat memakai で, orang yang ditemui memakai に.'],
      ['Pelajar asing itu pandai bahasa Jepang.', ['あの', '留学生は', '日本語が', '上手です。'], 'Bahasa yang dikuasai memakai が上手です.'],
      ['Kedua orang tua saya tinggal di desa.', ['両親は', '村', 'に', '住んでいます。'], 'Tempat tinggal memakai に住んでいます.'],
      ['Kakak saya memberi saya buku.', ['兄は', '私に', '本を', 'くれました。'], 'Memberi kepada saya memakai くれました.'],
      ['Guru sedang mengajar di ruang kelas.', ['先生は', '教室で', '教えて', 'います。'], 'Tempat mengajar 教室で + 教えています.'],
      ['Dia (laki-laki) adalah mahasiswa universitas.', ['彼は', '大学の', '学生', 'です。'], '大学の学生 berarti mahasiswa universitas.'],
      ['Anak-anak sedang bermain di taman.', ['子供たちが', '公園で', '遊んで', 'います。'], 'Subjek 子供たちが + tempat 公園で + 遊んでいます.'],
      ['Saya membantu ibu di dapur.', ['台所で', '母', 'を', '手伝います。'], 'Tempat 台所で + objek 母を + 手伝います.'],
      ['Di kelas ini ada sepuluh murid.', ['この教室に', '生徒が', '十人', 'います。'], 'Keberadaan murid memakai に + が + jumlah + います.'],
      ['Ayah saya lebih sibuk daripada ibu.', ['父は', '母', 'より', '忙しいです。'], 'Perbandingan: Aは Bより [Kata Sifat] です.'],
      ['Orang itu adalah kakak laki-laki Yamada.', ['あの人は', '山田さんの', 'お兄さん', 'です。'], '山田さんのお兄さん berarti kakak laki-lakinya Yamada.']
    ],
    dialog: [
      {
        title: 'Perkenalan & Pekerjaan',
        lines: [
          { speaker: 'A', jp: 'はじめまして。すみません、お名前は ___1___ ですか。', id: 'Perkenalkan. Permisi, nama Anda siapa?' },
          { speaker: 'B', jp: 'はじめまして、山田です。東京から 来ました。', id: 'Perkenalkan, saya Yamada. Saya datang dari Tokyo.' },
          { speaker: 'A', jp: '山田さんは どんな 仕事を していますか。', id: 'Yamada-san bekerja sebagai apa?' },
          { speaker: 'B', jp: '銀行 ___2___ 働いています。毎日 とても 忙しいです。', id: 'Saya bekerja di bank. Setiap hari sangat sibuk.' },
          { speaker: 'A', jp: 'そうですか。私は 大学の ___3___ です。よろしく お願いします。', id: 'Begitu ya. Saya mahasiswa universitas. Mohon kerja samanya.' },
          { speaker: 'B', jp: 'こちらこそ、よろしく お願いします。', id: 'Sama-sama, mohon kerja samanya juga.' }
        ],
        answers: ['何', 'で', '学生'],
        distractors: ['に', '子供'],
        exp: '(1) お名前は何ですか = menanyakan nama secara sopan. (2) Tempat aktivitas bekerja memakai partikel で. (3) 大学の学生 = mahasiswa/pelajar universitas.'
      },
      {
        title: 'Jumlah Anggota Keluarga',
        lines: [
          { speaker: 'A', jp: '田中さんの ___1___ は 何人 いますか。', id: 'Keluarga Tanaka ada berapa orang?' },
          { speaker: 'B', jp: '四人です。___2___ と 兄と 私です。', id: 'Empat orang. Kedua orang tua, kakak laki-laki, dan saya.' },
          { speaker: 'A', jp: 'みんな 東京に 住んでいますか。', id: 'Apakah semuanya tinggal di Tokyo?' },
          { speaker: 'B', jp: 'いいえ、父と 母は 静かな 町に 住んでいます。', id: 'Tidak, ayah dan ibu tinggal di kota kecil yang tenang.' },
          { speaker: 'A', jp: 'お兄さんは もう 結婚して ___3___ か。', id: 'Apakah kakak laki-lakimu sudah menikah?' },
          { speaker: 'B', jp: 'はい、去年の 秋に 結婚しました。', id: 'Ya, menikah pada musim gugur tahun lalu.' }
        ],
        answers: ['家族', '両親', 'います'],
        distractors: ['友達', 'あります'],
        exp: '(1) 家族 (かぞく) = keluarga. (2) 両親 (りょうしん) = kedua orang tua. (3) Status kondisi sudah menikah memakai ～ています (結婚しています).'
      },
      {
        title: 'Bertemu Dokter di Rumah Sakit',
        lines: [
          { speaker: 'A', jp: '昨日、頭が 痛かったので、病院 ___1___ 行きました。', id: 'Kemarin karena kepala sakit, saya pergi ke rumah sakit.' },
          { speaker: 'B', jp: 'えっ、大丈夫ですか。とても 心配しましたよ。', id: 'Eh, apakah baik-baik saja? Saya sangat khawatir lho.' },
          { speaker: 'A', jp: 'ありがとうございます。優しい ___2___ に 会いました。', id: 'Terima kasih. Saya bertemu dokter yang ramah.' },
          { speaker: 'B', jp: 'よく 見てもらいましたか。薬は 出ましたか。', id: 'Apakah sudah diperiksa dengan baik? Apakah diberi obat?' },
          { speaker: 'A', jp: 'はい、薬を ___3___ ました。今日は もう 元気です。', id: 'Ya, saya menerima obat. Hari ini sudah sehat lagi.' },
          { speaker: 'B', jp: 'よかったですね。でも、今日は 無理を しないで ください。', id: 'Syukurlah. Tapi hari ini jangan memaksakan diri ya.' }
        ],
        answers: ['へ', '医者', 'もらい'],
        distractors: ['店員', 'あげ'],
        exp: '(1) Arah tujuan pergi ke rumah sakit memakai へ. (2) 医者 (いしゃ) = dokter. (3) Menerima obat dari dokter memakai もらいました.'
      },
      {
        title: 'Bertanya Jalan kepada Polisi',
        lines: [
          { speaker: 'A', jp: 'すみません、この 近くに 駅が ありますが、場所が ___1___ ません。', id: 'Permisi, di dekat sini ada stasiun, tapi saya tidak tahu letaknya.' },
          { speaker: 'B', jp: '私も この 町は 初めてですから、よく 知りません。', id: 'Saya juga baru pertama kali ke kota ini, jadi tidak begitu tahu.' },
          { speaker: 'A', jp: 'どうしましょうか。時間が あまり ありませんね。', id: 'Bagaimana ya? Waktunya tidak banyak lagi ya.' },
          { speaker: 'B', jp: 'あ、あそこの 交番に ___2___ が いますよ。', id: 'Ah, di pos polisi sebelah sana ada polisi lho.' },
          { speaker: 'A', jp: '本当ですね。あの 人に 道を ___3___。', id: 'Benar juga. Ayo bertanya jalan kepada orang itu.' }
        ],
        answers: ['分かり', '警察官', '聞きましょう'],
        distractors: ['生徒', '見ます'],
        exp: '(1) 分かりません = tidak tahu/mengerti. (2) 警察官 (けいさつかん) = polisi. (3) Ajakan bertanya jalan memakai 聞きましょう.'
      },
      {
        title: 'Memperkenalkan Adik',
        lines: [
          { speaker: 'A', jp: 'あそこで 本を 読んでいる 女の 人は ___1___ ですか。', id: 'Perempuan yang sedang membaca buku di sana itu siapa?' },
          { speaker: 'B', jp: 'ああ、私の ___2___ です。高校の 生徒です。', id: 'Oh, itu adik perempuan saya. Murid SMA.' },
          { speaker: 'A', jp: 'そうですか。とても 静かで 優しそうな 人ですね。', id: 'Begitu ya. Terlihat orang yang sangat tenang dan baik hati ya.' },
          { speaker: 'B', jp: 'でも、家では いつも 元気に 歌を 歌っていますよ。', id: 'Tapi di rumah dia selalu bernyanyi dengan ceria lho.' },
          { speaker: 'A', jp: '面白そうですね。弟さん ___3___ いますか。', id: 'Menarik sekali ya. Apakah punya adik laki-laki juga?' },
          { speaker: 'B', jp: 'いいえ、兄弟は 二人だけです。', id: 'Tidak, saudara kandung hanya berdua saja.' }
        ],
        answers: ['だれ', '妹', 'も'],
        distractors: ['兄', 'を'],
        exp: '(1) だれ = siapa. (2) 妹 (いもうと) = adik perempuan (sesuai 女の人). (3) Partikel も menyatakan "juga".'
      },
      {
        title: 'Pekerjaan Ayah dan Ibu',
        lines: [
          { speaker: 'A', jp: 'サントスさんの ___1___ は どんな 仕事を していますか。', id: 'Ayah Santos bekerja sebagai apa?' },
          { speaker: 'B', jp: '父は 会社員です。毎日 電車で 会社へ 通っています。', id: 'Ayah saya karyawan perusahaan. Setiap hari pulang-pergi ke kantor naik kereta.' },
          { speaker: 'A', jp: 'お母さんも 会社で ___2___ いますか。', id: 'Apakah ibumu juga bekerja di perusahaan?' },
          { speaker: 'B', jp: 'いいえ、母は 高校の ___3___ です。英語を 教えています。', id: 'Tidak, ibu saya guru SMA. Beliau mengajar bahasa Inggris.' },
          { speaker: 'A', jp: 'すごいですね！ だから サントスさんも 英語が 上手なんですね。', id: 'Hebat sekali! Pantas saja Santos juga pandai bahasa Inggris ya.' }
        ],
        answers: ['お父さん', '働いて', '先生'],
        distractors: ['弟', '生徒'],
        exp: '(1) Menyebut ayah orang lain memakai お父さん. (2) Sedang bekerja memakai 働いています. (3) 先生 (せんせい) = guru (sesuai 英語を教えています).'
      },
      {
        title: 'Bayi Kakak yang Lucu',
        lines: [
          { speaker: 'A', jp: 'これ、姉の ___1___ の 写真です。見て ください。', id: 'Ini foto bayi kakak perempuan saya. Tolong lihat.' },
          { speaker: 'B', jp: 'わあ、とても 小さくて かわいいですね！ 今 何歳ですか。', id: 'Wah, sangat kecil dan lucu ya! Sekarang umur berapa?' },
          { speaker: 'A', jp: 'まだ 五か月です。よく 寝て、よく ミルクを ___2___。', id: 'Masih lima bulan. Sering tidur dan banyak minum susu.' },
          { speaker: 'B', jp: '名前は もう 決まりましたか。', id: 'Apakah namanya sudah ditentukan?' },
          { speaker: 'A', jp: 'はい、「はな」です。お姉さん ___3___ とても 元気ですよ。', id: 'Ya, "Hana". Kakak perempuan juga sangat sehat lho.' }
        ],
        answers: ['赤ちゃん', '飲みます', 'も'],
        distractors: ['大人', '食べます'],
        exp: '(1) 赤ちゃん (あかちゃん) = bayi. (2) Minum susu (ミルク) memakai 飲みます. (3) Partikel も menyatakan "juga".'
      },
      {
        title: 'Teman Mahasiswa Asing',
        lines: [
          { speaker: 'A', jp: '昨日、大学で 新しい ___1___ が できました。', id: 'Kemarin saya mendapat teman baru di universitas.' },
          { speaker: 'B', jp: 'いいですね！ どこの 国の 人ですか。', id: 'Bagus sekali! Orang dari negara mana?' },
          { speaker: 'A', jp: 'インドネシアから 来た ___2___ です。名前は リナさんです。', id: 'Mahasiswa asing yang datang dari Indonesia. Namanya Rina.' },
          { speaker: 'B', jp: '日本語は もう たくさん 話せますか。', id: 'Apakah sudah bisa berbicara banyak bahasa Jepang?' },
          { speaker: 'A', jp: 'はい、とても 上手です。今度 一緒に 昼ご飯を ___3___。', id: 'Ya, sangat pandai. Lain kali ayo makan siang bersama.' }
        ],
        answers: ['友達', '留学生', '食べましょう'],
        distractors: ['家族', '警察官'],
        exp: '(1) 友達ができました = mendapat teman. (2) 留学生 (りゅうがくせい) = pelajar/mahasiswa asing. (3) Ajakan makan siang bersama memakai 食べましょう.'
      },
      {
        title: 'Kakak yang Suka Olahraga',
        lines: [
          { speaker: 'A', jp: 'あの 背が 高い ___1___ の 人は だれですか。', id: 'Laki-laki yang tinggi itu siapa?' },
          { speaker: 'B', jp: '私の ___2___ です。大学で サッカーを しています。', id: 'Itu kakak laki-laki saya. Dia bermain sepak bola di universitas.' },
          { speaker: 'A', jp: 'かっこいいですね！ 弟さんも スポーツが 好きですか。', id: 'Keren ya! Apakah adik laki-lakimu juga suka olahraga?' },
          { speaker: 'B', jp: 'いいえ、弟は サッカー ___3___ 音楽の ほうが 好きです。', id: 'Tidak, adik laki-laki lebih suka musik daripada sepak bola.' },
          { speaker: 'A', jp: '兄弟でも 趣味が 違うんですね。面白いです。', id: 'Meskipun saudara kandung, hobinya berbeda ya. Menarik.' }
        ],
        answers: ['男', '兄', 'より'],
        distractors: ['女', 'から'],
        exp: '(1) 男の人 = laki-laki. (2) 兄 (あに) = kakak laki-laki sendiri. (3) Pola perbandingan Aより Bのほうが好きです ("lebih suka B daripada A").'
      },
      {
        title: 'Pegawai Toko yang Ramah',
        lines: [
          { speaker: 'A', jp: 'この デパートは いつも 人が 多くて 賑やかですね。', id: 'Department store ini selalu ramai dan banyak orang ya.' },
          { speaker: 'B', jp: 'ええ、それに あの ___1___ さんは とても 親切ですよ。', id: 'Ya, selain itu pegawai toko di sana sangat ramah lho.' },
          { speaker: 'A', jp: '本当ですか。実は 母の 誕生日の プレゼントを 探しています。', id: 'Benarkah? Sebenarnya saya sedang mencari hadiah ulang tahun ibu.' },
          { speaker: 'B', jp: 'じゃあ、あの 人 ___2___ 聞いて みましょう。', id: 'Kalau begitu, ayo coba bertanya kepada orang itu.' },
          { speaker: 'A', jp: 'ありがとう。いい かばんが 見つかると ___3___ ね。', id: 'Terima kasih. Semoga bisa menemukan tas yang bagus ya.' }
        ],
        answers: ['店員', 'に', 'いいです'],
        distractors: ['医者', 'を'],
        exp: '(1) 店員さん (てんいんさん) = pegawai toko. (2) Orang yang ditanyai memakai partikel に. (3) ～といいですね = semoga ....'
      },
      {
        title: 'Hadiah Sweter dari Ibu',
        lines: [
          { speaker: 'A', jp: 'きれいな 青い セーターですね。どこで 買いましたか。', id: 'Sweter biru yang bagus ya. Beli di mana?' },
          { speaker: 'B', jp: 'これは 先月 ___1___ が 私に くれたんです。', id: 'Ini bulan lalu ibu saya berikan kepada saya.' },
          { speaker: 'A', jp: 'わあ、素敵ですね！ お母さんが 選んだんですか。', id: 'Wah, bagus sekali! Apakah ibumu yang memilihnya?' },
          { speaker: 'B', jp: 'はい。私より 姉の ほうが 買い物に 詳しいので、二人 ___2___ 選んだそうです。', id: 'Ya. Karena kakak perempuan lebih tahu soal belanja daripada saya, katanya mereka memilih berdua.' },
          { speaker: 'A', jp: 'とても 優しい ご家族ですね。大切 ___3___ 着て ください。', id: 'Keluarga yang sangat baik hati ya. Tolong dipakai dengan baik.' }
        ],
        answers: ['母', 'で', 'に'],
        distractors: ['姉', 'を'],
        exp: '(1) 母 (はは) = ibu sendiri (dijawab お母さん oleh lawan bicara). (2) Jumlah orang pelaku aksi memakai で (二人で = berdua). (3) Kata sifat な + に mengubah menjadi kata keterangan (大切に着る).'
      },
      {
        title: 'Membeli Tiket untuk Dewasa dan Anak',
        lines: [
          { speaker: 'A', jp: 'いらっしゃいませ。切符は 何枚 ___1___ か。', id: 'Selamat datang. Tiketnya berapa lembar?' },
          { speaker: 'B', jp: '___2___ を 二枚と、子供を 一枚 お願いします。', id: 'Tolong dua lembar dewasa dan satu lembar anak-anak.' },
          { speaker: 'A', jp: 'かしこまりました。全部で 二千円に なります。', id: 'Baik. Totalnya menjadi dua ribu yen.' },
          { speaker: 'B', jp: 'すみません、赤ちゃんも 切符が 要りますか。', id: 'Permisi, apakah bayi juga perlu tiket?' },
          { speaker: 'A', jp: 'いいえ、赤ちゃんは 要りませんよ。どうぞ ___3___ 楽しんで ください。', id: 'Tidak, bayi tidak perlu lho. Silakan bersenang-senang dengan santai.' }
        ],
        answers: ['です', '大人', 'ゆっくり'],
        distractors: ['生徒', 'すぐに'],
        exp: '(1) 何枚ですか = berapa lembar? (2) 大人 (おとな) = orang dewasa (pasangan 子供). (3) ゆっくり楽しんでください = silakan menikmati dengan santai.'
      },
      {
        title: 'Teman yang Pandai Bahasa Inggris',
        lines: [
          { speaker: 'A', jp: 'あそこに 立っている 人は 田中さんの ___1___ ですか。', id: 'Orang yang berdiri di sana itu pacar perempuanmu, Tanaka?' },
          { speaker: 'B', jp: 'いいえ、同じ 会社の 友達です。彼女は ___2___ が とても 上手ですよ。', id: 'Bukan, teman sekantor. Dia (perempuan) sangat pandai bahasa Inggris lho.' },
          { speaker: 'A', jp: 'へえ、外国に 住んでいた ことが ありますか。', id: 'Wah, apakah pernah tinggal di luar negeri?' },
          { speaker: 'B', jp: 'はい、学生の 時、アメリカに 二年 住んでいました。', id: 'Ya, saat masih mahasiswa, dia tinggal di Amerika selama dua tahun.' },
          { speaker: 'A', jp: 'すごいですね。私も 英語を 教えて ___3___ たいです。', id: 'Hebat ya. Saya juga ingin diajari bahasa Inggris.' }
        ],
        answers: ['彼女', '英語', 'もらい'],
        distractors: ['彼', 'あげ'],
        exp: '(1) 彼女 (かのじょ) = pacar perempuan / dia perempuan. (2) 英語 (えいご) = bahasa Inggris (sesuai アメリカ). (3) 教えてもらいたい = ingin menerima bantuan pengajaran (diajari).'
      },
      {
        title: 'Murid-murid di Ruang Kelas',
        lines: [
          { speaker: 'A', jp: '山田先生、この クラスには ___1___ が 何人 いますか。', id: 'Yamada-sensei, di kelas ini ada berapa murid?' },
          { speaker: 'B', jp: '全部で 二十人 います。男の子が 十人、女の子が 十人です。', id: 'Totalnya ada 20 orang. Laki-laki 10 orang, perempuan 10 orang.' },
          { speaker: 'A', jp: 'ちょうど 半分ずつですね。みんな ___2___ に 勉強していますか。', id: 'Pas setengah-setengah ya. Apakah semuanya belajar dengan semangat/serius?' },
          { speaker: 'B', jp: 'はい、とても 元気な クラスです。よく 質問も しますよ。', id: 'Ya, kelas yang sangat bersemangat. Mereka juga sering bertanya lho.' },
          { speaker: 'A', jp: '楽しそうですね。今度 先生の 授業を ___3___ みたいです。', id: 'Kelihatannya menyenangkan ya. Lain kali saya ingin mencoba melihat pelajaran Sensei.' }
        ],
        answers: ['生徒', '元気', '見て'],
        distractors: ['会社員', '食べて'],
        exp: '(1) 生徒 (せいと) = murid sekolah. (2) 元気に = dengan bersemangat (kata sifat な + に). (3) 見てみたい = ingin mencoba melihat.'
      },
      {
        title: 'Membantu Pekerjaan Rumah',
        lines: [
          { speaker: 'A', jp: '日曜日は いつも 家で 何を していますか。', id: 'Hari Minggu biasanya melakukan apa di rumah?' },
          { speaker: 'B', jp: '午前中は 台所で ___1___ の 料理を 手伝います。', id: 'Pagi hari saya membantu masakan ibu di dapur.' },
          { speaker: 'A', jp: 'えらいですね！ どんな 料理を 作りますか。', id: 'Hebat ya! Masakan seperti apa yang dibuat?' },
          { speaker: 'B', jp: 'カレーや 野菜スープを 作ります。父も 弟も とても ___2___ くれます。', id: 'Membuat kari dan sup sayur. Ayah dan adik laki-laki sangat senang.' },
          { speaker: 'A', jp: '家族 みんなで 食べる ご飯は 一番 ___3___ ですね。', id: 'Makanan yang dimakan bersama seluruh keluarga paling enak ya.' }
        ],
        answers: ['母', '喜んで', '美味しい'],
        distractors: ['店員', '辛い'],
        exp: '(1) 母の料理 = masakan ibu. (2) 喜んでくれます = senang/gembira (untuk kita). (3) 一番美味しい = paling enak.'
      }
    ]
  },
  {
    id: 'noun-time',
    icon: '📅',
    title: 'Waktu, Kalender & Musim',
    furigana: [
      ['<u>午前</u>九時に 会社へ 行きます。', ['ごご', 'ごぜん', 'じかん', 'ゆうがた'], 1, '午前九時に会社へ行きます。', 'Pergi ke perusahaan jam 9 pagi.', 'Kanji 午前 dibaca ごぜん (gozen = pagi / AM).'],
      ['<u>時間</u>が ありませんから、急ぎます。', ['じかん', 'とけい', 'いま', 'やすみ'], 0, '時間がありませんから、急ぎます。', 'Karena tidak ada waktu, saya terburu-buru.', 'Kanji 時間 dibaca じかん (jikan = waktu).'],
      ['<u>今</u>、何時ですか。', ['きょう', 'いま', 'あさ', 'ひる'], 1, '今、何時ですか。', 'Sekarang jam berapa?', 'Kanji 今 dibaca いま (ima = sekarang).'],
      ['<u>朝</u>、パンと 卵を 食べます。', ['ひる', 'よる', 'あさ', 'ゆうがた'], 2, '朝、パンと卵を食べます。', 'Pagi hari saya makan roti dan telur.', 'Kanji 朝 dibaca あさ (asa = pagi).'],
      ['<u>昼</u>に 友達と 会います。', ['あさ', 'ひる', 'ばん', 'ごぜん'], 1, '昼に友達と会います。', 'Siang hari saya bertemu teman.', 'Kanji 昼 dibaca ひる (hiru = siang).'],
      ['<u>夕方</u>に 空が 赤く なりました。', ['ごぜん', 'ごご', 'ゆうがた', 'まいばん'], 2, '夕方に空が赤くなりました。', 'Sore hari langit menjadi merah.', 'Kanji 夕方 dibaca ゆうがた (yuugata = sore).'],
      ['<u>夜</u>、静かに 本を 読みます。', ['あさ', 'ひる', 'よる', 'はる'], 2, '夜、静かに本を読みます。', 'Malam hari saya membaca buku dengan tenang.', 'Kanji 夜 dibaca よる (yoru = malam).'],
      ['<u>午後</u>三時に 会議が あります。', ['ごぜん', 'ごご', 'ゆうがた', 'じかん'], 1, '午後三時に会議があります。', 'Jam 3 siang ada rapat.', 'Kanji 午後 dibaca ごご (gogo = siang/sore / PM).'],
      ['<u>毎朝</u> 公園を 走ります。', ['まいにち', 'まいばん', 'まいあさ', 'まいしゅう'], 2, '毎朝公園を走ります。', 'Setiap pagi saya berlari di taman.', 'Kanji 毎朝 dibaca まいあさ (maiasa = setiap pagi).'],
      ['<u>毎晩</u> 十時に 寝ます。', ['まいあさ', 'まいばん', 'まいとし', 'まいつき'], 1, '毎晩十時に寝ます。', 'Setiap malam saya tidur jam 10.', 'Kanji 毎晩 dibaca まいばん (maiban = setiap malam).'],
      ['<u>毎月</u> 両親に 電話します。', ['まいしゅう', 'まいつき', 'まいとし', 'まいにち'], 1, '毎月両親に電話します。', 'Setiap bulan saya menelepon orang tua.', 'Kanji 毎月 dibaca まいつき (maitsuki = setiap bulan).'],
      ['<u>毎年</u> 夏に 海へ 行きます。', ['まいしゅう', 'まいつき', 'まいとし', 'ことし'], 2, '毎年夏に海へ行きます。', 'Setiap tahun di musim panas pergi ke laut.', 'Kanji 毎年 dibaca まいとし (maitoshi = setiap tahun).'],
      ['<u>今週</u>の 金曜日に テストが あります。', ['せんしゅう', 'こんしゅう', 'らいしゅう', 'まいしゅう'], 1, '今週の金曜日にテストがあります。', 'Hari Jumat minggu ini ada ujian.', 'Kanji 今週 dibaca こんしゅう (konshuu = minggu ini).'],
      ['<u>先週</u>、新しい 靴を 買いました。', ['せんしゅう', 'こんしゅう', 'らいしゅう', 'せんげつ'], 0, '先週、新しい靴を買いました。', 'Minggu lalu saya membeli sepatu baru.', 'Kanji 先週 dibaca せんしゅう (senshuu = minggu lalu).'],
      ['<u>来週</u>、東京へ 出張します。', ['せんしゅう', 'こんしゅう', 'らいしゅう', 'らいげつ'], 2, '来週、東京へ出張します。', 'Minggu depan saya dinas ke Tokyo.', 'Kanji 来週 dibaca らいしゅう (raishuu = minggu depan).'],
      ['<u>今月</u>は とても 忙しいです。', ['せんげつ', 'こんげつ', 'らいげつ', 'ことし'], 1, '今月はとても忙しいです。', 'Bulan ini sangat sibuk.', 'Kanji 今月 dibaca こんげつ (kongetsu = bulan ini).'],
      ['<u>先月</u>、新しい 部屋に 引っ越しました。', ['せんげつ', 'こんげつ', 'らいげつ', 'きょねん'], 0, '先月、新しい部屋に引っ越しました。', 'Bulan lalu saya pindah ke kamar baru.', 'Kanji 先月 dibaca せんげつ (sengetsu = bulan lalu).'],
      ['<u>今年</u>は 日本語を 頑張ります。', ['きょねん', 'ことし', 'らいねん', 'こんげつ'], 1, '今年は日本語を頑張ります。', 'Tahun ini saya semangat belajar bahasa Jepang.', 'Kanji 今年 dibaca ことし (kotoshi = tahun ini).'],
      ['<u>週末</u>は 家で ゆっくり 休みます。', ['やすみ', 'しゅうまつ', 'きせつ', 'まいしゅう'], 1, '週末は家でゆっくり休みます。', 'Akhir pekan saya istirahat santai di rumah.', 'Kanji 週末 dibaca しゅうまつ (shuumatsu = akhir pekan).'],
      ['日本の <u>秋</u>は 涼しいです。', ['はる', 'なつ', 'あき', 'ふゆ'], 2, '日本の秋は涼しいです。', 'Musim gugur di Jepang sejuk.', 'Kanji 秋 dibaca あき (aki = musim gugur).'],
      ['<u>冬</u>は 毎日 とても 寒いです。', ['はる', 'なつ', 'あき', 'ふゆ'], 3, '冬は毎日とても寒いです。', 'Musim dingin setiap hari sangat dingin.', 'Kanji 冬 dibaca ふゆ (fuyu = musim dingin).']
    ],
    grammar: [
      ['あしたは やすみですから、はやく おき（　　）いいです。', ['ないで', 'なくても', 'ては', 'てから'], 1, '明日は休みですから、早く起きなくてもいいです。', 'Karena besok libur, tidak perlu bangun cepat.', 'Pola "tidak perlu/tidak harus" adalah ～なくてもいいです.'],
      ['まいばん 十一じ（　　）ねます。', ['を', 'で', 'に', 'へ'], 2, '毎晩十一時に寝ます。', 'Setiap malam tidur jam 11.', 'Waktu spesifik (jam) ditandai dengan partikel に.'],
      ['きのうは とても あつ（　　）です。', ['い', 'かった', 'くなかった', 'でした'], 1, '昨日はとても暑かったです。', 'Kemarin sangat panas.', 'Bentuk lampau positif Kata Sifat い: 暑い → 暑かったです.'],
      ['しゅうまつは 本を よんだり、テレビを み（　　）します。', ['て', 'たり', 'ながら', 'から'], 1, '週末は本を読んだり、テレビを見たりします。', 'Akhir pekan membaca buku, menonton TV, dll.', 'Pasangan ～たり adalah ～たりします.'],
      ['らいげつ くにへ かえる（　　）です。', ['こと', 'つもり', 'ほう', 'とき'], 1, '来月国へ帰るつもりです。', 'Bulan depan berencana pulang ke negara asal.', 'Bentuk kamus + つもりです menyatakan rencana/niat.'],
      ['あさごはんを たべた（　　）、はを みがきます。', ['まえに', 'あとで', 'ながら', 'より'], 1, '朝ご飯を食べたあとで、歯を磨きます。', 'Setelah sarapan, menggosok gigi.', 'Kata kerja bentuk ～た (食べた) + あとで berarti "setelah".'],
      ['いま なんじです（　　）。', ['ね', 'よ', 'か', 'の'], 2, '今何時ですか。', 'Sekarang jam berapa?', 'Kalimat tanya diakhiri partikel か.'],
      ['きょねんの ふゆは あまり さむく（　　）。', ['ありました', 'ありませんでした', 'でした', 'じゃありません'], 1, '去年の冬はあまり寒くありませんでした。', 'Musim dingin tahun lalu tidak terlalu dingin.', 'Bentuk lampau negatif Kata Sifat い: 寒くありませんでした.'],
      ['はる（　　）あきと どちらが すきですか。', ['に', 'で', 'と', 'を'], 2, '春と秋とどちらが好きですか。', 'Antara musim semi dan musim gugur, mana yang lebih suka?', 'Pola tanya perbandingan dua hal: Aと Bと どちらが.'],
      ['ごご 三じ（　　）ここへ きて ください。', ['まで', 'までに', 'から', 'より'], 1, '午後三時までにここへ来てください。', 'Tolong datang ke sini paling lambat jam 3 sore.', 'までに menyatakan batas waktu ("paling lambat ...").'],
      ['まいにち にほんごを 二じかん（　　）べんきょうします。', ['ごろ', 'ぐらい', 'から', 'まで'], 1, '毎日日本語を二時間ぐらい勉強します。', 'Setiap hari belajar bahasa Jepang sekitar 2 jam.', 'Untuk durasi ("sekitar/kira-kira"), gunakan ぐらい (sedangkan ごろ untuk titik jam).'],
      ['まいあさ 七じ（　　）いえを でます。', ['ごろ', 'ぐらい', 'より', 'だけ'], 0, '毎朝七時ごろ家を出ます。', 'Setiap pagi keluar rumah sekitar jam 7.', 'Untuk perkiraan titik waktu (jam 7), gunakan ごろ.'],
      ['ことしは いそがしい（　　）、りょこうへ いけません。', ['が', 'ので', 'けれど', 'より'], 1, '今年は忙しいので、旅行へ行けません。', 'Karena tahun ini sibuk, tidak bisa pergi berwisata.', 'ので menyatakan alasan ("karena").'],
      ['せんしゅうの にちようびは ひま（　　）。', ['です', 'でした', 'かった', 'ます'], 1, '先週の日曜日は暇でした。', 'Hari Minggu minggu lalu senggang.', 'Bentuk lampau Kata Sifat な (暇) adalah 暇でした.'],
      ['もう よる おそいです（　　）、かえりましょう。', ['が', 'から', 'けれど', 'より'], 1, 'もう夜遅いですから、帰りましょう。', 'Karena malam sudah larut, ayo pulang.', 'から menghubungkan alasan dengan ajakan 帰りましょう.'],
      ['らいしゅう テストが ある（　　）おもいます。', ['が', 'を', 'と', 'に'], 2, '来週テストがあると思います。', 'Menurut saya minggu depan ada ujian.', 'Bentuk biasa + と思います menyatakan pendapat/dugaan.'],
      ['まいとし なつやすみに うみへ（　　）。', ['いきます', 'いきました', 'いっています', 'いって'], 0, '毎年夏休みに海へ行きます。', 'Setiap tahun saat libur musim panas pergi ke laut.', 'Kebiasaan rutin (毎年) memakai bentuk sopan sekarang ～ます.'],
      ['じかんが あります（　　）、ゆっくり たべましょう。', ['が', 'から', 'けれど', 'より'], 1, '時間がありますから、ゆっくり食べましょう。', 'Karena ada waktu, ayo makan dengan santai.', 'から menyatakan sebab ("karena ada waktu").'],
      ['あきに なって、すずしく（　　）。', ['しました', 'なりました', 'いました', 'ありました'], 1, '秋になって、涼しくなりました。', 'Masuk musim gugur, menjadi sejuk.', 'Perubahan alami Kata Sifat い: 涼しく + なりました.'],
      ['きのうは やすみ（　　）。（Bukan）', ['じゃありません', 'じゃありませんでした', 'ありません', 'いませんでした'], 1, '昨日は休みじゃありませんでした。', 'Kemarin bukan hari libur.', 'Lampau negatif nominal sopan adalah じゃありませんでした.'],
      ['あさっての ごぜん（　　）ひまですか。', ['は', 'を', 'で', 'へ'], 0, 'あさっての午前は暇ですか。', 'Apakah lusa pagi senggang?', 'Partikel は menandai topik waktu yang ditanyakan.']
    ],
    arrange: [
      ['Minggu lalu saya pergi ke laut.', ['先週', '海', 'へ', '行き', 'ました。'], 'Karena 先週 (minggu lalu), gunakan bentuk lampau 行きました.'],
      ['Sekarang jam berapa?', ['今、', '何時', 'です', 'か。'], 'Kalimat tanya jam: 今、何時ですか.'],
      ['Besok adalah hari libur.', ['明日', 'は', '休み', 'です。'], 'Kalimat nominal sederhana: 明日は休みです.'],
      ['Setiap malam saya tidur jam 10.', ['毎晩', '10時', 'に', '寝ます。'], 'Jam spesifik diikuti partikel に sebelum 寝ます.'],
      ['Bulan depan saya berencana pulang ke negara asal.', ['来月', '国へ', '帰る', 'つもりです。'], 'Bentuk kamus 帰る + つもりです menyatakan rencana.'],
      ['Musim dingin tahun lalu sangat dingin.', ['去年の', '冬は', 'とても', '寒かったです。'], 'Lampau Kata Sifat い: 寒い → 寒かったです.'],
      ['Setiap pagi saya berlari di taman.', ['毎朝', '公園', 'を', '走ります。'], 'Area lari (公園) diikuti を走ります.'],
      ['Saya minum kopi setelah makan siang.', ['昼ご飯の', 'あとで', 'コーヒーを', '飲みます。'], 'Kata benda + のあとで berarti "setelah".'],
      ['Saat senggang, saya membaca buku.', ['暇な', 'とき、', '本を', '読みます。'], 'Kata Sifat な (暇) memakai な sebelum とき.'],
      ['Karena besok sibuk, saya tidak pergi.', ['明日は', '忙しいので、', '行き', 'ません。'], '忙しいので (karena sibuk) + 行きません.'],
      ['Antara musim semi dan musim gugur, mana yang lebih suka?', ['春と', '秋と', 'どちらが', '好きですか。'], 'Perbandingan dua hal: Aと Bと どちらが好きですか.', ['秋と春とどちらが好きですか。']],
      ['Sebaiknya cepat tidur.', ['早く', '寝た', 'ほうが', 'いいです。'], 'Pola saran: bentuk ～た (寝た) + ほうがいいです.'],
      ['Setiap tahun pergi ke gunung saat musim panas.', ['毎年', '夏に', '山へ', '行きます。'], '毎年 + 夏に + 山へ行きます.'],
      ['Sore hari langit menjadi gelap.', ['夕方に', '空が', '暗く', 'なりました。'], '暗くなりました menyatakan perubahan menjadi gelap.'],
      ['Minggu ini tidak perlu datang ke sekolah.', ['今週は', '学校へ', '来なくても', 'いいです。'], '来なくてもいいです berarti "tidak perlu datang".'],
      ['Bulan lalu saya membeli komputer baru.', ['先月', '新しい', 'パソコンを', '買いました。'], '先月 (bulan lalu) menggunakan lampau 買いました.'],
      ['Jam 3 siang ada kelas bahasa Jepang.', ['午後3時に', '日本語の', '授業が', 'あります。'], 'Jam 3 sore 午後3時に + 日本語の授業があります.'],
      ['Kemarin bukan hari Minggu.', ['昨日は', '日曜日', 'じゃ', 'ありませんでした。'], 'Lampau negatif nominal: じゃありませんでした.'],
      ['Setiap bulan saya menelepon orang tua.', ['毎月', '両親', 'に', '電話します。'], 'Penerima telepon ditandai partikel に.'],
      ['Saya membaca koran sebelum bekerja.', ['仕事の', 'まえに', '新聞を', '読みます。'], 'Kata benda + のまえに berarti "sebelum".'],
      ['Tahun ini saya ingin pergi ke Jepang.', ['今年', '日本へ', '行きたい', 'です。'], 'Keinginan pergi memakai 行きたいです.']
    ],
    dialog: [
      {
        title: 'Kebiasaan Bangun Pagi',
        lines: [
          { speaker: 'A', jp: '山田さんは 毎朝 何時 ___1___ 起きますか。', id: 'Yamada-san setiap pagi bangun jam berapa?' },
          { speaker: 'B', jp: '六時に 起きて、公園を 少し 走ります。', id: 'Bangun jam 6, lalu berlari sebentar di taman.' },
          { speaker: 'A', jp: 'すごいですね！ それから 朝ご飯を ___2___ か。', id: 'Hebat ya! Setelah itu apakah makan sarapan?' },
          { speaker: 'B', jp: 'はい、パンと 卵を 食べて、コーヒーを 飲みます。', id: 'Ya, makan roti dan telur, lalu minum kopi.' },
          { speaker: 'A', jp: '早いですね。私は ___3___ 七時ごろ 起きます。', id: 'Cepat sekali ya. Saya setiap hari bangun sekitar jam 7.' },
          { speaker: 'B', jp: '朝 早く 起きると、気持ちがいいですよ。', id: 'Kalau bangun pagi-pagi, rasanya segar lho.' }
        ],
        answers: ['に', '食べます', '毎日'],
        distractors: ['で', '寝ます'],
        exp: '(1) Waktu spesifik jam diikuti partikel に. (2) 朝ご飯を食べます = makan sarapan. (3) 毎日 (まいにち) = setiap hari.'
      },
      {
        title: 'Ajakan Akhir Pekan',
        lines: [
          { speaker: 'A', jp: '今週の ___1___ は 何か 予定が ありますか。', id: 'Apakah ada rencana untuk akhir pekan minggu ini?' },
          { speaker: 'B', jp: 'いいえ、土曜日も 日曜日も 暇ですよ。', id: 'Tidak, hari Sabtu maupun Minggu senggang lho.' },
          { speaker: 'A', jp: 'じゃあ、土曜日に 一緒に 映画を ___2___ か。', id: 'Kalau begitu, hari Sabtu maukah menonton film bersama?' },
          { speaker: 'B', jp: 'いいですね！ 何の 映画を 見ますか。', id: 'Bagus sekali! Menonton film apa?' },
          { speaker: 'A', jp: '新しい アニメの 映画です。午後 二時 ___3___ 駅で 会いましょう。', id: 'Film anime baru. Ayo bertemu di stasiun pada jam 2 siang.' },
          { speaker: 'B', jp: '分かりました。楽しみに しています。', id: 'Baik, saya tunggu dengan senang hati.' }
        ],
        answers: ['週末', '見ません', 'に'],
        distractors: ['先週', 'を'],
        exp: '(1) 週末 (しゅうまつ) = akhir pekan. (2) Ajakan sopan memakai ～ませんか (見ませんか). (3) Waktu spesifik jam 2 memakai に.'
      },
      {
        title: 'Musim Favorit di Jepang',
        lines: [
          { speaker: 'A', jp: '日本の ___1___ の 中で、いつが 一番 好きですか。', id: 'Di antara musim di Jepang, kapan yang paling kamu suka?' },
          { speaker: 'B', jp: '私は ___2___ が 一番 好きです。暖かくて、桜が きれいですから。', id: 'Saya paling suka musim semi. Karena hangat dan sakura indah.' },
          { speaker: 'A', jp: '私も 花見が 大好きです。秋も 涼しくて いいですよね。', id: 'Saya juga sangat suka hanami. Musim gugur juga sejuk dan enak ya.' },
          { speaker: 'B', jp: 'そうですね。食べ物が 美味しいですから、秋も 好きです。', id: 'Benar juga. Karena makanannya enak, saya suka musim gugur juga.' },
          { speaker: 'A', jp: 'でも、___3___ は 毎日 ちょっと 寒すぎますね。', id: 'Tapi musim dingin setiap hari agak terlalu dingin ya.' }
        ],
        answers: ['季節', '春', '冬'],
        distractors: ['夏', '時間'],
        exp: '(1) 季節 (きせつ) = musim. (2) 春 (はる) = musim semi (hangat & sakura). (3) 冬 (ふゆ) = musim dingin (寒すぎます).'
      },
      {
        title: 'Kegiatan Hari Libur',
        lines: [
          { speaker: 'A', jp: '昨日は ___1___ でしたか。どこかへ 出かけましたか。', id: 'Apakah kemarin hari libur? Apakah pergi keluar ke suatu tempat?' },
          { speaker: 'B', jp: 'いいえ、雨が 降っていたので、一日中 家に いました。', id: 'Tidak, karena turun hujan, seharian saya berada di rumah.' },
          { speaker: 'A', jp: '家で 何を していましたか。', id: 'Melakukan apa di rumah?' },
          { speaker: 'B', jp: '本を 読んだり、音楽を ___2___ しました。ゆっくり 休めましたよ。', id: 'Membaca buku, mendengarkan musik, dll. Bisa istirahat dengan santai lho.' },
          { speaker: 'A', jp: 'いいですね。明日は 朝から 仕事が ___3___ から、今夜は 早く 寝ます。', id: 'Bagus ya. Karena besok dari pagi ada pekerjaan, malam ini saya tidur cepat.' }
        ],
        answers: ['休み', '聞いたり', 'あります'],
        distractors: ['います', '聞いて'],
        exp: '(1) 休み (やすみ) = libur. (2) Pasangan 読んだり adalah 聞いたりしました. (3) Keberadaan jadwal/pekerjaan memakai あります.'
      },
      {
        title: 'Rencana Pergi ke Jepang',
        lines: [
          { speaker: 'A', jp: '___1___、日本へ 留学する つもりです。', id: 'Tahun depan saya berencana studi ke Jepang.' },
          { speaker: 'B', jp: 'すごいですね！ 何月 ___2___ 行きますか。', id: 'Hebat sekali! Mulai bulan berapa perginya?' },
          { speaker: 'A', jp: '四月からです。東京の 日本語学校で 勉強します。', id: 'Mulai bulan April. Saya akan belajar di sekolah bahasa Jepang di Tokyo.' },
          { speaker: 'B', jp: 'どのぐらい 日本に いますか。', id: 'Kira-kira berapa lama berada di Jepang?' },
          { speaker: 'A', jp: '一年の 予定です。母の 誕生日の ___3___ に 国へ 帰ります。', id: 'Rencananya satu tahun. Saya pulang ke negara asal sebelum ulang tahun ibu.' }
        ],
        answers: ['来年', 'から', 'まえ'],
        distractors: ['去年', 'あと'],
        exp: '(1) 来年 (らいねん) = tahun depan (sesuai つもりです). (2) から = dari/mulai (dijawab 四月からです). (3) 誕生日のまえに = sebelum ulang tahun.'
      },
      {
        title: 'Jam Kerja di Kantor',
        lines: [
          { speaker: 'A', jp: '田中さんの 会社は 毎日 何時 ___1___ 始まりますか。', id: 'Perusahaan Tanaka setiap hari mulai jam berapa?' },
          { speaker: 'B', jp: '午前 九時に 始まります。そして、午後 五時 ___2___ 働きます。', id: 'Mulai jam 9 pagi. Lalu bekerja sampai jam 5 sore.' },
          { speaker: 'A', jp: '昼休みは 何時から ですか。', id: 'Istirahat siang dari jam berapa?' },
          { speaker: 'B', jp: '十二時から 一時までです。一時間 ___3___ あります。', id: 'Dari jam 12 sampai jam 1. Ada sekitar satu jam.' },
          { speaker: 'A', jp: 'ちょうど いいですね。残業は あまり ありませんか。', id: 'Pas sekali ya. Apakah tidak terlalu banyak lembur?' },
          { speaker: 'B', jp: 'はい、たいてい 六時ごろ 家へ 帰ります。', id: 'Ya, biasanya pulang ke rumah sekitar jam 6.' }
        ],
        answers: ['に', 'まで', 'ぐらい'],
        distractors: ['ごろ', 'を'],
        exp: '(1) Titik waktu mulai memakai に. (2) Batas akhir waktu memakai まで ("sampai"). (3) Perkiraan durasi (一時間) memakai ぐらい.'
      },
      {
        title: 'Janji Pertemuan Sore Hari',
        lines: [
          { speaker: 'A', jp: 'すみません、___1___ 何時ですか。', id: 'Permisi, sekarang jam berapa?' },
          { speaker: 'B', jp: '午後 三時 四十分です。何か 予定が ありますか。', id: 'Jam 3.40 sore. Apakah ada jadwal sesuatu?' },
          { speaker: 'A', jp: 'はい、四時 ___2___ 駅へ 行かなければなりません。', id: 'Ya, saya harus pergi ke stasiun paling lambat jam 4.' },
          { speaker: 'B', jp: 'あと 二十分ですね。友達と 会うんですか。', id: 'Tinggal 20 menit lagi ya. Mau bertemu teman?' },
          { speaker: 'A', jp: 'ええ。___3___ が ありませんから、急ぎます。また 明日！', id: 'Ya. Karena tidak ada waktu, saya buru-buru. Sampai besok!' }
        ],
        answers: ['今', 'までに', '時間'],
        distractors: ['昨日', '季節'],
        exp: '(1) 今 (いま) = sekarang. (2) までに = paling lambat (batas waktu). (3) 時間がありません = tidak ada waktu.'
      },
      {
        title: 'Pindah Rumah Bulan Lalu',
        lines: [
          { speaker: 'A', jp: '新しい アパートは どうですか。もう 慣れましたか。', id: 'Bagaimana apartemen barunya? Apakah sudah terbiasa?' },
          { speaker: 'B', jp: 'はい、___1___ 引っ越しましたが、とても 住みやすいです。', id: 'Ya, saya pindah bulan lalu, dan sangat nyaman ditinggali.' },
          { speaker: 'A', jp: 'それは よかったですね。駅の 近くですか。', id: 'Syukurlah kalau begitu. Apakah dekat stasiun?' },
          { speaker: 'B', jp: 'ええ、歩いて 五分です。___2___ は 忙しいので、まだ 荷物が 多いですが。', id: 'Ya, jalan kaki 5 menit. Karena bulan ini sibuk, barang-barang masih banyak sih.' },
          { speaker: 'A', jp: 'じゃあ、___3___ の 日曜日に 手伝いに 行きましょうか。', id: 'Kalau begitu, hari Minggu minggu depan maukah saya datang membantu?' }
        ],
        answers: ['先月', '今月', '来週'],
        distractors: ['来月', '先週'],
        exp: '(1) 先月 (せんげつ) = bulan lalu (lampau 引っ越しました). (2) 今月 (こんげつ) = bulan ini (sekarang 忙しい). (3) 来週 (らいしゅう) = minggu depan (ajakan masa depan).'
      },
      {
        title: 'Liburan Musim Panas Setiap Tahun',
        lines: [
          { speaker: 'A', jp: 'もうすぐ 八月ですね。夏休みは どこかへ 行きますか。', id: 'Sebentar lagi bulan Agustus ya. Libur musim panas mau pergi ke mana?' },
          { speaker: 'B', jp: 'はい、___1___ 夏に 家族と 海へ 行きます。', id: 'Ya, setiap tahun di musim panas saya pergi ke laut bersama keluarga.' },
          { speaker: 'A', jp: 'いいですね！ 海で 泳いだり、魚を ___2___ しますか。', id: 'Bagus ya! Apakah berenang di laut, makan ikan, dll?' },
          { speaker: 'B', jp: 'ええ。でも、___3___ の 夏は とても 暑かったので、少し 大変でした。', id: 'Ya. Tapi musim panas tahun lalu sangat panas, jadi agak berat.' },
          { speaker: 'A', jp: '今年は 涼しい日が 多いといいですね。', id: 'Semoga tahun ini banyak hari yang sejuk ya.' }
        ],
        answers: ['毎年', '食べたり', '去年'],
        distractors: ['来年', '食べて'],
        exp: '(1) 毎年 (まいとし) = setiap tahun. (2) Pasangan 泳いだり adalah 食べたりします. (3) 去年 (きょねん) = tahun lalu (sesuai lampau 暑かった).'
      },
      {
        title: 'Ujian Hari Jumat',
        lines: [
          { speaker: 'A', jp: '___1___ の 金曜日に 日本語の テストが ありますね。', id: 'Hari Jumat minggu ini ada ujian bahasa Jepang ya.' },
          { speaker: 'B', jp: 'はい。私は 毎日 二時間ぐらい 漢字を 勉強しています。', id: 'Ya. Saya setiap hari belajar kanji sekitar dua jam.' },
          { speaker: 'A', jp: 'すごいですね。テストは 午前と ___2___ と どちらですか。', id: 'Hebat ya. Ujiannya pagi atau siang?' },
          { speaker: 'B', jp: '午前 十時からです。九時半までに 教室へ 来て ください。', id: 'Mulai jam 10 pagi. Tolong datang ke kelas paling lambat jam 9.30.' },
          { speaker: 'A', jp: '分かりました。テストが 終わった ___3___、一緒に ご飯を 食べましょう。', id: 'Baik. Setelah ujian selesai, ayo makan bersama.' }
        ],
        answers: ['今週', '午後', 'あとで'],
        distractors: ['先週', 'まえに'],
        exp: '(1) 今週の金曜日 = hari Jumat minggu ini. (2) Lawan kata 午前 (pagi) adalah 午後 (siang/sore). (3) Bentuk ～た + あとで berarti "setelah".'
      },
      {
        title: 'Rutinitas Malam Hari',
        lines: [
          { speaker: 'A', jp: 'リナさんは ___1___ 何時ごろ 寝ますか。', id: 'Rina-san setiap malam tidur sekitar jam berapa?' },
          { speaker: 'B', jp: 'たいてい 十一時ごろ 寝ます。寝る ___2___ に 少し 本を 読みます。', id: 'Biasanya tidur sekitar jam 11. Sebelum tidur membaca buku sebentar.' },
          { speaker: 'A', jp: '健康的な 生活ですね。私は 昨日 遅くまで 仕事を しました。', id: 'Gaya hidup yang sehat ya. Kemarin saya bekerja sampai larut.' },
          { speaker: 'B', jp: 'それは 大変でしたね。今日は 早く 帰った ___3___ が いいですよ。', id: 'Itu berat sekali ya. Hari ini sebaiknya pulang cepat lho.' },
          { speaker: 'A', jp: 'そうですね。今夜は 十時に 寝ます。', id: 'Benar juga. Malam ini saya tidur jam 10.' }
        ],
        answers: ['毎晩', 'まえ', 'ほう'],
        distractors: ['毎朝', 'あと'],
        exp: '(1) 毎晩 (まいばん) = setiap malam. (2) 寝るまえに = sebelum tidur. (3) Saran memakai ～たほうがいいです.'
      },
      {
        title: 'Menelepon Orang Tua Setiap Bulan',
        lines: [
          { speaker: 'A', jp: '国に いる ご両親と よく 話しますか。', id: 'Apakah sering berbicara dengan orang tua yang di negara asal?' },
          { speaker: 'B', jp: 'はい、___1___ 二回 両親に 電話します。', id: 'Ya, setiap bulan dua kali saya menelepon orang tua.' },
          { speaker: 'A', jp: 'いつも 何時ごろ 電話を かけますか。', id: 'Biasanya menelepon sekitar jam berapa?' },
          { speaker: 'B', jp: '日曜日の ___2___ です。みんな 家に いますから。', id: 'Sore hari Minggu. Karena semuanya ada di rumah.' },
          { speaker: 'A', jp: 'いいですね。次の 休みには 国へ 帰る ___3___ ですか。', id: 'Bagus ya. Pada liburan berikutnya apakah berencana pulang ke negara asal?' }
        ],
        answers: ['毎月', '夕方', 'つもり'],
        distractors: ['毎日', 'こと'],
        exp: '(1) 毎月 (まいつき) = setiap bulan. (2) 夕方 (ゆうがた) = sore hari. (3) 帰るつもりですか = apakah berencana pulang?'
      },
      {
        title: 'Hari Kemarin yang Sangat Panas',
        lines: [
          { speaker: 'A', jp: '昨日の 昼は 本当に ___1___ ですね。', id: 'Siang kemarin benar-benar panas ya.' },
          { speaker: 'B', jp: 'ええ、三十五度も ありましたよ。外を 歩くのが 大変でした。', id: 'Ya, sampai 35 derajat lho. Berjalan di luar sangat berat.' },
          { speaker: 'A', jp: 'でも、今日は 少し 風が あって ___2___ なりましたね。', id: 'Tapi hari ini ada sedikit angin dan menjadi sejuk ya.' },
          { speaker: 'B', jp: 'そうですね。明日も これぐらいだと いいですね。', id: 'Benar juga. Semoga besok juga kira-kira seperti ini ya.' },
          { speaker: 'A', jp: '明日は 休みですから、早く 起き ___3___ いいので うれしいです。', id: 'Karena besok libur, saya senang karena tidak perlu bangun cepat.' }
        ],
        answers: ['暑かった', '涼しく', 'なくても'],
        distractors: ['寒かった', 'ては'],
        exp: '(1) Lampau Kata Sifat い: 暑い → 暑かったです. (2) Perubahan menjadi sejuk: 涼しくなりました. (3) Tidak perlu bangun cepat: 起きなくてもいい.'
      },
      {
        title: 'Perbandingan Musim Semi dan Gugur',
        lines: [
          { speaker: 'A', jp: '日本へ 旅行するなら、___1___ と 秋と どちらが いいですか。', id: 'Kalau berwisata ke Jepang, antara musim semi dan musim gugur mana yang lebih baik?' },
          { speaker: 'B', jp: 'どちらも いいですが、私は 秋の ___2___ が おすすめです。', id: 'Keduanya bagus, tapi saya merekomendasikan musim gugur.' },
          { speaker: 'A', jp: 'どうしてですか。桜も きれいだと 聞きましたよ。', id: 'Kenapa? Saya dengar sakura juga indah lho.' },
          { speaker: 'B', jp: '秋は 紅葉が きれいですし、雨が 少ないからです。', id: 'Karena di musim gugur daun musim gugur indah, dan hujannya sedikit.' },
          { speaker: 'A', jp: 'なるほど！ じゃあ、___3___ の 十月に 行く ことに します。', id: 'Begitu ya! Kalau begitu saya putuskan pergi bulan Oktober tahun ini.' }
        ],
        answers: ['春', 'ほう', '今年'],
        distractors: ['冬', '去年'],
        exp: '(1) 春 (はる) = musim semi (sesuai 桜). (2) 秋のほうが = lebih memilih musim gugur. (3) 今年 (ことし) = tahun ini (rencana yang akan datang).'
      },
      {
        title: 'Jadwal Lusa yang Senggang',
        lines: [
          { speaker: 'A', jp: '明日は 仕事が ありますか。', id: 'Apakah besok ada pekerjaan?' },
          { speaker: 'B', jp: 'はい、朝から 夕方まで 会議が あります。とても ___1___ です。', id: 'Ya, dari pagi sampai sore ada rapat. Sangat sibuk.' },
          { speaker: 'A', jp: 'じゃあ、___2___ の 午前は 暇ですか。', id: 'Kalau begitu, apakah lusa pagi senggang?' },
          { speaker: 'B', jp: 'はい、あさっては 休みですから、一日中 大丈夫ですよ。', id: 'Ya, lusa libur, jadi seharian tidak masalah lho.' },
          { speaker: 'A', jp: 'よかった！ じゃあ、あさっての 朝 十時に 喫茶店で ___3___。', id: 'Syukurlah! Kalau begitu ayo bertemu di kafe jam 10 pagi lusa.' }
        ],
        answers: ['忙しい', 'あさって', '会いましょう'],
        distractors: ['きのう', '寝ましょう'],
        exp: '(1) 忙しい (いそがしい) = sibuk. (2) あさって = lusa (dikonfirmasi pada kalimat berikutnya). (3) 会いましょう = ayo bertemu.'
      }
    ]
  },
  {
    id: 'noun-place',
    icon: '🏫',
    title: 'Tempat & Bangunan',
    furigana: [
      ['<u>外国</u>へ 旅行したいです。', ['くに', 'まち', 'むら', 'がいこく'], 3, '外国へ旅行したいです。', 'Ingin berwisata ke luar negeri.', 'Kanji 外国 dibaca がいこく (gaikoku = luar negeri).'],
      ['この <u>場所</u>は とても 静かです。', ['ばしょ', 'まち', 'にわ', 'へや'], 0, 'この場所はとても静かです。', 'Tempat ini sangat tenang.', 'Kanji 場所 dibaca ばしょ (basho = tempat).'],
      ['<u>家</u>の 前に 大きい 木が あります。', ['いえ', 'へや', 'みせ', 'えき'], 0, '家の前に大きい木があります。', 'Di depan rumah ada pohon besar.', 'Kanji 家 dibaca いえ (ie = rumah).'],
      ['私の <u>部屋</u>は 二階に あります。', ['だいどころ', 'げんかん', 'へや', 'にわ'], 2, '私の部屋は二階にあります。', 'Kamar saya ada di lantai dua.', 'Kanji 部屋 dibaca へや (heya = kamar/ruangan).'],
      ['<u>お手洗い</u>は あそこです。', ['おふろ', 'おてあらい', 'げんかん', 'だいどころ'], 1, 'お手洗いはあそこです。', 'Toilet ada di sebelah sana.', 'Kanji お手洗い dibaca おてあらい (otearai = toilet).'],
      ['毎晩 <u>お風呂</u>に 入ります。', ['おてあらい', 'おふろ', 'へや', 'にわ'], 1, '毎晩お風呂に入ります。', 'Setiap malam saya mandi berendam.', 'Kanji お風呂 dibaca おふろ (ofuro = kamar mandi/bak mandi).'],
      ['<u>庭</u>で 犬が 遊んでいます。', ['にわ', 'みち', 'はし', 'かど'], 0, '庭で犬が遊んでいます。', 'Anjing sedang bermain di halaman rumah.', 'Kanji 庭 dibaca にわ (niwa = halaman/taman rumah).'],
      ['<u>学校</u>まで 歩いて 十分です。', ['だいがく', 'がっこう', 'かいしゃ', 'ぎんこう'], 1, '学校まで歩いて十分です。', 'Sampai sekolah 10 menit jalan kaki.', 'Kanji 学校 dibaca がっこう (gakkou = sekolah).'],
      ['<u>教室</u>に 学生が います。', ['きょうしつ', 'としょかん', 'がっこう', 'びょういん'], 0, '教室に学生がいます。', 'Di ruang kelas ada pelajar.', 'Kanji 教室 dibaca きょうしつ (kyoushitsu = ruang kelas).'],
      ['兄は 東京の <u>大学</u>に 通っています。', ['がっこう', 'だいがく', 'かいしゃ', 'くうこう'], 1, '兄は東京の大学に通っています。', 'Kakak saya kuliah di universitas di Tokyo.', 'Kanji 大学 dibaca だいがく (daigaku = universitas).'],
      ['父の <u>会社</u>は 駅の 近くです。', ['かいしゃ', 'ぎんこう', 'こうばん', 'びょういん'], 0, '父の会社は駅の近くです。', 'Perusahaan ayah dekat stasiun.', 'Kanji 会社 dibaca かいしゃ (kaisha = perusahaan).'],
      ['<u>駅</u>で 友達を 待ちます。', ['みせ', 'えき', 'はし', 'まち'], 1, '駅で友達を待ちます。', 'Menunggu teman di stasiun.', 'Kanji 駅 dibaca えき (eki = stasiun).'],
      ['<u>公園</u>で 桜を 見ました。', ['こうばん', 'こうえん', 'くうこう', 'びょういん'], 1, '公園で桜を見ました。', 'Melihat sakura di taman.', 'Kanji 公園 dibaca こうえん (kouen = taman).'],
      ['あの <u>店</u>の パンは 美味しいです。', ['みせ', 'いえ', 'えき', 'まち'], 0, 'あの店のパンは美味しいです。', 'Roti di toko itu enak.', 'Kanji 店 dibaca みせ (mise = toko).'],
      ['<u>映画館</u>で 新しい 映画を 見ました。', ['としょかん', 'えいがかん', 'きっさてん', 'ゆうびんきょく'], 1, '映画館で新しい映画を見ました。', 'Menonton film baru di bioskop.', 'Kanji 映画館 dibaca えいがかん (eigakan = bioskop).'],
      ['<u>交番</u>は 駅の 前に あります。', ['こうえん', 'こうさてん', 'こうばん', 'ぎんこう'], 2, '交番は駅の前にあります。', 'Pos polisi ada di depan stasiun.', 'Kanji 交番 dibaca こうばん (kouban = pos polisi).'],
      ['大きい <u>橋</u>を 渡りました。', ['みち', 'かど', 'はし', 'むら'], 2, '大きい橋を渡りました。', 'Saya menyeberangi jembatan besar.', 'Kanji 橋 dibaca はし (hashi = jembatan).'],
      ['この <u>道</u>を 真っ直ぐ 行って ください。', ['みち', 'はし', 'かど', 'まち'], 0, 'この道を真っ直ぐ行ってください。', 'Tolong jalan lurus di jalan ini.', 'Kanji 道 dibaca みち (michi = jalan).'],
      ['次の <u>角</u>を 左に 曲がります。', ['はし', 'みち', 'かど', 'えき'], 2, '次の角を左に曲がります。', 'Belok kiri di pojok jalan berikutnya.', 'Kanji 角 dibaca かど (kado = sudut/pojok jalan).'],
      ['私の <u>国</u>は インドネシアです。', ['まち', 'むら', 'くに', 'がいこく'], 2, '私の国はインドネシアです。', 'Negara saya adalah Indonesia.', 'Kanji 国 dibaca くに (kuni = negara).'],
      ['この <u>村</u>は 山に 囲まれています。', ['まち', 'むら', 'くに', 'にわ'], 1, 'この村は山に囲まれています。', 'Desa ini dikelilingi gunung.', 'Kanji 村 dibaca むら (mura = desa).']
    ],
    grammar: [
      ['えいがかんへ えいがを み（　　）いきます。', ['で', 'を', 'に', 'が'], 2, '映画館へ映画を見に行きます。', 'Pergi ke bioskop untuk menonton film.', 'Bentuk akar ます (見) + に + 行きます menyatakan tujuan pergi.'],
      ['レストラン（　　）ばんごはんを たべました。', ['に', 'で', 'へ', 'を'], 1, 'レストランで晩ご飯を食べました。', 'Makan malam di restoran.', 'Tempat aktivitas makan ditandai partikel で.'],
      ['（　　）は としょかんです。しずかに して ください。', ['これ', 'この', 'ここ', 'どれ'], 2, 'ここは図書館です。静かにしてください。', 'Di sini perpustakaan. Tolong tenang.', 'Kata tunjuk tempat ("di sini") adalah ここ.'],
      ['えきの まえに タクシーが（　　）。', ['います', 'あります', 'します', 'いきます'], 1, '駅の前にタクシーがあります。', 'Di depan stasiun ada taksi.', 'Taksi adalah benda mati sehingga memakai あります.'],
      ['きっさてん（　　）ともだちと はなしました。', ['に', 'へ', 'で', 'を'], 2, '喫茶店で友達と話しました。', 'Berbicara dengan teman di kafe.', 'Aktivitas berbicara di kafe memakai partikel で.'],
      ['この まちは とても（　　）です。', ['にぎやか', 'にぎやかな', 'にぎやかに', 'にぎやかの'], 0, 'この町はとても賑やかです。', 'Kota ini sangat ramai.', 'Sebelum です, Kata Sifat な (賑やか) tanpa な.'],
      ['へやを きれいに（　　）ました。', ['なり', 'し', 'あり', 'い'], 1, '部屋をきれいにしました。', 'Saya membersihkan (membuat bersih) kamar.', 'Membuat jadi bersih secara sengaja memakai ～にしました.'],
      ['その みち（　　）まっすぐ いって ください。', ['に', 'で', 'を', 'へ'], 2, 'その道を真っ直ぐ行ってください。', 'Tolong jalan lurus menyusuri jalan itu.', 'Jalan yang dilalui (行く/歩く) memakai partikel を.'],
      ['おふろ（　　）はいってから、ねます。', ['を', 'で', 'に', 'へ'], 2, 'お風呂に入ってから、寝ます。', 'Tidur setelah masuk bak mandi.', 'Kata kerja 入る (masuk) memakai partikel に.'],
      ['びょういんへ（　　）なければ なりません。', ['いき', 'いか', 'いっ', 'いく'], 1, '病院へ行かなければなりません。', 'Harus pergi ke rumah sakit.', 'Pola kewajiban memakai bentuk ～ない (行かない → 行かなければ).'],
      ['としょかんの ほんを かり（　　）いきます。', ['で', 'を', 'に', 'が'], 2, '図書館の本を借りに行きます。', 'Pergi untuk meminjam buku perpustakaan.', 'Tujuan pergi: bentuk akar ます (借り) + に + 行きます.'],
      ['この ホテルは ゆうめい（　　）、とても きれいです。', ['で', 'て', 'な', 'に'], 0, 'このホテルは有名で、とてもきれいです。', 'Hotel ini terkenal dan sangat bersih.', 'Menghubungkan Kata Sifat な (有名) memakai で.'],
      ['スーパーは よる 十じ（　　）あいています。', ['から', 'まで', 'より', 'ので'], 1, 'スーパーは夜十時まで開いています。', 'Supermarket buka sampai jam 10 malam.', 'Partikel まで berarti "sampai".'],
      ['こうえんで しゃしんを とって（　　）いいですか。', ['は', 'が', 'も', 'を'], 2, '公園で写真を撮ってもいいですか。', 'Bolehkah mengambil foto di taman?', 'Meminta izin menggunakan ～てもいいですか.'],
      ['くうこうは ここから とても（　　）です。', ['とおい', 'とおく', 'とおいな', 'とおいの'], 0, '空港はここからとても遠いです。', 'Bandara sangat jauh dari sini.', 'Kata Sifat い di akhir kalimat sopan tetap 遠いです.'],
      ['ゆうびんきょくは ぎんこうと ほんやの（　　）に あります。', ['なか', 'うえ', 'あいだ', 'そと'], 2, '郵便局は銀行と本屋の間にあります。', 'Kantor pos ada di antara bank dan toko buku.', 'Pola "di antara A dan B" adalah AとBの間に.'],
      ['あそこ（　　）デパートが あります。', ['を', 'で', 'に', 'へ'], 2, 'あそこにデパートがあります。', 'Di sana ada department store.', 'Lokasi keberadaan benda (あります) ditandai partikel に.'],
      ['だいがくの まえで バス（　　）おります。', ['に', 'で', 'を', 'へ'], 2, '大学の前でバスを降ります。', 'Turun bus di depan universitas.', 'Turun dari kendaraan (降りる) memakai partikel を.'],
      ['まいにち へやを そうじ（　　）います。', ['して', 'し', 'する', 'した'], 0, '毎日部屋を掃除しています。', 'Setiap hari membersihkan kamar.', 'Kebiasaan berulang / sedang berlangsung memakai ～ています.'],
      ['この へやは ひろい（　　）、あかるいです。', ['が', 'し', 'の', 'に'], 1, 'この部屋は広いし、明るいです。', 'Kamar ini sudah luas, terang lagi.', 'Pola ～し menghubungkan dua sifat positif yang sejalan.'],
      ['げんかんで くつを ぬいで（　　）。', ['います', 'ください', 'あります', 'なります'], 1, '玄関で靴を脱いでください。', 'Tolong lepas sepatu di pintu masuk.', 'Instruksi sopan memakai ～てください.']
    ],
    arrange: [
      ['Saya ingin pergi ke luar negeri.', ['外国', 'へ', '行きたい', 'です。'], 'Arah tujuan 外国へ diikuti bentuk keinginan 行きたいです.'],
      ['Di sini adalah ruang kelas saya.', ['ここは', '私の', '教室', 'です。'], 'Kata tunjuk tempat ここは diikuti 私の教室です.'],
      ['Saya meminjam buku di perpustakaan.', ['図書館', 'で', '本を', '借ります。'], 'Aktivitas meminjam di tempat memakai で.'],
      ['Kamar saya luas dan terang.', ['私の部屋は', '広くて、', '明るい', 'です。'], 'Kata Sifat い disambung dengan ～くて (広くて).'],
      ['Di depan rumah ada halaman.', ['家の', '前に', '庭が', 'あります。'], 'Posisi 家の前に diikuti keberadaan 庭があります.'],
      ['Tolong jalan lurus di jalan ini.', ['この道を', '真っ直ぐ', '行って', 'ください。'], 'この道を + 真っ直ぐ行ってください.'],
      ['Saya membeli prangko di kantor pos.', ['郵便局', 'で', '切手を', '買いました。'], 'Tempat membeli 郵便局で + 切手を買いました.'],
      ['Bandara jauh dari stasiun.', ['空港は', '駅から', '遠い', 'です。'], 'Titik awal jarak memakai から (駅から).'],
      ['Di taman ada banyak orang.', ['公園に', '人が', 'たくさん', 'います。'], 'Keberadaan orang memakai に + が + います.'],
      ['Hotel ini terkenal dan bersih.', ['このホテルは', '有名で、', 'きれい', 'です。'], 'Kata Sifat な disambung dengan で (有名で).'],
      ['Saya masuk kamar mandi setiap malam.', ['毎晩', 'お風呂', 'に', '入ります。'], 'Kata kerja 入る memakai partikel に.'],
      ['Di sebelah universitas ada kafe.', ['大学の', '隣に', '喫茶店が', 'あります。'], '大学の隣に + 喫茶店があります.'],
      ['Saya menonton film di bioskop.', ['映画館', 'で', '映画を', '見ました。'], 'Tempat menonton memakai で.'],
      ['Tolong lepas sepatu di pintu masuk.', ['玄関で', '靴を', '脱いで', 'ください。'], 'Tempat melepas 玄関で + 靴を脱いでください.'],
      ['Pos polisi ada di dekat stasiun.', ['交番は', '駅の', '近くに', 'あります。'], '駅の近くに (di dekat stasiun) + あります.'],
      ['Saya makan malam di restoran.', ['レストラン', 'で', '晩ご飯を', '食べました。'], 'Tempat makan レストランで + 晩ご飯を食べました.'],
      ['Negara saya panas sepanjang tahun.', ['私の', '国は', 'とても', '暑いです。'], '私の国は + とても暑いです.'],
      ['Saya menyeberangi jembatan lalu belok kanan.', ['橋を渡って、', '右へ', '曲がり', 'ます。'], '橋を渡って menyambung aksi ke 右へ曲がります.'],
      ['Department store itu ramai sekali.', ['あの', 'デパートは', 'とても', '賑やかです。'], 'あのデパートは + とても賑やかです.'],
      ['Ibu sedang memasak di dapur.', ['母は', '台所で', '料理して', 'います。'], 'Tempat 台所で + sedang berlangsung 料理しています.'],
      ['Saya pergi ke rumah sakit bersama ayah.', ['父と', '病院', 'へ', '行きました。'], 'Partner 父と + tujuan 病院へ + 行きました.']
    ],
    dialog: [
      {
        title: 'Menanyakan Letak Toilet',
        lines: [
          { speaker: 'A', jp: 'すみません、ちょっといいですか。___1___ は どこですか。', id: 'Permisi, boleh sebentar? Toilet ada di mana ya?' },
          { speaker: 'B', jp: 'あそこです。二階の 教室の ___2___ に ありますよ。', id: 'Di sebelah sana. Ada di sebelah ruang kelas lantai dua lho.' },
          { speaker: 'A', jp: '階段を 上がって、右ですか、左ですか。', id: 'Naik tangga, lalu ke kanan atau ke kiri?' },
          { speaker: 'B', jp: '上がって 左に 曲がると、すぐに 見えます。', id: 'Setelah naik belok kiri, akan langsung terlihat.' },
          { speaker: 'A', jp: '分かりました。どうも ___3___ ございます。', id: 'Baik, mengerti. Terima kasih banyak.' }
        ],
        answers: ['お手洗い', '隣', 'ありがとう'],
        distractors: ['病院', '中'],
        exp: '(1) お手洗い (おてあらい) = toilet. (2) 教室の隣に = di sebelah ruang kelas. (3) ありがとうございます = terima kasih banyak.'
      },
      {
        title: 'Meminjam Buku di Perpustakaan',
        lines: [
          { speaker: 'A', jp: '授業が 終わりましたね。今から どこへ 行きますか。', id: 'Pelajaran sudah selesai ya. Mulai sekarang mau pergi ke mana?' },
          { speaker: 'B', jp: '今から ___1___ へ 行きます。日本語の 本を 探したいんです。', id: 'Mulai sekarang saya pergi ke perpustakaan. Saya ingin mencari buku bahasa Jepang.' },
          { speaker: 'A', jp: 'ここで 一緒に 勉強しませんか。この 教室も 静か ___2___ よ。', id: 'Tidakkah belajar bersama di sini? Ruang kelas ini juga tenang lho.' },
          { speaker: 'B', jp: 'そうですね。じゃあ、先に 本を ___3___ から、また ここへ 来ます。', id: 'Benar juga. Kalau begitu, setelah meminjam buku dulu, saya datang ke sini lagi.' },
          { speaker: 'A', jp: '分かりました。ここで 待っていますね。', id: 'Baik. Saya tunggu di sini ya.' }
        ],
        answers: ['図書館', 'です', '借りて'],
        distractors: ['交番', '貸して'],
        exp: '(1) 図書館 (としょかん) = perpustakaan. (2) Kata Sifat な (静か) + ですよ. (3) 借りてから = setelah meminjam.'
      },
      {
        title: 'Belanja di Supermarket',
        lines: [
          { speaker: 'A', jp: 'その 新鮮な 野菜は 駅の 近くの ___1___ で 買いましたか。', id: 'Apakah kamu membeli sayuran segar itu di supermarket dekat stasiun?' },
          { speaker: 'B', jp: 'はい。あの 店は 安くて ___2___ ですよ。夜 遅くまで 開いています。', id: 'Ya. Toko itu murah dan praktis lho. Buka sampai larut malam.' },
          { speaker: 'A', jp: 'それは いいですね！ 肉や 魚も 売っていますか。', id: 'Bagus sekali ya! Apakah menjual daging dan ikan juga?' },
          { speaker: 'B', jp: 'ええ、何でもありますよ。パンも とても 美味しいです。', id: 'Ya, apa saja ada lho. Rotinya juga sangat enak.' },
          { speaker: 'A', jp: 'ここから 歩いて ___3___ ぐらいですか。私も 行って みたいです。', id: 'Dari sini jalan kaki sekitar berapa menit? Saya juga ingin mencoba pergi.' }
        ],
        answers: ['スーパー', '便利', '何分'],
        distractors: ['ホテル', '不便'],
        exp: '(1) スーパー = supermarket. (2) 便利 (べんり) = praktis/nyaman. (3) 何分ぐらい = sekitar berapa menit.'
      },
      {
        title: 'Bertamu ke Rumah Teman',
        lines: [
          { speaker: 'A', jp: 'いらっしゃい！ どうぞ。___1___ で 靴を 脱いで ください。', id: 'Selamat datang! Silakan. Tolong lepas sepatu di pintu masuk.' },
          { speaker: 'B', jp: 'おじゃまします。わあ、明るくて きれいな ___2___ ですね。', id: 'Permisi (masuk rumah). Wah, ruangan yang terang dan bersih ya.' },
          { speaker: 'A', jp: 'ありがとうございます。庭の 花も ここから よく 見えますよ。', id: 'Terima kasih. Bunga di halaman juga terlihat jelas dari sini lho.' },
          { speaker: 'B', jp: '本当ですね！ とても 静かで いい 場所ですね。', id: 'Benar juga! Tempat yang sangat tenang dan bagus ya.' },
          { speaker: 'A', jp: 'どうぞ ここに ___3___ ください。今、お茶を 入れますね。', id: 'Silakan duduk di sini. Sekarang saya buatkan teh ya.' }
        ],
        answers: ['玄関', '部屋', '座って'],
        distractors: ['公園', '立って'],
        exp: '(1) 玄関 (げんかん) = pintu masuk rumah. (2) 部屋 (へや) = kamar/ruangan. (3) 座ってください = tolong duduk.'
      },
      {
        title: 'Menuju Bank & Kantor Pos',
        lines: [
          { speaker: 'A', jp: 'すみません、この 近くに 銀行は ___1___ ですか。', id: 'Permisi, di dekat sini bank ada di mana?' },
          { speaker: 'B', jp: 'この ___2___ を 真っ直ぐ 行くと、大きい 交差点の 右に あります。', id: 'Kalau jalan lurus di jalan ini, ada di sebelah kanan perempatan besar.' },
          { speaker: 'A', jp: '歩いて どのぐらい かかりますか。', id: 'Jalan kaki kira-kira butuh berapa lama?' },
          { speaker: 'B', jp: '五分ぐらいです。すぐ そこですよ。', id: 'Sekitar lima menit. Dekat sekali kok.' },
          { speaker: 'A', jp: '手紙も 出したいんですが、郵便局も 近くに ___3___ か。', id: 'Saya juga ingin mengirim surat, apakah kantor pos juga ada di dekat situ?' },
          { speaker: 'B', jp: 'はい、銀行の すぐ 隣に ありますよ。', id: 'Ya, ada tepat di sebelah bank lho.' }
        ],
        answers: ['どこ', '道', 'あります'],
        distractors: ['どれ', 'います'],
        exp: '(1) どこ = di mana. (2) 道 (みち) = jalan. (3) Keberadaan bangunan (郵便局) memakai あります.'
      },
      {
        title: 'Menonton Film di Bioskop',
        lines: [
          { speaker: 'A', jp: '昨日の 夜、友達と 駅の 前の ___1___ へ 行きました。', id: 'Tadi malam saya pergi ke bioskop depan stasiun bersama teman.' },
          { speaker: 'B', jp: 'いいですね！ どんな 映画を 見ましたか。', id: 'Bagus ya! Menonton film seperti apa?' },
          { speaker: 'A', jp: '日本の 古い 映画です。少し 長かったですが、とても ___2___ です。', id: 'Film lama Jepang. Agak panjang, tapi sangat menarik.' },
          { speaker: 'B', jp: '映画の あとで、どこかへ 行きましたか。', id: 'Setelah film, apakah pergi ke suatu tempat?' },
          { speaker: 'A', jp: 'はい、近くの レストラン ___3___ 晩ご飯を 食べました。', id: 'Ya, kami makan malam di restoran dekat situ.' }
        ],
        answers: ['映画館', '面白かった', 'で'],
        distractors: ['病院', 'に'],
        exp: '(1) 映画館 (えいがかん) = bioskop. (2) Lampau Kata Sifat い: 面白い → 面白かったです. (3) Tempat aktivitas makan memakai partikel で.'
      },
      {
        title: 'Bunga Sakura di Taman',
        lines: [
          { speaker: 'A', jp: 'いい 天気ですね。これから 近くの ___1___ を 散歩しませんか。', id: 'Cuaca bagus ya. Mau jalan-jalan di taman dekat sini sekarang?' },
          { speaker: 'B', jp: 'いいですね！ もう 桜が 咲いて ___2___ か。', id: 'Bagus sekali! Apakah bunga sakura sudah mekar?' },
          { speaker: 'A', jp: 'はい、昨日 通った 時、とても きれいに 咲いていましたよ。', id: 'Ya, waktu lewat kemarin, sudah mekar dengan sangat indah lho.' },
          { speaker: 'B', jp: 'じゃあ、カメラを 持って 行きましょう。写真を たくさん 撮りたいです。', id: 'Kalau begitu ayo bawa kamera. Saya ingin mengambil banyak foto.' },
          { speaker: 'A', jp: '公園の 前の パン屋で 昼ご飯も ___3___ 行きましょう。', id: 'Ayo beli makan siang juga di toko roti depan taman lalu pergi.' }
        ],
        answers: ['公園', 'います', '買って'],
        distractors: ['銀行', 'あります'],
        exp: '(1) 公園 (こうえん) = taman. (2) Keadaan sudah mekar memakai 咲いています. (3) 買って行きましょう = ayo beli lalu pergi.'
      },
      {
        title: 'Mengobrol di Kafe',
        lines: [
          { speaker: 'A', jp: '少し 疲れましたね。あの ___1___ で 休みませんか。', id: 'Sedikit lelah ya. Maukah istirahat di kafe itu?' },
          { speaker: 'B', jp: 'はい、そうしましょう。ここは いつも 静かで いいですね。', id: 'Ya, ayo. Di sini selalu tenang dan enak ya.' },
          { speaker: 'A', jp: 'この 店は コーヒー ___2___ ケーキも 美味しいんですよ。', id: 'Toko ini selain kopi, kuenya juga enak lho.' },
          { speaker: 'B', jp: '本当ですか。じゃあ、私は 紅茶と チーズケーキを 頼みます。', id: 'Benarkah? Kalau begitu saya pesan teh hitam dan cheesecake.' },
          { speaker: 'A', jp: 'ゆっくり 話してから、駅 ___3___ 帰りましょう。', id: 'Setelah mengobrol santai, ayo pulang ke stasiun.' }
        ],
        answers: ['喫茶店', 'も', 'へ'],
        distractors: ['郵便局', 'を'],
        exp: '(1) 喫茶店 (きっさてん) = kafe/kedai kopi. (2) Aも Bも = baik A maupun B. (3) Arah pulang menuju stasiun memakai へ.'
      },
      {
        title: 'Desa yang Tenang di Gunung',
        lines: [
          { speaker: 'A', jp: '田中さんの ふるさと は どんな 所ですか。', id: 'Kampung halaman Tanaka tempat seperti apa?' },
          { speaker: 'B', jp: '山に 囲まれた 小さな ___1___ です。空気が とても きれいですよ。', id: 'Desa kecil yang dikelilingi gunung. Udaranya sangat bersih lho.' },
          { speaker: 'A', jp: '素敵ですね！ 大きい 店や デパートは ありますか。', id: 'Indah sekali! Apakah ada toko besar atau department store?' },
          { speaker: 'B', jp: 'いいえ、あまり ___2___。でも、川や 森が あって 静かです。', id: 'Tidak, tidak begitu ada. Tapi ada sungai dan hutan sehingga tenang.' },
          { speaker: 'A', jp: '東京は 賑やかですが、時々 そんな ___3___ で ゆっくり 休みたいですね。', id: 'Tokyo ramai, tapi kadang ingin istirahat santai di tempat seperti itu ya.' }
        ],
        answers: ['村', 'ありません', '場所'],
        distractors: ['駅', 'いません'],
        exp: '(1) 村 (むら) = desa. (2) Negatif keberadaan benda/bangunan adalah ありません. (3) 場所 (ばしょ) = tempat.'
      },
      {
        title: 'Belok di Pojok Jalan & Menyeberang Jembatan',
        lines: [
          { speaker: 'A', jp: 'すみません、新しい パン屋は どこに ありますか。', id: 'Permisi, toko roti yang baru ada di mana?' },
          { speaker: 'B', jp: 'ええと、まず あの 大きい ___1___ を 渡って ください。', id: 'Mmm, pertama tolong seberangi jembatan besar itu.' },
          { speaker: 'A', jp: '川の上の 橋ですね。それから どう 行きますか。', id: 'Jembatan di atas sungai ya. Setelah itu jalan bagaimana?' },
          { speaker: 'B', jp: '次の ___2___ を 左に 曲がると、右側に 赤い 店が 見えます。', id: 'Kalau belok kiri di pojok jalan berikutnya, di sisi kanan akan terlihat toko merah.' },
          { speaker: 'A', jp: '赤い ___3___ ですね。分かりやすい 説明を ありがとうございます。', id: 'Toko merah ya. Terima kasih atas penjelasan yang mudah dimengerti.' }
        ],
        answers: ['橋', '角', '店'],
        distractors: ['庭', '部屋'],
        exp: '(1) 橋を渡る = menyeberangi jembatan. (2) 次の角を左に曲がる = belok kiri di pojok jalan berikutnya. (3) 店 (みせ) = toko.'
      },
      {
        title: 'Kamar di Lantai Dua',
        lines: [
          { speaker: 'A', jp: '山田さんの ___1___ は とても 広いですね。何階建てですか。', id: 'Rumah Yamada sangat luas ya. Berapa lantai?' },
          { speaker: 'B', jp: '二階建てです。一階に 台所と ___2___ が あります。', id: 'Dua lantai. Di lantai satu ada dapur dan kamar mandi.' },
          { speaker: 'A', jp: '山田さんの 部屋は 二階ですか。', id: 'Apakah kamar Yamada di lantai dua?' },
          { speaker: 'B', jp: 'はい、二階の 一番 奥の 部屋です。窓から 山が 見えますよ。', id: 'Ya, kamar paling dalam di lantai dua. Dari jendela terlihat gunung lho.' },
          { speaker: 'A', jp: 'いいですね！ 庭も 広いですから、犬が 楽しく ___3___ いますね。', id: 'Bagus ya! Karena halamannya juga luas, anjingnya sedang bermain dengan senang ya.' }
        ],
        answers: ['家', 'お風呂', '遊んで'],
        distractors: ['学校', '寝て'],
        exp: '(1) 家 (いえ) = rumah. (2) お風呂 (おふろ) = kamar mandi/bak mandi. (3) Sedang bermain memakai 遊んでいます.'
      },
      {
        title: 'Kampus Universitas di Tokyo',
        lines: [
          { speaker: 'A', jp: 'お兄さんは どこの ___1___ に 通っていますか。', id: 'Kakak laki-lakimu kuliah di universitas mana?' },
          { speaker: 'B', jp: '東京に ある 大学です。家から 電車で 一時間ぐらい かかります。', id: 'Universitas yang ada di Tokyo. Dari rumah naik kereta sekitar satu jam.' },
          { speaker: 'A', jp: '少し 遠いですね。大学では 何を 勉強して ___2___ か。', id: 'Agak jauh ya. Di universitas sedang belajar apa?' },
          { speaker: 'B', jp: '経済を 勉強しています。大きい 図書館が あって、毎日 そこへ 行くそうです。', id: 'Belajar ekonomi. Katanya ada perpustakaan besar, dan setiap hari pergi ke sana.' },
          { speaker: 'A', jp: '私も 来年 日本の 大学 ___3___ 入りたいです。', id: 'Saya juga tahun depan ingin masuk ke universitas Jepang.' }
        ],
        answers: ['大学', 'います', 'に'],
        distractors: ['交番', 'で'],
        exp: '(1) 大学 (だいがく) = universitas. (2) Sedang belajar memakai 勉強しています. (3) Kata kerja 入る (masuk) memakai partikel に.'
      },
      {
        title: 'Ingin Berwisata ke Luar Negeri',
        lines: [
          { speaker: 'A', jp: '夏休みに どこか ___1___ へ 旅行したいですね。', id: 'Libur musim panas ingin berwisata ke suatu luar negeri ya.' },
          { speaker: 'B', jp: 'いいですね！ どこの ___2___ へ 行って みたいですか。', id: 'Bagus sekali! Ingin mencoba pergi ke negara mana?' },
          { speaker: 'A', jp: 'インドネシアの バリ島へ 行きたいです。海が きれいだと 聞きました。', id: 'Saya ingin pergi ke Pulau Bali di Indonesia. Saya dengar lautnya indah.' },
          { speaker: 'B', jp: '私は 去年 行きましたよ。ホテルも きれいで、料理も とても 美味しかったです。', id: 'Saya tahun lalu pergi lho. Hotelnya bagus, dan makanannya juga sangat enak.' },
          { speaker: 'A', jp: '本当ですか！ 今度 おすすめの 場所を 教えて ___3___。', id: 'Benarkah! Lain kali tolong beri tahu tempat yang direkomendasikan ya.' }
        ],
        answers: ['外国', '国', 'ください'],
        distractors: ['教室', 'います'],
        exp: '(1) 外国 (がいこく) = luar negeri. (2) どこの国 = negara mana. (3) 教えてください = tolong beri tahu.'
      },
      {
        title: 'Pos Polisi di Depan Stasiun',
        lines: [
          { speaker: 'A', jp: '大変です！ さっき 駅で 傘を 忘れて しまいました。', id: 'Gawat! Tadi saya lupa (meninggalkan) payung di stasiun.' },
          { speaker: 'B', jp: 'それは 困りましたね。駅の 前に ___1___ が ありますよ。', id: 'Wah repot ya. Di depan stasiun ada pos polisi lho.' },
          { speaker: 'A', jp: 'そこに 届いて いるでしょうか。', id: 'Apakah mungkin sudah diserahkan ke sana ya?' },
          { speaker: 'B', jp: 'ええ、聞いて みる ___2___ が いいですよ。一緒 に 行きましょうか。', id: 'Ya, sebaiknya mencoba bertanya lho. Mau saya temani?' },
          { speaker: 'A', jp: 'ありがとう！ 駅の ___3___ の 事務所にも 聞いて みます。', id: 'Terima kasih! Saya juga akan coba bertanya ke kantor di dalam stasiun.' }
        ],
        answers: ['交番', 'ほう', '中'],
        distractors: ['公園', '上'],
        exp: '(1) 交番 (こうばん) = pos polisi. (2) Saran memakai ～ほうがいいです. (3) 駅の中 = di dalam stasiun.'
      },
      {
        title: 'Menginap di Hotel Dekat Bandara',
        lines: [
          { speaker: 'A', jp: '明日の 飛行機は 朝 七時なので、とても 早いですね。', id: 'Pesawat besok jam 7 pagi, jadi sangat pagi ya.' },
          { speaker: 'B', jp: 'だから、今夜は 空港の 近くの ___1___ に 泊まります。', id: 'Karena itu, malam ini saya menginap di hotel dekat bandara.' },
          { speaker: 'A', jp: 'それは 安心ですね。空港 ___2___ バスが 出ていますか。', id: 'Itu menenangkan ya. Apakah ada bus menuju bandara?' },
          { speaker: 'B', jp: 'はい、朝 五時から 十五分おきに 無料の バスが あります。', id: 'Ya, dari jam 5 pagi ada bus gratis setiap 15 menit.' },
          { speaker: 'A', jp: '便利ですね。気をつけて 行って ___3___ ね。', id: 'Praktis ya. Hati-hati di jalan ya (selamat jalan).' }
        ],
        answers: ['ホテル', 'まで', 'きてください'],
        distractors: ['図書館', 'から'],
        exp: '(1) ホテルに泊まります = menginap di hotel. (2) 空港まで = sampai ke bandara. (3) 気をつけて行ってきてください = hati-hati di jalan.'
      }
    ]
  },
  {
    id: 'noun-food',
    icon: '🍱',
    title: 'Makanan & Minuman',
    furigana: [
      ['<u>鶏肉</u>の 料理が 好きです。', ['ぎゅうにく', 'ぶたにく', 'とりにく', 'やさい'], 2, '鶏肉の料理が好きです。', 'Suka masakan daging ayam.', 'Kanji 鶏肉 dibaca とりにく (toriniku = daging ayam).'],
      ['日本の <u>食べ物</u>は 美味しいです。', ['のみもの', 'たべもの', 'くだもの', 'りょうり'], 1, '日本の食べ物は美味しいです。', 'Makanan Jepang enak.', 'Kanji 食べ物 dibaca たべもの (tabemono = makanan).'],
      ['冷たい <u>飲み物</u>を ください。', ['たべもの', 'のみもの', 'くだもの', 'おかし'], 1, '冷たい飲み物をください。', 'Tolong minuman dingin.', 'Kanji 飲み物 dibaca のみもの (nomimono = minuman).'],
      ['毎日 <u>ご飯</u>を 食べます。', ['ごはん', 'おちゃ', 'おさけ', 'おかし'], 0, '毎日ご飯を食べます。', 'Setiap hari makan nasi.', 'Kanji ご飯 dibaca ごはん (gohan = nasi/makanan).'],
      ['十二時に <u>昼ご飯</u>を 食べます。', ['あさごはん', 'ひるごはん', 'ばんごはん', 'たべもの'], 1, '十二時に昼ご飯を食べます。', 'Makan siang jam 12.', 'Kanji 昼ご飯 dibaca ひるごはん (hirugohan = makan siang).'],
      ['家族と <u>晩ご飯</u>を 食べました。', ['あさごはん', 'ひるごはん', 'ばんごはん', 'りょうり'], 2, '家族と晩ご飯を食べました。', 'Makan malam bersama keluarga.', 'Kanji 晩ご飯 dibaca ばんごはん (bangohan = makan malam).'],
      ['スーパーで <u>肉</u>を 買いました。', ['さかな', 'にく', 'たまご', 'やさい'], 1, 'スーパーで肉を買いました。', 'Membeli daging di supermarket.', 'Kanji 肉 dibaca にく (niku = daging).'],
      ['<u>豚肉</u>は 食べません。', ['ぎゅうにく', 'とりにく', 'ぶたにく', 'さかな'], 2, '豚肉は食べません。', 'Saya tidak makan daging babi.', 'Kanji 豚肉 dibaca ぶたにく (butaniku = daging babi).'],
      ['新鮮な <u>魚</u>を 焼きました。', ['にく', 'たまご', 'さかな', 'やさい'], 2, '新鮮な魚を焼きました。', 'Saya memanggang ikan segar.', 'Kanji 魚 dibaca さかな (sakana = ikan).'],
      ['<u>塩</u>を 少し 入れて ください。', ['さとう', 'しお', 'しょうゆ', 'みず'], 1, '塩を少し入れてください。', 'Tolong masukkan sedikit garam.', 'Kanji 塩 dibaca しお (shio = garam).'],
      ['姉は <u>料理</u>が 上手です。', ['りょうり', 'おかし', 'くだもの', 'のみもの'], 0, '姉は料理が上手です。', 'Kakak perempuan pandai memasak.', 'Kanji 料理 dibaca りょうり (ryouri = masakan).'],
      ['冷たい <u>水</u>を 飲みました。', ['おちゃ', 'みず', 'おさけ', 'しお'], 1, '冷たい水を飲みました。', 'Saya minum air dingin.', 'Kanji 水 dibaca みず (mizu = air).'],
      ['熱い <u>お茶</u>を どうぞ。', ['こうちゃ', 'おちゃ', 'おさけ', 'みず'], 1, '熱いお茶をどうぞ。', 'Silakan teh hijau panas.', 'Kanji お茶 dibaca おちゃ (ocha = teh hijau).'],
      ['午後に <u>紅茶</u>を 飲みます。', ['おちゃ', 'こうちゃ', 'ぎゅうにゅう', 'おさけ'], 1, '午後に紅茶を飲みます。', 'Sore hari saya minum teh hitam.', 'Kanji 紅茶 dibaca こうちゃ (koucha = teh hitam).'],
      ['父は <u>お酒</u>を あまり 飲みません。', ['おちゃ', 'おかし', 'おさけ', 'みず'], 2, '父はお酒をあまり飲みません。', 'Ayah tidak terlalu banyak minum sake.', 'Kanji お酒 dibaca おさけ (osake = minuman beralkohol/sake).'],
      ['この ケーキは <u>甘い</u>です。', ['からい', 'あまい', 'おいしい', 'つめたい'], 1, 'このケーキは甘いです。', 'Kue ini manis.', 'Kanji 甘い dibaca あまい (amai = manis).'],
      ['インドネシアの 料理は <u>辛い</u>です。', ['あまい', 'からい', 'あつい', 'やすい'], 1, 'インドネシアの料理は辛いです。', 'Masakan Indonesia pedas.', 'Kanji 辛い dibaca からい (karai = pedas).'],
      ['この 魚は とても <u>美味しい</u>です。', ['あたらしい', 'おいしい', 'たのしい', 'やさしい'], 1, 'この魚はとても美味しいです。', 'Ikan ini sangat enak.', 'Kanji 美味しい dibaca おいしい (oishii = enak).'],
      ['<u>熱い</u> コーヒーに 気をつけて ください。', ['つめたい', 'あつい', 'あまい', 'からい'], 1, '熱いコーヒーに気をつけてください。', 'Hati-hati dengan kopi panas.', 'Kanji 熱い dibaca あつい (atsui = panas untuk benda).'],
      ['<u>冷たい</u> ジュースが 飲みたいです。', ['あつい', 'あたたかい', 'つめたい', 'すずしい'], 2, '冷たいジュースが飲みたいです。', 'Saya ingin minum jus dingin.', 'Kanji 冷たい dibaca つめたい (tsumetai = dingin untuk benda).'],
      ['母と 一緒に <u>晩ご飯</u>を 作ります。', ['あさごはん', 'ひるごはん', 'ばんごはん', 'おかし'], 2, '母と一緒に晩ご飯を作ります。', 'Membuat makan malam bersama ibu.', 'Kanji 晩ご飯 dibaca ばんごはん (bangohan = makan malam).']
    ],
    grammar: [
      ['すしと ラーメンと（　　）が すきですか。', ['どれ', 'どこ', 'どちら', 'だれ'], 2, 'すしとラーメンとどちらが好きですか。', 'Antara sushi dan ramen, mana yang lebih suka?', 'Membandingkan dua hal selalu menggunakan どちら.'],
      ['おちゃを のみ（　　）。（Ingin minum）', ['ます', 'たいです', 'ほしいです', 'ください'], 1, 'お茶を飲みたいです。', 'Saya ingin minum teh.', 'Keinginan melakukan aktivitas: akar ます (飲み) + たいです.'],
      ['コーヒーに さとうを いれ（　　）ください。', ['て', 'た', 'ない', 'ます'], 0, 'コーヒーに砂糖を入れてください。', 'Tolong masukkan gula ke kopi.', 'Permintaan sopan memakai bentuk ～て + ください.'],
      ['この りんごは あまく（　　）、おいしいです。', ['で', 'て', 'に', 'の'], 1, 'このりんごは甘くて、美味しいです。', 'Apel ini manis dan enak.', 'Menghubungkan Kata Sifat い: 甘い → 甘くて.'],
      ['くだもの（　　）なかで みかんが いちばん すきです。', ['に', 'で', 'の', 'を'], 2, '果物の中でみかんが一番好きです。', 'Di antara buah-buahan, paling suka jeruk.', 'Pola superlatif: ～の中で一番.'],
      ['わたしは ぶたにくを たべ（　　）。（Tidak makan）', ['ます', 'ません', 'ました', 'ています'], 1, '私は豚肉を食べません。', 'Saya tidak makan daging babi.', 'Negatif sopan kata kerja adalah ～ません.'],
      ['この りょうりは とても からい（　　）。（Memberi tahu）', ['ね', 'よ', 'か', 'の'], 1, 'この料理はとても辛いですよ。', 'Masakan ini sangat pedas lho.', 'Partikel よ memberi tahu informasi baru kepada lawan bicara.'],
      ['きのうの ばんごはんは おいし（　　）です。', ['い', 'かった', 'でした', 'くない'], 1, '昨日の晩ご飯は美味しかったです。', 'Makan malam kemarin enak.', 'Lampau Kata Sifat い: 美味しい → 美味しかったです.'],
      ['おさけを のん（　　）はいけません。', ['で', 'て', 'だ', 'た'], 0, 'お酒を飲んではいけません。', 'Tidak boleh minum minuman beralkohol.', 'Bentuk ～て dari 飲む adalah 飲んで, lalu + はいけません.'],
      ['テレビを み（　　）、ばんごはんを たべます。', ['たり', 'ながら', 'から', 'ので'], 1, 'テレビを見ながら、晩ご飯を食べます。', 'Makan malam sambil menonton TV.', 'Dua aksi bersamaan memakai akar ます (見) + ながら.'],
      ['にほんの りょうりを たべた（　　）が あります。', ['もの', 'こと', 'とき', 'ほう'], 1, '日本の料理を食べたことがあります。', 'Saya pernah makan masakan Jepang.', 'Pengalaman ("pernah") memakai bentuk ～た + ことがあります.'],
      ['もう あさごはんを たべ（　　）。', ['ます', 'ました', 'ません', 'ていません'], 1, 'もう朝ご飯を食べました。', 'Sudah makan sarapan.', 'Pola もう ～ました menyatakan sudah selesai.'],
      ['わたしは コーヒーより こうちゃ（　　）ほうが すきです。', ['が', 'を', 'の', 'に'], 2, '私はコーヒーより紅茶のほうが好きです。', 'Dibanding kopi, saya lebih suka teh hitam.', 'Kata benda + のほうが menyatakan pilihan lebih unggul.'],
      ['やさいを たくさん たべた（　　）いいです。', ['ことが', 'ほうが', 'のが', 'ときが'], 1, '野菜をたくさん食べたほうがいいです。', 'Sebaiknya makan banyak sayuran.', 'Memberi saran memakai bentuk ～た + ほうがいいです.'],
      ['たまごを 三つ（　　）かいました。', ['だけ', 'より', 'から', 'まで'], 0, '卵を三つだけ買いました。', 'Saya hanya membeli tiga butir telur.', 'だけ berarti "hanya".'],
      ['ぎゅうにゅうを のむ（　　）、コップを あらいます。', ['まえに', 'あとで', 'ながら', 'から'], 0, '牛乳を飲むまえに、コップを洗います。', 'Sebelum minum susu, mencuci gelas.', 'Bentuk kamus (飲む) + まえに berarti "sebelum".'],
      ['この パンは やすい（　　）、あまり おいしくありません。', ['から', 'ので', 'ですが', 'し'], 2, 'このパンは安いですが、あまり美味しくありません。', 'Roti ini murah, tetapi tidak terlalu enak.', 'Kontras antara murah dan tidak enak memakai ですが.'],
      ['みずを のみ（　　）。（Ayo minum）', ['ます', 'ません', 'ましょう', 'ました'], 2, '水を飲みましょう。', 'Ayo minum air.', 'Ajakan langsung "ayo" memakai ～ましょう.'],
      ['いっしょに コーヒーを のみ（　　）。（Maukah minum?）', ['ますか', 'ませんか', 'ましたか', 'ていますか'], 1, '一緒にコーヒーを飲みませんか。', 'Maukah minum kopi bersama?', 'Ajakan sopan memakai ～ませんか.'],
      ['あさごはんを たべ（　　）がっこうへ いきました。', ['ないで', 'なくて', 'ません', 'なく'], 0, '朝ご飯を食べないで学校へ行きました。', 'Pergi ke sekolah tanpa sarapan.', 'Bentuk ～ないで menyatakan "tanpa melakukan ...".'],
      ['さかなは にく（　　）やすいです。', ['から', 'まで', 'より', 'ので'], 2, '魚は肉より安いです。', 'Ikan lebih murah daripada daging.', 'Perbandingan "lebih ... daripada" memakai より.']
    ],
    arrange: [
      ['Saya ingin minum jus dingin.', ['冷たい', 'ジュース', 'を', '飲みたいです。'], 'Kata sifat 冷たい menerangkan ジュース, lalu 飲みたいです.'],
      ['Setiap pagi saya minum susu.', ['毎朝', '牛乳', 'を', '飲みます。'], '毎朝 + objek 牛乳を + 飲みます.'],
      ['Masakan ini sangat pedas lho.', ['この料理は', 'とても', '辛いです', 'よ。'], 'Partikel akhir よ menekankan informasi baru.'],
      ['Saya pernah makan ikan Jepang.', ['日本の', '魚を', '食べた', 'ことがあります。'], 'Pola pengalaman: 食べたことがあります.'],
      ['Di antara buah, paling suka jeruk.', ['果物の中で', 'みかんが', '一番', '好きです。'], 'Superlatif: 果物の中で + みかんが一番好きです.'],
      ['Saya makan malam sambil menonton TV.', ['テレビを', '見ながら', '晩ご飯を', '食べます。'], 'Aksi penyerta テレビを見ながら + aksi utama.'],
      ['Sebaiknya makan banyak sayuran.', ['野菜を', 'たくさん', '食べた', 'ほうがいいです。'], 'Saran positif memakai 食べたほうがいいです.'],
      ['Saya tidak makan daging babi.', ['私は', '豚肉', 'を', '食べません。'], 'Bentuk negatif sopan 食べません.'],
      ['Tolong masukkan sedikit garam.', ['塩を', '少し', '入れて', 'ください。'], '塩を + 少し + 入れてください.'],
      ['Roti ini manis dan enak.', ['このパンは', '甘くて、', '美味しい', 'です。'], '甘くて menyambungkan dua kata sifat い.'],
      ['Dibanding kopi, lebih suka teh hitam.', ['コーヒーより', '紅茶の', 'ほうが', '好きです。'], 'Pola perbandingan: Bより Aのほうが 好きです.'],
      ['Ayo minum teh hijau panas.', ['熱い', 'お茶を', '飲み', 'ましょう。'], 'Ajakan langsung memakai 飲みましょう.'],
      ['Kue ini murah, tetapi enak.', ['このお菓子は', '安いですが、', '美味しい', 'です。'], 'Kontras memakai ですが ("tetapi").'],
      ['Makan malam kemarin sangat enak.', ['昨日の', '晩ご飯は', 'とても', '美味しかったです。'], 'Lampau 美味しい adalah 美味しかったです.'],
      ['Sudah minum kopi pagi ini.', ['もう', 'コーヒー', 'を', '飲みました。'], 'Pola もう ～ました berarti "sudah".'],
      ['Saya suka masakan daging ayam.', ['私は', '鶏肉の', '料理が', '好きです。'], '鶏肉の料理 + が好きです.'],
      ['Saya ingin membeli daging sapi dan sayuran.', ['牛肉と', '野菜を', '買いたい', 'です。'], '牛肉と野菜を + 買いたいです.', ['野菜と牛肉を買いたいです。']],
      ['Hati-hati dengan teh panas.', ['熱い', 'お茶に', '気をつけて', 'ください。'], 'Ungkapan hati-hati memakai ～に気をつけてください.'],
      ['Bolehkah saya minum air ini?', ['この水を', '飲んで', 'もいい', 'ですか。'], 'Meminta izin memakai ～てもいいですか.'],
      ['Tidak boleh minum bir di sini.', ['ここで', 'ビールを', '飲んでは', 'いけません。'], 'Larangan memakai ～てはいけません.'],
      ['Saya memasak masakan Jepang bersama ibu.', ['母と', '日本の料理を', '作り', 'ます。'], '母と (bersama ibu) + 日本の料理を作ります.']
    ],
    dialog: [
      {
        title: 'Memesan Minuman di Kafe',
        lines: [
          { speaker: 'A', jp: 'いらっしゃいませ。お飲み物は ___1___ に しますか。', id: 'Selamat datang. Minumannya mau pilih apa?' },
          { speaker: 'B', jp: '今日は 少し 暑いですね。冷たい ___2___ を お願いします。', id: 'Hari ini agak panas ya. Tolong kopi dingin.' },
          { speaker: 'A', jp: 'かしこまりました。砂糖と 牛乳は ___3___ ますか。', id: 'Baik. Apakah memasukkan gula dan susu?' },
          { speaker: 'B', jp: '砂糖は 要りませんが、牛乳を 少し ください。', id: 'Gula tidak perlu, tapi tolong sedikit susu.' },
          { speaker: 'A', jp: '分かりました。少し お待ち ください。', id: 'Baik. Mohon tunggu sebentar.' }
        ],
        answers: ['何', 'コーヒー', '入れ'],
        distractors: ['だれ', '食べ'],
        exp: '(1) 何にしますか = mau memilih apa? (2) コーヒー = kopi. (3) 入れます = memasukkan (gula & susu).'
      },
      {
        title: 'Menu Makan Malam',
        lines: [
          { speaker: 'A', jp: 'ただいま！ いい 匂いですね。今晩の ___1___ は 何ですか。', id: 'Saya pulang! Baunya enak ya. Makan malam nanti malam apa?' },
          { speaker: 'B', jp: 'おかえりなさい。カレーですよ。鶏肉と ___2___ を たくさん 入れました。', id: 'Selamat datang pulang. Kari lho. Saya memasukkan banyak daging ayam dan sayuran.' },
          { speaker: 'A', jp: 'わあ、カレーは 大好きです！ もう できましたか。', id: 'Wah, saya sangat suka kari! Apakah sudah matang?' },
          { speaker: 'B', jp: 'あと 十分ぐらいです。少し 辛く 作りましたよ。', id: 'Tinggal sekitar 10 menit lagi. Saya buat agak pedas lho.' },
          { speaker: 'A', jp: 'いいですね。でも、弟も 食べますから、あまり ___3___ しないで ください。', id: 'Bagus ya. Tapi karena adik laki-laki juga makan, tolong jangan dibuat terlalu pedas.' }
        ],
        answers: ['晩ご飯', '野菜', '辛く'],
        distractors: ['朝ご飯', '高く'],
        exp: '(1) 晩ご飯 (ばんごはん) = makan malam (sesuai 今晩). (2) 野菜 (やさい) = sayuran. (3) 辛くしないでください = tolong jangan dibuat pedas.'
      },
      {
        title: 'Memilih Buah Kesukaan',
        lines: [
          { speaker: 'A', jp: '果物は 好きですか。りんごと みかんと ___1___ が 好きですか。', id: 'Apakah suka buah? Antara apel dan jeruk, mana yang lebih kamu suka?' },
          { speaker: 'B', jp: 'どちらも 好きですが、みかんの ___2___ が 好きです。', id: 'Keduanya suka, tapi saya lebih suka jeruk.' },
          { speaker: 'A', jp: 'そうですか。昨日 スーパーで たくさん 買いましたよ。', id: 'Begitu ya. Kemarin saya beli banyak di supermarket lho.' },
          { speaker: 'B', jp: 'わあ、いいですね！ 今の 季節の みかんは 美味しいですよね。', id: 'Wah, bagus ya! Jeruk musim sekarang enak ya.' },
          { speaker: 'A', jp: 'この みかんは とても ___3___ ですよ。どうぞ 食べて ください。', id: 'Jeruk ini sangat manis lho. Silakan makan.' }
        ],
        answers: ['どちら', 'ほう', '甘い'],
        distractors: ['どれ', '辛い'],
        exp: '(1) Perbandingan dua hal memakai どちら. (2) Jawaban perbandingan memakai ～のほうが. (3) 甘い (あまい) = manis.'
      },
      {
        title: 'Sudah atau Belum Sarapan',
        lines: [
          { speaker: 'A', jp: 'おはようございます。もう 朝ご飯を ___1___ か。', id: 'Selamat pagi. Apakah sudah makan sarapan?' },
          { speaker: 'B', jp: 'おはようございます。いいえ、今朝は 寝坊したので、___2___ 食べて いません。', id: 'Selamat pagi. Belum, karena pagi ini kesiangan, saya belum makan.' },
          { speaker: 'A', jp: 'それは お腹が すきますね。私も これから 食べる ところです。', id: 'Itu pasti lapar ya. Saya juga baru akan makan sekarang.' },
          { speaker: 'B', jp: '本当ですか。どこで 食べますか。', id: 'Benarkah? Makan di mana?' },
          { speaker: 'A', jp: '食堂で 一緒に ___3___ と 卵を 食べましょう。コーヒーも ありますよ。', id: 'Ayo makan roti dan telur bersama di kantin. Ada kopi juga lho.' }
        ],
        answers: ['食べました', 'まだ', 'パン'],
        distractors: ['もう', 'お茶'],
        exp: '(1) もう ～ましたか = apakah sudah makan? (2) まだ ～ていません = belum. (3) パン = roti (dimakan bersama telur).'
      },
      {
        title: 'Makan Ikan di Restoran',
        lines: [
          { speaker: 'A', jp: 'この レストランの 焼き___1___ は 本当に 美味しいですね。', id: 'Ikan bakar di restoran ini benar-benar enak ya.' },
          { speaker: 'B', jp: 'はい、とても 新鮮ですよ。___2___ を 少し かけると、もっと 美味しいです。', id: 'Ya, sangat segar lho. Kalau diberi sedikit kecap asin, lebih enak.' },
          { speaker: 'A', jp: '本当だ！ ご飯も 進みますね。味噌汁も 美味しいです。', id: 'Benar juga! Nasi pun jadi makin lahap ya. Sup miso juga enak.' },
          { speaker: 'B', jp: '食後に 何か 飲みますか。', id: 'Setelah makan mau minum sesuatu?' },
          { speaker: 'A', jp: 'はい、熱い お茶を ___3___ たいです。', id: 'Ya, saya ingin minum teh hijau panas.' }
        ],
        answers: ['魚', '醤油', '飲み'],
        distractors: ['砂糖', '買い'],
        exp: '(1) 魚 (さかな) = ikan (焼き魚 = ikan bakar). (2) 醤油 (しょうゆ) = kecap asin. (3) 飲みたいです = ingin minum.'
      },
      {
        title: 'Makan Siang di Kantin Sekolah',
        lines: [
          { speaker: 'A', jp: 'もう 十二時ですね。今日の ___1___ は 何を 食べますか。', id: 'Sudah jam 12 ya. Makan siang hari ini mau makan apa?' },
          { speaker: 'B', jp: '私は ラーメンが 食べたいです。学校の 食堂の ラーメンは 安いですよ。', id: 'Saya ingin makan ramen. Ramen di kantin sekolah murah lho.' },
          { speaker: 'A', jp: 'いいですね。私は 昨日の 夜 ___2___ を 食べたので、今日は うどんに します。', id: 'Bagus ya. Karena tadi malam saya sudah makan ramen, hari ini saya pilih udon.' },
          { speaker: 'B', jp: 'うどんも 美味しいですよね。飲み物は どうしますか。', id: 'Udon juga enak ya. Minumannya bagaimana?' },
          { speaker: 'A', jp: '冷たい ___3___ を 飲みます。さあ、食堂へ 行きましょう。', id: 'Saya minum air dingin. Ayo, kita pergi ke kantin.' }
        ],
        answers: ['昼ご飯', 'ラーメン', '水'],
        distractors: ['晩ご飯', '肉'],
        exp: '(1) 昼ご飯 (ひるごはん) = makan siang (sesuai 十二時). (2) ラーメン = ramen (disebut oleh pembicara B). (3) 冷たい水 = air dingin.'
      },
      {
        title: 'Belanja Bahan Masakan',
        lines: [
          { speaker: 'A', jp: '今から スーパーへ 行きますが、冷蔵庫に 何が ___1___ か。', id: 'Sekarang saya mau pergi ke supermarket, ada apa saja di kulkas?' },
          { speaker: 'B', jp: 'ええと、卵と 牛乳が あります。でも、___2___ は ありません。', id: 'Mmm, ada telur dan susu. Tapi tidak ada daging.' },
          { speaker: 'A', jp: 'じゃあ、牛肉と 豚肉を 買って きますね。野菜は どうですか。', id: 'Kalau begitu saya beli daging sapi dan babi ya. Bagaimana dengan sayuran?' },
          { speaker: 'B', jp: 'トマトと 玉ねぎが 少し だけ 残っています。', id: 'Tomat dan bawang bombai tersisa sedikit saja.' },
          { speaker: 'A', jp: '分かりました。野菜も たくさん ___3___ きます。', id: 'Baik. Saya akan membeli banyak sayuran juga.' }
        ],
        answers: ['あります', '肉', '買って'],
        distractors: ['います', '飲んで'],
        exp: '(1) Keberadaan makanan di kulkas memakai あります. (2) 肉 (にく) = daging (dijawab 牛肉と豚肉). (3) 買ってきます = pergi membeli lalu kembali.'
      },
      {
        title: 'Teh Hijau atau Teh Hitam',
        lines: [
          { speaker: 'A', jp: 'ちょっと 休憩しませんか。___1___ を 入れましょうか。', id: 'Mau istirahat sebentar? Bagaimana kalau saya buatkan teh hijau?' },
          { speaker: 'B', jp: 'ありがとうございます。私は 日本の 緑茶が 大好きです。', id: 'Terima kasih. Saya sangat suka teh hijau Jepang.' },
          { speaker: 'A', jp: '甘い ___2___ も ありますよ。京都の お土産です。', id: 'Ada camilan/kue manis juga lho. Oleh-oleh dari Kyoto.' },
          { speaker: 'B', jp: 'わあ、とても きれいですね！ いただきます。', id: 'Wah, sangat cantik ya! Selamat makan.' },
          { speaker: 'A', jp: 'お茶と よく ___3___ でしょう？ どうぞ たくさん 食べて ください。', id: 'Cocok sekali dengan teh kan? Silakan makan yang banyak.' }
        ],
        answers: ['お茶', 'お菓子', '合います'],
        distractors: ['塩', '書きます'],
        exp: '(1) お茶 (おちゃ) = teh hijau Jepang. (2) お菓子 (おかし) = camilan/kue manis. (3) よく合います = sangat cocok/serasi.'
      },
      {
        title: 'Memasak Nasi Goreng Bersama',
        lines: [
          { speaker: 'A', jp: '今日、家で 一緒に 料理を ___1___ か。', id: 'Hari ini maukah memasak bersama di rumah?' },
          { speaker: 'B', jp: 'いいですね！ 何を 作りますか。', id: 'Bagus sekali! Mau membuat apa?' },
          { speaker: 'A', jp: 'インドネシアの ナシゴレンを 作りましょう。___2___ と 卵と 鶏肉を 使います。', id: 'Ayo membuat nasi goreng Indonesia. Kita memakai nasi, telur, dan daging ayam.' },
          { speaker: 'B', jp: '楽しそうですね！ 調味料は ___3___ と 醤油が 要りますか。', id: 'Kelihatannya seru ya! Bumbunya apakah perlu garam dan kecap asin?' },
          { speaker: 'A', jp: 'はい、それから 少し 辛い ソースも 入れますよ。', id: 'Ya, lalu memasukkan sedikit saus pedas juga lho.' }
        ],
        answers: ['しません', 'ご飯', '塩'],
        distractors: ['しました', 'りんご'],
        exp: '(1) Ajakan sopan memakai ～ませんか (料理をしませんか). (2) ご飯 (ごはん) = nasi. (3) 塩 (しお) = garam (bumbu masakan).'
      },
      {
        title: 'Makanan Pedas dan Tidak Pedas',
        lines: [
          { speaker: 'A', jp: '田中さんは ___1___ 料理が 食べられますか。', id: 'Apakah Tanaka-san bisa makan masakan pedas?' },
          { speaker: 'B', jp: 'いいえ、あまり 得意じゃ ありません。少し だけなら 大丈夫です。', id: 'Tidak, saya kurang kuat. Kalau sedikit saja tidak masalah.' },
          { speaker: 'A', jp: 'そうですか。じゃあ、この 店では 辛くない ___2___ を 選びましょう。', id: 'Begitu ya. Kalau begitu di restoran ini ayo pilih menu yang tidak pedas.' },
          { speaker: 'B', jp: 'ありがとう。この 野菜スープは どうですか。とても 美味しそうですね。', id: 'Terima kasih. Bagaimana dengan sup sayur ini? Kelihatannya sangat enak ya.' },
          { speaker: 'A', jp: 'それは まったく 辛く ___3___ よ。私も それに します。', id: 'Itu sama sekali tidak pedas lho. Saya juga pesan itu.' }
        ],
        answers: ['辛い', 'メニュー', 'ありません'],
        distractors: ['甘い', 'います'],
        exp: '(1) 辛い料理 = masakan pedas. (2) メニュー = menu. (3) Negatif Kata Sifat い: 辛くありません.'
      },
      {
        title: 'Makan Sushi Pertama Kali',
        lines: [
          { speaker: 'A', jp: '日本へ 来てから、もう 寿司を ___1___ ことが ありますか。', id: 'Sejak datang ke Jepang, apakah sudah pernah makan sushi?' },
          { speaker: 'B', jp: 'いいえ、まだ 一度も ありません。生の 魚は ちょっと 初めてです。', id: 'Belum, belum pernah sekali pun. Ikan mentah agak pertama kali bagi saya.' },
          { speaker: 'A', jp: 'じゃあ、今度の 日曜日に 回転寿司へ 行って ___2___ か。', id: 'Kalau begitu, hari Minggu depan maukah mencoba pergi ke kaitenzushi?' },
          { speaker: 'B', jp: 'はい、行って みたいです！ 卵や 野菜の 寿司も ありますか。', id: 'Ya, ingin mencoba pergi! Apakah ada sushi telur dan sayuran juga?' },
          { speaker: 'A', jp: 'もちろん ありますよ。値段も ___3___ ので、学生に 人気です。', id: 'Tentu saja ada lho. Karena harganya juga murah, populer di kalangan pelajar.' }
        ],
        answers: ['食べた', 'みません', '安い'],
        distractors: ['食べる', '重い'],
        exp: '(1) Pengalaman memakai bentuk ～た + ことがあります (食べた). (2) 行ってみませんか = maukah mencoba pergi? (3) 安い (やすい) = murah.'
      },
      {
        title: 'Minum Susu Setiap Pagi',
        lines: [
          { speaker: 'A', jp: 'リナさんは 毎朝 コーヒーを ___1___ ますか。', id: 'Apakah Rina-san minum kopi setiap pagi?' },
          { speaker: 'B', jp: 'いいえ、コーヒーは 苦いので あまり 飲みません。', id: 'Tidak, karena kopi pahit saya jarang minum.' },
          { speaker: 'A', jp: 'じゃあ、朝は 何を 飲みますか。', id: 'Kalau begitu pagi hari minum apa?' },
          { speaker: 'B', jp: 'いつも 冷たい ___2___ か オレンジジュースを 飲みます。', id: 'Selalu minum susu dingin atau jus jeruk.' },
          { speaker: 'A', jp: '体 ___3___ いいですね。私も 明日からは 牛乳を 飲みます。', id: 'Bagus untuk tubuh ya. Mulai besok saya juga akan minum susu.' }
        ],
        answers: ['飲み', '牛乳', 'に'],
        distractors: ['食べ', 'を'],
        exp: '(1) 飲みます = minum. (2) 牛乳 (ぎゅうにゅう) = susu sapi (dikonfirmasi pembicara A). (3) 体にいい = bagus untuk tubuh (partikel に).'
      },
      {
        title: 'Membuat Kue Ulang Tahun',
        lines: [
          { speaker: 'A', jp: '明日は 妹の 誕生日なので、ケーキを ___1___ つもりです。', id: 'Karena besok ulang tahun adik perempuan, saya berencana membuat kue.' },
          { speaker: 'B', jp: 'すごいですね！ 手作りの ケーキですか。', id: 'Hebat sekali! Kue buatan sendiri?' },
          { speaker: 'A', jp: 'はい。卵と 小麦粉と ___2___ を たくさん 買いました。', id: 'Ya. Saya sudah membeli banyak telur, tepung terigu, dan gula.' },
          { speaker: 'B', jp: '果物は 何を のせますか。', id: 'Buahnya mau ditaruh apa di atasnya?' },
          { speaker: 'A', jp: '妹は いちごが 大好きですから、赤くて ___3___ いちごを 選びました。', id: 'Karena adik sangat suka stroberi, saya memilih stroberi yang merah dan manis.' }
        ],
        answers: ['作る', '砂糖', '甘い'],
        distractors: ['醤油', '辛い'],
        exp: '(1) Bentuk kamus + つもりです (作るつもりです = berencana membuat). (2) 砂糖 (さとう) = gula. (3) 甘い (あまい) = manis.'
      },
      {
        title: 'Tidak Minum Alkohol di Pesta',
        lines: [
          { speaker: 'A', jp: '乾杯！ 山田さん、___1___ は 飲みますか。', id: 'Bersulang! Yamada-san, apakah minum alkohol/sake?' },
          { speaker: 'B', jp: 'いいえ、私は お酒が 飲めません。今日は 車で 来ましたし。', id: 'Tidak, saya tidak bisa minum alkohol. Lagi pula hari ini saya datang naik mobil.' },
          { speaker: 'A', jp: 'そうでしたね。じゃあ、___2___ は いかがですか。冷たいですよ。', id: 'Benar juga ya. Kalau begitu bagaimana dengan jus? Dingin lho.' },
          { speaker: 'B', jp: 'ありがとうございます。じゃあ、りんごジュースを いただきます。', id: 'Terima kasih. Kalau begitu saya minum jus apel.' },
          { speaker: 'A', jp: '料理も たくさん ありますから、どんどん ___3___ ください。', id: 'Makanannya juga banyak, jadi silakan makan terus ya.' }
        ],
        answers: ['お酒', 'ジュース', '食べて'],
        distractors: ['塩', '飲んで'],
        exp: '(1) お酒 (おさけ) = minuman beralkohol. (2) ジュース = jus (dijawab りんごジュース). (3) 料理を食べてください = silakan makan makanannya.'
      },
      {
        title: 'Bento Buatan Sendiri',
        lines: [
          { speaker: 'A', jp: 'わあ、とても 美味しそうな ___1___ ですね！ 自分で 作りましたか。', id: 'Wah, bekal bento yang kelihatannya sangat enak ya! Buat sendiri?' },
          { speaker: 'B', jp: 'はい、毎朝 七時に 起きて 作っています。', id: 'Ya, setiap pagi saya bangun jam 7 dan membuatnya.' },
          { speaker: 'A', jp: 'すごいですね！ 中に 何が 入って ___2___ か。', id: 'Hebat ya! Di dalamnya berisi apa saja?' },
          { speaker: 'B', jp: 'ご飯と 卵焼きと、鶏肉と 野菜の 炒め物です。', id: 'Nasi, telur dadar gulung, serta tumis ayam dan sayuran.' },
          { speaker: 'A', jp: 'レストランで 食べる ___3___ 安くて 健康に いいですね。', id: 'Lebih murah dan lebih sehat daripada makan di restoran ya.' }
        ],
        answers: ['お弁当', 'います', 'より'],
        distractors: ['あります', 'から'],
        exp: '(1) お弁当 (おべんとう) = kotak bekal. (2) Keadaan berisi sesuatu memakai 入っています. (3) Perbandingan "daripada ..." memakai より.'
      }
    ]
  },
  {
    id: 'noun-things',
    icon: '🎒',
    title: 'Benda Sehari-hari, Rumah & Pakaian',
    furigana: [
      ['<u>鉛筆</u>で 名前を 書いて ください。', ['けしごむ', 'えんぴつ', 'かみ', 'きっぷ'], 1, '鉛筆で名前を書いてください。', 'Tolong tulis nama dengan pensil.', 'Kanji 鉛筆 dibaca えんぴつ (enpitsu = pensil).'],
      ['この <u>物</u>は とても 重いです。', ['もの', 'はこ', 'さら', 'かみ'], 0, 'この物はとても重いです。', 'Barang ini sangat berat.', 'Kanji 物 dibaca もの (mono = barang/benda).'],
      ['<u>椅子</u>に 座って ください。', ['つくえ', 'いす', 'まど', 'かぎ'], 1, '椅子に座ってください。', 'Tolong duduk di kursi.', 'Kanji 椅子 dibaca いす (isu = kursi).'],
      ['<u>本棚</u>に 辞書が あります。', ['ほんだな', 'れいぞうこ', 'つくえ', 'でんき'], 0, '本棚に辞書があります。', 'Di rak buku ada kamus.', 'Kanji 本棚 dibaca ほんだな (hondana = rak buku).'],
      ['暑いから <u>窓</u>を 開けました。', ['まど', 'かぎ', 'かみ', 'はこ'], 0, '暑いから窓を開けました。', 'Karena panas, saya membuka jendela.', 'Kanji 窓 dibaca まど (mado = jendela).'],
      ['部屋の <u>鍵</u>を なくしました。', ['かさ', 'かぎ', 'くつ', 'さら'], 1, '部屋の鍵をなくしました。', 'Saya menghilangkan kunci kamar.', 'Kanji 鍵 dibaca かぎ (kagi = kunci).'],
      ['<u>電話</u>を かけても いいですか。', ['でんき', 'でんわ', 'とけい', 'てがみ'], 1, '電話をかけてもいいですか。', 'Bolehkah saya menelepon?', 'Kanji 電話 dibaca でんわ (denwa = telepon).'],
      ['<u>携帯電話</u>で 写真を 撮ります。', ['でんわばんごう', 'けいたいでんわ', 'れいぞうこ', 'ほんだな'], 1, '携帯電話で写真を撮ります。', 'Mengambil foto dengan ponsel.', 'Kanji 携帯電話 dibaca けいたいでんわ (keitaidenwa = ponsel).'],
      ['部屋を 出る時、<u>電気</u>を 消します。', ['でんわ', 'でんき', 'てんき', 'げんき'], 1, '部屋を出る時、電気を消します。', 'Saat keluar kamar, mematikan lampu.', 'Kanji 電気 dibaca でんき (denki = listrik/lampu).'],
      ['<u>雑誌</u>を 読みながら 待ちます。', ['しんぶん', 'じしょ', 'ざっし', 'てがみ'], 2, '雑誌を読みながら待ちます。', 'Menunggu sambil membaca majalah.', 'Kanji 雑誌 dibaca ざっし (zasshi = majalah).'],
      ['白い <u>紙</u>に 絵を 書きました。', ['かみ', 'かぎ', 'かさ', 'はこ'], 0, '白い紙に絵を書きました。', 'Saya menggambar di kertas putih.', 'Kanji 紙 dibaca かみ (kami = kertas).'],
      ['<u>消しゴム</u>を 貸して ください。', ['えんぴつ', 'けしごむ', 'ふうとう', 'きっぷ'], 1, '消しゴムを貸してください。', 'Tolong pinjamkan penghapus.', 'Kanji 消しゴム dibaca けしごむ (keshigomu = penghapus).'],
      ['<u>お金</u>を 払ってから 出ます。', ['おかね', 'おかし', 'おみやげ', 'おちゃ'], 0, 'お金を払ってから出ます。', 'Keluar setelah membayar uang.', 'Kanji お金 dibaca おかね (okane = uang).'],
      ['新しい <u>靴</u>を 履きました。', ['ふく', 'くつ', 'かさ', 'ぼうし'], 1, '新しい靴を履きました。', 'Saya memakai sepatu baru.', 'Kanji 靴 dibaca くつ (kutsu = sepatu).'],
      ['白い <u>靴下</u>を 買いました。', ['くつ', 'くつした', 'ようふく', 'きもの'], 1, '白い靴下を買いました。', 'Saya membeli kaus kaki putih.', 'Kanji 靴下 dibaca くつした (kutsushita = kaus kaki).'],
      ['お正月に <u>着物</u>を 着ました。', ['ようふく', 'きもの', 'たべもの', 'のみもの'], 1, 'お正月に着物を着ました。', 'Saat Tahun Baru saya memakai kimono.', 'Kanji 着物 dibaca きもの (kimono = kimono).'],
      ['日差しが 強いから <u>帽子</u>を かぶります。', ['めがね', 'ぼうし', 'くつ', 'ふく'], 1, '日差しが強いから帽子をかぶります。', 'Karena sinar matahari terik, saya memakai topi.', 'Kanji 帽子 dibaca ぼうし (boushi = topi).'],
      ['<u>石鹸</u>で 手を 洗います。', ['くすり', 'せっけん', 'ちゃわん', 'ふうとう'], 1, '石鹸で手を洗います。', 'Mencuci tangan dengan sabun.', 'Kanji 石鹸 dibaca せっけん (sekken = sabun).'],
      ['<u>薬</u>を 飲んでから 寝ました。', ['くすり', 'きって', 'きっぷ', 'ちず'], 0, '薬を飲んでから寝ました。', 'Tidur setelah minum obat.', 'Kanji 薬 dibaca くすり (kusuri = obat).'],
      ['駅の <u>切符</u>を 買いました。', ['きって', 'きっぷ', 'ちず', 'てがみ'], 1, '駅の切符を買いました。', 'Saya membeli tiket stasiun.', 'Kanji 切符 dibaca きっぷ (kippu = tiket).'],
      ['<u>地図</u>を 見ながら 歩きます。', ['しゃしん', 'ちず', 'てがみ', 'じしょ'], 1, '地図を見ながら歩きます。', 'Berjalan sambil melihat peta.', 'Kanji 地図 dibaca ちず (chizu = peta).']
    ],
    grammar: [
      ['これは にほんの ほん（　　）。（Bukan）', ['です', 'でした', 'じゃありません', 'います'], 2, 'これは日本の本じゃありません。', 'Ini bukan buku Jepang.', 'Bentuk negatif nominal sopan adalah じゃありません.'],
      ['でんきを つけ（　　）ください。', ['て', 'た', 'ない', 'ます'], 0, '電気をつけてください。', 'Tolong nyalakan lampunya.', 'Permintaan sopan memakai bentuk ～て + ください.'],
      ['あね（　　）じしょを かりました。', ['を', 'で', 'に', 'へ'], 2, '姉に辞書を借りました。', 'Saya meminjam kamus dari kakak perempuan.', 'Orang tempat kita meminjam (借りる) ditandai partikel に (atau から).'],
      ['ともだちに ペンを かして（　　）。', ['あげました', 'くれました', 'もらいました', 'ありました'], 0, '友達にペンを貸してあげました。', 'Saya meminjamkan pulpen kepada teman.', 'Melakukan kebaikan untuk orang lain memakai ～てあげました.'],
      ['その かばんは わたし（　　）です。', ['の', 'を', 'に', 'で'], 0, 'そのかばんは私のです。', 'Tas itu milik saya.', '私の (milik saya) memakai partikel kepemilikan の.'],
      ['カメラ（　　）しゃしんを とりました。', ['に', 'で', 'を', 'へ'], 1, 'カメラで写真を撮りました。', 'Mengambil foto dengan kamera.', 'Alat yang digunakan (カメラ) ditandai partikel で.'],
      ['くつを ぬいで（　　）、へやに はいります。', ['まで', 'から', 'ながら', 'ので'], 1, '靴を脱いでから、部屋に入ります。', 'Masuk kamar setelah melepas sepatu.', '～てから berarti "setelah melakukan ...".'],
      ['あかい シャツを（　　）います。', ['きて', 'はいて', 'かぶって', 'かけて'], 0, '赤いシャツを着ています。', 'Sedang memakai kemeja merah.', 'Memakai atasan/kemeja (シャツ) memakai kata kerja 着る (着ています).'],
      ['くろい ズボンを（　　）います。', ['きて', 'はいて', 'かぶって', 'かけて'], 1, '黒いズボンを履いています。', 'Sedang memakai celana panjang hitam.', 'Memakai bawahan/sepatu (ズボン) memakai kata kerja 履く (履いています).'],
      ['めがねを（　　）います。', ['きて', 'はいて', 'かぶって', 'かけて'], 3, '眼鏡をかけています。', 'Sedang memakai kacamata.', 'Memakai kacamata (眼鏡) selalu memakai かける (かけています).'],
      ['ぼうしを（　　）います。', ['きて', 'はいて', 'かぶって', 'かけて'], 2, '帽子をかぶっています。', 'Sedang memakai topi.', 'Memakai topi (帽子) selalu memakai かぶる (かぶっています).'],
      ['この とけいは ふるい（　　）、よく うごきます。', ['から', 'ので', 'ですが', 'し'], 2, 'この時計は古いですが、よく動きます。', 'Jam ini lama, tetapi berfungsi baik.', 'Kontras antara lama dan masih bagus memakai ですが.'],
      ['まどを しめて（　　）いいですか。', ['は', 'が', 'も', 'を'], 2, '窓を閉めてもいいですか。', 'Bolehkah saya menutup jendela?', 'Meminta izin memakai ～てもいいですか.'],
      ['あついから、エアコンを つけ（　　）。（Ayo nyalakan）', ['ます', 'ません', 'ましょう', 'ました'], 2, '暑いから、エアコンをつけましょう。', 'Karena panas, ayo nyalakan AC.', 'Ajakan langsung memakai ～ましょう.'],
      ['この はこの なか（　　）なにが ありますか。', ['で', 'を', 'に', 'へ'], 2, 'この箱の中に何がありますか。', 'Di dalam kotak ini ada apa?', 'Lokasi keberadaan (中) memakai partikel に.'],
      ['ノート（　　）えんぴつなどを かいました。', ['に', 'で', 'や', 'を'], 2, 'ノートや鉛筆などを買いました。', 'Membeli buku catatan, pensil, dll.', 'Pasangan など untuk menyebut sebagian contoh adalah や.'],
      ['その くすりは まいにち のま（　　）なりません。', ['なくても', 'なければ', 'ないで', 'ては'], 1, 'その薬は毎日飲まなければなりません。', 'Obat itu harus diminum setiap hari.', 'Kewajiban memakai pola ～なければなりません.'],
      ['あたらしい ふくを かいたい（　　）、おかねが ありません。', ['から', 'ので', 'ですが', 'し'], 2, '新しい服を買いたいですが、お金がありません。', 'Ingin beli baju baru, tetapi tidak punya uang.', 'Kontras dihubungkan dengan ですが.'],
      ['これと それと（　　）が あなたの さいふですか。', ['どれ', 'どこ', 'どちら', 'だれ'], 2, 'これとそれとどちらがあなたの財布ですか。', 'Antara ini dan itu, mana dompetmu?', 'Memilih di antara dua benda memakai どちら.'],
      ['テーブルの うえに おさらが（　　）。', ['います', 'あります', 'します', 'いきます'], 1, 'テーブルの上にお皿があります。', 'Di atas meja ada piring.', 'Piring adalah benda mati sehingga memakai あります.'],
      ['へやを でる とき、でんきを けした（　　）いいです。', ['ことが', 'ほうが', 'のが', 'ときが'], 1, '部屋を出る時、電気を消したほうがいいです。', 'Saat keluar kamar, sebaiknya matikan lampu.', 'Pola saran memakai bentuk ～た + ほうがいいです.']
    ],
    arrange: [
      ['Saya menulis surat dengan pulpen.', ['ボールペン', 'で', '手紙を', '書きます。'], 'Partikel で menandai alat tulis (ボールペン).'],
      ['Tolong nyalakan lampunya.', ['電気', 'を', 'つけて', 'ください。'], '電気を + つけてください.'],
      ['Saya meminjam kamus dari teman.', ['友達', 'に', '辞書を', '借りました。'], 'Meminjam dari teman memakai 友達に.'],
      ['Di rak buku ada banyak buku.', ['本棚に', '本が', 'たくさん', 'あります。'], 'Keberadaan buku memakai に + が + あります.'],
      ['Saya memakai sepatu baru.', ['新しい', '靴', 'を', '履きました。'], 'Sepatu memakai kata kerja 履く (履きました).'],
      ['Saya sedang memakai kacamata.', ['私は', '眼鏡を', 'かけて', 'います。'], 'Kacamata memakai かける (かけています).'],
      ['Di dalam kulkas ada susu.', ['冷蔵庫の', '中に', '牛乳が', 'あります。'], '冷蔵庫の中に + 牛乳があります.'],
      ['Saya makan sup dengan sendok.', ['スプーン', 'で', 'スープを', '飲みます。'], 'Alat makan スプーン diikuti partikel で.'],
      ['Tolong tutup pintu itu.', ['その', 'ドアを', '閉めて', 'ください。'], 'そのドアを + 閉めてください.'],
      ['Saya membeli kemeja dan celana panjang.', ['シャツと', 'ズボンを', '買い', 'ました。'], 'Partikel と menghubungkan シャツ dan ズボン.', ['ズボンとシャツを買いました。']],
      ['Saya berjalan sambil melihat peta.', ['地図を', '見ながら', '歩き', 'ます。'], '地図を見ながら (sambil melihat peta) + 歩きます.'],
      ['Bolehkah saya meminjam penghapus?', ['消しゴムを', '借りて', 'もいい', 'ですか。'], 'Meminta izin memakai ～てもいいですか.'],
      ['Saya mengambil foto dengan kamera.', ['カメラ', 'で', '写真を', '撮りました。'], 'Alat カメラ memakai partikel で.'],
      ['Jam tangan itu mahal, tetapi bagus.', ['あの時計は', '高いですが、', 'いい', 'です。'], 'Kontras memakai ですが.'],
      ['Saya mencuci tangan dengan sabun.', ['石鹸', 'で', '手を', '洗います。'], 'Bahan/alat pencuci 石鹸 memakai partikel で.'],
      ['Ayo beli tiket di stasiun.', ['駅で', '切符を', '買い', 'ましょう。'], 'Tempat 駅で + 切符を買いましょう.'],
      ['Saya ingin kamera baru.', ['新しい', 'カメラ', 'が', 'ほしいです。'], 'Keinginan benda memakai がほしいです.'],
      ['Saya lupa dompet di kamar.', ['部屋に', '財布を', '忘れ', 'ました。'], 'Tempat barang tertinggal memakai 部屋に.'],
      ['Obat ini harus diminum setiap malam.', ['この薬は', '毎晩', '飲まなければ', 'なりません。'], 'Kewajiban memakai 飲まなければなりません.'],
      ['Tolong duduk di kursi ini.', ['この', '椅子に', '座って', 'ください。'], 'Tujuan duduk memakai 椅子に座ってください.'],
      ['Saat keluar kamar, saya mematikan AC.', ['部屋を出る時、', 'エアコンを', '消し', 'ます。'], '部屋を出る時 (saat keluar kamar) + エアコンを消します.']
    ],
    dialog: [
      {
        title: 'Meminjam Alat Tulis di Kelas',
        lines: [
          { speaker: 'A', jp: 'すみません、今朝 急いでいたので、___1___ を 家に 忘れました。', id: 'Maaf, karena pagi ini terburu-buru, saya lupa membawa pensil di rumah.' },
          { speaker: 'B', jp: 'あ、二本 持っていますよ。これ、使って ___2___ いいですよ。', id: 'Ah, saya bawa dua batang lho. Ini, boleh kamu pakai kok.' },
          { speaker: 'A', jp: '本当に ありがとうございます！ 助かりました。', id: 'Terima kasih banyak! Sangat terbantu.' },
          { speaker: 'B', jp: 'いいえ、どういたしまして。ノートは ありますか。', id: 'Sama-sama. Apakah kamu bawa buku catatan?' },
          { speaker: 'A', jp: 'はい、ノートは あります。すみませんが、消しゴムも ___3___ ください。', id: 'Ya, buku catatan ada. Maaf, tolong pinjamkan penghapus juga.' }
        ],
        answers: ['鉛筆', 'も', '貸して'],
        distractors: ['財布', '借りて'],
        exp: '(1) 鉛筆 (えんぴつ) = pensil. (2) Memberi izin memakai ～てもいいです. (3) 貸してください = tolong pinjamkan.'
      },
      {
        title: 'Kamar yang Panas',
        lines: [
          { speaker: 'A', jp: '今日は とても 暑いですね。少し 空気を 入れ替えましょう。___1___ を 開けましょうか。', id: 'Hari ini sangat panas ya. Ayo ganti udara sedikit. Bagaimana kalau saya bukakan jendela?' },
          { speaker: 'B', jp: 'はい、お願いします。風が少し 入りますね。', id: 'Ya, tolong. Sedikit angin masuk ya.' },
          { speaker: 'A', jp: 'でも、まだ 暑いですね。___2___ も つけて ください。', id: 'Tapi masih panas ya. Tolong nyalakan AC juga.' },
          { speaker: 'B', jp: '分かりました。今 つけますね。少し 涼しく なりましたか。', id: 'Baik. Sekarang saya nyalakan ya. Sudah agak sejuk?' },
          { speaker: 'A', jp: 'ええ、ちょうど いいです。部屋を 出る 時、忘れずに 電気を ___3___ ね。', id: 'Ya, pas sekali. Saat keluar kamar, jangan lupa matikan lampu ya.' }
        ],
        answers: ['窓', 'エアコン', '消します'],
        distractors: ['鍵', '飲みます'],
        exp: '(1) 窓 (まど) = jendela. (2) エアコン = AC (dinyalakan dengan つける). (3) 電気を消します = mematikan lampu.'
      },
      {
        title: 'Mencari Dompet yang Hilang',
        lines: [
          { speaker: 'A', jp: 'あれ、困りました。私の ___1___ が ありません。', id: 'Lho, gawat. Dompet saya tidak ada.' },
          { speaker: 'B', jp: 'えっ、本当ですか？ さっき 食堂で お金を 払いましたよね。', id: 'Eh, benarkah? Tadi di kantin kamu membayar uang kan.' },
          { speaker: 'A', jp: 'はい、その あと 教室へ 戻りました。', id: 'Ya, setelah itu saya kembali ke ruang kelas.' },
          { speaker: 'B', jp: '机の ___2___ に ありませんか。よく 見て ください。', id: 'Apakah tidak ada di atas meja? Tolong lihat baik-baik.' },
          { speaker: 'A', jp: '机には ないですが…あ、かばんの 一番 下に ___3___ ました！ よかったです。', id: 'Di meja tidak ada, tapi… ah, ada di paling bawah tas! Syukurlah.' }
        ],
        answers: ['財布', '上', 'あり'],
        distractors: ['傘', 'い'],
        exp: '(1) 財布 (さいふ) = dompet. (2) 机の上に = di atas meja. (3) Keberadaan benda mati memakai ありました.'
      },
      {
        title: 'Berbelanja Pakaian',
        lines: [
          { speaker: 'A', jp: 'すみません、この 白い ___1___ は いくらですか。', id: 'Permisi, kemeja putih ini berapa harganya?' },
          { speaker: 'B', jp: 'そちらは 二千円です。今 セール中なので とても ___2___ ですよ。', id: 'Yang itu 2.000 yen. Karena sedang diskon, sangat murah lho.' },
          { speaker: 'A', jp: '本当ですね！ 試着しても いいですか。', id: 'Benar juga! Bolehkah saya mencobanya?' },
          { speaker: 'B', jp: 'はい、どうぞ。サイズも ちょうど いいですね。', id: 'Ya, silakan. Ukurannya juga pas sekali ya.' },
          { speaker: 'A', jp: 'じゃあ、これと あの 黒い ___3___ を ください。', id: 'Kalau begitu, tolong ini dan celana panjang hitam di sana.' }
        ],
        answers: ['シャツ', '安い', 'ズボン'],
        distractors: ['高い', '時計'],
        exp: '(1) シャツ = kemeja. (2) 安い (やすい) = murah. (3) ズボン = celana panjang.'
      },
      {
        title: 'Mengirim Surat ke Negara Asal',
        lines: [
          { speaker: 'A', jp: '久しぶりに 国に いる 母へ ___1___ を 送りたいです。', id: 'Sudah lama tidak mengirim, saya ingin mengirim surat untuk ibu di negara asal.' },
          { speaker: 'B', jp: 'いいですね。お母さんは きっと 喜びますよ。', id: 'Bagus ya. Ibumu pasti akan senang lho.' },
          { speaker: 'A', jp: '外国へ 送る 時は、郵便局で ___2___ を 買わなければ なりませんね。', id: 'Saat mengirim ke luar negeri, harus membeli prangko di kantor pos ya.' },
          { speaker: 'B', jp: 'はい、重さに よって 値段が 違いますから、窓口で 聞いて ください。', id: 'Ya, karena harganya berbeda tergantung berat, silakan tanya di loket.' },
          { speaker: 'A', jp: '分かりました。今、封筒の 上に 住所を ___3___ います。', id: 'Baik. Sekarang saya sedang menulis alamat di atas amplop.' }
        ],
        answers: ['手紙', '切手', '書いて'],
        distractors: ['切符', '読んで'],
        exp: '(1) 手紙 (てがみ) = surat. (2) 切手 (きって) = prangko (bukan 切符 = tiket). (3) 書いています = sedang menulis.'
      },
      {
        title: 'Lupa Membawa Payung Saat Hujan',
        lines: [
          { speaker: 'A', jp: 'あ、外は 雨が 降って いますよ。___1___ を 持って きましたか。', id: 'Ah, di luar sedang turun hujan lho. Apakah kamu bawa payung?' },
          { speaker: 'B', jp: 'いいえ、朝は 晴れて いたので、家に 置いて きました。', id: 'Tidak, karena pagi tadi cerah, saya tinggalkan di rumah.' },
          { speaker: 'A', jp: '駅まで 濡れて しまいますね。私の 傘は 大きいので、一緒に ___2___ ませんか。', id: 'Sampai stasiun nanti kehujanan ya. Karena payung saya besar, mau masuk (berpayung) bersama?' },
          { speaker: 'B', jp: 'いいんですか？ ありがとうございます！ 助かります。', id: 'Boleh? Terima kasih banyak! Sangat terbantu.' },
          { speaker: 'A', jp: 'コンビニで 新しい 傘を ___3___ ことも できますよ。', id: 'Bisa juga membeli payung baru di minimarket lho.' }
        ],
        answers: ['傘', '入り', '買う'],
        distractors: ['靴', '売る'],
        exp: '(1) 傘 (かさ) = payung. (2) 傘に入る = masuk ke bawah payung (berpayung bersama). (3) 買うことができます = bisa membeli.'
      },
      {
        title: 'Sepatu Baru untuk Berlari',
        lines: [
          { speaker: 'A', jp: 'かっこいい 赤い ___1___ ですね！ 新しく 買いましたか。', id: 'Sepatu merah yang keren ya! Baru beli?' },
          { speaker: 'B', jp: 'はい、先週の 日曜日に デパートで 買いました。', id: 'Ya, saya beli hari Minggu minggu lalu di department store.' },
          { speaker: 'A', jp: 'とても ___2___ そうですね。履き心地は どうですか。', id: 'Kelihatannya sangat ringan ya. Bagaimana rasa memakainya?' },
          { speaker: 'B', jp: '軽くて 歩きやすいですよ。毎日 これを ___3___ 公園を 走っています。', id: 'Ringan dan nyaman untuk berjalan lho. Setiap hari saya memakai ini dan berlari di taman.' },
          { speaker: 'A', jp: 'いいですね。私も 運動用の 靴が 欲しいです。', id: 'Bagus ya. Saya juga ingin sepatu olahraga.' }
        ],
        answers: ['靴', '軽', '履いて'],
        distractors: ['帽子', '着て'],
        exp: '(1) 靴 (くつ) = sepatu. (2) 軽そう (かるそう) = kelihatannya ringan (sesuai 軽くて). (3) Memakai sepatu memakai kata kerja 履く (履いて).'
      },
      {
        title: 'Kunci Pintu yang Terkunci',
        lines: [
          { speaker: 'A', jp: 'さあ、出かけましょう。部屋の ___1___ は 閉めましたか。', id: 'Ayo berangkat. Apakah pintu kamar sudah ditutup?' },
          { speaker: 'B', jp: 'はい、ドアも 窓も 全部 閉めましたよ。', id: 'Ya, pintu maupun jendela semuanya sudah ditutup lho.' },
          { speaker: 'A', jp: '部屋の ___2___ は かばんの 中に 入れましたか。', id: 'Apakah kunci kamar sudah dimasukkan ke dalam tas?' },
          { speaker: 'B', jp: 'あ、ちょっと 待って ください！ テーブルの 上に 忘れていました。', id: 'Ah, tunggu sebentar! Saya lupa di atas meja.' },
          { speaker: 'A', jp: '気がついて よかったです。忘れると 部屋に ___3___ なくなりますからね。', id: 'Syukurlah sadar. Soalnya kalau lupa nanti tidak bisa masuk kamar.' }
        ],
        answers: ['ドア', '鍵', '入れ'],
        distractors: ['電話', '出れ'],
        exp: '(1) ドア = pintu. (2) 鍵 (かぎ) = kunci. (3) 入れなくなります = menjadi tidak bisa masuk.'
      },
      {
        title: 'Kacamata dan Membaca Koran',
        lines: [
          { speaker: 'A', jp: 'お父さん、新聞の 字が 小さくて 見えにくいですね。', id: 'Ayah, huruf korannya kecil sehingga sulit terlihat ya.' },
          { speaker: 'B', jp: 'そうだね。私の ___1___ は どこに あるかな。', id: 'Benar juga ya. Kacamata saya ada di mana ya?' },
          { speaker: 'A', jp: 'テレビの 前に ___2___ ありましたよ。今 取って きますね。', id: 'Tadi diletakkan di depan TV lho. Sekarang saya ambilkan ya.' },
          { speaker: 'B', jp: 'ありがとう。これを かけると、よく ___3___ よ。', id: 'Terima kasih. Kalau memakai ini, terlihat jelas lho.' },
          { speaker: 'A', jp: 'よかったです。電気も もう少し 明るく しましょうか。', id: 'Syukurlah. Lampunya mau saya buat sedikit lebih terang juga?' }
        ],
        answers: ['眼鏡', '置いて', '見えます'],
        distractors: ['時計', '聞こえます'],
        exp: '(1) 眼鏡 (めがね) = kacamata (dipakai dengan かける). (2) 置いてありました = telah diletakkan di sana. (3) 見えます = terlihat.'
      },
      {
        title: 'Hadiah Jam Tangan',
        lines: [
          { speaker: 'A', jp: '素敵な ___1___ ですね。いつも それを つけて いますね。', id: 'Jam tangan yang bagus ya. Kamu selalu memakainya ya.' },
          { speaker: 'B', jp: 'はい、二十歳の 誕生日に 父が ___2___ んです。', id: 'Ya, ayah memberikannya saat ulang tahun ke-20.' },
          { speaker: 'A', jp: 'とても 大切な ものなんですね。デザインも シンプルで いいですね。', id: 'Barang yang sangat berharga ya. Desainnya juga simpel dan bagus.' },
          { speaker: 'B', jp: 'ええ、時間も 正確だし、軽くて とても ___3___ やすいです。', id: 'Ya, waktunya akurat, dan ringan sehingga sangat mudah dipakai.' },
          { speaker: 'A', jp: 'これからも 長く 使えますね。', id: 'Ke depannya juga bisa dipakai lama ya.' }
        ],
        answers: ['時計', 'くれた', '使い'],
        distractors: ['写真', 'あげた'],
        exp: '(1) 時計 (とけい) = jam / jam tangan. (2) Pemberian dari ayah kepada pembicara memakai くれた. (3) 使いやすい = mudah dipakai.'
      },
      {
        title: 'Memotret dengan Kamera',
        lines: [
          { speaker: 'A', jp: 'きれいな 景色ですね！ ここで 一緒に ___1___ を 撮りませんか。', id: 'Pemandangan yang indah ya! Maukah berfoto bersama di sini?' },
          { speaker: 'B', jp: 'いいですね！ でも、今日は ___2___ を 持って きませんでした。', id: 'Bagus sekali! Tapi hari ini saya tidak membawa kamera.' },
          { speaker: 'A', jp: '大丈夫ですよ、私の スマートフォンで 撮ります。', id: 'Tidak apa-apa kok, saya foto dengan smartphone saya.' },
          { speaker: 'B', jp: 'ありがとう。あ、あそこの 人に 頼んで ___3___ か。', id: 'Terima kasih. Ah, bagaimana kalau kita coba minta tolong orang di sana?' },
          { speaker: 'A', jp: 'そうですね。二人 一緒に 写りたいですからね。', id: 'Benar juga. Soalnya kita ingin masuk foto berdua ya.' }
        ],
        answers: ['写真', 'カメラ', 'みましょう'],
        distractors: ['地図', 'います'],
        exp: '(1) 写真を撮る = mengambil foto. (2) カメラ = kamera. (3) 頼んでみましょうか = bagaimana kalau mencoba minta tolong?'
      },
      {
        title: 'Tas yang Berat',
        lines: [
          { speaker: 'A', jp: 'わあ、とても 大きい ___1___ ですね。中に 何が 入っていますか。', id: 'Wah, tas yang sangat besar ya. Di dalamnya berisi apa?' },
          { speaker: 'B', jp: 'パソコンと 辞書と、日本語の ___2___ が 三冊 入っています。', id: 'Berisi laptop, kamus, dan tiga jilid buku bahasa Jepang.' },
          { speaker: 'A', jp: 'それは とても ___3___ でしょう！ 少し 持ちましょうか。', id: 'Itu pasti sangat berat kan! Mau saya bawakan sedikit?' },
          { speaker: 'B', jp: 'いいえ、大丈夫です。もうすぐ 駅に 着きますから。', id: 'Tidak, tidak apa-apa. Soalnya sebentar lagi sampai stasiun.' },
          { speaker: 'A', jp: 'そうですか。階段では 気をつけて ください。', id: 'Begitu ya. Di tangga hati-hati ya.' }
        ],
        answers: ['かばん', '本', '重い'],
        distractors: ['財布', '軽い'],
        exp: '(1) かばん = tas. (2) 本 (ほん) = buku (satuan 冊). (3) 重い (おもい) = berat.'
      },
      {
        title: 'Memakai Mantel di Musim Dingin',
        lines: [
          { speaker: 'A', jp: '外は 風が 強くて 寒いですよ。暖かい ___1___ を 着た ほうが いいです。', id: 'Di luar anginnya kencang dan dingin lho. Sebaiknya memakai mantel yang hangat.' },
          { speaker: 'B', jp: '本当ですか。じゃあ、この 黒い コートの 上に マフラーも ___2___ ますね。', id: 'Benarkah? Kalau begitu, di atas mantel hitam ini saya lilitkan syal juga ya.' },
          { speaker: 'A', jp: 'ええ、その ほうが 暖かいですよ。___3___ も かぶりますか。', id: 'Ya, itu lebih hangat lho. Apakah memakai topi juga?' },
          { speaker: 'B', jp: 'はい、耳が 冷たいですからね。準備が できました。', id: 'Ya, soalnya telinga dingin. Sudah siap.' },
          { speaker: 'A', jp: 'じゃあ、早く 行きましょう。', id: 'Kalau begitu ayo cepat pergi.' }
        ],
        answers: ['コート', '巻き', '帽子'],
        distractors: ['ズボン', '履く'],
        exp: '(1) コート = mantel (dikonfirmasi pembicara B). (2) マフラーを巻く = melilitkan syal. (3) 帽子 (ぼうし) = topi (dipakai dengan かぶる).'
      },
      {
        title: 'Membeli Meja dan Kursi Baru',
        lines: [
          { speaker: 'A', jp: '部屋の 模様替えを したんですか。新しい ___1___ が ありますね。', id: 'Apakah kamu menata ulang kamar? Ada meja belajar baru ya.' },
          { speaker: 'B', jp: 'はい、前の 机は 小さかったので、広くて 白い 机を ___2___。', id: 'Ya, karena meja sebelumnya kecil, saya membeli meja putih yang luas.' },
          { speaker: 'A', jp: 'パソコンを 置いても 余裕が あって いいですね！', id: 'Meskipun menaruh komputer masih lega, bagus ya!' },
          { speaker: 'B', jp: 'ええ、それに この ___3___ も 座りやすいですよ。', id: 'Ya, selain itu kursi ini juga nyaman diduduki lho.' },
          { speaker: 'A', jp: 'これなら 毎日 楽しく 勉強 できますね。', id: 'Kalau begini setiap hari bisa belajar dengan senang ya.' }
        ],
        answers: ['机', '買いました', '椅子'],
        distractors: ['本棚', '売りました'],
        exp: '(1) 机 (つくえ) = meja belajar. (2) 買いました = sudah membeli. (3) 椅子 (いす) = kursi (sesuai 座りやすい).'
      },
      {
        title: 'Menggunakan Kamus Elektronik',
        lines: [
          { speaker: 'A', jp: '山田さん、それは 何ですか。とても 小さい パソコンですか。', id: 'Yamada-san, itu apa? Komputer yang sangat kecil?' },
          { speaker: 'B', jp: 'いいえ、これは 電子___1___ です。漢字や 英語を 調べる 時に 使います。', id: 'Bukan, ini kamus elektronik. Saya pakai saat mencari kanji atau bahasa Inggris.' },
          { speaker: 'A', jp: '紙の 辞書 ___2___ 軽くて 便利そうですね。', id: 'Kelihatannya lebih ringan dan praktis daripada kamus kertas ya.' },
          { speaker: 'B', jp: 'はい、かばんに 入れやすいですし、発音も ___3___ ことができますよ。', id: 'Ya, mudah dimasukkan ke tas, dan bisa mendengarkan pelafalannya juga lho.' },
          { speaker: 'A', jp: 'へえ、すごいですね！ 私も 今度 電気屋で 見て みます。', id: 'Wah, hebat ya! Lain kali saya juga mau coba lihat di toko elektronik.' }
        ],
        answers: ['辞書', 'より', '聞く'],
        distractors: ['新聞', '読む'],
        exp: '(1) 電子辞書 (でんしじしょ) = kamus elektronik. (2) より = daripada (perbandingan). (3) 発音を聞くことができる = bisa mendengar pelafalan.'
      }
    ]
  },
  {
    id: 'noun-body',
    icon: '🖐️',
    title: 'Bagian Tubuh',
    furigana: [
      ['<u>鼻</u>が 高いですね。', ['はな', 'は', 'くち', 'みみ'], 0, '鼻が高いですね。', 'Hidungnya mancung ya.', 'Kanji 鼻 dibaca はな (hana = hidung).'],
      ['<u>口</u>を 開けて ください。', ['くち', 'は', 'め', 'みみ'], 0, '口を開けてください。', 'Tolong buka mulut.', 'Kanji 口 dibaca くち (kuchi = mulut).'],
      ['<u>首</u>が 少し 痛いです。', ['あたま', 'かお', 'くび', 'あし'], 2, '首が少し痛いです。', 'Leher saya sedikit sakit.', 'Kanji 首 dibaca くび (kubi = leher).'],
      ['石鹸で <u>手</u>を 洗いました。', ['あし', 'て', 'かお', 'は'], 1, '石鹸で手を洗いました。', 'Mencuci tangan dengan sabun.', 'Kanji 手 dibaca て (te = tangan).'],
      ['<u>頭</u>が いい 学生ですね。', ['あたま', 'からだ', 'かお', 'くび'], 0, '頭がいい学生ですね。', 'Pelajar yang pintar ya.', 'Kanji 頭 dibaca あたま (頭がいい = pintar).'],
      ['この 人は <u>背</u>が 高いです。', ['くび', 'せ', 'て', 'あし'], 1, 'この人は背が高いです。', 'Orang ini badannya tinggi.', 'Kanji 背 dibaca せ (背が高い = tinggi badan).'],
      ['昨日 たくさん 走ったから <u>体</u>が 痛いです。', ['からだ', 'あたま', 'おなか', 'こえ'], 0, '昨日たくさん走ったから体が痛いです。', 'Karena kemarin banyak berlari, badan saya pegal/sakit.', 'Kanji 体 dibaca からだ (karada = tubuh).'],
      ['<u>目</u>を 閉じて 休んで ください。', ['みみ', 'め', 'くち', 'はな'], 1, '目を閉じて休んでください。', 'Tolong tutup mata dan beristirahat.', 'Kanji 目 dibaca め (me = mata).'],
      ['<u>耳</u>が よく 聞こえません。', ['め', 'はな', 'みみ', 'くち'], 2, '耳がよく聞こえません。', 'Telinga saya tidak begitu jelas mendengar.', 'Kanji 耳 dibaca みみ (mimi = telinga).'],
      ['<u>歯</u>が 痛いので 病院へ 行きます。', ['は', 'はな', 'め', 'て'], 0, '歯が痛いので病院へ行きます。', 'Karena sakit gigi, saya pergi ke rumah sakit.', 'Kanji 歯 dibaca は (ha = gigi).'],
      ['赤ちゃんの <u>手</u>は 小さいです。', ['あし', 'て', 'かお', 'くち'], 1, '赤ちゃんの手は小さいです。', 'Tangan bayi kecil.', 'Kanji 手 dibaca て (te = tangan).'],
      ['<u>足</u>が 速いですね。', ['て', 'あし', 'くび', 'め'], 1, '足が速いですね。', 'Larinya cepat ya.', 'Kanji 足 dibaca あし (足が速い = cepat berlari).'],
      ['<u>顔</u>の 色が 悪いですよ。', ['かお', 'あたま', 'からだ', 'こえ'], 0, '顔の色が悪いですよ。', 'Warna wajahmu pucat/kurang sehat lho.', 'Kanji 顔 dibaca かお (kao = wajah).'],
      ['<u>お腹</u>が 痛く なりました。', ['おなか', 'あたま', 'からだ', 'くび'], 0, 'お腹が痛くなりました。', 'Perut saya menjadi sakit.', 'Kanji お腹 dibaca おなか (onaka = perut).'],
      ['先生の <u>声</u>は 優しいです。', ['おと', 'こえ', 'くち', 'うた'], 1, '先生の声は優しいです。', 'Suara guru lembut.', 'Kanji 声 dibaca こえ (koe = suara orang/hewan).'],
      ['<u>首</u>に マフラーを 巻きます。', ['くび', 'あたま', 'て', 'あし'], 0, '首にマフラーを巻きます。', 'Melilitkan syal di leher.', 'Kanji 首 dibaca くび (kubi = leher).'],
      ['甘い 物を 食べすぎて <u>太り</u>ました。', ['やせ', 'ふとり', 'つかれ', 'いたみ'], 1, '甘い物を食べすぎて太りました。', 'Terlalu banyak makan manis jadi gemuk.', 'Kanji 太り dibaca ふとり (太る = menjadi gemuk).'],
      ['運動して 少し <u>痩せ</u>ました。', ['ふとり', 'やせ', 'ねむ', 'わか'], 1, '運動して少し痩せました。', 'Berolahraga lalu menjadi sedikit kurus.', 'Kanji 痩せ dibaca やせ (痩せる = menjadi kurus).'],
      ['<u>若い</u> 人は 元気ですね。', ['わかい', 'ながい', 'おもい', 'つよい'], 0, '若い人は元気ですね。', 'Anak muda bersemangat ya.', 'Kanji 若い dibaca わかい (wakai = muda).'],
      ['今日は とても <u>眠い</u>です。', ['いたい', 'ねむい', 'おもい', 'かるい'], 1, '今日はとても眠いです。', 'Hari ini sangat mengantuk.', 'Kanji 眠い dibaca ねむい (nemui = mengantuk).'],
      ['熱い <u>体</u>を 冷やします。', ['あたま', 'かお', 'からだ', 'おなか'], 2, '熱い体を冷やします。', 'Mendinginkan tubuh yang panas.', 'Kanji 体 dibaca からだ (karada = tubuh).']
    ],
    grammar: [
      ['からだ（　　）いい たべものを たべます。', ['を', 'で', 'に', 'へ'], 2, '体にいい食べ物を食べます。', 'Makan makanan yang baik untuk tubuh.', 'Ungkapan "baik bagi tubuh" memakai partikel に: 体にいい.'],
      ['てを あらって（　　）、ごはんを たべて ください。', ['まで', 'から', 'ながら', 'より'], 1, '手を洗ってから、ご飯を食べてください。', 'Tolong makan setelah mencuci tangan.', '～てから berarti "setelah melakukan ...".'],
      ['めが つかれた（　　）、すこし やすみます。', ['が', 'ので', 'けれど', 'より'], 1, '目が疲れたので、少し休みます。', 'Karena mata lelah, saya istirahat sebentar.', 'ので menghubungkan sebab dan akibat secara halus.'],
      ['はが いたいですから、びょういんへ いった（　　）いいです。', ['ことが', 'ほうが', 'のが', 'ときが'], 1, '歯が痛いですから、病院へ行ったほうがいいです。', 'Karena sakit gigi, sebaiknya pergi ke rumah sakit.', 'Saran menggunakan bentuk ～た + ほうがいいです.'],
      ['かおを あらって、はを みがき（　　）。', ['ます', 'て', 'た', 'ない'], 0, '顔を洗って、歯を磨きます。', 'Mencuci muka, lalu menggosok gigi.', 'Penutup kalimat sopan untuk kebiasaan adalah ～ます.'],
      ['その ひとは こえ（　　）きれいです。', ['を', 'に', 'で', 'が'], 3, 'その人は声がきれいです。', 'Orang itu suaranya indah.', 'Pola sifat fisik: [Topik] は [Bagian Tubuh] が [Kata Sifat].'],
      ['あしが いたい（　　）、きょうは はしりません。', ['が', 'から', 'けれど', 'より'], 1, '足が痛いから、今日は走りません。', 'Karena kaki sakit, hari ini tidak berlari.', 'から menyatakan alasan ("karena").'],
      ['くちを あけ（　　）ください。', ['て', 'た', 'ない', 'ます'], 0, '口を開けてください。', 'Tolong buka mulut.', 'Instruksi sopan memakai ～てください.'],
      ['あたまが いたい とき、この くすりを（　　）。', ['のみます', 'のんだ', 'のんで', 'のまない'], 0, '頭が痛い時、この薬を飲みます。', 'Saat sakit kepala, saya minum obat ini.', 'Kalimat utama kebiasaan sopan memakai 飲みます.'],
      ['あまり ねなかったから、とても ねむく（　　）。', ['しました', 'なりました', 'ありました', 'いました'], 1, 'あまり寝なかったから、とても眠くなりました。', 'Karena tidak banyak tidur, menjadi sangat mengantuk.', 'Perubahan perasaan memakai ～く + なりました.'],
      ['はしり（　　）て、あしが いたいです。', ['たい', 'すぎ', 'ながら', 'てい'], 1, '走りすぎて、足が痛いです。', 'Karena terlalu banyak berlari, kaki sakit.', 'Akar ます (走り) + すぎる berarti "terlalu banyak".'],
      ['からだを じょうぶ（　　）したいです。', ['く', 'に', 'な', 'の'], 1, '体を丈夫にしたいです。', 'Ingin membuat tubuh menjadi kuat.', 'Kata Sifat な (丈夫) + にする berarti membuat menjadi kuat.'],
      ['ちちは せが たかい（　　）、あしが ながいです。', ['が', 'し', 'の', 'に'], 1, '父は背が高いし、足が長いです。', 'Ayah sudah tinggi badannya, kakinya panjang lagi.', 'Pola ～し menyebut beberapa ciri sekaligus.'],
      ['みぎの て（　　）ペンを もちます。', ['に', 'で', 'を', 'へ'], 1, '右の手でペンを持ちます。', 'Memegang pulpen dengan tangan kanan.', 'Alat/bagian tubuh yang dipakai (右手) ditandai partikel で.'],
      ['きのうは おなかが いたく（　　）。（Tidak sakit）', ['ないです', 'ありませんでした', 'でした', 'じゃありません'], 1, '昨日はお腹が痛くありませんでした。', 'Kemarin perut saya tidak sakit.', 'Lampau negatif Kata Sifat い: 痛くありませんでした.'],
      ['かおを あらい（　　）。（Ayo cuci muka）', ['ます', 'ません', 'ましょう', 'ました'], 2, '顔を洗いましょう。', 'Ayo cuci muka.', 'Ajakan langsung memakai ～ましょう.'],
      ['めを こすら（　　）ください。', ['なくて', 'ないで', 'ません', 'なく'], 1, '目をこすらないでください。', 'Tolong jangan menggosok mata.', 'Larangan sopan memakai bentuk ない + でください.'],
      ['あには わたし（　　）あしが はやいです。', ['から', 'まで', 'より', 'ので'], 2, '兄は私より足が速いです。', 'Kakak laki-laki lebih cepat berlari daripada saya.', 'Perbandingan memakai より.'],
      ['シャワーを あびて（　　）、ばんごはんを たべます。', ['まで', 'から', 'ながら', 'より'], 1, 'シャワーを浴びてから、晩ご飯を食べます。', 'Makan malam setelah mandi shower.', '～てから berarti "setelah".'],
      ['おなかが すいた（　　）、なにか たべましょう。', ['が', 'ので', 'けれど', 'より'], 1, 'お腹がすいたので、何か食べましょう。', 'Karena perut lapar, ayo makan sesuatu.', 'ので menyatakan alasan ("karena lapar").'],
      ['あかちゃんは めが まるく（　　）、かわいいです。', ['で', 'て', 'に', 'の'], 1, '赤ちゃんは目が丸くて、かわいいです。', 'Bayi bermata bulat dan lucu.', 'Kata Sifat い disambung dengan ～くて (丸くて).']
    ],
    arrange: [
      ['Perut saya sakit.', ['私は', 'お腹', 'が', '痛いです。'], 'Rasa sakit pada tubuh menggunakan partikel が: お腹が痛いです.'],
      ['Tolong buka mulut.', ['口', 'を', '開けて', 'ください。'], '口を + 開けてください.'],
      ['Karena mata lelah, saya beristirahat.', ['目が', '疲れたので、', '休み', 'ます。'], '目が疲れたので (karena mata lelah) + 休みます.'],
      ['Orang itu suaranya indah.', ['あの人は', '声', 'が', 'きれいです。'], 'Pola ciri: あの人は声がきれいです.'],
      ['Karena sakit gigi, sebaiknya pergi ke rumah sakit.', ['歯が痛いので、', '病院へ', '行った', 'ほうがいいです。'], 'Alasan 歯が痛いので + saran 行ったほうがいいです.'],
      ['Saya memegang pulpen dengan tangan kanan.', ['右の手で', 'ペン', 'を', '持ちます。'], 'Bagian tubuh yang dipakai (右の手で) + ペンを持ちます.'],
      ['Kakak laki-laki saya badannya tinggi.', ['兄は', '背', 'が', '高いです。'], 'Ungkapan tinggi badan: 背が高いです.'],
      ['Sayuran baik untuk tubuh.', ['野菜は', '体', 'に', 'いいです。'], 'Baik untuk tubuh memakai 体にいいです.'],
      ['Saya makan setelah mandi shower.', ['シャワーを', '浴びてから', 'ご飯を', '食べます。'], 'シャワーを浴びてから + ご飯を食べます.'],
      ['Leher saya sedikit sakit.', ['首が', '少し', '痛い', 'です。'], '首が + 少し + 痛いです.'],
      ['Tangan bayi sangat kecil.', ['赤ちゃんの', '手は', 'とても', '小さいです。'], '赤ちゃんの手は + とても小さいです.'],
      ['Karena perut lapar, ayo makan.', ['お腹が', 'すいたので、', '食べ', 'ましょう。'], 'お腹がすいたので + 食べましょう.'],
      ['Wajah ibu selalu ceria.', ['母の', '顔は', 'いつも', '明るいです。'], '母の顔は + いつも明るいです.'],
      ['Telinga kanan saya sakit.', ['右の', '耳', 'が', '痛いです。'], '右の耳が + 痛いです.'],
      ['Saya menjadi sangat mengantuk.', ['とても', '眠く', 'なり', 'ました。'], '眠い → 眠くなりました.'],
      ['Kakak saya larinya lebih cepat daripada saya.', ['兄は', '私より', '足が', '速いです。'], '兄は私より + 足が速いです.'],
      ['Tolong tutup mata dan istirahat.', ['目を', '閉じて', '休んで', 'ください。'], '目を閉じて (tutup mata lalu) + 休んでください.'],
      ['Saya menggosok gigi setiap pagi.', ['毎朝', '歯', 'を', '磨きます。'], '毎朝 + 歯を磨きます.'],
      ['Karena terlalu banyak makan manis, jadi gemuk.', ['甘い物を', '食べすぎて、', '太り', 'ました。'], '食べすぎて + 太りました.'],
      ['Saat sakit kepala, saya minum obat.', ['頭が', '痛い時、', '薬を', '飲みます。'], '頭が痛い時 + 薬を飲みます.'],
      ['Teman saya pintar (kepalanya bagus).', ['私の', '友達は', '頭が', 'いいです。'], 'Ungkapan pintar dalam bahasa Jepang: 頭がいいです.']
    ],
    dialog: [
      {
        title: 'Sakit Kepala Sejak Pagi',
        lines: [
          { speaker: 'A', jp: 'あれ、顔色が 悪いですね。どうしたん ___1___ か。', id: 'Lho, wajahmu pucat ya. Ada apa?' },
          { speaker: 'B', jp: '実は、今朝から ___2___ が 少し 痛いんです。', id: 'Sebenarnya, sejak pagi tadi kepala saya agak sakit.' },
          { speaker: 'A', jp: '熱は ありますか。昨日 遅くまで 働きましたか。', id: 'Apakah ada demam? Kemarin bekerja sampai larut?' },
          { speaker: 'B', jp: '熱は ありませんが、あまり よく 眠れませんでした。', id: 'Demam tidak ada, tapi saya tidak bisa tidur nyenyak.' },
          { speaker: 'A', jp: 'それは いけませんね。薬を 飲んで、今日は 早く ___3___ ほうが いいですよ。', id: 'Itu tidak baik ya. Sebaiknya minum obat dan hari ini cepat tidur lho.' }
        ],
        answers: ['です', '頭', '寝た'],
        distractors: ['声', '寝る'],
        exp: '(1) どうしたんですか = ada apa/kenapa? (2) 頭 (あたま) = kepala. (3) Saran positif memakai bentuk ～た + ほうがいいです (寝た).'
      },
      {
        title: 'Sakit Gigi',
        lines: [
          { speaker: 'A', jp: '昨日から 右の 奥の ___1___ が すごく 痛いんです。', id: 'Sejak kemarin gigi geraham kanan saya sakit sekali.' },
          { speaker: 'B', jp: 'えっ、大変ですね！ 甘い お菓子を ___2___ たんですか。', id: 'Eh, gawat ya! Apakah kamu terlalu banyak makan camilan manis?' },
          { speaker: 'A', jp: 'はい、最近 毎日 チョコレートを 食べて いました。', id: 'Ya, akhir-akhir ini setiap hari saya makan cokelat.' },
          { speaker: 'B', jp: '冷たい 水を 飲んでも 痛いですか。', id: 'Minum air dingin pun sakit?' },
          { speaker: 'A', jp: 'はい。ですから、今日 仕事が 終わったら、歯医者へ 行か ___3___ なりません。', id: 'Ya. Karena itu, hari ini setelah pekerjaan selesai, saya harus pergi ke dokter gigi.' }
        ],
        answers: ['歯', '食べすぎ', 'なければ'],
        distractors: ['耳', 'なくても'],
        exp: '(1) 歯 (は) = gigi (sesuai 歯医者 = dokter gigi). (2) 食べすぎた = terlalu banyak makan. (3) Keharusan memakai ～なければなりません.'
      },
      {
        title: 'Cuci Tangan Sebelum Makan',
        lines: [
          { speaker: 'A', jp: 'もうすぐ 晩ご飯が できますよ。テーブルの 上を 片づけて ください。', id: 'Sebentar lagi makan malam siap lho. Tolong bereskan atas meja.' },
          { speaker: 'B', jp: 'はい、分かりました。あ、お腹が すきましたね！', id: 'Ya, baik. Ah, perut sudah lapar ya!' },
          { speaker: 'A', jp: 'ちょっと 待って。ご飯の まえに、___1___ を 洗いましたか。', id: 'Tunggu sebentar. Sebelum makan, apakah sudah mencuci tangan?' },
          { speaker: 'B', jp: 'あ、まだです。今 洗面所で 石鹸 ___2___ 洗います。', id: 'Ah, belum. Sekarang saya cuci dengan sabun di wastafel.' },
          { speaker: 'A', jp: 'きれいに 洗って ___3___、みんなで 一緒に 食べましょう。', id: 'Setelah mencuci dengan bersih, ayo makan bersama-sama.' }
        ],
        answers: ['手', 'で', 'から'],
        distractors: ['足', 'まで'],
        exp: '(1) 手 (て) = tangan. (2) Alat/bahan pencuci (石鹸) memakai partikel で. (3) ～てから = setelah melakukan.'
      },
      {
        title: 'Kaki Pegal Setelah Lari',
        lines: [
          { speaker: 'A', jp: 'おはようございます。あれ、歩き方が 変ですね。どうしましたか。', id: 'Selamat pagi. Lho, cara jalanmu aneh ya. Kenapa?' },
          { speaker: 'B', jp: '昨日は 公園を 走りすぎて ___1___ が とても 痛いんです。', id: 'Kemarin terlalu banyak berlari di taman sehingga kaki saya sangat sakit.' },
          { speaker: 'A', jp: '何キロぐらい 走りましたか。', id: 'Berlari kira-kira berapa kilometer?' },
          { speaker: 'B', jp: '十キロ 走りました。久しぶりの 運動だったんです。', id: 'Saya berlari 10 kilometer. Itu olahraga setelah sekian lama.' },
          { speaker: 'A', jp: 'それは 頑張りすぎですね。無理を しない ___2___ ください。___3___ が 一番 大切ですよ。', id: 'Itu terlalu memaksakan diri ya. Tolong jangan memaksakan diri. Tubuh adalah yang paling penting lho.' }
        ],
        answers: ['足', 'で', '体'],
        distractors: ['目', 'て'],
        exp: '(1) 足 (あし) = kaki (sesuai 走りすぎて). (2) Larangan sopan memakai ～ないでください. (3) 体 (からだ) = tubuh.'
      },
      {
        title: 'Mata Lelah & Perut Lapar',
        lines: [
          { speaker: 'A', jp: 'ふう、朝から ずっと パソコンを 見たので、___1___ が 疲れました。', id: 'Huh, karena sejak pagi terus melihat komputer, mata saya lelah.' },
          { speaker: 'B', jp: 'もう 三時間も 続けて 仕事を して いますからね。少し ___2___ ましょう。', id: 'Soalnya sudah 3 jam berturut-turut bekerja ya. Ayo istirahat sebentar.' },
          { speaker: 'A', jp: 'そうですね。遠くの 景色を 見たり、顔を 洗ったり すると いいですね。', id: 'Benar juga. Bagus ya kalau melihat pemandangan jauh atau cuci muka.' },
          { speaker: 'B', jp: 'ええ、目薬も ありますよ。使いますか。', id: 'Ya, ada obat tetes mata juga lho. Mau pakai?' },
          { speaker: 'A', jp: 'ありがとう。___3___ も すきましたから、少し お菓子を 食べて お茶を 飲みます。', id: 'Terima kasih. Karena perut juga lapar, saya makan sedikit camilan dan minum teh.' }
        ],
        answers: ['目', '休み', 'お腹'],
        distractors: ['口', '働き'],
        exp: '(1) 目 (め) = mata. (2) 休みましょう = ayo beristirahat. (3) お腹がすく = perut lapar.'
      },
      {
        title: 'Tinggi Badan Kakak dan Adik',
        lines: [
          { speaker: 'A', jp: '弟さんは ずいぶん ___1___ が 高く なりましたね！', id: 'Adik laki-lakimu badannya jadi tinggi sekali ya!' },
          { speaker: 'B', jp: 'はい、去年より 十センチも 伸びたんですよ。今は 私より 高いです。', id: 'Ya, bertambah 10 cm dibanding tahun lalu lho. Sekarang lebih tinggi dari saya.' },
          { speaker: 'A', jp: 'すごいですね！ 毎日 よく 食べて 運動して ___2___ か。', id: 'Hebat ya! Apakah setiap hari banyak makan dan berolahraga?' },
          { speaker: 'B', jp: 'ええ、バスケットボールを して います。牛乳も 毎日 飲みますよ。', id: 'Ya, dia bermain basket. Setiap hari juga minum susu lho.' },
          { speaker: 'A', jp: '顔も お父さん ___3___ よく 似て いますね。', id: 'Wajahnya juga sangat mirip dengan ayah ya.' }
        ],
        answers: ['背', 'います', 'に'],
        distractors: ['髪', 'を'],
        exp: '(1) 背が高い = tinggi badan. (2) Kebiasaan/keadaan berlangsung memakai ～ています. (3) 似ています (mirip) memakai partikel に.'
      },
      {
        title: 'Suara Tidak Terdengar Jelas',
        lines: [
          { speaker: 'A', jp: 'すみません、周りが 少し うるさくて よく ___1___ ません。', id: 'Maaf, sekitar agak berisik sehingga saya tidak mendengar dengan jelas.' },
          { speaker: 'B', jp: 'あ、ごめんなさい。もう少し 大きい ___2___ で 話しますね。', id: 'Ah, maaf. Saya bicara dengan suara sedikit lebih besar ya.' },
          { speaker: 'A', jp: 'ありがとうございます。明日の 集合時間は 何時でしたか。', id: 'Terima kasih. Jam berkumpul besok jam berapa ya?' },
          { speaker: 'B', jp: '朝 八時半に 駅の 南口です。今度は ___3___ ましたか。', id: 'Jam 8.30 pagi di pintu selatan stasiun. Kali ini apakah mengerti?' },
          { speaker: 'A', jp: 'はい、はっきり 聞こえました！ 明日 よろしく お願いします。', id: 'Ya, terdengar jelas! Besok mohon kerja samanya.' }
        ],
        answers: ['聞こえ', '声', '分かり'],
        distractors: ['見え', '顔'],
        exp: '(1) 聞こえません = tidak terdengar. (2) 大きい声 = suara keras/besar. (3) 分かりましたか = apakah sudah mengerti?'
      },
      {
        title: 'Memotong Rambut Pendek',
        lines: [
          { speaker: 'A', jp: 'あ、リナさん！ ___1___ を 切りましたね。とても 似合いますよ！', id: 'Ah, Rina-san! Kamu memotong rambut ya. Sangat cocok lho!' },
          { speaker: 'B', jp: '本当ですか？ ありがとうございます。昨日 美容院へ 行ったんです。', id: 'Benarkah? Terima kasih. Kemarin saya pergi ke salon.' },
          { speaker: 'A', jp: '前は とても ___2___ でしたよね。短く すると 涼しそうですね。', id: 'Sebelumnya sangat panjang kan ya. Kalau dipendekkan kelihatannya sejuk ya.' },
          { speaker: 'B', jp: 'はい、洗うのも 乾かすのも とても ___3___ に なりました。', id: 'Ya, mencuci maupun mengeringkannya menjadi sangat mudah.' },
          { speaker: 'A', jp: '夏は 短い ほうが 快適ですね。', id: 'Musim panas memang lebih nyaman yang pendek ya.' }
        ],
        answers: ['髪', '長かった', '簡単'],
        distractors: ['歯', '重かった'],
        exp: '(1) 髪を切る = memotong rambut. (2) Lampau 長い → 長かったです. (3) 簡単になる = menjadi mudah.'
      },
      {
        title: 'Sakit Tenggorokan dan Pilek',
        lines: [
          { speaker: 'A', jp: '田中さん、鼻水が 出て いますよ。風邪ですか。', id: 'Tanaka-san, hidungmu meler lho. Masuk angin?' },
          { speaker: 'B', jp: 'ええ、昨日の 夜から ___1___ も 痛いんです。', id: 'Ya, sejak tadi malam tenggorokan saya juga sakit.' },
          { speaker: 'A', jp: '声も 少し 変ですね。暖かい お茶を ___2___ ほうが いいですよ。', id: 'Suaramu juga agak aneh ya. Sebaiknya minum teh hangat lho.' },
          { speaker: 'B', jp: 'はい、今 喉飴を なめて います。マスクも しました。', id: 'Ya, sekarang saya sedang makan permen pelega tenggorokan. Sudah pakai masker juga.' },
          { speaker: 'A', jp: '今日は 授業が 終わったら、まっすぐ 家へ ___3___ ください。お大事に。', id: 'Hari ini setelah pelajaran selesai, langsung pulang ke rumah ya. Semoga lekas sembuh.' }
        ],
        answers: ['喉', '飲んだ', '帰って'],
        distractors: ['足', '食べた'],
        exp: '(1) 喉 (のど) = tenggorokan. (2) Saran memakai bentuk ～た + ほうがいい (飲んだほうがいい). (3) 帰ってください = tolong pulang.'
      },
      {
        title: 'Sakit Perut Karena Makan Terlalu Banyak',
        lines: [
          { speaker: 'A', jp: 'うう、さっきから ___1___ が 少し 痛いです。', id: 'Aduh, dari tadi perut saya agak sakit.' },
          { speaker: 'B', jp: '大丈夫ですか？ 昼ご飯に 何か 変な ものを 食べましたか。', id: 'Apakah baik-baik saja? Apakah makan sesuatu yang aneh saat makan siang?' },
          { speaker: 'A', jp: 'いいえ、バイキングで ケーキと アイスクリームを ___2___ て しまいました。', id: 'Tidak, di prasmanan saya kebanyakan makan kue dan es krim.' },
          { speaker: 'B', jp: '冷たい ものを 食べすぎたんですね。温かい お湯を 飲みますか。', id: 'Kebanyakan makan makanan dingin ya. Mau minum air putih hangat?' },
          { speaker: 'A', jp: 'はい、お願いします。少し 椅子に ___3___ 休みます。', id: 'Ya, tolong. Saya duduk di kursi dan istirahat sebentar.' }
        ],
        answers: ['お腹', '食べすぎ', '座って'],
        distractors: ['背中', '立って'],
        exp: '(1) お腹 (おなか) = perut. (2) 食べすぎてしまいました = telanjur makan terlalu banyak. (3) 座って休みます = duduk lalu istirahat.'
      },
      {
        title: 'Menggosok Gigi Setelah Makan',
        lines: [
          { speaker: 'A', jp: 'あ、もう 十時半ですね。そろそろ 寝る 準備を します。', id: 'Ah, sudah jam 10.30 ya. Sebentar lagi bersiap tidur.' },
          { speaker: 'B', jp: '寝る まえに、ちゃんと ___1___ を 磨きましたか。', id: 'Sebelum tidur, apakah sudah menggosok gigi dengan benar?' },
          { speaker: 'A', jp: 'はい、晩ご飯を 食べた ___2___、すぐに 磨きましたよ。', id: 'Ya, setelah makan malam, saya langsung menggosoknya lho.' },
          { speaker: 'B', jp: 'えらいですね。私は 顔を ___3___ から 寝ます。', id: 'Hebat ya. Saya mencuci muka dulu baru tidur.' },
          { speaker: 'A', jp: 'じゃあ、おやすみなさい。また 明日！', id: 'Kalau begitu, selamat tidur. Sampai besok!' }
        ],
        answers: ['歯', 'あとで', '洗って'],
        distractors: ['耳', 'まえに'],
        exp: '(1) 歯を磨く = menggosok gigi. (2) 食べたあとで = setelah makan. (3) 顔を洗ってから = setelah mencuci muka.'
      },
      {
        title: 'Tangan Kanan dan Tangan Kiri',
        lines: [
          { speaker: 'A', jp: 'あれ、山田さんは ___1___ の 手で 箸を 持ちますね。', id: 'Lho, Yamada-san memegang sumpit dengan tangan kiri ya.' },
          { speaker: 'B', jp: 'はい、私は 左利きなんです。字を 書く 時も 左___2___ です。', id: 'Ya, saya kidal. Saat menulis huruf juga tangan kiri.' },
          { speaker: 'A', jp: 'すごいですね！ はさみを 使う 時は 大変じゃ ありませんか。', id: 'Hebat ya! Saat memakai gunting apakah tidak susah?' },
          { speaker: 'B', jp: 'はさみだけは ___3___ の 手で 使いますよ。慣れました。', id: 'Hanya gunting saja yang saya pakai dengan tangan kanan lho. Sudah terbiasa.' },
          { speaker: 'A', jp: '両方の 手が 上手に 使えて 便利ですね！', id: 'Bisa memakai kedua tangan dengan baik, praktis sekali ya!' }
        ],
        answers: ['左', '手', '右'],
        distractors: ['足', '上'],
        exp: '(1) 左の手 = tangan kiri (sesuai 左利き). (2) 左手 (ひだりて) = tangan kiri. (3) 右の手 = tangan kanan (lawan dari 左).'
      },
      {
        title: 'Olahraga Agar Tubuh Sehat',
        lines: [
          { speaker: 'A', jp: '最近 少し ___1___ ので、ダイエットを 始めました。', id: 'Karena akhir-akhir ini agak gemuk, saya mulai diet.' },
          { speaker: 'B', jp: 'そうですか。どんな ことを して いますか。', id: 'Begitu ya. Melakukan hal seperti apa?' },
          { speaker: 'A', jp: '毎朝 三十分 歩いたり、野菜を 多く ___2___ して います。', id: 'Setiap pagi berjalan 30 menit, banyak makan sayuran, dll.' },
          { speaker: 'B', jp: 'とても いいですね。無理な ダイエットは ___3___ に よくないですからね。', id: 'Sangat bagus ya. Soalnya diet yang memaksakan tidak baik untuk tubuh ya.' },
          { speaker: 'A', jp: 'はい、元気に 痩せたいと 思います。', id: 'Ya, saya ingin kurus dengan sehat.' }
        ],
        answers: ['太った', '食べたり', '体'],
        distractors: ['痩せた', '食べて'],
        exp: '(1) 太ったので = karena bertambah gemuk (alasan mulai diet). (2) Pasangan 歩いたり adalah 食べたりしています. (3) 体によくない = tidak baik untuk tubuh.'
      },
      {
        title: 'Punggung dan Bahu Pegal',
        lines: [
          { speaker: 'A', jp: '昨日 重い 荷物を たくさん 運んだので、___1___ が 痛いです。', id: 'Kemarin saya mengangkat banyak barang berat sehingga punggung saya sakit.' },
          { speaker: 'B', jp: 'それは 大変でしたね。肩も 凝って ___2___ か。', id: 'Itu berat sekali ya. Apakah bahu juga pegal?' },
          { speaker: 'A', jp: 'はい、肩も 腰も とても 重いです。', id: 'Ya, bahu maupun pinggang sangat terasa berat.' },
          { speaker: 'B', jp: '今晩は 熱い ___3___ に ゆっくり 入ると いいですよ。', id: 'Malam ini bagus lho kalau berendam santai di bak mandi air panas.' },
          { speaker: 'A', jp: 'そうですね。帰ったら すぐ お風呂に 入ります。', id: 'Benar juga. Begitu pulang saya langsung mandi berendam.' }
        ],
        answers: ['背中', 'います', 'お風呂'],
        distractors: ['鼻', 'あります'],
        exp: '(1) 背中 (せなか) = punggung. (2) Keadaan pegal memakai 凝っています. (3) お風呂に入る = mandi berendam.'
      },
      {
        title: 'Cuci Muka Biar Tidak Mengantuk',
        lines: [
          { speaker: 'A', jp: 'うわあ、昼ご飯の あとで とても ___1___ なりました。', id: 'Wah, setelah makan siang saya jadi sangat mengantuk.' },
          { speaker: 'B', jp: 'もうすぐ 午後の 授業が 始まりますよ。冷たい 水で ___2___ を 洗って きたら どうですか。', id: 'Sebentar lagi pelajaran siang mulai lho. Bagaimana kalau cuci muka dengan air dingin?' },
          { speaker: 'A', jp: 'いいですね！ そう します。それから コーヒーも 買います。', id: 'Bagus sekali! Saya lakukan itu. Lalu saya beli kopi juga.' },
          { speaker: 'B', jp: 'あ、背伸びをして ___3___ を 動かすのも いいですよ。', id: 'Ah, meregangkan badan dan menggerakkan tubuh juga bagus lho.' },
          { speaker: 'A', jp: 'ありがとう！ これで 目が 覚めそうです。', id: 'Terima kasih! Dengan ini mata kelihatannya akan melek.' }
        ],
        answers: ['眠く', '顔', '体'],
        distractors: ['高く', '耳'],
        exp: '(1) 眠くなりました = menjadi mengantuk. (2) 顔を洗う = mencuci muka. (3) 体を動かす = menggerakkan tubuh.'
      }
    ]
  },
  {
    id: 'noun-nature',
    icon: '🌸',
    title: 'Alam, Cuaca & Hewan',
    furigana: [
      ['夜、<u>星</u>が きれいに 見えます。', ['つき', 'たいよう', 'ほし', 'くも'], 2, '夜、星がきれいに見えます。', 'Malam hari bintang terlihat indah.', 'Kanji 星 dibaca ほし (hoshi = bintang).'],
      ['<u>太陽</u>が 東から 昇ります。', ['たいよう', 'つき', 'ほし', 'くも'], 0, '太陽が東から昇ります。', 'Matahari terbit dari timur.', 'Kanji 太陽 dibaca たいよう (taiyou = matahari).'],
      ['今夜の <u>月</u>は 丸いですね。', ['ほし', 'つき', 'そら', 'くも'], 1, '今夜の月は丸いですね。', 'Bulan malam ini bulat ya.', 'Kanji 月 dibaca つき (tsuki = bulan di langit).'],
      ['空に 白い <u>雲</u>が あります。', ['ゆき', 'あめ', 'くも', 'かぜ'], 2, '空に白い雲があります。', 'Di langit ada awan putih.', 'Kanji 雲 dibaca くも (kumo = awan).'],
      ['高い <u>山</u>に 登りました。', ['かわ', 'うみ', 'やま', 'いけ'], 2, '高い山に登りました。', 'Saya mendaki gunung yang tinggi.', 'Kanji 山 dibaca やま (yama = gunung).'],
      ['<u>川</u>の 水は 冷たいです。', ['かわ', 'うみ', 'いけ', 'あめ'], 0, '川の水は冷たいです。', 'Air sungai dingin.', 'Kanji 川 dibaca かわ (kawa = sungai).'],
      ['公園に 大きな <u>木</u>が あります。', ['はな', 'き', 'やま', 'いけ'], 1, '公園に大きな木があります。', 'Di taman ada pohon besar.', 'Kanji 木 dibaca き (ki = pohon).'],
      ['母に 赤い <u>花</u>を あげました。', ['き', 'はな', 'ほし', 'つき'], 1, '母に赤い花をあげました。', 'Saya memberi ibu bunga merah.', 'Kanji 花 dibaca はな (hana = bunga).'],
      ['<u>犬</u>と 一緒に 散歩します。', ['ねこ', 'いぬ', 'とり', 'さかな'], 1, '犬と一緒に散歩します。', 'Jalan-jalan bersama anjing.', 'Kanji 犬 dibaca いぬ (inu = anjing).'],
      ['<u>猫</u>が 椅子の上で 寝ています。', ['いぬ', 'とり', 'ねこ', 'どうぶつ'], 2, '猫が椅子の上で寝ています。', 'Kucing sedang tidur di atas kursi.', 'Kanji 猫 dibaca ねこ (neko = kucing).'],
      ['明日は <u>晴れ</u>だと 思います。', ['くもり', 'はれ', 'あめ', 'ゆき'], 1, '明日は晴れだと思います。', 'Menurut saya besok cerah.', 'Kanji 晴れ dibaca はれ (hare = cerah).'],
      ['今日は 朝から <u>曇って</u> います。', ['はれて', 'くもって', 'ふって', 'ふいて'], 1, '今日は朝から曇っています。', 'Hari ini mendung sejak pagi.', 'Kanji 曇って dibaca くもって (曇る = mendung).'],
      ['強い 風が <u>吹いて</u> います。', ['ふって', 'ふいて', 'さいて', 'とんで'], 1, '強い風が吹いています。', 'Angin kencang sedang bertiup.', 'Kanji 吹いて dibaca ふいて (吹く = bertiup).'],
      ['桜の 花が <u>咲き</u>ました。', ['ふき', 'さき', 'ふり', 'とび'], 1, '桜の花が咲きました。', 'Bunga sakura sudah mekar.', 'Kanji 咲き dibaca さき (咲く = mekar).'],
      ['海で <u>泳ぐ</u>のが 好きです。', ['あるく', 'はしる', 'およぐ', 'のぼる'], 2, '海で泳ぐのが好きです。', 'Saya suka berenang di laut.', 'Kanji 泳ぐ dibaca およぐ (oyogu = berenang).'],
      ['鳥が <u>飛んで</u> います。', ['とんで', 'のぼって', 'およいで', 'はしって'], 0, '鳥が飛んでいます。', 'Burung sedang terbang.', 'Kanji 飛んで dibaca とんで (飛ぶ = terbang).'],
      ['富士山に <u>登った</u> ことが あります。', ['およいだ', 'とんだ', 'のぼった', 'あるいた'], 2, '富士山に登ったことがあります。', 'Pernah mendaki Gunung Fuji.', 'Kanji 登った dibaca のぼった (登る = mendaki).'],
      ['空が <u>青い</u>ですね。', ['あかい', 'しろい', 'あおい', 'くろい'], 2, '空が青いですね。', 'Langitnya biru ya.', 'Kanji 青い dibaca あおい (aoi = biru).'],
      ['<u>白い</u> 雪が 降っています。', ['しろい', 'くろい', 'あかい', 'きいろい'], 0, '白い雪が降っています。', 'Salju putih sedang turun.', 'Kanji 白い dibaca しろい (shiroi = putih).'],
      ['<u>黄色い</u> 花が 咲きました。', ['あかい', 'あおい', 'きいろい', 'ちゃいろい'], 2, '黄色い花が咲きました。', 'Bunga kuning bermekaran.', 'Kanji 黄色い dibaca きいろい (kiiroi = kuning).'],
      ['<u>涼しい</u> 風が 吹いています。', ['あたたかい', 'すずしい', 'あつい', 'さむい'], 1, '涼しい風が吹いています。', 'Angin sejuk sedang bertiup.', 'Kanji 涼しい dibaca すずしい (suzushii = sejuk).']
    ],
    grammar: [
      ['かわで およぐ（　　）が すきです。', ['は', 'に', 'の', 'で'], 2, '川で泳ぐのが好きです。', 'Suka berenang di sungai.', 'Nominalisasi kata kerja kamus sebelum が好きです memakai の (atau こと).'],
      ['きょうは ゆきが ふって（　　）。', ['あります', 'います', 'なります', 'します'], 1, '今日は雪が降っています。', 'Hari ini sedang turun salju.', 'Fenomena yang sedang berlangsung memakai ～ています.'],
      ['かぜが つよい（　　）、そとへ でません。', ['が', 'から', 'けれど', 'より'], 1, '風が強いから、外へ出ません。', 'Karena angin kencang, saya tidak keluar.', 'から menghubungkan alasan dengan akibat.'],
      ['いけの なかに さかなが（　　）。', ['あります', 'います', 'します', 'なります'], 1, '池の中に魚がいます。', 'Di dalam kolam ada ikan.', 'Ikan adalah makhluk hidup sehingga memakai います.'],
      ['やまは うみ（　　）すずしいです。', ['から', 'まで', 'より', 'ので'], 2, '山は海より涼しいです。', 'Gunung lebih sejuk daripada laut.', 'Perbandingan memakai より.'],
      ['どうぶつ（　　）なかで ねこが いちばん すきです。', ['に', 'で', 'の', 'を'], 2, '動物の中で猫が一番好きです。', 'Di antara hewan, paling suka kucing.', 'Superlatif: ～の中で一番.'],
      ['あめが ふりました（　　）、すずしく なりました。', ['から', 'が', 'けれど', 'より'], 0, '雨が降りましたから、涼しくなりました。', 'Karena turun hujan, menjadi sejuk.', 'から menyatakan hubungan sebab-akibat.'],
      ['いぬと いっしょに こうえん（　　）さんぽします。', ['に', 'を', 'へ', 'が'], 1, '犬と一緒に公園を散歩します。', 'Jalan-jalan melintasi taman bersama anjing.', 'Tempat yang dilalui saat 散歩する/歩く memakai partikel を.'],
      ['うみは とても きれいだ（　　）おもいます。', ['が', 'を', 'と', 'に'], 2, '海はとてもきれいだと思います。', 'Menurut saya laut sangat indah.', 'Pendapat memakai bentuk biasa + と思います.'],
      ['にわに あかい はなが（　　）。', ['います', 'あります', 'いきます', 'します'], 1, '庭に赤い花があります。', 'Di halaman ada bunga merah.', 'Tumbuhan/bunga (花) memakai あります.'],
      ['あしたは はれる（　　）おもいます。', ['が', 'を', 'と', 'に'], 2, '明日は晴れると思います。', 'Menurut saya besok cerah.', 'Kata kerja bentuk kamus (晴れる) + と思います.'],
      ['よるに なって、さむく（　　）。', ['しました', 'なりました', 'いました', 'ありました'], 1, '夜になって、寒くなりました。', 'Masuk malam hari, menjadi dingin.', 'Perubahan suhu memakai 寒くなりました.'],
      ['きのうは いい てんき（　　）。', ['です', 'でした', 'かった', 'ます'], 1, '昨日はいい天気でした。', 'Kemarin cuacanya bagus.', 'Lampau nominal (天気) memakai でした.'],
      ['この かわで およいで（　　）。（Tidak boleh）', ['もいいです', 'はいけません', 'ください', 'います'], 1, 'この川で泳いではいけません。', 'Tidak boleh berenang di sungai ini.', 'Larangan keras memakai ～てはいけません.'],
      ['きの うえに とりが 三ば（　　）。', ['あります', 'います', 'します', 'なります'], 1, '木の上に鳥が三羽います。', 'Di atas pohon ada tiga ekor burung.', 'Burung adalah makhluk hidup sehingga memakai います.'],
      ['うみへ いって、およいだり しゃしんを とっ（　　）しました。', ['て', 'たり', 'ながら', 'から'], 1, '海へ行って、泳いだり写真を撮ったりしました。', 'Pergi ke laut lalu berenang, berfoto, dll.', 'Pasangan ～たり adalah ～たりしました.'],
      ['あめが ふって いますから、かさを もって いった（　　）いいです。', ['ことが', 'ほうが', 'のが', 'ときが'], 1, '雨が降っていますから、傘を持って行ったほうがいいです。', 'Karena sedang hujan, sebaiknya bawa payung.', 'Saran memakai bentuk ～た + ほうがいいです.'],
      ['そらが とても あおい（　　）ね。', ['です', 'ます', 'な', 'の'], 0, '空がとても青いですね。', 'Langitnya sangat biru ya.', 'Kata Sifat い (青い) + ですね.'],
      ['ふゆは ゆきが ふる こと（　　）あります。', ['を', 'に', 'で', 'が'], 3, '冬は雪が降ることがあります。', 'Saat musim dingin kadang-kadang turun salju.', 'Pola "kadang-kadang" adalah bentuk kamus + ことがあります.'],
      ['この ねこは しろく（　　）、とても かわいいです。', ['で', 'て', 'に', 'の'], 1, 'この猫は白くて、とてもかわいいです。', 'Kucing ini putih dan sangat lucu.', 'Kata Sifat い disambung dengan ～くて (白くて).'],
      ['やまに のぼる のは たのしい（　　）、つかれます。', ['から', 'ので', 'ですが', 'し'], 2, '山に登るのは楽しいですが、疲れます。', 'Mendaki gunung menyenangkan, tetapi melelahkan.', 'Kontras dihubungkan dengan ですが.']
    ],
    arrange: [
      ['Di sungai ada ikan.', ['川', 'に', '魚が', 'います。'], 'Keberadaan ikan di sungai memakai 川に魚がいます.'],
      ['Hari ini sedang turun salju.', ['今日は', '雪', 'が', '降っています。'], '雪が降っています berarti sedang turun salju.'],
      ['Di langit ada awan putih.', ['空に', '白い', '雲が', 'あります。'], '空に + 白い雲があります.'],
      ['Gunung lebih sejuk daripada laut.', ['山は', '海', 'より', '涼しいです。'], 'Perbandingan: 山は海より涼しいです.'],
      ['Angin kencang sedang bertiup.', ['強い', '風', 'が', '吹いています。'], '強い風が + 吹いています.'],
      ['Bunga sakura sudah mekar.', ['桜の', '花が', '咲き', 'ました。'], '桜の花が + 咲きました.'],
      ['Di antara hewan, paling suka anjing.', ['動物の中で', '犬が', '一番', '好きです。'], 'Superlatif: 動物の中で犬が一番好きです.'],
      ['Tidak boleh berenang di sungai ini.', ['この川で', '泳いでは', 'いけ', 'ません。'], 'Larangan memakai 泳いではいけません.'],
      ['Menurut saya besok cerah.', ['明日は', '晴れる', 'と', '思います。'], '晴れる + と思います menyatakan dugaan/pendapat.'],
      ['Kucing sedang tidur di atas kursi.', ['猫が', '椅子の上で', '寝て', 'います。'], '猫が + 椅子の上で + 寝ています.'],
      ['Saya jalan-jalan bersama anjing di taman.', ['犬と', '公園を', '散歩', 'します。'], 'Partner 犬と + area 公園を + 散歩します.'],
      ['Malam hari bintang terlihat indah.', ['夜、', '星が', 'きれいに', '見えます。'], 'きれいに見えます berarti terlihat dengan indah.'],
      ['Air sungai sangat dingin.', ['川の', '水は', 'とても', '冷たいです。'], '川の水は + とても冷たいです.'],
      ['Karena angin kencang, saya tidak keluar.', ['風が', '強いから、', '外へ', '出ません。'], '風が強いから + 外へ出ません.'],
      ['Matahari terbit dari timur.', ['太陽が', '東から', '昇り', 'ます。'], '太陽が + 東から + 昇ります.'],
      ['Di kolam taman ada ikan.', ['公園の', '池に', '魚が', 'います。'], '公園の池に + 魚がいます.'],
      ['Hari ini mendung sejak pagi.', ['今日は', '朝から', '曇って', 'います。'], '朝から (sejak pagi) + 曇っています.'],
      ['Saya memberi ibu bunga merah.', ['母に', '赤い', '花を', 'あげました。'], 'Penerima 母に + 赤い花を + あげました.'],
      ['Kucing ini putih dan lucu.', ['この猫は', '白くて、', 'かわいい', 'です。'], '白くて menyambungkan dua kata sifat い.'],
      ['Bulan malam ini bulat sekali ya.', ['今夜の', '月は', '丸いです', 'ね。'], '今夜の月は + 丸いですね.'],
      ['Burung sedang terbang di langit biru.', ['鳥が', '青い空を', '飛んで', 'います。'], 'Area terbang 青い空を + 飛んでいます.']
    ],
    dialog: [
      {
        title: 'Ramalan Cuaca Besok',
        lines: [
          { speaker: 'A', jp: '明日は 友達と 公園へ 行く 予定ですが、___1___ は どうですか。', id: 'Besok saya berencana pergi ke taman bersama teman, bagaimana cuacanya?' },
          { speaker: 'B', jp: 'さっき ニュースを 見ましたよ。午前中は 曇りだそうです。', id: 'Tadi saya melihat berita lho. Katanya pagi hari berawan.' },
          { speaker: 'A', jp: '午後は 晴れますか。', id: 'Apakah siang/sore akan cerah?' },
          { speaker: 'B', jp: 'いいえ、午後から ___2___ が 降ると 思います。', id: 'Tidak, menurut saya mulai siang/sore akan turun hujan.' },
          { speaker: 'A', jp: 'そうですか。じゃあ、忘れずに ___3___ を 持って 行きます。', id: 'Begitu ya. Kalau begitu saya tidak lupa membawa payung.' }
        ],
        answers: ['天気', '雨', '傘'],
        distractors: ['花', '靴'],
        exp: '(1) 天気 (てんき) = cuaca. (2) 雨が降る = turun hujan. (3) 傘 (かさ) = payung.'
      },
      {
        title: 'Hewan Peliharaan Kesukaan',
        lines: [
          { speaker: 'A', jp: '田中さんは 動物が 好きですか。犬と 猫と どちらが ___1___ ですか。', id: 'Apakah Tanaka-san suka hewan? Antara anjing dan kucing, mana yang lebih suka?' },
          { speaker: 'B', jp: '私は 猫の ほうが 好きです。とても 静か ___2___ から。', id: 'Saya lebih suka kucing. Karena sangat tenang.' },
          { speaker: 'A', jp: '家で 猫を 飼って いますか。', id: 'Apakah memelihara kucing di rumah?' },
          { speaker: 'B', jp: 'はい、白い 猫が 一匹 います。よく ソファの 上で 寝て いますよ。', id: 'Ya, ada satu ekor kucing putih. Sering tidur di atas sofa lho.' },
          { speaker: 'A', jp: 'かわいいですね！ 私は 公園で 毎日 ___3___ と 散歩しますよ。', id: 'Lucu ya! Saya setiap hari jalan-jalan bersama anjing di taman lho.' }
        ],
        answers: ['好き', 'です', '犬'],
        distractors: ['嫌い', '木'],
        exp: '(1) どちらが好きですか = mana yang lebih suka? (2) Kata Sifat な (静か) + ですから. (3) 犬 (いぬ) = anjing (diajak 散歩 di taman).'
      },
      {
        title: 'Pengalaman Mendaki Gunung Fuji',
        lines: [
          { speaker: 'A', jp: '山田さんは 富士山に ___1___ ことが ありますか。', id: 'Apakah Yamada-san pernah mendaki Gunung Fuji?' },
          { speaker: 'B', jp: 'はい、去年の 夏に 友達と 一緒に 行きました。', id: 'Ya, musim panas tahun lalu saya pergi bersama teman.' },
          { speaker: 'A', jp: 'すごいですね！ 頂上まで どのぐらい かかりましたか。', id: 'Hebat ya! Sampai puncak butuh berapa lama?' },
          { speaker: 'B', jp: '六時間ぐらい かかりました。大変でしたが、青い ___2___ が とても きれいでした。', id: 'Butuh sekitar 6 jam. Berat sih, tapi langit birunya sangat indah.' },
          { speaker: 'A', jp: '夜には ___3___ も たくさん 見えましたか。私も いつか 登って みたいです。', id: 'Saat malam apakah bintang juga terlihat banyak? Saya juga suatu hari ingin mencoba mendaki.' }
        ],
        answers: ['登った', '空', '星'],
        distractors: ['泳いだ', '池'],
        exp: '(1) 登ったことがあります = pernah mendaki. (2) 空 (そら) = langit. (3) 星 (ほし) = bintang (terlihat saat malam).'
      },
      {
        title: 'Taman di Musim Semi',
        lines: [
          { speaker: 'A', jp: 'わあ、公園に きれいな ___1___ が たくさん 咲いて いますね。', id: 'Wah, di taman banyak bunga yang indah sedang mekar ya.' },
          { speaker: 'B', jp: 'ええ、桜も チューリップも 今が 一番 きれいですよ。', id: 'Ya, sakura maupun tulip sekarang paling indah lho.' },
          { speaker: 'A', jp: '暖かい ___2___ が 吹いて、本当に 気持ちいいですね。', id: 'Angin hangat bertiup, rasanya benar-benar nyaman ya.' },
          { speaker: 'B', jp: 'あ、見て ください！ あの 大きい 木の 上で ___3___ が 歌って いますよ。', id: 'Ah, coba lihat! Di atas pohon besar itu burung sedang bernyanyi lho.' },
          { speaker: 'A', jp: '本当ですね。春は 散歩するのに 最高の 季節ですね。', id: 'Benar juga. Musim semi adalah musim terbaik untuk jalan-jalan ya.' }
        ],
        answers: ['花', '風', '鳥'],
        distractors: ['雪', '魚'],
        exp: '(1) 花が咲く = bunga mekar. (2) 風が吹く = angin bertiup. (3) 鳥 (とり) = burung (di atas pohon).'
      },
      {
        title: 'Berenang di Laut & Sungai',
        lines: [
          { speaker: 'A', jp: '夏休みに 海へ 行きませんか。海で ___1___ のが 好きですか。', id: 'Libur musim panas mau pergi ke laut? Apakah suka berenang di laut?' },
          { speaker: 'B', jp: 'はい、大好きです！ 去年も 沖縄の 海で 泳ぎました。', id: 'Ya, sangat suka! Tahun lalu juga saya berenang di laut Okinawa.' },
          { speaker: 'A', jp: '山の 近くの 川でも 泳げますか。', id: 'Apakah di sungai dekat gunung juga bisa berenang?' },
          { speaker: 'B', jp: 'いいえ、この ___2___ は 流れが 速くて 危ないから、泳いでは いけません。', id: 'Tidak, sungai ini arusnya deras dan berbahaya, jadi tidak boleh berenang.' },
          { speaker: 'A', jp: '分かりました。じゃあ、今日は 海の 近くで きれいな 写真を ___3___。', id: 'Mengerti. Kalau begitu, hari ini ayo mengambil foto indah di dekat laut.' }
        ],
        answers: ['泳ぐ', '川', '撮りましょう'],
        distractors: ['歩く', '山'],
        exp: '(1) 海で泳ぐのが好き = suka berenang di laut. (2) 川 (かわ) = sungai. (3) 写真を撮りましょう = ayo mengambil foto.'
      },
      {
        title: 'Turun Salju di Musim Dingin',
        lines: [
          { speaker: 'A', jp: 'わあ、窓の 外を 見て ください！ ___1___ が 降って いますよ！', id: 'Wah, coba lihat ke luar jendela! Sedang turun salju lho!' },
          { speaker: 'B', jp: '本当だ！ 町が 真っ___2___ に なりましたね。', id: 'Benar juga! Kotanya menjadi putih bersih ya.' },
          { speaker: 'A', jp: 'リナさんは 雪を 見るのは 初めてですか。', id: 'Apakah ini pertama kalinya Rina melihat salju?' },
          { speaker: 'B', jp: 'はい、インドネシアには 雪が ありませんから、とても 感動しました！', id: 'Ya, karena di Indonesia tidak ada salju, saya sangat terharu!' },
          { speaker: 'A', jp: '道が 滑りますから、外へ 出る 時は ___3___ 歩いて ください。', id: 'Karena jalannya licin, saat keluar rumah tolong berjalan dengan hati-hati ya.' }
        ],
        answers: ['雪', '白', '気をつけて'],
        distractors: ['雨', '黒'],
        exp: '(1) 雪が降っています = sedang turun salju. (2) 真っ白 (まっしろ) = putih bersih. (3) 気をつけて歩いてください = tolong berjalan dengan hati-hati.'
      },
      {
        title: 'Angin Kencang dan Topan',
        lines: [
          { speaker: 'A', jp: 'さっきから ___1___ が すごく 強く なりましたね。', id: 'Dari tadi angin menjadi sangat kencang ya.' },
          { speaker: 'B', jp: 'ええ、今夜 台風が 来るそうですよ。___2___ も 強く 降って きました。', id: 'Ya, katanya malam ini topan akan datang lho. Hujan juga mulai turun deras.' },
          { speaker: 'A', jp: '明日の 電車は 止まるでしょうか。', id: 'Apakah kereta besok akan berhenti ya?' },
          { speaker: 'B', jp: '分かりませんが、朝の ニュースを 見た ほうが いいですね。', id: 'Tidak tahu, tapi sebaiknya menonton berita pagi ya.' },
          { speaker: 'A', jp: 'そうですね。今夜は 危ないですから、外へ ___3___ ほうが いいです。', id: 'Benar juga. Karena malam ini berbahaya, sebaiknya tidak keluar rumah.' }
        ],
        answers: ['風', '雨', '出ない'],
        distractors: ['太陽', '出る'],
        exp: '(1) 風が強くなりました = angin menjadi kencang. (2) 雨が降る = turun hujan. (3) Saran negatif memakai bentuk ～ない + ほうがいい (出ないほうがいい).'
      },
      {
        title: 'Matahari Terbit dan Terbenam',
        lines: [
          { speaker: 'A', jp: '海辺の ホテルに 泊まった 時は、朝 早く 起きましたか。', id: 'Waktu menginap di hotel tepi laut, apakah bangun pagi-pagi?' },
          { speaker: 'B', jp: 'はい、五時に 起きて、海から 昇る ___1___ を 見ました。', id: 'Ya, bangun jam 5, lalu melihat matahari yang terbit dari laut.' },
          { speaker: 'A', jp: 'わあ、素敵ですね！ 夕方も きれいでしたか。', id: 'Wah, indah sekali! Apakah sore harinya juga indah?' },
          { speaker: 'B', jp: 'ええ、夕方に ___2___ が 赤く なって、本当に きれいでしたよ。', id: 'Ya, saat sore langit menjadi merah, benar-benar indah lho.' },
          { speaker: 'A', jp: '写真も 撮りましたか。今度 私にも ___3___ ください。', id: 'Apakah mengambil foto juga? Lain kali tolong perlihatkan kepada saya juga.' }
        ],
        answers: ['太陽', '空', '見せて'],
        distractors: ['月', '聞いて'],
        exp: '(1) 太陽 (たいよう) = matahari (昇る = terbit). (2) 空が赤くなる = langit menjadi merah. (3) 見せてください = tolong perlihatkan.'
      },
      {
        title: 'Melihat Bulan Purnama di Malam Hari',
        lines: [
          { speaker: 'A', jp: '今夜は 雲が なくて、とても いい 天気ですね。', id: 'Malam ini tidak ada awan, cuaca sangat bagus ya.' },
          { speaker: 'B', jp: 'あ、本当ですね！ 見て ください、___1___ が 丸くて 明るいですよ。', id: 'Ah, benar juga! Coba lihat, bulannya bulat dan terang lho.' },
          { speaker: 'A', jp: 'わあ、今日は 満月ですね。庭へ 出て 見ましょうか。', id: 'Wah, hari ini bulan purnama ya. Ayo keluar ke halaman untuk melihatnya?' },
          { speaker: 'B', jp: 'いいですね。日本の 秋は 月を 見ながら お菓子を ___2___ 習慣が ありますよ。', id: 'Bagus sekali. Di musim gugur Jepang ada kebiasaan makan kue sambil melihat bulan lho.' },
          { speaker: 'A', jp: 'お月見ですね！ じゃあ、熱い ___3___ も 持って 行きましょう。', id: 'Otsukimi ya! Kalau begitu ayo bawa teh hijau panas juga.' }
        ],
        answers: ['月', '食べる', 'お茶'],
        distractors: ['山', '書く'],
        exp: '(1) 月 (つき) = bulan (bulat & terang di malam hari). (2) お菓子を食べる = makan camilan/kue. (3) 熱いお茶 = teh hijau panas.'
      },
      {
        title: 'Ikan dan Burung di Kolam Taman',
        lines: [
          { speaker: 'A', jp: 'この 公園には 大きい ___1___ が ありますね。', id: 'Di taman ini ada kolam yang besar ya.' },
          { speaker: 'B', jp: 'はい、中に 赤くて きれいな ___2___ が たくさん 泳いで いますよ。', id: 'Ya, di dalamnya banyak ikan merah yang cantik sedang berenang lho.' },
          { speaker: 'A', jp: '本当だ！ 鯉ですね。あ、水辺に 白い 鳥も 三羽 いますよ。', id: 'Benar juga! Ikan koi ya. Ah, di tepi air ada tiga ekor burung putih juga lho.' },
          { speaker: 'B', jp: 'この 池の 周りは 静かで、木も 多いですから 涼しいですね。', id: 'Di sekitar kolam ini tenang dan banyak pohon, jadi sejuk ya.' },
          { speaker: 'A', jp: 'ベンチに 座って、少し ここで ___3___ ましょう。', id: 'Ayo duduk di bangku dan istirahat sebentar di sini.' }
        ],
        answers: ['池', '魚', '休み'],
        distractors: ['海', '犬'],
        exp: '(1) 池 (いけ) = kolam (dikonfirmasi pembicara B: この池). (2) 魚 (さかな) = ikan (berenang di kolam). (3) 休みましょう = ayo beristirahat.'
      },
      {
        title: 'Menanam Bunga di Halaman Rumah',
        lines: [
          { speaker: 'A', jp: 'お母さん、庭で 何を して いますか。', id: 'Ibu, sedang melakukan apa di halaman?' },
          { speaker: 'B', jp: '昨日 買った 赤い ___1___ に 水を あげて いるんですよ。', id: 'Sedang menyiram air ke bunga merah yang dibeli kemarin.' },
          { speaker: 'A', jp: 'わあ、とても きれいですね。いつごろ たくさん ___2___ ますか。', id: 'Wah, sangat indah ya. Kira-kira kapan akan mekar banyak?' },
          { speaker: 'B', jp: '毎日 太陽の 光が 当たれば、来週には 咲くと 思いますよ。', id: 'Kalau setiap hari terkena sinar matahari, menurut saya minggu depan akan mekar lho.' },
          { speaker: 'A', jp: '楽しみですね！ 明日からは 私も 水やりを ___3___ ます。', id: 'Tidak sabar ya! Mulai besok saya juga akan membantu menyiram.' }
        ],
        answers: ['花', '咲き', '手伝い'],
        distractors: ['木', '泳ぎ'],
        exp: '(1) 花 (はな) = bunga. (2) 花が咲きます = bunga mekar. (3) 手伝います = membantu.'
      },
      {
        title: 'Jalan-jalan di Hutan',
        lines: [
          { speaker: 'A', jp: '週末に 友達と 山の ___1___ へ ハイキングに 行きました。', id: 'Akhir pekan saya pergi mendaki ke hutan di gunung bersama teman.' },
          { speaker: 'B', jp: 'いいですね！ 緑が たくさん あって、空気が ___2___ でしょう？', id: 'Bagus ya! Banyak tanaman hijau, pasti udaranya bersih/segar kan?' },
          { speaker: 'A', jp: 'はい、高い 木が いっぱい ありました。小さい 動物も 見ましたよ。', id: 'Ya, banyak sekali pohon tinggi. Kami juga melihat hewan kecil lho.' },
          { speaker: 'B', jp: 'どんな 動物を 見ましたか。', id: 'Melihat hewan seperti apa?' },
          { speaker: 'A', jp: 'かわいい リスが 木の 上を 走って いました。とても ___3___ でした。', id: 'Tupai lucu sedang berlari di atas pohon. Sangat menyenangkan.' }
        ],
        answers: ['森', 'きれいだった', '楽しかった'],
        distractors: ['駅', '寒かった'],
        exp: '(1) 森 (もり) = hutan. (2) Lampau Kata Sifat な: きれいだった (bersih/indah). (3) Lampau Kata Sifat い: 楽しかったです (menyenangkan).'
      },
      {
        title: 'Cuaca Cerah Setelah Hujan',
        lines: [
          { speaker: 'A', jp: 'あ、さっきまで 降っていた 雨が やみましたね！', id: 'Ah, hujan yang turun sampai tadi sudah berhenti ya!' },
          { speaker: 'B', jp: '本当ですね。雲が なくなって、___1___ て きましたよ。', id: 'Benar juga. Awan menghilang dan mulai cerah lho.' },
          { speaker: 'A', jp: '見て！ 東の ___2___ に 大きな 虹が 出て いますよ！', id: 'Lihat! Di langit timur muncul pelangi besar lho!' },
          { speaker: 'B', jp: 'わあ、色が はっきり 見えますね！ とても 珍しいです。', id: 'Wah, warnanya terlihat jelas ya! Sangat langka.' },
          { speaker: 'A', jp: 'すぐに 消えるかも しれませんから、早く 写真を ___3___。', id: 'Karena mungkin segera menghilang, ayo cepat ambil foto.' }
        ],
        answers: ['晴れ', '空', '撮りましょう'],
        distractors: ['曇り', '川'],
        exp: '(1) 晴れてきました = mulai menjadi cerah. (2) 東の空 = langit timur. (3) 写真を撮りましょう = ayo mengambil foto.'
      },
      {
        title: 'Pergi ke Kebun Binatang',
        lines: [
          { speaker: 'A', jp: '昨日の 日曜日は 家族で ___1___ へ 行きました。', id: 'Hari Minggu kemarin saya pergi ke kebun binatang bersama keluarga.' },
          { speaker: 'B', jp: '楽しそうですね！ どんな 動物が 一番 人気でしたか。', id: 'Kelihatannya seru ya! Hewan apa yang paling populer?' },
          { speaker: 'A', jp: 'パンダと 象です。弟は 大きい 象を 見て とても ___2___ いました。', id: 'Panda dan gajah. Adik laki-laki sangat senang melihat gajah besar.' },
          { speaker: 'B', jp: '子供たちに 大人気ですよね。混んで いましたか。', id: 'Sangat populer bagi anak-anak ya. Apakah ramai?' },
          { speaker: 'A', jp: 'ええ、天気が よかったので、人が たくさん ___3___。', id: 'Ya, karena cuacanya bagus, ada banyak sekali orang.' }
        ],
        answers: ['動物園', '喜んで', 'いました'],
        distractors: ['図書館', 'ありました'],
        exp: '(1) 動物園 (どうぶつえん) = kebun binatang. (2) 喜んでいました = sedang merasa senang/gembira. (3) Keberadaan orang (人) memakai いました.'
      },
      {
        title: 'Kucing Tetangga yang Lucu',
        lines: [
          { speaker: 'A', jp: 'あ、隣の 家の 庭に かわいい 茶色い ___1___ が いますよ。', id: 'Ah, di halaman rumah sebelah ada kucing cokelat yang lucu lho.' },
          { speaker: 'B', jp: 'ああ、あの 子は いつも あそこで 日向ぼっこを して いるんです。', id: 'Oh, dia selalu berjemur di sana.' },
          { speaker: 'A', jp: 'とても 人懐っこいですね。触っても ___2___ ですか。', id: 'Sangat ramah ya. Bolehkah disentuh?' },
          { speaker: 'B', jp: 'ええ、おとなしいですから 大丈夫ですよ。頭を なでると 喜びます。', id: 'Ya, karena jinak tidak apa-apa kok. Kalau kepalanya dielus dia senang.' },
          { speaker: 'A', jp: 'わあ、毛が ふわふわして 暖かいですね！ 私も 猫を ___3___ たいです。', id: 'Wah, bulunya lembut dan hangat ya! Saya juga ingin memelihara kucing.' }
        ],
        answers: ['猫', '大丈夫', '飼い'],
        distractors: ['鳥', '泳ぎ'],
        exp: '(1) 猫 (ねこ) = kucing (dikonfirmasi kalimat terakhir). (2) 触っても大丈夫ですか = apakah tidak apa-apa disentuh? (3) 飼いたいです = ingin memelihara hewan.'
      }
    ]
  },
  {
    id: 'noun-transport',
    icon: '🚆',
    title: 'Transportasi & Arah/Posisi',
    furigana: [
      ['<u>自動車</u>を 運転します。', ['じてんしゃ', 'でんしゃ', 'じどうしゃ', 'ちかてつ'], 2, '自動車を運転します。', 'Mengemudikan mobil.', 'Kanji 自動車 dibaca じどうしゃ (jidousha = mobil).'],
      ['父は 新しい <u>車</u>を 買いました。', ['くるま', 'ふね', 'でんしゃ', 'じてんしゃ'], 0, '父は新しい車を買いました。', 'Ayah membeli mobil baru.', 'Kanji 車 dibaca くるま (kuruma = mobil).'],
      ['机の <u>上</u>に 本が あります。', ['した', 'うえ', 'まえ', 'なか'], 1, '机の上に本があります。', 'Di atas meja ada buku.', 'Kanji 上 dibaca うえ (ue = atas).'],
      ['椅子の <u>下</u>に 猫が います。', ['うえ', 'した', 'よこ', 'そと'], 1, '椅子の下に猫がいます。', 'Di bawah kursi ada kucing.', 'Kanji 下 dibaca した (shita = bawah).'],
      ['駅の <u>前</u>で 友達を 待ちます。', ['うしろ', 'まえ', 'となり', 'ちかく'], 1, '駅の前で友達を待ちます。', 'Menunggu teman di depan stasiun.', 'Kanji 前 dibaca まえ (mae = depan).'],
      ['交差点を <u>右</u>に 曲がって ください。', ['ひだり', 'みぎ', 'きた', 'にし'], 1, '交差点を右に曲がってください。', 'Tolong belok kanan di persimpangan.', 'Kanji 右 dibaca みぎ (migi = kanan).'],
      ['銀行は <u>左</u>に あります。', ['みぎ', 'ひだり', 'まえ', 'うしろ'], 1, '銀行は左にあります。', 'Bank ada di sebelah kiri.', 'Kanji 左 dibaca ひだり (hidari = kiri).'],
      ['箱の <u>中</u>に 何が ありますか。', ['そと', 'なか', 'あいだ', 'よこ'], 1, '箱の中に何がありますか。', 'Di dalam kotak ada apa?', 'Kanji 中 dibaca なか (naka = dalam/tengah).'],
      ['<u>外</u>は 雨が 降っています。', ['なか', 'そと', 'うえ', 'した'], 1, '外は雨が降っています。', 'Di luar sedang turun hujan.', 'Kanji 外 dibaca そと (soto = luar).'],
      ['駅の <u>近く</u>に スーパーが あります。', ['となり', 'ちかく', 'よこ', 'あいだ'], 1, '駅の近くにスーパーがあります。', 'Di dekat stasiun ada supermarket.', 'Kanji 近く dibaca ちかく (chikaku = dekat).'],
      ['テレビの <u>横</u>に 時計が あります。', ['まえ', 'うしろ', 'よこ', 'なか'], 2, 'テレビの横に時計があります。', 'Di samping TV ada jam.', 'Kanji 横 dibaca よこ (yoko = samping).'],
      ['学校と 駅の <u>間</u>に 公園が あります。', ['あいだ', 'となり', 'ちかく', 'そと'], 0, '学校と駅の間に公園があります。', 'Di antara sekolah dan stasiun ada taman.', 'Kanji 間 dibaca あいだ (aida = antara).'],
      ['<u>南</u>の 海は 暖かいです。', ['きた', 'みなみ', 'ひがし', 'にし'], 1, '南の海は暖かいです。', 'Laut selatan hangat.', 'Kanji 南 dibaca みなみ (minami = selatan).'],
      ['太陽は <u>西</u>に 沈みます。', ['ひがし', 'にし', 'きた', 'みなみ'], 1, '太陽は西に沈みます。', 'Matahari terbenam di barat.', 'Kanji 西 dibaca にし (nishi = barat).'],
      ['この 道を <u>真っ直ぐ</u> 行きます。', ['まっすぐ', 'ちかく', 'となり', 'うしろ'], 0, 'この道を真っ直ぐ行きます。', 'Jalan lurus menyusuri jalan ini.', 'Kanji 真っ直ぐ dibaca まっすぐ (massugu = lurus).'],
      ['次の 駅で <u>降り</u>ます。', ['のり', 'おり', 'とまり', 'まち'], 1, '次の駅で降ります。', 'Turun di stasiun berikutnya.', 'Kanji 降り dibaca おり (降りる = turun kendaraan).'],
      ['毎朝 八時の 電車に <u>乗り</u>ます。', ['おり', 'のり', 'つき', 'まがり'], 1, '毎朝八時の電車に乗ります。', 'Setiap pagi naik kereta jam 8.', 'Kanji 乗り dibaca のり (乗る = naik kendaraan).'],
      ['バスが ここに <u>止まり</u>ます。', ['とまり', 'わたり', 'まがり', 'あるき'], 0, 'バスがここに止まります。', 'Bus berhenti di sini.', 'Kanji 止まり dibaca とまり (止まる = berhenti).'],
      ['空港に 午後三時に <u>着き</u>ました。', ['のり', 'おり', 'つき', 'まち'], 2, '空港に午後三時に着きました。', 'Tiba di bandara jam 3 sore.', 'Kanji 着き dibaca つき (着く = tiba/sampai).'],
      ['駅まで <u>歩いて</u> 行きます。', ['はしって', 'あるいて', 'とんで', 'わたって'], 1, '駅まで歩いて行きます。', 'Pergi ke stasiun dengan berjalan kaki.', 'Kanji 歩いて dibaca あるいて (歩く = berjalan kaki).'],
      ['<u>自転車</u>は 駅の 前に 置きました。', ['じどうしゃ', 'じてんしゃ', 'でんしゃ', 'ちかてつ'], 1, '自転車は駅の前に置きました。', 'Saya meletakkan sepeda di depan stasiun.', 'Kanji 自転車 dibaca じてんしゃ (jitensha = sepeda).']
    ],
    grammar: [
      ['じてんしゃ（　　）のる ことが できます。', ['を', 'で', 'に', 'が'], 2, '自転車に乗ることができます。', 'Bisa naik sepeda.', 'Kata kerja 乗る tetap menggunakan partikel に untuk kendaraannya.'],
      ['ひこうき（　　）ほっかいどうへ いきました。', ['に', 'で', 'を', 'へ'], 1, '飛行機で北海道へ行きました。', 'Pergi ke Hokkaido naik pesawat.', 'Alat transportasi (飛行機) memakai partikel で.'],
      ['でんしゃを おりて（　　）、バスに のります。', ['まで', 'から', 'ながら', 'より'], 1, '電車を降りてから、バスに乗ります。', 'Setelah turun kereta, naik bus.', 'Urutan aksi "setelah" memakai ～てから.'],
      ['バスと ちかてつと（　　）が はやいですか。', ['どれ', 'どこ', 'どちら', 'だれ'], 2, 'バスと地下鉄とどちらが速いですか。', 'Antara bus dan kereta bawah tanah, mana yang lebih cepat?', 'Membandingkan dua hal memakai どちら.'],
      ['タクシーは べんり（　　）、たかいです。', ['ですが', 'ですから', 'ので', 'し'], 0, 'タクシーは便利ですが、高いです。', 'Taksi praktis, tetapi mahal.', 'Kontras dihubungkan dengan ですが.'],
      ['みちを わたる とき、みぎと ひだりを み（　　）ください。', ['て', 'た', 'ない', 'ます'], 0, '道を渡る時、右と左を見てください。', 'Saat menyeberang jalan, tolong lihat kanan dan kiri.', 'Permintaan sopan memakai bentuk ～て + ください.'],
      ['えき（　　）あるいて ごふんです。', ['に', 'で', 'まで', 'を'], 2, '駅まで歩いて五分です。', 'Sampai stasiun 5 menit jalan kaki.', 'Titik akhir jarak memakai まで.'],
      ['ここに くるまを とめて（　　）。（Tidak boleh）', ['もいいです', 'はいけません', 'ください', 'います'], 1, 'ここに車を止めてはいけません。', 'Tidak boleh memarkir/menghentikan mobil di sini.', 'Larangan memakai ～てはいけません.'],
      ['いすの した（　　）かばんが あります。', ['で', 'を', 'に', 'へ'], 2, '椅子の下にかばんがあります。', 'Di bawah kursi ada tas.', 'Posisi keberadaan (下) ditandai partikel に.'],
      ['くうこうへ バスで いった（　　）いいです。', ['ことが', 'ほうが', 'のが', 'ときが'], 1, '空港へバスで行ったほうがいいです。', 'Sebaiknya pergi ke bandara naik bus.', 'Saran memakai bentuk ～た + ほうがいいです.'],
      ['ふねに のった（　　）が ありません。', ['もの', 'こと', 'とき', 'ほう'], 1, '船に乗ったことがありません。', 'Saya belum pernah naik kapal laut.', 'Pengalaman ("tidak pernah") memakai ～たことがありません.'],
      ['くるまを うんてんする こと（　　）できます。', ['を', 'に', 'で', 'が'], 3, '車を運転することができます。', 'Bisa mengemudikan mobil.', 'Kemampuan memakai ～ことができます.'],
      ['あめが ふっていますから、タクシーで いき（　　）。（Ayo pergi）', ['ます', 'ません', 'ましょう', 'ました'], 2, '雨が降っていますから、タクシーで行きましょう。', 'Karena sedang hujan, ayo pergi naik taksi.', 'Ajakan langsung memakai ～ましょう.'],
      ['ひだり（　　）まがると、ぎんこうが あります。', ['を', 'で', 'へ', 'が'], 2, '左へ曲がると、銀行があります。', 'Kalau belok kiri, ada bank.', 'Arah belok memakai に atau へ (di opsi ini へ).'],
      ['とうきょうから おおさかまで でんしゃで 三じかん（　　）かかります。', ['ごろ', 'ぐらい', 'から', 'より'], 1, '東京から大阪まで電車で三時間ぐらいかかります。', 'Dari Tokyo sampai Osaka naik kereta butuh sekitar 3 jam.', 'Perkiraan durasi memakai ぐらい.'],
      ['そと（　　）さむいですから、コートを きて ください。', ['は', 'を', 'で', 'へ'], 0, '外は寒いですから、コートを着てください。', 'Karena di luar dingin, tolong pakai mantel.', '外は menjadi topik kalimat.'],
      ['でんしゃの なかで でんわを かけ（　　）ください。', ['なくて', 'ないで', 'ません', 'なく'], 1, '電車の中で電話をかけないでください。', 'Tolong jangan menelepon di dalam kereta.', 'Larangan sopan memakai bentuk ない + でください.'],
      ['わたしの いえは えき（　　）ちかいです。', ['に', 'で', 'から', 'を'], 2, '私の家は駅から近いです。', 'Rumah saya dekat dari stasiun.', 'Jarak dari suatu titik memakai から (駅から近い).'],
      ['じてんしゃは くるま（　　）やすいです。', ['から', 'まで', 'より', 'ので'], 2, '自転車は車より安いです。', 'Sepeda lebih murah daripada mobil.', 'Perbandingan memakai より.'],
      ['つぎの こうさてん（　　）ひだりに まがります。', ['に', 'で', 'を', 'へ'], 2, '次の交差点を左に曲がります。', 'Belok kiri di persimpangan berikutnya.', 'Persimpangan yang dibeloki memakai partikel を.'],
      ['でんしゃは もう えきに つき（　　）。', ['ます', 'ました', 'ません', 'ています'], 1, '電車はもう駅に着きました。', 'Kereta sudah tiba di stasiun.', 'Pola もう ～ました berarti "sudah".']
    ],
    arrange: [
      ['Ayo pergi naik kereta bawah tanah.', ['地下鉄', 'で', '行き', 'ましょう。'], 'Ajakan "ayo" menggunakan akhiran ～ましょう.'],
      ['Di bawah kursi ada kucing.', ['椅子の', '下に', '猫が', 'います。'], 'Kucing makhluk hidup memakai います.'],
      ['Tolong belok kanan di persimpangan.', ['交差点を', '右に', '曲がって', 'ください。'], '交差点を + 右に曲がってください.'],
      ['Saya naik kereta setiap pagi.', ['毎朝', '電車', 'に', '乗ります。'], 'Naik kendaraan memakai に乗ります.'],
      ['Taksi praktis, tetapi mahal.', ['タクシーは', '便利ですが、', '高い', 'です。'], 'Kontras memakai ですが.'],
      ['Saya belum pernah naik kapal laut.', ['船に', '乗った', 'ことが', 'ありません。'], 'Pengalaman negatif: ～たことがありません.'],
      ['Di samping TV ada jam.', ['テレビの', '横に', '時計が', 'あります。'], 'テレビの横に + 時計があります.'],
      ['Saya pergi ke sekolah dengan berjalan kaki.', ['学校へ', '歩いて', '行き', 'ます。'], '歩いて行きます berarti pergi dengan berjalan kaki.'],
      ['Saya bisa mengemudikan mobil.', ['車を', '運転する', 'ことが', 'できます。'], '運転する + ことができます.'],
      ['Tidak boleh memarkir mobil di sini.', ['ここに', '車を', '止めては', 'いけません。'], 'Larangan memakai 止めてはいけません.'],
      ['Kereta sudah tiba di stasiun.', ['電車は', 'もう', '駅に', '着きました。'], 'もう + 駅に着きました.'],
      ['Setelah turun kereta, naik bus.', ['電車を', '降りてから、', 'バスに', '乗ります。'], '降りてから (setelah turun) + バスに乗ります.'],
      ['Antara bus dan kereta, mana yang lebih cepat?', ['バスと', '電車と', 'どちらが', '速いですか。'], 'Perbandingan tanya: Aと Bと どちらが速いですか.', ['電車とバスとどちらが速いですか。']],
      ['Tolong jangan menelepon di dalam kereta.', ['電車の中で', '電話を', 'かけないで', 'ください。'], 'Larangan sopan memakai かけないでください.'],
      ['Rumah saya dekat dari stasiun.', ['私の家は', '駅から', '近い', 'です。'], '駅から近い berarti dekat dari stasiun.'],
      ['Di belakang sekolah ada taman.', ['学校の', '後ろに', '公園が', 'あります。'], '学校の後ろに + 公園があります.'],
      ['Laut selatan hangat dan indah.', ['南の', '海は', '暖かくて、', 'きれいです。'], '暖かくて menyambungkan dua sifat.'],
      ['Sepeda lebih murah daripada mobil.', ['自転車は', '車', 'より', '安いです。'], 'Perbandingan: 自転車は車より安いです.'],
      ['Di luar sedang turun hujan.', ['外は', '雨', 'が', '降っています。'], '外は + 雨が降っています.'],
      ['Saya meletakkan sepeda di depan toko.', ['店の前に', '自転車を', '置き', 'ました。'], 'Lokasi peletakan 店の前に + 自転車を置きました.'],
      ['Ayo pergi ke bandara naik pesawat.', ['飛行機', 'で', '日本へ', '行きましょう。'], 'Sarana transportasi 飛行機で + 日本へ行きましょう.']
    ],
    dialog: [
      {
        title: 'Berangkat ke Kantor',
        lines: [
          { speaker: 'A', jp: '山田さんは 毎日 家から 何 ___1___ 会社へ 行きますか。', id: 'Yamada-san setiap hari dari rumah pergi ke perusahaan naik apa?' },
          { speaker: 'B', jp: '___2___ に 乗って 行きます。三十分ぐらい かかります。', id: 'Saya pergi naik kereta listrik. Butuh sekitar 30 menit.' },
          { speaker: 'A', jp: '朝の 電車は 混んで いますか。', id: 'Apakah kereta pagi ramai?' },
          { speaker: 'B', jp: 'はい、八時ごろは とても 混んで いますから、少し 早く 家を 出ます。', id: 'Ya, sekitar jam 8 sangat penuh, jadi saya keluar rumah agak cepat.' },
          { speaker: 'A', jp: '駅の ___3___ に 会社が ありますか。', id: 'Apakah perusahaannya ada di dekat stasiun?' },
          { speaker: 'B', jp: 'ええ、駅から 歩いて 五分なので 便利です。', id: 'Ya, jalan kaki 5 menit dari stasiun jadi praktis.' }
        ],
        answers: ['で', '電車', '近く'],
        distractors: ['に', '船'],
        exp: '(1) 何で = dengan (transportasi) apa. (2) 電車 (でんしゃ) = kereta listrik (sesuai 駅). (3) 駅の近くに = di dekat stasiun.'
      },
      {
        title: 'Menunjukkan Arah ke Rumah Sakit',
        lines: [
          { speaker: 'A', jp: 'すみません、この 近くに 大きい 病院は ありますか。', id: 'Permisi, apakah ada rumah sakit besar di dekat sini?' },
          { speaker: 'B', jp: 'はい、ありますよ。まず 次の 交差点を ___1___ に 曲がって ください。', id: 'Ya, ada lho. Pertama tolong belok kanan di persimpangan berikutnya.' },
          { speaker: 'A', jp: '次の 交差点を 右ですね。それから ___2___ 行きますか。', id: 'Belok kanan di persimpangan berikutnya ya. Lalu jalan lurus?' },
          { speaker: 'B', jp: 'ええ、三百メートルぐらい 真っ直ぐ 歩くと、大きい 銀行が 見えます。', id: 'Ya, setelah jalan lurus sekitar 300 meter, akan terlihat bank besar.' },
          { speaker: 'A', jp: '病院は 銀行の 近くですか。', id: 'Apakah rumah sakitnya dekat bank?' },
          { speaker: 'B', jp: 'はい、銀行の すぐ ___3___ に ありますよ。', id: 'Ya, ada tepat di sebelah bank lho.' }
        ],
        answers: ['右', '真っ直ぐ', '隣'],
        distractors: ['後ろ', 'ゆっくり'],
        exp: '(1) 右に曲がる = belok kanan. (2) 真っ直ぐ行く = jalan lurus. (3) 銀行の隣に = di sebelah bank.'
      },
      {
        title: 'Naik Bus ke Bandara',
        lines: [
          { speaker: 'A', jp: '明日 空港 ___1___ 何で 行きますか。バスで 行きますか。', id: 'Besok pergi ke bandara naik apa? Naik bus?' },
          { speaker: 'B', jp: 'はい、リムジンバスに 乗ります。荷物も 大きいですから。', id: 'Ya, saya naik bus bandara. Soalnya barang bawaan juga besar.' },
          { speaker: 'A', jp: 'タクシーは どうですか。もっと 速いですよ。', id: 'Bagaimana dengan taksi? Lebih cepat lho.' },
          { speaker: 'B', jp: 'タクシーは 速いですが、ちょっと ___2___ ですから。バスなら 二千円です。', id: 'Taksi cepat sih, tapi agak mahal. Kalau bus 2.000 yen.' },
          { speaker: 'A', jp: 'そうですね。バスは 空港の どこで ___3___ ますか。', id: 'Benar juga. Busnya turun di mana di bandara?' },
          { speaker: 'B', jp: '第二ターミナルの 前で 降ります。', id: 'Turun di depan Terminal 2.' }
        ],
        answers: ['まで', '高い', '降り'],
        distractors: ['から', '安い'],
        exp: '(1) 空港まで = sampai ke bandara. (2) 高い (たかい) = mahal (kontras dengan 速いですが). (3) 降ります = turun kendaraan.'
      },
      {
        title: 'Pesawat & Kereta Bawah Tanah',
        lines: [
          { speaker: 'A', jp: '田中さんは 北海道へ ___1___ で 行った ことが ありますか。', id: 'Apakah Tanaka-san pernah pergi ke Hokkaido naik pesawat?' },
          { speaker: 'B', jp: 'はい、去年の 冬に 行きました。東京から 一時間半で 着いて、とても ___2___ でした。', id: 'Ya, pergi musim dingin tahun lalu. Dari Tokyo sampai dalam 1,5 jam, sangat praktis.' },
          { speaker: 'A', jp: '速いですね！ 北海道の 中は どうやって 移動しましたか。', id: 'Cepat ya! Di dalam Hokkaido berpindah dengan cara apa?' },
          { speaker: 'B', jp: '札幌では 地下鉄や バスに 乗りましたよ。', id: 'Di Sapporo saya naik kereta bawah tanah dan bus lho.' },
          { speaker: 'A', jp: 'そうですか。東京の ___3___ は 路線が 多くて 少し 難しいですね。', id: 'Begitu ya. Kereta bawah tanah Tokyo jalurnya banyak sehingga agak sulit ya.' }
        ],
        answers: ['飛行機', '便利', '地下鉄'],
        distractors: ['橋', '不便'],
        exp: '(1) 飛行機 (ひこうき) = pesawat terbang. (2) 便利 (べんり) = praktis. (3) 地下鉄 (ちかてつ) = kereta bawah tanah.'
      },
      {
        title: 'Mencari Letak Benda di Ruangan',
        lines: [
          { speaker: 'A', jp: 'すみません、日本語の 辞書を 使いませんか。どこに ありますか。', id: 'Permisi, boleh saya pakai kamus bahasa Jepang? Ada di mana?' },
          { speaker: 'B', jp: '私の 辞書は その 本棚の ___1___ に ありますよ。どうぞ 使って ください。', id: 'Kamus saya ada di dalam rak buku itu lho. Silakan pakai.' },
          { speaker: 'A', jp: 'あ、本当だ！ 見つけました。椅子の ___2___ には ノートと かばんも ありますね。', id: 'Ah, benar! Sudah ketemu. Di bawah kursi ada buku catatan dan tas juga ya.' },
          { speaker: 'B', jp: 'ありがとう、それも 私の です。これから 帰りますか。', id: 'Terima kasih, itu juga punya saya. Mau pulang sekarang?' },
          { speaker: 'A', jp: 'はい。___3___ は 雨が 降って いますから、気をつけて 帰りましょう。', id: 'Ya. Di luar sedang turun hujan, jadi ayo pulang dengan hati-hati.' }
        ],
        answers: ['中', '下', '外'],
        distractors: ['北', '東'],
        exp: '(1) 本棚の中に = di dalam rak buku. (2) 椅子の下に = di bawah kursi. (3) 外 (そと) = di luar (sedang hujan).'
      },
      {
        title: 'Pergi ke Sekolah Naik Sepeda',
        lines: [
          { speaker: 'A', jp: 'リナさんは 毎日 どうやって 学校へ 来ますか。', id: 'Rina-san setiap hari datang ke sekolah naik apa?' },
          { speaker: 'B', jp: '私は いつも ___1___ で 来ます。家から 十五分ぐらいです。', id: 'Saya selalu datang naik sepeda. Dari rumah sekitar 15 menit.' },
          { speaker: 'A', jp: 'いいですね！ 運動にも なりますし、お金も かかりませんね。', id: 'Bagus ya! Jadi olahraga juga, dan tidak keluar uang ya.' },
          { speaker: 'B', jp: 'はい。でも、___2___ の 日は 危ないので、バスに 乗ります。', id: 'Ya. Tapi saat hari hujan berbahaya, jadi saya naik bus.' },
          { speaker: 'A', jp: '学校の 前の 駐輪場に 自転車を ___3___ んですか。', id: 'Apakah memarkir sepeda di tempat parkir sepeda depan sekolah?' },
          { speaker: 'B', jp: 'ええ、すぐ そこなので とても 便利です。', id: 'Ya, tepat di sana jadi sangat praktis.' }
        ],
        answers: ['自転車', '雨', '止める'],
        distractors: ['飛行機', '降りる'],
        exp: '(1) 自転車 (じてんしゃ) = sepeda (dikonfirmasi kalimat ke-5). (2) 雨の日 = hari hujan. (3) 自転車を止める = memarkir sepeda.'
      },
      {
        title: 'Pindah Jalur Kereta di Stasiun',
        lines: [
          { speaker: 'A', jp: 'すみません、渋谷へ 行きたいんですが、この 電車は 渋谷に ___1___ ますか。', id: 'Permisi, saya ingin pergi ke Shibuya, apakah kereta ini berhenti di Shibuya?' },
          { speaker: 'B', jp: 'いいえ、これは 急行なので 止まりませんよ。', id: 'Tidak, karena ini kereta ekspres jadi tidak berhenti lho.' },
          { speaker: 'A', jp: 'そうですか。じゃあ、どこで ___2___ た ほうが いいですか。', id: 'Begitu ya. Kalau begitu, sebaiknya turun di mana?' },
          { speaker: 'B', jp: '次の 新宿駅で 降りて、山手線に 乗り換えて ください。', id: 'Tolong turun di Stasiun Shinjuku berikutnya, lalu pindah ke Jalur Yamanote.' },
          { speaker: 'A', jp: '新宿で ___3___ ですね。親切に 教えて くださって ありがとうございます。', id: 'Pindah kereta di Shinjuku ya. Terima kasih sudah memberi tahu dengan ramah.' }
        ],
        answers: ['止まり', '降り', '乗り換え'],
        distractors: ['曲がり', '乗り'],
        exp: '(1) 電車が止まります = kereta berhenti. (2) 降りたほうがいい = sebaiknya turun. (3) 乗り換え (のりかえ) = pindah kereta/transit.'
      },
      {
        title: 'Naik Kapal ke Pulau',
        lines: [
          { speaker: 'A', jp: '夏休みに 伊豆の 島へ 旅行する つもりです。', id: 'Libur musim panas saya berencana berwisata ke pulau di Izu.' },
          { speaker: 'B', jp: 'いいですね！ 島までは 何で ___1___ ますか。', id: 'Bagus ya! Sampai pulau pergi naik apa?' },
          { speaker: 'A', jp: '港から 大きい ___2___ に 乗って 行きます。二時間ぐらい かかります。', id: 'Dari pelabuhan pergi naik kapal besar. Butuh sekitar 2 jam.' },
          { speaker: 'B', jp: '海の上は 風が 気持ちいいでしょうね！', id: 'Di atas laut anginnya pasti segar sekali ya!' },
          { speaker: 'A', jp: 'はい、天気さえ よければ 富士山も ___3___ そうですよ。', id: 'Ya, asal cuacanya bagus katanya Gunung Fuji juga terlihat lho.' }
        ],
        answers: ['行き', '船', '見える'],
        distractors: ['バス', '聞こえる'],
        exp: '(1) 行きます = pergi. (2) 船 (ふね) = kapal (sesuai 港 = pelabuhan & 海の上). (3) 見えるそうです = katanya terlihat.'
      },
      {
        title: 'Menyetir Mobil ke Gunung',
        lines: [
          { speaker: 'A', jp: '山田さんは ___1___ の 運転が できますか。', id: 'Apakah Yamada-san bisa menyetir mobil?' },
          { speaker: 'B', jp: 'はい、去年の 夏に 免許を 取りました。', id: 'Ya, musim panas tahun lalu saya mendapat SIM.' },
          { speaker: 'A', jp: 'すごいですね！ よく ドライブへ 行きますか。', id: 'Hebat ya! Apakah sering pergi jalan-jalan naik mobil?' },
          { speaker: 'B', jp: 'ええ、週末に レンタカーを ___2___、友達と 山へ 行きます。', id: 'Ya, akhir pekan saya menyewa mobil rental lalu pergi ke gunung bersama teman.' },
          { speaker: 'A', jp: '楽しそうですね！ 運転する 時は ___3___ に 気をつけて ください。', id: 'Kelihatannya seru ya! Saat menyetir tolong hati-hati terhadap kecelakaan ya.' }
        ],
        answers: ['車', '借りて', '事故'],
        distractors: ['電車', '貸して'],
        exp: '(1) 車の運転 = menyetir mobil. (2) 借りて = menyewa/meminjam. (3) 事故 (じこ) = kecelakaan lalu lintas.'
      },
      {
        title: 'Arah Mata Angin di Peta',
        lines: [
          { speaker: 'A', jp: '日本の ___1___ を 見て います。北海道は 日本の 一番 上ですね。', id: 'Saya sedang melihat peta Jepang. Hokkaido paling atas di Jepang ya.' },
          { speaker: 'B', jp: 'はい、北海道は 日本の 一番 ___2___ に あります。冬は とても 寒いですよ。', id: 'Ya, Hokkaido ada di paling utara Jepang. Musim dingin sangat dingin lho.' },
          { speaker: 'A', jp: 'じゃあ、沖縄は 一番 ___3___ ですね。', id: 'Kalau begitu, Okinawa paling selatan ya.' },
          { speaker: 'B', jp: 'そうです。沖縄は 一年中 暖かくて、海が きれいですよ。', id: 'Benar. Okinawa hangat sepanjang tahun dan lautnya indah lho.' },
          { speaker: 'A', jp: '東京は 東の ほうに あるんですね。よく 分かりました。', id: 'Tokyo ada di bagian timur ya. Saya jadi paham.' }
        ],
        answers: ['地図', '北', '南'],
        distractors: ['写真', '西'],
        exp: '(1) 地図 (ちず) = peta. (2) 北 (きた) = utara (Hokkaido). (3) 南 (みなみ) = selatan (Okinawa).'
      },
      {
        title: 'Posisi Orang dalam Foto',
        lines: [
          { speaker: 'A', jp: 'この クラス写真、とても いいですね！ 山田さんは どこですか。', id: 'Foto kelas ini bagus sekali ya! Yamada-san di mana?' },
          { speaker: 'B', jp: '私は 一番 ___1___ の 列の 真ん中に 立って いますよ。', id: 'Saya berdiri di tengah barisan paling belakang lho.' },
          { speaker: 'A', jp: 'あ、分かりました！ 先生は どこに いますか。', id: 'Ah, ketemu! Sensei ada di mana?' },
          { speaker: 'B', jp: '先生は 一番 ___2___ に 座って います。眼鏡を かけた 人です。', id: 'Sensei duduk di paling depan. Orang yang memakai kacamata.' },
          { speaker: 'A', jp: '先生と 田中さんの ___3___ に いるのは だれですか。', id: 'Yang berada di antara Sensei dan Tanaka-san itu siapa?' }
        ],
        answers: ['後ろ', '前', '間'],
        distractors: ['中', '上'],
        exp: '(1) 一番後ろの列 = barisan paling belakang. (2) 一番前 = paling depan. (3) ～の間 (あいだ) = di antara.'
      },
      {
        title: 'Naik Shinkansen ke Osaka',
        lines: [
          { speaker: 'A', jp: '来週、仕事で 東京から 大阪へ 出張します。', id: 'Minggu depan saya dinas dari Tokyo ke Osaka karena pekerjaan.' },
          { speaker: 'B', jp: 'そうですか。大阪まで ___1___ で 行きますか。', id: 'Begitu ya. Pergi ke Osaka naik Shinkansen?' },
          { speaker: 'A', jp: 'はい、二時間半ぐらいで 着きますから、とても ___2___ ですよ。', id: 'Ya, karena sampai dalam sekitar 2,5 jam, sangat cepat lho.' },
          { speaker: 'B', jp: '切符は もう 買いましたか。', id: 'Apakah tiketnya sudah dibeli?' },
          { speaker: 'A', jp: 'はい、窓側の 席を 予約しました。途中で 富士山が ___3___ と いいですね。', id: 'Ya, saya memesan kursi dekat jendela. Semoga di tengah jalan Gunung Fuji terlihat ya.' }
        ],
        answers: ['新幹線', '速い', '見える'],
        distractors: ['自転車', '遅い'],
        exp: '(1) 新幹線 (しんかんせん) = kereta cepat Shinkansen. (2) 速い (はやい) = cepat (kecepatan). (3) 見えるといいですね = semoga terlihat.'
      },
      {
        title: 'Aturan Parkir di Depan Toko',
        lines: [
          { speaker: 'A', jp: 'あ、あの 店に 寄りたいです。ここに 車を 止めても ___1___ ですか。', id: 'Ah, saya ingin mampir ke toko itu. Bolehkah memarkir mobil di sini?' },
          { speaker: 'B', jp: 'いいえ、あそこに 標識が ありますよ。ここは 止めては ___2___。', id: 'Tidak, di sana ada rambu lho. Di sini tidak boleh parkir.' },
          { speaker: 'A', jp: '本当ですね、気づきませんでした。近くに 駐車場は ありますか。', id: 'Benar juga, saya tidak sadar. Apakah ada tempat parkir di dekat sini?' },
          { speaker: 'B', jp: 'ええ、店の ___3___ に 無料の 駐車場が ありますよ。', id: 'Ya, di belakang toko ada tempat parkir gratis lho.' },
          { speaker: 'A', jp: 'ありがとう！ じゃあ、そっちへ 回りますね。', id: 'Terima kasih! Kalau begitu saya memutar ke sana ya.' }
        ],
        answers: ['いい', 'いけません', '後ろ'],
        distractors: ['だめ', 'ください'],
        exp: '(1) ～てもいいですか = bolehkah ...? (2) Larangan memakai ～てはいけません. (3) 店の後ろに = di belakang toko.'
      },
      {
        title: 'Menunggu Teman di Pintu Keluar Barat',
        lines: [
          { speaker: 'A', jp: 'もしもし、田中さん？ 今 もう 駅に ___1___ ましたよ。', id: 'Halo, Tanaka-san? Sekarang saya sudah sampai di stasiun lho.' },
          { speaker: 'B', jp: 'あ、ごめんなさい！ 私は あと 五分で 着きます。今 どちらに いますか。', id: 'Ah, maaf! Saya sampai 5 menit lagi. Sekarang berada di sebelah mana?' },
          { speaker: 'A', jp: '___2___ の 本屋の 前に いますよ。', id: 'Saya ada di depan toko buku di Pintu Barat lho.' },
          { speaker: 'B', jp: '分かりました。東口じゃ なくて、西口ですね。', id: 'Mengerti. Bukan Pintu Timur, tapi Pintu Barat ya.' },
          { speaker: 'A', jp: 'はい、ここで ゆっくり ___3___ いますから、急がなくても いいですよ。', id: 'Ya, saya menunggu dengan santai di sini, jadi tidak perlu terburu-buru kok.' }
        ],
        answers: ['着き', '西口', '待って'],
        distractors: ['東口', '歩いて'],
        exp: '(1) 駅に着きました = sudah tiba di stasiun. (2) 西口 (にしぐち) = Pintu Keluar Barat (dikonfirmasi pembicara B). (3) 待っています = sedang menunggu.'
      },
      {
        title: 'Halte Bus di Depan Sekolah',
        lines: [
          { speaker: 'A', jp: 'すみません、図書館へ 行く ___1___ は ここから 出ますか。', id: 'Permisi, apakah bus yang menuju perpustakaan berangkat dari sini?' },
          { speaker: 'B', jp: 'いいえ、ここは 駅へ 行く バス停ですよ。', id: 'Tidak, ini halte bus yang menuju stasiun lho.' },
          { speaker: 'A', jp: 'そうですか。図書館行きの バス停は どこですか。', id: 'Begitu ya. Halte bus jurusan perpustakaan di mana?' },
          { speaker: 'B', jp: 'この 道を 渡って、___2___ の 側に ありますよ。', id: 'Menyeberangi jalan ini, ada di sisi seberang (lawan) lho.' },
          { speaker: 'A', jp: 'あ、あそこの 青い 看板ですね！ 次の バスは あと 何分 ___3___ 来ますか。', id: 'Ah, papan biru di sana ya! Bus berikutnya datang sekitar berapa menit lagi?' },
          { speaker: 'B', jp: 'あと 十分ぐらいで 来ると 思いますよ。', id: 'Menurut saya sekitar 10 menit lagi akan datang kok.' }
        ],
        answers: ['バス', '向こう', 'で'],
        distractors: ['タクシー', 'に'],
        exp: '(1) バス = bus (sesuai バス停). (2) 向こうの側 = sisi seberang. (3) Durasi sampai kejadian terjadi memakai で (何分で来ますか).'
      }
    ]
  },
  {
    id: 'noun-general',
    icon: '📚',
    title: 'Bahasa, Sekolah & Umum',
    furigana: [
      ['<u>番号</u>を 教えて ください。', ['じゅうしょ', 'ばんごう', 'しつもん', 'びょうき'], 1, '番号を教えてください。', 'Tolong beri tahu nomornya.', 'Kanji 番号 dibaca ばんごう (bangou = nomor).'],
      ['<u>日本語</u>の 勉強は 楽しいです。', ['えいご', 'にほんご', 'ことば', 'いみ'], 1, '日本語の勉強は楽しいです。', 'Belajar bahasa Jepang menyenangkan.', 'Kanji 日本語 dibaca にほんご (nihongo = bahasa Jepang).'],
      ['<u>英語</u>を 話す ことが できます。', ['にほんご', 'えいご', 'ことば', 'うた'], 1, '英語を話すことができます。', 'Saya bisa berbicara bahasa Inggris.', 'Kanji 英語 dibaca えいご (eigo = bahasa Inggris).'],
      ['この 漢字の <u>意味</u>を 教えて ください。', ['いみ', 'こたえ', 'もんだい', 'しつもん'], 0, 'この漢字の意味を教えてください。', 'Tolong beri tahu arti kanji ini.', 'Kanji 意味 dibaca いみ (imi = arti/makna).'],
      ['正しい <u>答え</u>を 選んで ください。', ['しつもん', 'こたえ', 'もんだい', 'れんしゅう'], 1, '正しい答えを選んでください。', 'Tolong pilih jawaban yang benar.', 'Kanji 答え dibaca こたえ (kotae = jawaban).'],
      ['毎日 漢字の <u>練習</u>を します。', ['じゅぎょう', 'しゅくだい', 'れんしゅう', 'もんだい'], 2, '毎日漢字の練習をします。', 'Setiap hari latihan kanji.', 'Kanji 練習 dibaca れんしゅう (renshuu = latihan).'],
      ['この <u>問題</u>は 少し 難しいです。', ['こたえ', 'しつもん', 'もんだい', 'いみ'], 2, 'この問題は少し難しいです。', 'Soal ini sedikit sulit.', 'Kanji 問題 dibaca もんだい (mondai = soal/masalah).'],
      ['あなたの <u>名前</u>は 何ですか。', ['なまえ', 'じゅうしょ', 'ばんごう', 'しごと'], 0, 'あなたの名前は何ですか。', 'Siapa namamu?', 'Kanji 名前 dibaca なまえ (namae = nama).'],
      ['<u>電話番号</u>を メモしました。', ['じゅうしょ', 'でんわばんごう', 'なまえ', 'ばんごう'], 1, '電話番号をメモしました。', 'Saya mencatat nomor telepon.', 'Kanji 電話番号 dibaca でんわばんごう (denwabangou = nomor telepon).'],
      ['父の <u>仕事</u>は 医者です。', ['しゅみ', 'しごと', 'りょこう', 'じゅぎょう'], 1, '父の仕事は医者です。', 'Pekerjaan ayah saya adalah dokter.', 'Kanji 仕事 dibaca しごと (shigoto = pekerjaan).'],
      ['日本の <u>歌</u>を 歌いました。', ['おんがく', 'うた', 'えいが', 'おと'], 1, '日本の歌を歌いました。', 'Saya menyanyikan lagu Jepang.', 'Kanji 歌 dibaca うた (uta = lagu).'],
      ['面白い <u>映画</u>を 見ました。', ['おんがく', 'えいが', 'りょこう', 'うた'], 1, '面白い映画を見ました。', 'Saya menonton film yang menarik.', 'Kanji 映画 dibaca えいが (eiga = film).'],
      ['<u>病気</u>で 学校を 休みました。', ['かぜ', 'ねつ', 'びょうき', 'くすり'], 2, '病気で学校を休みました。', 'Saya libur sekolah karena sakit.', 'Kanji 病気 dibaca びょうき (byouki = penyakit).'],
      ['<u>熱</u>が ありますから、寝ます。', ['かぜ', 'ねつ', 'びょうき', 'おと'], 1, '熱がありますから、寝ます。', 'Karena demam, saya tidur.', 'Kanji 熱 dibaca ねつ (netsu = demam).'],
      ['どんな <u>色</u>が 好きですか。', ['おと', 'いろ', 'うた', 'いみ'], 1, 'どんな色が好きですか。', 'Warna seperti apa yang kamu suka?', 'Kanji 色 dibaca いろ (iro = warna).'],
      ['外から 大きい <u>音</u>が 聞こえました。', ['こえ', 'おと', 'うた', 'いろ'], 1, '外から大きい音が聞こえました。', 'Terdengar suara/bunyi besar dari luar.', 'Kanji 音 dibaca おと (oto = suara benda/bunyi).'],
      ['新しい 言葉を <u>覚え</u>ました。', ['わすれ', 'おぼえ', 'ならい', 'おしえ'], 1, '新しい言葉を覚えました。', 'Saya sudah menghafal kata baru.', 'Kanji 覚え dibaca おぼえ (覚える = menghafal/mengingat).'],
      ['先生に 日本語を <u>習って</u> います。', ['おしえて', 'ならって', 'おぼえて', 'わすれて'], 1, '先生に日本語を習っています。', 'Saya sedang belajar bahasa Jepang dari guru.', 'Kanji 習って dibaca ならって (習う = belajar dari seseorang).'],
      ['授業は 五時に <u>終わり</u>ます。', ['はじまり', 'おわり', 'やすみ', 'わかり'], 1, '授業は五時に終わります。', 'Pelajaran selesai jam 5.', 'Kanji 終わり dibaca おわり (終わる = selesai).'],
      ['テストの 時間が <u>始まり</u>ました。', ['おわり', 'はじまり', 'わかり', 'やすみ'], 1, 'テストの時間が始まりました。', 'Waktu ujian sudah dimulai.', 'Kanji 始まり dibaca はじまり (始まる = mulai).'],
      ['この 仕事は とても <u>大切</u>です。', ['たいへん', 'たいせつ', 'かんたん', 'じょうぶ'], 1, 'この仕事はとても大切です。', 'Pekerjaan ini sangat penting.', 'Kanji 大切 dibaca たいせつ (taisetsu = penting).']
    ],
    grammar: [
      ['しゅみは えいがを みる（　　）です。', ['もの', 'こと', 'とき', 'ほう'], 1, '趣味は映画を見ることです。', 'Hobi saya adalah menonton film.', 'Nominalisasi kata kerja kamus di akhir kalimat hobi memakai こと.'],
      ['しつもん（　　）ありますか。', ['を', 'が', 'に', 'で'], 1, '質問がありますか。', 'Apakah ada pertanyaan?', 'Keberadaan pertanyaan ditandai partikel が (質問があります).'],
      ['まだ しゅくだいを して（　　）。', ['います', 'いません', 'ました', 'ません'], 1, 'まだ宿題をしていません。', 'Belum mengerjakan PR.', 'Pola "belum" selalu menggunakan まだ ～ていません.'],
      ['ねつが あります（　　）、きょうは やすみます。', ['が', 'から', 'けれど', 'より'], 1, '熱がありますから、今日は休みます。', 'Karena demam, hari ini saya istirahat/libur.', 'から menyatakan alasan ("karena").'],
      ['まいにち れんしゅうすれ（　　）、じょうずに なります。', ['ば', 'と', 'から', 'ので'], 0, '毎日練習すれば、上手になります。', 'Kalau latihan setiap hari, akan menjadi pandai.', 'Bentuk pengandaian / kondisi dasar atau pola 毎日練習すると/すれば.'],
      ['あした テストが あるので、べんきょうし（　　）なりません。', ['なくても', 'なければ', 'ないで', 'ては'], 1, '明日テストがあるので、勉強しなければなりません。', 'Karena besok ada ujian, harus belajar.', 'Kewajiban memakai ～なければなりません.'],
      ['えいごと にほんごと（　　）が むずかしいですか。', ['どれ', 'どこ', 'どちら', 'だれ'], 2, '英語と日本語とどちらが難しいですか。', 'Antara bahasa Inggris dan bahasa Jepang, mana yang lebih sulit?', 'Membandingkan dua hal memakai どちら.'],
      ['スポーツ（　　）なかで サッカーが いちばん すきです。', ['に', 'で', 'の', 'を'], 2, 'スポーツの中でサッカーが一番好きです。', 'Di antara olahraga, paling suka sepak bola.', 'Superlatif: ～の中で一番.'],
      ['せんせい（　　）にほんごを ならっています。', ['を', 'で', 'に', 'へ'], 2, '先生に日本語を習っています。', 'Saya belajar bahasa Jepang dari guru.', 'Orang tempat kita belajar (習う) ditandai partikel に.'],
      ['この もんだいの こたえ（　　）わかりません。', ['を', 'に', 'で', 'が'], 3, 'この問題の答えが分かりません。', 'Saya tidak mengerti jawaban soal ini.', 'Objek dari 分かる (mengerti) ditandai partikel が.'],
      ['あした パーティーに いく（　　）です。', ['こと', 'つもり', 'ほう', 'とき'], 1, '明日パーティーに行くつもりです。', 'Besok berencana pergi ke pesta.', 'Rencana/niat memakai bentuk kamus + つもりです.'],
      ['かぜを ひいた とき、くすりを のんだ（　　）いいです。', ['ことが', 'ほうが', 'のが', 'ときが'], 1, '風邪をひいた時、薬を飲んだほうがいいです。', 'Saat masuk angin, sebaiknya minum obat.', 'Memberi saran memakai bentuk ～た + ほうがいいです.'],
      ['にほんごが すこし じょうず（　　）なりました。', ['く', 'に', 'な', 'の'], 1, '日本語が少し上手になりました。', 'Bahasa Jepang saya menjadi sedikit pandai.', 'Perubahan Kata Sifat な (上手) memakai に + なります.'],
      ['しごとが おわって（　　）、ともだちと あいます。', ['まで', 'から', 'ながら', 'より'], 1, '仕事が終わってから、友達と会います。', 'Setelah pekerjaan selesai, bertemu teman.', '～てから berarti "setelah ...".'],
      ['じゅぎょうは 十じ（　　）はじまります。', ['を', 'で', 'に', 'へ'], 2, '授業は十時に始まります。', 'Pelajaran dimulai jam 10.', 'Waktu spesifik jam ditandai partikel に.'],
      ['ここに じゅうしょを かいて（　　）いいですか。', ['は', 'が', 'も', 'を'], 2, 'ここに住所を書いてもいいですか。', 'Bolehkah saya menulis alamat di sini?', 'Meminta izin memakai ～てもいいですか.'],
      ['テストの とき、じしょを つかって（　　）。（Tidak boleh）', ['もいいです', 'はいけません', 'ください', 'います'], 1, 'テストの時、辞書を使ってはいけません。', 'Saat ujian, tidak boleh memakai kamus.', 'Larangan memakai ～てはいけません.'],
      ['うたを うたう の（　　）すきです。', ['を', 'に', 'で', 'が'], 3, '歌を歌うのが好きです。', 'Saya suka menyanyi lagu.', 'Nominalisasi 歌を歌うの + が好きです.'],
      ['この えいがは おもしろい（　　）。（Memberi tahu）', ['ね', 'よ', 'か', 'の'], 1, 'この映画は面白いですよ。', 'Film ini menarik lho.', 'Partikel よ menekankan informasi kepada lawan bicara.'],
      ['びょうき（　　）かいしゃを やすみました。', ['に', 'で', 'を', 'へ'], 1, '病気で会社を休みました。', 'Libur kerja karena sakit.', 'Partikel で dipakai untuk menyatakan sebab berupa kata benda (病気で).'],
      ['あしたは やすみですから、べんきょうし（　　）いいです。', ['ないで', 'なくても', 'ては', 'てから'], 1, '明日は休みですから、勉強しなくてもいいです。', 'Karena besok libur, tidak perlu belajar.', 'Pola "tidak perlu" adalah ～なくてもいいです.']
    ],
    arrange: [
      ['Saya tidak mengerti arti kata ini.', ['この言葉の', '意味が', '分かり', 'ません。'], 'Objek kata kerja 分かる ditandai dengan partikel が.'],
      ['Apakah ada pertanyaan?', ['質問', 'が', 'あります', 'か。'], '質問がありますか berarti apakah ada pertanyaan.'],
      ['Belum mengerjakan PR.', ['まだ', '宿題を', 'して', 'いません。'], 'Pola まだ ～ていません menyatakan "belum".'],
      ['Saya bisa berbicara bahasa Inggris.', ['英語を', '話す', 'ことが', 'できます。'], '英語を話す + ことができます.'],
      ['Pelajaran dimulai jam 9.', ['授業は', '9時', 'に', '始まります。'], 'Waktu jam 9 diikuti に sebelum 始まります.'],
      ['Saya belajar bahasa Jepang dari guru.', ['先生に', '日本語を', '習って', 'います。'], 'Guru (先生に) + 日本語を習っています.'],
      ['Di antara olahraga, paling suka sepak bola.', ['スポーツの中で', 'サッカーが', '一番', '好きです。'], 'Superlatif: スポーツの中でサッカーが一番好きです.'],
      ['Karena demam, hari ini saya istirahat.', ['熱が', 'あるので、', '今日は', '休みます。'], 'Alasan 熱があるので + 今日は休みます.'],
      ['Saat ujian tidak boleh memakai kamus.', ['テストの時、', '辞書を', '使っては', 'いけません。'], 'Larangan memakai 使ってはいけません.'],
      ['Saya sudah menghafal kata baru.', ['新しい', '言葉を', '覚え', 'ました。'], '新しい言葉を + 覚えました.'],
      ['Saya suka menyanyi lagu Jepang.', ['日本の', '歌を歌う', 'のが', '好きです。'], 'Nominalisasi 歌を歌うの + が好きです.'],
      ['Setelah pekerjaan selesai, saya pulang.', ['仕事が', '終わってから、', '帰り', 'ます。'], '仕事が終わってから + 帰ります.'],
      ['Bahasa Jepang menjadi sedikit pandai.', ['日本語が', '少し', '上手に', 'なりました。'], 'Perubahan Kata Sifat な: 上手になりました.'],
      ['Saya libur sekolah karena sakit.', ['病気で', '学校', 'を', '休みました。'], 'Sebab kata benda 病気で + 学校を休みました.'],
      ['Film ini sangat menarik lho.', ['この映画は', 'とても', '面白いです', 'よ。'], 'Partikel よ di akhir kalimat memberi tahu informasi.'],
      ['Besok berencana pergi ke pesta.', ['明日', 'パーティーへ', '行く', 'つもりです。'], '行く + つもりです menyatakan rencana.'],
      ['Warna apa yang kamu suka?', ['どんな', '色が', '好き', 'ですか。'], 'どんな色 (warna seperti apa) + が好きですか.'],
      ['Terdengar suara besar dari luar.', ['外から', '大きい', '音が', '聞こえました。'], '外から + 大きい音が聞こえました.'],
      ['Soal ini sangat mudah.', ['この', '問題は', 'とても', '簡単です。'], 'この問題は + とても簡単です.'],
      ['Saya tidak mengerti jawaban soal ini.', ['この問題の', '答えが', '分かり', 'ません。'], '答えが分かりません berarti tidak tahu jawabannya.'],
      ['Karena besok ada ujian, harus belajar.', ['明日テストが', 'あるので、', '勉強しなければ', 'なりません。'], 'Alasan あるので + kewajiban 勉強しなければなりません.']
    ],
    dialog: [
      {
        title: 'Belajar Bahasa Jepang',
        lines: [
          { speaker: 'A', jp: '最近、___1___ の 勉強は どうですか。楽しく 続けて いますか。', id: 'Akhir-akhir ini bagaimana belajar bahasa Jepangnya? Apakah terus berjalan dengan senang?' },
          { speaker: 'B', jp: 'はい！ 漢字は 少し 難しいですが、とても ___2___ です。', id: 'Ya! Kanji sedikit sulit, tetapi sangat menarik.' },
          { speaker: 'A', jp: '会話は もう 慣れましたか。', id: 'Apakah sudah terbiasa dengan percakapan?' },
          { speaker: 'B', jp: 'まだまだです。話す 時、緊張して しまいます。', id: 'Masih belum. Saat berbicara, saya jadi gugup.' },
          { speaker: 'A', jp: '大丈夫ですよ。毎日 少しずつ ___3___ すれば、きっと 上手に なりますよ。', id: 'Tidak apa-apa kok. Kalau latihan sedikit demi sedikit setiap hari, pasti akan menjadi pandai lho.' }
        ],
        answers: ['日本語', '面白い', '練習'],
        distractors: ['英語', '宿題'],
        exp: '(1) 日本語 (にほんご) = bahasa Jepang (sesuai 漢字). (2) 面白い (おもしろい) = menarik. (3) 練習する = berlatih.'
      },
      {
        title: 'PR & Persiapan Ujian',
        lines: [
          { speaker: 'A', jp: '山田さん、もう 今日の ___1___ を しましたか。', id: 'Yamada-san, apakah sudah mengerjakan PR hari ini?' },
          { speaker: 'B', jp: 'いいえ、さっき 帰った ばかりなので、まだ して ___2___。', id: 'Belum, karena baru saja pulang tadi, saya belum mengerjakannya.' },
          { speaker: 'A', jp: '文法の 問題が 少し 難しかったですよ。', id: 'Soal tata bahasanya agak sulit lho.' },
          { speaker: 'B', jp: '本当ですか。それは 困りましたね。', id: 'Benarkah? Wah repot ya.' },
          { speaker: 'A', jp: '明日 漢字の ___3___ も ありますから、今から 図書館で 一緒に 勉強しましょう。', id: 'Karena besok ada ujian kanji juga, ayo mulai sekarang belajar bersama di perpustakaan.' }
        ],
        answers: ['宿題', 'いません', 'テスト'],
        distractors: ['います', 'パーティー'],
        exp: '(1) 宿題 (しゅくだい) = PR. (2) まだ ～ていません = belum selesai. (3) テスト = ujian.'
      },
      {
        title: 'Berbincang Tentang Hobi',
        lines: [
          { speaker: 'A', jp: '休みの 日は よく 何を しますか。田中さんの ___1___ は 何ですか。', id: 'Hari libur sering melakukan apa? Hobi Tanaka-san apa?' },
          { speaker: 'B', jp: '私の 趣味は ___2___ を 聞く ことです。日本の 古い 歌が 大好きです。', id: 'Hobi saya mendengarkan musik. Saya sangat suka lagu lama Jepang.' },
          { speaker: 'A', jp: 'いいですね！ 楽器を 弾く ことも できますか。', id: 'Bagus ya! Apakah bisa bermain alat musik juga?' },
          { speaker: 'B', jp: 'はい、ギターを 少し 弾けます。', id: 'Ya, bisa bermain gitar sedikit.' },
          { speaker: 'A', jp: 'すごいですね。スポーツ ___3___ しますか。', id: 'Hebat ya. Apakah berolahraga juga?' },
          { speaker: 'B', jp: 'はい、週末に 友達と テニスを しますよ。', id: 'Ya, akhir pekan saya bermain tenis bersama teman lho.' }
        ],
        answers: ['趣味', '音楽', 'も'],
        distractors: ['仕事', 'に'],
        exp: '(1) 趣味 (しゅみ) = hobi. (2) 音楽を聞く = mendengarkan musik. (3) スポーツもしますか = apakah berolahraga juga?'
      },
      {
        title: 'Bertanya Arti Kata kepada Guru',
        lines: [
          { speaker: 'A', jp: '先生、すみません。ちょっといいですか。___1___ が あります。', id: 'Guru, permisi. Boleh sebentar? Saya ada pertanyaan.' },
          { speaker: 'B', jp: 'はい、何ですか。どこが 分かりませんか。', id: 'Ya, ada apa? Bagian mana yang tidak dimengerti?' },
          { speaker: 'A', jp: 'この 新聞の 記事に ある 言葉の ___2___ が 分かりません。', id: 'Saya tidak mengerti arti kata yang ada di artikel koran ini.' },
          { speaker: 'B', jp: 'ああ、これは 少し 難しい 言葉ですね。まず 辞書で 調べて ___3___。', id: 'Oh, ini kata yang agak sulit ya. Pertama tolong cari di kamus ya.' },
          { speaker: 'A', jp: 'はい、分かりました。調べてから、また 聞きます。', id: 'Baik, mengerti. Setelah mencari, saya tanya lagi.' }
        ],
        answers: ['質問', '意味', 'ください'],
        distractors: ['答え', 'いません'],
        exp: '(1) 質問 (しつもん) = pertanyaan. (2) 意味 (いみ) = arti/makna. (3) 調べてください = tolong periksa/cari.'
      },
      {
        title: 'Masuk Angin & Libur Sekolah',
        lines: [
          { speaker: 'A', jp: 'おはようございます。昨日、どうして 学校を ___1___ ましたか。', id: 'Selamat pagi. Kemarin kenapa absen/libur sekolah?' },
          { speaker: 'B', jp: 'おはようございます。一昨日から ___2___ を ひいて、熱が あったんです。', id: 'Selamat pagi. Sejak kemarin lusa saya kena masuk angin dan demam.' },
          { speaker: 'A', jp: 'それは 大変でしたね。病院へ 行きましたか。', id: 'Itu berat sekali ya. Apakah pergi ke rumah sakit?' },
          { speaker: 'B', jp: 'はい、薬を 飲んで 一日中 寝ました。', id: 'Ya, saya minum obat dan tidur seharian.' },
          { speaker: 'A', jp: '今は もう ___3___ ですか。無理を しないで くださいね。お大事に。', id: 'Sekarang apakah sudah tidak apa-apa? Jangan memaksakan diri ya. Semoga lekas sembuh.' }
        ],
        answers: ['休み', '風邪', '大丈夫'],
        distractors: ['働き', '病気'],
        exp: '(1) 学校を休みました = libur/absen sekolah. (2) 風邪をひく = kena masuk angin/flu. (3) 大丈夫 (だいじょうぶ) = tidak apa-apa.'
      },
      {
        title: 'Menghafal Kanji Baru',
        lines: [
          { speaker: 'A', jp: '昨日 習った 新しい ___1___ は もう 覚えましたか。', id: 'Apakah kamu sudah menghafal kanji baru yang dipelajari kemarin?' },
          { speaker: 'B', jp: '読み方は だいたい 分かりましたが、___2___ のが まだ 難しいです。', id: 'Cara bacanya kira-kira sudah paham, tapi menulisnya masih sulit.' },
          { speaker: 'A', jp: '分かります！ 私も 何回も ノートに 書いて 練習して います。', id: 'Saya paham! Saya juga berlatih dengan menulis berkali-kali di buku catatan.' },
          { speaker: 'B', jp: '一日 何個ぐらい 覚えて いますか。', id: 'Satu hari menghafal kira-kira berapa buah?' },
          { speaker: 'A', jp: '五個ずつです。寝る まえに もう一度 見ると、よく ___3___ られますよ。', id: 'Lima buah per hari. Kalau dilihat sekali lagi sebelum tidur, mudah diingat lho.' }
        ],
        answers: ['漢字', '書く', '覚え'],
        distractors: ['英語', '聞く'],
        exp: '(1) 漢字 (かんじ) = huruf kanji (sesuai 読み方). (2) 書くのが難しい = menulisnya sulit. (3) 覚えられます = bisa diingat/dihafalkan.'
      },
      {
        title: 'Pesta Ulang Tahun Teman',
        lines: [
          { speaker: 'A', jp: '今度の 土曜日に、リナさんの 誕生日の ___1___ を しますよ。', id: 'Hari Sabtu depan kita akan mengadakan pesta ulang tahun Rina-san lho.' },
          { speaker: 'B', jp: 'わあ、いいですね！ 何時から どこで しますか。', id: 'Wah, bagus sekali! Mulai jam berapa dan di mana?' },
          { speaker: 'A', jp: '午後 六時から 駅の 近くの レストランです。ぜひ 来て ___2___。', id: 'Mulai jam 6 sore di restoran dekat stasiun. Tolong datang ya.' },
          { speaker: 'B', jp: 'はい、行きます！ プレゼントは 何か 準備しますか。', id: 'Ya, saya datang! Apakah menyiapkan hadiah sesuatu?' },
          { speaker: 'A', jp: 'みんなで きれいな 花と ケーキを ___3___ つもりです。', id: 'Kami semua berencana membelikan bunga indah dan kue.' }
        ],
        answers: ['パーティー', 'ください', '買う'],
        distractors: ['テスト', '売る'],
        exp: '(1) 誕生日のパーティー = pesta ulang tahun. (2) 来てください = tolong datang. (3) 買うつもりです = berencana membeli.'
      },
      {
        title: 'Menelepon Teman di Malam Hari',
        lines: [
          { speaker: 'A', jp: 'もしもし、山田さんですか。今 ちょっと お___1___ しても いいですか。', id: 'Halo, apakah ini Yamada-san? Bolehkah saya berbicara sebentar sekarang?' },
          { speaker: 'B', jp: 'はい、大丈夫ですよ。どうしましたか。', id: 'Ya, tidak apa-apa kok. Ada apa?' },
          { speaker: 'A', jp: '明日の ___2___ の 開始時間を 忘れて しまったんです。', id: 'Saya lupa jam mulai pelajaran besok.' },
          { speaker: 'B', jp: '明日は いつもより 早くて、午前 九時から ですよ。', id: 'Besok lebih pagi dari biasanya, mulai jam 9 pagi lho.' },
          { speaker: 'A', jp: '本当ですか！ ___3___ して よかったです。ありがとう！', id: 'Benarkah! Untung saya menelepon. Terima kasih!' }
        ],
        answers: ['話', '授業', '電話'],
        distractors: ['歌', '散歩'],
        exp: '(1) お話してもいいですか = bolehkah saya berbicara? (2) 授業 (じゅぎょう) = pelajaran/kelas. (3) 電話してよかったです = untung menelepon.'
      },
      {
        title: 'Menonton Film & Membaca Buku',
        lines: [
          { speaker: 'A', jp: '先週 見た 日本の ___1___ は どうでしたか。', id: 'Bagaimana film Jepang yang ditonton minggu lalu?' },
          { speaker: 'B', jp: 'とても 感動しました！ 最後は 少し 泣いて しまいましたよ。', id: 'Sangat menyentuh! Bagian akhirnya saya sampai sedikit menangis lho.' },
          { speaker: 'A', jp: 'そんなに よかったんですか。日本語は 全部 ___2___ ましたか。', id: 'Sebagus itu ya? Apakah bahasa Jepangnya dimengerti semua?' },
          { speaker: 'B', jp: '全部じゃ ありませんが、字幕が あったので よく 分かりました。', id: 'Tidak semua, tapi karena ada teks terjemahan jadi paham dengan baik.' },
          { speaker: 'A', jp: 'いいですね。映画を 見るのは 日本語の ___3___ にも なりますね。', id: 'Bagus ya. Menonton film juga menjadi belajar bahasa Jepang ya.' }
        ],
        answers: ['映画', '分かり', '勉強'],
        distractors: ['新聞', '仕事'],
        exp: '(1) 映画 (えいが) = film (dikonfirmasi kalimat ke-5). (2) 分かりましたか = apakah mengerti? (3) 勉強になります = bermanfaat sebagai pembelajaran.'
      },
      {
        title: 'Bekerja Paruh Waktu di Minimarket',
        lines: [
          { speaker: 'A', jp: 'サントスさんは 最近 とても 忙しそうですね。', id: 'Santos-san akhir-akhir ini kelihatannya sangat sibuk ya.' },
          { speaker: 'B', jp: 'はい、先月から 駅の 前の コンビニで ___1___ を 始めたんです。', id: 'Ya, sejak bulan lalu saya mulai kerja paruh waktu di minimarket depan stasiun.' },
          { speaker: 'A', jp: 'へえ、週に 何回 働いて いますか。', id: 'Wah, seminggu bekerja berapa kali?' },
          { speaker: 'B', jp: '週に 三回、学校の 授業が ___2___ あとで 働きます。', id: 'Seminggu tiga kali, bekerja setelah pelajaran sekolah selesai.' },
          { speaker: 'A', jp: '日本語の 練習にも なって いいですね。でも、___3___ も 大切にして ください。', id: 'Bagus ya karena jadi latihan bahasa Jepang juga. Tapi tolong jaga kesehatan/tubuh juga.' }
        ],
        answers: ['アルバイト', '終わった', '体'],
        distractors: ['旅行', '始まった'],
        exp: '(1) アルバイト = kerja paruh waktu. (2) 終わったあとで = setelah selesai. (3) 体 (からだ) = tubuh/kesehatan.'
      },
      {
        title: 'Memeriksa Jawaban Latihan Soal',
        lines: [
          { speaker: 'A', jp: 'この 練習問題の 三番、もう 解きましたか。', id: 'Latihan soal nomor tiga ini, apakah sudah dikerjakan?' },
          { speaker: 'B', jp: 'はい、やりましたよ。でも、自分の ___1___ が 合って いるか 分かりません。', id: 'Ya, sudah dikerjakan lho. Tapi tidak tahu apakah jawaban saya benar.' },
          { speaker: 'A', jp: '後ろの ページに ___2___ 答えが 書いて ありますよ。一緒に 見ましょう。', id: 'Di halaman belakang tertulis jawaban yang benar lho. Ayo lihat bersama.' },
          { speaker: 'B', jp: 'あ、よかった！ 三番も 四番も 合って いました！', id: 'Ah, syukurlah! Nomor tiga maupun nomor empat benar!' },
          { speaker: 'A', jp: 'すごいですね！ この 調子なら 来月の 試験も ___3___ ですね。', id: 'Hebat ya! Kalau seperti ini ujian bulan depan juga tidak masalah ya.' }
        ],
        answers: ['答え', '正しい', '大丈夫'],
        distractors: ['質問', '悪い'],
        exp: '(1) 答え (こたえ) = jawaban. (2) 正しい答え = jawaban yang benar. (3) 大丈夫 (だいじょうぶ) = tidak masalah/aman.'
      },
      {
        title: 'Rencana Berwisata Bersama Teman',
        lines: [
          { speaker: 'A', jp: '冬休みに 友達と 京都へ ___1___ に 行く つもりです。', id: 'Libur musim dingin saya berencana pergi berwisata ke Kyoto bersama teman.' },
          { speaker: 'B', jp: 'いいですね！ 京都には 古い お寺や 神社が たくさん ありますよ。', id: 'Bagus sekali! Di Kyoto ada banyak kuil Buddha dan kuil Shinto tua lho.' },
          { speaker: 'A', jp: '何日ぐらい 泊まるのが いいと ___2___ か。', id: 'Menurutmu menginap sekitar berapa hari yang bagus?' },
          { speaker: 'B', jp: '三日ぐらい あれば、有名な 場所を ゆっくり 見られますよ。', id: 'Kalau ada sekitar tiga hari, bisa melihat tempat terkenal dengan santai lho.' },
          { speaker: 'A', jp: '分かりました。帰ったら、美味しい ___3___ を 買って きますね。', id: 'Baik. Nanti setelah pulang, saya belikan oleh-oleh yang enak ya.' }
        ],
        answers: ['旅行', '思います', 'お土産'],
        distractors: ['仕事', '言います'],
        exp: '(1) 旅行に行く = pergi berwisata. (2) ～と思いますか = menurutmu bagaimana? (3) お土産 (おみやげ) = oleh-oleh.'
      },
      {
        title: 'Suka Menyanyi di Karaoke',
        lines: [
          { speaker: 'A', jp: 'テストが 終わりましたね！ 今日、みんなで カラオケへ ___1___ か。', id: 'Ujian sudah selesai ya! Hari ini maukah kita pergi ke karaoke bersama?' },
          { speaker: 'B', jp: 'いいですね！ 私は ___2___ を 歌うのが 大好きです。', id: 'Bagus sekali! Saya sangat suka menyanyikan lagu.' },
          { speaker: 'A', jp: 'どんな 曲を よく 歌いますか。', id: 'Lagu seperti apa yang sering kamu nyanyikan?' },
          { speaker: 'B', jp: '日本の アニメの 歌を よく 歌います。山田さんは？', id: 'Saya sering menyanyikan lagu anime Jepang. Yamada-san?' },
          { speaker: 'A', jp: '私は あまり ___3___ じゃ ありませんが、聞くのが 好きですから 楽しみです！', id: 'Saya tidak begitu pandai, tapi karena suka mendengarkan jadi tidak sabar!' }
        ],
        answers: ['行きません', '歌', '上手'],
        distractors: ['行きました', '本'],
        exp: '(1) Ajakan sopan memakai ～ませんか (行きませんか). (2) 歌を歌う = menyanyikan lagu. (3) 上手じゃありません = tidak pandai.'
      },
      {
        title: 'Membaca Berita di Koran & Internet',
        lines: [
          { speaker: 'A', jp: '田中さんは 毎朝 ___1___ を 読みますか。', id: 'Apakah Tanaka-san membaca koran setiap pagi?' },
          { speaker: 'B', jp: 'いいえ、紙の 新聞は 買いませんが、スマートフォンで ニュースを ___2___。', id: 'Tidak, saya tidak membeli koran kertas, tapi melihat berita di smartphone.' },
          { speaker: 'A', jp: '電車の中で 読めるので 便利ですね。', id: 'Praktis ya karena bisa dibaca di dalam kereta.' },
          { speaker: 'B', jp: 'ええ。でも、日本の 新聞には まだ 知らない ___3___ が 多いです。', id: 'Ya. Tapi di koran Jepang masih banyak kata/kosakata yang belum saya tahu.' },
          { speaker: 'A', jp: 'やさしい 日本語の ニュースサイトも ありますから、おすすめですよ。', id: 'Ada juga situs berita bahasa Jepang yang mudah, sangat direkomendasikan lho.' }
        ],
        answers: ['新聞', '見ます', '言葉'],
        distractors: ['手紙', '食べます'],
        exp: '(1) 新聞 (しんぶん) = koran (dikonfirmasi pembicara B). (2) ニュースを見ます = melihat berita. (3) 言葉 (ことば) = kata/kosakata.'
      },
      {
        title: 'Bersih-bersih dan Mencuci Baju',
        lines: [
          { speaker: 'A', jp: '日曜日の 午前中は いつも 何を して いますか。', id: 'Minggu pagi biasanya sedang melakukan apa?' },
          { speaker: 'B', jp: 'まず 部屋の ___1___ を して、それから 服を 洗濯します。', id: 'Pertama membersihkan kamar, lalu mencuci baju.' },
          { speaker: 'A', jp: 'きれい好きですね！ 天気が いい 日は ___2___ が すぐ 乾きますね。', id: 'Suka kebersihan ya! Hari yang cuacanya bagus cucian cepat kering ya.' },
          { speaker: 'B', jp: 'はい、とても 気持ちがいいです。午後は 図書館へ 行って 本を 読みます。', id: 'Ya, rasanya sangat segar. Siangnya saya pergi ke perpustakaan dan membaca buku.' },
          { speaker: 'A', jp: '充実した 休みの 日ですね。私も 今日 部屋を ___3___ に します。', id: 'Hari libur yang produktif ya. Hari ini saya juga akan membuat kamar menjadi bersih.' }
        ],
        answers: ['掃除', '洗濯物', 'きれい'],
        distractors: ['料理', '静か'],
        exp: '(1) 部屋の掃除 = bersih-bersih kamar. (2) 洗濯物 (せんたくもの) = cucian (sesuai 乾きます = kering). (3) きれいにします = membuat menjadi bersih.'
      }
    ]
  }
];

export const QUIZ_TOPIC_GROUPS: QuizTopicGroup[] = RAW_QUIZ_TOPIC_GROUPS.map(
  (group) => ({
    ...group,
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
      const altSentences = Array.isArray(q[3]) ? q[3] : [];
      items.push({
        uid: `${topicGroup.id}-a-${idx}`,
        topicId: topicGroup.id,
        topicTitle: topicGroup.title,
        type: 'arrange',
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
