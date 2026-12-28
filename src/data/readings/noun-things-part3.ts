import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_THINGS_PART3: QuizReadingRaw[] = [
  {
    title: 'Mengirim Kartu Pos dan Surat untuk Nenek',
    titleJp: 'おばあちゃんへの手紙とはがき',
    paragraphs: [
      {
        jp: '私のおばあちゃんは、遠い町に一人で住んでいます。あまり携帯電話を使いませんから、私はときどき手紙やはがきを送ります。先月の日曜日も、おばあちゃんに長い手紙を書きました。きれいな白い紙と書きやすいボールペンを使って、ていねいに書きました。大学の勉強のことや、新しい友達のことをたくさん書きました。',
        id: 'Nenek saya tinggal sendirian di kota yang jauh. Karena beliau tidak terlalu sering menggunakan ponsel, saya kadang-kadang mengirim surat atau kartu pos. Pada hari Minggu bulan lalu juga, saya menulis surat yang panjang untuk nenek. Saya menulisnya dengan rapi menggunakan kertas putih yang bersih dan pulpen yang mudah dipakai menulis. Saya banyak menulis tentang pelajaran di universitas dan tentang teman-teman baru.',
      },
      {
        jp: '手紙を書き終わってから、春に公園で撮った写真を二枚選びました。その写真と手紙を、ピンク色の封筒に入れました。封筒の表に、黒いペンでおばあちゃんの住所と名前を書きました。つぎの日、学校の帰りに駅の近くの郵便局へ行きました。窓口で切手を買って、封筒にはって送りました。',
        id: 'Setelah selesai menulis surat, saya memilih dua lembar foto yang diambil di taman pada musim semi. Foto itu dan suratnya saya masukkan ke dalam amplop berwarna merah muda. Di bagian depan amplop, saya menulis alamat dan nama nenek dengan pena hitam. Keesokan harinya, sepulang sekolah saya pergi ke kantor pos di dekat stasiun. Saya membeli prangko di loket, menempelkannya pada amplop, lalu mengirimkannya.',
      },
      {
        jp: '一週間ぐらいして、おばあちゃんからはがきが届きました。はがきには、きれいな花の絵がかいてありました。「写真がとてもうれしかったよ。部屋のかべにかざっているよ。」と書いてありました。私はそのはがきを読んで、とてもあたたかい気もちになりました。来月も、また新しいはがきを送ろうと思います。',
        id: 'Sekitar satu minggu kemudian, sebuah kartu pos dari nenek tiba. Di kartu pos itu terdapat gambar bunga yang indah. Tertulis, "Saya sangat senang menerima fotonya. Saya memajangnya di dinding kamar lho." Setelah membaca kartu pos itu, hati saya menjadi sangat hangat. Bulan depan juga, saya berencana mengirim kartu pos baru lagi.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうしておばあちゃんに手紙やはがきを送りますか。',
        questionId: 'Mengapa "saya" mengirim surat atau kartu pos kepada nenek?',
        options: [
          'おばあちゃんがあまり携帯電話を使わないから',
          '郵便局が家のすぐ前にあるから',
          'ボールペンがたくさんあるから',
          'おばあちゃんが近くに住んでいるから',
        ],
        optionsId: [
          'Karena nenek tidak terlalu sering menggunakan ponsel',
          'Karena kantor pos ada tepat di depan rumah',
          'Karena memiliki banyak pulpen',
          'Karena nenek tinggal di dekat rumah',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama disebutkan "あまり携帯電話を使いませんから、私はときどき手紙やはがきを送ります" (Karena nenek tidak terlalu sering menggunakan ponsel, saya kadang-kadang mengirim surat atau kartu pos).',
      },
      {
        questionJp: 'ピンク色の封筒の中に何を入れましたか。',
        questionId: 'Apa yang dimasukkan ke dalam amplop berwarna merah muda?',
        options: [
          'はがきと切手',
          '手紙と写真二枚',
          'ボールペンと白い紙',
          '花の絵と写真一枚',
        ],
        optionsId: [
          'Kartu pos dan prangko',
          'Surat dan dua lembar foto',
          'Pulpen dan kertas putih',
          'Gambar bunga dan satu lembar foto',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan "春に公園で撮った写真を二枚選びました。その写真と手紙を、ピンク色の封筒に入れました" (Saya memilih dua lembar foto lalu memasukkan foto itu dan surat ke dalam amplop merah muda).',
      },
      {
        questionJp: 'おばあちゃんはもらった写真をどうしましたか。',
        questionId: 'Apa yang dilakukan nenek terhadap foto yang diterimanya?',
        options: [
          'かばんの中に入れた',
          '友達にあげた',
          '部屋のかべにかざった',
          '机のひきだしにしまった',
        ],
        optionsId: [
          'Dimasukkan ke dalam tas',
          'Diberikan kepada teman',
          'Dipajang di dinding kamar',
          'Disimpan di laci meja',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis pesan nenek: "部屋のかべにかざっているよ。" (Saya memajangnya di dinding kamar lho).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Peralatan Makan Favorit di Rumah',
    titleJp: '家のお気に入りのしょっき',
    paragraphs: [
      {
        jp: '私の家の台所には、いろいろな皿やコップがあります。家族は四人ですから、茶碗も箸も四つずつあります。父の茶碗は青くて大きく、母の茶碗は白くて少し小さいです。私の茶碗にはかわいい猫の絵がついていて、毎日使うのが楽しみです。妹の茶碗は黄色で、去年の誕生日に母が買いました。',
        id: 'Di dapur rumah saya terdapat berbagai macam piring dan gelas. Karena anggota keluarga ada empat orang, mangkuk nasi maupun sumpit masing-masing ada empat buah. Mangkuk nasi ayah berwarna biru dan besar, sedangkan mangkuk nasi ibu berwarna putih dan agak kecil. Pada mangkuk nasi saya ada gambar kucing yang lucu, sehingga saya senang memakainya setiap hari. Mangkuk nasi adik perempuan saya berwarna kuning, dan ibu membelinya pada ulang tahunnya tahun lalu.',
      },
      {
        jp: '朝はパンやサラダを食べることが多いので、大きい白い皿を使います。ナイフとフォーク、それに小さいスプーンもテーブルに並べます。冷蔵庫から冷たい牛乳を出して、ガラスのコップに入れます。父はいつもあたたかいコーヒーを飲むので、黒いマグカップを使います。みんなでテーブルをかこんで食べる朝ご飯は、とてもおいしいです。',
        id: 'Pada pagi hari kami sering makan roti dan salad, jadi kami memakai piring putih yang besar. Pisau dan garpu, serta sendok kecil juga kami susun di meja makan. Kami mengeluarkan susu dingin dari kulkas lalu menuangkannya ke dalam gelas kaca. Karena ayah selalu minum kopi hangat, beliau memakai cangkir mug hitam. Sarapan yang dimakan bersama mengelilingi meja sangatlah lezat.',
      },
      {
        jp: '食事が終わったら、私と妹が皿やコップを洗います。石鹸でよく洗ってから、きれいなタオルで水をふきます。そして、棚の決まった場所にきちんと戻します。お気に入りの皿をわらないように、いつも気をつけています。きれいな道具を使うと、毎日の食事がもっと楽しくなります。',
        id: 'Setelah makan selesai, saya dan adik perempuan mencuci piring dan gelas. Setelah mencucinya bersih dengan sabun, kami mengelap airnya dengan handuk bersih. Lalu, kami mengembalikannya dengan rapi ke tempat yang sudah ditentukan di rak. Agar tidak memecahkan piring favorit, kami selalu berhati-hati. Jika memakai peralatan yang bersih, makan setiap hari menjadi lebih menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: '「私」の茶碗はどんな茶碗ですか。',
        questionId: 'Seperti apakah mangkuk nasi milik "saya"?',
        options: [
          '青くて大きい茶碗',
          '白くて小さい茶碗',
          '黄色い茶碗',
          '猫の絵がついている茶碗',
        ],
        optionsId: [
          'Mangkuk nasi yang biru dan besar',
          'Mangkuk nasi yang putih dan kecil',
          'Mangkuk nasi berwarna kuning',
          'Mangkuk nasi bergambar kucing',
        ],
        answerIdx: 3,
        exp: 'Di paragraf pertama disebutkan "私の茶碗にはかわいい猫の絵がついていて" (Pada mangkuk nasi saya ada gambar kucing yang lucu).',
      },
      {
        questionJp: '朝ご飯のとき、父は何で飲み物を飲みますか。',
        questionId: 'Saat sarapan, ayah minum dengan menggunakan apa?',
        options: [
          '黒いマグカップ',
          'ガラスのコップ',
          '白い茶碗',
          '大きいスプーン',
        ],
        optionsId: [
          'Cangkir mug hitam',
          'Gelas kaca',
          'Mangkuk nasi putih',
          'Sendok besar',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan "父はいつもあたたかいコーヒーを飲むので、黒いマグカップを使います" (Karena ayah selalu minum kopi hangat, beliau memakai cangkir mug hitam).',
      },
      {
        questionJp: '食事が終わったあと、だれが皿を洗いますか。',
        questionId: 'Setelah makan selesai, siapa yang mencuci piring?',
        options: [
          '父と母',
          '私と妹',
          '母と私',
          '家族みんな',
        ],
        optionsId: [
          'Ayah dan ibu',
          'Saya dan adik perempuan',
          'Ibu dan saya',
          'Seluruh keluarga',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga disebutkan "食事が終わったら、私と妹が皿やコップを洗います" (Setelah makan selesai, saya dan adik perempuan mencuci piring dan gelas).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Mencoba Memakai Kimono untuk Pertama Kali',
    titleJp: 'はじめての着物',
    paragraphs: [
      {
        jp: '先週の土曜日、友達のさくらさんと京都へ遊びに行きました。ふだんは洋服ばかり着ていますが、その日ははじめて着物を借りてみました。お店には赤や青、ピンクなど、いろいろな色の着物がありました。私は明るい緑の着物を選び、さくらさんはきれいな赤い着物を選びました。小さいかばんと白い靴下も一緒に借りました。',
        id: 'Hari Sabtu minggu lalu, saya pergi bermain ke Kyoto bersama teman saya, Sakura-san. Biasanya saya hanya memakai pakaian gaya barat, tetapi hari itu untuk pertama kalinya saya mencoba menyewa kimono. Di toko ada kimono berbagai warna seperti merah, biru, dan merah muda. Saya memilih kimono hijau cerah, sedangkan Sakura-san memilih kimono merah yang indah. Kami juga menyewa tas kecil dan kaus kaki putih bersama.',
      },
      {
        jp: 'お店の人がていねいに着物を着せてくれました。いつもは靴をはきますが、着物のときは草履をはきました。最初は少し歩きにくかったですが、だんだん慣れました。外の天気は晴れで、風もすずしくてとても気持ちよかったです。私たちは古い町をゆっくり歩きながら、たくさん話をしました。',
        id: 'Pegawai toko membantu memakaikan kimono dengan rapi. Biasanya saya memakai sepatu, tetapi saat memakai kimono saya memakai sandal tradisional zori. Awalnya agak sulit untuk berjalan, tetapi lama-kelamaan terbiasa. Cuaca di luar cerah, anginnya juga sejuk dan sangat nyaman. Kami banyak mengobrol sambil berjalan pelan-pelan di kota tua.',
      },
      {
        jp: 'お寺の前で、カメラと携帯電話で写真をたくさん撮りました。私はいつも眼鏡をかけていますが、その日は眼鏡を外して撮った写真もあります。夕方五時ごろにお店へ戻って、着物とかばんを返しました。自分の洋服に着替えると、少しさみしい気もちになりました。とてもいい思い出になったので、また秋にも着てみたいです。',
        id: 'Di depan kuil, kami mengambil banyak foto dengan kamera dan ponsel. Saya biasanya selalu memakai kacamata, tetapi hari itu ada juga foto yang diambil sambil melepas kacamata. Sekitar pukul lima sore kami kembali ke toko lalu mengembalikan kimono dan tas. Saat berganti ke pakaian gaya barat sendiri, saya merasa sedikit sedih. Karena menjadi kenangan yang sangat indah, saya ingin mencoba memakainya lagi di musim gugur.',
      },
    ],
    questions: [
      {
        questionJp: '「私」は何色の着物を選びましたか。',
        questionId: 'Kimono warna apa yang dipilih oleh "saya"?',
        options: [
          'きれいな赤い着物',
          '青い着物',
          '明るい緑の着物',
          'ピンクの着物',
        ],
        optionsId: [
          'Kimono merah yang indah',
          'Kimono biru',
          'Kimono hijau cerah',
          'Kimono merah muda',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama disebutkan "私は明るい緑の着物を選び、さくらさんはきれいな赤い着物を選びました" (Saya memilih kimono hijau cerah, dan Sakura-san memilih kimono merah yang indah).',
      },
      {
        questionJp: '二人は何時ごろお店に着物を返しましたか。',
        questionId: 'Kira-kira pukul berapa mereka berdua mengembalikan kimono ke toko?',
        options: [
          '午前十時ごろ',
          '午後三時ごろ',
          '夜七時ごろ',
          '夕方五時ごろ',
        ],
        optionsId: [
          'Sekitar pukul 10 pagi',
          'Sekitar pukul 3 sore',
          'Sekitar pukul 7 malam',
          'Sekitar pukul 5 sore',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga disebutkan "夕方五時ごろにお店へ戻って、着物とかばんを返しました" (Sekitar pukul lima sore kami kembali ke toko dan mengembalikan kimono serta tas).',
      },
      {
        questionJp: 'この話の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi cerita ini?',
        options: [
          '「私」は着物を着たのはこれがはじめてだった',
          'その日は雨が降っていた',
          '二人は靴をはいて町を歩いた',
          '「私」はもう着物を着たくないと思っている',
        ],
        optionsId: [
          'Ini adalah pertama kalinya "saya" memakai kimono',
          'Hari itu turun hujan',
          'Mereka berdua berjalan di kota memakai sepatu',
          '"Saya" berpikir tidak ingin memakai kimono lagi',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama disebutkan "その日ははじめて着物を借りてみました" (Hari itu untuk pertama kalinya saya mencoba menyewa kimono).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Persiapan Barang Sebelum Bepergian',
    titleJp: 'りょこうの前のじゅんび',
    paragraphs: [
      {
        jp: '明日から二泊三日で、北海道へ旅行に行きます。今晩は忘れる物がないように、大きい旅行かばんに荷物を入れました。まず、シャツを三枚、ズボンを二本、それから厚いセーターを一枚入れました。北海道は夜が少し寒いですから、暖かいコートも持って行きます。靴下とハンカチ、小さいタオルも忘れずに入れました。',
        id: 'Mulai besok saya akan pergi berwisata ke Hokkaido selama tiga hari dua malam. Malam ini, supaya tidak ada barang yang terlupa, saya memasukkan barang bawaan ke dalam tas perjalanan yang besar. Pertama, saya memasukkan tiga lembar kemeja, dua celana panjang, dan satu sweter tebal. Karena malam hari di Hokkaido agak dingin, saya juga membawa mantel yang hangat. Kaus kaki, saputangan, dan handuk kecil juga saya masukkan tanpa lupa.',
      },
      {
        jp: 'つぎに、小さいかばんの中に大切な物をまとめました。財布、電車の切符、携帯電話、それから北海道の地図を入れました。旅行先でお腹が痛くなると困りますから、いつもの薬も入れました。雨が降るかもしれませんから、軽い傘もかばんの横に入れました。カメラの電池もよく確認しました。',
        id: 'Selanjutnya, saya merapikan barang-barang penting ke dalam tas kecil. Saya memasukkan dompet, tiket kereta, ponsel, dan peta Hokkaido. Karena akan merepotkan jika sakit perut di tempat wisata, saya juga memasukkan obat yang biasa saya minum. Karena mungkin turun hujan, saya juga menaruh payung ringan di samping tas. Baterai kamera juga sudah saya periksa dengan baik.',
      },
      {
        jp: '準備が全部終わって、時計を見たらもう夜十一時でした。明日は朝六時に起きなければなりません。目覚まし時計を六時に合わせて、ベッドの横に置きました。玄関の前には、歩きやすい靴と旅行かばんを並べました。楽しい旅行になりますようにと思って、早く寝ました。',
        id: 'Setelah semua persiapan selesai dan saya melihat jam, ternyata sudah pukul sebelas malam. Besok saya harus bangun pukul enam pagi. Saya menyetel jam weker pada pukul enam lalu meletakkannya di samping tempat tidur. Di depan pintu masuk, saya menata sepatu yang nyaman untuk berjalan dan tas perjalanan. Sambil berharap perjalanannya menyenangkan, saya tidur lebih awal.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして暖かいコートを持って行きますか。',
        questionId: 'Mengapa ia membawa mantel yang hangat?',
        options: [
          'コートを新しく買ったから',
          '北海道は夜が少し寒いから',
          '友達に貸してほしいと言われたから',
          '雪がたくさん降っているから',
        ],
        optionsId: [
          'Karena baru saja membeli mantel',
          'Karena malam hari di Hokkaido agak dingin',
          'Karena diminta teman untuk meminjamkannya',
          'Karena salju sedang turun lebat',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama disebutkan "北海道は夜が少し寒いですから、暖かいコートも持って行きます" (Karena malam hari di Hokkaido agak dingin, saya juga membawa mantel yang hangat).',
      },
      {
        questionJp: '小さいかばんの中に入れた物はどれですか。',
        questionId: 'Barang manakah yang dimasukkan ke dalam tas kecil?',
        options: [
          'シャツとズボン',
          '厚いセーターとタオル',
          '切符と北海道の地図',
          '目覚まし時計と靴',
        ],
        optionsId: [
          'Kemeja dan celana panjang',
          'Sweter tebal dan handuk',
          'Tiket dan peta Hokkaido',
          'Jam weker dan sepatu',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan "小さいかばんの中に大切な物をまとめました。財布、電車の切符、携帯電話、それから北海道の地図を入れました" (Di dalam tas kecil dimasukkan dompet, tiket kereta, ponsel, dan peta Hokkaido).',
      },
      {
        questionJp: '準備が終わったとき、何時でしたか。',
        questionId: 'Pukul berapa saat persiapan selesai?',
        options: [
          '朝六時',
          '夜九時',
          '夜十時',
          '夜十一時',
        ],
        optionsId: [
          'Pukul 6 pagi',
          'Pukul 9 malam',
          'Pukul 10 malam',
          'Pukul 11 malam',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga disebutkan "準備が全部終わって、時計を見たらもう夜十一時でした" (Setelah semua persiapan selesai dan melihat jam, sudah pukul sebelas malam).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Merapikan Rak Buku dan Meja Belajar',
    titleJp: '本だなとつくえのせいり',
    paragraphs: [
      {
        jp: '日曜日の午後、私は自分の部屋の本棚と机を片づけました。最近、本や雑誌が増えて、机の上がとてもきたなくなっていました。まず、机の上にあった古い新聞と要らない紙を全部集めました。それから、鉛筆や消しゴム、ボールペンを小さい箱の中にしまいました。机の上をきれいにふいたら、とても広くなりました。',
        id: 'Pada Minggu siang, saya merapikan rak buku dan meja belajar di kamar saya sendiri. Akhir-akhir ini, buku dan majalah bertambah banyak sehingga di atas meja menjadi sangat berantakan. Pertama, saya mengumpulkan semua koran lama dan kertas yang tidak perlu di atas meja. Lalu, saya menyimpan pensil, penghapus, dan pulpen ke dalam kotak kecil. Setelah mengelap permukaan meja hingga bersih, mejanya menjadi sangat luas.',
      },
      {
        jp: 'つぎに、本棚の中の物を全部出して整理しました。日本語の辞書と英語の辞書は、すぐ取れるように一番使いやすいだんに置きました。よく読む小説と学校のノートは、真ん中のだんにきれいに並べました。古い雑誌が十冊ぐらいありましたが、もう読まない五冊はひもでしばって玄関に置きました。あとの五冊は、また読みたいので本棚に戻しました。',
        id: 'Selanjutnya, saya mengeluarkan semua barang di dalam rak buku dan merapikannya. Kamus bahasa Jepang dan kamus bahasa Inggris saya letakkan di tingkat yang paling mudah dipakai agar bisa segera diambil. Novel yang sering saya baca dan buku catatan sekolah saya susun rapi di tingkat tengah. Ada sekitar sepuluh majalah lama, tetapi lima majalah yang sudah tidak saya baca saya ikat dengan tali lalu saya letakkan di pintu masuk. Lima majalah sisanya saya kembalikan ke rak buku karena ingin saya baca lagi.',
      },
      {
        jp: '片づけには二時間ぐらいかかりました。終わってから、机の前の椅子に座って冷たいお茶を飲みました。部屋がとても明るくてきれいになったので、気もちがいいです。これからは、本や辞書を使ったらすぐ元の場所に戻そうと思います。きれいな机で、明日からまた勉強を頑張ります。',
        id: 'Merapikan kamar memakan waktu sekitar dua jam. Setelah selesai, saya duduk di kursi di depan meja lalu minum teh dingin. Karena kamar menjadi sangat terang dan bersih, rasanya sangat nyaman. Mulai sekarang, setelah memakai buku atau kamus saya berniat langsung mengembalikannya ke tempat semula. Di meja yang bersih, mulai besok saya akan giat belajar lagi.',
      },
    ],
    questions: [
      {
        questionJp: '鉛筆や消しゴムはどこにしまいましたか。',
        questionId: 'Di mana pensil dan penghapus disimpan?',
        options: [
          '小さい箱の中',
          '本棚の真ん中のだん',
          '玄関の前',
          'かばんのポケット',
        ],
        optionsId: [
          'Di dalam kotak kecil',
          'Di tingkat tengah rak buku',
          'Di depan pintu masuk',
          'Di saku tas',
        ],
        answerIdx: 0,
        exp: 'Di paragraf pertama disebutkan "鉛筆や消しゴム、ボールペンを小さい箱の中にしまいました" (Saya menyimpan pensil, penghapus, dan pulpen ke dalam kotak kecil).',
      },
      {
        questionJp: '古い雑誌はどうしましたか。',
        questionId: 'Apa yang dilakukan terhadap majalah-majalah lama?',
        options: [
          '十冊全部を玄関に置いた',
          '五冊は玄関に置いて、五冊は本棚に戻した',
          '十冊全部を友達にあげた',
          '五冊は机の上に置いて、五冊は捨てた',
        ],
        optionsId: [
          'Kesepuluh majalah diletakkan di pintu masuk',
          'Lima majalah diletakkan di pintu masuk, dan lima majalah dikembalikan ke rak buku',
          'Kesepuluh majalah diberikan kepada teman',
          'Lima majalah diletakkan di meja, dan lima majalah dibuang',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan "もう読まない五冊はひもでしばって玄関に置きました。あとの五冊は、また読みたいので本棚に戻しました" (Lima majalah yang sudah tidak dibaca diletakkan di pintu masuk, lima sisanya dikembalikan ke rak buku).',
      },
      {
        questionJp: '片づけにどのくらい時間がかかりましたか。',
        questionId: 'Berapa lama waktu yang dibutuhkan untuk merapikan?',
        options: [
          '三十分ぐらい',
          '一時間ぐらい',
          '二時間ぐらい',
          '三時間ぐらい',
        ],
        optionsId: [
          'Sekitar 30 menit',
          'Sekitar 1 jam',
          'Sekitar 2 jam',
          'Sekitar 3 jam',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga disebutkan "片づけには二時間ぐらいかかりました" (Merapikan memakan waktu sekitar dua jam).',
      },
    ],
    level: 'hard',
  },
];
