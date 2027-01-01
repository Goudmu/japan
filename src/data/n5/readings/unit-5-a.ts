import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_5_A: QuizReadingRaw[] = [
  // 1. Easy
  {
    title: 'Kamar Baru Saya',
    titleJp: 'わたしのあたらしいへや',
    level: 'easy',
    paragraphs: [
      {
        jp: 'せんしゅう、あたらしいアパートにひっこしました。わたしのへやは二かいにあります。へやはあまりひろくないですが、とてもきれいです。おおきいまどがあるので、あさはとてもあかるいです。',
        id: 'Minggu lalu, saya pindah ke apartemen baru. Kamar saya ada di lantai dua. Kamarnya tidak terlalu luas, tetapi sangat bersih. Karena ada jendela besar, paginya sangat terang.',
      },
      {
        jp: 'まどのそばにしろいつくえといすをおきました。つくえのうえにはでんきととけいがあります。いすのよこにはちいさいほんだながあります。ほんだなにはにほんごのほんがたくさんならんでいます。',
        id: 'Di dekat jendela saya meletakkan meja dan kursi putih. Di atas meja ada lampu dan jam. Di samping kursi ada rak buku kecil. Di rak buku tersusun banyak buku bahasa Jepang.',
      },
      {
        jp: 'へやのすみにはベッドがあります。ベッドのうえにあおいふとんがあります。わたしはこのへやがだいすきです。まいにちここでべんきょうしたり、おんがくをきいたりします。',
        id: 'Di sudut kamar ada tempat tidur. Di atas tempat tidur ada selimut biru. Saya sangat menyukai kamar ini. Setiap hari saya belajar dan mendengarkan musik di sini.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしのへやはどこにありますか。',
        questionId: 'Di mana kamar saya berada?',
        options: [
          'アパートの二かいです。',
          'アパートの一かいです。',
          'アパートの三かいです。',
          'がっこうのちかくです。',
        ],
        optionsId: [
          'Di lantai dua apartemen.',
          'Di lantai satu apartemen.',
          'Di lantai tiga apartemen.',
          'Di dekat sekolah.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama disebutkan 「わたしのへやは二かいにあります」(Kamar saya ada di lantai dua).',
      },
      {
        questionJp: 'つくえのうえになにがありますか。',
        questionId: 'Apa yang ada di atas meja?',
        options: [
          'ほんとノートです。',
          'あおいふとんです。',
          'でんきととけいです。',
          'テレビとラジオです。',
        ],
        optionsId: [
          'Buku dan buku catatan.',
          'Selimut biru.',
          'Lampu dan jam.',
          'TV dan radio.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis 「つくえのうえにはでんきととけいがあります」(Di atas meja ada lampu dan jam).',
      },
      {
        questionJp: 'ほんだなはどこにありますか。',
        questionId: 'Di mana rak buku berada?',
        options: [
          'ベッドのうえです。',
          'いすのよこです。',
          'まどのそとです。',
          'ドアのまえです。',
        ],
        optionsId: [
          'Di atas tempat tidur.',
          'Di samping kursi.',
          'Di luar jendela.',
          'Di depan pintu.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyebutkan 「いすのよこにはちいさいほんだながあります」(Di samping kursi ada rak buku kecil).',
      },
    ],
  },

  // 2. Easy
  {
    title: 'Belanja di Supermarket Dekat Stasiun',
    titleJp: 'えきのちかくのスーパーでかいもの',
    level: 'easy',
    paragraphs: [
      {
        jp: 'きのうのゆうがた、えきのちかくのスーパーへいきました。このスーパーはやすくて、しなものがおおいです。よる十じまであいているので、とてもべんりです。わたしはいつもここでばんごはんのざいりょうをかいます。',
        id: 'Kemarin sore, saya pergi ke supermarket dekat stasiun. Supermarket ini murah dan barangnya banyak. Karena buka sampai jam 10 malam, tempat ini sangat praktis. Saya selalu membeli bahan makan malam di sini.',
      },
      {
        jp: 'きのうはたまごをひとはこと、ぎゅうにゅうをいっぽんかいました。それから、あかいりんごをみっつと、やさいもすこしかいました。たまごは二百五十えんで、ぎゅうにゅうは二百えんでした。りんごはみっつで三百えんでした。',
        id: 'Kemarin saya membeli satu kotak telur dan satu botol susu. Lalu, saya juga membeli tiga buah apel merah dan sedikit sayuran. Telur harganya 250 yen, dan susu 200 yen. Tiga apel harganya 300 yen.',
      },
      {
        jp: 'ぜんぶで千二百えんでした。レジでさいふから二千えんをだしました。てんいんさんは八百えんのおつりをくれました。にもつがおもかったですが、たのしくかえりました。',
        id: 'Semuanya 1.200 yen. Di kasir saya mengeluarkan 2.000 yen dari dompet. Pegawai toko memberikan kembalian 800 yen. Barang belanjaannya berat, tetapi saya pulang dengan senang.',
      },
    ],
    questions: [
      {
        questionJp: 'スーパーはなんじまであいていますか。',
        questionId: 'Sampai jam berapa supermarket itu buka?',
        options: [
          'よる七じまでです。',
          'よる八じまでです。',
          'よる九じまでです。',
          'よる十じまでです。',
        ],
        optionsId: [
          'Sampai jam 7 malam.',
          'Sampai jam 8 malam.',
          'Sampai jam 9 malam.',
          'Sampai jam 10 malam.',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyatakan 「よる十じまであいている」(buka sampai jam 10 malam).',
      },
      {
        questionJp: 'りんごはいくつでいくらでしたか。',
        questionId: 'Berapa banyak apel yang dibeli dan berapa harganya?',
        options: [
          'みっつで三百えんでした。',
          'ふたつで二百えんでした。',
          'みっつで二百五十えんでした。',
          'よっつで三百えんでした。',
        ],
        optionsId: [
          'Tiga buah seharga 300 yen.',
          'Dua buah seharga 200 yen.',
          'Tiga buah seharga 250 yen.',
          'Empat buah seharga 300 yen.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua tertulis 「りんごはみっつで三百えんでした」(Tiga apel harganya 300 yen).',
      },
      {
        questionJp: 'おつりはいくらでしたか。',
        questionId: 'Berapa uang kembaliannya?',
        options: [
          '二百えんでした。',
          '五百えんでした。',
          '八百えんでした。',
          '千二百えんでした。',
        ],
        optionsId: [
          '200 yen.',
          '500 yen.',
          '800 yen.',
          '1.200 yen.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyebutkan 「てんいんさんは八百えんのおつりをくれました」(Pegawai toko memberi kembalian 800 yen).',
      },
    ],
  },

  // 3. Easy
  {
    title: 'Kemeja Putih untuk Hari Senin',
    titleJp: 'げつようびのしろいシャツ',
    level: 'easy',
    paragraphs: [
      {
        jp: 'らいしゅうのげつようびから、あたらしいアルバイトがはじまります。てんちょうに「しろいシャツとくろいズボンをきてください」といわれました。くろいズボンはうちにあります。でも、しろいシャツはまだもっていません。',
        id: 'Mulai Senin minggu depan, kerja paruh waktu baru saya dimulai. Manajer toko berkata, "Tolong pakai kemeja putih dan celana hitam." Celana hitam sudah ada di rumah. Namun, saya belum punya kemeja putih.',
      },
      {
        jp: 'それで、にちようびにまちのふくやへいきました。みせにはいろいろなシャツがありました。はじめにMサイズをきましたが、すこしちいさかったです。つぎにLサイズをきました。',
        id: 'Karena itu, pada hari Minggu saya pergi ke toko pakaian di kota. Di toko ada bermacam-macam kemeja. Pertama saya mencoba ukuran M, tetapi agak kecil. Berikutnya saya mencoba ukuran L.',
      },
      {
        jp: 'Lサイズはちょうどよかったです。ねだんは千八百えんでした。やすくてきやすかったので、二まいかいました。あしたからアルバイトをがんばります。',
        id: 'Ukuran L sangat pas. Harganya 1.800 yen. Karena murah dan nyaman dipakai, saya membeli dua lembar. Mulai besok saya akan semangat kerja paruh waktu.',
      },
    ],
    questions: [
      {
        questionJp: 'アルバイトのとき、なにをきますか。',
        questionId: 'Apa yang dipakai saat kerja paruh waktu?',
        options: [
          'あおいシャツとしろいズボンです。',
          'しろいシャツとくろいズボンです。',
          'くろいシャツとあおいズボンです。',
          'しろいセーターとくろいスカートです。',
        ],
        optionsId: [
          'Kemeja biru dan celana putih.',
          'Kemeja putih dan celana hitam.',
          'Kemeja hitam dan celana biru.',
          'Sweter putih dan rok hitam.',
        ],
        answerIdx: 1,
        exp: 'Manajer toko meminta 「しろいシャツとくろいズボンをきてください」(memakai kemeja putih dan celana hitam).',
      },
      {
        questionJp: 'Mサイズのシャツはどうでしたか。',
        questionId: 'Bagaimana kemeja ukuran M?',
        options: [
          'ちょうどよかったです。',
          'すこしおおきかったです。',
          'とてもたかかったです。',
          'すこしちいさかったです。',
        ],
        optionsId: [
          'Sangat pas.',
          'Agak besar.',
          'Sangat mahal.',
          'Agak kecil.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyebutkan 「はじめにMサイズをきましたが、すこしちいさかったです」(Pertama saya coba ukuran M, tapi agak kecil).',
      },
      {
        questionJp: 'シャツをなんまいかいましたか。',
        questionId: 'Berapa lembar kemeja yang dibeli?',
        options: [
          '二まいかいました。',
          '一まいかいました。',
          '三まいかいました。',
          'かいませんでした。',
        ],
        optionsId: [
          'Membeli dua lembar.',
          'Membeli satu lembar.',
          'Membeli tiga lembar.',
          'Tidak membeli.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan 「やすくてきやすかったので、二まいかいました」(Karena murah dan nyaman dipakai, saya membeli dua lembar).',
      },
    ],
  },

  // 4. Easy
  {
    title: 'Payung Merah di Hari Hujan',
    titleJp: 'あめのひのあかいかさ',
    level: 'easy',
    paragraphs: [
      {
        jp: 'けさ、いえをでたときはいいおてんきでした。だから、わたしはかさをもっていきませんでした。でも、ごご三じごろからきゅうにあめがふりはじめました。かぜもすこしつよくなりました。',
        id: 'Tadi pagi, ketika saya keluar rumah cuacanya cerah. Karena itu, saya tidak membawa payung. Namun, sekitar jam 3 sore tiba-tiba hujan mulai turun. Anginnya juga menjadi agak kencang.',
      },
      {
        jp: 'がっこうのじゅぎょうがおわったあと、えきまであるかなければなりませんでした。でも、かさがなかったのでこまりました。そこで、がっこうのまえのコンビニへはいりました。みせのいりぐちにいろいろな色のかさがありました。',
        id: 'Setelah pelajaran sekolah selesai, saya harus berjalan kaki ke stasiun. Namun, saya bingung karena tidak punya payung. Lalu, saya masuk ke minimarket di depan sekolah. Di pintu masuk toko ada payung dengan berbagai warna.',
      },
      {
        jp: 'しろいかさとあかいかさとくろいかさがありました。わたしはあかいかさがすきなので、あかいかさをえらびました。ねだんは六百えんでした。あたらしいかさをさして、ぬれないでうちへかえりました。',
        id: 'Ada payung putih, payung merah, dan payung hitam. Karena saya suka payung merah, saya memilih payung merah. Harganya 600 yen. Saya memakai payung baru itu dan pulang ke rumah tanpa basah.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてかさをもっていきませんでしたか。',
        questionId: 'Mengapa tokoh tidak membawa payung?',
        options: [
          'かさをわすれたからです。',
          'かさがこわれたからです。',
          'あさはいいおてんきだったからです。',
          'あめがすきだからです。',
        ],
        optionsId: [
          'Karena lupa membawa payung.',
          'Karena payungnya rusak.',
          'Karena paginya cuaca cerah.',
          'Karena suka hujan.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menjelaskan 「けさ、いえをでたときはいいおてんきでした。だから、わたしはかさをもっていきませんでした」(Pagi hari cuaca cerah, jadi tidak membawa payung).',
      },
      {
        questionJp: 'どこでかさをかいましたか。',
        questionId: 'Di mana tokoh membeli payung?',
        options: [
          'えきのスーパーです。',
          'がっこうのまえのコンビニです。',
          'まちのデパートです。',
          'ちかくのふくやです。',
        ],
        optionsId: [
          'Supermarket di stasiun.',
          'Minimarket di depan sekolah.',
          'Department store di kota.',
          'Toko pakaian terdekat.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua tertulis 「がっこうのまえのコンビニへはいりました」(Saya masuk ke minimarket di depan sekolah).',
      },
      {
        questionJp: 'あかいかさはいくらでしたか。',
        questionId: 'Berapa harga payung merah itu?',
        options: [
          '三百えんでした。',
          '四百えんでした。',
          '五百えんでした。',
          '六百えんでした。',
        ],
        optionsId: [
          '300 yen.',
          '400 yen.',
          '500 yen.',
          '600 yen.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyebutkan 「ねだんは六百えんでした」(Harganya 600 yen).',
      },
    ],
  },

  // 5. Easy
  {
    title: 'Hadiah Ulang Tahun untuk Ibu',
    titleJp: 'ははのたんじょうびプレゼント',
    level: 'easy',
    paragraphs: [
      {
        jp: 'らいしゅうのもくようびはははのたんじょうびです。わたしはははになにかプレゼントをかいたいとおもいました。はははさむいひにいつもセーターをきます。だから、あたたかいセーターをかうことにしました。',
        id: 'Kamis minggu depan adalah ulang tahun ibu. Saya ingin membelikan sesuatu sebagai hadiah untuk ibu. Pada hari dingin, ibu selalu memakai sweter. Oleh karena itu, saya memutuskan membeli sweter yang hangat.',
      },
      {
        jp: 'どようびにひとりでデパートへいきました。二かいのふくうりばにはきれいなセーターがたくさんありました。あかいセーターときいろいセーターをみました。はははきいろがいちばんすきなので、きいろいセーターにしました。',
        id: 'Pada hari Sabtu saya pergi sendirian ke department store. Di bagian pakaian lantai dua ada banyak sweter yang bagus. Saya melihat sweter merah dan sweter kuning. Karena ibu paling suka warna kuning, saya memilih sweter kuning.',
      },
      {
        jp: 'セーターは四千円でした。てんいんさんにきれいなはこにいれてもらいました。そして、あかいリボンもつけてもらいました。もくようびにははにわたすのがとてもたのしみです。',
        id: 'Sweternya seharga 4.000 yen. Saya meminta pegawai toko memasukkannya ke kotak yang cantik. Lalu, saya juga minta dipasangkan pita merah. Saya sangat tidak sabar memberikannya kepada ibu pada hari Kamis.',
      },
    ],
    questions: [
      {
        questionJp: 'ははのたんじょうびはいつですか。',
        questionId: 'Kapan ulang tahun ibu?',
        options: [
          'らいしゅうのもくようびです。',
          'らいしゅうのどようびです。',
          'こんしゅうのもくようびです。',
          'こんしゅうのにちようびです。',
        ],
        optionsId: [
          'Kamis minggu depan.',
          'Sabtu minggu depan.',
          'Kamis minggu ini.',
          'Minggu pekan ini.',
        ],
        answerIdx: 0,
        exp: 'Kalimat pertama menyebutkan 「らいしゅうのもくようびはははのたんじょうびです」(Kamis minggu depan adalah ulang tahun ibu).',
      },
      {
        questionJp: 'なにいろのセーターをかいましたか。',
        questionId: 'Sweter warna apa yang dibeli?',
        options: [
          'あかいセーターです。',
          'あおいセーターです。',
          'しろいセーターです。',
          'きいろいセーターです。',
        ],
        optionsId: [
          'Sweter merah.',
          'Sweter biru.',
          'Sweter putih.',
          'Sweter kuning.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyebutkan 「はははきいろがいちばんすきなので、きいろいセーターにしました」(Karena ibu paling suka kuning, saya memilih sweter kuning).',
      },
      {
        questionJp: 'セーターはいくらでしたか。',
        questionId: 'Berapa harga sweter itu?',
        options: [
          '三千円でした。',
          '四千円でした。',
          '五千円でした。',
          '二千円でした。',
        ],
        optionsId: [
          '3.000 yen.',
          '4.000 yen.',
          '5.000 yen.',
          '2.000 yen.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan 「セーターは四千円でした」(Sweternya seharga 4.000 yen).',
      },
    ],
  },

  // 6. Easy
  {
    title: 'Sepatu Olahraga yang Baru',
    titleJp: 'あたらしいくつ',
    level: 'easy',
    paragraphs: [
      {
        jp: 'わたしはまいあさこうえんをはしります。いまはいているくつは二ねんまえにかいました。すこしふるくなって、そこがすりへりました。だから、きのうあたらしいくつをかいにいきました。',
        id: 'Saya berlari di taman setiap pagi. Sepatu yang saya pakai sekarang dibeli dua tahun lalu. Sepatunya sudah agak tua dan solnya aus. Oleh karena itu, kemarin saya pergi membeli sepatu baru.',
      },
      {
        jp: 'まちのくつやにはいろいろなスポーツのくつがありました。わたしはくろいデザインがきにいりました。てんいんさんに「二十五センチはありますか」とききました。てんいんさんはすぐにもってきてくれました。',
        id: 'Di toko sepatu di kota ada bermacam-macam sepatu olahraga. Saya menyukai desain berwarna hitam. Saya bertanya kepada pegawai toko, "Apakah ada ukuran 25 cm?" Pegawai toko langsung membawakannya untuk saya.',
      },
      {
        jp: 'はいてみると、とてもかるくてあるきやすかったです。ねだんは五千五百えんでした。ちょっとたかかったですが、じょうぶなのでかいました。あしたのあさからこのくつをはいてはしります。',
        id: 'Ketika dicoba pakai, terasa sangat ringan dan mudah dipakai berjalan. Harganya 5.500 yen. Agak mahal, tetapi karena kuat saya membelinya. Mulai besok pagi saya akan memakai sepatu ini untuk berlari.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてあたらしいくつをかいましたか。',
        questionId: 'Mengapa tokoh membeli sepatu baru?',
        options: [
          'くつをなくしたからです。',
          'いろがすきではないからです。',
          'いまのくつがふるくなったからです。',
          'ともだちにあげるからです。',
        ],
        optionsId: [
          'Karena sepatunya hilang.',
          'Karena tidak suka warnanya.',
          'Karena sepatu yang sekarang sudah tua.',
          'Karena akan diberikan kepada teman.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「すこしふるくなって、そこがすりへりました。だから、きのうあたらしいくつをかいにいきました」(Sudah agak tua dan solnya aus, jadi membeli yang baru).',
      },
      {
        questionJp: 'くつのサイズはなんセンチですか。',
        questionId: 'Berapa sentimeter ukuran sepatunya?',
        options: [
          '二十五センチです。',
          '二十三センチです。',
          '二十四センチです。',
          '二十六センチです。',
        ],
        optionsId: [
          '25 cm.',
          '23 cm.',
          '24 cm.',
          '26 cm.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua, tokoh bertanya 「二十五センチはありますか」(Apakah ada ukuran 25 cm?) dan langsung mencobanya.',
      },
      {
        questionJp: 'あたらしいくつはどうでしたか。',
        questionId: 'Bagaimana sepatu baru tersebut?',
        options: [
          'おもくてたかかったです。',
          'やすくてちいさかったです。',
          'しろくてきれいでした。',
          'かるくてあるきやすかったです。',
        ],
        optionsId: [
          'Berat dan mahal.',
          'Murah dan kecil.',
          'Putih dan bersih.',
          'Ringan dan mudah dipakai berjalan.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyatakan 「はいてみると、とてもかるくてあるきやすかったです」(Saat dicoba, sangat ringan dan nyaman dipakai berjalan).',
      },
    ],
  },

  // 7. Easy
  {
    title: 'Mengirim Surat di Kantor Pos',
    titleJp: 'ゆうびんきょくでてがみをだす',
    level: 'easy',
    paragraphs: [
      {
        jp: 'わたしにはほっかいどうにすんでいるともだちがいます。なまえはゆみさんです。きのうのよる、ゆみさんにてがみをかきました。とうきょうのせいかつや、あたらしいがっこうのことをかきました。',
        id: 'Saya punya teman yang tinggal di Hokkaido. Namanya Yumi. Kemarin malam, saya menulis surat kepada Yumi. Saya menulis tentang kehidupan di Tokyo dan sekolah baru saya.',
      },
      {
        jp: 'きょうのひるやすみに、がっこうのちかくのゆうびんきょくへいきました。ゆうびんきょくはすこしこんでいました。五ふんくらいまってから、まどぐちへいきました。わたしはきってを一まいかいました。',
        id: 'Pada jam istirahat siang hari ini, saya pergi ke kantor pos dekat sekolah. Kantor posnya agak ramai. Setelah menunggu sekitar 5 menit, saya pergi ke loket. Saya membeli satu lembar perangko.',
      },
      {
        jp: 'きっては百十えんでした。はなのえがかいてあるかわいいきってでした。ふうとうにきってをはって、ゆうびんきょくのひとにわたしました。「三にちくらいでつきますよ」といわれました。ゆみさんのへんじがたのしみです。',
        id: 'Perangkonya seharga 110 yen. Itu perangko lucu yang ada gambar bunganya. Saya menempelkan perangko pada amplop lalu menyerahkannya kepada petugas kantor pos. Petugas berkata, "Akan sampai dalam sekitar 3 hari." Saya menantikan balasan Yumi.',
      },
    ],
    questions: [
      {
        questionJp: 'ゆみさんはどこにすんでいますか。',
        questionId: 'Di mana Yumi tinggal?',
        options: [
          'とうきょうです。',
          'ほっかいどうです。',
          'おおさかです。',
          'きょうとです。',
        ],
        optionsId: [
          'Tokyo.',
          'Hokkaido.',
          'Osaka.',
          'Kyoto.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan 「わたしにはほっかいどうにすんでいるともだちがいます。なまえはゆみさんです」(Teman yang tinggal di Hokkaido bernama Yumi).',
      },
      {
        questionJp: 'きってはいくらでしたか。',
        questionId: 'Berapa harga perangkonya?',
        options: [
          '八十えんでした。',
          '百えんでした。',
          '百十えんでした。',
          '二百えんでした。',
        ],
        optionsId: [
          '80 yen.',
          '100 yen.',
          '110 yen.',
          '200 yen.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyatakan 「きっては百十えんでした」(Perangkonya seharga 110 yen).',
      },
      {
        questionJp: 'てがみはなんにちくらいでつきますか。',
        questionId: 'Kira-kira berapa hari surat itu akan sampai?',
        options: [
          '三にちくらいです。',
          '一にちくらいです。',
          '五にちくらいです。',
          '一しゅうかんくらいです。',
        ],
        optionsId: [
          'Sekitar 3 hari.',
          'Sekitar 1 hari.',
          'Sekitar 5 hari.',
          'Sekitar 1 minggu.',
        ],
        answerIdx: 0,
        exp: 'Petugas kantor pos mengatakan 「三にちくらいでつきますよ」(Akan sampai dalam sekitar 3 hari).',
      },
    ],
  },

  // 8. Easy
  {
    title: 'Kacamata Baru Ayah',
    titleJp: 'ちちのあたらしいめがね',
    level: 'easy',
    paragraphs: [
      {
        jp: 'ちちはまいにちしんぶんをよむとき、めがねをかけます。でも、おとといのあさ、ちちのめがねがこわれてしまいました。ゆかにおとしてしまったのです。めがねがないと、ちいさいじがよくみえません。',
        id: 'Ayah memakai kacamata setiap hari saat membaca koran. Namun, kemarin lusa pagi, kacamata ayah rusak. Beliau menjatuhkannya ke lantai. Tanpa kacamata, huruf kecil tidak terlihat jelas.',
      },
      {
        jp: 'きょうはにちようびなので、わたしはちちといっしょにめがねやへいきました。みせのなかには、くろやちゃいろやあおいめがねがたくさんありました。ちちはいろいろなめがねをかけてみました。わたしは「あおいめがねがよくにあいますよ」といいました。',
        id: 'Karena hari ini Minggu, saya pergi ke toko kacamata bersama ayah. Di dalam toko ada banyak kacamata warna hitam, cokelat, dan biru. Ayah mencoba memakai berbagai kacamata. Saya berkata, "Kacamata biru sangat cocok untuk Ayah."',
      },
      {
        jp: 'ちちもあおいめがねがきにいりました。とてもかるくてかけやすいめがねでした。三十分くらいまってから、あたらしいめがねをもらいました。うちへかえって、ちちはうれしそうにしんぶんをよみました。',
        id: 'Ayah juga menyukai kacamata biru itu. Itu kacamata yang sangat ringan dan nyaman dipakai. Setelah menunggu sekitar 30 menit, kami menerima kacamata baru itu. Sesampainya di rumah, ayah membaca koran dengan gembira.',
      },
    ],
    questions: [
      {
        questionJp: 'ちちのめがねはいつこわれましたか。',
        questionId: 'Kapan kacamata ayah rusak?',
        options: [
          'きょうのあさです。',
          'きのうのよるです。',
          'せんしゅうのにちようびです。',
          'おとといのあさです。',
        ],
        optionsId: [
          'Tadi pagi.',
          'Kemarin malam.',
          'Hari Minggu minggu lalu.',
          'Kemarin lusa pagi.',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebutkan 「おとといのあさ、ちちのめがねがこわれてしまいました」(Kemarin lusa pagi, kacamata ayah rusak).',
      },
      {
        questionJp: 'ちちはなにいろのめがねをかいましたか。',
        questionId: 'Kacamata warna apa yang dibeli ayah?',
        options: [
          'くろいめがねです。',
          'あおいめがねです。',
          'ちゃいろいめがねです。',
          'あかいめがねです。',
        ],
        optionsId: [
          'Kacamata hitam.',
          'Kacamata biru.',
          'Kacamata cokelat.',
          'Kacamata merah.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan 「ちちもあおいめがねがきにいりました」(Ayah juga menyukai kacamata biru itu).',
      },
      {
        questionJp: 'みせでどのくらいまちましたか。',
        questionId: 'Berapa lama mereka menunggu di toko?',
        options: [
          '十分くらいです。',
          '二十分くらいです。',
          '三十分くらいです。',
          '一じかんくらいです。',
        ],
        optionsId: [
          'Sekitar 10 menit.',
          'Sekitar 20 menit.',
          'Sekitar 30 menit.',
          'Sekitar 1 jam.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「三十分くらいまってから、あたらしいめがねをもらいました」(Setelah menunggu sekitar 30 menit, menerima kacamata baru).',
      },
    ],
  },

  // 9. Easy
  {
    title: 'Dompet yang Tertinggal di Kamar',
    titleJp: 'へやにわすれたさいふ',
    level: 'easy',
    paragraphs: [
      {
        jp: 'けさ、あさごはんのパンがありませんでした。だから、わたしはちかくのコンビニへかいものにいきました。いえからコンビニまではあるいて三分くらいです。かばんをもたないで、ポケットにけいたいだけいれてでかけました。',
        id: 'Tadi pagi, tidak ada roti untuk sarapan. Karena itu, saya pergi berbelanja ke minimarket terdekat. Dari rumah ke minimarket sekitar 3 menit berjalan kaki. Saya keluar tanpa membawa tas, hanya memasukkan ponsel ke saku.',
      },
      {
        jp: 'コンビニでサンドイッチとあたたかいコーヒーをえらびました。ぜんぶで四百八十えんでした。レジでおかねをはらおうとしましたが、ポケットにさいふがありませんでした。わたしはびっくりしました。',
        id: 'Di minimarket saya memilih roti lapis dan kopi hangat. Semuanya 480 yen. Saya hendak membayar di kasir, tetapi dompet tidak ada di saku. Saya sangat terkejut.',
      },
      {
        jp: 'てんいんさんに「すみません、さいふをわすれました」といいました。いそいでいえへもどると、ちゃいろいさいふがつくえのうえにありました。もういちどコンビニへいって、ぶじにパンとコーヒーをかいました。それから、いえでおいしくあさごはんをたべました。',
        id: 'Saya berkata kepada pegawai toko, "Maaf, saya lupa dompet." Saat bergegas pulang ke rumah, dompet cokelat saya ada di atas meja. Saya pergi ke minimarket sekali lagi dan berhasil membeli roti dan kopi. Setelah itu, saya menikmati sarapan dengan lezat di rumah.',
      },
    ],
    questions: [
      {
        questionJp: 'コンビニでなにをかおうとしましたか。',
        questionId: 'Apa yang hendak dibeli di minimarket?',
        options: [
          'サンドイッチとコーヒーです。',
          'おにぎりとおちゃです。',
          'たまごとぎゅうにゅうです。',
          'ケーキとジュースです。',
        ],
        optionsId: [
          'Roti lapis dan kopi.',
          'Onigiri dan teh.',
          'Telur dan susu.',
          'Kue dan jus.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyebutkan 「コンビニでサンドイッチとあたたかいコーヒーをえらびました」(Memilih roti lapis dan kopi hangat).',
      },
      {
        questionJp: 'さいふはどこにありましたか。',
        questionId: 'Di mana dompetnya berada?',
        options: [
          'かばんのなかです。',
          'ポケットのなかです。',
          'つくえのうえです。',
          'ベッドのしたです。',
        ],
        optionsId: [
          'Di dalam tas.',
          'Di dalam saku.',
          'Di atas meja.',
          'Di bawah tempat tidur.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyatakan 「ちゃいろいさいふがつくえのうえにありました」(Dompet cokelat ada di atas meja).',
      },
      {
        questionJp: 'ぜんぶでいくらでしたか。',
        questionId: 'Berapa total harganya?',
        options: [
          '三百えんでした。',
          '三百八十えんでした。',
          '四百えんでした。',
          '四百八十えんでした。',
        ],
        optionsId: [
          '300 yen.',
          '380 yen.',
          '400 yen.',
          '480 yen.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyebutkan 「ぜんぶで四百八十えんでした」(Semuanya 480 yen).',
      },
    ],
  },

  // 10. Easy
  {
    title: 'Memakai Kimono di Musim Panas',
    titleJp: 'なつにきものをきる',
    level: 'easy',
    paragraphs: [
      {
        jp: 'きのうのよる、まちでおまつりがありました。わたしはともだちのさきさんといっしょにいきました。ふたりともなつのきものをきました。わたしはみずいろのきもので、さきさんはピンクのきものでした。',
        id: 'Kemarin malam, ada festival di kota. Saya pergi bersama teman saya, Saki. Kami berdua memakai kimono musim panas. Saya memakai kimono biru muda, dan Saki memakai kimono merah muda.',
      },
      {
        jp: 'わたしはひとりでうまくきられなかったので、ははにてつだってもらいました。きものにはあかいおびをしめました。くつはふつうのくつではなく、げたをはきました。あるくとカランコロンといいおとがしました。',
        id: 'Karena saya tidak bisa memakainya sendiri dengan baik, saya dibantu oleh ibu. Pada kimono saya memakai obi merah. Alas kakinya bukan sepatu biasa, melainkan memakai geta. Saat berjalan, terdengar bunyi "karan-koron" yang menyenangkan.',
      },
      {
        jp: 'おまつりではたこやきとかきごおりをたべました。きれいなはなびもたくさんみました。さきさんとしゃしんを十まいぐらいとりました。なつのとてもいいおもいでになりました。',
        id: 'Di festival kami makan takoyaki dan es serut. Kami juga melihat banyak kembang api yang indah. Saya berfoto sekitar 10 lembar bersama Saki. Itu menjadi kenangan musim panas yang sangat indah.',
      },
    ],
    questions: [
      {
        questionJp: 'さきさんはなにいろのきものをきましたか。',
        questionId: 'Kimono warna apa yang dipakai Saki?',
        options: [
          'みずいろのきものです。',
          'ピンクのきものです。',
          'あかいきものです。',
          'しろいきものです。',
        ],
        optionsId: [
          'Kimono biru muda.',
          'Kimono merah muda.',
          'Kimono merah.',
          'Kimono putih.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan 「さきさんはピンクのきものでした」(Saki memakai kimono merah muda).',
      },
      {
        questionJp: 'だれがきものをきるのをてつだいましたか。',
        questionId: 'Siapa yang membantu memakai kimono?',
        options: [
          'ははです。',
          'さきさんです。',
          'あねです。',
          'そぼです。',
        ],
        optionsId: [
          'Ibu.',
          'Saki.',
          'Kakak perempuan.',
          'Nenek.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyatakan 「ははにてつだってもらいました」(Saya dibantu oleh ibu).',
      },
      {
        questionJp: 'おまつりでなにをたべましたか。',
        questionId: 'Apa yang mereka makan di festival?',
        options: [
          'すしとてんぷらです。',
          'ラーメンとぎょうざです。',
          'たこやきとかきごおりです。',
          'カレーとサラダです。',
        ],
        optionsId: [
          'Sushi dan tempura.',
          'Ramen dan gyoza.',
          'Takoyaki dan es serut.',
          'Kari dan salad.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyebutkan 「おまつりではたこやきとかきごおりをたべました」(Di festival makan takoyaki dan es serut).',
      },
    ],
  },

  // 11. Easy
  {
    title: 'Membersihkan Ruang Tamu Bersama',
    titleJp: 'かぞくでへやのそうじ',
    level: 'easy',
    paragraphs: [
      {
        jp: 'きょうはにちようびです。あさ九じから、かぞくみんなでいまのそうじをしました。ちちはまどをきれいにふきました。はははそうじきでゆかをそうじしました。',
        id: 'Hari ini hari Minggu. Mulai jam 9 pagi, seluruh keluarga membersihkan ruang keluarga. Ayah mengelap jendela sampai bersih. Ibu membersihkan lantai dengan penyedot debu.',
      },
      {
        jp: 'わたしはテーブルのうえをかたづけました。それから、おおきいテレビとほんだなのほこりをとりました。おとうとはソファのうえにあるざっしやクッションをきれいにならべました。みんなでやると、とてもはやかったです。',
        id: 'Saya merapikan bagian atas meja. Lalu, saya membersihkan debu di TV besar dan rak buku. Adik laki-laki merapikan majalah dan bantal yang ada di atas sofa. Kalau dikerjakan bersama-sama, sangat cepat selesai.',
      },
      {
        jp: '十じはんにそうじがおわりました。ははがテーブルのうえにしろいはなをかざりました。へやがとてもきもちよくなりました。そのあと、みんなでつめたいおちゃをのみながらケーキをたべました。',
        id: 'Jam setengah sebelas kegiatan bersih-bersih selesai. Ibu menghias bunga putih di atas meja. Ruangan menjadi sangat nyaman. Setelah itu, kami semua makan kue sambil minum teh dingin.',
      },
    ],
    questions: [
      {
        questionJp: 'ちちはなにをしましたか。',
        questionId: 'Apa yang dilakukan ayah?',
        options: [
          'ゆかをそうじしました。',
          'テーブルをかたづけました。',
          'はなをかざりました。',
          'まどをふきました。',
        ],
        optionsId: [
          'Membersihkan lantai.',
          'Merapikan meja.',
          'Menghias bunga.',
          'Mengelap jendela.',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebutkan 「ちちはまどをきれいにふきました」(Ayah mengelap jendela sampai bersih).',
      },
      {
        questionJp: 'おとうとはどこをきれいにしましたか。',
        questionId: 'Bagian mana yang dirapikan adik laki-laki?',
        options: [
          'ほんだなです。',
          'ソファのうえです。',
          'テレビのまえです。',
          'まどのそばです。',
        ],
        optionsId: [
          'Rak buku.',
          'Di atas sofa.',
          'Di depan TV.',
          'Di dekat jendela.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyatakan 「おとうとはソファのうえにあるざっしやクッションをきれいにならべました」(Adik merapikan majalah dan bantal di atas sofa).',
      },
      {
        questionJp: 'そうじはなんじにおわりましたか。',
        questionId: 'Jam berapa kegiatan bersih-bersih selesai?',
        options: [
          '十じはんです。',
          '九じはんです。',
          '十じです。',
          '十一じです。',
        ],
        optionsId: [
          'Jam 10.30.',
          'Jam 9.30.',
          'Jam 10.00.',
          'Jam 11.00.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyebutkan 「十じはんにそうじがおわりました」(Jam 10.30 bersih-bersih selesai).',
      },
    ],
  },

  // 12. Easy
  {
    title: 'Topi Putih untuk Pergi ke Taman',
    titleJp: 'こうえんへいくしろいぼうし',
    level: 'easy',
    paragraphs: [
      {
        jp: 'きょうのどようびは、とてもあつくてはれていました。わたしはひるごろから、ともだちとこうえんへあそびにいくやくそくがありました。でも、ひざしがつよかったので、ぼうしをかぶっていきたいとおもいました。うちのぼうしはふるくてよごれていました。',
        id: 'Hari Sabtu ini sangat panas dan cerah. Saya ada janji pergi bermain ke taman bersama teman mulai sekitar siang. Namun, karena sinar matahari terik, saya ingin pergi memakai topi. Topi di rumah sudah tua dan kotor.',
      },
      {
        jp: 'それで、こうえんへいくまえに、えきのちかくのぼうしやへよりました。みせにはあおいぼうしやみどりのぼうし、しろいぼうしがありました。わたしはすずしそうなしろいぼうしをえらびました。ねだんは千五百えんでした。',
        id: 'Karena itu, sebelum pergi ke taman, saya mampir ke toko topi dekat stasiun. Di toko ada topi biru, topi hijau, dan topi putih. Saya memilih topi putih yang tampak sejuk. Harganya 1.500 yen.',
      },
      {
        jp: 'あたらしいぼうしをかぶって、こうえんへいきました。ともだちは「そのしろいぼうし、とてもかわいいね」といってくれました。あつかったですが、ぼうしのおかげでたのしくさんぽができました。きょうこのぼうしをかってほんとうによかったです。',
        id: 'Saya memakai topi baru itu lalu pergi ke taman. Teman saya berkata, "Topi putih itu sangat manis, ya." Walaupun panas, berkat topi itu kami bisa berjalan-jalan dengan menyenangkan. Sungguh bagus saya membeli topi ini hari ini.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてあたらしいぼうしをかいましたか。',
        questionId: 'Mengapa tokoh membeli topi baru?',
        options: [
          'あめがふっていたからです。',
          'ぼうしをなくしたからです。',
          'うちのぼうしがふるくてよごれていたからです。',
          'ともだちにおなじぼうしをかいたかったからです。',
        ],
        optionsId: [
          'Karena sedang turun hujan.',
          'Karena kehilangan topi.',
          'Karena topi di rumah sudah tua dan kotor.',
          'Karena ingin membeli topi yang sama dengan teman.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「うちのぼうしはふるくてよごれていました」(Topi di rumah sudah tua dan kotor).',
      },
      {
        questionJp: 'ぼうしはいくらでしたか。',
        questionId: 'Berapa harga topinya?',
        options: [
          '五百えんでした。',
          '千円でした。',
          '二千円でした。',
          '千五百えんでした。',
        ],
        optionsId: [
          '500 yen.',
          '1.000 yen.',
          '2.000 yen.',
          '1.500 yen.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyatakan 「ねだんは千五百えんでした」(Harganya 1.500 yen).',
      },
      {
        questionJp: 'ともだちとどこへいきましたか。',
        questionId: 'Ke mana tokoh pergi bersama teman?',
        options: [
          'うみです。',
          'こうえんです。',
          'デパートです。',
          'としょかんです。',
        ],
        optionsId: [
          'Pantai.',
          'Taman.',
          'Department store.',
          'Perpustakaan.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama dan ketiga menjelaskan tokoh pergi bersama teman ke taman (こうえん).',
      },
    ],
  },

  // 13. Easy
  {
    title: 'Oleh-Oleh dari Kyoto',
    titleJp: 'きょうとのおみやげ',
    level: 'easy',
    paragraphs: [
      {
        jp: 'きのう、だいがくのともだちのけんじさんから、きょうとのおみやげをもらいました。けんじさんはせんしゅう、かぞくときょうとへりょこうにいきました。おてらをみたり、おいしいものをたべたりして、とてもたのしかったそうです。しゃしんもたくさんみせてくれました。',
        id: 'Kemarin, saya menerima oleh-oleh dari Kyoto dari teman kuliah saya, Kenji. Minggu lalu, Kenji pergi berwisata ke Kyoto bersama keluarganya. Katanya sangat menyenangkan karena melihat kuil dan makan makanan enak. Dia juga memperlihatkan banyak foto kepada saya.',
      },
      {
        jp: 'おみやげはまっちゃのおかしと、ちいさいみどりのふくろでした。おかしのはこには、きれいなもみじのえがかいてありました。みどりのふくろはハンカチやさいふをいれるのにちょうどいいおおきさです。わたしは「ありがとう」といってうけとりました。',
        id: 'Oleh-olehnya adalah kue matcha dan tas kain kecil berwarna hijau. Di kotak kuenya ada gambar daun musim gugur yang indah. Tas hijau itu ukurannya pas untuk memasukkan saputangan dan dompet. Saya menerimanya sambil mengucapkan "Terima kasih."',
      },
      {
        jp: 'よる、かぞくみんなでまっちゃのおかしをたべました。あまくて、すこしにがくて、とてもおいしかったです。ははも「これはおいしいね」とよろこびました。つぎのやすみには、わたしもきょうとへいきたいです。',
        id: 'Malamnya, seluruh keluarga makan kue matcha bersama. Rasanya manis, sedikit pahit, dan sangat enak. Ibu juga senang dan berkata, "Ini enak sekali, ya." Pada liburan berikutnya, saya juga ingin pergi ke Kyoto.',
      },
    ],
    questions: [
      {
        questionJp: 'けんじさんはだれときょうとへいきましたか。',
        questionId: 'Dengan siapa Kenji pergi ke Kyoto?',
        options: [
          'かぞくといきました。',
          'ひとりでいきました。',
          'わたしといきました。',
          'せんせいといきました。',
        ],
        optionsId: [
          'Pergi bersama keluarga.',
          'Pergi sendirian.',
          'Pergi bersama saya.',
          'Pergi bersama guru.',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan 「けんじさんはせんしゅう、かぞくときょうとへりょこうにいきました」(Kenji pergi berwisata ke Kyoto bersama keluarganya).',
      },
      {
        questionJp: 'おみやげはなんでしたか。',
        questionId: 'Apa saja oleh-oleh yang diberikan?',
        options: [
          'おちゃとちゃわんです。',
          'まっちゃのおかしとみどりのふくろです。',
          'きものとハンカチです。',
          'あかいさいふとおかしです。',
        ],
        optionsId: [
          'Teh dan mangkuk teh.',
          'Kue matcha dan tas kecil hijau.',
          'Kimono dan saputangan.',
          'Dompet merah dan kue.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyatakan 「おみやげはまっちゃのおかしと、ちいさいみどりのふくろでした」(Oleh-olehnya kue matcha dan tas kecil hijau).',
      },
      {
        questionJp: 'おかしのはこにはなにのえがかいてありましたか。',
        questionId: 'Gambar apa yang ada pada kotak kue?',
        options: [
          'さくらです。',
          'ふじさんです。',
          'おてらです。',
          'もみじです。',
        ],
        optionsId: [
          'Bunga sakura.',
          'Gunung Fuji.',
          'Kuil.',
          'Daun momiji (musim gugur).',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyebutkan 「おかしの箱には、きれいなもみじのえがかいてありました」(Di kotak kue tergambar daun momiji yang indah).',
      },
    ],
  },

  // 14. Medium
  {
    title: 'Mengirim Paket untuk Adik di Kampung',
    titleJp: 'いもうとににもつをおくる',
    level: 'medium',
    paragraphs: [
      {
        jp: 'わたしのいもうとはいま、くにのりょうしんといっしょにすんでいます。もうすぐいもうとのたんじょうびなので、とうきょうからにもつをおくることにしました。おおきいはこに、あたたかいコートとあおいスカートをいれました。それから、とうきょうのゆうめいなおかしも二はこいれました。',
        id: 'Adik perempuan saya sekarang tinggal bersama orang tua di kampung halaman. Karena sebentar lagi ulang tahun adik, saya memutuskan mengirim paket dari Tokyo. Ke dalam kotak besar, saya memasukkan mantel hangat dan rok biru. Selain itu, saya juga memasukkan dua kotak kue terkenal dari Tokyo.',
      },
      {
        jp: 'すいようびのあさ、おもいにもつをもってゆうびんきょくへいきました。まどぐちで「このにもつをおくりたいです」といいました。ゆうびんきょくのひとがはこをはかりにのせました。おもさは三キロで、りょうきんは千二百えんでした。',
        id: 'Pada Rabu pagi, saya membawa paket yang berat itu ke kantor pos. Di loket saya berkata, "Saya ingin mengirim paket ini." Petugas kantor pos menaruh kotak itu di timbangan. Beratnya 3 kilogram, dan biayanya 1.200 yen.',
      },
      {
        jp: 'わたしはかみにいもうとのじゅうしょとでんわばんごうをていねいにかきました。おかねをはらってから、「いつごろつきますか」とききました。ゆうびんきょくのひとは「あさってのきんようびのゆうがたにつきますよ」とおしえてくれました。いもうとがコートをみてよろこぶかおがはやくみたいです。',
        id: 'Saya menulis alamat dan nomor telepon adik di kertas dengan rapi. Setelah membayar, saya bertanya, "Kira-kira kapan sampainya?" Petugas kantor pos memberi tahu, "Akan sampai lusa, Jumat sore." Saya ingin cepat melihat wajah gembira adik saat melihat mantelnya.',
      },
    ],
    questions: [
      {
        questionJp: 'はこのなかにいれなかったものはどれですか。',
        questionId: 'Barang mana yang TIDAK dimasukkan ke dalam kotak?',
        options: [
          'あたたかいコートです。',
          'あおいスカートです。',
          'くろいくつです。',
          'とうきょうのおかしです。',
        ],
        optionsId: [
          'Mantel hangat.',
          'Rok biru.',
          'Sepatu hitam.',
          'Kue dari Tokyo.',
        ],
        answerIdx: 2,
        exp: 'Barang yang dimasukkan adalah mantel hangat, rok biru, dan dua kotak kue Tokyo. Sepatu hitam tidak disebutkan.',
      },
      {
        questionJp: 'にもつをおくるりょうきんはいくらでしたか。',
        questionId: 'Berapa biaya pengiriman paket tersebut?',
        options: [
          '千二百えんでした。',
          '三百えんでした。',
          '千円でした。',
          '二千二百えんでした。',
        ],
        optionsId: [
          '1.200 yen.',
          '300 yen.',
          '1.000 yen.',
          '2.200 yen.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyebutkan 「おもさは三キロで、りょうきんは千二百えんでした」(Beratnya 3 kg, biayanya 1.200 yen).',
      },
      {
        questionJp: 'にもつはいつつきますか。',
        questionId: 'Kapan paket itu akan sampai?',
        options: [
          'もくようびのあさです。',
          'きんようびのゆうがたです。',
          'どようびのひるです。',
          'すいようびのよるです。',
        ],
        optionsId: [
          'Kamis pagi.',
          'Jumat sore.',
          'Sabtu siang.',
          'Rabu malam.',
        ],
        answerIdx: 1,
        exp: 'Petugas kantor pos mengatakan 「あさってのきんようびのゆうがたにつきますよ」(Akan sampai lusa, Jumat sore).',
      },
    ],
  },

  // 15. Medium
  {
    title: 'Mencari Rok dan Sepatu di Department Store',
    titleJp: 'デパートでスカートとくつをさがす',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きのう、ともだちのまいさんとえきのまえのおおきいデパートへかいものにいきました。わたしは五千えんだけさいふにいれていきました。らいしゅうのパーティーのために、スカートとくつをさがしたかったからです。まず、三かいのふくうりばへいきました。',
        id: 'Kemarin, saya pergi berbelanja bersama teman saya, Mai, ke department store besar di depan stasiun. Saya hanya memasukkan 5.000 yen ke dalam dompet. Itu karena saya ingin mencari rok dan sepatu untuk pesta minggu depan. Pertama, kami pergi ke bagian pakaian di lantai tiga.',
      },
      {
        jp: '三かいにはきれいなスカートがたくさんありましたが、たかいものがおおかったです。あかいスカートは四千五百えんで、ちょっとたかすぎました。でも、すみのセールコーナーにくろいみじかいスカートがありました。サイズはMで、ねだんは二千三百えんだったので、それをかいました。',
        id: 'Di lantai tiga ada banyak rok yang bagus, tetapi banyak yang mahal. Rok merah seharga 4.500 yen, agak terlalu mahal. Namun, di pojok obral ada rok pendek hitam. Ukurannya M dan harganya 2.300 yen, jadi saya membelinya.',
      },
      {
        jp: 'つぎに、四かいのくつうりばへいきました。のこりの二千七百えんでかえるくつをさがしました。まいさんが「このしろいくつは二千五百えんでかわいいよ」とおしえてくれました。はいてみるとぴったりだったので、それもかいました。五千えんいないでりょうほうかえて、とてもまんぞくしました。',
        id: 'Berikutnya, kami pergi ke bagian sepatu di lantai empat. Saya mencari sepatu yang bisa dibeli dengan sisa 2.700 yen. Mai memberi tahu, "Sepatu putih ini 2.500 yen dan manis, lho." Saat dicoba ternyata pas, jadi saya membelinya juga. Saya sangat puas bisa membeli keduanya di bawah 5.000 yen.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてあかいスカートをかいませんでしたか。',
        questionId: 'Mengapa tokoh tidak membeli rok merah?',
        options: [
          'サイズがなかったからです。',
          'いろがすきではなかったからです。',
          'みじかすぎたからです。',
          'ねだんがたかすぎたからです。',
        ],
        optionsId: [
          'Karena tidak ada ukurannya.',
          'Karena tidak suka warnanya.',
          'Karena terlalu pendek.',
          'Karena harganya terlalu mahal.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyebutkan 「あかいスカートは四千五百えんで、ちょっとたかすぎました」(Rok merah 4.500 yen, agak terlalu mahal).',
      },
      {
        questionJp: 'くつうりばはなんがいにありますか。',
        questionId: 'Di lantai berapa bagian sepatu berada?',
        options: [
          '二かいです。',
          '三かいです。',
          '四かいです。',
          '五かいです。',
        ],
        optionsId: [
          'Lantai dua.',
          'Lantai tiga.',
          'Lantai empat.',
          'Lantai lima.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyatakan 「つぎに、四かいのくつうりばへいきました」(Berikutnya, kami pergi ke bagian sepatu di lantai empat).',
      },
      {
        questionJp: 'スカートとくつをかったあと、さいふにいくらのこりましたか。',
        questionId: 'Setelah membeli rok dan sepatu, berapa yen yang tersisa di dompet?',
        options: [
          '二百えんです。',
          '三百えんです。',
          '五百えんです。',
          'のこっていません。',
        ],
        optionsId: [
          '200 yen.',
          '300 yen.',
          '500 yen.',
          'Tidak tersisa.',
        ],
        answerIdx: 0,
        exp: 'Modal awal 5.000 yen dikurangi rok 2.300 yen dan sepatu 2.500 yen (total 4.800 yen), sehingga tersisa 200 yen.',
      },
    ],
  },
];
