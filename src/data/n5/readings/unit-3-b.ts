import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_3_B: QuizReadingRaw[] = [
  // 1
  {
    title: 'Belajar Kelompok Sebelum Ujian',
    titleJp: 'テストのまえのべんきょうかい',
    paragraphs: [
      {
        jp: 'らいしゅうの火ようびに、日本語とえいごのテストがあります。だから、きょうの午後、わたしは友達のケンさんとリナさんと学校のいりぐちの前で会いました。三人でちかくのとしょかんへ行って、いっしょにべんきょうすることにしました。としょかんの二かいには大きいテーブルがあって、とてもしずかです。テストの前に一人でべんきょうするより、みんなでべんきょうするほうがたのしいと思います。',
        id: 'Hari Selasa minggu depan, ada ujian bahasa Jepang dan bahasa Inggris. Oleh karena itu, siang ini saya bertemu dengan teman saya Ken dan Rina di depan pintu sekolah. Kami bertiga memutuskan pergi ke perpustakaan dekat situ untuk belajar bersama. Di lantai dua perpustakaan ada meja yang besar dan suasananya sangat tenang. Menurut saya, belajar bersama-sama sebelum ujian lebih menyenangkan daripada belajar sendirian.',
      },
      {
        jp: 'まず、二時から三時半まで日本語のかんじとぶんぽうをべんきょうしました。ケンさんはかんじがとてもじょうずなので、わたしたちに書きかたをおしえてくれました。わたしはノートに新しいかんじを何回も書いて、おぼえました。わからないことばがあるとき、リナさんがかばんからじしょを出して、しらべてくれました。三人でたすけあうので、むずかしいもんだいもよくわかりました。',
        id: 'Pertama, dari pukul dua sampai pukul setengah empat kami belajar kanji dan tata bahasa Jepang. Karena Ken sangat pandai kanji, ia mengajari kami cara menulisnya. Saya menulis kanji-kanji baru berkali-kali di buku catatan untuk menghafalnya. Ketika ada kata yang tidak dimengerti, Rina mengeluarkan kamus dari tasnya dan mencarikannya untuk kami. Karena kami bertiga saling membantu, soal-soal yang sulit pun menjadi mudah dipahami.',
      },
      {
        jp: '三時半から三十分ぐらいやすんで、つぎはえいごのしゅくだいとテストのれんしゅうをしました。リナさんはえいごがとくいなので、よみかたをはっきりおしえてくれました。五時ごろ、べんきょうがおわって、みんなでえきの前のパンやへ行きました。あたたかいパンを食べながら、らいしゅうのテストについて話しました。きょうのべんきょうかいはとてもやくに立ったので、またしたいです。',
        id: 'Mulai pukul setengah empat kami beristirahat sekitar tiga puluh menit, lalu berikutnya mengerjakan PR bahasa Inggris dan latihan ujian. Karena Rina mahir bahasa Inggris, ia mengajari kami cara membacanya dengan jelas. Sekitar pukul lima, belajar selesai dan kami semua pergi ke toko roti di depan stasiun. Sambil makan roti hangat, kami berbincang tentang ujian minggu depan. Belajar kelompok hari ini sangat bermanfaat, jadi saya ingin melakukannya lagi.',
      },
    ],
    questions: [
      {
        questionJp: '三人はどこでべんきょうしましたか。',
        questionId: 'Di mana mereka bertiga belajar?',
        options: [
          'としょかんの二かいでべんきょうしました。',
          '学校のきょうしつでべんきょうしました。',
          'えきの前のパンやでべんきょうしました。',
          'ケンさんのうちでべんきょうしました。',
        ],
        optionsId: [
          'Belajar di lantai dua perpustakaan.',
          'Belajar di ruang kelas sekolah.',
          'Belajar di toko roti depan stasiun.',
          'Belajar di rumah Ken.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf 1 disebutkan bahwa mereka pergi ke perpustakaan dekat sekolah yang di lantai duanya ada meja besar dan tenang.',
      },
      {
        questionJp: 'リナさんはどんなことがとくいですか。',
        questionId: 'Bidang apa yang dikuasai oleh Rina?',
        options: [
          '日本語のかんじ',
          'パンを作ること',
          'えいご',
          'ノートを書くこと',
        ],
        optionsId: [
          'Kanji bahasa Jepang',
          'Membuat roti',
          'Bahasa Inggris',
          'Menulis catatan',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf 3 disebutkan 「リナさんはえいごがとくいなので」(karena Rina mahir bahasa Inggris).',
      },
      {
        questionJp: 'テストはいつありますか。',
        questionId: 'Kapan ujiannya diadakan?',
        options: [
          'きょうの午後',
          'らいしゅうの火ようび',
          'あしたの朝',
          'らいしゅうの金ようび',
        ],
        optionsId: [
          'Siang hari ini',
          'Hari Selasa minggu depan',
          'Besok pagi',
          'Hari Jumat minggu depan',
        ],
        answerIdx: 1,
        exp: 'Kalimat pertama paragraf 1 menyatakan 「らいしゅうの火ようびに、日本語とえいごのテストがあります。」',
      },
    ],
    level: 'medium',
  },

  // 2
  {
    title: 'Kamus Kertas dan Kamus Elektronik',
    titleJp: 'かみのじしょとでんしじしょ',
    paragraphs: [
      {
        jp: 'わたしは日本語のクラスでまいにち新しいことばをならいます。きょうしつには、かみのじしょをつかう人も、でんしじしょをつかう人もいます。わたしも二つとももっていますが、ばしょによってつかいわけています。それぞれにいいところがあるので、どちらもたいせつだと思います。きょうは、この二つのじしょをくらべてみます。',
        id: 'Saya mempelajari kata-kata baru setiap hari di kelas bahasa Jepang. Di ruang kelas, ada orang yang memakai kamus kertas dan ada juga yang memakai kamus elektronik. Saya sendiri memiliki keduanya, tetapi saya memakainya bergantian tergantung tempatnya. Karena masing-masing memiliki kelebihan, menurut saya keduanya sama-sama penting. Hari ini, saya akan membandingkan kedua kamus ini.',
      },
      {
        jp: 'でんしじしょはとても小さくてかるいので、かばんに入れて学校へもっていくのにべんりです。ことばをさがすのもはやくて、れいぶんもたくさん出てきます。それに、おとをきくことができるので、ただしいはつおんのれんしゅうにもなります。ただ、でんしじしょはねだんが少し高いです。でんちがなくなるとつかえなくなるのも、少しふべんです。',
        id: 'Kamus elektronik sangat kecil dan ringan, sehingga praktis dimasukkan ke tas dan dibawa ke sekolah. Mencari kata juga cepat, dan banyak contoh kalimat yang muncul. Selain itu, karena bisa mendengarkan suaranya, itu juga berguna untuk latihan pelafalan yang benar. Hanya saja, harga kamus elektronik agak mahal. Tidak bisa dipakai kalau baterainya habis juga agak merepotkan.',
      },
      {
        jp: 'いっぽう、かみのじしょは重くて大きいですが、うちでゆっくりべんきょうするときにとてもいいです。ページをめくると、さがしたことばのとなりにあることばも目に入ります。たいせつなことばの下に赤いえんぴつで線をひくこともできます。わたしは学校ではでんしじしょをつかって、うちでしゅくだいをするときはかみのじしょをつかっています。みなさんはどちらのじしょがすきですか。',
        id: 'Di sisi lain, kamus kertas berat dan besar, tetapi sangat bagus saat belajar dengan santai di rumah. Saat membalik halaman, kata yang ada di sebelah kata yang dicari juga ikut terlihat. Saya juga bisa menggarisbawahi kata penting dengan pensil merah. Saya memakai kamus elektronik di sekolah, dan memakai kamus kertas saat mengerjakan PR di rumah. Kalian semua lebih suka kamus yang mana?',
      },
    ],
    questions: [
      {
        questionJp: 'でんしじしょのいいところはどれですか。',
        questionId: 'Manakah yang merupakan kelebihan kamus elektronik?',
        options: [
          'ねだんがとてもやすいこと',
          'かるくて、ことばをはやくさがせること',
          '赤いえんぴつで線をひけること',
          'でんちがいらないこと',
        ],
        optionsId: [
          'Harganya sangat murah',
          'Ringan dan bisa mencari kata dengan cepat',
          'Bisa menggarisbawahi dengan pensil merah',
          'Tidak memerlukan baterai',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menjelaskan kamus elektronik kecil, ringan, cepat mencari kata, dan dapat mengeluarkan suara pelafalan.',
      },
      {
        questionJp: 'わたしはうちでしゅくだいをするとき、どのじしょをつかいますか。',
        questionId: 'Saat mengerjakan PR di rumah, kamus mana yang saya pakai?',
        options: [
          'でんしじしょだけつかいます。',
          '学校のじしょをかります。',
          'じしょをつかいません。',
          'かみのじしょをつかいます。',
        ],
        optionsId: [
          'Hanya memakai kamus elektronik.',
          'Meminjam kamus sekolah.',
          'Tidak memakai kamus.',
          'Memakai kamus kertas.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyatakan 「うちでしゅくだいをするときはかみのじしょをつかっています。」',
      },
      {
        questionJp: 'かみのじしょについて、ただしいのはどれですか。',
        questionId: 'Pernyataan manakah yang benar tentang kamus kertas?',
        options: [
          'さがしたことばのとなりにあることばも見ることができます。',
          'とても小さくて、かばんに入れやすいです。',
          'ことばのおとをきくことができます。',
          'でんちがなくなるとつかえません。',
        ],
        optionsId: [
          'Bisa juga melihat kata yang ada di sebelah kata yang dicari.',
          'Sangat kecil dan mudah dimasukkan ke tas.',
          'Bisa mendengarkan suara katanya.',
          'Tidak bisa dipakai jika baterai habis.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyebutkan 「ページをめくると、さがしたことばのとなりにあることばも目に入ります。」',
      },
    ],
    level: 'medium',
  },

  // 3
  {
    title: 'Email untuk Ibu Guru Tanaka',
    titleJp: 'たなかせんせいへのメール',
    paragraphs: [
      {
        jp: 'たなか先生、こんにちは。日本語クラスBのディナです。きのうはねつがあって、学校のじゅぎょうを休みました。ごめいわくをかけて、すみませんでした。きょうはくすりを飲んでよくねたので、もうげんきになりました。',
        id: 'Halo Ibu Guru Tanaka. Saya Dina dari kelas Bahasa Jepang B. Kemarin saya demam, sehingga saya absen dari pelajaran di sekolah. Mohon maaf telah merepotkan. Hari ini karena sudah minum obat dan tidur nyenyak, saya sudah sembuh.',
      },
      {
        jp: 'きのうのじゅぎょうについて、二つしつもんがあります。一つめは、しゅくだいについてです。友達にききましたが、きょうかしょの五十ページのれんしゅうをして、あした出すとわかりました。かんじのプリントもありますか。もしあったら、あしたの朝、先生からもらいたいです。',
        id: 'Saya punya dua pertanyaan tentang pelajaran kemarin. Pertama, tentang PR. Saya sudah bertanya kepada teman dan tahu bahwa latihan halaman 50 buku pelajaran harus dikerjakan dan dikumpulkan besok. Apakah ada lembar soal kanji juga? Jika ada, besok pagi saya ingin memintanya dari Ibu Guru.',
      },
      {
        jp: '二つめは、あしたのきょうしつについてです。いつもは二かいの203きょうしつですが、今週の水ようびはちがうへやだと聞きました。三かいの301きょうしつでいいですか。おいそがしいところすみませんが、おへんじをまっております。あしたもよろしくおねがいします。',
        id: 'Kedua, tentang ruang kelas besok. Biasanya di ruang kelas 203 lantai dua, tetapi saya dengar hari Rabu minggu ini ruangannya berbeda. Apakah benar di ruang kelas 301 lantai tiga? Mohon maaf mengganggu di tengah kesibukan, saya menunggu balasannya. Mohon bimbingannya besok.',
      },
    ],
    questions: [
      {
        questionJp: 'ディナさんはどうしてきのう学校を休みましたか。',
        questionId: 'Mengapa Dina absen sekolah kemarin?',
        options: [
          'しゅくだいをわすれたからです。',
          'きょうしつがわからなかったからです。',
          'ねつがあったからです。',
          '友達とあそびに行ったからです。',
        ],
        optionsId: [
          'Karena lupa mengerjakan PR.',
          'Karena tidak tahu ruang kelasnya.',
          'Karena demam.',
          'Karena pergi bermain bersama teman.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menyebutkan 「きのうはねつがあって、学校のじゅぎょうを休みました。」',
      },
      {
        questionJp: 'ディナさんが友達にきいてわかったことは何ですか。',
        questionId: 'Apa yang diketahui Dina setelah bertanya kepada temannya?',
        options: [
          'きょうかしょの五十ページのしゅくだいがあること',
          'かんじのプリントがないこと',
          'あしたテストがあること',
          '先生がきょう休んでいること',
        ],
        optionsId: [
          'Ada PR halaman 50 buku pelajaran',
          'Tidak ada lembar soal kanji',
          'Besok ada ujian',
          'Ibu Guru hari ini sedang absen',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menjelaskan Dina bertanya kepada teman dan mengetahui ada latihan halaman 50 buku pelajaran yang dikumpulkan besok.',
      },
      {
        questionJp: 'ディナさんのクラスはいつもどのきょうしつでじゅぎょうをしますか。',
        questionId: 'Di ruang kelas mana kelas Dina biasanya belajar?',
        options: [
          '一かいの103きょうしつ',
          '三かいの301きょうしつ',
          '三かいの302きょうしつ',
          '二かいの203きょうしつ',
        ],
        optionsId: [
          'Ruang kelas 103 lantai satu',
          'Ruang kelas 301 lantai tiga',
          'Ruang kelas 302 lantai tiga',
          'Ruang kelas 203 lantai dua',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyatakan 「いつもは二かいの203きょうしつですが」 (biasanya di ruang kelas 203 lantai dua).',
      },
    ],
    level: 'medium',
  },

  // 4
  {
    title: 'Meminjam Buku di Perpustakaan Universitas',
    titleJp: 'だいがくのとしょかんでほんをかりる',
    paragraphs: [
      {
        jp: 'わたしは四月からだいがく生になりました。きょう、はじめてだいがくの大きいとしょかんへ行きました。一かいから四かいまで本がたくさんあって、とてもおどろきました。にほんごの本も、えいごの本も、ざっしもいろいろあります。うけつけの人にきいて、としょかんのカードを作ってもらいました。',
        id: 'Sejak bulan April saya menjadi mahasiswa. Hari ini, untuk pertama kalinya saya masuk melewati pintu gerbang dan pergi ke perpustakaan universitas yang besar. Dari lantai satu sampai lantai empat ada banyak sekali buku sehingga saya sangat terkejut. Ada buku bahasa Jepang, buku bahasa Inggris, dan berbagai macam majalah. Saya bertanya kepada petugas resepsionis dan dibuatkan kartu perpustakaan.',
      },
      {
        jp: 'カードがあれば、いちどに五さつまで本をかりることができます。かりるきかんは二しゅうかんです。わたしは二かいの日本語のコーナーへ行って、かんたんな日本語のものがたりを二さつえらびました。それから、三かいでえいごのじしょも一さつかりました。本のばしょがわからなかったとき、としょかんの人がしんせつに案内してくれました。',
        id: 'Jika punya kartu, saya bisa meminjam hingga lima buku sekaligus. Masa peminjamannya adalah dua minggu. Saya pergi ke sudut bahasa Jepang di lantai dua dan memilih dua buku cerita bahasa Jepang yang sederhana. Kemudian, di lantai tiga saya juga meminjam satu kamus bahasa Inggris. Ketika saya tidak tahu letak bukunya, petugas perpustakaan memandu saya dengan ramah.',
      },
      {
        jp: 'うけつけでカードと本を出して、てつづきはおわりました。かえす日はらいげつの十日だとおしえてもらいました。としょかんにはパソコンもあるし、しずかなせきもたくさんあります。これからまいしゅうここへ来て、たくさん本を読みたいと思います。だいがくでのべんきょうがとてもたのしみです。',
        id: 'Saya menyerahkan kartu dan buku di resepsionis, dan prosedurnya pun selesai. Saya diberi tahu bahwa tanggal pengembaliannya adalah tanggal 10 bulan depan. Di perpustakaan ada komputer juga, dan ada banyak kursi yang tenang. Mulai sekarang saya ingin datang ke sini setiap minggu dan membaca banyak buku. Saya sangat menantikan belajar di universitas.',
      },
    ],
    questions: [
      {
        questionJp: 'このとしょかんでは、いちどに何さつまで本をかりることができますか。',
        questionId: 'Di perpustakaan ini, maksimal berapa buku yang boleh dipinjam sekaligus?',
        options: [
          '二さつまで',
          '三さつまで',
          '四さつまで',
          '五さつまで',
        ],
        optionsId: [
          'Sampai 2 buku',
          'Sampai 3 buku',
          'Sampai 4 buku',
          'Sampai 5 buku',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyebutkan 「カードがあれば、いちどに五さつまで本をかりることができます。」',
      },
      {
        questionJp: 'わたしはきょう、ぜんぶで何さつ本をかりましたか。',
        questionId: 'Hari ini saya meminjam berapa buku semuanya?',
        options: [
          '二さつ',
          '三さつ',
          '四さつ',
          '五さつ',
        ],
        optionsId: [
          '2 buku',
          '3 buku',
          '4 buku',
          '5 buku',
        ],
        answerIdx: 1,
        exp: 'Saya meminjam 2 buku cerita bahasa Jepang di lantai 2 dan 1 kamus bahasa Inggris di lantai 3, jadi totalnya 3 buku.',
      },
      {
        questionJp: '本はいつまでにかえさなければなりませんか。',
        questionId: 'Kapan paling lambat buku-buku itu harus dikembalikan?',
        options: [
          'あしたまで',
          'らいしゅうの月ようびまで',
          'らいげつの十日まで',
          '四月の一日まで',
        ],
        optionsId: [
          'Sampai besok',
          'Sampai hari Senin minggu depan',
          'Sampai tanggal 10 bulan depan',
          'Sampai tanggal 1 April',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyatakan 「かえす日はらいげつの十日だとおしえてもらいました。」',
      },
    ],
    level: 'medium',
  },

  // 5
  {
    title: 'Alat Tulis Favorit di Tempat Pensil',
    titleJp: 'ふでばこのなかのすきなぶんぼうぐ',
    paragraphs: [
      {
        jp: 'わたしはぶんぼうぐがだいすきです。ふでばこの中には、えんぴつ、ボールペン、けしゴム、じょうぎなどが入っています。じゅぎょうのとき、きれいなぶんぼうぐをつかうと、べんきょうがもっとたのしくなります。とくに、先月ぶんぼうぐやで買った青いボールペンがいちばんのおきにいりです。とても書きやすくて、手がいたくなりません。',
        id: 'Saya sangat menyukai alat tulis. Di dalam tempat pensil saya ada pensil, pulpen, penghapus, penggaris, dan lain-lain. Saat pelajaran, kalau memakai alat tulis yang bagus, belajar menjadi lebih menyenangkan. Terutama pulpen biru yang saya beli di toko alat tulis bulan lalu adalah favorit nomor satu saya. Sangat enak dipakai menulis dan tangan tidak menjadi sakit.',
      },
      {
        jp: 'ノートをとるとき、わたしはえんぴつとボールペンをつかいわけています。かんじのれんしゅうをするときは、よくまちがえるのでえんぴつとけしゴムをつかいます。この白いけしゴムは小さくて、こまかい字もきれいにけすことができます。いっぽう、大切なぶんぽうやテストに出るところは、赤や青のボールペンでノートに書きます。いろがあると、あとで見るときにすぐわかります。',
        id: 'Saat mencatat, saya membedakan penggunaan pensil dan pulpen. Saat berlatih kanji, karena sering salah, saya memakai pensil dan penghapus. Penghapus putih ini kecil dan bisa menghapus huruf yang kecil-kecil dengan bersih. Di sisi lain, tata bahasa penting dan bagian yang keluar di ujian saya tulis di buku catatan dengan pulpen merah atau biru. Kalau ada warnanya, langsung mudah terlihat saat dibaca lagi nanti.',
      },
      {
        jp: 'きのう、となりのせきのアリさんがけしゴムをわすれてこまっていました。だから、わたしの白いけしゴムをかしてあげました。アリさんは「とてもけしやすいね」と言って、よろこんでくれました。わたしもあたらしいノートを買ったら、またきれいな字で書きたいと思います。これからもぶんぼうぐをたいせつにつかいます。',
        id: 'Kemarin, Ari yang duduk di kursi sebelah lupa membawa penghapus dan kebingungan. Karena itu, saya meminjamkan penghapus putih saya kepadanya. Ari berkata, "Enak sekali dipakai menghapus ya," dan merasa senang. Kalau saya membeli buku catatan baru lagi, saya ingin menulis dengan tulisan yang rapi. Mulai sekarang pun saya akan menjaga alat tulis dengan baik.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしのいちばんすきなぶんぼうぐは何ですか。',
        questionId: 'Apa alat tulis yang paling saya sukai?',
        options: [
          '先月買った青いボールペン',
          '白いけしゴム',
          '赤いボールペン',
          '新しいえんぴつ',
        ],
        optionsId: [
          'Pulpen biru yang dibeli bulan lalu',
          'Penghapus putih',
          'Pulpen merah',
          'Pensil baru',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyatakan 「先月ぶんぼうぐやで買った青いボールペンがいちばんのおきにいりです。」',
      },
      {
        questionJp: 'わたしはどうしてかんじのれんしゅうにえんぴつをつかいますか。',
        questionId: 'Mengapa saya memakai pensil untuk latihan kanji?',
        options: [
          'ボールペンがないからです。',
          '先生がえんぴつをつかうように言ったからです。',
          'えんぴつのほうが安いからです。',
          'よくまちがえるので、けしゴムでけしたいからです。',
        ],
        optionsId: [
          'Karena tidak punya pulpen.',
          'Karena guru menyuruh memakai pensil.',
          'Karena pensil lebih murah.',
          'Karena sering salah sehingga ingin menghapusnya dengan penghapus.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menjelaskan 「かんじのれんしゅうをするときは、よくまちがえるのでえんぴつとけしゴムをつかいます。」',
      },
      {
        questionJp: 'きのう、アリさんに何をかしてあげましたか。',
        questionId: 'Kemarin, apa yang saya pinjamkan kepada Ari?',
        options: [
          '青いボールペン',
          '白いけしゴム',
          '日本語のノート',
          'じょうぎ',
        ],
        optionsId: [
          'Pulpen biru',
          'Penghapus putih',
          'Buku catatan bahasa Jepang',
          'Penggaris',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyebutkan 「わたしの白いけしゴムをかしてあげました。」',
      },
    ],
    level: 'medium',
  },

  // 6
  {
    title: 'Surat dari Teman di Jepang',
    titleJp: 'にほんのともだちからのてがみ',
    paragraphs: [
      {
        jp: 'きょう、日本にいる友達のユキさんからてがみがとどきました。ユキさんは去年までインドネシアの学校にいましたが、今年から東京のだいがくでべんきょうしています。てがみはぜんぶやさしい日本語で書いてありました。わたしはじしょを少しつかいながら、さいごまでぜんぶ読むことができました。とてもうれしかったです。',
        id: 'Hari ini, datang surat dari teman saya Yuki yang berada di Jepang. Yuki bersekolah di Indonesia sampai tahun lalu, tetapi mulai tahun ini ia belajar di universitas di Tokyo. Surat itu seluruhnya ditulis dalam bahasa Jepang yang mudah. Sambil sedikit memakai kamus, saya bisa membaca semuanya sampai akhir. Saya sangat senang.',
      },
      {
        jp: 'てがみによると、ユキさんのだいがくでは月ようびから金ようびまでえいごとれきしのじゅぎょうがあるそうです。だいがくのきょうしつはとても広くて、百人ぐらいのがくせいがいるクラスもあるそうです。でも、えいごのクラスは十五人だけなので、先生にしつもんしやすいと書いてありました。ユキさんはまいにちとしょかんでしゅくだいをしてから、うちへかえるそうです。',
        id: 'Menurut suratnya, di universitas Yuki ada kelas bahasa Inggris dan sejarah dari Senin sampai Jumat. Ruang kelas universitasnya sangat luas, bahkan ada kelas yang mahasiswanya sekitar seratus orang. Namun, tertulis bahwa kelas bahasa Inggris hanya berjumlah lima belas orang sehingga mudah bertanya kepada dosen. Katanya, Yuki setiap hari mengerjakan PR di perpustakaan sebelum pulang ke rumah.',
      },
      {
        jp: 'てがみのさいごに、「なつやすみにインドネシアへあそびに行きたいです。そのとき、日本語でたくさん話しましょう」と書いてありました。わたしもきょうの夜、ユキさんにへんじを書こうと思います。きれいなびんせんと黒のボールペンをじゅんびしました。わたしの日本語がじょうずになったとわかってもらえたら、うれしいです。',
        id: 'Di akhir surat tertulis, "Liburan musim panas nanti saya ingin main ke Indonesia. Saat itu, mari kita banyak mengobrol dalam bahasa Jepang." Malam ini saya juga berencana menulis balasan untuk Yuki. Saya sudah menyiapkan kertas surat yang bagus dan pulpen hitam. Saya akan senang jika ia tahu bahwa bahasa Jepang saya sudah semakin mahir.',
      },
    ],
    questions: [
      {
        questionJp: 'ユキさんは今どこでべんきょうしていますか。',
        questionId: 'Di mana Yuki belajar sekarang?',
        options: [
          'インドネシアの学校',
          '大阪のこうこう',
          '東京のだいがく',
          'インドネシアのだいがく',
        ],
        optionsId: [
          'Sekolah di Indonesia',
          'SMA di Osaka',
          'Universitas di Tokyo',
          'Universitas di Indonesia',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menyebutkan 「今年から東京のだいがくでべんきょうしています。」',
      },
      {
        questionJp: 'ユキさんのえいごのクラスはどうしてしつもんしやすいですか。',
        questionId: 'Mengapa mudah bertanya di kelas bahasa Inggris Yuki?',
        options: [
          'きょうしつが広いからです。',
          'がくせいが十五人だけだからです。',
          'じゅぎょうがまいにちないからです。',
          '先生がインドネシア人だからです。',
        ],
        optionsId: [
          'Karena ruang kelasnya luas.',
          'Karena mahasiswanya hanya 15 orang.',
          'Karena tidak ada pelajaran setiap hari.',
          'Karena dosennya orang Indonesia.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyebutkan 「えいごのクラスは十五人だけなので、先生にしつもんしやすいと書いてありました。」',
      },
      {
        questionJp: 'わたしはいつユキさんにへんじを書きますか。',
        questionId: 'Kapan saya akan menulis balasan untuk Yuki?',
        options: [
          'きょうの夜',
          'あしたの朝',
          'なつやすみ',
          'らいしゅうの日ようび',
        ],
        optionsId: [
          'Malam hari ini',
          'Besok pagi',
          'Liburan musim panas',
          'Hari Minggu minggu depan',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyatakan 「わたしもきょうの夜、ユキさんにへんじを書こうと思います。」',
      },
    ],
    level: 'medium',
  },

  // 7
  {
    title: 'Menghafal Seratus Kanji Bersama',
    titleJp: 'いっしょにひゃくのかんじをおぼえる',
    paragraphs: [
      {
        jp: '日本語のべんきょうの中で、かんじをおぼえるのは少しむずかしいです。でも、わたしのクラスでは、らいげつのテストまでに百のかんじをおぼえなければなりません。一人だとなかなかおぼえられないので、クラスメートのブディさんといっしょにれんしゅうすることにしました。わたしたちはまいにち朝八時にきょうしつへ来て、じゅぎょうの前に三十分べんきょうします。',
        id: 'Dalam belajar bahasa Jepang, menghafal kanji agak sulit. Namun, di kelas saya, kami harus menghafal seratus kanji sebelum ujian bulan depan. Karena kalau sendirian sulit menghafalnya, saya memutuskan berlatih bersama teman sekelas saya, Budi. Kami datang ke ruang kelas setiap pagi pukul delapan dan belajar tiga puluh menit sebelum pelajaran dimulai.',
      },
      {
        jp: 'わたしたちは小さいカードにかんじを書いて、れんしゅうしています。カードのまえにかんじを書いて、うしろによみかたと意味を書きます。一日に五つの新しいかんじをおぼえることにしました。ブディさんがカードを見せて、わたしがよみかたをこたえます。つぎに、わたしがカードを見せて、ブディさんがノートにかんじを書きます。',
        id: 'Kami menulis kanji di kartu kecil dan berlatih. Di bagian depan kartu kami menulis kanjinya, dan di bagian belakang kami menulis cara baca dan artinya. Kami memutuskan menghafal lima kanji baru dalam sehari. Budi menunjukkan kartu, lalu saya menjawab cara bacanya. Berikutnya, saya menunjukkan kartu, lalu Budi menulis kanjinya di buku catatan.',
      },
      {
        jp: 'このほうほうを二しゅうかんつづけたら、もう七十のかんじをおぼえることができました。ゲームみたいでたのしいので、朝のべんきょうがぜんぜんいやではありません。まちがえたかんじは、赤いペンでしるしをつけて、なんかいもれんしゅうします。テストの日まであと二しゅうかんありますから、きっと百のかんじがぜんぶおぼえられると思います。',
        id: 'Setelah melanjutkan cara ini selama dua minggu, kami sudah berhasil menghafal tujuh puluh kanji. Karena menyenangkan seperti permainan, belajar di pagi hari sama sekali tidak terasa membosankan. Kanji yang salah kami beri tanda dengan pulpen merah dan kami latih berkali-kali. Karena masih ada dua minggu lagi sampai hari ujian, saya yakin kami pasti bisa menghafal semua seratus kanji.',
      },
    ],
    questions: [
      {
        questionJp: '二人はまいにちいつかんじをれんしゅうしますか。',
        questionId: 'Kapan mereka berdua berlatih kanji setiap hari?',
        options: [
          'じゅぎょうのあと',
          'ひるやすみのとき',
          '夜八時から',
          '朝八時から三十分',
        ],
        optionsId: [
          'Setelah pelajaran selesai',
          'Saat istirahat siang',
          'Mulai pukul delapan malam',
          'Mulai pukul delapan pagi selama tiga puluh menit',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menyatakan 「まいにち朝八時にきょうしつへ来て、じゅぎょうの前に三十分べんきょうします。」',
      },
      {
        questionJp: 'カードのうしろには何を書きますか。',
        questionId: 'Apa yang ditulis di bagian belakang kartu?',
        options: [
          'かんじのよみかたと意味',
          'かんじだけ',
          'テストの日づけ',
          '二人のなまえ',
        ],
        optionsId: [
          'Cara baca dan arti kanji',
          'Hanya kanjinya',
          'Tanggal ujian',
          'Nama mereka berdua',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menyebutkan 「カードのまえにかんじを書いて、うしろによみかたと意味を書きます。」',
      },
      {
        questionJp: '二人は今、いくつのかんじをおぼえましたか。',
        questionId: 'Berapa kanji yang sudah mereka hafal sekarang?',
        options: [
          '五つ',
          '五十',
          '七十',
          '百',
        ],
        optionsId: [
          '5',
          '50',
          '70',
          '100',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyatakan 「もう七十のかんじをおぼえることができました。」',
      },
    ],
    level: 'medium',
  },

  // 8
  {
    title: 'Ruang Kelas Baru dan Ruang Kelas Lama',
    titleJp: 'あたらしいきょうしつとふるいきょうしつ',
    paragraphs: [
      {
        jp: '今週から、わたしたちの日本語クラスは新しいきょうしつにうつりました。先週までは一かいの古いきょうしつでべんきょうしていましたが、今は三かいの新しいきょうしつです。三かいまでかいだんをのぼるのは少しつかれますが、新しいへやはとてもきれいです。まどが大きくて、へやの中がとてもあかるいです。',
        id: 'Mulai minggu ini, kelas bahasa Jepang kami pindah ke ruang kelas baru. Sampai minggu lalu kami belajar di ruang kelas lama di lantai satu, tetapi sekarang di ruang kelas baru di lantai tiga. Naik tangga sampai lantai tiga memang agak melelahkan, tetapi ruangan barunya sangat bersih. Jendelanya besar sehingga di dalam ruangan sangat terang.',
      },
      {
        jp: '古いきょうしつは少しせまくて、つくえといすが古かったです。それに、まどの外に大きい道があったので、くるまのおとがうるさいときがありました。でも、新しいきょうしつは三かいなので、とてもしずかです。先生のこえがよく聞こえるし、リスニングのれんしゅうもしやすくなりました。エアコンも新しいので、あつい日もすずしいです。',
        id: 'Ruang kelas lama agak sempit, serta meja dan kursinya sudah tua. Selain itu, karena di luar jendela ada jalan besar, kadang-kadang suara mobil berisik. Namun, karena ruang kelas baru ada di lantai tiga, suasananya sangat tenang. Suara guru terdengar jelas dan latihan mendengarkan pun menjadi lebih mudah. AC-nya juga baru sehingga hari yang panas pun tetap sejuk.',
      },
      {
        jp: 'ただ、古いきょうしつにもいいところがありました。一かいだったので、やすみ時間にじどうはんばいきやトイレへすぐ行けました。今は三かいから一かいまでおりなければなりません。それでも、クラスのみんなは新しいきょうしつのほうがずっとすきだと言っています。きれいなきょうしつで、これからもがんばってべんきょうしたいです。',
        id: 'Hanya saja, ruang kelas lama juga punya kelebihan. Karena di lantai satu, saat jam istirahat kami bisa segera pergi ke mesin penjual minuman atau toilet. Sekarang kami harus turun dari lantai tiga ke lantai satu. Meskipun begitu, semua teman sekelas berkata jauh lebih menyukai ruang kelas yang baru. Di ruang kelas yang bersih ini, saya ingin terus belajar dengan giat.',
      },
    ],
    questions: [
      {
        questionJp: '古いきょうしつはどうしてうるさいときがありましたか。',
        questionId: 'Mengapa ruang kelas lama kadang-kadang berisik?',
        options: [
          'エアコンのおとが大きいからです。',
          'まどの外に大きい道があって、くるまのおとが聞こえるからです。',
          'となりのクラスがうるさいからです。',
          'がくせいがとても多いからです。',
        ],
        optionsId: [
          'Karena suara AC-nya besar.',
          'Karena di luar jendela ada jalan besar dan suara mobil terdengar.',
          'Karena kelas sebelah berisik.',
          'Karena jumlah siswanya sangat banyak.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menjelaskan 「まどの外に大きい道があったので、くるまのおとがうるさいときがありました。」',
      },
      {
        questionJp: '新しいきょうしつについて、ただしいのはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang ruang kelas baru?',
        options: [
          '一かいにあって、とてもべんりです。',
          'まどが小さくて、少しくらいです。',
          '三かいにあって、しずかであかるいです。',
          'エアコンがないので、あついです。',
        ],
        optionsId: [
          'Ada di lantai satu dan sangat praktis.',
          'Jendelanya kecil dan agak gelap.',
          'Ada di lantai tiga, tenang, dan terang.',
          'Tidak ada AC sehingga panas.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 dan 2 menjelaskan ruang kelas baru ada di lantai 3, berjendela besar, terang, tenang, dan ber-AC baru.',
      },
      {
        questionJp: '古いきょうしつのいいところは何でしたか。',
        questionId: 'Apa kelebihan ruang kelas lama?',
        options: [
          'リスニングのれんしゅうがしやすいこと',
          'つくえといすが新しいこと',
          'へやがとても広いこと',
          'やすみ時間にトイレやじどうはんばいきへすぐ行けること',
        ],
        optionsId: [
          'Mudah untuk latihan mendengarkan',
          'Meja dan kursinya baru',
          'Ruangannya sangat luas',
          'Saat istirahat bisa segera pergi ke toilet atau mesin minuman',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyatakan 「一かいだったので、やすみ時間にじどうはんばいきやトイレへすぐ行けました。」',
      },
    ],
    level: 'medium',
  },

  // 9
  {
    title: 'Bertanya kepada Guru Setelah Pelajaran',
    titleJp: 'じゅぎょうのあとにせんせいにしつもんする',
    paragraphs: [
      {
        jp: 'きょうの日本語のじゅぎょうで、「〜てもいいですか」と「〜てはいけません」をならいました。先生のせつめいを聞きましたが、わたしは少しよくわかりませんでした。じゅぎょうのあいだに手をあげてしつもんしたかったですが、はずかしくてできませんでした。でも、わからないままうちへかえるのはよくないと思いました。だから、じゅぎょうがおわってから、先生のところへ行きました。',
        id: 'Pada pelajaran bahasa Jepang hari ini, kami belajar "~te mo ii desu ka" dan "~te wa ikemasen". Saya mendengarkan penjelasan guru, tetapi saya agak kurang paham. Selama pelajaran saya ingin mengangkat tangan untuk bertanya, tetapi saya malu sehingga tidak bisa melakukannya. Namun, saya pikir pulang ke rumah dalam keadaan tidak paham itu tidak baik. Oleh karena itu, setelah pelajaran selesai, saya pergi menemui guru.',
      },
      {
        jp: 'わたしは「先生、すみません。いま、少ししつもんしてもいいですか」と言いました。さとう先生はやさしくわらって、「はい、いいですよ。どこがわかりませんか」とこたえてくれました。わたしはノートを見せて、二つのぶんぽうのちがいを聞きました。先生はきょうしつのこくばんにわかりやすいれいぶんを三つ書いて、ゆっくりせつめいしてくれました。',
        id: 'Saya berkata, "Pak Guru, permisi. Bolehkah saya bertanya sebentar sekarang?" Pak Guru Sato tersenyum ramah dan menjawab, "Ya, boleh. Bagian mana yang tidak kamu pahami?" Saya menunjukkan buku catatan saya dan menanyakan perbedaan kedua tata bahasa itu. Pak Guru menulis tiga contoh kalimat yang mudah dipahami di papan tulis ruang kelas dan menjelaskannya pelan-pelan.',
      },
      {
        jp: '先生のれいぶんを読んだら、「あ、そういうことですか！」とすぐわかりました。それから、わたしも自分でれいぶんを二つ作って、先生に見てもらいました。先生は「とてもじょうずですよ。よくできましたね」とほめてくれました。しつもんしてほんとうによかったです。これからは、わからないことがあったらすぐ先生に聞こうと思います。',
        id: 'Begitu membaca contoh kalimat Pak Guru, saya langsung paham, "Oh, begitu rupanya!" Setelah itu, saya juga membuat dua contoh kalimat sendiri dan menunjukkannya kepada Pak Guru. Pak Guru memuji saya, "Bagus sekali. Kamu mengerjakannya dengan baik." Sungguh untung saya bertanya. Mulai sekarang, kalau ada hal yang tidak dimengerti, saya akan langsung bertanya kepada guru.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうしてじゅぎょうのあいだにしつもんしませんでしたか。',
        questionId: 'Mengapa saya tidak bertanya selama jam pelajaran?',
        options: [
          'はずかしかったからです。',
          'ぜんぶわかったからです。',
          '時間がなかったからです。',
          'ノートをわすれたからです。',
        ],
        optionsId: [
          'Karena malu.',
          'Karena sudah paham semuanya.',
          'Karena tidak ada waktu.',
          'Karena lupa membawa buku catatan.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan 「じゅぎょうのあいだに手をあげてしつもんしたかったですが、はずかしくてできませんでした。」',
      },
      {
        questionJp: 'さとう先生はどうやってせつめいしてくれましたか。',
        questionId: 'Bagaimana Pak Guru Sato menjelaskannya?',
        options: [
          'じしょをかしてくれました。',
          'こくばんにれいぶんを三つ書いて、ゆっくりせつめいしてくれました。',
          'あしたメールでおしえると言いました。',
          '友達に聞くように言いました。',
        ],
        optionsId: [
          'Meminjamkan kamus.',
          'Menulis tiga contoh kalimat di papan tulis dan menjelaskannya pelan-pelan.',
          'Mengatakan akan memberi tahu lewat email besok.',
          'Menyuruh bertanya kepada teman.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyatakan 「先生はきょうしつのこくばんにわかりやすいれいぶんを三つ書いて、ゆっくりせつめいしてくれました。」',
      },
      {
        questionJp: 'わたしはさいごに何をしましたか。',
        questionId: 'Apa yang saya lakukan pada akhirnya?',
        options: [
          'テストを受けました。',
          'こくばんをけしました。',
          'じゅぎょうを休みました。',
          '自分でれいぶんを二つ作って、先生に見てもらいました。',
        ],
        optionsId: [
          'Mengikuti ujian.',
          'Menghapus papan tulis.',
          'Absen dari pelajaran.',
          'Membuat dua contoh kalimat sendiri dan menunjukkannya kepada guru.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyatakan 「わたしも自分でれいぶんを二つ作って、先生に見てもらいました。」',
      },
    ],
    level: 'medium',
  },

  // 10
  {
    title: 'Buku Catatan Bahasa Jepang yang Hilang',
    titleJp: 'なくしたにほんごのノート',
    paragraphs: [
      {
        jp: 'きのうの夕方、うちへかえってからかばんの中を見ましたが、日本語のノートがありませんでした。そのノートには、三か月ぶんのたいせつなぶんぽうとかんじが書いてあります。あしたはテストがあるので、わたしはとてもこまりました。つくえの上やベッドの下もさがしましたが、どこにもありませんでした。きっと学校にわすれたと思いました。',
        id: 'Kemarin sore, setelah pulang ke rumah saya melihat isi tas, tetapi buku catatan bahasa Jepang saya tidak ada. Di buku catatan itu tertulis tata bahasa dan kanji penting selama tiga bulan. Karena besok ada ujian, saya sangat panik. Saya sudah mencari di atas meja dan di bawah tempat tidur, tetapi tidak ada di mana-mana. Saya pikir pasti tertinggal di sekolah.',
      },
      {
        jp: 'わたしはすぐクラスメートのミカさんにでんわをしました。ミカさんはまだ学校のとしょかんでべんきょうしていました。わたしは「すみませんが、わたしのきょうしつを見てくれませんか」とたのみました。ミカさんは「いいよ、すぐ見てくるね」と言って、きょうしつへ行ってくれました。わたしはうちでどきどきしながらまちました。',
        id: 'Saya segera menelepon teman sekelas saya, Mika. Mika saat itu masih belajar di perpustakaan sekolah. Saya meminta tolong, "Maaf, maukah kamu mengecek ruang kelas kita?" Mika menjawab, "Boleh, aku segera mengeceknya ya," lalu pergi ke ruang kelas. Saya menunggu di rumah dengan hati berdebar.',
      },
      {
        jp: '十分ぐらいしてから、ミカさんからでんわがありました。「つくえの中に赤いノートがあったよ！」とミカさんが言いました。わたしはほんとうにあんしんしました。ミカさんはわたしのうちのちかくにすんでいるので、かえりにノートをもってきてくれました。わたしはミカさんにおれいとして、おいしいおかしをあげました。',
        id: 'Sekitar sepuluh menit kemudian, ada telepon dari Mika. Mika berkata, "Ada buku catatan merah di dalam meja!" Saya benar-benar lega. Karena Mika tinggal dekat rumah saya, ia membawakan buku catatan itu sekalian pulang. Sebagai ucapan terima kasih, saya memberi Mika camilan yang enak.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしがでんわをしたとき、ミカさんはどこにいましたか。',
        questionId: 'Saat saya menelepon, Mika sedang berada di mana?',
        options: [
          'ミカさんのうち',
          'わたしのうち',
          '学校のとしょかん',
          'えきの前',
        ],
        optionsId: [
          'Rumah Mika',
          'Rumah saya',
          'Perpustakaan sekolah',
          'Depan stasiun',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan 「ミカさんはまだ学校のとしょかんでべんきょうしていました。」',
      },
      {
        questionJp: '日本語のノートはどこにありましたか。',
        questionId: 'Di mana buku catatan bahasa Jepang itu ditemukan?',
        options: [
          'かばんの中',
          'ベッドの下',
          'としょかんのテーブルの上',
          'きょうしつのつくえの中',
        ],
        optionsId: [
          'Di dalam tas',
          'Di bawah tempat tidur',
          'Di atas meja perpustakaan',
          'Di dalam laci meja ruang kelas',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyatakan 「つくえの中に赤いノートがあったよ！」 (setelah Mika mengecek ruang kelas).',
      },
      {
        questionJp: 'わたしはどうしてノートをさがしてこまっていましたか。',
        questionId: 'Mengapa saya sangat kesulitan saat mencari buku catatan itu?',
        options: [
          'あしたテストがあって、三か月ぶんのべんきょうが書いてあるからです。',
          '先生からかりたノートだからです。',
          'きのう買ったばかりの新しいノートだからです。',
          'ノートの中に電車のきっぷが入っているからです。',
        ],
        optionsId: [
          'Karena besok ada ujian dan di dalamnya tertulis catatan belajar tiga bulan.',
          'Karena itu buku catatan pinjaman dari guru.',
          'Karena itu buku catatan baru yang baru dibeli kemarin.',
          'Karena di dalam buku catatan ada tiket kereta.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menjelaskan buku catatan itu berisi catatan penting 3 bulan dan besok ada ujian.',
      },
    ],
    level: 'medium',
  },

  // 11
  {
    title: 'Belajar di Perpustakaan atau di Kafe',
    titleJp: 'としょかんとカフェ、どちらでべんきょうする？',
    paragraphs: [
      {
        jp: 'じゅぎょうがおわったあと、わたしはよく学校のそとでべんきょうします。いちばんよく行くのは、学校のとなりにあるとしょかんと、えきのちかくのカフェです。どちらのばしょもすきですが、その日のきぶんやべんきょうのないようでえらびます。友達にも「どこでべんきょうするのがいい？」とよく聞かれます。',
        id: 'Setelah pelajaran selesai, saya sering belajar di luar sekolah. Tempat yang paling sering saya datangi adalah perpustakaan di sebelah sekolah dan kafe dekat stasiun. Saya suka kedua tempat itu, tetapi saya memilihnya sesuai suasana hati hari itu dan materi belajarnya. Teman-teman juga sering bertanya kepada saya, "Enaknya belajar di mana ya?"',
      },
      {
        jp: 'テストの前や、むずかしいしゅくだいをするときは、としょかんへ行きます。としょかんはお金がかからないし、とてもしずかだからです。わからないことがあったら、としょかんのじしょや本をすぐ見ることができます。でも、としょかんの中ではコーヒーを飲んだり、友達と話したりしてはいけません。だから、ながい時間いると少しねむくなるときがあります。',
        id: 'Sebelum ujian atau saat mengerjakan PR yang sulit, saya pergi ke perpustakaan. Soalnya perpustakaan gratis dan sangat tenang. Kalau ada hal yang tidak dimengerti, saya bisa langsung melihat kamus atau buku di perpustakaan. Namun, di dalam perpustakaan tidak boleh minum kopi atau mengobrol dengan teman. Karena itu, kalau berada di sana lama-lama, kadang saya sedikit mengantuk.',
      },
      {
        jp: 'いっぽう、カフェは少しにぎやかですが、すきな飲み物を飲みながらべんきょうできます。おいしいコーヒーを飲むと、目がさめます。わたしはカフェでえいごのほんを読んだり、ノートをきれいにまとめたりします。ただ、どようびと日ようびはカフェがとてもこんでいるので、せきがありません。だから、しゅうまつはいつもとしょかんへ行くことにしています。',
        id: 'Di sisi lain, kafe memang agak ramai, tetapi saya bisa belajar sambil minum minuman kesukaan. Kalau minum kopi enak, rasa kantuk pun hilang. Di kafe saya membaca buku bahasa Inggris atau merapikan catatan. Hanya saja, pada hari Sabtu dan Minggu kafe sangat penuh sehingga tidak ada kursi. Oleh karena itu, pada akhir pekan saya selalu memutuskan pergi ke perpustakaan.',
      },
    ],
    questions: [
      {
        questionJp: 'としょかんの中でしてはいけないことは何ですか。',
        questionId: 'Apa yang tidak boleh dilakukan di dalam perpustakaan?',
        options: [
          'じしょを見ること',
          'コーヒーを飲んだり、友達と話したりすること',
          'しゅくだいをすること',
          'テストのべんきょうをすること',
        ],
        optionsId: [
          'Melihat kamus',
          'Minum kopi atau mengobrol dengan teman',
          'Mengerjakan PR',
          'Belajar untuk ujian',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyebutkan 「としょかんの中ではコーヒーを飲んだり、友達と話したりしてはいけません。」',
      },
      {
        questionJp: 'しゅうまつに、わたしはどこでべんきょうしますか。',
        questionId: 'Pada akhir pekan, di mana saya belajar?',
        options: [
          'としょかん',
          'えきのちかくのカフェ',
          '学校のきょうしつ',
          '友達のうち',
        ],
        optionsId: [
          'Perpustakaan',
          'Kafe dekat stasiun',
          'Ruang kelas sekolah',
          'Rumah teman',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyatakan 「しゅうまつはいつもとしょかんへ行くことにしています。」 karena kafe sangat penuh pada hari Sabtu dan Minggu.',
      },
      {
        questionJp: 'カフェのいいところとして書いてあるのはどれですか。',
        questionId: 'Manakah kelebihan kafe yang tertulis dalam cerita?',
        options: [
          'お金がかからないこと',
          'じしょがたくさんあること',
          'すきな飲み物を飲みながらべんきょうできること',
          'いつもとてもしずかなこと',
        ],
        optionsId: [
          'Tidak memerlukan biaya',
          'Ada banyak kamus',
          'Bisa belajar sambil minum minuman kesukaan',
          'Selalu sangat tenang',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyebutkan 「カフェは少しにぎやかですが、すきな飲み物を飲みながらべんきょうできます。」',
      },
    ],
    level: 'medium',
  },

  // 12
  {
    title: 'PR Bahasa Inggris dan Bahasa Jepang',
    titleJp: 'えいごとにほんごのしゅくだい',
    paragraphs: [
      {
        jp: 'きょうはどようびですが、わたしにはしゅくだいが二つあります。一つはえいごのさくぶんで、もう一つは日本語のかんじのプリントです。朝ごはんを食べてから、あにとリビングのテーブルでべんきょうをはじめました。あにはだいがくでえいごをべんきょうしているので、ときどきわたしにおしえてくれます。でも、あには日本語がわかりません。',
        id: 'Hari ini hari Sabtu, tetapi saya punya dua PR. Satu adalah karangan bahasa Inggris, dan satu lagi lembar latihan kanji bahasa Jepang. Setelah makan sarapan, saya mulai belajar bersama kakak laki-laki di meja ruang keluarga. Karena kakak belajar bahasa Inggris di universitas, kadang-kadang ia mengajari saya. Namun, kakak tidak mengerti bahasa Jepang.',
      },
      {
        jp: 'まず、えいごのさくぶんからやりました。テーマは「わたしのすきなたべもの」です。わたしはカレーライスについて十ぎょうぐらい書きました。わからないたんごをじしょでしらべたあと、あにに見てもらいました。あには「よく書けているよ。でも、ここのぶんぽうをなおしたほうがいいよ」としんせつにおしえてくれました。',
        id: 'Pertama, saya mengerjakan karangan bahasa Inggris lebih dulu. Temanya adalah "Makanan Kesukaan Saya". Saya menulis sekitar sepuluh baris tentang nasi kari. Setelah mencari kosakata yang tidak tahu di kamus, saya memperlihatkannya kepada kakak. Kakak memberi tahu dengan ramah, "Tulisannya sudah bagus. Tapi tata bahasa di bagian ini sebaiknya diperbaiki ya."',
      },
      {
        jp: 'えいごのしゅくだいは一時間ぐらいでおわりました。そのあと、日本語のかんじのプリントをやりました。日本語のしゅくだいのほうがかんじがたくさんあって、時間がかかりました。二時間ぐらいかかって、やっとぜんぶおわりました。たいへんでしたが、どようびのうちに二つともおわったので、あしたの日ようびはゆっくりあそべます。',
        id: 'PR bahasa Inggris selesai dalam waktu sekitar satu jam. Setelah itu, saya mengerjakan lembar latihan kanji bahasa Jepang. PR bahasa Jepang lebih banyak kanjinya sehingga memakan waktu lebih lama. Butuh sekitar dua jam sampai akhirnya semuanya selesai. Memang berat, tetapi karena keduanya selesai pada hari Sabtu, besok hari Minggu saya bisa bermain dengan santai.',
      },
    ],
    questions: [
      {
        questionJp: 'あにはどんなべんきょうをてつだってくれましたか。',
        questionId: 'Pelajaran apa yang dibantu oleh kakak laki-laki?',
        options: [
          '日本語のかんじ',
          '日本語のさくぶん',
          'カレーライスの作りかた',
          'えいごのさくぶん',
        ],
        optionsId: [
          'Kanji bahasa Jepang',
          'Karangan bahasa Jepang',
          'Cara membuat nasi kari',
          'Karangan bahasa Inggris',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menceritakan kakak memeriksa karangan bahasa Inggris saya dan membantu memperbaiki tata bahasanya.',
      },
      {
        questionJp: '二つのしゅくだいのうち、どちらのほうが時間がかかりましたか。',
        questionId: 'Di antara kedua PR, mana yang memakan waktu lebih lama?',
        options: [
          'えいごのしゅくだい',
          'どちらも同じ一時間',
          '日本語のしゅくだい',
          'まだおわっていません',
        ],
        optionsId: [
          'PR bahasa Inggris',
          'Keduanya sama-sama satu jam',
          'PR bahasa Jepang',
          'Belum selesai',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyatakan PR bahasa Inggris butuh sekitar 1 jam, sedangkan PR bahasa Jepang butuh sekitar 2 jam.',
      },
      {
        questionJp: 'わたしはあしたの日ようび、どうしますか。',
        questionId: 'Apa yang akan saya lakukan besok hari Minggu?',
        options: [
          '日本語のプリントをやります。',
          'ゆっくりあそびます。',
          'だいがくへ行きます。',
          'えいごのさくぶんを書きます。',
        ],
        optionsId: [
          'Mengerjakan lembar latihan bahasa Jepang.',
          'Bermain dengan santai.',
          'Pergi ke universitas.',
          'Menulis karangan bahasa Inggris.',
        ],
        answerIdx: 1,
        exp: 'Kalimat terakhir paragraf 3 menyatakan 「あしたの日ようびはゆっくりあそべます。」',
      },
    ],
    level: 'medium',
  },

  // 13
  {
    title: 'Hari Ujian Mendengarkan',
    titleJp: 'ちょうかいのテストのひ',
    paragraphs: [
      {
        jp: 'きょうはだいがくで日本語のちょうかいテストがありました。わたしは読むテストより、聞くテストのほうがにがてです。だから、きのうの夜はおそくまで日本語のニュースやかいわを聞いて、れんしゅうしました。きょうの朝は、テストにまにあうようにいつもより三十分はやくうちを出ました。きょうしつには、もうたくさんのクラスメートが来ていました。',
        id: 'Hari ini ada ujian mendengarkan bahasa Jepang di universitas. Saya lebih lemah dalam ujian mendengarkan daripada ujian membaca. Oleh karena itu, tadi malam saya berlatih mendengarkan berita dan percakapan bahasa Jepang sampai larut. Pagi ini, agar tidak terlambat ujian, saya berangkat dari rumah tiga puluh menit lebih awal dari biasanya. Di ruang kelas, sudah banyak teman sekelas yang datang.',
      },
      {
        jp: '九時にテストがはじまりました。つくえの上には、えんぴつとけしゴムだけをおきました。さいしょのもんだいはすこしはやくて、むずかしかったです。でも、メモをとりながらよく聞いたら、だんだんわかるようになりました。とくに、えきやレストランのかいわのもんだいは、じゅぎょうでれんしゅうしたことばが出たのでかんたんでした。',
        id: 'Pukul sembilan ujian dimulai. Di atas meja, saya hanya meletakkan pensil dan penghapus. Soal pertama agak cepat dan sulit. Namun, ketika saya mendengarkan baik-baik sambil membuat catatan, lama-kelamaan saya menjadi paham. Terutama soal percakapan di stasiun dan restoran mudah karena kata-kata yang sudah dilatih di kelas muncul di sana.',
      },
      {
        jp: '四十五分でテストはおわりました。テストのあと、友達のタカシさんと「どうだった？」と話しました。タカシさんも「さいしょはむずかしかったけど、さいごのほうはよくわかった」と言っていました。わたしはまえより聞く力がすこしついたと思います。つぎのテストでもっと高いてんをとるために、まいにち少しずつ聞くれんしゅうをつづけます。',
        id: 'Ujian selesai dalam empat puluh lima menit. Setelah ujian, saya mengobrol dengan teman saya Takashi, "Bagaimana tadi?" Takashi juga berkata, "Awalnya sulit, tapi bagian akhir cukup bisa dipahami." Menurut saya, kemampuan mendengarkan saya sedikit meningkat dibanding sebelumnya. Demi mendapat nilai lebih tinggi pada ujian berikutnya, saya akan terus berlatih mendengarkan sedikit demi sedikit setiap hari.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはきのうの夜、どんなれんしゅうをしましたか。',
        questionId: 'Latihan apa yang saya lakukan tadi malam?',
        options: [
          '日本語のニュースやかいわを聞きました。',
          'かんじを百回書きました。',
          '友達と電話で話しました。',
          'としょかんで本を読みました。',
        ],
        optionsId: [
          'Mendengarkan berita dan percakapan bahasa Jepang.',
          'Menulis kanji seratus kali.',
          'Berbicara di telepon dengan teman.',
          'Membaca buku di perpustakaan.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan 「きのうの夜はおそくまで日本語のニュースやかいわを聞いて、れんしゅうしました。」',
      },
      {
        questionJp: 'テストのとき、つくえの上に何をおきましたか。',
        questionId: 'Apa yang diletakkan di atas meja saat ujian?',
        options: [
          'じしょとノート',
          'ボールペンとじょうぎ',
          'えんぴつとけしゴムだけ',
          'きょうかしょとえんぴつ',
        ],
        optionsId: [
          'Kamus dan buku catatan',
          'Pulpen dan penggaris',
          'Hanya pensil dan penghapus',
          'Buku pelajaran dan pensil',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyatakan 「つくえの上には、えんぴつとけしゴムだけをおきました。」',
      },
      {
        questionJp: 'テストは何分間でしたか。',
        questionId: 'Berapa menit durasi ujiannya?',
        options: [
          '三十分間',
          '一時間',
          '九十分間',
          '四十五分間',
        ],
        optionsId: [
          '30 menit',
          '1 jam',
          '90 menit',
          '45 menit',
        ],
        answerIdx: 3,
        exp: 'Kalimat pertama paragraf 3 menyatakan 「四十五分でテストはおわりました。」',
      },
    ],
    level: 'medium',
  },

  // 14
  {
    title: 'Klub Percakapan Bahasa Jepang',
    titleJp: 'にほんごかいわのクラブ',
    paragraphs: [
      {
        jp: 'わたしの学校には、日本語かいわのクラブがあります。まいしゅう金ようびの午後四時から五時半まで、二かいの小さいきょうしつでかつどうします。メンバーはぜんぶで十二人いて、一年生から三年生までいろいろながくせいがいます。日本人のやまもと先生もときどき来てくれます。わたしは先月このクラブに入りました。',
        id: 'Di sekolah saya ada klub percakapan bahasa Jepang. Setiap hari Jumat dari pukul empat sore sampai setengah enam, kami berkegiatan di ruang kelas kecil di lantai dua. Anggotanya semuanya ada dua belas orang, terdiri dari berbagai siswa mulai dari kelas satu sampai kelas tiga. Pak Guru Yamamoto yang orang Jepang juga kadang-kadang ikut datang. Saya masuk klub ini bulan lalu.',
      },
      {
        jp: 'クラブの中では、できるだけ日本語だけで話すルールがあります。きょうのテーマは「しゅうまつにしたいこと」でした。まず、二人ずつのペアになって、十分ぐらい日本語で話しました。わたしのペアは三年生のハナさんでした。ハナさんはとてもはなしやすくて、わたしがことばにこまったとき、やさしくたすけてくれました。',
        id: 'Di dalam klub ada aturan untuk sebisa mungkin berbicara hanya dalam bahasa Jepang. Tema hari ini adalah "Hal yang Ingin Dilakukan pada Akhir Pekan". Pertama, kami berpasangan dua orang-dua orang dan berbicara bahasa Jepang selama sekitar sepuluh menit. Pasangan saya adalah Hana dari kelas tiga. Hana sangat enak diajak mengobrol, dan saat saya kesulitan mencari kata, ia membantu saya dengan ramah.',
      },
      {
        jp: 'そのあと、みんなで日本語のしりとりゲームをして、たくさんわらいました。クラブに入るまえは、日本語で話すのが少しこわかったです。でも、ここではまちがえてもだれもわらわないので、あんしんして話せます。クラブの時間は一しゅうかんの中でいちばんたのしい時間です。らいしゅうの金ようびもとてもたのしみです。',
        id: 'Setelah itu, kami semua bermain permainan sambung kata (shiritori) dalam bahasa Jepang dan banyak tertawa. Sebelum masuk klub, saya agak takut berbicara bahasa Jepang. Namun, di sini tidak ada yang menertawakan meskipun salah, sehingga saya bisa berbicara dengan tenang. Waktu klub adalah waktu paling menyenangkan dalam seminggu. Saya sangat menantikan hari Jumat minggu depan juga.',
      },
    ],
    questions: [
      {
        questionJp: '日本語かいわのクラブはいつかつどうしますか。',
        questionId: 'Kapan klub percakapan bahasa Jepang berkegiatan?',
        options: [
          'まいにちの朝',
          'まいしゅう金ようびの午後四時から五時半まで',
          'まいしゅうどようびの午後',
          'まいしゅう月ようびの午後四時から五時まで',
        ],
        optionsId: [
          'Setiap pagi',
          'Setiap Jumat pukul 16.00 sampai 17.30',
          'Setiap Sabtu sore',
          'Setiap Senin pukul 16.00 sampai 17.00',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menyebutkan 「まいしゅう金ようびの午後四時から五時半まで、二かいの小さいきょうしつでかつどうします。」',
      },
      {
        questionJp: 'クラブのルールは何ですか。',
        questionId: 'Apa aturan di dalam klub tersebut?',
        options: [
          'じしょをつかってはいけないこと',
          'まいかいテストを受けること',
          'ノートに百のことばを書くこと',
          'できるだけ日本語だけで話すこと',
        ],
        optionsId: [
          'Tidak boleh memakai kamus',
          'Mengikuti ujian setiap pertemuan',
          'Menulis seratus kata di buku catatan',
          'Berbicara hanya dalam bahasa Jepang sebisa mungkin',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyatakan 「クラブの中では、できるだけ日本語だけで話すルールがあります。」',
      },
      {
        questionJp: 'わたしはどうしてクラブであんしんして日本語を話せますか。',
        questionId: 'Mengapa saya bisa berbicara bahasa Jepang dengan tenang di klub?',
        options: [
          'まちがえてもだれもわらわないからです。',
          '一年生しかいないからです。',
          'えいごで話してもいいからです。',
          'やまもと先生がいつもいないからです。',
        ],
        optionsId: [
          'Karena tidak ada yang menertawakan meskipun salah.',
          'Karena hanya ada siswa kelas satu.',
          'Karena boleh berbicara dengan bahasa Inggris.',
          'Karena Pak Guru Yamamoto selalu tidak ada.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menjelaskan 「ここではまちがえてもだれもわらわないので、あんしんして話せます。」',
      },
    ],
    level: 'medium',
  },

  // 15
  {
    title: 'Persiapan Semester Baru di Toko Buku',
    titleJp: 'ほんやでしんがっきのじゅんび',
    paragraphs: [
      {
        jp: 'らいしゅうから学校のしんがっきがはじまります。だから、きょうの午後、友達のサラさんといっしょに大きい本やへ買い物に行きました。一かいには本やじしょがあって、二かいにはぶんぼうぐがたくさんうっています。はじめに一かいで、新しい日本語のきょうかしょとかんじのれんしゅう帳をさがしました。少し時間がかかりましたが、みせの人にきいてすぐ見つかりました。',
        id: 'Mulai minggu depan semester baru di sekolah dimulai. Oleh karena itu, siang ini saya pergi berbelanja bersama teman saya Sara ke toko buku besar. Di lantai satu ada buku dan kamus, dan di lantai dua dijual banyak alat tulis. Pertama-tama di lantai satu, kami mencari buku pelajaran bahasa Jepang yang baru dan buku latihan kanji. Agak memakan waktu, tetapi setelah bertanya kepada pegawai toko, langsung ketemu.',
      },
      {
        jp: 'つぎに二かいへ上がって、ノートとペンをえらびました。わたしは日本語用とえいご用に、いろのちがうノートを二さつ買いました。青いノートは日本語用で、みどりのノートはえいご用です。それから、黒と赤のボールペンを一本ずつと、新しいけしゴムも買いました。サラさんはかわいい花のもようのふでばこを買いました。',
        id: 'Berikutnya kami naik ke lantai dua untuk memilih buku catatan dan pulpen. Saya membeli dua buku catatan berbeda warna untuk bahasa Jepang dan bahasa Inggris. Buku catatan biru untuk bahasa Jepang, dan buku catatan hijau untuk bahasa Inggris. Lalu, saya juga membeli masing-masing satu pulpen hitam dan merah, serta penghapus baru. Sara membeli tempat pensil bermotif bunga yang lucu.',
      },
      {
        jp: '買い物のあと、わたしたちは本やのとなりのきっさてんで少しやすみました。かばんから買ったばかりのきょうかしょを出して、いっしょにページを見ました。「しんがっきのかんじは少しむずかしそうだね」とサラさんが言いました。でも、新しいノートとペンがあるので、べんきょうをはじめるのが楽しみです。らいしゅうからまたがんばります。',
        id: 'Setelah berbelanja, kami beristirahat sebentar di kedai kopi di sebelah toko buku. Kami mengeluarkan buku pelajaran yang baru dibeli dari tas dan melihat halamannya bersama. "Kanji semester baru kelihatannya agak sulit ya," kata Sara. Namun, karena punya buku catatan dan pulpen baru, saya bersemangat untuk mulai belajar. Mulai minggu depan saya akan berusaha keras lagi.',
      },
    ],
    questions: [
      {
        questionJp: '本やの二かいには何がうっていますか。',
        questionId: 'Apa yang dijual di lantai dua toko buku?',
        options: [
          'コーヒーとおかし',
          'じしょときょうかしょ',
          'ぶんぼうぐ',
          'えいごのざっし',
        ],
        optionsId: [
          'Kopi dan camilan',
          'Kamus dan buku pelajaran',
          'Alat tulis',
          'Majalah bahasa Inggris',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menyebutkan 「二かいにはぶんぼうぐがたくさんうっています。」',
      },
      {
        questionJp: 'わたしはみどりのノートを何のべんきょうにつかいますか。',
        questionId: 'Buku catatan hijau saya gunakan untuk pelajaran apa?',
        options: [
          '日本語のべんきょう',
          'えいごのべんきょう',
          'かんじのれんしゅう',
          'れきしのべんきょう',
        ],
        optionsId: [
          'Pelajaran bahasa Jepang',
          'Pelajaran bahasa Inggris',
          'Latihan kanji',
          'Pelajaran sejarah',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyatakan 「青いノートは日本語用で、みどりのノートはえいご用です。」',
      },
      {
        questionJp: 'サラさんは二かいで何を買いましたか。',
        questionId: 'Apa yang dibeli Sara di lantai dua?',
        options: [
          '青いノート',
          '赤のボールペン',
          '新しいけしゴム',
          '花のもようのふでばこ',
        ],
        optionsId: [
          'Buku catatan biru',
          'Pulpen merah',
          'Penghapus baru',
          'Tempat pensil bermotif bunga',
        ],
        answerIdx: 3,
        exp: 'Kalimat terakhir paragraf 2 menyatakan 「サラさんはかわいい花のもようのふでばこを買いました。」',
      },
    ],
    level: 'medium',
  },
];
