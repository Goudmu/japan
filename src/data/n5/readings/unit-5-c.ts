import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_5_C: QuizReadingRaw[] = [
  {
    title: 'Aturan Peminjaman Payung di Perpustakaan',
    titleJp: 'としょかんのかさのかしだしルール',
    level: 'medium',
    paragraphs: [
      {
        jp: 'さくらとしょかんでは、あめのひにむりょうでかさをかしています。きゅうにあめがふったときに、だれでもつかうことができます。かさはきいろとあおの二しゅるいがあります。どちらのかさもおおきくてじょうぶなので、とてもべんりです。かりたいときは、一かいのうけつけでとしょかんカードをみせてください。',
        id: 'Di Perpustakaan Sakura, payung dipinjamkan secara gratis pada hari hujan. Saat hujan turun tiba-tiba, siapa saja dapat menggunakannya. Payung tersedia dalam dua jenis, yaitu kuning dan biru. Kedua payung tersebut besar dan kuat sehingga sangat praktis. Saat ingin meminjam, silakan tunjukkan kartu perpustakaan di meja resepsionis lantai satu.',
      },
      {
        jp: 'ひとりがかりられるかさは、いっぽんだけです。かさをかりられるきかんは、みっかかんです。つかったあとは、かさをよくかわかしてからかえしてください。かえすときは、うけつけのよこにあるあかいはこにいれます。としょかんがしまっているときは、いりぐちのそとのポストにはいれられません。',
        id: 'Payung yang boleh dipinjam oleh satu orang hanya satu buah. Masa peminjaman payung adalah tiga hari. Setelah digunakan, silakan keringkan payung dengan baik sebelum mengembalikannya. Saat mengembalikan, masukkan ke dalam kotak merah di samping meja resepsionis. Ketika perpustakaan tutup, payung tidak bisa dimasukkan ke kotak pengembalian di luar pintu masuk.',
      },
      {
        jp: 'もし、かさをなくしたりこわしたりしたときは、すぐにスタッフにいってください。おかねをはらうひつようはありませんが、なまえをかみのうえにかきます。つぎのひともきもちよくつかえるように、ていねいにつかいましょう。あめのひも、どうぞあんしんしてとしょかんへきてください。みなさんのごりようをおまちしています。',
        id: 'Jika payung hilang atau rusak, segera beri tahu staf. Tidak perlu membayar uang, tetapi Anda perlu menuliskan nama di atas kertas. Mari gunakan dengan hati-hati agar orang berikutnya juga dapat memakainya dengan nyaman. Pada hari hujan pun, silakan datang ke perpustakaan dengan tenang. Kami menantikan kunjungan Anda semua.',
      },
    ],
    questions: [
      {
        questionJp: 'かさをかりるとき、なにをみせますか。',
        questionId: 'Saat meminjam payung, apa yang harus ditunjukkan?',
        options: [
          'がくせいしょうをみせます',
          'としょかんカードをみせます',
          'おかねをみせます',
          'あかいはこをみせます',
        ],
        optionsId: [
          'Menunjukkan kartu pelajar',
          'Menunjukkan kartu perpustakaan',
          'Menunjukkan uang',
          'Menunjukkan kotak merah',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf 1 disebutkan bahwa saat ingin meminjam payung, pengunjung harus menunjukkan kartu perpustakaan (としょかんカード) di meja resepsionis lantai 1.',
      },
      {
        questionJp: 'かさをかえすとき、どうしますか。',
        questionId: 'Saat mengembalikan payung, apa yang harus dilakukan?',
        options: [
          'いりぐちのそとのポストにいれます',
          '二かいのうけつけにわたします',
          'ぬれたままはこにいれます',
          'よくかわかしてあかいはこにいれます',
        ],
        optionsId: [
          'Memasukkan ke kotak luar pintu masuk',
          'Menyerahkan ke resepsionis lantai dua',
          'Memasukkan ke kotak dalam keadaan basah',
          'Mengeringkannya dengan baik lalu memasukkan ke kotak merah',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf 2 dijelaskan bahwa setelah dipakai, payung harus dikeringkan dengan baik (よくかわかしてから) lalu dimasukkan ke kotak merah di samping resepsionis.',
      },
      {
        questionJp: 'かさをこわしたときは、どうしますか。',
        questionId: 'Apa yang harus dilakukan jika merusak payung?',
        options: [
          'すぐにスタッフにいって、なまえをかきます',
          'あたらしいかさをかってかえします',
          'ごひゃくえんをはらいます',
          'だれにもいわないでかえります',
        ],
        optionsId: [
          'Segera melapor ke staf dan menuliskan nama',
          'Membeli payung baru untuk menggantinya',
          'Membayar lima ratus yen',
          'Pulang tanpa memberi tahu siapa pun',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyatakan jika payung hilang atau rusak, segera lapor ke staf, tidak perlu membayar uang, cukup menulis nama di kertas.',
      },
    ],
  },
  {
    title: 'Menata Ulang Kamar Sebelum Musim Panas',
    titleJp: 'なつのまえのへやのもようがえ',
    level: 'hard',
    paragraphs: [
      {
        jp: 'らいげつからなつになるので、にちようびのあさにへやをかたづけました。わたしのへやはすこしせまいですが、みなみがわにおおきいまどがあります。いままでは、べんきょうづくえをかべのまえにおいていました。でも、あかるいばしょでべんきょうしたかったので、つくえをまどのちかくへうごかしました。ほんだなもべっどのよこにうごかしたので、へやのまんなかがひろくなりました。',
        id: 'Karena bulan depan sudah memasuki musim panas, saya membereskan kamar pada Minggu pagi. Kamar saya agak sempit, tetapi memiliki jendela besar di sisi selatan. Selama ini saya meletakkan meja belajar di depan dinding. Namun, karena ingin belajar di tempat yang terang, saya memindahkan meja ke dekat jendela. Rak buku juga saya pindahkan ke samping tempat tidur sehingga bagian tengah kamar menjadi lebih luas.',
      },
      {
        jp: 'つぎに、おしいれのなかのふくをせいりしました。ふゆにきていたあついセーターやちゃいろいコートは、おおきいはこにいれておしいれのおくにしまいました。それから、しろいシャツやうすいスカートをだして、いつでもきられるようにしました。まえのなつにかったあおいぼうしもみつかったので、ドアのちかくにかけました。へやがきれいになって、きもちがとてもよくなりました。',
        id: 'Selanjutnya, saya merapikan pakaian di dalam lemari. Sweter tebal dan mantel cokelat yang dipakai saat musim dingin saya masukkan ke kotak besar lalu saya simpan di bagian dalam lemari. Setelah itu, saya mengeluarkan kemeja putih dan rok tipis agar bisa dipakai kapan saja. Topi biru yang saya beli musim panas lalu juga ketemu, jadi saya menggantungnya di dekat pintu. Kamar menjadi bersih dan perasaan saya menjadi sangat lega.',
      },
      {
        jp: 'ごごは、えきのちかくのかぐやへあたらしいいすをみにいきました。いまつかっているいすはふるくてかたいので、ながいじかんすわるとこしがいたくなります。みせでみっつのいすにすわってみて、いちばんやわらかいくろいいすをえらびました。ねだんは四千八百えんでしたが、さいふにおかねがたりたのでそのひにかいました。あしたからあたらしいいすでべんきょうするのがたのしみです。',
        id: 'Sore harinya, saya pergi ke toko perabot dekat stasiun untuk melihat kursi baru. Kursi yang dipakai sekarang sudah tua dan keras, sehingga pinggang terasa sakit jika duduk lama. Di toko saya mencoba duduk di tiga kursi, lalu memilih kursi hitam yang paling empuk. Harganya 4.800 yen, tetapi karena uang di dompet cukup, saya membelinya hari itu juga. Saya tidak sabar belajar dengan kursi baru mulai besok.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてべんきょうづくえをまどのちかくへうごかしましたか。',
        questionId: 'Mengapa meja belajar dipindahkan ke dekat jendela?',
        options: [
          'かべのまえがよごれていたからです',
          'まどをしめやすくするためです',
          'あかるいばしょでべんきょうしたかったからです',
          'ほんだながおおきすぎたからです',
        ],
        optionsId: [
          'Karena bagian depan dinding kotor',
          'Agar jendela mudah ditutup',
          'Karena ingin belajar di tempat yang terang',
          'Karena rak bukunya terlalu besar',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 dijelaskan alasan memindahkan meja ke dekat jendela adalah karena ingin belajar di tempat yang terang (あかるいばしょでべんきょうしたかったので).',
      },
      {
        questionJp: 'ふゆのふくはどうしましたか。',
        questionId: 'Apa yang dilakukan terhadap pakaian musim dingin?',
        options: [
          'はこにいれておしいれのおくにしまいました',
          'ドアのちかくにかけました',
          'ともだちにあげました',
          'べっどのうえにならべました',
        ],
        optionsId: [
          'Dimasukkan ke kotak lalu disimpan di bagian dalam lemari',
          'Digantung di dekat pintu',
          'Diberikan kepada teman',
          'Disusun di atas tempat tidur',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menyebutkan sweter tebal dan mantel cokelat dimasukkan ke kotak besar lalu disimpan di bagian dalam lemari (おしいれのおくにしまいました).',
      },
      {
        questionJp: 'かぐやでどんないすをかいましたか。',
        questionId: 'Kursi seperti apa yang dibeli di toko perabot?',
        options: [
          'しろくてかるいいす',
          'ちゃいろくてやすいす',
          'あおくておおきいいす',
          'くろくていちばんやわらかいいす',
        ],
        optionsId: [
          'Kursi putih yang ringan',
          'Kursi cokelat yang murah',
          'Kursi biru yang besar',
          'Kursi hitam yang paling empuk',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf 3 tertulis bahwa penulis mencoba tiga kursi dan memilih kursi hitam yang paling empuk (いちばんやわらかいくろいいす).',
      },
    ],
  },
  {
    title: 'Pengumuman Diskon Besar di Department Store Sakura',
    titleJp: 'さくらデパートのセールのおしらせ',
    level: 'hard',
    paragraphs: [
      {
        jp: 'さくらデパートでは、こんしゅうのきんようびからにちようびまで、はるのセールをおこないます。いつもはごぜん十じからごご八じまであいていますが、セールのみっかかんはごご九じまでえいぎょうします。一かいでは、おいしいおかしやおみやげをやすくうっています。二かいはふくのうりばで、シャツ、ズボン、スカート、うすいコートなどがたくさんあります。三かいにはくつやぼうし、かばんのうりばがあります。',
        id: 'Di Department Store Sakura, diskon musim semi akan diadakan mulai hari Jumat sampai Minggu pekan ini. Biasanya toko buka dari pukul 10.00 pagi hingga 20.00 malam, tetapi selama tiga hari diskon buka hingga pukul 21.00 malam. Di lantai satu, kue-kue lezat dan oleh-oleh dijual murah. Lantai dua adalah bagian pakaian dengan banyak kemeja, celana, rok, mantel tipis, dan lainnya. Di lantai tiga terdapat bagian sepatu, topi, dan tas.',
      },
      {
        jp: 'セールのあいだに五千えんいじょうかいものをすると、ねだんが二十パーセントやすくなります。クレジットカードでもげんきんでもはらうことができます。ただし、一かいのたべものは二十パーセントやすくなりませんから、ちゅういしてください。また、まいにちさいしょの百にんには、ちいさいタオルをプレゼントします。あさはとてもこみますから、はやめにくるといいでしょう。',
        id: 'Jika berbelanja 5.000 yen atau lebih selama masa diskon, harga akan mendapat potongan 20 persen. Pembayaran dapat dilakukan dengan kartu kredit maupun uang tunai. Namun, harap perhatikan bahwa makanan di lantai satu tidak mendapat potongan 20 persen. Selain itu, 100 orang pertama setiap harinya akan mendapatkan hadiah handuk kecil. Karena pagi hari sangat ramai, sebaiknya datang lebih awal.',
      },
      {
        jp: 'かったふくやくつのサイズがあわないときは、なのかいないにかえることができます。そのときは、かならずレシートとしょうひんをもってきてください。よごれたものや、すでにそとでつかったものはかえることができません。わからないことがあったら、一かいのあんないじょできいてください。ぜひかぞくやともだちといっしょにおこしください。',
        id: 'Jika ukuran pakaian atau sepatu yang dibeli tidak pas, barang dapat ditukar dalam waktu tujuh hari. Saat menukar, pastikan membawa struk belanja dan barangnya. Barang yang kotor atau sudah dipakai di luar tidak dapat ditukar. Jika ada hal yang tidak dimengerti, silakan bertanya di pusat informasi lantai satu. Silakan datang bersama keluarga atau teman.',
      },
    ],
    questions: [
      {
        questionJp: 'セールのあいだ、デパートはなんじまであいていますか。',
        questionId: 'Selama masa diskon, department store buka sampai jam berapa?',
        options: [
          'ごご九じまでです',
          'ごご八じまでです',
          'ごご七じまでです',
          'ごご十じまでです',
        ],
        optionsId: [
          'Sampai pukul 9 malam',
          'Sampai pukul 8 malam',
          'Sampai pukul 7 malam',
          'Sampai pukul 10 malam',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menjelaskan biasanya buka sampai pukul 20.00, tetapi selama tiga hari diskon buka sampai pukul 21.00 (ごご九じまで).',
      },
      {
        questionJp: '二十パーセントやすくなるのは、どのばあいですか。',
        questionId: 'Dalam kondisi apa pembeli mendapat potongan 20 persen?',
        options: [
          '一かいでおかしを五千えんかったとき',
          'さいしょの百にんにはいったとき',
          '二かいや三かいで五千えんいじょうかったとき',
          'クレジットカードだけはらったとき',
        ],
        optionsId: [
          'Saat membeli kue 5.000 yen di lantai satu',
          'Saat termasuk 100 orang pertama',
          'Saat berbelanja 5.000 yen atau lebih di lantai dua atau tiga',
          'Saat membayar hanya dengan kartu kredit',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan belanja 5.000 yen ke atas mendapat diskon 20%, namun makanan di lantai 1 tidak termasuk diskon ini.',
      },
      {
        questionJp: 'ふくのサイズをかえたいとき、なにがひつようですか。',
        questionId: 'Saat ingin menukar ukuran pakaian, apa yang diperlukan?',
        options: [
          'プレゼントのタオルとクレジットカード',
          'レシートとよごれていないしょうひん',
          'デパートのカードとげんきん',
          'あたらしいはことなまえのかみ',
        ],
        optionsId: [
          'Handuk hadiah dan kartu kredit',
          'Struk belanja dan barang yang tidak kotor',
          'Kartu department store dan uang tunai',
          'Kotak baru dan kertas berisi nama',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyatakan penukaran dalam 7 hari wajib membawa struk dan barangnya, serta barang tidak boleh kotor atau sudah dipakai di luar.',
      },
    ],
  },
  {
    title: 'Mengirim Paket Pakaian dan Oleh-Oleh ke Indonesia',
    titleJp: 'インドネシアへにもつをおくるひ',
    level: 'hard',
    paragraphs: [
      {
        jp: 'きのうのごぜん、ブディさんはかぞくへプレゼントをおくるためにゆうびんきょくへいきました。おおきいダンボールのはこのなかに、いろいろなおみやげをいれました。おかあさんにはあたたかいピンクのセーター、おとうさんにはあおいシャツをかいました。いもうとには、きょうとりょこうでかったまっちゃのクッキーを二はこいれました。はこはとてもおもかったので、いえからゆうびんきょくまでバスでいきました。',
        id: 'Kemarin pagi, Budi pergi ke kantor pos untuk mengirim hadiah kepada keluarganya. Di dalam kotak kardus besar, ia memasukkan berbagai oleh-oleh. Untuk ibu ia membeli sweter merah muda yang hangat, dan untuk ayah ia membeli kemeja biru. Untuk adiknya, ia memasukkan dua kotak kue teh hijau yang dibeli saat wisata ke Kyoto. Karena kotaknya sangat berat, ia pergi dari rumah ke kantor pos naik bus.',
      },
      {
        jp: 'ゆうびんきょくのひとに、ふねでおくるほうほうとひこうきでおくるほうほうをせつめいしてもらいました。ふねでおくると二千八百えんでやすいですが、インドネシアにつくまでいっかげつくらいかかります。ひこうきでおくると五千二百えんでたかいですが、いっしゅうかんくらいでつきます。ブディさんはすこしまよいましたが、ひこうきでおくることにしました。とおかごはおかあさんのたんじょうびなので、まにあわせたかったからです。',
        id: 'Petugas kantor pos menjelaskan cara pengiriman lewat kapal laut dan lewat pesawat. Jika dikirim lewat kapal, biayanya murah yaitu 2.800 yen, tetapi butuh sekitar satu bulan untuk sampai ke Indonesia. Jika dikirim lewat pesawat, biayanya mahal yaitu 5.200 yen, tetapi sampai dalam sekitar satu minggu. Budi sempat ragu sejenak, namun memutuskan mengirim lewat pesawat. Sebab, sepuluh hari lagi adalah ulang tahun ibunya, sehingga ia ingin paket itu tiba tepat waktu.',
      },
      {
        jp: 'はこをしめるまえに、ブディさんはかぞくへみじかいてがみもいれました。てがみには、「にほんのせいかつはとてもたのしいです。からだにきをつけてください」とかきました。まどぐちでおかねをはらってから、にもつのばんごうがかいてあるかみをもらいました。このばんごうがあると、インターネットでにもつがいまどこにあるかみることもできます。ブディさんはかぞくがよろこぶかおをかんがえて、うれしくなりました。',
        id: 'Sebelum menutup kotak, Budi juga memasukkan surat pendek untuk keluarganya. Di dalam surat itu ia menulis, "Kehidupan di Jepang sangat menyenangkan. Jaga kesehatan kalian ya." Setelah membayar di loket, ia menerima kertas yang bertuliskan nomor resi paket. Dengan nomor ini, ia juga bisa mengecek di internet di mana posisi paketnya sekarang. Budi merasa senang membayangkan wajah gembira keluarganya.',
      },
    ],
    questions: [
      {
        questionJp: 'ブディさんはいもうとにどんなおみやげをおくりましたか。',
        questionId: 'Oleh-oleh apa yang dikirim Budi untuk adiknya?',
        options: [
          'ピンクのセーター',
          'あおいシャツ',
          'あたたかいぼうし',
          'まっちゃのクッキー',
        ],
        optionsId: [
          'Sweter merah muda',
          'Kemeja biru',
          'Topi hangat',
          'Kue teh hijau',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf 1 disebutkan bahwa untuk adiknya, Budi memasukkan dua kotak kue teh hijau (まっちゃのクッキー) yang dibeli di Kyoto.',
      },
      {
        questionJp: 'どうしてひこうきでにもつをおくることにしましたか。',
        questionId: 'Mengapa Budi memutuskan mengirim paket lewat pesawat?',
        options: [
          'ふねよりねだんがやすいからです',
          'おかあさんのたんじょうびにまにあわせたかったからです',
          'はこがとてもかるかったからです',
          'ゆうびんきょくのひとにたのまれたからです',
        ],
        optionsId: [
          'Karena harganya lebih murah daripada kapal laut',
          'Karena ingin paket tiba tepat waktu untuk ulang tahun ibunya',
          'Karena kotaknya sangat ringan',
          'Karena diminta oleh petugas kantor pos',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyebutkan bahwa sepuluh hari lagi ulang tahun ibunya (とおかごはおかあさんのたんじょうび), sehingga Budi memilih pesawat agar sampai dalam satu minggu.',
      },
      {
        questionJp: 'まどぐちでもらったかみで、なにができますか。',
        questionId: 'Apa yang bisa dilakukan dengan kertas yang diterima di loket?',
        options: [
          'つぎににもつをやすくおくれます',
          'バスにむりょうでのれます',
          'にもつがいまどこにあるかインターネットでみられます',
          'おみやげをもうひとつもらえます',
        ],
        optionsId: [
          'Bisa mengirim paket lebih murah berikutnya',
          'Bisa naik bus secara gratis',
          'Bisa melihat lokasi paket saat ini di internet',
          'Bisa mendapatkan satu oleh-oleh lagi',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menjelaskan bahwa dengan nomor pada kertas tersebut, Budi bisa mengecek keberadaan paketnya melalui internet.',
      },
    ],
  },
  {
    title: 'Mencari Sepatu Olahraga Baru yang Pas',
    titleJp: 'ちょうどいいうんどうぐつをさがして',
    level: 'hard',
    paragraphs: [
      {
        jp: 'けんじさんはさいきんいそがしくて、ぜんぜんうんどうをしていませんでした。からだのために、らいしゅうからまいあさこうえんをはしることにしました。でも、いまもっているくつはふるくてそこがうすくなっています。そこで、どようびのごごにショッピングモールのくつやへいきました。みせのなかには、いろんないろやデザインのうんどうぐつがたくさんならんでいました。',
        id: 'Akhir-akhir ini Kenji sibuk dan sama sekali tidak berolahraga. Demi kesehatan tubuhnya, mulai minggu depan ia memutuskan untuk lari setiap pagi di taman. Namun, sepatu yang ia miliki sekarang sudah tua dan solnya menipis. Oleh karena itu, pada Sabtu sore ia pergi ke toko sepatu di mal. Di dalam toko, berjajar banyak sepatu olahraga dengan berbagai warna dan desain.',
      },
      {
        jp: 'はじめに、けんじさんはくろいくつの二十六センチをはいてみました。デザインはとてもかっこよかったですが、つまさきがすこしせまくていたかったです。てんいんさんにそうだんすると、「はしるくつは、すこしおおきめがいいですよ」とおしえてくれました。つぎに、あおい二十七センチのくつをはいてみました。とてもかるくて、あるいてもぜんぜんいたくありませんでした。',
        id: 'Mula-mula, Kenji mencoba memakai sepatu hitam ukuran 26 cm. Desainnya sangat keren, tetapi bagian ujung jarinya agak sempit dan sakit. Saat berkonsultasi dengan pegawai toko, ia diberi tahu, "Sepatu lari sebaiknya sedikit lebih besar." Berikutnya, ia mencoba sepatu biru ukuran 27 cm. Sepatu itu sangat ringan dan sama sekali tidak sakit saat dipakai berjalan.',
      },
      {
        jp: 'そのあおいくつのねだんは六千八百えんでした。けんじさんはさいふのなかをみて、七千えんあることをたしかめました。ちょうどおかねがたりたので、すぐにレジで買うことにしました。ふるいくつはふくろにいれて、あたらしいくつをはいたままいえへかえりました。あしたのあさは、六じにおきてこうえんへいくよていです。',
        id: 'Harga sepatu biru itu adalah 6.800 yen. Kenji melihat isi dompetnya dan memastikan ada 7.000 yen. Karena uangnya pas dan cukup, ia segera membelinya di kasir. Sepatu lamanya ia masukkan ke dalam kantong, lalu ia pulang ke rumah sambil langsung memakai sepatu barunya. Besok pagi, ia berencana bangun pukul enam untuk pergi ke taman.',
      },
    ],
    questions: [
      {
        questionJp: 'けんじさんはどうしてくろいくつを買いませんでしたか。',
        questionId: 'Mengapa Kenji tidak membeli sepatu hitam?',
        options: [
          'ねだんがたかすぎたからです',
          'つまさきがせまくていたかったからです',
          'デザインがきにいりませんでした',
          'さいふにおかねがたりなかったからです',
        ],
        optionsId: [
          'Karena harganya terlalu mahal',
          'Karena ujung jarinya sempit dan sakit',
          'Karena tidak menyukai desainnya',
          'Karena uang di dompet tidak cukup',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menjelaskan bahwa sepatu hitam ukuran 26 cm desainnya keren, tetapi ujung jarinya agak sempit dan sakit (つまさきがすこしせまくていたかったです).',
      },
      {
        questionJp: 'けんじさんはなんセンチのくつを買いましたか。',
        questionId: 'Sepatu ukuran berapa cm yang dibeli Kenji?',
        options: [
          '二十七センチのあおいくつ',
          '二十六センチのくろいくつ',
          '二十七センチのくろいくつ',
          '二十六センチのあおいくつ',
        ],
        optionsId: [
          'Sepatu biru ukuran 27 cm',
          'Sepatu hitam ukuran 26 cm',
          'Sepatu hitam ukuran 27 cm',
          'Sepatu biru ukuran 26 cm',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 dan 3 menunjukkan bahwa Kenji memilih dan membeli sepatu biru ukuran 27 cm yang ringan dan nyaman.',
      },
      {
        questionJp: 'くつを買ったあと、けんじさんはどうやってかえりましたか。',
        questionId: 'Setelah membeli sepatu, bagaimana cara Kenji pulang?',
        options: [
          'あたらしいくつをふくろにいれてかえりました',
          'こうえんをはしってかえりました',
          'ふるいくつをみせにおいてかえりました',
          'あたらしいくつをはいたままかえりました',
        ],
        optionsId: [
          'Memasukkan sepatu baru ke dalam kantong lalu pulang',
          'Berlari di taman lalu pulang',
          'Meninggalkan sepatu lama di toko lalu pulang',
          'Pulang sambil langsung memakai sepatu baru',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyebutkan Kenji memasukkan sepatu lamanya ke kantong dan pulang sambil memakai sepatu barunya (あたらしいくつをはいたままいえへかえりました).',
      },
    ],
  },
  {
    title: 'Pengalaman Pertama Memakai Kimono di Kyoto',
    titleJp: 'きょうとではじめてきものをきたひ',
    level: 'hard',
    paragraphs: [
      {
        jp: 'せんしゅうのどようび、リナさんはともだちのゆみさんときょうとへりょこうにいきました。ふたりは、おてらのちかくのレンタルみせできものをかりることにしました。みせには、あか、あお、みどりなどきれいなきものがたくさんありました。リナさんははるらしいピンクのきものと、しろいおびをえらびました。みせのひとがじゅうごふんくらいできれいにきせてくれました。',
        id: 'Sabtu minggu lalu, Rina pergi berwisata ke Kyoto bersama temannya, Yumi. Mereka berdua memutuskan menyewa kimono di toko penyewaan dekat kuil. Di toko terdapat banyak kimono cantik berwarna merah, biru, hijau, dan lainnya. Rina memilih kimono merah muda yang cocok dengan musim semi dan obi putih. Pegawai toko memakaikannya dengan rapi dalam waktu sekitar lima belas menit.',
      },
      {
        jp: 'きものをかりるねだんは、くつとかばんもいっしょで四千えんでした。みせのルールで、きものはごご五じまでにかえさなければなりません。もし五じをすぎると、せんえんよぶんにはらうことになります。ふたりはまずおてらへいって、さくらのきのしたでたくさんしゃしんをとりました。ぞうりであるくのはすこしむずかしかったですが、ゆっくりあるいたのでだいじょうぶでした。',
        id: 'Harga sewa kimono termasuk alas kaki dan tas adalah 4.000 yen. Menurut aturan toko, kimono harus dikembalikan sebelum pukul 5 sore. Jika melewati pukul 5, penyewa harus membayar tambahan 1.000 yen. Mereka berdua pertama pergi ke kuil dan mengambil banyak foto di bawah pohon sakura. Berjalan dengan sandal zori agak sulit, tetapi karena berjalan pelan, tidak ada masalah.',
      },
      {
        jp: 'そのあと、おみやげやでだいがくのともだちにおかしとせんすを買いました。かふぇでまっちゃのアイスクリームもたべて、とてもたのしかったです。よじはんまえにレンタルみせにもどって、じぶんのふくにきがえました。じかんにまにあったので、よぶんなおかねをはらわずにすみました。リナさんは「つぎはあきにまたきたいです」とゆみさんにはなしました。',
        id: 'Setelah itu, mereka membeli kue dan kipas lipat di toko oleh-oleh untuk teman-teman kampus. Mereka juga makan es krim teh hijau di kafe dan sangat bersenang-senang. Sebelum pukul 16.30, mereka kembali ke toko penyewaan dan berganti ke pakaian sendiri. Karena tiba tepat waktu, mereka tidak perlu membayar biaya tambahan. Rina berkata kepada Yumi, "Lain kali aku ingin datang lagi saat musim gugur."',
      },
    ],
    questions: [
      {
        questionJp: 'リナさんはどんないろのきものをえらびましたか。',
        questionId: 'Kimono warna apa yang dipilih Rina?',
        options: [
          'あかいきものとあおいおび',
          'みどりのきものとくろいおび',
          'ピンクのきものとしろいおび',
          'しろいきものとピンクのおび',
        ],
        optionsId: [
          'Kimono merah dan obi biru',
          'Kimono hijau dan obi hitam',
          'Kimono merah muda dan obi putih',
          'Kimono putih dan obi merah muda',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menyebutkan bahwa Rina memilih kimono merah muda yang cocok dengan musim semi dan obi putih (ピンクのきものと、しろいおび).',
      },
      {
        questionJp: 'ごご五じをすぎてきものをかえすと、どうなりますか。',
        questionId: 'Apa yang terjadi jika mengembalikan kimono lewat pukul 5 sore?',
        options: [
          'くつをかえすことができません',
          'もういちど四千えんはらいます',
          'おてらにはいれなくなります',
          'せんえんよぶんにはらいます',
        ],
        optionsId: [
          'Tidak bisa mengembalikan alas kaki',
          'Membayar 4.000 yen sekali lagi',
          'Tidak bisa masuk ke kuil',
          'Membayar tambahan 1.000 yen',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyatakan jika melewati pukul 5 sore, harus membayar tambahan 1.000 yen (せんえんよぶんにはらうことになります).',
      },
      {
        questionJp: 'ふたりはなんじごろレンタルみせにもどりましたか。',
        questionId: 'Sekitar jam berapa mereka berdua kembali ke toko penyewaan?',
        options: [
          'ごご四じはんまえです',
          'ごご五じすぎです',
          'ごご三じまえです',
          'ごご六じごろです',
        ],
        optionsId: [
          'Sebelum pukul 16.30',
          'Lewat pukul 17.00',
          'Sebelum pukul 15.00',
          'Sekitar pukul 18.00',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menjelaskan bahwa mereka kembali ke toko penyewaan sebelum pukul 16.30 (よじはんまえにもどって), sehingga tidak terkena biaya tambahan.',
      },
    ],
  },
  {
    title: 'Aturan Menjaga Kebersihan Ruang Bersama di Asrama',
    titleJp: 'りょうのきょうようスペースのルール',
    level: 'hard',
    paragraphs: [
      {
        jp: 'さくらりょうにすむみなさんは、みんながつかうばしょをきれいにたもってください。まず、いりぐちでくつをぬいだら、じぶんのへやばんごうのくつばこにいれます。あめのひにつかったかさは、そとのかさたてにおいてください。ぬれたかさやよごれたくつを、じぶんのへやにもっていくことはできません。みんなでルールをまもって、げんかんをきれいにしましょう。',
        id: 'Semua penghuni Asrama Sakura harap menjaga kebersihan tempat yang digunakan bersama. Pertama, setelah melepas sepatu di pintu masuk, masukkan ke rak sepatu sesuai nomor kamar masing-masing. Payung yang dipakai saat hujan harap diletakkan di tempat payung di luar. Payung basah dan sepatu kotor tidak boleh dibawa ke kamar sendiri. Mari patuhi aturan bersama agar area pintu masuk tetap bersih.',
      },
      {
        jp: '一かいのだいどころは、あさ六じからよる十じまでつかうことができます。りょうりをしたあとは、つかったなべやおさらをすぐにあらってください。テーブルのうえがよごれたら、ふきんでふくようにしましょう。れいぞうこにたべものをいれるときは、かならずじぶんのなまえとひづけをペンでかきます。なまえがないたべものは、まいしゅうにちようびのよるにすてます。',
        id: 'Dapur di lantai satu dapat digunakan dari pukul 6 pagi hingga 10 malam. Setelah memasak, segera cuci panci dan piring yang digunakan. Jika permukaan meja kotor, laplah dengan kain lap. Saat menyimpan makanan di kulkas, pastikan menulis nama sendiri dan tanggal dengan pena. Makanan yang tidak memiliki nama akan dibuang setiap Minggu malam.',
      },
      {
        jp: 'テレビがあるリビングは、ともだちとはなしたりべんきょうしたりするばしょです。よる十じになったら、リビングのでんきをけしてしずかにしてください。おそいじかんにおおきいこえではなすと、ちかくのへやのひとがねられません。ごみをすてるときは、もえるごみともえないごみをきちんとわけます。なにかこまったことがあったら、いつでもかんりにんにそうだんしてください。',
        id: 'Ruang tamu yang memiliki televisi adalah tempat untuk berbincang dengan teman atau belajar. Saat pukul 10 malam, matikan lampu ruang tamu dan harap tenang. Jika berbicara dengan suara keras di jam malam, penghuni kamar dekat sana tidak bisa tidur. Saat membuang sampah, pisahkan dengan benar antara sampah yang bisa dibakar dan tidak bisa dibakar. Jika ada kesulitan, silakan berkonsultasi dengan pengelola kapan saja.',
      },
    ],
    questions: [
      {
        questionJp: 'ぬれたかさはどこにおきますか。',
        questionId: 'Di mana payung yang basah harus diletakkan?',
        options: [
          'そとのかさたてにおきます',
          'じぶんのへやにおきます',
          'くつばこのなかにおきます',
          'リビングのドアのよこにおきます',
        ],
        optionsId: [
          'Diletakkan di tempat payung di luar',
          'Diletakkan di kamar sendiri',
          'Diletakkan di dalam rak sepatu',
          'Diletakkan di samping pintu ruang tamu',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan payung yang dipakai saat hari hujan harus diletakkan di tempat payung di luar (そとのかさたてにおいてください).',
      },
      {
        questionJp: 'れいぞうこにあるなまえがないたべものは、どうなりますか。',
        questionId: 'Apa yang terjadi pada makanan tanpa nama di dalam kulkas?',
        options: [
          'だれがたべてもいいです',
          'にちようびのよるにすてられます',
          'かんりにんがへやへもっていきます',
          'つぎのあさにあらわれます',
        ],
        optionsId: [
          'Boleh dimakan oleh siapa saja',
          'Akan dibuang pada Minggu malam',
          'Akan dibawa pengelola ke kamar',
          'Akan dicuci keesokan paginya',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyatakan bahwa makanan tanpa nama akan dibuang setiap Minggu malam (まいしゅうにちようびのよるにすてます).',
      },
      {
        questionJp: 'よる十じになったら、リビングでどうしなければなりませんか。',
        questionId: 'Saat pukul 10 malam, apa yang harus dilakukan di ruang tamu?',
        options: [
          'テレビをみながらごはんをたべます',
          'ごみをそとにだします',
          'でんきをけしてしずかにします',
          'ともだちとべんきょうをはじめます',
        ],
        optionsId: [
          'Makan sambil menonton televisi',
          'Mengeluarkan sampah ke luar',
          'Mematikan lampu dan bersikap tenang',
          'Mulai belajar bersama teman',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menegaskan bahwa pada pukul 10 malam lampu ruang tamu harus dimatikan dan penghuni harus tenang agar kamar sekitar bisa tidur.',
      },
    ],
  },
  {
    title: 'Dompet yang Tertinggal di Minimarket',
    titleJp: 'コンビニにわすれたさいふ',
    level: 'hard',
    paragraphs: [
      {
        jp: 'きんようびのよる、たろうさんはだいがくからかえるときに、つよいあめにふられました。かさをもっていなかったので、いえのちかくのコンビニによりました。そこで、五百えんのとうめいなかさと、ばんごはんのおべんとうとおちゃを買いました。ぜんぶで千二百えんでしたが、げんきんではらいました。そのとき、にもつがおおくて、レジのよこにさいふをおいたままわすれてしまいました。',
        id: 'Pada Jumat malam saat pulang dari universitas, Taro kehujanan deras. Karena tidak membawa payung, ia mampir ke minimarket dekat rumah. Di sana, ia membeli payung bening seharga 500 yen, bento untuk makan malam, dan teh. Totalnya 1.200 yen dan ia membayar dengan uang tunai. Saat itu, karena barang bawaannya banyak, ia lupa meninggalkan dompetnya di samping kasir.',
      },
      {
        jp: 'いえについてから、たろうさんはコートのポケットをさわりましたが、くろいさいふがありませんでした。かばんのなかもさがしましたが、どこにもみあたりませんでした。さいふのなかには、おかねだけでなくがくせいしょうやキャッシュカードもはいっています。たろうさんはとてもあわてて、かったばかりのかさをさしてコンビニへはしってもどりました。よるのあめはとてもつめたかったです。',
        id: 'Setelah sampai di rumah, Taro meraba saku mantelnya, tetapi dompet hitamnya tidak ada. Ia juga mencari di dalam tas, tetapi tidak ditemukan di mana pun. Di dalam dompet tidak hanya ada uang, melainkan juga kartu mahasiswa dan kartu ATM. Taro sangat panik lalu berlari kembali ke minimarket sambil memakai payung yang baru saja dibelinya. Hujan malam itu terasa sangat dingin.',
      },
      {
        jp: 'コンビニにつくと、さっきのてんいんさんがたろうさんのことをおぼえていました。てんいんさんは、「くろいさいふですね。なかにがくせいしょうがあったので、だいじにあずかっていましたよ」といいました。たろうさんはなかのものをたしかめて、ぜんぶそろっていたのでほんとうにあんしんしました。なんども「ありがとうございます」とおれいをいっていえへかえりました。これからは、買いもののあとにかならずさいふをたしかめようと決めました。',
        id: 'Sesampainya di minimarket, pegawai toko yang tadi masih mengingat Taro. Pegawai itu berkata, "Dompet hitam ya. Karena di dalamnya ada kartu mahasiswa, kami menyimpannya dengan baik." Taro memeriksa isinya dan merasa sangat lega karena semuanya lengkap. Ia mengucapkan terima kasih berkali-kali lalu pulang ke rumah. Mulai sekarang, ia bertekad selalu memeriksa dompet setelah berbelanja.',
      },
    ],
    questions: [
      {
        questionJp: 'たろうさんはコンビニでなにを買いましたか。',
        questionId: 'Apa yang dibeli Taro di minimarket?',
        options: [
          'くろいさいふとおちゃ',
          'コートとおべんとう',
          'かさとおかしとジュース',
          'かさとおべんとうとおちゃ',
        ],
        optionsId: [
          'Dompet hitam dan teh',
          'Mantel dan bento',
          'Payung, kue, dan jus',
          'Payung, bento, dan teh',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menyebutkan Taro membeli payung bening, bento makan malam, dan teh (とうめいなかさと、ばんごはんのおべんとうとおちゃ).',
      },
      {
        questionJp: 'たろうさんはいつさいふがないことにきづきましたか。',
        questionId: 'Kapan Taro menyadari bahwa dompetnya tidak ada?',
        options: [
          'だいがくをでたとき',
          'コンビニのまえであるいているとき',
          'いえについてコートのポケットをさわったとき',
          'ばんごはんをたべおわったあと',
        ],
        optionsId: [
          'Saat keluar dari universitas',
          'Saat berjalan di depan minimarket',
          'Saat sampai di rumah dan meraba saku mantelnya',
          'Setelah selesai makan malam',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan setelah sampai di rumah, Taro meraba saku mantelnya dan menyadari dompet hitamnya tidak ada.',
      },
      {
        questionJp: 'コンビニにもどったあと、さいふはどうなっていましたか。',
        questionId: 'Setelah kembali ke minimarket, bagaimana keadaan dompetnya?',
        options: [
          'だれかにもっていかれていました',
          'てんいんさんがあずかっていて、なかのものもぜんぶありました',
          'おかねだけなくなっていました',
          'みせのそとにおちていました',
        ],
        optionsId: [
          'Sudah dibawa oleh seseorang',
          'Disimpan oleh pegawai toko dan semua isinya masih lengkap',
          'Hanya uangnya yang hilang',
          'Terjatuh di luar toko',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menjelaskan pegawai toko menyimpannya dengan aman dan saat diperiksa, semua isi dompet lengkap.',
      },
    ],
  },
  {
    title: 'Memilih Kacamata Baru Sebelum Kuliah Dimulai',
    titleJp: 'しんがっきのまえにあたらしいめがねをかう',
    level: 'hard',
    paragraphs: [
      {
        jp: 'ゆみさんはさんねんまえから、くろいめがねをつかっています。でも、さいきんきょうしつのうしろのせきからこくばんのじがよくみえなくなりました。めがねをかけてながいじかんほんをよむと、ときどきあたまもいたくなります。らいげつからしんがっきがはじまるので、そのまえにあたらしいめがねをつくることにしました。にちようびに、えきのちかくのおおきいめがねやへいきました。',
        id: 'Yumi sudah memakai kacamata hitam sejak tiga tahun lalu. Namun, akhir-akhir ini tulisan di papan tulis tidak terlihat jelas dari kursi belakang kelas. Jika membaca buku lama sambil memakai kacamata itu, kepalanya terkadang juga sakit. Karena semester baru dimulai bulan depan, ia memutuskan membuat kacamata baru sebelumnya. Pada hari Minggu, ia pergi ke toko kacamata besar dekat stasiun.',
      },
      {
        jp: 'みせにつくと、まずてんいんさんがにじゅっぷんくらいかけてめのけんさをしてくれました。けんさのけっか、ゆみさんのめはまえよりすこしわるくなっていることがわかりました。つぎに、めがねのフレームをえらびました。いままでのくろいフレームはおもかったので、こんかいはかるくてやさしいいろのちゃいろいフレームにしました。かがみでみてみると、かおによくあっていてとてもきにいりました。',
        id: 'Setibanya di toko, pertama pegawai toko memeriksa matanya selama sekitar dua puluh menit. Dari hasil pemeriksaan, diketahui bahwa mata Yumi sedikit lebih buram dibanding sebelumnya. Berikutnya, ia memilih bingkai kacamata. Karena bingkai hitam yang lama terasa berat, kali ini ia memilih bingkai cokelat yang ringan dan warnanya lembut. Saat melihat di cermin, bingkai itu sangat cocok dengan wajahnya dan ia sangat menyukainya.',
      },
      {
        jp: 'あたらしいめがねのねだんは八千五百えんで、ケースとめがねふきもついていました。ゆみさんはアルバイトでためたおかねではらいました。レンズをつくるのにみっかかかるので、そのひにもってかえることはできませんでした。すいようびのだいがくのじゅぎょうがおわったあとで、とりに行くよていです。あたらしいめがねで、これからのじゅぎょうがもっとたのしみになりました。',
        id: 'Harga kacamata baru itu 8.500 yen, sudah termasuk kotak dan kain pembersih kacamata. Yumi membayarnya dengan uang yang ditabung dari kerja paruh waktu. Karena pembuatan lensa memakan waktu tiga hari, ia tidak bisa langsung membawanya pulang hari itu. Ia berencana mengambilnya pada hari Rabu setelah kuliah selesai. Dengan kacamata baru, ia jadi lebih menantikan perkuliahan ke depannya.',
      },
    ],
    questions: [
      {
        questionJp: 'ゆみさんはどうしてあたらしいめがねをつくることにしましたか。',
        questionId: 'Mengapa Yumi memutuskan membuat kacamata baru?',
        options: [
          'まえのめがねをなくしたからです',
          'こくばんがよくみえず、あたまもいたくなるからです',
          'ともだちとおなじいろにしたいからです',
          'めがねのケースがこわれたからです',
        ],
        optionsId: [
          'Karena kehilangan kacamata sebelumnya',
          'Karena papan tulis tidak terlihat jelas dan kepalanya juga sakit',
          'Karena ingin warna yang sama dengan temannya',
          'Karena kotak kacamatanya rusak',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menjelaskan Yumi kesulitan melihat papan tulis dari kursi belakang dan kadang sakit kepala saat membaca lama.',
      },
      {
        questionJp: 'ゆみさんはどんなフレームをえらびましたか。',
        questionId: 'Bingkai seperti apa yang dipilih Yumi?',
        options: [
          'くろくておもいフレーム',
          'あおくておおきいフレーム',
          'しろくてやすいフレーム',
          'ちゃいろくてかるいフレーム',
        ],
        optionsId: [
          'Bingkai hitam yang berat',
          'Bingkai biru yang besar',
          'Bingkai putih yang murah',
          'Bingkai cokelat yang ringan',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyebutkan karena bingkai hitam lamanya berat, kali ini Yumi memilih bingkai cokelat yang ringan (かるくてやさしいいろのちゃいろいフレーム).',
      },
      {
        questionJp: 'ゆみさんはいつあたらしいめがねをとりにいきますか。',
        questionId: 'Kapan Yumi akan pergi mengambil kacamata barunya?',
        options: [
          'すいようびのじゅぎょうのあとです',
          'にちようびのよるです',
          'らいげつのしんがっきのひです',
          'げつようびのあさです',
        ],
        optionsId: [
          'Hari Rabu setelah kuliah selesai',
          'Minggu malam',
          'Hari pertama semester baru bulan depan',
          'Senin pagi',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyatakan pembuatan lensa butuh 3 hari, jadi Yumi berencana mengambilnya hari Rabu setelah kuliah selesai (すいようびのだいがくのじゅぎょうがおわったあと).',
      },
    ],
  },
  {
    title: 'Berbelanja Mingguan dengan Daftar di Supermarket',
    titleJp: 'メモをもってスーパーへかいものにいく',
    level: 'hard',
    paragraphs: [
      {
        jp: 'アンディさんはにほんにきてから、ひとりぐらしをしています。せんげつは、まいにちコンビニでおべんとうやおかしを買っていたので、たべもののおかねがとてもたかくなりました。こんげつからはおかねをたいせつにするために、じぶんでりょうりをつくることにしました。まいしゅうにちようびのあさに、いっしゅうかんのたべものをスーパーでまとめて買うよていです。',
        id: 'Sejak datang ke Jepang, Andi tinggal sendiri. Bulan lalu, karena setiap hari membeli bento dan camilan di minimarket, pengeluaran makanannya menjadi sangat tinggi. Mulai bulan ini, demi menghemat uang, ia memutuskan memasak sendiri. Setiap Minggu pagi, ia berencana membeli bahan makanan untuk satu minggu sekaligus di supermarket.',
      },
      {
        jp: 'スーパーへいくまえに、アンディさんはれいぞうこのなかをみて、ひつようなものをかみにメモしました。メモには、たまご、ぎゅうにゅう、とりにく、キャベツ、にんじん、おこめとかきました。えきのちかくのスーパーはとてもおおきくて、コンビニよりずっとやすいです。アンディさんはメモをみながら買いものをしたので、いらないおかしを買わずにすみました。',
        id: 'Sebelum pergi ke supermarket, Andi melihat isi kulkas lalu mencatat barang yang dibutuhkan di kertas. Di catatan itu ia menulis telur, susu, daging ayam, kubis, wortel, dan beras. Supermarket dekat stasiun sangat besar dan jauh lebih murah daripada minimarket. Karena Andi berbelanja sambil melihat catatan, ia tidak sampai membeli camilan yang tidak perlu.',
      },
      {
        jp: 'ぜんぶのねだんは三千二百えんで、おもっていたよりずっとやすかったです。にもつがおもかったので、おおきいエコバッグにいれてゆっくりあるいてかえりました。いえについたら、やさいとにくをれいぞうこにいれて、おこめをだいどころのたなにおきました。よるにさっそくやさいいためをつくって食べましたが、とてもおいしかったです。アンディさんは、これからもメモをもって買いものにいこうと思いました。',
        id: 'Total harganya 3.200 yen, jauh lebih murah dari yang ia kira. Karena bawaannya berat, ia memasukkannya ke dalam tas belanja besar lalu berjalan pulang pelan-pelan. Sesampainya di rumah, ia menaruh sayur dan daging di kulkas, serta meletakkan beras di rak dapur. Malamnya ia langsung memasak tumis sayur dan memakannya, rasanya sangat lezat. Andi berpikir untuk terus membawa catatan saat berbelanja mulai sekarang.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてアンディさんはじぶんでりょうりをつくることにしましたか。',
        questionId: 'Mengapa Andi memutuskan memasak sendiri?',
        options: [
          'いえのちかくにコンビニがないからです',
          'コンビニのおべんとうがおいしくないからです',
          'せんげつたべもののおかねがとてもたかくなったからです',
          'ともだちとまいにちりょうりをしたいからです',
        ],
        optionsId: [
          'Karena tidak ada minimarket di dekat rumah',
          'Karena bento minimarket tidak enak',
          'Karena pengeluaran makanannya bulan lalu menjadi sangat tinggi',
          'Karena ingin memasak bersama teman setiap hari',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menjelaskan bulan lalu biaya makannya sangat mahal karena sering beli di minimarket, sehingga mulai bulan ini ia memasak sendiri untuk menghemat uang.',
      },
      {
        questionJp: 'メモをもって買いものをして、どんないいことがありましたか。',
        questionId: 'Apa hal baik yang didapat karena berbelanja membawa catatan?',
        options: [
          'いらないおかしを買わずにすみました',
          'スーパーのひとにプレゼントをもらいました',
          'にもつがとてもかるくなりました',
          'バスにやすくてのれました',
        ],
        optionsId: [
          'Tidak sampai membeli camilan yang tidak perlu',
          'Mendapat hadiah dari pegawai supermarket',
          'Barang bawaannya menjadi sangat ringan',
          'Bisa naik bus dengan harga murah',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menyebutkan bahwa karena berbelanja sambil melihat catatan, Andi terhindar dari membeli camilan yang tidak perlu (いらないおかしを買わずにすみました).',
      },
      {
        questionJp: 'いえにかえってから、おこめはどこにおきましたか。',
        questionId: 'Setelah pulang ke rumah, di mana beras diletakkan?',
        options: [
          'れいぞうこのなかにおきました',
          'だいどころのたなにおきました',
          'テーブルのしたにおきました',
          'エコバッグのなかにいれたままにしました',
        ],
        optionsId: [
          'Diletakkan di dalam kulkas',
          'Diletakkan di rak dapur',
          'Diletakkan di bawah meja',
          'Dibiarkan tetap di dalam tas belanja',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyebutkan sayur dan daging dimasukkan ke kulkas, sedangkan beras diletakkan di rak dapur (おこめをだいどころのたなにおきました).',
      },
    ],
  },
  {
    title: 'Hadiah Ulang Tahun untuk Kakek di Kampung',
    titleJp: 'いなかのおじいちゃんへのたんじょうびプレゼント',
    level: 'hard',
    paragraphs: [
      {
        jp: 'らいしゅうのすいようびは、いなかにすんでいるおじいちゃんの七十五さいのたんじょうびです。さとうさんと弟のたけしさんは、ふたりでプレゼントをえらぶためにデパートへいきました。おじいちゃんはまいあさこうえんをさんぽするのがすきなので、そとでつかえるものをあげることにしました。はじめはあたたかいセーターがいいと思いました。でも、おじいちゃんのふくのさいずがよくわからなかったので、やめました。',
        id: 'Rabu minggu depan adalah ulang tahun ke-75 kakek yang tinggal di kampung. Sato dan adiknya, Takeshi, pergi berdua ke department store untuk memilih hadiah. Karena kakek suka jalan-jalan di taman setiap pagi, mereka memutuskan memberi sesuatu yang bisa dipakai di luar. Awalnya mereka berpikir sweter hangat itu bagus. Namun, karena tidak tahu pasti ukuran pakaian kakek, mereka membatalkannya.',
      },
      {
        jp: 'つぎに、ふたりは三かいのぼうしうりばへいきました。そこには、いろいろな色やかたちのぼうしがありました。たけしさんはあかいぼうしをみせましたが、さとうさんは「おじいちゃんにはすこしはでだよ」といいました。てんいんさんとそうだんして、やわらかくてあたたかいはいいろのウールのぼうしをえらびました。ねだんは三千六百えんで、ふたりで千八百えんずつはらいました。',
        id: 'Berikutnya, mereka berdua pergi ke bagian topi di lantai tiga. Di sana ada berbagai warna dan bentuk topi. Takeshi menunjukkan topi merah, tetapi Sato berkata, "Untuk kakek itu agak terlalu mencolok." Setelah berkonsultasi dengan pegawai toko, mereka memilih topi wol warna abu-abu yang lembut dan hangat. Harganya 3.600 yen, dan mereka berdua membayar masing-masing 1.800 yen.',
      },
      {
        jp: 'みせのひとに、きれいなみどりのかみでプレゼントをつつんでもらいました。いえにかえってから、ふたりでたんじょうびカードに「いつまでもげんきでいてね」とてがきでかきました。そのあと、ゆうびんきょくへいって、ぼうしとカードをいっしょにおくりました。たんじょうびのひにちょうどつくように、ひにちをしていしました。おじいちゃんからでんわがくるのがとてもたのしみです。',
        id: 'Mereka meminta pegawai toko membungkus hadiah itu dengan kertas hijau yang cantik. Setelah pulang ke rumah, mereka berdua menulis tangan di kartu ulang tahun, "Semoga selalu sehat ya." Setelah itu, mereka pergi ke kantor pos dan mengirim topi serta kartu tersebut bersamaan. Mereka menentukan tanggal pengiriman agar tiba tepat di hari ulang tahun. Mereka sangat menantikan telepon dari kakek.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてセーターを買うのをやめましたか。',
        questionId: 'Mengapa mereka batal membeli sweter?',
        options: [
          'おじいちゃんのふくのさいずがわからなかったからです',
          'セーターのねだんがたかすぎたからです',
          'おじいちゃんはセーターがきらいだからです',
          'デパートにセーターがうっていなかったからです',
        ],
        optionsId: [
          'Karena tidak tahu ukuran pakaian kakek',
          'Karena harga sweter terlalu mahal',
          'Karena kakek tidak suka sweter',
          'Karena di department store tidak dijual sweter',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menjelaskan mereka batal membeli sweter karena tidak mengetahui dengan pasti ukuran pakaian kakek (ふくのさいずがよくわからなかったので).',
      },
      {
        questionJp: 'ふたりはどんなぼうしを買いましたか。',
        questionId: 'Topi seperti apa yang mereka beli?',
        options: [
          'あかくてはでなぼうし',
          'みどりのうすいぼうし',
          'くろくておおきいぼうし',
          'はいいろのあたたかいウールのぼうし',
        ],
        optionsId: [
          'Topi merah yang mencolok',
          'Topi hijau yang tipis',
          'Topi hitam yang besar',
          'Topi wol hangat warna abu-abu',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyebutkan setelah berkonsultasi dengan pegawai toko, mereka memilih topi wol warna abu-abu yang lembut dan hangat.',
      },
      {
        questionJp: 'さとうさんはいくらおかねをはらいましたか。',
        questionId: 'Berapa uang yang dibayar oleh Sato?',
        options: [
          '三千六百えん',
          '二千えん',
          '千八百えん',
          '三千えん',
        ],
        optionsId: [
          '3.600 yen',
          '2.000 yen',
          '1.800 yen',
          '3.000 yen',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyatakan harga topi 3.600 yen dan mereka berdua membayar masing-masing 1.800 yen (ふたりで千八百えんずつはらいました).',
      },
    ],
  },
  {
    title: 'Persiapan Pindahan ke Apartemen Baru',
    titleJp: 'あたらしいアパートへのひっこしのじゅんび',
    level: 'hard',
    paragraphs: [
      {
        jp: 'マヤさんはらいげつ、かいしゃのちかくのあたらしいアパートへひっこします。いまのいえからはでんしゃでいちじかんかかりますが、つぎのアパートからはあるいてじゅっぷんです。あたらしいへやはすこしせまいですが、とてもきれいで、みなみがわにおおきいまどがあります。だいどころとおふろもあたらしくて、とてもつかいやすそうです。マヤさんはひっこしのまえに、ひつようなかぐをそろえることにしました。',
        id: 'Bulan depan Maya akan pindah ke apartemen baru dekat kantornya. Dari rumah sekarang butuh satu jam naik kereta, tetapi dari apartemen berikutnya hanya sepuluh menit jalan kaki. Kamar barunya agak sempit, namun sangat bersih dan memiliki jendela besar di sisi selatan. Dapur dan kamar mandinya juga baru serta tampak sangat mudah digunakan. Sebelum pindah, Maya memutuskan melengkapi perabot yang dibutuhkan.',
      },
      {
        jp: 'こんしゅうのどようびに、マヤさんはあたらしいへやへいってまどのおおきさをはかりました。まどがおおきいので、いまつかっているカーテンはみじかくてつかえません。そのあと、かぐのみせであかるいクリームいろのカーテンを買いました。へやをひろくみせたいので、おおきいテーブルではなく、ちいさいおりたたみのテーブルとほそいほんだなもえらびました。ベッドはまえからつかっているものをそのままもっていきます。',
        id: 'Pada Sabtu pekan ini, Maya pergi ke kamar barunya untuk mengukur besar jendela. Karena jendelanya besar, tirai yang dipakai sekarang terlalu pendek dan tidak bisa digunakan. Setelah itu, di toko perabot ia membeli tirai warna krem yang cerah. Karena ingin kamarnya terlihat luas, ia tidak memilih meja besar, melainkan meja lipat kecil dan rak buku yang ramping. Tempat tidurnya akan tetap membawa yang sudah dipakai sebelumnya.',
      },
      {
        jp: 'テーブルとほんだなはおもいので、ひっこしのひのあさにアパートへはこんでもらうことにしました。いまのへやでは、まいばんすこしずつふくやほんをはこにつめています。いらないふるいふくやきないコートは、こんしゅうまつにリサイクルショップへうりにいくよていです。ひっこしのじゅんびはたいへんですが、あたらしいせいかつがはじまるのでまいにちわくわくしています。',
        id: 'Karena meja dan rak buku itu berat, ia meminta pihak toko mengantarkannya ke apartemen pada pagi hari pindahan. Di kamar sekarang, setiap malam ia sedikit demi sedikit mengepak pakaian dan buku ke dalam kotak. Pakaian lama yang tidak dipakai dan mantel yang tidak dikenakan lagi rencananya akan dijual ke toko barang bekas akhir pekan ini. Persiapan pindahan memang melelahkan, tetapi ia bersemangat setiap hari karena kehidupan baru akan segera dimulai.',
      },
    ],
    questions: [
      {
        questionJp: 'マヤさんはどうしてあたらしいアパートへひっこしますか。',
        questionId: 'Mengapa Maya pindah ke apartemen baru?',
        options: [
          'いまのへやがせますぎるからです',
          'ともだちとおなじアパートだからです',
          'ちかくにおおきいスーパーがあるからです',
          'かいしゃにちかくて、あるいてじゅっぷんだからです',
        ],
        optionsId: [
          'Karena kamar sekarang terlalu sempit',
          'Karena satu apartemen dengan temannya',
          'Karena ada supermarket besar di dekatnya',
          'Karena dekat dengan kantor, hanya sepuluh menit jalan kaki',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menjelaskan sekarang butuh 1 jam naik kereta, sedangkan dari apartemen baru dekat kantor hanya 10 menit jalan kaki.',
      },
      {
        questionJp: 'あたらしいアパートへもっていくふるいかぐはどれですか。',
        questionId: 'Perabot lama manakah yang akan dibawa ke apartemen baru?',
        options: [
          'カーテン',
          'ベッド',
          'おおきいテーブル',
          'ほんだな',
        ],
        optionsId: [
          'Tirai',
          'Tempat tidur',
          'Meja besar',
          'Rak buku',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyebutkan tirai lama terlalu pendek sehingga beli baru, meja dan rak buku juga beli baru, sedangkan tempat tidur tetap membawa yang lama (ベッドはまえからつかっているものをそのままもっていきます).',
      },
      {
        questionJp: 'いらないふるいふくはどうするよていですか。',
        questionId: 'Apa rencana Maya terhadap pakaian lama yang tidak dipakai?',
        options: [
          'リサイクルショップへうりにいきます',
          'ぜんぶごみばこにすてます',
          'あたらしいへやのおしいれにいれます',
          'かいしゃのひとにあげます',
        ],
        optionsId: [
          'Akan dijual ke toko barang bekas',
          'Semua dibuang ke tempat sampah',
          'Dimasukkan ke lemari kamar baru',
          'Diberikan kepada orang kantor',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyatakan pakaian lama dan mantel yang tidak dipakai akan dijual ke toko barang bekas akhir pekan ini (リサイクルショップへうりにいくよていです).',
      },
    ],
  },
  {
    title: 'Mencari Kemeja dan Celana untuk Wawancara Kerja Paruh Waktu',
    titleJp: 'アルバイトのめんせつのふくをえらぶ',
    level: 'hard',
    paragraphs: [
      {
        jp: 'らいしゅうのきんようび、ディカさんはだいがくのちかくのカフェでアルバイトのめんせつがあります。ディカさんはいつもTシャツとみじかいズボンしかきていないので、きれいなふくをもっていませんでした。カフェのてんちょうから、「めんせつにはきれいなふくできてください」といわれました。それで、かようびのじゅぎょうのあと、にほんじんのともだちのけんたさんといっしょにふくを買いにいくことにしました。',
        id: 'Jumat minggu depan, Dika memiliki wawancara kerja paruh waktu di kafe dekat universitas. Karena biasanya Dika hanya memakai kaus dan celana pendek, ia tidak punya pakaian rapi. Manajer kafe berkata kepadanya, "Untuk wawancara, harap datang dengan pakaian rapi." Oleh karena itu, Selasa setelah kuliah, ia memutuskan pergi membeli pakaian bersama teman Jepangnya, Kenta.',
      },
      {
        jp: 'ふたりはえきのちかくのやすいふくやへいきました。けんたさんは、「しろいながそでのシャツとくろいズボンがいちばんあんしんだよ」とアドバイスをしてくれました。ディカさんはMサイズのシャツをきてみましたが、かたがすこしきつかったので、Lサイズにかえました。Lサイズはちょうどよくて、うごきやすかったです。ズボンもくろいシンプルなものをえらびました。',
        id: 'Mereka berdua pergi ke toko pakaian murah dekat stasiun. Kenta memberi saran, "Kemeja lengan panjang putih dan celana hitam adalah yang paling aman." Dika mencoba kemeja ukuran M, tetapi bahunya agak sempit sehingga ia menggantinya dengan ukuran L. Ukuran L sangat pas dan mudah dipakai bergerak. Untuk celana, ia juga memilih celana hitam yang sederhana.',
      },
      {
        jp: 'そのあと、となりのみせでくろいかわぐつも買いました。シャツが二千えん、ズボンが二千五百えん、くつが三千えんで、ぜんぶで七千五百えんでした。すこしたかかったですが、これからほかのときにもきられるので、買ってよかったと思いました。いえにかえってから、シャツにアイロンをかけてきれいにじゅんびしました。きんようびのめんせつがうまくいくように、いまかられんしゅうしています。',
        id: 'Setelah itu, di toko sebelah ia juga membeli sepatu kulit hitam. Kemeja seharga 2.000 yen, celana 2.500 yen, dan sepatu 3.000 yen, sehingga totalnya 7.500 yen. Harganya agak mahal, tetapi karena bisa dipakai lagi di kesempatan lain, ia merasa senang telah membelinya. Setelah pulang ke rumah, ia menyetrika kemeja itu dan menyiapkannya dengan rapi. Mulai sekarang ia berlatih agar wawancara hari Jumat berjalan lancar.',
      },
    ],
    questions: [
      {
        questionJp: 'ディカさんはどうしてあたらしいふくを買いにいきましたか。',
        questionId: 'Mengapa Dika pergi membeli pakaian baru?',
        options: [
          'パーティーにいくからです',
          'カフェのアルバイトのめんせつがあるからです',
          'いまのTシャツがやぶれたからです',
          'けんたさんのたんじょうびだからです',
        ],
        optionsId: [
          'Karena akan pergi ke pesta',
          'Karena ada wawancara kerja paruh waktu di kafe',
          'Karena kausnya yang sekarang robek',
          'Karena ulang tahun Kenta',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menjelaskan Dika akan mengikuti wawancara kerja paruh waktu di kafe dan diminta datang dengan pakaian rapi.',
      },
      {
        questionJp: 'ディカさんはどのサイズのシャツを買いましたか。',
        questionId: 'Kemeja ukuran apa yang dibeli Dika?',
        options: [
          'Sサイズのくろいシャツ',
          'Mサイズのしろいシャツ',
          'Lサイズのしろいシャツ',
          'Lサイズのあおいシャツ',
        ],
        optionsId: [
          'Kemeja hitam ukuran S',
          'Kemeja putih ukuran M',
          'Kemeja putih ukuran L',
          'Kemeja biru ukuran L',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan Dika mencoba kemeja putih ukuran M tetapi bahunya sempit, lalu menggantinya dengan ukuran L yang pas.',
      },
      {
        questionJp: 'シャツ、ズボン、くつのぜんぶのねだんはいくらでしたか。',
        questionId: 'Berapa total harga kemeja, celana, dan sepatu?',
        options: [
          '四千五百えん',
          '五千五百えん',
          '六千五百えん',
          '七千五百えん',
        ],
        optionsId: [
          '4.500 yen',
          '5.500 yen',
          '6.500 yen',
          '7.500 yen',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyebutkan kemeja 2.000 yen, celana 2.500 yen, dan sepatu 3.000 yen, dengan total 7.500 yen (ぜんぶで七千五百えん).',
      },
    ],
  },
  {
    title: 'Panduan Pengiriman Paket di Layanan Kurir Toko',
    titleJp: 'たくはいびんのりようあんない',
    level: 'hard',
    paragraphs: [
      {
        jp: 'このコンビニでは、にじゅうよじかんいつでもたくはいびんをおくることができます。おくりたいものがあるときは、じぶんでダンボールやふくろにいれてからレジへもってきてください。はこがないひとは、みせでS・M・Lの三しゅるいのはこを買うこともできます。ねだんは、はこのおおきさとおくるばしょまでのきょりできまります。げんきんでも、でんしマネーでもはらうことができます。',
        id: 'Di minimarket ini, Anda dapat mengirim paket kurir kapan saja selama 24 jam. Jika ada barang yang ingin dikirim, masukkan sendiri ke dalam kardus atau kantong terlebih dahulu lalu bawa ke kasir. Bagi yang tidak memiliki kotak, bisa juga membeli tiga jenis kotak (S, M, L) di toko. Biaya ditentukan berdasarkan ukuran kotak dan jarak ke tempat tujuan. Pembayaran bisa dilakukan dengan uang tunai maupun uang elektronik.',
      },
      {
        jp: 'おさらやコップなどのわれやすいものをおくるときは、あついかみやしんぶんしでよくつつんでください。そして、レジでてんいんさんに「われものです」とつたえると、あかいシールをはってくれます。なまものや、くさりやすいりょうりはおくることができません。また、おかねやだいじなカードもたくはいびんにはいれないでください。あんぜんにとどけるために、ルールをまもりましょう。',
        id: 'Saat mengirim barang mudah pecah seperti piring atau gelas, bungkuslah dengan baik menggunakan kertas tebal atau koran. Lalu, jika memberi tahu pegawai di kasir bahwa itu "barang pecah belah", mereka akan menempelkan stiker merah. Bahan mentah segar atau masakan yang mudah basi tidak dapat dikirim. Selain itu, jangan memasukkan uang atau kartu penting ke dalam paket kurir. Mari patuhi aturan agar paket sampai dengan aman.',
      },
      {
        jp: 'ごご四じまでにうけつけたにもつは、そのひのうちにしゅっぱつします。ちかいばしょなら、つぎのひにとどくことがおおいです。ごご四じをすぎたにもつは、つぎのひにしゅっぱつしますからきをつけてください。うけとるひとのじゅうしょやでんわばんごうは、まちがえないようにはっきりかきましょう。なにかしつもんがあれば、レジのスタッフにおこえかけください。',
        id: 'Paket yang diterima sebelum pukul 4 sore akan diberangkatkan pada hari yang sama. Jika tujuannya dekat, biasanya akan tiba keesokan harinya. Harap perhatikan bahwa paket yang melewati pukul 4 sore akan diberangkatkan keesokan harinya. Tulislah alamat dan nomor telepon penerima dengan jelas agar tidak salah. Jika ada pertanyaan, silakan hubungi staf di kasir.',
      },
    ],
    questions: [
      {
        questionJp: 'たくはいびんのねだんはどうやってきまりますか。',
        questionId: 'Bagaimana biaya pengiriman paket kurir ditentukan?',
        options: [
          'はこのおおきさと、おくるばしょまでのきょりできまります',
          'おくるじかんと、はらうほうほうできまります',
          'はこのいろと、なかみのねだんできまります',
          'いつでもぜんぶおなじねだんです',
        ],
        optionsId: [
          'Ditentukan berdasarkan ukuran kotak dan jarak ke tempat tujuan',
          'Ditentukan berdasarkan waktu pengiriman dan cara pembayaran',
          'Ditentukan berdasarkan warna kotak dan harga isinya',
          'Selalu sama harganya untuk semua paket',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menjelaskan biaya ditentukan berdasarkan ukuran kotak dan jarak ke tempat tujuan (はこのおおきさとおくるばしょまでのきょりできまります).',
      },
      {
        questionJp: 'コップをおくるとき、どうしますか。',
        questionId: 'Saat mengirim gelas, apa yang harus dilakukan?',
        options: [
          'そのままふくろにいれておくります',
          'くさりやすいのでおくれません',
          'あついかみでつつんで、レジで「われものです」といいます',
          'じぶんであおいシールをはります',
        ],
        optionsId: [
          'Dimasukkan begitu saja ke kantong lalu dikirim',
          'Tidak bisa dikirim karena mudah basi',
          'Dibungkus kertas tebal lalu bilang "barang pecah belah" di kasir',
          'Menempelkan stiker biru sendiri',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan barang pecah belah seperti gelas harus dibungkus kertas tebal/koran dan memberi tahu pegawai di kasir agar ditempel stiker merah.',
      },
      {
        questionJp: 'ごご五じにレジでだしたにもつは、いつしゅっぱつしますか。',
        questionId: 'Paket yang diserahkan di kasir pada pukul 5 sore akan berangkat kapan?',
        options: [
          'そのひのよるにしゅっぱつします',
          'つぎのひにしゅっぱつします',
          'いっしゅうかんごにしゅっぱつします',
          'すぐにしゅっぱつします',
        ],
        optionsId: [
          'Berangkat malam hari itu juga',
          'Berangkat keesokan harinya',
          'Berangkat satu minggu kemudian',
          'Langsung berangkat saat itu juga',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyatakan paket sebelum pukul 4 sore berangkat hari yang sama, sedangkan yang lewat pukul 4 sore berangkat keesokan harinya (つぎのひにしゅっぱつします).',
      },
    ],
  },
  {
    title: 'Memilih Oleh-Oleh Khas dari Perjalanan ke Hokkaido',
    titleJp: 'ほっかいどうりょこうのおみやげえらび',
    level: 'hard',
    paragraphs: [
      {
        jp: 'サリさんはともだちとみっかかんほっかいどうへりょこうにいきました。かえるひに、ひこうきにのるまえのいちじかんをつかって、くうこうのおみやげやをみました。くうこうのなかには、おかしやふく、ざっかのみせがたくさんあってとてもにぎやかでした。サリさんはさいふのなかの五千えんいないで、かぞくと会社のひとにおみやげを買うつもりでした。まず、会社のひとへのおみやげからさがしました。',
        id: 'Sari pergi berwisata ke Hokkaido selama tiga hari bersama temannya. Pada hari kepulangan, ia memanfaatkan satu jam sebelum naik pesawat untuk melihat toko oleh-oleh di bandara. Di dalam bandara terdapat banyak toko kue, pakaian, dan pernak-pernik sehingga sangat ramai. Sari berencana membeli oleh-oleh untuk keluarga dan rekan kantor dalam anggaran 5.000 yen di dompetnya. Pertama, ia mencari oleh-oleh untuk rekan kantor.',
      },
      {
        jp: '会社のひとはじゅうごにんいるので、たくさん入っているおかしがべんりだと思いました。それで、ほっかいどうでゆうめいなバタークッキーのおおきいはこを二はこ買いました。一はこにじゅうまい入っていて、二はこで二千四百えんでした。つぎに、おかあさんへのおみやげをえらびました。おかあさんはむらさきいろがすきなので、あたたかいむらさきいろのウールのくつしたを千五百えんで買いました。',
        id: 'Karena di kantor ada lima belas orang, ia berpikir kue yang isinya banyak akan praktis. Jadi, ia membeli dua kotak besar biskuit mentega khas Hokkaido yang terkenal. Satu kotak berisi sepuluh keping, dan dua kotak harganya 2.400 yen. Berikutnya, ia memilih oleh-oleh untuk ibunya. Karena ibunya menyukai warna ungu, ia membeli kaus kaki wol hangat warna ungu seharga 1.500 yen.',
      },
      {
        jp: 'さいごに、じぶんのためにかわいいくまのキーホルダーを六百えんで買いました。ぜんぶで四千五百えんだったので、よていどおり五千えんいないにおさまりました。おみやげはぜんぶおおきいかみぶくろにいれて、ひこうきのなかに持ちこみました。つぎのひ、会社でクッキーをくばると、みんな「おいしい！」といってよろこんでくれました。おかあさんもくつしたをみて、とてもうれしそうでした。',
        id: 'Terakhir, untuk dirinya sendiri ia membeli gantungan kunci beruang yang lucu seharga 600 yen. Total semuanya 4.500 yen, sehingga sesuai rencana tidak melebihi 5.000 yen. Semua oleh-oleh dimasukkan ke dalam kantong kertas besar dan dibawa masuk ke kabin pesawat. Keesokan harinya saat membagikan kue di kantor, semua orang senang dan berkata "Enak!". Ibunya juga tampak sangat bahagia melihat kaus kaki tersebut.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてバタークッキーのおおきいはこを二はこ買いましたか。',
        questionId: 'Mengapa Sari membeli dua kotak besar biskuit mentega?',
        options: [
          'サリさんがいちばんすきなおかしだからです',
          'おかあさんにたのまれたからです',
          '会社のひとがじゅうごにんいて、たくさん必要だったからです',
          '二はこ買うとやすくなるからです',
        ],
        optionsId: [
          'Karena itu kue kesukaan Sari',
          'Karena diminta oleh ibunya',
          'Karena rekan kantornya ada lima belas orang sehingga perlu banyak',
          'Karena beli dua kotak jadi lebih murah',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan rekan kantor ada 15 orang sehingga butuh kue yang isinya banyak; satu kotak hanya berisi 10 keping, jadi ia beli 2 kotak.',
      },
      {
        questionJp: 'おかあさんにはなにを買いましたか。',
        questionId: 'Apa yang dibeli Sari untuk ibunya?',
        options: [
          'バタークッキーのおおきいはこ',
          'くまのキーホルダー',
          'むらさきいろのセーター',
          'むらさきいろのウールのくつした',
        ],
        optionsId: [
          'Kotak besar biskuit mentega',
          'Gantungan kunci beruang',
          'Sweter warna ungu',
          'Kaus kaki wol warna ungu',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyebutkan karena ibunya suka warna ungu, Sari membelikan kaus kaki wol hangat warna ungu (むらさきいろのウールのくつした).',
      },
      {
        questionJp: 'サリさんはおみやげにぜんぶでいくらつかいましたか。',
        questionId: 'Berapa total uang yang dikeluarkan Sari untuk oleh-oleh?',
        options: [
          '三千九百えん',
          '四千五百えん',
          '五千えん',
          '二千四百えん',
        ],
        optionsId: [
          '3.900 yen',
          '4.500 yen',
          '5.000 yen',
          '2.400 yen',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyebutkan total pengeluaran adalah 4.500 yen (2.400 + 1.500 + 600), masih di bawah anggaran 5.000 yen.',
      },
    ],
  },
];
