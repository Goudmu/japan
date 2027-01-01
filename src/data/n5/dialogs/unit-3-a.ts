import type { QuizDialogRaw } from '@/data/dialogs/types';

export const N5_DIALOGS_UNIT_3_A: QuizDialogRaw[] = [
  // =========================================================================
  // EASY (13)
  // =========================================================================
  {
    title: 'Meminjam Pensil di Kelas',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、___1___を忘れました。貸してください。',
        id: 'Permisi, saya lupa membawa pensil. Tolong pinjamkan.',
      },
      {
        speaker: 'B',
        jp: 'いいですよ。二本ありますから、どうぞ。',
        id: 'Boleh. Karena saya punya dua batang, silakan.',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。___2___もありますか。',
        id: 'Terima kasih. Apakah kamu juga punya penghapus?',
      },
      {
        speaker: 'B',
        jp: 'はい、ありますよ。これも___3___。',
        id: 'Ya, ada. Pakai ini juga ya.',
      },
      {
        speaker: 'A',
        jp: '本当に助かります。授業の後で返します。',
        id: 'Sangat terbantu. Akan saya kembalikan setelah pelajaran.',
      },
      {
        speaker: 'B',
        jp: 'はい、ゆっくり使ってください。',
        id: 'Ya, silakan pakai dengan santai.',
      },
    ],
    answers: ['えんぴつ', '消しゴム', '使ってください'],
    distractors: ['つくえ', 'いす', '食べてください'],
    exp: 'Blank 1 adalah えんぴつ (pensil) karena B menjawab memiliki 二本 (dua batang). Blank 2 adalah 消しゴム (penghapus). Blank 3 adalah 使ってください (silakan pakai) yang sesuai untuk menawarkan alat tulis.',
    level: 'easy',
  },
  {
    title: 'Menanyakan Lokasi Perpustakaan',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、大学の___1___はどこですか。',
        id: 'Permisi, di manakah perpustakaan universitas?',
      },
      {
        speaker: 'B',
        jp: 'あ、あの大きい建物の___2___ですよ。',
        id: 'Oh, di lantai dua gedung besar itu.',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。今日も___3___か。',
        id: 'Terima kasih. Apakah hari ini juga buka?',
      },
      {
        speaker: 'B',
        jp: 'はい、夜八時まで開いています。',
        id: 'Ya, buka sampai jam delapan malam.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。これから行って勉強します。',
        id: 'Begitu ya. Saya akan pergi belajar ke sana sekarang.',
      },
      {
        speaker: 'B',
        jp: 'がんばってくださいね。',
        id: 'Semangat ya.',
      },
    ],
    answers: ['図書館', '二階', '開いています'],
    distractors: ['食堂', '二時', '閉まっています'],
    exp: 'Blank 1 adalah 図書館 (perpustakaan) sesuai konteks tempat belajar di universitas. Blank 2 adalah 二階 (lantai dua) sebagai lokasi di dalam gedung. Blank 3 adalah 開いています (sedang buka), selaras dengan jawaban B.',
    level: 'easy',
  },
  {
    title: 'Mencari Buku Catatan yang Hilang',
    lines: [
      {
        speaker: 'A',
        jp: 'あれ、わたしの日本語の___1___がありません。',
        id: 'Loh, buku catatan bahasa Jepang saya tidak ada.',
      },
      {
        speaker: 'B',
        jp: '___2___にありませんか。',
        id: 'Apakah tidak ada di atas meja?',
      },
      {
        speaker: 'A',
        jp: '見ましたが、ありませんでした。',
        id: 'Saya sudah melihat, tetapi tidak ada.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、___3___を見てください。',
        id: 'Kalau begitu, coba lihat di dalam tas.',
      },
      {
        speaker: 'A',
        jp: 'あ、ありました！かばんの一番下にありました。',
        id: 'Ah, ketemu! Ada di bagian paling bawah tas.',
      },
      {
        speaker: 'B',
        jp: 'よかったですね。',
        id: 'Syukurlah ya.',
      },
    ],
    answers: ['ノート', '机の上', 'かばんの中'],
    distractors: ['かさ', '窓の外', '部屋の前'],
    exp: 'Blank 1 adalah ノート (buku catatan). Blank 2 adalah 机の上 (di atas meja). Blank 3 adalah かばんの中 (di dalam tas), yang dikonfirmasi oleh A pada baris kelima.',
    level: 'easy',
  },
  {
    title: 'Membeli Pulpen di Toko Kampus',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、___1___はどこにありますか。',
        id: 'Permisi, pulpen ada di sebelah mana?',
      },
      {
        speaker: 'B',
        jp: 'こちらです。黒と赤と青がありますよ。',
        id: 'Di sebelah sini. Ada warna hitam, merah, dan biru.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、___2___を一本ください。',
        id: 'Kalau begitu, saya minta satu pulpen warna hitam.',
      },
      {
        speaker: 'B',
        jp: 'はい、百二十円です。ほかに何か___3___か。',
        id: 'Baik, 120 yen. Apakah ada hal lain yang diperlukan?',
      },
      {
        speaker: 'A',
        jp: 'いいえ、これだけでいいです。',
        id: 'Tidak, ini saja cukup.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。',
        id: 'Terima kasih.',
      },
    ],
    answers: ['ボールペン', '黒', 'いります'],
    distractors: ['ノート', '白い', '書きます'],
    exp: 'Blank 1 adalah ボールペン (pulpen) yang tersedia dalam warna hitam, merah, dan biru. Blank 2 adalah 黒 (hitam, kata benda) sebelum partikel を. Blank 3 adalah いります (perlu/butuh) untuk menanyakan barang tambahan.',
    level: 'easy',
  },
  {
    title: 'Menanyakan Arti Kata Bahasa Jepang',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、この言葉の___1___がわかりません。',
        id: 'Permisi, saya tidak tahu arti kata ini.',
      },
      {
        speaker: 'B',
        jp: 'どれですか。ちょっと見せてください。',
        id: 'Yang mana? Tolong perlihatkan sebentar.',
      },
      {
        speaker: 'A',
        jp: 'ここです。まだ___2___言葉です。',
        id: 'Yang ini. Ini kata yang belum saya hafal.',
      },
      {
        speaker: 'B',
        jp: 'うーん、わたしもよく___3___。辞書を見ましょう。',
        id: 'Hmm, saya juga kurang tahu. Ayo lihat kamus.',
      },
      {
        speaker: 'A',
        jp: 'はい、ありがとうございます。',
        id: 'Ya, terima kasih.',
      },
      {
        speaker: 'B',
        jp: 'あ、ここに書いてありますよ。',
        id: 'Ah, tertulis di sini nih.',
      },
    ],
    answers: ['意味', '知らない', 'わかりません'],
    distractors: ['名前', '食べない', '読みません'],
    exp: 'Blank 1 adalah 意味 (arti) untuk menanyakan makna kata. Blank 2 adalah 知らない (tidak tahu) dalam bentuk biasa yang memodifikasi kata benda 言葉. Blank 3 adalah わかりません (tidak tahu/mengerti) yang selaras dengan ajakan membuka kamus.',
    level: 'easy',
  },
  {
    title: 'Jadwal Kelas Bahasa Jepang',
    lines: [
      {
        speaker: 'A',
        jp: '今日の日本語の授業は___1___からですか。',
        id: 'Pelajaran bahasa Jepang hari ini mulai jam berapa?',
      },
      {
        speaker: 'B',
        jp: '___2___からですよ。もうすぐ始まります。',
        id: 'Mulai jam sepuluh. Sebentar lagi akan dimulai.',
      },
      {
        speaker: 'A',
        jp: 'どの___3___ですか。',
        id: 'Di ruang kelas yang mana?',
      },
      {
        speaker: 'B',
        jp: '三階の三〇二番の教室です。',
        id: 'Di ruang kelas nomor 302 di lantai tiga.',
      },
      {
        speaker: 'A',
        jp: 'わかりました。急いで行きましょう。',
        id: 'Saya mengerti. Ayo cepat pergi ke sana.',
      },
      {
        speaker: 'B',
        jp: 'はい、行きましょう。',
        id: 'Ya, ayo pergi.',
      },
    ],
    answers: ['何時', '十時', '教室'],
    distractors: ['何曜日', '十円', '病院'],
    exp: 'Blank 1 adalah 何時 (jam berapa) dengan partikel から untuk menanyakan waktu mulai. Blank 2 adalah 十時 (jam sepuluh). Blank 3 adalah 教室 (ruang kelas) yang dijawab dengan nomor ruangan.',
    level: 'easy',
  },
  {
    title: 'Bertanya pada Guru Tentang Kanji',
    lines: [
      {
        speaker: 'A',
        jp: '___1___、質問があります。',
        id: 'Guru, saya ada pertanyaan.',
      },
      {
        speaker: 'B',
        jp: 'はい、何ですか。',
        id: 'Ya, ada apa?',
      },
      {
        speaker: 'A',
        jp: 'この漢字の___2___を教えてください。',
        id: 'Tolong ajari saya cara membaca kanji ini.',
      },
      {
        speaker: 'B',
        jp: 'これは「がっこう」と読みますよ。',
        id: 'Ini dibaca "gakkou".',
      },
      {
        speaker: 'A',
        jp: 'すみません、___3___言ってください。',
        id: 'Maaf, tolong ucapkan sekali lagi.',
      },
      {
        speaker: 'B',
        jp: '「がっこう」です。ノートに書いてみてください。',
        id: '"Gakkou". Coba tulis di buku catatanmu.',
      },
    ],
    answers: ['先生', '読み方', 'もう一度'],
    distractors: ['学生', '食べ方', '毎日'],
    exp: 'Blank 1 adalah 先生 (guru) untuk memanggil pengajar. Blank 2 adalah 読み方 (cara membaca) karena guru menjawab cara baca kanji tersebut. Blank 3 adalah もう一度 (sekali lagi) untuk meminta pengulangan.',
    level: 'easy',
  },
  {
    title: 'Mengerjakan PR Bersama',
    lines: [
      {
        speaker: 'A',
        jp: '今日の___1___はもう終わりましたか。',
        id: 'Apakah PR hari ini sudah selesai?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、まだ___2___。ちょっと難しいです。',
        id: 'Belum, masih belum selesai. Agak sulit.',
      },
      {
        speaker: 'A',
        jp: 'わたしもまだです。一緒に___3___か。',
        id: 'Saya juga belum. Mau mengerjakannya bersama-sama?',
      },
      {
        speaker: 'B',
        jp: 'いいですね！どこでしますか。',
        id: 'Ide bagus! Di mana kita mengerjakannya?',
      },
      {
        speaker: 'A',
        jp: 'この教室でしましょう。静かですから。',
        id: 'Ayo kerjakan di ruang kelas ini. Karena tenang.',
      },
      {
        speaker: 'B',
        jp: 'わかりました。じゃあ、始めましょう。',
        id: 'Baiklah. Kalau begitu, ayo mulai.',
      },
    ],
    answers: ['宿題', '終わっていません', 'しません'],
    distractors: ['休み', '終わりました', '行きません'],
    exp: 'Blank 1 adalah 宿題 (PR/pekerjaan rumah). Blank 2 adalah 終わっていません (belum selesai) mengikuti kata まだ. Blank 3 adalah しません (dalam bentuk ajakan 一緒にしませんか = maukah mengerjakan bersama).',
    level: 'easy',
  },
  {
    title: 'Meminjam Buku di Perpustakaan',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、この本を___1___んですが。',
        id: 'Permisi, saya ingin meminjam buku ini.',
      },
      {
        speaker: 'B',
        jp: 'はい。___2___を見せてください。',
        id: 'Baik. Tolong perlihatkan kartu mahasiswa Anda.',
      },
      {
        speaker: 'A',
        jp: 'これです。どうぞ。',
        id: 'Ini dia. Silakan.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。___3___借りられますよ。',
        id: 'Terima kasih. Buku ini bisa dipinjam selama dua minggu.',
      },
      {
        speaker: 'A',
        jp: 'わかりました。来週また返しに来ます。',
        id: 'Baik, saya mengerti. Minggu depan saya akan datang mengembalikannya.',
      },
      {
        speaker: 'B',
        jp: 'はい、お待ちしています。',
        id: 'Baik, kami tunggu.',
      },
    ],
    answers: ['借りたい', '学生証', '二週間'],
    distractors: ['買いたい', '写真', '二枚'],
    exp: 'Blank 1 adalah 借りたい (ingin meminjam) untuk meminjam buku di perpustakaan. Blank 2 adalah 学生証 (kartu mahasiswa) sebagai syarat peminjaman di kampus. Blank 3 adalah 二週間 (dua minggu) sebagai durasi peminjaman.',
    level: 'easy',
  },
  {
    title: 'Belajar Bahasa Inggris Setiap Hari',
    lines: [
      {
        speaker: 'A',
        jp: 'ミラーさんは___1___英語を勉強しますか。',
        id: 'Apakah saudara Miller belajar bahasa Inggris setiap hari?',
      },
      {
        speaker: 'B',
        jp: 'はい、毎朝___2___ぐらい勉強します。',
        id: 'Ya, setiap pagi saya belajar sekitar satu jam.',
      },
      {
        speaker: 'A',
        jp: 'すごいですね。どんな勉強を___3___か。',
        id: 'Hebat ya. Belajar seperti apa yang kamu lakukan?',
      },
      {
        speaker: 'B',
        jp: '新しい言葉を覚えて、英語の本を読みます。',
        id: 'Saya menghafal kosakata baru, lalu membaca buku bahasa Inggris.',
      },
      {
        speaker: 'A',
        jp: 'わたしも明日から毎日勉強したいです。',
        id: 'Saya juga ingin belajar setiap hari mulai besok.',
      },
      {
        speaker: 'B',
        jp: '一緒にがんばりましょう。',
        id: 'Ayo kita semangat bersama.',
      },
    ],
    answers: ['毎日', '一時間', 'します'],
    distractors: ['昨日', '一時', '見ます'],
    exp: 'Blank 1 adalah 毎日 (setiap hari) sesuai kebiasaan rutin. Blank 2 adalah 一時間 (satu jam, durasi) bukan 一時 (jam satu). Blank 3 adalah します (melakukan) yang berpasangan dengan 勉強を.',
    level: 'easy',
  },
  {
    title: 'Menghafal Kosakata Baru',
    lines: [
      {
        speaker: 'A',
        jp: 'きょうは新しい___1___がたくさんありますね。',
        id: 'Hari ini ada banyak kosakata baru ya.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。全部で三十個あります。',
        id: 'Benar ya. Semuanya ada tiga puluh buah.',
      },
      {
        speaker: 'A',
        jp: 'どうやって___2___か。',
        id: 'Bagaimana cara kamu menghafalnya?',
      },
      {
        speaker: 'B',
        jp: 'わたしはいつも___3___に書いて覚えます。',
        id: 'Saya selalu menghafalnya dengan menulis di buku catatan.',
      },
      {
        speaker: 'A',
        jp: 'いい方法ですね。わたしもやってみます。',
        id: 'Cara yang bagus ya. Saya juga akan mencobanya.',
      },
      {
        speaker: 'B',
        jp: '声に出して読むといいですよ。',
        id: 'Membacanya dengan bersuara juga bagus lho.',
      },
    ],
    answers: ['言葉', '覚えます', 'ノート'],
    distractors: ['料理', '忘れます', 'テーブル'],
    exp: 'Blank 1 adalah 言葉 (kosakata/kata). Blank 2 adalah 覚えます (menghafal/mengingat). Blank 3 adalah ノート (buku catatan) sebagai tempat menulis untuk menghafal.',
    level: 'easy',
  },
  {
    title: 'Lupa Membawa Buku Pelajaran',
    lines: [
      {
        speaker: 'A',
        jp: 'あ、大変！家に___1___を忘れました。',
        id: 'Aduh, gawat! Saya lupa membawa buku pelajaran di rumah.',
      },
      {
        speaker: 'B',
        jp: '大丈夫ですよ。わたしのを___2___見ましょう。',
        id: 'Tidak apa-apa. Ayo kita lihat buku saya bersama-sama.',
      },
      {
        speaker: 'A',
        jp: '本当ですか。ありがとうございます。',
        id: 'Benarkah? Terima kasih banyak.',
      },
      {
        speaker: 'B',
        jp: '今日は何___3___からですか。',
        id: 'Hari ini mulai dari halaman berapa?',
      },
      {
        speaker: 'A',
        jp: 'たぶん二十五ページからだと思います。',
        id: 'Sepertinya mulai dari halaman dua puluh lima.',
      },
      {
        speaker: 'B',
        jp: 'はい、ここですね。',
        id: 'Ya, di sini ya.',
      },
    ],
    answers: ['教科書', '一緒に', 'ページ'],
    distractors: ['切符', '一人で', 'メートル'],
    exp: 'Blank 1 adalah 教科書 (buku pelajaran). Blank 2 adalah 一緒に (bersama-sama) untuk berbagi buku. Blank 3 adalah ページ (halaman) karena A menjawab 二十五ページ.',
    level: 'easy',
  },
  {
    title: 'Menanyakan Guru di Ruang Guru',
    lines: [
      {
        speaker: 'A',
        jp: '失礼します。___1___はいらっしゃいますか。',
        id: 'Permisi. Apakah Tanaka-sensei ada?',
      },
      {
        speaker: 'B',
        jp: '田中先生ですか。___2___、教室にいますよ。',
        id: 'Tanaka-sensei ya? Sekarang beliau sedang ada di ruang kelas.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。___3___戻りますか。',
        id: 'Begitu ya. Jam berapa beliau kembali?',
      },
      {
        speaker: 'B',
        jp: '三時ごろ戻ると思います。',
        id: 'Saya rasa beliau akan kembali sekitar jam tiga.',
      },
      {
        speaker: 'A',
        jp: 'わかりました。三時にもう一度来ます。',
        id: 'Baik, saya mengerti. Saya akan datang lagi jam tiga.',
      },
      {
        speaker: 'B',
        jp: 'はい、先生に伝えておきますね。',
        id: 'Baik, nanti saya sampaikan kepada beliau ya.',
      },
    ],
    answers: ['田中先生', '今', '何時ごろ'],
    distractors: ['図書館', '昨日', 'どこに'],
    exp: 'Blank 1 adalah 田中先生 (Tanaka-sensei), dikonfirmasi pada jawaban B. Blank 2 adalah 今 (sekarang) untuk menunjukkan keberadaan saat ini. Blank 3 adalah 何時ごろ (sekitar jam berapa) yang dijawab dengan 三時ごろ.',
    level: 'easy',
  },

  // =========================================================================
  // MEDIUM (10)
  // =========================================================================
  {
    title: 'Persiapan Ujian Bahasa Jepang',
    lines: [
      {
        speaker: 'A',
        jp: '___1___の月曜日に日本語のテストがありますね。',
        id: 'Hari Senin minggu depan ada ujian bahasa Jepang ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、もう___2___を始めましたか。',
        id: 'Ya, apakah kamu sudah mulai belajar?',
      },
      {
        speaker: 'A',
        jp: '少し始めました。でも、漢字がまだよくできません。',
        id: 'Saya sudah mulai sedikit. Tetapi, saya masih belum begitu bisa kanji.',
      },
      {
        speaker: 'B',
        jp: 'わたしもです。毎日十個ずつ___3___しましょうか。',
        id: 'Saya juga. Bagaimana kalau kita berlatih sepuluh buah setiap hari?',
      },
      {
        speaker: 'A',
        jp: 'いいですね。そうすればテストまでに覚えられますね。',
        id: 'Bagus sekali. Kalau begitu kita bisa menghafalnya sebelum ujian.',
      },
      {
        speaker: 'B',
        jp: 'はい、お互いがんばりましょう。',
        id: 'Ya, ayo kita sama-sama berjuang.',
      },
    ],
    answers: ['来週', '勉強', '練習'],
    distractors: ['先週', '仕事', '散歩'],
    exp: 'Blank 1 adalah 来週 (minggu depan) karena ujian akan datang. Blank 2 adalah 勉強 (belajar) yang cocok dengan 始めましたか. Blank 3 adalah 練習 (latihan) untuk berlatih kanji setiap hari.',
    level: 'medium',
  },
  {
    title: 'Belajar Kelompok di Perpustakaan',
    lines: [
      {
        speaker: 'A',
        jp: '今日の___1___、みんなで図書館へ行きませんか。',
        id: 'Setelah pelajaran hari ini, maukah kita semua pergi ke perpustakaan?',
      },
      {
        speaker: 'B',
        jp: 'いいですね。何を勉強しますか。',
        id: 'Bagus juga. Kita mau belajar apa?',
      },
      {
        speaker: 'A',
        jp: 'きのう習った文法を___2___復習したいです。',
        id: 'Saya ingin mengulang tata bahasa yang dipelajari kemarin bersama semuanya.',
      },
      {
        speaker: 'B',
        jp: 'わかりました。でも、図書館では___3___話さなければなりませんね。',
        id: 'Baiklah. Tapi, di perpustakaan kita harus berbicara dengan pelan/tenang ya.',
      },
      {
        speaker: 'A',
        jp: '大丈夫です。二階にグループで話せる部屋がありますよ。',
        id: 'Tidak masalah. Di lantai dua ada ruangan di mana kita bisa berdiskusi berkelompok.',
      },
      {
        speaker: 'B',
        jp: 'それは便利ですね。じゃあ、後で行きましょう。',
        id: 'Itu praktis sekali ya. Kalau begitu, ayo pergi nanti.',
      },
    ],
    answers: ['授業の後で', 'みんなで', '静かに'],
    distractors: ['授業の前に', '一人で', '元気に'],
    exp: 'Blank 1 adalah 授業の後で (setelah pelajaran) karena ajakan dilakukan untuk nanti. Blank 2 adalah みんなで (bersama-sama). Blank 3 adalah 静かに (dengan tenang/pelan), bentuk adverbial kata sifat-na 静か sebelum kata kerja 話さなければなりません.',
    level: 'medium',
  },
  {
    title: 'Mengembalikan Buku Perpustakaan',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、この本を___1___たいんですが。',
        id: 'Permisi, saya ingin mengembalikan buku ini.',
      },
      {
        speaker: 'B',
        jp: 'はい、ありがとうございます。全部で___2___ですね。',
        id: 'Baik, terima kasih. Semuanya ada tiga jilid ya.',
      },
      {
        speaker: 'A',
        jp: 'はい。あのう、もう一冊だけ___3___借りてもいいですか。',
        id: 'Ya. Permisi, bolehkah saya meminjam satu jilid lagi?',
      },
      {
        speaker: 'B',
        jp: 'もちろんです。読みたい本を持ってきてください。',
        id: 'Tentu saja. Silakan bawa buku yang ingin Anda baca.',
      },
      {
        speaker: 'A',
        jp: 'わかりました。これから探してきます。',
        id: 'Baik, saya mengerti. Saya akan mencarinya sekarang.',
      },
      {
        speaker: 'B',
        jp: 'はい、ごゆっくりどうぞ。',
        id: 'Ya, silakan santai saja.',
      },
    ],
    answers: ['返し', '三冊', '新しく'],
    distractors: ['買い', '三枚', '古く'],
    exp: 'Blank 1 adalah 返し (dari 返す = mengembalikan) yang bergabung dengan たい menjadi 返したい. Blank 2 adalah 三冊 (tiga jilid), satuan hitung untuk buku. Blank 3 adalah 新しく (baru/yang baru) secara adverbial memodifikasi 借りてもいいですか.',
    level: 'medium',
  },
  {
    title: 'Kesulitan Menulis Kanji',
    lines: [
      {
        speaker: 'A',
        jp: '漢字を読むことはできますが、___1___のは難しいですね。',
        id: 'Saya bisa membaca kanji, tetapi menulisnya sulit ya.',
      },
      {
        speaker: 'B',
        jp: '本当ですね。わたしもすぐ忘れてしまいます。',
        id: 'Benar sekali. Saya juga cepat lupa.',
      },
      {
        speaker: 'A',
        jp: '先生は紙に___2___書くといいと言っていましたよ。',
        id: 'Guru berkata sebaiknya menulisnya berkali-kali di kertas lho.',
      },
      {
        speaker: 'B',
        jp: 'そうですか。毎日練習すれば、___3___になりますか。',
        id: 'Begitu ya. Kalau berlatih setiap hari, apakah akan menjadi mahir?',
      },
      {
        speaker: 'A',
        jp: 'きっと大丈夫ですよ。少しずつ覚えましょう。',
        id: 'Pasti bisa kok. Ayo kita hafalkan sedikit demi sedikit.',
      },
      {
        speaker: 'B',
        jp: 'はい、きょうの夜からやってみます。',
        id: 'Ya, saya akan mencobanya mulai malam ini.',
      },
    ],
    answers: ['書く', '何回も', '上手'],
    distractors: ['聞く', '何人も', '有名'],
    exp: 'Blank 1 adalah 書く (menulis) sebagai kontras dari 読む (membaca). Blank 2 adalah 何回も (berkali-kali). Blank 3 adalah 上手 (mahir/pandai) sebelum になります.',
    level: 'medium',
  },
  {
    title: 'Meminta Guru Berbicara Pelan',
    lines: [
      {
        speaker: 'A',
        jp: '先生、すみません。今の説明がよく___1___。',
        id: 'Guru, maaf. Saya kurang mengerti penjelasan yang barusan.',
      },
      {
        speaker: 'B',
        jp: 'あ、ごめんなさい。少し速かったですね。',
        id: 'Oh, maaf ya. Tadi agak terlalu cepat ya.',
      },
      {
        speaker: 'A',
        jp: 'すみませんが、もう少し___2___話していただけませんか。',
        id: 'Maaf, bisakah Anda berbicara sedikit lebih pelan?',
      },
      {
        speaker: 'B',
        jp: 'いいですよ。___3___にも書きますね。',
        id: 'Boleh. Saya juga akan menuliskannya di papan tulis ya.',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。よく見えます。',
        id: 'Terima kasih. Sekarang terlihat dengan jelas.',
      },
      {
        speaker: 'B',
        jp: 'わからないことがあったら、いつでも聞いてください。',
        id: 'Kalau ada yang tidak dimengerti, silakan tanya kapan saja.',
      },
    ],
    answers: ['わかりませんでした', 'ゆっくり', '黒板'],
    distractors: ['知りませんでした', 'はやく', '玄関'],
    exp: 'Blank 1 adalah わかりませんでした (tidak mengerti, bentuk lampau) merujuk pada penjelasan yang barusan. Blank 2 adalah ゆっくり (pelan-pelan). Blank 3 adalah 黒板 (papan tulis) tempat guru menulis agar murid bisa melihatnya.',
    level: 'medium',
  },
  {
    title: 'Membahas Soal Ujian',
    lines: [
      {
        speaker: 'A',
        jp: 'お疲れさまです。今日の試験は___1___か。',
        id: 'Kerja bagus. Bagaimana ujian hari ini?',
      },
      {
        speaker: 'B',
        jp: 'リスニングは___2___でしたが、読解が難しかったです。',
        id: 'Bagian menyimak mudah, tetapi bagian membaca sulit.',
      },
      {
        speaker: 'A',
        jp: 'わたしも最後の問題が少し___3___。',
        id: 'Saya juga agak tidak paham soal yang terakhir.',
      },
      {
        speaker: 'B',
        jp: '時間が足りなくて、ちょっと焦りました。',
        id: 'Waktunya tidak cukup, jadi saya agak panik.',
      },
      {
        speaker: 'A',
        jp: 'でも、全部書きましたから大丈夫ですよ。',
        id: 'Tetapi karena sudah diisi semua, pasti tidak apa-apa.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。いい点だといいですね。',
        id: 'Benar juga. Semoga nilainya bagus ya.',
      },
    ],
    answers: ['どうでした', '簡単', 'わかりませんでした'],
    distractors: ['どこでした', '親切', '食べませんでした'],
    exp: 'Blank 1 adalah どうでした (bagaimana, bentuk lampau) untuk menanyakan kesan ujian. Blank 2 adalah 簡単 (mudah) sebagai kontras dari 難しかった (sulit). Blank 3 adalah わかりませんでした (tidak paham).',
    level: 'medium',
  },
  {
    title: 'Menggunakan Kamus di Kelas',
    lines: [
      {
        speaker: 'A',
        jp: 'それは新しい___1___ですか。',
        id: 'Apakah itu kamus yang baru?',
      },
      {
        speaker: 'B',
        jp: 'はい、先週買いました。とても___2___ですよ。',
        id: 'Ya, saya membelinya minggu lalu. Sangat praktis lho.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。紙の辞書より___3___ですか。',
        id: 'Bagus ya. Apakah lebih ringan daripada kamus kertas?',
      },
      {
        speaker: 'B',
        jp: 'ええ、小さくて軽いから、毎日かばんに入れています。',
        id: 'Ya, karena kecil dan ringan, setiap hari saya masukkan ke dalam tas.',
      },
      {
        speaker: 'A',
        jp: 'わたしも同じのを買いたいです。',
        id: 'Saya juga ingin membeli yang sama.',
      },
      {
        speaker: 'B',
        jp: '駅前の大きい電気屋に売っていますよ。',
        id: 'Dijual di toko elektronik besar depan stasiun lho.',
      },
    ],
    answers: ['辞書', '便利', '軽い'],
    distractors: ['地図', '大変', '重い'],
    exp: 'Blank 1 adalah 辞書 (kamus) yang dibahas sepanjang percakapan. Blank 2 adalah 便利 (praktis). Blank 3 adalah 軽い (ringan), sesuai jawaban B yang mengonfirmasi 小さくて軽い (kecil dan ringan).',
    level: 'medium',
  },
  {
    title: 'Berlatih Berbicara Bahasa Jepang',
    lines: [
      {
        speaker: 'A',
        jp: 'アリさんは日本語を話すのがとても___1___ですね。',
        id: 'Saudara Ari sangat mahir berbicara bahasa Jepang ya.',
      },
      {
        speaker: 'B',
        jp: 'いいえ、まだまだです。もっと___2___したいです。',
        id: 'Tidak kok, masih jauh. Saya ingin berlatih lebih banyak lagi.',
      },
      {
        speaker: 'A',
        jp: 'よかったら、休み時間に日本語で___3___か。',
        id: 'Kalau mau, bagaimana kalau kita berbicara dalam bahasa Jepang saat jam istirahat?',
      },
      {
        speaker: 'B',
        jp: 'ぜひお願いします！日本の友達と話したいです。',
        id: 'Dengan senang hati! Saya ingin berbicara dengan teman Jepang.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、今日の昼休みに食堂で話しましょう。',
        id: 'Kalau begitu, ayo mengobrol di kantin saat istirahat siang hari ini.',
      },
      {
        speaker: 'B',
        jp: 'はい、楽しみにしています。',
        id: 'Ya, saya sangat menantikannya.',
      },
    ],
    answers: ['上手', '練習', '話しません'],
    distractors: ['下手', '休み', '書きません'],
    exp: 'Blank 1 adalah 上手 (mahir) sebagai pujian. Blank 2 adalah 練習 (latihan) bersama したいです. Blank 3 adalah 話しません (bentuk ajakan 話しませんか = maukah kita berbicara).',
    level: 'medium',
  },
  {
    title: 'Memilih Tempat Duduk di Ruang Kelas',
    lines: [
      {
        speaker: 'A',
        jp: 'この教室は広いですね。どこに___1___か。',
        id: 'Ruang kelas ini luas ya. Di mana kita sebaiknya duduk?',
      },
      {
        speaker: 'B',
        jp: '___2___の席がいいと思います。',
        id: 'Saya rasa kursi di bagian depan lebih bagus.',
      },
      {
        speaker: 'A',
        jp: 'どうしてですか。',
        id: 'Kenapa?',
      },
      {
        speaker: 'B',
        jp: '前だと、黒板の字がよく___3___から。',
        id: 'Karena kalau di depan, tulisan di papan tulis terlihat jelas.',
      },
      {
        speaker: 'A',
        jp: '確かにそうですね。先生の声もよく聞こえますね。',
        id: 'Memang benar ya. Suara guru juga terdengar dengan jelas.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、あそこに座りましょう。',
        id: 'Kalau begitu, ayo duduk di sana.',
      },
    ],
    answers: ['座りましょう', '前', '見えます'],
    distractors: ['立ちましょう', '後ろ', '聞きます'],
    exp: 'Blank 1 adalah 座りましょう (mari duduk / sebaiknya duduk di mana). Blank 2 adalah 前 (depan) sesuai penjelasan B pada baris keempat. Blank 3 adalah 見えます (terlihat) untuk tulisan di papan tulis.',
    level: 'medium',
  },
  {
    title: 'Rencana Belajar di Akhir Pekan',
    lines: [
      {
        speaker: 'A',
        jp: '___1___はどこかへ出かけますか。',
        id: 'Akhir pekan ini apakah kamu pergi keluar ke suatu tempat?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、土曜日は___2___の図書館で勉強します。',
        id: 'Tidak, hari Sabtu saya akan belajar di perpustakaan universitas.',
      },
      {
        speaker: 'A',
        jp: '熱心ですね。何の勉強をするんですか。',
        id: 'Rajin sekali ya. Belajar apa memangnya?',
      },
      {
        speaker: 'B',
        jp: '日本語の___3___をして、レポートを書きます。',
        id: 'Saya mengerjakan PR bahasa Jepang, lalu menulis laporan.',
      },
      {
        speaker: 'A',
        jp: '大変ですね。日曜日は休みますか。',
        id: 'Berat juga ya. Apakah hari Minggu kamu istirahat?',
      },
      {
        speaker: 'B',
        jp: 'はい、日曜日は家でゆっくり休むつもりです。',
        id: 'Ya, hari Minggu saya berencana istirahat santai di rumah.',
      },
    ],
    answers: ['週末', '大学', '宿題'],
    distractors: ['毎年', '公園', '買い物'],
    exp: 'Blank 1 adalah 週末 (akhir pekan) karena B membahas rencana hari Sabtu dan Minggu. Blank 2 adalah 大学 (universitas) yang berpasangan dengan の図書館. Blank 3 adalah 宿題 (PR) yang cocok dengan kata kerja をして.',
    level: 'medium',
  },
];
