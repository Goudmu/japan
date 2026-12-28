import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_PLACE_PART4: QuizReadingRaw[] = [
  {
    title: 'Toko Buku Bekas di Dekat Stasiun',
    titleJp: '駅の近くの古本屋',
    paragraphs: [
      {
        jp: 'わたしの町の駅の南口から歩いて五分の所に、小さい古本屋があります。店の前にはいつも安い本がたくさん並んでいます。わたしは本を読むのが好きですから、休みの日によくその店へ行きます。新しい本屋より値段がずっと安くて、古い雑誌や漫画もあります。店の人はやさしいおじいさんで、いつも笑顔であいさつをしてくれます。',
        id: 'Di tempat yang berjarak lima menit berjalan kaki dari pintu selatan stasiun kota saya, ada sebuah toko buku bekas kecil. Di depan toko selalu berjajar banyak buku murah. Karena saya suka membaca buku, pada hari libur saya sering pergi ke toko itu. Harganya jauh lebih murah daripada toko buku baru, dan ada juga majalah serta komik lama. Penjaga tokonya adalah kakek yang ramah, dan selalu menyapa saya dengan senyuman.',
      },
      {
        jp: '先週の土曜日の午後、わたしはその古本屋で日本語の辞書を探していました。三十分くらい店の中を見て歩いて、きれいな辞書を見つけました。その辞書は五百円でしたから、とても安いと思いました。ついでに、短い日本の小説も一冊買うことにしました。お金を払ってから、おじいさんに「いい本ですね」と言われました。',
        id: 'Sabtu sore minggu lalu, saya sedang mencari kamus bahasa Jepang di toko buku bekas itu. Setelah berjalan melihat-lihat di dalam toko sekitar tiga puluh menit, saya menemukan sebuah kamus yang bersih. Karena kamus itu harganya lima ratus yen, saya pikir itu sangat murah. Sekalian, saya memutuskan untuk membeli satu jilid novel pendek Jepang juga. Setelah membayar, kakek itu berkata kepada saya, "Buku yang bagus ya."',
      },
      {
        jp: '古本屋を出てから、隣の喫茶店へ入って少し休みました。温かい紅茶を飲みながら、買ったばかりの小説を読み始めました。知らない言葉がある時、すぐに新しい辞書を使って調べました。とても楽しくて、気がついたら夕方になっていました。来週の日曜日もまた古本屋へ行って、旅行の本を探したいです。',
        id: 'Setelah keluar dari toko buku bekas, saya masuk ke kafe di sebelahnya dan beristirahat sebentar. Sambil minum teh hangat, saya mulai membaca novel yang baru saja dibeli. Ketika ada kata yang tidak saya tahu, saya langsung mencarinya menggunakan kamus baru itu. Sangat menyenangkan sehingga tanpa sadar hari sudah sore. Hari Minggu depan saya ingin pergi ke toko buku bekas lagi dan mencari buku wisata.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうしてよくこの古本屋へ行きますか。',
        questionId: 'Mengapa saya sering pergi ke toko buku bekas ini?',
        options: [
          '家のすぐ前にあるからです。',
          '本を読むのが好きで、値段が安いからです。',
          '毎日ここでアルバイトをしているからです。',
          '学校の先生にすすめられたからです。',
        ],
        optionsId: [
          'Karena berada tepat di depan rumah.',
          'Karena suka membaca buku dan harganya murah.',
          'Karena bekerja paruh waktu di sini setiap hari.',
          'Karena direkomendasikan oleh guru sekolah.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan 「本を読むのが好きですから、休みの日によくその店へ行きます。新しい本屋より値段がずっと安くて」(Karena saya suka membaca buku, saya sering pergi ke toko itu pada hari libur, dan harganya jauh lebih murah daripada toko buku baru).',
      },
      {
        questionJp: '先週の土曜日、わたしは古本屋で何を買いましたか。',
        questionId: 'Sabtu minggu lalu, apa yang saya beli di toko buku bekas?',
        options: [
          '古い雑誌と旅行の本を買いました。',
          '漫画を二冊買いました。',
          '日本語の辞書と短い小説を買いました。',
          '英語の辞書と新しいノートを買いました。',
        ],
        optionsId: [
          'Membeli majalah lama dan buku wisata.',
          'Membeli dua jilid komik.',
          'Membeli kamus bahasa Jepang dan novel pendek.',
          'Membeli kamus bahasa Inggris dan buku catatan baru.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menjelaskan bahwa saya menemukan dan membeli 「日本語の辞書」(kamus bahasa Jepang) dan 「短い日本の小説も一冊」(satu jilid novel pendek Jepang).',
      },
      {
        questionJp: '古本屋を出てから、わたしはどこで小説を読みましたか。',
        questionId: 'Setelah keluar dari toko buku bekas, di mana saya membaca novel?',
        options: [
          '隣の喫茶店で読みました。',
          '駅のベンチで読みました。',
          '自分の部屋で読みました。',
          '近くの公園で読みました。',
        ],
        optionsId: [
          'Membaca di kafe sebelah.',
          'Membaca di bangku stasiun.',
          'Membaca di kamar sendiri.',
          'Membaca di taman dekat situ.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga tertulis 「古本屋を出てから、隣の喫茶店へ入って少し休みました。温かい紅茶を飲みながら、買ったばかりの小説を読み始めました」(Setelah keluar dari toko buku bekas, saya masuk ke kafe sebelah dan mulai membaca novel).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Pergi ke Kebun Binatang di Pinggir Kota',
    titleJp: '町のはずれの動物園',
    paragraphs: [
      {
        jp: 'きのうの日曜日、わたしは友達のリンさんと一緒に動物園へ行きました。動物園は町のはずれにあって、駅からバスで二十分くらいかかります。朝九時半に駅の前で会ってから、バスに乗りました。いい天気でしたから、動物園には家族や子どもがたくさん来ていました。入り口で切符を買って、地図をもらいました。',
        id: 'Hari Minggu kemarin, saya pergi ke kebun binatang bersama teman saya, Rin. Kebun binatang itu berada di pinggir kota dan membutuhkan waktu sekitar dua puluh menit dengan bus dari stasiun. Setelah bertemu di depan stasiun pada pukul setengah sepuluh pagi, kami naik bus. Karena cuacanya bagus, banyak keluarga dan anak-anak yang datang ke kebun binatang. Di pintu masuk kami membeli tiket dan menerima peta.',
      },
      {
        jp: 'まず、わたしたちはパンダを見に行きました。パンダは大きい木の下で静かにささを食べていました。とてもかわいくて、リンさんはたくさん写真を撮っていました。それから、きりんやぞうのいる場所へ歩いて行きました。きりんは思ったよりずっと背が高くて、わたしたちはびっくりしました。',
        id: 'Pertama-tama, kami pergi melihat panda. Panda itu sedang makan bambu dengan tenang di bawah pohon besar. Sangat lucu sehingga Rin mengambil banyak foto. Setelah itu, kami berjalan ke tempat jerapah dan gajah berada. Jerapah jauh lebih tinggi daripada yang kami kira, sehingga kami terkejut.',
      },
      {
        jp: '十二時半ごろ、動物園の中の広い広場で昼ご飯を食べました。リンさんが朝作ったお弁当を一緒に食べました。おにぎりもたまごやきもとても美味しかったです。午後は小さい店でお土産に絵はがきを三枚買いました。また秋になって涼しくなったら、もう一度来ましょうと話して帰りました。',
        id: 'Sekitar pukul setengah satu siang, kami makan siang di lapangan luas di dalam kebun binatang. Kami makan bersama bekal bento yang dibuat Rin pagi hari. Onigiri maupun telur dadarnya sangat enak. Pada sore hari kami membeli tiga lembar kartu pos sebagai oleh-oleh di toko kecil. Kami pulang sambil berbicara, "Mari datang sekali lagi saat musim gugur tiba dan cuaca menjadi sejuk."',
      },
    ],
    questions: [
      {
        questionJp: 'わたしたちは駅から動物園まで何で行きましたか。',
        questionId: 'Naik apa kami pergi dari stasiun ke kebun binatang?',
        options: [
          '歩いて行きました。',
          '電車で行きました。',
          '自転車で行きました。',
          'バスで行きました。',
        ],
        optionsId: [
          'Pergi berjalan kaki.',
          'Pergi naik kereta.',
          'Pergi naik sepeda.',
          'Pergi naik bus.',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebutkan 「駅からバスで二十分くらいかかります。朝九時半に駅の前で会ってから、バスに乗りました」(Dari stasiun naik bus sekitar 20 menit, dan setelah bertemu di depan stasiun kami naik bus).',
      },
      {
        questionJp: 'パンダは何をしていましたか。',
        questionId: 'Apa yang sedang dilakukan panda?',
        options: [
          '大きい木の下でささを食べていました。',
          '水の中で泳いでいました。',
          'ベンチの上で寝ていました。',
          '広場を走っていました。',
        ],
        optionsId: [
          'Sedang makan bambu di bawah pohon besar.',
          'Sedang berenang di dalam air.',
          'Sedang tidur di atas bangku.',
          'Sedang berlari di lapangan.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyatakan 「パンダは大きい木の下で静かにささを食べていました」(Panda sedang makan bambu dengan tenang di bawah pohon besar).',
      },
      {
        questionJp: '昼ご飯はどこで食べましたか。',
        questionId: 'Di mana mereka makan siang?',
        options: [
          '駅の前のレストランです。',
          '動物園の中の広い広場です。',
          'お土産屋の隣です。',
          'バスの中です。',
        ],
        optionsId: [
          'Di restoran depan stasiun.',
          'Di lapangan luas di dalam kebun binatang.',
          'Di sebelah toko oleh-oleh.',
          'Di dalam bus.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menjelaskan 「十二時半ごろ、動物園の中の広い広場で昼ご飯を食べました」(Sekitar pukul setengah satu siang, kami makan siang di lapangan luas di dalam kebun binatang).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Bertanya Jalan di Pos Polisi',
    titleJp: '交番で道を聞いた日',
    paragraphs: [
      {
        jp: '先週の日曜日、わたしは会社の友達の新しい家へ遊びに行きました。友達の家は古い神社の近くにあると聞きました。わたしは電車で最寄りの駅まで行って、そこから歩いて行きました。しかし、初めて来る町でしたから、途中で道が分からなくなってしまいました。十五分くらい歩いても、神社が見つかりませんでした。',
        id: 'Hari Minggu minggu lalu, saya pergi berkunjung ke rumah baru teman kantor saya. Saya mendengar bahwa rumah teman itu berada di dekat kuil Shinto tua. Saya pergi naik kereta ke stasiun terdekat, lalu berjalan kaki dari sana. Namun, karena itu adalah kota yang baru pertama kali saya datangi, di tengah jalan saya jadi tidak tahu arah. Meskipun sudah berjalan sekitar lima belas menit, kuil Shinto itu tidak juga ketemu.',
      },
      {
        jp: '困っていた時、大きい通りの角に小さい交番を見つけました。わたしは交番へ入って、警察官に友達の住所を見せました。警察官は大きい地図を見ながら、とてもていねいに道を教えてくれました。「この道をまっすぐ行って、赤い橋を渡ってから左へ曲がってください」と言いました。橋の近くにパン屋があって、その先が神社だそうです。',
        id: 'Ketika saya sedang kebingungan, saya menemukan sebuah pos polisi kecil di sudut jalan besar. Saya masuk ke pos polisi dan menunjukkan alamat teman saya kepada petugas polisi. Sambil melihat peta besar, polisi itu mengajari saya jalannya dengan sangat sopan. Beliau berkata, "Jalan lurus di jalan ini, lalu setelah menyeberangi jembatan merah silakan belok ke kiri." Katanya di dekat jembatan ada toko roti, dan di depan sana adalah kuil Shinto.',
      },
      {
        jp: 'わたしはお礼を言ってから、交番を出ました。警察官に教えてもらった通りに歩くと、すぐに赤い橋とパン屋が見えました。左へ曲がって三分くらい歩いたら、古い神社に着きました。友達の家はその神社のすぐ後ろにありました。少し遅れましたが、無事に着いて本当によかったです。',
        id: 'Setelah mengucapkan terima kasih, saya keluar dari pos polisi. Ketika saya berjalan sesuai yang diajarkan polisi, jembatan merah dan toko roti langsung terlihat. Setelah belok kiri dan berjalan sekitar tiga menit, saya tiba di kuil Shinto tua. Rumah teman saya berada tepat di belakang kuil Shinto itu. Meskipun sedikit terlambat, saya benar-benar lega bisa tiba dengan selamat.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして交番へ入りましたか。',
        questionId: 'Mengapa saya masuk ke pos polisi?',
        options: [
          'かばんをなくしたからです。',
          '電車に遅れそうだったからです。',
          '道が分からなくなって、友達の家を探していたからです。',
          'パン屋の場所を知りたかったからです。',
        ],
        optionsId: [
          'Karena kehilangan tas.',
          'Karena hampir terlambat naik kereta.',
          'Karena tersesat dan sedang mencari rumah teman.',
          'Karena ingin tahu lokasi toko roti.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama dan kedua menjelaskan bahwa karena baru pertama kali datang ke kota itu saya tersesat mencari rumah teman, sehingga masuk ke pos polisi untuk bertanya jalan (「道が分からなくなってしまいました」「交番へ入って、警察官に友達の住所を見せました」).',
      },
      {
        questionJp: '赤い橋を渡ってから、どちらへ曲がりますか。',
        questionId: 'Setelah menyeberangi jembatan merah, belok ke arah mana?',
        options: [
          '右へ曲がります。',
          '左へ曲がります。',
          'まっすぐ行きます。',
          '後ろへ戻ります。',
        ],
        optionsId: [
          'Belok ke kanan.',
          'Belok ke kiri.',
          'Jalan terus lurus.',
          'Kembali ke belakang.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyebutkan ucapan polisi 「赤い橋を渡ってから左へ曲がってください」(Setelah menyeberangi jembatan merah, silakan belok ke kiri).',
      },
      {
        questionJp: '友達の家はどこにありましたか。',
        questionId: 'Di mana letak rumah teman saya?',
        options: [
          '交番の隣にありました。',
          '駅のすぐ前にありました。',
          'パン屋の二階にありました。',
          '古い神社のすぐ後ろにありました。',
        ],
        optionsId: [
          'Di sebelah pos polisi.',
          'Tepat di depan stasiun.',
          'Di lantai dua toko roti.',
          'Tepat di belakang kuil Shinto tua.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga tertulis 「友達の家はその神社のすぐ後ろにありました」(Rumah teman saya berada tepat di belakang kuil Shinto itu).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Kolam Renang Umum di Dekat Taman',
    titleJp: '公園の近くのプール',
    paragraphs: [
      {
        jp: 'わたしのアパートから自転車で十分くらいの所に、大きい公園があります。その公園のすぐ隣に町のプールがあります。建物の中にあるプールですから、雨の日でも冬でも泳ぐことができます。水がとてもきれいで、利用する料金も三百円だけですから安いです。わたしは最近、週に二回ここへ泳ぎに来ています。',
        id: 'Di tempat sekitar sepuluh menit naik sepeda dari apartemen saya, ada sebuah taman besar. Tepat di sebelah taman itu ada kolam renang kota. Karena merupakan kolam renang di dalam gedung, kita bisa berenang meskipun hari hujan atau musim dingin. Airnya sangat bersih, dan biaya pemakaiannya juga murah karena hanya tiga ratus yen. Akhir-akhir ini, saya datang ke sini untuk berenang dua kali seminggu.',
      },
      {
        jp: 'きのうは水曜日でしたから、仕事が終わってからプールへ行きました。六時半に着いて、入り口の機械で切符を買いました。水着に着替えてから、三十分くらいゆっくり泳ぎました。平日の夜は日曜日より人が少ないですから、とても泳ぎやすいです。泳いだあとで、ロビーの椅子に座って冷たい水を飲みました。',
        id: 'Kemarin adalah hari Rabu, jadi setelah pekerjaan selesai saya pergi ke kolam renang. Saya tiba pukul setengah tujuh dan membeli tiket di mesin pintu masuk. Setelah berganti baju renang, saya berenang perlahan sekitar tiga puluh menit. Karena pada malam hari kerja orangnya lebih sedikit daripada hari Minggu, sangat mudah untuk berenang. Setelah berenang, saya duduk di kursi lobi dan minum air dingin.',
      },
      {
        jp: '先月からプールへ通い始めて、前より体が元気になりました。夜もぐっすり眠れるようになって、とてもうれしいです。きょう会社の友達にこのプールのことを話しました。友達も「行ってみたいです」と言っていました。来週の水曜日に、一緒に泳ぎに行きましょうと約束しました。',
        id: 'Sejak mulai rutin pergi ke kolam renang bulan lalu, tubuh saya menjadi lebih sehat daripada sebelumnya. Saya juga bisa tidur nyenyak di malam hari, jadi saya sangat senang. Hari ini saya bercerita tentang kolam renang ini kepada teman kantor. Teman saya juga berkata, "Saya ingin coba pergi." Kami berjanji untuk pergi berenang bersama pada hari Rabu minggu depan.',
      },
    ],
    questions: [
      {
        questionJp: 'このプールはどうして冬でも泳ぐことができますか。',
        questionId: 'Mengapa di kolam renang ini bisa berenang meskipun musim dingin?',
        options: [
          '建物の中にあるプールだからです。',
          '海のすぐ近くにあるからです。',
          '二十四時間あいているからです。',
          '料金が三百円だからです。',
        ],
        optionsId: [
          'Karena merupakan kolam renang di dalam gedung.',
          'Karena berada tepat di dekat laut.',
          'Karena buka dua puluh empat jam.',
          'Karena biayanya tiga ratus yen.',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyatakan 「建物の中にあるプールですから、雨の日でも冬でも泳ぐことができます」(Karena merupakan kolam renang di dalam gedung, bisa berenang meskipun hari hujan atau musim dingin).',
      },
      {
        questionJp: '平日の夜はどうして泳ぎやすいですか。',
        questionId: 'Mengapa malam hari kerja mudah untuk berenang?',
        options: [
          '水が昼より温かいからです。',
          '料金が無料になるからです。',
          '日曜日より人が少ないからです。',
          '先生が泳ぎ方を教えてくれるからです。',
        ],
        optionsId: [
          'Karena airnya lebih hangat daripada siang hari.',
          'Karena biayanya menjadi gratis.',
          'Karena orangnya lebih sedikit daripada hari Minggu.',
          'Karena ada guru yang mengajari cara berenang.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan 「平日の夜は日曜日より人が少ないですから、とても泳ぎやすいです」(Karena malam hari kerja orangnya lebih sedikit daripada hari Minggu, sangat mudah untuk berenang).',
      },
      {
        questionJp: '来週の水曜日、わたしはだれとプールへ行きますか。',
        questionId: 'Hari Rabu minggu depan, dengan siapa saya akan pergi ke kolam renang?',
        options: [
          '一人で行きます。',
          '会社の友達と行きます。',
          '学校の先生と行きます。',
          '家族と行きます。',
        ],
        optionsId: [
          'Pergi sendirian.',
          'Pergi bersama teman kantor.',
          'Pergi bersama guru sekolah.',
          'Pergi bersama keluarga.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga tertulis 「きょう会社の友達にこのプールのことを話しました。…来週の水曜日に、一緒に泳ぎに行きましょうと約束しました」(Hari ini saya bercerita kepada teman kantor, dan berjanji pergi berenang bersama Rabu minggu depan).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Toko Roti Baru di Depan Sekolah',
    titleJp: '学校の前の新しいパン屋',
    paragraphs: [
      {
        jp: '先週の月曜日、わたしの日本語学校のすぐ前に新しいパン屋が開きました。白い壁と大きいガラスの窓があって、とてもおしゃれな店です。朝八時から開いていますから、授業の前に買うことができます。学校へ歩いて行く時、店の前からいつも焼きたてのパンのいいにおいがします。学生たちに人気があって、毎日たくさんの人が入っています。',
        id: 'Hari Senin minggu lalu, sebuah toko roti baru buka tepat di depan sekolah bahasa Jepang saya. Toko itu berdinding putih dengan jendela kaca besar, sangat bergaya. Karena buka mulai pukul delapan pagi, kami bisa membeli sebelum pelajaran dimulai. Saat berjalan menuju sekolah, aroma harum roti yang baru dipanggang selalu tercium dari depan toko. Toko ini populer di kalangan siswa, dan setiap hari banyak orang yang masuk.',
      },
      {
        jp: 'きのうの朝、わたしは初めてそのパン屋へ入ってみました。店の中にはいろいろなパンがきれいに並んでいました。わたしはクリームパンとカレーパンを一つずつ買いました。値段は二つで三百六十円でした。スーパーのパンより少し高いですが、まだ温かくてとても美味しそうでした。',
        id: 'Kemarin pagi, saya mencoba masuk ke toko roti itu untuk pertama kalinya. Di dalam toko berbagai macam roti tertata dengan rapi. Saya membeli masing-masing satu roti krim dan roti kari. Harga keduanya adalah tiga ratus enam puluh yen. Meskipun sedikit lebih mahal daripada roti supermarket, rotinya masih hangat dan terlihat sangat enak.',
      },
      {
        jp: '昼休みに、教室でクラスメートのケンさんと一緒に昼ご飯を食べました。カレーパンの中は少し辛くて、外はさくさくしていて最高でした。ケンさんは「あそこのメロンパンもとても美味しいよ」と教えてくれました。それを聞いて、わたしはメロンパンも食べたくなりました。あしたの朝は少し早く学校へ来て、メロンパンを買いたいです。',
        id: 'Pada jam istirahat siang, saya makan siang bersama teman sekelas saya, Ken, di ruang kelas. Bagian dalam roti karinya sedikit pedas dan luarnya renyah, luar biasa enak. Ken memberi tahu saya, "Roti melon di sana juga sangat enak lho." Mendengar itu, saya jadi ingin makan roti melon juga. Besok pagi saya ingin datang ke sekolah sedikit lebih awal dan membeli roti melon.',
      },
    ],
    questions: [
      {
        questionJp: '新しいパン屋はどこに開きましたか。',
        questionId: 'Di mana toko roti baru itu dibuka?',
        options: [
          '駅の北口の前です。',
          'スーパーの二階です。',
          'アパートの隣です。',
          '日本語学校のすぐ前です。',
        ],
        optionsId: [
          'Di depan pintu utara stasiun.',
          'Di lantai dua supermarket.',
          'Di sebelah apartemen.',
          'Tepat di depan sekolah bahasa Jepang.',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebutkan 「わたしの日本語学校のすぐ前に新しいパン屋が開きました」(Sebuah toko roti baru buka tepat di depan sekolah bahasa Jepang saya).',
      },
      {
        questionJp: 'きのうの朝、わたしは何を買いましたか。',
        questionId: 'Kemarin pagi, apa yang saya beli?',
        options: [
          'メロンパンとサンドイッチを買いました。',
          'クリームパンとカレーパンを買いました。',
          'カレーパンを二つ買いました。',
          '食パンとコーヒーを買いました。',
        ],
        optionsId: [
          'Membeli roti melon dan roti lapis.',
          'Membeli roti krim dan roti kari.',
          'Membeli dua roti kari.',
          'Membeli roti tawar dan kopi.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyatakan 「わたしはクリームパンとカレーパンを一つずつ買いました」(Saya membeli masing-masing satu roti krim dan roti kari).',
      },
      {
        questionJp: 'あしたの朝、わたしはどうして少し早く学校へ来たいですか。',
        questionId: 'Besok pagi, mengapa saya ingin datang ke sekolah sedikit lebih awal?',
        options: [
          'パン屋でメロンパンを買いたいからです。',
          '教室で漢字のテストを勉強したいからです。',
          'ケンさんと話したいからです。',
          '先生に宿題を出したいからです。',
        ],
        optionsId: [
          'Karena ingin membeli roti melon di toko roti.',
          'Karena ingin belajar untuk ujian kanji di kelas.',
          'Karena ingin berbicara dengan Ken.',
          'Karena ingin mengumpulkan PR kepada guru.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menjelaskan 「あしたの朝は少し早く学校へ来て、メロンパンを買いたいです」(Besok pagi saya ingin datang ke sekolah sedikit lebih awal dan membeli roti melon).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Pemandian Air Panas di Kota Kecil',
    titleJp: '小さい町の温泉',
    paragraphs: [
      {
        jp: '先月の土曜日、わたしは友達と一緒に山の近くの小さい温泉の町へ行きました。わたしの町から電車で一時間半くらいかかりました。駅を出ると、すぐ前にきれいな川が流れていて、空気がとてもおいしかったです。町の通りには古い旅館やお土産屋が並んでいました。東京よりずっと静かで、歩くだけで楽しい場所でした。',
        id: 'Hari Sabtu bulan lalu, saya pergi bersama teman ke kota pemandian air panas kecil di dekat gunung. Dari kota saya membutuhkan waktu sekitar satu setengah jam naik kereta. Begitu keluar stasiun, tepat di depan mengalir sungai yang jernih dan udaranya sangat segar. Di jalan kota berjajar penginapan tradisional tua dan toko oleh-oleh. Jauh lebih tenang daripada Tokyo, tempat yang menyenangkan hanya dengan berjalan kaki saja.',
      },
      {
        jp: 'わたしたちは駅から十分くらい歩いて、大きい温泉の建物に着きました。お金を払って中へ入ると、広いお風呂と外のお風呂がありました。外のお風呂からは緑の山がよく見えました。お湯は少し熱かったですが、とても気持ちよかったです。一時間くらいゆっくり入って、一週間の疲れが全部とれました。',
        id: 'Kami berjalan sekitar sepuluh menit dari stasiun dan tiba di gedung pemandian air panas yang besar. Setelah membayar dan masuk ke dalam, ada pemandian luas dan pemandian luar ruangan. Dari pemandian luar ruangan, gunung yang hijau terlihat dengan jelas. Air panasnya sedikit panas, tetapi terasa sangat nyaman. Setelah berendam santai sekitar satu jam, seluruh rasa lelah selama seminggu hilang.',
      },
      {
        jp: 'お風呂を出てから、休む部屋で冷たい牛乳を飲みました。温泉のあとの牛乳はいつもよりずっと美味しいと感じました。それから、近くの小さい食堂で温かいそばを食べました。帰る前に駅のお土産屋で、会社の友達にお菓子を買いました。今度は冬に雪を見ながら、またこの温泉へ入りたいです。',
        id: 'Setelah keluar dari pemandian, kami minum susu dingin di ruang istirahat. Saya merasa susu setelah berendam air panas jauh lebih enak daripada biasanya. Setelah itu, kami makan soba hangat di warung makan kecil dekat situ. Sebelum pulang, di toko oleh-oleh stasiun saya membeli camilan untuk teman kantor. Lain kali pada musim dingin saya ingin berendam di pemandian air panas ini lagi sambil melihat salju.',
      },
    ],
    questions: [
      {
        questionJp: '駅を出ると、すぐ前に何がありましたか。',
        questionId: 'Begitu keluar dari stasiun, ada apa tepat di depannya?',
        options: [
          '大きいスーパーがありました。',
          '広い公園がありました。',
          'きれいな川が流れていました。',
          '高いビルが並んでいました。',
        ],
        optionsId: [
          'Ada supermarket besar.',
          'Ada taman yang luas.',
          'Mengalir sungai yang jernih.',
          'Berjajar gedung tinggi.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「駅を出ると、すぐ前にきれいな川が流れていて」(Begitu keluar dari stasiun, tepat di depan mengalir sungai yang jernih).',
      },
      {
        questionJp: '外のお風呂から何が見えましたか。',
        questionId: 'Apa yang terlihat dari pemandian luar ruangan?',
        options: [
          '青い海が見えました。',
          '大きい駅が見えました。',
          '古いお寺が見えました。',
          '緑の山がよく見えました。',
        ],
        optionsId: [
          'Terlihat laut biru.',
          'Terlihat stasiun besar.',
          'Terlihat kuil tua.',
          'Terlihat gunung hijau dengan jelas.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyatakan 「外のお風呂からは緑の山がよく見えました」(Dari pemandian luar ruangan, gunung hijau terlihat dengan jelas).',
      },
      {
        questionJp: '帰る前に、わたしは駅のお土産屋で何を買いましたか。',
        questionId: 'Sebelum pulang, apa yang saya beli di toko oleh-oleh stasiun?',
        options: [
          '会社の友達にお菓子を買いました。',
          '冷たい牛乳を二本買いました。',
          '家族に絵はがきを買いました。',
          '新しいタオルを買いました。',
        ],
        optionsId: [
          'Membeli camilan untuk teman kantor.',
          'Membeli dua botol susu dingin.',
          'Membeli kartu pos untuk keluarga.',
          'Membeli handuk baru.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menjelaskan 「帰る前に駅のお土産屋で、会社の友達にお菓子を買いました」(Sebelum pulang, di toko oleh-oleh stasiun saya membeli camilan untuk teman kantor).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Kantin Universitas yang Murah dan Ramai',
    titleJp: '安くてにぎやかな大学の食堂',
    paragraphs: [
      {
        jp: 'わたしの大学には大きい食堂が二つあります。わたしはいつも図書館の隣にある第一食堂で昼ご飯を食べています。外のレストランよりずっと安くて、四百円くらいでおなかいっぱいになります。メニューは毎日少し変わりますから、飽きません。特にカレーライスとしょうゆラーメンが学生たちにとても人気です。',
        id: 'Di universitas saya ada dua kantin besar. Saya selalu makan siang di Kantin Pertama yang berada di sebelah perpustakaan. Harganya jauh lebih murah daripada restoran di luar, dan dengan sekitar empat ratus yen sudah kenyang. Karena menunya sedikit berubah setiap hari, tidak membosankan. Terutama nasi kari dan ramen kecap sangat populer di kalangan mahasiswa.',
      },
      {
        jp: '十二時から十二時半までは、食堂が一番にぎやかです。その時間は席がなかなか見つかりませんし、料理をもらうのにも並びます。ですから、わたしは午前の授業が早く終わる日は、十一時四十五分に食堂へ行きます。十二時半まで授業がある日は、一時ごろに行ってゆっくり食べます。窓の近くの席からは大学の庭の大きい木が見えます。',
        id: 'Dari pukul dua belas sampai setengah satu siang adalah waktu kantin paling ramai. Pada jam itu tempat duduk sulit ditemukan, dan untuk mengambil makanan juga harus antre. Oleh karena itu, pada hari ketika kuliah pagi selesai lebih cepat, saya pergi ke kantin pukul sebelas lewat empat puluh lima menit. Pada hari ketika ada kuliah sampai setengah satu, saya pergi sekitar pukul satu dan makan dengan santai. Dari kursi dekat jendela terlihat pohon besar di halaman universitas.',
      },
      {
        jp: 'きょうは午前の授業が十一時半に終わりましたから、友達のタナカさんと早めに食堂へ行きました。わたしはからあげの定食を食べて、タナカさんはうどんを食べました。食べながら、来週のテストのことや週末の予定について話しました。昼ご飯を食べてから、二人で隣の図書館へ行って二時間勉強しました。大学に安くて美味しい食堂があって本当に便利です。',
        id: 'Hari ini karena kuliah pagi selesai pukul setengah dua belas, saya pergi ke kantin lebih awal bersama teman saya, Tanaka. Saya makan paket ayam goreng karaage, dan Tanaka makan udon. Sambil makan, kami berbicara tentang ujian minggu depan dan rencana akhir pekan. Setelah makan siang, kami berdua pergi ke perpustakaan sebelah dan belajar selama dua jam. Sangat praktis karena ada kantin yang murah dan enak di universitas.',
      },
    ],
    questions: [
      {
        questionJp: '第一食堂はどこにありますか。',
        questionId: 'Di mana letak Kantin Pertama?',
        options: [
          '駅のすぐ前にあります。',
          '図書館の隣にあります。',
          '体育館の二階にあります。',
          '大学の門の外にあります。',
        ],
        optionsId: [
          'Tepat di depan stasiun.',
          'Di sebelah perpustakaan.',
          'Di lantai dua gedung olahraga.',
          'Di luar gerbang universitas.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan 「わたしはいつも図書館の隣にある第一食堂で昼ご飯を食べています」(Saya selalu makan siang di Kantin Pertama yang berada di sebelah perpustakaan).',
      },
      {
        questionJp: 'わたしはどうして十二時から十二時半までに食堂へ行かないようにしていますか。',
        questionId: 'Mengapa saya berusaha tidak pergi ke kantin antara pukul 12.00 sampai 12.30?',
        options: [
          'その時間は食堂がしまっているからです。',
          'カレーライスが売り切れるからです。',
          '一番にぎやかで、席が見つかりにくく並ぶからです。',
          '値段が高くなるからです。',
        ],
        optionsId: [
          'Karena pada jam itu kantin tutup.',
          'Karena nasi kari habis terjual.',
          'Karena paling ramai, sulit mencari kursi dan harus antre.',
          'Karena harganya menjadi lebih mahal.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menjelaskan 「十二時から十二時半までは、食堂が一番にぎやかです。その時間は席がなかなか見つかりませんし、料理をもらうのにも並びます」(Pukul 12.00–12.30 paling ramai, sulit dapat kursi dan harus antre).',
      },
      {
        questionJp: 'きょう昼ご飯を食べてから、わたしとタナカさんは何をしましたか。',
        questionId: 'Hari ini setelah makan siang, apa yang dilakukan saya dan Tanaka?',
        options: [
          '図書館へ行って二時間勉強しました。',
          '大学の庭を散歩しました。',
          '喫茶店でコーヒーを飲みました。',
          'すぐ家へ帰りました。',
        ],
        optionsId: [
          'Pergi ke perpustakaan dan belajar selama dua jam.',
          'Jalan-jalan di halaman universitas.',
          'Minum kopi di kafe.',
          'Langsung pulang ke rumah.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga tertulis 「昼ご飯を食べてから、二人で隣の図書館へ行って二時間勉強しました」(Setelah makan siang, kami berdua pergi ke perpustakaan sebelah dan belajar selama dua jam).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Akuarium Besar di Tepi Laut',
    titleJp: '海の近くの大きい水族館',
    paragraphs: [
      {
        jp: 'きのうの日曜日、わたしは姉と一緒に海の近くの大きい水族館へ行きました。本当は公園へピクニックに行く予定でしたが、朝から強い雨が降っていました。水族館は建物の中ですから、雨の日でもぬれないで楽しめます。家から電車で四十分乗って、駅から歩いて八分で着きました。中へ入ると、青い光がとてもきれいでした。',
        id: 'Hari Minggu kemarin, saya pergi ke akuarium besar di dekat laut bersama kakak perempuan saya. Sebenarnya kami berencana piknik ke taman, tetapi sejak pagi turun hujan deras. Karena akuarium berada di dalam gedung, pada hari hujan pun bisa dinikmati tanpa kehujanan. Dari rumah kami naik kereta selama empat puluh menit, lalu berjalan kaki delapan menit dari stasiun hingga tiba. Begitu masuk ke dalam, cahaya birunya sangat indah.',
      },
      {
        jp: '一番大きい水そうには、赤い魚や青い魚がたくさん泳いでいました。大きいさめやうみがめもゆっくり泳いでいて、見ているだけで涼しい気持ちになりました。午後二時から、いるかのショーが始まりました。いるかが高くジャンプした時、お客さんたちはみんな拍手をしました。わたしは初めているかのショーを見ましたから、とても感動しました。',
        id: 'Di tangki air yang paling besar, ada banyak ikan merah dan ikan biru yang berenang. Hiu besar dan penyu laut juga berenang perlahan, sehingga hanya dengan melihatnya saja terasa sejuk. Mulai pukul dua siang, pertunjukan lumba-lumba dimulai. Ketika lumba-lumba melompat tinggi, semua pengunjung bertepuk tangan. Karena ini pertama kalinya saya melihat pertunjukan lumba-lumba, saya sangat terkesan.',
      },
      {
        jp: 'ショーが終わってから、水族館の三階にあるレストランへ行きました。窓から雨の海を見ながら、おいしい魚のご飯を食べました。帰りに出口の近くの店で、小さいぺんぎんのキーホルダーを買いました。雨の日でしたが、姉ととてもいい一日を過ごすことができました。次は夏休みに天気のいい日にもう一度来たいです。',
        id: 'Setelah pertunjukan selesai, kami pergi ke restoran yang berada di lantai tiga akuarium. Sambil melihat laut yang diguyur hujan dari jendela, kami makan hidangan ikan yang lezat. Saat pulang, di toko dekat pintu keluar saya membeli gantungan kunci penguin kecil. Meskipun hari hujan, saya bisa menghabiskan hari yang sangat menyenangkan bersama kakak. Berikutnya pada liburan musim panas saat cuaca cerah, saya ingin datang sekali lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしと姉はどうして公園ではなく水族館へ行きましたか。',
        questionId: 'Mengapa saya dan kakak pergi ke akuarium, bukan ke taman?',
        options: [
          '公園が休みだったからです。',
          '姉が魚を一番好きだからです。',
          '水族館の切符をもらったからです。',
          '朝から強い雨が降っていたからです。',
        ],
        optionsId: [
          'Karena tamannya sedang tutup.',
          'Karena kakak paling suka ikan.',
          'Karena mendapat tiket akuarium.',
          'Karena sejak pagi turun hujan deras.',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebutkan 「本当は公園へピクニックに行く予定でしたが、朝から強い雨が降っていました。水族館は建物の中ですから、雨の日でもぬれないで楽しめます」(Sebenarnya berencana ke taman, tapi sejak pagi turun hujan deras, dan akuarium ada di dalam gedung).',
      },
      {
        questionJp: 'いるかのショーは何時から始まりましたか。',
        questionId: 'Pukul berapa pertunjukan lumba-lumba dimulai?',
        options: [
          '午前十時からです。',
          '午後二時からです。',
          '午後三時からです。',
          '正午からです。',
        ],
        optionsId: [
          'Mulai pukul sepuluh pagi.',
          'Mulai pukul dua siang.',
          'Mulai pukul tiga sore.',
          'Mulai tengah hari.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyatakan 「午後二時から、いるかのショーが始まりました」(Mulai pukul dua siang, pertunjukan lumba-lumba dimulai).',
      },
      {
        questionJp: 'レストランはどこにありましたか。',
        questionId: 'Di mana letak restorannya?',
        options: [
          '水族館の三階にありました。',
          '駅のすぐ隣にありました。',
          '水族館の入り口の外にありました。',
          '公園の中にありました。',
        ],
        optionsId: [
          'Di lantai tiga akuarium.',
          'Tepat di sebelah stasiun.',
          'Di luar pintu masuk akuarium.',
          'Di dalam taman.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menjelaskan 「ショーが終わってから、水族館の三階にあるレストランへ行きました」(Setelah pertunjukan selesai, kami pergi ke restoran di lantai tiga akuarium).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Toko Bunga di Sudut Jalan',
    titleJp: '道の角の花屋',
    paragraphs: [
      {
        jp: 'わたしの家からバス停へ行く途中の道の角に、小さい花屋があります。店の外にも赤や黄色や白い花がたくさん並んでいて、とても明るいです。毎朝そこを通る時、きれいな花を見ていい気持ちになります。季節によって並んでいる花が変わりますから、いつも楽しみです。春はチューリップが多くて、夏はひまわりがたくさんあります。',
        id: 'Di sudut jalan dalam perjalanan dari rumah saya ke halte bus, ada sebuah toko bunga kecil. Di luar toko juga berjajar banyak bunga merah, kuning, dan putih, sehingga terlihat sangat cerah. Setiap pagi saat lewat di sana, saya merasa senang melihat bunga-bunga yang indah. Karena bunga yang dipajang berubah sesuai musim, saya selalu menantikannya. Pada musim semi banyak tulip, dan pada musim panas ada banyak bunga matahari.',
      },
      {
        jp: 'きのうは日本語学校の先生のお別れ会がありました。先生は来月から別の町の学校へ行くことになりました。わたしは先生にありがとうの気持ちを伝えたかったですから、朝その花屋へ寄りました。店の人に「先生にあげる花を買いたいです」と話しました。店の人はやさしいピンクと白い花を選んで、きれいな紙で包んでくれました。',
        id: 'Kemarin ada acara perpisahan guru sekolah bahasa Jepang saya. Mulai bulan depan guru akan pergi ke sekolah di kota lain. Karena saya ingin menyampaikan rasa terima kasih kepada guru, pagi hari saya mampir ke toko bunga itu. Saya berbicara kepada penjaga toko, "Saya ingin membeli bunga untuk diberikan kepada guru." Penjaga toko memilihkan bunga berwarna merah muda lembut dan putih, lalu membungkusnya dengan kertas yang cantik.',
      },
      {
        jp: 'お別れ会でその花をわたすと、先生はとても喜んでくれました。「部屋に飾りますね」と言って笑っていました。わたしも自分の部屋に花を置きたくなりましたから、帰りにまたその花屋へ行きました。小さい黄色い花を三本買って、家のテーブルの上に飾りました。部屋が少し明るくなって、勉強も頑張れそうです。',
        id: 'Ketika saya menyerahkan bunga itu di acara perpisahan, guru sangat senang. Beliau tersenyum sambil berkata, "Akan saya pajang di kamar ya." Karena saya juga jadi ingin menaruh bunga di kamar sendiri, saat pulang saya pergi ke toko bunga itu lagi. Saya membeli tiga tangkai bunga kuning kecil dan memajangnya di atas meja rumah. Kamar saya menjadi sedikit lebih cerah dan rasanya saya bisa lebih semangat belajar.',
      },
    ],
    questions: [
      {
        questionJp: 'この花屋はどこにありますか。',
        questionId: 'Di mana letak toko bunga ini?',
        options: [
          '日本語学校の二階にあります。',
          '公園の真ん中にあります。',
          '家からバス停へ行く途中の道の角にあります。',
          'スーパーのすぐ後ろにあります。',
        ],
        optionsId: [
          'Di lantai dua sekolah bahasa Jepang.',
          'Di tengah-tengah taman.',
          'Di sudut jalan dalam perjalanan dari rumah ke halte bus.',
          'Tepat di belakang supermarket.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「わたしの家からバス停へ行く途中の道の角に、小さい花屋があります」(Di sudut jalan dalam perjalanan dari rumah ke halte bus, ada toko bunga kecil).',
      },
      {
        questionJp: 'きのうの朝、わたしはだれのために花を買いましたか。',
        questionId: 'Kemarin pagi, untuk siapa saya membeli bunga?',
        options: [
          '母の誕生日のためです。',
          '別の町へ行く日本語学校の先生のためです。',
          '同じクラスの友達のためです。',
          '自分の部屋に飾るためです。',
        ],
        optionsId: [
          'Untuk ulang tahun ibu.',
          'Untuk guru sekolah bahasa Jepang yang akan pindah ke kota lain.',
          'Untuk teman satu kelas.',
          'Untuk dipajang di kamar sendiri.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menjelaskan 「日本語学校の先生のお別れ会がありました。先生は来月から別の町の学校へ行くことになりました。…朝その花屋へ寄りました。店の人に『先生にあげる花を買いたいです』と話しました」(Pagi hari saya membeli bunga untuk guru bahasa Jepang yang akan pindah ke sekolah di kota lain).',
      },
      {
        questionJp: '帰りにわたしは何を買って、どこに飾りましたか。',
        questionId: 'Saat pulang, apa yang saya beli dan di mana saya memajangnya?',
        options: [
          '赤いチューリップを買って、玄関に飾りました。',
          '白い花を五本買って、窓の近くに飾りました。',
          '大きいひまわりを買って、本棚に飾りました。',
          '小さい黄色い花を三本買って、テーブルの上に飾りました。',
        ],
        optionsId: [
          'Membeli tulip merah dan memajangnya di pintu masuk.',
          'Membeli lima tangkai bunga putih dan memajangnya di dekat jendela.',
          'Membeli bunga matahari besar dan memajangnya di rak buku.',
          'Membeli tiga tangkai bunga kuning kecil dan memajangnya di atas meja.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga tertulis 「小さい黄色い花を三本買って、家のテーブルの上に飾りました」(Saya membeli tiga tangkai bunga kuning kecil dan memajangnya di atas meja rumah).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Gedung Olahraga Kota di Akhir Pekan',
    titleJp: '週末の市民体育館',
    paragraphs: [
      {
        jp: 'わたしは毎週日曜日の朝、町の市民体育館へバドミントンをしに行っています。市民体育館は駅の東口から歩いて十分くらいの所にあります。とても大きい建物で、一階に受付と着替える部屋があります。二階には広い運動の部屋があって、バスケットボールや卓球をしている人もいます。この町に住んでいる人なら、二百円で二時間使うことができます。',
        id: 'Setiap hari Minggu pagi, saya pergi ke gedung olahraga kota untuk bermain bulu tangkis. Gedung olahraga kota berada sekitar sepuluh menit berjalan kaki dari pintu timur stasiun. Gedungnya sangat besar, di lantai satu ada meja resepsionis dan ruang ganti. Di lantai dua ada aula olahraga yang luas, dan ada juga orang yang bermain bola basket atau tenis meja. Jika tinggal di kota ini, kita bisa menggunakannya selama dua jam dengan biaya dua ratus yen.',
      },
      {
        jp: 'わたしは去年の秋から、町のバドミントンのサークルに入りました。メンバーは大学生から会社員まで、いろいろな年齢の人が十五人くらいいます。みんなとても親切で、最初は上手じゃなかったわたしにも楽しく教えてくれました。毎週九時から十一時まで、たくさん走って汗をかきます。運動したあとは、いつも気分がすっきりします。',
        id: 'Sejak musim gugur tahun lalu, saya bergabung dengan klub bulu tangkis kota. Anggotanya sekitar lima belas orang dari berbagai usia, mulai dari mahasiswa hingga pekerja kantoran. Semuanya sangat ramah dan mengajari saya dengan menyenangkan meskipun awalnya saya belum mahir. Setiap minggu dari pukul sembilan sampai pukul sebelas, kami banyak berlari dan berkeringat. Setelah berolahraga, perasaan saya selalu menjadi segar.',
      },
      {
        jp: 'きのうの日曜日も、二時間みんなで試合をして楽しみました。終わったあと、着替えてからサークルの人たちと駅の近くのうどん屋へ行きました。運動のあとの温かい天ぷらうどんは本当に美味しかったです。食べながら、来月の小さい大会に出ましょうとみんなで話しました。来週の日曜日も休まないで練習に行きたいです。',
        id: 'Hari Minggu kemarin juga, kami semua bersenang-senang bermain pertandingan selama dua jam. Setelah selesai dan berganti pakaian, saya pergi ke kedai udon di dekat stasiun bersama anggota klub. Udon tempura hangat setelah berolahraga benar-benar enak. Sambil makan, kami semua berbicara untuk ikut serta dalam turnamen kecil bulan depan. Hari Minggu depan saya juga ingin pergi latihan tanpa absen.',
      },
    ],
    questions: [
      {
        questionJp: '市民体育館の二階には何がありますか。',
        questionId: 'Ada apa di lantai dua gedung olahraga kota?',
        options: [
          '広い運動の部屋があります。',
          '受付と着替える部屋があります。',
          'おいしいうどん屋があります。',
          '大きいプールがあります。',
        ],
        optionsId: [
          'Ada aula olahraga yang luas.',
          'Ada resepsionis dan ruang ganti.',
          'Ada kedai udon yang enak.',
          'Ada kolam renang besar.',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan 「二階には広い運動の部屋があって、バスケットボールや卓球をしている人もいます」(Di lantai dua ada aula olahraga yang luas).',
      },
      {
        questionJp: 'バドミントンの練習は毎週何時から何時までですか。',
        questionId: 'Latihan bulu tangkis setiap minggu dari pukul berapa sampai pukul berapa?',
        options: [
          '八時から十時までです。',
          '十時から十二時までです。',
          '九時から十一時までです。',
          '午後一時から三時までです。',
        ],
        optionsId: [
          'Dari pukul delapan sampai pukul sepuluh.',
          'Dari pukul sepuluh sampai pukul dua belas.',
          'Dari pukul sembilan sampai pukul sebelas.',
          'Dari pukul satu siang sampai pukul tiga sore.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyatakan 「毎週九時から十一時まで、たくさん走って汗をかきます」(Setiap minggu dari pukul sembilan sampai pukul sebelas kami banyak berlari dan berkeringat).',
      },
      {
        questionJp: 'きのう練習が終わったあと、わたしはみんなとどこへ行きましたか。',
        questionId: 'Kemarin setelah latihan selesai, ke mana saya pergi bersama semuanya?',
        options: [
          '体育館の隣の公園へ行きました。',
          '駅の近くのうどん屋へ行きました。',
          '大きいスーパーへ行きました。',
          '駅の前の喫茶店へ行きました。',
        ],
        optionsId: [
          'Pergi ke taman di sebelah gedung olahraga.',
          'Pergi ke kedai udon di dekat stasiun.',
          'Pergi ke supermarket besar.',
          'Pergi ke kafe di depan stasiun.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga tertulis 「終わったあと、着替えてからサークルの人たちと駅の近くのうどん屋へ行きました」(Setelah selesai dan berganti pakaian, saya pergi ke kedai udon di dekat stasiun bersama anggota klub).',
      },
    ],
    level: 'medium',
  },
];
