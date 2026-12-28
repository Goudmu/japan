import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_NATURE: QuizReadingRaw[] = [
  // =========================================================================
  // 1. Mendaki Gunung di Hari Cerah
  // =========================================================================
  {
    title: 'Mendaki Gunung di Hari Cerah',
    titleJp: '晴れた日の山のぼり',
    paragraphs: [
      {
        jp: '先週の日曜日、わたしは友だちのたなかさんと高い山へのぼりました。その日はとてもいい天気で、空はきれいに晴れていました。朝七時に駅で会ってから、バスで山の近くまで行きました。バスのまどから青い空と白い雲が見えました。わたしは山へのぼるのが大好きなので、とてもたのしみでした。',
        id: 'Hari Minggu minggu lalu, saya mendaki gunung yang tinggi bersama teman saya, Tanaka. Hari itu cuacanya sangat bagus, dan langit cerah dengan indah. Setelah bertemu di stasiun pada pukul tujuh pagi, kami pergi sampai dekat gunung dengan bus. Dari jendela bus, terlihat langit biru dan awan putih. Karena saya sangat suka mendaki gunung, saya sangat menantikannya.',
      },
      {
        jp: '山の道には大きい木がたくさんありました。木の上で小さい鳥がきれいな声でないていました。少し歩くと、つめたい水が流れる小さい川もありました。風はすずしくて、とても気もちがよかったです。わたしたちは途中で何回か休みながら、ゆっくり上へのぼりました。',
        id: 'Di jalan gunung terdapat banyak pohon besar. Di atas pohon, burung-burung kecil berkicau dengan suara yang indah. Setelah berjalan sedikit, ada juga sungai kecil tempat air dingin mengalir. Anginnya sejuk dan terasa sangat nyaman. Kami mendaki ke atas perlahan-lahan sambil beristirahat beberapa kali di tengah jalan.',
      },
      {
        jp: '二時間くらいで山の上につきました。上からは広い海と町がよく見えました。おひさまの光があたたかくて、風もやさしくふいていました。そこでふたりでおべんとうを食べて、たくさん写真をとりました。つかれましたが、とてもすてきな一日になりました。',
        id: 'Dalam waktu sekitar dua jam, kami tiba di puncak gunung. Dari atas, laut yang luas dan kota terlihat dengan jelas. Cahaya matahari terasa hangat, dan angin pun bertiup dengan lembut. Di sana kami berdua makan bekal dan mengambil banyak foto. Meskipun lelah, hari itu menjadi hari yang sangat indah.',
      },
    ],
    questions: [
      {
        questionJp: 'ふたりは山の近くまで何で行きましたか。',
        questionId: 'Mereka berdua pergi sampai dekat gunung naik apa?',
        options: ['電車で行きました', 'バスで行きました', '車で行きました', '自転車で行きました'],
        optionsId: ['Pergi dengan kereta', 'Pergi dengan bus', 'Pergi dengan mobil', 'Pergi dengan sepeda'],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「朝七時に駅で会ってから、バスで山の近くまで行きました。」 (Setelah bertemu di stasiun pukul 7 pagi, mereka pergi sampai dekat gunung dengan bus).',
      },
      {
        questionJp: '山の道でどんな鳥を見たり聞いたりしましたか。',
        questionId: 'Burung seperti apa yang dilihat atau didengar di jalan gunung?',
        options: [
          '木の上でないている小さい鳥',
          '川でおよいでいる白い鳥',
          '空を高くとんでいる大きい鳥',
          'おべんとうを食べに来た青い鳥',
        ],
        optionsId: [
          'Burung kecil yang berkicau di atas pohon',
          'Burung putih yang berenang di sungai',
          'Burung besar yang terbang tinggi di langit',
          'Burung biru yang datang memakan bekal',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan 「木の上で小さい鳥がきれいな声でないていました。」 (Di atas pohon, burung-burung kecil berkicau dengan suara yang indah).',
      },
      {
        questionJp: '山の上で何をしましたか。',
        questionId: 'Apa yang mereka lakukan di puncak gunung?',
        options: [
          '川でつめたい水を飲みました',
          'バスを待ちながら休みました',
          'おべんとうを食べて写真をとりました',
          '木の下で一時間くらいねました',
        ],
        optionsId: [
          'Minum air dingin di sungai',
          'Beristirahat sambil menunggu bus',
          'Makan bekal dan mengambil foto',
          'Tidur sekitar satu jam di bawah pohon',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga dijelaskan 「そこでふたりでおべんとうを食べて、たくさん写真をとりました。」 (Di sana mereka berdua makan bekal dan mengambil banyak foto).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 2. Melihat Bunga Sakura di Taman
  // =========================================================================
  {
    title: 'Melihat Bunga Sakura di Taman',
    titleJp: '公園のさくら',
    paragraphs: [
      {
        jp: '春になって、まいにちあたたかくなりました。うちの近くにある大きい公園で、さくらの花がたくさんさきました。きのうの午後、わたしは家族といっしょにその公園へ行きました。天気は晴れで、空には雲が一つもありませんでした。公園には花を見に来た人がおおぜいいました。',
        id: 'Musim semi telah tiba, dan setiap hari menjadi hangat. Di taman besar yang ada di dekat rumah saya, banyak bunga sakura telah mekar. Kemarin siang, saya pergi ke taman itu bersama keluarga. Cuacanya cerah, dan tidak ada satu awan pun di langit. Di taman ada banyak sekali orang yang datang untuk melihat bunga.',
      },
      {
        jp: '公園のまんなかには、とても古くて大きいさくらの木があります。ピンク色の花がいっぱいさいていて、本当にきれいでした。やさしい風がふくと、花びらが雪のようにひらひら落ちました。わたしのいもうとは落ちた花を拾って、うれしそうに笑いました。父と母は木の下にすわって、お茶を飲みました。',
        id: 'Di tengah taman terdapat pohon sakura yang sangat tua dan besar. Bunga berwarna merah muda mekar penuh dan sungguh indah. Ketika angin lembut bertiup, kelopak bunga berguguran melayang-layang seperti salju. Adik perempuan saya memungut bunga yang jatuh dan tertawa dengan gembira. Ayah dan ibu duduk di bawah pohon lalu minum teh.',
      },
      {
        jp: '公園の東がわには小さい池があって、赤い魚がおよいでいました。池のまわりには黄色い花もさいていました。夕方になると少し風がすずしくなりましたが、空がオレンジ色になってきれいでした。わたしたちは五時ごろに公園を出て、歩いて家へ帰りました。来年の春もまたみんなでさくらを見たいです。',
        id: 'Di sisi timur taman ada kolam kecil, dan ikan-ikan merah berenang di sana. Di sekitar kolam juga mekar bunga berwarna kuning. Saat sore tiba angin menjadi sedikit sejuk, tetapi langit berubah menjadi warna jingga dan sangat indah. Kami keluar dari taman sekitar pukul lima lalu berjalan kaki pulang ke rumah. Musim semi tahun depan pun saya ingin melihat sakura lagi bersama semuanya.',
      },
    ],
    questions: [
      {
        questionJp: 'きのうの午後、天気はどうでしたか。',
        questionId: 'Bagaimana cuaca kemarin siang?',
        options: [
          '少し雨がふっていました',
          'くもりで強い風がふいていました',
          '晴れで雲が一つもありませんでした',
          '雪がふってとてもさむかったです',
        ],
        optionsId: [
          'Turun sedikit hujan',
          'Mendung dan angin kencang bertiup',
          'Cerah dan tidak ada satu awan pun',
          'Turun salju dan sangat dingin',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis 「天気は晴れで、空には雲が一つもありませんでした。」 (Cuacanya cerah dan tidak ada satu awan pun di langit).',
      },
      {
        questionJp: '公園の池には何がいましたか。',
        questionId: 'Ada apa di kolam taman?',
        options: ['白い鳥', '小さい犬', '青い魚', '赤い魚'],
        optionsId: ['Burung putih', 'Anjing kecil', 'Ikan biru', 'Ikan merah'],
        answerIdx: 3,
        exp: 'Di paragraf ketiga disebutkan 「公園の東がわには小さい池があって、赤い魚がおよいでいました。」 (Di sisi timur taman ada kolam kecil dan ikan-ikan merah berenang di sana).',
      },
      {
        questionJp: '家族はいつ公園を出ましたか。',
        questionId: 'Kapan keluarga itu meninggalkan taman?',
        options: ['昼の十二時ごろ', '夕方の五時ごろ', '朝の十時ごろ', '夜の七時ごろ'],
        optionsId: ['Sekitar pukul 12 siang', 'Sekitar pukul 5 sore', 'Sekitar pukul 10 pagi', 'Sekitar pukul 7 malam'],
        answerIdx: 1,
        exp: 'Di paragraf ketiga tertulis 「わたしたちは五時ごろに公園を出て、歩いて家へ帰りました。」 (Kami keluar dari taman sekitar pukul lima sore dan berjalan kaki pulang ke rumah).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // 3. Berjalan-jalan Bersama Anjing Saat Hujan
  // =========================================================================
  {
    title: 'Berjalan-jalan Bersama Anjing Saat Hujan',
    titleJp: '雨の日の犬のさんぽ',
    paragraphs: [
      {
        jp: 'わたしは家で一ぴきの犬をかっています。名前は「ポチ」で、茶色くて元気な犬です。ポチは外を歩くのが大好きなので、まいにち朝と夕方にさんぽをします。でも、今朝は早くから空が暗くてくもっていました。朝ごはんを食べているあいだに、雨がふりはじめました。',
        id: 'Saya memelihara seekor anjing di rumah. Namanya "Pochi", anjing berwarna cokelat yang ceria. Karena Pochi sangat suka berjalan di luar, kami berjalan-jalan setiap pagi dan sore. Namun, pagi ini sejak awal langit gelap dan mendung. Saat saya sedang makan sarapan, hujan mulai turun.',
      },
      {
        jp: '雨の日でも、ポチは外へ行きたがります。だからわたしは大きい青い傘をさして、ポチといっしょに家を出ました。外の道はぬれていて、少しつめたい風がふいていました。いつもの公園へ行きましたが、雨なのでだれもいませんでした。木の下でぬれた小さい猫が一ぴき休んでいました。',
        id: 'Meskipun hari hujan, Pochi tetap ingin pergi keluar. Oleh karena itu, saya memakai payung biru yang besar lalu keluar rumah bersama Pochi. Jalan di luar basah dan angin yang sedikit dingin bertiup. Kami pergi ke taman seperti biasa, tetapi karena hujan tidak ada siapa pun di sana. Di bawah pohon, ada seekor kucing kecil yang basah sedang beristirahat.',
      },
      {
        jp: 'ポチはその猫を見て、少しだけおどろいたようでした。でも、ほえないで静かに通りすぎました。わたしたちはいつもより短い十五分くらいでさんぽを終えました。家に帰ってから、タオルでポチの足をきれいにふきました。ポチはすぐにあたたかい部屋で気もちよさそうにねました。',
        id: 'Pochi melihat kucing itu dan tampak sedikit terkejut. Namun, ia tidak menggonggong dan lewat dengan tenang. Kami menyelesaikan jalan-jalan dalam waktu sekitar lima belas menit, lebih singkat dari biasanya. Setelah pulang ke rumah, saya mengelap kaki Pochi sampai bersih dengan handuk. Pochi segera tidur dengan nyaman di kamar yang hangat.',
      },
    ],
    questions: [
      {
        questionJp: '雨はいつふりはじめましたか。',
        questionId: 'Kapan hujan mulai turun?',
        options: [
          '朝ごはんを食べているあいだに',
          'さんぽから帰ったあとに',
          '公園に着いたときに',
          'きのうの夜おそくに',
        ],
        optionsId: [
          'Saat sedang makan sarapan',
          'Setelah pulang dari jalan-jalan',
          'Ketika tiba di taman',
          'Tadi malam larut',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「朝ごはんを食べているあいだに、雨がふりはじめました。」 (Saat sedang makan sarapan, hujan mulai turun).',
      },
      {
        questionJp: '公園の木の下に何がありましたか（いましたか）。',
        questionId: 'Ada apa di bawah pohon di taman?',
        options: [
          '青い傘が置いてありました',
          '友だちが雨やどりをしていました',
          'ぬれた小さい猫が一ぴき休んでいました',
          '茶色い犬が二ひき遊んでいました',
        ],
        optionsId: [
          'Ada payung biru yang diletakkan',
          'Teman sedang berteduh dari hujan',
          'Seekor kucing kecil yang basah sedang beristirahat',
          'Dua ekor anjing cokelat sedang bermain',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan 「木の下でぬれた小さい猫が一ぴき休んでいました。」 (Di bawah pohon, seekor kucing kecil yang basah sedang beristirahat).',
      },
      {
        questionJp: '今朝のさんぽはどうでしたか。',
        questionId: 'Bagaimana jalan-jalan pagi ini?',
        options: [
          '雨なのでさんぽをしませんでした',
          'ポチが猫にほえてたいへんでした',
          'いつもより長い一時間くらい歩きました',
          'いつもより短い十五分くらいで終わりました',
        ],
        optionsId: [
          'Karena hujan, tidak jadi jalan-jalan',
          'Pochi menggonggong pada kucing sehingga merepotkan',
          'Berjalan sekitar satu jam, lebih lama dari biasanya',
          'Selesai dalam sekitar lima belas menit, lebih singkat dari biasanya',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga dijelaskan 「わたしたちはいつもより短い十五分くらいでさんぽを終えました。」 (Kami menyelesaikan jalan-jalan dalam waktu sekitar lima belas menit, lebih singkat dari biasanya).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // 4. Bermain di Laut pada Musim Panas
  // =========================================================================
  {
    title: 'Bermain di Laut pada Musim Panas',
    titleJp: '夏の青い海',
    paragraphs: [
      {
        jp: '去年の八月、わたしはあにと海へ遊びに行きました。電車で一時間半くらい乗ると、きれいな海が見えてきます。その日はとてもあつくて、太陽がまぶしく光っていました。空も海もまっ青で、白い雲が高くうかんでいました。海からは少ししょっぱい風がふいていました。',
        id: 'Bulan Agustus tahun lalu, saya pergi bermain ke laut bersama kakak laki-laki saya. Setelah naik kereta sekitar satu setengah jam, laut yang indah mulai terlihat. Hari itu sangat panas dan matahari bersinar menyilaukan. Baik langit maupun laut berwarna biru cerah, dan awan putih melayang tinggi. Dari arah laut bertiup angin yang sedikit asin.',
      },
      {
        jp: 'わたしたちはすぐに水着に着がえて、海に入りました。水は思ったよりつめたくて、とても気もちがよかったです。あにはおよぐのがじょうずなので、遠くまでスイスイおよぎました。わたしはあまりじょうずではありませんが、浅いところで小さい魚を見ました。光をあびた魚がキラキラしてきれいでした。',
        id: 'Kami segera berganti pakaian renang lalu masuk ke laut. Airnya lebih dingin dari yang saya kira dan terasa sangat menyegarkan. Karena kakak pandai berenang, ia berenang dengan lancar sampai jauh. Saya tidak terlalu pandai, tetapi di tempat yang dangkal saya melihat ikan-ikan kecil. Ikan-ikan yang terkena cahaya itu berkilauan dengan indah.',
      },
      {
        jp: '昼ごはんは海の近くの小さい店で、つめたいそばを食べました。午後はすな浜で大きい貝がらをさがしました。あにが白い大きい貝がらを三つ見つけて、一つわたしにくれました。夕方四時ごろ、少し風が強くふいてきたので帰ることにしました。夏の海はあついですが、また今年も行きたいです。',
        id: 'Untuk makan siang, kami makan soba dingin di kedai kecil dekat laut. Pada sore hari, kami mencari kerang besar di pantai berpasir. Kakak menemukan tiga kerang putih besar dan memberikan satu kepada saya. Sekitar pukul empat sore, karena angin mulai bertiup agak kencang, kami memutuskan pulang. Laut di musim panas memang panas, tetapi tahun ini saya ingin pergi lagi.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」は海の中で何を見ましたか。',
        questionId: 'Apa yang dilihat "saya" di dalam laut?',
        options: ['大きい白い鳥', '赤い大きい魚', 'あにの友だち', 'キラキラした小さい魚'],
        optionsId: ['Burung putih besar', 'Ikan merah besar', 'Teman kakak', 'Ikan-ikan kecil yang berkilauan'],
        answerIdx: 3,
        exp: 'Di paragraf kedua tertulis 「浅いところで小さい魚を見ました。光をあびた魚がキラキラしてきれいでした。」 (Di tempat dangkal melihat ikan-ikan kecil yang berkilauan terkena cahaya).',
      },
      {
        questionJp: 'あには白い貝がらをいくつ見つけましたか。',
        questionId: 'Berapa buah kerang putih yang ditemukan kakak?',
        options: ['一つ', '三つ', '二つ', '四つ'],
        optionsId: ['Satu buah', 'Tiga buah', 'Dua buah', 'Empat buah'],
        answerIdx: 1,
        exp: 'Di paragraf ketiga dijelaskan 「あにが白い大きい貝がらを三つ見つけて、一つわたしにくれました。」 (Kakak menemukan tiga kerang putih besar, lalu memberikan satu kepada saya).',
      },
      {
        questionJp: 'どうして夕方四時ごろに帰ることにしましたか。',
        questionId: 'Mengapa mereka memutuskan pulang sekitar pukul empat sore?',
        options: [
          '少し風が強くふいてきたから',
          '雨がふりはじめたから',
          'おなかがすいて店へ行きたかったから',
          '電車の時間がせまっていたから',
        ],
        optionsId: [
          'Karena angin mulai bertiup agak kencang',
          'Karena hujan mulai turun',
          'Karena lapar dan ingin pergi ke kedai',
          'Karena waktu kereta sudah mepet',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「夕方四時ごろ、少し風が強くふいてきたので帰ることにしました。」 (Sekitar pukul empat sore, karena angin mulai bertiup agak kencang, mereka memutuskan untuk pulang).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 5. Pergi ke Kebun Binatang
  // =========================================================================
  {
    title: 'Pergi ke Kebun Binatang',
    titleJp: 'たのしい動物園',
    paragraphs: [
      {
        jp: '土曜日に、わたしはおとうとと大きい動物園へ行きました。その日はくもりでしたが、あつくもさむくもなくてちょうどいい天気でした。動物園の入口には、赤い花と白い花がたくさんうえてありました。中に入ると、いろいろな動物の声が聞こえました。おとうとは動物園がはじめてなので、とてもワクワクしていました。',
        id: 'Pada hari Sabtu, saya pergi ke kebun binatang besar bersama adik laki-laki saya. Hari itu mendung, tetapi tidak panas dan tidak dingin sehingga cuacanya sangat pas. Di pintu masuk kebun binatang, banyak bunga merah dan putih ditanam. Ketika masuk ke dalam, terdengar suara berbagai macam hewan. Karena ini pertama kalinya bagi adik pergi ke kebun binatang, ia sangat bersemangat.',
      },
      {
        jp: 'はじめに、大きいぞうを見ました。ぞうは長い鼻で水を飲んでいて、とても大きかったです。つぎに、高い木の上で遊んでいるさるを見ました。さるは元気よくあちこちにとんでいて、おとうとは大笑いしました。そのあと、きれいな青い羽の鳥や小さいうさぎも見ました。',
        id: 'Pertama-tama, kami melihat gajah yang besar. Gajah itu minum air dengan belalainya yang panjang dan tubuhnya sangat besar. Berikutnya, kami melihat monyet yang sedang bermain di atas pohon tinggi. Monyet-monyet melompat ke sana kemari dengan lincah, dan adik tertawa terbahak-bahak. Setelah itu, kami juga melihat burung berbulu biru yang indah dan kelinci kecil.',
      },
      {
        jp: '一時ごろに、大きい木の下のベンチでパンとジュースを食べました。休んでいると、少しだけ晴れ間が出て、おひさまが見えました。午後は白い熊と大きいトラを見てから、おみやげ屋に入りました。おとうとはぞうの小さいぬいぐるみを買ってもらって大よろこびでした。一日中たくさん歩きましたが、とてもよい思い出になりました。',
        id: 'Sekitar pukul satu, kami makan roti dan minum jus di bangku di bawah pohon besar. Saat sedang beristirahat, langit sedikit terbuka cerah dan matahari terlihat. Pada sore hari, setelah melihat beruang putih dan harimau besar, kami masuk ke toko oleh-oleh. Adik sangat senang karena dibelikan boneka gajah kecil. Meskipun berjalan banyak sepanjang hari, itu menjadi kenangan yang sangat indah.',
      },
    ],
    questions: [
      {
        questionJp: '土曜日の朝の天気はどうでしたか。',
        questionId: 'Bagaimana cuaca pada Sabtu pagi (saat pergi ke kebun binatang)?',
        options: [
          'とてもあつい晴れでした',
          'くもりでちょうどいい天気でした',
          '雨がふっていてさむかったです',
          '雪がふっていました',
        ],
        optionsId: [
          'Cerah yang sangat panas',
          'Mendung dan cuacanya sangat pas',
          'Turun hujan dan dingin',
          'Turun salju',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「その日はくもりでしたが、あつくもさむくもなくてちょうどいい天気でした。」 (Hari itu mendung, tetapi tidak panas dan tidak dingin sehingga cuacanya pas).',
      },
      {
        questionJp: 'ふたりの見物で、いちばんはじめに見た動物は何ですか。',
        questionId: 'Hewan apa yang paling pertama dilihat oleh mereka berdua?',
        options: ['さる', '白い熊', 'うさぎ', 'ぞう'],
        optionsId: ['Monyet', 'Beruang putih', 'Kelinci', 'Gajah'],
        answerIdx: 3,
        exp: 'Di paragraf kedua disebutkan 「はじめに、大きいぞうを見ました。」 (Pertama-tama, mereka melihat gajah besar).',
      },
      {
        questionJp: 'おとうとはおみやげ屋で何を買ってもらいましたか。',
        questionId: 'Apa yang dibelikan untuk adik di toko oleh-oleh?',
        options: [
          'さるの絵の本',
          '鳥のしゃしん',
          'ぞうの小さいぬいぐるみ',
          'パンとジュース',
        ],
        optionsId: [
          'Buku bergambar monyet',
          'Foto burung',
          'Boneka gajah kecil',
          'Roti dan jus',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「おとうとはぞうの小さいぬいぐるみを買ってもらって大よろこびでした。」 (Adik sangat senang karena dibelikan boneka gajah kecil).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 6. Kucing Putih di Dekat Sungai
  // =========================================================================
  {
    title: 'Kucing Putih di Dekat Sungai',
    titleJp: '川の近くの白い猫',
    paragraphs: [
      {
        jp: 'わたしの町の南には、長くてきれいな川が流れています。わたしは学校から帰るまえに、よくその川の橋をわたります。川の水はとてもすんでいて、小さい魚がおよいでいるのが見えます。川のそばにはみどりの草と白い小さい花がたくさん生えています。夕方の風はとてもすずしくて気もちがいいです。',
        id: 'Di sebelah selatan kota saya, mengalir sungai yang panjang dan indah. Sebelum pulang dari sekolah, saya sering menyeberangi jembatan sungai itu. Air sungainya sangat jernih sehingga ikan-ikan kecil yang berenang dapat terlihat. Di tepi sungai tumbuh banyak rumput hijau dan bunga-bunga kecil berwarna putih. Angin sore hari sangat sejuk dan terasa nyaman.',
      },
      {
        jp: 'ある日、橋の近くの草の上で一ぴきの白い猫を見つけました。その猫は耳の先だけ黒くて、とてもかわいかったです。わたしはそっと近づいて「こんにちは」と話しかけました。猫は逃げないで、小さい声で「ニャー」となきました。あたたかいおひさまの下で、とてもねむそうにしていました。',
        id: 'Suatu hari, saya menemukan seekor kucing putih di atas rumput dekat jembatan. Kucing itu hanya ujung telinganya yang hitam dan sangat lucu. Saya mendekat pelan-pelan lalu menyapanya, "Halo". Kucing itu tidak lari dan mengeong "Meong" dengan suara kecil. Di bawah matahari yang hangat, ia tampak sangat mengantuk.',
      },
      {
        jp: 'それからは、ほとんどまいにち橋の近くでその猫に会います。晴れた日は草の上でねていて、雨の日は橋の下で雨をよけています。きのうは空がきれいな赤色になったとき、猫といっしょに川をながめました。鳥が三ば川の上をとんでいきました。あの白い猫に会うのが、今のわたしのまいにちのたのしみです。',
        id: 'Sejak saat itu, hampir setiap hari saya bertemu kucing itu di dekat jembatan. Pada hari cerah ia tidur di atas rumput, dan pada hari hujan ia berteduh dari hujan di bawah jembatan. Kemarin, ketika langit berubah menjadi merah indah, saya memandangi sungai bersama kucing itu. Tiga ekor burung terbang melintasi atas sungai. Bertemu kucing putih itu kini menjadi kesenangan saya setiap hari.',
      },
    ],
    questions: [
      {
        questionJp: 'その白い猫にはどんなとくちょうがありますか。',
        questionId: 'Ciri seperti apa yang dimiliki kucing putih tersebut?',
        options: [
          '耳の先だけ黒いです',
          '足がぜんぶ茶色いです',
          'とても大きい声でほえます',
          '人を見るとすぐに逃げます',
        ],
        optionsId: [
          'Hanya ujung telinganya yang hitam',
          'Semua kakinya berwarna cokelat',
          'Menggonggong dengan suara sangat besar',
          'Begitu melihat orang langsung lari',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua tertulis 「その猫は耳の先だけ黒くて、とてもかわいかったです。」 (Kucing itu hanya ujung telinganya yang berwarna hitam dan sangat lucu).',
      },
      {
        questionJp: '雨の日、白い猫はどこにいますか。',
        questionId: 'Pada hari hujan, di mana kucing putih itu berada?',
        options: [
          '学校の入口にいます',
          '橋の下にいます',
          '草の上でねています',
          '木の上にとまっています',
        ],
        optionsId: [
          'Di pintu masuk sekolah',
          'Di bawah jembatan',
          'Tidur di atas rumput',
          'Bertengger di atas pohon',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga dijelaskan 「晴れた日は草の上でねていて、雨の日は橋の下で雨をよけています。」 (Pada hari cerah ia tidur di atas rumput, dan pada hari hujan ia berteduh di bawah jembatan).',
      },
      {
        questionJp: 'きのうの夕方、川の上を何ばの鳥がとんでいきましたか。',
        questionId: 'Kemarin sore, berapa ekor burung yang terbang di atas sungai?',
        options: ['一わ', '二わ', '五わ', '三ば'],
        optionsId: ['Satu ekor', 'Dua ekor', 'Lima ekor', 'Tiga ekor'],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「鳥が三ば川の上をとんでいきました。」 (Tiga ekor burung terbang melintasi atas sungai).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // 7. Hari Bersalju Pertama
  // =========================================================================
  {
    title: 'Hari Bersalju Pertama',
    titleJp: '今年初めての雪',
    paragraphs: [
      {
        jp: '今朝おきてまどを開けると、外はまっ白でした。きのうの夜から静かに雪がふっていたようです。わたしの町では、今年初めての雪です。空はまだ白くくもっていて、つめたい雪がすこしずつふっていました。木の上も家のやねも、ぜんぶ白い雪におおわれていました。',
        id: 'Pagi ini ketika saya bangun dan membuka jendela, di luar serba putih. Tampaknya sejak tadi malam salju turun dengan tenang. Di kota saya, ini adalah salju pertama tahun ini. Langit masih mendung putih, dan salju dingin masih turun sedikit demi sedikit. Atas pohon maupun atap rumah semuanya tertutup salju putih.',
      },
      {
        jp: '朝ごはんのあと、わたしはあたたかいコートとてぶくろをつけて外へ出ました。空気はとてもつめたいですが、雪の景色が本当にきれいでした。公園へ行くと、近所の子どもたちがもう雪で遊んでいました。わたしも友だちのさとうさんと、大きい雪だるまを作りました。小さい黒い石を目にして、赤いぼうしをかぶせました。',
        id: 'Setelah sarapan, saya memakai mantel hangat dan sarung tangan lalu pergi keluar. Udaranya sangat dingin, tetapi pemandangan saljunya sungguh indah. Ketika pergi ke taman, anak-anak sekitar sudah bermain salju. Saya pun membuat manusia salju yang besar bersama teman saya, Sato. Kami menjadikan batu hitam kecil sebagai matanya dan memakaikannya topi merah.',
      },
      {
        jp: '昼ごろになると雪はやんで、空からあたたかい太陽が出ました。太陽の光で、白い雪がまぶしく光っていました。雪の上を小さい鳥がぴょんぴょん歩いていて、足あとがかわいかったです。少しさむくなってきたので、わたしたちは家へ帰ってあたたかいココアを飲みました。さむい冬も、雪の日があるとたのしいです。',
        id: 'Menjelang siang salju berhenti, dan matahari yang hangat muncul dari langit. Karena sinar matahari, salju putih bersinar menyilaukan. Seekor burung kecil melompat-lompat berjalan di atas salju, dan jejak kakinya sangat lucu. Karena mulai terasa agak dingin, kami pulang ke rumah lalu minum cokelat panas. Musim dingin yang dingin pun terasa menyenangkan jika ada hari bersalju.',
      },
    ],
    questions: [
      {
        questionJp: '雪はいつからふっていたようですか。',
        questionId: 'Sejak kapan salju tampaknya sudah turun?',
        options: [
          '今日の昼ごろから',
          'おとといの朝から',
          'きのうの夜から',
          '先週の日曜日から',
        ],
        optionsId: [
          'Sejak sekitar siang hari ini',
          'Sejak dua hari lalu pagi',
          'Sejak tadi malam',
          'Sejak hari Minggu minggu lalu',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis 「きのうの夜から静かに雪がふっていたようです。」 (Tampaknya salju sudah turun dengan tenang sejak tadi malam).',
      },
      {
        questionJp: '雪だるまの目には何を使いましたか。',
        questionId: 'Apa yang digunakan untuk mata manusia salju?',
        options: [
          '小さい黒い石',
          '赤いぼうし',
          '木のえだ',
          '青いボタン',
        ],
        optionsId: [
          'Batu hitam kecil',
          'Topi merah',
          'Ranting pohon',
          'Kancing biru',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan 「小さい黒い石を目にして、赤いぼうしをかぶせました。」 (Mereka menjadikan batu hitam kecil sebagai mata dan memakaikannya topi merah).',
      },
      {
        questionJp: '昼ごろの天気はどうなりましたか。',
        questionId: 'Bagaimana cuaca menjelang siang hari?',
        options: [
          '強い風がふいて雪がもっとふりました',
          '雪がやんで太陽が出ました',
          '雨がふりはじめて雪がとけました',
          '空が暗くなってくもりました',
        ],
        optionsId: [
          'Angin kencang bertiup dan salju turun lebih lebat',
          'Salju berhenti dan matahari muncul',
          'Hujan mulai turun dan salju mencair',
          'Langit menjadi gelap dan mendung',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga tertulis 「昼ごろになると雪はやんで、空からあたたかい太陽が出ました。」 (Menjelang siang salju berhenti, dan matahari yang hangat muncul dari langit).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // 8. Melihat Bintang di Malam yang Cerah
  // =========================================================================
  {
    title: 'Melihat Bintang di Malam yang Cerah',
    titleJp: '星がきれいな夜',
    paragraphs: [
      {
        jp: '秋の休みに、わたしは家族と山の近くにあるおばあちゃんの家へ行きました。おばあちゃんの家は静かな村にあって、まわりに高い建物がありません。昼のあいだは少し雨がふっていましたが、夜になるときれいに晴れました。夜八時ごろ、わたしはおばあちゃんと庭へ出ました。空を見上げると、星がたくさん光っていました。',
        id: 'Pada liburan musim gugur, saya pergi ke rumah nenek yang ada di dekat gunung bersama keluarga. Rumah nenek berada di desa yang tenang, dan di sekitarnya tidak ada bangunan tinggi. Pada siang hari sempat turun sedikit hujan, tetapi saat malam tiba langit cerah dengan indah. Sekitar pukul delapan malam, saya keluar ke halaman bersama nenek. Ketika menengadah ke langit, banyak sekali bintang bersinar.',
      },
      {
        jp: 'わたしが住んでいる大きい町では、夜もあかるいので星があまり見えません。でも、おばあちゃんの村の空はまっ黒で、数えきれないほどの星が見えました。まるくてあかるい月も、遠い山の上に出ていました。つめたい秋の風がやさしくふいて、木の葉がカサカサと音をたてました。近くで虫の声もきれいに聞こえました。',
        id: 'Di kota besar tempat saya tinggal, malam hari pun terang sehingga bintang tidak terlalu terlihat. Namun, langit di desa nenek hitam pekat dan terlihat bintang yang tak terhitung jumlahnya. Bulan yang bulat dan terang juga muncul di atas gunung yang jauh. Angin musim gugur yang sejuk bertiup lembut, dan daun-daun pohon berbunyi gemerisik. Di dekat sana suara serangga pun terdengar dengan indah.',
      },
      {
        jp: 'おばあちゃんは「秋の夜は空気がきれいだから、星がよく見えるよ」と教えてくれました。わたしたちは三十分くらい庭のいすにすわって、ずっと空を見ていました。そのとき、流れ星が一つスッと光って消えました。わたしははじめて流れ星を見たので、とてもおどろきました。あんなにきれいな夜空は、一生わすれません。',
        id: 'Nenek memberi tahu saya, "Pada malam musim gugur udaranya bersih, jadi bintang terlihat dengan jelas." Kami duduk di kursi halaman sekitar tiga puluh menit dan terus memandangi langit. Saat itu, satu bintang jatuh melintas bersinar lalu menghilang. Karena ini pertama kalinya saya melihat bintang jatuh, saya sangat terkejut. Langit malam yang seindah itu tidak akan saya lupakan seumur hidup.',
      },
    ],
    questions: [
      {
        questionJp: '昼のあいだの天気はどうでしたか。',
        questionId: 'Bagaimana cuaca pada siang hari?',
        options: [
          '雪がふっていました',
          '一日中きれいに晴れていました',
          '強い風がふいていました',
          '少し雨がふっていました',
        ],
        optionsId: [
          'Turun salju',
          'Cerah indah sepanjang hari',
          'Angin kencang bertiup',
          'Turun sedikit hujan',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis 「昼のあいだは少し雨がふっていましたが、夜になるときれいに晴れました。」 (Pada siang hari sempat turun sedikit hujan, tetapi saat malam langit menjadi cerah).',
      },
      {
        questionJp: 'どうして「わたし」の町では星があまり見えませんか。',
        questionId: 'Mengapa di kota tempat tinggal "saya" bintang tidak terlalu terlihat?',
        options: [
          'まいにち雨がふっているから',
          '山が多くて空がせまいから',
          '大きい町で夜もあかるいから',
          '木が高くて空が見えないから',
        ],
        optionsId: [
          'Karena setiap hari turun hujan',
          'Karena banyak gunung sehingga langit sempit',
          'Karena kota besar dan malam hari pun terang',
          'Karena pohonnya tinggi sehingga langit tidak terlihat',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua dijelaskan 「わたしが住んでいる大きい町では、夜もあかるいので星があまり見えません。」 (Di kota besar tempat saya tinggal, malam pun terang sehingga bintang jarang terlihat).',
      },
      {
        questionJp: '「わたし」が庭で空を見ていて、いちばんおどろいたことは何ですか。',
        questionId: 'Apa hal yang paling membuat "saya" terkejut saat melihat langit di halaman?',
        options: [
          'はじめて流れ星を見たこと',
          '月の色が赤かったこと',
          '大きい鳥が庭に下りてきたこと',
          '急に雨がふりはじめたこと',
        ],
        optionsId: [
          'Melihat bintang jatuh untuk pertama kalinya',
          'Warna bulannya merah',
          'Burung besar turun ke halaman',
          'Hujan tiba-tiba mulai turun',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「そのとき、流れ星が一つスッと光って消えました。わたしははじめて流れ星を見たので、とてもおどろきました。」 (Ia sangat terkejut karena melihat bintang jatuh untuk pertama kalinya).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 9. Memancing Ikan di Sungai Bersama Kakek
  // =========================================================================
  {
    title: 'Memancing Ikan di Sungai Bersama Kakek',
    titleJp: 'おじいさんと川の魚つり',
    paragraphs: [
      {
        jp: '先月の日曜日、わたしはおじいさんといっしょに山の川へ魚つりに行きました。おじいさんは魚つりが大好きで、とてもじょうずです。朝六時に車で家を出て、七時ごろに川に着きました。まわりの山はみどりがいっぱいで、空気がとてもおいしかったです。川の水はつめたくて、石の間を元気よく流れていました。',
        id: 'Hari Minggu bulan lalu, saya pergi memancing ikan di sungai gunung bersama kakek. Kakek sangat suka memancing ikan dan sangat pandai. Kami berangkat dari rumah dengan mobil pada pukul enam pagi dan tiba di sungai sekitar pukul tujuh. Gunung di sekitarnya penuh dengan warna hijau dan udaranya terasa sangat segar. Air sungainya dingin dan mengalir deras di antara bebatuan.',
      },
      {
        jp: 'はじめは少し雲が多かったですが、九時ごろにはきれいに晴れました。おじいさんはすぐに大きい魚を二ひきつりました。わたしは一時間くらい待ちましたが、ぜんぜんつれませんでした。少しざんねんだと思っていると、白い鳥が一わ川の近くに飛んできました。そのすぐあと、わたしのさおが強くうごきました。',
        id: 'Pada awalnya awan agak banyak, tetapi sekitar pukul sembilan langit menjadi cerah dengan indah. Kakek segera berhasil memancing dua ekor ikan besar. Saya menunggu sekitar satu jam, tetapi sama sekali tidak mendapat ikan. Ketika saya merasa sedikit kecewa, seekor burung putih terbang mendekat ke sungai. Tepat setelah itu, pancing saya bergerak kuat.',
      },
      {
        jp: 'おじいさんに手伝ってもらって、わたしもついに魚を一ぴきつりました。きらきら光るきれいな川魚で、とてもうれしかったです。昼ごはんに、川べりで持ってきたおにぎりを食べました。午後はもう一ぴきつってから、二時ごろに家へ帰りました。夜、つった魚をおばあちゃんが焼いてくれて、家族みんなでおいしく食べました。',
        id: 'Dengan dibantu kakek, saya pun akhirnya berhasil memancing seekor ikan. Ikan sungai yang berkilauan indah itu membuat saya sangat senang. Untuk makan siang, kami makan onigiri yang kami bawa di tepi sungai. Pada sore hari, setelah memancing satu ekor lagi, kami pulang ke rumah sekitar pukul dua. Malam harinya, nenek memanggang ikan hasil pancingan itu, dan seluruh keluarga memakannya dengan lezat.',
      },
    ],
    questions: [
      {
        questionJp: 'ふたりは朝何時ごろに川に着きましたか。',
        questionId: 'Sekitar pukul berapa mereka berdua tiba di sungai pada pagi hari?',
        options: ['朝六時ごろ', '朝七時ごろ', '朝八時ごろ', '朝九時ごろ'],
        optionsId: ['Sekitar pukul 6 pagi', 'Sekitar pukul 7 pagi', 'Sekitar pukul 8 pagi', 'Sekitar pukul 9 pagi'],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「朝六時に車で家を出て、七時ごろに川に着きました。」 (Berangkat dari rumah pukul enam pagi dengan mobil, lalu tiba di sungai sekitar pukul tujuh).',
      },
      {
        questionJp: '「わたし」はぜんぶで何びき魚をつりましたか。',
        questionId: 'Total berapa ekor ikan yang berhasil dipancing oleh "saya"?',
        options: ['一ぴき', '三びき', '二ひき', '四ひき'],
        optionsId: ['Satu ekor', 'Tiga ekor', 'Dua ekor', 'Empat ekor'],
        answerIdx: 2,
        exp: 'Di paragraf ketiga disebutkan 「わたしもついに魚を一ぴきつりました」 (berhasil memancing satu ekor) lalu 「午後はもう一ぴきつってから」 (sore hari memancing satu ekor lagi), sehingga totalnya 2 ekor (二ひき).',
      },
      {
        questionJp: 'つった魚はどうしましたか。',
        questionId: 'Diapakan ikan-ikan yang berhasil dipancing tersebut?',
        options: [
          'ぜんぶ川へもどしました',
          '友だちの家にあげました',
          '白い鳥にあげました',
          'おばあちゃんが焼いて、家族みんなで食べました',
        ],
        optionsId: [
          'Semuanya dikembalikan ke sungai',
          'Diberikan ke rumah teman',
          'Diberikan kepada burung putih',
          'Dipanggang oleh nenek dan dimakan seluruh keluarga',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「夜、つった魚をおばあちゃんが焼いてくれて、家族みんなでおいしく食べました。」 (Malam hari nenek memanggang ikan yang dipancing dan seluruh keluarga memakannya dengan lezat).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // 10. Merawat Bunga di Kebun Rumah
  // =========================================================================
  {
    title: 'Merawat Bunga di Kebun Rumah',
    titleJp: '庭の花と小さい鳥',
    paragraphs: [
      {
        jp: 'わたしの家には小さい庭があります。母は花が大好きなので、庭でいろいろな花を育てています。赤いバラや黄色いチューリップ、白い小さい花もたくさんあります。庭のすみには、背の高いみかんの木が一本立っています。晴れた日の朝、庭に出るととてもいいにおいがします。',
        id: 'Di rumah saya ada sebuah halaman kebun kecil. Karena ibu sangat menyukai bunga, beliau menanam berbagai macam bunga di kebun. Ada mawar merah, tulip kuning, dan banyak juga bunga kecil berwarna putih. Di sudut kebun berdiri sebatang pohon jeruk yang tinggi. Pada pagi hari yang cerah, ketika keluar ke kebun tercium bau yang sangat harum.',
      },
      {
        jp: 'わたしはまいあさ学校へ行くまえに、花に水をあげます。でも、雨がふった日は水をあげなくてもいいです。きのうは一日中やさしい雨がふったので、花の葉がきれいにあらわれました。今朝はよく晴れて、あたたかい太陽が庭をてらしています。水つぶが光っていて、宝石のように見えます。',
        id: 'Setiap pagi sebelum pergi ke sekolah, saya menyiram bunga-bunga. Namun, pada hari hujan turun, saya tidak perlu menyiramnya. Kemarin hujan lembut turun sepanjang hari sehingga daun-daun bunga tercuci dengan bersih. Pagi ini cuaca sangat cerah, dan matahari yang hangat menyinari kebun. Tetesan air berkilauan dan terlihat seperti permata.',
      },
      {
        jp: '朝ごはんのあと、みかんの木に小さい茶色い鳥が二わ来ました。二わはえだの上でたのしそうになきながら遊んでいました。ときどき、となりの家の黒い猫が庭へ遊びに来ることもあります。でも、今日は猫がいなかったので、鳥たちは長いあいだ木の上にいました。自然が身近にある庭を、わたしはとても大切にしています。',
        id: 'Setelah sarapan, dua ekor burung kecil berwarna cokelat datang ke pohon jeruk. Keduanya bermain sambil berkicau gembira di atas dahan. Kadang-kadang, kucing hitam milik rumah tetangga juga datang bermain ke kebun. Namun, hari ini karena kucingnya tidak ada, burung-burung itu berada di atas pohon untuk waktu yang lama. Saya sangat menyayangi kebun yang membuat alam terasa begitu dekat ini.',
      },
    ],
    questions: [
      {
        questionJp: '庭のすみにある木は何の木ですか。',
        questionId: 'Pohon apa yang ada di sudut kebun?',
        options: ['みかんの木', 'さくらの木', 'りんごの木', 'バラの木'],
        optionsId: ['Pohon jeruk', 'Pohon sakura', 'Pohon apel', 'Pohon mawar'],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「庭のすみには、背の高いみかんの木が一本立っています。」 (Di sudut kebun berdiri sebatang pohon jeruk yang tinggi).',
      },
      {
        questionJp: '「わたし」はどんな日に花に水をあげませんか。',
        questionId: 'Pada hari seperti apa "saya" tidak menyiram bunga?',
        options: [
          '風がすずしい日',
          '太陽が出ている晴れた日',
          '学校が休みの日曜日',
          '雨がふった日',
        ],
        optionsId: [
          'Hari yang anginnya sejuk',
          'Hari cerah saat matahari bersinar',
          'Hari Minggu saat sekolah libur',
          'Hari ketika hujan turun',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua disebutkan 「でも、雨がふった日は水をあげなくてもいいです。」 (Namun, pada hari hujan turun, tidak perlu menyiram bunga).',
      },
      {
        questionJp: 'どうして今朝、茶色い鳥たちは長いあいだ木の上にいましたか。',
        questionId: 'Mengapa pagi ini burung-burung cokelat berada di atas pohon untuk waktu yang lama?',
        options: [
          '雨が強くふっていたから',
          '母がえさをたくさんあげたから',
          'となりの家の黒い猫がいなかったから',
          'みかんの実がたくさんなっていたから',
        ],
        optionsId: [
          'Karena hujan turun dengan deras',
          'Karena ibu memberi banyak makanan',
          'Karena kucing hitam milik rumah tetangga tidak ada',
          'Karena banyak buah jeruk yang berbuah',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「でも、今日は猫がいなかったので、鳥たちは長いあいだ木の上にいました。」 (Namun, hari ini karena kucing hitam tetangga tidak ada, burung-burung itu berada di atas pohon untuk waktu yang lama).',
      },
    ],
    level: 'hard',
  },
];
