import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_3_A: QuizReadingRaw[] = [
  {
    title: 'Ruang Kelas Baru Saya',
    titleJp: 'わたしのあたらしい教室',
    paragraphs: [
      {
        jp: 'わたしはあかりです。今月からあたらしい日本語学校にかよっています。わたしの教室は二階にあります。教室には大きいまどが三つあって、とても明るいです。つくえといすは十五ずつあります。',
        id: 'Saya Akari. Mulai bulan ini saya bersekolah di sekolah bahasa Jepang yang baru. Ruang kelas saya berada di lantai dua. Di ruang kelas ada tiga jendela besar sehingga sangat terang. Meja dan kursi masing-masing ada lima belas buah.',
      },
      {
        jp: 'わたしのクラスには学生が十二人います。みんなちがう国から来ました。先生は佐藤先生で、とてもしんせつです。毎日午前九時から十二時まで日本語をならいます。教室のまえに大きい黒板と時計があります。',
        id: 'Di kelas saya ada dua belas orang murid. Semuanya datang dari negara yang berbeda-beda. Gurunya adalah Sato-sensei, dan beliau sangat ramah. Setiap hari kami belajar bahasa Jepang dari pukul sembilan pagi sampai pukul dua belas. Di depan ruang kelas ada papan tulis besar dan jam dinding.',
      },
      {
        jp: 'わたしはまどの近くのせきにすわっています。外にきれいな木が見えます。休み時間にはクラスメートと日本語で話します。まだむずかしいことばもありますが、毎日楽しいです。これからもいっしょうけんめい勉強します。',
        id: 'Saya duduk di kursi dekat jendela. Di luar terlihat pepohonan yang indah. Saat jam istirahat, saya berbicara dalam bahasa Jepang bersama teman sekelas. Masih ada kosakata yang sulit, tetapi setiap hari terasa menyenangkan. Mulai sekarang pun saya akan belajar dengan sungguh-sungguh.',
      },
    ],
    questions: [
      {
        questionJp: 'あかりさんの教室はどこにありますか。',
        questionId: 'Di manakah ruang kelas Akari berada?',
        options: [
          '二階にあります。',
          '一階にあります。',
          '三階にあります。',
          '図書館のとなりにあります。',
        ],
        optionsId: [
          'Ada di lantai dua.',
          'Ada di lantai satu.',
          'Ada di lantai tiga.',
          'Ada di sebelah perpustakaan.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama tertulis 「わたしの教室は二階にあります」(Ruang kelas saya berada di lantai dua).',
      },
      {
        questionJp: 'あかりさんのクラスには学生が何人いますか。',
        questionId: 'Ada berapa orang murid di kelas Akari?',
        options: [
          '三人います。',
          '十人います。',
          '十二人います。',
          '十五人います。',
        ],
        optionsId: [
          'Ada tiga orang.',
          'Ada sepuluh orang.',
          'Ada dua belas orang.',
          'Ada lima belas orang.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua dijelaskan 「わたしのクラスには学生が十二人います」(Di kelas saya ada dua belas orang murid). Angka lima belas adalah jumlah meja dan kursi.',
      },
      {
        questionJp: 'あかりさんは休み時間に何をしますか。',
        questionId: 'Apa yang dilakukan Akari saat jam istirahat?',
        options: [
          '佐藤先生と本を読みます。',
          'クラスメートと日本語で話します。',
          '外の木の下で昼ごはんを食べます。',
          '黒板に漢字を書きます。',
        ],
        optionsId: [
          'Membaca buku bersama Sato-sensei.',
          'Berbicara dalam bahasa Jepang bersama teman sekelas.',
          'Makan siang di bawah pohon di luar.',
          'Menulis kanji di papan tulis.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga tertulis 「休み時間にはクラスメートと日本語で話します」(Saat jam istirahat, saya berbicara dalam bahasa Jepang bersama teman sekelas).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Alat Tulis di Dalam Kotak Pensil',
    titleJp: 'ふでばこの中のぶんぼうぐ',
    paragraphs: [
      {
        jp: 'これはわたしの青いふでばこです。去年、母にたんじょうびのプレゼントでもらいました。毎日学校へ持って行きます。中はいつもきれいにしています。べんきょうにつかう大切なものがたくさん入っています。',
        id: 'Ini adalah kotak pensil biru milik saya. Tahun lalu saya mendapatkannya dari ibu sebagai hadiah ulang tahun. Setiap hari saya membawanya ke sekolah. Bagian dalamnya selalu saya jaga tetap rapi. Di dalamnya berisi banyak barang penting yang digunakan untuk belajar.',
      },
      {
        jp: 'ふでばこの中にえんぴつが三本とボールペンが二本あります。えんぴつは漢字のれんしゅうのときにつかいます。ボールペンは黒と赤です。大切なことばの下に赤いボールペンでせんをひきます。白いけしごむとみじかいじょうぎも入っています。',
        id: 'Di dalam kotak pensil ada tiga batang pensil dan dua batang pulpen. Pensil saya gunakan saat berlatih kanji. Pulpennya berwarna hitam dan merah. Saya menggarisbawahi kata-kata penting dengan pulpen merah. Penghapus putih dan penggaris pendek juga ada di dalamnya.',
      },
      {
        jp: 'きのう、学校のちかくの店で新しいノートを二さつ買いました。一さつは日本語のクラス用で、もう一さつは英語のクラス用です。ノートの色も青にしました。ふでばことおなじ色なので、とても気に入っています。あしたからこのノートをつかいます。',
        id: 'Kemarin saya membeli dua jilid buku catatan baru di toko dekat sekolah. Satu jilid untuk kelas bahasa Jepang, dan satu jilid lagi untuk kelas bahasa Inggris. Warna buku catatannya juga saya pilih warna biru. Karena warnanya sama dengan kotak pensil, saya sangat menyukainya. Mulai besok saya akan memakai buku catatan ini.',
      },
    ],
    questions: [
      {
        questionJp: '青いふでばこはだれにもらいましたか。',
        questionId: 'Dari siapa penulis mendapatkan kotak pensil biru itu?',
        options: [
          '学校の先生にもらいました。',
          'クラスの友達にもらいました。',
          '父にもらいました。',
          '母にもらいました。',
        ],
        optionsId: [
          'Mendapatkannya dari guru sekolah.',
          'Mendapatkannya dari teman sekelas.',
          'Mendapatkannya dari ayah.',
          'Mendapatkannya dari ibu.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf pertama tertulis 「去年、母にたんじょうびのプレゼントでもらいました」(Tahun lalu saya mendapatkannya dari ibu sebagai hadiah ulang tahun).',
      },
      {
        questionJp: '赤いボールペンは何のためにつかいますか。',
        questionId: 'Untuk apa pulpen merah digunakan?',
        options: [
          '漢字をれんしゅうするためです。',
          '大切なことばの下にせんをひくためです。',
          'じょうぎで絵をかくためです。',
          'ノートの名前を書くためです。',
        ],
        optionsId: [
          'Untuk berlatih menulis kanji.',
          'Untuk menggarisbawahi kata-kata penting.',
          'Untuk menggambar dengan penggaris.',
          'Untuk menulis nama di buku catatan.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan 「大切なことばの下に赤いボールペンでせんをひきます」(Saya menggarisbawahi kata-kata penting dengan pulpen merah).',
      },
      {
        questionJp: 'きのう買ったノートについて、ただしいのはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang buku catatan yang dibeli kemarin?',
        options: [
          '青いノートを二さつ買いました。',
          '白いノートを三さつ買いました。',
          '日本語用のノートだけ買いました。',
          'きょうからもうつかっています。',
        ],
        optionsId: [
          'Membeli dua jilid buku catatan biru.',
          'Membeli tiga jilid buku catatan putih.',
          'Hanya membeli buku catatan untuk bahasa Jepang.',
          'Sudah memakainya mulai hari ini.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga dijelaskan penulis membeli dua jilid buku catatan baru (satu untuk bahasa Jepang dan satu untuk bahasa Inggris) dan warnanya biru, serta akan mulai dipakai besok.',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Meminjam Buku di Perpustakaan Sekolah',
    titleJp: '学校の図書館で本を借ります',
    paragraphs: [
      {
        jp: 'きょうは水曜日です。午後のじゅぎょうが終わってから、わたしは学校の図書館へ行きました。図書館は体育館のとなりにあります。中はとてもしずかで、すずしかったです。何人かの学生がテーブルで宿題をしていました。',
        id: 'Hari ini hari Rabu. Setelah pelajaran sore selesai, saya pergi ke perpustakaan sekolah. Perpustakaan berada di sebelah gedung olahraga. Di dalamnya sangat tenang dan sejuk. Beberapa murid sedang mengerjakan PR di meja.',
      },
      {
        jp: 'わたしはやさしい日本語の本をさがしました。えがたくさんある短いお話の本を見つけました。それから、日本のりょうりの本も一さつえらびました。うけつけへ行って、学生しょうを見せました。一週間に五さつまで借りることができます。',
        id: 'Saya mencari buku bahasa Jepang yang mudah. Saya menemukan buku cerita pendek yang memiliki banyak gambar. Setelah itu, saya juga memilih satu jilid buku masakan Jepang. Saya pergi ke meja resepsionis dan menunjukkan kartu pelajar. Dalam satu minggu kita boleh meminjam hingga lima jilid buku.',
      },
      {
        jp: 'きょうは二さつだけ借りました。来週の水曜日までに返さなければなりません。うちへ帰ったら、晩ごはんのあとで少し読むつもりです。知らないことばがあったら、じしょでしらべます。日本語の本を読むのがだんだん楽しくなりました。',
        id: 'Hari ini saya hanya meminjam dua jilid saja. Saya harus mengembalikannya paling lambat hari Rabu minggu depan. Setelah pulang ke rumah, saya berencana membacanya sedikit setelah makan malam. Jika ada kata yang tidak saya ketahui, saya akan mencarinya di kamus. Membaca buku bahasa Jepang perlahan-lahan menjadi menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはいつ学校の図書館へ行きましたか。',
        questionId: 'Kapan penulis pergi ke perpustakaan sekolah?',
        options: [
          '水曜日の朝です。',
          '昼休みの時間です。',
          '午後のじゅぎょうが終わったあとです。',
          '晩ごはんのあとです。',
        ],
        optionsId: [
          'Rabu pagi.',
          'Saat jam istirahat siang.',
          'Setelah pelajaran sore selesai.',
          'Setelah makan malam.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama tertulis 「午後のじゅぎょうが終わってから、わたしは学校の図書館へ行きました」(Setelah pelajaran sore selesai, saya pergi ke perpustakaan sekolah).',
      },
      {
        questionJp: 'わたしはきょう何さつの本を借りましたか。',
        questionId: 'Berapa jilid buku yang dipinjam penulis hari ini?',
        options: [
          '二さつです。',
          '一さつです。',
          '三さつです。',
          '五さつです。',
        ],
        optionsId: [
          'Dua jilid.',
          'Satu jilid.',
          'Tiga jilid.',
          'Lima jilid.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga disebutkan 「きょうは二さつだけ借りました」(Hari ini saya hanya meminjam dua jilid saja), yaitu satu buku cerita pendek bergambar dan satu buku masakan Jepang.',
      },
      {
        questionJp: '本はいつまでに返さなければなりませんか。',
        questionId: 'Paling lambat kapan buku-buku itu harus dikembalikan?',
        options: [
          'あしたまでです。',
          '今週の金曜日までです。',
          '来週の月曜日までです。',
          '来週の水曜日までです。',
        ],
        optionsId: [
          'Sampai besok.',
          'Sampai hari Jumat minggu ini.',
          'Sampai hari Senin minggu depan.',
          'Sampai hari Rabu minggu depan.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga tertulis 「来週の水曜日までに返さなければなりません」(Saya harus mengembalikannya paling lambat hari Rabu minggu depan).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Pesan Tentang PR Bahasa Jepang',
    titleJp: '日本語の宿題のメッセージ',
    paragraphs: [
      {
        jp: '田中さん、こんにちは。アリです。きょうはかぜをひいて、日本語のじゅぎょうを休みました。いまはもうだいぶ元気になりました。あしたのじゅぎょうには行くつもりです。',
        id: 'Halo Tanaka-san. Ini Ali. Hari ini saya masuk angin sehingga tidak masuk kelas bahasa Jepang. Sekarang saya sudah jauh lebih sehat. Besok saya berencana menghadiri pelajaran.',
      },
      {
        jp: 'すみませんが、きょうの宿題をおしえてくれませんか。きょうかしょの何ページから何ページまでですか。漢字のプリントもありましたか。ノートをしゃしんにとっておくってくれると、とても助かります。',
        id: 'Maaf, maukah kamu memberi tahu saya PR hari ini? Dari halaman berapa sampai halaman berapa di buku teks? Apakah ada lembar latihan kanji juga? Jika kamu mau memfoto buku catatanmu dan mengirimkannya, itu akan sangat membantu.',
      },
      {
        jp: 'あしたは少し早く学校へ行きます。午前八時三十分ごろ教室の前にいます。もし時間があったら、じゅぎょうの前に少し宿題を見せてください。おれいに、学校のちかくの店でお茶をかいます。よろしくお願いします。',
        id: 'Besok saya akan pergi ke sekolah sedikit lebih awal. Sekitar pukul 8.30 pagi saya akan ada di depan ruang kelas. Jika kamu ada waktu, tolong perlihatkan sedikit PR-nya sebelum pelajaran dimulai. Sebagai ucapan terima kasih, saya akan membelikan teh di toko dekat sekolah. Mohon bantuannya ya.',
      },
    ],
    questions: [
      {
        questionJp: 'アリさんはどうしてきょうのじゅぎょうを休みましたか。',
        questionId: 'Mengapa Ali tidak masuk pelajaran hari ini?',
        options: [
          'ねぼうしたからです。',
          'かぜをひいたからです。',
          '宿題をわすれたからです。',
          '田中さんとあそびに行ったからです。',
        ],
        optionsId: [
          'Karena bangun kesiangan.',
          'Karena masuk angin.',
          'Karena lupa membawa PR.',
          'Karena pergi bermain bersama Tanaka.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「きょうはかぜをひいて、日本語のじゅぎょうを休みました」(Hari ini saya masuk angin sehingga tidak masuk kelas bahasa Jepang).',
      },
      {
        questionJp: 'アリさんは田中さんに何をおねがいしていますか。',
        questionId: 'Apa yang diminta Ali kepada Tanaka?',
        options: [
          'あしたのじゅぎょうを休むことです。',
          'きょうかしょを買いに行くことです。',
          '学校のちかくでお茶をかうことです。',
          'きょうの宿題をおしえることです。',
        ],
        optionsId: [
          'Tidak masuk kelas besok.',
          'Pergi membeli buku teks.',
          'Membeli teh di dekat sekolah.',
          'Memberi tahu PR hari ini.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua Ali menulis 「すみませんが、きょうの宿題をおしえてくれませんか」(Maaf, maukah kamu memberi tahu saya PR hari ini?) serta meminta foto catatan.',
      },
      {
        questionJp: 'アリさんはあした午前八時三十分ごろどこにいますか。',
        questionId: 'Di manakah Ali akan berada sekitar pukul 8.30 besok pagi?',
        options: [
          '駅の前にいます。',
          '図書館の中にいます。',
          '教室の前にいます。',
          'お茶の店にいます。',
        ],
        optionsId: [
          'Di depan stasiun.',
          'Di dalam perpustakaan.',
          'Di depan ruang kelas.',
          'Di toko teh.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「午前八時三十分ごろ教室の前にいます」(Sekitar pukul 8.30 pagi saya akan ada di depan ruang kelas).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Kamus Elektronik Baru',
    titleJp: 'あたらしい電子じしょ',
    paragraphs: [
      {
        jp: '先月、父がわたしに電子じしょを買ってくれました。小さくてかるいので、毎日かばんに入れて学校へ持って行きます。まえは厚い紙のじしょをつかっていました。紙のじしょは重くて、かばんがたいへんでした。',
        id: 'Bulan lalu ayah membelikan saya kamus elektronik. Karena kecil dan ringan, setiap hari saya memasukkannya ke dalam tas dan membawanya ke sekolah. Sebelumnya saya menggunakan kamus kertas yang tebal. Kamus kertas itu berat sehingga tas saya terasa merepotkan.',
      },
      {
        jp: 'この電子じしょには日本語のじしょも英語のじしょも入っています。わからないことばをすぐしらべることができます。ことばの発音も聞くことができるので、とてもべんりです。英語のじゅぎょうのときもよくつかいます。',
        id: 'Di dalam kamus elektronik ini terdapat kamus bahasa Jepang maupun kamus bahasa Inggris. Saya bisa langsung mencari kata yang tidak saya ketahui. Karena pelafalan katanya juga bisa didengar, alat ini sangat praktis. Saya juga sering menggunakannya saat pelajaran bahasa Inggris.',
      },
      {
        jp: 'きのう、クラスの友達のケビンさんもわたしの電子じしょを見ました。ケビンさんは「とても使いやすそうですね」と言いました。今度の日曜日に、ケビンさんといっしょに電気屋へ行きます。ケビンさんも同じじしょを買うつもりです。',
        id: 'Kemarin, teman sekelas saya yang bernama Kevin juga melihat kamus elektronik saya. Kevin berkata, "Sepertinya sangat mudah digunakan ya." Hari Minggu nanti saya akan pergi ke toko elektronik bersama Kevin. Kevin juga berencana membeli kamus yang sama.',
      },
    ],
    questions: [
      {
        questionJp: 'まえにつかっていた紙のじしょはどうでしたか。',
        questionId: 'Bagaimanakah kamus kertas yang digunakan sebelumnya?',
        options: [
          '厚くて重かったです。',
          '小さくてかるかったです。',
          '発音を聞くことができました。',
          '英語のじしょだけでした。',
        ],
        optionsId: [
          'Tebal dan berat.',
          'Kecil dan ringan.',
          'Bisa mendengarkan pelafalannya.',
          'Hanya kamus bahasa Inggris saja.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama dijelaskan 「まえは厚い紙のじしょをつかっていました。紙のじしょは重くて、かばんがたいへんでした」(Sebelumnya saya memakai kamus kertas yang tebal. Kamus kertas itu berat).',
      },
      {
        questionJp: 'あたらしい電子じしょのべんりなところはどれですか。',
        questionId: 'Manakah keunggulan praktis dari kamus elektronik yang baru?',
        options: [
          '毎日充電しなくてもいいです。',
          'ことばの発音も聞くことができます。',
          'とても大きくて画面が広いです。',
          '紙のじしょより安いです。',
        ],
        optionsId: [
          'Tidak perlu diisi daya setiap hari.',
          'Pelafalan katanya juga bisa didengar.',
          'Sangat besar dan layarnya luas.',
          'Lebih murah daripada kamus kertas.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua tertulis 「ことばの発音も聞くことができるので、とてもべんりです」(Karena pelafalan katanya juga bisa didengar, alat ini sangat praktis).',
      },
      {
        questionJp: '今度の日曜日にわたしとケビンさんは何をしますか。',
        questionId: 'Apa yang akan dilakukan penulis dan Kevin pada hari Minggu nanti?',
        options: [
          'いっしょに英語の宿題をします。',
          '父に電子じしょを見せに行きます。',
          '図書館で紙のじしょを借ります。',
          'いっしょに電気屋へ行きます。',
        ],
        optionsId: [
          'Mengerjakan PR bahasa Inggris bersama.',
          'Pergi memperlihatkan kamus elektronik kepada ayah.',
          'Meminjam kamus kertas di perpustakaan.',
          'Pergi ke toko elektronik bersama.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga disebutkan 「今度の日曜日に、ケビンさんといっしょに電気屋へ行きます」(Hari Minggu nanti saya akan pergi ke toko elektronik bersama Kevin).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Belajar di Perpustakaan Universitas',
    titleJp: '大学の図書館で勉強します',
    paragraphs: [
      {
        jp: 'わたしは大学の二年生です。火曜日と木曜日の午後はじゅぎょうがありません。ですから、その日はいつも大学の図書館で勉強します。うちより図書館のほうがしずかで、よく勉強できます。',
        id: 'Saya adalah mahasiswa tingkat dua. Pada Selasa dan Kamis sore tidak ada kuliah. Oleh karena itu, pada hari-hari tersebut saya selalu belajar di perpustakaan universitas. Perpustakaan lebih tenang daripada rumah, sehingga saya bisa belajar dengan baik.',
      },
      {
        jp: '午後一時に図書館へ行って、二階のまどの近くのせきにすわります。まず、一時間くらい英語の本を読みます。そのあと、日本語の宿題やレポートを書きます。図書館にはパソコンもあるので、しらべたいことがあるときに便利です。',
        id: 'Pada pukul satu siang saya pergi ke perpustakaan dan duduk di kursi dekat jendela di lantai dua. Pertama, saya membaca buku bahasa Inggris sekitar satu jam. Setelah itu, saya mengerjakan PR bahasa Jepang dan menulis laporan. Di perpustakaan juga ada komputer, jadi praktis saat ada hal yang ingin saya cari.',
      },
      {
        jp: '四時ごろになると、少しつかれます。一階の休みばしょへ行って、じどうはんばいきでコーヒーを買います。十五分くらい休んでから、もう一時間勉強します。五時すぎに図書館を出て、バスでうちへ帰ります。',
        id: 'Ketika waktu mendekati pukul empat, saya merasa sedikit lelah. Saya pergi ke tempat istirahat di lantai satu dan membeli kopi di mesin penjual otomatis. Setelah beristirahat sekitar lima belas menit, saya belajar satu jam lagi. Lewat pukul lima saya keluar dari perpustakaan dan pulang ke rumah naik bus.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどの曜日に大学の図書館で勉強しますか。',
        questionId: 'Pada hari apa sajakah penulis belajar di perpustakaan universitas?',
        options: [
          '月曜日と水曜日です。',
          '水曜日と金曜日です。',
          '火曜日と木曜日です。',
          '土曜日と日曜日です。',
        ],
        optionsId: [
          'Hari Senin dan Rabu.',
          'Hari Rabu dan Jumat.',
          'Hari Selasa dan Kamis.',
          'Hari Sabtu dan Minggu.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama tertulis 「火曜日と木曜日の午後はじゅぎょうがありません。ですから、その日はいつも大学の図書館で勉強します」(Pada Selasa dan Kamis sore tidak ada kuliah, jadi saya selalu belajar di perpustakaan universitas).',
      },
      {
        questionJp: '図書館へ行って、最初に何をしますか。',
        questionId: 'Apa yang dilakukan pertama kali setelah tiba di perpustakaan?',
        options: [
          '日本語のレポートを書きます。',
          '一階でコーヒーを買います。',
          'パソコンでしらべものをします。',
          '英語の本を一時間くらい読みます。',
        ],
        optionsId: [
          'Menulis laporan bahasa Jepang.',
          'Membeli kopi di lantai satu.',
          'Mencari informasi di komputer.',
          'Membaca buku bahasa Inggris sekitar satu jam.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua dijelaskan 「まず、一時間くらい英語の本を読みます」(Pertama, saya membaca buku bahasa Inggris sekitar satu jam).',
      },
      {
        questionJp: '四時ごろにどうして一階へ行きますか。',
        questionId: 'Mengapa sekitar pukul empat penulis pergi ke lantai satu?',
        options: [
          '少しつかれて、コーヒーを買って休むからです。',
          'バスにのってうちへ帰るからです。',
          '友達と会うやくそくがあるからです。',
          '英語のじゅぎょうがはじまるからです。',
        ],
        optionsId: [
          'Karena sedikit lelah, lalu membeli kopi dan beristirahat.',
          'Karena akan naik bus pulang ke rumah.',
          'Karena ada janji bertemu dengan teman.',
          'Karena kuliah bahasa Inggris akan dimulai.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis 「四時ごろになると、少しつかれます。一階の休みばしょへ行って、じどうはんばいきでコーヒーを買います。十五分くらい休んでから…」(Sekitar pukul empat sedikit lelah, lalu ke tempat istirahat di lantai satu untuk membeli kopi dan beristirahat).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Pertanyaan untuk Guru Bahasa Inggris',
    titleJp: '英語の先生へのしつもん',
    paragraphs: [
      {
        jp: 'きょうの午後、英語のじゅぎょうがありました。英語の先生はスミス先生です。スミス先生はアメリカから来ました。いつもゆっくりわかりやすく話してくれます。わたしはスミス先生のじゅぎょうが大好きです。',
        id: 'Siang hari ini ada pelajaran bahasa Inggris. Guru bahasa Inggris kami adalah Smith-sensei. Smith-sensei berasal dari Amerika. Beliau selalu berbicara dengan pelan dan mudah dipahami. Saya sangat menyukai pelajaran Smith-sensei.',
      },
      {
        jp: 'きょうのじゅぎょうでは、あたらしい文法をならいました。でも、ひとつの文の意味がよくわかりませんでした。じゅぎょうのあとで、わたしはスミス先生のところへ行きました。「先生、すみませんが、少ししつもんしてもいいですか」と聞きました。',
        id: 'Pada pelajaran hari ini, kami mempelajari tata bahasa baru. Namun, saya kurang memahami arti satu kalimat. Setelah pelajaran selesai, saya menghampiri Smith-sensei. Saya bertanya, "Guru, permisi, bolehkah saya bertanya sebentar?"',
      },
      {
        jp: 'スミス先生は「もちろんですよ」と言って、黒板にれいぶんを二つ書いてくれました。そのせつめいを聞いて、わたしはすぐわかりました。「ああ、よくわかりました。ありがとうございます」と言いました。わからないときはすぐ先生に聞くのが大切ですね。',
        id: 'Smith-sensei berkata "Tentu saja", lalu menuliskan dua contoh kalimat di papan tulis untuk saya. Setelah mendengar penjelasannya, saya langsung mengerti. Saya berkata, "Ah, saya sangat mengerti. Terima kasih banyak." Ketika tidak mengerti, langsung bertanya kepada guru memang sangat penting ya.',
      },
    ],
    questions: [
      {
        questionJp: 'スミス先生はどんな先生ですか。',
        questionId: 'Guru seperti apakah Smith-sensei?',
        options: [
          'いつもとても早く話す先生です。',
          'ゆっくりわかりやすく話してくれる先生です。',
          '日本語を教えている先生です。',
          'イギリスから来た先生です。',
        ],
        optionsId: [
          'Guru yang selalu berbicara sangat cepat.',
          'Guru yang berbicara dengan pelan dan mudah dipahami.',
          'Guru yang mengajar bahasa Jepang.',
          'Guru yang berasal dari Inggris.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama dijelaskan 「スミス先生はアメリカから来ました。いつもゆっくりわかりやすく話してくれます」(Smith-sensei berasal dari Amerika. Beliau selalu berbicara dengan pelan dan mudah dipahami).',
      },
      {
        questionJp: 'わたしはいつスミス先生にしつもんしましたか。',
        questionId: 'Kapan penulis bertanya kepada Smith-sensei?',
        options: [
          'じゅぎょうが終わったあとです。',
          'じゅぎょうがはじまる前です。',
          'じゅぎょうの途中です。',
          '次の日の朝です。',
        ],
        optionsId: [
          'Setelah pelajaran selesai.',
          'Sebelum pelajaran dimulai.',
          'Di tengah-tengah pelajaran.',
          'Keesokan paginya.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua tertulis 「じゅぎょうのあとで、わたしはスミス先生のところへ行きました」(Setelah pelajaran selesai, saya menghampiri Smith-sensei).',
      },
      {
        questionJp: 'スミス先生はどうやってせつめいしてくれましたか。',
        questionId: 'Bagaimana cara Smith-sensei menjelaskannya?',
        options: [
          '英語のじしょを貸してくれました。',
          'プリントを二まいわたしてくれました。',
          '黒板にれいぶんを二つ書いてくれました。',
          'あしたのじゅぎょうでもう一度おしえてくれました。',
        ],
        optionsId: [
          'Meminjamkan kamus bahasa Inggris.',
          'Memberikan dua lembar kertas latihan.',
          'Menuliskan dua contoh kalimat di papan tulis.',
          'Mengajarkannya lagi pada pelajaran besok.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「黒板にれいぶんを二つ書いてくれました。そのせつめいを聞いて、わたしはすぐわかりました」(Beliau menuliskan dua contoh kalimat di papan tulis untuk saya. Mendengar penjelasan itu, saya langsung mengerti).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Buku Catatan Bahasa Jepang',
    titleJp: '日本語のノート',
    paragraphs: [
      {
        jp: 'わたしは日本語のじゅぎょうのとき、いつも大きなノートをつかっています。ノートの左のページにはあたらしいことばと漢字を書きます。右のページにはれいぶんと意味を書きます。こうすると、あとで見るときにとてもわかりやすいです。',
        id: 'Saat pelajaran bahasa Jepang, saya selalu menggunakan buku catatan yang besar. Di halaman kiri buku catatan saya menulis kosakata baru dan kanji. Di halaman kanan saya menulis contoh kalimat dan artinya. Jika dilakukan seperti ini, saat dilihat kembali nanti menjadi sangat mudah dipahami.',
      },
      {
        jp: 'ノートを書くときは、三つの色のペンをつかいます。ふつうの文は黒いペンで書きます。むずかしい漢字やテストに出そうなところは赤いペンで書きます。それから、先生が話した大切なメモは青いペンで書きます。',
        id: 'Saat menulis di buku catatan, saya menggunakan pena dengan tiga warna. Kalimat biasa saya tulis dengan pena hitam. Kanji yang sulit atau bagian yang kemungkinan keluar di ujian saya tulis dengan pena merah. Lalu, catatan penting yang disampaikan guru saya tulis dengan pena biru.',
      },
      {
        jp: '毎晩ねる前に、その日に書いたページを十分くらい見ます。きれいなノートを見ると、また勉強したくなります。先週、友達のユナさんがわたしのノートを見て、「とてもじょうずですね」と言ってくれました。これからもわかりやすくノートを書きたいです。',
        id: 'Setiap malam sebelum tidur, saya melihat halaman yang ditulis hari itu sekitar sepuluh menit. Saat melihat buku catatan yang rapi, saya jadi ingin belajar lagi. Minggu lalu teman saya, Yuna, melihat buku catatan saya dan berkata, "Sangat pandai/rapi ya." Mulai sekarang pun saya ingin menulis catatan dengan jelas.',
      },
    ],
    questions: [
      {
        questionJp: 'ノートの右のページに何を書きますか。',
        questionId: 'Apa yang ditulis di halaman kanan buku catatan?',
        options: [
          'あたらしいことばだけです。',
          '漢字のよみかただけです。',
          '先生のなまえと日付です。',
          'れいぶんと意味です。',
        ],
        optionsId: [
          'Hanya kosakata baru saja.',
          'Hanya cara baca kanji saja.',
          'Nama guru dan tanggal.',
          'Contoh kalimat dan artinya.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf pertama tertulis 「右のページにはれいぶんと意味を書きます」(Di halaman kanan saya menulis contoh kalimat dan artinya).',
      },
      {
        questionJp: '青いペンはどんなときに使いますか。',
        questionId: 'Pada saat seperti apakah pena biru digunakan?',
        options: [
          'ふつうの文を書くときです。',
          'むずかしい漢字を書くときです。',
          '先生が話した大切なメモを書くときです。',
          'テストの点数を書くときです。',
        ],
        optionsId: [
          'Saat menulis kalimat biasa.',
          'Saat menulis kanji yang sulit.',
          'Saat menulis catatan penting yang disampaikan guru.',
          'Saat menulis nilai ujian.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua dijelaskan 「先生が話した大切なメモは青いペンで書きます」(Catatan penting yang disampaikan guru saya tulis dengan pena biru).',
      },
      {
        questionJp: 'わたしはいつノートを見なおしますか。',
        questionId: 'Kapan penulis melihat kembali buku catatannya?',
        options: [
          '毎朝おきてすぐ見ます。',
          '毎晩ねる前に十分くらい見ます。',
          '昼休みにユナさんと見ます。',
          '日曜日の午後だけ見ます。',
        ],
        optionsId: [
          'Melihatnya segera setelah bangun setiap pagi.',
          'Melihatnya sekitar sepuluh menit setiap malam sebelum tidur.',
          'Melihatnya bersama Yuna saat istirahat siang.',
          'Hanya melihatnya pada Minggu sore.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga tertulis 「毎晩ねる前に、その日に書いたページを十分くらい見ます」(Setiap malam sebelum tidur, saya melihat halaman yang ditulis hari itu sekitar sepuluh menit).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Menghafal Sepuluh Kanji Setiap Hari',
    titleJp: '毎日漢字を十個おぼえます',
    paragraphs: [
      {
        jp: 'わたしは今月から毎日、漢字を十個ずつおぼえています。まえは漢字がとてもにがてでした。形がにていて、すぐわすれてしまったからです。でも、先生にいい勉強のしかたをおしえてもらいました。',
        id: 'Mulai bulan ini saya menghafal sepuluh huruf kanji setiap hari. Sebelumnya saya sangat lemah dalam kanji. Itu karena bentuknya mirip-mirip sehingga saya cepat lupa. Namun, guru mengajarkan cara belajar yang bagus kepada saya.',
      },
      {
        jp: '朝六時三十分におきて、朝ごはんのまえに漢字のれんしゅうをします。ひとつの漢字をノートに五回ずつ書きます。書きながら、小さい声でよみかたも言います。三十分くらいで十個のれんしゅうが終わります。',
        id: 'Saya bangun pukul 6.30 pagi dan berlatih kanji sebelum sarapan. Satu huruf kanji saya tulis masing-masing lima kali di buku catatan. Sambil menulis, saya juga mengucapkan cara bacanya dengan suara pelan. Dalam waktu sekitar tiga puluh menit, latihan sepuluh kanji selesai.',
      },
      {
        jp: '電車で学校へ行くとき、小さいカードでその十個の漢字をもういちど見ます。日曜日はあたらしい漢字をおぼえません。一週間におぼえた六十個の漢字をぜんぶふくしゅうします。このほうほうをはじめてから、漢字を読むのがとても楽になりました。',
        id: 'Saat pergi ke sekolah naik kereta, saya melihat sepuluh kanji itu sekali lagi dengan kartu kecil. Pada hari Minggu saya tidak menghafal kanji baru. Saya mengulas kembali seluruh enam puluh kanji yang dihafal dalam seminggu. Sejak memulai cara ini, membaca kanji menjadi jauh lebih mudah.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはいつ漢字のれんしゅうをしますか。',
        questionId: 'Kapan penulis berlatih menulis kanji?',
        options: [
          '朝ごはんのまえです。',
          '朝ごはんのあとです。',
          '学校の昼休みです。',
          '晩ごはんのあとです。',
        ],
        optionsId: [
          'Sebelum sarapan.',
          'Setelah sarapan.',
          'Saat istirahat siang di sekolah.',
          'Setelah makan malam.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua tertulis 「朝六時三十分におきて、朝ごはんのまえに漢字のれんしゅうをします」(Saya bangun pukul 6.30 pagi dan berlatih kanji sebelum sarapan).',
      },
      {
        questionJp: '電車の中ではどうやって勉強しますか。',
        questionId: 'Bagaimana cara penulis belajar di dalam kereta?',
        options: [
          'ノートに漢字を五回書きます。',
          '大きい声でよみかたを言います。',
          'きょうかしょの文をうつします。',
          '小さいカードで漢字をもういちど見ます。',
        ],
        optionsId: [
          'Menulis kanji lima kali di buku catatan.',
          'Mengucapkan cara bacanya dengan suara keras.',
          'Menyalin kalimat dari buku teks.',
          'Melihat kanji sekali lagi dengan kartu kecil.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga dijelaskan 「電車で学校へ行くとき、小さいカードでその十個の漢字をもういちど見ます」(Saat pergi ke sekolah naik kereta, saya melihat sepuluh kanji itu sekali lagi dengan kartu kecil).',
      },
      {
        questionJp: '日曜日には何をしますか。',
        questionId: 'Apa yang dilakukan penulis pada hari Minggu?',
        options: [
          'あたらしい漢字を十個おぼえます。',
          '一週間におぼえた漢字をぜんぶふくしゅうします。',
          'まったく漢字の勉強をしません。',
          '先生に漢字のテストをしてもらいます。',
        ],
        optionsId: [
          'Menghafal sepuluh kanji baru.',
          'Mengulas kembali semua kanji yang dihafal dalam seminggu.',
          'Sama sekali tidak belajar kanji.',
          'Meminta guru mengadakan tes kanji.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga tertulis 「日曜日はあたらしい漢字をおぼえません。一週間におぼえた六十個の漢字をぜんぶふくしゅうします」(Hari Minggu tidak menghafal kanji baru, melainkan mengulas seluruh 60 kanji yang dihafal dalam seminggu).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Belajar Kelompok di Rumah Rina',
    titleJp: 'りなさんの家でグループ勉強',
    paragraphs: [
      {
        jp: 'きょうは土曜日です。来週の月曜日に日本語のテストがあります。それで、クラスの友達四人でりなさんの家に集まりました。りなさんの家は駅から歩いて五分くらいです。みんな午後一時にりなさんの家へ行きました。',
        id: 'Hari ini hari Sabtu. Senin minggu depan ada ujian bahasa Jepang. Karena itu, empat orang teman sekelas berkumpul di rumah Rina. Rumah Rina sekitar lima menit berjalan kaki dari stasiun. Semuanya pergi ke rumah Rina pada pukul satu siang.',
      },
      {
        jp: 'りなさんのへやの大きいテーブルで、いっしょに勉強をはじめました。まず、きょうかしょの第一課から第五課までのことばをかくにんしました。そのあと、おたがいに日本語でしつもんして、こたえるれんしゅうをしました。わからない文法は、日本語がじょうずなけんじさんがおしえてくれました。',
        id: 'Di meja besar kamar Rina, kami mulai belajar bersama. Pertama, kami mengecek kosakata dari Bab 1 sampai Bab 5 di buku teks. Setelah itu, kami berlatih saling bertanya dan menjawab dalam bahasa Jepang. Tata bahasa yang tidak kami pahami diajarkan oleh Kenji yang pandai berbahasa Jepang.',
      },
      {
        jp: '三時ごろ、りなさんのお母さんがおかしとジュースを持ってきてくれました。少し休んで、みんなでおいしく食べました。そのあと五時まで漢字のれんしゅうをしました。一人で勉強するより、みんなで勉強するほうがずっと楽しかったです。',
        id: 'Sekitar pukul tiga, ibu Rina membawakan camilan dan jus untuk kami. Kami beristirahat sebentar dan memakannya bersama dengan nikmat. Setelah itu kami berlatih kanji sampai pukul lima. Belajar bersama-sama jauh lebih menyenangkan daripada belajar sendirian.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてりなさんの家に集まりましたか。',
        questionId: 'Mengapa mereka berkumpul di rumah Rina?',
        options: [
          'りなさんのたんじょうびだからです。',
          'きょう宿題がたくさん出たからです。',
          '来週の月曜日に日本語のテストがあるからです。',
          'りなさんのお母さんのおかしを食べるからです。',
        ],
        optionsId: [
          'Karena hari ulang tahun Rina.',
          'Karena hari ini ada banyak PR.',
          'Karena Senin minggu depan ada ujian bahasa Jepang.',
          'Karena ingin makan camilan ibu Rina.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama tertulis 「来週の月曜日に日本語のテストがあります。それで、クラスの友達四人でりなさんの家に集まりました」(Senin minggu depan ada ujian bahasa Jepang. Karena itu, empat teman sekelas berkumpul di rumah Rina).',
      },
      {
        questionJp: 'わからない文法はだれがおしえてくれましたか。',
        questionId: 'Siapa yang mengajarkan tata bahasa yang tidak dipahami?',
        options: [
          'りなさんのお母さんです。',
          'けんじさんです。',
          'りなさんです。',
          '日本語の先生です。',
        ],
        optionsId: [
          'Ibu Rina.',
          'Kenji.',
          'Rina.',
          'Guru bahasa Jepang.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua dijelaskan 「わからない文法は、日本語がじょうずなけんじさんがおしえてくれました」(Tata bahasa yang tidak dipahami diajarkan oleh Kenji yang pandai berbahasa Jepang).',
      },
      {
        questionJp: '三時のおやつのあとで、五時まで何をしましたか。',
        questionId: 'Setelah makan camilan pukul tiga, apa yang mereka lakukan sampai pukul lima?',
        options: [
          '漢字のれんしゅうをしました。',
          'ことばのかくにんをしました。',
          'しつもんのれんしゅうをしました。',
          '駅までみんなで歩きました。',
        ],
        optionsId: [
          'Berlatih kanji.',
          'Mengecek kosakata.',
          'Berlatih bertanya dan menjawab.',
          'Berjalan bersama sampai ke stasiun.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis 「そのあと五時まで漢字のれんしゅうをしました」(Setelah itu kami berlatih kanji sampai pukul lima).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Lupa Membawa Penghapus',
    titleJp: 'けしごむをわすれました',
    paragraphs: [
      {
        jp: 'けさ、わたしはいそいでうちを出ました。電車におくれそうだったからです。学校について、一時間目の日本語のじゅぎょうがはじまりました。ふでばこをあけたら、けしごむがありませんでした。つくえの上において、わすれてしまったのです。',
        id: 'Tadi pagi saya keluar rumah dengan tergesa-gesa. Itu karena saya hampir terlambat naik kereta. Setibanya di sekolah, pelajaran bahasa Jepang jam pertama pun dimulai. Ketika saya membuka kotak pensil, penghapus saya tidak ada. Ternyata saya menaruhnya di atas meja dan lupa membawanya.',
      },
      {
        jp: '漢字のれんしゅうをしているとき、まちがえて書いてしまいました。こまって、となりのせきのまいさんに聞きました。「まいさん、すみません。けしごむをわすれました。少し貸してくれませんか」と言いました。まいさんはやさしく「いいですよ。どうぞ」と言って貸してくれました。',
        id: 'Saat sedang berlatih kanji, saya salah menulis. Karena kebingungan, saya bertanya kepada Mai yang duduk di sebelah saya. Saya berkata, "Mai, maaf. Saya lupa membawa penghapus. Bolehkah saya pinjam sebentar?" Mai dengan ramah berkata, "Boleh, silakan," lalu meminjamkannya kepada saya.',
      },
      {
        jp: 'おかげで、じゅぎょうのあいだきれいに漢字を書くことができました。じゅぎょうが終わってから、まいさんに「ありがとうございました」と言ってけしごむを返しました。昼休みに学校の売店で、あたらしいけしごむをひとつ買いました。これからはふでばこに二つ入れておきます。',
        id: 'Berkat itu, selama pelajaran saya bisa menulis kanji dengan rapi. Setelah pelajaran selesai, saya mengucapkan "Terima kasih banyak" kepada Mai dan mengembalikan penghapusnya. Saat istirahat siang, saya membeli satu penghapus baru di kantin/toko sekolah. Mulai sekarang saya akan menyimpan dua penghapus di dalam kotak pensil.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてけしごむをわすれましたか。',
        questionId: 'Mengapa penulis lupa membawa penghapus?',
        options: [
          'きのう学校において帰ったからです。',
          '友達に貸したままだったからです。',
          'ふでばこをうちへわすれたからです。',
          '朝いそいでうちを出て、つくえの上においたままだったからです。',
        ],
        optionsId: [
          'Karena kemarin ditinggal di sekolah saat pulang.',
          'Karena masih dipinjamkan kepada teman.',
          'Karena lupa membawa kotak pensil dari rumah.',
          'Karena pagi tadi keluar rumah tergesa-gesa dan membiarkannya di atas meja.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf pertama tertulis bahwa penulis keluar rumah dengan tergesa-gesa karena hampir terlambat kereta, dan lupa penghapusnya masih tertinggal di atas meja rumah.',
      },
      {
        questionJp: 'わたしはだれにけしごむを借りましたか。',
        questionId: 'Dari siapa penulis meminjam penghapus?',
        options: [
          'となりのせきのまいさんです。',
          '日本語の先生です。',
          '学校の売店の人です。',
          'うしろのせきの友達です。',
        ],
        optionsId: [
          'Mai yang duduk di kursi sebelah.',
          'Guru bahasa Jepang.',
          'Penjaga toko sekolah.',
          'Teman yang duduk di kursi belakang.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua dijelaskan 「となりのせきのまいさんに聞きました…まいさんはやさしく『いいですよ。どうぞ』と言って貸してくれました」(Saya bertanya kepada Mai di kursi sebelah, dan ia meminjamkannya dengan ramah).',
      },
      {
        questionJp: '昼休みにわたしは何をしましたか。',
        questionId: 'Apa yang dilakukan penulis saat jam istirahat siang?',
        options: [
          'うちへけしごむをとりに帰りました。',
          'まいさんにけしごむをプレゼントしました。',
          '学校の売店であたらしいけしごむを買いました。',
          '漢字のれんしゅうをやりなおしました。',
        ],
        optionsId: [
          'Pulang ke rumah untuk mengambil penghapus.',
          'Menghadiahkan penghapus kepada Mai.',
          'Membeli penghapus baru di toko sekolah.',
          'Mengulang latihan kanji dari awal.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「昼休みに学校の売店で、あたらしいけしごむをひとつ買いました」(Saat istirahat siang, saya membeli satu penghapus baru di toko sekolah).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Jadwal Pelajaran Hari Senin',
    titleJp: '月曜日のじゅぎょう',
    paragraphs: [
      {
        jp: 'わたしは大学の一年生で、毎日とてもいそがしいです。とくに月曜日はじゅぎょうが四つあります。朝九時に一時間目がはじまります。一時間目は日本語の文法で、二時間目は漢字のじゅぎょうです。どちらも三階の大きい教室でおこないます。',
        id: 'Saya mahasiswa tingkat satu dan setiap hari sangat sibuk. Khususnya hari Senin ada empat mata kuliah. Jam pertama dimulai pukul sembilan pagi. Jam pertama adalah tata bahasa Jepang, dan jam kedua adalah pelajaran kanji. Keduanya dilaksanakan di ruang kelas besar di lantai tiga.',
      },
      {
        jp: '十二時十分から一時十分まで昼休みです。わたしはいつも大学の食堂で友達と昼ごはんを食べます。食堂のカレーライスは安くておいしいです。ごはんを食べてから、少しコーヒーを飲んで休みます。',
        id: 'Dari pukul 12.10 sampai pukul 13.10 adalah waktu istirahat siang. Saya selalu makan siang bersama teman di kantin universitas. Nasi kari di kantin murah dan enak. Setelah makan, saya minum sedikit kopi dan beristirahat.',
      },
      {
        jp: '午後は一時十五分から英語の会話のじゅぎょうがあります。クラスが小さいので、みんなたくさん話すことができます。四時間目はれきしのじゅぎょうで、四時三十分に終わります。月曜日は少しつかれますが、あたらしいことをたくさん学べるので好きです。',
        id: 'Pada siang hari, mulai pukul 13.15 ada kuliah percakapan bahasa Inggris. Karena kelasnya kecil, semua orang bisa banyak berbicara. Jam keempat adalah kuliah sejarah dan selesai pada pukul 16.30. Hari Senin memang sedikit melelahkan, tetapi saya menyukainya karena bisa mempelajari banyak hal baru.',
      },
    ],
    questions: [
      {
        questionJp: '月曜日の午前中にどのじゅぎょうがありますか。',
        questionId: 'Pelajaran apa sajakah yang ada pada Senin pagi?',
        options: [
          '英語の会話とれきしです。',
          '日本語の文法と漢字です。',
          '日本語の文法と英語の会話です。',
          '漢字とれきしです。',
        ],
        optionsId: [
          'Percakapan bahasa Inggris dan sejarah.',
          'Tata bahasa Jepang dan kanji.',
          'Tata bahasa Jepang dan percakapan bahasa Inggris.',
          'Kanji dan sejarah.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「一時間目は日本語の文法で、二時間目は漢字のじゅぎょうです」(Jam pertama tata bahasa Jepang dan jam kedua kanji), keduanya di pagi hari mulai pukul 9.00.',
      },
      {
        questionJp: 'わたしは昼休みにどこで昼ごはんを食べますか。',
        questionId: 'Di manakah penulis makan siang saat istirahat siang?',
        options: [
          '三階の大きい教室です。',
          '駅の近くのカフェです。',
          '大学の食堂です。',
          '図書館の前のベンチです。',
        ],
        optionsId: [
          'Di ruang kelas besar di lantai tiga.',
          'Di kafe dekat stasiun.',
          'Di kantin universitas.',
          'Di bangku depan perpustakaan.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua dijelaskan 「わたしはいつも大学の食堂で友達と昼ごはんを食べます」(Saya selalu makan siang bersama teman di kantin universitas).',
      },
      {
        questionJp: '月曜日のじゅぎょうは何時にぜんぶ終わりますか。',
        questionId: 'Pukul berapakah semua kuliah hari Senin selesai?',
        options: [
          '十二時十分です。',
          '一時十五分です。',
          '三時三十分です。',
          '四時三十分です。',
        ],
        optionsId: [
          'Pukul 12.10.',
          'Pukul 13.15.',
          'Pukul 15.30.',
          'Pukul 16.30.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga tertulis 「四時間目はれきしのじゅぎょうで、四時三十分に終わります」(Jam keempat adalah kuliah sejarah dan selesai pada pukul 16.30).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Ujian Kecil Hari Jumat',
    titleJp: '金曜日の小テスト',
    paragraphs: [
      {
        jp: 'わたしの日本語クラスでは、毎週金曜日にことばの小テストがあります。テストは二十分だけで、問題は二十問あります。前の週にならったことばから出ます。いつもじゅぎょうのさいしょにおこないます。',
        id: 'Di kelas bahasa Jepang saya, setiap hari Jumat ada ujian kecil kosakata. Ujiannya hanya dua puluh menit dan ada dua puluh soal. Soalnya diambil dari kosakata yang dipelajari minggu sebelumnya. Ujian ini selalu diadakan di awal pelajaran.',
      },
      {
        jp: 'きのうの木曜日の夜、わたしは一時間くらいテストの勉強をしました。ノートを見ながら、おぼえにくいことばを紙に何度も書きました。でも、今朝は少しきんちょうしました。わすれてしまったことばがあるかもしれないと思ったからです。',
        id: 'Kemarin Kamis malam, saya belajar untuk ujian sekitar satu jam. Sambil melihat buku catatan, saya berkali-kali menulis kata yang sulit dihafal di kertas. Namun, pagi ini saya sedikit gugup. Itu karena saya berpikir mungkin ada kata yang saya lupakan.',
      },
      {
        jp: 'テストがはじまると、思ったよりかんたんでした。十八問すぐ書けました。のこりの二問も少し考えて、ちゃんと答えを書くことができました。テストが終わって、とてもあんしんしました。来週のテストもがんばりたいです。',
        id: 'Begitu ujian dimulai, ternyata lebih mudah dari yang saya kira. Delapan belas soal bisa langsung saya tulis. Dua soal sisanya pun setelah berpikir sebentar bisa saya tulis jawabannya dengan baik. Setelah ujian selesai, saya merasa sangat lega. Ujian minggu depan pun saya ingin berusaha keras.',
      },
    ],
    questions: [
      {
        questionJp: 'ことばの小テストはいつおこないますか。',
        questionId: 'Kapan ujian kecil kosakata dilaksanakan?',
        options: [
          '毎週金曜日のじゅぎょうのさいしょです。',
          '毎週木曜日のじゅぎょうの終わりです。',
          '毎週月曜日の昼休みです。',
          '毎月のさいごの金曜日です。',
        ],
        optionsId: [
          'Di awal pelajaran setiap hari Jumat.',
          'Di akhir pelajaran setiap hari Kamis.',
          'Saat istirahat siang setiap hari Senin.',
          'Hari Jumat terakhir setiap bulan.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama tertulis 「毎週金曜日にことばの小テストがあります…いつもじゅぎょうのさいしょにおこないます」(Setiap Jumat ada ujian kecil kosakata dan selalu dilaksanakan di awal pelajaran).',
      },
      {
        questionJp: '木曜日の夜、わたしはどうやって勉強しましたか。',
        questionId: 'Bagaimana cara penulis belajar pada Kamis malam?',
        options: [
          '友達と電話でれんしゅうしました。',
          'おぼえにくいことばを紙に何度も書きました。',
          '英語のじしょを二時間読みました。',
          'あたらしい本を図書館で借りました。',
        ],
        optionsId: [
          'Berlatih lewat telepon bersama teman.',
          'Menulis kata yang sulit dihafal berkali-kali di kertas.',
          'Membaca kamus bahasa Inggris selama dua jam.',
          'Meminjam buku baru di perpustakaan.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua dijelaskan 「ノートを見ながら、おぼえにくいことばを紙に何度も書きました」(Sambil melihat buku catatan, saya berkali-kali menulis kata yang sulit dihafal di kertas).',
      },
      {
        questionJp: 'きょうの小テストはどうでしたか。',
        questionId: 'Bagaimanakah ujian kecil hari ini?',
        options: [
          'とてもむずかしくて、半分しか書けませんでした。',
          '時間がたりなくて、二問書けませんでした。',
          '思ったよりかんたんで、ぜんぶ答えを書くことができました。',
          'テストは来週になりました。',
        ],
        optionsId: [
          'Sangat sulit sehingga hanya bisa menulis setengahnya.',
          'Waktunya tidak cukup sehingga dua soal tidak terisi.',
          'Lebih mudah dari perkiraan dan semua jawaban bisa ditulis.',
          'Ujiannya diundur ke minggu depan.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「思ったよりかんたんでした。十八問すぐ書けました。のこりの二問も少し考えて、ちゃんと答えを書くことができました」(Lebih mudah dari perkiraan, 18 soal langsung ditulis dan 2 soal sisanya juga berhasil dijawab dengan baik).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Persiapan Ujian Bahasa Jepang Minggu Depan',
    titleJp: '来週の日本語のテストのじゅんび',
    paragraphs: [
      {
        jp: '来週の金曜日に、日本語学校の大きいテストがあります。漢字と文法と読むもんだいと、聞くもんだいが出ます。わたしは読むもんだいはだいじょうぶですが、聞くもんだいが少しにがてです。会話が早いと、大切なことばを聞きおとしてしまうからです。',
        id: 'Hari Jumat minggu depan ada ujian besar di sekolah bahasa Jepang. Soalnya meliputi kanji, tata bahasa, membaca, dan mendengarkan. Untuk soal membaca saya tidak masalah, tetapi saya sedikit lemah pada soal mendengarkan. Itu karena jika percakapannya cepat, saya sering terlewat menangkap kata-kata penting.',
      },
      {
        jp: 'きのう、じゅぎょうのあとで山本先生にそうだんしました。先生は「毎日少しずつ日本語を聞くれんしゅうをするといいですよ」とおしえてくれました。それから、図書館にあるれんしゅう用のCDつきの本をすすめてくれました。わたしはすぐ図書館へ行って、その本を一週間借りました。',
        id: 'Kemarin setelah pelajaran selesai, saya berkonsultasi dengan Yamamoto-sensei. Beliau memberi tahu, "Sebaiknya kamu berlatih mendengarkan bahasa Jepang sedikit demi sedikit setiap hari." Selain itu, beliau merekomendasikan buku latihan dengan CD yang ada di perpustakaan. Saya pun langsung pergi ke perpustakaan dan meminjam buku itu selama satu minggu.',
      },
      {
        jp: 'きょうからテストの日まで、毎日計画をたてて勉強することにしました。朝は三十分漢字をふくしゅうして、夜は一時間CDを聞きながられんしゅうします。わからないもんだいがあったら、メモをして次の日に先生に質問します。今度のテストでいい点をとれるように、毎日コツコツがんばります。',
        id: 'Mulai hari ini sampai hari ujian, saya memutuskan untuk belajar dengan membuat rencana setiap hari. Pagi hari saya mengulas kanji selama tiga puluh menit, dan malam hari saya berlatih selama satu jam sambil mendengarkan CD. Jika ada soal yang tidak dipahami, saya mencatatnya lalu bertanya kepada guru keesokan harinya. Agar bisa mendapat nilai bagus pada ujian kali ini, saya akan berusaha tekun setiap hari.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどのテストもんだいがにがてですか。',
        questionId: 'Jenis soal ujian manakah yang menjadi kelemahan penulis?',
        options: [
          '漢字のもんだいです。',
          '文法のもんだいです。',
          '読むもんだいです。',
          '聞くもんだいです。',
        ],
        optionsId: [
          'Soal kanji.',
          'Soal tata bahasa.',
          'Soal membaca.',
          'Soal mendengarkan.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf pertama tertulis 「わたしは読むもんだいはだいじょうぶですが、聞くもんだいが少しにがてです」(Soal membaca saya baik-baik saja, tetapi saya sedikit lemah pada soal mendengarkan).',
      },
      {
        questionJp: '山本先生は何をすすめてくれましたか。',
        questionId: 'Apa yang direkomendasikan oleh Yamamoto-sensei?',
        options: [
          'あたらしい電子じしょを買うことです。',
          'クラスの友達とグループで勉強することです。',
          '図書館にあるCDつきのれんしゅう用の本です。',
          '日本のテレビを毎日二時間見ることです。',
        ],
        optionsId: [
          'Membeli kamus elektronik baru.',
          'Belajar berkelompok bersama teman sekelas.',
          'Buku latihan dengan CD yang ada di perpustakaan.',
          'Menonton TV Jepang dua jam setiap hari.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua dijelaskan 「図書館にあるれんしゅう用のCDつきの本をすすめてくれました」(Beliau merekomendasikan buku latihan dengan CD yang ada di perpustakaan).',
      },
      {
        questionJp: 'わからないもんだいがあったとき、わたしはどうしますか。',
        questionId: 'Apa yang dilakukan penulis ketika menemui soal yang tidak dipahami?',
        options: [
          'メモをして、次の日に先生に質問します。',
          'すぐ電話で山本先生に聞きます。',
          'そのままにして、つぎのページへ進みます。',
          '図書館でべつの本をもう一さつ借ります。',
        ],
        optionsId: [
          'Mencatatnya, lalu bertanya kepada guru keesokan harinya.',
          'Langsung bertanya kepada Yamamoto-sensei lewat telepon.',
          'Membiarkannya begitu saja dan lanjut ke halaman berikutnya.',
          'Meminjam satu buku lain lagi di perpustakaan.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis 「わからないもんだいがあったら、メモをして次の日に先生に質問します」(Jika ada soal yang tidak dipahami, saya mencatatnya lalu bertanya kepada guru keesokan harinya).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Klub Percakapan Bahasa di Universitas',
    titleJp: '大学の会話クラブ',
    paragraphs: [
      {
        jp: 'わたしの大学には「ことばの会」という会話クラブがあります。毎週水曜日の午後四時から五時三十分まで、学生会館の二階で集まります。日本の学生と外国からの留学生がいっしょに楽しく話すクラブです。わたしは先月このクラブに入りました。',
        id: 'Di universitas saya ada klub percakapan bernama "Kotoba no Kai". Setiap hari Rabu dari pukul 16.00 sampai 17.30, kami berkumpul di lantai dua gedung kemahasiswaan. Ini adalah klub tempat mahasiswa Jepang dan mahasiswa asing berbincang-bincang bersama dengan menyenangkan. Saya bergabung dengan klub ini bulan lalu.',
      },
      {
        jp: 'このクラブにはおもしろいルールがあります。さいしょの四十五分は日本語だけで話します。つぎの四十五分は英語だけで話します。まちがえてもぜんぜんかまいませんから、みんなあんしんして話すことができます。わからないことばがあったら、おたがいにおしえあいます。',
        id: 'Klub ini memiliki aturan yang menarik. Empat puluh lima menit pertama kami hanya berbicara dalam bahasa Jepang. Empat puluh lima menit berikutnya kami hanya berbicara dalam bahasa Inggris. Tidak masalah sama sekali jika membuat kesalahan, sehingga semua orang bisa berbicara dengan tenang. Jika ada kata yang tidak diketahui, kami saling mengajari.',
      },
      {
        jp: '今週の水曜日は、りょうりや旅行の話をしました。わたしは日本の学生にインドネシアのりょうりについて日本語でせつめいしました。そのあと、英語で日本の旅行のおすすめの場所を聞きました。クラブに入ってから、日本語を話すのが前よりずっとじょうずになったと思います。',
        id: 'Hari Rabu minggu ini, kami mengobrol tentang masakan dan wisata. Saya menjelaskan tentang masakan Indonesia dalam bahasa Jepang kepada mahasiswa Jepang. Setelah itu, saya menanyakan tempat wisata rekomendasi di Jepang dalam bahasa Inggris. Sejak bergabung dengan klub ini, saya merasa kemampuan berbicara bahasa Jepang saya jauh lebih mahir daripada sebelumnya.',
      },
    ],
    questions: [
      {
        questionJp: '「ことばの会」はいつ、どこでおこないますか。',
        questionId: 'Kapan dan di manakah kegiatan "Kotoba no Kai" diadakan?',
        options: [
          '毎週月曜日の午後に、図書館の二階です。',
          '毎週水曜日の午後四時から、学生会館の二階です。',
          '毎週水曜日の午前中に、教室の二階です。',
          '毎週金曜日の午後四時から、大学の食堂です。',
        ],
        optionsId: [
          'Setiap Senin sore, di lantai dua perpustakaan.',
          'Setiap Rabu mulai pukul 16.00, di lantai dua gedung kemahasiswaan.',
          'Setiap Rabu pagi, di ruang kelas lantai dua.',
          'Setiap Jumat mulai pukul 16.00, di kantin universitas.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「毎週水曜日の午後四時から五時三十分まで、学生会館の二階で集まります」(Setiap Rabu pukul 16.00–17.30 berkumpul di lantai dua gedung kemahasiswaan).',
      },
      {
        questionJp: 'このクラブのルールについて、ただしいのはどれですか。',
        questionId: 'Manakah pernyataan yang benar mengenai aturan klub ini?',
        options: [
          'いつも日本語だけで話さなければなりません。',
          'まちがえたら、英語で話しなおします。',
          'さいしょの三十分はテストをします。',
          'さいしょの四十五分は日本語、つぎの四十五分は英語で話します。',
        ],
        optionsId: [
          'Selalu harus berbicara hanya dalam bahasa Jepang.',
          'Jika salah, harus mengulang berbicara dalam bahasa Inggris.',
          'Tiga puluh menit pertama diadakan tes.',
          'Empat puluh lima menit pertama berbicara bahasa Jepang, lalu empat puluh lima menit berikutnya bahasa Inggris.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua dijelaskan 「さいしょの四十五分は日本語だけで話します。つぎの四十五分は英語だけで話します」(45 menit pertama hanya bahasa Jepang, 45 menit berikutnya hanya bahasa Inggris).',
      },
      {
        questionJp: '今週の水曜日に、わたしは英語で何を聞きましたか。',
        questionId: 'Pada Rabu minggu ini, apa yang ditanyakan penulis dalam bahasa Inggris?',
        options: [
          '日本語の文法のおぼえかたです。',
          'インドネシアのりょうりの作り方です。',
          '日本の旅行のおすすめの場所です。',
          '学生会館のつかいかたです。',
        ],
        optionsId: [
          'Cara menghafal tata bahasa Jepang.',
          'Cara membuat masakan Indonesia.',
          'Tempat wisata rekomendasi di Jepang.',
          'Cara menggunakan gedung kemahasiswaan.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「そのあと、英語で日本の旅行のおすすめの場所を聞きました」(Setelah itu, saya menanyakan tempat wisata rekomendasi di Jepang dalam bahasa Inggris).',
      },
    ],
    level: 'medium',
  },
];
