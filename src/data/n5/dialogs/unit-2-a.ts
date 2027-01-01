import type { QuizDialogRaw } from '@/data/dialogs/types';

export const N5_DIALOGS_UNIT_2_A: QuizDialogRaw[] = [
  // =========================================================================
  // EASY (13 dialogs)
  // =========================================================================
  {
    title: 'Menanyakan Jam Sekarang',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、___1___なんじですか。',
        id: 'Permisi, sekarang jam berapa?',
      },
      {
        speaker: 'B',
        jp: 'えっと、はち___2___じゅっぷんですよ。',
        id: 'Hmm, jam delapan lewat sepuluh menit.',
      },
      {
        speaker: 'A',
        jp: 'あっ、もうはちじじゅっぷんですか。',
        id: 'Wah, sudah jam delapan sepuluh ya.',
      },
      {
        speaker: 'B',
        jp: 'じゅぎょうはなんじ___3___ですか。',
        id: 'Kelasnya mulai dari jam berapa?',
      },
      {
        speaker: 'A',
        jp: 'はちじはんからです。いそぎます！',
        id: 'Dari jam setengah sembilan. Saya buru-buru dulu!',
      },
      {
        speaker: 'B',
        jp: 'はい、きをつけてくださいね。',
        id: 'Baik, hati-hati ya.',
      },
    ],
    answers: ['いま', 'じ', 'から'],
    distractors: ['きのう', 'ふん', 'まで'],
    exp: '「いま」 berarti "sekarang", 「じ」 adalah satuan jam (はちじ = jam 8), dan 「から」 berarti "dari/mulai" untuk menanyakan jam mulai kelas.',
    level: 'easy',
  },
  {
    title: 'Hari Apa Sekarang dan Besok?',
    lines: [
      {
        speaker: 'A',
        jp: 'きょうは___1___ですか。',
        id: 'Hari ini hari apa?',
      },
      {
        speaker: 'B',
        jp: 'きょうはきんようびですよ。',
        id: 'Hari ini hari Jumat.',
      },
      {
        speaker: 'A',
        jp: 'よかった！___2___はどようびですね。',
        id: 'Syukurlah! Besok hari Sabtu ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、どようびは___3___ですか。',
        id: 'Iya, hari Sabtu kamu libur?',
      },
      {
        speaker: 'A',
        jp: 'はい、どようびとにちようびはやすみです。',
        id: 'Iya, hari Sabtu dan Minggu saya libur.',
      },
      {
        speaker: 'B',
        jp: 'いいですね。ゆっくりやすんでください。',
        id: 'Enak sekali. Selamat beristirahat ya.',
      },
    ],
    answers: ['なんようび', 'あした', 'やすみ'],
    distractors: ['なんじ', 'きのう', 'しごと'],
    exp: '「なんようび」 digunakan untuk menanyakan hari dalam seminggu, 「あした」 berarti "besok", dan 「やすみ」 berarti "libur".',
    level: 'easy',
  },
  {
    title: 'Jam Tidur Setiap Malam',
    lines: [
      {
        speaker: 'A',
        jp: 'たなかさんは___1___なんじにねますか。',
        id: 'Tanaka, kamu setiap malam tidur jam berapa?',
      },
      {
        speaker: 'B',
        jp: 'だいたいじゅういちじごろに___2___。',
        id: 'Kira-kira tidur sekitar jam sebelas.',
      },
      {
        speaker: 'A',
        jp: 'はやいですね。わたしはじゅうにじすぎです。',
        id: 'Cepat ya. Saya lewat jam dua belas.',
      },
      {
        speaker: 'B',
        jp: 'ねる___3___、なにかしますか。',
        id: 'Sebelum tidur, kamu melakukan sesuatu?',
      },
      {
        speaker: 'A',
        jp: 'すこしほんをよみます。',
        id: 'Saya membaca buku sebentar.',
      },
      {
        speaker: 'B',
        jp: 'いいですね。わたしもときどきよみます。',
        id: 'Bagus ya. Saya juga kadang-kadang membaca.',
      },
    ],
    answers: ['まいばん', 'ねます', 'まえに'],
    distractors: ['まいあさ', 'おきます', 'あとで'],
    exp: '「まいばん」 berarti "setiap malam", 「ねます」 berarti "tidur", dan 「まえに」 berarti "sebelum" (ねるまえに = sebelum tidur).',
    level: 'easy',
  },
  {
    title: 'Jadwal Kuliah di Hari Senin',
    lines: [
      {
        speaker: 'A',
        jp: '___1___のじゅぎょうはなんじからですか。',
        id: 'Kuliah hari Senin mulai dari jam berapa?',
      },
      {
        speaker: 'B',
        jp: 'あさくじ___2___です。',
        id: 'Dari jam sembilan pagi.',
      },
      {
        speaker: 'A',
        jp: 'なんじ___3___ありますか。',
        id: 'Ada sampai jam berapa?',
      },
      {
        speaker: 'B',
        jp: 'ごごさんじまでです。',
        id: 'Sampai jam tiga sore.',
      },
      {
        speaker: 'A',
        jp: 'すこしながいですね。がんばりましょう。',
        id: 'Lumayan panjang ya. Ayo semangat.',
      },
      {
        speaker: 'B',
        jp: 'はい、いっしょにがんばりましょう。',
        id: 'Iya, ayo semangat bersama.',
      },
    ],
    answers: ['げつようび', 'から', 'まで'],
    distractors: ['にちようび', 'ごろ', 'より'],
    exp: '「げつようび」 adalah hari Senin, 「から」 menandakan waktu mulai ("dari"), dan 「まで」 menandakan waktu selesai ("sampai").',
    level: 'easy',
  },
  {
    title: 'Mencuci Baju di Akhir Pekan',
    lines: [
      {
        speaker: 'A',
        jp: 'いつもいつ___1___をしますか。',
        id: 'Biasanya kamu kapan mencuci baju?',
      },
      {
        speaker: 'B',
        jp: '___2___のあさによくしますよ。',
        id: 'Saya sering mencuci pada hari Sabtu pagi.',
      },
      {
        speaker: 'A',
        jp: 'へえ、___3___はやくおきますか。',
        id: 'Oh, kamu bangun pagi-pagi?',
      },
      {
        speaker: 'B',
        jp: 'はい、しちじごろにおきてあらいます。',
        id: 'Iya, bangun sekitar jam tujuh lalu mencuci.',
      },
      {
        speaker: 'A',
        jp: 'てんきがいいひはきもちがいいですね。',
        id: 'Kalau harinya cerah rasanya menyenangkan ya.',
      },
      {
        speaker: 'B',
        jp: 'ほんとうですね。ふくもすぐかわきます。',
        id: 'Benar sekali. Bajunya juga cepat kering.',
      },
    ],
    answers: ['せんたく', 'どようび', 'あさ'],
    distractors: ['りょうり', 'すいようび', 'よる'],
    exp: '「せんたく」 berarti mencuci pakaian, 「どようび」 adalah hari Sabtu, dan 「あさ」 berarti pagi.',
    level: 'easy',
  },
  {
    title: 'Membersihkan Kamar Bersama',
    lines: [
      {
        speaker: 'A',
        jp: 'へやがすこしきたないですね。___1___をしませんか。',
        id: 'Kamarnya agak kotor ya. Mau bersih-bersih tidak?',
      },
      {
        speaker: 'B',
        jp: 'いいですね。いつしますか。',
        id: 'Ide bagus. Kapan kita lakukan?',
      },
      {
        speaker: 'A',
        jp: '___2___のあさはどうですか。',
        id: 'Bagaimana kalau hari Minggu pagi?',
      },
      {
        speaker: 'B',
        jp: 'はい、じゅうじから___3___しましょう。',
        id: 'Baik, ayo kita lakukan bersama mulai jam sepuluh.',
      },
      {
        speaker: 'A',
        jp: 'わたしはまどをふきますね。',
        id: 'Saya akan mengelap jendela ya.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、わたしはゆかをそうじします。',
        id: 'Kalau begitu, saya akan membersihkan lantai.',
      },
    ],
    answers: ['そうじ', 'にちようび', 'いっしょに'],
    distractors: ['かいもの', 'かようび', 'ひとりで'],
    exp: '「そうじ」 berarti bersih-bersih, 「にちようび」 adalah hari Minggu, dan 「いっしょに」 berarti bersama-sama.',
    level: 'easy',
  },
  {
    title: 'Menanyakan Tanggal Ulang Tahun',
    lines: [
      {
        speaker: 'A',
        jp: 'さくらさんの___1___はいつですか。',
        id: 'Ulang tahun Sakura kapan?',
      },
      {
        speaker: 'B',
        jp: 'し___2___とおかです。',
        id: 'Tanggal sepuluh April.',
      },
      {
        speaker: 'A',
        jp: 'あ、もうすぐですね！',
        id: 'Oh, sebentar lagi ya!',
      },
      {
        speaker: 'B',
        jp: 'はい。リナさんのたんじょうびは___3___ですか。',
        id: 'Iya. Kalau ulang tahun Rina kapan?',
      },
      {
        speaker: 'A',
        jp: 'わたしはじゅういちがついつかです。',
        id: 'Saya tanggal lima November.',
      },
      {
        speaker: 'B',
        jp: 'おぼえておきますね。',
        id: 'Akan saya ingat ya.',
      },
    ],
    answers: ['たんじょうび', 'がつ', 'いつ'],
    distractors: ['やすみ', 'にち', 'どこ'],
    exp: '「たんじょうび」 berarti ulang tahun, 「がつ」 adalah akhiran nama bulan (しがつ = April), dan 「いつ」 berarti "kapan".',
    level: 'easy',
  },
  {
    title: 'Kegiatan Kemarin Sore',
    lines: [
      {
        speaker: 'A',
        jp: '___1___の___2___、なにをしましたか。',
        id: 'Kemarin sore kamu melakukan apa?',
      },
      {
        speaker: 'B',
        jp: 'としょかんでにほんごを___3___。',
        id: 'Saya belajar bahasa Jepang di perpustakaan.',
      },
      {
        speaker: 'A',
        jp: 'なんじまでべんきょうしましたか。',
        id: 'Belajar sampai jam berapa?',
      },
      {
        speaker: 'B',
        jp: 'ごじまでべんきょうして、うちへかえりました。',
        id: 'Belajar sampai jam lima, lalu pulang ke rumah.',
      },
      {
        speaker: 'A',
        jp: 'えらいですね。テストがんばりましょう。',
        id: 'Rajin sekali ya. Ayo semangat untuk ujiannya.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。',
        id: 'Terima kasih banyak.',
      },
    ],
    answers: ['きのう', 'ごご', 'べんきょうしました'],
    distractors: ['あした', 'ごぜん', 'べんきょうします'],
    exp: '「きのう」 berarti "kemarin", 「ごご」 berarti "siang/sore (PM)", dan karena lampau digunakan bentuk 「べんきょうしました」.',
    level: 'easy',
  },
  {
    title: 'Jam Kerja di Kantor',
    lines: [
      {
        speaker: 'A',
        jp: 'ケンさんの___1___はなんじからですか。',
        id: 'Kantor Ken buka/mulai jam berapa?',
      },
      {
        speaker: 'B',
        jp: 'あさはちじはんに___2___。',
        id: 'Mulai pada jam setengah sembilan pagi.',
      },
      {
        speaker: 'A',
        jp: 'なんじに___3___か。',
        id: 'Selesai jam berapa?',
      },
      {
        speaker: 'B',
        jp: 'ごごごじはんにおわります。',
        id: 'Selesai pada jam setengah enam sore.',
      },
      {
        speaker: 'A',
        jp: 'まいにちおつかれさまです。',
        id: 'Terima kasih atas kerja kerasnya setiap hari.',
      },
      {
        speaker: 'B',
        jp: 'いえいえ、ありがとうございます。',
        id: 'Tidak apa-apa, terima kasih kembali.',
      },
    ],
    answers: ['かいしゃ', 'はじまります', 'おわります'],
    distractors: ['がっこう', 'あきます', 'やすみます'],
    exp: '「かいしゃ」 berarti perusahaan/kantor, 「はじまります」 berarti "mulai", dan 「おわります」 berarti "selesai".',
    level: 'easy',
  },
  {
    title: 'Rencana Hari Libur Minggu Ini',
    lines: [
      {
        speaker: 'A',
        jp: '___1___のにちようびはどこかへいきますか。',
        id: 'Hari Minggu pekan ini kamu pergi ke suatu tempat?',
      },
      {
        speaker: 'B',
        jp: 'はい、ともだちとこうえんへ___2___。',
        id: 'Iya, saya akan pergi ke taman bersama teman.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。なにかたべますか。',
        id: 'Asyik ya. Mau makan sesuatu?',
      },
      {
        speaker: 'B',
        jp: 'ええ、おべんとうをつくってもっていきます。',
        id: 'Iya, saya akan membuat bekal dan membawanya.',
      },
      {
        speaker: 'A',
        jp: 'たのしい___3___になりそうですね。',
        id: 'Sepertinya akan menjadi hari libur yang menyenangkan ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、とてもたのしみです。',
        id: 'Iya, saya sangat menantikannya.',
      },
    ],
    answers: ['こんしゅう', 'いきます', 'やすみ'],
    distractors: ['せんしゅう', 'いきました', 'しごと'],
    exp: '「こんしゅう」 berarti "minggu ini", 「いきます」 adalah bentuk sekarang/rencana ("akan pergi"), dan 「やすみ」 berarti hari libur.',
    level: 'easy',
  },
  {
    title: 'Sibuk atau Senggang Hari Ini?',
    lines: [
      {
        speaker: 'A',
        jp: 'ユキさん、___1___は___2___ですか。',
        id: 'Yuki, apakah hari ini kamu sibuk?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、ごごは___3___ですよ。',
        id: 'Tidak, sore ini saya senggang kok.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、さんじごろコーヒーをのみませんか。',
        id: 'Kalau begitu, mau minum kopi sekitar jam tiga?',
      },
      {
        speaker: 'B',
        jp: 'いいですね！ぜひいきましょう。',
        id: 'Boleh sekali! Ayo kita pergi.',
      },
      {
        speaker: 'A',
        jp: 'えきのまえのカフェはどうですか。',
        id: 'Bagaimana kalau kafe di depan stasiun?',
      },
      {
        speaker: 'B',
        jp: 'はい、さんじにえきのまえであいましょう。',
        id: 'Baik, mari kita bertemu di depan stasiun jam tiga.',
      },
    ],
    answers: ['きょう', 'いそがしい', 'ひま'],
    distractors: ['きのう', 'たのしい', 'げんき'],
    exp: '「きょう」 berarti "hari ini", 「いそがしい」 berarti "sibuk", dan 「ひま」 berarti "senggang/luang".',
    level: 'easy',
  },
  {
    title: 'Mengatur Alarm di Ponsel',
    lines: [
      {
        speaker: 'A',
        jp: '___1___なんじに___2___か。',
        id: 'Setiap pagi kamu bangun jam berapa?',
      },
      {
        speaker: 'B',
        jp: 'ろくじにおきます。',
        id: 'Saya bangun jam enam.',
      },
      {
        speaker: 'A',
        jp: 'すごいですね。めざましどけいをつかいますか。',
        id: 'Hebat ya. Apakah kamu memakai jam weker?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、いつも___3___のアラームをつかいます。',
        id: 'Tidak, saya selalu memakai alarm ponsel.',
      },
      {
        speaker: 'A',
        jp: 'なるほど、べんりですね。',
        id: 'Oh begitu, praktis ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、ねぼうしないようにふたつかけます。',
        id: 'Iya, saya pasang dua alarm supaya tidak kesiangan.',
      },
    ],
    answers: ['まいあさ', 'おきます', 'けいたい'],
    distractors: ['まいばん', 'ねます', 'かばん'],
    exp: '「まいあさ」 berarti "setiap pagi", 「おきます」 berarti "bangun tidur", dan 「けいたい」 berarti "ponsel/HP".',
    level: 'easy',
  },
  {
    title: 'Makan Siang di Jam Istirahat',
    lines: [
      {
        speaker: 'A',
        jp: '___1___は___2___からですか。',
        id: 'Istirahat makan siang mulai jam berapa?',
      },
      {
        speaker: 'B',
        jp: 'じゅうにじからいちじまでです。',
        id: 'Dari jam dua belas sampai jam satu.',
      },
      {
        speaker: 'A',
        jp: 'きょうはどこでひるごはんを___3___か。',
        id: 'Hari ini mau makan siang di mana?',
      },
      {
        speaker: 'B',
        jp: 'しょくどうでラーメンをたべます。',
        id: 'Saya akan makan ramen di kantin.',
      },
      {
        speaker: 'A',
        jp: 'わたしもいっしょにいってもいいですか。',
        id: 'Bolehkah saya ikut pergi bersama?',
      },
      {
        speaker: 'B',
        jp: 'もちろんです！じゅうにじにいきましょう。',
        id: 'Tentu saja! Ayo kita pergi jam dua belas.',
      },
    ],
    answers: ['ひるやすみ', 'なんじ', 'たべます'],
    distractors: ['なつやすみ', 'いつ', 'のみます'],
    exp: '「ひるやすみ」 berarti istirahat siang, 「なんじ」 berarti "jam berapa", dan 「たべます」 berarti "makan".',
    level: 'easy',
  },

  // =========================================================================
  // MEDIUM (10 dialogs)
  // =========================================================================
  {
    title: 'Janji Makan Malam Minggu Depan',
    lines: [
      {
        speaker: 'A',
        jp: '___1___の___2___、いっしょにばんごはんをたべませんか。',
        id: 'Jumat minggu depan, mau makan malam bersama?',
      },
      {
        speaker: 'B',
        jp: 'いいですね。___3___のしちじごろはどうですか。',
        id: 'Ide bagus. Bagaimana kalau malam sekitar jam tujuh?',
      },
      {
        speaker: 'A',
        jp: 'だいじょうぶです。なんのりょうりがいいですか。',
        id: 'Bisa kok. Mau masakan apa?',
      },
      {
        speaker: 'B',
        jp: 'あたらしいインドネシアりょうりのみせはどうですか。',
        id: 'Bagaimana kalau restoran masakan Indonesia yang baru?',
      },
      {
        speaker: 'A',
        jp: 'わあ、いいですね！わたしがよやくしておきます。',
        id: 'Wah, bagus sekali! Saya yang akan memesannya dulu.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。たのしみにしていますね。',
        id: 'Terima kasih banyak. Saya menantikannya ya.',
      },
    ],
    answers: ['らいしゅう', 'きんようび', 'よる'],
    distractors: ['せんしゅう', 'もくようび', 'あさ'],
    exp: '「らいしゅう」 berarti "minggu depan", 「きんようび」 adalah "hari Jumat", dan 「よる」 berarti "malam".',
    level: 'medium',
  },
  {
    title: 'Jadwal Liburan Bulan Depan',
    lines: [
      {
        speaker: 'A',
        jp: '___1___のやすみにどんな___2___がありますか。',
        id: 'Pada libur bulan depan, kamu punya rencana apa?',
      },
      {
        speaker: 'B',
        jp: 'かぞくときょうとへ___3___にいきます。',
        id: 'Saya akan pergi berwisata ke Kyoto bersama keluarga.',
      },
      {
        speaker: 'A',
        jp: 'いいですね！なんにちかんいきますか。',
        id: 'Asyik sekali! Pergi selama berapa hari?',
      },
      {
        speaker: 'B',
        jp: 'みっかかんです。おてらをたくさんみます。',
        id: 'Selama tiga hari. Kami akan melihat banyak kuil.',
      },
      {
        speaker: 'A',
        jp: 'しゃしんをたくさんとってきてくださいね。',
        id: 'Ambil banyak foto lalu tunjukkan ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、おみやげもかってきますね。',
        id: 'Baik, saya juga akan membelikan oleh-oleh.',
      },
    ],
    answers: ['らいげつ', 'よてい', 'りょこう'],
    distractors: ['せんげつ', 'しゅくだい', 'しごと'],
    exp: '「らいげつ」 berarti "bulan depan", 「よてい」 berarti "rencana/jadwal", dan 「りょこう」 berarti "wisata/perjalanan".',
    level: 'medium',
  },
  {
    title: 'Perbedaan Waktu di Dua Negara',
    lines: [
      {
        speaker: 'A',
        jp: '___1___は___2___なんじですか。',
        id: 'Di Jepang sekarang jam berapa?',
      },
      {
        speaker: 'B',
        jp: 'いまごごくじですよ。',
        id: 'Sekarang jam sembilan malam.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。ジャカルタはいまごごしちじです。',
        id: 'Oh begitu. Di Jakarta sekarang jam tujuh malam.',
      },
      {
        speaker: 'B',
        jp: 'に___3___ちがいますね。',
        id: 'Berbeda dua jam ya.',
      },
      {
        speaker: 'A',
        jp: 'はい、だからでんわしやすいです。',
        id: 'Iya, makanya mudah untuk menelepon.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。またしゅうまつにはなしましょう。',
        id: 'Benar ya. Mari mengobrol lagi akhir pekan nanti.',
      },
    ],
    answers: ['にほん', 'いま', 'じかん'],
    distractors: ['くに', 'あした', 'じ'],
    exp: '「にほん」 berarti "Jepang", 「いま」 berarti "sekarang", dan 「じかん」 digunakan untuk durasi waktu (にじかん = 2 jam, berbeda dengan にじ = jam 2).',
    level: 'medium',
  },
  {
    title: 'Rutinitas Sore Setelah Pulang Kerja',
    lines: [
      {
        speaker: 'A',
        jp: 'うちへ___1___、いつもなにをしますか。',
        id: 'Setelah pulang ke rumah, biasanya kamu melakukan apa?',
      },
      {
        speaker: 'B',
        jp: 'まず___2___をあびます。それからすこしやすみます。',
        id: 'Pertama-tama saya mandi pancuran. Lalu istirahat sebentar.',
      },
      {
        speaker: 'A',
        jp: '___3___はなんじごろたべますか。',
        id: 'Makan malamnya sekitar jam berapa?',
      },
      {
        speaker: 'B',
        jp: 'しちじはんごろにつくってたべます。',
        id: 'Saya masak dan makan sekitar jam setengah delapan.',
      },
      {
        speaker: 'A',
        jp: 'まいにちじぶんでつくりますか。すごいですね。',
        id: 'Setiap hari masak sendiri? Hebat sekali ya.',
      },
      {
        speaker: 'B',
        jp: 'いそがしいときはコンビニでかいますよ。',
        id: 'Kalau sedang sibuk saya beli di minimarket kok.',
      },
    ],
    answers: ['かえってから', 'シャワー', 'ばんごはん'],
    distractors: ['かえるまえに', 'おふろ', 'あさごはん'],
    exp: '「かえってから」 berarti "setelah pulang", 「シャワー」 dipasangkan dengan kata kerja 「あびます」 (mandi pancuran), dan 「ばんごはん」 berarti "makan malam".',
    level: 'medium',
  },
  {
    title: 'Bekerja Paruh Waktu di Hari Rabu dan Jumat',
    lines: [
      {
        speaker: 'A',
        jp: 'アディさんは___1___をしていますか。',
        id: 'Adi, apakah kamu bekerja paruh waktu?',
      },
      {
        speaker: 'B',
        jp: 'はい、パンやではたらいています。',
        id: 'Iya, saya bekerja di toko roti.',
      },
      {
        speaker: 'A',
        jp: 'なんようびにはたらきますか。',
        id: 'Hari apa saja kamu bekerja?',
      },
      {
        speaker: 'B',
        jp: '___2___ときんようびのよるです。',
        id: 'Hari Rabu dan Jumat malam.',
      },
      {
        speaker: 'A',
        jp: 'べんきょうとしごと、___3___ですね。',
        id: 'Belajar dan bekerja, pasti berat/melelahkan ya.',
      },
      {
        speaker: 'B',
        jp: 'すこしたいへんですが、たのしいですよ。',
        id: 'Agak berat sih, tapi menyenangkan kok.',
      },
    ],
    answers: ['アルバイト', 'すいようび', 'たいへん'],
    distractors: ['スポーツ', 'かようび', 'かんたん'],
    exp: '「アルバイト」 berarti kerja paruh waktu, 「すいようび」 adalah hari Rabu, dan 「たいへん」 berarti berat/melelahkan.',
    level: 'medium',
  },
  {
    title: 'Lupa Membawa Jam Tangan',
    lines: [
      {
        speaker: 'A',
        jp: 'しまった！うちに___1___を___2___。',
        id: 'Aduh! Saya lupa membawa jam tangan di rumah.',
      },
      {
        speaker: 'B',
        jp: 'だいじょうぶですか。スマホでじかんを___3___ことができますよ。',
        id: 'Tidak apa-apa? Kamu bisa melihat waktu di ponsel kok.',
      },
      {
        speaker: 'A',
        jp: 'そうですね。でも、きょうはテストがあります。',
        id: 'Benar juga. Tapi hari ini ada ujian.',
      },
      {
        speaker: 'B',
        jp: 'テストのときはスマホがつかえませんね。',
        id: 'Saat ujian ponsel tidak boleh dipakai ya.',
      },
      {
        speaker: 'A',
        jp: 'きょうしつにとけいがありますか。',
        id: 'Apakah di ruang kelas ada jam dinding?',
      },
      {
        speaker: 'B',
        jp: 'はい、まえのかべにありますからあんしんしてください。',
        id: 'Iya, ada di dinding depan jadi tenang saja.',
      },
    ],
    answers: ['とけい', 'わすれました', 'みる'],
    distractors: ['かぎ', 'おぼえました', 'きく'],
    exp: '「とけい」 berarti jam/jam tangan, 「わすれました」 berarti "lupa/tertinggal", dan 「みる」 dalam bentuk kamus sebelum 「ことができます」 berarti "bisa melihat".',
    level: 'medium',
  },
  {
    title: 'Merencanakan Pesta Ulang Tahun Teman',
    lines: [
      {
        speaker: 'A',
        jp: 'らいしゅうのどようび、ミカさんのたんじょうび___1___をしませんか。',
        id: 'Sabtu minggu depan, mau mengadakan pesta ulang tahun Mika?',
      },
      {
        speaker: 'B',
        jp: 'いいですね！どこでしますか。',
        id: 'Bagus sekali! Di mana kita adakan?',
      },
      {
        speaker: 'A',
        jp: 'わたしのうちでしましょう。ケーキもつくります。',
        id: 'Ayo di rumah saya. Saya juga akan membuat kue.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、わたしは___2___を___3___ね。',
        id: 'Kalau begitu, saya akan membeli hadiahnya ya.',
      },
      {
        speaker: 'A',
        jp: 'ミカさんにはまだないしょにしましょう。',
        id: 'Mari kita rahasiakan dulu dari Mika.',
      },
      {
        speaker: 'B',
        jp: 'はい、びっくりするとおもいますよ！',
        id: 'Iya, saya rasa dia pasti akan terkejut!',
      },
    ],
    answers: ['パーティー', 'プレゼント', 'かいます'],
    distractors: ['テスト', 'てがみ', 'うります'],
    exp: '「パーティー」 berarti pesta, 「プレゼント」 berarti hadiah/kado, dan 「かいます」 berarti membeli.',
    level: 'medium',
  },
  {
    title: 'Minggu Lalu Sangat Sibuk',
    lines: [
      {
        speaker: 'A',
        jp: '___1___はテストがたくさんあって、とても___2___。',
        id: 'Minggu lalu ada banyak ujian, jadi sangat sibuk.',
      },
      {
        speaker: 'B',
        jp: 'ほんとうにおつかれさまでした。___3___でしょう？',
        id: 'Benar-benar kerja keras ya. Pasti capek kan?',
      },
      {
        speaker: 'A',
        jp: 'はい、まいばんおそくまでべんきょうしました。',
        id: 'Iya, setiap malam saya belajar sampai larut.',
      },
      {
        speaker: 'B',
        jp: 'こんしゅうはすこしひまですか。',
        id: 'Apakah minggu ini agak senggang?',
      },
      {
        speaker: 'A',
        jp: 'ええ、こんしゅうはゆっくりねたいです。',
        id: 'Iya, minggu ini saya ingin tidur dengan santai.',
      },
      {
        speaker: 'B',
        jp: 'そうしてくださいね。からだにきをつけて。',
        id: 'Silakan lakukan itu ya. Jaga kesehatanmu.',
      },
    ],
    answers: ['せんしゅう', 'いそがしかったです', 'つかれた'],
    distractors: ['らいしゅう', 'いそがしいです', 'あそんだ'],
    exp: '「せんしゅう」 berarti "minggu lalu", 「いそがしかったです」 adalah bentuk lampau dari いそがしい, dan 「つかれた」 adalah bentuk biasa lampau sebelum 「でしょう」 ("pasti capek kan?").',
    level: 'medium',
  },
  {
    title: 'Mencatat Jadwal di Kalender Ponsel',
    lines: [
      {
        speaker: 'A',
        jp: 'いつもよていをどこに___1___か。',
        id: 'Kamu biasanya mencatat jadwal di mana?',
      },
      {
        speaker: 'B',
        jp: 'スマホの___2___にかきますよ。',
        id: 'Saya mencatatnya di kalender ponsel.',
      },
      {
        speaker: 'A',
        jp: 'へえ、てちょうはつかいませんか。',
        id: 'Oh, kamu tidak memakai buku agenda?',
      },
      {
        speaker: 'B',
        jp: 'スマホならつうちがきますから、___3___。',
        id: 'Kalau di ponsel ada notifikasi, jadi tidak lupa.',
      },
      {
        speaker: 'A',
        jp: 'たしかにべんりですね。わたしもつかってみます。',
        id: 'Memang praktis ya. Saya juga akan coba memakainya.',
      },
      {
        speaker: 'B',
        jp: 'ぜひつかってみてください。',
        id: 'Silakan dicoba ya.',
      },
    ],
    answers: ['かきます', 'カレンダー', 'わすれません'],
    distractors: ['よみます', 'カメラ', 'わかりません'],
    exp: '「かきます」 berarti "menulis/mencatat", 「カレンダー」 berarti "kalender", dan 「わすれません」 berarti "tidak lupa".',
    level: 'medium',
  },
  {
    title: 'Mengubah Waktu Janji Bertemu',
    lines: [
      {
        speaker: 'A',
        jp: 'あしたの___1___のことなんですが、すこしいいですか。',
        id: 'Soal janji besok, boleh bicara sebentar?',
      },
      {
        speaker: 'B',
        jp: 'はい、どうしましたか。',
        id: 'Iya, ada apa?',
      },
      {
        speaker: 'A',
        jp: '___2___じゅうじはきゅうにようじができました。',
        id: 'Jam sepuluh pagi mendadak ada urusan.',
      },
      {
        speaker: 'B',
        jp: 'そうですか。じゃあ、___3___にじはどうですか。',
        id: 'Oh begitu. Kalau begitu, bagaimana jam dua siang?',
      },
      {
        speaker: 'A',
        jp: 'にじならだいじょうぶです！すみません。',
        id: 'Kalau jam dua bisa! Maaf ya.',
      },
      {
        speaker: 'B',
        jp: 'いいえ、きにしないでください。では、あしたにじに。',
        id: 'Tidak apa-apa, jangan dipikirkan. Sampai jumpa besok jam dua.',
      },
    ],
    answers: ['やくそく', 'ごぜん', 'ごご'],
    distractors: ['しつもん', 'まいあさ', 'まいばん'],
    exp: '「やくそく」 berarti "janji", 「ごぜん」 berarti "pagi/AM", dan 「ごご」 berarti "siang/sore/PM".',
    level: 'medium',
  },
];
