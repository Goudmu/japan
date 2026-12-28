import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_BODY_PART3: QuizReadingRaw[] = [
  // =========================================================================
  // CERITA 1: Mengunjungi Nenek yang Sakit di Rumah Sakit
  // =========================================================================
  {
    title: 'Mengunjungi Nenek yang Sakit di Rumah Sakit',
    titleJp: '病院へおばあちゃんのお見舞いに行きました',
    paragraphs: [
      {
        jp: '先週の金曜日、おばあちゃんが家の階段で転んで、足をけがしました。それで、町の大きな病院に入院することになりました。わたしは土曜日の午後、母といっしょにお見舞いに行きました。病院の近くの花屋で、きれいな黄色の花を買いました。おばあちゃんは黄色い花がいちばん好きだからです。',
        id: 'Hari Jumat minggu lalu, nenek terjatuh di tangga rumah dan kakinya terluka. Oleh karena itu, nenek harus dirawat di rumah sakit besar di kota. Pada Sabtu sore, saya pergi menjenguk bersama ibu. Di toko bunga dekat rumah sakit, kami membeli bunga kuning yang indah. Itu karena nenek paling menyukai bunga berwarna kuning.',
      },
      {
        jp: '病室に入ると、おばあちゃんはベッドの上で本を読んでいました。わたしたちの顔を見ると、とてもうれしそうに笑いました。「来てくれてありがとう」と元気な声で言いました。足の痛みはもうあまりないそうです。でも、まだ一人で歩くことはできないと言いました。',
        id: 'Ketika masuk ke kamar rawat, nenek sedang membaca buku di atas tempat tidur. Begitu melihat wajah kami, nenek tersenyum dengan sangat gembira. "Terima kasih sudah datang," katanya dengan suara yang ceria. Katanya rasa sakit di kakinya sudah tidak begitu terasa lagi. Namun, ia mengatakan masih belum bisa berjalan sendirian.',
      },
      {
        jp: 'わたしたちは一時間ぐらい、おばあちゃんと楽しく話しました。母は家のことやわたしの学校の話をしました。わたしはおばあちゃんの手をにぎって、「早く元気になってね」と言いました。来週の火曜日には、家へ帰ることができるそうです。退院したら、みんなでいっしょにおいしいご飯を食べたいです。',
        id: 'Kami mengobrol dengan menyenangkan bersama nenek selama kira-kira satu jam. Ibu bercerita tentang urusan rumah dan tentang sekolah saya. Saya menggenggam tangan nenek dan berkata, "Cepat sembuh ya." Katanya pada hari Selasa minggu depan nenek sudah bisa pulang ke rumah. Setelah keluar dari rumah sakit, saya ingin makan makanan enak bersama semuanya.',
      },
    ],
    questions: [
      {
        questionJp: 'おばあちゃんはなぜ病院に入院しましたか。',
        questionId: 'Mengapa nenek dirawat di rumah sakit?',
        options: [
          '頭がとても痛くなったから',
          '家の階段で転んで足をけがしたから',
          '高い熱が出てかぜをひいたから',
          'お腹が痛くてご飯が食べられないから',
        ],
        optionsId: [
          'Karena kepalanya sangat sakit',
          'Karena terjatuh di tangga rumah dan kakinya terluka',
          'Karena demam tinggi dan masuk angin',
          'Karena sakit perut dan tidak bisa makan',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「おばあちゃんが家の階段で転んで、足をけがしました。それで、町の大きな病院に入院することになりました。」 (Nenek terjatuh di tangga rumah dan kakinya terluka).',
      },
      {
        questionJp: '「わたし」と母は病院へ行くまえに何を買いましたか。',
        questionId: 'Apa yang dibeli "saya" dan ibu sebelum pergi ke rumah sakit?',
        options: [
          '赤いりんご',
          'あたたかいお茶',
          'きれいな黄色の花',
          'おもしろい本',
        ],
        optionsId: [
          'Apel merah',
          'Teh hangat',
          'Bunga kuning yang indah',
          'Buku yang menarik',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama disebutkan 「病院の近くの花屋で、きれいな黄色の花を買いました。」 (Membeli bunga kuning yang indah di toko bunga dekat rumah sakit).',
      },
      {
        questionJp: 'おばあちゃんはいつ家へ帰ることができますか。',
        questionId: 'Kapan nenek bisa pulang ke rumah?',
        options: [
          '来週の火曜日',
          '今週の日曜日',
          'あしたの朝',
          '来月の金曜日',
        ],
        optionsId: [
          'Hari Selasa minggu depan',
          'Hari Minggu minggu ini',
          'Besok pagi',
          'Hari Jumat bulan depan',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「来週の火曜日には、家へ帰ることができるそうです。」 (Katanya hari Selasa minggu depan sudah bisa pulang ke rumah).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // CERITA 2: Membeli Kacamata Baru di Toko Dekat Stasiun
  // =========================================================================
  {
    title: 'Membeli Kacamata Baru di Toko Dekat Stasiun',
    titleJp: '駅の近くの店で新しいめがねを買いました',
    paragraphs: [
      {
        jp: '先月から、授業のときに黒板の字が少し見にくくなりました。家で本を読むときも、目がすぐに疲れるようになりました。それで、きのうの午後、駅の近くにあるめがね屋へ行きました。店の中には、いろいろな色や形のめがねがたくさん並んでいました。店員さんが笑顔で「いらっしゃいませ」と声をかけてくれました。',
        id: 'Sejak bulan lalu, saat pelajaran huruf di papan tulis menjadi agak sulit terlihat. Saat membaca buku di rumah pun, mata saya jadi cepat lelah. Oleh karena itu, kemarin sore saya pergi ke toko kacamata yang ada di dekat stasiun. Di dalam toko, berjejer banyak kacamata dengan berbagai warna dan bentuk. Pegawai toko menyapa dengan senyuman, "Selamat datang."',
      },
      {
        jp: 'まず、店の奥で目の検査をしました。右の目も左の目も、去年より少し悪くなっていました。そのあとで、店員さんといっしょにめがねを選びました。わたしは青いめがねと黒いめがねをかけて、鏡で自分の顔を見ました。黒いめがねのほうが軽くて、鼻や耳が痛くならなかったので、それに決めました。',
        id: 'Pertama-tama, saya melakukan pemeriksaan mata di bagian belakang toko. Baik mata kanan maupun mata kiri sedikit memburuk dibanding tahun lalu. Setelah itu, saya memilih kacamata bersama pegawai toko. Saya mencoba memakai kacamata biru dan kacamata hitam, lalu melihat wajah sendiri di cermin. Karena kacamata hitam lebih ringan dan tidak membuat hidung atau telinga sakit, saya memilih yang itu.',
      },
      {
        jp: '三十分ぐらい待つと、新しいめがねができました。それをかけて外へ出ると、遠くの看板も木の葉もはっきり見えました。今日は新しいめがねをかけて学校へ行きました。黒板の字がよく見えて、授業がとても楽しかったです。これからは暗い部屋で本を読まないようにして、目を大切にしたいです。',
        id: 'Setelah menunggu sekitar tiga puluh menit, kacamata baru pun selesai. Ketika saya memakainya dan keluar, papan nama yang jauh maupun daun-daun pohon terlihat jelas. Hari ini saya pergi ke sekolah memakai kacamata baru. Huruf di papan tulis terlihat jelas sehingga pelajaran sangat menyenangkan. Mulai sekarang saya tidak akan membaca buku di ruangan gelap agar bisa menjaga mata dengan baik.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はなぜめがね屋へ行きましたか。',
        questionId: 'Mengapa "saya" pergi ke toko kacamata?',
        options: [
          '友だちにプレゼントを買うため',
          '黒板の字が見にくくなって目が疲れやすくなったから',
          'まえのめがねを公園でなくしたから',
          '店員さんの友だちに会うため',
        ],
        optionsId: [
          'Untuk membeli hadiah bagi teman',
          'Karena huruf di papan tulis sulit terlihat dan mata mudah lelah',
          'Karena kehilangan kacamata lama di taman',
          'Untuk bertemu teman yang bekerja di toko',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「黒板の字が少し見にくくなりました。家で本を読むときも、目がすぐに疲れるようになりました。それで、きのうの午後、駅の近くにあるめがね屋へ行きました。」.',
      },
      {
        questionJp: '「わたし」はどうして黒いめがねに決めましたか。',
        questionId: 'Mengapa "saya" memutuskan memilih kacamata hitam?',
        options: [
          'いちばん安かったから',
          '青いめがねが売り切れだったから',
          '友だちと同じ色だったから',
          '軽くて鼻や耳が痛くならなかったから',
        ],
        optionsId: [
          'Karena paling murah',
          'Karena kacamata biru sudah habis terjual',
          'Karena warnanya sama dengan milik teman',
          'Karena ringan dan tidak membuat hidung atau telinga sakit',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua disebutkan 「黒いめがねのほうが軽くて、鼻や耳が痛くならなかったので、それに決めました。」 (Lebih ringan dan tidak membuat hidung atau telinga sakit).',
      },
      {
        questionJp: '「わたし」はこれから目を大切にするために、何を気をつけますか。',
        questionId: 'Mulai sekarang, apa yang akan diperhatikan "saya" untuk menjaga mata?',
        options: [
          '暗い部屋で本を読まないようにすること',
          '毎日めがねを洗わないこと',
          '学校で黒板を見ないようにすること',
          'テレビを毎日五時間見ること',
        ],
        optionsId: [
          'Tidak membaca buku di ruangan gelap',
          'Tidak mencuci kacamata setiap hari',
          'Tidak melihat papan tulis di sekolah',
          'Menonton TV lima jam setiap hari',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「これからは暗い部屋で本を読まないようにして、目を大切にしたいです。」 (Tidak membaca buku di ruangan gelap agar menjaga mata).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // CERITA 3: Mencoba Kelas Yoga untuk Kesehatan Tubuh
  // =========================================================================
  {
    title: 'Mencoba Kelas Yoga untuk Kesehatan Tubuh',
    titleJp: '体の健康のためにヨガ教室へ行きました',
    paragraphs: [
      {
        jp: 'わたしは会社で毎日パソコンを使って仕事をしています。ずっと椅子に座っているので、最近、肩と腰がとても痛くなりました。体も少し硬くなったと感じていました。そこで、会社の友だちのミキさんにさそわれて、水曜日の夜にヨガ教室へ行ってみました。教室は駅の近くにあり、明るくてきれいな部屋でした。',
        id: 'Saya bekerja di perusahaan menggunakan komputer setiap hari. Karena terus duduk di kursi, akhir-akhir ini bahu dan pinggang saya menjadi sangat sakit. Saya juga merasa tubuh agak kaku. Oleh karena itu, atas ajakan teman kantor saya Miki, saya mencoba pergi ke kelas yoga pada Rabu malam. Kelasnya berada di dekat stasiun, berupa ruangan yang terang dan bersih.',
      },
      {
        jp: 'ヨガの先生はやさしい声で話し、ゆっくり動きを教えてくれました。まず、床に座って目を閉じて、深く息をすいました。それから、両手を上にあげて、背中や首をゆっくり伸ばしました。最初は足が少し痛かったですが、だんだん体が温かくなりました。一時間動くと、気持ちがすっとして、頭も軽くなりました。',
        id: 'Guru yoga berbicara dengan suara yang lembut dan mengajarkan gerakan secara perlahan. Pertama-tama, kami duduk di lantai, menutup mata, dan menarik napas dalam-dalam. Setelah itu, kami mengangkat kedua tangan ke atas dan meregangkan punggung serta leher perlahan. Awalnya kaki agak sakit, tetapi lama-kelamaan tubuh menjadi hangat. Setelah bergerak selama satu jam, perasaan menjadi segar dan kepala pun terasa ringan.',
      },
      {
        jp: '教室が終わったあと、わたしは水をたくさん飲みました。その日の夜は、いつもより早く眠ることができました。次の日の朝起きたとき、肩の痛みが少し楽になっていました。ミキさんと「来週もいっしょに行こうね」と約束しました。これからも毎週ヨガを続けて、元気な体を作りたいです。',
        id: 'Setelah kelas selesai, saya minum banyak air. Pada malam hari itu, saya bisa tidur lebih cepat daripada biasanya. Ketika bangun keesokan paginya, rasa sakit di bahu sudah agak mereda. Saya dan Miki berjanji, "Minggu depan ayo pergi bersama lagi ya." Mulai sekarang pun saya ingin terus yoga setiap minggu untuk membentuk tubuh yang sehat.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はなぜヨガ教室へ行ってみましたか。',
        questionId: 'Mengapa "saya" mencoba pergi ke kelas yoga?',
        options: [
          '毎日パソコンの仕事で肩と腰が痛くなり、友だちにさそわれたから',
          '会社の近くに新しいプールができたから',
          '先生になるために勉強しているから',
          '足が速くなりたかったから',
        ],
        optionsId: [
          'Karena bahu dan pinggang sakit akibat kerja komputer setiap hari serta diajak teman',
          'Karena ada kolam renang baru dekat kantor',
          'Karena sedang belajar untuk menjadi guru',
          'Karena ingin bisa berlari lebih cepat',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「ずっと椅子に座っているので、最近、肩と腰がとても痛くなりました。...会社の友だちのミキさんにさそわれて、水曜日の夜にヨガ教室へ行ってみました。」.',
      },
      {
        questionJp: 'ヨガ教室で、まず何をしましたか。',
        questionId: 'Di kelas yoga, apa yang pertama kali dilakukan?',
        options: [
          '部屋の中を十分走りました',
          '床に座って目を閉じて、深く息をすいました',
          '友だちと大きい声で歌いました',
          '冷たい水を三ばい飲みました',
        ],
        optionsId: [
          'Berlari sepuluh menit di dalam ruangan',
          'Duduk di lantai, menutup mata, dan menarik napas dalam-dalam',
          'Bernyanyi dengan suara keras bersama teman',
          'Minum tiga gelas air dingin',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan 「まず、床に座って目を閉じて、深く息をすいました。」 (Pertama duduk di lantai, menutup mata, dan menarik napas dalam-dalam).',
      },
      {
        questionJp: 'ヨガをした次の日の朝、「わたし」の体はどうでしたか。',
        questionId: 'Keesokan pagi setelah yoga, bagaimana kondisi tubuh "saya"?',
        options: [
          '頭がとても重くなりました',
          '熱が出て学校を休みました',
          '肩の痛みが少し楽になっていました',
          'おなかが痛くなりました',
        ],
        optionsId: [
          'Kepala menjadi sangat berat',
          'Demam dan libur sekolah',
          'Rasa sakit di bahu sudah agak mereda',
          'Perut menjadi sakit',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「次の日の朝起きたとき、肩の痛みが少し楽になっていました。」 (Rasa sakit di bahu sudah agak mereda).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 4: Membuat Sup Hangat Saat Musim Dingin
  // =========================================================================
  {
    title: 'Membuat Sup Hangat Saat Musim Dingin',
    titleJp: '寒い日に体の温まるスープを作りました',
    paragraphs: [
      {
        jp: '今日は朝から雪が降って、とても寒い一日でした。学校から家へ帰ったとき、わたしの手も足も氷のように冷たくなっていました。鼻の頭も赤くなっていました。母も仕事から帰ってきて、「今日は本当に寒いね」と言いました。そこで、わたしは家族のために温かい野菜スープを作ることにしました。',
        id: 'Hari ini salju turun sejak pagi dan menjadi hari yang sangat dingin. Ketika pulang dari sekolah ke rumah, baik tangan maupun kaki saya sudah sedingin es. Ujung hidung saya pun memerah. Ibu juga pulang dari kerja dan berkata, "Hari ini benar-benar dingin ya." Oleh karena itu, saya memutuskan membuat sup sayur hangat untuk keluarga.',
      },
      {
        jp: 'まず、台所で石鹸を使ってよく手を洗いました。それから、にんじん、じゃがいも、たまねぎを小さく切りました。大きななべに水と野菜ととり肉を入れて、ゆっくり煮ました。しょうがも少し入れると、いいにおいが台所に広がりました。しょうがは体を温めるのにとてもいいと母が教えてくれたのです。',
        id: 'Pertama-tama, saya mencuci tangan dengan bersih memakai sabun di dapur. Setelah itu, saya memotong kecil-kecil wortel, kentang, dan bawang bombai. Saya memasukkan air, sayuran, dan daging ayam ke dalam panci besar lalu merebusnya perlahan. Ketika saya menambahkan sedikit jahe juga, aroma harum menyebar di dapur. Ibu yang memberi tahu bahwa jahe sangat baik untuk menghangatkan tubuh.',
      },
      {
        jp: '三十分ほどして、あつあつのスープができました。家族みんなでテーブルに座って、いっしょに食べました。父は「おいしい！ お腹の中からぽかぽかするね」と笑顔で言いました。わたしもスープを飲むと、冷たかった手や足がだんだん温かくなりました。寒い冬は、温かい食べ物を食べて元気を保ちたいと思います。',
        id: 'Sekitar tiga puluh menit kemudian, sup yang panas mengepul pun selesai. Seluruh keluarga duduk di meja dan makan bersama. Ayah berkata sambil tersenyum, "Enak! Dari dalam perut terasa hangat ya." Saya pun ketika minum sup, tangan dan kaki yang tadinya dingin perlahan menjadi hangat. Di musim dingin yang dingin, saya ingin menjaga kebugaran dengan makan makanan hangat.',
      },
    ],
    questions: [
      {
        questionJp: '学校から帰ったとき、「わたし」の手と足はどうでしたか。',
        questionId: 'Ketika pulang dari sekolah, bagaimana kondisi tangan dan kaki "saya"?',
        options: [
          'あせをたくさんかいていました',
          'とても温かかったです',
          '氷のように冷たくなっていました',
          'けがをして痛かったです',
        ],
        optionsId: [
          'Banyak berkeringat',
          'Sangat hangat',
          'Sudah sedingin es',
          'Terluka dan sakit',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis 「学校から家へ帰ったとき、わたしの手も足も氷のように冷たくなっていました。」 (Tangan maupun kaki sudah sedingin es).',
      },
      {
        questionJp: '「わたし」はスープに何を入れると体が温まると母から教わりましたか。',
        questionId: 'Menurut ibu, bahan apa yang dimasukkan ke sup agar menghangatkan tubuh?',
        options: [
          'さとう',
          'しょうが',
          'チーズ',
          'レモン',
        ],
        optionsId: [
          'Gula',
          'Jahe',
          'Keju',
          'Lemon',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan 「しょうがは体を温めるのにとてもいいと母が教えてくれたのです。」 (Jahe sangat baik untuk menghangatkan tubuh).',
      },
      {
        questionJp: 'スープを食べたあと、父は何と言いましたか。',
        questionId: 'Setelah makan sup, apa yang dikatakan ayah?',
        options: [
          '少しからいですね',
          'もう少し冷たいほうがいいです',
          'あしたもパンが食べたいです',
          'おいしい！ お腹の中からぽかぽかするね',
        ],
        optionsId: [
          'Agak pedas ya',
          'Lebih baik sedikit lebih dingin',
          'Besok juga ingin makan roti',
          'Enak! Dari dalam perut terasa hangat ya',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「父は『おいしい！ お腹の中からぽかぽかするね』と笑顔で言いました。」.',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // CERITA 5: Belajar Bahasa Isyarat dengan Tangan dan Wajah
  // =========================================================================
  {
    title: 'Belajar Bahasa Isyarat dengan Tangan dan Wajah',
    titleJp: '手と顔を使って手話を習いました',
    paragraphs: [
      {
        jp: '先週の土曜日、市の図書館で手話の教室がありました。手話は耳が聞こえない人と話すときに使う、大切なことばです。わたしは前から手話にきょうみがあったので、姉といっしょに参加しました。教室には小学生からお年寄りまで、二十人ぐらいの人が集まっていました。みんなとても熱心に先生の話を聞いていました。',
        id: 'Hari Sabtu minggu lalu, ada kelas bahasa isyarat di perpustakaan kota. Bahasa isyarat adalah bahasa penting yang digunakan saat berbicara dengan orang yang tidak bisa mendengar. Karena sejak dulu saya tertarik pada bahasa isyarat, saya ikut bersama kakak perempuan. Di kelas berkumpul sekitar dua puluh orang, mulai dari murid SD hingga lansia. Semuanya mendengarkan penjelasan guru dengan sangat sungguh-sungguh.',
      },
      {
        jp: '先生はまず、「おはよう」「ありがとう」「こんにちは」などのあいさつを教えてくれました。手話では、手や指を動かすだけではなく、顔の表情や口の動きもとても大事だそうです。たとえば、うれしいときは笑顔で、困ったときは少し心配そうな顔をして話します。わたしは姉と向かい合って、何度も手を動かして練習しました。最初は指の動きが難しかったですが、少しずつできるようになりました。',
        id: 'Pertama-tama guru mengajarkan salam seperti "selamat pagi", "terima kasih", dan "halo". Dalam bahasa isyarat, katanya bukan hanya menggerakkan tangan dan jari, tetapi ekspresi wajah dan gerakan mulut juga sangat penting. Misalnya, saat senang berbicara dengan senyuman, dan saat kesulitan dengan wajah agak khawatir. Saya berhadap-hadapan dengan kakak dan berlatih menggerakkan tangan berkali-kali. Awalnya gerakan jari terasa sulit, tetapi sedikit demi sedikit saya mulai bisa.',
      },
      {
        jp: '最後に、自分の名前を手話で表す練習もしました。声を使わなくても、手と顔で気持ちを伝えることができると分かりました。教室が終わったあと、わたしは先生に手話で「ありがとう」と伝えました。先生はにっこり笑って、同じように手話で答えてくれました。来月もまた教室へ行って、もっといろいろな言葉を覚えたいです。',
        id: 'Terakhir, kami juga berlatih menyampaikan nama sendiri dengan bahasa isyarat. Saya jadi mengerti bahwa meskipun tanpa menggunakan suara, kita bisa menyampaikan perasaan dengan tangan dan wajah. Setelah kelas selesai, saya menyampaikan "terima kasih" kepada guru dengan bahasa isyarat. Guru tersenyum ramah dan membalas dengan bahasa isyarat yang sama. Bulan depan saya ingin pergi ke kelas lagi dan menghafal lebih banyak kata.',
      },
    ],
    questions: [
      {
        questionJp: '手話の教室はどこで行われましたか。',
        questionId: 'Di mana kelas bahasa isyarat diadakan?',
        options: [
          '市の図書館',
          '駅の近くの公園',
          'わたしの学校',
          '大きな病院',
        ],
        optionsId: [
          'Perpustakaan kota',
          'Taman dekat stasiun',
          'Sekolah saya',
          'Rumah sakit besar',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「先週の土曜日、市の図書館で手話の教室がありました。」 (Kelas bahasa isyarat diadakan di perpustakaan kota).',
      },
      {
        questionJp: '手話では、手や指を動かすほかに何が大事だと先生が言いましたか。',
        questionId: 'Dalam bahasa isyarat, selain menggerakkan tangan dan jari, apa lagi yang dikatakan guru sangat penting?',
        options: [
          '大きい声で話すこと',
          '速く走ること',
          '顔の表情や口の動き',
          '目を閉じて聞くこと',
        ],
        optionsId: [
          'Berbicara dengan suara keras',
          'Berlari dengan cepat',
          'Ekspresi wajah dan gerakan mulut',
          'Mendengarkan sambil menutup mata',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan 「手話では、手や指を動かすだけではなく、顔の表情や口の動きもとても大事だそうです。」 (Ekspresi wajah dan gerakan mulut juga sangat penting).',
      },
      {
        questionJp: '教室が終わったあと、「わたし」は先生に何を伝えましたか。',
        questionId: 'Setelah kelas selesai, apa yang disampaikan "saya" kepada guru?',
        options: [
          '「おはよう」',
          '「ありがとう」',
          '「おやすみなさい」',
          '「さようなら」',
        ],
        optionsId: [
          '"Selamat pagi"',
          '"Terima kasih"',
          '"Selamat tidur"',
          '"Selamat tinggal"',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga tertulis 「教室が終わったあと、わたしは先生に手話で『ありがとう』と伝えました。」 (Menyampaikan "terima kasih" dengan bahasa isyarat).',
      },
    ],
    level: 'hard',
  },
];
