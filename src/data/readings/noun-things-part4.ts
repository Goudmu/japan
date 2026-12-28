import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_THINGS_PART4: QuizReadingRaw[] = [
  {
    title: 'Meminjam Buku dan Kamus di Perpustakaan',
    titleJp: '図書館で本と辞書を借りる',
    paragraphs: [
      {
        jp: '私は今、日本語の学校で毎日勉強しています。来週の金曜日に大切なテストがありますから、先週の土曜日に町の図書館へ行きました。家の近くの図書館はとても静かで、大きい机と明るい電気があります。家より図書館のほうが勉強しやすいので、週末はよくここで勉強します。その日も、青いノートと鉛筆を二本かばんに入れて出かけました。',
        id: 'Saat ini saya belajar setiap hari di sekolah bahasa Jepang. Karena hari Jumat minggu depan ada ujian penting, pada hari Sabtu minggu lalu saya pergi ke perpustakaan kota. Perpustakaan di dekat rumah sangat tenang, serta memiliki meja besar dan lampu yang terang. Karena lebih mudah belajar di perpustakaan daripada di rumah, pada akhir pekan saya sering belajar di sini. Hari itu juga, saya memasukkan buku catatan biru dan dua batang pensil ke dalam tas lalu berangkat.',
      },
      {
        jp: '図書館に着いてから、まず二階の本棚を見ました。やさしい日本語の物語の本が二冊と、大きい漢字の辞書が一冊ありました。私はその三冊を借りたいと思いましたから、一階の受付へ持って行きました。受付で白い図書館カードを見せて、係の人に手つづきをしてもらいました。この図書館では、二週間まで本を借りることができます。',
        id: 'Setelah tiba di perpustakaan, pertama-tama saya melihat rak buku di lantai dua. Ada dua buku cerita bahasa Jepang yang mudah dan satu kamus kanji yang besar. Karena ingin meminjam ketiga buku itu, saya membawanya ke meja resepsionis di lantai satu. Di resepsionis, saya menunjukkan kartu perpustakaan berwarna putih dan meminta petugas memprosesnya. Di perpustakaan ini, kita bisa meminjam buku hingga dua minggu.',
      },
      {
        jp: '本を借りてから、窓のそばの椅子に座って二時間ぐらい勉強しました。わからない言葉を新しい辞書で調べながら、ノートにきれいに書きました。夕方になって少し疲れましたから、本と辞書を丈夫な布のかばんに入れて家へ帰りました。とても役に立つ本を借りることができて、うれしかったです。来週のテストまで、毎日この本を読んでがんばりたいと思います。',
        id: 'Setelah meminjam buku, saya duduk di kursi dekat jendela dan belajar sekitar dua jam. Sambil mencari kata-kata yang tidak saya ketahui di kamus baru itu, saya menulisnya dengan rapi di buku catatan. Karena hari sudah sore dan saya sedikit lelah, saya memasukkan buku dan kamus ke dalam tas kain yang kuat lalu pulang ke rumah. Saya senang bisa meminjam buku yang sangat bermanfaat. Sampai ujian minggu depan, saya ingin membaca buku ini setiap hari dan berusaha sebaik mungkin.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうして週末によく図書館で勉強しますか。',
        questionId: 'Mengapa "saya" sering belajar di perpustakaan pada akhir pekan?',
        options: [
          '家より図書館のほうが勉強しやすいから',
          '図書館に友達がたくさんいるから',
          '家に机と椅子がないから',
          '図書館でコーヒーが飲めるから',
        ],
        optionsId: [
          'Karena lebih mudah belajar di perpustakaan daripada di rumah',
          'Karena ada banyak teman di perpustakaan',
          'Karena tidak ada meja dan kursi di rumah',
          'Karena bisa minum kopi di perpustakaan',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama disebutkan "家より図書館のほうが勉強しやすいので、週末はよくここで勉強します" (Karena lebih mudah belajar di perpustakaan daripada di rumah, pada akhir pekan saya sering belajar di sini).',
      },
      {
        questionJp: '「私」は図書館で何を借りましたか。',
        questionId: 'Apa yang dipinjam oleh "saya" di perpustakaan?',
        options: [
          '青いノート二冊と鉛筆二本',
          '物語の本二冊と漢字の辞書一冊',
          '物語の本一冊と漢字の辞書二冊',
          '白い図書館カードと布のかばん',
        ],
        optionsId: [
          'Dua buku catatan biru dan dua batang pensil',
          'Dua buku cerita dan satu kamus kanji',
          'Satu buku cerita dan dua kamus kanji',
          'Kartu perpustakaan putih dan tas kain',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan "やさしい日本語の物語の本が二冊と、大きい漢字の辞書が一冊ありました。私はその三冊を借りたいと思いました" (Ada dua buku cerita bahasa Jepang yang mudah dan satu kamus kanji yang besar, dan saya meminjam ketiga buku itu).',
      },
      {
        questionJp: '本を借りてから、「私」はどこで勉強しましたか。',
        questionId: 'Setelah meminjam buku, di mana "saya" belajar?',
        options: [
          '一階の受付のそば',
          '二階の本棚の前',
          '窓のそばの椅子',
          '家の自分の部屋',
        ],
        optionsId: [
          'Di dekat resepsionis lantai satu',
          'Di depan rak buku lantai dua',
          'Di kursi dekat jendela',
          'Di kamar sendiri di rumah',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga disebutkan "本を借りてから、窓のそばの椅子に座って二時間ぐらい勉強しました" (Setelah meminjam buku, saya duduk di kursi dekat jendela dan belajar sekitar dua jam).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Memilih Sepatu Olahraga Baru',
    titleJp: '新しい運動靴を選ぶ',
    paragraphs: [
      {
        jp: '私は健康のために、毎朝六時半から公園を走っています。しかし、二年前に買った黒い運動靴が古くなって、少し破れてしまいました。新しい靴がほしいと思いましたから、日曜日の午後に兄と駅の近くの靴屋へ行きました。兄は靴のことに詳しいので、「一緒に行きましょう。」と言ってくれました。お店にはいろいろな色や形の運動靴がたくさん並んでいました。',
        id: 'Demi kesehatan, saya berlari di taman setiap pagi mulai pukul 06.30. Namun, sepatu olahraga hitam yang saya beli dua tahun lalu sudah menjadi tua dan sedikit sobek. Karena ingin sepatu baru, pada hari Minggu sore saya pergi ke toko sepatu di dekat stasiun bersama kakak laki-laki. Karena kakak tahu banyak tentang sepatu, dia berkata kepada saya, "Ayo pergi bersama." Di toko, banyak sepatu olahraga dengan berbagai warna dan bentuk tersusun rapi.',
      },
      {
        jp: '私はまず、青い靴と白い靴の二つを手に取って見ました。どちらもデザインがとてもかっこよくて、値段も五千円ぐらいでした。店員さんに頼んで、両方とも足にはいて歩いてみました。青い靴も悪くありませんでしたが、青い靴より白い靴のほうが軽くて、とても歩きやすかったです。兄も「白い靴のほうがよく似合いますよ。」と言いましたから、白い靴に決めました。',
        id: 'Pertama-tama saya mengambil dan melihat dua pasang sepatu, yaitu sepatu biru dan sepatu putih. Keduanya memiliki desain yang sangat keren dan harganya juga sekitar lima ribu yen. Saya meminta kepada pegawai toko lalu mencoba memakai keduanya dan berjalan-jalan. Sepatu biru juga tidak buruk, tetapi sepatu putih lebih ringan daripada sepatu biru dan sangat nyaman dipakai berjalan. Kakak juga berkata, "Sepatu putih lebih cocok untukmu," sehingga saya memutuskan memilih sepatu putih.',
      },
      {
        jp: 'レジで財布からお金を出して払ってから、店員さんは靴を大きい箱に入れてくれました。ついでに、運動しやすい厚い靴下も二足買いました。家に帰ってすぐ、新しい靴を玄関にきれいに並べました。次の日の朝、さっそく白い運動靴をはいて公園を走りました。足がとても軽くて、いつもより長い距離を楽しく走ることができました。',
        id: 'Setelah mengeluarkan uang dari dompet dan membayar di kasir, pegawai toko memasukkan sepatu ke dalam kotak besar. Sekalian, saya juga membeli dua pasang kaus kaki tebal yang nyaman untuk berolahraga. Begitu pulang ke rumah, saya langsung menata sepatu baru itu dengan rapi di pintu masuk. Keesokan paginya, saya langsung memakai sepatu olahraga putih itu dan berlari di taman. Kaki saya terasa sangat ringan, sehingga saya bisa berlari jarak yang lebih jauh daripada biasanya dengan gembira.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうして新しい運動靴を買いたいですか。',
        questionId: 'Mengapa "saya" ingin membeli sepatu olahraga baru?',
        options: [
          '兄が新しい靴をほしがっているから',
          '前の黒い靴が古くなって少し破れたから',
          '白い靴がセールで安くなっていたから',
          '公園で前の靴をなくしてしまったから',
        ],
        optionsId: [
          'Karena kakak menginginkan sepatu baru',
          'Karena sepatu hitam sebelumnya sudah tua dan sedikit sobek',
          'Karena sepatu putih sedang diskon dan murah',
          'Karena kehilangan sepatu sebelumnya di taman',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama disebutkan "二年前に買った黒い運動靴が古くなって、少し破れてしまいました。新しい靴がほしいと思いました" (Sepatu olahraga hitam yang dibeli dua tahun lalu sudah tua dan sedikit sobek, sehingga saya ingin sepatu baru).',
      },
      {
        questionJp: '「私」はなぜ白い靴に決めましたか。',
        questionId: 'Mengapa "saya" memutuskan memilih sepatu putih?',
        options: [
          '青い靴より値段がずっと安かったから',
          '青い靴はお店にサイズがなかったから',
          '青い靴より軽くて歩きやすく、兄も似合うと言ったから',
          '店員さんが白い靴をすすめたから',
        ],
        optionsId: [
          'Karena harganya jauh lebih murah daripada sepatu biru',
          'Karena ukuran sepatu biru tidak ada di toko',
          'Karena lebih ringan dan nyaman dipakai berjalan daripada sepatu biru, dan kakak juga bilang cocok',
          'Karena pegawai toko menyarankan sepatu putih',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan "青い靴より白い靴のほうが軽くて、とても歩きやすかったです。兄も『白い靴のほうがよく似合いますよ。』と言いましたから、白い靴に決めました" (Sepatu putih lebih ringan dan nyaman dipakai berjalan, dan kakak juga bilang lebih cocok).',
      },
      {
        questionJp: '「私」は靴のほかに何を買いましたか。',
        questionId: 'Selain sepatu, apa lagi yang dibeli oleh "saya"?',
        options: [
          '大きい箱を二つ',
          '新しい財布を一つ',
          '黒い運動靴を一足',
          '厚い靴下を二足',
        ],
        optionsId: [
          'Dua buah kotak besar',
          'Satu buah dompet baru',
          'Satu pasang sepatu olahraga hitam',
          'Dua pasang kaus kaki tebal',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga disebutkan "ついでに、運動しやすい厚い靴下も二足買いました" (Sekalian, saya juga membeli dua pasang kaus kaki tebal yang nyaman untuk berolahraga).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Televisi dan Radio di Ruang Keluarga',
    titleJp: '居間のテレビとラジオ',
    paragraphs: [
      {
        jp: '私の家の居間には、大きいテレビと小さいラジオがあります。テレビは去年の冬に父が買いましたから、画面がとてもきれいです。ラジオは十年ぐらい前から家にありますが、今でもよい音が出ます。居間の真ん中には大きい木のテーブルがあって、その周りに椅子が四つ並んでいます。壁には丸い時計がかかっていて、家族みんなが毎日時間を見ています。',
        id: 'Di ruang keluarga rumah saya ada televisi besar dan radio kecil. Karena televisi dibeli ayah pada musim dingin tahun lalu, layarnya sangat jernih. Radio sudah ada di rumah sejak sekitar sepuluh tahun lalu, tetapi sampai sekarang masih menghasilkan suara yang bagus. Di tengah ruang keluarga ada meja kayu besar, dan di sekelilingnya tersusun empat buah kursi. Di dinding tergantung jam bundar, dan seluruh keluarga melihat waktu setiap hari.',
      },
      {
        jp: '平日の朝、父はいつも七時に起きて、居間でテレビのニュースを見ています。コーヒーを飲みながら、テーブルの上の新聞も読みます。母はテレビよりラジオのほうが好きですから、台所で料理をするとき、いつもラジオをつけます。ラジオからは楽しい音楽や天気予報が聞こえてきます。私は学校へ行く前に、テレビで今日の天気を確認してから家を出ます。',
        id: 'Pada pagi hari kerja, ayah selalu bangun pukul tujuh dan menonton berita televisi di ruang keluarga. Sambil minum kopi, beliau juga membaca koran di atas meja. Karena ibu lebih menyukai radio daripada televisi, saat memasak di dapur beliau selalu menyalakan radio. Dari radio terdengar musik yang menyenangkan dan prakiraan cuaca. Sebelum pergi ke sekolah, saya memeriksa cuaca hari ini di televisi lalu keluar rumah.',
      },
      {
        jp: '土曜日の夜は、家族みんなで居間に集まります。父が「今夜はみんなで映画を見ましょう。」と言って、大きいテレビで面白い映画をつけます。私と妹は椅子に座って、お菓子を食べながら映画を見るのが大好きです。映画が終わってから、みんなでその日の出来事について楽しく話します。テレビもラジオも、私の家族の毎日を楽しくしてくれる大切な物です。',
        id: 'Pada malam hari Sabtu, seluruh keluarga berkumpul di ruang keluarga. Ayah berkata, "Malam ini mari kita menonton film bersama," lalu menyalakan film menarik di televisi besar. Saya dan adik perempuan sangat suka duduk di kursi dan menonton film sambil makan camilan. Setelah film selesai, kami semua mengobrol dengan gembira tentang kejadian hari itu. Baik televisi maupun radio adalah benda penting yang membuat keseharian keluarga saya menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: '居間の大きいテレビはいつ買いましたか。',
        questionId: 'Kapan televisi besar di ruang keluarga dibeli?',
        options: [
          '去年の冬',
          '十年ぐらい前',
          '今年の春',
          '先週の土曜日',
        ],
        optionsId: [
          'Musim dingin tahun lalu',
          'Sekitar sepuluh tahun yang lalu',
          'Musim semi tahun ini',
          'Hari Sabtu minggu lalu',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama disebutkan "テレビは去年の冬に父が買いましたから、画面がとてもきれいです" (Televisi dibeli ayah pada musim dingin tahun lalu).',
      },
      {
        questionJp: '母はどうして料理をするときにラジオをつけますか。',
        questionId: 'Mengapa ibu menyalakan radio saat memasak?',
        options: [
          'テレビがこわれているから',
          'テレビよりラジオのほうが好きだから',
          '父がテレビでニュースを見ているから',
          'ラジオのほうがニュースが長いから',
        ],
        optionsId: [
          'Karena televisinya sedang rusak',
          'Karena beliau lebih menyukai radio daripada televisi',
          'Karena ayah sedang menonton berita di televisi',
          'Karena berita di radio lebih panjang',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan "母はテレビよりラジオのほうが好きですから、台所で料理をするとき、いつもラジオをつけます" (Karena ibu lebih menyukai radio daripada televisi, saat memasak di dapur beliau selalu menyalakan radio).',
      },
      {
        questionJp: '土曜日の夜、家族みんなで居間で何をしますか。',
        questionId: 'Pada malam hari Sabtu, apa yang dilakukan seluruh keluarga di ruang keluarga?',
        options: [
          'ラジオで音楽を聞く',
          'テーブルの上で新聞を読む',
          '大きいテレビで映画を見る',
          'みんなで料理を作る',
        ],
        optionsId: [
          'Mendengarkan musik di radio',
          'Membaca koran di atas meja',
          'Menonton film di televisi besar',
          'Membuat masakan bersama',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga disebutkan "土曜日の夜は、家族みんなで居間に集まります。父が『今夜はみんなで映画を見ましょう。』と言って、大きいテレビで面白い映画をつけます" (Pada malam hari Sabtu, seluruh keluarga berkumpul dan menonton film di televisi besar).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Hadiah Topi dan Syal untuk Adik',
    titleJp: '弟へのぼうしとマフラー',
    paragraphs: [
      {
        jp: '来週の水曜日は、弟の十歳の誕生日です。今は十二月で外がとても寒いですから、私は弟にあたたかい物をあげたいと思いました。弟は毎日自転車で小学校へ通っていますので、風がつめたい日はとても寒そうです。そこで、きのうの午後、学校の帰りに駅前のデパートへ行きました。デパートの三階には、子どものための服や小物がたくさん売っています。',
        id: 'Hari Rabu minggu depan adalah ulang tahun kesepuluh adik laki-laki saya. Karena sekarang bulan Desember dan di luar sangat dingin, saya ingin memberinya barang yang hangat. Adik pergi ke SD setiap hari naik sepeda, jadi pada hari yang berangin dingin dia terlihat sangat kedinginan. Oleh karena itu, kemarin sore sepulang sekolah saya pergi ke department store di depan stasiun. Di lantai tiga department store, banyak dijual pakaian dan aksesori untuk anak-anak.',
      },
      {
        jp: '私はいろいろなぼうしとマフラーを見て、どれがいいか考えました。弟は赤より緑のほうが好きですから、まずきれいな緑色のぼうしを選びました。それから、そのぼうしに合う黄色いマフラーも見つけました。どちらも手でさわってみると、とても柔らかくてあたたかそうでした。店員さんに「プレゼント用につつんでください。」と頼んで、きれいな紙と青いリボンでつつんでもらいました。',
        id: 'Saya melihat berbagai topi dan syal lalu memikirkan mana yang bagus. Karena adik lebih menyukai warna hijau daripada merah, pertama-tama saya memilih topi berwarna hijau yang bagus. Setelah itu, saya juga menemukan syal kuning yang serasi dengan topi tersebut. Ketika saya sentuh keduanya dengan tangan, terasa sangat lembut dan tampak hangat. Saya meminta kepada pegawai toko, "Tolong bungkus untuk hadiah," lalu dibungkuskan dengan kertas cantik dan pita biru.',
      },
      {
        jp: '家へ帰ってから、プレゼントの箱を私の部屋の棚の奥にしまいました。誕生日まで弟に見つからないようにしたいからです。その後、机の上で小さい白いカードに「おたんじょうびおめでとう。」と書きました。来週の水曜日は、家族みんなでケーキを食べてお祝いしましょうと話しています。弟が緑のぼうしと黄色いマフラーを見て、喜んでくれたらうれしいです。',
        id: 'Setelah pulang ke rumah, saya menyimpan kotak hadiah itu di bagian dalam rak kamar saya. Itu karena saya ingin agar tidak ditemukan oleh adik sampai hari ulang tahunnya. Setelah itu, di atas meja saya menulis "Selamat ulang tahun." pada kartu putih kecil. Kami sudah membicarakan bahwa hari Rabu minggu depan seluruh keluarga akan makan kue dan merayakannya bersama. Saya akan sangat senang jika adik gembira saat melihat topi hijau dan syal kuning itu.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうして弟にあたたかい物をあげたいと思いましたか。',
        questionId: 'Mengapa "saya" ingin memberikan barang yang hangat kepada adik laki-laki?',
        options: [
          '弟がデパートへ行きたいと言ったから',
          '今は十二月で外がとても寒く、弟が寒そうだから',
          '弟の前のぼうしが小さくなったから',
          '母がマフラーを買うように言ったから',
        ],
        optionsId: [
          'Karena adik bilang ingin pergi ke department store',
          'Karena sekarang bulan Desember dan di luar sangat dingin, dan adik terlihat kedinginan',
          'Karena topi adik sebelumnya menjadi kekecilan',
          'Karena ibu menyuruh membeli syal',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama disebutkan "今は十二月で外がとても寒いですから、私は弟にあたたかい物をあげたいと思いました。弟は毎日自転車で小学校へ通っていますので、風がつめたい日はとても寒そうです" (Karena sekarang bulan Desember dan sangat dingin, serta adik terlihat kedinginan saat naik sepeda ke sekolah).',
      },
      {
        questionJp: '「私」はどんな色のプレゼントを選びましたか。',
        questionId: 'Hadiah warna apa yang dipilih oleh "saya"?',
        options: [
          '赤いぼうしと青いマフラー',
          '黄色いぼうしと緑のマフラー',
          '緑色のぼうしと黄色いマフラー',
          '白いぼうしと青いリボン',
        ],
        optionsId: [
          'Topi merah dan syal biru',
          'Topi kuning dan syal hijau',
          'Topi hijau dan syal kuning',
          'Topi putih dan pita biru',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan "まずきれいな緑色のぼうしを選びました。それから、そのぼうしに合う黄色いマフラーも見つけました" (Pertama memilih topi hijau, lalu menemukan syal kuning yang serasi).',
      },
      {
        questionJp: '「私」は家へ帰ってから、プレゼントの箱をどこにしまいましたか。',
        questionId: 'Setelah pulang ke rumah, di mana "saya" menyimpan kotak hadiah itu?',
        options: [
          '机の上',
          '弟の部屋の中',
          '居間のテーブルの下',
          '自分の部屋の棚の奥',
        ],
        optionsId: [
          'Di atas meja',
          'Di dalam kamar adik',
          'Di bawah meja ruang keluarga',
          'Di bagian dalam rak kamar sendiri',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga disebutkan "家へ帰ってから、プレゼントの箱を私の部屋の棚の奥にしまいました" (Setelah pulang ke rumah, saya menyimpan kotak hadiah itu di bagian dalam rak kamar saya).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Merawat Sepeda Kesayangan',
    titleJp: '大切な自転車の手入れ',
    paragraphs: [
      {
        jp: '私は毎日、赤い自転車に乗って大学へ通っています。家から大学まで歩いて三十分かかりますが、自転車なら十分で着きます。バスより自転車のほうが安くて便利ですから、雨の日以外はほとんど毎日使っています。この自転車は大学に入ったときに父が買ってくれた大切な物です。前には大きい黒いカゴがついていて、かばんを入れることができます。',
        id: 'Setiap hari saya pergi ke universitas dengan mengendarai sepeda merah. Dari rumah ke universitas berjalan kaki memakan waktu tiga puluh menit, tetapi dengan sepeda bisa sampai dalam sepuluh menit. Karena sepeda lebih murah dan praktis daripada bus, selain hari hujan saya memakainya hampir setiap hari. Sepeda ini adalah barang berharga yang dibelikan ayah saat saya masuk universitas. Di bagian depan terdapat keranjang hitam besar yang bisa digunakan untuk meletakkan tas.',
      },
      {
        jp: '天気のよい日曜日の朝、私は家の前で自転車をきれいに洗います。まず、バケツに水と少しの石鹸を入れて、スポンジで汚れを落とします。特にタイヤとカゴは汚れやすいですから、ていねいに洗います。水でよく流してから、きれいな白いタオルで水をふきます。洗い終わると、赤い自転車がぴかぴかになってとても気もちがいいです。',
        id: 'Pada hari Minggu pagi yang cerah, saya mencuci sepeda hingga bersih di depan rumah. Pertama-tama, saya memasukkan air dan sedikit sabun ke dalam ember, lalu membersihkan kotoran dengan spons. Terutama ban dan keranjang mudah kotor, jadi saya mencucinya dengan teliti. Setelah dibilas bersih dengan air, saya mengelap airnya dengan handuk putih bersih. Setelah selesai dicuci, sepeda merah itu menjadi mengilap dan rasanya sangat menyenangkan.',
      },
      {
        jp: '自転車をふき終わってから、鍵と前のライトも確認します。夜に大学から帰るとき、ライトがつかないと危ないからです。先月はライトの電池がなくなりましたから、自分で新しい電池に替えました。大切な自転車を長く使いたいですから、これからもときどき手入れをしようと思います。きれいな自転車に乗ると、毎朝の通学がもっと楽しくなります。',
        id: 'Setelah selesai mengelap sepeda, saya juga memeriksa kunci dan lampu depan. Itu karena saat pulang dari universitas pada malam hari, jika lampu tidak menyala akan berbahaya. Bulan lalu baterai lampunya habis, jadi saya menggantinya sendiri dengan baterai baru. Karena ingin menggunakan sepeda berharga ini dalam waktu lama, mulai sekarang pun saya berencana merawatnya sesekali. Jika mengendarai sepeda yang bersih, perjalanan ke kampus setiap pagi menjadi lebih menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: '家から大学まで自転車で何分かかりますか。',
        questionId: 'Berapa menit waktu yang dibutuhkan dari rumah ke universitas dengan sepeda?',
        options: [
          '十分',
          '二十分',
          '三十分',
          '四十分',
        ],
        optionsId: [
          'Sepuluh menit',
          'Dua puluh menit',
          'Tiga puluh menit',
          'Empat puluh menit',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama disebutkan "家から大学まで歩いて三十分かかりますが、自転車なら十分で着きます" (Berjalan kaki memakan waktu 30 menit, tetapi dengan sepeda sampai dalam 10 menit).',
      },
      {
        questionJp: '「私」はいつ自転車を洗いますか。',
        questionId: 'Kapan "saya" mencuci sepeda?',
        options: [
          '雨の日の夕方',
          '天気のよい日曜日の朝',
          '毎朝大学へ行く前',
          '土曜日の夜',
        ],
        optionsId: [
          'Sore hari saat hujan',
          'Minggu pagi yang cerah',
          'Setiap pagi sebelum pergi ke universitas',
          'Sabtu malam',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan "天気のよい日曜日の朝、私は家の前で自転車をきれいに洗います" (Pada hari Minggu pagi yang cerah, saya mencuci sepeda hingga bersih di depan rumah).',
      },
      {
        questionJp: '先月、自転車のライトについて何をしましたか。',
        questionId: 'Bulan lalu, apa yang dilakukan terhadap lampu sepeda?',
        options: [
          '新しいライトを買った',
          '父にライトを直してもらった',
          '自分で新しい電池に替えた',
          '黒いカゴにライトをつけた',
        ],
        optionsId: [
          'Membeli lampu baru',
          'Meminta ayah memperbaiki lampu',
          'Mengganti sendiri dengan baterai baru',
          'Memasang lampu di keranjang hitam',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga disebutkan "先月はライトの電池がなくなりましたから、自分で新しい電池に替えました" (Bulan lalu baterai lampunya habis, jadi saya menggantinya sendiri dengan baterai baru).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Membuat Bekal dengan Kotak Makan Baru',
    titleJp: '新しいお弁当箱',
    paragraphs: [
      {
        jp: '私は会社の食堂やコンビニで昼ご飯を買うことが多かったですが、先月から自分でお弁当を作っています。お金を節約したいですし、野菜もたくさん食べたいからです。それで、駅前の雑貨屋で新しいお弁当箱を買いました。青いふたがついている四角いお弁当箱で、大きさもちょうどいいです。同じ色の箸とケースも一緒に買いました。',
        id: 'Saya dulu sering membeli makan siang di kantin perusahaan atau minimarket, tetapi sejak bulan lalu saya membuat bekal sendiri. Itu karena saya ingin menghemat uang dan juga ingin makan banyak sayur. Oleh sebab itu, saya membeli kotak makan baru di toko pernak-pernik di depan stasiun. Kotak makan berbentuk persegi itu memiliki tutup berwarna biru dan ukurannya sangat pas. Saya juga membeli sumpit dan wadahnya dengan warna yang sama.',
      },
      {
        jp: '平日は毎朝六時半に起きて、台所でお弁当を作ります。冷蔵庫から卵と野菜を出して、卵焼きとサラダを作ります。ご飯を詰めてから、おかずをきれいに並べるのが楽しいです。お弁当箱が冷めてから、青いふたを閉めて、かわいいハンカチでつつみます。最後に、冷たいお茶を入れた水筒とお弁当をかばんに入れて、七時四十分ごろ家を出ます。',
        id: 'Pada hari kerja, saya bangun setiap pagi pukul 06.30 dan membuat bekal di dapur. Saya mengeluarkan telur dan sayur dari kulkas, lalu membuat telur dadar gulung dan salad. Setelah memasukkan nasi, menata lauk dengan rapi terasa menyenangkan. Setelah kotak makan dingin, saya menutup tutup birunya dan membungkusnya dengan saputangan lucu. Terakhir, saya memasukkan botol minum berisi teh dingin dan bekal ke dalam tas, lalu berangkat dari rumah sekitar pukul 07.40.',
      },
      {
        jp: '昼休みになると、会社の休憩室で同僚と一緒に食べます。同僚の田中さんは「とてもおいしそうですね。私も来週からお弁当を作りましょうか。」と言いました。お店で買うお弁当より、自分で作ったお弁当のほうがずっとおいしく感じます。仕事が終わって家に帰ってから、お弁当箱と水筒を石鹸できれいに洗います。明日も新しいおかずを入れて、楽しく食べたいです。',
        id: 'Saat jam istirahat siang tiba, saya makan bersama rekan kerja di ruang istirahat perusahaan. Rekan kerja saya, Tanaka-san, berkata, "Kelihatannya sangat lezat ya. Apakah saya juga mulai membuat bekal minggu depan ya?" Daripada bekal yang dibeli di toko, bekal yang dibuat sendiri terasa jauh lebih lezat. Setelah pulang kerja ke rumah, saya mencuci kotak makan dan botol minum hingga bersih dengan sabun. Besok juga saya ingin memasukkan lauk baru dan makan dengan gembira.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうして先月から自分でお弁当を作っていますか。',
        questionId: 'Mengapa "saya" membuat bekal sendiri sejak bulan lalu?',
        options: [
          '会社の近くにコンビニがないから',
          '同僚の田中さんに頼まれたから',
          'お金を節約したいし、野菜もたくさん食べたいから',
          '会社の食堂が休みになっているから',
        ],
        optionsId: [
          'Karena tidak ada minimarket di dekat perusahaan',
          'Karena diminta oleh rekan kerja Tanaka-san',
          'Karena ingin menghemat uang dan juga ingin makan banyak sayur',
          'Karena kantin perusahaan sedang libur',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama disebutkan "お金を節約したいですし、野菜もたくさん食べたいからです" (Itu karena saya ingin menghemat uang dan juga ingin makan banyak sayur).',
      },
      {
        questionJp: '「私」は朝、お弁当箱を何でつつみますか。',
        questionId: 'Pada pagi hari, dengan apa "saya" membungkus kotak makan?',
        options: [
          '白い紙',
          '大きいタオル',
          'スーパーの袋',
          'かわいいハンカチ',
        ],
        optionsId: [
          'Kertas putih',
          'Handuk besar',
          'Kantong supermarket',
          'Saputangan lucu',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua disebutkan "お弁当箱が冷めてから、青いふたを閉めて、かわいいハンカチでつつみます" (Setelah kotak makan dingin, saya menutup tutup birunya dan membungkusnya dengan saputangan lucu).',
      },
      {
        questionJp: '「私」はお弁当箱と水筒をいつ洗いますか。',
        questionId: 'Kapan "saya" mencuci kotak makan dan botol minum?',
        options: [
          '仕事が終わって家に帰ってから',
          '昼休みに会社の休憩室で',
          '次の日の朝六時半に',
          '週末にまとめて',
        ],
        optionsId: [
          'Setelah selesai bekerja dan pulang ke rumah',
          'Di ruang istirahat perusahaan saat jam istirahat siang',
          'Keesokan paginya pukul 06.30',
          'Sekaligus pada akhir pekan',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga disebutkan "仕事が終わって家に帰ってから、お弁当箱と水筒を石鹸できれいに洗います" (Setelah selesai bekerja dan pulang ke rumah, saya mencuci kotak makan dan botol minum dengan sabun).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Menggunakan Kalender dan Buku Agenda',
    titleJp: 'カレンダーと手帳',
    paragraphs: [
      {
        jp: '私は今、大学で勉強しながら、レストランでアルバイトをしています。授業やテスト、アルバイトの日が多いので、予定を忘れないように気をつけています。そのために、部屋の壁に大きいカレンダーをかけています。また、外へ出るときは、いつも小さい手帳をかばんに入れて持ち歩いています。カレンダーも手帳も、今年の初めに本屋で買いました。',
        id: 'Saat ini saya bekerja paruh waktu di restoran sambil belajar di universitas. Karena hari kuliah, ujian, dan kerja paruh waktu sangat banyak, saya berhati-hati agar tidak melupakan jadwal. Untuk itu, saya menggantung kalender besar di dinding kamar. Selain itu, saat pergi keluar, saya selalu memasukkan buku agenda kecil ke dalam tas dan membawanya. Baik kalender maupun buku agenda, keduanya saya beli di toko buku pada awal tahun ini.',
      },
      {
        jp: '私は予定を書くとき、ペンの色を使い分けています。学校のテストや大切な締め切りは、目立つように赤いペンで書きます。アルバイトの時間は黒いペンで書き、友達と遊ぶ楽しい予定は青いペンで書きます。スマートフォンのカレンダーも便利ですが、私は紙にペンで書くほうが頭に入りやすいです。机の上にはいつも赤と黒と青の三本のペンを置いています。',
        id: 'Saat menulis jadwal, saya membedakan penggunaan warna pena. Ujian sekolah dan tenggat waktu penting saya tulis dengan pena merah agar mencolok. Jam kerja paruh waktu saya tulis dengan pena hitam, dan jadwal bermain yang menyenangkan bersama teman saya tulis dengan pena biru. Kalender di smartphone memang praktis, tetapi bagi saya menulis di kertas dengan pena lebih mudah diingat. Di atas meja saya selalu meletakkan tiga batang pena: merah, hitam, dan biru.',
      },
      {
        jp: '毎晩寝る前に、私は必ず手帳を開いて次の日の予定を確認します。もし新しい予定が決まったら、まず手帳に書いて、家へ帰ってから壁のカレンダーにも写します。先週も手帳をよく見たおかげで、友達の誕生日パーティーを忘れませんでした。来月は夏休みになりますから、青いペンの予定をたくさん増やしたいです。これからもカレンダーと手帳を上手に使って、毎日を大切に過ごしたいです。',
        id: 'Setiap malam sebelum tidur, saya selalu membuka buku agenda untuk memeriksa jadwal keesokan harinya. Jika ada jadwal baru yang diputuskan, pertama-tama saya menulisnya di buku agenda, lalu setelah pulang ke rumah saya menyalinnya ke kalender dinding juga. Minggu lalu juga berkat melihat buku agenda dengan baik, saya tidak melupakan pesta ulang tahun teman. Karena bulan depan mulai libur musim panas, saya ingin menambah banyak jadwal berpena biru. Mulai sekarang pun saya ingin menggunakan kalender dan buku agenda dengan baik agar bisa menjalani setiap hari dengan berharga.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はカレンダーと手帳をどこで買いましたか。',
        questionId: 'Di mana "saya" membeli kalender dan buku agenda?',
        options: [
          '大学の売店',
          '本屋',
          '百円ショップ',
          'デパート',
        ],
        optionsId: [
          'Kios universitas',
          'Toko buku',
          'Toko 100 yen',
          'Department store',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama disebutkan "カレンダーも手帳も、今年の初めに本屋で買いました" (Baik kalender maupun buku agenda saya beli di toko buku pada awal tahun ini).',
      },
      {
        questionJp: '友達と遊ぶ予定は何色のペンで書きますか。',
        questionId: 'Dengan pena warna apa jadwal bermain bersama teman ditulis?',
        options: [
          '赤いペン',
          '黒いペン',
          '青いペン',
          '緑のペン',
        ],
        optionsId: [
          'Pena merah',
          'Pena hitam',
          'Pena biru',
          'Pena hijau',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan "友達と遊ぶ楽しい予定は青いペンで書きます" (Jadwal bermain yang menyenangkan bersama teman saya tulis dengan pena biru).',
      },
      {
        questionJp: '「私」はどうしてスマートフォンより紙にペンで書くほうが好きですか。',
        questionId: 'Mengapa "saya" lebih suka menulis di kertas dengan pena daripada di smartphone?',
        options: [
          'スマートフォンを持っていないから',
          'ペンをたくさん持っているから',
          '紙に書くほうが安いから',
          '紙にペンで書くほうが頭に入りやすいから',
        ],
        optionsId: [
          'Karena tidak memiliki smartphone',
          'Karena memiliki banyak pena',
          'Karena menulis di kertas lebih murah',
          'Karena menulis di kertas dengan pena lebih mudah diingat',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua disebutkan "スマートフォンのカレンダーも便利ですが、私は紙にペンで書くほうが頭に入りやすいです" (Bagi saya menulis di kertas dengan pena lebih mudah diingat).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Kipas Angin dan AC di Musim Panas',
    titleJp: '夏のせんぷうきとエアコン',
    paragraphs: [
      {
        jp: '八月になって、毎日とても暑い日が続いています。私の部屋は二階にあって、午後は西の窓から強い日差しが入ります。ですから、昼すぎになったら、まず厚いカーテンを閉めます。カーテンを閉めると、部屋の中がすこし涼しくなります。机の上には、いつでも冷たい水が飲めるようにガラスのコップを置いています。',
        id: 'Memasuki bulan Agustus, hari-hari yang sangat panas terus berlanjut setiap hari. Kamar saya berada di lantai dua, dan pada sore hari sinar matahari yang kuat masuk dari jendela barat. Oleh karena itu, ketika lewat tengah hari, pertama-tama saya menutup tirai yang tebal. Jika tirai ditutup, bagian dalam kamar menjadi sedikit lebih sejuk. Di atas meja saya meletakkan gelas kaca agar bisa minum air dingin kapan saja.',
      },
      {
        jp: '部屋には白いせんぷうきとエアコンの両方があります。エアコンはすぐ涼しくなりますが、電気代が高くなります。ですから、ふだんはエアコンよりせんぷうきのほうをよく使っています。窓を少し開けてせんぷうきをつけると、気持ちよい風が部屋に入ってきます。でも、三十五度ぐらいのとても暑い午後だけは、エアコンをつけて勉強します。',
        id: 'Di kamar ada kipas angin putih dan AC sekaligus. AC memang membuat ruangan cepat sejuk, tetapi biaya listriknya menjadi mahal. Oleh karena itu, biasanya saya lebih sering menggunakan kipas angin daripada AC. Jika membuka jendela sedikit lalu menyalakan kipas angin, angin yang sejuk masuk ke dalam kamar. Namun, khusus pada sore yang sangat panas sekitar 35 derajat, saya menyalakan AC sambil belajar.',
      },
      {
        jp: '夕方になって日が沈むと、外は少し涼しくなります。私はエアコンを消してから、台所へ行って冷蔵庫から氷を出します。ガラスのコップに氷と冷たい麦茶を入れて、部屋へ持って行きます。夜、寝るときは体が冷えすぎないように、タイマーを使って一時間後にせんぷうきが止まるようにしています。道具を上手に使って、暑い夏を元気に過ごしたいです。',
        id: 'Ketika sore tiba dan matahari terbenam, di luar menjadi sedikit sejuk. Setelah mematikan AC, saya pergi ke dapur dan mengeluarkan es batu dari kulkas. Saya memasukkan es batu dan teh jelai dingin ke dalam gelas kaca, lalu membawanya ke kamar. Pada malam hari saat tidur, agar tubuh tidak terlalu kedinginan, saya menggunakan pengatur waktu supaya kipas angin berhenti setelah satu jam. Saya ingin menggunakan peralatan dengan baik agar bisa melewati musim panas yang terik dengan sehat.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうして昼すぎにカーテンを閉めますか。',
        questionId: 'Mengapa "saya" menutup tirai setelah lewat tengah hari?',
        options: [
          '西の窓から強い日差しが入るから',
          '外から部屋の中が見えるから',
          '雨が降ってくるかもしれないから',
          '昼寝をしたいから',
        ],
        optionsId: [
          'Karena sinar matahari yang kuat masuk dari jendela barat',
          'Karena bagian dalam kamar terlihat dari luar',
          'Karena mungkin akan turun hujan',
          'Karena ingin tidur siang',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama disebutkan "午後は西の窓から強い日差しが入ります。ですから、昼すぎになったら、まず厚いカーテンを閉めます" (Pada sore hari sinar matahari yang kuat masuk dari jendela barat, jadi lewat tengah hari saya menutup tirai tebal).',
      },
      {
        questionJp: '「私」がふだんエアコンよりせんぷうきをよく使う理由は何ですか。',
        questionId: 'Apa alasan "saya" biasanya lebih sering memakai kipas angin daripada AC?',
        options: [
          'エアコンが古いから',
          'エアコンは電気代が高くなるから',
          'せんぷうきのほうがすぐ涼しくなるから',
          'エアコンの音がうるさいから',
        ],
        optionsId: [
          'Karena AC-nya sudah tua',
          'Karena AC membuat biaya listrik menjadi mahal',
          'Karena kipas angin membuat ruangan lebih cepat sejuk',
          'Karena suara AC berisik',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan "エアコンはすぐ涼しくなりますが、電気代が高くなります。ですから、ふだんはエアコンよりせんぷうきのほうをよく使っています" (AC memang cepat sejuk, tetapi biaya listriknya mahal, jadi biasanya lebih sering memakai kipas angin).',
      },
      {
        questionJp: '夜、寝るときにせんぷうきをどうしますか。',
        questionId: 'Pada malam hari saat tidur, apa yang dilakukan terhadap kipas angin?',
        options: [
          '朝までずっとつけておく',
          'エアコンと一緒に使う',
          '一時間後に止まるようにタイマーを使う',
          '台所へ持っていく',
        ],
        optionsId: [
          'Membiarkannya menyala terus sampai pagi',
          'Memakainya bersama AC',
          'Menggunakan pengatur waktu agar berhenti setelah satu jam',
          'Membawanya ke dapur',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga disebutkan "夜、寝るときは体が冷えすぎないように、タイマーを使って一時間後にせんぷうきが止まるようにしています" (Saat tidur malam, menggunakan pengatur waktu agar kipas angin berhenti setelah satu jam).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Belanja Kebutuhan Sehari-hari di Supermarket',
    titleJp: 'スーパーで日用品を買う',
    paragraphs: [
      {
        jp: '毎週金曜日の夕方、私は仕事の帰りに家の近くのスーパーへ買い物に行きます。今週は食べ物だけではなく、毎日使う日用品も少なくなっていました。朝、家を出る前に洗面所を見て、足りない物を小さい紙にメモしました。石鹸と歯ブラシ、それにティッシュペーパーの三つが必要でした。かばんの中に大きい布のエコバッグを入れて会社へ行きました。',
        id: 'Setiap hari Jumat sore, sepulang kerja saya pergi berbelanja ke supermarket di dekat rumah. Minggu ini bukan hanya makanan, tetapi barang kebutuhan sehari-hari juga sudah hampir habis. Pagi hari sebelum keluar rumah, saya melihat kamar mandi dan mencatat barang yang kurang di kertas kecil. Saya membutuhkan tiga barang: sabun, sikat gigi, dan kertas tisu. Saya memasukkan tas belanja kain besar ke dalam tas lalu pergi ke kantor.',
      },
      {
        jp: 'スーパーに着いてから、まず日用品の売り場へ行きました。メモを見ながら、いいにおいのする白い石鹸を二つと、青い歯ブラシを一本かごに入れました。ティッシュペーパーは五箱セットのほうが一箱ずつ買うより安かったですから、五箱セットを選びました。ついでに、台所で使う新しい白いタオルも一枚買いました。全部で千二百円ぐらいになりました。',
        id: 'Setelah tiba di supermarket, pertama-tama saya pergi ke bagian barang kebutuhan sehari-hari. Sambil melihat catatan, saya memasukkan dua buah sabun putih yang harum dan satu batang sikat gigi biru ke dalam keranjang. Karena kertas tisu kemasan lima kotak lebih murah daripada membeli satu kotak satu kotak, saya memilih kemasan lima kotak. Sekalian, saya juga membeli satu helai handuk putih baru untuk dipakai di dapur. Total semuanya menjadi sekitar seribu dua ratus yen.',
      },
      {
        jp: 'レジで財布から二千円を出してお金を払いました。店員さんに「袋はいりますか。」と聞かれましたが、自分のエコバッグがありますから「いいえ、大丈夫です。」と答えました。エコバッグに買った物を全部入れてから、歩いて家へ帰りました。家に着いてすぐ、石鹸と歯ブラシを洗面所に置き、タオルを台所にかけました。必要な物がそろって、週末を気持ちよく過ごせそうです。',
        id: 'Di kasir, saya mengeluarkan dua ribu yen dari dompet dan membayar. Pegawai toko bertanya, "Apakah perlu kantong?" tetapi karena saya punya tas belanja sendiri, saya menjawab, "Tidak, tidak apa-apa." Setelah memasukkan semua barang belanjaan ke dalam tas belanja, saya berjalan kaki pulang ke rumah. Begitu sampai di rumah, saya langsung meletakkan sabun dan sikat gigi di kamar mandi, lalu menggantung handuk di dapur. Karena semua barang yang diperlukan sudah lengkap, sepertinya akhir pekan bisa dijalani dengan nyaman.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はいつ足りない物を紙にメモしましたか。',
        questionId: 'Kapan "saya" mencatat barang yang kurang di kertas?',
        options: [
          '金曜日の朝、家を出る前',
          '金曜日の夕方、スーパーに着いてから',
          '木曜日の夜、寝る前',
          '会社の昼休みの間',
        ],
        optionsId: [
          'Jumat pagi sebelum keluar rumah',
          'Jumat sore setelah tiba di supermarket',
          'Kamis malam sebelum tidur',
          'Selama jam istirahat siang di kantor',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama disebutkan "朝、家を出る前に洗面所を見て、足りない物を小さい紙にメモしました" (Pagi hari sebelum keluar rumah, saya melihat kamar mandi dan mencatat barang yang kurang di kertas kecil).',
      },
      {
        questionJp: 'どうしてティッシュペーパーの五箱セットを選びましたか。',
        questionId: 'Mengapa memilih kertas tisu kemasan lima kotak?',
        options: [
          '一箱ずつ売っていなかったから',
          '五箱セットのほうが軽かったから',
          '友達と分けるつもりだったから',
          '一箱ずつ買うより安かったから',
        ],
        optionsId: [
          'Karena tidak dijual per satu kotak',
          'Karena kemasan lima kotak lebih ringan',
          'Karena berniat membaginya dengan teman',
          'Karena lebih murah daripada membeli satu kotak satu kotak',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua disebutkan "ティッシュペーパーは五箱セットのほうが一箱ずつ買うより安かったですから、五箱セットを選びました" (Karena kemasan lima kotak lebih murah daripada membeli satu per satu, saya memilih kemasan lima kotak).',
      },
      {
        questionJp: '「私」はどうしてスーパーの袋を買いませんでしたか。',
        questionId: 'Mengapa "saya" tidak membeli kantong dari supermarket?',
        options: [
          '買った物が少なかったから',
          '自分のエコバッグを持っていたから',
          '財布にお金が足りなかったから',
          '店員さんが袋をくれたから',
        ],
        optionsId: [
          'Karena barang yang dibeli sedikit',
          'Karena membawa tas belanja sendiri',
          'Karena uang di dompet tidak cukup',
          'Karena pegawai toko memberikannya gratis',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga disebutkan "自分のエコバッグがありますから『いいえ、大丈夫です。』と答えました" (Karena saya punya tas belanja sendiri, saya menjawab tidak perlu).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Menyusun Foto dalam Album Kenangan',
    titleJp: '思い出のアルバム作り',
    paragraphs: [
      {
        jp: '先月、私は大学の友達三人と北海道へ旅行に行きました。三日間の旅行はとても楽しくて、カメラで写真を百枚以上撮りました。きれいな山や広い花畑、おいしいラーメンの写真もたくさんあります。スマートフォンで見るのもいいですが、私はいつでも手に取って見られるアルバムを作りたいと思いました。それで、今週の金曜日に駅前の写真屋で好きな写真を三十枚選び、紙に印刷しました。',
        id: 'Bulan lalu, saya pergi berwisata ke Hokkaido bersama tiga orang teman universitas. Perjalanan selama tiga hari itu sangat menyenangkan, dan saya mengambil lebih dari seratus lembar foto dengan kamera. Ada banyak foto gunung yang indah, ladang bunga yang luas, dan ramen yang lezat. Melihatnya di smartphone memang bagus, tetapi saya ingin membuat album yang bisa diambil dan dilihat kapan saja. Oleh karena itu, hari Jumat minggu ini saya memilih tiga puluh foto favorit di toko foto depan stasiun dan mencetaknya di kertas.',
      },
      {
        jp: '土曜日の午後は雨が降っていましたから、家の居間でアルバムを作ることにしました。テーブルの上に大きい青いアルバムと、印刷した写真三十枚を並べました。それから、はさみとテープ、いろいろな色のペンも用意しました。まず、旅行の一日目から三日目まで順番に写真を分けて、アルバムのページにはりました。友達と笑っている写真を見ながら作業をしていると、旅行のときの楽しい気もちを思い出しました。',
        id: 'Karena Sabtu sore turun hujan, saya memutuskan membuat album di ruang keluarga rumah. Di atas meja saya menata album biru besar dan tiga puluh lembar foto yang sudah dicetak. Setelah itu, saya juga menyiapkan gunting, selotip, dan pena berbagai warna. Pertama-tama, saya memisahkan foto secara berurutan dari hari pertama hingga hari ketiga perjalanan, lalu menempelkannya di halaman album. Saat mengerjakan sambil melihat foto tertawa bersama teman, saya teringat perasaan menyenangkan saat berwisata.',
      },
      {
        jp: '写真を全部はり終わってから、それぞれの写真の下に日付と短い言葉をペンで書きました。きれいな花の写真の横には、緑とピンクのペンで小さい絵もかきました。三時間ぐらいかかりましたが、とてもすてきなアルバムが完成しました。できあがったアルバムを本棚の一番見やすい場所に置きました。来週、友達が家に遊びに来たとき、みんなで見ましょうと話しています。',
        id: 'Setelah selesai menempelkan semua foto, di bawah setiap foto saya menulis tanggal dan kalimat singkat dengan pena. Di samping foto bunga yang indah, saya juga menggambar gambar kecil dengan pena hijau dan merah muda. Membutuhkan waktu sekitar tiga jam, tetapi album yang sangat bagus akhirnya selesai. Album yang sudah jadi itu saya letakkan di tempat yang paling mudah dilihat di rak buku. Minggu depan saat teman-teman datang bermain ke rumah, kami sudah berencana melihatnya bersama.',
      },
    ],
    questions: [
      {
        questionJp: '「私」は駅前の写真屋で何枚の写真を印刷しましたか。',
        questionId: 'Berapa lembar foto yang dicetak oleh "saya" di toko foto depan stasiun?',
        options: [
          '三枚',
          '三十枚',
          '百枚',
          '百三十枚',
        ],
        optionsId: [
          'Tiga lembar',
          'Tiga puluh lembar',
          'Seratus lembar',
          'Seratus tiga puluh lembar',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama disebutkan "駅前の写真屋で好きな写真を三十枚選び、紙に印刷しました" (Saya memilih tiga puluh foto favorit di toko foto depan stasiun dan mencetaknya di kertas).',
      },
      {
        questionJp: '「私」はいつ、どこでアルバムを作りましたか。',
        questionId: 'Kapan dan di mana "saya" membuat album?',
        options: [
          '金曜日の夜に自分の部屋で',
          '土曜日の朝に大学で',
          '土曜日の午後に家の居間で',
          '日曜日の午後に駅前の写真屋で',
        ],
        optionsId: [
          'Jumat malam di kamar sendiri',
          'Sabtu pagi di universitas',
          'Sabtu sore di ruang keluarga rumah',
          'Minggu sore di toko foto depan stasiun',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan "土曜日の午後は雨が降っていましたから、家の居間でアルバムを作ることにしました" (Karena Sabtu sore turun hujan, saya memutuskan membuat album di ruang keluarga rumah).',
      },
      {
        questionJp: 'できあがったアルバムはどこに置きましたか。',
        questionId: 'Di mana album yang sudah jadi itu diletakkan?',
        options: [
          'テーブルの上',
          'かばんの中',
          '窓のそばの机',
          '本棚の一番見やすい場所',
        ],
        optionsId: [
          'Di atas meja makan',
          'Di dalam tas',
          'Di meja dekat jendela',
          'Di tempat yang paling mudah dilihat di rak buku',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga disebutkan "できあがったアルバムを本棚の一番見やすい場所に置きました" (Album yang sudah jadi itu saya letakkan di tempat yang paling mudah dilihat di rak buku).',
      },
    ],
    level: 'medium',
  },
];
