import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_PLACE_PART3: QuizReadingRaw[] = [
  {
    title: 'Berbelanja di Supermarket dan Minimarket',
    titleJp: 'スーパーとコンビニでの買い物',
    paragraphs: [
      {
        jp: 'わたしの家の近くに大きいスーパーと小さいコンビニがあります。スーパーは駅から歩いて三分くらいの所にあります。わたしは日曜日の午後にいつもスーパーで一週間分の食べ物を買います。スーパーの野菜や魚はとても安くて新鮮です。ときどき夜七時ごろに行くと、お弁当やパンがもっと安くなります。',
        id: 'Di dekat rumah saya ada supermarket besar dan minimarket kecil. Supermarket itu berada di tempat sekitar tiga menit berjalan kaki dari stasiun. Pada Minggu sore, saya selalu membeli makanan untuk satu minggu di supermarket. Sayuran dan ikan di supermarket sangat murah dan segar. Kadang-kadang kalau pergi sekitar jam tujuh malam, bento dan roti menjadi lebih murah.',
      },
      {
        jp: 'コンビニはわたしのアパートのすぐ前にあります。二十四時間あいていますから、朝早い時や夜おそい時にとても便利です。わたしは会社へ行く前に、よくコンビニでコーヒーとサンドイッチを買います。雨が急にふった時、コンビニで小さいかさを買ったこともあります。スーパーより少し高いですが、近いのでよく使います。',
        id: 'Minimarket berada tepat di depan apartemen saya. Karena buka dua puluh empat jam, sangat praktis saat pagi sekali atau larut malam. Sebelum pergi ke perusahaan, saya sering membeli kopi dan roti lapis di minimarket. Saat hujan turun tiba-tiba, saya juga pernah membeli payung kecil di minimarket. Meskipun sedikit lebih mahal daripada supermarket, karena dekat saya sering menggunakannya.',
      },
      {
        jp: 'きのうは仕事がおそく終わりましたから、スーパーはもうしまっていました。それで、コンビニへ行って温かいラーメンとサラダを買いました。家で一人でゆっくり食べました。とても美味しくて、疲れがとれました。近くにいろいろな店があって、本当に助かります。',
        id: 'Kemarin karena pekerjaan selesai terlambat, supermarket sudah tutup. Oleh karena itu, saya pergi ke minimarket dan membeli ramen hangat serta salad. Saya makan dengan santai sendirian di rumah. Rasanya sangat enak dan rasa lelah saya hilang. Karena ada berbagai toko di dekat sini, saya benar-benar terbantu.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはいつスーパーで一週間分の食べ物を買いますか。',
        questionId: 'Kapan saya membeli makanan untuk satu minggu di supermarket?',
        options: [
          '土曜日の朝です。',
          '日曜日の午後です。',
          '水曜日の夜です。',
          '毎日の夕方です。',
        ],
        optionsId: [
          'Sabtu pagi.',
          'Minggu sore.',
          'Rabu malam.',
          'Setiap sore.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「わたしは日曜日の午後にいつもスーパーで一週間分の食べ物を買います」(Pada Minggu sore saya selalu membeli makanan untuk satu minggu di supermarket).',
      },
      {
        questionJp: 'コンビニについて、正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang minimarket?',
        options: [
          '夜七時になるとしまります。',
          'スーパーより食べ物が安いです。',
          '二十四時間あいていて、アパートの前にあります。',
          '駅から歩いて二十分かかります。',
        ],
        optionsId: [
          'Tutup ketika pukul tujuh malam.',
          'Makanannya lebih murah daripada supermarket.',
          'Buka dua puluh empat jam dan berada di depan apartemen.',
          'Membutuhkan dua puluh menit berjalan kaki dari stasiun.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan 「コンビニはわたしのアパートのすぐ前にあります。二十四時間あいています」(Minimarket ada tepat di depan apartemen saya dan buka 24 jam).',
      },
      {
        questionJp: 'きのうの夜、わたしはどこで何を買いましたか。',
        questionId: 'Kemarin malam, di mana dan apa yang saya beli?',
        options: [
          'コンビニでラーメンとサラダを買いました。',
          'スーパーで野菜と魚を買いました。',
          'コンビニでコーヒーとサンドイッチを買いました。',
          'スーパーでお弁当とパンを買いました。',
        ],
        optionsId: [
          'Membeli ramen dan salad di minimarket.',
          'Membeli sayur dan ikan di supermarket.',
          'Membeli kopi dan roti lapis di minimarket.',
          'Membeli bento dan roti di supermarket.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan 「コンビニへ行って温かいラーメンとサラダを買いました」(Saya pergi ke minimarket dan membeli ramen hangat dan salad).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Hari Pertama Bekerja di Perusahaan Baru',
    titleJp: '新しい会社での一日目',
    paragraphs: [
      {
        jp: 'きょうから新しい会社で働き始めました。会社は東京の大きい駅の近くにあります。白い十階だてのとてもきれいな建物です。わたしの部屋は六階にあります。朝九時に会社の玄関へ着いて、少しきんちょうしました。',
        id: 'Mulai hari ini saya mulai bekerja di perusahaan baru. Perusahaan itu berada di dekat stasiun besar di Tokyo. Gedungnya sangat bersih, berwarna putih dan berlantai sepuluh. Ruangan saya berada di lantai enam. Saya tiba di pintu masuk perusahaan pada pukul sembilan pagi dan merasa sedikit gugup.',
      },
      {
        jp: '午前中に、会社の人に建物の中を案内してもらいました。一階に大きいロビーと喫茶店があります。三階には会議をする広い部屋がたくさんありました。十階には安い食堂があって、そこから町の景色がよく見えました。お手洗いや休む場所もきれいで、とてもいい会社だと思いました。',
        id: 'Pada pagi hari, saya dipandu berkeliling di dalam gedung oleh orang perusahaan. Di lantai satu ada lobi besar dan kafe. Di lantai tiga ada banyak ruangan luas untuk rapat. Di lantai sepuluh ada kantin yang murah, dan dari sana pemandangan kota terlihat jelas. Toilet dan tempat istirahatnya juga bersih, sehingga saya pikir ini perusahaan yang sangat bagus.',
      },
      {
        jp: '十二時に同じ部屋の人たちと十階の食堂で昼ご飯を食べました。わたしはカレーライスを食べました。みなさんとても親切で、いろいろなことを教えてくれました。午後からパソコンを使って仕事を少し練習しました。あしたから毎日この会社で頑張りたいです。',
        id: 'Pada pukul dua belas saya makan siang bersama orang-orang dari ruangan yang sama di kantin lantai sepuluh. Saya makan nasi kari. Semuanya sangat ramah dan mengajari saya berbagai hal. Mulai siang hari saya sedikit berlatih bekerja menggunakan komputer. Mulai besok saya ingin berusaha keras setiap hari di perusahaan ini.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしの働く部屋は何階にありますか。',
        questionId: 'Di lantai berapakah ruangan tempat saya bekerja?',
        options: [
          '一階にあります。',
          '三階にあります。',
          '六階にあります。',
          '十階にあります。',
        ],
        optionsId: [
          'Di lantai satu.',
          'Di lantai tiga.',
          'Di lantai enam.',
          'Di lantai sepuluh.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「わたしの部屋は六階にあります」(Ruangan saya berada di lantai enam).',
      },
      {
        questionJp: '十階には何がありますか。',
        questionId: 'Ada apa di lantai sepuluh?',
        options: [
          '大きいロビーと喫茶店があります。',
          '会議をする広い部屋があります。',
          '大きい図書館があります。',
          '安い食堂があります。',
        ],
        optionsId: [
          'Ada lobi besar dan kafe.',
          'Ada ruangan luas untuk rapat.',
          'Ada perpustakaan besar.',
          'Ada kantin yang murah.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menjelaskan 「十階には安い食堂があって、そこから町の景色がよく見えました」(Di lantai sepuluh ada kantin yang murah).',
      },
      {
        questionJp: 'わたしは午後に何をしましたか。',
        questionId: 'Apa yang saya lakukan pada siang/sore hari?',
        options: [
          'パソコンを使って仕事を少し練習しました。',
          '一階の喫茶店でコーヒーを飲みました。',
          '駅の近くで新しいかばんを買いました。',
          '一人で会社の建物を案内しました。',
        ],
        optionsId: [
          'Sedikit berlatih bekerja menggunakan komputer.',
          'Minum kopi di kafe lantai satu.',
          'Membeli tas baru di dekat stasiun.',
          'Memandu gedung perusahaan sendirian.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis 「午後からパソコンを使って仕事を少し練習しました」(Mulai siang hari saya sedikit berlatih bekerja menggunakan komputer).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Menjemput Keluarga di Bandara',
    titleJp: '空港へ家族をむかえに行く',
    paragraphs: [
      {
        jp: 'きのうの午後、わたしは空港へ両親をむかえに行きました。両親は外国から初めて日本へ遊びに来ました。家から空港まで電車で一時間くらいかかりました。空港はとても広くて、いろいろな国の人がたくさんいました。店やレストランもたくさんあって、小さい町のようでした。',
        id: 'Kemarin siang, saya pergi ke bandara untuk menjemput kedua orang tua saya. Orang tua saya datang berwisata ke Jepang dari luar negeri untuk pertama kalinya. Dari rumah ke bandara membutuhkan waktu sekitar satu jam dengan kereta. Bandara itu sangat luas dan ada banyak orang dari berbagai negara. Ada banyak toko dan restoran juga, sehingga terlihat seperti kota kecil.',
      },
      {
        jp: '飛行機は午後三時に着く予定でした。わたしは二時半に空港に着きましたから、喫茶店で少し休みました。コーヒーを飲みながら、大きい窓から飛行機を見ました。三時十五分ごろ、両親が重いスーツケースを持って出てきました。久しぶりに会えましたから、とてもうれしかったです。',
        id: 'Pesawat dijadwalkan tiba pada pukul tiga sore. Karena saya tiba di bandara pada pukul setengah tiga, saya beristirahat sebentar di kafe. Sambil minum kopi, saya melihat pesawat dari jendela besar. Sekitar pukul tiga lewat lima belas menit, orang tua saya keluar sambil membawa koper berat. Karena bisa bertemu setelah sekian lama, saya sangat senang.',
      },
      {
        jp: '空港からホテルまで大きいバスに乗って行きました。ホテルは駅の近くにあって、とてもきれいな場所です。荷物を部屋においてから、近くのレストランで一緒に晩ご飯を食べました。母は日本のてんぷらを美味しいと言って喜んでいました。あしたはみんなで京都のお寺や公園へ行くつもりです。',
        id: 'Dari bandara ke hotel kami pergi naik bus besar. Hotelnya berada di dekat stasiun dan merupakan tempat yang sangat bersih. Setelah meletakkan barang di kamar, kami makan malam bersama di restoran dekat situ. Ibu senang dan mengatakan bahwa tempura Jepang enak. Besok kami semua berencana pergi ke kuil dan taman di Kyoto.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは家から空港まで何で行きましたか。',
        questionId: 'Dengan apa saya pergi dari rumah ke bandara?',
        options: [
          'バスで行きました。',
          '電車で行きました。',
          'タクシーで行きました。',
          '自転車で行きました。',
        ],
        optionsId: [
          'Pergi naik bus.',
          'Pergi naik kereta.',
          'Pergi naik taksi.',
          'Pergi naik sepeda.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan 「家から空港まで電車で一時間くらいかかりました」(Dari rumah ke bandara membutuhkan waktu sekitar satu jam dengan kereta).',
      },
      {
        questionJp: '飛行機が着くまで、わたしは空港で何をしましたか。',
        questionId: 'Sampai pesawat tiba, apa yang saya lakukan di bandara?',
        options: [
          'レストランでてんぷらを食べました。',
          'お土産屋で大きいスーツケースを買いました。',
          '喫茶店でコーヒーを飲みながら飛行機を見ました。',
          'ホテルの部屋で少し寝ました。',
        ],
        optionsId: [
          'Makan tempura di restoran.',
          'Membeli koper besar di toko oleh-oleh.',
          'Melihat pesawat sambil minum kopi di kafe.',
          'Tidur sebentar di kamar hotel.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyatakan 「喫茶店で少し休みました。コーヒーを飲みながら、大きい窓から飛行機を見ました」(Saya istirahat sebentar di kafe, dan melihat pesawat dari jendela besar sambil minum kopi).',
      },
      {
        questionJp: '空港からホテルまで何で行きましたか。',
        questionId: 'Naik apa mereka pergi dari bandara ke hotel?',
        options: [
          '電車で行きました。',
          '歩いて行きました。',
          '友達の車で行きました。',
          '大きいバスで行きました。',
        ],
        optionsId: [
          'Pergi naik kereta.',
          'Pergi berjalan kaki.',
          'Pergi naik mobil teman.',
          'Pergi naik bus besar.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga tertulis 「空港からホテルまで大きいバスに乗って行きました」(Dari bandara ke hotel kami pergi naik bus besar).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Pergi ke Rumah Sakit di Dekat Stasiun',
    titleJp: '駅の近くの病院へ行った日',
    paragraphs: [
      {
        jp: 'せんしゅうの火曜日、わたしは朝から少しねつがありました。のども痛かったですから、学校を休みました。一人でいると少し心配でしたから、病院へ行くことにしました。学校の友達に電話をして、駅の近くのいい病院を教えてもらいました。家から歩いて十分くらいの所にある小さい病院です。',
        id: 'Hari Selasa minggu lalu, saya sedikit demam sejak pagi. Karena tenggorokan juga sakit, saya tidak masuk sekolah. Karena sedikit khawatir jika sendirian, saya memutuskan pergi ke rumah sakit. Saya menelepon teman sekolah dan diberi tahu rumah sakit yang bagus di dekat stasiun. Itu adalah rumah sakit kecil yang berada sekitar sepuluh menit berjalan kaki dari rumah.',
      },
      {
        jp: '病院へ着くと、受付の人がとても親切に話してくれました。わたしの日本語は少しゆっくりですが、よく聞いてくれました。二十分くらい待ってから、お医者さんにみてもらいました。お医者さんは「かぜですから、あたたかくして休んでください」と言いました。それから、薬をもらう紙をくれました。',
        id: 'Ketika tiba di rumah sakit, petugas resepsionis berbicara dengan sangat ramah. Meskipun bahasa Jepang saya sedikit pelan, ia mendengarkan dengan baik. Setelah menunggu sekitar dua puluh menit, saya diperiksa oleh dokter. Dokter berkata, "Karena masuk angin, tetaplah hangat dan istirahatlah." Setelah itu, dokter memberi saya kertas untuk mengambil obat.',
      },
      {
        jp: '病院のすぐ隣に薬屋がありました。わたしはそこで薬を買って、帰りにスーパーへ寄りました。スーパーでりんごとおかゆを買いました。家へ帰って薬を飲んで、ずっと部屋で寝ました。次の日にはねつが下がって、とても元気になりました。',
        id: 'Tepat di sebelah rumah sakit ada apotek. Saya membeli obat di sana, lalu dalam perjalanan pulang mampir ke supermarket. Di supermarket saya membeli apel dan bubur. Sampai di rumah saya minum obat dan tidur terus di kamar. Keesokan harinya demam saya turun dan saya menjadi sangat sehat kembali.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして火曜日に学校を休みましたか。',
        questionId: 'Mengapa saya tidak masuk sekolah pada hari Selasa?',
        options: [
          'ねつがあって、のども痛かったからです。',
          '雨が強くて、電車が止まったからです。',
          '空港へ友達をむかえに行ったからです。',
          '部屋の掃除をしなければならなかったからです。',
        ],
        optionsId: [
          'Karena demam dan tenggorokan juga sakit.',
          'Karena hujan deras dan kereta berhenti.',
          'Karena pergi menjemput teman di bandara.',
          'Karena harus membersihkan kamar.',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan 「わたしは朝から少しねつがありました。のども痛かったですから、学校を休みました」(Saya demam sejak pagi dan tenggorokan sakit, jadi libur sekolah).',
      },
      {
        questionJp: '薬屋はどこにありましたか。',
        questionId: 'Di manakah letak apotek?',
        options: [
          '学校の教室の隣です。',
          '病院のすぐ隣です。',
          'スーパーの二階です。',
          '駅のホームの中です。',
        ],
        optionsId: [
          'Di sebelah ruang kelas sekolah.',
          'Tepat di sebelah rumah sakit.',
          'Di lantai dua supermarket.',
          'Di dalam peron stasiun.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga tertulis 「病院のすぐ隣に薬屋がありました」(Tepat di sebelah rumah sakit ada apotek).',
      },
      {
        questionJp: 'わたしはスーパーで何を買いましたか。',
        questionId: 'Apa yang saya beli di supermarket?',
        options: [
          'パンと牛乳を買いました。',
          '魚と野菜を買いました。',
          'りんごと薬を買いました。',
          'りんごとおかゆを買いました。',
        ],
        optionsId: [
          'Membeli roti dan susu.',
          'Membeli ikan dan sayuran.',
          'Membeli apel dan obat.',
          'Membeli apel dan bubur.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyatakan 「スーパーでりんごとおかゆを買いました」(Di supermarket saya membeli apel dan bubur).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Mengirim Paket ke Negara Asal dari Kantor Pos',
    titleJp: '郵便局から国へにもつを送る',
    paragraphs: [
      {
        jp: 'きょうの午前、わたしは国にいる妹へ荷物を送るために郵便局へ行きました。来月は妹の二十歳の誕生日です。わたしはデパートでかわいい日本のハンカチとお菓子を買いました。それと、日本語の学校の前で撮った写真と手紙も箱に入れました。箱は少し重かったですが、自転車のかごにのせて行きました。',
        id: 'Pagi hari ini, saya pergi ke kantor pos untuk mengirim paket kepada adik perempuan saya di negara asal. Bulan depan adalah ulang tahun kedua puluh adik saya. Saya membeli sapu tangan Jepang yang lucu dan camilan di department store. Selain itu, saya juga memasukkan foto yang diambil di depan sekolah bahasa Jepang serta surat ke dalam kotak. Kotaknya sedikit berat, tetapi saya membawanya di keranjang sepeda.',
      },
      {
        jp: '郵便局は大きい交差点の角にあります。中へ入ると、銀行のように番号の紙をとって待ちました。五分くらいでわたしの番号がよばれました。郵便局の人が箱の重さをはかって、いくらになるか教えてくれました。船で送ると安いですが、時間がかかりますから、飛行機で送ることにしました。',
        id: 'Kantor pos berada di pojok perempatan besar. Ketika masuk ke dalam, saya mengambil kertas nomor dan menunggu seperti di bank. Sekitar lima menit kemudian nomor saya dipanggil. Petugas kantor pos menimbang berat kotak dan memberi tahu berapa biayanya. Kalau dikirim lewat kapal memang murah, tetapi memakan waktu lama, jadi saya memutuskan mengirim lewat pesawat.',
      },
      {
        jp: '飛行機なら、一週間くらいで妹の家に届くそうです。お金をはらってから、領収書をもらいました。郵便局を出たあと、すぐ近くの喫茶店で紅茶を飲みました。妹が箱を開けた時の顔をかんがえると、とても楽しみです。来年の夏休みには、わたしも国へ帰って家族に会いたいです。',
        id: 'Katanya jika lewat jalur pesawat, paket akan sampai di rumah adik dalam waktu sekitar satu minggu. Setelah membayar uang, saya menerima tanda terima. Setelah keluar dari kantor pos, saya minum teh hitam di kafe yang sangat dekat dari situ. Ketika membayangkan wajah adik saat membuka kotak, saya sangat menantikannya. Pada libur musim panas tahun depan, saya juga ingin pulang ke negara asal dan bertemu keluarga.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは妹のために箱に何を入れましたか。',
        questionId: 'Apa yang saya masukkan ke dalam kotak untuk adik perempuan saya?',
        options: [
          '日本の本と辞書とカメラです。',
          'ハンカチとお菓子と写真と手紙です。',
          '新しい服とくつとかばんです。',
          'お茶とりんごとみかんです。',
        ],
        optionsId: [
          'Buku Jepang, kamus, dan kamera.',
          'Sapu tangan, camilan, foto, dan surat.',
          'Baju baru, sepatu, dan tas.',
          'Teh, apel, dan jeruk.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan 「かわいい日本のハンカチとお菓子を買いました。それと、日本語の学校の前で撮った写真と手紙も箱に入れました」(Sapu tangan Jepang, camilan, foto, dan surat).',
      },
      {
        questionJp: 'わたしはどうして飛行機で荷物を送ることにしましたか。',
        questionId: 'Mengapa saya memutuskan mengirim paket lewat pesawat?',
        options: [
          '船で送ると時間がかかるからです。',
          '飛行機で送るほうが安いからです。',
          '郵便局の人にたのまれたからです。',
          '箱がとても軽かったからです。',
        ],
        optionsId: [
          'Karena kalau dikirim lewat kapal memakan waktu lama.',
          'Karena mengirim lewat pesawat lebih murah.',
          'Karena diminta oleh petugas kantor pos.',
          'Karena kotaknya sangat ringan.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menjelaskan 「船で送ると安いですが、時間がかかりますから、飛行機で送ることにしました」(Kalau lewat kapal murah, tetapi memakan waktu lama, jadi memilih pesawat).',
      },
      {
        questionJp: '郵便局を出たあと、わたしはどこへ行きましたか。',
        questionId: 'Setelah keluar dari kantor pos, ke mana saya pergi?',
        options: [
          'デパートへ行きました。',
          '銀行へ行きました。',
          'すぐ近くの喫茶店へ行きました。',
          '日本語の学校へ行きました。',
        ],
        optionsId: [
          'Pergi ke department store.',
          'Pergi ke bank.',
          'Pergi ke kafe yang sangat dekat dari situ.',
          'Pergi ke sekolah bahasa Jepang.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyatakan 「郵便局を出たあと、すぐ近くの喫茶店で紅茶を飲みました」(Setelah keluar dari kantor pos, saya minum teh hitam di kafe yang sangat dekat dari situ).',
      },
    ],
    level: 'hard',
  },
];
