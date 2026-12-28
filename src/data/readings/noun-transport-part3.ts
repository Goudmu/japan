import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_TRANSPORT_PART3: QuizReadingRaw[] = [
  {
    title: 'Mencari Kacamata Ayah di Dalam Kamar',
    titleJp: '父のめがねをさがしました',
    paragraphs: [
      {
        jp: '日曜日の朝、父が「めがねがない」と言いました。父はいつもへやで新聞を読むときにめがねをかけます。わたしは父といっしょにへやの中をさがしました。まず、大きいテーブルの上を見ました。でも、テーブルの上には新聞とコップしかありませんでした。',
        id: 'Pada Minggu pagi, ayah berkata "kacamatanya tidak ada". Ayah selalu memakai kacamata saat membaca koran di kamar. Saya mencari di dalam kamar bersama ayah. Pertama, saya melihat di atas meja besar. Namun, di atas meja hanya ada koran dan gelas.',
      },
      {
        jp: 'つぎに、わたしはテーブルの下を見ました。テーブルの下には小さなかばんがありました。かばんの中もあけて見ましたが、めがねはありませんでした。父は本棚の前と後ろを見ました。わたしはいすの横と、テレビと本棚の間も見ましたが、見つかりませんでした。',
        id: 'Berikutnya, saya melihat di bawah meja. Di bawah meja ada sebuah tas kecil. Saya juga membuka dan melihat ke dalam tas, tetapi kacamatanya tidak ada. Ayah melihat di depan dan belakang rak buku. Saya juga melihat di samping kursi dan di antara televisi dan rak buku, tetapi tidak ditemukan.',
      },
      {
        jp: 'そのとき、母がへやへ入ってきました。母は「さっき、台所のテーブルにありましたよ」と言いました。わたしはすぐ隣の台所へ行きました。すると、めがねは小さいはこの横におかれていました。父は「ありがとう」と言って、とてもよろこびました。',
        id: 'Saat itu, ibu masuk ke kamar. Ibu berkata "tadi ada di meja dapur lho". Saya segera pergi ke dapur yang ada di sebelah. Ternyata, kacamata itu diletakkan di samping kotak kecil. Ayah berkata "terima kasih" dan merasa sangat senang.',
      },
    ],
    questions: [
      {
        questionJp: 'へやの大きいテーブルの上に何がありましたか。',
        questionId: 'Apa yang ada di atas meja besar di kamar?',
        options: [
          'めがねと本がありました。',
          '新聞とコップがありました。',
          '小さなかばんがありました。',
          '小さいはこがありました。',
        ],
        optionsId: [
          'Ada kacamata dan buku.',
          'Ada koran dan gelas.',
          'Ada tas kecil.',
          'Ada kotak kecil.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「テーブルの上には新聞とコップしかありませんでした。」 (Di atas meja hanya ada koran dan gelas).',
      },
      {
        questionJp: '父はどこをさがしましたか。',
        questionId: 'Di mana ayah mencari?',
        options: [
          'テーブルの下とかばんの中をさがしました。',
          'いすの横とテレビの間をさがしました。',
          '本棚の前と後ろをさがしました。',
          '隣の台所をさがしました。',
        ],
        optionsId: [
          'Mencari di bawah meja dan di dalam tas.',
          'Mencari di samping kursi dan di antara televisi.',
          'Mencari di depan dan belakang rak buku.',
          'Mencari di dapur sebelah.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua disebutkan 「父は本棚の前と後ろを見ました。」 (Ayah melihat di depan dan belakang rak buku).',
      },
      {
        questionJp: '父のめがねはどこにありましたか。',
        questionId: 'Di mana kacamata ayah ditemukan?',
        options: [
          '台所の小さいはこの横にありました。',
          'へやの本棚の後ろにありました。',
          'テーブルの下のかばんの中にありました。',
          'テレビと本棚の間にありました。',
        ],
        optionsId: [
          'Ada di samping kotak kecil di dapur.',
          'Ada di belakang rak buku di kamar.',
          'Ada di dalam tas di bawah meja.',
          'Ada di antara televisi dan rak buku.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga dijelaskan bahwa ibu memberi tahu kacamata ada di dapur, lalu penulis ke dapur sebelah dan menemukan 「めがねは小さいはこの横におかれていました。」 (kacamata diletakkan di samping kotak kecil).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Berwisata ke Pantai Utara dengan Mobil dan Kapal',
    titleJp: '車と船で北の海へ行きました',
    paragraphs: [
      {
        jp: '先月の休みに、わたしたちは家族で北の海へ旅行しました。朝八時に父の車で家を出ました。わたしの家は町の南にありますから、北の港まで一時間ぐらいかかりました。道はすいていて、とても走りやすかったです。車の窓からきれいな山や川が見えました。',
        id: 'Pada hari libur bulan lalu, kami sekeluarga berwisata ke laut di utara. Pukul delapan pagi kami keluar rumah dengan mobil ayah. Karena rumah saya berada di selatan kota, sampai ke pelabuhan utara memakan waktu sekitar satu jam. Jalannya sepi sehingga sangat mudah dilewati. Dari jendela mobil terlihat gunung dan sungai yang indah.',
      },
      {
        jp: '九時ごろに港に着きました。父は港の近くの広い駐車場に車を止めました。それから、みんなで白い大きい船に乗りました。船は港から東の小さい島へ向かいました。船の外に出ると、海のかぜがとても気持ちよかったです。',
        id: 'Sekitar pukul sembilan kami tiba di pelabuhan. Ayah memarkir mobil di tempat parkir luas di dekat pelabuhan. Setelah itu, kami semua naik kapal besar berwarna putih. Kapal menuju pulau kecil di sebelah timur dari pelabuhan. Saat keluar ke bagian luar kapal, angin laut terasa sangat menyegarkan.',
      },
      {
        jp: '島に着いてから、わたしたちは港の前の店で昼ごはんを食べました。その店の隣に小さいおみやげ屋がありました。母はそこで家族の友だちにおかしを買いました。午後三時の船で港へ帰って、また車で家へ戻りました。車と船の旅行はとても楽しかったです。',
        id: 'Setelah tiba di pulau, kami makan siang di restoran di depan pelabuhan. Di sebelah restoran itu ada toko oleh-oleh kecil. Ibu membeli kue untuk teman keluarga di sana. Dengan kapal pukul tiga sore kami kembali ke pelabuhan, lalu pulang ke rumah dengan mobil lagi. Wisata dengan mobil dan kapal sangat menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: '家から北の港までどのぐらいかかりましたか。',
        questionId: 'Berapa lama waktu dari rumah sampai pelabuhan utara?',
        options: [
          '三十分ぐらいかかりました。',
          '一時間ぐらいかかりました。',
          '二時間ぐらいかかりました。',
          '三時間ぐらいかかりました。',
        ],
        optionsId: [
          'Memakan waktu sekitar tiga puluh menit.',
          'Memakan waktu sekitar satu jam.',
          'Memakan waktu sekitar dua jam.',
          'Memakan waktu sekitar tiga jam.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama tertulis 「北の港まで一時間ぐらいかかりました。」 (Sampai ke pelabuhan utara memakan waktu sekitar satu jam).',
      },
      {
        questionJp: '白い大きい船は港からどちらのほうへ行きましたか。',
        questionId: 'Ke arah mana kapal putih besar itu pergi dari pelabuhan?',
        options: [
          '南の島へ行きました。',
          '西の島へ行きました。',
          '北の島へ行きました。',
          '東の島へ行きました。',
        ],
        optionsId: [
          'Pergi ke pulau di selatan.',
          'Pergi ke pulau di barat.',
          'Pergi ke pulau di utara.',
          'Pergi ke pulau di timur.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua dijelaskan 「船は港から東の小さい島へ向かいました。」 (Kapal menuju pulau kecil di sebelah timur dari pelabuhan).',
      },
      {
        questionJp: '母はどこでおかしを買いましたか。',
        questionId: 'Di mana ibu membeli kue?',
        options: [
          '港の前の店の隣にあるおみやげ屋で買いました。',
          '港の近くの駐車場で買いました。',
          '白い大きい船の中で買いました。',
          '町の南にある小さい店で買いました。',
        ],
        optionsId: [
          'Membeli di toko oleh-oleh yang ada di sebelah restoran depan pelabuhan.',
          'Membeli di tempat parkir dekat pelabuhan.',
          'Membeli di dalam kapal putih besar.',
          'Membeli di toko kecil di selatan kota.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga disebutkan 「港の前の店で昼ごはんを食べました。その店の隣に小さいおみやげ屋がありました。母はそこで家族の友だちにおかしを買いました。」 (Makan siang di restoran depan pelabuhan, di sebelahnya ada toko oleh-oleh kecil, dan ibu membeli kue di sana).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Berangkat Lebih Pagi Naik Kereta Bawah Tanah Baru',
    titleJp: '新しい地下鉄で学校へ行きます',
    paragraphs: [
      {
        jp: 'わたしは高校生のたけしです。先月、わたしの家の近くに新しい地下鉄の駅ができました。前は毎日自転車で学校へ行っていましたが、三十分かかりました。新しい地下鉄に乗ると、十五分で学校の近くに着きます。雨の日もぬれませんから、とても便利です。',
        id: 'Saya Takeshi, seorang siswa SMA. Bulan lalu, sebuah stasiun kereta bawah tanah baru selesai dibangun di dekat rumah saya. Sebelumnya saya setiap hari pergi ke sekolah naik sepeda, tetapi memakan waktu tiga puluh menit. Jika naik kereta bawah tanah baru, dalam lima belas menit sudah tiba di dekat sekolah. Pada hari hujan pun tidak basah, jadi sangat praktis.',
      },
      {
        jp: '毎日朝七時四十分に家を出ます。家を出て右へ曲がって、五分ぐらい歩くと新しい駅があります。駅の入り口は大きいスーパーの横にあります。わたしはそこで地下鉄に乗って、西のほうへ四つ目の駅で降ります。朝の地下鉄は少しこんでいますが、とても静かできれいです。',
        id: 'Setiap hari saya keluar rumah pukul tujuh lewat empat puluh pagi. Keluar rumah lalu belok kanan, dan setelah berjalan sekitar lima menit ada stasiun baru. Pintu masuk stasiun ada di samping supermarket besar. Saya naik kereta bawah tanah di sana, lalu turun di stasiun keempat ke arah barat. Kereta bawah tanah pagi agak ramai, tetapi sangat tenang dan bersih.',
      },
      {
        jp: '駅の北口から外に出て、左へまっすぐ歩きます。道の右側に小さい本屋があります。その本屋の後ろにわたしの学校があります。駅から学校まで歩いて三分ぐらいです。早く着きますから、授業の前に友だちとゆっくり話せます。',
        id: 'Saya keluar melalui pintu utara stasiun, lalu berjalan lurus ke kiri. Di sisi kanan jalan ada toko buku kecil. Di belakang toko buku itu ada sekolah saya. Dari stasiun ke sekolah berjalan kaki sekitar tiga menit. Karena tiba lebih cepat, sebelum pelajaran saya bisa mengobrol dengan santai bersama teman.',
      },
    ],
    questions: [
      {
        questionJp: 'たけしさんは前、毎日どうやって学校へ行っていましたか。',
        questionId: 'Sebelumnya, bagaimana cara Takeshi pergi ke sekolah setiap hari?',
        options: [
          'バスで行っていました。',
          '電車で行っていました。',
          '自転車で行っていました。',
          '歩いて行っていました。',
        ],
        optionsId: [
          'Pergi naik bus.',
          'Pergi naik kereta listrik.',
          'Pergi naik sepeda.',
          'Pergi dengan berjalan kaki.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama tertulis 「前は毎日自転車で学校へ行っていましたが、三十分かかりました。」 (Sebelumnya saya setiap hari pergi ke sekolah naik sepeda).',
      },
      {
        questionJp: '新しい駅の入り口はどこにありますか。',
        questionId: 'Di mana letak pintu masuk stasiun baru?',
        options: [
          '小さい本屋の後ろにあります。',
          '大きいスーパーの横にあります。',
          '学校の北口の前にあります。',
          'たけしさんの家の隣にあります。',
        ],
        optionsId: [
          'Di belakang toko buku kecil.',
          'Di samping supermarket besar.',
          'Di depan pintu utara sekolah.',
          'Di sebelah rumah Takeshi.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua dijelaskan 「駅の入り口は大きいスーパーの横にあります。」 (Pintu masuk stasiun ada di samping supermarket besar).',
      },
      {
        questionJp: 'たけしさんの学校はどこにありますか。',
        questionId: 'Di mana letak sekolah Takeshi?',
        options: [
          '大きいスーパーの後ろにあります。',
          '駅の南口の前にあります。',
          '道の左側にある本屋の前にあります。',
          '道の右側にある小さい本屋の後ろにあります。',
        ],
        optionsId: [
          'Di belakang supermarket besar.',
          'Di depan pintu selatan stasiun.',
          'Di depan toko buku di sisi kiri jalan.',
          'Di belakang toko buku kecil di sisi kanan jalan.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga tertulis 「道の右側に小さい本屋があります。その本屋の後ろにわたしの学校があります。」 (Di sisi kanan jalan ada toko buku kecil. Di belakang toko buku itu ada sekolah saya).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Menjemput Teman dari Stasiun Naik Taksi',
    titleJp: 'タクシーで友だちをむかえに行きました',
    paragraphs: [
      {
        jp: '先週の土曜日に、大阪から友だちのケンさんがあそびに来ました。ケンさんは大きいスーツケースを二つ持って新幹線で来ました。駅はわたしの家から少し遠いです。いつもはバスで駅へ行きます。でも、荷物が重いですから、その日はタクシーでむかえに行くことにしました。',
        id: 'Pada hari Sabtu minggu lalu, teman saya Ken datang berkunjung dari Osaka. Ken datang naik Shinkansen membawa dua koper besar. Stasiun agak jauh dari rumah saya. Biasanya saya pergi ke stasiun dengan bus. Namun, karena barang bawaannya berat, hari itu saya memutuskan pergi menjemput dengan taksi.',
      },
      {
        jp: '午後二時にわたしは駅の西口でケンさんと会いました。それから、駅の前のタクシー乗り場へ歩きました。運よくすぐタクシーに乗ることができました。運転手さんが大きいスーツケースを車の後ろに入れてくれました。わたしとケンさんは後ろのせきに並んで座りました。',
        id: 'Pukul dua siang saya bertemu Ken di pintu barat stasiun. Setelah itu, kami berjalan ke pangkalan taksi di depan stasiun. Beruntung kami bisa langsung naik taksi. Pak sopir memasukkan koper besar ke bagian belakang mobil. Saya dan Ken duduk berdampingan di kursi belakang.',
      },
      {
        jp: 'タクシーは広い道を東へまっすぐ走りました。二つ目の交差点を右に曲がって、五分ぐらいでわたしの家に着きました。タクシーの中はとてもすずしくて、十五分ぐらいで楽に着きました。ケンさんは「駅までむかえに来てくれてありがとう」と言いました。夜はいっしょにおいしいカレーを食べました。',
        id: 'Taksi melaju lurus ke arah timur di jalan yang lebar. Belok kanan di persimpangan kedua, dan dalam sekitar lima menit kami tiba di rumah saya. Di dalam taksi sangat sejuk, dan dalam sekitar lima belas menit kami tiba dengan nyaman. Ken berkata "terima kasih sudah datang menjemput ke stasiun". Malamnya kami makan kari enak bersama.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてわたしはタクシーでケンさんをむかえに行きましたか。',
        questionId: 'Mengapa penulis pergi menjemput Ken dengan taksi?',
        options: [
          'ケンさんの荷物が重いからです。',
          '雨が強く降っていたからです。',
          'バスがもうなかったからです。',
          '駅が家のすぐ近くにあるからです。',
        ],
        optionsId: [
          'Karena barang bawaan Ken berat.',
          'Karena hujan turun dengan deras.',
          'Karena bus sudah tidak ada lagi.',
          'Karena stasiun ada tepat di dekat rumah.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama dijelaskan 「でも、荷物が重いですから、その日はタクシーでむかえに行くことにしました。」 (Namun, karena barang bawaannya berat, hari itu saya memutuskan menjemput dengan taksi).',
      },
      {
        questionJp: '運転手さんは大きいスーツケースをどこに入れましたか。',
        questionId: 'Di mana pak sopir meletakkan koper besar?',
        options: [
          '前のせきに入れました。',
          '後ろのせきの間に入れました。',
          '車の後ろに入れました。',
          '駅のロッカーに入れました。',
        ],
        optionsId: [
          'Memasukkan ke kursi depan.',
          'Memasukkan di antara kursi belakang.',
          'Memasukkan ke bagian belakang mobil.',
          'Memasukkan ke loker stasiun.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua tertulis 「運転手さんが大きいスーツケースを車の後ろに入れてくれました。」 (Pak sopir memasukkan koper besar ke bagian belakang mobil).',
      },
      {
        questionJp: 'タクシーで駅から家までどのぐらいかかりましたか。',
        questionId: 'Berapa lama waktu dari stasiun ke rumah dengan taksi?',
        options: [
          '五分ぐらいかかりました。',
          '十五分ぐらいかかりました。',
          '二十分ぐらいかかりました。',
          '三十分ぐらいかかりました。',
        ],
        optionsId: [
          'Memakan waktu sekitar lima menit.',
          'Memakan waktu sekitar lima belas menit.',
          'Memakan waktu sekitar dua puluh menit.',
          'Memakan waktu sekitar tiga puluh menit.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga disebutkan 「十五分ぐらいで楽に着きました。」 (Tiba dengan nyaman dalam sekitar lima belas menit). Lima menit adalah waktu setelah belok kanan di persimpangan kedua.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Mengatur Letak Barang di Kamar Baru',
    titleJp: '新しいへやにものをならべました',
    paragraphs: [
      {
        jp: 'きのう、わたしは新しいアパートにひっこしました。へやは二階にあって、南に大きい窓があります。窓の外には小さい公園と緑の木が見えます。きょうは朝から、へやの中に家具や本をきれいにならべました。まず、大きいベッドを窓の左におきました。',
        id: 'Kemarin saya pindah ke apartemen baru. Kamarnya berada di lantai dua dan memiliki jendela besar di sebelah selatan. Di luar jendela terlihat taman kecil dan pohon-pohon hijau. Hari ini sejak pagi, saya menata perabotan dan buku dengan rapi di dalam kamar. Pertama, saya meletakkan tempat tidur besar di sebelah kiri jendela.',
      },
      {
        jp: 'つぎに、勉強のつくえを窓の右におきました。つくえの上にはパソコンと小さい時計をおきました。つくえの下にはごみをすてる小さいはこをおきました。本棚はベッドとつくえの間におきましたから、本をすぐ取ることができます。本棚の中には日本語の辞書とノートをたくさん入れました。',
        id: 'Berikutnya, saya meletakkan meja belajar di sebelah kanan jendela. Di atas meja saya meletakkan komputer dan jam kecil. Di bawah meja saya meletakkan kotak kecil untuk membuang sampah. Karena rak buku saya letakkan di antara tempat tidur dan meja, saya bisa segera mengambil buku. Di dalam rak buku saya memasukkan banyak kamus bahasa Jepang dan buku catatan.',
      },
      {
        jp: 'さいごに、ドアの横に小さいかばんかけをおきました。かばんやぼうしをそこにかけて、とても使いやすくなりました。隣のへやの人もとても親切で、さっきあいさつをしました。新しいへやは明るくてきれいですから、毎日ここで楽しく勉強したいです。あしたは自転車で近くのスーパーへ買い物に行くつもりです。',
        id: 'Terakhir, saya meletakkan gantungan tas kecil di samping pintu. Dengan menggantung tas dan topi di sana, jadi sangat mudah digunakan. Orang di kamar sebelah juga sangat ramah, dan tadi kami sudah saling menyapa. Karena kamar baru terang dan bersih, setiap hari saya ingin belajar dengan senang di sini. Besok saya berencana pergi berbelanja ke supermarket dekat sini naik sepeda.',
      },
    ],
    questions: [
      {
        questionJp: '新しいへやの窓の外に何が見えますか。',
        questionId: 'Apa yang terlihat di luar jendela kamar baru?',
        options: [
          '大きい駅と電車が見えます。',
          '広い川と橋が見えます。',
          '近くのスーパーが見えます。',
          '小さい公園と緑の木が見えます。',
        ],
        optionsId: [
          'Terlihat stasiun besar dan kereta.',
          'Terlihat sungai lebar dan jembatan.',
          'Terlihat supermarket dekat sini.',
          'Terlihat taman kecil dan pohon hijau.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf pertama tertulis 「窓の外には小さい公園と緑の木が見えます。」 (Di luar jendela terlihat taman kecil dan pohon-pohon hijau).',
      },
      {
        questionJp: '本棚はどこにおきましたか。',
        questionId: 'Di mana rak buku diletakkan?',
        options: [
          'ベッドとつくえの間におきました。',
          'ドアの横におきました。',
          'つくえの下におきました。',
          '窓の左におきました。',
        ],
        optionsId: [
          'Diletakkan di antara tempat tidur dan meja.',
          'Diletakkan di samping pintu.',
          'Diletakkan di bawah meja.',
          'Diletakkan di sebelah kiri jendela.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua dijelaskan 「本棚はベッドとつくえの間におきましたから、本をすぐ取ることができます。」 (Rak buku diletakkan di antara tempat tidur dan meja).',
      },
      {
        questionJp: 'あした、わたしは何で近くのスーパーへ行きますか。',
        questionId: 'Besok, penulis akan pergi ke supermarket dekat sini naik apa?',
        options: [
          '歩いて行きます。',
          'バスで行きます。',
          '自転車で行きます。',
          '地下鉄で行きます。',
        ],
        optionsId: [
          'Pergi dengan berjalan kaki.',
          'Pergi naik bus.',
          'Pergi naik sepeda.',
          'Pergi naik kereta bawah tanah.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga disebutkan 「あしたは自転車で近くのスーパーへ買い物に行くつもりです。」 (Besok saya berencana pergi berbelanja ke supermarket dekat sini naik sepeda).',
      },
    ],
    level: 'easy',
  },
];
