import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_1_B: QuizReadingRaw[] = [
  {
    title: 'Email dari Teman SMA di Osaka',
    titleJp: '大阪の高校の友達からのメール',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きのうの夜、高校の友達のたかしさんからメールが来ました。たかしさんは先月から大阪の会社で働いています。メールには「新しい仕事は少し大変ですが、毎日楽しいです。」と書いてありました。会社の人はみんな親切で、よく昼ごはんにいっしょに行くそうです。私はたかしさんが元気そうで安心しました。',
        id: 'Tadi malam, masuk email dari Takashi, teman SMA saya. Sejak bulan lalu Takashi bekerja di sebuah perusahaan di Osaka. Di dalam email tertulis, "Pekerjaan baru saya sedikit berat, tetapi setiap hari menyenangkan." Katanya orang-orang di kantor semuanya ramah dan sering pergi makan siang bersama. Saya merasa lega karena Takashi tampak sehat.',
      },
      {
        jp: 'たかしさんは東京と大阪のちがいについても書きました。大阪の人は東京の人よりよく話すし、食べ物も安くておいしいそうです。たかしさんの新しいアパートは駅から歩いて十分で、近くに大きいスーパーがあります。メールのさいごに、新しい住所と電話番号も書いてありました。私はすぐ自分のノートにその住所を書きました。',
        id: 'Takashi juga menulis tentang perbedaan antara Tokyo dan Osaka. Katanya orang Osaka lebih banyak berbicara dibandingkan orang Tokyo, dan makanannya juga murah serta enak. Apartemen baru Takashi berjarak sepuluh menit jalan kaki dari stasiun, dan di dekatnya ada supermarket besar. Di akhir email, tertulis juga alamat dan nomor telepon barunya. Saya langsung mencatat alamat itu di buku catatan saya.',
      },
      {
        jp: 'たかしさんは「八月の休みに、ぜひ大阪へ遊びに来てください。」と言いました。私も長い間たかしさんに会っていないので、とても会いたいです。きょうの夕方、たかしさんに返事のメールを送るつもりです。そのとき、私の新しい電話番号も知らせようと思います。八月に大阪でおいしい料理を食べるのが楽しみです。',
        id: 'Takashi berkata, "Saat liburan bulan Agustus, silakan main ke Osaka." Karena saya juga sudah lama tidak bertemu Takashi, saya sangat ingin bertemu dengannya. Sore ini saya berencana mengirim email balasan kepada Takashi. Saat itu, saya juga akan memberitahukan nomor telepon baru saya. Saya menantikan makan masakan enak di Osaka pada bulan Agustus.',
      },
    ],
    questions: [
      {
        questionJp: 'たかしさんはいつから大阪の会社で働いていますか。',
        questionId: 'Sejak kapan Takashi bekerja di perusahaan di Osaka?',
        options: ['先月からです。', '去年からです。', '今週からです。', '八月からです。'],
        optionsId: [
          'Sejak bulan lalu.',
          'Sejak tahun lalu.',
          'Sejak minggu ini.',
          'Sejak bulan Agustus.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama tertulis 「たかしさんは先月から大阪の会社で働いています」(Takashi bekerja di perusahaan di Osaka sejak bulan lalu).',
      },
      {
        questionJp: 'たかしさんは大阪についてどう言っていますか。',
        questionId: 'Apa yang dikatakan Takashi tentang Osaka?',
        options: [
          '東京より静かで人が少ないです。',
          'アパートが駅からとても遠いです。',
          '食べ物が安くておいしいです。',
          '会社の人があまり話しません。',
        ],
        optionsId: [
          'Lebih tenang daripada Tokyo dan orangnya sedikit.',
          'Apartemennya sangat jauh dari stasiun.',
          'Makanannya murah dan enak.',
          'Orang-orang di kantor jarang berbicara.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua disebutkan 「食べ物も安くておいしいそうです」(katanya makanannya juga murah dan enak).',
      },
      {
        questionJp: '「私」はきょうの夕方、何をしますか。',
        questionId: 'Apa yang akan dilakukan "saya" sore ini?',
        options: [
          '大阪へ電車で行きます。',
          'たかしさんに返事のメールを送ります。',
          'スーパーへ買い物に行きます。',
          'たかしさんに電話をかけます。',
        ],
        optionsId: [
          'Pergi ke Osaka naik kereta.',
          'Mengirim email balasan kepada Takashi.',
          'Pergi berbelanja ke supermarket.',
          'Menelepon Takashi.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga tertulis 「きょうの夕方、たかしさんに返事のメールを送るつもりです」(Sore ini saya berencana mengirim email balasan kepada Takashi).',
      },
    ],
  },
  {
    title: 'Membandingkan Pekerjaan Ayah dan Ibu',
    titleJp: '父と母の仕事のちがい',
    level: 'medium',
    paragraphs: [
      {
        jp: '私の父は病院の医者で、母は高校の英語の先生です。二人の仕事はどちらもいそがしいですが、毎日のスケジュールはかなりちがいます。父は朝六時に家を出て、夜八時ごろ帰ってきます。ときどき土曜日や日曜日にも病院へ行かなければなりません。だから、父は平日の水曜日に休むことが多いです。',
        id: 'Ayah saya adalah dokter di rumah sakit, dan ibu saya adalah guru bahasa Inggris di SMA. Pekerjaan keduanya sama-sama sibuk, tetapi jadwal harian mereka cukup berbeda. Ayah keluar rumah pukul enam pagi dan pulang sekitar pukul delapan malam. Kadang-kadang pada hari Sabtu atau Minggu pun ia harus pergi ke rumah sakit. Karena itu, ayah sering libur pada hari Rabu di hari kerja.',
      },
      {
        jp: '母は父より少しおそく、朝七時半に家を出ます。学校は家から近いので、毎日自転車で行っています。母は夕方五時半ごろ帰って、晩ごはんの準備をします。でも、テストの前は家でも夜まで仕事をしていることがあります。母の休みはいつも土曜日と日曜日です。',
        id: 'Ibu keluar rumah sedikit lebih lambat daripada ayah, yaitu pukul setengah delapan pagi. Karena sekolah dekat dari rumah, setiap hari ia pergi naik sepeda. Ibu pulang sekitar pukul setengah enam sore dan menyiapkan makan malam. Namun, sebelum ujian, kadang-kadang ia bekerja sampai malam di rumah juga. Hari libur ibu selalu hari Sabtu dan Minggu.',
      },
      {
        jp: '父と母の休みが同じ日になるのは、月に二回くらいしかありません。その日は家族みんながとても楽しみにしています。三人でスーパーへ行って、好きな材料をたくさん買います。それから、いっしょにカレーやサラダを作ってゆっくり食べます。いそがしい毎日ですが、二人とも自分の仕事が好きだと言っています。',
        id: 'Hari libur ayah dan ibu jatuh pada hari yang sama hanya sekitar dua kali dalam sebulan. Hari itu sangat dinantikan oleh seluruh keluarga. Kami bertiga pergi ke supermarket dan membeli banyak bahan makanan yang disukai. Setelah itu, kami membuat kari dan salad bersama lalu makan dengan santai. Meski setiap hari sibuk, keduanya berkata menyukai pekerjaan masing-masing.',
      },
    ],
    questions: [
      {
        questionJp: 'お父さんは何曜日に休むことが多いですか。',
        questionId: 'Pada hari apa ayah sering libur?',
        options: ['月曜日です。', '土曜日です。', '日曜日です。', '水曜日です。'],
        optionsId: ['Hari Senin.', 'Hari Sabtu.', 'Hari Minggu.', 'Hari Rabu.'],
        answerIdx: 3,
        exp: 'Pada paragraf pertama tertulis 「父は平日の水曜日に休むことが多いです」(Ayah sering libur pada hari Rabu di hari kerja).',
      },
      {
        questionJp: 'お母さんは毎日どうやって学校へ行きますか。',
        questionId: 'Bagaimana ibu pergi ke sekolah setiap hari?',
        options: ['バスで行きます。', '自転車で行きます。', '電車で行きます。', '歩いて行きます。'],
        optionsId: [
          'Pergi naik bus.',
          'Pergi naik sepeda.',
          'Pergi naik kereta.',
          'Pergi dengan berjalan kaki.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua disebutkan 「学校は家から近いので、毎日自転車で行っています」(Karena sekolah dekat dari rumah, setiap hari ia pergi naik sepeda).',
      },
      {
        questionJp: 'お父さんとお母さんの休みが同じ日、家族は何をしますか。',
        questionId: 'Saat hari libur ayah dan ibu sama, apa yang dilakukan keluarga?',
        options: [
          'いっしょに買い物をして料理を作ります。',
          '遠くの海へ旅行に行きます。',
          '高いレストランで晩ごはんを食べます。',
          '家で英語の勉強をします。',
        ],
        optionsId: [
          'Berbelanja dan memasak bersama.',
          'Pergi berwisata ke laut yang jauh.',
          'Makan malam di restoran mahal.',
          'Belajar bahasa Inggris di rumah.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga dijelaskan mereka bertiga pergi ke supermarket membeli bahan, lalu membuat kari dan salad bersama.',
      },
    ],
  },
  {
    title: 'Pesta Selamat Datang di Kantor',
    titleJp: '会社の歓迎会',
    level: 'medium',
    paragraphs: [
      {
        jp: '今週の月曜日に、私の会社に新しい社員が入りました。名前はリナさんで、インドネシアから来た二十四歳の女性です。リナさんは日本語がとても上手で、みんなの前でていねいに自己紹介をしました。「日本の料理と写真を撮ることが好きです。よろしくお願いします。」と言いました。私たちのチームに新しい人が増えて、オフィスが明るくなりました。',
        id: 'Pada hari Senin minggu ini, seorang karyawan baru masuk ke perusahaan saya. Namanya Rina, perempuan berusia dua puluh empat tahun yang berasal dari Indonesia. Bahasa Jepang Rina sangat lancar dan ia memperkenalkan diri dengan sopan di depan semua orang. Ia berkata, "Saya suka masakan Jepang dan memotret. Mohon bantuannya." Dengan bertambahnya anggota baru di tim kami, suasana kantor menjadi lebih cerah.',
      },
      {
        jp: '金曜日の夜、チームの八人で駅の近くのレストランで歓迎会をしました。テーブルには魚料理やてんぷら、おいしいサラダがたくさん並びました。リナさんは「てんぷらが大好きです。」と言って、うれしそうに食べました。私もリナさんのとなりにすわって、インドネシアの町や音楽についていろいろ聞きました。みんなでたくさん笑って、とてもにぎやかな時間でした。',
        id: 'Pada Jumat malam, delapan orang dari tim kami mengadakan pesta selamat datang di restoran dekat stasiun. Di atas meja berjajar banyak masakan ikan, tempura, dan salad yang lezat. Rina berkata, "Saya sangat suka tempura," lalu memakannya dengan gembira. Saya juga duduk di sebelah Rina dan bertanya macam-macam tentang kota dan musik Indonesia. Kami semua banyak tertawa dan suasananya sangat meriah.',
      },
      {
        jp: '食事のあとで、チームのみんなからリナさんに小さいプレゼントをあげました。きれいな青いノートとボールペンです。リナさんは「ありがとうございます。大切に使います。」と言ってよろこびました。帰り道に、みんなでレストランの前で記念写真を撮りました。これからもリナさんといっしょに楽しく働きたいです。',
        id: 'Setelah makan, semua anggota tim memberikan hadiah kecil kepada Rina. Hadiahnya adalah buku catatan biru yang bagus dan bolpoin. Rina berkata, "Terima kasih banyak. Akan saya pakai dengan baik," dengan senang hati. Saat pulang, kami semua berfoto kenang-kenangan di depan restoran. Mulai sekarang saya ingin bekerja dengan menyenangkan bersama Rina.',
      },
    ],
    questions: [
      {
        questionJp: 'リナさんの趣味は何ですか。',
        questionId: 'Apa hobi Rina?',
        options: [
          'テニスと水泳です。',
          '読書と映画です。',
          '日本の料理と写真を撮ることです。',
          '絵をかくことと音楽です。',
        ],
        optionsId: [
          'Tenis dan berenang.',
          'Membaca buku dan film.',
          'Masakan Jepang dan memotret.',
          'Menggambar dan musik.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama Rina mengatakan 「日本の料理と写真を撮ることが好きです」(Saya suka masakan Jepang dan memotret).',
      },
      {
        questionJp: '歓迎会はいつ、どこでありましたか。',
        questionId: 'Kapan dan di mana pesta selamat datang diadakan?',
        options: [
          '金曜日の夜に駅の近くのレストランでありました。',
          '月曜日の昼に会社の食堂でありました。',
          '金曜日の昼に公園の近くのカフェでありました。',
          '土曜日の夜にリナさんの家でありました。',
        ],
        optionsId: [
          'Jumat malam di restoran dekat stasiun.',
          'Senin siang di kantin perusahaan.',
          'Jumat siang di kafe dekat taman.',
          'Sabtu malam di rumah Rina.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua tertulis 「金曜日の夜、チームの八人で駅の近くのレストランで歓迎会をしました」(Jumat malam, delapan orang dari tim mengadakan pesta selamat datang di restoran dekat stasiun).',
      },
      {
        questionJp: 'チームのみんなはリナさんに何をあげましたか。',
        questionId: 'Apa yang diberikan semua anggota tim kepada Rina?',
        options: [
          'カメラと写真立てです。',
          '赤い花とかばんです。',
          '日本の辞書と本です。',
          '青いノートとボールペンです。',
        ],
        optionsId: [
          'Kamera dan bingkai foto.',
          'Bunga merah dan tas.',
          'Kamus Jepang dan buku.',
          'Buku catatan biru dan bolpoin.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga disebutkan hadiahnya adalah 「きれいな青いノートとボールペンです」(buku catatan biru yang bagus dan bolpoin).',
      },
    ],
  },
  {
    title: 'Memilih Kado untuk Adik Perempuan',
    titleJp: '妹のプレゼントをえらぶ',
    level: 'medium',
    paragraphs: [
      {
        jp: '来週の日曜日は妹のみかの十五歳の誕生日です。きょうは兄と二人で、みかのプレゼントを買いにデパートへ行きました。デパートは土曜日だったので、家族連れのお客さんがたくさんいました。私たちはまず三階のかばん売り場へ行きました。みかは最近かわいいものが好きなので、いいプレゼントをさがしました。',
        id: 'Hari Minggu depan adalah ulang tahun ke-15 adik perempuan saya, Mika. Hari ini saya pergi berdua bersama kakak laki-laki ke department store untuk membeli kado Mika. Karena hari Sabtu, di department store ada banyak pelanggan yang datang bersama keluarga. Kami pertama-tama pergi ke bagian penjualan tas di lantai tiga. Karena akhir-akhir ini Mika menyukai barang-barang lucu, kami mencari kado yang bagus.',
      },
      {
        jp: 'そこで赤い小さいかばんと、二階の時計売り場にあった白い腕時計をくらべました。赤くてとてもかわいいかばんでしたが、兄は「みかはもうかばんを三つ持っているよ。」と言いました。たしかに、みかはいつも学校へ行くとき、時間がわからなくてこまっています。白い腕時計はかばんより少し高かったですが、軽くて見やすかったです。それで、私たちは腕時計を買うことにしました。',
        id: 'Di sana kami membandingkan tas kecil berwarna merah dengan jam tangan putih yang ada di bagian jam di lantai dua. Tas merahnya sangat lucu, tetapi kakak berkata, "Mika sudah punya tiga tas." Memang benar, Mika selalu kesulitan tidak tahu waktu saat pergi ke sekolah. Jam tangan putihnya sedikit lebih mahal daripada tas, tetapi ringan dan mudah dibaca. Karena itu, kami memutuskan membeli jam tangan tersebut.',
      },
      {
        jp: '買い物のあと、一階の本屋で誕生日カードも一枚買いました。カフェにすわって、兄と私でカードに「お誕生日おめでとう。高校の勉強もがんばってね。」と書きました。家へ帰って、みかに見つからないように私の部屋にしまいました。来週の日曜日、みかが箱を開ける顔を見るのがとても楽しみです。きっとよろこんでくれると思います。',
        id: 'Setelah berbelanja, kami juga membeli selembar kartu ulang tahun di toko buku lantai satu. Sambil duduk di kafe, kakak dan saya menulis di kartu, "Selamat ulang tahun. Semangat juga belajar di SMA ya." Sesampainya di rumah, saya menyimpannya di kamar saya agar tidak ketahuan Mika. Saya sangat menantikan melihat wajah Mika saat membuka kotak pada hari Minggu depan. Saya rasa ia pasti akan senang.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はだれとデパートへ行きましたか。',
        questionId: 'Dengan siapa "saya" pergi ke department store?',
        options: ['妹と行きました。', '兄と行きました。', '母と行きました。', '友達と行きました。'],
        optionsId: [
          'Pergi bersama adik perempuan.',
          'Pergi bersama kakak laki-laki.',
          'Pergi bersama ibu.',
          'Pergi bersama teman.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「きょうは兄と二人で、みかのプレゼントを買いにデパートへ行きました」(Hari ini saya pergi berdua bersama kakak laki-laki ke department store).',
      },
      {
        questionJp: 'どうして赤い小さいかばんを買いませんでしたか。',
        questionId: 'Mengapa mereka tidak membeli tas kecil berwarna merah?',
        options: [
          'とても重かったからです。',
          '値段が高すぎたからです。',
          'みかさんは赤がきらいだからです。',
          'みかさんはもうかばんを三つ持っているからです。',
        ],
        optionsId: [
          'Karena sangat berat.',
          'Karena harganya terlalu mahal.',
          'Karena Mika tidak suka warna merah.',
          'Karena Mika sudah memiliki tiga tas.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua kakak berkata 「みかはもうかばんを三つ持っているよ」(Mika sudah punya tiga tas).',
      },
      {
        questionJp: '二人はどこで誕生日カードを書きましたか。',
        questionId: 'Di mana mereka berdua menulis kartu ulang tahun?',
        options: ['本屋で書きました。', '家で書きました。', 'カフェで書きました。', '三階で書きました。'],
        optionsId: [
          'Menulis di toko buku.',
          'Menulis di rumah.',
          'Menulis di kafe.',
          'Menulis di lantai tiga.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「カフェにすわって、兄と私でカードに...と書きました」(Sambil duduk di kafe, kakak dan saya menulis di kartu).',
      },
    ],
  },
  {
    title: 'Akhir Pekan di Rumah Teman Kuliah',
    titleJp: '大学の友達の家での週末',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きのうの土曜日、大学の友達のさとしさんの家へ遊びに行きました。さとしさんは先週、「週末にうちへ来ませんか。母がおいしい料理を作りますよ。」と私をさそってくれました。私は電車に三十分乗って、さとしさんの町の駅に着きました。駅の近くの果物屋で、大きくて赤いイチゴを一箱買いました。さとしさんが駅までむかえに来てくれて、いっしょに家まで歩きました。',
        id: 'Kemarin hari Sabtu, saya pergi main ke rumah Satoshi, teman kuliah saya. Minggu lalu Satoshi mengajak saya, "Mau datang ke rumah saya akhir pekan ini? Ibu saya akan membuat masakan enak." Saya naik kereta selama tiga puluh menit dan tiba di stasiun kota Satoshi. Di toko buah dekat stasiun, saya membeli sekotak stroberi besar berwarna merah. Satoshi datang menjemput ke stasiun dan kami berjalan bersama ke rumahnya.',
      },
      {
        jp: 'さとしさんの家には、お父さんとお母さんと中学生の弟さんがいました。私が「はじめまして、どうぞよろしくお願いします。」と言ってイチゴをわたすと、お母さんはとてもよろこびました。居間は広くて、大きい窓からきれいな庭が見えました。昼ごはんにお母さんが作ったカレーとスープを食べました。野菜が甘くて、レストランの料理よりおいしかったです。',
        id: 'Di rumah Satoshi ada ayah, ibu, dan adik laki-lakinya yang masih SMP. Ketika saya berkata, "Perkenalkan, mohon bantuannya," sambil menyerahkan stroberi, ibunya sangat senang. Ruang tamunya luas dan dari jendela besar terlihat taman yang indah. Untuk makan siang, kami makan kari dan sup buatan ibunya. Sayurannya manis dan lebih enak daripada masakan restoran.',
      },
      {
        jp: 'ごはんのあとで、みんなでお茶を飲みながら、さとしさんの家族の旅行写真を見ました。去年の夏に沖縄へ行ったときの写真で、海がとても青かったです。それから、さとしさんと弟さんと三人でゲームをして遊びました。夕方五時ごろ、「また来てくださいね。」と見送られて家へ帰りました。とてもあたたかい家族で、すてきな土曜日になりました。',
        id: 'Setelah makan, sambil minum teh bersama, kami melihat foto-foto liburan keluarga Satoshi. Itu foto saat mereka pergi ke Okinawa musim panas tahun lalu, dan lautnya sangat biru. Setelah itu, saya bermain gim bertiga bersama Satoshi dan adik laki-lakinya. Sekitar pukul lima sore, saya pulang setelah diantar dengan ucapan, "Datang lagi ya." Keluarganya sangat hangat, sehingga hari Sabtu saya menjadi sangat berkesan.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はさとしさんの家へ何を持って行きましたか。',
        questionId: 'Apa yang dibawa "saya" ke rumah Satoshi?',
        options: ['イチゴです。', 'カレーです。', 'お茶です。', 'ゲームです。'],
        optionsId: ['Stroberi.', 'Kari.', 'Teh.', 'Gim.'],
        answerIdx: 0,
        exp: 'Pada paragraf pertama tertulis 「駅の近くの果物屋で、大きくて赤いイチゴを一箱買いました」(Di toko buah dekat stasiun, saya membeli sekotak stroberi besar berwarna merah).',
      },
      {
        questionJp: 'さとしさんの家にはだれがいましたか。',
        questionId: 'Siapa saja yang ada di rumah Satoshi?',
        options: [
          'お父さんとお母さんと姉です。',
          'お母さんと妹だけです。',
          'お父さんとお母さんと弟です。',
          'おじいさんとおばあさんです。',
        ],
        optionsId: [
          'Ayah, ibu, dan kakak perempuan.',
          'Hanya ibu dan adik perempuan.',
          'Ayah, ibu, dan adik laki-laki.',
          'Kakek dan nenek.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua disebutkan 「さとしさんの家には、お父さんとお母さんと中学生の弟さんがいました」(Di rumah Satoshi ada ayah, ibu, dan adik laki-lakinya yang masih SMP).',
      },
      {
        questionJp: '昼ごはんのあとで、みんなは何を見ましたか。',
        questionId: 'Setelah makan siang, apa yang mereka lihat bersama?',
        options: [
          'テレビのニュースを見ました。',
          '日本の映画を見ました。',
          '大学のアルバムを見ました。',
          '沖縄の旅行写真を見ました。',
        ],
        optionsId: [
          'Menonton berita di TV.',
          'Menonton film Jepang.',
          'Melihat album universitas.',
          'Melihat foto-foto liburan ke Okinawa.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga tertulis mereka melihat foto liburan keluarga Satoshi saat pergi ke Okinawa musim panas tahun lalu.',
      },
    ],
  },
  {
    title: 'Pengalaman Kakak sebagai Polisi',
    titleJp: '警察官の兄の経験',
    level: 'medium',
    paragraphs: [
      {
        jp: '私の兄のだいきは、二年前から警察官として働いています。今は大きい駅の近くの交番にいます。兄は子どものころから、こまっている人を助ける仕事がしたいと言っていました。背が高くて力もあるので、警察官の制服がとてもよく似合います。家族みんな、兄の仕事をほこりに思っています。',
        id: 'Kakak laki-laki saya, Daiki, bekerja sebagai polisi sejak dua tahun yang lalu. Sekarang ia bertugas di pos polisi dekat stasiun besar. Sejak kecil kakak selalu berkata ingin melakukan pekerjaan yang membantu orang yang sedang kesulitan. Karena badannya tinggi dan kuat, seragam polisi sangat cocok dengannya. Seluruh keluarga bangga dengan pekerjaan kakak.',
      },
      {
        jp: '先週、兄はおもしろい経験をしたそうです。夜八時ごろ、外国人の旅行者が交番に来て、ホテルの場所がわからないと言いました。兄は英語があまり得意ではありませんでしたが、地図を見ながらゆっくり簡単な英語で説明しました。でも、道が少しふくざつだったので、兄はホテルの近くまでいっしょに歩いて案内しました。その旅行者は何度も「ありがとう。」と言って、うれしそうに手をふったそうです。',
        id: 'Minggu lalu, katanya kakak mengalami pengalaman yang menarik. Sekitar pukul delapan malam, seorang wisatawan asing datang ke pos polisi dan berkata tidak tahu lokasi hotelnya. Kakak sebenarnya tidak terlalu mahir berbahasa Inggris, tetapi sambil melihat peta ia menjelaskan pelan-pelan dengan bahasa Inggris sederhana. Namun karena jalannya agak rumit, kakak berjalan bersamanya mengantar sampai dekat hotel. Katanya wisatawan itu berkali-kali mengucapkan "Terima kasih" dan melambaikan tangan dengan gembira.',
      },
      {
        jp: '警察官の仕事は、昼だけでなく夜も働かなければならないので、とてもつかれます。兄も「冬の夜の仕事は寒くて大変だよ。」と言います。でも、町の人に「ありがとう。」と言われると、つかれがすぐなくなるそうです。兄はこれからも英語を少し勉強して、もっと外国人の旅行者を助けたいと言っています。私もそんな兄を見ならいたいです。',
        id: 'Pekerjaan polisi sangat melelahkan karena harus bekerja tidak hanya siang, tetapi juga malam hari. Kakak juga berkata, "Kerja malam di musim dingin itu dingin dan berat." Namun katanya, begitu orang di kota mengucapkan "Terima kasih," rasa lelahnya langsung hilang. Kakak berkata mulai sekarang ia ingin belajar sedikit bahasa Inggris agar bisa lebih banyak membantu wisatawan asing. Saya juga ingin mencontoh kakak yang seperti itu.',
      },
    ],
    questions: [
      {
        questionJp: 'お兄さんはどこで働いていますか。',
        questionId: 'Di mana kakak laki-laki bekerja?',
        options: [
          'ホテルの受付です。',
          '駅の近くの交番です。',
          '大きい病院です。',
          '市役所の中です。',
        ],
        optionsId: [
          'Di resepsionis hotel.',
          'Di pos polisi dekat stasiun.',
          'Di rumah sakit besar.',
          'Di dalam balai kota.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「今は大きい駅の近くの交番にいます」(Sekarang ia bertugas di pos polisi dekat stasiun besar).',
      },
      {
        questionJp: 'お兄さんは先週、外国人の旅行者をどう助けましたか。',
        questionId: 'Bagaimana kakak membantu wisatawan asing minggu lalu?',
        options: [
          'ホテルの近くまでいっしょに歩いて案内しました。',
          'タクシーを呼んでお金をはらいました。',
          'ホテルへ電話をかけて車に来てもらいました。',
          '英語の辞書を旅行者にあげました。',
        ],
        optionsId: [
          'Berjalan bersamanya mengantar sampai dekat hotel.',
          'Memanggil taksi dan membayarnya.',
          'Menelepon hotel agar mobilnya datang.',
          'Memberikan kamus bahasa Inggris kepada wisatawan.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua dijelaskan 「道が少しふくざつだったので、兄はホテルの近くまでいっしょに歩いて案内しました」(Karena jalannya agak rumit, kakak berjalan bersamanya mengantar sampai dekat hotel).',
      },
      {
        questionJp: 'お兄さんはこれから何を勉強したいと言っていますか。',
        questionId: 'Apa yang ingin dipelajari kakak mulai sekarang?',
        options: ['料理です。', '車の運転です。', '英語です。', 'パソコンです。'],
        optionsId: ['Memasak.', 'Mengemudi mobil.', 'Bahasa Inggris.', 'Komputer.'],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「兄はこれからも英語を少し勉強して、もっと外国人の旅行者を助けたいと言っています」(Kakak berkata mulai sekarang ia ingin belajar sedikit bahasa Inggris).',
      },
    ],
  },
  {
    title: 'Surat untuk Nenek di Hokkaido',
    titleJp: '北海道の祖母への手紙',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きょうは日曜日なので、北海道に住んでいる祖母に手紙を書きました。私は今年の四月から東京の大学へ通っています。祖母はスマートフォンを持っていないし、電話より手紙を読むのが大好きです。だから、私は一か月に一回、必ず手紙を送ることにしています。きれいな花の絵がある便せんを使って、ていねいに書きました。',
        id: 'Karena hari ini hari Minggu, saya menulis surat untuk nenek yang tinggal di Hokkaido. Sejak bulan April tahun ini saya kuliah di universitas di Tokyo. Nenek tidak memiliki ponsel pintar dan jauh lebih suka membaca surat daripada menelepon. Karena itu, saya membiasakan diri mengirim surat sekali setiap bulan. Saya menulis dengan rapi menggunakan kertas surat bergambar bunga yang indah.',
      },
      {
        jp: '手紙には、大学での新しい生活について書きました。クラスには親切な友達がたくさんできて、毎日楽しく勉強しています。先週は祖母から大きい箱が届いて、中に赤いリンゴとあたたかいセーターが入っていました。リンゴはアパートのとなりの人にも少しわけてあげました。「とても甘くておいしかったです。ありがとうございました。」と手紙に書きました。',
        id: 'Di dalam surat, saya menulis tentang kehidupan baru saya di universitas. Di kelas saya mendapat banyak teman yang ramah dan setiap hari belajar dengan menyenangkan. Minggu lalu datang kotak besar dari nenek, di dalamnya ada apel merah dan sweter hangat. Sebagian apelnya saya bagikan juga kepada tetangga sebelah apartemen. Di surat saya menulis, "Sangat manis dan enak. Terima kasih banyak."',
      },
      {
        jp: '東京は北海道よりずっとあたたかいですが、最近は朝と夜が少し寒くなってきました。だから、祖母からもらったセーターを毎日着ています。手紙のさいごに、「十二月の冬休みに北海道へ帰ります。そのとき、いっしょにおいしいケーキを食べましょう。」と書きました。あした、大学の近くの郵便局からこの手紙を出します。祖母がよろこんでくれるとうれしいです。',
        id: 'Tokyo jauh lebih hangat daripada Hokkaido, tetapi akhir-akhir ini pagi dan malam mulai agak dingin. Karena itu, saya setiap hari memakai sweter pemberian nenek. Di akhir surat saya menulis, "Pada liburan musim dingin bulan Desember saya akan pulang ke Hokkaido. Saat itu, mari kita makan kue enak bersama." Besok saya akan mengirim surat ini dari kantor pos dekat universitas. Saya senang jika nenek menyukainya.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうして祖母に手紙を書きますか。',
        questionId: 'Mengapa "saya" menulis surat kepada nenek?',
        options: [
          '郵便局が家のとなりにあって安いからです。',
          '電話の使い方がわからないからです。',
          '東京では電話が使えないからです。',
          '祖母は電話より手紙を読むのが大好きだからです。',
        ],
        optionsId: [
          'Karena kantor pos ada di sebelah rumah dan murah.',
          'Karena tidak tahu cara memakai telepon.',
          'Karena di Tokyo tidak bisa memakai telepon.',
          'Karena nenek jauh lebih suka membaca surat daripada menelepon.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf pertama tertulis 「祖母はスマートフォンを持っていないし、電話より手紙を読むのが大好きです」(Nenek tidak punya ponsel pintar dan sangat suka membaca surat daripada telepon).',
      },
      {
        questionJp: '先週、祖母から何が届きましたか。',
        questionId: 'Apa yang dikirim nenek minggu lalu?',
        options: [
          'ケーキと花です。',
          'リンゴとセーターです。',
          '便せんと本です。',
          'みかんとぼうしです。',
        ],
        optionsId: [
          'Kue dan bunga.',
          'Apel dan sweter.',
          'Kertas surat dan buku.',
          'Jeruk dan topi.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua disebutkan 「中に赤いリンゴとあたたかいセーターが入っていました」(di dalamnya ada apel merah dan sweter hangat).',
      },
      {
        questionJp: '「私」はいつ北海道へ帰るつもりですか。',
        questionId: 'Kapan "saya" berencana pulang ke Hokkaido?',
        options: [
          '十二月の冬休みです。',
          '四月の春休みです。',
          '八月の夏休みです。',
          '来週の日曜日です。',
        ],
        optionsId: [
          'Liburan musim dingin bulan Desember.',
          'Liburan musim semi bulan April.',
          'Liburan musim panas bulan Agustus.',
          'Hari Minggu depan.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis 「十二月の冬休みに北海道へ帰ります」(Pada liburan musim dingin bulan Desember saya akan pulang ke Hokkaido).',
      },
    ],
  },
  {
    title: 'Dua Pegawai di Kafe Dekat Kampus',
    titleJp: '大学の近くのカフェの店員さん',
    level: 'medium',
    paragraphs: [
      {
        jp: '私の大学の近くに、小さくて静かなカフェがあります。私は授業が終わったあと、週に三回くらいそこで日本語の本を読みます。そのカフェには、さとうさんとたなかさんという二人の店員さんがいます。二人は年齢も性格もちがいますが、どちらもとても親切です。だから、このカフェは学生たちに人気があります。',
        id: 'Di dekat universitas saya ada sebuah kafe kecil dan tenang. Setelah kuliah selesai, sekitar tiga kali seminggu saya membaca buku bahasa Jepang di sana. Di kafe itu ada dua pegawai bernama Sato dan Tanaka. Usia dan sifat keduanya berbeda, tetapi keduanya sangat ramah. Karena itu, kafe ini populer di kalangan mahasiswa.',
      },
      {
        jp: 'さとうさんは五十歳くらいの男性で、いつもおくのキッチンでコーヒーを入れています。あまりたくさん話しませんが、さとうさんの入れるコーヒーはとてもいいにおいがしておいしいです。一方、たなかさんは二十二歳の明るい女性で、お客さんの注文を聞いたりケーキを運んだりしています。たなかさんは私に会うと、いつも「きょうも勉強がんばっていますね。」と話しかけてくれます。静かなさとうさんと元気なたなかさんは、とてもいい組み合わせです。',
        id: 'Pak Sato adalah pria berusia sekitar lima puluh tahun yang selalu menyeduh kopi di dapur bagian dalam. Ia tidak terlalu banyak berbicara, tetapi kopi buatan Pak Sato aromanya sangat harum dan enak. Di sisi lain, Mbak Tanaka adalah wanita ceria berusia dua puluh dua tahun yang menerima pesanan pelanggan dan mengantarkan kue. Setiap bertemu saya, Mbak Tanaka selalu menyapa, "Hari ini juga semangat belajar ya." Pak Sato yang tenang dan Mbak Tanaka yang ceria adalah pasangan kerja yang sangat serasi.',
      },
      {
        jp: 'きのうの夕方、私がカフェを出ようとしたとき、急に強い雨がふり始めました。私はかさを持っていなかったので、ドアの前でこまっていました。すると、たなかさんが走ってきて、「このかさをどうぞ。次に来たときでいいですよ。」とかさをかしてくれました。さとうさんもキッチンから「気をつけて帰ってくださいね。」と声をかけてくれました。あした、かさを返しに行って、またおいしいコーヒーを飲もうと思います。',
        id: 'Kemarin sore, ketika saya hendak keluar dari kafe, tiba-tiba hujan deras mulai turun. Karena tidak membawa payung, saya kebingungan di depan pintu. Lalu, Mbak Tanaka berlari menghampiri dan meminjamkan payung sambil berkata, "Silakan pakai payung ini. Kembalikan saat datang lagi saja." Pak Sato juga berseru dari dapur, "Hati-hati di jalan pulang ya." Besok saya berencana pergi mengembalikan payung dan minum kopi enak lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'さとうさんはカフェでどんな仕事をしていますか。',
        questionId: 'Apa pekerjaan Pak Sato di kafe?',
        options: [
          'ドアの前でお客さんを案内しています。',
          'お客さんの注文を聞いています。',
          'キッチンでコーヒーを入れています。',
          '外でチラシをくばっています。',
        ],
        optionsId: [
          'Menyambut pelanggan di depan pintu.',
          'Menerima pesanan pelanggan.',
          'Menyeduh kopi di dapur.',
          'Membagikan brosur di luar.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua tertulis 「さとうさんは五十歳くらいの男性で、いつもおくのキッチンでコーヒーを入れています」(Pak Sato selalu menyeduh kopi di dapur bagian dalam).',
      },
      {
        questionJp: 'きのうの夕方、「私」はどうしてドアの前でこまっていましたか。',
        questionId: 'Mengapa kemarin sore "saya" kebingungan di depan pintu?',
        options: [
          '財布を忘れてしまったからです。',
          '大学の教科書をなくしたからです。',
          'カフェのドアが開かなかったからです。',
          '強い雨がふったのに、かさを持っていなかったからです。',
        ],
        optionsId: [
          'Karena lupa membawa dompet.',
          'Karena kehilangan buku pelajaran kuliah.',
          'Karena pintu kafe tidak bisa dibuka.',
          'Karena hujan deras turun padahal tidak membawa payung.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga disebutkan 「急に強い雨がふり始めました。私はかさを持っていなかったので、ドアの前でこまっていました」(Tiba-tiba hujan deras turun dan saya tidak membawa payung).',
      },
      {
        questionJp: '「私」はあした、カフェへ行って何をしますか。',
        questionId: 'Besok apa yang akan dilakukan "saya" di kafe?',
        options: [
          'ケーキを作ってあげます。',
          'かさを返して、コーヒーを飲みます。',
          'アルバイトを始めます。',
          '新しいかさを買います。',
        ],
        optionsId: [
          'Membuatkan kue.',
          'Mengembalikan payung dan minum kopi.',
          'Memulai kerja paruh waktu.',
          'Membeli payung baru.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga tertulis 「あした、かさを返しに行って、またおいしいコーヒーを飲もうと思います」(Besok saya berencana pergi mengembalikan payung dan minum kopi enak lagi).',
      },
    ],
  },
  {
    title: 'Bertukar Pesan dengan Tetangga Baru',
    titleJp: '新しい近所の人とのやりとり',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きのうの朝、アパートのエレベーターの中で、となりの部屋に住んでいるこばやしさんに会いました。こばやしさんは六十歳くらいのやさしい女性です。私が「おはようございます。」とあいさつすると、こばやしさんは大きい袋を見せてくれました。「きのう田舎から野菜がたくさん届いたんです。よかったらどうぞ。」と言って、トマトときゅうりをくれました。私は思いがけないプレゼントにとてもうれしくなりました。',
        id: 'Kemarin pagi, di dalam lift apartemen, saya bertemu Ibu Kobayashi yang tinggal di kamar sebelah. Ibu Kobayashi adalah wanita ramah berusia sekitar enam puluh tahun. Saat saya menyapa, "Selamat pagi," Ibu Kobayashi memperlihatkan kantong besar. Ia berkata, "Kemarin banyak sayuran datang dari kampung halaman. Kalau mau, silakan," lalu memberi saya tomat dan mentimun. Saya sangat senang atas pemberian yang tak terduga itu.',
      },
      {
        jp: 'その日の夕方、私はお礼にインドネシアのコーヒーを持って、こばやしさんの部屋をたずねました。こばやしさんは「まあ、いいにおいのコーヒーですね。私はコーヒーが大好きなんです。」とよろこんでくれました。そのとき、こばやしさんが「もし台風やじしんのときにこまったら、すぐ連絡してくださいね。」と言いました。それで、私たちはその場で電話番号を交換しました。私の部屋番号は三〇五号室で、こばやしさんは三〇六号室です。',
        id: 'Sore harinya, sebagai ucapan terima kasih, saya membawa kopi Indonesia dan mengunjungi kamar Ibu Kobayashi. Ibu Kobayashi senang dan berkata, "Wah, kopi yang harum sekali. Saya sangat suka kopi." Saat itu, Ibu Kobayashi berkata, "Kalau ada kesulitan saat topan atau gempa, segera hubungi saya ya." Lalu kami bertukar nomor telepon di tempat. Nomor kamar saya 305, dan Ibu Kobayashi 306.',
      },
      {
        jp: '私は日本へ来たばかりのころ、アパートに知り合いがいなくて少しさびしかったです。でも、こばやしさんと話すようになってから、毎日がずっと安心になりました。こばやしさんは「来週の土曜日の午後、うちでいっしょにそのコーヒーを飲みましょう。」とさそってくれました。私も「ぜひ行きます。インドネシアのお菓子も持って行きますね。」と答えました。いい近所の人がいて本当によかったです。',
        id: 'Saat baru datang ke Jepang, saya merasa agak kesepian karena tidak punya kenalan di apartemen. Namun sejak mulai mengobrol dengan Ibu Kobayashi, setiap hari terasa jauh lebih tenang. Ibu Kobayashi mengajak, "Sabtu depan sore, mari kita minum kopi itu bersama di rumah saya." Saya pun menjawab, "Tentu saya datang. Saya juga akan membawa camilan Indonesia ya." Saya sungguh bersyukur memiliki tetangga yang baik.',
      },
    ],
    questions: [
      {
        questionJp: 'こばやしさんは「私」に何をくれましたか。',
        questionId: 'Apa yang diberikan Ibu Kobayashi kepada "saya"?',
        options: [
          'トマトときゅうりです。',
          'コーヒーとお菓子です。',
          'リンゴとバナナです。',
          'お茶とパンです。',
        ],
        optionsId: [
          'Tomat dan mentimun.',
          'Kopi dan camilan.',
          'Apel dan pisang.',
          'Teh dan roti.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama tertulis 「トマトときゅうりをくれました」(memberi saya tomat dan mentimun).',
      },
      {
        questionJp: '二人はどうして電話番号を交換しましたか。',
        questionId: 'Mengapa mereka berdua bertukar nomor telepon?',
        options: [
          'いっしょに会社へ行くためです。',
          '台風やじしんのときに連絡できるようにするためです。',
          '毎日買い物に行くためです。',
          '日本語の勉強を教えてもらうためです。',
        ],
        optionsId: [
          'Agar bisa pergi ke kantor bersama.',
          'Agar bisa saling menghubungi saat topan atau gempa.',
          'Agar bisa pergi berbelanja setiap hari.',
          'Agar diajari belajar bahasa Jepang.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua Ibu Kobayashi berkata 「もし台風やじしんのときにこまったら、すぐ連絡してくださいね」(Kalau ada kesulitan saat topan atau gempa, segera hubungi saya ya).',
      },
      {
        questionJp: '来週の土曜日の午後、二人は何をしますか。',
        questionId: 'Sabtu depan sore, apa yang akan dilakukan mereka berdua?',
        options: [
          '駅前のカフェで昼ごはんを食べます。',
          'スーパーへ野菜を買いに行きます。',
          '「私」の部屋でテレビを見ます。',
          'こばやしさんの部屋でコーヒーを飲みます。',
        ],
        optionsId: [
          'Makan siang di kafe depan stasiun.',
          'Pergi membeli sayuran ke supermarket.',
          'Menonton TV di kamar "saya".',
          'Minum kopi di kamar Ibu Kobayashi.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga Ibu Kobayashi mengajak 「来週の土曜日の午後、うちでいっしょにそのコーヒーを飲みましょう」(Sabtu depan sore, mari kita minum kopi itu bersama di rumah saya).',
      },
    ],
  },
  {
    title: 'Undangan Pesta Takoyaki di Apartemen',
    titleJp: 'たこ焼きパーティーの招待メール',
    level: 'medium',
    paragraphs: [
      {
        jp: '今度の日曜日の午後、私のアパートでたこ焼きパーティーをすることにしました。きょうの朝、日本語学校のクラスメート四人に招待のメッセージを送りました。みんなに「日曜日の午後二時に私の部屋へ来てください。」と書きました。先月、私は店でたこ焼きの道具を買いましたが、まだ一度も使っていません。みんなといっしょに作ったら、きっと楽しいと思いました。',
        id: 'Hari Minggu sore nanti, saya memutuskan mengadakan pesta takoyaki di apartemen saya. Pagi ini saya mengirim pesan undangan kepada empat teman sekelas di sekolah bahasa Jepang. Kepada semuanya saya menulis, "Hari Minggu pukul dua siang, silakan datang ke kamar saya." Bulan lalu saya membeli alat pembuat takoyaki di toko, tetapi belum pernah memakainya sekali pun. Saya pikir kalau membuatnya bersama semua orang pasti akan menyenangkan.',
      },
      {
        jp: 'メッセージを送ってすぐ、四人から返事が来ました。タイから来たソムさんとベトナムから来たミンさんは、「ジュースとお茶を持って行きます。」と言ってくれました。韓国から来たジスさんは、「おいしいキムチを持って行きますね。たこ焼きに合うと思いますよ。」と書いてくれました。私はスーパーでたこやキャベツ、こななどを買うつもりです。みんなで準備をわけると、とても楽でいいですね。',
        id: 'Segera setelah mengirim pesan, balasan datang dari keempatnya. Som dari Thailand dan Minh dari Vietnam berkata, "Kami akan membawa jus dan teh." Jisoo dari Korea menulis, "Saya akan membawa kimchi yang enak ya. Saya rasa cocok dengan takoyaki." Saya berencana membeli gurita, kol, tepung, dan lainnya di supermarket. Kalau persiapan dibagi bersama, jadi sangat ringan dan bagus.',
      },
      {
        jp: '四人のうち三人は、私のアパートへ来るのが初めてです。だから、私はもう一回メッセージを送って、アパートの住所と一番近い駅の名前をくわしく書きました。「さくら駅の北口から歩いて七分です。もし道がわからなかったら、この電話番号にかけてください。」と付け加えました。土曜日に部屋をきれいにそうじして、みんなをむかえる準備をします。日曜日の午後が本当に待ち遠しいです。',
        id: 'Tiga dari empat orang itu baru pertama kali datang ke apartemen saya. Karena itu, saya mengirim pesan sekali lagi dan menuliskan alamat apartemen serta nama stasiun terdekat secara rinci. Saya menambahkan, "Tujuh menit jalan kaki dari pintu utara Stasiun Sakura. Kalau tidak tahu jalannya, teleponlah ke nomor ini." Pada hari Sabtu saya akan membersihkan kamar dengan rapi untuk bersiap menyambut semuanya. Saya sungguh tidak sabar menunggu hari Minggu sore.',
      },
    ],
    questions: [
      {
        questionJp: 'たこ焼きパーティーはいつありますか。',
        questionId: 'Kapan pesta takoyaki akan diadakan?',
        options: [
          '土曜日の午前十時からです。',
          '日曜日の夜七時からです。',
          '日曜日の午後二時からです。',
          '金曜日の夕方五時からです。',
        ],
        optionsId: [
          'Sabtu pukul sepuluh pagi.',
          'Minggu pukul tujuh malam.',
          'Minggu pukul dua siang.',
          'Jumat pukul lima sore.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama tertulis 「日曜日の午後二時に私の部屋へ来てください」(Hari Minggu pukul dua siang, silakan datang ke kamar saya).',
      },
      {
        questionJp: 'ジスさんはパーティーに何を持って行きますか。',
        questionId: 'Apa yang akan dibawa Jisoo ke pesta?',
        options: ['キムチです。', 'ジュースとお茶です。', 'たことキャベツです。', 'たこ焼きの道具です。'],
        optionsId: [
          'Kimchi.',
          'Jus dan teh.',
          'Gurita dan kol.',
          'Alat pembuat takoyaki.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua tertulis 「韓国から来たジスさんは、『おいしいキムチを持って行きますね。』と書いてくれました」(Jisoo dari Korea menulis akan membawa kimchi yang enak).',
      },
      {
        questionJp: '「私」はどうしてもう一回メッセージを送りましたか。',
        questionId: 'Mengapa "saya" mengirim pesan sekali lagi?',
        options: [
          'パーティーの時間を変えるためです。',
          'アパートの住所や行き方をくわしく教えるためです。',
          '買い物をたのむためです。',
          '土曜日にそうじを手伝ってもらうためです。',
        ],
        optionsId: [
          'Untuk mengubah waktu pesta.',
          'Untuk memberitahukan alamat apartemen dan cara menuju ke sana secara rinci.',
          'Untuk meminta tolong berbelanja.',
          'Untuk meminta bantuan membersihkan kamar pada hari Sabtu.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga dijelaskan tiga dari empat temannya baru pertama kali datang, jadi ia menuliskan alamat apartemen, stasiun terdekat, dan nomor teleponnya.',
      },
    ],
  },
  {
    title: 'Keluarga Kecil Saya dan Keluarga Besar Teman',
    titleJp: '小さい家族と大きい家族',
    level: 'medium',
    paragraphs: [
      {
        jp: '私の家族は父と母と私の三人だけです。きょうだいがいないので、家はいつもとても静かです。私は自分の部屋でゆっくり本を読んだり、音楽を聞いたりすることができます。晩ごはんのときも、三人で落ち着いてその日の出来事を話します。私はこの静かな家が好きですが、ときどき少しさびしいと思うこともあります。',
        id: 'Keluarga saya hanya bertiga: ayah, ibu, dan saya. Karena tidak punya saudara kandung, rumah kami selalu sangat tenang. Saya bisa membaca buku atau mendengarkan musik dengan santai di kamar sendiri. Saat makan malam pun, kami bertiga berbincang dengan tenang tentang kejadian hari itu. Saya menyukai rumah yang tenang ini, tetapi kadang-kadang merasa sedikit kesepian juga.',
      },
      {
        jp: '一方、一番仲のいい友達のけんさんの家族は六人です。お父さんとお母さんのほかに、おじいさん、おばあさん、姉、そして弟がいます。けんさんの家へ遊びに行くと、いつもだれかが話していて、とてもにぎやかです。晩ごはんのテーブルは大きくて、料理の量も私の家の二倍くらいあります。でも、けんさんは「朝、トイレとお風呂がこんで大変だよ。」と言って笑います。',
        id: 'Di sisi lain, keluarga sahabat saya Ken berjumlah enam orang. Selain ayah dan ibu, ada kakek, nenek, kakak perempuan, dan adik laki-laki. Setiap kali saya main ke rumah Ken, selalu ada seseorang yang sedang berbicara sehingga sangat ramai. Meja makan malamnya besar dan jumlah makanannya sekitar dua kali lipat dari rumah saya. Namun, Ken tertawa sambil berkata, "Pagi-pagi toilet dan kamar mandinya antre, repot sekali."',
      },
      {
        jp: '先日、けんさんの家でみんなで手巻きずしを作って食べました。おばあさんが昔の話をしてくれて、弟さんはおもしろい冗談を言いました。みんなが同時に話すので、ときどきだれが何を言っているかわかりませんでした。でも、とてもあたたかくて楽しい夜でした。静かな私の家も、にぎやかなけんさんの家も、それぞれいいところがあると思いました。',
        id: 'Beberapa hari yang lalu, di rumah Ken kami semua membuat dan makan temaki-zushi bersama. Neneknya menceritakan kisah masa lalu, dan adik laki-lakinya melontarkan lelucon lucu. Karena semua orang berbicara bersamaan, kadang-kadang saya tidak tahu siapa yang sedang mengatakan apa. Namun, itu adalah malam yang sangat hangat dan menyenangkan. Saya merasa baik rumah saya yang tenang maupun rumah Ken yang ramai masing-masing memiliki kelebihannya.',
      },
    ],
    questions: [
      {
        questionJp: 'けんさんの家族は何人ですか。',
        questionId: 'Berapa orang jumlah anggota keluarga Ken?',
        options: ['三人です。', '四人です。', '五人です。', '六人です。'],
        optionsId: ['Tiga orang.', 'Empat orang.', 'Lima orang.', 'Enam orang.'],
        answerIdx: 3,
        exp: 'Pada paragraf kedua tertulis 「一番仲のいい友達のけんさんの家族は六人です」(Keluarga sahabat saya Ken berjumlah enam orang).',
      },
      {
        questionJp: 'けんさんは自分の家について、どんなことが大変だと言っていますか。',
        questionId: 'Hal apa yang menurut Ken merepotkan di rumahnya sendiri?',
        options: [
          '家が広すぎてそうじが大変なことです。',
          '晩ごはんの料理が少ないことです。',
          '朝、トイレとお風呂がこむことです。',
          '夜、静かすぎてさびしいことです。',
        ],
        optionsId: [
          'Rumahnya terlalu luas sehingga sulit dibersihkan.',
          'Makanan untuk makan malam sedikit.',
          'Pagi hari toilet dan kamar mandi antre.',
          'Malam hari terlalu sepi sehingga kesepian.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua Ken berkata 「朝、トイレとお風呂がこんで大変だよ」(Pagi-pagi toilet dan kamar mandinya antre, repot sekali).',
      },
      {
        questionJp: '「私」は自分の家とけんさんの家について、どう思いましたか。',
        questionId: 'Apa pendapat "saya" tentang rumahnya sendiri dan rumah Ken?',
        options: [
          'どちらもそれぞれいいところがあると思いました。',
          '自分の家よりけんさんの家のほうがずっと悪いと思いました。',
          '大きい家族はうるさくていやだと思いました。',
          '小さい家族のほうがいつも楽しいと思いました。',
        ],
        optionsId: [
          'Keduanya masing-masing memiliki kelebihannya.',
          'Rumah Ken jauh lebih buruk daripada rumahnya sendiri.',
          'Keluarga besar itu berisik dan tidak menyenangkan.',
          'Keluarga kecil selalu lebih menyenangkan.',
        ],
        answerIdx: 0,
        exp: 'Pada kalimat terakhir paragraf ketiga tertulis 「静かな私の家も、にぎやかなけんさんの家も、それぞれいいところがあると思いました」(Baik rumah saya yang tenang maupun rumah Ken yang ramai masing-masing memiliki kelebihannya).',
      },
    ],
  },
  {
    title: 'Belajar Kanji Setelah Kelas Bersama Guru',
    titleJp: '授業のあとで先生と漢字の勉強',
    level: 'medium',
    paragraphs: [
      {
        jp: '日本語学校のやまもと先生は、学生たちにとても人気があります。やまもと先生は前に三年間、ジャカルタで日本語を教えていたことがあります。だから、インドネシアの食べ物や文化をよく知っています。授業のときも、いつも笑顔でわかりやすい言葉を使って説明してくれます。私はやまもと先生の授業が一番好きです。',
        id: 'Ibu Yamamoto, guru di sekolah bahasa Jepang, sangat disukai oleh para siswa. Sebelumnya Ibu Yamamoto pernah mengajar bahasa Jepang di Jakarta selama tiga tahun. Karena itu, beliau sangat mengenal makanan dan budaya Indonesia. Saat pelajaran pun, beliau selalu tersenyum dan menjelaskan menggunakan kata-kata yang mudah dipahami. Saya paling menyukai pelajaran Ibu Yamamoto.',
      },
      {
        jp: 'きのうの授業では、新しい漢字を十個勉強しました。でも、私には少しむずかしくて、読み方も書き方もよくわかりませんでした。授業が終わったあと、私は少しこまって教室にのこっていました。すると、やまもと先生が私の席に来て、「わからないところがありますか。いっしょに練習しましょう。」と言ってくださいました。先生は二十分間、簡単な例文をたくさん書いてゆっくり教えてくれました。',
        id: 'Pada pelajaran kemarin, kami mempelajari sepuluh huruf kanji baru. Namun, bagi saya agak sulit sehingga saya tidak begitu paham cara baca maupun cara menulisnya. Setelah kelas selesai, saya masih tinggal di ruang kelas dengan agak bingung. Lalu Ibu Yamamoto datang ke kursi saya dan berkata, "Apakah ada bagian yang belum paham? Ayo kita berlatih bersama." Selama dua puluh menit beliau menulis banyak contoh kalimat sederhana dan mengajari saya pelan-pelan.',
      },
      {
        jp: 'おかげで、私は十個の漢字を全部覚えることができました。帰る前に、私はかばんからインドネシアの紅茶を出して、「先生、ありがとうございました。どうぞ。」とわたしました。やまもと先生は「まあ、ジャカルタでよく飲んだ紅茶ですね。うれしいです。」と言ってよろこびました。あしたの漢字のテストでは、いい点を取りたいです。先生に「よくできましたね。」と言われるように、今夜も復習します。',
        id: 'Berkat itu, saya berhasil menghafal kesepuluh kanji tersebut semuanya. Sebelum pulang, saya mengeluarkan teh hitam Indonesia dari tas dan memberikannya sambil berkata, "Ibu guru, terima kasih banyak. Silakan." Ibu Yamamoto senang dan berkata, "Wah, ini teh yang sering saya minum di Jakarta. Senang sekali." Pada tes kanji besok, saya ingin mendapat nilai bagus. Agar dipuji "Bagus sekali ya" oleh guru, malam ini saya akan mengulang pelajaran lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'やまもと先生は前にどこで日本語を教えていましたか。',
        questionId: 'Di mana Ibu Yamamoto pernah mengajar bahasa Jepang sebelumnya?',
        options: ['大阪です。', 'ジャカルタです。', 'バンコクです。', 'ソウルです。'],
        optionsId: ['Osaka.', 'Jakarta.', 'Bangkok.', 'Seoul.'],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「やまもと先生は前に三年間、ジャカルタで日本語を教えていたことがあります」(Sebelumnya Ibu Yamamoto pernah mengajar bahasa Jepang di Jakarta selama tiga tahun).',
      },
      {
        questionJp: 'きのう、やまもと先生は授業のあとで何をしましたか。',
        questionId: 'Kemarin, apa yang dilakukan Ibu Yamamoto setelah pelajaran?',
        options: [
          'すぐ家へ帰りました。',
          'カフェで紅茶を飲みました。',
          '学生と写真を撮りに行きました。',
          '二十分間、漢字をゆっくり教えてくれました。',
        ],
        optionsId: [
          'Langsung pulang ke rumah.',
          'Minum teh di kafe.',
          'Pergi berfoto bersama siswa.',
          'Mengajari kanji pelan-pelan selama dua puluh menit.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua disebutkan 「先生は二十分間、簡単な例文をたくさん書いてゆっくり教えてくれました」(Selama dua puluh menit beliau menulis banyak contoh kalimat sederhana dan mengajari pelan-pelan).',
      },
      {
        questionJp: '「私」はお礼に先生に何をあげましたか。',
        questionId: 'Apa yang diberikan "saya" kepada guru sebagai ucapan terima kasih?',
        options: [
          '漢字のノートです。',
          '日本の緑茶です。',
          'インドネシアの紅茶です。',
          '甘いケーキです。',
        ],
        optionsId: [
          'Buku catatan kanji.',
          'Teh hijau Jepang.',
          'Teh hitam Indonesia.',
          'Kue manis.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「かばんからインドネシアの紅茶を出して...とわたしました」(saya mengeluarkan teh hitam Indonesia dari tas dan memberikannya).',
      },
    ],
  },
  {
    title: 'Makan Siang Rabu Bersama Rekan Kerja',
    titleJp: '水曜日の会社の昼ごはん',
    level: 'medium',
    paragraphs: [
      {
        jp: '私はふだん、家から作ったお弁当を会社へ持って行きます。自分の机で食べると、お金があまりかからないし、時間もみじかくて便利です。食べ終わったあと、三十分くらい休んだりニュースを読んだりすることができます。でも、毎週水曜日だけは、お弁当を作りません。水曜日は同じ部署の同僚三人と外で昼ごはんを食べるからです。',
        id: 'Biasanya saya membawa bekal buatan sendiri dari rumah ke kantor. Jika makan di meja sendiri, tidak mengeluarkan banyak uang dan waktunya juga singkat sehingga praktis. Setelah selesai makan, saya bisa beristirahat atau membaca berita sekitar tiga puluh menit. Namun, khusus setiap hari Rabu, saya tidak membuat bekal. Itu karena pada hari Rabu saya makan siang di luar bersama tiga rekan kerja dari divisi yang sama.',
      },
      {
        jp: '先週の水曜日は、会社の近くに新しくできたそば屋へ行きました。店の中はきれいで、昼の十二時半には会社員でいっぱいでした。私は冷たいそばとてんぷらのセットをたのみました。同僚のすずきさんはあたたかいそばを、やまださんはカレーうどんを食べました。お弁当より少し高かったですが、作りたてでとてもおいしかったです。',
        id: 'Rabu minggu lalu, kami pergi ke kedai soba baru di dekat kantor. Bagian dalam kedainya bersih, dan pada pukul setengah satu siang sudah penuh dengan karyawan kantor. Saya memesan paket soba dingin dan tempura. Rekan kerja saya Suzuki makan soba hangat, sedangkan Yamada makan udon kari. Meskipun sedikit lebih mahal daripada bekal, rasanya sangat enak karena baru dibuat.',
      },
      {
        jp: '食事をしながら、私たちは仕事の話ではなく、週末の予定や趣味の話をしました。やまださんは山登りが好きで、次の日曜日に富士山が見える山へ行くそうです。すずきさんは最近ギターを始めて、毎日夜に練習していると言いました。ふだんオフィスではあまり話さない同僚とも、水曜日の昼ごはんで仲よくなれました。次の水曜日は、駅の向こうにあるイタリア料理の店へ行く予定です。',
        id: 'Sambil makan, kami tidak membicarakan pekerjaan, melainkan rencana akhir pekan dan hobi. Yamada suka mendaki gunung dan katanya Minggu depan akan pergi ke gunung yang bisa melihat Gunung Fuji. Suzuki berkata baru-baru ini mulai bermain gitar dan berlatih setiap malam. Dengan rekan kerja yang biasanya jarang diajak bicara di kantor pun, saya bisa menjadi akrab berkat makan siang hari Rabu. Rabu depan, kami berencana pergi ke restoran masakan Italia di seberang stasiun.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はふだん、どこで昼ごはんを食べますか。',
        questionId: 'Biasanya di mana "saya" makan siang?',
        options: [
          '自分の机でお弁当を食べます。',
          '毎日そば屋で食べます。',
          '駅の近くのカフェで食べます。',
          '会社の前の公園で食べます。',
        ],
        optionsId: [
          'Makan bekal di meja sendiri.',
          'Makan di kedai soba setiap hari.',
          'Makan di kafe dekat stasiun.',
          'Makan di taman depan kantor.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama tertulis 「私はふだん、家から作ったお弁当を会社へ持って行きます。自分の机で食べると...」(Biasanya saya membawa bekal dari rumah dan makan di meja sendiri).',
      },
      {
        questionJp: '先週の水曜日、「私」はそば屋で何を食べましたか。',
        questionId: 'Rabu minggu lalu, apa yang dimakan "saya" di kedai soba?',
        options: [
          'あたたかいそばです。',
          'カレーうどんです。',
          '冷たいそばとてんぷらのセットです。',
          'イタリア料理です。',
        ],
        optionsId: [
          'Soba hangat.',
          'Udon kari.',
          'Paket soba dingin dan tempura.',
          'Masakan Italia.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua disebutkan 「私は冷たいそばとてんぷらのセットをたのみました」(Saya memesan paket soba dingin dan tempura).',
      },
      {
        questionJp: 'すずきさんの最近の趣味は何ですか。',
        questionId: 'Apa hobi Suzuki akhir-akhir ini?',
        options: ['山登りです。', 'ギターです。', '料理です。', '写真です。'],
        optionsId: ['Mendaki gunung.', 'Gitar.', 'Memasak.', 'Fotografi.'],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga tertulis 「すずきさんは最近ギターを始めて、毎日夜に練習していると言いました」(Suzuki berkata baru-baru ini mulai bermain gitar dan berlatih setiap malam).',
      },
    ],
  },
  {
    title: 'Mencari Alamat Hotel Bersama Wisatawan',
    titleJp: '旅行者といっしょにホテルをさがす',
    level: 'medium',
    paragraphs: [
      {
        jp: '日曜日の朝、私は本を借りに図書館へ歩いていました。すると、大きいスーツケースを持ったおじいさんが私に声をかけました。「すみません、さくらホテルはどこですか。」とたずねました。そのおじいさんは遠くの県から初めてこの町へ旅行に来たそうです。そして、ホテルの住所と電話番号が書いてある小さいメモを見せてくれました。',
        id: 'Pada hari Minggu pagi, saya sedang berjalan kaki menuju perpustakaan untuk meminjam buku. Tiba-tiba seorang kakek yang membawa koper besar menyapa saya. Ia bertanya, "Permisi, di mana Hotel Sakura?" Katanya kakek itu baru pertama kali berwisata ke kota ini dari prefektur yang jauh. Lalu ia menunjukkan catatan kecil bertuliskan alamat dan nomor telepon hotel tersebut.',
      },
      {
        jp: '私はメモの住所を見ましたが、そのホテルの正確な場所がわかりませんでした。近くに交番もなかったので、私は自分のスマートフォンでメモの番号に電話をかけました。ホテルの人がすぐ出て、ていねいに道を教えてくれました。「大きい銀行の角を右に曲がって、まっすぐ三分歩くと左側にあります。」と言いました。その銀行は図書館の近くだったので、私はすぐ場所がわかりました。',
        id: 'Saya melihat alamat di catatan itu, tetapi tidak tahu lokasi persis hotel tersebut. Karena di dekat situ juga tidak ada pos polisi, saya menelepon nomor di catatan itu dengan ponsel pintar saya. Pegawai hotel segera menjawab dan memberi tahu jalan dengan sopan. Ia berkata, "Belok kanan di sudut bank besar, lalu jalan lurus tiga menit, ada di sebelah kiri." Karena bank itu dekat dengan perpustakaan, saya langsung tahu tempatnya.',
      },
      {
        jp: 'おじいさんのスーツケースは重そうだったので、私が持ってホテルまでいっしょに歩きました。歩きながら、おじいさんは「きょうは孫の結婚式のためにこの町へ来たんですよ。」とうれしそうに話しました。十分くらい歩いて、無事にさくらホテルに着きました。おじいさんは「本当に助かりました。どうもありがとう。」と何度も頭を下げました。人を手伝うことができて、とても気持ちのいい朝になりました。',
        id: 'Karena koper kakek tampak berat, saya membawakannya dan berjalan bersama sampai ke hotel. Sambil berjalan, kakek bercerita dengan gembira, "Hari ini saya datang ke kota ini untuk upacara pernikahan cucu saya." Setelah berjalan sekitar sepuluh menit, kami tiba dengan selamat di Hotel Sakura. Kakek menundukkan kepala berkali-kali sambil berkata, "Sungguh sangat terbantu. Terima kasih banyak." Karena bisa membantu orang lain, pagi itu terasa sangat menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: '「私」は日曜日の朝、どこへ行くところでしたか。',
        questionId: 'Ke mana "saya" hendak pergi pada hari Minggu pagi?',
        options: ['駅です。', '銀行です。', 'ホテルです。', '図書館です。'],
        optionsId: ['Stasiun.', 'Bank.', 'Hotel.', 'Perpustakaan.'],
        answerIdx: 3,
        exp: 'Pada kalimat pertama paragraf pertama tertulis 「日曜日の朝、私は本を借りに図書館へ歩いていました」(Pada hari Minggu pagi, saya sedang berjalan kaki ke perpustakaan untuk meminjam buku).',
      },
      {
        questionJp: '「私」はどうやってホテルの場所を調べましたか。',
        questionId: 'Bagaimana cara "saya" mencari tahu lokasi hotel?',
        options: [
          'スマートフォンでホテルに電話をかけました。',
          '交番の警察官に聞きました。',
          '銀行の人にたずねました。',
          '図書館で地図を借りました。',
        ],
        optionsId: [
          'Menelepon hotel menggunakan ponsel pintar.',
          'Bertanya kepada polisi di pos polisi.',
          'Bertanya kepada pegawai bank.',
          'Meminjam peta di perpustakaan.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua disebutkan 「自分のスマートフォンでメモの番号に電話をかけました」(saya menelepon nomor di catatan itu dengan ponsel pintar saya).',
      },
      {
        questionJp: 'おじいさんはどうしてこの町へ来ましたか。',
        questionId: 'Mengapa kakek datang ke kota ini?',
        options: [
          '病院へ行くためです。',
          '友達と会うためです。',
          '孫の結婚式のためです。',
          '会社の仕事のためです。',
        ],
        optionsId: [
          'Untuk pergi ke rumah sakit.',
          'Untuk bertemu teman.',
          'Untuk upacara pernikahan cucunya.',
          'Untuk urusan pekerjaan kantor.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga kakek berkata 「きょうは孫の結婚式のためにこの町へ来たんですよ」(Hari ini saya datang ke kota ini untuk upacara pernikahan cucu saya).',
      },
    ],
  },
  {
    title: 'Oleh-Oleh Perjalanan Dinas dari Kakak',
    titleJp: '姉の出張のおみやげ',
    level: 'medium',
    paragraphs: [
      {
        jp: '私の姉のまりは、京都の旅行会社で働く会社員です。仕事でいろいろな町へ行くことが多くて、月に二回くらい出張があります。今週の火曜日から木曜日まで、姉は仕事で沖縄へ行っていました。そして、きのうの夜、久しぶりに両親の家へ遊びに来ました。姉が来ると家の中が急ににぎやかになるので、みんな大よろこびでした。',
        id: 'Kakak perempuan saya, Mari, adalah karyawan yang bekerja di perusahaan perjalanan di Kyoto. Ia sering pergi ke berbagai kota untuk bekerja, dan sekitar dua kali sebulan melakukan perjalanan dinas. Dari Selasa sampai Kamis minggu ini, kakak pergi ke Okinawa untuk urusan kerja. Lalu tadi malam, setelah sekian lama ia datang berkunjung ke rumah orang tua. Karena rumah mendadak menjadi ramai saat kakak datang, semua orang sangat gembira.',
      },
      {
        jp: '姉は大きい袋から、家族みんなへのおみやげを出してくれました。父には青い涼しそうなシャツ、母には香りのいいお茶をあげました。私には沖縄の甘いお菓子を一箱くれました。父はすぐシャツを着てみて、「サイズもちょうどいいよ。ありがとう。」と言いました。私もお菓子を一つ食べてみましたが、甘すぎなくてとてもおいしかったです。',
        id: 'Kakak mengeluarkan oleh-oleh untuk seluruh keluarga dari kantong besar. Kepada ayah ia memberikan kemeja biru yang tampak sejuk, dan kepada ibu ia memberikan teh yang harum. Untuk saya ia memberikan sekotak kue manis khas Okinawa. Ayah langsung mencoba memakai kemeja itu dan berkata, "Ukurannya juga pas sekali. Terima kasih." Saya juga mencoba makan satu kuenya, tidak terlalu manis dan sangat enak.',
      },
      {
        jp: '晩ごはんのあとで、姉は沖縄と京都の天気のちがいについて話しました。京都はまだ少し寒いのに、沖縄は昼間あたたかくて、半そでの人も多かったそうです。姉は「仕事はいそがしかったけれど、最終日にきれいな海が見られてよかったよ。」と写真を見せてくれました。私も姉の話を聞いて、いつか沖縄へ旅行したくなりました。来月もまた両親の家へ来てほしいです。',
        id: 'Setelah makan malam, kakak bercerita tentang perbedaan cuaca antara Okinawa dan Kyoto. Katanya, padahal Kyoto masih agak dingin, tetapi di Okinawa siang hari hangat dan banyak orang memakai baju lengan pendek. Kakak menunjukkan foto sambil berkata, "Pekerjaannya sibuk, tetapi senang sekali di hari terakhir bisa melihat laut yang indah." Mendengar cerita kakak, saya pun jadi ingin berwisata ke Okinawa suatu hari nanti. Saya berharap bulan depan ia datang lagi ke rumah orang tua.',
      },
    ],
    questions: [
      {
        questionJp: 'お姉さんはどんな会社で働いていますか。',
        questionId: 'Di perusahaan seperti apa kakak perempuan bekerja?',
        options: [
          '食品会社です。',
          '京都の旅行会社です。',
          '沖縄のホテルです。',
          '東京の銀行です。',
        ],
        optionsId: [
          'Perusahaan makanan.',
          'Perusahaan perjalanan di Kyoto.',
          'Hotel di Okinawa.',
          'Bank di Tokyo.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「私の姉のまりは、京都の旅行会社で働く会社員です」(Kakak perempuan saya Mari adalah karyawan yang bekerja di perusahaan perjalanan di Kyoto).',
      },
      {
        questionJp: 'お姉さんはお母さんに何をおみやげにあげましたか。',
        questionId: 'Apa oleh-oleh yang diberikan kakak kepada ibu?',
        options: [
          '青いシャツです。',
          '甘いお菓子です。',
          '海の写真です。',
          '香りのいいお茶です。',
        ],
        optionsId: [
          'Kemeja biru.',
          'Kue manis.',
          'Foto laut.',
          'Teh yang harum.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua disebutkan 「父には青い涼しそうなシャツ、母には香りのいいお茶をあげました」(Kepada ayah kemeja biru, kepada ibu teh yang harum).',
      },
      {
        questionJp: 'お姉さんの話によると、沖縄の天気はどうでしたか。',
        questionId: 'Menurut cerita kakak, bagaimana cuaca di Okinawa?',
        options: [
          '京都よりあたたかくて、半そでの人も多かったです。',
          '京都より寒くて、雪がふっていました。',
          '毎日強い雨がふっていて大変でした。',
          '京都とまったく同じくらいの気温でした。',
        ],
        optionsId: [
          'Lebih hangat daripada Kyoto dan banyak orang berbaju lengan pendek.',
          'Lebih dingin daripada Kyoto dan turun salju.',
          'Setiap hari hujan deras sehingga merepotkan.',
          'Suhunya persis sama dengan Kyoto.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis 「京都はまだ少し寒いのに、沖縄は昼間あたたかくて、半そでの人も多かったそうです」(Padahal Kyoto masih agak dingin, di Okinawa siang hari hangat dan banyak orang berbaju lengan pendek).',
      },
    ],
  },
];
