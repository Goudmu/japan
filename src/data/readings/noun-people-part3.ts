import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_PEOPLE_PART3: QuizReadingRaw[] = [
  // 1. Karyawan baru di kantor
  {
    title: 'Karyawan Baru di Kantor Kami',
    titleJp: '会社の新しい社員',
    paragraphs: [
      {
        jp: '今年の四月に、わたしの会社に新しい会社員が入りました。名前は山本さんで、二十三歳の男の人です。山本さんは大阪から東京へ引っ越して来ました。いつも元気にあいさつをしますから、会社の人はみんな山本さんが好きです。毎日朝八時半ごろ会社に来て、いっしょうけんめい仕事をしています。',
        id: 'Pada bulan April tahun ini, seorang karyawan baru masuk ke perusahaan saya. Namanya Yamamoto, seorang laki-laki berusia dua puluh tiga tahun. Yamamoto pindah dari Osaka ke Tokyo. Karena selalu menyapa dengan ceria, semua orang di perusahaan menyukai Yamamoto. Setiap hari dia datang ke kantor sekitar pukul setengah sembilan pagi dan bekerja dengan sungguh-sungguh.',
      },
      {
        jp: '先週の金曜日、昼休みに山本さんと近くの食堂で昼ごはんを食べました。そのとき、山本さんは自分の家族について話してくれました。大阪に両親と姉と弟が住んでいるそうです。お姉さんは病院の医者で、弟さんは大学の学生です。山本さんはときどき大阪の家族に電話をかけて話します。',
        id: 'Hari Jumat minggu lalu, saat istirahat siang saya makan siang bersama Yamamoto di kantin terdekat. Saat itu, Yamamoto bercerita tentang keluarganya. Katanya di Osaka tinggal kedua orang tua, kakak perempuan, dan adik laki-lakinya. Kakak perempuannya adalah dokter di rumah sakit, dan adik laki-lakinya adalah mahasiswa universitas. Yamamoto kadang-kadang menelepon dan berbicara dengan keluarganya di Osaka.',
      },
      {
        jp: '山本さんはまだ東京の道をあまり知りません。ですから、わたしはよくおいしい店や安いスーパーを教えてあげます。山本さんは料理が好きで、休みの日には自分で晩ごはんを作ります。来週の土曜日に、会社の友達みんなで山本さんの歓迎会をするよていです。これからもいっしょに楽しく働きたいです。',
        id: 'Yamamoto belum begitu tahu jalanan di Tokyo. Oleh karena itu, saya sering memberi tahu toko yang enak dan supermarket yang murah kepadanya. Yamamoto suka memasak, dan pada hari libur dia memasak makan malam sendiri. Hari Sabtu minggu depan, semua teman kantor berencana mengadakan pesta penyambutan untuk Yamamoto. Ke depannya saya ingin terus bekerja bersama dengan menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: '山本さんのお姉さんはどんな仕事をしていますか。',
        questionId: 'Pekerjaan apa yang dilakukan oleh kakak perempuan Yamamoto?',
        options: [
          '大阪の会社の会社員です。',
          '病院の医者です。',
          '大学の先生です。',
          'スーパーの店員です。',
        ],
        optionsId: [
          'Karyawan perusahaan di Osaka.',
          'Dokter di rumah sakit.',
          'Dosen universitas.',
          'Pegawai supermarket.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「お姉さんは病院の医者で、弟さんは大学の学生です」 (Kakak perempuannya adalah dokter di rumah sakit).',
      },
      {
        questionJp: 'わたしは山本さんによく何を教えてあげますか。',
        questionId: 'Apa yang sering saya beri tahu kepada Yamamoto?',
        options: [
          '大阪のおいしい料理の作り方です。',
          '東京の大学の名前です。',
          '会社の仕事のやり方です。',
          'おいしい店や安いスーパーです。',
        ],
        optionsId: [
          'Cara membuat masakan enak Osaka.',
          'Nama universitas di Tokyo.',
          'Cara mengerjakan pekerjaan kantor.',
          'Toko yang enak dan supermarket yang murah.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 dijelaskan 「わたしはよくおいしい店や安いスーパーを教えてあげます」 (Saya sering memberi tahu toko yang enak dan supermarket yang murah kepadanya).',
      },
      {
        questionJp: '来週の土曜日に何をしますか。',
        questionId: 'Apa yang akan dilakukan hari Sabtu minggu depan?',
        options: [
          '会社の友達みんなで山本さんの歓迎会をします。',
          '山本さんと大阪へ旅行に行きます。',
          '山本さんの家で晩ごはんを食べます。',
          '近くの食堂で昼ごはんを食べます。',
        ],
        optionsId: [
          'Mengadakan pesta penyambutan untuk Yamamoto bersama teman-teman kantor.',
          'Pergi berwisata ke Osaka bersama Yamamoto.',
          'Makan malam di rumah Yamamoto.',
          'Makan siang di kantin terdekat.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「来週の土曜日に、会社の友達みんなで山本さんの歓迎会をするよていです」 (Hari Sabtu minggu depan, semua teman kantor berencana mengadakan pesta penyambutan untuk Yamamoto).',
      },
    ],
    level: 'hard',
  },

  // 2. Guru musik di sekolah adik
  {
    title: 'Guru Musik di Sekolah Adik',
    titleJp: '弟の学校の音楽の先生',
    paragraphs: [
      {
        jp: 'わたしの弟は中学生で、今年二年生になりました。弟は学校の音楽の授業が大好きです。音楽を教えている高橋先生がとても優しいからです。高橋先生は三十歳ぐらいの女の人で、いつも笑顔で話します。ピアノもギターもとても上手ですから、生徒たちに人気があります。',
        id: 'Adik laki-laki saya adalah siswa SMP, dan tahun ini naik ke kelas dua. Adik sangat menyukai pelajaran musik di sekolah. Itu karena Bu Takahashi yang mengajar musik sangat ramah. Bu Takahashi adalah seorang perempuan berusia sekitar tiga puluh tahun yang selalu berbicara dengan senyuman. Karena beliau sangat pandai bermain piano dan gitar, beliau populer di kalangan murid-murid.',
      },
      {
        jp: '弟は毎日学校から帰ると、高橋先生の話をしてくれます。授業では日本の歌だけでなく、外国の有名な歌も歌うそうです。先月、高橋先生の家に小さい赤ちゃんが生まれました。先生はときどき赤ちゃんの写真を生徒たちに見せてくれます。みんな「とてもかわいいですね」と言って喜んでいます。',
        id: 'Setiap hari sepulang sekolah, adik bercerita tentang Bu Takahashi kepada saya. Katanya di kelas mereka tidak hanya menyanyikan lagu Jepang, tetapi juga lagu terkenal dari luar negeri. Bulan lalu, seorang bayi kecil lahir di rumah Bu Takahashi. Ibu guru kadang-kadang memperlihatkan foto bayinya kepada murid-murid. Semuanya berkata "Sangat lucu ya" dengan gembira.',
      },
      {
        jp: '来月の日曜日に、弟の学校で秋の音楽会があります。弟はクラスの友達とみんなで歌を歌います。今、放課後に毎日高橋先生と練習をがんばっています。わたしも両親といっしょに音楽会を見に行くよていです。弟の歌と高橋先生のピアノを聞くのがとても楽しみです。',
        id: 'Hari Minggu bulan depan, akan ada konser musik musim gugur di sekolah adik. Adik akan bernyanyi bersama teman-teman sekelasnya. Sekarang, setiap hari sepulang sekolah dia giat berlatih bersama Bu Takahashi. Saya pun berencana pergi menonton konser musik bersama kedua orang tua. Saya sangat menantikan untuk mendengarkan nyanyian adik dan permainan piano Bu Takahashi.',
      },
    ],
    questions: [
      {
        questionJp: '弟はどうして音楽の授業が大好きですか。',
        questionId: 'Mengapa adik laki-laki sangat menyukai pelajaran musik?',
        options: [
          '授業の時間が短いからです。',
          'ピアノを毎日買ってもらえるからです。',
          '音楽の高橋先生がとても優しいからです。',
          'テストが全然ないからです。',
        ],
        optionsId: [
          'Karena waktu pelajarannya singkat.',
          'Karena dibelikan piano setiap hari.',
          'Karena Bu Takahashi guru musik sangat ramah.',
          'Karena sama sekali tidak ada ujian.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 disebutkan 「弟は学校の音楽の授業が大好きです。音楽を教えている高橋先生がとても優しいからです」 (Adik sangat suka pelajaran musik karena Bu Takahashi sangat ramah).',
      },
      {
        questionJp: '先月、高橋先生の家で何がありましたか。',
        questionId: 'Apa yang terjadi di rumah Bu Takahashi bulan lalu?',
        options: [
          '小さい赤ちゃんが生まれました。',
          '新しいピアノを買いました。',
          '家族で外国へ旅行に行きました。',
          '大きい音楽会を開きました。',
        ],
        optionsId: [
          'Lahir seorang bayi kecil.',
          'Membeli piano baru.',
          'Pergi berwisata ke luar negeri bersama keluarga.',
          'Mengadakan konser musik besar.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「先月、高橋先生の家に小さい赤ちゃんが生まれました」 (Bulan lalu, seorang bayi kecil lahir di rumah Bu Takahashi).',
      },
      {
        questionJp: 'わたしはだれといっしょに音楽会を見に行きますか。',
        questionId: 'Bersama siapa saya akan pergi menonton konser musik?',
        options: [
          '弟の友達といっしょに行きます。',
          '高橋先生といっしょに行きます。',
          '一人で学校へ行きます。',
          '両親といっしょに行きます。',
        ],
        optionsId: [
          'Pergi bersama teman adik.',
          'Pergi bersama Bu Takahashi.',
          'Pergi sendirian ke sekolah.',
          'Pergi bersama kedua orang tua.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 disebutkan 「わたしも両親といっしょに音楽会を見に行くよていです」 (Saya pun berencana pergi menonton konser musik bersama kedua orang tua).',
      },
    ],
    level: 'medium',
  },

  // 3. Keluarga pemilik toko buah
  {
    title: 'Keluarga Pemilik Toko Buah',
    titleJp: 'くだもの屋の家族',
    paragraphs: [
      {
        jp: 'わたしの家の近くに、小さいくだもの屋があります。名前は「みどり屋」で、毎朝九時から開いています。その店はお父さんとお母さんの二人でやっています。いつも新鮮なりんごやみかん、ぶどうなどがたくさん並んでいます。値段も安いですから、町の人が毎日買い物に来ます。',
        id: 'Di dekat rumah saya ada sebuah toko buah kecil. Namanya "Midoriya", dan buka setiap pagi mulai pukul sembilan. Toko itu dijalankan berdua oleh ayah dan ibu pemiliknya. Selalu berjajar banyak buah segar seperti apel, jeruk, anggur, dan lain-lain. Karena harganya juga murah, warga kota datang berbelanja setiap hari.',
      },
      {
        jp: '土曜日と日曜日には、娘のあやさんも店の店員として手伝います。あやさんは近くの大学に通っている学生です。とても明るくて親切な人ですから、大人にも子供にも人気があります。わたしが行くと、あやさんはいつも「今日はこのいちごが甘いですよ」と教えてくれます。ときには、小さいみかんを一つサービスしてくれることもあります。',
        id: 'Pada hari Sabtu dan Minggu, putri mereka yang bernama Aya juga membantu sebagai pegawai toko. Aya adalah mahasiswi yang berkuliah di universitas terdekat. Karena dia orang yang sangat ceria dan ramah, dia populer di kalangan orang dewasa maupun anak-anak. Ketika saya datang, Aya selalu memberi tahu "Hari ini stroberi ini manis lho". Kadang-kadang, dia juga memberikan satu jeruk kecil gratis.',
      },
      {
        jp: '昨日、母の誕生日でしたから、わたしはみどり屋でメロンを買いました。お父さんは一番おいしいメロンを丁寧に選んでくれました。お母さんはきれいな紙でメロンを包んでくれました。夜、家族みんなでそのメロンを食べましたが、本当に甘くておいしかったです。これからもずっとみどり屋でくだものを買いたいです。',
        id: 'Kemarin adalah hari ulang tahun ibu saya, jadi saya membeli melon di Midoriya. Bapak pemilik toko memilihkan melon yang paling enak dengan teliti untuk saya. Ibu pemilik toko membungkuskan melon itu dengan kertas yang indah. Malamnya, seluruh keluarga makan melon itu bersama-sama, dan rasanya benar-benar manis dan lezat. Ke depannya saya ingin terus membeli buah di Midoriya.',
      },
    ],
    questions: [
      {
        questionJp: 'あやさんはいつ店で手伝いますか。',
        questionId: 'Kapan Aya membantu di toko?',
        options: [
          '土曜日と日曜日です。',
          '毎朝九時からです。',
          '月曜日から金曜日までです。',
          '母の誕生日だけです。',
        ],
        optionsId: [
          'Hari Sabtu dan Minggu.',
          'Setiap pagi mulai pukul sembilan.',
          'Dari hari Senin sampai Jumat.',
          'Hanya pada hari ulang tahun ibu.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「土曜日と日曜日には、娘のあやさんも店の店員として手伝います」 (Pada hari Sabtu dan Minggu, putri mereka Aya juga membantu sebagai pegawai toko).',
      },
      {
        questionJp: 'わたしは昨日どうしてメロンを買いましたか。',
        questionId: 'Mengapa kemarin saya membeli melon?',
        options: [
          'あやさんがサービスしてくれたからです。',
          '値段がとても安かったからです。',
          '母の誕生日だったからです。',
          '学校のパーティーがあったからです。',
        ],
        optionsId: [
          'Karena Aya memberikannya gratis.',
          'Karena harganya sangat murah.',
          'Karena kemarin ulang tahun ibu saya.',
          'Karena ada pesta di sekolah.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 disebutkan 「昨日、母の誕生日でしたから、わたしはみどり屋でメロンを買いました」 (Kemarin ulang tahun ibu saya, jadi saya membeli melon di Midoriya).',
      },
      {
        questionJp: '店のお母さんはわたしに何をしてくれましたか。',
        questionId: 'Apa yang dilakukan ibu pemilik toko untuk saya?',
        options: [
          '一番おいしいメロンを選びました。',
          'きれいな紙でメロンを包んでくれました。',
          '甘いぶどうを教えてくれました。',
          '小さいみかんを一つくれました。',
        ],
        optionsId: [
          'Memilihkan melon yang paling enak.',
          'Membungkuskan melon dengan kertas yang indah.',
          'Memberi tahu anggur yang manis.',
          'Memberikan satu jeruk kecil.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「お母さんはきれいな紙でメロンを包んでくれました」 (Ibu pemilik toko membungkuskan melon dengan kertas yang indah).',
      },
    ],
    level: 'hard',
  },

  // 4. Sahabat dari klub tenis universitas
  {
    title: 'Sahabat di Klub Tenis Universitas',
    titleJp: '大学のテニス部の友達',
    paragraphs: [
      {
        jp: 'わたしは大学のテニス部に入っています。部には全部で二十五人の学生がいます。その中に、マレーシアから来た留学生のアミルさんがいます。アミルさんはわたしと同じ二年生で、とても仲がいい友達です。背が高くて足が速いですから、テニスがとても上手です。',
        id: 'Saya tergabung dalam klub tenis universitas. Di klub ada total dua puluh lima orang mahasiswa. Di antaranya, ada Amir, seorang mahasiswa asing yang datang dari Malaysia. Amir berada di tingkat dua sama seperti saya, dan dia adalah teman yang sangat akrab. Karena dia tinggi dan larinya cepat, dia sangat pandai bermain tenis.',
      },
      {
        jp: 'わたしたちは毎週火曜日と木曜日の夕方にテニスの練習をします。練習のあとで、よく大学の食堂でいっしょに晩ごはんを食べます。アミルさんは日本語を勉強していて、毎日新しい漢字を覚えています。わたしが日本語を教えると、アミルさんはわたしに英語を教えてくれます。おたがいに勉強できますから、とても楽しいです。',
        id: 'Kami berlatih tenis setiap hari Selasa dan Kamis sore. Setelah latihan, kami sering makan malam bersama di kantin universitas. Amir sedang belajar bahasa Jepang dan menghafal kanji baru setiap hari. Ketika saya mengajari bahasa Jepang, Amir mengajari saya bahasa Inggris. Karena kami bisa saling belajar, rasanya sangat menyenangkan.',
      },
      {
        jp: 'アミルさんの国には両親と二人の妹がいます。休みの日には、よく家族の写真を見せてくれます。今年の夏休みに、アミルさんの家族が初めて日本へ遊びに来るそうです。わたしはアミルさんと家族を東京の有名な場所へ案内する約束をしました。みんなで楽しい思い出を作りたいです。',
        id: 'Di negara Amir ada kedua orang tua dan dua adik perempuannya. Pada hari libur, dia sering memperlihatkan foto keluarganya. Katanya pada liburan musim panas tahun ini, keluarga Amir akan datang berkunjung ke Jepang untuk pertama kalinya. Saya sudah berjanji akan memandu Amir dan keluarganya ke tempat-tempat terkenal di Tokyo. Saya ingin membuat kenangan menyenangkan bersama semuanya.',
      },
    ],
    questions: [
      {
        questionJp: 'アミルさんはどこの国から来た留学生ですか。',
        questionId: 'Amir adalah mahasiswa asing yang datang dari negara mana?',
        options: [
          'インドネシアです。',
          'タイです。',
          'オーストラリアです。',
          'マレーシアです。',
        ],
        optionsId: [
          'Indonesia.',
          'Thailand.',
          'Australia.',
          'Malaysia.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 tertulis 「マレーシアから来た留学生のアミルさんがいます」 (Ada Amir, mahasiswa asing yang datang dari Malaysia).',
      },
      {
        questionJp: 'わたしたちはいつテニスの練習をしますか。',
        questionId: 'Kapan kami berlatih tenis?',
        options: [
          '毎週月曜日と水曜日の朝です。',
          '毎週火曜日と木曜日の夕方です。',
          '毎週土曜日と日曜日の昼です。',
          '毎日授業の前です。',
        ],
        optionsId: [
          'Setiap hari Senin dan Rabu pagi.',
          'Setiap hari Selasa dan Kamis sore.',
          'Setiap hari Sabtu dan Minggu siang.',
          'Setiap hari sebelum pelajaran.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 disebutkan 「わたしたちは毎週火曜日と木曜日の夕方にテニスの練習をします」 (Kami berlatih tenis setiap hari Selasa dan Kamis sore).',
      },
      {
        questionJp: '今年の夏休みにどんなよていがありますか。',
        questionId: 'Rencana apa yang ada pada liburan musim panas tahun ini?',
        options: [
          'わたしはマレーシアへ旅行に行きます。',
          'テニス部のみんなで大会に出ます。',
          'アミルさんと家族を東京の有名な場所へ案内します。',
          'アミルさんと毎日図書館で英語を勉強します。',
        ],
        optionsId: [
          'Saya pergi berwisata ke Malaysia.',
          'Semua anggota klub tenis ikut pertandingan.',
          'Memandu Amir dan keluarganya ke tempat-tempat terkenal di Tokyo.',
          'Belajar bahasa Inggris setiap hari di perpustakaan bersama Amir.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「わたしはアミルさんと家族を東京の有名な場所へ案内する約束をしました」 (Saya berjanji akan memandu Amir dan keluarganya ke tempat-tempat terkenal di Tokyo).',
      },
    ],
    level: 'medium',
  },

  // 5. Polisi ramah yang menolong anak kecil
  {
    title: 'Polisi Ramah yang Menolong Anak Kecil',
    titleJp: '小さい子供を助けた警察官',
    paragraphs: [
      {
        jp: '先週の土曜日の午後、わたしは買い物をするために駅の近くを歩いていました。その日はとても天気がよくて、道には大勢の人がいました。大きいデパートの前を通ったとき、小さい男の子が一人で泣いていました。五歳ぐらいの子供で、周りに大人や家族はいませんでした。わたしは心配になって、「どうしたの」と声をかけました。',
        id: 'Pada Sabtu sore minggu lalu, saya sedang berjalan di dekat stasiun untuk berbelanja. Hari itu cuacanya sangat bagus, dan di jalan ada banyak orang. Ketika melewati depan department store besar, seorang anak laki-laki kecil sedang menangis sendirian. Dia anak berusia sekitar lima tahun, dan di sekitarnya tidak ada orang dewasa maupun keluarganya. Saya menjadi khawatir dan menyapanya, "Ada apa?"',
      },
      {
        jp: '男の子は「お母さんがいなくなった」と言いました。わたしは男の子と手をつないで、すぐ近くの交番へ連れて行きました。交番には若い女の警察官がいました。警察官は優しく笑って、男の子に冷たいお茶をあげました。それから、男の子に名前とお母さんの服の色をゆっくり聞きました。',
        id: 'Anak laki-laki itu berkata "Ibu hilang". Saya menggandeng tangan anak itu dan membawanya ke pos polisi terdekat. Di pos polisi ada seorang polisi perempuan muda. Polisi itu tersenyum ramah dan memberikan teh dingin kepada anak laki-laki tersebut. Setelah itu, beliau pelan-pelan menanyakan nama anak itu dan warna baju ibunya.',
      },
      {
        jp: '十分ぐらいしてから、一人の女の人が急いで交番に入って来ました。男の子のお母さんでした。男の子はお母さんの顔を見ると、すぐ笑顔になって走って行きました。お母さんは警察官とわたしに「本当にありがとうございました」と何度も言いました。親切な警察官のおかげで、みんな安心しました。',
        id: 'Sekitar sepuluh menit kemudian, seorang perempuan masuk ke pos polisi dengan tergesa-gesa. Ternyata itu adalah ibu dari anak laki-laki tersebut. Begitu melihat wajah ibunya, anak laki-laki itu langsung tersenyum dan berlari menghampirinya. Ibunya berkali-kali berkata "Terima kasih banyak" kepada polisi dan saya. Berkat polisi yang ramah, semua orang merasa lega.',
      },
    ],
    questions: [
      {
        questionJp: '大きいデパートの前で何がありましたか。',
        questionId: 'Apa yang terjadi di depan department store besar?',
        options: [
          '女の警察官が道を教えていました。',
          '小さい男の子が一人で泣いていました。',
          '大勢の子供たちが遊んでいました。',
          '男の人が買い物を手伝っていました。',
        ],
        optionsId: [
          'Seorang polisi perempuan sedang menunjukkan jalan.',
          'Seorang anak laki-laki kecil sedang menangis sendirian.',
          'Banyak anak-anak sedang bermain.',
          'Seorang laki-laki sedang membantu berbelanja.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「大きいデパートの前を通ったとき、小さい男の子が一人で泣いていました」 (Ketika melewati depan department store besar, seorang anak laki-laki kecil sedang menangis sendirian).',
      },
      {
        questionJp: '交番の警察官は男の子に何をあげましたか。',
        questionId: 'Apa yang diberikan polisi di pos polisi kepada anak laki-laki itu?',
        options: [
          '冷たいお茶です。',
          '甘いお菓子です。',
          '小さいおもちゃです。',
          '新しい本です。',
        ],
        optionsId: [
          'Teh dingin.',
          'Camilan manis.',
          'Mainan kecil.',
          'Buku baru.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 dijelaskan 「警察官は優しく笑って、男の子に冷たいお茶をあげました」 (Polisi itu tersenyum ramah dan memberikan teh dingin kepada anak laki-laki tersebut).',
      },
      {
        questionJp: 'お母さんはどれぐらいしてから交番に来ましたか。',
        questionId: 'Kira-kira berapa lama kemudian ibu datang ke pos polisi?',
        options: [
          '五分ぐらいしてからです。',
          '一時間ぐらいしてからです。',
          '十分ぐらいしてからです。',
          '三十分ぐらいしてからです。',
        ],
        optionsId: [
          'Sekitar lima menit kemudian.',
          'Sekitar satu jam kemudian.',
          'Sekitar sepuluh menit kemudian.',
          'Sekitar tiga puluh menit kemudian.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「十分ぐらいしてから、一人の女の人が急いで交番に入って来ました。男の子のお母さんでした」 (Sekitar sepuluh menit kemudian, ibu anak laki-laki itu datang ke pos polisi).',
      },
    ],
    level: 'hard',
  },
];
