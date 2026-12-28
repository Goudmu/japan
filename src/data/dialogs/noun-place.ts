import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_PLACE: QuizDialogRaw[] = [
  {
    title: 'Menanyakan Letak Toilet',
    lines: [
      { speaker: 'A', jp: 'すみません、ちょっといいですか。___1___ は どこですか。', id: 'Permisi, boleh sebentar? Toilet ada di mana ya?' },
      { speaker: 'B', jp: 'あそこです。二階の 教室の ___2___ に ありますよ。', id: 'Di sebelah sana. Ada di sebelah ruang kelas lantai dua lho.' },
      { speaker: 'A', jp: '階段を 上がって、右ですか、左ですか。', id: 'Naik tangga, lalu ke kanan atau ke kiri?' },
      { speaker: 'B', jp: '上がって 左に 曲がると、すぐに 見えます。', id: 'Setelah naik belok kiri, akan langsung terlihat.' },
      { speaker: 'A', jp: '分かりました。どうも ___3___ ございます。', id: 'Baik, mengerti. Terima kasih banyak.' },
      { speaker: 'B', jp: 'いいえ、どういたしまして。', id: 'Sama-sama.' }
    ],
    answers: ['お手洗い', '隣', 'ありがとう'],
    distractors: ['病院', '中'],
    exp: '(1) お手洗い (おてあらい) = toilet. (2) 教室の隣に = di sebelah ruang kelas. (3) ありがとうございます = terima kasih banyak.',
    level: 'easy',
  },
  {
    title: 'Meminjam Buku di Perpustakaan',
    lines: [
      { speaker: 'A', jp: '授業が 終わりましたね。今から どこへ 行きますか。', id: 'Pelajaran sudah selesai ya. Mulai sekarang mau pergi ke mana?' },
      { speaker: 'B', jp: '今から ___1___ へ 行きます。日本語の 本を 探したいんです。', id: 'Mulai sekarang saya pergi ke perpustakaan. Saya ingin mencari buku bahasa Jepang.' },
      { speaker: 'A', jp: 'ここで 一緒に 勉強しませんか。この 教室も 静か ___2___ よ。', id: 'Tidakkah belajar bersama di sini? Ruang kelas ini juga tenang lho.' },
      { speaker: 'B', jp: 'そうですね。じゃあ、先に 本を ___3___ から、また ここへ 来ます。', id: 'Benar juga. Kalau begitu, setelah meminjam buku dulu, saya datang ke sini lagi.' },
      { speaker: 'A', jp: '分かりました。ここで 待っていますね。', id: 'Baik. Saya tunggu di sini ya.' },
      { speaker: 'B', jp: 'はい、すぐ 戻りますから、少し 待って くださいね。', id: 'Baik, saya akan segera kembali, jadi tolong tunggu sebentar ya.' }
    ],
    answers: ['図書館', 'です', '借りて'],
    distractors: ['交番', '貸して'],
    exp: '(1) 図書館 (としょかん) = perpustakaan. (2) Kata Sifat な (静か) + ですよ. (3) 借りてから = setelah meminjam.',
    level: 'medium',
  },
  {
    title: 'Belanja di Supermarket',
    lines: [
      { speaker: 'A', jp: 'その 新鮮な 野菜は 駅の 近くの ___1___ で 買いましたか。', id: 'Apakah kamu membeli sayuran segar itu di supermarket dekat stasiun?' },
      { speaker: 'B', jp: 'はい。あの 店は 安くて ___2___ ですよ。夜 遅くまで 開いています。', id: 'Ya. Toko itu murah dan praktis lho. Buka sampai larut malam.' },
      { speaker: 'A', jp: 'それは いいですね！ 肉や 魚も 売っていますか。', id: 'Bagus sekali ya! Apakah menjual daging dan ikan juga?' },
      { speaker: 'B', jp: 'ええ、何でもありますよ。パンも とても 美味しいです。', id: 'Ya, apa saja ada lho. Rotinya juga sangat enak.' },
      { speaker: 'A', jp: 'ここから 歩いて ___3___ ぐらいですか。私も 行って みたいです。', id: 'Dari sini jalan kaki sekitar berapa menit? Saya juga ingin mencoba pergi.' },
      { speaker: 'B', jp: '歩いて 七分ぐらいですよ。今度 一緒に 行きましょう。', id: 'Jalan kaki sekitar tujuh menit lho. Lain kali ayo pergi bersama.' }
    ],
    answers: ['スーパー', '便利', '何分'],
    distractors: ['ホテル', '不便'],
    exp: '(1) スーパー = supermarket. (2) 便利 (べんり) = praktis/nyaman. (3) 何分ぐらい = sekitar berapa menit.',
    level: 'hard',
  },
  {
    title: 'Bertamu ke Rumah Teman',
    lines: [
      { speaker: 'A', jp: 'いらっしゃい！ どうぞ。___1___ で 靴を 脱いで ください。', id: 'Selamat datang! Silakan. Tolong lepas sepatu di pintu masuk.' },
      { speaker: 'B', jp: 'おじゃまします。わあ、明るくて きれいな ___2___ ですね。', id: 'Permisi (masuk rumah). Wah, ruangan yang terang dan bersih ya.' },
      { speaker: 'A', jp: 'ありがとうございます。庭の 花も ここから よく 見えますよ。', id: 'Terima kasih. Bunga di halaman juga terlihat jelas dari sini lho.' },
      { speaker: 'B', jp: '本当ですね！ とても 静かで いい 場所ですね。', id: 'Benar juga! Tempat yang sangat tenang dan bagus ya.' },
      { speaker: 'A', jp: 'どうぞ ここに ___3___ ください。今、お茶を 入れますね。', id: 'Silakan duduk di sini. Sekarang saya buatkan teh ya.' },
      { speaker: 'B', jp: 'ありがとうございます。いただきます。', id: 'Terima kasih. Saya terima minumannya.' }
    ],
    answers: ['玄関', '部屋', '座って'],
    distractors: ['公園', '立って'],
    exp: '(1) 玄関 (げんかん) = pintu masuk rumah. (2) 部屋 (へや) = kamar/ruangan. (3) 座ってください = tolong duduk.',
    level: 'easy',
  },
  {
    title: 'Menuju Bank & Kantor Pos',
    lines: [
      { speaker: 'A', jp: 'すみません、この 近くに 銀行は ___1___ ですか。', id: 'Permisi, di dekat sini bank ada di mana?' },
      { speaker: 'B', jp: 'この ___2___ を 真っ直ぐ 行くと、大きい 交差点の 右に あります。', id: 'Kalau jalan lurus di jalan ini, ada di sebelah kanan perempatan besar.' },
      { speaker: 'A', jp: '歩いて どのぐらい かかりますか。', id: 'Jalan kaki kira-kira butuh berapa lama?' },
      { speaker: 'B', jp: '五分ぐらいです。すぐ そこですよ。', id: 'Sekitar lima menit. Dekat sekali kok.' },
      { speaker: 'A', jp: '手紙も 出したいんですが、郵便局も 近くに ___3___ か。', id: 'Saya juga ingin mengirim surat, apakah kantor pos juga ada di dekat situ?' },
      { speaker: 'B', jp: 'はい、銀行の すぐ 隣に ありますよ。', id: 'Ya, ada tepat di sebelah bank lho.' }
    ],
    answers: ['どこ', '道', 'あります'],
    distractors: ['どれ', 'います'],
    exp: '(1) どこ = di mana. (2) 道 (みち) = jalan. (3) Keberadaan bangunan (郵便局) memakai あります.',
    level: 'easy',
  },
  {
    title: 'Menonton Film di Bioskop',
    lines: [
      { speaker: 'A', jp: '昨日の 夜、友達と 駅の 前の ___1___ へ 行きました。', id: 'Tadi malam saya pergi ke bioskop depan stasiun bersama teman.' },
      { speaker: 'B', jp: 'いいですね！ どんな 映画を 見ましたか。', id: 'Bagus ya! Menonton film seperti apa?' },
      { speaker: 'A', jp: '日本の 古い 映画です。少し 長かったですが、とても ___2___ です。', id: 'Film lama Jepang. Agak panjang, tapi sangat menarik.' },
      { speaker: 'B', jp: '映画の あとで、どこかへ 行きましたか。', id: 'Setelah film, apakah pergi ke suatu tempat?' },
      { speaker: 'A', jp: 'はい、近くの レストラン ___3___ 晩ご飯を 食べました。', id: 'Ya, kami makan malam di restoran dekat situ.' },
      { speaker: 'B', jp: 'いいですね。今度 私も その 店へ 行って みたいです。', id: 'Bagus ya. Lain kali saya juga ingin mencoba pergi ke toko itu.' }
    ],
    answers: ['映画館', '面白かった', 'で'],
    distractors: ['病院', 'に'],
    exp: '(1) 映画館 (えいがかん) = bioskop. (2) Lampau Kata Sifat い: 面白い → 面白かったです. (3) Tempat aktivitas makan memakai partikel で.',
    level: 'hard',
  },
  {
    title: 'Bunga Sakura di Taman',
    lines: [
      { speaker: 'A', jp: 'いい 天気ですね。これから 近くの ___1___ を 散歩しませんか。', id: 'Cuaca bagus ya. Mau jalan-jalan di taman dekat sini sekarang?' },
      { speaker: 'B', jp: 'いいですね！ もう 桜が 咲いて ___2___ か。', id: 'Bagus sekali! Apakah bunga sakura sudah mekar?' },
      { speaker: 'A', jp: 'はい、昨日 通った 時、とても きれいに 咲いていましたよ。', id: 'Ya, waktu lewat kemarin, sudah mekar dengan sangat indah lho.' },
      { speaker: 'B', jp: 'じゃあ、カメラを 持って 行きましょう。写真を たくさん 撮りたいです。', id: 'Kalau begitu ayo bawa kamera. Saya ingin mengambil banyak foto.' },
      { speaker: 'A', jp: '公園の 前の パン屋で 昼ご飯も ___3___ 行きましょう。', id: 'Ayo beli makan siang juga di toko roti depan taman lalu pergi.' },
      { speaker: 'B', jp: 'そうしましょう！ 公園の ベンチで 食べると 楽しそうですね。', id: 'Ayo lakukan itu! Kalau makan di bangku taman sepertinya menyenangkan ya.' }
    ],
    answers: ['公園', 'います', '買って'],
    distractors: ['銀行', 'あります'],
    exp: '(1) 公園 (こうえん) = taman. (2) Keadaan sudah mekar memakai 咲いています. (3) 買って行きましょう = ayo beli lalu pergi.',
    level: 'medium',
  },
  {
    title: 'Mengobrol di Kafe',
    lines: [
      { speaker: 'A', jp: '少し 疲れましたね。あの ___1___ で 休みませんか。', id: 'Sedikit lelah ya. Maukah istirahat di kafe itu?' },
      { speaker: 'B', jp: 'はい、そうしましょう。ここは いつも 静かで いいですね。', id: 'Ya, ayo. Di sini selalu tenang dan enak ya.' },
      { speaker: 'A', jp: 'この 店は コーヒー ___2___ ケーキも 美味しいんですよ。', id: 'Toko ini selain kopi, kuenya juga enak lho.' },
      { speaker: 'B', jp: '本当ですか。じゃあ、私は 紅茶と チーズケーキを 頼みます。', id: 'Benarkah? Kalau begitu saya pesan teh hitam dan cheesecake.' },
      { speaker: 'A', jp: 'ゆっくり 話してから、駅 ___3___ 帰りましょう。', id: 'Setelah mengobrol santai, ayo pulang ke stasiun.' },
      { speaker: 'B', jp: 'はい、そうしましょう。じゃあ、店に 入りましょう。', id: 'Ya, ayo. Kalau begitu, ayo masuk ke dalam toko.' }
    ],
    answers: ['喫茶店', 'も', 'へ'],
    distractors: ['郵便局', 'を'],
    exp: '(1) 喫茶店 (きっさてん) = kafe/kedai kopi. (2) Aも Bも = baik A maupun B. (3) Arah pulang menuju stasiun memakai へ.',
    level: 'easy',
  },
  {
    title: 'Desa yang Tenang di Gunung',
    lines: [
      { speaker: 'A', jp: '田中さんの ふるさと は どんな 所ですか。', id: 'Kampung halaman Tanaka tempat seperti apa?' },
      { speaker: 'B', jp: '山に 囲まれた 小さな ___1___ です。空気が とても きれいですよ。', id: 'Desa kecil yang dikelilingi gunung. Udaranya sangat bersih lho.' },
      { speaker: 'A', jp: '素敵ですね！ 大きい 店や デパートは ありますか。', id: 'Indah sekali! Apakah ada toko besar atau department store?' },
      { speaker: 'B', jp: 'いいえ、あまり ___2___。でも、川や 森が あって 静かです。', id: 'Tidak, tidak begitu ada. Tapi ada sungai dan hutan sehingga tenang.' },
      { speaker: 'A', jp: '東京は 賑やかですが、時々 そんな ___3___ で ゆっくり 休みたいですね。', id: 'Tokyo ramai, tapi kadang ingin istirahat santai di tempat seperti itu ya.' },
      { speaker: 'B', jp: '今度、休みの 日に ぜひ 遊びに 来て くださいね。', id: 'Lain kali, pada hari libur silakan datang berkunjung ya.' }
    ],
    answers: ['村', 'ありません', '場所'],
    distractors: ['駅', 'いません'],
    exp: '(1) 村 (むら) = desa. (2) Negatif keberadaan benda/bangunan adalah ありません. (3) 場所 (ばしょ) = tempat.',
    level: 'hard',
  },
  {
    title: 'Belok di Pojok Jalan & Menyeberang Jembatan',
    lines: [
      { speaker: 'A', jp: 'すみません、新しい パン屋は どこに ありますか。', id: 'Permisi, toko roti yang baru ada di mana?' },
      { speaker: 'B', jp: 'ええと、まず あの 大きい ___1___ を 渡って ください。', id: 'Mmm, pertama tolong seberangi jembatan besar itu.' },
      { speaker: 'A', jp: '川の上の 橋ですね。それから どう 行きますか。', id: 'Jembatan di atas sungai ya. Setelah itu jalan bagaimana?' },
      { speaker: 'B', jp: '次の ___2___ を 左に 曲がると、右側に 赤い 店が 見えます。', id: 'Kalau belok kiri di pojok jalan berikutnya, di sisi kanan akan terlihat toko merah.' },
      { speaker: 'A', jp: '赤い ___3___ ですね。分かりやすい 説明を ありがとうございます。', id: 'Toko merah ya. Terima kasih atas penjelasan yang mudah dimengerti.' },
      { speaker: 'B', jp: 'いいえ、どういたしまして。気をつけて 行って くださいね。', id: 'Sama-sama. Hati-hati di jalan ya.' }
    ],
    answers: ['橋', '角', '店'],
    distractors: ['庭', '部屋'],
    exp: '(1) 橋を渡る = menyeberangi jembatan. (2) 次の角を左に曲がる = belok kiri di pojok jalan berikutnya. (3) 店 (みせ) = toko.',
    level: 'easy',
  },
  {
    title: 'Kamar di Lantai Dua',
    lines: [
      { speaker: 'A', jp: '山田さんの ___1___ は とても 広いですね。何階建てですか。', id: 'Rumah Yamada sangat luas ya. Berapa lantai?' },
      { speaker: 'B', jp: '二階建てです。一階に 台所と ___2___ が あります。', id: 'Dua lantai. Di lantai satu ada dapur dan kamar mandi.' },
      { speaker: 'A', jp: '山田さんの 部屋は 二階ですか。', id: 'Apakah kamar Yamada di lantai dua?' },
      { speaker: 'B', jp: 'はい、二階の 一番 奥の 部屋です。窓から 山が 見えますよ。', id: 'Ya, kamar paling dalam di lantai dua. Dari jendela terlihat gunung lho.' },
      { speaker: 'A', jp: 'いいですね！ 庭も 広いですから、犬が 楽しく ___3___ いますね。', id: 'Bagus ya! Karena halamannya juga luas, anjingnya sedang bermain dengan senang ya.' },
      { speaker: 'B', jp: 'はい、毎日 元気に 走っていますよ。', id: 'Ya, setiap hari ia berlari dengan ceria lho.' }
    ],
    answers: ['家', 'お風呂', '遊んで'],
    distractors: ['学校', '寝て'],
    exp: '(1) 家 (いえ) = rumah. (2) お風呂 (おふろ) = kamar mandi/bak mandi. (3) Sedang bermain memakai 遊んでいます.',
    level: 'easy',
  },
  {
    title: 'Kampus Universitas di Tokyo',
    lines: [
      { speaker: 'A', jp: 'お兄さんは どこの ___1___ に 通っていますか。', id: 'Kakak laki-lakimu kuliah di universitas mana?' },
      { speaker: 'B', jp: '東京に ある 大学です。家から 電車で 一時間ぐらい かかります。', id: 'Universitas yang ada di Tokyo. Dari rumah naik kereta sekitar satu jam.' },
      { speaker: 'A', jp: '少し 遠いですね。大学では 何を 勉強して ___2___ か。', id: 'Agak jauh ya. Di universitas sedang belajar apa?' },
      { speaker: 'B', jp: '経済を 勉強しています。大きい 図書館が あって、毎日 そこへ 行くそうです。', id: 'Belajar ekonomi. Katanya ada perpustakaan besar, dan setiap hari pergi ke sana.' },
      { speaker: 'A', jp: '私も 来年 日本の 大学 ___3___ 入りたいです。', id: 'Saya juga tahun depan ingin masuk ke universitas Jepang.' },
      { speaker: 'B', jp: 'きっと 入れますよ。毎日 一緒に 頑張りましょうね。', id: 'Pasti bisa masuk kok. Ayo semangat bersama setiap hari ya.' }
    ],
    answers: ['大学', 'います', 'に'],
    distractors: ['交番', 'で'],
    exp: '(1) 大学 (だいがく) = universitas. (2) Sedang belajar memakai 勉強しています. (3) Kata kerja 入る (masuk) memakai partikel に.',
    level: 'medium',
  },
  {
    title: 'Ingin Berwisata ke Luar Negeri',
    lines: [
      { speaker: 'A', jp: '夏休みに どこか ___1___ へ 旅行したいですね。', id: 'Libur musim panas ingin berwisata ke suatu luar negeri ya.' },
      { speaker: 'B', jp: 'いいですね！ どこの ___2___ へ 行って みたいですか。', id: 'Bagus sekali! Ingin mencoba pergi ke negara mana?' },
      { speaker: 'A', jp: 'インドネシアの バリ島へ 行きたいです。海が きれいだと 聞きました。', id: 'Saya ingin pergi ke Pulau Bali di Indonesia. Saya dengar lautnya indah.' },
      { speaker: 'B', jp: '私は 去年 行きましたよ。ホテルも きれいで、料理も とても 美味しかったです。', id: 'Saya tahun lalu pergi lho. Hotelnya bagus, dan makanannya juga sangat enak.' },
      { speaker: 'A', jp: '本当ですか！ 今度 おすすめの 場所を 教えて ___3___。', id: 'Benarkah! Lain kali tolong beri tahu tempat yang direkomendasikan ya.' },
      { speaker: 'B', jp: 'もちろんです！ きれいな 写真も 見せますね。', id: 'Tentu saja! Saya juga akan perlihatkan foto-foto yang indah ya.' }
    ],
    answers: ['外国', '国', 'ください'],
    distractors: ['教室', 'います'],
    exp: '(1) 外国 (がいこく) = luar negeri. (2) どこの国 = negara mana. (3) 教えてください = tolong beri tahu.',
    level: 'medium',
  },
  {
    title: 'Pos Polisi di Depan Stasiun',
    lines: [
      { speaker: 'A', jp: '大変です！ さっき 駅で 傘を 忘れて しまいました。', id: 'Gawat! Tadi saya lupa (meninggalkan) payung di stasiun.' },
      { speaker: 'B', jp: 'それは 困りましたね。駅の 前に ___1___ が ありますよ。', id: 'Wah repot ya. Di depan stasiun ada pos polisi lho.' },
      { speaker: 'A', jp: 'そこに 届いて いるでしょうか。', id: 'Apakah mungkin sudah diserahkan ke sana ya?' },
      { speaker: 'B', jp: 'ええ、聞いて みる ___2___ が いいですよ。一緒 に 行きましょうか。', id: 'Ya, sebaiknya mencoba bertanya lho. Mau saya temani?' },
      { speaker: 'A', jp: 'ありがとう！ 駅の ___3___ の 事務所にも 聞いて みます。', id: 'Terima kasih! Saya juga akan coba bertanya ke kantor di dalam stasiun.' },
      { speaker: 'B', jp: 'はい、早く 見つかると いいですね。行きましょう。', id: 'Ya, semoga cepat ketemu ya. Ayo berangkat.' }
    ],
    answers: ['交番', 'ほう', '中'],
    distractors: ['公園', '上'],
    exp: '(1) 交番 (こうばん) = pos polisi. (2) Saran memakai ～ほうがいいです. (3) 駅の中 = di dalam stasiun.',
    level: 'easy',
  },
  {
    title: 'Menginap di Hotel Dekat Bandara',
    lines: [
      { speaker: 'A', jp: '明日の 飛行機は 朝 七時なので、とても 早いですね。', id: 'Pesawat besok jam 7 pagi, jadi sangat pagi ya.' },
      { speaker: 'B', jp: 'だから、今夜は 空港の 近くの ___1___ に 泊まります。', id: 'Karena itu, malam ini saya menginap di hotel dekat bandara.' },
      { speaker: 'A', jp: 'それは 安心ですね。空港 ___2___ バスが 出ていますか。', id: 'Itu menenangkan ya. Apakah ada bus menuju bandara?' },
      { speaker: 'B', jp: 'はい、朝 五時から 十五分おきに 無料の バスが あります。', id: 'Ya, dari jam 5 pagi ada bus gratis setiap 15 menit.' },
      { speaker: 'A', jp: '便利ですね。気をつけて 行って ___3___ ね。', id: 'Praktis ya. Hati-hati di jalan ya (selamat jalan).' },
      { speaker: 'B', jp: 'ありがとうございます。帰ったら お土産を 渡しますね。', id: 'Terima kasih. Nanti setelah pulang saya berikan oleh-oleh ya.' }
    ],
    answers: ['ホテル', 'まで', 'きてください'],
    distractors: ['図書館', 'から'],
    exp: '(1) ホテルに泊まります = menginap di hotel. (2) 空港まで = sampai ke bandara. (3) 気をつけて行ってきてください = hati-hati di jalan.',
    level: 'hard',
  }
];
