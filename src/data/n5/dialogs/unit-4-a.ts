import type { QuizDialogRaw } from '@/data/dialogs/types';

export const N5_DIALOGS_UNIT_4_A: QuizDialogRaw[] = [
  {
    title: 'Sarapan Roti dan Susu di Rumah',
    lines: [
      {
        speaker: 'A',
        jp: 'おはようございます。きょうの___1___はなんですか。',
        id: 'Selamat pagi. Sarapan hari ini apa?',
      },
      {
        speaker: 'B',
        jp: '___2___とたまごですよ。',
        id: 'Roti dan telur.',
      },
      {
        speaker: 'A',
        jp: 'おいしそうですね。のみものはありますか。',
        id: 'Kelihatannya enak ya. Apakah ada minuman?',
      },
      {
        speaker: 'B',
        jp: 'はい、つめたい___3___があります。',
        id: 'Ya, ada susu dingin.',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。いただきます！',
        id: 'Terima kasih. Selamat makan!',
      },
      {
        speaker: 'B',
        jp: 'たくさんたべてくださいね。',
        id: 'Makan yang banyak ya.',
      },
    ],
    answers: ['朝ごはん', 'パン', '牛乳'],
    distractors: ['晩ごはん', 'ごはん', 'おちゃ'],
    exp: '1) 「朝ごはん」 berarti sarapan, sesuai dengan sapaan pagi. 2) 「パン」 berarti roti. 3) 「牛乳」 berarti susu, minuman yang umum saat sarapan.',
    level: 'easy',
  },
  {
    title: 'Memilih Minuman di Kafe',
    lines: [
      {
        speaker: 'A',
        jp: 'いらっしゃいませ。なにになさいますか。',
        id: 'Selamat datang. Anda ingin memesan apa?',
      },
      {
        speaker: 'B',
        jp: '___1___をおねがいします。',
        id: 'Saya pesan kopi, tolong.',
      },
      {
        speaker: 'A',
        jp: 'あついのですか、___2___のですか。',
        id: 'Yang panas atau yang dingin?',
      },
      {
        speaker: 'B',
        jp: 'きょうはあついですから、つめたいのを___3___。',
        id: 'Karena hari ini panas, tolong yang dingin.',
      },
      {
        speaker: 'A',
        jp: 'かしこまりました。しょうしょうおまちください。',
        id: 'Baik, dimengerti. Mohon tunggu sebentar.',
      },
      {
        speaker: 'B',
        jp: 'はい、ありがとうございます。',
        id: 'Baik, terima kasih.',
      },
    ],
    answers: ['コーヒー', 'つめたい', 'ください'],
    distractors: ['スープ', 'あまい', 'あげます'],
    exp: '1) 「コーヒー」 berarti kopi. 2) 「つめたい」 berarti dingin (untuk benda/minuman), lawan dari 「あつい」. 3) 「ください」 digunakan untuk meminta/memesan sesuatu dengan sopan.',
    level: 'easy',
  },
  {
    title: 'Makan Siang di Kantin Sekolah',
    lines: [
      {
        speaker: 'A',
        jp: 'もうじゅうにじですね。___1___をたべにいきましょう。',
        id: 'Sudah jam dua belas ya. Ayo pergi makan siang.',
      },
      {
        speaker: 'B',
        jp: 'いいですね。きょうのしょくどうはなにがありますか。',
        id: 'Ide bagus. Hari ini di kantin ada apa saja?',
      },
      {
        speaker: 'A',
        jp: 'さかなと___2___のていしょくがありますよ。',
        id: 'Ada paket makanan ikan dan daging.',
      },
      {
        speaker: 'B',
        jp: 'わたしはにくにします。ここのごはんはいつも___3___ですね。',
        id: 'Saya pilih daging. Makanan di sini selalu enak ya.',
      },
      {
        speaker: 'A',
        jp: 'ほんとうですね。やすくてとてもおいしいです。',
        id: 'Benar sekali. Murah dan sangat enak.',
      },
      {
        speaker: 'B',
        jp: 'はやくいきましょう。おなかがすきました。',
        id: 'Ayo cepat pergi. Saya sudah lapar.',
      },
    ],
    answers: ['昼ごはん', 'にく', 'おいしい'],
    distractors: ['朝ごはん', 'たまご', 'からい'],
    exp: '1) 「昼ごはん」 berarti makan siang (jam 12). 2) 「にく」 berarti daging, sesuai pilihan pembicara B di baris berikutnya. 3) 「おいしい」 berarti enak.',
    level: 'easy',
  },
  {
    title: 'Buah-buahan di Atas Meja',
    lines: [
      {
        speaker: 'A',
        jp: '___1___のうえにくだものがありますね。',
        id: 'Di atas meja ada buah-buahan ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、きのうスーパーで___2___とみかんをかいました。',
        id: 'Ya, kemarin saya membeli apel dan jeruk di supermarket.',
      },
      {
        speaker: 'A',
        jp: 'ひとつたべてもいいですか。',
        id: 'Bolehkah saya makan satu?',
      },
      {
        speaker: 'B',
        jp: 'はい、どうぞ。このりんごはとても___3___ですよ。',
        id: 'Ya, silakan. Apel ini sangat manis lho.',
      },
      {
        speaker: 'A',
        jp: 'わあ、ほんとうにあまくておいしいです！',
        id: 'Wah, benar-benar manis dan enak!',
      },
      {
        speaker: 'B',
        jp: 'よかったですね。みかんもどうぞ。',
        id: 'Syukurlah. Silakan coba jeruknya juga.',
      },
    ],
    answers: ['テーブル', 'りんご', 'あまい'],
    distractors: ['キッチン', 'たまご', 'からい'],
    exp: '1) 「テーブル」 berarti meja. 2) 「りんご」 berarti apel, sesuai kalimat pembicara B yang menyebut 「このりんご」. 3) 「あまい」 berarti manis.',
    level: 'easy',
  },
  {
    title: 'Memesan Air Minum di Restoran',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、___1___をください。',
        id: 'Permisi, minta air putihnya.',
      },
      {
        speaker: 'B',
        jp: 'はい、おいくつおもちしましょうか。',
        id: 'Baik, berapa gelas yang perlu saya bawakan?',
      },
      {
        speaker: 'A',
        jp: '___2___おねがいします。',
        id: 'Tolong dua gelas.',
      },
      {
        speaker: 'B',
        jp: 'かしこまりました。___3___おもちします。',
        id: 'Baik, dimengerti. Saya akan segera membawakannya.',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。',
        id: 'Terima kasih.',
      },
      {
        speaker: 'B',
        jp: 'おまたせいたしました。どうぞ。',
        id: 'Maaf sudah menunggu. Silakan.',
      },
    ],
    answers: ['おみず', 'ふたつ', 'すぐ'],
    distractors: ['おちゃ', 'みっつ', 'まだ'],
    exp: '1) 「おみず」 berarti air putih (bentuk sopan dari 「みず」). 2) 「ふたつ」 berarti dua buah/gelas. 3) 「すぐ」 berarti segera.',
    level: 'easy',
  },
  {
    title: 'Suka Ikan atau Daging?',
    lines: [
      {
        speaker: 'A',
        jp: 'たなかさんは___1___とにくとどちらがすきですか。',
        id: 'Tanaka-san lebih suka ikan atau daging?',
      },
      {
        speaker: 'B',
        jp: 'わたしはさかなのほうが___2___です。',
        id: 'Saya lebih suka ikan.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。___3___もよくたべますか。',
        id: 'Begitu ya. Apakah kamu juga sering makan sayur?',
      },
      {
        speaker: 'B',
        jp: 'はい、サラダがすきですから、まいにちたべます。',
        id: 'Ya, karena saya suka salad, saya makan setiap hari.',
      },
      {
        speaker: 'A',
        jp: 'からだにいいですね。わたしもやさいをたくさんたべたいです。',
        id: 'Bagus untuk kesehatan ya. Saya juga ingin makan banyak sayur.',
      },
      {
        speaker: 'B',
        jp: 'こんどいっしょにおいしいサラダをたべましょう。',
        id: 'Lain kali ayo makan salad yang enak bersama-sama.',
      },
    ],
    answers: ['さかな', 'すき', 'やさい'],
    distractors: ['たまご', 'きらい', 'くだもの'],
    exp: '1) 「さかな」 berarti ikan, merujuk pada jawaban B. 2) 「すき」 berarti suka (pola Aのほうがすきです). 3) 「やさい」 berarti sayuran, sesuai konteks salad dan baris kelima.',
    level: 'easy',
  },
  {
    title: 'Makan Kari Pedas Bersama Teman',
    lines: [
      {
        speaker: 'A',
        jp: 'きょうの晩ごはんは___1___ですよ。',
        id: 'Makan malam hari ini adalah kari lho.',
      },
      {
        speaker: 'B',
        jp: 'わあ、たのしみです。いただきます！',
        id: 'Wah, saya tidak sabar. Selamat makan!',
      },
      {
        speaker: 'A',
        jp: 'どうですか。おいしいですか。',
        id: 'Bagaimana? Apakah enak?',
      },
      {
        speaker: 'B',
        jp: 'おいしいですが、すこし___2___ですね！',
        id: 'Enak, tapi agak pedas ya!',
      },
      {
        speaker: 'A',
        jp: 'ほんとうですか。おみずを___3___か。',
        id: 'Benarkah? Apakah kamu mau minum air?',
      },
      {
        speaker: 'B',
        jp: 'はい、おねがいします。でも、とてもおいしいです。',
        id: 'Ya, tolong. Tapi ini sangat enak.',
      },
    ],
    answers: ['カレー', 'からい', 'のみます'],
    distractors: ['サラダ', 'あまい', 'たべます'],
    exp: '1) 「カレー」 berarti kari. 2) 「からい」 berarti pedas, sesuai reaksi ingin minum air. 3) 「のみます」 berarti minum, cocok dengan objek 「おみず」.',
    level: 'easy',
  },
  {
    title: 'Minum Teh Hangat di Sore Hari',
    lines: [
      {
        speaker: 'A',
        jp: 'そとはさむいですね。___1___のみものがほしいです。',
        id: 'Di luar dingin ya. Saya ingin minuman yang panas/hangat.',
      },
      {
        speaker: 'B',
        jp: 'では、___2___をいれましょうか。',
        id: 'Kalau begitu, bagaimana kalau saya seduhkan teh?',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。うれしいです。',
        id: 'Terima kasih. Saya senang sekali.',
      },
      {
        speaker: 'B',
        jp: 'あまい___3___もありますよ。いっしょにどうぞ。',
        id: 'Ada kue manis juga lho. Silakan dinikmati bersama.',
      },
      {
        speaker: 'A',
        jp: 'わあ、おいしそう！おちゃとよくあいますね。',
        id: 'Wah, kelihatannya enak! Cocok sekali dengan teh ya.',
      },
      {
        speaker: 'B',
        jp: 'ゆっくりやすんでくださいね。',
        id: 'Silakan beristirahat dengan santai ya.',
      },
    ],
    answers: ['あつい', 'おちゃ', 'ケーキ'],
    distractors: ['つめたい', 'ジュース', 'パン'],
    exp: '1) 「あつい」 berarti panas, cocok untuk cuaca dingin. 2) 「おちゃ」 berarti teh, sesuai penyebutan ulang oleh A. 3) 「ケーキ」 berarti kue, cocok dengan kata sifat 「あまい」 (manis).',
    level: 'easy',
  },
  {
    title: 'Membeli Telur dan Sayur di Supermarket',
    lines: [
      {
        speaker: 'A',
        jp: 'これからスーパーへいきます。なにかかいますか。',
        id: 'Sebentar lagi saya mau ke supermarket. Mau beli sesuatu?',
      },
      {
        speaker: 'B',
        jp: '___1___がもうありませんから、かってください。',
        id: 'Karena telur sudah habis, tolong belikan ya.',
      },
      {
        speaker: 'A',
        jp: 'わかりました。___2___はいりますか。',
        id: 'Mengerti. Apakah perlu sayuran?',
      },
      {
        speaker: 'B',
        jp: 'はい、にんじんとキャベツをおねがいします。',
        id: 'Ya, tolong wortel dan kubis.',
      },
      {
        speaker: 'A',
        jp: 'こんやはなにを___3___か。',
        id: 'Malam ini kamu mau memasak apa?',
      },
      {
        speaker: 'B',
        jp: 'あたたかいスープをつくりますよ。',
        id: 'Saya akan membuat sup hangat.',
      },
    ],
    answers: ['たまご', 'やさい', 'つくります'],
    distractors: ['さかな', 'くだもの', 'のみます'],
    exp: '1) 「たまご」 berarti telur. 2) 「やさい」 berarti sayuran, sesuai contoh wortel (にんじん) dan kubis (キャベツ). 3) 「つくります」 berarti membuat/memasak.',
    level: 'easy',
  },
  {
    title: 'Menggunakan Sumpit dan Sendok',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、___1___はありますか。',
        id: 'Permisi, apakah ada sumpit?',
      },
      {
        speaker: 'B',
        jp: 'はい、こちらにありますよ。どうぞ。',
        id: 'Ya, ada di sini. Silakan.',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。スープには___2___をつかいますね。',
        id: 'Terima kasih. Untuk sup kita memakai sendok ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、スプーンもテーブルのうえにおいてあります。',
        id: 'Ya, sendok juga sudah diletakkan di atas meja.',
      },
      {
        speaker: 'A',
        jp: 'にほんのひとはみんな、はしをじょうずに___3___ね。',
        id: 'Semua orang Jepang pandai menggunakan sumpit ya.',
      },
      {
        speaker: 'B',
        jp: 'まいにちつかいますから、なれますよ。',
        id: 'Karena dipakai setiap hari, jadi terbiasa.',
      },
    ],
    answers: ['はし', 'スプーン', 'つかいます'],
    distractors: ['ナイフ', 'コップ', 'あらいます'],
    exp: '1) 「はし」 berarti sumpit. 2) 「スプーン」 berarti sendok, sesuai untuk makan sup. 3) 「つかいます」 berarti menggunakan.',
    level: 'easy',
  },
  {
    title: 'Jus Jeruk Dingin di Musim Panas',
    lines: [
      {
        speaker: 'A',
        jp: 'きょうはとてもあついですね。___1___がかわきました。',
        id: 'Hari ini panas sekali ya. Saya haus.',
      },
      {
        speaker: 'B',
        jp: 'ほんとうですね。オレンジ___2___をのみませんか。',
        id: 'Benar sekali. Bagaimana kalau kita minum jus jeruk?',
      },
      {
        speaker: 'A',
        jp: 'いいですね！___3___のがのみたいです。',
        id: 'Ide bagus! Saya ingin minum yang dingin.',
      },
      {
        speaker: 'B',
        jp: 'こおりもいれましょうか。',
        id: 'Mau ditambahkan es batu juga?',
      },
      {
        speaker: 'A',
        jp: 'はい、おねがいします。わあ、おいしい！',
        id: 'Ya, tolong. Wah, enak sekali!',
      },
      {
        speaker: 'B',
        jp: 'なつはつめたいのみものがいちばんですね。',
        id: 'Saat musim panas, minuman dingin memang yang terbaik ya.',
      },
    ],
    answers: ['のど', 'ジュース', 'つめたい'],
    distractors: ['おなか', 'コーヒー', 'あつい'],
    exp: '1) 「のどがかわきました」 adalah ungkapan alami untuk "haus" (tenggorokan kering). 2) 「ジュース」 berarti jus (オレンジジュース = jus jeruk). 3) 「つめたい」 berarti dingin.',
    level: 'easy',
  },
  {
    title: 'Makan Malam Keluarga di Ruang Makan',
    lines: [
      {
        speaker: 'A',
        jp: 'ただいま！きょうの___1___はなんですか。',
        id: 'Saya pulang! Makan malam hari ini apa?',
      },
      {
        speaker: 'B',
        jp: 'おかえりなさい。やきざかなとやさいの___2___ですよ。',
        id: 'Selamat datang kembali. Ikan bakar dan sup sayur.',
      },
      {
        speaker: 'A',
        jp: 'わあ、いいにおいですね。___3___もたきたてですか。',
        id: 'Wah, harum sekali. Apakah nasinya juga baru matang?',
      },
      {
        speaker: 'B',
        jp: 'ええ、あつあつですよ。てをあらってすぐたべましょう。',
        id: 'Ya, masih panas mengepul. Ayo cuci tangan dan segera makan.',
      },
      {
        speaker: 'A',
        jp: 'はーい、すぐいきます！',
        id: 'Baik, saya segera datang!',
      },
      {
        speaker: 'B',
        jp: 'お父さんももうすぐかえりますよ。',
        id: 'Ayah juga sebentar lagi pulang.',
      },
    ],
    answers: ['晩ごはん', 'スープ', 'ごはん'],
    distractors: ['昼ごはん', 'サラダ', 'パン'],
    exp: '1) 「晩ごはん」 berarti makan malam (saat pulang ke rumah). 2) 「スープ」 berarti sup (やさいのスープ = sup sayur). 3) 「ごはん」 berarti nasi, cocok dengan 「たきたて」 (baru ditanak).',
    level: 'easy',
  },
  {
    title: 'Mencuci Piring dan Gelas di Dapur',
    lines: [
      {
        speaker: 'A',
        jp: 'ごちそうさまでした。とてもおいしかったです。',
        id: 'Terima kasih atas makanannya. Sangat enak.',
      },
      {
        speaker: 'B',
        jp: 'おそまつさまでした。いまから___1___をかたづけますね。',
        id: 'Sama-sama. Sekarang saya akan membereskan dapur ya.',
      },
      {
        speaker: 'A',
        jp: 'わたしもてつだいます。___2___をあらいますね。',
        id: 'Saya juga bantu. Saya cuci piringnya ya.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。じゃあ、わたしは___3___をふきます。',
        id: 'Terima kasih. Kalau begitu, saya akan mengelap gelas-gelasnya.',
      },
      {
        speaker: 'A',
        jp: 'ふたりでやるとはやいですね。',
        id: 'Kalau dikerjakan berdua jadi cepat ya.',
      },
      {
        speaker: 'B',
        jp: 'ほんとうにたすかりました。',
        id: 'Benar-benar sangat terbantu.',
      },
    ],
    answers: ['だいどころ', 'おさら', 'コップ'],
    distractors: ['へや', 'はし', 'フォーク'],
    exp: '1) 「だいどころ」 berarti dapur. 2) 「おさら」 berarti piring (bentuk sopan dari 「さら」). 3) 「コップ」 berarti gelas.',
    level: 'easy',
  },
  {
    title: 'Memesan Menu Set di Restoran Jepang',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、___1___をみせてください。',
        id: 'Permisi, tolong perlihatkan menunya.',
      },
      {
        speaker: 'B',
        jp: 'はい、どうぞ。きょうのおすすめはさかなていしょくです。',
        id: 'Ya, silakan. Rekomendasi hari ini adalah paket ikan.',
      },
      {
        speaker: 'A',
        jp: 'おいしそうですね。じゃあ、さかなていしょく___2___します。',
        id: 'Kelihatannya enak ya. Kalau begitu, saya pilih paket ikan.',
      },
      {
        speaker: 'B',
        jp: 'おのみものはいかがですか。',
        id: 'Bagaimana dengan minumannya?',
      },
      {
        speaker: 'A',
        jp: 'あたたかいおちゃを___3___。',
        id: 'Tolong teh hangat.',
      },
      {
        speaker: 'B',
        jp: 'かしこまりました。しょうしょうおまちください。',
        id: 'Baik, dimengerti. Mohon tunggu sebentar.',
      },
    ],
    answers: ['メニュー', 'に', 'おねがいします'],
    distractors: ['テーブル', 'で', 'いただきます'],
    exp: '1) 「メニュー」 berarti daftar menu. 2) Partikel 「に」 dalam pola 「～にします」 digunakan untuk menyatakan pilihan pesanan. 3) 「おねがいします」 adalah ungkapan sopan untuk memesan.',
    level: 'medium',
  },
  {
    title: 'Memasak Omelet Telur di Dapur',
    lines: [
      {
        speaker: 'A',
        jp: 'だいどころでなにを___1___いますか。',
        id: 'Sedang memasak apa di dapur?',
      },
      {
        speaker: 'B',
        jp: 'あさごはんのたまごやきをつくっていますよ。',
        id: 'Saya sedang membuat telur dadar gulung untuk sarapan.',
      },
      {
        speaker: 'A',
        jp: 'いいにおいですね。___2___はもういれましたか。',
        id: 'Harum sekali ya. Apakah garamnya sudah dimasukkan?',
      },
      {
        speaker: 'B',
        jp: 'あ、わすれました！すこし___3___くれますか。',
        id: 'Ah, saya lupa! Bisakah kamu tolong masukkan sedikit?',
      },
      {
        speaker: 'A',
        jp: 'いいですよ。これくらいでいいですか。',
        id: 'Boleh. Kira-kira segini cukup?',
      },
      {
        speaker: 'B',
        jp: 'はい、ちょうどいいです。ありがとう！',
        id: 'Ya, pas sekali. Terima kasih!',
      },
    ],
    answers: ['つくって', 'しお', 'いれて'],
    distractors: ['たべて', 'さとう', 'きって'],
    exp: '1) 「つくって」 (bentuk て dari つくる) diikuti 「います」 berarti sedang membuat/memasak. 2) 「しお」 berarti garam. 3) 「いれて」 (bentuk て dari いれる) diikuti 「くれますか」 berarti "bisakah tolong masukkan".',
    level: 'medium',
  },
  {
    title: 'Kopi dengan Susu dan Gula',
    lines: [
      {
        speaker: 'A',
        jp: 'コーヒーができましたよ。どうぞ。',
        id: 'Kopinya sudah jadi. Silakan.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。あ、___1___はありますか。',
        id: 'Terima kasih. Oh, apakah ada gula?',
      },
      {
        speaker: 'A',
        jp: 'はい、ここにありますよ。いつも___2___か。',
        id: 'Ya, ada di sini. Apakah kamu selalu memasukkannya?',
      },
      {
        speaker: 'B',
        jp: 'ええ、にがいのはすこしにがてですから、あまくします。',
        id: 'Ya, karena saya agak kurang suka yang pahit, jadi saya buat manis.',
      },
      {
        speaker: 'A',
        jp: '___3___もいれますか。れいぞうこにありますよ。',
        id: 'Mau tambah susu juga? Ada di kulkas.',
      },
      {
        speaker: 'B',
        jp: 'はい、すこしだけおねがいします。',
        id: 'Ya, tolong sedikit saja.',
      },
    ],
    answers: ['さとう', 'いれます', 'ミルク'],
    distractors: ['しお', 'のみます', 'ジュース'],
    exp: '1) 「さとう」 berarti gula, sesuai dengan keinginan membuat kopi menjadi manis. 2) 「いれます」 berarti memasukkan (gula ke dalam kopi). 3) 「ミルク」 berarti susu (sering dipakai untuk kopi/teh).',
    level: 'medium',
  },
  {
    title: 'Memotong Sayuran untuk Salad',
    lines: [
      {
        speaker: 'A',
        jp: 'サラダをつくるのをてつだいましょうか。',
        id: 'Mau saya bantu membuat salad?',
      },
      {
        speaker: 'B',
        jp: 'ありがとう！じゃあ、この___1___でトマトをきってください。',
        id: 'Terima kasih! Kalau begitu, tolong potong tomat dengan pisau ini.',
      },
      {
        speaker: 'A',
        jp: 'わかりました。トマトはもう___2___か。',
        id: 'Mengerti. Apakah tomatnya sudah dicuci?',
      },
      {
        speaker: 'B',
        jp: 'はい、さっききれいにあらいましたよ。',
        id: 'Ya, barusan sudah saya cuci bersih.',
      },
      {
        speaker: 'A',
        jp: 'ちいさく___3___おさらにならべますね。',
        id: 'Saya potong kecil-kecil lalu saya tata di piring ya.',
      },
      {
        speaker: 'B',
        jp: 'きれいにできましたね。おいしそうです！',
        id: 'Jadinya rapi sekali ya. Kelihatannya enak!',
      },
    ],
    answers: ['ナイフ', 'あらいました', 'きって'],
    distractors: ['スプーン', 'つくりました', 'いれて'],
    exp: '1) 「ナイフ」 berarti pisau, alat untuk memotong. 2) 「あらいました」 adalah bentuk lampau dari 「あらいます」 (sudah mencuci). 3) 「きって」 adalah bentuk て dari 「きる」 (memotong) untuk menyambung aksi berurutan.',
    level: 'medium',
  },
  {
    title: 'Berbagi Jajanan Manis Setelah Makan',
    lines: [
      {
        speaker: 'A',
        jp: 'しょくじのあとで、___1___をたべませんか。',
        id: 'Setelah makan, mau makan jajanan/kue tidak?',
      },
      {
        speaker: 'B',
        jp: 'わあ、いいですね。どんなおかしですか。',
        id: 'Wah, boleh juga. Jajanan seperti apa?',
      },
      {
        speaker: 'A',
        jp: 'にほんのおみやげのクッキーですよ。あまり___2___ですから、たべやすいです。',
        id: 'Kue kering oleh-oleh dari Jepang. Karena tidak terlalu manis, enak dimakan.',
      },
      {
        speaker: 'B',
        jp: 'おいしそうですね！___3___といっしょにいただきましょう。',
        id: 'Kelihatannya enak ya! Mari kita nikmati bersama teh hitam.',
      },
      {
        speaker: 'A',
        jp: 'ええ、いまおゆをわかしますね。',
        id: 'Ya, sekarang saya rebus airnya dulu ya.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。たのしみです。',
        id: 'Terima kasih. Saya tidak sabar.',
      },
    ],
    answers: ['おかし', 'あまくない', 'こうちゃ'],
    distractors: ['くだもの', 'からくない', 'ぎゅうにゅう'],
    exp: '1) 「おかし」 berarti jajanan atau camilan/kue kering. 2) 「あまくない」 berarti tidak manis (「あまり～ない」 = tidak terlalu manis). 3) 「こうちゃ」 berarti teh hitam, cocok dengan 「おゆをわかす」 (merebus air).',
    level: 'medium',
  },
  {
    title: 'Mencicipi Sup Panas Buatan Ibu',
    lines: [
      {
        speaker: 'A',
        jp: 'おかあさん、スープができましたね。ちょっとのんでみます。',
        id: 'Bu, supnya sudah jadi ya. Saya coba minum sedikit.',
      },
      {
        speaker: 'B',
        jp: 'きをつけてくださいね。まだ___1___よ。',
        id: 'Hati-hati ya. Masih terlalu panas lho.',
      },
      {
        speaker: 'A',
        jp: 'あちっ！ほんとうですね。___2___さめてからたべます。',
        id: 'Aduh panas! Benar sekali. Saya makan setelah agak dingin.',
      },
      {
        speaker: 'B',
        jp: 'あじはどうでしたか。うすくないですか。',
        id: 'Rasanya bagaimana? Apakah tidak hambar?',
      },
      {
        speaker: 'A',
        jp: 'いいえ、___3___いいあじです。とてもおいしいです！',
        id: 'Tidak, rasanya pas sekali. Sangat enak!',
      },
      {
        speaker: 'B',
        jp: 'よかったです。たくさんつくりましたから、おかわりしてくださいね。',
        id: 'Syukurlah. Ibu buat banyak, jadi silakan tambah lagi ya.',
      },
    ],
    answers: ['あつすぎます', 'すこし', 'ちょうど'],
    distractors: ['つめたいです', 'ぜんぜん', 'とても'],
    exp: '1) 「あつすぎます」 berarti terlalu panas (kata sifat い tanpa い + すぎます). 2) 「すこし」 berarti sedikit/agak. 3) 「ちょうどいい」 adalah ungkapan yang berarti "pas sekali".',
    level: 'medium',
  },
  {
    title: 'Menyiapkan Bekal Makan Siang',
    lines: [
      {
        speaker: 'A',
        jp: 'あさからはやいですね。なにをしていますか。',
        id: 'Pagi-pagi sudah bangun ya. Sedang melakukan apa?',
      },
      {
        speaker: 'B',
        jp: 'かいしゃにもっていく___1___をつくっています。',
        id: 'Saya sedang membuat bekal makan siang untuk dibawa ke kantor.',
      },
      {
        speaker: 'A',
        jp: 'すごいですね！なかみはなんですか。',
        id: 'Hebat ya! Isinya apa saja?',
      },
      {
        speaker: 'B',
        jp: 'さけの___2___と、たまごやきと、やさいですよ。',
        id: 'Nasi kepal isi salmon, telur dadar gulung, dan sayuran.',
      },
      {
        speaker: 'A',
        jp: 'デザートに___3___ももっていきますか。',
        id: 'Apakah kamu juga membawa pisang untuk pencuci mulut?',
      },
      {
        speaker: 'B',
        jp: 'はい、かばんにいれましたよ。',
        id: 'Ya, sudah saya masukkan ke dalam tas.',
      },
    ],
    answers: ['おべんとう', 'おにぎり', 'バナナ'],
    distractors: ['朝ごはん', 'ラーメン', 'トマト'],
    exp: '1) 「おべんとう」 berarti bekal makan siang. 2) 「おにぎり」 berarti nasi kepal (さけのおにぎり = nasi kepal salmon). 3) 「バナナ」 berarti pisang, sesuai konteks buah pencuci mulut (デザート).',
    level: 'medium',
  },
  {
    title: 'Meminta Tambahan Garpu dan Pisau',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、___1___をおとしてしまいました。',
        id: 'Permisi, saya tidak sengaja menjatuhkan garpu.',
      },
      {
        speaker: 'B',
        jp: 'あ、だいじょうぶですか。あたらしいのを___2___きますね。',
        id: 'Oh, tidak apa-apa? Saya akan ambilkan yang baru ya.',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。それから、おさらも___3___いただけますか。',
        id: 'Terima kasih. Selain itu, bolehkah saya minta satu piring lagi?',
      },
      {
        speaker: 'B',
        jp: 'はい、かしこまりました。とりざらですね。',
        id: 'Baik, dimengerti. Piring kecil untuk berbagi ya.',
      },
      {
        speaker: 'A',
        jp: 'ええ、ふたりでわけてたべますから。',
        id: 'Ya, karena kami akan makan berbagi berdua.',
      },
      {
        speaker: 'B',
        jp: 'すぐにおもちいたします。',
        id: 'Akan segera saya bawakan.',
      },
    ],
    answers: ['フォーク', 'もって', 'もうひとつ'],
    distractors: ['はし', 'とって', 'ふたつ'],
    exp: '1) 「フォーク」 berarti garpu. 2) 「もってきます」 berarti datang membawa/mengambilkan. 3) 「もうひとつ」 berarti satu lagi (tambahan satu buah).',
    level: 'medium',
  },
  {
    title: 'Diskusi Menu Makan Malam Hari Ini',
    lines: [
      {
        speaker: 'A',
        jp: 'きょうの晩ごはん、なにがたべたいですか。',
        id: 'Makan malam hari ini, kamu ingin makan apa?',
      },
      {
        speaker: 'B',
        jp: '___1___のなかにどんなざいりょうがありますか。',
        id: 'Di dalam kulkas ada bahan makanan apa saja?',
      },
      {
        speaker: 'A',
        jp: '___2___とたまねぎとじゃがいもがありますよ。',
        id: 'Ada daging ayam, bawang bombai, dan kentang.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、みんながすきなカレー___3___！',
        id: 'Kalau begitu, mari kita buat/pilih kari yang disukai semua orang!',
      },
      {
        speaker: 'A',
        jp: 'いいですね。わたしがやさいをきりますよ。',
        id: 'Ide bagus. Saya yang memotong sayurannya ya.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、わたしはごはんをたきますね。',
        id: 'Kalau begitu, saya yang menanak nasinya ya.',
      },
    ],
    answers: ['れいぞうこ', 'とりにく', 'にしましょう'],
    distractors: ['だいどころ', 'ぶたにく', 'がほしいです'],
    exp: '1) 「れいぞうこ」 berarti kulkas, tempat menyimpan bahan makanan. 2) 「とりにく」 berarti daging ayam. 3) 「～にしましょう」 digunakan untuk mengajak memutuskan pilihan bersama.',
    level: 'medium',
  },
  {
    title: 'Kesan Setelah Makan di Kafe Baru',
    lines: [
      {
        speaker: 'A',
        jp: 'えきのちかくのあたらしいカフェはどうでしたか。',
        id: 'Bagaimana kafe baru yang ada di dekat stasiun?',
      },
      {
        speaker: 'B',
        jp: 'パンもコーヒーもとても___1___ですよ。',
        id: 'Roti maupun kopinya sangat enak lho.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。ねだんはたかかったですか。',
        id: 'Begitu ya. Apakah harganya mahal?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、___2___びっくりしました。',
        id: 'Tidak, murah sampai saya terkejut.',
      },
      {
        speaker: 'A',
        jp: 'わたしもいってみたいです。___3___いっしょにいきませんか。',
        id: 'Saya juga ingin coba pergi. Mau pergi bersama lagi tidak?',
      },
      {
        speaker: 'B',
        jp: 'ぜひ！つぎはケーキもたべましょう。',
        id: 'Tentu saja! Lain kali ayo makan kuenya juga.',
      },
    ],
    answers: ['おいしかった', 'やすくて', 'また'],
    distractors: ['まずかった', 'たかくて', 'もう'],
    exp: '1) 「おいしかった」 adalah bentuk lampau dari 「おいしい」 (enak). 2) 「やすくて」 adalah bentuk て dari 「やすい」 (murah) untuk menyatakan sebab terkejut. 3) 「また」 berarti lagi/kembali.',
    level: 'medium',
  },
];
