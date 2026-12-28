import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_BODY: QuizReadingRaw[] = [
  // =========================================================================
  // CERITA 1: Kebiasaan Pagi untuk Wajah dan Gigi
  // =========================================================================
  {
    title: 'Kebiasaan Pagi untuk Wajah dan Gigi',
    titleJp: '毎朝の顔と歯のしゅうかん',
    paragraphs: [
      {
        jp: 'わたしは毎朝六時半に起きます。起きてから、まずせんめんじょへ行きます。そこで、せっけんで手をきれいに洗います。つぎに、冷たい水で顔を洗います。冷たい水を使うと、目がぱっちりさめて気持ちがいいです。',
        id: 'Saya bangun setiap pagi pukul 6.30. Setelah bangun, pertama-tama saya pergi ke wastafel. Di sana, saya mencuci tangan sampai bersih dengan sabun. Selanjutnya, saya mencuci wajah dengan air dingin. Kalau memakai air dingin, mata menjadi terbuka lebar dan terasa segar.',
      },
      {
        jp: '七時に家族といっしょに朝ご飯を食べます。わたしはいつもパンとたまごを食べて、牛乳を飲みます。朝ご飯を食べたあとで、歯を磨きます。上の歯も下の歯も、三分ぐらいゆっくり磨きます。それから、きれいな水で口を洗います。',
        id: 'Pada pukul 7 saya makan sarapan bersama keluarga. Saya selalu makan roti dan telur, lalu minum susu. Setelah makan sarapan, saya menggosok gigi. Baik gigi atas maupun gigi bawah, saya gosok perlahan selama kira-kira tiga menit. Setelah itu, saya berkumur membersihkan mulut dengan air bersih.',
      },
      {
        jp: '母はいつも「きれいな歯は体のために大切です」と言います。ですから、わたしは夜寝る前にもかならず歯を磨きます。歯を磨いたあとでは、甘いおかしやジュースを食べたり飲んだりしません。そのおかげで、わたしの歯はとてもじょうぶです。これからも毎朝と毎晩のしゅうかんを続けます。',
        id: 'Ibu selalu berkata, "Gigi yang bersih itu penting untuk tubuh." Oleh karena itu, sebelum tidur malam pun saya selalu menggosok gigi. Setelah menggosok gigi, saya tidak makan camilan manis atau minum jus. Berkat itu, gigi saya sangat kuat. Mulai sekarang pun saya akan melanjutkan kebiasaan setiap pagi dan malam ini.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」は起きたあと、まず何をしますか。',
        questionId: 'Setelah bangun tidur, apa yang pertama kali dilakukan oleh "saya"?',
        options: [
          '朝ご飯を食べます',
          'せっけんで手を洗います',
          '歯を三分ぐらい磨きます',
          '牛乳を飲みます',
        ],
        optionsId: [
          'Makan sarapan',
          'Mencuci tangan dengan sabun',
          'Menggosok gigi kira-kira tiga menit',
          'Minum susu',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「起きてから、まずせんめんじょへ行きます。そこで、せっけんで手をきれいに洗います。」 (Setelah bangun, pergi ke wastafel dan mencuci tangan dengan sabun).',
      },
      {
        questionJp: 'どうして冷たい水で顔を洗いますか。',
        questionId: 'Mengapa mencuci wajah dengan air dingin?',
        options: [
          'お湯がないからです',
          '母がそう言ったからです',
          '目がよくさめて気持ちがいいからです',
          '時間がないからです',
        ],
        optionsId: [
          'Karena tidak ada air panas',
          'Karena ibu berkata begitu',
          'Karena mata terbuka segar dan terasa nyaman',
          'Karena tidak punya waktu',
        ],
        answerIdx: 2,
        exp: 'Di akhir paragraf pertama dijelaskan 「冷たい水を使うと、目がぱっちりさめて気持ちがいいです。」 (Jika memakai air dingin, mata terbuka lebar dan terasa segar).',
      },
      {
        questionJp: '夜、歯を磨いたあとで、しないことは何ですか。',
        questionId: 'Pada malam hari, apa yang tidak dilakukan setelah menggosok gigi?',
        options: [
          '甘いおかしやジュースを食べたり飲んだりすること',
          '水で口を洗うこと',
          '家族と話すこと',
          'ベッドで寝ること',
        ],
        optionsId: [
          'Makan camilan manis atau minum jus',
          'Berkumur dengan air',
          'Berbicara dengan keluarga',
          'Tidur di tempat tidur',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「歯を磨いたあとでは、甘いおかしやジュースを食べたり飲んだりしません。」 (Setelah menggosok gigi, tidak makan camilan manis atau minum jus).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 2: Pergi ke Dokter Gigi
  // =========================================================================
  {
    title: 'Pergi ke Dokter Gigi',
    titleJp: '歯医者へ行きました',
    paragraphs: [
      {
        jp: '昨日の午後から、ミカさんの右の歯が痛くなりました。冷たい水を飲んだとき、とても痛かったです。今朝もまだ痛かったので、ミカさんは少し心配になりました。顔も少し元気がありませんでした。そこで、学校のあとで駅の近くの歯医者へ行きました。',
        id: 'Sejak kemarin siang, gigi sebelah kanan Mika mulai terasa sakit. Saat minum air dingin, rasanya sangat sakit. Karena pagi ini pun masih sakit, Mika menjadi sedikit khawatir. Wajahnya juga terlihat agak kurang bersemangat. Oleh karena itu, setelah sekolah ia pergi ke dokter gigi di dekat stasiun.',
      },
      {
        jp: '歯医者の先生はとてもやさしい人でした。先生は「大きく口を開けてください」と言いました。ミカさんが口を開けると、先生は歯を一本ずつよく見ました。そして、「右の奥の歯に小さいむし歯がありますよ」と言いました。ミカさんは甘いチョコレートが好きで、ときどき夜に歯を磨かないで寝ていました。',
        id: 'Dokter giginya adalah orang yang sangat ramah. Dokter berkata, "Tolong buka mulut lebar-lebar." Ketika Mika membuka mulutnya, dokter memeriksa giginya satu per satu dengan teliti. Lalu dokter berkata, "Di gigi geraham kanan ada gigi berlubang kecil." Mika menyukai cokelat manis dan kadang-kadang tidur tanpa menggosok gigi di malam hari.',
      },
      {
        jp: '先生は歯をきれいにして、薬をぬってくれました。少し痛かったですが、すぐに終わりました。先生は「今日はかたい食べ物を食べないでくださいね」と言いました。また、「毎晩かならず歯を磨きましょう」とも言いました。ミカさんは来週の土曜日にもう一度歯医者へ行きます。',
        id: 'Dokter membersihkan giginya dan mengoleskan obat. Sempat terasa sedikit sakit, tetapi segera selesai. Dokter berkata, "Hari ini jangan makan makanan yang keras, ya." Dokter juga berkata, "Mari selalu menggosok gigi setiap malam." Mika akan pergi ke dokter gigi sekali lagi pada hari Sabtu minggu depan.',
      },
    ],
    questions: [
      {
        questionJp: 'ミカさんはいつ歯医者へ行きましたか。',
        questionId: 'Kapan Mika pergi ke dokter gigi?',
        options: [
          '昨日の朝',
          '昨日の午後',
          '今朝、学校の前',
          '今日、学校のあと',
        ],
        optionsId: [
          'Kemarin pagi',
          'Kemarin siang',
          'Pagi ini sebelum sekolah',
          'Hari ini setelah sekolah',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis 「今朝もまだ痛かったので〜そこで、学校のあとで駅の近くの歯医者へ行きました。」 (Karena pagi ini masih sakit, maka hari ini sepulang sekolah ia pergi ke dokter gigi).',
      },
      {
        questionJp: 'ミカさんのどの歯にむし歯がありましたか。',
        questionId: 'Di gigi Mika bagian mana terdapat gigi berlubang?',
        options: [
          '右の奥の歯',
          '左の奥の歯',
          '上の前の歯',
          '下の前の歯',
        ],
        optionsId: [
          'Gigi belakang sebelah kanan',
          'Gigi belakang sebelah kiri',
          'Gigi depan atas',
          'Gigi depan bawah',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua dokter mengatakan 「右の奥の歯に小さいむし歯がありますよ」 (Ada gigi berlubang kecil di gigi bagian belakang sebelah kanan).',
      },
      {
        questionJp: '先生はミカさんに今日何をしてはいけないと言いましたか。',
        questionId: 'Apa yang dokter larang untuk dilakukan Mika hari ini?',
        options: [
          '水を飲むこと',
          '歯を磨くこと',
          'かたい食べ物を食べること',
          '学校へ行くこと',
        ],
        optionsId: [
          'Minum air',
          'Menggosok gigi',
          'Makan makanan yang keras',
          'Pergi ke sekolah',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga dokter berpesan 「今日はかたい食べ物を食べないでくださいね」 (Hari ini jangan makan makanan yang keras).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 3: Sakit Kepala dan Istirahat di Rumah
  // =========================================================================
  {
    title: 'Sakit Kepala dan Istirahat di Rumah',
    titleJp: '頭が痛くて休みました',
    paragraphs: [
      {
        jp: '先週の水曜日、田中さんは傘を持たないで会社へ行きました。夕方、急に強い雨が降りました。田中さんは雨の中を駅まで歩きましたから、体がとても冷たくなりました。家へ帰ってすぐにあたたかいお風呂に入りました。しかし、夜から少し首が痛くて、体も重かったです。',
        id: 'Rabu minggu lalu, Tanaka pergi ke kantor tanpa membawa payung. Pada sore hari, tiba-tiba turun hujan deras. Karena Tanaka berjalan kaki di tengah hujan sampai stasiun, tubuhnya menjadi sangat dingin. Begitu pulang ke rumah, ia segera mandi berendam air hangat. Namun, sejak malam lehernya sedikit sakit dan tubuhnya juga terasa berat.',
      },
      {
        jp: '木曜日の朝、田中さんは頭がとても痛くなりました。おでこを手でさわると、少し熱かったです。会社へ電話をして、「今日は病気ですから、休ませてください」と言いました。そのあとで、家の近くの病院へ行きました。医者は「かぜですね。薬を飲んで、家でゆっくり休んでください」と言いました。',
        id: 'Pada Kamis pagi, kepala Tanaka menjadi sangat sakit. Ketika menyentuh dahinya dengan tangan, terasa agak panas. Ia menelepon kantor dan berkata, "Hari ini saya sakit, jadi izinkan saya beristirahat." Setelah itu, ia pergi ke rumah sakit dekat rumahnya. Dokter berkata, "Ini masuk angin/flu. Minumlah obat dan beristirahatlah dengan tenang di rumah."',
      },
      {
        jp: '田中さんは病院の薬を飲んで、あたたかいお湯をたくさん飲みました。そして、午後はずっとあたたかい部屋で寝ました。夕方起きたとき、頭は少し楽になりました。夜も早めにベッドに入って、九時間ぐらい寝ました。金曜日の朝には頭が痛くなくなって、元気よく会社へ行きました。',
        id: 'Tanaka meminum obat dari rumah sakit dan minum banyak air hangat. Lalu, sepanjang sore ia tidur di kamar yang hangat. Ketika bangun di sore hari, kepalanya terasa sedikit lebih lega. Malamnya pun ia naik ke tempat tidur lebih awal dan tidur sekitar sembilan jam. Pada Jumat pagi kepalanya sudah tidak sakit lagi, dan ia pergi ke kantor dengan penuh semangat.',
      },
    ],
    questions: [
      {
        questionJp: '水曜日の夕方、どうして田中さんの体は冷たくなりましたか。',
        questionId: 'Mengapa tubuh Tanaka menjadi dingin pada Rabu sore?',
        options: [
          '傘がなくて雨の中を歩いたからです',
          '冷たい水をたくさん飲んだからです',
          'お風呂に入らなかったからです',
          '会社のエアコンが強かったからです',
        ],
        optionsId: [
          'Karena tidak punya payung dan berjalan di tengah hujan',
          'Karena minum banyak air dingin',
          'Karena tidak mandi berendam',
          'Karena AC kantor terlalu kencang',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama disebutkan Tanaka tidak membawa payung dan berjalan di tengah hujan ke stasiun sehingga tubuhnya sangat dingin (「雨の中を駅まで歩きましたから、体がとても冷たくなりました」).',
      },
      {
        questionJp: '田中さんは何曜日に会社を休みましたか。',
        questionId: 'Pada hari apa Tanaka libur dari kantor?',
        options: [
          '月曜日',
          '水曜日',
          '金曜日',
          '木曜日',
        ],
        optionsId: [
          'Senin',
          'Rabu',
          'Jumat',
          'Kamis',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua tertulis 「木曜日の朝、田中さんは頭がとても痛くなりました。〜会社へ電話をして、『今日は病気ですから、休ませてください』と言いました。」 (Kamis pagi kepalanya sakit lalu menelepon kantor untuk izin libur).',
      },
      {
        questionJp: '田中さんが金曜日の朝に元気になったのはどうしてですか。',
        questionId: 'Mengapa Tanaka kembali sehat pada Jumat pagi?',
        options: [
          '公園でスポーツをしたからです',
          '薬を飲んで、よく休んで寝たからです',
          '友達とレストランへ行ったからです',
          '冷たいジュースを飲んだからです',
        ],
        optionsId: [
          'Karena berolahraga di taman',
          'Karena minum obat, beristirahat, dan tidur cukup',
          'Karena pergi ke restoran bersama teman',
          'Karena minum jus dingin',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga diceritakan Tanaka minum obat, minum air hangat, tidur sepanjang sore, dan tidur sekitar sembilan jam di malam hari sehingga Jumat pagi sembuh.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // CERITA 4: Lari Pagi dan Kaki yang Kuat
  // =========================================================================
  {
    title: 'Lari Pagi dan Kaki yang Kuat',
    titleJp: '朝のジョギングとじょうぶな足',
    paragraphs: [
      {
        jp: '佐藤さんは去年まであまり運動をしませんでした。毎日会社でずっとすわっていましたから、体があまり強くありませんでした。階段を上ると、すぐに足が疲れていました。そこで、今年の春から毎週水曜日と日曜日の朝にジョギングを始めました。家の近くの大きい公園を走ります。',
        id: 'Sampai tahun lalu, Sato tidak banyak berolahraga. Karena setiap hari terus duduk di kantor, tubuhnya tidak terlalu kuat. Begitu menaiki tangga, kakinya langsung merasa lelah. Oleh karena itu, sejak musim semi tahun ini ia mulai joging setiap pagi hari Rabu dan Minggu. Ia berlari di taman besar dekat rumahnya.',
      },
      {
        jp: '走る前に、佐藤さんはかならず十分ぐらいじゅんび運動をします。手と足と首をよく動かして、せなかもゆっくり伸ばします。じゅんび運動をしないと、足やせなかが痛くなることがあるからです。最初は十五分ぐらい走っただけで足が重くなりました。しかし、少しずつ長い時間走れるようになりました。',
        id: 'Sebelum berlari, Sato selalu melakukan pemanasan sekitar sepuluh menit. Ia menggerakkan tangan, kaki, dan leher dengan baik, serta meregangkan punggungnya perlahan. Karena jika tidak melakukan pemanasan, kaki atau punggung bisa menjadi sakit. Awalnya, baru berlari sekitar lima belas menit saja kakinya sudah terasa berat. Namun, sedikit demi sedikit ia bisa berlari untuk waktu yang lebih lama.',
      },
      {
        jp: '今では四十分ぐらい楽しく走ることができます。走りながら好きな音楽を聞くのが好きです。走り終わったあとで、水を飲んで、ベンチで少し休みます。ジョギングを始めてから、足がじょうぶになって、階段も楽に上れます。佐藤さんはこれからも体のために運動を続けたいと思っています。',
        id: 'Sekarang ia bisa berlari dengan gembira selama kira-kira empat puluh menit. Ia suka mendengarkan musik favorit sambil berlari. Setelah selesai berlari, ia minum air dan beristirahat sebentar di bangku. Sejak mulai joging, kakinya menjadi kuat dan bisa naik tangga dengan mudah. Sato ingin terus melanjutkan olahraga demi kesehatan tubuhnya.',
      },
    ],
    questions: [
      {
        questionJp: '佐藤さんは一週間に何回ジョギングをしますか。',
        questionId: 'Dalam seminggu, berapa kali Sato melakukan joging?',
        options: [
          '毎日',
          '一回',
          '二回',
          '三回',
        ],
        optionsId: [
          'Setiap hari',
          'Satu kali',
          'Dua kali',
          'Tiga kali',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis 「毎週水曜日と日曜日の朝にジョギングを始めました」 (Setiap pagi hari Rabu dan Minggu), artinya dua kali dalam seminggu.',
      },
      {
        questionJp: '佐藤さんはどうして走る前にじゅんび運動をしますか。',
        questionId: 'Mengapa Sato melakukan pemanasan sebelum berlari?',
        options: [
          '音楽を聞きたいからです',
          '足やせなかが痛くならないようにするためです',
          '友達を待っているからです',
          '速く家へ帰りたいからです',
        ],
        optionsId: [
          'Karena ingin mendengarkan musik',
          'Agar kaki dan punggung tidak menjadi sakit',
          'Karena sedang menunggu teman',
          'Karena ingin cepat pulang ke rumah',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua tertulis 「じゅんび運動をしないと、足やせなかが痛くなることがあるからです。」 (Karena kalau tidak pemanasan, kaki atau punggung bisa sakit).',
      },
      {
        questionJp: '今の佐藤さんについて、正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar mengenai Sato saat ini?',
        options: [
          '十五分しか走ることができません',
          '今も階段を上るとすぐ疲れます',
          '走ったあとで水を飲みません',
          '四十分ぐらい走れて、足がじょうぶになりました',
        ],
        optionsId: [
          'Hanya bisa berlari lima belas menit',
          'Sekarang pun langsung lelah jika naik tangga',
          'Tidak minum air setelah berlari',
          'Bisa berlari sekitar 40 menit dan kakinya menjadi kuat',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga dijelaskan 「今では四十分ぐらい楽しく走ることができます」 dan 「足がじょうぶになって、階段も楽に上れます」.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // CERITA 5: Sakit Perut Setelah Makan Terlalu Banyak
  // =========================================================================
  {
    title: 'Sakit Perut Setelah Makan Terlalu Banyak',
    titleJp: 'たくさん食べてお腹が痛くなりました',
    paragraphs: [
      {
        jp: '昨日はユキさんのたんじょうびでした。ユキさんは三人の友達と有名なレストランへ行きました。店の料理はどれもおいしそうでした。ユキさんは大きいカレーと、とりにくと、ケーキを二つ食べました。最後に、冷たいアイスクリームも食べました。',
        id: 'Kemarin adalah hari ulang tahun Yuki. Yuki pergi ke sebuah restoran terkenal bersama tiga orang temannya. Semua masakan di restoran itu terlihat lezat. Yuki makan sepiring besar kari, ayam, dan dua potong kue. Terakhir, ia juga makan es krim yang dingin.',
      },
      {
        jp: 'レストランを出たときは、とても楽しかったです。しかし、電車に乗って家へ帰る途中、急にお腹が痛くなりました。お腹をおさえて、ずっとがまんしました。ユキさんの顔はとても白くなりました。家に着いてから、すぐに手を洗って、あたたかいお茶を飲みました。',
        id: 'Ketika keluar dari restoran, rasanya sangat menyenangkan. Namun, di tengah perjalanan pulang naik kereta, tiba-tiba perutnya terasa sakit. Ia memegangi perutnya dan terus menahannya. Wajah Yuki menjadi sangat pucat. Sesampainya di rumah, ia segera mencuci tangan dan minum teh hangat.',
      },
      {
        jp: '母はユキさんの顔を見て、とても心配しました。ユキさんはお腹の薬を飲んで、夜八時にベッドで横になりました。あたたかいふとんの中で静かに休みました。今朝起きたら、お腹はもう痛くありませんでした。朝ご飯はやわらかいおかゆだけを食べて、「つぎからは気をつけよう」と思いました。',
        id: 'Ibu melihat wajah Yuki dan menjadi sangat khawatir. Yuki minum obat sakit perut lalu berbaring di tempat tidur pada pukul delapan malam. Ia beristirahat dengan tenang di dalam selimut yang hangat. Ketika bangun pagi ini, perutnya sudah tidak sakit lagi. Untuk sarapan ia hanya makan bubur yang lembut dan berpikir, "Lain kali aku harus berhati-hati."',
      },
    ],
    questions: [
      {
        questionJp: 'ユキさんはレストランで何を食べませんでしたか。',
        questionId: 'Apa yang tidak dimakan Yuki di restoran?',
        options: [
          'カレー',
          'さかな',
          'ケーキ',
          'アイスクリーム',
        ],
        optionsId: [
          'Kari',
          'Ikan',
          'Kue',
          'Es krim',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis Yuki makan kari, ayam (とりにく), dua kue, dan es krim. Ikan (さかな) tidak dimakan oleh Yuki.',
      },
      {
        questionJp: 'ユキさんはいつお腹が痛くなりましたか。',
        questionId: 'Kapan perut Yuki mulai terasa sakit?',
        options: [
          '電車で家へ帰る途中',
          'レストランへ行く前',
          '今朝起きたとき',
          '朝ご飯を食べたあと',
        ],
        optionsId: [
          'Di tengah jalan pulang naik kereta',
          'Sebelum pergi ke restoran',
          'Saat bangun pagi ini',
          'Setelah makan sarapan',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua tertulis 「電車に乗って家へ帰る途中、急にお腹が痛くなりました。」 (Di tengah perjalanan pulang naik kereta, perutnya tiba-tiba sakit).',
      },
      {
        questionJp: 'ユキさんは今朝、朝ご飯に何を食べましたか。',
        questionId: 'Apa yang dimakan Yuki untuk sarapan pagi ini?',
        options: [
          'パンとたまご',
          'カレーとケーキ',
          '何も食べませんでした',
          'やわらかいおかゆ',
        ],
        optionsId: [
          'Roti dan telur',
          'Kari dan kue',
          'Tidak makan apa-apa',
          'Bubur yang lembut',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「朝ご飯はやわらかいおかゆだけを食べて」 (Untuk sarapan ia hanya makan bubur yang lembut).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 6: Mata Lelah Karena Komputer
  // =========================================================================
  {
    title: 'Mata Lelah Karena Komputer',
    titleJp: 'パソコンで目が疲れました',
    paragraphs: [
      {
        jp: '山田さんは大学生です。毎日パソコンを使って、大学のレポートを書いたり、動画を見たりします。最近、一日に六時間以上も明るい画面を見ていました。そのため、夜になると目がとても疲れて、赤くなりました。ときどき、首やせなかも痛くなりました。',
        id: 'Yamada adalah seorang mahasiswa. Setiap hari ia menggunakan komputer untuk menulis laporan kuliah atau menonton video. Akhir-akhir ini, ia melihat layar yang terang selama lebih dari enam jam sehari. Karena itu, ketika malam tiba matanya sangat lelah dan memerah. Kadang-kadang, leher dan punggungnya juga terasa sakit.',
      },
      {
        jp: '先週の金曜日、山田さんは目の病院へ行きました。医者は山田さんの目をよく見て、「目がとても疲れていますよ」と言いました。そして、目の薬をくれました。医者は「一時間に一度はパソコンから目をはなして、休んでください」と言いました。山田さんはその帰りに、勉強のための新しい眼鏡も買いました。',
        id: 'Jumat minggu lalu, Yamada pergi ke klinik mata. Dokter memeriksa mata Yamada dengan saksama dan berkata, "Mata Anda sangat lelah." Lalu dokter memberinya obat tetes mata. Dokter berpesan, "Sekali dalam satu jam, jauhkan mata dari komputer dan istirahatlah." Dalam perjalanan pulang, Yamada juga membeli kacamata baru untuk belajar.',
      },
      {
        jp: 'それから、山田さんは毎日気をつけています。一時間勉強したら、五分間目を閉じて休みます。窓の外の緑の木を遠くまで見ることもあります。また、夜ベッドに入ってからスマートフォンを見ないようにしました。今は目の疲れが少なくなって、頭もすっきりしています。',
        id: 'Sejak saat itu, Yamada berhati-hati setiap hari. Setelah belajar satu jam, ia memejamkan mata dan beristirahat selama lima menit. Ia juga terkadang memandang jauh ke arah pepohonan hijau di luar jendela. Selain itu, ia berusaha tidak melihat ponsel setelah naik ke tempat tidur di malam hari. Sekarang rasa lelah di matanya berkurang, dan kepalanya juga terasa segar.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして山田さんの目は赤くなりましたか。',
        questionId: 'Mengapa mata Yamada menjadi merah?',
        options: [
          '毎日外でスポーツをしたからです',
          '眼鏡をなくしたからです',
          'あたたかいお風呂に入ったからです',
          '長い時間パソコンの画面を見ていたからです',
        ],
        optionsId: [
          'Karena berolahraga di luar setiap hari',
          'Karena kehilangan kacamata',
          'Karena berendam di air hangat',
          'Karena melihat layar komputer dalam waktu lama',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis 「一日に六時間以上も明るい画面を見ていました。そのため、夜になると目がとても疲れて、赤くなりました。」 (Melihat layar terang lebih dari 6 jam sehari sehingga matanya sangat lelah dan merah).',
      },
      {
        questionJp: '山田さんは病院の帰りに何を買いましたか。',
        questionId: 'Apa yang dibeli Yamada dalam perjalanan pulang dari rumah sakit?',
        options: [
          '新しいパソコン',
          'スマートフォン',
          '新しい眼鏡',
          '大学の教科書',
        ],
        optionsId: [
          'Komputer baru',
          'Ponsel pintar',
          'Kacamata baru',
          'Buku pelajaran universitas',
        ],
        answerIdx: 2,
        exp: 'Di akhir paragraf kedua tertulis 「山田さんはその帰りに、勉強のための新しい眼鏡も買いました。」 (Dalam perjalanan pulang, Yamada juga membeli kacamata baru untuk belajar).',
      },
      {
        questionJp: '今の山田さんは、一時間勉強したあと何をしますか。',
        questionId: 'Sekarang, apa yang dilakukan Yamada setelah belajar satu jam?',
        options: [
          '五分間目を閉じて休んだり、遠くの木を見たりします',
          'ベッドに入ってスマートフォンを見ます',
          'コーヒーを飲んで動画を三時間見ます',
          'すぐに病院へ行きます',
        ],
        optionsId: [
          'Menutup mata istirahat 5 menit atau melihat pohon yang jauh',
          'Masuk tempat tidur lalu melihat ponsel',
          'Minum kopi dan menonton video tiga jam',
          'Langsung pergi ke rumah sakit',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga dijelaskan 「一時間勉強したら、五分間目を閉じて休みます。窓の外の緑の木を遠くまで見ることもあります。」.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // CERITA 7: Mencuci Tangan Sebelum Memasak dan Makan
  // =========================================================================
  {
    title: 'Mencuci Tangan Sebelum Memasak dan Makan',
    titleJp: '料理と食事の前に手を洗います',
    paragraphs: [
      {
        jp: 'ハルカさんの家には、大切なルールがあります。学校や会社から家へ帰ったら、すぐに手を洗うことです。せっけんを使って、三十秒ぐらいゆびの間までていねいに洗います。冬は水が冷たいですから、あたたかいお湯で洗います。手を洗ってから、きれいなタオルでよくふきます。',
        id: 'Di rumah Haruka ada sebuah aturan penting. Yaitu segera mencuci tangan begitu pulang ke rumah dari sekolah atau kantor. Menggunakan sabun, mereka mencuci dengan teliti hingga sela-sela jari selama sekitar tiga puluh detik. Pada musim dingin airnya dingin, jadi mereka mencuci dengan air hangat. Setelah mencuci tangan, mereka mengelapnya dengan handuk yang bersih.',
      },
      {
        jp: '週末に、ハルカさんは父といっしょに晩ご飯を作るのが好きです。料理を始める前にも、かならず二人で手を洗います。野菜やさかなを切る前に手がきれいだと、安心です。テーブルに料理を並べて、家族みんなで「いただきます」と言います。もちろん、食べる前にもみんなの手はきれいです。',
        id: 'Pada akhir pekan, Haruka suka membuat makan malam bersama ayahnya. Sebelum mulai memasak pun, mereka berdua selalu mencuci tangan. Sebelum memotong sayuran dan ikan, rasanya tenang jika tangan bersih. Mereka menata masakan di meja, lalu seluruh keluarga mengucapkan "Itadakimasu". Tentu saja, sebelum makan pun tangan semua orang bersih.',
      },
      {
        jp: '父はいつも「きたない手で顔や鼻や口をさわると、病気になりやすいですよ」と言います。外から帰った手には、目に見えない悪いものがたくさんついているからです。ですから、ハルカさんは外にいるときも、あまり手で目や口をさわらないようにしています。この良いしゅうかんのおかげで、ハルカさんの家族はこの冬、だれもかぜをひきませんでした。健康な体のために、手を洗うことはとても大切です。',
        id: 'Ayah selalu berkata, "Kalau menyentuh wajah, hidung, atau mulut dengan tangan kotor, tubuh mudah menjadi sakit, lho." Karena pada tangan setelah pulang dari luar, banyak menempel hal-hal buruk yang tidak terlihat mata. Oleh karena itu, ketika berada di luar pun, Haruka berusaha tidak terlalu sering menyentuh mata atau mulut dengan tangan. Berkat kebiasaan baik ini, musim dingin ini tidak ada seorang pun di keluarga Haruka yang terkena flu. Demi tubuh yang sehat, mencuci tangan sangatlah penting.',
      },
    ],
    questions: [
      {
        questionJp: 'ハルカさんの家の大切なルールは何ですか。',
        questionId: 'Apa aturan penting di rumah Haruka?',
        options: [
          '家へ帰ったらすぐに手を洗うこと',
          '毎朝五時に起きること',
          '冬でも冷たい水で手を洗うこと',
          '毎日一人で晩ご飯を作ること',
        ],
        optionsId: [
          'Segera mencuci tangan begitu pulang ke rumah',
          'Bangun pukul lima setiap pagi',
          'Mencuci tangan dengan air dingin meski musim dingin',
          'Membuat makan malam sendirian setiap hari',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「ハルカさんの家には、大切なルールがあります。学校や会社から家へ帰ったら、すぐに手を洗うことです。」.',
      },
      {
        questionJp: '週末にハルカさんはだれといっしょに晩ご飯を作りますか。',
        questionId: 'Pada akhir pekan, bersama siapa Haruka membuat makan malam?',
        options: [
          '母',
          '父',
          '姉',
          '友達',
        ],
        optionsId: [
          'Ibu',
          'Ayah',
          'Kakak perempuan',
          'Teman',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua tertulis 「週末に、ハルカさんは父といっしょに晩ご飯を作るのが好きです。」 (Haruka suka memasak makan malam bersama ayahnya).',
      },
      {
        questionJp: 'この冬、ハルカさんの家族はどうでしたか。',
        questionId: 'Bagaimana kondisi keluarga Haruka pada musim dingin ini?',
        options: [
          'ハルカさんだけ病院へ行きました',
          '父がかぜをひいて仕事を休みました',
          'だれもかぜをひきませんでした',
          'みんなでお腹が痛くなりました',
        ],
        optionsId: [
          'Hanya Haruka yang pergi ke rumah sakit',
          'Ayah terkena flu dan libur kerja',
          'Tidak ada seorang pun yang terkena flu',
          'Semuanya mengalami sakit perut',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「この良いしゅうかんのおかげで、ハルカさんの家族はこの冬、だれもかぜをひきませんでした。」 (Tidak ada seorang pun di keluarga Haruka yang terkena flu musim dingin ini).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 8: Telinga dan Suara di Konser Musik
  // =========================================================================
  {
    title: 'Telinga dan Suara di Konser Musik',
    titleJp: '音楽と耳の健康',
    paragraphs: [
      {
        jp: 'リクさんは音楽がとても好きです。毎朝と毎晩、電車の中でイヤホンを使って好きな歌を聞きます。電車の音は大きいですから、リクさんはいつも音楽の音を大きくしていました。姉はときどき「音が大きすぎますよ。耳に悪いですよ」と注意しました。でも、リクさんは「だいじょうぶだよ」と言って笑っていました。',
        id: 'Riku sangat menyukai musik. Setiap pagi dan malam, di dalam kereta ia menggunakan earphone untuk mendengarkan lagu kesukaannya. Karena suara kereta keras, Riku selalu membesarkan volume musiknya. Kakak perempuannya kadang-kadang mengingatkan, "Suaranya terlalu keras. Itu tidak baik untuk telinga." Namun, Riku tertawa sambil berkata, "Tidak apa-apa kok."',
      },
      {
        jp: '先週の土曜日、リクさんは姉と駅の近くの大きいコンサートへ行きました。歌手の声はとてもきれいで、音楽もすばらしかったです。会場のみんなは楽しい顔をして、手をたたきました。リクさんは大きいスピーカーのすぐ近くに立っていました。二時間のコンサートはとても楽しかったです。',
        id: 'Sabtu minggu lalu, Riku pergi ke konser besar dekat stasiun bersama kakak perempuannya. Suara penyanyinya sangat indah dan musiknya juga luar biasa. Semua orang di tempat konser menunjukkan wajah gembira dan bertepuk tangan. Riku berdiri tepat di dekat pengeras suara yang besar. Konser selama dua jam itu sangat menyenangkan.',
      },
      {
        jp: 'しかし、コンサートが終わって外へ出たとき、リクさんの耳が少し痛くなりました。姉の小さい声がよく聞こえませんでした。少し頭も痛かったです。家へ帰ってから、リクさんは静かな部屋で音楽を聞かないで耳を休ませました。次の朝は良くなりましたが、それからはイヤホンの音を小さくして聞いています。',
        id: 'Akan tetapi, ketika konser selesai dan keluar gedung, telinga Riku terasa sedikit sakit. Ia tidak bisa mendengar suara pelan kakaknya dengan jelas. Kepalanya juga terasa sedikit sakit. Setelah pulang ke rumah, Riku mengistirahatkan telinganya di kamar yang tenang tanpa mendengarkan musik. Pagi berikutnya sudah membaik, dan sejak saat itu ia mendengarkan earphone dengan suara yang lebih kecil.',
      },
    ],
    questions: [
      {
        questionJp: '電車の中で、リクさんはどうして音楽の音を大きくしていましたか。',
        questionId: 'Di dalam kereta, mengapa Riku membesarkan suara musiknya?',
        options: [
          'イヤホンが古いからです',
          '姉に聞こえるようにするためです',
          '電車の音が大きいからです',
          '耳がもともと悪いからです',
        ],
        optionsId: [
          'Karena earphone-nya sudah tua',
          'Agar bisa terdengar oleh kakaknya',
          'Karena suara kereta keras',
          'Karena telinganya memang sudah bermasalah',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis 「電車の音は大きいですから、リクさんはいつも音楽の音を大きくしていました。」 (Karena suara kereta keras, ia selalu membesarkan volume musiknya).',
      },
      {
        questionJp: 'コンサートのあと、リクさんはどうなりましたか。',
        questionId: 'Setelah konser, apa yang terjadi pada Riku?',
        options: [
          '足が痛くて歩けなくなりました',
          'お腹がすいてすぐ食べました',
          '声がまったく出なくなりました',
          '耳が少し痛くて、小さい声がよく聞こえませんでした',
        ],
        optionsId: [
          'Kakinya sakit hingga tidak bisa berjalan',
          'Perutnya lapar dan langsung makan',
          'Suaranya sama sekali tidak bisa keluar',
          'Telinganya sedikit sakit dan sulit mendengar suara pelan',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「リクさんの耳が少し痛くなりました。姉の小さい声がよく聞こえませんでした。」.',
      },
      {
        questionJp: 'リクさんは家へ帰ってから何をしましたか。',
        questionId: 'Apa yang dilakukan Riku setelah pulang ke rumah?',
        options: [
          'イヤホンでもう一度コンサートの歌を聞きました',
          '静かな部屋で音楽を聞かないで耳を休ませました',
          '夜中に病院へ走って行きました',
          '姉と大きい声で歌を歌いました',
        ],
        optionsId: [
          'Mendengarkan lagi lagu konser memakai earphone',
          'Mengistirahatkan telinga di kamar tenang tanpa musik',
          'Berlari ke rumah sakit di tengah malam',
          'Menyanyi dengan suara keras bersama kakaknya',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga tertulis 「家へ帰ってから、リクさんは静かな部屋で音楽を聞かないで耳を休ませました。」 (Di kamar yang tenang tidak mendengarkan musik dan mengistirahatkan telinga).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 9: Hidung Tersumbat di Musim Semi
  // =========================================================================
  {
    title: 'Hidung Tersumbat di Musim Semi',
    titleJp: '春の風と鼻のなやみ',
    paragraphs: [
      {
        jp: '春はあたたかくて、桜の花がとてもきれいです。公園で散歩する人も多くなります。でも、アオイさんは春の風が強い日があまり好きではありません。風が強い日に外へ出ると、すぐに鼻水が出て、鼻がつまるからです。ときどき目もかゆくなって、顔が少し赤くなります。',
        id: 'Musim semi itu hangat, dan bunga sakura sangat indah. Orang yang berjalan-jalan di taman pun menjadi banyak. Namun, Aoi kurang menyukai hari musim semi yang anginnya kencang. Karena jika keluar rumah pada hari berangin kencang, hidungnya langsung meler dan tersumbat. Terkadang matanya juga menjadi gatal dan wajahnya sedikit memerah.',
      },
      {
        jp: '鼻がつまると、息をするのが少し大変です。アオイさんは口で息をしますから、のどがかわきます。声もいつもと少しちがう声になります。学校の友達に「かぜですか」とよく聞かれます。しかし、かぜではなくて、春の花粉のせいです。',
        id: 'Jika hidung tersumbat, bernapas menjadi sedikit susah. Karena Aoi bernapas lewat mulut, tenggorokannya menjadi kering. Suaranya pun menjadi sedikit berbeda dari biasanya. Ia sering ditanya oleh teman sekolahnya, "Apakah kamu masuk angin?" Namun, itu bukan masuk angin, melainkan karena serbuk sari musim semi.',
      },
      {
        jp: '昨日、アオイさんは病院へ行って、医者に相談しました。やさしい医者は鼻の薬と目の薬を出してくれました。そして、「外へ出るときは、鼻と口をかくすマスクをしてね」と言いました。今日からアオイさんはマスクをして学校へ行っています。家へ帰ったらすぐに顔を洗って、薬を使うようにしています。',
        id: 'Kemarin, Aoi pergi ke rumah sakit dan berkonsultasi dengan dokter. Dokter yang ramah memberinya obat hidung dan obat mata. Lalu dokter berkata, "Saat keluar rumah, pakailah masker yang menutupi hidung dan mulut ya." Mulai hari ini Aoi pergi ke sekolah memakai masker. Begitu pulang ke rumah, ia berusaha segera mencuci wajah dan memakai obatnya.',
      },
    ],
    questions: [
      {
        questionJp: 'アオイさんはどうして春の風が強い日が好きではありませんか。',
        questionId: 'Mengapa Aoi tidak menyukai hari musim semi yang berangin kencang?',
        options: [
          'とても寒いからです',
          '鼻がつまったり、目がかゆくなったりするからです',
          '桜の花がまだ咲かないからです',
          '公園に人が多すぎるからです',
        ],
        optionsId: [
          'Karena sangat dingin',
          'Karena hidungnya tersumbat dan matanya menjadi gatal',
          'Karena bunga sakura belum mekar',
          'Karena terlalu banyak orang di taman',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「風が強い日に外へ出ると、すぐに鼻水が出て、鼻がつまるからです。ときどき目もかゆくなって」.',
      },
      {
        questionJp: 'アオイさんの声が変わるのはどうしてですか。',
        questionId: 'Mengapa suara Aoi berubah?',
        options: [
          '大きい声で歌ったからです',
          '冷たい水を飲みすぎたからです',
          'かぜをひいたからです',
          '花粉で鼻がつまっているからです',
        ],
        optionsId: [
          'Karena bernyanyi dengan suara keras',
          'Karena terlalu banyak minum air dingin',
          'Karena terkena flu/masuk angin',
          'Karena hidungnya tersumbat akibat serbuk sari',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua dijelaskan hidungnya tersumbat sehingga suaranya berubah, dan 「しかし、かぜではなくて、春の花粉のせいです。」 (Bukan flu, melainkan karena serbuk sari musim semi).',
      },
      {
        questionJp: 'アオイさんは昨日、病院で何をもらいましたか。',
        questionId: 'Apa yang didapatkan Aoi kemarin di rumah sakit?',
        options: [
          '鼻の薬と目の薬',
          'お腹の薬と頭の薬',
          '歯の薬とマスク',
          '眼鏡とあたたかいお茶',
        ],
        optionsId: [
          'Obat hidung dan obat mata',
          'Obat perut dan obat kepala',
          'Obat gigi dan masker',
          'Kacamata dan teh hangat',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「やさしい医者は鼻の薬と目の薬を出してくれました。」 (Dokter memberinya obat hidung dan obat mata).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 10: Tidur Cukup untuk Kesehatan Tubuh
  // =========================================================================
  {
    title: 'Tidur Cukup untuk Kesehatan Tubuh',
    titleJp: '体のために早く寝ます',
    paragraphs: [
      {
        jp: '先月、ケンさんは仕事がとてもいそがしかったです。毎晩おそくまで会社で働いていました。家へ帰って寝るのは、いつも一時か二時でした。一日に四時間か五時間しか寝ることができませんでした。ですから、朝起きても頭が重くて、体中が疲れていました。',
        id: 'Bulan lalu, pekerjaan Ken sangat sibuk. Setiap malam ia bekerja di kantor sampai larut. Waktu ia pulang ke rumah dan tidur selalu pukul satu atau dua dini hari. Dalam sehari ia hanya bisa tidur empat atau lima jam. Oleh karena itu, meski sudah bangun pagi pun kepalanya terasa berat dan seluruh tubuhnya lelah.',
      },
      {
        jp: '仕事中も目がとても眠くて、大変でした。その様子を見て、親友のタカシさんがアドバイスをくれました。「夜おそくにコーヒーを飲まないで、あたたかいお風呂に入ったほうがいいよ」と言いました。また、「寝る前にせなかと足を軽く伸ばして、十一時前に寝てみて」とも言いました。ケンさんはタカシさんの話を聞いて、生活を変えることにしました。',
        id: 'Saat bekerja pun matanya sangat mengantuk dan terasa berat. Melihat keadaannya, sahabatnya Takashi memberinya saran. Ia berkata, "Sebaiknya jangan minum kopi larut malam, dan berendamlah di air hangat." Ia juga berkata, "Sebelum tidur, regangkan punggung dan kakimu ringan-ringan, lalu cobalah tidur sebelum jam sebelas." Setelah mendengar perkataan Takashi, Ken memutuskan untuk mengubah gaya hidupnya.',
      },
      {
        jp: 'ケンさんは二週間、その新しい生活を試してみました。夜九時からはコーヒーを飲まないで、あたたかい牛乳を少し飲みました。お風呂のあとでせなかと足をゆっくり伸ばしてから、十時半にベッドに入りました。今は毎朝六時半に元気に起きて、頭も体もとても軽いです。仕事のあとで日本語の勉強も楽しくできるようになりました。',
        id: 'Ken mencoba kehidupan baru itu selama dua minggu. Sejak pukul sembilan malam ia tidak minum kopi, melainkan minum sedikit susu hangat. Setelah mandi ia meregangkan punggung dan kaki perlahan, lalu masuk ke tempat tidur pukul setengah sebelas. Sekarang setiap pagi ia bangun dengan bugar pada pukul setengah tujuh, dan baik kepala maupun tubuhnya terasa sangat ringan. Sepulang kerja pun ia kini bisa belajar bahasa Jepang dengan gembira.',
      },
    ],
    questions: [
      {
        questionJp: '先月、ケンさんは一日に何時間ぐらい寝ていましたか。',
        questionId: 'Bulan lalu, kira-kira berapa jam Ken tidur dalam sehari?',
        options: [
          '八時間ぐらい',
          '七時間ぐらい',
          '二時間ぐらい',
          '四時間か五時間ぐらい',
        ],
        optionsId: [
          'Sekitar delapan jam',
          'Sekitar tujuh jam',
          'Sekitar dua jam',
          'Sekitar empat atau lima jam',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis 「一日に四時間か五時間しか寝ることができませんでした。」 (Dalam sehari ia hanya bisa tidur empat atau lima jam).',
      },
      {
        questionJp: '今、ケンさんは夜九時から何を飲んでいますか。',
        questionId: 'Sekarang, apa yang diminum Ken sejak pukul sembilan malam?',
        options: [
          'あたたかい牛乳',
          '熱いコーヒー',
          '冷たいジュース',
          'ビール',
        ],
        optionsId: [
          'Susu hangat',
          'Kopi panas',
          'Jus dingin',
          'Bir',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「夜九時からはコーヒーを飲まないで、あたたかい牛乳を少し飲みました。」 (Sejak jam 9 malam tidak minum kopi dan minum sedikit susu hangat).',
      },
      {
        questionJp: '新しい生活を始めてから、ケンさんはどうなりましたか。',
        questionId: 'Setelah memulai gaya hidup baru, bagaimana keadaan Ken?',
        options: [
          '仕事中にもっと眠くなりました',
          '毎朝一時まで寝るようになりました',
          '毎朝元気に起きて、仕事のあとで日本語の勉強もできるようになりました',
          'せなかと足がもっと痛くなりました',
        ],
        optionsId: [
          'Menjadi semakin mengantuk saat bekerja',
          'Menjadi tidur sampai jam satu setiap pagi',
          'Bangun bugar setiap pagi dan bisa belajar bahasa Jepang sepulang kerja',
          'Punggung dan kakinya menjadi semakin sakit',
        ],
        answerIdx: 2,
        exp: 'Di akhir paragraf ketiga tertulis 「今は毎朝六時半に元気に起きて、頭も体もとても軽いです。仕事のあとで日本語の勉強も楽しくできるようになりました。」.',
      },
    ],
    level: 'hard',
  },
];
