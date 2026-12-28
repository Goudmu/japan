import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_NATURE_PART3: QuizReadingRaw[] = [
  // =========================================================================
  // 1. Pagi yang Cerah dan Suara Burung di Hutan Dekat Rumah
  // =========================================================================
  {
    title: 'Pagi yang Cerah dan Suara Burung di Hutan Dekat Rumah',
    titleJp: '朝の森と鳥の声',
    paragraphs: [
      {
        jp: 'わたしの家の近くには、静かで広い森があります。わたしは毎朝六時に起きて、その森へさんぽに行きます。夏の朝はまだすずしくて、歩くのにちょうどいいです。青い空からあたたかい太陽の光がさしています。森の中へ入ると、大きい木がたくさんあって、空気がとてもきれいです。',
        id: 'Di dekat rumah saya ada hutan yang tenang dan luas. Saya bangun pukul enam setiap pagi dan pergi jalan-jalan ke hutan itu. Pagi musim panas masih sejuk dan pas untuk berjalan kaki. Dari langit biru, sinar matahari yang hangat bersinar masuk. Saat masuk ke dalam hutan, ada banyak pohon besar dan udaranya sangat bersih.',
      },
      {
        jp: '森の道を歩いていると、いろいろな鳥の声が聞こえます。高い木のえだの上で、小さい茶色い鳥が楽しそうにないています。ときどき、白い鳥が空をとんでいくのも見えます。道のそばには小さい白い花もたくさんさいています。やさしい風がふいて、木の葉がさらさらと音を立てます。',
        id: 'Saat berjalan di jalan hutan, terdengar suara berbagai macam burung. Di atas dahan pohon yang tinggi, burung kecil berwarna cokelat berkicau dengan gembira. Kadang-kadang terlihat juga burung putih terbang melintasi langit. Di pinggir jalan juga mekar banyak bunga putih kecil. Angin lembut bertiup dan daun-daun pohon berdesir pelan.',
      },
      {
        jp: 'わたしは森のまんなかにあるベンチにすわって、少し休みます。家から持って来たつめたい水を飲みながら、ゆっくり深呼吸をします。森には犬をつれてさんぽしている近所の人もいます。三十分くらい歩くと、体が元気になって、おなかがすきます。家へ帰って朝ごはんを食べるのが、毎日の楽しみです。',
        id: 'Saya duduk di bangku yang ada di tengah hutan dan beristirahat sebentar. Sambil minum air dingin yang dibawa dari rumah, saya menarik napas dalam-dalam dengan santai. Di hutan ada juga tetangga yang berjalan-jalan membawa anjing. Setelah berjalan sekitar tiga puluh menit, tubuh menjadi segar dan perut terasa lapar. Pulang ke rumah lalu makan sarapan adalah kesenangan saya setiap hari.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは毎朝何時に起きて森へ行きますか。',
        questionId: 'Setiap pagi pukul berapa saya bangun dan pergi ke hutan?',
        options: [
          '五時に起きます',
          '六時に起きます',
          '七時に起きます',
          '八時に起きます',
        ],
        optionsId: [
          'Bangun pukul lima',
          'Bangun pukul enam',
          'Bangun pukul tujuh',
          'Bangun pukul delapan',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「わたしは毎朝六時に起きて、その森へさんぽに行きます。」 (Saya bangun pukul enam setiap pagi dan pergi jalan-jalan ke hutan itu).',
      },
      {
        questionJp: '森の道のそばには何がさいていますか。',
        questionId: 'Apa yang mekar di pinggir jalan hutan?',
        options: [
          '大きい赤い花',
          '黄色いひまわり',
          '小さい白い花',
          'ピンクのさくら',
        ],
        optionsId: [
          'Bunga merah besar',
          'Bunga matahari kuning',
          'Bunga putih kecil',
          'Bunga sakura merah muda',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan 「道のそばには小さい白い花もたくさんさいています。」 (Di pinggir jalan juga mekar banyak bunga putih kecil).',
      },
      {
        questionJp: 'わたしはベンチにすわって何を飲みますか。',
        questionId: 'Saya duduk di bangku dan minum apa?',
        options: [
          'つめたい水',
          '熱いお茶',
          'あたたかいコーヒー',
          '甘いジュース',
        ],
        optionsId: [
          'Air dingin',
          'Teh panas',
          'Kopi hangat',
          'Jus manis',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「家から持って来たつめたい水を飲みながら、ゆっくり深呼吸をします。」 (Sambil minum air dingin yang dibawa dari rumah, saya menarik napas dalam-dalam).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 2. Melihat Bulan Purnama Bersama Nenek di Desa
  // =========================================================================
  {
    title: 'Melihat Bulan Purnama Bersama Nenek di Desa',
    titleJp: 'おばあちゃんの家で見た月',
    paragraphs: [
      {
        jp: '秋の三連休に、わたしは家族とおばあちゃんの家へ遊びに行きました。おばあちゃんの家は山の近くにあって、とても静かな村です。昼は少しあたたかかったですが、夕方になるとすずしい風がふきました。おばあちゃんはおいしい野菜の料理と魚をたくさん作ってくれました。みんなでおなかいっぱい食べました。',
        id: 'Pada libur panjang tiga hari di musim gugur, saya pergi berkunjung ke rumah nenek bersama keluarga. Rumah nenek berada di dekat gunung dan merupakan desa yang sangat tenang. Siang harinya sedikit hangat, tetapi saat sore tiba angin sejuk bertiup. Nenek membuatkan banyak masakan sayuran dan ikan yang lezat. Kami semua makan sampai kenyang.',
      },
      {
        jp: '夜ごはんのあとで、おばあちゃんと庭へ出ました。その夜の空には雲が一つもありませんでした。東の空に、とても大きくて丸い月が出ていました。月の色が明るくて、庭の木や花もよく見えました。月の近くには小さい星もきらきら光っていました。',
        id: 'Setelah makan malam, saya keluar ke halaman bersama nenek. Di langit malam itu tidak ada satu awan pun. Di langit timur, muncul bulan yang sangat besar dan bulat. Warna bulan begitu terang sehingga pohon dan bunga di halaman pun terlihat jelas. Di dekat bulan, bintang-bintang kecil juga bersinar berkelap-kelip.',
      },
      {
        jp: 'おばあちゃんは「今日はお月見の日だよ。」と言いました。わたしたちはえんがわにすわって、白いだんごを食べました。あたたかい緑茶もいっしょに飲みました。遠くの田んぼから虫の声も聞こえて、とてもおちつきました。町ではなかなか見られないきれいな月だったので、わすれられない夜になりました。',
        id: 'Nenek berkata, "Hari ini adalah hari Otsukimi (memandang bulan), lho." Kami duduk di beranda dan makan dango putih. Kami juga minum teh hijau hangat bersama. Dari sawah di kejauhan terdengar suara serangga, sehingga terasa sangat menenangkan. Karena itu adalah bulan indah yang jarang bisa dilihat di kota, malam itu menjadi malam yang tak terlupakan.',
      },
    ],
    questions: [
      {
        questionJp: 'おばあちゃんの家はどこにありますか。',
        questionId: 'Di mana letak rumah nenek?',
        options: [
          '海の近くにあります',
          '大きい駅の近くにあります',
          '公園のとなりにあります',
          '山の近くにあります',
        ],
        optionsId: [
          'Di dekat laut',
          'Di dekat stasiun besar',
          'Di sebelah taman',
          'Di dekat gunung',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis 「おばあちゃんの家は山の近くにあって、とても静かな村です。」 (Rumah nenek berada di dekat gunung dan merupakan desa yang sangat tenang).',
      },
      {
        questionJp: 'その夜の空はどうでしたか。',
        questionId: 'Bagaimana keadaan langit malam itu?',
        options: [
          '雲が一つもなくて、丸い月が出ていました',
          '黒い雲が多くて、少し雨がふっていました',
          '星は見えましたが、月は出ていませんでした',
          '強い風がふいて、雪がふっていました',
        ],
        optionsId: [
          'Tidak ada satu awan pun, dan bulan bulat muncul',
          'Banyak awan hitam dan turun sedikit hujan',
          'Bintang terlihat, tetapi bulan tidak muncul',
          'Angin kencang bertiup dan turun salju',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan 「その夜の空には雲が一つもありませんでした。東の空に、とても大きくて丸い月が出ていました。」 (Di langit malam itu tidak ada satu awan pun, dan di langit timur muncul bulan yang besar dan bulat).',
      },
      {
        questionJp: 'わたしたちはえんがわで何を食べて飲みましたか。',
        questionId: 'Apa yang kami makan dan minum di beranda?',
        options: [
          'ケーキと紅茶です',
          '白いだんごと緑茶です',
          'りんごとつめたい水です',
          'おにぎりとみそしるです',
        ],
        optionsId: [
          'Kue dan teh hitam',
          'Dango putih dan teh hijau',
          'Apel dan air dingin',
          'Onigiri dan sup miso',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga tertulis 「わたしたちはえんがわにすわって、白いだんごを食べました。あたたかい緑茶もいっしょに飲みました。」 (Kami duduk di beranda, makan dango putih, dan minum teh hijau hangat bersama).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 3. Bersepeda di Tepi Sungai Saat Musim Semi
  // =========================================================================
  {
    title: 'Bersepeda di Tepi Sungai Saat Musim Semi',
    titleJp: '春の川とじてんしゃ',
    paragraphs: [
      {
        jp: '先週の土曜日、天気がとてもよかったので、川の近くをじてんしゃで走りました。春のあたたかい日で、空には白い雲が少しうかんでいました。わたしは朝九時に家を出て、川ぞいの広い道へ行きました。その道には車が来ないので、安心して走ることができます。子どもと犬をつれて歩く家族もたくさんいました。',
        id: 'Sabtu minggu lalu, karena cuacanya sangat bagus, saya bersepeda di dekat sungai. Hari itu adalah hari musim semi yang hangat, dan di langit mengambang sedikit awan putih. Saya keluar rumah pukul sembilan pagi dan pergi ke jalan lebar di sepanjang sungai. Karena mobil tidak masuk ke jalan itu, saya bisa bersepeda dengan tenang. Ada banyak juga keluarga yang berjalan membawa anak dan anjing.',
      },
      {
        jp: '川のそばには、黄色い菜の花がいっぱいさいていました。あたたかい風がふくと、花のいいにおいがしました。川の水はとてもきれいで、太陽の光できらきらしていました。はしの上から下を見ると、小さい魚が何びきもおよいでいました。わたしはじてんしゃを止めて、きれいな景色を写真にとりました。',
        id: 'Di tepi sungai, bunga nanohana kuning mekar berlimpah. Ketika angin hangat bertiup, tercium harum bunga yang sedap. Air sungai sangat bersih dan berkilauan terkena sinar matahari. Saat melihat ke bawah dari atas jembatan, beberapa ekor ikan kecil sedang berenang. Saya menghentikan sepeda lalu memotret pemandangan indah itu.',
      },
      {
        jp: '一時間くらい走ったあとで、大きい木の下で休みました。かばんからパンとオレンジジュースを出して食べました。となりのベンチでは、おじいさんが鳥にパンを少しあげていました。休んでから、ゆっくり来た道を家へ帰りました。春の自然をたくさん感じることができて、とてもよい休日になりました。',
        id: 'Setelah bersepeda sekitar satu jam, saya beristirahat di bawah pohon besar. Saya mengeluarkan roti dan jus jeruk dari tas lalu memakannya. Di bangku sebelah, seorang kakek sedang memberi sedikit roti kepada burung. Setelah beristirahat, saya pulang ke rumah perlahan melalui jalan yang sama. Karena dapat merasakan banyak keindahan alam musim semi, hari itu menjadi hari libur yang sangat menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはなぜ川ぞいの道を安心して走ることができますか。',
        questionId: 'Mengapa saya bisa bersepeda dengan tenang di jalan sepanjang sungai?',
        options: [
          '道がいつもすいているからです',
          '車が来ないからです',
          '家のすぐ前にあるからです',
          '屋根があって雨がふらないからです',
        ],
        optionsId: [
          'Karena jalannya selalu sepi',
          'Karena mobil tidak masuk ke jalan itu',
          'Karena berada tepat di depan rumah',
          'Karena ada atap sehingga tidak kehujanan',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「その道には車が来ないので、安心して走ることができます。」 (Karena mobil tidak masuk ke jalan itu, saya bisa bersepeda dengan tenang).',
      },
      {
        questionJp: 'はしの上から下を見たとき、何が見えましたか。',
        questionId: 'Ketika melihat ke bawah dari atas jembatan, apa yang terlihat?',
        options: [
          '大きい白い船',
          'およいでいる小さい魚',
          '川で遊ぶ子どもたち',
          '赤い小さい橋',
        ],
        optionsId: [
          'Kapal putih besar',
          'Ikan kecil yang sedang berenang',
          'Anak-anak yang bermain di sungai',
          'Jembatan kecil berwarna merah',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan 「はしの上から下を見ると、小さい魚が何びきもおよいでいました。」 (Saat melihat ke bawah dari atas jembatan, beberapa ekor ikan kecil sedang berenang).',
      },
      {
        questionJp: 'わたしはどのくらい走ったあとで木の下で休みましたか。',
        questionId: 'Setelah bersepeda berapa lama saya beristirahat di bawah pohon?',
        options: [
          '三十分くらいです',
          '二時間くらいです',
          '一時間くらいです',
          '十五分くらいです',
        ],
        optionsId: [
          'Sekitar 30 menit',
          'Sekitar 2 jam',
          'Sekitar 1 jam',
          'Sekitar 15 menit',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「一時間くらい走ったあとで、大きい木の下で休みました。」 (Setelah bersepeda sekitar satu jam, saya beristirahat di bawah pohon besar).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 4. Mengunjungi Peternakan Hewan di Kaki Gunung
  // =========================================================================
  {
    title: 'Mengunjungi Peternakan Hewan di Kaki Gunung',
    titleJp: '山の近くのまきば',
    paragraphs: [
      {
        jp: 'きのうの日曜日、わたしは家族と車で山の近くのまきばへ行きました。まきばはとても広くて、みどりの草が一面に広がっていました。天気は晴れで、青い空の下に高い山がよく見えました。風がすずしくて、町よりずっとすごしやすかったです。駐車場にはたくさんの家族の車が止まっていました。',
        id: 'Hari Minggu kemarin, saya pergi ke peternakan dekat gunung bersama keluarga dengan mobil. Peternakannya sangat luas, dan rumput hijau terbentang di mana-mana. Cuacanya cerah, dan di bawah langit biru gunung yang tinggi terlihat jelas. Anginnya sejuk dan jauh lebih nyaman daripada di kota. Di tempat parkir terparkir banyak mobil keluarga.',
      },
      {
        jp: 'まきばの中には、うしやひつじやうまなど、いろいろな動物がいました。白いひつじは毛がふわふわしていて、とてもかわいかったです。わたしと弟は百円でえさを買って、ひつじにあげました。ひつじたちは元気よく近づいて来て、わたしたちの手から食べました。大きいうまも静かに草を食べていました。',
        id: 'Di dalam peternakan ada berbagai macam hewan seperti sapi, domba, dan kuda. Domba putih bulunya lembut dan sangat lucu. Saya dan adik laki-laki membeli pakan seharga seratus yen lalu memberikannya kepada domba. Domba-domba itu datang mendekat dengan bersemangat dan makan dari tangan kami. Kuda yang besar juga makan rumput dengan tenang.',
      },
      {
        jp: 'お昼に、まきばの店でつめたい牛乳とアイスクリームを買いました。牛乳はとてもあまくて、今まで飲んだ中でいちばんおいしかったです。そのあとで、広い草の上で家族みんなと写真をとりました。弟は「またひつじに会いに来たい！」とうれしそうに言いました。動物と自然が大好きなわたしたちにとって、最高の日曜日でした。',
        id: 'Saat siang, kami membeli susu dingin dan es krim di toko peternakan. Susunya sangat manis dan paling enak di antara yang pernah saya minum. Setelah itu, kami berfoto bersama seluruh keluarga di atas rumput yang luas. Adik laki-laki berkata dengan gembira, "Aku ingin datang bertemu domba lagi!" Bagi kami yang sangat menyukai hewan dan alam, itu adalah hari Minggu terbaik.',
      },
    ],
    questions: [
      {
        questionJp: '家族は何でまきばへ行きましたか。',
        questionId: 'Keluarga pergi ke peternakan naik apa?',
        options: [
          'バスで行きました',
          '電車で行きました',
          '車で行きました',
          '自転車で行きました',
        ],
        optionsId: [
          'Pergi naik bus',
          'Pergi naik kereta',
          'Pergi naik mobil',
          'Pergi naik sepeda',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis 「きのうの日曜日、わたしは家族と車で山の近くのまきばへ行きました。」 (Hari Minggu kemarin saya pergi ke peternakan dekat gunung bersama keluarga dengan mobil).',
      },
      {
        questionJp: 'わたしと弟はどの動物にえさをあげましたか。',
        questionId: 'Saya dan adik laki-laki memberi makan hewan apa?',
        options: ['うし', 'ひつじ', 'うま', '犬'],
        optionsId: ['Sapi', 'Domba', 'Kuda', 'Anjing'],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan 「わたしと弟は百円でえさを買って、ひつじにあげました。」 (Saya dan adik laki-laki membeli pakan seharga 100 yen lalu memberikannya kepada domba).',
      },
      {
        questionJp: 'お昼にまきばの店で何を買いましたか。',
        questionId: 'Apa yang dibeli di toko peternakan pada siang hari?',
        options: [
          'パンとコーヒー',
          'おべんとうとお茶',
          'チーズとりんご',
          'つめたい牛乳とアイスクリーム',
        ],
        optionsId: [
          'Roti dan kopi',
          'Bekal dan teh',
          'Keju dan apel',
          'Susu dingin dan es krim',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「お昼に、まきばの店でつめたい牛乳とアイスクリームを買いました。」 (Saat siang, kami membeli susu dingin dan es krim di toko peternakan).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // 5. Pelangi Indah Setelah Hujan Musim Panas
  // =========================================================================
  {
    title: 'Pelangi Indah Setelah Hujan Musim Panas',
    titleJp: '夏の雨のあとのにじ',
    paragraphs: [
      {
        jp: 'きのうの午後はとてもあつくて、太陽が強く光っていました。わたしは友だちと図書館で勉強したあと、四時ごろに駅へ向かって歩きました。ところが、急に大きい黒い雲が空いっぱいに広がりました。強い風もふき始めて、木の葉が大きくゆれました。そして、すぐに大粒の雨がざあざあふり出しました。',
        id: 'Kemarin siang sangat panas dan matahari bersinar terik. Setelah belajar di perpustakaan bersama teman, sekitar pukul empat saya berjalan menuju stasiun. Akan tetapi, tiba-tiba awan hitam besar menyebar memenuhi langit. Angin kencang juga mulai bertiup, membuat daun-daun pohon bergoyang hebat. Lalu, segera turun hujan lebat bertetesan besar dengan deras.',
      },
      {
        jp: 'わたしたちは傘を持っていなかったので、急いで近くのきっさてんに入りました。まどのそばのせきにすわって、つめたいお茶を飲みながら雨がやむのを待ちました。外を見ると、道が川のようになっていて、みんな急いで走っていました。でも、夏の雨だったので、二十分くらいですぐにやみました。暗い雲が流れて、また明るい太陽が出てきました。',
        id: 'Karena kami tidak membawa payung, kami segera masuk ke kedai kopi terdekat. Kami duduk di kursi dekat jendela dan menunggu hujan berhenti sambil minum teh dingin. Saat melihat ke luar, jalanan menjadi seperti sungai dan semua orang berlari tergesa-gesa. Namun, karena itu hujan musim panas, dalam waktu sekitar dua puluh menit hujan segera berhenti. Awan gelap berlalu, dan matahari yang terang muncul kembali.',
      },
      {
        jp: 'きっさてんを出ると、雨がふったあとで空気がとてもすずしくなっていました。友だちが「あ、空を見て！」と大きい声で言いました。東の空を見上げると、とても大きくてきれいなにじが出ていました。赤や黄色や青など、七つの色がはっきり見えました。わたしたちはうれしくなって、家へ帰る前にたくさん写真をとりました。',
        id: 'Ketika keluar dari kedai kopi, setelah hujan turun udaranya menjadi sangat sejuk. Teman saya berseru dengan suara keras, "Ah, lihat langit!" Saat mendongak ke langit timur, muncul pelangi yang sangat besar dan indah. Tujuh warna seperti merah, kuning, dan biru terlihat dengan jelas. Kami menjadi gembira dan mengambil banyak foto sebelum pulang ke rumah.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしたちは図書館を出たあと、どこへ向かって歩きましたか。',
        questionId: 'Setelah keluar dari perpustakaan, kami berjalan menuju ke mana?',
        options: [
          '公園へ向かって歩きました',
          '学校へ向かって歩きました',
          '駅へ向かって歩きました',
          '海へ向かって歩きました',
        ],
        optionsId: [
          'Berjalan menuju taman',
          'Berjalan menuju sekolah',
          'Berjalan menuju stasiun',
          'Berjalan menuju laut',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis 「わたしは友だちと図書館で勉強したあと、四時ごろに駅へ向かって歩きました。」 (Setelah belajar di perpustakaan bersama teman, sekitar pukul empat saya berjalan menuju stasiun).',
      },
      {
        questionJp: '雨はどのくらいでやみましたか。',
        questionId: 'Dalam waktu berapa lama hujan berhenti?',
        options: [
          '二十分くらいでやみました',
          '一時間くらいでやみました',
          '五分くらいでやみました',
          '夜までやみませんでした',
        ],
        optionsId: [
          'Berhenti dalam sekitar 20 menit',
          'Berhenti dalam sekitar 1 jam',
          'Berhenti dalam sekitar 5 menit',
          'Tidak berhenti sampai malam',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan 「でも、夏の雨だったので、二十分くらいですぐにやみました。」 (Namun, karena itu hujan musim panas, dalam waktu sekitar dua puluh menit hujan segera berhenti).',
      },
      {
        questionJp: 'きっさてんを出たあと、どちらの空ににじが出ていましたか。',
        questionId: 'Setelah keluar dari kedai kopi, di langit sebelah mana pelangi muncul?',
        options: [
          '北の空です',
          '南の空です',
          '西の空です',
          '東の空です',
        ],
        optionsId: [
          'Langit utara',
          'Langit selatan',
          'Langit barat',
          'Langit timur',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「東の空を見上げると、とても大きくてきれいなにじが出ていました。」 (Saat mendongak ke langit timur, muncul pelangi yang sangat besar dan indah).',
      },
    ],
    level: 'hard',
  },
];
