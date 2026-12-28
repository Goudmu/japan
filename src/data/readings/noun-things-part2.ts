import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_THINGS_PART2: QuizReadingRaw[] = [
  {
    title: 'Isi Tas Sekolah Setiap Hari',
    titleJp: '毎日のかばんの中',
    paragraphs: [
      {
        jp: '私は高校生で、毎日青いリュックサックを持って学校へ行きます。このリュックは去年の春に母が買ってくれました。とても軽くて大きいですから、本やノートがたくさん入ります。毎晩ねる前に、つぎの日のじゅぎょうで使うものを中に入れます。忘れものをしないように、いつもよくかくにんします。',
        id: 'Saya adalah siswa SMA, dan setiap hari pergi ke sekolah membawa ransel berwarna biru. Ransel ini dibelikan oleh ibu pada musim semi tahun lalu. Karena sangat ringan dan besar, banyak buku dan buku catatan yang bisa masuk. Setiap malam sebelum tidur, saya memasukkan barang-barang yang akan dipakai pada pelajaran hari berikutnya ke dalamnya. Supaya tidak ada barang yang terlupa, saya selalu memeriksanya dengan baik.',
      },
      {
        jp: 'かばんの中には、きょうかしょが五さつとノートが三さつ入っています。ふでばこの中には、えんぴつ、ボールペン、けしごむ、それに小さいじょうぎがあります。私は日本語と英語のべんきょうが好きですから、小さいじしょも毎日持ちます。また、のどがかわいたときのために、白い水とうも入れます。その水とうには、いつも冷たいお茶が入っています。',
        id: 'Di dalam tas terdapat lima buku pelajaran dan tiga buku catatan. Di dalam tempat pensil ada pensil, pulpen, penghapus, dan penggaris kecil. Karena saya suka belajar bahasa Jepang dan bahasa Inggris, saya juga membawa kamus kecil setiap hari. Selain itu, untuk saat merasa haus, saya juga memasukkan botol minum berwarna putih. Di dalam botol minum itu selalu berisi teh dingin.',
      },
      {
        jp: '前の小さいポケットには、さいふと定期けん、それからハンカチが入っています。スマートフォンもそのポケットに入れますから、すぐに出すことができます。雨がふりそうな日は、小さいおりたたみのかさもかばんのよこに入れます。毎日たくさん物が入っていますから、かばんは少し重いです。でも、学校でこまらないように、全部だいじに持って行きます。',
        id: 'Di saku kecil bagian depan ada dompet, tiket langganan kereta, serta saputangan. Smartphone juga saya masukkan ke saku itu sehingga bisa langsung dikeluarkan. Pada hari yang terlihat akan turun hujan, saya juga memasukkan payung lipat kecil di samping tas. Karena setiap hari banyak barang di dalamnya, tasnya sedikit berat. Namun, agar tidak kesulitan di sekolah, saya membawa semuanya dengan hati-hati.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はいつ学校へ持って行くものをかばんに入れますか。',
        questionId: 'Kapan "saya" memasukkan barang yang akan dibawa ke sekolah ke dalam tas?',
        options: [
          '毎朝おきてから',
          '毎晩ねる前に',
          '学校から帰ってすぐ',
          '日曜日の夜だけ',
        ],
        optionsId: [
          'Setiap pagi setelah bangun tidur',
          'Setiap malam sebelum tidur',
          'Segera setelah pulang dari sekolah',
          'Hanya pada hari Minggu malam',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama disebutkan "毎晩ねる前に、つぎの日のじゅぎょうで使うものを中に入れます" (Setiap malam sebelum tidur, saya memasukkan barang-barang yang akan dipakai pada pelajaran hari berikutnya).',
      },
      {
        questionJp: '白い水とうの中には何が入っていますか。',
        questionId: 'Apa yang ada di dalam botol minum berwarna putih?',
        options: [
          'あたたかいコーヒー',
          'つめたい水',
          '甘いジュース',
          '冷たいお茶',
        ],
        optionsId: [
          'Kopi hangat',
          'Air dingin',
          'Jus manis',
          'Teh dingin',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua disebutkan "その水とうには、いつも冷たいお茶が入っています" (Di dalam botol minum itu selalu berisi teh dingin).',
      },
      {
        questionJp: '前の小さいポケットに入っていないものはどれですか。',
        questionId: 'Manakah barang yang tidak dimasukkan ke dalam saku kecil bagian depan?',
        options: [
          'おりたたみのかさ',
          'さいふと定期けん',
          'ハンカチ',
          'スマートフォン',
        ],
        optionsId: [
          'Payung lipat',
          'Dompet dan tiket langganan',
          'Saputangan',
          'Smartphone',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga dijelaskan bahwa dompet, tiket langganan, saputangan, dan smartphone ada di saku depan, sedangkan payung lipat dimasukkan di samping tas ("かばんのよこに入れます").',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Tata Letak Kamar Tidur Baru',
    titleJp: '新しいねしつのようす',
    paragraphs: [
      {
        jp: '先月、私の家族は新しい家にひっこしました。二かいに私だけのねしつができました。へやは六じょうぐらいで、かべは明るいクリーム色です。東がわに大きいまどがあって、青いカーテンがかかっています。前の家よりずっと広いですから、毎日とてもうれしいです。',
        id: 'Bulan lalu, keluarga saya pindah ke rumah baru. Di lantai dua, sekarang ada kamar tidur khusus untuk saya sendiri. Kamarnya berukuran sekitar enam tatami, dan dindingnya berwarna krem terang. Di sisi timur ada jendela besar, dan terpasang tirai berwarna biru. Karena jauh lebih luas daripada rumah sebelumnya, setiap hari saya sangat senang.',
      },
      {
        jp: 'へやの左のおくに大きいベッドを置きました。ベッドの上には、白いまくらとあたたかいふとんがあります。まどのすぐ下には、木のつくえといすがならんでいます。つくえの上にはパソコンと時計、それに小さいカレンダーを置いています。ベッドとつくえのあいだには、やわらかい緑のじゅうたんをしきました。',
        id: 'Di bagian dalam sebelah kiri kamar, saya meletakkan tempat tidur besar. Di atas tempat tidur ada bantal putih dan selimut yang hangat. Tepat di bawah jendela, meja kayu dan kursi tersusun rapi. Di atas meja saya meletakkan komputer, jam, dan kalender kecil. Di antara tempat tidur dan meja, saya menggelar karpet hijau yang lembut.',
      },
      {
        jp: 'ドアの近くの右のかべに、せの高い本だながあります。その本だなは五だんあって、上の三だんには小説やまんがが入っています。下の二だんには、学校のノートや大きいアルバムをならべました。本だなのよこには、ようふくをかける白いハンガーラックもあります。物のばしょをぜんぶ決めましたから、とてもすごしやすいへやです。',
        id: 'Di dinding sebelah kanan dekat pintu terdapat rak buku yang tinggi. Rak buku itu memiliki lima tingkat, dan di tiga tingkat teratas berisi novel dan komik. Di dua tingkat terbawah, saya menyusun buku catatan sekolah dan album foto besar. Di samping rak buku juga ada rak gantungan baju berwarna putih untuk menggantung pakaian. Karena saya sudah menentukan tempat untuk semua barang, kamar ini sangat nyaman untuk ditinggali.',
      },
    ],
    questions: [
      {
        questionJp: 'つくえはどこにありますか。',
        questionId: 'Di mana letak meja?',
        options: [
          'ドアのすぐ近く',
          'ベッドの左がわ',
          'まどのすぐ下',
          '本だなのよこ',
        ],
        optionsId: [
          'Tepat di dekat pintu',
          'Di sebelah kiri tempat tidur',
          'Tepat di bawah jendela',
          'Di samping rak buku',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan "まどのすぐ下には、木のつくえといすがならんでいます" (Tepat di bawah jendela, meja kayu dan kursi tersusun rapi).',
      },
      {
        questionJp: '本だなの下の二だんには何が入っていますか。',
        questionId: 'Apa yang diletakkan di dua tingkat terbawah rak buku?',
        options: [
          '学校のノートや大きいアルバム',
          '小説やまんが',
          'パソコンと小さいカレンダー',
          'ようふくと白いまくら',
        ],
        optionsId: [
          'Buku catatan sekolah dan album foto besar',
          'Novel dan komik',
          'Komputer dan kalender kecil',
          'Pakaian dan bantal putih',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga disebutkan "下の二だんには、学校のノートや大きいアルバムをならべました" (Di dua tingkat terbawah, saya menyusun buku catatan sekolah dan album foto besar).',
      },
      {
        questionJp: 'このへやについて、本文と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi teks mengenai kamar ini?',
        options: [
          '一かいにあって、カーテンは緑色です。',
          '二かいにあって、青いカーテンがかかっています。',
          '前の家より少しせまいです。',
          '本だなは三だんしかありません。',
        ],
        optionsId: [
          'Ada di lantai satu dan tirainya berwarna hijau.',
          'Ada di lantai dua dan terpasang tirai berwarna biru.',
          'Sedikit lebih sempit daripada rumah sebelumnya.',
          'Rak bukunya hanya memiliki tiga tingkat.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama disebutkan kamar ada di lantai dua ("二かいに") dan terpasang tirai biru ("青いカーテンがかかっています").',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Mencari Dompet yang Terselip',
    titleJp: 'なくなったさいふ',
    paragraphs: [
      {
        jp: 'きのうの夕方、私はスーパーへ買い物に行こうと思いました。げんかんでくつをはいて、かばんの中を見ました。でも、いつも入れている茶色のさいふがありませんでした。少しびっくりして、へやにもどってつくえの上をさがしました。つくえの上にもひきだしの中にも、さいふはありませんでした。',
        id: 'Kemarin sore, saya berniat pergi berbelanja ke supermarket. Di pintu masuk rumah saya memakai sepatu lalu melihat ke dalam tas. Namun, dompet cokelat yang biasanya saya masukkan tidak ada. Sedikit terkejut, saya kembali ke kamar dan mencari di atas meja. Baik di atas meja maupun di dalam laci, dompet itu tidak ada.',
      },
      {
        jp: '私は「どこに置いたかな」と思いながら、いまへ行きました。いまのテーブルの上には新聞とコップだけがありました。テレビのよこやいすの下もよく見ましたが、見つかりませんでした。母に「私のさいふを見ませんでしたか」と聞きました。母は「さっきまでソファにすわっていたよ」と言いました。',
        id: 'Sambil berpikir "Kira-kira saya taruh di mana ya?", saya pergi ke ruang keluarga. Di atas meja ruang keluarga hanya ada koran dan gelas. Saya juga memeriksa samping televisi dan bawah kursi dengan saksama, tetapi tidak ketemu. Saya bertanya kepada ibu, "Apakah Ibu melihat dompet saya?" Ibu berkata, "Tadi kamu duduk di sofa, lho."',
      },
      {
        jp: '私はすぐソファのところへ行って、クッションを動かしました。すると、クッションとクッションのあいだに茶色のさいふがありました！昼ごろソファで少し休んだとき、ズボンのポケットから落ちたようです。中のお金もカードも全部あって、本当に安心しました。これからは、さいふはかならずかばんの決まったポケットに入れようと思います。',
        id: 'Saya segera pergi ke dekat sofa dan menggeser bantal sofa. Ternyata, di antara bantal sofa ada dompet cokelat itu! Sepertinya saat beristirahat sebentar di sofa sekitar siang hari, dompet itu jatuh dari saku celana. Uang dan kartu di dalamnya semua masih ada, sehingga saya benar-benar lega. Mulai sekarang, saya berniat selalu memasukkan dompet ke saku tas yang sudah ditentukan.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はいつさいふがないことに気がつきましたか。',
        questionId: 'Kapan "saya" menyadari bahwa dompetnya tidak ada?',
        options: [
          'スーパーで買い物をしたあと',
          '昼ごろソファで休んだとき',
          '朝おきてつくえを見たとき',
          'スーパーへ行く前にげんかんで見たとき',
        ],
        optionsId: [
          'Setelah berbelanja di supermarket',
          'Saat beristirahat di sofa sekitar siang hari',
          'Saat bangun pagi dan melihat meja',
          'Saat memeriksa tas di pintu masuk sebelum pergi ke supermarket',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama dijelaskan bahwa tokoh hendak pergi ke supermarket, memakai sepatu di pintu masuk, lalu memeriksa tas dan sadar dompetnya tidak ada ("げんかんでくつをはいて、かばんの中を見ました。でも、いつも入れている茶色のさいふがありませんでした").',
      },
      {
        questionJp: 'さいふはどこで見つかりましたか。',
        questionId: 'Di mana dompet itu ditemukan?',
        options: [
          'つくえのひきだしの中',
          'いまのテーブルの上',
          'ソファのクッションのあいだ',
          'テレビのよこのいすの下',
        ],
        optionsId: [
          'Di dalam laci meja',
          'Di atas meja ruang keluarga',
          'Di antara bantal sofa',
          'Di bawah kursi di samping televisi',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga disebutkan "すると、クッションとクッションのあいだに茶色のさいふがありました！" (Ternyata di antara bantal sofa ada dompet cokelat itu!).',
      },
      {
        questionJp: 'どうしてさいふはそこにあったのですか。',
        questionId: 'Mengapa dompet itu ada di sana?',
        options: [
          'ソファで休んだときにポケットから落ちたから',
          '母がそこにしまっておいたから',
          'スーパーから帰ったときに置いたから',
          'かばんがこわれて落ちたから',
        ],
        optionsId: [
          'Karena jatuh dari saku saat beristirahat di sofa',
          'Karena ibu menyimpannya di sana',
          'Karena diletakkan saat pulang dari supermarket',
          'Karena tas rusak lalu terjatuh',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga dijelaskan "昼ごろソファで少し休んだとき、ズボンのポケットから落ちたようです" (Sepertinya saat beristirahat sebentar di sofa sekitar siang hari, dompet itu jatuh dari saku celana).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Membersihkan Kamar di Akhir Pekan',
    titleJp: 'しゅうまつのへやのそうじ',
    paragraphs: [
      {
        jp: '今週はとてもいそがしくて、へやをかたづける時間がありませんでした。つくえの上にはプリントやノートがたくさんつんでありました。ゆかにも、読んだばかりのまんがやざっしがちらかっていました。ですから、土曜日の朝九時から、へやをきれいにそうじすることにしました。まず、まどを大きく開けて、新鮮な空気を入れました。',
        id: 'Minggu ini saya sangat sibuk sehingga tidak punya waktu untuk membereskan kamar. Di atas meja menumpuk banyak lembar fotokopi dan buku catatan. Di lantai juga berserakan komik dan majalah yang baru selesai dibaca. Oleh karena itu, sejak pukul sembilan Sabtu pagi, saya memutuskan untuk membersihkan kamar sampai rapi. Pertama-tama, saya membuka jendela lebar-lebar agar udara segar masuk.',
      },
      {
        jp: 'つぎに、ゆかにあった本やざっしをぜんぶ集めました。もう読まない古いざっしは、ひもでしばって紙のごみに出すことにしました。大切な本やまんがは、大きいじゅんばんに本だなへもどしました。つくえの上のプリントも、いるものといらないものに分けました。これでつくえがとても広くなりました。',
        id: 'Selanjutnya, saya mengumpulkan semua buku dan majalah yang ada di lantai. Majalah lama yang tidak lagi dibaca saya ikat dengan tali untuk dibuang sebagai sampah kertas. Buku dan komik yang penting saya kembalikan ke rak buku berdasarkan urutan ukuran besarnya. Lembar fotokopi di atas meja juga saya pisahkan antara yang diperlukan dan yang tidak diperlukan. Dengan ini, meja menjadi sangat luas.',
      },
      {
        jp: 'そのあと、そうじきをかけて、ゆかのほこりをきれいに取りました。ぬれたタオルでつくえや本だなのよごれもふきました。ぜんぶ終わるまでに二時間ぐらいかかりましたが、へやは見ちがえるほどきれいになりました。そうじのあとで、きれいなつくえの上で冷たいむぎ茶を飲みました。とてもきもちがよくて、つぎの日曜日もゆっくり休めそうです。',
        id: 'Setelah itu, saya menyalakan penyedot debu untuk membersihkan debu di lantai. Saya juga mengelap kotoran di meja dan rak buku dengan handuk basah. Butuh waktu sekitar dua jam sampai semuanya selesai, tetapi kamar menjadi bersih sekali sampai terasa berbeda. Setelah bersih-bersih, saya minum teh jelai dingin di meja yang rapi. Rasanya sangat menyegarkan, dan sepertinya hari Minggu besok saya juga bisa beristirahat dengan tenang.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はそうじを始めるとき、最初に何をしましたか。',
        questionId: 'Apa yang pertama kali dilakukan "saya" saat mulai bersih-bersih?',
        options: [
          'そうじきをかけた',
          'まどを大きく開けた',
          '古いざっしをひもでしばった',
          'タオルでつくえをふいた',
        ],
        optionsId: [
          'Menyalakan penyedot debu',
          'Membuka jendela lebar-lebar',
          'Mengikat majalah lama dengan tali',
          'Mengelap meja dengan handuk',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama disebutkan "まず、まどを大きく開けて、新鮮な空気を入れました" (Pertama-tama, saya membuka jendela lebar-lebar agar udara segar masuk).',
      },
      {
        questionJp: '大切な本やまんがはどうしましたか。',
        questionId: 'Bagaimana perlakuan terhadap buku dan komik yang penting?',
        options: [
          'ひもでしばってごみに出した',
          'つくえの上につんでおいた',
          '大きいじゅんばんに本だなへもどした',
          'ともだちにあげることにした',
        ],
        optionsId: [
          'Diikat dengan tali dan dibuang ke sampah',
          'Ditumpuk di atas meja',
          'Dikembalikan ke rak buku sesuai urutan ukuran besarnya',
          'Diputuskan untuk diberikan kepada teman',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan "大切な本やまんがは、大きいじゅんばんに本だなへもどしました" (Buku dan komik yang penting saya kembalikan ke rak buku berdasarkan urutan ukuran besarnya).',
      },
      {
        questionJp: 'そうじは何時ごろ終わりましたか。',
        questionId: 'Sekitar pukul berapa bersih-bersih selesai?',
        options: [
          '朝九時ごろ',
          '朝十時ごろ',
          '昼の十二時ごろ',
          '朝十一時ごろ',
        ],
        optionsId: [
          'Sekitar pukul 9 pagi',
          'Sekitar pukul 10 pagi',
          'Sekitar pukul 12 siang',
          'Sekitar pukul 11 pagi',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama bersih-bersih dimulai pukul 9 pagi ("朝九時から") dan di paragraf ketiga butuh waktu sekitar 2 jam ("二時間ぐらいかかりました"), jadi selesai sekitar pukul 11 pagi.',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Pemandangan Pagi dari Jendela Kamar',
    titleJp: '朝のまどからのけしき',
    paragraphs: [
      {
        jp: '私は毎朝六時半におきます。おきてすぐ、へやのカーテンを開けてまどの外を見ます。私のアパートは四かいにありますから、遠くまでよく見えます。今朝は雲が一つもなくて、空がとても青かったです。あたたかい朝日がへやの中まで入ってきました。',
        id: 'Setiap pagi saya bangun pukul setengah tujuh. Begitu bangun, saya membuka tirai kamar dan melihat ke luar jendela. Karena apartemen saya ada di lantai empat, saya bisa melihat sampai jauh dengan jelas. Pagi ini tidak ada satu pun awan, dan langitnya sangat biru. Sinar matahari pagi yang hangat masuk sampai ke dalam kamar.',
      },
      {
        jp: 'まどのすぐ下には、小さい公園があります。その公園には大きい木が何本もあって、今朝は小鳥が楽しくないていました。白い犬をつれてさんぽしているおじいさんも見えました。公園のよこの道では、学生たちが自転車で学校へ急いでいました。みんなとても元気そうでした。',
        id: 'Tepat di bawah jendela ada sebuah taman kecil. Di taman itu ada beberapa pohon besar, dan pagi ini burung-burung kecil berkicau dengan riang. Terlihat juga seorang kakek yang sedang berjalan-jalan membawa anjing putih. Di jalan di samping taman, para pelajar bergegas menuju sekolah dengan sepeda. Semuanya tampak sangat bersemangat.',
      },
      {
        jp: 'もっと遠くを見ると、駅のホームと黄色い電車が見えます。晴れた日には、ビルのうしろに白くてきれいな山も見ることができます。私はまどのそばで五分ぐらい、そのけしきをながめるのが好きです。それから、あたたかいコーヒーを入れて朝ごはんを食べます。晴れた朝のけしきを見ると、今日も一日がんばろうと思います。',
        id: 'Jika melihat lebih jauh lagi, terlihat peron stasiun dan kereta berwarna kuning. Pada hari yang cerah, di belakang gedung-gedung saya juga bisa melihat gunung putih yang indah. Saya suka memandangi pemandangan itu sekitar lima menit di dekat jendela. Setelah itu, saya menyeduh kopi hangat dan makan sarapan. Saat melihat pemandangan pagi yang cerah, saya merasa ingin bersemangat menjalani hari ini juga.',
      },
    ],
    questions: [
      {
        questionJp: '今朝の天気はどうでしたか。',
        questionId: 'Bagaimana cuaca pagi ini?',
        options: [
          '雲がなくて、よく晴れていた',
          '少し雲が多くて、涼しかった',
          '朝から小さい雨がふっていた',
          '風が強くて、空が暗かった',
        ],
        optionsId: [
          'Tidak berawan dan sangat cerah',
          'Sedikit banyak awan dan sejuk',
          'Sejak pagi turun hujan rintik-rintik',
          'Angin kencang dan langit gelap',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama disebutkan "今朝は雲が一つもなくて、空がとても青かったです" (Pagi ini tidak ada satu pun awan, dan langitnya sangat biru).',
      },
      {
        questionJp: '公園で見えた人はだれですか。',
        questionId: 'Siapa orang yang terlihat di taman?',
        options: [
          '自転車に乗っている学生たち',
          '白い犬とさんぽしているおじいさん',
          'コーヒーを飲んでいる友だち',
          '電車を待っている会社員',
        ],
        optionsId: [
          'Para pelajar yang naik sepeda',
          'Kakek yang berjalan-jalan dengan anjing putih',
          'Teman yang sedang minum kopi',
          'Pegawai kantor yang menunggu kereta',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan "白い犬をつれてさんぽしているおじいさんも見えました" (Terlihat juga seorang kakek yang sedang berjalan-jalan membawa anjing putih), sedangkan para pelajar berada di jalan di samping taman.',
      },
      {
        questionJp: '晴れた日にビルのうしろに見えるものは何ですか。',
        questionId: 'Apa yang terlihat di belakang gedung-gedung pada hari yang cerah?',
        options: [
          '大きい公園の木',
          '黄色い電車と駅',
          '白くてきれいな山',
          '青い海と船',
        ],
        optionsId: [
          'Pohon di taman besar',
          'Kereta kuning dan stasiun',
          'Gunung putih yang indah',
          'Laut biru dan kapal',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga disebutkan "晴れた日には、ビルのうしろに白くてきれいな山も見ることができます" (Pada hari yang cerah, di belakang gedung-gedung saya juga bisa melihat gunung putih yang indah).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Membeli Sepatu dan Baju di Mal',
    titleJp: 'ショッピングモールでの買い物',
    paragraphs: [
      {
        jp: '先週の土曜日、私は友だちのユキさんと駅前のショッピングモールへ行きました。もうすぐ秋になりますから、新しいくつとシャツがほしかったのです。モールはとても広くて、一かいから五かいまでたくさんのお店があります。土曜日は人が多いですから、私たちは午前十時の開店のすぐあとに入りました。まず、二かいのくつ屋へ行きました。',
        id: 'Sabtu minggu lalu, saya pergi ke pusat perbelanjaan di depan stasiun bersama teman saya, Yuki. Karena sebentar lagi musim gugur, saya menginginkan sepatu dan kemeja baru. Mal itu sangat luas, dengan banyak toko dari lantai satu sampai lantai lima. Karena hari Sabtu ramai orang, kami masuk tepat setelah buka pada pukul sepuluh pagi. Pertama, kami pergi ke toko sepatu di lantai dua.',
      },
      {
        jp: 'くつ屋には、スニーカーやかわぐつがたくさんならんでいました。私は歩くのが好きですから、軽くて歩きやすいスニーカーをさがしました。赤いスニーカーと白いスニーカーをはいてみました。赤いのは少しきつかったですが、白いのは足にぴったり合いました。ねだんは六千五百円で、デザインもシンプルでしたから、白いスニーカーを買いました。',
        id: 'Di toko sepatu, banyak sepatu kets dan sepatu kulit yang dipajang berjejer. Karena saya suka berjalan kaki, saya mencari sepatu kets yang ringan dan nyaman untuk berjalan. Saya mencoba memakai sepatu kets merah dan sepatu kets putih. Yang merah sedikit sempit, tetapi yang putih pas sekali di kaki. Harganya 6.500 yen dan desainnya juga simpel, sehingga saya membeli sepatu kets putih itu.',
      },
      {
        jp: 'つぎに、三かいのようふく屋へ行きました。そこで、うすい茶色のながそでシャツを見つけました。かがみの前で合わせてみると、さっき買った白いくつによく合いました。ユキさんも「とてもにあうよ」と言ってくれました。シャツは三千二百円でしたから、いっしょに買って、楽しく家へ帰りました。',
        id: 'Selanjutnya, kami pergi ke toko pakaian di lantai tiga. Di sana, saya menemukan kemeja lengan panjang berwarna cokelat muda. Ketika saya mencocokkannya di depan cermin, kemeja itu sangat cocok dengan sepatu putih yang baru saja dibeli. Yuki juga berkata, "Cocok sekali denganmu." Karena harga kemejanya 3.200 yen, saya ikut membelinya lalu pulang ke rumah dengan gembira.',
      },
    ],
    questions: [
      {
        questionJp: '二人はどうして午前十時のすぐあとにモールへ入りましたか。',
        questionId: 'Mengapa mereka berdua masuk ke mal tepat setelah pukul 10 pagi?',
        options: [
          '午後から雨がふるから',
          'ユキさんが昼に帰るから',
          '朝だけねだんが安いから',
          '土曜日は人が多いから',
        ],
        optionsId: [
          'Karena siang akan turun hujan',
          'Karena Yuki akan pulang siang hari',
          'Karena harganya murah hanya pada pagi hari',
          'Karena hari Sabtu banyak orang',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama disebutkan "土曜日は人が多いですから、私たちは午前十時の開店のすぐあとに入りました" (Karena hari Sabtu ramai orang, kami masuk tepat setelah buka pada pukul sepuluh pagi).',
      },
      {
        questionJp: '「私」はどうして赤いスニーカーを買いませんでしたか。',
        questionId: 'Mengapa "saya" tidak membeli sepatu kets warna merah?',
        options: [
          '少しきつかったから',
          'ねだんが高かったから',
          '色が好きじゃなかったから',
          '重くて歩きにくかったから',
        ],
        optionsId: [
          'Karena sedikit sempit',
          'Karena harganya mahal',
          'Karena tidak suka warnanya',
          'Karena berat dan sulit dipakai berjalan',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan "赤いのは少しきつかったですが、白いのは足にぴったり合いました" (Yang merah sedikit sempit, tetapi yang putih pas sekali di kaki).',
      },
      {
        questionJp: '「私」は全部でいくらつかいましたか。',
        questionId: 'Berapa total uang yang dikeluarkan "saya"?',
        options: [
          '六千五百円',
          '九千五百円',
          '九千七百円',
          '一万円',
        ],
        optionsId: [
          '6.500 yen',
          '9.500 yen',
          '9.700 yen',
          '10.000 yen',
        ],
        answerIdx: 2,
        exp: 'Sepatu kets putih harganya 6.500 yen (paragraf 2) dan kemeja lengan panjang cokelat muda harganya 3.200 yen (paragraf 3). Totalnya 6.500 + 3.200 = 9.700 yen (九千七百円).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Memilih Hadiah Ulang Tahun Ibu',
    titleJp: '母のたんじょうびプレゼント',
    paragraphs: [
      {
        jp: 'らいしゅうの日曜日は母の五十さいのたんじょうびです。私は弟とそうだんして、二人でプレゼントを買うことにしました。母はいつも料理やそうじをがんばってくれます。ですから、毎日使えるすてきな物をあげたいと思いました。学校が終わってから、二人でデパートへさがしに行きました。',
        id: 'Hari Minggu minggu depan adalah ulang tahun ibu yang ke-50. Saya berdiskusi dengan adik laki-laki saya, dan kami memutuskan membeli hadiah berdua. Ibu selalu bekerja keras memasak dan membersihkan rumah. Oleh karena itu, kami ingin memberikan barang bagus yang bisa dipakai setiap hari. Setelah pulang sekolah, kami berdua pergi mencarinya ke department store.',
      },
      {
        jp: 'はじめに、きれいな花たばやケーキを見ました。でも、弟が「花はすぐかれてしまうよ」と言いました。つぎに、一かいのハンカチとスカーフの売り場へ行きました。そこには、あわいピンク色のシルクのスカーフがありました。母はピンク色が好きですし、もうすぐ寒くなりますから、とてもいいと思いました。',
        id: 'Pertama-tama, kami melihat buket bunga dan kue yang cantik. Namun, adik laki-laki berkata, "Bunga nanti cepat layu." Berikutnya, kami pergi ke bagian saputangan dan syal di lantai satu. Di sana ada syal sutra berwarna merah muda lembut. Ibu menyukai warna merah muda, dan sebentar lagi cuaca akan menjadi dingin, jadi menurut kami itu sangat bagus.',
      },
      {
        jp: 'スカーフのねだんは四千円で、二人で二千円ずつはらいました。お店の人がきれいな白い箱に入れて、赤いリボンをかけてくれました。そのあと、本屋で小さいメッセージカードも一枚買いました。帰ってから、二人で「いつもありがとう」とカードに書きました。日曜日に母のよろこぶ顔を見るのが、今からとても楽しみです。',
        id: 'Harga syal itu 4.000 yen, dan kami berdua membayar masing-masing 2.000 yen. Pegawai toko memasukkannya ke dalam kotak putih yang cantik dan memasangkan pita merah. Setelah itu, kami juga membeli selembar kartu ucapan kecil di toko buku. Setelah pulang, kami berdua menulis "Terima kasih selalu" di kartu itu. Sejak sekarang, saya sangat menantikan melihat wajah gembira ibu pada hari Minggu nanti.',
      },
    ],
    questions: [
      {
        questionJp: '二人はどうして花たばを買いませんでしたか。',
        questionId: 'Mengapa mereka berdua tidak membeli buket bunga?',
        options: [
          '母が花を好きじゃないから',
          '花はすぐかれてしまうから',
          'ねだんが高すぎたから',
          'デパートに花がなかったから',
        ],
        optionsId: [
          'Karena ibu tidak menyukai bunga',
          'Karena bunga akan cepat layu',
          'Karena harganya terlalu mahal',
          'Karena tidak ada bunga di department store',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan "でも、弟が「花はすぐかれてしまうよ」と言いました" (Namun, adik laki-laki berkata, "Bunga nanti cepat layu").',
      },
      {
        questionJp: '二人は母にどんなプレゼントを買いましたか。',
        questionId: 'Hadiah seperti apa yang mereka beli untuk ibu?',
        options: [
          '赤いリボンのついたハンカチ',
          '白い箱に入ったケーキ',
          'あわいピンク色のハンカチ',
          'あわいピンク色のスカーフ',
        ],
        optionsId: [
          'Saputangan berpita merah',
          'Kue di dalam kotak putih',
          'Saputangan berwarna merah muda lembut',
          'Syal berwarna merah muda lembut',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua dan ketiga dijelaskan mereka membeli syal sutra berwarna merah muda lembut ("あわいピンク色のシルクのスカーフ") seharga 4.000 yen.',
      },
      {
        questionJp: '弟はスカーフのためにいくら出しましたか。',
        questionId: 'Berapa uang yang dikeluarkan adik laki-laki untuk syal tersebut?',
        options: [
          '二千円',
          '四千円',
          '千円',
          '三千円',
        ],
        optionsId: [
          '2.000 yen',
          '4.000 yen',
          '1.000 yen',
          '3.000 yen',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga disebutkan "スカーフのねだんは四千円で、二人で二千円ずつはらいました" (Harga syal itu 4.000 yen, dan kami berdua membayar masing-masing 2.000 yen).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Membandingkan Tas di Dua Toko',
    titleJp: '二つの店のかばん',
    paragraphs: [
      {
        jp: '私は来月からアルバイトを始めるので、新しいかばんが必要になりました。お弁当箱と水とうが入る、ちょうどいい大きさのかばんをさがしています。きのうの午後、駅の近くにある二つのかばん屋を見に行きました。一つめは駅ビルの「さくら屋」で、二つめは商店街の「みどり屋」です。どちらもよく知っているお店です。',
        id: 'Karena mulai bulan depan saya akan bekerja paruh waktu, saya membutuhkan tas baru. Saya sedang mencari tas berukuran pas yang bisa memuat kotak bekal dan botol minum. Kemarin siang, saya pergi melihat-lihat ke dua toko tas di dekat stasiun. Yang pertama adalah "Sakura-ya" di gedung stasiun, dan yang kedua adalah "Midori-ya" di jalan perbelanjaan. Keduanya adalah toko yang sudah saya kenal baik.',
      },
      {
        jp: 'はじめに「さくら屋」で黒いショルダーバッグを見ました。デザインがとてもおしゃれで、ポケットも四つあってべんりそうでした。ねだんは四千八百円でした。でも、少し重かったですし、色は黒しかありませんでした。私はもう一つのお店も見てから決めることにしました。',
        id: 'Pertama-tama, di "Sakura-ya" saya melihat tas selempang berwarna hitam. Desainnya sangat modis, dan ada empat saku sehingga tampak praktis. Harganya 4.800 yen. Namun, tas itu sedikit berat, dan warnanya hanya ada hitam. Saya memutuskan untuk melihat toko yang satunya lagi sebelum memilih.',
      },
      {
        jp: 'つぎに行った「みどり屋」では、こん色とベージュと緑の三色のかばんがありました。ポケットは二つだけですが、とても軽くてじょうぶな布でできていました。ねだんも三千五百円で、「さくら屋」より千三百円も安かったです。私はよごれが目立たないこん色のかばんを選びました。二つのお店をくらべて本当によかったです。',
        id: 'Di "Midori-ya" yang saya kunjungi berikutnya, ada tas dengan tiga warna: biru dongker, krem, dan hijau. Sakunya hanya dua, tetapi terbuat dari kain yang sangat ringan dan kuat. Harganya juga 3.500 yen, lebih murah 1.300 yen daripada di "Sakura-ya". Saya memilih tas berwarna biru dongker agar kotoran tidak mencolok. Benar-benar bagus karena saya membandingkan kedua toko.',
      },
    ],
    questions: [
      {
        questionJp: '「さくら屋」のかばんについて、正しいものはどれですか。',
        questionId: 'Manakah yang benar mengenai tas di "Sakura-ya"?',
        options: [
          '三色あって、とても軽いです。',
          'ねだんは三千五百円です。',
          'ポケットが四つありますが、少し重いです。',
          '布でできていて、色がこん色です。',
        ],
        optionsId: [
          'Ada tiga warna dan sangat ringan.',
          'Harganya 3.500 yen.',
          'Memiliki empat saku, tetapi sedikit berat.',
          'Terbuat dari kain dan berwarna biru dongker.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan tas di "Sakura-ya" memiliki empat saku ("ポケットも四つあって"), harganya 4.800 yen, hanya warna hitam, dan sedikit berat ("少し重かったです").',
      },
      {
        questionJp: '「私」はなぜこん色のかばんを選びましたか。',
        questionId: 'Mengapa "saya" memilih tas berwarna biru dongker?',
        options: [
          'ポケットが四つあるから',
          'よごれが目立たないから',
          'アルバイトの決まりだから',
          'こん色しか残っていなかったから',
        ],
        optionsId: [
          'Karena memiliki empat saku',
          'Karena kotoran tidak mencolok',
          'Karena aturan kerja paruh waktu',
          'Karena hanya warna biru dongker yang tersisa',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga disebutkan "私はよごれが目立たないこん色のかばんを選びました" (Saya memilih tas berwarna biru dongker agar kotoran tidak mencolok).',
      },
      {
        questionJp: '「みどり屋」のかばんは「さくら屋」のかばんよりどうですか。',
        questionId: 'Bagaimana tas di "Midori-ya" dibandingkan tas di "Sakura-ya"?',
        options: [
          '高くて、ポケットが多いです。',
          '重くて、色が少ないです。',
          '安くて、ポケットも多いです。',
          '安くて、とても軽いです。',
        ],
        optionsId: [
          'Lebih mahal dan sakunya lebih banyak.',
          'Lebih berat dan warnanya lebih sedikit.',
          'Lebih murah dan sakunya juga lebih banyak.',
          'Lebih murah dan sangat ringan.',
        ],
        answerIdx: 3,
        exp: 'Tas di "Midori-ya" lebih murah 1.300 yen (3.500 vs 4.800 yen) dan sangat ringan ("とても軽くて"), meskipun sakunya lebih sedikit (2 vs 4).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Pengumuman Diskon Akhir Pekan Toko Pakaian',
    titleJp: 'ようふく屋のしゅうまつセール',
    paragraphs: [
      {
        jp: 'みなみ駅前のようふく屋「ハッピー」からのお知らせです。今週の土曜日と日曜日の二日間、秋の大きなセールを行います。お店は朝十時から夜八時まで開いています。いつもより一時間早く開きますから、ぜひおこしください。お店の前に広いちゅうしゃじょうもあります。',
        id: 'Ini adalah pengumuman dari toko pakaian "Happy" di depan Stasiun Minami. Selama dua hari pada hari Sabtu dan Minggu minggu ini, kami akan mengadakan obral besar musim gugur. Toko buka dari pukul sepuluh pagi sampai pukul delapan malam. Karena buka satu jam lebih awal dari biasanya, silakan datang berkunjung. Di depan toko juga tersedia tempat parkir yang luas.',
      },
      {
        jp: 'セールのあいだ、店内のセーターとコートがぜんぶ三十パーセント安くなります。たとえば、五千円のセーターは三千五百円で買うことができます。Tシャツやハンカチは、二まい買うともう一まい無料になります。子ども用のジャケットも、二千円からたくさんよういしています。サイズや色もいろいろあります。',
        id: 'Selama masa obral, semua sweter dan mantel di dalam toko mendapat potongan harga tiga puluh persen. Misalnya, sweter seharga 5.000 yen bisa dibeli dengan harga 3.500 yen. Untuk kaus dan saputangan, jika membeli dua lembar, satu lembar lagi gratis. Jaket untuk anak-anak juga tersedia banyak mulai dari 2.000 yen. Ukuran dan warnanya pun bermacam-macam.',
      },
      {
        jp: 'さらに、五千円以上お買い上げのお客さまには、かわいいエコバッグを一つさしあげます。ただし、エコバッグは毎日せんちゃく百名さままでです。おしはらいは現金でもクレジットカードでもだいじょうぶです。セールで買った品物のこうかんはできますが、へんぴんはできません。みなさまのご来店をお待ちしております。',
        id: 'Lebih lanjut, bagi pelanggan yang berbelanja 5.000 yen atau lebih, kami akan menghadiahkan satu tas belanja ramah lingkungan yang lucu. Namun, tas belanja tersebut hanya untuk 100 orang pertama setiap harinya. Pembayaran bisa dilakukan dengan uang tunai maupun kartu kredit. Barang yang dibeli saat obral bisa ditukar, tetapi tidak bisa dikembalikan untuk refund. Kami menantikan kedatangan Anda sekalian.',
      },
    ],
    questions: [
      {
        questionJp: 'ようふく屋「ハッピー」は普段は何時に開きますか。',
        questionId: 'Biasanya toko pakaian "Happy" buka pukul berapa?',
        options: [
          '朝十一時',
          '朝十時',
          '朝九時',
          '昼の十二時',
        ],
        optionsId: [
          'Pukul 11 pagi',
          'Pukul 10 pagi',
          'Pukul 9 pagi',
          'Pukul 12 siang',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama disebutkan saat obral toko buka pukul 10 pagi ("朝十時から") dan itu satu jam lebih awal dari biasanya ("いつもより一時間早く開きます"). Jadi biasanya buka pukul 11 pagi.',
      },
      {
        questionJp: 'Tシャツを二まい買うと、どうなりますか。',
        questionId: 'Apa yang terjadi jika membeli dua helai kaus?',
        options: [
          '三十パーセント安くなる',
          'エコバッグがかならずもらえる',
          'もう一まい無料になる',
          '二千円で買うことができる',
        ],
        optionsId: [
          'Menjadi lebih murah 30 persen',
          'Pasti mendapatkan tas belanja',
          'Mendapat satu helai lagi secara gratis',
          'Bisa dibeli seharga 2.000 yen',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan "Tシャツやハンカチは、二まい買うともう一まい無料になります" (Untuk kaus dan saputangan, jika membeli dua lembar, satu lembar lagi gratis).',
      },
      {
        questionJp: 'このセールのルールについて、正しいものはどれですか。',
        questionId: 'Manakah yang benar mengenai aturan obral ini?',
        options: [
          'クレジットカードは使えません。',
          '買った品物のこうかんはできますが、へんぴんはできません。',
          '三千円以上買うと、エコバッグがもらえます。',
          'セールは金曜日から日曜日までの三日間です。',
        ],
        optionsId: [
          'Kartu kredit tidak bisa digunakan.',
          'Barang yang dibeli bisa ditukar, tetapi tidak bisa dikembalikan.',
          'Jika membeli 3.000 yen atau lebih, mendapat tas belanja.',
          'Obral berlangsung tiga hari dari Jumat sampai Minggu.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga disebutkan "セールで買った品物のこうかんはできますが、へんぴんはできません" (Barang yang dibeli saat obral bisa ditukar, tetapi tidak bisa dikembalikan).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Belanja Alat Tulis di Toko 100 Yen',
    titleJp: '百円ショップでぶんぼうぐを買う',
    paragraphs: [
      {
        jp: 'あしたから新しい学期が始まりますから、ぶんぼうぐが足りなくなりました。そこで、私は学校の帰りに駅の近くの百円ショップへ行きました。百円ショップには、安くてかわいい物がたくさんあります。ほとんどの商品が百円ですから、学生にとってとてもべんりです。ぶんぼうぐのコーナーはお店のいちばんおくにありました。',
        id: 'Karena semester baru dimulai besok, alat tulis saya sudah tidak cukup. Oleh karena itu, sepulang sekolah saya pergi ke toko serba 100 yen di dekat stasiun. Di toko 100 yen ada banyak barang yang murah dan lucu. Karena hampir semua barangnya seharga 100 yen, toko ini sangat praktis bagi pelajar. Bagian alat tulis berada di paling dalam toko.',
      },
      {
        jp: 'まず、Ｂ五のノートを三さつ選びました。表紙が青と緑と黄色のノートで、科目ごとに色を変えます。つぎに、黒と赤のボールペンが三本セットになったものを一つ買いました。よく消える白いけしごむも二つ、かごに入れました。それから、大切なプリントを入れるクリアファイルを一ふくろ見つけました。',
        id: 'Pertama, saya memilih tiga buku catatan ukuran B5. Sampulnya berwarna biru, hijau, dan kuning, dan saya akan membedakan warnanya untuk tiap mata pelajaran. Berikutnya, saya membeli satu paket berisi tiga pulpen hitam dan merah. Dua penghapus putih yang mudah menghapus juga saya masukkan ke keranjang. Setelah itu, saya menemukan satu bungkus map plastik bening untuk menyimpan lembar materi penting.',
      },
      {
        jp: 'レジの近くで、小さいふせんも見つけたので一つ買うことにしました。全部で八点買って、税金を入れて八百八十円でした。とても安くそろいましたから、とてもまんぞくしました。家へ帰ってから、新しいノートに名前と科目を書きました。きれいなぶんぼうぐを使うと、べんきょうがもっと楽しくなります。',
        id: 'Di dekat kasir saya juga melihat kertas tempel kecil, jadi saya memutuskan membeli satu. Totalnya saya membeli delapan barang, dan termasuk pajak harganya 880 yen. Karena semua terkumpul dengan sangat murah, saya sangat puas. Setelah pulang ke rumah, saya menulis nama dan mata pelajaran di buku catatan baru. Jika memakai alat tulis yang bagus, belajar menjadi lebih menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうして三つのちがう色のノートを選びましたか。',
        questionId: 'Mengapa "saya" memilih tiga buku catatan dengan warna berbeda?',
        options: [
          '友だちに一つずつあげるから',
          '同じ色が三さつなかったから',
          '表紙のデザインがぜんぶ同じだったから',
          '科目ごとに色を変えるから',
        ],
        optionsId: [
          'Karena akan diberikan satu per satu kepada teman',
          'Karena tidak ada tiga buku dengan warna yang sama',
          'Karena desain sampulnya semua sama',
          'Karena membedakan warna untuk tiap mata pelajaran',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua disebutkan "表紙が青と緑と黄色のノートで、科目ごとに色を変えます" (Sampulnya berwarna biru, hijau, dan kuning, dan saya membedakan warnanya untuk tiap mata pelajaran).',
      },
      {
        questionJp: 'レジの近くで見つけて買ったものは何ですか。',
        questionId: 'Apa barang yang ditemukan dan dibeli di dekat kasir?',
        options: [
          '小さいふせん',
          'クリアファイル',
          '白いけしごむ',
          'ボールペンのセット',
        ],
        optionsId: [
          'Kertas tempel kecil',
          'Map plastik bening',
          'Penghapus putih',
          'Paket pulpen',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga disebutkan "レジの近くで、小さいふせんも見つけたので一つ買うことにしました" (Di dekat kasir saya juga melihat kertas tempel kecil, jadi saya memutuskan membeli satu).',
      },
      {
        questionJp: '全部でいくら払いましたか。',
        questionId: 'Berapa total yang dibayar?',
        options: [
          '七百七十円',
          '八百円',
          '八百八十円',
          '九百九十円',
        ],
        optionsId: [
          '770 yen',
          '800 yen',
          '880 yen',
          '990 yen',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga disebutkan "全部で八点買って、税金を入れて八百八十円でした" (Totalnya saya membeli delapan barang, dan termasuk pajak harganya 880 yen).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Membeli Payung Baru Saat Hujan Mendadak',
    titleJp: 'きゅうな雨と新しいかさ',
    paragraphs: [
      {
        jp: 'きのうの朝、家を出るときは空がとても明るかったです。天気よほうでも「一日中晴れます」と言っていました。ですから、私はかさを持たずに会社へ行きました。ところが、夕方五時ごろ仕事を終わって外へ出ると、空が暗くなっていました。そして、駅まで歩く途中で急に強い雨がふり始めました。',
        id: 'Kemarin pagi, saat keluar rumah langitnya sangat cerah. Di prakiraan cuaca juga dikatakan "Akan cerah sepanjang hari". Oleh karena itu, saya pergi ke kantor tanpa membawa payung. Akan tetapi, sekitar pukul lima sore saat selesai bekerja dan keluar, langit sudah menjadi gelap. Lalu, di tengah jalan menuju stasiun tiba-tiba turun hujan deras.',
      },
      {
        jp: 'スーツやかばんがぬれてしまいますから、私はすぐ近くのコンビニへ走りました。コンビニの入り口のそばに、いろいろな種類のかさが売っていました。五百円のとうめいなビニールがさもたくさんありました。でも、ビニールがさは風に弱くて、すぐこわれやすいと思いました。そこで、少し高いですが、じょうぶな黒いおりたたみがさを選ぶことにしました。',
        id: 'Karena setelan jas dan tas bisa basah, saya berlari ke minimarket terdekat. Di dekat pintu masuk minimarket dijual berbagai jenis payung. Ada juga banyak payung plastik transparan seharga 500 yen. Namun, saya pikir payung plastik lemah terhadap angin dan mudah rusak. Jadi, meskipun sedikit lebih mahal, saya memutuskan memilih payung lipat hitam yang kuat.',
      },
      {
        jp: 'その黒いおりたたみがさは千二百円でしたが、開くととても大きかったです。風にも強くて、駅まで歩いてもぜんぜんぬれませんでした。電車に乗るとき、小さくたたんでかばんにしまえるので、とてもべんりでした。家へ着いてから、げんかんでよくかわかしました。これからは急な雨のときも安心ですから、毎日かばんに入れておこうと思います。',
        id: 'Payung lipat hitam itu harganya 1.200 yen, tetapi saat dibuka sangat lebar. Payung itu juga kuat menahan angin, sehingga berjalan sampai stasiun pun saya sama sekali tidak basah. Saat naik kereta, karena bisa dilipat kecil dan disimpan ke dalam tas, sangat praktis. Setelah tiba di rumah, saya mengeringkannya dengan baik di pintu masuk. Mulai sekarang saya tenang kalau hujan mendadak, jadi saya berniat selalu menyimpannya di dalam tas setiap hari.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうして朝かさを持って行きませんでしたか。',
        questionId: 'Mengapa "saya" tidak membawa payung pada pagi hari?',
        options: [
          'かさを駅に忘れてしまったから',
          '朝明るくて、天気よほうも晴れだったから',
          '会社に自分のかさが置いてあるから',
          'コンビニで新しいのを買うつもりだったから',
        ],
        optionsId: [
          'Karena payungnya tertinggal di stasiun',
          'Karena pagi cerah dan prakiraan cuaca juga cerah',
          'Karena ada payung miliknya yang disimpan di kantor',
          'Karena memang berniat membeli yang baru di minimarket',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama disebutkan pagi hari langit sangat cerah dan prakiraan cuaca mengatakan akan cerah seharian ("空がとても明るかったです。天気よほうでも「一日中晴れます」と言っていました"), sehingga tidak membawa payung.',
      },
      {
        questionJp: '「私」はどうしてビニールがさを買いませんでしたか。',
        questionId: 'Mengapa "saya" tidak membeli payung plastik transparan?',
        options: [
          'ぜんぶ売り切れていたから',
          '色が好きではなかったから',
          '風に弱くてこわれやすいと思ったから',
          'ねだんが高すぎたから',
        ],
        optionsId: [
          'Karena semuanya sudah habis terjual',
          'Karena tidak menyukai warnanya',
          'Karena berpikir lemah terhadap angin dan mudah rusak',
          'Karena harganya terlalu mahal',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan "でも、ビニールがさは風に弱くて、すぐこわれやすいと思いました" (Namun, saya pikir payung plastik lemah terhadap angin dan mudah rusak).',
      },
      {
        questionJp: '買ったおりたたみがさのよいところは何ですか。',
        questionId: 'Apa kelebihan payung lipat yang dibeli?',
        options: [
          '五百円でとても安いこと',
          'とうめいで前がよく見えること',
          'げんかんにそのまま置けること',
          '開くと大きくて、たたむとかばんに入ること',
        ],
        optionsId: [
          'Sangat murah seharga 500 yen',
          'Transparan sehingga depan terlihat jelas',
          'Bisa langsung diletakkan begitu saja di pintu masuk',
          'Saat dibuka lebar, dan saat dilipat bisa masuk ke dalam tas',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga dijelaskan payung itu saat dibuka sangat besar dan kuat menahan angin, serta saat naik kereta bisa dilipat kecil dan dimasukkan ke tas ("開くととても大きかったです...小さくたたんでかばんにしまえる").',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Oleh-Oleh Khas dari Perjalanan ke Kyoto',
    titleJp: '京都りょこうのおみやげ',
    paragraphs: [
      {
        jp: '先週の三連休に、私は家族といっしょに京都へりょこうに行きました。古いお寺やきれいなにわをたくさん見て、写真を百まい以上とりました。りょこうの最終日、新幹線に乗る前に京都駅でおみやげを買うことにしました。駅のおみやげ売り場は、おおぜいのりょこう客でにぎやかでした。私は会社のひとと友だちのためにおみやげを選びました。',
        id: 'Pada libur tiga hari berturut-turut minggu lalu, saya pergi berwisata ke Kyoto bersama keluarga. Kami melihat banyak kuil tua dan taman yang indah, serta mengambil lebih dari seratus foto. Pada hari terakhir perjalanan, sebelum naik Shinkansen, saya memutuskan membeli oleh-oleh di Stasiun Kyoto. Area penjualan oleh-oleh di stasiun sangat ramai oleh banyak wisatawan. Saya memilih oleh-oleh untuk rekan kantor dan teman.',
      },
      {
        jp: '会社のみなさんには、京都で有名なまっちゃのクッキーを買いました。大きい箱に二十四まい入っていて、一つずつふくろに入っていますから、みんなに分けやすいです。あまいものが苦手な部長には、京都のおいしいお茶の葉を小さいかん一つ買いました。また、仲のいい友だちのミナさんには、きれいな花のもようの手ぬぐいを選びました。ミナさんは和風のこものが大好きだからです。',
        id: 'Untuk semua orang di kantor, saya membeli kue kering matcha yang terkenal dari Kyoto. Di dalam kotak besar ada 24 keping yang masing-masing dibungkus plastik kecil, sehingga mudah dibagikan ke semua orang. Untuk kepala bagian yang tidak suka makanan manis, saya membeli satu kaleng kecil daun teh Kyoto yang enak. Selain itu, untuk teman dekat saya Mina, saya memilih handuk tenugui bermotif bunga cantik. Itu karena Mina sangat menyukai aksesori bergaya Jepang tradisional.',
      },
      {
        jp: '最後に、自分へのおみやげとして、かわいいうさぎのキーホルダーを買いました。そのキーホルダーは今、毎日使うかばんについています。月曜日に会社でおみやげをわたすと、みんな「おいしそうだね」と言ってよろこんでくれました。部長も「いい香りのお茶だね」と笑いました。すてきなおみやげを選ぶことができて、りょこうのよい思い出になりました。',
        id: 'Terakhir, sebagai oleh-oleh untuk diri sendiri, saya membeli gantungan kunci kelinci yang lucu. Gantungan kunci itu sekarang terpasang di tas yang saya pakai setiap hari. Saat saya menyerahkan oleh-oleh di kantor pada hari Senin, semua orang bergembira sambil berkata, "Kelihatannya enak ya." Kepala bagian pun tersenyum berkata, "Teh yang harum sekali ya." Karena bisa memilih oleh-oleh yang bagus, ini menjadi kenangan perjalanan yang indah.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどこでおみやげを買いましたか。',
        questionId: 'Di mana "saya" membeli oleh-oleh?',
        options: [
          '京都駅',
          '古いお寺の前',
          'ホテルのロビー',
          '新幹線の車内',
        ],
        optionsId: [
          'Stasiun Kyoto',
          'Di depan kuil tua',
          'Di lobi hotel',
          'Di dalam kereta Shinkansen',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama disebutkan "新幹線に乗る前に京都駅でおみやげを買うことにしました" (Sebelum naik Shinkansen, saya memutuskan membeli oleh-oleh di Stasiun Kyoto).',
      },
      {
        questionJp: '部長にはどうしてクッキーではなくお茶の葉を買いましたか。',
        questionId: 'Mengapa untuk kepala bagian dibelikan daun teh, bukan kue kering?',
        options: [
          'クッキーが二十四まいしかなかったから',
          'お茶の葉のほうが安かったから',
          '部長は和風のこものが好きだから',
          '部長はあまいものが苦手だから',
        ],
        optionsId: [
          'Karena kue kering hanya berisi 24 keping',
          'Karena daun teh lebih murah',
          'Karena kepala bagian menyukai aksesori gaya Jepang',
          'Karena kepala bagian tidak suka makanan manis',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua disebutkan "あまいものが苦手な部長には、京都のおいしいお茶の葉を小さいかん一つ買いました" (Untuk kepala bagian yang tidak suka makanan manis, saya membeli satu kaleng kecil daun teh Kyoto yang enak).',
      },
      {
        questionJp: 'ミナさんにあげたおみやげは何ですか。',
        questionId: 'Apa oleh-oleh yang diberikan kepada Mina?',
        options: [
          'うさぎのキーホルダー',
          '花のもようの手ぬぐい',
          'まっちゃのクッキー',
          '小さいかんのお茶',
        ],
        optionsId: [
          'Gantungan kunci kelinci',
          'Handuk tenugui bermotif bunga',
          'Kue kering matcha',
          'Teh kaleng kecil',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan "仲のいい友だちのミナさんには、きれいな花のもようの手ぬぐいを選びました" (Untuk teman dekat saya Mina, saya memilih handuk tenugui bermotif bunga cantik).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Menukar Ukuran Baju di Toko',
    titleJp: 'シャツのサイズこうかん',
    paragraphs: [
      {
        jp: 'きのう、私はデパートの四かいで白いポロシャツを買いました。そのときは急いでいたので、試着をしないでＭサイズを選びました。ふだんはＭサイズを着ていますから、だいじょうぶだと思ったのです。ところが、家へ帰ってから着てみると、かたのあたりが少しせまかったです。たけも思っていたより短くて、うごきにくかったです。',
        id: 'Kemarin, saya membeli kaus polo berwarna putih di lantai empat department store. Karena saat itu sedang terburu-buru, saya memilih ukuran M tanpa mencobanya terlebih dahulu. Biasanya saya memakai ukuran M, jadi saya pikir pasti aman. Akan tetapi, setelah pulang ke rumah dan mencobanya, bagian bahunya terasa sedikit sempit. Panjang bajunya juga lebih pendek daripada yang saya kira, sehingga sulit bergerak.',
      },
      {
        jp: '私はすぐレシートとねふだをかくにんしました。ねふだは切っていなくて、レシートもちゃんと残っていました。レシートの下には「七日以内ならサイズこうかんができます」と書いてありました。そこで、きょうの午前中、そのポロシャツをふくろに入れてデパートへもどりました。レジの店員さんに「サイズをＬに変えたいです」と話しました。',
        id: 'Saya segera memeriksa struk belanja dan label harga. Label harganya belum dipotong, dan struk belanjanya juga masih tersimpan baik. Di bagian bawah struk tertulis "Penukaran ukuran dapat dilakukan dalam tujuh hari". Maka, pagi ini saya memasukkan kaus polo itu ke dalam kantong dan kembali ke department store. Saya berbicara kepada pegawai kasir, "Saya ingin menukar ukurannya menjadi L."',
      },
      {
        jp: '店員さんはにこにこして「かしこまりました。まず試着してみてください」と言いました。私は試着室でＬサイズの白いポロシャツを着てみました。こんどはかたも楽で、大きさもちょうどよかったです。店員さんはていねいに新しいシャツをたたんでわたしてくれました。これからは、どんなに急いでいても、かならずお店で試着してから買おうと思います。',
        id: 'Pegawai toko tersenyum ramah dan berkata, "Baik, silakan dicoba dulu." Di ruang pas, saya mencoba memakai kaus polo putih ukuran L. Kali ini bagian bahunya juga nyaman, dan ukurannya pas sekali. Pegawai toko melipat baju baru itu dengan rapi lalu menyerahkannya kepada saya. Mulai sekarang, seberapa pun terburu-burunya, saya berniat selalu mencobanya di toko sebelum membeli.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうしてきのうお店で試着しませんでしたか。',
        questionId: 'Mengapa "saya" tidak mencoba baju di toko kemarin?',
        options: [
          '試着室がこんでいたから',
          '店員さんにだめと言われたから',
          '急いでいて、ふだんＭサイズを着ているから',
          '友だちへのプレゼントだったから',
        ],
        optionsId: [
          'Karena ruang pas sedang penuh',
          'Karena dilarang oleh pegawai toko',
          'Karena sedang terburu-buru dan biasanya memakai ukuran M',
          'Karena itu adalah hadiah untuk teman',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama disebutkan "そのときは急いでいたので、試着をしないでＭサイズを選びました。ふだんはＭサイズを着ていますから、だいじょうぶだと思ったのです" (Karena terburu-buru tidak mencoba, dan biasanya memakai ukuran M).',
      },
      {
        questionJp: 'サイズこうかんができるのは、買ってから何日以内ですか。',
        questionId: 'Dalam berapa hari sejak pembelian penukaran ukuran dapat dilakukan?',
        options: [
          '七日以内',
          '三日以内',
          '十日以内',
          '三十日以内',
        ],
        optionsId: [
          'Dalam 7 hari',
          'Dalam 3 hari',
          'Dalam 10 hari',
          'Dalam 30 hari',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan "レシートの下には「七日以内ならサイズこうかんができます」と書いてありました" (Di bagian bawah struk tertulis "Penukaran ukuran dapat dilakukan dalam tujuh hari").',
      },
      {
        questionJp: '「私」はこの経験から何を決めましたか。',
        questionId: 'Apa yang diputuskan "saya" dari pengalaman ini?',
        options: [
          'もうデパートでシャツを買わないこと',
          'これからはいつもＬサイズだけ買うこと',
          'レシートをもらわずに帰ること',
          '急いでいてもお店で試着してから買うこと',
        ],
        optionsId: [
          'Tidak lagi membeli kemeja di department store',
          'Mulai sekarang selalu hanya membeli ukuran L',
          'Pulang tanpa mengambil struk belanja',
          'Selalu mencoba di toko sebelum membeli meskipun sedang terburu-buru',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga disebutkan "これからは、どんなに急いでいても、かならずお店で試着してから買おうと思います" (Mulai sekarang, seberapa pun terburu-burunya, saya berniat selalu mencobanya di toko sebelum membeli).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Menghitung Struk Belanja di Minimarket',
    titleJp: 'コンビニのレシート',
    paragraphs: [
      {
        jp: 'きょうのお昼、私は会社の近くのコンビニで昼ごはんと日用品を買いました。私は毎月のかけいぼをつけていますから、いつもかならずレシートをもらいます。席にもどってから、レシートを見ながらノートにねだんを書きました。きょう買ったものは、食べものと飲みものが三つと、日用品が二つです。一つずつじゅんばんにたしかめました。',
        id: 'Siang ini, saya membeli makan siang dan barang kebutuhan sehari-hari di minimarket dekat kantor. Karena saya mencatat buku pengeluaran setiap bulan, saya selalu meminta struk belanja. Setelah kembali ke tempat duduk, saya menulis harganya di buku catatan sambil melihat struk. Barang yang saya beli hari ini adalah tiga makanan dan minuman serta dua barang kebutuhan sehari-hari. Saya memeriksanya satu per satu secara berurutan.',
      },
      {
        jp: 'まず、さけのおにぎりが百五十円、ツナのおにぎりが百四十円でした。それから、つめたい緑茶のペットボトルが百三十円でした。食べものと飲みものだけで、四百二十円になりました。つぎに、日用品はポケットティッシュが一パック百十円で、青いボールペンが一本百二十円でした。日用品は合わせて二百三十円でした。',
        id: 'Pertama, onigiri salmon harganya 150 yen, dan onigiri tuna harganya 140 yen. Lalu, botol plastik teh hijau dingin harganya 130 yen. Untuk makanan dan minuman saja totalnya menjadi 420 yen. Berikutnya, untuk kebutuhan sehari-hari, satu pak tisu saku harganya 110 yen, dan satu buah pulpen biru harganya 120 yen. Total barang kebutuhan sehari-hari adalah 230 yen.',
      },
      {
        jp: 'また、私はマイバッグを持っていましたから、レジぶくろは買いませんでした。ですから、全部の合計は六百五十円でした。私はレジで千円さつを一まい出しました。店員さんから三百五十円のおつりをもらいました。むだなものを買わないように、これからも毎日レシートをかくにんしようと思います。',
        id: 'Selain itu, karena saya membawa tas belanja sendiri, saya tidak membeli kantong plastik kasir. Oleh karena itu, total keseluruhannya adalah 650 yen. Di kasir saya menyerahkan selembar uang kertas 1.000 yen. Saya menerima uang kembalian sebesar 350 yen dari pegawai toko. Agar tidak membeli barang yang sia-sia, mulai sekarang pun saya berniat memeriksa struk setiap hari.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうしていつもレシートをもらいますか。',
        questionId: 'Mengapa "saya" selalu meminta struk belanja?',
        options: [
          '会社でお金をもらうから',
          '毎月のかけいぼをつけているから',
          '友だちといっしょにはらうから',
          'サイズをこうかんするため',
        ],
        optionsId: [
          'Karena akan mendapat penggantian uang dari kantor',
          'Karena mencatat buku pengeluaran setiap bulan',
          'Karena membayar bersama teman',
          'Untuk menukar ukuran barang',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama disebutkan "私は毎月のかけいぼをつけていますから、いつもかならずレシートをもらいます" (Karena saya mencatat buku pengeluaran setiap bulan, saya selalu meminta struk belanja).',
      },
      {
        questionJp: '「私」はレジぶくろを買いましたか。',
        questionId: 'Apakah "saya" membeli kantong plastik kasir?',
        options: [
          'はい、十円で買いました。',
          'はい、大きいふくろを二まい買いました。',
          'いいえ、ポケットに入れたから買いませんでした。',
          'いいえ、マイバッグを持っていたから買いませんでした。',
        ],
        optionsId: [
          'Ya, membeli seharga 10 yen.',
          'Ya, membeli dua kantong besar.',
          'Tidak, tidak membeli karena dimasukkan ke saku.',
          'Tidak, tidak membeli karena membawa tas belanja sendiri.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga disebutkan "また、私はマイバッグを持っていましたから、レジぶくろは買いませんでした" (Selain itu, karena saya membawa tas belanja sendiri, saya tidak membeli kantong plastik kasir).',
      },
      {
        questionJp: 'おつりはいくらでしたか。',
        questionId: 'Berapa uang kembaliannya?',
        options: [
          '四百二十円',
          '二百三十円',
          '三百五十円',
          '六百五十円',
        ],
        optionsId: [
          '420 yen',
          '230 yen',
          '350 yen',
          '650 yen',
        ],
        answerIdx: 2,
        exp: 'Total belanjaan 420 + 230 = 650 yen, dibayar dengan 1.000 yen, sehingga kembaliannya 350 yen ("店員さんから三百五十円のおつりをもらいました").',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Menabung Uang Saku untuk Membeli Sepeda',
    titleJp: '自転車を買うためのちょきん',
    paragraphs: [
      {
        jp: '私の家は駅から少し遠くて、毎日二十分ぐらい歩いて学校へ通っています。ですから、ずっと前から自分の自転車がほしいと思っていました。去年の秋に駅前の自転車屋で、かっこいい赤い自転車を見つけました。ねだんは二万四千円でした。私は両親にたよらないで、自分のお小づかいをためて買うことにしました。',
        id: 'Rumah saya agak jauh dari stasiun, dan setiap hari saya berjalan kaki sekitar dua puluh menit untuk pergi ke sekolah. Oleh karena itu, sejak lama saya ingin memiliki sepeda sendiri. Pada musim gugur tahun lalu, di toko sepeda depan stasiun saya melihat sebuah sepeda merah yang keren. Harganya 24.000 yen. Saya memutuskan untuk menabung uang saku sendiri dan membelinya tanpa bergantung pada orang tua.',
      },
      {
        jp: '私は毎月、両親から五千円のお小づかいをもらいます。そのうち、毎月かならず三千円を青いちょきんばこに入れることにしました。今までよく買っていたジュースやおかしを少しがまんしました。また、家のおてつだいや犬のさんぽをして、ときどき五百円をもらうこともありました。少しずつお金がたまっていくのが、とても楽しかったです。',
        id: 'Setiap bulan, saya menerima uang saku sebesar 5.000 yen dari orang tua. Dari jumlah itu, saya memutuskan untuk selalu memasukkan 3.000 yen setiap bulan ke dalam celengan biru. Saya sedikit menahan diri untuk tidak membeli jus dan camilan yang biasanya sering saya beli. Selain itu, kadang-kadang saya juga membantu pekerjaan rumah atau mengajak anjing jalan-jalan sehingga mendapat 500 yen. Melihat uang terkumpul sedikit demi sedikit terasa sangat menyenangkan.',
      },
      {
        jp: 'そして、七か月たった先週の日曜日、ちょきんばこを開けて数えました。中にはちょうど二万四千五百円入っていました！その日の午後、父といっしょに自転車屋へ行って、ゆめの赤い自転車を買いました。あしたからこの自転車に乗れば、駅まで七分で着きます。自分でためたお金で買いましたから、ずっと大切に乗ろうと思います。',
        id: 'Lalu, pada hari Minggu minggu lalu setelah tujuh bulan berlalu, saya membuka celengan dan menghitungnya. Di dalamnya ada tepat 24.500 yen! Siang hari itu, saya pergi ke toko sepeda bersama ayah dan membeli sepeda merah impian saya. Mulai besok, jika naik sepeda ini, saya bisa sampai di stasiun dalam tujuh menit. Karena dibeli dengan uang yang saya tabung sendiri, saya berniat mengendarainya dengan penuh perawatan selamanya.',
      },
    ],
    questions: [
      {
        questionJp: '「私」は毎月いくらちょきんばこに入れましたか。',
        questionId: 'Berapa uang yang dimasukkan "saya" ke celengan setiap bulan?',
        options: [
          '三千円',
          '五千円',
          '五百円',
          '二千円',
        ],
        optionsId: [
          '3.000 yen',
          '5.000 yen',
          '500 yen',
          '2.000 yen',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan dari uang saku 5.000 yen per bulan, tokoh selalu menabung 3.000 yen ("そのうち、毎月かならず三千円を青いちょきんばこに入れることにしました").',
      },
      {
        questionJp: '自転車を買うために、何か月ちょきんしましたか。',
        questionId: 'Berapa bulan "saya" menabung untuk membeli sepeda?',
        options: [
          '五か月',
          '六か月',
          '七か月',
          '八か月',
        ],
        optionsId: [
          '5 bulan',
          '6 bulan',
          '7 bulan',
          '8 bulan',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga disebutkan "そして、七か月たった先週の日曜日、ちょきんばこを開けて数えました" (Lalu, pada hari Minggu minggu lalu setelah tujuh bulan berlalu, saya membuka celengan dan menghitungnya).',
      },
      {
        questionJp: '赤い自転車を買ったあと、ちょきんばこのお金はいくら残りましたか。',
        questionId: 'Setelah membeli sepeda merah, berapa sisa uang dari celengan?',
        options: [
          '千円',
          '五百円',
          'ゼロ円',
          '三千円',
        ],
        optionsId: [
          '1.000 yen',
          '500 yen',
          '0 yen',
          '3.000 yen',
        ],
        answerIdx: 1,
        exp: 'Di dalam celengan ada 24.500 yen (paragraf 3) dan harga sepeda merah adalah 24.000 yen (paragraf 1). Jadi sisanya 24.500 - 24.000 = 500 yen (五百円).',
      },
    ],
    level: 'hard',
  },
];
