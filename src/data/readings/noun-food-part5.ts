import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_FOOD_PART5: QuizReadingRaw[] = [
  // =========================================================================
  // 1. Kelas Memasak Gyoza di Pusat Komunitas
  // =========================================================================
  {
    title: 'Kelas Memasak Gyoza di Pusat Komunitas',
    titleJp: '地域のセンターでぎょうざ教室',
    paragraphs: [
      {
        jp: '先週の土曜日に、市のセンターで開かれたぎょうざの料理教室に参加しました。わたしはレストランでぎょうざを食べたことがありますが、自分で作ったことはありませんでした。教室は午前十時に始まるので、九時四十五分までに受付へ行かなければなりませんでした。参加費は千円で、材料代と飲み物代が入っていました。当日は学生から会社員まで、十二人ぐらいの人が集まりました。',
        id: 'Pada hari Sabtu minggu lalu, saya mengikuti kelas memasak gyoza yang diadakan di pusat komunitas kota. Saya pernah makan gyoza di restoran, tetapi saya belum pernah membuatnya sendiri. Karena kelas dimulai pukul sepuluh pagi, kami harus pergi ke meja pendaftaran paling lambat pukul sembilan empat puluh lima. Biaya partisipasinya 1.000 yen, sudah termasuk biaya bahan dan minuman. Pada hari itu, sekitar dua belas orang berkumpul, mulai dari pelajar hingga karyawan perusahaan.',
      },
      {
        jp: '料理を始めるまえに、先生からいくつか大切な注意を聞きました。まず、長い時間手をしっかり洗ってから、エプロンをつけなければなりません。また、あぶないので、台所の中で走ったり、大きい声でさわいだりしてはいけません。写真は料理が終わったあとでとってもいいですが、作っている間はとってはいけませんでした。みんな先生の話をメモしながら、まじめに聞いていました。',
        id: 'Sebelum mulai memasak, kami mendengar beberapa peringatan penting dari guru. Pertama, setelah mencuci tangan dengan bersih dalam waktu yang cukup, kami harus memakai celemek. Selain itu, karena berbahaya, kami tidak boleh berlari atau ribut dengan suara keras di dalam dapur. Foto boleh diambil setelah selesai memasak, tetapi tidak boleh diambil selama sedang memasak. Semua orang mendengarkan dengan serius sambil mencatat penjelasan guru.',
      },
      {
        jp: 'はじめに、キャベツとにらとぶた肉を細かく切って、塩やしょうゆを入れてよく混ぜました。次に、うすいかわにぐをのせて、水をすこしつけながらきれいに包みました。最初の三つは形がうまくできませんでしたが、となりの田中さんがやさしく教えてくれたので、だんだん上手になりました。全部で一人十五個ぐらい作って、大きいフライパンで焼きました。お湯をすこし入れてふたをすると、中までしっかり火が通るそうです。',
        id: 'Pertama-tama, kami memotong halus kubis, kucai, dan daging babi, lalu menambahkan garam dan kecap asin serta mengaduknya dengan baik. Berikutnya, kami meletakkan isian di atas kulit tipis dan membungkusnya dengan rapi sambil mengoleskan sedikit air. Tiga buah pertama bentuknya tidak berhasil dengan baik, tetapi karena Tanaka-san di sebelah saya mengajari dengan ramah, lama-kelamaan saya menjadi mahir. Secara keseluruhan, masing-masing membuat sekitar lima belas buah dan memanggangnya di wajan besar. Katanya, jika menambahkan sedikit air panas dan menutupnya, bagian dalamnya akan matang dengan merata.',
      },
      {
        jp: '焼きあがったぎょうざは外がぱりぱりしていて、中からあたたかい肉汁が出てとてもおいしかったです。わたしはスーパーで買うぎょうざより、手作りのほうがおいしいと思いました。食べ終わったあとで、先生から家でも作れるレシピの紙をもらいました。みんなで食器を洗って片づけてから、午後一時ごろに教室を出ました。次の週末は、家族のために家でもぎょうざを作ってみようと思います。',
        id: 'Gyoza yang selesai dipanggang bagian luarnya renyah, dan dari dalamnya keluar sari daging hangat yang sangat lezat. Saya berpikir gyoza buatan sendiri lebih enak daripada gyoza yang dibeli di supermarket. Setelah selesai makan, saya menerima kertas resep dari guru yang bisa dibuat di rumah juga. Setelah semua mencuci dan membereskan peralatan makan, kami keluar dari kelas sekitar pukul satu siang. Akhir pekan depan, saya berencana mencoba membuat gyoza di rumah untuk keluarga.',
      },
    ],
    questions: [
      {
        questionJp: 'この料理教室で、してもいいことはどれですか。',
        questionId: 'Hal manakah yang boleh dilakukan di kelas memasak ini?',
        options: [
          'ぎょうざを作っている間に写真をとること。',
          '料理が終わったあとで写真をとること。',
          '手を洗わないでエプロンをつけること。',
          '台所の中で走ること。',
        ],
        optionsId: [
          'Mengambil foto saat sedang membuat gyoza.',
          'Mengambil foto setelah selesai memasak.',
          'Memakai celemek tanpa mencuci tangan.',
          'Berlari di dalam dapur.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「写真は料理が終わったあとでとってもいいですが、作っている間はとってはいけませんでした」 (Foto boleh diambil setelah selesai memasak, tetapi tidak boleh saat sedang membuat).',
      },
      {
        questionJp: 'わたしはどうしてぎょうざを包むのが上手になりましたか。',
        questionId: 'Mengapa "saya" menjadi mahir membungkus gyoza?',
        options: [
          '家で毎日練習していたからです。',
          '田中さんがやさしく教えてくれたからです。',
          '先生のレシピをまえの日から読んでいたからです。',
          'スーパーのぎょうざをよく見ていたからです。',
        ],
        optionsId: [
          'Karena sudah berlatih setiap hari di rumah.',
          'Karena Tanaka-san mengajari dengan ramah.',
          'Karena sudah membaca resep guru sejak hari sebelumnya.',
          'Karena sering memperhatikan gyoza supermarket.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 disebutkan 「となりの田中さんがやさしく教えてくれたので、だんだん上手になりました」.',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'わたしはこの教室のまえに、家でぎょうざを作ったことがあります。',
          '参加費の千円には飲み物代が入っていませんでした。',
          '教室は午前十時から午後一時ごろまででした。',
          '一人三十個ぐらいのぎょうざを作りました。',
        ],
        optionsId: [
          '"Saya" pernah membuat gyoza di rumah sebelum kelas ini.',
          'Biaya partisipasi 1.000 yen belum termasuk biaya minuman.',
          'Kelas berlangsung dari pukul 10 pagi sampai sekitar pukul 1 siang.',
          'Masing-masing orang membuat sekitar 30 buah gyoza.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「教室は午前十時に始まる」 dan di paragraf 4 「午後一時ごろに教室を出ました」, sehingga kelas berlangsung dari pukul 10 pagi hingga sekitar pukul 1 siang.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 2. Aturan Makan Sehat Sebelum Lomba Lari
  // =========================================================================
  {
    title: 'Aturan Makan Sehat Sebelum Lomba Lari',
    titleJp: 'マラソンのまえの健康な食事',
    paragraphs: [
      {
        jp: '来週の日曜日に、町の十キロマラソンに出ることにしました。去年も一度出たことがありますが、そのときは練習のまえにあまり食べなかったので、とちゅうでおなかがすいてしまいました。今年は最後まで元気に走りたいので、二週間まえから毎日の食事に気をつけています。インターネットで調べたり、走るのが好きな友だちに聞いたりして、食事の計画を作りました。毎日同じ時間に食べることも大切だと思いました。',
        id: 'Pada hari Minggu minggu depan, saya memutuskan untuk mengikuti maraton 10 kilometer di kota. Tahun lalu saya juga pernah ikut sekali, tetapi waktu itu karena saya tidak banyak makan sebelum latihan, saya menjadi lapar di tengah jalan. Tahun ini karena ingin berlari dengan bersemangat sampai akhir, saya memperhatikan makanan setiap hari sejak dua minggu sebelumnya. Saya membuat rencana makan dengan mencari di internet dan bertanya kepada teman yang suka berlari. Saya juga berpikir makan di jam yang sama setiap hari itu penting.',
      },
      {
        jp: '平日の朝ご飯は、ごはんやパンとたまご、それにバナナを食べるようにしています。バナナはすぐエネルギーになるので、走るまえに食べてもいいそうです。昼ご飯にはとり肉や魚と野菜をたくさん食べて、体の力をつけます。でも、あぶらの多い揚げ物や、とても辛い料理は、おなかの調子が悪くなることがあるので食べてはいけません。甘いケーキやジュースも、大会が終わるまでがまんしなければなりません。',
        id: 'Untuk sarapan hari kerja, saya berusaha makan nasi atau roti, telur, dan pisang. Karena pisang cepat menjadi energi, katanya boleh dimakan sebelum berlari. Untuk makan siang, saya banyak makan daging ayam atau ikan dan sayuran untuk membangun tenaga tubuh. Namun, gorengan yang banyak minyak atau masakan yang sangat pedas tidak boleh dimakan karena bisa membuat kondisi perut memburuk. Kue manis dan jus juga harus ditahan sampai lomba selesai.',
      },
      {
        jp: 'きのう、同じマラソンに出る友だちの健太さんが、スポーツドリンクと小さいおにぎりの作り方の本を貸してくれました。健太さんは「大会の日の朝は、走る二時間まえまでに食べ終わったほうがいいよ」と教えてくれました。走るすぐまえにたくさん食べると、おなかがいたくなるからだそうです。また、走っている間はのどがかわくまえに、少しずつ水を飲まなければなりません。大会が終わったあとで、二人でおいしいラーメンを食べに行こうと約束しました。',
        id: 'Kemarin, teman saya Kenta yang ikut maraton yang sama meminjamkan buku tentang cara membuat onigiri kecil dan minuman olahraga. Kenta memberi tahu, "Pada pagi hari lomba, sebaiknya selesai makan paling lambat dua jam sebelum berlari." Katanya karena jika makan banyak tepat sebelum berlari, perut akan sakit. Selain itu, selama berlari kita harus minum air sedikit demi sedikit sebelum merasa haus. Kami berjanji akan pergi makan ramen lezat berdua setelah lomba selesai.',
      },
    ],
    questions: [
      {
        questionJp: '去年マラソンに出たとき、どうしてとちゅうでおなかがすいてしまいましたか。',
        questionId: 'Ketika ikut maraton tahun lalu, mengapa "saya" menjadi lapar di tengah jalan?',
        options: [
          '辛い料理を食べたからです。',
          '練習のまえにあまり食べなかったからです。',
          '水を飲みすぎたからです。',
          'バナナしか食べなかったからです。',
        ],
        optionsId: [
          'Karena makan masakan pedas.',
          'Karena tidak banyak makan sebelum latihan.',
          'Karena terlalu banyak minum air.',
          'Karena hanya makan pisang.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「そのときは練習のまえにあまり食べなかったので、とちゅうでおなかがすいてしまいました」.',
      },
      {
        questionJp: '健太さんのアドバイスによると、大会の日の朝ご飯はいつ食べ終わらなければなりませんか。',
        questionId: 'Menurut saran Kenta, kapan sarapan di hari lomba harus selesai dimakan?',
        options: [
          '走るすぐまえです。',
          '走る三十分まえまでです。',
          '走る二時間まえまでです。',
          '大会が終わったあとです。',
        ],
        optionsId: [
          'Tepat sebelum berlari.',
          'Paling lambat 30 menit sebelum berlari.',
          'Paling lambat 2 jam sebelum berlari.',
          'Setelah lomba selesai.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 disebutkan 「大会の日の朝は、走る二時間まえまでに食べ終わったほうがいいよ」.',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '大会のまえに、あぶらの多い揚げ物をたくさん食べます。',
          'わたしは今年はじめて十キロマラソンに出ます。',
          '走っている間は、のどがかわいたあとで水をたくさん飲みます。',
          '大会が終わったあとで、健太さんとラーメンを食べに行く約束をしました。',
        ],
        optionsId: [
          'Sebelum lomba, banyak makan gorengan berminyak.',
          '"Saya" baru pertama kali ikut maraton 10 km tahun ini.',
          'Selama berlari, minum banyak air setelah merasa haus.',
          'Setelah lomba selesai, berjanji pergi makan ramen bersama Kenta.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「大会が終わったあとで、二人でおいしいラーメンを食べに行こうと約束しました」. Pilihan lain bertentangan dengan isi teks.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 3. Festival Kuliner Dunia di Taman Kota
  // =========================================================================
  {
    title: 'Festival Kuliner Dunia di Taman Kota',
    titleJp: '市の公園の国際料理フェスティバル',
    paragraphs: [
      {
        jp: 'きのうの日曜日に、市の大きい公園で国際料理フェスティバルがありました。このイベントでは、アジアやヨーロッパなど、二十くらいの国の料理を食べることができます。入口でチケットを買わなければなりませんが、入場料は無料でした。一枚五百円のチケットを四枚買うと、二百円安くなって千八百円になりました。わたしは友だちの美咲さんといっしょに行って、それぞれ四枚セットを買いました。',
        id: 'Pada hari Minggu kemarin, ada festival kuliner internasional di taman besar kota. Di acara ini, kita bisa mencicipi masakan dari sekitar dua puluh negara seperti Asia dan Eropa. Kita harus membeli tiket di pintu masuk, tetapi biaya masuknya gratis. Jika membeli empat lembar tiket seharga 500 yen per lembar, harganya menjadi lebih murah 200 yen yaitu 1.800 yen. Saya pergi bersama teman saya Misaki, dan kami masing-masing membeli paket empat lembar.',
      },
      {
        jp: '会場はとても広くて、おいしいにおいが広がっていました。はじめに、わたしはインドのカレーとナンをチケット一枚で買いました。すこし辛かったけれど、スパイスのいい香りがしてとてもおいしかったです。美咲さんはタイの焼きそばを買って、わたしにもすこし分けてくれました。わたしはタイ料理を食べたことがなかったので、甘くてすっぱい味におどろきました。',
        id: 'Lokasinya sangat luas dan aroma lezat menyebar ke mana-mana. Pertama-tama, saya membeli kari India dan naan dengan satu lembar tiket. Rasanya sedikit pedas, tetapi beraroma rempah yang harum dan sangat enak. Misaki membeli mi goreng Thailand dan berbagi sedikit kepada saya juga. Karena saya belum pernah makan masakan Thailand, saya terkejut dengan rasanya yang manis dan asam.',
      },
      {
        jp: 'そのあとで、イタリアのピザとトルコのアイスクリームも食べました。ピザは焼きたてでチーズがたくさん入っていたので、美咲さんは「今日食べた中でいちばんおいしい」と言いました。トルコのアイスクリームはよくのびて、甘くておもしろい食感でした。午後二時ごろになると人がもっとふえて、人気のお店には長い列ができました。わたしたちはチケットが一枚残っていたので、最後にブラジルのコーヒーを飲みながら、ステージの音楽を聞きました。',
        id: 'Setelah itu, kami juga makan pizza Italia dan es krim Turki. Karena pizzanya baru dipanggang dan berisi banyak keju, Misaki berkata, "Ini yang paling enak di antara yang dimakan hari ini." Es krim Turki sangat mulur, manis, dan memiliki tekstur yang unik. Ketika sekitar pukul dua siang, orang-orang semakin bertambah dan antrean panjang terbentuk di kedai-kedai populer. Karena kami masing-masing masih punya satu lembar tiket tersisa, akhirnya kami mendengarkan musik panggung sambil minum kopi Brasil.',
      },
      {
        jp: '会場ではゴミを地面にすててはいけなかったので、食べ終わった容器は全部ゴミ箱へ持って行きました。一日でいろいろな国の料理を食べたり、外国の人と話したりして、とても楽しい思い出になりました。家の近くにこんなイベントがあると、旅行に行かなくても世界の味が楽しめていいと思います。帰るまえに、家族のおみやげに外国のクッキーを一箱買いました。来年もまた美咲さんといっしょに来たいです。',
        id: 'Di lokasi acara tidak boleh membuang sampah ke tanah, jadi semua wadah setelah selesai makan kami bawa ke tempat sampah. Dalam sehari kami mencicipi masakan berbagai negara dan mengobrol dengan orang asing, sehingga menjadi kenangan yang sangat menyenangkan. Saya pikir jika ada acara seperti ini di dekat rumah, bagus sekali karena bisa menikmati rasa dunia tanpa perlu bepergian. Sebelum pulang, saya membeli sekotak kue kering luar negeri sebagai oleh-oleh untuk keluarga. Tahun depan saya ingin datang lagi bersama Misaki.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはチケットを四枚買うのに、いくら払いましたか。',
        questionId: 'Berapa yang dibayar "saya" untuk membeli 4 lembar tiket?',
        options: [
          '五百円です。',
          '千五百円です。',
          '千八百円です。',
          '二千円です。',
        ],
        optionsId: [
          '500 yen.',
          '1.500 yen.',
          '1.800 yen.',
          '2.000 yen.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「一枚五百円のチケットを四枚買うと、二百円安くなって千八百円になりました。わたしは友だちの美咲さんといっしょに行って、それぞれ四枚セットを買いました」.',
      },
      {
        questionJp: 'わたしはどうしてタイの焼きそばの味におどろきましたか。',
        questionId: 'Mengapa "saya" terkejut dengan rasa mi goreng Thailand?',
        options: [
          'とても辛かったからです。',
          'タイ料理を食べたことがなくて、甘くてすっぱい味だったからです。',
          'チーズがたくさん入っていたからです。',
          'とても冷たかったからです。',
        ],
        optionsId: [
          'Karena sangat pedas.',
          'Karena belum pernah makan masakan Thailand dan rasanya manis serta asam.',
          'Karena berisi banyak keju.',
          'Karena sangat dingin.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「わたしはタイ料理を食べたことがなかったので、甘くてすっぱい味におどろきました」.',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'フェスティバルの入場料は五百円でした。',
          '美咲さんはインドのカレーがいちばんおいしいと言いました。',
          'わたしたちは最後にブラジルのコーヒーを飲みました。',
          '午後二時ごろになると人が少なくなりました。',
        ],
        optionsId: [
          'Biaya masuk festival adalah 500 yen.',
          'Misaki mengatakan kari India yang paling enak.',
          'Kami akhirnya minum kopi Brasil.',
          'Ketika sekitar pukul 2 siang, orang-orang menjadi sedikit.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「最後にブラジルのコーヒーを飲みながら、ステージの音楽を聞きました」. Biaya masuk gratis, Misaki memuji pizza, dan pukul 2 siang orang justru bertambah.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 4. Pengalaman Bekerja Paruh Waktu di Toko Roti
  // =========================================================================
  {
    title: 'Pengalaman Bekerja Paruh Waktu di Toko Roti',
    titleJp: 'パン屋のアルバイトの経験',
    paragraphs: [
      {
        jp: 'わたしは三か月まえから、駅の北口にある小さいパン屋でアルバイトをしています。週に三回、火曜日と木曜日と土曜日の朝七時から十一時まで働いています。朝早いので、六時には起きて家を出なければなりません。はじめは起きるのがとても大変でしたが、今はもうなれました。お店に着くと、焼きたてのパンのいいにおいがするので、ねむくても元気になります。',
        id: 'Sejak tiga bulan lalu, saya bekerja paruh waktu di sebuah toko roti kecil di pintu keluar utara stasiun. Saya bekerja tiga kali seminggu, pada hari Selasa, Kamis, dan Sabtu dari pukul tujuh hingga sebelas pagi. Karena pagi sekali, saya harus bangun pukul enam dan berangkat dari rumah. Awalnya bangun pagi sangat berat, tetapi sekarang saya sudah terbiasa. Saat tiba di toko, aroma roti yang baru dipanggang sangat harum sehingga meski mengantuk saya menjadi bersemangat.',
      },
      {
        jp: '仕事はレジでお金をいただいたり、パンをふくろに入れたり、コーヒーを淹れたりすることです。お客さんが来るまえに、テーブルをきれいにふいて、パンをならべなければなりません。火曜日と木曜日は会社へ行く人が多くて、七時半から八時半までがいちばんいそがしいです。でも、土曜日は家族づれが多いので、十時ごろがいちばんこみます。いそがしいときでも、まちがえないように落ち着いて話さなければなりません。',
        id: 'Pekerjaan saya adalah menerima uang di kasir, memasukkan roti ke kantong, dan menyeduh kopi. Sebelum pelanggan datang, saya harus mengelap meja hingga bersih dan menata roti. Pada hari Selasa dan Kamis banyak orang yang pergi ke kantor, sehingga pukul setengah delapan sampai setengah sembilan yang paling sibuk. Namun, pada hari Sabtu banyak keluarga yang datang, sehingga sekitar pukul sepuluh yang paling ramai. Meskipun sedang sibuk, saya harus berbicara dengan tenang agar tidak salah.',
      },
      {
        jp: '店長はとてもやさしい人で、仕事が終わったあとでいつもあたたかい紅茶をくれます。また、売れ残ったパンがあるときは、二つまで家へ持って帰ってもいいです。わたしのいちばん好きなパンは、中に甘いクリームが入ったパンと、チーズとトマトのパンです。先月は店長から、あんぱんの作り方も少し教えてもらいました。このアルバイトのおかげで、料理にもっときょうみを持つようになりました。',
        id: 'Manajer toko adalah orang yang sangat baik, dan setelah pekerjaan selesai beliau selalu memberi saya teh hitam hangat. Selain itu, jika ada roti yang tersisa tidak terjual, saya boleh membawanya pulang ke rumah maksimal dua buah. Roti yang paling saya sukai adalah roti berisi krim manis di dalamnya serta roti keju dan tomat. Bulan lalu saya juga diajari sedikit cara membuat roti kacang merah (anpan) oleh manajer. Berkat kerja paruh waktu ini, saya menjadi lebih tertarik pada memasak.',
      },
    ],
    questions: [
      {
        questionJp: 'このパン屋で、土曜日にいちばんこむのは何時ごろですか。',
        questionId: 'Di toko roti ini, sekitar pukul berapa waktu paling ramai pada hari Sabtu?',
        options: [
          '朝六時ごろです。',
          '七時半から八時半までです。',
          '朝十時ごろです。',
          '午前十一時ごろです。',
        ],
        optionsId: [
          'Sekitar pukul 6 pagi.',
          'Dari pukul 7:30 sampai 8:30.',
          'Sekitar pukul 10 pagi.',
          'Sekitar pukul 11 pagi.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「土曜日は家族づれが多いので、十時ごろがいちばんこみます」. Pukul 7:30–8:30 adalah jam sibuk hari Selasa dan Kamis.',
      },
      {
        questionJp: '仕事が終わったあとで、わたしは店長から何をもらえますか。',
        questionId: 'Setelah pekerjaan selesai, apa yang bisa didapatkan "saya" dari manajer?',
        options: [
          '冷たいコーヒーとサンドイッチです。',
          'あたたかい紅茶と、残っていればパンを二つまでです。',
          '毎日かならずパンを五つもらえます。',
          'あたたかいスープとケーキです。',
        ],
        optionsId: [
          'Kopi dingin dan sandwich.',
          'Teh hitam hangat, dan maksimal dua roti jika ada yang tersisa.',
          'Setiap hari pasti mendapat lima roti.',
          'Sup hangat dan kue.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「仕事が終わったあとでいつもあたたかい紅茶をくれます。また、売れ残ったパンがあるときは、二つまで家へ持って帰ってもいいです」.',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'わたしは毎日パン屋でアルバイトをしています。',
          'パン屋は駅の南口にあります。',
          'お客さんが来るまえに、テーブルをふいてパンをならべます。',
          'わたしは今も朝六時に起きるのが大変だと思っています。',
        ],
        optionsId: [
          '"Saya" bekerja paruh waktu setiap hari di toko roti.',
          'Toko roti berada di pintu keluar selatan stasiun.',
          'Sebelum pelanggan datang, mengelap meja dan menata roti.',
          '"Saya" sampai sekarang masih merasa berat bangun pukul enam pagi.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「お客さんが来るまえに、テーブルをきれいにふいて、パンをならべなければなりません」. Pilihan lain salah (bekerja 3 kali seminggu, di pintu utara, dan sekarang sudah terbiasa bangun pagi).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 5. Mencoba Memasak Nabe di Musim Dingin
  // =========================================================================
  {
    title: 'Mencoba Memasak Nabe di Musim Dingin',
    titleJp: '冬に友だちとなべ料理を作りました',
    paragraphs: [
      {
        jp: 'きのうはとても寒くて雪が少しふったので、友だち三人といっしょにわたしの部屋でなべ料理を作ることにしました。なべは日本の冬の有名な料理で、大きいなべに野菜や肉を入れて煮ながら食べます。友だちのアリさんは宗教の理由でぶた肉を食べてはいけないので、今日はとり肉と魚を使うことにしました。みんなが食べられる材料を選ぶのはとても大切だと思います。部屋のテーブルにガスコンロを置いて、準備を始めました。',
        id: 'Kemarin sangat dingin dan turun sedikit salju, jadi saya memutuskan membuat masakan nabe di kamar saya bersama tiga teman. Nabe adalah masakan terkenal musim dingin di Jepang, dimakan sambil merebus sayuran dan daging di dalam panci besar. Karena teman saya Ali tidak boleh makan daging babi karena alasan agama, hari ini kami memutuskan memakai daging ayam dan ikan. Saya pikir memilih bahan yang bisa dimakan semua orang sangatlah penting. Kami meletakkan kompor gas portabel di atas meja kamar dan memulai persiapan.',
      },
      {
        jp: '午後四時にみんなでスーパーへ買い物に行きました。白菜を一玉、ねぎを二本、とうふを二丁、それにとり肉とたらという魚を買いました。最後に入れるうどんも二ふくろ買いました。全部で二千四百円だったので、四人で割って一人六百円でした。外食するよりずっと安いので、みんな喜びました。',
        id: 'Pada pukul empat sore kami semua pergi berbelanja ke supermarket. Kami membeli satu buah sawi putih, dua batang daun bawang, dua potong tahu, serta daging ayam dan ikan bernama tara (kod). Kami juga membeli dua bungkus udon untuk dimasukkan di akhir. Totalnya 2.400 yen, jadi dibagi empat orang menjadi 600 yen per orang. Karena jauh lebih murah daripada makan di luar, semua orang senang.',
      },
      {
        jp: '部屋に帰ってから、みんなで仕事を分けて準備をしました。わたしとアリさんは野菜を洗ったり切ったりして、ほかの二人はスープを作りました。スープはしょうゆと塩をベースにして、すこししょうがを入れました。なべが温まったあとで、まず肉と魚を入れて、次に野菜ととうふを入れました。二十分ぐらい待つと、とてもいいにおいがしてきて、みんなおなかがすきました。',
        id: 'Setelah pulang ke kamar, kami semua membagi tugas dan melakukan persiapan. Saya dan Ali mencuci dan memotong sayuran, sementara dua orang lainnya membuat kuah. Kuahnya berbahan dasar kecap asin dan garam, lalu diberi sedikit jahe. Setelah panci hangat, pertama kami memasukkan daging dan ikan, lalu sayuran dan tahu. Setelah menunggu sekitar dua puluh menit, aroma yang sangat harum mulai tercium dan semua orang merasa lapar.',
      },
      {
        jp: 'みんなでテーブルをかこんで、あつい料理をふうふうしながら食べました。アリさんは「日本のなべを食べたことがなかったけれど、野菜がたくさん食べられて体があたたまるね」と言いました。ぐをほとんど食べたあとで、残ったスープにうどんを入れて食べました。しょうがのきいたスープとうどんがよく合って、最高でした。寒い冬には、またみんなでなべパーティーをしたいと思いました。',
        id: 'Kami semua duduk mengelilingi meja dan makan masakan panas sambil meniup-niupnya. Ali berkata, "Aku belum pernah makan nabe Jepang, tapi enak ya bisa makan banyak sayur dan tubuh jadi hangat." Setelah hampir semua isian habis dimakan, kami memasukkan udon ke dalam sisa kuah dan memakannya. Kuah yang terasa jahenya sangat cocok dengan udon, rasanya luar biasa. Di musim dingin yang dingin ini, saya berpikir ingin mengadakan pesta nabe lagi bersama semuanya.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてとり肉と魚を使うことにしましたか。',
        questionId: 'Mengapa mereka memutuskan memakai daging ayam dan ikan?',
        options: [
          'ぶた肉がスーパーで売り切れていたからです。',
          'アリさんが宗教の理由でぶた肉を食べてはいけないからです。',
          'とり肉がいちばん高かったからです。',
          'みんな魚しか好きではないからです。',
        ],
        optionsId: [
          'Karena daging babi habis terjual di supermarket.',
          'Karena Ali tidak boleh makan daging babi karena alasan agama.',
          'Karena daging ayam paling mahal.',
          'Karena semua hanya suka ikan.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「友だちのアリさんは宗教の理由でぶた肉を食べてはいけないので、今日はとり肉と魚を使うことにしました」.',
      },
      {
        questionJp: '材料代は一人いくらでしたか。',
        questionId: 'Berapa biaya bahan per orang?',
        options: [
          '四百円です。',
          '六百円です。',
          '八百円です。',
          '二千四百円です。',
        ],
        optionsId: [
          '400 yen.',
          '600 yen.',
          '800 yen.',
          '2.400 yen.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「全部で二千四百円だったので、四人で割って一人六百円でした」 (total 4 orang: "saya" + 3 teman).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'うどんはなべのいちばんはじめに入れました。',
          'アリさんはまえに日本のなべを食べたことがありました。',
          'わたしとアリさんは野菜を洗ったり切ったりしました。',
          'なべ料理は外食するより高かったです。',
        ],
        optionsId: [
          'Udon dimasukkan paling awal ke dalam panci.',
          'Ali sebelumnya sudah pernah makan nabe Jepang.',
          '"Saya" dan Ali mencuci dan memotong sayuran.',
          'Masakan nabe lebih mahal daripada makan di luar.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「わたしとアリさんは野菜を洗ったり切ったりして、ほかの二人はスープを作りました」.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 6. Perbandingan Harga dan Rasa di Dua Supermarket
  // =========================================================================
  {
    title: 'Perbandingan Harga dan Rasa di Dua Supermarket',
    titleJp: '二つのスーパーの値段と味',
    paragraphs: [
      {
        jp: 'わたしのアパートの近くには、AスーパーとBスーパーという二つのスーパーがあります。わたしは毎日自分で料理を作るので、どちらの店もよく利用しています。Aスーパーは駅から歩いて三分で、夜十一時まで開いています。一方、Bスーパーは家から歩いて十五分かかりますが、夜八時には閉まってしまいます。仕事のあとで帰りがおそくなるときは、Aスーパーへ行くしかありません。',
        id: 'Di dekat apartemen saya ada dua supermarket bernama Supermarket A dan Supermarket B. Karena saya memasak sendiri setiap hari, saya sering menggunakan kedua toko tersebut. Supermarket A berjarak tiga menit jalan kaki dari stasiun dan buka sampai pukul sebelas malam. Di sisi lain, Supermarket B memakan waktu lima belas menit jalan kaki dari rumah, dan sudah tutup pada pukul delapan malam. Ketika pulang terlambat setelah bekerja, mau tidak mau saya hanya bisa pergi ke Supermarket A.',
      },
      {
        jp: '値段を比べると、BスーパーのほうがAスーパーよりずっと安いです。たとえば、たまご十個はAスーパーでは二百八十円ですが、Bスーパーでは二百二十円です。キャベツやにんじんなどの野菜も、Bスーパーのほうが新鮮で安いです。さらに、Bスーパーでは夕方六時を過ぎると、お弁当やお惣菜が二十パーセント安くなります。そのため、時間があるときはなるべくBスーパーで買い物をするようにしています。',
        id: 'Jika membandingkan harga, Supermarket B jauh lebih murah daripada Supermarket A. Misalnya, sepuluh butir telur di Supermarket A seharga 280 yen, sedangkan di Supermarket B 220 yen. Sayuran seperti kubis dan wortel juga lebih segar dan murah di Supermarket B. Selain itu, di Supermarket B setelah lewat pukul enam sore, bento dan lauk siap saji menjadi lebih murah 20 persen. Oleh karena itu, ketika ada waktu, saya berusaha berbelanja di Supermarket B sebisa mungkin.',
      },
      {
        jp: 'でも、Aスーパーにもいいところがあります。Aスーパーは魚や果物の種類が多くて、とくに刺身やメロンがとてもおいしいです。また、外国の調味料やチーズも売っているので、国の料理を作りたいときに便利です。Aスーパーではクレジットカードが使えますが、Bスーパーは現金しか使えません。だから、Bスーパーへ行くまえに、かならず財布に現金があるか確認しなければなりません。',
        id: 'Namun, Supermarket A juga punya kelebihan. Supermarket A memiliki banyak jenis ikan dan buah, terutama sashimi dan melonnya sangat enak. Selain itu, karena mereka juga menjual bumbu masakan luar negeri dan keju, sangat praktis saat saya ingin membuat masakan negara asal. Di Supermarket A bisa menggunakan kartu kredit, tetapi di Supermarket B hanya bisa memakai uang tunai. Jadi, sebelum pergi ke Supermarket B, saya harus selalu memastikan apakah ada uang tunai di dompet.',
      },
    ],
    questions: [
      {
        questionJp: '夜の九時に買い物をしたいとき、どちらのスーパーへ行かなければなりませんか。',
        questionId: 'Ketika ingin berbelanja pada pukul 9 malam, ke supermarket mana harus pergi?',
        options: [
          'Aスーパーです。',
          'Bスーパーです。',
          'どちらのスーパーも開いています。',
          'どちらのスーパーも閉まっています。',
        ],
        optionsId: [
          'Supermarket A.',
          'Supermarket B.',
          'Kedua supermarket buka.',
          'Kedua supermarket tutup.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis Aスーパー buka sampai pukul 11 malam, sedangkan Bスーパー tutup pukul 8 malam. Jadi pada pukul 9 malam hanya Aスーパー yang buka.',
      },
      {
        questionJp: 'Bスーパーへ行くまえに、どうして財布を確認しなければなりませんか。',
        questionId: 'Sebelum pergi ke Supermarket B, mengapa harus memeriksa dompet?',
        options: [
          'Bスーパーのほうが値段が高いからです。',
          'Bスーパーでは現金しか使えないからです。',
          'Bスーパーではクレジットカードしか使えないからです。',
          'Bスーパーは駅から遠いからです。',
        ],
        optionsId: [
          'Karena harga di Supermarket B lebih mahal.',
          'Karena di Supermarket B hanya bisa menggunakan uang tunai.',
          'Karena di Supermarket B hanya bisa menggunakan kartu kredit.',
          'Karena Supermarket B jauh dari stasiun.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「Bスーパーは現金しか使えません。だから、Bスーパーへ行くまえに、かならず財布に現金があるか確認しなければなりません」.',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'たまご十個はAスーパーのほうがBスーパーより六十円安いです。',
          'Bスーパーでは夕方六時を過ぎると、お弁当が安くなります。',
          'Aスーパーには外国の調味料がありません。',
          'Bスーパーは駅から歩いて三分です。',
        ],
        optionsId: [
          'Sepuluh butir telur di Supermarket A lebih murah 60 yen daripada Supermarket B.',
          'Di Supermarket B, setelah lewat pukul 6 sore, bento menjadi lebih murah.',
          'Di Supermarket A tidak ada bumbu masakan luar negeri.',
          'Supermarket B berjarak 3 menit jalan kaki dari stasiun.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「Bスーパーでは夕方六時を過ぎると、お弁当やお惣菜が二十パーセント安くなります」. Telur lebih murah di B, bumbu luar negeri ada di A, dan yang 3 menit dari stasiun adalah A.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 7. Mengunjungi Kebun Stroberi dan Memetik Buah
  // =========================================================================
  {
    title: 'Mengunjungi Kebun Stroberi dan Memetik Buah',
    titleJp: 'いちごがりと果物のおみやげ',
    paragraphs: [
      {
        jp: '先月の休みに、姉といっしょに電車で一時間ぐらいのところにあるいちご農園へ行きました。わたしはいちごが大好きですが、農園で自分でつんで食べたことはありませんでした。農園に着くと、まず受付で一人千八百円を払いました。時間は四十分間で、その間なら何個食べてもいいというルールでした。温室の中は冬でもぽかぽかとあたたかくて、赤くて大きいいちごがたくさんなっていました。',
        id: 'Pada hari libur bulan lalu, saya pergi bersama kakak perempuan ke kebun stroberi yang berjarak sekitar satu jam dengan kereta. Saya sangat suka stroberi, tetapi belum pernah memetik dan memakannya sendiri di kebun. Saat tiba di kebun, pertama-tama kami membayar 1.800 yen per orang di meja pendaftaran. Waktunya 40 menit, dan aturannya boleh makan berapa buah pun selama waktu itu. Di dalam rumah kaca terasa hangat meskipun musim dingin, dan banyak stroberi merah besar yang berbuah.',
      },
      {
        jp: '食べ始めるまえに、農園の人が気をつけることを説明してくれました。まだ白いいちごは甘くないので、赤くなったものだけを選ばなければなりません。また、かばんの中にいちごを入れて持ち帰ってはいけません。小さいプラスチックのコップをもらって、甘いミルクをつけながら食べてもいいし、そのまま食べてもいいと言われました。わたしはまずそのまま食べてみましたが、とても甘くてみずみずしかったです。',
        id: 'Sebelum mulai makan, petugas kebun menjelaskan hal-hal yang harus diperhatikan. Karena stroberi yang masih putih tidak manis, kami harus memilih yang sudah merah saja. Selain itu, kami tidak boleh memasukkan stroberi ke dalam tas untuk dibawa pulang. Kami diberi gelas plastik kecil dan diberitahu boleh makan sambil mencelupkan ke susu kental manis, atau makan begitu saja. Saya mencoba memakannya langsung terlebih dahulu, dan rasanya sangat manis serta segar berair.',
      },
      {
        jp: 'わたしは四十分間で三十個ぐらい食べて、姉は二十五個食べました。途中の二十分ぐらいで一度おなかがいっぱいになりましたが、少し休んでからまた食べました。スーパーで買ういちごより、つみたてのほうがずっと香りがいいと思いました。いちごがりが終わったあとで、おみやげ屋さんに寄りました。いちごが好きな祖母のために、手作りのいちごジャムとクッキーを買ってあげることにしました。',
        id: 'Saya makan sekitar 30 buah dalam 40 menit, dan kakak perempuan makan 25 buah. Di tengah jalan sekitar menit ke-20 saya sempat kenyang sekali, tetapi setelah istirahat sebentar saya makan lagi. Saya berpikir stroberi yang baru dipetik aromanya jauh lebih harum daripada stroberi yang dibeli di supermarket. Setelah selesai memetik stroberi, kami mampir ke toko oleh-oleh. Untuk nenek yang suka stroberi, saya memutuskan membelikan selai stroberi buatan sendiri dan kue kering.',
      },
    ],
    questions: [
      {
        questionJp: 'このいちご農園で、してはいけないことはどれですか。',
        questionId: 'Hal manakah yang tidak boleh dilakukan di kebun stroberi ini?',
        options: [
          '四十分間に三十個食べること。',
          '甘いミルクをつけながら食べること。',
          'かばんにいちごを入れて持ち帰ること。',
          '赤くなったいちごを選ぶこと。',
        ],
        optionsId: [
          'Makan 30 buah dalam 40 menit.',
          'Makan sambil mencelupkan ke susu manis.',
          'Memasukkan stroberi ke dalam tas untuk dibawa pulang.',
          'Memilih stroberi yang sudah merah.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「かばんの中にいちごを入れて持ち帰ってはいけません」.',
      },
      {
        questionJp: 'わたしはどうしていちごジャムとクッキーを買いましたか。',
        questionId: 'Mengapa "saya" membeli selai stroberi dan kue kering?',
        options: [
          '姉の誕生日だったからです。',
          'いちごが好きな祖母にあげるためです。',
          'おなかがまだすいていたからです。',
          '農園の人にすすめられたからです。',
        ],
        optionsId: [
          'Karena hari itu ulang tahun kakak perempuan.',
          'Untuk diberikan kepada nenek yang suka stroberi.',
          'Karena perut masih lapar.',
          'Karena direkomendasikan oleh petugas kebun.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「いちごが好きな祖母のために、手作りのいちごジャムとクッキーを買ってあげることにしました」.',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'わたしは姉より五個多くいちごを食べました。',
          '温室の中は冬だったのでとても寒かったです。',
          '料金は二人で千八百円でした。',
          'わたしはまえにもこの農園へ来たことがあります。',
        ],
        optionsId: [
          '"Saya" makan 5 buah stroberi lebih banyak daripada kakak perempuan.',
          'Di dalam rumah kaca sangat dingin karena musim dingin.',
          'Biayanya 1.800 yen untuk berdua.',
          '"Saya" sebelumnya sudah pernah datang ke kebun ini.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「わたしは四十分間で三十個ぐらい食べて、姉は二十五個食べました」, jadi "saya" makan 5 buah lebih banyak (30 − 25 = 5). Biaya adalah 1.800 yen per orang, rumah kaca hangat, dan ini pertama kalinya.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 8. Belajar Membuat Onigiri dan Teh untuk Tamu Asing
  // =========================================================================
  {
    title: 'Menyiapkan Onigiri dan Teh Jepang untuk Tamu Asing',
    titleJp: '外国の友だちのためのおにぎりと日本茶',
    paragraphs: [
      {
        jp: '来週、オーストラリアから友だちのトムさんが日本へ遊びに来ます。トムさんは日本へ来るのがはじめてなので、日本の家庭の食べ物を紹介してあげたいと思いました。すしやラーメンも有名ですが、わたしは手作りのシンプルなおにぎりと日本茶を準備することにしました。トムさんは生魚があまり得意ではないので、中に入れるぐをよく考えなければなりません。焼き鮭とツナマヨネーズ、それに梅干しの三種類を作る予定です。',
        id: 'Minggu depan, teman saya Tom akan datang berkunjung ke Jepang dari Australia. Karena ini pertama kalinya Tom datang ke Jepang, saya ingin memperkenalkan makanan rumahan Jepang kepadanya. Sushi dan ramen juga terkenal, tetapi saya memutuskan menyiapkan onigiri sederhana buatan sendiri dan teh Jepang. Karena Tom kurang begitu suka ikan mentah, saya harus memikirkan baik-baik isian yang akan dimasukkan. Saya berencana membuat tiga jenis: salmon panggang, tuna mayones, dan umeboshi (plum asin).',
      },
      {
        jp: 'トムさんは梅干しを食べたことがないので、すっぱくてびっくりするかもしれません。だから、梅干しのおにぎりは小さめに作って、食べやすいようにしようと思います。お米は新しいものを買って、いつもよりていねいに洗ってから炊きます。のりはおにぎりを食べるすぐまえに巻いたほうが、ぱりぱりしておいしいそうです。それで、トムさんが家に着いたあとで、いっしょにのりを巻こうと思っています。',
        id: 'Karena Tom belum pernah makan umeboshi, mungkin dia akan kaget karena asam. Jadi, saya berpikir untuk membuat onigiri umeboshi agak kecil agar mudah dimakan. Saya akan membeli beras baru, mencucinya lebih teliti daripada biasanya, lalu menanaknya. Katanya rumput laut nori lebih renyah dan enak jika digulung tepat sebelum makan onigiri. Oleh karena itu, setelah Tom tiba di rumah, saya berencana menggulung norinya bersama-sama.',
      },
      {
        jp: '飲み物は、あたたかい緑茶と冷たい麦茶の二つを用意するつもりです。緑茶は熱いお湯をそのまま入れると苦くなるので、お湯を少し冷ましてから入れなければなりません。母が「緑茶には甘い和菓子もよく合うよ」と教えてくれたので、駅のデパートでようかんも買っておきました。トムさんは甘いものが好きなので、きっと喜んでくれると思います。いっしょにお茶を飲みながら、いろいろな国の料理について話すのが楽しみです。',
        id: 'Untuk minuman, saya berniat menyiapkan dua macam: teh hijau hangat dan teh jelai (mugicha) dingin. Karena teh hijau akan menjadi pahit jika langsung dituangi air mendidih, saya harus mendinginkan air panasnya sedikit terlebih dahulu sebelum menyeduhnya. Ibu memberi tahu saya, "Manisan tradisional Jepang yang manis juga sangat cocok dengan teh hijau," jadi saya juga sudah membeli yokan di toserba stasiun. Karena Tom suka makanan manis, saya yakin dia pasti akan senang. Saya tidak sabar mengobrol tentang masakan berbagai negara sambil minum teh bersama.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてのりはトムさんが着いたあとで巻きますか。',
        questionId: 'Mengapa nori akan digulung setelah Tom tiba?',
        options: [
          'のりをまだ買っていないからです。',
          '食べるすぐまえに巻いたほうが、ぱりぱりしておいしいからです。',
          'トムさんがのりを食べられないからです。',
          'お米を炊く時間が足りないからです。',
        ],
        optionsId: [
          'Karena belum membeli nori.',
          'Karena lebih renyah dan enak jika digulung tepat sebelum makan.',
          'Karena Tom tidak bisa makan nori.',
          'Karena waktu menanak nasi tidak cukup.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「のりはおにぎりを食べるすぐまえに巻いたほうが、ぱりぱりしておいしいそうです。それで、トムさんが家に着いたあとで、いっしょに巻こうと思っています」.',
      },
      {
        questionJp: '緑茶をおいしく入れるために、何をしなければなりませんか。',
        questionId: 'Apa yang harus dilakukan agar bisa menyeduh teh hijau dengan enak?',
        options: [
          '熱いお湯をそのまま入れます。',
          'お湯を少し冷ましてから入れます。',
          '冷たい水に砂糖を入れます。',
          '麦茶と緑茶を混ぜます。',
        ],
        optionsId: [
          'Menuangkan air panas mendidih secara langsung.',
          'Mendinginkan air panas sedikit terlebih dahulu sebelum menuangkannya.',
          'Memasukkan gula ke dalam air dingin.',
          'Mencampur teh jelai dan teh hijau.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「緑茶は熱いお湯をそのまま入れると苦くなるので、お湯を少し冷ましてから入れなければなりません」.',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'トムさんは生魚が大好きなので、すしを作ります。',
          'おにぎりのぐは焼き鮭、ツナマヨネーズ、梅干しの三種類です。',
          '梅干しのおにぎりはとても大きく作る予定です。',
          '母が駅のデパートでようかんを買ってきてくれました。',
        ],
        optionsId: [
          'Karena Tom sangat suka ikan mentah, akan membuat sushi.',
          'Isian onigiri ada tiga jenis: salmon panggang, tuna mayones, dan umeboshi.',
          'Onigiri umeboshi direncanakan dibuat sangat besar.',
          'Ibu yang membelikan yokan di toserba stasiun.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「焼き鮭とツナマヨネーズ、それに梅干しの三種類を作る予定です」. Tom kurang suka ikan mentah, onigiri umeboshi dibuat agak kecil, dan "saya" sendiri yang membeli yokan.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 9. Rencana Menghemat Uang Makan Selama Sebulan
  // =========================================================================
  {
    title: 'Rencana Menghemat Uang Makan Selama Sebulan',
    titleJp: '一か月の食費を節約する計画',
    paragraphs: [
      {
        jp: '先月、わたしの食費を計算してみたら、五万円も使っていてびっくりしました。大学やアルバイトがいそがしかったので、ほとんど毎日コンビニでお弁当を買ったり、外食したりしていたからです。夏休みに友だちと旅行に行きたいので、今月から食費を三万円までに減らさなければなりません。そのためには、なるべく家で自炊をする生活に変える必要があります。大変かもしれませんが、まず一か月がんばってみようと思います。',
        id: 'Bulan lalu, saat saya mencoba menghitung biaya makan saya, saya terkejut karena menghabiskan sampai 50.000 yen. Itu karena kuliah dan kerja paruh waktu sibuk, sehingga hampir setiap hari saya membeli bento di minimarket atau makan di luar. Karena saya ingin pergi berwisata bersama teman di liburan musim panas, mulai bulan ini saya harus mengurangi biaya makan menjadi maksimal 30.000 yen. Untuk itu, saya perlu mengubah gaya hidup menjadi memasak sendiri di rumah sebisa mungkin. Mungkin berat, tetapi saya ingin mencoba berusaha dulu selama satu bulan.',
      },
      {
        jp: 'いちばん大切なルールは、平日の昼ご飯に手作りのお弁当を持って行くことです。毎日コンビニで六百円のお弁当と百五十円のお茶を買うと、一週間で三千七百五十円もかかります。でも、家でご飯をまとめて炊いて冷凍しておき、前の晩に簡単なおかずを作れば、一回二百円ぐらいですみます。飲み物も、家から水筒にお茶を入れて持って行けばお金がかかりません。これだけで一か月に一万円以上節約できると思いました。',
        id: 'Aturan yang paling penting adalah membawa bekal buatan sendiri untuk makan siang di hari kerja. Jika setiap hari membeli bento 600 yen dan teh 150 yen di minimarket, dalam seminggu menghabiskan sampai 3.750 yen. Namun, jika menanak nasi sekaligus di rumah lalu membekukannya, serta membuat lauk sederhana malam sebelumnya, sekali makan cukup sekitar 200 yen. Untuk minuman juga, jika membawa teh di botol minum dari rumah, tidak mengeluarkan uang. Saya berpikir dengan ini saja bisa menghemat lebih dari 10.000 yen dalam sebulan.',
      },
      {
        jp: 'また、買い物へ行くまえにかならず冷蔵庫の中を見て、買うもののメモを書くことにしました。おなかがすいているときにスーパーへ行くと、いらないお菓子やジュースを買ってしまうので、食べてから行くようにしています。もちろん、友だちとの食事まで全部やめてしまうとつまらないので、週に一回だけは外食してもいいルールにしました。今月はまだ二週間ですが、今のところ一万三千円しか使っていません。この調子なら、夏休みの旅行のお金がしっかりたまると思います。',
        id: 'Selain itu, sebelum pergi berbelanja, saya memutuskan selalu melihat isi kulkas dan menulis catatan barang yang akan dibeli. Karena jika pergi ke supermarket saat lapar saya cenderung membeli camilan dan jus yang tidak perlu, saya berusaha pergi setelah makan. Tentu saja, jika sampai berhenti total makan bersama teman akan membosankan, jadi saya membuat aturan boleh makan di luar hanya sekali seminggu. Bulan ini baru berjalan dua minggu, tetapi sejauh ini saya baru menghabiskan 13.000 yen. Jika terus seperti ini, saya rasa uang untuk wisata liburan musim panas akan terkumpul dengan baik.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして今月から食費を減らさなければなりませんか。',
        questionId: 'Mengapa "saya" harus mengurangi biaya makan mulai bulan ini?',
        options: [
          'アルバイトをやめたからです。',
          '夏休みに友だちと旅行に行きたいからです。',
          '近くのコンビニが閉まったからです。',
          '病院の先生に言われたからです。',
        ],
        optionsId: [
          'Karena berhenti kerja paruh waktu.',
          'Karena ingin pergi berwisata bersama teman di liburan musim panas.',
          'Karena minimarket terdekat tutup.',
          'Karena disuruh oleh dokter rumah sakit.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「夏休みに友だちと旅行に行きたいので、今月から食費を三万円までに減らさなければなりません」.',
      },
      {
        questionJp: 'スーパーへ買い物に行くとき、どうして食べてから行くようにしていますか。',
        questionId: 'Saat pergi berbelanja ke supermarket, mengapa berusaha pergi setelah makan?',
        options: [
          'スーパーが夕方しか開いていないからです。',
          'おなかがすいていると、いらないお菓子やジュースを買ってしまうからです。',
          'スーパーの近くにおいしいレストランがあるからです。',
          '食べてから行くと、お弁当が安くなるからです。',
        ],
        optionsId: [
          'Karena supermarket hanya buka sore hari.',
          'Karena jika lapar cenderung membeli camilan dan jus yang tidak perlu.',
          'Karena ada restoran enak di dekat supermarket.',
          'Karena jika pergi setelah makan, bento menjadi murah.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「おなかがすいているときにスーパーへ行くと、いらないお菓子やジュースを買ってしまうので、食べてから行くようにしています」.',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '先月の食費は三万円でした。',
          '今月は一回も外食してはいけないルールにしました。',
          '家でご飯をまとめて炊いて冷凍しておきます。',
          '今月は二週間でもう三万円使ってしまいました。',
        ],
        optionsId: [
          'Biaya makan bulan lalu adalah 30.000 yen.',
          'Bulan ini membuat aturan tidak boleh makan di luar sekali pun.',
          'Menanak nasi sekaligus di rumah lalu membekukannya.',
          'Bulan ini dalam dua minggu sudah menghabiskan 30.000 yen.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「家でご飯をまとめて炊いて冷凍しておき」. Bulan lalu 50.000 yen, boleh makan di luar sekali seminggu, dan dua minggu ini baru habis 13.000 yen.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 10. Makan Siang di Restoran Okonomiyaki Bersama Keluarga
  // =========================================================================
  {
    title: 'Makan Siang di Restoran Okonomiyaki Bersama Keluarga',
    titleJp: '家族とお好み焼きのレストランへ行きました',
    paragraphs: [
      {
        jp: 'きのうの日曜日、父の誕生日のお祝いに家族四人で駅の前のお好み焼きレストランへ行きました。このレストランは人気があるので、父が三日まえに電話で席を予約しておいてくれました。正午にお店に着いたとき、入口にはもう十人ぐらい待っていましたが、予約していたので待たずに入れました。お店のテーブルにはそれぞれ大きい鉄板がついていて、お客さんが自分で焼くことができます。中はソースのいいにおいがして、とてもにぎやかでした。',
        id: 'Pada hari Minggu kemarin, untuk merayakan ulang tahun ayah, kami berempat sekeluarga pergi ke restoran okonomiyaki di depan stasiun. Karena restoran ini populer, ayah sudah memesankan kursi lewat telepon tiga hari sebelumnya. Ketika tiba di restoran tepat pukul dua belas siang, di pintu masuk sudah ada sekitar sepuluh orang yang menunggu, tetapi karena sudah reservasi kami bisa masuk tanpa menunggu. Di setiap meja restoran terpasang pelat besi panas besar, sehingga pelanggan bisa memanggangnya sendiri. Di dalamnya tercium aroma saus yang harum dan suasananya sangat ramai.',
      },
      {
        jp: '席に座ると、お店の人が「鉄板はとても熱いので、気をつけてください。小さい子どもはさわってはいけません」と説明してくれました。わたしたちはぶた肉とたまごのお好み焼き、えびといかのシーフードお好み焼き、そしてチーズとトマトのお好み焼きを一つずつたのみました。飲み物は、父と母が冷たいウーロン茶、わたしと妹がオレンジジュースをたのみました。料理が来るまえに、妹が父に手作りの誕生日カードをあげて、父はとてもうれしそうでした。母も父に新しいネクタイをプレゼントしました。',
        id: 'Saat duduk di kursi, pegawai restoran menjelaskan, "Pelat besinya sangat panas, jadi harap berhati-hati. Anak kecil tidak boleh menyentuhnya." Kami memesan masing-masing satu okonomiyaki daging babi dan telur, okonomiyaki makanan laut udang dan cumi, serta okonomiyaki keju dan tomat. Untuk minuman, ayah dan ibu memesan teh oolong dingin, sedangkan saya dan adik perempuan memesan jus jeruk. Sebelum makanan datang, adik perempuan memberikan kartu ulang tahun buatan sendiri kepada ayah, dan ayah tampak sangat bahagia. Ibu juga menghadiahkan dasi baru kepada ayah.',
      },
      {
        jp: '材料が運ばれてくると、まずよく混ぜてから鉄板の上に丸く広げました。片面を五分ぐらい焼いてから、ひっくり返してもう五分焼かなければなりません。父が上手にひっくり返してくれたので、形がとてもきれいに焼けました。焼きあがったあとで、甘いソースとマヨネーズ、青のりをたっぷりかけて、四人で分けて食べました。わたしはチーズとトマトのお好み焼きがいちばんおいしいと思いましたが、母はシーフードが好きだと言いました。',
        id: 'Ketika bahan-bahan diantar, pertama kami mengaduknya dengan baik lalu meratakannya berbentuk bulat di atas pelat besi. Setelah memanggang satu sisi sekitar lima menit, kami harus membaliknya dan memanggang lima menit lagi. Karena ayah membalikkannya dengan mahir, bentuknya terpanggang dengan sangat rapi. Setelah selesai dipanggang, kami menuangkan saus manis, mayones, dan bubuk rumput laut secukupnya, lalu membagi dan memakannya berempat. Saya berpikir okonomiyaki keju dan tomat yang paling enak, sedangkan ibu mengatakan suka yang makanan laut.',
      },
      {
        jp: 'お好み焼きを三つ食べたあとで、デザートに抹茶のアイスクリームもたのみました。お会計は全部で四千八百円でしたが、誕生日のサービスでアイスクリームが無料になったので、実際は四千円でした。みんなで鉄板をかこんで、焼いたり食べたりしながら話すのはとても楽しかったです。家でもホットプレートで作ったことはありますが、レストランの鉄板で焼いたほうがずっとおいしいと思いました。来年の誕生日も、また家族みんなでおいしいものを食べに行きたいです。',
        id: 'Setelah makan tiga okonomiyaki, kami juga memesan es krim matcha untuk hidangan penutup. Total tagihannya 4.800 yen, tetapi karena es krimnya gratis sebagai layanan ulang tahun, sebenarnya menjadi 4.000 yen. Mengobrol sambil memanggang dan makan bersama mengelilingi pelat besi sangat menyenangkan. Saya pernah membuatnya di rumah dengan hot plate, tetapi saya pikir yang dipanggang di pelat besi restoran jauh lebih enak. Pada ulang tahun tahun depan juga, saya ingin pergi makan makanan lezat lagi bersama seluruh keluarga.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしたちはどうして待たずにお店に入れましたか。',
        questionId: 'Mengapa kami bisa masuk ke restoran tanpa menunggu?',
        options: [
          'お店にお客さんがだれもいなかったからです。',
          '父が三日まえに席を予約しておいてくれたからです。',
          '正午より一時間早く着いたからです。',
          '誕生日の人は待たなくてもいいからです。',
        ],
        optionsId: [
          'Karena tidak ada pelanggan sama sekali di restoran.',
          'Karena ayah sudah memesankan kursi tiga hari sebelumnya.',
          'Karena tiba satu jam lebih awal dari tengah hari.',
          'Karena orang yang berulang tahun tidak perlu menunggu.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「父が三日まえに電話で席を予約しておいてくれました。…予約していたので待たずに入れました」.',
      },
      {
        questionJp: '実際のお会計はいくらでしたか。',
        questionId: 'Berapa tagihan sebenarnya yang dibayar?',
        options: [
          '三千円です。',
          '四千円です。',
          '四千八百円です。',
          '五千円です。',
        ],
        optionsId: [
          '3.000 yen.',
          '4.000 yen.',
          '4.800 yen.',
          '5.000 yen.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 4 tertulis 「お会計は全部で四千八百円でしたが、誕生日のサービスでアイスクリームが無料になったので、実際は四千円でした」.',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'お好み焼きは片面を十分ずつ焼かなければなりません。',
          '父と母はオレンジジュースをたのみました。',
          '母はシーフードのお好み焼きが好きだと言いました。',
          'わたしは家でお好み焼きを作ったことがありません。',
        ],
        optionsId: [
          'Okonomiyaki harus dipanggang 10 menit untuk masing-masing sisi.',
          'Ayah dan ibu memesan jus jeruk.',
          'Ibu mengatakan suka okonomiyaki makanan laut.',
          '"Saya" belum pernah membuat okonomiyaki di rumah.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「母はシーフードが好きだと言いました」. Masing-masing sisi dipanggang 5 menit, ayah & ibu memesan teh oolong, dan "saya" pernah membuat di rumah dengan hot plate.',
      },
    ],
    level: 'hard',
  },
];
