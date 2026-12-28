import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_FOOD: QuizReadingRaw[] = [
  // =========================================================================
  // 1. Sarapan Keluarga Saya
  // =========================================================================
  {
    title: 'Sarapan Keluarga Saya',
    titleJp: 'わたしの家の朝ごはん',
    paragraphs: [
      {
        jp: 'わたしは毎朝七時に起きます。顔をあらってから、かぞくといっしょに朝ごはんを食べます。父と母はいつも日本の朝ごはんが好きです。二人はあたたかいごはんとみそしる、それにやき魚を食べます。食後にあつい緑茶をゆっくり飲みます。',
        id: 'Saya bangun pukul tujuh setiap pagi. Setelah mencuci muka, saya makan sarapan bersama keluarga. Ayah dan ibu selalu menyukai sarapan ala Jepang. Mereka berdua makan nasi hangat dan sup miso, ditambah ikan bakar. Setelah makan, mereka minum teh hijau panas dengan santai.',
      },
      {
        jp: 'でも、わたしと妹はパンのほうが好きです。毎朝、パンとたまごとりんごを食べます。わたしはぎゅうにゅうを飲みますが、妹はオレンジジュースを飲みます。ときどき、母が甘いバナナも出してくれます。パンとくだものはおいしくて、朝から元気が出ます。',
        id: 'Namun, saya dan adik perempuan saya lebih suka roti. Setiap pagi, kami makan roti, telur, dan apel. Saya minum susu, sedangkan adik perempuan saya minum jus jeruk. Kadang-kadang, ibu juga menyajikan pisang yang manis. Roti dan buah rasanya enak, sehingga saya bersemangat sejak pagi.',
      },
      {
        jp: '日曜日の朝は、かぞくみんなに時間があります。だから、父がだいどころで特別な朝ごはんを作ります。父はたまごとやさいの料理がとてもじょうずです。その日は父と母もパンを食べて、みんなでコーヒーやぎゅうにゅうを飲みます。日曜日の朝ごはんがいちばん楽しいです。',
        id: 'Pada Minggu pagi, seluruh keluarga memiliki waktu luang. Oleh karena itu, ayah membuat sarapan spesial di dapur. Ayah sangat pandai memasak hidangan telur dan sayur. Pada hari itu ayah dan ibu juga makan roti, lalu kami semua minum kopi atau susu. Sarapan hari Minggu adalah yang paling menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: '父と母はいつも朝ごはんに何を食べますか。',
        questionId: 'Apa yang biasanya dimakan ayah dan ibu untuk sarapan?',
        options: [
          'パンとたまごとりんご',
          'ごはんとみそしるとやき魚',
          'パンとバナナとやさい',
          'ごはんとたまごとにく',
        ],
        optionsId: [
          'Roti, telur, dan apel',
          'Nasi, sup miso, dan ikan bakar',
          'Roti, pisang, dan sayur',
          'Nasi, telur, dan daging',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 disebutkan bahwa ayah dan ibu menyukai sarapan Jepang, dan mereka makan nasi hangat, sup miso, serta ikan bakar (ごはんとみそしる、それにやき魚を食べます).',
      },
      {
        questionJp: '妹は毎朝何を飲みますか。',
        questionId: 'Apa yang diminum adik perempuan setiap pagi?',
        options: [
          'あつい緑茶',
          'ぎゅうにゅう',
          'オレンジジュース',
          'あたたかいコーヒー',
        ],
        optionsId: [
          'Teh hijau panas',
          'Susu',
          'Jus jeruk',
          'Kopi hangat',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「わたしはぎゅうにゅうを飲みますが、妹はオレンジジュースを飲みます」 yang berarti saya minum susu, sedangkan adik perempuan minum jus jeruk.',
      },
      {
        questionJp: '日曜日の朝について、正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang Minggu pagi?',
        options: [
          '父がたまごとやさいの料理を作ります。',
          'かぞくみんなでレストランへ行きます。',
          '母がパンとみそしるを作ります。',
          '父と母はごはんだけ食べます。',
        ],
        optionsId: [
          'Ayah membuat masakan telur dan sayur.',
          'Seluruh keluarga pergi ke restoran.',
          'Ibu membuat roti dan sup miso.',
          'Ayah dan ibu hanya makan nasi.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 dijelaskan bahwa pada Minggu pagi ayah membuat sarapan spesial di dapur, dan ayah sangat pandai memasak telur dan sayur (父がだいどころで特別な朝ごはんを作ります。父はたまごとやさいの料理がとてもじょうずです).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // 2. Makan Siang di Kantin Sekolah
  // =========================================================================
  {
    title: 'Makan Siang di Kantin Sekolah',
    titleJp: '学校のしょくどうで昼ごはん',
    paragraphs: [
      {
        jp: 'わたしはいつも学校へおべんとうを持って行きます。でも、今日は朝いそがしかったので、おべんとうを作りませんでした。十二時十分から昼休みになります。わたしは友だちのけんじさんと学校のしょくどうへ行きました。しょくどうは学生が多くて、とてもにぎやかでした。',
        id: 'Saya biasanya membawa bekal ke sekolah. Namun, karena pagi ini sibuk, saya tidak membuat bekal. Mulai pukul 12.10 adalah jam istirahat makan siang. Saya pergi ke kantin sekolah bersama teman saya, Kenji. Kantinnya ramai dengan banyak siswa dan sangat meriah.',
      },
      {
        jp: 'しょくどうの料理は安くておいしいです。わたしはにくとやさいのカレーをたのみました。カレーは五百円で、すこしからかったです。でも、あたたかいごはんによく合って、とてもおいしかったです。わたしはカレーといっしょにつめたい水を二はい飲みました。',
        id: 'Masakan di kantin murah dan enak. Saya memesan kari daging dan sayur. Karinya seharga 500 yen dan sedikit pedas. Namun, sangat cocok dengan nasi hangat dan rasanya sangat enak. Saya minum dua gelas air dingin bersama kari itu.',
      },
      {
        jp: 'けんじさんはあついラーメンを食べました。ラーメンの上におおきいにくとたまごがのっていました。けんじさんは「ここのラーメンは本当においしいよ」と言いました。昼ごはんのあとで、わたしたちはお茶を飲みながらすこし話しました。また来週もしょくどうで食べたいです。',
        id: 'Kenji makan ramen panas. Di atas ramennya ada daging besar dan telur. Kenji berkata, "Ramen di sini benar-benar enak, lho." Setelah makan siang, kami mengobrol sebentar sambil minum teh. Minggu depan pun saya ingin makan di kantin lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして今日おべんとうを持って行きませんでしたか。',
        questionId: 'Mengapa hari ini ia tidak membawa bekal?',
        options: [
          'おべんとうがきらいだからです。',
          'けんじさんとやくそくしたからです。',
          'しょくどうのカレーが食べたかったからです。',
          '朝いそがしくて作らなかったからです。',
        ],
        optionsId: [
          'Karena tidak suka bekal.',
          'Karena sudah berjanji dengan Kenji.',
          'Karena ingin makan kari kantin.',
          'Karena pagi sibuk sehingga tidak membuatnya.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 disebutkan 「今日は朝いそがしかったので、おべんとうを作りませんでした」 (karena pagi ini sibuk, saya tidak membuat bekal).',
      },
      {
        questionJp: 'わたしが食べたカレーはどうでしたか。',
        questionId: 'Bagaimana rasa dan harga kari yang dimakan "saya"?',
        options: [
          '五百円で、すこしからくておいしかったです。',
          '五百円で、あまくておいしかったです。',
          '高くて、とてもからかったです。',
          '安くて、つめたくておいしかったです。',
        ],
        optionsId: [
          '500 yen, sedikit pedas dan enak.',
          '500 yen, manis dan enak.',
          'Mahal dan sangat pedas.',
          'Murah, dingin, dan enak.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「カレーは五百円で、すこしからかったです。でも、あたたかいごはんによく合って、とてもおいしかったです」.',
      },
      {
        questionJp: 'けんじさんは何を食べましたか。',
        questionId: 'Apa yang dimakan Kenji?',
        options: [
          'にくとやさいのカレー',
          'おべんとうとお茶',
          'にくとたまごのラーメン',
          'パンとつめたい水',
        ],
        optionsId: [
          'Kari daging dan sayur',
          'Bekal dan teh',
          'Ramen dengan daging dan telur',
          'Roti dan air dingin',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 disebutkan bahwa Kenji makan ramen panas yang di atasnya terdapat daging besar dan telur (あついラーメンを食べました。ラーメンの上におおきいにくとたまごがのっていました).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // 3. Belanja Bahan Masakan di Supermarket
  // =========================================================================
  {
    title: 'Belanja Bahan Masakan di Supermarket',
    titleJp: 'スーパーでかいもの',
    paragraphs: [
      {
        jp: '土曜日のごご、わたしは母といっしょにスーパーへ行きました。スーパーは家のちかくにあるので、歩いて十分かかります。今日はかぞくのためにたくさん料理を作るよていです。だから、母は長いメモを持っていました。スーパーの中は夕方まえなので、おおぜいの人がいました。',
        id: 'Pada Sabtu sore, saya pergi ke supermarket bersama ibu. Karena supermarket berada di dekat rumah, butuh sepuluh menit dengan berjalan kaki. Hari ini rencananya kami akan memasak banyak hidangan untuk keluarga. Oleh karena itu, ibu membawa catatan belanja yang panjang. Karena menjelang petang, di dalam supermarket ada banyak orang.',
      },
      {
        jp: 'はじめに、わたしたちはやさいうりばへ行きました。そこで、赤いトマトとキャベツとにんじんを買いました。つぎに、にくと魚のうりばへ行きました。今日の魚はとても新しくて安かったので、母は魚を四ひき買いました。それに、とりにくとたまごもかごに入れました。',
        id: 'Pertama-tama, kami pergi ke bagian sayuran. Di sana, kami membeli tomat merah, kubis, dan wortel. Selanjutnya, kami pergi ke bagian daging dan ikan. Karena ikan hari ini sangat segar dan murah, ibu membeli empat ekor ikan. Selain itu, kami juga memasukkan daging ayam dan telur ke keranjang.',
      },
      {
        jp: 'さいごに、くだものと飲みものを買いました。わたしはいちごが大好きなので、母にたのんで一パック買ってもらいました。母はぎゅうにゅうと大きなお茶も買いました。にもつがとてもおもくなったので、わたしと母で半分ずつ持ちました。家に帰ってから、すぐ晩ごはんのじゅんびをします。',
        id: 'Terakhir, kami membeli buah-buahan dan minuman. Karena saya sangat suka stroberi, saya meminta ibu membelikan satu pak. Ibu juga membeli susu dan teh berukuran besar. Karena belanjaannya menjadi sangat berat, saya dan ibu membawanya masing-masing setengah. Setelah pulang ke rumah, kami segera menyiapkan makan malam.',
      },
    ],
    questions: [
      {
        questionJp: '家からスーパーまでどうやって行きましたか。',
        questionId: 'Bagaimana mereka pergi dari rumah ke supermarket?',
        options: [
          '歩いて行きました。',
          'じてんしゃで行きました。',
          'バスで行きました。',
          'くるまで行きました。',
        ],
        optionsId: [
          'Pergi dengan berjalan kaki.',
          'Pergi dengan sepeda.',
          'Pergi dengan bus.',
          'Pergi dengan mobil.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis 「スーパーは家のちかくにあるので、歩いて十分かかります」 (karena supermarket dekat rumah, berjalan kaki selama 10 menit).',
      },
      {
        questionJp: 'どうして母は魚を四ひき買いましたか。',
        questionId: 'Mengapa ibu membeli empat ekor ikan?',
        options: [
          'にくがなかったからです。',
          'わたしが魚をたのんだからです。',
          '魚がとても大きかったからです。',
          '魚が新しくて安かったからです。',
        ],
        optionsId: [
          'Karena daging tidak ada.',
          'Karena "saya" yang meminta ikan.',
          'Karena ikannya sangat besar.',
          'Karena ikannya segar dan murah.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 dijelaskan 「今日の魚はとても新しくて安かったので、母は魚を四ひき買いました」 (karena ikan hari ini sangat segar dan murah, ibu membeli empat ekor).',
      },
      {
        questionJp: 'わたしが母に買ってもらったものは何ですか。',
        questionId: 'Apa yang dibelikan ibu atas permintaan "saya"?',
        options: [
          'トマトとキャベツ',
          'いちご一パック',
          'ぎゅうにゅうとたまご',
          '大きなお茶',
        ],
        optionsId: [
          'Tomat dan kubis',
          'Satu pak stroberi',
          'Susu dan telur',
          'Teh berukuran besar',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 disebutkan 「わたしはいちごが大好きなので、母にたのんで一パック買ってもらいました」 (karena saya sangat suka stroberi, saya meminta ibu membelikan satu pak).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 4. Memasak Kari Bersama Kakak
  // =========================================================================
  {
    title: 'Memasak Kari Bersama Kakak',
    titleJp: '姉といっしょにカレーを作ります',
    paragraphs: [
      {
        jp: '今日は父と母が仕事でおそく帰ります。だから、わたしと姉で晩ごはんを作ることにしました。何を作ろうか二人で相談しました。姉は「みんなで食べられるから、カレーにしよう」と言いました。わたしもカレーが好きなので、すぐにさんせいしました。',
        id: 'Hari ini ayah dan ibu pulang larut karena pekerjaan. Oleh karena itu, saya dan kakak perempuan memutuskan untuk membuat makan malam. Kami berdua berdiskusi akan memasak apa. Kakak berkata, "Ayo buat kari saja karena bisa dimakan semua orang." Karena saya juga suka kari, saya langsung setuju.',
      },
      {
        jp: '五時半にだいどころへ行って、料理をはじめました。姉はじゃがいもとにんじんとたまねぎをあらって切りました。わたしは水をはかって、ごはんをたくじゅんびをしました。そのあとで、トマトとレタスでやさいサラダも作りました。二人でいっしょに作ると、時間がとても早いです。',
        id: 'Pukul setengah enam kami pergi ke dapur dan mulai memasak. Kakak mencuci dan memotong kentang, wortel, serta bawang bombai. Saya menakar air dan menyiapkan beras untuk dimasak menjadi nasi. Setelah itu, saya juga membuat salad sayur dari tomat dan selada. Memasak berdua bersama-sama terasa sangat cepat.',
      },
      {
        jp: '七時にあたたかいカレーとサラダができました。ちょうどそのとき、父と母が家に帰って来ました。姉のカレーはにくがやわらかくて、あまりからくありませんでした。父は「とてもおいしいよ」と言って、二はい食べました。母もよろこんでくれたので、わたしたちはとてもうれしかったです。',
        id: 'Pada pukul tujuh, kari hangat dan salad sudah siap. Tepat saat itu, ayah dan ibu pulang ke rumah. Kari buatan kakak dagingnya empuk dan tidak terlalu pedas. Ayah berkata "Enak sekali, lho" dan makan dua piring. Karena ibu juga sangat senang, kami berdua merasa sangat bahagia.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして今日わたしと姉が晩ごはんを作りましたか。',
        questionId: 'Mengapa hari ini "saya" dan kakak yang membuat makan malam?',
        options: [
          '今日は母のたんじょうびだからです。',
          '姉が料理のれんしゅうをしたいからです。',
          '父と母が仕事でおそく帰るからです。',
          'レストランが休みだったからです。',
        ],
        optionsId: [
          'Karena hari ini ulang tahun ibu.',
          'Karena kakak ingin berlatih memasak.',
          'Karena ayah dan ibu pulang larut akibat pekerjaan.',
          'Karena restoran sedang tutup.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 disebutkan 「今日は父と母が仕事でおそく帰ります。だから、わたしと姉で晩ごはんを作ることにしました」.',
      },
      {
        questionJp: 'わたしがだいどころでしたことは何ですか。',
        questionId: 'Apa yang dilakukan "saya" di dapur?',
        options: [
          'じゃがいもとにんじんを切りました。',
          'ごはんのじゅんびをして、サラダを作りました。',
          'にくをやいて、みそしるを作りました。',
          'たまねぎをあらって、カレーを作りました。',
        ],
        optionsId: [
          'Memotong kentang dan wortel.',
          'Menyiapkan nasi dan membuat salad.',
          'Memanggang daging dan membuat sup miso.',
          'Mencuci bawang bombai dan membuat kari.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis bahwa kakak memotong sayur untuk kari, sedangkan "saya" menyiapkan nasi dan membuat salad sayur (わたしは水をはかって、ごはんをたくじゅんびをしました。そのあとで、トマトとレタスでやさいサラダも作りました).',
      },
      {
        questionJp: '姉が作ったカレーはどうでしたか。',
        questionId: 'Bagaimana rasa kari yang dibuat oleh kakak?',
        options: [
          'とてもからくて、父は食べませんでした。',
          'にくがかたくて、すこしあまかったです。',
          'つめたくて、あまりおいしくありませんでした。',
          'にくがやわらかくて、あまりからくありませんでした。',
        ],
        optionsId: [
          'Sangat pedas sehingga ayah tidak memakannya.',
          'Dagingnya keras dan sedikit manis.',
          'Dingin dan kurang enak.',
          'Dagingnya empuk dan tidak terlalu pedas.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 disebutkan 「姉のカレーはにくがやわらかくて、あまりからくありませんでした」 dan ayah memakannya sampai dua piring.',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // 5. Toko Kue dan Kopi Favorit
  // =========================================================================
  {
    title: 'Kafe dan Kue Favorit',
    titleJp: '好きなきっさてんとケーキ',
    paragraphs: [
      {
        jp: '駅の北口のちかくに、ちいさなきっさてんがあります。名前は「さくら」で、しずかできれいなお店です。先週の土曜日、わたしは友だちのゆみさんとそこへ行きました。お店の中に入ると、コーヒーと甘いケーキのいいにおいがしました。わたしたちはまどのちかくのせきにすわりました。',
        id: 'Di dekat pintu keluar utara stasiun, ada sebuah kafe kecil. Namanya "Sakura", sebuah toko yang tenang dan bersih. Sabtu lalu, saya pergi ke sana bersama teman saya, Yumi. Begitu masuk ke dalam toko, tercium aroma harum kopi dan kue manis. Kami duduk di kursi dekat jendela.',
      },
      {
        jp: 'わたしはあたたかいコーヒーといちごのケーキをたのみました。コーヒーにはすこしぎゅうにゅうとさとうを入れました。いちごのケーキはとてもやわらかくて、甘すぎませんでした。ゆみさんはコーヒーがすこしにがてなので、つめたいこうちゃをたのみました。それから、チョコレートケーキも食べました。',
        id: 'Saya memesan kopi hangat dan kue stroberi. Ke dalam kopi saya memasukkan sedikit susu dan gula. Kue stroberinya sangat lembut dan tidak terlalu manis. Karena Yumi agak kurang suka kopi, ia memesan es teh hitam. Selain itu, ia juga makan kue cokelat.',
      },
      {
        jp: 'わたしたちはケーキを食べながら、一時間ぐらい楽しく話しました。このきっさてんは飲みものとケーキのセットが七百円です。安くておいしいので、学生にも人気があります。帰るまえに、わたしは妹のためにおいしいクッキーをおみやげに買いました。またゆみさんと「さくら」へ行きたいです。',
        id: 'Sambil makan kue, kami mengobrol dengan gembira sekitar satu jam. Di kafe ini, paket minuman dan kue harganya 700 yen. Karena murah dan enak, kafe ini juga populer di kalangan pelajar. Sebelum pulang, saya membeli kue kering yang enak sebagai oleh-oleh untuk adik perempuan saya. Saya ingin pergi ke "Sakura" lagi bersama Yumi.',
      },
    ],
    questions: [
      {
        questionJp: '「さくら」はどんなお店ですか。',
        questionId: 'Toko seperti apakah "Sakura"?',
        options: [
          '駅の南口にあるおおきいレストランです。',
          '駅の北口のちかくにあるしずかなきっさてんです。',
          '学校のとなりにある高いケーキやです。',
          '家のちかくにあるにぎやかなパンやです。',
        ],
        optionsId: [
          'Restoran besar di pintu selatan stasiun.',
          'Kafe tenang di dekat pintu utara stasiun.',
          'Toko kue mahal di sebelah sekolah.',
          'Toko roti ramai di dekat rumah.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 dijelaskan 「駅の北口のちかくに、ちいさなきっさてんがあります。名前は「さくら」で、しずかできれいなお店です」.',
      },
      {
        questionJp: 'ゆみさんは何をたのみましたか。',
        questionId: 'Apa yang dipesan oleh Yumi?',
        options: [
          'つめたいこうちゃとチョコレートケーキ',
          'あたたかいコーヒーといちごのケーキ',
          'ぎゅうにゅうとクッキー',
          'あたたかいこうちゃといちごのケーキ',
        ],
        optionsId: [
          'Es teh hitam dan kue cokelat',
          'Kopi hangat dan kue stroberi',
          'Susu dan kue kering',
          'Teh hitam hangat dan kue stroberi',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「ゆみさんはコーヒーがすこしにがてなので、つめたいこうちゃをたのみました。それから、チョコレートケーキも食べました」.',
      },
      {
        questionJp: '帰るまえに、わたしはだれのためにおみやげを買いましたか。',
        questionId: 'Untuk siapa "saya" membeli oleh-oleh sebelum pulang?',
        options: [
          'ゆみさんのためです。',
          '父と母のためです。',
          '姉のためです。',
          '妹のためです。',
        ],
        optionsId: [
          'Untuk Yumi.',
          'Untuk ayah dan ibu.',
          'Untuk kakak perempuan.',
          'Untuk adik perempuan.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「帰るまえに、わたしは妹のためにおいしいクッキーをおみやげに買いました」 (sebelum pulang, saya membeli kue kering enak sebagai oleh-oleh untuk adik perempuan).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // 6. Makan Sushi di Restoran Bersama Keluarga
  // =========================================================================
  {
    title: 'Makan Sushi di Restoran',
    titleJp: 'かぞくですしのレストランへ',
    paragraphs: [
      {
        jp: 'きのうはおじいさんの七十さいのたんじょうびでした。だから、夜にかぞくみんなでゆうめいなすしのレストランへ行きました。レストランは町のちゅうしんにあって、とてもきれいでした。父がまえの日によやくをしたので、すぐ広いへやに入れました。おじいさんはとてもうれしそうでした。',
        id: 'Kemarin adalah ulang tahun kakek yang ke-70. Oleh karena itu, pada malam hari seluruh keluarga pergi ke restoran sushi yang terkenal. Restorannya berada di pusat kota dan sangat bagus. Karena ayah sudah memesan tempat sehari sebelumnya, kami langsung bisa masuk ke ruangan yang luas. Kakek tampak sangat bahagia.',
      },
      {
        jp: 'テーブルの上に、いろいろなすしがたくさんならびました。おじいさんは魚が大好きなので、まぐろとさけのすしをおいしそうに食べました。わたしはたまごのすしとえびのすしがいちばん好きです。父と母はつめたいビールを飲みましたが、おじいさんはあついお茶を飲みました。わたしとりんごジュースが好きな弟は、ジュースを飲みました。',
        id: 'Di atas meja, berbagai macam sushi tersusun dengan banyak. Karena kakek sangat suka ikan, beliau makan sushi tuna dan salmon dengan lahap. Saya paling suka sushi telur dan sushi udang. Ayah dan ibu minum bir dingin, sedangkan kakek minum teh panas. Saya dan adik laki-laki yang menyukai jus apel meminum jus.',
      },
      {
        jp: 'すしはすこし高かったですが、魚がとても新しくておいしかったです。食後に、お店の人から甘いメロンとケーキが出ました。みんなで「おじいさん、たんじょうびおめでとう」と言ってしゃしんをとりました。おじいさんは「きょうの晩ごはんはわすれないよ」と言いました。かぞくみんなですばらしい夜をすごしました。',
        id: 'Sushinya agak mahal, tetapi ikannya sangat segar dan lezat. Setelah makan, pelayan toko menyajikan melon manis dan kue. Kami semua berkata "Kakek, selamat ulang tahun" lalu berfoto bersama. Kakek berkata, "Saya tidak akan melupakan makan malam hari ini." Seluruh keluarga menghabiskan malam yang luar biasa.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてきのうすしのレストランへ行きましたか。',
        questionId: 'Mengapa kemarin mereka pergi ke restoran sushi?',
        options: [
          'レストランが安かったからです。',
          '弟がすしを食べたかったからです。',
          '母が料理を作りたくなかったからです。',
          'おじいさんのたんじょうびだったからです。',
        ],
        optionsId: [
          'Karena restorannya murah.',
          'Karena adik laki-laki ingin makan sushi.',
          'Karena ibu tidak ingin memasak.',
          'Karena hari ulang tahun kakek.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 disebutkan 「きのうはおじいさんの七十さいのたんじょうびでした。だから、夜にかぞくみんなでゆうめいなすしのレストランへ行きました」.',
      },
      {
        questionJp: 'おじいさんはレストランで何を飲みましたか。',
        questionId: 'Apa yang diminum kakek di restoran?',
        options: [
          'つめたいビール',
          'りんごジュース',
          'あついお茶',
          'つめたい水',
        ],
        optionsId: [
          'Bir dingin',
          'Jus apel',
          'Teh panas',
          'Air dingin',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「父と母はつめたいビールを飲みましたが、おじいさんはあついお茶を飲みました」 (ayah dan ibu minum bir dingin, sedangkan kakek minum teh panas).',
      },
      {
        questionJp: '食後に何を食べましたか。',
        questionId: 'Apa yang mereka makan setelah hidangan utama?',
        options: [
          'メロンとケーキ',
          'りんごとバナナ',
          'アイスクリームとクッキー',
          'たまごとえびのすし',
        ],
        optionsId: [
          'Melon dan kue',
          'Apel dan pisang',
          'Es krim dan kue kering',
          'Sushi telur dan udang',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 disebutkan 「食後に、お店の人から甘いメロンとケーキが出ました」 (setelah makan, disajikan melon manis dan kue oleh pelayan).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // 7. Membuat Jus Buah Segar di Musim Panas
  // =========================================================================
  {
    title: 'Jus Buah Dingin di Musim Panas',
    titleJp: '夏のつめたいくだものジュース',
    paragraphs: [
      {
        jp: '夏はとてもあついので、わたしはつめたい飲みものが好きです。おみせでジュースを買うこともありますが、家でよく作ります。家のれいぞうこにはいつもいろいろなくだものがあります。りんご、バナナ、みかん、それにいちごもあります。くだものは体によくて、味も甘いです。',
        id: 'Karena musim panas sangat terik, saya menyukai minuman dingin. Terkadang saya membeli jus di toko, tetapi saya sering membuatnya sendiri di rumah. Di kulkas rumah selalu ada berbagai macam buah. Ada apel, pisang, jeruk, dan juga stroberi. Buah-buahan baik untuk tubuh dan rasanya manis.',
      },
      {
        jp: 'わたしがいちばん好きなのは、バナナとぎゅうにゅうのジュースです。作り方はとてもかんたんです。まず、バナナをちいさく切ります。つぎに、バナナとつめたいぎゅうにゅうをきかいに入れてまぜます。さとうを入れなくても、バナナが甘いのでとてもおいしいです。',
        id: 'Yang paling saya sukai adalah jus pisang dan susu. Cara membuatnya sangat mudah. Pertama, potong pisang kecil-kecil. Selanjutnya, masukkan pisang dan susu dingin ke dalam blender lalu campurkan. Meskipun tidak menambahkan gula, rasanya sangat enak karena pisangnya sudah manis.',
      },
      {
        jp: 'きのうのごご、友だちのたろうさんが遊びに来ました。外がとてもあつかったので、わたしはみかんとりんごのジュースを作りました。たろうさんは一口飲んで、「わあ、つめたくておいしい！」と言いました。わたしたちはジュースを飲みながら、すずしいへやでゲームをしました。あしたは新しいくだものでジュースを作ってみたいです。',
        id: 'Kemarin sore, teman saya Taro datang berkunjung. Karena di luar sangat panas, saya membuat jus jeruk dan apel. Taro minum seteguk dan berkata, "Wah, dingin dan enak!" Sambil minum jus, kami bermain gim di ruangan yang sejuk. Besok saya ingin mencoba membuat jus dengan buah yang baru.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしがいちばん好きなジュースは何ですか。',
        questionId: 'Jus apakah yang paling disukai oleh "saya"?',
        options: [
          'バナナとぎゅうにゅうのジュース',
          'みかんとりんごのジュース',
          'いちごと水のジュース',
          'りんごとさとうのジュース',
        ],
        optionsId: [
          'Jus pisang dan susu',
          'Jus jeruk dan apel',
          'Jus stroberi dan air',
          'Jus apel dan gula',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis jelas 「わたしがいちばん好きなのは、バナナとぎゅうにゅうのジュースです」.',
      },
      {
        questionJp: 'バナナとぎゅうにゅうのジュースに、どうしてさとうを入れませんか。',
        questionId: 'Mengapa tidak memasukkan gula ke dalam jus pisang dan susu?',
        options: [
          '家にさとうがないからです。',
          'バナナがもう甘いからです。',
          '甘い飲みものがきらいだからです。',
          'ぎゅうにゅうがからいからです。',
        ],
        optionsId: [
          'Karena di rumah tidak ada gula.',
          'Karena pisangnya sudah manis.',
          'Karena tidak suka minuman manis.',
          'Karena susunya pedas.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 disebutkan 「さとうを入れなくても、バナナが甘いのでとてもおいしいです」 (walaupun tidak memasukkan gula, karena pisangnya manis, rasanya sangat enak).',
      },
      {
        questionJp: 'きのうたろうさんが来たとき、わたしは何を作りましたか。',
        questionId: 'Apa yang dibuat "saya" ketika Taro datang kemarin?',
        options: [
          'バナナとぎゅうにゅうのジュース',
          'いちごとバナナのジュース',
          'みかんとりんごのジュース',
          'あたたかいお茶とケーキ',
        ],
        optionsId: [
          'Jus pisang dan susu',
          'Jus stroberi dan pisang',
          'Jus jeruk dan apel',
          'Teh hangat dan kue',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「外がとてもあつかったので、わたしはみかんとりんごのジュースを作りました」.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 8. Toko Ramen Baru di Dekat Stasiun
  // =========================================================================
  {
    title: 'Toko Ramen Baru di Dekat Stasiun',
    titleJp: '駅のちかくの新しいラーメンや',
    paragraphs: [
      {
        jp: '先週、駅のちかくに新しいラーメンやができました。ずっと行きたかったので、今日仕事がおわってから、友だちのたけしさんと行きました。お店は駅から歩いて三分のところにあります。六時ごろにつきましたが、お店のまえに十人ぐらい人がならんでいました。わたしたちは十五分ぐらい待ってから中に入りました。',
        id: 'Minggu lalu, sebuah toko ramen baru dibuka di dekat stasiun. Karena sudah lama ingin pergi, hari ini setelah selesai bekerja saya pergi ke sana bersama teman saya, Takeshi. Tokonya berjarak tiga menit jalan kaki dari stasiun. Kami tiba sekitar pukul enam, tetapi di depan toko ada sekitar sepuluh orang yang mengantre. Kami menunggu sekitar 15 menit lalu masuk ke dalam.',
      },
      {
        jp: 'お店の中にはいろいろなラーメンがありました。わたしはしょうゆラーメンをたのみました。たけしさんはからいみそラーメンが好きなので、それをたのみました。五分ぐらいで、あついラーメンが来ました。どちらのラーメンにも、大きいぶたにくとやさいとたまごが入っていました。',
        id: 'Di dalam toko tersedia berbagai macam ramen. Saya memesan ramen shoyu. Karena Takeshi suka ramen miso pedas, ia memesan itu. Dalam waktu sekitar lima menit, ramen panas pun datang. Di kedua ramen tersebut, terdapat daging babi besar, sayuran, dan telur.',
      },
      {
        jp: 'スープはとてもあつくて、いい味がしました。たけしさんのラーメンはすこしからかったですが、「とてもおいしい！」と言いながら全部食べました。わたしはつめたい水を飲みながら、ゆっくり食べました。ラーメンは一ぱい七百五十円で、とても安いです。つぎはかぞくもつれて来たいと思います。',
        id: 'Kuahnya sangat panas dan rasanya nikmat. Ramen milik Takeshi sedikit pedas, tetapi ia memakan semuanya sambil berkata, "Enak sekali!" Saya makan dengan santai sambil minum air dingin. Semangkuk ramen harganya 750 yen, sangat murah. Lain kali saya ingin mengajak keluarga saya juga ke sini.',
      },
    ],
    questions: [
      {
        questionJp: 'お店の中に入るまえに、どのぐらい待ちましたか。',
        questionId: 'Berapa lama mereka menunggu sebelum masuk ke dalam toko?',
        options: [
          '三分ぐらい',
          '五分ぐらい',
          '十五分ぐらい',
          '十分ぐらい',
        ],
        optionsId: [
          'Sekitar 3 menit',
          'Sekitar 5 menit',
          'Sekitar 15 menit',
          'Sekitar 10 menit',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 disebutkan 「わたしたちは十五分ぐらい待ってから中に入りました」 (kami menunggu sekitar 15 menit lalu masuk ke dalam). 3 menit adalah jarak dari stasiun, dan 5 menit adalah waktu tunggu ramen datang.',
      },
      {
        questionJp: 'たけしさんは何のラーメンをたのみましたか。',
        questionId: 'Ramen apa yang dipesan oleh Takeshi?',
        options: [
          'しょうゆラーメン',
          'しおラーメン',
          'やさいだけのラーメン',
          'からいみそラーメン',
        ],
        optionsId: [
          'Ramen shoyu',
          'Ramen shio',
          'Ramen sayur saja',
          'Ramen miso pedas',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「たけしさんはからいみそラーメンが好きなので、それをたのみました」.',
      },
      {
        questionJp: 'このラーメンやについて、正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar mengenai toko ramen ini?',
        options: [
          'ラーメンにはにくが入っていません。',
          '一ぱい七百五十円で安いです。',
          '駅から歩いて十五分かかります。',
          'たけしさんはからくて全部食べられませんでした。',
        ],
        optionsId: [
          'Di dalam ramennya tidak ada daging.',
          'Semangkuk harganya 750 yen dan murah.',
          'Membutuhkan waktu 15 menit jalan kaki dari stasiun.',
          'Takeshi tidak bisa menghabiskannya karena pedas.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「ラーメンは一ぱい七百五十円で、とても安いです」. Pernyataan lain salah karena ramennya berisi daging besar, jarak dari stasiun 3 menit, dan Takeshi menghabiskan semuanya.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 9. Pesta Teh dan Manisan Jepang
  // =========================================================================
  {
    title: 'Teh dan Manisan Jepang',
    titleJp: '日本のお茶とおかし',
    paragraphs: [
      {
        jp: '日曜日のごご、日本語のさとう先生の家へ遊びに行きました。わたしはいつもコーヒーやジュースをよく飲みます。でも、今日は先生がおいしい日本のお茶を入れてくれました。先生のへやはとてもしずかで、きれいなにわが見えました。あたたかいお茶のいいにおいがへやに広がりました。',
        id: 'Pada Minggu sore, saya berkunjung ke rumah guru bahasa Jepang saya, Sato-sensei. Saya biasanya sering minum kopi atau jus. Namun, hari ini Sensei menyeduhkan teh Jepang yang enak untuk saya. Ruangan Sensei sangat tenang dan taman yang indah terlihat dari sana. Aroma harum teh hangat menyebar ke seluruh ruangan.',
      },
      {
        jp: 'お茶といっしょに、先生はちいさな日本のおかしも出してくれました。ピンクと白のとてもかわいいおかしでした。わたしははじめてそれを食べました。すこし甘くてやわらかくて、あついお茶によく合いました。先生は「甘いおかしを食べてから、お茶を飲むとおいしいですよ」と教えてくれました。',
        id: 'Bersama teh, Sensei juga menyajikan manisan kecil khas Jepang. Manisan itu berwarna merah muda dan putih yang sangat lucu. Saya memakannya untuk pertama kalinya. Rasanya agak manis dan lembut, sangat cocok dengan teh panas. Sensei memberi tahu saya, "Kalau makan manisan yang manis dulu lalu minum teh, rasanya enak lho."',
      },
      {
        jp: 'それから、先生はおいしいお茶の入れ方も教えてくれました。あつすぎるおゆは使わないほうがいいそうです。わたしもやってみましたが、すこしむずかしかったです。でも、自分で入れたお茶もとてもおいしかったです。家に帰ったら、母にもおいしいお茶を入れてあげたいです。',
        id: 'Setelah itu, Sensei juga mengajari saya cara menyeduh teh yang enak. Katanya, lebih baik tidak menggunakan air panas yang terlalu mendidih. Saya juga mencobanya, tetapi terasa sedikit sulit. Namun, teh yang saya seduh sendiri pun rasanya sangat enak. Kalau pulang ke rumah, saya ingin menyeduhkan teh yang enak untuk ibu juga.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはいつも何をよく飲みますか。',
        questionId: 'Apa yang biasanya sering diminum oleh "saya"?',
        options: [
          '日本のお茶と水',
          'コーヒーやジュース',
          'ぎゅうにゅうとこうちゃ',
          'ビールとお茶',
        ],
        optionsId: [
          'Teh Jepang dan air',
          'Kopi atau jus',
          'Susu dan teh hitam',
          'Bir dan teh',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 disebutkan 「わたしはいつもコーヒーやジュースをよく飲みます」.',
      },
      {
        questionJp: '先生が出してくれた日本のおかしはどうでしたか。',
        questionId: 'Seperti apa manisan Jepang yang disajikan oleh Sensei?',
        options: [
          '大きくて、とてもからかったです。',
          'かたくて、あまり甘くありませんでした。',
          'つめたくて、チョコレートが入っていました。',
          'ちいさくて、すこし甘くてやわらかかったです。',
        ],
        optionsId: [
          'Besar dan sangat pedas.',
          'Keras dan tidak terlalu manis.',
          'Dingin dan berisi cokelat.',
          'Kecil, sedikit manis, dan lembut.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 dijelaskan 「ちいさな日本のおかしも出してくれました」「すこし甘くてやわらかくて、あついお茶によく合いました」.',
      },
      {
        questionJp: 'おいしいお茶を入れるとき、何に気をつけますか。',
        questionId: 'Apa yang perlu diperhatikan saat menyeduh teh yang enak?',
        options: [
          'あつすぎるおゆを使わないほうがいいです。',
          'つめたい水を使ったほうがいいです。',
          'さとうをたくさん入れたほうがいいです。',
          'ぎゅうにゅうをすこし入れたほうがいいです。',
        ],
        optionsId: [
          'Lebih baik tidak menggunakan air panas yang terlalu mendidih.',
          'Lebih baik menggunakan air dingin.',
          'Lebih baik memasukkan banyak gula.',
          'Lebih baik memasukkan sedikit susu.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 disebutkan 「あつすぎるおゆは使わないほうがいいそうです」 (katanya lebih baik tidak menggunakan air panas yang terlalu mendidih).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // 10. Makan Malam di Rumah Teman
  // =========================================================================
  {
    title: 'Makan Malam di Rumah Teman',
    titleJp: '友だちの家で晩ごはん',
    paragraphs: [
      {
        jp: '金曜日の夕方、友だちのたなかさんの家へよばれました。たなかさんの家へ行くまえに、わたしはケーキやで甘いくだもののケーキを買いました。五時半ごろに着くと、たなかさんのおかあさんがやさしくむかえてくれました。だいどころからとてもいいにおいがしていました。わたしはおなかがすいていたので、晩ごはんが楽しみでした。',
        id: 'Pada Jumat sore, saya diundang ke rumah teman saya, Tanaka. Sebelum pergi ke rumah Tanaka, saya membeli kue buah yang manis di toko kue. Saat tiba sekitar pukul setengah enam, ibu Tanaka menyambut saya dengan ramah. Dari dapur tercium aroma yang sangat harum. Karena saya sedang lapar, saya menantikan makan malamnya.',
      },
      {
        jp: '六時にみんなでテーブルにつきました。たなかさんのおかあさんは料理がとてもじょうずです。テーブルにはやき魚、にくとやさいの料理、ごはん、それにみそしるがありました。わたしはにくとやさいの料理がいちばんおいしいと思いました。あまりにおいしかったので、ごはんを二はい食べました。',
        id: 'Pada pukul enam, kami semua duduk di meja makan. Ibu Tanaka sangat pandai memasak. Di atas meja terdapat ikan bakar, masakan daging dan sayur, nasi, serta sup miso. Saya merasa masakan daging dan sayur adalah yang paling enak. Karena begitu enaknya, saya makan nasi sebanyak dua mangkuk.',
      },
      {
        jp: '晩ごはんのあとで、わたしが持って行ったケーキをみんなで食べました。たなかさんのおかあさんがあたたかいこうちゃを入れてくれました。ケーキとこうちゃがとてもよく合いました。たなかさんのかぞくとたくさん話して、本当に楽しかったです。こんどはわたしの家にもたなかさんをよびたいです。',
        id: 'Setelah makan malam, kami semua memakan kue yang saya bawa. Ibu Tanaka menyeduhkan teh hitam hangat. Kue dan teh hitam itu sangat cocok. Saya mengobrol banyak dengan keluarga Tanaka dan rasanya benar-benar menyenangkan. Lain kali saya juga ingin mengundang Tanaka ke rumah saya.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはたなかさんの家へ何を持って行きましたか。',
        questionId: 'Apa yang dibawa "saya" ke rumah Tanaka?',
        options: [
          'おいしい魚とやさい',
          'りんごのジュース',
          'あたたかいこうちゃ',
          '甘いくだもののケーキ',
        ],
        optionsId: [
          'Ikan dan sayur yang enak',
          'Jus apel',
          'Teh hitam hangat',
          'Kue buah yang manis',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 disebutkan 「たなかさんの家へ行くまえに、わたしはケーキやで甘いくだもののケーキを買いました」 dan di paragraf 3 mereka memakan kue yang dibawanya.',
      },
      {
        questionJp: 'わたしは晩ごはんでどの料理がいちばんおいしいと思いましたか。',
        questionId: 'Masakan manakah yang menurut "saya" paling enak saat makan malam?',
        options: [
          'にくとやさいの料理',
          'やき魚とパン',
          'みそしるとたまご',
          'カレーとサラダ',
        ],
        optionsId: [
          'Masakan daging dan sayur',
          'Ikan bakar dan roti',
          'Sup miso dan telur',
          'Kari dan salad',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「わたしはにくとやさいの料理がいちばんおいしいと思いました」.',
      },
      {
        questionJp: '晩ごはんのあとで、何を飲みましたか。',
        questionId: 'Apa yang diminum setelah makan malam?',
        options: [
          'あついコーヒー',
          'つめたいぎゅうにゅう',
          'あたたかいこうちゃ',
          'つめたい緑茶',
        ],
        optionsId: [
          'Kopi panas',
          'Susu dingin',
          'Teh hitam hangat',
          'Teh hijau dingin',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 disebutkan 「たなかさんのおかあさんがあたたかいこうちゃを入れてくれました」 (ibu Tanaka menyeduhkan teh hitam hangat).',
      },
    ],
    level: 'medium',
  },
];
