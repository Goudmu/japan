import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_4_C: QuizReadingRaw[] = [
  {
    title: 'Aturan Dapur Bersama di Asrama',
    titleJp: 'りょうのだいどころのルール',
    paragraphs: [
      {
        jp: 'このりょうのだいどころは、まいにちあさ６じからよる１０じまでつかうことができます。よる１０じすぎは、ほかのひとがねますから、りょうりをしてはいけません。ただし、みずやおちゃをのむだけなら、いつでもはいってもいいです。りょうりをはじめるまえに、かならずてをきれいにあらってください。だいどころをつかうひとは、このルールをまもってください。',
        id: 'Dapur asrama ini dapat digunakan setiap hari dari pukul 6 pagi sampai pukul 10 malam. Lewat pukul 10 malam, karena orang lain sudah tidur, tidak boleh memasak. Namun, kalau hanya untuk minum air atau teh, kapan saja boleh masuk. Sebelum mulai memasak, pastikan mencuci tangan sampai bersih. Orang yang menggunakan dapur harap mematuhi aturan ini.',
      },
      {
        jp: 'れいぞうこはみんなでいっしょにつかいます。ぎゅうにゅうやたまご、やさいやくだものをいれるときは、かならずふくろになまえをかいてください。なまえがかいていないたべものは、にちようびのよるにすてます。あついりょうりは、さめてかられいぞうこにいれてください。また、ほかのひとのたべものやのみものをかってにとらないでください。',
        id: 'Kulkas digunakan bersama-sama oleh semua orang. Saat memasukkan susu, telur, sayur, atau buah, pastikan menulis nama di kantongnya. Makanan yang tidak bertuliskan nama akan dibuang pada Minggu malam. Makanan yang panas harap dimasukkan ke kulkas setelah dingin. Selain itu, jangan mengambil makanan atau minuman orang lain sembarangan.',
      },
      {
        jp: 'たべたあとは、つかったおさらやおはし、スプーンをすぐにあらってください。なべやフライパンもきれいにあらって、もとのばしょにもどしてください。ごみがでたら、もえるごみともえないごみにわけてすてます。さいごに、ひがけしてあるかどうかよくたしかめてから、へやにかえってください。みんながきもちよくだいどころをつかえるように、きょうりょくをおねがいします。',
        id: 'Setelah makan, segera cuci piring, sumpit, dan sendok yang telah digunakan. Panci dan penggorengan juga cuci sampai bersih, lalu kembalikan ke tempat semula. Jika ada sampah, pisahkan antara sampah yang bisa dibakar dan yang tidak bisa dibakar lalu buang. Terakhir, pastikan dengan baik apakah api sudah dimatikan sebelum kembali ke kamar. Mohon kerja samanya agar semua orang dapat menggunakan dapur dengan nyaman.',
      },
    ],
    questions: [
      {
        questionJp: 'よる１０じすぎにだいどころでしてもいいことはなんですか。',
        questionId: 'Apa yang boleh dilakukan di dapur lewat pukul 10 malam?',
        options: [
          'みずやおちゃをのむこと',
          'あさごはんをつくること',
          'なべでスープをあたためること',
          'ともだちとりょうりをすること',
        ],
        optionsId: [
          'Minum air atau teh',
          'Membuat sarapan',
          'Menghangatkan sup dengan panci',
          'Memasak bersama teman',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan bahwa lewat pukul 10 malam tidak boleh memasak, tetapi kalau hanya minum air atau teh boleh masuk kapan saja.',
      },
      {
        questionJp: 'れいぞうこのなかの、なまえがないたべものはどうなりますか。',
        questionId: 'Bagaimana nasib makanan di dalam kulkas yang tidak ada namanya?',
        options: [
          'ほかのひとがたべてもいいです。',
          'にちようびのよるにすてられます。',
          'だいどころのテーブルにおかれます。',
          'げつようびのあさにへやにとどけられます。',
        ],
        optionsId: [
          'Boleh dimakan orang lain.',
          'Akan dibuang pada Minggu malam.',
          'Akan diletakkan di meja dapur.',
          'Akan diantarkan ke kamar pada Senin pagi.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyatakan bahwa makanan yang tidak bertuliskan nama akan dibuang pada Minggu malam (にちようびのよるにすてます).',
      },
      {
        questionJp: 'へやにかえるまえに、さいごになにをたしかめますか。',
        questionId: 'Sebelum kembali ke kamar, apa yang terakhir kali harus dipastikan?',
        options: [
          'れいぞうこにぎゅうにゅうがあるかどうか',
          'あしたのあさごはんのざいりょう',
          'ひがけしてあるかどうか',
          'ほかのひとのなまえがかいてあるかどうか',
        ],
        optionsId: [
          'Apakah ada susu di kulkas',
          'Bahan sarapan untuk besok',
          'Apakah api sudah dimatikan',
          'Apakah nama orang lain sudah tertulis',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 meminta penghuni memastikan apakah api sudah dimatikan (ひがけしてあるかどうか) sebelum kembali ke kamar.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Pengumuman Menu Baru Kafe Sakura',
    titleJp: 'さくらきっさてんのあたらしいメニュー',
    paragraphs: [
      {
        jp: 'さくらきっさてんでは、らいしゅうのげつようびからあたらしいメニューがはじまります。あたたかいコーヒーとこうちゃのほかに、つめたいいちごジュースとバナナミルクをよういしました。いちごジュースはあまくて、あついひにぴったりです。すべてののみものは、さとうやミルクのりょうをえらぶことができます。ちゅうもんするときに、みせのひとにつたえてください。',
        id: 'Di Kafe Sakura, menu baru akan dimulai sejak hari Senin minggu depan. Selain kopi hangat dan teh hitam, kami menyiapkan jus stroberi dingin dan susu pisang. Jus stroberi rasanya manis dan sangat cocok untuk hari yang panas. Untuk semua minuman, pelanggan dapat memilih jumlah gula dan susunya. Harap sampaikan kepada pegawai toko saat memesan.',
      },
      {
        jp: 'あさ８じから１０じまでは、おとくなあさごはんセットがあります。あたたかいパンとたまごりょうり、サラダ、それからすきなのみものがひとつついて、６００えんです。パンはバターかジャムをえらぶことができます。いそがしいひとは、パンとのみものだけをもっていくこともできます。ただし、セットのちゅうもんは１０じまでにおねがいします。',
        id: 'Dari pukul 8 sampai pukul 10 pagi, tersedia paket sarapan hemat. Roti hangat, hidangan telur, salad, dan satu minuman pilihan seharga 600 yen. Untuk rotinya, Anda bisa memilih mentega atau selai. Bagi yang sibuk, bisa juga membawa pulang roti dan minumannya saja. Namun, pemesanan paket harap dilakukan paling lambat pukul 10.',
      },
      {
        jp: 'また、ごご２じからは、てづくりのケーキとあたたかいおちゃのセットもはじまります。ケーキはまいにち３しゅるいありますが、かずがすくないので、はやくなくなることがあります。みせのなかはせまいので、おおきいにもつはテーブルのしたにおいてください。やすみはまいしゅうすいようびですが、こんしゅうのすいようびはあいています。みなさんのごらいてんをおまちしています。',
        id: 'Selain itu, mulai pukul 2 siang juga dimulai paket kue buatan sendiri dan teh hangat. Setiap hari ada 3 jenis kue, tetapi karena jumlahnya sedikit, kadang cepat habis. Karena bagian dalam kafe sempit, harap letakkan barang bawaan yang besar di bawah meja. Hari libur biasanya setiap Rabu, tetapi Rabu minggu ini kami buka. Kami menunggu kedatangan Anda semua.',
      },
    ],
    questions: [
      {
        questionJp: 'あさごはんセットについて、ただしいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar mengenai paket sarapan?',
        options: [
          'ごご２じまでちゅうもんできます。',
          'パンとサラダだけで６００えんです。',
          'のみものはコーヒーしかえらべません。',
          'あさ８じから１０じまで６００えんです。',
        ],
        optionsId: [
          'Bisa dipesan sampai pukul 2 siang.',
          'Hanya roti dan salad seharga 600 yen.',
          'Minumannya hanya bisa memilih kopi.',
          'Dari pukul 8 sampai 10 pagi seharga 600 yen.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyebutkan paket sarapan tersedia pukul 8–10 pagi seharga 600 yen lengkap dengan roti, telur, salad, dan satu minuman pilihan.',
      },
      {
        questionJp: 'のみものをちゅうもんするとき、なにをえらぶことができますか。',
        questionId: 'Saat memesan minuman, apa yang dapat dipilih?',
        options: [
          'さとうやミルクのりょう',
          'カップのおおきさといろ',
          'こおりのかたち',
          'ケーキのしゅるい',
        ],
        optionsId: [
          'Jumlah gula dan susu',
          'Ukuran dan warna cangkir',
          'Bentuk es batu',
          'Jenis kue',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menjelaskan bahwa untuk semua minuman, jumlah gula dan susu (さとうやミルクのりょう) dapat dipilih.',
      },
      {
        questionJp: 'さくらきっさてんのやすみについて、ただしいものはどれですか。',
        questionId: 'Manakah yang benar mengenai hari libur Kafe Sakura?',
        options: [
          'まいしゅうげつようびがやすみです。',
          'こんしゅうのすいようびはあいています。',
          'やすみのひはいちにちもありません。',
          'こんしゅうのすいようびはやすみです。',
        ],
        optionsId: [
          'Setiap Senin libur.',
          'Rabu minggu ini buka.',
          'Tidak ada hari libur sama sekali.',
          'Rabu minggu ini libur.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyebutkan libur rutin setiap Rabu, tetapi Rabu minggu ini buka (こんしゅうのすいようびはあいています).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Belanja Bahan Masakan untuk Pesta Akhir Pekan',
    titleJp: 'しゅうまつのパーティーのかいもの',
    paragraphs: [
      {
        jp: 'こんしゅうのどようびのよる、わたしのいえでともだちとばんごはんのパーティーをします。くるともだちは５にんですから、わたしをいれてみんなで６にんになります。きのうのよる、れいぞうこのなかをみて、なにがあるかしらべました。たまごとおこめ、しょうゆはたくさんありましたが、にくとやさいがぜんぜんありませんでした。だから、きょうのがっこうのあとでスーパーへかいものにいくよていです。',
        id: 'Sabtu malam minggu ini, saya akan mengadakan pesta makan malam bersama teman-teman di rumah saya. Teman yang datang ada 5 orang, jadi termasuk saya semuanya menjadi 6 orang. Tadi malam, saya memeriksa isi kulkas untuk melihat apa saja yang ada. Telur, beras, dan kecap asin masih banyak, tetapi daging dan sayuran sama sekali tidak ada. Oleh karena itu, hari ini sepulang sekolah saya berencana pergi berbelanja ke supermarket.',
      },
      {
        jp: 'パーティーでは、からいりょうりとからくないりょうりをりょうほうつくるつもりです。ともだちのなかに、からいものがにがてなひとがひとりいるからです。また、にくをたべないともだちもいますから、さかなのりょうりもひとつつくります。サラダのためにおおきいトマトとレタスをかって、デザートにはあまいりんごとぶどうをかうよていです。みんながすきなものをたべられるように、よくかんがえました。',
        id: 'Di pesta nanti, saya bermaksud membuat masakan pedas dan tidak pedas keduanya. Soalnya di antara teman-teman ada satu orang yang tidak kuat makanan pedas. Selain itu, ada juga teman yang tidak makan daging, jadi saya akan membuat satu hidangan ikan juga. Untuk salad saya akan membeli tomat besar dan selada, lalu untuk hidangan penutup berencana membeli apel manis dan anggur. Saya sudah memikirkannya dengan baik agar semua bisa makan makanan yang mereka suka.',
      },
      {
        jp: 'のみものは、つめたいおちゃとオレンジジュースをたくさんかいます。わたしのいえにはコップが４つしかありませんから、かみのコップもかうひつようがあります。おはしとスプーンはぜんぶで８ほんありますから、だいじょうぶです。にもつがおもくなりますから、ともだちのけんじさんがかいものをてつだってくれます。どようびのパーティーがとてもたのしみです。',
        id: 'Untuk minuman, saya akan membeli banyak teh dingin dan jus jeruk. Karena di rumah saya hanya ada 4 gelas, saya perlu membeli gelas kertas juga. Sumpit dan sendok semuanya ada 8 buah, jadi aman. Karena barang belanjaan akan berat, teman saya Kenji akan membantu berbelanja. Saya sangat menantikan pesta hari Sabtu.',
      },
    ],
    questions: [
      {
        questionJp: 'きのう、れいぞうこのなかにあったものはどれですか。',
        questionId: 'Manakah yang kemarin ada di dalam kulkas?',
        options: [
          'にくとトマト',
          'さかなとぶどう',
          'たまごとおこめ',
          'レタスとオレンジジュース',
        ],
        optionsId: [
          'Daging dan tomat',
          'Ikan dan anggur',
          'Telur dan beras',
          'Selada dan jus jeruk',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menyebutkan telur, beras, dan kecap asin masih banyak (たまごとおこめ、しょうゆはたくさんありました), sedangkan daging dan sayur habis.',
      },
      {
        questionJp: 'どうしてさかなのりょうりもつくりますか。',
        questionId: 'Mengapa penulis juga membuat masakan ikan?',
        options: [
          'スーパーでさかながやすかったからです。',
          'からいものがすきなともだちがいるからです。',
          'わたしがさかなしかつくれないからです。',
          'にくをたべないともだちがいるからです。',
        ],
        optionsId: [
          'Karena ikan murah di supermarket.',
          'Karena ada teman yang suka makanan pedas.',
          'Karena penulis hanya bisa memasak ikan.',
          'Karena ada teman yang tidak makan daging.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menjelaskan ada teman yang tidak makan daging (にくをたべないともだちもいますから), sehingga penulis membuat satu hidangan ikan.',
      },
      {
        questionJp: 'かみのコップをかうりゆうはなんですか。',
        questionId: 'Apa alasan membeli gelas kertas?',
        options: [
          'いえにあるコップが６にんぶんたりないから',
          'いえのコップをぜんぶあらいたくないから',
          'けんじさんがかみのコップをたのんだから',
          'あたたかいおちゃをのむためだから',
        ],
        optionsId: [
          'Karena gelas di rumah tidak cukup untuk 6 orang',
          'Karena tidak mau mencuci semua gelas di rumah',
          'Karena Kenji meminta gelas kertas',
          'Karena untuk minum teh hangat',
        ],
        answerIdx: 0,
        exp: 'Peserta pesta ada 6 orang (paragraf 1), sedangkan gelas di rumah hanya ada 4 buah (paragraf 3), sehingga kurang dan perlu membeli gelas kertas.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Pengalaman Pertama Membuat Roti di Rumah',
    titleJp: 'はじめていえでパンをつくったひ',
    paragraphs: [
      {
        jp: 'せんしゅうのにちようびはあめがふっていたので、そとへでかけませんでした。うちでひまだったから、あねといっしょにはじめてパンをつくることにしました。わたしたちはまいにちあさごはんにパンをたべますが、じぶんでつくったことはありませんでした。あねがりょうりのほんをみて、ひつようなざいりょうをテーブルにならべました。こむぎことぎゅうにゅう、たまご、バター、それにすこしのさとうをつかいました。',
        id: 'Hari Minggu minggu lalu turun hujan, jadi saya tidak pergi ke luar. Karena senggang di rumah, saya memutuskan membuat roti untuk pertama kalinya bersama kakak perempuan. Kami makan roti setiap pagi untuk sarapan, tetapi belum pernah membuatnya sendiri. Kakak melihat buku resep dan menyusun bahan-bahan yang diperlukan di atas meja. Kami menggunakan tepung terigu, susu, telur, mentega, dan sedikit gula.',
      },
      {
        jp: 'さいしょに、おおきいボウルにざいりょうをいれて、てでよくまぜました。おもったよりちからがいって、うでがすこしつかれました。そのあと、あたたかいばしょに１じかんぐらいおいておくと、パンのもとがおおきくふくらみました。まるいかたちにしてから、オーブンで２０ぷんやきました。やいているあいだ、だいどころじゅうにとてもいいにおいがひろがりました。',
        id: 'Pertama-tama, kami memasukkan bahan-bahan ke dalam mangkuk besar lalu mengaduknya dengan tangan dengan baik. Ternyata membutuhkan tenaga lebih banyak dari yang diduga, sehingga lengan sedikit lelah. Setelah itu, ketika didiamkan di tempat hangat sekitar 1 jam, adonan roti mengembang besar. Setelah dibentuk bulat, kami memanggangnya di oven selama 20 menit. Selama dipanggang, aroma yang sangat harum menyebar ke seluruh dapur.',
      },
      {
        jp: 'できあがったパンは、そとはすこしかたくて、なかはとてもやわらかかったです。あたたかいうちに、バターとあまいジャムをつけてたべました。あねがいれてくれたあたたかいこうちゃといっしょにたべたら、みせのパンよりおいしくかんじました。よるにかえってきたりょうしんも「おいしいね」といって、ふたつずつたべました。つぎのしゅうまつは、チーズやチョコをいれたパンにちょうせんしたいです。',
        id: 'Roti yang sudah jadi bagian luarnya agak renyah dan bagian dalamnya sangat lembut. Selagi hangat, kami memakannya dengan olesan mentega dan selai manis. Ketika dimakan bersama teh hangat yang dibuatkan kakak, rasanya terasa lebih enak daripada roti toko. Orang tua yang pulang malam hari juga berkata "Enak ya" dan makan masing-masing dua buah. Akhir pekan depan, saya ingin mencoba membuat roti isi keju atau cokelat.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてにちようびにいえでパンをつくりましたか。',
        questionId: 'Mengapa pada hari Minggu mereka membuat roti di rumah?',
        options: [
          'パンやがやすみだったからです。',
          'あめがふって、そとへでかけなかったからです。',
          'りょうしんのたんじょうびだったからです。',
          'いえにたまごがたくさんあまっていたからです。',
        ],
        optionsId: [
          'Karena toko roti sedang libur.',
          'Karena turun hujan sehingga tidak pergi ke luar.',
          'Karena ulang tahun orang tua.',
          'Karena di rumah banyak telur tersisa.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menjelaskan bahwa hari Minggu turun hujan sehingga mereka tidak pergi ke luar dan karena senggang memutuskan membuat roti.',
      },
      {
        questionJp: 'パンをつくるとき、ただしいじゅんばんはどれですか。',
        questionId: 'Manakah urutan yang benar saat membuat roti?',
        options: [
          'やく → まぜる → １じかんおく',
          '１じかんおく → やく → まぜる',
          'まぜる → １じかんおく → やく',
          'まぜる → やく → １じかんおく',
        ],
        optionsId: [
          'Memanggang → mengaduk → mendiamkan 1 jam',
          'Mendiamkan 1 jam → memanggang → mengaduk',
          'Mengaduk → mendiamkan 1 jam → memanggang',
          'Mengaduk → memanggang → mendiamkan 1 jam',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan urutannya: mengaduk bahan (まぜました) → mendiamkan 1 jam (１じかんぐらいおいておく) → memanggang 20 menit (２０ぷんやきました).',
      },
      {
        questionJp: 'つぎのしゅうまつ、わたしはどんなパンをつくりたいですか。',
        questionId: 'Akhir pekan depan, roti seperti apa yang ingin dibuat penulis?',
        options: [
          'バターとジャムのパン',
          'やさいとたまごのパン',
          'くだものをいれたパン',
          'チーズやチョコをいれたパン',
        ],
        optionsId: [
          'Roti mentega dan selai',
          'Roti sayur dan telur',
          'Roti isi buah',
          'Roti isi keju atau cokelat',
        ],
        answerIdx: 3,
        exp: 'Kalimat terakhir paragraf 3 menyebutkan penulis ingin mencoba membuat roti isi keju atau cokelat (チーズやチョコをいれたパン).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Peraturan Kantin Sekolah yang Baru',
    titleJp: 'がっこうのしょくどうのあたらしいルール',
    paragraphs: [
      {
        jp: 'らいげつから、がっこうのしょくどうのつかいかたがすこしかわります。ひるごはんのじかんは１２じから１じはんまでですが、１２じはんごろはとてもこみます。いままでは、せきをとってからたべものをかってもよかったですが、らいげつからはだめになります。さきにいりぐちのきかいでしょっけんをかって、りょうりをもらってからせきにすわってください。みんながはやくたべられるようにするためのルールです。',
        id: 'Mulai bulan depan, cara menggunakan kantin sekolah akan sedikit berubah. Jam makan siang adalah pukul 12.00 sampai 13.30, tetapi sekitar pukul 12.30 sangat ramai. Selama ini boleh menempati kursi dulu baru membeli makanan, tetapi mulai bulan depan tidak boleh lagi. Belilah kupon makan di mesin dekat pintu masuk terlebih dahulu, ambil makanannya, lalu duduklah di kursi. Ini adalah aturan agar semua orang bisa makan lebih cepat.',
      },
      {
        jp: 'しょくどうでは、つめたいみずとあたたかいおちゃをじゆうにのむことができます。しかし、そとからかったジュースやコーヒーをもちこんではいけません。いえからつくってきたおべんとうは、しょくどうのまどがわのテーブルでたべてもいいです。あついラーメンやうどんをはこぶときは、あぶないですから、はしらないでゆっくりあるいてください。おはしやスプーン、フォークはカウンターのよこにおいてあります。',
        id: 'Di kantin, siswa dapat minum air dingin dan teh hangat dengan bebas. Namun, tidak boleh membawa masuk jus atau kopi yang dibeli dari luar. Bekal yang dibuat dari rumah boleh dimakan di meja sisi jendela kantin. Saat membawa ramen atau udon yang panas, karena berbahaya, jangan berlari dan berjalanlah pelan-pelan. Sumpit, sendok, dan garpu diletakkan di samping konter.',
      },
      {
        jp: 'たべおわったら、おさらとコップをへんきゃくぐちにもっていきます。そのとき、たべのこしたものはごみばこにすてて、おはしとスプーンはべつのはこにいれてください。テーブルがよごれたら、ふきんでふいてからせきをたちます。しょくどうは１じはんにしまりますから、１じ２０ぷんまでにたべおわるようにしてください。あたらしいルールをまもって、たのしくひるごはんをたべましょう。',
        id: 'Setelah selesai makan, bawalah piring dan gelas ke loket pengembalian. Saat itu, buanglah sisa makanan ke tempat sampah, lalu masukkan sumpit dan sendok ke kotak terpisah. Jika meja kotor, laplah dengan kain lap sebelum beranjak dari kursi. Karena kantin tutup pukul 13.30, usahakan selesai makan paling lambat pukul 13.20. Mari patuhi aturan baru dan nikmati makan siang dengan menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'らいげつから、しょくどうでたべるとき、さいしょになにをしますか。',
        questionId: 'Mulai bulan depan, saat makan di kantin, apa yang dilakukan pertama kali?',
        options: [
          'いりぐちのきかいでしょっけんをかう',
          'まどがわのせきをとる',
          'カウンターでおはしをとる',
          'つめたいみずをのむ',
        ],
        optionsId: [
          'Membeli kupon makan di mesin pintu masuk',
          'Menempati kursi di sisi jendela',
          'Mengambil sumpit di konter',
          'Minum air dingin',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menegaskan bahwa mulai bulan depan tidak boleh mengambil kursi dulu, melainkan harus membeli kupon di mesin pintu masuk terlebih dahulu.',
      },
      {
        questionJp: 'しょくどうへもっていってもいいものはどれですか。',
        questionId: 'Manakah yang boleh dibawa masuk ke kantin?',
        options: [
          'そとでかったコーヒー',
          'いえからつくってきたおべんとう',
          'コンビニでかったジュース',
          'みせでかったあまいパン',
        ],
        optionsId: [
          'Kopi yang dibeli di luar',
          'Bekal yang dibuat dari rumah',
          'Jus yang dibeli di minimarket',
          'Roti manis yang dibeli di toko',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyatakan minuman dari luar tidak boleh dibawa masuk, tetapi bekal dari rumah (いえからつくってきたおべんとう) boleh dimakan di meja sisi jendela.',
      },
      {
        questionJp: 'なんじまでにたべおわるようにといっていますか。',
        questionId: 'Diminta untuk selesai makan paling lambat pukul berapa?',
        options: [
          '１２じはんまで',
          '１じまで',
          '１じ２０ぷんまで',
          '１じはんまで',
        ],
        optionsId: [
          'Paling lambat 12.30',
          'Paling lambat 13.00',
          'Paling lambat 13.20',
          'Paling lambat 13.30',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyebutkan kantin tutup pukul 13.30, sehingga siswa diminta selesai makan paling lambat pukul 13.20 (１じ２０ぷんまで).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Rencana Liburan Kuliner ke Kota Sebelah',
    titleJp: 'となりのまちのおいしいみせめぐり',
    paragraphs: [
      {
        jp: 'つぎのにちようび、ともだちのゆみさんととなりのまちへでんしゃであそびにいきます。となりのまちには、おいしいたべもののみせがたくさんあるときいたからです。あさ８じにえきであうやくそくをして、８じはんのでんしゃにのります。あさごはんはいえでたべないで、むこうについてからゆうめいなパンやへいくよていです。そこのあたたかいクリームパンとぎゅうにゅうがとても人気だそうです。',
        id: 'Hari Minggu depan, saya akan pergi bermain naik kereta ke kota sebelah bersama teman saya Yumi. Soalnya saya mendengar bahwa di kota sebelah ada banyak toko makanan yang enak. Kami berjanji bertemu di stasiun pukul 8 pagi, lalu naik kereta pukul 8.30. Kami tidak sarapan di rumah, melainkan berencana pergi ke toko roti terkenal setelah tiba di sana. Katanya roti krim hangat dan susu di sana sangat populer.',
      },
      {
        jp: 'ごぜんちゅうはまちをさんぽして、ひるごはんはえきのみなみぐちにあるカレーやでたべます。そのみせでは、からさを１から５までえらぶことができます。わたしはからいものがだいすきですから、４をちゅうもんするつもりです。ゆみさんはからいものがすこしにがてなので、２にするといっていました。カレーのほかに、つめたいラッシーというヨーグルトののみものもたのむよていです。',
        id: 'Pada pagi hari kami akan berjalan-jalan di kota, lalu makan siang di kedai kari di pintu selatan stasiun. Di kedai itu, tingkat kepedasan bisa dipilih dari 1 sampai 5. Karena saya sangat suka makanan pedas, saya bermaksud memesan level 4. Yumi agak tidak kuat pedas, jadi dia bilang akan memilih level 2. Selain kari, kami juga berencana memesan minuman yogurt dingin bernama lassi.',
      },
      {
        jp: 'ごごはかいものをして、つかれたらしずかなきっさてんでやすみます。そのきっさてんは、てづくりのりんごケーキとあまいこうちゃがゆうめいです。ゆみさんはコーヒーがすきですが、よるにねられなくなるので、ごごはこうちゃをのむそうです。ばんごはんまでにはいえにかえりたいので、ごご５じのでんしゃにのるつもりです。いまからにちようびがまちどおしいです。',
        id: 'Sore hari kami akan berbelanja, dan jika lelah akan beristirahat di kafe yang tenang. Kafe itu terkenal dengan kue apel buatan sendiri dan teh hitam manisnya. Yumi suka kopi, tetapi karena nanti malam tidak bisa tidur, katanya kalau sore dia minum teh hitam. Karena ingin pulang ke rumah sebelum makan malam, kami berencana naik kereta pukul 5 sore. Dari sekarang saya sudah tidak sabar menanti hari Minggu.',
      },
    ],
    questions: [
      {
        questionJp: 'ふたりはあさごはんをどこでたべるよていですか。',
        questionId: 'Di mana mereka berdua berencana makan sarapan?',
        options: [
          'じぶんのいえ',
          'えきのなかのきっさてん',
          'でんしゃのなか',
          'となりのまちのパンや',
        ],
        optionsId: [
          'Di rumah sendiri',
          'Di kafe dalam stasiun',
          'Di dalam kereta',
          'Di toko roti di kota sebelah',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menyebutkan mereka tidak sarapan di rumah, melainkan berencana pergi ke toko roti terkenal setelah tiba di kota sebelah.',
      },
      {
        questionJp: 'カレーやで、ゆみさんはどうしてからさ２をえらびますか。',
        questionId: 'Di kedai kari, mengapa Yumi memilih tingkat kepedasan 2?',
        options: [
          'からいものがすこしにがてだから',
          'からさ２がいちばんやすいから',
          'わたしとおなじからさにしたいから',
          'みせのひとにおすすめされたから',
        ],
        optionsId: [
          'Karena agak tidak kuat makanan pedas',
          'Karena level 2 paling murah',
          'Karena ingin sama pedasnya dengan penulis',
          'Karena direkomendasikan pegawai toko',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menjelaskan Yumi agak tidak kuat pedas (ゆみさんはからいものがすこしにがてなので), jadi dia memilih level 2.',
      },
      {
        questionJp: 'ごごのきっさてんで、ゆみさんがコーヒーをのまないりゆうはなんですか。',
        questionId: 'Di kafe sore hari, apa alasan Yumi tidak minum kopi?',
        options: [
          'コーヒーがきらいだから',
          'よるにねられなくなるから',
          'そのみせにコーヒーがないから',
          'こうちゃのほうがやすいから',
        ],
        optionsId: [
          'Karena tidak suka kopi',
          'Karena malam hari jadi tidak bisa tidur',
          'Karena di kafe itu tidak ada kopi',
          'Karena teh hitam lebih murah',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyatakan Yumi suka kopi, tetapi karena nanti malam tidak bisa tidur (よるにねられなくなるので), pada sore hari dia minum teh hitam.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Memasak Kari Jepang untuk Keluarga',
    titleJp: 'かぞくのためにカレーをつくった',
    paragraphs: [
      {
        jp: 'きのうのどようびは、ちちもははもしごとでいそがしくて、よる７じまでいえにかえりませんでした。だから、わたしがはじめてかぞく４にんぶんのばんごはんをつくることにしました。なにをつくろうかまよいましたが、みんながすきなカレーライスにきめました。ひるすぎにスーパーへいって、とりにく、じゃがいも、にんじん、たまねぎをかいました。いえにおこめはありましたから、かうひつようはありませんでした。',
        id: 'Sabtu kemarin, ayah dan ibu sama-sama sibuk bekerja dan tidak pulang ke rumah sampai pukul 7 malam. Karena itu, saya memutuskan membuat makan malam untuk 4 orang anggota keluarga untuk pertama kalinya. Saya sempat bingung mau masak apa, tetapi memutuskan membuat nasi kari yang disukai semua orang. Lewat siang saya pergi ke supermarket membeli daging ayam, kentang, wortel, dan bawang bombai. Karena di rumah masih ada beras, tidak perlu membelinya.',
      },
      {
        jp: 'ごご５じからだいどころでじゅんびをはじめました。まず、やさいをきれいにあらって、ほうちょうでちいさくきりました。たまねぎをきるとき、めがいたくなってなみだがでました。つぎに、なべでにくとやさいをいためて、みずをいれて２０ぷんぐらいにました。そのあいだに、おこめもあらってすいはんきでたきました。',
        id: 'Mulai pukul 5 sore saya mulai persiapan di dapur. Pertama, saya mencuci sayuran dengan bersih lalu memotongnya kecil-kecil dengan pisau dapur. Saat memotong bawang bombai, mata terasa perih dan air mata keluar. Berikutnya, saya menumis daging dan sayuran di panci, menambahkan air, lalu merebusnya sekitar 20 menit. Sementara itu, saya juga mencuci beras dan menanaknya dengan penanak nasi.',
      },
      {
        jp: 'わたしのいもうとはまだ７さいなので、からいカレーがたべられません。でも、ちちはからいカレーがすきです。そこで、なべをふたつにわけて、あまいカレーとからいカレーをりょうほうつくりました。７じにかえってきたりょうしんは、テーブルのうえのカレーをみてとてもおどろきました。みんな「すごくおいしい」といってぜんぶたべてくれたので、つかれていましたが、とてもうれしかったです。',
        id: 'Adik perempuan saya baru berusia 7 tahun, jadi belum bisa makan kari pedas. Namun, ayah suka kari pedas. Oleh karena itu, saya membagi ke dalam dua panci dan membuat kari manis serta kari pedas keduanya. Orang tua yang pulang pukul 7 sangat terkejut melihat kari di atas meja. Karena semua berkata "Sangat enak" dan menghabiskannya, meskipun lelah, saya merasa sangat senang.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしがスーパーでかわなかったものはどれですか。',
        questionId: 'Manakah barang yang TIDAK dibeli penulis di supermarket?',
        options: [
          'とりにく',
          'たまねぎ',
          'おこめ',
          'にんじん',
        ],
        optionsId: [
          'Daging ayam',
          'Bawang bombai',
          'Beras',
          'Wortel',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menyebutkan penulis membeli daging ayam, kentang, wortel, dan bawang bombai, sedangkan beras sudah ada di rumah sehingga tidak perlu dibeli.',
      },
      {
        questionJp: 'どうしてなべをふたつにわけてカレーをつくりましたか。',
        questionId: 'Mengapa penulis membagi panci menjadi dua saat membuat kari?',
        options: [
          'なべがひとつではちいさすぎたから',
          'あしたのひるごはんのぶんもつくったから',
          'とりにくとやさいをべつべつににたかったから',
          'いもうとはあまいカレー、ちちはからいカレーがすきだから',
        ],
        optionsId: [
          'Karena satu panci terlalu kecil',
          'Karena juga membuat porsi makan siang besok',
          'Karena ingin merebus ayam dan sayur secara terpisah',
          'Karena adik tidak bisa makan pedas dan ayah suka pedas',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menjelaskan adik berumur 7 tahun tidak bisa makan kari pedas sedangkan ayah suka kari pedas, jadi penulis membuat kari manis dan pedas di dua panci.',
      },
      {
        questionJp: 'このはなしとあっているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan cerita ini?',
        options: [
          'かぞくはみんなカレーをぜんぶたべた。',
          'ははが５じにかえってきててつだった。',
          'わたしはまいしゅうかぞくのばんごはんをつくる。',
          'じゃがいもをきるときになみだがでた。',
        ],
        optionsId: [
          'Seluruh keluarga menghabiskan semua kari.',
          'Ibu pulang pukul 5 dan membantu.',
          'Penulis memasak makan malam keluarga setiap minggu.',
          'Air mata keluar saat memotong kentang.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyebutkan seluruh keluarga berkata sangat enak dan menghabiskannya (ぜんぶたべてくれた).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Undangan Makan Malam di Rumah Teman Jepang',
    titleJp: 'にほんじんのともだちのいえでばんごはん',
    paragraphs: [
      {
        jp: 'せんしゅうのきんようびのよる、にほんじんのともだちのたなかさんのいえにまねかれました。たなかさんのお母さんがにほんのりょうりをつくってくれるときいて、とてもたのしみでした。いえにいくまえに、えきのちかくのみせでおみやげにあまいくだものをかいました。６じにたなかさんのいえにつくと、げんかんからとてもいいにおいがしました。かぞくのみなさんがあたたかくむかえてくれました。',
        id: 'Jumat malam minggu lalu, saya diundang ke rumah teman Jepang saya, Tanaka. Mendengar bahwa ibu Tanaka akan membuatkan masakan Jepang, saya sangat menantikannya. Sebelum pergi ke rumahnya, saya membeli buah yang manis sebagai oleh-oleh di toko dekat stasiun. Ketika tiba di rumah Tanaka pukul 6, tercium aroma sangat harum dari pintu masuk. Seluruh keluarga menyambut saya dengan hangat.',
      },
      {
        jp: 'テーブルのうえには、やいたさかな、みそしる、しろいごはん、それからやさいのサラダがならんでいました。わたしはにほんにきてまだ３かげつなので、おはしのつかいかたがすこしむずかしいです。でも、たなかさんのお母さんが「フォークもありますよ」といってくれたのであんしんしました。せっかくですから、さいしょはおはしでさかなをたべてみました。ゆっくりたべたら、おもったよりじょうずにたべることができました。',
        id: 'Di atas meja tersusun ikan bakar, sup miso, nasi putih, dan salad sayuran. Karena saya baru 3 bulan datang ke Jepang, cara memakai sumpit masih agak sulit. Namun, ibu Tanaka berkata "Ada garpu juga kok", sehingga saya merasa lega. Mumpung di sana, awalnya saya mencoba makan ikan dengan sumpit. Ketika makan pelan-pelan, ternyata saya bisa makan lebih mahir daripada yang saya kira.',
      },
      {
        jp: 'さかなはあぶらがのっていて、しろいごはんとよくあいました。あたたかいみそしるのなかには、とうふとわかめがはいっていました。しょくじのあとで、わたしがもっていったくだものとあたたかいりょくちゃをいただきました。たなかさんのかぞくとたくさんにほんごではなして、とてもたのしいじかんをすごしました。かえりみち、わたしもいつかじぶんでみそしるをつくりたいとおもいました。',
        id: 'Ikannya gurih berlemak dan sangat cocok dengan nasi putih. Di dalam sup miso hangat terdapat tahu dan rumput laut wakame. Setelah makan, kami menikmati buah yang saya bawa beserta teh hijau hangat. Saya banyak berbincang dalam bahasa Jepang bersama keluarga Tanaka dan menghabiskan waktu yang sangat menyenangkan. Dalam perjalanan pulang, saya berpikir suatu saat nanti saya juga ingin membuat sup miso sendiri.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはたなかさんのいえへなにをもっていきましたか。',
        questionId: 'Apa yang dibawa penulis ke rumah Tanaka?',
        options: [
          'にほんのりょくちゃ',
          'あまいくだもの',
          'やいたさかな',
          'あたたかいみそしる',
        ],
        optionsId: [
          'Teh hijau Jepang',
          'Buah yang manis',
          'Ikan bakar',
          'Sup miso hangat',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menyebutkan penulis membeli buah yang manis (あまいくだもの) di toko dekat stasiun sebagai oleh-oleh.',
      },
      {
        questionJp: 'わたしはおはしについてどうおもっていましたか。',
        questionId: 'Bagaimana pendapat penulis mengenai sumpit?',
        options: [
          'おはしをつかうのはとてもかんたんだとおもっていた。',
          'ぜんぜんつかえないので、フォークしかつかわなかった。',
          'むずかしいとおもっていたが、ゆっくりたべたらじょうずにできた。',
          'たなかさんのお母さんにおはしのつかいかたをならった。',
        ],
        optionsId: [
          'Mengira memakai sumpit sangat mudah.',
          'Sama sekali tidak bisa memakai sehingga hanya memakai garpu.',
          'Mengira sulit, tetapi ketika makan pelan-pelan bisa dengan baik.',
          'Belajar cara memakai sumpit dari ibu Tanaka.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menjelaskan awalnya penulis merasa sumpit agak sulit, tetapi ketika dicoba pelan-pelan, ternyata bisa makan lebih mahir daripada yang dikira.',
      },
      {
        questionJp: 'かえりみち、わたしはなにをしたいとおもいましたか。',
        questionId: 'Dalam perjalanan pulang, apa yang ingin dilakukan penulis?',
        options: [
          'もういちどくだものをかいたい',
          'おはしをじぶんでつくりたい',
          'さかなをやいてたなかさんにあげたい',
          'いつかじぶんでみそしるをつくりたい',
        ],
        optionsId: [
          'Ingin membeli buah sekali lagi',
          'Ingin membuat sumpit sendiri',
          'Ingin membakar ikan untuk Tanaka',
          'Suatu saat ingin membuat sup miso sendiri',
        ],
        answerIdx: 3,
        exp: 'Kalimat terakhir paragraf 3 menyebutkan penulis berpikir suatu saat nanti ingin membuat sup miso sendiri (いつかじぶんでみそしるをつくりたい).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Rencana Sarapan Sehat Setiap Pagi',
    titleJp: 'からだにいいあさごはんのけいかく',
    paragraphs: [
      {
        jp: 'わたしはいままで、あさごはんをあまりたべていませんでした。まいあさぎりぎりまでねていたので、りょうりをするじかんがなかったからです。いえをでるまえに、あついブラックコーヒーを一ぱいのむだけでした。でも、１１じごろになるとかならずおなかがすいて、じゅぎょうに集中できませんでした。せんせいにも「あさごはんをたべたほうがいいですよ」といわれました。',
        id: 'Selama ini saya jarang makan sarapan. Soalnya setiap pagi saya tidur sampai mepet waktu, jadi tidak ada waktu untuk memasak. Sebelum keluar rumah, saya hanya minum segelas kopi hitam panas. Namun, sekitar pukul 11 perut pasti lapar sehingga saya tidak bisa berkonsentrasi pada pelajaran. Guru juga berkata, "Sebaiknya makan sarapan ya."',
      },
      {
        jp: 'そこで、こんしゅうからせいかつをかえることにしました。まいばん１１じまえにねて、あさはこれまでより３０ぷんはやくおきるようにします。じかんがすこしありますから、パンをやいて、たまごとやさいのサラダをつくるよていです。のみものも、コーヒーだけではなくて、ぎゅうにゅうかオレンジジュースをのむつもりです。じゅんびがたいへんなときは、まえのよるにやさいをあらってきっておきます。',
        id: 'Oleh karena itu, mulai minggu ini saya memutuskan mengubah pola hidup. Setiap malam saya akan tidur sebelum pukul 11, dan pagi hari bangun 30 menit lebih awal dari sebelumnya. Karena ada sedikit waktu, saya berencana memanggang roti, lalu membuat telur dan salad sayuran. Minumannya juga bukan hanya kopi, melainkan berencana minum susu atau jus jeruk. Saat persiapan terasa repot, malam sebelumnya saya akan mencuci dan memotong sayur terlebih dahulu.',
      },
      {
        jp: 'きのうとけさ、このけいかくをためしてみました。あたたかいパンとたまごをたべたら、からだがぽかぽかしてとてもげんきがでました。ひるまでおなかがすかなくて、ごぜんちゅうのべんきょうがよくわかりました。まいにちつづけるのはすこしたいへんかもしれませんが、からだのためにがんばりたいです。にちようびには、いっしゅうかんぶんのたまごとくだものをスーパーでかうつもりです。',
        id: 'Kemarin dan tadi pagi, saya sudah mencoba rencana ini. Setelah makan roti hangat dan telur, tubuh terasa hangat dan sangat bersemangat. Sampai siang perut tidak lapar dan pelajaran di pagi hari jadi mudah dipahami. Melanjutkannya setiap hari mungkin agak berat, tetapi demi kesehatan saya ingin berusaha keras. Pada hari Minggu, saya berencana membeli telur dan buah untuk stok satu minggu di supermarket.',
      },
    ],
    questions: [
      {
        questionJp: 'いままで、わたしが１１じごろじゅぎょうにしゅうちゅうできなかったのはどうしてですか。',
        questionId: 'Selama ini, mengapa penulis tidak bisa berkonsentrasi pada pelajaran sekitar pukul 11?',
        options: [
          'コーヒーだけのんで、おなかがすいたから',
          'あさごはんをたべすぎたから',
          'よる１１じまえにねていたから',
          'じゅぎょうがとてもむずかしかったから',
        ],
        optionsId: [
          'Karena hanya minum kopi sehingga merasa lapar',
          'Karena terlalu banyak makan sarapan',
          'Karena tidur sebelum pukul 11 malam',
          'Karena pelajarannya sangat sulit',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menjelaskan penulis hanya minum segelas kopi hitam tanpa sarapan sehingga sekitar pukul 11 pasti lapar dan tidak bisa berkonsentrasi.',
      },
      {
        questionJp: 'あさのじゅんびがたいへんなとき、わたしはどうしますか。',
        questionId: 'Saat persiapan pagi terasa repot, apa yang akan dilakukan penulis?',
        options: [
          'あさごはんをたべないことにする。',
          'まえのよるにやさいをあらってきっておく。',
          'コンビニでパンとジュースをかう。',
          '３０ぷんおそくおきる。',
        ],
        optionsId: [
          'Memutuskan untuk tidak sarapan.',
          'Mencuci dan memotong sayur pada malam sebelumnya.',
          'Membeli roti dan jus di minimarket.',
          'Bangun 30 menit lebih lambat.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyebutkan saat persiapan terasa repot, malam sebelumnya penulis akan mencuci dan memotong sayur terlebih dahulu (まえのよるにやさいをあらってきっておきます).',
      },
      {
        questionJp: 'きのうとけさ、あさごはんをたべてどうなりましたか。',
        questionId: 'Kemarin dan tadi pagi, apa yang terjadi setelah penulis makan sarapan?',
        options: [
          'ねむくなってべんきょうできなかった。',
          'じゅぎょうにおくれてしまった。',
          'ひるまでおなかがすかず、べんきょうがよくわかった。',
          'コーヒーをのみたくなった。',
        ],
        optionsId: [
          'Menjadi mengantuk dan tidak bisa belajar.',
          'Terlambat masuk pelajaran.',
          'Tidak lapar sampai siang dan pelajaran mudah dipahami.',
          'Ingin minum kopi.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyatakan setelah makan roti hangat dan telur, perut tidak lapar sampai siang dan pelajaran pagi hari jadi mudah dipahami.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Pemberitahuan Jam Buka Restoran Keluarga',
    titleJp: 'ファミリーレストランのえいぎょうじかん',
    paragraphs: [
      {
        jp: 'いつも「あおばレストラン」をごりよういただき、ありがとうございます。らいしゅうはゴールデンウィークですから、えいぎょうじかんがいつもとちがいます。いつもはあさ１０じからよる１０じまでですが、５がつ３かから５がつ５かまでは、あさ９じからよる１１じまであいています。ただし、りょうりのちゅうもんはよる１０じはんまでにおねがいします。そのあと、のみものだけは１０じ４５ふんまでちゅうもんできます。',
        id: 'Terima kasih telah selalu menggunakan "Restoran Aoba". Karena minggu depan adalah Golden Week, jam buka berbeda dari biasanya. Biasanya dari pukul 10 pagi sampai pukul 10 malam, tetapi dari tanggal 3 Mei sampai 5 Mei kami buka dari pukul 9 pagi sampai pukul 11 malam. Namun, pemesanan makanan harap dilakukan paling lambat pukul 10.30 malam. Setelah itu, minuman saja masih bisa dipesan sampai pukul 10.45 malam.',
      },
      {
        jp: 'ひる１１じからごご２じまでのランチタイムには、おとくなセットメニューがあります。にくのりょうりかさかなのりょうりをえらんで、ごはんかパン、サラダ、スープがつきます。また、ランチをちゅうもんしたかたは、つめたいみずとおちゃをなんばいでもむりょうでのむことができます。コーヒーやジュースは、プラス２００えんでつけられます。ちいさいこどもさんには、フォークとスプーンがついた「おこさまセット」もよういしています。',
        id: 'Pada jam makan siang pukul 11.00 sampai 14.00, tersedia menu paket hemat. Anda bisa memilih hidangan daging atau ikan, sudah termasuk nasi atau roti, salad, dan sup. Selain itu, bagi yang memesan paket makan siang, bisa minum air dingin dan teh gratis sepuasnya. Kopi atau jus dapat ditambahkan dengan biaya tambahan 200 yen. Untuk anak kecil, kami juga menyediakan "Paket Anak" lengkap dengan garpu dan sendok.',
      },
      {
        jp: 'やすみのひは、とくにひる１２じから１じのあいだがたいへんこみます。６にんいじょうのごかぞくやグループでいらっしゃるばあいは、まえのひまでにでんわでよやくをしてください。みせのうしろにくるまをとめるばしょが２０だいぶんありますが、いっぱいのときはちかくのパーキングをつかってください。みなさまのごらいてんをこころよりおまちしています。',
        id: 'Pada hari libur, terutama antara pukul 12.00 sampai 13.00 siang akan sangat ramai. Jika datang bersama keluarga atau rombongan berjumlah 6 orang atau lebih, harap reservasi melalui telepon paling lambat sehari sebelumnya. Di belakang restoran tersedia tempat parkir untuk 20 mobil, tetapi jika penuh harap gunakan tempat parkir terdekat. Kami sangat menantikan kedatangan Anda semua.',
      },
    ],
    questions: [
      {
        questionJp: '５がつ４かに、このレストランでりょうりをちゅうもんできるのはなんじまでですか。',
        questionId: 'Pada tanggal 4 Mei, sampai pukul berapa bisa memesan makanan di restoran ini?',
        options: [
          'よる９じまで',
          'よる１０じまで',
          'よる１１じまで',
          'よる１０じはんまで',
        ],
        optionsId: [
          'Sampai pukul 21.00',
          'Sampai pukul 22.00',
          'Sampai pukul 23.00',
          'Sampai pukul 22.30',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menjelaskan pada 3–5 Mei restoran buka sampai pukul 23.00, tetapi pemesanan makanan paling lambat pukul 22.30 (よる１０じはんまで).',
      },
      {
        questionJp: 'ランチタイムにむりょうでのめるものはどれですか。',
        questionId: 'Minuman apa yang bisa diminum gratis saat jam makan siang?',
        options: [
          'つめたいみずとおちゃ',
          'コーヒーとジュース',
          'ぎゅうにゅうとおちゃ',
          'すべてののみもの',
        ],
        optionsId: [
          'Air dingin dan teh',
          'Kopi dan jus',
          'Susu dan teh',
          'Semua minuman',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menyebutkan pemesan paket makan siang dapat minum air dingin dan teh gratis sepuasnya (つめたいみずとおちゃをなんばいでもむりょうで), sedangkan kopi/jus tambah 200 yen.',
      },
      {
        questionJp: 'でんわでよやくをしたほうがいいのはどんなひとですか。',
        questionId: 'Siapa yang sebaiknya melakukan reservasi lewat telepon?',
        options: [
          'おこさまセットをちゅうもんするひと',
          '６にんいじょうでくるひと',
          'くるまでくるひと',
          'あさ９じにくるひと',
        ],
        optionsId: [
          'Orang yang memesan Paket Anak',
          'Orang yang datang berjumlah 6 orang atau lebih',
          'Orang yang datang naik mobil',
          'Orang yang datang pukul 9 pagi',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 meminta keluarga atau rombongan berjumlah 6 orang atau lebih (６にんいじょう) untuk menelepon reservasi paling lambat sehari sebelumnya.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Piknik Musim Semi dan Berbagi Makanan',
    titleJp: 'はるのピクニックとみんなのおべんとう',
    paragraphs: [
      {
        jp: 'せんしゅうのにちようび、てんきがとてもよかったので、クラスメート４にんとおおきいこうえんへピクニックにいきました。みんなでたべものをもちよることにして、まえのひにだれがなにをつくるかきめました。わたしはおにぎりを１０こつくって、さとうさんはとりにくのからあげをつくってきました。ワンさんはあまいくだものをきって、リーさんはつめたいおちゃを２ほんかってきてくれました。',
        id: 'Hari Minggu minggu lalu, karena cuacanya sangat bagus, saya pergi piknik ke taman besar bersama 4 teman sekelas. Kami memutuskan saling membawa makanan dan sehari sebelumnya menentukan siapa membuat apa. Saya membuat 10 buah onigiri, dan Sato membuat ayam goreng karaage. Wang memotong buah-buahan manis, dan Lee membelikan 2 botol teh dingin.',
      },
      {
        jp: 'こうえんにはきれいなさくらがたくさんさいていて、かぞくやともだちとピクニックをしているひとがおおぜいいました。わたしたちはきのしたのすずしいばしょにシートをひいて、たべものをならべました。おにぎりはうめぼしとさけの２しゅるいをつくりましたが、みんな「おいしい」といってすぐになくなりました。さとうさんのからあげもあたたかいうちにたべて、とてもおいしかったです。そとでみんなでたべるごはんは、いえでたべるよりおいしくかんじます。',
        id: 'Di taman banyak bunga sakura indah yang bermekaran, dan ada banyak orang yang berpiknik bersama keluarga atau teman. Kami menggelar tikar di tempat sejuk di bawah pohon lalu menyusun makanan. Saya membuat 2 jenis onigiri, umeboshi dan salmon, dan semua berkata "Enak" hingga cepat habis. Karaage buatan Sato juga dimakan selagi hangat dan sangat lezat. Makanan yang dimakan bersama di luar terasa lebih enak daripada makan di rumah.',
      },
      {
        jp: 'ごご３じごろになると、すこしかぜがふいてさむくなりました。つめたいおちゃばかりでしたから、みんなであたたかいのみものがほしいねとはなしました。そこで、こうえんのいりぐちのじどうはんばいきで、あたたかいこうちゃとココアをかいました。あまいココアをのんだら、からだがすぐにあたたまりました。ごみをぜんぶふくろにいれてもちかえって、５じごろにかいさんしました。',
        id: 'Sekitar pukul 3 sore, angin sedikit bertiup dan udara menjadi dingin. Karena yang ada hanya teh dingin, kami berbincang bahwa kami ingin minuman hangat. Oleh karena itu, kami membeli teh hitam hangat dan cokelat panas di mesin penjual otomatis dekat pintu masuk taman. Setelah minum cokelat panas yang manis, tubuh segera terasa hangat. Kami memasukkan semua sampah ke dalam kantong untuk dibawa pulang, lalu berpisah sekitar pukul 5.',
      },
    ],
    questions: [
      {
        questionJp: 'ピクニックにくだものをもってきたのはだれですか。',
        questionId: 'Siapa yang membawa buah ke piknik?',
        options: [
          'わたし',
          'さとうさん',
          'ワンさん',
          'リーさん',
        ],
        optionsId: [
          'Penulis',
          'Sato',
          'Wang',
          'Lee',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menyebutkan Wang memotong dan membawa buah-buahan manis (ワンさんはあまいくだものをきって).',
      },
      {
        questionJp: 'ごご３じごろ、どうしてあたたかいのみものをかいましたか。',
        questionId: 'Sekitar pukul 3 sore, mengapa mereka membeli minuman hangat?',
        options: [
          'つめたいおちゃをぜんぶのんでしまったから',
          'あまいココアがやすくなっていたから',
          'おにぎりがたくさんあまっていたから',
          'かぜがふいてさむくなったから',
        ],
        optionsId: [
          'Karena teh dingin sudah habis diminum semua',
          'Karena cokelat panas manis sedang murah',
          'Karena onigiri masih tersisa banyak',
          'Karena angin bertiup dan menjadi dingin',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menjelaskan sekitar pukul 3 angin bertiup dan udara menjadi dingin (すこしかぜがふいてさむくなりました), sehingga mereka membeli minuman hangat.',
      },
      {
        questionJp: 'このはなしとあっているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan cerita ini?',
        options: [
          'ごみをぜんぶもちかえって５じごろかえった。',
          'わたしは３しゅるいのおにぎりをつくった。',
          'ピクニックにいったのはぜんぶで４にんだった。',
          'あたたかいこうちゃはこうえんのきっさてんでかった。',
        ],
        optionsId: [
          'Membawa pulang semua sampah dan pulang sekitar pukul 5.',
          'Penulis membuat 3 jenis onigiri.',
          'Total orang yang pergi piknik ada 4 orang.',
          'Teh hitam hangat dibeli di kafe taman.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyatakan mereka memasukkan semua sampah ke kantong untuk dibawa pulang dan berpisah sekitar pukul 5. (Jumlah peserta 5 orang termasuk penulis, onigiri 2 jenis, minuman dibeli di vending machine).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Memilih Restoran untuk Ulang Tahun Ibu',
    titleJp: 'ははのたんじょうびのレストランえらび',
    paragraphs: [
      {
        jp: 'らいしゅうのもくようびはははのたんじょうびですから、かぞくみんなでレストランへばんごはんをたべにいくことにしました。ちちとあにとわたしの３にんで、どのみせがいいかはなしあいました。はじめに、えきのまえにあるゆうめいなラーメンやがこうほにでました。そこのラーメンは安くてとてもおいしいですが、からいあじがおおいです。はははからいものがにがてなので、そのみせはやめることにしました。',
        id: 'Kamis minggu depan adalah ulang tahun ibu, jadi kami memutuskan pergi makan malam ke restoran bersama seluruh keluarga. Ayah, kakak laki-laki, dan saya bertiga berdiskusi restoran mana yang bagus. Awalnya, kedai ramen terkenal di depan stasiun masuk pilihan. Ramen di sana murah dan sangat enak, tetapi kebanyakan rasanya pedas. Karena ibu tidak kuat makanan pedas, kami memutuskan tidak memilih tempat itu.',
      },
      {
        jp: 'つぎに、ホテルのなかにあるフランスりょうりのレストランをしらべました。けしきがとてもきれいで、あまいケーキもゆうめいだそうです。でも、ひとり１まんえんいじょうかかって、わたしたちのこづかいではたかすぎました。それに、ちちはナイフとフォークをつかうのがあまりすきではありません。もっとゆっくりリラックスしてたべられるみせのほうがいいとおもいました。',
        id: 'Berikutnya, kami memeriksa restoran masakan Prancis di dalam hotel. Katanya pemandangannya sangat indah dan kue manisnya juga terkenal. Namun, biayanya lebih dari 10.000 yen per orang, terlalu mahal untuk uang saku kami. Lagipula, ayah kurang suka memakai pisau dan garpu. Kami berpikir lebih baik memilih restoran yang bisa membuat kami makan dengan lebih santai.',
      },
      {
        jp: 'さいごに、いえからあるいて１０ぷんのところにあるにほんりょうりのみせをみつけました。そこはしんせんなさかなのりょうりと、あたたかいおちゃ、それからあまいくだもののデザートが人気です。ねだんもちょうどよくて、しずかなへやもあります。はははさかながだいすきですから、きっとよろこぶとおもいます。きのう、あにがでんわでよやくをしてくれました。',
        id: 'Terakhir, kami menemukan restoran masakan Jepang yang berjarak 10 menit jalan kaki dari rumah. Di sana populer dengan hidangan ikan segar, teh hangat, serta hidangan penutup buah manis. Harganya juga pas dan ada ruangan yang tenang. Karena ibu sangat suka ikan, kami rasa ibu pasti akan senang. Kemarin, kakak sudah memesannya lewat telepon.',
      },
    ],
    questions: [
      {
        questionJp: 'ラーメンやをやめたのはどうしてですか。',
        questionId: 'Mengapa mereka tidak memilih kedai ramen?',
        options: [
          'えきからとおいから',
          'からいあじがおおくて、ははがにがてだから',
          'ねだんがたかすぎるから',
          'よやくができなかったから',
        ],
        optionsId: [
          'Karena jauh dari stasiun',
          'Karena banyak rasa pedas dan ibu tidak kuat pedas',
          'Karena harganya terlalu mahal',
          'Karena tidak bisa reservasi',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menyebutkan ramen di sana kebanyakan pedas dan ibu tidak kuat makanan pedas (はははからいものがにがてなので).',
      },
      {
        questionJp: 'フランスりょうりのレストランについて、こまったことはなんですか。',
        questionId: 'Apa kendala mengenai restoran masakan Prancis?',
        options: [
          'けしきがあまりきれいではないこと',
          'あまいケーキがないこと',
          'ねだんがたかくて、ちちがナイフとフォークをあまりすきではないこと',
          'さかなのりょうりしかないこと',
        ],
        optionsId: [
          'Pemandangannya kurang indah',
          'Tidak ada kue manis',
          'Harganya mahal dan ayah kurang suka pisau dan garpu',
          'Hanya ada hidangan ikan',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menjelaskan harganya lebih dari 10.000 yen per orang (terlalu mahal) dan ayah kurang suka memakai pisau dan garpu.',
      },
      {
        questionJp: 'けっきょく、どのレストランをよやくしましたか。',
        questionId: 'Pada akhirnya, restoran mana yang dipesan?',
        options: [
          'えきのまえのラーメンや',
          'ホテルのフランスりょうりのレストラン',
          'あまいケーキだけのきっさてん',
          'いえからあるいて１０ぷんのにほんりょうりのみせ',
        ],
        optionsId: [
          'Kedai ramen di depan stasiun',
          'Restoran Prancis di hotel',
          'Kafe yang hanya menjual kue manis',
          'Restoran masakan Jepang 10 menit jalan kaki dari rumah',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menjelaskan akhirnya mereka memilih restoran masakan Jepang berjarak 10 menit jalan kaki dari rumah dan kakak sudah memesannya lewat telepon.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Kelas Memasak Akhir Pekan di Balai Warga',
    titleJp: 'しゅうまつのりょうりきょうしつ',
    paragraphs: [
      {
        jp: 'らいげつのだい２どようびに、まちのしみんセンターで「かんたんりょうりきょうしつ」がひらかれます。じかんはあさ１０じからひる１じまでです。りょうりがはじめてのひとでも、せんせいがやさしくおしえてくれますから、あんしんしてさんかできます。こんかいは、みんなに人気のオムライスと、あたたかいやさいスープをつくります。つくったあとは、さんかしゃみんなでいっしょにたべます。',
        id: 'Pada hari Sabtu minggu kedua bulan depan, akan diadakan "Kelas Memasak Mudah" di balai warga kota. Waktunya dari pukul 10 pagi sampai pukul 1 siang. Bagi pemula dalam memasak sekalipun, guru akan mengajar dengan ramah sehingga bisa ikut dengan tenang. Kali ini, kita akan membuat omurice yang populer dan sup sayuran hangat. Setelah selesai memasak, semua peserta akan makan bersama-sama.',
      },
      {
        jp: 'さんかひはひとり１０００えんで、たまご、とりにく、やさい、おこめなどのざいりょうひがぜんぶはいっています。のみものとして、つめたいおちゃもセンターでよういします。さんかするひとは、エプロンとてをふくタオル、それからメモをとるペンをもってきてください。ほうちょうやフライパン、おさら、スプーンなどのどうぐは、センターにありますからもってこなくてもいいです。',
        id: 'Biaya partisipasi 1.000 yen per orang, sudah termasuk semua biaya bahan seperti telur, daging ayam, sayur, dan beras. Sebagai minuman, teh dingin juga akan disiapkan oleh balai warga. Peserta harap membawa celemek, handuk untuk mengelap tangan, serta pena untuk mencatat. Peralatan seperti pisau dapur, penggorengan, piring, dan sendok sudah ada di balai warga sehingga tidak perlu dibawa.',
      },
      {
        jp: 'さんかできるのは１５にんまでです。さんかしたいひとは、こんげつの２５にちまでにしみんセンターのうけつけか、でんわでもうしこんでください。メールでのもうしこみはできませんから、ちゅういしてください。たまごやぎゅうにゅうのアレルギーがあるひとは、もうしこむときにかならずおしえてください。たのしくりょうりをならいましょう。',
        id: 'Jumlah peserta maksimal 15 orang. Bagi yang ingin ikut, silakan mendaftar paling lambat tanggal 25 bulan ini di resepsionis balai warga atau melalui telepon. Harap diperhatikan bahwa pendaftaran melalui email tidak dapat dilakukan. Bagi yang memiliki alergi telur atau susu, pastikan memberi tahu saat mendaftar. Mari belajar memasak dengan menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'さんかするひとがじぶんでもっていかなくてもいいものはどれですか。',
        questionId: 'Manakah barang yang TIDAK perlu dibawa sendiri oleh peserta?',
        options: [
          'フライパンとスプーン',
          'エプロン',
          'てをふくタオル',
          'メモをとるペン',
        ],
        optionsId: [
          'Penggorengan dan sendok',
          'Celemek',
          'Handuk lap tangan',
          'Pena untuk mencatat',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menyebutkan peralatan seperti pisau, penggorengan, piring, dan sendok sudah tersedia di balai warga sehingga tidak perlu dibawa.',
      },
      {
        questionJp: 'このきょうしつにもうしこむほうほうとして、ただしいものはどれですか。',
        questionId: 'Manakah cara mendaftar yang benar untuk kelas ini?',
        options: [
          'メールでもうしこむ',
          '２５にちまでにうけつけか、でんわでもうしこむ',
          'どようびのあさ１０じにそのままいく',
          '１０００えんをてがみでおくる',
        ],
        optionsId: [
          'Mendaftar melalui email',
          'Mendaftar paling lambat tanggal 25 di resepsionis atau lewat telepon',
          'Langsung datang Sabtu pukul 10 pagi',
          'Mengirim 1.000 yen lewat surat',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyatakan pendaftaran paling lambat tanggal 25 bulan ini di resepsionis atau lewat telepon, dan tidak menerima pendaftaran lewat email.',
      },
      {
        questionJp: 'さんかひの１０００えんにふくまれているものはなんですか。',
        questionId: 'Apa yang sudah termasuk dalam biaya partisipasi 1.000 yen?',
        options: [
          'エプロンとタオル',
          'ほうちょうとフライパン',
          'たまごやとりにくなどのざいりょうひ',
          'かぞくのおべんとう',
        ],
        optionsId: [
          'Celemek dan handuk',
          'Pisau dapur dan penggorengan',
          'Biaya bahan seperti telur dan daging ayam',
          'Bekal untuk keluarga',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menjelaskan biaya 1.000 yen sudah mencakup semua biaya bahan seperti telur, daging ayam, sayur, dan beras (ざいりょうひがぜんぶはいっています).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Bekerja Paruh Waktu di Kafe Dekat Stasiun',
    titleJp: 'えきのちかくのカフェのアルバイト',
    paragraphs: [
      {
        jp: 'わたしは３かげつまえから、えきのちかくのカフェでアルバイトをしています。しゅうまつ、どようびとにちようびのあさ９じからごご３じまではたらいています。わたしのしごとは、おきゃくさんのちゅうもんをきいて、コーヒーやこうちゃ、サンドイッチをはこぶことです。さいしょはメニューの名前がおぼえられなくてたいへんでしたが、いまはすっかりなれました。あさはとくにコーヒーとパンのセットがよくでます。',
        id: 'Sejak 3 bulan lalu, saya bekerja paruh waktu di kafe dekat stasiun. Pada akhir pekan, saya bekerja hari Sabtu dan Minggu dari pukul 9 pagi sampai pukul 3 sore. Tugas saya adalah mencatat pesanan pelanggan lalu mengantarkan kopi, teh hitam, dan sandwich. Awalnya sulit karena tidak hafal nama-nama menu, tetapi sekarang sudah benar-benar terbiasa. Pagi hari terutama paket kopi dan roti sangat laku.',
      },
      {
        jp: 'ひる１２じごろになると、おみせはいつもまんせきになります。あついコーヒーとつめたいアイスティーをまちがえないように、メモをよくみながらはこびます。おきゃくさんがかえったら、すぐにおさらやカップ、スプーンをかたづけて、だいどころであらいます。テーブルもきれいにふいて、つぎのおきゃくさんをあんないします。とてもいそがしいですが、ほかのスタッフとたすけあってはたらいています。',
        id: 'Sekitar pukul 12 siang, kafe selalu penuh. Agar tidak tertukar antara kopi panas dan es teh dingin, saya mengantarkannya sambil melihat catatan dengan teliti. Setelah pelanggan pulang, saya segera membereskan piring, cangkir, dan sendok lalu mencucinya di dapur. Meja juga saya lap bersih lalu mengarahkan pelanggan berikutnya. Meskipun sangat sibuk, saya bekerja sambil saling membantu dengan staf lain.',
      },
      {
        jp: 'ごご３じにしごとがおわると、てんちょうがおいしいコーヒーとケーキをだしてくれます。はたらいたあとにのむあまいカフェオレは、ほんとうにおいしいです。このアルバイトをはじめてから、いろいろなひととはなすのがたのしくなりました。おきゃくさんに「ありがとう、おいしかったよ」といわれると、つかれがぜんぶとんでいきます。これからもながくこのカフェではたらきたいとおもっています。',
        id: 'Ketika pekerjaan selesai pukul 3 sore, manajer kafe menyajikan kopi dan kue yang enak untuk saya. Cafe au lait manis yang diminum setelah bekerja rasanya benar-benar nikmat. Sejak mulai kerja paruh waktu ini, saya jadi senang berbicara dengan berbagai macam orang. Ketika pelanggan berkata "Terima kasih, enak sekali", semua rasa lelah langsung hilang. Ke depannya saya ingin bekerja lama di kafe ini.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはいつカフェでアルバイトをしていますか。',
        questionId: 'Kapan penulis bekerja paruh waktu di kafe?',
        options: [
          'まいにちのあさ９じから',
          'へいじつのごご３じまで',
          'どようびのよるだけ',
          'どようびとにちようびのあさ９じからごご３じまで',
        ],
        optionsId: [
          'Setiap hari mulai pukul 9 pagi',
          'Hari kerja sampai pukul 3 sore',
          'Hanya Sabtu malam',
          'Sabtu dan Minggu pukul 9 pagi sampai 3 sore',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menyebutkan penulis bekerja pada akhir pekan, yaitu Sabtu dan Minggu dari pukul 9 pagi sampai pukul 3 sore.',
      },
      {
        questionJp: 'コーヒーとアイスティーをまちがえないように、わたしはどうしていますか。',
        questionId: 'Agar tidak tertukar antara kopi dan es teh, apa yang dilakukan penulis?',
        options: [
          'メモをよくみながらはこぶ',
          'もういちどおきゃくさんにきく',
          'てんちょうにはこんでもらう',
          'カップにいろをつける',
        ],
        optionsId: [
          'Mengantarkan sambil melihat catatan dengan teliti',
          'Bertanya sekali lagi kepada pelanggan',
          'Meminta manajer mengantarkannya',
          'Memberi warna pada cangkir',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menyatakan penulis mengantarkan sambil melihat catatan dengan teliti (メモをよくみながらはこびます) agar tidak tertukar.',
      },
      {
        questionJp: 'しごとがおわったあと、てんちょうはなにをしてくれますか。',
        questionId: 'Setelah pekerjaan selesai, apa yang diberikan manajer kepada penulis?',
        options: [
          'サンドイッチをおみやげにくれる',
          'おいしいコーヒーとケーキをだしてくれる',
          'えきまでくるまでおくってくれる',
          'あたらしいメニューをおしえてくれる',
        ],
        optionsId: [
          'Memberikan sandwich sebagai oleh-oleh',
          'Menyajikan kopi dan kue yang enak',
          'Mengantar ke stasiun dengan mobil',
          'Mengajarkan menu baru',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyebutkan ketika pekerjaan selesai pukul 3 sore, manajer menyajikan kopi dan kue yang enak (おいしいコーヒーとケーキをだしてくれます).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Persiapan Masakan Hangat untuk Musim Dingin',
    titleJp: 'ふゆのあたたかいりょうりのじゅんび',
    paragraphs: [
      {
        jp: '１２がつになって、まいにちとてもさむくなりました。なつのあいだは、つめたいサラダやジュース、ひやしたくだものをよくたべていました。でも、こんなにさむいひには、つめたいものをたべるとからだがよけいにひえてしまいます。だから、ふゆのばんごはんはあたたかいスープやなべりょうりをつくることがふえました。あついりょうりをたべると、へやのなかもあたたかくかんじます。',
        id: 'Memasuki bulan Desember, setiap hari menjadi sangat dingin. Selama musim panas, saya sering makan salad dingin, jus, dan buah yang didinginkan. Namun, pada hari sedingin ini, kalau makan makanan dingin tubuh justru menjadi semakin kedinginan. Oleh karena itu, untuk makan malam musim dingin saya jadi lebih sering membuat sup hangat atau masakan nabe. Saat makan masakan panas, di dalam ruangan pun terasa hangat.',
      },
      {
        jp: 'こんしゅうのきんようびのよるは、とくべつにおいしいなべをつくるよていです。しごとがおわったら、えきのちかくのスーパーへよって、はくさい、ねぎ、にんじんなどのやさいをたくさんかいます。それから、とりにくとさかな、それにとうふもかうつもりです。なべはひとつのなべにざいりょうをぜんぶいれてにるだけなので、りょうりがかんたんです。あらいものもすくなくてすみますから、いそがしいよるにぴったりです。',
        id: 'Jumat malam minggu ini, saya berencana membuat nabe yang spesial lezat. Sepulang kerja, saya akan mampir ke supermarket dekat stasiun dan membeli banyak sayuran seperti sawi putih, daun bawang, dan wortel. Lalu, saya juga berencana membeli daging ayam, ikan, serta tahu. Karena nabe hanya tinggal memasukkan semua bahan ke satu panci lalu merebusnya, memasaknya mudah. Cucian piringnya juga sedikit, sehingga sangat cocok untuk malam yang sibuk.',
      },
      {
        jp: 'なべをたべたあとののこったスープには、おこめとたまごをいれてぞうすいにします。これがわたしのいちばんすきなたべかたです。しょくじのあとには、あたたかいりょくちゃをいれて、あまいみかんをたべます。にほんのふゆにみかんをたべるのは、とてもきもちがいいです。おいしいものをたくさんたべて、かぜをひかないようにげんきにふゆをすごしたいです。',
        id: 'Ke dalam kuah sisa setelah makan nabe, saya akan memasukkan nasi dan telur untuk dibuat bubur zosui. Ini adalah cara makan yang paling saya sukai. Setelah makan, saya menyeduh teh hijau hangat lalu makan jeruk mikan yang manis. Makan mikan di musim dingin Jepang terasa sangat menyenangkan. Dengan makan banyak makanan enak, saya ingin melewati musim dingin dengan sehat agar tidak masuk angin.',
      },
    ],
    questions: [
      {
        questionJp: 'ふゆに、わたしがつめたいものをあまりたべないりゆうはなんですか。',
        questionId: 'Mengapa pada musim dingin penulis jarang makan makanan dingin?',
        options: [
          'スーパーにやさいやくだものがうっていないから',
          'サラダをつくるじかんがないから',
          'からだがよけいにひえてしまうから',
          'なつにたべすぎてあきたから',
        ],
        optionsId: [
          'Karena di supermarket tidak dijual sayur dan buah',
          'Karena tidak ada waktu membuat salad',
          'Karena tubuh justru menjadi semakin kedinginan',
          'Karena bosan terlalu banyak makan saat musim panas',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menjelaskan pada hari dingin, jika makan makanan dingin tubuh menjadi semakin kedinginan (からだがよけいにひえてしまいます).',
      },
      {
        questionJp: 'なべりょうりがいそがしいよるにぴったりなのはどうしてですか。',
        questionId: 'Mengapa masakan nabe cocok untuk malam yang sibuk?',
        options: [
          'スーパーでつくったものがかえるから',
          'やさいをきらないでそのままいれるから',
          '５ふんぐらいですぐにできるから',
          'りょうりがかんたんで、あらいものもすくないから',
        ],
        optionsId: [
          'Karena bisa dibeli sudah jadi di supermarket',
          'Karena sayur dimasukkan langsung tanpa dipotong',
          'Karena bisa jadi dalam waktu sekitar 5 menit',
          'Karena memasaknya mudah dan cucian piringnya sedikit',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyebutkan nabe mudah dimasak di satu panci dan cucian piringnya sedikit (りょうりがかんたんです。あらいものもすくなくてすみますから).',
      },
      {
        questionJp: 'わたしのいちばんすきなたべかたはどれですか。',
        questionId: 'Manakah cara makan yang paling disukai penulis?',
        options: [
          'のこったスープにおこめとたまごをいれてたべること',
          'みかんをなべにいれてたべること',
          'つめたいサラダとあついおちゃをいっしょにたべること',
          'とりにくとさかなをべつべつにやいてたべること',
        ],
        optionsId: [
          'Memasukkan nasi dan telur ke dalam kuah sisa nabe',
          'Memasukkan jeruk mikan ke dalam nabe',
          'Makan salad dingin bersama teh panas',
          'Memanggang daging ayam dan ikan secara terpisah',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menjelaskan memasukkan nasi dan telur ke dalam kuah sisa nabe untuk dibuat zosui adalah cara makan favorit penulis.',
      },
    ],
    level: 'hard',
  },
];
