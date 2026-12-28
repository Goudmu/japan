import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_NATURE_PART2: QuizReadingRaw[] = [
  // =========================================================================
  // 1. Merawat Kucing Peliharaan di Rumah
  // =========================================================================
  {
    title: 'Merawat Kucing Peliharaan di Rumah',
    titleJp: 'うちのかわいいねこのせわ',
    paragraphs: [
      {
        jp: 'わたしの家には、ミカンという名前の小さいねこがいます。ミカンはちゃいろくて、目が大きくて、とてもかわいいです。去年の春に友だちの家からうちへ来ました。わたしはまいにちミカンのせわをしています。家族の中で、ミカンはわたしのことがいちばん好きです。',
        id: 'Di rumah saya ada seekor kucing kecil bernama Mikan. Mikan berwarna cokelat, matanya besar, dan sangat lucu. Musim semi tahun lalu ia datang ke rumah kami dari rumah teman. Setiap hari saya merawat Mikan. Di antara anggota keluarga, Mikan paling menyukai saya.',
      },
      {
        jp: '朝六時半に起きると、まずミカンにごはんと新しい水をあげます。ミカンは魚のごはんが大好きで、すぐにおいしそうに食べます。ごはんのあとで、ねこのトイレをきれいにそうじします。それから、やわらかいブラシでミカンの毛をとかします。ミカンは気もちよさそうに目をとじます。',
        id: 'Ketika bangun pukul enam tiga puluh pagi, pertama-tama saya memberi Mikan makanan dan air baru. Mikan sangat suka makanan ikan dan langsung memakannya dengan lahap. Setelah makan, saya membersihkan toilet kucing hingga bersih. Kemudian, saya menyisir bulu Mikan dengan sikat yang lembut. Mikan menutup matanya seolah merasa nyaman.',
      },
      {
        jp: '学校から帰ると、わたしはへやでミカンといっしょに遊びます。赤い小さいボールをなげると、ミカンは元気よく走って追いかけます。たくさん遊んだあとで、ミカンはわたしのひざの上でねます。あたたかくて、少しおもいですが、とてもしあわせな時間です。これからもずっと大切にそだてたいです。',
        id: 'Sepulang dari sekolah, saya bermain bersama Mikan di kamar. Saat saya melempar bola kecil berwarna merah, Mikan berlari dengan penuh semangat mengejarnya. Setelah banyak bermain, Mikan tidur di atas pangkuan saya. Meskipun hangat dan sedikit berat, itu adalah waktu yang sangat membahagiakan. Mulai sekarang pun saya ingin terus merawatnya dengan penuh kasih sayang.',
      },
    ],
    questions: [
      {
        questionJp: 'ミカンはいつわたしの家へ来ましたか。',
        questionId: 'Kapan Mikan datang ke rumah saya?',
        options: [
          '去年の春に来ました',
          '今年の夏に来ました',
          '去年の冬に来ました',
          '先週の日曜日に来ました',
        ],
        optionsId: [
          'Datang pada musim semi tahun lalu',
          'Datang pada musim panas tahun ini',
          'Datang pada musim dingin tahun lalu',
          'Datang pada hari Minggu minggu lalu',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「去年の春に友だちの家からうちへ来ました。」 (Datang ke rumah kami dari rumah teman pada musim semi tahun lalu).',
      },
      {
        questionJp: '朝、ごはんのあとで何をしますか。',
        questionId: 'Di pagi hari, apa yang dilakukan setelah memberi makan?',
        options: [
          '赤いボールで遊びます',
          '外へさんぽに行きます',
          'トイレをそうじして毛をとかします',
          'おふろに入れて体をあらいます',
        ],
        optionsId: [
          'Bermain dengan bola merah',
          'Pergi jalan-jalan ke luar',
          'Membersihkan toilet dan menyisir bulunya',
          'Memandikannya di bak mandi',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan 「ごはんのあとで、ねこのトイレをきれいにそうじします。それから、やわらかいブラシでミカンの毛をとかします。」 (Setelah makan, membersihkan toilet kucing lalu menyisir bulunya dengan sikat lembut).',
      },
      {
        questionJp: 'たくさん遊んだあとで、ミカンはどこでねますか。',
        questionId: 'Setelah banyak bermain, di mana Mikan tidur?',
        options: [
          'まどの近くのいすの上です',
          'わたしのひざの上です',
          'げんかんのくつのそばです',
          'だいどころのテーブルの下です',
        ],
        optionsId: [
          'Di atas kursi dekat jendela',
          'Di atas pangkuan saya',
          'Di dekat sepatu di pintu masuk',
          'Di bawah meja dapur',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga dijelaskan 「たくさん遊んだあとで、ミカンはわたしのひざの上でねます。」 (Setelah banyak bermain, Mikan tidur di atas pangkuan saya).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // 2. Pergi ke Akuarium Bersama Teman
  // =========================================================================
  {
    title: 'Pergi ke Akuarium Bersama Teman',
    titleJp: '友だちと行ったすいぞくかん',
    paragraphs: [
      {
        jp: '先週の土曜日、わたしは友だちのさとうさんとすいぞくかんへ行きました。その日は少しあつかったですが、すいぞくかんの中はすずしかったです。わたしたちは朝十時に電車で駅まで行って、そこから十分くらい歩きました。大きい建物の前には、子どもや家族がたくさんならんでいました。わたしはすいぞくかんへ行くのがはじめてだったので、わくわくしました。',
        id: 'Sabtu minggu lalu, saya pergi ke akuarium bersama teman saya, Sato. Hari itu sedikit panas, tetapi di dalam akuarium terasa sejuk. Kami pergi ke stasiun naik kereta pukul sepuluh pagi, lalu berjalan kaki sekitar sepuluh menit dari sana. Di depan gedung yang besar, banyak anak-anak dan keluarga sedang mengantre. Karena ini pertama kalinya saya pergi ke akuarium, saya sangat bersemangat.',
      },
      {
        jp: '中に入ると、とても大きい青いすいそうがありました。黄色やオレンジ色の小さい魚が、きらきら光りながらおよいでいました。大きいサメやゆっくりおよぐウミガメも近くで見ることができました。わたしたちはたくさん写真をとりました。さとうさんは青いクラゲを見て、「とてもきれいですね。」と言いました。',
        id: 'Ketika masuk ke dalam, terdapat tangki air biru yang sangat besar. Ikan-ikan kecil berwarna kuning dan jingga berenang sambil berkilauan. Kami juga dapat melihat hiu besar dan penyu laut yang berenang pelan dari dekat. Kami mengambil banyak foto. Sato melihat ubur-ubur biru dan berkata, "Sangat indah, ya."',
      },
      {
        jp: 'お昼ごはんのあとで、二時からイルカのショーを見ました。三びきのイルカが音楽に合わせて高くジャンプしました。前のせきにすわっていたので、少し水がかかって楽しかったです。帰る前に、おみやげの店で小さいペンギンのキーホルダーを買いました。さとうさんとまたいっしょに来たいです。',
        id: 'Setelah makan siang, kami menonton pertunjukan lumba-lumba mulai pukul dua. Tiga ekor lumba-lumba melompat tinggi mengikuti musik. Karena duduk di kursi depan, kami sedikit terciprat air dan terasa menyenangkan. Sebelum pulang, saya membeli gantungan kunci penguin kecil di toko suvenir. Saya ingin datang lagi bersama Sato.',
      },
    ],
    questions: [
      {
        questionJp: 'ふたりは駅からすいぞくかんまでどうやって行きましたか。',
        questionId: 'Bagaimana mereka berdua pergi dari stasiun ke akuarium?',
        options: [
          'バスで二十分行きました',
          'タクシーで五分行きました',
          '自転車で十五分行きました',
          '歩いて十分くらい行きました',
        ],
        optionsId: [
          'Pergi naik bus selama 20 menit',
          'Pergi naik taksi selama 5 menit',
          'Pergi naik sepeda selama 15 menit',
          'Pergi berjalan kaki sekitar 10 menit',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis 「わたしたちは朝十時に電車で駅まで行って、そこから十分くらい歩きました。」 (Kami pergi ke stasiun naik kereta pukul 10 pagi, lalu berjalan kaki sekitar 10 menit dari sana).',
      },
      {
        questionJp: 'イルカのショーは何時から始まりましたか。',
        questionId: 'Pertunjukan lumba-lumba dimulai pukul berapa?',
        options: [
          '朝十時からです',
          '午後二時からです',
          '午後四時からです',
          'お昼十二時からです',
        ],
        optionsId: [
          'Dari pukul 10 pagi',
          'Dari pukul 2 siang',
          'Dari pukul 4 sore',
          'Dari pukul 12 siang',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga disebutkan 「お昼ごはんのあとで、二時からイルカのショーを見ました。」 (Setelah makan siang, mereka menonton pertunjukan lumba-lumba mulai pukul dua).',
      },
      {
        questionJp: 'わたしは帰る前におみやげの店で何を買いましたか。',
        questionId: 'Apa yang saya beli di toko suvenir sebelum pulang?',
        options: [
          'ペンギンのキーホルダーを買いました',
          'イルカの大きいぬいぐるみを買いました',
          '魚の写真の本を買いました',
          '青いクラゲの絵はがきを買いました',
        ],
        optionsId: [
          'Membeli gantungan kunci penguin',
          'Membeli boneka lumba-lumba besar',
          'Membeli buku foto ikan',
          'Membeli kartu pos ubur-ubur biru',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga dijelaskan 「帰る前に、おみやげの店で小さいペンギンのキーホルダーを買いました。」 (Sebelum pulang, saya membeli gantungan kunci penguin kecil di toko suvenir).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 3. Catatan Harian Liburan Musim Panas di Pantai
  // =========================================================================
  {
    title: 'Catatan Harian Liburan Musim Panas di Pantai',
    titleJp: '夏休みの海の日記',
    paragraphs: [
      {
        jp: '八月十日、天気は晴れでした。今日から二日間、家族みんなで海へ旅行に来ました。朝早く父の車で出発して、お昼前にきれいな海につきました。空はとても青くて、白いすながまぶしかったです。あつい日でしたが、海からの風が気もちよかったです。',
        id: 'Tanggal 10 Agustus, cuacanya cerah. Mulai hari ini selama dua hari, seluruh keluarga datang berwisata ke pantai. Kami berangkat pagi-pagi dengan mobil ayah dan tiba di pantai yang indah sebelum tengah hari. Langit sangat biru, dan pasir putihnya menyilaukan. Meskipun hari yang panas, angin dari laut terasa menyegarkan.',
      },
      {
        jp: '午後、わたしは兄といっしょに海でたくさんおよぎました。水がすこしつめたくて、とても気もちがよかったです。およいだあとで、すなの上にすわってつめたいすいかを食べました。あまくてみずみずしくて、本当においしかったです。それから、白くて丸い小さいかいがらを十こくらいひろいました。',
        id: 'Pada siang hari, saya banyak berenang di laut bersama kakak laki-laki saya. Airnya sedikit dingin dan terasa sangat nyaman. Setelah berenang, kami duduk di atas pasir dan makan semangka dingin. Rasanya manis dan segar, sungguh lezat. Setelah itu, saya memungut sekitar sepuluh kerang kecil yang putih dan bulat.',
      },
      {
        jp: '夕方になると、海の色がオレンジ色に変わりました。太陽がゆっくり海のむこうにしずむのを見ました。とても静かで、絵のようにうつくしかったです。夜はホテルでおいしいさしみとてんぷらを食べました。明日は朝早く起きて、海べをさんぽしたいです。',
        id: 'Saat sore tiba, warna laut berubah menjadi jingga. Kami melihat matahari perlahan tenggelam di seberang laut. Suasananya sangat tenang dan indah seperti lukisan. Malam harinya kami makan sashimi dan tempura yang lezat di hotel. Besok saya ingin bangun pagi-pagi dan berjalan-jalan di tepi pantai.',
      },
    ],
    questions: [
      {
        questionJp: '家族は海へ何で行きましたか。',
        questionId: 'Keluarga pergi ke pantai naik apa?',
        options: [
          '大きいバスで行きました',
          '速い電車で行きました',
          '父の車で行きました',
          '白いふねで行きました',
        ],
        optionsId: [
          'Pergi naik bus besar',
          'Pergi naik kereta cepat',
          'Pergi naik mobil ayah',
          'Pergi naik kapal putih',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis 「朝早く父の車で出発して、お昼前にきれいな海につきました。」 (Berangkat pagi-pagi dengan mobil ayah dan tiba di pantai sebelum tengah hari).',
      },
      {
        questionJp: '海でおよいだあとで、何を食べましたか。',
        questionId: 'Setelah berenang di laut, apa yang mereka makan?',
        options: [
          'つめたいすいかを食べました',
          'あついラーメンを食べました',
          'あまいアイスクリームを食べました',
          'おいしいおべんとうを食べました',
        ],
        optionsId: [
          'Makan semangka dingin',
          'Makan ramen panas',
          'Makan es krim manis',
          'Makan bekal makanan yang enak',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan 「およいだあとで、すなの上にすわってつめたいすいかを食べました。」 (Setelah berenang, mereka duduk di atas pasir dan makan semangka dingin).',
      },
      {
        questionJp: '明日の朝、わたしは何をしたいですか。',
        questionId: 'Besok pagi, apa yang ingin saya lakukan?',
        options: [
          'もう一度すいかを買いたいです',
          'ホテルのプールでおよぎたいです',
          'おみやげの店でかいがらを買いたいです',
          '朝早く起きて海べをさんぽしたいです',
        ],
        optionsId: [
          'Ingin membeli semangka sekali lagi',
          'Ingin berenang di kolam renang hotel',
          'Ingin membeli kerang di toko suvenir',
          'Ingin bangun pagi-pagi dan jalan-jalan di tepi pantai',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「明日は朝早く起きて、海べをさんぽしたいです。」 (Besok saya ingin bangun pagi-pagi dan berjalan-jalan di tepi pantai).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // 4. Mendaki Gunung Kecil di Musim Gugur
  // =========================================================================
  {
    title: 'Mendaki Gunung Kecil di Musim Gugur',
    titleJp: '秋の小さい山のぼり',
    paragraphs: [
      {
        jp: '十月のすずしい日曜日に、わたしは町の近くにある小さい山へのぼりました。その山は高くないので、子どもやおとしよりもよくのぼります。朝九時に家を出て、歩いて山のいりぐちまで行きました。空は高く晴れていて、白い雲がゆっくりうごいていました。秋の風はすずしくて、歩くのにちょうどよかったです。',
        id: 'Pada hari Minggu yang sejuk di bulan Oktober, saya mendaki gunung kecil yang ada di dekat kota. Karena gunung itu tidak tinggi, anak-anak dan orang lanjut usia pun sering mendakinya. Saya keluar rumah pukul sembilan pagi dan berjalan kaki sampai pintu masuk gunung. Langit cerah tinggi, dan awan putih bergerak perlahan. Angin musim gugur terasa sejuk dan sangat pas untuk berjalan kaki.',
      },
      {
        jp: '山の道には、赤や黄色のかわいい葉がたくさん落ちていました。歩くと、足の下でかさかさと音がしました。木のねもとには、小さいどんぐりもたくさんありました。わたしはきれいな赤い葉を三まいひろって、ノートにはさみました。途中で会った人たちと、「こんにちは。」と元気にあいさつしました。',
        id: 'Di jalan gunung, banyak daun lucu berwarna merah dan kuning yang berguguran. Ketika berjalan, terdengar bunyi gemerisik di bawah kaki. Di pangkal pohon, ada juga banyak biji ek kecil. Saya memungut tiga helai daun merah yang indah lalu menyelipkannya ke dalam buku catatan. Dengan orang-orang yang ditemui di tengah jalan, saya menyapa dengan semangat, "Halo."',
      },
      {
        jp: '一時間くらいで山の上につきました。上には小さいベンチが三つあって、わたしの住んでいる町がよく見えました。ベンチにすわって、母が作ってくれたおにぎりとあたたかいお茶をいただきました。外で食べるおにぎりは、いつもよりずっとおいしかったです。午後一時ごろにゆっくり山をおりて、元気に家へ帰りました。',
        id: 'Dalam waktu sekitar satu jam, saya tiba di puncak gunung. Di atas ada tiga bangku kecil, dan kota tempat saya tinggal terlihat dengan jelas. Saya duduk di bangku lalu menyantap onigiri buatan ibu dan teh hangat. Onigiri yang dimakan di luar terasa jauh lebih enak daripada biasanya. Sekitar pukul satu siang saya turun gunung perlahan dan pulang ke rumah dengan bugar.',
      },
    ],
    questions: [
      {
        questionJp: 'この山はどうして子どもやおとしよりもよくのぼりますか。',
        questionId: 'Mengapa anak-anak dan orang lanjut usia juga sering mendaki gunung ini?',
        options: [
          'バスで上まで行けるからです',
          '山が高くなくてのぼりやすいからです',
          '上に大きいレストランがあるからです',
          '冬でもあたたかいからです',
        ],
        optionsId: [
          'Karena bisa naik bus sampai atas',
          'Karena gunungnya tidak tinggi dan mudah didaki',
          'Karena ada restoran besar di atas',
          'Karena tetap hangat meski musim dingin',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「その山は高くないので、子どもやおとしよりもよくのぼります。」 (Karena gunung itu tidak tinggi, anak-anak dan lansia pun sering mendakinya).',
      },
      {
        questionJp: 'わたしは山の道で何を三まいひろいましたか。',
        questionId: 'Apa yang saya pungut sebanyak tiga helai di jalan gunung?',
        options: [
          '小さい白い花です',
          '丸い小さい石です',
          'ちゃいろいどんぐりです',
          'きれいな赤い葉です',
        ],
        optionsId: [
          'Bunga putih kecil',
          'Batu kecil yang bulat',
          'Biji ek berwarna cokelat',
          'Daun merah yang indah',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua disebutkan 「わたしはきれいな赤い葉を三まいひろって、ノートにはさみました。」 (Saya memungut tiga helai daun merah yang indah lalu menyelipkannya ke buku catatan).',
      },
      {
        questionJp: '山の上で何を食べましたか。',
        questionId: 'Apa yang dimakan di puncak gunung?',
        options: [
          '店で買ったパンとコーヒーです',
          '友だちと分けたサンドイッチです',
          '母が作ってくれたおにぎりです',
          'きのう作ったカレーライスです',
        ],
        optionsId: [
          'Roti dan kopi yang dibeli di toko',
          'Roti lapis yang dibagi bersama teman',
          'Onigiri yang dibuatkan oleh ibu',
          'Nasi kari yang dibuat kemarin',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga dijelaskan 「ベンチにすわって、母が作ってくれたおにぎりとあたたかいお茶をいただきました。」 (Duduk di bangku lalu menyantap onigiri buatan ibu dan teh hangat).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 5. Festival Kembang Api di Musim Panas
  // =========================================================================
  {
    title: 'Festival Kembang Api di Musim Panas',
    titleJp: '夏の花火たいかい',
    paragraphs: [
      {
        jp: 'きのうの夜、大きい川の近くで夏の花火たいかいがありました。わたしはあねといっしょに青いゆかたを着て出かけました。夕方六時に川べにつきましたが、もう人がとてもおおぜいいました。川のそばには、やきそばやかきごおりを売る店がたくさんならんでいました。わたしたちはつめたいいちごのかきごおりを買って食べました。',
        id: 'Tadi malam, ada festival kembang api musim panas di dekat sungai besar. Saya pergi bersama kakak perempuan saya dengan mengenakan yukata biru. Kami tiba di tepi sungai pukul enam sore, tetapi sudah ada sangat banyak orang. Di dekat sungai berjejer banyak kedai yang menjual yakisoba dan es serut. Kami membeli dan memakan es serut stroberi yang dingin.',
      },
      {
        jp: '七時半になると、くらい空に大きい音といっしょに花火が上がりました。赤、青、黄色、みどりなど、いろいろな色の花が夜空にさきました。大きい丸い花火や、ハートのかたちの花火もありました。川の水にも花火の光がうつって、本当にきれいでした。まわりの人たちも「わあ、きれい。」と言ってよろこんでいました。',
        id: 'Ketika pukul tujuh tiga puluh tiba, kembang api meluncur ke langit gelap disertai suara keras. Bunga berbagai warna seperti merah, biru, kuning, dan hijau mekar di langit malam. Ada kembang api bulat besar dan ada juga kembang api berbentuk hati. Cahaya kembang api juga memantul di air sungai dan sungguh indah. Orang-orang di sekitar pun berkata "Wah, indahnya" dengan gembira.',
      },
      {
        jp: '花火たいかいは一時間くらいつづきました。さいごに、金色の花火が何十ぱつもいっせいに上がって、空が昼のように明るくなりました。九時前に終わってから、わたしたちは駅までゆっくり歩きました。駅はこんでいましたが、ゆかたで見た花火はわすれられない思い出になりました。来年の夏もまたあねと見に来たいです。',
        id: 'Festival kembang api berlangsung sekitar satu jam. Di bagian akhir, puluhan kembang api berwarna emas meluncur serentak hingga langit menjadi terang seperti siang hari. Setelah selesai sebelum pukul sembilan, kami berjalan pelan menuju stasiun. Meskipun stasiun ramai, kembang api yang dilihat dengan memakai yukata menjadi kenangan tak terlupakan. Musim panas tahun depan saya ingin datang melihatnya lagi bersama kakak perempuan saya.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしたちは川のそばの店で何を買って食べましたか。',
        questionId: 'Apa yang kami beli dan makan di kedai dekat sungai?',
        options: [
          'いちごのかきごおりです',
          'あたたかいやきそばです',
          'あまいりんごあめです',
          'つめたいアイスクリームです',
        ],
        optionsId: [
          'Es serut stroberi',
          'Yakisoba hangat',
          'Permen apel manis',
          'Es krim dingin',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「わたしたちはつめたいいちごのかきごおりを買って食べました。」 (Kami membeli dan memakan es serut stroberi yang dingin).',
      },
      {
        questionJp: '花火は何時に始まりましたか。',
        questionId: 'Pukul berapa kembang api dimulai?',
        options: [
          '夕方六時です',
          '夜七時半です',
          '夜八時半です',
          '夜九時です',
        ],
        optionsId: [
          'Pukul 6 sore',
          'Pukul 7.30 malam',
          'Pukul 8.30 malam',
          'Pukul 9 malam',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan 「七時半になると、くらい空に大きい音といっしょに花火が上がりました。」 (Saat pukul 7.30 tiba, kembang api meluncur ke langit gelap).',
      },
      {
        questionJp: '花火たいかいのさいごはどうでしたか。',
        questionId: 'Bagaimana bagian akhir festival kembang api?',
        options: [
          '急に雨がふって早く終わりました',
          '青い花火が一ぱつだけ上がりました',
          '音楽といっしょにふねが通りました',
          '金色の花火がたくさん上がって明るくなりました',
        ],
        optionsId: [
          'Tiba-tiba turun hujan dan berakhir lebih cepat',
          'Hanya satu kembang api biru yang meluncur',
          'Kapal melintas diiringi musik',
          'Banyak kembang api emas meluncur hingga langit menjadi terang',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga dijelaskan 「さいごに、金色の花火が何十ぱつもいっせいに上がって、空が昼のように明るくなりました。」 (Di akhir, puluhan kembang api emas meluncur serentak hingga langit terang seperti siang).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // 6. Prakiraan Cuaca Minggu Ini dan Pakaian
  // =========================================================================
  {
    title: 'Prakiraan Cuaca Minggu Ini dan Pakaian',
    titleJp: '今週の天気よほうとふく',
    paragraphs: [
      {
        jp: '今朝、朝ごはんを食べながらテレビで今週の天気よほうを見ました。今週は日によって天気が大きく変わるそうです。月曜日と火曜日はよく晴れて、昼は二十五どくらいまであたたかくなります。あせをかきやすいので、うすい白いシャツやはんそでのふくがいいと言っていました。わたしは今日、すずしい白いシャツを着て学校へ行きます。',
        id: 'Pagi ini, sambil makan sarapan saya menonton prakiraan cuaca minggu ini di TV. Katanya minggu ini cuaca akan berubah besar tergantung harinya. Hari Senin dan Selasa akan cerah sekali, dan siang hari menjadi hangat sampai sekitar 25 derajat. Dikatakan bahwa karena mudah berkeringat, kemeja putih tipis atau pakaian berlengan pendek itu cocok. Hari ini saya pergi ke sekolah mengenakan kemeja putih yang sejuk.',
      },
      {
        jp: 'しかし、水曜日と木曜日はくもりや雨の天気になります。特に木曜日の朝は強い雨がふるそうです。気温も十六どくらいまで下がって、少しさむくなります。ですから、かさやレインコートを持って出かけなければなりません。ながそでのセーターや上ぎを着たほうがいいです。',
        id: 'Akan tetapi, hari Rabu dan Kamis cuacanya akan mendung dan hujan. Terutama Kamis pagi katanya akan turun hujan deras. Suhu udara juga turun sampai sekitar 16 derajat sehingga menjadi sedikit dingin. Oleh karena itu, kita harus berangkat dengan membawa payung atau jas hujan. Sebaiknya mengenakan sweter lengan panjang atau jaket.',
      },
      {
        jp: '金曜日には雨がやんで、午後からまた太陽が出るそうです。土曜日と日曜日はきれいな晴れになりますが、朝と夜はすずしい風がふきます。外へ遊びに行くときは、かるい上ぎを一まい持っていくと安心です。天気よほうをまいにちチェックすると、着るふくをえらびやすいです。かぜをひかないように気をつけたいと思います。',
        id: 'Pada hari Jumat hujannya akan reda, dan mulai siang hari matahari akan muncul kembali. Hari Sabtu dan Minggu akan cerah dengan indah, tetapi pagi dan malam bertiup angin sejuk. Saat pergi bermain ke luar, akan lebih tenang jika membawa satu jaket ringan. Jika mengecek prakiraan cuaca setiap hari, mudah untuk memilih pakaian yang dikenakan. Saya ingin berhati-hati agar tidak masuk angin.',
      },
    ],
    questions: [
      {
        questionJp: '強い雨がふるのはいつですか。',
        questionId: 'Kapan hujan deras akan turun?',
        options: [
          '月曜日の午後です',
          '火曜日の夜です',
          '木曜日の朝です',
          '土曜日の夕方です',
        ],
        optionsId: [
          'Senin siang',
          'Selasa malam',
          'Kamis pagi',
          'Sabtu sore',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis 「特に木曜日の朝は強い雨がふるそうです。」 (Terutama Kamis pagi katanya akan turun hujan deras).',
      },
      {
        questionJp: '水曜日と木曜日にどんなふくを着たほうがいいですか。',
        questionId: 'Pakaian seperti apa yang sebaiknya dikenakan pada hari Rabu dan Kamis?',
        options: [
          'はんそでのTシャツです',
          'うすい白いシャツです',
          '青いゆかたです',
          'ながそでのセーターや上ぎです',
        ],
        optionsId: [
          'Kaus lengan pendek',
          'Kemeja putih tipis',
          'Yukata biru',
          'Sweter lengan panjang atau jaket',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua disebutkan 「ながそでのセーターや上ぎを着たほうがいいです。」 (Sebaiknya mengenakan sweter lengan panjang atau jaket).',
      },
      {
        questionJp: '土曜日と日曜日の天気はどうなりますか。',
        questionId: 'Bagaimana cuaca pada hari Sabtu dan Minggu?',
        options: [
          '晴れですが朝と夜はすずしい風がふきます',
          '一日中強い雨がふります',
          'くもりでとてもあつくなります',
          '朝から雪がふってさむくなります',
        ],
        optionsId: [
          'Cerah tetapi pagi dan malam bertiup angin sejuk',
          'Turun hujan deras sepanjang hari',
          'Mendung dan menjadi sangat panas',
          'Turun salju sejak pagi dan menjadi dingin',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga dijelaskan 「土曜日と日曜日はきれいな晴れになりますが、朝と夜はすずしい風がふきます。」 (Sabtu dan Minggu cerah indah, tetapi pagi dan malam bertiup angin sejuk).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 7. Bunga Sakura Bulan April di Taman Kota
  // =========================================================================
  {
    title: 'Bunga Sakura Bulan April di Taman Kota',
    titleJp: '四月の町の公園のさくら',
    paragraphs: [
      {
        jp: '四月になって、町の公園のさくらがまんかいになりました。きのうの午後、わたしはクラスの友だち五人といっしょに公園へ行きました。わたしたちは新しいクラスになったばかりなので、みんなでお花見をすることにしました。公園のいりぐちから長い道に、さくらの木が五十本くらいならんでいます。道の上がピンク色のトンネルのようになっていました。',
        id: 'Memasuki bulan April, bunga sakura di taman kota telah mekar penuh. Kemarin siang, saya pergi ke taman bersama lima teman sekelas. Karena kami baru saja masuk kelas baru, kami memutuskan untuk mengadakan hanami bersama-sama. Di jalan panjang dari pintu masuk taman, berjejer sekitar lima puluh pohon sakura. Bagian atas jalan tampak seperti terowongan berwarna merah muda.',
      },
      {
        jp: 'わたしたちは大きいさくらの木の下に青いシートをしきました。みんなで持ちよったサンドイッチやおかし、あまいだんごを食べました。あたたかい緑茶を飲みながら、好きな音楽やスポーツの話をしました。ときどきやさしい風がふいて、花びらがお茶のコップの中に入りました。それを見て、みんなで楽しく笑いました。',
        id: 'Kami menggelar tikar biru di bawah pohon sakura yang besar. Kami memakan roti lapis, camilan, dan dango manis yang dibawa masing-masing. Sambil minum teh hijau hangat, kami mengobrol tentang musik dan olahraga favorit. Sesekali angin lembut bertiup, lalu kelopak bunga masuk ke dalam gelas teh. Melihat hal itu, kami semua tertawa dengan gembira.',
      },
      {
        jp: 'そのあとで、さくらの木の前でクラスの友だちと写真をとりました。近くにいたおばあさんがわたしたちの写真をとってくれました。公園には小さい子どもや犬をつれた人もいて、とてもにぎやかでした。四時のチャイムが鳴ってから、ごみをきちんとまとめて帰りました。新しい友だちとすぐになかよくなれて、とてもうれしかったです。',
        id: 'Setelah itu, kami berfoto bersama teman-teman sekelas di depan pohon sakura. Seorang nenek yang berada di dekat situ memotretkan kami. Di taman juga ada anak-anak kecil dan orang yang membawa anjing, sehingga sangat ramai. Setelah bel pukul empat berbunyi, kami merapikan sampah dengan baik lalu pulang. Saya sangat senang bisa segera akrab dengan teman-teman baru.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはだれといっしょに公園へ行きましたか。',
        questionId: 'Saya pergi ke taman bersama siapa?',
        options: [
          '父と母といっしょに行きました',
          'クラスの友だち五人といっしょに行きました',
          'いもうとと犬といっしょに行きました',
          '一人で歩いて行きました',
        ],
        optionsId: [
          'Pergi bersama ayah dan ibu',
          'Pergi bersama lima teman sekelas',
          'Pergi bersama adik perempuan dan anjing',
          'Pergi berjalan kaki sendirian',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「きのうの午後、わたしはクラスの友だち五人といっしょに公園へ行きました。」 (Kemarin siang, saya pergi ke taman bersama lima teman sekelas).',
      },
      {
        questionJp: 'やさしい風がふいたとき、何が起きましたか。',
        questionId: 'Apa yang terjadi ketika angin lembut bertiup?',
        options: [
          '花びらがお茶のコップの中に入りました',
          '青いシートが遠くへとんでいきました',
          '急に雨がふりはじめました',
          '小さい鳥がだんごを食べに来ました',
        ],
        optionsId: [
          'Kelopak bunga masuk ke dalam gelas teh',
          'Tikar biru terbang jauh',
          'Tiba-tiba hujan mulai turun',
          'Burung kecil datang memakan dango',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan 「ときどきやさしい風がふいて、花びらがお茶のコップの中に入りました。」 (Sesekali angin lembut bertiup dan kelopak bunga masuk ke dalam gelas teh).',
      },
      {
        questionJp: 'だれがわたしたちの写真をとってくれましたか。',
        questionId: 'Siapa yang memotretkan kami?',
        options: [
          '学校の先生です',
          '公園の店の店員です',
          '近くにいたおばあさんです',
          '犬をつれていたおじさんです',
        ],
        optionsId: [
          'Guru sekolah',
          'Pegawai toko taman',
          'Nenek yang ada di dekat situ',
          'Paman yang membawa anjing',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga dijelaskan 「近くにいたおばあさんがわたしたちの写真をとってくれました。」 (Seorang nenek yang berada di dekat situ memotretkan kami).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 8. Hujan Deras Mendadak di Sore Hari
  // =========================================================================
  {
    title: 'Hujan Deras Mendadak di Sore Hari',
    titleJp: '夕方の急な強い雨',
    paragraphs: [
      {
        jp: 'きのうの朝はとてもいい天気でした。空は青くて、太陽が明るく光っていました。ですから、わたしはかさを持たないで学校へ行きました。お昼休みもずっと晴れていて、友だちと外でサッカーをしました。夕方に雨がふるなんて、ぜんぜん思いませんでした。',
        id: 'Kemarin pagi cuacanya sangat bagus. Langitnya biru dan matahari bersinar terang. Oleh karena itu, saya pergi ke sekolah tanpa membawa payung. Saat istirahat siang pun terus cerah, dan saya bermain sepak bola di luar bersama teman-teman. Saya sama sekali tidak menyangka sore harinya akan turun hujan.',
      },
      {
        jp: 'しかし、四時ごろに学校を出て歩いていると、急に空がくらくなりました。つめたい風が強くふいて、黒い雲がどんどんふえました。それから五分くらいで、ざあざあと強い雨がふりはじめました。かみなりの音も聞こえて、少しこわかったです。わたしは走って近くのコンビニに入りました。',
        id: 'Akan tetapi, ketika saya keluar sekolah dan berjalan sekitar pukul empat, tiba-tiba langit menjadi gelap. Angin dingin bertiup kencang, dan awan hitam makin bertambah dengan cepat. Sekitar lima menit kemudian, hujan deras mulai turun dengan bunyi gemuruh. Suara petir pun terdengar sehingga terasa sedikit menakutkan. Saya berlari masuk ke minimarket terdekat.',
      },
      {
        jp: 'コンビニのまどから外を見ると、道が川のようになっていました。二十分くらい待ちましたが、雨はなかなかやみませんでした。しかたがないので、コンビニで五百円のとうめいなかさを買いました。かさをさして家へ帰りましたが、くつとくつ下がぬれてしまいました。これから夏は小さいおりたたみのかさをかばんに入れておきたいです。',
        id: 'Saat melihat ke luar dari jendela minimarket, jalanan sudah seperti sungai. Saya menunggu sekitar dua puluh menit, tetapi hujan tidak kunjung reda. Karena tidak ada pilihan lain, saya membeli payung transparan seharga lima ratus yen di minimarket. Saya pulang ke rumah memakai payung, tetapi sepatu dan kaus kaki saya tetap basah. Mulai sekarang saat musim panas, saya ingin selalu menyimpan payung lipat kecil di dalam tas.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして朝、かさを持たないで学校へ行きましたか。',
        questionId: 'Mengapa pagi hari saya pergi ke sekolah tanpa membawa payung?',
        options: [
          'かさがこわれていたからです',
          '学校にかさがおいてあったからです',
          '父が車でむかえに来るからです',
          '朝はとてもいい天気だったからです',
        ],
        optionsId: [
          'Karena payungnya sedang rusak',
          'Karena sudah ada payung di sekolah',
          'Karena ayah akan menjemput naik mobil',
          'Karena pagi hari cuacanya sangat bagus',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis 「きのうの朝はとてもいい天気でした。... ですから、わたしはかさを持たないで学校へ行きました。」 (Kemarin pagi cuacanya sangat bagus, sehingga saya pergi ke sekolah tanpa membawa payung).',
      },
      {
        questionJp: '強い雨がふりはじめたとき、わたしはどこに入りましたか。',
        questionId: 'Ketika hujan deras mulai turun, ke mana saya masuk?',
        options: [
          '学校のとしょかんです',
          '駅のきっさてんです',
          '近くのコンビニです',
          '友だちの家です',
        ],
        optionsId: [
          'Perpustakaan sekolah',
          'Kedai kopi stasiun',
          'Minimarket terdekat',
          'Rumah teman',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan 「わたしは走って近くのコンビニに入りました。」 (Saya berlari masuk ke minimarket terdekat).',
      },
      {
        questionJp: 'わたしはコンビニで何を買いましたか。',
        questionId: 'Apa yang saya beli di minimarket?',
        options: [
          'あたらしいくつ下を買いました',
          '五百円のとうめいなかさを買いました',
          'あたたかいお茶とパンを買いました',
          '小さいおりたたみのかさを買いました',
        ],
        optionsId: [
          'Membeli kaus kaki baru',
          'Membeli payung transparan 500 yen',
          'Membeli teh hangat dan roti',
          'Membeli payung lipat kecil',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga dijelaskan 「しかたがないので、コンビニで五百円のとうめいなかさを買いました。」 (Karena tidak ada pilihan lain, saya membeli payung transparan seharga 500 yen di minimarket).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 9. Pertama Kali Melihat Salju di Musim Dingin
  // =========================================================================
  {
    title: 'Pertama Kali Melihat Salju di Musim Dingin',
    titleJp: 'はじめて見た冬の雪',
    paragraphs: [
      {
        jp: 'わたしの国は一年中あついので、わたしは雪を見たことがありませんでした。去年の九月に日本へりゅうがくに来て、はじめてさむい冬をむかえました。一月のあさ、へやがいつもより静かだったので、早く目がさめました。カーテンをあけると、外で白い雪がひらひらふっていました。木も道も家のやねも、みんな白くなっていました。',
        id: 'Karena negara saya panas sepanjang tahun, saya belum pernah melihat salju. Bulan September tahun lalu saya datang belajar ke Jepang dan mengalami musim dingin yang dingin untuk pertama kalinya. Suatu pagi di bulan Januari, karena kamar terasa lebih sunyi daripada biasanya, saya terbangun lebih awal. Ketika membuka tirai, salju putih sedang turun melayang-layang di luar. Pohon, jalanan, dan atap rumah semuanya telah menjadi putih.',
      },
      {
        jp: 'わたしはとてもうれしくて、すぐにあついコートとてぶくろを着て外へ出ました。雪にさわると、こおりのようにつめたかったです。しかし、とてもやわらかくて、手の上ですぐにとけました。空を見上げると、白い雪がわたしの顔にやさしくあたりました。いっしょに住んでいるりょうの友だちも出てきて、みんなで写真をとりました。',
        id: 'Saya sangat gembira lalu segera mengenakan mantel tebal dan sarung tangan untuk keluar. Saat menyentuh salju, rasanya dingin seperti es. Akan tetapi, salju itu sangat lembut dan langsung mencair di atas tangan. Ketika menengadah ke langit, salju putih menyentuh wajah saya dengan lembut. Teman-teman asrama yang tinggal bersama juga keluar, dan kami semua berfoto bersama.',
      },
      {
        jp: 'わたしたちはりょうの庭で小さいゆきだるまを作りました。石で目を作って、小さい木のえだで手をつけました。とてもかわいいゆきだるまができました。そのあとで、あたたかいへやにもどって、みんなでホットココアを飲みました。はじめて雪を見た日のことは、一生わすれないと思います。',
        id: 'Kami membuat boneka salju kecil di halaman asrama. Kami membuat matanya dari batu dan memasang tangannya dengan ranting pohon kecil. Terciptalah boneka salju yang sangat lucu. Setelah itu, kami kembali ke kamar yang hangat lalu minum cokelat panas bersama. Saya rasa hari pertama kali melihat salju ini tidak akan pernah saya lupakan seumur hidup.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして雪を見たことがありませんでしたか。',
        questionId: 'Mengapa saya belum pernah melihat salju sebelumnya?',
        options: [
          'わたしの国は一年中あついからです',
          '冬はいつも外に出ないからです',
          'わたしの国は雨ばかりふるからです',
          'まだ小さい子どもだからです',
        ],
        optionsId: [
          'Karena negara saya panas sepanjang tahun',
          'Karena saat musim dingin selalu tidak keluar rumah',
          'Karena di negara saya selalu turun hujan',
          'Karena masih anak kecil',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「わたしの国は一年中あついので、わたしは雪を見たことがありませんでした。」 (Karena negara saya panas sepanjang tahun, saya belum pernah melihat salju).',
      },
      {
        questionJp: 'ゆきだるまの目は何で作りましたか。',
        questionId: 'Mata boneka salju dibuat dari apa?',
        options: [
          '小さい木のえだで作りました',
          '赤いボタンで作りました',
          '黒いてぶくろで作りました',
          '石で作りました',
        ],
        optionsId: [
          'Dibuat dari ranting pohon kecil',
          'Dibuat dari kancing merah',
          'Dibuat dari sarung tangan hitam',
          'Dibuat dari batu',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga disebutkan 「石で目を作って、小さい木のえだで手をつけました。」 (Mereka membuat mata dari batu dan memasang tangan dengan ranting pohon kecil).',
      },
      {
        questionJp: 'ゆきだるまを作ったあとで、みんなで何を飲みましたか。',
        questionId: 'Setelah membuat boneka salju, apa yang mereka minum bersama?',
        options: [
          'つめたいジュースです',
          'あたたかい緑茶です',
          'ホットココアです',
          'あまいミルクティーです',
        ],
        optionsId: [
          'Jus dingin',
          'Teh hijau hangat',
          'Cokelat panas',
          'Teh susu manis',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga dijelaskan 「そのあとで、あたたかいへやにもどって、みんなでホットココアを飲みました。」 (Setelah itu, mereka kembali ke kamar yang hangat lalu minum cokelat panas bersama).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 10. Piknik Hari Minggu yang Batal Karena Cuaca Buruk
  // =========================================================================
  {
    title: 'Piknik Hari Minggu yang Batal Karena Cuaca Buruk',
    titleJp: '悪い天気でやめたピクニック',
    paragraphs: [
      {
        jp: '先週の日曜日、わたしは友だち三人といっしょに大きい公園へピクニックに行くやくそくをしていました。土曜日の夜、わたしはたまごのサンドイッチとからあげをたくさん作りました。リンゴジュースと大きいシートもじゅんびして、とてもたのしみにしていました。日曜日の朝七時に起きて、すぐにまどの外を見ました。しかし、空はまっくらで、強い雨がふっていました。',
        id: 'Hari Minggu minggu lalu, saya berjanji pergi piknik ke taman besar bersama tiga orang teman. Sabtu malam, saya membuat banyak roti lapis telur dan ayam goreng karaage. Saya juga menyiapkan jus apel dan tikar besar, serta sangat menantikannya. Minggu pagi saya bangun pukul tujuh dan langsung melihat ke luar jendela. Namun, langit gelap gulita dan hujan deras sedang turun.',
      },
      {
        jp: '風もとても強くて、外の大きい木が大きくゆれていました。テレビの天気よほうを見ると、雨が一日中つづくと言っていました。わたしはざんねんでしたが、すぐに友だちに電話をかけました。みんなで話して、公園のピクニックはやめることにしました。せっかく作ったおべんとうがあるので、「わたしの家で食べませんか。」とさそいました。',
        id: 'Anginnya juga sangat kencang sehingga pohon besar di luar bergoyang hebat. Ketika melihat prakiraan cuaca di TV, dikatakan hujan akan berlangsung sepanjang hari. Meskipun kecewa, saya segera menelepon teman-teman. Setelah berbicara bersama, kami memutuskan untuk membatalkan piknik di taman. Karena sudah susah payah membuat bekal, saya mengajak, "Bagaimana kalau makan di rumah saya?"',
      },
      {
        jp: '十一時ごろに友だち三人がかさをさしてわたしの家へ来ました。友だちもケーキやくだものを持ってきてくれました。わたしたちはリビングのゆかに大きいシートをしいて、家の中でピクニックをしました。おべんとうを食べながら、トランプやボードゲームをしてたくさん笑いました。外は悪い天気でしたが、とても楽しい日曜日になりました。',
        id: 'Sekitar pukul sebelas, ketiga teman saya datang ke rumah sambil memakai payung. Teman-teman juga membawakan kue dan buah-buahan. Kami menggelar tikar besar di lantai ruang keluarga dan berpiknik di dalam rumah. Sambil makan bekal, kami bermain kartu remi dan permainan papan lalu banyak tertawa. Meskipun di luar cuacanya buruk, hari itu menjadi hari Minggu yang sangat menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは土曜日の夜、何を作りましたか。',
        questionId: 'Apa yang saya buat pada Sabtu malam?',
        options: [
          'ケーキとくだものサラダです',
          'たまごのサンドイッチとからあげです',
          'おにぎりとおみそしるです',
          'カレーライスとやきそばです',
        ],
        optionsId: [
          'Kue dan salad buah',
          'Roti lapis telur dan karaage',
          'Onigiri dan sup miso',
          'Nasi kari dan yakisoba',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「土曜日の夜、わたしはたまごのサンドイッチとからあげをたくさん作りました。」 (Sabtu malam, saya membuat banyak roti lapis telur dan karaage).',
      },
      {
        questionJp: 'どうして公園のピクニックをやめましたか。',
        questionId: 'Mengapa mereka membatalkan piknik di taman?',
        options: [
          '友だちがかぜをひいたからです',
          '公園が休みだったからです',
          '強い雨と風で天気が悪かったからです',
          'おべんとうを作る時間がなかったからです',
        ],
        optionsId: [
          'Karena teman masuk angin',
          'Karena tamannya tutup',
          'Karena cuaca buruk dengan hujan deras dan angin kencang',
          'Karena tidak ada waktu membuat bekal',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama dan kedua dijelaskan bahwa hujan deras turun dan angin sangat kencang sepanjang hari, sehingga mereka memutuskan membatalkan piknik di taman.',
      },
      {
        questionJp: '日曜日のひる、四人はどこで何を食べましたか。',
        questionId: 'Pada Minggu siang, di mana dan apa yang dimakan keempat orang itu?',
        options: [
          'わたしの家でシートをしいておべんとうなどを食べました',
          '公園のベンチでサンドイッチを食べました',
          '駅のレストランでパスタを食べました',
          '友だちの家でピザを食べました',
        ],
        optionsId: [
          'Menggelar tikar di rumah saya lalu makan bekal dan lainnya',
          'Makan roti lapis di bangku taman',
          'Makan pasta di restoran stasiun',
          'Makan piza di rumah teman',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga disebutkan 「わたしたちはリビングのゆかに大きいシートをしいて、家の中でピクニックをしました。」 (Mereka menggelar tikar besar di lantai ruang keluarga dan berpiknik di dalam rumah).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 11. Daun Musim Gugur di Tepi Danau Jernih
  // =========================================================================
  {
    title: 'Daun Musim Gugur di Tepi Danau Jernih',
    titleJp: 'きれいなみずうみのもみじ',
    paragraphs: [
      {
        jp: '十一月のはじめ、わたしは両親といっしょに山の近くのみずうみへ行きました。ここは秋のもみじがとてもゆうめいな場所です。朝九時にバスにのって、二時間くらいでみずうみにつきました。空気がすんでいて、少しつめたくて気もちよかったです。みずうみの水はとてもきれいで、下の石までよく見えました。',
        id: 'Awal bulan November, saya pergi ke danau dekat gunung bersama orang tua saya. Tempat ini sangat terkenal dengan daun musim gugur (momiji). Kami naik bus pukul sembilan pagi dan tiba di danau dalam waktu sekitar dua jam. Udaranya jernih, sedikit dingin, dan terasa segar. Air danau sangat bening sehingga batu di dasarnya pun terlihat jelas.',
      },
      {
        jp: 'みずうみのまわりには、真っ赤なもみじと黄色い木がたくさんありました。風があまりなかったので、みずうみの水がかがみのようになっていました。水の上に青い空と赤いもみじがうつって、息をのむほどうつくしかったです。わたしたちはみずうみのまわりの道を三十分くらい歩きました。母はきれいなけしきを見ながら、何まいも写真をとりました。',
        id: 'Di sekitar danau terdapat banyak pohon momiji merah menyala dan pohon kuning. Karena angin tidak terlalu bertiup, permukaan air danau menjadi seperti cermin. Langit biru dan momiji merah terpantul di atas air, begitu indah hingga membuat terpesona. Kami berjalan di jalan sekitar danau selama sekitar tiga puluh menit. Ibu mengambil banyak foto sambil melihat pemandangan yang indah.',
      },
      {
        jp: 'お昼ごろ、わたしたちは小さいボートにのってみずうみのまんなかへ行きました。ボートの上から見る赤い山は、またちがううつくしさがありました。ボートをおりたあとで、近くの小さい店で熱いコーンスープを飲みました。さむい体がぽかぽかあたたかくなりました。秋のしぜんをゆっくり楽しむことができて、大まんぞくでした。',
        id: 'Sekitar tengah hari, kami naik perahu kecil pergi ke tengah danau. Gunung berwarna merah yang dilihat dari atas perahu memiliki keindahan yang berbeda lagi. Setelah turun dari perahu, kami minum sup jagung panas di kedai kecil terdekat. Tubuh yang kedinginan menjadi terasa hangat. Saya sangat puas bisa menikmati alam musim gugur dengan santai.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしたちはどうしてみずうみへ行きましたか。',
        questionId: 'Mengapa kami pergi ke danau?',
        options: [
          '大きい魚をつるためです',
          'みずうみでおよぐためです',
          '白い雪を見るためです',
          'ゆうめいな秋のもみじを見るためです',
        ],
        optionsId: [
          'Untuk memancing ikan besar',
          'Untuk berenang di danau',
          'Untuk melihat salju putih',
          'Untuk melihat daun musim gugur yang terkenal',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis 「ここは秋のもみじがとてもゆうめいな場所です。」 (Tempat ini sangat terkenal dengan daun musim gugur/momiji) dan seluruh cerita membahas melihat momiji di tepi danau.',
      },
      {
        questionJp: 'みずうみの水がかがみのようになっていたのはどうしてですか。',
        questionId: 'Mengapa air danau menjadi seperti cermin?',
        options: [
          '風があまりなかったからです',
          '水がこおっていたからです',
          '雨が強くふっていたからです',
          'ボートが一つもなかったからです',
        ],
        optionsId: [
          'Karena angin tidak terlalu bertiup',
          'Karena airnya membeku',
          'Karena hujan turun deras',
          'Karena tidak ada satu perahu pun',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan 「風があまりなかったので、みずうみの水がかがみのようになっていました。」 (Karena angin tidak terlalu bertiup, air danau menjadi seperti cermin).',
      },
      {
        questionJp: 'ボートをおりたあとで、何を飲みましたか。',
        questionId: 'Apa yang diminum setelah turun dari perahu?',
        options: [
          'つめたい水です',
          '熱いコーンスープです',
          'あまいコーヒーです',
          'あたたかいぎゅうにゅうです',
        ],
        optionsId: [
          'Air dingin',
          'Sup jagung panas',
          'Kopi manis',
          'Susu hangat',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga dijelaskan 「ボートをおりたあとで、近くの小さい店で熱いコーンスープを飲みました。」 (Setelah turun dari perahu, mereka minum sup jagung panas di kedai kecil terdekat).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 12. Suara Serangga dan Angin Sejuk Awal Musim Gugur
  // =========================================================================
  {
    title: 'Suara Serangga dan Angin Sejuk Awal Musim Gugur',
    titleJp: '秋の始まりの虫の声と風',
    paragraphs: [
      {
        jp: '九月の中ごろになって、あつい夏がやっと終わりました。昼はまだ少しあたたかいですが、夕方になるとすずしい風がふきます。きのうの夕方六時ごろ、わたしはそふといっしょに家の近くをさんぽしました。空はきれいなむらさき色とオレンジ色にそまっていました。道のかたわらには、白い小さい花がたくさんさいていました。',
        id: 'Memasuki pertengahan September, musim panas yang panas akhirnya berakhir. Siang hari masih sedikit hangat, tetapi saat sore hari angin sejuk mulai bertiup. Kemarin sekitar pukul enam sore, saya berjalan-jalan di dekat rumah bersama kakek. Langit diwarnai warna ungu dan jingga yang indah. Di pinggir jalan, banyak bunga kecil berwarna putih bermekaran.',
      },
      {
        jp: '静かな道を歩いていると、くさむらの中からきれいな虫の声が聞こえてきました。「りん、りん」とすずのようなやさしい音でした。そふは「あれはすずむしの声だよ。」と教えてくれました。わたしは少し立ちどまって、目をとじて虫の声を聞きました。夏のせみの大きい声とはちがって、とても静かで心がやすらぎました。',
        id: 'Saat berjalan di jalan yang tenang, terdengar suara serangga yang indah dari dalam semak rumput. Suaranya lembut seperti lonceng, "rin, rin". Kakek memberi tahu saya, "Itu suara jangkrik lonceng (suzumushi)." Saya berhenti sejenak, memejamkan mata, lalu mendengarkan suara serangga itu. Berbeda dengan suara keras tonggeret musim panas, suara ini sangat tenang dan menenangkan hati.',
      },
      {
        jp: '六時半ごろになると、東の空に丸くて明るい月が出てきました。すずしい風がほおにあたって、とても気もちがよかったです。家へ帰ってからも、へやのまどを少しあけておきました。ばんごはんを食べたあと、まどの外からまた虫の声が聞こえてきました。秋は静かで本当にすてきなきせつだと思います。',
        id: 'Sekitar pukul enam tiga puluh, bulan yang bulat dan terang muncul di langit timur. Angin sejuk menyentuh pipi dan terasa sangat menyegarkan. Setelah pulang ke rumah pun, saya tetap membiarkan jendela kamar terbuka sedikit. Setelah makan malam, dari luar jendela terdengar lagi suara serangga. Saya merasa musim gugur adalah musim yang tenang dan sungguh indah.',
      },
    ],
    questions: [
      {
        questionJp: 'きのうの夕方、わたしはだれとさんぽしましたか。',
        questionId: 'Kemarin sore, saya berjalan-jalan bersama siapa?',
        options: [
          '友だちといっしょにさんぽしました',
          '犬といっしょにさんぽしました',
          'そふといっしょにさんぽしました',
          'いもうとといっしょにさんぽしました',
        ],
        optionsId: [
          'Berjalan-jalan bersama teman',
          'Berjalan-jalan bersama anjing',
          'Berjalan-jalan bersama kakek',
          'Berjalan-jalan bersama adik perempuan',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis 「きのうの夕方六時ごろ、わたしはそふといっしょに家の近くをさんぽしました。」 (Kemarin sekitar pukul 6 sore, saya berjalan-jalan di dekat rumah bersama kakek).',
      },
      {
        questionJp: 'くさむらの中から聞こえたのは何の声でしたか。',
        questionId: 'Suara apa yang terdengar dari dalam semak rumput?',
        options: [
          '夏のせみの声です',
          'すずむしの声です',
          '小さい鳥の声です',
          'かえるの声です',
        ],
        optionsId: [
          'Suara tonggeret musim panas',
          'Suara jangkrik lonceng (suzumushi)',
          'Suara burung kecil',
          'Suara katak',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan 「そふは『あれはすずむしの声だよ。』と教えてくれました。」 (Kakek memberi tahu bahwa itu adalah suara suzumushi).',
      },
      {
        questionJp: '六時半ごろ、東の空に何が出てきましたか。',
        questionId: 'Sekitar pukul 6.30, apa yang muncul di langit timur?',
        options: [
          '黒い大きい雲です',
          'きれいなにじです',
          'たくさんの白い鳥です',
          '丸くて明るい月です',
        ],
        optionsId: [
          'Awan hitam yang besar',
          'Pelangi yang indah',
          'Banyak burung putih',
          'Bulan yang bulat dan terang',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga dijelaskan 「六時半ごろになると、東の空に丸くて明るい月が出てきました。」 (Sekitar pukul 6.30, bulan yang bulat dan terang muncul di langit timur).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 13. Memberi Makan Merpati dan Bebek di Kolam Taman
  // =========================================================================
  {
    title: 'Memberi Makan Merpati dan Bebek di Kolam Taman',
    titleJp: '公園の池のはととあひる',
    paragraphs: [
      {
        jp: '毎週土曜日の朝、わたしはおとうとといっしょに町の大きい公園へさんぽに行きます。公園のまんなかには広い池があって、鳥がたくさん住んでいます。池のそばに小さい売店があって、百円で鳥のえさを売っています。わたしたちはその売店でえさを二ふくろ買いました。おとうとは鳥にえさをやるのが大好きです。',
        id: 'Setiap hari Sabtu pagi, saya pergi berjalan-jalan ke taman besar di kota bersama adik laki-laki saya. Di tengah taman ada kolam luas tempat banyak burung tinggal. Di dekat kolam ada kios kecil yang menjual pakan burung seharga seratus yen. Kami membeli dua kantong pakan di kios itu. Adik laki-laki saya sangat suka memberi makan burung.',
      },
      {
        jp: 'まず、ベンチの近くにいるはとにえさをあげました。えさをまくと、白いはとや灰色のはとが十わくらい集まってきました。はとは元気よく「くるっくー」とないて、いそがしそうに食べました。小さいおとうとの足もとまで来たので、おとうとはうれしそうに笑いました。わたしははとがけんかをしないように、広いばしょにえさをまきました。',
        id: 'Pertama-tama, kami memberi makan burung merpati yang ada di dekat bangku. Ketika kami menebar pakan, sekitar sepuluh ekor merpati putih dan abu-abu berkumpul. Merpati-merpati itu berbunyi "kurukku" dengan semangat dan makan dengan sibuk. Karena mereka datang sampai ke dekat kaki adik saya yang kecil, adik saya tertawa gembira. Agar merpati-merpati itu tidak bertengkar, saya menebar pakan di tempat yang luas.',
      },
      {
        jp: 'つぎに、池のそばへ行って、あひるにもえさをあげました。白いあひるが五わ、すいすいおよいでわたしたちのほうへ来ました。水の上にえさをなげると、あひるは大きいくちばしでじょうずに食べました。池の水が太陽に光って、とてもきれいでした。えさがなくなってから、わたしたちは手をあらって家へ帰りました。',
        id: 'Selanjutnya, kami pergi ke tepi kolam dan memberi makan bebek juga. Lima ekor bebek putih berenang lincah mendekat ke arah kami. Saat kami melempar pakan ke atas air, bebek-bebek itu memakannya dengan cekatan menggunakan paruhnya yang besar. Air kolam berkilauan terkena matahari dan sangat indah. Setelah pakannya habis, kami mencuci tangan lalu pulang ke rumah.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしたちは鳥のえさをどこで買いましたか。',
        questionId: 'Di mana kami membeli pakan burung?',
        options: [
          '池のそばの小さい売店で買いました',
          '駅の近くのスーパーで買いました',
          '家からパンを持ってきました',
          '公園の前のパン屋で買いました',
        ],
        optionsId: [
          'Membeli di kios kecil dekat kolam',
          'Membeli di supermarket dekat stasiun',
          'Membawa roti dari rumah',
          'Membeli di toko roti depan taman',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「池のそばに小さい売店があって、百円で鳥のえさを売っています。わたしたちはその売店でえさを二ふくろ買いました。」 (Ada kios kecil di dekat kolam yang menjual pakan burung 100 yen, dan kami membeli dua kantong di sana).',
      },
      {
        questionJp: 'わたしはどうして広いばしょにえさをまきましたか。',
        questionId: 'Mengapa saya menebar pakan di tempat yang luas?',
        options: [
          'あひるもいっしょに食べられるからです',
          '写真がきれいにとれるからです',
          'はとがけんかをしないようにするためです',
          'ベンチがぬれていたからです',
        ],
        optionsId: [
          'Karena bebek juga bisa ikut makan',
          'Karena fotonya bisa diambil dengan bagus',
          'Agar merpati-merpati itu tidak bertengkar',
          'Karena bangkunya sedang basah',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan 「わたしははとがけんかをしないように、広いばしょにえさをまきました。」 (Saya menebar pakan di tempat yang luas agar merpati tidak bertengkar).',
      },
      {
        questionJp: '池には白いあひるが何わいましたか。',
        questionId: 'Ada berapa ekor bebek putih di kolam?',
        options: [
          '二わいました',
          '三わいました',
          '十わいました',
          '五わいました',
        ],
        optionsId: [
          'Ada dua ekor',
          'Ada tiga ekor',
          'Ada sepuluh ekor',
          'Ada lima ekor',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga dijelaskan 「白いあひるが五わ、すいすいおよいでわたしたちのほうへ来ました。」 (Lima ekor bebek putih berenang lincah menuju ke arah kami).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 14. Hari Taifun dengan Angin Kencang dan Hujan Lebat
  // =========================================================================
  {
    title: 'Hari Taifun dengan Angin Kencang dan Hujan Lebat',
    titleJp: 'たいふうの日',
    paragraphs: [
      {
        jp: 'きのうは大きいたいふうがわたしたちの町に来ました。朝から風と雨がとても強かったので、学校は休みになりました。父の会社も休みになって、家族みんなで家の中にいました。前の日に、母といっしょに水とパンとでんちをたくさん買っておきました。ベランダの花のはちも、風でとばないようにへやの中に入れました。',
        id: 'Kemarin taifun besar datang ke kota kami. Karena angin dan hujan sangat kencang sejak pagi, sekolah diliburkan. Kantor ayah juga libur, sehingga seluruh keluarga berada di dalam rumah. Sehari sebelumnya, saya dan ibu sudah membeli banyak air, roti, dan baterai. Pot bunga di balkon juga sudah kami masukkan ke dalam ruangan agar tidak tertiup angin.',
      },
      {
        jp: 'お昼すぎにたいふうがいちばん近くなりました。ごうごうという大きい風の音がして、まどガラスががたがたゆれました。雨も横から強くふって、外は白くて何も見えませんでした。わたしは少しこわくなりましたが、家族といっしょにいたので安心しました。みんなでラジオで天気のニュースを聞きながら、あたたかいスープを飲みました。',
        id: 'Lewat tengah hari, taifun berada pada jarak paling dekat. Terdengar suara angin yang sangat kencang menderu, dan kaca jendela bergetar keras. Hujan pun turun deras dari samping sehingga di luar tampak putih dan tidak terlihat apa-apa. Saya menjadi sedikit takut, tetapi merasa tenang karena bersama keluarga. Kami semua minum sup hangat sambil mendengarkan berita cuaca di radio.',
      },
      {
        jp: '夜十時ごろになると、やっと風も雨も静かになりました。そして今朝起きると、きのうのたいふうがうそのようにきれいに晴れていました。空はまぶしいほど青くて、空気もきれいでした。家の前の道には木の葉や小さいえだがたくさん落ちていました。わたしは父といっしょにほうきで道のそうじをしました。',
        id: 'Ketika pukul sepuluh malam tiba, akhirnya angin dan hujan menjadi tenang. Lalu ketika bangun pagi ini, cuaca cerah indah seolah taifun kemarin hanyalah kebohongan. Langitnya biru menyilaukan dan udaranya pun bersih. Di jalan depan rumah banyak daun dan ranting kecil yang berjatuhan. Saya membersihkan jalan bersama ayah menggunakan sapu.',
      },
    ],
    questions: [
      {
        questionJp: '前の日に、母といっしょに何を買っておきましたか。',
        questionId: 'Sehari sebelumnya, apa yang dibeli bersama ibu untuk persiapan?',
        options: [
          '新しいかさと長ぐつです',
          '水とパンとでんちです',
          '花のはちとほうきです',
          'お肉とやさいです',
        ],
        optionsId: [
          'Payung baru dan sepatu bot',
          'Air, roti, dan baterai',
          'Pot bunga dan sapu',
          'Daging dan sayuran',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「前の日に、母といっしょに水とパンとでんちをたくさん買っておきました。」 (Sehari sebelumnya, bersama ibu sudah membeli banyak air, roti, dan baterai).',
      },
      {
        questionJp: 'たいふうがいちばん近くなったとき、家族は何をしていましたか。',
        questionId: 'Saat taifun paling dekat, apa yang dilakukan keluarga?',
        options: [
          '外へ出て道のそうじをしていました',
          'ベランダの花に水をやっていました',
          '会社や学校へ出かけていました',
          'ラジオを聞きながらあたたかいスープを飲んでいました',
        ],
        optionsId: [
          'Keluar untuk membersihkan jalan',
          'Menyiram bunga di balkon',
          'Berangkat ke kantor dan sekolah',
          'Minum sup hangat sambil mendengarkan radio',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua disebutkan 「みんなでラジオで天気のニュースを聞きながら、あたたかいスープを飲みました。」 (Mereka semua minum sup hangat sambil mendengarkan berita cuaca di radio).',
      },
      {
        questionJp: '今朝、わたしは父といっしょに何をしましたか。',
        questionId: 'Pagi ini, apa yang saya lakukan bersama ayah?',
        options: [
          'スーパーへかいものに行きました',
          '公園へさんぽに行きました',
          'ほうきで家の前の道をそうじしました',
          'こわれたまどをなおしました',
        ],
        optionsId: [
          'Pergi berbelanja ke supermarket',
          'Pergi berjalan-jalan ke taman',
          'Membersihkan jalan depan rumah dengan sapu',
          'Memperbaiki jendela yang rusak',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga dijelaskan 「わたしは父といっしょにほうきで道のそうじをしました。」 (Saya membersihkan jalan depan rumah bersama ayah menggunakan sapu).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 15. Menanam Bunga Matahari dan Tomat Kecil di Balkon
  // =========================================================================
  {
    title: 'Menanam Bunga Matahari dan Tomat Kecil di Balkon',
    titleJp: 'ベランダのひまわりと小さいトマト',
    paragraphs: [
      {
        jp: 'わたしの家はアパートの三かいにあって、庭がありません。しかし、日あたりのいいベランダがあります。五月に、わたしは花屋でひまわりのたねと小さいトマトのなえを買いました。大きい土のはちを二つ買って、ベランダにうえました。まいにち学校へ行く前に、わすれないで水をやりました。',
        id: 'Rumah saya berada di lantai tiga apartemen dan tidak memiliki halaman. Akan tetapi, ada balkon yang mendapat banyak sinar matahari. Di bulan Mei, saya membeli benih bunga matahari dan bibit tomat kecil di toko bunga. Saya membeli dua pot tanah besar dan menanamnya di balkon. Setiap hari sebelum berangkat sekolah, saya tidak lupa menyiramnya.',
      },
      {
        jp: '一しゅうかんくらいすると、ひまわりの小さいみどりのめが出てきました。太陽の光をたくさんあびて、ひまわりもトマトもまいにちぐんぐん大きくなりました。六月にはトマトに小さい黄色い花がさきました。そして、みどりの小さい実がたくさんできました。わたしはまいにちベランダを見るのがとてもたのしみでした。',
        id: 'Sekitar satu minggu kemudian, tunas hijau kecil bunga matahari muncul. Karena mendapat banyak cahaya matahari, baik bunga matahari maupun tomat tumbuh pesat setiap hari. Di bulan Juni, bunga kuning kecil mekar di tanaman tomat. Lalu, banyak buah kecil berwarna hijau mulai tumbuh. Saya sangat menantikan untuk melihat balkon setiap hari.',
      },
      {
        jp: '七月になって、ひまわりの大きい黄色い花がきれいにさきました。トマトの実も真っ赤になって、おいしそうになりました。きのうの朝、わたしは赤いトマトを十ことりました。あらってそのまま食べると、とてもあまくておいしかったです。母も「店のトマトよりおいしいね。」と言ってよろこんでくれました。',
        id: 'Memasuki bulan Juli, bunga matahari kuning yang besar mekar dengan indah. Buah tomatnya juga berubah menjadi merah menyala dan tampak lezat. Kemarin pagi, saya memetik sepuluh buah tomat merah. Ketika dicuci dan langsung dimakan, rasanya sangat manis dan lezat. Ibu pun gembira sambil berkata, "Lebih enak daripada tomat toko, ya."',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは五月に花屋で何を買いましたか。',
        questionId: 'Apa yang saya beli di toko bunga pada bulan Mei?',
        options: [
          '赤いばらとチューリップです',
          'さくらの木と土です',
          'ひまわりのたねと小さいトマトのなえです',
          'いちごのなえと大きいじょうろです',
        ],
        optionsId: [
          'Mawar merah dan tulip',
          'Pohon sakura dan tanah',
          'Benih bunga matahari dan bibit tomat kecil',
          'Bibit stroberi dan penyiram tanaman besar',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis 「五月に、わたしは花屋でひまわりのたねと小さいトマトのなえを買いました。」 (Di bulan Mei, saya membeli benih bunga matahari dan bibit tomat kecil di toko bunga).',
      },
      {
        questionJp: 'わたしはいつベランダの花とトマトに水をやりましたか。',
        questionId: 'Kapan saya menyiram bunga dan tomat di balkon?',
        options: [
          'まいにち学校へ行く前です',
          '毎週日曜日の夕方です',
          '雨がふっている日だけです',
          '夜ねる前です',
        ],
        optionsId: [
          'Setiap hari sebelum pergi ke sekolah',
          'Setiap hari Minggu sore',
          'Hanya pada hari saat hujan turun',
          'Sebelum tidur di malam hari',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama disebutkan 「まいにち学校へ行く前に、わすれないで水をやりました。」 (Setiap hari sebelum berangkat sekolah, saya tidak lupa menyiramnya).',
      },
      {
        questionJp: 'きのうの朝、とったトマトの味はどうでしたか。',
        questionId: 'Bagaimana rasa tomat yang dipetik kemarin pagi?',
        options: [
          '少しすっぱかったです',
          'とてもあまくておいしかったです',
          'かたくてあまりおいしくありませんでした',
          '少しにがかったです',
        ],
        optionsId: [
          'Sedikit asam',
          'Sangat manis dan lezat',
          'Keras dan kurang enak',
          'Sedikit pahit',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga dijelaskan 「あらってそのまま食べると、とてもあまくておいしかったです。」 (Ketika dicuci dan langsung dimakan, rasanya sangat manis dan lezat).',
      },
    ],
    level: 'easy',
  },
];
