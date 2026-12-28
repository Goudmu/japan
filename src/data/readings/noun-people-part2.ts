import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_PEOPLE_PART2: QuizReadingRaw[] = [
  // 1. Deskripsi anggota keluarga beserta pekerjaan masing-masing
  {
    title: 'Keluarga dan Pekerjaan Masing-masing',
    titleJp: 'わたしの家族と仕事',
    paragraphs: [
      {
        jp: 'わたしの家族は四人で、今、名古屋の静かな町に住んでいます。父と母と姉とわたしです。家族はみんなちがう仕事や勉強をしています。朝はみんな出る時間がちがいますから、台所はとてもにぎやかです。でも、夜はできるだけいっしょに晩ごはんを食べます。',
        id: 'Keluarga saya terdiri dari empat orang, dan sekarang kami tinggal di kota yang tenang di Nagoya. Ada ayah, ibu, kakak perempuan, dan saya. Semua anggota keluarga memiliki pekerjaan atau pelajaran yang berbeda-beda. Karena waktu berangkat setiap orang di pagi hari berbeda, dapur menjadi sangat ramai. Namun, pada malam hari kami berusaha makan malam bersama sebisa mungkin.',
      },
      {
        jp: '父は駅の仕事をしていて、毎日朝六時半に家を出ます。たくさんの人の切符を見たり、道を案内したりします。母は小学校の先生で、子供たちに音楽を教えています。とてもやさしい先生ですから、生徒たちに人気があります。姉は町の大きい花屋で働いていて、きれいな花束を作るのが上手です。',
        id: 'Ayah bekerja di stasiun dan setiap hari berangkat dari rumah pukul setengah tujuh pagi. Beliau memeriksa tiket banyak orang dan menunjukkan jalan. Ibu adalah guru sekolah dasar dan mengajarkan musik kepada anak-anak. Karena beliau guru yang sangat ramah, beliau populer di kalangan murid-murid. Kakak perempuan bekerja di toko bunga besar di kota dan pandai membuat buket bunga yang indah.',
      },
      {
        jp: 'わたしは高校二年生で、毎日自転車で学校へ通っています。今、英語と歴史の勉強をがんばっています。休みの日には、ときどき姉の花屋へ行って仕事を手伝います。父も母も姉も自分の仕事をとても楽しんでいます。わたしも将来、人のやくにたつ仕事をしたいです。',
        id: 'Saya adalah siswa kelas dua SMA dan setiap hari pergi ke sekolah naik sepeda. Sekarang saya sedang giat belajar bahasa Inggris dan sejarah. Pada hari libur, kadang-kadang saya pergi ke toko bunga kakak perempuan untuk membantu pekerjaannya. Ayah, ibu, dan kakak perempuan semuanya sangat menikmati pekerjaan mereka masing-masing. Saya pun di masa depan ingin melakukan pekerjaan yang bermanfaat bagi orang lain.',
      },
    ],
    questions: [
      {
        questionJp: 'お母さんはどんな仕事をしていますか。',
        questionId: 'Pekerjaan apa yang dilakukan oleh ibu?',
        options: [
          '駅の仕事をしています。',
          '大きい花屋で働いています。',
          '小学校で音楽を教えています。',
          '高校で歴史を教えています。',
        ],
        optionsId: [
          'Bekerja di stasiun.',
          'Bekerja di toko bunga besar.',
          'Mengajar musik di sekolah dasar.',
          'Mengajar sejarah di SMA.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 dijelaskan 「母は小学校の先生で、子供たちに音楽を教えています」 (Ibu adalah guru sekolah dasar dan mengajarkan musik kepada anak-anak).',
      },
      {
        questionJp: 'お父さんは毎朝何時に家を出ますか。',
        questionId: 'Pukul berapa ayah berangkat dari rumah setiap pagi?',
        options: [
          '朝六時半です。',
          '朝六時です。',
          '朝七時半です。',
          '朝八時です。',
        ],
        optionsId: [
          'Pukul setengah tujuh pagi.',
          'Pukul enam pagi.',
          'Pukul setengah delapan pagi.',
          'Pukul delapan pagi.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「父は駅の仕事をしていて、毎日朝六時半に家を出ます」 (Ayah bekerja di stasiun dan setiap hari berangkat dari rumah pukul setengah tujuh pagi).',
      },
      {
        questionJp: 'わたしは休みの日にときどき何をしますか。',
        questionId: 'Apa yang kadang-kadang saya lakukan pada hari libur?',
        options: [
          '父の駅へ切符を買いに行きます。',
          '母の小学校で音楽を習います。',
          '家族と名古屋へ旅行に行きます。',
          '姉の花屋で仕事を手伝います。',
        ],
        optionsId: [
          'Pergi membeli tiket ke stasiun ayah.',
          'Belajar musik di SD tempat ibu mengajar.',
          'Pergi berwisata ke Nagoya bersama keluarga.',
          'Membantu pekerjaan di toko bunga kakak perempuan.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 disebutkan 「休みの日には、ときどき姉の花屋へ行って仕事を手伝います」 (Pada hari libur, kadang-kadang saya pergi ke toko bunga kakak perempuan untuk membantu pekerjaannya).',
      },
    ],
    level: 'easy',
  },

  // 2. Cerita tentang kakak laki-laki yang tinggal dan bekerja di kota lain
  {
    title: 'Kakak Laki-laki yang Bekerja di Sapporo',
    titleJp: '札幌で働く兄',
    paragraphs: [
      {
        jp: 'わたしには三歳上の兄がいます。名前はひろきです。兄は二年前から北海道の札幌に住んでいます。大学のあとで札幌の大きいホテルに就職しました。わたしの家族は千葉に住んでいますから、兄の家はとても遠いです。',
        id: 'Saya memiliki kakak laki-laki yang lebih tua tiga tahun. Namanya Hiroki. Sejak dua tahun yang lalu, kakak tinggal di Sapporo, Hokkaido. Setelah lulus universitas, dia mulai bekerja di sebuah hotel besar di Sapporo. Karena keluarga saya tinggal di Chiba, rumah kakak sangat jauh.',
      },
      {
        jp: '兄はホテルのフロントで働いています。外国からのお客さんがたくさん来ますから、毎日英語を使って話します。仕事はとてもいそがしいですが、兄は人と話すのが大好きです。今は駅の近くの小さいアパートで一人ぐらしをしています。ときどき自分でカレーやみそ汁を作るそうです。',
        id: 'Kakak bekerja di bagian resepsionis hotel. Karena banyak tamu datang dari luar negeri, setiap hari dia berbicara menggunakan bahasa Inggris. Pekerjaannya sangat sibuk, tetapi kakak sangat suka berbicara dengan orang lain. Sekarang dia tinggal sendirian di apartemen kecil dekat stasiun. Katanya kadang-kadang dia memasak kari dan sup miso sendiri.',
      },
      {
        jp: '兄は一年に二回、夏休みとお正月に千葉へ帰って来ます。帰って来るとき、いつも札幌のおいしいチョコレートやチーズをおみやげに買って来てくれます。日曜日の夜には、よくビデオ電話で家族と話します。今年の冬休みに、わたしは初めて飛行機で札幌へ行くよていです。兄といっしょに雪まつりを見たり、おいしいラーメンを食べたりしたいです。',
        id: 'Kakak pulang ke Chiba dua kali dalam setahun, yaitu saat liburan musim panas dan Tahun Baru. Ketika pulang, dia selalu membelikan cokelat dan keju lezat dari Sapporo sebagai oleh-oleh. Pada hari Minggu malam, dia sering berbicara dengan keluarga melalui panggilan video. Pada liburan musim dingin tahun ini, saya berencana pergi ke Sapporo dengan pesawat untuk pertama kalinya. Saya ingin melihat festival salju dan makan ramen lezat bersama kakak.',
      },
    ],
    questions: [
      {
        questionJp: 'お兄さんは今、どこで働いていますか。',
        questionId: 'Di mana kakak laki-laki bekerja sekarang?',
        options: [
          '千葉の大きい会社です。',
          '札幌の大きいホテルです。',
          '札幌の大学の図書館です。',
          '駅の近くのラーメン屋です。',
        ],
        optionsId: [
          'Di perusahaan besar di Chiba.',
          'Di hotel besar di Sapporo.',
          'Di perpustakaan universitas di Sapporo.',
          'Di kedai ramen dekat stasiun.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 dan 2 disebutkan 「大学のあとで札幌の大きいホテルに就職しました」「兄はホテルのフロントで働いています」 (Kakak bekerja di resepsionis hotel besar di Sapporo).',
      },
      {
        questionJp: 'お兄さんは一年に何回千葉へ帰って来ますか。',
        questionId: 'Berapa kali dalam setahun kakak laki-laki pulang ke Chiba?',
        options: [
          '一年に一回です。',
          '一か月に一回です。',
          '一年に三回です。',
          '一年に二回です。',
        ],
        optionsId: [
          'Satu kali setahun.',
          'Satu kali sebulan.',
          'Tiga kali setahun.',
          'Dua kali setahun.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「兄は一年に二回、夏休みとお正月に千葉へ帰って来ます」 (Kakak pulang ke Chiba dua kali dalam setahun, yaitu saat liburan musim panas dan Tahun Baru).',
      },
      {
        questionJp: 'わたしは今年の冬休みにどうやって札幌へ行きますか。',
        questionId: 'Dengan apa saya akan pergi ke Sapporo pada liburan musim dingin tahun ini?',
        options: [
          '飛行機で行きます。',
          '電車で行きます。',
          'バスで行きます。',
          '船で行きます。',
        ],
        optionsId: [
          'Pergi dengan pesawat.',
          'Pergi dengan kereta.',
          'Pergi dengan bus.',
          'Pergi dengan kapal.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 dijelaskan 「今年の冬休みに、わたしは初めて飛行機で札幌へ行くよていです」 (Pada liburan musim dingin tahun ini, saya berencana pergi ke Sapporo dengan pesawat untuk pertama kalinya).',
      },
    ],
    level: 'medium',
  },

  // 3. Kunjungan kakek dan nenek ke rumah saat hari libur nasional
  {
    title: 'Kunjungan Kakek dan Nenek di Hari Libur Nasional',
    titleJp: '祝日に来た祖父と祖母',
    paragraphs: [
      {
        jp: '先週の月曜日は国の祝日でしたから、会社も学校も休みでした。その日、いなかに住んでいるおじいさんとおばあさんがわたしの家へ遊びに来ました。二人は朝早く電車に乗って、十時ごろ駅に着きました。父とわたしは車で駅までむかえに行きました。半年ぶりに会いましたから、みんなとてもうれしかったです。',
        id: 'Hari Senin minggu lalu adalah hari libur nasional, sehingga kantor maupun sekolah libur. Pada hari itu, kakek dan nenek yang tinggal di kampung datang berkunjung ke rumah saya. Mereka berdua naik kereta pagi-pagi sekali dan tiba di stasiun sekitar pukul sepuluh. Ayah dan saya pergi menjemput ke stasiun dengan mobil. Karena baru bertemu lagi setelah setengah tahun, semua orang sangat senang.',
      },
      {
        jp: 'おじいさんとおばあさんは大きいにもつを持って来ました。中には庭で作った新鮮なトマトやなす、それに甘いりんごがたくさん入っていました。昼ごはんは母とおばあさんがいっしょにちらしずしを作りました。わたしはおじいさんと居間でお茶を飲みながら、学校の話をたくさんしました。おじいさんはもう七十五歳ですが、声が大きくてとても元気です。',
        id: 'Kakek dan nenek membawa barang bawaan yang besar. Di dalamnya berisi banyak tomat dan terong segar hasil kebun, serta apel yang manis. Untuk makan siang, ibu dan nenek membuat chirashizushi bersama-sama. Saya mengobrol banyak tentang sekolah dengan kakek sambil minum teh di ruang keluarga. Kakek sudah berusia tujuh puluh lima tahun, tetapi suaranya lantang dan sangat sehat.',
      },
      {
        jp: '午後は天気がとてもよかったですから、家族みんなで近くの公園へ行きました。公園ではきれいな秋の花がたくさん咲いていました。ベンチに座って、みんなでおばあさんが持って来た和菓子を食べました。夕方五時ごろ、おじいさんとおばあさんは電車でいなかへ帰りました。とても楽しい祝日の一日になりました。',
        id: 'Pada siang hari karena cuacanya sangat cerah, seluruh keluarga pergi ke taman dekat rumah. Di taman mekar banyak bunga musim gugur yang indah. Kami duduk di bangku dan bersama-sama memakan kue tradisional Jepang yang dibawa nenek. Sekitar pukul lima sore, kakek dan nenek pulang ke kampung dengan kereta. Hari itu menjadi hari libur nasional yang sangat menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'おじいさんとおばあさんは何時ごろ駅に着きましたか。',
        questionId: 'Sekitar pukul berapa kakek dan nenek tiba di stasiun?',
        options: [
          '朝十時ごろです。',
          '朝八時ごろです。',
          '昼十二時ごろです。',
          '夕方五時ごろです。',
        ],
        optionsId: [
          'Sekitar pukul sepuluh pagi.',
          'Sekitar pukul delapan pagi.',
          'Sekitar pukul dua belas siang.',
          'Sekitar pukul lima sore.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 disebutkan 「二人は朝早く電車に乗って、十時ごろ駅に着きました」 (Mereka berdua naik kereta pagi-pagi sekali dan tiba di stasiun sekitar pukul sepuluh).',
      },
      {
        questionJp: '昼ごはんはだれが作りましたか。',
        questionId: 'Siapa yang membuat makan siang?',
        options: [
          '父とおじいさんです。',
          '父とわたしです。',
          '母とおばあさんです。',
          'わたしとおばあさんです。',
        ],
        optionsId: [
          'Ayah dan kakek.',
          'Ayah dan saya.',
          'Ibu dan nenek.',
          'Saya dan nenek.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「昼ごはんは母とおばあさんがいっしょにちらしずしを作りました」 (Untuk makan siang, ibu dan nenek membuat chirashizushi bersama-sama).',
      },
      {
        questionJp: '家族みんなで午後にどこへ行きましたか。',
        questionId: 'Ke mana seluruh keluarga pergi pada siang hari?',
        options: [
          'いなかの庭へ行きました。',
          '近くの公園へ行きました。',
          '駅のデパートへ行きました。',
          '和菓子の店へ行きました。',
        ],
        optionsId: [
          'Pergi ke kebun di kampung.',
          'Pergi ke taman dekat rumah.',
          'Pergi ke toserba di stasiun.',
          'Pergi ke toko kue tradisional.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 disebutkan 「午後は天気がとてもよかったですから、家族みんなで近くの公園へ行きました」 (Pada siang hari karena cuacanya sangat cerah, seluruh keluarga pergi ke taman dekat rumah).',
      },
    ],
    level: 'medium',
  },

  // 4. Kebiasaan makan malam bersama keluarga setiap hari Minggu
  {
    title: 'Makan Malam Keluarga Setiap Hari Minggu',
    titleJp: '毎週日曜日の晩ごはん',
    paragraphs: [
      {
        jp: 'わたしの家族は月曜日から土曜日まで毎日とてもいそがしいです。父は会社から帰るのがおそくて、よく夜九時ごろになります。兄は大学のアルバイトがありますから、外で食べることが多いです。わたしも学校の部活のあとで、母と二人だけで食べることがよくあります。ですから、平日はみんなでそろうことがあまりありません。',
        id: 'Keluarga saya sangat sibuk setiap hari dari Senin sampai Sabtu. Ayah pulang dari kantor larut malam, sering kali sekitar pukul sembilan malam. Karena kakak laki-laki memiliki kerja paruh waktu kuliah, dia sering makan di luar. Saya juga setelah kegiatan klub sekolah sering makan berdua saja dengan ibu. Oleh karena itu, pada hari kerja kami jarang bisa berkumpul semua.',
      },
      {
        jp: 'でも、毎週日曜日の夜六時は、かならず家族四人で晩ごはんを食べます。これはわたしの家の大切なルールです。日曜日の午後、父と母はスーパーへ行って、新鮮な魚や野菜をたくさん買います。夕方になると、父がキッチンで魚を焼いたり、なべ料理を作ったりします。兄とわたしはテーブルをふいて、はしやお茶わんをならべます。',
        id: 'Namun, setiap hari Minggu pukul enam malam, kami berempat pasti makan malam bersama. Ini adalah aturan penting di rumah saya. Pada hari Minggu siang, ayah dan ibu pergi ke supermarket dan membeli banyak ikan serta sayuran segar. Menjelang sore, ayah memanggang ikan atau membuat masakan panci panas di dapur. Kakak laki-laki dan saya mengelap meja, lalu menata sumpit dan mangkuk nasi.',
      },
      {
        jp: '食事のあいだはテレビを消して、いろいろな話をします。今週学校であったおもしろいことや、父の会社の話を聞きます。母が作ったおいしいサラダやスープを食べながら、みんなでたくさん笑います。ごはんのあとでは、温かい緑茶を飲みながら、季節のくだものを食べます。日曜日の晩ごはんの時間は、わたしが一週間で一番好きな時間です。',
        id: 'Selama makan, kami mematikan televisi dan mengobrol tentang berbagai hal. Kami mendengarkan hal-hal menarik yang terjadi di sekolah minggu ini dan cerita tentang kantor ayah. Sambil memakan salad dan sup lezat buatan ibu, kami semua banyak tertawa. Setelah makan nasi, kami memakan buah musiman sambil minum teh hijau hangat. Waktu makan malam hari Minggu adalah waktu yang paling saya sukai dalam seminggu.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして平日はみんなで晩ごはんを食べることがあまりありませんか。',
        questionId: 'Mengapa pada hari kerja kami jarang makan malam bersama semua?',
        options: [
          '毎週日曜日にしか料理を作らないからです。',
          '母が毎日夜おそくまで働いているからです。',
          '家族みんな外食のほうが好きだからです。',
          '毎日いそがしくて、帰る時間がちがうからです。',
        ],
        optionsId: [
          'Karena hanya memasak pada hari Minggu saja.',
          'Karena ibu setiap hari bekerja sampai larut malam.',
          'Karena semua anggota keluarga lebih suka makan di luar.',
          'Karena setiap hari sibuk dan waktu pulangnya berbeda.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 dijelaskan bahwa Senin sampai Sabtu keluarga sangat sibuk: ayah pulang malam, kakak kerja paruh waktu dan makan di luar, dan penulis ikut klub sekolah sehingga jarang berkumpul.',
      },
      {
        questionJp: '日曜日の夕方、お兄さんとわたしは何をしますか。',
        questionId: 'Pada Minggu sore, apa yang dilakukan kakak laki-laki dan saya?',
        options: [
          'スーパーへ魚を買いに行きます。',
          'テーブルをふいて、はしやお茶わんをならべます。',
          'キッチンで魚を焼いてスープを作ります。',
          'テレビを見ながらくだものを食べます。',
        ],
        optionsId: [
          'Pergi ke supermarket untuk membeli ikan.',
          'Mengelap meja, lalu menata sumpit dan mangkuk nasi.',
          'Memanggang ikan dan membuat sup di dapur.',
          'Memakan buah sambil menonton televisi.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「兄とわたしはテーブルをふいて、はしやお茶わんをならべます」 (Kakak laki-laki dan saya mengelap meja, lalu menata sumpit dan mangkuk nasi).',
      },
      {
        questionJp: '日曜日の晩ごはんについて、ただしいものはどれですか。',
        questionId: 'Mengenai makan malam hari Minggu, manakah pernyataan yang benar?',
        options: [
          '夜九時から家族四人で食べます。',
          'みんなでテレビを見ながら食べます。',
          'テレビを消して話しながら食べます。',
          'ごはんのあとで冷たいコーヒーを飲みます。',
        ],
        optionsId: [
          'Makan berempat mulai pukul sembilan malam.',
          'Makan bersama sambil menonton televisi.',
          'Mematikan televisi dan makan sambil mengobrol.',
          'Minum kopi dingin setelah makan nasi.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 disebutkan 「食事のあいだはテレビを消して、いろいろな話をします」 (Selama makan, kami mematikan televisi dan mengobrol tentang berbagai hal).',
      },
    ],
    level: 'hard',
  },

  // 5. Cerita tentang adik perempuan yang pandai bermain piano dan menggambar
  {
    title: 'Adik Perempuan yang Berbakat Seni',
    titleJp: 'ピアノと絵が上手な妹',
    paragraphs: [
      {
        jp: 'わたしには十一歳の妹がいます。名前はみおと言います。みおは小学校五年生で、とても明るくやさしい女の子です。みおの趣味はピアノをひくことと、絵をかくことです。小さいときから音楽と絵が大好きで、毎日楽しく練習しています。',
        id: 'Saya memiliki adik perempuan berusia sebelas tahun. Namanya Mio. Mio adalah siswi kelas lima SD dan merupakan anak perempuan yang sangat ceria dan baik hati. Hobi Mio adalah bermain piano dan menggambar. Sejak kecil dia sangat menyukai musik dan gambar, serta berlatih dengan senang setiap hari.',
      },
      {
        jp: 'みおは五歳からピアノを始めました。今は毎朝学校へ行く前に三十分ぐらい練習します。夕方帰ってからも、リビングのピアノでいろいろな曲をひきます。わたしはみおのひくやさしい音楽を聞くのが大好きです。先月、市のホールで発表会があって、みおはきれいな曲を上手にひきました。',
        id: 'Mio mulai bermain piano sejak usia lima tahun. Sekarang setiap pagi sebelum berangkat sekolah dia berlatih sekitar tiga puluh menit. Sepulang sekolah pada sore hari pun dia memainkan berbagai lagu di piano ruang tamu. Saya sangat suka mendengarkan musik lembut yang dimainkan Mio. Bulan lalu ada acara resital di gedung pertemuan kota, dan Mio memainkan lagu yang indah dengan mahir.',
      },
      {
        jp: 'みおは絵をかくことも本当に上手です。とくに猫や犬などの動物や、季節の花の絵をよくかきます。色えんぴつを使って、とてもきれいに色をぬります。先週の母の誕生日には、みおがかいたバラの絵をプレゼントしました。母はとてもよろこんで、その絵を今でも玄関にかざっています。',
        id: 'Mio juga benar-benar pandai menggambar. Terutama dia sering menggambar hewan seperti kucing dan anjing, serta bunga musiman. Dia mewarnai dengan sangat rapi menggunakan pensil warna. Pada ulang tahun ibu minggu lalu, dia menghadiahkan gambar bunga mawar yang digambarnya sendiri. Ibu sangat gembira dan sampai sekarang memajang gambar itu di pintu masuk rumah.',
      },
    ],
    questions: [
      {
        questionJp: 'みおさんは何歳からピアノを始めましたか。',
        questionId: 'Sejak usia berapa Mio mulai bermain piano?',
        options: [
          '三歳からです。',
          '四歳からです。',
          '五歳からです。',
          '十一歳からです。',
        ],
        optionsId: [
          'Sejak usia tiga tahun.',
          'Sejak usia empat tahun.',
          'Sejak usia lima tahun.',
          'Sejak usia sebelas tahun.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「みおは五歳からピアノを始めました」 (Mio mulai bermain piano sejak usia lima tahun).',
      },
      {
        questionJp: 'みおさんは母の誕生日に何をプレゼントしましたか。',
        questionId: 'Apa yang dihadiahkan Mio pada hari ulang tahun ibu?',
        options: [
          'かわいい猫の絵です。',
          '新しい色えんぴつです。',
          'ピアノの曲のCDです。',
          '自分でかいたバラの絵です。',
        ],
        optionsId: [
          'Gambar kucing yang lucu.',
          'Pensil warna yang baru.',
          'CD lagu piano.',
          'Gambar bunga mawar yang digambarnya sendiri.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 disebutkan 「先週の母の誕生日には、みおがかいたバラの絵をプレゼントしました」 (Pada ulang tahun ibu minggu lalu, dia menghadiahkan gambar bunga mawar yang digambarnya sendiri).',
      },
      {
        questionJp: 'みおさんについて、あっているものはどれですか。',
        questionId: 'Mengenai Mio, manakah pernyataan yang benar?',
        options: [
          '毎朝学校へ行く前にピアノを練習します。',
          '中学校二年生で、十一歳です。',
          '来月、市のホールで発表会があります。',
          'バラの絵は自分の部屋にかざっています。',
        ],
        optionsId: [
          'Setiap pagi berlatih piano sebelum berangkat ke sekolah.',
          'Siswi kelas dua SMP dan berusia sebelas tahun.',
          'Bulan depan ada acara resital di gedung pertemuan kota.',
          'Gambar bunga mawarnya dipajang di kamarnya sendiri.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 dijelaskan 「今は毎朝学校へ行く前に三十分ぐらい練習します」 (Sekarang setiap pagi sebelum berangkat sekolah dia berlatih sekitar tiga puluh menit).',
      },
    ],
    level: 'easy',
  },

  // 6. Memperkenalkan sahabat dekat yang dikenal sejak sekolah menengah
  {
    title: 'Sahabat Dekat Sejak SMP',
    titleJp: '中学校からの親友',
    paragraphs: [
      {
        jp: 'わたしの一番大切な友達は、りくさんです。りくさんとは中学校一年生のときに同じクラスになって、すぐ仲よくなりました。もう八年ぐらいの付き合いです。りくさんは背が少し高くて、いつもにこにこしています。とてもしんせつで、クラスのほかの友達からも人気がありました。',
        id: 'Teman saya yang paling berharga adalah Riku. Saya dan Riku menjadi satu kelas saat kelas satu SMP dan langsung menjadi akrab. Kami sudah berteman selama sekitar delapan tahun. Riku badannya agak tinggi dan selalu tersenyum ramah. Dia sangat baik hati dan juga populer di kalangan teman-teman kelas lainnya.',
      },
      {
        jp: '中学校のとき、わたしたちは二人ともバスケットボール部に入っていました。毎日放課後に体育館でいっしょに練習しました。テストの前には、よくわたしの家でいっしょに勉強しました。りくさんは英語が上手でしたから、いつもわたしに教えてくれました。わたしがこまったとき、りくさんはかならず話を聞いて助けてくれました。',
        id: 'Saat SMP, kami berdua sama-sama masuk klub bola basket. Setiap hari sepulang sekolah kami berlatih bersama di gedung olahraga. Sebelum ujian, kami sering belajar bersama di rumah saya. Karena Riku pandai bahasa Inggris, dia selalu mengajari saya. Ketika saya mengalami kesulitan, Riku pasti mendengarkan cerita saya dan membantu.',
      },
      {
        jp: '今はちがう大学に通っていますが、今でも一か月に一回ぐらい会います。よく駅の近くの喫茶店でコーヒーを飲みながら、大学やアルバイトの話をします。先月は二人で古い映画を見に行って、とても楽しかったです。りくさんは来年の春、一か月だけ外国へ勉強に行くと言いました。これからもずっとりくさんとよい友達でいたいです。',
        id: 'Sekarang kami berkuliah di universitas yang berbeda, tetapi sampai kini masih bertemu sekitar sebulan sekali. Kami sering berbicara tentang kuliah dan kerja paruh waktu sambil minum kopi di kafe dekat stasiun. Bulan lalu kami berdua pergi menonton film lama dan sangat menyenangkan. Riku berkata bahwa musim semi tahun depan dia akan pergi belajar ke luar negeri selama satu bulan saja. Mulai sekarang pun saya ingin terus menjadi teman baik dengan Riku.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしとりくさんはいつから友達ですか。',
        questionId: 'Sejak kapan saya dan Riku berteman?',
        options: [
          '小学校一年生のときからです。',
          '中学校一年生のときからです。',
          '高校一年生のときからです。',
          '大学一年生のときからです。',
        ],
        optionsId: [
          'Sejak kelas satu SD.',
          'Sejak kelas satu SMP.',
          'Sejak kelas satu SMA.',
          'Sejak tahun pertama universitas.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 disebutkan 「りくさんとは中学校一年生のときに同じクラスになって、すぐ仲よくなりました」 (Saya dan Riku menjadi satu kelas saat kelas satu SMP dan langsung akrab).',
      },
      {
        questionJp: '中学校のとき、りくさんはわたしに何を教えてくれましたか。',
        questionId: 'Saat SMP, apa yang diajarkan Riku kepada saya?',
        options: [
          '英語を教えてくれました。',
          '数学を教えてくれました。',
          'ピアノを教えてくれました。',
          '料理を教えてくれました。',
        ],
        optionsId: [
          'Mengajarkan bahasa Inggris.',
          'Mengajarkan matematika.',
          'Mengajarkan piano.',
          'Mengajarkan memasak.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「りくさんは英語が上手でしたから、いつもわたしに教えてくれました」 (Karena Riku pandai bahasa Inggris, dia selalu mengajari saya).',
      },
      {
        questionJp: '今のわたしとりくさんについて、ただしいものはどれですか。',
        questionId: 'Mengenai saya dan Riku sekarang, manakah pernyataan yang benar?',
        options: [
          '今も同じ大学に通っています。',
          '毎日駅の喫茶店で会っています。',
          '一か月に一回ぐらい会って話します。',
          '先月いっしょに外国へ旅行に行きました。',
        ],
        optionsId: [
          'Sekarang pun berkuliah di universitas yang sama.',
          'Setiap hari bertemu di kafe dekat stasiun.',
          'Bertemu dan mengobrol sekitar sebulan sekali.',
          'Bulan lalu pergi berwisata ke luar negeri bersama.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 dijelaskan 「今はちがう大学に通っていますが、今でも一か月に一回ぐらい会います」 (Sekarang kami berkuliah di universitas yang berbeda, tetapi sampai kini masih bertemu sekitar sebulan sekali).',
      },
    ],
    level: 'hard',
  },

  // 7. Perbandingan tinggi badan, usia, dan hobi antaranggota keluarga
  {
    title: 'Perbandingan Anggota Keluarga Kami',
    titleJp: '家族のみんなをくらべると',
    paragraphs: [
      {
        jp: 'わたしの家族は父、母、姉、わたし、弟の五人です。みんなの年齢や背の高さをくらべると、とてもおもしろいです。父は五十歳で、母は四十七歳ですから、父のほうが三歳年上です。姉は二十二歳、わたしは十九歳、弟は十六歳です。ですから、家族の中で一番若いのは弟です。',
        id: 'Keluarga saya terdiri dari lima orang: ayah, ibu, kakak perempuan, saya, dan adik laki-laki. Jika membandingkan usia dan tinggi badan semuanya, hal itu sangat menarik. Ayah berumur lima puluh tahun dan ibu berumur empat puluh tujuh tahun, jadi ayah lebih tua tiga tahun. Kakak perempuan berumur dua puluh dua tahun, saya sembilan belas tahun, dan adik laki-laki enam belas tahun. Oleh karena itu, yang paling muda di dalam keluarga adalah adik laki-laki.',
      },
      {
        jp: 'でも、背の高さは年齢とちがいます。父は百七十五センチですが、弟はもう百八十センチあります。弟は父より五センチも背が高いです。家族の中で一番背が高いのは弟で、一番低いのは母です。わたしは姉より少し背が高いですが、父ほど高くありません。',
        id: 'Akan tetapi, tinggi badan berbeda dengan usia. Ayah tingginya seratus tujuh puluh lima sentimeter, tetapi adik laki-laki sudah seratus delapan puluh sentimeter. Adik laki-laki lima sentimeter lebih tinggi daripada ayah. Yang paling tinggi di dalam keluarga adalah adik laki-laki, dan yang paling pendek adalah ibu. Saya sedikit lebih tinggi daripada kakak perempuan, tetapi tidak setinggi ayah.',
      },
      {
        jp: 'みんなの趣味も一人ずつちがいます。父はつりが好きで、母は家で本を読むのが好きです。父より母のほうが静かな趣味を持っています。姉は料理が大好きですが、わたしは料理より写真のほうが好きです。弟はスポーツが一番好きで、毎日学校でバレーボールをしています。',
        id: 'Hobi setiap orang juga berbeda satu sama lain. Ayah suka memancing, dan ibu suka membaca buku di rumah. Ibu memiliki hobi yang lebih tenang daripada ayah. Kakak perempuan sangat suka memasak, tetapi saya lebih suka fotografi daripada memasak. Adik laki-laki paling menyukai olahraga dan setiap hari bermain bola voli di sekolah.',
      },
    ],
    questions: [
      {
        questionJp: '家族の中で、一番背が高い人はだれですか。',
        questionId: 'Siapakah orang yang paling tinggi di dalam keluarga?',
        options: [
          'お父さんです。',
          'お母さんです。',
          'わたしです。',
          '弟です。',
        ],
        optionsId: [
          'Ayah.',
          'Ibu.',
          'Saya.',
          'Adik laki-laki.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「家族の中で一番背が高いのは弟で、一番低いのは母です」 (Yang paling tinggi di dalam keluarga adalah adik laki-laki, dan yang paling pendek adalah ibu).',
      },
      {
        questionJp: 'お父さんはお母さんより何歳年上ですか。',
        questionId: 'Berapa tahun lebih tua ayah dibandingkan ibu?',
        options: [
          '一歳年上です。',
          '二歳年上です。',
          '三歳年上です。',
          '五歳年上です。',
        ],
        optionsId: [
          'Lebih tua satu tahun.',
          'Lebih tua dua tahun.',
          'Lebih tua tiga tahun.',
          'Lebih tua lima tahun.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 disebutkan 「父は五十歳で、母は四十七歳ですから、父のほうが三歳年上です」 (Ayah berumur 50 tahun dan ibu 47 tahun, jadi ayah lebih tua 3 tahun).',
      },
      {
        questionJp: 'わたしの趣味は何ですか。',
        questionId: 'Apa hobi saya?',
        options: [
          '料理です。',
          '写真です。',
          'つりです。',
          'バレーボールです。',
        ],
        optionsId: [
          'Memasak.',
          'Fotografi.',
          'Memancing.',
          'Bola voli.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 dijelaskan 「姉は料理が大好きですが、わたしは料理より写真のほうが好きです」 (Kakak perempuan sangat suka memasak, tetapi saya lebih suka fotografi daripada memasak).',
      },
    ],
    level: 'easy',
  },

  // 8. Surat kabar singkat untuk orang tua di kampung halaman mengenai kehidupan di Jepang
  {
    title: 'Surat Singkat untuk Orang Tua di Kampung Halaman',
    titleJp: '国の両親への手紙',
    paragraphs: [
      {
        jp: 'お父さん、お母さん、お元気ですか。日本へ来てから、もう六か月になりました。東京の生活にもだんだんなれました。今住んでいるアパートは少し小さいですが、駅に近くてとても便利です。毎日元気で暮らしていますから、安心してくださいね。',
        id: 'Ayah, Ibu, apakah sehat? Sejak datang ke Jepang, sudah berlalu enam bulan. Saya juga mulai perlahan terbiasa dengan kehidupan di Tokyo. Apartemen tempat saya tinggal sekarang agak kecil, tetapi dekat dengan stasiun dan sangat praktis. Karena saya hidup sehat setiap hari, tolong jangan khawatir ya.',
      },
      {
        jp: '日本語学校の授業は月曜日から金曜日まで、朝九時から昼の十二時半までです。先生はとても親切で、クラスにはいろいろな国の友達ができました。最近、漢字を読むことが前より上手になりました。午後は図書館で復習をしたり、近くのコンビニでアルバイトをしたりしています。アルバイトのお金で、自分で料理を作って食べています。',
        id: 'Pelajaran di sekolah bahasa Jepang berlangsung dari Senin sampai Jumat, mulai pukul sembilan pagi sampai setengah satu siang. Gurunya sangat ramah, dan di kelas saya mendapat teman-teman dari berbagai negara. Akhir-akhir ini, membaca kanji menjadi lebih mahir daripada sebelumnya. Pada siang hari saya mengulang pelajaran di perpustakaan atau bekerja paruh waktu di minimarket dekat rumah. Dengan uang kerja paruh waktu, saya memasak dan makan sendiri.',
      },
      {
        jp: '日本はもう秋になって、朝と夜はとてもすずしいです。先週の日曜日に、友達と山へ行ってきれいな紅葉を見ました。そのときとった写真をこの手紙といっしょに送ります。お父さんとお母さんも、寒くなりましたから体に気をつけてくださいね。冬休みに国へ帰って、たくさんお話ししたいです。',
        id: 'Di Jepang sudah masuk musim gugur, dan pagi serta malam hari sangat sejuk. Hari Minggu minggu lalu, saya pergi ke gunung bersama teman-teman dan melihat dedaunan musim gugur yang indah. Foto yang diambil waktu itu saya kirim bersama surat ini. Ayah dan Ibu juga, karena cuaca menjadi dingin, tolong jaga kesehatan ya. Pada liburan musim dingin saya ingin pulang ke tanah air dan bercerita banyak.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは日本へ来てから、どのぐらいになりますか。',
        questionId: 'Sudah berapa lama sejak saya datang ke Jepang?',
        options: [
          '六か月になります。',
          '三か月になります。',
          '一年になります。',
          '二年になります。',
        ],
        optionsId: [
          'Sudah enam bulan.',
          'Sudah tiga bulan.',
          'Sudah satu tahun.',
          'Sudah dua tahun.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis 「日本へ来てから、もう六か月になりました」 (Sejak datang ke Jepang, sudah berlalu enam bulan).',
      },
      {
        questionJp: 'わたしは午後、何をしていますか。',
        questionId: 'Apa yang saya lakukan pada siang hari?',
        options: [
          '日本語学校の授業に出ています。',
          '図書館で復習したり、コンビニでアルバイトをしたりしています。',
          '毎日友達と山へ紅葉を見に行っています。',
          'アパートでずっとテレビを見て休んでいます。',
        ],
        optionsId: [
          'Mengikuti pelajaran di sekolah bahasa Jepang.',
          'Mengulang pelajaran di perpustakaan atau kerja paruh waktu di minimarket.',
          'Setiap hari pergi ke gunung melihat dedaunan musim gugur bersama teman.',
          'Terus menonton TV dan beristirahat di apartemen.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 disebutkan 「午後は図書館で復習をしたり、近くのコンビニでアルバイトをしたりしています」 (Pada siang hari saya mengulang pelajaran di perpustakaan atau bekerja paruh waktu di minimarket dekat rumah).',
      },
      {
        questionJp: 'わたしはこの手紙といっしょに何を送りますか。',
        questionId: 'Apa yang saya kirim bersama surat ini?',
        options: [
          'アルバイトのお金です。',
          '日本語の教科書です。',
          'コンビニのおかしです。',
          '山でとった紅葉の写真です。',
        ],
        optionsId: [
          'Uang kerja paruh waktu.',
          'Buku pelajaran bahasa Jepang.',
          'Camilan dari minimarket.',
          'Foto dedaunan musim gugur yang diambil di gunung.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「先週の日曜日に、友達と山へ行ってきれいな紅葉を見ました。そのときとった写真をこの手紙といっしょに送ります」 (Foto dedaunan musim gugur yang diambil di gunung dikirim bersama surat ini).',
      },
    ],
    level: 'hard',
  },

  // 9. Kenangan foto keluarga saat berlibur bersama tahun lalu
  {
    title: 'Foto Kenangan Liburan Keluarga Tahun Lalu',
    titleJp: '去年の家族旅行の写真',
    paragraphs: [
      {
        jp: 'わたしの部屋のつくえの上に、大切な家族の写真が一枚あります。それは去年の八月に、家族みんなで沖縄へ旅行に行ったときにとりました。青い海の前で、父と母と姉とわたしの四人がならんで立っています。その日はとてもよく晴れていて、空も海も本当にきれいでした。写真を見ると、今でも楽しかった夏のことを思い出します。',
        id: 'Di atas meja kamar saya ada satu lembar foto keluarga yang berharga. Foto itu diambil pada bulan Agustus tahun lalu ketika seluruh keluarga pergi berwisata ke Okinawa. Di depan laut yang biru, kami berempat—ayah, ibu, kakak perempuan, dan saya—berdiri berjejer. Hari itu sangat cerah, dan langit maupun laut benar-benar indah. Setiap melihat foto itu, sampai sekarang saya teringat kenangan musim panas yang menyenangkan.',
      },
      {
        jp: '写真の中で、みんなとてもいい顔で笑っています。父は白いぼうしをかぶって、サングラスをかけています。母は赤いワンピースを着て、冷たいジュースを持っています。姉とわたしは同じ青いTシャツを着て、ピースをしています。ホテルの親切な店員さんが、わたしたちのカメラでこの写真をとってくれました。',
        id: 'Di dalam foto, semua orang tersenyum dengan ekspresi sangat bahagia. Ayah memakai topi putih dan mengenakan kacamata hitam. Ibu memakai gaun merah dan memegang jus dingin. Kakak perempuan dan saya memakai kaus biru yang sama dan berpose jari damai. Pegawai hotel yang ramah mengambilkan foto ini menggunakan kamera kami.',
      },
      {
        jp: '沖縄の旅行は二泊三日でした。一日目はきれいな海で泳いで、おいしい魚料理を食べました。二日目は大きい水族館へ行って、たくさんの大きい魚を見ました。三日目は町の市場で家族や友達のおみやげをたくさん買いました。来年もまた、家族四人で楽しい旅行に行きたいです。',
        id: 'Wisata ke Okinawa itu berlangsung selama tiga hari dua malam. Pada hari pertama kami berenang di laut yang indah dan makan masakan ikan yang lezat. Pada hari kedua kami pergi ke akuarium besar dan melihat banyak ikan besar. Pada hari ketiga kami membeli banyak oleh-oleh untuk keluarga dan teman di pasar kota. Tahun depan pun saya ingin pergi berwisata yang menyenangkan lagi berempat bersama keluarga.',
      },
    ],
    questions: [
      {
        questionJp: 'この写真はだれがとってくれましたか。',
        questionId: 'Siapa yang mengambilkan foto ini?',
        options: [
          'お父さんです。',
          'お姉さんです。',
          'ホテルの店員さんです。',
          '水族館のスタッフです。',
        ],
        optionsId: [
          'Ayah.',
          'Kakak perempuan.',
          'Pegawai hotel.',
          'Staf akuarium.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 disebutkan 「ホテルの親切な店員さんが、わたしたちのカメラでこの写真をとってくれました」 (Pegawai hotel yang ramah mengambilkan foto ini menggunakan kamera kami).',
      },
      {
        questionJp: '写真の中で、お母さんはどんなふくを着ていますか。',
        questionId: 'Di dalam foto, pakaian seperti apa yang dipakai ibu?',
        options: [
          '赤いワンピースです。',
          '青いTシャツです。',
          '白いワンピースです。',
          '白いTシャツです。',
        ],
        optionsId: [
          'Gaun merah.',
          'Kaus biru.',
          'Gaun putih.',
          'Kaus putih.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「母は赤いワンピースを着て、冷たいジュースを持っています」 (Ibu memakai gaun merah dan memegang jus dingin).',
      },
      {
        questionJp: '沖縄旅行の二日目に、家族はどこへ行きましたか。',
        questionId: 'Pada hari kedua wisata Okinawa, ke mana keluarga pergi?',
        options: [
          '町の市場へ行きました。',
          '大きい水族館へ行きました。',
          '山の公園へ行きました。',
          '小さい神社へ行きました。',
        ],
        optionsId: [
          'Pergi ke pasar kota.',
          'Pergi ke akuarium besar.',
          'Pergi ke taman gunung.',
          'Pergi ke kuil kecil.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 disebutkan 「二日目は大きい水族館へ行って、たくさんの大きい魚を見ました」 (Pada hari kedua kami pergi ke akuarium besar dan melihat banyak ikan besar).',
      },
    ],
    level: 'medium',
  },

  // 10. Perkenalan diri murid baru di depan kelas bahasa Jepang
  {
    title: 'Perkenalan Diri Murid Baru di Kelas',
    titleJp: '新しい生徒の自己紹介',
    paragraphs: [
      {
        jp: 'みなさん、はじめまして。今日からこのクラスで勉強します、ダニエルと申します。フィリピンのマニラから来ました。年齢は二十一歳で、先週の土曜日に日本へ着いたばかりです。今は学校の近くにある学生りょうの三階に住んでいます。',
        id: 'Halo semuanya, salam kenal. Nama saya Daniel, yang mulai hari ini belajar di kelas ini. Saya berasal dari Manila, Filipina. Umur saya dua puluh satu tahun, dan saya baru saja tiba di Jepang hari Sabtu minggu lalu. Sekarang saya tinggal di lantai tiga asrama pelajar yang berada di dekat sekolah.',
      },
      {
        jp: 'わたしは日本の料理と歌が大好きです。とくにラーメンとすしが好きですから、日本でおいしい店をたくさん探したいです。趣味はギターをひくことと、サッカーを見ることです。国にいるとき、毎週末友達といっしょにギターを練習していました。もし音楽が好きな人がいたら、ぜひ話しましょう。',
        id: 'Saya sangat menyukai masakan dan lagu Jepang. Terutama saya suka ramen dan sushi, jadi saya ingin mencari banyak kedai enak di Jepang. Hobi saya adalah bermain gitar dan menonton sepak bola. Ketika di negara asal, setiap akhir pekan saya berlatih gitar bersama teman-teman. Jika ada orang yang menyukai musik, ayo kita mengobrol ya.',
      },
      {
        jp: '日本語はまだ一年ぐらいしか勉強していません。ですから、話すことも漢字を書くことも、まだあまり上手ではありません。これから毎日いっしょうけんめい勉強して、来年は日本の大学へ入りたいです。わからないことがあったら、みなさんに質問するかもしれません。どうぞよろしくお願いします。',
        id: 'Saya baru belajar bahasa Jepang selama sekitar satu tahun saja. Oleh karena itu, baik berbicara maupun menulis kanji saya masih belum begitu mahir. Mulai sekarang saya ingin belajar sungguh-sungguh setiap hari dan masuk universitas di Jepang tahun depan. Jika ada hal yang tidak saya mengerti, mungkin saya akan bertanya kepada teman-teman semua. Mohon bantuannya ya.',
      },
    ],
    questions: [
      {
        questionJp: 'ダニエルさんはどこに住んでいますか。',
        questionId: 'Di mana Daniel tinggal?',
        options: [
          '駅の近くのアパートです。',
          '学校の近くの学生りょうです。',
          'マニラの両親の家です。',
          '友達の家の一階です。',
        ],
        optionsId: [
          'Di apartemen dekat stasiun.',
          'Di asrama pelajar dekat sekolah.',
          'Di rumah orang tua di Manila.',
          'Di lantai satu rumah teman.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 disebutkan 「今は学校の近くにある学生りょうの三階に住んでいます」 (Sekarang saya tinggal di lantai tiga asrama pelajar yang berada di dekat sekolah).',
      },
      {
        questionJp: 'ダニエルさんの趣味は何ですか。',
        questionId: 'Apa hobi Daniel?',
        options: [
          'すしを作ることと歌うことです。',
          '漢字を書くことと読書です。',
          '料理を作ることと水泳です。',
          'ギターをひくこととサッカーを見ることです。',
        ],
        optionsId: [
          'Membuat sushi dan bernyanyi.',
          'Menulis kanji dan membaca buku.',
          'Memasak dan berenang.',
          'Bermain gitar dan menonton sepak bola.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「趣味はギターをひくことと、サッカーを見ることです」 (Hobi saya adalah bermain gitar dan menonton sepak bola).',
      },
      {
        questionJp: 'ダニエルさんは来年、何をしたいですか。',
        questionId: 'Apa yang ingin dilakukan Daniel tahun depan?',
        options: [
          'フィリピンへ帰りたいです。',
          'ラーメンの店を開きたいです。',
          '日本の大学へ入りたいです。',
          '音楽の先生になりたいです。',
        ],
        optionsId: [
          'Ingin pulang ke Filipina.',
          'Ingin membuka kedai ramen.',
          'Ingin masuk universitas di Jepang.',
          'Ingin menjadi guru musik.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 disebutkan 「これから毎日いっしょうけんめい勉強して、来年は日本の大学へ入りたいです」 (Mulai sekarang saya ingin belajar sungguh-sungguh setiap hari dan masuk universitas di Jepang tahun depan).',
      },
    ],
    level: 'easy',
  },

  // 11. Cerita tentang teman sebangku yang berasal dari negara berbeda
  {
    title: 'Teman Sebangku dari Thailand',
    titleJp: 'となりのせきの友達',
    paragraphs: [
      {
        jp: 'わたしの日本語のクラスで、となりのせきに座っているのはソムさんです。ソムさんはタイから来た女の子で、今年十九歳です。いつも明るい声であいさつをしてくれて、とてもやさしい人です。わたしはインドネシアから来ましたから、わたしたちはちがう国の出身です。でも、授業中はいつも日本語で楽しく話しています。',
        id: 'Di kelas bahasa Jepang saya, orang yang duduk di bangku sebelah adalah Som. Som adalah perempuan yang datang dari Thailand dan tahun ini berusia sembilan belas tahun. Dia selalu menyapa dengan suara ceria dan merupakan orang yang sangat ramah. Karena saya datang dari Indonesia, kami berasal dari negara yang berbeda. Namun, selama pelajaran kami selalu berbicara dengan menyenangkan dalam bahasa Jepang.',
      },
      {
        jp: 'ソムさんは漢字がとても上手で、ノートもすごくきれいです。わたしが授業で聞きとれなかったとき、ソムさんはいつもノートを見せてくれます。かわりに、わたしはソムさんが苦手な発音の練習を手伝っています。休み時間には、おたがいの国のおかしをわけて食べます。タイの甘いマンゴーのおかしはとてもおいしかったです。',
        id: 'Som sangat pandai kanji, dan buku catatannya pun sangat rapi. Ketika saya tidak dapat mendengar dengan jelas saat pelajaran, Som selalu memperlihatkan catatannya. Sebagai gantinya, saya membantu latihan pelafalan yang kurang dikuasai Som. Pada waktu istirahat, kami saling berbagi dan memakan camilan dari negara masing-masing. Camilan mangga manis dari Thailand sangat lezat.',
      },
      {
        jp: 'きのうの昼休み、わたしはソムさんといっしょに学校の食堂でカレーを食べました。食事をしながら、インドネシア語とタイ語の簡単なあいさつを教えあいました。国の文化や食べ物には似ているところもたくさんあって、おどろきました。今度の日曜日に、二人で図書館へ行ってテストの勉強をする約束をしました。ソムさんがとなりのせきで本当によかったです。',
        id: 'Pada istirahat siang kemarin, saya makan kari bersama Som di kantin sekolah. Sambil makan, kami saling mengajarkan sapaan sederhana dalam bahasa Indonesia dan bahasa Thailand. Saya terkejut karena budaya dan makanan negara kami juga memiliki banyak kesamaan. Kami berjanji akan pergi ke perpustakaan berdua hari Minggu nanti untuk belajar menghadapi ujian. Saya benar-benar bersyukur Som menjadi teman sebangku saya.',
      },
    ],
    questions: [
      {
        questionJp: 'ソムさんはどこの国から来ましたか。',
        questionId: 'Dari negara mana Som berasal?',
        options: [
          'タイから来ました。',
          'インドネシアから来ました。',
          'フィリピンから来ました。',
          'ベトナムから来ました。',
        ],
        optionsId: [
          'Berasal dari Thailand.',
          'Berasal dari Indonesia.',
          'Berasal dari Filipina.',
          'Berasal dari Vietnam.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 disebutkan 「ソムさんはタイから来た女の子で、今年十九歳です」 (Som adalah perempuan yang datang dari Thailand dan tahun ini berusia 19 tahun).',
      },
      {
        questionJp: 'わたしはソムさんの何を手伝っていますか。',
        questionId: 'Hal apa yang saya bantu untuk Som?',
        options: [
          'きれいなノートを書くことです。',
          '漢字を覚えることです。',
          '発音の練習です。',
          'タイ料理を作ることです。',
        ],
        optionsId: [
          'Menulis catatan yang rapi.',
          'Menghafal kanji.',
          'Latihan pelafalan.',
          'Memasak masakan Thailand.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「かわりに、わたしはソムさんが苦手な発音の練習を手伝っています」 (Sebagai gantinya, saya membantu latihan pelafalan yang kurang dikuasai Som).',
      },
      {
        questionJp: '今度の日曜日に、二人はどこで勉強しますか。',
        questionId: 'Pada hari Minggu nanti, di mana mereka berdua akan belajar?',
        options: [
          '学校の食堂です。',
          'ソムさんの部屋です。',
          '駅の喫茶店です。',
          '図書館です。',
        ],
        optionsId: [
          'Di kantin sekolah.',
          'Di kamar Som.',
          'Di kafe stasiun.',
          'Di perpustakaan.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 disebutkan 「今度の日曜日に、二人で図書館へ行ってテストの勉強をする約束をしました」 (Kami berjanji akan pergi ke perpustakaan berdua hari Minggu nanti untuk belajar menghadapi ujian).',
      },
    ],
    level: 'easy',
  },

  // 12. Catatan tempel (memo) di meja dari teman sekamar mengenai makanan di kulkas
  {
    title: 'Memo Teman Sekamar tentang Makanan di Kulkas',
    titleJp: 'ルームメイトのメモ',
    paragraphs: [
      {
        jp: 'ユウキさんへ、おはようございます。今日は朝七時からアルバイトがありますから、先に出かけますね。朝ごはんにサンドイッチを作りましたから、よかったら食べてください。テーブルの上のおさらに入れて、ラップをかけておきました。冷蔵庫の中に冷たい牛乳とオレンジジュースもありますよ。',
        id: 'Untuk Yuuki, selamat pagi. Karena hari ini ada kerja paruh waktu mulai pukul tujuh pagi, saya berangkat duluan ya. Saya sudah membuat roti lapis untuk sarapan, jadi silakan dimakan kalau mau. Saya sudah menaruhnya di piring di atas meja dan menutupinya dengan plastik pembungkus. Di dalam kulkas juga ada susu dingin dan jus jeruk lho.',
      },
      {
        jp: 'それから、冷蔵庫の中の食べ物についてお知らせします。上のたなにあるりんごとバナナは、きのうたくさん買いましたから、自由に食べてください。真ん中のたなにあるカレーは、わたしの昼ごはん用ですから、食べないでくださいね。下のたなにあるプリンは二つありますから、一つはユウキさんの分です。おいしかったですから、ぜひ食べてください。',
        id: 'Selain itu, saya ingin memberi tahu mengenai makanan di dalam kulkas. Apel dan pisang yang ada di rak atas kemarin saya beli banyak, jadi silakan dimakan dengan bebas. Kari yang ada di rak tengah adalah untuk makan siang saya, jadi tolong jangan dimakan ya. Puding yang ada di rak bawah ada dua buah, jadi satu buah adalah bagian Yuuki. Rasanya enak, jadi silakan dicoba ya.',
      },
      {
        jp: '今日のアルバイトは夕方四時に終わります。帰りにスーパーへ寄って、夜ごはんの肉と野菜を買って帰りますね。部屋に着くのは五時半ごろになると思います。もしほかにほしいものがあったら、四時までにメッセージを送ってください。それでは、今日も一日がんばりましょう！',
        id: 'Kerja paruh waktu hari ini selesai pukul empat sore. Dalam perjalanan pulang saya akan mampir ke supermarket untuk membeli daging dan sayuran untuk makan malam ya. Saya kira saya akan tiba di kamar sekitar pukul setengah enam. Jika ada barang lain yang diinginkan, tolong kirim pesan sebelum pukul empat ya. Kalau begitu, mari kita bersemangat hari ini juga!',
      },
    ],
    questions: [
      {
        questionJp: '冷蔵庫の中で、ユウキさんが食べてはいけないものはどれですか。',
        questionId: 'Di dalam kulkas, makanan mana yang tidak boleh dimakan oleh Yuuki?',
        options: [
          '上のたなのりんごです。',
          '下のたなのプリン一つです。',
          '冷たいオレンジジュースです。',
          '真ん中のたなのカレーです。',
        ],
        optionsId: [
          'Apel di rak atas.',
          'Satu buah puding di rak bawah.',
          'Jus jeruk dingin.',
          'Kari di rak tengah.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「真ん中のたなにあるカレーは、わたしの昼ごはん用ですから、食べないでくださいね」 (Kari yang ada di rak tengah adalah untuk makan siang saya, jadi tolong jangan dimakan ya).',
      },
      {
        questionJp: 'サンドイッチはどこにありますか。',
        questionId: 'Di mana letak roti lapisnya?',
        options: [
          '冷蔵庫の上のたなです。',
          'テーブルの上のおさらです。',
          '冷蔵庫の下のたなです。',
          'キッチンのなべの中です。',
        ],
        optionsId: [
          'Di rak atas kulkas.',
          'Di piring di atas meja.',
          'Di rak bawah kulkas.',
          'Di dalam panci di dapur.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 disebutkan 「テーブルの上のおさらに入れて、ラップをかけておきました」 (Saya sudah menaruhnya di piring di atas meja dan menutupinya dengan plastik pembungkus).',
      },
      {
        questionJp: 'ルームメイトは何時ごろ部屋へ帰って来ますか。',
        questionId: 'Sekitar pukul berapa teman sekamar akan pulang ke kamar?',
        options: [
          '夕方五時半ごろです。',
          '朝七時ごろです。',
          '夕方四時ごろです。',
          '夜七時ごろです。',
        ],
        optionsId: [
          'Sekitar pukul setengah enam sore.',
          'Sekitar pukul tujuh pagi.',
          'Sekitar pukul empat sore.',
          'Sekitar pukul tujuh malam.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「部屋に着くのは五時半ごろになると思います」 (Saya kira saya akan tiba di kamar sekitar pukul setengah enam).',
      },
    ],
    level: 'easy',
  },

  // 13. Kartu pos ucapan terima kasih dari teman yang sudah pulang ke negaranya
  {
    title: 'Kartu Pos Terima Kasih dari Teman di Australia',
    titleJp: 'オーストラリアからの絵はがき',
    paragraphs: [
      {
        jp: 'まいさん、お元気ですか。オーストラリアのエマです。先月日本から帰って、もう三週間になりました。日本にいる間は、本当にいろいろお世話になりました。とくに帰る前に開いてくれたお別れパーティーは、一生わすれません。',
        id: 'Mai, apakah kabar baik? Ini Emma dari Australia. Sejak pulang dari Jepang bulan lalu, sudah berlalu tiga minggu. Selama saya berada di Jepang, terima kasih banyak atas segala bantuannya. Terutama pesta perpisahan yang diadakan sebelum saya pulang, tidak akan saya lupakan seumur hidup.',
      },
      {
        jp: '空港まで見送りに来てくれて、本当にありがとうございました。まいさんにもらったきれいな和紙のノートは、今毎日大切に使っています。帰国してから、家族に日本でとった写真を百枚ぐらい見せました。両親も「とてもすてきな友達ができたね」と言ってよろこんでいました。日本のお茶とおかしも、家族みんなでおいしくいただきました。',
        id: 'Terima kasih banyak sudah datang mengantar sampai ke bandara. Buku catatan kertas washi yang cantik pemberian Mai sekarang saya gunakan dengan hati-hati setiap hari. Setelah pulang ke negara asal, saya memperlihatkan sekitar seratus foto yang diambil di Jepang kepada keluarga. Orang tua saya juga senang dan berkata, "Kamu mendapat teman yang sangat baik ya." Teh dan kue Jepang juga kami nikmati bersama seluruh keluarga.',
      },
      {
        jp: 'シドニーは今、毎日暖かくてとてもいい天気です。来週からまた大学の授業が始まりますから、今準備をしています。これからも日本語を忘れないように、毎日少しずつ勉強しますね。今度の長い休みに、ぜひオーストラリアへ遊びに来てください。まいさんとまた会える日をとても楽しみにしています！',
        id: 'Sydney sekarang setiap hari hangat dan cuacanya sangat bagus. Mulai minggu depan kuliah di universitas dimulai lagi, jadi sekarang saya sedang bersiap-siap. Mulai sekarang pun supaya tidak lupa bahasa Jepang, saya akan belajar sedikit demi sedikit setiap hari ya. Pada liburan panjang berikutnya, silakan datang berkunjung ke Australia ya. Saya sangat menantikan hari kita bisa bertemu lagi!',
      },
    ],
    questions: [
      {
        questionJp: 'エマさんはいつ日本から帰りましたか。',
        questionId: 'Kapan Emma pulang dari Jepang?',
        options: [
          '先週帰りました。',
          '三か月前に帰りました。',
          '先月帰りました。',
          '去年帰りました。',
        ],
        optionsId: [
          'Pulang minggu lalu.',
          'Pulang tiga bulan yang lalu.',
          'Pulang bulan lalu.',
          'Pulang tahun lalu.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「先月日本から帰って、もう三週間になりました」 (Sejak pulang dari Jepang bulan lalu, sudah berlalu tiga minggu).',
      },
      {
        questionJp: 'まいさんはエマさんに何をプレゼントしましたか。',
        questionId: 'Apa yang dihadiahkan Mai kepada Emma?',
        options: [
          '和紙のノートです。',
          '日本の写真百枚です。',
          '新しいカメラです。',
          'シドニーの地図です。',
        ],
        optionsId: [
          'Buku catatan kertas washi.',
          'Seratus lembar foto Jepang.',
          'Kamera yang baru.',
          'Peta Sydney.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 disebutkan 「まいさんにもらったきれいな和紙のノートは、今毎日大切に使っています」 (Buku catatan kertas washi yang cantik pemberian Mai sekarang saya gunakan dengan hati-hati setiap hari).',
      },
      {
        questionJp: 'エマさんは来週から何をしますか。',
        questionId: 'Apa yang akan dilakukan Emma mulai minggu depan?',
        options: [
          'また日本へ旅行に行きます。',
          'お別れパーティーを開きます。',
          'シドニーでお茶の店を始めます。',
          '大学の授業が始まります。',
        ],
        optionsId: [
          'Pergi berwisata ke Jepang lagi.',
          'Mengadakan pesta perpisahan.',
          'Membuka kedai teh di Sydney.',
          'Kuliah di universitas dimulai.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「来週からまた大学の授業が始まりますから、今準備をしています」 (Mulai minggu depan kuliah di universitas dimulai lagi, jadi sekarang saya sedang bersiap-siap).',
      },
    ],
    level: 'easy',
  },

  // 14. Pesan singkat membatalkan janji bertemu karena ada urusan mendadak
  {
    title: 'Pesan Membatalkan Janji karena Urusan Mendadak',
    titleJp: '約束をキャンセルするメッセージ',
    paragraphs: [
      {
        jp: 'たかしさん、こんにちは。りなです。今、とても大切な連絡があってメッセージを送りました。あしたの午後二時に駅前で会う約束をしていましたね。本当にすみませんが、あしたは行けなくなってしまいました。急に予定が変わってしまって、ごめんなさい。',
        id: 'Halo Takashi. Ini Rina. Sekarang saya mengirim pesan karena ada pemberitahuan yang sangat penting. Besok pukul dua siang kita sudah berjanji bertemu di depan stasiun, kan? Sungguh maaf, tetapi besok saya jadi tidak bisa pergi. Maaf karena rencana mendadak berubah.',
      },
      {
        jp: 'さっき、いなかの母から電話がありました。今朝、おばあさんが少し転んで、足のけがをしたそうです。大きいけがではありませんが、一人で買い物へ行くのが大変です。ですから、あしたの朝早く電車でいなかへ帰って、二日ぐらい手伝うことにしました。もうすぐいなか行きの切符を買いに行きます。',
        id: 'Barusan ada telepon dari ibu di kampung. Katanya pagi ini nenek sedikit terjatuh dan kakinya terluka. Bukan luka yang parah, tetapi sulit bagi beliau untuk pergi berbelanja sendirian. Oleh karena itu, besok pagi-pagi sekali saya memutuskan pulang ke kampung naik kereta untuk membantu sekitar dua hari. Sebentar lagi saya akan pergi membeli tiket menuju kampung.',
      },
      {
        jp: 'あしたはいっしょに新しい映画を見るのをとても楽しみにしていました。直前の連絡になってしまって、本当に申し訳ありません。来週の土曜日か日曜日は、一日じゅう時間が空いています。たかしさんの都合がよければ、来週の週末にぜひ会いましょう。お返事を待っています。',
        id: 'Saya sebenarnya sangat menantikan menonton film baru bersama besok. Saya sungguh minta maaf karena mengabari secara mendadak tepat sebelumnya. Hari Sabtu atau Minggu depan saya punya waktu luang sepanjang hari. Kalau waktu Takashi cocok, ayo kita pasti bertemu pada akhir pekan depan. Saya menunggu balasannya.',
      },
    ],
    questions: [
      {
        questionJp: '二人はあした、何時にどこで会う約束をしていましたか。',
        questionId: 'Besok pukul berapa dan di mana mereka berdua berjanji bertemu?',
        options: [
          '午前十時に映画館の前です。',
          '午後二時に駅前です。',
          '午後二時に図書館の前です。',
          '夕方四時に駅前です。',
        ],
        optionsId: [
          'Pukul sepuluh pagi di depan bioskop.',
          'Pukul dua siang di depan stasiun.',
          'Pukul dua siang di depan perpustakaan.',
          'Pukul empat sore di depan stasiun.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 disebutkan 「あしたの午後二時に駅前で会う約束をしていましたね」 (Besok pukul dua siang kita sudah berjanji bertemu di depan stasiun, kan).',
      },
      {
        questionJp: 'りなさんはどうしてあした行けなくなりましたか。',
        questionId: 'Mengapa Rina besok menjadi tidak bisa pergi?',
        options: [
          'りなさんがかぜをひいてねつがあるからです。',
          '急に会社の仕事が入ってしまったからです。',
          'おばあさんが足をけがして、いなかへ手伝いに行くからです。',
          '見たい映画の切符がもう売り切れたからです。',
        ],
        optionsId: [
          'Karena Rina masuk angin dan demam.',
          'Karena tiba-tiba ada pekerjaan kantor.',
          'Karena nenek terluka kakinya sehingga pergi membantu ke kampung.',
          'Karena tiket film yang ingin ditonton sudah habis terjual.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 dijelaskan bahwa pagi ini nenek terjatuh dan kakinya terluka, jadi Rina memutuskan pulang ke kampung besok pagi untuk membantu sekitar dua hari.',
      },
      {
        questionJp: 'りなさんはいつまた会いたいと言っていますか。',
        questionId: 'Kapan Rina mengatakan ingin bertemu lagi?',
        options: [
          '来週の土曜日か日曜日です。',
          'あしたの夜です。',
          '来週の月曜日か火曜日です。',
          '来月の週末です。',
        ],
        optionsId: [
          'Hari Sabtu atau Minggu depan.',
          'Besok malam.',
          'Hari Senin atau Selasa depan.',
          'Akhir pekan bulan depan.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「来週の土曜日か日曜日は、一日じゅう時間が空いています。たかしさんの都合がよければ、来週の週末にぜひ会いましょう」 (Hari Sabtu atau Minggu depan saya luang sepanjang hari, ayo bertemu akhir pekan depan).',
      },
    ],
    level: 'easy',
  },

  // 15. Cerita tentang manajer dan rekan kerja ramah di tempat kerja paruh waktu (kafe/restoran)
  {
    title: 'Manajer dan Rekan Kerja di Kafe Paruh Waktu',
    titleJp: 'アルバイトの店長と仲間',
    paragraphs: [
      {
        jp: 'わたしは半年ぐらい前から、駅の近くの小さいカフェでアルバイトをしています。毎週火曜日と木曜日と土曜日の夕方五時から九時まで働いています。カフェの名前は「青い鳥」で、おいしいコーヒーと手作りのケーキが有名です。お客さんは会社員や学生が多くて、いつも温かいふんいきです。わたしは注文を聞いたり、料理をはこんだりしています。',
        id: 'Sejak sekitar setengah tahun yang lalu, saya bekerja paruh waktu di sebuah kafe kecil dekat stasiun. Setiap hari Selasa, Kamis, dan Sabtu saya bekerja dari pukul lima sore sampai pukul sembilan malam. Nama kafenya adalah "Aoi Tori", dan terkenal dengan kopi yang enak serta kue buatan tangan. Pelanggannya banyak karyawan perusahaan dan mahasiswa, dan suasananya selalu hangat. Saya bertugas menerima pesanan dan mengantarkan makanan.',
      },
      {
        jp: 'このカフェの店長は中村さんという四十歳ぐらいの男の人です。中村店長はとてもやさしくて、いつもにこにこしています。わたしがアルバイトを始めたばかりのとき、注文をまちがえてしまいました。でも、店長はおこらないで、「だれでも最初はまちがえますよ」と言って助けてくれました。今でもこまったときは、すぐに相談することができます。',
        id: 'Manajer kafe ini adalah laki-laki berusia sekitar empat puluh tahun bernama Pak Nakamura. Manajer Nakamura sangat baik hati dan selalu tersenyum ramah. Saat saya baru saja mulai bekerja paruh waktu, saya sempat salah mencatat pesanan. Namun, manajer tidak marah dan membantu sambil berkata, "Siapa pun pada awalnya pasti pernah salah kok." Sampai sekarang pun, saat ada kesulitan saya bisa langsung berkonsultasi.',
      },
      {
        jp: 'いっしょに働いているアルバイトの仲間もみんな親切です。同じ大学のゆかさんと、高校生のこうじくんがいます。土曜日のお昼や夕方はお店がとてもこみますが、みんなで力を合わせてがんばります。仕事が終わったあと、店長がおいしいケーキやコーヒーをごちそうしてくれることもあります。すてきな店長と仲間がいますから、わたしはこのアルバイトが大好きです。',
        id: 'Rekan-rekan kerja paruh waktu yang bekerja bersama juga semuanya ramah. Ada Yuka dari universitas yang sama dan Koji yang merupakan siswa SMA. Pada hari Sabtu siang dan sore kafe sangat ramai, tetapi kami semua bekerja keras bersama-sama. Setelah pekerjaan selesai, ada kalanya manajer mentraktir kami kue dan kopi yang lezat. Karena ada manajer dan rekan kerja yang hebat, saya sangat menyukai kerja paruh waktu ini.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはカフェで週に何日アルバイトをしていますか。',
        questionId: 'Berapa hari dalam seminggu saya bekerja paruh waktu di kafe?',
        options: [
          '週に二日です。',
          '週に三日です。',
          '週に四日です。',
          '毎日です。',
        ],
        optionsId: [
          'Dua hari seminggu.',
          'Tiga hari seminggu.',
          'Empat hari seminggu.',
          'Setiap hari.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 disebutkan 「毎週火曜日と木曜日と土曜日の夕方五時から九時まで働いています」 (Saya bekerja setiap hari Selasa, Kamis, dan Sabtu — yaitu tiga hari seminggu).',
      },
      {
        questionJp: 'わたしが注文をまちがえたとき、中村店長はどうしましたか。',
        questionId: 'Ketika saya salah mencatat pesanan, apa yang dilakukan Manajer Nakamura?',
        options: [
          '大きい声でとてもおこりました。',
          'すぐにアルバイトをやめさせました。',
          'あしたからキッチンだけで働くように言いました。',
          'おこらないで、やさしく言って助けてくれました。',
        ],
        optionsId: [
          'Sangat marah dengan suara keras.',
          'Langsung menyuruh berhenti kerja paruh waktu.',
          'Menyuruh bekerja di dapur saja mulai besok.',
          'Tidak marah, berbicara dengan ramah dan membantu.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「でも、店長はおこらないで、『だれでも最初はまちがえますよ』と言って助けてくれました」 (Namun, manajer tidak marah dan membantu sambil berkata dengan ramah).',
      },
      {
        questionJp: '仕事が終わったあと、どんなことがあると書いてありますか。',
        questionId: 'Hal apa yang tertulis kadang terjadi setelah pekerjaan selesai?',
        options: [
          'みんなで駅のレストランへ食べに行きます。',
          'ゆかさんの家でテストの勉強をします。',
          '店長がケーキやコーヒーをごちそうしてくれます。',
          'こうじくんが手作りのケーキを焼いてくれます。',
        ],
        optionsId: [
          'Pergi makan bersama ke restoran di stasiun.',
          'Belajar untuk ujian di rumah Yuka.',
          'Manajer mentraktir kue dan kopi.',
          'Koji memanggang kue buatan tangan.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 disebutkan 「仕事が終わったあと、店長がおいしいケーキやコーヒーをごちそうしてくれることもあります」 (Setelah pekerjaan selesai, ada kalanya manajer mentraktir kami kue dan kopi yang lezat).',
      },
    ],
    level: 'hard',
  },
];
