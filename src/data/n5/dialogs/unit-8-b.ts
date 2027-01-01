import type { QuizDialogRaw } from '@/data/dialogs/types';

export const N5_DIALOGS_UNIT_8_B: QuizDialogRaw[] = [
  // === MEDIUM (8 dialogs) ===
  {
    title: 'Membandingkan Musim Semi dan Musim Gugur',
    lines: [
      {
        speaker: 'A',
        jp: 'たなかさんは はると あきと どちらが すきですか。',
        id: 'Tanaka-san lebih suka musim semi atau musim gugur?',
      },
      {
        speaker: 'B',
        jp: 'わたしは はる___1___ あきの ほうが すきです。',
        id: 'Saya lebih suka musim gugur daripada musim semi.',
      },
      {
        speaker: 'A',
        jp: 'どうしてですか。はるも あたたかくて いいですよ。',
        id: 'Kenapa? Musim semi juga hangat dan bagus, lho.',
      },
      {
        speaker: 'B',
        jp: 'あきは ___2___て、たべものも おいしいですから。',
        id: 'Karena musim gugur sejuk dan makanannya juga enak.',
      },
      {
        speaker: 'A',
        jp: 'なるほど。にほんの きせつで なつと ふゆは どうですか。',
        id: 'Begitu ya. Di antara musim Jepang, bagaimana dengan musim panas dan dingin?',
      },
      {
        speaker: 'B',
        jp: 'ふゆは さむすぎますね。やっぱり あきが ___3___ すきです。',
        id: 'Musim dingin terlalu dingin, ya. Tetap saja musim gugur yang paling saya suka.',
      },
    ],
    answers: ['より', 'すずしく', 'いちばん'],
    distractors: ['から', 'あつく', 'とても'],
    exp: '1) 「より」 digunakan dalam perbandingan bermakna "daripada" (はるより あきの ほうが). 2) 「すずしく」 adalah bentuk sambung (-て) dari 「すずしい」 (sejuk), ciri khas musim gugur. 3) 「いちばん」 berarti "paling" untuk menyatakan pilihan tertinggi.',
    level: 'medium',
  },
  {
    title: 'Rencana Mendaki Gunung di Akhir Pekan',
    lines: [
      {
        speaker: 'A',
        jp: 'こんしゅうの しゅうまつ、いっしょに やまへ ___1___か。',
        id: 'Akhir pekan ini, maukah pergi ke gunung bersama?',
      },
      {
        speaker: 'B',
        jp: 'いいですね！でも、どようびの てんきは どうですか。',
        id: 'Ide bagus! Tapi, bagaimana cuaca hari Sabtu?',
      },
      {
        speaker: 'A',
        jp: 'てんきよほうでは はれです。でも、やまの うえは すこし さむい___2___。',
        id: 'Menurut prakiraan cuaca cerah. Tapi, di puncak gunung mungkin agak dingin.',
      },
      {
        speaker: 'B',
        jp: 'わかりました。じゃあ、あたたかい ふくを もって いきますね。',
        id: 'Baiklah. Kalau begitu, saya akan membawa pakaian hangat.',
      },
      {
        speaker: 'A',
        jp: 'でかける ___3___、えきの まえで おべんとうを かいましょう。',
        id: 'Sebelum berangkat, mari kita beli bekal di depan stasiun.',
      },
      {
        speaker: 'B',
        jp: 'はい、あさ はちじに えきで あいましょう。',
        id: 'Ya, mari kita bertemu di stasiun pukul 8 pagi.',
      },
    ],
    answers: ['いきません', 'でしょう', 'まえに'],
    distractors: ['いきます', 'でした', 'あとで'],
    exp: '1) 「いきませんか」 adalah bentuk ajakan sopan ("maukah pergi?"). 2) 「でしょう」 menyatakan dugaan halus ("mungkin/kira-kira"). 3) 「まえに」 setelah bentuk kamus (でかけるまえに) berarti "sebelum berangkat".',
    level: 'medium',
  },
  {
    title: 'Berenang di Laut Saat Musim Panas',
    lines: [
      {
        speaker: 'A',
        jp: 'きょうは たいようが でて、とても ___1___ですね。',
        id: 'Hari ini matahari bersinar dan sangat panas, ya.',
      },
      {
        speaker: 'B',
        jp: 'ほんとうですね。こんな ひは うみへ いきたいです。',
        id: 'Benar sekali. Di hari seperti ini saya ingin pergi ke laut.',
      },
      {
        speaker: 'A',
        jp: 'さとうさんは うみで ___2___のが すきですか。',
        id: 'Apakah Sato-san suka berenang di laut?',
      },
      {
        speaker: 'B',
        jp: 'はい、だいすきです。まいねん なつやすみに かぞくと いきます。',
        id: 'Ya, sangat suka. Setiap tahun saat libur musim panas saya pergi bersama keluarga.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。ことしの なつは わたしも いっしょに いって ___3___ですか。',
        id: 'Asyik ya. Musim panas tahun ini bolehkah saya juga ikut pergi?',
      },
      {
        speaker: 'B',
        jp: 'もちろんです！たのしみですね。',
        id: 'Tentu saja! Tidak sabar, ya.',
      },
    ],
    answers: ['あつい', 'およぐ', 'もいい'],
    distractors: ['さむい', 'はしる', 'ください'],
    exp: '1) 「あつい」 berarti "panas" (cuaca/udara) saat matahari terik. 2) 「およぐ」 (berenang) dalam bentuk kamus sebelum 「のが すきです」. 3) 「〜てもいいですか」 digunakan untuk meminta izin ("bolehkah...?").',
    level: 'medium',
  },
  {
    title: 'Menonton Film Jepang di Bioskop',
    lines: [
      {
        speaker: 'A',
        jp: 'きのうの よる、えいがかんへ いって にほんの ___1___を みました。',
        id: 'Semalam saya pergi ke bioskop dan menonton film Jepang.',
      },
      {
        speaker: 'B',
        jp: 'へえ、どうでしたか。おもしろかったですか。',
        id: 'Wah, bagaimana? Apakah menarik?',
      },
      {
        speaker: 'A',
        jp: 'はい、とても ___2___です。おんがくも すてきでしたよ。',
        id: 'Ya, sangat menarik. Musiknya juga indah, lho.',
      },
      {
        speaker: 'B',
        jp: 'その えいがの ___3___を きいて みたいです。',
        id: 'Saya ingin mencoba mendengarkan lagu dari film itu.',
      },
      {
        speaker: 'A',
        jp: 'とても きれいな うたですよ。あとで なまえを おしえますね。',
        id: 'Lagunya sangat indah, lho. Nanti saya beri tahu judulnya ya.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。こんしゅうまつ、わたしも みようと おもいます。',
        id: 'Terima kasih. Akhir pekan ini saya juga berniat menontonnya.',
      },
    ],
    answers: ['えいが', 'おもしろかった', 'うた'],
    distractors: ['ほん', 'おもしろい', 'しゃしん'],
    exp: '1) 「えいが」 berarti "film", sesuai konteks bioskop (えいがかん). 2) 「おもしろかった」 adalah bentuk lampau kata sifat-i karena menceritakan film yang sudah ditonton. 3) 「うた」 berarti "lagu", cocok dengan kata kerja 「きく」 (mendengarkan).',
    level: 'medium',
  },
  {
    title: 'Memelihara Anjing dan Kucing di Rumah',
    lines: [
      {
        speaker: 'A',
        jp: 'やまださんの いえに ペットが ___1___か。',
        id: 'Apakah di rumah Yamada-san ada hewan peliharaan?',
      },
      {
        speaker: 'B',
        jp: 'はい、しろい いぬが いっぴき います。',
        id: 'Ya, ada seekor anjing putih.',
      },
      {
        speaker: 'A',
        jp: 'わあ、かわいいですね！まいにち ___2___に つれて いきますか。',
        id: 'Wah, lucunya! Apakah setiap hari diajak jalan-jalan?',
      },
      {
        speaker: 'B',
        jp: 'はい、まいあさ こうえんを あるきます。いぬは こうえんが だいすきです。',
        id: 'Ya, setiap pagi berjalan di taman. Anjing saya sangat suka taman.',
      },
      {
        speaker: 'A',
        jp: 'わたしも ねこを かいたいですが、アパートは ペットが ___3___です。',
        id: 'Saya juga ingin memelihara kucing, tetapi di apartemen tidak boleh ada hewan peliharaan.',
      },
      {
        speaker: 'B',
        jp: 'それは ざんねんですね。こんど うちの いぬと あそびましょう。',
        id: 'Sayang sekali ya. Lain kali mari bermain dengan anjing di rumah saya.',
      },
    ],
    answers: ['います', 'さんぽ', 'だめ'],
    distractors: ['あります', 'りょこう', 'じょうず'],
    exp: '1) 「います」 wajib dipakai untuk keberadaan makhluk hidup termasuk hewan peliharaan (bukan 「あります」). 2) 「さんぽ」 berarti "jalan-jalan santai", cocok dengan aktivitas mengajak anjing ke taman. 3) 「だめ」 berarti "tidak boleh/dilarang".',
    level: 'medium',
  },
  {
    title: 'Persiapan Pesta Ulang Tahun Teman',
    lines: [
      {
        speaker: 'A',
        jp: 'らいしゅうの にちようび、アリさんの たんじょうび___1___を しますね。',
        id: 'Hari Minggu depan kita akan mengadakan pesta ulang tahun Ali-san, ya.',
      },
      {
        speaker: 'B',
        jp: 'はい。わたしが ケーキを ___2___つもりですが、たすけて くれますか。',
        id: 'Ya. Saya berencana membuat kue, maukah membantu saya?',
      },
      {
        speaker: 'A',
        jp: 'もちろんです！くだものや のみものは わたしが かって きます。',
        id: 'Tentu saja! Buah-buahan dan minuman akan saya belikan.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。へやも はなで きれいに しましょう。',
        id: 'Terima kasih. Mari kita hias kamar juga dengan bunga agar cantik.',
      },
      {
        speaker: 'A',
        jp: 'みんなが あつまったら、たのしい うたを ___3___ましょう。',
        id: 'Setelah semuanya berkumpul, mari kita menyanyikan lagu yang ceria.',
      },
      {
        speaker: 'B',
        jp: 'アリさんは きっと よろこびますね！',
        id: 'Ali-san pasti akan senang sekali, ya!',
      },
    ],
    answers: ['パーティー', 'つくる', 'うたい'],
    distractors: ['テスト', 'たべる', 'きき'],
    exp: '1) 「パーティー」 (pesta) melengkapi 「たんじょうびパーティー」 (pesta ulang tahun). 2) 「つくる」 (membuat) dalam bentuk kamus sebelum 「つもりです」. 3) 「うたい」 adalah bentuk masu-stem dari 「うたう」 (bernyanyi) sebelum 「ましょう」.',
    level: 'medium',
  },
  {
    title: 'Melihat Bintang Terang di Langit Malam',
    lines: [
      {
        speaker: 'A',
        jp: 'みて ください！こんやは ___1___が とても きれいですよ。',
        id: 'Lihatlah! Malam ini langitnya sangat indah, lho.',
      },
      {
        speaker: 'B',
        jp: 'ほんとうですね。くもが なくて、___2___が たくさん みえます。',
        id: 'Benar sekali. Tidak ada awan, jadi banyak bintang yang terlihat.',
      },
      {
        speaker: 'A',
        jp: 'まちの なかでは あまり みえませんが、ここは くらいから よく みえますね。',
        id: 'Di dalam kota jarang terlihat, tapi karena di sini gelap jadi terlihat jelas ya.',
      },
      {
        speaker: 'B',
        jp: 'すこし ___3___が つめたく なって きましたね。',
        id: 'Anginnya mulai terasa agak dingin, ya.',
      },
      {
        speaker: 'A',
        jp: 'そうですね。あたたかい おちゃを のみながら みましょうか。',
        id: 'Iya, ya. Bagaimana kalau kita melihatnya sambil minum teh hangat?',
      },
      {
        speaker: 'B',
        jp: 'わあ、いいですね。そう しましょう。',
        id: 'Wah, ide bagus. Ayo kita lakukan itu.',
      },
    ],
    answers: ['そら', 'ほし', 'かぜ'],
    distractors: ['うみ', 'たいよう', 'ゆき'],
    exp: '1) 「そら」 berarti "langit", yang tampak indah di malam hari. 2) 「ほし」 berarti "bintang", terlihat banyak saat malam tak berawan. 3) 「かぜ」 berarti "angin", yang terasa dingin di malam hari.',
    level: 'medium',
  },
  {
    title: 'Berjalan-jalan di Tepi Sungai Saat Berawan',
    lines: [
      {
        speaker: 'A',
        jp: 'きょうは ___1___ですが、あめは ふりませんね。',
        id: 'Hari ini berawan, tapi tidak turun hujan ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、あつく ないので あるきやすいです。___2___の そばを あるきましょう。',
        id: 'Ya, karena tidak panas jadi nyaman untuk berjalan. Mari berjalan di tepi sungai.',
      },
      {
        speaker: 'A',
        jp: 'みて、きに しろい ___3___が いますよ。きれいな こえですね。',
        id: 'Lihat, di pohon ada burung putih, lho. Suaranya indah ya.',
      },
      {
        speaker: 'B',
        jp: 'ほんとうだ！かわの みずも とても きれいですね。',
        id: 'Benar! Air sungainya juga sangat jernih ya.',
      },
      {
        speaker: 'A',
        jp: 'しずかで きもちが いいですね。すこし やすみましょうか。',
        id: 'Tenang dan terasa nyaman ya. Mau istirahat sebentar?',
      },
      {
        speaker: 'B',
        jp: 'はい、あの ベンチに すわりましょう。',
        id: 'Ya, mari duduk di bangku itu.',
      },
    ],
    answers: ['くもり', 'かわ', 'とり'],
    distractors: ['はれ', 'やま', 'さかな'],
    exp: '1) 「くもり」 berarti "berawan", sesuai konteks tidak panas dan tidak hujan. 2) 「かわ」 berarti "sungai", merujuk pada 「かわの みず」 di baris berikutnya. 3) 「とり」 berarti "burung", sesuai konteks bertengger di pohon dan bersuara indah.',
    level: 'medium',
  },

  // === HARD (14 dialogs) ===
  {
    title: 'Pengalaman Melihat Salju untuk Pertama Kali',
    lines: [
      {
        speaker: 'A',
        jp: 'ブディさんは ゆきを みた ことが ___1___か。',
        id: 'Apakah Budi-san pernah melihat salju?',
      },
      {
        speaker: 'B',
        jp: 'はい、きょねんの ふゆ、ほっかいどうで はじめて みました。',
        id: 'Ya, musim dingin tahun lalu saya melihatnya untuk pertama kali di Hokkaido.',
      },
      {
        speaker: 'A',
        jp: 'どうでしたか。ゆきが ___2___ ときは さむかったでしょう。',
        id: 'Bagaimana rasanya? Saat salju turun pasti dingin, kan?',
      },
      {
        speaker: 'B',
        jp: 'とても さむかったですが、まちが まっしろに ___3___ きれいでした。',
        id: 'Sangat dingin, tetapi kotanya menjadi putih bersih dan sangat indah.',
      },
      {
        speaker: 'A',
        jp: 'ほっかいどうで スキーも しましたか。',
        id: 'Apakah di Hokkaido juga bermain ski?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、スキーは むずかしかったので、ゆきだるまを つくりました。',
        id: 'Tidak, karena ski sulit, saya membuat boneka salju.',
      },
    ],
    answers: ['あります', 'ふる', 'なって'],
    distractors: ['います', 'ふく', 'して'],
    exp: '1) Pola 「〜たことがあります」 menyatakan pengalaman ("pernah..."). 2) 「ふる」 (turun) dipakai untuk hujan dan salju (ゆきが ふる). 3) 「なって」 adalah bentuk -て dari 「なる」 (menjadi), menggambarkan perubahan kota menjadi putih bersih.',
    level: 'hard',
  },
  {
    title: 'Memilih Destinasi Wisata Akhir Pekan',
    lines: [
      {
        speaker: 'A',
        jp: 'らいしゅうの やすみに ___1___へ いきたいですね。うみと やまと どちらが いいですか。',
        id: 'Liburan minggu depan ingin pergi berwisata ya. Lebih enak ke laut atau ke gunung?',
      },
      {
        speaker: 'B',
        jp: 'いまは あきですから、うみより やまの ___2___ いいと おもいます。',
        id: 'Karena sekarang musim gugur, saya pikir gunung lebih bagus daripada laut.',
      },
      {
        speaker: 'A',
        jp: 'たしかに、やまは きが あかくて きれいですね。どうやって いきましょうか。',
        id: 'Benar juga, di gunung pepohonan berwarna merah dan indah ya. Bagaimana kita pergi ke sana?',
      },
      {
        speaker: 'B',
        jp: 'でんしゃは じかんが かかりますから、くるまで いった ほうが ___3___ですよ。',
        id: 'Karena kereta memakan waktu lama, lebih cepat pergi dengan mobil, lho.',
      },
      {
        speaker: 'A',
        jp: 'わかりました。じゃあ、ホテルを よやくして おきますね。',
        id: 'Baiklah. Kalau begitu, saya akan memesan hotelnya dulu ya.',
      },
      {
        speaker: 'B',
        jp: 'おねがいします。たのしい りょこうに なりそうですね。',
        id: 'Tolong ya. Sepertinya akan menjadi perjalanan yang menyenangkan.',
      },
    ],
    answers: ['りょこう', 'ほうが', 'はやい'],
    distractors: ['しごと', 'より', 'おそい'],
    exp: '1) 「りょこう」 berarti "wisata/perjalanan". 2) 「〜のほうが」 dipakai untuk memilih salah satu dalam perbandingan ("lebih memilih..."). 3) 「はやい」 (cepat) tepat sebagai alasan memilih mobil dibanding kereta yang lama.',
    level: 'hard',
  },
  {
    title: 'Bermain Gitar dan Bernyanyi Bersama',
    lines: [
      {
        speaker: 'A',
        jp: 'けんじさんの しゅみは なんですか。',
        id: 'Apa hobi Kenji-san?',
      },
      {
        speaker: 'B',
        jp: 'わたしは ギターを ___1___ ことが すきです。',
        id: 'Saya suka bermain gitar.',
      },
      {
        speaker: 'A',
        jp: 'すごいですね！ピアノも ひく ことが ___2___か。',
        id: 'Hebat ya! Apakah bisa bermain piano juga?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、ピアノは できません。ギターだけ すこし できます。',
        id: 'Tidak, saya tidak bisa main piano. Hanya bisa gitar sedikit.',
      },
      {
        speaker: 'A',
        jp: 'わたしは うたが すきです。こんど いっしょに おんがくを ___3___ませんか。',
        id: 'Saya suka menyanyi. Lain kali maukah bermain musik bersama?',
      },
      {
        speaker: 'B',
        jp: 'いいですね！ぜひ いっしょに れんしゅうしましょう。',
        id: 'Ide bagus! Ayo kita berlatih bersama.',
      },
    ],
    answers: ['ひく', 'できます', 'たのしみ'],
    distractors: ['きく', 'あります', 'やすみ'],
    exp: '1) 「ひく」 (memetik/memainkan alat musik berdawai/piano) digunakan untuk gitar. 2) Pola 「〜ことができます」 menyatakan kemampuan ("bisa..."). 3) 「たのしみませんか」 berasal dari 「たのしむ」 (menikmati) dalam bentuk ajakan sopan.',
    level: 'hard',
  },
  {
    title: 'Merawat Tanaman dan Bunga di Kebun',
    lines: [
      {
        speaker: 'A',
        jp: 'にわの ___1___が たくさん さきましたね。とても きれいです。',
        id: 'Bunga di kebun banyak yang mekar ya. Sangat indah.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。まいあさ みずを ___2___ いますから。',
        id: 'Terima kasih. Karena setiap pagi saya menyiraminya dengan air.',
      },
      {
        speaker: 'A',
        jp: 'この おおきい ___3___は なんですか。いい においが しますね。',
        id: 'Pohon besar ini apa? Aromanya harum sekali ya.',
      },
      {
        speaker: 'B',
        jp: 'それは うめの きです。はるに なると、ピンクの はなが さきますよ。',
        id: 'Itu pohon ume (plum Jepang). Saat musim semi tiba, bunga merah muda akan mekar, lho.',
      },
      {
        speaker: 'A',
        jp: 'そうなんですね。あめが ふった ひは みずを あげなくても いいですか。',
        id: 'Oh begitu ya. Saat hari hujan, apakah tidak perlu menyiram air?',
      },
      {
        speaker: 'B',
        jp: 'はい、あめの ひは あげなくても いいですよ。',
        id: 'Ya, saat hari hujan tidak perlu disiram, kok.',
      },
    ],
    answers: ['はな', 'あげて', 'き'],
    distractors: ['くさ', 'のんで', 'いし'],
    exp: '1) 「はな」 (bunga) adalah subjek yang tepat untuk kata kerja 「さく」 (mekar). 2) 「みずを あげる」 adalah ungkapan idiomatis untuk "menyiram tanaman"; bentuk 「あげて います」 menyatakan kebiasaan. 3) 「き」 berarti "pohon", merujuk pada 「うめの き」.',
    level: 'hard',
  },
  {
    title: 'Berpiknik Sambil Mendengarkan Musik di Taman',
    lines: [
      {
        speaker: 'A',
        jp: 'きのうは ___1___で とても あたたかかったですね。どこへ いきましたか。',
        id: 'Kemarin cerah dan sangat hangat ya. Kamu pergi ke mana?',
      },
      {
        speaker: 'B',
        jp: 'ともだちと おおきい こうえんへ いって、ピクニックを しました。',
        id: 'Saya pergi ke taman besar bersama teman dan berpiknik.',
      },
      {
        speaker: 'A',
        jp: 'いいですね！こうえんで なにを しましたか。',
        id: 'Asyik ya! Apa yang kalian lakukan di taman?',
      },
      {
        speaker: 'B',
        jp: 'おんがくを ___2___、おべんとうを たべました。',
        id: 'Kami makan bekal sambil mendengarkan musik.',
      },
      {
        speaker: 'A',
        jp: 'その あとは どう しましたか。',
        id: 'Setelah itu kalian melakukan apa?',
      },
      {
        speaker: 'B',
        jp: 'しゃしんを ___3___、バドミントンを したり しました。とても たのしかったです。',
        id: 'Kami berfoto-foto, bermain bulu tangkis, dan lain-lain. Sangat menyenangkan.',
      },
    ],
    answers: ['はれ', 'ききながら', 'とったり'],
    distractors: ['あめ', 'きいてから', 'とって'],
    exp: '1) 「はれ」 berarti "cerah", cocok dengan cuaca hangat untuk piknik. 2) 「ききながら」 (masu-stem + ながら) menyatakan dua aksi bersamaan ("sambil mendengarkan"). 3) 「とったり」 membentuk pola 「〜たり〜たりします」 untuk menyebutkan beberapa aktivitas.',
    level: 'hard',
  },
  {
    title: 'Perubahan Cuaca Tiba-tiba Saat Berwisata',
    lines: [
      {
        speaker: 'A',
        jp: 'あ、そらが くらく なって きましたね。もうすぐ ___1___が ふりそうですよ。',
        id: 'Ah, langitnya mulai gelap ya. Sepertinya sebentar lagi akan turun hujan, lho.',
      },
      {
        speaker: 'B',
        jp: 'ほんとうですね。___2___も だんだん つよく なって きました。',
        id: 'Benar sekali. Anginnya juga pelan-pelan menjadi kencang.',
      },
      {
        speaker: 'A',
        jp: 'かさを もって いますか。',
        id: 'Apakah kamu membawa payung?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、あさは はれて いた___3___、もって きませんでした。',
        id: 'Tidak, karena pagi tadi cerah, saya tidak membawanya.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、あめが やむ まで あの きっさてんで やすみましょう。',
        id: 'Kalau begitu, mari istirahat di kafe itu sampai hujannya berhenti.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。あつい コーヒーでも のみながら まちましょう。',
        id: 'Iya, ya. Mari menunggu sambil minum kopi panas atau semacamnya.',
      },
    ],
    answers: ['あめ', 'かぜ', 'から'],
    distractors: ['ゆき', 'くも', 'けど'],
    exp: '1) 「あめ」 (hujan) sesuai dengan petunjuk langit gelap dan membawa payung (かさ). 2) 「かぜ」 (angin) berpasangan alami dengan 「つよく なる」 (menjadi kencang). 3) 「から」 menyatakan sebab/alasan ("karena pagi tadi cerah, tidak membawa payung").',
    level: 'hard',
  },
  {
    title: 'Bercerita tentang Konser Musik Akhir Pekan Lalu',
    lines: [
      {
        speaker: 'A',
        jp: 'せんしゅうの どようび、ゆうめいな かしゅの コンサートへ ___1___んです。',
        id: 'Hari Sabtu minggu lalu saya pergi ke konser penyanyi terkenal, lho.',
      },
      {
        speaker: 'B',
        jp: 'わあ、いいですね！どうでしたか。',
        id: 'Wah, asyik ya! Bagaimana konsernya?',
      },
      {
        speaker: 'A',
        jp: 'ひとが おおくて にぎやかでした。どの ___2___も すごく よかったです。',
        id: 'Orangnya banyak dan meriah. Semua lagunya sangat bagus.',
      },
      {
        speaker: 'B',
        jp: 'どのくらい つづきましたか。',
        id: 'Berlangsung berapa lama?',
      },
      {
        speaker: 'A',
        jp: 'さんじかんぐらいでした。さいごに みんなで いっしょに うたって、とても ___3___です。',
        id: 'Sekitar tiga jam. Di akhir kami semua bernyanyi bersama, sangat menyenangkan.',
      },
      {
        speaker: 'B',
        jp: 'うらやましいです。つぎは わたしも チケットを かいたいです。',
        id: 'Iri deh. Berikutnya saya juga ingin membeli tiketnya.',
      },
    ],
    answers: ['いった', 'きょく', 'たのしかった'],
    distractors: ['いく', 'えいが', 'たのしい'],
    exp: '1) 「いった」 (bentuk biasa lampau dari いく) digunakan sebelum 「んです」 untuk menceritakan kejadian lampau. 2) 「きょく」 berarti "lagu/komposisi musik". 3) 「たのしかった」 adalah bentuk lampau kata sifat-i karena konser sudah selesai.',
    level: 'hard',
  },
  {
    title: 'Perbedaan Cuaca antara Jepang dan Indonesia',
    lines: [
      {
        speaker: 'A',
        jp: 'インドネシアと にほんでは、てんきが ずいぶん ちがいますか。',
        id: 'Apakah cuaca di Indonesia dan Jepang sangat berbeda?',
      },
      {
        speaker: 'B',
        jp: 'はい、インドネシアには ふゆが ありません。いちねんじゅう ___1___です。',
        id: 'Ya, di Indonesia tidak ada musim dingin. Sepanjang tahun panas.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、にほんの ___2___は とても さむいでしょう。',
        id: 'Kalau begitu, musim dingin di Jepang pasti sangat dingin ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、じゅういちがつ ごろから だんだん ___3___ なりますね。',
        id: 'Ya, sejak sekitar bulan November pelan-pelan menjadi dingin ya.',
      },
      {
        speaker: 'A',
        jp: 'でも、にほんの なつも むしあついですよ。',
        id: 'Tapi, musim panas di Jepang juga panas dan lembap, lho.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。はちがつは インドネシアより あついと おもいます。',
        id: 'Benar juga. Saya rasa bulan Agustus lebih panas daripada Indonesia.',
      },
    ],
    answers: ['あつい', 'ふゆ', 'さむく'],
    distractors: ['すずしい', 'はる', 'さむい'],
    exp: '1) 「あつい」 (panas) menggambarkan iklim Indonesia sepanjang tahun. 2) 「ふゆ」 berarti "musim dingin". 3) 「さむく」 adalah perubahan kata sifat-i (い→く) sebelum 「なります」 ("menjadi dingin").',
    level: 'hard',
  },
  {
    title: 'Mencari Kafe Tenang untuk Menulis dan Membaca',
    lines: [
      {
        speaker: 'A',
        jp: 'しゅうまつは いつも どんな ことを して すごしますか。',
        id: 'Saat akhir pekan biasanya kamu melakukan apa?',
      },
      {
        speaker: 'B',
        jp: 'こうえんの ちかくの ___1___ きっさてんで ほんを よみます。',
        id: 'Saya membaca buku di kafe yang tenang dekat taman.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。その きっさてんは まどから なにが みえますか。',
        id: 'Enak ya. Dari jendela kafe itu terlihat apa?',
      },
      {
        speaker: 'B',
        jp: 'みどりの きや はなが みえて、とても いい けしきですよ。',
        id: 'Terlihat pepohonan hijau dan bunga, pemandangannya sangat indah, lho.',
      },
      {
        speaker: 'A',
        jp: 'わたしも そこで にっきを ___2___、おんがくを きいたり したいです。',
        id: 'Saya juga ingin menulis buku harian, mendengarkan musik, dan lain-lain di sana.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、つぎの にちようびに ___3___ いきましょうか。',
        id: 'Kalau begitu, bagaimana kalau hari Minggu depan kita pergi bersama?',
      },
    ],
    answers: ['しずかな', 'かいたり', 'いっしょに'],
    distractors: ['にぎやかな', 'かいて', 'ひとりで'],
    exp: '1) 「しずかな」 (kata sifat-な + な) berarti "tenang", cocok untuk kafe membaca buku. 2) 「かいたり」 melengkapi pola 「〜たり〜たり」 ("menulis, mendengarkan, dll."). 3) 「いっしょに」 berarti "bersama-sama".',
    level: 'hard',
  },
  {
    title: 'Mengamati Burung Liar di Hutan Pegunungan',
    lines: [
      {
        speaker: 'A',
        jp: 'しゅうまつに しゃしんを とりに ___1___へ いきました。',
        id: 'Akhir pekan lalu saya pergi ke gunung untuk mengambil foto.',
      },
      {
        speaker: 'B',
        jp: 'なにの しゃしんを とったんですか。',
        id: 'Foto apa yang kamu ambil?',
      },
      {
        speaker: 'A',
        jp: 'もりで ちいさい ___2___の しゃしんを とりました。あおい はねが きれいでしたよ。',
        id: 'Saya memotret burung kecil di hutan. Sayap birunya indah sekali, lho.',
      },
      {
        speaker: 'B',
        jp: 'すごいですね！とぶ のが はやいから、とる のが むずかしいでしょう。',
        id: 'Hebat ya! Karena terbangnya cepat, pasti sulit memotretnya ya.',
      },
      {
        speaker: 'A',
        jp: 'はい、でも きに とまって ___3___ ときに じょうずに とれました。',
        id: 'Ya, tetapi saya berhasil memotretnya dengan baik saat ia sedang bertengger di pohon.',
      },
      {
        speaker: 'B',
        jp: 'ぜひ みたいです！あとで みせて ください。',
        id: 'Saya sangat ingin melihatnya! Nanti tolong perlihatkan ya.',
      },
    ],
    answers: ['やま', 'とり', 'いる'],
    distractors: ['うみ', 'いぬ', 'ある'],
    exp: '1) 「やま」 (gunung) sesuai dengan latar hutan (もり) untuk mengamati burung liar. 2) 「とり」 (burung) sesuai dengan petunjuk sayap (はね) dan terbang (とぶ). 3) 「とまって いる」 memakai 「いる」 (bentuk kamus sebelum ときに) untuk menyatakan keadaan sedang bertengger.',
    level: 'hard',
  },
  {
    title: 'Menyiapkan Pesta Barbekyu di Tepi Pantai',
    lines: [
      {
        speaker: 'A',
        jp: 'こんどの どようび、___1___で バーベキューを しますよ。きませんか。',
        id: 'Sabtu besok kita mau barbekyu di laut/pantai, lho. Mau ikut?',
      },
      {
        speaker: 'B',
        jp: 'わあ、いきたいです！なにを もって いったら いいですか。',
        id: 'Wah, mau sekali! Sebaiknya saya membawa apa?',
      },
      {
        speaker: 'A',
        jp: 'にくと やさいは みんなで じゅんびしますから、のみものを おねがいします。',
        id: 'Daging dan sayuran akan disiapkan bersama, jadi tolong bawa minuman ya.',
      },
      {
        speaker: 'B',
        jp: 'わかりました。スーパーで ジュースを ___2___ いきます。',
        id: 'Baiklah. Saya akan pergi setelah membeli jus di supermarket.',
      },
      {
        speaker: 'A',
        jp: 'ありがとう。いい ___3___に なると いいですね。',
        id: 'Terima kasih. Semoga cuacanya bagus ya.',
      },
      {
        speaker: 'B',
        jp: 'ほんとうですね。あめが ふらないで ほしいです。',
        id: 'Benar sekali. Semoga tidak turun hujan.',
      },
    ],
    answers: ['うみ', 'かってから', 'てんき'],
    distractors: ['へや', 'かうまえに', 'じかん'],
    exp: '1) 「うみ」 (laut/pantai) adalah lokasi acara barbekyu. 2) 「かってから」 (bentuk -て + から) berarti "setelah membeli". 3) 「いい てんきに なる」 berarti "menjadi cuaca yang bagus".',
    level: 'hard',
  },
  {
    title: 'Rekomendasi Film Animasi dan Lagu Temanya',
    lines: [
      {
        speaker: 'A',
        jp: 'にほんの アニメ___1___で おすすめは ありますか。',
        id: 'Apakah ada rekomendasi film animasi Jepang?',
      },
      {
        speaker: 'B',
        jp: 'そうですね。なつの いなかが でて くる えいがが すてきだと ___2___。',
        id: 'Hmm, ya. Saya rasa film yang menampilkan pedesaan musim panas itu sangat bagus.',
      },
      {
        speaker: 'A',
        jp: 'どんな はなしですか。',
        id: 'Ceritanya tentang apa?',
      },
      {
        speaker: 'B',
        jp: 'こどもの ときの ともだちと やまや かわで あそぶ はなしです。えが とても きれいですよ。',
        id: 'Cerita tentang bermain di gunung dan sungai bersama teman masa kecil. Gambarnya sangat indah, lho.',
      },
      {
        speaker: 'A',
        jp: 'それは たのしそうですね。おんがくも いいですか。',
        id: 'Kedengarannya menarik ya. Apakah musiknya juga bagus?',
      },
      {
        speaker: 'B',
        jp: 'はい、さいごに ながれる ___3___が とても ゆうめいです。',
        id: 'Ya, lagu yang diputar di bagian akhir sangat terkenal.',
      },
    ],
    answers: ['えいが', 'おもいます', 'うた'],
    distractors: ['ざっし', 'しります', 'こえ'],
    exp: '1) 「えいが」 melengkapi 「アニメえいが」 (film animasi). 2) 「〜とおもいます」 digunakan untuk menyampaikan pendapat ("saya pikir/rasa..."). 3) 「うた」 (lagu) cocok dengan 「ながれる」 (diputar/mengalun) di akhir film.',
    level: 'hard',
  },
  {
    title: 'Berfoto Daun Gugur di Taman Gunung',
    lines: [
      {
        speaker: 'A',
        jp: 'もう すっかり ___1___に なりましたね。あさばんは さむいです。',
        id: 'Sudah benar-benar masuk musim gugur ya. Pagi dan malam terasa dingin.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。こうえんの きも ___2___ なって きましたよ。',
        id: 'Iya, ya. Pohon-pohon di taman juga sudah mulai berubah merah, lho.',
      },
      {
        speaker: 'A',
        jp: 'ほんとうですか！もみじの しゃしんを とりたいです。',
        id: 'Benarkah! Saya ingin memotret daun maple merah.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、あした いっしょに やまの こうえんへ いきませんか。',
        id: 'Kalau begitu, maukah besok pergi ke taman gunung bersama?',
      },
      {
        speaker: 'A',
        jp: 'いいですね！カメラを わすれない ___3___ きを つけます。',
        id: 'Ide bagus! Saya akan berhati-hati agar tidak lupa membawa kamera.',
      },
      {
        speaker: 'B',
        jp: 'あたたかい ふくも きて くださいね。',
        id: 'Pakailah pakaian hangat juga ya.',
      },
    ],
    answers: ['あき', 'あかく', 'ように'],
    distractors: ['なつ', 'しろく', 'ために'],
    exp: '1) 「あき」 (musim gugur) sesuai dengan konteks pagi/malam dingin dan daun maple (もみじ). 2) 「あかく なって きました」 ("mulai menjadi merah") menggambarkan dedaunan gugur. 3) 「わすれない ように」 berarti "supaya tidak lupa".',
    level: 'hard',
  },
  {
    title: 'Merencanakan Liburan Musim Dingin ke Onsen',
    lines: [
      {
        speaker: 'A',
        jp: 'ふゆやすみは どこへ いく よていですか。',
        id: 'Libur musim dingin berencana pergi ke mana?',
      },
      {
        speaker: 'B',
        jp: 'かぞくと やまの ___1___へ いく つもりです。',
        id: 'Saya berencana pergi ke pemandian air panas (onsen) di gunung bersama keluarga.',
      },
      {
        speaker: 'A',
        jp: 'わあ、いいですね！ゆきを ___2___ おんせんに はいる のは さいこうですね。',
        id: 'Wah, asyik ya! Berendam di onsen sambil melihat salju itu luar biasa ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、わたしも とても たのしみに して います。',
        id: 'Ya, saya juga sangat menantikannya.',
      },
      {
        speaker: 'A',
        jp: 'やまの ほうは ゆきが おおいから、でんしゃで いった ほうが あんぜん___3___ね。',
        id: 'Karena di daerah gunung banyak salju, mungkin lebih aman pergi naik kereta ya.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。しんかんせんと バスで いく ことに しました。',
        id: 'Benar sekali. Kami memutuskan pergi naik Shinkansen dan bus.',
      },
    ],
    answers: ['おんせん', 'みながら', 'でしょう'],
    distractors: ['プール', 'みてから', 'でした'],
    exp: '1) 「おんせん」 berarti "pemandian air panas", destinasi favorit musim dingin di Jepang. 2) 「みながら」 (masu-stem + ながら) berarti "sambil melihat". 3) 「あんぜんでしょう」 (kata sifat-な + でしょう) menyatakan saran/dugaan sopan ("mungkin lebih aman").',
    level: 'hard',
  },
];
