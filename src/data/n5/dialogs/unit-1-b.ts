import type { QuizDialogRaw } from '@/data/dialogs/types';

export const N5_DIALOGS_UNIT_1_B: QuizDialogRaw[] = [
  // =========================================================================
  // MEDIUM (8 dialogs)
  // =========================================================================
  {
    title: 'Mengundang Rekan Kerja Makan Malam Bersama',
    lines: [
      {
        speaker: 'A',
        jp: '田中さん、今週の土曜日にわたしのうちへ晩ごはんを食べに___1___。',
        id: 'Tanaka-san, apakah kamu mau datang makan malam ke rumah saya hari Sabtu minggu ini?',
      },
      {
        speaker: 'B',
        jp: 'わあ、いいですね。ぜひ行きたいです。何時___2___行けばいいですか。',
        id: 'Wah, boleh juga. Saya pasti mau pergi. Sekitar jam berapa sebaiknya saya datang?',
      },
      {
        speaker: 'A',
        jp: '六時ごろに来てください。あ、わたしのうちの住所を知っていますか。',
        id: 'Datanglah sekitar jam enam. Oh, apakah kamu tahu alamat rumah saya?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、まだ知りません。駅___3___遠いですか。',
        id: 'Belum, saya belum tahu. Apakah jauh dari stasiun?',
      },
      {
        speaker: 'A',
        jp: 'いいえ、歩いて十分ぐらいです。あとで地図と住所を送りますね。',
        id: 'Tidak, sekitar sepuluh menit jalan kaki. Nanti saya kirimkan peta dan alamatnya ya.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。土曜日に会うのを楽しみにしています。',
        id: 'Terima kasih banyak. Saya menantikan pertemuan kita hari Sabtu.',
      },
    ],
    answers: ['来ませんか', 'ごろ', 'から'],
    distractors: ['来ません', 'まで', 'に'],
    exp: '1) 「来ませんか」 dipakai untuk mengajak orang lain dengan sopan ("maukah datang?"). 2) 「ごろ」 berarti "sekitar" untuk menyatakan perkiraan waktu. 3) 「から」 menyatakan titik asal jarak ("dari stasiun").',
    level: 'medium',
  },
  {
    title: 'Membandingkan Sifat Kakak dan Adik',
    lines: [
      {
        speaker: 'A',
        jp: 'リナさん、ご兄弟は何人___1___。',
        id: 'Rina-san, kamu punya berapa saudara kandung?',
      },
      {
        speaker: 'B',
        jp: '兄が一人と弟が一人います。わたしは真ん中です。',
        id: 'Ada satu kakak laki-laki dan satu adik laki-laki. Saya anak tengah.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。お兄さんと弟さんは性格が似ていますか。',
        id: 'Begitu ya. Apakah sifat kakak dan adikmu mirip?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、ぜんぜん違います。兄は静かですが、弟は兄___2___ずっとにぎやかです。',
        id: 'Tidak, sama sekali berbeda. Kakak saya pendiam, sedangkan adik saya jauh lebih ramai daripada kakak.',
      },
      {
        speaker: 'A',
        jp: 'おもしろいですね。二人ともスポーツが好きですか。',
        id: 'Menarik sekali ya. Apakah keduanya suka olahraga?',
      },
      {
        speaker: 'B',
        jp: 'ええ、でもサッカーは兄の___3___上手です。',
        id: 'Ya, tetapi untuk sepak bola kakak saya lebih jago.',
      },
    ],
    answers: ['いますか', 'より', 'ほうが'],
    distractors: ['ありますか', 'ほど', 'いちばん'],
    exp: '1) Untuk menanyakan keberadaan orang/saudara digunakan 「いますか」, bukan 「ありますか」. 2) 「AはBより〜」 dipakai untuk membandingkan ("A lebih ... daripada B"). 3) 「Aのほうが〜」 menegaskan pihak yang lebih unggul dalam perbandingan dua hal.',
    level: 'medium',
  },
  {
    title: 'Hadiah Ulang Tahun untuk Ibu',
    lines: [
      {
        speaker: 'A',
        jp: '来週の日曜日は母の誕生日なんです。何を___1___いいか迷っています。',
        id: 'Hari Minggu depan ulang tahun ibu saya. Saya bingung sebaiknya memberi apa.',
      },
      {
        speaker: 'B',
        jp: 'お母さんはどんなものが好きですか。',
        id: 'Ibumu suka barang seperti apa?',
      },
      {
        speaker: 'A',
        jp: '花が好きなので、きれいな花束を___2___と思います。',
        id: 'Karena ibu suka bunga, saya rasa saya akan memberinya buket bunga yang cantik.',
      },
      {
        speaker: 'B',
        jp: 'すてきですね。去年はお母さんに何を買いましたか。',
        id: 'Bagus sekali ya. Tahun lalu kamu membelikan apa untuk ibumu?',
      },
      {
        speaker: 'A',
        jp: '去年は姉といっしょに赤いスカーフを買いました。母はとても喜んで___3___。',
        id: 'Tahun lalu saya bersama kakak perempuan membeli syal merah. Ibu sangat senang.',
      },
      {
        speaker: 'B',
        jp: '今年もきっと喜んでくれますよ。',
        id: 'Tahun ini juga pasti beliau akan senang.',
      },
    ],
    answers: ['あげたら', 'あげよう', 'くれました'],
    distractors: ['もらったら', 'あげます', 'もらいました'],
    exp: '1) 「あげたらいいか」 menanyakan saran tentang apa yang sebaiknya diberikan. 2) 「あげようと思います」 menyatakan niat/rencana memberi ("berniat memberi"). 3) 「喜んでくれました」 dipakai karena ibu merasa senang untuk/atas pemberian pembicara.',
    level: 'medium',
  },
  {
    title: 'Bertukar Nomor Telepon dengan Teman Kuliah',
    lines: [
      {
        speaker: 'A',
        jp: '山田さん、あしたの大学の発表のことで、あとで連絡___1___。',
        id: 'Yamada-san, bolehkah saya menghubungimu nanti soal presentasi kuliah besok?',
      },
      {
        speaker: 'B',
        jp: 'ええ、いいですよ。わたしの電話番号を___2___か。',
        id: 'Ya, tentu saja boleh. Apakah kamu sudah tahu nomor telepon saya?',
      },
      {
        speaker: 'A',
        jp: 'すみません、まだ聞いていません。教えていただけますか。',
        id: 'Maaf, saya belum pernah menanyakannya. Bisakah kamu memberitahukannya?',
      },
      {
        speaker: 'B',
        jp: 'はい、090-1234-5678です。この紙に書いて___3___ね。',
        id: 'Ya, 090-1234-5678. Saya tuliskan di kertas ini ya.',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。わたしの番号も書いておきます。',
        id: 'Terima kasih banyak. Saya juga akan menuliskan nomor saya.',
      },
      {
        speaker: 'B',
        jp: '助かります。では、今晩七時ごろに電話してください。',
        id: 'Sangat membantu. Kalau begitu, silakan telepon sekitar jam tujuh malam ini.',
      },
    ],
    answers: ['してもいいですか', '知っています', 'あげます'],
    distractors: ['してはいけません', '知ります', 'もらいます'],
    exp: '1) 「してもいいですか」 adalah pola sopan untuk meminta izin ("bolehkah ...?"). 2) 「知っています」 menyatakan keadaan "sudah tahu" (bukan 「知ります」). 3) 「書いてあげます」 berarti "saya tuliskan untukmu".',
    level: 'medium',
  },
  {
    title: 'Rencana Berkunjung ke Rumah Guru',
    lines: [
      {
        speaker: 'A',
        jp: '今度の休みに、みんな___1___佐藤先生の家へ遊びに行きませんか。',
        id: 'Di hari libur nanti, maukah kita pergi berkunjung ke rumah Sato-sensei bersama semuanya?',
      },
      {
        speaker: 'B',
        jp: 'いいですね！先生にはもう電話で___2___か。',
        id: 'Ide bagus! Apakah kamu sudah berbicara dengan beliau lewat telepon?',
      },
      {
        speaker: 'A',
        jp: 'はい、きのう話しました。先生は「ぜひ来てください」と言っていました。',
        id: 'Ya, kemarin saya sudah bicara. Beliau bilang, "Silakan datang."',
      },
      {
        speaker: 'B',
        jp: '先生におみやげを持って行った___3___いいですね。',
        id: 'Sebaiknya kita membawa oleh-oleh untuk guru, ya.',
      },
      {
        speaker: 'A',
        jp: 'ええ、先生は甘いものが好きだから、駅前の店でケーキを買いましょう。',
        id: 'Ya, karena guru suka makanan manis, mari kita beli kue di toko depan stasiun.',
      },
      {
        speaker: 'B',
        jp: '賛成です。当日は九時に駅の前で会いましょう。',
        id: 'Setuju. Di hari-H mari kita bertemu di depan stasiun jam sembilan.',
      },
    ],
    answers: ['で', '話しました', 'ほうが'],
    distractors: ['に', '聞きました', 'より'],
    exp: '1) Partikel 「で」 pada 「みんなで」 menunjukkan jumlah/pelaku bersama ("bersama semuanya"). 2) 「電話で話しました」 berarti "sudah berbicara lewat telepon". 3) Pola 「たほうがいい」 dipakai untuk memberi saran ("sebaiknya ...").',
    level: 'medium',
  },
  {
    title: 'Pekerjaan Baru Kakak Laki-laki',
    lines: [
      {
        speaker: 'A',
        jp: 'ケンさんのお兄さんは、今どんな仕事を___1___か。',
        id: 'Kakak laki-lakimu sekarang bekerja sebagai apa, Ken-san?',
      },
      {
        speaker: 'B',
        jp: '先月から大きい病院で医者として働いています。',
        id: 'Sejak bulan lalu dia bekerja sebagai dokter di rumah sakit besar.',
      },
      {
        speaker: 'A',
        jp: 'すごいですね！毎日とても___2___でしょう。',
        id: 'Hebat sekali! Pasti setiap hari sangat sibuk, ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、前の仕事___3___ずっと忙しいと言っていました。',
        id: 'Ya, dia bilang jauh lebih sibuk daripada pekerjaannya yang dulu.',
      },
      {
        speaker: 'A',
        jp: 'それでも、人の役に立つすばらしい仕事ですね。',
        id: 'Meski begitu, itu pekerjaan luar biasa yang berguna bagi orang lain ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、兄も毎日楽しいと言っています。',
        id: 'Ya, kakak saya juga bilang setiap hari menyenangkan.',
      },
    ],
    answers: ['しています', '忙しい', 'より'],
    distractors: ['します', '忙しくて', 'から'],
    exp: '1) 「仕事をしています」 menyatakan pekerjaan yang sedang dijalani saat ini. 2) Sebelum 「でしょう」, kata sifat-i tetap dalam bentuk dasar 「忙しい」. 3) 「より」 digunakan untuk membandingkan dengan pekerjaan sebelumnya.',
    level: 'medium',
  },
  {
    title: 'Menerima Oleh-oleh dari Tetangga',
    lines: [
      {
        speaker: 'A',
        jp: 'あ、こんにちは。今朝、隣の鈴木さんからおいしいみかんを___1___。',
        id: 'Oh, halo. Tadi pagi saya menerima jeruk yang enak dari Suzuki-san di sebelah.',
      },
      {
        speaker: 'B',
        jp: 'わあ、いいですね。鈴木さんはとても親切な方ですね。',
        id: 'Wah, senangnya. Suzuki-san orang yang sangat ramah ya.',
      },
      {
        speaker: 'A',
        jp: 'ええ、田舎のご両親___2___たくさん届いたそうです。',
        id: 'Ya, katanya banyak kiriman dari orang tuanya di kampung halaman.',
      },
      {
        speaker: 'B',
        jp: 'わたしも引っ越したばかりのとき、鈴木さんが近くの店を教えて___3___。',
        id: 'Waktu saya baru pindah dulu juga, Suzuki-san memberi tahu saya toko-toko di dekat sini.',
      },
      {
        speaker: 'A',
        jp: '本当にいいご近所さんに恵まれましたね。今度何かお返しをしましょうか。',
        id: 'Benar-benar beruntung punya tetangga yang baik ya. Lain kali bagaimana kalau kita beri balasan sesuatu?',
      },
      {
        speaker: 'B',
        jp: 'ええ、それがいいですね。今度お菓子を作って持って行きましょう。',
        id: 'Ya, ide yang bagus. Lain kali mari kita buat camilan dan membawanya ke sana.',
      },
    ],
    answers: ['もらいました', 'から', 'くれました'],
    distractors: ['あげました', 'まで', 'おきました'],
    exp: '1) 「もらいました」 dipakai saat menerima sesuatu dari orang lain (Suzuki-san). 2) 「ご両親から」 menyatakan asal kiriman ("dari orang tua"). 3) 「教えてくれました」 dipakai saat orang lain (sebagai subjek 「が」) melakukan kebaikan untuk pembicara.',
    level: 'medium',
  },
  {
    title: 'Memperkenalkan Teman Lama kepada Rekan Kerja',
    lines: [
      {
        speaker: 'A',
        jp: '森さん、こちらが高校のときの友達のサリさんです。',
        id: 'Mori-san, ini Sari-san, teman saya waktu SMA.',
      },
      {
        speaker: 'B',
        jp: 'はじめまして、森です。いつも高橋さん___1___お世話になっています。',
        id: 'Perkenalkan, saya Mori. Selama ini saya banyak dibantu oleh Takahashi-san.',
      },
      {
        speaker: 'A',
        jp: 'サリさんは今、日本の会社でエンジニアとして___2___。',
        id: 'Sari-san sekarang bekerja sebagai insinyur di perusahaan Jepang.',
      },
      {
        speaker: 'B',
        jp: 'そうなんですか。わたしたちの会社と近いところにありますか。',
        id: 'Begitu ya. Apakah letaknya dekat dengan perusahaan kita?',
      },
      {
        speaker: 'A',
        jp: 'ええ、同じ駅___3___五分ぐらいのところですよ。今度三人で昼ごはんを食べましょう。',
        id: 'Ya, sekitar lima menit dari stasiun yang sama. Lain kali mari kita makan siang bertiga.',
      },
      {
        speaker: 'B',
        jp: 'ぜひ行きましょう。これからもよろしくお願いします。',
        id: 'Ayo pasti pergi. Mohon kerja samanya untuk ke depannya.',
      },
    ],
    answers: ['に', '働いています', 'から'],
    distractors: ['を', '働きます', 'まで'],
    exp: '1) Ungkapan tetap 「〜にお世話になっています」 selalu memakai partikel 「に」. 2) 「働いています」 menyatakan status pekerjaan yang sedang berlangsung. 3) 「駅から五分」 memakai 「から」 untuk titik awal jarak.',
    level: 'medium',
  },

  // =========================================================================
  // HARD (14 dialogs)
  // =========================================================================
  {
    title: 'Mengatur Acara Pesta Penyambutan Karyawan Baru',
    lines: [
      {
        speaker: 'A',
        jp: '来週、新しい社員の歓迎会を開くこと___1___ました。',
        id: 'Minggu depan sudah diputuskan bahwa kita akan mengadakan pesta penyambutan karyawan baru.',
      },
      {
        speaker: 'B',
        jp: 'そうですか。新入社員は何人ぐらい参加する予定ですか。',
        id: 'Begitu ya. Kira-kira berapa orang karyawan baru yang dijadwalkan ikut?',
      },
      {
        speaker: 'A',
        jp: '五人全員が来ます。だから、会社の近くの大きい店を予約___2___と思います。',
        id: 'Kelimanya semua datang. Karena itu, saya berencana memesan tempat di restoran besar dekat kantor.',
      },
      {
        speaker: 'B',
        jp: 'いいですね。でも、和食と洋食と、どちらの___3___いいでしょうか。',
        id: 'Bagus juga. Tapi, antara makanan Jepang dan makanan Barat, mana yang lebih baik ya?',
      },
      {
        speaker: 'A',
        jp: '外国から来た人もいるので、いろいろな料理がある店のほうが安心ですね。',
        id: 'Karena ada juga yang datang dari luar negeri, restoran dengan beragam masakan lebih aman ya.',
      },
      {
        speaker: 'B',
        jp: 'わかりました。では、わたしが今日のうちに店へ電話して確認しておきます。',
        id: 'Baiklah. Kalau begitu, saya akan menelepon restoran hari ini untuk memastikan.',
      },
    ],
    answers: ['になり', 'しよう', 'ほうが'],
    distractors: ['にし', 'します', 'より'],
    exp: '1) 「〜ことになりました」 menyatakan keputusan yang telah ditetapkan bersama/secara resmi. 2) 「予約しようと思います」 menyatakan rencana atau niat pembicara. 3) 「どちらのほうが〜」 dipakai untuk membandingkan dua pilihan.',
    level: 'hard',
  },
  {
    title: 'Cerita Orang Tua tentang Profesi Impian',
    lines: [
      {
        speaker: 'A',
        jp: 'アディさんは小さいとき、将来何に___1___か。',
        id: 'Adi-san, waktu kecil dulu kamu ingin jadi apa di masa depan?',
      },
      {
        speaker: 'B',
        jp: '父が警察官だったので、わたしも警察官になりたいと思っていました。',
        id: 'Karena ayah saya polisi, saya juga dulu ingin menjadi polisi.',
      },
      {
        speaker: 'A',
        jp: 'へえ、お父さんの仕事を見ていて、かっこいいと思ったんですね。',
        id: 'Wah, karena melihat pekerjaan ayahmu, kamu berpikir itu keren ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ。でも母は「警察官は危ないから、先生になった___2___いい」と言っていました。',
        id: 'Ya. Tetapi ibu saya bilang, "Karena polisi berbahaya, sebaiknya jadi guru saja."',
      },
      {
        speaker: 'A',
        jp: 'それで、今は学校の先生として働いているんですね。ご両親も喜んでいるでしょう。',
        id: 'Jadi karena itu sekarang kamu bekerja sebagai guru sekolah ya. Orang tuamu pasti juga senang.',
      },
      {
        speaker: 'B',
        jp: 'はい、今では父もわたしの仕事をとても応援して___3___。',
        id: 'Ya, sekarang ayah juga sangat mendukung pekerjaan saya.',
      },
    ],
    answers: ['なりたかったです', 'ほうが', 'くれます'],
    distractors: ['なりました', 'より', 'あげます'],
    exp: '1) 「なりたかったですか」 menanyakan keinginan di masa lampau ("dulu ingin menjadi apa?"). 2) 「〜たほうがいい」 menyatakan saran ("sebaiknya ..."). 3) 「応援してくれます」 menunjukkan dukungan ayah yang diberikan kepada pembicara.',
    level: 'hard',
  },
  {
    title: 'Menitipkan Paket kepada Tetangga Sebelah',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、中村さん。あしたの午後、家に___1___か。',
        id: 'Permisi, Nakamura-san. Apakah besok siang kamu ada di rumah?',
      },
      {
        speaker: 'B',
        jp: 'はい、一日中うちにいる予定ですよ。何かありましたか。',
        id: 'Ya, saya berencana ada di rumah seharian. Ada apa ya?',
      },
      {
        speaker: 'A',
        jp: 'あした大切な荷物が届くのですが、仕事で出かけ___2___んです。',
        id: 'Besok ada paket penting yang akan sampai, tetapi saya harus pergi karena pekerjaan.',
      },
      {
        speaker: 'B',
        jp: 'そうなんですね。よかったら、わたしが代わりに受け取って___3___よ。',
        id: 'Begitu ya. Kalau mau, saya bisa menerimanya sebagai penggantimu.',
      },
      {
        speaker: 'A',
        jp: '本当ですか！とても助かります。夜七時ごろ帰りますので、そのとき取りに伺います。',
        id: 'Benarkah?! Sangat membantu sekali. Saya pulang sekitar jam tujuh malam, jadi nanti saya datang mengambilnya.',
      },
      {
        speaker: 'B',
        jp: 'わかりました。気にしないでくださいね。お気をつけて。',
        id: 'Baiklah. Tidak usah sungkan ya. Hati-hati di jalan.',
      },
    ],
    answers: ['いらっしゃいます', 'なければならない', 'おきます'],
    distractors: ['あります', 'なくてもいい', 'みます'],
    exp: '1) 「いらっしゃいますか」 adalah bentuk hormat untuk 「いますか」 saat bertanya kepada tetangga. 2) 「なければならない」 menyatakan keharusan ("harus pergi"). 3) 「受け取っておきます」 berarti menerima dan menyimpannya terlebih dahulu sebagai persiapan.',
    level: 'hard',
  },
  {
    title: 'Memilih Kado Pernikahan untuk Kakak Perempuan',
    lines: [
      {
        speaker: 'A',
        jp: '姉が来月結婚するので、お祝いのプレゼントを探しているんです。',
        id: 'Kakak perempuan saya akan menikah bulan depan, jadi saya sedang mencari kado ucapan selamat.',
      },
      {
        speaker: 'B',
        jp: 'おめでとうございます！ご結婚のお祝いなら、食器セット___1___どうですか。',
        id: 'Selamat ya! Kalau kado pernikahan, bagaimana dengan satu set peralatan makan?',
      },
      {
        speaker: 'A',
        jp: 'いいですね。でも、姉は料理が好きだから、鍋のほうが___2___かもしれません。',
        id: 'Bagus juga. Tapi karena kakak suka memasak, mungkin panci lebih membuatnya senang.',
      },
      {
        speaker: 'B',
        jp: 'なるほど。予算はどれぐらいを考えていますか。',
        id: 'Oh begitu. Kira-kira berapa anggaran yang kamu pikirkan?',
      },
      {
        speaker: 'A',
        jp: '一万円ぐらいです。弟といっしょに買うつもりなので、ちょっといいものを___3___と思っています。',
        id: 'Sekitar sepuluh ribu yen. Karena saya berencana membeli bersama adik laki-laki, saya ingin memilih yang agak bagus.',
      },
      {
        speaker: 'B',
        jp: 'それなら、デパートの五階にすてきなキッチン用品がたくさんありますよ。',
        id: 'Kalau begitu, di lantai lima department store ada banyak peralatan dapur yang bagus lho.',
      },
    ],
    answers: ['なんか', '喜ぶ', '選ぼう'],
    distractors: ['しか', '喜んで', '選びます'],
    exp: '1) 「〜なんかどうですか」 dipakai untuk mengajukan contoh saran secara alami ("bagaimana kalau semacam ...?"). 2) Sebelum 「かもしれません」, kata kerja menggunakan bentuk biasa 「喜ぶ」. 3) 「選ぼうと思っています」 menyatakan niat/rencana ("berniat memilih").',
    level: 'hard',
  },
  {
    title: 'Reuni Kecil bersama Teman SMA',
    lines: [
      {
        speaker: 'A',
        jp: 'きのう、高校のときの友達と五年___1___会ったんですよ。',
        id: 'Kemarin saya bertemu dengan teman-teman SMA untuk pertama kalinya setelah lima tahun.',
      },
      {
        speaker: 'B',
        jp: 'わあ、懐かしいですね！みんな変わっていましたか。',
        id: 'Wah, pasti bernostalgia sekali ya! Apakah mereka semua berubah?',
      },
      {
        speaker: 'A',
        jp: '仕事や結婚で生活は変わりましたが、話し方は昔___2___同じでした。',
        id: 'Kehidupan mereka berubah karena pekerjaan dan pernikahan, tetapi cara bicaranya sama seperti dulu.',
      },
      {
        speaker: 'B',
        jp: 'いいですね。何時間ぐらい話しましたか。',
        id: 'Senangnya. Kira-kira berapa jam kalian mengobrol?',
      },
      {
        speaker: 'A',
        jp: '気づいたら四時間も話していました。次は夏休みに旅行へ行こうと約束___3___。',
        id: 'Tak terasa kami sudah mengobrol selama empat jam. Kami berjanji lain kali akan pergi berwisata saat libur musim panas.',
      },
      {
        speaker: 'B',
        jp: 'ずっと仲がいい友達がいるのは、本当にすてきなことですね。',
        id: 'Memiliki teman yang terus akrab seperti itu benar-benar hal yang indah ya.',
      },
    ],
    answers: ['ぶりに', 'と', 'しました'],
    distractors: ['まえに', 'より', 'なりました'],
    exp: '1) 「五年ぶりに」 berarti "untuk pertama kalinya setelah 5 tahun". 2) 「昔と同じ」 memakai partikel 「と」 untuk menyatakan "sama dengan ...". 3) 「約束しました」 berarti "berjanji" (kata kerja 「約束する」).',
    level: 'hard',
  },
  {
    title: 'Mencari Rumah Teman yang Baru Pindah',
    lines: [
      {
        speaker: 'A',
        jp: 'もしもし、デウィさん？今、北口を出たところなんだけど、ここからどう行けば___1___？',
        id: 'Halo, Dewi-san? Saya sekarang baru keluar dari pintu utara, dari sini sebaiknya jalan ke mana?',
      },
      {
        speaker: 'B',
        jp: 'あ、もう着いたんですね。北口を出て、まっすぐ五分ぐらい歩いて___2___。',
        id: 'Oh, sudah sampai ya. Keluar dari pintu utara, lalu silakan jalan lurus sekitar lima menit.',
      },
      {
        speaker: 'A',
        jp: 'まっすぐ五分ですね。途中に目印になる建物はありますか。',
        id: 'Lurus lima menit ya. Apakah ada gedung yang bisa jadi patokan di tengah jalan?',
      },
      {
        speaker: 'B',
        jp: '右側に大きい郵便局が見えます。その角を右へ___3___と、白いアパートがありますよ。',
        id: 'Di sebelah kanan akan terlihat kantor pos besar. Kalau belok kanan di sudut itu, ada apartemen putih.',
      },
      {
        speaker: 'A',
        jp: 'わかりました！部屋番号は302号室でしたよね。',
        id: 'Mengerti! Nomor kamarnya 302 kan ya?',
      },
      {
        speaker: 'B',
        jp: 'はい、そうです。着いたらインターホンを押してくださいね。',
        id: 'Ya, betul. Kalau sudah sampai, tekan interkomnya ya.',
      },
    ],
    answers: ['いいですか', 'ください', '曲がる'],
    distractors: ['いきますか', 'います', '曲がって'],
    exp: '1) 「どう行けばいいですか」 adalah cara natural menanyakan arah ("sebaiknya pergi bagaimana?"). 2) 「歩いてください」 memberi instruksi sopan. 3) Sebelum 「と」 (kondisional "kalau ... maka ..."), kata kerja harus dalam bentuk kamus 「曲がる」.',
    level: 'hard',
  },
  {
    title: 'Berdiskusi tentang Pekerjaan Paruh Waktu di Toko',
    lines: [
      {
        speaker: 'A',
        jp: 'ユキさん、駅の近くのパン屋でアルバイトを始めたと___1___が、どうですか。',
        id: 'Yuki-san, saya dengar kamu mulai kerja paruh waktu di toko roti dekat stasiun, bagaimana rasanya?',
      },
      {
        speaker: 'B',
        jp: '朝早いのは少し大変ですが、店長も他の店員さんもみんな優しいです。',
        id: 'Bangun pagi memang agak berat, tapi manajer toko dan pegawai toko lainnya semua ramah.',
      },
      {
        speaker: 'A',
        jp: 'それはよかったですね。前にやっていたレストランの仕事___2___楽ですか。',
        id: 'Syukurlah kalau begitu. Apakah lebih ringan daripada pekerjaan di restoran sebelumnya?',
      },
      {
        speaker: 'B',
        jp: 'そうですね、夜遅くまで働か___3___ので、大学の勉強と両立しやすいです。',
        id: 'Iya sih, karena tidak perlu bekerja sampai larut malam, jadi lebih mudah diseimbangkan dengan kuliah.',
      },
      {
        speaker: 'A',
        jp: 'わたしも今アルバイトを探しているんです。そこ、まだ募集していますか。',
        id: 'Saya juga sedang mencari kerja paruh waktu sekarang. Di sana apakah masih membuka lowongan?',
      },
      {
        speaker: 'B',
        jp: 'ええ、たしか週末に入れる人を探していましたよ。あした店長に聞いてみますね。',
        id: 'Ya, seingat saya sedang mencari orang yang bisa masuk akhir pekan. Besok saya coba tanyakan ke manajer ya.',
      },
    ],
    answers: ['聞きました', 'より', 'なくてもいい'],
    distractors: ['話しました', 'ほど', 'なければならない'],
    exp: '1) 「〜と聞きました」 berarti "saya dengar bahwa ...". 2) 「より」 membandingkan dengan pekerjaan sebelumnya. 3) 「働かなくてもいい」 berarti "tidak perlu bekerja (sampai larut malam)".',
    level: 'hard',
  },
  {
    title: 'Mengenalkan Keluarga kepada Tamu dari Luar Negeri',
    lines: [
      {
        speaker: 'A',
        jp: 'ようこそいらっしゃいました。こちらがわたしの父と母___1___。',
        id: 'Selamat datang. Ini adalah ayah dan ibu saya.',
      },
      {
        speaker: 'B',
        jp: 'はじめまして、ブディと申します。今日はお招きいただき、ありがとうございます。',
        id: 'Perkenalkan, nama saya Budi. Terima kasih banyak sudah mengundang saya hari ini.',
      },
      {
        speaker: 'A',
        jp: 'あちらで犬と遊んでいるのが妹のハナです。今、高校生___2___。',
        id: 'Yang sedang bermain dengan anjing di sebelah sana adalah adik perempuan saya, Hana. Sekarang siswa SMA.',
      },
      {
        speaker: 'B',
        jp: 'とてもにぎやかであたたかいご家族ですね。ご兄弟は妹さんだけですか。',
        id: 'Keluarga yang sangat ramai dan hangat ya. Apakah saudaramu hanya adik perempuan saja?',
      },
      {
        speaker: 'A',
        jp: 'いいえ、大阪に兄がいますが、仕事が忙しくて今日は来られ___3___。',
        id: 'Tidak, ada kakak laki-laki di Osaka, tetapi pekerjaannya sibuk jadi hari ini tidak bisa datang.',
      },
      {
        speaker: 'B',
        jp: 'そうなんですね。いつかお兄さんにもお会いしたいです。',
        id: 'Begitu ya. Suatu hari nanti saya juga ingin bertemu dengan kakak laki-lakimu.',
      },
    ],
    answers: ['です', 'なんです', 'ませんでした'],
    distractors: ['います', 'でした', 'なかったです'],
    exp: '1) 「こちらが〜です」 dipakai untuk memperkenalkan orang secara sopan. 2) 「高校生なんです」 memberi penjelasan tambahan tentang adik dengan nuansa ramah. 3) Bentuk potensial negatif lampau sopan dari 「来る」 adalah 「来られませんでした」 ("tidak bisa datang").',
    level: 'hard',
  },
  {
    title: 'Rencana Liburan Akhir Pekan bersama Keluarga',
    lines: [
      {
        speaker: 'A',
        jp: '今度の三連休、家族みんなでどこへ行くかもう___1___か。',
        id: 'Untuk libur tiga hari nanti, apakah sudah diputuskan sekeluarga mau pergi ke mana?',
      },
      {
        speaker: 'B',
        jp: 'それが、まだなんです。父は山へ行きたがっていますが、母は海の___2___いいと言っています。',
        id: 'Justru itu, belum. Ayah ingin pergi ke gunung, tetapi ibu bilang lebih baik ke laut.',
      },
      {
        speaker: 'A',
        jp: '意見が分かれているんですね。リコさんはどちらへ行きたいですか。',
        id: 'Pendapatnya terbelah ya. Riko-san sendiri ingin pergi ke mana?',
      },
      {
        speaker: 'B',
        jp: 'わたしはどちらでもいいんですが、車で遠くまで行くのは疲れる___3___、近い温泉がいいと思います。',
        id: 'Saya sih ke mana saja boleh, tapi karena pergi jauh naik mobil itu melelahkan, menurut saya pemandian air panas yang dekat lebih bagus.',
      },
      {
        speaker: 'A',
        jp: '温泉なら、ご両親もゆっくり休めていいですね。',
        id: 'Kalau pemandian air panas, orang tuamu juga bisa beristirahat santai ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、今晩の夕食のときにみんなに提案してみます。',
        id: 'Ya, saat makan malam nanti saya akan coba mengusulkannya kepada semuanya.',
      },
    ],
    answers: ['決めました', 'ほうが', 'から'],
    distractors: ['決まりました', 'より', 'のに'],
    exp: '1) 「決めましたか」 menanyakan apakah keluarga sudah memutuskan (kata kerja transitif). 2) 「海のほうがいい」 menyatakan pilihan yang lebih disukai. 3) 「から」 menyatakan alasan ("karena melelahkan, maka ...").',
    level: 'hard',
  },
  {
    title: 'Ucapan Terima Kasih kepada Dokter di Klinik',
    lines: [
      {
        speaker: 'A',
        jp: '先生、先週いただいた薬を飲んだら、熱がすっかり___1___。',
        id: 'Dokter, setelah saya minum obat yang diberikan minggu lalu, demamnya sudah turun sepenuhnya.',
      },
      {
        speaker: 'B',
        jp: 'それはよかったです。せきやのどの痛みはもうありませんか。',
        id: 'Syukurlah kalau begitu. Apakah batuk atau sakit tenggorokan sudah tidak ada lagi?',
      },
      {
        speaker: 'A',
        jp: 'はい、おかげさまで、きのうから会社へ___2___ようになりました。',
        id: 'Ya, berkat bantuan dokter, sejak kemarin saya sudah bisa pergi ke kantor lagi.',
      },
      {
        speaker: 'B',
        jp: '無理をしないでくださいね。まだ少し疲れやすいと思いますから、よく寝た___3___いいですよ。',
        id: 'Jangan memaksakan diri ya. Saya rasa kamu masih agak mudah lelah, jadi sebaiknya banyak tidur.',
      },
      {
        speaker: 'A',
        jp: 'わかりました。本当に丁寧に診てくださってありがとうございました。',
        id: 'Baik, saya mengerti. Terima kasih banyak sudah memeriksa saya dengan sangat teliti.',
      },
      {
        speaker: 'B',
        jp: 'お大事にしてください。また何かあったらいつでも来てくださいね。',
        id: 'Semoga lekas pulih sepenuhnya. Kalau ada apa-apa lagi, silakan datang kapan saja ya.',
      },
    ],
    answers: ['下がりました', '行ける', 'ほうが'],
    distractors: ['下げました', '行く', 'より'],
    exp: '1) 「熱が下がりました」 memakai kata kerja intransitif 「下がる」 ("demamnya turun"). 2) 「行けるようになりました」 menyatakan perubahan kemampuan ("sudah bisa pergi lagi"). 3) 「よく寝たほうがいい」 adalah bentuk saran ("sebaiknya banyak tidur").',
    level: 'hard',
  },
  {
    title: 'Membantu Polisi Menunjukkan Alamat Tetangga',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、お巡りさん。この近くに「さくらハイツ」というアパートは___1___か。',
        id: 'Permisi, Pak Polisi. Apakah di dekat sini ada apartemen bernama "Sakura Heights"?',
      },
      {
        speaker: 'B',
        jp: 'さくらハイツですね。住所のメモはお持ちですか。ちょっと見せて___2___か。',
        id: 'Sakura Heights ya. Apakah kamu membawa catatan alamatnya? Boleh saya lihat sebentar?',
      },
      {
        speaker: 'A',
        jp: 'はい、これです。友達が先週ここに引っ越したので、遊びに行くところなんです。',
        id: 'Ya, ini dia. Teman saya baru pindah ke sini minggu lalu, jadi saya sedang mau berkunjung.',
      },
      {
        speaker: 'B',
        jp: 'ああ、それならこの道をまっすぐ行って、二つ目の信号を左へ曲がったところ___3___ありますよ。',
        id: 'Oh, kalau itu, jalan lurus di jalan ini, lalu ada di tempat setelah belok kiri di lampu lalu lintas kedua.',
      },
      {
        speaker: 'A',
        jp: '歩いてどれぐらいかかりますか。',
        id: 'Kira-kira butuh berapa lama jalan kaki?',
      },
      {
        speaker: 'B',
        jp: '三分ぐらいですから、すぐ着きますよ。気をつけて行ってくださいね。',
        id: 'Sekitar tiga menit saja, jadi sebentar lagi sampai. Hati-hati di jalan ya.',
      },
    ],
    answers: ['あります', 'いただけます', 'に'],
    distractors: ['います', 'あげます', 'で'],
    exp: '1) Untuk bangunan/apartemen dipakai 「ありますか」, bukan 「いますか」. 2) 「見せていただけますか」 adalah bentuk permintaan sangat sopan ("bisakah Anda perlihatkan?"). 3) Partikel 「に」 menunjukkan lokasi keberadaan suatu tempat dengan kata kerja 「あります」.',
    level: 'hard',
  },
  {
    title: 'Berbagi Pengalaman Pertama Kali Bekerja di Perusahaan',
    lines: [
      {
        speaker: 'A',
        jp: '入社してからもう半年たちましたね。会社生活にはもう___1___か。',
        id: 'Sudah setengah tahun berlalu sejak masuk perusahaan ya. Apakah kamu sudah terbiasa dengan kehidupan kantor?',
      },
      {
        speaker: 'B',
        jp: 'はい、最初のころは毎日緊張していましたが、最近はだいぶ楽しくなって___2___。',
        id: 'Ya, awalnya setiap hari saya tegang, tapi belakangan ini sudah menjadi jauh lebih menyenangkan.',
      },
      {
        speaker: 'A',
        jp: 'それはよかった。仕事の中で、学生時代といちばん違うと感じることは何ですか。',
        id: 'Syukurlah. Dalam pekerjaan, hal apa yang paling kamu rasakan berbeda dibandingkan masa kuliah?',
      },
      {
        speaker: 'B',
        jp: '時間を守ることと、同僚とよく相談することの大切さですね。一人でやる___3___ずっと効率がいいです。',
        id: 'Pentingnya menepati waktu dan sering berdiskusi dengan rekan kerja. Jauh lebih efisien daripada mengerjakannya sendiri.',
      },
      {
        speaker: 'A',
        jp: 'いい気づきですね。困ったことがあったら、これからも遠慮なく聞いてください。',
        id: 'Kesadaran yang bagus ya. Kalau ada kesulitan, ke depannya juga jangan sungkan untuk bertanya.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。先輩のように早く一人前になれるよう、がんばります。',
        id: 'Terima kasih banyak. Saya akan berusaha agar bisa cepat mandiri seperti senior.',
      },
    ],
    answers: ['慣れました', 'きました', 'より'],
    distractors: ['知りました', 'いきました', 'から'],
    exp: '1) 「〜に慣れましたか」 menanyakan apakah sudah terbiasa dengan sesuatu. 2) 「楽しくなってきました」 menyatakan perubahan bertahap hingga saat ini ("mulai/menjadi menyenangkan"). 3) 「一人でやるより」 membandingkan dengan bekerja sendirian.',
    level: 'hard',
  },
  {
    title: 'Mengundang Teman Sekelas Belajar Bersama di Rumah',
    lines: [
      {
        speaker: 'A',
        jp: '来週の漢字のテスト、範囲が広くてちょっと心配___1___。',
        id: 'Tes kanji minggu depan cakupannya luas jadi saya agak khawatir.',
      },
      {
        speaker: 'B',
        jp: 'わたしもです。よかったら、日曜日にわたしのうちでいっしょに勉強___2___か。',
        id: 'Saya juga. Kalau mau, maukah hari Minggu belajar bersama di rumah saya?',
      },
      {
        speaker: 'A',
        jp: '本当ですか？ぜひお願いしたいです！一人より二人で勉強したほうが覚えやすいですよね。',
        id: 'Benarkah? Saya mau sekali! Belajar berdua lebih mudah diingat daripada sendirian ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、問題を出し合えばきっと大丈夫ですよ。お昼ごはんも作っておきますね。',
        id: 'Ya, kalau kita saling memberi soal pasti aman kok. Saya juga akan menyiapkan makan siang ya.',
      },
      {
        speaker: 'A',
        jp: 'わあ、ありがとうございます！では、わたしは飲み物とお菓子を持って___3___。',
        id: 'Wah, terima kasih banyak! Kalau begitu, saya akan membawa minuman dan camilan.',
      },
      {
        speaker: 'B',
        jp: 'ありがとう。あとでうちの住所と最寄り駅をメッセージで送るね。',
        id: 'Terima kasih. Nanti aku kirim alamat rumah dan stasiun terdekat lewat pesan ya.',
      },
    ],
    answers: ['なんです', 'しません', '行きます'],
    distractors: ['でしょう', 'します', '来ます'],
    exp: '1) 「心配なんです」 menjelaskan perasaan/situasi pembicara secara alami. 2) 「勉強しませんか」 adalah pola ajakan sopan ("maukah belajar bersama?"). 3) 「持って行きます」 berarti "membawa pergi (ke rumah lawan bicara)".',
    level: 'hard',
  },
  {
    title: 'Kejutan Hari Ayah dari Anak-anak',
    lines: [
      {
        speaker: 'A',
        jp: 'もうすぐ父の日だね。今年はお父さんに何かサプライズを___1___と思っているんだ。',
        id: 'Sebentar lagi Hari Ayah ya. Tahun ini aku berencana membuat kejutan sesuatu untuk Ayah.',
      },
      {
        speaker: 'B',
        jp: 'いいね！お父さんは最近ずっと残業で疲れているから、家でゆっくりできるものがいいと思うよ。',
        id: 'Bagus tuh! Karena Ayah belakangan ini selalu lembur dan lelah, menurutku lebih baik sesuatu yang membuatnya bisa santai di rumah.',
      },
      {
        speaker: 'A',
        jp: 'それなら、ぼくたちで手料理を作って___2___のはどうかな。',
        id: 'Kalau begitu, bagaimana kalau kita memasakkan masakan buatan sendiri untuknya?',
      },
      {
        speaker: 'B',
        jp: '大賛成！お父さんはカレーがいちばん好きだから、特別においしいカレーを作ろうよ。',
        id: 'Setuju banget! Karena Ayah paling suka kari, ayo kita buat kari yang spesial enak.',
      },
      {
        speaker: 'A',
        jp: 'うん、お母さんにも秘密で準備しよう。きっとびっくりして喜んで___3___よ。',
        id: 'Iya, mari kita siapkan secara rahasia dari Ibu juga. Ayah pasti akan terkejut dan senang.',
      },
      {
        speaker: 'B',
        jp: 'よし、土曜日の朝に二人でスーパーへ買い物に行こうね。',
        id: 'Sip, hari Sabtu pagi ayo kita berdua pergi belanja ke supermarket ya.',
      },
    ],
    answers: ['しよう', 'あげる', 'くれる'],
    distractors: ['する', 'もらう', 'おく'],
    exp: '1) 「しようと思っている」 menyatakan niat yang sudah dipikirkan ("berencana melakukan"). 2) 「作ってあげる」 berarti memasakkan untuk orang lain (Ayah). 3) 「喜んでくれる」 menyatakan Ayah akan merasa senang atas kejutan yang dibuat anak-anak.',
    level: 'hard',
  },
];
