import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_FOOD_PART2: QuizReadingRaw[] = [
  // =========================================================================
  // 1. Menu Makan Siang Favorit di Kantin Kampus Beserta Harganya
  // =========================================================================
  {
    title: 'Menu Favorit di Kantin Kampus',
    titleJp: '大学のしょくどうの好きなメニュー',
    paragraphs: [
      {
        jp: 'わたしはまいにち大学のしょくどうで昼ごはんを食べます。大学のしょくどうは広くて、あかるいです。十二時になると、学生がたくさん来ます。だから、わたしはいつも十一時四十五分ごろに行きます。早い時間はせきがたくさんあいています。',
        id: 'Saya setiap hari makan siang di kantin kampus. Kantin kampus luas dan terang. Begitu pukul dua belas, banyak mahasiswa yang datang. Oleh karena itu, saya selalu pergi sekitar pukul sebelas lewat empat puluh lima menit. Pada waktu lebih awal, masih banyak kursi yang kosong.',
      },
      {
        jp: 'わたしのいちばん好きなメニューはとりにくのていしょくです。ごはん、みそしる、とりにく、やさいサラダがついて四百五十円です。とても安くて、おなかがいっぱいになります。友だちのけんたさんはいつもカレーライスを食べます。カレーライスは三百八十円で、すこしからいですがおいしいです。',
        id: 'Menu yang paling saya sukai adalah paket set daging ayam. Sudah termasuk nasi, sup miso, daging ayam, dan salad sayur seharga 450 yen. Harganya sangat murah dan membuat perut kenyang. Teman saya, Kenta, selalu makan nasi kari. Nasi kari harganya 380 yen, sedikit pedas tetapi enak.',
      },
      {
        jp: '金曜日は特別なメニューが出ます。今週の金曜日は魚とたまごのていしょくで、五百円です。食後に百円でつめたいコーヒーやジュースも買えます。わたしはときどき甘いプリンも百二十円で買います。大学のしょくどうは安くておいしいので大好きです。',
        id: 'Pada hari Jumat ada menu spesial. Hari Jumat minggu ini adalah paket set ikan dan telur seharga 500 yen. Setelah makan, kita juga bisa membeli kopi dingin atau jus seharga 100 yen. Saya kadang-kadang juga membeli puding manis seharga 120 yen. Saya sangat suka kantin kampus karena murah dan enak.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして十一時四十五分ごろにしょくどうへ行きますか。',
        questionId: 'Mengapa "saya" pergi ke kantin sekitar pukul 11.45?',
        options: [
          '十二時になるとしょくどうがしまるからです。',
          '十二時になると学生がたくさん来て、早い時間はせきがあいているからです。',
          '十一時四十五分だけ料理が安くなるからです。',
          'けんたさんと十一時四十五分にやくそくしたからです。',
        ],
        optionsId: [
          'Karena kantin tutup pada pukul dua belas.',
          'Karena banyak mahasiswa datang pada pukul dua belas, sedangkan lebih awal masih banyak kursi kosong.',
          'Karena masakan menjadi murah hanya pada pukul 11.45.',
          'Karena sudah berjanji dengan Kenta pukul 11.45.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 dijelaskan bahwa pukul 12 banyak mahasiswa datang, sehingga ia pergi sekitar pukul 11.45 karena kursi masih banyak yang kosong (早い時間はせきがたくさんあいています).',
      },
      {
        questionJp: 'わたしのいちばん好きなメニューは何円で、何がついていますか。',
        questionId: 'Berapa harga menu favorit "saya" dan apa saja isinya?',
        options: [
          '三百八十円で、カレーとサラダがついています。',
          '五百円で、魚とたまごがついています。',
          '四百五十円で、パンとコーヒーがついています。',
          '四百五十円で、ごはん、みそしる、とりにく、サラダがついています。',
        ],
        optionsId: [
          '380 yen, termasuk kari dan salad.',
          '500 yen, termasuk ikan dan telur.',
          '450 yen, termasuk roti dan kopi.',
          '450 yen, termasuk nasi, sup miso, daging ayam, dan salad.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 disebutkan menu favoritnya adalah paket set daging ayam seharga 450 yen yang terdiri dari nasi, sup miso, daging ayam, dan salad sayur (ごはん、みそしる、とりにく、やさいサラダがついて四百五十円です).',
      },
      {
        questionJp: '金曜日の特別なメニューについて、正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar mengenai menu spesial hari Jumat?',
        options: [
          '魚とたまごのていしょくで、五百円です。',
          'とりにくのていしょくで、四百五十円です。',
          'カレーライスで、三百八十円です。',
          'コーヒーとプリンで、百二十円です。',
        ],
        optionsId: [
          'Paket set ikan dan telur, seharga 500 yen.',
          'Paket set daging ayam, seharga 450 yen.',
          'Nasi kari, seharga 380 yen.',
          'Kopi dan puding, seharga 120 yen.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「今週の金曜日は魚とたまごのていしょくで、五百円です」 (Jumat minggu ini adalah paket set ikan dan telur seharga 500 yen).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 2. Pengalaman Makan Ramen atau Kari Bersama Teman Setelah Pulang Sekolah
  // =========================================================================
  {
    title: 'Makan Ramen Setelah Pulang Sekolah',
    titleJp: '学校のあとでラーメンを食べました',
    paragraphs: [
      {
        jp: 'きのうは学校でむずかしいテストがありました。四時にテストがおわって、わたしはとてもつかれました。友だちのあきらさんも「おなかがすいたね」と言いました。そこで、わたしたちは学校のちかくのラーメンやへ行くことにしました。お店までは歩いて五分ぐらいでした。',
        id: 'Kemarin ada ujian yang sulit di sekolah. Ujian selesai pukul empat dan saya sangat lelah. Teman saya, Akira, juga berkata, "Perut terasa lapar ya." Oleh karena itu, kami memutuskan pergi ke kedai ramen di dekat sekolah. Jarak ke kedai itu sekitar lima menit dengan berjalan kaki.',
      },
      {
        jp: 'お店に入ると、いいにおいがしてすぐ元気が出ました。わたしはしおラーメンをたのみました。あきらさんはからいみそラーメンと小さいごはんをたのみました。ラーメンは七分ぐらいで来ました。あついスープとやわらかいにくがとてもおいしかったです。',
        id: 'Begitu masuk ke kedai, tercium aroma harum sehingga saya langsung bersemangat. Saya memesan ramen shio. Akira memesan ramen miso pedas dan nasi porsi kecil. Ramennya datang dalam waktu sekitar tujuh menit. Kuah panas dan daging yang empuk terasa sangat lezat.',
      },
      {
        jp: 'わたしたちはラーメンを食べながら、今日のテストについて話しました。あきらさんは「つぎのテストはもっとがんばろう」と言いました。わたしはつめたい水を二はい飲みました。おかいけいは二人で千五百円でした。おいしいラーメンを食べて、つかれがぜんぶなくなりました。',
        id: 'Sambil makan ramen, kami membicarakan ujian hari ini. Akira berkata, "Untuk ujian berikutnya, ayo berusaha lebih keras." Saya minum dua gelas air dingin. Total pembayarannya 1.500 yen untuk berdua. Setelah makan ramen yang lezat, rasa lelah saya hilang seluruhnya.',
      },
    ],
    questions: [
      {
        questionJp: 'きのうの四時に何がおわりましたか。',
        questionId: 'Apa yang selesai pada pukul empat kemarin?',
        options: [
          '学校のそうじがおわりました。',
          'アルバイトがおわりました。',
          '学校のむずかしいテストがおわりました。',
          'サッカーのれんしゅうがおわりました。',
        ],
        optionsId: [
          'Kerja bakti sekolah selesai.',
          'Kerja paruh waktu selesai.',
          'Ujian sulit di sekolah selesai.',
          'Latihan sepak bola selesai.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 disebutkan 「きのうは学校でむずかしいテストがありました。四時にテストがおわって、わたしはとてもつかれました」.',
      },
      {
        questionJp: 'わたしとあきらさんはお店で何をたのみましたか。',
        questionId: 'Apa yang dipesan oleh "saya" dan Akira di kedai?',
        options: [
          'わたしはしおラーメンで、あきらさんはみそラーメンと小さいごはんです。',
          'わたしはみそラーメンで、あきらさんはしおラーメンです。',
          '二人ともしおラーメンと大きいごはんをたのみました。',
          'わたしはカレーで、あきらさんはラーメンをたのみました。',
        ],
        optionsId: [
          'Saya memesan ramen shio, sedangkan Akira memesan ramen miso dan nasi kecil.',
          'Saya memesan ramen miso, sedangkan Akira memesan ramen shio.',
          'Keduanya memesan ramen shio dan nasi besar.',
          'Saya memesan kari, sedangkan Akira memesan ramen.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「わたしはしおラーメンをたのみました。あきらさんはからいみそラーメンと小さいごはんをたのみました」.',
      },
      {
        questionJp: 'ラーメンを食べたあと、わたしはどうなりましたか。',
        questionId: 'Bagaimana kondisi "saya" setelah makan ramen?',
        options: [
          'おなかがいたくなりました。',
          'もっとねむくなりました。',
          'からくて水を飲めませんでした。',
          'つかれがぜんぶなくなりました。',
        ],
        optionsId: [
          'Perutnya menjadi sakit.',
          'Menjadi semakin mengantuk.',
          'Tidak bisa minum air karena kepedasan.',
          'Rasa lelahnya hilang seluruhnya.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「おいしいラーメンを食べて、つかれがぜんぶなくなりました」 (setelah makan ramen yang lezat, rasa lelah saya hilang seluruhnya).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // 3. Cerita Memasak Makanan Khas Negara Sendiri untuk Teman-teman Jepang
  // =========================================================================
  {
    title: 'Memasak Nasi Goreng untuk Teman Jepang',
    titleJp: '日本の友だちに国の料理を作りました',
    paragraphs: [
      {
        jp: '先週の日曜日、日本の友だちが三人わたしのへやへ遊びに来ました。わたしはみんなにインドネシアの料理を作ってあげたいと思いました。だから、ナシゴレンを作ることにしました。ナシゴレンはごはんとにくとやさいをいためる料理です。朝、スーパーへ行ってとりにくとたまごとえびを買いました。',
        id: 'Minggu lalu, tiga orang teman Jepang datang bermain ke kamar saya. Saya ingin memasakkan masakan Indonesia untuk mereka semua. Oleh karena itu, saya memutuskan membuat nasi goreng. Nasi goreng adalah masakan menumis nasi, daging, dan sayuran. Pada pagi hari, saya pergi ke supermarket untuk membeli daging ayam, telur, dan udang.',
      },
      {
        jp: '十一時からだいどころで料理をはじめました。日本の友だちはからい料理があまりとくいではないかもしれません。だから、とうがらしはすこしだけ入れました。ごはんに甘いしょうゆをまぜると、へやにとてもいいにおいが広がりました。さいごに、やいたたまごを上にのせました。',
        id: 'Mulai pukul sebelas saya mulai memasak di dapur. Teman-teman Jepang mungkin kurang kuat dengan masakan pedas. Oleh karena itu, saya hanya memasukkan sedikit cabai. Saat mencampurkan kecap manis ke nasi, aroma yang sangat harum menyebar di kamar. Terakhir, saya meletakkan telur goreng di atasnya.',
      },
      {
        jp: '十二時半にみんなでテーブルにすわりました。友だちは一口食べて、「わあ、本当においしい！」と言いました。みどりさんは「甘い味とすこしからい味がとても合うね」と言いました。みんなぜんぶ食べてくれたので、わたしはとてもうれしかったです。こんどはほかのインドネシア料理も作ってみたいです。',
        id: 'Pada pukul setengah satu kami semua duduk di meja. Teman-teman makan satu suap dan berkata, "Wah, benar-benar enak!" Midori berkata, "Rasa manis dan sedikit pedasnya sangat cocok ya." Karena semuanya menghabiskan makanannya, saya merasa sangat senang. Lain kali saya ingin mencoba membuat masakan Indonesia lainnya juga.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうしてとうがらしをすこしだけ入れましたか。',
        questionId: 'Mengapa "saya" hanya memasukkan sedikit cabai?',
        options: [
          '日本の友だちはからい料理があまりとくいではないかもしれないからです。',
          'スーパーにとうがらしがすこししかなかったからです。',
          'わたしがからい料理をぜんぜん食べられないからです。',
          'ナシゴレンにはとうがらしを使わないからです。',
        ],
        optionsId: [
          'Karena teman-teman Jepang mungkin kurang kuat dengan masakan pedas.',
          'Karena di supermarket hanya tersisa sedikit cabai.',
          'Karena "saya" sama sekali tidak bisa makan makanan pedas.',
          'Karena nasi goreng tidak menggunakan cabai.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 dijelaskan 「日本の友だちはからい料理があまりとくいではないかもしれません。だから、とうがらしはすこしだけ入れました」.',
      },
      {
        questionJp: 'わたしは朝スーパーで何を買いましたか。',
        questionId: 'Apa yang dibeli "saya" di supermarket pada pagi hari?',
        options: [
          'ぶたにくと魚とトマト',
          'パンとぎゅうにゅうとりんご',
          'とりにくとたまごとえび',
          'カレーとじゃがいもとにんじん',
        ],
        optionsId: [
          'Daging babi, ikan, dan tomat',
          'Roti, susu, dan apel',
          'Daging ayam, telur, dan udang',
          'Kari, kentang, dan wortel',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「朝、スーパーへ行ってとりにくとたまごとえびを買いました」.',
      },
      {
        questionJp: 'みどりさんはナシゴレンを食べて何と言いましたか。',
        questionId: 'Apa yang dikatakan Midori setelah makan nasi goreng?',
        options: [
          'からすぎて食べられないと言いました。',
          '甘い味とすこしからい味がとても合うと言いました。',
          'たまごがもう少しほしかったと言いました。',
          '日本のカレーと同じ味だと言いました。',
        ],
        optionsId: [
          'Ia berkata terlalu pedas sehingga tidak bisa dimakan.',
          'Ia berkata rasa manis dan sedikit pedasnya sangat cocok.',
          'Ia berkata ingin telur sedikit lebih banyak.',
          'Ia berkata rasanya sama seperti kari Jepang.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 disebutkan 「みどりさんは「甘い味とすこしからい味がとても合うね」と言いました」.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 4. Daftar Belanja Bahan Makanan di Supermarket untuk Makan Malam
  // =========================================================================
  {
    title: 'Daftar Belanja untuk Makan Malam',
    titleJp: '晩ごはんのかいものメモ',
    paragraphs: [
      {
        jp: '今日は水曜日で、わたしが晩ごはんを作る日です。学校から帰るまえに、スマホにかいものメモを書きました。今夜はとりにくのスープとやさいサラダ、それにごはんを作ります。家のれいぞうこにお米とたまごはもうあります。だから、たりないものだけスーパーで買います。',
        id: 'Hari ini hari Rabu, giliran saya membuat makan malam. Sebelum pulang dari sekolah, saya menulis daftar belanja di ponsel pintar. Malam ini saya akan membuat sup daging ayam, salad sayur, dan nasi. Di kulkas rumah sudah ada beras dan telur. Oleh karena itu, saya hanya membeli bahan yang kurang di supermarket.',
      },
      {
        jp: '五時に駅のちかくのスーパーへ入りました。メモを見ながら、まずやさいうりばへ行きました。にんじんを二本、たまねぎを三個、レタスを一つかごに入れました。つぎに、にくうりばでとりにくを一パック買いました。しょうゆもすこししか残っていなかったので、小さいしょうゆも一本買いました。',
        id: 'Pukul lima saya masuk ke supermarket dekat stasiun. Sambil melihat catatan, pertama saya pergi ke bagian sayur. Saya memasukkan dua buah wortel, tiga buah bawang bombai, dan satu selada ke keranjang. Selanjutnya, di bagian daging saya membeli satu pak daging ayam. Karena kecap asin juga tinggal sedikit, saya membeli satu botol kecil kecap asin juga.',
      },
      {
        jp: 'レジへ行くまえに、メモをもう一度かくにんしました。トマトを買うのをわすれていました。いそいでやさいうりばにもどって、赤いトマトを四つ買いました。全部で千三百円でした。メモを書いたので、ほしいものをぜんぶまちがえずに買えました。',
        id: 'Sebelum pergi ke kasir, saya memeriksa catatan sekali lagi. Saya lupa membeli tomat. Saya buru-buru kembali ke bagian sayur dan membeli empat buah tomat merah. Semuanya berjumlah 1.300 yen. Karena menulis catatan, saya bisa membeli semua yang diinginkan tanpa salah.',
      },
    ],
    questions: [
      {
        questionJp: '家にすでにあるものは何ですか。',
        questionId: 'Bahan apa yang sudah ada di rumah?',
        options: [
          'とりにくとレタス',
          'にんじんとたまねぎ',
          'トマトとしょうゆ',
          'お米とたまご',
        ],
        optionsId: [
          'Daging ayam dan selada',
          'Wortel dan bawang bombai',
          'Tomat dan kecap asin',
          'Beras dan telur',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 disebutkan 「家のれいぞうこにお米とたまごはもうあります」 (di kulkas rumah sudah ada beras dan telur).',
      },
      {
        questionJp: 'どうして小さいしょうゆも一本買いましたか。',
        questionId: 'Mengapa ia juga membeli satu botol kecil kecap asin?',
        options: [
          'しょうゆがとても安かったからです。',
          '家にしょうゆがすこししか残っていなかったからです。',
          'サラダにしょうゆをたくさん使うからです。',
          '友だちにたのまれたからです。',
        ],
        optionsId: [
          'Karena kecap asin sangat murah.',
          'Karena kecap asin di rumah hanya tersisa sedikit.',
          'Karena menggunakan banyak kecap asin untuk salad.',
          'Karena diminta oleh teman.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「しょうゆもすこししか残っていなかったので、小さいしょうゆも一本買いました」.',
      },
      {
        questionJp: 'レジへ行くまえに、買うのをわすれていたものは何ですか。',
        questionId: 'Apa yang sempat lupa dibeli sebelum pergi ke kasir?',
        options: [
          'にんじん二本',
          'とりにく一パック',
          '赤いトマト四つ',
          'たまねぎ三個',
        ],
        optionsId: [
          'Dua buah wortel',
          'Satu pak daging ayam',
          'Empat buah tomat merah',
          'Tiga buah bawang bombai',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 dijelaskan 「トマトを買うのをわすれていました。いそいでやさいうりばにもどって、赤いトマトを四つ買いました」.',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 5. Perbandingan Rasa Makanan (Pedas, Manis, Enak) di Dua Restoran Berbeda
  // =========================================================================
  {
    title: 'Perbandingan Rasa di Dua Restoran Kari',
    titleJp: '二つのカレーレストランの味',
    paragraphs: [
      {
        jp: 'わたしの町にはゆうめいなカレーレストランが二つあります。一つめは駅のまえにある「太陽」というお店です。二つめは公園のとなりにある「みどり」というお店です。わたしはどちらも好きなので、よく友だちと行きます。でも、二つのお店のカレーは味がぜんぜんちがいます。',
        id: 'Di kota saya ada dua restoran kari yang terkenal. Yang pertama adalah restoran bernama "Taiyou" di depan stasiun. Yang kedua adalah restoran bernama "Midori" di sebelah taman. Karena saya menyukai keduanya, saya sering pergi bersama teman. Namun, rasa kari di kedua restoran itu sama sekali berbeda.',
      },
      {
        jp: '「太陽」のカレーはとてもからいです。赤いソースがたくさん入っていて、食べると体があつくなります。からい食べものが好きな人には、とても人気があります。ねだんは一さら八百円で、ごはんの量が多いです。わたしはつめたい水を飲みながら食べます。',
        id: 'Kari di "Taiyou" sangat pedas. Di dalamnya terdapat banyak saus merah, sehingga saat dimakan tubuh menjadi hangat. Restoran ini sangat populer bagi orang yang menyukai makanan pedas. Harganya 800 yen per piring dengan porsi nasi yang banyak. Saya memakannya sambil minum air dingin.',
      },
      {
        jp: 'いっぽう、「みどり」のカレーはすこし甘くてやさしい味です。たまねぎやりんごがたくさん入っているそうです。子どもやからいものがにがてな人でもおいしく食べられます。ねだんは九百円で「太陽」よりすこし高いですが、サラダがついています。わたしはつかれた日は甘い「みどり」のカレーを食べたくなります。',
        id: 'Sementara itu, kari di "Midori" rasanya sedikit manis dan lembut. Katanya di dalamnya terdapat banyak bawang bombai dan apel. Anak-anak maupun orang yang kurang tahan pedas pun bisa memakannya dengan nikmat. Harganya 900 yen, sedikit lebih mahal daripada "Taiyou", tetapi sudah termasuk salad. Pada hari saat saya lelah, saya jadi ingin makan kari manis di "Midori".',
      },
    ],
    questions: [
      {
        questionJp: '「太陽」のカレーはどんな味ですか。',
        questionId: 'Seperti apa rasa kari di restoran "Taiyou"?',
        options: [
          'すこし甘くてやさしい味です。',
          'とてもからくて、食べると体があつくなります。',
          'りんごの味がして子どもに人気があります。',
          'つめたくてあまりからくありません。',
        ],
        optionsId: [
          'Sedikit manis dan rasanya lembut.',
          'Sangat pedas, dan saat dimakan tubuh menjadi hangat.',
          'Terasa apel dan populer di kalangan anak-anak.',
          'Dingin dan tidak terlalu pedas.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「「太陽」のカレーはとてもからいです。赤いソースがたくさん入っていて、食べると体があつくなります」.',
      },
      {
        questionJp: '二つのレストランのねだんについて、正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar mengenai harga di kedua restoran?',
        options: [
          '「みどり」は九百円で、「太陽」より百円高いです。',
          '「太陽」は九百円で、「みどり」より高いです。',
          '二つのお店はどちらも八百円です。',
          '「みどり」は八百円で、サラダはついていません。',
        ],
        optionsId: [
          '"Midori" 900 yen, lebih mahal 100 yen dari "Taiyou".',
          '"Taiyou" 900 yen, lebih mahal dari "Midori".',
          'Kedua restoran sama-sama 800 yen.',
          '"Midori" 800 yen dan tidak termasuk salad.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 disebutkan "Taiyou" seharga 800 yen, sedangkan di paragraf 3 disebutkan "Midori" seharga 900 yen (lebih mahal 100 yen daripada "Taiyou").',
      },
      {
        questionJp: 'わたしはどんな日に「みどり」のカレーを食べたくなりますか。',
        questionId: 'Pada hari seperti apa "saya" ingin makan kari di "Midori"?',
        options: [
          'とても寒い日です。',
          '友だちと会う日です。',
          'おなかがとてもすいた日です。',
          'つかれた日です。',
        ],
        optionsId: [
          'Pada hari yang sangat dingin.',
          'Pada hari bertemu teman.',
          'Pada hari saat perut sangat lapar.',
          'Pada hari saat lelah.',
        ],
        answerIdx: 3,
        exp: 'Di kalimat terakhir paragraf 3 tertulis 「わたしはつかれた日は甘い「みどり」のカレーを食べたくなります」.',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 6. Kebiasaan Minum Kopi atau Teh Hijau Setiap Pagi Sebelum Bekerja
  // =========================================================================
  {
    title: 'Kopi dan Teh Hijau Sebelum Bekerja',
    titleJp: '仕事のまえのコーヒーと緑茶',
    paragraphs: [
      {
        jp: 'わたしはまいあさ六時半に起きます。会社へ行くまえに、かならずあたたかい飲みものを飲みます。平日の朝はいつもブラックコーヒーを飲みます。さとうもぎゅうにゅうも入れません。あついコーヒーを飲むと、目がさめて仕事をがんばる気持ちが出ます。',
        id: 'Saya setiap pagi bangun pukul setengah tujuh. Sebelum pergi ke kantor, saya pasti minum minuman hangat. Pada pagi hari kerja, saya selalu minum kopi hitam. Saya tidak memasukkan gula maupun susu. Saat minum kopi panas, mata menjadi segar dan muncul semangat untuk bekerja.',
      },
      {
        jp: 'コーヒーは家のコーヒーメーカーで入れます。だいたい七時ごろにパンといっしょに飲みます。でも、会社に着いてからはあまりコーヒーを飲みません。会社ではデスクのうえにいつも日本の緑茶をおいています。仕事をしているとき、あたたかい緑茶を飲むと気持ちがしずかになります。',
        id: 'Kopi saya seduh dengan mesin pembuat kopi di rumah. Kira-kira pukul tujuh saya meminumnya bersama roti. Namun, setelah sampai di kantor saya tidak terlalu sering minum kopi. Di kantor, saya selalu menaruh teh hijau Jepang di atas meja. Saat bekerja, minum teh hijau hangat membuat perasaan menjadi tenang.',
      },
      {
        jp: '休みの日の朝は、時間があるのでゆっくり緑茶を入れます。きのうも新しいお茶の葉を買いました。いいにおいがして、すこしにがいですがおいしいです。夜はねむれなくなるので、六時からはコーヒーを飲みません。朝の一ぱいの飲みものは、わたしのまいにちの楽しみです。',
        id: 'Pada pagi hari libur, karena punya waktu luang saya menyeduh teh hijau dengan santai. Kemarin juga saya membeli daun teh yang baru. Aromanya harum, sedikit pahit tetapi enak. Karena malam hari bisa membuat tidak bisa tidur, sejak pukul enam saya tidak minum kopi. Secangkir minuman di pagi hari adalah kesenangan saya setiap hari.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは平日の朝、どんなコーヒーを飲みますか。',
        questionId: 'Kopi seperti apa yang diminum "saya" pada pagi hari kerja?',
        options: [
          'さとうとぎゅうにゅうをたくさん入れたコーヒー',
          'つめたいアイスコーヒー',
          'さとうもぎゅうにゅうも入れないあついブラックコーヒー',
          'ぎゅうにゅうだけを入れた甘いコーヒー',
        ],
        optionsId: [
          'Kopi dengan banyak gula dan susu',
          'Es kopi dingin',
          'Kopi hitam panas tanpa gula maupun susu',
          'Kopi manis yang hanya ditambah susu',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 disebutkan 「平日の朝はいつもブラックコーヒーを飲みます。さとうもぎゅうにゅうも入れません。あついコーヒーを飲むと...」.',
      },
      {
        questionJp: '会社で仕事をしているとき、どうして緑茶を飲みますか。',
        questionId: 'Mengapa ia minum teh hijau saat bekerja di kantor?',
        options: [
          '会社にコーヒーがないからです。',
          '緑茶がただだからです。',
          'おなかがすかなくなるからです。',
          '気持ちがしずかになるからです。',
        ],
        optionsId: [
          'Karena di kantor tidak ada kopi.',
          'Karena teh hijau gratis.',
          'Karena membuat tidak lapar.',
          'Karena perasaan menjadi tenang.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「仕事をしているとき、あたたかい緑茶を飲むと気持ちがしずかになります」.',
      },
      {
        questionJp: 'わたしはどうして夜の六時からコーヒーを飲みませんか。',
        questionId: 'Mengapa "saya" tidak minum kopi mulai pukul enam malam?',
        options: [
          '夜ねむれなくなるからです。',
          '夜はコーヒーがきらいだからです。',
          '夜のほうが緑茶が安いからです。',
          'いしゃにとめられているからです。',
        ],
        optionsId: [
          'Karena pada malam hari jadi tidak bisa tidur.',
          'Karena tidak suka kopi di malam hari.',
          'Karena teh hijau lebih murah pada malam hari.',
          'Karena dilarang oleh dokter.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 disebutkan 「夜はねむれなくなるので、六時からはコーヒーを飲みません」.',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 7. Memesan Makanan dan Minuman di Kafe Menggunakan Bahasa Jepang
  // =========================================================================
  {
    title: 'Memesan di Kafe dengan Bahasa Jepang',
    titleJp: 'カフェで日本語でちゅうもんしました',
    paragraphs: [
      {
        jp: '今日のごご、わたしははじめて一人で日本のカフェへ行きました。日本語のクラスでちゅうもんのしかたをならったので、つかってみたいと思いました。お店の中はおんがくがながれていて、とてもおしゃれでした。わたしはカウンターのまえに立って、メニューを見ました。すこしきんちょうしましたが、がんばりました。',
        id: 'Sore ini, saya pergi ke kafe Jepang sendirian untuk pertama kalinya. Karena saya sudah belajar cara memesan di kelas bahasa Jepang, saya ingin mencobanya. Di dalam toko terdengar alunan musik dan suasananya sangat keren. Saya berdiri di depan konter dan melihat menu. Saya sedikit gugup, tetapi saya berusaha keras.',
      },
      {
        jp: 'お店の人が「いらっしゃいませ。ごちゅうもんをどうぞ」と言いました。わたしは「すみません、たまごサンドとアイスティーを一つずつください」と言いました。すると、お店の人は「サイズはどうしますか」と聞きました。わたしは「Mサイズをおねがいします」とはっきり答えました。ちゃんとつうじたので、ほっとしました。',
        id: 'Pelayan toko berkata, "Selamat datang. Silakan pesanannya." Saya berkata, "Permisi, tolong masing-masing satu roti lapis telur dan es teh." Lalu pelayan bertanya, "Ukurannya mau bagaimana?" Saya menjawab dengan jelas, "Tolong ukuran M." Karena ucapan saya dimengerti dengan baik, saya merasa lega.',
      },
      {
        jp: 'そのあと、お店の人は「こちらでおめしあがりですか」と聞きました。わたしは「はい、ここで食べます」と言いました。六百八十円をはらって、まどのちかくのせきにすわりました。たまごサンドはパンがやわらかくて、とてもおいしかったです。日本語でじょうずにちゅうもんできたので、とてもじしんがつきました。',
        id: 'Setelah itu, pelayan bertanya, "Apakah akan dinikmati di sini?" Saya menjawab, "Ya, saya makan di sini." Saya membayar 680 yen lalu duduk di kursi dekat jendela. Roti lapis telurnya bertekstur lembut dan sangat enak. Karena bisa memesan dengan baik dalam bahasa Jepang, saya menjadi sangat percaya diri.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして一人で日本のカフェへ行きましたか。',
        questionId: 'Mengapa "saya" pergi ke kafe Jepang sendirian?',
        options: [
          'クラスでならったちゅうもんのしかたをつかってみたいと思ったからです。',
          '友だちが来られなくなったからです。',
          'カフェでアルバイトをしたかったからです。',
          'たまごサンドが半額だったからです。',
        ],
        optionsId: [
          'Karena ingin mencoba cara memesan yang sudah dipelajari di kelas.',
          'Karena temannya tidak bisa datang.',
          'Karena ingin bekerja paruh waktu di kafe.',
          'Karena roti lapis telurnya setengah harga.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis 「日本語のクラスでちゅうもんのしかたをならったので、つかってみたいと思いました」.',
      },
      {
        questionJp: 'わたしはカフェで何をちゅうもんしましたか。',
        questionId: 'Apa yang dipesan oleh "saya" di kafe?',
        options: [
          'チーズサンドとあついコーヒーのSサイズ',
          'たまごサンドとアイスティーのMサイズ',
          'いちごケーキとオレンジジュースのLサイズ',
          'たまごサンドとあたたかいお茶のMサイズ',
        ],
        optionsId: [
          'Roti lapis keju dan kopi panas ukuran S',
          'Roti lapis telur dan es teh ukuran M',
          'Kue stroberi dan jus jeruk ukuran L',
          'Roti lapis telur dan teh hangat ukuran M',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 disebutkan ia memesan 「たまごサンドとアイスティーを一つずつください」 dan memilih 「Mサイズをおねがいします」.',
      },
      {
        questionJp: 'わたしはどこでたまごサンドを食べましたか。',
        questionId: 'Di mana "saya" memakan roti lapis telur tersebut?',
        options: [
          '学校のきょうしつで食べました。',
          '駅のベンチで食べました。',
          'カフェのまどのちかくのせきで食べました。',
          '家に持って帰って食べました。',
        ],
        optionsId: [
          'Makan di ruang kelas sekolah.',
          'Makan di bangku stasiun.',
          'Makan di kursi dekat jendela kafe.',
          'Dibawa pulang dan dimakan di rumah.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis ia menjawab 「はい、ここで食べます」 lalu duduk di kursi dekat jendela (まどのちかくのせきにすわりました).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 8. Cerita tentang Buah-buahan dan Sayuran Kesukaan Sejak Kecil
  // =========================================================================
  {
    title: 'Buah dan Sayur Kesukaan Sejak Kecil',
    titleJp: '子どものころから好きなくだものとやさい',
    paragraphs: [
      {
        jp: 'わたしは子どものころから、くだものが大好きです。とくに赤いいちごと甘いみかんがいちばん好きです。冬になると、かぞくみんなでこたつに入って、みかんをよく食べました。母はまいにち食後にりんごやバナナを切ってくれました。くだものを食べると、かぜをひきにくいと母が言っていました。',
        id: 'Sejak kecil, saya sangat menyukai buah-buahan. Terutama stroberi merah dan jeruk manis yang paling saya sukai. Saat musim dingin tiba, seluruh keluarga masuk ke dalam kotatsu dan sering makan jeruk. Ibu setiap hari memotongkan apel atau pisang setelah makan. Ibu pernah berkata bahwa jika makan buah, kita tidak mudah masuk angin.',
      },
      {
        jp: 'でも、小さいころは、やさいがあまり好きではありませんでした。とくににんじんとピーマンがきらいでした。おさらの上にやさいがあると、いつも残していました。それで、母はよくやさいを小さく切って、カレーやスープに入れてくれました。そのおかげで、すこしずつ食べられるようになりました。',
        id: 'Namun, waktu kecil saya tidak terlalu suka sayuran. Terutama saya tidak suka wortel dan paprika hijau. Kalau ada sayur di atas piring, saya selalu menyisakannya. Karena itu, ibu sering memotong sayur kecil-kecil dan memasukkannya ke dalam kari atau sup. Berkat itu, saya perlahan-lahan mulai bisa memakannya.',
      },
      {
        jp: '今は大人になって、やさいも大好きになりました。まいにちの食事で、トマトやきゅうりのサラダをよく食べます。あたたかいやさいスープもとてもおいしいと思います。今はにんじんもピーマンもぜんぜん残しません。くだものとやさいをたくさん食べて、これからも元気でいたいです。',
        id: 'Sekarang setelah dewasa, saya juga menjadi sangat suka sayuran. Dalam makanan sehari-hari, saya sering makan salad tomat dan mentimun. Sup sayur hangat juga menurut saya sangat enak. Sekarang wortel maupun paprika hijau sama sekali tidak saya sisakan. Dengan makan banyak buah dan sayur, saya ingin tetap sehat seterusnya.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしが子どものころからいちばん好きなくだものは何ですか。',
        questionId: 'Buah apa yang paling disukai "saya" sejak kecil?',
        options: [
          'りんごとバナナ',
          'メロンとすいか',
          'ぶどうともも',
          'いちごとみかん',
        ],
        optionsId: [
          'Apel dan pisang',
          'Melon dan semangka',
          'Anggur dan persik',
          'Stroberi dan jeruk',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 disebutkan 「とくに赤いいちごと甘いみかんがいちばん好きです」.',
      },
      {
        questionJp: '母はどうやってわたしにやさいを食べさせましたか。',
        questionId: 'Bagaimana cara ibu membuat "saya" mau makan sayur?',
        options: [
          'やさいをそのまま生で出しました。',
          'やさいにさとうをたくさんかけました。',
          'やさいを小さく切って、カレーやスープに入れました。',
          'やさいのかわりにジュースを作りました。',
        ],
        optionsId: [
          'Menyajikan sayur mentah begitu saja.',
          'Menaburkan banyak gula pada sayur.',
          'Memotong sayur kecil-kecil lalu memasukkannya ke kari atau sup.',
          'Membuat jus sebagai pengganti sayur.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「母はよくやさいを小さく切って、カレーやスープに入れてくれました」.',
      },
      {
        questionJp: '今のわたしについて、正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang "saya" sekarang?',
        options: [
          '今もピーマンだけは食べられません。',
          'やさいも大好きになり、にんじんもピーマンも残しません。',
          'くだものはあまり食べなくなりました。',
          'まいにちカレーばかり食べています。',
        ],
        optionsId: [
          'Sekarang pun hanya paprika hijau yang tidak bisa dimakan.',
          'Menjadi sangat suka sayur, dan tidak menyisakan wortel maupun paprika hijau.',
          'Sudah jarang makan buah-buahan.',
          'Setiap hari hanya makan kari saja.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 dijelaskan 「今は大人になって、やさいも大好きになりました」「今はにんじんもピーマンもぜんぜん残しません」.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 9. Kunjungan ke Toko Roti Terkenal yang Selalu Ramai di Pagi Hari
  // =========================================================================
  {
    title: 'Toko Roti Terkenal di Pagi Hari',
    titleJp: '朝いつもにぎやかなパンや',
    paragraphs: [
      {
        jp: 'わたしの家のちかくに、「ほし」というゆうめいなパンやがあります。そのお店は朝七時にあきます。でも、七時まえからいつもおおぜいの人がならんでいます。テレビやざっしでもしょうかいされたので、遠くから来る人も多いです。先週の土曜日、わたしは早起きしてそこへ行きました。',
        id: 'Di dekat rumah saya ada toko roti terkenal bernama "Hoshi". Toko itu buka pukul tujuh pagi. Namun, bahkan sebelum pukul tujuh selalu ada banyak orang yang mengantre. Karena pernah diperkenalkan di TV dan majalah, banyak juga orang yang datang dari jauh. Sabtu lalu, saya bangun pagi-pagi dan pergi ke sana.',
      },
      {
        jp: '七時十分に着きましたが、まえに十五人ぐらいならんでいました。お店の中に入ると、やきたてのパンのいいにおいがしました。たなの上にはいろいろなパンがたくさんならんでいました。とくに人気なのは、外がかたくて中がやわらかいクリームパンです。そのほかに、カレーパンやチーズパンもありました。',
        id: 'Saya tiba pukul 07.10, tetapi di depan saya sudah ada sekitar lima belas orang yang mengantre. Begitu masuk ke dalam toko, tercium aroma harum roti yang baru dipanggang. Di atas rak tersusun banyak sekali aneka roti. Yang paling populer adalah roti krim yang renyah di luar dan lembut di dalam. Selain itu, ada juga roti kari dan roti keju.',
      },
      {
        jp: 'わたしはクリームパンを二つと、カレーパンを一つ買いました。クリームパンは一つ二百二十円で、カレーパンは二百五十円でした。家に帰って、まだあたたかいパンをかぞくといっしょに食べました。あたたかいクリームパンは甘くて、本当においしかったです。つぎの日曜日もまた早起きして買いに行きたいです。',
        id: 'Saya membeli dua roti krim dan satu roti kari. Roti krim harganya 220 yen per buah, sedangkan roti kari 250 yen. Sesampainya di rumah, saya memakan roti yang masih hangat bersama keluarga. Roti krim yang hangat rasanya manis dan benar-benar enak. Minggu depan juga saya ingin bangun pagi lagi untuk pergi membelinya.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして「ほし」には遠くから来る人も多いですか。',
        questionId: 'Mengapa banyak orang dari jauh datang ke toko roti "Hoshi"?',
        options: [
          '駅のすぐ中にあるからです。',
          'テレビやざっしでしょうかいされたからです。',
          'パンがぜんぶ百円だからです。',
          '夜おそくまであいているからです。',
        ],
        optionsId: [
          'Karena berada tepat di dalam stasiun.',
          'Karena pernah diperkenalkan di TV dan majalah.',
          'Karena semua rotinya seharga 100 yen.',
          'Karena buka sampai larut malam.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 disebutkan 「テレビやざっしでもしょうかいされたので、遠くから来る人も多いです」.',
      },
      {
        questionJp: 'このお店でとくに人気なパンはどれですか。',
        questionId: 'Roti manakah yang paling populer di toko ini?',
        options: [
          'チョコレートパン',
          'たまごサンド',
          'チーズパン',
          'クリームパン',
        ],
        optionsId: [
          'Roti cokelat',
          'Roti lapis telur',
          'Roti keju',
          'Roti krim',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「とくに人気なのは、外がかたくて中がやわらかいクリームパンです」.',
      },
      {
        questionJp: 'わたしはパンを全部でいくら買いましたか。',
        questionId: 'Berapa total uang yang dibayarkan "saya" untuk semua roti?',
        options: [
          '四百七十円です。',
          '六百六十円です。',
          '六百九十円です。',
          '七百二十円です。',
        ],
        optionsId: [
          '470 yen.',
          '660 yen.',
          '690 yen.',
          '720 yen.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 disebutkan ia membeli dua roti krim (220 yen × 2 = 440 yen) dan satu roti kari (250 yen), sehingga totalnya adalah 440 + 250 = 690 yen (六百九十円).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 10. Pengalaman Mencoba Sushi atau Takoyaki untuk Pertama Kalinya
  // =========================================================================
  {
    title: 'Pertama Kali Mencoba Takoyaki',
    titleJp: 'はじめてたこやきを食べました',
    paragraphs: [
      {
        jp: 'きのう、日本の友だちのゆうたさんと町をあるきました。駅のちかくにちいさなたこやきやがありました。わたしはたこやきを写真で見たことがありますが、まだ食べたことがありませんでした。ゆうたさんは「ここはすごくおいしいよ。食べてみよう」と言いました。わたしはわくわくしながらお店の前に立ちました。',
        id: 'Kemarin saya berjalan-jalan di kota bersama teman Jepang saya, Yuta. Di dekat stasiun ada sebuah kedai takoyaki kecil. Saya pernah melihat takoyaki di foto, tetapi belum pernah memakannya. Yuta berkata, "Di sini sangat enak lho. Ayo kita coba makan." Saya berdiri di depan kedai dengan hati berdebar gembira.',
      },
      {
        jp: 'お店のおじさんがまるいたこやきをじょうずにやいていました。やきたてのたこやきは六こで五百円でした。上に甘いソースとマヨネーズがかかっていて、とてもいいにおいがしました。ゆうたさんは「中はとてもあついから、気をつけて食べてね」と教えてくれました。わたしはすこしさましてから、一口食べました。',
        id: 'Paman pemilik kedai sedang memanggang takoyaki bulat dengan terampil. Takoyaki yang baru matang harganya 500 yen untuk enam buah. Di atasnya disiram saus manis dan mayones, aromanya sangat harum. Yuta memberi tahu saya, "Bagian dalamnya sangat panas, jadi makanlah dengan hati-hati ya." Saya mendinginkannya sebentar lalu memakan satu gigitan.',
      },
      {
        jp: '外はすこしかたくて、中はやわらかくてあつあつでした。中にちいさなたこが入っていて、とてもおいしかったです。わたしはすぐにたこやきが好きになりました。ゆうたさんと三こずつ食べて、つめたいお茶を飲みました。こんどはほかの日本の食べものもいろいろ食べてみたいです。',
        id: 'Bagian luarnya sedikit renyah, sedangkan bagian dalamnya lembut dan panas sekali. Di dalamnya ada potongan gurita kecil yang rasanya sangat lezat. Saya langsung jatuh cinta pada takoyaki. Saya dan Yuta makan masing-masing tiga buah lalu minum teh dingin. Lain kali saya ingin mencoba berbagai makanan Jepang lainnya juga.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはきのうまで、たこやきを食べたことがありましたか。',
        questionId: 'Apakah "saya" pernah makan takoyaki sebelum kemarin?',
        options: [
          'はい、何度も食べたことがあります。',
          'はい、一どだけ食べたことがあります。',
          'いいえ、写真で見ただけで食べたことがありませんでした。',
          'いいえ、名前も聞いたことがありませんでした。',
        ],
        optionsId: [
          'Ya, sudah makan berkali-kali.',
          'Ya, sudah pernah makan satu kali saja.',
          'Tidak, hanya pernah melihat di foto dan belum pernah makan.',
          'Tidak, bahkan namanya pun belum pernah dengar.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 disebutkan 「わたしはたこやきを写真で見たことがありますが、まだ食べたことがありませんでした」.',
      },
      {
        questionJp: 'ゆうたさんは食べるとき、どんなことに気をつけるように言いましたか。',
        questionId: 'Apa yang diingatkan Yuta agar diperhatikan saat makan?',
        options: [
          '中はとてもあついから、気をつけて食べるように言いました。',
          'ソースがとてもからいから、水を飲むように言いました。',
          'たこがかたいから、よくかむように言いました。',
          'つめたいから、早く食べるように言いました。',
        ],
        optionsId: [
          'Ia mengingatkan agar hati-hati karena bagian dalamnya sangat panas.',
          'Ia mengingatkan agar minum air karena sausnya sangat pedas.',
          'Ia mengingatkan agar mengunyah baik-baik karena guritanya keras.',
          'Ia mengingatkan agar makan cepat karena dingin.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「ゆうたさんは「中はとてもあついから、気をつけて食べてね」と教えてくれました」.',
      },
      {
        questionJp: 'わたしとゆうたさんはたこやきを何こずつ食べましたか。',
        questionId: 'Berapa buah takoyaki yang dimakan oleh "saya" dan Yuta masing-masing?',
        options: [
          '二こずつ食べました。',
          '三こずつ食べました。',
          '六こずつ食べました。',
          '四こずつ食べました。',
        ],
        optionsId: [
          'Makan masing-masing dua buah.',
          'Makan masing-masing tiga buah.',
          'Makan masing-masing enam buah.',
          'Makan masing-masing empat buah.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 disebutkan 「ゆうたさんと三こずつ食べて、つめたいお茶を飲みました」 (dari 6 buah yang dibeli, mereka makan masing-masing 3 buah).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 11. Membeli Kotak Bekal (Bento) dan Onigiri di Minimarket Dekat Kantor
  // =========================================================================
  {
    title: 'Membeli Bento dan Onigiri di Minimarket',
    titleJp: '会社のちかくのコンビニでおべんとう',
    paragraphs: [
      {
        jp: 'わたしの会社のとなりには大きいコンビニがあります。いそがしい日はレストランへ行く時間がないので、よくコンビニで昼ごはんを買います。十二時ごろになると、会社の人がたくさん来てレジがこみます。だから、わたしは朝、会社へ行くまえに買っておくこともあります。コンビニは二十四時間あいているのでとてもべんりです。',
        id: 'Di sebelah kantor saya ada minimarket yang besar. Pada hari yang sibuk karena tidak ada waktu pergi ke restoran, saya sering membeli makan siang di minimarket. Sekitar pukul dua belas, banyak pegawai kantor datang sehingga kasir menjadi penuh. Oleh karena itu, terkadang saya membelinya pagi-pagi sebelum pergi ke kantor. Minimarket sangat praktis karena buka 24 jam.',
      },
      {
        jp: '今日は昼休みにコンビニへ行きました。あたたかいおべんとうと、おにぎりを一つ選びました。おべんとうの中には、ごはん、やき魚、とりにく、それにたまごが入っています。おにぎりはさけの味が大好きなので、いつもさけを買います。それと、つめたい緑茶も一本買いました。',
        id: 'Hari ini saya pergi ke minimarket pada jam istirahat siang. Saya memilih satu kotak bekal hangat dan satu onigiri. Di dalam kotak bekal terdapat nasi, ikan bakar, daging ayam, serta telur. Karena saya sangat menyukai onigiri rasa salmon, saya selalu membeli rasa salmon. Selain itu, saya juga membeli satu botol teh hijau dingin.',
      },
      {
        jp: 'レジでてんいんさんが「おべんとうをあたためますか」と聞きました。わたしは「はい、おねがいします」と答えました。全部で七百二十円でした。会社のきゅうけいしつで、あたたかいおべんとうとおにぎりを食べました。安くて早くておいしいので、コンビニのおべんとうは本当にたすかります。',
        id: 'Di kasir, pegawai toko bertanya, "Apakah kotak bekalnya mau dihangatkan?" Saya menjawab, "Ya, tolong." Semuanya berjumlah 720 yen. Di ruang istirahat kantor, saya memakan kotak bekal hangat dan onigiri tersebut. Karena murah, cepat, dan enak, kotak bekal minimarket benar-benar sangat membantu.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして朝、会社へ行くまえにおべんとうを買うことがありますか。',
        questionId: 'Mengapa "saya" terkadang membeli bekal pagi hari sebelum ke kantor?',
        options: [
          '十二時ごろは会社の人がたくさん来てレジがこむからです。',
          '朝はおべんとうがやすくなるからです。',
          '昼休みはコンビニがしまっているからです。',
          '朝にさけのおにぎりしか売っていないからです。',
        ],
        optionsId: [
          'Karena sekitar pukul dua belas banyak pegawai datang dan kasir penuh.',
          'Karena di pagi hari harga bekal menjadi murah.',
          'Karena minimarket tutup pada jam istirahat siang.',
          'Karena pagi hari hanya dijual onigiri salmon.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 dijelaskan 「十二時ごろになると、会社の人がたくさん来てレジがこみます。だから、わたしは朝、会社へ行くまえに買っておくこともあります」.',
      },
      {
        questionJp: 'わたしはいつも何の味のおにぎりを買いますか。',
        questionId: 'Onigiri rasa apa yang selalu dibeli oleh "saya"?',
        options: [
          'うめぼしの味',
          'たまごの味',
          'とりにくの味',
          'さけの味',
        ],
        optionsId: [
          'Rasa umeboshi',
          'Rasa telur',
          'Rasa daging ayam',
          'Rasa salmon',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「おにぎりはさけの味が大好きなので、いつもさけを買います」.',
      },
      {
        questionJp: 'わたしは今日、どこで昼ごはんを食べましたか。',
        questionId: 'Di mana "saya" makan siang hari ini?',
        options: [
          'コンビニの中のせきで食べました。',
          '会社のきゅうけいしつで食べました。',
          'ちかくの公園のベンチで食べました。',
          'レストランで食べました。',
        ],
        optionsId: [
          'Makan di kursi dalam minimarket.',
          'Makan di ruang istirahat kantor.',
          'Makan di bangku taman dekat sana.',
          'Makan di restoran.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 disebutkan 「会社のきゅうけいしつで、あたたかいおべんとうとおにぎりを食べました」.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 12. Pengalaman Makan Es Krim dan Minuman Dingin di Festival Musim Panas
  // =========================================================================
  {
    title: 'Es Krim dan Minuman Dingin di Festival Musim Panas',
    titleJp: '夏まつりのアイスクリームと飲みもの',
    paragraphs: [
      {
        jp: '八月の土曜日に、町の大きな夏まつりがありました。夜になってもとてもあつかったです。わたしは妹といっしょにゆかたを着て出かけました。会場には赤いちょうちんがたくさんあって、とてもきれいでした。人がおおぜいいて、あちこちからたのしいおんがくが聞こえました。',
        id: 'Pada hari Sabtu di bulan Agustus, diadakan festival musim panas besar di kota. Meskipun sudah malam, udara tetap sangat panas. Saya pergi bersama adik perempuan saya dengan memakai yukata. Di lokasi acara terdapat banyak lampion merah dan sangat indah. Ada banyak sekali orang, dan dari mana-mana terdengar musik yang ceria.',
      },
      {
        jp: 'すこしあるくと、とてもあつくてのどがかわきました。そこで、わたしたちはつめたい飲みものを売っているお店へ行きました。わたしはつめたいラムネを飲みました。妹はいちごのかきごおりを買って、うれしそうに食べました。つめたいものを食べると、すこしすずしくなりました。',
        id: 'Setelah berjalan sebentar, terasa sangat panas dan tenggorokan menjadi haus. Oleh karena itu, kami pergi ke kios yang menjual minuman dingin. Saya minum ramune dingin. Adik perempuan saya membeli es serut stroberi dan memakannya dengan gembira. Saat makan sesuatu yang dingin, tubuh menjadi sedikit lebih sejuk.',
      },
      {
        jp: '八時からきれいなはなびがはじまりました。はなびを見るまえに、わたしはまっちゃのアイスクリームも買いました。妹はバニラのアイスクリームを選びました。つめたいアイスクリームを食べながら、夜空の大きなはなびを見ました。とてもおいしい夏まつりの夜になりました。',
        id: 'Mulai pukul delapan, kembang api yang indah dimulai. Sebelum melihat kembang api, saya juga membeli es krim matcha. Adik perempuan saya memilih es krim vanila. Sambil makan es krim dingin, kami menonton kembang api besar di langit malam. Malam itu menjadi malam festival musim panas yang sangat nikmat.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしと妹は夏まつりへ何をして出かけましたか。',
        questionId: 'Apa yang dipakai "saya" dan adik perempuan saat pergi ke festival musim panas?',
        options: [
          'コートを着て出かけました。',
          '学校のせいふくを着て出かけました。',
          'ぼうしをかぶって出かけました。',
          'ゆかたを着て出かけました。',
        ],
        optionsId: [
          'Pergi dengan memakai mantel.',
          'Pergi dengan memakai seragam sekolah.',
          'Pergi dengan memakai topi.',
          'Pergi dengan memakai yukata.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 disebutkan 「わたしは妹といっしょにゆかたを着て出かけました」.',
      },
      {
        questionJp: 'のどがかわいたとき、妹は何を買いましたか。',
        questionId: 'Apa yang dibeli adik perempuan saat merasa panas dan haus?',
        options: [
          'つめたいラムネ',
          'いちごのかきごおり',
          'あついお茶',
          'オレンジジュース',
        ],
        optionsId: [
          'Ramune dingin',
          'Es serut stroberi',
          'Teh panas',
          'Jus jeruk',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「わたしはつめたいラムネを飲みました。妹はいちごのかきごおりを買って、うれしそうに食べました」.',
      },
      {
        questionJp: 'はなびを見るまえに、わたしと妹はどのアイスクリームを選びましたか。',
        questionId: 'Es krim rasa apa yang dipilih "saya" dan adik perempuan sebelum menonton kembang api?',
        options: [
          'わたしはまっちゃで、妹はバニラです。',
          'わたしはバニラで、妹はまっちゃです。',
          '二人ともいちごのアイスクリームです。',
          'わたしはチョコレートで、妹はバニラです。',
        ],
        optionsId: [
          'Saya matcha, adik perempuan vanila.',
          'Saya vanila, adik perempuan matcha.',
          'Keduanya es krim stroberi.',
          'Saya cokelat, adik perempuan vanila.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 dijelaskan 「わたしはまっちゃのアイスクリームも買いました。妹はバニラのアイスクリームを選びました」.',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // 13. Belajar Membuat Sup Miso dan Telur Dadar Gulung (Tamagoyaki) dari Teman Jepang
  // =========================================================================
  {
    title: 'Belajar Membuat Sup Miso dan Tamagoyaki',
    titleJp: 'みそしるとたまごやきをならいました',
    paragraphs: [
      {
        jp: 'わたしは日本料理が大好きなので、自分で作れるようになりたいと思いました。きのうの夕方、日本の友だちのはるかさんがわたしの家へ来てくれました。はるかさんは料理がとてもじょうずです。今日は日本の朝ごはんでよく食べるみそしるとたまごやきを教えてもらいます。だいどころにざいりょうをぜんぶならべました。',
        id: 'Karena sangat suka masakan Jepang, saya ingin bisa membuatnya sendiri. Kemarin sore, teman Jepang saya, Haruka, datang ke rumah saya. Haruka sangat pandai memasak. Hari ini saya diajari membuat sup miso dan tamagoyaki yang sering dimakan saat sarapan Jepang. Kami menyusun semua bahan di dapur.',
      },
      {
        jp: 'はじめに、みそしるを作りました。おなべに水とだしを入れて、とうふとわかめを切って入れました。はるかさんは「みそを入れるときは、火をよわくしたほうがおいしいよ」と教えてくれました。つぎに、たまごやきを作りました。たまごを三つわって、さとうとしょうゆをすこし入れてよくまぜました。',
        id: 'Pertama-tama, kami membuat sup miso. Kami memasukkan air dan kaldu dashi ke panci, lalu memotong dan memasukkan tahu serta rumput laut wakame. Haruka memberi tahu, "Saat memasukkan miso, lebih enak kalau apinya dikecilkan lho." Selanjutnya, kami membuat tamagoyaki. Kami memecahkan tiga butir telur, memasukkan sedikit gula dan kecap asin, lalu mengocoknya dengan baik.',
      },
      {
        jp: 'たまごをきれいにまくのは、すこしむずかしかったです。一かいめはすこしやぶれてしまいましたが、二かいめは上手にできました。できあがったみそしるとたまごやきを、あたたかいごはんといっしょに食べました。たまごやきはすこし甘くてやわらかく、みそしるもいい味でした。はるかさんに教えてもらって本当によかったです。',
        id: 'Menggulung telur dengan rapi terasa sedikit sulit. Percobaan pertama agak sobek, tetapi percobaan kedua berhasil dengan baik. Kami memakan sup miso dan tamagoyaki yang sudah jadi bersama nasi hangat. Tamagoyakinya sedikit manis dan lembut, sup misonya juga terasa enak. Saya benar-benar bersyukur sudah diajari oleh Haruka.',
      },
    ],
    questions: [
      {
        questionJp: 'みそしるにみそを入れるとき、はるかさんは何と言いましたか。',
        questionId: 'Apa yang dikatakan Haruka saat memasukkan miso ke dalam sup miso?',
        options: [
          '水をたくさん入れたほうがいいと言いました。',
          '火をとてもつよくしたほうがいいと言いました。',
          '火をよわくしたほうがおいしいと言いました。',
          'とうふは入れないほうがおいしいと言いました。',
        ],
        optionsId: [
          'Lebih baik memasukkan banyak air.',
          'Lebih baik membesarkan api sekencangnya.',
          'Lebih enak jika apinya dikecilkan.',
          'Lebih enak jika tidak memasukkan tahu.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「はるかさんは「みそを入れるときは、火をよわくしたほうがおいしいよ」と教えてくれました」.',
      },
      {
        questionJp: 'たまごやきを作るとき、たまごに何を入れましたか。',
        questionId: 'Apa yang dimasukkan ke dalam telur saat membuat tamagoyaki?',
        options: [
          'さとうとしょうゆをすこし入れました。',
          'みそとわかめを入れました。',
          'しおとぎゅうにゅうをたくさん入れました。',
          'とうがらしとソースを入れました。',
        ],
        optionsId: [
          'Memasukkan sedikit gula dan kecap asin.',
          'Memasukkan miso dan rumput laut wakame.',
          'Memasukkan banyak garam dan susu.',
          'Memasukkan cabai dan saus.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 dijelaskan 「たまごを三つわって、さとうとしょうゆをすこし入れてよくまぜました」.',
      },
      {
        questionJp: 'わたしがたまごやきを作ったとき、どうでしたか。',
        questionId: 'Bagaimana hasilnya ketika "saya" membuat tamagoyaki?',
        options: [
          '一かいめからとてもかんたんでした。',
          '二かいともやぶれて食べられませんでした。',
          'からすぎて食べられませんでした。',
          '一かいめはすこしやぶれましたが、二かいめは上手にできました。',
        ],
        optionsId: [
          'Sejak percobaan pertama sangat mudah.',
          'Kedua percobaan sobek dan tidak bisa dimakan.',
          'Terlalu pedas sehingga tidak bisa dimakan.',
          'Percobaan pertama agak sobek, tetapi percobaan kedua berhasil dengan baik.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 disebutkan 「一かいめはすこしやぶれてしまいましたが、二かいめは上手にできました」.',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // 14. Memilih Menu Restoran Keluarga yang Cocok untuk Anak-anak dan Orang Tua
  // =========================================================================
  {
    title: 'Memilih Menu di Restoran Keluarga',
    titleJp: 'ファミリーレストランでメニューを選びます',
    paragraphs: [
      {
        jp: '日曜日の昼、かぞく五人でファミリーレストランへ行きました。父、母、わたし、五さいの弟、それにおばあさんの五人です。ファミリーレストランはメニューがたくさんあるので、みんなが好きなものを食べられます。せきが広くて、ちいさい子ども用のいすもあります。だから、かぞくでよく行きます。',
        id: 'Pada Minggu siang, kami berlima sekeluarga pergi ke restoran keluarga. Lima orang itu adalah ayah, ibu, saya, adik laki-laki berumur lima tahun, serta nenek. Karena restoran keluarga memiliki banyak menu, semua orang bisa makan makanan yang mereka sukai. Kursinya luas dan ada kursi khusus untuk anak kecil juga. Oleh karena itu, kami sekeluarga sering pergi ke sana.',
      },
      {
        jp: 'メニューを見ながら、みんなで何を食べるか決めました。弟は子ども用のプレートを選びました。ちいさいハンバーグ、たまご、ポテト、それにオレンジジュースがついています。おばあさんはやわらかくてあたたかいものが好きなので、うどんをたのみました。父と母は魚とやさいの日本料理のセットにしました。',
        id: 'Sambil melihat menu, kami semua memutuskan akan makan apa. Adik laki-laki memilih piring menu anak. Di dalamnya sudah termasuk hamburg kecil, telur, kentang goreng, serta jus jeruk. Karena nenek menyukai makanan yang lembut dan hangat, beliau memesan udon. Ayah dan ibu memilih paket set masakan Jepang berisi ikan dan sayur.',
      },
      {
        jp: 'わたしはトマトソースのパスタとサラダをたのみました。このお店にはドリンクバーもあるので、好きな飲みものを何ばいでも飲めます。弟はジュースを飲み、おばあさんはあたたかいお茶を飲みました。かぞくみんなが自分の好きな料理をおいしく食べられました。つぎの休みもまたみんなで来たいです。',
        id: 'Saya memesan pasta saus tomat dan salad. Karena di restoran ini ada drink bar juga, kami bisa minum minuman kesukaan berapa gelas pun. Adik laki-laki minum jus, sedangkan nenek minum teh hangat. Seluruh keluarga bisa menyantap hidangan kesukaan masing-masing dengan nikmat. Pada hari libur berikutnya pun kami ingin datang bersama lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてかぞくでよくファミリーレストランへ行きますか。',
        questionId: 'Mengapa keluarga mereka sering pergi ke restoran keluarga?',
        options: [
          '家のすぐとなりにあるからです。',
          'メニューが多く、せきが広くて子ども用のいすもあるからです。',
          '日本料理しかないので選びやすいからです。',
          '日曜日は子どもがただになるからです。',
        ],
        optionsId: [
          'Karena terletak tepat di sebelah rumah.',
          'Karena menunya banyak, kursinya luas, dan ada kursi anak juga.',
          'Karena hanya ada masakan Jepang sehingga mudah dipilih.',
          'Karena hari Minggu anak-anak gratis.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 dijelaskan 「メニューがたくさんあるので、みんなが好きなものを食べられます。せきが広くて、ちいさい子ども用のいすもあります。だから、かぞくでよく行きます」.',
      },
      {
        questionJp: 'おばあさんはどうしてうどんをたのみましたか。',
        questionId: 'Mengapa nenek memesan udon?',
        options: [
          'うどんがいちばん安いからです。',
          'ハンバーグがきらいだからです。',
          'やわらかくてあたたかいものが好きだからです。',
          'つめたい飲みものといっしょに食べたいからです。',
        ],
        optionsId: [
          'Karena udon paling murah.',
          'Karena tidak suka hamburg.',
          'Karena menyukai makanan yang lembut dan hangat.',
          'Karena ingin memakannya bersama minuman dingin.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「おばあさんはやわらかくてあたたかいものが好きなので、うどんをたのみました」.',
      },
      {
        questionJp: '父と母は何をたのみましたか。',
        questionId: 'Apa yang dipesan oleh ayah dan ibu?',
        options: [
          '魚とやさいの日本料理のセット',
          'トマトソースのパスタとサラダ',
          'ちいさいハンバーグとポテト',
          'あたたかいうどんとたまご',
        ],
        optionsId: [
          'Paket set masakan Jepang berisi ikan dan sayur',
          'Pasta saus tomat dan salad',
          'Hamburg kecil dan kentang goreng',
          'Udon hangat dan telur',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 disebutkan 「父と母は魚とやさいの日本料理のセットにしました」.',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 15. Perbedaan Makanan Favorit di Musim Panas (Mi Dingin) dan Musim Dingin (Sup Hangat/Nabe)
  // =========================================================================
  {
    title: 'Makanan Favorit Musim Panas dan Musim Dingin',
    titleJp: '夏と冬の好きな食べもの',
    paragraphs: [
      {
        jp: '日本には四つのきせつがあって、きせつによって食べたいものが変わります。わたしも夏と冬で、好きな食べものがぜんぜんちがいます。夏はとてもあついので、あついスープや重い料理はあまり食べたくありません。つめたくてさっぱりした食べものがいちばんおいしいです。家でもつめたい料理をよく作ります。',
        id: 'Jepang memiliki empat musim, dan makanan yang ingin dimakan berubah sesuai musimnya. Makanan kesukaan saya di musim panas dan musim dingin pun sama sekali berbeda. Karena musim panas sangat terik, saya tidak terlalu ingin makan sup panas atau makanan berat. Makanan yang dingin dan menyegarkan adalah yang paling enak. Di rumah pun saya sering membuat hidangan dingin.',
      },
      {
        jp: '夏にいちばん好きなのは、つめたいそうめんとひやしちゅうかです。そうめんは細い白いめんで、つめたいつゆにつけて食べます。きゅうりやトマト、たまごをのせると、見た目もきれいです。食後にれいぞうこでひやした甘いすいかを食べるのも大好きです。つめたいめんを食べると、あつい夏でも元気が出ます。',
        id: 'Yang paling saya sukai di musim panas adalah somen dingin dan hiyashi chuka. Somen adalah mi putih tipis yang dimakan dengan dicelupkan ke saus dingin. Jika diberi mentimun, tomat, dan telur di atasnya, tampilannya pun cantik. Setelah makan, saya juga sangat suka makan semangka manis yang didinginkan di kulkas. Saat makan mi dingin, bahkan di musim panas yang terik saya tetap bersemangat.',
      },
      {
        jp: 'でも、冬はとても寒いので、あたたかいなべ料理がいちばん好きです。大きなおなべに、はくさい、ねぎ、とうふ、それにとりにくや魚をたくさん入れます。かぞくや友だちと一つのなべをかこんで食べると、体も心もあたたかくなります。なべのあとで、のこったスープにごはんやうどんを入れて食べるのもおいしいです。きせつの料理を楽しむことは、日本での生活の大きな楽しみです。',
        id: 'Namun, karena musim dingin sangat dingin, saya paling menyukai masakan hotpot nabe yang hangat. Di dalam panci besar, kami memasukkan banyak sawi putih, daun bawang, tahu, serta daging ayam atau ikan. Saat makan mengelilingi satu panci bersama keluarga atau teman, tubuh maupun hati menjadi hangat. Setelah nabe, memasukkan nasi atau udon ke dalam sisa kuah untuk dimakan juga sangat enak. Menikmati masakan musiman adalah kesenangan besar dalam kehidupan di Jepang.',
      },
    ],
    questions: [
      {
        questionJp: '夏にわたしが一番好きな食べものは何ですか。',
        questionId: 'Apa makanan yang paling disukai "saya" pada musim panas?',
        options: [
          'つめたいそうめんとひやしちゅうか',
          'あたたかいなべ料理とみそしる',
          'からいカレーとあついラーメン',
          'やき魚とあたたかいごはん',
        ],
        optionsId: [
          'Somen dingin dan hiyashi chuka',
          'Masakan nabe hangat dan sup miso',
          'Kari pedas dan ramen panas',
          'Ikan bakar dan nasi hangat',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 disebutkan jelas 「夏にいちばん好きなのは、つめたいそうめんとひやしちゅうかです」.',
      },
      {
        questionJp: '冬のなべ料理には、どんなものを入れますか。',
        questionId: 'Bahan apa saja yang dimasukkan ke dalam masakan nabe musim dingin?',
        options: [
          'すいかときゅうりとトマト',
          'パンとたまごとチーズ',
          'いちごとバナナとぎゅうにゅう',
          'はくさい、ねぎ、とうふ、とりにくや魚',
        ],
        optionsId: [
          'Semangka, mentimun, dan tomat',
          'Roti, telur, dan keju',
          'Stroberi, pisang, dan susu',
          'Sawi putih, daun bawang, tahu, daging ayam atau ikan',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「大きなおなべに、はくさい、ねぎ、とうふ、それにとりにくや魚をたくさん入れます」.',
      },
      {
        questionJp: 'なべを食べたあと、のこったスープをどうしますか。',
        questionId: 'Apa yang dilakukan pada sisa kuah setelah makan nabe?',
        options: [
          'つめたくして飲みます。',
          'そのままぜんぶすてます。',
          'ごはんやうどんを入れて食べます。',
          'つぎの日の朝ごはんにパンと食べます。',
        ],
        optionsId: [
          'Didinginkan lalu diminum.',
          'Langsung dibuang semuanya.',
          'Dimasukkan nasi atau udon lalu dimakan.',
          'Dimakan dengan roti untuk sarapan keesokan harinya.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 disebutkan 「なべのあとで、のこったスープにごはんやうどんを入れて食べるのもおいしいです」.',
      },
    ],
    level: 'easy',
  },
];
