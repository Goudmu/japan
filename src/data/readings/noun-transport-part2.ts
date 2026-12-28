import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_TRANSPORT_PART2: QuizReadingRaw[] = [
  {
    title: 'Cara Pergi dari Rumah ke Kampus',
    titleJp: '家から大学までの行き方',
    paragraphs: [
      {
        jp: 'わたしは大学生の佐藤です。わたしの家はみどり町にあります。月曜日から金曜日まで、毎日大学へ行きます。朝七時半に家を出て、まずバス停まで五分ぐらい歩きます。バス停は小さい公園の前にあります。そこで青いバスを待ちます。',
        id: 'Saya Sato, seorang mahasiswa. Rumah saya berada di kota Midori. Dari hari Senin sampai Jumat, setiap hari saya pergi ke universitas. Pukul tujuh lewat tiga puluh pagi saya keluar rumah, lalu pertama-tama berjalan kaki sekitar lima menit ke halte bus. Halte bus itu berada di depan taman kecil. Di sana saya menunggu bus berwarna biru.',
      },
      {
        jp: 'バスは七時四十分にバス停へ来ます。わたしはバスに十分ぐらい乗って、みどり駅の前で降ります。みどり駅はとてもにぎやかです。駅で切符を買ってから、二番のホームへ行きます。八時の電車に乗って、大学前駅まで十五分ぐらいかかります。電車の中でいつも日本語の本を読みます。',
        id: 'Bus datang ke halte pukul tujuh lewat empat puluh. Saya naik bus sekitar sepuluh menit lalu turun di depan Stasiun Midori. Stasiun Midori sangat ramai. Setelah membeli tiket di stasiun, saya pergi ke peron nomor dua. Naik kereta pukul delapan sampai Stasiun Daigakumae memakan waktu sekitar lima belas menit. Di dalam kereta saya selalu membaca buku bahasa Jepang.',
      },
      {
        jp: '大学前駅の南口を出て、広い道をまっすぐ歩きます。道の両側にきれいな木がたくさんあります。駅から大学まで歩いて八分ぐらいです。八時二十五分ごろに大学の門に着きます。家から大学まで全部で五十五分ぐらいかかります。少し遠いですが、もう道になれました。',
        id: 'Saya keluar dari pintu selatan Stasiun Daigakumae lalu berjalan lurus di jalan yang lebar. Di kedua sisi jalan terdapat banyak pohon yang indah. Dari stasiun ke universitas memakan waktu sekitar delapan menit dengan berjalan kaki. Sekitar pukul delapan lewat dua puluh lima saya tiba di gerbang universitas. Dari rumah sampai universitas seluruhnya memakan waktu sekitar lima puluh lima menit. Agak jauh, tetapi saya sudah terbiasa dengan jalannya.',
      },
    ],
    questions: [
      {
        questionJp: '佐藤さんは家からバス停までどうやって行きますか。',
        questionId: 'Bagaimana cara Sato pergi dari rumah ke halte bus?',
        options: [
          '歩いて行きます。',
          '自転車で行きます。',
          '電車で行きます。',
          'タクシーで行きます。',
        ],
        optionsId: [
          'Pergi dengan berjalan kaki.',
          'Pergi dengan naik sepeda.',
          'Pergi dengan naik kereta.',
          'Pergi dengan naik taksi.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama tertulis 「朝七時半に家を出て、まずバス停まで五分ぐらい歩きます。」 (Keluar rumah pukul 7:30 pagi, pertama-tama berjalan kaki sekitar 5 menit ke halte bus).',
      },
      {
        questionJp: '佐藤さんは電車の中でいつも何をしますか。',
        questionId: 'Apa yang selalu dilakukan Sato di dalam kereta?',
        options: [
          '音楽を聞きます。',
          '朝ごはんを食べます。',
          '日本語の本を読みます。',
          '友だちと話します。',
        ],
        optionsId: [
          'Mendengarkan musik.',
          'Makan sarapan.',
          'Membaca buku bahasa Jepang.',
          'Berbicara dengan teman.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua dijelaskan 「電車の中でいつも日本語の本を読みます。」 (Di dalam kereta saya selalu membaca buku bahasa Jepang).',
      },
      {
        questionJp: '佐藤さんは大学の門に何時ごろ着きますか。',
        questionId: 'Sekitar pukul berapa Sato tiba di gerbang universitas?',
        options: [
          '八時十五分ごろに着きます。',
          '八時二十五分ごろに着きます。',
          '七時四十分ごろに着きます。',
          '八時五十五分ごろに着きます。',
        ],
        optionsId: [
          'Tiba sekitar pukul delapan lewat lima belas.',
          'Tiba sekitar pukul delapan lewat dua puluh lima.',
          'Tiba sekitar pukul tujuh lewat empat puluh.',
          'Tiba sekitar pukul delapan lewat lima puluh lima.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga disebutkan 「八時二十五分ごろに大学の門に着きます。」 (Sekitar pukul 8:25 tiba di gerbang universitas). Lima puluh lima menit adalah total lama perjalanan.',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Membandingkan Naik Kereta dan Naik Bus ke Pusat Kota',
    titleJp: '電車とバス、どちらが便利ですか',
    paragraphs: [
      {
        jp: 'わたしは土曜日によく町の中心へ買い物に行きます。家から町の中心へ行く方法は二つあります。一つは電車で行く方法です。もう一つはバスで行く方法です。わたしはいつも時間とお金を考えてえらびます。',
        id: 'Pada hari Sabtu saya sering pergi berbelanja ke pusat kota. Ada dua cara untuk pergi dari rumah ke pusat kota. Cara pertama adalah pergi dengan kereta. Cara lainnya adalah pergi dengan bus. Saya selalu memilih sambil mempertimbangkan waktu dan biaya.',
      },
      {
        jp: '電車はバスよりずっと速いです。電車で行くと、二十分ぐらいで町の中心に着きます。電車は道がこみませんから、時間がとても正確です。でも、電車の切符は片道三百二十円かかります。また、家から駅まで少し歩かなければなりません。',
        id: 'Kereta jauh lebih cepat daripada bus. Jika pergi dengan kereta, dalam sekitar dua puluh menit sudah tiba di pusat kota. Karena kereta tidak terkena macet, waktunya sangat tepat. Namun, tiket kereta sekali jalan berbiaya tiga ratus dua puluh yen. Selain itu, dari rumah ke stasiun harus berjalan kaki sedikit.',
      },
      {
        jp: 'バスは電車より時間がかかります。道の車が少なくても、四十分ぐらいかかります。でも、バスの切符は二百円で、電車より安いです。それに、バス停は家のすぐ前にありますから、荷物が重いときはとても楽です。いそぐ日は電車に乗って、ゆっくり買い物をする日はバスに乗ります。',
        id: 'Bus memakan waktu lebih lama daripada kereta. Meskipun mobil di jalan sedikit, tetap memakan waktu sekitar empat puluh menit. Akan tetapi, tiket bus dua ratus yen sehingga lebih murah daripada kereta. Lagi pula, halte bus ada tepat di depan rumah, jadi saat barang bawaan berat sangat nyaman. Pada hari yang terburu-buru saya naik kereta, sedangkan pada hari berbelanja santai saya naik bus.',
      },
    ],
    questions: [
      {
        questionJp: '電車で町の中心へ行くと、時間とお金はどのぐらいかかりますか。',
        questionId: 'Berapa waktu dan biaya yang diperlukan jika pergi ke pusat kota dengan kereta?',
        options: [
          '四十分ぐらいで、二百円かかります。',
          '二十分ぐらいで、二百円かかります。',
          '四十分ぐらいで、三百二十円かかります。',
          '二十分ぐらいで、三百二十円かかります。',
        ],
        optionsId: [
          'Sekitar empat puluh menit dan berbiaya dua ratus yen.',
          'Sekitar dua puluh menit dan berbiaya dua ratus yen.',
          'Sekitar empat puluh menit dan berbiaya tiga ratus dua puluh yen.',
          'Sekitar dua puluh menit dan berbiaya tiga ratus dua puluh yen.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua dijelaskan bahwa naik kereta memakan waktu sekitar 20 menit (二十分ぐらい) dan tiket sekali jalan berbiaya 320 yen (片道三百二十円).',
      },
      {
        questionJp: '荷物が重いとき、どうしてバスが楽ですか。',
        questionId: 'Mengapa bus terasa nyaman saat barang bawaan berat?',
        options: [
          'バス停が家のすぐ前にあるからです。',
          'バスが電車よりずっと速いからです。',
          'バスの中に人が少ないからです。',
          'バスは時間がとても正確だからです。',
        ],
        optionsId: [
          'Karena halte bus berada tepat di depan rumah.',
          'Karena bus jauh lebih cepat daripada kereta.',
          'Karena di dalam bus sedikit orang.',
          'Karena waktu bus sangat tepat.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis 「バス停は家のすぐ前にありますから、荷物が重いときはとても楽です。」 (Karena halte bus berada tepat di depan rumah, sangat nyaman ketika barang bawaan berat).',
      },
      {
        questionJp: 'わたしはいそぐ日にどちらに乗りますか。',
        questionId: 'Kendaraan mana yang dinaiki penulis pada hari yang terburu-buru?',
        options: [
          'バスに乗ります。',
          'タクシーに乗ります。',
          '電車に乗ります。',
          '自転車に乗ります。',
        ],
        optionsId: [
          'Naik bus.',
          'Naik taksi.',
          'Naik kereta.',
          'Naik sepeda.',
        ],
        answerIdx: 2,
        exp: 'Pada kalimat terakhir paragraf ketiga disebutkan 「いそぐ日は電車に乗って、ゆっくり買い物をする日はバスに乗ります。」 (Pada hari yang terburu-buru saya naik kereta, dan pada hari berbelanja santai saya naik bus).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Petunjuk Arah ke Kantor Pos dan Bank dari Depan Stasiun',
    titleJp: '駅から郵便局と銀行への道案内',
    paragraphs: [
      {
        jp: 'きょうの午後、友だちのアンナさんがわたしの町へ来ます。アンナさんは駅の近くで郵便局と銀行へ行きたいと言いました。でも、アンナさんはこの町へ来るのが初めてです。ですから、わたしはわかりやすい道案内をメールで書きました。駅の西口から歩く道が一番かんたんです。',
        id: 'Sore hari ini teman saya, Anna, akan datang ke kota saya. Anna mengatakan ingin pergi ke kantor pos dan bank di dekat stasiun. Namun, ini adalah pertama kalinya Anna datang ke kota ini. Oleh karena itu, saya menulis petunjuk arah yang mudah dipahami lewat surel. Jalan kaki dari pintu barat stasiun adalah yang paling mudah.',
      },
      {
        jp: 'まず、駅の西口を出て、大きい道をまっすぐ歩いてください。三つ目の信号まで三分ぐらいかかります。その信号の角に小さい花屋があります。花屋の角を左に曲がって、百メートルぐらい歩いてください。右側に赤いマークの郵便局が見えます。',
        id: 'Pertama, silakan keluar dari pintu barat stasiun lalu berjalan lurus di jalan besar. Sampai lampu lalu lintas ketiga memakan waktu sekitar tiga menit. Di sudut lampu lalu lintas itu ada toko bunga kecil. Silakan belok kiri di sudut toko bunga dan berjalan sekitar seratus meter. Di sebelah kanan akan terlihat kantor pos dengan tanda berwarna merah.',
      },
      {
        jp: '郵便局から銀行へ行く道もとても近いです。郵便局を出て、そのまま同じ道をまっすぐ進んでください。一つ目の角を右に曲がると、すぐ前に白い大きいビルがあります。そのビルの一階が銀行です。郵便局から銀行まで歩いて二分しかかかりません。',
        id: 'Jalan dari kantor pos menuju bank juga sangat dekat. Keluar dari kantor pos, silakan terus berjalan lurus di jalan yang sama. Begitu belok kanan di sudut pertama, tepat di depan ada gedung besar berwarna putih. Lantai satu gedung itu adalah bank. Dari kantor pos ke bank hanya memakan waktu dua menit dengan berjalan kaki.',
      },
    ],
    questions: [
      {
        questionJp: '駅の西口からまっすぐ歩くと、三つ目の信号の角に何がありますか。',
        questionId: 'Jika berjalan lurus dari pintu barat stasiun, apa yang ada di sudut lampu lalu lintas ketiga?',
        options: [
          '大きい銀行があります。',
          '小さい花屋があります。',
          '赤い郵便局があります。',
          '白いビルがあります。',
        ],
        optionsId: [
          'Ada bank besar.',
          'Ada toko bunga kecil.',
          'Ada kantor pos merah.',
          'Ada gedung putih.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua tertulis 「三つ目の信号まで三分ぐらいかかります。その信号の角に小さい花屋があります。」 (Di sudut lampu lalu lintas ketiga ada toko bunga kecil).',
      },
      {
        questionJp: '郵便局はどちら側にありますか。',
        questionId: 'Di sisi manakah kantor pos berada?',
        options: [
          '駅の東口の前にあります。',
          '花屋のすぐ左側にあります。',
          '白いビルの二階にあります。',
          '花屋の角を左に曲がった道の右側にあります。',
        ],
        optionsId: [
          'Di depan pintu timur stasiun.',
          'Tepat di sebelah kiri toko bunga.',
          'Di lantai dua gedung putih.',
          'Di sisi kanan jalan setelah belok kiri di sudut toko bunga.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua dijelaskan 「花屋の角を左に曲がって、百メートルぐらい歩いてください。右側に赤いマークの郵便局が見えます。」 (Belok kiri di sudut toko bunga lalu jalan sekitar 100 meter, di sisi kanan terlihat kantor pos).',
      },
      {
        questionJp: '郵便局から銀行まで歩いてどのぐらいかかりますか。',
        questionId: 'Berapa lama berjalan kaki dari kantor pos ke bank?',
        options: [
          '二分しかかかりません。',
          '三分ぐらいかかります。',
          '五分ぐらいかかります。',
          '十分ぐらいかかります。',
        ],
        optionsId: [
          'Hanya memakan waktu dua menit.',
          'Memakan waktu sekitar tiga menit.',
          'Memakan waktu sekitar lima menit.',
          'Memakan waktu sekitar sepuluh menit.',
        ],
        answerIdx: 0,
        exp: 'Pada kalimat terakhir paragraf ketiga tertulis 「郵便局から銀行まで歩いて二分しかかかりません。」 (Dari kantor pos ke bank hanya memakan waktu dua menit berjalan kaki).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Tersesat Saat Mencari Rumah Teman dan Bertanya pada Polisi',
    titleJp: '道に迷って交番で聞きました',
    paragraphs: [
      {
        jp: '先週の日曜日、わたしは友だちの鈴木さんの家へ遊びに行きました。鈴木さんの家へ行くのは初めてでした。わたしは駅の北口を出て、メモを見ながら歩きました。でも、同じような小さい道がたくさんあって、途中で道に迷ってしまいました。二十分ぐらいさがしましたが、鈴木さんの家が見つかりませんでした。',
        id: 'Hari Minggu minggu lalu, saya pergi bermain ke rumah teman saya, Suzuki. Itu pertama kalinya saya pergi ke rumah Suzuki. Saya keluar dari pintu utara stasiun lalu berjalan sambil melihat catatan. Namun, ada banyak jalan kecil yang tampak serupa sehingga di tengah jalan saya tersesat. Saya mencari sekitar dua puluh menit, tetapi rumah Suzuki tidak ditemukan.',
      },
      {
        jp: '少しこまって、大きい道へもどりました。すると、交差点の近くに交番が見えました。わたしは交番へ入って、けいかんに鈴木さんの家の住所を見せました。「すみません、この家はどこですか。」とたずねました。けいかんは大きい町の地図をひらいて、すぐに場所をさがしてくれました。',
        id: 'Karena agak bingung, saya kembali ke jalan besar. Lalu, di dekat persimpangan terlihat sebuah pos polisi. Saya masuk ke pos polisi dan menunjukkan alamat rumah Suzuki kepada petugas polisi. Saya bertanya, "Permisi, di manakah rumah ini?" Petugas polisi membuka peta kota yang besar dan langsung mencarikan lokasinya untuk saya.',
      },
      {
        jp: 'けいかんは「一つ前の角で曲がりまちがえましたね。」と言いました。「この道を北へ五分ぐらい歩いて、青いコンビニの角を右に曲がってください。」と教えてくれました。「右から三番目の白い家が鈴木さんの家です。」と言いました。わたしはけいかんにお礼を言って、交番を出ました。道がはっきりわかったので、十分後にぶじに鈴木さんの家に着きました。',
        id: 'Petugas polisi berkata, "Anda salah belok di sudut sebelumnya, ya." Ia memberi tahu, "Silakan jalan ke utara di jalan ini sekitar lima menit, lalu belok kanan di sudut minimarket berwarna biru." Ia melanjutkan, "Rumah putih urutan ketiga dari kanan adalah rumah Suzuki." Saya mengucapkan terima kasih kepada petugas polisi lalu keluar dari pos polisi. Karena jalannya sudah jelas, sepuluh menit kemudian saya tiba dengan selamat di rumah Suzuki.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして道に迷ってしまいましたか。',
        questionId: 'Mengapa penulis bisa tersesat?',
        options: [
          '住所のメモを家にわすれたからです。',
          '暗くて道が見えなかったからです。',
          '初めて行く場所で、同じような小さい道がたくさんあったからです。',
          '駅をまちがえて降りてしまったからです。',
        ],
        optionsId: [
          'Karena lupa membawa catatan alamat di rumah.',
          'Karena gelap sehingga jalan tidak terlihat.',
          'Karena baru pertama kali pergi ke sana dan ada banyak jalan kecil yang serupa.',
          'Karena salah turun stasiun.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama dijelaskan bahwa ini pertama kalinya ke rumah Suzuki (初めてでした) dan ada banyak jalan kecil yang serupa sehingga tersesat (同じような小さい道がたくさんあって、途中で道に迷ってしまいました).',
      },
      {
        questionJp: 'けいかんは何を使って鈴木さんの家をさがしましたか。',
        questionId: 'Apa yang digunakan petugas polisi untuk mencari rumah Suzuki?',
        options: [
          '携帯電話のアプリです。',
          '大きい町の地図です。',
          '駅の案内板です。',
          '古い新聞です。',
        ],
        optionsId: [
          'Aplikasi ponsel.',
          'Peta kota yang besar.',
          'Papan petunjuk stasiun.',
          'Koran lama.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua tertulis 「けいかんは大きい町の地図をひらいて、すぐに場所をさがしてくれました。」 (Petugas polisi membuka peta kota yang besar dan langsung mencarikan lokasinya).',
      },
      {
        questionJp: '鈴木さんの家はどの家ですか。',
        questionId: 'Rumah manakah yang merupakan rumah Suzuki?',
        options: [
          '交番のすぐ後ろの青い家です。',
          'コンビニの隣の赤い家です。',
          '左から二番目の白い家です。',
          '青いコンビニの角を右に曲がって、右から三番目の白い家です。',
        ],
        optionsId: [
          'Rumah biru tepat di belakang pos polisi.',
          'Rumah merah di sebelah minimarket.',
          'Rumah putih kedua dari kiri.',
          'Rumah putih ketiga dari kanan setelah belok kanan di sudut minimarket biru.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga petugas polisi menjelaskan 「青いコンビニの角を右に曲がってください。」「右から三番目の白い家が鈴木さんの家です。」 (Belok kanan di sudut minimarket biru, rumah putih ketiga dari kanan adalah rumah Suzuki).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Naik Kereta Bawah Tanah pada Jam Sibuk Pagi Hari',
    titleJp: '朝のこんでいる地下鉄',
    paragraphs: [
      {
        jp: 'わたしは今月から大きい町の会社で働いています。毎日朝七時四十分ごろに地下鉄に乗ります。その時間は会社員や学生がとても多いです。ホームに長い列ができています。みんな静かに並んで、地下鉄が来るのを待ちます。',
        id: 'Mulai bulan ini saya bekerja di sebuah perusahaan di kota besar. Setiap hari sekitar pukul tujuh lewat empat puluh pagi saya naik kereta bawah tanah. Pada jam itu ada sangat banyak karyawan dan pelajar. Di peron terbentuk antrean yang panjang. Semua orang berbaris dengan tenang menunggu kereta bawah tanah datang.',
      },
      {
        jp: '地下鉄のドアが開くと、まず中の人が降ります。それから、並んでいた人が順番に乗ります。朝の地下鉄の中はとてもせまくて、ほとんど座ることができません。わたしはいつもドアの近くに立って、かばんを前に持ちます。うしろに持つと、ほかの人のじゃまになるからです。',
        id: 'Ketika pintu kereta bawah tanah terbuka, orang-orang di dalam turun terlebih dahulu. Setelah itu, orang-orang yang mengantre naik secara bergantian. Di dalam kereta bawah tanah pagi hari sangat sempit dan hampir tidak bisa duduk. Saya selalu berdiri di dekat pintu dan memegang tas di depan badan. Karena jika dibawa di belakang akan mengganggu orang lain.',
      },
      {
        jp: '次の駅でもたくさん人が乗って来ます。ときどきとてもこんでいて、少しつかれることもあります。でも、地下鉄は三分おきに来ますから、長く待つ必要がありません。雨の日もぬれないで会社へ行けます。つぎの駅で降りるとき、「降ります。」と小さい声で言って外へ出ます。',
        id: 'Di stasiun berikutnya pun banyak orang yang naik. Kadang-kadang sangat penuh sehingga terasa sedikit lelah. Namun, kereta bawah tanah datang setiap tiga menit sekali sehingga tidak perlu menunggu lama. Pada hari hujan pun saya bisa pergi ke kantor tanpa kehujanan. Saat turun di stasiun berikutnya, saya berkata pelan "Permisi, mau turun" lalu keluar.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして地下鉄の中でかばんを前に持ちますか。',
        questionId: 'Mengapa penulis memegang tas di depan badan saat di dalam kereta bawah tanah?',
        options: [
          'うしろに持つと、ほかの人のじゃまになるからです。',
          'かばんがとても重いからです。',
          'いすに座りやすいからです。',
          'かばんから本を出しやすいからです。',
        ],
        optionsId: [
          'Karena jika dibawa di belakang akan mengganggu orang lain.',
          'Karena tasnya sangat berat.',
          'Karena mudah untuk duduk di kursi.',
          'Karena mudah mengeluarkan buku dari tas.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua tertulis 「かばんを前に持ちます。うしろに持つと、ほかの人のじゃまになるからです。」 (Saya memegang tas di depan karena jika dibawa di belakang akan mengganggu orang lain).',
      },
      {
        questionJp: '朝の地下鉄のよいところは何ですか。',
        questionId: 'Apa kelebihan kereta bawah tanah pada pagi hari menurut cerita?',
        options: [
          'いつもいすに座ることができます。',
          '人が少なくてとても静かです。',
          '切符がとても安いです。',
          '三分おきに来て、雨の日もぬれないで行けます。',
        ],
        optionsId: [
          'Selalu bisa duduk di kursi.',
          'Sedikit orang dan sangat tenang.',
          'Tiketnya sangat murah.',
          'Datang setiap tiga menit dan bisa pergi tanpa kehujanan saat hujan.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga dijelaskan 「地下鉄は三分おきに来ますから、長く待つ必要がありません。雨の日もぬれないで会社へ行けます。」 (Datang setiap 3 menit sehingga tak perlu lama menunggu, dan pada hari hujan pun tidak kehujanan).',
      },
      {
        questionJp: '地下鉄のドアが開いたとき、最初にだれが動きますか。',
        questionId: 'Ketika pintu kereta bawah tanah terbuka, siapa yang bergerak terlebih dahulu?',
        options: [
          'ホームに並んでいた人が先に乗ります。',
          '中にいた人が先に降ります。',
          '学生が先に乗ります。',
          'ドアの近くの人が先に入ります。',
        ],
        optionsId: [
          'Orang yang mengantre di peron naik lebih dulu.',
          'Orang yang berada di dalam turun lebih dulu.',
          'Pelajar naik lebih dulu.',
          'Orang di dekat pintu masuk lebih dulu.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua tertulis 「地下鉄のドアが開くと、まず中の人が降ります。」 (Ketika pintu kereta bawah tanah terbuka, orang-orang di dalam turun terlebih dahulu).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Menjemput Keluarga ke Bandara dengan Kereta Ekspres',
    titleJp: '空港へ家族をむかえに行きます',
    paragraphs: [
      {
        jp: 'きょうは国から父と母が日本へ来ます。飛行機は午後三時に空港へ着く予定です。わたしは昼ごはんを食べてから、一時十五分に家を出ました。空港はとても遠いですから、はやめに家を出なければなりません。まず、近くの駅から普通の電車に乗って大きい駅へ行きました。',
        id: 'Hari ini ayah dan ibu datang ke Jepang dari negara asal. Pesawat dijadwalkan tiba di bandara pada pukul tiga sore. Setelah makan siang, saya keluar rumah pukul satu lewat lima belas menit. Karena bandara sangat jauh, saya harus keluar rumah lebih awal. Pertama, saya naik kereta biasa dari stasiun dekat rumah menuju stasiun besar.',
      },
      {
        jp: '大きい駅で、空港行きの速い電車に乗り換えました。この電車はとちゅうの駅にあまり止まりません。ですから、四十分ぐらいで空港に着きます。窓の外に海と大きい橋が見えて、とてもきれいでした。二時十五分ごろに空港の駅に着いて、エスカレーターで一階へ上がりました。',
        id: 'Di stasiun besar, saya pindah naik kereta cepat jurusan bandara. Kereta ini tidak banyak berhenti di stasiun antara. Oleh karena itu, dalam waktu sekitar empat puluh menit sudah tiba di bandara. Di luar jendela terlihat laut dan jembatan besar yang sangat indah. Sekitar pukul dua lewat lima belas saya tiba di stasiun bandara lalu naik eskalator ke lantai satu.',
      },
      {
        jp: '一階の案内板で父と母の飛行機を確認しました。飛行機は予定どおり三時に着くようでした。まだ時間がありましたから、ロビーの売店でつめたいお茶を三本買いました。三時二十分に到着口から父と母が笑顔で出て来ました。帰りは大きい荷物が三つありましたから、空港のバスでいっしょに家へ帰りました。',
        id: 'Di papan informasi lantai satu saya memeriksa jadwal pesawat ayah dan ibu. Pesawat tampak akan tiba tepat sesuai jadwal pukul tiga. Karena masih ada waktu, saya membeli tiga botol teh dingin di kios lobi. Pada pukul tiga lewat dua puluh ayah dan ibu keluar dari pintu kedatangan sambil tersenyum. Saat pulang karena ada tiga koper besar, kami pulang bersama ke rumah naik bus bandara.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして一時十五分に家を出ましたか。',
        questionId: 'Mengapa penulis keluar dari rumah pukul 1:15 siang?',
        options: [
          '飛行機の時間がかわったからです。',
          '大きい駅で昼ごはんを食べるからです。',
          '空港がとても遠くて、はやめに出なければならなかったからです。',
          'バスが午後一時に出るからです。',
        ],
        optionsId: [
          'Karena jadwal pesawat berubah.',
          'Karena akan makan siang di stasiun besar.',
          'Karena bandara sangat jauh sehingga harus berangkat lebih awal.',
          'Karena bus berangkat pukul satu siang.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama tertulis 「一時十五分に家を出ました。空港はとても遠いですから、はやめに家を出なければなりません。」 (Saya keluar rumah pukul 1:15 karena bandara sangat jauh sehingga harus berangkat lebih awal).',
      },
      {
        questionJp: '大きい駅から空港まで、速い電車でどのぐらいかかりましたか。',
        questionId: 'Berapa lama perjalanan dari stasiun besar ke bandara dengan kereta cepat?',
        options: [
          '四十分ぐらいかかりました。',
          '十五分ぐらいかかりました。',
          '一時間半ぐらいかかりました。',
          '二十分ぐらいかかりました。',
        ],
        optionsId: [
          'Memakan waktu sekitar empat puluh menit.',
          'Memakan waktu sekitar lima belas menit.',
          'Memakan waktu sekitar satu setengah jam.',
          'Memakan waktu sekitar dua puluh menit.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua dijelaskan 「大きい駅で、空港行きの速い電車に乗り換えました。…ですから、四十分ぐらいで空港に着きます。」 (Dengan kereta cepat jurusan bandara memakan waktu sekitar empat puluh menit).',
      },
      {
        questionJp: 'わたしと両親はどうやって家へ帰りましたか。',
        questionId: 'Dengan apa penulis dan kedua orang tuanya pulang ke rumah?',
        options: [
          '普通の電車で帰りました。',
          '速い電車で帰りました。',
          'タクシーで帰りました。',
          '空港のバスで帰りました。',
        ],
        optionsId: [
          'Pulang dengan kereta biasa.',
          'Pulang dengan kereta cepat.',
          'Pulang dengan taksi.',
          'Pulang dengan bus bandara.',
        ],
        answerIdx: 3,
        exp: 'Pada kalimat terakhir paragraf ketiga tertulis 「帰りは大きい荷物が三つありましたから、空港のバスでいっしょに家へ帰りました。」 (Karena saat pulang ada tiga koper besar, kami pulang bersama naik bus bandara).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Pergi ke Sekolah Naik Sepeda Saat Cuaca Cerah',
    titleJp: '晴れた日に自転車で学校へ行きます',
    paragraphs: [
      {
        jp: 'きょうはとてもいい天気です。空が青くて、風がすずしいです。わたしは雨の日はバスで日本語学校へ行きますが、晴れた日は自転車で行きます。家から学校まで自転車で十五分ぐらいです。バスより早くて、お金もかかりません。',
        id: 'Hari ini cuacanya sangat bagus. Langit biru dan anginnya sejuk. Pada hari hujan saya pergi ke sekolah bahasa Jepang naik bus, tetapi pada hari cerah saya pergi naik sepeda. Dari rumah ke sekolah naik sepeda sekitar lima belas menit. Lebih cepat daripada bus dan juga tidak mengeluarkan biaya.',
      },
      {
        jp: 'わたしは八時に家の前の自転車置き場から赤い自転車を出しました。かばんを前のカゴに入れて、ヘルメットをかぶりました。まず、小さい川にそった道を北へ走りました。道の横に白い花がたくさん咲いていました。とちゅうでクラスメートのケンさんに会って、「おはようございます。」とあいさつしました。',
        id: 'Pukul delapan saya mengeluarkan sepeda merah dari tempat parkir sepeda di depan rumah. Saya memasukkan tas ke keranjang depan dan memakai helm. Pertama, saya mengayuh ke utara di jalan yang menyusuri sungai kecil. Di pinggir jalan mekar banyak bunga putih. Di tengah jalan saya bertemu teman sekelas, Ken, dan menyapa "Selamat pagi."',
      },
      {
        jp: '二つ目の橋を渡ってから、左に曲がって五分ぐらい走りました。八時十五分に学校の自転車置き場に着きました。自転車にかぎをかけて、教室へ入りました。自転車で来ると体が元気になります。きょうも一日楽しく勉強できそうです。',
        id: 'Setelah menyeberangi jembatan kedua, saya belok kiri dan bersepeda sekitar lima menit. Pukul delapan lewat lima belas saya tiba di tempat parkir sepeda sekolah. Saya mengunci sepeda lalu masuk ke ruang kelas. Kalau datang naik sepeda, badan menjadi bugar. Hari ini pun rasanya bisa belajar dengan menyenangkan seharian.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは雨の日、どうやって学校へ行きますか。',
        questionId: 'Bagaimana cara penulis pergi ke sekolah pada hari hujan?',
        options: [
          '自転車で行きます。',
          'バスで行きます。',
          '歩いて行きます。',
          '地下鉄で行きます。',
        ],
        optionsId: [
          'Pergi naik sepeda.',
          'Pergi naik bus.',
          'Pergi berjalan kaki.',
          'Pergi naik kereta bawah tanah.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「わたしは雨の日はバスで日本語学校へ行きますが、晴れた日は自転車で行きます。」 (Pada hari hujan saya pergi ke sekolah bahasa Jepang naik bus, sedangkan pada hari cerah naik sepeda).',
      },
      {
        questionJp: 'わたしは自転車に乗るとき、かばんをどこに入れましたか。',
        questionId: 'Di mana penulis meletakkan tasnya saat naik sepeda?',
        options: [
          'うしろのいすに置きました。',
          '自転車置き場に置きました。',
          '自転車の前のカゴに入れました。',
          '友だちのケンさんに渡しました。',
        ],
        optionsId: [
          'Diletakkan di kursi belakang.',
          'Diletakkan di tempat parkir sepeda.',
          'Dimasukkan ke keranjang depan sepeda.',
          'Diserahkan kepada temannya, Ken.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua dijelaskan 「かばんを前のカゴに入れて、ヘルメットをかぶりました。」 (Saya memasukkan tas ke keranjang depan dan memakai helm).',
      },
      {
        questionJp: 'わたしは学校に着いてから、教室へ入る前に何をしましたか。',
        questionId: 'Setelah tiba di sekolah, apa yang dilakukan penulis sebelum masuk ke ruang kelas?',
        options: [
          '自転車にかぎをかけました。',
          'ケンさんと話しました。',
          '白い花を見ました。',
          '冷たい水を飲みました。',
        ],
        optionsId: [
          'Mengunci sepeda.',
          'Berbicara dengan Ken.',
          'Melihat bunga putih.',
          'Minum air dingin.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga disebutkan 「自転車にかぎをかけて、教室へ入りました。」 (Saya mengunci sepeda lalu masuk ke ruang kelas).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Pengumuman Keterlambatan Kereta Karena Hujan Lebat',
    titleJp: '大雨で電車がおくれました',
    paragraphs: [
      {
        jp: 'きのうの夕方、急に強い雨が降って、風もとても強くなりました。わたしは六時に会社を出て、駅へ行きました。駅のホームにはいつもよりたくさんの人が立っていました。電車の案内板を見ると、赤い字で「おくれ」と書いてありました。みんな心配そうに案内板を見ていました。',
        id: 'Sore kemarin tiba-tiba turun hujan lebat dan angin juga bertiup sangat kencang. Pukul enam saya keluar dari kantor lalu pergi ke stasiun. Di peron stasiun berdiri lebih banyak orang daripada biasanya. Ketika melihat papan informasi kereta, tertulis kata "terlambat" dengan huruf merah. Semua orang memandangi papan informasi dengan wajah cemas.',
      },
      {
        jp: 'すぐ駅のアナウンスが聞こえました。「大雨と強い風のため、ただいま電車が止まっています。」と言いました。「つぎの電車は二十分ぐらいおくれる予定です。」と言いました。「お急ぎの方は、ほかの線やバスを使ってください。」と案内していました。わたしは少し困りました。',
        id: 'Segera terdengar pengumuman stasiun. Pengumuman itu berkata, "Karena hujan lebat dan angin kencang, saat ini kereta sedang berhenti." Dikatakan juga, "Kereta berikutnya diperkirakan terlambat sekitar dua puluh menit." Diinformasikan pula, "Bagi yang terburu-buru, silakan gunakan jalur lain atau bus." Saya merasa sedikit bingung.',
      },
      {
        jp: 'わたしはまず母に「電車がおくれています。」とメッセージを送りました。バス停も長い列でしたから、駅のホームで待つことにしました。二十五分ぐらい待ったあとで、ようやく電車がホームに入りました。電車はいつもよりゆっくり走りました。ふつうより三十分おそくなりましたが、ぶじに家へ帰ることができました。',
        id: 'Pertama-tama saya mengirim pesan kepada ibu, "Kereta sedang terlambat." Karena di halte bus juga antreannya panjang, saya memutuskan menunggu di peron stasiun. Setelah menunggu sekitar dua puluh lima menit, akhirnya kereta masuk ke peron. Kereta melaju lebih pelan daripada biasanya. Meskipun lebih lambat tiga puluh menit dari biasanya, saya dapat pulang ke rumah dengan selamat.',
      },
    ],
    questions: [
      {
        questionJp: 'きのうの夕方、電車はどうして止まっていましたか。',
        questionId: 'Mengapa kereta berhenti pada sore kemarin?',
        options: [
          '駅の工事があったからです。',
          'ホームに人が多すぎたからです。',
          '雪がたくさん降ったからです。',
          '大雨と強い風のためです。',
        ],
        optionsId: [
          'Karena ada perbaikan stasiun.',
          'Karena terlalu banyak orang di peron.',
          'Karena turun salju lebat.',
          'Karena hujan lebat dan angin kencang.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua pengumuman stasiun menyatakan 「大雨と強い風のため、ただいま電車が止まっています。」 (Karena hujan lebat dan angin kencang, saat ini kereta sedang berhenti).',
      },
      {
        questionJp: 'わたしはどうしてバスに乗らないで、ホームで待ちましたか。',
        questionId: 'Mengapa penulis tidak naik bus dan memilih menunggu di peron?',
        options: [
          'バスの切符がとても高いからです。',
          'バス停も長い列だったからです。',
          'バスも雨で止まっていたからです。',
          'バスの乗り場がわからなかったからです。',
        ],
        optionsId: [
          'Karena tiket bus sangat mahal.',
          'Karena di halte bus juga antreannya panjang.',
          'Karena bus juga berhenti akibat hujan.',
          'Karena tidak tahu tempat naik bus.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga tertulis 「バス停も長い列でしたから、駅のホームで待つことにしました。」 (Karena di halte bus juga antreannya panjang, saya memutuskan menunggu di peron stasiun).',
      },
      {
        questionJp: 'わたしはどのぐらい待ってから電車に乗りましたか。',
        questionId: 'Setelah menunggu sekitar berapa lama penulis akhirnya naik kereta?',
        options: [
          '十分ぐらい待ちました。',
          '二十分ちょうど待ちました。',
          '二十五分ぐらい待ちました。',
          '一時間ぐらい待ちました。',
        ],
        optionsId: [
          'Menunggu sekitar sepuluh menit.',
          'Menunggu tepat dua puluh menit.',
          'Menunggu sekitar dua puluh lima menit.',
          'Menunggu sekitar satu jam.',
        ],
        answerIdx: 2,
        exp: 'Meskipun pengumuman memperkirakan terlambat 20 menit, pada paragraf ketiga tertulis 「二十五分ぐらい待ったあとで、ようやく電車がホームに入りました。」 (Setelah menunggu sekitar 25 menit, akhirnya kereta masuk ke peron).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Pulang Kampung Naik Shinkansen saat Libur Panjang',
    titleJp: '新幹線でふるさとへ帰ります',
    paragraphs: [
      {
        jp: '冬休みに、わたしは東京から新幹線でふるさとへ帰りました。わたしのふるさとは西のほうにある静かな町です。一週間前にインターネットで新幹線の切符を予約しておきました。出発の日は朝八時に東京駅へ行きました。おみやげ屋で家族のためにおいしいお菓子を二箱買いました。',
        id: 'Pada liburan musim dingin, saya pulang ke kampung halaman dari Tokyo menggunakan Shinkansen. Kampung halaman saya adalah kota yang tenang di sebelah barat. Seminggu sebelumnya saya sudah memesan tiket Shinkansen melalui internet. Pada hari keberangkatan, pukul delapan pagi saya pergi ke Stasiun Tokyo. Di toko oleh-oleh saya membeli dua kotak kue enak untuk keluarga.',
      },
      {
        jp: '九時の新幹線に乗って、窓側の席に座りました。新幹線は静かに動き出して、すぐにとても速くなりました。とちゅうで窓から白い雪の富士山がきれいに見えました。わたしは駅で買ったお弁当とお茶を楽しみました。新幹線の中は広くてきれいなので、長い旅でもつかれませんでした。',
        id: 'Saya naik Shinkansen pukul sembilan dan duduk di kursi dekat jendela. Shinkansen mulai bergerak dengan tenang lalu segera melaju sangat cepat. Di tengah perjalanan terlihat Gunung Fuji bersalju putih dengan indah dari jendela. Saya menikmati bekal bento dan teh yang dibeli di stasiun. Karena di dalam Shinkansen luas dan bersih, perjalanan jauh pun tidak melelahkan.',
      },
      {
        jp: '二時間半ぐらい乗って、十一時半にふるさとの駅に着きました。改札の外で父と姉が手をふって待っていました。わたしたちは父の車に乗って家へ帰りました。家に着くと、母があたたかい料理をたくさん作って待っていてくれました。新幹線は少し高いですが、速くてとても快適でした。',
        id: 'Setelah naik sekitar dua setengah jam, pukul sebelas lewat tiga puluh saya tiba di stasiun kampung halaman. Di luar gerbang tiket, ayah dan kakak perempuan sedang menunggu sambil melambaikan tangan. Kami pulang ke rumah naik mobil ayah. Begitu tiba di rumah, ibu sudah memasak banyak hidangan hangat dan menunggu. Shinkansen memang agak mahal, tetapi cepat dan sangat nyaman.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは新幹線の切符をいつ予約しましたか。',
        questionId: 'Kapan penulis memesan tiket Shinkansen?',
        options: [
          '出発の一週間前に予約しました。',
          '出発の日の朝八時に買いました。',
          '出発の前の日に予約しました。',
          'おみやげ屋でいっしょに買いました。',
        ],
        optionsId: [
          'Memesan satu minggu sebelum keberangkatan.',
          'Membeli pada pukul delapan pagi hari keberangkatan.',
          'Memesan sehari sebelum keberangkatan.',
          'Membeli bersamaan di toko oleh-oleh.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama tertulis 「一週間前にインターネットで新幹線の切符を予約しておきました。」 (Seminggu sebelumnya saya sudah memesan tiket Shinkansen di internet).',
      },
      {
        questionJp: 'わたしは新幹線の中で何をしましたか。',
        questionId: 'Apa yang dilakukan penulis di dalam Shinkansen?',
        options: [
          '家族のためのお菓子を食べました。',
          'ずっとねていました。',
          '富士山を見て、お弁当とお茶を楽しみました。',
          'インターネットでホテルを予約しました。',
        ],
        optionsId: [
          'Memakan kue untuk keluarga.',
          'Tidur sepanjang perjalanan.',
          'Melihat Gunung Fuji serta menikmati bento dan teh.',
          'Memesan hotel di internet.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua dijelaskan 「窓から白い雪の富士山がきれいに見えました。わたしは駅で買ったお弁当とお茶を楽しみました。」 (Melihat Gunung Fuji bersalju putih dari jendela serta menikmati bento dan teh yang dibeli di stasiun).',
      },
      {
        questionJp: 'ふるさとの駅でだれがわたしを待っていましたか。',
        questionId: 'Siapa yang menunggu penulis di stasiun kampung halaman?',
        options: [
          '母と姉です。',
          '父と母です。',
          '父だけです。',
          '父と姉です。',
        ],
        optionsId: [
          'Ibu dan kakak perempuan.',
          'Ayah dan ibu.',
          'Hanya ayah.',
          'Ayah dan kakak perempuan.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga tertulis 「改札の外で父と姉が手をふって待っていました。」 (Di luar gerbang tiket, ayah dan kakak perempuan menunggu sambil melambaikan tangan), sedangkan ibu menunggu di rumah.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Membeli dan Mengisi Saldo Kartu IC di Mesin Tiket',
    titleJp: '駅でICカードを買ってチャージします',
    paragraphs: [
      {
        jp: '日本へ来てから、わたしは毎日切符を買って電車に乗っていました。でも、朝の駅は人が多くて、毎日切符を買うのは大変でした。きのう、友だちの田中さんが「ICカードを使うと便利ですよ。」と教えてくれました。それで、わたしはきょう駅で新しいICカードを買うことにしました。自動販売機の前に立って、画面を見ました。',
        id: 'Sejak datang ke Jepang, setiap hari saya membeli tiket untuk naik kereta. Namun, stasiun di pagi hari sangat ramai sehingga membeli tiket setiap hari cukup merepotkan. Kemarin, teman saya Tanaka memberi tahu, "Kalau memakai kartu IC, sangat praktis lho." Oleh karena itu, hari ini saya memutuskan membeli kartu IC baru di stasiun. Saya berdiri di depan mesin penjual tiket otomatis dan melihat layarnya.',
      },
      {
        jp: '画面の右上に言葉をかえるボタンがありました。英語の画面にしたので、使い方がよくわかりました。まず「新しいカード」のボタンを押して、二千円を入れました。すると、機械からきれいな緑色のカードが出て来ました。五百円はカードのデポジットで、千五百円ぶん電車やバスに乗ることができます。',
        id: 'Di kanan atas layar ada tombol untuk mengganti bahasa. Karena saya mengubahnya ke layar bahasa Inggris, cara pakainya mudah dipahami. Pertama saya menekan tombol "kartu baru" lalu memasukkan uang dua ribu yen. Lalu, dari mesin keluar kartu berwarna hijau yang bagus. Lima ratus yen adalah uang jaminan kartu, dan seribu lima ratus yen bisa dipakai untuk naik kereta atau bus.',
      },
      {
        jp: 'お金が少なくなったら、同じ機械でかんたんにチャージできます。カードを機械に入れて、「チャージ」のボタンを押し、千円や二千円を入れるだけです。改札を通るときは、青いところにカードをタッチします。切符を出さなくていいですから、とても速いです。これから毎日の通学がずっと楽になります。',
        id: 'Jika saldonya menipis, kita bisa mengisi saldo dengan mudah di mesin yang sama. Cukup masukkan kartu ke mesin, tekan tombol "isi saldo", lalu masukkan seribu atau dua ribu yen. Saat melewati gerbang tiket, cukup tempelkan kartu di bagian berwarna biru. Karena tidak perlu mengeluarkan tiket kertas, jalannya sangat cepat. Mulai sekarang perjalanan ke sekolah setiap hari akan jauh lebih mudah.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして画面の使い方がよくわかりましたか。',
        questionId: 'Mengapa penulis bisa memahami cara penggunaan layar mesin dengan baik?',
        options: [
          '駅員さんが全部おしてくれたからです。',
          '英語の画面にかえたからです。',
          '田中さんがいっしょに駅へ来てくれたからです。',
          '国に同じ機械があったからです。',
        ],
        optionsId: [
          'Karena petugas stasiun menekan semuanya.',
          'Karena mengubahnya ke layar bahasa Inggris.',
          'Karena Tanaka ikut datang ke stasiun.',
          'Karena di negaranya ada mesin yang sama.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua tertulis 「画面の右上に言葉をかえるボタンがありました。英語の画面にしたので、使い方がよくわかりました。」 (Karena mengubahnya ke layar bahasa Inggris, cara pakainya mudah dipahami).',
      },
      {
        questionJp: '二千円を入れて新しいカードを買ったとき、いくらぶん電車に乗れますか。',
        questionId: 'Ketika memasukkan 2.000 yen untuk membeli kartu baru, berapa saldo yang bisa dipakai naik kereta?',
        options: [
          '千五百円ぶんです。',
          '二千円ぶんです。',
          '五百円ぶんです。',
          '千円ぶんです。',
        ],
        optionsId: [
          'Senilai seribu lima ratus yen.',
          'Senilai dua ribu yen.',
          'Senilai lima ratus yen.',
          'Senilai seribu yen.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua dijelaskan 「五百円はカードのデポジットで、千五百円ぶん電車やバスに乗ることができます。」 (500 yen adalah uang jaminan kartu, dan 1.500 yen bisa dipakai naik kereta atau bus).',
      },
      {
        questionJp: 'ICカードで改札を通るとき、どうしますか。',
        questionId: 'Apa yang dilakukan saat melewati gerbang tiket dengan kartu IC?',
        options: [
          '駅員さんにカードを見せます。',
          'カードを機械の中に入れます。',
          '改札の青いところにカードをタッチします。',
          '切符といっしょに改札に入れます。',
        ],
        optionsId: [
          'Menunjukkan kartu kepada petugas stasiun.',
          'Memasukkan kartu ke dalam mesin gerbang.',
          'Menempelkan kartu pada bagian biru di gerbang tiket.',
          'Memasukkannya bersama tiket kertas ke gerbang.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「改札を通るときは、青いところにカードをタッチします。」 (Saat melewati gerbang tiket, tempelkan kartu di bagian berwarna biru).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Menjelaskan Arah dari Pintu Timur Stasiun ke Restoran Ramen',
    titleJp: '東口からラーメン屋への行き方',
    paragraphs: [
      {
        jp: 'きょうの夜、会社の後輩のリンさんと有名なラーメン屋で晩ごはんを食べます。そのラーメン屋はさくら駅の近くにあります。リンさんはまだその店へ行ったことがありません。ですから、わたしはさくら駅の東口からの行き方を電話で説明しました。東口から歩いて七分ぐらいの所です。',
        id: 'Malam hari ini saya akan makan malam bersama junior kantor saya, Lin, di restoran ramen yang terkenal. Restoran ramen itu berada di dekat Stasiun Sakura. Lin belum pernah pergi ke restoran tersebut. Oleh karena itu, saya menjelaskan arah dari pintu timur Stasiun Sakura lewat telepon. Tempatnya sekitar tujuh menit berjalan kaki dari pintu timur.',
      },
      {
        jp: 'まず、さくら駅の東口を出て、右のほうへ曲がってください。大きい本屋の前を通って、そのまままっすぐ歩きます。二分ぐらい歩くと、小さい商店街の入口が見えます。その商店街の中に入って、まっすぐ進んでください。商店街の中にはパン屋や八百屋が並んでいます。',
        id: 'Pertama, keluarlah dari pintu timur Stasiun Sakura lalu belok ke arah kanan. Lewati depan toko buku besar dan terus berjalan lurus. Setelah berjalan sekitar dua menit, akan terlihat pintu masuk jalan perbelanjaan kecil. Masuklah ke jalan perbelanjaan itu dan terus berjalan lurus. Di dalam jalan perbelanjaan berjajar toko roti dan toko sayur.',
      },
      {
        jp: '商店街を三分ぐらい歩くと、左側に大きい時計屋があります。その時計屋のすぐ先の角を左に曲がってください。少し歩くと、黄色いかんばんのラーメン屋が見えます。店の前にいつも赤いちょうちんがかかっていますから、すぐわかります。七時にその店の前で待ち合わせることにしました。',
        id: 'Jika berjalan sekitar tiga menit di jalan perbelanjaan, di sisi kiri ada toko jam besar. Silakan belok kiri di sudut tepat setelah toko jam itu. Berjalan sedikit lagi akan terlihat restoran ramen berpapan nama kuning. Di depan restoran selalu tergantung lampion merah sehingga mudah dikenali. Kami sepakat bertemu di depan restoran itu pada pukul tujuh.',
      },
    ],
    questions: [
      {
        questionJp: 'さくら駅の東口を出て、最初にどちらへ曲がりますか。',
        questionId: 'Setelah keluar dari pintu timur Stasiun Sakura, pertama-tama belok ke arah mana?',
        options: [
          '左へ曲がります。',
          '曲がらないでまっすぐ行きます。',
          '駅の後ろへもどります。',
          '右へ曲がります。',
        ],
        optionsId: [
          'Belok ke kiri.',
          'Jalan lurus tanpa berbelok.',
          'Kembali ke belakang stasiun.',
          'Belok ke kanan.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua tertulis 「まず、さくら駅の東口を出て、右のほうへ曲がってください。」 (Pertama, keluar dari pintu timur Stasiun Sakura lalu belok ke arah kanan).',
      },
      {
        questionJp: '大きい時計屋のすぐ先の角をどちらへ曲がりますか。',
        questionId: 'Ke arah mana harus berbelok di sudut tepat setelah toko jam besar?',
        options: [
          '右に曲がります。',
          '左に曲がります。',
          'そのまままっすぐ行きます。',
          '商店街の入口へもどります。',
        ],
        optionsId: [
          'Belok ke kanan.',
          'Belok ke kiri.',
          'Terus berjalan lurus.',
          'Kembali ke pintu masuk jalan perbelanjaan.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga dijelaskan 「その時計屋のすぐ先の角を左に曲がってください。」 (Silakan belok kiri di sudut tepat setelah toko jam itu).',
      },
      {
        questionJp: 'ラーメン屋のかんばんは何色ですか。',
        questionId: 'Apa warna papan nama restoran ramen tersebut?',
        options: [
          '黄色です。',
          '赤色です。',
          '青色です。',
          '白色です。',
        ],
        optionsId: [
          'Kuning.',
          'Merah.',
          'Biru.',
          'Putih.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis 「黄色いかんばんのラーメン屋が見えます。」 (Terlihat restoran ramen berpapan nama kuning). Warna merah adalah warna lampion di depan toko.',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Naik Kapal Menyeberangi Laut ke Pulau Kecil saat Hari Libur',
    titleJp: '休みの日に船で小さい島へ行きます',
    paragraphs: [
      {
        jp: '先週の土曜日、わたしは友だち二人といっしょに小さい島へ遊びに行きました。まず、朝から電車に乗って港の近くの駅へ行きました。駅から港まで歩いて十分ぐらいかかりました。港の切符売り場で往復の船の切符を買いました。船は十時に港を出発します。',
        id: 'Hari Sabtu minggu lalu, saya pergi berwisata ke sebuah pulau kecil bersama dua orang teman. Pertama, sejak pagi kami naik kereta menuju stasiun dekat pelabuhan. Dari stasiun ke pelabuhan memakan waktu sekitar sepuluh menit berjalan kaki. Di loket tiket pelabuhan kami membeli tiket kapal pulang-pergi. Kapal berangkat dari pelabuhan pada pukul sepuluh.',
      },
      {
        jp: 'わたしたちは大きい白い船に乗りました。天気がよかったですから、二階のデッキに座りました。船が動き出すと、海の上の風がとても気持ちよかったです。青い海の上に白い鳥がたくさん飛んでいました。船に三十分ぐらい乗って、十時半に島の港に着きました。',
        id: 'Kami naik kapal besar berwarna putih. Karena cuacanya cerah, kami duduk di dek lantai dua. Ketika kapal mulai bergerak, angin di atas laut terasa sangat sejuk dan nyaman. Di atas laut biru terbang banyak burung putih. Setelah naik kapal sekitar tiga puluh menit, pukul sepuluh lewat tiga puluh kami tiba di pelabuhan pulau.',
      },
      {
        jp: '島の中はとても静かで、車がほとんどありませんでした。わたしたちは港の近くで自転車をかりて、島の道をゆっくり走りました。昼ごはんに港の食堂で新鮮な魚の定食を食べました。午後は海のそばを散歩して、きれいな写真をたくさん撮りました。夕方四時の船に乗って、楽しい一日をおわりました。',
        id: 'Di dalam pulau sangat tenang dan hampir tidak ada mobil. Kami menyewa sepeda di dekat pelabuhan lalu bersepeda santai menyusuri jalan pulau. Untuk makan siang, kami makan paket ikan segar di rumah makan pelabuhan. Pada sore hari kami berjalan-jalan di tepi laut dan mengambil banyak foto indah. Kami naik kapal pukul empat sore dan mengakhiri hari yang menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしたちは港から島まで船でどのぐらいかかりましたか。',
        questionId: 'Berapa lama perjalanan naik kapal dari pelabuhan ke pulau?',
        options: [
          '十分ぐらいかかりました。',
          '二十分ぐらいかかりました。',
          '三十分ぐらいかかりました。',
          '一時間ぐらいかかりました。',
        ],
        optionsId: [
          'Memakan waktu sekitar sepuluh menit.',
          'Memakan waktu sekitar dua puluh menit.',
          'Memakan waktu sekitar tiga puluh menit.',
          'Memakan waktu sekitar satu jam.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua tertulis 「船に三十分ぐらい乗って、十時半に島の港に着きました。」 (Naik kapal sekitar tiga puluh menit, lalu tiba di pelabuhan pulau pukul 10:30).',
      },
      {
        questionJp: 'わたしたちは島の中でどうやって移動しましたか。',
        questionId: 'Bagaimana cara mereka berkeliling di dalam pulau?',
        options: [
          '島の中をバスで走りました。',
          'タクシーをかりました。',
          '電車に乗って回りました。',
          '港の近くでかりた自転車で走りました。',
        ],
        optionsId: [
          'Berkeliling pulau naik bus.',
          'Menyewa taksi.',
          'Berkeliling naik kereta.',
          'Bersepeda dengan sepeda yang disewa di dekat pelabuhan.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga dijelaskan 「わたしたちは港の近くで自転車をかりて、島の道をゆっくり走りました。」 (Kami menyewa sepeda di dekat pelabuhan lalu bersepeda santai di jalan pulau).',
      },
      {
        questionJp: 'わたしたちは何時の船で帰りましたか。',
        questionId: 'Naik kapal pukul berapa mereka pulang?',
        options: [
          '十時半の船です。',
          '夕方四時の船です。',
          '午前十時の船です。',
          '夕方六時の船です。',
        ],
        optionsId: [
          'Kapal pukul sepuluh lewat tiga puluh.',
          'Kapal pukul empat sore.',
          'Kapal pukul sepuluh pagi.',
          'Kapal pukul enam sore.',
        ],
        answerIdx: 1,
        exp: 'Pada kalimat terakhir paragraf ketiga tertulis 「夕方四時の船に乗って、楽しい一日をおわりました。」 (Kami naik kapal pukul empat sore dan mengakhiri hari yang menyenangkan).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Ketinggalan Bus Terakhir dan Pulang Naik Taksi Bersama Teman',
    titleJp: 'さいごのバスにおくれてタクシーで帰りました',
    paragraphs: [
      {
        jp: 'きのうの夜、わたしは友だちのユキさんと駅の近くのレストランで晩ごはんを食べました。久しぶりでしたから、話がとてももりあがりました。気づいたら、もう夜の十時五十分でした。わたしたちの家へ行くさいごのバスは十時四十五分に出ます。いそいでバス停へ行きましたが、もうバスはありませんでした。',
        id: 'Tadi malam saya makan malam bersama teman saya, Yuki, di restoran dekat stasiun. Karena sudah lama tidak bertemu, obrolan kami menjadi sangat seru. Saat tersadar, waktu sudah menunjukkan pukul sepuluh lewat lima puluh malam. Bus terakhir menuju rumah kami berangkat pukul sepuluh lewat empat puluh lima. Kami bergegas pergi ke halte bus, tetapi busnya sudah tidak ada.',
      },
      {
        jp: 'わたしたちの家は同じ方向にあって、駅から歩くと四十分ぐらいかかります。夜は道が暗いですから、歩いて帰るのは少しこわかったです。それで、ユキさんと相談して、いっしょにタクシーに乗ることにしました。駅の前のタクシー乗り場に白いタクシーが三台止まっていました。わたしたちは一番前のタクシーに乗りました。',
        id: 'Rumah kami berada di arah yang sama, dan jika berjalan kaki dari stasiun memakan waktu sekitar empat puluh menit. Karena jalanan gelap pada malam hari, berjalan kaki pulang terasa agak menakutkan. Oleh karena itu, setelah berdiskusi dengan Yuki, kami memutuskan pulang bersama naik taksi. Di pangkalan taksi depan stasiun ada tiga taksi putih yang berhenti. Kami naik taksi yang paling depan.',
      },
      {
        jp: '運転手さんに二人の家の近くの住所を伝えました。夜は道がすいていましたから、タクシーはとても速く走りました。十分ぐらいでまずユキさんの家の前に着きました。そのあと三分ぐらいでわたしの家に着きました。タクシー代は全部で千六百円でしたから、二人で八百円ずつ払いました。',
        id: 'Saya memberi tahu sopir alamat di dekat rumah kami berdua. Karena jalanan lengang pada malam hari, taksi melaju sangat cepat. Dalam sekitar sepuluh menit kami tiba lebih dulu di depan rumah Yuki. Setelah itu sekitar tiga menit kemudian tiba di rumah saya. Karena ongkos taksi seluruhnya seribu enam ratus yen, kami berdua membayar masing-masing delapan ratus yen.',
      },
    ],
    questions: [
      {
        questionJp: 'さいごのバスは何時に出ましたか。',
        questionId: 'Pukul berapa bus terakhir berangkat?',
        options: [
          '十時四十五分に出ました。',
          '十時五十分に出ました。',
          '十時ちょうどに出ました。',
          '十一時に出ました。',
        ],
        optionsId: [
          'Berangkat pukul sepuluh lewat empat puluh lima.',
          'Berangkat pukul sepuluh lewat lima puluh.',
          'Berangkat tepat pukul sepuluh.',
          'Berangkat pukul sebelas.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama tertulis 「わたしたちの家へ行くさいごのバスは十時四十五分に出ます。」 (Bus terakhir menuju rumah kami berangkat pukul 10:45), sedangkan mereka baru sadar pukul 10:50.',
      },
      {
        questionJp: 'わたしたちはどうして歩いて帰りませんでしたか。',
        questionId: 'Mengapa mereka tidak pulang dengan berjalan kaki?',
        options: [
          '強い雨が降っていたからです。',
          '駅から四十分ぐらいかかり、夜は道が暗くて少しこわかったからです。',
          '荷物がとても重かったからです。',
          'ユキさんが足をけがしていたからです。',
        ],
        optionsId: [
          'Karena sedang turun hujan deras.',
          'Karena butuh sekitar empat puluh menit dari stasiun dan jalan malam gelap sehingga agak menakutkan.',
          'Karena barang bawaan sangat berat.',
          'Karena kaki Yuki sedang terluka.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua dijelaskan 「駅から歩くと四十分ぐらいかかります。夜は道が暗いですから、歩いて帰るのは少しこわかったです。」 (Jalan kaki memakan waktu sekitar 40 menit dan jalan malam gelap sehingga agak menakutkan).',
      },
      {
        questionJp: 'わたしはタクシー代をいくら払いましたか。',
        questionId: 'Berapa ongkos taksi yang dibayar penulis?',
        options: [
          '千六百円払いました。',
          '千円払いました。',
          '四百円払いました。',
          '八百円払いました。',
        ],
        optionsId: [
          'Membayar seribu enam ratus yen.',
          'Membayar seribu yen.',
          'Membayar empat ratus yen.',
          'Membayar delapan ratus yen.',
        ],
        answerIdx: 3,
        exp: 'Pada kalimat terakhir paragraf ketiga tertulis 「タクシー代は全部で千六百円でしたから、二人で八百円ずつ払いました。」 (Total ongkos taksi 1.600 yen, jadi mereka berdua membayar masing-masing 800 yen).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Aturan Menyeberang Jalan dan Bersepeda dengan Aman',
    titleJp: '安全に道を渡るルールと自転車のルール',
    paragraphs: [
      {
        jp: 'きょう日本語学校の先生が、日本の交通ルールについて話してくれました。日本は車が道の左側を走ります。ですから、道を渡るときはまず右を見て、それから左もよく見なければなりません。信号が赤のときは、車が来なくても絶対に渡ってはいけません。青になってから、横断歩道をまっすぐ渡ります。',
        id: 'Hari ini guru sekolah bahasa Jepang berbicara kepada kami tentang aturan lalu lintas di Jepang. Di Jepang, mobil melaju di sisi kiri jalan. Oleh karena itu, ketika menyeberang jalan kita harus melihat ke kanan terlebih dahulu, lalu melihat ke kiri dengan baik juga. Saat lampu lalu lintas berwarna merah, meskipun tidak ada mobil yang datang, sama sekali tidak boleh menyeberang. Setelah berubah hijau, barulah menyeberang lurus di zebra cross.',
      },
      {
        jp: '自転車に乗るときのルールもとても大切です。自転車も車と同じように、道の左側を走ります。暗くなったら、かならず自転車のライトをつけなければなりません。ライトをつけないと、車から見えなくてとてもあぶないです。また、雨の日にかさをさしながら自転車に乗ってはいけません。',
        id: 'Aturan saat mengendarai sepeda juga sangat penting. Sepeda pun sama seperti mobil, melaju di sisi kiri jalan. Jika hari mulai gelap, wajib menyalakan lampu sepeda. Jika tidak menyalakan lampu, pengendara mobil tidak bisa melihatnya sehingga sangat berbahaya. Selain itu, pada hari hujan tidak boleh naik sepeda sambil memegang payung.',
      },
      {
        jp: 'さらに、自転車に乗りながら携帯電話を見たり、イヤホンで音楽を聞いたりしてはいけません。後ろから来る車の音が聞こえなくなるからです。雨の日はかさの代わりにレインコートを着ると安全です。先生は「ルールを守って、毎日安全に学校へ来てくださいね。」と言いました。わたしもこれから交通ルールをよく守ろうと思いました。',
        id: 'Lebih lanjut, sambil naik sepeda tidak boleh melihat ponsel ataupun mendengarkan musik dengan earphone. Karena suara mobil yang datang dari belakang menjadi tidak terdengar. Pada hari hujan akan aman jika memakai jas hujan sebagai pengganti payung. Guru berkata, "Patuhilah aturan dan datanglah ke sekolah dengan aman setiap hari, ya." Saya pun berpikir mulai sekarang akan mematuhi aturan lalu lintas dengan baik.',
      },
    ],
    questions: [
      {
        questionJp: '日本では、車と自転車は道のどちら側を走りますか。',
        questionId: 'Di Jepang, mobil dan sepeda melaju di sisi jalan yang mana?',
        options: [
          '道の右側を走ります。',
          '道のまん中を走ります。',
          '道の左側を走ります。',
          '車は左側で、自転車は右側を走ります。',
        ],
        optionsId: [
          'Melaju di sisi kanan jalan.',
          'Melaju di tengah jalan.',
          'Melaju di sisi kiri jalan.',
          'Mobil di sisi kiri dan sepeda di sisi kanan.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama dan kedua tertulis 「日本は車が道の左側を走ります。」 dan 「自転車も車と同じように、道の左側を走ります。」 (Baik mobil maupun sepeda melaju di sisi kiri jalan).',
      },
      {
        questionJp: '自転車に乗るとき、してはいけないことはどれですか。',
        questionId: 'Manakah hal yang TIDAK boleh dilakukan saat naik sepeda?',
        options: [
          '暗くなったらライトをつけます。',
          '雨の日にレインコートを着ます。',
          '道の左側を走ります。',
          'かさをさしながら自転車に乗ります。',
        ],
        optionsId: [
          'Menyalakan lampu saat hari mulai gelap.',
          'Memakai jas hujan pada hari hujan.',
          'Melaju di sisi kiri jalan.',
          'Naik sepeda sambil memegang payung.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua dijelaskan 「雨の日にかさをさしながら自転車に乗ってはいけません。」 (Pada hari hujan tidak boleh naik sepeda sambil memegang payung).',
      },
      {
        questionJp: 'どうして自転車に乗りながらイヤホンで音楽を聞いてはいけませんか。',
        questionId: 'Mengapa tidak boleh mendengarkan musik dengan earphone sambil naik sepeda?',
        options: [
          '後ろから来る車の音が聞こえなくなるからです。',
          '自転車のライトが消えてしまうからです。',
          'イヤホンがすぐこわれてしまうからです。',
          '学校におくれてしまうからです。',
        ],
        optionsId: [
          'Karena suara mobil yang datang dari belakang menjadi tidak terdengar.',
          'Karena lampu sepeda akan padam.',
          'Karena earphone akan cepat rusak.',
          'Karena akan terlambat ke sekolah.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis 「イヤホンで音楽を聞いたりしてはいけません。後ろから来る車の音が聞こえなくなるからです。」 (Karena suara mobil yang datang dari belakang menjadi tidak terdengar).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Mencari Gedung di Sisi Barat Taman Menggunakan Peta Ponsel',
    titleJp: 'スマホの地図で公園の西のビルをさがします',
    paragraphs: [
      {
        jp: 'きょうの午後、わたしはあおば公園の近くにある文化センターへ行く予定がありました。そこで日本語の交流会があるからです。あおば公園には行ったことがありますが、文化センターは初めてでした。駅を出てから、わたしは携帯電話の地図アプリをひらきました。画面に「文化センター」と入力して場所を調べました。',
        id: 'Sore hari ini saya berencana pergi ke pusat kebudayaan yang berada di dekat Taman Aoba. Sebab di sana ada acara pertukaran budaya bahasa Jepang. Saya sudah pernah pergi ke Taman Aoba, tetapi ini pertama kalinya ke pusat kebudayaan. Setelah keluar dari stasiun, saya membuka aplikasi peta di ponsel. Saya mengetikkan "Pusat Kebudayaan" di layar untuk mencari lokasinya.',
      },
      {
        jp: '地図を見ると、文化センターはあおば公園の西側にありました。駅から公園の入口まで歩いて五分ぐらいです。わたしはまず公園の南の門から中へ入りました。公園の中には大きい池があって、子どもたちが楽しそうに遊んでいました。地図の青い点を見ながら、池の横を通って西のほうへ歩きました。',
        id: 'Saat melihat peta, pusat kebudayaan terletak di sisi barat Taman Aoba. Dari stasiun ke pintu masuk taman sekitar lima menit berjalan kaki. Pertama saya masuk melalui gerbang selatan taman. Di dalam taman ada kolam besar, dan anak-anak sedang bermain dengan gembira. Sambil melihat titik biru di peta, saya berjalan melewati samping kolam menuju arah barat.',
      },
      {
        jp: '公園の西の出口を出ると、すぐ前に広い道がありました。その道の向こう側に、ガラスの大きい新しいビルが見えました。地図の写真と同じビルでしたから、すぐにわかりました。横断歩道を渡って、そのビルの三階へ行きました。携帯電話の地図のおかげで、迷わないで十分で着くことができました。',
        id: 'Begitu keluar dari pintu keluar barat taman, tepat di depan ada jalan yang lebar. Di seberang jalan itu terlihat sebuah gedung baru dengan kaca yang besar. Karena gedungnya sama dengan foto di peta, saya langsung mengenalinya. Saya menyeberangi zebra cross lalu naik ke lantai tiga gedung tersebut. Berkat peta di ponsel, saya bisa tiba dalam sepuluh menit tanpa tersesat.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはどうして文化センターへ行きましたか。',
        questionId: 'Mengapa penulis pergi ke pusat kebudayaan?',
        options: [
          '友だちと公園で遊ぶからです。',
          'そこで日本語の交流会があるからです。',
          '新しい携帯電話を買うからです。',
          '大きい池の写真を撮るからです。',
        ],
        optionsId: [
          'Karena akan bermain di taman bersama teman.',
          'Karena di sana ada acara pertukaran budaya bahasa Jepang.',
          'Karena akan membeli ponsel baru.',
          'Karena akan memotret kolam besar.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「文化センターへ行く予定がありました。そこで日本語の交流会があるからです。」 (Karena di sana ada acara pertukaran budaya bahasa Jepang).',
      },
      {
        questionJp: '文化センターはあおば公園のどちら側にありましたか。',
        questionId: 'Di sisi manakah Taman Aoba lokasi pusat kebudayaan tersebut?',
        options: [
          '東側にありました。',
          '南側にありました。',
          '西側にありました。',
          '北側にありました。',
        ],
        optionsId: [
          'Di sisi timur.',
          'Di sisi selatan.',
          'Di sisi barat.',
          'Di sisi utara.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua dijelaskan 「地図を見ると、文化センターはあおば公園の西側にありました。」 (Saat melihat peta, pusat kebudayaan terletak di sisi barat Taman Aoba).',
      },
      {
        questionJp: 'わたしはどのぐらいの時間で文化センターに着きましたか。',
        questionId: 'Dalam waktu berapa lama penulis tiba di pusat kebudayaan?',
        options: [
          '三分で着きました。',
          '五分で着きました。',
          '十五分で着きました。',
          '十分で着きました。',
        ],
        optionsId: [
          'Tiba dalam tiga menit.',
          'Tiba dalam lima menit.',
          'Tiba dalam lima belas menit.',
          'Tiba dalam sepuluh menit.',
        ],
        answerIdx: 3,
        exp: 'Pada kalimat terakhir paragraf ketiga tertulis 「携帯電話の地図のおかげで、迷わないで十分で着くことができました。」 (Berkat peta ponsel, bisa tiba dalam sepuluh menit tanpa tersesat). Lima menit adalah jarak dari stasiun ke pintu masuk taman.',
      },
    ],
    level: 'hard',
  },
];
