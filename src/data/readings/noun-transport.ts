import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_TRANSPORT: QuizReadingRaw[] = [
  {
    title: 'Perjalanan ke Kantor dengan Kereta dan Kereta Bawah Tanah',
    titleJp: '電車と地下鉄で会社へ行きます',
    paragraphs: [
      {
        jp: 'わたしは山田です。わたしの家は町の西にあります。毎日朝七時に家を出ます。家から駅まで十分ぐらい歩きます。駅の前には小さいパン屋があります。ときどきその店で朝ごはんのパンを買います。',
        id: 'Saya Yamada. Rumah saya berada di bagian barat kota. Setiap hari saya keluar rumah pukul tujuh pagi. Dari rumah ke stasiun saya berjalan kaki sekitar sepuluh menit. Di depan stasiun ada toko roti kecil. Kadang-kadang saya membeli roti untuk sarapan di toko itu.',
      },
      {
        jp: '駅で切符を買ってから、電車に乗ります。朝の電車は人がとても多いです。二十分ぐらい電車に乗って、中央駅で降ります。中央駅で地下鉄に乗り換えます。地下鉄は町の東のほうへ行きます。地下鉄に乗る時間は十五分ぐらいです。',
        id: 'Setelah membeli tiket di stasiun, saya naik kereta. Kereta di pagi hari sangat banyak orangnya. Saya naik kereta sekitar dua puluh menit lalu turun di Stasiun Chuo. Di Stasiun Chuo saya pindah ke kereta bawah tanah. Kereta bawah tanah itu pergi ke arah timur kota. Waktu naik kereta bawah tanah sekitar lima belas menit.',
      },
      {
        jp: '地下鉄の駅の東口から外へ出ます。駅のすぐ隣に大きい銀行があります。わたしの会社はその銀行の後ろにあります。会社は新しくてきれいなビルの中にあります。いつも八時二十分に会社に着きます。雨の日は少し時間がかかりますが、電車と地下鉄はとても便利です。',
        id: 'Saya keluar melalui pintu timur stasiun kereta bawah tanah. Tepat di sebelah stasiun ada bank besar. Kantor saya berada di belakang bank tersebut. Kantor saya berada di dalam gedung yang baru dan bersih. Biasanya saya tiba di kantor pukul delapan lewat dua puluh menit. Pada hari hujan memakan waktu sedikit lebih lama, tetapi kereta dan kereta bawah tanah sangat praktis.',
      },
    ],
    questions: [
      {
        questionJp: '山田さんは毎日何時に家を出ますか。',
        questionId: 'Pukul berapa Yamada keluar dari rumah setiap hari?',
        options: [
          '朝六時に家を出ます。',
          '朝七時に家を出ます。',
          '朝七時二十分に家を出ます。',
          '朝八時二十分に家を出ます。',
        ],
        optionsId: [
          'Keluar rumah pukul enam pagi.',
          'Keluar rumah pukul tujuh pagi.',
          'Keluar rumah pukul tujuh dua puluh pagi.',
          'Keluar rumah pukul delapan dua puluh pagi.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama disebutkan 「毎日朝七時に家を出ます。」 (Setiap hari saya keluar rumah pukul tujuh pagi). Pukul 8:20 adalah waktu tiba di kantor.',
      },
      {
        questionJp: '山田さんは中央駅で何をしますか。',
        questionId: 'Apa yang dilakukan Yamada di Stasiun Chuo?',
        options: [
          '小さいパン屋でパンを買います。',
          'タクシーに乗り換えます。',
          '地下鉄に乗り換えます。',
          '大きい銀行の中に入ります。',
        ],
        optionsId: [
          'Membeli roti di toko roti kecil.',
          'Pindah naik taksi.',
          'Pindah naik kereta bawah tanah.',
          'Masuk ke dalam bank besar.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua dijelaskan 「中央駅で地下鉄に乗り換えます。」 (Di Stasiun Chuo saya pindah ke kereta bawah tanah).',
      },
      {
        questionJp: '山田さんの会社はどこにありますか。',
        questionId: 'Di mana letak kantor Yamada?',
        options: [
          '駅の隣の大きい銀行の後ろにあります。',
          '町の西のパン屋の隣にあります。',
          '中央駅の前にあります。',
          '地下鉄の駅の西口の前にあります。',
        ],
        optionsId: [
          'Di belakang bank besar yang ada di sebelah stasiun.',
          'Di sebelah toko roti di barat kota.',
          'Di depan Stasiun Chuo.',
          'Di depan pintu barat stasiun kereta bawah tanah.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis 「駅のすぐ隣に大きい銀行があります。わたしの会社はその銀行の後ろにあります。」 (Tepat di sebelah stasiun ada bank besar. Kantor saya berada di belakang bank itu).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Naik Bus ke Rumah Nenek di Selatan Kota',
    titleJp: 'バスで南の町へ行きます',
    paragraphs: [
      {
        jp: '日曜日に、わたしは母といっしょに南の町へ行きました。南の町に祖母の家があります。まず、駅の前で三番のバスを待ちました。バスは九時十五分に来ました。日曜日の朝ですから、バスの中は人が少なかったです。わたしは窓の横のいすに座りました。',
        id: 'Pada hari Minggu, saya pergi ke kota di sebelah selatan bersama ibu. Di kota selatan itu ada rumah nenek saya. Pertama, kami menunggu bus nomor tiga di depan stasiun. Bus datang pukul sembilan lewat lima belas menit. Karena pagi hari Minggu, di dalam bus hanya ada sedikit orang. Saya duduk di kursi di samping jendela.',
      },
      {
        jp: 'バスは広い道をまっすぐ南へ走りました。十五分ぐらいして、大きい川の橋を渡りました。窓の外にきれいな川と白い鳥が見えました。橋を渡ってから、三つ目の交差点で左に曲がりました。その道の両側に小さい店がたくさんありました。',
        id: 'Bus melaju lurus ke arah selatan di jalan yang lebar. Sekitar lima belas menit kemudian, bus menyeberangi jembatan sungai yang besar. Di luar jendela terlihat sungai yang indah dan burung putih. Setelah menyeberangi jembatan, bus belok kiri di persimpangan ketiga. Di kedua sisi jalan itu ada banyak toko kecil.',
      },
      {
        jp: 'わたしたちは郵便局の前のバス停で降りました。バス停から祖母の家まで歩いて五分です。家へ行く前に、角の果物屋でりんごを買いました。祖母は家の外でわたしたちを待っていました。祖母の家でいっしょにおいしい昼ごはんを食べて、とても楽しかったです。',
        id: 'Kami turun di halte bus di depan kantor pos. Dari halte bus ke rumah nenek berjalan kaki lima menit. Sebelum pergi ke rumah, kami membeli apel di toko buah di sudut jalan. Nenek sedang menunggu kami di luar rumah. Kami makan siang yang enak bersama di rumah nenek dan sangat menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしと母は何番のバスに乗りましたか。',
        questionId: 'Bus nomor berapa yang dinaiki penulis dan ibunya?',
        options: [
          '一番のバスに乗りました。',
          '二番のバスに乗りました。',
          '三番のバスに乗りました。',
          '五番のバスに乗りました。',
        ],
        optionsId: [
          'Naik bus nomor satu.',
          'Naik bus nomor dua.',
          'Naik bus nomor tiga.',
          'Naik bus nomor lima.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama tertulis 「まず、駅の前で三番のバスを待ちました。」 (Pertama, kami menunggu bus nomor tiga di depan stasiun).',
      },
      {
        questionJp: 'バスは橋を渡ってから、どちらへ曲がりましたか。',
        questionId: 'Setelah menyeberangi jembatan, ke arah mana bus berbelok?',
        options: [
          '三つ目の交差点で左に曲がりました。',
          '三つ目の交差点で右に曲がりました。',
          '一つ目の交差点で左に曲がりました。',
          '曲がらないでまっすぐ行きました。',
        ],
        optionsId: [
          'Belok kiri di persimpangan ketiga.',
          'Belok kanan di persimpangan ketiga.',
          'Belok kiri di persimpangan pertama.',
          'Tidak berbelok dan jalan terus lurus.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua disebutkan 「橋を渡ってから、三つ目の交差点で左に曲がりました。」 (Setelah menyeberangi jembatan, bus belok kiri di persimpangan ketiga).',
      },
      {
        questionJp: 'わたしたちはどこでバスを降りましたか。',
        questionId: 'Di mana mereka turun dari bus?',
        options: [
          '駅の前で降りました。',
          '大きい川の橋の上で降りました。',
          '果物屋の横で降りました。',
          '郵便局の前のバス停で降りました。',
        ],
        optionsId: [
          'Turun di depan stasiun.',
          'Turun di atas jembatan sungai besar.',
          'Turun di samping toko buah.',
          'Turun di halte bus di depan kantor pos.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga dijelaskan 「わたしたちは郵便局の前のバス停で降りました。」 (Kami turun di halte bus di depan kantor pos).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Bertanya Jalan ke Toko Buku Baru',
    titleJp: '新しい本屋への道',
    paragraphs: [
      {
        jp: 'きのう、わたしは町の中心にある新しい本屋へ行きたかったです。でも、その本屋へ行く道がわかりませんでした。わたしは駅の北口を出て、すぐ近くにある交番へ行きました。交番の中にやさしい男の人がいました。「すみません、新しい本屋はどこですか。」と聞きました。',
        id: 'Kemarin saya ingin pergi ke toko buku baru yang ada di pusat kota. Namun, saya tidak tahu jalan menuju toko buku itu. Saya keluar dari pintu utara stasiun lalu pergi ke pos polisi yang ada di dekat situ. Di dalam pos polisi ada seorang pria yang ramah. Saya bertanya, "Permisi, di mana toko buku yang baru?"',
      },
      {
        jp: '交番の人は地図を見ながら、ていねいに道を教えてくれました。「まず、この大きい道をまっすぐ北へ歩いてください。」と言いました。「五分ぐらい歩くと、小さい橋がありますから、その橋を渡ってください。」と言いました。「それから、二つ目の交差点を右に曲がってください。」と言いました。「少し歩くと、左側に大きい銀行が見えますから、本屋はその銀行の隣です。」と言いました。',
        id: 'Petugas pos polisi memberi tahu jalan dengan sopan sambil melihat peta. Ia berkata, "Pertama, silakan jalan lurus ke utara di jalan besar ini." Ia berkata, "Kalau berjalan sekitar lima menit akan ada jembatan kecil, jadi silakan seberangi jembatan itu." Ia berkata, "Setelah itu, silakan belok kanan di persimpangan kedua." Ia berkata, "Kalau berjalan sedikit akan terlihat bank besar di sebelah kiri, dan toko buku itu ada di sebelah bank tersebut."',
      },
      {
        jp: 'わたしは「ありがとうございます。」と言って、交番を出ました。地図のとおりにまっすぐ歩いて、小さい橋を渡りました。二つ目の交差点を右に曲がると、すぐ大きい銀行が見えました。銀行の隣に明るくて広い本屋がありました。その本屋の中で、日本語のじしょと日本の地図を買いました。道がわかりやすくて、十五分ぐらいで着きました。',
        id: 'Saya mengucapkan "Terima kasih" lalu keluar dari pos polisi. Sesuai peta, saya berjalan lurus dan menyeberangi jembatan kecil. Begitu belok kanan di persimpangan kedua, bank besar langsung terlihat. Di sebelah bank ada toko buku yang terang dan luas. Di dalam toko buku itu, saya membeli kamus bahasa Jepang dan peta Jepang. Jalannya mudah dipahami sehingga saya tiba dalam waktu sekitar lima belas menit.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはだれに本屋への道を聞きましたか。',
        questionId: 'Kepada siapa penulis bertanya jalan menuju toko buku?',
        options: [
          '駅の北口の近くの交番の人です。',
          '大きい銀行の中にいた人です。',
          '駅の南口にいた友だちです。',
          '小さい橋の上を歩いていた人です。',
        ],
        optionsId: [
          'Petugas pos polisi dekat pintu utara stasiun.',
          'Orang yang ada di dalam bank besar.',
          'Teman yang ada di pintu selatan stasiun.',
          'Orang yang sedang berjalan di atas jembatan kecil.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama dijelaskan bahwa penulis keluar dari pintu utara stasiun (駅の北口), pergi ke pos polisi terdekat (すぐ近くにある交番), dan bertanya kepada petugas di dalamnya.',
      },
      {
        questionJp: '新しい本屋はどこにありますか。',
        questionId: 'Di mana letak toko buku yang baru?',
        options: [
          '小さい橋の手前の右側にあります。',
          '二つ目の交差点の角の右側にあります。',
          '駅の北口のすぐ隣にあります。',
          '左側にある大きい銀行の隣にあります。',
        ],
        optionsId: [
          'Di sebelah kanan sebelum jembatan kecil.',
          'Di sudut kanan persimpangan kedua.',
          'Tepat di sebelah pintu utara stasiun.',
          'Di sebelah bank besar yang berada di sisi kiri.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua dan ketiga tertulis bahwa setelah belok kanan di persimpangan kedua, terlihat bank besar di sisi kiri dan toko buku ada di sebelah bank itu (左側に大きい銀行が見えますから、本屋はその銀行の隣です).',
      },
      {
        questionJp: 'わたしは本屋で何を買いましたか。',
        questionId: 'Apa yang dibeli penulis di toko buku?',
        options: [
          '日本語の新聞と雑誌を買いました。',
          '日本語のじしょと日本の地図を買いました。',
          '英語の本とノートを買いました。',
          '日本の地図だけを買いました。',
        ],
        optionsId: [
          'Membeli koran bahasa Jepang dan majalah.',
          'Membeli kamus bahasa Jepang dan peta Jepang.',
          'Membeli buku bahasa Inggris dan buku catatan.',
          'Hanya membeli peta Jepang.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga disebutkan 「その本屋の中で、日本語のじしょと日本の地図を買いました。」 (Di dalam toko buku itu saya membeli kamus bahasa Jepang dan peta Jepang).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Pergi ke Bandara dengan Taksi dan Pesawat',
    titleJp: 'タクシーと飛行機で旅行します',
    paragraphs: [
      {
        jp: '夏休みに、わたしは家族といっしょに北の町へ旅行しました。わたしたちは朝早く起きて、大きい荷物を二つ準備しました。荷物がとても重かったですから、バスや電車には乗りませんでした。父が電話でタクシーを呼びました。タクシーは六時半に家の前に来ました。家から空港までタクシーで四十分ぐらいかかりました。',
        id: 'Pada liburan musim panas, saya berwisata ke kota di utara bersama keluarga. Kami bangun pagi-pagi dan menyiapkan dua koper besar. Karena barang bawaan sangat berat, kami tidak naik bus ataupun kereta. Ayah menelepon untuk memanggil taksi. Taksi datang di depan rumah pukul enam setengah. Dari rumah ke bandara memakan waktu sekitar empat puluh menit dengan taksi.',
      },
      {
        jp: '空港の中はとても広くて、明るかったです。わたしたちは二階へ上がって、飛行機の切符を見せました。荷物をあずけてから、空港の中のきっさてんでコーヒーとジュースを飲みました。大きい窓の外に、白い飛行機がたくさん見えました。妹は初めて飛行機を見ましたから、とてもうれしそうでした。',
        id: 'Bagian dalam bandara sangat luas dan terang. Kami naik ke lantai dua dan menunjukkan tiket pesawat. Setelah menitipkan bagasi, kami minum kopi dan jus di kedai kopi di dalam bandara. Di luar jendela yang besar terlihat banyak pesawat berwarna putih. Karena adik perempuan saya baru pertama kali melihat pesawat, ia tampak sangat senang.',
      },
      {
        jp: '九時にわたしたちの飛行機が飛びました。飛行機の上から見ると、家も車もとても小さく見えました。わたしは雲の上の青い空を見て、写真を何枚も撮りました。一時間半ぐらいで北の空港に着きました。空港の外へ出ると、風がすずしくてとても気持ちよかったです。',
        id: 'Pukul sembilan pesawat kami terbang. Jika dilihat dari atas pesawat, rumah maupun mobil terlihat sangat kecil. Saya melihat langit biru di atas awan dan mengambil beberapa lembar foto. Dalam waktu sekitar satu setengah jam kami tiba di bandara utara. Ketika keluar dari bandara, anginnya sejuk dan terasa sangat nyaman.',
      },
    ],
    questions: [
      {
        questionJp: '家族はどうしてタクシーで空港へ行きましたか。',
        questionId: 'Mengapa keluarga itu pergi ke bandara naik taksi?',
        options: [
          '空港が家のすぐ隣にあるからです。',
          '朝はバスと電車が動いていないからです。',
          '雨が強く降っていたからです。',
          '大きい荷物が二つあって、とても重かったからです。',
        ],
        optionsId: [
          'Karena bandara berada tepat di sebelah rumah.',
          'Karena pagi hari bus dan kereta tidak beroperasi.',
          'Karena hujan turun dengan deras.',
          'Karena ada dua barang bawaan besar dan sangat berat.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf pertama tertulis 「大きい荷物を二つ準備しました。荷物がとても重かったですから、バスや電車には乗りませんでした。」 (Kami menyiapkan dua barang besar. Karena sangat berat, kami tidak naik bus atau kereta).',
      },
      {
        questionJp: '空港の中で荷物をあずけてから、家族は何をしましたか。',
        questionId: 'Setelah menitipkan barang di dalam bandara, apa yang dilakukan keluarga tersebut?',
        options: [
          '一階で飛行機の切符を買いました。',
          'きっさてんでコーヒーとジュースを飲みました。',
          '空港の外で写真を撮りました。',
          'すぐに九時の飛行機に乗りました。',
        ],
        optionsId: [
          'Membeli tiket pesawat di lantai satu.',
          'Minum kopi dan jus di kedai kopi.',
          'Mengambil foto di luar bandara.',
          'Langsung naik pesawat pukul sembilan.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua dijelaskan 「荷物をあずけてから、空港の中のきっさてんでコーヒーとジュースを飲みました。」 (Setelah menitipkan bagasi, kami minum kopi dan jus di kedai kopi di dalam bandara).',
      },
      {
        questionJp: '飛行機でどのくらい時間がかかりましたか。',
        questionId: 'Berapa lama waktu yang ditempuh dengan pesawat?',
        options: [
          '四十分ぐらいかかりました。',
          '一時間ぐらいかかりました。',
          '一時間半ぐらいかかりました。',
          '二時間ぐらいかかりました。',
        ],
        optionsId: [
          'Memakan waktu sekitar empat puluh menit.',
          'Memakan waktu sekitar satu jam.',
          'Memakan waktu sekitar satu setengah jam.',
          'Memakan waktu sekitar dua jam.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga disebutkan 「一時間半ぐらいで北の空港に着きました。」 (Dalam sekitar satu setengah jam kami tiba di bandara utara). Empat puluh menit adalah waktu naik taksi ke bandara.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Bersepeda di Sepanjang Sungai',
    titleJp: '自転車で川の横を走ります',
    paragraphs: [
      {
        jp: 'わたしは毎週土曜日の朝、自転車に乗るのが好きです。わたしの自転車は青くて、とても軽いです。いつも八時ごろに家の前から出発します。まず、家の近くの細い道を東へまっすぐ走ります。十分ぐらい走ると、大きい川の横に出ます。',
        id: 'Setiap Sabtu pagi saya suka naik sepeda. Sepeda saya berwarna biru dan sangat ringan. Biasanya saya berangkat dari depan rumah sekitar pukul delapan. Pertama, saya melaju lurus ke timur melewati jalan sempit dekat rumah. Setelah bersepeda sekitar sepuluh menit, saya sampai di samping sungai yang besar.',
      },
      {
        jp: '川の横の道は車が入ることができません。ですから、自転車で走るのにとても安全です。わたしは川を見ながら、ゆっくり北へ進みます。途中に長い白い橋があります。その橋を渡って西へ少し行くと、広い公園があります。',
        id: 'Jalan di samping sungai tidak bisa dimasuki mobil. Oleh karena itu, sangat aman untuk bersepeda. Sambil melihat sungai, saya melaju pelan ke arah utara. Di tengah jalan ada jembatan putih yang panjang. Setelah menyeberangi jembatan itu dan pergi sedikit ke barat, ada taman yang luas.',
      },
      {
        jp: '公園の入り口の横に自転車を止めます。そして、公園の中を少し歩きます。いつも大きい木の下のベンチに座って、休みます。かばんの中から冷たいお茶とサンドイッチを出して食べます。十一時ごろにまた自転車に乗って、家へ帰ります。外の空気を吸いながら運動すると、とても元気になります。',
        id: 'Saya memarkir sepeda di samping pintu masuk taman. Lalu saya berjalan sebentar di dalam taman. Biasanya saya duduk beristirahat di bangku di bawah pohon besar. Saya mengeluarkan teh dingin dan roti lapis dari dalam tas lalu memakannya. Sekitar pukul sebelas saya naik sepeda lagi untuk pulang ke rumah. Berolahraga sambil menghirup udara luar membuat tubuh terasa sangat bugar.',
      },
    ],
    questions: [
      {
        questionJp: '川の横の道はどうして安全ですか。',
        questionId: 'Mengapa jalan di samping sungai aman?',
        options: [
          '道がとても広いからです。',
          '車が入ることができないからです。',
          '交番が道の隣にあるからです。',
          '歩く人がぜんぜんいないからです。',
        ],
        optionsId: [
          'Karena jalannya sangat lebar.',
          'Karena mobil tidak bisa masuk.',
          'Karena ada pos polisi di sebelah jalan.',
          'Karena sama sekali tidak ada pejalan kaki.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua dijelaskan 「川の横の道は車が入ることができません。ですから、自転車で走るのにとても安全です。」 (Jalan di samping sungai tidak bisa dimasuki mobil, karena itu sangat aman untuk bersepeda).',
      },
      {
        questionJp: 'わたしは公園でいつもどこに座って休みますか。',
        questionId: 'Di mana penulis biasanya duduk beristirahat di taman?',
        options: [
          '長い白い橋の上です。',
          '自転車の横です。',
          '公園の入り口の前です。',
          '大きい木の下のベンチです。',
        ],
        optionsId: [
          'Di atas jembatan putih yang panjang.',
          'Di samping sepeda.',
          'Di depan pintu masuk taman.',
          'Di bangku di bawah pohon besar.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga tertulis 「いつも大きい木の下のベンチに座って、休みます。」 (Biasanya saya duduk beristirahat di bangku di bawah pohon besar).',
      },
      {
        questionJp: 'わたしは何時ごろに公園から家へ帰りますか。',
        questionId: 'Sekitar pukul berapa penulis pulang ke rumah dari taman?',
        options: [
          '十一時ごろに家へ帰ります。',
          '八時ごろに家へ帰ります。',
          '九時ごろに家へ帰ります。',
          '十二時ごろに家へ帰ります。',
        ],
        optionsId: [
          'Pulang ke rumah sekitar pukul sebelas.',
          'Pulang ke rumah sekitar pukul delapan.',
          'Pulang ke rumah sekitar pukul sembilan.',
          'Pulang ke rumah sekitar pukul dua belas.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga disebutkan 「十一時ごろにまた自転車に乗って、家へ帰ります。」 (Sekitar pukul sebelas saya naik sepeda lagi untuk pulang ke rumah). Pukul delapan adalah waktu berangkat.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Perjalanan Keluarga dengan Mobil ke Gunung',
    titleJp: '車で山へ行きます',
    paragraphs: [
      {
        jp: '先週の休みに、田中さんの家族は車で山へ行きました。天気がとてもよくて、空に雲が少ししかありませんでした。父が車を運転しました。母は父の横の前のせきに座りました。わたしと弟は後ろのせきに座りました。朝八時に出て、北の山のほうへ向かいました。',
        id: 'Pada hari libur minggu lalu, keluarga Tanaka pergi ke gunung dengan mobil. Cuacanya sangat cerah dan hanya ada sedikit awan di langit. Ayah yang menyetir mobil. Ibu duduk di kursi depan di samping ayah. Saya dan adik laki-laki duduk di kursi belakang. Kami berangkat pukul delapan pagi menuju gunung di sebelah utara.',
      },
      {
        jp: '一時間ぐらい走ってから、大きい交差点で右に曲がりました。そこから山の道になりました。道は少し細くて、右や左にたくさん曲がっていました。途中に赤い橋がありましたから、父は車をゆっくり走らせました。車の窓から、橋の下のきれいな川が見えました。',
        id: 'Setelah melaju sekitar satu jam, kami belok kanan di persimpangan besar. Dari situ mulailah jalan pegunungan. Jalannya agak sempit dan banyak berbelok ke kanan dan ke kiri. Karena di tengah jalan ada jembatan merah, ayah menjalankan mobil pelan-pelan. Dari jendela mobil terlihat sungai yang indah di bawah jembatan.',
      },
      {
        jp: '午前十時ごろに山の上の駐車場に着きました。車を止めてから、すぐ近くのレストランに入りました。レストランの二階の窓のそばで、温かいそばを食べました。窓の外には小さい町と大きい湖が見えました。午後は山の公園で散歩して、夕方の五時に家へ帰りました。',
        id: 'Sekitar pukul sepuluh pagi kami tiba di tempat parkir di atas gunung. Setelah memarkir mobil, kami masuk ke restoran yang ada di dekat situ. Di dekat jendela lantai dua restoran, kami makan soba hangat. Di luar jendela terlihat kota kecil dan danau yang besar. Pada sore hari kami berjalan-jalan di taman gunung, lalu pulang ke rumah pukul lima sore.',
      },
    ],
    questions: [
      {
        questionJp: '車の中で、母はどこに座りましたか。',
        questionId: 'Di dalam mobil, di mana ibu duduk?',
        options: [
          '後ろのせきの右側に座りました。',
          '弟の隣の後ろのせきに座りました。',
          '父の横の前のせきに座りました。',
          '母が自分で車を運転しました。',
        ],
        optionsId: [
          'Duduk di sisi kanan kursi belakang.',
          'Duduk di kursi belakang di sebelah adik laki-laki.',
          'Duduk di kursi depan di samping ayah.',
          'Ibu menyetir mobil sendiri.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama dinyatakan 「父が車を運転しました。母は父の横の前のせきに座りました。」 (Ayah menyetir mobil. Ibu duduk di kursi depan di samping ayah).',
      },
      {
        questionJp: '赤い橋の下に何が見えましたか。',
        questionId: 'Apa yang terlihat di bawah jembatan merah?',
        options: [
          '大きい駐車場が見えました。',
          'きれいな川が見えました。',
          '小さい町と湖が見えました。',
          '温かいレストランが見えました。',
        ],
        optionsId: [
          'Terlihat tempat parkir besar.',
          'Terlihat sungai yang indah.',
          'Terlihat kota kecil dan danau.',
          'Terlihat restoran yang hangat.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua disebutkan 「車の窓から、橋の下のきれいな川が見えました。」 (Dari jendela mobil terlihat sungai yang indah di bawah jembatan). Kota kecil dan danau terlihat dari jendela restoran.',
      },
      {
        questionJp: '田中さんの家族は何時ごろに山の上の駐車場に着きましたか。',
        questionId: 'Sekitar pukul berapa keluarga Tanaka tiba di tempat parkir atas gunung?',
        options: [
          '朝八時ごろに着きました。',
          '朝九時ごろに着きました。',
          '夕方五時ごろに着きました。',
          '午前十時ごろに着きました。',
        ],
        optionsId: [
          'Tiba sekitar pukul delapan pagi.',
          'Tiba sekitar pukul sembilan pagi.',
          'Tiba sekitar pukul lima sore.',
          'Tiba sekitar pukul sepuluh pagi.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga tertulis 「午前十時ごろに山の上の駐車場に着きました。」 (Sekitar pukul sepuluh pagi kami tiba di tempat parkir di atas gunung).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Membeli Tiket di Stasiun Besar untuk Pertama Kali',
    titleJp: '大きい駅で切符を買います',
    paragraphs: [
      {
        jp: 'わたしはマリアです。インドネシアから日本へ来ました。きのう、初めて東京の大きい駅へ行きました。駅で日本の友だちのさくらさんと会うやくそくがありました。駅の中はとても広くて、人がたくさん歩いていました。入口の右側に切符を買うきかいが十台ぐらい並んでいました。',
        id: 'Saya Maria. Saya datang ke Jepang dari Indonesia. Kemarin saya pergi ke stasiun besar di Tokyo untuk pertama kalinya. Saya ada janji bertemu dengan teman Jepang saya, Sakura, di stasiun. Di dalam stasiun sangat luas dan ada banyak orang berjalan. Di sebelah kanan pintu masuk berjajar sekitar sepuluh mesin penjual tiket.',
      },
      {
        jp: 'わたしはきかいの前で少し困りました。どのボタンを押したらいいかわかりませんでした。そこへ駅の人が来て、「どちらへ行きますか。」とやさしく聞きました。わたしは「渋谷駅へ行きたいです。」と答えました。駅の人が教えてくれて、二百円の切符を無事に買うことができました。',
        id: 'Saya sedikit bingung di depan mesin. Saya tidak tahu tombol mana yang harus ditekan. Lalu petugas stasiun datang dan bertanya dengan ramah, "Anda mau pergi ke mana?" Saya menjawab, "Saya ingin pergi ke Stasiun Shibuya." Petugas stasiun memberi tahu caranya, sehingga saya berhasil membeli tiket seharga dua ratus yen dengan lancar.',
      },
      {
        jp: '切符を買ってから、かいだんを下へ降りて地下鉄のホームへ行きました。地下鉄に乗って、三つ目の駅で降りました。それから、西口を出て外へ出ました。西口のすぐ左にきれいな花屋がありました。さくらさんはその花屋の前で笑顔で待っていました。いっしょにカフェへ行って、楽しい一日を過ごしました。',
        id: 'Setelah membeli tiket, saya menuruni tangga ke bawah menuju peron kereta bawah tanah. Saya naik kereta bawah tanah lalu turun di stasiun ketiga. Setelah itu, saya keluar ke luar melalui pintu barat. Tepat di sebelah kiri pintu barat ada toko bunga yang cantik. Sakura sedang menunggu sambil tersenyum di depan toko bunga itu. Kami pergi ke kafe bersama dan menghabiskan hari yang menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: '切符を買うきかいはどこにありましたか。',
        questionId: 'Di mana letak mesin penjual tiket?',
        options: [
          '入口の右側にありました。',
          '入口の左側にありました。',
          '地下鉄のホームの下にありました。',
          '西口の花屋の前にありました。',
        ],
        optionsId: [
          'Ada di sebelah kanan pintu masuk.',
          'Ada di sebelah kiri pintu masuk.',
          'Ada di bawah peron kereta bawah tanah.',
          'Ada di depan toko bunga pintu barat.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama tertulis 「入口の右側に切符を買うきかいが十台ぐらい並んでいました。」 (Di sebelah kanan pintu masuk berjajar sekitar sepuluh mesin penjual tiket).',
      },
      {
        questionJp: 'マリアさんはいくらの切符を買いましたか。',
        questionId: 'Tiket seharga berapa yang dibeli Maria?',
        options: [
          '百円の切符を買いました。',
          '百五十円の切符を買いました。',
          '二百円の切符を買いました。',
          '三百円の切符を買いました。',
        ],
        optionsId: [
          'Membeli tiket seratus yen.',
          'Membeli tiket seratus lima puluh yen.',
          'Membeli tiket dua ratus yen.',
          'Membeli tiket tiga ratus yen.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua disebutkan 「二百円の切符を無事に買うことができました。」 (Saya berhasil membeli tiket seharga dua ratus yen dengan lancar).',
      },
      {
        questionJp: 'さくらさんはどこでマリアさんを待っていましたか。',
        questionId: 'Di mana Sakura menunggu Maria?',
        options: [
          '駅の入口の右側で待っていました。',
          '西口のすぐ左の花屋の前で待っていました。',
          '東口のかいだんの下で待っていました。',
          '地下鉄のホームの中で待っていました。',
        ],
        optionsId: [
          'Menunggu di sebelah kanan pintu masuk stasiun.',
          'Menunggu di depan toko bunga tepat di sebelah kiri pintu barat.',
          'Menunggu di bawah tangga pintu timur.',
          'Menunggu di dalam peron kereta bawah tanah.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga dijelaskan 「西口のすぐ左にきれいな花屋がありました。さくらさんはその花屋の前で笑顔で待っていました。」 (Tepat di sebelah kiri pintu barat ada toko bunga yang cantik. Sakura menunggu sambil tersenyum di depan toko bunga itu).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Mencari Kunci Sepeda di Dalam Rumah',
    titleJp: '自転車のかぎをさがします',
    paragraphs: [
      {
        jp: '日曜日の午後、はるかさんは自転車でスーパーへ行くつもりでした。でも、出かけようとしたとき、自転車のかぎがありませんでした。はるかさんは自分の部屋の中をさがしました。まず、机の上を見ましたが、本とノートしかありませんでした。次に、いすの下とベッドの後ろも見ましたが、かぎはありませんでした。',
        id: 'Pada hari Minggu siang, Haruka berencana pergi ke supermarket naik sepeda. Namun, ketika hendak berangkat, kunci sepedanya tidak ada. Haruka mencarinya di dalam kamarnya sendiri. Pertama, ia melihat di atas meja, tetapi hanya ada buku dan buku catatan. Berikutnya, ia juga melihat di bawah kursi dan di belakang tempat tidur, tetapi kuncinya tidak ada.',
      },
      {
        jp: 'はるかさんは少し心配になりました。きのう使った黒いかばんの中もよく見ました。かばんの中にはさいふとハンカチと小さいかさが入っていました。でも、自転車のかぎはどこにもありませんでした。本棚の隣にある小さい箱の上もさがしましたが、見つかりませんでした。',
        id: 'Haruka menjadi sedikit khawatir. Ia juga memeriksa dengan teliti bagian dalam tas hitam yang dipakainya kemarin. Di dalam tas ada dompet, sapu tangan, dan payung kecil. Namun, kunci sepeda tidak ada di mana pun. Ia juga mencari di atas kotak kecil di sebelah rak buku, tetapi tidak ditemukan.',
      },
      {
        jp: 'そこへ弟のけんたさんが来て、「お姉さん、何をさがしていますか。」と聞きました。はるかさんは「自転車のかぎがないんです。」と答えました。けんたさんは「玄関の外にある自転車についていませんか。」と言いました。二人で玄関の前を見に行くと、ドアの横のかさたての隣に小さいかごがありました。自転車のかぎはそのかごの中に入っていました。はるかさんは「見つかりました。よかったです！」と言って、安心してスーパーへ出かけました。',
        id: 'Lalu adik laki-lakinya, Kenta, datang dan bertanya, "Kakak, sedang mencari apa?" Haruka menjawab, "Kunci sepedaku tidak ada." Kenta berkata, "Bukankah menempel di sepeda di luar pintu masuk?" Ketika mereka berdua pergi melihat ke depan pintu masuk, ada keranjang kecil di sebelah tempat payung di samping pintu. Kunci sepeda ada di dalam keranjang itu. Haruka berkata, "Ketemu, syukurlah!" lalu berangkat ke supermarket dengan lega.',
      },
    ],
    questions: [
      {
        questionJp: 'はるかさんは机の上で何を見ましたか。',
        questionId: 'Apa yang dilihat Haruka di atas meja?',
        options: [
          'さいふとハンカチがありました。',
          '小さい箱とかさがありました。',
          '自転車のかぎとノートがありました。',
          '本とノートしかありませんでした。',
        ],
        optionsId: [
          'Ada dompet dan sapu tangan.',
          'Ada kotak kecil dan payung.',
          'Ada kunci sepeda dan buku catatan.',
          'Hanya ada buku dan buku catatan.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf pertama tertulis 「まず、机の上を見ましたが、本とノートしかありませんでした。」 (Pertama, ia melihat di atas meja, tetapi hanya ada buku dan buku catatan).',
      },
      {
        questionJp: '黒いかばんの中に入っていなかったものはどれですか。',
        questionId: 'Manakah benda yang TIDAK ada di dalam tas hitam?',
        options: [
          '自転車のかぎです。',
          'さいふです。',
          'ハンカチです。',
          '小さいかさです。',
        ],
        optionsId: [
          'Kunci sepeda.',
          'Dompet.',
          'Sapu tangan.',
          'Payung kecil.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua dijelaskan bahwa di dalam tas hitam ada dompet, sapu tangan, dan payung kecil (さいふとハンカチと小さいかさ), tetapi kunci sepeda tidak ada di mana pun.',
      },
      {
        questionJp: '自転車のかぎはさいごにどこで見つかりましたか。',
        questionId: 'Pada akhirnya di mana kunci sepeda ditemukan?',
        options: [
          'ベッドの後ろで見つかりました。',
          '玄関の外の自転車についていました。',
          '玄関の前の小さいかごの中にありました。',
          '本棚の隣の箱の上で見つかりました。',
        ],
        optionsId: [
          'Ditemukan di belakang tempat tidur.',
          'Menempel di sepeda di luar pintu masuk.',
          'Ada di dalam keranjang kecil di depan pintu masuk.',
          'Ditemukan di atas kotak di sebelah rak buku.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga disebutkan 「玄関の前を見に行くと、ドアの横のかさたての隣に小さいかごがありました。自転車のかぎはそのかごの中に入っていました。」 (Di depan pintu masuk ada keranjang kecil di sebelah tempat payung, dan kunci sepeda ada di dalam keranjang itu).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Wisata Sehari di Kyoto dengan Kereta dan Bus',
    titleJp: '電車とバスで京都へ行きます',
    paragraphs: [
      {
        jp: 'きのう、アリさんは友だちのたかしさんと京都へ日帰り旅行をしました。二人は朝七時の電車に乗って、大阪から京都へ行きました。電車はとても速くて、三十分ぐらいで京都駅に着きました。京都駅の前には大きいバス乗り場があります。二人はそこで一日じゅう使えるバスの切符を買いました。',
        id: 'Kemarin Ali berwisata pulang-pergi satu hari ke Kyoto bersama temannya, Takashi. Mereka berdua naik kereta pukul tujuh pagi untuk pergi dari Osaka ke Kyoto. Keretanya sangat cepat dan tiba di Stasiun Kyoto dalam waktu sekitar tiga puluh menit. Di depan Stasiun Kyoto ada terminal bus yang besar. Di sana mereka berdua membeli tiket bus yang bisa dipakai sepanjang hari.',
      },
      {
        jp: 'まず、東のほうへ行くバスに乗りました。バスを降りてから、静かな道をまっすぐ十分ぐらい歩きました。途中に古い木の橋があって、その下をきれいな水が流れていました。橋を渡って、すぐ左に曲がると、有名な古いお寺がありました。お寺の前で二人はたくさん写真を撮りました。',
        id: 'Pertama, mereka naik bus yang pergi ke arah timur. Setelah turun dari bus, mereka berjalan lurus di jalan yang tenang sekitar sepuluh menit. Di tengah jalan ada jembatan kayu tua, dan di bawahnya mengalir air yang jernih. Setelah menyeberangi jembatan lalu langsung belok kiri, ada kuil tua yang terkenal. Di depan kuil itu mereka berdua mengambil banyak foto.',
      },
      {
        jp: '昼ごはんを食べてから、今度はバスで南のお寺へ行きました。南のお寺の隣に、有名なまっちゃの店がありました。二人は店の中に入って、冷たいまっちゃのアイスクリームを食べました。とてもおいしくて、少しつかれた体が元気になりました。夕方六時にまた電車に乗って、大阪へ帰りました。バスの切符がとても安くて便利でしたから、また京都へ行きたいです。',
        id: 'Setelah makan siang, kali ini mereka naik bus ke kuil di selatan. Di sebelah kuil selatan itu ada toko matcha yang terkenal. Mereka berdua masuk ke dalam toko lalu makan es krim matcha dingin. Rasanya sangat enak sehingga badan yang sedikit lelah menjadi segar kembali. Pukul enam sore mereka naik kereta lagi dan pulang ke Osaka. Karena tiket busnya sangat murah dan praktis, mereka ingin pergi ke Kyoto lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'アリさんたちは京都駅の前で何を買いましたか。',
        questionId: 'Apa yang dibeli Ali dan Takashi di depan Stasiun Kyoto?',
        options: [
          '大阪へ帰る電車の切符を買いました。',
          '一日じゅう使えるバスの切符を買いました。',
          '冷たいまっちゃのアイスクリームを買いました。',
          '京都の古い地図を買いました。',
        ],
        optionsId: [
          'Membeli tiket kereta untuk pulang ke Osaka.',
          'Membeli tiket bus yang bisa dipakai seharian.',
          'Membeli es krim matcha dingin.',
          'Membeli peta tua Kyoto.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「京都駅の前には大きいバス乗り場があります。二人はそこで一日じゅう使えるバスの切符を買いました。」 (Di depan Stasiun Kyoto ada terminal bus besar, dan di sana mereka membeli tiket bus yang bisa dipakai sepanjang hari).',
      },
      {
        questionJp: '最初のお寺へ行くとき、古い木の橋を渡ってからどうしましたか。',
        questionId: 'Saat pergi ke kuil pertama, apa yang mereka lakukan setelah menyeberangi jembatan kayu tua?',
        options: [
          'すぐ左に曲がりました。',
          'すぐ右に曲がりました。',
          'まっすぐ十分歩きました。',
          'そこでまたバスに乗りました。',
        ],
        optionsId: [
          'Langsung belok kiri.',
          'Langsung belok kanan.',
          'Berjalan lurus selama sepuluh menit.',
          'Naik bus lagi di sana.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua disebutkan 「橋を渡って、すぐ左に曲がると、有名な古いお寺がありました。」 (Setelah menyeberangi jembatan lalu langsung belok kiri, terdapat kuil tua yang terkenal).',
      },
      {
        questionJp: '二人は昼ごはんのあとでどこへ行きましたか。',
        questionId: 'Ke mana mereka berdua pergi setelah makan siang?',
        options: [
          '北の公園へ行きました。',
          '西の駅へ行きました。',
          'すぐ電車で大阪へ帰りました。',
          'バスで南のお寺へ行きました。',
        ],
        optionsId: [
          'Pergi ke taman di utara.',
          'Pergi ke stasiun di barat.',
          'Langsung pulang ke Osaka naik kereta.',
          'Pergi ke kuil di selatan naik bus.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga dijelaskan 「昼ごはんを食べてから、今度はバスで南のお寺へ行きました。」 (Setelah makan siang, kali ini mereka pergi ke kuil di selatan naik bus).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Naik Taksi ke Rumah Sakit di Malam Hujan',
    titleJp: '雨の夜にタクシーで病院へ行きます',
    paragraphs: [
      {
        jp: 'きのうの夜、外は強い雨が降っていました。鈴木さんは夕方から頭が痛くて、少し熱がありました。病院は駅の近くにありますが、雨の中を歩くことはできませんでした。自転車に乗るのもあぶないと思いました。ですから、鈴木さんはアパートの前までタクシーを呼びました。',
        id: 'Tadi malam, di luar turun hujan deras. Sejak sore kepala Suzuki sakit dan ia sedikit demam. Rumah sakit berada di dekat stasiun, tetapi ia tidak sanggup berjalan kaki di tengah hujan. Ia juga berpikir naik sepeda itu berbahaya. Oleh karena itu, Suzuki memanggil taksi sampai ke depan apartemennya.',
      },
      {
        jp: '十分ぐらいで白いタクシーがアパートの前に来ました。タクシーの中はとても温かくて、静かでした。運転手さんは「駅前の病院ですね。わかりました。」と言いました。車は雨の道をゆっくりまっすぐ走りました。そして、大きい交差点を左に曲がって、すぐ病院の前に止まりました。',
        id: 'Sekitar sepuluh menit kemudian taksi berwarna putih datang di depan apartemen. Bagian dalam taksi sangat hangat dan tenang. Sopir berkata, "Rumah sakit di depan stasiun, ya. Baik, saya mengerti." Mobil itu melaju pelan dan lurus di jalan yang basah hujan. Kemudian, mobil belok kiri di persimpangan besar dan langsung berhenti di depan rumah sakit.',
      },
      {
        jp: '病院は大きい薬局の隣にあります。鈴木さんはお医者さんにみてもらって、かぜの薬をもらいました。薬局で薬を受け取ってから、またタクシーに乗って帰りました。アパートに帰るころには、雨はもう小さくなっていました。鈴木さんは温かいお茶を飲んで、薬を飲んで、早く寝ました。けさ起きたら、熱が下がってとても元気になりました。',
        id: 'Rumah sakit itu berada di sebelah apotek besar. Suzuki diperiksa oleh dokter lalu mendapat resep obat flu. Setelah mengambil obat di apotek, ia naik taksi lagi untuk pulang. Saat tiba kembali di apartemen, hujannya sudah mulai reda. Suzuki minum teh hangat, minum obat, lalu tidur lebih awal. Ketika bangun pagi ini, demamnya sudah turun dan ia merasa sangat sehat.',
      },
    ],
    questions: [
      {
        questionJp: '鈴木さんはどうしてタクシーで病院へ行きましたか。',
        questionId: 'Mengapa Suzuki pergi ke rumah sakit naik taksi?',
        options: [
          '病院が町のとても遠い所にあるからです。',
          '鈴木さんは自転車を持っていないからです。',
          '強い雨が降っていて、熱もあって歩けなかったからです。',
          'バス停がアパートの近くにないからです。',
        ],
        optionsId: [
          'Karena rumah sakit berada di tempat yang sangat jauh di kota.',
          'Karena Suzuki tidak memiliki sepeda.',
          'Karena hujan turun deras dan ia juga demam sehingga tidak bisa berjalan kaki.',
          'Karena tidak ada halte bus di dekat apartemen.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama dijelaskan bahwa hujan turun deras (強い雨が降っていました), Suzuki sakit kepala dan demam sehingga tidak bisa berjalan di tengah hujan (雨の中を歩くことはできませんでした), dan naik sepeda juga berbahaya.',
      },
      {
        questionJp: 'タクシーは大きい交差点でどうしましたか。',
        questionId: 'Apa yang dilakukan taksi di persimpangan besar?',
        options: [
          '右に曲がりました。',
          'そのまままっすぐ走りました。',
          '交差点の前で止まりました。',
          '左に曲がって、すぐ病院の前に止まりました。',
        ],
        optionsId: [
          'Belok kanan.',
          'Terus melaju lurus.',
          'Berhenti di depan persimpangan.',
          'Belok kiri lalu langsung berhenti di depan rumah sakit.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua tertulis 「そして、大きい交差点を左に曲がって、すぐ病院の前に止まりました。」 (Kemudian belok kiri di persimpangan besar dan langsung berhenti di depan rumah sakit).',
      },
      {
        questionJp: '病院の隣に何がありますか。',
        questionId: 'Ada apa di sebelah rumah sakit?',
        options: [
          '大きい薬局があります。',
          '鈴木さんのアパートがあります。',
          '白いタクシー乗り場があります。',
          '駅の西口があります。',
        ],
        optionsId: [
          'Ada apotek besar.',
          'Ada apartemen Suzuki.',
          'Ada pangkalan taksi putih.',
          'Ada pintu barat stasiun.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga dinyatakan 「病院は大きい薬局の隣にあります。」 (Rumah sakit itu berada di sebelah apotek besar).',
      },
    ],
    level: 'hard',
  },
];
