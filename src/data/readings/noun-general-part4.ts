import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_GENERAL_PART4: QuizReadingRaw[] = [
  {
    title: 'Membuat Jadwal Belajar Harian di Kamar',
    titleJp: '部屋の毎日の勉強のスケジュール',
    paragraphs: [
      {
        jp: '今月から、わたしは毎日の勉強のスケジュールを作っています。先月までは時間がなくて、宿題を忘れることがよくありました。それで、大きい白い紙に一週間の予定を書いて、机の前の壁に貼りました。朝は六時半に起きて、顔を洗ってから二十分ぐらい漢字を覚えています。朝は部屋が静かですから、夜より集中できます。',
        id: 'Mulai bulan ini, saya membuat jadwal belajar harian. Sampai bulan lalu karena tidak punya waktu, saya sering lupa mengerjakan PR. Oleh karena itu, saya menulis rencana satu minggu di kertas putih besar dan menempelkannya di dinding depan meja. Pagi hari saya bangun pukul setengah tujuh, lalu setelah mencuci muka saya menghafal kanji sekitar dua puluh menit. Karena kamar tenang di pagi hari, saya bisa lebih berkonsentrasi daripada malam hari.',
      },
      {
        jp: '学校の授業は午前九時から午後一時まであります。授業が終わってから、わたしは学校の食堂で友達と昼ご飯を食べます。午後二時ごろに家へ帰って、少し休んでから日本語の宿題をしています。分からない言葉があったら、すぐ辞書で調べてノートに書きます。毎日一時間は必ず机に向かうことにしています。',
        id: 'Pelajaran di sekolah berlangsung dari pukul sembilan pagi sampai pukul satu siang. Setelah pelajaran selesai, saya makan siang bersama teman di kantin sekolah. Sekitar pukul dua siang saya pulang ke rumah, beristirahat sebentar, lalu mengerjakan PR bahasa Jepang. Kalau ada kata yang tidak dimengerti, saya langsung mencarinya di kamus dan menulisnya di buku catatan. Setiap hari saya membiasakan diri untuk pasti belajar di meja selama satu jam.',
      },
      {
        jp: '夜は家族と晩ご飯を食べて、テレビを見てゆっくり過ごします。寝る前に、次の日の学校の準備をして、スケジュール表をチェックしています。予定どおりに勉強できたら、カレンダーに赤い丸をつけます。赤い丸が増えると、とてもうれしい気持ちになります。これからもこのスケジュールを続けて、日本語をもっと上手になりたいです。',
        id: 'Malam hari saya makan malam bersama keluarga dan bersantai sambil menonton televisi. Sebelum tidur, saya menyiapkan keperluan sekolah untuk hari berikutnya dan memeriksa tabel jadwal. Kalau berhasil belajar sesuai rencana, saya memberi lingkaran merah di kalender. Saat lingkaran merah bertambah, perasaan saya menjadi sangat senang. Mulai sekarang pun saya ingin terus melanjutkan jadwal ini agar bahasa Jepang saya menjadi lebih mahir.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はどうして毎日の勉強のスケジュールを作りましたか。',
        questionId: 'Mengapa orang ini membuat jadwal belajar harian?',
        options: [
          '先生に作るように言われたからです。',
          '先月まで時間がなくて、宿題をよく忘れていたからです。',
          '友達と一緒に勉強する時間を決めたかったからです。',
          '新しい大きい机を買ったからです。',
        ],
        optionsId: [
          'Karena disuruh membuatnya oleh guru.',
          'Karena sampai bulan lalu tidak punya waktu dan sering melupakan PR.',
          'Karena ingin menentukan waktu belajar bersama teman.',
          'Karena baru membeli meja besar yang baru.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menjelaskan 「先月までは時間がなくて、宿題を忘れることがよくありました。それで、大きい白い紙に一週間の予定を書いて…」 (Sampai bulan lalu tidak punya waktu dan sering lupa PR, sehingga ia membuat jadwal).',
      },
      {
        questionJp: 'この人は朝、いつ漢字を覚えていますか。',
        questionId: 'Kapan orang ini menghafal kanji pada pagi hari?',
        options: [
          '六時半に起きて、顔を洗ってから覚えています。',
          '学校の食堂で朝ご飯を食べてから覚えています。',
          '授業が始まる十分前に教室で覚えています。',
          '夜寝る前に三十分ぐらい覚えています。',
        ],
        optionsId: [
          'Setelah bangun pukul setengah tujuh dan mencuci muka.',
          'Setelah makan pagi di kantin sekolah.',
          'Sepuluh menit sebelum pelajaran dimulai di ruang kelas.',
          'Sekitar tiga puluh menit sebelum tidur malam.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama tertulis 「朝は六時半に起きて、顔を洗ってから二十分ぐらい漢字を覚えています。」 (Bangun pukul 6.30, setelah mencuci muka lalu menghafal kanji sekitar 20 menit).',
      },
      {
        questionJp: '予定どおりに勉強できたら、この人は何をしますか。',
        questionId: 'Apa yang dilakukan orang ini jika berhasil belajar sesuai rencana?',
        options: [
          '新しい辞書を買います。',
          '友達に電話をします。',
          'カレンダーに赤い丸をつけます。',
          '壁の白い紙を新しくします。',
        ],
        optionsId: [
          'Membeli kamus baru.',
          'Menelepon teman.',
          'Memberi lingkaran merah di kalender.',
          'Mengganti kertas putih di dinding dengan yang baru.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyebutkan 「予定どおりに勉強できたら、カレンダーに赤い丸をつけます。」 (Jika bisa belajar sesuai rencana, ia memberi lingkaran merah di kalender).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Belanja Alat Tulis Baru untuk Semester Depan',
    titleJp: '新しい学期のための文房具の買い物',
    paragraphs: [
      {
        jp: '来週から学校の新しい学期が始まります。それで、昨日の日曜日に駅の近くの大きい文房具屋へ行きました。今使っているノートがもうすぐ終わりますから、新しいノートを三冊買いたかったです。お店の中はとても広くて、きれいなペンや紙がたくさん並んでいました。休みの日でしたから、家族連れや学生がたくさん買い物をしていました。',
        id: 'Mulai minggu depan semester baru di sekolah akan dimulai. Oleh karena itu, kemarin hari Minggu saya pergi ke toko alat tulis besar di dekat stasiun. Karena buku catatan yang sedang saya pakai hampir habis, saya ingin membeli tiga buku catatan baru. Di dalam toko sangat luas, dan banyak pena serta kertas yang bagus berjejer. Karena hari libur, banyak keluarga dan pelajar yang sedang berbelanja.',
      },
      {
        jp: 'わたしはまず、漢字の練習用のノートと青い色のノートを選びました。次に、書きやすい黒いボールペンと赤いペンを探しました。赤いペンは、大事な言葉に線を引くときに使います。それから、小さい消しゴムと定規もかごに入れました。高いペンもありましたが、安くて軽いペンのほうが使いやすかったです。',
        id: 'Pertama-tama, saya memilih buku catatan khusus latihan kanji dan buku catatan berwarna biru. Berikutnya, saya mencari pulpen hitam yang nyaman dipakai menulis dan pena merah. Pena merah saya gunakan saat menggarisbawahi kata-kata penting. Setelah itu, saya juga memasukkan penghapus kecil dan penggaris ke dalam keranjang. Ada juga pena yang mahal, tetapi pena yang murah dan ringan lebih mudah dipakai.',
      },
      {
        jp: '全部で千二百円ぐらいになりました。思ったより安かったので、かわいい色の付箋も一つ買いました。家へ帰ってから、新しいノートに自分の名前とクラスを書きました。新しい文房具を机の上に並べると、勉強が楽しみになります。来週からの授業も、みんなで楽しく頑張りましょうと思います。',
        id: 'Total semuanya menjadi sekitar seribu dua ratus yen. Karena lebih murah dari yang saya kira, saya juga membeli satu kertas tempel (sticky notes) berwarna lucu. Setelah pulang ke rumah, saya menulis nama saya sendiri dan kelas di buku catatan baru. Saat menata alat tulis baru di atas meja, belajar terasa menyenangkan. Saya berpikir, mari bersemangat dengan gembira bersama-sama untuk pelajaran mulai minggu depan.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はどうして文房具屋へ行きましたか。',
        questionId: 'Mengapa orang ini pergi ke toko alat tulis?',
        options: [
          '友達の誕生日のプレゼントを買うためです。',
          '来週から新しい学期が始まって、新しいノートなどが買いたかったからです。',
          '駅の前でアルバイトをするためです。',
          '学校で使う大きい辞書を探していたからです。',
        ],
        optionsId: [
          'Untuk membeli hadiah ulang tahun teman.',
          'Karena minggu depan semester baru dimulai dan ia ingin membeli buku catatan baru dan lainnya.',
          'Untuk bekerja paruh waktu di depan stasiun.',
          'Karena sedang mencari kamus besar untuk dipakai di sekolah.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyatakan 「来週から学校の新しい学期が始まります。それで、昨日の日曜日に駅の近くの大きい文房具屋へ行きました。…新しいノートを三冊買いたかったです。」.',
      },
      {
        questionJp: 'この人は赤いペンを何のために使いますか。',
        questionId: 'Untuk apa orang ini menggunakan pena merah?',
        options: [
          'ノートに自分の名前を書くときに使います。',
          '漢字の練習をするときに使います。',
          '友達に手紙を書くときに使います。',
          '大事な言葉に線を引くときに使います。',
        ],
        optionsId: [
          'Dipakai saat menulis nama sendiri di buku catatan.',
          'Dipakai saat berlatih kanji.',
          'Dipakai saat menulis surat untuk teman.',
          'Dipakai saat menggarisbawahi kata-kata penting.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua tertulis 「赤いペンは、大事な言葉に線を引くときに使います。」 (Pena merah dipakai saat menggarisbawahi kata-kata penting).',
      },
      {
        questionJp: 'この人はどうして付箋も一つ買いましたか。',
        questionId: 'Mengapa orang ini juga membeli satu kertas tempel (sticky notes)?',
        options: [
          '合計の値段が思ったより安かったからです。',
          'お店の人が無料でもらえると言ったからです。',
          '先生に必ず買うように言われたからです。',
          '消しゴムが売り切れていたからです。',
        ],
        optionsId: [
          'Karena total harganya lebih murah dari yang ia kira.',
          'Karena pegawai toko bilang bisa didapat gratis.',
          'Karena guru menyuruhnya untuk pasti membelinya.',
          'Karena penghapusnya sudah habis terjual.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyebutkan 「思ったより安かったので、かわいい色の付箋も一つ買いました。」 (Karena lebih murah dari yang dikira, ia juga membeli satu sticky notes).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Kegiatan Klub Memasak di Sekolah',
    titleJp: '学校の料理クラブの活動',
    paragraphs: [
      {
        jp: 'わたしは今年から、学校の料理クラブに入っています。活動は毎週水曜日の午後三時半から五時まで、二階の調理室で行います。クラブのメンバーは全部で十二人いて、いろいろな国の学生が参加しています。みんなで日本の家庭料理や、それぞれの国の料理を作って食べます。わたしは料理があまり上手ではありませんが、毎回とても楽しいです。',
        id: 'Mulai tahun ini, saya bergabung dengan klub memasak di sekolah. Kegiatannya dilaksanakan setiap hari Rabu dari pukul setengah empat sampai pukul lima sore di ruang tata boga lantai dua. Anggota klub seluruhnya ada dua belas orang, dan pelajar dari berbagai negara ikut berpartisipasi. Bersama-sama kami membuat dan makan masakan rumahan Jepang serta masakan dari negara masing-masing. Saya tidak terlalu pandai memasak, tetapi setiap kali terasa sangat menyenangkan.',
      },
      {
        jp: '先週の水曜日は、みんなでカレーライスと野菜サラダを作りました。まず、手をきれいに洗ってから、エプロンをつけました。わたしは友達のマリアさんと一緒に、にんじんとじゃがいもを切りました。少し時間がかかりましたが、先輩が親切に切り方を教えてくれました。大きいなべでゆっくり煮ると、調理室中がいいにおいになりました。',
        id: 'Hari Rabu minggu lalu, kami semua membuat nasi kari dan salad sayur. Pertama, setelah mencuci tangan sampai bersih, kami memakai celemek. Saya bersama teman saya Maria memotong wortel dan kentang. Agak memakan waktu, tetapi senior dengan ramah mengajari cara memotongnya. Ketika dimasak pelan-pelan dalam panci besar, seluruh ruang tata boga menjadi harum.',
      },
      {
        jp: '料理ができてから、テーブルに並べてみんなで「いただきます」と言いました。自分たちで作ったカレーは、お店で食べるカレーよりおいしく感じました。食べ終わったあとは、全員でお皿やなべをきれいに洗って片付けました。来週の水曜日は「日本の卵焼きを作りましょう」と部長が言いました。家でも少し練習してから参加したいです。',
        id: 'Setelah masakan matang, kami menatanya di meja lalu bersama-sama mengucapkan "Itadakimasu". Kari yang kami buat sendiri terasa lebih enak daripada kari yang dimakan di restoran. Setelah selesai makan, semua orang mencuci piring dan panci sampai bersih lalu membereskannya. Untuk hari Rabu minggu depan, ketua klub berkata, "Mari kita membuat tamagoyaki Jepang." Saya ingin berlatih sedikit di rumah dulu sebelum ikut serta.',
      },
    ],
    questions: [
      {
        questionJp: '料理クラブの活動はいつ、どこでありますか。',
        questionId: 'Kapan dan di mana kegiatan klub memasak diadakan?',
        options: [
          '毎週月曜日の午前中に一階の食堂であります。',
          '毎週水曜日の午後三時半から二階の調理室であります。',
          '毎週金曜日の午後五時から教室であります。',
          '毎週土曜日の昼に学校の庭であります。',
        ],
        optionsId: [
          'Setiap Senin pagi di kantin lantai satu.',
          'Setiap Rabu mulai pukul setengah empat sore di ruang tata boga lantai dua.',
          'Setiap Jumat mulai pukul lima sore di ruang kelas.',
          'Setiap Sabtu siang di halaman sekolah.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menjelaskan 「活動は毎週水曜日の午後三時半から五時まで、二階の調理室で行います。」.',
      },
      {
        questionJp: '先週の水曜日、この人はマリアさんと一緒に何をしましたか。',
        questionId: 'Pada Rabu minggu lalu, apa yang dilakukan orang ini bersama Maria?',
        options: [
          '大きいなべでお湯を沸かしました。',
          '卵焼きを作りました。',
          'にんじんとじゃがいもを切りました。',
          '野菜サラダのお皿を並べました。',
        ],
        optionsId: [
          'Merebus air di panci besar.',
          'Membuat tamagoyaki.',
          'Memotong wortel dan kentang.',
          'Menata piring salad sayur.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan 「わたしは友達のマリアさんと一緒に、にんじんとじゃがいもを切りました。」.',
      },
      {
        questionJp: '来週の水曜日、料理クラブで何を作る予定ですか。',
        questionId: 'Apa yang direncanakan untuk dibuat di klub memasak hari Rabu minggu depan?',
        options: [
          'カレーライスです。',
          '野菜サラダです。',
          'マリアさんの国の料理です。',
          '日本の卵焼きです。',
        ],
        optionsId: [
          'Nasi kari.',
          'Salad sayur.',
          'Masakan dari negara Maria.',
          'Tamagoyaki Jepang.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga tertulis 「来週の水曜日は『日本の卵焼きを作りましょう』と部長が言いました。」.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Mengunjungi Museum Sejarah Kota Bersama Teman',
    titleJp: '友達と町の歴史博物館へ行った日',
    paragraphs: [
      {
        jp: '先月の休みに、わたしは同じクラスの鈴木さんと町の歴史博物館へ行きました。学校の授業で、住んでいる町の歴史について調べる宿題が出たからです。博物館は駅からバスで十五分ぐらいの静かな場所にあります。学生証を見せると、入場料は普通の人より安くて二百円でした。建物の中は涼しくて、とてもきれいでした。',
        id: 'Pada hari libur bulan lalu, saya pergi ke museum sejarah kota bersama teman sekelas saya, Suzuki. Itu karena di pelajaran sekolah ada PR untuk meneliti sejarah kota tempat tinggal kami. Museum terletak di tempat yang tenang sekitar lima belas menit naik bus dari stasiun. Ketika menunjukkan kartu pelajar, tiket masuknya lebih murah daripada orang umum, yaitu dua ratus yen. Di dalam gedung sejuk dan sangat bersih.',
      },
      {
        jp: '一階では、百年前の町の大きい地図と古い写真が展示してありました。今と違って、昔は高いビルがなくて、はたけや木がたくさんありました。二階には、昔の人が使っていた着物や食器や学校の机が並んでいました。わたしたちは説明を読みながら、大事なことをノートにメモしました。鈴木さんは昔の小学生の教科書を見て、とても驚いていました。',
        id: 'Di lantai satu, dipamerkan peta besar kota seratus tahun yang lalu dan foto-foto lama. Berbeda dengan sekarang, dahulu tidak ada gedung tinggi, melainkan banyak ladang dan pohon. Di lantai dua, berjejer kimono, peralatan makan, dan meja sekolah yang dulu dipakai orang zaman dahulu. Sambil membaca penjelasan, kami mencatat hal-hal penting di buku catatan. Suzuki terlihat sangat terkejut melihat buku pelajaran anak SD zaman dulu.',
      },
      {
        jp: '二時間ぐらい見学してから、一階の小さいお店で絵はがきを二枚買いました。それから、博物館の前の公園のベンチで飲み物を飲みながら少し休みました。本で読むだけより、実際に古いものを見たほうがずっとよく分かりました。次の日の授業で、わたしたちは調べたことをみんなの前で発表しました。先生に「とてもよく調べましたね」とほめられてうれしかったです。',
        id: 'Setelah berkeliling melihat-lihat sekitar dua jam, saya membeli dua lembar kartu pos di toko kecil lantai satu. Setelah itu, kami beristirahat sebentar sambil minum di bangku taman depan museum. Daripada hanya membaca di buku, melihat barang-barang kuno secara langsung membuat kami jauh lebih paham. Pada pelajaran hari berikutnya, kami mempresentasikan hasil penelitian kami di depan semua orang. Kami senang karena dipuji guru, "Kalian menelitinya dengan sangat baik, ya."',
      },
    ],
    questions: [
      {
        questionJp: '二人はどうして町の歴史博物館へ行きましたか。',
        questionId: 'Mengapa mereka berdua pergi ke museum sejarah kota?',
        options: [
          '学校の授業で町の歴史を調べる宿題が出たからです。',
          '博物館の中でアルバイトをしたかったからです。',
          '鈴木さんが古い着物を買いたかったからです。',
          '雨が降っていて外で遊べなかったからです。',
        ],
        optionsId: [
          'Karena di pelajaran sekolah ada PR meneliti sejarah kota.',
          'Karena ingin bekerja paruh waktu di dalam museum.',
          'Karena Suzuki ingin membeli kimono kuno.',
          'Karena hujan turun dan tidak bisa bermain di luar.',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan 「学校の授業で、住んでいる町の歴史について調べる宿題が出たからです。」.',
      },
      {
        questionJp: '博物館の二階には何がありましたか。',
        questionId: 'Apa yang ada di lantai dua museum?',
        options: [
          '絵はがきを売っている小さいお店です。',
          '百年前の町の大きい地図と写真だけです。',
          '昔の着物や食器や学校の机などです。',
          '飲み物を飲むためのベンチです。',
        ],
        optionsId: [
          'Toko kecil yang menjual kartu pos.',
          'Hanya peta besar dan foto kota seratus tahun yang lalu.',
          'Kimono, peralatan makan, meja sekolah zaman dulu, dan lainnya.',
          'Bangku untuk minum minuman.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menjelaskan 「二階には、昔の人が使っていた着物や食器や学校の机が並んでいました。」.',
      },
      {
        questionJp: '二人は博物館を見学したあと、すぐ何をしましたか。',
        questionId: 'Apa yang dilakukan mereka segera setelah berkeliling museum?',
        options: [
          'すぐバスに乗って学校へ戻りました。',
          '一階の小さいお店で絵はがきを買いました。',
          '先生に電話をして報告しました。',
          '二階の展示をもう一度見に行きました。',
        ],
        optionsId: [
          'Langsung naik bus kembali ke sekolah.',
          'Membeli kartu pos di toko kecil lantai satu.',
          'Menelepon guru untuk melapor.',
          'Pergi melihat pameran lantai dua sekali lagi.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga tertulis 「二時間ぐらい見学してから、一階の小さいお店で絵はがきを二枚買いました。」.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Menjaga Kesehatan dengan Joging Pagi di Taman',
    titleJp: '朝の公園のジョギングと健康',
    paragraphs: [
      {
        jp: '二か月前から、わたしは毎朝アパートの近くの公園でジョギングをしています。前はあまり運動をしていなかったので、すぐ疲れてしまいました。健康のために何か運動を始めたいと思って、お金がかからないジョギングを選びました。朝六時に起きて、運動靴をはいて外へ出ます。朝の空気は涼しくて気持ちがいいですから、目がよく覚めます。',
        id: 'Sejak dua bulan yang lalu, saya joging setiap pagi di taman dekat apartemen. Sebelumnya karena jarang berolahraga, saya jadi cepat lelah. Karena ingin memulai suatu olahraga demi kesehatan, saya memilih joging yang tidak memakan biaya. Saya bangun pukul enam pagi, memakai sepatu olahraga, lalu keluar rumah. Karena udara pagi sejuk dan menyegarkan, mata saya jadi segar terbuka.',
      },
      {
        jp: '公園の広い道を一周すると、だいたい十分ぐらいかかります。最初のころは一周走るだけでも大変でしたが、今は三周走れるようになりました。公園には、犬と散歩している人や体操をしているお年寄りもたくさんいます。すれ違うときに「おはようございます」とあいさつをするのが楽しみです。走り終わってから、ベンチで冷たい水を飲んで少し休みます。',
        id: 'Jika mengelilingi jalan luas di taman satu putaran, kira-kira memakan waktu sekitar sepuluh menit. Pada awalnya berlari satu putaran saja sudah berat, tetapi sekarang saya sudah bisa berlari tiga putaran. Di taman juga ada banyak orang yang berjalan-jalan dengan anjing dan lansia yang sedang senam. Saat berpapasan, menyapa "Selamat pagi" menjadi hal yang menyenangkan. Setelah selesai berlari, saya minum air dingin di bangku dan beristirahat sebentar.',
      },
      {
        jp: '七時ごろにアパートへ帰って、シャワーを浴びてから朝ご飯を食べます。運動をしたあとは、前より朝ご飯がとてもおいしく感じます。最近は夜もよく眠れるようになって、学校の授業にも元気に出ています。雨の日は外で走れませんから、部屋の中で簡単なストレッチをしています。これからもずっと健康な体でいたいです。',
        id: 'Sekitar pukul tujuh saya pulang ke apartemen, mandi pancuran, lalu sarapan. Setelah berolahraga, sarapan terasa jauh lebih enak daripada sebelumnya. Akhir-akhir ini saya juga bisa tidur lebih nyenyak di malam hari dan mengikuti pelajaran sekolah dengan bugar. Pada hari hujan karena tidak bisa berlari di luar, saya melakukan peregangan sederhana di dalam kamar. Mulai sekarang pun saya ingin selalu memiliki tubuh yang sehat.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はどうしてジョギングを選びましたか。',
        questionId: 'Mengapa orang ini memilih joging?',
        options: [
          '友達に一緒に走ろうと誘われたからです。',
          '学校の体育のテストがあるからです。',
          '健康のために運動したくて、お金がかからないからです。',
          '新しい高い運動靴を買ったからです。',
        ],
        optionsId: [
          'Karena diajak teman untuk berlari bersama.',
          'Karena ada ujian olahraga di sekolah.',
          'Karena ingin berolahraga demi kesehatan dan tidak memakan biaya.',
          'Karena baru membeli sepatu olahraga mahal yang baru.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyatakan 「健康のために何か運動を始めたいと思って、お金がかからないジョギングを選びました。」.',
      },
      {
        questionJp: 'この人は今、公園の道を何周走っていますか。',
        questionId: 'Sekarang orang ini berlari berapa putaran di jalan taman?',
        options: [
          '一周です。',
          '二周です。',
          '四周です。',
          '三周です。',
        ],
        optionsId: [
          'Satu putaran.',
          'Dua putaran.',
          'Empat putaran.',
          'Tiga putaran.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua tertulis 「最初のころは一周走るだけでも大変でしたが、今は三周走れるようになりました。」 (Sekarang sudah bisa berlari tiga putaran).',
      },
      {
        questionJp: '雨の日の朝、この人は何をしますか。',
        questionId: 'Pada pagi hari yang hujan, apa yang dilakukan orang ini?',
        options: [
          '部屋の中で簡単なストレッチをします。',
          '傘をさして公園を散歩します。',
          '七時までゆっくり寝ています。',
          '駅の近くのスポーツジムへ行きます。',
        ],
        optionsId: [
          'Melakukan peregangan sederhana di dalam kamar.',
          'Jalan-jalan di taman memakai payung.',
          'Tidur santai sampai pukul tujuh.',
          'Pergi ke tempat kebugaran dekat stasiun.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyebutkan 「雨の日は外で走れませんから、部屋の中で簡単なストレッチをしています。」.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Kelas Origami di Balai Warga',
    titleJp: '公民館の折り紙教室',
    paragraphs: [
      {
        jp: '先週の土曜日の午前中、わたしは町の公民館で開かれた折り紙教室に参加しました。アパートの掲示板でお知らせを見て、日本の伝統的な遊びをやってみたいと思ったからです。教室には子どもから大人まで、二十人ぐらいの人が集まっていました。先生は優しいおばあさんで、最初に色とりどりのきれいな紙をみんなに配りました。参加費は無料で、持ち物も何もいりませんでした。',
        id: 'Sabtu pagi minggu lalu, saya mengikuti kelas origami yang diadakan di balai warga kota. Itu karena saya melihat pengumuman di papan pengumuman apartemen dan ingin mencoba permainan tradisional Jepang. Di kelas berkumpul sekitar dua puluh orang mulai dari anak-anak hingga orang dewasa. Gurunya adalah seorang nenek yang ramah, dan pertama-tama beliau membagikan kertas warna-warni yang indah kepada semua orang. Biaya partisipasinya gratis dan tidak perlu membawa barang apa pun.',
      },
      {
        jp: 'はじめに、みんなで簡単な赤い花と緑の葉っぱを折りました。先生の動きを見ながら折りましたから、すぐ上手にできました。次に、少し難しい白いつるに挑戦しました。途中で折り方が分からなくなりましたが、隣に座っていた小学生の女の子が親切に教えてくれました。ゆっくり丁寧に折ると、きれいなつるが完成してとてもうれしかったです。',
        id: 'Pertama, kami semua melipat bunga merah dan daun hijau yang mudah. Karena melipat sambil melihat gerakan guru, saya langsung bisa membuatnya dengan rapi. Berikutnya, saya mencoba tantangan melipat bangau putih yang sedikit sulit. Di tengah jalan saya tidak tahu cara melipatnya, tetapi anak perempuan SD yang duduk di sebelah saya mengajari dengan ramah. Ketika saya lipat pelan-pelan dengan rapi, bangau yang indah pun selesai dan saya sangat senang.',
      },
      {
        jp: '教室が終わってから、みんなでお茶とお菓子をいただきながら少し話をしました。近所の人たちと日本語で話すいい機会になって、とても楽しかったです。作った花とつるは、大事に家へ持って帰って机の上に飾っています。来月も公民館で新しい教室がありますから、友達も誘ってまた行きたいです。次は小さい箱や動物の折り方を覚えたいと思います。',
        id: 'Setelah kelas selesai, kami semua berbincang sebentar sambil menikmati teh dan kue. Itu menjadi kesempatan yang baik untuk berbicara bahasa Jepang dengan warga sekitar, dan sangat menyenangkan. Bunga dan bangau yang saya buat saya bawa pulang dengan hati-hati lalu saya pajang di atas meja. Bulan depan juga ada kelas baru di balai warga, jadi saya ingin mengajak teman dan pergi lagi. Berikutnya saya ingin mempelajari cara melipat kotak kecil dan hewan.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はどうやって折り紙教室のことを知りましたか。',
        questionId: 'Bagaimana orang ini mengetahui tentang kelas origami?',
        options: [
          '学校の先生から手紙をもらいました。',
          'アパートの掲示板でお知らせを見ました。',
          '近所の小学生に教えてもらいました。',
          '町の新聞で写真を見ました。',
        ],
        optionsId: [
          'Menerima surat dari guru sekolah.',
          'Melihat pengumuman di papan pengumuman apartemen.',
          'Diberi tahu oleh anak SD tetangga.',
          'Melihat foto di koran kota.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menjelaskan 「アパートの掲示板でお知らせを見て、日本の伝統的な遊びをやってみたいと思ったからです。」.',
      },
      {
        questionJp: '白いつるを折っているとき、だれがこの人に教えてくれましたか。',
        questionId: 'Saat sedang melipat bangau putih, siapa yang mengajari orang ini?',
        options: [
          '隣に座っていた小学生の女の子です。',
          '一緒に行った学校の友達です。',
          'アパートの管理人さんです。',
          '公民館の受付の人です。',
        ],
        optionsId: [
          'Anak perempuan SD yang duduk di sebelahnya.',
          'Teman sekolah yang pergi bersamanya.',
          'Pengelola apartemen.',
          'Petugas resepsionis balai warga.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyebutkan 「途中で折り方が分からなくなりましたが、隣に座っていた小学生の女の子が親切に教えてくれました。」.',
      },
      {
        questionJp: 'この人は作った花とつるを今どうしていますか。',
        questionId: 'Bagaimana keadaan bunga dan bangau yang dibuat orang ini sekarang?',
        options: [
          '先生にプレゼントしました。',
          '公民館の壁に貼りました。',
          '国の家族へ手紙と一緒に送りました。',
          '家へ持って帰って机の上に飾っています。',
        ],
        optionsId: [
          'Dihadiahkan kepada guru.',
          'Ditempel di dinding balai warga.',
          'Dikirim bersama surat ke keluarga di negara asal.',
          'Dibawa pulang ke rumah dan dipajang di atas meja.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga tertulis 「作った花とつるは、大事に家へ持って帰って机の上に飾っています。」.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Persiapan Festival Budaya Sekolah pada Musim Gugur',
    titleJp: '秋の学校の文化祭の準備',
    paragraphs: [
      {
        jp: '来月の十月に、わたしの学校で年に一度の文化祭があります。先週の金曜日のホームルームで、クラスのみんなで何をするか話し合いました。いろいろな意見が出ましたが、最後にお茶とお菓子の喫茶店を開くことに決まりました。教室をきれいに飾って、来た人にゆっくり休んでもらいたいです。みんな今からとても楽しみにしています。',
        id: 'Bulan depan pada bulan Oktober, di sekolah saya akan diadakan festival budaya tahunan. Pada jam wali kelas hari Jumat minggu lalu, semua teman sekelas berdiskusi tentang apa yang akan kami lakukan. Berbagai pendapat muncul, tetapi akhirnya diputuskan untuk membuka kedai teh dan kue. Kami ingin menghias ruang kelas dengan indah agar orang yang datang bisa beristirahat dengan santai. Semua orang sudah sangat menantikannya sejak sekarang.',
      },
      {
        jp: '今週から、授業が終わってから毎日少しずつ準備を始めています。わたしは絵を描くのが好きですから、大きいポスターを作る係になりました。色鉛筆とサインペンを使って、お茶やケーキの絵をきれいに描いています。ほかの友達は、テーブルに置くメニューやきれいな紙の花を作っています。みんなで協力して作業すると、一人でするよりずっと早く進みます。',
        id: 'Mulai minggu ini, setelah pelajaran selesai kami mulai bersiap sedikit demi sedikit setiap hari. Karena saya suka menggambar, saya menjadi petugas pembuat poster besar. Memakai pensil warna dan spidol, saya menggambar ilustrasi teh dan kue dengan rapi. Teman-teman lain membuat menu untuk diletakkan di meja dan bunga kertas yang indah. Kalau bekerja sama bersama-sama, pekerjaannya maju jauh lebih cepat daripada sendirian.',
      },
      {
        jp: '昨日は、お客さんを迎えるときの日本語のあいさつも練習しました。「いらっしゃいませ、こちらへどうぞ」と大きい声で言う練習をしました。文化祭の当日は、午前十時から午後三時まで喫茶店を開ける予定です。学校のほかのクラスの人や、近所の人もたくさん来てくれるとうれしいです。当日はみんなで笑顔で「頑張りましょう」と言っています。',
        id: 'Kemarin, kami juga berlatih salam bahasa Jepang saat menyambut tamu. Kami berlatih mengucapkan "Selamat datang, silakan ke sebelah sini" dengan suara lantang. Pada hari festival budaya, kami berencana membuka kedai dari pukul sepuluh pagi sampai pukul tiga sore. Kami akan senang jika banyak siswa kelas lain dan warga sekitar yang datang. Untuk hari H nanti, kami semua berkata sambil tersenyum, "Mari kita berusaha sebaik mungkin."',
      },
    ],
    questions: [
      {
        questionJp: 'この人のクラスは文化祭で何をすることにしましたか。',
        questionId: 'Apa yang diputuskan untuk dilakukan kelas orang ini pada festival budaya?',
        options: [
          '日本の歌を歌うコンサートを開きます。',
          'いろいろな国の写真の展示をします。',
          'お茶とお菓子の喫茶店を開きます。',
          '古い本や文房具を売るお店を開きます。',
        ],
        optionsId: [
          'Mengadakan konser menyanyikan lagu Jepang.',
          'Mengadakan pameran foto berbagai negara.',
          'Membuka kedai teh dan kue.',
          'Membuka toko yang menjual buku lama dan alat tulis.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyatakan 「最後にお茶とお菓子の喫茶店を開くことに決まりました。」.',
      },
      {
        questionJp: 'この人はどうしてポスターを作る係になりましたか。',
        questionId: 'Mengapa orang ini menjadi petugas pembuat poster?',
        options: [
          '絵を描くのが好きだからです。',
          '大きい声であいさつができるからです。',
          'お菓子を作るのが上手だからです。',
          '先生に一人でやるように頼まれたからです。',
        ],
        optionsId: [
          'Karena suka menggambar.',
          'Karena bisa menyapa dengan suara lantang.',
          'Karena pandai membuat kue.',
          'Karena diminta guru untuk melakukannya sendirian.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyebutkan 「わたしは絵を描くのが好きですから、大きいポスターを作る係になりました。」.',
      },
      {
        questionJp: '文化祭の当日、喫茶店は何時から何時まで開けますか。',
        questionId: 'Pada hari festival budaya, dari pukul berapa sampai pukul berapa kedai dibuka?',
        options: [
          '午前九時から午後一時までです。',
          '午前十時から午後三時までです。',
          '午後一時から午後五時までです。',
          '午前十時から午後四時までです。',
        ],
        optionsId: [
          'Dari pukul sembilan pagi sampai pukul satu siang.',
          'Dari pukul sepuluh pagi sampai pukul tiga sore.',
          'Dari pukul satu siang sampai pukul lima sore.',
          'Dari pukul sepuluh pagi sampai pukul empat sore.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga tertulis 「文化祭の当日は、午前十時から午後三時まで喫茶店を開ける予定です。」.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Belajar Bersama di Kafe Dekat Stasiun Sebelum Ujian',
    titleJp: 'テストの前の駅前のカフェ勉強',
    paragraphs: [
      {
        jp: '来週の月曜日に、日本語の文法と言葉の大きいテストがあります。それで、昨日の金曜日の午後、同じクラスの友達二人と駅前のカフェで勉強しました。そのカフェは二階に広い席があって、いつも静かですから勉強しやすいです。窓の近くの大きいテーブルに座って、三人で教科書とノートを広げました。まず、わたしは温かい紅茶を、友達二人はコーヒーを注文しました。',
        id: 'Hari Senin minggu depan ada ujian besar tata bahasa dan kosakata bahasa Jepang. Oleh karena itu, kemarin Jumat sore saya belajar di kafe depan stasiun bersama dua teman sekelas. Kafe itu memiliki tempat duduk luas di lantai dua dan selalu tenang sehingga mudah untuk belajar. Kami duduk di meja besar dekat jendela lalu membuka buku pelajaran dan buku catatan bertiga. Pertama, saya memesan teh hangat dan kedua teman saya memesan kopi.',
      },
      {
        jp: '最初の二時間は、テストの範囲の文法を一つずつ復習しました。わたしは助詞の使い方が少し苦手でしたが、キムさんが分かりやすく説明してくれました。そのあと、お互いに言葉の意味を質問し合ってテストの練習をしました。一人で部屋で勉強するより、友達と一緒のほうが分からないところをすぐ聞けて便利です。時々笑いながら、楽しく勉強することができました。',
        id: 'Selama dua jam pertama, kami mengulang satu per satu tata bahasa yang menjadi cakupan ujian. Saya agak lemah dalam penggunaan partikel, tetapi Kim menjelaskannya dengan mudah dipahami. Setelah itu, kami saling menanyakan arti kata untuk berlatih ujian. Daripada belajar sendirian di kamar, bersama teman lebih praktis karena bisa langsung menanyakan bagian yang tidak dimengerti. Sambil sesekali tertawa, kami bisa belajar dengan menyenangkan.',
      },
      {
        jp: '四時ごろになって少し疲れましたから、ケーキを一つずつ頼んで休憩しました。甘いケーキを食べてから、最後にもう三十分だけ漢字の読み方を確認しました。五時にカフェを出て、駅の前で「月曜日のテスト、頑張りましょうね」と言って別れました。たくさん復習できましたから、前より自信がつきました。日曜日の夜も家でもう一度ノートを見直したいです。',
        id: 'Sekitar pukul empat karena agak lelah, kami memesan masing-masing satu potong kue lalu beristirahat. Setelah makan kue manis, terakhir kami mengecek cara baca kanji selama tiga puluh menit lagi saja. Pukul lima kami keluar dari kafe, lalu berpisah di depan stasiun sambil berkata, "Ayo semangat untuk ujian hari Senin, ya." Karena bisa banyak mengulang pelajaran, saya jadi lebih percaya diri daripada sebelumnya. Minggu malam pun saya ingin melihat ulang buku catatan sekali lagi di rumah.',
      },
    ],
    questions: [
      {
        questionJp: '三人はどうして駅前のカフェで勉強しましたか。',
        questionId: 'Mengapa mereka bertiga belajar di kafe depan stasiun?',
        options: [
          'ケーキが安くて有名だからです。',
          '学校の図書館が休みだったからです。',
          '二階に広い席があって静かで勉強しやすいからです。',
          'キムさんがそこでアルバイトをしているからです。',
        ],
        optionsId: [
          'Karena kuenya murah dan terkenal.',
          'Karena perpustakaan sekolah sedang tutup.',
          'Karena di lantai dua ada tempat duduk luas dan tenang sehingga mudah untuk belajar.',
          'Karena Kim bekerja paruh waktu di sana.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「そのカフェは二階に広い席があって、いつも静かですから勉強しやすいです。」.',
      },
      {
        questionJp: 'この人は何が少し苦手でしたか。',
        questionId: 'Dalam hal apa orang ini sedikit lemah?',
        options: [
          '漢字を書くことです。',
          '助詞の使い方です。',
          '日本語を話すことです。',
          '長い文章を読むことです。',
        ],
        optionsId: [
          'Menulis kanji.',
          'Penggunaan partikel.',
          'Berbicara bahasa Jepang.',
          'Membaca teks panjang.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menjelaskan 「わたしは助詞の使い方が少し苦手でしたが、キムさんが分かりやすく説明してくれました。」.',
      },
      {
        questionJp: 'ケーキを食べてから、三人は何をしましたか。',
        questionId: 'Setelah makan kue, apa yang dilakukan mereka bertiga?',
        options: [
          'すぐカフェを出て家へ帰りました。',
          'もう一度温かい紅茶を注文しました。',
          '文法の問題を二時間復習しました。',
          '三十分だけ漢字の読み方を確認しました。',
        ],
        optionsId: [
          'Langsung keluar dari kafe dan pulang ke rumah.',
          'Memesan teh hangat sekali lagi.',
          'Mengulang soal tata bahasa selama dua jam.',
          'Mengecek cara baca kanji selama tiga puluh menit saja.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga tertulis 「甘いケーキを食べてから、最後にもう三十分だけ漢字の読み方を確認しました。」.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Menulis Buku Harian Bahasa Jepang Setiap Malam',
    titleJp: '毎晩の日本語の日記',
    paragraphs: [
      {
        jp: '三か月前から、わたしは毎晩寝る前に日本語で日記を書いています。日本語の文章を上手に書けるようになりたいと思ったからです。使っているのは、青い表紙の小さいノートです。毎日、その日の天気や学校であったこと、食べたご飯などについて五、六行書いています。時間は十分ぐらいしかかかりませんから、忙しい日でも続けられます。',
        id: 'Sejak tiga bulan yang lalu, saya menulis buku harian dalam bahasa Jepang setiap malam sebelum tidur. Itu karena saya ingin bisa menulis kalimat bahasa Jepang dengan baik. Yang saya gunakan adalah buku catatan kecil bersampul biru. Setiap hari saya menulis lima atau enam baris tentang cuaca hari itu, kejadian di sekolah, makanan yang dimakan, dan sebagainya. Karena hanya memakan waktu sekitar sepuluh menit, pada hari sibuk pun tetap bisa dilanjutkan.',
      },
      {
        jp: '始めたばかりのころは、短い文を書くだけでもとても難しかったです。書きたい言葉が分からないときは、辞書で調べてから書いています。最近は少しずつ慣れてきて、前より長い文が書けるようになりました。授業で新しく習った文法を使うようにしていますから、いい復習になります。面白いことがあった日は、簡単な絵も一緒に描きます。',
        id: 'Saat baru memulai, menulis kalimat pendek saja terasa sangat sulit. Ketika tidak tahu kata yang ingin ditulis, saya mencarinya di kamus dulu baru menulisnya. Akhir-akhir ini saya mulai sedikit terbiasa dan bisa menulis kalimat yang lebih panjang daripada sebelumnya. Karena saya berusaha memakai tata bahasa yang baru dipelajari di kelas, ini menjadi latihan mengulang yang baik. Pada hari saat ada hal menarik, saya juga menggambar ilustrasi sederhana bersama tulisannya.',
      },
      {
        jp: '毎週月曜日に、わたしはこの日記を学校の先生に見せています。先生は間違えたところを赤いペンで直して、最後に優しいコメントを書いてくれます。「よく書けていますね」と書いてあると、また頑張ろうと思います。古いページを読み返すと、自分の日本語が上手になったことがよく分かります。これからもずっと日記を書き続けたいです。',
        id: 'Setiap hari Senin, saya memperlihatkan buku harian ini kepada guru di sekolah. Guru membetulkan bagian yang salah dengan pena merah, lalu menulis komentar ramah di bagian akhir. Kalau tertulis "Sudah ditulis dengan baik, ya", saya berpikir untuk berusaha lagi. Saat membaca ulang halaman-halaman lama, terlihat jelas bahwa bahasa Jepang saya menjadi lebih mahir. Mulai sekarang pun saya ingin terus menulis buku harian.',
      },
    ],
    questions: [
      {
        questionJp: 'この人は毎日どのくらい時間をかけて日記を書いていますか。',
        questionId: 'Kira-kira berapa lama waktu yang dihabiskan orang ini setiap hari untuk menulis buku harian?',
        options: [
          '十分ぐらいです。',
          '三十分ぐらいです。',
          '一時間ぐらいです。',
          '五分ぐらいです。',
        ],
        optionsId: [
          'Sekitar sepuluh menit.',
          'Sekitar tiga puluh menit.',
          'Sekitar satu jam.',
          'Sekitar lima menit.',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan 「時間は十分ぐらいしかかかりませんから、忙しい日でも続けられます。」 (Hanya memakan waktu sekitar sepuluh menit).',
      },
      {
        questionJp: '書きたい言葉が分からないとき、この人はどうしますか。',
        questionId: 'Ketika tidak tahu kata yang ingin ditulis, apa yang dilakukan orang ini?',
        options: [
          'すぐ友達に電話して聞きます。',
          'その日は日記を書くのをやめます。',
          '辞書で調べてから書きます。',
          '自分の国の言葉で書きます。',
        ],
        optionsId: [
          'Langsung menelepon teman untuk bertanya.',
          'Berhenti menulis buku harian pada hari itu.',
          'Mencarinya di kamus dulu baru menulisnya.',
          'Menulisnya dengan bahasa negara sendiri.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua tertulis 「書きたい言葉が分からないときは、辞書で調べてから書いています。」.',
      },
      {
        questionJp: '学校の先生はいつこの人の日記を見ますか。',
        questionId: 'Kapan guru sekolah melihat buku harian orang ini?',
        options: [
          '毎日授業の前に見ます。',
          '毎週金曜日の午後に見ます。',
          '一か月に一度だけ見ます。',
          '毎週月曜日に見ます。',
        ],
        optionsId: [
          'Setiap hari sebelum pelajaran.',
          'Setiap hari Jumat sore.',
          'Hanya sekali dalam sebulan.',
          'Setiap hari Senin.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyatakan 「毎週月曜日に、わたしはこの日記を学校の先生に見せています。」.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Mengikuti Kegiatan Sukarela Membersihkan Taman Kota',
    titleJp: '町の公園をきれいにするボランティア',
    paragraphs: [
      {
        jp: '昨日の日曜日の朝、わたしは町の公園を掃除するボランティアに参加しました。大学の友達に「一緒に行きませんか」と誘われたからです。午前八時半に公園の入り口に集まると、近所の人や学生が三十人ぐらい来ていました。天気がよくて、朝の風が涼しかったので、外で活動するのにちょうどいい日でした。みんなで軍手をはめて、ごみ袋をもらいました。',
        id: 'Kemarin hari Minggu pagi, saya mengikuti kegiatan sukarela membersihkan taman kota. Itu karena saya diajak teman universitas, "Mau pergi bersama?". Ketika berkumpul di pintu masuk taman pukul setengah sembilan pagi, sudah datang sekitar tiga puluh orang warga sekitar dan mahasiswa. Karena cuaca cerah dan angin pagi sejuk, hari itu sangat pas untuk beraktivitas di luar. Kami semua memakai sarung tangan kerja dan menerima kantong sampah.',
      },
      {
        jp: 'わたしたちは三つのグループに分かれて、公園のあちこちを歩きました。ベンチの下や木のかげに、ペットボトルや紙のごみがたくさん落ちていました。拾ったごみは、燃えるごみと燃えないごみにきちんと分けました。途中で、近所のおじいさんが「ありがとう、きれいになったね」と声をかけてくれました。一時間ぐらい掃除すると、袋がいくつもいっぱいになりました。',
        id: 'Kami dibagi menjadi tiga kelompok lalu berjalan ke berbagai sudut taman. Di bawah bangku dan di balik pepohonan, banyak botol plastik dan sampah kertas yang berserakan. Sampah yang dipungut kami pilah dengan rapi menjadi sampah yang bisa dibakar dan yang tidak bisa dibakar. Di tengah jalan, seorang kakek warga sekitar menyapa kami, "Terima kasih, jadi bersih ya." Setelah membersihkan sekitar satu jam, beberapa kantong sampah pun penuh.',
      },
      {
        jp: '掃除が終わってから、手をきれいに洗って、みんなで冷たいお茶を飲みました。少し汗をかきましたが、きれいになった公園を見てとてもいい気持ちになりました。同じグループになった大学生とも仲良くなって、連絡先を交換しました。普段の生活より早起きをして大変でしたが、参加して本当によかったです。来月も時間があったら、また友達と参加したいです。',
        id: 'Setelah selesai bersih-bersih, kami mencuci tangan sampai bersih lalu bersama-sama minum teh dingin. Meskipun sedikit berkeringat, melihat taman yang menjadi bersih membuat perasaan saya sangat senang. Saya juga menjadi akrab dengan mahasiswa yang satu kelompok dan bertukar kontak. Memang agak berat karena bangun lebih pagi daripada hari biasa, tetapi saya benar-benar senang sudah ikut serta. Bulan depan kalau ada waktu, saya ingin ikut lagi bersama teman.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はどうして公園の掃除のボランティアに参加しましたか。',
        questionId: 'Mengapa orang ini ikut kegiatan sukarela membersihkan taman?',
        options: [
          '学校の宿題だったからです。',
          '大学の友達に誘われたからです。',
          '近所のおじいさんに頼まれたからです。',
          'アルバイトのお金がもらえるからです。',
        ],
        optionsId: [
          'Karena merupakan PR dari sekolah.',
          'Karena diajak oleh teman universitas.',
          'Karena diminta oleh kakek warga sekitar.',
          'Karena bisa mendapatkan uang kerja paruh waktu.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menjelaskan 「大学の友達に『一緒に行きませんか』と誘われたからです。」.',
      },
      {
        questionJp: '拾ったごみはどうしましたか。',
        questionId: 'Apa yang dilakukan terhadap sampah yang dipungut?',
        options: [
          '燃えるごみと燃えないごみに分けました。',
          '全部一つの大きい袋にまとめました。',
          '自分の家へ持って帰って捨てました。',
          '公園のベンチの下に置きました。',
        ],
        optionsId: [
          'Dipilah menjadi sampah yang bisa dibakar dan yang tidak bisa dibakar.',
          'Disatukan semua dalam satu kantong besar.',
          'Dibawa pulang ke rumah masing-masing untuk dibuang.',
          'Diletakkan di bawah bangku taman.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyebutkan 「拾ったごみは、燃えるごみと燃えないごみにきちんと分けました。」.',
      },
      {
        questionJp: '掃除が終わってから、みんなで何をしましたか。',
        questionId: 'Setelah bersih-bersih selesai, apa yang mereka lakukan bersama?',
        options: [
          '公園の近くの食堂で朝ご飯を食べました。',
          'そのまま静かに家へ帰りました。',
          '手を洗って、冷たいお茶を飲みました。',
          '木の下で一時間ぐらい昼寝をしました。',
        ],
        optionsId: [
          'Sarapan di rumah makan dekat taman.',
          'Langsung pulang ke rumah dengan tenang.',
          'Mencuci tangan dan minum teh dingin.',
          'Tidur siang sekitar satu jam di bawah pohon.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga tertulis 「掃除が終わってから、手をきれいに洗って、みんなで冷たいお茶を飲みました。」.',
      },
    ],
    level: 'medium',
  },
];
