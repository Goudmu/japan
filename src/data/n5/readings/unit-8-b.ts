import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_8_B: QuizReadingRaw[] = [
  {
    title: 'Email tentang Musim Dingin Pertama di Sapporo',
    titleJp: 'さっぽろの はじめての ふゆの メール',
    paragraphs: [
      {
        jp: 'リナさん、おげんきですか。わたしは いま さっぽろに すんでいます。きょうは じゅうにがつ とおかです。あさから しろい ゆきが たくさん ふっています。わたしの くにには ゆきが ありませんから、はじめて みて とても おどろきました。',
        id: 'Rina, apa kabar? Sekarang saya tinggal di Sapporo. Hari ini tanggal 10 Desember. Sejak pagi salju putih turun sangat banyak. Karena di negara saya tidak ada salju, saya sangat terkejut saat melihatnya untuk pertama kali.',
      },
      {
        jp: 'さっぽろの ふゆは とうきょうより ずっと さむいです。そとへ でるとき、あつい コートと てぶくろが いります。でも、へやの なかは あたたかいです。ときどき まどから そとの ゆきを みながら、あたたかい コーヒーを のみます。',
        id: 'Musim dingin di Sapporo jauh lebih dingin daripada di Tokyo. Saat keluar rumah, saya memerlukan mantel tebal dan sarung tangan. Namun, di dalam kamar terasa hangat. Kadang-kadang saya minum kopi hangat sambil melihat salju di luar dari jendela.',
      },
      {
        jp: 'きのうの ごご、ともだちと ちかくの こうえんへ いきました。みんなと いっしょに おおきい ゆきだるまを つくりました。てが とても つめたくなりましたが、ほんとうに たのしかったです。リナさんも いつか さっぽろへ あそびに きて くださいね。',
        id: 'Kemarin sore, saya pergi ke taman dekat rumah bersama teman-teman. Bersama semuanya, kami membuat boneka salju yang besar. Tangan saya menjadi sangat dingin, tetapi benar-benar menyenangkan. Rina juga kapan-kapan datanglah bermain ke Sapporo, ya.',
      },
    ],
    questions: [
      {
        questionJp: 'この メールを かいた ひとは、どうして おどろきましたか。',
        questionId: 'Mengapa penulis email ini merasa terkejut?',
        options: [
          'とうきょうが とても さむかったから',
          'はじめて ゆきを みたから',
          'あつい コートが なかったから',
          'こうえんが とても ひろかったから',
        ],
        optionsId: [
          'Karena Tokyo sangat dingin',
          'Karena pertama kali melihat salju',
          'Karena tidak punya mantel tebal',
          'Karena tamannya sangat luas',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis bahwa di negara penulis tidak ada salju, sehingga ia sangat terkejut saat pertama kali melihatnya (はじめて みて とても おどろきました).',
      },
      {
        questionJp: 'さっぽろの ふゆに ついて、ただしい ものは どれですか。',
        questionId: 'Manakah pernyataan yang benar tentang musim dingin di Sapporo?',
        options: [
          'とうきょうより あたたかいです。',
          'へやの なかも とても さむいです。',
          'コートと てぶくろは いりません。',
          'とうきょうより ずっと さむいです。',
        ],
        optionsId: [
          'Lebih hangat daripada Tokyo.',
          'Di dalam kamar juga sangat dingin.',
          'Tidak memerlukan mantel dan sarung tangan.',
          'Jauh lebih dingin daripada Tokyo.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyatakan secara langsung bahwa musim dingin di Sapporo jauh lebih dingin daripada Tokyo (さっぽろの ふゆは とうきょうより ずっと さむいです).',
      },
      {
        questionJp: 'きのうの ごご、ともだちと なにを しましたか。',
        questionId: 'Kemarin sore, apa yang dilakukan bersama teman-teman?',
        options: [
          'こうえんで おおきい ゆきだるまを つくりました。',
          'へやで あたたかい コーヒーを のみました。',
          'とうきょうへ りょこうに いきました。',
          'あたらしい てぶくろを かいに いきました。',
        ],
        optionsId: [
          'Membuat boneka salju besar di taman.',
          'Minum kopi hangat di kamar.',
          'Pergi berwisata ke Tokyo.',
          'Pergi membeli sarung tangan baru.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga disebutkan bahwa kemarin sore mereka pergi ke taman dekat rumah dan membuat boneka salju besar bersama-sama (おおきい ゆきだるまを つくりました).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Membandingkan Laut dan Gunung saat Musim Panas',
    titleJp: 'なつの うみと やま',
    paragraphs: [
      {
        jp: 'らいしゅうの どようびから、かぞくの なつやすみが はじまります。きのうの よる、かぞく みんなで どこへ いくか はなしました。ちちと おとうとは うみが すきです。でも、ははと わたしは やまの ほうが すきです。',
        id: 'Mulai hari Sabtu minggu depan, liburan musim panas keluarga kami dimulai. Tadi malam, seluruh keluarga berdiskusi tentang ke mana akan pergi. Ayah dan adik laki-laki menyukai laut. Namun, Ibu dan saya lebih menyukai gunung.',
      },
      {
        jp: 'うみは とても にぎやかで、およぐことが できます。あおい そらの したで あそぶのは たのしいです。でも、なつの うみは たいようが つよくて、とても あついです。ひとが おおいですから、すこし つかれます。',
        id: 'Laut sangat ramai dan kita bisa berenang. Bermain di bawah langit biru itu menyenangkan. Akan tetapi, laut di musim panas mataharinya terik dan sangat panas. Karena orangnya banyak, jadi agak melelahkan.',
      },
      {
        jp: 'やまは うみより すずしくて、しずかです。みどりの きが たくさん あって、かぜが きもちいいです。みんなで はなして、こんかいは やまへ いくことに なりました。らいしゅうの しゅうまつ、きれいな やまで ゆっくり やすみたいです。',
        id: 'Gunung lebih sejuk dan tenang daripada laut. Ada banyak pepohonan hijau dan anginnya terasa nyaman. Setelah berdiskusi bersama, kali ini diputuskan pergi ke gunung. Akhir pekan depan, saya ingin beristirahat dengan santai di gunung yang indah.',
      },
    ],
    questions: [
      {
        questionJp: 'だれが やまの ほうが すきですか。',
        questionId: 'Siapa yang lebih menyukai gunung?',
        options: [
          'ちちと おとうと',
          'ちちと はは',
          'ははと わたし',
          'おとうとと わたし',
        ],
        optionsId: [
          'Ayah dan adik laki-laki',
          'Ayah dan Ibu',
          'Ibu dan saya',
          'Adik laki-laki dan saya',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis bahwa Ibu dan saya lebih menyukai gunung (ははと わたしは やまの ほうが すきです).',
      },
      {
        questionJp: 'なつの うみは どうして すこし つかれますか。',
        questionId: 'Mengapa laut di musim panas agak melelahkan?',
        options: [
          'ひとが おおいから',
          'かぜが つよいから',
          'およぐことが できないから',
          'とても しずかだから',
        ],
        optionsId: [
          'Karena banyak orang',
          'Karena anginnya kencang',
          'Karena tidak bisa berenang',
          'Karena sangat sejuk dan tenang',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyebutkan bahwa karena banyak orang, jadi agak melelahkan (ひとが おおいですから、すこし つかれます).',
      },
      {
        questionJp: 'かぞくは こんかい どこへ いきますか。',
        questionId: 'Kali ini keluarga akan pergi ke mana?',
        options: [
          'うみへ いきます。',
          'うみと やまの りょうほうへ いきます。',
          'いえで やすみます。',
          'やまへ いきます。',
        ],
        optionsId: [
          'Pergi ke laut.',
          'Pergi ke laut dan gunung keduanya.',
          'Beristirahat di rumah.',
          'Pergi ke gunung.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis bahwa setelah berdiskusi bersama, kali ini diputuskan untuk pergi ke gunung (こんかいは やまへ いくことに なりました).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Konser Musik Kecil di Taman Kota',
    titleJp: 'こうえんの ちいさな おんがくかい',
    paragraphs: [
      {
        jp: 'きょうの にちようび、ともだちの ケンジさんと まちの おおきい こうえんへ いきました。あさは すこし くもって いましたが、ひるごろ きれいに はれました。こうえんの なかには きれいな はなが たくさん さいて いました。きの うえで ちいさい とりも ないて いました。',
        id: 'Hari Minggu ini, saya pergi ke taman besar di kota bersama teman saya, Kenji. Pagi hari agak berawan, tetapi sekitar tengah hari menjadi cerah dengan indah. Di dalam taman ada banyak bunga indah yang sedang mekar. Di atas pohon burung-burung kecil juga berkicau.',
      },
      {
        jp: 'ごご いちじから、こうえんの ひろばで ちいさな おんがくかいが ありました。わかい ひとたちが ギターや バイオリンを ひいて、たのしい うたを うたいました。わたしは おんがくが だいすきですから、まえの せきで ききました。みんな とても じょうずでした。',
        id: 'Mulai pukul satu siang, ada konser musik kecil di lapangan taman. Orang-orang muda memainkan gitar dan biola, lalu menyanyikan lagu-lagu yang menyenangkan. Karena saya sangat menyukai musik, saya mendengarkannya di kursi depan. Semuanya sangat pandai.',
      },
      {
        jp: 'ケンジさんも いっしょに てを たたいて、とても うれしそうでした。おんがくかいの あとで、きの したに すわって おべんとうを たべました。いい てんきの ひに そとで きく おんがくは、へやの なかより ずっと すばらしいです。また つぎの きかいにも いきたいです。',
        id: 'Kenji juga ikut bertepuk tangan dan tampak sangat senang. Setelah konser musik, kami duduk di bawah pohon dan makan bekal. Musik yang didengar di luar pada hari bercuaca cerah jauh lebih luar biasa daripada di dalam ruangan. Saya ingin pergi lagi di kesempatan berikutnya.',
      },
    ],
    questions: [
      {
        questionJp: 'きょうの てんきは どうでしたか。',
        questionId: 'Bagaimana cuaca hari ini?',
        options: [
          'あさは くもって いましたが、ひるごろ はれました。',
          'あさは はれて いましたが、ひるから あめでした。',
          'いちにちじゅう あめが ふって いました。',
          'あさから ばんまで つよい かぜでした。',
        ],
        optionsId: [
          'Pagi berawan, tetapi sekitar siang menjadi cerah.',
          'Pagi cerah, tetapi mulai siang turun hujan.',
          'Sepanjang hari turun hujan.',
          'Dari pagi sampai malam anginnya kencang.',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menjelaskan bahwa pagi agak berawan, namun sekitar siang menjadi cerah (あさは すこし くもって いましたが、ひるごろ きれいに はれました).',
      },
      {
        questionJp: 'おんがくかいは なんじから はじまりましたか。',
        questionId: 'Konser musik dimulai pukul berapa?',
        options: [
          'ごぜん じゅうじから',
          'ひる じゅうにじから',
          'ごご いちじから',
          'ごご さんじから',
        ],
        optionsId: [
          'Mulai pukul 10 pagi',
          'Mulai pukul 12 siang',
          'Mulai pukul 1 siang',
          'Mulai pukul 3 sore',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis bahwa konser musik kecil dimulai pada pukul 1 siang (ごご いちじから、こうえんの ひろばで ちいさな おんがくかいが ありました).',
      },
      {
        questionJp: 'おんがくかいの あとで、ふたりは なにを しましたか。',
        questionId: 'Setelah konser musik, apa yang dilakukan mereka berdua?',
        options: [
          'ギターを かいものに いきました。',
          'きの したで おべんとうを たべました。',
          'はやく いえへ かえりました。',
          'みんなで うたを うたいました。',
        ],
        optionsId: [
          'Pergi berbelanja gitar.',
          'Makan bekal di bawah pohon.',
          'Pulang ke rumah lebih awal.',
          'Menyanyi bersama semua orang.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan bahwa setelah konser, mereka duduk di bawah pohon dan makan bekal (きの したに すわって おべんとうを たべました).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Menonton Film Bersama saat Hari Hujan',
    titleJp: 'あめの ひの えいが',
    paragraphs: [
      {
        jp: 'きのうの どようびは、あねと ふたりで こうえんへ テニスを しに いく よていでした。でも、あさ おきたら、つよい あめが ふって いました。かぜも つよくて、そとへ でることが できませんでした。ふたりとも すこし ざんねんでした。',
        id: 'Hari Sabtu kemarin, saya dan kakak perempuan berencana pergi bermain tenis ke taman. Namun, ketika bangun pagi, hujan deras sedang turun. Anginnya juga kencang sehingga kami tidak bisa keluar rumah. Kami berdua merasa agak kecewa.',
      },
      {
        jp: 'それで、いえで いっしょに えいがを みることに しました。あねは こわい えいがが すきですが、わたしは おもしろい えいがの ほうが すきです。ふたりで そうだんして、にほんの ふるい おもしろい えいがを えらびました。その えいがは まえから みたかったです。',
        id: 'Oleh karena itu, kami memutuskan untuk menonton film bersama di rumah. Kakak perempuan menyukai film seram, sedangkan saya lebih menyukai film yang lucu. Setelah berdiskusi berdua, kami memilih film Jepang lama yang lucu. Saya memang sudah ingin menonton film itu sejak dulu.',
      },
      {
        jp: 'おかしと あたたかい おちゃを よういして、ソファに すわって みました。その えいがは ほんとうに おもしろくて、ふたりで たくさん わらいました。よるまで ずっと いえに いましたが、とても たのしかったです。あめの どようびも わるくないと おもいました。',
        id: 'Kami menyiapkan camilan dan teh hangat, lalu duduk menonton di sofa. Film itu benar-benar lucu, sehingga kami berdua banyak tertawa. Kami berada di rumah terus sampai malam, tetapi sangat menyenangkan. Saya pikir hari Sabtu yang hujan juga tidak buruk.',
      },
    ],
    questions: [
      {
        questionJp: 'きのう、どうして テニスを しに いきませんでしたか。',
        questionId: 'Kemarin, mengapa mereka tidak jadi pergi bermain tenis?',
        options: [
          'あねが びょうきだったから',
          'こうえんが やすみだったから',
          'しごとが いそがしかったから',
          'つよい あめと かぜだったから',
        ],
        optionsId: [
          'Karena kakak perempuan sakit',
          'Karena taman sedang tutup',
          'Karena pekerjaan sibuk',
          'Karena hujan deras dan angin kencang',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebutkan bahwa hujan deras turun dan angin juga kencang, sehingga tidak bisa keluar (つよい あめが ふって いました。かぜも つよくて...).',
      },
      {
        questionJp: 'ふたりは どんな えいがを みましたか。',
        questionId: 'Film seperti apa yang mereka berdua tonton?',
        options: [
          'がいこくの こわい えいが',
          'にほんの ふるい おもしろい えいが',
          'にほんの あたらしい こわい えいが',
          'テニスの ゆうめいな えいが',
        ],
        optionsId: [
          'Film seram luar negeri',
          'Film Jepang lama yang lucu',
          'Film seram Jepang yang baru',
          'Film terkenal tentang tenis',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua tertulis bahwa setelah berdiskusi, mereka memilih film Jepang lama yang lucu (にほんの ふるい おもしろい えいがを えらびました).',
      },
      {
        questionJp: 'えいがを みた あとで、わたしは どう おもいましたか。',
        questionId: 'Setelah menonton film, bagaimana pendapat penulis?',
        options: [
          'やっぱり そとへ いきたかったです。',
          'こわい えいがの ほうが よかったです。',
          'あめの どようびも わるくないです。',
          'おかしが たりなくて ざんねんでした。',
        ],
        optionsId: [
          'Tetap saja ingin pergi ke luar.',
          'Film seram ternyata lebih baik.',
          'Hari Sabtu yang hujan juga tidak buruk.',
          'Sayang sekali camilannya kurang.',
        ],
        answerIdx: 2,
        exp: 'Kalimat terakhir paragraf ketiga menyatakan penulis berpikir hari Sabtu yang hujan juga tidak buruk (あめの どようびも わるくないと おもいました).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Surat dari Nenek tentang Musim Gugur di Desa',
    titleJp: 'おばあちゃんからの あきの てがみ',
    paragraphs: [
      {
        jp: 'きのう、いなかに すんでいる おばあちゃんから てがみが とどきました。てがみには きれいな あかい はっぱが いちまい はいって いました。いなかの やまは いま あきで、きの はが あかや きいろに なって いるそうです。しゃしんも みるのが たのしみです。',
        id: 'Kemarin, sepucuk surat tiba dari nenek yang tinggal di desa. Di dalam surat itu ada sehelai daun merah yang cantik. Katanya gunung di desa sekarang sedang musim gugur, dan daun-daun pohonnya menjadi merah dan kuning. Saya juga menantikan untuk melihat fotonya.',
      },
      {
        jp: 'いなかは まいにち そらが たかくて、てんきが とても いいそうです。あさと よるは すこし さむいですが、ひるは すずしくて すごしやすいです。おばあちゃんは にわで りんごを つくって います。ことしも あまい りんごが たくさん できたそうです。',
        id: 'Katanya di desa setiap hari langit tampak tinggi dan cuacanya sangat bagus. Pagi dan malam agak dingin, tetapi siang hari sejuk dan nyaman. Nenek menanam apel di kebun. Katanya tahun ini juga banyak apel manis yang berhasil dipanen.',
      },
      {
        jp: 'てがみの さいごに「つぎの しゅうまつ、かぞくで あそびに きて ください」と かいて ありました。わたしは にほんの しきの なかで あきが いちばん すきです。らいしゅうの にちようび、かぞくで おばあちゃんの いえへ いきます。みんなで あきの やまを みるのが とても たのしみです。',
        id: 'Di akhir surat tertulis, "Akhir pekan depan, datanglah bermain sekeluarga." Di antara empat musim Jepang, saya paling menyukai musim gugur. Hari Minggu depan, saya akan pergi ke rumah nenek bersama keluarga. Saya sangat menantikan melihat gunung musim gugur bersama semuanya.',
      },
    ],
    questions: [
      {
        questionJp: 'てがみの なかに なにが はいって いましたか。',
        questionId: 'Apa yang ada di dalam surat tersebut?',
        options: [
          'いなかの しゃしん',
          'あかい はっぱ',
          'あまい りんご',
          'しろい はな',
        ],
        optionsId: [
          'Foto desa',
          'Daun merah',
          'Apel manis',
          'Bunga putih',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan di dalam surat ada sehelai daun merah yang cantik (てがみには きれいな あかい はっぱが いちまい はいって いました).',
      },
      {
        questionJp: 'いまの いなかの てんきは どうですか。',
        questionId: 'Bagaimana cuaca di desa sekarang?',
        options: [
          'ひるは すずしくて、てんきが いいです。',
          'いちにちじゅう とても あついです。',
          'まいにち あめが たくさん ふります。',
          'ひるも よるも ゆきが ふります。',
        ],
        optionsId: [
          'Siang hari sejuk dan cuacanya bagus.',
          'Sepanjang hari sangat panas.',
          'Setiap hari turun banyak hujan.',
          'Siang dan malam turun salju.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menjelaskan bahwa cuaca sangat bagus, pagi dan malam agak dingin, sedangkan siang sejuk dan nyaman (ひるは すずしくて すごしやすいです).',
      },
      {
        questionJp: 'わたしは どの きせつが いちばん すきですか。',
        questionId: 'Musim manakah yang paling disukai penulis?',
        options: [
          'はる',
          'なつ',
          'あき',
          'ふゆ',
        ],
        optionsId: [
          'Musim semi',
          'Musim panas',
          'Musim gugur',
          'Musim dingin',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis jelas bahwa di antara empat musim Jepang, penulis paling suka musim gugur (あきが いちばん すきです).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Anjing Peliharaan dan Kucing Tetangga',
    titleJp: 'わたしの いぬと となりの ねこ',
    paragraphs: [
      {
        jp: 'わたしの いえには しろい いぬが いっぴき います。なまえは ポチで、いま さんさいです。ポチは とても げんきで、まいあさ こうえんを はしるのが だいすきです。ときどき とりを みて、おおきい こえで なきます。',
        id: 'Di rumah saya ada seekor anjing putih. Namanya Pochi, sekarang berumur tiga tahun. Pochi sangat energik dan sangat suka berlari di taman setiap pagi. Kadang-kadang ia melihat burung dan menggonggong dengan suara keras.',
      },
      {
        jp: 'となりの たなかさんの いえには、くろい ねこが います。なまえは クロで、ポチより としが うえです。クロは ポチより しずかで、いつも ひなたの ばしょで ゆっくり ねて います。ひとが ちかくへ いっても、あまり うごきません。',
        id: 'Di rumah keluarga Tanaka di sebelah, ada seekor kucing hitam. Namanya Kuro, dan umurnya lebih tua daripada Pochi. Kuro lebih tenang daripada Pochi, dan selalu tidur santai di tempat yang terkena sinar matahari. Meskipun ada orang mendekat, ia jarang bergerak.',
      },
      {
        jp: 'せんしゅうの にちようび、はれた あさに ポチと さんぽを しました。こうえんの まえで たなかさんと クロに あいました。ポチと クロは すこし においを かいだ あとで、なかよく いっしょに すわりました。その すがたが とても かわいかったです。',
        id: 'Hari Minggu lalu, pada pagi yang cerah saya berjalan-jalan bersama Pochi. Di depan taman, kami bertemu Pak Tanaka dan Kuro. Setelah saling mengendus sebentar, Pochi dan Kuro duduk bersama dengan akrab. Pemandangan itu sangat lucu.',
      },
    ],
    questions: [
      {
        questionJp: 'ポチは どんな いぬですか。',
        questionId: 'Pochi adalah anjing yang seperti apa?',
        options: [
          'くろくて しずかな いぬです。',
          'いつも いえで ねている いぬです。',
          'しろくて げんきな いぬです。',
          'クロより としが うえの いぬです。',
        ],
        optionsId: [
          'Anjing hitam yang tenang.',
          'Anjing yang selalu tidur di rumah.',
          'Anjing putih yang energik.',
          'Anjing yang lebih tua daripada Kuro.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menjelaskan bahwa Pochi adalah anjing putih yang sangat energik (しろい いぬ... とても げんきで).',
      },
      {
        questionJp: 'クロに ついて、ただしい ものは どれですか。',
        questionId: 'Manakah pernyataan yang benar tentang Kuro?',
        options: [
          'まいあさ こうえんを はしります。',
          'わたしの いえの ねこです。',
          'とりを みて おおきく なきます。',
          'ポチより しずかで、としが うえです。',
        ],
        optionsId: [
          'Setiap pagi berlari di taman.',
          'Kucing milik rumah saya.',
          'Melihat burung lalu bersuara keras.',
          'Lebih tenang dan lebih tua daripada Pochi.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyebutkan bahwa Kuro lebih tua dan lebih tenang daripada Pochi (ポチより としが うえです。クロは ポチより しずかで...).',
      },
      {
        questionJp: 'せんしゅうの にちようび、ポチと クロは どこで あいましたか。',
        questionId: 'Hari Minggu lalu, di mana Pochi dan Kuro bertemu?',
        options: [
          'こうえんの まえ',
          'たなかさんの いえの なか',
          'わたしの にわ',
          'えきの ちかく',
        ],
        optionsId: [
          'Di depan taman',
          'Di dalam rumah keluarga Tanaka',
          'Di halaman rumah saya',
          'Di dekat stasiun',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan bahwa mereka bertemu Pak Tanaka dan Kuro di depan taman (こうえんの まえで たなかさんと クロに あいました).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Melihat Bintang di Pinggir Sungai pada Malam Hari',
    titleJp: 'よるの かわの ほし',
    paragraphs: [
      {
        jp: 'きょねんの なつ、おじの いえへ とまりに いきました。おじの いえは やまの ちかくに あります。いえの そばには きれいな かわが ながれて います。わたしが すんでいる まちより ずっと しずかで、くうきも きれいです。',
        id: 'Musim panas tahun lalu, saya pergi menginap ke rumah paman. Rumah paman berada di dekat gunung. Di samping rumahnya mengalir sungai yang jernih. Tempat itu jauh lebih tenang daripada kota tempat saya tinggal, dan udaranya juga bersih.',
      },
      {
        jp: 'ばんごはんの あとで、おじと かわの そばへ さんぽに でかけました。その よるは くもが ひとつも なくて、そらが とても きれいでした。うえを みると、かぞえられない くらい たくさんの ほしが ひかって いました。わたしは すこし びっくりしました。',
        id: 'Setelah makan malam, saya pergi berjalan-jalan ke pinggir sungai bersama paman. Malam itu tidak ada awan satu pun sehingga langitnya sangat indah. Saat melihat ke atas, ada sangat banyak bintang bersinar sampai tidak terhitung. Saya merasa agak terkejut.',
      },
      {
        jp: 'まちの よるは あかるいですから、あまり ほしが みえません。でも、かわの そばは くらいですから、ちいさい ほしも はっきり みえました。すずしい かわの かぜを かんじながら、いちじかん くらい そらを みました。ことしの なつも また おじの いえへ いきたいです。',
        id: 'Malam hari di kota terang, sehingga bintang tidak terlalu terlihat. Namun, di pinggir sungai gelap, sehingga bintang yang kecil pun terlihat jelas. Sambil merasakan angin sungai yang sejuk, kami memandangi langit sekitar satu jam. Musim panas tahun ini saya ingin pergi ke rumah paman lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'おじの いえの そばに なにが ありますか。',
        questionId: 'Apa yang ada di samping rumah paman?',
        options: [
          'きれいな かわ',
          'おおきい うみ',
          'にぎやかな まち',
          'ひろい こうえん',
        ],
        optionsId: [
          'Sungai yang jernih',
          'Laut yang besar',
          'Kota yang ramai',
          'Taman yang luas',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan di samping rumah paman mengalir sungai yang jernih (いえの そばには きれいな かわが ながれて います).',
      },
      {
        questionJp: 'どうして かわの そばでは ほしが はっきり みえましたか。',
        questionId: 'Mengapa di pinggir sungai bintang terlihat jelas?',
        options: [
          'まちの ように あかるいから',
          'やまが とても ひくいから',
          'くもが たくさん あったから',
          'あたりが くらくて、くもが なかったから',
        ],
        optionsId: [
          'Karena terang seperti di kota',
          'Karena gunungnya sangat rendah',
          'Karena ada banyak awan',
          'Karena sekitarnya gelap dan tidak ada awan',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua dan ketiga menjelaskan bahwa malam itu tidak ada awan (くもが ひとつも なくて) dan pinggir sungai gelap (かわの そばは くらいですから), sehingga bintang terlihat jelas.',
      },
      {
        questionJp: 'おじと どの くらい そらを みましたか。',
        questionId: 'Berapa lama penulis dan paman memandangi langit?',
        options: [
          'じゅっぷん くらい',
          'いちじかん くらい',
          'さんじかん くらい',
          'あさまで ずっと',
        ],
        optionsId: [
          'Sekitar 10 menit',
          'Sekitar satu jam',
          'Sekitar tiga jam',
          'Terus sampai pagi',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyebutkan mereka memandangi langit sekitar satu jam (いちじかん くらい そらを みました).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Pesta Ulang Tahun di Rumah Teman',
    titleJp: 'ともだちの いえの たんじょうびパーティー',
    paragraphs: [
      {
        jp: 'せんしゅうの どようび、クラスメートの ミナさんの いえで たんじょうびパーティーが ありました。わたしは がっこうの ともだち ごにんと いっしょに いきました。みんなからの プレゼントは きれいな はなと おおきい ケーキです。ミナさんの いえは えきから ちかくて、とても きれいでした。',
        id: 'Hari Sabtu minggu lalu, ada pesta ulang tahun di rumah teman sekelas saya, Mina. Saya pergi bersama lima orang teman sekolah. Hadiah dari kami semua adalah bunga yang indah dan kue yang besar. Rumah Mina dekat dari stasiun dan sangat bersih.',
      },
      {
        jp: 'ミナさんの おかあさんが おいしい りょうりを たくさん つくって くれました。みんなで たべながら、しゅみや えいがの はなしを しました。その あとで、ユウキさんが ピアノを ひきました。そして、みんなで たんじょうびの うたを うたいました。',
        id: 'Ibu Mina memasakkan banyak hidangan lezat untuk kami. Sambil makan bersama, kami mengobrol tentang hobi dan film. Setelah itu, Yuki memainkan piano. Lalu, kami semua menyanyikan lagu ulang tahun.',
      },
      {
        jp: 'ミナさんは とても よろこんで、なんども「ありがとう」と いいました。よる はちじごろ パーティーが おわりました。みんなで はなしながら、えきまで あるきました。そとは すこし さむかったですが、こころは とても あたたかかったです。',
        id: 'Mina sangat gembira dan berkali-kali mengucapkan "terima kasih". Sekitar pukul delapan malam pesta berakhir. Sambil mengobrol bersama, kami berjalan kaki ke stasiun. Di luar agak dingin, tetapi hati terasa sangat hangat.',
      },
    ],
    questions: [
      {
        questionJp: 'みんなは ミナさんに なにを プレゼントしましたか。',
        questionId: 'Apa yang dihadiahkan semuanya kepada Mina?',
        options: [
          'ピアノの ほんと おんがくの CD',
          'あたらしい ふくと かばん',
          'えいがの チケットと おかし',
          'きれいな はなと おおきい ケーキ',
        ],
        optionsId: [
          'Buku piano dan CD musik',
          'Baju baru dan tas',
          'Tiket film dan camilan',
          'Bunga indah dan kue besar',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebutkan hadiah dari semuanya adalah bunga indah dan kue besar (みんなからの プレゼントは きれいな はなと おおきい ケーキです).',
      },
      {
        questionJp: 'パーティーで だれが ピアノを ひきましたか。',
        questionId: 'Siapa yang memainkan piano di pesta tersebut?',
        options: [
          'ミナさん',
          'ミナさんの おかあさん',
          'ユウキさん',
          'わたし',
        ],
        optionsId: [
          'Mina',
          'Ibu Mina',
          'Yuki',
          'Saya',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan bahwa Yuki memainkan piano, lalu semuanya menyanyikan lagu ulang tahun (ユウキさんが ピアノを ひきました).',
      },
      {
        questionJp: 'パーティーは なんじごろ おわりましたか。',
        questionId: 'Sekitar pukul berapa pesta berakhir?',
        options: [
          'よる はちじごろ',
          'ごご ごじごろ',
          'よる じゅうじごろ',
          'ひる にじごろ',
        ],
        optionsId: [
          'Sekitar pukul 8 malam',
          'Sekitar pukul 5 sore',
          'Sekitar pukul 10 malam',
          'Sekitar pukul 2 siang',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis bahwa pesta berakhir sekitar pukul 8 malam (よる はちじごろ パーティーが おわりました).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Hobi Memotret Bunga di Empat Musim',
    titleJp: 'しきの はなと しゃしんの しゅみ',
    paragraphs: [
      {
        jp: 'わたしの しゅみは カメラで しぜんの しゃしんを とることです。まいしゅう しゅうまつになると、カメラを もって こうえんや やまへ でかけます。にほんには しきが ありますから、きせつごとに ちがう はなや きを とることが できます。てんきが いい ひは とくに たのしいです。',
        id: 'Hobi saya adalah memotret alam dengan kamera. Setiap akhir pekan tiba, saya membawa kamera dan pergi ke taman atau gunung. Karena Jepang memiliki empat musim, saya bisa memotret bunga dan pohon yang berbeda di setiap musim. Pada hari bercuaca cerah terasa sangat menyenangkan.',
      },
      {
        jp: 'はるは ピンクの さくらを とります。なつは たいようの ような きいろい ひまわりが きれいです。あきは やまの あかい もみじを たくさん とります。ふゆは はなが すくないですが、しろい ゆきの うえの あかい つばきが すばらしいです。',
        id: 'Di musim semi saya memotret sakura berwarna merah muda. Di musim panas bunga matahari kuning yang seperti matahari sangat indah. Di musim gugur saya memotret banyak daun momiji merah di gunung. Di musim dingin bunga memang sedikit, tetapi bunga kamelia merah di atas salju putih sangat luar biasa.',
      },
      {
        jp: 'とった しゃしんは へやの かべに はって、まいにち みます。しゃしんを みると、その ひの かぜや においを おもいだします。ともだちが いえへ きたとき、いつも その しゃしんを ほめて くれます。らいねんも いろいろな ばしょへ いって、きれいな はなの しゃしんを とりたいです。',
        id: 'Foto-foto yang sudah diambil saya tempel di dinding kamar dan lihat setiap hari. Ketika melihat foto itu, saya teringat angin dan aroma hari tersebut. Saat teman-teman datang ke rumah, mereka selalu memuji foto-foto tersebut. Tahun depan juga saya ingin pergi ke berbagai tempat dan mengambil foto bunga yang indah.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしの しゅみは なんですか。',
        questionId: 'Apa hobi penulis?',
        options: [
          'にわで はなを そだてること',
          'カメラで しぜんの しゃしんを とること',
          'はなの えを かくこと',
          'やまの うたを つくること',
        ],
        optionsId: [
          'Menanam bunga di kebun',
          'Memotret alam dengan kamera',
          'Menggambar bunga',
          'Membuat lagu tentang gunung',
        ],
        answerIdx: 1,
        exp: 'Kalimat pertama paragraf pertama menyatakan hobi penulis adalah memotret alam dengan kamera (カメラで しぜんの しゃしんを とることです).',
      },
      {
        questionJp: 'ふゆには なにの しゃしんが すばらしいと いって いますか。',
        questionId: 'Di musim dingin, foto apa yang dikatakan luar biasa?',
        options: [
          'ピンクの さくら',
          'きいろい ひまわり',
          'ゆきの うえの あかい つばき',
          'あかい もみじ',
        ],
        optionsId: [
          'Sakura merah muda',
          'Bunga matahari kuning',
          'Bunga kamelia merah di atas salju',
          'Daun momiji merah',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan bahwa di musim dingin, bunga kamelia merah di atas salju putih sangat luar biasa (しろい ゆきの うえの あかい つばきが すばらしいです).',
      },
      {
        questionJp: 'とった しゃしんは どう して いますか。',
        questionId: 'Diapakan foto-foto yang telah diambil?',
        options: [
          'みせで うって います。',
          'ともだちに ぜんぶ あげます。',
          'かばんの なかに いれて おきます。',
          'へやの かべに はって みます。',
        ],
        optionsId: [
          'Dijual di toko.',
          'Semuanya diberikan kepada teman.',
          'Disimpan di dalam tas.',
          'Ditempel di dinding kamar dan dilihat.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyatakan bahwa foto yang diambil ditempel di dinding kamar dan dilihat setiap hari (へやの かべに はって、まいにち みます).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Wisata Akhir Pekan ke Pulau Kecil',
    titleJp: 'ちいさな しまへの しゅうまつりょこう',
    paragraphs: [
      {
        jp: 'せんげつの しゅうまつ、かいしゃの ともだちと ふねで ちいさな しまへ りょこうに いきました。ふねに のるのは ひさしぶりでしたから、すこし どきどきしました。てんきが よくて、あおい そらと うみが とても きれいでした。ふねの うえから しゃしんを たくさん とりました。',
        id: 'Akhir pekan bulan lalu, saya pergi berwisata naik kapal ke sebuah pulau kecil bersama teman-teman kantor. Karena sudah lama tidak naik kapal, saya agak berdebar-debar. Cuacanya bagus, sehingga langit biru dan lautnya sangat indah. Dari atas kapal saya mengambil banyak foto.',
      },
      {
        jp: 'しまに ついてから、みんなで じてんしゃを かりて しまを まわりました。みちの そばには しろい とりが たくさん とんで いました。かぜは すこし つよかったですが、たいようが あたたかくて きもちが よかったです。まちより ずっと しずかで、くるまも すくなかったです。',
        id: 'Setelah tiba di pulau, kami semua menyewa sepeda dan berkeliling pulau. Di pinggir jalan ada banyak burung putih yang terbang. Anginnya agak kencang, tetapi sinar mataharinya hangat sehingga terasa nyaman. Pulau itu jauh lebih tenang daripada kota, dan mobilnya juga sedikit.',
      },
      {
        jp: 'ひるごはんに、うみの ちかくの みせで しんせんな さかなを たべました。まちの レストランより やすくて、とても おいしかったです。おみやげに しおの クッキーを かいました。ゆうがたの ふねで かえりましたが、また つぎの やすみに いきたいです。',
        id: 'Untuk makan siang, kami makan ikan segar di kedai dekat laut. Harganya lebih murah daripada restoran di kota dan sangat lezat. Sebagai oleh-oleh saya membeli kue kering garam. Kami pulang dengan kapal sore, tetapi saya ingin pergi lagi di liburan berikutnya.',
      },
    ],
    questions: [
      {
        questionJp: 'なにで ちいさな しまへ いきましたか。',
        questionId: 'Naik apa mereka pergi ke pulau kecil?',
        options: [
          'でんしゃ',
          'ひこうき',
          'ふね',
          'バス',
        ],
        optionsId: [
          'Kereta',
          'Pesawat',
          'Kapal',
          'Bus',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan bahwa mereka pergi berwisata ke pulau kecil naik kapal (ふねで ちいさな しまへ りょこうに いきました).',
      },
      {
        questionJp: 'しまに ついてから、どうやって しまを まわりましたか。',
        questionId: 'Setelah tiba di pulau, bagaimana mereka berkeliling pulau?',
        options: [
          'じてんしゃを かりて まわりました。',
          'タクシーに のって まわりました。',
          'ずっと あるいて まわりました。',
          'ふねで まわりました。',
        ],
        optionsId: [
          'Menyewa sepeda untuk berkeliling.',
          'Naik taksi untuk berkeliling.',
          'Terus berjalan kaki untuk berkeliling.',
          'Berkeliling dengan kapal.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyebutkan setelah tiba di pulau, mereka semua menyewa sepeda dan berkeliling (みんなで じてんしゃを かりて しまを まわりました).',
      },
      {
        questionJp: 'うみの ちかくの みせの さかなは どうでしたか。',
        questionId: 'Bagaimana ikan di kedai dekat laut tersebut?',
        options: [
          'まちの レストランより たかかったです。',
          'やすくて、とても おいしかったです。',
          'すこし からかったですが、おいしかったです。',
          'あまり しんせんでは ありませんでした。',
        ],
        optionsId: [
          'Lebih mahal daripada restoran di kota.',
          'Murah dan sangat lezat.',
          'Agak pedas tetapi lezat.',
          'Tidak terlalu segar.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan ikan segar di kedai dekat laut lebih murah daripada restoran di kota dan sangat lezat (まちの レストランより やすくて、とても おいしかったです).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Belajar Menyanyi Lagu Jepang Bersama',
    titleJp: 'いっしょに にほんの うたを うたう',
    paragraphs: [
      {
        jp: 'わたしは にほんごの べんきょうの ために、まいにち にほんの うたを きいて います。きのうの どようび、にほんじんの ともだちの サクラさんと カラオケへ いきました。カラオケは まちの おおきい ビルに あります。ひとりで れんしゅうするより、だれかと いっしょの ほうが たのしいです。',
        id: 'Demi belajar bahasa Jepang, saya mendengarkan lagu Jepang setiap hari. Hari Sabtu kemarin, saya pergi ke karaoke bersama teman orang Jepang saya, Sakura. Tempat karaokenya ada di gedung besar di kota. Daripada berlatih sendirian, bersama seseorang lebih menyenangkan.',
      },
      {
        jp: 'あたらしい ポップスの うたは はやくて すこし むずかしいです。でも、ふるい うたは ゆっくりですから、ことばが わかりやすいです。サクラさんは わたしに はるの ゆうめいな うたを おしえて くれました。メロディーが やさしくて、すぐ すきに なりました。',
        id: 'Lagu pop baru temponya cepat dan agak sulit. Namun, lagu lama temponya pelan sehingga kata-katanya mudah dipahami. Sakura mengajari saya sebuah lagu musim semi yang terkenal. Melodinya lembut sehingga saya langsung menyukainya.',
      },
      {
        jp: 'にじかん くらい うたって、あたらしい にほんごの ことばを いつつ おぼえました。サクラさんに「とても じょうずですね」と いわれて、うれしかったです。かえりに ちかくの カフェで つめたい ジュースを のみました。つぎの しゅうまつも また いっしょに うたう やくそくを しました。',
        id: 'Setelah bernyanyi sekitar dua jam, saya menghafal lima kata bahasa Jepang yang baru. Saya senang ketika Sakura berkata, "Kamu sangat pandai, ya." Dalam perjalanan pulang, kami minum jus dingin di kafe terdekat. Kami berjanji akan bernyanyi bersama lagi akhir pekan depan.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして にほんの うたを きいて いますか。',
        questionId: 'Mengapa penulis mendengarkan lagu Jepang?',
        options: [
          'にほんごの べんきょうの ため',
          'かしゅに なりたい ため',
          'しごとで つかう ため',
          'ピアノを れんしゅうする ため',
        ],
        optionsId: [
          'Untuk belajar bahasa Jepang',
          'Karena ingin menjadi penyanyi',
          'Untuk dipakai bekerja',
          'Untuk berlatih piano',
        ],
        answerIdx: 0,
        exp: 'Kalimat pertama paragraf pertama menjelaskan bahwa penulis mendengarkan lagu Jepang demi belajar bahasa Jepang (にほんごの べんきょうの ために...).',
      },
      {
        questionJp: 'ふるい うたは どうして わかりやすいですか。',
        questionId: 'Mengapa lagu lama mudah dipahami?',
        options: [
          'みじかいから',
          'ゆっくりだから',
          'おとが ちいさいから',
          'えいごが はいって いるから',
        ],
        optionsId: [
          'Karena pendek',
          'Karena pelan',
          'Karena suaranya kecil',
          'Karena ada bahasa Inggrisnya',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyatakan lagu lama itu pelan sehingga kata-katanya mudah dipahami (ふるい うたは ゆっくりですから、ことばが わかりやすいです).',
      },
      {
        questionJp: 'カラオケで なんじかん くらい うたいましたか。',
        questionId: 'Berapa lama mereka bernyanyi di karaoke?',
        options: [
          'さんじゅっぷん くらい',
          'いちじかん くらい',
          'さんじかん くらい',
          'にじかん くらい',
        ],
        optionsId: [
          'Sekitar 30 menit',
          'Sekitar satu jam',
          'Sekitar tiga jam',
          'Sekitar dua jam',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyebutkan mereka bernyanyi sekitar dua jam dan penulis menghafal lima kata baru (にじかん くらい うたって...).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Piknik Musim Semi yang Berubah karena Angin Kencang',
    titleJp: 'はるの ピクニックと つよい かぜ',
    paragraphs: [
      {
        jp: 'しがつの はじめに、クラスのみんなと こうえんで ピクニックを しました。あさは よく はれて、あたたかい たいようが でて いました。みんな じぶんで つくった サンドイッチや くだものを もって きました。わたしは おいしい りんごジュースを よういしました。',
        id: 'Pada awal bulan April, saya berpiknik di taman bersama semua teman sekelas. Pagi hari sangat cerah dan matahari yang hangat bersinar. Semua orang membawa roti lapis dan buah-buahan yang mereka buat sendiri. Saya menyiapkan jus apel yang enak.',
      },
      {
        jp: 'きれいな はなの ちかくで たべはじめた とき、きゅうに そらが くもりました。そして、とても つよい かぜが ふいて、かみコップや おかしが とんで しまいました。すこし あめも ふりはじめました。みんな びっくりして、すぐ たちあがりました。',
        id: 'Ketika kami baru mulai makan di dekat bunga-bunga indah, tiba-tiba langit menjadi berawan. Lalu, angin yang sangat kencang bertiup hingga gelas kertas dan camilan beterbangan. Sedikit hujan juga mulai turun. Semua orang terkejut dan segera berdiri.',
      },
      {
        jp: 'それで、みんなで にもつを もって、ちかくの こうえんの きゅうけいじょへ はしりました。やねの したで ゆっくり おべんとうを たべて、ゲームを しました。いちじかん くらい あとで、あめが やんで また あかるく なりました。てんきは かわりましたが、わすれられない たのしい おもいでに なりました。',
        id: 'Oleh karena itu, kami semua membawa barang-barang dan berlari ke tempat istirahat taman di dekat situ. Di bawah atap, kami makan bekal dengan santai dan bermain permainan. Sekitar satu jam kemudian, hujan berhenti dan cuaca menjadi terang kembali. Meskipun cuacanya berubah, itu menjadi kenangan menyenangkan yang tak terlupakan.',
      },
    ],
    questions: [
      {
        questionJp: 'たべはじめた とき、なにが おきましたか。',
        questionId: 'Apa yang terjadi ketika mereka mulai makan?',
        options: [
          'とりが おべんとうを たべました。',
          'たいようが でて とても あつくなりました。',
          'ゆきが ふりはじめました。',
          'そらが くもって、つよい かぜと あめが きました。',
        ],
        optionsId: [
          'Burung memakan bekal mereka.',
          'Matahari muncul dan menjadi sangat panas.',
          'Salju mulai turun.',
          'Langit berawan, lalu angin kencang dan hujan datang.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menjelaskan langit tiba-tiba berawan, angin sangat kencang bertiup, dan hujan pun mulai turun (きゅうに そらが くもりました。そして、とても つよい かぜが ふいて... すこし あめも ふりはじめました).',
      },
      {
        questionJp: 'みんなは どこへ にげましたか。',
        questionId: 'Ke mana mereka semua berlari berteduh?',
        options: [
          'こうえんの きゅうけいじょ',
          'がっこうの きょうしつ',
          'えきの ちかくの カフェ',
          'ともだちの いえ',
        ],
        optionsId: [
          'Tempat istirahat di taman',
          'Ruang kelas sekolah',
          'Kafe dekat stasiun',
          'Rumah teman',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan mereka berlari ke tempat istirahat taman terdekat (ちかくの こうえんの きゅうけいじょへ はしりました).',
      },
      {
        questionJp: 'やねの したで なにを しましたか。',
        questionId: 'Apa yang mereka lakukan di bawah atap?',
        options: [
          'えいがを みました。',
          'うたを れんしゅうしました。',
          'おべんとうを たべて、ゲームを しました。',
          'はなの しゃしんを とりました。',
        ],
        optionsId: [
          'Menonton film.',
          'Berlatih bernyanyi.',
          'Makan bekal dan bermain permainan.',
          'Memotret bunga.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis bahwa di bawah atap mereka makan bekal dengan santai dan bermain permainan (やねの したで ゆっくり おべんとうを たべて、ゲームを しました).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Email Undangan Mendaki Gunung Akhir Pekan',
    titleJp: 'やまのぼりの さそいの メール',
    paragraphs: [
      {
        jp: 'アリさん、こんにちは。こんしゅうの にちようびは ひまですか。てんきよほうによると、にちようびは いちにちじゅう はれて、かぜも あまり ないそうです。もし よければ、いっしょに たかおさんへ のぼりませんか。',
        id: 'Halo Ari. Apakah kamu senggang hari Minggu ini? Menurut prakiraan cuaca, hari Minggu akan cerah sepanjang hari dan anginnya juga tidak terlalu kencang. Jika berkenan, maukah mendaki Gunung Takao bersama?',
      },
      {
        jp: 'たかおさんは あまり たかく ありませんから、はじめての ひとでも だいじょうぶです。みちの そばには おおきい きが たくさん あって、とりの こえも きこえます。やまの うえからは てんきが いいと ふじさんも みえますよ。くうきも きれいで、きっと きもちいいです。',
        id: 'Karena Gunung Takao tidak terlalu tinggi, pemula pun tidak masalah. Di pinggir jalan setapak ada banyak pohon besar, dan suara burung juga terdengar. Dari puncak gunung, kalau cuacanya cerah Gunung Fuji juga terlihat, lho. Udaranya juga bersih dan pasti terasa menyegarkan.',
      },
      {
        jp: 'あさ はちじはんに しんじゅくえきの みなみぐちで あいましょう。あるきやすい くつと、のみものを もって きて ください。ひるごはんは やまの うえの みせで あたたかい そばを たべましょう。へんじを まって います。',
        id: 'Mari bertemu di pintu selatan Stasiun Shinjuku pukul 8.30 pagi. Tolong bawa sepatu yang nyaman untuk berjalan dan minuman. Untuk makan siang, mari makan soba hangat di kedai di atas gunung. Saya tunggu balasannya.',
      },
    ],
    questions: [
      {
        questionJp: 'にちようびの てんきは どうなるそうですか。',
        questionId: 'Bagaimana prakiraan cuaca hari Minggu?',
        options: [
          'ごごから あめが ふります。',
          'いちにちじゅう はれて、かぜも あまり ありません。',
          'くもりが おおくて さむいです。',
          'つよい かぜが ふきます。',
        ],
        optionsId: [
          'Hujan turun mulai siang.',
          'Cerah sepanjang hari dan angin tidak terlalu kencang.',
          'Banyak awan dan dingin.',
          'Angin kencang bertiup.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan menurut prakiraan cuaca, hari Minggu cerah sepanjang hari dan tidak banyak angin (いちにちじゅう はれて、かぜも あまり ないそうです).',
      },
      {
        questionJp: 'ふたりは どこで、なんじに あいますか。',
        questionId: 'Di mana dan pukul berapa mereka akan bertemu?',
        options: [
          'たかおさんの いりぐちで はちじに',
          'しんじゅくえきの きたぐちで くじに',
          'やまの うえの みせで じゅうにじに',
          'しんじゅくえきの みなみぐちで はちじはんに',
        ],
        optionsId: [
          'Di pintu masuk Gunung Takao pukul 8.00',
          'Di pintu utara Stasiun Shinjuku pukul 9.00',
          'Di kedai atas gunung pukul 12.00',
          'Di pintu selatan Stasiun Shinjuku pukul 8.30',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menulis ajakan bertemu pukul 8.30 pagi di pintu selatan Stasiun Shinjuku (あさ はちじはんに しんじゅくえきの みなみぐちで あいましょう).',
      },
      {
        questionJp: 'ひるごはんは なにを たべる よていですか。',
        questionId: 'Apa rencana makan siang mereka?',
        options: [
          'じぶんで つくった おべんとう',
          'コンビニの サンドイッチ',
          'やまの うえの みせの あたたかい そば',
          'えきの ちかくの カレー',
        ],
        optionsId: [
          'Bekal buatan sendiri',
          'Roti lapis dari minimarket',
          'Soba hangat di kedai atas gunung',
          'Kari di dekat stasiun',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis bahwa untuk makan siang mereka akan makan soba hangat di kedai di atas gunung (やまの うえの みせで あたたかい そばを たべましょう).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Musim Hujan di Bulan Juni dan Hobi Baru',
    titleJp: 'ろくがつの あめと あたらしい しゅみ',
    paragraphs: [
      {
        jp: 'にほんの ろくがつは あめの ひが とても おおいです。まいにち そらが くもって いて、せんたくものも なかなか かわきません。こうえんへ さんぽに いくことも すくなく なります。わたしは まえ、あめの きせつが あまり すきでは ありませんでした。',
        id: 'Bulan Juni di Jepang sangat banyak hari hujan. Setiap hari langit berawan dan jemuran pun sulit kering. Pergi berjalan-jalan ke taman juga menjadi jarang. Dulu saya tidak terlalu menyukai musim hujan.',
      },
      {
        jp: 'でも、ことしの ろくがつから、いえで えを かく しゅみを はじめました。そとへ でられない しゅうまつ、あめの おとを ききながら いろえんぴつで はなの えを かきます。しずかな おんがくも すこし かけます。あめの なかで きれいに さく あおい あじさいが だいすきに なりました。',
        id: 'Namun, sejak bulan Juni tahun ini, saya memulai hobi menggambar di rumah. Pada akhir pekan saat tidak bisa keluar, saya menggambar bunga dengan pensil warna sambil mendengarkan suara hujan. Saya juga memutar sedikit musik yang tenang. Saya jadi sangat menyukai bunga hydrangea biru yang mekar indah di tengah hujan.',
      },
      {
        jp: 'そとで あそぶのも たのしいですが、いえの なかで しずかに じかんを すごすのも いいです。きのう、かいた えを ともだちに みせたら、とても よろこんで くれました。ともだちは「つぎは わたしの いぬを かいて ください」と いいました。いまは あめの ひも すこし たのしみです。',
        id: 'Bermain di luar memang menyenangkan, tetapi menghabiskan waktu dengan tenang di dalam rumah juga bagus. Kemarin, saat saya memperlihatkan gambar yang saya buat kepada teman, ia sangat senang. Teman saya berkata, "Lain kali tolong gambar anjing saya, ya." Sekarang hari hujan pun agak saya nantikan.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは ことしの ろくがつから、なにを はじめましたか。',
        questionId: 'Apa yang dimulai penulis sejak bulan Juni tahun ini?',
        options: [
          'ギターを ひくこと',
          'あじさいを そだてること',
          'いえで えを かくこと',
          'あめの ひに さんぽすること',
        ],
        optionsId: [
          'Bermain gitar',
          'Menanam bunga hydrangea',
          'Menggambar di rumah',
          'Jalan-jalan di hari hujan',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan bahwa sejak bulan Juni tahun ini penulis memulai hobi menggambar di rumah (いえで えを かく しゅみを はじめました).',
      },
      {
        questionJp: 'どんな ときに はなの えを かきますか。',
        questionId: 'Kapan penulis menggambar bunga?',
        options: [
          'はれた ひの あさ',
          'そとへ でられない あめの しゅうまつ',
          'がっこうの やすみじかん',
          'よる ねる まえ',
        ],
        optionsId: [
          'Pagi di hari yang cerah',
          'Akhir pekan hujan saat tidak bisa keluar',
          'Jam istirahat di sekolah',
          'Malam sebelum tidur',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menjelaskan bahwa pada akhir pekan saat tidak bisa keluar, penulis menggambar bunga sambil mendengarkan suara hujan (そとへ でられない しゅうまつ、あめの おとを ききながら...).',
      },
      {
        questionJp: 'いま、わたしは あめの ひに ついて どう おもって いますか。',
        questionId: 'Sekarang, bagaimana perasaan penulis terhadap hari hujan?',
        options: [
          'すこし たのしみです。',
          'まえより もっと きらいです。',
          'とても つまらないです。',
          'かなしい きもちに なります。',
        ],
        optionsId: [
          'Agak menantikannya.',
          'Lebih tidak suka daripada sebelumnya.',
          'Sangat membosankan.',
          'Merasa sedih.',
        ],
        answerIdx: 0,
        exp: 'Kalimat terakhir paragraf ketiga menyebutkan sekarang penulis agak menantikan hari hujan juga (いまは あめの ひも すこし たのしみです).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Perbandingan Musim Panas di Jepang dan di Indonesia',
    titleJp: 'にほんと インドネシアの あつい きせつ',
    paragraphs: [
      {
        jp: 'わたしは インドネシアから にほんへ きて、いま いちねんはんに なります。いまは おおさかの がっこうで にほんごを べんきょうして います。にほんへ くる まえ、にほんの なつは インドネシアより すずしいと おもって いました。でも、じっさいに くらしてみると、にほんの なつも とても あつかったです。',
        id: 'Sudah satu setengah tahun sejak saya datang ke Jepang dari Indonesia. Sekarang saya belajar bahasa Jepang di sekolah di Osaka. Sebelum datang ke Jepang, saya mengira musim panas Jepang lebih sejuk daripada Indonesia. Namun, setelah benar-benar tinggal di sini, musim panas di Jepang ternyata juga sangat panas.',
      },
      {
        jp: 'インドネシアは いちねんじゅう あついですが、あめが ふると すこし すずしく なります。にほんの はちがつは たいようが とても つよくて、よるも なかなか すずしく なりません。まいにち つめたい みずや おちゃを たくさん のみます。でも、にほんには はると あきと ふゆが ありますから、きせつの へんかが おもしろいです。',
        id: 'Indonesia panas sepanjang tahun, tetapi jika hujan turun udara menjadi agak sejuk. Bulan Agustus di Jepang mataharinya sangat terik dan malam hari pun sulit menjadi sejuk. Setiap hari saya minum banyak air dingin dan teh. Namun, karena Jepang memiliki musim semi, gugur, dan dingin, perubahan musimnya menarik.',
      },
      {
        jp: 'あつい しゅうまつ、インドネシアでは かぞくと ショッピングモールへ よく いきました。すずしい たてものの なかで かいものしたり、ごはんを たべたり しました。にほんでは ともだちと うみへ いったり、よるの はなびを みたり します。どちらの くにの すごしかたも それぞれ たのしいです。',
        id: 'Pada akhir pekan yang panas, di Indonesia saya sering pergi ke mal bersama keluarga. Di dalam gedung yang sejuk kami berbelanja dan makan bersama. Di Jepang saya pergi ke laut bersama teman-teman atau melihat kembang api malam hari. Cara menghabiskan waktu di kedua negara masing-masing menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'にほんへ くる まえ、わたしは にほんの なつを どう おもって いましたか。',
        questionId: 'Sebelum datang ke Jepang, bagaimana anggapan penulis tentang musim panas Jepang?',
        options: [
          'インドネシアより ずっと あついと おもって いました。',
          'インドネシアより すずしいと おもって いました。',
          'まいにち ゆきが ふると おもって いました。',
          'あめが ぜんぜん ふらないと おもって いました。',
        ],
        optionsId: [
          'Mengira jauh lebih panas daripada Indonesia.',
          'Mengira lebih sejuk daripada Indonesia.',
          'Mengira salju turun setiap hari.',
          'Mengira hujan sama sekali tidak turun.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan sebelum datang ke Jepang, penulis mengira musim panas Jepang lebih sejuk daripada Indonesia (にほんの なつは インドネシアより すずしいと おもって いました).',
      },
      {
        questionJp: 'にほんの はちがつに ついて、ただしい ものは どれですか。',
        questionId: 'Manakah pernyataan yang benar tentang bulan Agustus di Jepang?',
        options: [
          'よるに なると すぐ さむくなります。',
          'たいようが あまり でません。',
          'たいようが つよくて、よるも なかなか すずしく なりません。',
          'いちねんじゅうで いちばん すずしいです。',
        ],
        optionsId: [
          'Begitu malam langsung menjadi dingin.',
          'Matahari jarang muncul.',
          'Mataharinya terik dan malam pun sulit menjadi sejuk.',
          'Paling sejuk sepanjang tahun.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menjelaskan bahwa bulan Agustus di Jepang mataharinya sangat terik dan malam hari pun sulit menjadi sejuk (たいようが とても つよくて、よるも なかなか すずしく なりません).',
      },
      {
        questionJp: 'にほんの あつい しゅうまつ、わたしは なにを しますか。',
        questionId: 'Pada akhir pekan yang panas di Jepang, apa yang dilakukan penulis?',
        options: [
          'かぞくと ショッピングモールへ いきます。',
          'いえで ずっと べんきょうします。',
          'やまへ スキーに いきます。',
          'ともだちと うみへ いったり、はなびを みたり します。',
        ],
        optionsId: [
          'Pergi ke mal bersama keluarga.',
          'Terus belajar di rumah.',
          'Pergi bermain ski ke gunung.',
          'Pergi ke laut bersama teman atau melihat kembang api.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyatakan di Jepang penulis pergi ke laut bersama teman atau melihat kembang api malam (ともだちと うみへ いったり、よるの はなびを みたり します).',
      },
    ],
    level: 'medium',
  },
];
