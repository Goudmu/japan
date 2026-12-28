import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_PEOPLE: QuizReadingRaw[] = [
  // 1. Keluarga Saya yang Ramai
  {
    title: 'Keluarga Saya yang Ramai',
    titleJp: 'わたしの家族',
    paragraphs: [
      {
        jp: 'わたしの家族は五人です。父と母と兄と妹とわたしです。今、両親と妹とわたしは大阪の家に住んでいます。兄は会社員ですから、去年から東京で一人ぐらしをしています。家はいつもとてもにぎやかです。',
        id: 'Keluarga saya terdiri dari lima orang. Ada ayah, ibu, kakak laki-laki, adik perempuan, dan saya. Sekarang, kedua orang tua, adik perempuan, dan saya tinggal di rumah di Osaka. Karena kakak laki-laki saya karyawan perusahaan, sejak tahun lalu dia tinggal sendiri di Tokyo. Rumah kami selalu sangat ramai.',
      },
      {
        jp: '父は銀行の会社員で、毎日朝七時に家を出ます。とてもいそがしいですが、休みの日にはよく家族と公園へ散歩に行きます。母は家で仕事をしていますが、毎日おいしい料理を作ってくれます。母のカレーライスは家族みんなが大好きです。妹は元気な高校生で、学校でテニスをしています。',
        id: 'Ayah adalah karyawan perusahaan bank dan setiap hari berangkat dari rumah pukul tujuh pagi. Meskipun sangat sibuk, pada hari libur ayah sering pergi berjalan-jalan ke taman bersama keluarga. Ibu bekerja di rumah, tetapi setiap hari memasakkan masakan yang lezat untuk kami. Nasi kari buatan ibu sangat disukai oleh seluruh keluarga. Adik perempuan saya adalah siswi SMA yang ceria, dan di sekolah dia bermain tenis.',
      },
      {
        jp: 'わたしは大学生で、今、英語と経済を勉強しています。ときどき東京の兄から電話が来ます。兄は休みに大阪へ帰るとき、いつもおみやげを買ってくれます。来月の休みに、家族五人で京都へ旅行に行くよていです。みんなで写真をたくさんとりたいです。',
        id: 'Saya adalah mahasiswa dan sekarang sedang belajar bahasa Inggris dan ekonomi. Kadang-kadang kakak laki-laki saya di Tokyo menelepon. Ketika pulang ke Osaka saat libur, kakak selalu membelikan oleh-oleh untuk kami. Pada hari libur bulan depan, kami berlima berencana pergi berwisata ke Kyoto. Kami ingin mengambil banyak foto bersama-sama.',
      },
    ],
    questions: [
      {
        questionJp: '今、大阪の家に何人住んでいますか。',
        questionId: 'Sekarang, berapa orang yang tinggal di rumah Osaka?',
        options: ['三人です。', '四人です。', '五人です。', '六人です。'],
        optionsId: ['Tiga orang.', 'Empat orang.', 'Lima orang.', 'Enam orang.'],
        answerIdx: 1,
        exp: 'Keluarga penulis berjumlah 5 orang, tetapi di paragraf 1 disebutkan bahwa sekarang yang tinggal di rumah Osaka adalah kedua orang tua, adik perempuan, dan penulis (4 orang), sedangkan kakak laki-laki tinggal sendiri di Tokyo.',
      },
      {
        questionJp: 'お母さんはどんな人ですか。',
        questionId: 'Ibu adalah orang yang seperti apa?',
        options: [
          '毎日朝七時に銀行へ行きます。',
          '東京で一人ぐらしをしています。',
          '学校でテニスを教えています。',
          '家で仕事をして、毎日料理を作ります。',
        ],
        optionsId: [
          'Setiap hari pergi ke bank pukul tujuh pagi.',
          'Tinggal sendiri di Tokyo.',
          'Mengajar tenis di sekolah.',
          'Bekerja di rumah dan memasak setiap hari.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 dijelaskan 「母は家で仕事をしながら、毎日おいしい料理を作ってくれます」 (Ibu sambil bekerja di rumah, setiap hari memasakkan masakan yang lezat).',
      },
      {
        questionJp: '来月の休みに、家族は何をしますか。',
        questionId: 'Pada hari libur bulan depan, apa yang akan dilakukan keluarga?',
        options: [
          '五人で京都へ旅行に行きます。',
          '東京の兄の家へ行きます。',
          'みんなで公園でテニスをします。',
          '家でカレーライスを作ります。',
        ],
        optionsId: [
          'Pergi berwisata ke Kyoto berlima.',
          'Pergi ke rumah kakak laki-laki di Tokyo.',
          'Bermain tenis bersama di taman.',
          'Membuat nasi kari di rumah.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 disebutkan 「来月の休みに、家族五人で京都へ旅行に行くよていです」 (Pada hari libur bulan depan, kami berlima berencana pergi berwisata ke Kyoto).',
      },
    ],
    level: 'easy',
  },

  // 2. Teman Mahasiswa Asing dari Indonesia
  {
    title: 'Teman Mahasiswa Asing dari Indonesia',
    titleJp: 'インドネシアからの留学生',
    paragraphs: [
      {
        jp: 'わたしの大学にインドネシアからの留学生がいます。名前はアリさんです。アリさんは二十歳で、今年四月に日本へ来ました。今は大学の近くのアパートに住んでいます。背が高くて、いつもえがおの親切な男の人です。',
        id: 'Di universitas saya ada mahasiswa asing dari Indonesia. Namanya Ali. Ali berumur dua puluh tahun dan datang ke Jepang pada bulan April tahun ini. Sekarang dia tinggal di apartemen dekat universitas. Dia adalah laki-laki yang tinggi, ramah, dan selalu tersenyum.',
      },
      {
        jp: 'アリさんは日本のアニメと音楽が好きですから、日本語を勉強しています。毎日二時間ぐらい図書館で漢字とことばを覚えます。わからないことがあるとき、よくわたしに質問します。アリさんの日本語はもうとても上手です。クラスには他の国からの留学生もたくさんいて、みんなアリさんと仲がいいです。',
        id: 'Karena menyukai anime dan musik Jepang, Ali belajar bahasa Jepang. Setiap hari dia menghafal kanji dan kosakata di perpustakaan selama sekitar dua jam. Ketika ada hal yang tidak dimengerti, dia sering bertanya kepada saya. Bahasa Jepang Ali sudah sangat mahir. Di kelas juga ada banyak mahasiswa asing dari negara lain, dan semuanya akrab dengan Ali.',
      },
      {
        jp: '先週の日曜日、わたしはアリさんと町の大きい本屋へ行きました。アリさんはそこで日本のまんがを三冊買いました。それから、いっしょに喫茶店に入って、コーヒーを飲みながら話しました。アリさんは「将来、日本の会社で働きたいです」と言いました。わたしはアリさんのゆめをおうえんしています。',
        id: 'Hari Minggu minggu lalu, saya pergi ke toko buku besar di kota bersama Ali. Ali membeli tiga buku komik Jepang di sana. Setelah itu, kami masuk ke kafe bersama dan mengobrol sambil minum kopi. Ali berkata, "Di masa depan, saya ingin bekerja di perusahaan Jepang." Saya mendukung impian Ali.',
      },
    ],
    questions: [
      {
        questionJp: 'アリさんはいつ日本へ来ましたか。',
        questionId: 'Kapan Ali datang ke Jepang?',
        options: [
          '去年の四月に来ました。',
          '先月の日曜日に来ました。',
          '今年の四月に来ました。',
          '二十年前に来ました。',
        ],
        optionsId: [
          'Datang pada bulan April tahun lalu.',
          'Datang pada hari Minggu bulan lalu.',
          'Datang pada bulan April tahun ini.',
          'Datang dua puluh tahun yang lalu.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「アリさんは二十歳で、今年四月に日本へ来ました」 (Ali berumur 20 tahun dan datang ke Jepang pada bulan April tahun ini).',
      },
      {
        questionJp: 'アリさんは毎日どこで漢字を覚えますか。',
        questionId: 'Di mana Ali menghafal kanji setiap hari?',
        options: [
          '図書館で覚えます。',
          'アパートで覚えます。',
          '喫茶店で覚えます。',
          '本屋で覚えます。',
        ],
        optionsId: [
          'Menghafal di perpustakaan.',
          'Menghafal di apartemen.',
          'Menghafal di kafe.',
          'Menghafal di toko buku.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 disebutkan 「毎日二時間ぐらい図書館で漢字とことばを覚えます」 (Setiap hari dia menghafal kanji dan kosakata di perpustakaan selama sekitar dua jam).',
      },
      {
        questionJp: 'アリさんの将来のゆめは何ですか。',
        questionId: 'Apa impian Ali di masa depan?',
        options: [
          '日本語の先生になることです。',
          'インドネシアで本屋を開くことです。',
          'まんがをたくさん書くことです。',
          '日本の会社で働くことです。',
        ],
        optionsId: [
          'Menjadi guru bahasa Jepang.',
          'Membuka toko buku di Indonesia.',
          'Menulis banyak komik.',
          'Bekerja di perusahaan Jepang.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 Ali berkata 「将来、日本の会社で働きたいです」 (Di masa depan, saya ingin bekerja di perusahaan Jepang).',
      },
    ],
    level: 'easy',
  },

  // 3. Ayah Saya yang Seorang Dokter
  {
    title: 'Ayah Saya yang Seorang Dokter',
    titleJp: '医者の父',
    paragraphs: [
      {
        jp: 'わたしの父は大きい病院の医者です。今年五十二歳ですが、毎日とても元気です。病院は家から遠いので、父は毎朝車で病院へ行きます。朝八時から夕方六時まで、たくさんの人をみます。ときどき夜も病院に泊まって働きます。',
        id: 'Ayah saya adalah dokter di sebuah rumah sakit besar. Tahun ini berumur lima puluh dua tahun, tetapi setiap hari sangat sehat dan bersemangat. Karena rumah sakitnya jauh dari rumah, ayah pergi ke rumah sakit dengan mobil setiap pagi. Dari pukul delapan pagi sampai pukul enam sore, ayah memeriksa banyak orang. Kadang-kadang pada malam hari pun ayah menginap dan bekerja di rumah sakit.',
      },
      {
        jp: '父の病院には大人も子供もたくさん来ます。小さい子供は病院がこわいですが、父はとてもやさしい声で話します。だから、子供たちも父のことが大好きです。町の人はみんな父のことを「いい先生」と言います。わたしはそんな父がとてもりっぱだと思います。',
        id: 'Di rumah sakit ayah datang banyak orang dewasa maupun anak-anak. Anak-anak kecil takut dengan rumah sakit, tetapi ayah berbicara dengan suara yang sangat lembut. Oleh karena itu, anak-anak pun sangat menyukai ayah. Semua orang di kota menyebut ayah sebagai "dokter yang baik". Saya merasa ayah yang seperti itu sangat hebat.',
      },
      {
        jp: '父の休みは日曜日だけです。日曜日の朝はゆっくり起きて、母といっしょに朝ごはんを食べます。午後は弟とキャッチボールをしたり、庭の花に水をやったりします。夜は家族みんなで好きな映画を見ます。いそがしい父ですが、家族との時間をとても大切にしています。',
        id: 'Hari libur ayah hanya hari Minggu saja. Pada Minggu pagi ayah bangun dengan santai dan makan sarapan bersama ibu. Pada siang hari ayah bermain lempar tangkap bola dengan adik laki-laki, atau menyiram bunga di halaman. Pada malam hari seluruh keluarga menonton film kesukaan bersama-sama. Meskipun ayah sibuk, ayah sangat menghargai waktu bersama keluarga.',
      },
    ],
    questions: [
      {
        questionJp: 'お父さんはどうやって病院へ行きますか。',
        questionId: 'Bagaimana ayah pergi ke rumah sakit?',
        options: [
          '車で行きます。',
          '電車で行きます。',
          '歩いて行きます。',
          '自転車で行きます。',
        ],
        optionsId: [
          'Pergi dengan mobil.',
          'Pergi dengan kereta.',
          'Pergi dengan berjalan kaki.',
          'Pergi dengan sepeda.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 disebutkan 「病院は家から遠いので、父は毎朝車で病院へ行きます」 (Karena rumah sakitnya jauh dari rumah, ayah pergi ke rumah sakit dengan mobil setiap pagi).',
      },
      {
        questionJp: 'どうして子供たちもお父さんが好きですか。',
        questionId: 'Mengapa anak-anak juga menyukai ayah?',
        options: [
          '病院でおかしをくれるからです。',
          'いつもいっしょに映画を見るからです。',
          'やさしい声で話してくれるからです。',
          '病院が家のすぐ近くにあるからです。',
        ],
        optionsId: [
          'Karena memberi permen di rumah sakit.',
          'Karena selalu menonton film bersama.',
          'Karena berbicara dengan suara yang lembut.',
          'Karena rumah sakitnya ada tepat di dekat rumah.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「父はとてもやさしい声で話します。だから、子供たちも父のことが大好きです」 (Ayah berbicara dengan suara yang sangat lembut. Karena itu, anak-anak juga sangat menyukai ayah).',
      },
      {
        questionJp: 'お父さんは日曜日の午後に何をしますか。',
        questionId: 'Apa yang dilakukan ayah pada hari Minggu siang?',
        options: [
          '病院へ行って仕事を手伝います。',
          '弟と遊んだり、花に水をやったりします。',
          'お母さんとスーパーへ買い物に行きます。',
          '部屋で夕方までずっと寝ています。',
        ],
        optionsId: [
          'Pergi ke rumah sakit dan membantu pekerjaan.',
          'Bermain dengan adik laki-laki atau menyiram bunga.',
          'Pergi berbelanja ke supermarket bersama ibu.',
          'Terus tidur di kamar sampai sore.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 disebutkan 「午後は弟とキャッチボールをしたり、庭の花に水をやったりします」 (Pada siang hari ayah bermain lempar tangkap bola dengan adik laki-laki, atau menyiram bunga di halaman).',
      },
    ],
    level: 'medium',
  },

  // 4. Polisi yang Ramah di Dekat Stasiun
  {
    title: 'Polisi yang Ramah di Dekat Stasiun',
    titleJp: '駅の近くの警察官',
    paragraphs: [
      {
        jp: 'わたしの町の駅の前に小さい交番があります。そこには佐藤さんという警察官が働いています。佐藤さんは三十歳ぐらいの男の人で、とても親切です。毎朝、小学校の生徒たちが道をわたるとき、佐藤さんはいつもそばで見ています。町の大人の人たちもよく佐藤さんにあいさつをします。',
        id: 'Di depan stasiun kota saya ada pos polisi kecil. Di sana bekerja seorang polisi bernama Pak Sato. Pak Sato adalah laki-laki berusia sekitar tiga puluh tahun dan sangat ramah. Setiap pagi ketika murid-murid SD menyeberang jalan, Pak Sato selalu mengawasi di dekat mereka. Orang-orang dewasa di kota juga sering menyapa Pak Sato.',
      },
      {
        jp: 'きのうの夕方、駅の近くで小さい男の子が一人で泣いていました。男の子は五歳ぐらいで、お母さんが見つからなくて困っていました。わたしは男の子といっしょに佐藤さんの交番へ行きました。佐藤さんは男の子に冷たいお茶を出して、「大丈夫ですよ」とやさしく言いました。男の子は少ししてから泣くのをやめました。',
        id: 'Kemarin sore, di dekat stasiun ada anak laki-laki kecil yang menangis sendirian. Anak laki-laki itu berumur sekitar lima tahun dan sedang kebingungan karena tidak dapat menemukan ibunya. Saya pergi ke pos polisi Pak Sato bersama anak laki-laki itu. Pak Sato menyajikan teh dingin untuk anak itu dan berkata dengan lembut, "Tidak apa-apa." Setelah beberapa saat, anak laki-laki itu berhenti menangis.',
      },
      {
        jp: '佐藤さんは男の子から名前とお母さんの電話番号を聞きました。すぐにお母さんに電話をかけました。二十分ぐらいして、お母さんが走って交番へ来ました。お母さんは佐藤さんとわたしに「本当にありがとうございました」と何度も言いました。わたしは佐藤さんのような警察官が町にいて安心しました。',
        id: 'Pak Sato menanyakan nama anak laki-laki itu dan nomor telepon ibunya. Dia segera menelepon sang ibu. Sekitar dua puluh menit kemudian, ibu anak itu datang berlari ke pos polisi. Sang ibu berkali-kali berkata "Terima kasih banyak" kepada Pak Sato dan saya. Saya merasa tenang karena ada polisi seperti Pak Sato di kota ini.',
      },
    ],
    questions: [
      {
        questionJp: '佐藤さんは毎朝何をしていますか。',
        questionId: 'Apa yang dilakukan Pak Sato setiap pagi?',
        options: [
          '駅で切符を売っています。',
          '小学校で英語を教えています。',
          '町の人にお茶を出しています。',
          '道をわたる生徒たちを見ています。',
        ],
        optionsId: [
          'Menjual tiket di stasiun.',
          'Mengajar bahasa Inggris di SD.',
          'Menyajikan teh untuk warga kota.',
          'Mengawasi murid-murid yang menyeberang jalan.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 disebutkan 「毎朝、小学校の生徒たちが道をわたるとき、佐藤さんはいつもそばで見ています」 (Setiap pagi ketika murid-murid SD menyeberang jalan, Pak Sato selalu mengawasi di dekat mereka).',
      },
      {
        questionJp: 'きのうの夕方、どうして男の子は泣いていましたか。',
        questionId: 'Kemarin sore, mengapa anak laki-laki itu menangis?',
        options: [
          'けがをして足がいたかったからです。',
          'お母さんが見つからなくて困っていたからです。',
          'かばんを電車の中に忘れたからです。',
          'おなかがすいて疲れていたからです。',
        ],
        optionsId: [
          'Karena terluka dan kakinya sakit.',
          'Karena tidak dapat menemukan ibunya dan kebingungan.',
          'Karena melupakan tasnya di dalam kereta.',
          'Karena lapar dan kelelahan.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「男の子は五歳ぐらいで、お母さんが見つからなくて困っていました」 (Anak laki-laki itu berumur sekitar 5 tahun dan kebingungan karena tidak dapat menemukan ibunya).',
      },
      {
        questionJp: 'お母さんはどのぐらいで交番へ来ましたか。',
        questionId: 'Berapa lama waktu yang dibutuhkan ibu hingga datang ke pos polisi?',
        options: [
          '五分ぐらいで来ました。',
          '十分ぐらいで来ました。',
          '二十分ぐらいで来ました。',
          '一時間ぐらいで来ました。',
        ],
        optionsId: [
          'Datang dalam sekitar lima menit.',
          'Datang dalam sekitar sepuluh menit.',
          'Datang dalam sekitar dua puluh menit.',
          'Datang dalam sekitar satu jam.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 disebutkan 「二十分ぐらいして、お母さんが走って交番へ来ました」 (Sekitar dua puluh menit kemudian, ibu anak itu datang berlari ke pos polisi).',
      },
    ],
    level: 'medium',
  },

  // 5. Pegawai Toko Roti Favorit
  {
    title: 'Pegawai Toko Roti Favorit',
    titleJp: 'パン屋の店員さん',
    paragraphs: [
      {
        jp: 'わたしの家の近くに「ひまわり」という小さいパン屋があります。わたしは毎週水曜日と土曜日にそこでパンを買います。店には山田さんという若い女の店員さんがいます。山田さんはいつもきれいな白いぼうしをかぶっています。元気な声で「いらっしゃいませ」と言うので、店の中はとても明るいです。',
        id: 'Di dekat rumah saya ada toko roti kecil bernama "Himawari". Setiap hari Rabu dan Sabtu saya membeli roti di sana. Di toko itu ada seorang pegawai toko perempuan muda bernama Yamada. Mbak Yamada selalu memakai topi putih yang bersih. Karena menyapa "Selamat datang" dengan suara bersemangat, suasana di dalam toko sangat cerah.',
      },
      {
        jp: '朝七時に店が開くと、たくさんの人が買いに来ます。仕事へ行く前の会社員や、学校へ行く前の学生や生徒がよく来ます。昼ごろには、赤ちゃんをだいたお母さんもよく来ます。山田さんはお客さんの好きなパンをよく覚えています。わたしが店に入ると、「今日はあんパンが焼きたてですよ」と教えてくれます。',
        id: 'Ketika toko buka pukul tujuh pagi, banyak orang datang untuk membeli. Karyawan perusahaan sebelum pergi bekerja, serta mahasiswa dan murid sebelum berangkat sekolah sering datang. Sekitar siang hari, ibu-ibu yang menggendong bayi juga sering datang. Mbak Yamada mengingat dengan baik roti kesukaan para pelanggan. Ketika saya masuk toko, dia memberi tahu saya, "Hari ini roti kacang merahnya baru matang lho."',
      },
      {
        jp: 'きのうは雨がたくさん降って、とても寒い日でした。それでも山田さんはにこにこしながら働いていました。わたしは家族のためにメロンパンを四つとサンドイッチを二つ買いました。山田さんはパンをていねいにふくろに入れて、「かぜをひかないでくださいね」と言ってくれました。わたしはその言葉を聞いて、心が温かくなりました。',
        id: 'Kemarin adalah hari yang sangat dingin dengan hujan yang turun deras. Meskipun begitu, Mbak Yamada bekerja sambil tersenyum ramah. Saya membeli empat roti melon dan dua roti lapis untuk keluarga saya. Mbak Yamada memasukkan roti ke dalam kantong dengan rapi dan berkata, "Jangan sampai masuk angin ya." Mendengar kata-kata itu, hati saya menjadi hangat.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはいつパン屋「ひまわり」へ行きますか。',
        questionId: 'Kapan saya pergi ke toko roti "Himawari"?',
        options: [
          '毎日朝七時に行きます。',
          '毎週月曜日と金曜日に行きます。',
          '毎週水曜日と土曜日に行きます。',
          '毎週日曜日だけ行きます。',
        ],
        optionsId: [
          'Pergi setiap hari pukul tujuh pagi.',
          'Pergi setiap hari Senin dan Jumat.',
          'Pergi setiap hari Rabu dan Sabtu.',
          'Pergi hanya setiap hari Minggu.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「わたしは毎週水曜日と土曜日にそこでパンを買います」 (Saya membeli roti di sana setiap hari Rabu dan Sabtu).',
      },
      {
        questionJp: '昼ごろに、どんな人がよくパン屋へ来ますか。',
        questionId: 'Sekitar siang hari, orang seperti apa yang sering datang ke toko roti?',
        options: [
          '仕事へ行く前の会社員です。',
          '学校へ行く前の学生です。',
          '駅の警察官です。',
          '赤ちゃんをだいたお母さんです。',
        ],
        optionsId: [
          'Karyawan perusahaan sebelum berangkat kerja.',
          'Mahasiswa sebelum pergi ke sekolah.',
          'Polisi di stasiun.',
          'Ibu yang menggendong bayi.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 dijelaskan 「昼ごろには、赤ちゃんをだいたお母さんもよく来ます」 (Sekitar siang hari, ibu-ibu yang menggendong bayi juga sering datang).',
      },
      {
        questionJp: 'きのう、わたしはパン屋で何を買いましたか。',
        questionId: 'Kemarin, apa yang saya beli di toko roti?',
        options: [
          'メロンパンを四つとサンドイッチを二つ買いました。',
          'あんパンを四つとメロンパンを二つ買いました。',
          'メロンパンを二つとサンドイッチを四つ買いました。',
          'あんパンを二つとサンドイッチを二つ買いました。',
        ],
        optionsId: [
          'Membeli empat roti melon dan dua roti lapis.',
          'Membeli empat roti kacang merah dan dua roti melon.',
          'Membeli dua roti melon dan empat roti lapis.',
          'Membeli dua roti kacang merah dan dua roti lapis.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 disebutkan 「わたしは家族のためにメロンパンを四つとサンドイッチを二つ買いました」 (Saya membeli empat roti melon dan dua roti lapis untuk keluarga saya).',
      },
    ],
    level: 'medium',
  },

  // 6. Bayi Baru di Rumah Kakak Perempuan
  {
    title: 'Bayi Baru di Rumah Kakak Perempuan',
    titleJp: '姉の赤ちゃん',
    paragraphs: [
      {
        jp: '先月、わたしの姉に赤ちゃんが生まれました。とてもかわいい女の子で、名前は「さくら」です。姉は三年前にやさしい男の人と結婚して、横浜に住んでいます。昨日、わたしは父と母といっしょに初めて赤ちゃんに会いに行きました。デパートで小さい白いふくを買って、プレゼントに持って行きました。',
        id: 'Bulan lalu, kakak perempuan saya melahirkan seorang bayi. Dia anak perempuan yang sangat lucu, dan namanya "Sakura". Kakak perempuan saya menikah tiga tahun lalu dengan laki-laki yang baik hati, dan tinggal di Yokohama. Kemarin, saya bersama ayah dan ibu pergi menemui bayi itu untuk pertama kalinya. Kami membeli baju putih kecil di toserba dan membawanya sebagai hadiah.',
      },
      {
        jp: 'さくらちゃんは手が小さくて、目がとても大きいです。まだ話すことができませんが、わたしが顔を見せると、にこっと笑いました。母はさくらちゃんをだいて、「本当にわたしの小さいときに似ているね」と言いました。父もすごくうれしそうで、カメラで写真を三十枚ぐらいとりました。赤ちゃんはミルクをたくさん飲んだあと、すぐ静かに寝ました。',
        id: 'Sakura tangannya kecil dan matanya sangat besar. Meskipun belum bisa berbicara, ketika saya memperlihatkan wajah saya, dia tersenyum manis. Ibu menggendong Sakura dan berkata, "Benar-benar mirip denganku waktu kecil ya." Ayah juga tampak sangat senang, dan mengambil sekitar tiga puluh lembar foto dengan kamera. Setelah minum banyak susu, bayi itu segera tidur dengan tenang.',
      },
      {
        jp: '姉は毎日とてもいそがしいですが、元気そうでした。姉の夫も会社から早く帰って、おふろや洗濯を手伝っています。「大変だけど、毎日がとても楽しいよ」と姉は言いました。わたしたちは夕方まで姉の家でゆっくりお茶を飲みました。来月もまたさくらちゃんに会いに行きたいです。',
        id: 'Meskipun setiap hari sangat sibuk, kakak perempuan saya tampak sehat dan bersemangat. Suami kakak juga pulang cepat dari kantor dan membantu memandikan bayi serta mencuci pakaian. "Memang berat, tetapi setiap hari sangat menyenangkan lho," kata kakak. Kami minum teh dengan santai di rumah kakak sampai sore. Bulan depan pun saya ingin pergi menemui Sakura lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしたちは赤ちゃんのために何を持って行きましたか。',
        questionId: 'Apa yang kami bawa untuk sang bayi?',
        options: [
          '大きいカメラを持って行きました。',
          '小さい白いふくを持って行きました。',
          'おいしいミルクを持って行きました。',
          'さくらの花を持って行きました。',
        ],
        optionsId: [
          'Membawa kamera yang besar.',
          'Membawa baju putih yang kecil.',
          'Membawa susu yang enak.',
          'Membawa bunga sakura.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 disebutkan 「デパートで小さい白いふくを買って、プレゼントに持って行きました」 (Kami membeli baju putih kecil di toserba dan membawanya sebagai hadiah).',
      },
      {
        questionJp: 'お父さんは姉の家で何をしましたか。',
        questionId: 'Apa yang dilakukan ayah di rumah kakak perempuan?',
        options: [
          '赤ちゃんの写真をたくさんとりました。',
          '赤ちゃんにミルクをあげました。',
          '洗濯を手伝いました。',
          'デパートへ買い物に行きました。',
        ],
        optionsId: [
          'Mengambil banyak foto sang bayi.',
          'Memberikan susu kepada sang bayi.',
          'Membantu mencuci pakaian.',
          'Pergi berbelanja ke toserba.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「父もすごくうれしそうで、カメラで写真を三十枚ぐらいとりました」 (Ayah juga tampak sangat senang dan mengambil sekitar 30 lembar foto dengan kamera).',
      },
      {
        questionJp: '姉の夫について、ただしいものはどれですか。',
        questionId: 'Mengenai suami kakak perempuan, manakah pernyataan yang benar?',
        options: [
          '今年、姉と結婚しました。',
          '毎日夜おそくまで会社で働いています。',
          '早く帰って家のことを手伝っています。',
          '大阪の会社で一人ぐらしをしています。',
        ],
        optionsId: [
          'Menikah dengan kakak tahun ini.',
          'Setiap hari bekerja di kantor sampai larut malam.',
          'Pulang cepat dan membantu pekerjaan rumah.',
          'Tinggal sendiri karena perusahaan di Osaka.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 dijelaskan 「姉の夫も会社から早く帰って、おふろや洗濯を手伝っています」 (Suami kakak juga pulang cepat dari kantor dan membantu memandikan bayi serta mencuci pakaian).',
      },
    ],
    level: 'hard',
  },

  // 7. Guru Bahasa Jepang yang Baik Hati
  {
    title: 'Guru Bahasa Jepang yang Baik Hati',
    titleJp: 'やさしい日本語の先生',
    paragraphs: [
      {
        jp: 'わたしは今、東京の日本語学校で勉強しています。わたしのクラスの先生は鈴木先生です。鈴木先生は四十歳ぐらいの女の人で、かみが短くてめがねをかけています。クラスには十五人の生徒がいて、ベトナムやタイやインドネシアなどいろいろな国から来ました。生徒はみんな鈴木先生の授業が大好きです。',
        id: 'Saya sekarang belajar di sekolah bahasa Jepang di Tokyo. Guru kelas saya adalah Bu Suzuki. Bu Suzuki adalah perempuan berusia sekitar empat puluh tahun, berambut pendek dan memakai kacamata. Di kelas ada lima belas murid yang datang dari berbagai negara seperti Vietnam, Thailand, dan Indonesia. Semua murid sangat menyukai pelajaran Bu Suzuki.',
      },
      {
        jp: '鈴木先生の教え方はとてもわかりやすくておもしろいです。むずかしい文法を教えるとき、いつもきれいな絵や写真を使います。生徒がまちがえても、決しておこりません。ゆっくりもう一度説明して、「よくできましたね」とほめてくれます。だから、わたしも毎日楽しく日本語を話すことができます。',
        id: 'Cara mengajar Bu Suzuki sangat mudah dipahami dan menarik. Saat mengajarkan tata bahasa yang sulit, beliau selalu menggunakan gambar dan foto yang bagus. Meskipun murid membuat kesalahan, beliau tidak pernah marah. Beliau menjelaskan sekali lagi dengan pelan dan memuji dengan berkata, "Bagus sekali ya." Oleh karena itu, saya pun bisa berbicara bahasa Jepang dengan senang setiap hari.',
      },
      {
        jp: '授業が終わったあと、鈴木先生はよく教室で生徒と少し話します。先週、わたしは少し元気がないとき、先生に相談しました。先生は「日本での生活は大変ですね。困ったらいつでも言ってくださいね」とやさしく言ってくれました。その言葉を聞いて、わたしはもっと勉強したいと思いました。来月のテストでいい点を取りたいです。',
        id: 'Setelah pelajaran selesai, Bu Suzuki sering mengobrol sebentar dengan murid-murid di kelas. Minggu lalu, ketika saya sedang kurang bersemangat, saya berkonsultasi dengan guru. Beliau berkata dengan lembut, "Kehidupan di Jepang berat ya. Kalau ada kesulitan, beri tahu saya kapan saja ya." Mendengar kata-kata itu, saya berpikir ingin belajar lebih giat lagi. Saya ingin mendapatkan nilai bagus pada ujian bulan depan.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしのクラスには生徒が何人いますか。',
        questionId: 'Ada berapa orang murid di kelas saya?',
        options: ['五人です。', '十人です。', '十二人です。', '十五人です。'],
        optionsId: ['Lima orang.', 'Sepuluh orang.', 'Dua belas orang.', 'Lima belas orang.'],
        answerIdx: 3,
        exp: 'Di paragraf 1 disebutkan 「クラスには十五人の生徒がいて」 (Di kelas ada lima belas orang murid).',
      },
      {
        questionJp: '鈴木先生はむずかしい文法を教えるとき、何を使いますか。',
        questionId: 'Saat mengajarkan tata bahasa yang sulit, apa yang digunakan Bu Suzuki?',
        options: [
          '英語の辞書を使います。',
          'スマホのゲームを使います。',
          '絵や写真を使います。',
          '長い映画を使います。',
        ],
        optionsId: [
          'Menggunakan kamus bahasa Inggris.',
          'Menggunakan permainan ponsel.',
          'Menggunakan gambar dan foto.',
          'Menggunakan film yang panjang.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「むずかしい文法を教えるとき、いつもきれいな絵や写真を使います」 (Saat mengajarkan tata bahasa yang sulit, beliau selalu menggunakan gambar dan foto yang bagus).',
      },
      {
        questionJp: '先週、わたしはどうして鈴木先生に相談しましたか。',
        questionId: 'Minggu lalu, mengapa saya berkonsultasi dengan Bu Suzuki?',
        options: [
          'テストの点が悪かったからです。',
          '少し元気がなかったからです。',
          'めがねをなくしたからです。',
          '国へ帰りたいと思ったからです。',
        ],
        optionsId: [
          'Karena nilai ujiannya buruk.',
          'Karena sedang kurang bersemangat.',
          'Karena kehilangan kacamata.',
          'Karena ingin pulang ke negara asal.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 disebutkan 「先週、わたしは少し元気がないとき、先生に相談しました」 (Minggu lalu, ketika saya sedang kurang bersemangat, saya berkonsultasi dengan guru).',
      },
    ],
    level: 'hard',
  },

  // 8. Keseharian Adik Laki-laki dan Adik Perempuan
  {
    title: 'Keseharian Adik Laki-laki dan Adik Perempuan',
    titleJp: '弟と妹の毎日',
    paragraphs: [
      {
        jp: 'わたしには弟と妹が一人ずついます。わたしたちは三人兄弟です。弟のたけしは中学生で、今年十四歳になりました。妹のゆいは小学生で、今年十歳です。二人は同じ兄弟ですが、せいかくも好きなこともぜんぜんちがいます。',
        id: 'Saya memiliki satu adik laki-laki dan satu adik perempuan. Kami adalah tiga bersaudara. Adik laki-laki saya, Takeshi, adalah siswa SMP dan tahun ini berumur empat belas tahun. Adik perempuan saya, Yui, adalah siswi SD dan tahun ini berumur sepuluh tahun. Meskipun keduanya saudara kandung, sifat dan hal yang mereka sukai sama sekali berbeda.',
      },
      {
        jp: '弟は外で体を動かすことが大好きです。学校のサッカー部に入っていて、毎日夕方まで練習しています。家に帰ると、いつも「おなかがすいた」と言って、ごはんを二はい食べます。勉強はあまり好きではありませんが、数学だけは上手です。日曜日は友達と公園でよくサッカーをします。',
        id: 'Adik laki-laki saya sangat suka menggerakkan badan di luar. Dia ikut klub sepak bola sekolah dan berlatih setiap hari sampai sore. Saat pulang ke rumah, dia selalu berkata "Lapar" dan makan dua mangkuk nasi. Dia tidak begitu suka belajar, tetapi hanya matematika yang dia kuasai dengan baik. Pada hari Minggu dia sering bermain sepak bola di taman bersama teman-temannya.',
      },
      {
        jp: '妹は弟とちがって、静かなことが好きです。毎日学校から帰ると、部屋で絵をかいたり、本を読んだりします。また、毎週火曜日と金曜日に近くの先生のうちでピアノを習っています。妹の絵はとても上手で、先月学校でしょうをもらいました。ときどき二人はけんかをしますが、すぐなかなおりをして、いっしょにテレビを見ます。',
        id: 'Berbeda dengan adik laki-laki, adik perempuan saya menyukai hal-hal yang tenang. Setiap hari sepulang sekolah, dia menggambar atau membaca buku di kamar. Selain itu, setiap hari Selasa dan Jumat dia belajar piano di rumah guru dekat rumah. Gambar adik perempuan saya sangat bagus, dan bulan lalu dia mendapat penghargaan di sekolah. Kadang-kadang mereka berdua bertengkar, tetapi segera berbaikan dan menonton TV bersama.',
      },
    ],
    questions: [
      {
        questionJp: '弟が得意な（上手な）勉強は何ですか。',
        questionId: 'Pelajaran apa yang dikuasai (mahir) oleh adik laki-laki?',
        options: [
          '数学です。',
          '英語です。',
          '音楽です。',
          '国語です。',
        ],
        optionsId: [
          'Matematika.',
          'Bahasa Inggris.',
          'Musik.',
          'Bahasa Jepang (nasional).',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「勉強はあまり好きではありませんが、数学だけは上手です」 (Dia tidak begitu suka belajar, tetapi hanya matematika yang dia kuasai dengan baik).',
      },
      {
        questionJp: '妹はいつピアノを習っていますか。',
        questionId: 'Kapan adik perempuan belajar piano?',
        options: [
          '毎週月曜日と木曜日です。',
          '毎週火曜日と金曜日です。',
          '毎週水曜日と土曜日です。',
          '毎日夕方です。',
        ],
        optionsId: [
          'Setiap hari Senin dan Kamis.',
          'Setiap hari Selasa dan Jumat.',
          'Setiap hari Rabu dan Sabtu.',
          'Setiap hari pada sore hari.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 disebutkan 「毎週火曜日と金曜日に近くの先生のうちでピアノを習っています」 (Setiap hari Selasa dan Jumat dia belajar piano di rumah guru dekat rumah).',
      },
      {
        questionJp: '弟と妹について、あっているものはどれですか。',
        questionId: 'Mengenai adik laki-laki dan adik perempuan, pernyataan mana yang benar?',
        options: [
          '二人は同じ中学校へ通っています。',
          '二人はぜんぜんけんかをしません。',
          '弟は絵が上手で、先月しょうをもらいました。',
          '二人は好きなことがちがいますが、仲がいいです。',
        ],
        optionsId: [
          'Keduanya bersekolah di SMP yang sama.',
          'Keduanya sama sekali tidak pernah bertengkar.',
          'Adik laki-laki pandai menggambar dan mendapat penghargaan bulan lalu.',
          'Keduanya memiliki kesukaan berbeda, tetapi akur.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 disebutkan kesukaan mereka sama sekali berbeda, dan di paragraf 3 dijelaskan meski kadang bertengkar, mereka segera berbaikan dan menonton TV bersama.',
      },
    ],
    level: 'medium',
  },

  // 9. Teman Sekantor Kakak Laki-laki
  {
    title: 'Teman Sekantor Kakak Laki-laki',
    titleJp: '兄の会社の友達',
    paragraphs: [
      {
        jp: 'きのうの夜、兄の友達のケンさんがわたしの家へ遊びに来ました。ケンさんは兄と同じ会社で働いている会社員です。二人は三年前にいっしょに会社に入りました。ケンさんは話がおもしろい人ですから、父も母もすぐケンさんが好きになりました。ケンさんはおいしいケーキをおみやげに持って来てくれました。',
        id: 'Tadi malam, teman kakak laki-laki saya yang bernama Ken datang bermain ke rumah saya. Ken adalah karyawan perusahaan yang bekerja di perusahaan yang sama dengan kakak. Mereka berdua masuk perusahaan bersama tiga tahun lalu. Karena Ken adalah orang yang pembicaraannya menarik, ayah dan ibu pun langsung menyukai Ken. Ken membawakan kue yang lezat sebagai oleh-oleh.',
      },
      {
        jp: 'みんなで晩ごはんを食べながら、いろいろな話をしました。ケンさんはふだんコンピュータの仕事をしていますから、とてもいそがしいです。でも、休みの日には山へ登ったり、おいしい店を探したりします。ケンさんにはやさしい彼女がいて、彼女は駅前の花屋の店員です。来年の春に、彼女といっしょに沖縄へ旅行に行くと言いました。',
        id: 'Sambil makan malam bersama, kami mengobrol tentang berbagai hal. Karena Ken biasanya mengerjakan pekerjaan komputer, dia sangat sibuk. Namun, pada hari libur dia mendaki gunung atau mencari restoran yang enak. Ken memiliki pacar perempuan yang baik hati, dan pacarnya adalah pegawai toko bunga di depan stasiun. Dia mengatakan bahwa pada musim semi tahun depan akan pergi berwisata ke Okinawa bersama pacarnya.',
      },
      {
        jp: 'ごはんのあとで、みんなでケンさんの持って来たケーキを食べました。わたしはケンさんに仕事のことやパソコンの使い方をいろいろ聞きました。ケンさんはとても親切に教えてくれました。夜九時ごろ、ケンさんは「今日は本当に楽しかったです」と言って帰りました。わたしも将来、ケンさんのようなすてきな大人になりたいです。',
        id: 'Setelah makan, kami semua memakan kue yang dibawa Ken. Saya bertanya banyak hal kepada Ken tentang pekerjaannya dan cara menggunakan komputer. Ken mengajari saya dengan sangat ramah. Sekitar pukul sembilan malam, Ken berkata "Hari ini benar-benar menyenangkan" lalu pulang. Saya pun di masa depan ingin menjadi orang dewasa yang hebat seperti Ken.',
      },
    ],
    questions: [
      {
        questionJp: 'ケンさんはどんな人ですか。',
        questionId: 'Ken adalah orang yang seperti apa?',
        options: [
          '花屋の店員です。',
          '大学の留学生です。',
          '兄と同じ会社の会社員です。',
          'パソコンの先生です。',
        ],
        optionsId: [
          'Pegawai toko bunga.',
          'Mahasiswa asing di universitas.',
          'Karyawan perusahaan yang sama dengan kakak laki-laki.',
          'Guru komputer.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 disebutkan 「ケンさんは兄と同じ会社で働いている会社員です」 (Ken adalah karyawan perusahaan yang bekerja di perusahaan yang sama dengan kakak).',
      },
      {
        questionJp: 'ケンさんの彼女はどこで働いていますか。',
        questionId: 'Di mana pacar perempuan Ken bekerja?',
        options: [
          '沖縄のホテルです。',
          '大きいケーキ屋です。',
          '兄と同じ会社です。',
          '駅前の花屋です。',
        ],
        optionsId: [
          'Di hotel di Okinawa.',
          'Di toko kue besar.',
          'Di perusahaan yang sama dengan kakak.',
          'Di toko bunga di depan stasiun.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「ケンさんにはやさしい彼女がいて、彼女は駅前の花屋の店員です」 (Ken memiliki pacar perempuan yang baik hati, dan dia adalah pegawai toko bunga di depan stasiun).',
      },
      {
        questionJp: 'ケンさんは何時ごろ家へ帰りましたか。',
        questionId: 'Sekitar pukul berapa Ken pulang ke rumah?',
        options: [
          '夕方六時ごろです。',
          '夜九時ごろです。',
          '夜十時ごろです。',
          '朝九時ごろです。',
        ],
        optionsId: [
          'Sekitar pukul enam sore.',
          'Sekitar pukul sembilan malam.',
          'Sekitar pukul sepuluh malam.',
          'Sekitar pukul sembilan pagi.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 disebutkan 「夜九時ごろ、ケンさんは『今日は本当に楽しかったです』と言って帰りました」 (Sekitar pukul sembilan malam, Ken berkata "Hari ini benar-benar menyenangkan" lalu pulang).',
      },
    ],
    level: 'hard',
  },

  // 10. Pesta Ulang Tahun Kedua Orang Tua
  {
    title: 'Pesta Ulang Tahun Kedua Orang Tua',
    titleJp: '両親の誕生日パーティー',
    paragraphs: [
      {
        jp: 'わたしの父の誕生日は十月十日で、母の誕生日は十月十二日です。両親の誕生日がとても近いので、毎年十月にいっしょにパーティーをします。今年は兄と姉とわたしの三人で、ないしょで準備をしました。兄はデパートでプレゼントを買い、姉は大きいケーキを予約しました。わたしは部屋のきれいな紙のかざりを作りました。',
        id: 'Hari ulang tahun ayah saya adalah 10 Oktober, dan hari ulang tahun ibu adalah 12 Oktober. Karena hari ulang tahun kedua orang tua sangat berdekatan, setiap tahun pada bulan Oktober kami mengadakan pesta bersama. Tahun ini kami bertiga—kakak laki-laki, kakak perempuan, dan saya—mempersiapkannya secara diam-diam. Kakak laki-laki membeli hadiah di toserba, dan kakak perempuan memesan kue besar. Saya membuat hiasan kertas yang cantik untuk ruangan.',
      },
      {
        jp: 'パーティーの日、両親は朝からおじいさんとおばあさんの家へ出かけていました。わたしたち三人はその間に台所で料理を作りました。父が好きなすき焼きと、母が好きなサラダを作りました。夕方五時に両親が帰って来て、ドアを開けました。わたしたちは電気をつけて、「お誕生日おめでとうございます！」と大きい声で言いました。',
        id: 'Pada hari pesta, kedua orang tua pergi ke rumah kakek dan nenek sejak pagi. Sementara itu, kami bertiga memasak di dapur. Kami membuat sukiyaki kesukaan ayah dan salad kesukaan ibu. Pada pukul lima sore kedua orang tua pulang dan membuka pintu. Kami menyalakan lampu dan berkata dengan suara keras, "Selamat ulang tahun!"',
      },
      {
        jp: '父も母もすごくおどろいて、とてもよろこびました。兄が父に青いネクタイを、母に赤いスカーフをわたしました。みんなですき焼きとケーキを食べて、たくさん笑いました。母は「子供たちがみんな元気で、本当に幸せです」と言いました。家族みんなのすてきな思い出になりました。',
        id: 'Baik ayah maupun ibu sangat terkejut dan amat gembira. Kakak laki-laki menyerahkan dasi biru kepada ayah dan syal merah kepada ibu. Kami semua makan sukiyaki dan kue, lalu banyak tertawa. Ibu berkata, "Anak-anak semua sehat, saya benar-benar bahagia." Itu menjadi kenangan indah bagi seluruh keluarga.',
      },
    ],
    questions: [
      {
        questionJp: '今年、わたしはパーティーのために何をしましたか。',
        questionId: 'Tahun ini, apa yang saya lakukan untuk pesta?',
        options: [
          '部屋のかざりを作りました。',
          '大きいケーキを予約しました。',
          'デパートでネクタイを買いました。',
          'おじいさんとおばあさんの家へ行きました。',
        ],
        optionsId: [
          'Membuat hiasan kamar.',
          'Memesan kue besar.',
          'Membeli dasi di toserba.',
          'Pergi ke rumah kakek dan nenek.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 disebutkan 「わたしは部屋のきれいな紙のかざりを作りました」 (Saya membuat hiasan kertas yang cantik untuk ruangan).',
      },
      {
        questionJp: '両親は何時に家へ帰って来ましたか。',
        questionId: 'Pukul berapa kedua orang tua pulang ke rumah?',
        options: [
          '午前十時に帰って来ました。',
          '昼の十二時に帰って来ました。',
          '夕方五時に帰って来ました。',
          '夜七時に帰って来ました。',
        ],
        optionsId: [
          'Pulang pukul sepuluh pagi.',
          'Pulang pukul dua belas siang.',
          'Pulang pukul lima sore.',
          'Pulang pukul tujuh malam.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「夕方五時に両親が帰って来て、ドアを開けました」 (Pada pukul lima sore kedua orang tua pulang dan membuka pintu).',
      },
      {
        questionJp: 'お兄さんは両親に何をプレゼントしましたか。',
        questionId: 'Apa yang dihadiahkan kakak laki-laki kepada kedua orang tua?',
        options: [
          '父に赤いネクタイ、母に青いスカーフです。',
          '父に青いスカーフ、母に赤いネクタイです。',
          '父にすき焼き、母に大きいケーキです。',
          '父に青いネクタイ、母に赤いスカーフです。',
        ],
        optionsId: [
          'Dasi merah untuk ayah, syal biru untuk ibu.',
          'Syal biru untuk ayah, dasi merah untuk ibu.',
          'Sukiyaki untuk ayah, kue besar untuk ibu.',
          'Dasi biru untuk ayah, syal merah untuk ibu.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 dijelaskan 「兄が父に青いネクタイを、母に赤いスカーフをわたしました」 (Kakak laki-laki menyerahkan dasi biru kepada ayah dan syal merah kepada ibu).',
      },
    ],
    level: 'medium',
  },
];
