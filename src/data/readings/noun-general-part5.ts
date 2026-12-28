import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_GENERAL_PART5: QuizReadingRaw[] = [
  {
    title: 'Peraturan Penggunaan Ruang Belajar Mandiri di Sekolah',
    titleJp: '学校の自習室の使い方とルール',
    paragraphs: [
      {
        jp: 'わたしの日本語学校の三階に、広い自習室があります。この部屋は月曜日から土曜日まで、朝八時半から夜七時まで使うことができます。日曜日と祝日は休みなので、使うことができません。自習室へ入るまえに、入口の机にある紙に名前と時間を書かなければなりません。初めて使うときは、受付の先生に使い方を教えてもらいました。図書館より静かで机も大きいので、わたしは週に四回ぐらいここで勉強しています。',
        id: 'Di lantai tiga sekolah bahasa Jepang saya, terdapat ruang belajar mandiri yang luas. Ruangan ini dapat digunakan dari hari Senin sampai Sabtu, mulai pukul setengah sembilan pagi hingga pukul tujuh malam. Karena hari Minggu dan hari libur nasional tutup, ruangan ini tidak bisa digunakan. Sebelum masuk ke ruang belajar mandiri, kita harus menuliskan nama dan waktu pada kertas yang ada di meja pintu masuk. Saat pertama kali menggunakannya, saya diajari cara penggunaannya oleh guru di resepsionis. Karena lebih tenang daripada perpustakaan dan mejanya juga besar, saya belajar di sini sekitar empat kali seminggu.',
      },
      {
        jp: '自習室には、みんなが気持ちよく勉強するための大切なルールがあります。まず、部屋の中では大きい声で話したり、電話をしたりしてはいけません。携帯電話は入るまえに音が出ないようにしなければなりません。飲み物はふたがある水やお茶なら飲んでもいいですが、お菓子やパンを食べてはいけません。また、辞書やヘッドホンを借りたいときは、係の人に学生証を見せます。借りた物は帰るまえに必ず返さなければなりません。',
        id: 'Di ruang belajar mandiri, ada aturan penting agar semua orang bisa belajar dengan nyaman. Pertama, di dalam ruangan tidak boleh berbicara dengan suara keras atau menelepon. Sebelum masuk, telepon genggam harus diatur agar tidak mengeluarkan suara. Untuk minuman, air putih atau teh yang memiliki tutup boleh diminum, tetapi tidak boleh makan camilan atau roti. Selain itu, saat ingin meminjam kamus atau headphone, kita menunjukkan kartu pelajar kepada petugas. Barang yang dipinjam harus selalu dikembalikan sebelum pulang.',
      },
      {
        jp: 'わたしはいつも授業のあとで自習室へ行って、一時間半ぐらい復習します。分からない漢字があるときは、借りた電子辞書で調べながらノートにまとめます。先週のテストのまえは、毎日ここで勉強したおかげで、いい点を取ることができました。帰るまえに自分の机の上をきれいにして、いすをきちんとしまわなければなりません。ルールを守れば、自習室は日本語の勉強にとても便利な場所だと思います。',
        id: 'Saya selalu pergi ke ruang belajar mandiri setelah pelajaran selesai dan mengulang pelajaran selama sekitar satu setengah jam. Ketika ada kanji yang tidak saya mengerti, saya merangkumnya di buku catatan sambil mencarinya dengan kamus elektronik pinjaman. Sebelum ujian minggu lalu, berkat belajar setiap hari di sini, saya berhasil mendapatkan nilai yang bagus. Sebelum pulang, kita harus membersihkan atas meja sendiri dan merapikan kursi dengan baik. Jika mematuhi aturan, saya pikir ruang belajar mandiri adalah tempat yang sangat praktis untuk belajar bahasa Jepang.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はどうして図書館より自習室でよく勉強していますか。',
        questionId: 'Mengapa orang ini lebih sering belajar di ruang belajar mandiri daripada di perpustakaan?',
        options: [
          '日曜日も夜遅くまで開いているからです。',
          '図書館より静かで机も大きいからです。',
          'お菓子やパンを食べてもいいからです。',
          '友達と大きい声で話せるからです。',
        ],
        optionsId: [
          'Karena pada hari Minggu pun buka sampai larut malam.',
          'Karena lebih tenang daripada perpustakaan dan mejanya juga besar.',
          'Karena boleh makan camilan dan roti.',
          'Karena bisa berbicara dengan suara keras bersama teman.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「図書館より静かで机も大きいので、わたしは週に四回ぐらいここで勉強しています。」 (Karena lebih tenang daripada perpustakaan dan mejanya juga besar, saya belajar di sini sekitar empat kali seminggu).',
      },
      {
        questionJp: '自習室の中でしてもいいことはどれですか。',
        questionId: 'Manakah hal yang boleh dilakukan di dalam ruang belajar mandiri?',
        options: [
          'ふたがある水やお茶を飲むこと。',
          'パンやお菓子を食べること。',
          '小さい声で電話をすること。',
          '辞書を家へ持って帰ること。',
        ],
        optionsId: [
          'Minum air putih atau teh yang memiliki tutup.',
          'Makan roti atau camilan.',
          'Menelepon dengan suara pelan.',
          'Membawa pulang kamus ke rumah.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menjelaskan 「飲み物はふたがある水やお茶なら飲んでもいいですが、お菓子やパンを食べてはいけません。」 (Untuk minuman, air atau teh bertutup boleh diminum, tetapi camilan dan roti tidak boleh dimakan).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '自習室は月曜日から日曜日まで毎日使えます。',
          '自習室へ入るとき、紙に名前を書かなくてもいいです。',
          '辞書を借りたいときは、係の人に学生証を見せます。',
          'この人はいつも授業のまえに二時間ぐらい自習室で勉強します。',
        ],
        optionsId: [
          'Ruang belajar mandiri bisa dipakai setiap hari dari Senin sampai Minggu.',
          'Saat masuk ruang belajar mandiri, tidak perlu menulis nama di kertas.',
          'Saat ingin meminjam kamus, menunjukkan kartu pelajar kepada petugas.',
          'Orang ini selalu belajar sekitar dua jam di ruang belajar mandiri sebelum pelajaran.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyatakan 「辞書やヘッドホンを借りたいときは、係の人に学生証を見せます。」. Pilihan lain salah karena Minggu/hari libur tutup, harus menulis nama sebelum masuk, dan ia belajar 1,5 jam setelah pelajaran.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Bertukar Surat dengan Sahabat Pena dari Sekolah di Osaka',
    titleJp: '大阪の学校のペンフレンドとの手紙',
    paragraphs: [
      {
        jp: '半年まえに、学校の先生が大阪の高校生を紹介してくれました。名前は健太さんと言って、外国の文化に興味があるそうです。それから、わたしたちは月に一回ぐらい日本語で手紙をやりとりしています。メールやメッセージのほうが速いけれど、手紙には書いた人の気持ちが伝わると思います。健太さんはいつもきれいな絵はがきに、分かりやすい日本語で書いてくれます。わたしは手紙が届くたびに、とてもうれしい気持ちになります。',
        id: 'Enam bulan yang lalu, guru di sekolah memperkenalkan seorang siswa SMA di Osaka kepada saya. Namanya Kenta, dan katanya ia tertarik pada budaya asing. Sejak saat itu, kami saling berkirim surat dalam bahasa Jepang sekitar sebulan sekali. Email atau pesan memang lebih cepat, tetapi saya pikir dalam surat perasaan orang yang menulisnya dapat tersampaikan. Kenta selalu menulis dengan bahasa Jepang yang mudah dipahami di kartu pos bergambar yang indah. Setiap kali suratnya tiba, perasaan saya menjadi sangat gembira.',
      },
      {
        jp: '先週届いた手紙には、大阪の有名な食べ物や学校生活のことが書いてありました。また、手紙と一緒に大阪の地図と小さいお守りも送ってくれました。わたしは分からない言葉を辞書で調べながら、三回もその手紙を読みました。返事を書くまえに、日本の切手を買うために近くの郵便局へ行きました。わたしの返事には、自分の国の祭りや学校のクラブ活動の写真を二枚入れました。',
        id: 'Pada surat yang tiba minggu lalu, tertulis tentang makanan terkenal Osaka dan kehidupan sekolahnya. Selain itu, bersama suratnya ia juga mengirimkan peta Osaka dan jimat kecil. Sambil mencari kata-kata yang tidak saya mengerti di kamus, saya membaca surat itu sampai tiga kali. Sebelum menulis balasan, saya pergi ke kantor pos terdekat untuk membeli prangko Jepang. Di dalam surat balasan saya, saya memasukkan dua lembar foto festival negara saya dan kegiatan klub sekolah.',
      },
      {
        jp: 'わたしはまだ大阪へ行ったことがありませんが、健太さんの手紙を読んで行きたくなりました。健太さんも「夏休みに時間ができたら、ぜひ大阪へ遊びに来てください」と書いてくれました。そのときまでに、もっと上手に日本語が話せるようにならなければなりません。次の手紙では、わたしが作った料理のレシピを書いて送ろうと思います。手紙を書くことは、日本語のいい練習にもなるし、大切な友達もできて本当に良かったです。',
        id: 'Saya belum pernah pergi ke Osaka, tetapi setelah membaca surat Kenta saya jadi ingin pergi ke sana. Kenta juga menulis, "Kalau ada waktu saat liburan musim panas, silakan datang bermain ke Osaka." Sampai saat itu tiba, saya harus menjadi bisa berbicara bahasa Jepang dengan lebih mahir. Pada surat berikutnya, saya berencana menulis dan mengirim resep masakan yang saya buat. Menulis surat menjadi latihan bahasa Jepang yang bagus sekaligus membuat saya mendapatkan teman yang berharga, jadi sungguh sangat menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はどうしてメールより手紙がいいと思っていますか。',
        questionId: 'Mengapa orang ini menganggap surat lebih baik daripada email?',
        options: [
          '手紙のほうがメールより速く届くからです。',
          '切手を買うのが楽しいからです。',
          '書いた人の気持ちが伝わると思うからです。',
          'メールの書き方が分からないからです。',
        ],
        optionsId: [
          'Karena surat sampai lebih cepat daripada email.',
          'Karena membeli prangko itu menyenangkan.',
          'Karena ia pikir perasaan orang yang menulisnya dapat tersampaikan.',
          'Karena ia tidak tahu cara menulis email.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama tertulis 「メールやメッセージのほうが速いけれど、手紙には書いた人の気持ちが伝わると思います。」 (Email atau pesan lebih cepat, tetapi ia berpikir perasaan penulis tersampaikan lewat surat).',
      },
      {
        questionJp: '健太さんは先週、手紙と一緒に何を送ってくれましたか。',
        questionId: 'Apa yang dikirimkan Kenta bersama suratnya minggu lalu?',
        options: [
          '大阪の地図と小さいお守りです。',
          '自分の国の祭りの写真二枚です。',
          '日本の切手と料理のレシピです。',
          '日本語の辞書とノートです。',
        ],
        optionsId: [
          'Peta Osaka dan jimat kecil.',
          'Dua lembar foto festival negaranya.',
          'Prangko Jepang dan resep masakan.',
          'Kamus bahasa Jepang dan buku catatan.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyebutkan 「手紙と一緒に大阪の地図と小さいお守りも送ってくれました。」 (Bersama surat, ia juga mengirimkan peta Osaka dan jimat kecil).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'この人は去年の夏休みに大阪へ行ったことがあります。',
          'この人は健太さんに毎週一回手紙を送っています。',
          'この人は返事を書くまえに郵便局へ行って切手を買いました。',
          '健太さんは大学の先生に紹介してもらった友達です。',
        ],
        optionsId: [
          'Orang ini pernah pergi ke Osaka pada liburan musim panas tahun lalu.',
          'Orang ini mengirim surat kepada Kenta seminggu sekali.',
          'Orang ini pergi ke kantor pos untuk membeli prangko sebelum menulis balasan.',
          'Kenta adalah teman yang diperkenalkan oleh dosen universitas.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyatakan 「返事を書くまえに、日本の切手を買うために近くの郵便局へ行きました。」. Pilihan lain salah karena ia belum pernah ke Osaka, berkirim surat sebulan sekali, dan diperkenalkan oleh guru sekolah (学校の先生).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Pengalaman Pertama Mengikuti Kelas Kaligrafi Jepang di Klub Sekolah',
    titleJp: '学校のクラブで初めての書道体験',
    paragraphs: [
      {
        jp: '昨日の放課後、学校の書道クラブの体験会に参加しました。わたしは日本の書道を写真で見たことはありましたが、自分で書いたことはありませんでした。教室へ入ると、すみのいいにおいがして、静かで落ち着いた雰囲気でした。クラブの先輩が白い半紙と黒いすみと太いふでを貸してくれました。書くまえに、まず背筋を伸ばして正しく座らなければなりません。',
        id: 'Kemarin sepulang sekolah, saya mengikuti acara uji coba klub kaligrafi Jepang di sekolah. Saya pernah melihat kaligrafi Jepang di foto, tetapi belum pernah menulisnya sendiri. Ketika masuk ke ruang kelas, tercium aroma tinta hitam yang harum dengan suasana yang tenang dan damai. Kakak tingkat di klub meminjamkan kertas kaligrafi putih, tinta hitam, dan kuas tebal kepada saya. Sebelum menulis, pertama-tama kita harus meluruskan punggung dan duduk dengan benar.',
      },
      {
        jp: '最初に、先生がお手本として「春」という漢字を書いて見せてくれました。先生のふでの動きはゆっくりだけれど、力強くてとてもきれいでした。わたしも先生を見ながら書いてみましたが、ふでにすみをつけすぎて紙が黒くなってしまいました。先輩が「ふでの先を少し整えてから書くといいですよ」と優しく教えてくれました。そのあとで五枚ぐらい練習したら、最初よりずっと上手に書けるようになりました。',
        id: 'Pertama, guru menuliskan kanji "haru" (musim semi) sebagai contoh untuk diperlihatkan kepada kami. Gerakan kuas guru memang pelan, tetapi bertenaga dan sangat indah. Saya juga mencoba menulis sambil melihat guru, tetapi karena memberi terlalu banyak tinta pada kuas, kertasnya menjadi hitam kotor. Kakak tingkat mengajari dengan ramah, "Lebih baik merapikan ujung kuas sedikit sebelum menulis." Setelah itu, ketika saya berlatih sekitar lima lembar, saya menjadi bisa menulis jauh lebih baik daripada awalnya.',
      },
      {
        jp: '練習が終わったあとで、みんなで使ったふでを水道できれいに洗わなければなりません。すみが残っていると、次に使うときにふでが硬くなって使えなくなるそうです。最後に、一番よく書けた一枚に自分の名前を書いて、壁に貼りました。帰りまえに、先輩が「よかったら来月からクラブに入ってくださいね」と言ってくれました。日本の伝統文化を学びながら漢字の練習もできるので、来月から毎週木曜日に参加しようと思います。',
        id: 'Setelah latihan selesai, kami semua harus mencuci kuas yang telah dipakai sampai bersih di keran air. Katanya, jika tinta masih tersisa, saat dipakai berikutnya kuas akan mengeras dan tidak bisa digunakan. Terakhir, saya menulis nama saya di satu lembar yang paling bagus hasilnya, lalu menempelkannya di dinding. Sebelum pulang, kakak tingkat berkata, "Kalau berkenan, silakan bergabung dengan klub mulai bulan depan, ya." Karena bisa berlatih kanji sambil mempelajari budaya tradisional Jepang, saya berencana ikut setiap hari Kamis mulai bulan depan.',
      },
    ],
    questions: [
      {
        questionJp: 'この人は最初に書いたとき、どうして紙が黒くなってしまいましたか。',
        questionId: 'Mengapa kertas orang ini menjadi hitam kotor saat pertama kali menulis?',
        options: [
          '先輩のふでが古くて硬かったからです。',
          'ふでにすみをつけすぎたからです。',
          '水をこぼしてしまったからです。',
          '速く書きすぎたからです。',
        ],
        optionsId: [
          'Karena kuas milik kakak tingkat sudah tua dan keras.',
          'Karena memberi terlalu banyak tinta pada kuas.',
          'Karena tidak sengaja menumpahkan air.',
          'Karena menulis terlalu cepat.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua tertulis 「筆に墨をつけすぎて紙が黒くなってしまいました。」 (Karena memberi terlalu banyak tinta pada kuas, kertas menjadi hitam kotor).',
      },
      {
        questionJp: '練習が終わったあとで、どうしてふでをきれいに洗わなければなりませんか。',
        questionId: 'Mengapa kuas harus dicuci bersih setelah latihan selesai?',
        options: [
          '次に使うとき、ふでが硬くなって使えなくなるからです。',
          '自分の名前をきれいに書くためです。',
          '教室の机が汚れるからです。',
          '先生に新しいふでをもらうためです。',
        ],
        optionsId: [
          'Karena saat dipakai berikutnya kuas akan mengeras dan tidak bisa digunakan.',
          'Untuk menulis nama sendiri dengan rapi.',
          'Karena meja kelas akan menjadi kotor.',
          'Untuk mendapatkan kuas baru dari guru.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan 「墨が残っていると、次に使うときに筆が硬くなって使えなくなるそうです。」 (Katanya, jika tinta tersisa, saat dipakai berikutnya kuas akan mengeras dan tidak bisa dipakai).',
      },
      {
        questionJp: '正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar?',
        options: [
          'この人は昨日までに何度も書道を書いたことがありました。',
          'この人は自分のふでと半紙を家から持って行きました。',
          'この人は一番よく書けた一枚に名前を書いて壁に貼りました。',
          'この人は書道が難しかったので、来月から参加しないことにしました。',
        ],
        optionsId: [
          'Sebelum kemarin, orang ini sudah berkali-kali menulis kaligrafi.',
          'Orang ini membawa kuas dan kertas kaligrafinya sendiri dari rumah.',
          'Orang ini menulis namanya di satu lembar yang paling bagus lalu menempelkannya di dinding.',
          'Karena kaligrafi sulit, orang ini memutuskan tidak ikut mulai bulan depan.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyebutkan 「一番よく書けた一枚に自分の名前を書いて、壁に貼りました。」. Pilihan lain salah karena baru pertama kali menulis, meminjam alat dari senior, dan berencana ikut mulai bulan depan.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Mengatur Jadwal Belajar Bahasa Jepang dan Kerja Paruh Waktu',
    titleJp: '日本語の勉強とアルバイトのスケジュール',
    paragraphs: [
      {
        jp: 'わたしは平日の午前中、日本語学校で九時から十二時半まで勉強しています。先月から駅前の小さい喫茶店でアルバイトを始めました。仕事は火曜日と木曜日と土曜日の午後三時から七時までです。最初は勉強と仕事の両方を続けるのが大変だと思っていました。でも、一週間のスケジュールを紙に書いてみたら、時間が上手に使えるようになりました。',
        id: 'Pada hari kerja pagi, saya belajar di sekolah bahasa Jepang dari pukul sembilan sampai setengah satu siang. Sejak bulan lalu, saya mulai bekerja paruh waktu di kedai kopi kecil di depan stasiun. Jadwal kerjanya adalah hari Selasa, Kamis, dan Sabtu dari pukul tiga sore sampai pukul tujuh malam. Awalnya saya mengira akan berat untuk terus menjalani belajar dan bekerja sekaligus. Namun, setelah mencoba menuliskan jadwal satu minggu di kertas, saya menjadi bisa menggunakan waktu dengan baik.',
      },
      {
        jp: 'アルバイトのない月曜日と水曜日と金曜日の午後は、図書館で宿題をします。仕事がある日は、学校が終わったあとで一度家へ帰って昼ご飯を食べます。それから三十分ぐらい休んで、二時半に家を出なければなりません。店ではお客さんの注文を間違えてはいけませんから、いつもメモを取りながら聞いています。店長は厳しいけれど、仕事のあとで時々おいしいケーキをくれます。',
        id: 'Pada siang hari Senin, Rabu, dan Jumat saat tidak ada kerja paruh waktu, saya mengerjakan PR di perpustakaan. Pada hari ada pekerjaan, setelah sekolah selesai saya pulang ke rumah sekali untuk makan siang. Setelah itu saya beristirahat sekitar tiga puluh menit, lalu harus keluar rumah pada pukul setengah tiga. Di kedai tidak boleh salah mencatat pesanan pelanggan, jadi saya selalu mendengarkan sambil mencatat. Manajer kedai memang tegas, tetapi setelah bekerja terkadang ia memberi saya kue yang lezat.',
      },
      {
        jp: '学校へ行く電車の中では、単語帳を見たり日本語のニュースを聞いたりしています。片道二十五分かかるので、往復で毎日五十分も勉強することができます。前は夜遅くまで勉強していましたが、次の日に眠くなって授業に集中できませんでした。それで最近は、夜十一時まえに寝て、朝早く起きて漢字を覚えることにしました。夜の勉強より朝の勉強のほうが、頭によく入ると思います。',
        id: 'Di dalam kereta menuju sekolah, saya melakukan hal seperti melihat buku kosakata dan mendengarkan berita bahasa Jepang. Karena sekali jalan memakan waktu dua puluh lima menit, pulang pergi saya bisa belajar sampai lima puluh menit setiap hari. Sebelumnya saya belajar sampai larut malam, tetapi keesokan harinya saya mengantuk dan tidak bisa berkonsentrasi pada pelajaran. Oleh karena itu akhir-akhir ini, saya memutuskan tidur sebelum pukul sebelas malam dan bangun pagi-pagi untuk menghafal kanji. Saya pikir belajar di pagi hari lebih mudah masuk ke kepala daripada belajar di malam hari.',
      },
      {
        jp: '日曜日はアルバイトも学校もないので、一日ゆっくり休みます。部屋の掃除や洗濯をしたあとで、友達と映画を見に行ったり公園を散歩したりします。また、次の週の授業の予習も一時間ぐらいするようにしています。来月の日本語のテストに合格したいので、これからも無理をしないで頑張ろうと思います。アルバイトで日本のお客さんと話すことも、とてもいい会話の練習になっています。',
        id: 'Pada hari Minggu tidak ada kerja paruh waktu maupun sekolah, jadi saya beristirahat santai seharian. Setelah membersihkan kamar dan mencuci pakaian, saya melakukan hal seperti pergi menonton film bersama teman atau berjalan-jalan di taman. Selain itu, saya juga berusaha mempersiapkan pelajaran untuk minggu berikutnya sekitar satu jam. Karena ingin lulus ujian bahasa Jepang bulan depan, mulai sekarang pun saya berencana berusaha tanpa memaksakan diri. Berbicara dengan pelanggan Jepang saat kerja paruh waktu juga menjadi latihan percakapan yang sangat bagus.',
      },
    ],
    questions: [
      {
        questionJp: 'この人は一週間に何時間アルバイトをしていますか。',
        questionId: 'Berapa jam dalam seminggu orang ini bekerja paruh waktu?',
        options: [
          '八時間です。',
          '十時間です。',
          '十二時間です。',
          '十六時間です。',
        ],
        optionsId: [
          'Delapan jam.',
          'Sepuluh jam.',
          'Dua belas jam.',
          'Enam belas jam.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「仕事は火曜日と木曜日と土曜日の午後三時から七時までです。」 (Selasa, Kamis, Sabtu = 3 hari; pukul 15.00–19.00 = 4 jam per hari; total 3 × 4 = 12 jam).',
      },
      {
        questionJp: 'この人はどうして夜遅くまで勉強するのをやめましたか。',
        questionId: 'Mengapa orang ini berhenti belajar sampai larut malam?',
        options: [
          '夜十一時までアルバイトがあるからです。',
          '次の日に眠くなって授業に集中できなかったからです。',
          '店長に早く寝るように言われたからです。',
          '夜は図書館が閉まっているからです。',
        ],
        optionsId: [
          'Karena ada kerja paruh waktu sampai pukul sebelas malam.',
          'Karena keesokan harinya mengantuk dan tidak bisa berkonsentrasi pada pelajaran.',
          'Karena diminta manajer kedai untuk tidur cepat.',
          'Karena pada malam hari perpustakaan tutup.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan 「前は夜遅くまで勉強していましたが、次の日に眠くなって授業に集中できませんでした。」 (Sebelumnya belajar sampai larut malam, tetapi hari berikutnya mengantuk dan tidak bisa fokus di kelas).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'この人はアルバイトのある日に図書館で宿題をします。',
          'この人は日曜日の午後に喫茶店で働いています。',
          'この人は朝より夜のほうが勉強しやすいと思っています。',
          'この人は電車の中で毎日五十分ぐらい勉強できます。',
        ],
        optionsId: [
          'Orang ini mengerjakan PR di perpustakaan pada hari ada kerja paruh waktu.',
          'Orang ini bekerja di kedai kopi pada hari Minggu siang.',
          'Orang ini merasa malam hari lebih mudah untuk belajar daripada pagi hari.',
          'Orang ini bisa belajar sekitar lima puluh menit setiap hari di dalam kereta.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga tertulis 「片道二十五分かかるので、往復で毎日五十分も勉強することができます。」. Pilihan lain salah karena ia ke perpustakaan saat tidak kerja, Minggu libur, dan merasa pagi lebih baik daripada malam.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Persiapan Lomba Kuis Pengetahuan Umum di Sekolah Bahasa',
    titleJp: '日本語学校のクイズ大会の準備',
    paragraphs: [
      {
        jp: '来週の金曜日に、わたしの学校で日本語のクイズ大会が開かれます。四人で一つのチームを作って、日本の歴史や地理や漢字などの問題に答えます。わたしは同じクラスのアンナさん、ミンさん、ダビドさんとチームを組みました。大会のルールでは、問題に答えるとき辞書や携帯電話を見てはいけません。でも、答えを決めるまえに、チームのみんなで三十秒だけ相談してもいいことになっています。',
        id: 'Hari Jumat minggu depan, lomba kuis bahasa Jepang akan diadakan di sekolah saya. Empat orang membentuk satu tim untuk menjawab soal-soal tentang sejarah Jepang, geografi, kanji, dan lainnya. Saya membentuk tim bersama teman sekelas yaitu Anna, Minh, dan David. Menurut aturan lomba, saat menjawab soal tidak boleh melihat kamus atau telepon genggam. Namun, sebelum menentukan jawaban, seluruh anggota tim diperbolehkan berdiskusi selama tiga puluh detik saja.',
      },
      {
        jp: 'わたしたちは先週から、授業が終わったあとで毎日一時間練習しています。四人で担当を決めて、アンナさんは日本の地理、ミンさんは料理や文化を調べることにしました。ダビドさんは漢字が得意なので漢字の問題を、わたしは日本の季節や行事の問題を担当しています。先生が練習用の古い問題集を貸してくれたので、それを使いながらお互いに問題を出し合っています。最初は半分ぐらいしか答えられませんでしたが、だんだん分かる問題が増えてきました。',
        id: 'Sejak minggu lalu, kami berlatih satu jam setiap hari setelah pelajaran selesai. Kami berempat membagi tugas: Anna bertugas mencari tahu geografi Jepang, sedangkan Minh tentang masakan dan budaya. Karena David mahir kanji, ia memegang soal kanji, dan saya memegang soal musim serta acara tradisional Jepang. Karena guru meminjamkan kumpulan soal lama untuk latihan, kami saling memberi pertanyaan sambil menggunakannya. Awalnya kami hanya bisa menjawab sekitar setengahnya, tetapi perlahan soal yang bisa kami jawab semakin bertambah.',
      },
      {
        jp: '昨日の練習のあとで、四人で作戦を考えました。難しい問題が出たときは、一人の意見だけで決めないで、必ずみんなで話し合うことにしました。また、本番では時間がないので、分かった人はすぐ手を挙げなければなりません。優勝したチームには、先生から日本の漫画やお菓子のセットがもらえるそうです。もし優勝できなくても、みんなで協力して準備した時間はいい思い出になると思います。',
        id: 'Setelah latihan kemarin, kami berempat memikirkan strategi. Saat soal sulit keluar, kami memutuskan tidak menentukannya dari pendapat satu orang saja, melainkan harus selalu berdiskusi bersama. Selain itu, karena pada acara sebenarnya waktunya terbatas, orang yang tahu jawabannya harus segera mengangkat tangan. Katanya, tim yang juara akan mendapatkan hadiah satu set komik Jepang dan camilan dari guru. Kalaupun tidak bisa juara, saya pikir waktu yang kami habiskan untuk bersiap dengan saling bekerja sama akan menjadi kenangan yang indah.',
      },
    ],
    questions: [
      {
        questionJp: 'クイズ大会のルールで正しいものはどれですか。',
        questionId: 'Manakah yang benar mengenai aturan lomba kuis?',
        options: [
          '問題に答えるとき、電子辞書を使ってもいいです。',
          '答えを決めるまえに、三十秒だけチームで相談してもいいです。',
          '一人で参加しなければなりません。',
          '相談しないで、すぐ答えを書かなければなりません。',
        ],
        optionsId: [
          'Saat menjawab soal, boleh menggunakan kamus elektronik.',
          'Sebelum menentukan jawaban, boleh berdiskusi dengan tim selama tiga puluh detik saja.',
          'Harus berpartisipasi sendirian.',
          'Harus langsung menulis jawaban tanpa berdiskusi.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan 「答えを決めるまえに、チームのみんなで三十秒だけ相談してもいいことになっています。」 (Sebelum menentukan jawaban, tim diperbolehkan berdiskusi selama 30 detik saja).',
      },
      {
        questionJp: 'ダビドさんはどうして漢字の問題を担当していますか。',
        questionId: 'Mengapa David memegang tugas soal kanji?',
        options: [
          '漢字が得意だからです。',
          '漢字の辞書を持っているからです。',
          '先生に頼まれたからです。',
          '日本の歴史を知らないからです。',
        ],
        optionsId: [
          'Karena ia mahir dalam kanji.',
          'Karena ia memiliki kamus kanji.',
          'Karena diminta oleh guru.',
          'Karena ia tidak tahu sejarah Jepang.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyatakan 「ダビドさんは漢字が得意なので漢字の問題を…担当しています。」 (Karena David mahir kanji, ia bertanggung jawab atas soal kanji).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'この人たちは授業のまえに毎日一時間練習しています。',
          'この人は日本の地理と料理の問題を担当しています。',
          '優勝したチームには映画のチケットがもらえます。',
          '練習用の古い問題集は先生に借りました。',
        ],
        optionsId: [
          'Mereka berlatih satu jam setiap hari sebelum pelajaran.',
          'Orang ini memegang tugas soal geografi dan masakan Jepang.',
          'Tim yang juara akan mendapatkan tiket film.',
          'Kumpulan soal lama untuk latihan dipinjam dari guru.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua tertulis 「先生が練習用の古い問題集を貸してくれたので…」 (Guru meminjamkan kumpulan soal lama untuk latihan). Pilihan lain salah karena latihan dilakukan setelah pelajaran, ia memegang soal musim dan acara, dan hadiahnya adalah set komik dan camilan.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Membuat Peta Lingkungan Sekitar Sekolah untuk Siswa Baru',
    titleJp: '新入生のための学校のまわりの地図作り',
    paragraphs: [
      {
        jp: '四月に新しい留学生がたくさん入学するので、わたしたちのクラスで学校のまわりの地図を作ることになりました。わたし自身も日本へ来たばかりのとき、安いスーパーや病院の場所が分からなくて困ったことがあります。ですから、新入生が見てすぐ分かる便利な地図を作りたいと思いました。地図は三月が終わるまえに完成させて、学校の玄関の掲示板に貼らなければなりません。クラスを三つのグループに分けて、みんなで協力して調べることにしました。',
        id: 'Karena pada bulan April akan banyak siswa asing baru yang masuk, kelas kami memutuskan membuat peta lingkungan sekitar sekolah. Saya sendiri saat baru datang ke Jepang juga pernah kesulitan karena tidak tahu lokasi supermarket murah dan rumah sakit. Oleh karena itu, saya ingin membuat peta praktis yang langsung dipahami oleh siswa baru saat melihatnya. Peta harus diselesaikan sebelum bulan Maret berakhir dan ditempel di papan pengumuman pintu masuk sekolah. Kami membagi kelas menjadi tiga kelompok dan memutuskan menyelidikinya dengan saling bekerja sama.',
      },
      {
        jp: 'わたしのグループは、学校の近くのお店と郵便局を調べることになりました。土曜日の午後、グループのみんなで町を歩きながら、建物の写真を撮ったりメモを取ったりしました。学校の南にあるスーパーは、駅前のスーパーより野菜や果物が安かったです。また、郵便局の隣に百円ショップがあって、ノートやペンなどの文房具が安く買えることも分かりました。道で会ったお店の人が、営業時間を親切に教えてくれました。',
        id: 'Kelompok saya bertugas memeriksa toko-toko dan kantor pos di dekat sekolah. Pada hari Sabtu siang, sambil berjalan di kota bersama anggota kelompok, kami memotret bangunan dan mencatat. Supermarket di sebelah selatan sekolah memiliki sayur dan buah yang lebih murah daripada supermarket di depan stasiun. Selain itu, kami juga mengetahui bahwa di sebelah kantor pos ada toko serba seratus yen yang menjual alat tulis seperti buku catatan dan pena dengan murah. Orang toko yang kami temui di jalan dengan ramah memberi tahu jam bukanya.',
      },
      {
        jp: '次の週の授業で、三つのグループが集めた情報を大きい紙にまとめました。漢字がまだ読めない新入生もいるので、大切な言葉にはひらがなを書かなければなりません。さらに、学校から駅や病院まで歩いて何分かかるかも詳しく書きました。完成した地図を見て、先生は「とても見やすくて、新入生がきっと喜びますよ」とほめてくれました。この活動のおかげで、わたし自身も学校のまわりのことが前よりずっと詳しくなりました。',
        id: 'Pada pelajaran minggu berikutnya, kami merangkum informasi yang dikumpulkan ketiga kelompok ke atas kertas besar. Karena ada juga siswa baru yang belum bisa membaca kanji, kami harus menuliskan hiragana pada kata-kata penting. Selain itu, kami juga menuliskan secara detail berapa menit berjalan kaki dari sekolah ke stasiun atau rumah sakit. Melihat peta yang sudah selesai, guru memuji kami, "Sangat mudah dilihat, siswa baru pasti akan senang." Berkat kegiatan ini, saya sendiri pun menjadi jauh lebih mengenal lingkungan sekitar sekolah daripada sebelumnya.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はどうして便利な地図を作りたいと思いましたか。',
        questionId: 'Mengapa orang ini ingin membuat peta yang praktis?',
        options: [
          '絵や地図を描くのが一番の趣味だからです。',
          '自分も日本へ来たばかりのとき、店の場所が分からなくて困ったことがあるからです。',
          '先生にテストの代わりに作るように言われたからです。',
          '新しいスーパーをみんなに宣伝したいからです。',
        ],
        optionsId: [
          'Karena menggambar dan membuat peta adalah hobi utamanya.',
          'Karena dirinya sendiri saat baru datang ke Jepang pernah kesulitan tidak tahu lokasi toko.',
          'Karena diminta guru membuatnya sebagai pengganti ujian.',
          'Karena ingin mempromosikan supermarket baru kepada semua orang.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan 「わたし自身も日本へ来たばかりのとき、安いスーパーや病院の場所が分からなくて困ったことがあります。ですから、新入生が見てすぐ分かる便利な地図を作りたいと思いました。」.',
      },
      {
        questionJp: 'この人たちが調べたお店について、正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar mengenai toko yang mereka periksa?',
        options: [
          '郵便局の隣に安い文房具が買える百円ショップがあります。',
          '駅前のスーパーのほうが学校の南のスーパーより野菜が安いです。',
          '学校の南のスーパーは土曜日が休みです。',
          '百円ショップでは野菜や果物を売っています。',
        ],
        optionsId: [
          'Di sebelah kantor pos ada toko serba seratus yen tempat membeli alat tulis murah.',
          'Supermarket di depan stasiun menjual sayur lebih murah daripada supermarket di selatan sekolah.',
          'Supermarket di selatan sekolah tutup pada hari Sabtu.',
          'Di toko serba seratus yen dijual sayur dan buah.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua tertulis 「郵便局の隣に百円ショップがあって、ノートやペンなどの文房具が安く買えることも分かりました。」 (Di sebelah kantor pos ada toko 100 yen tempat bisa membeli alat tulis murah).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '地図は四月が終わるまえに完成させなければなりません。',
          'この人のグループは病院と駅を調べました。',
          '新入生のために、大切な言葉にはひらがなを書きました。',
          '完成した地図はクラスの後ろの壁に貼りました。',
        ],
        optionsId: [
          'Peta harus diselesaikan sebelum bulan April berakhir.',
          'Kelompok orang ini memeriksa rumah sakit dan stasiun.',
          'Demi siswa baru, mereka menuliskan hiragana pada kata-kata penting.',
          'Peta yang sudah selesai ditempel di dinding belakang kelas.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyebutkan 「漢字がまだ読めない新入生もいるので、大切な言葉にはひらがなを書かなければなりません。」. Pilihan lain salah karena batas waktunya sebelum Maret berakhir, kelompoknya memeriksa toko dan kantor pos, dan peta ditempel di papan pengumuman pintu masuk sekolah.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Pengalaman Mengikuti Latihan Evakuasi Bencana di Sekolah',
    titleJp: '学校の防災訓練に参加した経験',
    paragraphs: [
      {
        jp: '先週の水曜日、学校で地震と火事の防災訓練がありました。わたしの国では地震が少ないので、このような訓練に参加したことがありませんでした。訓練が始まるまえに、先生が教室で大切な注意を分かりやすく説明してくれました。もし大きい地震が来たら、まずあわてないで自分の机の下に隠れなければなりません。揺れが止まったあとで、先生の指示を聞きながら外へ出ます。',
        id: 'Hari Rabu minggu lalu, diadakan latihan evakuasi gempa bumi dan kebakaran di sekolah. Karena di negara saya jarang terjadi gempa bumi, saya belum pernah mengikuti latihan seperti ini. Sebelum latihan dimulai, guru menjelaskan peringatan penting di ruang kelas dengan mudah dipahami. Jika gempa besar datang, pertama-tama kita tidak boleh panik dan harus bersembunyi di bawah meja masing-masing. Setelah guncangan berhenti, kita keluar sambil mendengarkan instruksi guru.',
      },
      {
        jp: '午前十時にベルが鳴って、訓練が始まりました。わたしたちはすぐ机の下に入って、両手で頭を守りました。二分ぐらいして、放送で「今から校庭へ避難してください」と流れました。階段を下りるときは、危ないので走ったり前の人を押したりしてはいけません。また、エレベーターは止まることがあるので、絶対に使ってはいけないそうです。みんなで落ち着いて歩いて、五分以内に校庭へ集まることができました。',
        id: 'Pada pukul sepuluh pagi bel berbunyi dan latihan pun dimulai. Kami segera masuk ke bawah meja dan melindungi kepala dengan kedua tangan. Sekitar dua menit kemudian, melalui pengeras suara terdengar pengumuman, "Sekarang harap mengungsi ke lapangan sekolah." Saat menuruni tangga, karena berbahaya, tidak boleh berlari atau mendorong orang di depan. Selain itu, katanya lift sama sekali tidak boleh digunakan karena bisa berhenti. Kami semua berjalan dengan tenang dan berhasil berkumpul di lapangan sekolah dalam waktu kurang dari lima menit.',
      },
      {
        jp: '校庭では、消防署の人が消火器の使い方を見せてくれました。代表の学生が三人前に出て、実際に水が出る消火器で練習しました。そのあとで、消防署の人からいろいろな言語で書いてある防災ガイドをもらいました。ガイドには、家の中に準備しておくべき水や食べ物のリストも載っていました。最初は少し緊張したけれど、もしものときの行動が分かったので参加して本当に良かったと思います。',
        id: 'Di lapangan sekolah, petugas pemadam kebakaran memperlihatkan cara menggunakan alat pemadam api. Tiga siswa perwakilan maju ke depan dan benar-benar berlatih menggunakan alat pemadam api yang mengeluarkan air. Setelah itu, kami menerima buku panduan penanggulangan bencana yang ditulis dalam berbagai bahasa dari petugas pemadam kebakaran. Di dalam buku panduan tersebut juga tercantum daftar air dan makanan yang sebaiknya disiapkan di dalam rumah. Awalnya saya sedikit tegang, tetapi karena jadi tahu tindakan saat keadaan darurat, saya merasa sangat bersyukur telah berpartisipasi.',
      },
    ],
    questions: [
      {
        questionJp: '大きい地震が来たとき、最初に何をしなければなりませんか。',
        questionId: 'Saat gempa bumi besar datang, apa yang harus dilakukan pertama kali?',
        options: [
          'すぐエレベーターで一階へ下ります。',
          '走って校庭へ出ます。',
          'あわてないで机の下に隠れます。',
          '消防署へ電話をします。',
        ],
        optionsId: [
          'Segera turun ke lantai satu menggunakan lift.',
          'Berlari keluar menuju lapangan sekolah.',
          'Tidak panik dan bersembunyi di bawah meja.',
          'Menelepon kantor pemadam kebakaran.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyatakan 「もし大きい地震が来たら、まずあわてないで自分の机の下に隠れなければなりません。」 (Jika gempa besar datang, pertama-tama tidak boleh panik dan harus bersembunyi di bawah meja).',
      },
      {
        questionJp: '避難するとき、どうしてエレベーターを使ってはいけませんか。',
        questionId: 'Mengapa tidak boleh menggunakan lift saat mengungsi?',
        options: [
          'たくさんの人が乗れないからです。',
          '途中で止まることがあるからです。',
          '階段より遅いからです。',
          '先生しか使えないからです。',
        ],
        optionsId: [
          'Karena tidak bisa dinaiki banyak orang.',
          'Karena bisa berhenti di tengah jalan.',
          'Karena lebih lambat daripada tangga.',
          'Karena hanya guru yang boleh memakainya.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua tertulis 「エレベーターは止まることがあるので、絶対に使ってはいけないそうです。」 (Karena lift bisa berhenti, sama sekali tidak boleh digunakan).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'この人は自分の国で何度も地震の訓練に参加したことがあります。',
          '学生全員が校庭で消火器を使う練習をしました。',
          '防災ガイドは日本語だけで書いてありました。',
          '学生たちは五分以内に落ち着いて校庭へ集まることができました。',
        ],
        optionsId: [
          'Orang ini sudah berkali-kali mengikuti latihan gempa di negaranya.',
          'Seluruh siswa berlatih menggunakan alat pemadam api di lapangan.',
          'Buku panduan penanggulangan bencana hanya ditulis dalam bahasa Jepang.',
          'Para siswa berhasil berkumpul di lapangan dengan tenang dalam waktu kurang dari lima menit.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyatakan 「みんなで落ち着いて歩いて、五分以内に校庭へ集まることができました。」. Pilihan lain salah karena belum pernah ikut di negaranya, hanya 3 perwakilan siswa yang mencoba pemadam api, dan buku panduan ditulis dalam berbagai bahasa.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Menonton Pertunjukan Teater Mahasiswa bersama Teman Kelas',
    titleJp: 'クラスメイトと大学の演劇を見た日',
    paragraphs: [
      {
        jp: '先週の日曜日、クラスメイトのマリアさんと大学のホールへ演劇を見に行きました。マリアさんのお兄さんが大学の演劇部に入っていて、無料のチケットを二枚くれたのです。わたしは映画館で映画を見たことはたくさんありますが、生の演劇を見るのは初めてでした。開演は午後二時だったので、わたしたちは一時半にホールの入口で待ち合わせました。入口には学生や近所の人がたくさん並んでいて、とてもにぎやかでした。',
        id: 'Hari Minggu minggu lalu, saya pergi menonton pertunjukan teater ke aula universitas bersama teman sekelas, Maria. Kakak laki-laki Maria tergabung dalam klub teater universitas dan memberi kami dua lembar tiket gratis. Saya sudah sering menonton film di bioskop, tetapi menonton teater secara langsung adalah pertama kalinya bagi saya. Karena pertunjukan dimulai pukul dua siang, kami janjian bertemu di pintu masuk aula pada pukul setengah dua. Di pintu masuk banyak mahasiswa dan warga sekitar yang mengantre sehingga sangat ramai.',
      },
      {
        jp: 'ホールへ入るまえに、係の人が配っていたパンフレットをもらいました。席に座ってから、アナウンスで会場のルールが説明されました。演劇が始まるまえに携帯電話の電源を切らなければなりません。また、上演中に写真を撮ったり、飲み物を飲んだりしてはいけません。わたしたちはパンフレットであらすじを読みながら、静かに始まるのを待ちました。',
        id: 'Sebelum masuk ke aula, kami menerima pamflet yang dibagikan oleh petugas. Setelah duduk di kursi, aturan tempat pertunjukan dijelaskan melalui pengumuman. Sebelum teater dimulai, daya telepon genggam harus dimatikan. Selain itu, selama pertunjukan berlangsung tidak boleh mengambil foto atau minum minuman. Kami menunggu pertunjukan dimulai dengan tenang sambil membaca ringkasan cerita di pamflet.',
      },
      {
        jp: '演劇は昔のある町を舞台にした、家族の温かい物語でした。学生たちの話し方は少し速かったけれど、表情や動きが大きかったので内容がよく分かりました。マリアさんのお兄さんはお父さんの役で、声も演技も本当に上手でした。一時間半の演劇が終わったあとで、わたしたちは近くのカフェでお茶を飲みながら感想を話しました。映画より役者の気持ちが近くで感じられるので、また機会があったら見に行きたいと思います。',
        id: 'Teater tersebut adalah kisah hangat tentang keluarga yang berlatar sebuah kota pada zaman dahulu. Cara bicara para mahasiswa memang agak cepat, tetapi karena ekspresi dan gerakan mereka besar, saya bisa memahami isinya dengan baik. Kakak Maria berperan sebagai ayah, dan suara maupun aktingnya sungguh mahir. Setelah teater berdurasi satu setengah jam itu selesai, kami membicarakan kesan kami sambil minum teh di kafe terdekat. Karena perasaan para aktor dapat terasa lebih dekat daripada film, saya ingin pergi menonton lagi jika ada kesempatan.',
      },
    ],
    questions: [
      {
        questionJp: 'この人たちはどうして大学の演劇を見に行きましたか。',
        questionId: 'Mengapa mereka pergi menonton teater universitas?',
        options: [
          '学校の先生に宿題で見るように言われたからです。',
          'マリアさんのお兄さんが無料のチケットをくれたからです。',
          '映画館のチケットが売り切れていたからです。',
          'マリアさんが演劇部に入りたいからです。',
        ],
        optionsId: [
          'Karena disuruh guru sekolah untuk menonton sebagai PR.',
          'Karena kakak laki-laki Maria memberi tiket gratis.',
          'Karena tiket bioskop sudah habis terjual.',
          'Karena Maria ingin masuk klub teater.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan 「マリアさんのお兄さんが大学の演劇部に入っていて、無料のチケットを二枚くれたのです。」 (Kakak Maria masuk klub teater universitas dan memberi dua tiket gratis).',
      },
      {
        questionJp: '学生たちの話し方は少し速かったけれど、この人はどうして内容がよく分かりましたか。',
        questionId: 'Meskipun cara bicara para mahasiswa agak cepat, mengapa orang ini bisa memahami isinya dengan baik?',
        options: [
          'マリアさんが隣でずっと説明してくれたからです。',
          '英語の字幕が出ていたからです。',
          '表情や動きが大きかったからです。',
          '前に同じ映画を見たことがあったからです。',
        ],
        optionsId: [
          'Karena Maria terus menjelaskan di sebelahnya.',
          'Karena ada teks terjemahan bahasa Inggris.',
          'Karena ekspresi dan gerakan mereka besar.',
          'Karena sebelumnya pernah menonton film yang sama.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyatakan 「学生たちの話し方は少し速かったけれど、表情や動きが大きかったので内容がよく分かりました。」 (Cara bicaranya agak cepat, tetapi karena ekspresi dan gerakannya besar, isinya bisa dipahami dengan baik).',
      },
      {
        questionJp: '正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar?',
        options: [
          'この人は前にも生の演劇を見たことがありました。',
          '上演中は飲み物を飲んでもいいですが、写真を撮ってはいけません。',
          '演劇は午後二時に始まって、三時半ごろに終わりました。',
          '演劇のあとで、二人はマリアさんのお兄さんと晩ご飯を食べました。',
        ],
        optionsId: [
          'Orang ini sebelumnya pernah menonton teater secara langsung.',
          'Selama pertunjukan boleh minum minuman, tetapi tidak boleh memotret.',
          'Teater dimulai pukul dua siang dan selesai sekitar pukul setengah empat.',
          'Setelah teater, mereka berdua makan malam bersama kakak Maria.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebut 「開演は午後二時」 dan paragraf ketiga menyebut 「一時間半の演劇が終わったあとで」, jadi berlangsung dari pukul 14.00 sampai sekitar 15.30. Pilihan lain salah karena baru pertama kali menonton teater langsung, minum juga dilarang saat pertunjukan, dan setelahnya mereka minum teh berdua di kafe.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Belajar Membuat Presentasi Menggunakan Komputer di Ruang Media',
    titleJp: 'パソコン教室での発表の練習',
    paragraphs: [
      {
        jp: '今度の月曜日に、クラスで「わたしの好きな趣味」というテーマで発表があります。一人五分で、パソコンで作ったスライドを見せながら話さなければなりません。わたしは日本語でスライドを作るのが初めてだったので、少し心配でした。それで昨日の午後、学校のパソコン教室へ行って準備することにしました。パソコン教室は五時まで開いているので、ゆっくり作業ができました。',
        id: 'Hari Senin mendatang, akan ada presentasi di kelas dengan tema "Hobi Kesukaanku". Setiap orang mendapat waktu lima menit dan harus berbicara sambil memperlihatkan slide yang dibuat di komputer. Karena ini pertama kalinya saya membuat slide dalam bahasa Jepang, saya sedikit khawatir. Oleh karena itu, kemarin siang saya memutuskan pergi ke ruang komputer sekolah untuk bersiap. Karena ruang komputer buka sampai pukul lima, saya bisa bekerja dengan santai.',
      },
      {
        jp: 'わたしは趣味の料理について発表することにして、自分で作ったカレーやサラダの写真を四枚入れました。スライドには長い文を書かないで、短い言葉と写真だけを入れるほうが分かりやすいと思います。文字の大きさを変えたり色を選んだりしているうちに、あっという間に一時間たちました。保存するまえにパソコンを消してはいけませんから、作ったデータは自分のＵＳＢメモリーにきちんと保存しました。教室を出るまえに、使ったパソコンの電源を切らなければなりません。',
        id: 'Saya memutuskan mempresentasikan tentang hobi memasak, lalu memasukkan empat lembar foto kari dan salad buatan saya sendiri. Saya pikir lebih mudah dipahami jika pada slide tidak menulis kalimat panjang, melainkan hanya memasukkan kata-kata pendek dan foto saja. Sementara mengubah ukuran huruf dan memilih warna, satu jam pun berlalu dengan cepat. Karena tidak boleh mematikan komputer sebelum menyimpan, data yang telah dibuat saya simpan dengan rapi ke dalam USB memori milik saya. Sebelum keluar dari ruangan, kita harus mematikan daya komputer yang dipakai.',
      },
      {
        jp: 'そのあとで、同じクラスのケンさんとリサさんに聞いてもらって、話す練習をしました。一回目の練習では、緊張してノートばかり見ながら話してしまい、時間が六分半もかかりました。リサさんが「ときどきみんなの顔を見ながら、もう少しゆっくり話したほうがいいよ」とアドバイスをくれました。ケンさんも「写真の料理を作ったときの失敗の話を入れると面白いと思う」と言ってくれました。二人の意見を聞いて、発表の内容を少し短く直しました。',
        id: 'Setelah itu, saya meminta teman sekelas, Ken dan Lisa, mendengarkan saya untuk berlatih berbicara. Pada latihan pertama, karena gugup saya berbicara sambil terus melihat catatan saja, dan waktunya memakan enam setengah menit. Lisa memberi saran, "Lebih baik berbicara sedikit lebih pelan sambil sesekali melihat wajah semua orang." Ken juga berkata, "Saya pikir akan menarik kalau memasukkan cerita kegagalan saat membuat masakan di foto itu." Setelah mendengar pendapat mereka berdua, saya memperbaiki isi presentasi menjadi sedikit lebih pendek.',
      },
      {
        jp: '二回目の練習では、みんなの顔を見ながら笑顔で話すことができました。時間も四分五十秒になって、ちょうど五分以内に収まりました。一回目よりずっと自然に話せるようになって、少し自信がつきました。週末にもう一度家で声を出して練習してから、月曜日の本番を迎えようと思います。みんなのいろいろな趣味の発表を聞くのも、今からとても楽しみです。',
        id: 'Pada latihan kedua, saya berhasil berbicara dengan tersenyum sambil melihat wajah semua orang. Waktunya pun menjadi empat menit lima puluh detik, pas masuk dalam batas lima menit. Karena menjadi bisa berbicara jauh lebih alami daripada percobaan pertama, saya mendapat sedikit rasa percaya diri. Pada akhir pekan saya berencana berlatih bersuara sekali lagi di rumah sebelum menghadapi presentasi sebenarnya pada hari Senin. Mendengarkan presentasi berbagai hobi teman-teman juga sangat saya nantikan sejak sekarang.',
      },
    ],
    questions: [
      {
        questionJp: 'この人の一回目の練習はどうでしたか。',
        questionId: 'Bagaimana latihan pertama orang ini?',
        options: [
          '四分五十秒でちょうどよく終わりました。',
          'ノートばかり見て話し、六分半かかりました。',
          'パソコンのデータが消えて話せませんでした。',
          '写真を見せ忘れて三分で終わりました。',
        ],
        optionsId: [
          'Berakhir pas dalam empat menit lima puluh detik.',
          'Berbicara sambil terus melihat catatan saja dan memakan waktu enam setengah menit.',
          'Tidak bisa berbicara karena data komputer terhapus.',
          'Lupa memperlihatkan foto dan selesai dalam tiga menit.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan 「一回目の練習では、緊張してノートばかり見ながら話してしまい、時間が六分半もかかりました。」 (Pada latihan pertama, gugup dan hanya melihat catatan sambil berbicara, memakan waktu 6,5 menit).',
      },
      {
        questionJp: 'リサさんはこの人にどんなアドバイスをくれましたか。',
        questionId: 'Saran seperti apa yang diberikan Lisa kepada orang ini?',
        options: [
          'スライドにもっと長い文を書いたほうがいいと言いました。',
          '料理の失敗の話を入れたほうがいいと言いました。',
          'ときどきみんなの顔を見ながら、もう少しゆっくり話したほうがいいと言いました。',
          '料理の写真を十枚ぐらい増やしたほうがいいと言いました。',
        ],
        optionsId: [
          'Ia berkata sebaiknya menulis kalimat yang lebih panjang di slide.',
          'Ia berkata sebaiknya memasukkan cerita kegagalan memasak.',
          'Ia berkata sebaiknya berbicara sedikit lebih pelan sambil sesekali melihat wajah semua orang.',
          'Ia berkata sebaiknya menambah foto masakan menjadi sekitar sepuluh lembar.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga tertulis 「リサさんが『ときどきみんなの顔を見ながら、もう少しゆっくり話したほうがいいよ』とアドバイスをくれました。」 (Cerita kegagalan adalah saran Ken, bukan Lisa).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '発表の時間は一人十分です。',
          'この人は前にも日本語でスライドを作ったことがあります。',
          '二回目の練習の時間は五分より少し長かったです。',
          'この人は作ったデータを自分のＵＳＢメモリーに保存しました。',
        ],
        optionsId: [
          'Waktu presentasi adalah sepuluh menit per orang.',
          'Orang ini sebelumnya pernah membuat slide dalam bahasa Jepang.',
          'Waktu latihan kedua sedikit lebih panjang dari lima menit.',
          'Orang ini menyimpan data yang dibuat ke dalam USB memori miliknya.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyebutkan 「作ったデータは自分のＵＳＢメモリーにきちんと保存しました。」. Pilihan lain salah karena waktu presentasi 5 menit, ini pertama kalinya membuat slide bahasa Jepang, dan latihan kedua memakan 4 menit 50 detik (di bawah 5 menit).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Mengunjungi Perpustakaan Kota Baru dan Mengikuti Acara Membaca Cerita',
    titleJp: '新しい市立図書館と絵本の読み聞かせ会',
    paragraphs: [
      {
        jp: '先月、わたしの住んでいる町の駅の近くに、新しい市立図書館がオープンしました。古い図書館よりずっと広くて明るいので、先週の土曜日に行ってみました。一階には新聞や雑誌を読むコーナーと、小さいカフェがあります。二階は本やＣＤを借りる場所で、窓のそばに勉強できる席が五十席以上並んでいます。カフェコーナーでは飲み物を飲んでもいいですが、二階の読書エリアには食べ物や飲み物を持ち込んではいけません。',
        id: 'Bulan lalu, di dekat stasiun kota tempat tinggal saya, sebuah perpustakaan kota yang baru telah dibuka. Karena jauh lebih luas dan terang daripada perpustakaan lama, saya mencoba pergi ke sana pada hari Sabtu minggu lalu. Di lantai satu terdapat sudut membaca koran dan majalah serta sebuah kafe kecil. Lantai dua adalah tempat meminjam buku dan CD, dan di dekat jendela berjajar lebih dari lima puluh kursi untuk belajar. Di sudut kafe boleh minum minuman, tetapi di area membaca lantai dua tidak boleh membawa masuk makanan maupun minuman.',
      },
      {
        jp: '午後二時から一階の部屋で「絵本の読み聞かせ会」があったので、参加してみることにしました。本来は子ども向けのイベントだけれど、係の人に聞いたら「大人の方もどうぞ」と言ってくれたのです。ボランティアの女性が、日本の昔の物語を優しい声でゆっくり読んでくれました。絵を見ながら聞いたので、知らない言葉が少しあっても話の意味がよく分かりました。日本語の聞き取りの勉強になるので、とてもいい経験だと思いました。',
        id: 'Karena pada pukul dua siang ada "Acara Membacakan Buku Bergambar" di ruangan lantai satu, saya memutuskan mencoba ikut. Sebenarnya itu acara untuk anak-anak, tetapi ketika saya bertanya kepada petugas, ia berkata, "Orang dewasa juga dipersilakan." Seorang wanita sukarelawan membacakan cerita rakyat Jepang dengan suara lembut dan pelan. Karena mendengarkan sambil melihat gambar, meskipun ada sedikit kata yang tidak saya ketahui, saya bisa memahami arti ceritanya dengan baik. Karena menjadi pelajaran menyimak bahasa Jepang, saya pikir itu pengalaman yang sangat bagus.',
      },
      {
        jp: '会のあとで二階へ上がって、日本語の簡単な本を三冊と、会話練習のＣＤを二枚借りました。本は二週間借りられますが、ＣＤは一週間以内に返さなければなりません。返却日を忘れないように、もらったレシートをすぐ手帳に挟みました。新しい図書館は駅から歩いて五分で便利だし、読みたい本もたくさんあります。来週の土曜日にＣＤを返しに行くとき、また別の絵本も借りてみようと思います。',
        id: 'Setelah acara selesai, saya naik ke lantai dua dan meminjam tiga buku bahasa Jepang yang mudah serta dua keping CD latihan percakapan. Buku dapat dipinjam selama dua minggu, tetapi CD harus dikembalikan dalam waktu satu minggu. Agar tidak lupa tanggal pengembalian, saya segera menyelipkan struk yang diterima ke dalam buku agenda. Perpustakaan baru ini praktis karena hanya lima menit berjalan kaki dari stasiun, dan ada banyak buku yang ingin saya baca. Saat pergi mengembalikan CD pada hari Sabtu minggu depan, saya berencana mencoba meminjam buku bergambar lain juga.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はどうして絵本の読み聞かせ会に参加して良かったと思いましたか。',
        questionId: 'Mengapa orang ini merasa senang telah mengikuti acara membacakan buku bergambar?',
        options: [
          '日本語の聞き取りの勉強になったからです。',
          '新しい友達がたくさんできたからです。',
          '絵本の無料プレゼントをもらったからです。',
          '自分で日本の物語を読む練習ができたからです。',
        ],
        optionsId: [
          'Karena menjadi pelajaran menyimak bahasa Jepang.',
          'Karena mendapat banyak teman baru.',
          'Karena mendapat hadiah buku bergambar gratis.',
          'Karena bisa berlatih membaca cerita Jepang sendiri.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyebutkan 「日本語の聞き取りの勉強になるので、とてもいい経験だと思いました。」 (Karena menjadi pelajaran menyimak bahasa Jepang, ia pikir itu pengalaman yang sangat bagus).',
      },
      {
        questionJp: 'この人が借りたＣＤはいつまでに返さなければなりませんか。',
        questionId: 'Sampai kapan CD yang dipinjam orang ini harus dikembalikan?',
        options: [
          '三日以内です。',
          '一週間以内です。',
          '二週間以内です。',
          '一か月以内です。',
        ],
        optionsId: [
          'Dalam tiga hari.',
          'Dalam satu minggu.',
          'Dalam dua minggu.',
          'Dalam satu bulan.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan 「本は二週間借りられますが、ＣＤは一週間以内に返さなければなりません。」 (Buku bisa dipinjam dua minggu, tetapi CD harus dikembalikan dalam satu minggu).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '二階の読書エリアでは飲み物を飲んでもいいです。',
          '絵本の読み聞かせ会には子どもしか参加できません。',
          'この人は本を二冊とＣＤを三枚借りました。',
          '新しい図書館は駅から歩いて五分の場所にあります。',
        ],
        optionsId: [
          'Di area membaca lantai dua boleh minum minuman.',
          'Hanya anak-anak yang boleh mengikuti acara membacakan buku bergambar.',
          'Orang ini meminjam dua buku dan tiga keping CD.',
          'Perpustakaan baru terletak di tempat berjarak lima menit jalan kaki dari stasiun.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga tertulis 「新しい図書館は駅から歩いて五分で便利だし…」. Pilihan lain salah karena lantai dua melarang minuman, orang dewasa boleh ikut acara membaca, dan ia meminjam 3 buku + 2 CD.',
      },
    ],
    level: 'hard',
  },
];
