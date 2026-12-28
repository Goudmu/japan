import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_BODY_PART4: QuizReadingRaw[] = [
  // =========================================================================
  // CERITA 1: Membeli Obat di Apotek Dekat Rumah
  // =========================================================================
  {
    title: 'Membeli Obat di Apotek Dekat Rumah',
    titleJp: '家の近くの薬局で薬を買いました',
    paragraphs: [
      {
        jp: 'きのうの夕方、駅から家へ帰るときに、急に雨が降りました。わたしはかさを持っていなかったので、体と髪がぬれてしまいました。今朝起きると、頭が少し痛くて、のども変な感じがしました。熱をはかりましたが、三十六度八分で、熱はありませんでした。でも、あした大切な仕事があるから、早く治したいと思いました。',
        id: 'Kemarin sore, saat pulang dari stasiun ke rumah, tiba-tiba turun hujan. Karena saya tidak membawa payung, tubuh dan rambut saya menjadi basah. Ketika bangun pagi ini, kepala saya sedikit sakit dan tenggorokan juga terasa tidak enak. Saya mengukur suhu tubuh, hasilnya 36,8 derajat dan tidak demam. Namun, karena besok ada pekerjaan penting, saya ingin segera sembuh.',
      },
      {
        jp: '朝ごはんを食べてから、家の近くの薬局へ歩いて行きました。薬局の人に「頭が痛くて、のども少し痛いです」と話しました。薬局の人は親切に話を聞いて、いい薬を選んでくれました。「この薬はご飯のあとで、あたたかい水といっしょに飲んでください」と言いました。わたしはのどの薬と、あたたかいはちみつのお茶も買いました。',
        id: 'Setelah makan sarapan, saya berjalan kaki ke apotek dekat rumah. Saya berkata kepada petugas apotek, "Kepala saya sakit, dan tenggorokan saya juga sedikit sakit." Petugas apotek mendengarkan dengan ramah dan memilihkan obat yang bagus. Ia berkata, "Minumlah obat ini setelah makan bersama air hangat." Saya membeli obat tenggorokan dan juga teh madu hangat.',
      },
      {
        jp: '家へ帰ってから、すぐにあたたかいお茶を飲んで、薬を飲みました。そのあと、あたたかいふとんに入って、昼までゆっくり寝ました。起きてみると、頭の痛みはずいぶんよくなっていました。午後は冷たい飲み物を飲まないで、家で静かに休んでいます。今夜も早く寝て、あしたは元気に会社へ行きたいです。',
        id: 'Setelah pulang ke rumah, saya segera minum teh hangat dan meminum obat. Setelah itu, saya masuk ke dalam futon yang hangat dan tidur nyenyak sampai siang. Ketika bangun, sakit kepala saya sudah jauh membaik. Sore ini saya tidak minum minuman dingin dan beristirahat dengan tenang di rumah. Malam ini pun saya ingin tidur lebih awal agar besok bisa pergi ke kantor dengan sehat.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はなぜ今朝、頭とのどが痛くなりましたか。',
        questionId: 'Mengapa kepala dan tenggorokan "saya" sakit pagi ini?',
        options: [
          'きのうの夜おそくまでテレビを見たから',
          'きのうの夕方、雨で体と髪がぬれたから',
          '今朝、冷たい水をたくさん飲んだから',
          '会社で長い時間、外にいたから',
        ],
        optionsId: [
          'Karena menonton TV sampai larut malam kemarin',
          'Karena kemarin sore tubuh dan rambut basah terkena hujan',
          'Karena pagi ini minum banyak air dingin',
          'Karena berada di luar dalam waktu lama di kantor',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「きのうの夕方、駅から家へ帰るときに、急に雨が降りました。わたしはかさを持っていなかったので、体と髪がぬれてしまいました。」 (Kemarin sore basah kehujanan karena tidak membawa payung).',
      },
      {
        questionJp: '薬局の人は、薬をどうやって飲むように言いましたか。',
        questionId: 'Bagaimana cara minum obat yang dikatakan petugas apotek?',
        options: [
          '朝起きるまえに冷たい水と飲む',
          '寝るまえに牛乳といっしょに飲む',
          'ご飯のあとであたたかい水と飲む',
          '運動したあとでお茶と飲む',
        ],
        optionsId: [
          'Minum dengan air dingin sebelum bangun pagi',
          'Minum bersama susu sebelum tidur',
          'Minum dengan air hangat setelah makan',
          'Minum dengan teh setelah berolahraga',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan 「この薬はご飯のあとで、あたたかい水といっしょに飲んでください」 (Minumlah obat ini setelah makan bersama air hangat).',
      },
      {
        questionJp: '「わたし」は午後に何をしていますか。',
        questionId: 'Apa yang sedang dilakukan "saya" pada sore hari?',
        options: [
          '家で静かに休んでいる',
          '会社の仕事をしている',
          'もう一度薬局へ行っている',
          '駅の近くを散歩している',
        ],
        optionsId: [
          'Beristirahat dengan tenang di rumah',
          'Mengerjakan pekerjaan kantor',
          'Pergi ke apotek sekali lagi',
          'Jalan-jalan di dekat stasiun',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「午後は冷たい飲み物を飲まないで、家で静かに休んでいます。」 (Sore ini tidak minum minuman dingin dan beristirahat dengan tenang di rumah).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 2: Berendam di Pemandian Air Panas untuk Melepas Lelah
  // =========================================================================
  {
    title: 'Berendam di Pemandian Air Panas untuk Melepas Lelah',
    titleJp: '体の疲れを取るために温泉へ行きました',
    paragraphs: [
      {
        jp: '今週は仕事がとてもいそがしくて、毎日夜おそくまで働きました。店の仕事は立っている時間が長いので、足と腰がとても疲れました。肩も重くて、金曜日の夜は体がだるかったです。それで、土曜日に友だちのさとうさんと近くの温泉へ行くことにしました。さとうさんも「ゆっくり休みたいね」と言いました。',
        id: 'Minggu ini pekerjaan sangat sibuk sehingga setiap hari saya bekerja sampai larut malam. Karena pekerjaan di toko mengharuskan berdiri lama, kaki dan pinggang saya sangat lelah. Bahu saya juga terasa berat, dan pada Jumat malam badan saya terasa lemas. Oleh karena itu, pada hari Sabtu saya memutuskan pergi ke pemandian air panas terdekat bersama teman saya, Sato. Sato juga berkata, "Ayo kita beristirahat dengan santai."',
      },
      {
        jp: '温泉は山の近くにあって、バスで三十分ぐらいかかります。着いてから、まず体をきれいに洗って、広いお風呂に入りました。お湯はとてもあたたかくて、入ったときに「ああ、気持ちいい」と声が出ました。お風呂の中で足と肩をゆっくり動かすと、体の疲れがすこしずつ取れました。外の景色を見ながら入ることができて、とても楽しかったです。',
        id: 'Pemandian air panas itu terletak di dekat gunung dan memakan waktu sekitar tiga puluh menit naik bus. Setelah tiba, pertama-tama saya mencuci tubuh hingga bersih lalu masuk ke pemandian yang luas. Air panasnya sangat hangat sehingga saat masuk saya berseru, "Ah, nyaman sekali." Ketika menggerakkan kaki dan bahu pelan-pelan di dalam air, lelah tubuh berkurang sedikit demi sedikit. Sangat menyenangkan karena bisa berendam sambil melihat pemandangan luar.',
      },
      {
        jp: 'お風呂から出てから、休み所で冷たい牛乳を飲みました。温泉のあとの牛乳は、いつもよりおいしく感じました。そのあと、さとうさんといっしょに野菜の多い昼ごはんを食べました。夕方、家へ帰ったときは、足も肩もとても軽くなっていました。また仕事がいそがしいときに、温泉へ行きたいです。',
        id: 'Setelah keluar dari pemandian, saya minum susu dingin di ruang istirahat. Susu setelah berendam air panas terasa lebih enak daripada biasanya. Setelah itu, saya makan siang yang banyak sayurannya bersama Sato. Saat pulang ke rumah sore hari, kaki dan bahu saya sudah terasa sangat ringan. Nanti saat pekerjaan sibuk lagi, saya ingin pergi ke pemandian air panas lagi.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」の足と腰はなぜ疲れましたか。',
        questionId: 'Mengapa kaki dan pinggang "saya" lelah?',
        options: [
          '山を三時間歩いたから',
          '店の仕事で立っている時間が長いから',
          '毎日スポーツをしているから',
          '重い荷物を毎日運んだから',
        ],
        optionsId: [
          'Karena berjalan di gunung selama tiga jam',
          'Karena dalam pekerjaan di toko waktu berdirinya lama',
          'Karena berolahraga setiap hari',
          'Karena membawa barang berat setiap hari',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「店の仕事は立っている時間が長いので、足と腰がとても疲れました。」 (Karena pekerjaan di toko mengharuskan berdiri lama, kaki dan pinggang sangat lelah).',
      },
      {
        questionJp: '温泉へ着いてから、「わたし」は最初に何をしましたか。',
        questionId: 'Apa yang pertama kali dilakukan "saya" setelah tiba di pemandian air panas?',
        options: [
          '冷たい牛乳を飲んだ',
          '昼ごはんを食べた',
          '体をきれいに洗った',
          '休み所で少し寝た',
        ],
        optionsId: [
          'Minum susu dingin',
          'Makan siang',
          'Mencuci tubuh hingga bersih',
          'Tidur sebentar di ruang istirahat',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan 「着いてから、まず体をきれいに洗って、広いお風呂に入りました。」 (Setelah tiba, pertama-tama mencuci tubuh hingga bersih lalu masuk ke pemandian).',
      },
      {
        questionJp: 'お風呂から出たあと、「わたし」は何を飲みましたか。',
        questionId: 'Apa yang diminum "saya" setelah keluar dari pemandian?',
        options: [
          'あたたかいお茶',
          'あまいコーヒー',
          'りんごジュース',
          '冷たい牛乳',
        ],
        optionsId: [
          'Teh hangat',
          'Kopi manis',
          'Jus apel',
          'Susu dingin',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「お風呂から出てから、休み所で冷たい牛乳を飲みました。」 (Setelah keluar dari pemandian, minum susu dingin di ruang istirahat).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 3: Berlatih Menyanyi dan Menjaga Suara
  // =========================================================================
  {
    title: 'Berlatih Menyanyi dan Menjaga Suara',
    titleJp: '歌の練習とのどのケア',
    paragraphs: [
      {
        jp: 'わたしは大学の歌のクラブに入っています。来月の日曜日に、町のホールで大きいコンサートがあります。それで、今は月曜日と木曜日の放課後に、みんなといっしょに練習しています。大きな声を出すために、歌うまえにいつも首と肩をゆっくり回します。それから、口を大きく開けて発声の練習をします。',
        id: 'Saya tergabung dalam klub menyanyi di universitas. Pada hari Minggu bulan depan, akan ada konser besar di aula kota. Oleh karena itu, sekarang setiap Senin dan Kamis sepulang kuliah saya berlatih bersama semuanya. Untuk mengeluarkan suara yang lantang, sebelum bernyanyi saya selalu memutar leher dan bahu pelan-pelan. Setelah itu, saya membuka mulut lebar-lebar dan berlatih vokal.',
      },
      {
        jp: '先生は「いい声を出すには、のどを大切にすることがいちばん大事です」と言いました。わたしはまえ、練習のあとにいつも氷の入った冷たいジュースを飲んでいました。でも、先生に「冷たい飲み物はのどによくないよ」と教えてもらいました。それから、練習のときはいつもあたたかいお茶を水筒に入れて持って来ています。部屋がかわいているときは、マスクもするようにしています。',
        id: 'Guru berkata, "Untuk mengeluarkan suara yang bagus, menjaga tenggorokan adalah hal yang paling penting." Dulu, setelah latihan saya selalu minum jus dingin berisi es. Namun, guru memberi tahu saya, "Minuman dingin tidak baik untuk tenggorokan." Sejak itu, saat latihan saya selalu membawa teh hangat di dalam termos. Ketika ruangan kering, saya juga membiasakan memakai masker.',
      },
      {
        jp: 'この習慣を始めてから、長く歌ってもあまり声が枯れなくなりました。先週の練習では、先生に「まえよりずっときれいな声になったね」とほめられました。友だちもわたしのまねをして、あたたかいお茶を飲むようになりました。コンサートの日は、家族や友だちが見に来てくれます。元気なのどと体で、楽しい歌を届けたいです。',
        id: 'Sejak memulai kebiasaan ini, meskipun bernyanyi lama suara saya tidak mudah serak lagi. Pada latihan minggu lalu, guru memuji saya, "Suaramu jadi jauh lebih merdu daripada sebelumnya." Teman-teman juga meniru saya dan mulai minum teh hangat. Pada hari konser, keluarga dan teman-teman akan datang menonton. Dengan tenggorokan dan tubuh yang sehat, saya ingin membawakan lagu yang menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はいつ歌の練習をしていますか。',
        questionId: 'Kapan "saya" berlatih menyanyi?',
        options: [
          '毎週日曜日の朝',
          '月曜日と木曜日の放課後',
          '火曜日と金曜日の昼休み',
          '毎日夜おそく',
        ],
        optionsId: [
          'Setiap hari Minggu pagi',
          'Senin dan Kamis sepulang kuliah',
          'Selasa dan Jumat saat istirahat siang',
          'Setiap hari larut malam',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「今は月曜日と木曜日の放課後に、みんなといっしょに練習しています。」 (Sekarang berlatih setiap Senin dan Kamis sepulang kuliah).',
      },
      {
        questionJp: '「わたし」は今、練習のときに何を持って来ていますか。',
        questionId: 'Apa yang sekarang dibawa "saya" saat latihan?',
        options: [
          'あたたかいお茶を入れた水筒',
          '氷の入った冷たいジュース',
          'あまいケーキとコーヒー',
          '新しい歌の教科書',
        ],
        optionsId: [
          'Termos berisi teh hangat',
          'Jus dingin berisi es',
          'Kue manis dan kopi',
          'Buku pelajaran menyanyi yang baru',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan 「練習のときはいつもあたたかいお茶を水筒に入れて持って来ています。」 (Saat latihan selalu membawa teh hangat dalam termos).',
      },
      {
        questionJp: '新しい習慣を始めてから、どうなりましたか。',
        questionId: 'Apa yang terjadi setelah memulai kebiasaan baru tersebut?',
        options: [
          '練習の時間が短くなった',
          'コンサートの場所が変わった',
          '長く歌っても声が枯れにくくなった',
          '友だちがクラブをやめてしまった',
        ],
        optionsId: [
          'Waktu latihan menjadi lebih singkat',
          'Tempat konser berubah',
          'Suara tidak mudah serak meski bernyanyi lama',
          'Teman-teman keluar dari klub',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「この習慣を始めてから、長く歌ってもあまり声が枯れなくなりました。」 (Sejak memulai kebiasaan ini, meski bernyanyi lama suara tidak mudah serak lagi).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 4: Memilih Sepatu Lari agar Kaki Tidak Sakit
  // =========================================================================
  {
    title: 'Memilih Sepatu Lari agar Kaki Tidak Sakit',
    titleJp: '足が痛くならないくつを選びました',
    paragraphs: [
      {
        jp: 'わたしは健康のために、先月から毎日三十分ぐらい歩いています。でも、先週から右の足の指が少し痛くなりました。今使っているくつは三年まえに買ったもので、少し小さくなっていました。底も硬くなっていたので、長く歩くと足が疲れやすかったです。それで、日曜日に新しいくつを買いに行くことにしました。',
        id: 'Demi kesehatan, sejak bulan lalu saya berjalan kaki sekitar tiga puluh menit setiap hari. Namun, sejak minggu lalu jari kaki kanan saya sedikit sakit. Sepatu yang saya pakai sekarang dibeli tiga tahun lalu dan sudah menjadi agak sempit. Solnya juga sudah mengeras sehingga jika berjalan lama kaki mudah lelah. Oleh karena itu, pada hari Minggu saya memutuskan pergi membeli sepatu baru.',
      },
      {
        jp: '日曜日の午前、駅の近くにあるスポーツの店へ行きました。店には赤いものや青いものなど、たくさんのくつがありました。わたしは店員さんに「毎日歩くためのくつがほしいです」と言いました。店員さんはわたしの足のサイズをはかって、白いくつのほうが軽くてやわらかいよと教えてくれました。わたしは白いくつと黒いくつをはいて、店の中を少し歩きました。',
        id: 'Minggu pagi, saya pergi ke toko olahraga yang ada di dekat stasiun. Di toko ada banyak sepatu seperti yang berwarna merah dan biru. Saya berkata kepada pegawai toko, "Saya ingin sepatu untuk berjalan kaki setiap hari." Pegawai toko mengukur ukuran kaki saya dan memberi tahu bahwa sepatu putih lebih ringan dan empuk. Saya mencoba memakai sepatu putih dan sepatu hitam, lalu berjalan sebentar di dalam toko.',
      },
      {
        jp: '白いくつは足にぴったり合って、指もぜんぜん痛くありませんでした。黒いくつより少し高かったですが、体にいいと思って白いくつを買いました。今朝、さっそくその新しいくつをはいて公園を歩きました。いつもより足が軽くて、四十分歩いても疲れませんでした。これからは毎日楽しく歩けそうです。',
        id: 'Sepatu putih pas sekali di kaki dan jari saya sama sekali tidak sakit. Meskipun sedikit lebih mahal daripada sepatu hitam, saya membeli sepatu putih karena berpikir itu baik untuk tubuh. Pagi ini, saya langsung memakai sepatu baru itu dan berjalan di taman. Kaki terasa lebih ringan daripada biasanya, dan meski berjalan empat puluh menit pun tidak lelah. Mulai sekarang sepertinya saya bisa berjalan kaki dengan gembira setiap hari.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はなぜ新しいくつを買うことにしましたか。',
        questionId: 'Mengapa "saya" memutuskan untuk membeli sepatu baru?',
        options: [
          'まえのくつが小さくて硬く、足が痛くなったから',
          '友だちと同じ色のくつがほしかったから',
          'まえのくつを公園でなくしてしまったから',
          '来週、山の旅行へ行くことになったから',
        ],
        optionsId: [
          'Karena sepatu lama sempit dan keras sehingga kaki menjadi sakit',
          'Karena ingin sepatu dengan warna yang sama seperti teman',
          'Karena kehilangan sepatu lama di taman',
          'Karena minggu depan akan pergi berwisata ke gunung',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「今使っているくつは三年まえに買ったもので、少し小さくなっていました。底も硬くなっていたので、長く歩くと足が疲れやすかったです。」 dan jari kaki kanan sakit.',
      },
      {
        questionJp: '「わたし」は店の中で何をしましたか。',
        questionId: 'Apa yang dilakukan "saya" di dalam toko?',
        options: [
          '赤いくつと青いくつを買った',
          'サイズをはからないですぐ買った',
          '白いくつと黒いくつをはいて少し歩いた',
          '店員さんといっしょに公園を走った',
        ],
        optionsId: [
          'Membeli sepatu merah dan sepatu biru',
          'Langsung membeli tanpa mengukur ukuran',
          'Mencoba memakai sepatu putih dan hitam lalu berjalan sebentar',
          'Berlari di taman bersama pegawai toko',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis 「わたしは白いくつと黒いくつをはいて、店の中を少し歩きました。」 (Memakai sepatu putih dan hitam lalu berjalan sebentar di dalam toko).',
      },
      {
        questionJp: '白いくつは黒いくつと比べてどうでしたか。',
        questionId: 'Bagaimana sepatu putih dibandingkan dengan sepatu hitam?',
        options: [
          '黒いくつより安かった',
          '黒いくつより少し高かった',
          '黒いくつより重かった',
          '黒いくつより小さかった',
        ],
        optionsId: [
          'Lebih murah daripada sepatu hitam',
          'Sedikit lebih mahal daripada sepatu hitam',
          'Lebih berat daripada sepatu hitam',
          'Lebih kecil daripada sepatu hitam',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga disebutkan 「黒いくつより少し高かったですが、体にいいと思って白いくつを買いました。」 (Sedikit lebih mahal daripada sepatu hitam).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 5: Belajar Memasak Makanan Sehat Bersama Ibu
  // =========================================================================
  {
    title: 'Belajar Memasak Makanan Sehat Bersama Ibu',
    titleJp: '母といっしょに体にいい料理を作りました',
    paragraphs: [
      {
        jp: 'わたしは今年から一人で住んでいます。毎日学校やアルバイトがいそがしいので、よくコンビニのパンやお弁当を食べていました。でも、最近すぐにお腹がすいて、体も疲れやすくなりました。先週、母に電話で話すと、「野菜と魚をもっと食べたほうがいいよ」と言われました。それで、土曜日に母がわたしの家へ来て、料理を教えてくれることになりました。',
        id: 'Sejak tahun ini saya tinggal sendirian. Karena setiap hari sibuk dengan sekolah dan kerja paruh waktu, saya sering makan roti atau bento dari minimarket. Namun, akhir-akhir ini perut saya cepat lapar dan tubuh juga mudah lelah. Minggu lalu, saat berbicara dengan ibu di telepon, beliau berkata, "Sebaiknya kamu makan lebih banyak sayur dan ikan." Oleh karena itu, pada hari Sabtu ibu datang ke rumah saya untuk mengajari memasak.',
      },
      {
        jp: '土曜日の朝、母といっしょに近くのスーパーへ買い物に行きました。にんじん、たまねぎ、キャベツ、それに新鮮な魚を買いました。家へ帰ってから、まず手をきれいに洗って、野菜を切りました。母が「野菜は小さく切ると、早くやわらかくなるよ」と教えてくれました。わたしたちは野菜のスープと焼き魚を作りました。',
        id: 'Sabtu pagi, saya pergi berbelanja ke supermarket terdekat bersama ibu. Kami membeli wortel, bawang bombai, kubis, serta ikan segar. Setelah pulang ke rumah, pertama-tama kami mencuci tangan hingga bersih lalu memotong sayuran. Ibu memberi tahu, "Kalau sayur dipotong kecil-kecil, akan cepat empuk." Kami membuat sup sayuran dan ikan bakar.',
      },
      {
        jp: '昼ごはんに作った料理を食べてみると、とてもおいしかったです。コンビニのお弁当よりずっとあたたかくて、体の中から元気になりました。母は簡単な料理の作り方をノートに書いてくれました。「一週間に三回は自分で作ろうね」と約束しました。これからは健康な体のために、自分の料理を増やしたいです。',
        id: 'Ketika mencicipi masakan yang kami buat untuk makan siang, rasanya sangat enak. Jauh lebih hangat daripada bento minimarket, dan tubuh terasa bugar dari dalam. Ibu menuliskan cara membuat masakan sederhana di buku catatan. Kami berjanji, "Setidaknya tiga kali seminggu masak sendiri ya." Mulai sekarang, demi tubuh yang sehat, saya ingin lebih sering memasak sendiri.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はなぜ母に料理を教えてもらうことにしましたか。',
        questionId: 'Mengapa "saya" memutuskan untuk diajari memasak oleh ibu?',
        options: [
          '友だちの誕生日に料理を作りたいから',
          'コンビニの食事が多くて疲れやすくなったから',
          '新しいスーパーが家の近くにできたから',
          '学校の料理のテストがあるから',
        ],
        optionsId: [
          'Karena ingin memasak untuk ulang tahun teman',
          'Karena sering makan makanan minimarket dan tubuh mudah lelah',
          'Karena ada supermarket baru di dekat rumah',
          'Karena ada ujian memasak di sekolah',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis bahwa ia sering makan roti/bento minimarket, cepat lapar dan mudah lelah, lalu ibu menyarankan makan lebih banyak sayur dan ikan.',
      },
      {
        questionJp: '「わたし」と母は何を作りましたか。',
        questionId: 'Apa yang dibuat oleh "saya" dan ibu?',
        options: [
          'カレーとサラダ',
          'パンとたまご料理',
          '肉のにものとご飯',
          '野菜のスープと焼き魚',
        ],
        optionsId: [
          'Kari dan salad',
          'Roti dan masakan telur',
          'Semur daging dan nasi',
          'Sup sayuran dan ikan bakar',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua tertulis 「わたしたちは野菜のスープと焼き魚を作りました。」 (Kami membuat sup sayuran dan ikan bakar).',
      },
      {
        questionJp: '「わたし」は母と何を約束しましたか。',
        questionId: 'Apa yang dijanjikan "saya" kepada ibu?',
        options: [
          '毎日母に電話をすること',
          '一週間に三回は自分で料理を作ること',
          '毎週土曜日に母の家へ行くこと',
          'コンビニへぜんぜん行かないこと',
        ],
        optionsId: [
          'Menelepon ibu setiap hari',
          'Memasak sendiri tiga kali dalam seminggu',
          'Pergi ke rumah ibu setiap hari Sabtu',
          'Tidak pergi ke minimarket sama sekali',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga disebutkan 「『一週間に三回は自分で作ろうね』と約束しました。」 (Berjanji untuk memasak sendiri tiga kali seminggu).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 6: Beristirahat di Ruang UKS Saat Pusing di Sekolah
  // =========================================================================
  {
    title: 'Beristirahat di Ruang UKS Saat Pusing di Sekolah',
    titleJp: '学校で頭が痛くなって保健室で休みました',
    paragraphs: [
      {
        jp: 'きのうの夜、わたしは数学のテストのために、夜中の二時まで勉強しました。今朝は六時に起きたので、とても眠かったです。朝ごはんを食べる時間がなくて、牛乳だけ飲んで学校へ行きました。一時間目と二時間目はだいじょうぶでしたが、三時間目の途中で頭が痛くなりました。顔も少し熱くなって、黒板の字がよく見えなくなりました。',
        id: 'Kemarin malam, saya belajar sampai jam dua tengah malam untuk ujian matematika. Karena pagi ini bangun jam enam, saya sangat mengantuk. Tidak ada waktu untuk sarapan, jadi saya hanya minum susu lalu pergi ke sekolah. Pelajaran jam pertama dan kedua baik-baik saja, tetapi di tengah pelajaran jam ketiga kepala saya mulai sakit. Wajah saya juga terasa sedikit panas dan huruf di papan tulis tidak terlihat jelas.',
      },
      {
        jp: 'わたしは先生に話して、保健室へ行きました。保健室の先生は「顔が少し白いよ。まず熱をはかりましょう」と言いました。熱は三十七度二分あって、少し高かったです。先生はわたしに水を一杯くれて、「ベッドで少し休んでね」と言いました。わたしはベッドに横になって、一時間ぐらいぐっすり寝ました。',
        id: 'Saya melapor kepada guru lalu pergi ke ruang UKS. Guru UKS berkata, "Wajahmu agak pucat. Pertama-tama mari kita ukur suhu tubuhmu." Suhu tubuh saya 37,2 derajat, sedikit tinggi. Guru memberi saya segelas air dan berkata, "Istirahatlah sebentar di tempat tidur ya." Saya berbaring di tempat tidur dan tidur pulas sekitar satu jam.',
      },
      {
        jp: '目がさめると、頭の痛みはなくなって、気分もよくなっていました。先生はもう一度熱をはかってくれて、三十六度六分になっていました。「寝不足と朝ごはんを食べなかったのが原因だね」と先生が言いました。その日は昼ごはんを食べてから、早めにおうちへ帰りました。これからはテストのまえでも、ちゃんと寝て朝ごはんを食べたいです。',
        id: 'Ketika terbangun, sakit kepala saya sudah hilang dan perasaan juga membaik. Guru mengukur suhu tubuh saya sekali lagi dan sudah turun menjadi 36,6 derajat. Guru berkata, "Penyebabnya adalah kurang tidur dan tidak sarapan ya." Hari itu, setelah makan siang saya pulang ke rumah lebih awal. Mulai sekarang, meskipun sebelum ujian, saya ingin tidur cukup dan makan sarapan dengan baik.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」は今朝、学校へ行くまえに何を食べたり飲んだりしましたか。',
        questionId: 'Apa yang dimakan atau diminum "saya" pagi ini sebelum pergi ke sekolah?',
        options: [
          'パンと卵だけ食べた',
          '牛乳だけ飲んだ',
          'ご飯とみそ汁を食べた',
          '何も食べないで何も飲まなかった',
        ],
        optionsId: [
          'Hanya makan roti dan telur',
          'Hanya minum susu',
          'Makan nasi dan sup miso',
          'Tidak makan dan tidak minum apa pun',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「朝ごはんを食べる時間がなくて、牛乳だけ飲んで学校へ行きました。」 (Tidak ada waktu sarapan, hanya minum susu).',
      },
      {
        questionJp: '「わたし」はいつ頭が痛くなりましたか。',
        questionId: 'Kapan kepala "saya" mulai sakit?',
        options: [
          '朝、家で起きたとき',
          '一時間目のまえ',
          '三時間目の途中',
          '昼ごはんのあと',
        ],
        optionsId: [
          'Pagi hari saat bangun di rumah',
          'Sebelum jam pelajaran pertama',
          'Di tengah jam pelajaran ketiga',
          'Setelah makan siang',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama disebutkan 「三時間目の途中で頭が痛くなりました。」 (Di tengah jam pelajaran ketiga kepala mulai sakit).',
      },
      {
        questionJp: '保健室の先生は、頭が痛くなった原因は何だと言いましたか。',
        questionId: 'Menurut guru UKS, apa penyebab sakit kepala tersebut?',
        options: [
          'かぜをひいたこと',
          '運動をしすぎたこと',
          '水を飲みすぎたこと',
          '寝不足と朝ごはんを食べなかったこと',
        ],
        optionsId: [
          'Masuk angin',
          'Terlalu banyak berolahraga',
          'Terlalu banyak minum air',
          'Kurang tidur dan tidak makan sarapan',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「『寝不足と朝ごはんを食べなかったのが原因だね』と先生が言いました。」 (Penyebabnya kurang tidur dan tidak sarapan).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 7: Merawat Kulit Tangan di Musim Dingin
  // =========================================================================
  {
    title: 'Merawat Kulit Tangan di Musim Dingin',
    titleJp: '冬に手の肌を大切にしています',
    paragraphs: [
      {
        jp: '十二月になって、毎日とても寒くなりました。冬は空気がかわいているので、わたしの手はすぐに荒れてしまいます。とくに、台所で冷たい水を使って食器を洗うと、指の先が赤くなって痛みます。去年は何もしなかったので、手の皮がむけてとても困りました。それで、今年は十一月から手のケアをしっかり始めています。',
        id: 'Memasuki bulan Desember, setiap hari menjadi sangat dingin. Karena udara di musim dingin kering, tangan saya cepat menjadi kasar. Terutama ketika mencuci piring memakai air dingin di dapur, ujung jari menjadi merah dan terasa perih. Tahun lalu saya tidak melakukan apa-apa sehingga kulit tangan mengelupas dan saya sangat kerepotan. Oleh karena itu, tahun ini sejak bulan November saya mulai merawat tangan dengan sungguh-sungguh.',
      },
      {
        jp: 'まず、食器を洗うときは冷たい水ではなくて、あたたかいお湯を使うようにしています。洗い終わったら、すぐにやわらかいタオルで手の水をきれいにふきます。それから、いいにおいのするハンドクリームを指の間までよくぬります。外へ出るときは、風が手に当たらないように、あたたかい手袋をしています。小さいクリームはかばんの中にも入れています。',
        id: 'Pertama, saat mencuci piring saya membiasakan memakai air hangat, bukan air dingin. Setelah selesai mencuci, saya segera mengelap air di tangan hingga bersih dengan handuk lembut. Setelah itu, saya mengoleskan krim tangan yang wangi dengan baik sampai ke sela-sela jari. Saat keluar rumah, saya memakai sarung tangan hangat agar angin tidak mengenai tangan. Krim ukuran kecil juga saya simpan di dalam tas.',
      },
      {
        jp: '夜寝るまえにも、もう一度ハンドクリームをたっぷりぬっています。このケアを続けているので、今年は手がぜんぜん痛くなりません。友だちにも「冬なのに手がきれいだね」と言われました。毎日少しの時間だけですが、続けることが大切だと思いました。春になるまで、この習慣を続けたいです。',
        id: 'Sebelum tidur malam pun, saya mengoleskan krim tangan banyak-banyak sekali lagi. Karena terus melakukan perawatan ini, tahun ini tangan saya sama sekali tidak sakit. Teman saya juga berkata, "Padahal musim dingin, tapi tanganmu halus ya." Meski hanya butuh sedikit waktu setiap hari, saya merasa terus melakukannya itu penting. Sampai musim semi tiba, saya ingin melanjutkan kebiasaan ini.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」の手は、どんなときにとくに赤くなって痛みますか。',
        questionId: 'Kapan tangan "saya" terutama menjadi merah dan perih?',
        options: [
          '冷たい水で食器を洗うとき',
          '外で友だちと話すとき',
          '夜おそくに本を読むとき',
          'あたたかいお風呂に入るとき',
        ],
        optionsId: [
          'Saat mencuci piring dengan air dingin',
          'Saat berbicara dengan teman di luar',
          'Saat membaca buku larut malam',
          'Saat berendam di air hangat',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「とくに、台所で冷たい水を使って食器を洗うと、指の先が赤くなって痛みます。」 (Terutama saat mencuci piring dengan air dingin di dapur).',
      },
      {
        questionJp: '「わたし」は外へ出るとき、手のケアのために何をしていますか。',
        questionId: 'Apa yang dilakukan "saya" untuk merawat tangan saat keluar rumah?',
        options: [
          '手を冷たい水で洗う',
          'あたたかい手袋をする',
          '大きいタオルを持つ',
          'ポケットに氷を入れる',
        ],
        optionsId: [
          'Mencuci tangan dengan air dingin',
          'Memakai sarung tangan hangat',
          'Membawa handuk besar',
          'Memasukkan es ke dalam saku',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan 「外へ出るときは、風が手に当たらないように、あたたかい手袋をしています。」 (Saat keluar rumah memakai sarung tangan hangat).',
      },
      {
        questionJp: '「わたし」はいつまでこのケアを続けたいと思っていますか。',
        questionId: 'Sampai kapan "saya" ingin melanjutkan perawatan ini?',
        options: [
          '十二月が終わるまで',
          '来週の日曜日まで',
          '夏休みになるまで',
          '春になるまで',
        ],
        optionsId: [
          'Sampai bulan Desember berakhir',
          'Sampai hari Minggu minggu depan',
          'Sampai liburan musim panas tiba',
          'Sampai musim semi tiba',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「春になるまで、この習慣を続けたいです。」 (Ingin melanjutkan kebiasaan ini sampai musim semi tiba).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 8: Bermain Bulu Tangkis untuk Melatih Tangan dan Kaki
  // =========================================================================
  {
    title: 'Bermain Bulu Tangkis untuk Melatih Tangan dan Kaki',
    titleJp: '手と足の運動のためにバドミントンをしています',
    paragraphs: [
      {
        jp: 'わたしは会社の仕事で、毎日パソコンの前に座っています。運動不足になっていたので、何かスポーツを始めたいと思いました。一人で走るのは少しさびしいから、友だちといっしょにできるスポーツを探しました。会社の同僚のたなかさんに話すと、「バドミントンをしませんか」とさそわれました。わたしは学生のときに少ししたことがあったので、すぐにお願いしました。',
        id: 'Dalam pekerjaan kantor, setiap hari saya duduk di depan komputer. Karena kurang berolahraga, saya ingin memulai suatu olahraga. Karena berlari sendirian agak sepi, saya mencari olahraga yang bisa dilakukan bersama teman. Ketika berbicara dengan rekan kerja saya, Tanaka, ia mengajak, "Mau main bulu tangkis?" Karena dulu saat pelajar saya pernah bermain sedikit, saya langsung menyetujuinya.',
      },
      {
        jp: 'わたしたちは毎週水曜日の夜、町の体育館で一時間半バドミントンをしています。始めるまえに、けがをしないように十分ぐらい体と腕をのばします。バドミントンは腕や肩だけでなく、足もたくさん動かすスポーツです。最初のころは三十分で息が切れて、次の日に腕が痛くなりました。でも、二か月続けてからは、体がだんだん強くなってきました。',
        id: 'Setiap Rabu malam, kami bermain bulu tangkis selama satu setengah jam di gedung olahraga kota. Sebelum mulai, kami meregangkan tubuh dan lengan selama sekitar sepuluh menit agar tidak cedera. Bulu tangkis bukan hanya menggerakkan lengan dan bahu, tetapi juga banyak menggerakkan kaki. Pada awalnya, dalam tiga puluh menit napas sudah terengah-engah dan keesokan harinya lengan terasa sakit. Namun, setelah terus bermain selama dua bulan, tubuh saya perlahan menjadi lebih kuat.',
      },
      {
        jp: 'たくさん汗をかいたあとに飲む水は、本当においしいです。水曜日の夜は体が気持ちよく疲れて、いつもより早くぐっすり眠れます。木曜日の朝は頭がすっきりして、会社の仕事もよく進みます。最近は他の同僚も二人入って、四人で楽しく試合をしています。これからも毎週水曜日のバドミントンを続けたいです。',
        id: 'Air yang diminum setelah banyak berkeringat rasanya sungguh enak. Pada Rabu malam tubuh terasa lelah dengan nyaman sehingga saya bisa tidur nyenyak lebih cepat daripada biasanya. Kamis pagi kepala terasa segar dan pekerjaan kantor pun berjalan lancar. Akhir-akhir ini dua rekan kerja lainnya juga ikut bergabung sehingga kami berempat bertanding dengan seru. Ke depannya pun saya ingin terus bermain bulu tangkis setiap Rabu.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はなぜ一人で走らないで、バドミントンを始めましたか。',
        questionId: 'Mengapa "saya" memilih mulai bermain bulu tangkis daripada berlari sendirian?',
        options: [
          '一人で走るのはさびしくて、友だちとできるスポーツがよかったから',
          '家の近くに走る道がぜんぜんないから',
          'たなかさんにラケットをもらったから',
          '足が痛くて走ることができないから',
        ],
        optionsId: [
          'Karena berlari sendirian sepi dan ingin olahraga bersama teman',
          'Karena di dekat rumah sama sekali tidak ada jalan untuk berlari',
          'Karena diberi raket oleh Tanaka',
          'Karena kaki sakit sehingga tidak bisa berlari',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「一人で走るのは少しさびしいから、友だちといっしょにできるスポーツを探しました。」 lalu diajak Tanaka bermain bulu tangkis.',
      },
      {
        questionJp: 'バドミントンを始めるまえに、何をしていますか。',
        questionId: 'Apa yang dilakukan sebelum mulai bermain bulu tangkis?',
        options: [
          '体育館のまわりを走る',
          '水を三杯飲む',
          '十分ぐらい体と腕をのばす',
          '四人でルールを話し合う',
        ],
        optionsId: [
          'Berlari mengelilingi gedung olahraga',
          'Minum tiga gelas air',
          'Meregangkan tubuh dan lengan sekitar sepuluh menit',
          'Mendiskusikan aturan berempat',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis 「始めるまえに、けがをしないように十分ぐらい体と腕をのばします。」 (Meregangkan tubuh dan lengan sekitar sepuluh menit).',
      },
      {
        questionJp: '最近は、何人でバドミントンをしていますか。',
        questionId: 'Akhir-akhir ini, berapa orang yang bermain bulu tangkis bersama?',
        options: [
          '二人',
          '三人',
          '五人',
          '四人',
        ],
        optionsId: [
          'Dua orang',
          'Tiga orang',
          'Lima orang',
          'Empat orang',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「最近は他の同僚も二人入って、四人で楽しく試合をしています。」 (Sekarang berempat bertanding dengan seru).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 9: Menjaga Postur Duduk Saat Belajar di Meja
  // =========================================================================
  {
    title: 'Menjaga Postur Duduk Saat Belajar di Meja',
    titleJp: '机で勉強するときの座り方に気をつけています',
    paragraphs: [
      {
        jp: 'わたしは今、日本語の試験のために毎日家で二時間ぐらい勉強しています。先月、勉強が終わるといつも首と腰が痛くなりました。どうして痛くなるのかわからなくて、兄に相談しました。兄はわたしが勉強しているところを見て、「背中が丸くなっているよ」と言いました。それに、わたしのいすは机より少し低すぎました。',
        id: 'Saat ini saya belajar sekitar dua jam setiap hari di rumah untuk ujian bahasa Jepang. Bulan lalu, setiap selesai belajar leher dan pinggang saya selalu terasa sakit. Karena tidak tahu mengapa terasa sakit, saya berkonsultasi dengan kakak laki-laki. Kakak melihat saat saya belajar lalu berkata, "Punggungmu membungkuk lho." Selain itu, kursi saya memang agak terlalu rendah dibanding meja.',
      },
      {
        jp: 'それで、兄といっしょにいすの高さを直して、背中をまっすぐにして座るようにしました。また、腰が痛くならないように、いすにやわらかいクッションを置きました。本を読むときは、顔が机に近すぎないように気をつけています。それから、一時間勉強したら、必ず五分休むことにしました。休むときは立って、両腕を上にのばしたり、首をゆっくり回したりしています。',
        id: 'Oleh karena itu, bersama kakak saya memperbaiki tinggi kursi dan mulai duduk dengan punggung tegak. Selain itu, agar pinggang tidak sakit, saya meletakkan bantal empuk di kursi. Saat membaca buku, saya berhati-hati agar wajah tidak terlalu dekat dengan meja. Kemudian, setiap selesai belajar satu jam, saya memutuskan pasti beristirahat lima menit. Saat istirahat saya berdiri, mengangkat kedua lengan ke atas, dan memutar leher pelan-pelan.',
      },
      {
        jp: 'この方法を始めて二週間ぐらい経ちました。今では、二時間勉強しても首や腰がぜんぜん痛くなりません。目が疲れることもまえよりずっと少なくなりました。体が楽なので、日本語の漢字もまえよりよく覚えられるようになりました。これからも座り方に気をつけて、楽しく勉強したいです。',
        id: 'Sudah sekitar dua minggu sejak saya memulai cara ini. Sekarang, meskipun belajar dua jam, leher dan pinggang saya sama sekali tidak sakit. Mata saya juga jauh lebih jarang lelah dibanding sebelumnya. Karena tubuh terasa nyaman, saya pun bisa menghafal kanji bahasa Jepang lebih baik daripada dulu. Mulai sekarang saya ingin terus memperhatikan cara duduk dan belajar dengan menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: '兄は、「わたし」の勉強のしかたを見て何と言いましたか。',
        questionId: 'Apa yang dikatakan kakak laki-laki setelah melihat cara belajar "saya"?',
        options: [
          '部屋が少し暗いよ',
          '背中が丸くなっているよ',
          '勉強の時間が長すぎるよ',
          'もっと大きい机を買ったほうがいいよ',
        ],
        optionsId: [
          'Kamarnya agak gelap',
          'Punggungmu membungkuk',
          'Waktu belajarnya terlalu lama',
          'Sebaiknya membeli meja yang lebih besar',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「兄はわたしが勉強しているところを見て、『背中が丸くなっているよ』と言いました。」 (Kakak berkata punggungnya membungkuk).',
      },
      {
        questionJp: '「わたし」は一時間勉強したあと、何をしていますか。',
        questionId: 'Apa yang dilakukan "saya" setelah belajar selama satu jam?',
        options: [
          'ベッドで三十分寝る',
          '外へ出て十分走る',
          '五分休んで立って腕をのばしたり首を回したりする',
          'あたたかいコーヒーを作って飲む',
        ],
        optionsId: [
          'Tidur di tempat tidur selama tiga puluh menit',
          'Keluar rumah dan berlari sepuluh menit',
          'Istirahat lima menit, berdiri, meregangkan lengan dan memutar leher',
          'Membuat dan minum kopi hangat',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis 「一時間勉強したら、必ず五分休むことにしました。休むときは立って、両腕を上にのばしたり、首をゆっくり回したりしています。」.',
      },
      {
        questionJp: '新しい方法を始めてから、勉強はどうなりましたか。',
        questionId: 'Bagaimana hasil belajarnya setelah memulai cara baru tersebut?',
        options: [
          '日本語の漢字をまえよりよく覚えられるようになった',
          '勉強の時間が一時間だけになった',
          '首はよくなったが、まだ腰が痛い',
          '目がまえより疲れやすくなった',
        ],
        optionsId: [
          'Bisa menghafal kanji bahasa Jepang lebih baik daripada sebelumnya',
          'Waktu belajar hanya menjadi satu jam saja',
          'Leher sudah membaik tetapi pinggang masih sakit',
          'Mata menjadi lebih mudah lelah daripada sebelumnya',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「体が楽なので、日本語の漢字もまえよりよく覚えられるようになりました。」 (Karena tubuh nyaman, bisa menghafal kanji lebih baik daripada dulu).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 10: Membawa Bekal Sehat dan Minum Air Putih di Kantor
  // =========================================================================
  {
    title: 'Membawa Bekal Sehat dan Minum Air Putih di Kantor',
    titleJp: '会社へ体にいいお弁当と水を持って行きます',
    paragraphs: [
      {
        jp: 'わたしはまえ、会社で毎日あまいコーヒーを三杯ぐらい飲んでいました。昼ごはんも、いつも会社の近くの店でラーメンや揚げ物を食べていました。でも、三か月まえから、午後になるとお腹の調子が悪くなることが増えました。それに、体重もすこし増えてしまいました。そこで、会社の健康診断のあとで、毎日の食事を見直すことにしました。',
        id: 'Dulu, di kantor saya setiap hari minum kopi manis sekitar tiga cangkir. Untuk makan siang pun, saya selalu makan ramen atau gorengan di kedai dekat kantor. Namun, sejak tiga bulan lalu, ketika sore tiba kondisi perut saya semakin sering tidak enak. Selain itu, berat badan saya juga sedikit bertambah. Oleh karena itu, setelah pemeriksaan kesehatan kantor, saya memutuskan untuk meninjau ulang pola makan harian.',
      },
      {
        jp: '今は朝すこし早く起きて、自分でお弁当を作っています。お弁当には、ご飯、卵焼き、野菜の炒め物、それに小さいトマトを入れています。飲み物は、あまいコーヒーをやめて、きれいな水を水筒に入れて持って行きます。コーヒーが飲みたいときは、砂糖を入れないでお昼のあとに一杯だけ飲みます。最初は朝起きるのがたいへんでしたが、今は十五分で楽しく作れます。',
        id: 'Sekarang saya bangun sedikit lebih pagi dan membuat bekal sendiri. Di dalam bekal, saya memasukkan nasi, telur dadar, tumis sayuran, serta tomat kecil. Untuk minuman, saya berhenti minum kopi manis dan membawa air putih bersih di dalam termos. Jika ingin minum kopi, saya hanya minum satu cangkir setelah makan siang tanpa gula. Awalnya bangun pagi terasa berat, tetapi sekarang saya bisa membuatnya dengan senang dalam lima belas menit.',
      },
      {
        jp: 'この生活を始めてから、お腹の調子がとてもよくなりました。午後も眠くなりにくくて、元気に仕事ができています。また、毎日外で食べなくなったので、お金も少し貯まりました。会社の友だちもわたしのきれいなお弁当を見て、「おいしそうだね」と言ってくれます。これからも体にいい食事を続けて、健康を守りたいです。',
        id: 'Sejak memulai gaya hidup ini, kondisi perut saya menjadi sangat baik. Pada sore hari pun saya tidak mudah mengantuk dan bisa bekerja dengan bugar. Selain itu, karena tidak lagi makan di luar setiap hari, uang saya juga sedikit terkumpul. Teman-teman kantor pun melihat bekal saya yang rapi dan berkata, "Kelihatannya enak ya." Ke depannya saya ingin terus menjaga pola makan sehat demi melindungi kesehatan.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はなぜ毎日の食事を見直すことにしましたか。',
        questionId: 'Mengapa "saya" memutuskan untuk meninjau ulang pola makan hariannya?',
        options: [
          '会社の近くの店が休みになったから',
          'お腹の調子が悪くなることが増えて体重も増えたから',
          '友だちといっしょにお弁当を作る約束をしたから',
          '料理の学校へ通い始めたから',
        ],
        optionsId: [
          'Karena kedai dekat kantor tutup',
          'Karena perut semakin sering tidak enak dan berat badan bertambah',
          'Karena berjanji membuat bekal bersama teman',
          'Karena mulai bersekolah di sekolah memasak',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「午後になるとお腹の調子が悪くなることが増えました。それに、体重もすこし増えてしまいました。」 (Perut sering tidak enak dan berat badan bertambah).',
      },
      {
        questionJp: '「わたし」は今、コーヒーをどのくらい飲んでいますか。',
        questionId: 'Sekarang seberapa banyak "saya" minum kopi?',
        options: [
          '毎日あまいコーヒーを三杯飲む',
          'ぜんぜん飲まない',
          'お昼のあとに砂糖を入れないで一杯だけ飲む',
          '朝と夜に二杯ずつ飲む',
        ],
        optionsId: [
          'Minum tiga cangkir kopi manis setiap hari',
          'Tidak minum sama sekali',
          'Hanya minum satu cangkir tanpa gula setelah makan siang',
          'Minum masing-masing dua cangkir pagi dan malam',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis 「コーヒーが飲みたいときは、砂糖を入れないでお昼のあとに一杯だけ飲みます。」 (Jika ingin minum kopi, hanya satu cangkir tanpa gula setelah makan siang).',
      },
      {
        questionJp: '自分で弁当を作るようになって、体のほかにどんないいことがありましたか。',
        questionId: 'Selain untuk tubuh, hal baik apa lagi yang terjadi sejak membuat bekal sendiri?',
        options: [
          'お金が少し貯まった',
          '会社に早く着くようになった',
          '朝おそくまで寝られるようになった',
          'ラーメンの作り方が上手になった',
        ],
        optionsId: [
          'Uang sedikit terkumpul',
          'Bisa tiba di kantor lebih cepat',
          'Bisa tidur sampai siang',
          'Menjadi pandai membuat ramen',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga disebutkan 「毎日外で食べなくなったので、お金も少し貯まりました。」 (Karena tidak makan di luar setiap hari, uang juga sedikit terkumpul).',
      },
    ],
    level: 'medium',
  },
];
