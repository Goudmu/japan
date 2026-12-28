import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_PLACE_PART3: QuizDialogRaw[] = [
  // =========================================================================
  // MEDIUM (10 dialogs: 6–7 lines, JLPT N5 mid-level grammar)
  // =========================================================================
  {
    title: 'Membandingkan Dua Supermarket',
    lines: [
      { speaker: 'A', jp: 'いつも どこの ___1___ で 買い物をして いますか。', id: 'Biasanya kamu berbelanja di supermarket mana?' },
      { speaker: 'B', jp: '家の 近くの 店へ 行って います。駅の 前の 店 ___2___ 安いですよ。', id: 'Saya pergi ke toko dekat rumah. Lebih murah daripada toko di depan stasiun lho.' },
      { speaker: 'A', jp: 'そうですか。野菜や 果物も 新鮮ですか。', id: 'Begitu ya. Apakah sayur dan buah-buahannya juga segar?' },
      { speaker: 'B', jp: 'はい、毎朝 新しい 野菜が たくさん 並んで います。', id: 'Ya, setiap pagi banyak sayuran baru yang berjajar.' },
      { speaker: 'A', jp: 'いいですね！ 今日の 夕方、一緒に 買い物に ___3___ か。', id: 'Bagus sekali! Sore ini, maukah pergi berbelanja bersama?' },
      { speaker: 'B', jp: 'ええ、行きましょう。五時に 駅で 会いましょうね。', id: 'Ya, ayo pergi. Ayo bertemu di stasiun jam lima ya.' }
    ],
    answers: ['スーパー', 'より', '行きません'],
    distractors: ['ホテル', 'から', '行きましょう'],
    exp: '(1) スーパー = supermarket, sesuai konteks belanja sayur dan buah. (2) Aより安い = lebih murah daripada A. (3) ～ませんか digunakan untuk mengajak dengan sopan (買い物に行きませんか).',
    level: 'medium',
  },
  {
    title: 'Mencari Kamar Apartemen Baru',
    lines: [
      { speaker: 'A', jp: '来月、引っ越しを するんですね。新しい ___1___ は もう 決まりましたか。', id: 'Bulan depan kamu pindah rumah ya. Apakah kamar barunya sudah ditentukan?' },
      { speaker: 'B', jp: 'はい、昨日 決めました。今の 部屋より 少し 広いですよ。', id: 'Ya, kemarin sudah saya tentukan. Sedikit lebih luas daripada kamar sekarang lho.' },
      { speaker: 'A', jp: 'それは いいですね！ ___2___ から どのぐらい かかりますか。', id: 'Bagus sekali! Dari stasiun kira-kira butuh berapa lama?' },
      { speaker: 'B', jp: '歩いて 八分ぐらいです。近くに 郵便局も 銀行も あります。', id: 'Jalan kaki sekitar delapan menit. Di dekatnya ada kantor pos dan bank juga.' },
      { speaker: 'A', jp: 'とても 便利な 場所ですね。台所や お風呂は きれいですか。', id: 'Tempat yang sangat praktis ya. Apakah dapur dan kamar mandinya bersih?' },
      { speaker: 'B', jp: 'ええ、とても きれいですよ。引っ越しが 終わったら、ぜひ 遊びに 来て ___3___。', id: 'Ya, sangat bersih lho. Setelah pindahan selesai, silakan datang bermain ya.' },
      { speaker: 'A', jp: 'ありがとう！ 楽しみに して います。', id: 'Terima kasih! Saya menantikannya.' }
    ],
    answers: ['部屋', '駅', 'ください'],
    distractors: ['教室', '空港', 'います'],
    exp: '(1) 部屋 (へや) = kamar/ruangan, sesuai konteks pindah apartemen dan perbandingan 今の部屋より. (2) 駅から歩いて八分 = jalan kaki sekitar delapan menit dari stasiun. (3) 来てください = tolong/silakan datang.',
    level: 'medium',
  },
  {
    title: 'Janji Bertemu di Depan Stasiun',
    lines: [
      { speaker: 'A', jp: 'もしもし、田中さん。今、どこに いますか。', id: 'Halo, Tanaka. Sekarang kamu ada di mana?' },
      { speaker: 'B', jp: 'もう ___1___ の 前に 着いて いますよ。大きい 時計の 下で 待って います。', id: 'Saya sudah tiba di depan stasiun lho. Saya sedang menunggu di bawah jam besar.' },
      { speaker: 'A', jp: 'すみません、バスが 少し 遅れて います。あと 五分ぐらい かかります。', id: 'Maaf, busnya agak terlambat. Masih butuh sekitar lima menit lagi.' },
      { speaker: 'B', jp: '大丈夫ですよ。ゆっくり 来て ください。ところで、どこで お昼を 食べましょうか。', id: 'Tidak apa-apa kok. Datanglah dengan santai. Ngomong-ngomong, ayo makan siang di mana?' },
      { speaker: 'A', jp: '交差点の 角に 新しい ___2___ が あります。そこで パスタを 食べませんか。', id: 'Di pojok perempatan ada kafe baru. Maukah makan pasta di sana?' },
      { speaker: 'B', jp: 'いいですね！ じゃあ、着いたら 一緒に そこへ ___3___。', id: 'Bagus sekali! Kalau begitu, setelah kamu tiba ayo pergi ke sana bersama.' }
    ],
    answers: ['駅', '喫茶店', '行きましょう'],
    distractors: ['村', '交番', '行きました'],
    exp: '(1) 駅の前 (えきのまえ) = depan stasiun, tempat umum untuk bertemu dengan jam besar. (2) 喫茶店 (きっさてん) = kafe/kedai kopi tempat makan pasta. (3) ～ましょう digunakan untuk ajakan bersama (行きましょう = ayo pergi).',
    level: 'medium',
  },
  {
    title: 'Mengembalikan Buku ke Perpustakaan',
    lines: [
      { speaker: 'A', jp: 'あ、もう 四時ですね。今から どこかへ 行きますか。', id: 'Oh, sudah jam empat ya. Mulai sekarang mau pergi ke suatu tempat?' },
      { speaker: 'B', jp: 'ええ、先週 借りた 本を 返しに ___1___ へ 行きます。', id: 'Ya, saya pergi ke perpustakaan untuk mengembalikan buku yang dipinjam minggu lalu.' },
      { speaker: 'A', jp: '何冊 借りて ___2___ か。', id: 'Berapa jilid buku yang sedang kamu pinjam?' },
      { speaker: 'B', jp: '三冊です。日本の 歴史の 本を 二冊と、小説を 一冊 借りました。', id: 'Tiga jilid. Saya meminjam dua jilid buku sejarah Jepang dan satu jilid novel.' },
      { speaker: 'A', jp: '私も 新しい 辞書を 探したいです。一緒 に 行っても いいですか。', id: 'Saya juga ingin mencari kamus baru. Bolehkah ikut pergi bersama?' },
      { speaker: 'B', jp: 'もちろんです！ じゃあ、教室の 荷物を 持って、すぐ ___3___。', id: 'Tentu saja! Kalau begitu, ambil barang di ruang kelas lalu ayo segera berangkat.' }
    ],
    answers: ['図書館', 'います', '出かけましょう'],
    distractors: ['映画館', 'あります', '出かけました'],
    exp: '(1) 図書館 (としょかん) = perpustakaan, tempat mengembalikan buku pinjaman. (2) 借りています menyatakan keadaan sedang meminjam. (3) 出かけましょう = ayo berangkat/keluar.',
    level: 'medium',
  },
  {
    title: 'Bertanya Arah ke Rumah Sakit Gigi',
    lines: [
      { speaker: 'A', jp: 'すみません、この 近くに 歯の ___1___ は ありますか。', id: 'Permisi, apakah di dekat sini ada rumah sakit gigi (klinik gigi)?' },
      { speaker: 'B', jp: 'はい、ありますよ。この 道を まっすぐ 行って ください。', id: 'Ya, ada lho. Tolong jalan lurus di jalan ini.' },
      { speaker: 'A', jp: 'まっすぐ 行くと、大きい ___2___ が ありますね。', id: 'Kalau jalan lurus, ada perempatan besar ya.' },
      { speaker: 'B', jp: 'ええ、そこを 左に 曲がって、小さい 橋を 渡って ください。', id: 'Ya, belok kiri di sana, lalu tolong seberangi jembatan kecil.' },
      { speaker: 'A', jp: '橋を 渡ったら、すぐ 分かりますか。', id: 'Setelah menyeberangi jembatan, apakah langsung tahu?' },
      { speaker: 'B', jp: 'はい、右側に 白い 建物が 見えます。歩いて 六分ぐらい ___3___ よ。', id: 'Ya, di sisi kanan terlihat gedung putih. Jalan kaki sekitar enam menit lho.' },
      { speaker: 'A', jp: 'ご親切に ありがとう ございます。今から 行って みます。', id: 'Terima kasih banyak atas kebaikannya. Saya akan coba pergi sekarang.' }
    ],
    answers: ['病院', '交差点', 'です'],
    distractors: ['銀行', '玄関', 'ます'],
    exp: '(1) 歯の病院 (はのびょういん) = rumah sakit/klinik gigi. (2) 大きい交差点 (こうさてん) = perempatan besar. (3) 六分ぐらいですよ = sekitar enam menit lho (kata benda durasi + です).',
    level: 'medium',
  },
  {
    title: 'Berpiknik di Taman Akhir Pekan',
    lines: [
      { speaker: 'A', jp: '日曜日は 晴れるそうですよ。大きい ___1___ へ ピクニックに 行きませんか。', id: 'Katanya hari Minggu akan cerah lho. Maukah pergi piknik ke taman besar?' },
      { speaker: 'B', jp: 'いいですね！ 外で お弁当を 食べ ___2___ です。', id: 'Bagus sekali! Saya ingin makan bento di luar.' },
      { speaker: 'A', jp: '飲み物と お菓子は どこで 買いましょうか。', id: 'Minuman dan camilan ayo beli di mana?' },
      { speaker: 'B', jp: '公園の 入口の 近くに ___3___ が ありますから、そこで 買いましょう。', id: 'Karena di dekat pintu masuk taman ada minimarket, ayo beli di sana.' },
      { speaker: 'A', jp: '分かりました。私は サンドイッチを 作って 持って 行きますね。', id: 'Baik, mengerti. Saya akan membuat sandwich dan membawanya ya.' },
      { speaker: 'B', jp: 'ありがとう！ じゃあ、朝 十時に 公園の 前で 会いましょう。', id: 'Terima kasih! Kalau begitu, ayo bertemu di depan taman jam sepuluh pagi.' }
    ],
    answers: ['公園', 'たい', 'コンビニ'],
    distractors: ['会社', 'ほしい', '郵便局'],
    exp: '(1) 公園 (こうえん) = taman, tempat piknik. (2) Kata kerja bentuk ます (食べ) + たい = ingin makan (食べたいです). (3) コンビニ = minimarket, tempat praktis membeli minuman dan camilan.',
    level: 'medium',
  },
  {
    title: 'Makan Malam di Restoran Jepang',
    lines: [
      { speaker: 'A', jp: '仕事が 終わりましたね。今日は ___1___ の 近くの レストランで 食べませんか。', id: 'Pekerjaan sudah selesai ya. Hari ini maukah makan di restoran dekat perusahaan?' },
      { speaker: 'B', jp: 'いいですね！ 駅の 前の 店 ___2___ 静かで ゆっくり 話せますね。', id: 'Bagus sekali! Lebih tenang daripada toko di depan stasiun sehingga bisa mengobrol santai ya.' },
      { speaker: 'A', jp: 'ここの 天ぷらと 刺身は とても 美味しいんですよ。', id: 'Tempura dan sashimi di sini sangat enak lho.' },
      { speaker: 'B', jp: 'そうですか。じゃあ、私は 天ぷら定食を 頼みたいです。', id: 'Begitu ya. Kalau begitu, saya ingin memesan paket tempura.' },
      { speaker: 'A', jp: 'すみません、注文の 前に ちょっと ___3___ へ 行って きます。', id: 'Permisi, sebelum memesan saya pergi ke toilet sebentar ya.' },
      { speaker: 'B', jp: 'はい、大丈夫ですよ。二階の 奥に あるそうです。', id: 'Ya, tidak apa-apa kok. Katanya ada di bagian dalam lantai dua.' },
      { speaker: 'A', jp: 'ありがとう、すぐ 戻りますね。', id: 'Terima kasih, saya segera kembali ya.' }
    ],
    answers: ['会社', 'より', 'お手洗い'],
    distractors: ['学校', 'まで', '台所'],
    exp: '(1) 会社 (かいしゃ) = perusahaan/kantor, sesuai konteks selesai bekerja (仕事が終わりました). (2) Aより静か = lebih tenang daripada A. (3) お手洗い (おてあらい) = toilet.',
    level: 'medium',
  },
  {
    title: 'Belanja Pakaian di Department Store',
    lines: [
      { speaker: 'A', jp: 'もうすぐ 冬ですね。暖かい コートを 買いに ___1___ へ 行きませんか。', id: 'Sebentar lagi musim dingin ya. Maukah pergi ke department store untuk membeli mantel hangat?' },
      { speaker: 'B', jp: 'いいですね！ 私も 冬用の 靴を 探して ___2___。', id: 'Bagus sekali! Saya juga sedang mencari sepatu untuk musim dingin.' },
      { speaker: 'A', jp: '駅の 東口の デパートは とても 広くて、いい 店が たくさん ありますよ。', id: 'Department store di pintu timur stasiun sangat luas dan punya banyak toko bagus lho.' },
      { speaker: 'B', jp: '四階に 洋服の 店が ありますよね。靴は 何階ですか。', id: 'Di lantai empat ada toko pakaian ya. Sepatu ada di lantai berapa?' },
      { speaker: 'A', jp: '靴は 二階です。買い物が 終わったら、五階の レストランで お茶を ___3___。', id: 'Sepatu di lantai dua. Setelah selesai belanja, ayo minum teh di restoran lantai lima.' },
      { speaker: 'B', jp: 'そうしましょう！ 土曜日の 午後は どうですか。', id: 'Ayo lakukan itu! Bagaimana kalau hari Sabtu siang?' }
    ],
    answers: ['デパート', 'います', '飲みましょう'],
    distractors: ['交番', 'あります', '飲みました'],
    exp: '(1) デパート = pusat perbelanjaan (department store), tempat banyak toko pakaian dan sepatu bertingkat. (2) 探しています = sedang mencari. (3) お茶を飲みましょう = ayo minum teh.',
    level: 'medium',
  },
  {
    title: 'Berjalan-jalan di Kota Tua',
    lines: [
      { speaker: 'A', jp: '先週の 休み、京都の 古い ___1___ を 歩いて きましたよ。', id: 'Liburan minggu lalu saya berjalan-jalan di kota tua Kyoto lho.' },
      { speaker: 'B', jp: '素敵ですね！ どんな ___2___ でしたか。', id: 'Indah sekali! Tempat seperti apa itu?' },
      { speaker: 'A', jp: '古い 木の 家や 小さい 店が たくさん 並んで いました。', id: 'Banyak rumah kayu tua dan toko kecil yang berjajar.' },
      { speaker: 'B', jp: '東京 ___3___ ずっと 静かでしたか。', id: 'Apakah jauh lebih tenang daripada Tokyo?' },
      { speaker: 'A', jp: 'ええ、朝 早い 時間は 人が 少なくて、とても 気持ちが よかったです。', id: 'Ya, waktu pagi hari orangnya sedikit sehingga rasanya sangat nyaman.' },
      { speaker: 'B', jp: 'いいですね。私も 今度 ぜひ 写真 を 撮りに 行きたいです。', id: 'Bagus ya. Lain kali saya juga sangat ingin pergi untuk mengambil foto.' },
      { speaker: 'A', jp: 'おすすめの 喫茶店も ありますから、地図を かいて あげますよ。', id: 'Karena ada kafe yang direkomendasikan juga, saya gambar petanya untukmu ya.' }
    ],
    answers: ['町', '場所', 'より'],
    distractors: ['部屋', '道', 'から'],
    exp: '(1) 古い町 (ふるいまち) = kota tua. (2) どんな場所 (ばしょ) = tempat seperti apa. (3) 東京よりずっと静か = jauh lebih tenang daripada Tokyo.',
    level: 'medium',
  },
  {
    title: 'Merencanakan Liburan ke Desa',
    lines: [
      { speaker: 'A', jp: '夏休みに 祖母の 住んで いる ___1___ へ 行く 予定です。', id: 'Libur musim panas saya berencana pergi ke desa tempat nenek tinggal.' },
      { speaker: 'B', jp: 'いいですね！ 電車で どのぐらい かかりますか。', id: 'Bagus sekali! Naik kereta kira-kira butuh berapa lama?' },
      { speaker: 'A', jp: 'ここから 二時間半ぐらい かかります。山の 近くに ある 静かな 所です。', id: 'Dari sini butuh sekitar dua setengah jam. Tempat tenang yang ada di dekat gunung.' },
      { speaker: 'B', jp: 'おばあさんの ___2___ は 大きいんですか。', id: 'Apakah rumah nenekmu besar?' },
      { speaker: 'A', jp: 'ええ、広い ___3___ が あって、そこで トマトや きゅうりを 作って います。', id: 'Ya, ada halaman luas, dan di sana nenek menanam tomat dan mentimun.' },
      { speaker: 'B', jp: '新鮮な 野菜が 食べられて、本当に 楽しみですね！', id: 'Bisa makan sayuran segar, pasti sangat menyenangkan ya!' }
    ],
    answers: ['村', '家', '庭'],
    distractors: ['空港', '教室', '台所'],
    exp: '(1) 村 (むら) = desa, sesuai konteks tempat tenang di dekat gunung. (2) おばあさんの家 (いえ) = rumah nenek. (3) 広い庭 (にわ) = halaman luas tempat menanam sayuran.',
    level: 'medium',
  },

  // =========================================================================
  // HARD (10 dialogs: 7–8 lines, upper-N5 grammar, cross-turn blanks, 3 distractors)
  // =========================================================================
  {
    title: 'Aturan di Ruang Kelas dan Perpustakaan',
    lines: [
      { speaker: 'A', jp: 'すみません、この ___1___ の 中で コーヒーを 飲んでも いいですか。', id: 'Permisi, bolehkah minum kopi di dalam ruang kelas ini?' },
      { speaker: 'B', jp: 'あ、水は いいですけれど、コーヒーや ジュースは 飲んで ___2___ よ。', id: 'Oh, air putih boleh, tetapi tidak boleh minum kopi atau jus lho.' },
      { speaker: 'A', jp: 'そうなんですね。教えて くれて ありがとう ございます。', id: 'Begitu ya. Terima kasih sudah memberi tahu saya.' },
      { speaker: 'B', jp: 'それから、図書館でも 食べ物を 食べては いけません。', id: 'Selain itu, di perpustakaan juga tidak boleh makan makanan.' },
      { speaker: 'A', jp: '分かりました。昼ご飯を 食べて ___3___、図書館へ 行く ことに します。', id: 'Baik, mengerti. Saya putuskan untuk pergi ke perpustakaan setelah makan siang.' },
      { speaker: 'B', jp: 'それが いいですね。二階の 席は 静かなので、勉強しやすいと 思います。', id: 'Itu bagus. Karena kursi lantai dua tenang, saya rasa mudah untuk belajar.' },
      { speaker: 'A', jp: '来週 テストが あるので、毎日 そこで 頑張ります。', id: 'Karena minggu depan ada ujian, saya akan berusaha keras di sana setiap hari.' },
      { speaker: 'B', jp: '一緒に 頑張りましょうね。分からない ことが あったら 聞いて ください。', id: 'Ayo semangat bersama ya. Kalau ada yang tidak dimengerti, silakan bertanya.' }
    ],
    answers: ['教室', 'はいけません', 'から'],
    distractors: ['食堂', 'もいいです', 'まえに'],
    exp: '(1) 教室 (きょうしつ) = ruang kelas, dikontraskan dengan それから、図書館でも di baris berikutnya. (2) ～てはいけません = tidak boleh (larangan minum kopi/jus). (3) 食べてから = setelah makan (urutan aktivitas sebelum ke perpustakaan).',
    level: 'hard',
  },
  {
    title: 'Mengurus Rekening di Bank Sebelum Pulang',
    lines: [
      { speaker: 'A', jp: '今日、授業が 終わったら 一緒に 映画を 見に 行きませんか。', id: 'Hari ini setelah pelajaran selesai, maukah pergi menonton film bersama?' },
      { speaker: 'B', jp: '行きたいです ___1___、今日は 三時 まえに ___2___ へ 行かなければ なりません。', id: 'Saya ingin pergi, tetapi hari ini saya harus pergi ke bank sebelum jam tiga.' },
      { speaker: 'A', jp: 'ああ、三時に 閉まって しまいますからね。何か 大切な 用事ですか。', id: 'Oh, karena tutup jam tiga ya. Apakah ada urusan penting?' },
      { speaker: 'B', jp: 'ええ、新しい 口座を 作りたいんです。印鑑と 在留カードも 持って 行かなければ なりません。', id: 'Ya, saya ingin membuat rekening baru. Saya juga harus membawa stempel dan kartu residen.' },
      { speaker: 'A', jp: 'それは 大変ですね。その あと、郵便局へも 行くんですか。', id: 'Wah repot juga ya. Setelah itu, apakah kamu juga pergi ke kantor pos?' },
      { speaker: 'B', jp: 'いいえ、郵便局は 明日 行く つもりです。五時まで あいて いる ___3___、間に合います。', id: 'Tidak, kantor pos rencananya saya datangi besok. Karena buka sampai jam lima, masih sempat.' },
      { speaker: 'A', jp: '分かりました。じゃあ、映画は 今度の 土曜日に しましょうか。', id: 'Baik, mengerti. Kalau begitu, filmnya kita jadwalkan hari Sabtu nanti saja ya?' },
      { speaker: 'B', jp: 'はい、ぜひ！ 土曜日なら 一日中 あいて います。', id: 'Ya, tentu! Kalau hari Sabtu saya luang seharian.' }
    ],
    answers: ['けれど', '銀行', 'ので'],
    distractors: ['から', '映画館', 'ながら'],
    exp: '(1) 行きたいですけれど = ingin pergi, tetapi... (kontras sopan). (2) 銀行 (ぎんこう) = bank, jelas dari konteks tutup jam tiga dan membuat rekening baru (口座を作る). (3) ～ので = karena (menjelaskan alasan masih sempat ke kantor pos).',
    level: 'hard',
  },
  {
    title: 'Pengalaman Menonton Film di Bioskop Jepang',
    lines: [
      { speaker: 'A', jp: 'アリさんは 日本の ___1___ で 映画を 見た ___2___ が ありますか。', id: 'Ali, apakah kamu pernah menonton film di bioskop Jepang?' },
      { speaker: 'B', jp: 'はい、先月 初めて 行きました。日本の アニメを 見ましたよ。', id: 'Ya, bulan lalu saya pergi untuk pertama kalinya. Saya menonton anime Jepang lho.' },
      { speaker: 'A', jp: 'どうでしたか。日本語の 映画は 難しく なかったですか。', id: 'Bagaimana? Apakah film berbahasa Jepang tidak sulit?' },
      { speaker: 'B', jp: '少し 早い 会話も ありましたけれど、絵を 見 ___3___ 聞いた ので、だいたい 分かりました。', id: 'Memang ada percakapan yang agak cepat, tetapi karena mendengarkan sambil melihat gambar, sebagian besar saya mengerti.' },
      { speaker: 'A', jp: 'すごいですね！ 私は まだ 行った ことが ないんです。', id: 'Hebat ya! Saya belum pernah pergi lho.' },
      { speaker: 'B', jp: '水曜日は チケットが 安く なるので、水曜日に 行くと いいと 思いますよ。', id: 'Karena hari Rabu tiketnya jadi murah, saya rasa bagus kalau pergi hari Rabu lho.' },
      { speaker: 'A', jp: 'いい ことを 聞きました！ 来週の 水曜日、一緒に 行って くれませんか。', id: 'Info yang bagus! Minggu depan hari Rabu, maukah kamu pergi bersama saya?' }
    ],
    answers: ['映画館', 'こと', 'ながら'],
    distractors: ['図書館', 'もの', 'まえに'],
    exp: '(1) 映画館 (えいがかん) = bioskop, sesuai konteks menonton film dan tiket. (2) ～たことがあります = pernah melakukan (pengalaman). (3) 見ながら聞いた = mendengarkan sambil melihat (dua aksi bersamaan).',
    level: 'hard',
  },
  {
    title: 'Melaporkan Dompet Hilang di Pos Polisi',
    lines: [
      { speaker: 'A', jp: '大変です！ さっき 電車を 降りて から、財布が ない ことに 気が つきました。', id: 'Gawat! Setelah turun dari kereta tadi, saya sadar dompet saya tidak ada.' },
      { speaker: 'B', jp: 'えっ、本当ですか！ すぐ 駅の 前の ___1___ へ 行って 届けなければ なりませんね。', id: 'Hah, benarkah! Kita harus segera pergi ke pos polisi depan stasiun untuk melapor ya.' },
      { speaker: 'A', jp: '日本語で うまく 説明できるか 心配です。一緒 に 来て ___2___ か。', id: 'Saya khawatir apakah bisa menjelaskan dengan baik dalam bahasa Jepang. Maukah kamu ikut datang menemaniku?' },
      { speaker: 'B', jp: 'もちろんです。今すぐ 行きましょう。財布は どんな 色でしたか。', id: 'Tentu saja. Ayo pergi sekarang juga. Dompetnya warna apa?' },
      { speaker: 'A', jp: '黒い かわの 財布です。中に 学校の カードが 入って います。', id: 'Dompet kulit berwarna hitam. Di dalamnya ada kartu sekolah.' },
      { speaker: 'B', jp: '日本の 交番は 親切な ___3___、きっと 丁寧に 探して くれますよ。', id: 'Karena pos polisi Jepang ramah, mereka pasti akan membantu mencarikannya dengan teliti lho.' },
      { speaker: 'A', jp: 'ありがとうございます。山田さんが 一緒に いて くれるので、少し 安心しました。', id: 'Terima kasih. Karena Yamada bersama saya, saya merasa sedikit lega.' },
      { speaker: 'B', jp: '早く 見つかると いいですね。あ、あそこが 交番です。入りましょう。', id: 'Semoga cepat ketemu ya. Oh, di sana pos polisinya. Ayo masuk.' }
    ],
    answers: ['交番', 'くれません', 'ので'],
    distractors: ['銀行', 'あげません', 'けれど'],
    exp: '(1) 交番 (こうばん) = pos polisi, dikonfirmasi pula oleh baris 6 dan 8. (2) ～てくれませんか = maukah kamu melakukan ... untuk saya (permintaan sopan). (3) 親切なので = karena ramah (kata sifat な + なので).',
    level: 'hard',
  },
  {
    title: 'Penerbangan Pagi dari Bandara',
    lines: [
      { speaker: 'A', jp: '明日、国へ 帰るんですね。飛行機は 何時ですか。', id: 'Besok kamu pulang ke negara asal ya. Pesawatnya jam berapa?' },
      { speaker: 'B', jp: '朝 九時です。国際線なので、出発の 二時間 ___1___ に ___2___ へ 着かなければ なりません。', id: 'Jam sembilan pagi. Karena penerbangan internasional, saya harus tiba di bandara dua jam sebelum keberangkatan.' },
      { speaker: 'A', jp: '七時ですね！ 家の 駅からの 始発電車でも 間に合いますか。', id: 'Jam tujuh ya! Apakah naik kereta pertama dari stasiun dekat rumah masih sempat?' },
      { speaker: 'B', jp: '少し ぎりぎりなので、今夜は 近くの ホテルに 泊まる ことに しました。', id: 'Karena agak mepet, malam ini saya putuskan menginap di hotel dekat sana.' },
      { speaker: 'A', jp: 'それは 安心ですね。お土産は もう 全部 買いましたか。', id: 'Itu menenangkan ya. Apakah oleh-olehnya sudah dibeli semua?' },
      { speaker: 'B', jp: 'ええ、昨日 デパートで 買いました。空港へ 着いて ___3___、免税店も 少し 見る つもりです。', id: 'Ya, kemarin saya beli di department store. Setelah tiba di bandara, saya juga berencana melihat-lihat toko bebas bea sebentar.' },
      { speaker: 'A', jp: 'いいですね。荷物が 重いでしょうから、気をつけて 帰って くださいね。', id: 'Bagus ya. Karena barang bawaannya pasti berat, hati-hati di jalan pulang ya.' },
      { speaker: 'B', jp: 'ありがとう ございます！ また 来月 日本へ 戻りますね。', id: 'Terima kasih banyak! Bulan depan saya akan kembali lagi ke Jepang ya.' }
    ],
    answers: ['まえ', '空港', 'から'],
    distractors: ['あと', '郵便局', 'ながら'],
    exp: '(1) 二時間まえに = dua jam sebelum (waktu sebelum keberangkatan). (2) 空港 (くうこう) = bandara, tempat naik pesawat dan ada toko bebas bea. (3) 着いてから = setelah tiba.',
    level: 'hard',
  },
  {
    title: 'Berkunjung ke Rumah Teman di Luar Negeri',
    lines: [
      { speaker: 'A', jp: '佐藤さんは ___1___ へ 行った ことが ありますか。', id: 'Sato, apakah kamu pernah pergi ke luar negeri?' },
      { speaker: 'B', jp: 'はい、去年の 夏に タイへ 行きました。大学で 知り合った 友達の 家に 泊まりましたよ。', id: 'Ya, musim panas tahun lalu saya pergi ke Thailand. Saya menginap di rumah teman yang saya kenal di universitas lho.' },
      { speaker: 'A', jp: 'わあ、いいですね！ 向こうでは どんな ことを しましたか。', id: 'Wah, bagus sekali! Di sana kamu melakukan hal seperti apa?' },
      { speaker: 'B', jp: '古い お寺を 見 ___2___、市場で 美味しい 料理を 食べたり しました。', id: 'Saya melakukan hal-hal seperti melihat kuil tua dan makan masakan enak di pasar.' },
      { speaker: 'A', jp: '友達の ご家族も 優しかったですか。', id: 'Apakah keluarga temanmu juga baik hati?' },
      { speaker: 'B', jp: 'ええ、とても 親切で、帰る 時に きれいな 布を ___3___ よ。', id: 'Ya, sangat ramah, dan saat pulang saya diberi kain yang indah lho.' },
      { speaker: 'A', jp: '素敵な 思い出ですね！ 私も いつか 友達の 国へ 遊びに 行きたいと 思います。', id: 'Kenangan yang indah ya! Saya juga suatu hari ingin pergi berkunjung ke negara teman.' }
    ],
    answers: ['外国', 'たり', 'もらいました'],
    distractors: ['公園', 'ながら', 'あげました'],
    exp: '(1) 外国 (がいこく) = luar negeri, sesuai konteks perjalanan ke Thailand. (2) ～たり～たりしました = melakukan kegiatan seperti A dan B (見たり、食べたりしました). (3) もらいました = menerima (pemberian dari keluarga teman).',
    level: 'hard',
  },
  {
    title: 'Bekerja Sambil Minum Kopi di Kafe',
    lines: [
      { speaker: 'A', jp: '鈴木さん、いつも レポートは どこで 書いて いますか。', id: 'Suzuki, biasanya kamu menulis laporan di mana?' },
      { speaker: 'B', jp: '家の 部屋は テレビが あって 集中できない ___1___、よく 駅の 近くの ___2___ へ 行きます。', id: 'Karena di kamar rumah ada TV sehingga tidak bisa fokus, saya sering pergi ke kafe dekat stasiun.' },
      { speaker: 'A', jp: 'ああ、あそこは 静かですね。でも、長い 時間 いても いいんですか。', id: 'Oh, di sana tenang ya. Tapi, apakah boleh berada di sana untuk waktu yang lama?' },
      { speaker: 'B', jp: 'ええ、店員さんに 聞きましたけれど、混んで いない 時間なら 勉強しても いいそうです。', id: 'Ya, saya sudah bertanya kepada pelayan, katanya kalau jam tidak ramai boleh belajar di sana.' },
      { speaker: 'A', jp: 'それは いいですね。コーヒーを 飲み ___3___ 仕事や 勉強が できるんですね。', id: 'Itu bagus sekali. Bisa bekerja atau belajar sambil minum kopi ya.' },
      { speaker: 'B', jp: 'はい、Wi-Fiも 使えるので とても 便利だと 思います。', id: 'Ya, karena Wi-Fi juga bisa dipakai, saya rasa sangat praktis.' },
      { speaker: 'A', jp: '今度 私も パソコンを 持って 行って みたいです。', id: 'Lain kali saya juga ingin mencoba pergi membawa laptop.' },
      { speaker: 'B', jp: 'ぜひ 行って みて ください。窓の 近くの 席が 特におすすめですよ。', id: 'Silakan dicoba. Kursi dekat jendela terutama sangat saya rekomendasikan lho.' }
    ],
    answers: ['ので', '喫茶店', 'ながら'],
    distractors: ['けれど', '交番', 'てから'],
    exp: '(1) ～ので = karena (menjelaskan alasan tidak menulis di kamar). (2) 喫茶店 (きっさてん) = kafe/kedai kopi, sesuai konteks pelayan dan minum kopi. (3) 飲みながら = sambil minum (dua kegiatan bersamaan).',
    level: 'hard',
  },
  {
    title: 'Tersesat di Sekitar Persimpangan Besar',
    lines: [
      { speaker: 'A', jp: 'すみません、地図を 見ながら 歩いて いるんです ___1___、道に 迷って しまいました。', id: 'Permisi, saya berjalan sambil melihat peta, tetapi saya tersesat.' },
      { speaker: 'B', jp: 'どちらへ いらっしゃるんですか。', id: 'Anda hendak pergi ke mana?' },
      { speaker: 'A', jp: '新しく できた パンの 店を 探して います。大きい ___2___ の 近くにあると 聞きました。', id: 'Saya sedang mencari toko roti yang baru buka. Saya dengar ada di dekat perempatan besar.' },
      { speaker: 'B', jp: 'ああ、あの 有名な 店ですね。今は 少し 通り過ぎて しまいましたよ。', id: 'Oh, toko terkenal itu ya. Sekarang Anda sudah sedikit melewatinya lho.' },
      { speaker: 'A', jp: 'そうなんですか！ ここから どう 戻れば いいですか。', id: 'Benarkah! Dari sini bagaimana cara kembalinya?' },
      { speaker: 'B', jp: 'まず あの 銀行の 角まで 戻って ___3___、右へ 曲がって ください。', id: 'Pertama, setelah kembali sampai pojok bank itu, tolong belok ke kanan.' },
      { speaker: 'A', jp: '右へ 曲がると、交差点の すぐ 手前に ありますか。', id: 'Kalau belok kanan, apakah ada tepat sebelum perempatan?' },
      { speaker: 'B', jp: 'はい、赤い ドアが 目印なので、すぐ 見つかると 思いますよ。', id: 'Ya, karena pintu merah adalah tandanya, saya rasa akan langsung ketemu lho.' }
    ],
    answers: ['けれど', '交差点', 'から'],
    distractors: ['ので', '玄関', 'まえに'],
    exp: '(1) ～んですけれど = ...tetapi (memperkenalkan situasi/masalah dengan sopan). (2) 交差点 (こうさてん) = perempatan/persimpangan jalan, ditegaskan kembali di baris 7. (3) 戻ってから = setelah kembali (urutan langkah).',
    level: 'hard',
  },
  {
    title: 'Persiapan Pesta Kecil di Dapur dan Halaman',
    lines: [
      { speaker: 'A', jp: '明日は 妹の 誕生日なので、家で 小さい パーティーを します。', id: 'Karena besok ulang tahun adik perempuan saya, kami akan mengadakan pesta kecil di rumah.' },
      { speaker: 'B', jp: '楽しそうですね！ 料理は 自分で 作るんですか。', id: 'Kedengarannya menyenangkan! Apakah masakannya kamu buat sendiri?' },
      { speaker: 'A', jp: 'はい、朝から 母と ___1___ で ケーキを 焼いたり、サラダを 作ったり する 予定です。', id: 'Ya, mulai pagi rencananya saya bersama ibu akan memanggang kue dan membuat salad di dapur.' },
      { speaker: 'B', jp: '天気が よければ、広い ___2___ で 食べるのも いいですね。', id: 'Kalau cuacanya bagus, makan di halaman luas juga asyik ya.' },
      { speaker: 'A', jp: 'そうですね！ テーブルを 出して、きれいな 花も 飾ろうと 思います。', id: 'Benar juga! Saya berencana mengeluarkan meja dan menghias dengan bunga indah juga.' },
      { speaker: 'B', jp: '妹さんには どんな プレゼントを ___3___ つもりですか。', id: 'Rencananya hadiah seperti apa yang akan kamu berikan kepada adikmu?' },
      { speaker: 'A', jp: 'ずっと 欲しがって いた 小さい かばんを あげる ことに しました。きっと 喜ぶと 思います。', id: 'Saya putuskan memberinya tas kecil yang sudah lama ia inginkan. Saya rasa ia pasti senang.' }
    ],
    answers: ['台所', '庭', 'あげる'],
    distractors: ['玄関', '橋', 'もらう'],
    exp: '(1) 台所 (だいどころ) = dapur, tempat memanggang kue dan membuat salad. (2) 庭 (にわ) = halaman rumah, cocok dengan syarat cuaca bagus (天気がよければ). (3) あげる = memberikan (kepada adik perempuan, ditegaskan juga di baris 7).',
    level: 'hard',
  },
  {
    title: 'Memilih Universitas dan Tempat Tinggal',
    lines: [
      { speaker: 'A', jp: '来年、どこの ___1___ を 受けるか もう 決めましたか。', id: 'Apakah kamu sudah memutuskan mau mendaftar ujian universitas mana tahun depan?' },
      { speaker: 'B', jp: 'まだ 迷って います。東京の 大学は 便利ですけれど、物価が 高いと ___2___。', id: 'Saya masih bingung. Universitas di Tokyo praktis, tetapi saya pikir biaya hidupnya mahal.' },
      { speaker: 'A', jp: '確かに そうですね。静かな 町に ある 大学は どうですか。', id: 'Memang benar ya. Bagaimana dengan universitas yang ada di kota tenang?' },
      { speaker: 'B', jp: 'ええ、自然が 多い 場所の ほうが 勉強に 集中できると 思います。', id: 'Ya, saya rasa tempat yang banyak alamnya lebih membuat fokus belajar.' },
      { speaker: 'A', jp: 'いつまでに 願書を 出さなければ ___3___ か。', id: 'Sampai kapan harus mengumpulkan formulir pendaftarannya?' },
      { speaker: 'B', jp: '来月の 十五日 まえに 出さなければ なりません。だから、今週中に 決める つもりです。', id: 'Harus dikumpulkan sebelum tanggal lima belas bulan depan. Karena itu, rencananya saya putuskan dalam minggu ini.' },
      { speaker: 'A', jp: '見学に 行って から 決めるのも いいと 思いますよ。', id: 'Saya rasa memutuskan setelah pergi berkunjung melihat kampus juga bagus lho.' },
      { speaker: 'B', jp: 'そうですね。今度の 日曜日に 二つの 大学を 見に 行って みます。', id: 'Benar juga. Hari Minggu nanti saya akan coba pergi melihat dua universitas itu.' }
    ],
    answers: ['大学', '思います', 'なりません'],
    distractors: ['会社', '言います', 'いけません'],
    exp: '(1) 大学 (だいがく) = universitas, sesuai konteks ujian masuk dan formulir pendaftaran (願書). (2) ～と思います = menurut saya / saya pikir (menyatakan pendapat pribadi). (3) ～なければなりません = harus (ditegaskan juga pada jawaban B).',
    level: 'hard',
  }
];
