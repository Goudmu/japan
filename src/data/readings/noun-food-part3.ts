import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_FOOD_PART3: QuizReadingRaw[] = [
  // =========================================================================
  // 1. Piknik Musim Semi dan Makanan Buatan Sendiri
  // =========================================================================
  {
    title: 'Piknik Musim Semi dan Makanan Buatan Sendiri',
    titleJp: '春のピクニックと手作りの食べ物',
    paragraphs: [
      {
        jp: '先週の日曜日に、友だちのさきさんと大きい公園へピクニックに行きました。春の天気はとてもあたたかくて、きれいな桜がたくさんさいていました。わたしたちは朝十時に駅の前で会いました。それから歩いて十五分ぐらいで公園につきました。公園には家族や学生がたくさんいて、とてもにぎやかでした。',
        id: 'Pada hari Minggu minggu lalu, saya pergi piknik ke taman besar bersama teman saya, Saki. Cuaca musim semi sangat hangat, dan banyak bunga sakura yang indah bermekaran. Kami bertemu di depan stasiun pada pukul sepuluh pagi. Setelah itu, kami tiba di taman dengan berjalan kaki sekitar lima belas menit. Di taman ada banyak keluarga dan pelajar sehingga sangat ramai.',
      },
      {
        jp: 'わたしは前の日の夜に、みんなのための食べ物をたくさん作りました。ごはんのおにぎりを六つと、たまごと野菜のサンドイッチを作りました。さきさんはとりにくのからあげと甘いりんごを持ってきてくれました。飲み物は冷たいお茶とオレンジジュースを用意しました。桜の木の下にシートをしいて、二人で楽しく食べました。',
        id: 'Pada malam hari sebelumnya, saya membuat banyak makanan untuk semua. Saya membuat enam buah onigiri nasi serta sandwich telur dan sayuran. Saki membawakan ayam goreng karaage dan apel manis. Untuk minuman, kami menyiapkan teh hijau dingin dan jus jeruk. Kami menggelar alas di bawah pohon sakura dan makan dengan gembira berdua.',
      },
      {
        jp: '外で食べる料理は、家で食べるよりずっとおいしかったです。とくにさきさんのとりにくは、すこし塩がきいていてとてもおいしかったです。昼ご飯のあとで、あまいお菓子を食べながらたくさん話しました。三時ごろに写真をとって、いっしょに駅へ帰りました。次の休みもまた手作りの食べ物を持ってピクニックに行きたいです。',
        id: 'Masakan yang dimakan di luar ruangan jauh lebih enak daripada makan di rumah. Terutama daging ayam buatan Saki, sedikit terasa garamnya dan sangat lezat. Setelah makan siang, kami banyak mengobrol sambil makan camilan manis. Sekitar pukul tiga kami berfoto dan pulang ke stasiun bersama. Pada liburan berikutnya, saya ingin pergi piknik lagi membawa makanan buatan sendiri.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはピクニックのために何を作りましたか。',
        questionId: 'Apa yang dibuat "saya" untuk piknik?',
        options: [
          'とりにくのからあげとりんごです。',
          'おにぎり六つと、たまごと野菜のサンドイッチです。',
          'カレーライスと野菜サラダです。',
          '甘いお菓子とオレンジジュースです。',
        ],
        optionsId: [
          'Ayam goreng karaage dan apel.',
          'Enam onigiri serta sandwich telur dan sayuran.',
          'Nasi kari dan salad sayur.',
          'Camilan manis dan jus jeruk.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「ごはんのおにぎりを六つと、たまごと野菜のサンドイッチを作りました」 (Saya membuat enam buah onigiri nasi serta sandwich telur dan sayuran).',
      },
      {
        questionJp: 'さきさんのとりにくはどうでしたか。',
        questionId: 'Bagaimana rasa daging ayam buatan Saki?',
        options: [
          'とても辛かったです。',
          'すこし甘くて冷たかったです。',
          'すこし塩がきいていてとてもおいしかったです。',
          'しょうゆの味が強かったです。',
        ],
        optionsId: [
          'Sangat pedas.',
          'Sedikit manis dan dingin.',
          'Sedikit terasa garamnya dan sangat lezat.',
          'Rasa kecap asinnya kuat.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 disebutkan 「とくにさきさんのとりにくは、すこし塩がきいていてとてもおいしかったです」.',
      },
      {
        questionJp: '二人は何時ごろに駅へ帰りましたか。',
        questionId: 'Sekitar pukul berapa mereka berdua pulang ke stasiun?',
        options: [
          '朝十時ごろです。',
          '十二時ごろです。',
          '午後一時ごろです。',
          '午後三時ごろです。',
        ],
        optionsId: [
          'Sekitar pukul sepuluh pagi.',
          'Sekitar pukul dua belas.',
          'Sekitar pukul satu siang.',
          'Sekitar pukul tiga sore.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「三時ごろに写真をとって、いっしょに駅へ帰りました」 (Sekitar pukul tiga kami berfoto dan pulang ke stasiun bersama).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 2. Kedai Teh Hitam dan Kue di Dekat Taman
  // =========================================================================
  {
    title: 'Kedai Teh Hitam dan Kue di Dekat Taman',
    titleJp: '公園の近くの紅茶とお菓子のお店',
    paragraphs: [
      {
        jp: 'わたしの家の近くの公園のとなりに、小さい紅茶のお店があります。先月あたらしくできたお店で、白いドアがとてもかわいいです。お店のなかは静かで、やさしい音楽が流れています。わたしはコーヒーより紅茶のほうが好きなので、土曜日の午後によく行きます。窓の近くのせきにすわると、公園のきれいな木がよく見えます。',
        id: 'Di sebelah taman dekat rumah saya, ada sebuah kedai teh hitam kecil. Itu adalah kedai yang baru buka bulan lalu, dan pintu putihnya sangat manis. Di dalam kedai tenang, dan musik yang lembut mengalun. Karena saya lebih suka teh hitam daripada kopi, saya sering pergi ke sana pada Sabtu sore. Jika duduk di kursi dekat jendela, pohon-pohon indah di taman terlihat dengan jelas.',
      },
      {
        jp: 'このお店にはいろいろな国の紅茶があります。わたしのいちばん好きな飲み物は、牛乳と砂糖をすこし入れたあたたかいミルクティーです。一杯四百円で、とてもいい香りがします。紅茶といっしょに、いつもお店の手作りのお菓子もたのみます。とくにりんごとたまごを使ったケーキは、甘くてふわふわでおいしいです。',
        id: 'Di kedai ini ada teh hitam dari berbagai negara. Minuman yang paling saya sukai adalah teh susu hangat yang diberi sedikit susu dan gula. Harganya 400 yen per cangkir, dan aromanya sangat harum. Bersama teh hitam, saya selalu memesan kue manis buatan sendiri di kedai itu. Terutama kue yang memakai apel dan telur, manis, lembut, dan lezat.',
      },
      {
        jp: 'お店のおばさんはとても親切で、いつも笑顔で話してくれます。先週行ったとき、あたらしいみかんのお菓子を一つくれました。すこしすっぱくて、紅茶とよく合いました。わたしは本を読みながら、一時間ぐらいゆっくり休みます。この静かなお店は、わたしのいちばん好きな場所です。',
        id: 'Ibu pemilik kedai sangat ramah dan selalu berbicara dengan senyuman. Ketika saya pergi minggu lalu, beliau memberi saya satu buah kue jeruk baru. Rasanya sedikit asam dan sangat cocok dengan teh hitam. Sambil membaca buku, saya beristirahat dengan santai sekitar satu jam. Kedai yang tenang ini adalah tempat yang paling saya sukai.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうしてこのお店によく行きますか。',
        questionId: 'Mengapa "saya" sering pergi ke kedai ini?',
        options: [
          'コーヒーより紅茶のほうが好きだからです。',
          'ここでアルバイトをしているからです。',
          '家のなかでいちばん安いレストランだからです。',
          '友だちが毎日ここで待っているからです。',
        ],
        optionsId: [
          'Karena lebih suka teh hitam daripada kopi.',
          'Karena bekerja paruh waktu di sini.',
          'Karena restoran paling murah di dekat rumah.',
          'Karena teman menunggu di sini setiap hari.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 disebutkan 「わたしはコーヒーより紅茶のほうが好きなので、土曜日の午後によく行きます」.',
      },
      {
        questionJp: 'わたしのいちばん好きな飲み物はいくらですか。',
        questionId: 'Berapa harga minuman yang paling disukai "saya"?',
        options: [
          '二百円です。',
          '三百円です。',
          '四百円です。',
          '五百円です。',
        ],
        optionsId: [
          '200 yen.',
          '300 yen.',
          '400 yen.',
          '500 yen.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「わたしのいちばん好きな飲み物は、牛乳と砂糖をすこし入れたあたたかいミルクティーです。一杯四百円で、とてもいい香りがします」.',
      },
      {
        questionJp: '先週行ったとき、お店のおばさんは何をくれましたか。',
        questionId: 'Ketika pergi minggu lalu, apa yang diberikan ibu pemilik kedai?',
        options: [
          'あたらしいコーヒーを一杯くれました。',
          'あたらしいみかんのお菓子を一つくれました。',
          'りんごのケーキを二つくれました。',
          'おもしろい本を一冊くれました。',
        ],
        optionsId: [
          'Memberikan secangkir kopi baru.',
          'Memberikan satu buah kue jeruk baru.',
          'Memberikan dua potong kue apel.',
          'Memberikan sebuah buku yang menarik.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「先週行ったとき、あたらしいみかんのお菓子を一つくれました」.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 3. Belanja Buah di Pasar Pagi
  // =========================================================================
  {
    title: 'Belanja Buah di Pasar Pagi',
    titleJp: '朝の市場で果物を買いました',
    paragraphs: [
      {
        jp: 'わたしの町では、毎週日曜日の朝に大きい市場が開かれます。朝七時から十一時まで、いろいろな食べ物や野菜や果物がならびます。きのうの日曜日は、母といっしょに朝八時に市場へ行きました。朝の空気はすこし冷たかったですが、とても気持ちよかったです。たくさんの人が買い物に来ていて、元気な声が聞こえました。',
        id: 'Di kota saya, pasar besar dibuka setiap hari Minggu pagi. Dari pukul tujuh hingga pukul sebelas pagi, berbagai makanan, sayuran, dan buah-buahan berjajar. Pada hari Minggu kemarin, saya pergi ke pasar bersama ibu pada pukul delapan pagi. Udara pagi agak dingin, tetapi terasa sangat menyegarkan. Banyak orang datang berbelanja, dan suara-suara bersemangat terdengar.',
      },
      {
        jp: 'わたしたちはまず、新鮮な果物のお店へ行きました。赤くて大きいりんごが五つで五百円でした。みかんも一ふくろ三百円で、スーパーよりずっと安かったです。お店の人が「一つ食べてみてください」と言ったので、みかんを食べました。とても甘くてみずみずしかったので、りんごとみかんを両方買いました。',
        id: 'Pertama-tama kami pergi ke kios buah-buahan segar. Lima buah apel merah besar harganya 500 yen. Jeruk juga 300 yen per kantong, jauh lebih murah daripada di supermarket. Karena penjualnya berkata "Silakan coba makan satu," saya makan jeruknya. Karena sangat manis dan segar berair, kami membeli apel dan jeruk keduanya.',
      },
      {
        jp: 'そのあとで、隣の魚のお店で新鮮な魚を二ひき買いました。母は「今晩の晩ご飯は焼き魚と野菜スープにしよう」と言いました。買い物が終わってから、市場の小さいお店であたたかいパンと牛乳を買って朝ご飯を食べました。家に帰ってから、買ったりんごで冷たいジュースも作りました。朝の市場は安くて楽しいので、また来週も行きたいです。',
        id: 'Setelah itu, di kios ikan sebelahnya kami membeli dua ekor ikan segar. Ibu berkata, "Makan malam nanti ayo kita buat ikan bakar dan sup sayur." Setelah belanja selesai, kami membeli roti hangat dan susu di kedai kecil pasar lalu makan sarapan. Setelah pulang ke rumah, saya juga membuat jus dingin dari apel yang dibeli. Karena pasar pagi murah dan menyenangkan, saya ingin pergi lagi minggu depan.',
      },
    ],
    questions: [
      {
        questionJp: '市場はいつ開かれますか。',
        questionId: 'Kapan pasar dibuka?',
        options: [
          '毎週土曜日の朝八時から十二時までです。',
          '毎週日曜日の朝七時から十一時までです。',
          '毎日の朝七時から九時までです。',
          '毎週日曜日の午後一時から五時までです。',
        ],
        optionsId: [
          'Setiap Sabtu pagi dari pukul 8 sampai 12.',
          'Setiap Minggu pagi dari pukul 7 sampai 11.',
          'Setiap hari dari pukul 7 sampai 9 pagi.',
          'Setiap Minggu sore dari pukul 1 sampai 5.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「毎週日曜日の朝に大きい市場が開かれます。朝七時から十一時まで」.',
      },
      {
        questionJp: 'きのうの朝、わたしたちは果物のお店で何を買いましたか。',
        questionId: 'Kemarin pagi, apa yang dibeli "kami" di kios buah?',
        options: [
          'りんごだけ買いました。',
          'みかんだけ買いました。',
          '何も買いませんでした。',
          'りんごとみかんを両方買いました。',
        ],
        optionsId: [
          'Hanya membeli apel.',
          'Hanya membeli jeruk.',
          'Tidak membeli apa pun.',
          'Membeli apel dan jeruk keduanya.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「とても甘くてみずみずしかったので、りんごとみかんを両方買いました」.',
      },
      {
        questionJp: '買い物が終わってから、市場で何を食べましたか。',
        questionId: 'Setelah belanja selesai, apa yang mereka makan di pasar?',
        options: [
          'あたたかいパンと牛乳です。',
          '焼き魚と野菜スープです。',
          '冷たいりんごジュースです。',
          'ごはんとみそしるです。',
        ],
        optionsId: [
          'Roti hangat dan susu.',
          'Ikan bakar dan sup sayur.',
          'Jus apel dingin.',
          'Nasi dan sup miso.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 disebutkan 「買い物が終わってから、市場の小さいお店であたたかいパンと牛乳を買って朝ご飯を食べました」.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 4. Pesta Makan Malam di Asrama Mahasiswa
  // =========================================================================
  {
    title: 'Pesta Makan Malam di Asrama Mahasiswa',
    titleJp: 'りょうの晩ご飯パーティー',
    paragraphs: [
      {
        jp: 'わたしは大学のりょうに住んでいます。りょうには日本人と外国人の学生が二十人ぐらい住んでいます。金曜日の夜に、みんなで晩ご飯パーティーをしました。それぞれの国の料理を作って、大きい食堂のテーブルにならべました。六時から準備をはじめて、七時にパーティーがはじまりました。',
        id: 'Saya tinggal di asrama kampus. Di asrama tinggal sekitar dua puluh mahasiswa Jepang dan mahasiswa asing. Pada hari Jumat malam, kami semua mengadakan pesta makan malam. Kami membuat masakan dari negara masing-masing dan menatanya di meja kantin yang besar. Kami mulai persiapan pukul enam, dan pesta dimulai pada pukul tujuh.',
      },
      {
        jp: 'わたしはインドネシアのとりにくの料理とごはんを作りました。すこし辛くて、しょうゆと砂糖の甘い味もします。日本人のゆうきさんは、牛肉と野菜のすき焼きを作りました。ベトナムの友だちは、新鮮な野菜と魚を使った料理を作ってくれました。豚肉を食べられない学生もいるので、みんな気をつけて料理を作りました。',
        id: 'Saya membuat masakan daging ayam Indonesia dan nasi. Rasanya sedikit pedas, dan ada rasa manis dari kecap asin dan gula juga. Yuki dari Jepang membuat sukiyaki daging sapi dan sayuran. Teman dari Vietnam membuatkan masakan yang memakai sayuran segar dan ikan. Karena ada juga mahasiswa yang tidak bisa makan daging babi, semua orang berhati-hati saat memasak.',
      },
      {
        jp: '飲み物は、二十歳以上の学生のためにビールとお酒がありました。わたしはお酒を飲まないので、冷たいお茶とオレンジジュースを飲みました。いろいろな国の料理を少しずつ食べることができて、とても楽しかったです。食後には、みんなで甘いお菓子とあたたかい紅茶を飲みながら歌をうたいました。九時に終わって、みんなでいっしょにテーブルをかたづけました。',
        id: 'Untuk minuman, ada bir dan sake bagi mahasiswa berusia dua puluh tahun ke atas. Karena saya tidak minum alkohol, saya minum teh hijau dingin dan jus jeruk. Saya sangat senang karena bisa mencicipi masakan dari berbagai negara sedikit demi sedikit. Setelah makan, kami semua bernyanyi sambil menikmati camilan manis dan teh hitam hangat. Acara selesai pukul sembilan, dan kami semua membereskan meja bersama.',
      },
    ],
    questions: [
      {
        questionJp: 'パーティーは何時にはじまって、何時に終わりましたか。',
        questionId: 'Pukul berapa pesta dimulai dan pukul berapa selesai?',
        options: [
          '六時にはじまって、八時に終わりました。',
          '六時にはじまって、九時に終わりました。',
          '七時にはじまって、九時に終わりました。',
          '七時にはじまって、十時に終わりました。',
        ],
        optionsId: [
          'Dimulai pukul enam dan selesai pukul delapan.',
          'Dimulai pukul enam dan selesai pukul sembilan.',
          'Dimulai pukul tujuh dan selesai pukul sembilan.',
          'Dimulai pukul tujuh dan selesai pukul sepuluh.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「七時にパーティーがはじまりました」 dan di paragraf 3 tertulis 「九時に終わって」.',
      },
      {
        questionJp: '日本人のゆうきさんは何を作りましたか。',
        questionId: 'Apa yang dibuat oleh Yuki dari Jepang?',
        options: [
          '牛肉と野菜のすき焼きです。',
          'とりにくの料理とごはんです。',
          '野菜と魚の料理です。',
          '甘いお菓子と紅茶です。',
        ],
        optionsId: [
          'Sukiyaki daging sapi dan sayuran.',
          'Masakan daging ayam dan nasi.',
          'Masakan sayuran dan ikan.',
          'Camilan manis dan teh hitam.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「日本人のゆうきさんは、牛肉と野菜のすき焼きを作りました」.',
      },
      {
        questionJp: 'わたしはパーティーで何を飲みましたか。',
        questionId: 'Apa yang diminum "saya" di pesta?',
        options: [
          'ビールとお酒を飲みました。',
          '牛乳とコーヒーを飲みました。',
          '冷たい水だけ飲みました。',
          'お茶とオレンジジュースと、食後に紅茶を飲みました。',
        ],
        optionsId: [
          'Minum bir dan sake.',
          'Minum susu dan kopi.',
          'Hanya minum air dingin.',
          'Minum teh hijau, jus jeruk, dan setelah makan minum teh hitam.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 disebutkan bahwa ia tidak minum alkohol sehingga minum teh hijau dingin dan jus jeruk (冷たいお茶とオレンジジュースを飲みました), lalu setelah makan minum teh hitam hangat (あたたかい紅茶を飲みながら).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 5. Resep Sup Ayam dan Sayuran dari Ibu
  // =========================================================================
  {
    title: 'Resep Sup Ayam dan Sayuran dari Ibu',
    titleJp: '母の鶏肉と野菜のスープ',
    paragraphs: [
      {
        jp: 'きのうは雨がふって、一日じゅうとても寒かったです。夕方、学校から家に帰ったとき、わたしはすこしかぜをひいたと思いました。体が冷えていたので、あたたかい料理が食べたくなりました。そこで、インドネシアの母に電話をして、母のスープの作り方を聞きました。母は「簡単だから、すぐ作れるよ」と親切に教えてくれました。',
        id: 'Kemarin hujan turun dan sepanjang hari sangat dingin. Sore hari, ketika pulang dari sekolah ke rumah, saya merasa sedikit masuk angin. Karena tubuh terasa dingin, saya jadi ingin makan masakan yang hangat. Oleh karena itu, saya menelepon ibu di Indonesia dan menanyakan cara membuat sup buatan ibu. Ibu mengajari saya dengan ramah sambil berkata, "Karena mudah, kamu pasti bisa langsung membuatnya."',
      },
      {
        jp: 'まず、冷蔵庫から鶏肉と野菜を出しました。にんじんとじゃがいもとたまねぎを小さく切りました。なべに水を入れて、鶏肉と野菜を二十分ぐらいにました。それから、塩をすこしとしょうゆをすこし入れました。いいにおいが台所いっぱいに広がって、おなかがすきました。',
        id: 'Pertama-tama, saya mengeluarkan daging ayam dan sayuran dari kulkas. Saya memotong kecil-kecil wortel, kentang, dan bawang bombai. Saya memasukkan air ke dalam panci, lalu merebus daging ayam dan sayuran sekitar dua puluh menit. Setelah itu, saya memasukkan sedikit garam dan sedikit kecap asin. Aroma harum menyebar ke seluruh dapur, dan perut saya terasa lapar.',
      },
      {
        jp: 'できたスープをあたたかいご飯といっしょに食べました。やさしくてあたたかい味で、体がすぐにぽかぽかになりました。母の料理の味を思い出して、とてもうれしかったです。食後にはあたたかいお茶を飲んで、九時に早く寝ました。今朝はすっかり元気になって、朝ご飯もたくさん食べました。',
        id: 'Saya makan sup yang sudah jadi bersama nasi hangat. Rasanya lembut dan hangat, sehingga tubuh saya langsung menjadi hangat. Saya sangat senang karena teringat rasa masakan ibu. Setelah makan, saya minum teh hijau hangat dan tidur cepat pada pukul sembilan. Pagi ini saya sudah sembuh total dan makan sarapan dengan banyak.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして母に電話をしましたか。',
        questionId: 'Mengapa "saya" menelepon ibu?',
        options: [
          '体が冷えていたので、母のスープの作り方を聞くためです。',
          '母の誕生日にケーキを送るためです。',
          'あした日本へ来る時間を聞くためです。',
          '学校のテストの結果を話すためです。',
        ],
        optionsId: [
          'Karena tubuh terasa dingin, untuk menanyakan cara membuat sup buatan ibu.',
          'Untuk mengirim kue di hari ulang tahun ibu.',
          'Untuk menanyakan jam kedatangan ke Jepang besok.',
          'Untuk membicarakan hasil ujian sekolah.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 disebutkan bahwa tubuhnya dingin dan ingin makan masakan hangat, sehingga menelepon ibu untuk menanyakan cara membuat sup (母のスープの作り方を聞きました).',
      },
      {
        questionJp: 'スープの味付けに何を入れましたか。',
        questionId: 'Apa yang dimasukkan sebagai bumbu sup?',
        options: [
          '砂糖と牛乳です。',
          '塩としょうゆです。',
          'みそとたまごです。',
          '辛いソースと塩です。',
        ],
        optionsId: [
          'Gula dan susu.',
          'Garam dan kecap asin.',
          'Miso dan telur.',
          'Saus pedas dan garam.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「それから、塩をすこしとしょうゆをすこし入れました」 (Setelah itu, saya memasukkan sedikit garam dan sedikit kecap asin).',
      },
      {
        questionJp: '今朝、わたしはどうなりましたか。',
        questionId: 'Bagaimana kondisi "saya" pagi ini?',
        options: [
          'まだ寒くて学校を休みました。',
          'おなかがすいて何も食べませんでした。',
          'すっかり元気になって、朝ご飯もたくさん食べました。',
          'あさからまたスープを二時間作りました。',
        ],
        optionsId: [
          'Masih kedinginan dan libur sekolah.',
          'Lapar dan tidak makan apa-apa.',
          'Sudah sembuh total dan makan sarapan dengan banyak.',
          'Dari pagi membuat sup lagi selama dua jam.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「今朝はすっかり元気になって、朝ご飯もたくさん食べました」.',
      },
    ],
    level: 'medium',
  },
];
