import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_1_A: QuizReadingRaw[] = [
  {
    title: 'Perkenalan di Kelas Bahasa Jepang',
    titleJp: '日本語クラスでの自己紹介',
    level: 'easy',
    paragraphs: [
      {
        jp: 'きょうは日本語学校の初めての日です。私は少しきんちょうしました。教室には十人の学生がいます。みんなの前で名前と国を言いました。私は「はじめまして、アリです。インドネシアから来ました。」と言いました。',
        id: 'Hari ini adalah hari pertama sekolah bahasa Jepang. Saya merasa sedikit gugup. Di dalam ruang kelas ada sepuluh orang siswa. Saya menyebutkan nama dan negara di depan semua orang. Saya berkata, "Perkenalkan, saya Ari. Saya berasal dari Indonesia."',
      },
      {
        jp: '私のとなりの席にけんじさんがすわっています。けんじさんは二十歳で、日本人の大学生です。けんじさんはとても親切で、私にペンをかしてくれました。休み時間に二人でコーヒーを飲みました。サッカーと音楽の話をして、すぐ仲よくなりました。',
        id: 'Di kursi sebelah saya ada Kenji yang duduk. Kenji berumur dua puluh tahun dan seorang mahasiswa Jepang. Kenji sangat ramah dan meminjamkan pulpen kepada saya. Pada waktu istirahat, kami berdua minum kopi. Kami berbicara tentang sepak bola dan musik, lalu segera menjadi akrab.',
      },
      {
        jp: '授業のあとで、みんなといっしょに写真を撮りました。先生は「これからも楽しく勉強しましょう。」と言いました。けんじさんと駅の近くまで歩きました。新しい友達ができて、とてもうれしいです。あしたの授業も楽しみです。',
        id: 'Setelah pelajaran selesai, saya berfoto bersama semua orang. Guru berkata, "Mari kita belajar dengan gembira mulai sekarang." Saya berjalan bersama Kenji sampai dekat stasiun. Saya sangat senang karena mendapat teman baru. Pelajaran besok juga saya nantikan.',
      },
    ],
    questions: [
      {
        questionJp: '教室に学生は何人いますか。',
        questionId: 'Ada berapa orang siswa di dalam ruang kelas?',
        options: ['十人います。', '五人います。', '十二人います。', '二十人います。'],
        optionsId: [
          'Ada sepuluh orang.',
          'Ada lima orang.',
          'Ada dua belas orang.',
          'Ada dua puluh orang.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama disebutkan 「教室には十人の学生がいます」(Di dalam ruang kelas ada sepuluh orang siswa).',
      },
      {
        questionJp: 'けんじさんはアリさんに何をかしてくれましたか。',
        questionId: 'Apa yang dipinjamkan Kenji kepada Ari?',
        options: ['ノート', '辞書', 'ペン', 'かさ'],
        optionsId: ['Buku catatan', 'Kamus', 'Pulpen', 'Payung'],
        answerIdx: 2,
        exp: 'Pada paragraf kedua tertulis 「私にペンをかしてくれました」(meminjamkan pulpen kepada saya).',
      },
      {
        questionJp: 'アリさんとけんじさんは休み時間に何をしましたか。',
        questionId: 'Apa yang dilakukan Ari dan Kenji pada waktu istirahat?',
        options: [
          '図書館へ行きました。',
          'コーヒーを飲んで話しました。',
          'サッカーをしました。',
          '昼ごはんを作りました。',
        ],
        optionsId: [
          'Pergi ke perpustakaan.',
          'Minum kopi dan mengobrol.',
          'Bermain sepak bola.',
          'Membuat makan siang.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua dijelaskan bahwa saat istirahat mereka minum kopi dan mengobrol tentang sepak bola serta musik.',
      },
    ],
  },
  {
    title: 'Keluarga Inti Saya di Bandung',
    titleJp: 'バンドンにいる私の家族',
    level: 'easy',
    paragraphs: [
      {
        jp: '私の家族は四人です。父と母と妹と私です。私たちはバンドンの静かな町に住んでいます。家はあまり大きくないですが、小さい庭があります。庭には赤い花がたくさんさいています。',
        id: 'Keluarga saya terdiri dari empat orang. Ada ayah, ibu, adik perempuan, dan saya. Kami tinggal di kota yang tenang di Bandung. Rumah kami tidak terlalu besar, tetapi ada taman kecil. Di taman ada banyak bunga merah yang mekar.',
      },
      {
        jp: '父は会社員で、毎日電車で会社へ行きます。母は小学校の先生です。母は料理がとても上手で、毎朝おいしい朝ごはんを作ります。妹は高校生で、絵をかくのが好きです。私は大学生で、毎日日本語を勉強しています。',
        id: 'Ayah adalah karyawan perusahaan dan setiap hari pergi ke kantor naik kereta. Ibu adalah guru sekolah dasar. Ibu sangat pandai memasak dan setiap pagi membuat sarapan yang enak. Adik perempuan saya siswi SMA dan suka menggambar. Saya mahasiswa dan setiap hari belajar bahasa Jepang.',
      },
      {
        jp: '日曜日の夜は家族みんなで晩ごはんを食べます。父が好きな魚料理と母のスープを食べます。食事のあとで、いっしょにテレビを見たり、話したりします。ときどき妹とトランプをして遊びます。私はにぎやかな家族が大好きです。',
        id: 'Pada Minggu malam, seluruh keluarga makan malam bersama. Kami makan masakan ikan kesukaan ayah dan sup buatan ibu. Setelah makan, kami menonton TV dan mengobrol bersama. Kadang-kadang saya bermain kartu bersama adik perempuan. Saya sangat menyayangi keluarga saya yang ramai ini.',
      },
    ],
    questions: [
      {
        questionJp: '「私」の家族は何人ですか。',
        questionId: 'Berapa jumlah anggota keluarga "saya"?',
        options: ['三人です。', '五人です。', '二人です。', '四人です。'],
        optionsId: [
          'Tiga orang.',
          'Lima orang.',
          'Dua orang.',
          'Empat orang.',
        ],
        answerIdx: 3,
        exp: 'Kalimat pertama menyebutkan 「私の家族は四人です」(Keluarga saya terdiri dari empat orang).',
      },
      {
        questionJp: 'お母さんの仕事は何ですか。',
        questionId: 'Apa pekerjaan ibu?',
        options: [
          '小学校の先生です。',
          '会社員です。',
          '医者です。',
          '店の店員です。',
        ],
        optionsId: [
          'Guru sekolah dasar.',
          'Karyawan perusahaan.',
          'Dokter.',
          'Pegawai toko.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua tertulis 「母は小学校の先生です」(Ibu adalah guru sekolah dasar).',
      },
      {
        questionJp: '妹さんは何がすきですか。',
        questionId: 'Apa yang disukai adik perempuan?',
        options: [
          '料理を作ること',
          '日本語の勉強',
          '絵をかくこと',
          '花を買うこと',
        ],
        optionsId: [
          'Memasak makanan',
          'Belajar bahasa Jepang',
          'Menggambar',
          'Membeli bunga',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan 「妹は高校生で、絵をかくのが好きです」(Adik perempuan siswi SMA dan suka menggambar).',
      },
    ],
  },
  {
    title: 'Hadiah Ulang Tahun dari Kakak Perempuan',
    titleJp: '姉からのたんじょうびプレゼント',
    level: 'easy',
    paragraphs: [
      {
        jp: 'きのうは私のたんじょうびでした。私は二十一歳になりました。朝、姉から「おたんじょうびおめでとう。」というメッセージが来ました。姉は東京のデパートで働いています。少し遠くに住んでいるので、あまり会えません。',
        id: 'Kemarin adalah hari ulang tahun saya. Saya berumur dua puluh satu tahun. Pagi hari, datang pesan dari kakak perempuan yang berbunyi, "Selamat ulang tahun." Kakak perempuan bekerja di pusat perbelanjaan di Tokyo. Karena tinggal agak jauh, kami tidak bisa sering bertemu.',
      },
      {
        jp: '夕方、家に大きい箱が届きました。姉が送ってくれたプレゼントです。箱を開けると、きれいな青い腕時計が入っていました。手紙もいっしょに入っていました。私はずっと腕時計がほしかったので、とてもおどろきました。',
        id: 'Sore hari, sebuah kotak besar tiba di rumah. Itu adalah hadiah yang dikirimkan kakak perempuan. Saat saya membuka kotak, di dalamnya ada jam tangan biru yang bagus. Di dalamnya juga ada sepucuk surat. Karena saya sudah lama menginginkan jam tangan, saya sangat terkejut.',
      },
      {
        jp: 'すぐ姉に電話をして、「ありがとう。」と言いました。姉は「毎日使ってね。」と言って笑いました。夜、私はケーキを買って、一人で小さくお祝いしました。来月の休みに、私は姉におかしを買ってあげるつもりです。大切な腕時計を毎日つけます。',
        id: 'Saya segera menelepon kakak perempuan dan berkata, "Terima kasih." Kakak tertawa sambil berkata, "Pakai setiap hari ya." Malam harinya, saya membeli kue dan merayakan secara sederhana sendirian. Pada libur bulan depan, saya berencana membelikan camilan untuk kakak. Saya akan memakai jam tangan berharga ini setiap hari.',
      },
    ],
    questions: [
      {
        questionJp: 'お姉さんはどこで働いていますか。',
        questionId: 'Di mana kakak perempuan bekerja?',
        options: [
          '学校の図書館',
          '東京のデパート',
          '駅のそばの病院',
          '小さいパン屋',
        ],
        optionsId: [
          'Perpustakaan sekolah',
          'Pusat perbelanjaan di Tokyo',
          'Rumah sakit dekat stasiun',
          'Toko roti kecil',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyatakan 「姉は東京のデパートで働いています」(Kakak perempuan bekerja di pusat perbelanjaan di Tokyo).',
      },
      {
        questionJp: '箱の中に何が入っていましたか。',
        questionId: 'Apa yang ada di dalam kotak?',
        options: [
          'ケーキと花',
          '青いぼうしと本',
          'おかしと写真',
          '青い腕時計と手紙',
        ],
        optionsId: [
          'Kue dan bunga',
          'Topi biru dan buku',
          'Camilan dan foto',
          'Jam tangan biru dan surat',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menjelaskan di dalam kotak terdapat jam tangan biru yang bagus (きれいな青い腕時計) dan surat (手紙).',
      },
      {
        questionJp: '「私」は来月の休みに何をしますか。',
        questionId: 'Apa yang akan dilakukan "saya" pada libur bulan depan?',
        options: [
          '姉におかしを買ってあげます。',
          '姉に腕時計をあげます。',
          '東京へ引っ越します。',
          '家族と旅行します。',
        ],
        optionsId: [
          'Membelikan camilan untuk kakak.',
          'Memberi jam tangan kepada kakak.',
          'Pindah ke Tokyo.',
          'Berwisata bersama keluarga.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan 「来月の休みに、私は姉におかしを買ってあげるつもりです」(Pada libur bulan depan, saya berencana membelikan camilan untuk kakak).',
      },
    ],
  },
  {
    title: 'Teman Sekamar di Asrama Universitas',
    titleJp: '大学のりょうのルームメイト',
    level: 'easy',
    paragraphs: [
      {
        jp: '私は四月から大学のりょうに住んでいます。私のルームメイトはたなかさんです。たなかさんは大阪から来ました。とても明るくて、いつも元気にあいさつをします。部屋にはベッドが二つと、つくえが二つあります。',
        id: 'Saya tinggal di asrama universitas sejak bulan April. Teman sekamar saya adalah Tanaka. Tanaka berasal dari Osaka. Dia sangat ceria dan selalu menyapa dengan bersemangat. Di dalam kamar ada dua tempat tidur dan dua meja belajar.',
      },
      {
        jp: '平日の朝、たなかさんは六時半に起きます。私は七時に起きます。たなかさんはよく朝ごはんのパンを私にくれます。私たちは八時にいっしょにりょうを出て、大学へ歩きます。大学まで十分ぐらいかかります。',
        id: 'Pada pagi hari kerja, Tanaka bangun pukul setengah tujuh. Saya bangun pukul tujuh. Tanaka sering memberi saya roti untuk sarapan. Kami keluar asrama bersama pukul delapan lalu berjalan kaki ke universitas. Sampai ke universitas memakan waktu sekitar sepuluh menit.',
      },
      {
        jp: '夜はおたがいに静かに勉強します。ときどき私はたなかさんに英語を教えます。たなかさんは私に漢字の書き方を教えてくれます。先週の土曜日、二人でたこやきを作って食べました。たなかさんといっしょの生活はとても楽しいです。',
        id: 'Pada malam hari kami saling belajar dengan tenang. Kadang-kadang saya mengajari Tanaka bahasa Inggris. Tanaka mengajari saya cara menulis kanji. Sabtu minggu lalu, kami berdua membuat dan makan takoyaki. Kehidupan bersama Tanaka sangat menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'たなかさんはどこから来ましたか。',
        questionId: 'Dari mana Tanaka berasal?',
        options: ['東京', '京都', '大阪', '北海道'],
        optionsId: ['Tokyo', 'Kyoto', 'Osaka', 'Hokkaido'],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「たなかさんは大阪から来ました」(Tanaka berasal dari Osaka).',
      },
      {
        questionJp: 'りょうから大学まで歩いてどのぐらいかかりますか。',
        questionId: 'Berapa lama waktu berjalan kaki dari asrama ke universitas?',
        options: ['五分ぐらい', '十分ぐらい', '二十分ぐらい', '三十分ぐらい'],
        optionsId: [
          'Sekitar 5 menit',
          'Sekitar 10 menit',
          'Sekitar 20 menit',
          'Sekitar 30 menit',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyatakan 「大学まで十分ぐらいかかります」(Sampai ke universitas memakan waktu sekitar sepuluh menit).',
      },
      {
        questionJp: 'たなかさんは「私」に何を教えてくれますか。',
        questionId: 'Apa yang diajarkan Tanaka kepada "saya"?',
        options: [
          '英語の読み方',
          '料理の作り方',
          '歌の歌い方',
          '漢字の書き方',
        ],
        optionsId: [
          'Cara membaca bahasa Inggris',
          'Cara memasak',
          'Cara menyanyi',
          'Cara menulis kanji',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga tertulis 「たなかさんは私に漢字の書き方を教えてくれます」(Tanaka mengajari saya cara menulis kanji).',
      },
    ],
  },
  {
    title: 'Rekan Kerja Baru di Kantor',
    titleJp: '会社の新しい仲間',
    level: 'easy',
    paragraphs: [
      {
        jp: 'きょう、私の会社に新しい人が入りました。名前はリナさんです。リナさんは二十四歳で、前にレストランで働いていました。少しはずかしそうでしたが、ていねいにあいさつをしました。私のとなりのつくえがリナさんの席になりました。',
        id: 'Hari ini, ada orang baru yang masuk ke perusahaan saya. Namanya Rina. Rina berumur dua puluh empat tahun dan sebelumnya bekerja di restoran. Dia terlihat sedikit malu-malu, tetapi menyapa dengan sopan. Meja di sebelah saya menjadi tempat duduk Rina.',
      },
      {
        jp: '午前中、私はリナさんに会社の中を案内しました。コピー機の使い方や電話の取り方を教えました。リナさんはいっしょうけんめいメモを取りました。わからないことがあると、すぐ質問してくれます。とてもまじめな人です。',
        id: 'Pada pagi hari, saya mengantar Rina berkeliling di dalam kantor. Saya mengajari cara memakai mesin fotokopi dan cara mengangkat telepon. Rina mencatat dengan sungguh-sungguh. Kalau ada hal yang tidak dipahami, dia langsung bertanya. Dia orang yang sangat tekun.',
      },
      {
        jp: '昼休みに、私たちは会社の食堂で昼ごはんを食べました。私はカレーを食べて、リナさんはラーメンを食べました。リナさんは「きょうはありがとうございました。」と言いました。私も「あしたもいっしょにがんばりましょう。」と言いました。いい仲間ができてうれしいです。',
        id: 'Pada jam istirahat siang, kami makan siang di kantin perusahaan. Saya makan kari dan Rina makan ramen. Rina berkata, "Terima kasih banyak untuk hari ini." Saya juga berkata, "Besok mari kita berusaha bersama lagi." Saya senang mendapat rekan kerja yang baik.',
      },
    ],
    questions: [
      {
        questionJp: 'リナさんは前にどこで働いていましたか。',
        questionId: 'Di mana Rina bekerja sebelumnya?',
        options: ['レストラン', '銀行', 'スーパー', 'ホテル'],
        optionsId: ['Restoran', 'Bank', 'Supermarket', 'Hotel'],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan 「前にレストランで働いていました」(sebelumnya bekerja di restoran).',
      },
      {
        questionJp: '午前中、「私」はリナさんに何を教えましたか。',
        questionId: 'Pada pagi hari, apa yang diajarkan "saya" kepada Rina?',
        options: [
          '車の運転の仕方',
          '料理の作り方',
          'コピー機の使い方と電話の取り方',
          '日本語の書き方',
        ],
        optionsId: [
          'Cara menyetir mobil',
          'Cara memasak',
          'Cara memakai mesin fotokopi dan mengangkat telepon',
          'Cara menulis bahasa Jepang',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyatakan 「コピー機の使い方や電話の取り方を教えました」(Saya mengajari cara memakai mesin fotokopi dan cara mengangkat telepon).',
      },
      {
        questionJp: '昼休みにリナさんは何を食べましたか。',
        questionId: 'Apa yang dimakan Rina pada jam istirahat siang?',
        options: ['カレー', 'ラーメン', 'すし', 'サンドイッチ'],
        optionsId: ['Kari', 'Ramen', 'Sushi', 'Roti lapis'],
        answerIdx: 1,
        exp: 'Paragraf ketiga tertulis 「私はカレーを食べて、リナさんはラーメンを食べました」(Saya makan kari dan Rina makan ramen).',
      },
    ],
  },
  {
    title: 'Paman Saya Seorang Dokter',
    titleJp: '医者のおじ',
    level: 'easy',
    paragraphs: [
      {
        jp: '私のおじは医者です。おじは駅の近くの大きい病院で働いています。おじは四十五歳で、いつもめがねをかけています。とてもやさしいので、子供たちにも人気があります。病院へ行く人はみんなおじが好きです。',
        id: 'Paman saya adalah seorang dokter. Paman bekerja di rumah sakit besar dekat stasiun. Paman berumur empat puluh lima tahun dan selalu memakai kacamata. Karena sangat baik hati, dia juga disukai oleh anak-anak. Semua orang yang pergi ke rumah sakit menyukai paman.',
      },
      {
        jp: 'おじの仕事はとてもいそがしいです。毎日朝六時に起きて、七時半に病院へ行きます。昼ごはんを食べる時間がない日もあります。それでもおじはいつも笑顔で、病気の人を助けます。休みは日曜日だけです。',
        id: 'Pekerjaan paman sangat sibuk. Setiap hari dia bangun pukul enam pagi dan pergi ke rumah sakit pukul setengah delapan. Ada juga hari ketika dia tidak punya waktu untuk makan siang. Meskipun begitu, paman selalu tersenyum dan menolong orang yang sakit. Hari liburnya hanya hari Minggu.',
      },
      {
        jp: '先月、私がかぜをひいたとき、おじが家へ来てくれました。おじはくすりをくれて、「あたたかい物を飲んで、よく寝てください。」と言いました。おかげで私は三日で元気になりました。私も将来おじのような医者になりたいです。毎日しっかり勉強します。',
        id: 'Bulan lalu, ketika saya masuk angin, paman datang ke rumah. Paman memberi obat dan berkata, "Minumlah yang hangat dan tidurlah dengan cukup." Berkat itu saya sembuh dalam tiga hari. Di masa depan saya juga ingin menjadi dokter seperti paman. Saya akan belajar dengan giat setiap hari.',
      },
    ],
    questions: [
      {
        questionJp: 'おじさんの病院はどこにありますか。',
        questionId: 'Di mana letak rumah sakit tempat paman bekerja?',
        options: [
          '公園の中',
          '学校のとなり',
          '海の前',
          '駅の近く',
        ],
        optionsId: [
          'Di dalam taman',
          'Di sebelah sekolah',
          'Di depan laut',
          'Di dekat stasiun',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebutkan 「おじは駅の近くの大きい病院で働いています」(Paman bekerja di rumah sakit besar dekat stasiun).',
      },
      {
        questionJp: 'おじさんの休みは何曜日ですか。',
        questionId: 'Hari apa paman libur?',
        options: ['日曜日', '土曜日', '水曜日', '金曜日'],
        optionsId: ['Hari Minggu', 'Hari Sabtu', 'Hari Rabu', 'Hari Jumat'],
        answerIdx: 0,
        exp: 'Paragraf kedua tertulis 「休みは日曜日だけです」(Hari liburnya hanya hari Minggu).',
      },
      {
        questionJp: '先月、「私」がかぜをひいたとき、おじさんは何をしましたか。',
        questionId: 'Bulan lalu, ketika "saya" masuk angin, apa yang dilakukan paman?',
        options: [
          '電話で話しました。',
          'りんごを送ってくれました。',
          '家へ来て、くすりをくれました。',
          '病院へ連れて行きました。',
        ],
        optionsId: [
          'Berbicara lewat telepon.',
          'Mengirimkan apel.',
          'Datang ke rumah dan memberi obat.',
          'Membawa ke rumah sakit.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyebutkan paman datang ke rumah dan memberi obat (おじが家へ来てくれました。おじはくすりをくれて…).',
      },
    ],
  },
  {
    title: 'Bertemu Polisi Ramah di Pos Polisi',
    titleJp: 'こうばんの親切なけいかん',
    level: 'easy',
    paragraphs: [
      {
        jp: 'きのうの午後、私は友達のさとうさんの家へ遊びに行きました。さとうさんの家へ行くのは初めてでした。駅を出て二十分歩きましたが、道がわからなくなりました。スマートフォンのでんちもなくなって、とてもこまりました。',
        id: 'Kemarin sore, saya pergi bermain ke rumah teman saya, Sato. Ini pertama kalinya saya pergi ke rumah Sato. Saya sudah berjalan dua puluh menit setelah keluar dari stasiun, tetapi saya tidak tahu jalannya. Baterai ponsel pintar saya juga habis sehingga saya sangat kebingungan.',
      },
      {
        jp: 'そのとき、道の角に小さいこうばんが見えました。中に入ると、わかいけいかんが一人いました。私はさとうさんの住所を書いた紙を見せました。けいかんはすぐ地図を見て、ていねいに道を説明してくれました。さらに、わかりやすい小さい地図をかいてくれました。',
        id: 'Saat itu, terlihat sebuah pos polisi kecil di sudut jalan. Ketika masuk ke dalam, ada seorang polisi muda. Saya menunjukkan kertas berisi alamat Sato. Polisi itu segera melihat peta dan menjelaskan jalan dengan sopan. Selain itu, dia menggambar peta kecil yang mudah dipahami.',
      },
      {
        jp: '「この道をまっすぐ行って、二つ目の信号を右にまがってください。」とけいかんは言いました。花屋のとなりがさとうさんの家だと教えてくれました。私はお礼を言って、こうばんを出ました。五分ぐらいでさとうさんの家につきました。親切なけいかんのおかげで、本当に助かりました。',
        id: 'Polisi berkata, "Jalan lurus di jalan ini, lalu belok kanan di lampu lalu lintas kedua." Dia memberi tahu bahwa sebelah toko bunga adalah rumah Sato. Saya mengucapkan terima kasih lalu keluar dari pos polisi. Dalam waktu sekitar lima menit saya tiba di rumah Sato. Berkat polisi yang ramah itu, saya benar-benar terbantu.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうしてこまりましたか。',
        questionId: 'Mengapa "saya" kebingungan?',
        options: [
          'さいふをわすれたから',
          '道がわからなくなって、スマホのでんちもなくなったから',
          '雨がふってきたから',
          '電車に乗りおくれたから',
        ],
        optionsId: [
          'Karena lupa membawa dompet',
          'Karena tidak tahu jalan dan baterai ponsel juga habis',
          'Karena hujan mulai turun',
          'Karena ketinggalan kereta',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menjelaskan bahwa penulis tidak tahu jalan (道がわからなくなりました) dan baterai ponsel habis (でんちもなくなって).',
      },
      {
        questionJp: 'けいかんは何をしてくれましたか。',
        questionId: 'Apa yang dilakukan polisi untuk "saya"?',
        options: [
          '車で送ってくれました。',
          'さとうさんに電話をしてくれました。',
          '飲み物をくれました。',
          '道を説明して、小さい地図をかいてくれました。',
        ],
        optionsId: [
          'Mengantar dengan mobil.',
          'Menelepon Sato.',
          'Memberi minuman.',
          'Menjelaskan jalan dan menggambar peta kecil.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyebutkan polisi menjelaskan jalan dengan sopan dan menggambar peta kecil yang mudah dipahami.',
      },
      {
        questionJp: 'さとうさんの家はどこにありますか。',
        questionId: 'Di mana letak rumah Sato?',
        options: [
          '花屋のとなり',
          '駅のすぐ前',
          'こうばんのうしろ',
          'スーパーの中',
        ],
        optionsId: [
          'Di sebelah toko bunga',
          'Tepat di depan stasiun',
          'Di belakang pos polisi',
          'Di dalam supermarket',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyebutkan 「花屋のとなりがさとうさんの家だと教えてくれました」(Dia memberi tahu bahwa sebelah toko bunga adalah rumah Sato).',
      },
    ],
  },
  {
    title: 'Bertukar Nomor Telepon dan Alamat',
    titleJp: '電話番号と住所のこうかん',
    level: 'easy',
    paragraphs: [
      {
        jp: 'きょうは料理教室の最後の日でした。私は三か月間、毎週木曜日にこの教室へかよいました。ここでゆきさんという友達ができました。ゆきさんは私と同じ年で、カメラが好きです。いつもいっしょに野菜を切ったり、話したりしました。',
        id: 'Hari ini adalah hari terakhir kelas memasak. Selama tiga bulan, saya datang ke kelas ini setiap hari Kamis. Di sini saya mendapat teman bernama Yuki. Yuki seumuran dengan saya dan suka kamera. Kami selalu memotong sayuran dan mengobrol bersama.',
      },
      {
        jp: '教室が終わったあと、ゆきさんが「また会いたいですね。」と言いました。それで、私たちは電話番号をこうかんしました。私は小さいノートに自分の名前と電話番号を書きました。ゆきさんも自分の番号と家の住所を書いてくれました。ゆきさんの家は私の家からバスで十五分ぐらいです。',
        id: 'Setelah kelas selesai, Yuki berkata, "Saya ingin bertemu lagi ya." Karena itu, kami bertukar nomor telepon. Saya menulis nama dan nomor telepon saya di buku catatan kecil. Yuki juga menuliskan nomor telepon dan alamat rumahnya untuk saya. Rumah Yuki sekitar lima belas menit naik bus dari rumah saya.',
      },
      {
        jp: '来週の日曜日、二人で公園へ写真を撮りに行く約束をしました。私は「土曜日の夜に電話しますね。」と言いました。ゆきさんは「はい、待っています。」と笑いました。家に帰ってから、すぐゆきさんの番号を電話に入れました。これからもずっと友達でいたいです。',
        id: 'Hari Minggu depan, kami berjanji pergi ke taman berdua untuk mengambil foto. Saya berkata, "Saya akan menelepon pada Sabtu malam ya." Yuki tersenyum dan menjawab, "Ya, saya tunggu." Setelah pulang ke rumah, saya langsung menyimpan nomor Yuki ke telepon. Mulai sekarang pun saya ingin terus berteman dengannya.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどのぐらい料理教室へかよいましたか。',
        questionId: 'Berapa lama "saya" mengikuti kelas memasak?',
        options: ['一か月間', '二か月間', '三か月間', '一年間'],
        optionsId: ['Satu bulan', 'Dua bulan', 'Tiga bulan', 'Satu tahun'],
        answerIdx: 2,
        exp: 'Paragraf pertama menyatakan 「私は三か月間、毎週木曜日にこの教室へかよいました」(Saya mengikuti kelas ini selama tiga bulan setiap Kamis).',
      },
      {
        questionJp: 'ゆきさんの家までどうやって行きますか。',
        questionId: 'Bagaimana cara pergi ke rumah Yuki?',
        options: [
          '電車で十分ぐらいです。',
          'バスで十五分ぐらいです。',
          '自転車で二十分ぐらいです。',
          '歩いて五分ぐらいです。',
        ],
        optionsId: [
          'Sekitar 10 menit dengan kereta.',
          'Sekitar 15 menit dengan bus.',
          'Sekitar 20 menit dengan sepeda.',
          'Sekitar 5 menit dengan berjalan kaki.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyebutkan 「ゆきさんの家は私の家からバスで十五分ぐらいです」(Rumah Yuki sekitar 15 menit naik bus dari rumah saya).',
      },
      {
        questionJp: '来週の日曜日、二人は何をしますか。',
        questionId: 'Apa yang akan mereka lakukan pada hari Minggu depan?',
        options: [
          '料理教室へ行きます。',
          'レストランで食べます。',
          'カメラを買いに行きます。',
          '公園へ写真を撮りに行きます。',
        ],
        optionsId: [
          'Pergi ke kelas memasak.',
          'Makan di restoran.',
          'Pergi membeli kamera.',
          'Pergi ke taman untuk mengambil foto.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga tertulis 「来週の日曜日、二人で公園へ写真を撮りに行く約束をしました」(Kami berjanji pergi ke taman berdua untuk mengambil foto pada Minggu depan).',
      },
    ],
  },
  {
    title: 'Mengundang Teman ke Rumah',
    titleJp: '友達をうちによぶ',
    level: 'easy',
    paragraphs: [
      {
        jp: 'きょうは日曜日です。私は大学の友達を二人、家によびました。デウィさんとやまださんです。朝九時に起きて、自分の部屋をきれいにそうじしました。それから、母といっしょにスーパーへ行って、野菜ととりにくを買いました。',
        id: 'Hari ini adalah hari Minggu. Saya mengundang dua orang teman universitas ke rumah. Mereka adalah Dewi dan Yamada. Saya bangun pukul sembilan pagi dan membersihkan kamar saya dengan rapi. Setelah itu, saya pergi ke supermarket bersama ibu untuk membeli sayuran dan daging ayam.',
      },
      {
        jp: '一時ごろ、二人が家に来ました。デウィさんはおいしいりんごを持ってきてくれました。やまださんは冷たいジュースを買ってきてくれました。私たちはまずお茶を飲みながら、大学の話をしました。そのあと、みんなでいっしょにカレーを作りました。',
        id: 'Sekitar pukul satu, mereka berdua datang ke rumah. Dewi membawakan apel yang enak. Yamada membelikan jus dingin. Pertama-tama kami mengobrol tentang universitas sambil minum teh. Setelah itu, kami semua membuat kari bersama-sama.',
      },
      {
        jp: 'カレーはとてもおいしくできました。二人は「すごくおいしいです。」と言って、二杯も食べました。食事のあとで、音楽を聞いたり、ゲームをしたりしました。夕方五時に、二人は「きょうは楽しかったです。」と言って帰りました。またいつか家によびたいです。',
        id: 'Karinya jadi sangat enak. Mereka berdua berkata, "Sangat enak," lalu makan sampai dua piring. Setelah makan, kami mendengarkan musik dan bermain gim. Pukul lima sore, mereka berdua pulang sambil berkata, "Hari ini menyenangkan." Lain kali saya ingin mengundang mereka ke rumah lagi.',
      },
    ],
    questions: [
      {
        questionJp: '「私」は友達を何人うちによびましたか。',
        questionId: 'Berapa orang teman yang diundang "saya" ke rumah?',
        options: ['二人', '三人', '四人', '一人'],
        optionsId: ['Dua orang', 'Tiga orang', 'Empat orang', 'Satu orang'],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan 「私は大学の友達を二人、家によびました」(Saya mengundang dua orang teman universitas ke rumah).',
      },
      {
        questionJp: 'やまださんは何を持ってきてくれましたか。',
        questionId: 'Apa yang dibawakan Yamada?',
        options: ['りんご', 'ケーキ', 'お茶', '冷たいジュース'],
        optionsId: ['Apel', 'Kue', 'Teh', 'Jus dingin'],
        answerIdx: 3,
        exp: 'Paragraf kedua tertulis 「やまださんは冷たいジュースを買ってきてくれました」(Yamada membelikan jus dingin).',
      },
      {
        questionJp: '友達は何時に帰りましたか。',
        questionId: 'Pukul berapa teman-teman pulang?',
        options: ['一時', '三時', '五時', '七時'],
        optionsId: ['Pukul satu', 'Pukul tiga', 'Pukul lima', 'Pukul tujuh'],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyatakan 「夕方五時に、二人は…帰りました」(Pada pukul lima sore, mereka berdua pulang).',
      },
    ],
  },
  {
    title: 'Adik Laki-Laki Saya yang Aktif',
    titleJp: '元気な弟',
    level: 'easy',
    paragraphs: [
      {
        jp: '私には十歳の弟がいます。名前はたろうです。たろうは小学校の四年生で、とても元気な男の子です。毎日学校から帰ると、すぐ外へ遊びに行きます。家の中で静かにしていることはあまりありません。',
        id: 'Saya mempunyai adik laki-laki berumur sepuluh tahun. Namanya Taro. Taro siswa kelas empat SD dan anak laki-laki yang sangat aktif. Setiap hari sepulang sekolah, dia langsung pergi bermain di luar. Dia jarang diam dengan tenang di dalam rumah.',
      },
      {
        jp: 'たろうはサッカーが大好きです。毎週火曜日と金曜日に、公園で友達とサッカーの練習をします。雨の日も「外で遊びたい。」と言います。たくさん動くので、晩ごはんをいつも二杯食べます。とくにからあげとたまごやきが好きです。',
        id: 'Taro sangat suka sepak bola. Setiap hari Selasa dan Jumat, dia berlatih sepak bola bersama teman-temannya di taman. Di hari hujan pun dia berkata, "Saya ingin bermain di luar." Karena banyak bergerak, dia selalu makan malam dua mangkuk. Dia terutama suka ayam goreng karaage dan telur dadar tamagoyaki.',
      },
      {
        jp: '夜、たろうはときどき私の部屋へ来ます。「お兄ちゃん、まんがをかして。」と言います。私はたろうにサッカーのまんがをかしてあげます。宿題がむずかしいときは、私がいっしょに手伝います。少しうるさいですが、かわいい弟です。',
        id: 'Pada malam hari, Taro kadang-kadang datang ke kamar saya. Dia berkata, "Kak, pinjam komik dong." Saya meminjamkan komik sepak bola kepada Taro. Ketika PR-nya sulit, saya membantu mengerjakannya bersama. Memang agak berisik, tetapi dia adik yang manis.',
      },
    ],
    questions: [
      {
        questionJp: 'たろうさんは何歳ですか。',
        questionId: 'Berapa umur Taro?',
        options: ['八歳', '十歳', '十二歳', '十四歳'],
        optionsId: ['8 tahun', '10 tahun', '12 tahun', '14 tahun'],
        answerIdx: 1,
        exp: 'Kalimat pertama menyatakan 「私には十歳の弟がいます」(Saya mempunyai adik laki-laki berumur sepuluh tahun).',
      },
      {
        questionJp: 'たろうさんは何曜日にサッカーの練習をしますか。',
        questionId: 'Pada hari apa saja Taro berlatih sepak bola?',
        options: [
          '火曜日と金曜日',
          '月曜日と水曜日',
          '土曜日と日曜日',
          '木曜日と土曜日',
        ],
        optionsId: [
          'Selasa dan Jumat',
          'Senin dan Rabu',
          'Sabtu dan Minggu',
          'Kamis dan Sabtu',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua tertulis 「毎週火曜日と金曜日に、公園で友達とサッカーの練習をします」(Setiap Selasa dan Jumat berlatih sepak bola di taman).',
      },
      {
        questionJp: '夜、たろうさんは「私」の部屋で何をしますか。',
        questionId: 'Pada malam hari, apa yang dilakukan Taro di kamar "saya"?',
        options: [
          'いっしょに晩ごはんを食べます。',
          'テレビを見ます。',
          'サッカーの練習をします。',
          'まんがをかりたり、宿題を手伝ってもらったりします。',
        ],
        optionsId: [
          'Makan malam bersama.',
          'Menonton TV.',
          'Berlatih sepak bola.',
          'Meminjam komik atau dibantu mengerjakan PR.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menjelaskan Taro meminjam komik sepak bola dan kadang dibantu mengerjakan PR yang sulit.',
      },
    ],
  },
  {
    title: 'Pegawai Toko Roti di Dekat Stasiun',
    titleJp: '駅の近くのパン屋さんの店員',
    level: 'easy',
    paragraphs: [
      {
        jp: '駅の近くに「さくらパン」という小さい店があります。私は毎朝、会社へ行く前にそこでパンを買います。店の中はいつもいいにおいがします。メロンパンとカレーパンがとても人気です。私は甘いメロンパンが一番好きです。',
        id: 'Di dekat stasiun ada toko kecil bernama "Sakura Pan". Setiap pagi sebelum pergi ke kantor, saya membeli roti di sana. Di dalam toko selalu tercium aroma yang harum. Melonpan dan roti kari sangat populer. Saya paling suka melonpan yang manis.',
      },
      {
        jp: 'この店に、よしださんという親切な店員がいます。よしださんは毎朝七時に店を開けます。いつも大きい声で「おはようございます。」と言います。きょうも私はメロンパンを一つと、牛乳を一本買いました。全部で三百五十円でした。',
        id: 'Di toko ini ada pegawai ramah bernama Yoshida. Yoshida membuka toko setiap pagi pukul tujuh. Dia selalu menyapa dengan suara lantang, "Selamat pagi." Hari ini pun saya membeli satu melonpan dan satu botol susu. Semuanya seharga tiga ratus lima puluh yen.',
      },
      {
        jp: 'よしださんは「きょうは新しいいちごパンもありますよ。」と教えてくれました。私は来週、そのいちごパンも買ってみます。よしださんと少し話すと、朝から元気になります。帰り道にまた店の前を通りました。あしたも「さくらパン」へ行くのが楽しみです。',
        id: 'Yoshida memberi tahu, "Hari ini ada roti stroberi baru juga, lho." Minggu depan saya akan mencoba membeli roti stroberi itu juga. Setelah mengobrol sebentar dengan Yoshida, saya jadi bersemangat sejak pagi. Di jalan pulang saya melewati depan toko itu lagi. Besok juga saya senang bisa pergi ke "Sakura Pan".',
      },
    ],
    questions: [
      {
        questionJp: '「私」が一番好きなパンは何ですか。',
        questionId: 'Roti apa yang paling disukai "saya"?',
        options: [
          'カレーパン',
          'いちごパン',
          'メロンパン',
          'サンドイッチ',
        ],
        optionsId: [
          'Roti kari',
          'Roti stroberi',
          'Melonpan',
          'Roti lapis',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「私は甘いメロンパンが一番好きです」(Saya paling suka melonpan yang manis).',
      },
      {
        questionJp: '「さくらパン」は毎朝何時に開きますか。',
        questionId: 'Pukul berapa "Sakura Pan" buka setiap pagi?',
        options: ['六時', '八時', '九時', '七時'],
        optionsId: ['Pukul 6', 'Pukul 8', 'Pukul 9', 'Pukul 7'],
        answerIdx: 3,
        exp: 'Paragraf kedua menyatakan 「よしださんは毎朝七時に店を開けます」(Yoshida membuka toko setiap pagi pukul tujuh).',
      },
      {
        questionJp: 'きょう、「私」はいくら払いましたか。',
        questionId: 'Hari ini berapa yang dibayar "saya"?',
        options: ['二百五十円', '三百五十円', '四百円', '五百円'],
        optionsId: ['250 yen', '350 yen', '400 yen', '500 yen'],
        answerIdx: 1,
        exp: 'Paragraf kedua tertulis 「全部で三百五十円でした」(Semuanya seharga 350 yen).',
      },
    ],
  },
  {
    title: 'Pesan dari Ibu di Kampung Halaman',
    titleJp: 'ふるさとの母からのメッセージ',
    level: 'easy',
    paragraphs: [
      {
        jp: '私は今、一人で東京に住んでいます。両親は遠いふるさとに住んでいます。きのうの夜、母から長いメッセージが届きました。「元気ですか。毎日ちゃんとごはんを食べていますか。」と書いてありました。最近、少し寒くなったので、母は私の体を心配しています。',
        id: 'Sekarang saya tinggal sendirian di Tokyo. Orang tua saya tinggal di kampung halaman yang jauh. Tadi malam, datang pesan panjang dari ibu. Di sana tertulis, "Apakah kamu sehat? Apakah setiap hari makan dengan teratur?" Karena akhir-akhir ini menjadi agak dingin, ibu mengkhawatirkan kesehatan saya.',
      },
      {
        jp: 'メッセージの最後に、「みかんとお茶を送りました。」とありました。きょうの午前中、ゆうびんきょくの人が大きい箱を持ってきてくれました。箱を開けると、甘いみかんが二十個入っていました。母が作ったあたたかいマフラーも入っていました。私はとてもうれしくなりました。',
        id: 'Di akhir pesan tertulis, "Ibu sudah mengirim jeruk dan teh." Pagi hari ini, petugas kantor pos membawakan kotak besar. Saat membuka kotak, di dalamnya ada dua puluh buah jeruk manis. Ada juga syal hangat buatan ibu. Saya menjadi sangat senang.',
      },
      {
        jp: '私はすぐみかんを一つ食べました。とても甘くておいしかったです。今夜八時に、母に電話をかけるつもりです。父と母の声を聞きたいです。冬休みには、新幹線でふるさとへ帰ります。',
        id: 'Saya segera makan satu buah jeruk. Rasanya sangat manis dan enak. Malam ini pukul delapan, saya berencana menelepon ibu. Saya ingin mendengar suara ayah dan ibu. Pada liburan musim dingin, saya akan pulang ke kampung halaman naik shinkansen.',
      },
    ],
    questions: [
      {
        questionJp: 'お母さんはどうして「私」を心配していますか。',
        questionId: 'Mengapa ibu mengkhawatirkan "saya"?',
        options: [
          '最近少し寒くなったから',
          '仕事がなくなったから',
          'テストに落ちたから',
          '東京は暑いから',
        ],
        optionsId: [
          'Karena akhir-akhir ini menjadi agak dingin',
          'Karena kehilangan pekerjaan',
          'Karena gagal ujian',
          'Karena Tokyo panas',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyatakan 「最近、少し寒くなったので、母は私の体を心配しています」(Karena akhir-akhir ini menjadi agak dingin, ibu mengkhawatirkan kesehatan saya).',
      },
      {
        questionJp: '箱の中に何が入っていましたか。',
        questionId: 'Apa saja yang ada di dalam kotak?',
        options: [
          'りんごとくつした',
          'みかんとお茶とマフラー',
          'おかしと本と手紙',
          'コーヒーとシャツ',
        ],
        optionsId: [
          'Apel dan kaus kaki',
          'Jeruk, teh, dan syal',
          'Camilan, buku, dan surat',
          'Kopi dan kemeja',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama dan kedua menyebutkan ibu mengirim jeruk, teh (みかんとお茶), dan juga ada syal hangat buatan ibu (あたたかいマフラー).',
      },
      {
        questionJp: '「私」はいつふるさとへ帰りますか。',
        questionId: 'Kapan "saya" akan pulang ke kampung halaman?',
        options: ['あした', '夏休み', '冬休み', '来週の日曜日'],
        optionsId: [
          'Besok',
          'Liburan musim panas',
          'Liburan musim dingin',
          'Hari Minggu depan',
        ],
        answerIdx: 2,
        exp: 'Kalimat terakhir menyebutkan 「冬休みには、新幹線でふるさとへ帰ります」(Pada liburan musim dingin, saya akan pulang ke kampung halaman naik shinkansen).',
      },
    ],
  },
  {
    title: 'Guru Bahasa Jepang yang Baik Hati',
    titleJp: 'やさしい日本語の先生',
    level: 'easy',
    paragraphs: [
      {
        jp: '私の日本語の先生はやまだ先生です。やまだ先生は毎週月曜日と水曜日と金曜日に教えてくれます。先生は三十歳ぐらいで、いつもきれいな字を書きます。声が大きくて、ゆっくり話すので、とてもわかりやすいです。クラスの学生はみんな先生が大好きです。',
        id: 'Guru bahasa Jepang saya adalah Yamada-sensei. Yamada-sensei mengajar kami setiap hari Senin, Rabu, dan Jumat. Beliau berumur sekitar tiga puluh tahun dan selalu menulis huruf yang rapi. Karena suaranya lantang dan berbicara pelan, sangat mudah dipahami. Semua siswa di kelas sangat menyukai beliau.',
      },
      {
        jp: 'やまだ先生は旅行が好きで、いろいろな国の写真を見せてくれます。先週は京都のお寺のきれいな写真を見せてくれました。授業のあとで、よく質問を聞いてくれます。私が漢字をわすれても、先生はおこりません。「もう一回練習しましょう。」とやさしく言ってくれます。',
        id: 'Yamada-sensei suka berwisata dan memperlihatkan foto dari berbagai negara. Minggu lalu beliau memperlihatkan foto kuil yang indah di Kyoto. Setelah pelajaran selesai, beliau sering mendengarkan pertanyaan kami. Meskipun saya lupa kanji, beliau tidak marah. Beliau berkata dengan lembut, "Mari kita berlatih sekali lagi."',
      },
      {
        jp: 'きょうの授業で、先生はみんなにお茶とおかしをくれました。私たちは日本の歌をいっしょに歌いました。とても楽しい一時間でした。来月、日本語のテストがあります。やまだ先生のおかげで、私もテストをがんばれそうです。',
        id: 'Pada pelajaran hari ini, guru memberi teh dan camilan kepada semua orang. Kami menyanyikan lagu Jepang bersama-sama. Itu adalah satu jam yang sangat menyenangkan. Bulan depan ada ujian bahasa Jepang. Berkat Yamada-sensei, saya rasa saya juga bisa berusaha keras menghadapi ujian.',
      },
    ],
    questions: [
      {
        questionJp: 'やまだ先生は何曜日に日本語を教えますか。',
        questionId: 'Pada hari apa saja Yamada-sensei mengajar bahasa Jepang?',
        options: [
          '毎日',
          '火曜日と木曜日',
          '土曜日と日曜日',
          '月曜日と水曜日と金曜日',
        ],
        optionsId: [
          'Setiap hari',
          'Selasa dan Kamis',
          'Sabtu dan Minggu',
          'Senin, Rabu, dan Jumat',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyatakan 「毎週月曜日と水曜日と金曜日に教えてくれます」(mengajar setiap hari Senin, Rabu, dan Jumat).',
      },
      {
        questionJp: '先週、やまだ先生は何を見せてくれましたか。',
        questionId: 'Minggu lalu, apa yang diperlihatkan Yamada-sensei?',
        options: [
          '新しい辞書',
          '日本の地図',
          '京都のお寺の写真',
          '東京の駅の写真',
        ],
        optionsId: [
          'Kamus baru',
          'Peta Jepang',
          'Foto kuil di Kyoto',
          'Foto stasiun di Tokyo',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua tertulis 「先週は京都のお寺のきれいな写真を見せてくれました」(Minggu lalu beliau memperlihatkan foto kuil yang indah di Kyoto).',
      },
      {
        questionJp: 'きょうの授業で、みんなは何をしましたか。',
        questionId: 'Pada pelajaran hari ini, apa yang dilakukan semua orang?',
        options: [
          '日本の歌をいっしょに歌いました。',
          '漢字のテストを受けました。',
          '京都へ旅行に行きました。',
          '作文を書きました。',
        ],
        optionsId: [
          'Menyanyikan lagu Jepang bersama-sama.',
          'Mengikuti ujian kanji.',
          'Pergi berwisata ke Kyoto.',
          'Menulis karangan.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan 「私たちは日本の歌をいっしょに歌いました」(Kami menyanyikan lagu Jepang bersama-sama).',
      },
    ],
  },
  {
    title: 'Makan Malam Bersama Keluarga Sebelah',
    titleJp: 'となりの家族との食事会',
    level: 'medium',
    paragraphs: [
      {
        jp: '先週の水曜日、私の家のとなりに新しい家族が引っ越してきました。すずきさんの家族で、ご主人と奥さんと小さい女の子が一人います。木曜日の夕方、すずきさんがあいさつに来て、おいしいクッキーをくれました。女の子の名前ははなちゃんで、六歳です。うちの両親もすぐすずきさんと仲よくなりました。',
        id: 'Rabu minggu lalu, sebuah keluarga baru pindah ke rumah di sebelah rumah saya. Mereka adalah keluarga Suzuki, terdiri dari suami, istri, dan seorang anak perempuan kecil. Pada Kamis sore, Pak Suzuki datang menyapa dan memberi kue kering yang enak. Nama anak perempuannya adalah Hana dan berumur enam tahun. Orang tua saya juga segera akrab dengan keluarga Suzuki.',
      },
      {
        jp: '母は「土曜日の夜、うちでいっしょに晩ごはんを食べませんか。」とすずきさんをさそいました。すずきさんは「ぜひ行きます。」とよろこんでくれました。土曜日、母と私は魚と野菜の料理をたくさん作りました。六時にすずきさんの家族が来て、みんなでにぎやかに食べました。はなちゃんは私が作ったたまごやきを「おいしい。」と言って食べました。',
        id: 'Ibu mengajak keluarga Suzuki, "Bagaimana kalau Sabtu malam makan malam bersama di rumah kami?" Keluarga Suzuki menerima dengan senang hati sambil berkata, "Tentu kami akan datang." Pada hari Sabtu, ibu dan saya memasak banyak hidangan ikan dan sayuran. Pukul enam keluarga Suzuki datang, dan kami semua makan dengan meriah. Hana memakan tamagoyaki buatan saya sambil berkata, "Enak."',
      },
      {
        jp: '食事のあとで、私たちはこの町の便利な店や小学校について話しました。すずきさんは「安いスーパーはどこにありますか。」と質問しました。父は駅の北側にある大きいスーパーを教えてあげました。最後に、母とすずきさんの奥さんは電話番号をこうかんしました。いいとなりの人が来て、家族みんな安心しました。',
        id: 'Setelah makan, kami berbicara tentang toko-toko yang praktis dan sekolah dasar di kota ini. Pak Suzuki bertanya, "Di mana ada supermarket yang murah?" Ayah memberi tahu supermarket besar yang berada di sisi utara stasiun. Terakhir, ibu saya dan istri Pak Suzuki bertukar nomor telepon. Karena tetangga sebelah yang baik telah datang, seluruh keluarga merasa tenang.',
      },
    ],
    questions: [
      {
        questionJp: 'すずきさんの家族は何人ですか。',
        questionId: 'Ada berapa orang dalam keluarga Suzuki?',
        options: ['二人です。', '三人です。', '四人です。', '五人です。'],
        optionsId: [
          'Dua orang.',
          'Tiga orang.',
          'Empat orang.',
          'Lima orang.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan keluarga Suzuki terdiri dari suami, istri, dan seorang anak perempuan kecil (ご主人と奥さんと小さい女の子が一人), jadi total tiga orang.',
      },
      {
        questionJp: '土曜日の食事会で、はなちゃんは何を「おいしい」と言いましたか。',
        questionId: 'Pada acara makan malam hari Sabtu, apa yang disebut "enak" oleh Hana?',
        options: [
          '「私」が作ったたまごやき',
          'すずきさんがくれたクッキー',
          '母が買ったケーキ',
          'スーパーのりんご',
        ],
        optionsId: [
          'Tamagoyaki buatan "saya"',
          'Kue kering pemberian keluarga Suzuki',
          'Kue yang dibeli ibu',
          'Apel dari supermarket',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyatakan 「はなちゃんは私が作ったたまごやきを『おいしい。』と言って食べました」(Hana memakan tamagoyaki buatan saya sambil berkata "Enak").',
      },
      {
        questionJp: '安いスーパーはどこにありますか。',
        questionId: 'Di mana letak supermarket yang murah?',
        options: [
          '小学校のうしろ',
          'すずきさんの家の前',
          '駅の南側',
          '駅の北側',
        ],
        optionsId: [
          'Di belakang sekolah dasar',
          'Di depan rumah keluarga Suzuki',
          'Di sisi selatan stasiun',
          'Di sisi utara stasiun',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga tertulis 「父は駅の北側にある大きいスーパーを教えてあげました」(Ayah memberi tahu supermarket besar yang berada di sisi utara stasiun).',
      },
    ],
  },
  {
    title: 'Hari Pertama Kerja Paruh Waktu di Toko Buku',
    titleJp: '本屋でのアルバイトの一日目',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きょうは駅の近くの本屋でのアルバイトの一日目でした。私は本を読むのが好きなので、ここで働きたかったです。午後二時に店へ行って、店長と店員のみんなに「はじめまして、よろしくおねがいします。」とあいさつしました。店には店長と三人の店員がいます。みんなやさしそうな人でした。',
        id: 'Hari ini adalah hari pertama kerja paruh waktu saya di toko buku dekat stasiun. Karena saya suka membaca buku, saya ingin bekerja di sini. Pukul dua siang saya pergi ke toko dan menyapa manajer toko serta semua pegawai, "Perkenalkan, mohon bantuannya." Di toko ada manajer dan tiga orang pegawai. Semuanya tampak ramah.',
      },
      {
        jp: 'せんぱいのたかはしさんが私に仕事の仕方を教えてくれました。まず、お客さんが店に入ったら、元気な声で「いらっしゃいませ。」と言います。次に、新しい本をきれいな順番にならべる仕事をしました。ときどきお客さんに「この辞書はどこにありますか。」と聞かれましたが、たかはしさんが助けてくれました。三時間ぐらい立っていたので、少し足がつかれました。',
        id: 'Senior saya, Takahashi, mengajari cara bekerja. Pertama, jika pelanggan masuk ke toko, ucapkan "Selamat datang" dengan suara bersemangat. Berikutnya, saya mengerjakan tugas menata buku-buku baru dengan urutan yang rapi. Kadang-kadang saya ditanya pelanggan, "Di mana kamus ini?", tetapi Takahashi membantu saya. Karena berdiri sekitar tiga jam, kaki saya sedikit lelah.',
      },
      {
        jp: '午後六時にきょうの仕事が終わりました。帰る前に、たかはしさんが私に小さいメモちょうとペンをくれました。「大切なことをこれに書いてくださいね。」と言ってくれました。私はお礼を言って、自分のカバンに入れました。初めてで少しきんちょうしましたが、とてもいい経験になりました。',
        id: 'Pukul enam sore pekerjaan hari ini selesai. Sebelum pulang, Takahashi memberi saya buku catatan kecil dan pulpen. Dia berkata, "Tulislah hal-hal penting di sini ya." Saya mengucapkan terima kasih lalu memasukkannya ke dalam tas saya. Meskipun agak gugup karena pertama kali, ini menjadi pengalaman yang sangat baik.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうして本屋で働きたかったですか。',
        questionId: 'Mengapa "saya" ingin bekerja di toko buku?',
        options: [
          '家のすぐとなりにあるから',
          'たかはしさんが友達だから',
          '本を読むのが好きだから',
          '安い本が買えるから',
        ],
        optionsId: [
          'Karena berada tepat di sebelah rumah',
          'Karena Takahashi adalah temannya',
          'Karena suka membaca buku',
          'Karena bisa membeli buku murah',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyatakan 「私は本を読むのが好きなので、ここで働きたかったです」(Karena saya suka membaca buku, saya ingin bekerja di sini).',
      },
      {
        questionJp: '「私」は何時から何時までアルバイトをしましたか。',
        questionId: 'Dari pukul berapa sampai pukul berapa "saya" bekerja paruh waktu?',
        options: [
          '午前九時から午後一時まで',
          '午後二時から午後六時まで',
          '午後一時から午後五時まで',
          '午後三時から午後七時まで',
        ],
        optionsId: [
          'Dari pukul 9 pagi sampai pukul 1 siang',
          'Dari pukul 2 siang sampai pukul 6 sore',
          'Dari pukul 1 siang sampai pukul 5 sore',
          'Dari pukul 3 sore sampai pukul 7 malam',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan masuk pukul dua siang (午後二時に店へ行って) dan paragraf ketiga menyebutkan selesai pukul enam sore (午後六時にきょうの仕事が終わりました).',
      },
      {
        questionJp: '帰る前に、たかはしさんは「私」に何をくれましたか。',
        questionId: 'Sebelum pulang, apa yang diberikan Takahashi kepada "saya"?',
        options: [
          '小さいメモちょうとペン',
          '新しい辞書',
          'コーヒーとおかし',
          '店の地図',
        ],
        optionsId: [
          'Buku catatan kecil dan pulpen',
          'Kamus baru',
          'Kopi dan camilan',
          'Peta toko',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga tertulis 「帰る前に、たかはしさんが私に小さいメモちょうとペンをくれました」(Sebelum pulang, Takahashi memberi saya buku catatan kecil dan pulpen).',
      },
    ],
  },
];
