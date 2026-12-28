import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_BODY_PART2: QuizReadingRaw[] = [
  // =========================================================================
  // CERITA 1: Olahraga Pagi di Taman Setiap Hari Minggu
  // =========================================================================
  {
    title: 'Olahraga Pagi di Taman Setiap Hari Minggu',
    titleJp: '毎日曜日の公園での朝の運動',
    paragraphs: [
      {
        jp: 'わたしは毎日曜日の朝、七時に家の近くの公園へ行きます。日曜日の朝の公園は静かで、空気がとてもきれいです。まず、広い芝生の上でゆっくり体を動かします。手や足、首などをよくのばしてから運動を始めます。朝の日ざしをあびると、とても気持ちがいいです。',
        id: 'Setiap hari Minggu pagi, saya pergi ke taman dekat rumah pada pukul tujuh. Taman pada Minggu pagi sangat tenang dan udaranya sangat bersih. Pertama-tama, saya menggerakkan tubuh perlahan di atas rumput yang luas. Setelah meregangkan tangan, kaki, leher, dan bagian tubuh lainnya dengan baik, saya mulai berolahraga. Terkena sinar matahari pagi terasa sangat menyenangkan.',
      },
      {
        jp: 'それから、公園の池のまわりを二十分ぐらい走ります。ときどき近所の人や犬を連れた人に会います。みんな笑顔で「おはようございます」とあいさつします。少しあせをかいたら、ベンチに座って水を飲みます。冷たい水を飲むと、つかれた体が元気になります。',
        id: 'Setelah itu, saya berlari mengelilingi kolam taman selama kira-kira dua puluh menit. Kadang-kadang saya bertemu tetangga atau orang yang membawa anjing. Semuanya menyapa "Selamat pagi" dengan senyuman. Setelah sedikit berkeringat, saya duduk di bangku dan minum air. Ketika minum air dingin, tubuh yang lelah menjadi segar kembali.',
      },
      {
        jp: '八時ごろに家へ帰って、シャワーをあびます。そのあとで、家族といっしょに朝ご飯を食べます。運動をした日は、いつもよりご飯がおいしく感じます。このしゅうかんを始めてから、足がじょうぶになって、あまりつかれなくなりました。これからも日曜日の朝の運動を続けたいです。',
        id: 'Sekitar pukul delapan saya pulang ke rumah dan mandi pancuran. Setelah itu, saya makan sarapan bersama keluarga. Pada hari saya berolahraga, nasi terasa lebih enak daripada biasanya. Sejak memulai kebiasaan ini, kaki saya menjadi kuat dan saya jarang merasa lelah. Mulai sekarang pun saya ingin terus melanjutkan olahraga Minggu pagi.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」は公園へ着いたら、まず何をしますか。',
        questionId: 'Setelah tiba di taman, apa yang pertama kali dilakukan "saya"?',
        options: [
          'ベンチで水を飲みます',
          '手や足、首などをよくのばします',
          '池のまわりを走ります',
          '犬といっしょに遊びます',
        ],
        optionsId: [
          'Minum air di bangku',
          'Meregangkan tangan, kaki, leher, dan lainnya dengan baik',
          'Berlari mengelilingi kolam',
          'Bermain bersama anjing',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「まず、広い芝生の上でゆっくり体を動かします。手や足、首などをよくのばしてから運動を始めます。」 (Pertama-tama meregangkan tangan, kaki, leher, dan lainnya sebelum mulai berolahraga).',
      },
      {
        questionJp: '「わたし」は公園の池のまわりをどのぐらい走りますか。',
        questionId: 'Berapa lama "saya" berlari mengelilingi kolam taman?',
        options: [
          '十分ぐらい',
          '十五分ぐらい',
          '二十分ぐらい',
          '一時間ぐらい',
        ],
        optionsId: [
          'Kira-kira sepuluh menit',
          'Kira-kira lima belas menit',
          'Kira-kira dua puluh menit',
          'Kira-kira satu jam',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan 「それから、公園の池のまわりを二十分ぐらい走ります。」 (Berlari mengelilingi kolam taman selama kira-kira dua puluh menit).',
      },
      {
        questionJp: '日曜日の運動を始めてから、「わたし」の体はどうなりましたか。',
        questionId: 'Sejak memulai olahraga hari Minggu, bagaimana kondisi tubuh "saya"?',
        options: [
          '足がじょうぶになって、あまりつかれなくなりました',
          '毎日とてもつかれるようになりました',
          '朝ご飯を食べられなくなりました',
          '早く起きられなくなりました',
        ],
        optionsId: [
          'Kaki menjadi kuat dan jarang merasa lelah',
          'Menjadi sangat lelah setiap hari',
          'Menjadi tidak bisa makan sarapan',
          'Menjadi tidak bisa bangun pagi',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「このしゅうかんを始めてから、足がじょうぶになって、あまりつかれなくなりました。」 (Kaki menjadi kuat dan jarang merasa lelah).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 2: Sakit Flu dan Demam di Rumah
  // =========================================================================
  {
    title: 'Sakit Flu dan Demam di Rumah',
    titleJp: 'かぜとねつで家で休みました',
    paragraphs: [
      {
        jp: 'きのうの夜から、わたしの体は少し寒く感じました。今朝起きたとき、頭が重くて、のども痛かったです。たいおんけいでねつをはかると、三十八度もありました。母はわたしの額に手を当てて、「かぜですね」と言いました。ですから、今日は学校を休むことにしました。',
        id: 'Sejak tadi malam, tubuh saya terasa agak dingin. Ketika bangun pagi ini, kepala saya terasa berat dan tenggorokan juga sakit. Saat mengukur demam dengan termometer, suhunya mencapai 38 derajat. Ibu meletakkan tangannya di dahi saya dan berkata, "Ini masuk angin/flu ya." Oleh karena itu, hari ini saya memutuskan libur sekolah.',
      },
      {
        jp: '朝、父が学校へ電話をしてくれました。わたしはあたたかいパジャマを着て、布団の中で休みました。昼ごろ、母がやわらかいおかゆとあたたかいお茶を作ってくれました。あまり食欲がありませんでしたが、少しずつ食べました。そのあと、かぜ薬を飲んで、また静かに寝ました。',
        id: 'Pagi harinya, ayah menelepon ke sekolah untuk saya. Saya memakai piyama hangat dan beristirahat di dalam futon. Sekitar siang hari, ibu membuatkan bubur yang lembut dan teh hangat. Meskipun nafsu makan tidak begitu ada, saya memakannya sedikit demi sedikit. Setelah itu, saya minum obat flu lalu tidur lagi dengan tenang.',
      },
      {
        jp: '午後、クラスの友だちのリナさんからメッセージが来ました。「だいじょうぶですか。ゆっくり休んでくださいね」と書いてありました。わたしはとてもうれしくなりました。夕方になって、ねつは三十六度八分まで下がりました。あしたは元気になって、学校へ行きたいです。',
        id: 'Pada sore hari, datang pesan dari teman sekelas saya, Rina. Di situ tertulis, "Apakah kamu baik-baik saja? Istirahatlah pelan-pelan, ya." Saya menjadi sangat senang. Menjelang petang, demam saya turun menjadi 36,8 derajat. Besok saya ingin sembuh dan pergi ke sekolah.',
      },
    ],
    questions: [
      {
        questionJp: '今朝、「わたし」のねつは何度ありましたか。',
        questionId: 'Pagi ini, berapa derajat demam "saya"?',
        options: [
          '三十六度',
          '三十六度八分',
          '三十七度',
          '三十八度',
        ],
        optionsId: [
          '36 derajat',
          '36,8 derajat',
          '37 derajat',
          '38 derajat',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis 「たいおんけいでねつをはかると、三十八度もありました。」 (Saat diukur pagi itu suhunya mencapai 38 derajat).',
      },
      {
        questionJp: '昼ごろ、母は何を作ってくれましたか。',
        questionId: 'Sekitar siang hari, apa yang ibu buatkan?',
        options: [
          'おかゆとあたたかいお茶',
          'パンと冷たい牛乳',
          'ラーメンとジュース',
          'カレーとサラダ',
        ],
        optionsId: [
          'Bubur dan teh hangat',
          'Roti dan susu dingin',
          'Ramen dan jus',
          'Kari dan salad',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua tertulis 「昼ごろ、母がやわらかいおかゆとあたたかいお茶を作ってくれました。」 (Ibu membuatkan bubur yang lembut dan teh hangat).',
      },
      {
        questionJp: '夕方、「わたし」の体はどうなりましたか。',
        questionId: 'Menjelang petang, bagaimana kondisi tubuh "saya"?',
        options: [
          'ねつがもっと高くなりました',
          'のどがもっと痛くなりました',
          'ねつが下がりました',
          '病院へ入院しました',
        ],
        optionsId: [
          'Demamnya menjadi lebih tinggi',
          'Tenggorokannya menjadi lebih sakit',
          'Demamnya turun',
          'Masuk rawat inap di rumah sakit',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「夕方になって、ねつは三十六度八分まで下がりました。」 (Menjelang petang, demam turun hingga 36,8 derajat).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 3: Pergi ke Klinik untuk Memeriksakan Sakit Gigi
  // =========================================================================
  {
    title: 'Memeriksakan Sakit Gigi di Klinik',
    titleJp: 'クリニックで歯をみてもらいました',
    paragraphs: [
      {
        jp: 'ケンジさんは先週の日曜日から左の歯が少し痛かったです。はじめは「すぐになおるだろう」と思っていました。しかし、火曜日の朝、あたたかいスープを飲んだときに強く痛みました。これ以上待つのはよくないと思いました。それで、会社のあとで家の近くのクリニックへ行きました。',
        id: 'Sejak hari Minggu minggu lalu, gigi sebelah kiri Kenji terasa agak sakit. Awalnya ia berpikir, "Mungkin akan segera sembuh." Namun, pada Selasa pagi ketika minum sup hangat, giginya terasa sangat sakit. Ia berpikir tidak baik menunggu lebih lama lagi. Karena itu, sepulang kerja ia pergi ke klinik dekat rumahnya.',
      },
      {
        jp: 'クリニックの待合室は明るくて、とてもきれいでした。ケンジさんはうけつけで名前と症状を紙に書きました。十五分ぐらい待ってから、名前をよばれました。診察室に入ると、若いお医者さんがやさしくあいさつしました。お医者さんは小さい鏡を使って、ケンジさんの口の中をよく見ました。',
        id: 'Ruang tunggu klinik itu terang dan sangat bersih. Kenji menulis nama dan gejalanya di kertas di bagian resepsionis. Setelah menunggu kira-kira lima belas menit, namanya dipanggil. Ketika masuk ke ruang periksa, dokter muda menyapanya dengan ramah. Dokter menggunakan cermin kecil untuk melihat bagian dalam mulut Kenji dengan teliti.',
      },
      {
        jp: '検査のあと、お医者さんは「左の下の歯の近くに炎症がありますね」と説明しました。そして、ていねいに歯を掃除して、薬をつけてくれました。痛み止めの薬も三日分もらいました。お医者さんは「歯ブラシは強く押しすぎないで、やさしく磨いてください」と言いました。ケンジさんは安心した顔で家へ帰りました。',
        id: 'Setelah pemeriksaan, dokter menjelaskan, "Ada peradangan di dekat gigi kiri bawah ya." Lalu dokter membersihkan giginya dengan teliti dan mengoleskan obat. Ia juga mendapat obat pereda nyeri untuk tiga hari. Dokter berkata, "Jangan menekan sikat gigi terlalu keras, gosoklah dengan lembut." Kenji pulang ke rumah dengan wajah lega.',
      },
    ],
    questions: [
      {
        questionJp: 'ケンジさんはいつクリニックへ行きましたか。',
        questionId: 'Kapan Kenji pergi ke klinik?',
        options: [
          '日曜日の朝',
          '火曜日の朝',
          '火曜日の会社のあと',
          '水曜日の昼休み',
        ],
        optionsId: [
          'Minggu pagi',
          'Selasa pagi',
          'Selasa sepulang kerja',
          'Rabu saat istirahat siang',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis bahwa pada Selasa pagi giginya sakit keras, lalu 「それで、会社のあとで家の近くのクリニックへ行きました。」 (Karena itu, sepulang kerja pada hari Selasa ia pergi ke klinik).',
      },
      {
        questionJp: 'ケンジさんはクリニックでどのぐらい待ちましたか。',
        questionId: 'Berapa lama Kenji menunggu di klinik?',
        options: [
          '五分ぐらい',
          '十五分ぐらい',
          '三十分ぐらい',
          '一時間ぐらい',
        ],
        optionsId: [
          'Kira-kira lima menit',
          'Kira-kira lima belas menit',
          'Kira-kira tiga puluh menit',
          'Kira-kira satu jam',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua tertulis 「十五分ぐらい待ってから、名前をよばれました。」 (Setelah menunggu kira-kira lima belas menit, namanya dipanggil).',
      },
      {
        questionJp: 'お医者さんはケンジさんにどんな注意をしましたか。',
        questionId: 'Peringatan apa yang diberikan dokter kepada Kenji?',
        options: [
          'スープを毎日飲むこと',
          '一週間歯を磨かないこと',
          'かたい歯ブラシを使うこと',
          '強く押しすぎないで、やさしく歯を磨くこと',
        ],
        optionsId: [
          'Minum sup setiap hari',
          'Tidak menggosok gigi selama seminggu',
          'Menggunakan sikat gigi yang keras',
          'Tidak menekan terlalu keras dan menggosok gigi dengan lembut',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga dokter berpesan 「歯ブラシは強く押しすぎないで、やさしく磨いてください」 (Jangan menekan sikat gigi terlalu keras, gosoklah dengan lembut).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 4: Nasihat Dokter agar Cepat Sembuh
  // =========================================================================
  {
    title: 'Nasihat Dokter agar Cepat Sembuh',
    titleJp: '早く元気になるためのお医者さんのアドバイス',
    paragraphs: [
      {
        jp: 'ユキさんは三日前からせきが出て、体もとてもだるかったです。仕事がいそがしかったので、ずっと無理をしていました。しかし、今朝は声があまり出なくなりました。心配になったユキさんは、午前中に近くの病院へ行きました。病院にはかぜの患者さんがたくさんいました。',
        id: 'Sejak tiga hari lalu, Yuki batuk dan tubuhnya juga terasa sangat lemas. Karena pekerjaannya sibuk, ia terus memaksakan diri. Namun, pagi ini suaranya hampir tidak keluar. Yuki yang menjadi khawatir pergi ke rumah sakit terdekat pada pagi hari. Di rumah sakit ada banyak pasien yang sakit flu.',
      },
      {
        jp: 'お医者さんはユキさんののどと胸の音をよく調べました。そして、三つの大切なアドバイスをくれました。一つ目は、毎食のあとで薬を忘れずに飲むことです。二つ目は、のどがかわかないように、あたたかい水やお茶をたくさん飲むことです。三つ目は、夜早く寝て、七時間以上しっかり休むことです。',
        id: 'Dokter memeriksa tenggorokan dan suara dada Yuki dengan teliti. Lalu dokter memberikan tiga nasihat penting. Pertama, minum obat setelah setiap makan tanpa lupa. Kedua, minum banyak air hangat atau teh agar tenggorokan tidak kering. Ketiga, tidur cepat di malam hari dan beristirahat cukup lebih dari tujuh jam.',
      },
      {
        jp: 'ユキさんは薬局で薬をもらって、すぐ家へ帰りました。その日から仕事を二日休んで、お医者さんの言葉をきちんと守りました。テーブルの上にいつもお茶を置いて、少しずつ飲みました。夜も十時には電気を消して寝ました。三日目にせきが止まって、すっかり元気になりました。',
        id: 'Yuki mengambil obat di apotek lalu segera pulang ke rumah. Mulai hari itu ia cuti kerja dua hari dan mematuhi perkataan dokter dengan baik. Ia selalu meletakkan teh di atas meja dan meminumnya sedikit demi sedikit. Di malam hari pun pada pukul sepuluh ia mematikan lampu dan tidur. Pada hari ketiga batuknya berhenti dan ia benar-benar sembuh.',
      },
    ],
    questions: [
      {
        questionJp: 'ユキさんはどうして今日病院へ行きましたか。',
        questionId: 'Mengapa Yuki pergi ke rumah sakit hari ini?',
        options: [
          'せきが出て、今朝は声があまり出なくなったからです',
          '足が痛くて歩けなくなったからです',
          'おなかが痛くなったからです',
          '会社の健康診断があったからです',
        ],
        optionsId: [
          'Karena batuk dan pagi ini suaranya hampir tidak keluar',
          'Karena kakinya sakit dan tidak bisa berjalan',
          'Karena perutnya sakit',
          'Karena ada pemeriksaan kesehatan perusahaan',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama dijelaskan bahwa sejak tiga hari lalu Yuki batuk dan lemas, lalu 「今朝は声があまり出なくなりました。心配になったユキさんは、午前中に近くの病院へ行きました。」.',
      },
      {
        questionJp: 'お医者さんのアドバイスではないものはどれですか。',
        questionId: 'Manakah yang BUKAN merupakan nasihat dokter?',
        options: [
          '毎食のあとで薬を飲むこと',
          'あたたかい水やお茶をたくさん飲むこと',
          '夜七時間以上しっかり寝ること',
          '毎日一時間ぐらい走ること',
        ],
        optionsId: [
          'Minum obat setelah setiap makan',
          'Minum banyak air hangat atau teh',
          'Tidur cukup lebih dari tujuh jam di malam hari',
          'Berlari kira-kira satu jam setiap hari',
        ],
        answerIdx: 3,
        exp: 'Tiga nasihat dokter di paragraf kedua adalah minum obat setelah makan, banyak minum air/teh hangat, dan tidur lebih dari tujuh jam. Berlari satu jam tidak disebutkan.',
      },
      {
        questionJp: 'ユキさんは何日目にすっかり元気になりましたか。',
        questionId: 'Pada hari keberapa Yuki benar-benar sembuh?',
        options: [
          '二日目',
          '三日目',
          '五日目',
          '七日目',
        ],
        optionsId: [
          'Hari kedua',
          'Hari ketiga',
          'Hari kelima',
          'Hari ketujuh',
        ],
        answerIdx: 1,
        exp: 'Di kalimat terakhir paragraf ketiga tertulis 「三日目にせきが止まって、すっかり元気になりました。」 (Pada hari ketiga batuknya berhenti dan ia benar-benar sembuh).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // CERITA 5: Menjaga Kesehatan dengan Berjalan Kaki Setiap Hari
  // =========================================================================
  {
    title: 'Menjaga Kesehatan dengan Berjalan Kaki Setiap Hari',
    titleJp: '毎日歩いて健康を守る',
    paragraphs: [
      {
        jp: 'わたしの父は五十五歳ですが、とても元気です。去年の春まで、父は毎日車で会社へ通っていました。しかし、運動が足りなくて、少し体重が増えました。お医者さんに「毎日少しずつ歩くといいですよ」と言われました。それから、父は生活を変えることにしました。',
        id: 'Ayah saya berumur 55 tahun, tetapi sangat sehat dan bugar. Sampai musim semi tahun lalu, ayah setiap hari pulang pergi ke kantor dengan mobil. Namun, karena kurang berolahraga, berat badannya sedikit bertambah. Dokter berkata kepadanya, "Sebaiknya berjalan kaki sedikit demi sedikit setiap hari." Sejak saat itu, ayah memutuskan mengubah gaya hidupnya.',
      },
      {
        jp: '今、父は毎朝家から駅まで二十分歩きます。そして、帰りは一つ手前の駅で電車をおりて歩きます。歩きやすい軽い靴を買って、毎日使っています。雨の日も傘をさして、かならず歩くようにしています。歩くときは背すじをのばして、少し速く歩きます。',
        id: 'Sekarang, setiap pagi ayah berjalan kaki dua puluh menit dari rumah ke stasiun. Lalu, saat pulang ia turun kereta di satu stasiun sebelum stasiun tujuannya dan berjalan kaki. Ia membeli sepatu ringan yang nyaman untuk berjalan dan memakainya setiap hari. Pada hari hujan pun ia memakai payung dan selalu berusaha berjalan kaki. Saat berjalan, ia meluruskan punggung dan berjalan sedikit lebih cepat.',
      },
      {
        jp: '一年間毎日歩いて、父の体はとても軽くなりました。体重も四キロぐらい減って、腰の痛みもなくなりました。父は「歩くお金はかからないし、町の季節の変化も見られて楽しいよ」と話します。わたしも父を見習って、休みの日はいっしょに散歩しています。歩くことはだれでもできるいい運動です。',
        id: 'Setelah berjalan kaki setiap hari selama satu tahun, tubuh ayah menjadi sangat ringan. Berat badannya juga turun sekitar empat kilogram dan sakit pinggangnya menghilang. Ayah bercerita, "Berjalan kaki tidak butuh biaya, dan menyenangkan karena bisa melihat perubahan musim di kota." Saya pun meniru ayah dan berjalan-jalan bersama pada hari libur. Berjalan kaki adalah olahraga bagus yang bisa dilakukan siapa saja.',
      },
    ],
    questions: [
      {
        questionJp: '父は去年の春まで、どうやって会社へ通っていましたか。',
        questionId: 'Sampai musim semi tahun lalu, bagaimana ayah pergi ke kantor?',
        options: [
          '自転車で通っていました',
          '車で通っていました',
          'バスで通っていました',
          '歩いて通っていました',
        ],
        optionsId: [
          'Pergi dengan sepeda',
          'Pergi dengan mobil',
          'Pergi dengan bus',
          'Pergi dengan berjalan kaki',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「去年の春まで、父は毎日車で会社へ通っていました。」 (Sampai musim semi tahun lalu, ayah setiap hari pergi ke kantor dengan mobil).',
      },
      {
        questionJp: '今、父は会社の帰りにどうしていますか。',
        questionId: 'Sekarang, apa yang ayah lakukan saat pulang dari kantor?',
        options: [
          '一つ手前の駅でおりて歩きます',
          'タクシーで家まで帰ります',
          '家族に車でむかえに来てもらいます',
          '会社の近くのジムで泳ぎます',
        ],
        optionsId: [
          'Turun di satu stasiun sebelumnya lalu berjalan kaki',
          'Pulang ke rumah dengan taksi',
          'Meminta keluarga menjemput dengan mobil',
          'Berenang di gym dekat kantor',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua tertulis 「そして、帰りは一つ手前の駅で電車をおりて歩きます。」 (Saat pulang ia turun di satu stasiun sebelumnya dan berjalan kaki).',
      },
      {
        questionJp: '一年間歩いて、父はどうなりましたか。',
        questionId: 'Setelah berjalan kaki selama satu tahun, bagaimana kondisi ayah?',
        options: [
          '腰が前より痛くなりました',
          '靴が合わなくなりました',
          '体重が減って、腰の痛みもなくなりました',
          'つかれて会社を休みました',
        ],
        optionsId: [
          'Pinggangnya lebih sakit daripada sebelumnya',
          'Sepatunya menjadi tidak cocok',
          'Berat badannya turun dan sakit pinggangnya hilang',
          'Lelah lalu libur kerja',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「体重も四キロぐらい減って、腰の痛みもなくなりました。」 (Berat badan turun sekitar 4 kg dan sakit pinggangnya menghilang).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 6: Bahu dan Punggung Pegal Saat Belajar Lama
  // =========================================================================
  {
    title: 'Bahu dan Punggung Pegal Saat Belajar Lama',
    titleJp: '長い勉強で肩と背中がこりました',
    paragraphs: [
      {
        jp: '来週、大学で日本語の大切なテストがあります。ですから、タクヤさんは毎日図書館で長く勉強しています。きのうは午後一時から五時まで、ほとんど休まないで机に座っていました。本やノートばかり見ていたので、首が少し前に出ていました。図書館を出るとき、肩と背中がとてもかたくて痛かったです。',
        id: 'Minggu depan ada ujian bahasa Jepang yang penting di universitas. Oleh karena itu, Takuya belajar lama di perpustakaan setiap hari. Kemarin, dari pukul satu siang sampai pukul lima sore, ia duduk di meja hampir tanpa beristirahat. Karena terus melihat buku dan catatan, lehernya agak condong ke depan. Saat keluar dari perpustakaan, bahu dan punggungnya sangat kaku dan pegal.',
      },
      {
        jp: '家へ帰ると、タクヤさんはすぐあたたかいお風呂に入りました。お湯にゆっくりつかって、肩と背中をあたためました。お風呂から出たあと、両手を上に高くのばしました。それから、肩を前と後ろに十回ずつゆっくり回しました。少しすると、体の痛みがだいぶ軽くなりました。',
        id: 'Sesampainya di rumah, Takuya segera mandi air hangat. Ia berendam perlahan di air hangat untuk menghangatkan bahu dan punggungnya. Setelah keluar dari kamar mandi, ia mengangkat kedua tangannya tinggi-tinggi ke atas. Setelah itu, ia memutar bahunya ke depan dan ke belakang perlahan masing-masing sepuluh kali. Tidak lama kemudian, rasa pegal di tubuhnya berkurang cukup banyak.',
      },
      {
        jp: '今日から、タクヤさんは勉強のやり方を少し変えました。一時間勉強したら、かならず五分間立つことにしました。立って窓の外を見たり、肩や背中をのばしたりします。いすの高さも自分の体に合うように直しました。短い休みを入れながら勉強するほうが、頭にもよく入ります。',
        id: 'Mulai hari ini, Takuya sedikit mengubah cara belajarnya. Ia memutuskan untuk selalu berdiri selama lima menit setelah belajar satu jam. Sambil berdiri ia melihat ke luar jendela serta meregangkan bahu dan punggung. Ia juga menyesuaikan tinggi kursi agar cocok dengan tubuhnya. Belajar sambil menyisipkan istirahat singkat justru membuat pelajaran lebih mudah masuk ke kepala.',
      },
    ],
    questions: [
      {
        questionJp: 'きのう、タクヤさんは図書館で何時間ぐらい勉強しましたか。',
        questionId: 'Kemarin, kira-kira berapa jam Takuya belajar di perpustakaan?',
        options: [
          '一時間ぐらい',
          '二時間ぐらい',
          '三時間ぐらい',
          '四時間ぐらい',
        ],
        optionsId: [
          'Kira-kira satu jam',
          'Kira-kira dua jam',
          'Kira-kira tiga jam',
          'Kira-kira empat jam',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis 「きのうは午後一時から五時まで、ほとんど休まないで机に座っていました。」 (Dari pukul 1 sampai pukul 5, yaitu sekitar empat jam).',
      },
      {
        questionJp: '家へ帰ってから、タクヤさんはお風呂のあとで何をしましたか。',
        questionId: 'Setelah pulang ke rumah, apa yang dilakukan Takuya sesudah mandi?',
        options: [
          'すぐベッドで寝ました',
          '図書館へ戻りました',
          '両手をのばして、肩をゆっくり回しました',
          '冷たい水を肩にかけました',
        ],
        optionsId: [
          'Langsung tidur di tempat tidur',
          'Kembali ke perpustakaan',
          'Meregangkan kedua tangan dan memutar bahu perlahan',
          'Menyiram bahu dengan air dingin',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis 「お風呂から出たあと、両手を上に高くのばしました。それから、肩を前と後ろに十回ずつゆっくり回しました。」.',
      },
      {
        questionJp: '今日から、タクヤさんは勉強するときどうしますか。',
        questionId: 'Mulai hari ini, apa yang dilakukan Takuya ketika belajar?',
        options: [
          '一時間勉強したら、五分間立って休みます',
          '家で立って勉強します',
          '一日三十分だけ勉強します',
          '図書館へ行かないで公園で勉強します',
        ],
        optionsId: [
          'Setelah belajar satu jam, berdiri beristirahat selama lima menit',
          'Belajar sambil berdiri di rumah',
          'Belajar hanya tiga puluh menit sehari',
          'Tidak ke perpustakaan dan belajar di taman',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「一時間勉強したら、かならず五分間立つことにしました。」 (Setelah belajar satu jam, ia selalu berdiri selama lima menit untuk beristirahat).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 7: Memotong Kuku dan Menjaga Kebersihan Tangan di Sekolah
  // =========================================================================
  {
    title: 'Memotong Kuku dan Menjaga Kebersihan Tangan di Sekolah',
    titleJp: 'つめを切って手をきれいに保つ',
    paragraphs: [
      {
        jp: 'わたしの小学校では、毎週月曜日に健康のチェックがあります。先生は生徒の手とつめの長さをやさしく見ます。つめが長いと、間にごみがたまりやすくなります。それに、スポーツの時間に友だちをけがさせることもあります。ですから、わたしは毎日曜日の夜につめを切ります。',
        id: 'Di sekolah dasar saya, setiap hari Senin ada pemeriksaan kesehatan. Guru memeriksa tangan dan panjang kuku murid dengan lembut. Jika kuku panjang, kotoran mudah menumpuk di sela-selanya. Selain itu, pada jam olahraga kuku panjang juga bisa melukai teman. Oleh karena itu, saya memotong kuku setiap hari Minggu malam.',
      },
      {
        jp: 'つめを切るときは、お風呂のあとが一番切りやすいです。お湯に入ったあとは、つめがやわらかくなっているからです。わたしは自分のつめ切りを使って、十本の指をていねいに切ります。切りすぎると指先が痛くなるので、少しだけ白い部分を残します。切ったつめはかならずごみ箱に捨てます。',
        id: 'Saat memotong kuku, waktu setelah mandi adalah yang paling mudah dipotong. Itu karena setelah masuk air hangat, kuku menjadi lunak. Saya memakai gunting kuku sendiri dan memotong sepuluh jari dengan teliti. Karena kalau terlalu pendek ujung jari akan sakit, saya menyisakan sedikit bagian putihnya. Kuku yang sudah dipotong selalu saya buang ke tempat sampah.',
      },
      {
        jp: '学校では、外で遊んだあとと給食の前にかならず手を洗います。せっけんをよくあわ立てて、手のひらも指の間もきれいに洗います。つめの下も忘れずに洗ってから、きれいなハンカチでふきます。いつも手がきれいだと、病気になりにくいです。これからも手とつめの手入れを続けます。',
        id: 'Di sekolah, setelah bermain di luar dan sebelum makan siang sekolah, kami selalu mencuci tangan. Kami membusakan sabun dengan baik dan mencuci telapak tangan serta sela-sela jari hingga bersih. Bagian bawah kuku juga tidak lupa dicuci, lalu dikeringkan dengan saputangan bersih. Jika tangan selalu bersih, kita tidak mudah jatuh sakit. Mulai sekarang pun saya akan terus merawat tangan dan kuku.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はいつつめを切りますか。',
        questionId: 'Kapan "saya" memotong kuku?',
        options: [
          '毎日曜日の夜',
          '毎週月曜日の朝',
          '毎週金曜日の午後',
          '毎朝、学校の前',
        ],
        optionsId: [
          'Setiap Minggu malam',
          'Setiap Senin pagi',
          'Setiap Jumat siang',
          'Setiap pagi sebelum sekolah',
        ],
        answerIdx: 0,
        exp: 'Di akhir paragraf pertama tertulis 「ですから、わたしは毎日曜日の夜につめを切ります。」 (Oleh karena itu, saya memotong kuku setiap Minggu malam).',
      },
      {
        questionJp: 'どうして、お風呂のあとがつめを切りやすいですか。',
        questionId: 'Mengapa setelah mandi kuku lebih mudah dipotong?',
        options: [
          '手が乾いているからです',
          'つめがやわらかくなっているからです',
          '時間があるからです',
          'つめが長くなるからです',
        ],
        optionsId: [
          'Karena tangan sudah kering',
          'Karena kuku menjadi lunak',
          'Karena ada waktu luang',
          'Karena kuku menjadi panjang',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua dijelaskan 「お湯に入ったあとは、つめがやわらかくなっているからです。」 (Karena setelah terkena air hangat, kuku menjadi lunak).',
      },
      {
        questionJp: '学校で手を洗ったあと、何で手をふきますか。',
        questionId: 'Setelah mencuci tangan di sekolah, dengan apa tangan dikeringkan?',
        options: [
          '自分の服',
          '紙のタオル',
          '大きいバスタオル',
          'きれいなハンカチ',
        ],
        optionsId: [
          'Pakaian sendiri',
          'Handuk kertas',
          'Handuk mandi besar',
          'Saputangan bersih',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「つめの下も忘れずに洗ってから、きれいなハンカチでふきます。」 (Setelah mencuci hingga bawah kuku, dikeringkan dengan saputangan bersih).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 8: Sakit Tenggorokan Setelah Bernyanyi Lama di Karaoke
  // =========================================================================
  {
    title: 'Sakit Tenggorokan Setelah Karaoke',
    titleJp: 'カラオケのあとでのどが痛くなりました',
    paragraphs: [
      {
        jp: '土曜日の午後、アヤさんは友だち三人といっしょにカラオケへ行きました。みんな歌が大好きなので、とても楽しみにしていました。部屋に入ってから、四人で三時間も続けて歌いました。アヤさんは大きい声で高い歌を何曲も歌いました。楽しくて、水をあまり飲みませんでした。',
        id: 'Pada Sabtu siang, Aya pergi ke karaoke bersama tiga orang temannya. Karena semuanya sangat suka menyanyi, mereka sangat menantikannya. Setelah masuk ruangan, mereka berempat menyanyi terus-menerus selama tiga jam. Aya menyanyikan banyak lagu bernada tinggi dengan suara keras. Karena terlalu asyik, ia tidak banyak minum air.',
      },
      {
        jp: '夜になって家へ帰ると、アヤさんののどがヒリヒリ痛くなりました。話すとき、いつもの声が出ませんでした。つばを飲みこむときも少し痛かったです。母は「大きい声で歌いすぎたね」と言って、はちみつを入れたあたたかいお湯を作ってくれました。アヤさんはそれをゆっくり飲んで、のどをあたためました。',
        id: 'Ketika malam tiba dan pulang ke rumah, tenggorokan Aya terasa perih dan sakit. Saat berbicara, suaranya tidak keluar seperti biasa. Saat menelan ludah pun terasa sedikit sakit. Ibu berkata, "Kamu terlalu banyak menyanyi dengan suara keras ya," lalu membuatkan air hangat yang dicampur madu. Aya meminumnya perlahan untuk menghangatkan tenggorokannya.',
      },
      {
        jp: '次の日の日曜日、アヤさんはあまり話さないでのどを休ませました。部屋がかわかないように、ぬれたタオルをいすにかけました。のどあめもなめながら、静かに本を読んで過ごしました。月曜日の朝には、のどの痛みもなくなって、声も元に戻りました。今度カラオケへ行くときは、水を飲みながら休んで歌おうと思いました。',
        id: 'Keesokan harinya pada hari Minggu, Aya mengistirahatkan tenggorokannya dengan tidak banyak berbicara. Agar kamar tidak kering, ia menggantungkan handuk basah di kursi. Sambil mengisap permen pelega tenggorokan, ia menghabiskan waktu dengan membaca buku dengan tenang. Pada Senin pagi, sakit tenggorokannya hilang dan suaranya kembali normal. Lain kali saat pergi karaoke, ia berpikir akan bernyanyi sambil minum air dan beristirahat.',
      },
    ],
    questions: [
      {
        questionJp: 'アヤさんたちはカラオケでどのぐらい歌いましたか。',
        questionId: 'Berapa lama Aya dan teman-temannya bernyanyi di karaoke?',
        options: [
          '一時間',
          '二時間',
          '三時間',
          '四時間',
        ],
        optionsId: [
          'Satu jam',
          'Dua jam',
          'Tiga jam',
          'Empat jam',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis 「部屋に入ってから、四人で三時間も続けて歌いました。」 (Mereka berempat bernyanyi terus-menerus selama tiga jam).',
      },
      {
        questionJp: '土曜日の夜、母はアヤさんに何を作ってくれましたか。',
        questionId: 'Pada Sabtu malam, apa yang ibu buatkan untuk Aya?',
        options: [
          '冷たいレモンジュース',
          'あたたかい牛乳',
          'しょうがのスープ',
          'はちみつを入れたあたたかいお湯',
        ],
        optionsId: [
          'Jus lemon dingin',
          'Susu hangat',
          'Sup jahe',
          'Air hangat dengan madu',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua tertulis 「はちみつを入れたあたたかいお湯を作ってくれました。」 (Ibu membuatkan air hangat yang dicampur madu).',
      },
      {
        questionJp: '日曜日、アヤさんは部屋がかわかないように何をしましたか。',
        questionId: 'Pada hari Minggu, apa yang dilakukan Aya agar kamarnya tidak kering?',
        options: [
          '窓をぜんぶ開けました',
          'ぬれたタオルをいすにかけました',
          'エアコンをつけました',
          'お風呂のドアを開けました',
        ],
        optionsId: [
          'Membuka semua jendela',
          'Menggantungkan handuk basah di kursi',
          'Menyalakan AC',
          'Membuka pintu kamar mandi',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga tertulis 「部屋がかわかないように、ぬれたタオルをいすにかけました。」 (Agar kamar tidak kering, ia menggantungkan handuk basah di kursi).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 9: Pemeriksaan Kesehatan Tahunan di Kampus
  // =========================================================================
  {
    title: 'Pemeriksaan Kesehatan Tahunan di Kampus',
    titleJp: '大学の毎年の健康診断',
    paragraphs: [
      {
        jp: 'わたしの大学では、毎年四月に学生の健康診断があります。今日はわたしの学部の日で、朝九時に体育館へ行きました。体育館にはたくさんの学生がならんでいました。まず、うけつけで学生証を見せて、検査のカードをもらいました。少しきんちょうしましたが、順番を静かに待ちました。',
        id: 'Di universitas saya, setiap bulan April ada pemeriksaan kesehatan untuk mahasiswa. Hari ini adalah jadwal fakultas saya, dan pada pukul sembilan pagi saya pergi ke gedung olahraga. Di gedung olahraga ada banyak mahasiswa yang sedang mengantre. Pertama-tama, saya menunjukkan kartu mahasiswa di resepsionis dan menerima kartu pemeriksaan. Saya sedikit gugup, tetapi menunggu giliran dengan tenang.',
      },
      {
        jp: '最初に、身長と体重をはかりました。わたしの身長は去年と同じで、百六十五センチでした。体重は去年より一キロ減っていました。つぎに、目の検査を受けました。片方の目を隠して、遠くの丸の開いている方向を答えました。',
        id: 'Pertama-tama, saya mengukur tinggi badan dan berat badan. Tinggi badan saya sama seperti tahun lalu, yaitu 165 sentimeter. Berat badan saya turun satu kilogram dibandingkan tahun lalu. Selanjutnya, saya menjalani pemeriksaan mata. Sambil menutup sebelah mata, saya menjawab arah bukaan lingkaran yang ada di kejauhan.',
      },
      {
        jp: '目の検査では、右の目はよく見えましたが、左の目が少し見にくかったです。看護師さんは「スマホやパソコンを見すぎないようにして、目を休ませてくださいね」と言いました。最後に、お医者さんに体のようすを聞かれて、ぜんぶの検査が三十分で終わりました。自分の体のことがわかって、とてもよかったです。来年も元気に健康診断を受けたいです。',
        id: 'Pada pemeriksaan mata, mata kanan saya dapat melihat dengan jelas, tetapi mata kiri agak sulit melihat. Perawat berkata, "Jangan terlalu banyak melihat ponsel atau komputer, istirahatkanlah mata Anda ya." Terakhir, saya ditanya kondisi tubuh oleh dokter, dan seluruh pemeriksaan selesai dalam tiga puluh menit. Saya sangat senang bisa mengetahui kondisi tubuh sendiri. Tahun depan pun saya ingin mengikuti pemeriksaan kesehatan dalam keadaan sehat.',
      },
    ],
    questions: [
      {
        questionJp: '大学の健康診断は毎年いつありますか。',
        questionId: 'Kapan pemeriksaan kesehatan di universitas diadakan setiap tahun?',
        options: [
          '三月',
          '四月',
          '九月',
          '十月',
        ],
        optionsId: [
          'Bulan Maret',
          'Bulan April',
          'Bulan September',
          'Bulan Oktober',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「わたしの大学では、毎年四月に学生の健康診断があります。」 (Diadakan setiap bulan April).',
      },
      {
        questionJp: '目の検査の結果はどうでしたか。',
        questionId: 'Bagaimana hasil pemeriksaan matanya?',
        options: [
          '両方の目がとてもよく見えました',
          '右の目が少し見にくかったです',
          '左の目が少し見にくかったです',
          '両方の目がぜんぜん見えませんでした',
        ],
        optionsId: [
          'Kedua mata melihat dengan sangat jelas',
          'Mata kanan agak sulit melihat',
          'Mata kiri agak sulit melihat',
          'Kedua mata sama sekali tidak bisa melihat',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「右の目はよく見えましたが、左の目が少し見にくかったです。」 (Mata kanan melihat jelas, tetapi mata kiri agak sulit melihat).',
      },
      {
        questionJp: 'ぜんぶの検査はどのぐらいで終わりましたか。',
        questionId: 'Berapa lama seluruh pemeriksaan selesai?',
        options: [
          '三十分ぐらい',
          '十五分ぐらい',
          '一時間ぐらい',
          '二時間ぐらい',
        ],
        optionsId: [
          'Kira-kira tiga puluh menit',
          'Kira-kira lima belas menit',
          'Kira-kira satu jam',
          'Kira-kira dua jam',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「ぜんぶの検査が三十分で終わりました。」 (Seluruh pemeriksaan selesai dalam tiga puluh menit).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 10: Memakai Masker dan Mencuci Muka di Musim Dingin
  // =========================================================================
  {
    title: 'Memakai Masker dan Mencuci Muka di Musim Dingin',
    titleJp: '冬のマスクと顔洗い',
    paragraphs: [
      {
        jp: '十二月になって、外の風がだんだん冷たくなりました。冬は空気がかわいていて、かぜをひく人が多くなります。特に電車やバスの中は人が多くて、せきをしている人もいます。ですから、わたしは外へ出るとき、かならずマスクをつけます。マスクをつけると、鼻や口があたたかくて安心です。',
        id: 'Memasuki bulan Desember, angin di luar semakin lama semakin dingin. Pada musim dingin udara menjadi kering dan banyak orang yang terkena flu. Terutama di dalam kereta dan bus yang ramai orang, ada juga orang yang batuk. Oleh karena itu, ketika keluar rumah saya selalu memakai masker. Jika memakai masker, hidung dan mulut terasa hangat dan tenang.',
      },
      {
        jp: '外から家へ帰ったあと、わたしはすぐ玄関でマスクを外して捨てます。つぎに、せんめんじょへ行って、まず手をせっけんで洗います。それから、うがいをしてのどをきれいにします。そのあとで、ぬるいお湯を使って顔もやさしく洗います。外で顔についたほこりや汚れを落とすためです。',
        id: 'Setelah pulang ke rumah dari luar, saya segera melepas dan membuang masker di pintu masuk. Selanjutnya, saya pergi ke wastafel dan pertama-tama mencuci tangan dengan sabun. Setelah itu, saya berkumur untuk membersihkan tenggorokan. Sesudahnya, saya juga mencuci wajah dengan lembut memakai air hangat suam-suam kuku. Itu untuk menghilangkan debu dan kotoran yang menempel di wajah saat di luar.',
      },
      {
        jp: '顔を洗ったあと、やわらかいタオルでそっと水をふきます。冬は顔の肌がかさかさしやすいので、すぐクリームをぬります。手にもハンドクリームをぬって、指先まで大切にします。このしゅうかんのおかげで、去年の冬は一度もかぜをひきませんでした。今年の冬も元気に過ごしたいと思います。',
        id: 'Setelah mencuci wajah, saya menyeka air dengan lembut memakai handuk empuk. Karena di musim dingin kulit wajah mudah kering, saya segera mengoleskan krim. Saya juga mengoleskan krim tangan dan merawat sampai ujung jari. Berkat kebiasaan ini, musim dingin tahun lalu saya tidak sekali pun terkena flu. Musim dingin tahun ini pun saya ingin melewatinya dengan sehat.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」は外から帰ったあと、玄関でまず何をしますか。',
        questionId: 'Setelah pulang dari luar, apa yang pertama kali dilakukan "saya" di pintu masuk?',
        options: [
          'うがいをします',
          '手を洗います',
          'クリームをぬります',
          'マスクを外して捨てます',
        ],
        optionsId: [
          'Berkumur',
          'Mencuci tangan',
          'Mengoleskan krim',
          'Melepas dan membuang masker',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua tertulis 「外から家へ帰ったあと、わたしはすぐ玄関でマスクを外して捨てます。」 (Segera melepas dan membuang masker di pintu masuk).',
      },
      {
        questionJp: 'どうして家へ帰ってから顔も洗いますか。',
        questionId: 'Mengapa setelah pulang ke rumah juga mencuci wajah?',
        options: [
          '外で顔についたほこりや汚れを落とすためです',
          '眠気を覚ますためです',
          '顔を冷たくするためです',
          '母にしかられるからです',
        ],
        optionsId: [
          'Untuk menghilangkan debu dan kotoran yang menempel di luar',
          'Untuk menghilangkan rasa kantuk',
          'Untuk membuat wajah menjadi dingin',
          'Karena akan dimarahi ibu',
        ],
        answerIdx: 0,
        exp: 'Di akhir paragraf kedua dijelaskan 「外で顔についたほこりや汚れを落とすためです。」 (Untuk menghilangkan debu dan kotoran yang menempel di wajah saat di luar).',
      },
      {
        questionJp: '顔を洗ったあと、どうしてすぐクリームをぬりますか。',
        questionId: 'Setelah mencuci wajah, mengapa segera mengoleskan krim?',
        options: [
          'いいにおいが好きだからです',
          '冬は顔の肌がかさかさしやすいからです',
          'マスクをつけやすくするためです',
          '顔をあたためるためです',
        ],
        optionsId: [
          'Karena menyukai aromanya yang harum',
          'Karena di musim dingin kulit wajah mudah kering',
          'Agar lebih mudah memakai masker',
          'Untuk menghangatkan wajah',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga tertulis 「冬は顔の肌がかさかさしやすいので、すぐクリームをぬります。」 (Karena pada musim dingin kulit wajah mudah kering).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 11: Berenang di Kolam Renang Kota
  // =========================================================================
  {
    title: 'Berenang di Kolam Renang Kota',
    titleJp: '市のプールで泳ぎます',
    paragraphs: [
      {
        jp: 'ハルカさんは毎週水曜日と土曜日に市のプールへ通っています。市のプールは室内にあるので、雨の日でも冬でも泳げます。利用料金も安いので、子どもからお年寄りまでいろいろな人が来ます。ハルカさんは水着と水泳帽とゴーグルをかばんに入れて行きます。水に入る前には、かならずシャワーをあびて準備運動をします。',
        id: 'Haruka pergi ke kolam renang kota setiap hari Rabu dan Sabtu. Karena kolam renang kota berada di dalam ruangan, ia bisa berenang baik saat hujan maupun musim dingin. Biaya masuknya juga murah, sehingga berbagai orang dari anak-anak sampai lansia datang ke sana. Haruka memasukkan baju renang, topi renang, dan kacamata renang ke dalam tasnya. Sebelum masuk ke air, ia selalu mandi pancuran dan melakukan pemanasan.',
      },
      {
        jp: 'ハルカさんはいつも五百メートルぐらいゆっくり泳ぎます。水泳は手と足をぜんぶ使うので、体じゅうの運動になります。しかし、水の中では体が軽く感じるので、ひざや腰にあまり負担がかかりません。はじめのころは二十五メートル泳ぐだけで息が切れました。今は休まないで百メートル以上泳げるようになりました。',
        id: 'Haruka selalu berenang pelan-pelan kira-kira 500 meter. Karena berenang menggunakan seluruh tangan dan kaki, itu menjadi olahraga untuk seluruh tubuh. Namun, karena di dalam air tubuh terasa ringan, tidak terlalu membebani lutut dan pinggang. Pada awalnya, berenang 25 meter saja sudah membuatnya terengah-engah. Sekarang ia sudah bisa berenang lebih dari 100 meter tanpa berhenti.',
      },
      {
        jp: '泳ぎ終わったあとは、耳に入った水をよく出してから体をふきます。ドライヤーでぬれた髪もきちんと乾かします。プールから帰るころには、おなかがすいていて、夜ご飯がとてもおいしいです。水泳を続けてから、ハルカさんの腕と足はじょうぶになり、夜もぐっすり眠れるようになりました。ハルカさんにとって、水泳は一番の楽しみです。',
        id: 'Setelah selesai berenang, ia mengeluarkan air yang masuk ke telinga lalu mengeringkan tubuhnya. Ia juga mengeringkan rambutnya yang basah dengan pengering rambut hingga rapi. Saat pulang dari kolam renang, perutnya lapar dan makan malam terasa sangat lezat. Sejak rutin berenang, lengan dan kaki Haruka menjadi kuat, dan di malam hari ia bisa tidur dengan nyenyak. Bagi Haruka, berenang adalah kesenangan nomor satu.',
      },
    ],
    questions: [
      {
        questionJp: 'ハルカさんは週に何回プールへ行きますか。',
        questionId: 'Berapa kali seminggu Haruka pergi ke kolam renang?',
        options: [
          '週に一回',
          '週に三回',
          '週に二回',
          '毎日',
        ],
        optionsId: [
          'Seminggu sekali',
          'Seminggu tiga kali',
          'Seminggu dua kali',
          'Setiap hari',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis 「ハルカさんは毎週水曜日と土曜日に市のプールへ通っています。」 (Setiap hari Rabu dan Sabtu, berarti seminggu dua kali).',
      },
      {
        questionJp: '水の中で泳ぐと、どうしてひざや腰に負担があまりかかりませんか。',
        questionId: 'Mengapa berenang di air tidak terlalu membebani lutut dan pinggang?',
        options: [
          '水が冷たいからです',
          '水の中では体が軽く感じるからです',
          '二十五メートルしか泳がないからです',
          'ゴーグルをつけているからです',
        ],
        optionsId: [
          'Karena airnya dingin',
          'Karena di dalam air tubuh terasa ringan',
          'Karena hanya berenang 25 meter',
          'Karena memakai kacamata renang',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua tertulis 「水の中では体が軽く感じるので、ひざや腰にあまり負担がかかりません。」 (Karena di dalam air tubuh terasa ringan).',
      },
      {
        questionJp: '水泳を続けてから、ハルカさんはどうなりましたか。',
        questionId: 'Sejak rutin berenang, bagaimana keadaan Haruka?',
        options: [
          '夜あまり眠れなくなりました',
          'ご飯があまり食べられなくなりました',
          '耳がよく痛くなるようになりました',
          '腕と足がじょうぶになり、よく眠れるようになりました',
        ],
        optionsId: [
          'Menjadi sulit tidur di malam hari',
          'Menjadi tidak bisa banyak makan',
          'Telinganya menjadi sering sakit',
          'Lengan dan kaki menjadi kuat serta bisa tidur nyenyak',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「ハルカさんの腕と足はじょうぶになり、夜もぐっすり眠れるようになりました。」 (Lengan dan kaki menjadi kuat serta bisa tidur nyenyak di malam hari).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // CERITA 12: Mengistirahatkan Mata dan Telinga Sebelum Tidur
  // =========================================================================
  {
    title: 'Mengistirahatkan Mata dan Telinga Sebelum Tidur',
    titleJp: '寝る前に目と耳を休ませます',
    paragraphs: [
      {
        jp: '先月まで、わたしは毎晩ベッドの中でスマホを見ていました。イヤホンをつけて、動画を見たり音楽を聞いたりしていました。気がつくと、いつも十二時すぎになっていました。そのため、朝起きても目が重くて、頭もはっきりしませんでした。耳も少しつかれているように感じました。',
        id: 'Sampai bulan lalu, setiap malam saya melihat ponsel di tempat tidur. Sambil memakai earphone, saya menonton video atau mendengarkan musik. Tanpa terasa, waktu selalu sudah lewat pukul dua belas malam. Oleh karena itu, meski sudah bangun pagi mata terasa berat dan kepala juga tidak segar. Telinga saya pun terasa agak lelah.',
      },
      {
        jp: 'これでは健康によくないと思って、今月から新しいルールを作りました。夜十時半になったら、スマホを居間のテーブルの上に置きます。寝室にはスマホを持って行きません。イヤホンも外して、耳を静かに休ませます。ベッドに入る前に、あたたかいタオルを目の上にのせて五分ぐらい休みます。',
        id: 'Karena berpikir hal ini tidak baik untuk kesehatan, mulai bulan ini saya membuat aturan baru. Ketika pukul 10.30 malam tiba, saya meletakkan ponsel di atas meja ruang keluarga. Saya tidak membawa ponsel ke kamar tidur. Earphone juga saya lepas agar telinga beristirahat dengan tenang. Sebelum masuk tempat tidur, saya meletakkan handuk hangat di atas mata dan beristirahat sekitar lima menit.',
      },
      {
        jp: 'スマホを見ないかわりに、暗い部屋で目を閉じて深呼吸をします。ときどき、紙の小説を十分ぐらい読むこともあります。このルールを始めてから、ベッドに入ってすぐ眠れるようになりました。朝起きたとき、目がすっきりしていて気持ちがいいです。目と耳を休ませる時間はとても大切だと思いました。',
        id: 'Sebagai ganti tidak melihat ponsel, saya memejamkan mata di kamar yang gelap dan menarik napas dalam-dalam. Kadang-kadang saya juga membaca novel kertas selama kira-kira sepuluh menit. Sejak memulai aturan ini, saya bisa langsung tertidur begitu masuk tempat tidur. Ketika bangun pagi, mata terasa segar dan nyaman. Saya merasa waktu untuk mengistirahatkan mata dan telinga sangat penting.',
      },
    ],
    questions: [
      {
        questionJp: '先月まで、「わたし」は毎晩ベッドの中で何をしていましたか。',
        questionId: 'Sampai bulan lalu, apa yang dilakukan "saya" setiap malam di tempat tidur?',
        options: [
          'スマホで動画を見たり音楽を聞いたりしていました',
          '紙の小説を読んでいました',
          'あたたかいタオルを目の上にのせていました',
          'すぐ電気を消して寝ていました',
        ],
        optionsId: [
          'Menonton video atau mendengarkan musik di ponsel',
          'Membaca novel kertas',
          'Meletakkan handuk hangat di atas mata',
          'Langsung mematikan lampu dan tidur',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「毎晩ベッドの中でスマホを見ていました。イヤホンをつけて、動画を見たり音楽を聞いたりしていました。」.',
      },
      {
        questionJp: '今月から、夜十時半になったらスマホをどこに置きますか。',
        questionId: 'Mulai bulan ini, di mana ponsel diletakkan saat pukul 10.30 malam?',
        options: [
          'ベッドの横',
          'かばんの中',
          '玄関の棚',
          '居間のテーブルの上',
        ],
        optionsId: [
          'Di samping tempat tidur',
          'Di dalam tas',
          'Di rak pintu masuk',
          'Di atas meja ruang keluarga',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua tertulis 「夜十時半になったら、スマホを居間のテーブルの上に置きます。」 (Meletakkan ponsel di atas meja ruang keluarga).',
      },
      {
        questionJp: '新しいルールを始めてから、朝起きたときどうなりましたか。',
        questionId: 'Sejak memulai aturan baru, bagaimana rasanya saat bangun pagi?',
        options: [
          '目が前より重くなりました',
          '耳が痛くなりました',
          '目がすっきりしていて気持ちがいいです',
          'なかなか起きられなくなりました',
        ],
        optionsId: [
          'Mata menjadi lebih berat dari sebelumnya',
          'Telinga menjadi sakit',
          'Mata terasa segar dan nyaman',
          'Menjadi sulit bangun tidur',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「朝起きたとき、目がすっきりしていて気持ちがいいです。」 (Saat bangun pagi mata terasa segar dan nyaman).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 13: Terjatuh Saat Naik Sepeda dan Mengobati Luka di Kaki
  // =========================================================================
  {
    title: 'Terjatuh Saat Naik Sepeda dan Mengobati Luka',
    titleJp: '自転車で転んで足のけがを手当てしました',
    paragraphs: [
      {
        jp: 'きのうの夕方、ダイキさんは自転車でスーパーへ買い物に行きました。その日は朝から少し雨が降っていて、道がぬれていました。ダイキさんは角を曲がるとき、少し速く走りすぎてしまいました。自転車のタイヤがすべって、道に転んでしまいました。右のひざを強く打って、ズボンが少しやぶれました。',
        id: 'Kemarin sore, Daiki pergi berbelanja ke supermarket dengan sepeda. Hari itu sejak pagi turun hujan gerimis sehingga jalanan basah. Saat berbelok di tikungan, Daiki melaju agak terlalu cepat. Ban sepedanya tergelincir dan ia terjatuh ke jalan. Lutut kanannya terbentur keras dan celananya sedikit sobek.',
      },
      {
        jp: '近くにいた女の人が「だいじょうぶですか」と声をかけてくれました。骨は折れていませんでしたが、右のひざから少し血が出ていました。ダイキさんはお礼を言って、自転車を押しながらゆっくり家へ帰りました。家に着くと、まずきれいな水道水で傷の汚れをよく洗いました。水をかけたとき少ししみましたが、がまんしました。',
        id: 'Seorang wanita yang berada di dekat situ menyapanya, "Apakah kamu baik-baik saja?" Tulangnya tidak patah, tetapi lutut kanannya sedikit berdarah. Daiki mengucapkan terima kasih, lalu pulang perlahan sambil menuntun sepedanya. Sesampainya di rumah, pertama-tama ia mencuci kotoran pada luka dengan air keran yang bersih. Saat disiram air terasa agak perih, tetapi ia menahannya.',
      },
      {
        jp: 'そのあと、救急箱から消毒の薬と大きいばんそうこうを出しました。傷をきれいにふいてから、薬をぬってばんそうこうをはりました。夜、お母さんが見て「きれいに手当てができたね」と言いました。今朝は血も止まっていて、歩くときの痛みも少なくなりました。ダイキさんは「雨の日はもっとゆっくり自転車に乗ろう」と心に決めました。',
        id: 'Setelah itu, ia mengambil obat antiseptik dan plester besar dari kotak P3K. Setelah mengelap luka hingga bersih, ia mengoleskan obat lalu menempelkan plester. Malam harinya, ibu melihatnya dan berkata, "Kamu mengobatinya dengan rapi ya." Pagi ini darahnya sudah berhenti dan rasa sakit saat berjalan juga berkurang. Daiki bertekad dalam hati, "Pada hari hujan aku akan naik sepeda lebih pelan."',
      },
    ],
    questions: [
      {
        questionJp: 'ダイキさんはどうして自転車で転びましたか。',
        questionId: 'Mengapa Daiki terjatuh dengan sepedanya?',
        options: [
          '夜で道が暗かったからです',
          '道がぬれていて、速く走りすぎたからです',
          '犬が急に飛び出したからです',
          '自転車のブレーキがこわれたからです',
        ],
        optionsId: [
          'Karena malam hari dan jalanan gelap',
          'Karena jalanan basah dan ia melaju terlalu cepat',
          'Karena ada anjing yang tiba-tiba melompat keluar',
          'Karena rem sepedanya rusak',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama dijelaskan jalanan basah karena hujan dan 「角を曲がるとき、少し速く走りすぎてしまいました。自転車のタイヤがすべって、道に転んでしまいました。」.',
      },
      {
        questionJp: 'ダイキさんは家へ帰ってから、まず傷に何をしましたか。',
        questionId: 'Setelah pulang ke rumah, apa yang pertama kali dilakukan Daiki pada lukanya?',
        options: [
          'きれいな水道水で汚れをよく洗いました',
          'すぐばんそうこうをはりました',
          '氷で一時間冷やしました',
          '病院へ電話しました',
        ],
        optionsId: [
          'Mencuci kotorannya dengan air keran yang bersih',
          'Langsung menempelkan plester',
          'Mengompres dengan es selama satu jam',
          'Menelepon ke rumah sakit',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua tertulis 「家に着くと、まずきれいな水道水で傷の汚れをよく洗いました。」 (Mencuci kotoran luka dengan air keran bersih).',
      },
      {
        questionJp: 'ダイキさんはどこをけがしましたか。',
        questionId: 'Bagian tubuh mana yang terluka pada Daiki?',
        options: [
          '左の手',
          '右の腕',
          '左の足首',
          '右のひざ',
        ],
        optionsId: [
          'Tangan kiri',
          'Lengan kanan',
          'Pergelangan kaki kiri',
          'Lutut kanan',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama dan kedua disebutkan 「右のひざを強く打って〜」「右のひざから少し血が出ていました。」 (Lutut kanan yang terbentur dan berdarah).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // CERITA 14: Merawat Rambut dan Pergi ke Salon Dekat Stasiun
  // =========================================================================
  {
    title: 'Merawat Rambut dan Pergi ke Salon Dekat Stasiun',
    titleJp: '髪の手入れと駅の近くの美容院',
    paragraphs: [
      {
        jp: 'サクラさんはきれいな長い髪をとても大切にしています。毎晩お風呂に入るとき、シャンプーでやさしく髪と頭を洗います。洗ったあとは、ぬれたまま寝ないで、かならずドライヤーで乾かします。ぬれたまま寝ると、髪がいたんだり頭が冷えたりするからです。朝もブラシでていねいに髪をときます。',
        id: 'Sakura sangat menjaga rambut panjangnya yang indah. Setiap malam saat mandi, ia mencuci rambut dan kepalanya dengan lembut memakai sampo. Setelah keramas, ia tidak tidur dalam keadaan basah, melainkan selalu mengeringkannya dengan pengering rambut. Itu karena jika tidur dengan rambut basah, rambut bisa rusak atau kepala menjadi dingin. Pagi hari pun ia menyisir rambutnya dengan teliti memakai sisir.',
      },
      {
        jp: '最近、髪がだいぶ長くなって、少し重く感じるようになりました。そこで、サクラさんは先週、駅の近くの美容院を予約しました。土曜日の午前十時に美容院へ行きました。美容師さんに「五センチぐらい切って、軽くしてください」と頼みました。美容師さんは笑顔で「わかりました」と答えました。',
        id: 'Akhir-akhir ini rambutnya menjadi cukup panjang dan mulai terasa agak berat. Oleh karena itu, minggu lalu Sakura memesan jadwal di salon kecantikan dekat stasiun. Pada hari Sabtu pukul sepuluh pagi ia pergi ke salon. Ia meminta kepada penata rambut, "Tolong potong sekitar lima sentimeter dan buat terasa ringan." Penata rambut menjawab "Baik, mengerti" dengan tersenyum.',
      },
      {
        jp: '最初にいいにおいのシャンプーで髪を洗ってもらいました。とても気持ちよくて、サクラさんは少し眠くなりました。そのあと、美容師さんがはさみで手ぎわよく髪を切ってくれました。一時間ぐらいで終わって、鏡を見ると髪がとてもきれいになっていました。サクラさんは軽い気持ちで駅のカフェに寄ってから家へ帰りました。',
        id: 'Pertama-tama rambutnya dicuci dengan sampo yang wangi. Rasanya sangat nyaman sampai Sakura agak mengantuk. Setelah itu, penata rambut memotong rambutnya dengan cekatan memakai gunting. Selesai dalam kira-kira satu jam, dan saat melihat cermin rambutnya terlihat sangat rapi dan indah. Dengan perasaan ringan, Sakura mampir ke kafe di stasiun sebelum pulang ke rumah.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてサクラさんは髪を洗ったあと、かならず乾かしますか。',
        questionId: 'Mengapa Sakura selalu mengeringkan rambutnya setelah keramas?',
        options: [
          '朝ブラシを使いやすくするためです',
          '母に言われたからです',
          'ぬれたまま寝ると髪がいたんだり頭が冷えたりするからです',
          '髪を早く長くするためです',
        ],
        optionsId: [
          'Agar lebih mudah menyisir di pagi hari',
          'Karena disuruh oleh ibu',
          'Karena tidur dengan rambut basah bisa merusak rambut atau membuat kepala dingin',
          'Agar rambut cepat panjang',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis 「ぬれたまま寝ると、髪がいたんだり頭が冷えたりするからです。」 (Jika tidur dengan rambut basah, rambut bisa rusak atau kepala menjadi dingin).',
      },
      {
        questionJp: 'サクラさんは美容師さんにどのぐらい切ってほしいと頼みましたか。',
        questionId: 'Berapa panjang rambut yang diminta Sakura untuk dipotong oleh penata rambut?',
        options: [
          '二センチぐらい',
          '三センチぐらい',
          '十センチぐらい',
          '五センチぐらい',
        ],
        optionsId: [
          'Kira-kira dua sentimeter',
          'Kira-kira tiga sentimeter',
          'Kira-kira sepuluh sentimeter',
          'Kira-kira lima sentimeter',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua tertulis 「美容師さんに『五センチぐらい切って、軽くしてください』と頼みました。」 (Ia meminta dipotong kira-kira lima sentimeter).',
      },
      {
        questionJp: '美容院のあと、サクラさんはどこへ寄りましたか。',
        questionId: 'Setelah dari salon, ke mana Sakura mampir?',
        options: [
          '駅のカフェ',
          '近くのスーパー',
          '友だちの家',
          '大きい本屋',
        ],
        optionsId: [
          'Kafe di stasiun',
          'Supermarket terdekat',
          'Rumah teman',
          'Toko buku besar',
        ],
        answerIdx: 0,
        exp: 'Di kalimat terakhir paragraf ketiga tertulis 「サクラさんは軽い気持ちで駅のカフェに寄ってから家へ帰りました。」 (Ia mampir ke kafe di stasiun sebelum pulang).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 15: Senam Peregangan Pagi Bersama Nenek di Halaman
  // =========================================================================
  {
    title: 'Senam Peregangan Pagi Bersama Nenek',
    titleJp: 'おばあちゃんとの朝のストレッチ',
    paragraphs: [
      {
        jp: 'わたしのおばあちゃんは七十八歳ですが、毎日とても元気です。おばあちゃんは毎朝六時半に起きて、家の庭に出ます。そこで、ラジオの音楽に合わせて軽いストレッチをします。去年の秋から、わたしも学校へ行く前におばあちゃんといっしょに始めました。朝の庭には小鳥の声が聞こえて、とてもさわやかです。',
        id: 'Nenek saya berumur 78 tahun, tetapi setiap hari sangat sehat dan bugar. Nenek bangun setiap pagi pukul 6.30 lalu keluar ke halaman rumah. Di sana, ia melakukan peregangan ringan mengikuti musik radio. Sejak musim gugur tahun lalu, saya juga mulai melakukannya bersama nenek sebelum pergi ke sekolah. Di halaman pagi terdengar suara burung kecil dan terasa sangat segar.',
      },
      {
        jp: 'わたしたちは十分ぐらいかけて、体のいろいろな部分を動かします。まず、首を右と左にゆっくりたおします。つぎに、両腕を空に向かって高く上げて、深く息をすいます。それから、腰を軽くひねったり、ひざを曲げたり伸ばしたりします。無理をしないで、気持ちいいところで止めるのが大切です。',
        id: 'Kami meluangkan waktu sekitar sepuluh menit untuk menggerakkan berbagai bagian tubuh. Pertama-tama, kami memiringkan leher perlahan ke kanan dan ke kiri. Selanjutnya, kami mengangkat kedua lengan tinggi-tinggi ke arah langit dan menarik napas dalam-dalam. Setelah itu, kami memutar pinggang secara ringan serta menekuk dan meluruskan lutut. Hal yang penting adalah tidak memaksakan diri dan berhenti di titik yang terasa nyaman.',
      },
      {
        jp: 'ストレッチが終わると、体がぽかぽかあたたかくなります。おばあちゃんは「毎日少しずつ動かすと、腰や足が楽になるよ」と笑って話します。わたしも朝に体を動かすと、学校の授業に集中しやすくなりました。それに、毎朝おばあちゃんと話す時間が増えてうれしいです。これからも二人で元気に朝のストレッチを続けます。',
        id: 'Setelah peregangan selesai, tubuh terasa hangat sekali. Nenek bercerita sambil tersenyum, "Kalau digerakkan sedikit demi sedikit setiap hari, pinggang dan kaki menjadi terasa ringan." Saya pun kalau menggerakkan tubuh di pagi hari menjadi lebih mudah berkonsentrasi pada pelajaran di sekolah. Selain itu, saya senang karena waktu mengobrol dengan nenek setiap pagi bertambah. Mulai sekarang pun kami berdua akan terus melanjutkan peregangan pagi dengan semangat.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はいつからおばあちゃんといっしょにストレッチを始めましたか。',
        questionId: 'Sejak kapan "saya" mulai melakukan peregangan bersama nenek?',
        options: [
          '今年の春から',
          '去年の夏から',
          '先月から',
          '去年の秋から',
        ],
        optionsId: [
          'Sejak musim semi tahun ini',
          'Sejak musim panas tahun lalu',
          'Sejak bulan lalu',
          'Sejak musim gugur tahun lalu',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis 「去年の秋から、わたしも学校へ行く前におばあちゃんといっしょに始めました。」 (Sejak musim gugur tahun lalu).',
      },
      {
        questionJp: '二人は毎朝どのぐらいストレッチをしますか。',
        questionId: 'Berapa lama mereka berdua melakukan peregangan setiap pagi?',
        options: [
          '五分ぐらい',
          '十分ぐらい',
          '二十分ぐらい',
          '三十分ぐらい',
        ],
        optionsId: [
          'Kira-kira lima menit',
          'Kira-kira sepuluh menit',
          'Kira-kira dua puluh menit',
          'Kira-kira tiga puluh menit',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua tertulis 「わたしたちは十分ぐらいかけて、体のいろいろな部分を動かします。」 (Mereka meluangkan waktu kira-kira sepuluh menit).',
      },
      {
        questionJp: '朝のストレッチを始めて、「わたし」にどんなよいことがありましたか。',
        questionId: 'Setelah memulai peregangan pagi, hal baik apa yang dialami "saya"?',
        options: [
          'ラジオを聞く時間がなくなりました',
          '朝ご飯を食べなくてよくなりました',
          '学校の授業に集中しやすくなり、おばあちゃんと話す時間も増えました',
          '足が速く走れるようになりました',
        ],
        optionsId: [
          'Tidak lagi punya waktu mendengarkan radio',
          'Tidak perlu makan sarapan lagi',
          'Lebih mudah berkonsentrasi di kelas dan waktu mengobrol dengan nenek bertambah',
          'Bisa berlari lebih cepat',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「学校の授業に集中しやすくなりました。それに、毎朝おばあちゃんと話す時間が増えてうれしいです。」.',
      },
    ],
    level: 'medium',
  },
];
