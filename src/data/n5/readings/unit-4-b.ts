import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_4_B: QuizReadingRaw[] = [
  {
    title: 'Perbandingan Sarapan Roti dan Nasi',
    titleJp: 'パンとごはんのあさごはん',
    paragraphs: [
      {
        jp: 'わたしは げつようびから きんようびまで、まいあさ パンを たべます。あさは とても いそがしいですから、はやくて かんたんな あさごはんが いいです。パンと たまごと あたたかい コーヒーを のみます。ときどき りんごや バナナも すこし たべます。パンの あさごはんは じゅうごふんぐらいで おわります。',
        id: 'Dari hari Senin sampai Jumat, saya makan roti setiap pagi. Karena pagi hari sangat sibuk, sarapan yang cepat dan mudah itu bagus. Saya makan roti dan telur, serta minum kopi hangat. Kadang-kadang saya juga makan sedikit apel atau pisang. Sarapan roti selesai dalam waktu sekitar lima belas menit.',
      },
      {
        jp: 'でも、どようびと にちようびは パンより ごはんの ほうが すきです。じかんが たくさん ありますから、ははと いっしょに だいどころで りょうりを します。あたたかい ごはんと やいた さかなと みそしるを つくります。やさいの サラダも テーブルに ならべます。かぞく みんなで ゆっくり たべるのは とても たのしいです。',
        id: 'Akan tetapi, pada hari Sabtu dan Minggu saya lebih suka nasi daripada roti. Karena ada banyak waktu, saya memasak di dapur bersama ibu. Kami membuat nasi hangat, ikan bakar, dan sup miso. Kami juga menata salad sayur di meja. Makan dengan santai bersama seluruh keluarga sangat menyenangkan.',
      },
      {
        jp: 'おとうとは まいにち あまい パンと つめたい ぎゅうにゅうが すきです。さかなは あまり すきでは ありませんが、たまごやきは よく たべます。ちちは パンより ごはんの ほうが おいしいと いいます。わたしは どちらも すきですから、ひによって かえています。あしたは どようびなので、ごはんの あさごはんが たのしみです。',
        id: 'Adik laki-laki saya setiap hari menyukai roti manis dan susu dingin. Dia tidak terlalu suka ikan, tetapi sering makan telur dadar gulung. Ayah berkata bahwa nasi lebih enak daripada roti. Karena saya menyukai keduanya, saya menggantinya tergantung harinya. Besok hari Sabtu, jadi saya menantikan sarapan nasi.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしが げつようびから きんようびまで パンを たべるのは なぜですか。',
        questionId: 'Mengapa penulis makan roti dari hari Senin sampai Jumat?',
        options: [
          'あさは いそがしくて、パンの ほうが はやいから',
          'パンの ほうが ごはんより ずっと おいしいから',
          'おとうとが まいにち パンを つくるから',
          'うちに ごはんが ないから',
        ],
        optionsId: [
          'Karena pagi hari sibuk dan roti lebih cepat',
          'Karena roti jauh lebih enak daripada nasi',
          'Karena adik laki-laki membuat roti setiap hari',
          'Karena di rumah tidak ada nasi',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama dijelaskan bahwa pagi hari sangat sibuk (あさは とても いそがしいですから), sehingga sarapan roti yang cepat dan mudah lebih cocok.',
      },
      {
        questionJp: 'どようびと にちようびの あさに たべない ものは どれですか。',
        questionId: 'Manakah yang tidak dimakan pada pagi hari Sabtu dan Minggu?',
        options: [
          'やいた さかな',
          'みそしる',
          'あたたかい コーヒー',
          'やさいの サラダ',
        ],
        optionsId: [
          'Ikan bakar',
          'Sup miso',
          'Kopi hangat',
          'Salad sayur',
        ],
        answerIdx: 2,
        exp: 'Pada hari Sabtu dan Minggu mereka membuat nasi hangat, ikan bakar, sup miso, dan salad sayur. Kopi hangat diminum saat sarapan roti di hari kerja.',
      },
      {
        questionJp: 'かぞくの すきな たべものに ついて、ただしいのは どれですか。',
        questionId: 'Manakah pernyataan yang benar tentang makanan kesukaan keluarga?',
        options: [
          'おとうとは さかなが とても すきです。',
          'ちちは パンより ごはんの ほうが すきです。',
          'わたしは パンしか たべません。',
          'おとうとは あたたかい ぎゅうにゅうを のみます。',
        ],
        optionsId: [
          'Adik laki-laki sangat suka ikan.',
          'Ayah lebih suka nasi daripada roti.',
          'Penulis hanya makan roti.',
          'Adik laki-laki minum susu hangat.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga disebutkan bahwa ayah berkata nasi lebih enak daripada roti (ちちは パンより ごはんの ほうが おいしいと いいます).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Email Undangan Makan Kari Bersama',
    titleJp: 'カレーパーティーのメール',
    paragraphs: [
      {
        jp: 'けんじさん、こんにちは。ゆみです。こんしゅうの どようびに わたしの いえで カレーパーティーを します。じかんは ごご ろくじからです。クラスメートの たなかさんと マリアさんも きます。けんじさんも ぜひ きて ください。',
        id: 'Halo Kenji, ini Yumi. Hari Sabtu minggu ini saya akan mengadakan pesta kari di rumah saya. Waktunya mulai pukul enam sore. Teman sekelas Tanaka dan Maria juga akan datang. Kenji juga silakan datang ya.',
      },
      {
        jp: 'きのう スーパーで とりにくと にんじんと じゃがいもと たまねぎを かいました。マリアさんは からい カレーが すきですが、たなかさんは あまり からくない ほうが いいと いいました。ですから、からい カレーと あまい カレーを ふたつ つくります。サラダも つくりますから、なにも もって こなくても いいです。でも、すきな のみものが あったら、もって きて ください。',
        id: 'Kemarin saya membeli daging ayam, wortel, kentang, dan bawang bombai di supermarket. Maria suka kari pedas, tetapi Tanaka berkata yang tidak terlalu pedas lebih baik. Oleh karena itu, saya akan membuat dua jenis: kari pedas dan kari manis. Karena saya juga membuat salad, tidak perlu membawa apa-apa. Namun, jika ada minuman kesukaan, silakan dibawa.',
      },
      {
        jp: 'うちには おちゃと みずと オレンジジュースが あります。しょくじの あとで、あまい ケーキと あたたかい こうちゃも よういして います。おさらや スプーンも たくさん あります。もし こられるなら、きんようびまでに へんじを ください。それでは、どようびに あいましょう。',
        id: 'Di rumah saya ada teh, air, dan jus jeruk. Setelah makan, saya juga menyiapkan kue manis dan teh hitam hangat. Piring dan sendok juga ada banyak. Jika bisa datang, tolong beri balasan sebelum hari Jumat. Kalau begitu, sampai bertemu hari Sabtu.',
      },
    ],
    questions: [
      {
        questionJp: 'カレーパーティーは いつ、どこで しますか。',
        questionId: 'Kapan dan di mana pesta kari akan diadakan?',
        options: [
          'きんようびの ごご ろくじに ゆみさんの いえで',
          'どようびの ごご ろくじに たなかさんの いえで',
          'どようびの ごぜん ろくじに ゆみさんの いえで',
          'どようびの ごご ろくじに ゆみさんの いえで',
        ],
        optionsId: [
          'Hari Jumat pukul 6 sore di rumah Yumi',
          'Hari Sabtu pukul 6 sore di rumah Tanaka',
          'Hari Sabtu pukul 6 pagi di rumah Yumi',
          'Hari Sabtu pukul 6 sore di rumah Yumi',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyatakan pesta kari diadakan hari Sabtu minggu ini di rumah Yumi mulai pukul 6 sore (こんしゅうの どようびに わたしの いえで、ごご ろくじから).',
      },
      {
        questionJp: 'どうして ふたつの カレーを つくりますか。',
        questionId: 'Mengapa Yumi membuat dua jenis kari?',
        options: [
          'にんずうが とても おおいから',
          'からい カレーが すきな ひとと、からくない ほうが いい ひとが いるから',
          'とりにくと ぎゅうにくを りょうほう つかいたいから',
          'けんじさんが あまい カレーを たのんだから',
        ],
        optionsId: [
          'Karena jumlah orangnya sangat banyak',
          'Karena ada yang suka kari pedas dan ada yang lebih suka tidak pedas',
          'Karena ingin memakai daging ayam dan daging sapi sekaligus',
          'Karena Kenji memesan kari manis',
        ],
        answerIdx: 1,
        exp: 'Maria menyukai kari pedas, sedangkan Tanaka lebih suka yang tidak terlalu pedas, sehingga Yumi membuat dua macam kari.',
      },
      {
        questionJp: 'けんじさんは なにを しなければ なりませんか。',
        questionId: 'Apa yang harus dilakukan Kenji?',
        options: [
          'こられるなら、きんようびまでに へんじを する',
          'かならず サラダと スプーンを もって いく',
          'スーパーで じゃがいもと ケーキを かう',
          'どようびの あさに ゆみさんに でんわを する',
        ],
        optionsId: [
          'Jika bisa datang, membalas sebelum hari Jumat',
          'Wajib membawa salad dan sendok',
          'Membeli kentang dan kue di supermarket',
          'Menelepon Yumi pada hari Sabtu pagi',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis jika Kenji bisa datang, harap memberi balasan paling lambat hari Jumat (もし こられるなら、きんようびまでに へんじを ください).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Kafe Baru di Dekat Stasiun',
    titleJp: 'えきのちかくのあたらしいきっさてん',
    paragraphs: [
      {
        jp: 'せんしゅう、えきの まえに あたらしい きっさてんが できました。きのうの ごご、ともだちの さくらさんと ふたりで いきました。みせの なかは とても あかるくて きれいでした。まどの そばの テーブルに すわりました。メニューを みると、コーヒーや こうちゃや フルーツジュースが たくさん ありました。',
        id: 'Minggu lalu, sebuah kafe baru dibuka di depan stasiun. Kemarin sore, saya pergi berdua dengan teman saya, Sakura. Bagian dalam toko sangat terang dan bersih. Kami duduk di meja dekat jendela. Saat melihat menu, ada banyak kopi, teh hitam, dan jus buah.',
      },
      {
        jp: 'わたしは つめたい りんごジュースと たまごの サンドイッチを たのみました。さくらさんは あたたかい コーヒーと あまい チョコレートケーキを ちゅうもんしました。サンドイッチの パンは やわらかくて、とても おいしかったです。ケーキも すこし もらいましたが、あますぎなくて ちょうど いい あじでした。ふたりで たくさん はなしを して、たのしい じかんを すごしました。',
        id: 'Saya memesan jus apel dingin dan roti lapis telur. Sakura memesan kopi hangat dan kue cokelat manis. Roti pada sandwich-nya lembut dan sangat enak. Saya juga diberi sedikit kue, rasanya tidak terlalu manis dan pas sekali. Kami berdua banyak mengobrol dan menghabiskan waktu yang menyenangkan.',
      },
      {
        jp: 'わたしは いえの ちかくの ふるい きっさてんにも よく いきます。ふるい みせの ほうが しずかで、コーヒーも やすいです。でも、あたらしい みせの ほうが たべものの しゅるいが おおくて、せきも ひろいです。ひとりで ほんを よみたい ときは、ふるい みせが いいと おもいます。ともだちと ひるごはんを たべたい ときは、また あたらしい みせに いきたいです。',
        id: 'Saya juga sering pergi ke kafe lama di dekat rumah. Toko yang lama lebih tenang dan kopinya juga lebih murah. Akan tetapi, toko yang baru memiliki lebih banyak jenis makanan dan tempat duduknya juga lebih luas. Saat ingin membaca buku sendirian, saya rasa toko yang lama lebih bagus. Saat ingin makan siang bersama teman, saya ingin pergi lagi ke toko yang baru.',
      },
    ],
    questions: [
      {
        questionJp: 'さくらさんは あたらしい きっさてんで なにを たのみましたか。',
        questionId: 'Apa yang dipesan Sakura di kafe baru?',
        options: [
          'つめたい りんごジュースと サンドイッチ',
          'あたたかい こうちゃと チョコレートケーキ',
          'あたたかい コーヒーと チョコレートケーキ',
          'つめたい コーヒーと たまごの サンドイッチ',
        ],
        optionsId: [
          'Jus apel dingin dan roti lapis',
          'Teh hitam hangat dan kue cokelat',
          'Kopi hangat dan kue cokelat',
          'Kopi dingin dan roti lapis telur',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis Sakura memesan kopi hangat dan kue cokelat manis (あたたかい コーヒーと あまい チョコレートケーキを ちゅうもんしました).',
      },
      {
        questionJp: 'ふるい きっさてんに ついて、ただしいのは どれですか。',
        questionId: 'Manakah yang benar mengenai kafe yang lama?',
        options: [
          'あたらしい みせより しずかで、コーヒーが やすい。',
          'あたらしい みせより せきが ひろくて あかるい。',
          'たべものの しゅるいが とても おおい。',
          'えきの まえに せんしゅう できた。',
        ],
        optionsId: [
          'Lebih tenang daripada kafe baru dan kopinya murah.',
          'Tempat duduknya lebih luas dan terang daripada kafe baru.',
          'Jenis makanannya sangat banyak.',
          'Baru dibuka minggu lalu di depan stasiun.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga dijelaskan kafe lama lebih tenang dan kopinya lebih murah (ふるい みせの ほうが しずかで、コーヒーも やすいです).',
      },
      {
        questionJp: 'わたしは どんな ときに あたらしい みせに いきたいですか。',
        questionId: 'Kapan penulis ingin pergi ke kafe yang baru?',
        options: [
          'ひとりで しずかに ほんを よみたい とき',
          'やすい コーヒーだけ のみたい とき',
          'あさ はやく べんきょうしたい とき',
          'ともだちと ひるごはんを たべたい とき',
        ],
        optionsId: [
          'Saat ingin membaca buku dengan tenang sendirian',
          'Saat hanya ingin minum kopi murah',
          'Saat ingin belajar pagi-pagi sekali',
          'Saat ingin makan siang bersama teman',
        ],
        answerIdx: 3,
        exp: 'Kalimat terakhir menyatakan saat ingin makan siang bersama teman, penulis ingin pergi lagi ke toko baru (ともだちと ひるごはんを たべたい ときは、また あたらしい みせに いきたいです).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Membuat Nasi Goreng Pertama Kali',
    titleJp: 'はじめてのチャーハンづくり',
    paragraphs: [
      {
        jp: 'にちようびの ひる、りょうしんが でかけて いました。いえには あにと わたしの ふたりだけ いました。おなかが すいたので、はじめて チャーハンを つくる ことにしました。れいぞうこを あけると、ごはん、たまご、ぶたにく、ねぎが ありました。あにが りょうりの しかたを おしえて くれました。',
        id: 'Pada hari Minggu siang, kedua orang tua sedang pergi keluar. Di rumah hanya ada kakak laki-laki dan saya berdua. Karena perut lapar, saya memutuskan membuat nasi goreng untuk pertama kalinya. Saat membuka kulkas, ada nasi, telur, daging babi, dan daun bawang. Kakak laki-laki mengajari saya cara memasaknya.',
      },
      {
        jp: 'まず、わたしは にくと ねぎを ほうちょうで ちいさく きりました。つぎに、フライパンに あぶらを いれて、たまごと ごはんを いっしょに やきました。フライパンが おもくて、すこし むずかしかったです。さいごに しおと こしょうを いれようと しましたが、しおを わすれて いました。あにが すぐ きづいて、しおと しょうゆを すこし いれて くれました。',
        id: 'Pertama-tama, saya memotong kecil-kecil daging dan daun bawang dengan pisau dapur. Selanjutnya, saya memasukkan minyak ke wajan dan menggoreng telur bersama nasi. Wajannya berat sehingga agak sulit. Terakhir saya bermaksud memasukkan garam dan merica, tetapi saya lupa garamnya. Kakak langsung menyadarinya dan memasukkan sedikit garam dan kecap asin untuk saya.',
      },
      {
        jp: 'できた チャーハンを ふたつの おさらに いれました。スプーンで たべて みると、あたたかくて とても おいしかったです。あにも「はじめてなのに、じょうずだね」と いって くれました。つめたい おちゃと いっしょに ぜんぶ たべました。つぎは ひとりで もっと じょうずに つくりたいと おもいます。',
        id: 'Nasi goreng yang sudah jadi saya taruh di dua piring. Ketika saya mencobanya dengan sendok, rasanya hangat dan sangat enak. Kakak juga berkata kepada saya, "Padahal baru pertama kali, tapi kamu pandai ya." Kami makan semuanya bersama teh dingin. Lain kali saya ingin membuatnya lebih mahir lagi sendirian.',
      },
    ],
    questions: [
      {
        questionJp: 'にちようびの ひる、だれが チャーハンを つくりましたか。',
        questionId: 'Siapa yang membuat nasi goreng pada hari Minggu siang?',
        options: [
          'りょうしんと わたし',
          'あにと わたし',
          'わたし ひとり',
          'ははと あに',
        ],
        optionsId: [
          'Orang tua dan penulis',
          'Kakak laki-laki dan penulis',
          'Penulis sendirian',
          'Ibu dan kakak laki-laki',
        ],
        answerIdx: 1,
        exp: 'Orang tua sedang pergi keluar, jadi hanya kakak laki-laki dan penulis yang ada di rumah dan memasak bersama.',
      },
      {
        questionJp: 'チャーハンを つくった とき、なにを わすれましたか。',
        questionId: 'Apa yang terlupa saat membuat nasi goreng?',
        options: [
          'たまごを いれる こと',
          'ねぎを きる こと',
          'あぶらを いれる こと',
          'しおを いれる こと',
        ],
        optionsId: [
          'Memasukkan telur',
          'Memotong daun bawang',
          'Memasukkan minyak',
          'Memasukkan garam',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua tertulis penulis lupa memasukkan garam (しおを わすれて いました), lalu kakaknya menyadarinya dan menambahkan garam serta kecap asin.',
      },
      {
        questionJp: 'チャーハンを たべて、あには なんと いいましたか。',
        questionId: 'Setelah makan nasi goreng, apa yang dikatakan kakak laki-laki?',
        options: [
          'すこし からすぎると いった。',
          'もう すこし しおが ほしいと いった。',
          'はじめてなのに じょうずだと いった。',
          'つぎは パスタを つくろうと いった。',
        ],
        optionsId: [
          'Dia bilang agak terlalu pedas.',
          'Dia bilang ingin sedikit lebih banyak garam.',
          'Dia bilang pandai padahal baru pertama kali.',
          'Dia bilang lain kali ayo buat pasta.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga, kakak berkata "はじめてなのに、じょうずだね" (Padahal baru pertama kali, tapi kamu pandai ya).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Restoran Ramen yang Ramai',
    titleJp: 'いつもにぎやかなラーメンや',
    paragraphs: [
      {
        jp: 'だいがくの ちかくに ゆうめいな ラーメンやが あります。ひるやすみは いつも がくせいが たくさん ならんで います。きのう、わたしは ともだちの リョウさんと じゅうにじはんに いきました。じゅっぷんぐらい まってから、カウンターの せきに すわりました。みせの なかは あつい スープの いい においが しました。',
        id: 'Di dekat universitas ada restoran ramen yang terkenal. Saat jam istirahat siang selalu banyak mahasiswa yang mengantre. Kemarin, saya pergi bersama teman saya, Ryo, pada pukul dua belas tiga puluh. Setelah menunggu sekitar sepuluh menit, kami duduk di kursi konter. Di dalam restoran tercium aroma harum kuah yang panas.',
      },
      {
        jp: 'わたしは しょうゆラーメンを たのみました。リョウさんは からい みそラーメンと ぎょうざを ちゅうもんしました。わたしの ラーメンは あつくて、スープが やさしい あじでした。リョウさんの ラーメンは とても からそうでしたが、リョウさんは おいしそうに たべて いました。ぎょうざも ひとつ わけて くれて、とても おいしかったです。',
        id: 'Saya memesan ramen kecap asin. Ryo memesan ramen miso pedas dan gyoza. Ramen saya panas dan kuahnya memiliki rasa yang lembut. Ramen Ryo terlihat sangat pedas, tetapi Ryo memakannya dengan lahap. Dia juga berbagi gyoza dengan saya, dan rasanya sangat enak.',
      },
      {
        jp: 'からい ラーメンを たべた リョウさんは、つめたい みずを さんばいも のみました。わたしは はしで ゆっくり たべましたが、リョウさんは とても はやく たべおわりました。ラーメンは ろっぴゃくえんで、とても やすかったです。おなかも いっぱいに なりました。らいしゅうは ちがう あじの ラーメンを たべて みたいです。',
        id: 'Ryo yang makan ramen pedas minum sampai tiga gelas air dingin. Saya makan perlahan dengan sumpit, tetapi Ryo selesai makan dengan sangat cepat. Ramennya seharga enam ratus yen dan sangat murah. Perut juga menjadi kenyang. Minggu depan saya ingin mencoba makan ramen dengan rasa yang berbeda.',
      },
    ],
    questions: [
      {
        questionJp: 'ふたりは みせで どのぐらい まちましたか。',
        questionId: 'Berapa lama mereka berdua menunggu di restoran?',
        options: [
          'じゅっぷんぐらい',
          'さんじゅっぷんぐらい',
          'ごふんぐらい',
          'まったく またなかった',
        ],
        optionsId: [
          'Sekitar sepuluh menit',
          'Sekitar tiga puluh menit',
          'Sekitar lima menit',
          'Tidak menunggu sama sekali',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan mereka menunggu sekitar sepuluh menit sebelum duduk di kursi konter (じゅっぷんぐらい まってから).',
      },
      {
        questionJp: 'リョウさんは なにを ちゅうもんしましたか。',
        questionId: 'Apa yang dipesan Ryo?',
        options: [
          'しょうゆラーメンと ぎょうざ',
          'からい みそラーメンと ぎょうざ',
          'しょうゆラーメンと あつい おちゃ',
          'からい しょうゆラーメンだけ',
        ],
        optionsId: [
          'Ramen kecap asin dan gyoza',
          'Ramen miso pedas dan gyoza',
          'Ramen kecap asin dan teh panas',
          'Hanya ramen kecap asin pedas',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua tertulis Ryo memesan ramen miso pedas dan gyoza (リョウさんは からい みそラーメンと ぎょうざを ちゅうもんしました).',
      },
      {
        questionJp: 'この はなしの ないようと あって いるのは どれですか。',
        questionId: 'Manakah yang sesuai dengan isi cerita ini?',
        options: [
          'ラーメンは たかかったですが、おいしかったです。',
          'わたしは リョウさんより はやく たべおわりました。',
          'リョウさんは つめたい おちゃを さんばい のみました。',
          'わたしは らいしゅう ちがう あじの ラーメンを たべたいです。',
        ],
        optionsId: [
          'Ramennya mahal, tetapi enak.',
          'Penulis selesai makan lebih cepat daripada Ryo.',
          'Ryo minum tiga gelas teh dingin.',
          'Penulis ingin makan ramen rasa berbeda minggu depan.',
        ],
        answerIdx: 3,
        exp: 'Kalimat terakhir menyatakan minggu depan penulis ingin mencoba ramen rasa lain (らいしゅうは ちがう あじの ラーメンを たべて みたいです). Ramennya murah (600 yen), Ryo yang lebih cepat makan, dan Ryo minum air dingin (bukan teh).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Surat untuk Nenek tentang Buah Musim Panas',
    titleJp: 'おばあちゃんへのてがみ',
    paragraphs: [
      {
        jp: 'おばあちゃん、おげんきですか。きのう、おおきな はこが とどきました。はこを あけると、あまい メロンと あかい りんごが たくさん はいって いました。いつも おいしい くだものを おくって くれて、ありがとうございます。かぞく みんなで とても よろこびました。',
        id: 'Nenek, apa kabar? Kemarin, sebuah kotak besar telah tiba. Saat kotak dibuka, di dalamnya ada banyak melon manis dan apel merah. Terima kasih karena selalu mengirimkan buah-buahan yang enak. Seluruh keluarga sangat gembira.',
      },
      {
        jp: 'きのうの ばんごはんの あとで、さっそく メロンを たべました。れいぞうこで よく ひやしましたから、つめたくて とても あまかったです。ちちは「みせで かう メロンより おいしいね」と いいました。けさは りんごと ぎゅうにゅうで ジュースを つくりました。あまい かおりが して、あさごはんに ぴったりでした。',
        id: 'Setelah makan malam kemarin, kami langsung makan melon. Karena didinginkan dengan baik di kulkas, rasanya dingin dan sangat manis. Ayah berkata, "Lebih enak daripada melon yang dibeli di toko ya." Tadi pagi saya membuat jus dari apel dan susu. Aromanya manis dan sangat cocok untuk sarapan.',
      },
      {
        jp: 'ことしの なつも とても あついですね。おばあちゃんも つめたい みずや おちゃを たくさん のんで、からだに きを つけて ください。らいげつの なつやすみに、かぞくで おばあちゃんの いえへ あそびに いきます。その とき、わたしが つくった クッキーを もって いきます。あえる ひを たのしみに して います。',
        id: 'Musim panas tahun ini juga sangat panas ya. Nenek juga tolong banyak minum air dingin atau teh dan jaga kesehatan ya. Pada liburan musim panas bulan depan, kami sekeluarga akan berkunjung ke rumah nenek. Saat itu, saya akan membawa kukis buatan saya. Saya menantikan hari kita bisa bertemu.',
      },
    ],
    questions: [
      {
        questionJp: 'おばあちゃんは なにを おくりましたか。',
        questionId: 'Apa yang dikirimkan oleh nenek?',
        options: [
          'クッキーと おちゃ',
          'りんごジュースと ぎゅうにゅう',
          'メロンと りんご',
          'バナナと メロン',
        ],
        optionsId: [
          'Kukis dan teh',
          'Jus apel dan susu',
          'Melon dan apel',
          'Pisang dan melon',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan di dalam kotak besar dari nenek terdapat banyak melon manis dan apel merah (あまい メロンと あかい りんご).',
      },
      {
        questionJp: 'けさ、わたしは りんごを どう しましたか。',
        questionId: 'Tadi pagi, penulis mengapakan apelnya?',
        options: [
          'そのまま きって たべた。',
          'りんごの ケーキを やいた。',
          'ともだちに すこし あげた。',
          'ぎゅうにゅうと いっしょに ジュースを つくった。',
        ],
        optionsId: [
          'Memotong dan memakannya langsung.',
          'Memanggang kue apel.',
          'Memberikan sedikit kepada teman.',
          'Membuat jus bersama susu.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua tertulis tadi pagi penulis membuat jus dengan apel dan susu (けさは りんごと ぎゅうにゅうで ジュースを つくりました).',
      },
      {
        questionJp: 'らいげつ、わたしは おばあちゃんの いえへ なにを もって いきますか。',
        questionId: 'Bulan depan, apa yang akan dibawa penulis ke rumah nenek?',
        options: [
          'じぶんで つくった クッキー',
          'みせで かった ケーキ',
          'あたらしい おちゃ',
          'つめたい ジュース',
        ],
        optionsId: [
          'Kukis buatan sendiri',
          'Kue yang dibeli di toko',
          'Teh baru',
          'Jus dingin',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan saat berkunjung bulan depan, penulis akan membawa kukis buatannya sendiri (わたしが つくった クッキーを もって いきます).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Belanja Bahan Masakan di Supermarket',
    titleJp: 'スーパーでのかいもの',
    paragraphs: [
      {
        jp: 'きょうの ゆうがた、ははと いっしょに ちかくの スーパーへ かいものに いきました。こんばんの ばんごはんの ざいりょうを かう ためです。ははは かみに かう ものを かいて いました。さかな、たまご、トマト、ぎゅうにゅう、それに あしたの あさの パンです。ごじごろでしたから、みせの なかは ひとが おおかったです。',
        id: 'Sore hari ini, saya pergi berbelanja ke supermarket dekat rumah bersama ibu. Tujuannya untuk membeli bahan masakan makan malam nanti. Ibu sudah menulis barang-barang yang akan dibeli di kertas. Ikan, telur, tomat, susu, lalu roti untuk besok pagi. Karena sekitar pukul lima, di dalam toko ada banyak orang.',
      },
      {
        jp: 'はじめに やさいの うりばへ いきました。あかくて きれいな トマトを よっつ えらびました。つぎに さかなの うりばへ いきましたが、きょうは さかなより とりにくの ほうが やすかったです。ですから、ははは さかなを やめて、とりにくを かう ことにしました。たまごと ぎゅうにゅうも かごに いれました。',
        id: 'Pertama-tama kami pergi ke bagian sayuran. Kami memilih empat buah tomat yang merah dan bagus. Selanjutnya kami pergi ke bagian ikan, tetapi hari ini daging ayam lebih murah daripada ikan. Oleh karena itu, ibu membatalkan membeli ikan dan memutuskan membeli daging ayam. Telur dan susu juga kami masukkan ke keranjang.',
      },
      {
        jp: 'さいごに パンの うりばで、あまい パンと しょくパンを かいました。ぜんぶで にせんえんぐらいでした。にもつが すこし おもかったので、わたしが はんぶん もちました。いえに かえってから、すぐ ばんごはんを つくります。きょうは とりにくと トマトの おいしい りょうりを たべます。',
        id: 'Terakhir di bagian roti, kami membeli roti manis dan roti tawar. Semuanya sekitar dua ribu yen. Karena barang bawaannya agak berat, saya membawakan setengahnya. Setelah pulang ke rumah, kami langsung membuat makan malam. Hari ini kami akan makan masakan enak dari daging ayam dan tomat.',
      },
    ],
    questions: [
      {
        questionJp: 'ははが さかなを かわなかったのは なぜですか。',
        questionId: 'Mengapa ibu tidak jadi membeli ikan?',
        options: [
          'さかなが ぜんぶ うりきれて いたから',
          'きょうは さかなより とりにくの ほうが やすかったから',
          'かぞくが さかなを すきでは ないから',
          'かみに さかなを かくのを わすれたから',
        ],
        optionsId: [
          'Karena ikan sudah habis terjual semua',
          'Karena hari ini daging ayam lebih murah daripada ikan',
          'Karena keluarga tidak menyukai ikan',
          'Karena lupa menulis ikan di kertas',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua dijelaskan bahwa hari itu daging ayam lebih murah daripada ikan, sehingga ibu membatalkan ikan dan memilih daging ayam.',
      },
      {
        questionJp: 'スーパーで かった ものは ぜんぶで いくらぐらいでしたか。',
        questionId: 'Berapa kira-kira total harga barang yang dibeli di supermarket?',
        options: [
          'にせんえんぐらい',
          'ごひゃくえんぐらい',
          'いちまんえんぐらい',
          'せんえんぐらい',
        ],
        optionsId: [
          'Sekitar dua ribu yen',
          'Sekitar lima ratus yen',
          'Sekitar sepuluh ribu yen',
          'Sekitar seribu yen',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan total belanjanya sekitar dua ribu yen (ぜんぶで にせんえんぐらいでした).',
      },
      {
        questionJp: 'かえりみちで、わたしは なにを しましたか。',
        questionId: 'Apa yang dilakukan penulis dalam perjalanan pulang?',
        options: [
          'あまい パンを たべた。',
          'にもつを ぜんぶ ひとりで もった。',
          'おもい にもつを はんぶん もった。',
          'もう いちど スーパーへ もどった。',
        ],
        optionsId: [
          'Makan roti manis.',
          'Membawa semua barang sendirian.',
          'Membawa setengah dari barang yang berat.',
          'Kembali lagi ke supermarket.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis karena barang bawaannya agak berat, penulis membawakan setengahnya (にもつが すこし おもかったので、わたしが はんぶん もちました).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Belajar Menggunakan Sumpit Jepang',
    titleJp: 'おはしのれんしゅう',
    paragraphs: [
      {
        jp: 'アンナさんは にほんに きてから さんかげつに なります。くにに いた ときは、いつも フォークと スプーンで ごはんを たべて いました。ですから、にほんに きた ばかりの ときは、おはしを つかうのが とても むずかしかったです。とくに ちいさい まめや やいた さかなを たべる とき、よく おとして しまいました。ホームステイの かぞくは いつも やさしく まって くれました。',
        id: 'Anna sudah tiga bulan sejak datang ke Jepang. Ketika berada di negaranya, dia selalu makan dengan garpu dan sendok. Oleh karena itu, saat baru datang ke Jepang, menggunakan sumpit sangat sulit baginya. Terutama saat makan kacang kecil atau ikan bakar, makanannya sering terjatuh. Keluarga angkatnya selalu menunggu dengan ramah.',
      },
      {
        jp: 'ある ひ、ホストマザーが アンナさんに きれいな おはしを プレゼントして くれました。ピンクいろで、ちいさい はなの えが かいて あります。それから、アンナさんは まいにち ばんごはんの ときに おはしで れんしゅうしました。さいしょは てが すこし つかれました。でも、いっかげつ れんしゅうしたら、まえより ずっと じょうずに なりました。',
        id: 'Suatu hari, ibu angkatnya menghadiahkan sepasang sumpit yang cantik kepada Anna. Warnanya merah muda dan ada gambar bunga kecil. Sejak itu, Anna berlatih menggunakan sumpit setiap hari saat makan malam. Awalnya tangannya agak lelah. Namun, setelah berlatih selama satu bulan, dia menjadi jauh lebih mahir daripada sebelumnya.',
      },
      {
        jp: 'いまでは ごはんも うどんも おはしで じょうずに たべられます。きのうは ホストファミリーと いっしょに すしを たべに いきました。アンナさんは いちども おとさないで、おいしく たべました。ホストファーザーは「もう にほんじんみたいだね」と いって わらいました。アンナさんは その ピンクの おはしを とても たいせつに して います。',
        id: 'Sekarang dia bisa makan nasi maupun udon dengan mahir menggunakan sumpit. Kemarin dia pergi makan sushi bersama keluarga angkatnya. Anna memakannya dengan nikmat tanpa menjatuhkan sekali pun. Ayah angkatnya tertawa sambil berkata, "Sudah seperti orang Jepang ya." Anna sangat menjaga sumpit berwarna merah muda itu.',
      },
    ],
    questions: [
      {
        questionJp: 'アンナさんが にほんに きた ばかりの とき、なにが むずかしかったですか。',
        questionId: 'Apa yang sulit bagi Anna saat baru datang ke Jepang?',
        options: [
          'にほんの さかなを やく こと',
          'フォークと スプーンを つかう こと',
          'にほんごで ちゅうもんする こと',
          'おはしで ちいさい まめや さかなを たべる こと',
        ],
        optionsId: [
          'Membakar ikan Jepang',
          'Menggunakan garpu dan sendok',
          'Memesan dalam bahasa Jepang',
          'Makan kacang kecil dan ikan dengan sumpit',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menjelaskan Anna kesulitan memakai sumpit saat baru tiba di Jepang, terutama saat makan kacang kecil dan ikan bakar.',
      },
      {
        questionJp: 'ホストマザーは アンナさんに なにを あげましたか。',
        questionId: 'Apa yang diberikan ibu angkat kepada Anna?',
        options: [
          'あたらしい おちゃわん',
          'すしの つくりかたの ほん',
          'はなの えがある ピンクの おはし',
          'ちいさい フォークと スプーン',
        ],
        optionsId: [
          'Mangkuk nasi baru',
          'Buku cara membuat sushi',
          'Sumpit merah muda bergambar bunga',
          'Garpu dan sendok kecil',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan ibu angkat menghadiahkan sumpit cantik berwarna merah muda dengan gambar bunga kecil.',
      },
      {
        questionJp: 'きのう、アンナさんは どうでしたか。',
        questionId: 'Bagaimana keadaan Anna kemarin?',
        options: [
          'すしを たべる とき、なんかいも おとして しまった。',
          'いちども おとさないで、おいしく すしを たべた。',
          'てが つかれたので、スプーンを つかった。',
          'うどんを つくって、かぞくに あげた。',
        ],
        optionsId: [
          'Saat makan sushi, berkali-kali menjatuhkannya.',
          'Makan sushi dengan nikmat tanpa menjatuhkan sekali pun.',
          'Karena tangan lelah, dia memakai sendok.',
          'Membuat udon dan memberikannya kepada keluarga.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan kemarin saat makan sushi bersama keluarga angkat, Anna memakannya dengan enak tanpa menjatuhkan sekali pun.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Kue Manis di Hari Ulang Tahun Adik',
    titleJp: 'おとうとのたんじょうびケーキ',
    paragraphs: [
      {
        jp: 'らいしゅうの にちようびは おとうとの たんじょうびです。おとうとは じゅっさいに なります。おとうとは いちごの ケーキが だいすきです。ことしは みせで かわないで、ははと わたしで つくる ことにしました。おとうとには まだ ひみつに して います。',
        id: 'Hari Minggu minggu depan adalah ulang tahun adik laki-laki saya. Adik akan berusia sepuluh tahun. Adik sangat menyukai kue stroberi. Tahun ini kami memutuskan untuk tidak membeli di toko, melainkan membuatnya berdua dengan ibu. Hal ini masih kami rahasiakan dari adik.',
      },
      {
        jp: 'どようびの ごご、おとうとが こうえんで サッカーを して いる あいだに、だいどころで ケーキを つくりました。たまごと さとうと ぎゅうにゅうを よく まぜて、オーブンで やきました。いい においが へやじゅうに ひろがりました。やきあがった ケーキに しろい クリームを ぬって、あかい いちごを たくさん のせました。すこし かたちが まがりましたが、とても かわいい ケーキに なりました。',
        id: 'Pada hari Sabtu sore, saat adik sedang bermain sepak bola di taman, kami membuat kue di dapur. Kami mencampur telur, gula, dan susu dengan baik lalu memanggangnya di oven. Aroma harum menyebar ke seluruh ruangan. Pada kue yang sudah matang, kami mengoleskan krim putih dan menaruh banyak stroberi merah. Bentuknya agak miring sedikit, tetapi menjadi kue yang sangat manis tampilannya.',
      },
      {
        jp: 'にちようびの ばん、かぞく みんなで ケーキを たべました。おとうとは ケーキを みて、とても おどろきました。あたたかい こうちゃと いっしょに たべると、あまくて すこし すっぱくて、ほんとうに おいしかったです。おとうとは「みせの ケーキより おいしいよ」と いって、ふたつも たべました。ははも わたしも とても うれしかったです。',
        id: 'Pada hari Minggu malam, seluruh keluarga makan kue bersama. Adik sangat terkejut saat melihat kuenya. Saat dimakan bersama teh hitam hangat, rasanya manis dan sedikit asam, sungguh enak. Adik berkata, "Lebih enak daripada kue toko lho," dan makan sampai dua potong. Ibu maupun saya merasa sangat senang.',
      },
    ],
    questions: [
      {
        questionJp: 'ははと わたしは いつ ケーキを つくりましたか。',
        questionId: 'Kapan ibu dan penulis membuat kue?',
        options: [
          'どようびの ごご、おとうとが こうえんに いる あいだに',
          'にちようびの あさ、おとうとと いっしょに',
          'にちようびの ばんごはんの あとで',
          'どようびの あさ、おとうとが ねて いる あいだに',
        ],
        optionsId: [
          'Hari Sabtu sore, saat adik berada di taman',
          'Hari Minggu pagi, bersama adik',
          'Setelah makan malam hari Minggu',
          'Hari Sabtu pagi, saat adik sedang tidur',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menjelaskan mereka membuat kue pada hari Sabtu sore saat adik sedang bermain sepak bola di taman.',
      },
      {
        questionJp: 'ケーキの うえに なにを のせましたか。',
        questionId: 'Apa yang ditaruh di atas kue?',
        options: [
          'バナナと チョコレート',
          'りんごと オレンジ',
          'メロンと クリーム',
          'しろい クリームと あかい いちご',
        ],
        optionsId: [
          'Pisang dan cokelat',
          'Apel dan jeruk',
          'Melon dan krim',
          'Krim putih dan stroberi merah',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua tertulis mereka mengoleskan krim putih dan menaruh banyak stroberi merah di atas kue (しろい クリームを ぬって、あかい いちごを たくさん のせました).',
      },
      {
        questionJp: 'ケーキを たべた おとうとは どう でしたか。',
        questionId: 'Bagaimana reaksi adik setelah makan kue?',
        options: [
          'すっぱすぎて、あまり たべなかった。',
          'かたちが まがって いて、ざんねんだと いった。',
          'みせの ケーキより おいしいと いって、ふたつ たべた。',
          'つぎは チョコレートケーキが いいと いった。',
        ],
        optionsId: [
          'Terlalu asam sehingga tidak banyak makan.',
          'Mengatakan sayang sekali karena bentuknya miring.',
          'Mengatakan lebih enak dari kue toko dan makan dua potong.',
          'Mengatakan lain kali ingin kue cokelat.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga disebutkan adik berkata "みせの ケーキより おいしいよ" dan makan dua potong.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Memilih Minuman di Mesin Penjual Otomatis',
    titleJp: 'じどうはんばいきののみもの',
    paragraphs: [
      {
        jp: 'にほんの まちには じどうはんばいきが たくさん あります。わたしの いえから えきまでの みちにも、みっつ あります。みずや おちゃや コーヒーや ジュースなど、いろいろな のみものが かえます。あおい ボタンは つめたい のみもので、あかい ボタンは あたたかい のみものです。とても べんりですから、わたしも よく つかいます。',
        id: 'Di kota-kota Jepang ada banyak mesin penjual otomatis. Di jalan dari rumah saya menuju stasiun juga ada tiga buah. Kita bisa membeli berbagai minuman seperti air, teh, kopi, dan jus. Tombol biru adalah untuk minuman dingin, dan tombol merah untuk minuman hangat. Karena sangat praktis, saya juga sering menggunakannya.',
      },
      {
        jp: 'なつは とても あついですから、いつも あおい ボタンを おします。とくに つめたい むぎちゃや オレンジジュースが すきです。スポーツの あとで のむ つめたい みずも さいこうです。でも、ふゆに なると、あたたかい のみものの ほうが ほしく なります。あさ がっこうへ いく まえに、あたたかい ミルクティーを かって、てを あたためます。',
        id: 'Karena musim panas sangat panas, saya selalu menekan tombol biru. Terutama saya suka teh jelai dingin dan jus jeruk. Air dingin yang diminum setelah berolahraga juga paling mantap. Namun, ketika masuk musim dingin, saya jadi lebih menginginkan minuman hangat. Sebelum pergi ke sekolah di pagi hari, saya membeli teh susu hangat dan menghangatkan tangan.',
      },
      {
        jp: 'きのうの あさは とても さむかったので、あたたかい コーンスープを かおうと しました。でも、まちがえて つめたい コーヒーの ボタンを おして しまいました。つめたい カンが でて きて、びっくりしました。しかたが ないので、その コーヒーは ひるやすみに ともだちに あげました。つぎからは ボタンの いろを よく みてから おそうと おもいます。',
        id: 'Kemarin pagi sangat dingin, jadi saya bermaksud membeli sup jagung hangat. Akan tetapi, saya salah menekan tombol kopi dingin. Kaleng dingin keluar dan saya kaget. Karena tidak ada pilihan lain, kopi itu saya berikan kepada teman saat istirahat siang. Mulai lain kali saya akan melihat warna tombolnya dengan baik sebelum menekan.',
      },
    ],
    questions: [
      {
        questionJp: 'じどうはんばいきの あかい ボタンは なんですか。',
        questionId: 'Untuk apakah tombol merah pada mesin penjual otomatis?',
        options: [
          'つめたい のみもの',
          'あたたかい のみもの',
          'あまい ジュースだけ',
          'やすい のみもの',
        ],
        optionsId: [
          'Minuman dingin',
          'Minuman hangat',
          'Hanya jus manis',
          'Minuman murah',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menjelaskan tombol biru untuk minuman dingin dan tombol merah untuk minuman hangat (あかい ボタンは あたたかい のみものです).',
      },
      {
        questionJp: 'わたしは ふゆの あさ、なにを よく かいますか。',
        questionId: 'Apa yang sering dibeli penulis pada pagi hari di musim dingin?',
        options: [
          'つめたい むぎちゃ',
          'つめたい オレンジジュース',
          'あたたかい ミルクティー',
          'つめたい コーヒー',
        ],
        optionsId: [
          'Teh jelai dingin',
          'Jus jeruk dingin',
          'Teh susu hangat',
          'Kopi dingin',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan pada musim dingin sebelum berangkat sekolah, penulis membeli teh susu hangat untuk menghangatkan tangan (あたたかい ミルクティーを かって).',
      },
      {
        questionJp: 'きのうの あさ、まちがえて かった コーヒーを どう しましたか。',
        questionId: 'Diapakan kopi yang salah dibeli kemarin pagi?',
        options: [
          'ひるやすみに ともだちに あげた。',
          'さむかったですが、じぶんで ぜんぶ のんだ。',
          'いえに もって かえって あたためた。',
          'みせの ひとに かえて もらった。',
        ],
        optionsId: [
          'Diberikan kepada teman saat istirahat siang.',
          'Meskipun dingin, diminum sendiri semuanya.',
          'Dibawa pulang ke rumah lalu dihangatkan.',
          'Minta ditukar kepada pegawai toko.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis kopi tersebut diberikan kepada teman saat jam istirahat siang (その コーヒーは ひるやすみに ともだちに あげました).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Makan Malam Bersama di Restoran Keluarga',
    titleJp: 'ファミリーレストランでのばんごはん',
    paragraphs: [
      {
        jp: 'きんようびの ばん、かぞく よにんで ファミリーレストランへ いきました。ちちの しごとが はやく おわったからです。レストランは ひろくて、いろいろな りょうりが あります。わしょくも ようしょくも ちゅうかりょうりも ありますから、かぞく みんなの すきな ものが えらべます。まどの ちかくの おおきい せきに すわりました。',
        id: 'Pada hari Jumat malam, kami berempat sekeluarga pergi ke restoran keluarga. Itu karena pekerjaan ayah selesai lebih cepat. Restorannya luas dan memiliki berbagai macam masakan. Karena ada masakan Jepang, masakan Barat, dan masakan Tionghoa, semua anggota keluarga bisa memilih makanan kesukaannya. Kami duduk di tempat duduk besar dekat jendela.',
      },
      {
        jp: 'ちちは ぎゅうにくの ステーキと ごはんを たのみました。ははは やいた さかなと やさいサラダと みそしるを ちゅうもんしました。いもうとは ハンバーグと ポテトフライが すきなので、それを えらびました。わたしは からい カレーと つめたい おちゃに しました。じゅうごふんぐらいで、すべての りょうりが テーブルに とどきました。',
        id: 'Ayah memesan steik daging sapi dan nasi. Ibu memesan ikan bakar, salad sayur, dan sup miso. Adik perempuan saya suka daging burger (hamburg) dan kentang goreng, jadi dia memilih itu. Saya memilih kari pedas dan teh dingin. Dalam sekitar lima belas menit, semua masakan tiba di meja.',
      },
      {
        jp: 'みんな じぶんの りょうりを ほかの ひとにも すこし わけました。ははの さかなも ちちの ステーキも とても おいしかったです。しょくじの あとで、よにんで おおきな バニラアイスクリームを ふたつ たのみました。ちちと ははは あたたかい コーヒーも のみました。おなかも いっぱいに なって、とても たのしい きんようびの よるでした。',
        id: 'Semua orang juga berbagi sedikit masakannya kepada yang lain. Ikan milik ibu maupun steik milik ayah sangat enak. Setelah makan, kami berempat memesan dua porsi besar es krim vanila. Ayah dan ibu juga minum kopi hangat. Perut menjadi kenyang, dan itu adalah malam Jumat yang sangat menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして きんようびの ばんに レストランへ いきましたか。',
        questionId: 'Mengapa mereka pergi ke restoran pada Jumat malam?',
        options: [
          'いもうとの たんじょうびだったから',
          'ははが びょうきだったから',
          'いえに たべものが なかったから',
          'ちちの しごとが はやく おわったから',
        ],
        optionsId: [
          'Karena ulang tahun adik perempuan',
          'Karena ibu sedang sakit',
          'Karena di rumah tidak ada makanan',
          'Karena pekerjaan ayah selesai cepat',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menjelaskan mereka pergi ke restoran keluarga karena pekerjaan ayah selesai cepat (ちちの しごとが はやく おわったからです).',
      },
      {
        questionJp: 'ははは なにを ちゅうもんしましたか。',
        questionId: 'Apa yang dipesan oleh ibu?',
        options: [
          'やいた さかなと やさいサラダと みそしる',
          'ぎゅうにくの ステーキと ごはん',
          'ハンバーグと ポテトフライ',
          'からい カレーと つめたい おちゃ',
        ],
        optionsId: [
          'Ikan bakar, salad sayur, dan sup miso',
          'Steik daging sapi dan nasi',
          'Hamburg dan kentang goreng',
          'Kari pedas dan teh dingin',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua tertulis ibu memesan ikan bakar, salad sayur, dan sup miso (ははは やいた さかなと やさいサラダと みそしるを ちゅうもんしました).',
      },
      {
        questionJp: 'しょくじの あとで、なにを たべたり のんだり しましたか。',
        questionId: 'Setelah makan, apa yang mereka makan dan minum?',
        options: [
          'よにん それぞれ ケーキと ジュース',
          'よにんで アイスクリーム ふたつと、ちちと ははは コーヒー',
          'みんなで フルーツサラダと つめたい おちゃ',
          'いもうとだけ バニラアイスクリーム',
        ],
        optionsId: [
          'Masing-masing dari empat orang kue dan jus',
          'Berempat dua es krim, lalu ayah dan ibu minum kopi',
          'Semuanya salad buah dan teh dingin',
          'Hanya adik perempuan yang makan es krim vanila',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan mereka berempat memesan dua es krim vanila besar, dan ayah serta ibu juga minum kopi hangat.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Pesan dari Teman tentang Kantin Sekolah',
    titleJp: 'がっこうのしょくどうのメール',
    paragraphs: [
      {
        jp: 'アリさん、こんにちは。たかはしです。らいしゅうから がっこうの しょくどうで ひるごはんを たべたいと いって いましたね。きょうは しょくどうの おすすめの メニューを おしえます。しょくどうの りょうりは やすくて、りょうも おおいですから、がくせいに とても にんきが あります。まいにち ごひゃくえんぐらいで おなかいっぱい たべられます。',
        id: 'Halo Ali, ini Takahashi. Kamu bilang mulai minggu depan ingin makan siang di kantin sekolah ya. Hari ini saya akan memberi tahu menu rekomendasi di kantin. Masakan kantin murah dan porsinya juga banyak, sehingga sangat populer di kalangan siswa. Setiap hari dengan sekitar lima ratus yen kamu bisa makan sampai kenyang.',
      },
      {
        jp: 'わたしがいちばん すきなのは、すいようびの さかなの セットです。やいた さかなと ごはんと みそしると やさいが ついて います。きんようびの にくの セットも おいしいですが、すこし あぶらが おおいです。さかなの セットの ほうが かるくて、ごごの じゅぎょうで ねむく なりません。もちろん、うどんや カレーも まいにち あります。',
        id: 'Yang paling saya sukai adalah paket ikan hari Rabu. Sudah termasuk ikan bakar, nasi, sup miso, dan sayuran. Paket daging hari Jumat juga enak, tetapi agak banyak minyaknya. Paket ikan lebih ringan sehingga tidak membuat mengantuk saat pelajaran sore. Tentu saja, udon dan kari juga tersedia setiap hari.',
      },
      {
        jp: 'ひとつ きを つけて ほしい ことが あります。じゅうにじから じゅうにじはんまでは、しょくどうが とても こみます。せきが なかなか みつかりません。ですから、じゅうにじはんより あとに いく ほうが いいです。らいしゅうの すいようび、よかったら いっしょに たべましょう。',
        id: 'Ada satu hal yang ingin saya ingatkan agar kamu berhati-hati. Dari pukul dua belas sampai dua belas tiga puluh, kantin sangat ramai. Tempat duduknya sulit ditemukan. Oleh karena itu, lebih baik pergi setelah pukul dua belas tiga puluh. Hari Rabu minggu depan, kalau mau, ayo kita makan bersama.',
      },
    ],
    questions: [
      {
        questionJp: 'たかはしさんは どうして すいようびの さかなの セットが すきですか。',
        questionId: 'Mengapa Takahashi menyukai paket ikan hari Rabu?',
        options: [
          'きんようびの にくの セットより ずっと やすいから',
          'あぶらが おおくて、おなかいっぱいに なるから',
          'かるくて、ごごの じゅぎょうで ねむく ならないから',
          'すいようびしか しょくどうが あいて いないから',
        ],
        optionsId: [
          'Karena jauh lebih murah daripada paket daging hari Jumat',
          'Karena banyak minyaknya sehingga menjadi kenyang',
          'Karena ringan dan tidak membuat mengantuk di pelajaran sore',
          'Karena kantin hanya buka pada hari Rabu',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menjelaskan paket ikan lebih ringan sehingga tidak membuat mengantuk saat pelajaran sore (さかなの セットの ほうが かるくて、ごごの じゅぎょうで ねむく なりません).',
      },
      {
        questionJp: 'しょくどうで まいにち たべられる ものは どれですか。',
        questionId: 'Manakah makanan yang bisa dimakan setiap hari di kantin?',
        options: [
          'さかなの セット',
          'うどんと カレー',
          'にくの セット',
          'すしと ラーメン',
        ],
        optionsId: [
          'Paket ikan',
          'Udon dan kari',
          'Paket daging',
          'Sushi dan ramen',
        ],
        answerIdx: 1,
        exp: 'Di akhir paragraf kedua tertulis udon dan kari tersedia setiap hari (もちろん、うどんや カレーも まいにち あります).',
      },
      {
        questionJp: 'たかはしさんは なんじごろ しょくどうへ いくのが いいと いって いますか。',
        questionId: 'Sekitar pukul berapa Takahashi menyarankan pergi ke kantin?',
        options: [
          'じゅういちじはんの まえ',
          'ちょうど じゅうにじ',
          'じゅうにじから じゅうにじはんの あいだ',
          'じゅうにじはんより あと',
        ],
        optionsId: [
          'Sebelum pukul 11.30',
          'Tepat pukul 12.00',
          'Antara pukul 12.00 sampai 12.30',
          'Setelah pukul 12.30',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyarankan pergi setelah pukul 12.30 karena pukul 12.00–12.30 kantin sangat ramai (じゅうにじはんより あとに いく ほうが いいです).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Membuat Jus Buah di Pagi Minggu',
    titleJp: 'にちようびのフルーツジュース',
    paragraphs: [
      {
        jp: 'まいしゅう にちようびの あさ、わたしと いもうとは ふたりで フルーツジュースを つくります。ははが きのうの うちに いろいろな くだものを かって おいて くれます。きょうは バナナ、りんご、オレンジ、それに つめたい ぎゅうにゅうが ありました。わたしは くだものを きる しごとで、いもうとは ミキサーを うごかす しごとです。あさから だいどころが にぎやかに なります。',
        id: 'Setiap hari Minggu pagi, saya dan adik perempuan membuat jus buah berdua. Ibu sudah membelikan berbagai buah sejak kemarin. Hari ini ada pisang, apel, jeruk, dan susu dingin. Tugas saya adalah memotong buah, sedangkan tugas adik perempuan mengoperasikan blender. Sejak pagi dapur menjadi ramai.',
      },
      {
        jp: 'はじめに、バナナと ぎゅうにゅうで バナナジュースを つくりました。さとうを いれなくても、バナナが よく うれて いたので とても あまかったです。つぎに、りんごと オレンジで ふたつめの ジュースを つくりました。こちらは すこし すっぱくて、さっぱりした あじでした。ふたつの ジュースを コップに いれて、テーブルに ならべました。',
        id: 'Pertama-tama, kami membuat jus pisang dari pisang dan susu. Meskipun tidak menambahkan gula, karena pisangnya sudah matang sempurna rasanya sangat manis. Selanjutnya, kami membuat jus kedua dari apel dan jeruk. Yang ini sedikit asam dan rasanya segar. Kami menuang kedua jus ke dalam gelas dan menatanya di meja.',
      },
      {
        jp: 'ちちは りんごと オレンジの ジュースの ほうが すきだと いいました。ははと いもうとは あまい バナナジュースの ほうが おいしいと いいました。わたしは どちらも おいしくて、えらべませんでした。あたたかい トーストと いっしょに のむと、とても しあわせな きぶんに なります。らいしゅうは いちごで ジュースを つくって みたいです。',
        id: 'Ayah berkata bahwa dia lebih suka jus apel dan jeruk. Ibu dan adik perempuan berkata jus pisang yang manis lebih enak. Bagi saya keduanya enak sehingga tidak bisa memilih. Saat diminum bersama roti panggang hangat, rasanya sangat bahagia. Minggu depan saya ingin mencoba membuat jus dari stroberi.',
      },
    ],
    questions: [
      {
        questionJp: 'いもうとの しごとは なんですか。',
        questionId: 'Apa tugas adik perempuan?',
        options: [
          'ミキサーを うごかす こと',
          'くだものを ほうちょうで きる こと',
          'スーパーで くだものを かう こと',
          'トーストを やく こと',
        ],
        optionsId: [
          'Mengoperasikan blender',
          'Memotong buah dengan pisau',
          'Membeli buah di supermarket',
          'Memanggang roti',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan tugas penulis memotong buah dan tugas adik perempuan mengoperasikan blender (いもうとは ミキサーを うごかす しごとです).',
      },
      {
        questionJp: 'バナナジュースが あまかったのは なぜですか。',
        questionId: 'Mengapa jus pisang terasa manis?',
        options: [
          'さとうを たくさん いれたから',
          'あまい オレンジを まぜたから',
          'バナナが よく うれて いたから',
          'あまい アイスクリームを いれたから',
        ],
        optionsId: [
          'Karena memasukkan banyak gula',
          'Karena mencampurkan jeruk manis',
          'Karena pisangnya sudah matang sempurna',
          'Karena memasukkan es krim manis',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis meski tanpa gula, karena pisangnya sudah matang dengan baik, rasanya sangat manis (さとうを いれなくても、バナナが よく うれて いたので とても あまかったです).',
      },
      {
        questionJp: 'だれが りんごと オレンジの ジュースの ほうが すきですか。',
        questionId: 'Siapa yang lebih menyukai jus apel dan jeruk?',
        options: [
          'はは',
          'いもうと',
          'ははと いもうと',
          'ちち',
        ],
        optionsId: [
          'Ibu',
          'Adik perempuan',
          'Ibu dan adik perempuan',
          'Ayah',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyatakan ayah lebih suka jus apel dan jeruk (ちちは りんごと オレンジの ジュースの ほうが すきだと いいました).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Pengalaman Mencoba Masakan Pedas',
    titleJp: 'からいりょうりにちょうせん',
    paragraphs: [
      {
        jp: 'わたしは いままで からい たべものが あまり すきでは ありませんでした。いつも あまい カレーや やさしい あじの りょうりばかり たべて いました。でも、きのう クラスメートの ソンさんと タイりょうりの レストランへ いきました。ソンさんは からい りょうりが だいすきで、その みせを よく しって いました。わたしは すこし しんぱいでしたが、ちょうせんして みる ことにしました。',
        id: 'Sampai sekarang saya tidak terlalu menyukai makanan pedas. Saya selalu hanya makan kari manis atau masakan yang rasanya lembut. Namun, kemarin saya pergi ke restoran masakan Thailand bersama teman sekelas, Song. Song sangat menyukai masakan pedas dan sangat mengenal restoran itu. Saya agak khawatir, tetapi saya memutuskan untuk mencobanya.',
      },
      {
        jp: 'みせの ひとに「あまり からくない りょうりは ありますか」と ききました。みせの ひとは とりにくと やさいの いためものを すすめて くれました。ソンさんは とても からい スープと ごはんを ちゅうもんしました。わたしの りょうりが きて ひとくち たべると、すこし からかったですが、とても いい かおりが しました。あたたかい ごはんと いっしょに たべると、おもったより おいしかったです。',
        id: 'Saya bertanya kepada pegawai restoran, "Apakah ada masakan yang tidak terlalu pedas?" Pegawai restoran merekomendasikan tumis daging ayam dan sayuran. Song memesan sup yang sangat pedas dan nasi. Ketika masakan saya datang dan saya mencicipi sesuap, rasanya agak pedas tetapi aromanya sangat harum. Saat dimakan bersama nasi hangat, rasanya lebih enak dari yang saya kira.',
      },
      {
        jp: 'とちゅうで くちが あつく なったので、つめたい みずと あまい マンゴージュースを のみました。あまい ジュースを のむと、からさが すこし やわらぎました。ソンさんの スープも いっぱい もらいましたが、わたしには まだ からすぎました。でも、すこし からい りょうりの おいしさが わかって、うれしかったです。また ソンさんと いっしょに この レストランへ きたいです。',
        id: 'Di tengah makan mulut saya terasa panas, jadi saya minum air dingin dan jus mangga manis. Saat minum jus manis, rasa pedasnya sedikit berkurang. Saya juga mencoba sedikit sup milik Song, tetapi bagi saya itu masih terlalu pedas. Namun, saya senang bisa memahami kelezatan masakan yang sedikit pedas. Saya ingin datang lagi ke restoran ini bersama Song.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは みせの ひとに なにを ききましたか。',
        questionId: 'Apa yang ditanyakan penulis kepada pegawai restoran?',
        options: [
          'いちばん やすい りょうりは どれか',
          'あまり からくない りょうりは あるか',
          'マンゴージュースは つめたいか',
          'ソンさんの すきな スープは どれか',
        ],
        optionsId: [
          'Mana masakan yang paling murah',
          'Apakah ada masakan yang tidak terlalu pedas',
          'Apakah jus mangganya dingin',
          'Mana sup kesukaan Song',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyebutkan penulis bertanya kepada pegawai restoran apakah ada masakan yang tidak terlalu pedas (あまり からくない りょうりは ありますか).',
      },
      {
        questionJp: 'くちが あつく なった とき、わたしは なにを のみましたか。',
        questionId: 'Ketika mulutnya terasa panas, apa yang diminum penulis?',
        options: [
          'あたたかい おちゃと みず',
          'つめたい コーヒーと ぎゅうにゅう',
          'あまい オレンジジュースだけ',
          'つめたい みずと あまい マンゴージュース',
        ],
        optionsId: [
          'Teh hangat dan air',
          'Kopi dingin dan susu',
          'Hanya jus jeruk manis',
          'Air dingin dan jus mangga manis',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyatakan penulis minum air dingin dan jus mangga manis saat mulutnya terasa panas.',
      },
      {
        questionJp: 'この けいけんの あとで、わたしは どう おもいましたか。',
        questionId: 'Setelah pengalaman ini, bagaimana perasaan penulis?',
        options: [
          'すこし からい りょうりの おいしさが わかって、また きたいと おもった。',
          'ソンさんの スープが いちばん おいしかったと おもった。',
          'からい りょうりは もう にどと たべたくないと おもった。',
          'タイりょうりは あますぎると おもった。',
        ],
        optionsId: [
          'Merasa mengerti enaknya masakan agak pedas dan ingin datang lagi.',
          'Merasa sup milik Song adalah yang paling enak.',
          'Merasa tidak ingin makan masakan pedas lagi untuk kedua kalinya.',
          'Merasa masakan Thailand terlalu manis.',
        ],
        answerIdx: 0,
        exp: 'Di akhir paragraf ketiga, penulis senang bisa merasakan enaknya masakan yang sedikit pedas dan ingin datang lagi ke restoran itu bersama Song.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Pesta Takoyaki di Rumah Teman',
    titleJp: 'ともだちのいえでたこやきパーティー',
    paragraphs: [
      {
        jp: 'きのうの どようび、ともだちの さとうさんの いえで たこやきパーティーを しました。あつまったのは さとうさんと けんたさんと ユリさんと わたしの よにんです。わたしは にほんに きてから、じぶんで たこやきを つくるのは はじめてでした。テーブルの まんなかに たこやきを やく どうぐが おいて ありました。たこ、ねぎ、キャベツ、たまごなど、ざいりょうも ぜんぶ よういして ありました。',
        id: 'Hari Sabtu kemarin, kami mengadakan pesta takoyaki di rumah teman saya, Sato. Yang berkumpul ada empat orang: Sato, Kenta, Yuri, dan saya. Sejak datang ke Jepang, ini pertama kalinya saya membuat takoyaki sendiri. Di tengah meja sudah diletakkan alat pemanggang takoyaki. Semua bahan seperti gurita, daun bawang, kubis, dan telur juga sudah disiapkan.',
      },
      {
        jp: 'さとうさんは おおさかの しゅっしんですから、たこやきを つくるのが とても じょうずです。ほそい ぼうを つかって、くるくる きれいに まるく しました。わたしも やって みましたが、さいしょは うまく まわせませんでした。でも、さとうさんに おしえて もらって、さんかいめには きれいに まるく できました。みんなで わらいながら たくさん やきました。',
        id: 'Karena Sato berasal dari Osaka, dia sangat pandai membuat takoyaki. Dengan menggunakan tusuk kecil, dia memutarnya hingga bulat sempurna. Saya juga mencobanya, tetapi awalnya tidak bisa memutarnya dengan baik. Namun, setelah diajari Sato, pada percobaan ketiga saya bisa membuatnya bulat dengan rapi. Kami memanggang banyak sambil tertawa bersama.',
      },
      {
        jp: 'できたての たこやきに あまい ソースと マヨネーズを かけました。なかが とても あつかったので、ふうふう さましてから たべました。そとは カリッとして、なかは やわらかくて、ほんとうに おいしかったです。つめたい おちゃを のみながら、よにんで ごじゅっこも たべて しまいました。つぎは わたしの いえで おこのみやきを つくる やくそくを しました。',
        id: 'Di atas takoyaki yang baru matang, kami menuangkan saus manis dan mayones. Karena bagian dalamnya sangat panas, kami meniup-niup untuk mendinginkannya sebelum makan. Bagian luarnya renyah dan bagian dalamnya lembut, sungguh enak. Sambil minum teh dingin, kami berempat sampai menghabiskan lima puluh buah. Lain kali kami berjanji akan membuat okonomiyaki di rumah saya.',
      },
    ],
    questions: [
      {
        questionJp: 'だれが たこやきを つくるのが いちばん じょうずでしたか。',
        questionId: 'Siapa yang paling pandai membuat takoyaki?',
        options: [
          'わたし',
          'けんたさん',
          'さとうさん',
          'ユリさん',
        ],
        optionsId: [
          'Penulis',
          'Kenta',
          'Sato',
          'Yuri',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menjelaskan Sato berasal dari Osaka sehingga sangat pandai membuat takoyaki (さとうさんは おおさかの しゅっしんですから、たこやきを つくるのが とても じょうずです).',
      },
      {
        questionJp: 'わたしは なんかいめに きれいに まるく できましたか。',
        questionId: 'Pada percobaan ke berapa penulis bisa membulatkan takoyaki dengan rapi?',
        options: [
          'いっかいめ',
          'さんかいめ',
          'ごかいめ',
          'さいごまで できなかった',
        ],
        optionsId: [
          'Pertama kali',
          'Ketiga kali',
          'Kelima kali',
          'Tidak bisa sampai akhir',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua tertulis setelah diajari Sato, pada percobaan ketiga penulis bisa membuatnya bulat dengan rapi (さんかいめには きれいに まるく できました).',
      },
      {
        questionJp: 'よにんは つぎに どんな やくそくを しましたか。',
        questionId: 'Janji apa yang dibuat mereka berempat untuk selanjutnya?',
        options: [
          'おおさかへ りょこうに いく やくそく',
          'もう いちど さとうさんの いえで たこやきを つくる やくそく',
          'レストランで おこのみやきを たべる やくそく',
          'わたしの いえで おこのみやきを つくる やくそく',
        ],
        optionsId: [
          'Janji pergi berwisata ke Osaka',
          'Janji membuat takoyaki lagi di rumah Sato',
          'Janji makan okonomiyaki di restoran',
          'Janji membuat okonomiyaki di rumah penulis',
        ],
        answerIdx: 3,
        exp: 'Kalimat terakhir menyebutkan mereka berjanji akan membuat okonomiyaki di rumah penulis lain kali (つぎは わたしの いえで おこのみやきを つくる やくそくを しました).',
      },
    ],
    level: 'medium',
  },
];
