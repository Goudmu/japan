import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_PEOPLE_PART5: QuizReadingRaw[] = [
  // 1. Perawat di Klinik Anak Dekat Rumah
  {
    title: 'Perawat di Klinik Anak Dekat Rumah',
    titleJp: '小児科の看護師さん',
    paragraphs: [
      {
        jp: 'わたしの家の近くに、小さい小児科の病院があります。五歳の妹は体が少し弱いので、一か月に一回ぐらいその病院へ行きます。そこで働いている看護師の小林さんは、二十七歳のとても優しい女の人です。小林さんはいつも明るい声で話しながら、妹の熱をはかってくれます。妹は病院があまり好きではありませんが、小林さんに会うのは楽しみにしています。',
        id: 'Di dekat rumah saya ada sebuah klinik anak yang kecil. Karena adik perempuan saya yang berusia lima tahun tubuhnya agak lemah, sekitar sebulan sekali ia pergi ke klinik itu. Bu Kobayashi, perawat yang bekerja di sana, adalah seorang perempuan berusia dua puluh tujuh tahun yang sangat ramah. Bu Kobayashi selalu mengukur suhu tubuh adik saya sambil berbicara dengan suara ceria. Adik saya sebenarnya tidak terlalu suka rumah sakit, tetapi ia selalu menantikan bertemu dengan Bu Kobayashi.',
      },
      {
        jp: '小林さんの仕事は朝八時半に始まりますが、診察のまえに部屋のそうじや道具のじゅんびをしなければなりません。病院は水曜日の午後と日曜日が休みなので、小林さんはほかの日にとても忙しく働いています。待合室では大きい声で話してはいけませんが、小さい子供が絵本を読んでもいいことになっています。小林さんはいつも本だなをきれいに並べて、子供たちが好きな本を探しやすいようにしています。診察のあとで、泣かなかった子供にかわいいシールをくれることもあります。',
        id: 'Pekerjaan Bu Kobayashi dimulai pukul delapan tiga puluh pagi, tetapi sebelum pemeriksaan ia harus membersihkan ruangan dan menyiapkan peralatan. Karena klinik libur pada Rabu sore dan hari Minggu, Bu Kobayashi bekerja sangat sibuk pada hari-hari lainnya. Di ruang tunggu tidak boleh berbicara dengan suara keras, tetapi anak-anak kecil diperbolehkan membaca buku bergambar. Bu Kobayashi selalu menata rak buku dengan rapi agar anak-anak mudah mencari buku yang mereka suka. Setelah pemeriksaan, ia kadang-kadang juga memberikan stiker lucu kepada anak yang tidak menangis.',
      },
      {
        jp: '先週の月曜日、妹が急に高い熱を出したので、母とわたしで病院へ連れて行きました。その日は雨が強くて患者も多かったので、三十分ぐらい待たなければなりませんでした。順番が来たとき、小林さんはぬれた妹のふくを見て、すぐにきれいなタオルをかしてくれました。診察が終わって薬をもらったあとで、妹は「小林さんみたいに優しい人になりたい」と言いました。わたしは小林さんのような看護師さんが近くにいるので、本当に安心だと思います。',
        id: 'Hari Senin minggu lalu, karena adik saya tiba-tiba demam tinggi, ibu dan saya membawanya ke klinik. Hari itu hujannya deras dan pasiennya juga banyak, sehingga kami harus menunggu sekitar tiga puluh menit. Ketika giliran kami tiba, Bu Kobayashi melihat pakaian adik yang basah lalu segera meminjamkan handuk bersih. Setelah pemeriksaan selesai dan mendapat obat, adik saya berkata, "Aku ingin menjadi orang yang ramah seperti Bu Kobayashi." Saya merasa sangat tenang karena ada perawat seperti Bu Kobayashi di dekat rumah.',
      },
    ],
    questions: [
      {
        questionJp: 'この病院の休みはいつですか。',
        questionId: 'Kapan klinik ini libur?',
        options: [
          '月曜日の午前と日曜日です。',
          '水曜日の午後と日曜日です。',
          '水曜日の一日中と土曜日です。',
          '土曜日と日曜日の午後です。',
        ],
        optionsId: [
          'Senin pagi dan hari Minggu.',
          'Rabu sore dan hari Minggu.',
          'Seharian hari Rabu dan hari Sabtu.',
          'Hari Sabtu dan Minggu sore.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「病院は水曜日の午後と日曜日が休みなので」 (Karena klinik libur pada Rabu sore dan hari Minggu).',
      },
      {
        questionJp: '先週の月曜日、小林さんは妹に何をしてくれましたか。',
        questionId: 'Apa yang dilakukan Bu Kobayashi untuk adik perempuan pada hari Senin minggu lalu?',
        options: [
          '新しい絵本を買ってくれました。',
          '家の近くまで車で送ってくれました。',
          'きれいなタオルをかしてくれました。',
          '待合室で三十分いっしょに遊んでくれました。',
        ],
        optionsId: [
          'Membelikannya buku bergambar baru.',
          'Mengantarnya sampai dekat rumah dengan mobil.',
          'Meminjamkannya handuk bersih.',
          'Bermain bersamanya selama tiga puluh menit di ruang tunggu.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「小林さんはぬれた妹のふくを見て、すぐにきれいなタオルをかしてくれました」 (Bu Kobayashi melihat pakaian adik yang basah lalu segera meminjamkan handuk bersih).',
      },
      {
        questionJp: 'この話の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi cerita ini?',
        options: [
          '妹は毎週かならずこの病院へ行かなければなりません。',
          '待合室では絵本を読んではいけません。',
          '小林さんは朝八時半よりまえに、そうじやじゅんびをします。',
          '妹は小林さんのことが少しこわいと思っています。',
        ],
        optionsId: [
          'Adik perempuan harus pergi ke klinik ini setiap minggu.',
          'Di ruang tunggu tidak boleh membaca buku bergambar.',
          'Bu Kobayashi membersihkan dan menyiapkan peralatan sebelum pukul delapan tiga puluh pagi.',
          'Adik perempuan merasa Bu Kobayashi agak menakutkan.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 disebutkan 「朝八時半に始まりますが、診察のまえに部屋のそうじや道具のじゅんびをしなければなりません」. Pilihan lain salah karena adik ke klinik sebulan sekali, di ruang tunggu boleh membaca buku bergambar, dan adik menyukai Bu Kobayashi.',
      },
    ],
    level: 'hard',
  },

  // 2. Pemadam Kebakaran di Lingkungan Kami
  {
    title: 'Pemadam Kebakaran di Lingkungan Kami',
    titleJp: '町の消防士さん',
    paragraphs: [
      {
        jp: 'わたしの父の友達に、消防士として働いている中村さんがいます。中村さんは三十五歳で、せが高くてとてもじょうぶな体をしています。消防士の仕事は昼だけではないので、ときどき夜も消防署に泊まらなければなりません。いつでもすぐに出発できるように、毎日きびしい訓練をしたり、消防車を点検したりしています。たいへんな仕事ですが、中村さんは「町の人を守れるのでうれしいです」とよく言います。',
        id: 'Di antara teman ayah saya, ada Pak Nakamura yang bekerja sebagai petugas pemadam kebakaran. Pak Nakamura berusia tiga puluh lima tahun, bertubuh tinggi dan sangat kuat. Karena pekerjaan pemadam kebakaran tidak hanya siang hari, kadang-kadang ia juga harus menginap di kantor pemadam kebakaran pada malam hari. Agar selalu bisa berangkat dengan segera kapan saja, setiap hari ia berlatih keras dan memeriksa mobil pemadam kebakaran. Meskipun pekerjaannya berat, Pak Nakamura sering berkata, "Saya senang karena bisa melindungi warga kota."',
      },
      {
        jp: '先月の土曜日、中村さんはわたしの小学校の近くの公園で、町の人のために安全教室を開きました。子供も大人も四十人ぐらい集まって、火事のときの逃げ方を教えてもらいました。中村さんは大きい声で「けむりが出たら、立ったまま歩いてはいけません。体を低くして逃げなければなりません」と説明しました。そのあとで、わたしたちは本物の消防車に乗せてもらったり、重いホースを持たせてもらったりしました。初めて消防車の中を見たので、わたしはとてもおどろきました。',
        id: 'Hari Sabtu bulan lalu, Pak Nakamura mengadakan kelas keselamatan untuk warga di taman dekat SD saya. Sekitar empat puluh orang, baik anak-anak maupun orang dewasa, berkumpul dan diajari cara menyelamatkan diri saat kebakaran. Pak Nakamura menjelaskan dengan suara lantang, "Jika muncul asap, tidak boleh berjalan sambil berdiri tegak. Kalian harus merendahkan tubuh saat melarikan diri." Setelah itu, kami diizinkan naik mobil pemadam kebakaran sungguhan dan mencoba memegang selang yang berat. Karena baru pertama kali melihat bagian dalam mobil pemadam kebakaran, saya sangat terkejut.',
      },
      {
        jp: '教室が終わったあとで、中村さんはうちの家族といっしょに近くの喫茶店で少し休みました。中村さんはコーヒーを飲みながら、昔、大きい火事で家族を助けたときの話を聞かせてくれました。わたしは今まで消防士の仕事についてよく知りませんでしたが、話を聞いてとてもすごい仕事だと思いました。家に帰るまえに、母と「うちでも古い電池やストーブに気をつけよう」と話しました。わたしもいつか中村さんのように、人の役に立つ仕事をしてみたいです。',
        id: 'Setelah kelas selesai, Pak Nakamura beristirahat sejenak bersama keluarga saya di kedai kopi terdekat. Sambil minum kopi, Pak Nakamura menceritakan pengalamannya dulu saat menyelamatkan sebuah keluarga dari kebakaran besar. Sampai sekarang saya belum begitu tahu tentang pekerjaan pemadam kebakaran, tetapi setelah mendengar ceritanya saya merasa itu pekerjaan yang sangat hebat. Sebelum pulang ke rumah, saya dan ibu berbincang, "Di rumah juga ayo berhati-hati dengan baterai lama dan penghangat ruangan." Suatu saat nanti saya juga ingin mencoba melakukan pekerjaan yang bermanfaat bagi orang lain seperti Pak Nakamura.',
      },
    ],
    questions: [
      {
        questionJp: '火事でけむりが出たとき、どうしなければなりませんか。',
        questionId: 'Saat muncul asap dalam kebakaran, apa yang harus dilakukan?',
        options: [
          '大きい声でうたいながら走ります。',
          '立ったまま早く歩きます。',
          '体を低くして逃げます。',
          '消防車が来るまで部屋で待ちます。',
        ],
        optionsId: [
          'Berlari sambil bernyanyi dengan suara keras.',
          'Berjalan cepat sambil berdiri tegak.',
          'Melarikan diri dengan merendahkan tubuh.',
          'Menunggu di ruangan sampai mobil pemadam datang.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「けむりが出たら、立ったまま歩いてはいけません。体を低くして逃げなければなりません」 (Jika muncul asap, tidak boleh berjalan sambil berdiri tegak. Harus merendahkan tubuh saat melarikan diri).',
      },
      {
        questionJp: '安全教室のあとで、中村さんはどこへ行きましたか。',
        questionId: 'Ke mana Pak Nakamura pergi setelah kelas keselamatan?',
        options: [
          'すぐ消防署へ帰りました。',
          'わたしの家の近くの喫茶店へ行きました。',
          '小学校の教室で昼ごはんを食べました。',
          'わたしの家で晩ごはんを食べました。',
        ],
        optionsId: [
          'Langsung pulang ke kantor pemadam kebakaran.',
          'Pergi ke kedai kopi terdekat bersama keluarga saya.',
          'Makan siang di ruang kelas SD.',
          'Makan malam di rumah saya.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 disebutkan 「教室が終わったあとで、中村さんはうちの家族といっしょに近くの喫茶店で少し休みました」 (Setelah kelas selesai, Pak Nakamura beristirahat sejenak di kedai kopi terdekat bersama keluarga saya).',
      },
      {
        questionJp: 'この話の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi cerita ini?',
        options: [
          '中村さんは昼だけ働いて、夜はかならず家に帰ります。',
          '安全教室には子供だけが集まりました。',
          'わたしはまえにも消防車の中を見たことがあります。',
          '安全教室では、本物の消防車に乗ることができました。',
        ],
        optionsId: [
          'Pak Nakamura hanya bekerja siang hari dan selalu pulang ke rumah pada malam hari.',
          'Di kelas keselamatan hanya anak-anak yang berkumpul.',
          'Saya sebelumnya pernah melihat bagian dalam mobil pemadam kebakaran.',
          'Di kelas keselamatan, peserta bisa naik mobil pemadam kebakaran sungguhan.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「本物の消防車に乗せてもらったり」 (diizinkan naik mobil pemadam kebakaran sungguhan). Pilihan lain bertentangan dengan teks: Pak Nakamura kadang menginap di kantor, peserta terdiri dari anak-anak dan orang dewasa, serta ini pertama kalinya narator melihat bagian dalam mobil pemadam.',
      },
    ],
    level: 'hard',
  },

  // 3. Kerabat Petani Sayur di Nagano
  {
    title: 'Kerabat Petani Sayur di Nagano',
    titleJp: '長野で野菜を作る親戚',
    paragraphs: [
      {
        jp: 'わたしのおじとおばは、長野県のしずかな村で野菜を作っています。夏は東京よりすずしいので、キャベツやトマトがとてもおいしく育ちます。おじは朝五時ごろ起きて、まだすずしいうちにはたけの仕事をしなければなりません。おばは朝ごはんを作ったあとで、とれた野菜をきれいにあらって箱につめます。二人は六十歳をすぎていますが、毎日体を動かしているので、とても元気です。',
        id: 'Paman dan bibi saya menanam sayuran di sebuah desa yang tenang di Prefektur Nagano. Karena musim panas di sana lebih sejuk daripada Tokyo, kubis dan tomat tumbuh dengan sangat lezat. Paman bangun sekitar pukul lima pagi dan harus bekerja di ladang selagi masih sejuk. Setelah membuat sarapan, bibi mencuci bersih sayuran yang sudah dipanen lalu memasukkannya ke dalam kotak. Meskipun usia mereka sudah lewat enam puluh tahun, karena setiap hari menggerakkan tubuh, mereka sangat sehat.',
      },
      {
        jp: '去年の夏休みに、わたしは初めて一人で長野のおじの家へ遊びに行ったことがあります。東京から電車とバスで三時間半ぐらいかかりましたが、まどから見える山がとてもきれいでした。着いた次の日、わたしもおじといっしょにはたけへ行って、トマトをとる手伝いをしました。おじは仕事しながら、野菜の育て方やおいしいトマトの見分け方をいろいろ教えてくれました。昼は少しあつくなりましたが、はたけで食べた冷たいトマトは店のものよりずっと甘かったです。',
        id: 'Pada liburan musim panas tahun lalu, untuk pertama kalinya saya pernah pergi main sendirian ke rumah paman di Nagano. Dari Tokyo memakan waktu sekitar tiga setengah jam dengan kereta dan bus, tetapi pemandangan gunung dari jendela sangat indah. Keesokan harinya setelah tiba, saya juga ikut pergi ke ladang bersama paman dan membantu memetik tomat. Sambil bekerja, paman mengajari saya berbagai hal seperti cara menanam sayur dan cara membedakan tomat yang enak. Siang hari memang menjadi agak panas, tetapi tomat dingin yang saya makan di ladang jauh lebih manis daripada yang di toko.',
      },
      {
        jp: '三日目の夕方、東京へ帰るまえに、おばは大きい箱いっぱいに野菜を入れてくれました。重かったので電車で持っていくのはむりでしたが、おばがたくはいびんでうちへ送ってくれました。次の日に東京の家に野菜が届いたとき、母も弟もとても喜びました。わたしは今まで野菜を作る仕事がこんなにたいへんだと知りませんでした。今年の夏も時間があったら、また長野へ行って二人を手伝いたいと思います。',
        id: 'Pada sore hari ketiga sebelum pulang ke Tokyo, bibi mengisi penuh sebuah kotak besar dengan sayuran untuk saya. Karena berat sehingga tidak mungkin dibawa naik kereta, bibi mengirimkannya ke rumah kami lewat jasa pengiriman paket. Keesokan harinya ketika sayuran tiba di rumah di Tokyo, ibu dan adik laki-laki saya sangat senang. Sampai saat itu saya tidak tahu bahwa pekerjaan menanam sayur seberat ini. Jika musim panas tahun ini ada waktu, saya ingin pergi ke Nagano lagi untuk membantu mereka berdua.',
      },
    ],
    questions: [
      {
        questionJp: 'おじはどうして朝五時ごろ起きてはたけの仕事をしますか。',
        questionId: 'Mengapa paman bangun sekitar pukul lima pagi untuk bekerja di ladang?',
        options: [
          '朝ごはんを自分で作らなければならないからです。',
          'まだすずしいうちに仕事をしたいからです。',
          '朝七時に東京へ野菜を運ばなければならないからです。',
          '昼から雨が降ることが多いからです。',
        ],
        optionsId: [
          'Karena harus membuat sarapan sendiri.',
          'Karena harus bekerja selagi udara masih sejuk.',
          'Karena pukul tujuh pagi harus mengantar sayur ke Tokyo.',
          'Karena mulai siang sering turun hujan.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「おじは朝五時ごろ起きて、まだすずしいうちにはたけの仕事をしなければなりません」 (Paman bangun sekitar pukul lima pagi dan harus bekerja di ladang selagi masih sejuk).',
      },
      {
        questionJp: 'おばがくれた野菜は、どうやって東京の家へ運びましたか。',
        questionId: 'Bagaimana sayuran yang diberikan bibi dibawa ke rumah di Tokyo?',
        options: [
          'わたしが電車とバスで持って帰りました。',
          'おじが車で東京まで運んでくれました。',
          'おばがたくはいびんで送ってくれました。',
          '父が長野まで取りに行きました。',
        ],
        optionsId: [
          'Saya membawanya pulang dengan kereta dan bus.',
          'Paman mengantarkannya ke Tokyo dengan mobil.',
          'Bibi mengirimkannya lewat jasa pengiriman paket.',
          'Ayah pergi ke Nagano untuk mengambilnya.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「重かったので電車で持っていくのはむりでしたが、おばがたくはいびんでうちへ送ってくれました」 (Karena berat tidak mungkin dibawa naik kereta, bibi mengirimkannya lewat jasa pengiriman paket).',
      },
      {
        questionJp: 'この話の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi cerita ini?',
        options: [
          '長野の夏は東京よりあついです。',
          'わたしは去年の夏休みに、家族みんなで長野へ行きました。',
          'はたけで食べたトマトは、店で買うトマトより甘かったです。',
          'おじとおばはまだ五十歳ぐらいです。',
        ],
        optionsId: [
          'Musim panas di Nagano lebih panas daripada di Tokyo.',
          'Pada liburan musim panas tahun lalu, saya pergi ke Nagano bersama seluruh keluarga.',
          'Tomat yang dimakan di ladang lebih manis daripada tomat yang dibeli di toko.',
          'Paman dan bibi masih berusia sekitar lima puluh tahun.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「はたけで食べた冷たいトマトは店のものよりずっと甘かったです」. Pilihan lain salah karena Nagano lebih sejuk daripada Tokyo, narator pergi sendirian, dan paman bibi sudah lewat 60 tahun.',
      },
    ],
    level: 'hard',
  },

  // 4. Kakek yang Dulu Seorang Tukang Kayu
  {
    title: 'Kakek yang Dulu Seorang Tukang Kayu',
    titleJp: '大工だった祖父',
    paragraphs: [
      {
        jp: 'わたしの祖父は七十二歳で、若いころ四十年ぐらい大工の仕事をしていました。今は仕事をやめていますが、家のとなりの小さい小屋でときどき木のものを作っています。小屋の中にはたくさんの道具がきれいに並んでいて、いつもいい木のにおいがします。祖父は道具をとても大切にしているので、使ったあとでかならずきれいにふいてしまわなければなりません。わたしは小さいころから、祖父が木を切ったりけずったりするのを見るのが大好きでした。',
        id: 'Kakek saya berusia tujuh puluh dua tahun, dan saat muda beliau bekerja sebagai tukang kayu selama sekitar empat puluh tahun. Sekarang beliau sudah pensiun, tetapi kadang-kadang masih membuat barang-barang dari kayu di pondok kecil di sebelah rumah. Di dalam pondok tersusun rapi banyak peralatan, dan selalu tercium bau kayu yang harum. Karena kakek sangat menjaga peralatannya, setelah dipakai semua alat harus selalu dilap bersih dan disimpan kembali. Sejak kecil, saya sangat suka melihat kakek memotong dan menyerut kayu.',
      },
      {
        jp: '先月、今年小学校に入る弟のために、祖父が新しい勉強づくえを作ってくれました。作るまえに、祖父は弟の部屋の広さをはかって、ちょうどいい大きさを考えました。わたしもお手伝いをしたかったので、「わたしも木を切ってもいいですか」と聞きました。しかし、祖父は「あぶない道具はまだ使ってはいけないよ。かわりに紙やすりで木をみがいてくれ」と言いました。わたしは祖父といっしょにラジオを聞きながら、三日間かけてつくえを仕上げました。',
        id: 'Bulan lalu, kakek membuatkan meja belajar baru untuk adik laki-laki saya yang tahun ini masuk SD. Sebelum membuatnya, kakek mengukur luas kamar adik dan memikirkan ukuran yang pas. Karena saya juga ingin membantu, saya bertanya, "Apakah saya boleh memotong kayu juga?" Namun, kakek berkata, "Alat yang berbahaya belum boleh dipakai ya. Sebagai gantinya, tolong haluskan kayunya dengan amplas." Sambil mendengarkan radio bersama kakek, saya menyelesaikan meja itu selama tiga hari.',
      },
      {
        jp: 'できあがったつくえを弟の部屋へ運んだとき、弟はうれしくて何回もつくえにすわりました。母も「店で買うつくえよりずっとじょうぶで、あたたかい感じがしますね」と言って喜びました。祖父は少しはずかしそうに笑って、「大きくなっても使えるように作ったからな」と言いました。わたしは祖父の手が仕事で少しかたくなっているのを見て、長いあいだ家族のために働いてくれたんだと思いました。これからはわたしも祖父にいろいろな作り方を教えてもらいたいです。',
        id: 'Ketika meja yang sudah jadi dibawa ke kamar adik, adik sangat senang dan berkali-kali duduk di meja itu. Ibu juga gembira sambil berkata, "Jauh lebih kokoh daripada meja yang dibeli di toko dan terasa hangat ya." Kakek tertawa agak malu-malu lalu berkata, "Soalnya kakek membuatnya supaya tetap bisa dipakai meski sudah besar nanti." Melihat tangan kakek yang agak mengeras karena bekerja, saya merasa beliau telah bekerja lama demi keluarga. Ke depannya saya juga ingin diajari berbagai cara membuat barang oleh kakek.',
      },
    ],
    questions: [
      {
        questionJp: 'つくえを作るとき、わたしはどんな手伝いをしましたか。',
        questionId: 'Bantuan apa yang saya lakukan saat membuat meja?',
        options: [
          'あぶない道具で大きい木を切りました。',
          '紙やすりで木をみがきました。',
          '弟の部屋の広さをはかりました。',
          '小屋の道具を全部新しく買いました。',
        ],
        optionsId: [
          'Memotong kayu besar dengan alat yang berbahaya.',
          'Menghaluskan kayu dengan amplas.',
          'Mengukur luas kamar adik.',
          'Membeli semua peralatan pondok yang baru.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「あぶない道具はまだ使ってはいけないよ。かわりに紙やすりで木をみがいてくれ」 (Alat berbahaya belum boleh dipakai. Sebagai gantinya, haluskan kayunya dengan amplas).',
      },
      {
        questionJp: 'つくえを作るのに、どのぐらいかかりましたか。',
        questionId: 'Berapa lama waktu yang dibutuhkan untuk membuat meja itu?',
        options: [
          '一日かかりました。',
          '三日間かかりました。',
          '一週間かかりました。',
          '一か月かかりました。',
        ],
        optionsId: [
          'Memakan waktu satu hari.',
          'Memakan waktu tiga hari.',
          'Memakan waktu satu minggu.',
          'Memakan waktu satu bulan.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 disebutkan 「三日間かけてつくえを仕上げました」 (Menyelesaikan meja itu selama tiga hari).',
      },
      {
        questionJp: 'この話の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi cerita ini?',
        options: [
          '祖父は今も毎日大工の会社へ通っています。',
          '弟は今年中学校に入るよていです。',
          '祖父は道具を使ったあと、かならずきれいにしてしまいます。',
          '母は店のつくえのほうがじょうぶだと言いました。',
        ],
        optionsId: [
          'Kakek sampai sekarang masih berangkat ke perusahaan tukang kayu setiap hari.',
          'Adik laki-laki berencana masuk SMP tahun ini.',
          'Setelah memakai peralatan, kakek selalu membersihkannya dan menyimpannya.',
          'Ibu berkata bahwa meja di toko lebih kokoh.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「使ったあとでかならずきれいにふいてしまわなければなりません」. Pilihan lain salah karena kakek sudah pensiun, adik masuk SD, dan ibu mengatakan meja buatan kakek jauh lebih kokoh daripada meja toko.',
      },
    ],
    level: 'hard',
  },

  // 5. Istri Kakak yang Bekerja sebagai Penerjemah
  {
    title: 'Istri Kakak yang Bekerja sebagai Penerjemah',
    titleJp: '通訳の仕事をする兄の奥さん',
    paragraphs: [
      {
        jp: 'わたしの兄は三年まえに結婚して、今は大阪に住んでいます。兄の奥さんのゆかさんは三十歳で、英語と日本語の通訳の仕事をしています。ゆかさんは大学のときにアメリカへ留学したことがあるので、英語がとても上手です。ふだんは家で外国の資料を調べたり、新しい言葉を覚えたりしていますが、月に何回かホテルや大きい会社へ行って会議の通訳をします。むずかしい言葉もすぐに日本語になおさなければならないので、とても頭を使う仕事です。',
        id: 'Kakak laki-laki saya menikah tiga tahun yang lalu dan sekarang tinggal di Osaka. Istri kakak saya, Kak Yuka, berusia tiga puluh tahun dan bekerja sebagai penerjemah lisan bahasa Inggris dan Jepang. Karena Kak Yuka pernah kuliah di luar negeri di Amerika saat universitas, bahasa Inggrisnya sangat mahir. Biasanya ia memeriksa dokumen luar negeri atau menghafal kosakata baru di rumah, tetapi beberapa kali sebulan ia pergi ke hotel atau perusahaan besar untuk menerjemahkan rapat. Karena kata-kata yang sulit pun harus segera diterjemahkan ke bahasa Jepang, itu adalah pekerjaan yang sangat menguras pikiran.',
      },
      {
        jp: '二人には二歳になる男の子がいて、名前はたくみといいます。ゆかさんが外で通訳の仕事がある日は、朝早くたくみを保育園へ連れて行かなければなりません。その日は兄が仕事を少し早く終わらせて、夕方にたくみを迎えに行きます。二人はいつも前の日の夜に予定を話し合って、家事や育児をうまく分けています。ゆかさんは「兄が協力してくれるので、好きな仕事を続けられます」と笑顔で話していました。',
        id: 'Mereka berdua memiliki seorang anak laki-laki berusia dua tahun bernama Takumi. Pada hari ketika Kak Yuka ada pekerjaan penerjemahan di luar, ia harus mengantar Takumi ke tempat penitipan anak pagi-pagi sekali. Pada hari itu, kakak saya menyelesaikan pekerjaannya sedikit lebih cepat lalu menjemput Takumi pada sore hari. Mereka berdua selalu mendiskusikan jadwal pada malam sebelumnya dan membagi pekerjaan rumah serta mengasuh anak dengan baik. Kak Yuka bercerita sambil tersenyum, "Karena kakakmu mau bekerja sama, aku bisa terus menjalani pekerjaan yang kusukai."',
      },
      {
        jp: '先月の連休に、わたしは兄たちの家へ遊びに行きました。わたしが英語の宿題で困っていたので、ゆかさんが晩ごはんのあとで一時間ぐらい教えてくれました。ゆかさんは「まちがえてもいいから、どんどん声に出して練習するといいよ」と言ってくれました。わたしは今まで英語を話すのが少しはずかしかったけれど、ゆかさんのアドバイスを聞いて自信がつきました。わたしももっと勉強して、いつかゆかさんと英語で話せるようになりたいと思います。',
        id: 'Pada libur panjang bulan lalu, saya pergi main ke rumah keluarga kakak saya. Karena saya kesulitan dengan PR bahasa Inggris, Kak Yuka mengajari saya sekitar satu jam setelah makan malam. Kak Yuka berkata kepada saya, "Tidak apa-apa salah, sebaiknya terus berlatih mengucapkannya dengan lantang ya." Selama ini saya agak malu berbicara bahasa Inggris, tetapi setelah mendengar nasihat Kak Yuka saya menjadi percaya diri. Saya juga ingin belajar lebih giat agar suatu hari bisa berbicara bahasa Inggris dengan Kak Yuka.',
      },
    ],
    questions: [
      {
        questionJp: 'ゆかさんが外で仕事がある日、夕方にたくみを保育園へ迎えに行くのはだれですか。',
        questionId: 'Siapa yang menjemput Takumi di tempat penitipan anak pada sore hari saat Kak Yuka bekerja di luar?',
        options: [
          'ゆかさんです。',
          'わたしの兄です。',
          'わたしです。',
          'ゆかさんの両親です。',
        ],
        optionsId: [
          'Kak Yuka.',
          'Kakak laki-laki saya.',
          'Saya.',
          'Orang tua Kak Yuka.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「その日は兄が仕事を少し早く終わらせて、夕方にたくみを迎えに行きます」 (Pada hari itu, kakak saya menyelesaikan pekerjaan lebih cepat dan menjemput Takumi pada sore hari).',
      },
      {
        questionJp: 'ゆかさんはわたしに英語についてどんなアドバイスをくれましたか。',
        questionId: 'Nasihat apa yang diberikan Kak Yuka kepada saya tentang bahasa Inggris?',
        options: [
          '毎日三時間ぐらい辞書を読んだほうがいいと言いました。',
          'まちがえてはいけないので、ゆっくり書いたほうがいいと言いました。',
          'まちがえてもいいから、声に出して練習するといいと言いました。',
          'アメリカへ留学しないと上手にならないと言いました。',
        ],
        optionsId: [
          'Sebaiknya membaca kamus sekitar tiga jam setiap hari.',
          'Karena tidak boleh salah, sebaiknya menulis pelan-pelan.',
          'Tidak apa-apa salah, sebaiknya berlatih mengucapkannya dengan lantang.',
          'Tidak akan mahir jika tidak kuliah ke Amerika.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「まちがえてもいいから、どんどん声に出して練習するといいよ」 (Tidak apa-apa salah, sebaiknya terus berlatih mengucapkannya dengan lantang).',
      },
      {
        questionJp: 'この話の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi cerita ini?',
        options: [
          'ゆかさんは毎日ホテルへ行って会議の通訳をしています。',
          'ゆかさんは大学のときにアメリカへ留学したことがあります。',
          '兄とゆかさんは五年まえに結婚しました。',
          'わたしは先月の連休に、大阪でゆかさんの仕事を見に行きました。',
        ],
        optionsId: [
          'Kak Yuka pergi ke hotel setiap hari untuk menerjemahkan rapat.',
          'Kak Yuka pernah kuliah di luar negeri di Amerika saat universitas.',
          'Kakak dan Kak Yuka menikah lima tahun yang lalu.',
          'Pada libur panjang bulan lalu, saya pergi melihat pekerjaan Kak Yuka di Osaka.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「ゆかさんは大学のときにアメリカへ留学したことがあるので」. Pilihan lain salah karena ia ke hotel hanya beberapa kali sebulan, mereka menikah 3 tahun lalu, dan narator hanya main ke rumah mereka.',
      },
    ],
    level: 'hard',
  },

  // 6. Pemilik Toko Bunga di Depan Stasiun
  {
    title: 'Pemilik Toko Bunga di Depan Stasiun',
    titleJp: '駅前の花屋の主人',
    paragraphs: [
      {
        jp: 'わたしが毎日使っている駅のまえに、「さくら花店」という小さい花屋があります。店の主人は森さんという五十代ぐらいの男の人で、いつもみどりのエプロンをしています。森さんは毎朝五時ごろ市場へ行って、新鮮な花をたくさん買ってこなければなりません。店が開くのは朝九時ですが、そのまえに花の水をかえたり、店のまえをそうじしたりします。水曜日は店が休みなので、花を買いたいときは火曜日か木曜日に行くようにしています。',
        id: 'Di depan stasiun yang saya gunakan setiap hari, ada sebuah toko bunga kecil bernama "Toko Bunga Sakura". Pemilik tokonya adalah seorang pria berusia sekitar lima puluhan bernama Pak Mori yang selalu memakai celemek hijau. Setiap pagi sekitar pukul lima Pak Mori harus pergi ke pasar untuk membeli banyak bunga segar. Toko buka pukul sembilan pagi, tetapi sebelumnya ia mengganti air bunga dan membersihkan depan toko. Karena hari Rabu toko libur, ketika ingin membeli bunga saya selalu mengusahakan pergi pada hari Selasa atau Kamis.',
      },
      {
        jp: '土曜日と日曜日になると、大学生の娘さんが店を手伝いに来ます。娘さんは色の組み合わせを考えるのが上手なので、若いお客さんからとても人気があります。花束は千円のものからありますが、予約をしておけば、好きな色や花で作ってもらうこともできます。森さんはお客さんに花をわたすまえに、長持ちさせるための水のやり方をていねいに教えてくれます。いつも親切なので、町の人は誕生日や入学のお祝いのときにかならずこの店へ行きます。',
        id: 'Saat hari Sabtu dan Minggu tiba, anak perempuannya yang mahasiswi datang membantu di toko. Karena anak perempuannya pandai memikirkan kombinasi warna, ia sangat populer di kalangan pelanggan muda. Buket bunga tersedia mulai dari harga seribu yen, tetapi jika memesan terlebih dahulu, kita juga bisa dibuatkan dengan warna atau bunga yang disukai. Sebelum menyerahkan bunga kepada pelanggan, Pak Mori dengan ramah mengajari cara menyiram air agar bunganya tahan lama. Karena selalu ramah, warga kota selalu pergi ke toko ini saat ulang tahun atau perayaan masuk sekolah.',
      },
      {
        jp: '先週の金曜日、母の日のプレゼントを買うために、わたしは学校の帰りに森さんの店へ寄りました。母はピンクの花が好きなので、千五百円ぐらいで小さい花束を作ってもらいたいと思いました。しかし、母の日のまえはとても忙しいので、予約がないと少し待たなければなりませんでした。十五分ぐらい待ちましたが、森さんは「待たせてごめんね」と言って、きれいなリボンを無料でつけてくれました。家に帰って母に花束をあげたとき、母は「すごくきれいだね」と言ってとても喜んでくれました。',
        id: 'Hari Jumat minggu lalu, untuk membeli hadiah Hari Ibu, saya mampir ke toko Pak Mori sepulang sekolah. Karena ibu menyukai bunga berwarna merah muda, saya ingin dibuatkan buket kecil seharga sekitar seribu lima ratus yen. Namun, karena menjelang Hari Ibu sangat sibuk, tanpa reservasi saya harus menunggu sebentar. Saya menunggu sekitar lima belas menit, tetapi Pak Mori berkata "Maaf sudah membuatmu menunggu ya" lalu memasangkan pita cantik secara gratis. Ketika pulang ke rumah dan memberikan buket itu kepada ibu, ibu sangat gembira sambil berkata, "Cantik sekali ya."',
      },
    ],
    questions: [
      {
        questionJp: '森さんの娘さんはいつ店を手伝いに来ますか。',
        questionId: 'Kapan anak perempuan Pak Mori datang membantu di toko?',
        options: [
          '毎日朝九時から手伝います。',
          '水曜日の午後だけ手伝います。',
          '土曜日と日曜日に手伝います。',
          '母の日のまえの金曜日だけ手伝います。',
        ],
        optionsId: [
          'Membantu setiap hari mulai pukul sembilan pagi.',
          'Hanya membantu pada Rabu sore.',
          'Membantu pada hari Sabtu dan Minggu.',
          'Hanya membantu pada hari Jumat menjelang Hari Ibu.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「土曜日と日曜日になると、大学生の娘さんが店を手伝いに来ます」 (Saat hari Sabtu dan Minggu tiba, anak perempuannya yang mahasiswi datang membantu di toko).',
      },
      {
        questionJp: '先週の金曜日、わたしはどうして店で十五分ぐらい待ちましたか。',
        questionId: 'Mengapa pada hari Jumat minggu lalu saya menunggu sekitar lima belas menit di toko?',
        options: [
          '森さんが市場からまだ帰っていなかったからです。',
          '母の日のまえで忙しく、予約をしていなかったからです。',
          'ピンクの花が全部うりきれていたからです。',
          '娘さんがリボンを探すのに時間がかかったからです。',
        ],
        optionsId: [
          'Karena Pak Mori belum pulang dari pasar.',
          'Karena menjelang Hari Ibu sangat sibuk dan saya tidak membuat reservasi.',
          'Karena semua bunga merah muda sudah habis terjual.',
          'Karena anak perempuannya butuh waktu lama mencari pita.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「母の日のまえはとても忙しいので、予約がないと少し待たなければなりませんでした」 (Karena menjelang Hari Ibu sangat sibuk, tanpa reservasi harus menunggu sebentar).',
      },
      {
        questionJp: 'この話の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi cerita ini?',
        options: [
          '「さくら花店」は水曜日に休みの日です。',
          '花束は千五百円より安いものがありません。',
          'わたしはリボンのためにべつのお金をはらいました。',
          '森さんはいつも白いエプロンをして働いています。',
        ],
        optionsId: [
          '"Toko Bunga Sakura" libur pada hari Rabu.',
          'Tidak ada buket bunga yang lebih murah dari seribu lima ratus yen.',
          'Saya membayar uang tambahan untuk pita.',
          'Pak Mori selalu bekerja memakai celemek putih.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis 「水曜日は店が休みなので」. Pilihan lain salah karena buket ada mulai dari 1000 yen, pita diberikan gratis, dan Pak Mori memakai celemek hijau.',
      },
    ],
    level: 'hard',
  },

  // 7. Teman Sekelas yang Ingin Menjadi Pilot
  {
    title: 'Teman Sekelas yang Ingin Menjadi Pilot',
    titleJp: 'パイロットになりたいクラスメート',
    paragraphs: [
      {
        jp: 'わたしの大学には、パイロットになることを夢見ているクラスメートがいます。名前はけんじさんで、わたしたちと同じ二十歳の男の人です。けんじさんは中学生のときに初めて飛行機に乗って北海道へ行ったことがあります。そのとき、まどから見た雲の上のけしきに感動して、将来は飛行機を運転する仕事がしたいと思うようになりました。パイロットになるには英語も健康な体も必要なので、けんじさんは毎日とてもまじめに生活しています。',
        id: 'Di universitas saya ada seorang teman sekelas yang bermimpi menjadi pilot. Namanya Kenji, seorang laki-laki berusia dua puluh tahun sama seperti kami. Kenji pernah naik pesawat untuk pertama kalinya saat SMP ketika pergi ke Hokkaido. Saat itu, ia terkesan dengan pemandangan di atas awan yang dilihatnya dari jendela, lalu mulai ingin melakukan pekerjaan menerbangkan pesawat di masa depan. Karena untuk menjadi pilot diperlukan bahasa Inggris dan tubuh yang sehat, Kenji menjalani hidup dengan sangat disiplin setiap hari.',
      },
      {
        jp: 'けんじさんは朝六時に起きて、学校のまえに三十分ぐらいジョギングをしています。授業のあとでは図書館で英語の勉強をしたり、飛行機の仕組みについての本を読んだりします。夜おそくまで起きていてはいけないので、十一時まえにはかならずねることにしているそうです。週末には空港の近くのカフェでアルバイトをして、将来の試験のためにお金をためています。アルバイトの休けい時間に、まどから飛行機がとぶのを見るのが一番の楽しみだそうです。',
        id: 'Kenji bangun pukul enam pagi dan joging sekitar tiga puluh menit sebelum kuliah. Setelah kuliah, ia belajar bahasa Inggris di perpustakaan atau membaca buku tentang cara kerja pesawat. Katanya, karena tidak boleh begadang sampai larut malam, ia selalu tidur sebelum pukul sebelas. Pada akhir pekan, ia bekerja paruh waktu di kafe dekat bandara untuk menabung uang demi ujian masa depannya. Katanya, hal yang paling menyenangkan adalah melihat pesawat terbang dari jendela saat jam istirahat kerja paruh waktu.',
      },
      {
        jp: '先週の木曜日、わたしはけんじさんと学食で昼ごはんを食べながら、将来の仕事について話しました。わたしはまだ自分が何をしたいか決まっていないので、少しうらやましいと思いました。すると、けんじさんは「急いで決めなくてもいいよ。いろいろな人に話を聞いたり、新しいことを試したりすると見つかると思うよ」と言ってくれました。その言葉を聞いて、わたしもまず興味がある仕事をいくつか調べてみようと思いました。けんじさんがいつか本当にパイロットになったら、ぜひその飛行機に乗ってみたいです。',
        id: 'Hari Kamis minggu lalu, sambil makan siang bersama Kenji di kantin kampus, saya berbicara tentang pekerjaan masa depan. Karena saya sendiri belum menentukan apa yang ingin saya lakukan, saya merasa sedikit iri. Lalu Kenji berkata kepada saya, "Tidak perlu terburu-buru memutuskan kok. Menurutku kamu akan menemukannya kalau mendengarkan cerita dari berbagai orang atau mencoba hal-hal baru." Mendengar kata-kata itu, saya pun berpikir untuk terlebih dahulu mencari tahu beberapa pekerjaan yang menarik minat saya. Jika suatu hari Kenji benar-benar menjadi pilot, saya sungguh ingin mencoba naik pesawatnya.',
      },
    ],
    questions: [
      {
        questionJp: 'けんじさんはどうしてパイロットになりたいと思うようになりましたか。',
        questionId: 'Mengapa Kenji mulai ingin menjadi pilot?',
        options: [
          '父が飛行機のパイロットだったからです。',
          '中学生のときに飛行機から見たけしきに感動したからです。',
          '空港のカフェでパイロットと話したからです。',
          '大学で飛行機の授業をとったからです。',
        ],
        optionsId: [
          'Karena ayahnya adalah seorang pilot pesawat.',
          'Karena terkesan dengan pemandangan yang dilihatnya dari pesawat saat SMP.',
          'Karena berbicara dengan seorang pilot di kafe bandara.',
          'Karena mengambil kelas tentang pesawat di universitas.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「中学生のときに初めて飛行機に乗って北海道へ行ったことがあります。そのとき、まどから見た雲の上のけしきに感動して、将来は飛行機を運転する仕事がしたいと思うようになりました」.',
      },
      {
        questionJp: 'けんじさんは週末に何をしてお金をためていますか。',
        questionId: 'Apa yang dilakukan Kenji pada akhir pekan untuk menabung uang?',
        options: [
          '大学の図書館でアルバイトをしています。',
          '英語の先生をしています。',
          '空港の近くのカフェでアルバイトをしています。',
          '学食で料理を作る手伝いをしています。',
        ],
        optionsId: [
          'Bekerja paruh waktu di perpustakaan universitas.',
          'Menjadi guru bahasa Inggris.',
          'Bekerja paruh waktu di kafe dekat bandara.',
          'Membantu memasak di kantin kampus.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「週末には空港の近くのカフェでアルバイトをして、将来の試験のためにお金をためています」.',
      },
      {
        questionJp: 'この話の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi cerita ini?',
        options: [
          'けんじさんは毎晩十二時すぎまで英語を勉強しています。',
          'わたしはもう将来の仕事を決めています。',
          'けんじさんは学校のまえに三十分ぐらいジョギングをしています。',
          'けんじさんはまだ一度も飛行機に乗ったことがありません。',
        ],
        optionsId: [
          'Kenji belajar bahasa Inggris setiap malam sampai lewat pukul dua belas.',
          'Saya sudah menentukan pekerjaan masa depan saya.',
          'Kenji joging sekitar tiga puluh menit sebelum kuliah.',
          'Kenji belum pernah sekali pun naik pesawat.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「朝六時に起きて、学校のまえに三十分ぐらいジョギングをしています」. Pilihan lain salah karena ia tidur sebelum jam 11, narator belum menentukan pekerjaan, dan Kenji pernah naik pesawat ke Hokkaido.',
      },
    ],
    level: 'hard',
  },

  // 8. Petugas Pos yang Selalu Tepat Waktu
  {
    title: 'Petugas Pos yang Selalu Tepat Waktu',
    titleJp: 'いつも時間通りに来る郵便局員',
    paragraphs: [
      {
        jp: 'わたしの町には、毎日午前十時半ごろ赤いバイクで手紙を運んでくれる郵便局員の吉田さんがいます。吉田さんは四十歳ぐらいの男の人で、雨が降る日も雪の日も休まずに配達をしています。道がすべりやすい日はあぶないので、いつもよりゆっくり安全に運転しなければなりません。吉田さんは町のお年寄りの名前をほとんど覚えていて、会うといつも「おはようございます、お元気ですか」と声をかけます。ですから、町の人はみんな吉田さんをとても信頼しています。',
        id: 'Di kota saya ada Pak Yoshida, seorang petugas pos yang setiap hari sekitar pukul sepuluh tiga puluh pagi mengantarkan surat dengan sepeda motor merah. Pak Yoshida adalah pria berusia sekitar empat puluh tahun yang tetap mengantar tanpa libur baik saat hujan maupun bersalju. Pada hari ketika jalanan licin, karena berbahaya, ia harus mengemudi lebih pelan dan aman daripada biasanya. Pak Yoshida hafal hampir semua nama lansia di kota, dan setiap kali bertemu ia selalu menyapa, "Selamat pagi, apa kabar?" Oleh karena itu, semua warga kota sangat memercayai Pak Yoshida.',
      },
      {
        jp: '先月、わたしの祖母が福岡に住んでいるいとこに大きい荷物を送りたいと言いました。しかし、箱がとても重くて、祖母は一人で郵便局まで運ぶことができませんでした。そのとき、ちょうど手紙を届けに来た吉田さんが「よかったら、あしたの午後、荷物を取りに来てもいいですよ」と親切に言ってくれました。速達で送りたいときは午後三時まえに申し込まなければならないことも教えてくれました。祖母は「本当に助かります」と言って、とてもうれしそうでした。',
        id: 'Bulan lalu, nenek saya berkata ingin mengirim paket besar kepada sepupu yang tinggal di Fukuoka. Namun, kotaknya sangat berat sehingga nenek tidak bisa membawanya sendirian ke kantor pos. Saat itu, Pak Yoshida yang kebetulan datang mengantar surat dengan ramah berkata, "Kalau berkenan, besok sore saya boleh datang mengambil paketnya lho." Ia juga memberi tahu bahwa jika ingin mengirim lewat pos kilat, harus mendaftar sebelum pukul tiga sore. Nenek tampak sangat senang sambil berkata, "Sungguh sangat terbantu."',
      },
      {
        jp: '次の日の午後二時ごろ、吉田さんが小さい車でうちのまえまで来て、荷物をていねいに運んでくれました。荷物にはわれやすいおかしも入っていたので、祖母は「気をつけて運んでくださいね」とお願いしました。二日あとに、福岡のいとこから「おかしが一つもわれずに、無事に届きましたよ」と電話がありました。祖母はお礼に、次に吉田さんが来たとき、冷たいお茶を一本わたしました。わたしは毎日当たり前のように届く手紙も、吉田さんのような人の努力のおかげだと思いました。',
        id: 'Keesokan harinya sekitar pukul dua sore, Pak Yoshida datang ke depan rumah kami dengan mobil kecil dan mengangkut paket itu dengan hati-hati. Karena di dalam paket juga ada kue yang mudah pecah, nenek meminta, "Tolong bawa dengan hati-hati ya." Dua hari kemudian, ada telepon dari sepupu di Fukuoka yang mengatakan, "Kuenya tiba dengan selamat tanpa satu pun yang pecah." Sebagai ucapan terima kasih, ketika Pak Yoshida datang berikutnya, nenek memberinya sebotol teh dingin. Saya merasa surat yang tiba setiap hari seperti hal biasa pun berkat kerja keras orang-orang seperti Pak Yoshida.',
      },
    ],
    questions: [
      {
        questionJp: '吉田さんはふだん、何時ごろ手紙を運んでくれますか。',
        questionId: 'Biasanya sekitar pukul berapa Pak Yoshida mengantarkan surat?',
        options: [
          '午前八時ごろです。',
          '午前十時半ごろです。',
          '午後二時ごろです。',
          '午後三時ごろです。',
        ],
        optionsId: [
          'Sekitar pukul delapan pagi.',
          'Sekitar pukul sepuluh tiga puluh pagi.',
          'Sekitar pukul dua sore.',
          'Sekitar pukul tiga sore.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「毎日午前十時半ごろ赤いバイクで手紙を運んでくれる郵便局員の吉田さんがいます」 (Setiap hari sekitar pukul sepuluh tiga puluh pagi mengantarkan surat).',
      },
      {
        questionJp: '祖母はどうして吉田さんに冷たいお茶をわたしましたか。',
        questionId: 'Mengapa nenek memberikan teh dingin kepada Pak Yoshida?',
        options: [
          '吉田さんが福岡まで車で行ってくれたからです。',
          '重い荷物を無事に届けてもらったお礼のためです。',
          '吉田さんが新しい赤いバイクを買ったからです。',
          '祖母の誕生日におかしをもらったからです。',
        ],
        optionsId: [
          'Karena Pak Yoshida pergi ke Fukuoka dengan mobil.',
          'Sebagai ucapan terima kasih karena paket beratnya telah diantarkan dengan selamat.',
          'Karena Pak Yoshida membeli sepeda motor merah baru.',
          'Karena mendapat kue saat ulang tahun nenek.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 dijelaskan bahwa setelah sepupu menelepon paket tiba dengan selamat, 「祖母はお礼に、次に吉田さんが来たとき、冷たいお茶を一本わたしました」.',
      },
      {
        questionJp: 'この話の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi cerita ini?',
        options: [
          '雨が降る日は、吉田さんは配達を休みます。',
          '速達で送るには、午後三時まえに申し込まなければなりません。',
          '吉田さんはバイクで祖母の大きい荷物を運びました。',
          '福岡へ送ったおかしは、半分ぐらいわれてしまいました。',
        ],
        optionsId: [
          'Pada hari hujan, Pak Yoshida libur mengantar.',
          'Untuk mengirim lewat pos kilat, harus mendaftar sebelum pukul tiga sore.',
          'Pak Yoshida membawa paket besar nenek dengan sepeda motor.',
          'Kue yang dikirim ke Fukuoka pecah sekitar setengahnya.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「速達で送りたいときは午後三時まえに申し込まなければならないことも教えてくれました」. Pilihan lain salah karena ia tidak libur saat hujan, membawa paket dengan mobil kecil, dan kue tiba tanpa satu pun yang pecah.',
      },
    ],
    level: 'hard',
  },

  // 9. Bibi yang Menjadi Desainer di Yokohama
  {
    title: 'Bibi yang Menjadi Desainer di Yokohama',
    titleJp: '横浜で服を作るおば',
    paragraphs: [
      {
        jp: 'わたしの母の妹は、横浜で服のデザインをする仕事をしています。おばは三十八歳で、小さいけれどおしゃれなアトリエを持っています。アトリエでは、おばと二人の若いスタッフが、ワンピースやコート、かばんなどを作っています。新しい服を作るまえに、かならず何枚も絵をかいて、布の色や形をじっくり選ばなければなりません。おばの作った服は着やすいので、遠くから買いに来るお客さんもたくさんいます。',
        id: 'Adik perempuan ibu saya bekerja mendesain pakaian di Yokohama. Bibi berusia tiga puluh delapan tahun dan memiliki sebuah studio kecil tetapi bergaya. Di studio itu, bibi bersama dua staf muda membuat terusan, mantel, tas, dan lainnya. Sebelum membuat pakaian baru, mereka harus selalu menggambar beberapa sketsa lalu memilih warna dan bentuk kain dengan teliti. Karena pakaian buatan bibi nyaman dipakai, banyak juga pelanggan yang datang membeli dari jauh.',
      },
      {
        jp: '先月の日曜日、わたしは初めておばのアトリエを見学しに行ったことがあります。部屋にはきれいな色の布やボタンがたくさん並んでいて、見ているだけでわくわくしました。その日、おばは「せっかく来たから、小さいふくろを作ってみない？」とさそってくれました。わたしはミシンを使ったことがなかったので少し心配でしたが、おばがとなりで教えてくれながら、いっしょにぬいました。三十分ぐらいでかわいい青いふくろができて、とてもうれしかったです。',
        id: 'Hari Minggu bulan lalu, untuk pertama kalinya saya berkunjung melihat studio bibi. Di ruangan itu berjajar banyak kain dan kancing berwarna cantik, melihatnya saja sudah membuat saya bersemangat. Hari itu bibi mengajak saya, "Mumpung sudah datang, mau coba membuat kantong kecil?" Karena saya belum pernah memakai mesin jahit, saya agak khawatir, tetapi sambil diajari bibi di sebelah saya, kami menjahitnya bersama. Dalam waktu sekitar tiga puluh menit jadilah sebuah kantong biru yang lucu, dan saya sangat senang.',
      },
      {
        jp: '夕方になって仕事が終わったあとで、おばと横浜の海の近くで晩ごはんを食べました。そのとき、おばは「服を作るのは時間がかかってたいへんだけど、お客さんが笑顔で着てくれると疲れが全部きえるのよ」と話してくれました。帰るまえに、おばは秋に使えるあたたかいマフラーをわたしにプレゼントしてくれました。それはおばが自分でデザインしたマフラーなので、わたしは毎日大切に使っています。次は冬休みにまた横浜へ行って、もっとむずかしいものを作ってみたいです。',
        id: 'Setelah pekerjaan selesai menjelang sore, saya dan bibi makan malam di dekat laut Yokohama. Saat itu bibi bercerita kepada saya, "Membuat pakaian memang butuh waktu dan melelahkan, tetapi saat pelanggan memakainya dengan tersenyum, semua rasa lelah langsung hilang." Sebelum pulang, bibi menghadiahi saya sebuah syal hangat yang bisa dipakai pada musim gugur. Karena itu syal yang didesain sendiri oleh bibi, saya memakainya dengan penuh perhatian setiap hari. Berikutnya pada liburan musim dingin saya ingin pergi ke Yokohama lagi dan mencoba membuat barang yang lebih sulit.',
      },
    ],
    questions: [
      {
        questionJp: 'おばのアトリエでは、全部で何人が働いていますか。',
        questionId: 'Secara keseluruhan ada berapa orang yang bekerja di studio bibi?',
        options: [
          'おば一人だけです。',
          '二人です。',
          '三人です。',
          '四人です。',
        ],
        optionsId: [
          'Hanya bibi seorang diri.',
          'Dua orang.',
          'Tiga orang.',
          'Empat orang.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「アトリエでは、おばと二人の若いスタッフが、ワンピースやコート、かばんなどを作っています」 (Bibi + 2 staf muda = 3 orang).',
      },
      {
        questionJp: 'わたしがアトリエで作ったものは何ですか。',
        questionId: 'Apa yang saya buat di studio?',
        options: [
          'あたたかいマフラーです。',
          '小さい青いふくろです。',
          'きれいなワンピースです。',
          '大きいコートです。',
        ],
        optionsId: [
          'Syal yang hangat.',
          'Kantong biru kecil.',
          'Terusan yang cantik.',
          'Mantel yang besar.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「三十分ぐらいでかわいい青いふくろができて、とてもうれしかったです」 (Syal hangat adalah hadiah dari bibi, bukan yang dibuat oleh narator).',
      },
      {
        questionJp: 'この話の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi cerita ini?',
        options: [
          'わたしはまえにもミシンを何回も使ったことがあります。',
          '晩ごはんはおばのアトリエの中で食べました。',
          'おばは服を作るまえに、まず絵をかいて布を選びます。',
          'わたしは来週の夏休みにまた横浜へ行くよていです。',
        ],
        optionsId: [
          'Saya sebelumnya sudah berkali-kali memakai mesin jahit.',
          'Kami makan malam di dalam studio bibi.',
          'Sebelum membuat pakaian, bibi terlebih dahulu menggambar sketsa dan memilih kain.',
          'Saya berencana pergi ke Yokohama lagi pada liburan musim panas minggu depan.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「新しい服を作るまえに、かならず何枚も絵をかいて、布の色や形をじっくり選ばなければなりません」. Pilihan lain salah karena narator belum pernah pakai mesin jahit, mereka makan malam di dekat laut Yokohama, dan narator ingin ke sana lagi saat liburan musim dingin.',
      },
    ],
    level: 'hard',
  },

  // 10. Para Senior di Tempat Kerja Paruh Waktu Supermarket
  {
    title: 'Para Senior di Tempat Kerja Paruh Waktu Supermarket',
    titleJp: 'スーパーの売り場の先輩たち',
    paragraphs: [
      {
        jp: 'わたしは三か月まえから、駅の近くの大きいスーパーでアルバイトをしています。わたしの仕事は、野菜やくだものの売り場で商品を並べたり、ねだんのシールをはったりすることです。売り場の責任者の鈴木さんはとてもきちんとした人で、仕事のルールを最初に全部教えてくれました。たとえば、始まる十分まえにはかならず店に来て、きれいに手をあらわなければなりません。また、仕事をしているあいだは、自分のスマートフォンを見てはいけないことになっています。',
        id: 'Sejak tiga bulan yang lalu, saya bekerja paruh waktu di sebuah supermarket besar dekat stasiun. Pekerjaan saya adalah menata barang dan menempelkan stiker harga di bagian sayur dan buah. Pak Suzuki, penanggung jawab bagian tersebut, adalah orang yang sangat disiplin dan sejak awal telah mengajari saya semua aturan kerja. Misalnya, sepuluh menit sebelum mulai harus sudah datang ke toko dan mencuci tangan dengan bersih. Selain itu, selama bekerja tidak diperbolehkan melihat ponsel pribadi.',
      },
      {
        jp: '売り場には、同じ大学生の先輩が二人いて、いつも親切に助けてくれます。平日の夕方は会社帰りの人が多いので忙しいですが、日曜日の午前中は家族づれが多くて、平日よりさらに忙しくなります。始めたばかりのころ、わたしはねだんをまちがえそうになって困ったことがあります。そのとき、先輩の田中さんがすぐに気づいて、「あせらなくてもいいよ。まちがえるまえに、いつでも聞いてね」と言ってくれました。先輩たちのおかげで、今は一人でいろいろな仕事ができるようになりました。',
        id: 'Di bagian itu ada dua senior sesama mahasiswa yang selalu membantu dengan ramah. Sore hari kerja memang sibuk karena banyak orang pulang kantor, tetapi Minggu pagi lebih sibuk lagi daripada hari kerja karena banyak keluarga yang datang. Saat baru mulai bekerja, saya pernah kebingungan karena hampir salah menempelkan harga. Saat itu, Kak Tanaka yang merupakan senior saya segera menyadarinya lalu berkata, "Tidak perlu terburu-buru kok. Sebelum salah, tanyakan saja kapan pun ya." Berkat para senior, sekarang saya sudah bisa mengerjakan berbagai tugas sendiri.',
      },
      {
        jp: '先週から、わたしの売り場に新しい高校生のアルバイトが入りました。まだ緊張しているようだったので、わたしは休憩時間に飲み物を買いながら、自分の失敗した話をしてあげました。すると、その高校生は「わたしもがんばります」と笑顔で言ってくれました。鈴木さんからも「教えるのが上手になったね」とほめられて、とてもうれしかったです。これからも先輩たちから学びながら、新しい仲間といっしょに楽しく働きたいと思います。',
        id: 'Sejak minggu lalu, seorang pekerja paruh waktu baru yang masih siswa SMA masuk ke bagian saya. Karena ia tampak masih gugup, saat jam istirahat sambil membeli minuman, saya menceritakan pengalaman kegagalan saya kepadanya. Lalu siswa SMA itu berkata sambil tersenyum, "Saya juga akan berusaha keras." Saya juga dipuji oleh Pak Suzuki, "Kamu sudah pintar mengajari ya," sehingga saya sangat senang. Ke depannya, sambil terus belajar dari para senior, saya ingin bekerja dengan menyenangkan bersama rekan baru.',
      },
    ],
    questions: [
      {
        questionJp: 'このスーパーで、一番忙しいのはいつですか。',
        questionId: 'Kapan waktu yang paling sibuk di supermarket ini?',
        options: [
          '平日の午前中です。',
          '平日の夕方です。',
          '土曜日の夜です。',
          '日曜日の午前中です。',
        ],
        optionsId: [
          'Pagi hari kerja.',
          'Sore hari kerja.',
          'Sabtu malam.',
          'Minggu pagi.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「平日の夕方は会社帰りの人が多いので忙しいですが、日曜日の午前中は家族づれが多くて、平日よりさらに忙しくなります」 (Minggu pagi lebih sibuk lagi daripada hari kerja).',
      },
      {
        questionJp: 'わたしは新しい高校生のアルバイトに何をしましたか。',
        questionId: 'Apa yang saya lakukan untuk pekerja paruh waktu baru yang masih siswa SMA?',
        options: [
          '休憩時間に自分の失敗した話をしました。',
          '野菜とくだものをプレゼントしました。',
          '仕事のルールを紙に書いてわたしました。',
          '駅までいっしょに帰ってあげました。',
        ],
        optionsId: [
          'Menceritakan pengalaman kegagalan saya saat jam istirahat.',
          'Menghadiahinya sayur dan buah.',
          'Menuliskan aturan kerja di kertas dan menyerahkannya.',
          'Menemaninya pulang sampai stasiun.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「わたしは休憩時間に飲み物を買いながら、自分の失敗した話をしてあげました」 (Saat jam istirahat sambil membeli minuman, saya menceritakan pengalaman kegagalan saya kepadanya).',
      },
      {
        questionJp: 'この話の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi cerita ini?',
        options: [
          '仕事が始まるちょうどその時間に店に着けばいいです。',
          '仕事をしているあいだも、少しならスマートフォンを見てもいいです。',
          'わたしは三か月まえからこのスーパーで働いています。',
          '売り場には、高校生の先輩が二人います。',
        ],
        optionsId: [
          'Cukup tiba di toko tepat pada jam kerja dimulai.',
          'Selama bekerja boleh melihat ponsel asal sebentar.',
          'Saya sudah bekerja di supermarket ini sejak tiga bulan yang lalu.',
          'Di bagian tersebut ada dua senior siswa SMA.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「わたしは三か月まえから、駅の近くの大きいスーパーでアルバイトをしています」. Pilihan lain salah karena harus datang 10 menit sebelum mulai, tidak boleh melihat ponsel saat bekerja, dan dua seniornya adalah mahasiswa (bukan siswa SMA).',
      },
    ],
    level: 'hard',
  },
];
