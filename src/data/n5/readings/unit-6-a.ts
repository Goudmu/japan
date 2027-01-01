import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_6_A: QuizReadingRaw[] = [
  // 1. easy
  {
    title: 'Pergi ke Sekolah dengan Sepeda',
    titleJp: '自転車で学校へ行きます',
    level: 'easy',
    paragraphs: [
      {
        jp: 'わたしはまいあさ七時に起きます。朝ごはんを食べてから、七時四十分に家を出ます。学校はわたしの家からあまりとおくないです。ですから、わたしはいつも自転車で学校へ行きます。自転車で十五分ぐらいかかります。',
        id: 'Saya bangun setiap pagi pukul tujuh. Setelah makan sarapan, saya keluar rumah pukul tujuh lewat empat puluh. Sekolah tidak terlalu jauh dari rumah saya. Oleh karena itu, saya selalu pergi ke sekolah dengan sepeda. Dengan sepeda memakan waktu sekitar lima belas menit.',
      },
      {
        jp: '学校のちかくに大きい公園があります。公園のとなりには小さいゆうびんきょくがあります。わたしはまいあさその公園の前をとおります。春は公園のさくらがとてもきれいです。ときどき友達もいっしょに自転車で行きます。',
        id: 'Di dekat sekolah ada taman yang besar. Di sebelah taman ada kantor pos kecil. Setiap pagi saya melewati depan taman itu. Pada musim semi, bunga sakura di taman sangat indah. Kadang-kadang teman juga pergi bersama dengan sepeda.',
      },
      {
        jp: '学校に着いたら、門のうしろに自転車をとめます。そこには学生の自転車がたくさんあります。きょうは天気がいいですから、とてもきもちがいいです。でも、雨がふる日はバスで学校へ行きます。バスでは二十分ぐらいかかります。',
        id: 'Sesampainya di sekolah, saya memarkir sepeda di belakang gerbang. Di sana ada banyak sepeda milik para siswa. Karena hari ini cuacanya bagus, rasanya sangat menyenangkan. Namun, pada hari hujan saya pergi ke sekolah dengan bus. Dengan bus memakan waktu sekitar dua puluh menit.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしの家から学校まで、自転車でどのぐらいかかりますか。',
        questionId: 'Dari rumah saya sampai sekolah, berapa lama waktu yang dibutuhkan dengan sepeda?',
        options: ['十分ぐらい', '十五分ぐらい', '二十分ぐらい', '三十分ぐらい'],
        optionsId: ['Sekitar 10 menit', 'Sekitar 15 menit', 'Sekitar 20 menit', 'Sekitar 30 menit'],
        answerIdx: 1,
        exp: 'Di paragraf pertama disebutkan "自転車で十五分ぐらいかかります" (dengan sepeda memakan waktu sekitar 15 menit).',
      },
      {
        questionJp: '公園のとなりに何がありますか。',
        questionId: 'Ada apa di sebelah taman?',
        options: ['ゆうびんきょく', '銀行', '駅', '病院'],
        optionsId: ['Kantor pos', 'Bank', 'Stasiun', 'Rumah sakit'],
        answerIdx: 0,
        exp: 'Di paragraf kedua tertulis "公園のとなりには小さいゆうびんきょくがあります" (di sebelah taman ada kantor pos kecil).',
      },
      {
        questionJp: '雨がふる日、わたしはどうやって学校へ行きますか。',
        questionId: 'Pada hari hujan, bagaimana cara saya pergi ke sekolah?',
        options: ['自転車で行きます', '歩いて行きます', '電車で行きます', 'バスで行きます'],
        optionsId: ['Pergi dengan sepeda', 'Pergi dengan jalan kaki', 'Pergi dengan kereta', 'Pergi dengan bus'],
        answerIdx: 3,
        exp: 'Di paragraf ketiga dijelaskan "雨がふる日はバスで学校へ行きます" (pada hari hujan saya pergi ke sekolah dengan bus).',
      },
    ],
  },

  // 2. easy
  {
    title: 'Membeli Tiket di Stasiun',
    titleJp: '駅で切符を買います',
    level: 'easy',
    paragraphs: [
      {
        jp: 'きょうは土曜日です。わたしは午後から友達と町へあそびに行きます。十時に家を出て、駅まで歩きました。家から駅まで十分ぐらいです。駅の中は人がたくさんいました。',
        id: 'Hari ini adalah hari Sabtu. Mulai siang nanti saya akan pergi bermain ke kota bersama teman. Saya keluar rumah pukul sepuluh dan berjalan kaki ke stasiun. Dari rumah ke stasiun sekitar sepuluh menit. Di dalam stasiun ada banyak orang.',
      },
      {
        jp: 'わたしは切符うりばへ行きました。切符は三百円でした。お金を入れて、あおいボタンをおしました。すぐに切符が出てきました。わたしは切符をとって、かいさつを通りました。',
        id: 'Saya pergi ke tempat penjualan tiket. Tiketnya seharga tiga ratus yen. Saya memasukkan uang lalu menekan tombol biru. Tiketnya langsung keluar. Saya mengambil tiket dan melewati gerbang tiket.',
      },
      {
        jp: '電車は二番せんから出ます。五分ぐらい待つと、電車が来ました。電車の中はあまりこんでいませんでしたから、すわることができました。三つ目の駅でおりて、友達に会いました。これからいっしょに昼ごはんを食べます。',
        id: 'Kereta berangkat dari peron nomor dua. Setelah menunggu sekitar lima menit, kereta pun datang. Karena di dalam kereta tidak terlalu penuh, saya bisa duduk. Saya turun di stasiun ketiga dan bertemu dengan teman. Setelah ini kami akan makan siang bersama.',
      },
    ],
    questions: [
      {
        questionJp: '切符はいくらでしたか。',
        questionId: 'Berapa harga tiketnya?',
        options: ['二百円', '二百五十円', '三百円', '四百円'],
        optionsId: ['200 yen', '250 yen', '300 yen', '400 yen'],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan "切符は三百円でした" (tiketnya seharga 300 yen).',
      },
      {
        questionJp: '電車は何番せんから出ますか。',
        questionId: 'Kereta berangkat dari peron nomor berapa?',
        options: ['一番せん', '二番せん', '三番せん', '四番せん'],
        optionsId: ['Peron 1', 'Peron 2', 'Peron 3', 'Peron 4'],
        answerIdx: 1,
        exp: 'Di paragraf ketiga tertulis "電車は二番せんから出ます" (kereta berangkat dari peron nomor 2).',
      },
      {
        questionJp: 'わたしはどこで電車をおりましたか。',
        questionId: 'Di mana saya turun dari kereta?',
        options: ['三つ目の駅', '二つ目の駅', '四つ目の駅', '一つ目の駅'],
        optionsId: ['Stasiun ketiga', 'Stasiun kedua', 'Stasiun keempat', 'Stasiun pertama'],
        answerIdx: 0,
        exp: 'Di paragraf ketiga disebutkan "三つ目の駅でおりて、友達に会いました" (saya turun di stasiun ketiga dan bertemu teman).',
      },
    ],
  },

  // 3. easy
  {
    title: 'Pergi ke Kantor Pos',
    titleJp: 'ゆうびんきょくへ行きます',
    level: 'easy',
    paragraphs: [
      {
        jp: 'きのうの午後、わたしはゆうびんきょくへ行きました。国にいる家族に手紙と小さいにもつをおくりたかったです。にもつの中には日本のおかしとしゃしんが入っています。ゆうびんきょくは駅の近くにあります。わたしは歩いて行きました。',
        id: 'Kemarin siang, saya pergi ke kantor pos. Saya ingin mengirim surat dan paket kecil kepada keluarga yang ada di negara asal. Di dalam paket ada camilan Jepang dan foto. Kantor pos berada di dekat stasiun. Saya pergi dengan berjalan kaki.',
      },
      {
        jp: 'さいしょに、ゆうびんきょくの場所がよくわかりませんでした。そこで、ちかくのみせの人に聞きました。みせの人は「この道をまっすぐ行ってください。つぎのこうさてんを左にまがると、銀行のとなりにありますよ」と言いました。わたしは「ありがとうございます」と言って、歩きました。',
        id: 'Awalnya, saya tidak begitu tahu lokasi kantor pos. Oleh karena itu, saya bertanya kepada orang di toko dekat situ. Orang toko itu berkata, "Silakan jalan lurus di jalan ini. Kalau belok kiri di persimpangan berikutnya, ada di sebelah bank." Saya mengucapkan terima kasih lalu berjalan.',
      },
      {
        jp: 'みせの人の言葉のとおりに行くと、すぐにゆうびんきょくが見つかりました。ゆうびんきょくの人はとてもしんせつでした。手紙にきってをはって、にもつも出しました。ぜんぶで千二百円かかりました。来週、家族にとどくと思います。',
        id: 'Ketika saya pergi sesuai perkataan orang toko, kantor pos langsung ditemukan. Petugas kantor pos sangat ramah. Saya menempelkan prangko pada surat dan juga mengirim paketnya. Semuanya memakan biaya 1.200 yen. Saya rasa minggu depan akan sampai ke keluarga.',
      },
    ],
    questions: [
      {
        questionJp: 'にもつの中に何が入っていますか。',
        questionId: 'Ada apa di dalam paket?',
        options: ['本とペン', 'ふくとはがき', 'お茶とカップ', '日本のおかしとしゃしん'],
        optionsId: ['Buku dan pena', 'Baju dan kartu pos', 'Teh dan cangkir', 'Camilan Jepang dan foto'],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis "にもつの中には日本のおかしとしゃしんが入っています" (di dalam paket ada camilan Jepang dan foto).',
      },
      {
        questionJp: 'ゆうびんきょくはどこにありますか。',
        questionId: 'Di mana letak kantor pos?',
        options: ['銀行のとなり', '公園の中', '病院の前', 'ホテルのうしろ'],
        optionsId: ['Di sebelah bank', 'Di dalam taman', 'Di depan rumah sakit', 'Di belakang hotel'],
        answerIdx: 0,
        exp: 'Di paragraf kedua orang toko mengatakan kantor pos ada di sebelah bank ("銀行のとなりにありますよ").',
      },
      {
        questionJp: '手紙とにもつでぜんぶでいくらかかりましたか。',
        questionId: 'Berapa total biaya untuk surat dan paket?',
        options: ['千円', '千百円', '千二百円', '千五百円'],
        optionsId: ['1.000 yen', '1.100 yen', '1.200 yen', '1.500 yen'],
        answerIdx: 2,
        exp: 'Di paragraf ketiga disebutkan "ぜんぶで千二百円かかりました" (semuanya memakan biaya 1.200 yen).',
      },
    ],
  },

  // 4. easy
  {
    title: 'Naik Subway ke Kantor',
    titleJp: 'ちかてつで会社へ行きます',
    level: 'easy',
    paragraphs: [
      {
        jp: 'わたしは月曜日から金曜日まで会社ではたらいています。会社は大きい町の中にあります。まいあさ八時に家を出て、ちかてつの駅へ行きます。ちかてつは時間がせいかくですから、とてもべんりです。雨がふっても、ぬれません。',
        id: 'Saya bekerja di kantor dari hari Senin sampai hari Jumat. Kantor berada di dalam kota besar. Setiap pagi pukul delapan saya keluar rumah dan pergi ke stasiun subway. Karena waktu subway tepat, sangat praktis. Meskipun hujan turun, saya tidak kehujanan.',
      },
      {
        jp: '朝のちかてつはいつもたいへんこんでいます。わたしは八時十分の電車に乗ります。電車の中では、ときどき本を読んだり、音楽を聞いたりします。二十五分ぐらい乗って、中央駅でおります。中央駅は人がとても多いです。',
        id: 'Subway di pagi hari selalu sangat penuh. Saya naik kereta pukul delapan lewat sepuluh. Di dalam kereta, kadang-kadang saya membaca buku atau mendengarkan musik. Setelah naik sekitar dua puluh lima menit, saya turun di Stasiun Chuo. Stasiun Chuo sangat ramai orang.',
      },
      {
        jp: '中央駅の東口から外へ出ます。東口の前に大きい銀行があります。わたしの会社はその銀行のうしろにあります。駅から会社まで歩いて五分ぐらいです。九時前に会社に着きますから、ゆっくりコーヒーを飲むことができます。',
        id: 'Saya keluar melalui pintu keluar timur Stasiun Chuo. Di depan pintu keluar timur ada bank yang besar. Kantor saya berada di belakang bank itu. Dari stasiun ke kantor sekitar lima menit berjalan kaki. Karena tiba di kantor sebelum pukul sembilan, saya bisa minum kopi dengan santai.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは毎日どうやって会社へ行きますか。',
        questionId: 'Bagaimana cara saya pergi ke kantor setiap hari?',
        options: ['バスで行きます', 'ちかてつで行きます', 'タクシーで行きます', '自転車で行きます'],
        optionsId: ['Pergi dengan bus', 'Pergi dengan subway', 'Pergi dengan taksi', 'Pergi dengan sepeda'],
        answerIdx: 1,
        exp: 'Di paragraf pertama disebutkan "ちかてつの駅へ行きます" dan di paragraf kedua naik kereta subway ke kantor.',
      },
      {
        questionJp: 'わたしは中央駅のどの口から出ますか。',
        questionId: 'Saya keluar dari pintu keluar mana di Stasiun Chuo?',
        options: ['北口', '南口', '西口', '東口'],
        optionsId: ['Pintu keluar utara', 'Pintu keluar selatan', 'Pintu keluar barat', 'Pintu keluar timur'],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis "中央駅の東口から外へ出ます" (saya keluar dari pintu keluar timur Stasiun Chuo).',
      },
      {
        questionJp: 'わたしの会社はどこにありますか。',
        questionId: 'Di mana letak kantor saya?',
        options: ['銀行の前', '銀行のとなり', '銀行のうしろ', '駅の中'],
        optionsId: ['Di depan bank', 'Di sebelah bank', 'Di belakang bank', 'Di dalam stasiun'],
        answerIdx: 2,
        exp: 'Di paragraf ketiga dijelaskan "わたしの会社はその銀行のうしろにあります" (kantor saya ada di belakang bank itu).',
      },
    ],
  },

  // 5. easy
  {
    title: 'Bertanya Jalan di Pos Polisi',
    titleJp: 'こうばんで道を聞きます',
    level: 'easy',
    paragraphs: [
      {
        jp: 'きょうははじめて「みどり図書館」へ行きました。新しい本をかりたかったからです。駅をおりてから、地図を見ましたが、道がよくわかりませんでした。駅の近くにこうばんがありました。わたしはこうばんへ行って、道を聞くことにしました。',
        id: 'Hari ini saya pergi ke "Perpustakaan Midori" untuk pertama kalinya. Itu karena saya ingin meminjam buku baru. Setelah turun di stasiun, saya melihat peta, tetapi tidak begitu mengerti jalannya. Di dekat stasiun ada pos polisi. Saya memutuskan pergi ke pos polisi untuk bertanya jalan.',
      },
      {
        jp: 'こうばんにはやさしいけいかんがいました。わたしは「すみません、みどり図書館はどこですか」と聞きました。けいかんは地図を見ながらせつめいしてくれました。「この道をまっすぐ行って、二つ目のこうさてんを右にまがってください。それから三分ぐらい歩くと、左がわにありますよ。」',
        id: 'Di pos polisi ada seorang polisi yang baik hati. Saya bertanya, "Permisi, di mana Perpustakaan Midori?" Polisi itu menjelaskan sambil melihat peta. "Silakan jalan lurus di jalan ini, lalu belok kanan di persimpangan kedua. Setelah itu berjalan sekitar tiga menit, lokasinya ada di sebelah kiri."',
      },
      {
        jp: 'わたしはけいかんにおれいを言って、歩きはじめました。二つ目のこうさてんには大きいスーパーがありました。そこを右にまがると、しろい大きいたてものが見えました。それがみどり図書館でした。けいかんのおかげで、まよわないで着きました。',
        id: 'Saya mengucapkan terima kasih kepada polisi lalu mulai berjalan. Di persimpangan kedua ada supermarket besar. Ketika belok kanan di sana, terlihat bangunan putih yang besar. Itulah Perpustakaan Midori. Berkat polisi, saya sampai tanpa tersesat.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうしてこうばんへ行きましたか。',
        questionId: 'Mengapa saya pergi ke pos polisi?',
        options: ['図書館への道を聞くため', 'さいふをさがすため', '友達に会うため', '電話をかけるため'],
        optionsId: ['Untuk bertanya jalan ke perpustakaan', 'Untuk mencari dompet', 'Untuk bertemu teman', 'Untuk menelepon'],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis bahwa saya tidak tahu jalan ke Perpustakaan Midori sehingga pergi ke pos polisi untuk bertanya jalan.',
      },
      {
        questionJp: '二つ目のこうさてんをどちらにまがりますか。',
        questionId: 'Di persimpangan kedua harus belok ke arah mana?',
        options: ['左にまがります', '右にまがります', 'まっすぐ行きます', 'うしろにもどります'],
        optionsId: ['Belok kiri', 'Belok kanan', 'Jalan lurus', 'Kembali ke belakang'],
        answerIdx: 1,
        exp: 'Di paragraf kedua polisi berkata "二つ目のこうさてんを右にまがってください" (silakan belok kanan di persimpangan kedua).',
      },
      {
        questionJp: '二つ目のこうさてんに何がありましたか。',
        questionId: 'Ada apa di persimpangan kedua?',
        options: ['小さい公園', 'ゆうびんきょく', '大きい銀行', '大きいスーパー'],
        optionsId: ['Taman kecil', 'Kantor pos', 'Bank besar', 'Supermarket besar'],
        answerIdx: 3,
        exp: 'Di paragraf ketiga disebutkan "二つ目のこうさてんには大きいスーパーがありました" (di persimpangan kedua ada supermarket besar).',
      },
    ],
  },

  // 6. easy
  {
    title: 'Hotel di Dekat Stasiun',
    titleJp: '駅の近くのホテル',
    level: 'easy',
    paragraphs: [
      {
        jp: '先月、家族といっしょに京都へりょこうに行きました。わたしたちは京都駅の近くのホテルにとまりました。ホテルは駅の南口から歩いて三分でした。にもつが重かったですから、近いホテルはとても助かりました。ホテルのロビーは広くてきれいでした。',
        id: 'Bulan lalu, saya pergi berwisata ke Kyoto bersama keluarga. Kami menginap di hotel dekat Stasiun Kyoto. Hotelnya berjarak tiga menit jalan kaki dari pintu keluar selatan stasiun. Karena barang bawaan kami berat, hotel yang dekat sangat membantu. Lobi hotel luas dan bersih.',
      },
      {
        jp: 'わたしたちの部屋は六階にありました。部屋のまどから京都の町と山がよく見えました。部屋の中には大きいベッドが二つと、小さいテーブルがありました。テーブルの上にはお茶とおかしが置いてありました。夜はとても静かで、よくねることができました。',
        id: 'Kamar kami berada di lantai enam. Dari jendela kamar, kota Kyoto dan gunung terlihat dengan jelas. Di dalam kamar ada dua tempat tidur besar dan satu meja kecil. Di atas meja diletakkan teh dan camilan. Malam harinya sangat tenang sehingga kami bisa tidur nyenyak.',
      },
      {
        jp: 'ホテルのとなりにはコンビニがありました。朝ごはんの前に、父はコンビニで新聞と水を買いに行きました。ホテルの一階にはレストランもあって、おいしい朝ごはんを食べました。ホテルの人はみんな親切でした。つぎもまたこのホテルにとまりたいです。',
        id: 'Di sebelah hotel ada minimarket (konbini). Sebelum sarapan, ayah pergi membeli koran dan air di minimarket. Di lantai satu hotel juga ada restoran, dan kami makan sarapan yang lezat. Semua staf hotel sangat ramah. Lain kali saya ingin menginap di hotel ini lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'ホテルは京都駅のどの口から近いですか。',
        questionId: 'Hotel itu dekat dari pintu keluar mana di Stasiun Kyoto?',
        options: ['北口', '東口', '南口', '西口'],
        optionsId: ['Pintu keluar utara', 'Pintu keluar timur', 'Pintu keluar selatan', 'Pintu keluar barat'],
        answerIdx: 2,
        exp: 'Di paragraf pertama tertulis "ホテルは駅の南口から歩いて三分でした" (hotelnya berjarak 3 menit jalan kaki dari pintu keluar selatan stasiun).',
      },
      {
        questionJp: 'わたしたちの部屋は何階にありましたか。',
        questionId: 'Di lantai berapa kamar kami berada?',
        options: ['六階', '五階', '三階', '一階'],
        optionsId: ['Lantai 6', 'Lantai 5', 'Lantai 3', 'Lantai 1'],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan "わたしたちの部屋は六階にありました" (kamar kami berada di lantai enam).',
      },
      {
        questionJp: '父はコンビニで何を買いましたか。',
        questionId: 'Apa yang dibeli ayah di minimarket?',
        options: ['パンと牛乳', '新聞と水', 'コーヒーとおかし', '地図と切符'],
        optionsId: ['Roti dan susu', 'Koran dan air', 'Kopi dan camilan', 'Peta dan tiket'],
        answerIdx: 1,
        exp: 'Di paragraf ketiga dijelaskan "父はコンビニで新聞と水を買いに行きました" (ayah pergi membeli koran dan air di minimarket).',
      },
    ],
  },

  // 7. easy
  {
    title: 'Naik Taksi Saat Hujan',
    titleJp: '雨の日にタクシーに乗ります',
    level: 'easy',
    paragraphs: [
      {
        jp: '今朝は朝からつよい雨がふっていました。風もすこしつよかったです。いつもわたしは駅まで歩いて行きますが、きょうは大きいにもつがありました。母もいっしょに駅へ行くよていでした。ですから、わたしたちはタクシーをよぶことにしました。',
        id: 'Pagi ini sejak pagi hujan turun dengan deras. Angin juga sedikit kencang. Biasanya saya berjalan kaki ke stasiun, tetapi hari ini saya membawa barang bawaan yang besar. Ibu juga berencana pergi ke stasiun bersama. Oleh karena itu, kami memutuskan untuk memanggil taksi.',
      },
      {
        jp: '電話してから五分ぐらいで、タクシーが家の前に来ました。うんてんしゅさんは車からおりて、にもつをトランクに入れてくれました。わたしたちはうしろのせきに乗りました。母は「駅までおねがいします」と言いました。車の中はあたたかくて、きもちがよかったです。',
        id: 'Sekitar lima menit setelah menelepon, taksi datang di depan rumah. Pak sopir turun dari mobil lalu memasukkan barang bawaan kami ke bagasi. Kami duduk di kursi belakang. Ibu berkata, "Tolong antar ke stasiun." Di dalam mobil hangat dan nyaman.',
      },
      {
        jp: '道はすこしこんでいましたが、十分ぐらいで駅に着きました。おかねは八百円でした。うんてんしゅさんは「雨ですから、気をつけてくださいね」と言いました。わたしたちは「ありがとうございます」と言って、タクシーをおりました。ぬれないで駅に着いて、ほんとうによかったです。',
        id: 'Jalanan sedikit macet, tetapi sekitar sepuluh menit kami sampai di stasiun. Ongkosnya delapan ratus yen. Pak sopir berkata, "Karena hujan, hati-hati ya." Kami mengucapkan terima kasih lalu turun dari taksi. Saya sangat senang bisa sampai di stasiun tanpa kehujanan.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてきょうはタクシーに乗りましたか。',
        questionId: 'Mengapa hari ini naik taksi?',
        options: ['電車がとまったから', '朝ねぼうしたから', '駅がとてもとおいから', '雨がつよくて、大きいにもつがあったから'],
        optionsId: ['Karena kereta berhenti', 'Karena bangun kesiangan', 'Karena stasiun sangat jauh', 'Karena hujan deras dan ada barang bawaan besar'],
        answerIdx: 3,
        exp: 'Di paragraf pertama dijelaskan bahwa pagi ini hujan deras dan ada barang bawaan yang besar.',
      },
      {
        questionJp: '家から駅までタクシーでどのぐらいかかりましたか。',
        questionId: 'Berapa lama waktu yang dibutuhkan dari rumah ke stasiun dengan taksi?',
        options: ['五分ぐらい', '十分ぐらい', '十五分ぐらい', '二十分ぐらい'],
        optionsId: ['Sekitar 5 menit', 'Sekitar 10 menit', 'Sekitar 15 menit', 'Sekitar 20 menit'],
        answerIdx: 1,
        exp: 'Di paragraf ketiga disebutkan "十分ぐらいで駅に着きました" (kami sampai di stasiun dalam waktu sekitar 10 menit).',
      },
      {
        questionJp: 'タクシーのおかねはいくらでしたか。',
        questionId: 'Berapa ongkos taksinya?',
        options: ['八百円', '五百円', '千円', '千二百円'],
        optionsId: ['800 yen', '500 yen', '1.000 yen', '1.200 yen'],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis "おかねは八百円でした" (ongkosnya 800 yen).',
      },
    ],
  },

  // 8. easy
  {
    title: 'Posisi Barang di Meja Belajar',
    titleJp: 'つくえの上の物',
    level: 'easy',
    paragraphs: [
      {
        jp: 'これはわたしの部屋です。あまり広くないですが、とてもあかるい部屋です。まどの近くに大きい木のつくえがあります。わたしはまいばんこのつくえで日本語をべんきょうします。つくえの左がわに本だながあります。',
        id: 'Ini adalah kamar saya. Meskipun tidak terlalu luas, kamar ini sangat terang. Di dekat jendela ada meja kayu yang besar. Setiap malam saya belajar bahasa Jepang di meja ini. Di sebelah kiri meja ada rak buku.',
      },
      {
        jp: 'つくえの上にはいろいろな物があります。まんなかにノートとえんぴつが置いてあります。ノートの右がわには小さい時計とでんきスタンドがあります。つくえの左のすみには日本語のじしょと日本の地図があります。地図を見ながら、いろいろな町の名前をおぼえています。',
        id: 'Di atas meja ada berbagai macam barang. Di tengah-tengah diletakkan buku catatan dan pensil. Di sebelah kanan buku catatan ada jam kecil dan lampu meja. Di sudut kiri meja ada kamus bahasa Jepang dan peta Jepang. Sambil melihat peta, saya menghafal nama berbagai kota.',
      },
      {
        jp: 'つくえの下にはかばんが置いてあります。かばんの中にはいつもさいふと駅のカードが入っています。つくえのひきだしの中には、先月りょこうで買った電車の切符とはがきが入っています。つくえのうしろにはベッドがあります。わたしはこの部屋が大好きです。',
        id: 'Di bawah meja diletakkan tas. Di dalam tas selalu ada dompet dan kartu stasiun. Di dalam laci meja ada tiket kereta dan kartu pos yang dibeli saat wisata bulan lalu. Di belakang meja ada tempat tidur. Saya sangat menyukai kamar ini.',
      },
    ],
    questions: [
      {
        questionJp: 'ノートの右がわに何がありますか。',
        questionId: 'Ada apa di sebelah kanan buku catatan?',
        options: ['じしょと地図', 'かばんとさいふ', '小さい時計とでんきスタンド', '本だなとベッド'],
        optionsId: ['Kamus dan peta', 'Tas dan dompet', 'Jam kecil dan lampu meja', 'Rak buku dan tempat tidur'],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis "ノートの右がわには小さい時計とでんきスタンドがあります" (di sebelah kanan buku catatan ada jam kecil dan lampu meja).',
      },
      {
        questionJp: 'かばんはどこにありますか。',
        questionId: 'Di mana letak tas?',
        options: ['つくえの上', 'ベッドの上', '本だなの中', 'つくえの下'],
        optionsId: ['Di atas meja', 'Di atas tempat tidur', 'Di dalam rak buku', 'Di bawah meja'],
        answerIdx: 3,
        exp: 'Di paragraf ketiga disebutkan "つくえの下にはかばんが置いてあります" (di bawah meja diletakkan tas).',
      },
      {
        questionJp: 'つくえのひきだしの中に何が入っていますか。',
        questionId: 'Ada apa di dalam laci meja?',
        options: ['電車の切符とはがき', 'さいふと駅のカード', 'ノートとえんぴつ', 'じしょと地図'],
        optionsId: ['Tiket kereta dan kartu pos', 'Dompet dan kartu stasiun', 'Buku catatan dan pensil', 'Kamus dan peta'],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis "つくえのひきだしの中には、先月りょこうで買った電車の切符とはがきが入っています".',
      },
    ],
  },

  // 9. easy
  {
    title: 'Menjemput Kakak di Bandara',
    titleJp: 'くうこうへ兄をむかえに行きます',
    level: 'easy',
    paragraphs: [
      {
        jp: 'きょうは日曜日です。わたしは父といっしょにくうこうへ行きました。外国ではたらいている兄が、ひこうきで日本へかえってくるからです。わたしたちは朝九時に家を出て、駅からくうこう行きのバスに乗りました。バスは一時間ぐらいかかりました。',
        id: 'Hari ini adalah hari Minggu. Saya pergi ke bandara bersama ayah. Itu karena kakak laki-laki yang bekerja di luar negeri akan pulang ke Jepang dengan pesawat. Kami keluar rumah pukul sembilan pagi lalu naik bus tujuan bandara dari stasiun. Bus memakan waktu sekitar satu jam.',
      },
      {
        jp: 'くうこうはとても大きくて、いろいろな国の人がいました。兄のひこうきは十一時に着くよていでした。わたしたちは少し早く着きましたから、上のかいへ行って、ひこうきを見ました。大きいひこうきが空へ飛んでいくのはとてもすごかったです。わたしはしゃしんを何まいかとりました。',
        id: 'Bandaranya sangat besar, dan ada orang-orang dari berbagai negara. Pesawat kakak dijadwalkan tiba pukul sebelas. Karena kami tiba sedikit lebih awal, kami pergi ke lantai atas untuk melihat pesawat. Pesawat besar yang terbang ke langit sangat keren. Saya mengambil beberapa foto.',
      },
      {
        jp: '十一時二十分に、兄がとうちゃくロビーから出てきました。一年ぶりに兄に会いましたから、とてもうれしかったです。わたしたちはくうこうのレストランでいっしょに昼ごはんを食べました。兄は外国のおみやげをたくさんくれました。午後はみんなでバスで家へかえりました。',
        id: 'Pukul sebelas lewat dua puluh, kakak keluar dari lobi kedatangan. Karena bertemu kakak setelah satu tahun, saya sangat senang. Kami makan siang bersama di restoran bandara. Kakak memberi kami banyak oleh-oleh dari luar negeri. Siangnya kami semua pulang ke rumah dengan bus.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしたちはどうやってくうこうへ行きましたか。',
        questionId: 'Bagaimana cara kami pergi ke bandara?',
        options: ['車で', 'バスで', 'ちかてつで', 'タクシーで'],
        optionsId: ['Dengan mobil', 'Dengan bus', 'Dengan subway', 'Dengan taksi'],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis "駅からくうこう行きのバスに乗りました" (kami naik bus tujuan bandara dari stasiun).',
      },
      {
        questionJp: '兄のひこうきは何時に着くよていでしたか。',
        questionId: 'Pukul berapa pesawat kakak dijadwalkan tiba?',
        options: ['九時', '十時', '十一時', '十二時'],
        optionsId: ['Pukul 9', 'Pukul 10', 'Pukul 11', 'Pukul 12'],
        answerIdx: 2,
        exp: 'Di paragraf kedua disebutkan "兄のひこうきは十一時に着くよていでした" (pesawat kakak dijadwalkan tiba pukul 11).',
      },
      {
        questionJp: '兄に会ってから、わたしたちは何をしましたか。',
        questionId: 'Setelah bertemu kakak, apa yang kami lakukan?',
        options: ['すぐにかえりました', 'ひこうきを見ました', 'おみやげを買いました', 'くうこうのレストランで昼ごはんを食べました'],
        optionsId: ['Langsung pulang', 'Melihat pesawat', 'Membeli oleh-oleh', 'Makan siang di restoran bandara'],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis "わたしたちはくうこうのレストランでいっしょに昼ごはんを食べました".',
      },
    ],
  },

  // 10. easy
  {
    title: 'Pergi ke Bank pada Hari Jumat',
    titleJp: '金曜日に銀行へ行きます',
    level: 'easy',
    paragraphs: [
      {
        jp: 'きょうは金曜日です。あしたは友達と買いものに行きますから、銀行でおかねをおろさなければなりません。銀行は午後三時までですから、昼休みのあとで行くことにしました。銀行は駅の南がわにあります。わたしの家から自転車で十分ぐらいです。',
        id: 'Hari ini hari Jumat. Karena besok akan pergi berbelanja bersama teman, saya harus mengambil uang di bank. Karena bank buka sampai pukul tiga sore, saya memutuskan pergi setelah istirahat siang. Bank berada di sisi selatan stasiun. Dari rumah saya sekitar sepuluh menit dengan sepeda.',
      },
      {
        jp: '二時ごろ銀行に着きました。金曜日の午後ですから、銀行の中はすこし人が多かったです。わたしはATMの前にならびました。五分ぐらい待って、一万円おろしました。おかねをさいふに入れて、銀行を出ました。',
        id: 'Sekitar pukul dua saya tiba di bank. Karena Jumat sore, di dalam bank orang-orang sedikit ramai. Saya mengantre di depan ATM. Setelah menunggu sekitar lima menit, saya mengambil sepuluh ribu yen. Saya memasukkan uang ke dompet lalu keluar dari bank.',
      },
      {
        jp: '銀行の向かいがわに有名なパン屋があります。わたしはいつも銀行へ来たとき、その店でパンを買います。きょうはカレーパンとメロンパンを二つ買いました。パンはあたたかくて、いいにおいがしました。家へかえって、母といっしょに食べます。',
        id: 'Di seberang bank ada toko roti yang terkenal. Setiap kali datang ke bank, saya selalu membeli roti di toko itu. Hari ini saya membeli roti kari dan dua roti melon. Rotinya hangat dan berbau harum. Saya akan pulang ke rumah dan memakannya bersama ibu.',
      },
    ],
    questions: [
      {
        questionJp: '銀行は午後何時までですか。',
        questionId: 'Bank buka sampai pukul berapa sore?',
        options: ['三時まで', '二時まで', '四時まで', '五時まで'],
        optionsId: ['Sampai pukul 3', 'Sampai pukul 2', 'Sampai pukul 4', 'Sampai pukul 5'],
        answerIdx: 0,
        exp: 'Di paragraf pertama disebutkan "銀行は午後三時までですから" (karena bank buka sampai pukul 3 sore).',
      },
      {
        questionJp: 'わたしは銀行でいくらおろしましたか。',
        questionId: 'Berapa banyak uang yang saya ambil di bank?',
        options: ['三千円', '五千円', '一万円', '二万円'],
        optionsId: ['3.000 yen', '5.000 yen', '10.000 yen', '20.000 yen'],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis "五分ぐらい待って、一万円おろしました" (menunggu sekitar 5 menit lalu mengambil 10.000 yen).',
      },
      {
        questionJp: 'パン屋はどこにありますか。',
        questionId: 'Di mana letak toko roti?',
        options: ['銀行の中', '銀行の向かいがわ', '駅の北がわ', '銀行のうしろ'],
        optionsId: ['Di dalam bank', 'Di seberang bank', 'Di sisi utara stasiun', 'Di belakang bank'],
        answerIdx: 1,
        exp: 'Di paragraf ketiga dijelaskan "銀行の向かいがわに有名なパン屋があります" (di seberang bank ada toko roti terkenal).',
      },
    ],
  },

  // 11. easy
  {
    title: 'Peta Kecil Kota Saya',
    titleJp: 'わたしの町の小さいちず',
    level: 'easy',
    paragraphs: [
      {
        jp: 'わたしの町は大きくてにぎやかではありませんが、とても住みやすい町です。町のまんなかに駅があります。駅のまわりにはスーパーや銀行やゆうびんきょくがあります。毎日たくさんの人が駅を使います。わたしの家は駅から歩いて七分ぐらいです。',
        id: 'Kota saya tidak besar dan tidak ramai, tetapi sangat nyaman untuk ditinggali. Di tengah-tengah kota ada stasiun. Di sekitar stasiun ada supermarket, bank, dan kantor pos. Setiap hari banyak orang menggunakan stasiun. Rumah saya sekitar tujuh menit berjalan kaki dari stasiun.',
      },
      {
        jp: '町の北にはたかい山があります。冬になると、山の上は白くなってとてもきれいです。町の南にはしずかな海があります。夏にはたくさんの人が海へおよぎに来ます。わたしも夏休みに友達と海へ行きます。',
        id: 'Di utara kota ada gunung yang tinggi. Saat musim dingin tiba, puncak gunung menjadi putih dan sangat indah. Di selatan kota ada laut yang tenang. Pada musim panas banyak orang datang ke laut untuk berenang. Saya juga pergi ke laut bersama teman saat liburan musim panas.',
      },
      {
        jp: '町の東にはあたらしい病院と大きい公園があります。休みの日には、公園で子どもたちがよくあそんでいます。町の西には学校と図書館があります。わたしは週末によく西の図書館へ本を借りに行きます。しぜんが多いこの町が大好きです。',
        id: 'Di timur kota ada rumah sakit baru dan taman besar. Pada hari libur, anak-anak sering bermain di taman. Di barat kota ada sekolah dan perpustakaan. Pada akhir pekan saya sering pergi ke perpustakaan di barat untuk meminjam buku. Saya sangat menyukai kota yang banyak alamnya ini.',
      },
    ],
    questions: [
      {
        questionJp: '町のまんなかに何がありますか。',
        questionId: 'Ada apa di tengah-tengah kota?',
        options: ['海', '公園', '図書館', '駅'],
        optionsId: ['Laut', 'Taman', 'Perpustakaan', 'Stasiun'],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis "町のまんなかに駅があります" (di tengah-tengah kota ada stasiun).',
      },
      {
        questionJp: '町の南に何がありますか。',
        questionId: 'Ada apa di selatan kota?',
        options: ['しずかな海', 'たかい山', 'あたらしい病院', '大きい学校'],
        optionsId: ['Laut yang tenang', 'Gunung yang tinggi', 'Rumah sakit baru', 'Sekolah besar'],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan "町の南にはしずかな海があります" (di selatan kota ada laut yang tenang).',
      },
      {
        questionJp: '学校と図書館は町のどちらにありますか。',
        questionId: 'Sekolah dan perpustakaan berada di sebelah mana kota?',
        options: ['北', '東', '西', '南'],
        optionsId: ['Utara', 'Timur', 'Barat', 'Selatan'],
        answerIdx: 2,
        exp: 'Di paragraf ketiga dijelaskan "町の西には学校と図書館があります" (di barat kota ada sekolah dan perpustakaan).',
      },
    ],
  },

  // 12. easy
  {
    title: 'Naik Bus ke Rumah Nenek',
    titleJp: 'バスでおばあさんの家へ行きます',
    level: 'easy',
    paragraphs: [
      {
        jp: 'きょうは母といっしょにおばあさんの家へ行きました。おばあさんの家はとなりの町にあります。わたしたちは朝十時に家の近くのバスていへ行きました。バスは十五分に一本しか来ません。少し待つと、みどり色のバスが来ました。',
        id: 'Hari ini saya pergi ke rumah nenek bersama ibu. Rumah nenek berada di kota sebelah. Kami pergi ke halte bus dekat rumah pukul sepuluh pagi. Bus hanya datang satu kali setiap lima belas menit. Setelah menunggu sebentar, bus berwarna hijau pun datang.',
      },
      {
        jp: 'バスの中はあまり人がいませんでしたから、まどのちかくにすわりました。バスは川の上の橋をわたって、山のちかくを通りました。まどからみどりの木やきいろい花が見えました。わたしはけしきを見ながら、母とたのしく話しました。三十分ぐらいで「さくら町」のバスていに着きました。',
        id: 'Karena di dalam bus tidak banyak orang, kami duduk di dekat jendela. Bus menyeberangi jembatan di atas sungai dan melewati dekat gunung. Dari jendela terlihat pepohonan hijau dan bunga kuning. Sambil melihat pemandangan, saya mengobrol dengan gembira bersama ibu. Sekitar tiga puluh menit kami tiba di halte bus "Sakuramachi".',
      },
      {
        jp: 'バスていの前に小さい花屋があります。わたしたちはそこでおばあさんのためにきれいな花を買いました。花屋のよこの細い道を五分ぐらい歩くと、おばあさんの家に着きます。おばあさんはげんかんで待っていてくれました。おいしい昼ごはんを作ってくれて、とてもうれしかったです。',
        id: 'Di depan halte bus ada toko bunga kecil. Di sana kami membeli bunga yang indah untuk nenek. Setelah berjalan sekitar lima menit di jalan kecil di samping toko bunga, kami tiba di rumah nenek. Nenek sudah menunggu kami di pintu masuk. Nenek memasakkan makan siang yang enak sehingga saya sangat senang.',
      },
    ],
    questions: [
      {
        questionJp: 'バスはどのぐらいの時間ごとに来ますか。',
        questionId: 'Setiap berapa menit sekali bus datang?',
        options: ['五分に一本', '十五分に一本', '三十分に一本', '一時間に一本'],
        optionsId: ['Satu setiap 5 menit', 'Satu setiap 15 menit', 'Satu setiap 30 menit', 'Satu setiap 1 jam'],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis "バスは十五分に一本しか来ません" (bus hanya datang satu setiap 15 menit).',
      },
      {
        questionJp: 'バスていの前に何がありますか。',
        questionId: 'Ada apa di depan halte bus?',
        options: ['大きいスーパー', 'パン屋', '小さい花屋', 'こうばん'],
        optionsId: ['Supermarket besar', 'Toko roti', 'Toko bunga kecil', 'Pos polisi'],
        answerIdx: 2,
        exp: 'Di paragraf ketiga disebutkan "バスていの前に小さい花屋があります" (di depan halte bus ada toko bunga kecil).',
      },
      {
        questionJp: 'バスていからおばあさんの家まで歩いてどのぐらいかかりますか。',
        questionId: 'Berapa lama jalan kaki dari halte bus ke rumah nenek?',
        options: ['五分ぐらい', '十分ぐらい', '十五分ぐらい', '三十分ぐらい'],
        optionsId: ['Sekitar 5 menit', 'Sekitar 10 menit', 'Sekitar 15 menit', 'Sekitar 30 menit'],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis "花屋のよこの細い道を五分ぐらい歩くと、おばあさんの家に着きます".',
      },
    ],
  },

  // 13. easy
  {
    title: 'Pesan Cara Pergi ke Rumah Saya',
    titleJp: 'わたしの家への行き方',
    level: 'easy',
    paragraphs: [
      {
        jp: 'ケンさん、こんにちは。あしたわたしの家へあそびに来てくれて、ありがとうございます。わたしの家への行き方を書きますね。まず、電車で「あおぞら駅」まで来てください。駅に着いたら、西口から外へ出てください。',
        id: 'Halo Ken. Terima kasih karena besok mau datang bermain ke rumah saya. Saya tulis cara pergi ke rumah saya ya. Pertama, silakan datang ke "Stasiun Aozora" dengan kereta. Setelah tiba di stasiun, silakan keluar melalui pintu keluar barat.',
      },
      {
        jp: '西口を出ると、目の前に大きいこうばんがあります。こうばんの前の道をまっすぐ五分ぐらい歩いてください。すると、しんごうのあるこうさてんがあります。そのこうさてんを左にまがってください。左にまがると、右がわに大きいコンビニが見えます。',
        id: 'Begitu keluar dari pintu barat, tepat di depan mata ada pos polisi besar. Silakan jalan lurus di jalan depan pos polisi sekitar lima menit. Lalu ada persimpangan yang memiliki lampu lalu lintas. Silakan belok kiri di persimpangan itu. Setelah belok kiri, di sebelah kanan akan terlihat minimarket besar.',
      },
      {
        jp: 'コンビニのとなりにあかいやねの白い家があります。それがわたしの家です。駅からぜんぶで八分ぐらいかかります。もし道がわからなくなったら、いつでも電話してくださいね。駅までむかえに行きますから、しんぱいしないでください。',
        id: 'Di sebelah minimarket ada rumah putih beratap merah. Itulah rumah saya. Dari stasiun totalnya memakan waktu sekitar delapan menit. Kalau tidak tahu jalannya, silakan telepon kapan saja ya. Jangan khawatir karena saya akan pergi menjemput ke stasiun.',
      },
    ],
    questions: [
      {
        questionJp: 'ケンさんは駅のどの口から出ますか。',
        questionId: 'Ken keluar dari pintu keluar mana di stasiun?',
        options: ['東口', '北口', '南口', '西口'],
        optionsId: ['Pintu keluar timur', 'Pintu keluar utara', 'Pintu keluar selatan', 'Pintu keluar barat'],
        answerIdx: 3,
        exp: 'Di paragraf pertama tertulis "駅に着いたら、西口から外へ出てください" (setelah tiba di stasiun, keluarlah dari pintu barat).',
      },
      {
        questionJp: 'しんごうのあるこうさてんをどちらにまがりますか。',
        questionId: 'Di persimpangan yang ada lampu lalu lintas harus belok ke mana?',
        options: ['右にまがります', '左にまがります', 'まっすぐ行きます', 'もどります'],
        optionsId: ['Belok kanan', 'Belok kiri', 'Jalan lurus', 'Kembali'],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan "そのこうさてんを左にまがってください" (silakan belok kiri di persimpangan itu).',
      },
      {
        questionJp: 'わたしの家はどんな家ですか。',
        questionId: 'Seperti apa rumah saya?',
        options: ['あかいやねの白い家', 'あおいやねの黒い家', '大きいホテルのとなりの家', 'こうばんのとなりの家'],
        optionsId: ['Rumah putih beratap merah', 'Rumah hitam beratap biru', 'Rumah di sebelah hotel besar', 'Rumah di sebelah pos polisi'],
        answerIdx: 0,
        exp: 'Di paragraf ketiga dijelaskan "コンビニのとなりにあかいやねの白い家があります。それがわたしの家です".',
      },
    ],
  },

  // 14. medium
  {
    title: 'Perjalanan Pertama dengan Pesawat',
    titleJp: 'はじめてのひこうきのりょこう',
    level: 'medium',
    paragraphs: [
      {
        jp: '夏休みに、わたしははじめてひこうきに乗って、北海道へりょこうに行きました。朝六時に起きて、大きいスーツケースを持って家を出ました。まず、ちかてつで大きい駅へ行って、そこからくうこう行きの電車に乗りかえました。くうこうに着いたとき、まだ八時半でしたから、カフェで朝ごはんを食べました。それから、にもつをあずけて、ひこうきに乗るじゅんびをしました。',
        id: 'Pada liburan musim panas, saya naik pesawat untuk pertama kalinya dan pergi berwisata ke Hokkaido. Saya bangun pukul enam pagi dan keluar rumah membawa koper besar. Pertama, saya pergi ke stasiun besar dengan subway, lalu dari sana pindah ke kereta tujuan bandara. Saat tiba di bandara, waktu masih pukul setengah sembilan sehingga saya makan sarapan di kafe. Setelah itu, saya menitipkan bagasi dan bersiap untuk naik pesawat.',
      },
      {
        jp: 'ひこうきは十時に出ぱつしました。わたしはまどのせきでしたから、空の上から白い雲や小さい町を見ることができました。さいしょはすこしこわかったですが、すぐに楽しくなりました。ひこうきの中でジュースを飲みながら、北海道のガイドブックを読みました。一時間半ぐらいで北海道のくうこうに着きました。',
        id: 'Pesawat berangkat pukul sepuluh. Karena saya mendapat kursi dekat jendela, saya bisa melihat awan putih dan kota-kota kecil dari atas langit. Awalnya sedikit menakutkan, tetapi segera menjadi menyenangkan. Di dalam pesawat sambil minum jus, saya membaca buku panduan Hokkaido. Sekitar satu setengah jam kemudian kami tiba di bandara Hokkaido.',
      },
      {
        jp: 'くうこうからホテルまではバスで行きました。ホテルは海の近くにあって、とてもしずかでした。わたしはホテルににもつを置いてから、自転車をかりて海のちかくを走りました。風がすずしくて、食べ物もおいしかったです。はじめてのひこうきのりょこうは、わすれられない思い出になりました。',
        id: 'Dari bandara ke hotel saya pergi dengan bus. Hotelnya berada di dekat laut dan sangat tenang. Setelah meletakkan barang bawaan di hotel, saya menyewa sepeda dan bersepeda di dekat laut. Anginnya sejuk dan makanannya juga enak. Perjalanan pertama dengan pesawat ini menjadi kenangan yang tak terlupakan.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうやって家からくうこうへ行きましたか。',
        questionId: 'Bagaimana cara saya pergi dari rumah ke bandara?',
        options: ['バスとタクシーで行きました', 'ちかてつと電車で行きました', 'タクシーだけで行きました', '自転車と電車で行きました'],
        optionsId: ['Dengan bus dan taksi', 'Dengan subway dan kereta', 'Hanya dengan taksi', 'Dengan sepeda dan kereta'],
        answerIdx: 1,
        exp: 'Di paragraf pertama disebutkan naik subway ke stasiun besar lalu pindah ke kereta tujuan bandara ("ちかてつで大きい駅へ行って、そこからくうこう行きの電車に乗りかえました").',
      },
      {
        questionJp: 'ひこうきは何時間ぐらい乗りましたか。',
        questionId: 'Sekitar berapa jam naik pesawat?',
        options: ['三十分ぐらい', '一時間ぐらい', '一時間半ぐらい', '二時間半ぐらい'],
        optionsId: ['Sekitar 30 menit', 'Sekitar 1 jam', 'Sekitar 1,5 jam', 'Sekitar 2,5 jam'],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis "一時間半ぐらいで北海道のくうこうに着きました" (tiba di bandara Hokkaido dalam waktu sekitar 1,5 jam).',
      },
      {
        questionJp: 'ホテルににもつを置いてから、わたしは何をしましたか。',
        questionId: 'Setelah meletakkan barang bawaan di hotel, apa yang saya lakukan?',
        options: ['カフェで朝ごはんを食べました', '海でおよぎました', 'すぐにおみやげを買いました', '自転車をかりて海のちかくを走りました'],
        optionsId: ['Makan sarapan di kafe', 'Berenang di laut', 'Langsung membeli oleh-oleh', 'Menyewa sepeda dan bersepeda di dekat laut'],
        answerIdx: 3,
        exp: 'Di paragraf ketiga dijelaskan "ホテルににもつを置いてから、自転車をかりて海のちかくを走りました".',
      },
    ],
  },

  // 15. medium
  {
    title: 'Mencari Kafe Baru Bersama Teman',
    titleJp: '友達とあたらしいきっさてんをさがします',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きのうの日曜日、わたしは友達のユキさんとあたらしいきっさてんへ行くことにしました。そのきっさてんは、ケーキがとてもおいしいと有名です。わたしたちは一時ごろちかてつに乗って、「花町駅」でおりました。駅の北口から出ましたが、あたりには高いたてものが多くて、すこし道にまよってしまいました。ユキさんも「地図とちがうみたいだね」と言いました。',
        id: 'Hari Minggu kemarin, saya dan teman saya Yuki memutuskan pergi ke kafe baru. Kafe itu terkenal karena kuenya sangat enak. Sekitar pukul satu kami naik subway dan turun di "Stasiun Hanamachi". Kami keluar dari pintu keluar utara stasiun, tetapi di sekitarnya banyak gedung tinggi sehingga kami sedikit tersesat. Yuki juga berkata, "Sepertinya berbeda dengan peta ya."',
      },
      {
        jp: '十分ぐらい歩いても見つかりませんでしたから、近くにあったこうばんで聞くことにしました。けいかんに店の名前を言うと、けいかんはすぐにわかりました。「あ、その店なら一つ前のこうさてんを左にまがったところですよ。大きい銀行のうしろのビルの二階にあります」と教えてくれました。わたしたちはさっき右にまがってしまったことに気づきました。',
        id: 'Karena berjalan sekitar sepuluh menit pun tidak ketemu, kami memutuskan bertanya di pos polisi yang ada di dekat situ. Saat menyebutkan nama toko kepada polisi, polisi itu langsung tahu. Beliau memberi tahu, "Oh, kalau toko itu di tempat belok kiri pada persimpangan sebelumnya. Lokasinya di lantai dua gedung di belakang bank besar." Kami pun menyadari bahwa tadi kami salah belok ke kanan.',
      },
      {
        jp: 'こうばんから五分ぐらいもどって、正しい道を行くと、すぐにそのビルが見つかりました。二階へ上がると、コーヒーのいいにおいがしました。わたしたちはまどのちかくのせきにすわって、いちごのケーキとこうちゃをちゅうもんしました。ケーキはあますぎなくて、ほんとうにおいしかったです。少し歩きましたが、とても楽しい日曜日になりました。',
        id: 'Setelah kembali sekitar lima menit dari pos polisi dan melewati jalan yang benar, gedung itu langsung ditemukan. Saat naik ke lantai dua, tercium aroma kopi yang harum. Kami duduk di kursi dekat jendela lalu memesan kue stroberi dan teh hitam. Kuenya tidak terlalu manis dan sungguh lezat. Meskipun sedikit banyak berjalan, hari Minggu itu menjadi sangat menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしたちはどうして道にまよいましたか。',
        questionId: 'Mengapa kami tersesat?',
        options: ['こうさてんで左ではなく右にまがったから', 'ちがう駅でおりたから', '地図を家にわすれたから', '南口から出たから'],
        optionsId: ['Karena di persimpangan belok kanan bukan belok kiri', 'Karena turun di stasiun yang salah', 'Karena lupa membawa peta dari rumah', 'Karena keluar dari pintu selatan'],
        answerIdx: 0,
        exp: 'Di paragraf kedua tertulis polisi menyuruh belok kiri di persimpangan sebelumnya dan mereka sadar tadi salah belok ke kanan ("さっき右にまがってしまったことに気づきました").',
      },
      {
        questionJp: 'あたらしいきっさてんはどこにありますか。',
        questionId: 'Di mana letak kafe baru itu?',
        options: ['こうばんのとなり', '駅の北口の前', '大きい銀行のうしろのビルの二階', '大きい銀行の中の一階'],
        optionsId: ['Di sebelah pos polisi', 'Di depan pintu keluar utara stasiun', 'Di lantai dua gedung di belakang bank besar', 'Di lantai satu di dalam bank besar'],
        answerIdx: 2,
        exp: 'Di paragraf kedua polisi menjelaskan "大きい銀行のうしろのビルの二階にあります" (ada di lantai dua gedung di belakang bank besar).',
      },
      {
        questionJp: 'わたしたちはきっさてんで何をちゅうもんしましたか。',
        questionId: 'Apa yang kami pesan di kafe?',
        options: ['カレーと水', 'パンとコーヒー', 'チョコレートケーキとジュース', 'いちごのケーキとこうちゃ'],
        optionsId: ['Kari dan air', 'Roti dan kopi', 'Kue cokelat dan jus', 'Kue stroberi dan teh hitam'],
        answerIdx: 3,
        exp: 'Di paragraf ketiga disebutkan "いちごのケーキとこうちゃをちゅうもんしました" (memesan kue stroberi dan teh hitam).',
      },
    ],
  },
];
