import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_7_A: QuizReadingRaw[] = [
  // =========================================================================
  // CERITA 1: Rutinitas Pagi: Cuci Muka dan Gosok Gigi
  // =========================================================================
  {
    title: 'Rutinitas Pagi: Cuci Muka dan Gosok Gigi',
    titleJp: '朝のしゅうかん：顔を洗うことと歯をみがくこと',
    paragraphs: [
      {
        jp: 'わたしは毎朝六時半に起きます。起きてすぐ、せんめんじょへ行きます。まず、冷たい水で顔を洗います。顔に冷たい水をつけると、ねむい目がぱっちり開きます。そのあとで、きれいなタオルで顔をふきます。',
        id: 'Saya bangun setiap pagi pukul setengah tujuh. Begitu bangun, saya pergi ke tempat cuci muka. Pertama-tama, saya mencuci muka dengan air dingin. Ketika menyiramkan air dingin ke wajah, mata yang mengantuk terbuka lebar. Setelah itu, saya mengelap wajah dengan handuk bersih.',
      },
      {
        jp: 'それから、朝ご飯を食べます。わたしはいつもパンとたまごと牛乳を食べます。朝ご飯を食べたあとで、かならず歯をみがきます。歯ブラシで上の歯も下の歯もていねいにみがきます。二分ぐらいかけて、口の中をきれいにします。',
        id: 'Kemudian, saya makan sarapan. Saya selalu makan roti, telur, dan susu. Setelah makan sarapan, saya selalu menggosok gigi. Dengan sikat gigi, saya menggosok gigi atas maupun gigi bawah dengan teliti. Saya meluangkan waktu sekitar dua menit untuk membersihkan bagian dalam mulut.',
      },
      {
        jp: '最後に、かがみを見てかみをとかします。かみがきれいになると、とてもいい気持ちになります。それから、服を着がえて家を出ます。毎朝このしゅうかんを続けているので、一日を元気に始めることができます。これからも毎日続けたいです。',
        id: 'Terakhir, saya melihat cermin dan menyisir rambut. Ketika rambut sudah rapi, perasaan menjadi sangat menyenangkan. Setelah itu, saya berganti pakaian dan keluar rumah. Karena terus menjalankan kebiasaan ini setiap pagi, saya bisa memulai hari dengan bersemangat. Mulai sekarang pun saya ingin melanjutkannya setiap hari.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」は起きてすぐ、まず何をしますか。',
        questionId: 'Setelah bangun tidur, apa yang pertama kali dilakukan "saya"?',
        options: [
          '朝ご飯を食べます',
          '冷たい水で顔を洗います',
          'かがみを見てかみをとかします',
          '服を着がえます',
        ],
        optionsId: [
          'Makan sarapan',
          'Mencuci muka dengan air dingin',
          'Melihat cermin dan menyisir rambut',
          'Berganti pakaian',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「起きてすぐ、せんめんじょへ行きます。まず、冷たい水で顔を洗います。」 (Begitu bangun pergi ke tempat cuci muka, pertama-tama mencuci muka dengan air dingin).',
      },
      {
        questionJp: '「わたし」はいつ歯をみがきますか。',
        questionId: 'Kapan "saya" menggosok gigi?',
        options: [
          '顔を洗うまえ',
          '朝ご飯を食べるまえ',
          '朝ご飯を食べたあと',
          '家を出るすぐまえ',
        ],
        optionsId: [
          'Sebelum mencuci muka',
          'Sebelum makan sarapan',
          'Setelah makan sarapan',
          'Tepat sebelum keluar rumah',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan 「朝ご飯を食べたあとで、かならず歯をみがきます。」 (Setelah makan sarapan, selalu menggosok gigi).',
      },
      {
        questionJp: '「わたし」はどうして一日を元気に始めることができますか。',
        questionId: 'Mengapa "saya" bisa memulai hari dengan bersemangat?',
        options: [
          '毎朝このしゅうかんを続けているから',
          '毎日八時まで寝ているから',
          '朝ご飯をたくさん食べるから',
          '毎朝公園を走っているから',
        ],
        optionsId: [
          'Karena terus menjalankan kebiasaan ini setiap pagi',
          'Karena tidur sampai pukul delapan setiap hari',
          'Karena makan sarapan sangat banyak',
          'Karena berlari di taman setiap pagi',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「毎朝このしゅうかんを続けているので、一日を元気に始めることができます。」 (Karena terus menjalankan kebiasaan ini setiap pagi, bisa memulai hari dengan bersemangat).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 2: Masuk Angin di Musim Hujan
  // =========================================================================
  {
    title: 'Masuk Angin di Musim Hujan',
    titleJp: '雨の季節のかぜ',
    paragraphs: [
      {
        jp: 'きのうの夕方、学校から帰るとき、急に強い雨がふりました。わたしはかさをもっていませんでした。家まで走って帰ったので、服もかみもぬれてしまいました。夜になってから、少しさむくなりました。のどもすこし痛くなりました。',
        id: 'Kemarin sore, ketika pulang dari sekolah, tiba-tiba turun hujan deras. Saya tidak membawa payung. Karena pulang berlari sampai rumah, pakaian dan rambut saya menjadi basah. Setelah malam tiba, saya merasa agak kedinginan. Tenggorokan saya juga terasa sedikit sakit.',
      },
      {
        jp: 'けさ起きると、はな水が出て、頭も少し重かったです。熱をはかると、三十七度五分ありました。わたしはかぜをひいてしまったと思いました。それで、学校に電話をして休みました。母があたたかいおかゆを作ってくれました。',
        id: 'Ketika bangun pagi ini, hidung saya meler dan kepala juga terasa agak berat. Saat mengukur suhu tubuh, demam saya 37,5 derajat. Saya pikir saya sudah terkena flu. Oleh karena itu, saya menelepon sekolah dan izin libur. Ibu membuatkan bubur hangat untuk saya.',
      },
      {
        jp: 'おかゆを食べたあとで、かぜの薬を飲みました。そして、あたたかい水をたくさん飲んで、ベッドでゆっくり休みました。午後になると、熱は少し下がりました。あしたは元気になって、学校へ行きたいです。これからは、天気予報を見てかならずかさをもちます。',
        id: 'Setelah makan bubur, saya minum obat flu. Lalu, saya minum banyak air hangat dan beristirahat dengan tenang di tempat tidur. Menjelang sore, demam saya agak turun. Besok saya ingin sembuh dan pergi ke sekolah. Mulai sekarang, saya akan melihat prakiraan cuaca dan selalu membawa payung.',
      },
    ],
    questions: [
      {
        questionJp: 'きのうの夕方、どうして服とかみがぬれてしまいましたか。',
        questionId: 'Kemarin sore, mengapa pakaian dan rambut menjadi basah?',
        options: [
          'シャワーをあびたから',
          'プールで泳いだから',
          'かさがこわれていたから',
          'かさをもっていなくて、雨の中を走ったから',
        ],
        optionsId: [
          'Karena mandi pancuran',
          'Karena berenang di kolam renang',
          'Karena payungnya rusak',
          'Karena tidak membawa payung dan berlari di tengah hujan',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis 「わたしはかさをもっていませんでした。家まで走って帰ったので、服もかみもぬれてしまいました。」 (Tidak membawa payung dan pulang berlari di tengah hujan).',
      },
      {
        questionJp: 'けさ、「わたし」の熱はどのぐらいありましたか。',
        questionId: 'Pagi ini, berapa suhu demam "saya"?',
        options: [
          '三十七度五分',
          '三十六度五分',
          '三十八度五分',
          '三十九度',
        ],
        optionsId: [
          '37,5 derajat',
          '36,5 derajat',
          '38,5 derajat',
          '39 derajat',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan 「熱をはかると、三十七度五分ありました。」 (Saat mengukur suhu tubuh, ada 37,5 derajat).',
      },
      {
        questionJp: '「わたし」はおかゆを食べたあと、何をしましたか。',
        questionId: 'Apa yang dilakukan "saya" setelah makan bubur?',
        options: [
          '学校へ行きました',
          '病院へ行きました',
          '薬とあたたかい水を飲んで、ベッドで休みました',
          '天気予報を見て買い物へ行きました',
        ],
        optionsId: [
          'Pergi ke sekolah',
          'Pergi ke rumah sakit',
          'Minum obat dan air hangat, lalu beristirahat di tempat tidur',
          'Melihat prakiraan cuaca lalu pergi berbelanja',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「おかゆを食べたあとで、かぜの薬を飲みました。そして、あたたかい水をたくさん飲んで、ベッドでゆっくり休みました。」 (Minum obat flu, banyak air hangat, dan beristirahat di tempat tidur).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 3: Berjalan Kaki ke Stasiun Setiap Hari
  // =========================================================================
  {
    title: 'Berjalan Kaki ke Stasiun Setiap Hari',
    titleJp: '毎日駅まで歩くこと',
    paragraphs: [
      {
        jp: 'わたしの家から駅まで、バスで十分かかります。先月まで、わたしは毎日バスで駅へ行っていました。でも、毎日会社のいすに座っているので、あまり運動をしていませんでした。少し歩いただけで、足がつかれるようになりました。それで、今月から駅まで歩くことにしました。',
        id: 'Dari rumah saya ke stasiun membutuhkan waktu sepuluh menit dengan bus. Sampai bulan lalu, saya pergi ke stasiun dengan bus setiap hari. Namun, karena setiap hari duduk di kursi kantor, saya jarang berolahraga. Baru berjalan sebentar saja, kaki saya sudah terasa lelah. Oleh karena itu, mulai bulan ini saya memutuskan untuk berjalan kaki ke stasiun.',
      },
      {
        jp: '家から駅まで歩くと、二十五分かかります。だから、いつもより十五分早く家を出ます。朝はすずしくて、道の花や木を見るのが楽しいです。歩きやすい白いぐつをはいているので、足は痛くなりません。駅に着くころには、体がぽかぽかあたたかくなります。',
        id: 'Jika berjalan kaki dari rumah ke stasiun, butuh waktu dua puluh lima menit. Karena itu, saya keluar rumah lima belas menit lebih awal dari biasanya. Pagi hari terasa sejuk, dan melihat bunga serta pohon di jalan sangat menyenangkan. Karena memakai sepatu putih yang nyaman untuk berjalan, kaki saya tidak sakit. Saat tiba di stasiun, tubuh saya menjadi hangat.',
      },
      {
        jp: '毎日歩くようになってから、もう三週間になります。さいきんは足が強くなって、かいだんを上るのも楽になりました。夜もよく眠れるようになりました。雨の日だけバスに乗りますが、晴れの日はかならず歩きます。これからも健康のために続けたいです。',
        id: 'Sudah tiga minggu sejak saya mulai berjalan kaki setiap hari. Akhir-akhir ini kaki saya menjadi kuat, dan naik tangga pun menjadi terasa ringan. Di malam hari saya juga bisa tidur dengan nyenyak. Hanya pada hari hujan saya naik bus, tetapi pada hari cerah saya pasti berjalan kaki. Mulai sekarang pun saya ingin melanjutkannya demi kesehatan.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はどうして駅まで歩くことにしましたか。',
        questionId: 'Mengapa "saya" memutuskan untuk berjalan kaki ke stasiun?',
        options: [
          'バスの時間がおそいから',
          '駅が家のすぐ近くにあるから',
          'あまり運動をしていなくて、足がつかれやすくなったから',
          '新しい白いぐつを買ったから',
        ],
        optionsId: [
          'Karena jadwal bus lambat',
          'Karena stasiun berada tepat di dekat rumah',
          'Karena jarang berolahraga dan kaki menjadi mudah lelah',
          'Karena membeli sepatu putih baru',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis 「あまり運動をしていませんでした。少し歩いただけで、足がつかれるようになりました。それで、今月から駅まで歩くことにしました。」 (Jarang berolahraga dan kaki mudah lelah).',
      },
      {
        questionJp: '家から駅まで歩いてどのぐらいかかりますか。',
        questionId: 'Berapa lama waktu yang dibutuhkan untuk berjalan kaki dari rumah ke stasiun?',
        options: [
          '十分',
          '二十五分',
          '十五分',
          '三十分',
        ],
        optionsId: [
          'Sepuluh menit',
          'Dua puluh lima menit',
          'Lima belas menit',
          'Tiga puluh menit',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan 「家から駅まで歩くと、二十五分かかります。」 (Berjalan kaki dari rumah ke stasiun memakan waktu dua puluh lima menit).',
      },
      {
        questionJp: '「わたし」は雨の日、どうやって駅へ行きますか。',
        questionId: 'Pada hari hujan, bagaimana "saya" pergi ke stasiun?',
        options: [
          'かさをさして歩きます',
          '自転車で行きます',
          'タクシーで行きます',
          'バスに乗ります',
        ],
        optionsId: [
          'Berjalan kaki sambil memakai payung',
          'Pergi dengan sepeda',
          'Pergi dengan taksi',
          'Naik bus',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「雨の日だけバスに乗りますが、晴れの日はかならず歩きます。」 (Hanya pada hari hujan naik bus).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 4: Berenang di Kolam Renang Kota
  // =========================================================================
  {
    title: 'Berenang di Kolam Renang Kota',
    titleJp: '市のプールで泳ぐこと',
    paragraphs: [
      {
        jp: 'わたしは泳ぐことが大好きです。毎週土曜日の午後、家の近くにある市のプールへ行きます。プールへ行くときは、水着とタオルとゴーグルをもっていきます。市のプールは広くて、水がいつもきれいです。子どもからお年よりまで、いろいろな人が来ています。',
        id: 'Saya sangat suka berenang. Setiap hari Sabtu sore, saya pergi ke kolam renang kota yang ada di dekat rumah. Ketika pergi ke kolam renang, saya membawa baju renang, handuk, dan kacamata renang. Kolam renang kota itu luas dan airnya selalu bersih. Mulai dari anak-anak hingga orang lanjut usia, berbagai macam orang datang ke sana.',
      },
      {
        jp: 'プールに入るまえに、まずシャワーをあびます。それから、手と足をよく動かしてじゅんび運動をします。じゅんび運動が終わったら、ゆっくり泳ぎ始めます。わたしはいつも三十分で五百メートルぐらい泳ぎます。つかれたときは、プールのそばで少し休みます。',
        id: 'Sebelum masuk ke kolam renang, pertama-tama saya mandi pancuran. Setelah itu, saya menggerakkan tangan dan kaki dengan baik untuk pemanasan. Setelah pemanasan selesai, saya mulai berenang perlahan. Saya biasanya berenang sekitar lima ratus meter dalam tiga puluh menit. Saat lelah, saya beristirahat sebentar di pinggir kolam.',
      },
      {
        jp: '泳ぎ終わったら、もういちどあたたかいシャワーをあびます。耳に入った水をきれいにとって、かみをかわかします。水泳のあとは、おなかがとてもすきます。だから、家に帰るまえに駅前の店でジュースを飲みます。泳いだ日の夜は、体が軽くてとても気持ちがいいです。',
        id: 'Setelah selesai berenang, saya mandi pancuran air hangat sekali lagi. Saya membersihkan air yang masuk ke telinga dan mengeringkan rambut. Setelah berenang, perut terasa sangat lapar. Karena itu, sebelum pulang ke rumah saya minum jus di toko depan stasiun. Malam hari setelah berenang, tubuh terasa ringan dan sangat nyaman.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はいつ市のプールへ行きますか。',
        questionId: 'Kapan "saya" pergi ke kolam renang kota?',
        options: [
          '毎週土曜日の午後',
          '毎週土曜日の朝',
          '毎日曜日の午後',
          '毎週金曜日の夜',
        ],
        optionsId: [
          'Setiap hari Sabtu sore',
          'Setiap hari Sabtu pagi',
          'Setiap hari Minggu sore',
          'Setiap hari Jumat malam',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「毎週土曜日の午後、家の近くにある市のプールへ行きます。」 (Setiap hari Sabtu sore pergi ke kolam renang kota).',
      },
      {
        questionJp: '「わたし」はいつも三十分でどのぐらい泳ぎますか。',
        questionId: 'Biasanya berapa jauh "saya" berenang dalam tiga puluh menit?',
        options: [
          '百メートルぐらい',
          '二百メートルぐらい',
          '三百メートルぐらい',
          '五百メートルぐらい',
        ],
        optionsId: [
          'Sekitar seratus meter',
          'Sekitar dua ratus meter',
          'Sekitar tiga ratus meter',
          'Sekitar lima ratus meter',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua disebutkan 「わたしはいつも三十分で五百メートルぐらい泳ぎます。」 (Biasanya berenang sekitar lima ratus meter dalam tiga puluh menit).',
      },
      {
        questionJp: '「わたし」は泳ぎ終わったあと、家に帰るまえに何をしますか。',
        questionId: 'Setelah selesai berenang, apa yang dilakukan "saya" sebelum pulang ke rumah?',
        options: [
          'プールのそばでご飯を食べます',
          '駅前の店でジュースを飲みます',
          '友だちと公園へ行きます',
          'スーパーで水着を買います',
        ],
        optionsId: [
          'Makan nasi di pinggir kolam renang',
          'Minum jus di toko depan stasiun',
          'Pergi ke taman bersama teman',
          'Membeli baju renang di supermarket',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga tertulis 「だから、家に帰るまえに駅前の店でジュースを飲みます。」 (Sebelum pulang ke rumah, minum jus di toko depan stasiun).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 5: Sakit Perut Setelah Makan Terlalu Banyak
  // =========================================================================
  {
    title: 'Sakit Perut Setelah Makan Terlalu Banyak',
    titleJp: '食べすぎたあとの腹痛',
    paragraphs: [
      {
        jp: 'きのうの夜、友だちの家でたんじょうびパーティーがありました。テーブルの上には、からいカレーやピザやケーキがたくさんありました。どれもとてもおいしかったので、わたしはたくさん食べました。そのあとで、冷たいアイスクリームも二つ食べました。おなかがいっぱいになりました。',
        id: 'Tadi malam ada pesta ulang tahun di rumah teman. Di atas meja ada banyak kari pedas, pizza, dan kue. Karena semuanya sangat enak, saya makan banyak sekali. Setelah itu, saya juga makan dua es krim dingin. Perut saya menjadi sangat kenyang.',
      },
      {
        jp: '十時ごろ家に帰ってから、急におなかが痛くなりました。トイレに何度も行きました。顔の色も少し白くなっていました。父がしんぱいして、「からいものと冷たいものを食べすぎたね」と言いました。わたしは少しはんせいしました。',
        id: 'Setelah pulang ke rumah sekitar pukul sepuluh, tiba-tiba perut saya terasa sakit. Saya pergi ke toilet berkali-kali. Warna wajah saya juga menjadi agak pucat. Ayah merasa khawatir dan berkata, "Kamu terlalu banyak makan makanan pedas dan dingin, ya." Saya merasa agak menyesal.',
      },
      {
        jp: '母が胃腸薬とあたたかいお湯をもってきてくれました。わたしは薬を飲んで、おなかをあたためて寝ました。けさ起きたら、おなかの痛みはすっかりなくなっていました。でも、けさはまだおなかが弱いので、やわらかいパンとスープだけ食べました。これからは、おいしいものも食べすぎないように気をつけます。',
        id: 'Ibu membawakan obat perut dan air hangat untuk saya. Saya minum obat, menghangatkan perut, lalu tidur. Ketika bangun pagi ini, sakit perut saya sudah hilang sama sekali. Namun, karena pagi ini perut masih agak lemah, saya hanya makan roti lembut dan sup. Mulai sekarang, saya akan berhati-hati agar tidak makan terlalu banyak meskipun makanannya enak.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はパーティーでアイスクリームをいくつ食べましたか。',
        questionId: 'Berapa banyak es krim yang dimakan "saya" di pesta?',
        options: [
          '一つ',
          '二つ',
          '三つ',
          '食べませんでした',
        ],
        optionsId: [
          'Satu',
          'Dua',
          'Tiga',
          'Tidak makan',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「そのあとで、冷たいアイスクリームも二つ食べました。」 (Setelah itu, makan dua es krim dingin juga).',
      },
      {
        questionJp: '家に帰ってから、「わたし」はどうなりましたか。',
        questionId: 'Setelah pulang ke rumah, apa yang terjadi pada "saya"?',
        options: [
          'おなかが痛くなって、トイレに何度も行きました',
          '頭が痛くなって、熱が出ました',
          '歯が痛くなって、眠れませんでした',
          'のどが痛くなって、せきが出ました',
        ],
        optionsId: [
          'Perut terasa sakit dan pergi ke toilet berkali-kali',
          'Kepala terasa sakit dan demam',
          'Gigi terasa sakit dan tidak bisa tidur',
          'Tenggorokan terasa sakit dan batuk',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan 「十時ごろ家に帰ってから、急におなかが痛くなりました。トイレに何度も行きました。」 (Perut tiba-tiba sakit dan pergi ke toilet berkali-kali).',
      },
      {
        questionJp: 'けさ、「わたし」は何を食べましたか。',
        questionId: 'Pagi ini, apa yang dimakan "saya"?',
        options: [
          'からいカレーとピザ',
          'ケーキとアイスクリーム',
          'やわらかいパンとスープ',
          '何も食べませんでした',
        ],
        optionsId: [
          'Kari pedas dan pizza',
          'Kue dan es krim',
          'Roti lembut dan sup',
          'Tidak makan apa-apa',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「けさはまだおなかが弱いので、やわらかいパンとスープだけ食べました。」 (Hanya makan roti lembut dan sup).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 6: Pesan dari Ibu tentang Kesehatan
  // =========================================================================
  {
    title: 'Pesan dari Ibu tentang Kesehatan',
    titleJp: '母からの健康についてのメッセージ',
    paragraphs: [
      {
        jp: 'わたしは今、東京で一人ぐらしをしています。けさ、いなかのお母さんからスマホにメッセージが来ました。「元気ですか。さいきん朝と夜がずいぶん寒くなりましたね。外へ出るときは、かならずあたたかい上着を着てくださいね」と書いてありました。わたしはそのメッセージを読んで、うれしくなりました。',
        id: 'Sekarang saya tinggal sendirian di Tokyo. Pagi ini, ada pesan masuk ke ponsel dari ibu di kampung halaman. Di situ tertulis, "Apa kabar? Akhir-akhir ini pagi dan malam sudah menjadi cukup dingin, ya. Saat keluar rumah, pastikan selalu memakai jaket hangat, ya." Saya merasa senang membaca pesan itu.',
      },
      {
        jp: 'メッセージには、まだ続きがありました。「家へ帰ったら、すぐせっけんで手を洗って、うがいをしてください。毎日コンビニのおべんとうばかり食べないで、野菜もたくさん食べてください。夜おそくまで起きていないで、十一時ごろには寝てくださいね」と書いてありました。お母さんはいつもわたしの体をしんぱいしてくれます。',
        id: 'Pesan itu masih ada lanjutannya. Tertulis, "Setelah pulang ke rumah, segera cuci tangan dengan sabun dan berkumurlah. Jangan hanya makan bekal minimarket setiap hari, makanlah banyak sayuran juga. Jangan begadang sampai larut malam, tidurlah sekitar pukul sebelas, ya." Ibu selalu mengkhawatirkan kesehatan tubuh saya.',
      },
      {
        jp: 'わたしはすぐにお母さんにへんじを書きました。「お母さん、ありがとう。とても元気ですよ。きょうは帰りにスーパーで野菜を買って、あたたかいスープを作ります。手洗いとうがいも毎日していますから、安心してください」と送りました。今度の日曜日に、お母さんに電話をしようと思います。',
        id: 'Saya segera menulis balasan kepada ibu. Saya mengirim, "Ibu, terima kasih. Saya sangat sehat, kok. Hari ini sepulang kerja saya akan membeli sayuran di supermarket dan membuat sup hangat. Saya juga cuci tangan dan berkumur setiap hari, jadi tenang saja." Hari Minggu nanti, saya berencana menelepon ibu.',
      },
    ],
    questions: [
      {
        questionJp: 'お母さんは、外へ出るとき何をするように言っていますか。',
        questionId: 'Apa yang disarankan ibu untuk dilakukan saat keluar rumah?',
        options: [
          'かさをもつこと',
          'ぼうしをかぶること',
          'マスクをすること',
          'あたたかい上着を着ること',
        ],
        optionsId: [
          'Membawa payung',
          'Memakai topi',
          'Memakai masker',
          'Memakai jaket hangat',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis 「外へ出るときは、かならずあたたかい上着を着てくださいね」 (Saat keluar rumah, pastikan selalu memakai jaket hangat).',
      },
      {
        questionJp: 'お母さんは、何時ごろに寝るように言っていますか。',
        questionId: 'Sekitar pukul berapa ibu menyarankan untuk tidur?',
        options: [
          '九時ごろ',
          '十時ごろ',
          '十一時ごろ',
          '十二時ごろ',
        ],
        optionsId: [
          'Sekitar pukul sembilan',
          'Sekitar pukul sepuluh',
          'Sekitar pukul sebelas',
          'Sekitar pukul dua belas',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan 「夜おそくまで起きていないで、十一時ごろには寝てくださいね」 (Tidurlah sekitar pukul sebelas).',
      },
      {
        questionJp: '「わたし」はきょう、帰りに何をするつもりですか。',
        questionId: 'Hari ini sepulang beraktivitas, apa yang rencananya akan dilakukan "saya"?',
        options: [
          'スーパーで野菜を買って、スープを作ります',
          'コンビニでおべんとうを買います',
          'お母さんに電話をかけます',
          '病院へ行って薬をもらいます',
        ],
        optionsId: [
          'Membeli sayuran di supermarket dan membuat sup',
          'Membeli bekal di minimarket',
          'Menelepon ibu',
          'Pergi ke rumah sakit untuk mengambil obat',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「きょうは帰りにスーパーで野菜を買って、あたたかいスープを作ります。」 (Sepulang kerja membeli sayuran di supermarket dan membuat sup hangat).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 7: Mandi Air Hangat di Malam Hari
  // =========================================================================
  {
    title: 'Mandi Air Hangat di Malam Hari',
    titleJp: '夜のお風呂の時間',
    paragraphs: [
      {
        jp: 'わたしは毎日夜九時ごろにお風呂に入ります。日本の生活に慣れてから、シャワーだけではなく、お湯に入るのが大好きになりました。まず、お風呂のまえにコップ一杯の水を飲みます。それから、体とかみをせっけんとシャンプーできれいに洗います。あせや汚れが落ちると、さっぱりします。',
        id: 'Setiap malam sekitar pukul sembilan saya mandi. Sejak terbiasa dengan kehidupan di Jepang, saya menjadi sangat suka berendam air hangat, bukan hanya mandi pancuran. Pertama-tama, sebelum mandi saya minum segelas air. Setelah itu, saya mencuci tubuh dan rambut sampai bersih dengan sabun dan sampo. Ketika keringat dan kotoran hilang, rasanya sangat segar.',
      },
      {
        jp: '体を洗ったあとで、あたたかいお湯にゆっくり入ります。お湯の温度は四十度ぐらいがいちばん好きです。十五分ぐらいお湯に入っていると、つかれた肩や足がとても楽になります。ときどき、いいにおいの入浴剤を入れます。目を閉じて深呼吸すると、一日のつかれが消えていきます。',
        id: 'Setelah mencuci badan, saya berendam perlahan di air hangat. Saya paling suka suhu air sekitar empat puluh derajat. Ketika berendam sekitar lima belas menit, bahu dan kaki yang lelah menjadi sangat lega. Kadang-kadang, saya memasukkan garam mandi yang harum. Ketika memejamkan mata dan menarik napas dalam-dalam, rasa lelah seharian pun menghilang.',
      },
      {
        jp: 'お風呂から出たら、すぐにかみをドライヤーでかわかします。かみがぬれたまま寝ると、かぜをひきやすいからです。そのあと、冷たいお茶か水を飲みます。体がよくあたたまった日は、ベッドに入るとすぐ眠ることができます。わたしにとって、夜のお風呂はいちばん大切な時間です。',
        id: 'Setelah keluar dari kamar mandi, saya segera mengeringkan rambut dengan pengering rambut. Itu karena jika tidur dengan rambut masih basah, kita mudah terkena flu. Setelah itu, saya minum teh dingin atau air. Pada hari ketika tubuh hangat dengan baik, begitu masuk ke tempat tidur saya langsung bisa tertidur. Bagi saya, waktu mandi malam adalah waktu yang paling berharga.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はお風呂に入るまえに、何をしますか。',
        questionId: 'Apa yang dilakukan "saya" sebelum masuk ke kamar mandi?',
        options: [
          'コップ一杯の水を飲みます',
          '冷たいお茶を飲みます',
          'ドライヤーをじゅんびします',
          'お湯の温度を五十度にします',
        ],
        optionsId: [
          'Minum segelas air',
          'Minum teh dingin',
          'Menyiapkan pengering rambut',
          'Mengatur suhu air ke lima puluh derajat',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「まず、お風呂のまえにコップ一杯の水を飲みます。」 (Pertama-tama, sebelum mandi minum segelas air).',
      },
      {
        questionJp: '「わたし」はどのぐらいの時間、あたたかいお湯に入っていますか。',
        questionId: 'Berapa lama "saya" berendam di air hangat?',
        options: [
          '五分ぐらい',
          '十五分ぐらい',
          '四十分ぐらい',
          '一時間ぐらい',
        ],
        optionsId: [
          'Sekitar lima menit',
          'Sekitar lima belas menit',
          'Sekitar empat puluh menit',
          'Sekitar satu jam',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan 「十五分ぐらいお湯に入っていると、つかれた肩や足がとても楽になります。」 (Berendam sekitar lima belas menit).',
      },
      {
        questionJp: 'どうしてすぐにかみをかわかしますか。',
        questionId: 'Mengapa langsung mengeringkan rambut?',
        options: [
          'かみが長いから',
          'すぐに出かけるから',
          'ドライヤーを使うのが好きだから',
          'ぬれたまま寝ると、かぜをひきやすいから',
        ],
        optionsId: [
          'Karena rambutnya panjang',
          'Karena akan segera pergi keluar',
          'Karena suka memakai pengering rambut',
          'Karena jika tidur dengan rambut basah, mudah terkena flu',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「かみがぬれたまま寝ると、かぜをひきやすいからです。」 (Karena jika tidur dengan rambut masih basah, mudah terkena flu).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 8: Sakit Kepala Karena Kurang Tidur
  // =========================================================================
  {
    title: 'Sakit Kepala Karena Kurang Tidur',
    titleJp: 'ねぶそくの頭痛',
    paragraphs: [
      {
        jp: 'きのうの夜、わたしはあたらしいゲームをしていました。とてもおもしろかったので、気がついたら夜中の二時になっていました。けさ七時に起きましたが、五時間しか寝ていません。起きたときから、目がとてもつかれていて、頭がずきずき痛みました。ねぶそくのせいだと思います。',
        id: 'Tadi malam saya sedang bermain gim baru. Karena sangat seru, tanpa sadar waktu sudah menunjukkan pukul dua dini hari. Pagi ini saya bangun pukul tujuh, tetapi saya hanya tidur lima jam. Sejak bangun tidur, mata saya sangat lelah dan kepala saya berdenyut sakit. Saya rasa itu karena kurang tidur.',
      },
      {
        jp: '午前中は大学のじゅぎょうがありました。でも、頭が痛かったので、先生の話がよくわかりませんでした。ノートをとるのもたいへんでした。となりの友だちが「顔色が悪いよ。だいじょうぶ？」と聞いてくれました。わたしは「きのうおそくまで起きていたんだ」と答えました。',
        id: 'Pada pagi hari ada kuliah di universitas. Namun, karena kepala sakit, saya tidak terlalu paham penjelasan dosen. Mencatat pun terasa berat. Teman di sebelah saya bertanya, "Wajahmu pucat, lho. Kamu tidak apa-apa?" Saya menjawab, "Kemarin aku begadang sampai larut."',
      },
      {
        jp: 'じゅぎょうが終わってから、わたしはすぐアパートへ帰りました。あたたかいタオルを目にのせて、一時間ぐらい昼寝をしました。起きたら、頭の痛みはずいぶん楽になっていました。もうゲームは一時間だけにしようと思いました。今夜は十時半にベッドに入って、ゆっくり寝ます。',
        id: 'Setelah kuliah selesai, saya langsung pulang ke apartemen. Saya meletakkan handuk hangat di atas mata dan tidur siang sekitar satu jam. Ketika bangun, sakit kepala saya sudah jauh lebih lega. Saya memutuskan untuk bermain gim satu jam saja. Malam ini saya akan masuk ke tempat tidur pukul setengah sebelas dan tidur nyenyak.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はきのうの夜、何時間寝ましたか。',
        questionId: 'Tadi malam, berapa jam "saya" tidur?',
        options: [
          '二時間',
          '七時間',
          '五時間',
          '十時間',
        ],
        optionsId: [
          'Dua jam',
          'Tujuh jam',
          'Lima jam',
          'Sepuluh jam',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis 「けさ七時に起きましたが、五時間しか寝ていません。」 (Hanya tidur lima jam).',
      },
      {
        questionJp: 'となりの友だちは、どうして「だいじょうぶ？」と聞きましたか。',
        questionId: 'Mengapa teman di sebelah bertanya "Kamu tidak apa-apa?"?',
        options: [
          '「わたし」がせきをしていたから',
          '「わたし」がじゅぎょうに遅れたから',
          '「わたし」がノートを忘れたから',
          '「わたし」の顔色が悪かったから',
        ],
        optionsId: [
          'Karena "saya" sedang batuk',
          'Karena "saya" terlambat masuk kuliah',
          'Karena "saya" lupa membawa buku catatan',
          'Karena wajah "saya" tampak pucat',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua disebutkan 「となりの友だちが『顔色が悪いよ。だいじょうぶ？』と聞いてくれました。」 (Karena wajahnya tampak pucat).',
      },
      {
        questionJp: 'アパートへ帰ってから、「わたし」は何をしましたか。',
        questionId: 'Setelah pulang ke apartemen, apa yang dilakukan "saya"?',
        options: [
          'また一時間ゲームをしました',
          'あたたかいタオルを目にのせて、昼寝をしました',
          '病院へ行って薬をもらいました',
          '冷たいシャワーをあびました',
        ],
        optionsId: [
          'Bermain gim lagi selama satu jam',
          'Meletakkan handuk hangat di mata dan tidur siang',
          'Pergi ke rumah sakit untuk mengambil obat',
          'Mandi pancuran air dingin',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga tertulis 「あたたかいタオルを目にのせて、一時間ぐらい昼寝をしました。」 (Meletakkan handuk hangat di atas mata dan tidur siang sekitar satu jam).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 9: Pergi ke Rumah Sakit Bersama Kakak
  // =========================================================================
  {
    title: 'Pergi ke Rumah Sakit Bersama Kakak',
    titleJp: '兄といっしょに病院へ行った日',
    paragraphs: [
      {
        jp: '先週の水曜日、わたしは朝から体のちょうしがよくありませんでした。頭が痛くて、せきもたくさん出ました。体温計で熱をはかると、三十八度五分もありました。一人で歩くのがつらかったので、兄にたのんで病院へ連れていってもらいました。兄は車で近くの病院へ送ってくれました。',
        id: 'Rabu minggu lalu, kondisi tubuh saya tidak enak sejak pagi. Kepala saya sakit dan saya juga banyak batuk. Ketika mengukur suhu dengan termometer, demam saya mencapai 38,5 derajat. Karena berat untuk berjalan sendiri, saya meminta kakak laki-laki mengantar saya ke rumah sakit. Kakak mengantar saya ke rumah sakit terdekat dengan mobil.',
      },
      {
        jp: '病院には人が五人ぐらい待っていました。わたしたちは十五分ぐらい待ってから、診察室に入りました。お医者さんはわたしののどを見て、胸の音も聞きました。そして、「かぜですね。薬を出しますから、三日間ゆっくり休んでください」と言いました。やさしいお医者さんで安心しました。',
        id: 'Di rumah sakit ada sekitar lima orang yang sedang menunggu. Kami menunggu sekitar lima belas menit lalu masuk ke ruang periksa. Dokter memeriksa tenggorokan saya dan juga mendengarkan suara dada saya. Lalu beliau berkata, "Ini flu, ya. Saya berikan obat, jadi silakan beristirahat tenang selama tiga hari." Karena dokternya ramah, saya merasa lega.',
      },
      {
        jp: '病院のとなりの薬局で、飲み薬をもらいました。薬局の人は「この薬は朝と昼と夜、ご飯のあとに飲んでください」と教えてくれました。家に帰ると、兄があたたかいうどんを作ってくれました。薬を飲んでよく寝たので、土曜日にはすっかり元気になりました。兄にとても感謝しています。',
        id: 'Di apotek sebelah rumah sakit, saya mengambil obat minum. Petugas apotek menjelaskan, "Obat ini diminum pagi, siang, dan malam setelah makan, ya." Ketika pulang ke rumah, kakak membuatkan udon hangat untuk saya. Karena minum obat dan tidur nyenyak, pada hari Sabtu saya sudah sembuh total. Saya sangat berterima kasih kepada kakak.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はどうやって病院へ行きましたか。',
        questionId: 'Bagaimana cara "saya" pergi ke rumah sakit?',
        options: [
          '一人で歩いて行きました',
          '兄の車で行きました',
          'バスで行きました',
          'タクシーで行きました',
        ],
        optionsId: [
          'Berjalan kaki sendirian',
          'Pergi dengan mobil kakak laki-laki',
          'Pergi dengan bus',
          'Pergi dengan taksi',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「兄は車で近くの病院へ送ってくれました。」 (Kakak laki-laki mengantar ke rumah sakit terdekat dengan mobil).',
      },
      {
        questionJp: 'お医者さんは何日間休むように言いましたか。',
        questionId: 'Berapa hari dokter menyarankan untuk beristirahat?',
        options: [
          '一日',
          '二日間',
          '三日間',
          '一週間',
        ],
        optionsId: [
          'Satu hari',
          'Dua hari',
          'Tiga hari',
          'Satu minggu',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan 「薬を出しますから、三日間ゆっくり休んでください」 (Silakan beristirahat tenang selama tiga hari).',
      },
      {
        questionJp: '薬はいつ飲みますか。',
        questionId: 'Kapan obatnya harus diminum?',
        options: [
          '朝と夜、ご飯のまえ',
          '朝と夜、寝るまえ',
          '朝と昼と夜、ご飯のまえ',
          '朝と昼と夜、ご飯のあと',
        ],
        optionsId: [
          'Pagi dan malam, sebelum makan',
          'Pagi dan malam, sebelum tidur',
          'Pagi, siang, dan malam, sebelum makan',
          'Pagi, siang, dan malam, setelah makan',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「この薬は朝と昼と夜、ご飯のあとに飲んでください」 (Obat ini diminum pagi, siang, dan malam setelah makan).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 10: Pemeriksaan Mata di Sekolah
  // =========================================================================
  {
    title: 'Pemeriksaan Mata di Sekolah',
    titleJp: '学校の目の検査',
    paragraphs: [
      {
        jp: 'きょう、学校で目の検査がありました。毎年四月に、クラスのみんなで保健室へ行って検査を受けます。まず、左の目をかくして、右の目で小さな丸のあいている方向を答えます。つぎに、右の目をかくして、左の目で答えます。わたしはいつもどおりよく見えると思っていました。',
        id: 'Hari ini ada pemeriksaan mata di sekolah. Setiap bulan April, semua siswa di kelas pergi ke ruang UKS untuk menjalani pemeriksaan. Pertama, saya menutup mata kiri dan menjawab arah celah lingkaran kecil dengan mata kanan. Berikutnya, saya menutup mata kanan dan menjawab dengan mata kiri. Saya mengira penglihatan saya masih baik seperti biasanya.',
      },
      {
        jp: 'でも、結果はすこしざんねんでした。右の目は去年と同じでよかったですが、左の目が少し悪くなっていました。保健室の先生に「暗い部屋で本やスマホを見ていませんか」と聞かれました。さいきん、夜ベッドの中で暗いままマンガを読んでいました。それがよくなかったみたいです。',
        id: 'Namun, hasilnya agak disayangkan. Mata kanan saya masih bagus sama seperti tahun lalu, tetapi mata kiri saya agak memburuk. Guru UKS bertanya, "Apakah kamu sering membaca buku atau melihat ponsel di ruangan gelap?" Akhir-akhir ini, malam hari saya sering membaca komik di tempat tidur dalam keadaan gelap. Sepertinya itu tidak baik.',
      },
      {
        jp: '先生は「本を読むときは部屋を明るくして、ときどき遠くの緑を見て目を休めてください」と教えてくれました。家に帰ってから、わたしはつくえの上のライトを明るくしました。これからはベッドの中で暗いままマンガを読まないようにします。大切な目をしっかり守りたいです。',
        id: 'Guru menjelaskan, "Saat membaca buku, buatlah ruangan terang, dan sesekali lihatlah pemandangan hijau di kejauhan untuk mengistirahatkan mata." Setelah pulang ke rumah, saya menyalakan lampu meja agar lebih terang. Mulai sekarang saya tidak akan membaca komik di tempat tidur dalam gelap. Saya ingin menjaga mata saya yang berharga dengan baik.',
      },
    ],
    questions: [
      {
        questionJp: '目の検査の結果はどうでしたか。',
        questionId: 'Bagaimana hasil pemeriksaan mata?',
        options: [
          '右の目はよかったが、左の目が少し悪くなっていた',
          '左の目はよかったが、右の目が少し悪くなっていた',
          '右の目も左の目も悪くなっていた',
          '右の目も左の目も去年よりよくなっていた',
        ],
        optionsId: [
          'Mata kanan bagus, tetapi mata kiri agak memburuk',
          'Mata kiri bagus, tetapi mata kanan agak memburuk',
          'Baik mata kanan maupun mata kiri memburuk',
          'Baik mata kanan maupun mata kiri membaik dari tahun lalu',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua tertulis 「右の目は去年と同じでよかったですが、左の目が少し悪くなっていました。」 (Mata kanan bagus seperti tahun lalu, tetapi mata kiri agak memburuk).',
      },
      {
        questionJp: 'どうして左の目が悪くなったようですか。',
        questionId: 'Mengapa sepertinya mata kiri menjadi memburuk?',
        options: [
          '毎日テレビを近くで見ていたから',
          '学校の黒板が遠かったから',
          '眼鏡をかけなかったから',
          '夜、暗いままベッドでマンガを読んでいたから',
        ],
        optionsId: [
          'Karena menonton TV dari jarak dekat setiap hari',
          'Karena papan tulis sekolah terlalu jauh',
          'Karena tidak memakai kacamata',
          'Karena malam hari membaca komik di tempat tidur dalam keadaan gelap',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua disebutkan 「さいきん、夜ベッドの中で暗いままマンガを読んでいました。それがよくなかったみたいです。」 (Membaca komik di tempat tidur dalam keadaan gelap).',
      },
      {
        questionJp: '先生は目を休めるために何をするといいと言いましたか。',
        questionId: 'Apa yang disarankan guru untuk mengistirahatkan mata?',
        options: [
          '冷たい水で目を洗うこと',
          '暗い部屋で音楽を聞くこと',
          'ときどき遠くの緑を見ること',
          '毎日二時間昼寝をすること',
        ],
        optionsId: [
          'Mencuci mata dengan air dingin',
          'Mendengarkan musik di ruangan gelap',
          'Sesekali melihat pemandangan hijau di kejauhan',
          'Tidur siang dua jam setiap hari',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「ときどき遠くの緑を見て目を休めてください」 (Sesekali lihatlah pemandangan hijau di kejauhan untuk mengistirahatkan mata).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 11: Mengenal Bagian Tubuh Saat Kelas Bahasa Jepang
  // =========================================================================
  {
    title: 'Mengenal Bagian Tubuh Saat Kelas Bahasa Jepang',
    titleJp: '日本語のクラスで体のことばを習う',
    paragraphs: [
      {
        jp: 'きょうの日本語のクラスでは、体のことばを勉強しました。まず、田中先生が絵を見せながら、頭、顔、目、耳、鼻、口などの読み方を教えてくれました。わたしたちは先生のあとについて、大きい声でれんしゅうしました。手や足、おなか、背中なども習いました。ことばが多くて、さいしょは少しむずかしかったです。',
        id: 'Di kelas bahasa Jepang hari ini, kami belajar kosakata bagian tubuh. Pertama-tama, Bu Tanaka mengajarkan cara baca kepala, wajah, mata, telinga, hidung, mulut, dan lainnya sambil menunjukkan gambar. Kami berlatih mengikuti guru dengan suara lantang. Kami juga mempelajari tangan, kaki, perut, punggung, dan lainnya. Karena kosakatanya banyak, awalnya agak sulit.',
      },
      {
        jp: 'つぎに、みんなで楽しいゲームをしました。先生が「鼻をさわってください」と言ったら、みんな急いで自分の鼻をさわります。「耳をさわってください」と言ったら、耳をさわります。でも、先生がだんだん速く言ったので、わたしはまちがえて口をさわってしまいました。クラスのみんなが大笑いしました。',
        id: 'Berikutnya, kami semua bermain permainan yang menyenangkan. Jika guru berkata "Tolong sentuh hidung", semua orang buru-buru menyentuh hidungnya sendiri. Jika beliau berkata "Tolong sentuh telinga", kami menyentuh telinga. Namun, karena guru mengatakannya semakin cepat, saya salah menyentuh mulut. Semua teman sekelas tertawa terbahak-bahak.',
      },
      {
        jp: 'ゲームをしながら勉強したので、体のことばをすぐにおぼえることができました。じゅぎょうの最後に、ぺアで「頭が痛いです」「おなかが痛いです」と言う会話もれんしゅうしました。病院へ行ったときにとても役に立つと思います。家に帰ってからも、かがみのまえで復習するつもりです。',
        id: 'Karena belajar sambil bermain, saya bisa langsung menghafal kosakata bagian tubuh. Di akhir pelajaran, kami juga berlatih percakapan berpasangan seperti "Kepala saya sakit" dan "Perut saya sakit". Saya rasa ini sangat berguna saat pergi ke rumah sakit. Setelah pulang ke rumah pun, saya berencana mengulanginya di depan cermin.',
      },
    ],
    questions: [
      {
        questionJp: 'ゲームで先生が速く言ったとき、「わたし」はどうなりましたか。',
        questionId: 'Saat guru berbicara cepat dalam permainan, apa yang terjadi pada "saya"?',
        options: [
          'いちばん速くできました',
          'ことばがぜんぜん聞こえませんでした',
          'まちがえて頭をさわってしまいました',
          'まちがえて口をさわってしまいました',
        ],
        optionsId: [
          'Bisa melakukannya paling cepat',
          'Sama sekali tidak bisa mendengar kata-katanya',
          'Salah menyentuh kepala',
          'Salah menyentuh mulut',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua tertulis 「でも、先生がだんだん速く言ったので、わたしはまちがえて口をさわってしまいました。」 (Salah menyentuh mulut).',
      },
      {
        questionJp: 'じゅぎょうの最後に、何をれんしゅうしましたか。',
        questionId: 'Di akhir pelajaran, apa yang mereka latih?',
        options: [
          '体の絵をかくこと',
          'ぺアで体の痛みを伝える会話',
          '日本語の歌を歌うこと',
          '体のことばのテスト',
        ],
        optionsId: [
          'Menggambar bagian tubuh',
          'Percakapan berpasangan untuk menyampaikan rasa sakit di tubuh',
          'Menyanyikan lagu bahasa Jepang',
          'Ujian kosakata bagian tubuh',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga disebutkan 「じゅぎょうの最後に、ぺアで『頭が痛いです』『おなかが痛いです』と言う会話もれんしゅうしました。」 (Berlatih percakapan berpasangan menyampaikan rasa sakit di tubuh).',
      },
      {
        questionJp: '「わたし」は家に帰ってから、何をするつもりですか。',
        questionId: 'Setelah pulang ke rumah, apa yang rencananya akan dilakukan "saya"?',
        options: [
          'かがみのまえで復習します',
          '病院へ行きます',
          '友だちとゲームをします',
          '体の絵をかきます',
        ],
        optionsId: [
          'Mengulang pelajaran di depan cermin',
          'Pergi ke rumah sakit',
          'Bermain gim bersama teman',
          'Menggambar bagian tubuh',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「家に帰ってからも、かがみのまえで復習するつもりです。」 (Berencana mengulang pelajaran di depan cermin).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 12: Sakit Gigi Karena Suka Makanan Manis
  // =========================================================================
  {
    title: 'Sakit Gigi Karena Suka Makanan Manis',
    titleJp: '甘いものが好きで歯が痛くなった話',
    paragraphs: [
      {
        jp: 'わたしはチョコレートやケーキなどの甘いものが大好きです。毎日おやつの時間に、甘いお菓子を食べます。ときどき、夜テレビを見ながらチョコレートを食べることもあります。そのままねむくなって、歯をみがかないで寝てしまった日がありました。今思えば、それはとても悪いしゅうかんでした。',
        id: 'Saya sangat suka makanan manis seperti cokelat dan kue. Setiap hari pada waktu camilan, saya makan kudapan manis. Kadang-kadang, saya juga makan cokelat sambil menonton TV di malam hari. Pernah ada hari ketika saya langsung mengantuk dan tidur tanpa menggosok gigi. Kalau dipikir sekarang, itu adalah kebiasaan yang sangat buruk.',
      },
      {
        jp: '先週の金曜日、冷たい水を飲んだとき、右の奥の歯が急に痛くなりました。そのあとでご飯を食べたときも、すこし痛みました。かがみで口の中を見ましたが、よくわかりませんでした。母に話すと、「虫歯かもしれないから、早く歯医者さんへ行ったほうがいいよ」と言いました。わたしは少しこわくなりました。',
        id: 'Jumat minggu lalu, ketika minum air dingin, gigi geraham kanan saya tiba-tiba terasa sakit. Setelah itu saat makan nasi pun terasa agak sakit. Saya melihat ke dalam mulut dengan cermin, tetapi tidak terlalu jelas. Saat bercerita kepada ibu, beliau berkata, "Mungkin gigi berlubang, jadi sebaiknya cepat pergi ke dokter gigi." Saya menjadi agak takut.',
      },
      {
        jp: '次の日、歯医者さんでみてもらったら、やはり小さな虫歯がありました。でも、早く行ったので、あまり痛くなくちりょうが終わりました。歯医者さんは「甘いものを食べたあとや寝るまえに、かならず歯をみがいてくださいね」と言いました。今は新しい歯ブラシを買って、毎日三回ていねいにみがいています。もう虫歯になりたくないです。',
        id: 'Keesokan harinya, ketika diperiksa dokter gigi, ternyata memang ada lubang kecil. Namun, karena pergi cepat, perawatannya selesai tanpa terasa terlalu sakit. Dokter gigi berkata, "Setelah makan makanan manis dan sebelum tidur, pastikan selalu menggosok gigi, ya." Sekarang saya sudah membeli sikat gigi baru dan menggosok gigi tiga kali sehari dengan teliti. Saya tidak ingin sakit gigi berlubang lagi.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」の歯はいつ急に痛くなりましたか。',
        questionId: 'Kapan gigi "saya" tiba-tiba terasa sakit?',
        options: [
          'チョコレートを食べたとき',
          '歯をみがいたとき',
          '冷たい水を飲んだとき',
          'あたたかいお茶を飲んだとき',
        ],
        optionsId: [
          'Ketika makan cokelat',
          'Ketika menggosok gigi',
          'Ketika minum air dingin',
          'Ketika minum teh hangat',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis 「先週の金曜日、冷たい水を飲んだとき、右の奥の歯が急に痛くなりました。」 (Ketika minum air dingin, gigi geraham kanan tiba-tiba sakit).',
      },
      {
        questionJp: 'ちりょうがあまり痛くなかったのはどうしてですか。',
        questionId: 'Mengapa perawatannya tidak terlalu sakit?',
        options: [
          '早く歯医者さんへ行ったから',
          '虫歯がなかったから',
          '薬をたくさん飲んだから',
          '甘いものをぜんぜん食べなかったから',
        ],
        optionsId: [
          'Karena cepat pergi ke dokter gigi',
          'Karena tidak ada gigi berlubang',
          'Karena minum banyak obat',
          'Karena sama sekali tidak makan makanan manis',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga disebutkan 「でも、早く行ったので、あまり痛くなくちりょうが終わりました。」 (Karena pergi cepat, perawatannya selesai tanpa terasa terlalu sakit).',
      },
      {
        questionJp: '今、「わたし」は毎日何回歯をみがいていますか。',
        questionId: 'Sekarang, berapa kali "saya" menggosok gigi setiap hari?',
        options: [
          '一回',
          '三回',
          '二回',
          '四回',
        ],
        optionsId: [
          'Satu kali',
          'Tiga kali',
          'Dua kali',
          'Empat kali',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga tertulis 「今は新しい歯ブラシを買って、毎日三回ていねいにみがいています。」 (Sekarang menggosok gigi tiga kali sehari dengan teliti).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 13: Lari Sore di Pinggir Sungai
  // =========================================================================
  {
    title: 'Lari Sore di Pinggir Sungai',
    titleJp: '夕方に川のそばを走ること',
    paragraphs: [
      {
        jp: 'わたしは毎週水曜日と金曜日の夕方、友だちのケンさんと走っています。家の近くに長い川があって、川のそばにきれいな道があります。車が通らないので、とても安全に走ることができます。五時半に橋のまえで会ってから、いつも運動を始めます。夕方の風はすずしくて気持ちがいいです。',
        id: 'Setiap hari Rabu dan Jumat sore, saya berlari bersama teman saya, Ken. Di dekat rumah ada sungai yang panjang, dan di pinggir sungai ada jalan yang rapi. Karena mobil tidak lewat di sana, kami bisa berlari dengan sangat aman. Setelah bertemu di depan jembatan pukul setengah enam, kami selalu mulai berolahraga. Angin sore terasa sejuk dan menyenangkan.',
      },
      {
        jp: '走るまえに、二人で五分ぐらいストレッチをします。特に足やひざをよくのばします。それから、ゆっくりしたペースで三キロぐらい走ります。走りながら、その日にあった楽しいことや学校のことを話します。一人だとすぐつかれてしまいますが、友だちといっしょだと楽しく走れます。',
        id: 'Sebelum berlari, kami berdua melakukan peregangan sekitar lima menit. Terutama kami meregangkan kaki dan lutut dengan baik. Setelah itu, kami berlari sekitar tiga kilometer dengan kecepatan santai. Sambil berlari, kami membicarakan hal-hal menyenangkan hari itu dan tentang sekolah. Kalau sendirian saya cepat lelah, tetapi bersama teman saya bisa berlari dengan gembira.',
      },
      {
        jp: '走り終わったあとは、川を見ながら少し歩いて息をととのえます。そして、コンビニで冷たいスポーツドリンクを買って飲みます。家に帰ってシャワーをあびると、体がすっきりします。この運動を始めてから、かぜをひきにくくなりました。ケンさんとこれからも楽しく続けたいです。',
        id: 'Setelah selesai berlari, kami berjalan sebentar sambil melihat sungai untuk mengatur napas. Lalu, kami membeli dan minum minuman olahraga dingin di minimarket. Ketika pulang ke rumah dan mandi pancuran, tubuh terasa segar. Sejak memulai olahraga ini, saya menjadi tidak mudah terkena flu. Saya ingin terus melanjutkannya dengan gembira bersama Ken.',
      },
    ],
    questions: [
      {
        questionJp: '二人は毎週何曜日に走っていますか。',
        questionId: 'Setiap hari apa mereka berdua berlari?',
        options: [
          '月曜日と水曜日',
          '水曜日と金曜日',
          '土曜日と日曜日',
          '火曜日と木曜日',
        ],
        optionsId: [
          'Senin dan Rabu',
          'Rabu dan Jumat',
          'Sabtu dan Minggu',
          'Selasa dan Kamis',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「わたしは毎週水曜日と金曜日の夕方、友だちのケンさんと走っています。」 (Setiap Rabu dan Jumat sore).',
      },
      {
        questionJp: 'どうして川のそばの道で走りますか。',
        questionId: 'Mengapa mereka berlari di jalan pinggir sungai?',
        options: [
          'コンビニがたくさんあるから',
          '学校のすぐ近くにあるから',
          '人が多いから',
          '車が通らなくて安全だから',
        ],
        optionsId: [
          'Karena banyak minimarket',
          'Karena sangat dekat dengan sekolah',
          'Karena banyak orang',
          'Karena mobil tidak lewat dan aman',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama disebutkan 「車が通らないので、とても安全に走ることができます。」 (Karena mobil tidak lewat, bisa berlari dengan sangat aman).',
      },
      {
        questionJp: 'この運動を始めてから、「わたし」はどうなりましたか。',
        questionId: 'Sejak memulai olahraga ini, bagaimana kondisi "saya"?',
        options: [
          '毎日とてもねむくなりました',
          '足が痛くなりました',
          'かぜをひきにくくなりました',
          '夕ご飯を食べなくなりました',
        ],
        optionsId: [
          'Menjadi sangat mengantuk setiap hari',
          'Kaki menjadi sakit',
          'Menjadi tidak mudah terkena flu',
          'Tidak lagi makan malam',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「この運動を始めてから、かぜをひきにくくなりました。」 (Sejak memulai olahraga ini, menjadi tidak mudah terkena flu).',
      },
    ],
    level: 'easy',
  },

  // =========================================================================
  // CERITA 14: Hari Libur yang Sehat Tanpa Ponsel (MEDIUM)
  // =========================================================================
  {
    title: 'Hari Libur yang Sehat Tanpa Ponsel',
    titleJp: 'スマホを使わない健康な休日',
    paragraphs: [
      {
        jp: 'わたしは毎日、会社でパソコンを八時間ぐらい使います。家に帰ってからも、ずっとスマホで動画を見たりニュースを読んだりしています。そのため、さいきんは目がとてもつかれて、首や肩もこるようになりました。そこで、先週の日曜日は一日だけスマホを使わないで過ごすことにしました。朝起きたら、スマホの電源を切って、つくえの引き出しにしまいました。',
        id: 'Setiap hari saya menggunakan komputer di kantor sekitar delapan jam. Setelah pulang ke rumah pun, saya terus-menerus menonton video atau membaca berita di ponsel. Oleh karena itu, akhir-akhir ini mata saya sangat lelah, dan leher serta bahu saya juga menjadi kaku. Maka dari itu, pada hari Minggu minggu lalu saya memutuskan untuk melewatkan satu hari saja tanpa memakai ponsel. Begitu bangun pagi, saya mematikan daya ponsel dan menyimpannya di laci meja.',
      },
      {
        jp: '午前中は、少し遠い大きな公園まで歩いていきました。スマホを見ないで歩くと、いつも気づかない鳥の声やきれいな花に気がつきました。公園のベンチで本を少し読んで、目を休めるために遠くの空もながめました。昼ご飯は、スーパーで新鮮な野菜ととり肉を買って、自分でスープを作りました。ゆっくり料理をすると、気持ちも落ち着きました。',
        id: 'Pada pagi hari, saya berjalan kaki sampai taman besar yang agak jauh. Ketika berjalan tanpa melihat ponsel, saya menyadari suara burung dan bunga indah yang biasanya tidak saya perhatikan. Di bangku taman saya membaca buku sebentar, dan untuk mengistirahatkan mata saya juga memandang langit di kejauhan. Untuk makan siang, saya membeli sayuran segar dan daging ayam di supermarket lalu memasak sup sendiri. Ketika memasak dengan santai, pikiran saya pun menjadi tenang.',
      },
      {
        jp: '夕方は、いつもより早くあたたかいお風呂に入って、肩と首をやさしくマッサージしました。その夜は十時にベッドに入りましたが、目がぜんぜんつかれていなかったので、すぐにぐっすり眠れました。月曜日の朝は、頭も体もとても軽かったです。月に二回ぐらい、このような健康な休日を作りたいと思います。',
        id: 'Sore harinya, saya mandi air hangat lebih awal dari biasanya dan memijat bahu serta leher dengan lembut. Malam itu saya masuk ke tempat tidur pukul sepuluh, dan karena mata sama sekali tidak lelah, saya langsung tertidur lelap. Pada Senin pagi, kepala dan tubuh saya terasa sangat ringan. Saya ingin membuat hari libur sehat seperti ini sekitar dua kali sebulan.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はどうしてスマホを使わない日にしましたか。',
        questionId: 'Mengapa "saya" memutuskan untuk membuat hari tanpa ponsel?',
        options: [
          '目がつかれて、首や肩もこるようになったから',
          'スマホがこわれてしまったから',
          '会社の人に言われたから',
          'お金を節約したかったから',
        ],
        optionsId: [
          'Karena mata lelah, serta leher dan bahu menjadi kaku',
          'Karena ponselnya rusak',
          'Karena disuruh oleh orang kantor',
          'Karena ingin menghemat uang',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「さいきんは目がとてもつかれて、首や肩もこるようになりました。そこで、先週の日曜日は一日だけスマホを使わないで過ごすことにしました。」 (Karena mata sangat lelah serta leher dan bahu kaku).',
      },
      {
        questionJp: '日曜日の昼ご飯はどうしましたか。',
        questionId: 'Bagaimana dengan makan siang pada hari Minggu?',
        options: [
          '公園のベンチでパンを食べました',
          'レストランで食べました',
          '野菜ととり肉を買って、自分でスープを作りました',
          'コンビニでおべんとうを買いました',
        ],
        optionsId: [
          'Makan roti di bangku taman',
          'Makan di restoran',
          'Membeli sayuran dan daging ayam lalu memasak sup sendiri',
          'Membeli bekal di minimarket',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan 「昼ご飯は、スーパーで新鮮な野菜ととり肉を買って、自分でスープを作りました。」 (Membeli sayuran segar dan daging ayam lalu memasak sup sendiri).',
      },
      {
        questionJp: '「わたし」はこれから、どのぐらいこのような休日を作りたいと思っていますか。',
        questionId: 'Mulai sekarang, seberapa sering "saya" ingin membuat hari libur seperti ini?',
        options: [
          '毎日',
          '毎週日曜日',
          '年に二回ぐらい',
          '月に二回ぐらい',
        ],
        optionsId: [
          'Setiap hari',
          'Setiap hari Minggu',
          'Sekitar dua kali setahun',
          'Sekitar dua kali sebulan',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「月に二回ぐらい、このような健康な休日を作りたいと思います。」 (Ingin membuat hari libur sehat seperti ini sekitar dua kali sebulan).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 15: Catatan Harian Saat Demam Tinggi (MEDIUM)
  // =========================================================================
  {
    title: 'Catatan Harian Saat Demam Tinggi',
    titleJp: '高い熱が出た日の日記',
    paragraphs: [
      {
        jp: '十二月十日（木）：きのうの夜から少しのどが痛かったのですが、けさ起きたら体がとてもだるくて、起き上がることができませんでした。熱をはかったら、三十九度もありました。頭もガンガン痛くて、さむけがしました。すぐ学校の先生にメッセージを送って、きょうは休むことを伝えました。先生から「お大事にしてください」とやさしいへんじが来ました。',
        id: '10 Desember (Kamis): Sejak tadi malam tenggorokan saya agak sakit, tetapi ketika bangun pagi ini tubuh saya terasa sangat lemas hingga tidak bisa bangun. Saat mengukur suhu tubuh, demam saya mencapai 39 derajat. Kepala saya juga sakit berdenyut-denyut dan saya menggigil kedinginan. Saya segera mengirim pesan kepada guru sekolah untuk memberi tahu bahwa hari ini saya izin libur. Guru membalas dengan ramah, "Semoga lekas sembuh."',
      },
      {
        jp: '十時ごろ、母といっしょに近くのクリニックへ行きました。インフルエンザの検査もしましたが、インフルエンザではなく、強いかぜだと言われました。お医者さんから熱を下げる薬とのどの薬をもらいました。クリニックの帰りに、母がスポーツドリンクとりんごを買ってくれました。家に帰ってすぐ、すりおろしたりんごを少し食べてから薬を飲みました。',
        id: 'Sekitar pukul sepuluh, saya pergi ke klinik terdekat bersama ibu. Saya juga menjalani tes influenza, tetapi dokter mengatakan bahwa ini bukan influenza, melainkan flu berat. Saya mendapat obat penurun demam dan obat tenggorokan dari dokter. Sepulang dari klinik, ibu membelikan minuman olahraga dan apel untuk saya. Begitu sampai di rumah, saya makan sedikit apel parut lalu minum obat.',
      },
      {
        jp: 'その日は一日中、部屋をあたたかくしてベッドで休みました。あせをたくさんかいたので、夕方に母が新しいパジャマをもってきてくれました。夜には熱が三十七度二分まで下がって、少しおかゆも食べられるようになりました。次の日の朝は、熱がすっかり下がっていて安心しました。健康がいちばん大切だとあらためて感じました。',
        id: 'Hari itu seharian saya menghangatkan kamar dan beristirahat di tempat tidur. Karena saya berkeringat sangat banyak, sore harinya ibu membawakan piyama baru. Malam harinya demam saya turun hingga 37,2 derajat, dan saya pun mulai bisa makan sedikit bubur. Keesokan paginya, demam sudah turun sepenuhnya sehingga saya merasa lega. Saya kembali merasakan bahwa kesehatan adalah hal yang paling penting.',
      },
    ],
    questions: [
      {
        questionJp: 'クリニックの検査の結果はどうでしたか。',
        questionId: 'Bagaimana hasil pemeriksaan di klinik?',
        options: [
          'インフルエンザだった',
          'おなかの病気だった',
          'インフルエンザではなく、強いかぜだった',
          'ねぶそくだけだった',
        ],
        optionsId: [
          'Terkena influenza',
          'Penyakit perut',
          'Bukan influenza, melainkan flu berat',
          'Hanya kurang tidur',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis 「インフルエンザの検査もしましたが、インフルエンザではなく、強いかぜだと言われました。」 (Bukan influenza, melainkan flu berat).',
      },
      {
        questionJp: '家に帰ってから、薬を飲むまえに何を食べましたか。',
        questionId: 'Setelah pulang ke rumah, apa yang dimakan sebelum minum obat?',
        options: [
          'あたたかいおかゆ',
          'すりおろしたりんご',
          'やわらかいパン',
          '野菜スープ',
        ],
        optionsId: [
          'Bubur hangat',
          'Apel parut',
          'Roti lembut',
          'Sup sayuran',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan 「家に帰ってすぐ、すりおろしたりんごを少し食べてから薬を飲みました。」 (Makan sedikit apel parut lalu minum obat).',
      },
      {
        questionJp: '夕方に母が新しいパジャマをもってきてくれたのはどうしてですか。',
        questionId: 'Mengapa pada sore hari ibu membawakan piyama baru?',
        options: [
          '「わたし」があせをたくさんかいたから',
          '「わたし」がスープをこぼしたから',
          'パジャマが小さくなったから',
          'あした学校へ行くじゅんびをするため',
        ],
        optionsId: [
          'Karena "saya" berkeringat sangat banyak',
          'Karena "saya" menumpahkan sup',
          'Karena piyamanya menjadi kekecilan',
          'Untuk persiapan pergi ke sekolah besok',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「あせをたくさんかいたので、夕方に母が新しいパジャマをもってきてくれました。」 (Karena berkeringat sangat banyak, ibu membawakan piyama baru).',
      },
    ],
    level: 'medium',
  },
];
