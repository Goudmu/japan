import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_NATURE_PART4: QuizReadingRaw[] = [
  // =========================================================================
  // 1. Berjalan-jalan di Kebun Raya Bersama Ibu
  // =========================================================================
  {
    title: 'Berjalan-jalan di Kebun Raya Bersama Ibu',
    titleJp: '母と行った植物園',
    paragraphs: [
      {
        jp: 'きのうの日曜日、わたしは母といっしょに町の植物園へ行きました。朝からよく晴れていて、風もすずしかったから、歩くのにちょうどよかったです。わたしたちはバスに二十分乗ってから、植物園の入口に着きました。入口の近くには、赤い花や黄色い花がたくさんさいていました。母は花が大好きなので、すぐ写真をとりはじめました。',
        id: 'Hari Minggu kemarin, saya pergi ke kebun raya kota bersama ibu. Karena sejak pagi cuaca sangat cerah dan anginnya juga sejuk, cuacanya pas sekali untuk berjalan kaki. Setelah naik bus selama dua puluh menit, kami tiba di pintu masuk kebun raya. Di dekat pintu masuk, banyak bunga merah dan bunga kuning yang sedang mekar. Karena ibu sangat menyukai bunga, ibu langsung mulai mengambil foto.',
      },
      {
        jp: '植物園の中には、とても大きいガラスの建物があります。その建物の中は外よりあたたかくて、南国のめずらしい木や花が育っています。わたしのせより高い木があって、大きい緑の葉っぱがたくさんついていました。小さい池もあって、きれいな赤い魚がゆっくりおよいでいました。わたしはその静かな場所がとても気に入りました。',
        id: 'Di dalam kebun raya terdapat bangunan kaca yang sangat besar. Bagian dalam bangunan itu lebih hangat daripada di luar, dan pohon serta bunga langka dari daerah tropis tumbuh di sana. Ada pohon yang lebih tinggi daripada tinggi badan saya, dengan banyak daun hijau yang besar. Ada juga kolam kecil, dan ikan merah yang cantik sedang berenang perlahan. Saya sangat menyukai tempat yang tenang itu.',
      },
      {
        jp: '一時間くらい見てから、わたしたちは外のベンチで休みました。売店でつめたいりんごジュースを買って飲みました。帰るまえに、母は小さい花の鉢植えを一つ買いました。家のまどの近くに置いて、毎日水をあげたいと言っていました。次は秋にもみじを見にまた来ましょうと、母と約束しました。',
        id: 'Setelah melihat-lihat sekitar satu jam, kami beristirahat di bangku di luar. Kami membeli dan minum jus apel dingin di kios. Sebelum pulang, ibu membeli satu pot kecil bunga. Ibu berkata ingin meletakkannya di dekat jendela rumah dan menyiramnya setiap hari. Saya dan ibu berjanji untuk datang lagi lain kali di musim gugur guna melihat daun momiji.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしたちはどうやって植物園へ行きましたか。',
        questionId: 'Dengan cara apa kami pergi ke kebun raya?',
        options: [
          '歩いて二十分かかりました',
          'バスに二十分乗って行きました',
          '電車に十分乗って行きました',
          '父の車で行きました',
        ],
        optionsId: [
          'Berjalan kaki selama dua puluh menit',
          'Pergi dengan naik bus selama dua puluh menit',
          'Pergi dengan naik kereta selama sepuluh menit',
          'Pergi dengan mobil ayah',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「わたしたちはバスに二十分乗ってから、植物園の入口に着きました。」 (Setelah naik bus selama dua puluh menit, kami tiba di pintu masuk kebun raya).',
      },
      {
        questionJp: '大きいガラスの建物の中はどうでしたか。',
        questionId: 'Bagaimana keadaan di dalam bangunan kaca yang besar itu?',
        options: [
          '外より寒くて、雪の花がありました',
          '暗くて、鳥がたくさんいました',
          '外よりあたたかくて、南国の木や花がありました',
          'とても広くて、大きい動物がいました',
        ],
        optionsId: [
          'Lebih dingin dari luar dan ada bunga salju',
          'Gelap dan ada banyak burung',
          'Lebih hangat dari luar dan ada pohon serta bunga daerah tropis',
          'Sangat luas dan ada hewan-hewan besar',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan 「その建物の中は外よりあたたかくて、南国のめずらしい木や花が育っています。」 (Bagian dalam bangunan itu lebih hangat daripada di luar, dan pohon serta bunga langka dari daerah tropis tumbuh di sana).',
      },
      {
        questionJp: '母は帰るまえに何を買いましたか。',
        questionId: 'Apa yang dibeli ibu sebelum pulang?',
        options: [
          '小さい花の鉢植え',
          '大きい木の本',
          'きれいな赤い魚',
          'あたたかいお茶',
        ],
        optionsId: [
          'Pot kecil bunga',
          'Buku tentang pohon besar',
          'Ikan merah yang cantik',
          'Teh hangat',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「帰るまえに、母は小さい花の鉢植えを一つ買いました。」 (Sebelum pulang, ibu membeli satu pot kecil bunga).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 2. Melihat Kunang-kunang di Sungai Desa
  // =========================================================================
  {
    title: 'Melihat Kunang-kunang di Sungai Desa',
    titleJp: '村の川とほたる',
    paragraphs: [
      {
        jp: '七月の休みに、わたしは兄といっしょにおじさんの村へ遊びに行きました。おじさんの家は山のそばにあって、近くにきれいな川が流れています。村の空気は町よりずっとすずしくて、気もちがいいです。昼は川に入って、つめたい水で足をひやしました。小さい石の下に、かわいいかにを二匹見つけました。',
        id: 'Pada hari libur bulan Juli, saya pergi bermain ke desa paman bersama kakak laki-laki. Rumah paman berada di dekat gunung, dan di dekatnya mengalir sungai yang bersih. Udara desa jauh lebih sejuk daripada di kota sehingga terasa nyaman. Pada siang hari kami masuk ke sungai dan mendinginkan kaki dengan air yang dingin. Di bawah batu kecil, kami menemukan dua ekor kepiting yang lucu.',
      },
      {
        jp: '夜ごはんを食べてから、おじさんが「川のそばへほたるを見に行きましょう。」と言いました。わたしたちは午後八時ごろに家を出て、暗い道を歩きました。村の夜は電気が少ないから、空の星がとてもよく見えました。川の近くに着くと、草の間で黄色い小さい光がたくさんうごいていました。それがほたるだと聞いて、わたしはとてもおどろきました。',
        id: 'Setelah makan malam, paman berkata, "Ayo kita pergi ke tepi sungai untuk melihat kunang-kunang." Kami keluar rumah sekitar pukul delapan malam dan berjalan di jalan yang gelap. Karena lampu di malam hari di desa sedikit, bintang-bintang di langit terlihat sangat jelas. Ketika tiba di dekat sungai, banyak cahaya kuning kecil bergerak-gerak di antara rerumputan. Mendengar bahwa itu adalah kunang-kunang, saya sangat terkejut.',
      },
      {
        jp: 'ほたるは水がきれいな川にしかすめないそうです。わたしはほたるを見るのが初めてだったから、ずっと見ていたかったです。兄も「町の公園では見られないね。」と言って喜んでいました。わたしたちは三十分くらい川ぞいに立って、静かに光を見ていました。来年の夏も、またおじさんの村へ来たいと思います。',
        id: 'Katanya, kunang-kunang hanya bisa hidup di sungai yang airnya bersih. Karena ini pertama kalinya saya melihat kunang-kunang, saya ingin terus melihatnya. Kakak juga tampak senang sambil berkata, "Ini tidak bisa dilihat di taman kota, ya." Kami berdiri di tepi sungai sekitar tiga puluh menit dan memandangi cahaya itu dengan tenang. Musim panas tahun depan pun, saya ingin datang lagi ke desa paman.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしたちは昼に川で何を見つけましたか。',
        questionId: 'Apa yang kami temukan di sungai pada siang hari?',
        options: [
          '大きい白い鳥',
          'かわいいかにを二匹',
          '長いみどりのへび',
          '黄色い小さい魚',
        ],
        optionsId: [
          'Burung putih besar',
          'Dua ekor kepiting lucu',
          'Ular hijau panjang',
          'Ikan kecil berwarna kuning',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「小さい石の下に、かわいいかにを二匹見つけました。」 (Di bawah batu kecil, kami menemukan dua ekor kepiting yang lucu).',
      },
      {
        questionJp: 'どうして村の夜は星がよく見えましたか。',
        questionId: 'Mengapa pada malam hari di desa bintang terlihat sangat jelas?',
        options: [
          '山がとても低いからです',
          '川の水がつめたいからです',
          '村の夜は電気が少ないからです',
          'ほたるの光が強いからです',
        ],
        optionsId: [
          'Karena gunungnya sangat rendah',
          'Karena air sungainya dingin',
          'Karena lampu di malam hari di desa sedikit',
          'Karena cahaya kunang-kunang terang',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan 「村の夜は電気が少ないから、空の星がとてもよく見えました。」 (Karena lampu di malam hari di desa sedikit, bintang-bintang di langit terlihat sangat jelas).',
      },
      {
        questionJp: 'わたしたちはどのくらいほたるを見ていましたか。',
        questionId: 'Berapa lama kami melihat kunang-kunang?',
        options: [
          '十分くらいです',
          '一時間くらいです',
          '二時間くらいです',
          '三十分くらいです',
        ],
        optionsId: [
          'Sekitar sepuluh menit',
          'Sekitar satu jam',
          'Sekitar dua jam',
          'Sekitar tiga puluh menit',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「わたしたちは三十分くらい川ぞいに立って、静かに光を見ていました。」 (Kami berdiri di tepi sungai sekitar tiga puluh menit dan memandangi cahaya itu dengan tenang).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 3. Kura-kura Kecil di Kolam Sekolah
  // =========================================================================
  {
    title: 'Kura-kura Kecil di Kolam Sekolah',
    titleJp: '学校の池のかめ',
    paragraphs: [
      {
        jp: 'わたしの学校の庭には、小さい池があります。その池には、みどり色の小さいかめが三匹すんでいます。かめは子どもたちにとても人気があって、休み時間になるとみんな池のまわりに集まります。池のそばには大きい木が立っているから、夏でも水がつめたいです。かめたちはいつも気持ちよさそうにおよいでいます。',
        id: 'Di halaman sekolah saya ada sebuah kolam kecil. Di kolam itu tinggal tiga ekor kura-kura kecil berwarna hijau. Kura-kura itu sangat populer di kalangan anak-anak, sehingga saat jam istirahat tiba semua orang berkumpul di sekitar kolam. Karena di samping kolam berdiri pohon besar, airnya tetap dingin meskipun di musim panas. Kura-kura itu selalu berenang dengan tampak nyaman.',
      },
      {
        jp: 'わたしと友だちのけんたさんは、毎週水曜日にかめのせわをしています。朝八時に学校へ来てから、かめにごはんをあげます。かめは小さいえさをゆっくり食べます。そのあとで、池の中に落ちた木の葉をきれいに取ります。水がよごれていると、かめが元気がなくなるからです。',
        id: 'Saya dan teman saya Kenta merawat kura-kura itu setiap hari Rabu. Setelah datang ke sekolah pukul delapan pagi, kami memberi makan kura-kura. Kura-kura makan pakan kecil itu dengan perlahan. Setelah itu, kami membersihkan daun-daun pohon yang jatuh ke dalam kolam. Sebab, jika airnya kotor, kura-kura akan menjadi tidak bersemangat.',
      },
      {
        jp: '晴れた日の昼ごろには、三匹のかめは池の石の上に上がります。あたたかい太陽の光を浴びて、じっと休んでいます。雨の日は石の上に上がらないで、水の中にいます。わたしはかめがもっと元気に育ってほしいから、これからもせわを続けたいです。夏休みの間も、ときどき学校へかめに会いに行きましょうとけんたさんと話しています。',
        id: 'Sekitar siang hari pada hari yang cerah, ketiga kura-kura itu naik ke atas batu di kolam. Mereka beristirahat diam sambil berjemur di bawah sinar matahari yang hangat. Pada hari hujan mereka tidak naik ke atas batu, melainkan tetap di dalam air. Karena saya ingin kura-kura itu tumbuh lebih sehat, saya ingin terus merawatnya mulai sekarang pun. Saya dan Kenta sedang membicarakan untuk sesekali pergi ke sekolah menemui kura-kura selama liburan musim panas juga.',
      },
    ],
    questions: [
      {
        questionJp: '学校の池には、かめが何匹いますか。',
        questionId: 'Ada berapa ekor kura-kura di kolam sekolah?',
        options: [
          '三匹います',
          '二匹います',
          '四匹います',
          '五匹います',
        ],
        optionsId: [
          'Ada tiga ekor',
          'Ada dua ekor',
          'Ada empat ekor',
          'Ada lima ekor',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「その池には、みどり色の小さいかめが三匹すんでいます。」 (Di kolam itu tinggal tiga ekor kura-kura kecil berwarna hijau).',
      },
      {
        questionJp: 'わたしとけんたさんは、いつ池の落ち葉を取りますか。',
        questionId: 'Kapan saya dan Kenta mengambil daun gugur di kolam?',
        options: [
          '毎日昼休みに取ります',
          '毎週水曜日にかめにごはんをあげたあとで取ります',
          '毎週日曜日の朝に取ります',
          '雨がふった日の夕方に取ります',
        ],
        optionsId: [
          'Mengambilnya setiap hari pada jam istirahat siang',
          'Mengambilnya setiap hari Rabu setelah memberi makan kura-kura',
          'Mengambilnya setiap Minggu pagi',
          'Mengambilnya pada sore hari saat hujan turun',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua tertulis 「わたしと友だちのけんたさんは、毎週水曜日にかめのせわをしています。朝八時に学校へ来てから、かめにごはんをあげます。…そのあとで、池の中に落ちた木の葉をきれいに取ります。」 (Setiap Rabu setelah memberi makan kura-kura, kami membersihkan daun yang jatuh ke dalam kolam).',
      },
      {
        questionJp: '晴れた日の昼ごろ、かめはどこにいますか。',
        questionId: 'Sekitar siang hari pada hari cerah, di mana kura-kura berada?',
        options: [
          '大きい木の下にいます',
          '教室の中にいます',
          '池の石の上にいます',
          '学校の入口にいます',
        ],
        optionsId: [
          'Di bawah pohon besar',
          'Di dalam ruang kelas',
          'Di atas batu di kolam',
          'Di pintu masuk sekolah',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga disebutkan 「晴れた日の昼ごろには、三匹のかめは池の石の上に上がります。」 (Sekitar siang hari pada hari yang cerah, ketiga kura-kura itu naik ke atas batu di kolam).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 4. Berkemah di Tepi Danau pada Hari Cerah
  // =========================================================================
  {
    title: 'Berkemah di Tepi Danau pada Hari Cerah',
    titleJp: '晴れた日の湖のキャンプ',
    paragraphs: [
      {
        jp: '先月の土曜日、わたしは父と妹といっしょに湖の近くへキャンプに行きました。天気予報が晴れだったから、みんなでとても楽しみにしていました。家から車で二時間くらい走って、昼まえにキャンプ場に着きました。湖の水は青くてとても広く、向こうがわに高い山が見えました。湖のまわりには大きい木が多くて、風がすずしかったです。',
        id: 'Hari Sabtu bulan lalu, saya pergi berkemah ke dekat danau bersama ayah dan adik perempuan. Karena prakiraan cuacanya cerah, kami semua sangat menantikannya. Setelah berkendara dengan mobil selama sekitar dua jam dari rumah, kami tiba di tempat perkemahan sebelum siang. Air danau berwarna biru dan sangat luas, dan di seberang terlihat gunung yang tinggi. Di sekitar danau banyak pohon besar sehingga anginnya sejuk.',
      },
      {
        jp: '荷物を車からおろしてから、みんなで力を合わせてテントを立てました。父が作り方を教えてくれたから、三十分くらいできれいに立てることができました。そのあとで、わたしと妹は湖のそばをさんぽして、白い鳥がおよいでいるのを見ました。夕方になると少し寒くなったので、あたたかい上着を着ました。父といっしょに外で作ったカレーライスは、家で食べるカレーよりおいしかったです。',
        id: 'Setelah menurunkan barang bawaan dari mobil, kami semua bekerja sama mendirikan tenda. Karena ayah mengajarkan caranya, kami bisa mendirikannya dengan rapi dalam waktu sekitar tiga puluh menit. Setelah itu, saya dan adik berjalan-jalan di tepi danau dan melihat burung putih yang sedang berenang. Saat sore tiba udara menjadi sedikit dingin, jadi kami memakai jaket hangat. Nasi kare yang kami buat di luar bersama ayah terasa lebih enak daripada kare yang dimakan di rumah.',
      },
      {
        jp: '次の日の朝、わたしは六時に起きてテントの外へ出ました。湖の上には白いきりが少し出ていて、とても静かでした。朝の空気はつめたくて、目がさめました。あたたかいスープとパンを食べてから、ゆっくり荷物をかたづけました。妹は「また夏休みに来ましょうね。」と父に言っていました。',
        id: 'Keesokan paginya, saya bangun pukul enam dan keluar dari tenda. Di atas danau muncul sedikit kabut putih dan suasananya sangat tenang. Udara pagi terasa dingin sehingga mata saya langsung segar. Setelah makan sup hangat dan roti, kami membereskan barang-barang dengan santai. Adik perempuan berkata kepada ayah, "Ayo kita datang lagi saat liburan musim panas ya."',
      },
    ],
    questions: [
      {
        questionJp: 'わたしたちはだれといっしょにキャンプへ行きましたか。',
        questionId: 'Bersama siapa saya pergi berkemah?',
        options: [
          '母と兄です',
          '友だちと先生です',
          'おじいさんとおばあさんです',
          '父と妹です',
        ],
        optionsId: [
          'Ibu dan kakak laki-laki',
          'Teman dan guru',
          'Kakek dan nenek',
          'Ayah dan adik perempuan',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis 「先月の土曜日、わたしは父と妹といっしょに湖の近くへキャンプに行きました。」 (Hari Sabtu bulan lalu, saya pergi berkemah ke dekat danau bersama ayah dan adik perempuan).',
      },
      {
        questionJp: 'どうして夕方にあたたかい上着を着ましたか。',
        questionId: 'Mengapa pada sore hari kami memakai jaket hangat?',
        options: [
          '夕方になると少し寒くなったからです',
          '強い雨がふり始めたからです',
          '湖の水に入ってぬれたからです',
          '父が早く着なさいと言ったからです',
        ],
        optionsId: [
          'Karena saat sore tiba udara menjadi sedikit dingin',
          'Karena hujan deras mulai turun',
          'Karena masuk ke air danau dan basah',
          'Karena ayah menyuruh segera memakainya',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua tertulis 「夕方になると少し寒くなったので、あたたかい上着を着ました。」 (Saat sore tiba udara menjadi sedikit dingin, jadi kami memakai jaket hangat).',
      },
      {
        questionJp: '次の日の朝、湖の上には何が出ていましたか。',
        questionId: 'Pada keesokan paginya, apa yang muncul di atas danau?',
        options: [
          '大きい船',
          '白いきり',
          '赤い花',
          '黒い雲',
        ],
        optionsId: [
          'Kapal besar',
          'Kabut putih',
          'Bunga merah',
          'Awan hitam',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga disebutkan 「湖の上には白いきりが少し出ていて、とても静かでした。」 (Di atas danau muncul sedikit kabut putih dan suasananya sangat tenang).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 5. Sarang Burung Layang-layang di Stasiun
  // =========================================================================
  {
    title: 'Sarang Burung Layang-layang di Stasiun',
    titleJp: '駅のつばめのす',
    paragraphs: [
      {
        jp: '毎年春になると、わたしの家の近くの駅につばめが来ます。つばめは黒と白の小さい鳥で、空をとても速くとびます。先週、駅の屋根の下につばめがすを作っているのを見つけました。雨や風が当たらない場所だから、つばめにとって安心なのでしょう。駅員さんもすの下に小さい紙をはって、「つばめを見守りましょう」と書いてくれました。',
        id: 'Setiap musim semi tiba, burung layang-layang datang ke stasiun dekat rumah saya. Burung layang-layang adalah burung kecil berwarna hitam dan putih yang terbang sangat cepat di langit. Minggu lalu, saya melihat burung layang-layang sedang membuat sarang di bawah atap stasiun. Karena tempat itu tidak terkena hujan dan angin, tempat itu pasti aman bagi burung layang-layang. Petugas stasiun juga menempelkan kertas kecil di bawah sarang dan menuliskan, "Mari kita jaga burung layang-layang."',
      },
      {
        jp: '今朝、学校へ行くまえに駅ですを見上げると、小さいあかちゃん鳥が四羽いました。あかちゃんたちはみんな大きい口を開けて、ぴーぴーないています。おやのつばめが外から虫を取って来て、じゅんばんに食べさせています。電車を待っている人たちも、えがおでつばめを見ていました。わたしも毎日そのすがたを見るのが楽しみになっています。',
        id: 'Tadi pagi, ketika saya menengadah melihat sarang di stasiun sebelum pergi ke sekolah, ada empat ekor anak burung kecil. Anak-anak burung itu semuanya membuka paruh lebar-lebar dan berkicau "pi-pi". Induk burung layang-layang menangkap serangga dari luar dan menyuapkannya secara bergiliran. Orang-orang yang sedang menunggu kereta juga memandangi burung layang-layang sambil tersenyum. Saya pun jadi menantikan untuk melihat pemandangan itu setiap hari.',
      },
      {
        jp: 'つばめのあかちゃんは、一週間まえよりずっと大きくなりました。もうすぐとぶ練習を始めて、青い空へとんでいくと思います。すからいなくなるのは少しさびしいですが、元気に育ってほしいです。夏が終わると、つばめはあたたかい南の国へ帰るそうです。来年の春も、また同じ駅に戻って来てほしいです。',
        id: 'Anak-anak burung layang-layang itu sudah jauh lebih besar dibandingkan seminggu yang lalu. Saya kira sebentar lagi mereka akan mulai berlatih terbang dan terbang ke langit biru. Meskipun sedikit sedih ketika mereka pergi dari sarang, saya berharap mereka tumbuh dengan sehat. Katanya, saat musim panas berakhir, burung layang-layang pulang ke negeri selatan yang hangat. Pada musim semi tahun depan pun, saya berharap mereka kembali lagi ke stasiun yang sama.',
      },
    ],
    questions: [
      {
        questionJp: 'つばめはどこにすを作りましたか。',
        questionId: 'Di mana burung layang-layang membuat sarang?',
        options: [
          '学校の大きい木の上です',
          '公園のベンチの下です',
          '駅の屋根の下です',
          'わたしの家のベランダです',
        ],
        optionsId: [
          'Di atas pohon besar sekolah',
          'Di bawah bangku taman',
          'Di bawah atap stasiun',
          'Di balkon rumah saya',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis 「先週、駅の屋根の下につばめがすを作っているのを見つけました。」 (Minggu lalu, saya melihat burung layang-layang sedang membuat sarang di bawah atap stasiun).',
      },
      {
        questionJp: '今朝、すの中に小さいあかちゃん鳥は何羽いましたか。',
        questionId: 'Tadi pagi, ada berapa ekor anak burung kecil di dalam sarang?',
        options: [
          '二羽いました',
          '三羽いました',
          '五羽いました',
          '四羽いました',
        ],
        optionsId: [
          'Ada dua ekor',
          'Ada tiga ekor',
          'Ada lima ekor',
          'Ada empat ekor',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua disebutkan 「今朝、学校へ行くまえに駅ですを見上げると、小さいあかちゃん鳥が四羽いました。」 (Tadi pagi, ketika saya menengadah melihat sarang di stasiun sebelum pergi ke sekolah, ada empat ekor anak burung kecil).',
      },
      {
        questionJp: '夏が終わると、つばめはどこへ帰るそうですか。',
        questionId: 'Ketika musim panas berakhir, katanya burung layang-layang pulang ke mana?',
        options: [
          'あたたかい南の国です',
          '雪がたくさんふる北の山です',
          '静かな大きい森です',
          '海の近くの小さい島です',
        ],
        optionsId: [
          'Ke negeri selatan yang hangat',
          'Ke gunung utara yang banyak turun salju',
          'Ke hutan besar yang tenang',
          'Ke pulau kecil dekat laut',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「夏が終わると、つばめはあたたかい南の国へ帰るそうです。」 (Katanya, saat musim panas berakhir, burung layang-layang pulang ke negeri selatan yang hangat).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 6. Mengumpulkan Kerang di Pantai Pagi Hari
  // =========================================================================
  {
    title: 'Mengumpulkan Kerang di Pantai Pagi Hari',
    titleJp: '朝の海のかいがら',
    paragraphs: [
      {
        jp: 'きのうの朝、わたしは妹と二人で海へさんぽに行きました。わたしたちの家から海までは、歩いて十五分くらいです。夏の昼はとても暑いから、すずしい朝七時に家を出ました。朝の浜辺には人があまりいなくて、なみの音だけがよく聞こえました。青い海の上に白い鳥が何羽もとんでいて、とてもきれいでした。',
        id: 'Kemarin pagi, saya pergi jalan-jalan ke pantai berdua bersama adik perempuan. Dari rumah kami ke pantai memakan waktu sekitar lima belas menit berjalan kaki. Karena siang hari di musim panas sangat panas, kami keluar rumah pukul tujuh pagi yang masih sejuk. Di pantai pagi hari tidak banyak orang, dan hanya suara ombak yang terdengar jelas. Di atas laut biru beberapa ekor burung putih sedang terbang, pemandangannya sangat indah.',
      },
      {
        jp: 'わたしたちはくつをぬいで、なみの近くの砂浜を歩きました。水がつめたくて、とても気持ちよかったです。妹が「きれいなかいがらをたくさん集めましょう。」と言いました。わたしたちは白いかいがらやピンクのかいがらをさがして、小さいふくろに入れました。ときどき小さいかにがすなの上を速く走って、海の中へ入っていきました。',
        id: 'Kami melepas sepatu dan berjalan di pantai berpasir dekat ombak. Airnya dingin dan terasa sangat menyegarkan. Adik perempuan berkata, "Ayo kita kumpulkan banyak kerang yang cantik." Kami mencari kerang putih dan kerang merah muda lalu memasukkannya ke dalam kantong kecil. Kadang-kadang kepiting kecil berlari cepat di atas pasir lalu masuk ke dalam laut.',
      },
      {
        jp: '一時間くらい遊んでから、わたしたちは家に帰りました。家に帰ってすぐ、集めたかいがらをきれいな水であらいました。全部で二十個以上あって、どれも形がちがっておもしろかったです。妹はその中から一番きれいなピンクのかいがらを、つくえの上に飾っています。わたしもまた早起きして、海へかいがらをさがしに行きたいです。',
        id: 'Setelah bermain sekitar satu jam, kami pulang ke rumah. Begitu pulang ke rumah, kami mencuci kerang yang dikumpulkan dengan air bersih. Semuanya ada lebih dari dua puluh buah, dan semuanya bentuknya berbeda sehingga menarik. Adik perempuan memajang kerang merah muda yang paling cantik di antaranya di atas meja. Saya pun ingin bangun pagi lagi dan pergi ke pantai untuk mencari kerang.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして朝七時に家を出ましたか。',
        questionId: 'Mengapa kami keluar rumah pukul tujuh pagi?',
        options: [
          '八時から学校があるからです',
          '夏の昼はとても暑いからです',
          '昼から雨がふるからです',
          '朝七時にバスが来るからです',
        ],
        optionsId: [
          'Karena sekolah mulai pukul delapan',
          'Karena siang hari di musim panas sangat panas',
          'Karena mulai siang akan turun hujan',
          'Karena bus datang pukul tujuh pagi',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「夏の昼はとても暑いから、すずしい朝七時に家を出ました。」 (Karena siang hari di musim panas sangat panas, kami keluar rumah pukul tujuh pagi yang masih sejuk).',
      },
      {
        questionJp: 'すなの上を速く走って海へ入っていったのは何ですか。',
        questionId: 'Apa yang berlari cepat di atas pasir lalu masuk ke laut?',
        options: [
          '白い鳥',
          '小さい犬',
          '小さいかに',
          '赤い魚',
        ],
        optionsId: [
          'Burung putih',
          'Anjing kecil',
          'Kepiting kecil',
          'Ikan merah',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan 「ときどき小さいかにがすなの上を速く走って、海の中へ入っていきました。」 (Kadang-kadang kepiting kecil berlari cepat di atas pasir lalu masuk ke dalam laut).',
      },
      {
        questionJp: '家に帰ってから、わたしたちはすぐ何をしましたか。',
        questionId: 'Setelah pulang ke rumah, apa yang langsung kami lakukan?',
        options: [
          'すぐ朝ごはんを食べました',
          'つくえのそうじをしました',
          '海の写真を見ました',
          '集めたかいがらを水であらいました',
        ],
        optionsId: [
          'Langsung makan sarapan',
          'Membersihkan meja',
          'Melihat foto-foto laut',
          'Mencuci kerang yang dikumpulkan dengan air',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「家に帰ってすぐ、集めたかいがらをきれいな水であらいました。」 (Begitu pulang ke rumah, kami mencuci kerang yang dikumpulkan dengan air bersih).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 7. Hujan Bulan Juni dan Bunga Ajisai
  // =========================================================================
  {
    title: 'Hujan Bulan Juni dan Bunga Ajisai',
    titleJp: '六月の雨とあじさい',
    paragraphs: [
      {
        jp: '日本の六月は雨の日が多いです。今週も月曜日からずっと雨がふっています。雨の日は外でスポーツができないから、わたしは前まで六月があまり好きではありませんでした。くつもぬれやすいし、空もいつも暗いです。でも、今年の六月は少し好きになりました。',
        id: 'Bulan Juni di Jepang memiliki banyak hari hujan. Minggu ini pun hujan terus turun sejak hari Senin. Karena pada hari hujan tidak bisa berolahraga di luar, sebelumnya saya tidak begitu menyukai bulan Juni. Sepatu juga mudah basah, dan langitnya pun selalu gelap. Akan tetapi, bulan Juni tahun ini saya menjadi sedikit menyukainya.',
      },
      {
        jp: 'きのう、青い傘をさして学校から帰るとき、公園の横の道を歩きました。その道には、青やむらさきのあじさいの花がたくさんさいていました。雨のしずくが花や葉っぱについて、とてもきれいに光っていました。よく見ると、大きいみどりの葉っぱの上を、小さいかたつむりがゆっくり歩いていました。わたしは思わず立ち止まって、しばらく見ていました。',
        id: 'Kemarin, ketika pulang dari sekolah sambil memakai payung biru, saya berjalan di jalan di samping taman. Di jalan itu, banyak bunga ajisai berwarna biru dan ungu yang sedang mekar. Tetesan air hujan menempel di bunga dan daun, lalu berkilauan dengan sangat indah. Saat diperhatikan baik-baik, di atas daun hijau besar ada siput kecil yang sedang berjalan perlahan. Tanpa sadar saya berhenti dan memandanginya sejenak.',
      },
      {
        jp: 'あじさいは晴れた日より、雨の日のほうが色がきれいに見えます。家に帰ってから、母に公園のあじさいとかたつむりの話をしました。母は「次の日曜日にいっしょに見に行きましょう。」と言ってくれました。わたしはカメラを持って行って、きれいな花の写真をとりたいです。雨の日にもすてきな自然があることが分かりました。',
        id: 'Warna bunga ajisai terlihat lebih indah pada hari hujan daripada hari cerah. Setelah pulang ke rumah, saya bercerita kepada ibu tentang bunga ajisai dan siput di taman. Ibu berkata kepada saya, "Ayo kita pergi melihatnya bersama pada hari Minggu depan." Saya ingin membawa kamera dan mengambil foto bunga yang indah itu. Saya jadi mengerti bahwa di hari hujan pun ada keindahan alam yang menawan.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは前までどうして六月があまり好きではありませんでしたか。',
        questionId: 'Mengapa sebelumnya saya tidak begitu menyukai bulan Juni?',
        options: [
          '雨の日が多くて外でスポーツができないからです',
          '毎日とても暑くて外に出られないからです',
          'テストがたくさんあるからです',
          '強い風がふいて寒いからです',
        ],
        optionsId: [
          'Karena banyak hari hujan sehingga tidak bisa berolahraga di luar',
          'Karena setiap hari sangat panas sehingga tidak bisa keluar',
          'Karena ada banyak ujian',
          'Karena angin kencang bertiup dan dingin',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「雨の日は外でスポーツができないから、わたしは前まで六月があまり好きではありませんでした。」 (Karena pada hari hujan tidak bisa berolahraga di luar, sebelumnya saya tidak begitu menyukai bulan Juni).',
      },
      {
        questionJp: '大きいみどりの葉っぱの上を何が歩いていましたか。',
        questionId: 'Apa yang sedang berjalan di atas daun hijau yang besar?',
        options: [
          '小さい白い鳥',
          '小さいかたつむり',
          '茶色い犬',
          '赤い小さい虫',
        ],
        optionsId: [
          'Burung putih kecil',
          'Siput kecil',
          'Anjing cokelat',
          'Serangga kecil berwarna merah',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan 「よく見ると、大きいみどりの葉っぱの上を、小さいかたつむりがゆっくり歩いていました。」 (Saat diperhatikan baik-baik, di atas daun hijau besar ada siput kecil yang sedang berjalan perlahan).',
      },
      {
        questionJp: '次の日曜日、わたしは何を持って行って何をしたいですか。',
        questionId: 'Pada hari Minggu depan, saya ingin membawa apa dan melakukan apa?',
        options: [
          'おべんとうを持って行って食べたいです',
          '本を持って行って読みたいです',
          'カメラを持って行って花の写真をとりたいです',
          '傘を持って行って走りたいです',
        ],
        optionsId: [
          'Membawa bekal dan memakannya',
          'Membawa buku dan membacanya',
          'Membawa kamera dan memotret bunga',
          'Membawa payung dan berlari',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「わたしはカメラを持って行って、きれいな花の写真をとりたいです。」 (Saya ingin membawa kamera dan mengambil foto bunga yang indah itu).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 8. Memberi Makan Kelinci di Taman Dekat Rumah
  // =========================================================================
  {
    title: 'Memberi Makan Kelinci di Taman Dekat Rumah',
    titleJp: '近くの公園のうさぎ',
    paragraphs: [
      {
        jp: 'わたしの家から歩いて十分のところに、大きい公園があります。その公園の中には、小さい動物と遊べる広場があります。そこには、白いうさぎや茶色いうさぎが七匹います。毎週土曜日の午前十時から、うさぎにごはんをあげることができます。わたしは動物が好きだから、ときどき友だちと遊びに行きます。',
        id: 'Sepuluh menit berjalan kaki dari rumah saya, ada sebuah taman besar. Di dalam taman itu ada lapangan tempat kita bisa bermain dengan hewan-hewan kecil. Di sana ada tujuh ekor kelinci putih dan kelinci cokelat. Setiap hari Sabtu mulai pukul sepuluh pagi, kita bisa memberi makan kelinci. Karena saya menyukai hewan, kadang-kadang saya pergi bermain ke sana bersama teman.',
      },
      {
        jp: '先週の土曜日、わたしは友だちのみきさんとその広場へ行きました。入口で百円を払ってから、うさぎのえさの小さいにんじんをもらいました。広場へ入ると、うさぎたちはすぐわたしたちの近くへ走って来ました。長い耳をぴくぴく動かしながら、にんじんをおいしそうに食べました。白いうさぎは茶色いうさぎより少し小さくて、毛がとてもやわらかかったです。',
        id: 'Hari Sabtu minggu lalu, saya pergi ke lapangan itu bersama teman saya Miki. Setelah membayar seratus yen di pintu masuk, kami mendapatkan wortel kecil sebagai makanan kelinci. Begitu masuk ke lapangan, kelinci-kelinci itu langsung berlari mendekati kami. Sambil menggerak-gerakkan telinganya yang panjang, mereka memakan wortel dengan lahap. Kelinci putih sedikit lebih kecil daripada kelinci cokelat, dan bulunya sangat lembut.',
      },
      {
        jp: 'えさをあげてから、わたしたちはうさぎのせなかをやさしくなでました。広場の係の人が「うさぎは大きい音がきらいだから、静かに話しましょうね。」と教えてくれました。わたしたちは小さい声で話しながら、三十分くらいうさぎと遊びました。手をきれいにあらってから、公園のベンチでお昼ごはんを食べました。みきさんもとても喜んでいたので、来月もまたいっしょに行きたいです。',
        id: 'Setelah memberi makan, kami mengelus punggung kelinci dengan lembut. Petugas lapangan memberi tahu kami, "Karena kelinci tidak suka suara keras, mari berbicara dengan pelan ya." Sambil berbicara dengan suara pelan, kami bermain dengan kelinci sekitar tiga puluh menit. Setelah mencuci tangan dengan bersih, kami makan siang di bangku taman. Karena Miki juga sangat senang, bulan depan saya ingin pergi bersama lagi.',
      },
    ],
    questions: [
      {
        questionJp: '公園の広場では、いつうさぎにごはんをあげることができますか。',
        questionId: 'Di lapangan taman, kapan kita bisa memberi makan kelinci?',
        options: [
          '毎日午後二時からです',
          '毎週日曜日の朝九時からです',
          '毎週水曜日の夕方からです',
          '毎週土曜日の午前十時からです',
        ],
        optionsId: [
          'Setiap hari mulai pukul dua siang',
          'Setiap hari Minggu mulai pukul sembilan pagi',
          'Setiap hari Rabu mulai sore hari',
          'Setiap hari Sabtu mulai pukul sepuluh pagi',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis 「毎週土曜日の午前十時から、うさぎにごはんをあげることができます。」 (Setiap hari Sabtu mulai pukul sepuluh pagi, kita bisa memberi makan kelinci).',
      },
      {
        questionJp: 'わたしたちはうさぎに何を食べさせましたか。',
        questionId: 'Apa yang kami berikan untuk dimakan kelinci?',
        options: [
          '小さいにんじんです',
          '甘いりんごです',
          'やわらかいパンです',
          '青いキャベツです',
        ],
        optionsId: [
          'Wortel kecil',
          'Apel manis',
          'Roti lembut',
          'Kubis hijau',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan 「入口で百円を払ってから、うさぎのえさの小さいにんじんをもらいました。」 dan 「にんじんをおいしそうに食べました。」 (Kami mendapatkan wortel kecil sebagai makanan kelinci dan mereka memakannya dengan lahap).',
      },
      {
        questionJp: 'どうしてわたしたちは小さい声で話しましたか。',
        questionId: 'Mengapa kami berbicara dengan suara pelan?',
        options: [
          'うさぎがねていたからです',
          'うさぎは大きい音がきらいだからです',
          '公園に人がたくさんいたからです',
          'みきさんののどがいたかったからです',
        ],
        optionsId: [
          'Karena kelinci sedang tidur',
          'Karena kelinci tidak suka suara keras',
          'Karena di taman ada banyak orang',
          'Karena tenggorokan Miki sakit',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga tertulis 「広場の係の人が『うさぎは大きい音がきらいだから、静かに話しましょうね。』と教えてくれました。」 (Petugas lapangan memberi tahu bahwa kelinci tidak suka suara keras sehingga harus berbicara pelan).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 9. Melihat Matahari Terbit dari Atas Bukit
  // =========================================================================
  {
    title: 'Melihat Matahari Terbit dari Atas Bukit',
    titleJp: '朝のおかと太陽',
    paragraphs: [
      {
        jp: 'きのうの日曜日、わたしは父といっしょに町の近くのおかへ上りました。おかの上から朝日を見たかったから、朝五時に起きました。まだ外は暗くて、冷たい風がふいていました。わたしたちはあたたかいお茶を水筒に入れてから、家を出ました。おかの道は少しきゅうでしたが、二十分くらいで上まで着きました。',
        id: 'Hari Minggu kemarin, saya naik ke bukit dekat kota bersama ayah. Karena saya ingin melihat matahari terbit dari atas bukit, saya bangun pukul lima pagi. Di luar masih gelap dan angin dingin bertiup. Setelah memasukkan teh hangat ke dalam termos, kami keluar rumah. Jalan bukitnya sedikit curam, tetapi dalam sekitar dua puluh menit kami tiba di atas.',
      },
      {
        jp: 'おかの上に着いたとき、東の空が少しずつ明るくなっていました。青い空がだんだんオレンジ色や赤色に変わって、とてもきれいでした。五時四十分ごろ、山の向こうから丸い太陽がゆっくり出てきました。太陽の光が当たると、さっきよりずっとあたたかく感じました。下を見ると、町の家や川が小さく見えました。',
        id: 'Ketika kami tiba di atas bukit, langit timur mulai perlahan menjadi terang. Langit biru berangsur-angsur berubah menjadi warna oranye dan merah, sangat indah. Sekitar pukul lima empat puluh, matahari bulat perlahan muncul dari balik gunung. Saat terkena sinar matahari, udara terasa jauh lebih hangat daripada tadi. Ketika melihat ke bawah, rumah-rumah kota dan sungai terlihat kecil.',
      },
      {
        jp: 'わたしたちはおかのベンチにすわって、水筒のあたたかいお茶を飲みました。朝早く起きるのは少しねむいですが、きれいな景色を見ると元気が出ます。おかの近くの木からは、元気な鳥の声も聞こえてきました。父は「とても気もちがいいね。また早起きして来ましょう。」と言いました。家へ帰って食べた朝ごはんは、いつもよりおいしかったです。',
        id: 'Kami duduk di bangku di bukit dan minum teh hangat dari termos. Bangun pagi-pagi sekali memang sedikit mengantuk, tetapi melihat pemandangan indah membuat tubuh jadi bersemangat. Dari pohon dekat bukit, terdengar juga suara burung yang ceria. Ayah berkata, "Sangat menyegarkan ya. Ayo kita bangun pagi dan datang lagi lain kali." Sarapan yang saya makan setelah pulang ke rumah terasa lebih lezat daripada biasanya.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはなぜ朝五時に起きましたか。',
        questionId: 'Mengapa saya bangun pukul lima pagi?',
        options: [
          '学校へ早く行きたかったからです',
          'おかの上から朝日を見たかったからです',
          '父と海でおよいだからです',
          '朝の電車に乗りたかったからです',
        ],
        optionsId: [
          'Karena ingin pergi ke sekolah lebih awal',
          'Karena ingin melihat matahari terbit dari atas bukit',
          'Karena berenang di laut bersama ayah',
          'Karena ingin naik kereta pagi',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「おかの上から朝日を見たかったから、朝五時に起きました。」 (Karena saya ingin melihat matahari terbit dari atas bukit, saya bangun pukul lima pagi).',
      },
      {
        questionJp: '太陽は何時ごろ出てきましたか。',
        questionId: 'Sekitar pukul berapa matahari muncul?',
        options: [
          '五時ごろです',
          '五時二十分ごろです',
          '五時四十分ごろです',
          '六時三十分ごろです',
        ],
        optionsId: [
          'Sekitar pukul lima',
          'Sekitar pukul lima dua puluh',
          'Sekitar pukul lima empat puluh',
          'Sekitar pukul enam tiga puluh',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan 「五時四十分ごろ、山の向こうから丸い太陽がゆっくり出てきました。」 (Sekitar pukul lima empat puluh, matahari bulat perlahan muncul dari balik gunung).',
      },
      {
        questionJp: 'わたしたちはおかのベンチで何を飲みましたか。',
        questionId: 'Apa yang kami minum di bangku bukit?',
        options: [
          'つめたい水です',
          '甘いコーヒーです',
          'オレンジジュースです',
          '水筒のあたたかいお茶です',
        ],
        optionsId: [
          'Air dingin',
          'Kopi manis',
          'Jus jeruk',
          'Teh hangat dari termos',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「わたしたちはおかのベンチにすわって、水筒のあたたかいお茶を飲みました。」 (Kami duduk di bangku di bukit dan minum teh hangat dari termos).',
      },
    ],
    level: 'medium',
  },

  // =========================================================================
  // 10. Pohon Besar di Kuil dan Tupai Kecil
  // =========================================================================
  {
    title: 'Pohon Besar di Kuil dan Tupai Kecil',
    titleJp: 'お寺の大きい木とりす',
    paragraphs: [
      {
        jp: 'わたしの家のうしろに、古いお寺があります。お寺の庭には大きい木がたくさんあって、いつも静かです。秋になると、木の葉が黄色や赤に変わって、地面にたくさん落ちます。わたしは絵をかくことが好きだから、休みの日によくお寺の庭へ行きます。町の公園より人が少ないから、ゆっくり絵をかくことができます。',
        id: 'Di belakang rumah saya ada sebuah kuil tua. Di halaman kuil ada banyak pohon besar dan suasananya selalu tenang. Ketika musim gugur tiba, daun-daun pohon berubah menjadi kuning dan merah, lalu banyak yang gugur ke tanah. Karena saya suka menggambar, pada hari libur saya sering pergi ke halaman kuil. Karena orangnya lebih sedikit daripada di taman kota, saya bisa menggambar dengan santai.',
      },
      {
        jp: 'きのうの午後、わたしが大きい木の下にすわって絵をかいていると、小さい音が聞こえました。音のほうを見ると、茶色い小さいりすが地面を走っていました。りすは大きいしっぽを立てて、落ちたどんぐりをいっしょうけんめいさがしていました。口にどんぐりをくわえてから、すごい速さで高い木の上へ上っていきました。わたしはびっくりして、しばらくうごけませんでした。',
        id: 'Kemarin sore, ketika saya sedang duduk menggambar di bawah pohon besar, terdengar suara kecil. Ketika melihat ke arah suara, seekor tupai kecil berwarna cokelat sedang berlari di tanah. Tupai itu menegakkan ekornya yang besar dan mencari biji ek yang jatuh dengan sungguh-sungguh. Setelah menggigit biji ek di mulutnya, ia memanjat ke atas pohon tinggi dengan kecepatan luar biasa. Saya terkejut dan sejenak tidak bisa bergerak.',
      },
      {
        jp: 'お寺の人の話では、りすは寒い冬のために食べものを集めているそうです。わたしはりすをおどろかせないように、静かにりすの絵をかきました。三十分くらいかいてから、家に帰って母に絵を見せました。母は「とてもかわいいりすだね。」と言ってほめてくれました。今度の土曜日も、またお寺へ行ってりすに会いたいです。',
        id: 'Menurut cerita orang kuil, katanya tupai sedang mengumpulkan makanan untuk musim dingin yang dingin. Agar tidak mengagetkan tupai, saya menggambar tupai itu dengan tenang. Setelah menggambar sekitar tiga puluh menit, saya pulang ke rumah dan memperlihatkan gambar itu kepada ibu. Ibu memuji saya sambil berkata, "Tupai yang sangat lucu, ya." Hari Sabtu nanti pun, saya ingin pergi ke kuil lagi untuk bertemu tupai.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして休みの日にお寺の庭で絵をかきますか。',
        questionId: 'Mengapa saya menggambar di halaman kuil pada hari libur?',
        options: [
          '町の公園より人が少なくて、ゆっくりかけるからです',
          'お寺の人が絵を教えてくれるからです',
          'お寺の庭にベンチがたくさんあるからです',
          '友だちがいつもそこにいるからです',
        ],
        optionsId: [
          'Karena orangnya lebih sedikit daripada di taman kota sehingga bisa menggambar dengan santai',
          'Karena orang kuil mengajari menggambar',
          'Karena di halaman kuil ada banyak bangku',
          'Karena teman-teman selalu ada di sana',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis 「町の公園より人が少ないから、ゆっくり絵をかくことができます。」 (Karena orangnya lebih sedikit daripada di taman kota, saya bisa menggambar dengan santai).',
      },
      {
        questionJp: 'りすはどんぐりをくわえてから、どうしましたか。',
        questionId: 'Setelah menggigit biji ek, apa yang dilakukan tupai?',
        options: [
          'その場ですぐ全部食べました',
          'すごい速さで高い木の上へ上っていきました',
          'わたしのくつのそばまで来ました',
          'お寺の建物の中へ入りました',
        ],
        optionsId: [
          'Langsung memakan semuanya di tempat itu',
          'Memanjat ke atas pohon tinggi dengan kecepatan luar biasa',
          'Datang sampai ke dekat sepatu saya',
          'Masuk ke dalam bangunan kuil',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan 「口にどんぐりをくわえてから、すごい速さで高い木の上へ上っていきました。」 (Setelah menggigit biji ek di mulutnya, ia memanjat ke atas pohon tinggi dengan kecepatan luar biasa).',
      },
      {
        questionJp: 'お寺の人の話では、りすはどうして食べものを集めていますか。',
        questionId: 'Menurut cerita orang kuil, mengapa tupai mengumpulkan makanan?',
        options: [
          'あかちゃんにあげるためです',
          'お寺の人にわたすためです',
          '寒い冬のためです',
          '夏の暑い日のためです',
        ],
        optionsId: [
          'Untuk diberikan kepada bayinya',
          'Untuk diserahkan kepada orang kuil',
          'Untuk menghadapi musim dingin yang dingin',
          'Untuk hari panas di musim panas',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「お寺の人の話では、りすは寒い冬のために食べものを集めているそうです。」 (Menurut cerita orang kuil, katanya tupai sedang mengumpulkan makanan untuk musim dingin yang dingin).',
      },
    ],
    level: 'medium',
  },
];
