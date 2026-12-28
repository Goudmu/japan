import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_PEOPLE_PART4: QuizReadingRaw[] = [
  // 1. Paman yang seorang koki di restoran
  {
    title: 'Paman yang Seorang Koki di Restoran',
    titleJp: 'レストランのコックのおじ',
    paragraphs: [
      {
        jp: 'わたしの父の弟は、町の大きいレストランでコックをしています。おじは今年四十歳で、料理がとても上手です。毎日朝九時から夜八時まで店で働いています。おじのレストランは公園の近くにありますから、休みの日には大勢の家族が来ます。特にカレーライスとオムライスがおいしくて、子供たちに人気があります。',
        id: 'Adik laki-laki ayah saya bekerja sebagai koki di sebuah restoran besar di kota. Paman tahun ini berusia empat puluh tahun dan sangat pandai memasak. Setiap hari beliau bekerja di restoran dari pukul sembilan pagi sampai pukul delapan malam. Karena restoran paman berada di dekat taman, pada hari libur banyak keluarga yang datang. Terutama nasi kari dan omurice yang lezat, sangat populer di kalangan anak-anak.',
      },
      {
        jp: '先週の日曜日に、わたしは母といっしょにおじのレストランへ行きました。店の中で昼ごはんを食べてから、おじと少し話しました。おじは「今度、うちでいっしょに料理を作りましょう」と言ってくれました。わたしは料理を習いたいですから、とてもうれしかったです。おじはいつも明るくて、だれとでも楽しく話します。',
        id: 'Hari Minggu minggu lalu, saya pergi ke restoran paman bersama ibu. Setelah makan siang di dalam restoran, saya mengobrol sebentar dengan paman. Paman berkata, "Lain kali, mari kita memasak bersama di rumah." Karena saya ingin belajar memasak, saya sangat senang. Paman selalu ceria dan berbicara dengan menyenangkan kepada siapa saja.',
      },
      {
        jp: '来週の水曜日はレストランの休みですから、おじがわたしの家に来ます。わたしは学校から帰ってから、スーパーでやさいと肉を買うつもりです。おじのカレーはレストランのどの料理よりもおいしいと思います。夕方におじといっしょに晩ごはんを作って、家族みんなで食べます。今から水曜日がとても楽しみです。',
        id: 'Hari Rabu minggu depan restoran libur, jadi paman akan datang ke rumah saya. Setelah pulang dari sekolah, saya berencana membeli sayuran dan daging di supermarket. Menurut saya, kari buatan paman lebih enak daripada masakan mana pun di restoran. Sore harinya saya akan membuat makan malam bersama paman, lalu makan bersama seluruh keluarga. Dari sekarang saya sudah sangat menantikan hari Rabu.',
      },
    ],
    questions: [
      {
        questionJp: 'おじのレストランはどこにありますか。',
        questionId: 'Di mana letak restoran paman?',
        options: [
          '学校のとなりにあります。',
          '公園の近くにあります。',
          'スーパーの中にあります。',
          '駅の前にあります。',
        ],
        optionsId: [
          'Ada di sebelah sekolah.',
          'Ada di dekat taman.',
          'Ada di dalam supermarket.',
          'Ada di depan stasiun.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「おじのレストランは公園の近くにありますから、休みの日には大勢の家族が来ます」 (Restoran paman berada di dekat taman).',
      },
      {
        questionJp: 'わたしはどうしてうれしかったですか。',
        questionId: 'Mengapa saya merasa senang?',
        options: [
          'おじから新しい本をもらったからです。',
          'レストランの休みが長くなったからです。',
          '料理を習いたいのに、おじがいっしょに作ろうと言ってくれたからです。',
          '日曜日におじの家でパーティーがあったからです。',
        ],
        optionsId: [
          'Karena mendapat buku baru dari paman.',
          'Karena libur restoran menjadi lebih panjang.',
          'Karena ingin belajar memasak dan paman mengajak memasak bersama.',
          'Karena hari Minggu ada pesta di rumah paman.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 dijelaskan 「おじは『今度、うちでいっしょに料理を作りましょう』と言ってくれました。わたしは料理を習いたいですから、とてもうれしかったです」 (Paman mengajak memasak bersama, dan saya memang ingin belajar memasak).',
      },
      {
        questionJp: '来週の水曜日に、おじはどうしてわたしの家に来ますか。',
        questionId: 'Mengapa paman datang ke rumah saya pada hari Rabu minggu depan?',
        options: [
          'レストランの休みだからです。',
          '母の誕生日だからです。',
          'スーパーへ買い物に行くからです。',
          '父といっしょに旅行するからです。',
        ],
        optionsId: [
          'Karena restoran sedang libur.',
          'Karena hari ulang tahun ibu.',
          'Karena akan pergi berbelanja ke supermarket.',
          'Karena akan berwisata bersama ayah.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 disebutkan 「来週の水曜日はレストランの休みですから、おじがわたしの家に来ます」 (Karena hari Rabu minggu depan restoran libur, paman datang ke rumah saya).',
      },
    ],
    level: 'medium',
  },

  // 2. Tetangga lanjut usia yang suka berkebun
  {
    title: 'Tetangga Ramah yang Suka Berkebun',
    titleJp: 'となりの親切なおばあさん',
    paragraphs: [
      {
        jp: 'わたしの家のとなりに、森さんというおばあさんが住んでいます。森さんは七十五歳で、一人で静かに暮らしています。毎朝六時ごろに起きて、家の庭で花ややさいを育てています。森さんの庭はわたしの家の庭よりずっと広くてきれいです。春には白い花や赤い花がたくさんさいて、とてもすてきです。',
        id: 'Di sebelah rumah saya, tinggal seorang nenek bernama Ibu Mori. Ibu Mori berusia tujuh puluh lima tahun dan tinggal sendiri dengan tenang. Setiap pagi beliau bangun sekitar pukul enam, lalu menanam bunga dan sayuran di halaman rumah. Halaman Ibu Mori jauh lebih luas dan indah daripada halaman rumah saya. Pada musim semi, banyak bunga putih dan merah bermekaran, sangat menawan.',
      },
      {
        jp: '森さんはとても親切な人で、よくわたしの母と庭の前で話しています。昨日、森さんは庭でとれたトマトをたくさん持って来てくれました。そのトマトは赤くて甘くて、スーパーで買うトマトよりおいしかったです。母はおれいに、自分で作ったケーキを森さんにあげました。森さんは「とてもおいしいですね」と笑顔で言いました。',
        id: 'Ibu Mori adalah orang yang sangat ramah dan sering mengobrol dengan ibu saya di depan halaman. Kemarin, Ibu Mori membawakan banyak tomat yang dipetik dari halamannya. Tomat itu merah dan manis, lebih enak daripada tomat yang dibeli di supermarket. Sebagai ucapan terima kasih, ibu saya memberikan kue buatannya sendiri kepada Ibu Mori. Ibu Mori berkata sambil tersenyum, "Sangat enak ya."',
      },
      {
        jp: '今度の土曜日に、わたしは森さんの庭の手伝いをするよていです。夏は草がたくさん生えますから、おばあさん一人では大変です。朝九時に森さんの家へ行って、いっしょに水をあげたり庭をそうじしたりします。仕事が終わってから、二人で冷たいお茶を飲むつもりです。これからも森さんと仲よくしたいです。',
        id: 'Hari Sabtu nanti, saya berencana membantu di halaman Ibu Mori. Karena pada musim panas banyak rumput tumbuh, sulit bagi nenek sendirian. Pukul sembilan pagi saya akan pergi ke rumah Ibu Mori, lalu bersama-sama menyiram air dan membersihkan halaman. Setelah pekerjaan selesai, kami berdua berencana minum teh dingin. Ke depannya saya ingin terus akrab dengan Ibu Mori.',
      },
    ],
    questions: [
      {
        questionJp: '森さんは毎朝何時ごろに起きますか。',
        questionId: 'Sekitar pukul berapa Ibu Mori bangun setiap pagi?',
        options: [
          '五時ごろに起きます。',
          '六時ごろに起きます。',
          '七時ごろに起きます。',
          '九時ごろに起きます。',
        ],
        optionsId: [
          'Bangun sekitar pukul lima.',
          'Bangun sekitar pukul enam.',
          'Bangun sekitar pukul tujuh.',
          'Bangun sekitar pukul sembilan.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「毎朝六時ごろに起きて、家の庭で花ややさいを育てています」 (Setiap pagi bangun sekitar pukul enam).',
      },
      {
        questionJp: '母は森さんに何をあげましたか。',
        questionId: 'Apa yang diberikan ibu kepada Ibu Mori?',
        options: [
          'スーパーで買ったトマトです。',
          '冷たいお茶です。',
          '白い花と赤い花です。',
          '自分で作ったケーキです。',
        ],
        optionsId: [
          'Tomat yang dibeli di supermarket.',
          'Teh dingin.',
          'Bunga putih dan bunga merah.',
          'Kue buatannya sendiri.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「母はおれいに、自分で作ったケーキを森さんにあげました」 (Sebagai ucapan terima kasih, ibu memberikan kue buatannya sendiri kepada Ibu Mori).',
      },
      {
        questionJp: 'わたしはどうして土曜日に森さんの庭を手伝いますか。',
        questionId: 'Mengapa saya membantu halaman Ibu Mori pada hari Sabtu?',
        options: [
          '夏は草がたくさん生えて、一人では大変だからです。',
          'トマトをたくさんもらいたいからです。',
          '学校の宿題で花を育てるからです。',
          '森さんが旅行に行くからです。',
        ],
        optionsId: [
          'Karena pada musim panas banyak rumput tumbuh dan sulit jika sendirian.',
          'Karena ingin diberi banyak tomat.',
          'Karena menanam bunga untuk pekerjaan rumah sekolah.',
          'Karena Ibu Mori akan pergi berwisata.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 dijelaskan 「夏は草がたくさん生えますから、おばあさん一人では大変です」 (Karena di musim panas banyak rumput tumbuh, berat bagi nenek sendirian).',
      },
    ],
    level: 'medium',
  },

  // 3. Bibi yang bekerja di perpustakaan
  {
    title: 'Bibi yang Bekerja di Perpustakaan',
    titleJp: '図書館で働くおば',
    paragraphs: [
      {
        jp: 'わたしの母の姉は、市の大きい図書館で働いています。おばは小さいころから本を読むのが大好きでした。今は図書館のカウンターで、本をかりたり返したりする仕事をしています。静かな場所が好きですから、この仕事が毎日楽しいそうです。図書館には毎日学生からおじいさんまでいろいろな人が来ます。',
        id: 'Kakak perempuan ibu saya bekerja di perpustakaan besar milik kota. Bibi sangat suka membaca buku sejak kecil. Sekarang beliau bekerja di meja layanan perpustakaan untuk urusan meminjam dan mengembalikan buku. Karena menyukai tempat yang tenang, katanya pekerjaan ini menyenangkan setiap hari. Setiap hari berbagai orang datang ke perpustakaan, mulai dari pelajar hingga kakek-kakek.',
      },
      {
        jp: 'わたしは学校の授業が終わってから、よくその図書館へ勉強しに行きます。自分の部屋より静かですから、宿題が早く終わります。勉強のあとで、おばにおすすめの本を聞くのがわたしの楽しみです。先週は日本の歴史の本をかりて、家ですべて読みました。とてもおもしろかったですから、また同じ作家の本を読みたいです。',
        id: 'Setelah pelajaran sekolah selesai, saya sering pergi ke perpustakaan itu untuk belajar. Karena lebih tenang daripada kamar saya sendiri, pekerjaan rumah cepat selesai. Setelah belajar, menanyakan buku rekomendasi kepada bibi adalah kesenangan saya. Minggu lalu saya meminjam buku sejarah Jepang dan membaca semuanya di rumah. Karena sangat menarik, saya ingin membaca buku dari penulis yang sama lagi.',
      },
      {
        jp: '今週の土曜日は、妹もいっしょに図書館へ行くよていです。妹は動物が好きですから、犬やねこの写真集を見たいと言っています。おばは「土曜日の昼休みは十二時から一時までですよ」と教えてくれました。ですから、昼休みに三人でおばと近くの喫茶店で昼ごはんを食べましょうと約束しました。妹もおばに会うのをとても楽しみにしています。',
        id: 'Hari Sabtu minggu ini, adik perempuan saya juga berencana pergi ke perpustakaan bersama. Karena adik suka hewan, dia bilang ingin melihat buku foto anjing dan kucing. Bibi memberi tahu, "Istirahat siang hari Sabtu dari pukul dua belas sampai pukul satu lho." Oleh karena itu, kami berjanji untuk makan siang bertiga bersama bibi di kedai kopi terdekat saat istirahat siang. Adik juga sangat menantikan untuk bertemu bibi.',
      },
    ],
    questions: [
      {
        questionJp: 'おばはどこで働いていますか。',
        questionId: 'Di mana bibi bekerja?',
        options: [
          '学校の教室です。',
          '近くの喫茶店です。',
          '市の大きい図書館です。',
          '町の本屋です。',
        ],
        optionsId: [
          'Di ruang kelas sekolah.',
          'Di kedai kopi terdekat.',
          'Di perpustakaan besar milik kota.',
          'Di toko buku kota.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「わたしの母の姉は、市の大きい図書館で働いています」 (Kakak perempuan ibu saya bekerja di perpustakaan besar milik kota).',
      },
      {
        questionJp: 'わたしはどうして図書館で勉強しますか。',
        questionId: 'Mengapa saya belajar di perpustakaan?',
        options: [
          'おばに宿題を手伝ってもらうからです。',
          '自分の部屋より静かで、宿題が早く終わるからです。',
          '友達が毎日そこに来るからです。',
          '図書館に冷たい飲み物があるからです。',
        ],
        optionsId: [
          'Karena dibantu mengerjakan PR oleh bibi.',
          'Karena lebih tenang daripada kamar sendiri sehingga PR cepat selesai.',
          'Karena teman-teman datang ke sana setiap hari.',
          'Karena di perpustakaan ada minuman dingin.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 dijelaskan 「自分の部屋より静かですから、宿題が早く終わります」 (Karena lebih tenang daripada kamar saya sendiri, PR cepat selesai).',
      },
      {
        questionJp: '土曜日の昼休みに、三人でどこへ行きますか。',
        questionId: 'Ke mana mereka bertiga pergi pada jam istirahat siang hari Sabtu?',
        options: [
          'おばの家へ行きます。',
          '動物園へ行きます。',
          '学校の食堂へ行きます。',
          '近くの喫茶店へ行きます。',
        ],
        optionsId: [
          'Pergi ke rumah bibi.',
          'Pergi ke kebun binatang.',
          'Pergi ke kantin sekolah.',
          'Pergi ke kedai kopi terdekat.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「昼休みに三人でおばと近くの喫茶店で昼ごはんを食べましょうと約束しました」 (Kami berjanji makan siang bertiga bersama bibi di kedai kopi terdekat saat istirahat siang).',
      },
    ],
    level: 'medium',
  },

  // 4. Teman sekolah kakak perempuan dari Korea
  {
    title: 'Teman Kakak Perempuan dari Korea',
    titleJp: '姉の韓国人の友達',
    paragraphs: [
      {
        jp: 'わたしの姉は大学生で、今大学で経済を勉強しています。姉の一番仲がいい友達は、韓国から来たミンさんです。ミンさんは二年前に日本へ来て、姉と同じクラスで勉強しています。日本語がとても上手で、漢字もたくさん知っています。いつも優しくて明るいですから、わたしもミンさんが大好きです。',
        id: 'Kakak perempuan saya adalah mahasiswi dan sekarang belajar ekonomi di universitas. Teman terdekat kakak adalah Min yang datang dari Korea. Min datang ke Jepang dua tahun lalu dan belajar di kelas yang sama dengan kakak. Bahasa Jepangnya sangat pandai, dan dia juga tahu banyak kanji. Karena selalu ramah dan ceria, saya juga sangat menyukai Min.',
      },
      {
        jp: '先週の土曜日に、ミンさんがわたしの家へ遊びに来ました。姉とミンさんは台所でいっしょに韓国料理を作ってくれました。少しからかったですが、とてもおいしくてわたしはたくさん食べました。ごはんを食べてから、みんなで韓国の音楽を聞いたり写真を見たりしました。ミンさんはわたしの家族と話すのが楽しいと言っていました。',
        id: 'Hari Sabtu minggu lalu, Min datang bermain ke rumah saya. Kakak dan Min membuatkan masakan Korea bersama-sama di dapur. Agak pedas, tetapi sangat enak sampai saya makan banyak. Setelah makan, kami semua mendengarkan musik Korea dan melihat-lihat foto. Min bilang berbicara dengan keluarga saya sangat menyenangkan.',
      },
      {
        jp: '今度の夏休みに、姉とミンさんは京都へ旅行に行くよていです。ミンさんはまだ京都へ行ったことがありませんから、古いお寺を見たいそうです。わたしは「わたしもいっしょに行きたいです」と言いました。姉は「じゃあ、三人で楽しい旅行にしましょう」と笑って答えました。夏休みが来る前に、京都の地図を見ておきたいです。',
        id: 'Pada liburan musim panas nanti, kakak dan Min berencana pergi berwisata ke Kyoto. Karena Min belum pernah pergi ke Kyoto, katanya dia ingin melihat kuil-kuil tua. Saya berkata, "Saya juga ingin ikut pergi." Kakak menjawab sambil tertawa, "Kalau begitu, mari kita jadikan perjalanan bertiga yang menyenangkan." Sebelum liburan musim panas tiba, saya ingin melihat-lihat peta Kyoto terlebih dahulu.',
      },
    ],
    questions: [
      {
        questionJp: 'ミンさんはいつ日本へ来ましたか。',
        questionId: 'Kapan Min datang ke Jepang?',
        options: [
          '二年前に来ました。',
          '去年の夏に来ました。',
          '先週の土曜日に来ました。',
          '今年の四月に来ました。',
        ],
        optionsId: [
          'Datang dua tahun yang lalu.',
          'Datang musim panas tahun lalu.',
          'Datang hari Sabtu minggu lalu.',
          'Datang bulan April tahun ini.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis 「ミンさんは二年前に日本へ来て、姉と同じクラスで勉強しています」 (Min datang ke Jepang dua tahun yang lalu).',
      },
      {
        questionJp: '先週の土曜日に、姉とミンさんは何を作りましたか。',
        questionId: 'Apa yang dibuat kakak perempuan dan Min pada hari Sabtu minggu lalu?',
        options: [
          '日本のカレーを作りました。',
          '甘いケーキを作りました。',
          '韓国料理を作りました。',
          'おすしを作りました。',
        ],
        optionsId: [
          'Membuat kari Jepang.',
          'Membuat kue manis.',
          'Membuat masakan Korea.',
          'Membuat sushi.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 disebutkan 「姉とミンさんは台所でいっしょに韓国料理を作ってくれました」 (Kakak dan Min membuatkan masakan Korea bersama-sama di dapur).',
      },
      {
        questionJp: 'ミンさんはどうして京都へ行きたいですか。',
        questionId: 'Mengapa Min ingin pergi ke Kyoto?',
        options: [
          '京都に家族が住んでいるからです。',
          '古いお寺を見たいからです。',
          '京都の大学で勉強したいからです。',
          '京都の地図を買いたいからです。',
        ],
        optionsId: [
          'Karena keluarganya tinggal di Kyoto.',
          'Karena ingin melihat kuil-kuil tua.',
          'Karena ingin belajar di universitas di Kyoto.',
          'Karena ingin membeli peta Kyoto.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「ミンさんはまだ京都へ行ったことがありませんから、古いお寺を見たいそうです」 (Karena belum pernah ke Kyoto, katanya dia ingin melihat kuil-kuil tua).',
      },
    ],
    level: 'medium',
  },

  // 5. Sopir bus yang ramah setiap pagi
  {
    title: 'Sopir Bus yang Ramah Setiap Pagi',
    titleJp: '毎朝会うバスの運転手さん',
    paragraphs: [
      {
        jp: 'わたしは毎朝七時半に家の近くのバス停からバスに乗ります。学校の最寄り駅まで十五分ぐらいかかります。そのバスを運転しているのは、いつも同じ男の運転手さんです。五十歳ぐらいの人で、乗客が乗るときに元気な声で「おはようございます」と言います。運転もとても丁寧ですから、わたしは安心してバスに乗っています。',
        id: 'Setiap pagi pukul setengah delapan saya naik bus dari halte dekat rumah. Perjalanan ke stasiun terdekat sekolah memakan waktu sekitar lima belas menit. Yang mengemudikan bus itu selalu sopir laki-laki yang sama. Beliau berusia sekitar lima puluh tahun, dan menyapa "Selamat pagi" dengan suara ceria saat penumpang naik. Cara mengemudinya juga sangat hati-hati, jadi saya naik bus dengan tenang.',
      },
      {
        jp: '先週の火曜日は朝から強い雨が降っていました。わたしは駅に着いてから、バスの中に傘を忘れたことに気がつきました。困ってバス停で待っていると、次の日にその運転手さんがわたしの傘を渡してくれました。「昨日、忘れ物がありましたよ」と優しく言ってくれました。わたしは本当に助かりましたから、何度もおれいを言いました。',
        id: 'Hari Selasa minggu lalu hujan deras turun sejak pagi. Setelah tiba di stasiun, saya baru menyadari bahwa saya melupakan payung di dalam bus. Saat bingung, keesokan harinya sopir itu menyerahkan payung saya. Beliau berkata dengan ramah, "Kemarin ada barang yang tertinggal lho." Karena saya benar-benar terbantu, saya mengucapkan terima kasih berkali-kali.',
      },
      {
        jp: '運転手さんは雨の日も寒い日も、毎朝同じ時間にバスを運転しています。朝早く起きるのは大変だと思いますが、いつも笑顔で仕事をしています。わたしはほかのどのバスより、この運転手さんのバスが好きです。今朝もバスをおりるとき、「ありがとうございます、行ってきます」と大きい声で言いました。これからも毎日元気にあいさつをしたいです。',
        id: 'Baik di hari hujan maupun hari dingin, sopir itu mengemudikan bus pada waktu yang sama setiap pagi. Menurut saya bangun pagi-pagi itu berat, tetapi beliau selalu bekerja dengan senyuman. Dibandingkan bus lain mana pun, saya paling menyukai bus sopir ini. Pagi ini pun saat turun dari bus, saya berkata dengan suara lantang, "Terima kasih, saya berangkat." Ke depannya saya ingin terus menyapa dengan ceria setiap hari.',
      },
    ],
    questions: [
      {
        questionJp: '家の近くのバス停から学校の最寄り駅までどのぐらいかかりますか。',
        questionId: 'Berapa lama waktu yang dibutuhkan dari halte dekat rumah ke stasiun terdekat sekolah?',
        options: [
          '五分ぐらいです。',
          '十分ぐらいです。',
          '十五分ぐらいです。',
          '三十分ぐらいです。',
        ],
        optionsId: [
          'Sekitar lima menit.',
          'Sekitar sepuluh menit.',
          'Sekitar lima belas menit.',
          'Sekitar tiga puluh menit.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「学校の最寄り駅まで十五分ぐらいかかります」 (Ke stasiun terdekat sekolah memakan waktu sekitar lima belas menit).',
      },
      {
        questionJp: '先週の火曜日に、わたしはバスの中に何を忘れましたか。',
        questionId: 'Apa yang saya lupakan di dalam bus pada hari Selasa minggu lalu?',
        options: [
          'かばんです。',
          'さいふです。',
          '教科書です。',
          '傘です。',
        ],
        optionsId: [
          'Tas.',
          'Dompet.',
          'Buku pelajaran.',
          'Payung.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「わたしは駅に着いてから、バスの中に傘を忘れたことに気がつきました」 (Setelah tiba di stasiun, saya sadar melupakan payung di dalam bus).',
      },
      {
        questionJp: '運転手さんはどんな人ですか。',
        questionId: 'Orang seperti apakah sopir bus itu?',
        options: [
          'いつも元気にあいさつをして、運転が丁寧な人です。',
          'あまり話さない静かな人です。',
          '二十歳ぐらいの若い女の人です。',
          '休みの日だけバスを運転する人です。',
        ],
        optionsId: [
          'Orang yang selalu menyapa dengan ceria dan mengemudi dengan hati-hati.',
          'Orang yang pendiam dan tidak banyak bicara.',
          'Perempuan muda berusia sekitar dua puluh tahun.',
          'Orang yang hanya mengemudikan bus pada hari libur.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 dijelaskan 「元気な声で『おはようございます』と言います。運転もとても丁寧ですから」 (Menyapa dengan suara ceria dan cara mengemudinya sangat hati-hati).',
      },
    ],
    level: 'medium',
  },

  // 6. Sepupu yang kuliah di Kyoto
  {
    title: 'Sepupu yang Kuliah di Kyoto',
    titleJp: '京都の大学にいるいとこ',
    paragraphs: [
      {
        jp: 'わたしにはケンジといういとこがいます。ケンジさんは今年二十一歳で、京都の大学に通っています。去年の春に実家を出て、今アパートで一人暮らしをしています。大学では日本の古い建物について勉強しています。カメラが趣味ですから、休みの日にはいろいろな寺や神社の写真を撮っています。',
        id: 'Saya mempunyai seorang sepupu bernama Kenji. Kenji tahun ini berusia dua puluh satu tahun dan berkuliah di universitas di Kyoto. Musim semi tahun lalu dia meninggalkan rumah orang tuanya, dan sekarang tinggal sendiri di apartemen. Di universitas dia belajar tentang bangunan tua Jepang. Karena hobinya fotografi, pada hari libur dia memotret berbagai kuil Buddha dan kuil Shinto.',
      },
      {
        jp: 'ケンジさんはときどきわたしにメッセージと写真を送ってくれます。先週送ってくれた桜の写真は、本当にきれいでした。一人暮らしは料理やせんたくが大変ですが、自由で楽しいそうです。アルバイトもしていますから、毎日とても忙しいと言っていました。それでも、勉強が大好きですから毎日がんばっています。',
        id: 'Kenji kadang-kadang mengirimkan pesan dan foto kepada saya. Foto bunga sakura yang dikirimkannya minggu lalu benar-benar indah. Meskipun tinggal sendiri itu berat untuk urusan memasak dan mencuci, katanya bebas dan menyenangkan. Karena dia juga bekerja paruh waktu, dia bilang setiap hari sangat sibuk. Meskipun begitu, karena sangat suka belajar, dia berusaha keras setiap hari.',
      },
      {
        jp: 'わたしは夏休みに両親といっしょに京都へ行くつもりです。ケンジさんに連絡したら、「京都の駅までむかえに行きますよ」と返事が来ました。ケンジさんはわたしより京都のことをよく知っていますから、おいしい店を案内してくれます。三年ぶりに会えますから、おみやげに東京のおかしを持って行きたいです。京都でいっしょに写真をたくさんとりましょうと話しています。',
        id: 'Pada liburan musim panas saya berencana pergi ke Kyoto bersama kedua orang tua. Ketika saya menghubungi Kenji, datang balasan "Saya akan menjemput sampai Stasiun Kyoto ya." Karena Kenji lebih mengenal Kyoto daripada saya, dia akan memandu kami ke tempat makan yang enak. Karena ini pertemuan pertama setelah tiga tahun, saya ingin membawa kue khas Tokyo sebagai oleh-oleh. Kami juga sudah sepakat untuk mengambil banyak foto bersama di Kyoto.',
      },
    ],
    questions: [
      {
        questionJp: 'ケンジさんは大学で何を勉強していますか。',
        questionId: 'Apa yang dipelajari Kenji di universitas?',
        options: [
          '外国の料理について勉強しています。',
          '日本の古い建物について勉強しています。',
          'カメラの作り方について勉強しています。',
          '東京の歴史について勉強しています。',
        ],
        optionsId: [
          'Belajar tentang masakan luar negeri.',
          'Belajar tentang bangunan tua Jepang.',
          'Belajar tentang cara membuat kamera.',
          'Belajar tentang sejarah Tokyo.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「大学では日本の古い建物について勉強しています」 (Di universitas dia belajar tentang bangunan tua Jepang).',
      },
      {
        questionJp: 'ケンジさんはどうして毎日忙しいですか。',
        questionId: 'Mengapa Kenji sibuk setiap hari?',
        options: [
          '両親の店を手伝っているからです。',
          '毎日東京へ通っているからです。',
          '大学の勉強だけでなく、一人暮らしやアルバイトもしているからです。',
          '毎日友達と旅行に行っているからです。',
        ],
        optionsId: [
          'Karena membantu toko orang tuanya.',
          'Karena pulang-pergi ke Tokyo setiap hari.',
          'Karena selain kuliah, dia juga tinggal sendiri dan bekerja paruh waktu.',
          'Karena pergi berwisata bersama teman setiap hari.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 dijelaskan bahwa selain kuliah dan tinggal sendiri, 「アルバイトもしていますから、毎日とても忙しいと言っていました」 (Karena dia juga bekerja paruh waktu, setiap hari sangat sibuk).',
      },
      {
        questionJp: 'わたしはケンジさんにどんなおみやげを持って行きたいですか。',
        questionId: 'Oleh-oleh seperti apa yang ingin saya bawa untuk Kenji?',
        options: [
          '新しいカメラです。',
          '桜の写真です。',
          '京都の本です。',
          '東京のおかしです。',
        ],
        optionsId: [
          'Kamera baru.',
          'Foto bunga sakura.',
          'Buku tentang Kyoto.',
          'Kue khas Tokyo.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「三年ぶりに会えますから、おみやげに東京のおかしを持って行きたいです」 (Saya ingin membawa kue khas Tokyo sebagai oleh-oleh).',
      },
    ],
    level: 'medium',
  },

  // 7. Dokter gigi yang ramah dekat rumah
  {
    title: 'Dokter Gigi yang Ramah Dekat Rumah',
    titleJp: '家の近くのやさしい歯医者さん',
    paragraphs: [
      {
        jp: '先週の木曜日の夜、わたしは急に歯が痛くなりました。甘いものを食べすぎたからだと思います。次の日の朝、母といっしょに家の近くの歯医者へ行きました。わたしは歯医者が少しこわかったですから、待合室でとてもきんちょうしていました。病院の中は白くてきれいで、静かな音楽が流れていました。',
        id: 'Kamis malam minggu lalu, gigi saya tiba-tiba terasa sakit. Menurut saya itu karena saya makan terlalu banyak makanan manis. Keesokan paginya, saya pergi ke dokter gigi di dekat rumah bersama ibu. Karena saya agak takut pada dokter gigi, saya sangat gugup di ruang tunggu. Di dalam klinik tampak putih bersih, dan terdengar alunan musik yang tenang.',
      },
      {
        jp: '名前を呼ばれて中へ入ると、若い女の先生が笑顔で迎えてくれました。名前は中村先生で、とても優しい声で話します。先生はわたしの歯を見てから、「少しむし歯がありますが、すぐによくなりますよ」と説明してくれました。わたしが痛くないように、ゆっくり丁寧に見てくれました。思ったより全然痛くなかったですから、本当に安心しました。',
        id: 'Ketika nama saya dipanggil dan masuk ke dalam, seorang dokter perempuan muda menyambut dengan senyuman. Namanya Dokter Nakamura, dan beliau berbicara dengan suara yang sangat lembut. Setelah memeriksa gigi saya, dokter menjelaskan, "Ada sedikit gigi berlubang, tetapi akan segera sembuh kok." Beliau memeriksa dengan pelan dan hati-hati agar saya tidak kesakitan. Karena ternyata sama sekali tidak sesakit yang saya kira, saya benar-benar lega.',
      },
      {
        jp: '帰るとき、中村先生は正しい歯のみがき方を教えてくれました。「ごはんを食べてから、毎日三回きれいにみがきましょう」と言われました。それから、わたしは毎日忘れずに歯をみがいています。甘いおかしも前より少なくしました。来週の金曜日にまた中村先生のところへ行くよていですが、もうこわくありません。',
        id: 'Saat hendak pulang, Dokter Nakamura mengajari saya cara menyikat gigi yang benar. Beliau berpesan, "Setelah makan, mari sikat gigi dengan bersih tiga kali sehari." Sejak itu, saya menyikat gigi setiap hari tanpa lupa. Saya juga mengurangi camilan manis dibanding sebelumnya. Hari Jumat minggu depan saya berencana pergi ke tempat Dokter Nakamura lagi, tetapi saya tidak takut lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはいつ家の近くの歯医者へ行きましたか。',
        questionId: 'Kapan saya pergi ke dokter gigi di dekat rumah?',
        options: [
          '先週の木曜日の夜です。',
          '先週の金曜日の朝です。',
          '先週の土曜日の午後です。',
          '今週の月曜日の朝です。',
        ],
        optionsId: [
          'Kamis malam minggu lalu.',
          'Jumat pagi minggu lalu.',
          'Sabtu siang minggu lalu.',
          'Senin pagi minggu ini.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「先週の木曜日の夜、わたしは急に歯が痛くなりました。…次の日の朝、母といっしょに家の近くの歯医者へ行きました」 (Kamis malam sakit gigi, lalu keesokan paginya yaitu Jumat pagi pergi ke dokter gigi).',
      },
      {
        questionJp: 'わたしはどうして安心しましたか。',
        questionId: 'Mengapa saya merasa lega?',
        options: [
          'むし歯が一つもなかったからです。',
          '母がとなりに座っていたからです。',
          '思ったより全然痛くなかったからです。',
          '病院で音楽を聞いたからです。',
        ],
        optionsId: [
          'Karena sama sekali tidak ada gigi berlubang.',
          'Karena ibu duduk di sebelah saya.',
          'Karena sama sekali tidak sesakit yang saya kira.',
          'Karena mendengarkan musik di klinik.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「思ったより全然痛くなかったですから、本当に安心しました」 (Karena sama sekali tidak sesakit yang saya kira, saya benar-benar lega).',
      },
      {
        questionJp: '中村先生は帰るときに何を教えてくれましたか。',
        questionId: 'Apa yang diajarkan Dokter Nakamura saat saya hendak pulang?',
        options: [
          '正しい歯のみがき方です。',
          '甘いおかしの作り方です。',
          '病院の休みの日です。',
          '静かな音楽の名前です。',
        ],
        optionsId: [
          'Cara menyikat gigi yang benar.',
          'Cara membuat camilan manis.',
          'Hari libur klinik.',
          'Nama musik yang tenang.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「帰るとき、中村先生は正しい歯のみがき方を教えてくれました」 (Saat pulang, Dokter Nakamura mengajari cara menyikat gigi yang benar).',
      },
    ],
    level: 'medium',
  },

  // 8. Pegawai toko buku yang suka membaca
  {
    title: 'Pegawai Toko Buku yang Suka Membaca',
    titleJp: '本屋の店員の佐藤さん',
    paragraphs: [
      {
        jp: '駅の前に「あおい書店」という大きい本屋があります。わたしは本を読むのが好きですから、毎週金曜日に学校から帰ってからそこへ行きます。その店に佐藤さんという女の店員さんがいます。佐藤さんは二十五歳ぐらいで、いつもきれいなめがねをかけています。本のことを何でもよく知っていますから、お客さんにとても親切に説明してくれます。',
        id: 'Di depan stasiun ada sebuah toko buku besar bernama "Toko Buku Aoi". Karena saya suka membaca buku, setiap hari Jumat sepulang sekolah saya pergi ke sana. Di toko itu ada seorang pegawai perempuan bernama Sato. Sato berusia sekitar dua puluh lima tahun dan selalu memakai kacamata yang bagus. Karena dia tahu banyak hal tentang buku, dia menjelaskan kepada pelanggan dengan sangat ramah.',
      },
      {
        jp: '先月、わたしは日本語の新しいじしょを探していました。どれがいいか分かりませんでしたから、佐藤さんに聞きました。佐藤さんは三つのじしょを持って来て、それぞれのいいところを教えてくれました。一番分かりやすいじしょを買うことができましたから、今でも毎日使っています。その日から、わたしは店へ行くたびに佐藤さんと話すようになりました。',
        id: 'Bulan lalu, saya sedang mencari kamus bahasa Jepang yang baru. Karena saya tidak tahu mana yang bagus, saya bertanya kepada Sato. Sato membawakan tiga buah kamus dan menjelaskan kelebihan masing-masing. Karena saya bisa membeli kamus yang paling mudah dipahami, sampai sekarang pun saya menggunakannya setiap hari. Sejak hari itu, setiap kali pergi ke toko, saya jadi mengobrol dengan Sato.',
      },
      {
        jp: '佐藤さんは休みの日にも家で小説をたくさん読むそうです。先週、わたしに「この旅行の本はとてもおもしろいですよ」とすすめてくれました。わたしはその本を買って、土日に家で読みました。写真がたくさんあって、今すぐ外国へ行きたくなりました。次の金曜日に、佐藤さんにその本の感想を話したいです。',
        id: 'Katanya pada hari libur pun Sato banyak membaca novel di rumah. Minggu lalu, dia merekomendasikan kepada saya, "Buku perjalanan ini sangat menarik lho." Saya membeli buku itu dan membacanya di rumah pada hari Sabtu dan Minggu. Di dalamnya ada banyak foto, sehingga saya langsung ingin pergi ke luar negeri sekarang juga. Hari Jumat depan, saya ingin menceritakan kesan saya tentang buku itu kepada Sato.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはいつ「あおい書店」へ行きますか。',
        questionId: 'Kapan saya pergi ke "Toko Buku Aoi"?',
        options: [
          '毎日朝早く行きます。',
          '毎週日曜日の午後に行きます。',
          '毎週金曜日に学校から帰ってから行きます。',
          '月に一回だけ行きます。',
        ],
        optionsId: [
          'Pergi pagi-pagi setiap hari.',
          'Pergi setiap hari Minggu siang.',
          'Pergi setiap hari Jumat sepulang sekolah.',
          'Pergi hanya sebulan sekali.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「毎週金曜日に学校から帰ってからそこへ行きます」 (Setiap hari Jumat sepulang sekolah saya pergi ke sana).',
      },
      {
        questionJp: '先月、わたしは佐藤さんに何を聞きましたか。',
        questionId: 'Bulan lalu, apa yang saya tanyakan kepada Sato?',
        options: [
          'どの日本語のじしょがいいか聞きました。',
          '駅の前に新しい店があるか聞きました。',
          '佐藤さんの休みの日はいつか聞きました。',
          '外国の旅行のやり方を聞きました。',
        ],
        optionsId: [
          'Bertanya kamus bahasa Jepang mana yang bagus.',
          'Bertanya apakah ada toko baru di depan stasiun.',
          'Bertanya kapan hari libur Sato.',
          'Bertanya cara berwisata ke luar negeri.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「わたしは日本語の新しいじしょを探していました。どれがいいか分かりませんでしたから、佐藤さんに聞きました」 (Saya bertanya kepada Sato kamus bahasa Jepang mana yang bagus).',
      },
      {
        questionJp: 'わたしは次の金曜日に佐藤さんと何をしたいですか。',
        questionId: 'Apa yang ingin saya lakukan bersama Sato pada hari Jumat depan?',
        options: [
          'いっしょに外国へ旅行に行きたいです。',
          '新しいめがねを買いに行きたいです。',
          '店の仕事を手伝いたいです。',
          '旅行の本の感想を話したいです。',
        ],
        optionsId: [
          'Ingin pergi berwisata ke luar negeri bersama.',
          'Ingin pergi membeli kacamata baru.',
          'Ingin membantu pekerjaan toko.',
          'Ingin menceritakan kesan tentang buku perjalanan itu.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「次の金曜日に、佐藤さんにその本の感想を話したいです」 (Hari Jumat depan, saya ingin menceritakan kesan tentang buku itu kepada Sato).',
      },
    ],
    level: 'medium',
  },

  // 9. Ibu yang bekerja di bank
  {
    title: 'Ibu yang Bekerja di Bank',
    titleJp: '銀行で働く母',
    paragraphs: [
      {
        jp: 'わたしの母は市内の大きい銀行で働いている銀行員です。月曜日から金曜日まで、毎日朝七時に家を出て電車で会社へ行きます。銀行の仕事は細かい数字が多いですから、とても大変です。それでも、母はお客さんの役に立つことがうれしいと言っています。家に帰るのはいつも夕方六時半ごろになります。',
        id: 'Ibu saya adalah seorang pegawai bank yang bekerja di sebuah bank besar di dalam kota. Dari hari Senin sampai Jumat, setiap hari beliau berangkat dari rumah pukul tujuh pagi dan pergi ke kantor dengan kereta. Karena pekerjaan bank banyak berurusan dengan angka yang rinci, pekerjaan itu sangat berat. Meskipun begitu, ibu berkata bahwa beliau senang bisa membantu nasabah. Beliau biasanya pulang ke rumah sekitar pukul setengah tujuh sore.',
      },
      {
        jp: '平日は母が忙しいですから、父とわたしが家のことを手伝います。父は母より早く家に帰って、晩ごはんの準備をします。わたしは学校から帰ってから、せんたくものをたたんだり部屋をそうじしたりします。母が帰って来ると、家族三人でいっしょに温かい晩ごはんを食べます。母は「みんなのおかげで毎日元気です」と言って笑います。',
        id: 'Karena pada hari kerja ibu sibuk, ayah dan saya membantu pekerjaan rumah. Ayah pulang ke rumah lebih cepat daripada ibu dan menyiapkan makan malam. Setelah pulang dari sekolah, saya melipat cucian dan membersihkan kamar. Ketika ibu pulang, kami bertiga makan malam yang hangat bersama-sama. Ibu tertawa sambil berkata, "Berkat kalian semua, ibu selalu bersemangat setiap hari."',
      },
      {
        jp: '土曜日と日曜日は銀行が休みですから、母は家でゆっくり休みます。日曜日の朝は、家族みんなで公園をさんぽするのが好きです。さんぽが終わってから、家のリビングでコーヒーや紅茶を飲みながらゆっくり話します。今度の日曜日は母の日ですから、父とわたしで花とハンカチをあげるつもりです。母が喜んでくれる顔を見るのが楽しみです。',
        id: 'Pada hari Sabtu dan Minggu bank libur, jadi ibu beristirahat dengan santai di rumah. Pada Minggu pagi, seluruh keluarga suka berjalan-jalan di taman. Setelah selesai jalan-jalan, kami mengobrol santai sambil minum kopi atau teh di ruang keluarga. Hari Minggu nanti adalah Hari Ibu, jadi ayah dan saya berencana memberikan bunga dan sapu tangan. Saya menantikan melihat wajah gembira ibu.',
      },
    ],
    questions: [
      {
        questionJp: '母は何で銀行へ行きますか。',
        questionId: 'Dengan apa ibu pergi ke bank?',
        options: [
          'バスで行きます。',
          '電車で行きます。',
          '自転車で行きます。',
          '歩いて行きます。',
        ],
        optionsId: [
          'Pergi dengan bus.',
          'Pergi dengan kereta.',
          'Pergi dengan sepeda.',
          'Pergi dengan berjalan kaki.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「毎日朝七時に家を出て電車で会社へ行きます」 (Setiap hari keluar rumah pukul tujuh pagi dan pergi ke kantor dengan kereta).',
      },
      {
        questionJp: '平日に、父は家で何を手伝いますか。',
        questionId: 'Pada hari kerja, apa yang dibantu ayah di rumah?',
        options: [
          'せんたくものをたたみます。',
          '部屋をそうじします。',
          '晩ごはんの準備をします。',
          '銀行へむかえに行きます。',
        ],
        optionsId: [
          'Melipat cucian.',
          'Membersihkan kamar.',
          'Menyiapkan makan malam.',
          'Menjemput ke bank.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「父は母より早く家に帰って、晩ごはんの準備をします」 (Ayah pulang lebih cepat daripada ibu dan menyiapkan makan malam).',
      },
      {
        questionJp: '今度の日曜日に、父とわたしは母に何をあげるつもりですか。',
        questionId: 'Apa yang rencananya akan diberikan ayah dan saya kepada ibu pada hari Minggu nanti?',
        options: [
          '花とハンカチです。',
          'コーヒーと紅茶です。',
          '新しいかばんとくつです。',
          'ケーキとくだものです。',
        ],
        optionsId: [
          'Bunga dan sapu tangan.',
          'Kopi dan teh.',
          'Tas dan sepatu baru.',
          'Kue dan buah-buahan.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「今度の日曜日は母の日ですから、父とわたしで花とハンカチをあげるつもりです」 (Ayah dan saya berencana memberikan bunga dan sapu tangan).',
      },
    ],
    level: 'medium',
  },

  // 10. Pelatih sepak bola di klub adik
  {
    title: 'Pelatih Sepak Bola di Klub Adik',
    titleJp: '弟のサッカーのコーチ',
    paragraphs: [
      {
        jp: 'わたしの弟は小学生で、町のサッカークラブに入っています。毎週土曜日と日曜日の午前中に、広い公園で練習をしています。クラブのコーチは田中さんという三十歳ぐらいの男の人です。田中コーチは大学のとき、サッカーの有名な選手だったそうです。今は平日に会社で働いていて、休みの日に子供たちにサッカーを教えています。',
        id: 'Adik laki-laki saya adalah siswa SD dan tergabung dalam klub sepak bola kota. Setiap hari Sabtu dan Minggu pagi, mereka berlatih di taman yang luas. Pelatih klub itu adalah seorang laki-laki berusia sekitar tiga puluh tahun bernama Tanaka. Katanya saat kuliah dulu, Pelatih Tanaka adalah pemain sepak bola yang terkenal. Sekarang pada hari kerja beliau bekerja di perusahaan, dan pada hari libur mengajari anak-anak bermain sepak bola.',
      },
      {
        jp: '田中コーチは練習のときは少しきびしいですが、本当はとても優しい人です。弟がうまくボールをけれないとき、わかるまで何回も丁寧に教えてくれます。弟は田中コーチのおかげで、去年よりずっとサッカーが上手になりました。練習が終わってから、コーチはよく子供たちといっしょにジュースを飲みながら話します。弟は「将来、田中コーチみたいな人になりたいです」と言っています。',
        id: 'Pelatih Tanaka agak tegas saat latihan, tetapi sebenarnya orang yang sangat baik hati. Ketika adik saya tidak bisa menendang bola dengan baik, beliau mengajari dengan teliti berkali-kali sampai paham. Berkat Pelatih Tanaka, permainan sepak bola adik menjadi jauh lebih pandai daripada tahun lalu. Setelah latihan selesai, pelatih sering mengobrol sambil minum jus bersama anak-anak. Adik berkata, "Di masa depan, saya ingin menjadi orang seperti Pelatih Tanaka."',
      },
      {
        jp: '来月の日曜日に、となりの町のクラブとサッカーの試合があります。弟は初めて試合に出ますから、毎日家の前で練習をがんばっています。田中コーチは「みんなで力を合わせてがんばりましょう」と子供たちをはげましました。当日はわたしも両親といっしょに公園へ応援に行くよていです。弟がシュートを決めるのをぜひ見たいです。',
        id: 'Hari Minggu bulan depan, akan ada pertandingan sepak bola melawan klub dari kota sebelah. Karena adik akan tampil di pertandingan untuk pertama kalinya, setiap hari dia giat berlatih di depan rumah. Pelatih Tanaka menyemangati anak-anak dengan berkata, "Mari kita satukan kekuatan dan berusaha keras bersama." Pada hari pertandingan, saya juga berencana pergi ke taman bersama kedua orang tua untuk memberi dukungan. Saya sungguh ingin melihat adik mencetak gol.',
      },
    ],
    questions: [
      {
        questionJp: '田中コーチは平日に何をしていますか。',
        questionId: 'Apa yang dilakukan Pelatih Tanaka pada hari kerja?',
        options: [
          '公園でサッカーを教えています。',
          '大学の選手として練習しています。',
          '小学校の先生をしています。',
          '会社で働いています。',
        ],
        optionsId: [
          'Mengajar sepak bola di taman.',
          'Berlatih sebagai pemain universitas.',
          'Menjadi guru sekolah dasar.',
          'Bekerja di perusahaan.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 tertulis 「今は平日に会社で働いていて、休みの日に子供たちにサッカーを教えています」 (Sekarang pada hari kerja beliau bekerja di perusahaan).',
      },
      {
        questionJp: '弟は将来どんな人になりたいと言っていますか。',
        questionId: 'Adik laki-laki bilang ingin menjadi orang seperti apa di masa depan?',
        options: [
          '田中コーチみたいな人です。',
          '有名な会社の社長です。',
          '学校の音楽の先生です。',
          '公園のスタッフです。',
        ],
        optionsId: [
          'Orang seperti Pelatih Tanaka.',
          'Direktur perusahaan terkenal.',
          'Guru musik di sekolah.',
          'Staf taman.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「弟は『将来、田中コーチみたいな人になりたいです』と言っています」 (Adik berkata ingin menjadi orang seperti Pelatih Tanaka).',
      },
      {
        questionJp: '弟はどうして毎日家の前で練習をがんばっていますか。',
        questionId: 'Mengapa adik laki-laki giat berlatih di depan rumah setiap hari?',
        options: [
          '公園が休みだからです。',
          '来月の日曜日に初めて試合に出るからです。',
          '新しいボールを買ったからです。',
          '友達と毎日ジュースを飲みたいからです。',
        ],
        optionsId: [
          'Karena taman sedang tutup.',
          'Karena hari Minggu bulan depan akan tampil di pertandingan untuk pertama kalinya.',
          'Karena baru membeli bola baru.',
          'Karena ingin minum jus bersama teman setiap hari.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 dijelaskan 「来月の日曜日に、となりの町のクラブとサッカーの試合があります。弟は初めて試合に出ますから、毎日家の前で練習をがんばっています」 (Karena akan tampil di pertandingan untuk pertama kalinya pada hari Minggu bulan depan).',
      },
    ],
    level: 'medium',
  },
];
