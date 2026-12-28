import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_THINGS: QuizReadingRaw[] = [
  {
    title: 'Tas dan Dompet Baru',
    titleJp: '新しいかばんとさいふ',
    paragraphs: [
      {
        jp: '先週の日曜日、私は妹といっしょにデパートへ行きました。今まで使っていた古いかばんがこわれたからです。私は毎日大学へ行くとき、大きい本やノートをたくさん持ちます。ですから、じょうぶで軽いかばんをさがしていました。デパートの三かいのかばん売り場には、いろいろな色のかばんがありました。',
        id: 'Hari Minggu minggu lalu, saya pergi ke department store bersama adik perempuan saya. Itu karena tas lama yang saya pakai selama ini rusak. Setiap hari saat pergi ke universitas, saya membawa banyak buku besar dan buku catatan. Oleh karena itu, saya sedang mencari tas yang kuat dan ringan. Di bagian penjualan tas di lantai tiga department store, ada tas dengan berbagai warna.',
      },
      {
        jp: 'はじめに、きれいな赤いかばんを見ました。でも、その赤いかばんは少し小さかったです。つぎに、黒くて大きいかばんを手に持ちました。とても軽くて、中にポケットが三つありました。その黒いかばんは五千円でしたから、それを買うことにしました。',
        id: 'Pertama-tama, saya melihat sebuah tas merah yang cantik. Namun, tas merah itu sedikit kecil. Berikutnya, saya memegang tas hitam yang besar. Tas itu sangat ringan, dan di dalamnya ada tiga saku. Karena tas hitam itu harganya lima ribu yen, saya memutuskan untuk membelinya.',
      },
      {
        jp: 'そのあと、となりのお店で茶色のさいふも見つけました。来月父のたんじょうびがありますから、そのさいふをプレゼントに買いました。家へ帰ってから、新しいかばんにさいふと家のかぎとスマートフォンを入れました。大きさもちょうどよくて、とても使いやすいです。あしたから毎日このかばんを持って大学へ行きます。',
        id: 'Setelah itu, di toko sebelahnya saya juga menemukan sebuah dompet berwarna cokelat. Karena bulan depan adalah ulang tahun ayah, saya membeli dompet itu sebagai hadiah. Setelah pulang ke rumah, saya memasukkan dompet, kunci rumah, dan smartphone ke dalam tas baru. Ukurannya juga pas, dan sangat mudah digunakan. Mulai besok, setiap hari saya akan pergi ke universitas membawa tas ini.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうして新しいかばんを買いましたか。',
        questionId: 'Mengapa "saya" membeli tas baru?',
        options: [
          '妹のたんじょうびだったから',
          '今までのかばんがこわれたから',
          '赤いかばんがほしかったから',
          'デパートが安かったから',
        ],
        optionsId: [
          'Karena ulang tahun adik perempuan',
          'Karena tas yang dipakai selama ini rusak',
          'Karena menginginkan tas merah',
          'Karena department store sedang murah',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama disebutkan "今まで使っていた古いかばんがこわれたからです" (Itu karena tas lama yang saya pakai selama ini rusak).',
      },
      {
        questionJp: '「私」はどんなかばんを買いましたか。',
        questionId: 'Tas seperti apa yang dibeli oleh "saya"?',
        options: [
          '小さくて赤いかばん',
          '大きくて茶色のかばん',
          '軽くて黒いかばん',
          '重くて黒いかばん',
        ],
        optionsId: [
          'Tas kecil berwarna merah',
          'Tas besar berwarna cokelat',
          'Tas ringan berwarna hitam',
          'Tas berat berwarna hitam',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua dijelaskan bahwa tas merah terlalu kecil, sehingga tokoh membeli tas hitam yang besar dan sangat ringan ("黒くて大きいかばん...とても軽くて...それを買うことにしました").',
      },
      {
        questionJp: '茶色のさいふはだれのためのプレゼントですか。',
        questionId: 'Untuk siapa hadiah dompet berwarna cokelat itu?',
        options: [
          '父',
          '妹',
          '母',
          '友だち',
        ],
        optionsId: [
          'Ayah',
          'Adik perempuan',
          'Ibu',
          'Teman',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga disebutkan "来月父のたんじょうびがありますから、そのさいふをプレゼントに買いました" (Karena bulan depan ulang tahun ayah, saya membeli dompet itu sebagai hadiah).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Kamar Saya yang Nyaman',
    titleJp: 'わたしのへや',
    paragraphs: [
      {
        jp: '私は今、駅の近くの小さなアパートにすんでいます。私のへやは二かいにあります。へやのドアは白くて、とてもきれいです。へやは広くありませんが、大きいまどが一つあります。朝はそのまどから明るい光が入りますから、とても気もちがいいです。',
        id: 'Sekarang saya tinggal di sebuah apartemen kecil dekat stasiun. Kamar saya ada di lantai dua. Pintu kamarnya berwarna putih dan sangat bersih. Kamarnya tidak luas, tetapi ada satu jendela besar. Pada pagi hari cahaya yang terang masuk dari jendela itu, sehingga rasanya sangat nyaman.',
      },
      {
        jp: 'まどのそばに木のつくえといすがあります。つくえの上には、小さい電気スタンドと日本語のじしょがあります。じしょのよこには、家族の写真も置いてあります。つくえの右にはベッドがあって、左には本だながあります。本だなの中には、まんがや日本語の本がたくさんならんでいます。',
        id: 'Di dekat jendela ada meja kayu dan kursi. Di atas meja ada lampu belajar kecil dan kamus bahasa Jepang. Di samping kamus, foto keluarga juga diletakkan. Di sebelah kanan meja ada tempat tidur, dan di sebelah kiri ada rak buku. Di dalam rak buku, banyak komik dan buku bahasa Jepang tersusun rapi.',
      },
      {
        jp: '私は毎晩、このつくえで一時間ぐらい日本語をべんきょうします。ときどき、いすにすわってあたたかいお茶を飲みながら音楽を聞きます。毎週土曜日の午前中に、へやのそうじをします。ドアの近くにくつをきれいにならべて、まどを少し開けます。小さいへやですが、私は自分のへやが大好きです。',
        id: 'Setiap malam, saya belajar bahasa Jepang sekitar satu jam di meja ini. Kadang-kadang, saya duduk di kursi mendengarkan musik sambil minum teh hangat. Setiap hari Sabtu pagi, saya membersihkan kamar. Saya menata sepatu dengan rapi di dekat pintu, lalu membuka jendela sedikit. Meskipun kamarnya kecil, saya sangat menyukai kamar saya sendiri.',
      },
    ],
    questions: [
      {
        questionJp: '「私」のへやについて、正しいものはどれですか。',
        questionId: 'Manakah yang benar mengenai kamar "saya"?',
        options: [
          '一かいにあって、とても広いです。',
          'まどが小さくて、朝は暗いです。',
          '二かいにあって、大きいまどがあります。',
          'ドアは茶色で、駅の近くではありません。',
        ],
        optionsId: [
          'Ada di lantai satu dan sangat luas.',
          'Jendelanya kecil dan pagi hari gelap.',
          'Ada di lantai dua dan memiliki jendela besar.',
          'Pintunya berwarna cokelat dan tidak dekat stasiun.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama disebutkan "私のへやは二かいにあります" (Kamar saya di lantai dua) dan "大きいまどが一つあります" (ada satu jendela besar).',
      },
      {
        questionJp: 'つくえの左には何がありますか。',
        questionId: 'Ada apa di sebelah kiri meja?',
        options: [
          '本だな',
          'ベッド',
          '大きいまど',
          '白いドア',
        ],
        optionsId: [
          'Rak buku',
          'Tempat tidur',
          'Jendela besar',
          'Pintu putih',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua tertulis "つくえの右にはベッドがあって、左には本だながあります" (Di sebelah kanan meja ada tempat tidur, dan di sebelah kiri ada rak buku).',
      },
      {
        questionJp: '「私」はいつへやのそうじをしますか。',
        questionId: 'Kapan "saya" membersihkan kamar?',
        options: [
          '毎晩べんきょうのあと',
          '毎週日曜日の午後',
          '毎週金曜日の夕方',
          '毎週土曜日の午前中',
        ],
        optionsId: [
          'Setiap malam setelah belajar',
          'Setiap hari Minggu siang/sore',
          'Setiap hari Jumat petang',
          'Setiap hari Sabtu pagi',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga disebutkan "毎週土曜日の午前中に、へやのそうじをします" (Setiap hari Sabtu pagi, saya membersihkan kamar).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Payung Biru yang Tertinggal',
    titleJp: '青いかさ',
    paragraphs: [
      {
        jp: 'きのうの朝、空は暗くて、今にも雨がふりそうでした。私は家を出る前に、げんかんから青いかさを持って出ました。その青いかさは、去年の夏に母からもらった大切なものです。雨の日にぬれないように、黒いくつもはきました。駅へ行く途中で雨がふり始めましたが、かさがありましたからだいじょうぶでした。',
        id: 'Kemarin pagi, langit gelap dan tampak seperti hujan akan segera turun. Sebelum keluar rumah, saya membawa payung biru dari pintu masuk rumah. Payung biru itu adalah benda berharga yang saya terima dari ibu musim panas tahun lalu. Agar tidak basah di hari hujan, saya juga memakai sepatu hitam. Di tengah jalan menuju stasiun hujan mulai turun, tetapi karena ada payung, saya baik-baik saja.',
      },
      {
        jp: '午後は図書館で友だちといっしょに本を読みました。四時ごろ、二人で図書館の近くのきっさてんへ入って、コーヒーを飲みました。お店を出るとき、雨はもうやんでいました。私は外が明るくてうれしかったですから、お店の入口にかさを置いたまま帰ってしまいました。電車に乗ってから、手にかさがないことに気がつきました。',
        id: 'Pada siang hari saya membaca buku bersama teman di perpustakaan. Sekitar pukul empat, kami berdua masuk ke kafe dekat perpustakaan dan minum kopi. Saat keluar dari toko, hujan sudah berhenti. Karena senang melihat di luar sudah cerah, saya pulang begitu saja dengan meninggalkan payung di pintu masuk kafe. Setelah naik kereta, saya baru menyadari tidak ada payung di tangan saya.',
      },
      {
        jp: '私はつぎの駅で電車をおりて、急いできっさてんへもどりました。入口のかさ立てを見ましたが、青いかさはもうありませんでした。とてもしんぱいして、お店の人に聞きました。すると、お店の人が奥から私の青いかさを持ってきてくれました。かさに名前のシールがはってありましたから、すぐ分かりました。',
        id: 'Saya turun dari kereta di stasiun berikutnya, lalu buru-buru kembali ke kafe. Saya melihat tempat payung di pintu masuk, tetapi payung biru itu sudah tidak ada. Karena sangat khawatir, saya bertanya kepada pegawai toko. Lalu, pegawai toko membawakan payung biru saya dari bagian dalam. Karena ada stiker nama yang tertempel di payung, hal itu langsung dapat dikenali.',
      },
    ],
    questions: [
      {
        questionJp: '青いかさはだれにもらいましたか。',
        questionId: 'Dari siapa payung biru itu diterima?',
        options: [
          '母',
          '友だち',
          'お店の人',
          '父',
        ],
        optionsId: [
          'Ibu',
          'Teman',
          'Pegawai toko',
          'Ayah',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis "その青いかさは、去年の夏に母からもらった大切なものです" (Payung biru itu adalah benda berharga yang saya terima dari ibu musim panas tahun lalu).',
      },
      {
        questionJp: '「私」はどこにかさをわすれましたか。',
        questionId: 'Di mana "saya" melupakan payungnya?',
        options: [
          '家のげんかん',
          '電車の中',
          '図書館の中',
          'きっさてんの入口',
        ],
        optionsId: [
          'Pintu masuk rumah',
          'Di dalam kereta',
          'Di dalam perpustakaan',
          'Pintu masuk kafe',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua disebutkan "お店の入口にかさを置いたまま帰ってしまいました" (Saya pulang begitu saja meninggalkan payung di pintu masuk kafe/toko).',
      },
      {
        questionJp: '青いかさはさいごにどうなりましたか。',
        questionId: 'Bagaimana nasib payung biru itu pada akhirnya?',
        options: [
          'かさ立ての中に残っていました。',
          'お店の人が奥から持ってきてくれました。',
          '友だちが持って帰りました。',
          '見つかりませんでしたから、新しいかさを買いました。',
        ],
        optionsId: [
          'Masih tersisa di tempat payung.',
          'Pegawai toko membawakannya dari bagian dalam.',
          'Dibawa pulang oleh teman.',
          'Tidak ditemukan, sehingga membeli payung baru.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga dijelaskan bahwa payung tidak ada di tempat payung, lalu "お店の人が奥から私の青いかさを持ってきてくれました" (pegawai toko membawakan payung biru saya dari bagian dalam).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Jam Tangan dari Kakek',
    titleJp: 'おじいさんのとけい',
    paragraphs: [
      {
        jp: '先月、私は二十さいになりました。たんじょうびの日に、おじいさんが家へあそびに来ました。おじいさんは私に小さい青い箱をくれました。箱を開けると、中にきれいなとけいが入っていました。それは丸くて、茶色のベルトがついているとけいでした。',
        id: 'Bulan lalu, saya berusia dua puluh tahun. Pada hari ulang tahun saya, kakek datang berkunjung ke rumah. Kakek memberi saya sebuah kotak kecil berwarna biru. Ketika kotak itu dibuka, di dalamnya ada sebuah jam tangan yang indah. Jam tangan itu berbentuk bulat dan memiliki tali berwarna cokelat.',
      },
      {
        jp: 'おじいさんは「これは私がわかいときに使ったとけいですよ」と言いました。おじいさんは会社の仕事のとき、毎日三十年ぐらいこのとけいを使っていたそうです。古いとけいですが、きずはほとんどありません。白い文字ばんに黒いすうじが大きく書いてありますから、時間がとても見やすいです。今もせいかくに動いています。',
        id: 'Kakek berkata, "Ini adalah jam tangan yang saya pakai ketika masih muda." Katanya, saat bekerja di perusahaan, kakek memakai jam tangan ini setiap hari selama sekitar tiga puluh tahun. Meskipun jam tangan lama, hampir tidak ada goresannya. Karena angka hitam tertulis besar pada pelat putih, waktunya sangat mudah dilihat. Sekarang pun jam itu masih berjalan dengan tepat.',
      },
      {
        jp: 'それから、私は毎日そのとけいをうでにつけて大学へ行きます。スマートフォンでも時間を見ることができますが、私はこのとけいを見るのが好きです。夜、ねる前にはとけいをはずして、ベッドのよこの小さいつくえに置きます。ときどきやわらかいぬのできれいにふきます。これからもずっと大切に使いたいです。',
        id: 'Sejak saat itu, setiap hari saya memakai jam tangan itu di pergelangan tangan saat pergi ke universitas. Meskipun saya juga bisa melihat waktu di smartphone, saya lebih suka melihat jam tangan ini. Pada malam hari sebelum tidur, saya melepas jam tangan dan meletakkannya di meja kecil di samping tempat tidur. Kadang-kadang saya mengelapnya dengan bersih menggunakan kain lembut. Mulai sekarang dan seterusnya, saya ingin selalu memakainya dengan penuh perhatian.',
      },
    ],
    questions: [
      {
        questionJp: 'おじいさんからもらったとけいはどんなとけいですか。',
        questionId: 'Jam tangan seperti apa yang diterima dari kakek?',
        options: [
          'しかくくて、青いベルトのとけい',
          '大きくて、赤いベルトのとけい',
          '新しくて、黒いベルトのとけい',
          '丸くて、茶色のベルトのとけい',
        ],
        optionsId: [
          'Jam tangan kotak dengan tali biru',
          'Jam tangan besar dengan tali merah',
          'Jam tangan baru dengan tali hitam',
          'Jam tangan bulat dengan tali cokelat',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis "それは丸くて、茶色のベルトがついているとけいでした" (Jam tangan itu berbentuk bulat dan memiliki tali berwarna cokelat).',
      },
      {
        questionJp: 'このとけいが時間を見やすいりゆうは何ですか。',
        questionId: 'Apa alasan jam tangan ini mudah dilihat waktunya?',
        options: [
          '新しいとけいだから',
          '白い文字ばんに黒いすうじが大きく書いてあるから',
          '夜に明るく光るから',
          'スマートフォンといっしょに動くから',
        ],
        optionsId: [
          'Karena merupakan jam tangan baru',
          'Karena angka hitam tertulis besar pada pelat putih',
          'Karena menyala terang pada malam hari',
          'Karena bergerak bersama smartphone',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan "白い文字ばんに黒いすうじが大きく書いてありますから、時間がとても見やすいです" (Karena angka hitam tertulis besar pada pelat putih, waktunya sangat mudah dilihat).',
      },
      {
        questionJp: '「私」は夜ねる前に、とけいをどこに置きますか。',
        questionId: 'Di mana "saya" meletakkan jam tangan sebelum tidur malam?',
        options: [
          '青い箱の中',
          'かばんの中',
          'ベッドのよこの小さいつくえ',
          'げんかんのたなの上',
        ],
        optionsId: [
          'Di dalam kotak biru',
          'Di dalam tas',
          'Di meja kecil samping tempat tidur',
          'Di atas rak pintu masuk',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga disebutkan "夜、ねる前にはとけいをはずして、ベッドのよこの小さいつくえに置きます" (Malam hari sebelum tidur, saya melepas jam tangan dan meletakkannya di meja kecil samping tempat tidur).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Mencari Kunci Rumah yang Hilang',
    titleJp: '家のかぎ',
    paragraphs: [
      {
        jp: 'きのうの夜七時ごろ、私は会社からアパートへ帰りました。外はとても寒かったですから、早くあたたかいへやに入りたかったです。ドアの前でかばんを開けて、家のかぎをさがしました。でも、かばんの中にさいふと本はありましたが、かぎがありませんでした。私はびっくりして、もういちどかばんの中をよく見ました。',
        id: 'Kemarin malam sekitar pukul tujuh, saya pulang ke apartemen dari kantor. Karena di luar sangat dingin, saya ingin segera masuk ke kamar yang hangat. Di depan pintu, saya membuka tas dan mencari kunci rumah. Namun, di dalam tas ada dompet dan buku, tetapi tidak ada kunci. Saya terkejut dan memeriksa lagi isi tas dengan saksama.',
      },
      {
        jp: 'つぎに、私はコートのポケットをさがしました。右のポケットにはハンカチが入っていて、左のポケットには手ぶくろがありました。ズボンのポケットもみましたが、そこにもありませんでした。私はとてもこまって、いっしょにすんでいる兄に電話をかけました。でも、兄は「今日はまだ会社にいて、九時まで帰れないよ」と言いました。',
        id: 'Berikutnya, saya mencari di saku mantel saya. Di saku kanan ada saputangan, dan di saku kiri ada sarung tangan. Saya juga memeriksa saku celana, tetapi di sana pun tidak ada. Saya sangat kebingungan dan menelepon kakak laki-laki yang tinggal bersama saya. Namun, kakak berkata, "Hari ini saya masih di kantor, tidak bisa pulang sampai pukul sembilan."',
      },
      {
        jp: '私は少し考えて、かばんの中のものをぜんぶ外へ出してみました。かばんの一ばん奥に、小さいファスナーつきのポケットがありました。普段はほとんど使わないポケットです。そこを開けてみると、かぎが入っていました！朝、急いでいたとき、まちがえてそのポケットに入れたようです。',
        id: 'Saya berpikir sebentar, lalu mencoba mengeluarkan semua barang yang ada di dalam tas. Di bagian paling dalam tas, ada sebuah saku kecil beresleting. Itu adalah saku yang biasanya hampir tidak pernah saya gunakan. Ketika saya coba membukanya, kuncinya ada di sana! Tampaknya pagi hari saat sedang terburu-buru, saya salah memasukkannya ke saku itu.',
      },
    ],
    questions: [
      {
        questionJp: 'コートの左のポケットには何が入っていましたか。',
        questionId: 'Apa yang ada di dalam saku kiri mantel?',
        options: [
          'ハンカチ',
          '手ぶくろ',
          'さいふ',
          '家のかぎ',
        ],
        optionsId: [
          'Saputangan',
          'Sarung tangan',
          'Dompet',
          'Kunci rumah',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua tertulis "右のポケットにはハンカチが入っていて、左のポケットには手ぶくろがありました" (Di saku kanan ada saputangan, dan di saku kiri ada sarung tangan).',
      },
      {
        questionJp: '兄は何時まで帰れませんか。',
        questionId: 'Sampai pukul berapa kakak laki-laki tidak bisa pulang?',
        options: [
          '九時',
          '七時',
          '八時',
          '十時',
        ],
        optionsId: [
          'Pukul sembilan',
          'Pukul tujuh',
          'Pukul delapan',
          'Pukul sepuluh',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua kakak berkata "今日はまだ会社にいて、九時まで帰れないよ" (Hari ini masih di kantor, tidak bisa pulang sampai pukul sembilan).',
      },
      {
        questionJp: '家のかぎはどこにありましたか。',
        questionId: 'Di mana kunci rumah ditemukan?',
        options: [
          'ズボンのポケット',
          '会社のつくえの上',
          'コートの右のポケット',
          'かばんの奥の小さいポケット',
        ],
        optionsId: [
          'Saku celana',
          'Di atas meja kantor',
          'Saku kanan mantel',
          'Saku kecil di bagian dalam tas',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga disebutkan "かばんの一ばん奥に、小さいファスナーつきのポケットがありました...そこを開けてみると、かぎが入っていました！" (Di bagian paling dalam tas ada saku kecil beresleting... ketika dibuka, kuncinya ada di sana).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Belanja Pakaian Musim Dingin',
    titleJp: '冬の服の買い物',
    paragraphs: [
      {
        jp: '十一月になって、毎日とても寒くなりました。私はあたたかい冬の服があまりありません。ですから、土曜日のお昼に、駅の前の大きい服屋へ行きました。お店の中は明るくて、冬のコートやセーターがたくさんならんでいました。お客さんも多くて、とてもにぎやかでした。',
        id: 'Memasuki bulan November, setiap hari menjadi sangat dingin. Saya tidak punya banyak pakaian musim dingin yang hangat. Oleh karena itu, pada siang hari Sabtu, saya pergi ke toko pakaian besar di depan stasiun. Di dalam toko terang, dan banyak mantel serta sweter musim dingin yang berjajar. Pelanggannya juga banyak dan suasananya sangat ramai.',
      },
      {
        jp: 'はじめに、黒い長いコートを着てみました。デザインはとてもすてきでしたが、二万円でしたから、私には少し高かったです。つぎに、白いあついセーターと緑のセーターを見ました。白いセーターはとてもやわらかくて、三千円でした。それに合う茶色のズボンも見つけました。',
        id: 'Pertama-tama, saya mencoba memakai mantel panjang berwarna hitam. Desainnya sangat bagus, tetapi harganya dua puluh ribu yen sehingga sedikit mahal bagi saya. Berikutnya, saya melihat sweter tebal berwarna putih dan sweter berwarna hijau. Sweter putih sangat lembut dan harganya tiga ribu yen. Saya juga menemukan celana cokelat yang cocok dengannya.',
      },
      {
        jp: '私は白いセーターと茶色のズボンを買うことにしました。さいごに、レジの近くでかわいい赤いぼうしを見つけました。千円でしたから、そのぼうしもいっしょに買いました。ぜんぶで八千円でした。あたたかい服が買えましたから、今年の冬がたのしみです。',
        id: 'Saya memutuskan untuk membeli sweter putih dan celana cokelat. Terakhir, di dekat kasir saya menemukan topi merah yang lucu. Karena harganya seribu yen, saya juga membeli topi itu sekalian. Semuanya berjumlah delapan ribu yen. Karena berhasil membeli pakaian hangat, saya menantikan musim dingin tahun ini.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうして黒いコートを買いませんでしたか。',
        questionId: 'Mengapa "saya" tidak membeli mantel hitam?',
        options: [
          '黒が好きではないから',
          'サイズが小さかったから',
          'ねだんが少し高かったから',
          'あまりあたたかくなかったから',
        ],
        optionsId: [
          'Karena tidak suka warna hitam',
          'Karena ukurannya kecil',
          'Karena harganya sedikit mahal',
          'Karena tidak terlalu hangat',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis "二万円でしたから、私には少し高かったです" (Karena harganya dua puluh ribu yen, sedikit mahal bagi saya).',
      },
      {
        questionJp: '「私」が買ったものはどれですか。',
        questionId: 'Barang manakah yang dibeli oleh "saya"?',
        options: [
          '黒いコートと白いセーター',
          '緑のセーターと赤いぼうし',
          '茶色のズボンと緑のセーター',
          '白いセーターと茶色のズボンと赤いぼうし',
        ],
        optionsId: [
          'Mantel hitam dan sweter putih',
          'Sweter hijau dan topi merah',
          'Celana cokelat dan sweter hijau',
          'Sweter putih, celana cokelat, dan topi merah',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga disebutkan "白いセーターと茶色のズボンを買うことにしました" dan "そのぼうし(赤いぼうし)もいっしょに買いました".',
      },
      {
        questionJp: '茶色のズボンはいくらでしたか。',
        questionId: 'Berapa harga celana cokelat itu?',
        options: [
          '四千円',
          '三千円',
          '五千円',
          '千円',
        ],
        optionsId: [
          '4.000 yen',
          '3.000 yen',
          '5.000 yen',
          '1.000 yen',
        ],
        answerIdx: 0,
        exp: 'Total belanja adalah 8.000 yen ("ぜんぶで八千円でした"). Sweter putih 3.000 yen dan topi merah 1.000 yen, sehingga harga celana cokelat adalah 8.000 − 3.000 − 1.000 = 4.000 yen (四千円).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Dapur Keluarga Tanaka',
    titleJp: '田中さんのだいどころ',
    paragraphs: [
      {
        jp: '私の友だちの田中さんの家には、広くてきれいなだいどころがあります。だいどころのかべは白くて、ゆかは明るい茶色です。あらい場の上に大きいまどがありますから、昼間はとても明るいです。まどの外には小さいにわがあって、きれいな花が見えます。料理をしながら花を見ることができますから、とてもすてきです。',
        id: 'Di rumah teman saya, Tanaka, ada dapur yang luas dan bersih. Dinding dapurnya berwarna putih dan lantainya berwarna cokelat terang. Karena di atas tempat cuci piring ada jendela besar, pada siang hari suasananya sangat terang. Di luar jendela ada taman kecil dan terlihat bunga-bunga yang indah. Karena bisa melihat bunga sambil memasak, tempat itu sangat menyenangkan.',
      },
      {
        jp: 'だいどころのすみに、大きい白いれいぞうこがあります。れいぞうこの中には、いつも新しいやさいやくだもの、ぎゅうにゅうが入っています。まん中には長い木のテーブルがあって、いすが四つならんでいます。田中さんの家族は四人ですから、毎朝ここでいっしょに朝ごはんを食べます。テーブルの上には、いつも小さい花びんが置いてあります。',
        id: 'Di sudut dapur ada kulkas besar berwarna putih. Di dalam kulkas selalu ada sayuran segar, buah-buahan, dan susu. Di bagian tengah ada meja kayu panjang dan empat kursi yang berjajar. Karena keluarga Tanaka terdiri dari empat orang, setiap pagi mereka makan sarapan bersama di sini. Di atas meja selalu diletakkan sebuah vas bunga kecil.',
      },
      {
        jp: 'テーブルのうしろのたなには、白いおさらや青いコップがきれいにならんでいます。はしやスプーンは、テーブルの近くのひきだしに入っています。日曜日の朝、私は田中さんの家へあそびに行きました。田中さんのお母さんと三人で、このだいどころでパンとたまごの料理を作りました。みんなでテーブルにすわって食べて、とてもおいしかったです。',
        id: 'Di rak di belakang meja, piring-piring putih dan gelas-gelas biru tersusun rapi. Sumpit dan sendok disimpan di dalam laci dekat meja. Pada hari Minggu pagi, saya pergi bermain ke rumah Tanaka. Bersama ibu Tanaka, kami bertiga membuat masakan roti dan telur di dapur ini. Kami semua duduk di meja dan makan bersama, rasanya sangat lezat.',
      },
    ],
    questions: [
      {
        questionJp: 'だいどころのまどから何が見えますか。',
        questionId: 'Apa yang terlihat dari jendela dapur?',
        options: [
          '小さいにわときれいな花',
          '大きい駅と電車',
          '白いドアと長いみち',
          '広い公園と大きい木',
        ],
        optionsId: [
          'Taman kecil dan bunga yang indah',
          'Stasiun besar dan kereta',
          'Pintu putih dan jalan panjang',
          'Taman kota luas dan pohon besar',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis "まどの外には小さいにわがあって、きれいな花が見えます" (Di luar jendela ada taman kecil dan terlihat bunga-bunga yang indah).',
      },
      {
        questionJp: 'はしとスプーンはどこにありますか。',
        questionId: 'Di mana letak sumpit dan sendok?',
        options: [
          '白いれいぞうこの上',
          'あらい場のよこ',
          'テーブルの近くのひきだしの中',
          'テーブルのうしろのたな',
        ],
        optionsId: [
          'Di atas kulkas putih',
          'Di samping tempat cuci piring',
          'Di dalam laci dekat meja',
          'Di rak di belakang meja',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga disebutkan "はしやスプーンは、テーブルの近くのひきだしに入っています" (Sumpit dan sendok disimpan di dalam laci dekat meja).',
      },
      {
        questionJp: '日曜日の朝、「私」は田中さんのだいどころで何をしましたか。',
        questionId: 'Pada Minggu pagi, apa yang dilakukan "saya" di dapur keluarga Tanaka?',
        options: [
          'やさいとくだものを買いました。',
          'パンとたまごの料理を作って食べました。',
          'おさらとコップをあらいました。',
          'テーブルといすをそうじしました。',
        ],
        optionsId: [
          'Membeli sayuran dan buah-buahan.',
          'Membuat dan memakan masakan roti dan telur.',
          'Mencuci piring dan gelas.',
          'Membersihkan meja dan kursi.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga tertulis "このだいどころでパンとたまごの料理を作りました。みんなでテーブルにすわって食べて、とてもおいしかったです" (Kami membuat masakan roti dan telur di dapur ini, lalu duduk di meja dan memakannya).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Kacamata Baru Ibu',
    titleJp: '母の新しいめがね',
    paragraphs: [
      {
        jp: '私の母は本や新聞を読むのが大好きです。でも、さいきん小さい字が少し見にくくなりました。料理の本を読むときも、目を細めて見ていました。ですから、先週の日曜日に、私は母といっしょにめがね屋へ行きました。そのお店は駅の近くにあり、いろいろなめがねが置いてありました。',
        id: 'Ibu saya sangat suka membaca buku dan koran. Namun, akhir-akhir ini huruf yang kecil menjadi agak sulit dilihat. Saat membaca buku masakan pun, ibu melihatnya sambil menyipitkan mata. Oleh karena itu, hari Minggu minggu lalu, saya pergi ke toko kacamata bersama ibu. Toko itu ada di dekat stasiun dan menyediakan berbagai macam kacamata.',
      },
      {
        jp: 'お店で、母は三つのめがねをかけてみました。一つめは黒いめがねでしたが、少し重かったです。二つめは赤いめがねでしたが、母は「色が少し明るすぎるわ」と言いました。三つめは茶色の細いめがねでした。とても軽くて、母の顔によく合いましたから、それに決めました。',
        id: 'Di toko, ibu mencoba memakai tiga buah kacamata. Yang pertama adalah kacamata hitam, tetapi agak berat. Yang kedua adalah kacamata merah, tetapi ibu berkata, "Warnanya agak terlalu mencolok/terang." Yang ketiga adalah kacamata tipis berwarna cokelat. Karena sangat ringan dan sangat cocok di wajah ibu, kami memilih yang itu.',
      },
      {
        jp: '三日あとに、新しいめがねができました。母はそのめがねをかけて、すぐ新聞を読みました。「わあ、小さい字もはっきり見えるわ」と言って、とてもよろこびました。使わないときは、めがねを白いケースに入れてテーブルの上に置いています。今晩も母は新しいめがねをかけて、たのしそうに本を読んでいます。',
        id: 'Tiga hari kemudian, kacamata baru itu selesai dibuat. Ibu memakai kacamata itu dan langsung membaca koran. Beliau sangat gembira sambil berkata, "Wah, huruf kecil pun terlihat jelas." Saat tidak dipakai, ibu memasukkan kacamata ke dalam kotak berwarna putih dan meletakkannya di atas meja. Malam ini pun ibu memakai kacamata barunya dan membaca buku dengan gembira.',
      },
    ],
    questions: [
      {
        questionJp: '母はどうしてめがね屋へ行きましたか。',
        questionId: 'Mengapa ibu pergi ke toko kacamata?',
        options: [
          '古いめがねをなくしたから',
          '赤いめがねがほしかったから',
          '父のプレゼントを買うため',
          '小さい字が見にくくなったから',
        ],
        optionsId: [
          'Karena kehilangan kacamata lama',
          'Karena menginginkan kacamata merah',
          'Untuk membeli hadiah ayah',
          'Karena huruf kecil menjadi sulit dilihat',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis "さいきん小さい字が少し見にくくなりました...ですから、先しゅうの日曜日に、私は母といっしょにめがね屋へ行きました" (Akhir-akhir ini huruf kecil menjadi agak sulit dilihat, karena itu pergi ke toko kacamata).',
      },
      {
        questionJp: '母はどのめがねを選びましたか。',
        questionId: 'Kacamata mana yang dipilih oleh ibu?',
        options: [
          '少し重い黒いめがね',
          '軽くて細い茶色のめがね',
          '色が明るい赤いめがね',
          '大きくて白いめがね',
        ],
        optionsId: [
          'Kacamata hitam yang agak berat',
          'Kacamata cokelat yang ringan dan tipis',
          'Kacamata merah yang warnanya terang',
          'Kacamata putih yang besar',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan "三つめは茶色の細いめがねでした。とても軽くて、母の顔によく合いましたから、それに決めました" (Yang ketiga adalah kacamata tipis berwarna cokelat, sangat ringan dan cocok di wajah ibu, sehingga memilih itu).',
      },
      {
        questionJp: '新しいめがねは、何日あとにできましたか。',
        questionId: 'Setelah berapa hari kacamata baru itu selesai dibuat?',
        options: [
          '三日あと',
          'その日の夕方',
          '一しゅうかんあと',
          'つぎの日',
        ],
        optionsId: [
          'Tiga hari kemudian',
          'Sore hari itu juga',
          'Satu minggu kemudian',
          'Keesokan harinya',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis "三日あとに、新しいめがねができました" (Tiga hari kemudian, kacamata baru itu selesai dibuat).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Kamera Kesayangan di Taman Bunga',
    titleJp: 'すきなカメラ',
    paragraphs: [
      {
        jp: '私のしゅみは、いろいろなばしょで写真をとることです。去年の秋、アルバイトのお金で新しいカメラを買いました。そのカメラは黒くて小さいですから、どこへでもかんたんに持って行くことができます。スマートフォンの写真も便利ですが、このカメラのほうが色がずっときれいです。休みの日には、よくこのカメラを持って外へ出かけます。',
        id: 'Hobi saya adalah mengambil foto di berbagai tempat. Musim gugur tahun lalu, saya membeli kamera baru dengan uang kerja paruh waktu. Karena kamera itu hitam dan kecil, saya bisa membawanya ke mana saja dengan mudah. Foto dari smartphone juga praktis, tetapi kamera ini warnanya jauh lebih indah. Pada hari libur, saya sering pergi keluar membawa kamera ini.',
      },
      {
        jp: 'きのうは天気がとてもよかったです。私は白いシャツを着て、青いズボンをはきました。それから、白いぼうしをかぶりました。たくさん歩きますから、軽いくつをはきました。小さいかばんの中にカメラと飲み物を入れて、大きい公園へ行きました。公園には黄色やピンクの花がたくさんさいていました。',
        id: 'Kemarin cuacanya sangat bagus. Saya memakai kemeja putih dan mengenakan celana biru. Setelah itu, saya memakai topi putih. Karena akan banyak berjalan kaki, saya memakai sepatu yang ringan. Saya memasukkan kamera dan minuman ke dalam tas kecil, lalu pergi ke taman besar. Di taman, banyak bunga berwarna kuning dan merah muda yang sedang bermekaran.',
      },
      {
        jp: '私は公園を歩きながら、五十まいぐらい写真をとりました。花の写真だけでなく、木の上の小さい鳥の写真もとりました。夕方家へ帰ってから、パソコンでとった写真をぜんぶ見ました。どの写真もとてもきれいで、うれしかったです。一ばんよくとれた花の写真をいんさつして、へやのつくえの上にかざりました。',
        id: 'Sambil berjalan di taman, saya mengambil sekitar lima puluh lembar foto. Bukan hanya foto bunga, saya juga mengambil foto burung kecil di atas pohon. Setelah pulang ke rumah pada sore hari, saya melihat semua foto yang diambil menggunakan komputer. Semua fotonya sangat indah sehingga saya senang. Saya mencetak foto bunga yang hasilnya paling bagus dan memajangnya di atas meja kamar.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうしてスマートフォンよりカメラが好きですか。',
        questionId: 'Mengapa "saya" lebih menyukai kamera daripada smartphone?',
        options: [
          'カメラのほうが安いから',
          'カメラのほうが色がずっときれいだから',
          'スマートフォンを持っていないから',
          'カメラのほうが軽いから',
        ],
        optionsId: [
          'Karena kamera lebih murah',
          'Karena warna kamera jauh lebih indah',
          'Karena tidak punya smartphone',
          'Karena kamera lebih ringan',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama disebutkan "スマートフォンの写真も便利ですが、このカメラのほうが色がずっときれいです" (Foto smartphone juga praktis, tetapi kamera ini warnanya jauh lebih indah).',
      },
      {
        questionJp: 'きのう公園へ行くとき、「私」は何をかぶりましたか。',
        questionId: 'Saat pergi ke taman kemarin, apa yang dipakai di kepala oleh "saya"?',
        options: [
          '黒いぼうし',
          '青いぼうし',
          '白いぼうし',
          '黄色いぼうし',
        ],
        optionsId: [
          'Topi hitam',
          'Topi biru',
          'Topi putih',
          'Topi kuning',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis "それから、白いぼうしをかぶりました" (Setelah itu, saya memakai topi putih).',
      },
      {
        questionJp: '「私」は一ばんよくとれた写真をどこにかざりましたか。',
        questionId: 'Di mana "saya" memajang foto yang hasilnya paling bagus?',
        options: [
          'げんかんのドア',
          'だいどころのかべ',
          '本だなの中',
          'へやのつくえの上',
        ],
        optionsId: [
          'Pintu masuk rumah',
          'Dinding dapur',
          'Di dalam rak buku',
          'Di atas meja kamar',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis "一ばんよくとれた花の写真をいんさつして、へやのつくえの上にかざりました" (Saya mencetak foto bunga terbaik dan memajangnya di atas meja kamar).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Smartphone Baru untuk Sehari-hari',
    titleJp: '新しいスマートフォン',
    paragraphs: [
      {
        jp: '先週、私の古いスマートフォンが急に使えなくなりました。もう四年ぐらい使っていましたから、でんちがすぐなくなるようになったのです。私は毎日スマートフォンで家族に電話をしたり、日本語をべんきょうしたりします。ですから、とてもこまりました。つぎの日、電気屋へ行って新しいスマートフォンを買うことにしました。',
        id: 'Minggu lalu, smartphone lama saya tiba-tiba tidak bisa digunakan. Karena sudah saya pakai sekitar empat tahun, baterainya jadi cepat habis. Setiap hari saya menelepon keluarga dan belajar bahasa Jepang menggunakan smartphone. Oleh karena itu, saya sangat kesulitan. Keesokan harinya, saya memutuskan pergi ke toko elektronik untuk membeli smartphone baru.',
      },
      {
        jp: 'お店には、白、黒、青、緑など、いろいろな色のスマートフォンがありました。私は青いスマートフォンを選びました。画面が大きくて文字が見やすいですし、カメラもとてもきれいだからです。おとさないように、お店の人に聞いてじょうぶな透明のケースも買いました。新しいスマートフォンは前のものより少し軽いです。',
        id: 'Di toko ada smartphone dengan berbagai warna seperti putih, hitam, biru, dan hijau. Saya memilih smartphone berwarna biru. Itu karena layarnya besar sehingga huruf mudah dilihat, dan kameranya juga sangat bagus. Agar tidak rusak jika jatuh, saya bertanya kepada pegawai toko dan membeli pelindung transparan yang kuat juga. Smartphone baru ini sedikit lebih ringan daripada yang sebelumnya.',
      },
      {
        jp: '今、私は新しいスマートフォンを毎日使っています。朝おきたら、まずその日の天気を見て、かさを持って行くかどうか決めます。電車の中では、日本語の単語をべんきょうしたり、ほしいくつやシャツをネットで調べたりします。夜には、遠くにすんでいる両親に電話をかけて話します。新しいスマートフォンはとても便利で、毎日がたのしいです。',
        id: 'Sekarang saya menggunakan smartphone baru itu setiap hari. Setelah bangun pagi, pertama-tama saya melihat cuaca hari itu untuk memutuskan apakah akan membawa payung atau tidak. Di dalam kereta, saya belajar kosakata bahasa Jepang atau mencari tahu sepatu dan kemeja yang diinginkan di internet. Pada malam hari, saya menelepon dan mengobrol dengan orang tua yang tinggal jauh. Smartphone baru ini sangat praktis dan membuat setiap hari terasa menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: '古いスマートフォンは何年ぐらい使っていましたか。',
        questionId: 'Sekitar berapa tahun smartphone lama itu sudah digunakan?',
        options: [
          '二年ぐらい',
          '三年ぐらい',
          '四年ぐらい',
          '五年ぐらい',
        ],
        optionsId: [
          'Sekitar dua tahun',
          'Sekitar tiga tahun',
          'Sekitar empat tahun',
          'Sekitar lima tahun',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis "もう四年ぐらい使っていましたから、でんちがすぐなくなるようになったのです" (Karena sudah dipakai sekitar empat tahun, baterainya jadi cepat habis).',
      },
      {
        questionJp: '「私」はどんな色のスマートフォンを買いましたか。',
        questionId: 'Smartphone warna apa yang dibeli oleh "saya"?',
        options: [
          '青',
          '黒',
          '白',
          '緑',
        ],
        optionsId: [
          'Biru',
          'Hitam',
          'Putih',
          'Hijau',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan "私は青いスマートフォンを選びました" (Saya memilih smartphone berwarna biru).',
      },
      {
        questionJp: '「私」は朝おきたら、まずスマートフォンで何をしますか。',
        questionId: 'Setelah bangun pagi, apa yang pertama-tama dilakukan "saya" dengan smartphone?',
        options: [
          '両親に電話をかけます。',
          'その日の天気を見ます。',
          'くつやシャツを買います。',
          '日本語の単語をべんきょうします。',
        ],
        optionsId: [
          'Menelepon orang tua.',
          'Melihat cuaca hari itu.',
          'Membeli sepatu dan kemeja.',
          'Belajar kosakata bahasa Jepang.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga disebutkan "朝おきたら、まずその日の天気を見て、かさを持って行くかどうか決めます" (Setelah bangun pagi, pertama-tama melihat cuaca hari itu untuk memutuskan membawa payung atau tidak).',
      },
    ],
    level: 'easy',
  },
];
