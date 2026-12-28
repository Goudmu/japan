import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_PLACE_PART2: QuizDialogRaw[] = [
  {
    title: 'Pergi ke Rumah Sakit Dekat Stasiun',
    lines: [
      { speaker: 'A', jp: 'きのうから 頭が 少し 痛いんです。この 近くに ___1___ は ありますか。', id: 'Sejak kemarin kepala saya agak sakit. Apakah di dekat sini ada rumah sakit?' },
      { speaker: 'B', jp: 'はい、駅の 近くに 大きい 病院が ありますよ。', id: 'Ya, di dekat stasiun ada rumah sakit besar lho.' },
      { speaker: 'A', jp: 'ここから ___2___ ぐらい かかりますか。', id: 'Dari sini kira-kira butuh berapa lama?' },
      { speaker: 'B', jp: '歩いて 十分ぐらいです。バス ___3___ 行くと、三分ですよ。', id: 'Jalan kaki sekitar sepuluh menit. Kalau pergi naik bus, tiga menit lho.' },
      { speaker: 'A', jp: '分かりました。じゃあ、今から バスで 行って きます。', id: 'Baik, mengerti. Kalau begitu, mulai sekarang saya pergi naik bus.' },
      { speaker: 'B', jp: 'はい、お大事に して くださいね。', id: 'Ya, semoga lekas sembuh ya.' }
    ],
    answers: ['病院', 'どの', 'で'],
    distractors: ['銀行', 'だれ', 'に'],
    exp: '(1) 病院 (びょういん) = rumah sakit. (2) どのぐらい = kira-kira berapa lama. (3) Alat transportasi (バス) memakai partikel で.',
    level: 'easy',
  },
  {
    title: 'Berbelanja Hadiah di Department Store',
    lines: [
      { speaker: 'A', jp: '日曜日に 母の 誕生日 プレゼントを 買いに ___1___ へ 行きました。', id: 'Pada hari Minggu saya pergi ke department store untuk membeli hadiah ulang tahun ibu.' },
      { speaker: 'B', jp: 'いいですね！ 駅の 前の 大きい 店ですか。', id: 'Bagus ya! Apakah toko besar di depan stasiun?' },
      { speaker: 'A', jp: 'はい、そうです。とても 広くて、人が たくさん ___2___ よ。', id: 'Ya, benar. Sangat luas, dan ada banyak orang lho.' },
      { speaker: 'B', jp: 'どんな プレゼントを 買いましたか。', id: 'Hadiah seperti apa yang kamu beli?' },
      { speaker: 'A', jp: '三階の 店で きれいな 白い かばんを 買いました。', id: 'Saya membeli tas putih yang cantik di toko lantai tiga.' },
      { speaker: 'B', jp: 'お母さんは きっと 喜びますね。私も 今度 そこ ___3___ 行って みたいです。', id: 'Ibumu pasti senang ya. Saya juga lain kali ingin mencoba pergi ke sana.' }
    ],
    answers: ['デパート', 'いました', 'へ'],
    distractors: ['交番', 'ありました', 'を'],
    exp: '(1) デパート = pusat perbelanjaan (department store). (2) Keberadaan makhluk hidup (人) bentuk lampau memakai いました. (3) Arah pergi memakai partikel へ.',
    level: 'hard',
  },
  {
    title: 'Mampir ke Minimarket Malam Hari',
    lines: [
      { speaker: 'A', jp: 'おなかが すきましたね。もう 夜の 十時ですが、あいている 店は ありますか。', id: 'Saya lapar ya. Sudah jam sepuluh malam, apakah ada toko yang buka?' },
      { speaker: 'B', jp: '駅の 近くに 二十四時間 あいている ___1___ が ありますよ。', id: 'Di dekat stasiun ada minimarket yang buka dua puluh empat jam lho.' },
      { speaker: 'A', jp: 'あ、本当ですか。そこで お弁当や 飲み物を ___2___ か。', id: 'Oh, benarkah? Apakah bisa membeli bento dan minuman di sana?' },
      { speaker: 'B', jp: 'ええ、パンも お菓子も たくさん 売って いますよ。', id: 'Ya, roti dan camilan juga dijual banyak lho.' },
      { speaker: 'A', jp: 'それは ___3___ ですね！ ちょっと 行って きます。', id: 'Itu praktis sekali ya! Saya pergi sebentar ya.' },
      { speaker: 'B', jp: '気をつけて 行って きて くださいね。', id: 'Hati-hati di jalan ya.' }
    ],
    answers: ['コンビニ', '買えます', '便利'],
    distractors: ['図書館', '飲みます', '不便'],
    exp: '(1) コンビニ = minimarket. (2) 買えます (かえます) = bisa membeli. (3) 便利 (べんり) = praktis.',
    level: 'hard',
  },
  {
    title: 'Makan Siang di Restoran Dekat Kantor',
    lines: [
      { speaker: 'A', jp: 'もう 十二時ですね。お昼ご飯は どこで 食べますか。', id: 'Sudah jam dua belas ya. Makan siang di mana?' },
      { speaker: 'B', jp: '___1___ の 近くに 新しい ___2___ が できましたよ。そこへ 行きませんか。', id: 'Di dekat perusahaan baru buka restoran baru lho. Mau pergi ke sana?' },
      { speaker: 'A', jp: 'いいですね！ どんな 料理の 店ですか。', id: 'Bagus ya! Toko masakan seperti apa?' },
      { speaker: 'B', jp: 'カレーや パスタが とても 美味しいそうですよ。', id: 'Katanya kari dan pastanya sangat enak lho.' },
      { speaker: 'A', jp: 'じゃあ、早く 行きましょう。十二時半は 人が ___3___ ですから。', id: 'Kalau begitu ayo cepat pergi. Karena jam setengah satu orangnya banyak.' },
      { speaker: 'B', jp: 'そうですね。今 すぐ 出ましょう。', id: 'Benar juga. Ayo berangkat sekarang juga.' }
    ],
    answers: ['会社', 'レストラン', '多い'],
    distractors: ['空港', '交番', '少ない'],
    exp: '(1) 会社 (かいしゃ) = perusahaan/kantor. (2) レストラン = restoran. (3) 人が多い (ひとがおおい) = orangnya banyak.',
    level: 'hard',
  },
  {
    title: 'Memasak Bersama di Dapur',
    lines: [
      { speaker: 'A', jp: '今日は 友達と 私の 家で 晩ご飯を 作ります。', id: 'Hari ini saya akan membuat makan malam bersama teman di rumah saya.' },
      { speaker: 'B', jp: '楽しそうですね！ 家の ___1___ は 広いですか。', id: 'Kedengarannya menyenangkan ya! Apakah dapur di rumahmu luas?' },
      { speaker: 'A', jp: 'ええ、とても 広いですよ。二人で 一緒に 料理 ___2___ できます。', id: 'Ya, sangat luas lho. Kami berdua bisa memasak bersama.' },
      { speaker: 'B', jp: '何を 作る 予定ですか。', id: 'Rencananya mau membuat apa?' },
      { speaker: 'A', jp: 'スーパーで 野菜と 肉を 買って、カレーを ___3___ つもりです。', id: 'Saya berencana membeli sayur dan daging di supermarket, lalu membuat kari.' },
      { speaker: 'B', jp: '美味しそうですね！ 楽しんで ください。', id: 'Kedengarannya enak ya! Selamat bersenang-senang.' }
    ],
    answers: ['台所', 'が', '作る'],
    distractors: ['玄関', 'に', '食べる'],
    exp: '(1) 台所 (だいどころ) = dapur. (2) Pola kemampuan dengan できます memakai partikel が (料理ができます). (3) Kata kerja bentuk kamus + つもりです (作るつもりです = berencana membuat).',
    level: 'hard',
  },
  {
    title: 'Jalan Menuju Sekolah Bahasa Jepang',
    lines: [
      { speaker: 'A', jp: 'すみません、日本語 ___1___ は どこに ありますか。', id: 'Permisi, sekolah bahasa Jepang ada di mana?' },
      { speaker: 'B', jp: 'この 道を 真っ直ぐ 行って、大きい ___2___ を 右に 曲がって ください。', id: 'Jalan lurus di jalan ini, lalu tolong belok kanan di perempatan besar.' },
      { speaker: 'A', jp: '右に 曲がったら、すぐ 見えますか。', id: 'Kalau sudah belok kanan, apakah langsung terlihat?' },
      { speaker: 'B', jp: 'はい、白い 建物の 隣です。青い 看板が ありますよ。', id: 'Ya, di sebelah gedung putih. Ada papan nama berwarna biru lho.' },
      { speaker: 'A', jp: 'ここから 歩いて 五分ぐらい ___3___ か。', id: 'Dari sini jalan kaki sekitar lima menit ya?' },
      { speaker: 'B', jp: 'はい、すぐ そこですよ。', id: 'Ya, dekat sekali kok.' }
    ],
    answers: ['学校', '交差点', 'です'],
    distractors: ['病院', '玄関', 'ます'],
    exp: '(1) 日本語学校 (にほんごがっこう) = sekolah bahasa Jepang. (2) 交差点 (こうさてん) = persimpangan jalan/perempatan. (3) 五分ぐらいですか = apakah sekitar lima menit?',
    level: 'medium',
  },
  {
    title: 'Mengirim Paket di Kantor Pos',
    lines: [
      { speaker: 'A', jp: '今から ___1___ へ 行きます。国へ 荷物を 送りたいんです。', id: 'Mulai sekarang saya pergi ke kantor pos. Saya ingin mengirim paket ke negara asal.' },
      { speaker: 'B', jp: 'そうですか。国まで 何日ぐらい ___2___ か。', id: 'Begitu ya. Sampai ke negara asal butuh sekitar berapa hari?' },
      { speaker: 'A', jp: '飛行機で 一週間ぐらい かかるそうです。', id: 'Katanya lewat pesawat butuh sekitar satu minggu.' },
      { speaker: 'B', jp: '中に 何を 入れましたか。', id: 'Apa yang kamu masukkan ke dalamnya?' },
      { speaker: 'A', jp: '日本の お菓子と お茶を 入れました。家族への お土産です。', id: 'Saya memasukkan camilan Jepang dan teh hijau. Itu oleh-oleh untuk keluarga.' },
      { speaker: 'B', jp: 'いいですね。郵便局は 五時 ___3___ ですから、急いだ ほうが いいですよ。', id: 'Bagus ya. Karena kantor pos buka sampai jam lima, sebaiknya cepat-cepat lho.' }
    ],
    answers: ['郵便局', 'かかります', 'まで'],
    distractors: ['映画館', 'いきます', 'から'],
    exp: '(1) 郵便局 (ゆうびんきょく) = kantor pos. (2) 何日ぐらいかかりますか = butuh sekitar berapa hari? (3) 五時まで = sampai jam lima.',
    level: 'hard',
  },
  {
    title: 'Mengambil Uang di Bank',
    lines: [
      { speaker: 'A', jp: 'すみません、この 近くに ___1___ は ありますか。お金を おろしたいんです。', id: 'Permisi, apakah di dekat sini ada bank? Saya ingin mengambil uang.' },
      { speaker: 'B', jp: 'はい、あの 橋を 渡って、次の ___2___ に ありますよ。', id: 'Ya, seberangi jembatan itu, ada di pojok jalan berikutnya lho.' },
      { speaker: 'A', jp: '何時まで あいて いますか。', id: 'Buka sampai jam berapa?' },
      { speaker: 'B', jp: '銀行は 三時までですが、ATM は 夜 ___3___ 使えますよ。', id: 'Bank buka sampai jam tiga, tetapi ATM bisa dipakai sampai malam lho.' },
      { speaker: 'A', jp: 'それは 助かります！ ありがとう ございます。', id: 'Itu sangat membantu! Terima kasih banyak.' },
      { speaker: 'B', jp: 'いいえ、どういたしまして。', id: 'Sama-sama.' }
    ],
    answers: ['銀行', '角', 'まで'],
    distractors: ['公園', '庭', 'から'],
    exp: '(1) 銀行 (ぎんこう) = bank. (2) 次の角 (つぎのかど) = pojok jalan berikutnya. (3) 夜まで = sampai malam.',
    level: 'easy',
  },
  {
    title: 'Suasana Ruang Kelas Baru',
    lines: [
      { speaker: 'A', jp: '新しい ___1___ は どうですか。', id: 'Bagaimana ruang kelas yang baru?' },
      { speaker: 'B', jp: 'とても 広くて 明るいですよ。大きい 窓が 三つ あります。', id: 'Sangat luas dan terang lho. Ada tiga jendela besar.' },
      { speaker: 'A', jp: '窓 ___2___ 何が 見えますか。', id: 'Dari jendela terlihat apa?' },
      { speaker: 'B', jp: 'きれいな 公園と 小さい 川が 見えます。', id: 'Terlihat taman yang indah dan sungai kecil.' },
      { speaker: 'A', jp: '素敵ですね！ 毎日 楽しく ___3___ できそうですね。', id: 'Indah sekali! Sepertinya setiap hari bisa belajar dengan menyenangkan ya.' },
      { speaker: 'B', jp: 'ええ、クラスメートも みんな 親切です。', id: 'Ya, teman-teman sekelas juga semuanya ramah.' }
    ],
    answers: ['教室', 'から', '勉強'],
    distractors: ['台所', 'まで', '買い物'],
    exp: '(1) 教室 (きょうしつ) = ruang kelas. (2) 窓から = dari jendela. (3) 勉強できそう = sepertinya bisa belajar.',
    level: 'medium',
  },
  {
    title: 'Menjemput Teman di Bandara',
    lines: [
      { speaker: 'A', jp: '明日の 午後、友達が 日本へ 来ます。今から ___1___ へ 行く 準備を しています。', id: 'Besok siang teman saya datang ke Jepang. Mulai sekarang saya bersiap untuk pergi ke bandara.' },
      { speaker: 'B', jp: 'いいですね！ ここから 空港まで 電車で どのぐらい かかりますか。', id: 'Bagus ya! Dari sini sampai bandara naik kereta butuh berapa lama?' },
      { speaker: 'A', jp: '大きい ___2___ で 乗り換えて、一時間ぐらい かかります。', id: 'Pindah kereta di stasiun besar, lalu butuh sekitar satu jam.' },
      { speaker: 'B', jp: '友達は 日本は 初めてですか。', id: 'Apakah temanmu baru pertama kali ke Jepang?' },
      { speaker: 'A', jp: 'はい、初めてです。だから、空港まで 迎え ___3___ 行きます。', id: 'Ya, pertama kali. Karena itu, saya pergi menjemput sampai ke bandara.' },
      { speaker: 'B', jp: '友達も きっと 安心しますね。', id: 'Temanmu pasti merasa tenang ya.' }
    ],
    answers: ['空港', '駅', 'に'],
    distractors: ['村', '道', 'で'],
    exp: '(1) 空港 (くうこう) = bandara. (2) 駅 (えき) = stasiun. (3) Tujuan pergi (迎えに行く = pergi menjemput) memakai partikel に.',
    level: 'medium',
  },
  {
    title: 'Kota Kecil yang Tenang dan Nyaman',
    lines: [
      { speaker: 'A', jp: '佐藤さんは 今、どんな ___1___ に 住んで いますか。', id: 'Sato, sekarang kamu tinggal di kota seperti apa?' },
      { speaker: 'B', jp: '静かで きれいな 小さい 町に 住んで います。', id: 'Saya tinggal di kota kecil yang tenang dan bersih.' },
      { speaker: 'A', jp: '家の 近くに 買い物する 所は ありますか。', id: 'Apakah di dekat rumah ada tempat untuk berbelanja?' },
      { speaker: 'B', jp: 'はい、スーパーも パン屋も あります。大きい ___2___ も ありますよ。', id: 'Ya, ada supermarket dan toko roti juga. Ada taman besar juga lho.' },
      { speaker: 'A', jp: 'とても 住みやすそうですね。駅 ___3___ 近いですか。', id: 'Sepertinya sangat nyaman ditinggali ya. Apakah dekat dari stasiun?' },
      { speaker: 'B', jp: 'はい、歩いて 六分ぐらいです。とても 便利です。', id: 'Ya, jalan kaki sekitar enam menit. Sangat praktis.' }
    ],
    answers: ['町', '公園', 'から'],
    distractors: ['国', '交番', 'まで'],
    exp: '(1) 町 (まち) = kota kecil. (2) 公園 (こうえん) = taman. (3) 駅から近い = dekat dari stasiun.',
    level: 'medium',
  },
  {
    title: 'Membersihkan Halaman Rumah',
    lines: [
      { speaker: 'A', jp: '今日は いい 天気ですね。これから ___1___ の 掃除を しませんか。', id: 'Hari ini cuacanya bagus ya. Mau membersihkan halaman rumah sekarang?' },
      { speaker: 'B', jp: 'いいですね！ 落ち葉が たくさん ありますね。', id: 'Bagus ya! Ada banyak daun gugur ya.' },
      { speaker: 'A', jp: 'ええ。先に ___2___ の 前も きれいに しましょう。', id: 'Ya. Ayo bersihkan depan pintu masuk rumah dulu juga.' },
      { speaker: 'B', jp: '分かりました。私は 花に 水を やりますね。', id: 'Baik. Saya akan menyiram bunga ya.' },
      { speaker: 'A', jp: 'ありがとう。掃除が 終わったら、部屋 ___3___ 冷たい お茶を 飲みましょう。', id: 'Terima kasih. Setelah selesai bersih-bersih, ayo minum teh dingin di kamar.' },
      { speaker: 'B', jp: 'はい、楽しみです！', id: 'Ya, saya menantikannya!' }
    ],
    answers: ['庭', '玄関', 'で'],
    distractors: ['橋', '教室', 'に'],
    exp: '(1) 庭 (にわ) = halaman rumah. (2) 玄関 (げんかん) = pintu masuk rumah. (3) Tempat aktivitas minum memakai partikel で.',
    level: 'easy',
  },
  {
    title: 'Mencari Tempat Belajar yang Tenang',
    lines: [
      { speaker: 'A', jp: '来週、日本語の テストが あります。どこか 静かな ___1___ で 勉強したいです。', id: 'Minggu depan ada ujian bahasa Jepang. Saya ingin belajar di suatu tempat yang tenang.' },
      { speaker: 'B', jp: 'それなら、駅の 近くの ___2___ が おすすめですよ。', id: 'Kalau begitu, perpustakaan dekat stasiun sangat direkomendasikan lho.' },
      { speaker: 'A', jp: 'あ、そこは 机と 椅子が たくさん ありますか。', id: 'Oh, apakah di sana ada banyak meja dan kursi?' },
      { speaker: 'B', jp: 'はい、二階に 広い 勉強の 部屋が あります。', id: 'Ya, di lantai dua ada ruang belajar yang luas.' },
      { speaker: 'A', jp: 'いいですね！ 土曜日も ___3___ いますか。', id: 'Bagus ya! Apakah hari Sabtu juga buka?' },
      { speaker: 'B', jp: 'はい、朝 九時から 夜 八時まで あいて いますよ。', id: 'Ya, buka dari jam sembilan pagi sampai jam delapan malam lho.' }
    ],
    answers: ['場所', '図書館', 'あいて'],
    distractors: ['交差点', '映画館', 'しまって'],
    exp: '(1) 場所 (ばしょ) = tempat. (2) 図書館 (としょかん) = perpustakaan. (3) あいています = sedang buka.',
    level: 'medium',
  },
  {
    title: 'Kamar Mandi di Rumah Jepang',
    lines: [
      { speaker: 'A', jp: '日本の 家では、夜 ___1___ に 入る 人が 多いですね。', id: 'Di rumah Jepang, banyak orang yang berendam di kamar mandi pada malam hari ya.' },
      { speaker: 'B', jp: 'はい、温かい お湯に 入ると、一日の 疲れが 取れますよ。', id: 'Ya, kalau berendam di air hangat, rasa lelah seharian akan hilang lho.' },
      { speaker: 'A', jp: '私の 国の 家には、シャワーだけ が あります。', id: 'Di rumah negara asal saya, hanya ada shower saja.' },
      { speaker: 'B', jp: 'そうですか。日本の ホテルや 旅館でも 広い お風呂が ___2___ よ。', id: 'Begitu ya. Di hotel atau ryokan Jepang juga ada kamar mandi luas lho.' },
      { speaker: 'A', jp: '今度、友達と 旅行する 時、入って みたいです。', id: 'Lain kali saat berwisata bersama teman, saya ingin mencoba berendam.' },
      { speaker: 'B', jp: 'ぜひ 入って みて ください。とても 気持ちが ___3___ ですから。', id: 'Silakan dicoba. Karena rasanya sangat nyaman.' }
    ],
    answers: ['お風呂', 'あります', 'いい'],
    distractors: ['台所', 'います', 'わるい'],
    exp: '(1) お風呂に入る (おふろにはいる) = mandi/berendam di bak mandi. (2) Keberadaan fasilitas (お風呂) memakai あります. (3) 気持ちがいい = rasanya nyaman/enak.',
    level: 'hard',
  },
  {
    title: 'Toko Kue Terkenal di Sebelah Jembatan',
    lines: [
      { speaker: 'A', jp: 'この 町で 有名な ケーキの ___1___ を 知って いますか。', id: 'Apakah kamu tahu toko kue yang terkenal di kota ini?' },
      { speaker: 'B', jp: 'はい、小さい ___2___ の すぐ 近くに ある 店ですよね。', id: 'Ya, toko yang ada tepat di dekat jembatan kecil itu kan?' },
      { speaker: 'A', jp: 'そうです！ そこの いちごケーキが とても 美味しいと 聞きました。', id: 'Benar! Saya dengar kue stroberi di sana sangat enak.' },
      { speaker: 'B', jp: '私も 昨日 買いましたよ。甘くて とても 美味しかったです。', id: 'Saya juga beli kemarin lho. Manis dan sangat enak.' },
      { speaker: 'A', jp: '何曜日が 休みか 知って いますか。', id: 'Apakah kamu tahu hari apa tutupnya?' },
      { speaker: 'B', jp: '水曜日が 休みです。明日 ___3___ あいて いますから、ぜひ 行って みて ください。', id: 'Hari Rabu tutup. Besok buka, jadi silakan coba pergi ya.' }
    ],
    answers: ['店', '橋', 'は'],
    distractors: ['村', '玄関', 'を'],
    exp: '(1) ケーキの店 (みせ) = toko kue. (2) 橋 (はし) = jembatan. (3) Partikel topik/kontras は pada 明日は (kalau besok).',
    level: 'medium',
  }
];
