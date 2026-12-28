import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_FOOD_PART4: QuizReadingRaw[] = [
  // =========================================================================
  // 1. Kedai Udon Hangat di Hari Hujan
  // =========================================================================
  {
    title: 'Kedai Udon Hangat di Hari Hujan',
    titleJp: '雨の日のあたたかいうどん屋',
    paragraphs: [
      {
        jp: '今週の火曜日は朝からずっと雨がふっていました。夕方になって、外はとても寒くなりました。わたしは学校の授業が終わってから、友だちのけんたさんと駅へ歩きました。二人ともおなかがすいていたので、駅の近くの小さいうどん屋に入りました。そのお店は古くて小さいですが、いつもお客さんがたくさんいます。',
        id: 'Hari Selasa minggu ini hujan turun terus sejak pagi. Menjelang sore, di luar menjadi sangat dingin. Setelah kelas di sekolah selesai, saya berjalan ke stasiun bersama teman saya, Kenta. Karena kami berdua lapar, kami masuk ke sebuah kedai udon kecil di dekat stasiun. Kedai itu tua dan kecil, tetapi selalu ada banyak pelanggan.',
      },
      {
        jp: 'お店に入ると、いいにおいがして、とてもあたたかかったです。わたしはたまごとねぎが入ったあたたかいうどんをたのみました。けんたさんはえびの天ぷらうどんをたのみました。飲み物は、二人ともあたたかいお茶をもらいました。わたしは寒い日に、冷たいそばよりあたたかいうどんのほうが好きです。',
        id: 'Begitu masuk ke kedai, tercium aroma yang sedap dan udaranya sangat hangat. Saya memesan udon hangat yang berisi telur dan daun bawang. Kenta memesan udon tempura udang. Untuk minumannya, kami berdua meminta teh hijau hangat. Pada hari yang dingin, saya lebih menyukai udon hangat daripada soba dingin.',
      },
      {
        jp: 'うどんは五分ぐらいですぐに来ました。つゆはすこし甘くて、とてもおいしかったです。あたたかいうどんを食べてから、からだがぽかぽかになりました。けんたさんは「また雨の日に来ましょう」と笑って言いました。わたしも次は肉うどんを食べてみたいです。',
        id: 'Udon datang dengan cepat dalam sekitar lima menit. Kuahnya sedikit manis dan sangat lezat. Setelah makan udon hangat, badan saya menjadi hangat dan nyaman. Kenta berkata sambil tersenyum, "Ayo kita datang lagi di hari hujan." Saya juga ingin mencoba makan udon daging lain kali.',
      },
    ],
    questions: [
      {
        questionJp: '二人はどうして駅の近くのうどん屋に入りましたか。',
        questionId: 'Mengapa mereka berdua masuk ke kedai udon di dekat stasiun?',
        options: [
          'おなかがすいていて、外がとても寒かったからです。',
          'そこで友だちと約束があったからです。',
          '雨がやんで、とても暑くなったからです。',
          'そのお店でアルバイトをしているからです。',
        ],
        optionsId: [
          'Karena lapar dan di luar sangat dingin.',
          'Karena ada janji dengan teman di sana.',
          'Karena hujan berhenti dan menjadi sangat panas.',
          'Karena bekerja paruh waktu di kedai itu.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis 「夕方になって、外はとても寒くなりました」 dan 「二人ともおなかがすいていたので、駅の近くの小さいうどん屋に入りました」.',
      },
      {
        questionJp: 'わたしはどんなうどんをたのみましたか。',
        questionId: 'Udon seperti apa yang dipesan oleh "saya"?',
        options: [
          'えびの天ぷらうどんです。',
          '冷たいそばです。',
          'たまごとねぎが入ったあたたかいうどんです。',
          '牛肉がたくさん入った肉うどんです。',
        ],
        optionsId: [
          'Udon tempura udang.',
          'Soba dingin.',
          'Udon hangat yang berisi telur dan daun bawang.',
          'Udon daging yang berisi banyak daging sapi.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 disebutkan 「わたしはたまごとねぎが入ったあたたかいうどんをたのみました」.',
      },
      {
        questionJp: 'わたしは次にこのお店で何を食べてみたいですか。',
        questionId: 'Apa yang ingin dicoba makan oleh "saya" di kedai ini lain kali?',
        options: [
          '冷たいそばです。',
          '肉うどんです。',
          '天ぷらうどんです。',
          'カレーうどんです。',
        ],
        optionsId: [
          'Soba dingin.',
          'Udon daging.',
          'Udon tempura.',
          'Udon kari.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「わたしも次は肉うどんを食べてみたいです」 (Saya juga ingin mencoba makan udon daging lain kali).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 2. Membuat Kue Cokelat untuk Ulang Tahun Adik
  // =========================================================================
  {
    title: 'Membuat Kue Cokelat untuk Ulang Tahun Adik',
    titleJp: '弟の誕生日のチョコレートケーキ',
    paragraphs: [
      {
        jp: 'あしたは弟の十歳の誕生日です。弟はお菓子の中でチョコレートケーキがいちばん好きです。ですから、きょうの土曜日の午後に、わたしは母といっしょにケーキを作ることにしました。午前中にスーパーへ行って、たまご、牛乳、砂糖、チョコレート、いちごを買いました。弟は公園で友だちと遊んでいるから、まだケーキのことを知りません。',
        id: 'Besok adalah ulang tahun adik laki-laki saya yang ke-10. Di antara semua kue dan camilan, adik saya paling menyukai kue cokelat. Oleh karena itu, pada Sabtu sore hari ini, saya memutuskan untuk membuat kue bersama ibu. Pada pagi hari kami pergi ke supermarket dan membeli telur, susu, gula, cokelat, dan stroberi. Karena adik sedang bermain dengan teman-temannya di taman, ia belum tahu tentang kue ini.',
      },
      {
        jp: '午後二時から台所でケーキを作りはじめました。わたしはたまごと砂糖をまぜて、母はチョコレートをとかしました。オーブンで三十分ぐらいやくと、部屋じゅうに甘いにおいが広がりました。ケーキが冷めてから、白いクリームをぬって、上に赤いいちごを十このせました。お店で買うケーキよりすこし小さいですが、とてもきれいにできました。',
        id: 'Mulai pukul dua siang kami mulai membuat kue di dapur. Saya mengaduk telur dan gula, sedangkan ibu melelehkan cokelat. Ketika dipanggang di oven sekitar tiga puluh menit, aroma manis menyebar ke seluruh ruangan. Setelah kue dingin, kami mengoleskan krim putih dan menaruh sepuluh buah stroberi merah di atasnya. Meskipun sedikit lebih kecil daripada kue yang dibeli di toko, hasilnya sangat cantik.',
      },
      {
        jp: '夜七時に家族みんなで晩ご飯を食べました。晩ご飯のあとで、わたしは台所からケーキを持ってきました。弟はケーキを見て、とてもびっくりして喜びました。みんなで「お誕生日おめでとう」と言ってから、紅茶といっしょに食べました。弟が「今まででいちばんおいしい」と言ってくれたので、わたしもとてもうれしかったです。',
        id: 'Pada pukul tujuh malam seluruh keluarga makan malam bersama. Setelah makan malam, saya membawa kue dari dapur. Adik sangat terkejut dan gembira melihat kue itu. Setelah semuanya mengucapkan "Selamat ulang tahun", kami memakannya bersama teh hitam. Karena adik berkata "Ini yang paling enak selama ini", saya pun merasa sangat senang.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうしてチョコレートケーキを作りましたか。',
        questionId: 'Mengapa "saya" membuat kue cokelat?',
        options: [
          '母がチョコレートケーキを食べたいと言ったからです。',
          '学校の料理の宿題があるからです。',
          'あしたは弟の誕生日で、弟がいちばん好きだからです。',
          'スーパーにケーキが売っていなかったからです。',
        ],
        optionsId: [
          'Karena ibu mengatakan ingin makan kue cokelat.',
          'Karena ada PR memasak dari sekolah.',
          'Karena besok ulang tahun adik dan adik paling menyukainya.',
          'Karena di supermarket tidak dijual kue.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「あしたは弟の十歳の誕生日です。弟はお菓子の中でチョコレートケーキがいちばん好きです。ですから、きょうの土曜日の午後に、わたしは母といっしょにケーキを作ることにしました」.',
      },
      {
        questionJp: 'ケーキの上にいちごをいくつくらいのせましたか。',
        questionId: 'Berapa buah stroberi yang ditaruh di atas kue?',
        options: [
          '五こです。',
          '八こです。',
          '十こです。',
          '十二こです。',
        ],
        optionsId: [
          'Lima buah.',
          'Delapan buah.',
          'Sepuluh buah.',
          'Dua belas buah.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 disebutkan 「上に赤いいちごを十このせました」 (menaruh sepuluh buah stroberi merah di atasnya).',
      },
      {
        questionJp: '家族はいつケーキを食べましたか。',
        questionId: 'Kapan keluarga memakan kue itu?',
        options: [
          '土曜日の午前中です。',
          '午後二時ごろです。',
          '晩ご飯のまえです。',
          '晩ご飯のあとです。',
        ],
        optionsId: [
          'Pada Sabtu pagi.',
          'Sekitar pukul dua siang.',
          'Sebelum makan malam.',
          'Setelah makan malam.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「晩ご飯のあとで、わたしは台所からケーキを持ってきました」 dan 「紅茶といっしょに食べました」.',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 3. Sarapan Gaya Jepang dan Gaya Barat di Hotel
  // =========================================================================
  {
    title: 'Sarapan Gaya Jepang dan Gaya Barat di Hotel',
    titleJp: 'ホテルの和食と洋食の朝ご飯',
    paragraphs: [
      {
        jp: '先月の休みに、家族で京都へ旅行に行きました。わたしたちは駅の近くのきれいなホテルにとまりました。ホテルの朝ご飯は一階のレストランで、朝七時から九時半まで食べられます。朝ご飯には和食も洋食もあって、好きな食べ物を自分でえらべます。わたしたちは七時半ごろレストランへ行きました。',
        id: 'Pada liburan bulan lalu, saya pergi berwisata ke Kyoto bersama keluarga. Kami menginap di sebuah hotel yang bersih di dekat stasiun. Sarapan hotel bisa dimakan di restoran lantai satu dari pukul tujuh pagi sampai setengah sepuluh pagi. Untuk sarapan ada masakan Jepang maupun masakan Barat, dan kami bisa memilih sendiri makanan yang disukai. Kami pergi ke restoran sekitar pukul setengah delapan.',
      },
      {
        jp: '父と母はいつも和食を食べています。ですから、ホテルでも白いご飯とみそしる、やいた魚、たまごやきをとりました。わたしはパンが大好きなので、洋食をえらびました。あたたかいパンを二つと、サラダ、ソーセージ、ヨーグルトをとりました。飲み物は、父は緑茶を飲んで、わたしはオレンジジュースとコーヒーを飲みました。',
        id: 'Ayah dan ibu selalu makan masakan Jepang. Oleh karena itu, di hotel pun mereka mengambil nasi putih, sup miso, ikan panggang, dan telur dadar gulung. Karena saya sangat suka roti, saya memilih masakan Barat. Saya mengambil dua buah roti hangat, salad, sosis, dan yogurt. Untuk minuman, ayah minum teh hijau, sedangkan saya minum jus jeruk dan kopi.',
      },
      {
        jp: 'ホテルのパンは外がさくさくして、中がやわらかくてとてもおいしかったです。母が「このやいた魚もおいしいよ」と言ったので、わたしもすこし食べました。魚はとても新鮮で、わたしが思っていたよりずっとおいしかったです。朝ご飯をたくさん食べてから、元気に京都のお寺を見に行きました。またあのホテルにとまって、おいしい朝ご飯を食べたいです。',
        id: 'Roti di hotel bagian luarnya renyah dan bagian dalamnya lembut, sangat lezat. Karena ibu berkata "Ikan panggang ini juga enak lho", saya pun makan sedikit. Ikannya sangat segar dan jauh lebih enak daripada yang saya bayangkan. Setelah makan sarapan banyak-banyak, kami pergi melihat kuil di Kyoto dengan penuh semangat. Saya ingin menginap di hotel itu lagi dan makan sarapan yang lezat.',
      },
    ],
    questions: [
      {
        questionJp: 'ホテルの朝ご飯は何時から何時までですか。',
        questionId: 'Dari pukul berapa sampai pukul berapa sarapan di hotel?',
        options: [
          '六時から八時半までです。',
          '七時から九時半までです。',
          '七時半から十時までです。',
          '八時から十時半までです。',
        ],
        optionsId: [
          'Dari pukul enam sampai setengah sembilan.',
          'Dari pukul tujuh sampai setengah sepuluh.',
          'Dari pukul setengah delapan sampai sepuluh.',
          'Dari pukul delapan sampai setengah sebelas.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「ホテルの朝ご飯は一階のレストランで、朝七時から九時半まで食べられます」.',
      },
      {
        questionJp: 'わたしはどうして洋食をえらびましたか。',
        questionId: 'Mengapa "saya" memilih masakan Barat?',
        options: [
          'パンが大好きだからです。',
          '和食がもうなかったからです。',
          '魚が食べられないからです。',
          '父が洋食をすすめたからです。',
        ],
        optionsId: [
          'Karena sangat suka roti.',
          'Karena masakan Jepang sudah habis.',
          'Karena tidak bisa makan ikan.',
          'Karena ayah merekomendasikan masakan Barat.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 disebutkan 「わたしはパンが大好きなので、洋食をえらびました」.',
      },
      {
        questionJp: 'わたしは朝ご飯に何を飲みましたか。',
        questionId: 'Apa yang diminum "saya" saat sarapan?',
        options: [
          '緑茶だけです。',
          '牛乳と紅茶です。',
          '水とみそしるです。',
          'オレンジジュースとコーヒーです。',
        ],
        optionsId: [
          'Hanya teh hijau.',
          'Susu dan teh hitam.',
          'Air putih dan sup miso.',
          'Jus jeruk dan kopi.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「飲み物は、父は緑茶を飲んで、わたしはオレンジジュースとコーヒーを飲みました」.',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 4. Kedai Jus Segar di Pusat Perbelanjaan
  // =========================================================================
  {
    title: 'Kedai Jus Segar di Pusat Perbelanjaan',
    titleJp: 'デパートの新しいジュースのお店',
    paragraphs: [
      {
        jp: 'きのうの日曜日に、友だちのみかさんとデパートへ買い物に行きました。わたしたちは三階で服を見てから、五階でかばんを買いました。二時間ぐらい歩いたので、すこしつかれて、のどがかわきました。そのとき、みかさんが「地下一階に新しいジュースのお店ができましたよ。行きましょう」と言いました。わたしは果物が好きなので、すぐに行きたいと言いました。',
        id: 'Hari Minggu kemarin, saya pergi berbelanja ke pusat perbelanjaan bersama teman saya, Mika. Setelah melihat-lihat pakaian di lantai tiga, kami membeli tas di lantai lima. Karena berjalan kaki sekitar dua jam, kami sedikit lelah dan merasa haus. Saat itu, Mika berkata, "Di lantai bawah tanah satu ada kedai jus baru yang buka. Ayo pergi ke sana." Karena saya suka buah-buahan, saya langsung bilang ingin pergi.',
      },
      {
        jp: 'そのお店の前にはきれいな果物がたくさんならんでいました。バナナ、いちご、メロン、りんご、オレンジなどがありました。店員さんは注文を受けてから、目の前で新鮮なジュースを作ってくれます。わたしはいちごと牛乳のジュースをたのみました。みかさんは冷たいメロンジュースをたのみました。',
        id: 'Di depan kedai itu berjejer banyak buah-buahan yang segar dan indah. Ada pisang, stroberi, melon, apel, jeruk, dan lain-lain. Setelah menerima pesanan, pegawai toko membuatkan jus segar tepat di depan mata kami. Saya memesan jus stroberi dan susu. Mika memesan jus melon dingin.',
      },
      {
        jp: 'わたしのいちごジュースは四百五十円で、みかさんのメロンジュースは五百円でした。わたしたちはお店の近くのいすにすわって、ゆっくり飲みました。いちごの甘さと牛乳がよく合って、とてもおいしかったです。スーパーで買うジュースより新鮮で、果物の味がしっかりしていました。三十分ぐらい休んでから、二人でバスにのって家へ帰りました。',
        id: 'Jus stroberi saya harganya 450 yen, dan jus melon Mika harganya 500 yen. Kami duduk di kursi dekat kedai dan minum dengan santai. Rasa manis stroberi dan susu sangat cocok, sungguh lezat. Lebih segar daripada jus yang dibeli di supermarket, dan rasa buahnya sangat terasa. Setelah beristirahat sekitar tiga puluh menit, kami berdua naik bus pulang ke rumah.',
      },
    ],
    questions: [
      {
        questionJp: '新しいジュースのお店はどこにありますか。',
        questionId: 'Di mana letak kedai jus yang baru itu?',
        options: [
          'デパートの地下一階にあります。',
          'デパートの三階にあります。',
          'デパートの五階にあります。',
          'バス停のとなりにあります。',
        ],
        optionsId: [
          'Di lantai bawah tanah satu pusat perbelanjaan.',
          'Di lantai tiga pusat perbelanjaan.',
          'Di lantai lima pusat perbelanjaan.',
          'Di sebelah halte bus.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis 「地下一階に新しいジュースのお店ができましたよ」.',
      },
      {
        questionJp: 'みかさんはいくらぐらいのジュースをたのみましたか。',
        questionId: 'Berapa harga jus yang dipesan Mika?',
        options: [
          '三百五十円です。',
          '四百円です。',
          '四百五十円です。',
          '五百円です。',
        ],
        optionsId: [
          '350 yen.',
          '400 yen.',
          '450 yen.',
          '500 yen.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 disebutkan 「みかさんのメロンジュースは五百円でした」.',
      },
      {
        questionJp: '二人はジュースを飲んでからどうしましたか。',
        questionId: 'Apa yang dilakukan mereka berdua setelah minum jus?',
        options: [
          'また五階へ行ってかばんを見ました。',
          '三十分ぐらい休んでから、バスで家へ帰りました。',
          'デパートで晩ご飯を食べました。',
          '歩いて駅まで帰りました。',
        ],
        optionsId: [
          'Pergi ke lantai lima lagi untuk melihat tas.',
          'Setelah istirahat sekitar 30 menit, pulang ke rumah naik bus.',
          'Makan malam di pusat perbelanjaan.',
          'Pulang ke stasiun dengan berjalan kaki.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「三十分ぐらい休んでから、二人でバスにのって家へ帰りました」.',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 5. Makan Siang Soba Dingin di Hari yang Panas
  // =========================================================================
  {
    title: 'Makan Siang Soba Dingin di Hari yang Panas',
    titleJp: '暑い日の冷たいそば',
    paragraphs: [
      {
        jp: 'きょうは八月のとても暑い日です。わたしは朝九時から図書館で日本語の勉強をしていました。十二時ごろ、いっしょに勉強していた友だちのりなさんが「そろそろ昼ご飯を食べましょう」と言いました。外はとても暑いから、あたたかいラーメンより冷たい食べ物が食べたいと思いました。そこで、わたしたちは川の近くにあるそば屋へ行くことにしました。',
        id: 'Hari ini adalah hari bulan Agustus yang sangat panas. Saya belajar bahasa Jepang di perpustakaan sejak pukul sembilan pagi. Sekitar pukul dua belas, teman saya Rina yang belajar bersama berkata, "Mari kita makan siang sekarang." Karena di luar sangat panas, saya berpikir ingin makan makanan dingin daripada ramen hangat. Oleh karena itu, kami memutuskan untuk pergi ke kedai soba yang ada di dekat sungai.',
      },
      {
        jp: '図書館からそば屋まで歩いて十分ぐらいかかりました。お店の中はすずしくて、窓からきれいな川が見えました。わたしは冷たいざるそばと野菜の天ぷらをたのみました。りなさんは冷たいそばと小さいごはんのセットをたのみました。お店のお茶も冷たくて、のどがかわいていたので二杯飲みました。',
        id: 'Dari perpustakaan ke kedai soba membutuhkan waktu sekitar sepuluh menit berjalan kaki. Di dalam kedai terasa sejuk, dan dari jendela terlihat sungai yang indah. Saya memesan zaru soba dingin dan tempura sayuran. Rina memesan set soba dingin dan nasi porsi kecil. Teh di kedai itu juga dingin, dan karena haus saya minum dua gelas.',
      },
      {
        jp: 'ざるそばはめんがほそくて、つめたくてとても食べやすかったです。しょうゆのつゆにねぎとわさびをすこし入れると、さらにおいしくなりました。野菜の天ぷらもあつあつで、冷たいそばとよく合いました。おいしい昼ご飯を食べてから、わたしたちは元気になりました。午後二時からまた図書館へもどって、夕方まで勉強しました。',
        id: 'Zaru soba mienya tipis, dingin, dan sangat mudah dimakan. Ketika memasukkan sedikit daun bawang dan wasabi ke kuah kecap asinnya, rasanya menjadi semakin lezat. Tempura sayurannya juga masih panas dan sangat cocok dengan soba dingin. Setelah makan siang yang lezat, kami menjadi bersemangat kembali. Mulai pukul dua siang kami kembali ke perpustakaan dan belajar sampai sore.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうしてそば屋へ行くことにしましたか。',
        questionId: 'Mengapa "saya" memutuskan pergi ke kedai soba?',
        options: [
          'とても暑くて、冷たい食べ物が食べたかったからです。',
          '図書館の中に食堂がなかったからです。',
          'そば屋がいちばん安かったからです。',
          'りなさんがラーメンがきらいだからです。',
        ],
        optionsId: [
          'Karena sangat panas dan ingin makan makanan dingin.',
          'Karena di dalam perpustakaan tidak ada kantin.',
          'Karena kedai soba adalah yang paling murah.',
          'Karena Rina tidak suka ramen.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis 「外はとても暑いから、あたたかいラーメンより冷たい食べ物が食べたいと思いました。そこで、わたしたちは川の近くにあるそば屋へ行くことにしました」.',
      },
      {
        questionJp: 'わたしはお店でお茶を何杯飲みましたか。',
        questionId: 'Berapa gelas teh yang diminum "saya" di kedai?',
        options: [
          '一杯です。',
          '二杯です。',
          '三杯です。',
          '飲みませんでした。',
        ],
        optionsId: [
          'Satu gelas.',
          'Dua gelas.',
          'Tiga gelas.',
          'Tidak minum.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 disebutkan 「お店のお茶も冷たくて、のどがかわいていたので二杯飲みました」.',
      },
      {
        questionJp: '昼ご飯を食べてから、二人はどこへ行きましたか。',
        questionId: 'Setelah makan siang, ke mana mereka berdua pergi?',
        options: [
          '川のそばを散歩しました。',
          '駅へ帰りました。',
          '図書館へもどりました。',
          'カフェへお茶を飲みに行きました。',
        ],
        optionsId: [
          'Jalan-jalan di tepi sungai.',
          'Pulang ke stasiun.',
          'Kembali ke perpustakaan.',
          'Pergi ke kafe untuk minum teh.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「午後二時からまた図書館へもどって、夕方まで勉強しました」.',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 6. Berbelanja di Toko Sayur Dekat Rumah
  // =========================================================================
  {
    title: 'Berbelanja di Toko Sayur Dekat Rumah',
    titleJp: '家の近くの八百屋さん',
    paragraphs: [
      {
        jp: 'わたしの家から歩いて五分のところに、小さい八百屋さんがあります。駅の近くには大きいスーパーもありますが、母はいつもこの八百屋さんで買い物をしています。スーパーより野菜が新鮮で、ねだんもすこし安いからです。水曜日の夕方に、わたしは母といっしょに晩ご飯の材料を買いに行きました。お店の前にはトマトやキャベツがたくさんならんでいました。',
        id: 'Di tempat yang berjarak lima menit berjalan kaki dari rumah saya, ada sebuah toko sayur kecil. Di dekat stasiun memang ada supermarket besar, tetapi ibu selalu berbelanja di toko sayur ini. Itu karena sayurannya lebih segar daripada di supermarket dan harganya juga sedikit lebih murah. Pada Rabu sore, saya pergi membeli bahan makan malam bersama ibu. Di depan toko berjejer banyak tomat dan kubis.',
      },
      {
        jp: '八百屋さんのおじさんはいつも元気で、大きな声で「いらっしゃいませ」と言います。きょうは晩ご飯にカレーとサラダを作るので、じゃがいも、にんじん、玉ねぎ、トマトを買いました。おじさんは「きょうのりんごはとても甘いですよ」と教えてくれました。母は「じゃあ、りんごも三つください」と言いました。全部で八百円でした。',
        id: 'Paman pemilik toko sayur selalu bersemangat dan menyapa "Selamat datang" dengan suara lantang. Karena hari ini kami akan membuat kari dan salad untuk makan malam, kami membeli kentang, wortel, bawang bombai, dan tomat. Paman memberi tahu kami, "Apel hari ini sangat manis lho." Ibu berkata, "Kalau begitu, tolong beri saya tiga buah apel juga." Total semuanya 800 yen.',
      },
      {
        jp: 'わたしが重いふくろを持ってあげると、おじさんは「えらいね」と言って、みかんを二つくれました。家へ帰ってから、わたしは野菜をあらって、母がカレーを作りました。八百屋さんのトマトは甘くて、サラダがとてもおいしくなりました。晩ご飯のあとで、おじさんにもらったみかんを家族みんなで食べました。また来週も母といっしょに八百屋さんへ行きたいです。',
        id: 'Ketika saya membantu membawakan kantong belanja yang berat, paman berkata "Hebat ya" dan memberi saya dua buah jeruk mikan. Setelah pulang ke rumah, saya mencuci sayuran dan ibu membuat kari. Tomat dari toko sayur itu manis sehingga saladnya menjadi sangat lezat. Setelah makan malam, seluruh keluarga memakan jeruk mikan yang diberikan paman. Minggu depan saya ingin pergi ke toko sayur lagi bersama ibu.',
      },
    ],
    questions: [
      {
        questionJp: '母はどうしてスーパーより八百屋さんで買い物をしますか。',
        questionId: 'Mengapa ibu lebih memilih berbelanja di toko sayur daripada di supermarket?',
        options: [
          'スーパーが家からとても遠いからです。',
          'スーパーより野菜が新鮮で、すこし安いからです。',
          '八百屋さんで肉や魚も買えるからです。',
          'スーパーは水曜日に休みだからです。',
        ],
        optionsId: [
          'Karena supermarket sangat jauh dari rumah.',
          'Karena sayurannya lebih segar dan sedikit lebih murah daripada supermarket.',
          'Karena di toko sayur bisa membeli daging dan ikan juga.',
          'Karena supermarket tutup pada hari Rabu.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「スーパーより野菜が新鮮で、ねだんもすこし安いからです」.',
      },
      {
        questionJp: 'きょうの買い物で、母はりんごをいくつ買いましたか。',
        questionId: 'Pada belanja hari ini, berapa buah apel yang dibeli ibu?',
        options: [
          '二つです。',
          '三つです。',
          '四つです。',
          '五つです。',
        ],
        optionsId: [
          'Dua buah.',
          'Tiga buah.',
          'Empat buah.',
          'Lima buah.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 disebutkan 「母は『じゃあ、りんごも三つください』と言いました」.',
      },
      {
        questionJp: '八百屋さんのおじさんはわたしに何をくれましたか。',
        questionId: 'Apa yang diberikan paman pemilik toko sayur kepada "saya"?',
        options: [
          '甘いトマトを二つくれました。',
          '大きいりんごを一つくれました。',
          'みかんを二つくれました。',
          'じゃがいもを三つくれました。',
        ],
        optionsId: [
          'Memberikan dua buah tomat manis.',
          'Memberikan satu buah apel besar.',
          'Memberikan dua buah jeruk mikan.',
          'Memberikan tiga buah kentang.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「おじさんは『えらいね』と言って、みかんを二つくれました」.',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 7. Makan Malam Yakiniku Bersama Rekan Kerja
  // =========================================================================
  {
    title: 'Makan Malam Yakiniku Bersama Rekan Kerja',
    titleJp: '会社の人と焼き肉の晩ご飯',
    paragraphs: [
      {
        jp: 'きのうは金曜日でした。今週は仕事がとてもいそがしかったので、みんなつかれていました。夕方六時に仕事が終わってから、会社の友だち三人といっしょに晩ご飯を食べに行くことにしました。たなかさんが「元気を出すために、焼き肉を食べましょう」と言いました。みんな賛成して、会社の近くの大きい焼き肉レストランへ行きました。',
        id: 'Kemarin adalah hari Jumat. Karena minggu ini pekerjaan sangat sibuk, semua orang merasa lelah. Setelah pekerjaan selesai pada pukul enam sore, saya memutuskan pergi makan malam bersama tiga orang teman kantor. Tanaka berkata, "Agar kembali bersemangat, ayo kita makan yakiniku." Semuanya setuju, lalu kami pergi ke restoran yakiniku besar di dekat kantor.',
      },
      {
        jp: 'レストランの中はにぎやかで、肉をやくいいにおいがしていました。わたしたちは牛肉と鶏肉、それにたくさんの野菜をたのみました。わたしは牛肉が好きですが、玉ねぎやピーマンなどの野菜もいっしょにやいて食べます。飲み物は、たなかさんたちはビールを飲みましたが、わたしはお酒を飲まないので、冷たいウーロン茶をたのみました。あたたかい白いご飯とスープもたのみました。',
        id: 'Di dalam restoran sangat ramai dan tercium aroma sedap daging yang dipanggang. Kami memesan daging sapi, daging ayam, serta banyak sayuran. Saya suka daging sapi, tetapi saya juga memanggang dan makan sayuran seperti bawang bombai dan paprika bersama-sama. Untuk minuman, Tanaka dan teman-teman minum bir, tetapi karena saya tidak minum alkohol, saya memesan teh oolong dingin. Saya juga memesan nasi putih hangat dan sup.',
      },
      {
        jp: '肉はやわらかくて、甘いタレをつけて食べると最高においしかったです。みんなで仕事をがんばったことや、週末の予定について楽しく話しました。最後にデザートのアイスクリームを食べました。二時間ぐらい食べて話してから、八時半ごろお店を出ました。たくさん食べて元気になったので、また月曜日から仕事をがんばりたいです。',
        id: 'Dagingnya empuk, dan ketika dimakan dengan saus manis rasanya luar biasa lezat. Kami mengobrol dengan gembira tentang kerja keras minggu ini dan rencana akhir pekan. Terakhir, kami makan es krim sebagai hidangan penutup. Setelah makan dan mengobrol sekitar dua jam, kami keluar dari restoran sekitar pukul setengah sembilan. Karena sudah makan banyak dan kembali bersemangat, saya ingin bekerja keras lagi mulai hari Senin.',
      },
    ],
    questions: [
      {
        questionJp: '全部で何人で焼き肉レストランへ行きましたか。',
        questionId: 'Total berapa orang yang pergi ke restoran yakiniku?',
        options: [
          '二人です。',
          '三人です。',
          '四人です。',
          '五人です。',
        ],
        optionsId: [
          'Dua orang.',
          'Tiga orang.',
          'Empat orang.',
          'Lima orang.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「会社の友だち三人といっしょに晩ご飯を食べに行くことにしました」 (saya bersama 3 teman kantor = 4 orang).',
      },
      {
        questionJp: 'わたしはどうして冷たいウーロン茶をたのみましたか。',
        questionId: 'Mengapa "saya" memesan teh oolong dingin?',
        options: [
          'お酒を飲まないからです。',
          'ビールが売り切れだったからです。',
          'ウーロン茶がいちばん安いからです。',
          'のどが痛かったからです。',
        ],
        optionsId: [
          'Karena tidak minum alkohol.',
          'Karena bir sudah habis terjual.',
          'Karena teh oolong paling murah.',
          'Karena tenggorokan sakit.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 disebutkan 「わたしはお酒を飲まないので、冷たいウーロン茶をたのみました」.',
      },
      {
        questionJp: 'みんなは何時ごろレストランを出ましたか。',
        questionId: 'Sekitar pukul berapa mereka keluar dari restoran?',
        options: [
          '夕方六時ごろです。',
          '七時半ごろです。',
          '八時ごろです。',
          '八時半ごろです。',
        ],
        optionsId: [
          'Sekitar pukul enam sore.',
          'Sekitar pukul setengah delapan.',
          'Sekitar pukul delapan.',
          'Sekitar pukul setengah sembilan.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「二時間ぐらい食べて話してから、八時半ごろお店を出ました」.',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 8. Membuat Bekal untuk Wisata Sekolah
  // =========================================================================
  {
    title: 'Membuat Bekal untuk Wisata Sekolah',
    titleJp: '学校の旅行のお弁当作り',
    paragraphs: [
      {
        jp: 'きょうは学校の楽しい旅行の日です。クラスのみんなで大きい動物園へ行きます。昼ご飯は自分の家からお弁当を持っていくことになっています。ですから、わたしはいつもより一時間早く、朝六時に起きました。顔をあらってから、すぐ台所でお弁当を作りはじめました。',
        id: 'Hari ini adalah hari wisata sekolah yang menyenangkan. Seluruh teman sekelas akan pergi ke kebun binatang yang besar. Untuk makan siang, kami dijadwalkan membawa bekal dari rumah masing-masing. Oleh karena itu, saya bangun pada pukul enam pagi, satu jam lebih awal dari biasanya. Setelah mencuci muka, saya langsung mulai membuat bekal di dapur.',
      },
      {
        jp: 'まず、あたたかいご飯でおにぎりを三つ作りました。中にはわたしの好きな鮭を入れました。それから、たまごやきとソーセージとブロッコリーを小さい箱につめました。果物は食べやすいように、りんごを切って別の小さい入れ物に入れました。飲み物は冷たい麦茶を水筒に入れて用意しました。',
        id: 'Pertama, saya membuat tiga buah onigiri dari nasi hangat. Di dalamnya saya memasukkan ikan salmon kesukaan saya. Setelah itu, saya menata telur dadar gulung, sosis, dan brokoli ke dalam kotak kecil. Untuk buahnya, agar mudah dimakan, saya memotong apel dan memasukkannya ke wadah kecil terpisah. Untuk minuman, saya menyiapkan teh jelai dingin di dalam botol minum.',
      },
      {
        jp: '動物園でいろいろな動物を見てから、十二時ごろ広い芝生で昼ご飯を食べました。友だちのゆうたさんは大きいサンドイッチを持ってきていました。わたしは自分のたまごやきをゆうたさんにあげて、サンドイッチを一つもらいました。みんなで外で食べるお弁当は、学校の教室で食べるよりずっとおいしかったです。天気もよくて、とても楽しい一日になりました。',
        id: 'Setelah melihat berbagai hewan di kebun binatang, sekitar pukul dua belas kami makan siang di lapangan rumput yang luas. Teman saya Yuta membawa sandwich yang besar. Saya memberikan telur dadar gulung saya kepada Yuta dan menerima satu potong sandwich. Bekal yang dimakan bersama di luar ruangan jauh lebih enak daripada makan di ruang kelas sekolah. Cuacanya juga cerah, sehingga menjadi hari yang sangat menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはいつも何時に起きていますか。',
        questionId: 'Biasanya pukul berapa "saya" bangun tidur?',
        options: [
          '朝五時です。',
          '朝六時です。',
          '朝七時です。',
          '朝八時です。',
        ],
        optionsId: [
          'Pukul lima pagi.',
          'Pukul enam pagi.',
          'Pukul tujuh pagi.',
          'Pukul delapan pagi.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「いつもより一時間早く、朝六時に起きました」 (bangun pukul 6 pagi, satu jam lebih awal dari biasanya -> biasanya pukul 7 pagi).',
      },
      {
        questionJp: 'わたしのおにぎりの中に何が入っていますか。',
        questionId: 'Apa isi di dalam onigiri buatan "saya"?',
        options: [
          '鮭です。',
          'たまごです。',
          '鶏肉です。',
          'ソーセージです。',
        ],
        optionsId: [
          'Ikan salmon.',
          'Telur.',
          'Daging ayam.',
          'Sosis.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 disebutkan 「おにぎりを三つ作りました。中にはわたしの好きな鮭を入れました」.',
      },
      {
        questionJp: 'わたしはゆうたさんから何をもらいましたか。',
        questionId: 'Apa yang diterima "saya" dari Yuta?',
        options: [
          'りんごを一つもらいました。',
          'たまごやきをもらいました。',
          '冷たい麦茶をもらいました。',
          'サンドイッチを一つもらいました。',
        ],
        optionsId: [
          'Menerima satu buah apel.',
          'Menerima telur dadar gulung.',
          'Menerima teh jelai dingin.',
          'Menerima satu potong sandwich.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「わたしは自分のたまごやきをゆうたさんにあげて、サンドイッチを一つもらいました」.',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 9. Kafe Matcha dan Puding di Akhir Pekan
  // =========================================================================
  {
    title: 'Kafe Matcha dan Puding di Akhir Pekan',
    titleJp: '週末の抹茶カフェとプリン',
    paragraphs: [
      {
        jp: '大学の近くに、抹茶の飲み物とお菓子が有名なカフェがあります。友だちのあやかさんから「あそこのプリンがとてもおいしいですよ」と聞きました。ですから、日曜日の午後二時にあやかさんといっしょに行くことにしました。お店の中は木のテーブルがあって、とても静かで落ち着いた雰囲気でした。窓のそばの席にすわって、メニューを見ました。',
        id: 'Di dekat universitas, ada sebuah kafe yang terkenal dengan minuman dan kue matcha. Saya mendengar dari teman saya, Ayaka, bahwa "Puding di sana sangat lezat." Oleh karena itu, pada hari Minggu pukul dua siang saya memutuskan pergi bersama Ayaka. Di dalam kafe ada meja-meja kayu, suasananya sangat tenang dan menenangkan. Kami duduk di kursi dekat jendela dan melihat menu.',
      },
      {
        jp: 'メニューにはいろいろな抹茶の飲み物がありました。わたしはあたたかい抹茶ラテと、手作りの抹茶プリンをたのみました。あやかさんは冷たい抹茶と、あんこの入ったどらやきをたのみました。抹茶ラテの上にはきれいな白いあわがのっていました。店員さんが「プリンには甘い黒みつをかけて食べてください」と教えてくれました。',
        id: 'Di menu ada berbagai macam minuman matcha. Saya memesan matcha latte hangat dan puding matcha buatan sendiri. Ayaka memesan matcha dingin dan dorayaki berisi pasta kacang merah. Di atas matcha latte terdapat busa putih yang cantik. Pelayan memberi tahu kami, "Untuk pudingnya, silakan makan dengan menuangkan sirup gula merah yang manis."',
      },
      {
        jp: '抹茶ラテはすこしにがいですが、牛乳が入っているからとても飲みやすかったです。プリンはやわらかくて、甘い黒みつとよく合いました。わたしはコーヒーより抹茶のほうが好きになりました。お菓子を食べてから、あやかさんと一時間ぐらいテストの勉強をしました。今度の週末もまたこのカフェへ来たいと思います。',
        id: 'Matcha latte rasanya sedikit pahit, tetapi karena berisi susu menjadi sangat mudah diminum. Pudingnya lembut dan sangat cocok dengan sirup gula merah yang manis. Saya menjadi lebih menyukai matcha daripada kopi. Setelah makan kue, saya belajar untuk ujian bersama Ayaka selama sekitar satu jam. Pada akhir pekan berikutnya saya ingin datang ke kafe ini lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうしてこのカフェへ行くことにしましたか。',
        questionId: 'Mengapa "saya" memutuskan pergi ke kafe ini?',
        options: [
          'コーヒーがとても安いと聞いたからです。',
          'あやかさんからプリンがおいしいと聞いたからです。',
          '大学の授業でこのカフェについて習ったからです。',
          '家のすぐとなりにあるからです。',
        ],
        optionsId: [
          'Karena mendengar kopinya sangat murah.',
          'Karena mendengar dari Ayaka bahwa pudingnya enak.',
          'Karena mempelajari tentang kafe ini di kelas universitas.',
          'Karena berada tepat di sebelah rumah.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「友だちのあやかさんから『あそこのプリンがとてもおいしいですよ』と聞きました。ですから、日曜日の午後二時にあやかさんといっしょに行くことにしました」.',
      },
      {
        questionJp: 'あやかさんは何をたのみましたか。',
        questionId: 'Apa yang dipesan oleh Ayaka?',
        options: [
          'あたたかい抹茶ラテと抹茶プリンです。',
          '冷たいコーヒーとケーキです。',
          '冷たい抹茶とどらやきです。',
          'あたたかい紅茶とプリンです。',
        ],
        optionsId: [
          'Matcha latte hangat dan puding matcha.',
          'Kopi dingin dan kue.',
          'Matcha dingin dan dorayaki.',
          'Teh hitam hangat dan puding.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 disebutkan 「あやかさんは冷たい抹茶と、あんこの入ったどらやきをたのみました」.',
      },
      {
        questionJp: '二人はお菓子を食べてから何をしましたか。',
        questionId: 'Apa yang dilakukan mereka berdua setelah makan kue?',
        options: [
          '一時間ぐらいテストの勉強をしました。',
          'すぐに大学へ帰りました。',
          '駅の近くで買い物をしました。',
          'もう一つプリンをたのみました。',
        ],
        optionsId: [
          'Belajar untuk ujian sekitar satu jam.',
          'Langsung pulang ke universitas.',
          'Berbelanja di dekat stasiun.',
          'Memesan satu puding lagi.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「お菓子を食べてから、あやかさんと一時間ぐらいテストの勉強をしました」.',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 10. Pertama Kali Makan di Restoran Gyudon
  // =========================================================================
  {
    title: 'Pertama Kali Makan di Restoran Gyudon',
    titleJp: 'はじめての牛丼屋さん',
    paragraphs: [
      {
        jp: 'きのうの水曜日は、夕方七時まで日本語のクラスがありました。クラスが終わったとき、わたしはとてもおなかがすいていて、家へ帰ってから料理を作る元気がありませんでした。そのとき、友だちが前に教えてくれた駅の近くの牛丼屋さんを思い出しました。「安くて早いから、いそがしい日にいいですよ」と言っていました。わたしはまだ牛丼を食べたことがなかったので、一人で行ってみることにしました。',
        id: 'Hari Rabu kemarin, saya ada kelas bahasa Jepang sampai pukul tujuh malam. Ketika kelas selesai, saya sangat lapar dan tidak punya tenaga untuk memasak setelah pulang ke rumah. Saat itu, saya teringat restoran gyudon di dekat stasiun yang pernah diberi tahu teman saya sebelumnya. Ia berkata, "Karena murah dan cepat, cocok untuk hari yang sibuk." Karena saya belum pernah makan gyudon, saya memutuskan mencoba pergi sendirian.',
      },
      {
        jp: 'お店にはカウンターの席がたくさんあって、一人で食べている人が多かったです。わたしは牛丼とみそしると野菜サラダのセットをたのみました。セットのねだんは全部で六百円でした。注文してから三分ぐらいで、あたたかい牛丼がすぐに来ました。テーブルの上に冷たい水と赤いしょうがが置いてありました。',
        id: 'Di dalam restoran ada banyak kursi konter, dan banyak orang yang makan sendirian. Saya memesan set gyudon, sup miso, dan salad sayuran. Harga setnya total 600 yen. Sekitar tiga menit setelah memesan, gyudon hangat langsung datang. Di atas meja tersedia air dingin dan acar jahe merah.',
      },
      {
        jp: '牛丼の牛肉と玉ねぎは甘くてやわらかくて、白いご飯とよく合いました。あたたかいみそしるもサラダもおいしかったです。レストランで食べる晩ご飯よりずっと安いのに、おなかがいっぱいになりました。食べ終わってから、また来週も来ようと思いました。今度はクラスの友だちといっしょに来て、たまごをのせた牛丼を食べてみたいです。',
        id: 'Daging sapi dan bawang bombai pada gyudon terasa manis dan empuk, sangat cocok dengan nasi putih. Sup miso hangat dan saladnya juga lezat. Meskipun jauh lebih murah daripada makan malam di restoran biasa, perut saya menjadi kenyang. Setelah selesai makan, saya berpikir untuk datang lagi minggu depan. Lain kali saya ingin datang bersama teman sekelas dan mencoba makan gyudon dengan tambahan telur di atasnya.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうしてきのう牛丼屋さんへ行きましたか。',
        questionId: 'Mengapa kemarin "saya" pergi ke restoran gyudon?',
        options: [
          '友だちとそこで会う約束があったからです。',
          'おなかがすいていて、家で料理を作る元気がなかったからです。',
          '家の冷蔵庫に食べ物が何もなかったからです。',
          '牛丼が世界でいちばん好きな料理だからです。',
        ],
        optionsId: [
          'Karena ada janji bertemu dengan teman di sana.',
          'Karena lapar dan tidak punya tenaga untuk memasak di rumah.',
          'Karena tidak ada makanan sama sekali di kulkas rumah.',
          'Karena gyudon adalah masakan paling disukai di dunia.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「わたしはとてもおなかがすいていて、家へ帰ってから料理を作る元気がありませんでした」.',
      },
      {
        questionJp: 'わたしがたのんだセットはいくらでしたか。',
        questionId: 'Berapa harga set yang dipesan oleh "saya"?',
        options: [
          '四百円です。',
          '五百円です。',
          '六百円です。',
          '七百円です。',
        ],
        optionsId: [
          '400 yen.',
          '500 yen.',
          '600 yen.',
          '700 yen.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 disebutkan 「わたしは牛丼とみそしると野菜サラダのセットをたのみました。セットのねだんは全部で六百円でした」.',
      },
      {
        questionJp: 'わたしは今度このお店で何を食べてみたいですか。',
        questionId: 'Apa yang ingin dicoba makan oleh "saya" di restoran ini lain kali?',
        options: [
          'たまごをのせた牛丼です。',
          'チーズをのせたカレーです。',
          '大きいサイズのラーメンです。',
          '魚とみそしるのセットです。',
        ],
        optionsId: [
          'Gyudon dengan tambahan telur di atasnya.',
          'Kari dengan tambahan keju di atasnya.',
          'Ramen ukuran besar.',
          'Set ikan dan sup miso.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「今度はクラスの友だちといっしょに来て、たまごをのせた牛丼を食べてみたいです」.',
      },
    ],
    level: 'medium',
  },
];
