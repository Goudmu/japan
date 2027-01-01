import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_4_A: QuizReadingRaw[] = [
  {
    title: 'Sarapan Roti dan Susu di Pagi Hari',
    titleJp: 'あさの パンと ぎゅうにゅう',
    paragraphs: [
      {
        jp: 'わたしは まいあさ ろくじはんに おきます。かおを あらってから、だいどころへ いきます。あさごはんは いつも パンと たまごを たべます。きょうは パンに バターを つけました。とても あたたかくて おいしかったです。',
        id: 'Saya bangun setiap pagi pukul setengah tujuh. Setelah mencuci muka, saya pergi ke dapur. Untuk sarapan saya selalu makan roti dan telur. Hari ini saya mengoleskan mentega pada roti. Rasanya sangat hangat dan enak.',
      },
      {
        jp: 'のみものは たいてい つめたい ぎゅうにゅうを のみます。でも、きょうは すこし さむかったです。ですから、あたたかい ぎゅうにゅうを のみました。あまい りんごも はんぶん たべました。おなかが いっぱいに なりました。',
        id: 'Untuk minuman, biasanya saya minum susu dingin. Tetapi hari ini agak dingin. Oleh karena itu, saya minum susu hangat. Saya juga makan setengah buah apel yang manis. Perut saya menjadi kenyang.',
      },
      {
        jp: 'ははは まいあさ コーヒーを のみます。ちちは パンではなく、ごはんを たべます。かぞくで すきな あさごはんが ちがいます。でも、みんな いっしょに テーブルで たべます。あさの じかんが だいすきです。',
        id: 'Ibu minum kopi setiap pagi. Ayah bukan makan roti, melainkan makan nasi. Sarapan kesukaan anggota keluarga berbeda-beda. Meskipun begitu, semua orang makan bersama di meja. Saya sangat menyukai waktu pagi.',
      },
    ],
    questions: [
      {
        questionJp: 'きょう、わたしは なにを のみましたか。',
        questionId: 'Hari ini, saya minum apa?',
        options: [
          'つめたい ぎゅうにゅう',
          'あたたかい ぎゅうにゅう',
          'あたたかい コーヒー',
          'つめたい りんごジュース',
        ],
        optionsId: [
          'Susu dingin',
          'Susu hangat',
          'Kopi hangat',
          'Jus apel dingin',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua disebutkan bahwa karena hari ini agak dingin, penulis minum susu hangat (あたたかい ぎゅうにゅうを のみました).',
      },
      {
        questionJp: 'ちちの あさごはんは なんですか。',
        questionId: 'Apa sarapan ayah?',
        options: ['パンと バター', 'りんご', 'ごはん', 'たまごだけ'],
        optionsId: ['Roti dan mentega', 'Apel', 'Nasi', 'Hanya telur'],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis bahwa ayah makan nasi, bukan roti (ちちは パンではなく、ごはんを たべます).',
      },
      {
        questionJp: 'かぞくは どこで あさごはんを たべますか。',
        questionId: 'Di mana keluarga makan sarapan?',
        options: [
          'みんな いっしょに テーブルで たべます。',
          'それぞれ じぶんの へやで たべます。',
          'えきの ちかくの きっさてんで たべます。',
          'にわで たべます。',
        ],
        optionsId: [
          'Semua makan bersama di meja.',
          'Masing-masing makan di kamar sendiri.',
          'Makan di kafe dekat stasiun.',
          'Makan di halaman.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan bahwa meskipun sarapan favorit berbeda, semua makan bersama di meja (みんな いっしょに テーブルで たべます).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Kopi Hangat di Kafe Dekat Stasiun',
    titleJp: 'えきの ちかくの きっさてん',
    paragraphs: [
      {
        jp: 'どようびの ごご、えきの ちかくの きっさてんへ いきました。その みせは ちいさいですが、とても しずかです。わたしは まどの ちかくの せきに すわりました。てんいんさんが すぐに みずを もって きました。メニューを みて、なにを たのむか かんがえました。',
        id: 'Pada Sabtu sore, saya pergi ke kafe dekat stasiun. Toko itu kecil, tetapi sangat tenang. Saya duduk di kursi dekat jendela. Pelayan segera membawakan air. Sambil melihat menu, saya memikirkan apa yang akan dipesan.',
      },
      {
        jp: 'わたしは あつい コーヒーと チーズケーキを たのみました。コーヒーは すこし にがいので、さとうと ミルクを いれました。ケーキは とても あまくて おいしかったです。ちいさい フォークで ゆっくり たべました。みせの なかで いい おんがくが なっていました。',
        id: 'Saya memesan kopi panas dan kue keju. Karena kopinya agak pahit, saya menambahkan gula dan susu. Kuenya sangat manis dan enak. Saya memakannya perlahan dengan garpu kecil. Di dalam toko terdengar musik yang bagus.',
      },
      {
        jp: 'いちじかんぐらい ほんを よみながら やすみました。コーヒーは よんひゃくえんで、ケーキは ごひゃくえんでした。ぜんぶで きゅうひゃくえん はらいました。てんいんさんは とても しんせつでした。また らいしゅうも いきたいです。',
        id: 'Saya beristirahat sekitar satu jam sambil membaca buku. Kopinya 400 yen dan kuenya 500 yen. Totalnya saya membayar 900 yen. Pelayannya sangat ramah. Minggu depan saya ingin pergi ke sana lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは コーヒーに なにを いれましたか。',
        questionId: 'Saya memasukkan apa ke dalam kopi?',
        options: [
          'みずと こおり',
          'レモンだけ',
          'ミルクだけ',
          'さとうと ミルク',
        ],
        optionsId: [
          'Air dan es',
          'Hanya lemon',
          'Hanya susu',
          'Gula dan susu',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua dijelaskan bahwa karena kopinya agak pahit, penulis menambahkan gula dan susu (さとうと ミルクを いれました).',
      },
      {
        questionJp: 'わたしは なにで ケーキを たべましたか。',
        questionId: 'Dengan apa saya makan kue?',
        options: [
          'ちいさい フォーク',
          'おおきい スプーン',
          'はし',
          'ナイフだけ',
        ],
        optionsId: [
          'Garpu kecil',
          'Sendok besar',
          'Sumpit',
          'Hanya pisau',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua disebutkan penulis memakan kue perlahan menggunakan garpu kecil (ちいさい フォークで ゆっくり たべました).',
      },
      {
        questionJp: 'ぜんぶで いくら はらいましたか。',
        questionId: 'Totalnya membayar berapa?',
        options: [
          'よんひゃくえん',
          'ごひゃくえん',
          'きゅうひゃくえん',
          'せんえん',
        ],
        optionsId: ['400 yen', '500 yen', '900 yen', '1.000 yen'],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis kopi 400 yen, kue 500 yen, dan total yang dibayar adalah 900 yen (ぜんぶで きゅうひゃくえん はらいました).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Memasak Nasi Goreng di Dapur',
    titleJp: 'だいどころで チャーハンを つくりました',
    paragraphs: [
      {
        jp: 'きのうの ひる、はじめて じぶんで チャーハンを つくりました。れいぞうこに ごはんと たまごと にくが ありました。やさいも すこし あったので、ぜんぶ つかいました。まず、にくと やさいを ちいさく きりました。それから、フライパンを あたためました。',
        id: 'Kemarin siang, untuk pertama kalinya saya membuat nasi goreng sendiri. Di kulkas ada nasi, telur, dan daging. Karena ada sedikit sayur juga, saya memakai semuanya. Pertama, saya memotong kecil-kecil daging dan sayur. Setelah itu, saya memanaskan wajan.',
      },
      {
        jp: 'たまごと ごはんを いれて、よく まぜました。しおと こしょうを すこし いれました。だいどころに とても いい においが ひろがりました。おさらを ふたつ だして、チャーハンを のせました。いもうとの ぶんも つくりました。',
        id: 'Saya memasukkan telur dan nasi, lalu mengaduknya dengan baik. Saya menambahkan sedikit garam dan merica. Aroma yang sangat sedap menyebar di dapur. Saya mengeluarkan dua piring dan menaruh nasi goreng di atasnya. Saya juga membuatkan porsi untuk adik perempuan saya.',
      },
      {
        jp: 'いもうとと いっしょに スプーンで たべました。いもうとは「とても おいしいね」と いいました。わたしは うれしく なりました。つぎは やさいスープも つくって みたいです。りょうりは とても たのしいです。',
        id: 'Saya makan bersama adik perempuan dengan sendok. Adik perempuan berkata, "Enak sekali, ya." Saya menjadi senang. Berikutnya saya ingin mencoba membuat sup sayur juga. Memasak itu sangat menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'きのうの ひる、なにを つくりましたか。',
        questionId: 'Kemarin siang, membuat apa?',
        options: ['チャーハン', 'やさいスープ', 'カレー', 'ラーメン'],
        optionsId: ['Nasi goreng', 'Sup sayur', 'Kari', 'Ramen'],
        answerIdx: 0,
        exp: 'Pada paragraf pertama tertulis bahwa kemarin siang penulis pertama kali membuat nasi goreng sendiri (はじめて じぶんで チャーハンを つくりました).',
      },
      {
        questionJp: 'だれと いっしょに たべましたか。',
        questionId: 'Makan bersama siapa?',
        options: ['はは', 'ちち', 'ともだち', 'いもうと'],
        optionsId: ['Ibu', 'Ayah', 'Teman', 'Adik perempuan'],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga disebutkan penulis makan bersama adik perempuannya menggunakan sendok (いもうとと いっしょに スプーンで たべました).',
      },
      {
        questionJp: 'つぎは なにを つくって みたいですか。',
        questionId: 'Berikutnya ingin mencoba membuat apa?',
        options: ['ケーキ', 'やさいスープ', 'パン', 'さかなの りょうり'],
        optionsId: ['Kue', 'Sup sayur', 'Roti', 'Masakan ikan'],
        answerIdx: 1,
        exp: 'Di paragraf ketiga penulis mengatakan berikutnya ingin mencoba membuat sup sayur (つぎは やさいスープも つくって みたいです).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Makan Malam Ikan Bakar Bersama Keluarga',
    titleJp: 'かぞくの ばんごはん',
    paragraphs: [
      {
        jp: 'きょうの ばんごはんは さかなでした。ははが ゆうがたに さかなやで あたらしい さかなを かいました。だいどころで さかなを やいて、ごはんも たきました。テーブルの うえに さかなと ごはんと みそしるが ならびました。やさいの サラダも ありました。',
        id: 'Makan malam hari ini adalah ikan. Ibu membeli ikan segar di toko ikan pada sore hari. Di dapur ibu membakar ikan dan juga menanak nasi. Di atas meja tersusun ikan, nasi, dan sup miso. Ada juga salad sayur.',
      },
      {
        jp: 'しちじに かぞく みんなで「いただきます」と いいました。わたしは はしで さかなを たべました。あたたかい ごはんと よく あいました。みそしるも あつくて おいしかったです。おとうとは ごはんを 二はい たべました。',
        id: 'Pada pukul tujuh, seluruh keluarga mengucapkan "Itadakimasu". Saya makan ikan dengan sumpit. Rasanya sangat cocok dengan nasi hangat. Sup misonya juga panas dan enak. Adik laki-laki saya makan dua mangkuk nasi.',
      },
      {
        jp: 'しょくじの あとで、あたたかい おちゃを のみました。それから、あまい みかんを ひとつずつ たべました。ちちと わたしで おさらと はしを あらいました。ははは「ありがとう」と いいました。たのしい ばんごはんでした。',
        id: 'Setelah makan, kami minum teh hijau hangat. Lalu kami makan jeruk manis satu per satu. Ayah dan saya mencuci piring dan sumpit. Ibu berkata, "Terima kasih." Itu adalah makan malam yang menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'ははは どこで さかなを かいましたか。',
        questionId: 'Di mana ibu membeli ikan?',
        options: ['スーパー', 'コンビニ', 'さかなや', 'デパート'],
        optionsId: ['Supermarket', 'Minimarket', 'Toko ikan', 'Department store'],
        answerIdx: 2,
        exp: 'Pada paragraf pertama tertulis bahwa ibu membeli ikan segar di toko ikan pada sore hari (ゆうがたに さかなやで あたらしい さかなを かいました).',
      },
      {
        questionJp: 'おとうとは ごはんを なんばい たべましたか。',
        questionId: 'Adik laki-laki makan berapa mangkuk nasi?',
        options: ['いっぱい', 'にはい', 'さんばい', 'たべませんでした'],
        optionsId: ['Satu mangkuk', 'Dua mangkuk', 'Tiga mangkuk', 'Tidak makan'],
        answerIdx: 1,
        exp: 'Pada paragraf kedua disebutkan adik laki-laki makan dua mangkuk nasi (おとうとは ごはんを 二はい たべました).',
      },
      {
        questionJp: 'しょくじの あとで、だれが おさらを あらいましたか。',
        questionId: 'Setelah makan, siapa yang mencuci piring?',
        options: [
          'ははだけ',
          'おとうとと はは',
          'わたしだけ',
          'ちちと わたし',
        ],
        optionsId: [
          'Hanya ibu',
          'Adik laki-laki dan ibu',
          'Hanya saya',
          'Ayah dan saya',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga disebutkan ayah dan penulis yang mencuci piring dan sumpit (ちちと わたしで おさらと はしを あらいました).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Kari Pedas di Restoran Baru',
    titleJp: 'あたらしい レストランの カレー',
    paragraphs: [
      {
        jp: 'せんしゅう、まちに あたらしい レストランが できました。きょう、ともだちの たなかさんと ひるごはんを たべに いきました。みせの なかは ひろくて きれいでした。わたしたちは カレーライスを たのみました。サラダも ふたつ たのみました。',
        id: 'Minggu lalu, sebuah restoran baru dibuka di kota. Hari ini, saya pergi makan siang ke sana bersama teman saya, Tanaka. Bagian dalam restoran luas dan bersih. Kami memesan nasi kari. Kami juga memesan dua porsi salad.',
      },
      {
        jp: 'わたしは からい カレーを たのみました。たなかさんは あまい カレーに しました。カレーの なかに おおきい にくと やさいが はいっていました。わたしは スプーンで ひとくち たべました。とても からかったですが、おいしかったです。',
        id: 'Saya memesan kari pedas. Tanaka memilih kari manis. Di dalam kari terdapat potongan besar daging dan sayur. Saya makan satu suap dengan sendok. Rasanya sangat pedas, tetapi enak.',
      },
      {
        jp: 'からかったので、つめたい みずを さんばい のみました。たなかさんは「ぼくの カレーも おいしいよ」と いいました。サラダは フォークで ぜんぶ たべました。ねだんも やすかったです。つぎは べつの りょうりも たべて みたいです。',
        id: 'Karena pedas, saya minum tiga gelas air dingin. Tanaka berkata, "Kariku juga enak, lho." Kami menghabiskan salad dengan garpu. Harganya juga murah. Berikutnya saya ingin mencoba masakan lain juga.',
      },
    ],
    questions: [
      {
        questionJp: 'たなかさんは どんな カレーを たのみましたか。',
        questionId: 'Tanaka memesan kari yang seperti apa?',
        options: [
          'とても からい カレー',
          'あまい カレー',
          'やさいだけの カレー',
          'さかなの カレー',
        ],
        optionsId: [
          'Kari yang sangat pedas',
          'Kari manis',
          'Kari sayur saja',
          'Kari ikan',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua dijelaskan bahwa penulis memesan kari pedas, sedangkan Tanaka memilih kari manis (たなかさんは あまい カレーに しました).',
      },
      {
        questionJp: 'どうして つめたい みずを さんばい のみましたか。',
        questionId: 'Mengapa saya minum tiga gelas air dingin?',
        options: [
          'カレーが からかったからです。',
          'みせの なかが あつかったからです。',
          'たくさん あるいたからです。',
          'サラダが しょっぱかったからです。',
        ],
        optionsId: [
          'Karena karinya pedas.',
          'Karena di dalam restoran panas.',
          'Karena banyak berjalan.',
          'Karena saladnya asin.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis bahwa karena pedas, penulis minum tiga gelas air dingin (からかったので、つめたい みずを さんばい のみました).',
      },
      {
        questionJp: 'レストランは どうでしたか。',
        questionId: 'Bagaimana restorannya?',
        options: [
          'せまくて たかかったです。',
          'ふるくて きたなかったです。',
          'ひろくて きれいで、ねだんも やすかったです。',
          'ひろかったですが、ねだんが たかかったです。',
        ],
        optionsId: [
          'Sempit dan mahal.',
          'Tua dan kotor.',
          'Luas, bersih, dan harganya juga murah.',
          'Luas, tetapi harganya mahal.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebut restoran luas dan bersih (ひろくて きれいでした) dan paragraf ketiga menyebut harganya murah (ねだんも やすかったです).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Jus Buah Segar di Hari Panas',
    titleJp: 'あつい ひの くだもの ジュース',
    paragraphs: [
      {
        jp: 'きょうは てんきが よくて、とても あつい ひでした。わたしは そとで さんぽを して、いえに かえりました。のどが かわいたので、つめたい のみものが ほしかったです。れいぞうこを あけたら、くだものが たくさん ありました。りんご、バナナ、オレンジが ありました。',
        id: 'Hari ini cuacanya cerah dan sangat panas. Saya berjalan-jalan di luar lalu pulang ke rumah. Karena haus, saya menginginkan minuman dingin. Saat membuka kulkas, ada banyak buah-buahan. Ada apel, pisang, dan jeruk.',
      },
      {
        jp: 'わたしは じぶんで くだもの ジュースを つくる ことに しました。まず、バナナと りんごを きりました。つぎに、オレンジと ぎゅうにゅうも いっしょに いれました。こおりも すこし いれました。きかいで まぜて、コップに いれました。',
        id: 'Saya memutuskan untuk membuat jus buah sendiri. Pertama, saya memotong pisang dan apel. Berikutnya, saya juga memasukkan jeruk dan susu bersama-sama. Saya memasukkan sedikit es juga. Setelah diaduk dengan blender, saya menuangkannya ke gelas.',
      },
      {
        jp: 'できた ジュースは つめたくて あまかったです。ひとくち のんで、「おいしい」と いいました。あねにも いっぱい あげました。あねは「バナナと りんごの あじが するね」と よろこびました。あつい ひには くだもの ジュースが いちばんです。',
        id: 'Jus yang sudah jadi terasa dingin dan manis. Setelah minum seteguk, saya berkata, "Enak." Saya juga memberi segelas kepada kakak perempuan saya. Kakak perempuan senang dan berkata, "Terasa rasa pisang dan apelnya, ya." Di hari panas, jus buah adalah yang terbaik.',
      },
    ],
    questions: [
      {
        questionJp: 'れいぞうこに どの くだものが ありましたか。',
        questionId: 'Buah apa saja yang ada di dalam kulkas?',
        options: [
          'いちごと ぶどう',
          'りんごだけ',
          'バナナと みかんだけ',
          'りんご、バナナ、オレンジ',
        ],
        optionsId: [
          'Stroberi dan anggur',
          'Hanya apel',
          'Hanya pisang dan jeruk mikan',
          'Apel, pisang, dan jeruk',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf pertama tertulis bahwa di dalam kulkas ada apel, pisang, dan jeruk (りんご、バナナ、オレンジが ありました).',
      },
      {
        questionJp: 'ジュースの なかに、くだものと こおりの ほかに なにを いれましたか。',
        questionId: 'Selain buah dan es, apa yang dimasukkan ke dalam jus?',
        options: ['みず', 'おちゃ', 'ぎゅうにゅう', 'コーヒー'],
        optionsId: ['Air', 'Teh', 'Susu', 'Kopi'],
        answerIdx: 2,
        exp: 'Pada paragraf kedua disebutkan penulis juga memasukkan susu bersama buah-buahan (オレンジと ぎゅうにゅうも いっしょに いれました).',
      },
      {
        questionJp: 'だれに ジュースを いっぱい あげましたか。',
        questionId: 'Kepada siapa saya memberikan segelas jus?',
        options: ['あね', 'はは', 'おとうと', 'ともだち'],
        optionsId: [
          'Kakak perempuan',
          'Ibu',
          'Adik laki-laki',
          'Teman',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis penulis memberikan segelas kepada kakak perempuannya (あねにも いっぱい あげました).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Belanja Bahan Makanan di Supermarket',
    titleJp: 'スーパーでの かいもの',
    paragraphs: [
      {
        jp: 'にちようびの ごぜん、ははと スーパーへ かいものに いきました。こんしゅうの りょうりの ざいりょうを かいます。スーパーは ひとが おおくて にぎやかでした。まず、やさいの うりばで トマトと たまねぎを かいました。どちらも とても やすかったです。',
        id: 'Pada Minggu pagi, saya pergi berbelanja ke supermarket bersama ibu. Kami membeli bahan masakan untuk minggu ini. Supermarket ramai dengan banyak orang. Pertama, di bagian sayur kami membeli tomat dan bawang bombai. Keduanya sangat murah.',
      },
      {
        jp: 'つぎに、にくと たまごを かいました。たまごは じゅっこ はいった はこを えらびました。わたしは パンが すきなので、しろい パンも かいました。それから、ぎゅうにゅうと オレンジジュースを かごに いれました。かごが すこし おもく なりました。',
        id: 'Berikutnya, kami membeli daging dan telur. Untuk telur, kami memilih kotak berisi sepuluh butir. Karena saya suka roti, kami juga membeli roti putih. Setelah itu, kami memasukkan susu dan jus jeruk ke keranjang. Keranjangnya menjadi agak berat.',
      },
      {
        jp: 'さいごに、あまい いちごを みつけました。ははが「きょうの デザートに しよう」と いって、かいました。おかねを はらって、ふたりで ふくろを もって かえりました。いえに ついて すぐ、れいぞうこに しまいました。きょうの ばんごはんが たのしみです。',
        id: 'Terakhir, kami menemukan stroberi yang manis. Ibu berkata, "Mari kita jadikan pencuci mulut hari ini," lalu membelinya. Setelah membayar, kami berdua membawa kantong belanjaan pulang. Begitu sampai di rumah, kami segera menyimpannya di kulkas. Saya menantikan makan malam hari ini.',
      },
    ],
    questions: [
      {
        questionJp: 'やさいの うりばで なにを かいましたか。',
        questionId: 'Apa yang dibeli di bagian sayur?',
        options: [
          'トマトと たまねぎ',
          'りんごと バナナ',
          'にくと たまご',
          'パンと ぎゅうにゅう',
        ],
        optionsId: [
          'Tomat dan bawang bombai',
          'Apel dan pisang',
          'Daging dan telur',
          'Roti dan susu',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama disebutkan di bagian sayur mereka membeli tomat dan bawang bombai (トマトと たまねぎを かいました).',
      },
      {
        questionJp: 'たまごは なんこ かいましたか。',
        questionId: 'Berapa butir telur yang dibeli?',
        options: ['ろっこ', 'じゅっこ', 'ごこ', 'はっこ'],
        optionsId: ['6 butir', '10 butir', '5 butir', '8 butir'],
        answerIdx: 1,
        exp: 'Pada paragraf kedua tertulis mereka memilih kotak berisi sepuluh butir telur (たまごは じゅっこ はいった はこを えらびました).',
      },
      {
        questionJp: 'きょうの デザートは なんですか。',
        questionId: 'Apa pencuci mulut hari ini?',
        options: ['ケーキ', 'アイスクリーム', 'みかん', 'いちご'],
        optionsId: ['Kue', 'Es krim', 'Jeruk mikan', 'Stroberi'],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga ibu membeli stroberi sambil berkata akan menjadikannya pencuci mulut hari ini (きょうの デザートに しよう).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Ramen Hangat di Hari Hujan',
    titleJp: 'あめの ひの あつい ラーメン',
    paragraphs: [
      {
        jp: 'きょうは あさから つめたい あめが ふっています。とても さむいので、ひるごはんに あつい ラーメンを たべたいと おもいました。がっこうの ちかくに ゆうめいな ラーメンやが あります。じゅうにじに ひとりで その みせへ いきました。みせの なかは あたたかかったです。',
        id: 'Hari ini sejak pagi turun hujan yang dingin. Karena sangat dingin, saya berpikir ingin makan ramen panas untuk makan siang. Di dekat sekolah ada kedai ramen yang terkenal. Pada pukul dua belas saya pergi sendirian ke kedai itu. Bagian dalam kedai terasa hangat.',
      },
      {
        jp: 'わたしは しょうゆラーメンと たまごを たのみました。ごふんぐらいで ラーメンが きました。スープが とても あつくて、いい においが しました。うえに にくと ねぎと たまごが のっていました。はしと れんげで ゆっくり たべました。',
        id: 'Saya memesan ramen shoyu dan telur. Sekitar lima menit kemudian ramennya datang. Kuahnya sangat panas dan beraroma sedap. Di atasnya ada daging, daun bawang, dan telur. Saya memakannya perlahan dengan sumpit dan sendok kuah.',
      },
      {
        jp: 'あつい スープを のんで、からだが あたたかく なりました。つめたい みずも いっぱい のみました。ラーメンは ぜんぶ たべました。とても おいしくて、まんぞくしました。さむい ひの ラーメンは ほんとうに おいしいですね。',
        id: 'Setelah minum kuah yang panas, badan saya menjadi hangat. Saya juga minum segelas air dingin. Saya menghabiskan seluruh ramennya. Rasanya sangat enak dan saya merasa puas. Ramen di hari dingin memang sungguh enak, ya.',
      },
    ],
    questions: [
      {
        questionJp: 'ラーメンやは どこに ありますか。',
        questionId: 'Di mana letak kedai ramen?',
        options: [
          'いえの となり',
          'えきの なか',
          'がっこうの ちかく',
          'こうえんの まえ',
        ],
        optionsId: [
          'Di sebelah rumah',
          'Di dalam stasiun',
          'Di dekat sekolah',
          'Di depan taman',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama disebutkan ada kedai ramen terkenal di dekat sekolah (がっこうの ちかくに ゆうめいな ラーメンやが あります).',
      },
      {
        questionJp: 'ラーメンの うえに なにが のっていましたか。',
        questionId: 'Apa yang ada di atas ramen?',
        options: [
          'さかなと トマト',
          'にくだけ',
          'チーズと パン',
          'にくと ねぎと たまご',
        ],
        optionsId: [
          'Ikan dan tomat',
          'Hanya daging',
          'Keju dan roti',
          'Daging, daun bawang, dan telur',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua tertulis di atas ramen ada daging, daun bawang, dan telur (うえに にくと ねぎと たまごが のっていました).',
      },
      {
        questionJp: 'わたしは だれと ラーメンやへ いきましたか。',
        questionId: 'Saya pergi ke kedai ramen bersama siapa?',
        options: [
          'ともだちと いきました。',
          'ひとりで いきました。',
          'かぞくと いきました。',
          'せんせいと いきました。',
        ],
        optionsId: [
          'Pergi bersama teman.',
          'Pergi sendirian.',
          'Pergi bersama keluarga.',
          'Pergi bersama guru.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama jelas tertulis bahwa pada pukul 12 penulis pergi sendirian ke kedai itu (じゅうにじに ひとりで その みせへ いきました).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Es Krim Manis Setelah Sekolah',
    titleJp: 'がっこうの あとの アイスクリーム',
    paragraphs: [
      {
        jp: 'きょうは がっこうが よじに おわりました。ともだちの ゆきさんと いっしょに かえりました。とちゅうで あたらしい おかしの みせを みつけました。みせの まえに アイスクリームの しゃしんが ありました。わたしたちは はいって みる ことに しました。',
        id: 'Hari ini sekolah selesai pada pukul empat. Saya pulang bersama teman saya, Yuki. Di tengah jalan kami menemukan toko jajanan baru. Di depan toko ada foto es krim. Kami memutuskan untuk mencoba masuk.',
      },
      {
        jp: 'みせには いろいろな あじの アイスクリームが ありました。わたしは チョコレートを えらびました。ゆきさんは いちごと バニラを たのみました。ふたつで ろっぴゃくえんでした。わたしたちは みせの そとの ベンチに すわりました。',
        id: 'Di toko ada berbagai rasa es krim. Saya memilih cokelat. Yuki memesan stroberi dan vanila. Untuk dua porsi harganya 600 yen. Kami duduk di bangku di luar toko.',
      },
      {
        jp: 'アイスクリームは つめたくて、とても あまかったです。ゆきさんの いちごの アイスクリームも すこし もらいました。さっぱりして おいしかったです。ふたりで たのしく はなしながら たべました。また つぎの きんようびにも きたいです。',
        id: 'Es krimnya dingin dan sangat manis. Saya juga diberi sedikit es krim stroberi milik Yuki. Rasanya segar dan enak. Kami makan sambil mengobrol dengan gembira. Kami ingin datang lagi pada hari Jumat berikutnya.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは なにの あじの アイスクリームを えらびましたか。',
        questionId: 'Saya memilih es krim rasa apa?',
        options: ['いちご', 'チョコレート', 'バニラ', 'まっちゃ'],
        optionsId: ['Stroberi', 'Cokelat', 'Vanila', 'Matcha'],
        answerIdx: 1,
        exp: 'Pada paragraf kedua disebutkan penulis memilih rasa cokelat (わたしは チョコレートを えらびました).',
      },
      {
        questionJp: 'どこで アイスクリームを たべましたか。',
        questionId: 'Di mana mereka makan es krim?',
        options: [
          'がっこうの きょうしつ',
          'みせの なかの テーブル',
          'みせの そとの ベンチ',
          'ゆきさんの いえ',
        ],
        optionsId: [
          'Ruang kelas sekolah',
          'Meja di dalam toko',
          'Bangku di luar toko',
          'Rumah Yuki',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua tertulis mereka duduk di bangku di luar toko (みせの そとの ベンチに すわりました).',
      },
      {
        questionJp: 'アイスクリームは ふたつで いくらでしたか。',
        questionId: 'Berapa harga dua es krim itu?',
        options: [
          'さんびゃくえん',
          'よんひゃくえん',
          'ごひゃくえん',
          'ろっぴゃくえん',
        ],
        optionsId: ['300 yen', '400 yen', '500 yen', '600 yen'],
        answerIdx: 3,
        exp: 'Pada paragraf kedua disebutkan harganya 600 yen untuk dua porsi (ふたつで ろっぴゃくえんでした).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Pesan Ibu tentang Makan Malam',
    titleJp: 'ははからの メッセージ',
    paragraphs: [
      {
        jp: 'きょう、いえに かえると、テーブルの うえに ははの メモが ありました。「けんたへ。きょうは しごとで かえるのが おそく なります。ばんごはんは もう つくりました。れいぞうこの なかに にくと やさいの りょうりが あります。さきに たべて くださいね。」',
        id: 'Hari ini, saat saya pulang ke rumah, di atas meja ada memo dari ibu. "Untuk Kenta. Hari ini saya pulang terlambat karena pekerjaan. Makan malam sudah saya buat. Di dalam kulkas ada masakan daging dan sayur. Makanlah duluan, ya."',
      },
      {
        jp: 'メモには つづきが ありました。「ごはんと スープは だいどころに あります。スープは つめたいので、のむ まえに あたためて ください。りんごも きって、おさらに いれて あります。おちゃも れいぞうこに ありますよ。」',
        id: 'Memo itu masih ada lanjutannya. "Nasi dan sup ada di dapur. Karena supnya dingin, tolong hangatkan sebelum diminum. Apel juga sudah dipotong dan ditaruh di piring. Teh juga ada di kulkas, lho."',
      },
      {
        jp: 'わたしは メモを よんで、すぐに てを あらいました。スープを あたためて、テーブルに ならべました。ははの りょうりは いつも とても おいしいです。たべおわってから、じぶんで おさらを あらいました。ははが かえる まえに、あたたかい おちゃを いれて おきました。',
        id: 'Setelah membaca memo, saya segera mencuci tangan. Saya menghangatkan sup dan menatanya di meja. Masakan ibu selalu sangat enak. Setelah selesai makan, saya mencuci piring sendiri. Sebelum ibu pulang, saya sudah menyeduhkan teh hangat.',
      },
    ],
    questions: [
      {
        questionJp: 'ははは どうして きょう かえるのが おそく なりますか。',
        questionId: 'Mengapa ibu hari ini pulang terlambat?',
        options: [
          'しごとが あるからです。',
          'かいものに いくからです。',
          'ともだちと しょくじを するからです。',
          'びょういんへ いくからです。',
        ],
        optionsId: [
          'Karena ada pekerjaan.',
          'Karena pergi berbelanja.',
          'Karena makan bersama teman.',
          'Karena pergi ke rumah sakit.',
        ],
        answerIdx: 0,
        exp: 'Dalam memo pada paragraf pertama ibu menulis bahwa ia pulang terlambat karena pekerjaan (きょうは しごとで かえるのが おそく なります).',
      },
      {
        questionJp: 'のむ まえに あたためる ものは なんですか。',
        questionId: 'Apa yang harus dihangatkan sebelum diminum?',
        options: ['おちゃ', 'ぎゅうにゅう', 'ジュース', 'スープ'],
        optionsId: ['Teh', 'Susu', 'Jus', 'Sup'],
        answerIdx: 3,
        exp: 'Pada paragraf kedua ibu menulis bahwa karena supnya dingin, tolong hangatkan sebelum diminum (スープは つめたいので、のむ まえに あたためて ください).',
      },
      {
        questionJp: 'けんたさんは たべおわってから なにを しましたか。',
        questionId: 'Apa yang dilakukan Kenta setelah selesai makan?',
        options: [
          'すぐ ねました。',
          'スーパーへ いきました。',
          'おさらを あらって、あたたかい おちゃを いれました。',
          'あたらしい スープを つくりました。',
        ],
        optionsId: [
          'Segera tidur.',
          'Pergi ke supermarket.',
          'Mencuci piring dan menyeduhkan teh hangat.',
          'Membuat sup baru.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga disebutkan Kenta mencuci piring sendiri dan menyeduhkan teh hangat sebelum ibu pulang (おさらを あらいました... あたたかい おちゃを いれて おきました).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Belajar Memakai Sumpit di Rumah Teman',
    titleJp: 'ともだちの いえで はしを つかいました',
    paragraphs: [
      {
        jp: 'きのう、にほんじんの ともだちの いえへ あそびに いきました。ともだちの おかあさんが にほんりょうりを つくって くれました。テーブルに てんぷらと ごはんと みそしるが ありました。わたしは いままで はしを あまり つかった ことが ありませんでした。いつも スプーンと フォークで たべます。',
        id: 'Kemarin, saya pergi bermain ke rumah teman orang Jepang. Ibu teman saya membuatkan masakan Jepang untuk kami. Di meja ada tempura, nasi, dan sup miso. Sampai sekarang saya belum terlalu sering memakai sumpit. Biasanya saya makan dengan sendok dan garpu.',
      },
      {
        jp: 'ともだちが やさしく はしの もちかたを おしえて くれました。「こう やって もつんだよ」と いいました。はじめは すこし むずかしかったです。でも、なんかいも れんしゅうして、てんぷらを つかむ ことが できました。ともだちと おかあさんが はくしゅして くれました。',
        id: 'Teman saya mengajari cara memegang sumpit dengan ramah. Ia berkata, "Memegangnya seperti ini, lho." Awalnya agak sulit. Namun, setelah berlatih berkali-kali, saya bisa menjepit tempura. Teman saya dan ibunya bertepuk tangan untuk saya.',
      },
      {
        jp: 'てんぷらは さくさくして とても おいしかったです。やさいの てんぷらも えびの てんぷらも たべました。はしで たべるのは たのしかったです。かえりに、ともだちの おかあさんが きれいな はしを くれました。あしたから じぶんの いえでも つかいたいです。',
        id: 'Tempuranya renyah dan sangat enak. Saya makan tempura sayur maupun tempura udang. Makan dengan sumpit ternyata menyenangkan. Saat pulang, ibu teman saya memberi saya sumpit yang cantik. Mulai besok saya ingin memakainya di rumah sendiri juga.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは いつも なにで ごはんを たべますか。',
        questionId: 'Saya biasanya makan dengan apa?',
        options: [
          'はしだけ',
          'はしと スプーン',
          'てで たべます',
          'スプーンと フォーク',
        ],
        optionsId: [
          'Hanya sumpit',
          'Sumpit dan sendok',
          'Makan dengan tangan',
          'Sendok dan garpu',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf pertama tertulis bahwa penulis biasanya makan menggunakan sendok dan garpu (いつも スプーンと フォークで たべます).',
      },
      {
        questionJp: 'だれが はしの もちかたを おしえて くれましたか。',
        questionId: 'Siapa yang mengajari cara memegang sumpit?',
        options: [
          'ともだちの おとうさん',
          'ともだち',
          'にほんごの せんせい',
          'わたしの はは',
        ],
        optionsId: [
          'Ayah teman',
          'Teman',
          'Guru bahasa Jepang',
          'Ibu saya',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua disebutkan teman yang mengajari cara memegang sumpit dengan ramah (ともだちが やさしく はしの もちかたを おしえて くれました).',
      },
      {
        questionJp: 'かえりに なにを もらいましたか。',
        questionId: 'Saat pulang mendapat apa?',
        options: [
          'きれいな はし',
          'てんぷら',
          'あたらしい スプーン',
          'みそしる',
        ],
        optionsId: [
          'Sumpit yang cantik',
          'Tempura',
          'Sendok baru',
          'Sup miso',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis saat pulang ibu teman memberi sumpit yang cantik (かえりに、ともだちの おかあさんが きれいな はしを くれました).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Salad Sayur Segar untuk Makan Siang',
    titleJp: 'ひるごはんの やさい サラダ',
    paragraphs: [
      {
        jp: 'わたしは やさいが だいすきです。きょうの ひるごはんは かるい しょくじに しました。だいどころで おおきい やさい サラダを つくりました。トマト、きゅうり、レタスを きれいに あらって きりました。ゆでた たまごも ひとつ いれました。',
        id: 'Saya sangat menyukai sayur-sayuran. Makan siang hari ini saya buat menjadi makanan yang ringan. Di dapur saya membuat salad sayur berukuran besar. Saya mencuci bersih dan memotong tomat, mentimun, dan selada. Saya juga memasukkan satu butir telur rebus.',
      },
      {
        jp: 'おおきい おさらに やさいと たまごを いれました。それから、チーズも すこし のせました。パンを いちまい やいて、いっしょに たべました。のみものは つめたい オレンジジュースに しました。テーブルの うえが とても きれいに みえました。',
        id: 'Saya menaruh sayur dan telur di piring besar. Setelah itu, saya juga menaburkan sedikit keju di atasnya. Saya memanggang selembar roti dan memakannya bersama. Untuk minuman, saya memilih jus jeruk dingin. Bagian atas meja terlihat sangat cantik.',
      },
      {
        jp: 'フォークで サラダを たべました。やさいが しゃきしゃきして おいしかったです。ゆでたまごと パンも よく あいました。からだに いい ひるごはんだと おもいました。これからも まいにち やさいを たべたいです。',
        id: 'Saya makan salad dengan garpu. Sayurnya renyah dan enak. Telur rebus dan rotinya juga sangat cocok. Saya pikir ini makan siang yang baik untuk tubuh. Mulai sekarang pun saya ingin makan sayur setiap hari.',
      },
    ],
    questions: [
      {
        questionJp: 'サラダの なかに なにを いれましたか。',
        questionId: 'Apa saja yang dimasukkan ke dalam salad?',
        options: [
          'にくと じゃがいも',
          'さかなと ごはん',
          'トマト、きゅうり、レタス、たまご、チーズ',
          'りんごと バナナと ぎゅうにゅう',
        ],
        optionsId: [
          'Daging dan kentang',
          'Ikan dan nasi',
          'Tomat, mentimun, selada, telur, dan keju',
          'Apel, pisang, dan susu',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama dan kedua disebutkan bahan salad meliputi tomat, mentimun, selada, telur rebus, dan sedikit keju.',
      },
      {
        questionJp: 'パンは なんまい たべましたか。',
        questionId: 'Berapa lembar roti yang dimakan?',
        options: ['いちまい', 'にまい', 'さんまい', 'たべませんでした'],
        optionsId: ['Satu lembar', 'Dua lembar', 'Tiga lembar', 'Tidak makan'],
        answerIdx: 0,
        exp: 'Pada paragraf kedua tertulis penulis memanggang selembar roti dan memakannya bersama (パンを いちまい やいて、いっしょに たべました).',
      },
      {
        questionJp: 'ひるごはんと いっしょに なにを のみましたか。',
        questionId: 'Minum apa bersama makan siang?',
        options: [
          'あたたかい おちゃ',
          'つめたい オレンジジュース',
          'あつい コーヒー',
          'つめたい ぎゅうにゅう',
        ],
        optionsId: [
          'Teh hangat',
          'Jus jeruk dingin',
          'Kopi panas',
          'Susu dingin',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua disebutkan untuk minuman penulis memilih jus jeruk dingin (のみものは つめたい オレンジジュースに しました).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Pesta Teh Sore di Akhir Pekan',
    titleJp: 'しゅうまつの おちゃの じかん',
    paragraphs: [
      {
        jp: 'にちようびの さんじに、ともだちの さくらさんが わたしの いえへ きました。ふたりで おちゃの じかんを たのしむ ことに しました。さくらさんは ゆうめいな みせの いちごケーキを もって きて くれました。わたしは あたたかい こうちゃを いれました。きれいな カップを ふたつ だしました。',
        id: 'Pada hari Minggu pukul tiga, teman saya Sakura datang ke rumah saya. Kami berdua memutuskan untuk menikmati waktu minum teh. Sakura membawakan kue stroberi dari toko terkenal. Saya menyeduh teh hitam hangat. Saya mengeluarkan dua cangkir yang cantik.',
      },
      {
        jp: 'いちごケーキは しろい クリームが たっぷり のっていました。フォークで ひとくち たべると、とても あまくて おいしかったです。あたたかい こうちゃと よく あいました。わたしは クッキーも すこし だしました。さくらさんは「この こうちゃ、いい かおりだね」と いいました。',
        id: 'Kue stroberi itu penuh dengan krim putih di atasnya. Saat saya makan sesuap dengan garpu, rasanya sangat manis dan enak. Sangat cocok dengan teh hitam hangat. Saya juga mengeluarkan sedikit kue kering. Sakura berkata, "Teh hitam ini aromanya harum, ya."',
      },
      {
        jp: 'わたしたちは おちゃを のみながら、がっこうや えいがの はなしを しました。たのしくて、じかんが すぐ すぎました。ごじに さくらさんは いえへ かえりました。わたしは カップと おさらを あらいました。また らいげつも いっしょに おちゃを のみたいです。',
        id: 'Sambil minum teh, kami mengobrol tentang sekolah dan film. Karena menyenangkan, waktu berlalu dengan cepat. Pada pukul lima Sakura pulang ke rumah. Saya mencuci cangkir dan piring. Bulan depan saya ingin minum teh bersama lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'さくらさんは なにを もって きましたか。',
        questionId: 'Sakura membawa apa?',
        options: [
          'いちごケーキ',
          'こうちゃ',
          'クッキー',
          'きれいな カップ',
        ],
        optionsId: [
          'Kue stroberi',
          'Teh hitam',
          'Kue kering',
          'Cangkir yang cantik',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama tertulis Sakura membawakan kue stroberi dari toko terkenal (さくらさんは ゆうめいな みせの いちごケーキを もって きて くれました).',
      },
      {
        questionJp: 'ふたりは なにを のみましたか。',
        questionId: 'Mereka berdua minum apa?',
        options: [
          'つめたい ジュース',
          'あつい コーヒー',
          'あたたかい こうちゃ',
          'あたたかい ぎゅうにゅう',
        ],
        optionsId: [
          'Jus dingin',
          'Kopi panas',
          'Teh hitam hangat',
          'Susu hangat',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama dan kedua dijelaskan penulis menyeduh teh hitam hangat dan mereka meminumnya bersama kue (あたたかい こうちゃを いれました).',
      },
      {
        questionJp: 'さくらさんは なんじに かえりましたか。',
        questionId: 'Pukul berapa Sakura pulang?',
        options: ['さんじ', 'よじ', 'ろくじ', 'ごじ'],
        optionsId: ['Pukul 3', 'Pukul 4', 'Pukul 6', 'Pukul 5'],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga tertulis bahwa pada pukul lima Sakura pulang ke rumah (ごじに さくらさんは いえへ かえりました).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Buku Harian Pertama Kali Membuat Sup Sayur',
    titleJp: 'はじめて やさいスープを つくった ひ',
    paragraphs: [
      {
        jp: 'じゅういちがつ じゅうにち、かようび。きょうは かぜが つめたくて、よるは とても さむく なりました。わたしは はじめて じぶんで やさいスープを つくる ことに しました。ははに つくりかたを きいて、だいどころへ いきました。にんじん、たまねぎ、じゃがいも、それから とりにくを よういしました。',
        id: 'Selasa, 10 November. Hari ini anginnya dingin dan malamnya menjadi sangat dingin. Saya memutuskan untuk pertama kalinya membuat sup sayur sendiri. Setelah bertanya cara membuatnya kepada ibu, saya pergi ke dapur. Saya menyiapkan wortel, bawang bombai, kentang, lalu daging ayam.',
      },
      {
        jp: 'まず、やさいを きれいに あらって、ちいさく きりました。なべに みずと とりにくと やさいを いれて、にじゅっぷんぐらい にました。しおを すこし いれて あじを みましたが、すこし うすかったです。ですから、もう すこし しおと こしょうを いれました。すると、とても いい あじに なりました。',
        id: 'Pertama, saya mencuci bersih sayur dan memotongnya kecil-kecil. Saya memasukkan air, daging ayam, dan sayur ke dalam panci, lalu merebusnya sekitar dua puluh menit. Saya menambahkan sedikit garam dan mencicipi rasanya, tetapi agak hambar. Oleh karena itu, saya menambahkan sedikit garam dan merica lagi. Lalu, rasanya menjadi sangat pas dan enak.',
      },
      {
        jp: 'ばんごはんの とき、かぞく みんなで スプーンで スープを のみました。ちちは「あたたかくて おいしいね。また つくって ほしいな」と いいました。いもうとも にかい おかわりを しました。じぶんで つくった りょうりを みんなが よろこんで くれて、ほんとうに うれしかったです。つぎは パスタにも ちょうせんしたいです。',
        id: 'Saat makan malam, seluruh keluarga minum sup dengan sendok. Ayah berkata, "Hangat dan enak, ya. Ayah ingin kamu membuatnya lagi." Adik perempuan saya juga menambah dua kali. Saya sungguh senang karena semua orang menyukai masakan yang saya buat sendiri. Berikutnya saya ingin mencoba membuat pasta juga.',
      },
    ],
    questions: [
      {
        questionJp: 'スープの なかに どの にくを いれましたか。',
        questionId: 'Daging apa yang dimasukkan ke dalam sup?',
        options: ['ぎゅうにく', 'とりにく', 'ぶたにく', 'さかな'],
        optionsId: ['Daging sapi', 'Daging ayam', 'Daging babi', 'Ikan'],
        answerIdx: 1,
        exp: 'Pada paragraf pertama disebutkan penulis menyiapkan wortel, bawang bombai, kentang, dan daging ayam (とりにくを よういしました).',
      },
      {
        questionJp: 'どうして もう すこし しおと こしょうを いれましたか。',
        questionId: 'Mengapa menambahkan sedikit garam dan merica lagi?',
        options: [
          'スープが つめたかったからです。',
          'やさいが かたかったからです。',
          'スープが からすぎたからです。',
          'あじが すこし うすかったからです。',
        ],
        optionsId: [
          'Karena supnya dingin.',
          'Karena sayurnya keras.',
          'Karena supnya terlalu pedas.',
          'Karena rasanya agak hambar.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua dijelaskan bahwa setelah dicicipi rasanya agak hambar, sehingga penulis menambahkan garam dan merica lagi (すこし うすかったです).',
      },
      {
        questionJp: 'かぞくは スープを のんで どうでしたか。',
        questionId: 'Bagaimana reaksi keluarga setelah minum sup?',
        options: [
          'みんな よろこんで、いもうとは にかい おかわりを しました。',
          'ちちは たべませんでしたが、いもうとは よろこびました。',
          'みんな からいと いって、のこしました。',
          'ははだけ おいしいと いいました。',
        ],
        optionsId: [
          'Semua senang, dan adik perempuan menambah dua kali.',
          'Ayah tidak makan, tetapi adik perempuan senang.',
          'Semua bilang pedas dan menyisakannya.',
          'Hanya ibu yang bilang enak.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis ayah memuji supnya enak, adik perempuan menambah dua kali, dan semua orang senang.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Makan Siang di Kantin Kampus Bersama Teman',
    titleJp: 'だいがくの しょくどうでの ひるごはん',
    paragraphs: [
      {
        jp: 'きょうは じゅうにじから だいがくの しょくどうで ひるごはんを たべました。ひるやすみの しょくどうは がくせいが たくさん いて、いつも とても にぎやかです。わたしは ともだちの ケンさんと じゅっぷんぐらい ならんで、りょうりを えらびました。しょくどうの メニューは やすくて たくさん あります。まいにち ちがう ものを たべる ことが できます。',
        id: 'Hari ini mulai pukul dua belas saya makan siang di kantin universitas. Kantin saat jam istirahat siang selalu sangat ramai dengan banyak mahasiswa. Saya mengantre sekitar sepuluh menit bersama teman saya, Ken, lalu memilih makanan. Menu di kantin murah dan ada banyak pilihan. Setiap hari kami bisa makan makanan yang berbeda.',
      },
      {
        jp: 'わたしは あたたかい うどんと やさいサラダに しました。ケンさんは からい カレーライスと つめたい コーヒーを たのみました。わたしは うどんが すきなので、よく たべます。のみものは じぶんで コップに つめたい おちゃを いれました。あいている テーブルを みつけて、ふたりで すわりました。',
        id: 'Saya memilih udon hangat dan salad sayur. Ken memesan nasi kari pedas dan kopi dingin. Karena suka udon, saya sering memakannya. Untuk minuman, saya menuang sendiri teh dingin ke dalam gelas. Kami menemukan meja yang kosong lalu duduk berdua.',
      },
      {
        jp: 'うどんは つゆが おいしくて、はしで すぐ ぜんぶ たべました。ケンさんの カレーは おもっていたより からかった みたいです。ケンさんは あせを かきながら、つめたい コーヒーを のんで いました。ごごの じゅぎょうは いちじからなので、じゅうにじ ごじゅっぷんに しょくどうを でました。おなかも いっぱいに なって、ごごも がんばれそうです。',
        id: 'Kuah udonnya enak dan saya segera menghabiskannya dengan sumpit. Kari milik Ken tampaknya lebih pedas daripada yang ia kira. Ken minum kopi dingin sambil berkeringat. Karena kuliah sore dimulai pukul satu, kami keluar dari kantin pada pukul 12.50. Perut sudah kenyang dan sepertinya saya bisa bersemangat di sore hari juga.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは しょくどうで なにを たべましたか。',
        questionId: 'Apa yang saya makan di kantin?',
        options: [
          'カレーライスと コーヒー',
          'ラーメンと たまご',
          'あたたかい うどんと やさいサラダ',
          'パンと フルーツジュース',
        ],
        optionsId: [
          'Nasi kari dan kopi',
          'Ramen dan telur',
          'Udon hangat dan salad sayur',
          'Roti dan jus buah',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua tertulis bahwa penulis memilih udon hangat dan salad sayur (わたしは あたたかい うどんと やさいサラダに しました).',
      },
      {
        questionJp: 'ケンさんの カレーは どうでしたか。',
        questionId: 'Bagaimana kari milik Ken?',
        options: [
          'おもっていたより からかったです。',
          'とても あまかったです。',
          'つめたかったです。',
          'あじが うすかったです。',
        ],
        optionsId: [
          'Lebih pedas daripada yang dikira.',
          'Sangat manis.',
          'Dingin.',
          'Rasanya hambar.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga disebutkan kari Ken tampaknya lebih pedas dari yang ia kira, sampai ia berkeringat (ケンさんの カレーは おもっていたより からかった みたいです).',
      },
      {
        questionJp: 'ふたりは なんじに しょくどうを でましたか。',
        questionId: 'Pukul berapa mereka berdua keluar dari kantin?',
        options: [
          'じゅうにじ じゅっぷん',
          'じゅうにじ ごじゅっぷん',
          'いちじ',
          'いちじ じゅっぷん',
        ],
        optionsId: ['12.10', '12.50', '13.00', '13.10'],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga tertulis karena kuliah dimulai pukul 13.00, mereka keluar kantin pada pukul 12.50 (じゅうにじ ごじゅっぷんに しょくどうを でました).',
      },
    ],
    level: 'medium',
  },
];
