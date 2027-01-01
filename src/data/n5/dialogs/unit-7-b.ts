import type { QuizDialogRaw } from '@/data/dialogs/types';

export const N5_DIALOGS_UNIT_7_B: QuizDialogRaw[] = [
  // =========================================================================
  // MEDIUM (8 dialogs)
  // =========================================================================
  {
    title: 'Memilih antara Mandi Shower atau Berendam',
    lines: [
      {
        speaker: 'A',
        jp: '高橋さんは毎日お風呂に入りますか。',
        id: 'Takahashi, apakah kamu berendam di bak mandi setiap hari?',
      },
      {
        speaker: 'B',
        jp: '夏は暑いので、たいてい___1___を浴びます。',
        id: 'Saat musim panas karena panas, saya biasanya mandi dengan shower.',
      },
      {
        speaker: 'A',
        jp: '冬の寒い日はどうですか。',
        id: 'Bagaimana dengan hari yang dingin di musim dingin?',
      },
      {
        speaker: 'B',
        jp: '冬はゆっくり___2___に入ります。体が暖かくなりますから。',
        id: 'Saat musim dingin saya berendam dengan santai di bak mandi. Karena tubuh menjadi hangat.',
      },
      {
        speaker: 'A',
        jp: 'そうですね。疲れた日もとても___3___ですね。',
        id: 'Benar ya. Di hari yang lelah pun rasanya sangat nyaman ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、そのあとぐっすり眠れますよ。',
        id: 'Ya, setelah itu saya bisa tidur dengan nyenyak lho.',
      },
    ],
    answers: ['シャワー', 'お風呂', '気持ちいい'],
    distractors: ['プール', '病院', '痛い'],
    exp: '1) 「シャワー」 berpasangan dengan 「浴びます」 (mandi dengan pancuran), umum dilakukan saat musim panas. 2) 「お風呂 (おふろ)」 berpasangan dengan 「に入ります」 (berendam di bak mandi) agar tubuh hangat di musim dingin. 3) 「気持ちいい (きもちいい)」 berarti terasa nyaman/segar.',
    level: 'medium',
  },
  {
    title: 'Rencana Jalan Kaki Bersama ke Taman',
    lines: [
      {
        speaker: 'A',
        jp: '今度の日曜日、大きい公園へ行きませんか。',
        id: 'Hari Minggu nanti, mau pergi ke taman besar?',
      },
      {
        speaker: 'B',
        jp: 'いいですね。バスで行きますか。',
        id: 'Bagus ya. Apakah kita pergi naik bus?',
      },
      {
        speaker: 'A',
        jp: '天気がよかったら、駅から___1___行きましょうよ。',
        id: 'Kalau cuacanya cerah, ayo pergi dengan berjalan kaki dari stasiun.',
      },
      {
        speaker: 'B',
        jp: 'どのぐらいかかりますか。',
        id: 'Kira-kira memakan waktu berapa lama?',
      },
      {
        speaker: 'A',
        jp: '三十分ぐらいです。いい___2___になりますよ。',
        id: 'Sekitar tiga puluh menit. Bisa jadi olahraga yang baik lho.',
      },
      {
        speaker: 'B',
        jp: 'わかりました。じゃあ、歩きやすい___3___をはいて行きますね。',
        id: 'Baiklah. Kalau begitu, saya akan memakai sepatu yang nyaman untuk berjalan ya.',
      },
    ],
    answers: ['歩いて', '運動', '靴'],
    distractors: ['泳いで', '勉強', '帽子'],
    exp: '1) 「歩いて (あるいて)」 berarti dengan berjalan kaki. 2) 「運動 (うんどう)」 berarti olahraga; 「いい運動になる」 artinya menjadi olahraga yang baik. 3) 「靴 (くつ)」 berarti sepatu, berpasangan dengan kata kerja 「はく」 (memakai di kaki/bawah) dan 「歩きやすい」 (nyaman dipakai berjalan).',
    level: 'medium',
  },
  {
    title: 'Mengecek Jadwal Klinik Dekat Rumah',
    lines: [
      {
        speaker: 'A',
        jp: '朝から頭が痛くて、少し___1___もあります。',
        id: 'Sejak pagi kepala saya sakit, dan ada sedikit demam juga.',
      },
      {
        speaker: 'B',
        jp: '大丈夫ですか。近くの___2___へ行ったほうがいいですよ。',
        id: 'Apakah kamu baik-baik saja? Sebaiknya pergi ke klinik dekat sini ya.',
      },
      {
        speaker: 'A',
        jp: 'ええ、今日の午後に行こうと思っています。',
        id: 'Ya, saya berencana pergi siang ini.',
      },
      {
        speaker: 'B',
        jp: 'あっ、木曜日の午後は___3___かもしれませんよ。',
        id: 'Ah, Kamis siang mungkin tutup (libur) lho.',
      },
      {
        speaker: 'A',
        jp: '本当ですか。じゃあ、行く前に電話で聞いてみます。',
        id: 'Benarkah? Kalau begitu, sebelum pergi saya coba tanya lewat telepon.',
      },
      {
        speaker: 'B',
        jp: 'はい、そのほうが安心ですね。お大事に。',
        id: 'Ya, itu lebih tenang ya. Semoga lekas sembuh.',
      },
    ],
    answers: ['熱', '病院', '休み'],
    distractors: ['薬', '学校', '元気'],
    exp: '1) 「熱 (ねつ)」 berarti demam; 「熱もあります」 berarti ada demam juga. 2) 「病院 (びょういん)」 berarti rumah sakit atau klinik. 3) 「休み (やすみ)」 berarti libur/tutup, sesuai konteks klinik di Jepang yang sering tutup pada hari/jam tertentu.',
    level: 'medium',
  },
  {
    title: 'Sakit Perut Setelah Minum Air Dingin',
    lines: [
      {
        speaker: 'A',
        jp: '運動のあとで___1___水をたくさん飲みました。',
        id: 'Setelah berolahraga saya minum banyak air dingin.',
      },
      {
        speaker: 'B',
        jp: '大丈夫ですか。顔色が少し悪いですね。',
        id: 'Apakah kamu baik-baik saja? Warna wajahmu agak pucat ya.',
      },
      {
        speaker: 'A',
        jp: 'さっきから___2___が痛くなってきました。',
        id: 'Dari tadi perut saya mulai terasa sakit.',
      },
      {
        speaker: 'B',
        jp: 'それはいけませんね。少し座って休んでください。',
        id: 'Wah, tidak bagus itu. Tolong duduk dan istirahat sebentar.',
      },
      {
        speaker: 'A',
        jp: 'すみません、ありがとうございます。',
        id: 'Maaf merepotkan, terima kasih.',
      },
      {
        speaker: 'B',
        jp: '今、___3___お茶を買ってきますね。',
        id: 'Sekarang saya belikan teh hangat ya.',
      },
    ],
    answers: ['冷たい', 'おなか', '暖かい'],
    distractors: ['甘い', 'みみ', '辛い'],
    exp: '1) 「冷たい (つめたい)」 berarti dingin (untuk minuman/benda). 2) 「おなか」 berarti perut, yang menjadi sakit karena terlalu banyak minum air dingin setelah olahraga. 3) 「暖かい (あたたかい)」 berarti hangat, cocok untuk meredakan sakit perut.',
    level: 'medium',
  },
  {
    title: 'Membeli Obat Flu di Apotek',
    lines: [
      {
        speaker: 'A',
        jp: 'いらっしゃいませ。どうなさいましたか。',
        id: 'Selamat datang. Ada yang bisa saya bantu?',
      },
      {
        speaker: 'B',
        jp: 'きのうから___1___をひいたみたいで、のどが痛いんです。',
        id: 'Sepertinya sejak kemarin saya terkena flu, dan tenggorokan saya sakit.',
      },
      {
        speaker: 'A',
        jp: '熱はありますか。',
        id: 'Apakah ada demam?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、熱はありません。よく効く___2___はありますか。',
        id: 'Tidak, tidak ada demam. Apakah ada obat yang manjur?',
      },
      {
        speaker: 'A',
        jp: 'こちらがおすすめです。毎晩___3___前に飲んでください。',
        id: 'Yang ini saya rekomendasikan. Tolong minum setiap malam sebelum tidur.',
      },
      {
        speaker: 'B',
        jp: 'わかりました。これを一つください。',
        id: 'Saya mengerti. Tolong beri saya satu kotak ini.',
      },
    ],
    answers: ['風邪', '薬', '寝る'],
    distractors: ['歯', '水', '走る'],
    exp: '1) 「風邪 (かぜ)」 berpasangan dengan 「をひく」 (terkena flu). 2) 「薬 (くすり)」 berarti obat. 3) Pola 「〜前に」 menggunakan kata kerja bentuk kamus, yaitu 「寝る (ねる)」 (sebelum tidur).',
    level: 'medium',
  },
  {
    title: 'Kebiasaan Mencuci Tangan dan Wajah Sepulang Kerja',
    lines: [
      {
        speaker: 'A',
        jp: 'うちへ___1___から、最初に何をしますか。',
        id: 'Setelah pulang ke rumah, apa yang pertama kali kamu lakukan?',
      },
      {
        speaker: 'B',
        jp: 'まず、せっけんでよく___2___を洗います。',
        id: 'Pertama-tama, saya mencuci tangan dengan bersih menggunakan sabun.',
      },
      {
        speaker: 'A',
        jp: '大事ですね。ほかにも何かしますか。',
        id: 'Itu penting ya. Apakah kamu melakukan hal lain juga?',
      },
      {
        speaker: 'B',
        jp: '暑い日は冷たい水で___3___も洗います。さっぱりしますよ。',
        id: 'Pada hari yang panas saya juga mencuci wajah dengan air dingin. Rasanya segar lho.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。私も今日からそうしようと思います。',
        id: 'Bagus ya. Saya juga berencana melakukan itu mulai hari ini.',
      },
      {
        speaker: 'B',
        jp: '風邪の予防にもなりますからね。',
        id: 'Karena itu juga berguna untuk mencegah flu.',
      },
    ],
    answers: ['帰って', '手', '顔'],
    distractors: ['行って', '足', '歯'],
    exp: '1) Pola 「〜てから」 berarti setelah melakukan sesuatu; 「帰ってから (かえってから)」 artinya setelah pulang. 2) 「手 (て)」 berarti tangan, dicuci dengan sabun sepulang kerja. 3) 「顔 (かお)」 berarti wajah, dicuci dengan air dingin agar terasa segar.',
    level: 'medium',
  },
  {
    title: 'Mengajak Teman Berenang Minggu Depan',
    lines: [
      {
        speaker: 'A',
        jp: '来週の土曜日、市の___1___へ行きませんか。',
        id: 'Sabtu minggu depan, mau pergi ke kolam renang kota?',
      },
      {
        speaker: 'B',
        jp: '行きたいですが、私はあまり___2___に泳げないんです。',
        id: 'Saya mau pergi, tetapi saya tidak bisa berenang terlalu pandai.',
      },
      {
        speaker: 'A',
        jp: '大丈夫ですよ。私が少し___3___あげます。',
        id: 'Tidak apa-apa kok. Nanti saya ajari sedikit.',
      },
      {
        speaker: 'B',
        jp: '本当ですか。ありがとうございます！',
        id: 'Benarkah? Terima kasih banyak!',
      },
      {
        speaker: 'A',
        jp: '午前中はすいていますから、十時に会いましょう。',
        id: 'Karena pagi hari sepi, ayo bertemu pukul sepuluh.',
      },
      {
        speaker: 'B',
        jp: 'はい、とても楽しみです。',
        id: 'Baik, saya sangat menantikannya.',
      },
    ],
    answers: ['プール', '上手', '教えて'],
    distractors: ['病院', '元気', '洗って'],
    exp: '1) 「プール」 berarti kolam renang, sesuai konteks berenang. 2) 「上手に (じょうずに)」 berarti dengan pandai/mahir. 3) 「教えてあげます (おしえてあげます)」 berarti saya akan mengajari (kamu).',
    level: 'medium',
  },
  {
    title: 'Tangan Pegal Karena Banyak Menulis',
    lines: [
      {
        speaker: 'A',
        jp: '午後は図書館でずっと漢字を___1___いましたね。',
        id: 'Siang tadi kamu terus-terusan menulis kanji di perpustakaan ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、来週テストがありますから。でも、もう右の___2___が痛いです。',
        id: 'Ya, karena minggu depan ada ujian. Tetapi, tangan kanan saya sudah sakit.',
      },
      {
        speaker: 'A',
        jp: 'そんなに頑張ったんですね。少し___3___ほうがいいですよ。',
        id: 'Kamu berusaha sekeras itu ya. Sebaiknya beristirahat sebentar lho.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。目も少し疲れてきました。',
        id: 'Benar juga. Mata saya juga mulai agak lelah.',
      },
      {
        speaker: 'A',
        jp: 'コーヒーでも飲みながら話しませんか。',
        id: 'Mau mengobrol sambil minum kopi atau semacamnya?',
      },
      {
        speaker: 'B',
        jp: 'いいですね。そうしましょう。',
        id: 'Bagus juga. Ayo kita lakukan itu.',
      },
    ],
    answers: ['書いて', '手', '休んだ'],
    distractors: ['読んで', '足', '走った'],
    exp: '1) 「書いていました (かいていました)」 berarti sedang/terus menulis (kanji). 2) 「手 (て)」 berarti tangan; 「右の手」 adalah tangan kanan yang pegal karena banyak menulis. 3) Pola saran 「〜たほうがいい」 memerlukan bentuk lampau 「休んだ (やすんだ)」.',
    level: 'medium',
  },

  // =========================================================================
  // HARD (14 dialogs)
  // =========================================================================
  {
    title: 'Membandingkan Lari Pagi dan Berenang',
    lines: [
      {
        speaker: 'A',
        jp: '中村さんは走るのと泳ぐのと、どちらが好きですか。',
        id: 'Nakamura, antara berlari dan berenang, mana yang lebih kamu suka?',
      },
      {
        speaker: 'B',
        jp: '私は走る___1___泳ぐ___2___が好きです。',
        id: 'Saya lebih suka berenang daripada berlari.',
      },
      {
        speaker: 'A',
        jp: 'どうしてですか。',
        id: 'Kenapa?',
      },
      {
        speaker: 'B',
        jp: 'たくさん走ると足が痛くなりますが、プールなら___3___にやさしいですから。',
        id: 'Kalau banyak berlari kaki saya jadi sakit, tetapi kalau di kolam renang lebih ramah bagi tubuh.',
      },
      {
        speaker: 'A',
        jp: 'なるほど。私は毎朝公園を走るのが好きです。',
        id: 'Begitu ya. Kalau saya suka berlari di taman setiap pagi.',
      },
      {
        speaker: 'B',
        jp: 'どちらも健康にいい運動ですね。',
        id: 'Keduanya olahraga yang bagus untuk kesehatan ya.',
      },
    ],
    answers: ['より', 'ほう', '体'],
    distractors: ['から', 'こと', '顔'],
    exp: '1) 「より」 digunakan untuk menyatakan perbandingan "daripada" (走るより = daripada berlari). 2) 「ほう」 dalam pola 「AよりBのほうが好き」 berarti "lebih suka B". 3) 「体 (からだ)」 berarti tubuh; 「体にやさしい」 artinya lembut/ramah bagi tubuh.',
    level: 'hard',
  },
  {
    title: 'Pengalaman Pertama Kali ke Rumah Sakit di Jepang',
    lines: [
      {
        speaker: 'A',
        jp: 'ワンさんは日本で病院へ___1___ことがありますか。',
        id: 'Wang, apakah kamu pernah pergi ke rumah sakit di Jepang?',
      },
      {
        speaker: 'B',
        jp: 'はい、去年の冬に一度だけあります。',
        id: 'Ya, pernah sekali saja pada musim dingin tahun lalu.',
      },
      {
        speaker: 'A',
        jp: 'どうでしたか。日本語で説明するのは___2___でしたか。',
        id: 'Bagaimana waktu itu? Apakah sulit menjelaskan dalam bahasa Jepang?',
      },
      {
        speaker: 'B',
        jp: '最初は少し緊張しましたが、___3___がとても親切でした。',
        id: 'Awalnya saya agak gugup, tetapi dokternya sangat ramah.',
      },
      {
        speaker: 'A',
        jp: 'それはよかったですね。薬もすぐもらえましたか。',
        id: 'Syukurlah kalau begitu. Apakah kamu juga langsung mendapat obat?',
      },
      {
        speaker: 'B',
        jp: 'ええ、ゆっくり話してくれたので、よくわかりました。',
        id: 'Ya, karena beliau berbicara dengan pelan, saya bisa mengerti dengan baik.',
      },
    ],
    answers: ['行った', '大変', 'お医者さん'],
    distractors: ['行く', '上手', '学生'],
    exp: '1) Pola pengalaman 「〜たことがあります」 memakai bentuk lampau 「行った (いった)」 (pernah pergi). 2) 「大変 (たいへん)」 berarti berat/sulit, sesuai dengan konteks menjelaskan gejala sakit dalam bahasa asing. 3) 「お医者さん (おいしゃさん)」 berarti dokter.',
    level: 'hard',
  },
  {
    title: 'Larangan Dokter Saat Sedang Demam Tinggi',
    lines: [
      {
        speaker: 'A',
        jp: '三十九度も熱がありますね。かなりつらいでしょう。',
        id: 'Demammu sampai tiga puluh sembilan derajat ya. Pasti cukup berat.',
      },
      {
        speaker: 'B',
        jp: 'はい、頭も体もとても痛いです。先生、今夜お風呂に入ってもいいですか。',
        id: 'Ya, kepala dan badan saya sangat sakit. Dokter, bolehkah saya berendam malam ini?',
      },
      {
        speaker: 'A',
        jp: 'いいえ、熱が高いので、今日はお風呂に___1___はいけません。',
        id: 'Tidak, karena demammu tinggi, hari ini kamu tidak boleh berendam di bak mandi.',
      },
      {
        speaker: 'B',
        jp: 'わかりました。薬はいつ飲めばいいですか。',
        id: 'Saya mengerti. Kapan saya sebaiknya minum obatnya?',
      },
      {
        speaker: 'A',
        jp: '朝と夜、ご飯のあとで必ず___2___なりません。',
        id: 'Pagi dan malam, kamu harus meminumnya setelah makan.',
      },
      {
        speaker: 'B',
        jp: 'はい。早く___3___が下がるといいのですが。',
        id: 'Baik. Semoga demamnya cepat turun ya.',
      },
    ],
    answers: ['入って', '飲まなければ', '熱'],
    distractors: ['浴びて', '食べなければ', '薬'],
    exp: '1) Pola larangan 「〜てはいけません」 dengan 「お風呂に入る」 menjadi 「入ってはいけません」 (tidak boleh berendam). 2) Pola keharusan 「〜なければなりません」 untuk minum obat adalah 「飲まなければなりません」. 3) 「熱が下がる (ねつがさがる)」 berarti demam turun.',
    level: 'hard',
  },
  {
    title: 'Rencana Mengubah Pola Hidup Agar Lebih Sehat',
    lines: [
      {
        speaker: 'A',
        jp: '最近、少し太ってしまいました。',
        id: 'Akhir-akhir ini berat badan saya agak naik.',
      },
      {
        speaker: 'B',
        jp: 'そうですか。何か運動を始める___1___ですか。',
        id: 'Begitu ya. Apakah kamu berencana memulai suatu olahraga?',
      },
      {
        speaker: 'A',
        jp: 'はい、来週から毎朝三十分ぐらい___2___と思っています。',
        id: 'Ya, mulai minggu depan saya berencana berjalan kaki sekitar tiga puluh menit setiap pagi.',
      },
      {
        speaker: 'B',
        jp: 'いいですね。食事も気をつけますか。',
        id: 'Bagus ya. Apakah kamu juga akan menjaga pola makan?',
      },
      {
        speaker: 'A',
        jp: 'ええ、夜おそくに___3___お菓子を食べないようにします。',
        id: 'Ya, saya akan berusaha tidak makan camilan manis larut malam.',
      },
      {
        speaker: 'B',
        jp: '無理をしないで、長く続けられるといいですね。',
        id: 'Jangan memaksakan diri, semoga bisa bertahan lama ya.',
      },
    ],
    answers: ['つもり', '歩こう', '甘い'],
    distractors: ['こと', '寝よう', '寒い'],
    exp: '1) 「つもり」 setelah kata kerja bentuk kamus menyatakan niat/rencana (始めるつもり = berencana memulai). 2) 「歩こうと思っています (あるこうとおもっています)」 adalah bentuk volisional untuk menyatakan rencana pribadi (berencana berjalan kaki). 3) 「甘い (あまい)」 berarti manis, menerangkan camilan (お菓子).',
    level: 'hard',
  },
  {
    title: 'Sakit Gigi yang Semakin Parah di Akhir Pekan',
    lines: [
      {
        speaker: 'A',
        jp: '林さん、とても疲れた顔をしていますね。どうしましたか。',
        id: 'Hayashi, wajahmu terlihat sangat lelah ya. Ada apa?',
      },
      {
        speaker: 'B',
        jp: '金曜日の夜から歯が痛くて、きのうはもっと___1___なりました。',
        id: 'Sejak Jumat malam gigi saya sakit, dan kemarin menjadi makin sakit.',
      },
      {
        speaker: 'A',
        jp: 'それはつらいですね。ゆうべはよく___2___か。',
        id: 'Itu menyakitkan sekali ya. Apakah semalam kamu bisa tidur nyenyak?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、痛くてあまり眠れませんでした。',
        id: 'Tidak, karena sakit saya tidak bisa tidur nyenyak.',
      },
      {
        speaker: 'A',
        jp: '明日、会社へ行く前に歯医者さんへ___3___ほうがいいですよ。',
        id: 'Besok, sebelum berangkat ke kantor sebaiknya kamu pergi ke dokter gigi ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、もう朝九時に予約しました。',
        id: 'Ya, saya sudah membuat janji untuk pukul sembilan pagi.',
      },
    ],
    answers: ['痛く', '眠れました', '行った'],
    distractors: ['痛い', '走れました', '行く'],
    exp: '1) Kata sifat-i sebelum 「なる」 berubah menjadi 「〜く」; 「痛くなりました (いたくなりました)」 berarti menjadi sakit. 2) 「眠れましたか (ねむれましたか)」 adalah bentuk potensial lampau (apakah bisa tidur), sesuai jawaban B 「眠れませんでした」. 3) Pola saran 「〜たほうがいい」 memakai bentuk lampau 「行った (いった)」.',
    level: 'hard',
  },
  {
    title: 'Kebiasaan Olahraga Sebelum dan Sesudah Bekerja',
    lines: [
      {
        speaker: 'A',
        jp: '森さんはいつも会社へ___1___前に走っていますか。',
        id: 'Mori, apakah kamu selalu berlari sebelum berangkat ke kantor?',
      },
      {
        speaker: 'B',
        jp: 'はい、朝六時に起きて、公園を走ってから___2___を浴びます。',
        id: 'Ya, saya bangun pukul enam pagi, berlari di taman lalu mandi dengan shower.',
      },
      {
        speaker: 'A',
        jp: 'すごいですね。私は朝が弱いので、仕事が___3___から運動します。',
        id: 'Hebat ya. Karena saya susah bangun pagi, saya berolahraga setelah pekerjaan selesai.',
      },
      {
        speaker: 'B',
        jp: '夜に運動すると、よく眠れますか。',
        id: 'Kalau berolahraga di malam hari, apakah kamu bisa tidur nyenyak?',
      },
      {
        speaker: 'A',
        jp: 'ええ、少し疲れますが、ぐっすり眠れますよ。',
        id: 'Ya, memang agak lelah, tetapi saya bisa tidur sangat nyenyak lho.',
      },
      {
        speaker: 'B',
        jp: '自分に合った時間に続けるのが一番ですね。',
        id: 'Melanjutkannya di waktu yang cocok dengan diri sendiri memang yang terbaik ya.',
      },
    ],
    answers: ['行く', 'シャワー', '終わって'],
    distractors: ['行った', '薬', '始まって'],
    exp: '1) Pola 「〜前に」 selalu didahului kata kerja bentuk kamus, yaitu 「行く (いく)」 (sebelum pergi ke kantor). 2) 「シャワー」 berpasangan dengan 「を浴びる」 (mandi shower setelah lari pagi). 3) 「終わってから (おわってから)」 berarti setelah selesai (bekerja).',
    level: 'hard',
  },
  {
    title: 'Cara Menjaga Diri Agar Tidak Tertular Flu',
    lines: [
      {
        speaker: 'A',
        jp: '最近、会社で___1___をひいている人が多いですね。',
        id: 'Akhir-akhir ini banyak orang di kantor yang sedang terkena flu ya.',
      },
      {
        speaker: 'B',
        jp: '本当にそうですね。伊藤さんはいつも元気ですが、何か気をつけていますか。',
        id: 'Benar sekali ya. Ito, kamu selalu sehat, apakah ada hal yang kamu perhatikan?',
      },
      {
        speaker: 'A',
        jp: '外から帰ったら、すぐせっけんで手を___2___ようにしています。',
        id: 'Begitu pulang dari luar, saya membiasakan diri langsung mencuci tangan dengan sabun.',
      },
      {
        speaker: 'B',
        jp: 'なるほど。ほかには何かしていますか。',
        id: 'Begitu ya. Selain itu apakah kamu melakukan hal lain?',
      },
      {
        speaker: 'A',
        jp: '毎日しっかりご飯を食べて、早く寝ることも___3___だと思います。',
        id: 'Menurut saya, makan dengan baik setiap hari dan tidur cepat juga penting.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。私も今日から早く寝ます。',
        id: 'Benar ya. Saya juga mulai hari ini akan tidur lebih cepat.',
      },
    ],
    answers: ['風邪', '洗う', '大切'],
    distractors: ['熱', '磨く', '寒い'],
    exp: '1) 「風邪をひいている (かぜをひいている)」 berarti sedang terkena flu. 2) 「手を洗う (てをあらう)」 berarti mencuci tangan; bentuk kamus digunakan sebelum 「ようにしています」. 3) 「大切 (たいせつ)」 berarti penting, tepat dengan struktur 「大切だと思います」 (menurut saya penting).',
    level: 'hard',
  },
  {
    title: 'Menemani Adik yang Sakit Telinga ke Klinik',
    lines: [
      {
        speaker: 'A',
        jp: 'きのうの夕方、電話しましたが、出ませんでしたね。',
        id: 'Kemarin sore saya meneleponmu, tetapi tidak diangkat ya.',
      },
      {
        speaker: 'B',
        jp: 'すみません。弟が急に___1___が痛いと言ったので、あわてて出かけたんです。',
        id: 'Maaf. Adik laki-laki saya tiba-tiba bilang telinganya sakit, jadi saya buru-buru pergi keluar.',
      },
      {
        speaker: 'A',
        jp: 'えっ、大丈夫でしたか。___2___へ連れて行ったんですか。',
        id: 'Eh, apakah dia baik-baik saja? Kamu membawanya ke rumah sakit?',
      },
      {
        speaker: 'B',
        jp: 'はい、駅の近くのクリニックで診てもらいました。',
        id: 'Ya, saya memeriksakannya di klinik dekat stasiun.',
      },
      {
        speaker: 'A',
        jp: 'お医者さんは何と言いましたか。',
        id: 'Dokternya bilang apa?',
      },
      {
        speaker: 'B',
        jp: '薬をちゃんと飲めば、三日ぐらいで___3___なるそうです。',
        id: 'Katanya kalau minum obat dengan teratur, dalam sekitar tiga hari akan sembuh.',
      },
    ],
    answers: ['耳', '病院', 'よく'],
    distractors: ['靴', '公園', '高く'],
    exp: '1) 「耳 (みみ)」 berarti telinga; 「耳が痛い」 adalah sakit telinga. 2) 「病院 (びょういん)」 berarti rumah sakit/klinik, cocok dengan jawaban B 「クリニックで診てもらいました」. 3) 「よくなる」 berarti membaik/sembuh (dari 「いい」 → 「よく」 + 「なる」).',
    level: 'hard',
  },
  {
    title: 'Perbedaan Kebiasaan Mandi di Jepang dan Negara Asal',
    lines: [
      {
        speaker: 'A',
        jp: 'リナさんの国でも、毎日お風呂に入りますか。',
        id: 'Di negara Rina juga, apakah orang-orang berendam di bak mandi setiap hari?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、私の国は一年中暑いので、たいていシャワーを___1___。',
        id: 'Tidak, karena negara saya panas sepanjang tahun, biasanya kami mandi dengan shower.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。日本のお風呂はどう思いますか。',
        id: 'Begitu ya. Bagaimana pendapatmu tentang bak mandi di Jepang?',
      },
      {
        speaker: 'B',
        jp: '最初は驚きましたが、今は大好きです。まず体を___2___から入りますよね。',
        id: 'Awalnya saya terkejut, tetapi sekarang saya sangat suka. Pertama kita mencuci badan dulu baru masuk, kan?',
      },
      {
        speaker: 'A',
        jp: 'はい、その通りです。きれいなお湯に___3___と、疲れがとれますよ。',
        id: 'Ya, betul sekali. Kalau berendam di air hangat yang bersih, rasa lelah jadi hilang lho.',
      },
      {
        speaker: 'B',
        jp: '本当にそうですね。冬の楽しみになりました。',
        id: 'Benar sekali ya. Itu sudah menjadi kesenangan saya di musim dingin.',
      },
    ],
    answers: ['浴びます', '洗って', '入る'],
    distractors: ['入ります', '磨いて', '飲む'],
    exp: '1) 「シャワーを浴びます (あびます)」 berarti mandi menggunakan shower. 2) Pola 「〜てから」 (setelah...) menggunakan bentuk-te 「洗って (あらって)」 (setelah mencuci badan). 3) 「お湯に入る (おゆにはいる)」 berarti masuk/berendam di air hangat; sebelum 「と」 digunakan bentuk kamus 「入る」.',
    level: 'hard',
  },
  {
    title: 'Mata Perih dan Kepala Pusing Karena Kurang Tidur',
    lines: [
      {
        speaker: 'A',
        jp: 'なんだか元気がないですね。ゆうべは何時に寝ましたか。',
        id: 'Entah kenapa kamu terlihat kurang bersemangat ya. Semalam kamu tidur jam berapa?',
      },
      {
        speaker: 'B',
        jp: 'テストの勉強をしていて、朝三時まで起きていたんです。',
        id: 'Saya belajar untuk ujian, jadi terjaga sampai pukul tiga pagi.',
      },
      {
        speaker: 'A',
        jp: 'それは大変でしたね。___1___も赤くなっていますよ。',
        id: 'Wah, berat sekali ya. Matamu juga jadi merah lho.',
      },
      {
        speaker: 'B',
        jp: 'はい、さっきから目も痛いし、___2___も重いんです。',
        id: 'Ya, dari tadi mata saya sakit, dan kepala saya juga terasa berat.',
      },
      {
        speaker: 'A',
        jp: 'テストが終わったら、すぐうちへ帰って___3___ほうがいいですよ。',
        id: 'Setelah ujian selesai, sebaiknya kamu segera pulang ke rumah dan tidur ya.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。今夜は九時に寝るつもりです。',
        id: 'Terima kasih. Malam ini saya berencana tidur pukul sembilan.',
      },
    ],
    answers: ['目', '頭', '寝た'],
    distractors: ['歯', '足', '走った'],
    exp: '1) 「目 (め)」 berarti mata, yang memerah karena kurang tidur (「目が赤くなっています」). 2) 「頭が重い (あたまがおもい)」 berarti kepala terasa berat/pusing. 3) Pola saran 「〜たほうがいい」 memerlukan bentuk lampau 「寝た (ねた)」.',
    level: 'hard',
  },
  {
    title: 'Target Lari Jarak Jauh Bulan Depan',
    lines: [
      {
        speaker: 'A',
        jp: '来月、市のマラソン大会に出る___1___です。',
        id: 'Bulan depan saya berencana ikut lomba maraton kota.',
      },
      {
        speaker: 'B',
        jp: 'えっ、すごいですね！何キロ走りますか。',
        id: 'Eh, hebat sekali ya! Kamu akan lari berapa kilometer?',
      },
      {
        speaker: 'A',
        jp: '五キロです。今、毎日川の近くで___2___しています。',
        id: 'Lima kilometer. Sekarang setiap hari saya berlatih di dekat sungai.',
      },
      {
        speaker: 'B',
        jp: '___3___が痛くなりませんか。',
        id: 'Apakah kakimu tidak menjadi sakit?',
      },
      {
        speaker: 'A',
        jp: '走る前によくストレッチをしているので、今のところ大丈夫です。',
        id: 'Karena sebelum berlari saya melakukan peregangan dengan baik, sejauh ini baik-baik saja.',
      },
      {
        speaker: 'B',
        jp: '頑張ってくださいね。応援しています！',
        id: 'Semangat ya. Saya mendukungmu!',
      },
    ],
    answers: ['つもり', '練習', '足'],
    distractors: ['薬', '病気', '鼻'],
    exp: '1) 「つもりです」 setelah kata kerja bentuk kamus menyatakan niat/rencana (出るつもりです = berencana ikut). 2) 「練習しています (れんしゅうしています)」 berarti sedang/rutin berlatih. 3) 「足 (あし)」 berarti kaki, bagian tubuh yang rawan sakit saat latihan lari.',
    level: 'hard',
  },
  {
    title: 'Memastikan Aturan Minum Obat dari Dokter',
    lines: [
      {
        speaker: 'A',
        jp: '病院でもらった薬は二種類ありますね。',
        id: 'Obat yang didapat dari rumah sakit ada dua jenis ya.',
      },
      {
        speaker: 'B',
        jp: 'はい。白い薬はご飯を食べる___1___に飲みます。',
        id: 'Ya. Obat yang putih diminum sebelum makan.',
      },
      {
        speaker: 'A',
        jp: '一日に何回飲みますか。',
        id: 'Dalam sehari diminum berapa kali?',
      },
      {
        speaker: 'B',
        jp: '朝と昼と夜、一日に___2___です。',
        id: 'Pagi, siang, dan malam, tiga kali dalam sehari.',
      },
      {
        speaker: 'A',
        jp: 'もう一つの青い薬はいつ___3___か。',
        id: 'Obat biru yang satunya lagi diminum kapan?',
      },
      {
        speaker: 'B',
        jp: 'それは頭が痛いときだけ飲めばいいそうです。',
        id: 'Katanya itu cukup diminum saat kepala sakit saja.',
      },
    ],
    answers: ['前', '三回', '飲みます'],
    distractors: ['上', '三人', '食べます'],
    exp: '1) 「食べる前に (たべるまえに)」 berarti sebelum makan. 2) 「三回 (さんかい)」 berarti tiga kali (pagi, siang, malam); satuan frekuensi adalah 「回」, bukan 「人」. 3) Minum obat selalu memakai 「飲みます (のみます)」, bukan 「食べます」.',
    level: 'hard',
  },
  {
    title: 'Pengalaman Dirawat di Rumah Sakit Waktu Kecil',
    lines: [
      {
        speaker: 'A',
        jp: '山本さんは今まで大きい病気をしたことがありますか。',
        id: 'Yamamoto, apakah kamu pernah sakit parah sebelumnya?',
      },
      {
        speaker: 'B',
        jp: '子供の___1___、一度だけ病院に一週間ぐらい入っていました。',
        id: 'Waktu kecil, pernah sekali saja saya dirawat di rumah sakit sekitar satu minggu.',
      },
      {
        speaker: 'A',
        jp: 'そうなんですか。どんな病気だったんですか。',
        id: 'Begitu ya. Waktu itu sakit apa?',
      },
      {
        speaker: 'B',
        jp: 'とても高い___2___が出て、おなかも痛かったんです。',
        id: 'Demam saya naik sangat tinggi, dan perut saya juga sakit.',
      },
      {
        speaker: 'A',
        jp: 'それは心配でしたね。今はもう完全に___3___ですか。',
        id: 'Pasti mengkhawatirkan sekali ya. Sekarang sudah benar-benar sehat?',
      },
      {
        speaker: 'B',
        jp: 'はい、おかげさまで今はとても丈夫ですよ。',
        id: 'Ya, syukurlah sekarang tubuh saya sangat kuat dan sehat lho.',
      },
    ],
    answers: ['とき', '熱', '元気'],
    distractors: ['まえ', '水', '病気'],
    exp: '1) 「子供のとき (こどものとき)」 berarti ketika masih kecil. 2) 「高い熱が出る (たかいねつがでる)」 berarti mengalami demam tinggi. 3) 「元気 (げんき)」 berarti sehat/bugar, cocok dengan jawaban B 「とても丈夫ですよ」.',
    level: 'hard',
  },
  {
    title: 'Menjaga Kesehatan Saat Jadwal Kerja Sangat Padat',
    lines: [
      {
        speaker: 'A',
        jp: '今月は仕事がとても忙しくて、全然スポーツができません。',
        id: 'Bulan ini pekerjaan sangat sibuk, jadi saya sama sekali tidak bisa berolahraga.',
      },
      {
        speaker: 'B',
        jp: '大変ですね。でも、少しは体を動かしたほうがいいですよ。',
        id: 'Berat ya. Tetapi, sebaiknya tetap menggerakkan tubuh sedikit lho.',
      },
      {
        speaker: 'A',
        jp: 'そうですね。帰りに一つ前の駅で降りて、うちまで___1___帰ろうかな。',
        id: 'Benar juga. Bagaimana kalau saat pulang saya turun satu stasiun lebih awal, lalu pulang ke rumah dengan berjalan kaki ya.',
      },
      {
        speaker: 'B',
        jp: 'いいアイデアですね！それから、夜はゆっくり___2___に入るといいですよ。',
        id: 'Ide yang bagus ya! Lalu, malam hari berendam santai di bak mandi juga bagus lho.',
      },
      {
        speaker: 'A',
        jp: 'わかりました。___3___を壊さないように気をつけます。',
        id: 'Baiklah. Saya akan berhati-hati agar tidak jatuh sakit.',
      },
      {
        speaker: 'B',
        jp: 'ええ、健康が一番大切ですからね。',
        id: 'Ya, karena kesehatan adalah yang paling penting.',
      },
    ],
    answers: ['歩いて', 'お風呂', '体'],
    distractors: ['泳いで', '病院', '口'],
    exp: '1) 「歩いて帰る (あるいてかえる)」 berarti pulang dengan berjalan kaki. 2) 「お風呂に入る (おふろにはいる)」 berarti berendam di bak mandi. 3) 「体を壊す (からだをこわす)」 adalah ungkapan idiomatis yang berarti jatuh sakit / kesehatan terganggu.',
    level: 'hard',
  },
];
