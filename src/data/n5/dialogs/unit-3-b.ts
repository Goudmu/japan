import type { QuizDialogRaw } from '@/data/dialogs/types';

export const N5_DIALOGS_UNIT_3_B: QuizDialogRaw[] = [
  {
    title: 'Rencana Belajar Kelompok di Perpustakaan',
    level: 'medium',
    lines: [
      {
        speaker: 'A',
        jp: 'あしたの にほんごの テスト、もう じゅんびしましたか。',
        id: 'Apakah kamu sudah bersiap untuk ujian bahasa Jepang besok?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、まだです。ひとりだと なかなか すすみません。',
        id: 'Belum. Kalau sendirian, rasanya susah sekali maju.',
      },
      {
        speaker: 'A',
        jp: 'よかったら、じゅぎょうの あとで ___1___ べんきょうしませんか。',
        id: 'Kalau mau, bagaimana kalau kita belajar bersama setelah pelajaran?',
      },
      {
        speaker: 'B',
        jp: 'いいですね！どこで べんきょうしますか。',
        id: 'Ide bagus! Di mana kita akan belajar?',
      },
      {
        speaker: 'A',
        jp: 'だいがくの ___2___ は しずかですから、そこが いいと おもいます。',
        id: 'Perpustakaan universitas itu tenang, jadi menurutku di sana bagus.',
      },
      {
        speaker: 'B',
        jp: 'わかりました。さんじに そこで ___3___。',
        id: 'Baiklah. Mari kita belajar di sana jam tiga.',
      },
    ],
    answers: ['いっしょに', 'としょかん', 'べんきょうしましょう'],
    distractors: ['ひとりで', 'たいいくかん', 'べんきょうしました'],
    exp: '1) いっしょに (bersama-sama) cocok untuk mengajak belajar kelompok. 2) としょかん (perpustakaan) adalah tempat yang tenang untuk belajar. 3) べんきょうしましょう (mari kita belajar) adalah bentuk ajakan yang menyetujui rencana.',
  },
  {
    title: 'Membandingkan Kamus Kertas dan Kamus Elektronik',
    level: 'medium',
    lines: [
      {
        speaker: 'A',
        jp: 'あたらしい にほんごの じしょを かいたいんですが、まよっています。',
        id: 'Saya ingin membeli kamus bahasa Jepang yang baru, tapi masih bingung.',
      },
      {
        speaker: 'B',
        jp: 'かみの じしょと でんしじしょと、___1___ が いいですか。',
        id: 'Antara kamus kertas dan kamus elektronik, mana yang lebih bagus?',
      },
      {
        speaker: 'A',
        jp: 'たなかさんは いつも なにを つかっていますか。',
        id: 'Tanaka-san biasanya memakai yang mana?',
      },
      {
        speaker: 'B',
        jp: 'わたしは でんしじしょの ___2___ が いいと おもいます。かるいですから。',
        id: 'Menurut saya kamus elektronik lebih bagus. Karena ringan.',
      },
      {
        speaker: 'A',
        jp: 'ことばも はやく しらべられますか。',
        id: 'Apakah kata-kata juga bisa dicari dengan cepat?',
      },
      {
        speaker: 'B',
        jp: 'ええ、かんじも すぐ わかるので、とても ___3___ ですよ。',
        id: 'Ya, kanji juga langsung ketahuan, jadi sangat praktis lho.',
      },
    ],
    answers: ['どちら', 'ほう', 'べんり'],
    distractors: ['どこ', 'ところ', 'たいへん'],
    exp: '1) どちら (yang mana) digunakan untuk menanyakan pilihan di antara dua hal. 2) ～の ほう dipakai untuk menyatakan pilihan yang lebih condong dalam perbandingan. 3) べんり (praktis) sesuai dengan alasan ringan dan cepat mencari kata.',
  },
  {
    title: 'Bertanya Soal PR yang Sulit kepada Guru',
    level: 'medium',
    lines: [
      {
        speaker: 'A',
        jp: 'せんせい、すみません。いま すこし よろしいですか。',
        id: 'Permisi, Guru. Apakah sekarang ada waktu sebentar?',
      },
      {
        speaker: 'B',
        jp: 'はい、なんですか。',
        id: 'Ya, ada apa?',
      },
      {
        speaker: 'A',
        jp: 'きのうの ___1___ に ついて しつもんが あります。',
        id: 'Saya ada pertanyaan tentang PR kemarin.',
      },
      {
        speaker: 'B',
        jp: 'どの もんだいですか。みせて ください。',
        id: 'Soal yang mana? Tolong perlihatkan.',
      },
      {
        speaker: 'A',
        jp: 'にじゅうページの さんばんが よく ___2___。',
        id: 'Nomor tiga di halaman dua puluh saya kurang mengerti.',
      },
      {
        speaker: 'B',
        jp: 'ああ、ここは すこし むずかしいですね。もう いちど ___3___ あげますよ。',
        id: 'Ah, bagian ini memang agak sulit ya. Akan saya ajarkan sekali lagi ya.',
      },
    ],
    answers: ['しゅくだい', 'わかりません', 'おしえて'],
    distractors: ['じゅぎょう', 'しりません', 'ならって'],
    exp: '1) しゅくだい (PR) cocok dengan konteks menanyakan soal halaman 20 dari kemarin. 2) わかりません (tidak mengerti) digunakan untuk materi pelajaran yang belum dipahami. 3) おしえて (mengajarkan) dipakai guru yang menawarkan untuk menjelaskan ulang.',
  },
  {
    title: 'Penghapus Tertinggal di Rumah',
    level: 'medium',
    lines: [
      {
        speaker: 'A',
        jp: 'あれ、おかしいな。かばんの なかに ないんです。',
        id: 'Lho, aneh ya. Tidak ada di dalam tas.',
      },
      {
        speaker: 'B',
        jp: 'どうしたんですか。なにを さがして いるんですか。',
        id: 'Ada apa? Kamu sedang mencari apa?',
      },
      {
        speaker: 'A',
        jp: '___1___ です。えんぴつは あるんですが。',
        id: 'Penghapus. Pensilnya sih ada.',
      },
      {
        speaker: 'B',
        jp: 'いえに ___2___ か。',
        id: 'Apakah tertinggal di rumah?',
      },
      {
        speaker: 'A',
        jp: 'たぶん つくえの うえに おいたままに しました。',
        id: 'Mungkin saya biarkan saja di atas meja.',
      },
      {
        speaker: 'B',
        jp: 'わたしは ふたつ もって いますよ。ひとつ ___3___。',
        id: 'Saya membawa dua lho. Mau saya pinjamkan satu?',
      },
    ],
    answers: ['けしゴム', 'わすれました', 'かしましょうか'],
    distractors: ['えんぴつ', 'なくしました', 'かりましょうか'],
    exp: '1) けしゴム (penghapus) berpasangan dengan えんぴつは ある (pensil ada). 2) わすれました (lupa/tertinggal) cocok dengan kalimat berikutnya tentang menaruhnya di atas meja rumah. 3) かしましょうか (mau saya pinjamkan?) digunakan saat menawarkan bantuan meminjamkan barang.',
  },
  {
    title: 'Cara Menghafal Kanji dengan Buku Catatan',
    level: 'medium',
    lines: [
      {
        speaker: 'A',
        jp: 'リーさんは いつも テストの てんすうが いいですね。',
        id: 'Lee-san, nilai ujianmu selalu bagus ya.',
      },
      {
        speaker: 'B',
        jp: 'いえ、そんな こと ありませんよ。',
        id: 'Tidak, tidak seperti itu kok.',
      },
      {
        speaker: 'A',
        jp: 'どうやって あたらしい ___1___ を おぼえて いますか。',
        id: 'Bagaimana caramu menghafal kanji yang baru?',
      },
      {
        speaker: 'B',
        jp: 'わたしは まいばん ___2___ かいて れんしゅうします。',
        id: 'Saya berlatih dengan menulisnya berkali-kali setiap malam.',
      },
      {
        speaker: 'A',
        jp: 'へえ、みる だけじゃ だめなんですね。',
        id: 'Wah, hanya melihat saja memang tidak cukup ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、あたらしい ___3___ に かくと、よく おぼえられますよ。',
        id: 'Ya, kalau ditulis di buku catatan baru, bisa lebih mudah dihafal lho.',
      },
    ],
    answers: ['かんじ', 'なんかいも', 'ノート'],
    distractors: ['ひらがな', 'いつでも', 'テスト'],
    exp: '1) かんじ (kanji) adalah huruf yang umum dihafal dengan latihan menulis berulang. 2) なんかいも (berkali-kali) menjelaskan cara berlatih menulis. 3) ノート (buku catatan) adalah tempat menulis latihan kanji.',
  },
  {
    title: 'Meminjam Buku di Perpustakaan Universitas',
    level: 'medium',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、この にほんごの ほんを ___1___ んですが。',
        id: 'Permisi, saya ingin meminjam buku bahasa Jepang ini.',
      },
      {
        speaker: 'B',
        jp: 'はい、がくせいしょうを みせて ください。',
        id: 'Baik, tolong perlihatkan kartu mahasiswa Anda.',
      },
      {
        speaker: 'A',
        jp: 'はい、どうぞ。あのう、___2___ かりられますか。',
        id: 'Ini, silakan. Anu, bisa dipinjam berapa minggu?',
      },
      {
        speaker: 'B',
        jp: 'にしゅうかんです。いつまでに かえすか、この かみに かいて あります。',
        id: 'Dua minggu. Kapan harus dikembalikan sudah tertulis di kertas ini.',
      },
      {
        speaker: 'A',
        jp: 'わかりました。よみおわったら、すぐ ___3___。',
        id: 'Baik, mengerti. Kalau sudah selesai dibaca, akan segera saya kembalikan.',
      },
      {
        speaker: 'B',
        jp: 'はい、よろしく おねがいします。',
        id: 'Baik, terima kasih.',
      },
    ],
    answers: ['かりたい', 'なんしゅうかん', 'かえします'],
    distractors: ['かしたい', 'なんじかん', 'よみます'],
    exp: '1) かりたい (ingin meminjam) adalah ungkapan yang tepat untuk peminjam buku. 2) なんしゅうかん (berapa minggu) sesuai dengan jawaban にしゅうかん (dua minggu). 3) かえします (akan mengembalikan) cocok dalam konteks mengembalikan buku perpustakaan.',
  },
  {
    title: 'Persiapan Ujian Bahasa Inggris Minggu Depan',
    level: 'medium',
    lines: [
      {
        speaker: 'A',
        jp: '___1___ の げつようびに えいごの しけんが ありますね。',
        id: 'Hari Senin minggu depan ada ujian bahasa Inggris ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、きょうかしょの いちから ごページまで ですね。',
        id: 'Ya, dari halaman satu sampai lima buku pelajaran, kan.',
      },
      {
        speaker: 'A',
        jp: 'ぶんぽうは だいじょうぶですが、たんごが たくさん あって ___2___ です。',
        id: 'Tata bahasanya tidak masalah, tapi kosakatanya banyak jadi sulit.',
      },
      {
        speaker: 'B',
        jp: 'わたしも たんごを おぼえるのが にがてです。',
        id: 'Saya juga kurang pandai menghafal kosakata.',
      },
      {
        speaker: 'A',
        jp: 'どようびと にちようびに しっかり ふくしゅうしましょう。',
        id: 'Mari kita mengulang pelajaran dengan sungguh-sungguh di hari Sabtu dan Minggu.',
      },
      {
        speaker: 'B',
        jp: 'はい、いい てんすうを とるために ___3___！',
        id: 'Ya, saya akan berusaha keras demi mendapat nilai bagus!',
      },
    ],
    answers: ['らいしゅう', 'むずかしい', 'がんばります'],
    distractors: ['せんしゅう', 'やさしい', 'やすみます'],
    exp: '1) らいしゅう (minggu depan) sesuai dengan rencana ujian yang akan datang. 2) むずかしい (sulit) cocok dengan konteks kosakata yang banyak dan respon B yang juga merasa kurang pandai. 3) がんばります (akan berusaha keras) cocok untuk tujuan meraih nilai bagus.',
  },
  {
    title: 'Memilih Pulpen Baru di Koperasi Kampus',
    level: 'medium',
    lines: [
      {
        speaker: 'A',
        jp: 'この みせには いろいろな ___1___ が ありますね。',
        id: 'Di toko ini ada bermacam-macam pulpen ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、どれを かうか まよいますね。',
        id: 'Ya, jadi bingung mau beli yang mana ya.',
      },
      {
        speaker: 'A',
        jp: 'ちょっと かいて みても いいですか。あ、これ、とても ___2___ です。',
        id: 'Boleh coba tulis sedikit? Oh, yang ini sangat enak dipakai menulis.',
      },
      {
        speaker: 'B',
        jp: 'ほんとうですか。じゃあ、わたしも それに しようかな。',
        id: 'Benarkah? Kalau begitu, mungkin saya juga pilih yang itu.',
      },
      {
        speaker: 'A',
        jp: 'くろと あおと ___3___ のが ありますよ。どれに しますか。',
        id: 'Ada yang hitam, biru, dan merah lho. Mau pilih yang mana?',
      },
      {
        speaker: 'B',
        jp: 'ノートを とるから、くろと あかを いっぽんずつ かいます。',
        id: 'Karena untuk mencatat, saya akan beli hitam dan merah masing-masing satu batang.',
      },
    ],
    answers: ['ボールペン', 'かきやすい', 'あかい'],
    distractors: ['けしゴム', 'よみやすい', 'くろい'],
    exp: '1) ボールペン (pulpen) sesuai dengan konteks mencoba menulis dan memilih warna tinta. 2) かきやすい (enak/mudah dipakai menulis) adalah alasan bagus memilih pulpen. 3) あかい (merah) melengkapi daftar warna hitam dan biru, sekaligus cocok dengan pilihan B yang membeli hitam dan merah.',
  },
  {
    title: 'Pengalaman Pertama Belajar Bahasa Jepang',
    level: 'hard',
    lines: [
      {
        speaker: 'A',
        jp: 'マリアさんは だいがくで ___1___ にほんごを べんきょうしましたか。',
        id: 'Maria-san, apakah kamu pertama kali belajar bahasa Jepang di universitas?',
      },
      {
        speaker: 'B',
        jp: 'はい、いちねんせいの ときに はじめました。',
        id: 'Ya, saya memulainya saat mahasiswa tahun pertama.',
      },
      {
        speaker: 'A',
        jp: 'さいしょは どうでしたか。',
        id: 'Bagaimana rasanya di awal?',
      },
      {
        speaker: 'B',
        jp: 'ひらがなと カタカナを おぼえるのが とても ___2___。',
        id: 'Menghafal hiragana dan katakana sangat berat.',
      },
      {
        speaker: 'A',
        jp: 'いまは どうですか。もう なれましたか。',
        id: 'Kalau sekarang bagaimana? Apakah sudah terbiasa?',
      },
      {
        speaker: 'B',
        jp: 'はい、すこしずつ はなせるように なって、___3___。',
        id: 'Ya, karena sedikit demi sedikit bisa berbicara, jadi menyenangkan.',
      },
    ],
    answers: ['はじめて', 'たいへんでした', 'たのしくなりました'],
    distractors: ['いつも', 'ひまでした', 'むずかしくなりました'],
    exp: '1) はじめて (untuk pertama kalinya) cocok dengan jawaban mulai di tahun pertama. 2) たいへんでした (sangat berat/susah) menggambarkan pengalaman lampau saat awal belajar huruf Jepang. 3) たのしくなりました (menjadi menyenangkan) menunjukkan perubahan perasaan setelah mulai bisa berbicara.',
  },
  {
    title: 'Perubahan Ruang Kelas Hari Ini',
    level: 'hard',
    lines: [
      {
        speaker: 'A',
        jp: 'あれ、きょうの にほんごの じゅぎょう、だれも いませんね。',
        id: 'Lho, di kelas bahasa Jepang hari ini tidak ada siapa-siapa ya.',
      },
      {
        speaker: 'B',
        jp: 'ほんとうですね。まだ はじまる まで ごふん ありますが、おかしいですね。',
        id: 'Benar juga ya. Masih ada lima menit sebelum mulai, tapi aneh ya.',
      },
      {
        speaker: 'A',
        jp: 'あ、ドアに かみが はって ありますよ。きょうは ___1___ が ちがうそうです。',
        id: 'Oh, ada kertas ditempel di pintu lho. Katanya hari ini ruang kelasnya berbeda.',
      },
      {
        speaker: 'B',
        jp: 'えっ、どこに ___2___ か。',
        id: 'Hah, pindah ke mana?',
      },
      {
        speaker: 'A',
        jp: 'さんがいの さんまるにばん だそうです。',
        id: 'Katanya ke ruang 302 di lantai tiga.',
      },
      {
        speaker: 'B',
        jp: 'もう じかんが ありませんね。すぐ ___3___！',
        id: 'Waktunya sudah hampir habis ya. Ayo segera bergegas!',
      },
    ],
    answers: ['きょうしつ', 'かわりました', 'いそぎましょう'],
    distractors: ['としょしつ', 'おわりました', 'まちましょう'],
    exp: '1) きょうしつ (ruang kelas) sesuai dengan pengumuman pindah ke ruang 302 lantai 3. 2) かわりました (berubah/berpindah) menanyakan perubahan ruang kelas. 3) いそぎましょう (mari bergegas) tepat karena waktu tinggal 5 menit lagi.',
  },
  {
    title: 'Membandingkan Bahasa Jepang dan Bahasa Inggris',
    level: 'hard',
    lines: [
      {
        speaker: 'A',
        jp: 'サントスさんは えいごと にほんごと、どちらが むずかしいと おもいますか。',
        id: 'Santos-san, menurutmu antara bahasa Inggris dan bahasa Jepang, mana yang lebih sulit?',
      },
      {
        speaker: 'B',
        jp: 'うーん、わたしは えいご ___1___ にほんごの ほうが むずかしいと おもいます。',
        id: 'Hmm, menurut saya bahasa Jepang lebih sulit daripada bahasa Inggris.',
      },
      {
        speaker: 'A',
        jp: 'どうして ですか。',
        id: 'Kenapa begitu?',
      },
      {
        speaker: 'B',
        jp: 'にほんごは ___2___ は やさしいですが、かんじが たくさん ありますから。',
        id: 'Pelafalan bahasa Jepang sih mudah, tapi kanjinya ada banyak sekali.',
      },
      {
        speaker: 'A',
        jp: 'たしかに、よみかたが いくつか ある かんじも ありますね。',
        id: 'Memang benar, ada juga kanji yang punya beberapa cara baca ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、でも ひとつずつ ___3___ のは おもしろいですよ。',
        id: 'Ya, tapi menghafalnya satu per satu itu menarik lho.',
      },
    ],
    answers: ['より', 'はつおん', 'おぼえる'],
    distractors: ['から', 'ぶんぽう', 'わすれる'],
    exp: '1) より (daripada) adalah partikel pembanding dalam pola A より B のほうが. 2) はつおん (pelafalan) dikontraskan dengan kesulitan banyaknya kanji. 3) おぼえる (menghafal) cocok dengan konteks mempelajari kanji satu per satu.',
  },
  {
    title: 'Aturan di Ruang Baca Perpustakaan',
    level: 'hard',
    lines: [
      {
        speaker: 'A',
        jp: 'としょかんの なかは すずしくて いいですね。',
        id: 'Di dalam perpustakaan sejuk dan nyaman ya.',
      },
      {
        speaker: 'B',
        jp: 'しーっ！ここでは ___1___ はなしては だめですよ。',
        id: 'Ssst! Di sini tidak boleh berbicara dengan suara keras lho.',
      },
      {
        speaker: 'A',
        jp: 'あ、ごめんなさい。それから、ここで コーヒーを のんでも いいですか。',
        id: 'Oh, maaf. Lalu, bolehkah minum kopi di sini?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、たべたり のんだり しては ___2___。',
        id: 'Tidak, tidak boleh makan ataupun minum.',
      },
      {
        speaker: 'A',
        jp: 'わかりました。けいたいでんわも けして おきます。',
        id: 'Mengerti. Ponsel juga akan saya matikan.',
      },
      {
        speaker: 'B',
        jp: 'ええ、みんな べんきょうして いるので、___3___ しましょうね。',
        id: 'Ya, karena semua orang sedang belajar, mari kita tenang ya.',
      },
    ],
    answers: ['おおきなこえで', 'いけません', 'しずかに'],
    distractors: ['ちいさなこえで', 'かまいません', 'にぎやかに'],
    exp: '1) おおきなこえで (dengan suara keras) adalah hal yang dilarang di perpustakaan. 2) ～ては いけません menyatakan larangan (tidak boleh makan atau minum). 3) しずかに (dengan tenang) sesuai dengan situasi orang-orang yang sedang belajar.',
  },
  {
    title: 'Mengerjakan PR Sebelum Pelajaran Dimulai',
    level: 'hard',
    lines: [
      {
        speaker: 'A',
        jp: 'おはようございます。きょうは はやいですね。',
        id: 'Selamat pagi. Hari ini datang lebih awal ya.',
      },
      {
        speaker: 'B',
        jp: 'おはようございます。じゅぎょうが ___1___ しゅくだいを やって います。',
        id: 'Selamat pagi. Saya sedang mengerjakan PR sebelum pelajaran dimulai.',
      },
      {
        speaker: 'A',
        jp: 'きのうの よる、できなかったんですか。',
        id: 'Apakah semalam tidak sempat mengerjakannya?',
      },
      {
        speaker: 'B',
        jp: 'ええ、アルバイトが おそくまで あって。もう ほとんど ___2___。',
        id: 'Ya, kerja paruh waktuku sampai larut. Sekarang hampir selesai.',
      },
      {
        speaker: 'A',
        jp: 'よかったですね。こたえを いっしょに かくにんしましょうか。',
        id: 'Syukurlah. Mau kita periksa jawabannya bersama-sama?',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます！ちょっと ノートを ___3___ ください。',
        id: 'Terima kasih! Tolong perlihatkan buku catatanmu sebentar.',
      },
    ],
    answers: ['はじまるまえに', 'おわりました', 'みせて'],
    distractors: ['おわったあとで', 'はじまりました', 'かいて'],
    exp: '1) はじまるまえに (sebelum dimulai) menjelaskan waktu mengerjakan PR karena datang lebih awal. 2) おわりました (sudah selesai) cocok dengan ほとんど (hampir). 3) みせて (perlihatkan) tepat saat ingin mencocokkan jawaban dari buku catatan teman.',
  },
  {
    title: 'Menanyakan Arti Kata Baru kepada Guru',
    level: 'hard',
    lines: [
      {
        speaker: 'A',
        jp: 'せんせい、きょうかしょに 「べつべつ」と いう ことばが ありました。',
        id: 'Guru, di buku pelajaran ada kata "betsubetsu".',
      },
      {
        speaker: 'B',
        jp: 'はい、いい しつもんですね。',
        id: 'Ya, pertanyaan yang bagus ya.',
      },
      {
        speaker: 'A',
        jp: 'それは どんな ___1___ ですか。',
        id: 'Apa artinya kata itu?',
      },
      {
        speaker: 'B',
        jp: '「いっしょ」では なく、それぞれ わける と いう ことです。',
        id: 'Artinya bukan "bersama-sama", melainkan dipisah masing-masing.',
      },
      {
        speaker: 'A',
        jp: 'どんな ときに ___2___ か。',
        id: 'Kapan kata itu digunakan?',
      },
      {
        speaker: 'B',
        jp: '___3___、レストランで おかねを はらう とき、「べつべつに おねがいします」と いいますよ。',
        id: 'Misalnya, saat membayar di restoran, kita berkata "tolong dipisah masing-masing" lho.',
      },
    ],
    answers: ['いみ', 'つかいます', 'たとえば'],
    distractors: ['よみかた', 'かきます', 'それから'],
    exp: '1) いみ (arti) sesuai dengan penjelasan definisi kata dari guru. 2) つかいます (menggunakan) menanyakan situasi pemakaian kosakata tersebut. 3) たとえば (misalnya) digunakan untuk memperkenalkan contoh kalimat nyata.',
  },
  {
    title: 'Tenggat Pengembalian Buku Perpustakaan',
    level: 'hard',
    lines: [
      {
        speaker: 'A',
        jp: 'その ほん、としょかんで かりたんですか。',
        id: 'Apakah buku itu kamu pinjam di perpustakaan?',
      },
      {
        speaker: 'B',
        jp: 'はい。___1___ に かえす やくそくです。',
        id: 'Ya. Janjinya harus dikembalikan paling lambat besok.',
      },
      {
        speaker: 'A',
        jp: 'もう ぜんぶ よみましたか。',
        id: 'Apakah sudah dibaca semuanya?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、あと すこしです。きょうの よる よんで、あした ___2___ なりません。',
        id: 'Belum, tinggal sedikit lagi. Malam ini saya baca, dan besok harus saya kembalikan.',
      },
      {
        speaker: 'A',
        jp: 'あしたの あさ、としょかんは なんじから ですか。',
        id: 'Besok pagi perpustakaan buka dari jam berapa?',
      },
      {
        speaker: 'B',
        jp: 'くじからです。わすれないように、きょう かばんに ___3___。',
        id: 'Dari jam sembilan. Supaya tidak lupa, hari ini akan saya masukkan dulu ke tas.',
      },
    ],
    answers: ['あしたまで', 'かえさなければ', 'いれておきます'],
    distractors: ['きのうまで', 'かりなければ', 'だしておきます'],
    exp: '1) あしたまで (sampai besok) menunjukkan tenggat waktu pengembalian. 2) かえさなければ (harus mengembalikan) berpasangan dengan なりません untuk menyatakan keharusan. 3) いれておきます (memasukkan terlebih dahulu sebagai persiapan) cocok dengan tujuan agar tidak lupa.',
  },
  {
    title: 'Meminjam Catatan Teman Setelah Absen',
    level: 'hard',
    lines: [
      {
        speaker: 'A',
        jp: 'きのう、がっこうに きませんでしたね。だいじょうぶですか。',
        id: 'Kemarin kamu tidak masuk sekolah ya. Apakah kamu baik-baik saja?',
      },
      {
        speaker: 'B',
        jp: 'ええ、かぜを ひいて ___1___。もう げんきです。',
        id: 'Ya, saya masuk angin jadi absen. Sekarang sudah sehat.',
      },
      {
        speaker: 'A',
        jp: 'それは よかったです。きのうは あたらしい ぶんぽうを ならいましたよ。',
        id: 'Syukurlah. Kemarin kami belajar tata bahasa baru lho.',
      },
      {
        speaker: 'B',
        jp: 'そうですか。すみませんが、きのうの ノートを ___2___ いいですか。',
        id: 'Oh ya? Maaf, bolehkah saya meminjam buku catatan kemarin?',
      },
      {
        speaker: 'A',
        jp: 'もちろんです。はい、どうぞ。',
        id: 'Tentu saja. Ini, silakan.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。すぐ ___3___ かえしますね。',
        id: 'Terima kasih. Akan segera saya fotokopi lalu saya kembalikan ya.',
      },
    ],
    answers: ['やすみました', 'かしてもらっても', 'コピーして'],
    distractors: ['おくれました', 'かりてあげても', 'メモして'],
    exp: '1) やすみました (absen/libur) menjelaskan alasan tidak datang ke sekolah karena masuk angin. 2) かしてもらっても (bolehkah saya dipinjami) adalah cara sopan meminta pinjaman. 3) コピーして (memfotokopi) masuk akal untuk segera mengembalikan catatan teman.',
  },
  {
    title: 'Belajar Bahasa Jepang di Tengah Jadwal Padat',
    level: 'hard',
    lines: [
      {
        speaker: 'A',
        jp: 'キムさんは だいがくの じゅぎょうが おおくて たいへんですね。',
        id: 'Kim-san, kelas kuliahmu banyak sekali, pasti berat ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、でも ___1___、まいにち すこしずつ にほんごを べんきょうしています。',
        id: 'Ya, tapi walaupun sibuk, setiap hari saya belajar bahasa Jepang sedikit demi sedikit.',
      },
      {
        speaker: 'A',
        jp: 'すごいですね！いつ べんきょうする じかんが あるんですか。',
        id: 'Hebat ya! Kapan kamu punya waktu untuk belajar?',
      },
      {
        speaker: 'B',
        jp: 'あさ、だいがくへ いく ___2___ たんごを おぼえています。',
        id: 'Pagi hari, di dalam kereta menuju universitas saya menghafal kosakata.',
      },
      {
        speaker: 'A',
        jp: 'いい アイデアですね。わたしも まねして みたいです。',
        id: 'Ide yang bagus ya. Saya juga ingin mencobanya.',
      },
      {
        speaker: 'B',
        jp: 'みじかい じかんでも、まいにち つづけるのが ___3___ ですよ。',
        id: 'Walaupun waktunya singkat, melakukannya terus setiap hari itu penting lho.',
      },
    ],
    answers: ['いそがしくても', 'でんしゃのなかで', 'たいせつ'],
    distractors: ['いそがしいから', 'きょうしつのそとで', 'たいへん'],
    exp: '1) いそがしくても (walaupun sibuk) menunjukkan kontras dengan tetap belajar setiap hari. 2) でんしゃのなかで (di dalam kereta) cocok dengan frasa だいがくへ いく (pergi ke universitas). 3) たいせつ (penting) menegaskan manfaat belajar rutin setiap hari.',
  },
  {
    title: 'Latihan Mendengarkan Percakapan Bahasa Jepang',
    level: 'hard',
    lines: [
      {
        speaker: 'A',
        jp: 'きょうの きく れんしゅうは どうでしたか。',
        id: 'Bagaimana latihan mendengarkan hari ini?',
      },
      {
        speaker: 'B',
        jp: 'にほんじんの はなしが とても ___1___、むずかしかったです。',
        id: 'Cara bicara orang Jepangnya sangat cepat, jadi sulit.',
      },
      {
        speaker: 'A',
        jp: 'わたしも にばんの もんだいが よく ___2___。',
        id: 'Saya juga kurang mengerti soal nomor dua.',
      },
      {
        speaker: 'B',
        jp: 'どうしたら ききやすく なりますか。',
        id: 'Bagaimana caranya supaya jadi lebih mudah didengar?',
      },
      {
        speaker: 'A',
        jp: 'せんせいが、おなじ かいわを ___3___ きくと いいと いっていましたよ。',
        id: 'Guru bilang bagus kalau mendengarkan percakapan yang sama berkali-kali lho.',
      },
      {
        speaker: 'B',
        jp: 'なるほど。うちへ かえったら、もう いちど きいて みます。',
        id: 'Begitu ya. Kalau sudah pulang ke rumah, akan saya coba dengarkan sekali lagi.',
      },
    ],
    answers: ['はやくて', 'わかりませんでした', 'なんども'],
    distractors: ['おそくて', 'しりませんでした', 'いちども'],
    exp: '1) はやくて (cepat dan...) adalah alasan umum latihan mendengarkan terasa sulit. 2) わかりませんでした (tidak mengerti) bentuk lampau sesuai pengalaman kelas hari ini. 3) なんども (berkali-kali) merupakan saran yang tepat untuk membiasakan telinga.',
  },
  {
    title: 'Jam Buka Perpustakaan di Hari Sabtu',
    level: 'hard',
    lines: [
      {
        speaker: 'A',
        jp: 'こんしゅうの どようび、だいがくの としょかんは ___1___ か。',
        id: 'Hari Sabtu minggu ini, apakah perpustakaan universitas buka?',
      },
      {
        speaker: 'B',
        jp: 'はい、あいていますよ。でも、へいじつより はやく しまります。',
        id: 'Ya, buka kok. Tapi tutupnya lebih cepat daripada hari biasa.',
      },
      {
        speaker: 'A',
        jp: 'なんじから なんじまで ですか。',
        id: 'Dari jam berapa sampai jam berapa?',
      },
      {
        speaker: 'B',
        jp: 'あさ くじから ___2___ です。',
        id: 'Dari jam sembilan pagi sampai jam lima sore.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。レポートを かきたいので、ごぜんちゅうから いきたいです。',
        id: 'Begitu ya. Karena ingin menulis laporan, saya mau pergi sejak pagi.',
      },
      {
        speaker: 'B',
        jp: 'どようびは せきが すぐ いっぱいに なるから、___3___ いった ほうが いいですよ。',
        id: 'Hari Sabtu tempat duduknya cepat penuh, jadi sebaiknya pergi lebih awal ya.',
      },
    ],
    answers: ['あいています', 'ごごごじまで', 'はやめに'],
    distractors: ['しまっています', 'ごぜんごじまで', 'おそめに'],
    exp: '1) あいています (sedang buka) sesuai dengan jawaban はい、あいていますよ. 2) ごごごじまで (sampai jam 5 sore) adalah jam tutup yang logis untuk perpustakaan. 3) はやめに (lebih awal) adalah saran tepat agar kebagian tempat duduk.',
  },
  {
    title: 'Pengalaman Ujian Lisan Bahasa Jepang',
    level: 'hard',
    lines: [
      {
        speaker: 'A',
        jp: 'きのうの にほんごの テストは どうでしたか。',
        id: 'Bagaimana ujian bahasa Jepang kemarin?',
      },
      {
        speaker: 'B',
        jp: 'はなす テストだったので、とても ___1___ が、せんせいが やさしかったです。',
        id: 'Karena ujian berbicara, saya sangat khawatir, tapi gurunya baik sekali.',
      },
      {
        speaker: 'A',
        jp: 'どんな しつもんが ありましたか。',
        id: 'Pertanyaan seperti apa yang muncul?',
      },
      {
        speaker: 'B',
        jp: 'しゅみや かぞくの ことでした。せんせいが ___2___ はなして くれました。',
        id: 'Tentang hobi dan keluarga. Guru berbicara pelan-pelan untuk saya.',
      },
      {
        speaker: 'A',
        jp: 'それは よかったですね。よく できましたか。',
        id: 'Syukurlah kalau begitu. Apakah kamu bisa mengerjakannya dengan baik?',
      },
      {
        speaker: 'B',
        jp: 'はい、___3___ こたえる ことが できました。',
        id: 'Ya, saya bisa menjawab semuanya.',
      },
    ],
    answers: ['しんぱいでした', 'ゆっくり', 'ぜんぶ'],
    distractors: ['ひまでした', 'はやく', 'すこし'],
    exp: '1) しんぱいでした (khawatir) wajar dirasakan sebelum ujian lisan, lalu dikontraskan dengan gurunya yang ramah. 2) ゆっくり (pelan-pelan) menjelaskan cara bicara guru yang membantu siswa. 3) ぜんぶ (semuanya) sesuai dengan jawaban はい bahwa ujiannya berjalan baik.',
  },
  {
    title: 'Memilih Tempat Duduk Nyaman di Ruang Kelas',
    level: 'hard',
    lines: [
      {
        speaker: 'A',
        jp: 'きょうは どの へんに すわりましょうか。',
        id: 'Hari ini kita duduk di sekitar mana ya?',
      },
      {
        speaker: 'B',
        jp: '___1___ からだと、こくばんの じが ちいさいですね。',
        id: 'Kalau dari belakang, huruf di papan tulis terlihat kecil ya.',
      },
      {
        speaker: 'A',
        jp: 'ええ、せんしゅうの じゅぎょうの とき、よく ___2___。',
        id: 'Ya, waktu pelajaran minggu lalu, tidak kelihatan dengan jelas.',
      },
      {
        speaker: 'B',
        jp: 'めがねを わすれた ときも こまりますよね。',
        id: 'Waktu lupa membawa kacamata juga repot ya.',
      },
      {
        speaker: 'A',
        jp: 'あ、___3___ が ふたつ あいて いますよ。',
        id: 'Oh, ada dua kursi depan yang kosong lho.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、そこに すわりましょう。せんせいの こえも よく きこえますね。',
        id: 'Kalau begitu, ayo duduk di sana. Suara guru juga terdengar jelas ya.',
      },
    ],
    answers: ['うしろ', 'みえませんでした', 'まえのせき'],
    distractors: ['となり', 'きこえませんでした', 'まどのせき'],
    exp: '1) うしろ (belakang) membuat tulisan di papan tulis tampak kecil. 2) みえませんでした (tidak terlihat) cocok dengan konteks tulisan kecil dan lupa kacamata. 3) まえのせき (kursi depan) adalah solusi agar papan tulis terlihat dan suara guru terdengar jelas.',
  },
  {
    title: 'Rencana Masuk Kelas Percakapan Bahasa Inggris',
    level: 'hard',
    lines: [
      {
        speaker: 'A',
        jp: 'らいげつから えいごの かいわの クラスに はいります。',
        id: 'Mulai bulan depan saya akan masuk kelas percakapan bahasa Inggris.',
      },
      {
        speaker: 'B',
        jp: 'すごいですね。どうして はいりたいと おもいましたか。',
        id: 'Hebat ya. Kenapa kamu ingin masuk kelas itu?',
      },
      {
        speaker: 'A',
        jp: 'もっと ___1___ えいごを はなしたいからです。',
        id: 'Karena saya ingin bisa berbicara bahasa Inggris dengan lebih mahir.',
      },
      {
        speaker: 'B',
        jp: 'どんな ___2___ を するんですか。',
        id: 'Latihan seperti apa yang dilakukan?',
      },
      {
        speaker: 'A',
        jp: 'がいこくじんの せんせいと まいしゅう はなします。',
        id: 'Setiap minggu berbicara dengan guru orang asing.',
      },
      {
        speaker: 'B',
        jp: 'たのしそうですね。わたしも いちど ___3___ みたいです。',
        id: 'Kedengarannya menyenangkan ya. Saya juga ingin coba pergi sekali.',
      },
    ],
    answers: ['じょうずに', 'れんしゅう', 'いって'],
    distractors: ['しずかに', 'しゅくだい', 'かえって'],
    exp: '1) じょうずに (dengan mahir/pandai) adalah tujuan umum mengikuti kelas percakapan. 2) れんしゅう (latihan) sesuai dengan jawaban berbicara dengan guru asing setiap minggu. 3) いって (pergi) dalam pola ～て みたいです menyatakan keinginan mencoba datang ke kelas tersebut.',
  },
];
