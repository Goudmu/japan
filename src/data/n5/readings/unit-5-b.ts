import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_5_B: QuizReadingRaw[] = [
  // 1
  {
    title: 'Membandingkan Dua Kamar Apartemen Baru',
    titleJp: 'あたらしいアパートのへや',
    level: 'medium',
    paragraphs: [
      {
        jp: 'らいげつからだいがくのちかくにすみます。きのう、ふどうさんやのひとといっしょに、ふたつのアパートをみにいきました。ひとつめのへやは、えきからあるいてごふんのところにあります。でも、へやはあまりひろくなくて、まどもすこしちいさかったです。やちんはいっかげつろくまんえんでした。',
        id: 'Mulai bulan depan saya akan tinggal di dekat universitas. Kemarin, saya pergi melihat dua apartemen bersama petugas agen properti. Kamar pertama berada di tempat yang berjarak lima menit jalan kaki dari stasiun. Namun, kamarnya tidak terlalu luas dan jendelanya juga agak kecil. Biaya sewanya enam puluh ribu yen per bulan.',
      },
      {
        jp: 'ふたつめのへやは、えきからじゅうごふんかかりますが、とてもしずかでした。へやがひろくて、あたらしいテーブルといす、おおきいほんだながありました。まどからみどりのこうえんがみえて、ひかりもたくさんはいります。やちんはひとつめのへやよりごせんえんやすくて、ごまんごせんえんです。へやのそとにじてんしゃをおくばしょもありました。',
        id: 'Kamar kedua memerlukan waktu lima belas menit dari stasiun, tetapi sangat tenang. Kamarnya luas, serta ada meja dan kursi baru dan rak buku besar. Dari jendela terlihat taman yang hijau, dan cahaya matahari juga banyak masuk. Biaya sewanya lima ribu yen lebih murah daripada kamar pertama, yaitu lima puluh lima ribu yen. Di luar kamar juga ada tempat untuk memarkir sepeda.',
      },
      {
        jp: 'わたしはじてんしゃをもっていますから、えきまでとおくてもだいじょうぶです。それに、へやでまいにちべんきょうしますから、あかるくてひろいへやのほうがいいとおもいました。ですから、ふたつめのアパートにきめました。らいしゅうのどようびに、かぞくににもつをおくってもらいます。あたらしいせいかつがとてもたのしみです。',
        id: 'Karena saya memiliki sepeda, tidak masalah meskipun jaraknya agak jauh ke stasiun. Selain itu, karena saya belajar setiap hari di kamar, saya berpikir kamar yang terang dan luas lebih baik. Oleh karena itu, saya memutuskan memilih apartemen kedua. Hari Sabtu minggu depan, saya akan meminta keluarga mengirimkan barang-barang saya. Saya sangat menantikan kehidupan baru ini.',
      },
    ],
    questions: [
      {
        questionJp: 'ふたつめのへやはやちんがいくらですか。',
        questionId: 'Berapa biaya sewa kamar kedua?',
        options: [
          'ごまんごせんえんです',
          'ろくまんえんです',
          'ろくまんごせんえんです',
          'ごまんえんです',
        ],
        optionsId: [
          '55.000 yen',
          '60.000 yen',
          '65.000 yen',
          '50.000 yen',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menyebutkan bahwa sewa kamar kedua 5.000 yen lebih murah dari kamar pertama (60.000 yen), yaitu 55.000 yen (ごまんごせんえん).',
      },
      {
        questionJp: 'ふたつめのへやにはなにがありますか。',
        questionId: 'Apa yang ada di dalam kamar kedua?',
        options: [
          'ふるいベッドとテレビ',
          'ちいさいまどとソファ',
          'あたらしいテーブルといすとほんだな',
          'おおきいれいぞうことせんたくき',
        ],
        optionsId: [
          'Tempat tidur lama dan televisi',
          'Jendela kecil dan sofa',
          'Meja dan kursi baru serta rak buku',
          'Kulkas besar dan mesin cuci',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 dijelaskan bahwa di kamar kedua ada meja dan kursi baru serta rak buku besar (あたらしいテーブルといす、おおきいほんだながありました).',
      },
      {
        questionJp: 'どうしてふたつめのアパートにきめましたか。',
        questionId: 'Mengapa penulis memutuskan memilih apartemen kedua?',
        options: [
          'えきからあるいてごふんだからです',
          'あかるくてひろくて、じてんしゃがあるからです',
          'かぞくのいえにとてもちかいからです',
          'ともだちとおなじアパートだからです',
        ],
        optionsId: [
          'Karena hanya lima menit jalan kaki dari stasiun',
          'Karena terang, luas, dan penulis memiliki sepeda',
          'Karena sangat dekat dengan rumah keluarga',
          'Karena satu apartemen dengan teman',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf 3 penulis mengatakan memiliki sepeda sehingga jauh dari stasiun tidak masalah, dan kamar yang terang serta luas lebih baik untuk belajar setiap hari.',
      },
    ],
  },

  // 2
  {
    title: 'Belanja Sweter dan Kemeja Bersama Teman',
    titleJp: 'ともだちとデパートへ',
    level: 'medium',
    paragraphs: [
      {
        jp: 'にちようびに、ともだちのゆみさんとえきのまえのデパートへいきました。もうすぐさむくなりますから、あたたかいセーターがほしかったのです。デパートのさんかいに、きれいなふくがたくさんならんでいました。わたしはまず、あおいセーターとしろいシャツをみました。どちらもデザインがすてきで、すこしまよいました。',
        id: 'Pada hari Minggu, saya pergi ke department store di depan stasiun bersama teman saya, Yumi. Karena sebentar lagi akan menjadi dingin, saya menginginkan sweter yang hangat. Di lantai tiga department store, banyak pakaian bagus yang berjajar. Pertama-tama, saya melihat sweter biru dan kemeja putih. Keduanya memiliki desain yang bagus sehingga saya sedikit bingung.',
      },
      {
        jp: 'てんいんさんにきいて、あおいセーターをきてみました。エムサイズはすこしちいさかったですから、エルサイズもきてみました。エルサイズはちょうどよくて、とてもあたたかかったです。ゆみさんも「あおがよくにあいますよ」といいました。ねだんはよんせんはっぴゃくえんで、おもったよりやすかったです。',
        id: 'Setelah bertanya kepada penjaga toko, saya mencoba memakai sweter biru itu. Karena ukuran M agak kecil, saya juga mencoba ukuran L. Ukuran L pas sekali dan sangat hangat. Yumi juga berkata, "Warna biru sangat cocok untukmu." Harganya empat ribu delapan ratus yen, lebih murah dari yang saya kira.',
      },
      {
        jp: 'しろいシャツもかわいかったですが、うちにしろいシャツがもうにまいあります。ですから、きょうはあおいセーターだけかうことにしました。レジでげんきんをはらって、かみぶくろにいれてもらいました。そのあと、ゆみさんといっしょにいっかいのきっさてんであたたかいコーヒーをのみました。とてもたのしいかいものでした。',
        id: 'Kemeja putihnya juga manis, tetapi di rumah saya sudah punya dua lembar kemeja putih. Oleh karena itu, hari ini saya memutuskan membeli sweter biru saja. Saya membayar tunai di kasir dan memasukkannya ke dalam tas kertas. Setelah itu, saya minum kopi hangat bersama Yumi di kedai kopi lantai satu. Itu adalah pengalaman belanja yang sangat menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどのサイズのセーターをかいましたか。',
        questionId: 'Sweter ukuran apa yang dibeli penulis?',
        options: [
          'エスサイズです',
          'エムサイズです',
          'フリーサイズです',
          'エルサイズです',
        ],
        optionsId: [
          'Ukuran S',
          'Ukuran M',
          'Ukuran bebas (all size)',
          'Ukuran L',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 dijelaskan ukuran M agak kecil, lalu penulis mencoba ukuran L yang pas sekali (エルサイズはちょうどよくて) dan membelinya.',
      },
      {
        questionJp: 'どうしてしろいシャツをかいませんでしたか。',
        questionId: 'Mengapa penulis tidak membeli kemeja putih?',
        options: [
          'ねだんがとてもたかかったからです',
          'うちにしろいシャツがもうにまいあるからです',
          'ゆみさんがにあわないといったからです',
          'エルサイズがなかったからです',
        ],
        optionsId: [
          'Karena harganya sangat mahal',
          'Karena di rumah sudah punya dua kemeja putih',
          'Karena Yumi bilang tidak cocok',
          'Karena ukuran L tidak tersedia',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyatakan bahwa kemeja putihnya manis, tetapi di rumah penulis sudah memiliki dua lembar (うちにしろいシャツがもうにまいあります).',
      },
      {
        questionJp: 'かいもののあとで、ふたりはなにをしましたか。',
        questionId: 'Apa yang dilakukan keduanya setelah berbelanja?',
        options: [
          'いっかいのきっさてんでコーヒーをのみました',
          'さんかいでべつのふくをみました',
          'えきのまえでひるごはんをたべました',
          'すぐにおうちへかえりました',
        ],
        optionsId: [
          'Minum kopi di kedai kopi lantai satu',
          'Melihat pakaian lain di lantai tiga',
          'Makan siang di depan stasiun',
          'Langsung pulang ke rumah',
        ],
        answerIdx: 0,
        exp: 'Pada kalimat keempat paragraf 3 disebutkan mereka minum kopi hangat di kedai kopi lantai satu (いっかいのきっさてんであたたかいコーヒーをのみました).',
      },
    ],
  },

  // 3
  {
    title: 'Pengalaman Memakai Kimono di Kyoto',
    titleJp: 'きょうとできものをきました',
    level: 'medium',
    paragraphs: [
      {
        jp: 'せんしゅうのどようび、ともだちのアンナさんときょうとへりょこうにいきました。ふたりではじめてきものをかりるみせにはいりました。みせのなかには、あかやピンク、みどりなど、いろいろな色のきものがありました。わたしはピンクのはなのきものをえらびました。アンナさんはきれいなあおいきものをえらびました。',
        id: 'Hari Sabtu minggu lalu, saya pergi berwisata ke Kyoto bersama teman saya, Anna. Kami berdua masuk ke toko penyewaan kimono untuk pertama kalinya. Di dalam toko terdapat berbagai warna kimono seperti merah, merah muda, dan hijau. Saya memilih kimono bermotif bunga berwarna merah muda. Anna memilih kimono biru yang indah.',
      },
      {
        jp: 'みせのひとがとてもじょうずにきものをきせてくれました。きものはふだんのふくよりすこしうごきにくいですが、せすじがまっすぐになってきもちよかったです。くつのかわりにしろいたびとぞうりをはきました。ちいさいバッグもかりて、さいふとスマートフォンをいれました。じゅんびにはさんじゅっぷんぐらいかかりました。',
        id: 'Petugas toko memakaikan kimono kepada kami dengan sangat terampil. Kimono memang agak lebih sulit untuk bergerak dibandingkan pakaian sehari-hari, tetapi punggung menjadi tegak dan rasanya menyenangkan. Sebagai pengganti sepatu, kami memakai kaus kaki tabi putih dan sandal zori. Kami juga meminjam tas kecil lalu memasukkan dompet dan ponsel pintar. Persiapannya memakan waktu sekitar tiga puluh menit.',
      },
      {
        jp: 'そのあと、ふるいおてらやまちのなかをゆっくりあるきました。てんきがよくて、しゃしんをたくさんとりました。がいこくからきたかんこうきゃくにも「きれいですね」といわれて、とてもうれしかったです。ゆうがたごじにみせへかえって、きものをかえしました。またつぎのはるにもきものをきたいとおもいました。',
        id: 'Setelah itu, kami berjalan perlahan menyusuri kuil tua dan jalanan kota. Cuacanya cerah dan kami mengambil banyak foto. Kami juga dipuji "indah sekali" oleh wisatawan dari luar negeri sehingga sangat senang. Pada pukul lima sore kami kembali ke toko dan mengembalikan kimono. Saya berpikir ingin memakai kimono lagi pada musim semi berikutnya.',
      },
    ],
    questions: [
      {
        questionJp: 'アンナさんはどんなきものをえらびましたか。',
        questionId: 'Kimono seperti apa yang dipilih Anna?',
        options: [
          'ピンクのはなのきものです',
          'あかいきものです',
          'きれいなあおいきものです',
          'みどりいろのきものです',
        ],
        optionsId: [
          'Kimono bunga berwarna merah muda',
          'Kimono merah',
          'Kimono biru yang indah',
          'Kimono berwarna hijau',
        ],
        answerIdx: 2,
        exp: 'Kalimat terakhir paragraf 1 menyebutkan bahwa Anna memilih kimono biru yang indah (アンナさんはきれいなあおいきものをえらびました).',
      },
      {
        questionJp: 'きものをきるじゅんびはどのぐらいかかりましたか。',
        questionId: 'Berapa lama waktu yang dibutuhkan untuk persiapan memakai kimono?',
        options: [
          'さんじゅっぷんぐらいです',
          'じゅっぷんぐらいです',
          'いちじかんぐらいです',
          'ごじかんぐらいです',
        ],
        optionsId: [
          'Sekitar 30 menit',
          'Sekitar 10 menit',
          'Sekitar 1 jam',
          'Sekitar 5 jam',
        ],
        answerIdx: 0,
        exp: 'Kalimat terakhir paragraf 2 menjelaskan bahwa persiapan memakan waktu sekitar tiga puluh menit (じゅんびにはさんじゅっぷんぐらいかかりました).',
      },
      {
        questionJp: 'ふたりはなんじにきものをかえしましたか。',
        questionId: 'Pukul berapa mereka berdua mengembalikan kimono?',
        options: [
          'ごぜんじゅうじです',
          'ごごさんじです',
          'よるしちじです',
          'ゆうがたごじです',
        ],
        optionsId: [
          'Pukul 10 pagi',
          'Pukul 3 sore',
          'Pukul 7 malam',
          'Pukul 5 sore',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 disebutkan bahwa pada pukul lima sore mereka kembali ke toko dan mengembalikan kimono (ゆうがたごじにみせへかえって、きものをかえしました).',
      },
    ],
  },

  // 4
  {
    title: 'Email tentang Mengirim Paket ke Keluarga',
    titleJp: 'かぞくへのにもつ',
    level: 'medium',
    paragraphs: [
      {
        jp: 'おかあさん、げんきですか。きのう、ゆうびんきょくへいって、くにのかぞくへおおきいはこをおくりました。なかには、にほんのおかしとみどりのおちゃ、それにおとうさんのためのくろいぼうしをいれました。いもうとには、かわいいうさぎのハンカチとかるいスニーカーをいれました。ぜんぶデパートとスーパーでえらびました。',
        id: 'Ibu, apa kabar? Kemarin, saya pergi ke kantor pos dan mengirim kotak besar untuk keluarga di tanah air. Di dalamnya saya memasukkan camilan Jepang, teh hijau, serta topi hitam untuk Ayah. Untuk adik perempuan, saya memasukkan saputangan kelinci yang lucu dan sepatu kets yang ringan. Semuanya saya pilih di department store dan supermarket.',
      },
      {
        jp: 'ゆうびんきょくで、はこのおもさをはかってもらいました。おもさはさんキログラムありました。ひこうきでおくるとはやいですが、ねだんがろくせんえんぐらいかかってたかかったです。ふねでおくるとさんぜんえんでやすいですが、いっかげついじょうかかります。おかしがはやくとどくように、ひこうきでおくることにしました。',
        id: 'Di kantor pos, saya meminta berat kotak itu ditimbang. Beratnya tiga kilogram. Mengirim lewat pesawat cepat, tetapi biayanya sekitar enam ribu yen sehingga mahal. Mengirim lewat kapal murah yaitu tiga ribu yen, tetapi memakan waktu lebih dari satu bulan. Supaya camilannya cepat sampai, saya memutuskan mengirimnya lewat pesawat.',
      },
      {
        jp: 'ゆうびんきょくのひとは、「いっしゅうかんぐらいでとどきますよ」といっていました。はこのなかに、わたしがかいたてがみとしゃしんもいれておきました。にもつがついたら、メールかでんわでおしえてくださいね。くろいぼうしは、おとうさんにあうといいとおもいます。それでは、またれんらくします。',
        id: 'Petugas kantor pos berkata, "Akan sampai dalam waktu sekitar satu minggu." Di dalam kotak, saya juga sudah menyelipkan surat yang saya tulis dan foto. Jika paketnya sudah tiba, tolong beri tahu lewat email atau telepon ya. Saya berharap topi hitamnya cocok untuk Ayah. Kalau begitu, saya akan menghubungi lagi nanti.',
      },
    ],
    questions: [
      {
        questionJp: 'おとうさんのために、なにをおくりましたか。',
        questionId: 'Apa yang dikirimkan penulis untuk Ayah?',
        options: [
          'かるいスニーカーです',
          'くろいぼうしです',
          'うさぎのハンカチです',
          'あたらしいさいふです',
        ],
        optionsId: [
          'Sepatu kets yang ringan',
          'Topi hitam',
          'Saputangan kelinci',
          'Dompet baru',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menyebutkan bahwa penulis memasukkan topi hitam untuk Ayah (おとうさんのためのくろいぼうしをいれました).',
      },
      {
        questionJp: 'どうしてひこうきでにもつをおくりましたか。',
        questionId: 'Mengapa penulis mengirim paket lewat pesawat?',
        options: [
          'ふねよりねだんがやすかったからです',
          'はこがとてもかるかったからです',
          'ゆうびんきょくのひとにたのまれたからです',
          'おかしがはやくとどいてほしかったからです',
        ],
        optionsId: [
          'Karena harganya lebih murah daripada kapal',
          'Karena kotaknya sangat ringan',
          'Karena diminta oleh petugas kantor pos',
          'Karena ingin camilannya cepat sampai',
        ],
        answerIdx: 3,
        exp: 'Kalimat terakhir paragraf 2 menjelaskan bahwa penulis memilih pesawat agar camilan cepat sampai (おかしがはやくとどくように、ひこうきでおくることにしました).',
      },
      {
        questionJp: 'にもつはどのぐらいでとどきますか。',
        questionId: 'Berapa lama paket tersebut akan sampai?',
        options: [
          'みっかぐらいです',
          'いっかげついじょうです',
          'いっしゅうかんぐらいです',
          'にねんぐらいです',
        ],
        optionsId: [
          'Sekitar tiga hari',
          'Lebih dari satu bulan',
          'Sekitar satu minggu',
          'Sekitar dua tahun',
        ],
        answerIdx: 2,
        exp: 'Kalimat pertama paragraf 3 menyebutkan perkataan petugas kantor pos bahwa paket akan sampai sekitar satu minggu (いっしゅうかんぐらいでとどきますよ).',
      },
    ],
  },

  // 5
  {
    title: 'Mencari Sepatu Olahraga di Toko',
    titleJp: 'うんどうぐつをさがしました',
    level: 'medium',
    paragraphs: [
      {
        jp: 'まいあさこうえんでジョギングをしていますが、いまのくつがふるくなりました。そこで、きのうのごご、まちのおおきいくつやへいきました。みせにはいろいろなスポーツのくつがあって、どれがいいかすぐにはわかりませんでした。わたしはかるくてあるきやすいうんどうぐつをさがしていました。てんいんさんにそうだんすると、ふたつのくつをもってきてくれました。',
        id: 'Setiap pagi saya joging di taman, tetapi sepatu saya yang sekarang sudah usang. Oleh karena itu, kemarin sore saya pergi ke toko sepatu besar di kota. Di toko ada berbagai macam sepatu olahraga sehingga saya tidak langsung tahu mana yang bagus. Saya sedang mencari sepatu olahraga yang ringan dan nyaman untuk berjalan. Ketika saya berkonsultasi dengan penjaga toko, ia membawakan dua pasang sepatu.',
      },
      {
        jp: 'ひとつはしろいくつで、ねだんはななせんえんでした。もうひとつはくろいくつで、ねだんはごせんごひゃくえんでした。しろいくつのほうがすこしたかいですが、とてもかるくてあしがいたくなりにくいです。くろいくつはやすいですが、わたしにはすこしおもくかんじました。サイズはどちらもにじゅうろくセンチをはいてみました。',
        id: 'Satunya adalah sepatu putih dengan harga tujuh ribu yen. Satunya lagi adalah sepatu hitam dengan harga lima ribu lima ratus yen. Sepatu putih sedikit lebih mahal, tetapi sangat ringan dan tidak mudah membuat kaki sakit. Sepatu hitam murah, tetapi terasa agak berat bagi saya. Untuk keduanya, saya mencoba memakai ukuran dua puluh enam sentimeter.',
      },
      {
        jp: 'まいにちつかいますから、すこしたかくてもかるいしろいくつのほうがいいとおもいました。さいふのなかにげんきんがごせんえんしかありませんでしたから、クレジットカードではらいました。あたらしいくつをいれたはこをもって、うれしくてすぐにかえりました。けささっそくはいてはしりましたが、いつもよりたのしかったです。あしたもはやくおきてこうえんへいきます。',
        id: 'Karena akan dipakai setiap hari, saya berpikir sepatu putih yang ringan lebih baik meskipun sedikit lebih mahal. Karena di dalam dompet hanya ada uang tunai lima ribu yen, saya membayar dengan kartu kredit. Sambil membawa kotak berisi sepatu baru, saya langsung pulang dengan gembira. Tadi pagi saya langsung memakainya untuk berlari, dan rasanya lebih menyenangkan daripada biasanya. Besok juga saya akan bangun pagi dan pergi ke taman.',
      },
    ],
    questions: [
      {
        questionJp: 'しろいくつとくろいくつをくらべると、どうですか。',
        questionId: 'Bagaimana perbandingan antara sepatu putih dan sepatu hitam?',
        options: [
          'しろいくつのほうがたかくてかるいです',
          'くろいくつのほうがたかくてかるいです',
          'しろいくつのほうがやすくておもいです',
          'ふたつともねだんがおなじです',
        ],
        optionsId: [
          'Sepatu putih lebih mahal dan lebih ringan',
          'Sepatu hitam lebih mahal dan lebih ringan',
          'Sepatu putih lebih murah dan lebih berat',
          'Keduanya memiliki harga yang sama',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menyebutkan sepatu putih (7.000 yen) lebih mahal dari sepatu hitam (5.500 yen), tetapi jauh lebih ringan (しろいくつのほうがすこしたかいですが、とてもかるくて).',
      },
      {
        questionJp: 'わたしはどうしてクレジットカードではらいましたか。',
        questionId: 'Mengapa penulis membayar dengan kartu kredit?',
        options: [
          'さいふをうちにわすれたからです',
          'げんきんがごせんえんしかなかったからです',
          'クレジットカードのほうがやすくなるからです',
          'そのみせではげんきんがつかえないからです',
        ],
        optionsId: [
          'Karena lupa membawa dompet di rumah',
          'Karena uang tunainya hanya ada 5.000 yen',
          'Karena memakai kartu kredit jadi lebih murah',
          'Karena toko itu tidak menerima uang tunai',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menjelaskan bahwa di dalam dompet hanya ada uang tunai 5.000 yen, padahal harga sepatu putih 7.000 yen, sehingga penulis membayar dengan kartu kredit.',
      },
      {
        questionJp: 'わたしはいつあたらしいくつをはいてはしりましたか。',
        questionId: 'Kapan penulis memakai sepatu baru itu untuk berlari?',
        options: [
          'きのうのよるです',
          'せんしゅうのにちようびです',
          'あしたのあさです',
          'けさです',
        ],
        optionsId: [
          'Kemarin malam',
          'Hari Minggu minggu lalu',
          'Besok pagi',
          'Tadi pagi',
        ],
        answerIdx: 3,
        exp: 'Kalimat keempat paragraf 3 menyatakan bahwa penulis langsung memakainya berlari tadi pagi (けささっそくはいてはしりました).',
      },
    ],
  },

  // 6
  {
    title: 'Menata Ulang Perabot di Kamar',
    titleJp: 'へやのもようがえ',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きょうはあめがふってそとへいけませんでしたから、おとうとといっしょにへやのもようがえをしました。いままで、わたしのつくえはドアのちかくにあって、すこしくらかったです。ベッドはまどのよこにありましたが、ふゆはすこしつめたいかぜがはいってきました。そこで、つくえとベッドのばしょをかえることにしました。へやのものをぜんぶいっかいろうかへだしました。',
        id: 'Hari ini turun hujan sehingga tidak bisa keluar rumah, jadi saya menata ulang kamar bersama adik laki-laki saya. Selama ini meja belajar saya berada di dekat pintu sehingga agak gelap. Tempat tidur berada di samping jendela, tetapi pada musim dingin angin agak dingin masuk ke sana. Oleh karena itu, saya memutuskan menukar posisi meja dan tempat tidur. Semua barang di kamar saya keluarkan dulu ke lorong.',
      },
      {
        jp: 'つくえとほんだなはおもかったですが、おとうとがてつだってくれて、にじゅっぷんぐらいでうごかせました。あたらしく、つくえをまどのまえにおきました。ベッドはかべのよこにおいて、まえよりへやのまんなかがひろくなりました。ゆかもきれいにそうじして、みどりのカーペットをしきました。まえのカーテンはしろかったですが、あたらしいきいろいカーテンにかえました。',
        id: 'Meja dan rak buku cukup berat, tetapi karena adik laki-laki membantu, kami bisa memindahkannya dalam waktu sekitar dua puluh menit. Sebagai posisi baru, saya meletakkan meja di depan jendela. Tempat tidur diletakkan di samping dinding sehingga bagian tengah kamar menjadi lebih luas daripada sebelumnya. Lantainya juga dibersihkan dengan rapi, lalu saya menggelar karpet hijau. Tirai sebelumnya berwarna putih, tetapi saya menggantinya dengan tirai kuning yang baru.',
      },
      {
        jp: 'ぜんぶおわったとき、へやがとてもあかるくみえました。まどのまえのつくえはひかりがよくあたって、べんきょうしやすそうです。おとうとも「まえよりずっとすてきなへやになったね」といいました。てつだってくれたおれいに、おとうとにあたたかいココアをつくってあげました。つかれましたが、とてもきもちのいいにちようびでした。',
        id: 'Saat semuanya selesai, kamar terlihat sangat terang. Meja di depan jendela terkena cahaya dengan baik sehingga tampak nyaman untuk belajar. Adik laki-laki saya juga berkata, "Kamarnya menjadi jauh lebih bagus daripada sebelumnya ya." Sebagai ucapan terima kasih karena telah membantu, saya membuatkan cokelat panas untuk adik. Meskipun lelah, ini adalah hari Minggu yang sangat menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'もようがえのあと、つくえはどこにおきましたか。',
        questionId: 'Setelah ditata ulang, di mana meja diletakkan?',
        options: [
          'ドアのちかくです',
          'ろうかです',
          'まどのまえです',
          'かべのうしろです',
        ],
        optionsId: [
          'Di dekat pintu',
          'Di lorong',
          'Di depan jendela',
          'Di belakang dinding',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan bahwa penulis meletakkan meja di depan jendela (あたらしく、つくえをまどのまえにおきました).',
      },
      {
        questionJp: 'あたらしいカーテンはなにいろですか。',
        questionId: 'Apa warna tirai yang baru?',
        options: [
          'しろいです',
          'みどりです',
          'あおいです',
          'きいろいです',
        ],
        optionsId: [
          'Putih',
          'Hijau',
          'Biru',
          'Kuning',
        ],
        answerIdx: 3,
        exp: 'Kalimat terakhir paragraf 2 menjelaskan bahwa tirai putih yang lama diganti dengan tirai kuning yang baru (あたらしいきいろいカーテンにかえました).',
      },
      {
        questionJp: 'わたしはおとうとにおれいになにをしましたか。',
        questionId: 'Apa yang dilakukan penulis sebagai ucapan terima kasih kepada adiknya?',
        options: [
          'あたたかいココアをつくってあげました',
          'あたらしいほんをかってあげました',
          'ばんごはんをつくってあげました',
          'みどりのカーペットをあげました',
        ],
        optionsId: [
          'Membuatkan cokelat panas',
          'Membelikan buku baru',
          'Membuatkan makan malam',
          'Memberikan karpet hijau',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf 3 tertulis bahwa sebagai ucapan terima kasih, penulis membuatkan cokelat panas untuk adiknya (おとうとにあたたかいココアをつくってあげました).',
      },
    ],
  },

  // 7
  {
    title: 'Ketinggalan Payung di Minimarket',
    titleJp: 'コンビニにわすれたかさ',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きのうのあさ、いえをでるときつよいあめがふっていました。わたしはだいすきなあかいかさをさして、がっこうへいきました。とちゅうでえきのちかくのコンビニにはいって、ひるごはんのおにぎりとおちゃをかいました。かさはみせのいりぐちのかさたてにおきました。コンビニをでたとき、あめはもうやんでいました。',
        id: 'Kemarin pagi, ketika saya keluar rumah turun hujan deras. Saya memakai payung merah kesayangan saya lalu pergi ke sekolah. Di tengah jalan saya masuk ke minimarket dekat stasiun untuk membeli onigiri dan teh untuk makan siang. Payungnya saya taruh di tempat payung di pintu masuk toko. Ketika saya keluar dari minimarket, hujannya sudah berhenti.',
      },
      {
        jp: 'あめがやみましたから、わたしはかさをすっかりわすれて、そのままがっこうへいってしまいました。がっこうについたあと、かばんのなかをみて、かさをもっていないことにきづきました。そのあかいかさは、きょねんのたんじょうびにははにもらったたいせつなかさです。じゅぎょうがおわってから、すぐにコンビニへもどることにしました。まだあるかどうか、とてもしんぱいでした。',
        id: 'Karena hujan sudah berhenti, saya benar-benar lupa akan payung itu dan langsung pergi ke sekolah begitu saja. Setelah tiba di sekolah, saya melihat isi tas lalu menyadari bahwa saya tidak membawa payung. Payung merah itu adalah payung berharga yang diberikan Ibu pada ulang tahun tahun lalu. Setelah pelajaran selesai, saya memutuskan segera kembali ke minimarket. Saya sangat khawatir apakah payungnya masih ada atau tidak.',
      },
      {
        jp: 'ゆうがたコンビニへいって、いりぐちのかさたてをみましたが、あかいかさはありませんでした。ざんねんだとおもいましたが、レジのてんいんさんにきいてみました。すると、てんいんさんがみせのおくからわたしのあかいかさをもってきてくれました。「わすれものだとおもってしまっておきましたよ」といわれて、ほっとしました。おれいをいって、ついでにあまいパンをひとつかってかえりました。',
        id: 'Sore harinya saya pergi ke minimarket dan melihat tempat payung di pintu masuk, tetapi payung merahnya tidak ada. Saya merasa sayang sekali, namun saya mencoba bertanya kepada penjaga toko di kasir. Ternyata, penjaga toko membawakan payung merah saya dari bagian dalam toko. Ketika diberitahu, "Saya kira barang tertinggal jadi saya simpan," saya merasa sangat lega. Saya mengucapkan terima kasih, lalu sekalian membeli satu roti manis dan pulang.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうしてかさをわすれましたか。',
        questionId: 'Mengapa penulis melupakan payungnya?',
        options: [
          'コンビニがとてもこんでいたからです',
          'みせをでたとき、あめがもうやんでいたからです',
          'ともだちとでんわではなしていたからです',
          'がっこうにおくれそうだったからです',
        ],
        optionsId: [
          'Karena minimarketnya sangat ramai',
          'Karena saat keluar toko, hujannya sudah berhenti',
          'Karena sedang berbicara di telepon dengan teman',
          'Karena hampir terlambat ke sekolah',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 dan 2 menjelaskan bahwa saat penulis keluar dari minimarket, hujan sudah berhenti sehingga ia lupa mengambil payungnya (あめがやみましたから、わたしはかさをすっかりわすれて).',
      },
      {
        questionJp: 'あかいかさはどこにありましたか。',
        questionId: 'Di mana payung merah itu berada?',
        options: [
          'みせのおくにてんいんさんがしまっていました',
          'いりぐちのかさたてにありました',
          'がっこうのきょうしつにありました',
          'えきのホームにありました',
        ],
        optionsId: [
          'Disimpan oleh penjaga toko di bagian dalam toko',
          'Ada di tempat payung pintu masuk',
          'Ada di ruang kelas sekolah',
          'Ada di peron stasiun',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 disebutkan bahwa penjaga toko mengambilkan payung merah itu dari bagian dalam toko karena menyimpannya sebagai barang tertinggal.',
      },
      {
        questionJp: 'かさをみつけたあと、わたしはなにをかいましたか。',
        questionId: 'Apa yang dibeli penulis setelah menemukan payungnya?',
        options: [
          'おにぎりとおちゃをかいました',
          'あたらしいかさをかいました',
          'あまいパンをひとつかいました',
          'なにもかわずにかえりました',
        ],
        optionsId: [
          'Membeli onigiri dan teh',
          'Membeli payung baru',
          'Membeli satu roti manis',
          'Pulang tanpa membeli apa-apa',
        ],
        answerIdx: 2,
        exp: 'Kalimat terakhir paragraf 3 menyatakan bahwa penulis mengucapkan terima kasih lalu sekalian membeli satu roti manis dan pulang (ついでにあまいパンをひとつかってかえりました).',
      },
    ],
  },

  // 8
  {
    title: 'Memilih Hadiah Ulang Tahun untuk Ibu',
    titleJp: 'ははのたんじょうびプレゼント',
    level: 'medium',
    paragraphs: [
      {
        jp: 'らいしゅうのもくようびは、ははのたんじょうびです。きょう、あねといっしょにプレゼントをさがしにデパートへいきました。はははおしゃれがすきですから、きれいなスカーフか、あたらしいさいふがいいとおもいました。いっかいのかばんやさいふのうりばには、すてきなものがたくさんありました。でも、さいふはいちまんえんいじょうして、すこしよさんよりたかかったです。',
        id: 'Hari Kamis minggu depan adalah ulang tahun Ibu. Hari ini saya pergi ke department store bersama kakak perempuan saya untuk mencari hadiah. Karena Ibu suka berdandan rapi, kami berpikir syal yang indah atau dompet baru akan bagus. Di bagian tas dan dompet lantai satu ada banyak barang yang bagus. Namun, dompetnya berharga lebih dari sepuluh ribu yen, agak lebih mahal daripada anggaran kami.',
      },
      {
        jp: 'つぎに、スカーフとぼうしのうりばへいきました。はははよくさんぽをしますから、ぼうしもいいかもしれません。あねは「しろいぼうしはどう？」といいましたが、はははまえにぼうしをかったばかりでした。そこで、やわらかいピンクとむらさきのスカーフをみました。どちらもきれいでしたが、ははのくろいコートにピンクのほうがよくあうとおもいました。',
        id: 'Selanjutnya, kami pergi ke bagian syal dan topi. Karena Ibu sering berjalan-jalan, mungkin topi juga bagus. Kakak berkata, "Bagaimana dengan topi putih?", tetapi Ibu baru saja membeli topi sebelumnya. Oleh karena itu, kami melihat syal lembut berwarna merah muda dan ungu. Keduanya indah, tetapi kami berpikir warna merah muda lebih cocok dengan mantel hitam milik Ibu.',
      },
      {
        jp: 'ピンクのスカーフはよんせんえんで、あねとわたしでにせんえんずつだしました。てんいんさんに「たんじょうびのプレゼントです」とつたえると、きれいなあおいリボンでつつんでくれました。ちいさいメッセージカードももらいましたから、いえにかえってからふたりでことばをかきます。ははがよろこんでくれるといいなとおもいます。もくようびのよるは、かぞくみんなでケーキをたべるよていです。',
        id: 'Syal merah muda itu berharga empat ribu yen, dan saya bersama kakak masing-masing mengeluarkan dua ribu yen. Ketika kami memberi tahu penjaga toko bahwa ini hadiah ulang tahun, ia membungkusnya dengan pita biru yang indah. Karena kami juga mendapat kartu ucapan kecil, setelah pulang ke rumah kami berdua akan menulis pesan. Saya berharap Ibu akan senang. Pada Kamis malam, seluruh keluarga berencana makan kue bersama.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてさいふをかわなかったのですか。',
        questionId: 'Mengapa mereka tidak membeli dompet?',
        options: [
          'いいデザインのさいふがなかったからです',
          'ははがさいふをたくさんもっているからです',
          'うりばがしまっていたからです',
          'ねだんがよさんよりたかかったからです',
        ],
        optionsId: [
          'Karena tidak ada desain yang bagus',
          'Karena Ibu sudah punya banyak dompet',
          'Karena bagian tokonya tutup',
          'Karena harganya lebih mahal daripada anggaran',
        ],
        answerIdx: 3,
        exp: 'Kalimat terakhir paragraf 1 menjelaskan bahwa dompet berharga lebih dari 10.000 yen sehingga melebihi anggaran (すこしよさんよりたかかったです).',
      },
      {
        questionJp: 'ふたりはははになにをかいましたか。',
        questionId: 'Apa yang dibeli mereka berdua untuk Ibu?',
        options: [
          'しろいぼうしです',
          'むらさきのスカーフです',
          'ピンクのスカーフです',
          'くろいコートです',
        ],
        optionsId: [
          'Topi putih',
          'Syal ungu',
          'Syal merah muda',
          'Mantel hitam',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 dan 3 menyebutkan mereka memilih dan membeli syal merah muda (ピンクのスカーフ) karena cocok dengan mantel hitam Ibu.',
      },
      {
        questionJp: 'わたしはいくらだしましたか。',
        questionId: 'Berapa uang yang dikeluarkan oleh penulis?',
        options: [
          'よんせんえんです',
          'にせんえんです',
          'いちまんえんです',
          'せんえんです',
        ],
        optionsId: [
          '4.000 yen',
          '2.000 yen',
          '10.000 yen',
          '1.000 yen',
        ],
        answerIdx: 1,
        exp: 'Kalimat pertama paragraf 3 menyebutkan harga syal 4.000 yen dan kakak serta penulis masing-masing mengeluarkan 2.000 yen (あねとわたしでにせんえんずつだしました).',
      },
    ],
  },

  // 9
  {
    title: 'Surat untuk Nenek tentang Musim Gugur dan Pakaian',
    titleJp: 'そぼへのてがみ',
    level: 'medium',
    paragraphs: [
      {
        jp: 'おばあちゃん、おげんきですか。こちらはじゅうがつになって、あさとよるがとてもすずしくなりました。きのう、おしいれからあきのふくをだしました。きょねんおばあちゃんがかってくれたちゃいろのジャケットをまたきています。すこしおおきめなので、したにセーターをきてもちょうどいいです。',
        id: 'Nenek, apa kabar? Di sini sudah masuk bulan Oktober, dan pagi serta malam menjadi sangat sejuk. Kemarin, saya mengeluarkan pakaian musim gugur dari lemari. Saya memakai lagi jaket cokelat yang Nenek belikan tahun lalu. Karena ukurannya sedikit longgar, meskipun memakai sweter di dalamnya tetap pas.',
      },
      {
        jp: 'せんしゅうのどようび、ちかくのショッピングモールであたたかいくつしたをさんぞくかいました。しろとこんとグレーのさんしょくで、ぜんぶでせんにひゃくえんでした。それから、あかいニットのぼうしもみつけました。おばあちゃんはあかい色がすきですから、おそろいでふたつかうことにしました。ひとつはわたしのぶんで、もうひとつはおばあちゃんへのプレゼントです。',
        id: 'Hari Sabtu minggu lalu, saya membeli tiga pasang kaus kaki hangat di pusat perbelanjaan dekat rumah. Ada tiga warna yaitu putih, biru tua, dan abu-abu, semuanya berharga seribu dua ratus yen. Selain itu, saya juga menemukan topi rajut berwarna merah. Karena Nenek menyukai warna merah, saya memutuskan membeli dua buah agar kembar. Satu untuk saya, dan satunya lagi hadiah untuk Nenek.',
      },
      {
        jp: 'あかいぼうしは、このてがみといっしょにこづつみでおくります。さむくなってきましたから、さんぽのときにかぶってくださいね。つぎのやすみには、かぞくみんなでおばあちゃんのいえへあそびにいきたいです。そのとき、いっしょにおいしいりんごやくりをたべましょう。かぜをひかないように、からだにきをつけてください。',
        id: 'Topi merahnya saya kirim dalam paket kecil bersama surat ini. Karena cuaca mulai dingin, tolong dipakai saat jalan-jalan ya. Pada liburan berikutnya, kami sekeluarga ingin pergi bermain ke rumah Nenek. Saat itu, mari kita makan apel dan kastanya yang lezat bersama-sama. Tolong jaga kesehatan agar tidak masuk angin.',
      },
    ],
    questions: [
      {
        questionJp: 'ちゃいろのジャケットはだれがかってくれましたか。',
        questionId: 'Siapa yang membelikan jaket cokelat?',
        options: [
          'おばあちゃんです',
          'おかあさんです',
          'おとうさんです',
          'ともだちです',
        ],
        optionsId: [
          'Nenek',
          'Ibu',
          'Ayah',
          'Teman',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan bahwa penulis memakai lagi jaket cokelat yang dibelikan Nenek tahun lalu (きょねんおばあちゃんがかってくれたちゃいろのジャケット).',
      },
      {
        questionJp: 'くつしたはぜんぶでいくらでしたか。',
        questionId: 'Berapa harga seluruh kaus kaki yang dibeli?',
        options: [
          'さんびゃくえんです',
          'よんひゃくえんです',
          'にせんえんです',
          'せんにひゃくえんです',
        ],
        optionsId: [
          '300 yen',
          '400 yen',
          '2.000 yen',
          '1.200 yen',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyatakan tiga pasang kaus kaki (putih, biru tua, abu-abu) semuanya seharga 1.200 yen (ぜんぶでせんにひゃくえんでした).',
      },
      {
        questionJp: 'わたしはどうしてあかいぼうしをふたつかいましたか。',
        questionId: 'Mengapa penulis membeli dua topi merah?',
        options: [
          'ひとつはともだちにあげるためです',
          'ひとつやすかったからです',
          'おばあちゃんとおそろいにするためです',
          'ふたつでせんにひゃくえんだったからです',
        ],
        optionsId: [
          'Untuk diberikan satu kepada teman',
          'Karena harganya murah',
          'Untuk dipakai kembar bersama Nenek',
          'Karena dua buah harganya 1.200 yen',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan Nenek suka warna merah sehingga penulis membeli dua agar kembar (おそろいでふたつかうことにしました), satu untuk diri sendiri dan satu untuk Nenek.',
      },
    ],
  },

  // 10
  {
    title: 'Belanja Bahan Masakan di Supermarket Besar',
    titleJp: 'おおきいスーパーでかいもの',
    level: 'medium',
    paragraphs: [
      {
        jp: 'こんばん、ともだちのケンさんとわたしのアパートでカレーをつくります。アパートのまえにちいさいみせがありますが、ねだんがすこしたかいです。ですから、ふたりでじてんしゃにのって、すこしとおいおおきいスーパーへいきました。おおきいスーパーはやすくて、やさいやにくのしゅるいもたくさんあります。にちようびのゆうがただったので、おきゃくさんがおおぜいいました。',
        id: 'Malam ini saya dan teman saya, Ken, akan membuat kari di apartemen saya. Di depan apartemen ada toko kecil, tetapi harganya agak mahal. Oleh karena itu, kami berdua naik sepeda pergi ke supermarket besar yang agak jauh. Supermarket besar itu murah, dan jenis sayur serta dagingnya juga sangat banyak. Karena saat itu Minggu sore, ada banyak sekali pembeli.',
      },
      {
        jp: 'わたしたちはまず、にんじんとたまねぎ、じゃがいもをかごにいれました。とりにくはひゃくグラムひゃくにじゅうえんで、ぎゅうにくよりずっとやすかったです。ケンさんは「とりにくのカレーのほうがかるくておいしいよ」といいました。それで、とりにくとカレーのルー、それにおこめもいっしょにかいました。ぜんぶでせんろっぴゃくえんで、ひとりではっぴゃくえんずつはらいました。',
        id: 'Pertama-tama, kami memasukkan wortel, bawang bombai, dan kentang ke dalam keranjang. Daging ayam berharga seratus dua puluh yen per seratus gram, jauh lebih murah daripada daging sapi. Ken berkata, "Kari daging ayam lebih ringan dan enak." Jadi, kami membeli daging ayam, bumbu kari, dan juga beras sekaligus. Semuanya berharga seribu enam ratus yen, dan masing-masing membayar delapan ratus yen.',
      },
      {
        jp: 'レジのまえで、エコバッグをもってこなかったことにきづきました。レジぶくろをごえんでいちまいかって、にもつをいれました。かえりみちはにもつがおもかったですが、ふたりでわけてもちましたからだいじょうぶでした。アパートへかえって、いっしょにやさいをきってカレーをつくりました。とてもおいしくできて、おなかいっぱいたべました。',
        id: 'Di depan kasir, saya menyadari bahwa saya lupa membawa tas belanja ramah lingkungan. Saya membeli satu kantong plastik seharga lima yen lalu memasukkan barang-barang. Di jalan pulang barangnya berat, tetapi karena kami membaginya berdua, tidak ada masalah. Setelah pulang ke apartemen, kami memotong sayur bersama dan membuat kari. Hasilnya sangat lezat dan kami makan sampai kenyang.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてちいさいみせではなく、おおきいスーパーへいきましたか。',
        questionId: 'Mengapa mereka pergi ke supermarket besar, bukan ke toko kecil?',
        options: [
          'ちいさいみせはにちようびにやすみだからです',
          'おおきいスーパーのほうがやすくてしゅるいがおおいからです',
          'ちいさいみせはとおくてあるけないからです',
          'おおきいスーパーにはひとがすくないからです',
        ],
        optionsId: [
          'Karena toko kecil libur pada hari Minggu',
          'Karena supermarket besar lebih murah dan jenis barangnya banyak',
          'Karena toko kecil jauh dan tidak bisa ditempuh dengan jalan kaki',
          'Karena di supermarket besar sedikit orang',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menjelaskan bahwa toko kecil agak mahal, sedangkan supermarket besar murah dan pilihan sayur serta dagingnya banyak.',
      },
      {
        questionJp: 'ふたりはなにのにくをかいましたか。',
        questionId: 'Daging apa yang mereka berdua beli?',
        options: [
          'ぎゅうにくをかいました',
          'ぶたにくをかいました',
          'とりにくをかいました',
          'さかなをかいました',
        ],
        optionsId: [
          'Membeli daging sapi',
          'Membeli daging babi',
          'Membeli daging ayam',
          'Membeli ikan',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan daging ayam jauh lebih murah dari daging sapi dan Ken bilang kari ayam lebih enak, sehingga mereka membeli daging ayam (とりにく).',
      },
      {
        questionJp: 'レジのまえでなににきづきましたか。',
        questionId: 'Apa yang mereka sadari di depan kasir?',
        options: [
          'エコバッグをわすれたことです',
          'さいふをわすれたことです',
          'カレーのルーをわすれたことです',
          'じてんしゃのかぎがないことです',
        ],
        optionsId: [
          'Lupa membawa tas belanja (eco bag)',
          'Lupa membawa dompet',
          'Lupa mengambil bumbu kari',
          'Kunci sepeda tidak ada',
        ],
        answerIdx: 0,
        exp: 'Kalimat pertama paragraf 3 menyebutkan di depan kasir penulis sadar tidak membawa eco bag (エコバッグをもってこなかったことにきづきました).',
      },
    ],
  },

  // 11
  {
    title: 'Membeli Kacamata Baru bersama Kakak',
    titleJp: 'あにとあたらしいめがね',
    level: 'medium',
    paragraphs: [
      {
        jp: 'さいきん、きょうしつのうしろのせきからこくばんのじがよくみえなくなりました。それで、どようびのあさ、あにといっしょにえきビルのめがねやへいきました。めがねをかうのははじめてですから、すこしどきどきしました。みせのひとがやさしくめのけんさをしてくれました。けんさはじゅうごふんぐらいでおわりました。',
        id: 'Akhir-akhir ini, saya tidak bisa melihat tulisan di papan tulis dengan jelas dari kursi belakang kelas. Karena itu, pada Sabtu pagi saya pergi ke toko kacamata di gedung stasiun bersama kakak laki-laki saya. Karena ini pertama kalinya membeli kacamata, saya sedikit berdebar. Petugas toko memeriksa mata saya dengan ramah. Pemeriksaannya selesai dalam waktu sekitar lima belas menit.',
      },
      {
        jp: 'そのあと、めがねのフレームをえらびました。わたしはくろいまるいフレームと、ちゃいろのほそいフレームでまよいました。かがみでなんどもかけてみて、あにに「どっちがいい？」とききました。あには「ちゃいろのほうがかるくて、かおににあうよ」といいました。じぶんでもかけてみると、ちゃいろのほうがみみがいたくなりにくかったです。',
        id: 'Setelah itu, saya memilih bingkai kacamata. Saya bingung antara bingkai bulat hitam dan bingkai tipis cokelat. Saya mencobanya berkali-kali di depan cermin lalu bertanya kepada kakak, "Mana yang lebih bagus?" Kakak menjawab, "Yang cokelat lebih ringan dan cocok dengan wajahmu." Ketika saya memakainya sendiri pun, yang cokelat tidak mudah membuat telinga sakit.',
      },
      {
        jp: 'ねだんははっせんえんで、あたらしいめがねケースもついていました。めがねができるまでさんじゅっぷんかかりますから、あにとちかくのほんやでまちました。さんじゅっぷんごにうけとってかけてみると、とおくのじがとてもはっきりみえました。「わあ、すごい」とおもわずこえがでました。げつようびからのじゅぎょうがたのしみです。',
        id: 'Harganya delapan ribu yen dan sudah termasuk tempat kacamata baru. Karena pembuatan kacamatanya memakan waktu tiga puluh menit, saya menunggu bersama kakak di toko buku dekat situ. Tiga puluh menit kemudian, saat saya mengambil dan memakainya, huruf-huruf yang jauh terlihat sangat jelas. "Wah, hebat," seru saya tanpa sadar. Saya menantikan pelajaran mulai hari Senin.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてめがねをかいにいきましたか。',
        questionId: 'Mengapa penulis pergi membeli kacamata?',
        options: [
          'まえのめがねがこわれたからです',
          'あにのめがねをさがすためです',
          'おしゃれなめがねがほしかったからです',
          'こくばんのじがよくみえなくなったからです',
        ],
        optionsId: [
          'Karena kacamata sebelumnya rusak',
          'Untuk mencari kacamata milik kakak',
          'Karena ingin kacamata yang bergaya',
          'Karena tulisan di papan tulis tidak terlihat jelas lagi',
        ],
        answerIdx: 3,
        exp: 'Kalimat pertama paragraf 1 menjelaskan bahwa penulis tidak bisa melihat tulisan di papan tulis dengan jelas dari kursi belakang (こくばんのじがよくみえなくなりました).',
      },
      {
        questionJp: 'わたしはどのフレームをえらびましたか。',
        questionId: 'Bingkai kacamata mana yang dipilih penulis?',
        options: [
          'ちゃいろのほそいフレームです',
          'くろいまるいフレームです',
          'あおいおおきいフレームです',
          'しろいしかくいフレームです',
        ],
        optionsId: [
          'Bingkai tipis warna cokelat',
          'Bingkai bulat warna hitam',
          'Bingkai besar warna biru',
          'Bingkai kotak warna putih',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menjelaskan kakak menyarankan bingkai tipis cokelat karena lebih ringan dan cocok, serta penulis merasa telinganya tidak mudah sakit memakainya.',
      },
      {
        questionJp: 'めがねができるまで、ふたりはどこでまちましたか。',
        questionId: 'Di mana mereka berdua menunggu sampai kacamatanya selesai?',
        options: [
          'めがねやのなかです',
          'ちかくのほんやです',
          'えきのきっさてんです',
          'いえのなかです',
        ],
        optionsId: [
          'Di dalam toko kacamata',
          'Di toko buku terdekat',
          'Di kedai kopi stasiun',
          'Di dalam rumah',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyebutkan mereka menunggu selama 30 menit di toko buku terdekat (あにとちかくのほんやでまちました).',
      },
    ],
  },

  // 12
  {
    title: 'Membersihkan Lemari dan Menyumbangkan Baju',
    titleJp: 'おしいれのそうじ',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きょうはてんきがとてもよかったので、あさからおしいれのそうじをしました。おしいれのなかには、ずいぶんまえにかったふくがたくさんたまっていました。ぜんぶだしてベッドのうえにならべると、やまのようになりました。もうきないシャツやズボン、ちいさくなったスカートがじゅうまいいじょうありました。へやをきれいにするために、いるものといらないものをわけることにしました。',
        id: 'Hari ini cuacanya sangat cerah, jadi sejak pagi saya membersihkan lemari. Di dalam lemari menumpuk banyak pakaian yang dibeli sejak lama. Ketika saya mengeluarkan semuanya dan menatanya di atas tempat tidur, tumpukannya menjadi seperti gunung. Ada lebih dari sepuluh lembar kemeja, celana, dan rok yang sudah kekecilan serta tidak dipakai lagi. Supaya kamar menjadi rapi, saya memutuskan memisahkan barang yang diperlukan dan yang tidak diperlukan.',
      },
      {
        jp: 'まだきれいなあおいスカートときいろいセーターは、いもうとにあげることにしました。いもうとはわたしよりせがすこしひくいので、ちょうどいいとおもいました。ふるくてよごれているふくは、ゴミぶくろにいれてすてました。まだきられるけれどいもうとがいらないふくは、リサイクルショップへもっていくことにしました。ぜんぶわけるのに、にじかんぐらいかかりました。',
        id: 'Rok biru dan sweter kuning yang masih bagus saya putuskan untuk diberikan kepada adik perempuan saya. Karena adik perempuan saya sedikit lebih pendek daripada saya, saya kira ukurannya pas. Pakaian yang sudah tua dan kotor saya masukkan ke kantong sampah lalu dibuang. Pakaian yang masih bisa dipakai tetapi tidak dibutuhkan adik saya putuskan untuk dibawa ke toko barang bekas. Memisahkan semuanya memakan waktu sekitar dua jam.',
      },
      {
        jp: 'ごごに、いもうとがへやへきて、あおいスカートをとてもよろこんでくれました。それから、わたしはリサイクルショップへいって、ふくをごまいうりました。ぜんぶでせんごひゃくえんになりました。おしいれのなかがすっきりして、よくきるふくがすぐみつかるようになりました。うったおかねで、かぞくのためにおいしいケーキをかってかえりました。',
        id: 'Pada sore hari, adik perempuan saya datang ke kamar dan sangat senang menerima rok biru itu. Setelah itu, saya pergi ke toko barang bekas dan menjual lima lembar pakaian. Semuanya menghasilkan seribu lima ratus yen. Bagian dalam lemari menjadi lega sehingga pakaian yang sering dipakai mudah ditemukan. Dengan uang hasil penjualan itu, saya membeli kue yang lezat untuk keluarga lalu pulang.',
      },
    ],
    questions: [
      {
        questionJp: 'いもうとにあげたふくはどれですか。',
        questionId: 'Pakaian mana yang diberikan kepada adik perempuan?',
        options: [
          'しろいシャツとくろいズボンです',
          'ふるくてよごれているふくです',
          'あおいスカートときいろいセーターです',
          'リサイクルショップのふくです',
        ],
        optionsId: [
          'Kemeja putih dan celana hitam',
          'Pakaian yang tua dan kotor',
          'Rok biru dan sweter kuning',
          'Pakaian dari toko barang bekas',
        ],
        answerIdx: 2,
        exp: 'Kalimat pertama paragraf 2 menyebutkan penulis memberikan rok biru dan sweter kuning yang masih bagus kepada adiknya (あおいスカートときいろいセーターは、いもうとにあげることにしました).',
      },
      {
        questionJp: 'リサイクルショップでふくをうって、いくらになりましたか。',
        questionId: 'Berapa uang yang didapat dari menjual pakaian di toko barang bekas?',
        options: [
          'ごひゃくえんです',
          'せんごひゃくえんです',
          'にせんえんです',
          'せんえんです',
        ],
        optionsId: [
          '500 yen',
          '1.500 yen',
          '2.000 yen',
          '1.000 yen',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyebutkan penulis menjual lima lembar pakaian di toko barang bekas dan mendapatkan 1.500 yen (ぜんぶでせんごひゃくえんになりました).',
      },
      {
        questionJp: 'わたしはうったおかねでなにをかいましたか。',
        questionId: 'Apa yang dibeli penulis dengan uang hasil penjualan tersebut?',
        options: [
          'あたらしいスカートです',
          'ゴミぶくろです',
          'あたらしいおしいれです',
          'かぞくのためのケーキです',
        ],
        optionsId: [
          'Rok baru',
          'Kantong sampah',
          'Lemari baru',
          'Kue untuk keluarga',
        ],
        answerIdx: 3,
        exp: 'Kalimat terakhir paragraf 3 menjelaskan bahwa dengan uang hasil penjualan itu penulis membeli kue lezat untuk keluarga (うったおかねで、かぞくのためにおいしいケーキをかってかえりました).',
      },
    ],
  },

  // 13
  {
    title: 'Mencari Dompet yang Hilang di Toko Buku',
    titleJp: 'ほんやでなくしたさいふ',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きのう、がっこうのかえりにえきのまえのおおきいほんやへいきました。にほんごのじしょとあたらしいノートをかうためです。ほんやのにかいで、さんじゅっぷんぐらいゆっくりほんをさがしました。いいじしょをみつけてレジへいきましたが、かばんのなかにみどりのさいふがありませんでした。ポケットもぜんぶさがしましたが、みつかりませんでした。',
        id: 'Kemarin, sepulang sekolah saya pergi ke toko buku besar di depan stasiun. Tujuannya untuk membeli kamus bahasa Jepang dan buku catatan baru. Di lantai dua toko buku, saya mencari buku dengan santai selama sekitar tiga puluh menit. Setelah menemukan kamus yang bagus saya pergi ke kasir, tetapi dompet hijau saya tidak ada di dalam tas. Saya juga mencari di semua saku, namun tidak ditemukan.',
      },
      {
        jp: 'さいふのなかには、さんぜんえんとでんしゃのカード、それにがくせいしょうがはいっています。わたしはすごくあわてて、じしょをいちどたなにもどしました。それから、さっきいたにかいのほんだなのまわりをいっしょうけんめいさがしました。でも、ゆかにもテーブルのうえにもおちていませんでした。こまって、いっかいのあんないじょへいってみることにしました。',
        id: 'Di dalam dompet ada tiga ribu yen, kartu kereta, dan juga kartu pelajar. Saya sangat panik, lalu mengembalikan kamus itu ke rak terlebih dahulu. Setelah itu, saya mencari dengan sungguh-sungguh di sekitar rak buku lantai dua tempat saya berada tadi. Namun, tidak ada yang jatuh di lantai maupun di atas meja. Karena bingung, saya memutuskan mencoba pergi ke meja informasi di lantai satu.',
      },
      {
        jp: 'あんないじょのひとに「みどりのさいふをなくしました」とはなしました。すると、あんないじょのひとが「これですか？」といって、みどりのさいふをだしてくれました。さっき、べつのおきゃくさんがにかいのいすのうえにみつけて、とどけてくれたそうです。なかのさんぜんえんもカードもぜんぶぶじでした。ほんとうにうれしくて、なんども「ありがとうございます」といいました。',
        id: 'Saya berkata kepada petugas meja informasi, "Saya kehilangan dompet hijau." Ternyata, petugas meja informasi mengeluarkan dompet hijau sambil bertanya, "Apakah ini?" Katanya, tadi ada pengunjung lain yang menemukannya di atas kursi lantai dua lalu menyerahkannya. Uang tiga ribu yen dan kartu di dalamnya semuanya aman. Saya benar-benar senang dan mengucapkan "terima kasih banyak" berkali-kali.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはなにをかうためにほんやへいきましたか。',
        questionId: 'Untuk membeli apa penulis pergi ke toko buku?',
        options: [
          'にほんごのじしょとノートです',
          'みどりのさいふとかばんです',
          'でんしゃのカードとざっしです',
          'あたらしいペンとマンガです',
        ],
        optionsId: [
          'Kamus bahasa Jepang dan buku catatan',
          'Dompet hijau dan tas',
          'Kartu kereta dan majalah',
          'Pena baru dan komik',
        ],
        answerIdx: 0,
        exp: 'Kalimat kedua paragraf 1 menjelaskan tujuan penulis ke toko buku adalah membeli kamus bahasa Jepang dan buku catatan baru (にほんごのじしょとあたらしいノートをかうためです).',
      },
      {
        questionJp: 'みどりのさいふはどこでみつかりましたか。',
        questionId: 'Di mana dompet hijau itu ditemukan?',
        options: [
          'いっかいのレジのよこです',
          'がっこうのきょうしつです',
          'にかいのいすのうえです',
          'えきのまえのみちです',
        ],
        optionsId: [
          'Di samping kasir lantai satu',
          'Di ruang kelas sekolah',
          'Di atas kursi lantai dua',
          'Di jalan depan stasiun',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyebutkan ada pengunjung lain yang menemukan dompet itu di atas kursi lantai dua lalu menyerahkannya ke meja informasi (にかいのいすのうえにみつけて).',
      },
      {
        questionJp: 'さいふのなかはどうでしたか。',
        questionId: 'Bagaimana keadaan isi dompet tersebut?',
        options: [
          'さんぜんえんだけありませんでした',
          'でんしゃのカードがありませんでした',
          'がくせいしょうだけありました',
          'おかねもカードもぜんぶぶじでした',
        ],
        optionsId: [
          'Hanya uang 3.000 yen yang hilang',
          'Kartu keretanya hilang',
          'Hanya kartu pelajar yang tersisa',
          'Uang maupun kartu semuanya aman',
        ],
        answerIdx: 3,
        exp: 'Kalimat keempat paragraf 3 menyatakan bahwa uang 3.000 yen dan kartu di dalamnya semuanya aman (なかのさんぜんえんもカードもぜんぶぶじでした).',
      },
    ],
  },

  // 14
  {
    title: 'Memilih Oleh-Oleh di Bandara Sebelum Pulang',
    titleJp: 'くうこうでおみやげをえらびました',
    level: 'medium',
    paragraphs: [
      {
        jp: 'にほんのりょこうがおわって、きょうくにへかえります。ひこうきのじかんまでまだにじかんありましたから、くうこうのみせでおみやげをかうことにしました。かぞくやかいしゃのひとに、にほんらしいものをあげたいとおもいました。みせには、おかしやハンカチ、キーホルダーなど、いろいろなものがならんでいました。でも、わたしのスーツケースはもうほとんどいっぱいです。',
        id: 'Wisata saya di Jepang sudah selesai, dan hari ini saya pulang ke tanah air. Karena masih ada dua jam sebelum waktu pesawat, saya memutuskan membeli oleh-oleh di toko bandara. Saya ingin memberikan sesuatu yang khas Jepang kepada keluarga dan rekan kerja di kantor. Di toko berjajar berbagai barang seperti camilan, saputangan, dan gantungan kunci. Namun, koper saya sudah hampir penuh.',
      },
      {
        jp: 'かいしゃのひとには、まっちゃのクッキーのはこをふたつえらびました。ひとつのはこにじゅうろくまいはいっていて、ねだんはせんえんでした。これならみんなでわけてたべられます。かぞくには、おおきくておもいものははいりませんから、うすくてきれいなにほんのハンカチとセンスをかいました。センスにはふじさんとさくらのえがかいてあって、とてもすてきでした。',
        id: 'Untuk rekan kerja di kantor, saya memilih dua kotak kukis matcha. Dalam satu kotak berisi enam belas keping, dan harganya seribu yen. Dengan begini semua orang bisa berbagi dan memakannya. Untuk keluarga, karena barang besar dan berat tidak muat, saya membeli saputangan Jepang yang tipis dan indah serta kipas lipat. Di kipas lipat itu tergambar Gunung Fuji dan bunga sakura sehingga sangat bagus.',
      },
      {
        jp: 'ぜんぶでよんせんごひゃくえんかかりましたが、さいごにのこっていたにほんえんでちょうどはらえました。みせのひとがおおきいかみぶくろにいれてくれたので、ひこうきのなかへもっていくことにしました。これでスーツケースをおもくしなくてすみます。ベンチにすわってコーヒーをのみながら、にほんのたのしいおもいでをおもいだしました。またぜったいにほんへきたいです。',
        id: 'Semuanya menghabiskan empat ribu lima ratus yen, dan saya bisa membayarnya pas dengan sisa uang yen Jepang yang ada. Karena penjaga toko memasukkannya ke dalam tas kertas besar, saya memutuskan membawanya ke dalam kabin pesawat. Dengan begini saya tidak perlu membuat koper menjadi berat. Sambil duduk di bangku dan minum kopi, saya mengenang kenangan indah di Jepang. Saya pasti ingin datang ke Jepang lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'かいしゃのひとに、なにをかいましたか。',
        questionId: 'Apa yang dibeli penulis untuk rekan kerja di kantor?',
        options: [
          'ふじさんのキーホルダーです',
          'まっちゃのクッキーのはこをふたつです',
          'にほんのハンカチとセンスです',
          'おいしいコーヒーのはこです',
        ],
        optionsId: [
          'Gantungan kunci Gunung Fuji',
          'Dua kotak kukis matcha',
          'Saputangan Jepang dan kipas lipat',
          'Sekotak kopi enak',
        ],
        answerIdx: 1,
        exp: 'Kalimat pertama paragraf 2 menyebutkan penulis memilih dua kotak kukis matcha untuk rekan kerja di kantor (かいしゃのひとには、まっちゃのクッキーのはこをふたつえらびました).',
      },
      {
        questionJp: 'どうしてかぞくのおみやげにハンカチとセンスをえらびましたか。',
        questionId: 'Mengapa penulis memilih saputangan dan kipas lipat sebagai oleh-oleh keluarga?',
        options: [
          'かぞくがクッキーをたべないからです',
          'くうこうにはそれしかなかったからです',
          'ねだんがいちばんやすかったからです',
          'スーツケースがいっぱいで、おもいものがはいらないからです',
        ],
        optionsId: [
          'Karena keluarga tidak makan kukis',
          'Karena di bandara hanya ada barang itu',
          'Karena harganya paling murah',
          'Karena koper sudah penuh sehingga barang berat tidak muat',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 dan 2 menjelaskan bahwa koper sudah hampir penuh sehingga barang besar dan berat tidak muat (おおきくておもいものははいりませんから).',
      },
      {
        questionJp: 'おみやげのかみぶくろはどうしますか。',
        questionId: 'Akan diapakan tas kertas berisi oleh-oleh tersebut?',
        options: [
          'ひこうきのなかへもっていきます',
          'スーツケースのなかにいれます',
          'くうこうからゆうびんでおくります',
          'くうこうのみせにあずけます',
        ],
        optionsId: [
          'Dibawa masuk ke dalam pesawat',
          'Dimasukkan ke dalam koper',
          'Dikirim lewat pos dari bandara',
          'Dititipkan di toko bandara',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menjelaskan bahwa penulis memutuskan membawa tas kertas besar itu ke dalam pesawat agar koper tidak menjadi berat (ひこうきのなかへもっていくことにしました).',
      },
    ],
  },

  // 15
  {
    title: 'Pesta Pindah Rumah di Apartemen Teman',
    titleJp: 'ともだちのあたらしいへや',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きのう、ともだちのたかしさんがあたらしいアパートへひっこしたので、あそびにいきました。おみせでひっこしのおいわいに、しろいマグカップをふたつかっていきました。たかしさんのアパートは、えきからあるいてじゅっぷんのきれいなたてものです。へやのドアをあけると、あかるくてひろいリビングがありました。まえのへやよりずっとひろくて、おどろきました。',
        id: 'Kemarin, karena teman saya Takashi pindah ke apartemen baru, saya pergi berkunjung. Sebagai hadiah pindahan, saya membeli dua buah mug putih di toko. Apartemen Takashi adalah bangunan bersih yang berjarak sepuluh menit jalan kaki dari stasiun. Saat pintu kamar dibuka, ada ruang tamu yang terang dan luas. Saya terkejut karena jauh lebih luas daripada kamar sebelumnya.',
      },
      {
        jp: 'リビングのまんなかに、おおきいきのテーブルとグレーのソファがおいてありました。かべには、たかしさんがりょこうでとったうみのしゃしんがかざってあります。ベランダもひろくて、ちいさいはなばちがみっつならんでいました。たかしさんは「きのうやっとかぐをぜんぶならべおわったんだよ」とわらっていいました。だいどころもきれいで、りょうりがしやすそうでした。',
        id: 'Di tengah ruang tamu diletakkan meja kayu besar dan sofa abu-abu. Di dinding terpajang foto laut yang diambil Takashi saat berwisata. Balkonnya juga luas, dan berjajar tiga pot bunga kecil. Takashi berkata sambil tertawa, "Kemarin akhirnya aku selesai menata semua perabot." Dapurnya juga bersih dan tampak nyaman untuk memasak.',
      },
      {
        jp: 'わたしがしろいマグカップをわたすと、たかしさんは「ちょうどほしかったんだ、ありがとう」とよろこんでくれました。さっそくそのあたらしいマグカップで、おいしいこうちゃをいれてくれました。ふたりでソファにすわって、ケーキをたべながらにじかんぐらいはなしました。ゆうがたにかえるまえ、またつぎのやすみにもごはんをつくってたべようとやくそくしました。とてもすてきなへやでした。',
        id: 'Ketika saya menyerahkan mug putih itu, Takashi merasa senang dan berkata, "Kebetulan aku memang sedang menginginkannya, terima kasih." Ia langsung menyeduhkan teh hitam yang enak menggunakan mug baru tersebut. Kami berdua duduk di sofa dan mengobrol sekitar dua jam sambil makan kue. Sebelum pulang di sore hari, kami berjanji akan memasak dan makan bersama lagi pada liburan berikutnya. Itu adalah kamar yang sangat bagus.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはひっこしのおいわいに、なにをもっていきましたか。',
        questionId: 'Apa yang dibawa penulis sebagai hadiah pindah rumah?',
        options: [
          'ちいさいはなばちをみっつです',
          'うみのしゃしんです',
          'しろいマグカップをふたつです',
          'グレーのクッションです',
        ],
        optionsId: [
          'Tiga pot bunga kecil',
          'Foto laut',
          'Dua buah mug putih',
          'Bantal sofa abu-abu',
        ],
        answerIdx: 2,
        exp: 'Kalimat kedua paragraf 1 menjelaskan penulis membeli dua mug putih sebagai hadiah pindahan (ひっこしのおいわいに、しろいマグカップをふたつかっていきました).',
      },
      {
        questionJp: 'リビングのかべにはなにがかざってありますか。',
        questionId: 'Apa yang dipajang di dinding ruang tamu?',
        options: [
          'おおきいとけいです',
          'うみのしゃしんです',
          'はなのえです',
          'あたらしいカレンダーです',
        ],
        optionsId: [
          'Jam besar',
          'Foto laut',
          'Lukisan bunga',
          'Kalender baru',
        ],
        answerIdx: 1,
        exp: 'Kalimat kedua paragraf 2 menyebutkan di dinding terpajang foto laut yang diambil Takashi saat berwisata (かべには、たかしさんがりょこうでとったうみのしゃしんがかざってあります).',
      },
      {
        questionJp: 'ふたりはソファにすわってなにをしましたか。',
        questionId: 'Apa yang dilakukan mereka berdua sambil duduk di sofa?',
        options: [
          'ケーキをたべながらにじかんぐらいはなしました',
          'テレビをみながらばんごはんをたべました',
          'かぐをいっしょにならべました',
          'りょこうのけいかくをかきました',
        ],
        optionsId: [
          'Mengobrol sekitar dua jam sambil makan kue',
          'Makan malam sambil menonton TV',
          'Menata perabot bersama-sama',
          'Menulis rencana wisata',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyatakan bahwa mereka berdua duduk di sofa dan mengobrol sekitar dua jam sambil makan kue (ふたりでソファにすわって、ケーキをたべながらにじかんぐらいはなしました).',
      },
    ],
  },
];
