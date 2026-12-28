import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_PLACE_PART2: QuizReadingRaw[] = [
  {
    title: 'Lingkungan Sekitar Apartemen Saya',
    titleJp: 'わたしのアパートのまわり',
    paragraphs: [
      {
        jp: 'わたしは東京の小さい町に住んでいます。わたしのアパートは白い三階だての建物です。アパートから駅まで歩いて五分くらいです。毎朝その駅から電車に乗って会社へ行きます。駅が近いですから、毎日とてもべんりです。',
        id: 'Saya tinggal di sebuah kota kecil di Tokyo. Apartemen saya adalah gedung berlantai tiga berwarna putih. Dari apartemen ke stasiun membutuhkan waktu sekitar lima menit dengan berjalan kaki. Setiap pagi saya naik kereta dari stasiun itu untuk pergi ke kantor. Karena stasiunnya dekat, setiap hari terasa sangat praktis.',
      },
      {
        jp: 'アパートのまえに二十四時間あいているコンビニがあります。わたしは朝ごはんのパンや牛乳をよくそこで買います。コンビニのとなりに小さい本屋もあります。仕事から帰るまえに、ときどき本屋でざっしを見ます。夜は道があかるいですから、ひとりでもあんしんです。',
        id: 'Di depan apartemen ada minimarket yang buka dua puluh empat jam. Saya sering membeli roti dan susu untuk sarapan di sana. Di sebelah minimarket juga ada toko buku kecil. Sebelum pulang dari kantor, kadang-kadang saya melihat majalah di toko buku. Karena jalanannya terang pada malam hari, berjalan sendirian pun terasa aman.',
      },
      {
        jp: 'アパートのうしろにきれいな公園があります。公園には大きい木と小さい池があります。休みの日の朝、わたしはよく公園をさんぽします。天気がいい日はベンチにすわってコーヒーを飲みます。しずかでみどりがおおいですから、わたしはこの町がだいすきです。',
        id: 'Di belakang apartemen ada taman yang indah. Di taman itu ada pohon besar dan kolam kecil. Pada pagi hari libur, saya sering berjalan-jalan di taman. Pada hari yang cerah, saya duduk di bangku dan minum kopi. Karena tenang dan banyak pepohonan hijau, saya sangat menyukai kota ini.',
      },
    ],
    questions: [
      {
        questionJp: 'アパートから駅までどのくらいかかりますか。',
        questionId: 'Berapa lama waktu yang dibutuhkan dari apartemen ke stasiun?',
        options: [
          '歩いて五分くらいかかります。',
          'バスで十分くらいかかります。',
          '自転車で十五分くらいかかります。',
          '歩いて二十分くらいかかります。',
        ],
        optionsId: [
          'Membutuhkan waktu sekitar lima menit dengan berjalan kaki.',
          'Membutuhkan waktu sekitar sepuluh menit dengan bus.',
          'Membutuhkan waktu sekitar lima belas menit dengan sepeda.',
          'Membutuhkan waktu sekitar dua puluh menit dengan berjalan kaki.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama tertulis 「アパートから駅まで歩いて五分くらいです」(Dari apartemen ke stasiun sekitar lima menit dengan berjalan kaki).',
      },
      {
        questionJp: 'コンビニはどこにありますか。',
        questionId: 'Di manakah letak minimarket?',
        options: [
          'アパートのうしろにあります。',
          '駅の二階にあります。',
          'アパートのまえにあります。',
          '公園のなかにあります。',
        ],
        optionsId: [
          'Di belakang apartemen.',
          'Di lantai dua stasiun.',
          'Di depan apartemen.',
          'Di dalam taman.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan 「アパートのまえに二十四時間あいているコンビニがあります」(Di depan apartemen ada minimarket yang buka 24 jam).',
      },
      {
        questionJp: 'わたしは休みの日の朝に公園でなにをしますか。',
        questionId: 'Apa yang saya lakukan di taman pada pagi hari libur?',
        options: [
          '小さい池で魚をとります。',
          'さんぽをしたり、コーヒーを飲んだりします。',
          '友達とテニスのれんしゅうをします。',
          '朝ごはんのパンと牛乳を買います。',
        ],
        optionsId: [
          'Menangkap ikan di kolam kecil.',
          'Berjalan-jalan dan minum kopi.',
          'Berlatih tenis bersama teman.',
          'Membeli roti dan susu untuk sarapan.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga dijelaskan 「休みの日の朝、わたしはよく公園をさんぽします。天気がいい日はベンチにすわってコーヒーを飲みます」(Pada pagi hari libur saya sering berjalan-jalan di taman, dan pada hari cerah duduk di bangku minum kopi).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Baru Pindah ke Apartemen Baru',
    titleJp: '新しいアパートへのひっこし',
    paragraphs: [
      {
        jp: 'せんしゅうの日曜日に、わたしは新しいアパートへひっこしました。まえの部屋はすこしふるくてくらかったです。今度のアパートは去年できたばかりですから、とてもきれいです。部屋はすこしせまいですが、わたしひとりにはじゅうぶんです。まどが大きくて、朝からあたたかい日がはいります。',
        id: 'Pada hari Minggu minggu lalu, saya pindah ke apartemen baru. Kamar saya sebelumnya agak tua dan gelap. Karena apartemen kali ini baru selesai dibangun tahun lalu, tempatnya sangat bersih. Kamarnya sedikit sempit, tetapi cukup untuk saya sendiri. Jendelanya besar sehingga sinar matahari yang hangat masuk sejak pagi.',
      },
      {
        jp: 'ひっこしの日は、大学の友達のたなかさんがてつだってくれました。ふたりでおもいにもつや本だなを部屋にはこびました。午後に新しいつくえとベッドをおきました。それから、ちかくのスーパーで皿やコップを買いました。よるはつかれましたから、二人でラーメンを食べに行きました。',
        id: 'Pada hari kepindahan, teman universitas saya, Tanaka, membantu saya. Kami berdua mengangkat barang-barang berat dan rak buku ke dalam kamar. Pada sore hari kami meletakkan meja baru dan tempat tidur. Setelah itu, saya membeli piring dan gelas di supermarket dekat sini. Karena malamnya kami lelah, kami berdua pergi makan ramen.',
      },
      {
        jp: 'あたらしい部屋は台所もきれいですから、まいにち料理をするのがたのしいです。となりの部屋の人もとてもしんせつな人です。きのう、あたらしい部屋に小さい花をかざりました。まだカーテンを買っていませんから、今週の土曜日に買いに行きます。ここで新しい生活がはじまって、とてもうれしいです。',
        id: 'Karena dapur di kamar baru ini juga bersih, memasak setiap hari menjadi menyenangkan. Orang di kamar sebelah juga sangat ramah. Kemarin saya menghias kamar baru dengan bunga kecil. Karena saya belum membeli tirai, saya akan pergi membelinya pada hari Sabtu minggu ini. Saya sangat senang kehidupan baru dimulai di sini.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしの新しい部屋はどんな部屋ですか。',
        questionId: 'Kamar seperti apakah kamar baru saya?',
        options: [
          'とても広くて、まえの部屋よりふるいです。',
          'まどが小さくて、すこしくらいです。',
          '台所がありませんが、とてもきれいです。',
          'すこしせまいですが、きれいで明るいです。',
        ],
        optionsId: [
          'Sangat luas dan lebih tua daripada kamar sebelumnya.',
          'Jendelanya kecil dan agak gelap.',
          'Tidak ada dapur, tetapi sangat bersih.',
          'Sedikit sempit, tetapi bersih dan terang.',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebutkan 「とてもきれいです。部屋はすこしせまいですが... まどが大きくて、朝からあたたかい日がはいります」(Sangat bersih, agak sempit, jendela besar sehingga matahari hangat masuk).',
      },
      {
        questionJp: 'ひっこしの日に、わたしとたなかさんはよるになにをしましたか。',
        questionId: 'Pada hari pindahan, apa yang dilakukan saya dan Tanaka pada malam hari?',
        options: [
          '二人でラーメンを食べに行きました。',
          '二人で新しいカーテンを買いに行きました。',
          'となりの部屋の人とパーティーをしました。',
          '部屋で晩ごはんを作りました。',
        ],
        optionsId: [
          'Pergi makan ramen berdua.',
          'Pergi membeli tirai baru berdua.',
          'Mengadakan pesta dengan orang kamar sebelah.',
          'Membuat makan malam di kamar.',
        ],
        answerIdx: 0,
        exp: 'Di akhir paragraf kedua tertulis 「よるはつかれましたから、二人でラーメンを食べに行きました」(Karena malamnya lelah, kami berdua pergi makan ramen).',
      },
      {
        questionJp: 'わたしは今週の土曜日にどこへ行きますか。',
        questionId: 'Ke mana saya akan pergi pada hari Sabtu minggu ini?',
        options: [
          'たなかさんの部屋へ遊びに行きます。',
          'まえのアパートへにもつをとりにいきます。',
          'カーテンを買いに行きます。',
          '花屋へ小さい花を買いに行きます。',
        ],
        optionsId: [
          'Pergi bermain ke kamar Tanaka.',
          'Pergi mengambil barang ke apartemen lama.',
          'Pergi membeli tirai.',
          'Pergi ke toko bunga untuk membeli bunga kecil.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「まだカーテンを買っていませんから、今週の土曜日に買いに行きます」(Karena belum membeli tirai, Sabtu minggu ini saya akan pergi membelinya).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Perbedaan Rumah Tradisional Jepang dan Rumah di Negara Asal',
    titleJp: '日本の古い家とわたしの国の家',
    paragraphs: [
      {
        jp: 'わたしはインドネシアから来た留学生のディナです。せんげつ、日本の友達のやまもとさんの家に遊びに行きました。やまもとさんの家はふるくてりっぱな日本の家です。入口でくつをぬいで、スリッパをはいて中に入りました。わたしの国の家でもくつをぬぎますから、それはおなじだと思いました。',
        id: 'Saya Dina, mahasiswi asing yang datang dari Indonesia. Bulan lalu saya pergi bermain ke rumah teman Jepang saya, Yamamoto. Rumah Yamamoto adalah rumah tradisional Jepang yang tua dan megah. Di pintu masuk saya melepas sepatu, lalu memakai sandal rumah dan masuk ke dalam. Karena di rumah negara saya juga melepas sepatu, saya pikir hal itu sama.',
      },
      {
        jp: 'しかし、部屋の中はわたしの国の家とずいぶんちがいました。やまもとさんの家にはたたみの部屋がありました。たたみはとてもいいにおいがして、すわると気もちよかったです。ふすまをあけると、となりの部屋とつながってひろくなります。わたしの国の家にはたたみがなくて、いつもいすやソファにすわります。',
        id: 'Akan tetapi, bagian dalam ruangan sangat berbeda dengan rumah di negara saya. Di rumah Yamamoto ada ruangan beralas tatami. Tatami berbau sangat harum dan terasa nyaman saat diduduki. Ketika pintu geser fusuma dibuka, ruangan terhubung dengan kamar sebelah sehingga menjadi luas. Di rumah negara saya tidak ada tatami, dan kami selalu duduk di kursi atau sofa.',
      },
      {
        jp: 'また、おふろとトイレがべつべつの部屋になっていました。日本の家のおふろはふかくて、あたたかいおゆに入ることができます。わたしの国は一年中あついですから、たいていシャワーをつかいます。やまもとさんのお母さんがたてたお茶をたたみの部屋で飲みました。日本の家のよさがわかって、とてもいいけいけんになりました。',
        id: 'Selain itu, kamar mandi dan toilet berada di ruangan yang terpisah. Bak mandi di rumah Jepang dalam dan kita bisa berendam di air hangat. Karena negara saya panas sepanjang tahun, biasanya kami memakai pancuran (shower). Saya minum teh yang diseduh oleh ibu Yamamoto di ruang tatami. Saya jadi mengerti keunggulan rumah Jepang dan itu menjadi pengalaman yang sangat berkesan.',
      },
    ],
    questions: [
      {
        questionJp: 'ディナさんが日本の家と自分の国の家でおなじだと思ったことはなんですか。',
        questionId: 'Hal apa yang menurut Dina sama antara rumah Jepang dan rumah di negaranya?',
        options: [
          'たたみの部屋があることです。',
          '入口でくつをぬぐことです。',
          'ふかいおふろに入ることです。',
          'ふすまをあけて部屋をひろくすることです。',
        ],
        optionsId: [
          'Ada ruangan beralas tatami.',
          'Melepas sepatu di pintu masuk.',
          'Berendam di bak mandi yang dalam.',
          'Membuka fusuma agar ruangan menjadi luas.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyatakan 「入口でくつをぬいで... わたしの国の家でもくつをぬぎますから、それはおなじだと思いました」(Di pintu masuk melepas sepatu... di rumah negara saya juga melepas sepatu, jadi saya pikir itu sama).',
      },
      {
        questionJp: 'ディナさんの国の家についてあっているのはどれですか。',
        questionId: 'Manakah yang benar tentang rumah di negara Dina?',
        options: [
          'どの部屋にもたたみがあります。',
          'おふろがふかくて、毎日おゆに入ります。',
          '入口でくつをはいたまま入ります。',
          'いすやソファにすわって、たいていシャワーをつかいます。',
        ],
        optionsId: [
          'Di setiap ruangan ada tatami.',
          'Bak mandinya dalam dan setiap hari berendam air hangat.',
          'Masuk dengan tetap memakai sepatu di pintu masuk.',
          'Duduk di kursi atau sofa dan biasanya menggunakan shower.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua dan ketiga menjelaskan 「いつもいすやソファにすわります」(selalu duduk di kursi/sofa) dan 「たいていシャワーをつかいます」(biasanya menggunakan shower).',
      },
      {
        questionJp: 'ディナさんはやまもとさんの家でなにをしましたか。',
        questionId: 'Apa yang dilakukan Dina di rumah Yamamoto?',
        options: [
          'たたみの部屋でお茶を飲みました。',
          'やまもとさんのお母さんと料理を作りました。',
          'おふろのそうじをてつだいました。',
          '庭でインドネシアの歌をうたいました。',
        ],
        optionsId: [
          'Minum teh di ruang tatami.',
          'Memasak bersama ibu Yamamoto.',
          'Membantu membersihkan kamar mandi.',
          'Menyanyikan lagu Indonesia di taman.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyebutkan 「やまもとさんのお母さんがたてたお茶をたたみの部屋で飲みました」(Saya minum teh yang dibuat ibu Yamamoto di ruang tatami).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Aturan Membuang Sampah dan Ketenangan di Apartemen',
    titleJp: 'アパートのルール',
    paragraphs: [
      {
        jp: 'わたしが住んでいるアパートには大切なルールがいくつかあります。いちばん大切なのはごみの出し方です。もえるごみは火曜日と金曜日の朝八時までに出します。びんやかん、ペットボトルは水曜日の朝に出さなければなりません。ごみを出す場所はアパートの入口のよこにあります。',
        id: 'Di apartemen tempat saya tinggal ada beberapa aturan penting. Yang paling penting adalah cara membuang sampah. Sampah yang dapat dibakar dibuang pada hari Selasa dan Jumat sebelum pukul delapan pagi. Botol kaca, kaleng, dan botol plastik harus dibuang pada hari Rabu pagi. Tempat membuang sampah berada di samping pintu masuk apartemen.',
      },
      {
        jp: '夜のごみ出しはだめですから、かならず朝のきまった時間に出します。また、ごみをちゃんとわけないと、もっていってもらえません。わたしはまえにまちがえて、木曜日にペットボトルを出してしまいました。そのとき、かんりにんさんがやさしくルールをおしえてくれました。それからはカレンダーを見て、まちがえないようにしています。',
        id: 'Membuang sampah pada malam hari tidak diperbolehkan, jadi harus selalu dibuang pada waktu pagi yang ditentukan. Selain itu, jika sampah tidak dipilah dengan benar, sampah tidak akan diangkut. Sebelumnya saya pernah salah membuang botol plastik pada hari Kamis. Saat itu, pengelola apartemen dengan ramah memberi tahu aturannya kepada saya. Sejak saat itu saya melihat kalender agar tidak salah lagi.',
      },
      {
        jp: 'ごみのほかに、音のルールもあります。このアパートでは夜十時から朝七時までしずかにしなければなりません。夜おそくせんたくきをつかったり、大きい音で音楽を聞いたりしてはいけません。友達を部屋によぶときも、大きいこえで話さないように気をつけています。みんながルールをまもっていますから、このアパートはとても住みやすいです。',
        id: 'Selain sampah, ada juga aturan mengenai suara. Di apartemen ini kita harus tenang dari pukul sepuluh malam hingga pukul tujuh pagi. Kita tidak boleh menggunakan mesin cuci larut malam atau mendengarkan musik dengan suara keras. Ketika mengundang teman ke kamar pun, saya berhati-hati agar tidak berbicara dengan suara keras. Karena semua orang mematuhi aturan, apartemen ini sangat nyaman untuk ditinggali.',
      },
    ],
    questions: [
      {
        questionJp: 'このアパートでもえるごみはいつ出しますか。',
        questionId: 'Kapan sampah yang dapat dibakar dibuang di apartemen ini?',
        options: [
          '月曜日と木曜日の朝に出します。',
          '水曜日の夜八時までに出します。',
          '火曜日と金曜日の朝八時までに出します。',
          '毎日いつでも出すことができます。',
        ],
        optionsId: [
          'Dibuang pada hari Senin dan Kamis pagi.',
          'Dibuang pada hari Rabu sebelum jam delapan malam.',
          'Dibuang pada hari Selasa dan Jumat sebelum jam delapan pagi.',
          'Bisa dibuang kapan saja setiap hari.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyatakan 「もえるごみは火曜日と金曜日の朝八時までに出します」(Sampah yang dapat dibakar dibuang Selasa dan Jumat sebelum pukul delapan pagi).',
      },
      {
        questionJp: 'わたしはまえにどんなまちがいをしましたか。',
        questionId: 'Kesalahan apa yang pernah saya lakukan sebelumnya?',
        options: [
          '夜十一時にせんたくきをつかいました。',
          '木曜日にペットボトルを出しました。',
          '入口のまえにくつをおきました。',
          '火曜日の午後にびんとかんを出しました。',
        ],
        optionsId: [
          'Menggunakan mesin cuci pada jam sebelas malam.',
          'Membuang botol plastik pada hari Kamis.',
          'Meletakkan sepatu di depan pintu masuk.',
          'Membuang botol kaca dan kaleng pada Selasa sore.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua tertulis 「わたしはまえにまちがえて、木曜日にペットボトルを出してしまいました」(Sebelumnya saya salah membuang botol plastik pada hari Kamis).',
      },
      {
        questionJp: 'このアパートの音のルールについてあっているのはどれですか。',
        questionId: 'Manakah yang sesuai mengenai aturan suara di apartemen ini?',
        options: [
          '夜九時から朝八時までテレビを見てはいけません。',
          '友達を部屋によんではいけません。',
          '朝六時に大きい音で音楽を聞いてもいいです。',
          '夜十時から朝七時までしずかにしなければなりません。',
        ],
        optionsId: [
          'Dari jam sembilan malam sampai jam delapan pagi tidak boleh menonton TV.',
          'Tidak boleh mengundang teman ke kamar.',
          'Boleh mendengarkan musik dengan suara keras pada jam enam pagi.',
          'Harus tenang dari jam sepuluh malam sampai jam tujuh pagi.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyatakan 「このアパートでは夜十時から朝七時までしずかにしなければなりません」(Di apartemen ini harus tenang dari jam sepuluh malam hingga jam tujuh pagi).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Fasilitas Umum di Sekitar Stasiun Kota',
    titleJp: 'わたしの町の駅のまわり',
    paragraphs: [
      {
        jp: 'わたしが住んでいるさくら町の駅のまわりには、いろいろなたてものがあります。駅の北口を出ると、すぐまえに広い広場とバスていがあります。広場の右がわに大きい郵便局と銀行がならんでいます。郵便局は平日だけあいていますが、銀行のＡＴＭは日曜日もつかえます。わたしはよくここで手紙を出したり、お金をおろしたりします。',
        id: 'Di sekitar stasiun kota Sakura tempat saya tinggal terdapat bermacam-macam bangunan. Saat keluar dari pintu utara stasiun, tepat di depannya ada alun-alun luas dan halte bus. Di sebelah kanan alun-alun berjajar kantor pos besar dan bank. Kantor pos hanya buka pada hari kerja, tetapi ATM bank bisa digunakan juga pada hari Minggu. Saya sering mengirim surat dan mengambil uang di sini.',
      },
      {
        jp: '駅の南口には市の図書館と大きい病院があります。図書館は駅から歩いて三分くらいです。一階に子どもの本の部屋があって、二階に大人向けの部屋があります。病院は図書館のむかいにあって、とてもあたらしいです。去年わたしがかぜをひいたときも、この病院に行きました。',
        id: 'Di pintu selatan stasiun ada perpustakaan kota dan rumah sakit besar. Perpustakaan berjarak sekitar tiga menit jalan kaki dari stasiun. Di lantai satu ada ruang buku anak-anak, dan di lantai dua ada ruang untuk orang dewasa. Rumah sakit berada di seberang perpustakaan dan sangat baru. Tahun lalu ketika saya masuk angin pun, saya pergi ke rumah sakit ini.',
      },
      {
        jp: 'また、駅から五分くらいのところに市役所とけいさつしょがあります。わたしは日本へ来たばかりのとき、市役所へ行ってじゅうしょをとうろくしました。市役所の人はとてもしんせつで、ゆっくりせつめいしてくれました。駅のまわりに必要なたてものがぜんぶそろっています。だから、さくら町はだれにとっても住みやすい町だと思います。',
        id: 'Selain itu, sekitar lima menit dari stasiun ada balai kota dan kantor polisi. Ketika baru datang ke Jepang, saya pergi ke balai kota untuk mendaftarkan alamat. Pegawai balai kota sangat ramah dan menjelaskan dengan perlahan kepada saya. Di sekitar stasiun semua bangunan yang diperlukan tersedia lengkap. Oleh karena itu, menurut saya kota Sakura adalah kota yang nyaman ditinggali bagi siapa saja.',
      },
    ],
    questions: [
      {
        questionJp: '駅の北口の広場の右がわになにがありますか。',
        questionId: 'Apa yang ada di sebelah kanan alun-alun pintu keluar utara stasiun?',
        options: [
          '郵便局と銀行があります。',
          '市の図書館と大きい病院があります。',
          '市役所とけいさつしょがあります。',
          '大きいスーパーと映画館があります。',
        ],
        optionsId: [
          'Ada kantor pos dan bank.',
          'Ada perpustakaan kota dan rumah sakit besar.',
          'Ada balai kota dan kantor polisi.',
          'Ada supermarket besar dan bioskop.',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan 「駅の北口を出ると、すぐまえに広い広場とバスていがあります。広場の右がわに大きい郵便局と銀行がならんでいます」(Di sebelah kanan alun-alun pintu utara berjajar kantor pos besar dan bank).',
      },
      {
        questionJp: '大きい病院はどこにありますか。',
        questionId: 'Di manakah letak rumah sakit besar?',
        options: [
          '郵便局のとなりにあります。',
          '市役所のうしろにあります。',
          'バスていのまえにあります。',
          '図書館のむかいにあります。',
        ],
        optionsId: [
          'Di sebelah kantor pos.',
          'Di belakang balai kota.',
          'Di depan halte bus.',
          'Di seberang perpustakaan.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menjelaskan 「病院は図書館のむかいにあって、とてもあたらしいです」(Rumah sakit berada di seberang perpustakaan dan sangat baru).',
      },
      {
        questionJp: 'わたしは日本へ来たばかりのとき、市役所へ行ってなにをしましたか。',
        questionId: 'Ketika baru datang ke Jepang, saya pergi ke balai kota untuk melakukan apa?',
        options: [
          '新しい本をかりました。',
          'じゅうしょをとうろくしました。',
          '国へ手紙を出しました。',
          'お医者さんにみてもらいました。',
        ],
        optionsId: [
          'Meminjam buku baru.',
          'Mendaftarkan alamat.',
          'Mengirim surat ke negara asal.',
          'Memeriksakan diri ke dokter.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan 「わたしは日本へ来たばかりのとき、市役所へ行ってじゅうしょをとうろくしました」(Saat baru datang ke Jepang, saya pergi ke balai kota untuk mendaftarkan alamat).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Mengundang Teman Makan Siang di Apartemen',
    titleJp: 'アパートで友達と昼ごはん',
    paragraphs: [
      {
        jp: 'きのうは土曜日でしたから、わたしは学校の友達を二人アパートによびました。来たのは韓国のキムさんと、日本のさとうさんです。二人は午前十一時ごろに駅に着きました。わたしは駅のまえまでむかえに行きました。アパートまでいっしょに歩きながら、いろいろ話しました。',
        id: 'Karena kemarin hari Sabtu, saya mengundang dua orang teman sekolah ke apartemen. Yang datang adalah Kim dari Korea dan Sato dari Jepang. Mereka berdua tiba di stasiun sekitar pukul sebelas pagi. Saya pergi menjemput mereka sampai ke depan stasiun. Sambil berjalan bersama ke apartemen, kami mengobrol banyak hal.',
      },
      {
        jp: 'アパートに着いてから、わたしはすぐ昼ごはんのじゅんびをしました。キムさんはサラダを作ってくれて、さとうさんはテーブルをふいてくれました。わたしが作ったのはインドネシアのやきめしととりにくのスープです。キムさんはおみやげにおいしいケーキをもってきてくれました。十二時半ごろにみんなで「いただきます」と言って食べはじめました。',
        id: 'Setelah tiba di apartemen, saya segera menyiapkan makan siang. Kim membuatkan salad dan Sato mengelap meja untuk saya. Yang saya masak adalah nasi goreng Indonesia dan sup ayam. Kim membawa kue yang enak sebagai oleh-oleh. Sekitar pukul setengah satu siang kami semua mengucapkan "itadakimasu" lalu mulai makan.',
      },
      {
        jp: '二人はわたしの料理を食べて、「とてもおいしいです」と言いました。わたしはとてもうれしかったです。昼ごはんのあとで、コーヒーを入れながらキムさんのケーキを食べました。それから、みんなで国のしゃしんを見たり、ゲームをしたりしました。夕方五時ごろ二人は帰りましたが、とてもたのしい一日でした。',
        id: 'Mereka berdua mencicipi masakan saya dan berkata, "Sangat enak." Saya merasa sangat senang. Setelah makan siang, sambil menyeduh kopi kami makan kue dari Kim. Setelah itu, kami semua melihat foto-foto negara masing-masing dan bermain gim. Sekitar pukul lima sore mereka berdua pulang, tetapi itu adalah hari yang sangat menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは午前十一時ごろどこへ行きましたか。',
        questionId: 'Ke mana saya pergi sekitar pukul sebelas pagi?',
        options: [
          'スーパーへケーキを買いに行きました。',
          '学校の教室へ本をとりに行きました。',
          '駅のまえへ友達をむかえに行きました。',
          'キムさんのアパートへ遊びに行きました。',
        ],
        optionsId: [
          'Pergi ke supermarket untuk membeli kue.',
          'Pergi ke ruang kelas sekolah untuk mengambil buku.',
          'Pergi ke depan stasiun untuk menjemput teman.',
          'Pergi bermain ke apartemen Kim.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama tertulis 「二人は午前十一時ごろに駅に着きました。わたしは駅のまえまでむかえに行きました」(Mereka berdua tiba di stasiun sekitar jam sebelas pagi. Saya pergi menjemput ke depan stasiun).',
      },
      {
        questionJp: '昼ごはんのじゅんびで、さとうさんはなにをしましたか。',
        questionId: 'Saat persiapan makan siang, apa yang dilakukan Sato?',
        options: [
          'テーブルをふきました。',
          'サラダを作りました。',
          'とりにくのスープを作りました。',
          'ケーキを買ってきました。',
        ],
        optionsId: [
          'Mengelap meja.',
          'Membuat salad.',
          'Membuat sup ayam.',
          'Membeli dan membawa kue.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyebutkan 「キムさんはサラダを作ってくれて、さとうさんはテーブルをふいてくれました」(Kim membuat salad, dan Sato mengelap meja).',
      },
      {
        questionJp: '昼ごはんのあとで、みんなはなにをしましたか。',
        questionId: 'Setelah makan siang, apa yang dilakukan mereka semua?',
        options: [
          '駅のまえの公園へさんぽに行きました。',
          '日本語のしゅくだいをいっしょにしました。',
          '映画館へ行って映画を見ました。',
          'ケーキを食べて、しゃしんを見たりゲームをしたりしました。',
        ],
        optionsId: [
          'Pergi berjalan-jalan ke taman depan stasiun.',
          'Mengerjakan PR bahasa Jepang bersama.',
          'Pergi ke bioskop untuk menonton film.',
          'Makan kue, melihat foto, dan bermain gim.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyebutkan 「昼ごはんのあとで、コーヒーを入れながらキムさんのケーキを食べました。それから、みんなで国のしゃしんを見たり、ゲームをしたりしました」(Setelah makan siang, makan kue Kim sambil minum kopi, lalu melihat foto dan bermain gim).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Denah Gedung Pertemuan Kota',
    titleJp: '市民会館のあんない',
    paragraphs: [
      {
        jp: 'わたしの町には「みどり市民会館」という大きい建物があります。この建物は一階から四階まであります。一階にはうけつけと広いロビー、それに小さいカフェがあります。うけつけのよこにエレベーターとトイレがあります。ロビーにはいすがたくさんありますから、だれでも自由に休むことができます。',
        id: 'Di kota saya ada gedung besar bernama "Balai Warga Midori". Gedung ini memiliki lantai satu sampai lantai empat. Di lantai satu ada meja resepsionis, lobi yang luas, serta kafe kecil. Di samping resepsionis ada lift dan toilet. Karena di lobi ada banyak kursi, siapa pun boleh beristirahat dengan bebas.',
      },
      {
        jp: '二階には三つの会議室とパソコンの部屋があります。小さい会議室は十人くらい、大きい会議室は五十人くらい入ることができます。三階はぜんぶ大きいホールになっていて、コンサートやスピーチ大会がひらかれます。ホールの中には三百人すわることができます。らいしゅうの日曜日には、ここで留学生のスピーチ大会があります。',
        id: 'Di lantai dua ada tiga ruang rapat dan ruang komputer. Ruang rapat kecil bisa menampung sekitar sepuluh orang, sedangkan ruang rapat besar sekitar lima puluh orang. Lantai tiga seluruhnya merupakan aula besar tempat konser dan lomba pidato diadakan. Di dalam aula bisa diduduki tiga ratus orang. Pada hari Minggu minggu depan, akan diadakan lomba pidato mahasiswa asing di sini.',
      },
      {
        jp: '四階には料理教室の部屋と、日本語をべんきょうする部屋があります。わたしは毎週水曜日の夜に四階へ行って、ボランティアの先生と日本語を話します。四階にはあかるいレストランもあって、町のけしきを見ながら食事ができます。市民会館は月曜日が休みで、午前九時から午後九時まであいています。とてもべんりですから、町の人が毎日たくさん来ます。',
        id: 'Di lantai empat ada ruang kelas memasak dan ruang belajar bahasa Jepang. Setiap Rabu malam saya pergi ke lantai empat untuk berbicara bahasa Jepang bersama guru sukarelawan. Di lantai empat juga ada restoran yang terang sehingga kita bisa makan sambil melihat pemandangan kota. Balai warga libur pada hari Senin, dan buka dari pukul sembilan pagi sampai pukul sembilan malam. Karena sangat praktis, banyak warga kota yang datang setiap hari.',
      },
    ],
    questions: [
      {
        questionJp: '留学生のスピーチ大会は何階でありますか。',
        questionId: 'Di lantai berapakah lomba pidato mahasiswa asing diadakan?',
        options: [
          '一階のロビーであります。',
          '三階の大きいホールであります。',
          '二階の大きい会議室であります。',
          '四階の日本語の部屋であります。',
        ],
        optionsId: [
          'Di lobi lantai satu.',
          'Di aula besar lantai tiga.',
          'Di ruang rapat besar lantai dua.',
          'Di ruang bahasa Jepang lantai empat.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyatakan 「三階はぜんぶ大きいホールになっていて、コンサートやスピーチ大会がひらかれます... らいしゅうの日曜日には、ここで留学生のスピーチ大会があります」(Lantai tiga adalah aula besar, dan Minggu depan lomba pidato mahasiswa asing diadakan di sini).',
      },
      {
        questionJp: '四階にはなにがありますか。',
        questionId: 'Ada apa sajakah di lantai empat?',
        options: [
          'うけつけとカフェとトイレがあります。',
          '三つの会議室とパソコンの部屋があります。',
          '料理教室と日本語の部屋とレストランがあります。',
          '三百人入れる大きいホールがあります。',
        ],
        optionsId: [
          'Ada resepsionis, kafe, dan toilet.',
          'Ada tiga ruang rapat dan ruang komputer.',
          'Ada kelas memasak, ruang bahasa Jepang, dan restoran.',
          'Ada aula besar berkapasitas tiga ratus orang.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menjelaskan 「四階には料理教室の部屋と、日本語をべんきょうする部屋があります... 四階にはあかるいレストランもあって」(Di lantai empat ada ruang kelas memasak, ruang belajar bahasa Jepang, dan restoran).',
      },
      {
        questionJp: '市民会館についてあっているのはどれですか。',
        questionId: 'Manakah yang sesuai mengenai Balai Warga?',
        options: [
          '月曜日が休みで、午後九時まであいています。',
          '毎日午前八時から午後十時まであいています。',
          '一階に大きいレストランがあります。',
          'わたしは毎週土曜日に四階へ日本語をべんきょうしに行きます。',
        ],
        optionsId: [
          'Libur pada hari Senin dan buka sampai jam sembilan malam.',
          'Buka setiap hari dari jam delapan pagi sampai jam sepuluh malam.',
          'Di lantai satu ada restoran besar.',
          'Saya pergi ke lantai empat setiap Sabtu untuk belajar bahasa Jepang.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis 「市民会館は月曜日が休みで、午前九時から午後九時まであいています」(Balai warga libur hari Senin dan buka dari jam 9 pagi sampai jam 9 malam).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Rencana Wisata Tiga Hari ke Kyoto',
    titleJp: '三日間の京都旅行のよてい',
    paragraphs: [
      {
        jp: 'らいげつの休みに、わたしは友達のありさんと京都へ旅行に行きます。旅行は金曜日から日曜日までの三日間です。東京駅から新幹線に乗って、二時間ちょっとで京都駅に着きます。ホテルは京都駅のすぐ近くにもうよやくしました。はじめての京都ですから、二人ともとてもたのしみにしています。',
        id: 'Pada libur bulan depan, saya akan pergi berwisata ke Kyoto bersama teman saya, Ari. Perjalanan berlangsung selama tiga hari dari hari Jumat sampai hari Minggu. Kami naik Shinkansen dari Stasiun Tokyo dan tiba di Stasiun Kyoto dalam waktu dua jam lebih sedikit. Kami sudah memesan hotel tepat di dekat Stasiun Kyoto. Karena ini pertama kalinya ke Kyoto, kami berdua sangat menantikannya.',
      },
      {
        jp: '一日目の金曜日は、午前中にホテルへにもつをおきます。それから、バスに乗ってゆうめいな清水寺へ行くよていです。お寺のまわりの古い道を歩いて、おみやげを見たいです。よるは川のちかくのレストランで京都の料理を食べます。二日目の土曜日は、朝早くおきて金閣寺とあらしやまへ行きます。',
        id: 'Pada hari pertama, hari Jumat, pagi hari kami akan menaruh barang bawaan di hotel. Setelah itu, rencananya kami naik bus menuju Kuil Kiyomizudera yang terkenal. Kami ingin berjalan di jalan tua sekitar kuil dan melihat oleh-oleh. Pada malam hari kami akan makan masakan Kyoto di restoran dekat sungai. Pada hari kedua, hari Sabtu, kami bangun pagi-pagi lalu pergi ke Kinkakuji dan Arashiyama.',
      },
      {
        jp: 'あらしやまではきれいな竹の林を見て、しゃしんをたくさんとるつもりです。午後は抹茶のアイスクリームを食べながらすこし休みます。三日目の日曜日は、朝ごはんのあとで京都の大きい市場へ行きます。そこで家族と学校の友達におかしを買います。そして、午後四時の新幹線で東京へ帰ります。',
        id: 'Di Arashiyama kami berencana melihat hutan bambu yang indah dan mengambil banyak foto. Sore harinya kami beristirahat sebentar sambil makan es krim matcha. Pada hari ketiga, hari Minggu, setelah sarapan kami pergi ke pasar besar di Kyoto. Di sana kami akan membeli camilan untuk keluarga dan teman sekolah. Lalu, kami pulang ke Tokyo naik Shinkansen pukul empat sore.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしとありさんはどうやって京都へ行きますか。',
        questionId: 'Bagaimana cara saya dan Ari pergi ke Kyoto?',
        options: [
          '夜行バスで行きます。',
          'ひこうきで行きます。',
          'ありさんの車で行きます。',
          '東京駅から新幹線で行きます。',
        ],
        optionsId: [
          'Pergi naik bus malam.',
          'Pergi naik pesawat terbang.',
          'Pergi naik mobil Ari.',
          'Pergi naik Shinkansen dari Stasiun Tokyo.',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebutkan 「東京駅から新幹線に乗って、二時間ちょっとで京都駅に着きます」(Naik Shinkansen dari Stasiun Tokyo dan tiba di Stasiun Kyoto dalam dua jam lebih sedikit).',
      },
      {
        questionJp: '二日目の土曜日にどこへ行きますか。',
        questionId: 'Ke mana mereka pergi pada hari kedua, hari Sabtu?',
        options: [
          '清水寺と京都の大きい市場へ行きます。',
          '金閣寺とあらしやまへ行きます。',
          '川のちかくのレストランと美術館へ行きます。',
          '東京駅とあたらしいホテルへ行きます。',
        ],
        optionsId: [
          'Pergi ke Kiyomizudera dan pasar besar Kyoto.',
          'Pergi ke Kinkakuji dan Arashiyama.',
          'Pergi ke restoran dekat sungai dan museum seni.',
          'Pergi ke Stasiun Tokyo dan hotel baru.',
        ],
        answerIdx: 1,
        exp: 'Di akhir paragraf kedua tertulis 「二日目の土曜日は、朝早くおきて金閣寺とあらしやまへ行きます」(Pada hari kedua, Sabtu, bangun pagi lalu pergi ke Kinkakuji dan Arashiyama).',
      },
      {
        questionJp: '三日目の日曜日のよていについてあっているのはどれですか。',
        questionId: 'Manakah yang sesuai mengenai rencana hari ketiga, hari Minggu?',
        options: [
          '朝早く清水寺へ行ってしゃしんをとります。',
          'ホテルのまえで抹茶のアイスクリームを食べます。',
          '市場でおかしを買って、午後四時の新幹線で帰ります。',
          '午後四時に京都の大きい市場へ買い物に行きます。',
        ],
        optionsId: [
          'Pergi ke Kiyomizudera pagi-pagi dan mengambil foto.',
          'Makan es krim matcha di depan hotel.',
          'Membeli camilan di pasar lalu pulang dengan Shinkansen jam empat sore.',
          'Pergi berbelanja ke pasar besar Kyoto pada jam empat sore.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyatakan 「三日目の日曜日は、朝ごはんのあとで京都の大きい市場へ行きます。そこで家族と学校の友達におかしを買います。そして、午後四時の新幹線で東京へ帰ります」(Pergi ke pasar membeli camilan lalu pulang naik Shinkansen jam empat sore).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Mengunjungi Kuil Tua dan Mengambil Foto',
    titleJp: '古いお寺と美しいけしき',
    paragraphs: [
      {
        jp: 'せんしゅうの土曜日、わたしはカメラをもって鎌倉の古いお寺へ行きました。鎌倉は東京から電車で一時間くらいです。その日はよくはれていて、そらがとてもあおかったです。駅のちかくから歩いて十五分くらいでお寺に着きました。お寺は小さい山の上にあって、とてもしずかでした。',
        id: 'Sabtu minggu lalu, saya membawa kamera dan pergi ke sebuah kuil tua di Kamakura. Kamakura berjarak sekitar satu jam dengan kereta dari Tokyo. Hari itu cuaca sangat cerah dan langitnya sangat biru. Dengan berjalan kaki sekitar lima belas menit dari dekat stasiun, saya tiba di kuil. Kuil itu terletak di atas bukit kecil dan sangat tenang.',
      },
      {
        jp: 'お寺の入口には大きい赤い門がありました。門をとおると、ながい石のかいだんがつづいていました。かいだんの左右に古い木がたくさん立っていて、すずしかったです。お寺の庭にはきれいな池があって、あかい魚がおよいでいました。わたしは門や池のしゃしんを何まいもとりました。',
        id: 'Di pintu masuk kuil terdapat gerbang merah yang besar. Setelah melewati gerbang, terbentang tangga batu yang panjang. Di kanan dan kiri tangga berdiri banyak pohon tua sehingga terasa sejuk. Di taman kuil ada kolam yang indah dan ikan-ikan merah sedang berenang. Saya mengambil berlembar-lembar foto gerbang dan kolam.',
      },
      {
        jp: 'お寺のうしろから海と町がぜんぶ見えました。けしきがとてもきれいでしたから、しばらくそこに立って見ていました。お寺の近くのおみせであたたかいお茶とおだんごを食べました。帰るまえに、お寺のまえでしんせつなおじいさんにわたしのしゃしんをとってもらいました。家に帰ってから、国の家族にそのしゃしんをおくりました。',
        id: 'Dari belakang kuil, laut dan seluruh kota dapat terlihat. Karena pemandangannya sangat indah, saya berdiri memandanginya beberapa saat. Di kedai dekat kuil saya minum teh hangat dan makan dango. Sebelum pulang, seorang kakek yang ramah mengambilkan foto diri saya di depan kuil. Setelah pulang ke rumah, saya mengirim foto-foto itu kepada keluarga di negara asal.',
      },
    ],
    questions: [
      {
        questionJp: '鎌倉のお寺はどこにありましたか。',
        questionId: 'Di manakah letak kuil di Kamakura itu?',
        options: [
          '小さい山の上にありました。',
          '大きいデパートのとなりにありました。',
          '駅のすぐまえにありました。',
          '広い公園のなかにありました。',
        ],
        optionsId: [
          'Di atas bukit kecil.',
          'Di sebelah department store besar.',
          'Tepat di depan stasiun.',
          'Di dalam taman yang luas.',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan 「お寺は小さい山の上にあって、とてもしずかでした」(Kuil itu terletak di atas bukit kecil dan sangat tenang).',
      },
      {
        questionJp: 'お寺の庭の池になにがいましたか。',
        questionId: 'Apa yang ada di kolam taman kuil?',
        options: [
          '白いとり',
          '小さいいぬ',
          'あかい魚',
          'みどりのねこ',
        ],
        optionsId: [
          'Burung putih',
          'Anjing kecil',
          'Ikan merah',
          'Kucing hijau',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyatakan 「お寺の庭にはきれいな池があって、あかい魚がおよいでいました」(Di taman kuil ada kolam indah dan ikan merah sedang berenang).',
      },
      {
        questionJp: 'わたしは帰るまえにお寺のまえでなにをしてもらいましたか。',
        questionId: 'Sebelum pulang, apa yang dibantu dilakukan untuk saya di depan kuil?',
        options: [
          'おみせの人にお茶を入れてもらいました。',
          'お寺の人に駅までの道をおしえてもらいました。',
          '友達におだんごを買ってもらいました。',
          'おじいさんにわたしのしゃしんをとってもらいました。',
        ],
        optionsId: [
          'Diseduhkan teh oleh pemilik kedai.',
          'Diberi tahu jalan ke stasiun oleh petugas kuil.',
          'Dibelikan dango oleh teman.',
          'Diambilkan foto diri saya oleh seorang kakek.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga tertulis 「帰るまえに、お寺のまえでしんせつなおじいさんにわたしのしゃしんをとってもらいました」(Sebelum pulang, seorang kakek yang ramah memotret saya di depan kuil).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Hari Libur di Taman Bunga dan Museum Seni',
    titleJp: '休みの日の花公園と美術館',
    paragraphs: [
      {
        jp: 'きのうは春の日曜日で、とてもあたたかい日でした。わたしは姉といっしょにこうがいの大きい花公園へ行きました。公園はうちからバスで四十分くらいかかります。入口で一人五百円のきっぷを買って入りました。休みの日でしたから、家族や子どもたちがおおぜい来ていました。',
        id: 'Kemarin adalah hari Minggu musim semi dan cuacanya sangat hangat. Saya pergi ke taman bunga besar di pinggiran kota bersama kakak perempuan saya. Taman itu berjarak sekitar empat puluh menit naik bus dari rumah. Di pintu masuk kami membeli tiket seharga lima ratus yen per orang lalu masuk. Karena hari libur, banyak keluarga dan anak-anak yang datang.',
      },
      {
        jp: '公園の中には赤や黄色や白いチューリップがたくさんさいていました。花のかおりがして、とてもいい気もちでした。わたしたちは花のまえでしゃしんをとってから、しばふの上でおべんとうを食べました。おべんとうは朝早く姉が作ってくれたものです。外で食べるごはんはいつもよりおいしかったです。',
        id: 'Di dalam taman bermekaran banyak bunga tulip berwarna merah, kuning, dan putih. Tercium aroma bunga yang membuat perasaan sangat nyaman. Setelah kami berfoto di depan bunga, kami makan bekal di atas rumput. Bekal itu dibuatkan oleh kakak perempuan saya pagi-pagi sekali. Makanan yang dimakan di luar ruangan terasa lebih enak daripada biasanya.',
      },
      {
        jp: '午後は公園のとなりの小さい美術館に入りました。その美術館では花の絵がたくさんかざってありました。わたしは日本の古い花の絵がいちばんすきでした。美術館の中はとてもしずかで、ゆっくり見ることができました。帰りに美術館のおみせで絵はがきを三まい買いました。',
        id: 'Pada sore hari kami masuk ke museum seni kecil di sebelah taman. Di museum seni itu dipajang banyak lukisan bunga. Saya paling menyukai lukisan bunga tua Jepang. Bagian dalam museum seni sangat tenang sehingga kami bisa melihat dengan santai. Saat pulang, saya membeli tiga lembar kartu pos bergambar di toko museum.',
      },
    ],
    questions: [
      {
        questionJp: '花公園のきっぷは一人いくらでしたか。',
        questionId: 'Berapa harga tiket masuk taman bunga untuk satu orang?',
        options: [
          '三百円でした。',
          '五百円でした。',
          '千円でした。',
          'ただでした。',
        ],
        optionsId: [
          'Tiga ratus yen.',
          'Lima ratus yen.',
          'Seribu yen.',
          'Gratis.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyatakan 「入口で一人五百円のきっぷを買って入りました」(Di pintu masuk membeli tiket 500 yen per orang lalu masuk).',
      },
      {
        questionJp: 'おべんとうはだれが作りましたか。',
        questionId: 'Siapa yang membuat bekal makan siang?',
        options: [
          'わたしの姉が作りました。',
          'わたしが朝早く作りました。',
          '公園のおみせで買いました。',
          'わたしのお母さんが作りました。',
        ],
        optionsId: [
          'Dibuat oleh kakak perempuan saya.',
          'Saya buat pagi-pagi sekali.',
          'Membeli di kedai taman.',
          'Dibuat oleh ibu saya.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua tertulis 「おべんとうは朝早く姉が作ってくれたものです」(Bekal itu dibuatkan oleh kakak perempuan saya pagi-pagi sekali).',
      },
      {
        questionJp: '午後の美術館についてあっているのはどれですか。',
        questionId: 'Manakah yang benar tentang museum seni pada sore hari?',
        options: [
          '美術館は公園からバスで三十分かかりました。',
          '美術館の中は子どもがおおくてにぎやかでした。',
          '花の絵がかざってあって、帰りに絵はがきを買いました。',
          '美術館ではしゃしんをたくさんとりました。',
        ],
        optionsId: [
          'Museum seni berjarak tiga puluh menit naik bus dari taman.',
          'Di dalam museum ramai karena banyak anak-anak.',
          'Dipajang lukisan bunga dan saat pulang membeli kartu pos bergambar.',
          'Mengambil banyak foto di dalam museum seni.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyatakan museum berada di sebelah taman, tenang, memajang banyak lukisan bunga, dan 「帰りに美術館のおみせで絵はがきを三まい買いました」(saat pulang membeli 3 kartu pos bergambar).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Pengalaman Menginap di Ryokan Tradisional',
    titleJp: 'はじめての旅館',
    paragraphs: [
      {
        jp: 'きょねんの冬やすみに、わたしは両親といっしょに箱根の旅館にとまりました。両親がインドネシアから日本へ遊びに来たのです。その旅館は木で作られた古い建物で、とてもきれいでした。旅館に着くと、着物を着た女の人がえがおでむかえてくれました。部屋に入ると、すぐにお茶とおいしい和菓子を出してくれました。',
        id: 'Pada liburan musim dingin tahun lalu, saya menginap di penginapan tradisional (ryokan) di Hakone bersama kedua orang tua saya. Orang tua saya datang berkunjung dari Indonesia ke Jepang. Ryokan itu adalah bangunan tua dari kayu yang sangat indah. Saat tiba di ryokan, seorang wanita berpakaian kimono menyambut kami dengan senyuman. Begitu masuk kamar, kami langsung disajikan teh dan kue tradisional Jepang yang enak.',
      },
      {
        jp: '部屋は広い和室で、ベッドではなくふとんがありました。まどから雪のふった山が見えて、両親はとてもよろこびました。夕方、旅館の大きい温泉に入りました。外はさむかったですが、温泉のおゆはあたたかくて気もちよかったです。わたしははじめて日本の温泉に入りましたが、からだのつかれがぜんぶとれました。',
        id: 'Kamarnya berupa ruang bergaya Jepang yang luas, dan tidak ada tempat tidur melainkan futon. Dari jendela terlihat gunung bersalju sehingga orang tua saya sangat gembira. Sore harinya kami berendam di pemandian air panas (onsen) besar milik ryokan. Di luar dingin, tetapi air onsen terasa hangat dan sangat nyaman. Ini pertama kalinya saya masuk onsen Jepang, dan seluruh rasa lelah di badan saya hilang.',
      },
      {
        jp: '晩ごはんは部屋のテーブルで食べました。さしみやてんぷら、あたたかいなべなど、たくさんの料理がならびました。どれもとてもおいしくて、おなかがいっぱいになりました。よるはあたたかいふとんの中でぐっすりねました。両親も「また日本の旅館にとまりたいね」と話していました。',
        id: 'Kami menyantap makan malam di meja kamar. Berbagai macam hidangan seperti sashimi, tempura, dan sup panas nabe tersaji berjajar. Semuanya sangat lezat hingga perut kami kenyang. Pada malam hari saya tidur nyenyak di dalam futon yang hangat. Orang tua saya pun berkata, "Kita ingin menginap di ryokan Jepang lagi ya."',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはだれといっしょに箱根の旅館にとまりましたか。',
        questionId: 'Bersama siapakah saya menginap di ryokan Hakone?',
        options: [
          '大学の友達ととまりました。',
          '会社の同僚ととまりました。',
          'ひとりでとまりました。',
          'インドネシアから来た両親ととまりました。',
        ],
        optionsId: [
          'Menginap bersama teman universitas.',
          'Menginap bersama rekan kantor.',
          'Menginap sendirian.',
          'Menginap bersama orang tua yang datang dari Indonesia.',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyatakan 「わたしは両親といっしょに箱根の旅館にとまりました。両親がインドネシアから日本へ遊びに来たのです」(Saya menginap bersama kedua orang tua yang datang dari Indonesia).',
      },
      {
        questionJp: '旅館の部屋についてあっているのはどれですか。',
        questionId: 'Manakah yang sesuai mengenai kamar ryokan tersebut?',
        options: [
          '小さい部屋で、大きいベッドが二つありました。',
          'まどから広い海が見えました。',
          '広い和室で、まどから雪の山が見えました。',
          '部屋のなかに温泉がありました。',
        ],
        optionsId: [
          'Kamar kecil dengan dua tempat tidur besar.',
          'Dari jendela terlihat laut yang luas.',
          'Ruang bergaya Jepang yang luas dan dari jendela terlihat gunung bersalju.',
          'Di dalam kamar ada pemandian air panas.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan 「部屋は広い和室で、ベッドではなくふとんがありました。まどから雪のふった山が見えて」(Kamar bergaya Jepang yang luas tanpa kasur melainkan futon, dan dari jendela terlihat gunung bersalju).',
      },
      {
        questionJp: 'わたしたちは晩ごはんをどこで食べましたか。',
        questionId: 'Di mana kami menyantap makan malam?',
        options: [
          '駅のちかくのレストランで食べました。',
          '旅館の部屋のテーブルで食べました。',
          '温泉のまえの食堂で食べました。',
          'ロビーのカフェで食べました。',
        ],
        optionsId: [
          'Makan di restoran dekat stasiun.',
          'Makan di meja kamar ryokan.',
          'Makan di kantin depan onsen.',
          'Makan di kafe lobi.',
        ],
        answerIdx: 1,
        exp: 'Pada awal paragraf ketiga tertulis 「晩ごはんは部屋のテーブルで食べました」(Kami menyantap makan malam di meja kamar).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Rencana Akhir Pekan ke Bioskop dan Makan Malam',
    titleJp: '週末の映画と晩ごはん',
    paragraphs: [
      {
        jp: 'こんしゅうの日曜日に、わたしは友達のけんじさんと映画を見に行きます。新しい日本のアニメの映画が今週からはじまったのです。二人ともその映画をずっと見たいと思っていました。映画館は渋谷の大きいビルの五階にあります。日曜日はこみますから、わたしはもうインターネットでせきをよやくしました。',
        id: 'Pada hari Minggu minggu ini, saya akan pergi menonton film bersama teman saya, Kenji. Film anime Jepang yang baru mulai tayang minggu ini. Kami berdua sudah lama ingin menonton film itu. Bioskopnya berada di lantai lima sebuah gedung besar di Shibuya. Karena hari Minggu ramai, saya sudah memesan kursi lewat internet.',
      },
      {
        jp: '映画は午後三時半からはじまって、五時半ごろにおわります。わたしたちは午後三時に駅の改札のまえで会うやくそくをしました。映画館に入ったら、まずポップコーンとオレンジジュースを買うつもりです。わたしはけんじさんと大きいスクリーンで映画を見るのがすきです。見おわったあとで、映画のかんそうを話すのもたのしみです。',
        id: 'Film dimulai pukul setengah empat sore dan selesai sekitar pukul setengah enam sore. Kami berjanji bertemu di depan gerbang tiket stasiun pada pukul tiga sore. Setelah masuk ke bioskop, pertama-tama kami berencana membeli popcorn dan jus jeruk. Saya suka menonton film di layar besar bersama Kenji. Setelah selesai menonton, membicarakan kesan tentang film itu juga sangat saya nantikan.',
      },
      {
        jp: '映画のあとで、二人は同じビルの七階で晩ごはんを食べます。七階にはイタリア料理やカレーや和食など、いろいろなレストランがあります。けんじさんはカレーがすきですが、わたしはパスタが食べたいです。ですから、どちらもあるファミリーレストランに入ることにしました。おいしいごはんを食べて、九時ごろ家に帰るよていです。',
        id: 'Setelah film selesai, kami berdua akan makan malam di lantai tujuh gedung yang sama. Di lantai tujuh ada berbagai restoran seperti masakan Italia, kari, dan masakan Jepang. Kenji suka kari, sedangkan saya ingin makan pasta. Oleh karena itu, kami memutuskan masuk ke restoran keluarga yang menyediakan keduanya. Setelah makan enak, rencananya kami pulang ke rumah sekitar pukul sembilan malam.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてインターネットで映画のせきをよやくしましたか。',
        questionId: 'Mengapa saya memesan kursi bioskop lewat internet?',
        options: [
          '日曜日は映画館がこむからです。',
          'インターネットのほうがずっと安いからです。',
          '映画館がうちからとてもとおいからです。',
          'けんじさんが午後五時に着くからです。',
        ],
        optionsId: [
          'Karena bioskop ramai pada hari Minggu.',
          'Karena lewat internet jauh lebih murah.',
          'Karena bioskop sangat jauh dari rumah.',
          'Karena Kenji tiba pada jam lima sore.',
        ],
        answerIdx: 0,
        exp: 'Pada kalimat terakhir paragraf pertama tertulis 「日曜日はこみますから、わたしはもうインターネットでせきをよやくしました」(Karena hari Minggu ramai, saya sudah memesan kursi lewat internet).',
      },
      {
        questionJp: 'わたしとけんじさんは何時にどこで会いますか。',
        questionId: 'Jam berapa dan di mana saya dan Kenji akan bertemu?',
        options: [
          '午後三時半にビルの五階で会います。',
          '午後三時に駅の改札のまえで会います。',
          '午後五時半にレストランのまえで会います。',
          '午後二時に映画館の入口で会います。',
        ],
        optionsId: [
          'Pukul setengah empat sore di lantai lima gedung.',
          'Pukul tiga sore di depan gerbang tiket stasiun.',
          'Pukul setengah enam sore di depan restoran.',
          'Pukul dua siang di pintu masuk bioskop.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyatakan 「わたしたちは午後三時に駅の改札のまえで会うやくそくをしました」(Kami berjanji bertemu jam 3 sore di depan gerbang tiket stasiun).',
      },
      {
        questionJp: '二人はどうしてファミリーレストランに入ることにしましたか。',
        questionId: 'Mengapa mereka berdua memutuskan masuk ke restoran keluarga?',
        options: [
          'そのレストランがいちばん安いからです。',
          '映画館のすぐとなりの五階にあるからです。',
          '和食だけを食べたいからです。',
          'カレーもパスタもどちらもあるからです。',
        ],
        optionsId: [
          'Karena restoran itu yang paling murah.',
          'Karena ada di lantai lima tepat sebelah bioskop.',
          'Karena hanya ingin makan masakan Jepang.',
          'Karena menyediakan kari maupun pasta.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyebutkan 「けんじさんはカレーがすきですが、わたしはパスタが食べたいです。ですから、どちらもあるファミリーレストランに入ることにしました」(Kenji suka kari, saya ingin pasta, jadi memilih restoran keluarga yang menyediakan keduanya).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Tempat Wisata yang Ramai dan Tempat yang Tenang',
    titleJp: 'にぎやかな町としずかな町',
    paragraphs: [
      {
        jp: 'わたしは日本に来てから、いろいろな観光地へ行きました。東京の浅草や渋谷はとてもにぎやかな場所です。いつでも外国からの旅行者や日本の人がたくさんいます。大きいおみせやあたらしいカフェがおおくて、買い物をするのにとてもべんりです。夜になってもあかりがきれいで、歩いているだけでわくわくします。',
        id: 'Sejak datang ke Jepang, saya sudah pergi ke berbagai tempat wisata. Asakusa dan Shibuya di Tokyo adalah tempat yang sangat ramai. Kapan saja selalu ada banyak wisatawan dari luar negeri dan orang Jepang. Banyak toko besar dan kafe baru sehingga sangat praktis untuk berbelanja. Meskipun hari sudah malam, lampu-lampunya indah dan sekadar berjalan-jalan saja terasa seru.',
      },
      {
        jp: 'しかし、人がおおすぎると、すこしつかれることもあります。レストランに入るまえに、三十分以上ならぶこともめずらしくありません。いっぽう、山や海のちかくの小さい町はとてもしずかです。せんげつ行った長野の小さい村には、高い建物がひとつもありませんでした。きれいな空気と鳥のこえだけで、時間がゆっくりながれていました。',
        id: 'Akan tetapi, jika orang terlalu banyak, kadang-kadang terasa sedikit melelahkan. Mengantre lebih dari tiga puluh menit sebelum masuk restoran bukanlah hal yang aneh. Di sisi lain, kota kecil di dekat gunung atau laut sangat tenang. Di desa kecil di Nagano yang saya kunjungi bulan lalu, tidak ada satu pun gedung tinggi. Hanya ada udara bersih dan suara burung, serta waktu terasa mengalir dengan perlahan.',
      },
      {
        jp: 'しずかな町は電車やバスが少ないので、移動はすこしふべんです。夜八時ごろにはほとんどのおみせがしまってしまいます。それでも、わたしはつかれたときにしずかな場所へ行くのがすきです。買い物をしたいときはにぎやかな町へ行き、ゆっくり休みたいときはしずかな町へ行きます。日本にはどちらのよさもあって、とてもおもしろいと思います。',
        id: 'Karena di kota yang tenang kereta dan busnya sedikit, perjalanan sedikit kurang praktis. Sekitar pukul delapan malam hampir semua toko sudah tutup. Meskipun begitu, ketika lelah saya suka pergi ke tempat yang tenang. Saat ingin berbelanja saya pergi ke kota yang ramai, dan saat ingin beristirahat dengan santai saya pergi ke kota yang tenang. Menurut saya Jepang memiliki keunggulan keduanya sehingga sangat menarik.',
      },
    ],
    questions: [
      {
        questionJp: '浅草や渋谷などのにぎやかな町はどうしてべんりですか。',
        questionId: 'Mengapa kota yang ramai seperti Asakusa dan Shibuya itu praktis?',
        options: [
          'レストランにぜんぜんならばないからです。',
          '高い建物がひとつもないからです。',
          '大きいおみせやカフェがおおくて買い物がしやすいからです。',
          '夜八時におみせがぜんぶしまるからです。',
        ],
        optionsId: [
          'Karena sama sekali tidak mengantre di restoran.',
          'Karena tidak ada satu pun gedung tinggi.',
          'Karena banyak toko besar dan kafe sehingga mudah berbelanja.',
          'Karena semua toko tutup jam delapan malam.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「大きいおみせやあたらしいカフェがおおくて、買い物をするのにとてもべんりです」(Banyak toko besar dan kafe baru sehingga sangat praktis untuk berbelanja).',
      },
      {
        questionJp: 'しずかな町のふべんなところはなんですか。',
        questionId: 'Apa kekurangan (hal yang kurang praktis) dari kota yang tenang?',
        options: [
          '外国からの旅行者がおおすぎることです。',
          '空気がきたなくてうるさいことです。',
          '食べ物がとても高いことです。',
          '電車やバスが少なくて、夜おみせが早くしまることです。',
        ],
        optionsId: [
          'Terlalu banyak wisatawan dari luar negeri.',
          'Udaranya kotor dan berisik.',
          'Makanannya sangat mahal.',
          'Kereta dan bus sedikit, serta toko tutup lebih awal pada malam hari.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menjelaskan 「しずかな町は電車やバスが少ないので、移動はすこしふべんです。夜八時ごろにはほとんどのおみせがしまってしまいます」(Kereta/bus sedikit dan sekitar jam 8 malam hampir semua toko tutup).',
      },
      {
        questionJp: 'わたしはゆっくり休みたいとき、どんな場所へ行きますか。',
        questionId: 'Ketika ingin beristirahat dengan santai, ke tempat seperti apa saya pergi?',
        options: [
          'しずかな町へ行きます。',
          '東京の渋谷へ行きます。',
          'あたらしいカフェがおおい町へ行きます。',
          '人がたくさんいるおみせへ行きます。',
        ],
        optionsId: [
          'Pergi ke kota yang tenang.',
          'Pergi ke Shibuya di Tokyo.',
          'Pergi ke kota yang banyak kafe baru.',
          'Pergi ke toko yang banyak orang.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan 「買い物をしたいときはにぎやかな町へ行き、ゆっくり休みたいときはしずかな町へ行きます」(Saat ingin belanja pergi ke kota ramai, saat ingin istirahat santai pergi ke kota yang tenang).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Aturan Penggunaan Ruang Belajar Bersama',
    titleJp: '自習室をつかうときのルール',
    paragraphs: [
      {
        jp: 'わたしの日本語学校の二階に、みんながつかえる自習室があります。自習室は月曜日から土曜日まで、朝八時半から夜七時まであいています。日曜日と祝日はつかえません。教室のじゅぎょうがない時間に、学生はだれでもここでべんきょうできます。あかるくてエアコンもついていますから、夏も冬もとてもかいてきです。',
        id: 'Di lantai dua sekolah bahasa Jepang saya ada ruang belajar mandiri yang bisa digunakan semua orang. Ruang belajar ini buka dari Senin sampai Sabtu, dari pukul setengah sembilan pagi hingga pukul tujuh malam. Pada hari Minggu dan hari libur nasional tidak bisa digunakan. Pada jam saat tidak ada pelajaran kelas, siswa siapa pun boleh belajar di sini. Karena terang dan ber-AC, tempat ini sangat nyaman baik pada musim panas maupun musim dingin.',
      },
      {
        jp: '自習室に入るときは、まず入口の名簿に名前と時間を書きます。部屋の中ではけいたいでんわで話してはいけません。でんわの音もならないように、マナーモードにします。また、ほかの人のじゃまになりますから、小さいこえでもおしゃべりしないでください。音楽を聞きたいときは、かならずイヤホンをつかいます。',
        id: 'Saat masuk ke ruang belajar mandiri, pertama-tama tulislah nama dan waktu pada buku daftar di pintu masuk. Di dalam ruangan tidak boleh menelepon dengan ponsel. Aturlah ponsel ke mode senyap agar tidak berbunyi. Selain itu, karena akan mengganggu orang lain, mohon jangan mengobrol meskipun dengan suara pelan. Jika ingin mendengarkan musik, wajib menggunakan earphone.',
      },
      {
        jp: '食べ物についてもルールがきまっています。自習室の中ではおべんとうやおかしを食べてはいけません。しかし、ふたのついたペットボトルや水筒の飲み物なら飲んでもいいです。使いおわったら、自分のごみをもちかえって、いすをきれいにしまってください。さいごに出る人は、でんきとエアコンをけしてからドアをしめます。',
        id: 'Mengenai makanan juga sudah ditentukan aturannya. Di dalam ruang belajar tidak boleh makan bekal atau camilan. Namun, minuman dalam botol bertutup atau termos boleh diminum. Setelah selesai memakai, bawalah pulang sampah sendiri dan rapikan kursi kembali. Orang yang keluar terakhir mematikan lampu dan AC sebelum menutup pintu.',
      },
    ],
    questions: [
      {
        questionJp: 'この自習室はいつつかうことができますか。',
        questionId: 'Kapan ruang belajar mandiri ini bisa digunakan?',
        options: [
          '毎日朝九時から夜八時までつかえます。',
          '月曜日から土曜日の朝八時半から夜七時までつかえます。',
          '日曜日と祝日だけつかえます。',
          '月曜日から金曜日の午後だけつかえます。',
        ],
        optionsId: [
          'Bisa digunakan setiap hari dari jam sembilan pagi sampai jam delapan malam.',
          'Bisa digunakan Senin sampai Sabtu dari jam setengah sembilan pagi sampai jam tujuh malam.',
          'Hanya bisa digunakan pada hari Minggu dan hari libur nasional.',
          'Hanya bisa digunakan pada sore hari Senin sampai Jumat.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyatakan 「自習室は月曜日から土曜日まで、朝八時半から夜七時まであいています。日曜日と祝日はつかえません」(Buka Senin–Sabtu jam 08.30–19.00, tidak bisa dipakai Minggu dan hari libur nasional).',
      },
      {
        questionJp: '自習室の中でしてもいいことはどれですか。',
        questionId: 'Manakah hal yang BOLEH dilakukan di dalam ruang belajar mandiri?',
        options: [
          '小さいこえで友達とおしゃべりすることです。',
          'つくえの上でおべんとうやおかしを食べることです。',
          'けいたいでんわでみじかく話すことです。',
          '水筒の飲み物を飲むことです。',
        ],
        optionsId: [
          'Mengobrol dengan teman memakai suara pelan.',
          'Makan bekal atau camilan di atas meja.',
          'Berbicara singkat lewat ponsel.',
          'Minum minuman dari termos.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga tertulis 「ふたのついたペットボトルや水筒の飲み物なら飲んでもいいです」(Minuman dalam botol bertutup atau termos boleh diminum). Mengobrol pelan, makan bekal/camilan, dan menelepon dilarang.',
      },
      {
        questionJp: 'さいごに自習室を出る人はなにをしなければなりませんか。',
        questionId: 'Apa yang harus dilakukan orang yang keluar terakhir dari ruang belajar mandiri?',
        options: [
          '入口の名簿を先生にわたします。',
          'つくえの上をぜんぶ水でふきます。',
          'でんきとエアコンをけしてからドアをしめます。',
          'あしたのじゅぎょうの本をならべます。',
        ],
        optionsId: [
          'Menyerahkan buku daftar di pintu masuk kepada guru.',
          'Mengelap semua bagian atas meja dengan air.',
          'Mematikan lampu dan AC lalu menutup pintu.',
          'Menata buku pelajaran untuk besok.',
        ],
        answerIdx: 2,
        exp: 'Kalimat terakhir paragraf ketiga menyebutkan 「さいごに出る人は、でんきとエアコンをけしてからドアをしめます」(Orang yang keluar terakhir mematikan lampu dan AC lalu menutup pintu).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Belajar Bersama di Perpustakaan Sekolah Setelah Pelajaran',
    titleJp: '放課後の学校の図書館',
    paragraphs: [
      {
        jp: 'わたしの学校のじゅぎょうは毎日午後三時におわります。じゅぎょうのあとで、わたしはよくクラスメイトのリオさんと学校の図書館へ行きます。図書館は校舎のいちばん上、四階にあります。まどが広くて、町のけしきやゆうやけがよく見えます。じゅぎょうのあとは少し人がおおいですが、みんなとてもまじめにべんきょうしています。',
        id: 'Pelajaran di sekolah saya setiap hari selesai pada pukul tiga sore. Setelah pelajaran selesai, saya sering pergi ke perpustakaan sekolah bersama teman sekelas saya, Rio. Perpustakaan terletak di lantai paling atas gedung sekolah, yaitu lantai empat. Jendelanya lebar sehingga pemandangan kota dan matahari terbenam terlihat jelas. Setelah jam pelajaran orangnya agak banyak, tetapi semua orang belajar dengan sangat tekun.',
      },
      {
        jp: 'らいしゅう漢字のテストがありますから、今週はまいにち二人でれんしゅうしています。わたしたちは図書館のおくの大きいテーブルにすわります。まず、それぞれノートに新しい漢字を二十回くらい書きます。わからない言葉があったら、図書館のじしょでしらべます。それから、おたがいに小さいこえで問題を出してかくにんします。',
        id: 'Karena minggu depan ada ujian kanji, minggu ini kami berdua berlatih setiap hari. Kami duduk di meja besar di bagian belakang perpustakaan. Pertama-tama, masing-masing menulis kanji baru sekitar dua puluh kali di buku catatan. Jika ada kata yang tidak dimengerti, kami mencarinya di kamus perpustakaan. Setelah itu, kami saling memberi soal dengan suara pelan untuk mengecek pemahaman.',
      },
      {
        jp: 'ひとりで部屋でべんきょうすると、すぐねむくなってしまいます。でも、図書館でリオさんといっしょだと、二時間くらいすぐすぎてしまいます。午後五時半ごろになると、そとがすこしくらくなります。わたしたちは本をもとの場所にもどして、いっしょに駅まで歩きます。あしたもテストのためにがんばってべんきょうするつもりです。',
        id: 'Jika belajar sendirian di kamar, saya langsung merasa mengantuk. Namun, ketika bersama Rio di perpustakaan, waktu sekitar dua jam berlalu begitu cepat. Saat sekitar pukul setengah enam sore, di luar mulai agak gelap. Kami mengembalikan buku ke tempat semula lalu berjalan bersama sampai ke stasiun. Besok pun kami berencana belajar dengan giat demi ujian.',
      },
    ],
    questions: [
      {
        questionJp: '学校の図書館はどこにありますか。',
        questionId: 'Di manakah letak perpustakaan sekolah?',
        options: [
          '校舎の一階にあります。',
          '学校のまえのビルの二階にあります。',
          '校舎の四階にあります。',
          '駅のちかくの建物の三階にあります。',
        ],
        optionsId: [
          'Di lantai satu gedung sekolah.',
          'Di lantai dua gedung depan sekolah.',
          'Di lantai empat gedung sekolah.',
          'Di lantai tiga bangunan dekat stasiun.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyatakan 「図書館は校舎のいちばん上、四階にあります」(Perpustakaan terletak di paling atas gedung sekolah, lantai empat).',
      },
      {
        questionJp: 'わたしとリオさんは今週どうして毎日図書館でれんしゅうしていますか。',
        questionId: 'Mengapa minggu ini saya dan Rio berlatih setiap hari di perpustakaan?',
        options: [
          'らいしゅう漢字のテストがあるからです。',
          'あしたスピーチ大会があるからです。',
          '先生にたくさんしゅくだいを出されたからです。',
          'リオさんの家にじしょがないからです。',
        ],
        optionsId: [
          'Karena minggu depan ada ujian kanji.',
          'Karena besok ada lomba pidato.',
          'Karena diberi banyak PR oleh guru.',
          'Karena di rumah Rio tidak ada kamus.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua tertulis 「らいしゅう漢字のテストがありますから、今週はまいにち二人でれんしゅうしています」(Karena minggu depan ada ujian kanji, minggu ini kami berlatih berdua setiap hari).',
      },
      {
        questionJp: 'わたしは図書館でリオさんといっしょにべんきょうするのがどうしてすきですか。',
        questionId: 'Mengapa saya suka belajar bersama Rio di perpustakaan?',
        options: [
          '図書館でおかしを食べながら話せるからです。',
          'ひとりのときのようにねむくならず、二時間がすぐすぎるからです。',
          '図書館にだれもいなくて、大きいこえで練習できるからです。',
          '午後三時まえにテストがおわるからです。',
        ],
        optionsId: [
          'Karena bisa mengobrol sambil makan camilan di perpustakaan.',
          'Karena tidak mengantuk seperti saat sendirian dan dua jam berlalu cepat.',
          'Karena tidak ada siapa-siapa di perpustakaan sehingga bisa berlatih dengan suara keras.',
          'Karena ujian selesai sebelum jam tiga sore.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan 「ひとりで部屋でべんきょうすると、すぐねむくなってしまいます。でも、図書館でリオさんといっしょだと、二時間くらいすぐすぎてしまいます」(Jika sendiri di kamar langsung mengantuk, tetapi bersama Rio di perpustakaan dua jam berlalu begitu saja).',
      },
    ],
    level: 'hard',
  },
];
