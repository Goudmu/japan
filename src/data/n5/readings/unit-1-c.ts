import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_1_C: QuizReadingRaw[] = [
  // =========================================================================
  // 1. Pesta Penyambutan Rekan Kerja Baru (medium)
  // =========================================================================
  {
    title: 'Pesta Penyambutan Rekan Kerja Baru',
    titleJp: '新しい同僚のかんげい会',
    paragraphs: [
      {
        jp: 'みなさん、こんにちは。今週の月曜日に、新しい会社員のリナさんがわたしたちの会社に入りました。リナさんはインドネシアから来ました。日本の生活はまだ一か月目ですが、日本語がとてもじょうずです。それで、今週の金曜日にリナさんのかんげい会をします。',
        id: 'Halo semuanya. Pada hari Senin minggu ini, karyawan baru bernama Rina bergabung dengan perusahaan kita. Rina berasal dari Indonesia. Kehidupannya di Jepang baru memasuki bulan pertama, tetapi bahasa Jepangnya sangat mahir. Oleh karena itu, hari Jumat minggu ini kita akan mengadakan pesta penyambutan untuk Rina.',
      },
      {
        jp: '場所はえきの近くの「さくらレストラン」です。時間はよる七時から九時までです。みんなでリナさんのじこしょうかいを聞いて、おいしい料理を食べます。一人三千円かかりますが、リナさんはお金をはらいません。飲み物もたくさんありますから、ぜひ来てください。',
        id: 'Tempatnya di "Restoran Sakura" dekat stasiun. Waktunya dari pukul 7 sampai pukul 9 malam. Kita semua akan mendengarkan perkenalan diri Rina dan makan hidangan lezat. Biayanya 3.000 yen per orang, tetapi Rina tidak membayar. Minuman juga tersedia banyak, jadi silakan datang.',
      },
      {
        jp: '会では、みんなでリナさんに小さいプレゼントをあげます。プレゼントは田中さんがデパートで買いますから、みなさんは買わなくてもいいです。来られない人は、木曜日のひるまでに田中さんに電話してください。田中さんの電話番号は090-1234-5678です。よろしくおねがいします。',
        id: 'Di acara tersebut, kita semua akan memberikan hadiah kecil kepada Rina. Hadiahnya akan dibeli oleh Tanaka di department store, jadi kalian semua tidak perlu membeli. Bagi yang tidak bisa datang, silakan menelepon Tanaka sebelum Kamis siang. Nomor telepon Tanaka adalah 090-1234-5678. Terima kasih atas perhatiannya.',
      },
    ],
    questions: [
      {
        questionJp: 'かんげい会はいつ、どこでありますか。',
        questionId: 'Kapan dan di mana pesta penyambutan diadakan?',
        options: [
          '月曜日のよる、会社であります。',
          '金曜日のよる、えきの近くのレストランであります。',
          '木曜日のひる、デパートであります。',
          '金曜日のひる、リナさんのうちであります。',
        ],
        optionsId: [
          'Senin malam, di perusahaan.',
          'Jumat malam, di restoran dekat stasiun.',
          'Kamis siang, di department store.',
          'Jumat siang, di rumah Rina.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 dan 2 menyebutkan pesta penyambutan diadakan Jumat malam pukul 19.00–21.00 di "Restoran Sakura" dekat stasiun.',
      },
      {
        questionJp: 'プレゼントについて、正しいのはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang hadiah?',
        options: [
          'みんなが自分でプレゼントを買います。',
          'リナさんがみんなにプレゼントをあげます。',
          '田中さんがデパートで買いますから、他の人は買わなくてもいいです。',
          'プレゼントはありません。',
        ],
        optionsId: [
          'Semua orang membeli hadiah sendiri.',
          'Rina memberikan hadiah kepada semua orang.',
          'Tanaka yang membeli di department store, jadi orang lain tidak perlu membeli.',
          'Tidak ada hadiah.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menjelaskan Tanaka akan membeli hadiah di department store sehingga orang lain tidak perlu membelinya.',
      },
      {
        questionJp: 'かんげい会に行けない人はどうしますか。',
        questionId: 'Apa yang harus dilakukan orang yang tidak bisa datang ke pesta penyambutan?',
        options: [
          '木曜日のひるまでに田中さんに電話します。',
          '金曜日のよるにリナさんに電話します。',
          '木曜日に三千円をはらいます。',
          'レストランに手紙を出します。',
        ],
        optionsId: [
          'Menelepon Tanaka sebelum Kamis siang.',
          'Menelepon Rina pada Jumat malam.',
          'Membayar 3.000 yen pada hari Kamis.',
          'Mengirim surat ke restoran.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyatakan bahwa orang yang tidak bisa hadir harus menelepon Tanaka sebelum Kamis siang.',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 2. Aturan Baru di Asrama Mahasiswa (hard)
  // =========================================================================
  {
    title: 'Aturan Baru di Asrama Mahasiswa',
    titleJp: 'りょうの新しいルール',
    paragraphs: [
      {
        jp: '学生のみなさんへ。四月から新しい学生がたくさんこのりょうに入りました。みんなが毎日気持ちよく生活するために、新しいルールを作りました。まず、となりのへやの人にあいさつをして、名前をおぼえましょう。こまったときは、おたがいに助け合うことが大切だと思います。',
        id: 'Kepada seluruh mahasiswa. Sejak bulan April, banyak mahasiswa baru masuk ke asrama ini. Agar semua orang dapat hidup dengan nyaman setiap hari, kami membuat aturan baru. Pertama, sapalah penghuni kamar sebelah dan ingatlah namanya. Saat kesulitan, saling membantu adalah hal yang penting.',
      },
      {
        jp: 'つぎに、友だちや家族をりょうによぶときのルールです。へやに友だちをよんでもいいですが、一かいのうけつけで友だちの名前と電話番号をかみに書いてください。友だちはよる九時までに帰らなければなりません。とまることはできませんから、気をつけてください。',
        id: 'Berikutnya adalah aturan saat mengundang teman atau keluarga ke asrama. Kalian boleh mengundang teman ke kamar, tetapi tulislah nama dan nomor telepon teman di kertas di resepsionis lantai satu. Teman harus pulang sebelum pukul 9 malam. Mereka tidak boleh menginap, jadi harap berhati-hati.',
      },
      {
        jp: 'さいごに、よる十時からのルールです。よる十時からは、大きい声で話したり、おんがくを大きい音で聞いたりしないでください。電話で話すときも、しずかに話しましょう。もしルールについて分からないことがあったら、いつでもかんりにんの佐藤さんに聞いてください。',
        id: 'Terakhir adalah aturan mulai pukul 10 malam. Mulai pukul 10 malam, jangan berbicara dengan suara keras atau mendengarkan musik dengan volume keras. Saat berbicara di telepon pun, berbicaralah dengan pelan. Jika ada hal yang tidak dimengerti tentang aturan ini, silakan tanyakan kapan saja kepada pengurus asrama, Sato.',
      },
    ],
    questions: [
      {
        questionJp: '友だちをりょうのへやによぶとき、何をしなければなりませんか。',
        questionId: 'Saat mengundang teman ke kamar asrama, apa yang harus dilakukan?',
        options: [
          'となりのへやの人にお金をはらいます。',
          'かんりにんのへやでいっしょに食事をします。',
          '一かいで友だちの住所だけを書きます。',
          '一かいのうけつけで友だちの名前と電話番号を書きます。',
        ],
        optionsId: [
          'Membayar uang kepada penghuni kamar sebelah.',
          'Makan bersama di kamar pengurus asrama.',
          'Hanya menulis alamat teman di lantai satu.',
          'Menulis nama dan nomor telepon teman di resepsionis lantai satu.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menjelaskan bahwa saat mengundang teman, penghuni harus menuliskan nama dan nomor telepon teman di resepsionis lantai satu.',
      },
      {
        questionJp: 'りょうに来た友だちは何時までに帰らなければなりませんか。',
        questionId: 'Pukul berapa paling lambat teman yang datang ke asrama harus pulang?',
        options: [
          'よる九時までです。',
          'よる十時までです。',
          '次の日の朝までです。',
          'よる八時までです。',
        ],
        optionsId: [
          'Sebelum pukul 9 malam.',
          'Sebelum pukul 10 malam.',
          'Sampai pagi hari berikutnya.',
          'Sebelum pukul 8 malam.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 dengan jelas menyebutkan 「友だちはよる九時までに帰らなければなりません」(teman harus pulang sebelum pukul 9 malam).',
      },
      {
        questionJp: 'よる十時からのルールとして、正しいのはどれですか。',
        questionId: 'Manakah yang benar sebagai aturan mulai pukul 10 malam?',
        options: [
          '電話で話してはいけません。',
          '友だちといっしょにおんがくを聞きます。',
          '大きい声で話したり、大きい音でおんがくを聞いたりしません。',
          'となりのへやの人にあいさつに行きます。',
        ],
        optionsId: [
          'Tidak boleh berbicara di telepon.',
          'Mendengarkan musik bersama teman.',
          'Tidak berbicara keras atau mendengarkan musik dengan volume keras.',
          'Pergi menyapa penghuni kamar sebelah.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 melarang berbicara keras dan memutar musik keras mulai pukul 10 malam, serta meminta berbicara pelan saat menelepon.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 3. Akhir Pekan Bersama Keluarga Kakak (hard)
  // =========================================================================
  {
    title: 'Akhir Pekan Bersama Keluarga Kakak',
    titleJp: 'あにの家族とのしゅうまつ',
    paragraphs: [
      {
        jp: '先週の土曜日と日曜日、わたしはあにの家族のうちへ行きました。あには大きいびょういんでいしゃをしています。あにのおくさんのゆみさんは、小学校の先生です。二人のあいだには、五さいの男の子がいます。名前はけんたといいます。',
        id: 'Sabtu dan Minggu minggu lalu, saya pergi ke rumah keluarga kakak laki-laki saya. Kakak bekerja sebagai dokter di rumah sakit besar. Istri kakak, Yumi, adalah guru sekolah dasar. Di antara mereka berdua ada seorang anak laki-laki berusia lima tahun. Namanya Kenta.',
      },
      {
        jp: '土曜日の朝、わたしは電車で一時間かけてあにのうちへ行きました。駅まであにが車でむかえに来てくれました。ひるごはんは、ゆみさんが作ったカレーを食べました。午後、わたしたちは近くの公園へ行って、けんたくんとサッカーをしました。けんたくんはとても元気で、一時間ぐらい走っていました。',
        id: 'Sabtu pagi, saya pergi ke rumah kakak naik kereta selama satu jam. Kakak datang menjemput saya ke stasiun dengan mobil. Untuk makan siang, kami makan kari buatan Yumi. Sore harinya, kami pergi ke taman terdekat dan bermain sepak bola bersama Kenta. Kenta sangat bersemangat dan berlari sekitar satu jam.',
      },
      {
        jp: '日曜日の朝は、みんなでパンとコーヒーの朝ごはんを食べました。わたしはあにの家族におみやげのおかしをあげて、けんたくんにえほんをあげました。けんたくんは「ありがとう」と言って、とてもよろこびました。帰るとき、ゆみさんから手作りのクッキーをもらいました。とても楽しいしゅうまつでした。',
        id: 'Minggu pagi, kami semua sarapan roti dan kopi. Saya memberikan kue oleh-oleh kepada keluarga kakak, dan memberikan buku bergambar kepada Kenta. Kenta berkata "terima kasih" dan sangat senang. Saat pulang, saya menerima kue kering buatan tangan dari Yumi. Itu adalah akhir pekan yang sangat menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'あにのおくさんの仕事は何ですか。',
        questionId: 'Apa pekerjaan istri kakak laki-laki?',
        options: [
          '小学校の先生です。',
          'びょういんのいしゃです。',
          'パン屋のてんいんです。',
          '会社のじむいんです。',
        ],
        optionsId: [
          'Guru sekolah dasar.',
          'Dokter di rumah sakit.',
          'Pegawai toko roti.',
          'Staf administrasi perusahaan.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan istri kakak bernama Yumi dan bekerja sebagai guru sekolah dasar (小学校の先生).',
      },
      {
        questionJp: '土曜日の午後、わたしたちは何をしましたか。',
        questionId: 'Apa yang kami lakukan pada Sabtu sore?',
        options: [
          '駅へ車で買いものに行きました。',
          'うちでクッキーを作りました。',
          'カレーを食べてから、えほんを読みました。',
          '近くの公園でけんたくんとサッカーをしました。',
        ],
        optionsId: [
          'Pergi berbelanja ke stasiun dengan mobil.',
          'Membuat kue kering di rumah.',
          'Setelah makan kari, membaca buku bergambar.',
          'Bermain sepak bola bersama Kenta di taman terdekat.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyebutkan bahwa pada Sabtu sore mereka pergi ke taman terdekat dan bermain sepak bola bersama Kenta.',
      },
      {
        questionJp: '帰るとき、わたしはだれから何をもらいましたか。',
        questionId: 'Saat pulang, saya menerima apa dan dari siapa?',
        options: [
          'あにからえほんをもらいました。',
          'ゆみさんから手作りのクッキーをもらいました。',
          'けんたくんからおみやげのおかしをもらいました。',
          'あにからコーヒーをもらいました。',
        ],
        optionsId: [
          'Menerima buku bergambar dari kakak laki-laki.',
          'Menerima kue kering buatan tangan dari Yumi.',
          'Menerima kue oleh-oleh dari Kenta.',
          'Menerima kopi dari kakak laki-laki.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyatakan 「帰るとき、ゆみさんから手作りのクッキーをもらいました」(Saat pulang, saya menerima kue kering buatan tangan dari Yumi).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 4. Undangan Ulang Tahun ke Rumah Yuki (hard)
  // =========================================================================
  {
    title: 'Undangan Ulang Tahun ke Rumah Yuki',
    titleJp: 'ゆきさんのたんじょうびのしょうたい',
    paragraphs: [
      {
        jp: 'アンディさんへ。元気ですか。来週の日曜日、わたしのうちでたんじょうびパーティーをします。大学のクラスメートが四人と、わたしのいもうとが来ます。アンディさんもぜひ来てください。時間は午後一時から五時までです。',
        id: 'Kepada Andi. Apa kabar? Minggu depan, saya akan mengadakan pesta ulang tahun di rumah saya. Empat teman sekelas di universitas dan adik perempuan saya akan datang. Andi juga silakan datang ya. Waktunya dari pukul 1 sampai pukul 5 sore.',
      },
      {
        jp: 'わたしのうちの住所は「みどり町二の五」です。みどり駅からあるいて八分ぐらいかかります。駅の北口を出て、まっすぐ行くと、大きいゆうびんきょくがあります。そのかどを右にまがって、三つ目の白い家がわたしのうちです。もし道が分からなかったら、080-5555-3210に電話してください。',
        id: 'Alamat rumah saya adalah "Midori-cho 2-5". Dari Stasiun Midori memakan waktu sekitar 8 menit berjalan kaki. Keluar dari pintu utara stasiun dan jalan lurus, lalu ada kantor pos besar. Belok kanan di sudut itu, rumah putih ketiga adalah rumah saya. Kalau tidak tahu jalannya, silakan telepon ke 080-5555-3210.',
      },
      {
        jp: '料理とケーキは、わたしといもうとがいっしょに作りますから、食べ物を持ってこなくてもいいです。でも、すきな飲み物を一つ持ってきてくれるとうれしいです。いもうとはインドネシアの音楽がすきなので、アンディさんに会うのを楽しみにしています。返事を待っています。ゆきより。',
        id: 'Masakan dan kue akan saya buat bersama adik perempuan saya, jadi tidak perlu membawa makanan. Namun, saya akan senang kalau kamu membawakan satu minuman kesukaanmu. Adik saya suka musik Indonesia, jadi dia sangat menantikan bertemu Andi. Saya tunggu balasannya. Dari Yuki.',
      },
    ],
    questions: [
      {
        questionJp: 'ゆきさんのうちはどこにありますか。',
        questionId: 'Di mana letak rumah Yuki?',
        options: [
          'みどり駅の南口からあるいて五分のところです。',
          'ゆうびんきょくのかどを左にまがったところです。',
          'ゆうびんきょくのかどを右にまがって、三つ目の白い家です。',
          '大学のとなりの大きいアパートです。',
        ],
        optionsId: [
          '5 menit jalan kaki dari pintu selatan Stasiun Midori.',
          'Belok kiri di sudut kantor pos.',
          'Belok kanan di sudut kantor pos, rumah putih ketiga.',
          'Apartemen besar di sebelah universitas.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menjelaskan jalan dari pintu utara Stasiun Midori: lurus sampai kantor pos besar, belok kanan di sudut itu, rumah putih ketiga.',
      },
      {
        questionJp: 'アンディさんはパーティーに何を持っていくといいですか。',
        questionId: 'Apa yang sebaiknya Andi bawa ke pesta?',
        options: [
          '手作りのケーキです。',
          'すきな飲み物を一つです。',
          'インドネシアの料理です。',
          '何も持っていかなくてもいいです。',
        ],
        optionsId: [
          'Kue buatan tangan.',
          'Satu minuman kesukaan.',
          'Masakan Indonesia.',
          'Tidak perlu membawa apa pun.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyatakan makanan dan kue sudah disiapkan, tetapi Yuki senang jika Andi membawa satu minuman kesukaannya.',
      },
      {
        questionJp: 'ゆきさんのいもうとはどうしてアンディさんに会いたいですか。',
        questionId: 'Mengapa adik perempuan Yuki ingin bertemu Andi?',
        options: [
          'アンディさんと同じ大学だからです。',
          'アンディさんに料理をならいたいからです。',
          'アンディさんの電話番号を知りたいからです。',
          'インドネシアの音楽がすきだからです。',
        ],
        optionsId: [
          'Karena satu universitas dengan Andi.',
          'Karena ingin belajar memasak dari Andi.',
          'Karena ingin tahu nomor telepon Andi.',
          'Karena menyukai musik Indonesia.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyebutkan 「いもうとはインドネシアの音楽がすきなので、アンディさんに会うのを楽しみにしています」.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 5. Pertemuan Pertama dengan Orang Tua Pacar (hard)
  // =========================================================================
  {
    title: 'Pertemuan Pertama dengan Orang Tua Pacar',
    titleJp: 'かれのりょうしんとの初めての食事',
    paragraphs: [
      {
        jp: '今週の日曜日、わたしは初めてかれのりょうしんに会います。かれの名前はたけしさんです。たけしさんのお父さんはけいかんで、毎日とてもいそがしいです。お母さんは駅の近くの花屋でてんいんをしています。二人ともやさしい人だとたけしさんが言っていました。',
        id: 'Minggu ini, saya akan bertemu orang tua pacar saya untuk pertama kalinya. Nama pacar saya adalah Takeshi. Ayah Takeshi adalah seorang polisi dan sangat sibuk setiap hari. Ibunya bekerja sebagai pegawai di toko bunga dekat stasiun. Takeshi mengatakan bahwa mereka berdua orang yang baik hati.',
      },
      {
        jp: '日曜日のひる、わたしたちはたけしさんのうちでいっしょに食事をします。それで、きのうの午後、わたしはデパートへおみやげを買いに行きました。お母さんはお茶がすきなので、おいしい日本茶をえらびました。お父さんはあまい物がすきだと聞きましたから、有名なお店のわがしも買いました。',
        id: 'Minggu siang, kami akan makan bersama di rumah Takeshi. Oleh karena itu, kemarin sore saya pergi ke department store untuk membeli oleh-oleh. Karena ibunya suka teh, saya memilih teh Jepang yang enak. Saya mendengar ayahnya suka makanan manis, jadi saya juga membeli kue tradisional Jepang dari toko terkenal.',
      },
      {
        jp: '今、わたしは少していねいな日本語でじこしょうかいをれんしゅうしています。自分の仕事や家族のこと、しゅみのことなどを分かりやすく話したいです。初めて会うので、今とてもきんちょうしています。でも、りょうしんとなかよくなりたいですから、えがおであいさつしようと思います。',
        id: 'Sekarang saya sedang berlatih perkenalan diri dengan bahasa Jepang yang agak sopan. Saya ingin menceritakan pekerjaan, keluarga, dan hobi saya dengan mudah dipahami. Karena baru pertama kali bertemu, sekarang saya sangat gugup. Namun, karena ingin akrab dengan orang tuanya, saya berniat menyapa dengan senyuman.',
      },
    ],
    questions: [
      {
        questionJp: 'たけしさんのお父さんとお母さんの仕事は何ですか。',
        questionId: 'Apa pekerjaan ayah dan ibu Takeshi?',
        options: [
          'お父さんはいしゃで、お母さんは先生です。',
          'お父さんはけいかんで、お母さんは花屋のてんいんです。',
          'お父さんは会社員で、お母さんはデパートのてんいんです。',
          'お父さんは花屋のてんいんで、お母さんはけいかんです。',
        ],
        optionsId: [
          'Ayahnya dokter, ibunya guru.',
          'Ayahnya polisi, ibunya pegawai toko bunga.',
          'Ayahnya karyawan perusahaan, ibunya pegawai department store.',
          'Ayahnya pegawai toko bunga, ibunya polisi.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menjelaskan ayah Takeshi adalah polisi (けいかん) dan ibunya pegawai toko bunga dekat stasiun (花屋のてんいん).',
      },
      {
        questionJp: 'わたしはきのうデパートで何を買いましたか。',
        questionId: 'Apa yang saya beli di department store kemarin?',
        options: [
          'きれいな花とコーヒーを買いました。',
          '日本茶だけ買いました。',
          'わがしと花を買いました。',
          '日本茶と有名なお店のわがしを買いました。',
        ],
        optionsId: [
          'Membeli bunga yang indah dan kopi.',
          'Hanya membeli teh Jepang.',
          'Membeli kue tradisional dan bunga.',
          'Membeli teh Jepang dan kue tradisional dari toko terkenal.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyebutkan saya membeli teh Jepang untuk ibunya dan kue tradisional Jepang (わがし) dari toko terkenal untuk ayahnya.',
      },
      {
        questionJp: 'わたしはどうして今きんちょうしていますか。',
        questionId: 'Mengapa saya merasa gugup sekarang?',
        options: [
          'かれのりょうしんに初めて会うからです。',
          '日本語がぜんぜん話せないからです。',
          'おみやげをまだ買っていないからです。',
          '日曜日に雨がふるからです。',
        ],
        optionsId: [
          'Karena baru pertama kali bertemu orang tua pacar.',
          'Karena tidak bisa berbahasa Jepang sama sekali.',
          'Karena belum membeli oleh-oleh.',
          'Karena hari Minggu akan turun hujan.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyebutkan 「初めて会うので、今とてもきんちょうしています」(Karena bertemu pertama kali, sekarang saya sangat gugup).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 6. Pengumuman Klub Bahasa Jepang di Kampus (hard)
  // =========================================================================
  {
    title: 'Pengumuman Klub Bahasa Jepang di Kampus',
    titleJp: '大学の日本語クラブのお知らせ',
    paragraphs: [
      {
        jp: 'みなさん、こんにちは。大学の「日本語クラブ」のお知らせです。五月十日の土曜日に、日本の学生と外国の学生のこうりゅう会を開きます。新しい友だちを作りたい人や、もっと日本語で話したい人は、だれでもさんかできます。時間は午後二時から四時半までで、場所は大学のかふぇです。',
        id: 'Halo semuanya. Ini pengumuman dari "Klub Bahasa Jepang" universitas. Pada hari Sabtu, 10 Mei, kami akan mengadakan acara pertukaran mahasiswa Jepang dan mahasiswa asing. Siapa pun yang ingin mencari teman baru atau ingin lebih banyak berbicara bahasa Jepang dapat berpartisipasi. Waktunya pukul 14.00–16.30 di kafe universitas.',
      },
      {
        jp: 'はじめの一時間は、五人のグループになって、じこしょうかいをします。自分の国や家族、しょうらいなりたい仕事などについて話しましょう。そのあとで、みんなでおかしを食べながら、日本のゲームをします。さんかするお金は五百円ですが、一年生は三百円です。',
        id: 'Pada jam pertama, kita akan membentuk kelompok beranggotakan lima orang dan melakukan perkenalan diri. Mari berbicara tentang negara asal, keluarga, pekerjaan impian di masa depan, dan lainnya. Setelah itu, sambil makan camilan bersama, kita akan bermain permainan Jepang. Biaya partisipasi adalah 500 yen, tetapi mahasiswa tahun pertama 300 yen.',
      },
      {
        jp: 'さんかしたい人は、五月七日の水曜日までに申し込んでください。大学の二かいにある事務所で、名前と電話番号と学年を紙に書いて出してください。しつもんがある人は、クラブの先生の鈴木先生にメールをしてください。たくさんの人のさんかを待っています。',
        id: 'Bagi yang ingin berpartisipasi, silakan mendaftar sebelum hari Rabu, 7 Mei. Tulislah nama, nomor telepon, dan tingkat kelas di kertas lalu serahkan di kantor lantai dua universitas. Bagi yang memiliki pertanyaan, silakan kirim email kepada pembimbing klub, Pak Suzuki. Kami menantikan partisipasi banyak orang.',
      },
    ],
    questions: [
      {
        questionJp: '一年生がこうりゅう会にさんかするとき、いくら払いますか。',
        questionId: 'Berapa biaya yang dibayar mahasiswa tahun pertama saat mengikuti acara pertukaran ini?',
        options: [
          '無料です。',
          '五百円です。',
          '三百円です。',
          '千円です。',
        ],
        optionsId: [
          'Gratis.',
          '500 yen.',
          '300 yen.',
          '1.000 yen.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan 「さんかするお金は五百円ですが、一年生は三百円です」(Biayanya 500 yen, tetapi mahasiswa tahun pertama 300 yen).',
      },
      {
        questionJp: 'こうりゅう会では何をしますか。',
        questionId: 'Apa yang dilakukan dalam acara pertukaran tersebut?',
        options: [
          'グループでじこしょうかいをしてから、おかしを食べてゲームをします。',
          '日本語のテストを受けてから、かふぇで勉強します。',
          '鈴木先生の授業を聞いてから、レストランへ行きます。',
          '一人で国の料理を作って、みんなにあげます。',
        ],
        optionsId: [
          'Perkenalan diri dalam kelompok, lalu makan camilan dan bermain game.',
          'Mengikuti tes bahasa Jepang, lalu belajar di kafe.',
          'Mendengarkan kuliah Pak Suzuki, lalu pergi ke restoran.',
          'Memasak makanan negara asal sendiri lalu membagikannya kepada semua orang.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menjelaskan jam pertama adalah perkenalan diri dalam kelompok berlima, dilanjutkan makan camilan dan bermain permainan Jepang.',
      },
      {
        questionJp: 'さんかしたい人は、いつまでにどこで申し込みますか。',
        questionId: 'Paling lambat kapan dan di mana orang yang ingin ikut harus mendaftar?',
        options: [
          '五月十日までに、大学のかふぇで申し込みます。',
          '五月七日までに、鈴木先生に電話で申し込みます。',
          '五月十日までに、一かいの事務所で申し込みます。',
          '五月七日までに、二かいの事務所で紙を出して申し込みます。',
        ],
        optionsId: [
          'Sebelum 10 Mei, mendaftar di kafe universitas.',
          'Sebelum 7 Mei, mendaftar via telepon kepada Pak Suzuki.',
          'Sebelum 10 Mei, mendaftar di kantor lantai satu.',
          'Sebelum 7 Mei, menyerahkan kertas pendaftaran di kantor lantai dua.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyebutkan pendaftaran paling lambat Rabu, 7 Mei dengan menyerahkan kertas berisi nama, nomor telepon, dan tingkat kelas di kantor lantai dua.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 7. Hadiah Perpisahan untuk Guru Yamada (hard)
  // =========================================================================
  {
    title: 'Hadiah Perpisahan untuk Guru Yamada',
    titleJp: '山田先生へのおわかれのプレゼント',
    paragraphs: [
      {
        jp: 'わたしたちの日本語の先生の山田先生は、来月べつの学校へ行くことになりました。先生はとてもしんせつで、いつも分かりやすくおしえてくれました。だから、クラスの十二人みんなで、先生におわかれのプレゼントをあげることにしました。きのうの授業のあとで、みんなと教室で話し合いました。',
        id: 'Guru bahasa Jepang kami, Pak Yamada, akan pindah ke sekolah lain bulan depan. Beliau sangat ramah dan selalu mengajar kami dengan mudah dipahami. Karena itu, kami berdua belas di kelas memutuskan untuk memberikan hadiah perpisahan kepada beliau. Setelah pelajaran kemarin, kami berdiskusi bersama di ruang kelas.',
      },
      {
        jp: 'はじめ、ネクタイやとけいがいいという意見がありました。でも、先生は毎日コーヒーを飲むのがすきだと知っていますから、きれいなコーヒーカップのセットに決めました。お金は一人五百円ずつあつめます。カップは、あしたの午後、わたしとマリアさんで買いに行きます。',
        id: 'Awalnya ada pendapat bahwa dasi atau jam tangan bagus. Namun, karena kami tahu beliau suka minum kopi setiap hari, kami memutuskan set cangkir kopi yang bagus. Uangnya dikumpulkan 500 yen per orang. Cangkir tersebut akan dibeli oleh saya dan Maria besok sore.',
      },
      {
        jp: 'プレゼントといっしょに、大きいカードもわたすつもりです。クラスの全員が、カードに自分の名前と感謝のメッセージを書きます。今週の金曜日のさいごの授業のあとで、みんなで「先生、ありがとうございました」と言ってプレゼントをあげます。先生がよろこんでくれるといいなと思います。',
        id: 'Bersama hadiah itu, kami juga berencana menyerahkan sebuah kartu besar. Semua anggota kelas akan menulis nama masing-masing dan pesan terima kasih di kartu tersebut. Setelah pelajaran terakhir hari Jumat minggu ini, kami semua akan mengucapkan "Terima kasih, Pak" dan memberikan hadiahnya. Semoga beliau senang menerimanya.',
      },
    ],
    questions: [
      {
        questionJp: 'クラスのみんなはなぜ山田先生にプレゼントをあげますか。',
        questionId: 'Mengapa teman-teman sekelas memberikan hadiah kepada Pak Yamada?',
        options: [
          '先生が来月べつの学校へ行くからです。',
          '先生が来月たんじょうびだからです。',
          '先生が新しい会社に入るからです。',
          '先生が外国へ旅行に行くからです。',
        ],
        optionsId: [
          'Karena beliau pindah ke sekolah lain bulan depan.',
          'Karena beliau berulang tahun bulan depan.',
          'Karena beliau masuk ke perusahaan baru.',
          'Karena beliau pergi berwisata ke luar negeri.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan Pak Yamada akan pindah ke sekolah lain bulan depan, sehingga kelas memutuskan memberi hadiah perpisahan.',
      },
      {
        questionJp: 'みんなは何をプレゼントに決めましたか。',
        questionId: 'Apa yang diputuskan semua orang sebagai hadiah?',
        options: [
          'ネクタイです。',
          'とけいです。',
          'コーヒーカップのセットです。',
          'コーヒーまめとおかしです。',
        ],
        optionsId: [
          'Dasi.',
          'Jam tangan.',
          'Set cangkir kopi.',
          'Biji kopi dan kue.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan bahwa karena Pak Yamada suka minum kopi setiap hari, mereka memutuskan membeli set cangkir kopi.',
      },
      {
        questionJp: 'プレゼントはいつ山田先生にあげますか。',
        questionId: 'Kapan hadiah itu diberikan kepada Pak Yamada?',
        options: [
          'あしたの午後です。',
          '今週の金曜日のさいごの授業のあとです。',
          '来月の月曜日です。',
          'きのうの授業のあとです。',
        ],
        optionsId: [
          'Besok sore.',
          'Setelah pelajaran terakhir hari Jumat minggu ini.',
          'Hari Senin bulan depan.',
          'Setelah pelajaran kemarin.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyatakan hadiah akan diberikan setelah pelajaran terakhir pada hari Jumat minggu ini.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 8. Sehari Membantu di Toko Roti Bibi (hard)
  // =========================================================================
  {
    title: 'Sehari Membantu di Toko Roti Bibi',
    titleJp: 'おばのパン屋での一日',
    paragraphs: [
      {
        jp: 'わたしのおばは、町の小さいパン屋ではたらいています。いつもはおばといとこの二人で店をしていますが、先週の土曜日、いとこがかぜをひいて休みました。それで、おばから電話があって、「よかったら手伝ってくれない？」と言われました。わたしは土曜日に予定がありませんでしたから、朝七時から店へ行きました。',
        id: 'Bibi saya bekerja di sebuah toko roti kecil di kota. Biasanya bibi dan sepupu saya berdua menjaga toko, tetapi Sabtu lalu sepupu saya masuk angin dan beristirahat. Karena itu, bibi menelepon saya dan berkata, "Kalau bisa, mau bantu tidak?" Karena tidak ada rencana hari Sabtu, saya pergi ke toko sejak pukul 7 pagi.',
      },
      {
        jp: '店は朝八時に開きます。わたしの仕事は、お客さんに「いらっしゃいませ」とあいさつをして、パンをふくろに入れてお金をもらうことでした。朝早くから、町のいろいろな人が買いに来ました。近くのこうばんのけいかんや、びょういんのいしゃも毎朝ここへ来るそうです。みんなとてもしんせつで、わたしに「がんばってね」と言ってくれました。',
        id: 'Toko buka pukul 8 pagi. Pekerjaan saya adalah menyapa pelanggan dengan "selamat datang", memasukkan roti ke kantong, dan menerima pembayaran. Sejak pagi buta, berbagai orang di kota datang membeli. Polisi dari pos polisi terdekat dan dokter rumah sakit pun kabarnya datang ke sini setiap pagi. Semuanya sangat ramah dan menyemangati saya.',
      },
      {
        jp: 'ひるごろは一番いそがしくて、少しつかれましたが、とてもおもしろかったです。夕方五時に仕事がおわりました。おばは「本当にありがとう。とても助かったよ」と言って、あたたかいパンをたくさんくれました。家に帰ってから、父と母といっしょにおいしいパンを食べました。また機会があったら手伝いたいと思います。',
        id: 'Sekitar siang hari adalah waktu paling sibuk dan saya sedikit lelah, tetapi sangat menyenangkan. Pukul 5 sore pekerjaan selesai. Bibi berkata "Terima kasih banyak, sangat terbantu" dan memberi saya banyak roti hangat. Setelah pulang ke rumah, saya makan roti yang lezat itu bersama ayah dan ibu. Jika ada kesempatan lagi, saya ingin membantu lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはなぜ先週の土曜日におばの店を手伝いましたか。',
        questionId: 'Mengapa saya membantu di toko bibi pada hari Sabtu lalu?',
        options: [
          'おばがかぜをひいたからです。',
          'パンの作り方をならいたかったからです。',
          'お金がたくさんほしかったからです。',
          'いとこがかぜをひいて休んだからです。',
        ],
        optionsId: [
          'Karena bibi masuk angin.',
          'Karena ingin belajar cara membuat roti.',
          'Karena ingin mendapat banyak uang.',
          'Karena sepupu masuk angin dan beristirahat.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menjelaskan sepupu yang biasanya membantu di toko sedang masuk angin dan beristirahat, sehingga bibi meminta bantuan.',
      },
      {
        questionJp: 'わたしがパン屋でした仕事は何ですか。',
        questionId: 'Apa pekerjaan yang saya lakukan di toko roti?',
        options: [
          '朝早くパンをやくことです。',
          'あいさつをして、パンをふくろに入れてお金をもらうことです。',
          'びょういんやこうばんへパンをはこぶことです。',
          '店のそうじだけをすることです。',
        ],
        optionsId: [
          'Memanggang roti pagi-pagi sekali.',
          'Menyapa pelanggan, memasukkan roti ke kantong, dan menerima pembayaran.',
          'Mengantarkan roti ke rumah sakit dan pos polisi.',
          'Hanya membersihkan toko.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyebutkan tugas saya adalah menyapa pelanggan, memasukkan roti ke dalam kantong, dan menerima pembayaran.',
      },
      {
        questionJp: '仕事がおわったあと、わたしはどうしましたか。',
        questionId: 'Setelah pekerjaan selesai, apa yang saya lakukan?',
        options: [
          'いとこのうちへパンを持っていきました。',
          'おばといっしょにレストランへ行きました。',
          'おばからもらったパンを家で父と母と食べました。',
          'けいかんといっしょに家に帰りました。',
        ],
        optionsId: [
          'Membawa roti ke rumah sepupu.',
          'Pergi ke restoran bersama bibi.',
          'Makan roti pemberian bibi di rumah bersama ayah dan ibu.',
          'Pulang ke rumah bersama polisi.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyatakan setelah pulang ke rumah, saya makan roti hangat pemberian bibi bersama ayah dan ibu.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 9. Rencana Liburan Musim Panas Keluarga Besar (hard)
  // =========================================================================
  {
    title: 'Rencana Liburan Musim Panas Keluarga Besar',
    titleJp: '家族の夏休みの計画',
    paragraphs: [
      {
        jp: 'わたしの家族は五人です。父、母、会社員のあね、高校生のわたしのほかに、中学生のおとうとがいます。今年の八月に、家族みんなで四日間の旅行をすることになりました。きのうの夜、みんなでリビングに集まって、どこへ行くか話し合いました。',
        id: 'Keluarga saya beranggotakan lima orang. Selain ayah, ibu, kakak perempuan yang karyawan, dan saya yang siswa SMA, ada adik laki-laki yang siswa SMP. Bulan Agustus tahun ini, keluarga kami sepakat berwisata selama empat hari. Tadi malam, kami semua berkumpul di ruang keluarga dan berdiskusi ke mana akan pergi.',
      },
      {
        jp: 'おとうとは海でおよぎたいから沖縄がいいと言いましたが、父は「八月の沖縄はとてもあついよ」と言いました。それで、すずしくて食べ物がおいしい北海道へ行くことにしました。北海道には母のお姉さん、つまりわたしのおばが住んでいます。久しぶりにみんなでおばに会うのも大きな理由です。',
        id: 'Adik laki-laki bilang Okinawa bagus karena ia ingin berenang di laut, tetapi ayah berkata, "Okinawa di bulan Agustus sangat panas." Karena itu, kami memutuskan pergi ke Hokkaido yang sejuk dan makanannya enak. Di Hokkaido tinggal kakak perempuan ibu, yaitu bibi saya. Bertemu bibi setelah sekian lama juga menjadi alasan besarnya.',
      },
      {
        jp: 'あねは仕事でインターネットをよく使いますから、ひこうきとホテルのよやくをしてくれることになりました。母はさっそく北海道のおばに電話をして、八月の予定と住所をかくにんしました。わたしとおとうとは、旅行のガイドブックを読んで、行きたい場所をさがします。夏休みが今からとても楽しみです。',
        id: 'Karena kakak perempuan sering menggunakan internet dalam pekerjaannya, ia yang akan memesan tiket pesawat dan hotel. Ibu segera menelepon bibi di Hokkaido untuk memastikan jadwal bulan Agustus dan alamatnya. Saya dan adik laki-laki akan membaca buku panduan wisata untuk mencari tempat yang ingin dikunjungi. Sejak sekarang saya sangat menantikan liburan musim panas.',
      },
    ],
    questions: [
      {
        questionJp: '家族はどうして北海道へ行くことにしましたか。',
        questionId: 'Mengapa keluarga memutuskan pergi ke Hokkaido?',
        options: [
          '海でおよぎたいからです。',
          'すずしくて食べ物がおいしく、おばも住んでいるからです。',
          'ひこうきのきっぷが一番安いからです。',
          'あねの会社が北海道にあるからです。',
        ],
        optionsId: [
          'Karena ingin berenang di laut.',
          'Karena sejuk, makanannya enak, dan bibi juga tinggal di sana.',
          'Karena tiket pesawatnya paling murah.',
          'Karena perusahaan kakak perempuan ada di Hokkaido.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menjelaskan Hokkaido dipilih karena sejuk, makanannya enak, dan bibi (kakak ibu) tinggal di sana.',
      },
      {
        questionJp: 'ひこうきとホテルのよやくはだれがしますか。',
        questionId: 'Siapa yang akan memesan pesawat dan hotel?',
        options: [
          '会社員のあねです。',
          '父です。',
          '母です。',
          'わたしとおとうとです。',
        ],
        optionsId: [
          'Kakak perempuan yang karyawan.',
          'Ayah.',
          'Ibu.',
          'Saya dan adik laki-laki.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyebutkan kakak perempuan yang sering memakai internet dalam pekerjaannya akan memesan tiket pesawat dan hotel.',
      },
      {
        questionJp: '母は北海道のおばに電話をして、何をかくにんしましたか。',
        questionId: 'Ibu menelepon bibi di Hokkaido untuk memastikan apa?',
        options: [
          'おいしいレストランの名前です。',
          'ホテルのねだんです。',
          '北海道の天気です。',
          '八月の予定と住所です。',
        ],
        optionsId: [
          'Nama restoran yang enak.',
          'Harga hotel.',
          'Cuaca di Hokkaido.',
          'Jadwal bulan Agustus dan alamatnya.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyebutkan 「母はさっそく北海道のおばに電話をして、八月の予定と住所をかくにんしました」.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 10. Tukar Hadiah Akhir Tahun di Kantor (hard)
  // =========================================================================
  {
    title: 'Tukar Hadiah Akhir Tahun di Kantor',
    titleJp: '会社の年末プレゼント交換',
    paragraphs: [
      {
        jp: 'わたしの会社では、毎年十二月のさいごの金曜日に「年末パーティー」と「プレゼント交換」をします。会社の同僚二十人がみんなさんかします。ルールはかんたんです。二千円までのプレゼントを買って、だれが買ったか分からないように紙でつつみます。そして、中に自分の名前を書いた小さいカードを入れます。',
        id: 'Di perusahaan saya, setiap tahun pada hari Jumat terakhir bulan Desember diadakan "Pesta Akhir Tahun" dan "Tukar Hadiah". Dua puluh rekan kerja di perusahaan semuanya ikut serta. Aturannya sederhana. Beli hadiah maksimal 2.000 yen, lalu bungkus dengan kertas agar tidak ketahuan siapa yang membelinya. Kemudian, masukkan kartu kecil bertuliskan nama sendiri di dalamnya.',
      },
      {
        jp: 'わたしは今年、あたたかい色のマフラーを買いました。男の人でも女の人でも使えるデザインをえらびました。パーティーでは、音楽に合わせてみんなでプレゼントをとなりの人にわたしました。音楽が止まったときに手に持っていたプレゼントが自分のものになります。わたしは佐藤ぶちょうのプレゼントをもらいました。',
        id: 'Tahun ini saya membeli syal berwarna hangat. Saya memilih desain yang bisa dipakai baik oleh laki-laki maupun perempuan. Di pesta, sambil diiringi musik, semua orang mengoper hadiah ke orang di sebelahnya. Hadiah yang dipegang saat musik berhenti menjadi milik sendiri. Saya mendapatkan hadiah dari Kepala Bagian Sato.',
      },
      {
        jp: 'はこを開けると、きれいな青いマグカップとおいしい紅茶が入っていました。カードには「一年間おつかれさまでした。来年もいっしょにがんばりましょう」と書いてありました。わたしが買ったマフラーは、となりの席の木村さんがもらって、とてもよろこんでくれました。同僚ともっとなかよくなれて、すばらしい夜でした。',
        id: 'Saat membuka kotaknya, di dalamnya ada cangkir mug biru yang cantik dan teh hitam yang enak. Di kartunya tertulis, "Terima kasih atas kerja keras selama setahun ini. Mari berjuang bersama lagi tahun depan." Syal yang saya beli diterima oleh Kimura yang duduk di sebelah saya, dan ia sangat senang. Malam yang luar biasa karena bisa menjadi lebih akrab dengan rekan kerja.',
      },
    ],
    questions: [
      {
        questionJp: 'プレゼント交換のルールとして、正しいのはどれですか。',
        questionId: 'Manakah yang benar sebagai aturan tukar hadiah?',
        options: [
          '五千円以上のプレゼントを買わなければなりません。',
          '自分の名前はカードに書きません。',
          '二千円までのプレゼントを買って、名前を書いたカードを中に入れます。',
          'プレゼントは紙でつつまなくてもいいです。',
        ],
        optionsId: [
          'Harus membeli hadiah di atas 5.000 yen.',
          'Tidak menuliskan nama sendiri di kartu.',
          'Membeli hadiah maksimal 2.000 yen dan memasukkan kartu bertuliskan nama di dalamnya.',
          'Hadiah tidak perlu dibungkus kertas.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menjelaskan aturan tukar hadiah: maksimal 2.000 yen, dibungkus kertas agar tidak terlihat, dan memasukkan kartu bertuliskan nama sendiri.',
      },
      {
        questionJp: 'わたしはだれから何をもらいましたか。',
        questionId: 'Saya menerima apa dan dari siapa?',
        options: [
          '木村さんからマフラーをもらいました。',
          '佐藤ぶちょうからコーヒーをもらいました。',
          '木村さんから青いマグカップをもらいました。',
          '佐藤ぶちょうから青いマグカップと紅茶をもらいました。',
        ],
        optionsId: [
          'Menerima syal dari Kimura.',
          'Menerima kopi dari Kepala Bagian Sato.',
          'Menerima mug biru dari Kimura.',
          'Menerima mug biru dan teh hitam dari Kepala Bagian Sato.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 dan 3 menjelaskan bahwa saya mendapat hadiah dari Kepala Bagian Sato yang berisi mug biru cantik dan teh hitam.',
      },
      {
        questionJp: 'わたしが買ったマフラーはだれがもらいましたか。',
        questionId: 'Siapa yang menerima syal yang saya beli?',
        options: [
          'となりの席の木村さんです。',
          '佐藤ぶちょうです。',
          '新しい会社員です。',
          'わたしのお母さんです。',
        ],
        optionsId: [
          'Kimura yang duduk di sebelah saya.',
          'Kepala Bagian Sato.',
          'Karyawan baru.',
          'Ibu saya.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyatakan 「わたしが買ったマフラーは、となりの席の木村さんがもらって、とてもよろこんでくれました」.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 11. Menolong Tetangga Lansia di Hari Hujan (hard)
  // =========================================================================
  {
    title: 'Menolong Tetangga Lansia di Hari Hujan',
    titleJp: '雨の日にとなりのおばあさんを助けた話',
    paragraphs: [
      {
        jp: '先週の土曜日は、朝から強い雨がふっていました。わたしはスーパーで野菜やぎゅうにゅうを買って、歩いてアパートへ帰っていました。そのとき、アパートの前でとなりのへやに住んでいる鈴木さんを見ました。鈴木さんは七十五さいぐらいのおばあさんで、重いにもつを二つ持っていて、かさをさすのがたいへんそうでした。',
        id: 'Sabtu minggu lalu hujan turun deras sejak pagi. Saya membeli sayur dan susu di supermarket lalu berjalan pulang ke apartemen. Saat itu, di depan apartemen saya melihat Ibu Suzuki yang tinggal di kamar sebelah. Ibu Suzuki adalah nenek berusia sekitar 75 tahun yang membawa dua barang berat sehingga tampak kesulitan memegang payung.',
      },
      {
        jp: 'わたしはすぐに走って行って、「鈴木さん、わたしがにもつを持ちますよ」と言いました。鈴木さんは「まあ、ありがとう。とても助かるわ」と言ってくれました。わたしは鈴木さんのへやのドアの前まで、二つのふくろをはこびました。へやは三かいですが、エレベーターがありませんから、かいだんを上るのはとてもたいへんでした。',
        id: 'Saya segera berlari menghampirinya dan berkata, "Bu Suzuki, biar saya bawakan barangnya." Bu Suzuki menjawab, "Wah, terima kasih. Saya sangat terbantu." Saya membawakan kedua kantong itu sampai depan pintu kamar Bu Suzuki. Kamarnya di lantai tiga tetapi tidak ada lift, jadi naik tangga cukup berat.',
      },
      {
        jp: 'そのあと、鈴木さんは「ちょっとお茶を飲んでいかない？」と言ってくれました。わたしは十五分ぐらいへやでお茶を飲みながら、鈴木さんと話しました。鈴木さんのむすこさんは大阪でいしゃをしていて、なかなか会えないそうです。帰るとき、鈴木さんはあまいみかんを五つくれて、わたしたちはもしものために電話番号を交換しました。',
        id: 'Setelah itu, Bu Suzuki berkata, "Mau mampir minum teh sebentar?" Saya minum teh sambil mengobrol dengan Bu Suzuki di kamarnya sekitar 15 menit. Anak laki-laki Bu Suzuki bekerja sebagai dokter di Osaka dan jarang bisa bertemu. Saat pulang, Bu Suzuki memberi saya lima buah jeruk manis, dan kami bertukar nomor telepon untuk berjaga-jaga.',
      },
    ],
    questions: [
      {
        questionJp: '鈴木さんはなぜたいへんそうでしたか。',
        questionId: 'Mengapa Bu Suzuki tampak kesulitan?',
        options: [
          '強い雨の中で重いにもつを二つ持っていたからです。',
          'スーパーの道が分からなかったからです。',
          'かさをわすれて雨にぬれていたからです。',
          'アパートのかぎをなくしたからです。',
        ],
        optionsId: [
          'Karena membawa dua barang berat di tengah hujan deras.',
          'Karena tidak tahu jalan ke supermarket.',
          'Karena lupa membawa payung dan kehujanan.',
          'Karena kehilangan kunci apartemen.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menjelaskan Bu Suzuki membawa dua barang berat saat hujan deras sehingga kesulitan memegang payung.',
      },
      {
        questionJp: '鈴木さんのむすこさんについて、正しいのはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang anak laki-laki Bu Suzuki?',
        options: [
          '鈴木さんといっしょに三かいに住んでいます。',
          '大阪でいしゃをしています。',
          '毎週末スーパーで買いものをします。',
          '大学の先生をしています。',
        ],
        optionsId: [
          'Tinggal bersama Bu Suzuki di lantai tiga.',
          'Bekerja sebagai dokter di Osaka.',
          'Berbelanja di supermarket setiap akhir pekan.',
          'Bekerja sebagai dosen universitas.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyebutkan 「鈴木さんのむすこさんは大阪でいしゃをしていて、なかなか会えないそうです」.',
      },
      {
        questionJp: '帰るとき、わたしと鈴木さんは何をしましたか。',
        questionId: 'Saat pulang, apa yang dilakukan saya dan Bu Suzuki?',
        options: [
          'いっしょにスーパーへまた行きました。',
          '大阪へ行く約束をしました。',
          'みかんをもらって、電話番号を交換しました。',
          '野菜とぎゅうにゅうを交換しました。',
        ],
        optionsId: [
          'Pergi lagi ke supermarket bersama.',
          'Berjanji pergi ke Osaka.',
          'Menerima jeruk dan bertukar nomor telepon.',
          'Bertukar sayur dan susu.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyatakan Bu Suzuki memberi lima jeruk manis dan mereka bertukar nomor telepon untuk berjaga-jaga.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 12. Pendaftaran Kelas Memasak untuk Tetangga Baru (hard)
  // =========================================================================
  {
    title: 'Pendaftaran Kelas Memasak untuk Tetangga Baru',
    titleJp: 'ちいきの料理教室のご案内',
    paragraphs: [
      {
        jp: 'この町にひっこしてきたばかりのみなさんへ。今月の二十四日の日曜日に、市民センターで「かんたん日本料理教室」を開きます。この教室は、新しい近所の人と友だちになるためのイベントです。料理が初めての人でも、やさしくおしえますから、あんしんしてさんかしてください。',
        id: 'Kepada Anda semua yang baru saja pindah ke kota ini. Pada hari Minggu tanggal 24 bulan ini, kami akan mengadakan "Kelas Masakan Jepang Praktis" di Pusat Warga. Kelas ini adalah acara untuk berteman dengan tetangga baru. Meskipun baru pertama kali memasak, akan diajarkan dengan ramah, jadi silakan ikut dengan tenang.',
      },
      {
        jp: '先生は、まえに有名なレストランではたらいていた山本先生です。みんなでみそしるとたまごやきとおにぎりを作ります。時間は午前十時から午後一時までで、作った料理はみんなでいっしょに食べます。さんかのお金は一人千円ですが、材料のお金も入っています。エプロンとタオルを持ってきてください。',
        id: 'Pengajarnya adalah Pak Yamamoto yang sebelumnya bekerja di restoran terkenal. Kita semua akan membuat sup miso, telur dadar gulung, dan onigiri. Waktunya pukul 10.00 sampai 13.00, dan masakan yang dibuat akan dimakan bersama. Biayanya 1.000 yen per orang, sudah termasuk biaya bahan. Harap membawa celemek dan handuk.',
      },
      {
        jp: 'さんかできるのは二十人までです。申し込みたい人は、今月の二十日の水曜日までに市民センターへ電話をしてください。電話で、お名前と住所と電話番号をおしえてください。電話番号は03-9876-5432です。新しい友だちと楽しい時間をすごしましょう。',
        id: 'Kuota peserta maksimal 20 orang. Bagi yang ingin mendaftar, silakan menelepon Pusat Warga sebelum hari Rabu tanggal 20 bulan ini. Saat menelepon, beri tahukan nama, alamat, dan nomor telepon Anda. Nomor teleponnya adalah 03-9876-5432. Mari habiskan waktu yang menyenangkan bersama teman baru.',
      },
    ],
    questions: [
      {
        questionJp: 'この料理教室の目的は何ですか。',
        questionId: 'Apa tujuan dari kelas memasak ini?',
        options: [
          'レストランのてんいんになることです。',
          '外国のむずかしい料理を作ることです。',
          '料理のテストに合格することです。',
          '新しい近所の人と友だちになることです。',
        ],
        optionsId: [
          'Menjadi pegawai restoran.',
          'Membuat masakan asing yang sulit.',
          'Lulus ujian memasak.',
          'Berteman dengan tetangga baru.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menyebutkan 「この教室は、新しい近所の人と友だちになるためのイベントです」.',
      },
      {
        questionJp: 'さんかする人は何を持っていかなければなりませんか。',
        questionId: 'Apa yang harus dibawa oleh peserta?',
        options: [
          'たまごとやさいなどの材料です。',
          'おにぎりとみそしるです。',
          'エプロンとタオルです。',
          '皿とはしとコップです。',
        ],
        optionsId: [
          'Bahan-bahan seperti telur dan sayuran.',
          'Onigiri dan sup miso.',
          'Celemek dan handuk.',
          'Piring, sumpit, dan gelas.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan biaya 1.000 yen sudah termasuk bahan, dan peserta diminta membawa celemek (エプロン) dan handuk (タオル).',
      },
      {
        questionJp: '申し込みの方法として、正しいのはどれですか。',
        questionId: 'Manakah cara pendaftaran yang benar?',
        options: [
          '二十四日に市民センターへ行って申し込みます。',
          '二十日までに電話をして、名前と住所と電話番号を伝えます。',
          '山本先生のレストランへ手紙を出します。',
          '二十日までにメールで名前だけを送ります。',
        ],
        optionsId: [
          'Pergi ke Pusat Warga pada tanggal 24 untuk mendaftar.',
          'Menelepon sebelum tanggal 20 dan menyebutkan nama, alamat, serta nomor telepon.',
          'Mengirim surat ke restoran Pak Yamamoto.',
          'Mengirim email berisi nama saja sebelum tanggal 20.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menjelaskan pendaftaran dilakukan lewat telepon ke Pusat Warga sebelum Rabu tanggal 20 dengan menyebutkan nama, alamat, dan nomor telepon.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 13. Kunjungan Teman SMA dari Kampung Halaman (hard)
  // =========================================================================
  {
    title: 'Kunjungan Teman SMA dari Kampung Halaman',
    titleJp: 'ふるさとの高校の友だちが来た週末',
    paragraphs: [
      {
        jp: '先週の金曜日、高校のときの友だちのだいきくんが、名古屋から東京のわたしのアパートへ遊びに来ました。だいきくんとは二年ぶりに会いました。今は名古屋の会社で会社員をしています。仕事がとてもいそがしいそうですが、久しぶりに休みがとれたので東京へ来てくれました。',
        id: 'Jumat minggu lalu, teman SMA saya bernama Daiki datang berkunjung dari Nagoya ke apartemen saya di Tokyo. Saya bertemu Daiki lagi setelah dua tahun. Sekarang ia bekerja sebagai karyawan perusahaan di Nagoya. Katanya pekerjaannya sangat sibuk, tetapi karena akhirnya bisa mengambil cuti, ia datang ke Tokyo.',
      },
      {
        jp: '土曜日は、まずわたしのルームメイトのケンさんを紹介しました。三人で近所の有名なラーメン屋へ行って、ひるごはんを食べました。そのあと、わたしはだいきくんを浅草や上野へあんないしました。だいきくんは写真をたくさんとって、「東京はにぎやかで楽しいね」と言っていました。夜はわたしのへやで、高校のときの思い出を朝近くまで話しました。',
        id: 'Hari Sabtu, pertama saya memperkenalkan teman sekamar saya, Ken. Kami bertiga pergi ke kedai ramen terkenal di sekitar sini dan makan siang. Setelah itu, saya memandu Daiki jalan-jalan ke Asakusa dan Ueno. Daiki mengambil banyak foto dan berkata, "Tokyo ramai dan menyenangkan ya." Malamnya di kamar saya, kami mengobrol tentang kenangan SMA sampai hampir pagi.',
      },
      {
        jp: '日曜日の午後、だいきくんは新幹線で名古屋へ帰りました。わたしはだいきくんに東京のおかしをおみやげにあげました。だいきくんからは名古屋の有名なみそをもらいました。駅でわかれるとき、「来年の春は、わたしが名古屋へ遊びに行くよ」と約束しました。とてもあたたかい気持ちになった週末でした。',
        id: 'Minggu sore, Daiki pulang ke Nagoya naik Shinkansen. Saya memberi Daiki kue khas Tokyo sebagai oleh-oleh. Dari Daiki, saya menerima miso terkenal dari Nagoya. Saat berpisah di stasiun, saya berjanji, "Musim semi tahun depan, giliran saya yang main ke Nagoya ya." Itu adalah akhir pekan yang membuat hati terasa sangat hangat.',
      },
    ],
    questions: [
      {
        questionJp: 'だいきくんは今どこで何をしていますか。',
        questionId: 'Di mana dan apa yang dilakukan Daiki sekarang?',
        options: [
          '東京の大学で勉強しています。',
          '名古屋で会社員をしています。',
          '名古屋のラーメン屋ではたらいています。',
          '東京のアパートに住んでいます。',
        ],
        optionsId: [
          'Belajar di universitas di Tokyo.',
          'Bekerja sebagai karyawan perusahaan di Nagoya.',
          'Bekerja di kedai ramen di Nagoya.',
          'Tinggal di apartemen di Tokyo.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menyebutkan 「今は名古屋の会社で会社員をしています」(Sekarang bekerja sebagai karyawan perusahaan di Nagoya).',
      },
      {
        questionJp: '土曜日のひるごはんは、だれとどこで食べましたか。',
        questionId: 'Dengan siapa dan di mana makan siang hari Sabtu?',
        options: [
          'だいきくんと二人で浅草のレストランで食べました。',
          'ケンさんと二人でアパートで食べました。',
          'だいきくんとケンさんと三人で近所のラーメン屋で食べました。',
          '高校のクラスメートと上野で食べました。',
        ],
        optionsId: [
          'Berdua dengan Daiki di restoran Asakusa.',
          'Berdua dengan Ken di apartemen.',
          'Bertiga dengan Daiki dan Ken di kedai ramen sekitar.',
          'Dengan teman sekelas SMA di Ueno.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan setelah memperkenalkan roommate Ken, mereka bertiga makan siang di kedai ramen terkenal di dekat apartemen.',
      },
      {
        questionJp: '駅でわかれるとき、二人はどんな約束をしましたか。',
        questionId: 'Janji apa yang mereka buat saat berpisah di stasiun?',
        options: [
          '来月また東京で会う約束をしました。',
          'いっしょに同じ会社ではたらく約束をしました。',
          '毎週日曜日に電話する約束をしました。',
          '来年の春にわたしが名古屋へ遊びに行く約束をしました。',
        ],
        optionsId: [
          'Berjanji bertemu lagi di Tokyo bulan depan.',
          'Berjanji bekerja bersama di perusahaan yang sama.',
          'Berjanji menelepon setiap hari Minggu.',
          'Berjanji musim semi tahun depan saya yang berkunjung ke Nagoya.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyebutkan 「来年の春は、わたしが名古屋へ遊びに行くよ」と約束しました.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 14. Memilih Profesi Masa Depan Bersama Kakak Perempuan (hard)
  // =========================================================================
  {
    title: 'Memilih Profesi Masa Depan Bersama Kakak Perempuan',
    titleJp: 'あねと話した将来の仕事',
    paragraphs: [
      {
        jp: 'わたしは今、高校三年生です。もうすぐ大学をえらばなければなりませんが、将来の仕事について少しなやんでいます。父は会社員で、あねは小学校の先生をしています。きのうの夜、わたしはあねのへやへ行って、将来のことについてゆっくり話しました。',
        id: 'Saya sekarang siswa kelas tiga SMA. Sebentar lagi saya harus memilih universitas, tetapi saya sedikit bimbang mengenai pekerjaan masa depan. Ayah saya seorang karyawan perusahaan, dan kakak perempuan saya bekerja sebagai guru sekolah dasar. Tadi malam, saya pergi ke kamar kakak dan berbicara santai mengenai masa depan.',
      },
      {
        jp: 'わたしは人の役に立つ仕事がしたいと思っています。子どものころから、町の安全をまもるけいかんにあこがれていました。でも、最近、びょうきの人を助けるいしゃの仕事にもきょうみがあります。どちらもたいへんな仕事ですから、自分にできるかどうか不安だとあねに言いました。',
        id: 'Saya ingin melakukan pekerjaan yang bermanfaat bagi orang lain. Sejak kecil, saya mengagumi polisi yang menjaga keamanan kota. Namun, akhir-akhir ini saya juga tertarik pada pekerjaan dokter yang menolong orang sakit. Karena keduanya pekerjaan yang berat, saya bilang kepada kakak bahwa saya cemas apakah saya mampu melakukannya.',
      },
      {
        jp: 'あねはわたしの話をさいごまで聞いてくれて、「どんな仕事でも初めはたいへんだよ。でも、自分が本当にやりたい仕事なら、きっとがんばれるよ」と言ってくれました。そして、あねの友だちに若いけいかんがいるので、今度紹介してくれることになりました。来週の土曜日にその人に会って、仕事のことをいろいろ聞いてみようと思います。',
        id: 'Kakak mendengarkan cerita saya sampai selesai lalu berkata, "Pekerjaan apa pun awalnya pasti berat. Tetapi, kalau itu pekerjaan yang benar-benar ingin kamu lakukan, pasti bisa kamu perjuangkan." Lalu, karena kakak punya teman seorang polisi muda, lain kali ia akan memperkenalkannya kepada saya. Sabtu depan saya berencana menemuinya dan bertanya berbagai hal tentang pekerjaannya.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは今何についてなやんでいますか。',
        questionId: 'Apa yang sedang membuat saya bimbang sekarang?',
        options: [
          '将来の仕事についてなやんでいます。',
          'あねとの関係についてなやんでいます。',
          '高校の友だちについてなやんでいます。',
          'アルバイトの探し方についてなやんでいます。',
        ],
        optionsId: [
          'Bimbang tentang pekerjaan masa depan.',
          'Bimbang tentang hubungan dengan kakak perempuan.',
          'Bimbang tentang teman SMA.',
          'Bimbang tentang cara mencari kerja paruh waktu.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyatakan 「もうすぐ大学をえらばなければなりませんが、将来の仕事について少しなやんでいます」.',
      },
      {
        questionJp: 'わたしがきょうみがある仕事はどれですか。',
        questionId: 'Pekerjaan apa yang saya minati?',
        options: [
          '会社員と小学校の先生です。',
          '小学校の先生といしゃです。',
          '会社員とけいかんです。',
          'けいかんといしゃです。',
        ],
        optionsId: [
          'Karyawan perusahaan dan guru SD.',
          'Guru SD dan dokter.',
          'Karyawan perusahaan dan polisi.',
          'Polisi dan dokter.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyebutkan sejak kecil mengagumi polisi (けいかん) dan akhir-akhir ini juga tertarik menjadi dokter (いしゃ).',
      },
      {
        questionJp: '来週の土曜日、わたしは何をするつもりですか。',
        questionId: 'Apa yang saya rencanakan untuk dilakukan Sabtu depan?',
        options: [
          'あねの小学校を見学に行きます。',
          'あねの友だちのけいかんに会って、仕事のことを聞きます。',
          '父の会社で仕事を体験します。',
          'びょういんへ行って、いしゃに手紙をわたします。',
        ],
        optionsId: [
          'Pergi berkunjung ke SD tempat kakak mengajar.',
          'Bertemu teman kakak yang polisi dan bertanya tentang pekerjaannya.',
          'Mencoba pengalaman kerja di perusahaan ayah.',
          'Pergi ke rumah sakit dan menyerahkan surat kepada dokter.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyebutkan Sabtu depan saya akan bertemu teman kakak yang seorang polisi muda untuk menanyakan berbagai hal tentang pekerjaannya.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // 15. Aturan Peminjaman Ruang Bersama di Apartemen (hard)
  // =========================================================================
  {
    title: 'Aturan Peminjaman Ruang Bersama di Apartemen',
    titleJp: 'アパートのきょうどう室のルール',
    paragraphs: [
      {
        jp: 'アパートにお住まいのみなさんへ。一かいにある「きょうどう室」の使い方についてお知らせします。きょうどう室には大きいテーブルといす、テレビ、そして小さいキッチンがあります。友だちや家族をよんで、たんじょうびパーティーや勉強会をするときに、だれでも無料で使うことができます。',
        id: 'Kepada seluruh penghuni apartemen. Kami informasikan mengenai cara penggunaan "Ruang Bersama" di lantai satu. Di ruang bersama terdapat meja dan kursi besar, televisi, serta dapur kecil. Siapa pun dapat menggunakannya secara gratis saat mengundang teman atau keluarga untuk pesta ulang tahun atau kelompok belajar.',
      },
      {
        jp: '使いたいときは、使う日の三日前までに、かんりにん室でよやくしてください。よやくの紙に、へやの番号、お名前、電話番号、使う時間、そして人数を書きます。一度に入れるのは十人までです。食べ物や飲み物は持ってきてもいいですが、お酒は飲まないでください。',
        id: 'Jika ingin menggunakannya, harap memesan di ruang pengurus paling lambat tiga hari sebelumnya. Di kertas pemesanan, tulislah nomor kamar, nama, nomor telepon, waktu penggunaan, dan jumlah orang. Maksimal yang boleh masuk sekaligus adalah 10 orang. Makanan dan minuman boleh dibawa, tetapi jangan minum minuman beralkohol.',
      },
      {
        jp: '使いおわったら、かならずテーブルをふいて、ごみは自分のへやへ持って帰ってください。つぎの人が気持ちよく使えるように、きれいにそうじをおねがいします。さいごに、よる八時までにかぎをかんりにん室へ返してください。ルールをまもって、楽しく使いましょう。',
        id: 'Setelah selesai menggunakan, pastikan mengelap meja dan membawa pulang sampah ke kamar masing-masing. Harap bersihkan dengan rapi agar pengguna berikutnya dapat memakainya dengan nyaman. Terakhir, kembalikan kunci ke ruang pengurus sebelum pukul 8 malam. Mari patuhi aturan dan gunakan dengan menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'きょうどう室をよやくするとき、いつまでに何をしますか。',
        questionId: 'Saat memesan ruang bersama, paling lambat kapan dan apa yang harus dilakukan?',
        options: [
          '使う日の前の日に、電話で名前だけを伝えます。',
          '使う日の朝に、一かいで千円をはらいます。',
          '使う日の三日前までに、かんりにん室でよやくの紙を書きます。',
          'よやくはしなくてもいいです。',
        ],
        optionsId: [
          'Sehari sebelumnya, menyampaikan nama saja lewat telepon.',
          'Pagi hari pemakaian, membayar 1.000 yen di lantai satu.',
          'Paling lambat tiga hari sebelumnya, mengisi kertas pemesanan di ruang pengurus.',
          'Tidak perlu melakukan pemesanan.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan pemesanan harus dilakukan di ruang pengurus paling lambat tiga hari sebelum hari penggunaan dengan mengisi formulir.',
      },
      {
        questionJp: 'きょうどう室の中でしてはいけないことは何ですか。',
        questionId: 'Apa yang tidak boleh dilakukan di dalam ruang bersama?',
        options: [
          'お酒を飲むことです。',
          '勉強会をすることです。',
          'テレビを見ることです。',
          '食べ物を持ってくることです。',
        ],
        optionsId: [
          'Minum minuman beralkohol.',
          'Mengadakan kelompok belajar.',
          'Menonton televisi.',
          'Membawa makanan.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 dengan jelas melarang minum alkohol: 「食べ物や飲み物は持ってきてもいいですが、お酒は飲まないでください」.',
      },
      {
        questionJp: '使いおわったあと、ごみとかぎはどうしますか。',
        questionId: 'Setelah selesai menggunakan, bagaimana dengan sampah dan kuncinya?',
        options: [
          'ごみはキッチンにおいて、かぎはテーブルにおきます。',
          'ごみは自分のへやへ持って帰り、かぎはよる八時までにかんりにん室へ返します。',
          'ごみはかんりにんにわたし、かぎは次の日の朝に返します。',
          'ごみは一かいの外に出し、かぎは自分のへやに持って帰ります。',
        ],
        optionsId: [
          'Sampah ditinggal di dapur, kunci diletakkan di meja.',
          'Sampah dibawa pulang ke kamar sendiri, kunci dikembalikan ke ruang pengurus sebelum pukul 8 malam.',
          'Sampah diberikan ke pengurus, kunci dikembalikan keesokan paginya.',
          'Sampah ditaruh di luar lantai satu, kunci dibawa pulang ke kamar sendiri.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menjelaskan sampah harus dibawa pulang ke kamar masing-masing dan kunci dikembalikan ke ruang pengurus sebelum pukul 8 malam.',
      },
    ],
    level: 'hard',
  },
];
