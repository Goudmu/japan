import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_TRANSPORT_PART5: QuizReadingRaw[] = [
  {
    title: 'Perjalanan Malam Naik Bus Ekspres ke Osaka',
    titleJp: '夜行バスで大阪へ行く計画',
    paragraphs: [
      {
        jp: '来週の金曜日の夜、わたしは夜行バスで大阪へ行くことにしました。新幹線で行くことも考えましたが、夜行バスのほうがずっと安いので、バスを選びました。新幹線なら二時間半ぐらいで着きますけれど、夜行バスは八時間ぐらいかかります。でも、夜のうちにねながら移動できるので、土曜日の朝から大阪をゆっくり見られると思います。わたしは前に一度だけ夜行バスに乗ったことがありますから、少し慣れています。',
        id: 'Jumat malam minggu depan, saya memutuskan untuk pergi ke Osaka naik bus malam. Saya sempat memikirkan pergi naik Shinkansen, tetapi karena bus malam jauh lebih murah, saya memilih bus. Kalau naik Shinkansen bisa tiba dalam sekitar dua setengah jam, sedangkan bus malam memakan waktu sekitar delapan jam. Namun, karena bisa berpindah tempat sambil tidur di malam hari, saya pikir mulai Sabtu pagi sudah bisa melihat-lihat Osaka dengan santai. Karena saya pernah naik bus malam satu kali sebelumnya, saya sudah agak terbiasa.',
      },
      {
        jp: 'バスは夜の十時半に東京駅の西口から出ます。出発の十五分前までにバス停の前に集まらなければなりません。大きい荷物はバスの下の荷物入れに預けてもいいですが、大事なものはかばんに入れて席へ持っていきます。バスの乗り場は大きいホテルの隣にあるので、分かりやすいです。迷わないように、わたしは十時ごろに駅に着くつもりです。',
        id: 'Bus berangkat pukul setengah sebelas malam dari Pintu Barat Stasiun Tokyo. Penumpang harus berkumpul di depan halte bus paling lambat lima belas menit sebelum keberangkatan. Barang besar boleh dititipkan di bagasi bawah bus, tetapi barang penting dimasukkan ke tas dan dibawa ke kursi. Tempat naik bus ada di sebelah hotel besar sehingga mudah ditemukan. Supaya tidak tersesat, saya berencana tiba di stasiun sekitar pukul sepuluh.',
      },
      {
        jp: 'バスの中ではいくつか守らなければならないルールがあります。ほかの人がねているので、大きい声で話したり、電話をかけたりしてはいけません。においが強い食べ物を食べるのもだめです。いすを後ろへ倒す前に、後ろの席の人に一言聞かなければなりません。水やお茶は静かに飲んでもいいので、駅の中の店で小さいペットボトルを買う予定です。',
        id: 'Di dalam bus ada beberapa aturan yang harus dipatuhi. Karena orang lain sedang tidur, tidak boleh berbicara dengan suara keras atau menelepon. Makan makanan yang baunya kuat juga tidak boleh. Sebelum merebahkan kursi ke belakang, harus bertanya sepatah kata kepada orang di kursi belakang. Air putih atau teh boleh diminum dengan tenang, jadi saya berencana membeli botol plastik kecil di toko di dalam stasiun.',
      },
      {
        jp: 'きのう、大阪の友だちが旅行の計画を手伝ってくれました。さらに、姉が首のまくらを貸してくれたので、バスの中でもよくねられると思います。土曜日の朝六時半に大阪の南のバスターミナルに着く予定です。着いたあとで、ターミナルの地下にある喫茶店で朝ごはんを食べてから、友だちと会います。少し疲れるかもしれませんが、とても楽しみな旅行です。',
        id: 'Kemarin, teman saya di Osaka membantu membuat rencana perjalanan. Selain itu, kakak perempuan meminjamkan bantal leher kepada saya, jadi saya rasa di dalam bus pun saya bisa tidur nyenyak. Saya dijadwalkan tiba di terminal bus selatan Osaka pada Sabtu pukul setengah tujuh pagi. Setelah tiba, saya akan makan pagi di kafe yang ada di lantai bawah tanah terminal, lalu bertemu dengan teman. Mungkin akan sedikit lelah, tetapi ini perjalanan yang sangat saya nantikan.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしが新幹線ではなく夜行バスを選んだ理由は何ですか。',
        questionId: 'Apa alasan penulis memilih bus malam dan bukan Shinkansen?',
        options: [
          '新幹線のほうが時間がかかるからです。',
          '夜行バスのほうが安くて、土曜日の朝から遊べるからです。',
          '新幹線に乗ったことがないからです。',
          '友だちといっしょに夜行バスに乗るからです。',
        ],
        optionsId: [
          'Karena Shinkansen memakan waktu lebih lama.',
          'Karena bus malam lebih murah dan bisa mulai jalan-jalan sejak Sabtu pagi.',
          'Karena belum pernah naik Shinkansen.',
          'Karena naik bus malam bersama teman.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「夜行バスのほうがずっと安いので、バスを選びました」 dan 「土曜日の朝から大阪をゆっくり見られると思います」 (Bus malam jauh lebih murah dan bisa melihat-lihat Osaka dengan santai sejak Sabtu pagi).',
      },
      {
        questionJp: 'バスに乗る前に、何時までにバス停の前に集まらなければなりませんか。',
        questionId: 'Sebelum naik bus, paling lambat pukul berapa harus berkumpul di depan halte bus?',
        options: [
          '十時までです。',
          '十時十五分までです。',
          '十時三十分までです。',
          '十時四十五分までです。',
        ],
        optionsId: [
          'Paling lambat pukul sepuluh.',
          'Paling lambat pukul sepuluh lewat lima belas.',
          'Paling lambat pukul sepuluh lewat tiga puluh.',
          'Paling lambat pukul sepuluh lewat empat puluh lima.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua disebutkan 「バスは夜の十時半に東京駅の西口から出ます。出発の十五分前までにバス停の前に集まらなければなりません。」 (Bus berangkat 22.30 dan harus berkumpul 15 menit sebelumnya, yaitu pukul 22.15).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'バスの中で、においが強い食べ物を食べてもいいです。',
          'いすを後ろへ倒すとき、後ろの人に聞かなくてもいいです。',
          '大阪に着いたあとで、地下の喫茶店で朝ごはんを食べます。',
          '姉はわたしに大阪行きの切符を買ってくれました。',
        ],
        optionsId: [
          'Di dalam bus boleh makan makanan yang baunya kuat.',
          'Saat merebahkan kursi ke belakang, tidak perlu bertanya kepada orang di belakang.',
          'Setelah tiba di Osaka, akan makan pagi di kafe bawah tanah.',
          'Kakak perempuan membelikan tiket menuju Osaka untuk saya.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf keempat tertulis 「着いたあとで、ターミナルの地下にある喫茶店で朝ごはんを食べてから、友だちと会います。」 (Setelah tiba, makan pagi di kafe di bawah tanah terminal lalu bertemu teman).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Pindahan Apartemen dan Menyusun Posisi Perabotan',
    titleJp: '引っ越しの日に家具を並べる',
    paragraphs: [
      {
        jp: '先月の終わり、わたしは駅の東側にある新しいアパートへ引っ越しました。前のアパートは駅から遠くて、毎日バスに乗らなければなりませんでしたけれど、新しい家からは歩いて七分です。引っ越しの日は荷物が多かったので、小さいトラックを頼みました。大学の友だちが二人手伝いに来てくれたので、とても助かりました。わたしたちは朝九時から大きい家具をへやの中へ運び始めました。',
        id: 'Pada akhir bulan lalu, saya pindah ke apartemen baru yang berada di sisi timur stasiun. Apartemen sebelumnya jauh dari stasiun sehingga setiap hari harus naik bus, tetapi dari rumah baru hanya tujuh menit berjalan kaki. Karena pada hari pindahan barangnya banyak, saya memesan truk kecil. Dua teman kampus datang membantu saya sehingga sangat terbantu. Mulai pukul sembilan pagi kami mulai mengangkat perabotan besar ke dalam kamar.',
      },
      {
        jp: 'まず、ベッドを北の壁の横に置きました。つぎに、勉強するつくえを大きい窓の前に置きました。窓から明るい光が入るので、昼は電気をつけなくても本が読めると思ったからです。本棚はベッドとつくえの間に並べて、季節の服を入れた箱はベッドの下に入れました。テレビは入り口のドアの左側に置いたので、へやの中が前より広く見えます。',
        id: 'Pertama, kami meletakkan tempat tidur di samping dinding utara. Berikutnya, kami meletakkan meja belajar di depan jendela besar. Itu karena cahaya terang masuk dari jendela, sehingga saya pikir siang hari bisa membaca buku tanpa menyalakan lampu. Rak buku disejajarkan di antara tempat tidur dan meja, lalu kotak berisi pakaian musiman dimasukkan ke bawah tempat tidur. Televisi diletakkan di sebelah kiri pintu masuk, sehingga di dalam kamar terlihat lebih luas daripada sebelumnya.',
      },
      {
        jp: '家具を全部並べたあとで、わたしはアパートの大切なルールをもう一度読みました。廊下はせまいので、廊下に自転車や大きい箱を置いてはいけません。自転車は建物の裏にある屋根付きの駐輪場に止めなければなりません。ごみは火曜日と金曜日の朝八時までに、入り口の外の決められた場所へ出します。夜おそくまで荷物を整理したりそうじをしたりして疲れましたが、友だちとピザを食べながら話せて楽しかったです。',
        id: 'Setelah menyusun semua perabotan, saya membaca kembali aturan penting apartemen. Karena lorongnya sempit, tidak boleh meletakkan sepeda atau kotak besar di lorong. Sepeda harus diparkir di tempat parkir sepeda beratap yang ada di belakang gedung. Sampah dibuang paling lambat pukul delapan pagi hari Selasa dan Jumat di tempat yang sudah ditentukan di luar pintu masuk. Saya lelah karena sampai larut malam merapikan barang dan membersihkan kamar, tetapi menyenangkan bisa mengobrol bersama teman sambil makan piza.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてつくえを大きい窓の前に置きましたか。',
        questionId: 'Mengapa meja belajar diletakkan di depan jendela besar?',
        options: [
          '入り口のドアの近くがせまいからです。',
          '窓から明るい光が入って、昼に電気をつけなくても本が読めると思ったからです。',
          '窓の外から駅の電車が見えるからです。',
          '友だちがそこがいいと言ったからです。',
        ],
        optionsId: [
          'Karena dekat pintu masuk sempit.',
          'Karena cahaya terang masuk dari jendela sehingga dikira bisa membaca buku tanpa menyalakan lampu di siang hari.',
          'Karena kereta di stasiun terlihat dari luar jendela.',
          'Karena teman mengatakan di situ bagus.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua dijelaskan 「窓から明るい光が入るので、昼は電気をつけなくても本が読めると思ったからです。」 (Karena cahaya terang masuk dari jendela sehingga penulis berpikir siang hari bisa membaca buku tanpa menyalakan lampu).',
      },
      {
        questionJp: '本棚はどこに置きましたか。',
        questionId: 'Di mana rak buku diletakkan?',
        options: [
          'ベッドの下に置きました。',
          '入り口のドアの左側に置きました。',
          'ベッドとつくえの間に置きました。',
          '建物の裏に置きました。',
        ],
        optionsId: [
          'Diletakkan di bawah tempat tidur.',
          'Diletakkan di sebelah kiri pintu masuk.',
          'Diletakkan di antara tempat tidur dan meja.',
          'Diletakkan di belakang gedung.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua tertulis 「本棚はベッドとつくえの間に並べて」 (Rak buku disejajarkan di antara tempat tidur dan meja).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '新しいアパートから駅までバスで七分かかります。',
          '自転車は建物の裏の駐輪場に止めなければなりません。',
          '廊下に小さい箱なら置いてもいいです。',
          '引っ越しはひとりで全部しました。',
        ],
        optionsId: [
          'Dari apartemen baru ke stasiun memakan waktu tujuh menit naik bus.',
          'Sepeda harus diparkir di tempat parkir sepeda di belakang gedung.',
          'Kalau kotak kecil boleh diletakkan di lorong.',
          'Pindahan dilakukan sendirian semuanya.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga tertulis 「自転車は建物の裏にある屋根付きの駐輪場に止めなければなりません。」 (Sepeda harus diparkir di tempat parkir sepeda beratap di belakang gedung).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Membandingkan Rute Kereta Lokal dan Kereta Cepat ke Bandara',
    titleJp: '空港までの電車をくらべました',
    paragraphs: [
      {
        jp: 'あさっての午前十時半の飛行機で、わたしは北海道へ出張します。空港で荷物を預けなければならないので、出発の一時間前までに空港に着いていなければなりません。家から空港へ行く方法は三つあるので、きのうの夜に時間とお金をくらべてみました。タクシーは家から直接行けますけれど、朝の道はこむし、料金も五千円以上かかるのでやめました。だから、電車で行くことにしました。',
        id: 'Dengan pesawat pukul setengah sebelas pagi lusa, saya akan melakukan perjalanan dinas ke Hokkaido. Karena harus menitipkan bagasi di bandara, saya harus sudah tiba di bandara paling lambat satu jam sebelum keberangkatan. Karena ada tiga cara pergi dari rumah ke bandara, semalam saya membandingkan waktu dan biayanya. Taksi bisa langsung dari rumah, tetapi jalan pagi ramai dan biayanya lebih dari lima ribu yen sehingga saya batalkan. Oleh karena itu, saya memutuskan pergi naik kereta.',
      },
      {
        jp: '電車には普通の電車と急行電車の二種類があります。普通の電車は六百二十円で安いですけれど、途中の西駅で乗り換えなければなりません。乗り換えの時間を入れると、全部で五十分かかります。一方、急行電車は九百八十円で少し高いですが、乗り換えなしで三十五分で着きます。今回は大きいスーツケースを二つ持っていくので、乗り換えがない急行のほうがずっと楽だと思います。',
        id: 'Kereta ada dua jenis, yaitu kereta biasa dan kereta ekspres. Kereta biasa murah yaitu enam ratus dua puluh yen, tetapi harus transit di Stasiun Barat di tengah jalan. Jika memasukkan waktu transit, totalnya memakan waktu lima puluh menit. Sebaliknya, kereta ekspres sedikit lebih mahal yaitu sembilan ratus delapan puluh yen, tetapi tiba dalam tiga puluh lima menit tanpa transit. Kali ini saya membawa dua koper besar, jadi saya rasa kereta ekspres tanpa transit jauh lebih nyaman.',
      },
      {
        jp: '急行電車は一時間に二本しか出ないので、時間に気をつけなければなりません。朝八時十分の電車に乗れば、八時四十五分に空港に着きます。これなら、九時半までにまだ四十五分あるので、ゆっくりチェックインできると思います。もし八時十分の電車に遅れたら、つぎは八時四十分になってしまい、間に合わないかもしれません。だから、あさってはいつもより三十分早く起きるつもりです。',
        id: 'Karena kereta ekspres hanya berangkat dua kali dalam satu jam, saya harus berhati-hati dengan waktu. Jika naik kereta pukul delapan lewat sepuluh pagi, saya akan tiba di bandara pukul delapan lewat empat puluh lima. Kalau begitu, masih ada empat puluh lima menit sebelum pukul setengah sepuluh sehingga saya rasa bisa check-in dengan santai. Jika terlambat dari kereta pukul delapan lewat sepuluh, kereta berikutnya baru pukul delapan lewat empat puluh dan mungkin tidak sempat. Jadi, lusa saya berencana bangun tiga puluh menit lebih awal dari biasanya.',
      },
      {
        jp: '会社の先輩が前にこの急行に乗ったことがあって、便利な場所を教えてくれました。三号車に乗ると、空港の南口へ上がるエレベーターのすぐ前で降りられるそうです。重い荷物を持ちながら階段を上がるのは大変なので、かならず三号車に乗ろうと思います。空港に着いたあとで、出発ロビーの喫茶店でコーヒーを飲みながら仕事の資料を読む予定です。準備をしっかりして、楽しい出張にしたいです。',
        id: 'Senior di kantor pernah naik kereta ekspres ini sebelumnya dan memberi tahu saya posisi yang praktis. Katanya kalau naik gerbong tiga, bisa turun tepat di depan lift yang naik ke Pintu Selatan bandara. Karena berat sekali naik tangga sambil membawa barang berat, saya berniat pasti naik gerbong tiga. Setelah tiba di bandara, saya berencana membaca dokumen kerja sambil minum kopi di kafe lobi keberangkatan. Dengan mempersiapkan semuanya dengan baik, saya ingin menjadikannya perjalanan dinas yang menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてわたしは普通の電車ではなく急行電車を選びましたか。',
        questionId: 'Mengapa penulis memilih kereta ekspres dan bukan kereta biasa?',
        options: [
          '急行電車のほうが料金が安いからです。',
          '大きいスーツケースが二つあって、乗り換えがないほうが楽だからです。',
          '普通の電車は朝に走っていないからです。',
          '先輩といっしょに急行電車に乗るからです。',
        ],
        optionsId: [
          'Karena tarif kereta ekspres lebih murah.',
          'Karena membawa dua koper besar dan lebih nyaman tanpa transit.',
          'Karena kereta biasa tidak beroperasi di pagi hari.',
          'Karena naik kereta ekspres bersama senior.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua tertulis 「今回は大きいスーツケースを二つ持っていくので、乗り換えがない急行のほうがずっと楽だと思います。」 (Karena membawa dua koper besar, kereta ekspres tanpa transit jauh lebih nyaman).',
      },
      {
        questionJp: 'どうして三号車に乗ろうと思っていますか。',
        questionId: 'Mengapa penulis berniat naik gerbong tiga?',
        options: [
          '三号車だけすいているからです。',
          '三号車に荷物を置く大きい場所があるからです。',
          '空港の南口へ上がるエレベーターのすぐ前で降りられるからです。',
          '三号車の近くに喫茶店があるからです。',
        ],
        optionsId: [
          'Karena hanya gerbong tiga yang sepi.',
          'Karena di gerbong tiga ada tempat besar untuk meletakkan barang.',
          'Karena bisa turun tepat di depan lift yang naik ke Pintu Selatan bandara.',
          'Karena di dekat gerbong tiga ada kafe.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf keempat dijelaskan 「三号車に乗ると、空港の南口へ上がるエレベーターのすぐ前で降りられるそうです。」 (Kalau naik gerbong tiga, bisa turun tepat di depan lift menuju Pintu Selatan bandara).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '飛行機は午前九時半に出発します。',
          '八時十分の急行電車に乗れば、八時四十五分に空港に着きます。',
          '普通の電車は西駅で乗り換えなくても空港へ行けます。',
          '朝の道はすいているので、タクシーで行くことにしました。',
        ],
        optionsId: [
          'Pesawat berangkat pukul setengah sepuluh pagi.',
          'Jika naik kereta ekspres pukul delapan lewat sepuluh, akan tiba di bandara pukul delapan lewat empat puluh lima.',
          'Kereta biasa bisa ke bandara tanpa transit di Stasiun Barat.',
          'Karena jalan pagi sepi, penulis memutuskan pergi naik taksi.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga tertulis 「朝八時十分の電車に乗れば、八時四十五分に空港に着きます。」 (Jika naik kereta pukul 08.10 pagi, tiba di bandara pukul 08.45).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Aturan Menyewa Sepeda Listrik di Kota Wisata',
    titleJp: '観光地で電動自転車を借りる',
    paragraphs: [
      {
        jp: '先週の日曜日、わたしは友だちのけんたさんと古い町へ観光に行きました。その町にはお寺や公園がたくさんありますけれど、駅からは少し離れています。バスは一時間に一本しかないので、駅の北口にある店で自転車を借りることにしました。店には普通の自転車と電動自転車の二種類がありました。町の北側には長い坂道が多いと店の人が教えてくれたので、少し高いけれど電動自転車を借りることにしました。',
        id: 'Minggu lalu, saya pergi berwisata ke kota tua bersama teman saya, Kenta. Di kota itu ada banyak kuil dan taman, tetapi letaknya agak jauh dari stasiun. Karena bus hanya ada satu kali dalam satu jam, kami memutuskan menyewa sepeda di toko yang ada di Pintu Utara stasiun. Di toko ada dua jenis yaitu sepeda biasa dan sepeda listrik. Karena petugas toko memberi tahu bahwa di sisi utara kota ada banyak jalan menanjak yang panjang, meskipun sedikit lebih mahal kami memutuskan menyewa sepeda listrik.',
      },
      {
        jp: '借りる前に、店の人が地図を見ながら大切なルールを説明してくれました。まず、自転車は午後五時までに必ず店へ返さなければなりません。つぎに、お寺の前の通りは歩く人だけの道なので、自転車に乗って通ってはいけません。そこを通るときは、自転車から降りて押しながら歩かなければなりません。また、大きいリュックは店の奥に無料で預けてもいいと言われたので、わたしたちは荷物を置いて軽くして出かけました。',
        id: 'Sebelum menyewa, petugas toko menjelaskan aturan penting sambil melihat peta. Pertama, sepeda harus dikembalikan ke toko paling lambat pukul lima sore. Berikutnya, jalan di depan kuil adalah jalan khusus pejalan kaki sehingga tidak boleh dilewati sambil mengendarai sepeda. Saat melewati tempat itu, harus turun dari sepeda dan berjalan sambil mendorongnya. Selain itu, karena diberi tahu bahwa ransel besar boleh dititipkan gratis di bagian dalam toko, kami meninggalkan barang agar lebih ringan lalu berangkat.',
      },
      {
        jp: '電動自転車はとても楽で、長い坂道でもすいすい上れました。午前中は北のお寺を見学して、お昼は川の横にある小さい店でそばを食べました。午後は西の公園へ行って、写真をとったりソフトクリームを食べたりしてゆっくり過ごしました。お寺の前の駐輪場に自転車を止めて、ちゃんと鍵もかけました。四時半ごろに店へ戻って自転車を返したあとで、おみやげを買って電車で帰りました。',
        id: 'Sepeda listrik sangat nyaman, di jalan menanjak yang panjang pun bisa naik dengan lancar. Pada pagi hari kami mengunjungi kuil di utara, lalu siang hari makan soba di kedai kecil di samping sungai. Pada sore hari kami pergi ke taman di barat, bersantai dengan berfoto-foto dan makan es krim. Kami memarkir sepeda di tempat parkir sepeda depan kuil dan menguncinya dengan benar. Setelah kembali ke toko sekitar pukul setengah lima dan mengembalikan sepeda, kami membeli oleh-oleh lalu pulang naik kereta.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして電動自転車を借りることにしましたか。',
        questionId: 'Mengapa mereka memutuskan menyewa sepeda listrik?',
        options: [
          '普通の自転車が全部借りられていたからです。',
          '電動自転車のほうが普通の自転車より安かったからです。',
          '町の北側に長い坂道が多いと聞いたからです。',
          'けんたさんが電動自転車に乗ったことがなかったからです。',
        ],
        optionsId: [
          'Karena semua sepeda biasa sudah disewa.',
          'Karena sepeda listrik lebih murah daripada sepeda biasa.',
          'Karena mendengar di sisi utara kota ada banyak jalan menanjak yang panjang.',
          'Karena Kenta belum pernah naik sepeda listrik.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama tertulis 「町の北側には長い坂道が多いと店の人が教えてくれたので、少し高いけれど電動自転車を借りることにしました。」 (Karena petugas toko memberi tahu bahwa di sisi utara kota banyak jalan menanjak yang panjang).',
      },
      {
        questionJp: 'お寺の前の通りを通るとき、どうしなければなりませんか。',
        questionId: 'Apa yang harus dilakukan saat melewati jalan di depan kuil?',
        options: [
          '自転車に乗ってゆっくり走らなければなりません。',
          '自転車から降りて押しながら歩かなければなりません。',
          '自転車を店の奥に預けなければなりません。',
          '別の道を通って北口へ戻らなければなりません。',
        ],
        optionsId: [
          'Harus mengendarai sepeda dengan pelan.',
          'Harus turun dari sepeda dan berjalan sambil mendorongnya.',
          'Harus menitipkan sepeda di bagian dalam toko.',
          'Harus melewati jalan lain dan kembali ke Pintu Utara.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua dijelaskan 「そこを通るときは、自転車から降りて押しながら歩かなければなりません。」 (Saat melewati tempat itu, harus turun dari sepeda dan berjalan sambil mendorongnya).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '自転車を借りた店は駅の南口にあります。',
          '大きいリュックを店に預けるのにお金がかかりました。',
          '二人は午後五時より前に自転車を返しました。',
          'お昼ごはんは西の公園の中で食べました。',
        ],
        optionsId: [
          'Toko tempat menyewa sepeda ada di Pintu Selatan stasiun.',
          'Menitipkan ransel besar di toko dikenakan biaya.',
          'Mereka berdua mengembalikan sepeda sebelum pukul lima sore.',
          'Makan siang dimakan di dalam taman di barat.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「四時半ごろに店へ戻って自転車を返したあとで」 (Kembali ke toko sekitar pukul 16.30 dan mengembalikan sepeda, yaitu sebelum batas pukul 17.00).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Menjelaskan Denah Gedung Perpustakaan Kota yang Baru',
    titleJp: '新しい市立図書館の案内',
    paragraphs: [
      {
        jp: '先月、わたしの町に新しい市立図書館がオープンしました。場所は郵便局と大きい公園の間で、駅から歩いて八分ぐらいです。建物は四階建てで、地下一階に広い駐輪場があるので、自転車で来る人もたくさんいます。わたしはきのう初めて行ってみましたけれど、中がとても明るくてきれいだったのでびっくりしました。今日は妹のために、図書館の中がどうなっているかメモに書きました。',
        id: 'Bulan lalu, perpustakaan kota yang baru dibuka di kota saya. Lokasinya berada di antara kantor pos dan taman besar, sekitar delapan menit berjalan kaki dari stasiun. Gedungnya berlantai empat, dan karena ada tempat parkir sepeda yang luas di lantai bawah tanah satu, banyak juga orang yang datang naik sepeda. Kemarin saya pergi ke sana untuk pertama kalinya, dan saya terkejut karena bagian dalamnya sangat terang dan bersih. Hari ini demi adik perempuan saya, saya menulis catatan tentang seperti apa bagian dalam perpustakaan itu.',
      },
      {
        jp: '一階の入り口を入ると、すぐ正面に受付があります。受付の右側には子どもの本がたくさん置いてあるコーナーがあります。左側には小さい喫茶店があって、飲み物を飲みながら新聞や雑誌を読んでもいいです。二階には日本の小説や料理の本、外国語の本などが並んでいます。二階の奥に階段とエレベーターがあるので、上の階へ行くときはそこを使います。',
        id: 'Begitu masuk pintu masuk lantai satu, tepat di depan ada meja resepsionis. Di sebelah kanan resepsionis ada sudut tempat banyak buku anak diletakkan. Di sebelah kiri ada kafe kecil, dan di sana boleh membaca koran atau majalah sambil minum minuman. Di lantai dua berjajar novel Jepang, buku masakan, buku bahasa asing, dan lainnya. Di bagian dalam lantai dua ada tangga dan lift, jadi saat pergi ke lantai atas menggunakan bagian itu.',
      },
      {
        jp: '三階は静かに勉強するための階です。ここでは話したり電話を使ったりしてはいけません。飲み物を飲むことも禁止なので、気をつけなければなりません。北側の窓の横に長いテーブルがあって、そこではパソコンを使ってもいいそうです。わたしはきのう三階で二時間ぐらい日本語の勉強をしましたけれど、とても静かで集中できました。',
        id: 'Lantai tiga adalah lantai untuk belajar dengan tenang. Di sini tidak boleh berbicara atau menggunakan telepon. Minum minuman juga dilarang sehingga harus berhati-hati. Di samping jendela sisi utara ada meja panjang, dan katanya di sana boleh menggunakan komputer jinjing. Kemarin saya belajar bahasa Jepang sekitar dua jam di lantai tiga, dan karena sangat tenang saya bisa berkonsentrasi.',
      },
      {
        jp: '四階の外にはきれいな屋上があって、ベンチが十個ぐらい並んでいます。屋上では自分で持ってきたお弁当を食べてもいいので、昼休みに来る人が多いと思います。天気のいい日は、屋上から西のほうにある高い山がはっきり見えます。本は一人十冊まで二週間借りられますが、返却は一階の受付の前にある箱へ入れるだけです。とても便利なので、これからも毎週通いたいと思います。',
        id: 'Di bagian luar lantai empat ada atap gedung yang indah, dengan sekitar sepuluh bangku berjajar. Karena di atap boleh makan bekal yang dibawa sendiri, saya rasa banyak orang yang datang saat istirahat siang. Pada hari cerah, dari atap terlihat jelas gunung tinggi yang berada di arah barat. Buku bisa dipinjam hingga sepuluh buah per orang selama dua minggu, sedangkan pengembaliannya cukup dimasukkan ke kotak di depan resepsionis lantai satu. Karena sangat praktis, mulai sekarang saya ingin rutin datang setiap minggu.',
      },
    ],
    questions: [
      {
        questionJp: '自分で持ってきたお弁当はどこで食べてもいいですか。',
        questionId: 'Di mana diperbolehkan makan bekal yang dibawa sendiri?',
        options: [
          '一階の受付の右側です。',
          '二階の階段の近くです。',
          '三階の北側の窓の横です。',
          '四階の屋上です。',
        ],
        optionsId: [
          'Di sebelah kanan resepsionis lantai satu.',
          'Di dekat tangga lantai dua.',
          'Di samping jendela sisi utara lantai tiga.',
          'Di atap lantai empat.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf keempat tertulis 「四階の外にはきれいな屋上があって…屋上では自分で持ってきたお弁当を食べてもいいので」 (Di atap lantai empat boleh makan bekal yang dibawa sendiri).',
      },
      {
        questionJp: '三階でしてもいいことはどれですか。',
        questionId: 'Hal manakah yang boleh dilakukan di lantai tiga?',
        options: [
          '小さい声で友だちと話すこと。',
          'コーヒーを飲みながら本を読むこと。',
          '北側の窓の横のテーブルでパソコンを使うこと。',
          '電話で家族と話すこと。',
        ],
        optionsId: [
          'Berbicara dengan teman dengan suara pelan.',
          'Membaca buku sambil minum kopi.',
          'Menggunakan komputer jinjing di meja samping jendela sisi utara.',
          'Berbicara dengan keluarga lewat telepon.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「北側の窓の横に長いテーブルがあって、そこではパソコンを使ってもいいそうです。」 (Di meja panjang samping jendela sisi utara boleh menggunakan komputer jinjing; berbicara, telepon, dan minum dilarang).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '駐輪場は建物の後ろの外にあります。',
          '図書館は郵便局と大きい公園の間にあります。',
          '本を返すときは、三階の受付へ持っていきます。',
          '一階の喫茶店は受付の右側にあります。',
        ],
        optionsId: [
          'Tempat parkir sepeda ada di luar di belakang gedung.',
          'Perpustakaan ada di antara kantor pos dan taman besar.',
          'Saat mengembalikan buku, dibawa ke resepsionis lantai tiga.',
          'Kafe lantai satu ada di sebelah kanan resepsionis.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「場所は郵便局と大きい公園の間で、駅から歩いて八分ぐらいです。」 (Lokasinya di antara kantor pos dan taman besar).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Perjalanan Kapal Feri di Musim Dingin ke Pulau Selatan',
    titleJp: '冬のフェリーで南の島へ',
    paragraphs: [
      {
        jp: '冬休みの間に、わたしはクラスメートのゆいさんと南の島へ日帰り旅行をしました。東の港から出るフェリーは、午前八時半と午後一時の二本だけあります。切符は出発の二十分前までに窓口で買わなければならないので、わたしたちは朝八時に港の入り口で待ち合わせました。わたしは船にあまり強くないけれど、ゆいさんが前に乗ったことがあって酔い止めの薬をくれたので安心しました。港の待合室は暖かくて、海を見ながら出発を待ちました。',
        id: 'Selama libur musim dingin, saya melakukan perjalanan sehari ke pulau selatan bersama teman sekelas saya, Yui. Kapal feri yang berangkat dari pelabuhan timur hanya ada dua, yaitu pukul setengah sembilan pagi dan pukul satu siang. Karena tiket harus dibeli di loket paling lambat dua puluh menit sebelum keberangkatan, kami janjian pukul delapan pagi di pintu masuk pelabuhan. Saya tidak terlalu kuat naik kapal, tetapi Yui pernah naik sebelumnya dan memberi saya obat antimabuk sehingga saya merasa tenang. Ruang tunggu pelabuhan hangat, dan kami menunggu keberangkatan sambil melihat laut.',
      },
      {
        jp: '八時半に大きい白いフェリーが港を出ました。最初は外へ出て景色を見ようと思いましたけれど、冬の海は風がとても強くて寒かったので、すぐ二階の客室の中に入りました。客室には広い窓があって、暖かい席に座りながら青い海や小さい島が見えました。フェリーは思ったよりあまり揺れなかったので、四十分の船の旅はとても快適でした。九時十分ごろ、無事に島の北の港に着きました。',
        id: 'Pukul setengah sembilan feri putih besar meninggalkan pelabuhan. Awalnya kami ingin keluar melihat pemandangan, tetapi karena angin laut musim dingin sangat kencang dan dingin, kami segera masuk ke dalam kabin penumpang lantai dua. Di kabin ada jendela lebar, dan sambil duduk di kursi yang hangat terlihat laut biru dan pulau-pulau kecil. Karena feri tidak terlalu bergoyang seperti yang saya kira, perjalanan kapal selama empat puluh menit itu sangat nyaman. Sekitar pukul sembilan lewat sepuluh, kami tiba dengan selamat di pelabuhan utara pulau.',
      },
      {
        jp: '島に着いたあとで、わたしたちは海に沿った道を歩いたり、港の近くの店で新鮮な魚を食べたりしました。島から帰るフェリーは午後四時半と午後六時の二本があります。午後六時のフェリーに乗ると、港から家へ帰る最後のバスに間に合わなくなってしまうので、四時半のフェリーに乗ることにしました。出港の前に、港の隣のおみやげ屋で家族にみかんを買いました。冬でも島は暖かくて、また春にも行ってみたいと思いました。',
        id: 'Setelah tiba di pulau, kami berjalan di jalan sepanjang laut dan makan ikan segar di restoran dekat pelabuhan. Feri untuk pulang dari pulau ada dua, yaitu pukul setengah lima sore dan pukul enam sore. Karena kalau naik feri pukul enam sore tidak akan sempat mengejar bus terakhir pulang ke rumah dari pelabuhan, kami memutuskan naik feri pukul setengah lima. Sebelum kapal berangkat, kami membeli jeruk untuk keluarga di toko oleh-oleh di sebelah pelabuhan. Meskipun musim dingin pulau itu hangat, dan saya ingin mencoba pergi lagi di musim semi.',
      },
    ],
    questions: [
      {
        questionJp: '午前八時半のフェリーに乗るために、何時までに切符を買わなければなりませんでしたか。',
        questionId: 'Untuk naik feri pukul 08.30 pagi, paling lambat pukul berapa mereka harus membeli tiket?',
        options: [
          '八時までです。',
          '八時十分までです。',
          '八時二十分までです。',
          '八時三十分までです。',
        ],
        optionsId: [
          'Paling lambat pukul delapan.',
          'Paling lambat pukul delapan lewat sepuluh.',
          'Paling lambat pukul delapan lewat dua puluh.',
          'Paling lambat pukul delapan lewat tiga puluh.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「午前八時半…切符は出発の二十分前までに窓口で買わなければならないので」 (Berangkat 08.30 dan harus membeli tiket 20 menit sebelumnya, yaitu paling lambat pukul 08.10).',
      },
      {
        questionJp: 'どうして午後六時ではなく午後四時半のフェリーで帰ることにしましたか。',
        questionId: 'Mengapa mereka memutuskan pulang naik feri pukul 16.30 dan bukan pukul 18.00?',
        options: [
          '午後六時のフェリーは料金が高いからです。',
          '午後六時のフェリーは風が強くて揺れるからです。',
          '午後六時のフェリーだと、港から帰る最後のバスに間に合わないからです。',
          '四時半におみやげ屋が閉まるからです。',
        ],
        optionsId: [
          'Karena tarif feri pukul enam sore mahal.',
          'Karena feri pukul enam sore anginnya kencang dan bergoyang.',
          'Karena kalau naik feri pukul enam sore, tidak akan sempat mengejar bus terakhir pulang dari pelabuhan.',
          'Karena toko oleh-oleh tutup pada pukul setengah lima.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga dijelaskan 「午後六時のフェリーに乗ると、港から家へ帰る最後のバスに間に合わなくなってしまうので、四時半のフェリーに乗ることにしました。」 (Jika naik feri pukul enam, tidak sempat naik bus terakhir dari pelabuhan).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '二人はずっとフェリーの外で海を見ながら座っていました。',
          'ゆいさんはわたしに酔い止めの薬をくれました。',
          'フェリーはとても揺れたので、気持ちが悪くなりました。',
          '二人は島のホテルに一泊しました。',
        ],
        optionsId: [
          'Mereka berdua terus duduk di luar feri sambil melihat laut.',
          'Yui memberi saya obat antimabuk.',
          'Feri sangat bergoyang sehingga merasa mual.',
          'Mereka berdua menginap satu malam di hotel pulau.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「ゆいさんが前に乗ったことがあって酔い止めの薬をくれたので安心しました。」 (Yui memberi obat antimabuk kepada penulis).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Mengubah Rute ke Kantor Saat Ada Perbaikan Jalan',
    titleJp: '道路工事のときの通勤ルート',
    paragraphs: [
      {
        jp: 'わたしはいつも家の前のバス停からバスに乗って会社へ行きます。大通りをまっすぐ走れば、会社まで二十分ぐらいで着きます。ところが、今週の月曜日から金曜日まで、大きい橋の前で道路工事が行われています。そのため、バスは南側の細い道へ回らなければならなくなりました。月曜日の朝、いつものバスに乗ったら三十五分もかかってしまい、もう少しで遅刻するところでした。',
        id: 'Saya biasanya naik bus dari halte di depan rumah untuk pergi ke kantor. Jika melaju lurus di jalan besar, sampai ke kantor hanya sekitar dua puluh menit. Akan tetapi, mulai hari Senin hingga Jumat minggu ini, ada perbaikan jalan di depan jembatan besar. Karena itu, bus terpaksa memutar ke jalan sempit di sisi selatan. Pada Senin pagi, saat naik bus seperti biasa ternyata memakan waktu hingga tiga puluh lima menit, dan saya hampir saja terlambat.',
      },
      {
        jp: 'わたしの会社では毎朝八時四十五分から短い会議があるので、八時四十分までに席についていなければなりません。バスに三十五分かかるなら、八時より前に家を出なければなりませんけれど、朝は準備が忙しくて大変です。困っていたら、同じ部署の佐藤さんが別の行き方を教えてくれました。佐藤さんは駅の裏にある公園を抜けて、地下鉄を使うといいと言いました。その道なら工事の影響を受けないそうです。',
        id: 'Di kantor saya setiap pagi ada rapat singkat mulai pukul delapan lewat empat puluh lima, sehingga saya harus sudah duduk di kursi paling lambat pukul delapan lewat empat puluh. Jika bus memakan waktu tiga puluh lima menit, saya harus keluar rumah sebelum pukul delapan, tetapi pagi hari sibuk bersiap-siap sehingga merepotkan. Saat saya sedang bingung, Pak Sato dari divisi yang sama memberi tahu cara pergi yang lain. Pak Sato berkata sebaiknya melewati taman di belakang stasiun lalu menggunakan kereta bawah tanah. Katanya kalau lewat jalan itu tidak akan terkena dampak perbaikan jalan.',
      },
      {
        jp: '火曜日の朝、さっそく佐藤さんが教えてくれたルートを試してみました。家から公園の中を通って南の地下鉄駅まで歩くと、八分かかりました。公園の中は木が多くて空気がきれいなので、歩きながらとても気持ちよかったです。そこから地下鉄に乗って二つ目の駅で降りて、東口から会社まで五分歩きました。全部で二十五分ぐらいで着いたので、バスより十分も早かったです。',
        id: 'Pada Selasa pagi, saya segera mencoba rute yang diberitahu Pak Sato. Berjalan kaki dari rumah melewati dalam taman sampai stasiun kereta bawah tanah selatan memakan waktu delapan menit. Di dalam taman banyak pohon dan udaranya bersih, sehingga sambil berjalan terasa sangat menyegarkan. Dari sana saya naik kereta bawah tanah lalu turun di stasiun kedua, kemudian berjalan lima menit dari Pintu Timur ke kantor. Totalnya tiba dalam sekitar dua puluh lima menit, jadi sepuluh menit lebih cepat daripada bus.',
      },
      {
        jp: '地下鉄はバスより少しお金がかかりますけれど、時間が正確なので安心です。工事が終わる金曜日までは、毎日この地下鉄のルートで通うことにしました。来週の月曜日になれば大通りが元に戻るので、また家の前のバスに乗るつもりです。でも、天気のいい日はときどき公園を歩いて地下鉄で行くのもいいなと思っています。佐藤さんにお礼を言って、昼休みにコーヒーをごちそうしました。',
        id: 'Kereta bawah tanah memakan biaya sedikit lebih mahal daripada bus, tetapi karena waktunya tepat jadi terasa tenang. Sampai hari Jumat saat perbaikan selesai, saya memutuskan berangkat setiap hari dengan rute kereta bawah tanah ini. Pada Senin minggu depan jalan besar akan kembali seperti semula, jadi saya berencana naik bus di depan rumah lagi. Namun, pada hari yang cerah saya pikir sesekali berjalan melewati taman dan naik kereta bawah tanah juga bagus. Saya berterima kasih kepada Pak Sato dan mentraktirnya kopi saat istirahat siang.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして今週はバスで会社へ行くのに三十五分もかかりますか。',
        questionId: 'Mengapa minggu ini pergi ke kantor naik bus memakan waktu hingga tiga puluh lima menit?',
        options: [
          '雨がたくさん降って道がこんでいるからです。',
          '大きい橋の前で道路工事があって、バスが南側の細い道へ回るからです。',
          '家の前のバス停の場所が遠くなったからです。',
          '今週はバスの本数が半分になったからです。',
        ],
        optionsId: [
          'Karena hujan turun deras dan jalan macet.',
          'Karena ada perbaikan jalan di depan jembatan besar sehingga bus memutar ke jalan sempit di sisi selatan.',
          'Karena lokasi halte bus di depan rumah menjadi lebih jauh.',
          'Karena minggu ini jumlah bus berkurang setengahnya.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama dijelaskan 「大きい橋の前で道路工事が行われています。そのため、バスは南側の細い道へ回らなければならなくなりました。」 (Ada perbaikan jalan di depan jembatan besar sehingga bus harus memutar ke jalan sempit di selatan).',
      },
      {
        questionJp: '金曜日まで、わたしはどうやって会社へ行きますか。',
        questionId: 'Sampai hari Jumat, bagaimana cara penulis pergi ke kantor?',
        options: [
          'いつもより早く起きてバスに乗ります。',
          '佐藤さんの車に乗せてもらいます。',
          '公園を通って歩いて、地下鉄に乗って行きます。',
          '自転車で大通りを通って行きます。',
        ],
        optionsId: [
          'Bangun lebih awal dari biasanya lalu naik bus.',
          'Menumpang mobil Pak Sato.',
          'Berjalan melewati taman lalu naik kereta bawah tanah.',
          'Naik sepeda melewati jalan besar.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga dan keempat dijelaskan rute yang dipilih sampai Jumat adalah 「家から公園の中を通って南の地下鉄駅まで歩くと…そこから地下鉄に乗って」 (Berjalan melewati taman lalu naik kereta bawah tanah).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '会社の会議は毎朝八時四十分に始まります。',
          '地下鉄のルートはバスより料金が安いです。',
          '火曜日に試した地下鉄のルートは全部で二十五分ぐらいかかりました。',
          '来週の月曜日もずっと地下鉄で会社へ行くつもりです。',
        ],
        optionsId: [
          'Rapat kantor dimulai pukul 08.40 setiap pagi.',
          'Rute kereta bawah tanah tarifnya lebih murah daripada bus.',
          'Rute kereta bawah tanah yang dicoba pada hari Selasa memakan waktu sekitar dua puluh lima menit totalnya.',
          'Senin minggu depan pun berencana terus pergi ke kantor naik kereta bawah tanah.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「全部で二十五分ぐらいで着いたので、バスより十分も早かったです。」 (Totalnya tiba dalam sekitar 25 menit). Rapat mulai pukul 08.45, dan minggu depan berencana naik bus lagi.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Belajar Naik Shinkansen Sendiri untuk Mengunjungi Paman',
    titleJp: 'ひとりで新幹線に乗って叔父の家へ',
    paragraphs: [
      {
        jp: 'あした、わたしは初めてひとりで新幹線に乗って、名古屋にいる叔父の家へ行きます。両親といっしょに新幹線に乗ったことは二回ありますけれど、ひとりで行くのは初めてなので少し緊張しています。でも、切符の買い方や乗り換え改札の通り方は覚えているので、たぶん大丈夫だと思います。出発の三十分前には東京駅に着いて、ホームの場所を確認しなければなりません。迷ったらすぐ駅員さんに聞こうと思っています。',
        id: 'Besok, untuk pertama kalinya saya naik Shinkansen sendirian untuk pergi ke rumah paman yang ada di Nagoya. Saya pernah naik Shinkansen bersama orang tua dua kali, tetapi karena pergi sendirian untuk pertama kalinya saya agak gugup. Namun, karena saya ingat cara membeli tiket dan cara melewati gerbang transit, saya rasa mungkin tidak apa-apa. Tiga puluh menit sebelum keberangkatan saya harus tiba di Stasiun Tokyo dan memastikan lokasi peron. Kalau tersesat saya berniat segera bertanya kepada petugas stasiun.',
      },
      {
        jp: 'わたしは五号車の右側の窓の席を予約しました。東京から名古屋へ行くとき、右側の窓から富士山がきれいに見えると聞いたからです。今朝、母がわたしのためにおにぎりとおかずのお弁当を作ってくれました。新幹線の中で富士山を見ながらお弁当を食べるのが今から楽しみです。お茶は改札を通ったあとで、ホームの売店で買うつもりです。',
        id: 'Saya memesan kursi dekat jendela di sisi kanan gerbong lima. Itu karena saya mendengar saat pergi dari Tokyo ke Nagoya, Gunung Fuji terlihat indah dari jendela sisi kanan. Pagi ini, ibu membuatkan bekal onigiri dan lauk untuk saya. Dari sekarang saya sudah tidak sabar makan bekal sambil melihat Gunung Fuji di dalam Shinkansen. Tehnya saya berencana beli di kios peron setelah melewati gerbang tiket.',
      },
      {
        jp: '名古屋駅は東京から二つ目の止まる駅なので、寝過ごして降り忘れないように気をつけなければなりません。名古屋に着いたあとで、叔父が東口の改札の前で待っていてくれることになっています。そこから叔父の車で北のほうへ十五分ぐらい走ると、叔父の家に着きます。叔父の家ではいとことゲームをしたり、近くの大きい公園へ散歩に行ったりする予定です。帰りの切符ももう買ってあるので、日曜日の夕方に東京へ戻ります。',
        id: 'Karena Stasiun Nagoya adalah stasiun perhentian kedua dari Tokyo, saya harus berhati-hati agar tidak ketiduran dan lupa turun. Setelah tiba di Nagoya, paman sudah berjanji akan menunggu saya di depan gerbang tiket Pintu Timur. Dari sana, berkendara mobil paman ke arah utara sekitar lima belas menit akan tiba di rumah paman. Di rumah paman saya berencana bermain gim bersama sepupu dan pergi jalan-jalan ke taman besar di dekat situ. Karena tiket pulang juga sudah dibeli, saya akan kembali ke Tokyo pada Minggu sore.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして五号車の右側の窓の席を予約しましたか。',
        questionId: 'Mengapa penulis memesan kursi dekat jendela di sisi kanan gerbong lima?',
        options: [
          '右側の席のほうが広いからです。',
          '右側の窓から富士山がきれいに見えると聞いたからです。',
          '五号車のすぐ近くに売店があるからです。',
          '母が右側の席がいいと言ったからです。',
        ],
        optionsId: [
          'Karena kursi sisi kanan lebih luas.',
          'Karena mendengar Gunung Fuji terlihat indah dari jendela sisi kanan.',
          'Karena di dekat gerbong lima ada kios.',
          'Karena ibu mengatakan kursi sisi kanan bagus.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua tertulis 「東京から名古屋へ行くとき、右側の窓から富士山がきれいに見えると聞いたからです。」 (Karena mendengar saat pergi dari Tokyo ke Nagoya, Gunung Fuji terlihat indah dari jendela sisi kanan).',
      },
      {
        questionJp: '名古屋駅に着いたあとで、叔父はどこで待っていますか。',
        questionId: 'Setelah tiba di Stasiun Nagoya, di mana paman menunggu?',
        options: [
          '新幹線のホームの前です。',
          '西口の駐車場です。',
          '東口の改札の前です。',
          '駅の近くの大きい公園です。',
        ],
        optionsId: [
          'Di depan peron Shinkansen.',
          'Di tempat parkir Pintu Barat.',
          'Di depan gerbang tiket Pintu Timur.',
          'Di taman besar dekat stasiun.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「名古屋に着いたあとで、叔父が東口の改札の前で待っていてくれることになっています。」 (Paman akan menunggu di depan gerbang tiket Pintu Timur).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'わたしは今まで一度も新幹線に乗ったことがありません。',
          'お茶は家から持っていくことにしています。',
          '帰りの切符は名古屋駅で買う予定です。',
          '叔父の家は名古屋駅から北のほうへ車で十五分ぐらいのところにあります。',
        ],
        optionsId: [
          'Saya belum pernah naik Shinkansen sama sekali sampai sekarang.',
          'Saya memutuskan membawa teh dari rumah.',
          'Tiket pulang rencananya akan dibeli di Stasiun Nagoya.',
          'Rumah paman berada sekitar lima belas menit naik mobil ke arah utara dari Stasiun Nagoya.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga tertulis 「そこから叔父の車で北のほうへ十五分ぐらい走ると、叔父の家に着きます。」 (Sekitar 15 menit naik mobil paman ke arah utara dari Stasiun Nagoya).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Mencari Kafe Tersembunyi di Gang Belakang Stasiun Barat',
    titleJp: '西駅の裏通りにある喫茶店',
    paragraphs: [
      {
        jp: 'きのうの午後二時に、わたしは大学の先輩と西駅の近くにある小さい喫茶店で会う約束をしました。その店は裏通りにあって分かりにくいので、先輩が前の日に手書きの地図を送ってくれました。わたしは地図を見ながら行けば大丈夫だと思って、一時半に西駅に着きました。少し早めに出たので、もし道に迷っても間に合うと考えたからです。駅の南口を出て、まず目の前の大きい銀行を確かめました。',
        id: 'Kemarin pukul dua siang, saya berjanji bertemu dengan senior kampus di sebuah kafe kecil dekat Stasiun Barat. Karena toko itu berada di gang belakang dan sulit ditemukan, senior mengirimkan peta tulisan tangan sehari sebelumnya. Saya pikir jika pergi sambil melihat peta pasti tidak masalah, jadi saya tiba di Stasiun Barat pukul setengah dua. Itu karena saya berangkat agak awal sehingga kalaupun tersesat tetap akan sempat. Keluar dari Pintu Selatan stasiun, pertama-tama saya memastikan bank besar yang ada di depan mata.',
      },
      {
        jp: '先輩の地図には、銀行の前の横断歩道を渡ってからまっすぐ歩いて、二つ目の角を左へ曲がると書いてありました。つぎに、道の右側にあるパン屋の前を通って、少し進むと花屋が見えるそうです。目的の喫茶店は、その花屋の二階にあるということでした。わたしは横断歩道を渡って歩き始めましたけれど、一つ目の角に地図にはない新しいコンビニができていました。それで、ここが二つ目の角だと勘違いして、早く左へ曲がってしまいました。',
        id: 'Di peta senior tertulis bahwa setelah menyeberangi zebra cross di depan bank lalu berjalan lurus, belok kiri di persimpangan kedua. Berikutnya, melewati depan toko roti di sisi kanan jalan dan maju sedikit akan terlihat toko bunga. Kafe yang dituju katanya berada di lantai dua toko bunga itu. Saya menyeberangi zebra cross dan mulai berjalan, tetapi di persimpangan pertama baru dibangun minimarket baru yang tidak ada di peta. Karena itu, saya salah mengira tempat itu sebagai persimpangan kedua dan belok kiri terlalu cepat.',
      },
      {
        jp: '五分ぐらい歩いてもパン屋も花屋も見つからなかったので、道が違うと気づきました。近くにあった小さい本屋の店員さんに先輩の地図を見せながら道を聞きました。店員さんは「あ、一つ手前の角を曲がりましたね。もとの道へ戻って、もう一つ先の角を左へ曲がってください」と親切に教えてくれました。わたしはお礼を言って急いで戻り、正しい角を左へ曲がりました。すると、すぐにいいにおいのするパン屋が見えて、その先に花屋がありました。',
        id: 'Setelah berjalan sekitar lima menit toko roti maupun toko bunga tidak ditemukan, sehingga saya sadar jalannya salah. Saya bertanya jalan sambil menunjukkan peta senior kepada pegawai toko buku kecil yang ada di dekat situ. Pegawai toko memberi tahu dengan ramah, "Oh, Anda belok di persimpangan satu sebelum yang benar ya. Kembali ke jalan semula, lalu belok kiri di persimpangan berikutnya." Saya berterima kasih lalu cepat-cepat kembali dan belok kiri di persimpangan yang benar. Begitu melakukannya, segera terlihat toko roti yang harum dan di depannya ada toko bunga.',
      },
      {
        jp: '花屋の横にある狭い階段を上がると、静かで落ち着いた喫茶店がありました。中へ入ると、先輩は奥の窓の席で本を読みながら待っていました。時計を見たら一時五十五分だったので、約束の五分前に着けてほっとしました。わたしたちはおいしいケーキを食べたりコーヒーを飲んだりしながら、夏休みの旅行について二時間ぐらい話しました。場所は少し分かりにくいですけれど、とてもすてきな店だったのでまた行きたいと思います。',
        id: 'Ketika menaiki tangga sempit di samping toko bunga, ada kafe yang tenang dan nyaman. Saat masuk ke dalam, senior sedang menunggu di kursi dekat jendela bagian dalam sambil membaca buku. Saat melihat jam ternyata pukul satu lewat lima puluh lima, jadi saya lega bisa tiba lima menit sebelum janji. Kami mengobrol sekitar dua jam tentang wisata libur musim panas sambil makan kue yang enak dan minum kopi. Lokasinya agak sulit ditemukan, tetapi karena tokonya sangat bagus saya ingin pergi lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてわたしは途中で道に迷ってしまいましたか。',
        questionId: 'Mengapa penulis tersesat di tengah jalan?',
        options: [
          '先輩の地図を家に忘れてきたからです。',
          '西駅の北口から出てしまったからです。',
          '地図にない新しいコンビニがあって、角を勘違いして早く曲がったからです。',
          'パン屋と花屋が休みで閉まっていたからです。',
        ],
        optionsId: [
          'Karena lupa membawa peta dari senior di rumah.',
          'Karena keluar dari Pintu Utara Stasiun Barat.',
          'Karena ada minimarket baru yang tidak ada di peta sehingga salah mengira persimpangan dan belok terlalu cepat.',
          'Karena toko roti dan toko bunga tutup libur.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua dijelaskan 「一つ目の角に地図にはない新しいコンビニができていました。それで、ここが二つ目の角だと勘違いして、早く左へ曲がってしまいました。」 (Ada minimarket baru yang tidak ada di peta sehingga salah mengira persimpangan dan belok terlalu cepat).',
      },
      {
        questionJp: '目的の喫茶店はどこにありますか。',
        questionId: 'Di mana letak kafe yang dituju?',
        options: [
          'パン屋の二階にあります。',
          '花屋の二階にあります。',
          '新しいコンビニの隣にあります。',
          '大きい銀行の後ろにあります。',
        ],
        optionsId: [
          'Ada di lantai dua toko roti.',
          'Ada di lantai dua toko bunga.',
          'Ada di sebelah minimarket baru.',
          'Ada di belakang bank besar.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua tertulis 「目的の喫茶店は、その花屋の二階にあるということでした。」 (Kafe yang dituju berada di lantai dua toko bunga itu).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'わたしは約束の時間に五分遅れてしまいました。',
          '道を教えてくれたのはコンビニの店員さんです。',
          'わたしは一時五十五分に喫茶店に着きました。',
          '先輩と一時間ぐらい話してから帰りました。',
        ],
        optionsId: [
          'Saya terlambat lima menit dari waktu janji.',
          'Yang memberi tahu jalan adalah pegawai minimarket.',
          'Saya tiba di kafe pada pukul satu lewat lima puluh lima.',
          'Pulang setelah mengobrol sekitar satu jam bersama senior.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf keempat tertulis 「時計を見たら一時五十五分だったので、約束の五分前に着けてほっとしました。」 (Tiba pukul 13.55, lima menit sebelum janji pukul 14.00).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Mempersiapkan Perjalanan Mobil Sewaan Bersama Teman Kampus',
    titleJp: '友だちとレンタカーで湖へ行く準備',
    paragraphs: [
      {
        jp: '今度の日曜日に、わたしは大学の友だち三人と四人で北にある大きい湖へ行く予定です。最初は電車とバスで行こうと話していましたけれど、調べてみたら電車とバスだと二時間もかかることが分かりました。そのうえ、湖の近くのバスは一時間に一本しかないので、時間が合わせにくいです。レンタカーなら一時間十分ぐらいで着くし、四人で料金を分ければ一人二千円ぐらいで済みます。だから、みんなで相談してレンタカーを借りることにしました。',
        id: 'Hari Minggu nanti, saya berencana pergi ke danau besar di utara berempat bersama tiga teman kampus. Awalnya kami membicarakan pergi naik kereta dan bus, tetapi setelah dicari tahu ternyata naik kereta dan bus memakan waktu hingga dua jam. Terlebih lagi, bus di dekat danau hanya ada satu kali dalam satu jam sehingga sulit menyesuaikan waktu. Kalau mobil sewaan tiba dalam sekitar satu jam sepuluh menit, dan jika biaya dibagi berempat cukup sekitar dua ribu yen per orang. Oleh karena itu, setelah berdiskusi bersama, kami memutuskan menyewa mobil.',
      },
      {
        jp: 'レンタカーは日曜日に借りる人が多いので、金曜日の夕方までにインターネットで予約しなければなりません。運転するのは免許を持っているたかしさんとわたしの二人です。出発の日、運転する人はかならず運転免許証を持ってこなければなりません。朝八時に駅の東口にあるレンタカー屋の前に集まって、車を借りる予定です。荷物は車の後ろに全部入れられるので、飲み物や上着もたくさん持っていけます。',
        id: 'Karena banyak orang yang menyewa mobil pada hari Minggu, kami harus memesan lewat internet paling lambat Jumat sore. Yang menyetir adalah dua orang yang memiliki SIM, yaitu Takashi dan saya. Pada hari keberangkatan, orang yang menyetir harus pasti membawa SIM. Pukul delapan pagi kami berencana berkumpul di depan tempat penyewaan mobil di Pintu Timur stasiun lalu menyewa mobil. Karena semua barang bisa dimasukkan ke bagian belakang mobil, kami juga bisa membawa banyak minuman dan jaket.',
      },
      {
        jp: '湖の周りはとてもきれいですが、決められた駐車場の外に車を止めてはいけません。わたしたちは湖の東側にある広い駐車場に車を止めてから、ボートに乗ったり有名なそばを食べたりするつもりです。午後は西の展望台までドライブして、湖全体の写真を撮りたいと思います。車を返す前にガソリンを満タンにしなければならないので、午後六時ごろに湖を出る予定です。午後七時までに店へ返せば間に合うので、安全に気をつけながら楽しい一日にしたいです。',
        id: 'Sekitar danau sangat indah, tetapi tidak boleh memarkir mobil di luar tempat parkir yang telah ditentukan. Kami berencana memarkir mobil di tempat parkir luas di sisi timur danau, lalu naik perahu dan makan soba terkenal. Pada sore hari kami ingin berkendara ke gardu pandang di barat dan memotret seluruh danau. Karena sebelum mengembalikan mobil harus mengisi penuh bensin, kami berencana meninggalkan danau sekitar pukul enam sore. Karena kalau mengembalikan ke toko paling lambat pukul tujuh malam masih sempat, sambil berhati-hati demi keselamatan kami ingin menjadikannya hari yang menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして電車とバスではなくレンタカーで行くことにしましたか。',
        questionId: 'Mengapa mereka memutuskan pergi naik mobil sewaan dan bukan kereta dan bus?',
        options: [
          '湖の近くに駅もバス停もないからです。',
          'レンタカーのほうが早くて、四人で分ければあまり高くないからです。',
          '日曜日は電車が走っていないからです。',
          '四人みんなが運転免許証を持っているからです。',
        ],
        optionsId: [
          'Karena di dekat danau tidak ada stasiun maupun halte bus.',
          'Karena mobil sewaan lebih cepat dan jika dibagi berempat tidak terlalu mahal.',
          'Karena hari Minggu kereta tidak beroperasi.',
          'Karena keempatnya memiliki SIM.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「レンタカーなら一時間十分ぐらいで着くし、四人で料金を分ければ一人二千円ぐらいで済みます。」 (Mobil sewaan lebih cepat yaitu 1 jam 10 menit dibandingkan 2 jam, dan jika dibagi berempat biayanya cukup sekitar 2.000 yen per orang).',
      },
      {
        questionJp: 'レンタカーを返す前に、何をしなければなりませんか。',
        questionId: 'Apa yang harus dilakukan sebelum mengembalikan mobil sewaan?',
        options: [
          '車の外をきれいに洗わなければなりません。',
          'インターネットでつぎの予約をしなければなりません。',
          'ガソリンを満タンにしなければなりません。',
          '東側の駐車場に車を止めなければなりません。',
        ],
        optionsId: [
          'Harus mencuci bagian luar mobil hingga bersih.',
          'Harus membuat reservasi berikutnya di internet.',
          'Harus mengisi bensin hingga penuh.',
          'Harus memarkir mobil di tempat parkir sisi timur.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「車を返す前にガソリンを満タンにしなければならないので、午後六時ごろに湖を出る予定です。」 (Sebelum mengembalikan mobil harus mengisi penuh bensin).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '全部で三人で湖へ行く予定です。',
          '車を運転できるのはたかしさんだけです。',
          'レンタカー屋は駅の西口にあります。',
          '金曜日の夕方までに車を予約しなければなりません。',
        ],
        optionsId: [
          'Totalnya berencana pergi ke danau bertiga.',
          'Yang bisa menyetir mobil hanya Takashi.',
          'Tempat penyewaan mobil ada di Pintu Barat stasiun.',
          'Harus memesan mobil paling lambat Jumat sore.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua tertulis 「金曜日の夕方までにインターネットで予約しなければなりません。」 (Harus memesan lewat internet paling lambat Jumat sore).',
      },
    ],
    level: 'hard',
  },
];
