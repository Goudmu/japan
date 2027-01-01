import type { QuizDialogRaw } from '@/data/dialogs/types';

export const N5_DIALOGS_UNIT_1_A: QuizDialogRaw[] = [
  // ==================== EASY (1–13) ====================
  {
    title: 'Perkenalan di Kelas Bahasa Jepang',
    lines: [
      {
        speaker: 'A',
        jp: '___1___。わたしは リナです。',
        id: 'Salam kenal. Saya Rina.',
      },
      {
        speaker: 'B',
        jp: 'はじめまして。たなかです。',
        id: 'Salam kenal. Saya Tanaka.',
      },
      {
        speaker: 'A',
        jp: 'たなかさんは ___2___ ですか。',
        id: 'Apakah Tanaka-san seorang pelajar?',
      },
      {
        speaker: 'B',
        jp: 'はい、だいがくせいです。リナさんは？',
        id: 'Ya, saya mahasiswa. Kalau Rina-san?',
      },
      {
        speaker: 'A',
        jp: 'わたしも だいがくせいです。どうぞ ___3___。',
        id: 'Saya juga mahasiswa. Mohon kerja samanya.',
      },
      {
        speaker: 'B',
        jp: 'こちらこそ、よろしく おねがいします。',
        id: 'Sama-sama, mohon kerja samanya juga.',
      },
    ],
    answers: ['はじめまして', 'がくせい', 'よろしくおねがいします'],
    distractors: ['さようなら', 'せんせい', 'おやすみなさい'],
    exp: '1) 「はじめまして」 digunakan saat pertama kali berkenalan. 2) 「がくせい」 berarti pelajar/mahasiswa, sesuai jawaban 「はい、だいがくせいです」. 3) 「どうぞ よろしくおねがいします」 adalah ungkapan penutup perkenalan yang sopan.',
    level: 'easy',
  },
  {
    title: 'Menanyakan Nama dan Asal',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、___1___ は なんですか。',
        id: 'Permisi, siapa nama Anda?',
      },
      {
        speaker: 'B',
        jp: 'アリです。よろしく おねがいします。',
        id: 'Saya Ari. Mohon kerja samanya.',
      },
      {
        speaker: 'A',
        jp: 'アリさんは ___2___ から きましたか。',
        id: 'Ari-san berasal dari mana?',
      },
      {
        speaker: 'B',
        jp: 'インドネシア___3___ きました。',
        id: 'Saya datang dari Indonesia.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。にほんごが じょうずですね。',
        id: 'Begitu ya. Bahasa Jepang Anda pandai sekali.',
      },
      {
        speaker: 'B',
        jp: 'いいえ、まだまだです。',
        id: 'Tidak, masih jauh dari pandai.',
      },
    ],
    answers: ['おなまえ', 'どこ', 'から'],
    distractors: ['いつ', 'だれ', 'まで'],
    exp: '1) 「おなまえ」 adalah bentuk sopan untuk menanyakan nama lawan bicara. 2) 「どこ」 (di mana/dari mana) digunakan untuk menanyakan tempat asal. 3) Partikel 「から」 menyatakan titik asal (dari Indonesia).',
    level: 'easy',
  },
  {
    title: 'Keluarga di Rumah',
    lines: [
      {
        speaker: 'A',
        jp: 'さとうさんの ___1___ は なんにん いますか。',
        id: 'Keluarga Sato-san ada berapa orang?',
      },
      {
        speaker: 'B',
        jp: '___2___ います。ちちと ははと あにと わたしです。',
        id: 'Ada empat orang. Ayah, ibu, kakak laki-laki, dan saya.',
      },
      {
        speaker: 'A',
        jp: 'みんな いっしょに すんで ___3___ か。',
        id: 'Apakah semuanya tinggal bersama?',
      },
      {
        speaker: 'B',
        jp: 'はい、とうきょうに すんでいます。',
        id: 'Ya, kami tinggal di Tokyo.',
      },
      {
        speaker: 'A',
        jp: 'にぎやかで いいですね。',
        id: 'Ramai dan menyenangkan ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、まいにち たのしいですよ。',
        id: 'Ya, setiap hari menyenangkan.',
      },
    ],
    answers: ['かぞく', 'よにん', 'います'],
    distractors: ['ともだち', 'よっつ', 'あります'],
    exp: '1) 「かぞく」 berarti keluarga. 2) 「よにん」 adalah kata bantu bilangan untuk 4 orang (bukan 「よっつ」 yang untuk benda). 3) Pola 「すんでいます」 (sedang tinggal) menggunakan 「います」, bukan 「あります」.',
    level: 'easy',
  },
  {
    title: 'Pekerjaan Ayah dan Ibu',
    lines: [
      {
        speaker: 'A',
        jp: 'ユキさんの おとうさんは どんな しごとを していますか。',
        id: 'Ayah Yuki-san bekerja sebagai apa?',
      },
      {
        speaker: 'B',
        jp: '___1___ は こうこうの せんせいです。',
        id: 'Ayah saya adalah guru SMA.',
      },
      {
        speaker: 'A',
        jp: 'すごいですね。おかあさんは？',
        id: 'Hebat ya. Kalau ibu Anda?',
      },
      {
        speaker: 'B',
        jp: 'ははは びょういんで はたらいています。___2___ です。',
        id: 'Ibu saya bekerja di rumah sakit. Beliau adalah dokter.',
      },
      {
        speaker: 'A',
        jp: 'ごりょうしんとも いそがしい ___3___ ね。',
        id: 'Kedua orang tua Anda sibuk sekali ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、でも どようびは いっしょに ごはんを たべます。',
        id: 'Ya, tetapi hari Sabtu kami makan bersama.',
      },
    ],
    answers: ['ちち', 'いしゃ', 'です'],
    distractors: ['おとうさん', 'けいかん', 'ます'],
    exp: '1) Saat menyebut ayah sendiri kepada orang lain, gunakan 「ちち」 (bukan 「おとうさん」). 2) 「いしゃ」 berarti dokter, cocok dengan tempat kerja 「びょういん」 (rumah sakit). 3) Kata sifat-i 「いそがしい」 diikuti 「です」 agar menjadi bentuk sopan.',
    level: 'easy',
  },
  {
    title: 'Kakak Laki-laki yang Bekerja',
    lines: [
      {
        speaker: 'A',
        jp: 'ケンさんには きょうだいが いますか。',
        id: 'Apakah Ken-san punya saudara kandung?',
      },
      {
        speaker: 'B',
        jp: 'はい、___1___ が ひとり います。',
        id: 'Ya, saya punya satu kakak laki-laki.',
      },
      {
        speaker: 'A',
        jp: 'おにいさんは がくせいですか。',
        id: 'Apakah kakak laki-laki Anda pelajar?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、___2___ です。ぎんこうで はたらいています。',
        id: 'Bukan, dia karyawan perusahaan. Dia bekerja di bank.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。やさしい おにいさん ___3___ か。',
        id: 'Begitu ya. Apakah kakak Anda orang yang baik hati?',
      },
      {
        speaker: 'B',
        jp: 'はい、とても やさしいです。',
        id: 'Ya, dia sangat baik hati.',
      },
    ],
    answers: ['あに', 'かいしゃいん', 'です'],
    distractors: ['おにいさん', 'だいがくせい', 'います'],
    exp: '1) Untuk menyebut kakak laki-laki sendiri kepada orang lain, gunakan 「あに」. 2) 「かいしゃいん」 berarti karyawan perusahaan, sesuai konteks bekerja di bank. 3) Akhiran 「ですか」 digunakan untuk kalimat tanya dengan kata benda.',
    level: 'easy',
  },
  {
    title: 'Adik Perempuan di Sekolah',
    lines: [
      {
        speaker: 'A',
        jp: 'マヤさん、この しゃしんの ひとは ___1___ ですか。',
        id: 'Maya-san, orang di foto ini siapa?',
      },
      {
        speaker: 'B',
        jp: 'わたしの ___2___ です。ことし じゅうろくさいに なりました。',
        id: 'Itu adik perempuan saya. Tahun ini dia berumur 16 tahun.',
      },
      {
        speaker: 'A',
        jp: 'かわいいですね。こうこうせいですか。',
        id: 'Manis sekali ya. Apakah dia siswi SMA?',
      },
      {
        speaker: 'B',
        jp: 'はい、まいにち がっこうで えいごを ___3___ しています。',
        id: 'Ya, setiap hari dia belajar bahasa Inggris di sekolah.',
      },
      {
        speaker: 'A',
        jp: 'えいごが すきなんですね。',
        id: 'Dia suka bahasa Inggris ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、しょうらい せんせいに なりたいそうです。',
        id: 'Ya, katanya di masa depan dia ingin menjadi guru.',
      },
    ],
    answers: ['だれ', 'いもうと', 'べんきょう'],
    distractors: ['なに', 'あね', 'しごと'],
    exp: '1) 「だれ」 (siapa) dipakai untuk menanyakan orang. 2) 「いもうと」 berarti adik perempuan sendiri (sesuai umur 16 tahun dan siswi SMA). 3) 「べんきょうしています」 berarti sedang belajar.',
    level: 'easy',
  },
  {
    title: 'Kenalan dengan Teman Kampus',
    lines: [
      {
        speaker: 'A',
        jp: 'こんにちは。この クラスの ___1___ ですか。',
        id: 'Halo. Apakah kamu mahasiswa di kelas ini?',
      },
      {
        speaker: 'B',
        jp: 'はい、そうです。わたしは ブディです。',
        id: 'Ya, benar. Saya Budi.',
      },
      {
        speaker: 'A',
        jp: 'わたしは やまだです。ブディさんは なんねんせい ___2___ か。',
        id: 'Saya Yamada. Budi-san mahasiswa tingkat berapa?',
      },
      {
        speaker: 'B',
        jp: 'いちねんせいです。やまださんも いちねんせいですか。',
        id: 'Saya tingkat satu. Apakah Yamada-san juga tingkat satu?',
      },
      {
        speaker: 'A',
        jp: 'はい、いっしょに べんきょうしましょう。これから いい ___3___ に なれますね。',
        id: 'Ya, ayo belajar bersama. Mulai sekarang kita bisa menjadi teman baik ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、よろしく おねがいします！',
        id: 'Ya, mohon kerja samanya!',
      },
    ],
    answers: ['がくせい', 'です', 'ともだち'],
    distractors: ['かいしゃいん', 'ます', 'かぞく'],
    exp: '1) 「がくせい」 berarti pelajar/mahasiswa di kelas tersebut. 2) 「なんねんせいですか」 menggunakan 「です」 untuk menanyakan tingkat pendidikan. 3) 「ともだち」 berarti teman.',
    level: 'easy',
  },
  {
    title: 'Menanyakan Nomor Telepon',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、すずきさんの ___1___ を おしえて ください。',
        id: 'Permisi, tolong beri tahu nomor telepon Suzuki-san.',
      },
      {
        speaker: 'B',
        jp: 'いいですよ。メモを ___2___ いますか。',
        id: 'Boleh. Apakah Anda membawa catatan?',
      },
      {
        speaker: 'A',
        jp: 'はい、ここに あります。おねがいします。',
        id: 'Ya, ada di sini. Silakan.',
      },
      {
        speaker: 'B',
        jp: 'ゼロきゅうゼロ の いちにさんよん の ごろくななはち です。',
        id: '090-1234-5678.',
      },
      {
        speaker: 'A',
        jp: '___3___ ございます。あとで でんわを かけます。',
        id: 'Terima kasih banyak. Nanti saya akan menelepon.',
      },
      {
        speaker: 'B',
        jp: 'はい、いつでも どうぞ。',
        id: 'Ya, silakan kapan saja.',
      },
    ],
    answers: ['でんわばんごう', 'もって', 'ありがとう'],
    distractors: ['じゅうしょ', 'かって', 'すみません'],
    exp: '1) 「でんわばんごう」 berarti nomor telepon, sesuai jawaban angka telepon di baris keempat. 2) 「もっていますか」 berarti apakah membawa/memiliki. 3) 「ありがとうございます」 adalah ungkapan terima kasih sopan.',
    level: 'easy',
  },
  {
    title: 'Menanyakan Alamat Rumah',
    lines: [
      {
        speaker: 'A',
        jp: 'ディナさん、あたらしい いえの ___1___ は どこですか。',
        id: 'Dina-san, di mana alamat rumah barumu?',
      },
      {
        speaker: 'B',
        jp: 'さくらまちの さんちょうめ です。',
        id: 'Di Sakuramachi 3-chome.',
      },
      {
        speaker: 'A',
        jp: 'えきから ___2___ ですか。',
        id: 'Apakah dekat dari stasiun?',
      },
      {
        speaker: 'B',
        jp: 'はい、あるいて ごふん ぐらいです。',
        id: 'Ya, sekitar lima menit jalan kaki.',
      },
      {
        speaker: 'A',
        jp: 'ちずを この かみに ___3___ ください。',
        id: 'Tolong gambar/tulis petanya di kertas ini.',
      },
      {
        speaker: 'B',
        jp: 'わかりました。いま かきますね。',
        id: 'Baik. Sekarang saya tulis ya.',
      },
    ],
    answers: ['じゅうしょ', 'ちかい', 'かいて'],
    distractors: ['なまえ', 'ひろい', 'よんで'],
    exp: '1) 「じゅうしょ」 berarti alamat. 2) 「ちかい」 (dekat) cocok dengan jawaban jarak 5 menit jalan kaki. 3) 「かいてください」 berarti tolong tulis/gambar.',
    level: 'easy',
  },
  {
    title: 'Memberi Oleh-oleh kepada Teman',
    lines: [
      {
        speaker: 'A',
        jp: 'たかはしさん、これ、バリの ___1___ です。どうぞ。',
        id: 'Takahashi-san, ini oleh-oleh dari Bali. Silakan.',
      },
      {
        speaker: 'B',
        jp: 'わあ、ありがとうございます！なんですか。',
        id: 'Wah, terima kasih banyak! Apa ini?',
      },
      {
        speaker: 'A',
        jp: 'おいしい コーヒーです。たかはしさんに ___2___。',
        id: 'Ini kopi yang enak. Saya berikan untuk Takahashi-san.',
      },
      {
        speaker: 'B',
        jp: 'わたしは コーヒーが だいすきです。とても ___3___ です。',
        id: 'Saya sangat suka kopi. Saya senang sekali.',
      },
      {
        speaker: 'A',
        jp: 'よかった！ぜひ のんで くださいね。',
        id: 'Syukurlah! Pastikan untuk meminumnya ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、きょうの よる さっそく のみます。',
        id: 'Ya, malam ini akan langsung saya minum.',
      },
    ],
    answers: ['おみやげ', 'あげます', 'うれしい'],
    distractors: ['てがみ', 'もらいます', 'さびしい'],
    exp: '1) 「おみやげ」 berarti oleh-oleh. 2) 「あげます」 digunakan saat pembicara memberi sesuatu kepada orang lain. 3) 「うれしい」 berarti senang/gembira saat menerima hadiah.',
    level: 'easy',
  },
  {
    title: 'Pegawai Toko yang Ramah',
    lines: [
      {
        speaker: 'A',
        jp: 'あのみせの ___1___ は とても しんせつですね。',
        id: 'Pegawai toko itu sangat ramah ya.',
      },
      {
        speaker: 'B',
        jp: 'ほんとうですね。あの ひとは わたしの ___2___ です。',
        id: 'Benar sekali. Orang itu adalah teman saya.',
      },
      {
        speaker: 'A',
        jp: 'えっ、そうなんですか！まいにち あそこで ___3___ いますか。',
        id: 'Eh, benarkah! Apakah dia bekerja di sana setiap hari?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、げつようびと すいようびと きんようび だけです。',
        id: 'Tidak, hanya hari Senin, Rabu, dan Jumat saja.',
      },
      {
        speaker: 'A',
        jp: 'つぎに あった とき、あいさつ したいです。',
        id: 'Lain kali saat bertemu, saya ingin menyapanya.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、こんど しょうかい しますね。',
        id: 'Kalau begitu, lain kali saya kenalkan ya.',
      },
    ],
    answers: ['てんいん', 'ともだち', 'はたらいて'],
    distractors: ['いしゃ', 'せんせい', 'あそんで'],
    exp: '1) 「てんいん」 berarti pegawai toko. 2) 「ともだち」 berarti teman. 3) 「はたらいていますか」 (apakah bekerja) sesuai dengan jadwal hari kerja di jawaban B.',
    level: 'easy',
  },
  {
    title: 'Rekan Kerja di Kantor Baru',
    lines: [
      {
        speaker: 'A',
        jp: 'おはようございます。きょうから この ___1___ で はたらく サリです。',
        id: 'Selamat pagi. Saya Sari yang mulai bekerja di perusahaan ini hari ini.',
      },
      {
        speaker: 'B',
        jp: 'おはようございます。わたしは いとうです。___2___ へやで しごとを しますね。',
        id: 'Selamat pagi. Saya Ito. Kita bekerja di ruangan yang sama ya.',
      },
      {
        speaker: 'A',
        jp: 'わからない ことが たくさん あります。よろしく ___3___。',
        id: 'Ada banyak hal yang belum saya mengerti. Mohon bimbingannya.',
      },
      {
        speaker: 'B',
        jp: 'だいじょうぶですよ。なんでも きいて くださいね。',
        id: 'Tidak apa-apa. Tanyakan saja apa pun ya.',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。がんばります。',
        id: 'Terima kasih. Saya akan berusaha sebaik mungkin.',
      },
      {
        speaker: 'B',
        jp: 'いっしょに がんばりましょう。',
        id: 'Ayo kita berusaha bersama-sama.',
      },
    ],
    answers: ['かいしゃ', 'おなじ', 'おねがいします'],
    distractors: ['がっこう', 'ちがう', 'しつれいします'],
    exp: '1) 「かいしゃ」 berarti perusahaan/kantor tempat bekerja. 2) 「おなじ」 berarti sama (ruangan yang sama). 3) 「よろしくおねがいします」 dipakai saat meminta bimbingan/kerja sama rekan kerja baru.',
    level: 'easy',
  },
  {
    title: 'Mengundang Teman ke Rumah',
    lines: [
      {
        speaker: 'A',
        jp: 'みかさん、こんどの ___1___ は ひまですか。',
        id: 'Mika-san, apakah hari Minggu nanti kamu senggang?',
      },
      {
        speaker: 'B',
        jp: 'はい、とくに よていは ありませんよ。',
        id: 'Ya, tidak ada rencana khusus kok.',
      },
      {
        speaker: 'A',
        jp: 'よかったら、わたしの ___2___ へ あそびに きませんか。',
        id: 'Kalau mau, maukah kamu main ke rumahku?',
      },
      {
        speaker: 'B',
        jp: 'ぜひ いきたいです！なにか もって いきましょうか。',
        id: 'Saya sangat ingin pergi! Apakah saya perlu membawa sesuatu?',
      },
      {
        speaker: 'A',
        jp: 'いいえ、なにも いりません。いっしょに ひるごはんを ___3___。',
        id: 'Tidak, tidak perlu membawa apa-apa. Ayo makan siang bersama.',
      },
      {
        speaker: 'B',
        jp: 'わあ、たのしみです！',
        id: 'Wah, tidak sabar rasanya!',
      },
    ],
    answers: ['にちようび', 'いえ', 'たべましょう'],
    distractors: ['きのう', 'えき', 'たべました'],
    exp: '1) 「にちようび」 (hari Minggu) cocok dengan 「こんどの」 (yang akan datang). 2) 「いえ」 (rumah) cocok dengan ajakan 「あそびにきませんか」 (maukah main ke rumah). 3) 「たべましょう」 adalah bentuk ajakan "ayo makan".',
    level: 'easy',
  },

  // ==================== MEDIUM (14–23) ====================
  {
    title: 'Menerima Hadiah Ulang Tahun',
    lines: [
      {
        speaker: 'A',
        jp: 'きれいな とけいですね。あたらしく かったんですか。',
        id: 'Jam tangan yang bagus ya. Apakah kamu baru membelinya?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、きのうの ___1___ に あねから もらいました。',
        id: 'Bukan, kemarin saya mendapatkannya dari kakak perempuan saya saat ulang tahun.',
      },
      {
        speaker: 'A',
        jp: 'きのうは たんじょうび だったんですね！おめでとう ございます。',
        id: 'Kemarin ulang tahunmu ya! Selamat ulang tahun.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。とても たいせつに ___2___ います。',
        id: 'Terima kasih banyak. Saya menjaganya dengan sangat baik.',
      },
      {
        speaker: 'A',
        jp: 'おねえさんは とても やさしいですね。なにか おれいを ___3___ か。',
        id: 'Kakak perempuanmu sangat baik ya. Apakah kamu sudah mengucapkan terima kasih?',
      },
      {
        speaker: 'B',
        jp: 'はい、すぐ でんわで ありがとうと いいました。',
        id: 'Ya, saya langsung menelepon dan mengucapkan terima kasih.',
      },
    ],
    answers: ['たんじょうび', 'して', 'いいました'],
    distractors: ['やすみ', 'みて', 'ききました'],
    exp: '1) 「たんじょうび」 berarti hari ulang tahun, diperkuat oleh ucapan selamat di baris berikutnya. 2) Pola 「たいせつにしています」 berarti merawat/menjaga dengan baik. 3) 「おれいをいいましたか」 berarti apakah sudah mengucapkan terima kasih.',
    level: 'medium',
  },
  {
    title: 'Mengenal Polisi di Pos Jaga',
    lines: [
      {
        speaker: 'A',
        jp: 'えきの まえの こうばんに いる ひとは、いつも げんきに あいさつ しますね。',
        id: 'Orang yang berada di pos polisi depan stasiun selalu menyapa dengan semangat ya.',
      },
      {
        speaker: 'B',
        jp: 'ああ、あの ___1___ ですね。わたしの おじの ともだちなんです。',
        id: 'Oh, polisi itu ya. Beliau adalah teman paman saya.',
      },
      {
        speaker: 'A',
        jp: 'そうなんですか！まいにち そとに たっていて、___2___ でしょうね。',
        id: 'Benarkah! Berdiri di luar setiap hari pasti berat ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、でも まちの ひとと はなすのが ___3___ と いっていました。',
        id: 'Ya, tetapi beliau berkata bahwa berbicara dengan warga kota itu menyenangkan.',
      },
      {
        speaker: 'A',
        jp: 'すてきな しごとですね。',
        id: 'Pekerjaan yang luar biasa ya.',
      },
      {
        speaker: 'B',
        jp: 'わたしも あの ひとを そんけい しています。',
        id: 'Saya juga menghormati beliau.',
      },
    ],
    answers: ['けいかん', 'たいへん', 'たのしい'],
    distractors: ['てんいん', 'ひま', 'つまらない'],
    exp: '1) 「けいかん」 berarti polisi, sesuai dengan kata 「こうばん」 (pos polisi). 2) 「たいへん」 berarti berat/melelahkan. 3) 「たのしい」 (menyenangkan) menunjukkan kontras dengan kata hubung 「でも」 (tetapi).',
    level: 'medium',
  },
  {
    title: 'Memperkenalkan Orang Tua ke Teman',
    lines: [
      {
        speaker: 'A',
        jp: 'あ、これは わたしの ___1___ の しゃしんです。みてください。',
        id: 'Oh, ini foto kedua orang tua saya. Silakan lihat.',
      },
      {
        speaker: 'B',
        jp: 'わあ、おとうさんも おかあさんも とても ___2___ ですね。',
        id: 'Wah, baik ayah maupun ibu Anda terlihat sangat muda ya.',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。いま ふたりで いなかに すんでいます。',
        id: 'Terima kasih. Sekarang mereka berdua tinggal di kampung halaman.',
      },
      {
        speaker: 'B',
        jp: 'ときどき あいに ___3___ か。',
        id: 'Apakah kamu kadang-kadang pulang untuk menemui mereka?',
      },
      {
        speaker: 'A',
        jp: 'はい、なつやすみと ふゆやすみに かえります。',
        id: 'Ya, saya pulang saat liburan musim panas dan liburan musim dingin.',
      },
      {
        speaker: 'B',
        jp: 'ごりょうしんも きっと よろこびますね。',
        id: 'Orang tuamu pasti senang sekali ya.',
      },
    ],
    answers: ['りょうしん', 'わかい', 'かえります'],
    distractors: ['きょうだい', 'ふるい', 'きます'],
    exp: '1) 「りょうしん」 berarti kedua orang tua (ayah dan ibu). 2) 「わかい」 berarti muda (untuk orang, bukan 「ふるい」 yang untuk benda). 3) 「かえります」 berarti pulang ke rumah/kampung halaman.',
    level: 'medium',
  },
  {
    title: 'Bertukar Pesan dengan Tetangga',
    lines: [
      {
        speaker: 'A',
        jp: 'こんにちは。___1___ の へやの わたなべです。',
        id: 'Halo. Saya Watanabe dari kamar sebelah.',
      },
      {
        speaker: 'B',
        jp: 'あ、わたなべさん、こんにちは。いつも おせわに なって ___2___。',
        id: 'Oh, Watanabe-san, halo. Terima kasih atas bantuan Anda selama ini.',
      },
      {
        speaker: 'A',
        jp: 'こちらこそ。もう この まちの せいかつに なれましたか。',
        id: 'Sama-sama. Apakah Anda sudah terbiasa dengan kehidupan di kota ini?',
      },
      {
        speaker: 'B',
        jp: 'はい、おかげさまで すっかり なれました。',
        id: 'Ya, berkat bantuan Anda, saya sudah benar-benar terbiasa.',
      },
      {
        speaker: 'A',
        jp: 'なにか ___3___ ことが あったら、いつでも いって くださいね。',
        id: 'Kalau ada sesuatu yang menyulitkan, beri tahu saya kapan saja ya.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。とても あんしん しました。',
        id: 'Terima kasih banyak. Saya merasa sangat lega.',
      },
    ],
    answers: ['となり', 'います', 'こまった'],
    distractors: ['うえ', 'あります', 'たのしい'],
    exp: '1) 「となりのへや」 berarti kamar sebelah (tetangga). 2) Ungkapan sopan tetap 「いつも おせわになって います」 menggunakan 「います」. 3) 「こまったこと」 berarti hal yang menyulitkan/masalah.',
    level: 'medium',
  },
  {
    title: 'Mengundang Rekan Kerja Makan Malam',
    lines: [
      {
        speaker: 'A',
        jp: 'きむらさん、きょうの ___1___ は なんじに おわりますか。',
        id: 'Kimura-san, pekerjaan hari ini selesai jam berapa?',
      },
      {
        speaker: 'B',
        jp: 'ろくじ ごろに おわる よていです。',
        id: 'Rencananya selesai sekitar jam enam.',
      },
      {
        speaker: 'A',
        jp: 'よかったら、いっしょに ___2___ を たべに いきませんか。',
        id: 'Kalau berkenan, maukah pergi makan malam bersama?',
      },
      {
        speaker: 'B',
        jp: 'いいですね！___3___ いきたいです。',
        id: 'Ide bagus! Saya sangat ingin pergi.',
      },
      {
        speaker: 'A',
        jp: 'えきの ちかくに おいしい ラーメンやが あるんですよ。',
        id: 'Di dekat stasiun ada kedai ramen yang enak lho.',
      },
      {
        speaker: 'B',
        jp: 'たのしみですね。じゃあ、ろくじに げんかんで あいましょう。',
        id: 'Menyenangkan ya. Kalau begitu, ayo bertemu di pintu masuk jam enam.',
      },
    ],
    answers: ['しごと', 'ばんごはん', 'ぜひ'],
    distractors: ['じゅぎょう', 'あさごはん', 'あまり'],
    exp: '1) 「しごと」 berarti pekerjaan (konteks rekan kerja). 2) 「ばんごはん」 berarti makan malam, cocok dengan waktu selesai jam 6 sore. 3) 「ぜひ」 berarti tentu saja/sangat (dipakai saat menerima ajakan dengan antusias).',
    level: 'medium',
  },
  {
    title: 'Adik Laki-laki yang Suka Sepak Bola',
    lines: [
      {
        speaker: 'A',
        jp: 'リキさん、おとうとさんは いま なにを していますか。',
        id: 'Riki-san, adik laki-lakimu sekarang sedang apa?',
      },
      {
        speaker: 'B',
        jp: '___1___ は ちゅうがくせいです。サッカーが だいすきなんです。',
        id: 'Adik laki-laki saya siswa SMP. Dia sangat suka sepak bola.',
      },
      {
        speaker: 'A',
        jp: 'へえ、サッカーが ___2___ なんですね。',
        id: 'Wah, dia pandai bermain sepak bola ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、___3___ どようびに こうえんで れんしゅう しています。',
        id: 'Ya, setiap minggu hari Sabtu dia berlatih di taman.',
      },
      {
        speaker: 'A',
        jp: 'こんど わたしも みに いきたいです。',
        id: 'Lain kali saya juga ingin pergi menonton.',
      },
      {
        speaker: 'B',
        jp: 'ほんとうですか。おとうとも きっと よろこびますよ。',
        id: 'Benarkah? Adik saya pasti juga akan senang.',
      },
    ],
    answers: ['おとうと', 'じょうず', 'まいしゅう'],
    distractors: ['あに', 'へた', 'まいばん'],
    exp: '1) Untuk menyebut adik laki-laki sendiri, gunakan 「おとうと」. 2) 「じょうず」 (pandai) sesuai pujian untuk orang yang sangat suka dan rajin berlatih sepak bola. 3) 「まいしゅう どようび」 berarti setiap hari Sabtu.',
    level: 'medium',
  },
  {
    title: 'Memberi Buku kepada Adik Kelas',
    lines: [
      {
        speaker: 'A',
        jp: 'あ、その にほんごの ___1___、わたしも ほしいと おもって いました。',
        id: 'Oh, buku pelajaran bahasa Jepang itu, saya juga sedang ingin memilikinya.',
      },
      {
        speaker: 'B',
        jp: 'わたしは もう おわりましたから、よかったら ___2___ よ。',
        id: 'Saya sudah selesai mempelajarinya, jadi kalau mau saya berikan untukmu lho.',
      },
      {
        speaker: 'A',
        jp: 'えっ、ほんとうに いいんですか。',
        id: 'Eh, apakah benar-benar boleh?',
      },
      {
        speaker: 'B',
        jp: 'もちろんです。べんきょうに ___3___ ください。',
        id: 'Tentu saja. Silakan gunakan untuk belajar.',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます！たいせつに よみます。',
        id: 'Terima kasih banyak! Akan saya baca baik-baik.',
      },
      {
        speaker: 'B',
        jp: 'わからない ところが あったら、いつでも きいて くださいね。',
        id: 'Kalau ada bagian yang tidak dimengerti, tanyakan saja kapan pun ya.',
      },
    ],
    answers: ['きょうかしょ', 'あげます', 'つかって'],
    distractors: ['しんぶん', 'もらいます', 'うって'],
    exp: '1) 「きょうかしょ」 berarti buku pelajaran. 2) 「あげます」 dipakai karena pembicara (B) yang memberikan buku kepada lawan bicara (A). 3) 「つかってください」 berarti silakan gunakan.',
    level: 'medium',
  },
  {
    title: 'Hadiah dari Orang Tua di Kampung',
    lines: [
      {
        speaker: 'A',
        jp: 'アニさん、おおきな はこですね。なにが はいって いますか。',
        id: 'Ani-san, kotak yang besar ya. Apa isinya?',
      },
      {
        speaker: 'B',
        jp: 'くにの ___1___ から にもつを もらいました。',
        id: 'Saya mendapat kiriman paket dari orang tua di kampung halaman.',
      },
      {
        speaker: 'A',
        jp: 'わあ、いいですね！なかは たべもの ですか。',
        id: 'Wah, asyik ya! Apakah isinya makanan?',
      },
      {
        speaker: 'B',
        jp: 'はい、ははが つくった おかしと、ふゆの ___2___ です。',
        id: 'Ya, kue buatan ibu dan baju musim dingin.',
      },
      {
        speaker: 'A',
        jp: 'おかあさんの てづくり おかし、とても ___3___ ですね。',
        id: 'Kue buatan ibu sendiri, pasti sangat membahagiakan ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、あとで みんなにも わけて あげますね。',
        id: 'Ya, nanti akan saya bagikan juga ke semua orang.',
      },
    ],
    answers: ['りょうしん', 'ふく', 'うれしい'],
    distractors: ['ともだち', 'くつ', 'かなしい'],
    exp: '1) 「りょうしん」 berarti orang tua (terlihat dari penyebutan 「はは」 di baris keempat). 2) 「ふゆの ふく」 berarti pakaian musim dingin. 3) 「うれしい」 berarti senang/membahagiakan.',
    level: 'medium',
  },
  {
    title: 'Mengajak Teman ke Pesta di Rumah',
    lines: [
      {
        speaker: 'A',
        jp: 'らいしゅうの どようびに いえで ちいさい ___1___ を します。',
        id: 'Hari Sabtu minggu depan saya akan mengadakan pesta kecil di rumah.',
      },
      {
        speaker: 'B',
        jp: 'たのしそうですね！だれが きますか。',
        id: 'Kedengarannya seru ya! Siapa saja yang datang?',
      },
      {
        speaker: 'A',
        jp: 'クラスの ともだちを ごにん ___2___。けんじさんも ぜひ きて ください。',
        id: 'Saya mengundang lima teman kelas. Kenji-san juga tolong datang ya.',
      },
      {
        speaker: 'B',
        jp: 'ありがとう！___3___ に いけば いいですか。',
        id: 'Terima kasih! Jam berapa saya sebaiknya datang?',
      },
      {
        speaker: 'A',
        jp: 'ごご ごじ ごろに きて ください。',
        id: 'Tolong datang sekitar jam lima sore.',
      },
      {
        speaker: 'B',
        jp: 'わかりました。ジュースを かって いきますね。',
        id: 'Baik. Saya akan membelikan jus untuk dibawa ya.',
      },
    ],
    answers: ['パーティー', 'よびました', 'なんじ'],
    distractors: ['テスト', 'みました', 'どこ'],
    exp: '1) 「パーティー」 berarti pesta. 2) 「よびました」 (bentuk lampau dari 「よぶ」) berarti sudah mengundang. 3) 「なんじに」 (jam berapa) sesuai dengan jawaban waktu 「ごご ごじ ごろ」.',
    level: 'medium',
  },
  {
    title: 'Berterima Kasih kepada Guru',
    lines: [
      {
        speaker: 'A',
        jp: 'らいげつ、にほんごの ___1___ が くにへ かえりますね。',
        id: 'Bulan depan, guru bahasa Jepang kita akan pulang ke negaranya ya.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。さびしく なりますね。なにか プレゼントを ___2___たいです。',
        id: 'Benar juga. Jadi terasa sedih ya. Saya ingin memberikan sebuah hadiah.',
      },
      {
        speaker: 'A',
        jp: 'きれいな ___3___ と、みんなの メッセージカードは どうですか。',
        id: 'Bagaimana kalau bunga yang indah dan kartu pesan dari kita semua?',
      },
      {
        speaker: 'B',
        jp: 'すてきですね！せんせいも きっと よろこびますよ。',
        id: 'Bagus sekali! Guru pasti juga akan sangat senang.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、あした クラスの みんなに はなしましょう。',
        id: 'Kalau begitu, besok ayo kita bicarakan dengan semua teman di kelas.',
      },
      {
        speaker: 'B',
        jp: 'はい、いっしょに じゅんび しましょう。',
        id: 'Ya, ayo kita persiapkan bersama.',
      },
    ],
    answers: ['せんせい', 'あげ', 'おはな'],
    distractors: ['がくせい', 'もらい', 'おかね'],
    exp: '1) 「せんせい」 berarti guru (diperkuat oleh kalimat 「せんせいも きっと よろこびますよ」). 2) 「あげたい」 berarti ingin memberi (dari 「あげる」). 3) 「おはな」 berarti bunga, pilihan hadiah yang wajar dan sopan untuk guru.',
    level: 'medium',
  },
];
