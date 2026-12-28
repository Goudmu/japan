import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_TIME_PART3: QuizReadingRaw[] = [
  {
    title: 'Kejutan Ulang Tahun Ibu di Hari Minggu',
    titleJp: '日曜日の母の誕生日',
    paragraphs: [
      {
        jp: '今月の二十日は母の誕生日です。ちょうど日曜日なので、家族みんなで家でお祝いすることにしました。去年の誕生日は父が仕事で忙しかったから、外で晩ごはんを食べただけでした。でも、今年は父も休みですから、朝からみんなでじゅんびができます。私は前の日に駅の近くの店で、母の好きな白い花を買っておきました。',
        id: 'Tanggal 20 bulan ini adalah hari ulang tahun ibu. Karena kebetulan hari Minggu, kami sekeluarga memutuskan merayakannya di rumah. Pada ulang tahun tahun lalu, karena ayah sibuk bekerja, kami hanya makan malam di luar. Namun, tahun ini ayah juga libur, jadi sejak pagi kami semua bisa bersiap-siap. Sehari sebelumnya, saya sudah membeli bunga putih kesukaan ibu di toko dekat stasiun.',
      },
      {
        jp: '日曜日の午前十時に、父と弟と三人でスーパーへ買い物に行きました。昼ごはんのあと、母が図書館へ出かけた間に、みんなで料理とケーキを作りました。父は美味しいカレーを作って、弟はサラダを用意しました。私はテーブルの上に花をかざって、きれいな紙でかざりつけもしました。夕方五時ごろにすべてのじゅんびが終わりました。',
        id: 'Pada pukul 10.00 pagi hari Minggu, saya pergi berbelanja ke supermarket bertiga bersama ayah dan adik laki-laki. Setelah makan siang, selagi ibu pergi ke perpustakaan, kami semua membuat masakan dan kue. Ayah memasak kari yang enak, dan adik menyiapkan salad. Saya menghias bunga di atas meja dan juga membuat dekorasi dengan kertas yang indah. Sekitar pukul 05.00 sore, semua persiapan selesai.',
      },
      {
        jp: '五時半に母が家へ帰ってきました。玄関のドアを開けたとき、みんなで大きな声で「お誕生日おめでとう」と言いました。母はとてもびっくりして、うれしそうに笑いました。夜六時から九時まで、みんなで楽しくご飯を食べてたくさん話しました。とてもあたたかい一日になって、家族みんなが笑顔になりました。',
        id: 'Pukul 05.30 ibu pulang ke rumah. Ketika membuka pintu masuk, kami semua berkata dengan suara lantang, "Selamat ulang tahun". Ibu sangat terkejut dan tersenyum dengan gembira. Dari pukul 06.00 sampai 09.00 malam, kami semua makan bersama dengan gembira dan banyak mengobrol. Hari itu menjadi hari yang sangat hangat, dan seluruh keluarga tersenyum bahagia.',
      },
    ],
    questions: [
      {
        questionJp: '去年の母の誕生日に、家族は何をしましたか。',
        questionId: 'Apa yang dilakukan keluarga pada ulang tahun ibu tahun lalu?',
        options: [
          '家でケーキを作りました。',
          '外で晩ごはんを食べただけでした。',
          'みんなでスーパーへ行きました。',
          '母と図書館へ行きました。',
        ],
        optionsId: [
          'Membuat kue di rumah.',
          'Hanya makan malam di luar.',
          'Pergi ke supermarket bersama-sama.',
          'Pergi ke perpustakaan bersama ibu.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「去年の誕生日は父が仕事で忙しかったから、外で晩ごはんを食べただけでした。」 (Pada ulang tahun tahun lalu, karena ayah sibuk bekerja, kami hanya makan malam di luar).',
      },
      {
        questionJp: '家族が料理やケーキを作ったのはいつですか。',
        questionId: 'Kapan keluarga membuat masakan dan kue?',
        options: [
          '日曜日の午前十時です。',
          '前の日の夕方です。',
          '夜六時から九時までです。',
          '昼ごはんのあと、母が図書館へ出かけた間です。',
        ],
        optionsId: [
          'Pukul 10.00 pagi hari Minggu.',
          'Sore sehari sebelumnya.',
          'Dari pukul 06.00 sampai 09.00 malam.',
          'Setelah makan siang, selagi ibu pergi ke perpustakaan.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「昼ごはんのあと、母が図書館へ出かけた間に、みんなで料理とケーキを作りました。」 (Setelah makan siang, selagi ibu pergi ke perpustakaan, kami semua membuat masakan dan kue).',
      },
      {
        questionJp: '母は何時に家へ帰ってきましたか。',
        questionId: 'Pukul berapa ibu pulang ke rumah?',
        options: [
          '夕方五時半です。',
          '夕方五時ごろです。',
          '夜六時です。',
          '夜九時です。',
        ],
        optionsId: [
          'Pukul 05.30 sore.',
          'Sekitar pukul 05.00 sore.',
          'Pukul 06.00 malam.',
          'Pukul 09.00 malam.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「五時半に母が家へ帰ってきました。」 (Pukul 05.30 ibu pulang ke rumah). Pukul 05.00 adalah saat persiapan selesai.',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Jadwal Toko Roti Kecil di Dekat Stasiun',
    titleJp: '駅の近くのパン屋の毎日',
    paragraphs: [
      {
        jp: '私の家の近くに、小さくて人気のあるパン屋があります。お店の人は毎朝四時に起きて、美味しいパンを焼き始めます。お店が開くのは午前七時です。朝七時半ごろには、会社へ行く人や学生がたくさん買いに来ます。あたたかいパンのいいにおいが店の外まで広がっています。',
        id: 'Di dekat rumah saya ada toko roti kecil yang populer. Pemilik toko bangun pukul 04.00 setiap pagi dan mulai memanggang roti yang enak. Toko buka pada pukul 07.00 pagi. Sekitar pukul 07.30 pagi, banyak pekerja kantor dan pelajar datang membeli. Aroma harum roti hangat menyebar hingga ke luar toko.',
      },
      {
        jp: '昼の十二時ごろが一番にぎやかな時間です。サンドイッチやカレーパンはすぐになくなってしまいます。午後は少し静かになりますが、夕方四時ごろになるとまたお客さんが増えます。お店は午後七時に閉まりますが、パンが全部売れたら早く閉まることもあります。毎週水曜日が休みなので、火曜日の夕方にたくさん買う人もいます。',
        id: 'Sekitar pukul 12.00 siang adalah waktu yang paling ramai. Roti lapis dan roti kari langsung habis terjual. Pada siang hari agak sedikit tenang, tetapi saat sekitar pukul 04.00 sore pelanggan bertambah lagi. Toko tutup pada pukul 07.00 malam, tetapi jika semua roti habis terjual, kadang tutup lebih awal. Karena setiap hari Rabu libur, ada juga orang yang membeli banyak pada Selasa sore.',
      },
      {
        jp: 'このお店では、季節によってちがうパンを楽しむことができます。春にはいちごのパン、夏にはつめたいクリームパンが人気です。秋は甘いさつまいものパンが出ますし、冬はあたたかいシチューと合うパンが並びます。私は毎週土曜日の朝にここへ来て、家族の朝ごはんを買うのが楽しみです。来週の土曜日も早起きして買いに行くつもりです。',
        id: 'Di toko ini, kita bisa menikmati roti yang berbeda sesuai musim. Pada musim semi roti stroberi, dan pada musim panas roti krim dingin sangat populer. Pada musim gugur muncul roti ubi manis, dan pada musim dingin berjajar roti yang cocok dengan sup kental hangat. Saya menantikan datang ke sini setiap Sabtu pagi untuk membeli sarapan keluarga. Sabtu minggu depan juga saya berencana bangun pagi dan pergi membelinya.',
      },
    ],
    questions: [
      {
        questionJp: 'パン屋は何時に開きますか。',
        questionId: 'Pukul berapa toko roti buka?',
        options: [
          '毎朝四時です。',
          '午前七時半です。',
          '午前七時です。',
          '昼の十二時です。',
        ],
        optionsId: [
          'Pukul 04.00 setiap pagi.',
          'Pukul 07.30 pagi.',
          'Pukul 07.00 pagi.',
          'Pukul 12.00 siang.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「お店が開くのは午前七時です。」 (Toko buka pada pukul 07.00 pagi). Pukul 04.00 adalah waktu pemilik toko bangun.',
      },
      {
        questionJp: 'このパン屋の休みはいつですか。',
        questionId: 'Kapan hari libur toko roti ini?',
        options: [
          '毎週水曜日です。',
          '毎週火曜日です。',
          '毎週土曜日です。',
          '毎週日曜日です。',
        ],
        optionsId: [
          'Setiap hari Rabu.',
          'Setiap hari Selasa.',
          'Setiap hari Sabtu.',
          'Setiap hari Minggu.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「毎週水曜日が休みなので、火曜日の夕方にたくさん買う人もいます。」 (Karena setiap hari Rabu libur, ada juga orang yang membeli banyak pada Selasa sore).',
      },
      {
        questionJp: '秋にはどんなパンが出ますか。',
        questionId: 'Roti seperti apa yang muncul pada musim gugur?',
        options: [
          'いちごのパンです。',
          'つめたいクリームパンです。',
          'シチューと合うパンです。',
          '甘いさつまいものパンです。',
        ],
        optionsId: [
          'Roti stroberi.',
          'Roti krim dingin.',
          'Roti yang cocok dengan sup kental.',
          'Roti ubi manis.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「秋は甘いさつまいものパンが出ます」 (Pada musim gugur muncul roti ubi manis).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Kenangan Kemarin Lusa hingga Rencana Lusa',
    titleJp: 'おとといからあさってまでの予定',
    paragraphs: [
      {
        jp: '今週はとても予定が多くて、毎日があっという間に過ぎます。おとといは火曜日で、午後から大学の友達と図書館で勉強しました。夜七時ごろまで漢字や文法を練習したので、少しつかれました。昨日の水曜日は朝から強い雨が降りました。ですから、授業が終わってからまっすぐ家へ帰って、部屋を掃除しました。',
        id: 'Minggu ini jadwal sangat padat sehingga setiap hari berlalu begitu cepat. Kemarin lusa adalah hari Selasa, dan sejak siang saya belajar di perpustakaan bersama teman universitas. Karena berlatih kanji dan tata bahasa sampai sekitar pukul 07.00 malam, saya agak lelah. Kemarin hari Rabu turun hujan deras sejak pagi. Oleh karena itu, setelah kuliah selesai saya langsung pulang ke rumah dan membersihkan kamar.',
      },
      {
        jp: '今日の木曜日はいい天気になりました。午前中に二つの授業に出て、昼ごはんは友達と食堂で食べました。午後はアルバイトがないので、夕方から駅前の本屋へ行って新しい辞書を買いました。今夜は十時までに宿題を終わらせて、早く寝るつもりです。明日は朝早く出かけなければなりませんから。',
        id: 'Hari ini hari Kamis cuacanya menjadi cerah. Pada pagi hari saya mengikuti dua kelas, lalu makan siang bersama teman di kantin. Karena siang hari tidak ada kerja paruh waktu, sejak sore saya pergi ke toko buku depan stasiun dan membeli kamus baru. Malam ini saya berencana menyelesaikan PR paling lambat pukul 10.00 dan tidur cepat. Karena besok saya harus pergi keluar pagi-pagi sekali.',
      },
      {
        jp: '明日の金曜日は午前八時に家を出て、先生と博物館へ見学に行きます。夕方四時ごろに終わる予定なので、帰りに美味しいコーヒーを飲みたいです。そして、あさっての土曜日はやっと休みです。あさっては午前中ゆっくり寝て、午後から家族に電話をかけようと思っています。忙しい一週間ですが、休みの日が楽しみです。',
        id: 'Besok hari Jumat saya akan keluar rumah pukul 08.00 pagi untuk pergi berkunjung ke museum bersama guru. Karena rencananya selesai sekitar pukul 04.00 sore, saat pulang saya ingin minum kopi yang enak. Lalu, lusa hari Sabtu akhirnya libur. Lusa saya berencana tidur santai di pagi hari, dan mulai siang hari menelepon keluarga. Ini minggu yang sibuk, tetapi saya menantikan hari libur.',
      },
    ],
    questions: [
      {
        questionJp: '「私」は昨日の授業のあと、何をしましたか。',
        questionId: 'Apa yang dilakukan "saya" setelah kuliah kemarin?',
        options: [
          'まっすぐ家へ帰って、部屋を掃除しました。',
          '友達と図書館で勉強しました。',
          '駅前の本屋で新しい辞書を買いました。',
          '先生と博物館へ行きました。',
        ],
        optionsId: [
          'Langsung pulang ke rumah dan membersihkan kamar.',
          'Belajar di perpustakaan bersama teman.',
          'Membeli kamus baru di toko buku depan stasiun.',
          'Pergi ke museum bersama guru.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis 「昨日の水曜日は朝から強い雨が降りました。ですから、授業が終わってからまっすぐ家へ帰って、部屋を掃除しました。」 (Kemarin hari Rabu turun hujan deras sejak pagi. Oleh karena itu, setelah kuliah selesai saya langsung pulang ke rumah dan membersihkan kamar).',
      },
      {
        questionJp: '「私」は今夜何時までに宿題を終わらせるつもりですか。',
        questionId: 'Paling lambat pukul berapa "saya" berencana menyelesaikan PR malam ini?',
        options: [
          '夕方四時までです。',
          '夜七時までです。',
          '夜十時までです。',
          '午前八時までです。',
        ],
        optionsId: [
          'Paling lambat pukul 04.00 sore.',
          'Paling lambat pukul 07.00 malam.',
          'Paling lambat pukul 10.00 malam.',
          'Paling lambat pukul 08.00 pagi.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「今夜は十時までに宿題を終わらせて、早く寝るつもりです。」 (Malam ini saya berencana menyelesaikan PR paling lambat pukul 10.00 dan tidur cepat).',
      },
      {
        questionJp: 'あさっての土曜日の午後に、「私」は何をするつもりですか。',
        questionId: 'Apa yang akan dilakukan "saya" pada siang hari lusa hari Sabtu?',
        options: [
          '博物館へ見学に行きます。',
          '家族に電話をかけます。',
          '図書館で漢字を練習します。',
          'アルバイトをします。',
        ],
        optionsId: [
          'Pergi berkunjung ke museum.',
          'Menelepon keluarga.',
          'Berlatih kanji di perpustakaan.',
          'Melakukan kerja paruh waktu.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「あさっては午前中ゆっくり寝て、午後から家族に電話をかけようと思っています。」 (Lusa saya berencana tidur santai di pagi hari, dan mulai siang hari menelepon keluarga).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Perubahan Alam di Taman Kota Sepanjang Tahun',
    titleJp: '公園の一年と四つの季節',
    paragraphs: [
      {
        jp: '私の町の真ん中に、大きな公園があります。私は毎朝三十分ぐらい、この公園を散歩するのが習慣です。公園の中には大きな池やたくさんの木があって、とても静かです。季節が変わるたびに、公園のけしきも大きく変わります。だから、毎日同じ道を歩いてもまったくあきません。',
        id: 'Di tengah kota saya ada sebuah taman yang besar. Saya memiliki kebiasaan berjalan-jalan di taman ini sekitar 30 menit setiap pagi. Di dalam taman ada kolam besar dan banyak pohon, sehingga sangat tenang. Setiap kali musim berganti, pemandangan taman juga berubah besar. Karena itu, meskipun berjalan di jalan yang sama setiap hari, saya sama sekali tidak bosan.',
      },
      {
        jp: '春になると、池の周りにきれいな桜の花がたくさん咲きます。週末には家族や友達とお弁当を持って花見に来る人が大勢います。夏は木のみどりが濃くなって、朝でも少し暑いです。でも、早い時間に歩くと涼しい風がふいて気持ちがいいです。子供たちは池の近くで元気よく遊んでいます。',
        id: 'Ketika musim semi tiba, banyak bunga sakura indah mekar di sekitar kolam. Pada akhir pekan, banyak orang datang untuk hanami membawa bekal bersama keluarga atau teman. Pada musim panas warna hijau pepohonan menjadi pekat, dan pagi hari pun agak panas. Namun, jika berjalan pada waktu lebih awal, angin sejuk bertiup dan terasa menyegarkan. Anak-anak bermain dengan penuh semangat di dekat kolam.',
      },
      {
        jp: '秋には木の葉が赤や黄色に変わって、道の上にも落ちます。夕方になると空がオレンジ色になって、とても美しいです。冬はとても寒くて、池の水がこおる日もあります。雪が降った朝は、公園全体が真っ白になって特別なけしきになります。今年も来年ものんびりこの公園を歩き続けたいです。',
        id: 'Pada musim gugur, daun-daun pohon berubah menjadi merah dan kuning, lalu berguguran di atas jalan. Ketika sore tiba, langit berubah menjadi warna oranye dan sangat indah. Musim dingin sangat dingin, bahkan ada hari ketika air kolam membeku. Pada pagi setelah turun salju, seluruh taman menjadi putih bersih dan menjadi pemandangan yang istimewa. Tahun ini maupun tahun depan, saya ingin terus berjalan-jalan santai di taman ini.',
      },
    ],
    questions: [
      {
        questionJp: '「私」は毎日どのぐらい公園を散歩しますか。',
        questionId: 'Kira-kira berapa lama "saya" berjalan-jalan di taman setiap hari?',
        options: [
          '十五分ぐらいです。',
          '一時間ぐらいです。',
          '二時間ぐらいです。',
          '三十分ぐらいです。',
        ],
        optionsId: [
          'Sekitar 15 menit.',
          'Sekitar satu jam.',
          'Sekitar dua jam.',
          'Sekitar 30 menit.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 tertulis 「私は毎朝三十分ぐらい、この公園を散歩するのが習慣です。」 (Saya memiliki kebiasaan berjalan-jalan di taman ini sekitar 30 menit setiap pagi).',
      },
      {
        questionJp: '春の週末に、公園へ来る人は何をしますか。',
        questionId: 'Apa yang dilakukan orang-orang yang datang ke taman pada akhir pekan musim semi?',
        options: [
          '池の近くで雪遊びをします。',
          'お弁当を持って花見をします。',
          '赤い落ち葉を集めます。',
          '夕方のオレンジ色の空を見ます。',
        ],
        optionsId: [
          'Bermain salju di dekat kolam.',
          'Membawa bekal untuk melakukan hanami.',
          'Mengumpulkan daun gugur berwarna merah.',
          'Melihat langit sore berwarna oranye.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「春になると、池の周りにきれいな桜の花がたくさん咲きます。週末には家族や友達とお弁当を持って花見に来る人が大勢います。」 (Ketika musim semi tiba, banyak bunga sakura mekar. Pada akhir pekan banyak orang datang hanami membawa bekal).',
      },
      {
        questionJp: '冬の公園について、文章に合っているのはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan teks tentang taman di musim dingin?',
        options: [
          '冬は暖かくて散歩する人が多いです。',
          '木の葉が赤や黄色に変わります。',
          '池の水がこおる日もあります。',
          '池の周りに桜の花が咲きます。',
        ],
        optionsId: [
          'Musim dingin hangat dan banyak orang berjalan-jalan.',
          'Daun pohon berubah menjadi merah dan kuning.',
          'Ada juga hari ketika air kolam membeku.',
          'Bunga sakura mekar di sekitar kolam.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「冬はとても寒くて、池の水がこおる日もあります。」 (Musim dingin sangat dingin, bahkan ada hari ketika air kolam membeku).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Catatan Kerja Paruh Waktu Selama Satu Bulan',
    titleJp: '先月と今月のアルバイト',
    paragraphs: [
      {
        jp: '私は先月から駅の近くの喫茶店でアルバイトを始めました。最初は仕事のやり方が分からなくて、少し緊張しました。でも、お店の人が親切に教えてくれたので、二週間ぐらいで慣れました。先月は毎週火曜日と金曜日の夕方五時から夜九時まで働きました。一日に四時間だったので、大学の勉強ともうまく両立できました。',
        id: 'Sejak bulan lalu saya mulai kerja paruh waktu di sebuah kafe dekat stasiun. Awalnya saya tidak tahu cara kerjanya sehingga sedikit gugup. Namun, karena orang-orang di toko mengajari dengan ramah, saya terbiasa dalam waktu sekitar dua minggu. Bulan lalu saya bekerja setiap hari Selasa dan Jumat dari pukul 05.00 sore sampai 09.00 malam. Karena empat jam sehari, saya bisa menyeimbangkannya dengan baik bersama kuliah.',
      },
      {
        jp: '今月からは週末の日曜日にも働くことになりました。日曜日は昼十二時から夕方五時までなので、平日より少しお客さんが多いです。特に午後二時ごろはコーヒーとケーキを頼む人で席がいっぱいになります。忙しいときは大変ですが、お客さんに「ありがとう」と言われるととてもうれしいです。休みの日は月曜日と水曜日と木曜日と土曜日です。',
        id: 'Mulai bulan ini saya juga bekerja pada akhir pekan hari Minggu. Hari Minggu dari pukul 12.00 siang sampai 05.00 sore, sehingga pelanggannya sedikit lebih banyak daripada hari kerja. Terutama sekitar pukul 02.00 siang, kursi penuh dengan orang yang memesan kopi dan kue. Saat sibuk memang berat, tetapi saya sangat senang ketika pelanggan berkata "terima kasih". Hari libur saya adalah Senin, Rabu, Kamis, dan Sabtu.',
      },
      {
        jp: '先月のお給料で、母にきれいなハンカチを買いました。今月のお給料は来月の旅行のために貯めるつもりです。来月は学校の夏休みが始まるので、もう少し長く働きたいと思っています。アルバイトを始めてから、時間の使い方が前より上手になりました。これからも楽しく仕事を続けたいです。',
        id: 'Dengan gaji bulan lalu, saya membelikan ibu saputangan yang cantik. Gaji bulan ini rencananya akan saya tabung untuk perjalanan bulan depan. Bulan depan libur musim panas sekolah dimulai, jadi saya ingin bekerja sedikit lebih lama. Sejak memulai kerja paruh waktu, cara saya menggunakan waktu menjadi lebih baik daripada sebelumnya. Mulai sekarang pun saya ingin terus bekerja dengan gembira.',
      },
    ],
    questions: [
      {
        questionJp: '先月、「私」は一日に何時間アルバイトをしましたか。',
        questionId: 'Bulan lalu, berapa jam sehari "saya" bekerja paruh waktu?',
        options: [
          '三時間です。',
          '四時間です。',
          '五時間です。',
          '二時間です。',
        ],
        optionsId: [
          'Tiga jam.',
          'Empat jam.',
          'Lima jam.',
          'Dua jam.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「先月は毎週火曜日と金曜日の夕方五時から夜九時まで働きました。一日に四時間だったので」 (Bulan lalu saya bekerja dari jam 5 sore sampai 9 malam, yaitu 4 jam sehari).',
      },
      {
        questionJp: '今月、日曜日の喫茶店が一番混むのは何時ごろですか。',
        questionId: 'Bulan ini, sekitar pukul berapa kafe paling ramai pada hari Minggu?',
        options: [
          '午後二時ごろです。',
          '昼十二時ごろです。',
          '夕方五時ごろです。',
          '夜九時ごろです。',
        ],
        optionsId: [
          'Sekitar pukul 02.00 siang.',
          'Sekitar pukul 12.00 siang.',
          'Sekitar pukul 05.00 sore.',
          'Sekitar pukul 09.00 malam.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「特に午後二時ごろはコーヒーとケーキを頼む人で席がいっぱいになります。」 (Terutama sekitar pukul 02.00 siang, kursi penuh dengan orang yang memesan kopi dan kue).',
      },
      {
        questionJp: '「私」は今月のお給料をどうするつもりですか。',
        questionId: 'Akan diapakan gaji bulan ini oleh "saya"?',
        options: [
          '母にハンカチを買います。',
          '新しい辞書を買います。',
          '来月の旅行のために貯めます。',
          'コーヒーとケーキを買います。',
        ],
        optionsId: [
          'Membelikan ibu saputangan.',
          'Membeli kamus baru.',
          'Menabungnya untuk perjalanan bulan depan.',
          'Membeli kopi dan kue.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「今月のお給料は来月の旅行のために貯めるつもりです。」 (Gaji bulan ini rencananya akan saya tabung untuk perjalanan bulan depan).',
      },
    ],
    level: 'hard',
  },
];
