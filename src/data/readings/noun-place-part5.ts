import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_PLACE_PART5: QuizReadingRaw[] = [
  {
    title: 'Mengurus Administrasi di Kantor Balai Kota',
    titleJp: '市役所での手続き',
    paragraphs: [
      {
        jp: '先月、わたしは新しい町に引っ越したので、きのう市役所へ住所の手続きに行きました。引っ越したあとで、二週間以内に市役所へ行かなければなりません。市役所は駅の北口から歩いて八分くらいの所にある大きい建物です。月曜日から金曜日までは朝八時半から夕方五時まで開いていますが、土曜日と日曜日は休みです。わたしは午前中に授業があったので、午後二時ごろ行くことにしました。',
        id: 'Bulan lalu saya pindah ke kota baru, jadi kemarin saya pergi ke balai kota untuk mengurus administrasi alamat. Setelah pindah, kita harus pergi ke balai kota dalam waktu dua minggu. Balai kota adalah gedung besar yang terletak sekitar delapan menit berjalan kaki dari pintu utara stasiun. Dari Senin sampai Jumat buka dari pukul setengah sembilan pagi sampai lima sore, tetapi Sabtu dan Minggu tutup. Karena saya ada kuliah pada pagi hari, saya memutuskan pergi sekitar pukul dua siang.',
      },
      {
        jp: '一階の入り口に入ると、広いロビーと案内所がありました。手続きをするまえに、まず案内所で白い紙をもらわなければなりません。わたしは机で名前や新しい住所を書きながら、必要な書類をもう一度確認しました。書き終わってから、番号の紙をとってイスに座って待ちました。少し混んでいましたが、二十分くらいでわたしの番号が呼ばれました。',
        id: 'Begitu masuk ke pintu masuk lantai satu, ada lobi luas dan meja informasi. Sebelum mengurus administrasi, pertama-tama harus mengambil kertas putih di meja informasi. Sambil menulis nama dan alamat baru di meja, saya memeriksa sekali lagi dokumen yang diperlukan. Setelah selesai menulis, saya mengambil kertas nomor dan duduk menunggu di kursi. Meskipun sedikit ramai, dalam waktu sekitar dua puluh menit nomor saya dipanggil.',
      },
      {
        jp: '窓口の人はとても親切で、やさしい日本語でゆっくり説明してくれました。新しい住所の手続きが終わったあとで、二階で保険証の紙ももらいました。二階には小さい喫茶店や休む場所もあって、銀行や郵便局よりずっと広いと思いました。手続きが全部終わったのは三時十五分ごろでした。思ったより早く終わったので、とても安心しました。',
        id: 'Petugas loketnya sangat ramah dan menjelaskan dengan pelan menggunakan bahasa Jepang yang mudah. Setelah urusan alamat baru selesai, saya juga menerima kertas kartu asuransi di lantai dua. Di lantai dua ada kafe kecil dan tempat istirahat juga, sehingga saya pikir tempat ini jauh lebih luas daripada bank atau kantor pos. Semua urusan selesai sekitar pukul tiga lewat lima belas menit. Karena selesai lebih cepat dari yang saya kira, saya merasa sangat lega.',
      },
      {
        jp: '市役所を出たあと、わたしはすぐ隣の図書館へ寄りました。同じ町に住んでいる人は、無料の本を借りるカードを作ることができます。新しい住所の紙を見せたので、その場でカードを作ってもらいました。来週から休みの日にこの図書館で日本語を勉強したいと思っています。駅の近くに便利な建物が集まっていて、本当に住みやすい町だと思います。',
        id: 'Setelah keluar dari balai kota, saya mampir ke perpustakaan tepat di sebelahnya. Orang yang tinggal di kota yang sama dapat membuat kartu untuk meminjam buku secara gratis. Karena saya menunjukkan kertas alamat baru, saya langsung dibuatkan kartu di tempat. Mulai minggu depan saya berencana belajar bahasa Jepang di perpustakaan ini pada hari libur. Karena bangunan yang praktis berkumpul di dekat stasiun, saya pikir ini kota yang benar-benar nyaman untuk ditinggali.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして午後二時ごろ市役所へ行きましたか。',
        questionId: 'Mengapa saya pergi ke balai kota sekitar pukul dua siang?',
        options: [
          '市役所は午後二時から開くからです。',
          '午前中に授業があったからです。',
          '午前中は市役所がとても混んでいるからです。',
          '友達と二時に会う約束があったからです。',
        ],
        optionsId: [
          'Karena balai kota buka mulai pukul dua siang.',
          'Karena ada kuliah pada pagi hari.',
          'Karena pada pagi hari balai kota sangat ramai.',
          'Karena ada janji bertemu teman pada pukul dua.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan 「わたしは午前中に授業があったので、午後二時ごろ行くことにしました」(Karena saya ada kuliah pada pagi hari, saya memutuskan pergi sekitar pukul dua siang).',
      },
      {
        questionJp: 'わたしは市役所の中にどのくらいいましたか。',
        questionId: 'Kira-kira berapa lama saya berada di dalam balai kota?',
        options: [
          '二十分くらいです。',
          '三十分くらいです。',
          '一時間十五分くらいです。',
          '二時間半くらいです。',
        ],
        optionsId: [
          'Sekitar dua puluh menit.',
          'Sekitar tiga puluh menit.',
          'Sekitar satu jam lima belas menit.',
          'Sekitar dua jam setengah.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyatakan saya pergi sekitar pukul 2:00 siang (午後二時ごろ) dan paragraf ketiga menyebutkan semua urusan selesai sekitar pukul 3:15 (三時十五分ごろ), sehingga total waktu di dalam balai kota sekitar 1 jam 15 menit.',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '市役所は日曜日も夕方五時まで開いています。',
          '案内所で紙をもらうまえに、二階へ行かなければなりません。',
          '図書館のカードを作るのにお金がかかりました。',
          '図書館は市役所のすぐ隣にあります。',
        ],
        optionsId: [
          'Balai kota buka sampai pukul lima sore pada hari Minggu juga.',
          'Sebelum mengambil kertas di meja informasi, harus pergi ke lantai dua.',
          'Membutuhkan uang untuk membuat kartu perpustakaan.',
          'Perpustakaan berada tepat di sebelah balai kota.',
        ],
        answerIdx: 3,
        exp: 'Paragraf keempat menyebutkan 「市役所を出たあと、わたしはすぐ隣の図書館へ寄りました」(Setelah keluar dari balai kota, saya mampir ke perpustakaan tepat di sebelahnya). Pilihan lain bertentangan dengan teks (Minggu tutup, meja informasi di lantai 1, kartu perpustakaan gratis).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Mengunjungi Museum Sejarah di Pusat Kota',
    titleJp: '町の中心にある歴史博物館',
    paragraphs: [
      {
        jp: '先週の土曜日、わたしは友達のケンさんと町の中心にある歴史博物館へ行きました。わたしは美術館へ行ったことがありますが、歴史博物館へ行くのは初めてでした。博物館は古い公園の中に建っていて、入り口には大きい石の門があります。大人の切符は六百円ですが、学生証を見せると三百円になります。わたしたちは二人とも大学生なので、安い値段で入ることができました。',
        id: 'Sabtu minggu lalu, saya pergi bersama teman saya, Ken, ke museum sejarah di pusat kota. Saya pernah pergi ke museum seni, tetapi pergi ke museum sejarah adalah yang pertama kalinya. Museum itu berdiri di dalam taman tua, dan di pintu masuknya ada gerbang batu besar. Tiket dewasa enam ratus yen, tetapi jika menunjukkan kartu mahasiswa menjadi tiga ratus yen. Karena kami berdua mahasiswa, kami bisa masuk dengan harga murah.',
      },
      {
        jp: '館内へ入るまえに、受付の人にルールを説明してもらいました。展示室の中では食べたり飲んだりしてはいけませんし、大きい声で話すのもだめです。一階の部屋では写真を撮ってもいいですが、二階の特別室では写真を撮ってはいけません。一階には百年前の町の地図や古い着物、昔の道具などがたくさん並んでいました。ケンさんは昔の人たちが使っていた時計を見ながら、とても面白そうだと言っていました。',
        id: 'Sebelum masuk ke dalam gedung, petugas resepsionis menjelaskan aturan kepada kami. Di dalam ruang pameran tidak boleh makan atau minum, dan berbicara dengan suara keras juga dilarang. Di ruangan lantai satu boleh mengambil foto, tetapi di ruang khusus lantai dua tidak boleh mengambil foto. Di lantai satu berjajar banyak peta kota seratus tahun lalu, kimono tua, dan peralatan zaman dulu. Sambil melihat jam yang digunakan orang zaman dulu, Ken berkata bahwa itu terlihat sangat menarik.',
      },
      {
        jp: '二時間くらい見学したあとで、一階の出口の近くにある店へ行きました。そこには昔の絵を使った絵はがきや、歴史の本が売っていました。わたしは家族へのお土産に絵はがきを五枚買って、ケンさんは小さい本を買いました。それから、博物館の中の喫茶店で抹茶を飲みながら、きょう見たものについて話しました。歴史が少しわかるようになって、とてもいい経験になったと思います。',
        id: 'Setelah berkeliling melihat-lihat sekitar dua jam, kami pergi ke toko di dekat pintu keluar lantai satu. Di sana dijual kartu pos bergambar lukisan zaman dulu dan buku sejarah. Saya membeli lima lembar kartu pos sebagai oleh-oleh untuk keluarga, dan Ken membeli buku kecil. Setelah itu, sambil minum matcha di kafe di dalam museum, kami berbicara tentang hal-hal yang dilihat hari ini. Saya pikir ini menjadi pengalaman yang sangat baik karena saya jadi sedikit mengerti sejarah.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしたちは二人で切符をいくら払いましたか。',
        questionId: 'Berapa total uang tiket yang kami bayar berdua?',
        options: [
          '三百円です。',
          '六百円です。',
          '九百円です。',
          '千二百円です。',
        ],
        optionsId: [
          'Tiga ratus yen.',
          'Enam ratus yen.',
          'Sembilan ratus yen.',
          'Seribu dua ratus yen.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan tiket mahasiswa 300 yen per orang (学生証を見せると三百円になります) dan kami berdua adalah mahasiswa (二人とも大学生なので), jadi total untuk dua orang adalah 600 yen.',
      },
      {
        questionJp: '博物館のルールについて、正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang aturan museum?',
        options: [
          '展示室の中で水を飲んでもいいです。',
          '一階も二階も写真を撮ってはいけません。',
          '一階の部屋では写真を撮ってもいいです。',
          '二階の特別室では大きい声で話してもいいです。',
        ],
        optionsId: [
          'Boleh minum air di dalam ruang pameran.',
          'Baik di lantai satu maupun lantai dua tidak boleh mengambil foto.',
          'Di ruangan lantai satu boleh mengambil foto.',
          'Di ruang khusus lantai dua boleh berbicara dengan suara keras.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyatakan 「一階の部屋では写真を撮ってもいいですが、二階の特別室では写真を撮ってはいけません」(Di ruangan lantai satu boleh mengambil foto, tetapi di ruang khusus lantai dua tidak boleh).',
      },
      {
        questionJp: '見学したあとで、わたしたちは何をしましたか。',
        questionId: 'Setelah selesai berkeliling melihat pameran, apa yang kami lakukan?',
        options: [
          '店で買い物をしてから、喫茶店で抹茶を飲みました。',
          '公園で弁当を食べてから、美術館へ行きました。',
          '二階の特別室へ戻って、もう一度時計を見ました。',
          '何も買わないで、すぐ駅へ帰りました。',
        ],
        optionsId: [
          'Setelah berbelanja di toko, minum matcha di kafe.',
          'Setelah makan bekal di taman, pergi ke museum seni.',
          'Kembali ke ruang khusus lantai dua dan melihat jam sekali lagi.',
          'Langsung pulang ke stasiun tanpa membeli apa pun.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyebutkan setelah berkeliling dua jam, mereka membeli kartu pos dan buku di toko dekat pintu keluar, lalu minum matcha di kafe di dalam museum.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Mencari Apartemen Baru di Agen Properti',
    titleJp: '不動産屋で新しい部屋を探す',
    paragraphs: [
      {
        jp: '来月から新しい会社で働くことになったので、きのう駅の前にある不動産屋へ行きました。今の部屋は新しい会社から遠くて、電車で一時間以上かかります。それで、会社へ行きやすい町の近くに引っ越したいと思いました。不動産屋の人に、家賃は六万円くらいで、駅から歩いて十分以内の部屋がいいと伝えました。店の人はパソコンを見ながら、二つのアパートを紹介してくれました。',
        id: 'Karena mulai bulan depan saya akan bekerja di perusahaan baru, kemarin saya pergi ke agen properti di depan stasiun. Kamar sekarang jauh dari perusahaan baru dan memakan waktu lebih dari satu jam naik kereta. Oleh karena itu, saya ingin pindah ke dekat kota yang mudah diakses ke perusahaan. Saya memberi tahu petugas agen properti bahwa saya ingin kamar dengan sewa sekitar enam puluh ribu yen dan dalam jarak sepuluh menit berjalan kaki dari stasiun. Sambil melihat komputer, petugas toko memperkenalkan dua apartemen kepada saya.',
      },
      {
        jp: '一つ目のアパートは駅から歩いて五分の所にあって、とても便利でした。建物のすぐ前にコンビニとスーパーがあったので、買い物には困らないと思いました。けれど、部屋が二階の角にあって大きい道路に面していたので、車の音がとてもうるさかったです。それに、少し古い建物だったので、台所とお風呂がせまかったです。わたしは静かな所でゆっくり寝たいので、この部屋はやめることにしました。',
        id: 'Apartemen pertama berada lima menit berjalan kaki dari stasiun dan sangat praktis. Karena tepat di depan gedung ada minimarket dan supermarket, saya pikir tidak akan kesulitan berbelanja. Akan tetapi, karena kamarnya di sudut lantai dua dan menghadap jalan raya besar, suara mobil sangat bising. Selain itu, karena bangunannya agak tua, dapur dan kamar mandinya sempit. Karena saya ingin tidur dengan tenang di tempat yang sunyi, saya memutuskan tidak memilih kamar ini.',
      },
      {
        jp: '二つ目のアパートは駅から歩いて九分かかりましたが、周りに木が多くてとても静かでした。まだ建ってから三年しかたっていないので、部屋も廊下もとてもきれいでした。家賃は一つ目より三千円高かったけれど、日当たりがよくて部屋も広かったです。近くに小さい公園と郵便局もあって、休みの日に散歩をするのによさそうでした。わたしはその部屋を見て、すぐにここに住みたいと思いました。',
        id: 'Apartemen kedua memakan waktu sembilan menit berjalan kaki dari stasiun, tetapi di sekitarnya banyak pepohonan dan sangat tenang. Karena baru tiga tahun sejak dibangun, kamar maupun koridornya sangat bersih. Sewanya tiga ribu yen lebih mahal daripada yang pertama, tetapi pencahayaan mataharinya bagus dan kamarnya juga luas. Di dekatnya ada taman kecil dan kantor pos juga, terlihat cocok untuk jalan-jalan di hari libur. Begitu melihat kamar itu, saya langsung ingin tinggal di sini.',
      },
      {
        jp: '不動産屋に戻ってから、契約のために必要なものを教えてもらいました。来週の水曜日までに、印鑑やパスポートを持ってまた来なければなりません。少し手続きが大変ですが、いい部屋が見つかって本当によかったです。引っ越しが終わったら、友達を呼んで部屋で一緒にご飯を食べたいと思っています。新しい生活が始まるのが今からとても楽しみです。',
        id: 'Setelah kembali ke agen properti, saya diberi tahu barang-barang yang diperlukan untuk kontrak. Sebelum hari Rabu minggu depan, saya harus datang lagi membawa stempel dan paspor. Meskipun prosedurnya sedikit merepotkan, saya benar-benar senang bisa menemukan kamar yang bagus. Setelah pindahan selesai, saya berencana mengundang teman dan makan bersama di kamar. Dari sekarang saya sangat menantikan dimulainya kehidupan baru.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして新しい部屋を探していますか。',
        questionId: 'Mengapa saya mencari kamar baru?',
        options: [
          '今の部屋の近くにスーパーがないからです。',
          '今の部屋は新しい会社から遠いからです。',
          '今の部屋の家賃が高すぎるからです。',
          '今の部屋に友達が住めなくなったからです。',
        ],
        optionsId: [
          'Karena tidak ada supermarket di dekat kamar sekarang.',
          'Karena kamar sekarang jauh dari perusahaan baru.',
          'Karena uang sewa kamar sekarang terlalu mahal.',
          'Karena teman tidak bisa lagi tinggal di kamar sekarang.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan 「今の部屋は新しい会社から遠くて、電車で一時間以上かかります。それで、会社へ行きやすい町の近くに引っ越したいと思いました」(Kamar sekarang jauh dari perusahaan baru sehingga ingin pindah).',
      },
      {
        questionJp: '一つ目のアパートをやめた一番の理由は何ですか。',
        questionId: 'Apa alasan utama saya membatalkan apartemen pertama?',
        options: [
          '駅から歩いて十五分もかかるからです。',
          '家賃が二つ目より高いからです。',
          '道路に面していてうるさく、台所やお風呂もせまかったからです。',
          '近くにコンビニやスーパーがなかったからです。',
        ],
        optionsId: [
          'Karena membutuhkan lima belas menit berjalan kaki dari stasiun.',
          'Karena uang sewanya lebih mahal daripada yang kedua.',
          'Karena menghadap jalan raya sehingga bising, dan dapur serta kamar mandinya sempit.',
          'Karena tidak ada minimarket atau supermarket di dekatnya.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menjelaskan apartemen pertama menghadap jalan raya besar sehingga suara mobil bising (車の音がとてもうるさかったです), bangunannya agak tua, dapur dan kamar mandi sempit, sedangkan saya ingin tidur di tempat tenang.',
      },
      {
        questionJp: '二つ目のアパートについて、正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang apartemen kedua?',
        options: [
          '一つ目より駅から近いです。',
          '一つ目より家賃が少し安いですが、古いです。',
          '一つ目より家賃が少し高いですが、静かできれいです。',
          '印鑑やパスポートがなくても、きょう契約できました。',
        ],
        optionsId: [
          'Lebih dekat dari stasiun daripada yang pertama.',
          'Sewanya sedikit lebih murah daripada yang pertama, tetapi tua.',
          'Sewanya sedikit lebih mahal daripada yang pertama, tetapi tenang dan bersih.',
          'Bisa langsung tanda tangan kontrak hari ini tanpa stempel dan paspor.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyatakan 「家賃は一つ目より三千円高かったけれど、日当たりがよくて部屋も広かったです」「周りに木が多くてとても静かでした」「部屋も廊下もとてもきれいでした」(Sewa lebih mahal 3000 yen, tetapi tenang dan bersih).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Belanja Oleh-Oleh di Mal Bawah Tanah Stasiun',
    titleJp: '駅の地下街でお土産を買う',
    paragraphs: [
      {
        jp: '来週、国の家族に会うために一時帰国するので、きょうは大きい駅の地下街へお土産を買いに行きました。朝からずっと強い雨が降っていたので、かさをささないで歩ける地下街はとても便利だと思いました。この地下街には百以上の店があって、お菓子屋や服屋、レストランなどが並んでいます。わたしは前にも一度だけ来たことがありますが、広すぎて少し道に迷ったことがあります。それで、きょうは買い物をするまえに、まず地図をもらうことにしました。',
        id: 'Minggu depan saya akan pulang sementara untuk bertemu keluarga di negara asal, jadi hari ini saya pergi ke mal bawah tanah di stasiun besar untuk membeli oleh-oleh. Karena sejak pagi hujan deras turun terus-menerus, saya pikir mal bawah tanah yang bisa dilewati tanpa memakai payung sangat praktis. Di mal bawah tanah ini ada lebih dari seratus toko, berjajar toko camilan, toko baju, restoran, dan lain-lain. Sebelumnya saya pernah datang sekali saja, tetapi pernah sedikit tersesat karena terlalu luas. Oleh karena itu, hari ini sebelum berbelanja saya memutuskan mengambil peta terlebih dahulu.',
      },
      {
        jp: '案内所で地図をもらってから、まず日本の有名な抹茶のお菓子屋へ行きました。店の中には外国からの旅行者もたくさんいて、レジの前に長い列ができていました。わたしは母と妹のためにお菓子を三箱買って、店員さんにきれいな紙で包んでもらいました。そのあと、父へのプレゼントを探すために、お茶やカップを売っている店を見たり、ハンカチの店を見たりしました。いろいろ迷いましたが、軽い日本茶のセットが一番いいと思ってそれを買いました。',
        id: 'Setelah mengambil peta di meja informasi, pertama-tama saya pergi ke toko camilan matcha Jepang yang terkenal. Di dalam toko ada banyak wisatawan dari luar negeri juga, dan terbentuk antrean panjang di depan kasir. Saya membeli tiga kotak camilan untuk ibu dan adik perempuan, lalu meminta pelayan membungkusnya dengan kertas yang indah. Setelah itu, untuk mencari hadiah bagi ayah, saya melihat-lihat toko yang menjual teh dan cangkir, serta toko sapu tangan. Meskipun sempat bimbang, saya pikir set teh Jepang yang ringan adalah yang paling bagus lalu membelinya.',
      },
      {
        jp: '荷物が重くなってきたので、地下街の端にある喫茶店で三十分くらい休むことにしました。温かいコーヒーを飲みながら、買ったものをもう一度数えて確認しました。時計を見るともう夕方五時を過ぎていて、仕事帰りの人たちで地下街がさらに混み始めていました。わたしは電車がもっと混むまえに帰らなければならないと思って、急いで改札へ向かいました。雨にぬれないで全部のお土産が買えたので、本当に助かりました。',
        id: 'Karena barang bawaan mulai terasa berat, saya memutuskan beristirahat sekitar tiga puluh menit di kafe di ujung mal bawah tanah. Sambil minum kopi hangat, saya menghitung dan memeriksa sekali lagi barang-barang yang dibeli. Saat melihat jam ternyata sudah lewat pukul lima sore, dan mal bawah tanah mulai semakin ramai oleh orang-orang pulang kerja. Saya pikir harus pulang sebelum kereta menjadi lebih penuh, lalu bergegas menuju gerbang tiket. Saya benar-benar terbantu karena bisa membeli semua oleh-oleh tanpa kehujanan.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして駅の地下街へ行きましたか。',
        questionId: 'Mengapa saya pergi ke mal bawah tanah stasiun?',
        options: [
          '強い雨が降っていて、かさをささないで歩けるからです。',
          '地下街のレストランで友達と約束があったからです。',
          '地下街のお菓子がスーパーより安いからです。',
          '今まで一度も行ったことがなかったからです。',
        ],
        optionsId: [
          'Karena hujan deras turun dan bisa berjalan tanpa memakai payung.',
          'Karena ada janji dengan teman di restoran mal bawah tanah.',
          'Karena camilan di mal bawah tanah lebih murah daripada supermarket.',
          'Karena belum pernah pergi ke sana sekali pun sebelumnya.',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan 「朝からずっと強い雨が降っていたので、かさをささないで歩ける地下街はとても便利だと思いました」(Karena hujan deras sejak pagi, mal bawah tanah yang bisa dilewati tanpa payung sangat praktis).',
      },
      {
        questionJp: 'わたしは父のために何を買いましたか。',
        questionId: 'Apa yang saya beli untuk ayah?',
        options: [
          '抹茶のお菓子を三箱買いました。',
          'きれいなハンカチを買いました。',
          '軽い日本茶のセットを買いました。',
          'コーヒーとカップを買いました。',
        ],
        optionsId: [
          'Membeli tiga kotak camilan matcha.',
          'Membeli sapu tangan yang indah.',
          'Membeli set teh Jepang yang ringan.',
          'Membeli kopi dan cangkir.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan setelah mencari hadiah untuk ayah (父へのプレゼントを探すために), 「軽い日本茶のセットが一番いいと思ってそれを買いました」(saya pikir set teh Jepang yang ringan paling bagus lalu membelinya).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'わたしは初めてこの地下街へ行ったので、道に迷いました。',
          '夕方五時を過ぎてから、地下街はすいて静かになりました。',
          'わたしは買い物のあと、喫茶店で休んでから急いで帰りました。',
          '雨がやんだので、外を歩いて帰りました。',
        ],
        optionsId: [
          'Saya tersesat karena baru pertama kali pergi ke mal bawah tanah ini.',
          'Setelah lewat pukul lima sore, mal bawah tanah menjadi sepi dan tenang.',
          'Setelah berbelanja, saya beristirahat di kafe lalu bergegas pulang.',
          'Karena hujan berhenti, saya berjalan kaki di luar untuk pulang.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyatakan setelah berbelanja barang terasa berat sehingga saya istirahat 30 menit di kafe, lalu bergegas menuju gerbang tiket sebelum kereta semakin penuh. Pilihan lain salah karena pernah datang sekali sebelumnya, dan jam 5 sore justru semakin ramai.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Berolahraga dan Beristirahat di Pusat Kebugaran',
    titleJp: 'スポーツジムでの一週間',
    paragraphs: [
      {
        jp: '三か月まえから、わたしは会社の近くにあるスポーツジムに通い始めました。毎日パソコンの前で座って仕事をしているので、少し運動しなければならないと思ったからです。そのジムはビルの四階と五階にあって、夜十時まで開いています。四階には走る機械や自転車の機械が並んでいて、五階には広いプールとシャワールームがあります。わたしは火曜日と木曜日の仕事帰りと、土曜日の朝にジムへ行くようにしています。',
        id: 'Sejak tiga bulan lalu, saya mulai rutin pergi ke pusat kebugaran di dekat perusahaan. Itu karena setiap hari saya bekerja duduk di depan komputer sehingga saya pikir harus sedikit berolahraga. Pusat kebugaran itu berada di lantai empat dan lima sebuah gedung, dan buka sampai pukul sepuluh malam. Di lantai empat berjajar mesin lari dan mesin sepeda, sedangkan di lantai lima ada kolam renang luas dan ruang mandi. Saya membiasakan pergi ke gym sepulang kerja pada hari Selasa dan Kamis, serta pada Sabtu pagi.',
      },
      {
        jp: 'ジムを使うときには、いくつか守らなければならないルールがあります。まず、外ではく靴のままで運動してはいけませんから、いつも部屋用の運動靴を持って行きます。それから、機械を使ったあとで、次の人のためにタオルで汗をふかなければなりません。五階のプールへ入るときは、水着と帽子が必ず必要です。最初は少し面倒だと思いましたが、みんなルールを守っているので、館内はいつもとてもきれいです。',
        id: 'Saat menggunakan pusat kebugaran, ada beberapa aturan yang harus dipatuhi. Pertama, karena tidak boleh berolahraga sambil memakai sepatu luar, saya selalu membawa sepatu olahraga khusus dalam ruangan. Kemudian, setelah menggunakan mesin, kita harus mengelap keringat dengan handuk demi orang berikutnya. Saat masuk ke kolam renang di lantai lima, baju renang dan topi renang pasti diperlukan. Awalnya saya pikir sedikit merepotkan, tetapi karena semua orang mematuhi aturan, bagian dalam gedung selalu sangat bersih.',
      },
      {
        jp: '平日の夜は会社員が多いので、走る機械を使うのに十分くらい待つことがあります。けれど、土曜日の朝九時ごろは人が少なくて、好きな機械をすぐに使えるのでとても気持ちがいいです。わたしは土曜日に三十分走ったり、プールでゆっくり泳いだりします。運動のあとで温かいシャワーをあびて、ロビーで冷たい水を飲む時間が一番好きです。ジムに通い始めてから、前よりよく眠れるようになって元気になりました。',
        id: 'Karena pada malam hari kerja banyak pekerja kantoran, kadang-kadang harus menunggu sekitar sepuluh menit untuk memakai mesin lari. Akan tetapi, sekitar pukul sembilan Sabtu pagi orangnya sedikit dan bisa langsung memakai mesin yang disukai sehingga terasa sangat nyaman. Pada hari Sabtu saya berlari tiga puluh menit, berenang santai di kolam renang, dan sebagainya. Setelah berolahraga, waktu mandi air hangat dan minum air dingin di lobi adalah saat yang paling saya sukai. Sejak mulai rutin ke gym, saya jadi bisa tidur lebih nyenyak daripada sebelumnya dan menjadi lebih bugar.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは一週間に何回ジムへ行きますか。',
        questionId: 'Berapa kali dalam seminggu saya pergi ke pusat kebugaran?',
        options: [
          '一回です。',
          '二回です。',
          '三回です。',
          '毎日です。',
        ],
        optionsId: [
          'Satu kali.',
          'Dua kali.',
          'Tiga kali.',
          'Setiap hari.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「火曜日と木曜日の仕事帰りと、土曜日の朝にジムへ行くようにしています」(Selasa, Kamis, dan Sabtu), jadi total tiga kali dalam seminggu.',
      },
      {
        questionJp: 'どうして土曜日の朝のジムは気持ちがいいですか。',
        questionId: 'Mengapa pusat kebugaran pada Sabtu pagi terasa nyaman?',
        options: [
          '土曜日の朝は料金が無料だからです。',
          '人が少なくて、好きな機械をすぐに使えるからです。',
          '会社の友達がたくさん来て一緒に話せるからです。',
          '土曜日の朝だけプールが開いているからです。',
        ],
        optionsId: [
          'Karena pada Sabtu pagi biayanya gratis.',
          'Karena orangnya sedikit dan bisa langsung memakai mesin yang disukai.',
          'Karena banyak teman kantor datang dan bisa mengobrol bersama.',
          'Karena kolam renang hanya buka pada Sabtu pagi.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan 「土曜日の朝九時ごろは人が少なくて、好きな機械をすぐに使えるのでとても気持ちがいいです」(Sekitar jam 9 Sabtu pagi orangnya sedikit dan bisa langsung memakai mesin yang disukai).',
      },
      {
        questionJp: 'ジムのルールや施設について、正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang aturan dan fasilitas pusat kebugaran?',
        options: [
          '四階に広いプールとシャワールームがあります。',
          '外ではく靴のまま走る機械を使ってもいいです。',
          '機械を使ったあとで、タオルで汗をふかなければなりません。',
          'プールへ入るとき、帽子はなくてもかまいません。',
        ],
        optionsId: [
          'Di lantai empat ada kolam renang luas dan ruang mandi.',
          'Boleh memakai mesin lari dengan sepatu luar.',
          'Setelah menggunakan mesin, harus mengelap keringat dengan handuk.',
          'Saat masuk ke kolam renang, tidak masalah jika tidak memakai topi.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan 「機械を使ったあとで、次の人のためにタオルで汗をふかなければなりません」(Setelah memakai mesin, harus mengelap keringat dengan handuk demi orang berikutnya). Pilihan lain salah (kolam di lantai 5, sepatu luar dilarang, topi renang wajib).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Berwisata ke Kastil Tua dan Taman Jepang',
    titleJp: '古いお城と日本庭園の見学',
    paragraphs: [
      {
        jp: 'きのうの日曜日、わたしはホストファミリーと一緒に有名な古いお城を見に行きました。そのお城は小高い山の上に建っていて、駅のホームからも白い壁がよく見えました。駅からバスで十五分くらい乗ってから、坂道を十分ほど歩かなければなりませんでした。少し疲れましたが、入り口の近くに大きい桜の木がたくさん並んでいてとてもきれいでした。ホストマザーは「春になるともっと素晴らしいですよ」と教えてくれました。',
        id: 'Hari Minggu kemarin, saya pergi melihat kastil tua yang terkenal bersama keluarga angkat saya. Kastil itu berdiri di atas bukit kecil, dan dinding putihnya terlihat jelas bahkan dari peron stasiun. Setelah naik bus sekitar lima belas menit dari stasiun, kami harus berjalan kaki di jalan menanjak sekitar sepuluh menit. Meskipun sedikit lelah, di dekat pintu masuk berjajar banyak pohon sakura besar dan sangat indah. Ibu angkat saya memberi tahu, "Kalau musim semi tiba, akan jauh lebih menakjubkan."',
      },
      {
        jp: 'お城の建物は四百年くらいまえに建てられたそうです。中へ入るまえに、玄関で靴をぬいでビニール袋に入れなければなりません。木の階段はとても急でしたが、手すりにつかまりながら一番上の六階まで登りました。六階の窓からは町全体や遠くの海まで見えて、涼しい風が吹いていました。わたしたちは景色を眺めながら、記念の写真を何枚も撮りました。',
        id: 'Katanya bangunan kastil itu dibangun sekitar empat ratus tahun yang lalu. Sebelum masuk ke dalam, di pintu masuk kami harus melepas sepatu dan memasukkannya ke dalam kantong plastik. Tangga kayunya sangat curam, tetapi sambil berpegangan pada pegangan tangga kami naik sampai lantai enam yang paling atas. Dari jendela lantai enam terlihat seluruh kota hingga laut di kejauhan, dan angin sejuk berembus. Sambil memandangi pemandangan, kami mengambil beberapa lembar foto kenang-kenangan.',
      },
      {
        jp: 'お城を出たあとで、すぐ隣にある日本庭園へ入りました。庭園の真ん中には大きい池があって、赤や白の魚が静かに泳いでいました。池のそばの小さいお茶屋で、ホストファザーがわたしに抹茶と和菓子を買ってくれました。和菓子は甘くて、少し苦い抹茶ととてもよく合いました。静かな庭を見ながらお茶を飲んだのは初めてだったので、心がとても落ち着きました。',
        id: 'Setelah keluar dari kastil, kami masuk ke taman Jepang yang berada tepat di sebelahnya. Di tengah taman ada kolam besar, dan ikan merah serta putih berenang dengan tenang. Di kedai teh kecil di tepi kolam, ayah angkat membelikan saya matcha dan kue tradisional Jepang. Kue tradisionalnya manis dan sangat cocok dengan matcha yang sedikit pahit. Karena ini pertama kalinya saya minum teh sambil melihat taman yang tenang, hati saya terasa sangat damai.',
      },
      {
        jp: '帰り道に、お城の前のお土産屋で国の友達へのプレゼントを選びました。お城の絵がついたキーホルダーと小さい扇子を買いました。家へ帰ったのは夕方五時ごろでしたが、一日中いろいろなものを見て大満足でした。今まで日本のいろいろな場所へ行きましたが、このお城と庭園が一番印象に残りました。来年の春、桜が咲くころにもう一度ぜひ来たいと思っています。',
        id: 'Dalam perjalanan pulang, saya memilih hadiah untuk teman di negara asal di toko oleh-oleh di depan kastil. Saya membeli gantungan kunci bergambar kastil dan kipas lipat kecil. Kami tiba kembali di rumah sekitar pukul lima sore, tetapi saya sangat puas karena melihat berbagai hal sepanjang hari. Sejauh ini saya sudah pergi ke berbagai tempat di Jepang, tetapi kastil dan taman ini yang paling berkesan. Musim semi tahun depan, saat sakura mekar, saya sungguh ingin datang sekali lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'お城の中へ入るとき、何をしなければなりませんか。',
        questionId: 'Apa yang harus dilakukan saat masuk ke dalam kastil?',
        options: [
          '入り口でカメラをあずけなければなりません。',
          '靴をぬいでビニール袋に入れなければなりません。',
          '六階までエレベーターに乗らなければなりません。',
          'お茶屋で切符を買わなければなりません。',
        ],
        optionsId: [
          'Harus menitipkan kamera di pintu masuk.',
          'Harus melepas sepatu dan memasukkannya ke kantong plastik.',
          'Harus naik lift sampai lantai enam.',
          'Harus membeli tiket di kedai teh.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyebutkan 「中へ入るまえに、玄関で靴をぬいでビニール袋に入れなければなりません」(Sebelum masuk ke dalam, di pintu masuk harus melepas sepatu dan memasukkannya ke kantong plastik).',
      },
      {
        questionJp: 'わたしはどうして来年の春にもう一度来たいと思っていますか。',
        questionId: 'Mengapa saya ingin datang sekali lagi pada musim semi tahun depan?',
        options: [
          '春になると入場料が安くなるからです。',
          'きょうは雨が降って景色が見えなかったからです。',
          '桜が咲くころにもっときれいな景色を見たいからです。',
          'きょうは時間がなくて日本庭園に入れなかったからです。',
        ],
        optionsId: [
          'Karena saat musim semi tiket masuknya menjadi murah.',
          'Karena hari ini hujan sehingga pemandangannya tidak terlihat.',
          'Karena ingin melihat pemandangan yang lebih indah saat sakura mekar.',
          'Karena hari ini tidak sempat masuk ke taman Jepang.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama ibu angkat berkata 「春になるともっと素晴らしいですよ」 dan paragraf keempat menyebutkan 「来年の春、桜が咲くころにもう一度ぜひ来たいと思っています」(ingin datang lagi saat sakura mekar musim semi depan).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'お城は駅から歩いてすぐの平らな場所にあります。',
          'ホストファザーがわたしに抹茶と和菓子を買ってくれました。',
          'お城の一番上の階では写真を撮ってはいけません。',
          'わたしは日本庭園でお土産に扇子を買いました。',
        ],
        optionsId: [
          'Kastil berada di tempat datar yang sangat dekat berjalan kaki dari stasiun.',
          'Ayah angkat membelikan saya matcha dan kue tradisional Jepang.',
          'Di lantai paling atas kastil tidak boleh mengambil foto.',
          'Saya membeli kipas lipat sebagai oleh-oleh di taman Jepang.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan 「池のそばの小さいお茶屋で、ホストファザーがわたしに抹茶と和菓子を買ってくれました」(Di kedai teh dekat kolam, ayah angkat membelikan saya matcha dan kue tradisional). Pilihan lain salah.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Belajar Memasak di Pusat Budaya Kota',
    titleJp: '文化センターの料理教室',
    paragraphs: [
      {
        jp: 'きょうの午前中、わたしは町の文化センターで開かれた日本料理の教室に参加しました。文化センターは図書館の向かい側にあって、一階にロビー、二階に音楽室、三階に料理室があります。この教室は月に二回開かれますが、参加するまえに一週間前までに申し込まなければなりません。参加費は材料のお金も入って五百円だけなので、留学生にもとても人気があります。わたしも友達のユリさんに教えてもらって、初めて申し込んでみました。',
        id: 'Pagi hari ini, saya mengikuti kelas memasak masakan Jepang yang diadakan di pusat budaya kota. Pusat budaya berada di seberang perpustakaan, di lantai satu ada lobi, lantai dua ada ruang musik, dan lantai tiga ada ruang memasak. Kelas ini diadakan dua kali sebulan, tetapi sebelum ikut kita harus mendaftar paling lambat satu minggu sebelumnya. Karena biaya partisipasinya hanya lima ratus yen termasuk uang bahan, kelas ini sangat populer juga di kalangan mahasiswa asing. Saya pun diberi tahu teman saya, Yuri, lalu mencoba mendaftar untuk pertama kalinya.',
      },
      {
        jp: '朝十時に三階の料理室へ行くと、大きい調理台が六つ並んでいました。きょうの参加者は全部で十八人で、三人ずつのグループに分かれました。わたしのグループには親切な日本のおばあさんと、ベトナムから来た留学生がいました。先生の説明を聞きながら、みんなで巻き寿司とみそ汁を作りました。最初は海苔を巻くのが難しかったけれど、おばあさんがていねいに手伝ってくれたので上手にできました。',
        id: 'Ketika saya pergi ke ruang memasak lantai tiga pada pukul sepuluh pagi, ada enam meja masak besar yang berjajar. Peserta hari ini seluruhnya delapan belas orang, dan dibagi menjadi kelompok masing-masing tiga orang. Di kelompok saya ada seorang nenek Jepang yang ramah dan seorang mahasiswa asing dari Vietnam. Sambil mendengarkan penjelasan guru, kami semua membuat sushi gulung dan sup miso. Awalnya menggulung rumput laut itu sulit, tetapi karena nenek membantu dengan telaten, saya bisa membuatnya dengan baik.',
      },
      {
        jp: '十二時ごろに料理が完成して、みんなでテーブルを囲んで一緒に食べました。自分たちで作った巻き寿司は店のものより温かくて、とても美味しかったです。食事のあとで、使ったお皿やなべを洗ったり、テーブルをふいたりしてきれいに片づけなければなりません。片づけが終わってから、おばあさんがわたしたちに自分の家で作った小さいお菓子をくれました。料理を習いながら町のいろいろな人と友達になれたので、来月もまた参加したいと思っています。',
        id: 'Sekitar pukul dua belas masakan selesai, lalu kami semua duduk mengelilingi meja dan makan bersama. Sushi gulung yang kami buat sendiri lebih hangat daripada buatan toko dan sangat enak. Setelah makan, kami harus membersihkan dengan rapi seperti mencuci piring dan panci yang dipakai serta mengelap meja. Setelah selesai membereskan, nenek memberi kami camilan kecil buatan rumahnya sendiri. Karena bisa berteman dengan berbagai orang di kota sambil belajar memasak, saya berencana ikut lagi bulan depan.',
      },
    ],
    questions: [
      {
        questionJp: 'この料理教室に参加したいとき、いつまでに申し込まなければなりませんか。',
        questionId: 'Jika ingin mengikuti kelas memasak ini, paling lambat kapan harus mendaftar?',
        options: [
          '当日の朝十時までです。',
          '三日前までです。',
          '一週間前までです。',
          '一か月前までです。',
        ],
        optionsId: [
          'Sampai pukul sepuluh pagi di hari H.',
          'Sampai tiga hari sebelumnya.',
          'Sampai satu minggu sebelumnya.',
          'Sampai satu bulan sebelumnya.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「参加するまえに一週間前までに申し込まなければなりません」(Sebelum berpartisipasi harus mendaftar paling lambat satu minggu sebelumnya).',
      },
      {
        questionJp: 'きょうの料理教室について、正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang kelas memasak hari ini?',
        options: [
          '料理室は文化センターの二階にあります。',
          '参加費のほかに、材料のお金を払わなければなりません。',
          'わたしは三人ずつのグループで巻き寿司とみそ汁を作りました。',
          'わたしは前にもこの料理教室に参加したことがあります。',
        ],
        optionsId: [
          'Ruang memasak berada di lantai dua pusat budaya.',
          'Selain biaya partisipasi, harus membayar uang bahan.',
          'Saya membuat sushi gulung dan sup miso dalam kelompok bertiga.',
          'Saya sudah pernah mengikuti kelas memasak ini sebelumnya.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan 「三人ずつのグループに分かれました」「みんなで巻き寿司とみそ汁を作りました」(Dibagi kelompok 3 orang dan membuat sushi gulung serta sup miso). Pilihan lain salah (ruang masak di lantai 3, 500 yen sudah termasuk bahan, baru pertama kali).',
      },
      {
        questionJp: '食事のあとで、おばあさんはわたしたちに何をくれましたか。',
        questionId: 'Setelah makan, apa yang nenek berikan kepada kami?',
        options: [
          '自分の家で作った小さいお菓子をくれました。',
          '料理の本をくれました。',
          '新しい海苔とみそをくれました。',
          '文化センターの地図をくれました。',
        ],
        optionsId: [
          'Memberikan camilan kecil buatan rumahnya sendiri.',
          'Memberikan buku masakan.',
          'Memberikan rumput laut dan miso baru.',
          'Memberikan peta pusat budaya.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan 「片づけが終わってから、おばあさんがわたしたちに自分の家で作った小さいお菓子をくれました」(Setelah selesai membereskan, nenek memberi kami camilan kecil buatan rumahnya sendiri).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Menunggu Kereta Shinkansen di Stasiun Besar',
    titleJp: '大きい駅で新幹線を待つ時間',
    paragraphs: [
      {
        jp: 'きょうは仕事で大阪へ行くので、朝八時に大きい駅に着きました。乗る予定の新幹線は九時十分に出発します。切符を買うのに時間がかかるかもしれないので、一時間以上まえに駅へ来ることにしました。けれど、窓口は思ったよりすいていて、十分くらいで切符を買うことができました。まだ一時間くらい時間があったので、駅の中を少し歩いてみることにしました。',
        id: 'Hari ini karena pergi ke Osaka untuk urusan pekerjaan, saya tiba di stasiun besar pada pukul delapan pagi. Kereta shinkansen yang rencananya saya naiki berangkat pukul sembilan lewat sepuluh menit. Karena mungkin butuh waktu untuk membeli tiket, saya memutuskan datang ke stasiun lebih dari satu jam sebelumnya. Akan tetapi, loket lebih sepi daripada yang saya kira, dan saya bisa membeli tiket dalam waktu sekitar sepuluh menit. Karena masih ada waktu sekitar satu jam, saya memutuskan berjalan-jalan sebentar di dalam stasiun.',
      },
      {
        jp: 'スーツケースが重かったので、まず改札の近くにあるコインロッカーを探しました。けれど、大きいロッカーは全部使われていて、小さいロッカーしかあいていませんでした。仕方なく、わたしは荷物を引きながら駅の中の本屋と弁当屋へ行きました。新幹線の中で読む雑誌を一冊買って、それからおいしそうな鶏肉の弁当とお茶も買いました。駅の弁当は少し高いけれど、旅行の気分が味わえるのでいつも買ってしまいます。',
        id: 'Karena koper terasa berat, pertama-tama saya mencari loker koin di dekat gerbang tiket. Akan tetapi, semua loker besar sedang dipakai, dan hanya loker kecil yang kosong. Mau tidak mau, sambil menarik barang bawaan saya pergi ke toko buku dan toko bento di dalam stasiun. Saya membeli satu majalah untuk dibaca di dalam shinkansen, lalu juga membeli bento daging ayam yang terlihat lezat dan teh. Bento stasiun agak mahal, tetapi karena bisa merasakan suasana perjalanan, saya selalu membelinya.',
      },
      {
        jp: '八時四十分ごろ、わたしは新幹線専用の改札を通って中へ入りました。ホームへ上がるまえに、二階にある広い待合室で少し休むことにしました。待合室にはたくさんのイスとテーブルがあって、パソコンで仕事をしている人や新聞を読んでいる人がいました。ここでは静かにしなければなりませんから、電話をかけたい人は外のコーナーへ行かなければなりません。わたしもスマホの音を消してから、少しメールをチェックしました。',
        id: 'Sekitar pukul delapan lewat empat puluh menit, saya melewati gerbang tiket khusus shinkansen dan masuk ke dalam. Sebelum naik ke peron, saya memutuskan istirahat sebentar di ruang tunggu luas yang ada di lantai dua. Di ruang tunggu ada banyak kursi dan meja, dan ada orang yang bekerja dengan komputer serta orang yang membaca koran. Karena di sini harus tenang, orang yang ingin menelepon harus pergi ke pojok di luar. Saya juga mematikan suara ponsel terlebih dahulu, lalu memeriksa email sebentar.',
      },
      {
        jp: '九時五分前に待合室を出て、十六番線のホームへ上がりました。ホームは思ったより広くて、もうたくさんの乗客が列を作って並んでいました。わたしの席は八号車の窓側なので、床の数字を見ながら正しい場所で待ちました。まもなく白い新幹線が静かにホームへ入ってきました。準備が全部うまくいったので、気持ちよく大阪へ出発できそうです。',
        id: 'Lima menit sebelum pukul sembilan saya keluar dari ruang tunggu dan naik ke peron jalur enam belas. Peronnya lebih luas daripada yang saya kira, dan sudah banyak penumpang yang berbaris membentuk antrean. Karena kursi saya di sisi jendela gerbong delapan, saya menunggu di tempat yang benar sambil melihat angka di lantai. Tidak lama kemudian shinkansen putih masuk ke peron dengan tenang. Karena semua persiapan berjalan lancar, sepertinya saya bisa berangkat ke Osaka dengan perasaan nyaman.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして荷物を引きながら駅の中で買い物をしましたか。',
        questionId: 'Mengapa saya berbelanja di dalam stasiun sambil menarik barang bawaan?',
        options: [
          'コインロッカーのお金が足りなかったからです。',
          '大きいコインロッカーが全部使われていたからです。',
          'コインロッカーの場所が見つからなかったからです。',
          'スーツケースがとても軽かったからです。',
        ],
        optionsId: [
          'Karena uang untuk loker koin tidak cukup.',
          'Karena semua loker koin besar sedang dipakai.',
          'Karena lokasi loker koin tidak ditemukan.',
          'Karena kopernya sangat ringan.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyebutkan 「大きいロッカーは全部使われていて、小さいロッカーしかあいていませんでした。仕方なく、わたしは荷物を引きながら駅の中の本屋と弁当屋へ行きました」(Semua loker besar sedang dipakai sehingga mau tidak mau menarik barang sambil berbelanja).',
      },
      {
        questionJp: 'わたしは待合室にどのくらいいましたか。',
        questionId: 'Kira-kira berapa lama saya berada di ruang tunggu?',
        options: [
          '十分くらいです。',
          '十五分くらいです。',
          '三十分くらいです。',
          '一時間くらいです。',
        ],
        optionsId: [
          'Sekitar sepuluh menit.',
          'Sekitar lima belas menit.',
          'Sekitar tiga puluh menit.',
          'Sekitar satu jam.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyebutkan masuk gerbang tiket sekitar pukul 8:40 (八時四十分ごろ) lalu ke ruang tunggu, dan paragraf keempat menyebutkan keluar ruang tunggu 5 menit sebelum pukul 9 (九時五分前に = 8:55), jadi sekitar 15 menit.',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '待合室の中でなら、電話をかけてもかまいません。',
          '切符を買うのに一時間以上かかりました。',
          'わたしは駅の中で雑誌と弁当とお茶を買いました。',
          '新幹線は九時ちょうどに出発する予定です。',
        ],
        optionsId: [
          'Jika di dalam ruang tunggu, tidak masalah menelepon.',
          'Membutuhkan lebih dari satu jam untuk membeli tiket.',
          'Saya membeli majalah, bento, dan teh di dalam stasiun.',
          'Shinkansen dijadwalkan berangkat tepat pukul sembilan.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan 「雑誌を一冊買って、それからおいしそうな鶏肉の弁当とお茶も買いました」(Membeli majalah, bento ayam, dan teh). Pilihan lain salah (menelepon harus di luar, beli tiket 10 menit, berangkat 9:10).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Berkunjung ke Klinik Gigi di Dekat Kampus',
    titleJp: '大学の近くの歯医者',
    paragraphs: [
      {
        jp: '三日まえから冷たい水を飲むと右の奥歯が少し痛むので、きのう大学の近くの歯医者へ行きました。その歯医者は大学の正門から歩いて三分のビルの二階にあります。日本の歯医者へ行くのは初めてだったので、行くまえに少し緊張していました。先輩に聞いたところ、この歯医者は予約しなければなりませんから、前の日に電話で午後三時の予約をとりました。念のため、保険証と学生証を忘れずにかばんに入れて出かけました。',
        id: 'Sejak tiga hari lalu gigi geraham kanan saya sedikit sakit saat minum air dingin, jadi kemarin saya pergi ke klinik gigi di dekat universitas. Klinik gigi itu berada di lantai dua gedung yang berjarak tiga menit berjalan kaki dari gerbang utama universitas. Karena ini pertama kalinya pergi ke klinik gigi di Jepang, saya sedikit gugup sebelum pergi. Menurut keterangan senior, klinik gigi ini harus reservasi dulu, jadi sehari sebelumnya saya menelepon untuk membuat janji pukul tiga sore. Untuk berjaga-jaga, saya berangkat dengan tidak lupa memasukkan kartu asuransi dan kartu mahasiswa ke dalam tas.',
      },
      {
        jp: '二階へ上がってドアを開けると、白くてとても明るい待合室がありました。受付の人に名前と予約の時間を伝えて、保険証を渡しました。壁の棚には雑誌や漫画がたくさん並んでいて、静かな音楽も流れていました。わたしが雑誌を読みながら待っていると、十分ほどで名前を呼ばれました。診察室には大きいイスが三つあって、窓から大学の庭の緑が見えて少し安心しました。',
        id: 'Ketika naik ke lantai dua dan membuka pintu, ada ruang tunggu berwarna putih yang sangat terang. Saya menyampaikan nama dan jam reservasi kepada petugas resepsionis lalu menyerahkan kartu asuransi. Di rak dinding berjajar banyak majalah dan komik, dan musik yang tenang juga diputar. Ketika saya menunggu sambil membaca majalah, sekitar sepuluh menit kemudian nama saya dipanggil. Di ruang periksa ada tiga kursi besar, dan dari jendela terlihat pepohonan hijau halaman universitas sehingga saya sedikit lega.',
      },
      {
        jp: 'お医者さんが歯の写真を撮って調べてくれたところ、小さい虫歯が一つ見つかりました。すぐに治療してもらいましたが、思っていたより全然痛くありませんでした。お医者さんは「きょうの夜、かたい食べ物を食べてはいけません。一時間くらいは食事をしないでください」と言いました。まだ一回で全部は終わらないので、来週の木曜日にもう一度来なければなりません。受付で次の予約をとってお金を払ったあと、薬は出なかったのでそのまま寮へ帰りました。',
        id: 'Ketika dokter mengambil foto gigi dan memeriksanya, ditemukan satu gigi berlubang kecil. Saya langsung diobati, dan ternyata sama sekali tidak sesakit yang saya kira. Dokter berkata, "Malam ini tidak boleh makan makanan keras. Jangan makan selama sekitar satu jam." Karena belum selesai semua dalam satu kali kunjungan, saya harus datang sekali lagi pada hari Kamis minggu depan. Setelah membuat janji berikutnya dan membayar di resepsionis, karena tidak diberi obat, saya langsung pulang ke asrama.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは歯医者へ行く前の日に何をしましたか。',
        questionId: 'Apa yang saya lakukan sehari sebelum pergi ke klinik gigi?',
        options: [
          '大学の前で歯医者の場所を探しました。',
          '電話で午後三時の予約をとりました。',
          '薬屋で歯の痛みの薬を買いました。',
          '先輩と一緒に歯医者の受付へ行きました。',
        ],
        optionsId: [
          'Mencari lokasi klinik gigi di depan universitas.',
          'Membuat reservasi pukul tiga sore lewat telepon.',
          'Membeli obat sakit gigi di apotek.',
          'Pergi ke resepsionis klinik gigi bersama senior.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan 「前の日に電話で午後三時の予約をとりました」(Sehari sebelumnya saya menelepon untuk membuat janji pukul tiga sore).',
      },
      {
        questionJp: 'お医者さんはわたしに何をしてはいけないと言いましたか。',
        questionId: 'Apa yang dikatakan dokter tidak boleh saya lakukan?',
        options: [
          'きょうの夜、歯をみがいてはいけません。',
          'あしたの朝、冷たい水を飲んではいけません。',
          'きょうの夜、かたい食べ物を食べてはいけません。',
          '来週の木曜日まで運動してはいけません。',
        ],
        optionsId: [
          'Malam ini tidak boleh menggosok gigi.',
          'Besok pagi tidak boleh minum air dingin.',
          'Malam ini tidak boleh makan makanan keras.',
          'Tidak boleh berolahraga sampai hari Kamis minggu depan.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyatakan 「きょうの夜、かたい食べ物を食べてはいけません」(Malam ini tidak boleh makan makanan keras).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '治療はとても痛くて、薬をもらって帰りました。',
          'きのうの治療で虫歯は全部治りました。',
          '来週の木曜日にもう一度歯医者へ行かなければなりません。',
          '歯医者は大学の正門のすぐ隣の一階にあります。',
        ],
        optionsId: [
          'Perawatannya sangat sakit, lalu pulang setelah diberi obat.',
          'Gigi berlubang sembuh seluruhnya dengan perawatan kemarin.',
          'Pada hari Kamis minggu depan harus pergi ke klinik gigi sekali lagi.',
          'Klinik gigi berada di lantai satu tepat di sebelah gerbang utama universitas.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyatakan 「まだ一回で全部は終わらないので、来週の木曜日にもう一度来なければなりません」(Karena belum selesai dalam satu kali, harus datang lagi Kamis minggu depan). Pilihan lain salah (tidak sakit, tanpa obat, di lantai 2).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Menghabiskan Hari Hujan di Pusat Perbelanjaan Pinggir Kota',
    titleJp: '雨の日のショッピングモール',
    paragraphs: [
      {
        jp: 'きのうの日曜日は朝から雨だったので、友達のアリさんと町のはずれにある大きいショッピングモールへ行きました。本当は公園でサイクリングをする予定でしたが、雨が降ると外で遊べないからです。そのショッピングモールへは、駅の西口から二十分おきに出る無料のバスで行くことができます。わたしたちは朝十時のバスに乗って、十五分くらいでモールの入り口に着きました。雨の日だったせいか、家族連れや若い人たちでいつもよりずっと混んでいました。',
        id: 'Karena hari Minggu kemarin hujan sejak pagi, saya pergi bersama teman saya, Ari, ke pusat perbelanjaan besar di pinggir kota. Sebenarnya kami berencana bersepeda di taman, tetapi kalau hujan tidak bisa bermain di luar. Ke pusat perbelanjaan itu kita bisa pergi naik bus gratis yang berangkat setiap dua puluh menit dari pintu barat stasiun. Kami naik bus pukul sepuluh pagi dan tiba di pintu masuk mal dalam waktu sekitar lima belas menit. Mungkin karena hari hujan, tempat itu jauh lebih ramai daripada biasanya oleh keluarga dan anak muda.',
      },
      {
        jp: 'モールの建物は三階建てで、町の中心にあるデパートよりずっと広いです。一階には大きいスーパーや服の店があって、二階には本屋や雑貨屋が並んでいます。三階には映画館と広いフードコート、それにゲームセンターもあります。わたしたちはまず三階へ上がって、十二時から始まる日本のアニメ映画の切符を買いました。映画が始まるまで一時間以上あったので、二階で本を見たり、安い服を探したりしました。',
        id: 'Bangunan mal itu berlantai tiga dan jauh lebih luas daripada department store di pusat kota. Di lantai satu ada supermarket besar dan toko baju, sedangkan di lantai dua berjajar toko buku dan toko pernak-pernik. Di lantai tiga ada bioskop, pujasera luas, dan juga pusat permainan. Pertama-tama kami naik ke lantai tiga dan membeli tiket film anime Jepang yang dimulai pukul dua belas. Karena masih ada lebih dari satu jam sebelum film mulai, kami melihat-lihat buku dan mencari baju murah di lantai dua.',
      },
      {
        jp: '映画はとても感動的で、二時間があっという間に過ぎました。二時過ぎに映画館を出てから、すぐ近くのフードコートで遅い昼ご飯を食べました。フードコートにはラーメンやうどん、ハンバーガーなどいろいろな店があって、好きなものを選べます。わたしはラーメンを食べて、アリさんは大きいカレーライスを食べました。少し混んでいましたが、窓の近くの席が空いていたのでゆっくり休めました。',
        id: 'Filmnya sangat menyentuh, dan dua jam berlalu begitu cepat. Setelah keluar dari bioskop lewat pukul dua, kami makan siang agak terlambat di pujasera di dekat situ. Di pujasera ada berbagai toko seperti ramen, udon, dan hamburger, sehingga bisa memilih apa yang disukai. Saya makan ramen, dan Ari makan nasi kari porsi besar. Meskipun agak ramai, karena kursi di dekat jendela kosong, kami bisa beristirahat dengan santai.',
      },
      {
        jp: '昼ご飯のあとで、一階のスーパーで晩ご飯の野菜と果物を買いました。荷物をたくさん持っていたので、帰りは四時二十分の無料バスに乗って駅へ戻りました。外はまだ雨が降っていましたが、建物の中だけで一日中楽しく過ごせました。デパートより値段が安い店も多いので、学生にはショッピングモールのほうが便利だと思います。次また雨の日曜日に休みがあったら、もう一度アリさんと来たいです。',
        id: 'Setelah makan siang, saya membeli sayuran dan buah-buahan untuk makan malam di supermarket lantai satu. Karena membawa banyak barang, saat pulang kami naik bus gratis pukul empat lewat dua puluh menit untuk kembali ke stasiun. Di luar hujan masih turun, tetapi kami bisa menghabiskan sepanjang hari dengan menyenangkan hanya di dalam gedung. Karena banyak juga toko yang harganya lebih murah daripada department store, saya pikir bagi mahasiswa pusat perbelanjaan lebih praktis. Lain kali kalau libur pada hari Minggu yang hujan lagi, saya ingin datang sekali lagi bersama Ari.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしたちはどうしてショッピングモールへ行きましたか。',
        questionId: 'Mengapa kami pergi ke pusat perbelanjaan?',
        options: [
          '公園でサイクリングをしたあとで、買い物をするためです。',
          '雨で公園で遊べなくなったからです。',
          'アリさんが一階のスーパーでアルバイトをしているからです。',
          '町の中心のデパートが休みだったからです。',
        ],
        optionsId: [
          'Untuk berbelanja setelah bersepeda di taman.',
          'Karena hujan sehingga tidak bisa bermain di taman.',
          'Karena Ari bekerja paruh waktu di supermarket lantai satu.',
          'Karena department store di pusat kota tutup.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan 「本当は公園でサイクリングをする予定でしたが、雨が降ると外で遊べないからです」(Sebenarnya berencana bersepeda di taman, tetapi kalau hujan tidak bisa bermain di luar).',
      },
      {
        questionJp: '映画が始まるまえに、わたしたちは何をしましたか。',
        questionId: 'Sebelum film dimulai, apa yang kami lakukan?',
        options: [
          'フードコートでラーメンとカレーライスを食べました。',
          '一階のスーパーで野菜と果物を買いました。',
          '二階で本を見たり、安い服を探したりしました。',
          '三階のゲームセンターで一時間遊びました。',
        ],
        optionsId: [
          'Makan ramen dan nasi kari di pujasera.',
          'Membeli sayur dan buah di supermarket lantai satu.',
          'Melihat buku dan mencari baju murah di lantai dua.',
          'Bermain satu jam di pusat permainan lantai tiga.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan 「映画が始まるまで一時間以上あったので、二階で本を見たり、安い服を探したりしました」(Karena masih ada lebih dari satu jam sebelum film mulai, kami melihat-lihat buku dan mencari baju murah di lantai dua).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '駅の西口からモールまでのバスは無料です。',
          'モールは町の中心のデパートよりせまいです。',
          '帰るときには、雨はもうやんでいました。',
          'フードコートは一階の入り口の近くにあります。',
        ],
        optionsId: [
          'Bus dari pintu barat stasiun menuju mal itu gratis.',
          'Mal lebih sempit daripada department store di pusat kota.',
          'Saat pulang, hujan sudah berhenti.',
          'Pujasera berada di dekat pintu masuk lantai satu.',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyatakan 「駅の西口から二十分おきに出る無料のバスで行くことができます」(Bisa pergi naik bus gratis yang berangkat setiap 20 menit dari pintu barat stasiun). Pilihan lain salah (mal lebih luas, hujan masih turun saat pulang, pujasera di lantai 3).',
      },
    ],
    level: 'hard',
  },
];
