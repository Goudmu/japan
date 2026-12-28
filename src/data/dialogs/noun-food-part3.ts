import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_FOOD_PART3: QuizDialogRaw[] = [
  // =========================================================================
  // MEDIUM (10 dialogs)
  // =========================================================================
  {
    title: 'Memesan Kari di Restoran',
    lines: [
      { speaker: 'A', jp: 'いらっしゃいませ。ご注文は お決まりですか。', id: 'Selamat datang. Apakah pesanannya sudah ditentukan?' },
      { speaker: 'B', jp: 'ええと、牛肉の カレーと ___1___ の カレーが ありますね。', id: 'Mmm, ada kari daging sapi dan kari daging ayam ya.' },
      { speaker: 'A', jp: 'はい。今日は 鶏肉の カレーが とても 人気ですよ。', id: 'Ya. Hari ini kari daging ayam sangat populer lho.' },
      { speaker: 'B', jp: 'そうですか。牛肉 ___2___ 鶏肉の ほうが 好きですから、それに します。', id: 'Begitu ya. Karena saya lebih suka daging ayam daripada daging sapi, saya pilih itu.' },
      { speaker: 'A', jp: 'かしこまりました。飲み物は いかがですか。', id: 'Baik. Bagaimana dengan minumannya?' },
      { speaker: 'B', jp: '冷たい ___3___ を 一つ ください。', id: 'Tolong satu gelas air dingin.' }
    ],
    answers: ['鶏肉', 'より', '水'],
    distractors: ['豚肉', 'から', '塩'],
    exp: '(1) 鶏肉 (とりにく) = daging ayam (dikonfirmasi pelayan di baris ke-3: 鶏肉のカレー). (2) より = daripada (pola perbandingan AよりBのほうが). (3) 冷たい水 = air dingin.',
    level: 'medium',
  },
  {
    title: 'Belanja Buah di Pasar Pagi',
    lines: [
      { speaker: 'A', jp: 'おはようございます！ 今日は 新鮮な ___1___ が たくさん ありますよ。', id: 'Selamat pagi! Hari ini ada banyak buah-buahan segar lho.' },
      { speaker: 'B', jp: 'わあ、どれも 美味しそうですね。りんごは いくらですか。', id: 'Wah, semuanya kelihatan enak ya. Apelnya berapa harganya?' },
      { speaker: 'A', jp: 'りんごは 一つ 百五十円です。甘い ___2___ も おすすめですよ。', id: 'Apel satu buah 150 yen. Jeruk yang manis juga direkomendasikan lho.' },
      { speaker: 'B', jp: 'みかんは 妹が 大好きですから、買いたいです。五個 いくらですか。', id: 'Karena adik perempuan sangat suka jeruk, saya ingin beli. Lima buah berapa?' },
      { speaker: 'A', jp: '五個で 三百円です。安く して いますよ。', id: 'Lima buah 300 yen. Sedang saya murahkan lho.' },
      { speaker: 'B', jp: 'いいですね！ じゃあ、りんごと みかんを 五個ずつ ___3___ 。', id: 'Bagus sekali! Kalau begitu, tolong apel dan jeruk masing-masing lima buah.' }
    ],
    answers: ['果物', 'みかん', 'ください'],
    distractors: ['野菜', '卵', 'あります'],
    exp: '(1) 果物 (くだもの) = buah-buahan (merujuk pada apel dan jeruk). (2) みかん = jeruk (dikonfirmasi di baris ke-4). (3) ～をください = tolong berikan ... (saat membeli).',
    level: 'medium',
  },
  {
    title: 'Menyiapkan Teh untuk Tamu',
    lines: [
      { speaker: 'A', jp: 'もうすぐ 三時ですね。お客さんが 来ますから、___1___ を 準備しましょう。', id: 'Sebentar lagi jam tiga ya. Karena tamu akan datang, ayo siapkan teh hijau.' },
      { speaker: 'B', jp: '分かりました。温かい お茶を 入れますね。', id: 'Baik. Saya buatkan teh hijau hangat ya.' },
      { speaker: 'A', jp: 'ありがとう。それから、昨日 買った 和風の ___2___ も お皿に 出して ください。', id: 'Terima kasih. Lalu, tolong keluarkan juga kue manis ala Jepang yang dibeli kemarin ke piring.' },
      { speaker: 'B', jp: 'はい、テーブルに 並べて いますよ。コーヒーも 要りますか。', id: 'Ya, sedang saya tata di meja lho. Apakah perlu kopi juga?' },
      { speaker: 'A', jp: 'お客さんは コーヒーより ___3___ の ほうが 好きだと 言って いました。', id: 'Tamunya bilang lebih suka teh hitam daripada kopi.' },
      { speaker: 'B', jp: 'そうですか。じゃあ、紅茶も いつでも 入れられる ように して おきますね。', id: 'Begitu ya. Kalau begitu, saya siapkan juga agar teh hitam bisa diseduh kapan saja ya.' }
    ],
    answers: ['お茶', 'お菓子', '紅茶'],
    distractors: ['お酒', '醤油', 'ビール'],
    exp: '(1) お茶 (おちゃ) = teh hijau (dikonfirmasi di baris ke-2: 温かいお茶). (2) お菓子 (おかし) = kue manis/camilan. (3) 紅茶 (こうちゃ) = teh hitam (dikonfirmasi di baris ke-6).',
    level: 'medium',
  },
  {
    title: 'Makan Siang di Taman',
    lines: [
      { speaker: 'A', jp: '今日は とても いい 天気ですね。公園で ___1___ を 食べませんか。', id: 'Hari ini cuacanya sangat bagus ya. Maukah makan siang di taman?' },
      { speaker: 'B', jp: 'いいですね！ もう 十二時半ですから、お腹が すきました。', id: 'Bagus sekali! Karena sudah jam setengah satu, saya sudah lapar.' },
      { speaker: 'A', jp: '駅の 前の 店は 今 とても こんで いますよ。', id: 'Toko di depan stasiun sekarang sangat ramai lho.' },
      { speaker: 'B', jp: 'じゃあ、近くの 店で 焼きたての ___2___ を 買いましょう。', id: 'Kalau begitu, ayo beli roti yang baru dipanggang di toko dekat sini.' },
      { speaker: 'A', jp: '賛成です！ 飲み物は 冷たい ___3___ が 飲みたいです。', id: 'Setuju! Untuk minumannya saya ingin minum jus dingin.' },
      { speaker: 'B', jp: '私も オレンジジュースを 買います。', id: 'Saya juga akan membeli jus jeruk.' },
      { speaker: 'A', jp: 'では、ベンチが あいて いる うちに 行きましょう。', id: 'Kalau begitu, ayo pergi selagi bangkunya masih kosong.' }
    ],
    answers: ['昼ご飯', 'パン', 'ジュース'],
    distractors: ['朝ご飯', '魚', '塩'],
    exp: '(1) 昼ご飯 (ひるごはん) = makan siang (sesuai waktu 十二時半). (2) パン = roti (sesuai 焼きたて = baru dipanggang). (3) ジュース = jus (dikonfirmasi オレンジジュース).',
    level: 'medium',
  },
  {
    title: 'Membeli Bahan Sup Sayur',
    lines: [
      { speaker: 'A', jp: '今晩は 温かい スープを 作りたいです。___1___ を たくさん 入れましょう。', id: 'Malam ini saya ingin membuat sup hangat. Ayo masukkan banyak sayuran.' },
      { speaker: 'B', jp: 'いいですね。にんじんと キャベツと 玉ねぎを 買いましょうか。', id: 'Bagus ya. Bagaimana kalau kita beli wortel, kubis, dan bawang bombai?' },
      { speaker: 'A', jp: 'はい、お願いします。それから、味付けに 使う ___2___ が 家に ありません。', id: 'Ya, tolong ya. Lalu, garam yang dipakai untuk bumbu tidak ada di rumah.' },
      { speaker: 'B', jp: '塩ですね。あそこの 棚に ありますから、取って きます。', id: 'Garam ya. Ada di rak sana, jadi saya ambilkan.' },
      { speaker: 'A', jp: 'ありがとう。スープに ___3___ も 入れると もっと 美味しく なりますよ。', id: 'Terima kasih. Kalau memasukkan telur juga ke dalam sup, rasanya jadi makin enak lho.' },
      { speaker: 'B', jp: '本当ですね！ じゃあ、卵も 一パック 買いましょう。', id: 'Benar juga ya! Kalau begitu, ayo beli satu pak telur juga.' }
    ],
    answers: ['野菜', '塩', '卵'],
    distractors: ['果物', '砂糖', '魚'],
    exp: '(1) 野菜 (やさい) = sayuran (merujuk pada にんじん, キャベツ, 玉ねぎ). (2) 塩 (しお) = garam (dikonfirmasi di baris ke-4). (3) 卵 (たまご) = telur (dikonfirmasi di baris ke-6).',
    level: 'medium',
  },
  {
    title: 'Kopi Panas di Pagi yang Dingin',
    lines: [
      { speaker: 'A', jp: '今朝は 本当に 寒いですね。手が 冷たく なって います。', id: 'Pagi ini benar-benar dingin ya. Tangan saya jadi dingin.' },
      { speaker: 'B', jp: 'そうですね。温かい ___1___ を 飲みませんか。今 いれましたよ。', id: 'Benar ya. Maukah minum kopi hangat? Baru saja saya seduh lho.' },
      { speaker: 'A', jp: 'ありがとうございます！ いい 香りですね。私は ブラックより ___2___ を 入れる ほうが 好きです。', id: 'Terima kasih! Aromanya harum ya. Saya lebih suka memasukkan susu daripada kopi hitam.' },
      { speaker: 'B', jp: '牛乳は 冷蔵庫に ありますよ。すぐ 持って きますね。', id: 'Susu ada di kulkas lho. Segera saya bawakan ya.' },
      { speaker: 'A', jp: 'すみません、___3___ も 少し ください。甘い ほうが 落ち着きますから。', id: 'Maaf, tolong sedikit gula juga. Karena yang manis lebih menenangkan.' },
      { speaker: 'B', jp: 'はい、どうぞ。ゆっくり 飲んで 温まって ください。', id: 'Ini, silakan. Silakan minum pelan-pelan agar tubuh menghangat.' }
    ],
    answers: ['コーヒー', '牛乳', '砂糖'],
    distractors: ['ビール', '醤油', '塩'],
    exp: '(1) コーヒー = kopi (dikonfirmasi di baris ke-3: ブラック = kopi hitam). (2) 牛乳 (ぎゅうにゅう) = susu sapi (dikonfirmasi di baris ke-4). (3) 砂糖 (さとう) = gula (sesuai 甘い = manis).',
    level: 'medium',
  },
  {
    title: 'Memilih Lauk untuk Makan Malam',
    lines: [
      { speaker: 'A', jp: '今日の ___1___ は どうしますか。スーパーで 何か 買って 帰りましょう。', id: 'Makan malam hari ini bagaimana? Ayo beli sesuatu di supermarket sebelum pulang.' },
      { speaker: 'B', jp: '昨日は 牛肉を 食べましたから、今日は ___2___ が 食べたいです。', id: 'Karena kemarin sudah makan daging sapi, hari ini saya ingin makan ikan.' },
      { speaker: 'A', jp: 'いいですね。あそこに 新鮮な さばが 売って いますよ。', id: 'Bagus ya. Di sana ada ikan makarel segar yang dijual lho.' },
      { speaker: 'B', jp: '焼き魚に しましょうか。___3___ より 体の ために いいですよね。', id: 'Bagaimana kalau kita buat ikan bakar? Lebih baik untuk tubuh daripada daging ya.' },
      { speaker: 'A', jp: 'そうですね。では、さばを 二切れ 買いましょう。', id: 'Benar ya. Kalau begitu, ayo beli dua potong ikan makarel.' },
      { speaker: 'B', jp: '味噌汁の 野菜も 少し 買って ください。', id: 'Tolong beli sedikit sayuran untuk sup miso juga ya.' },
      { speaker: 'A', jp: '分かりました。レジの 近くで 待って いて ください。', id: 'Baik. Tolong tunggu di dekat kasir ya.' }
    ],
    answers: ['晩ご飯', '魚', '肉'],
    distractors: ['朝ご飯', 'パン', '水'],
    exp: '(1) 晩ご飯 (ばんごはん) = makan malam (konteks belanja sepulang kerja/sekolah). (2) 魚 (さかな) = ikan (dikonfirmasi さば dan 焼き魚). (3) 肉 (にく) = daging (pembanding dengan ikan).',
    level: 'medium',
  },
  {
    title: 'Mencoba Kue Manis Baru',
    lines: [
      { speaker: 'A', jp: '駅の 近くに 新しい ___1___ の 店が できましたよ。知って いますか。', id: 'Di dekat stasiun ada toko kue manis/camilan baru lho. Apakah kamu tahu?' },
      { speaker: 'B', jp: 'いいえ、知りませんでした！ どんな ものが 売って いますか。', id: 'Tidak, saya belum tahu! Barang seperti apa yang dijual?' },
      { speaker: 'A', jp: '___2___ の パイや チーズケーキが とても 有名です。', id: 'Pai apel dan kue keju di sana sangat terkenal.' },
      { speaker: 'B', jp: 'わあ、りんごパイは 大好きです！ 帰り道に 寄って みませんか。', id: 'Wah, saya sangat suka pai apel! Maukah mampir di jalan pulang?' },
      { speaker: 'A', jp: 'いいですね！ 店で ___3___ も 一緒に 飲めますよ。', id: 'Bagus sekali! Di tokonya kita bisa minum minuman juga bersama-sama lho.' },
      { speaker: 'B', jp: 'じゃあ、パイを 一つと 紅茶を 頼みましょう。楽しみです！', id: 'Kalau begitu, ayo pesan satu pai dan teh hitam. Tidak sabar!' }
    ],
    answers: ['お菓子', 'りんご', '飲み物'],
    distractors: ['ご飯', '豚肉', '食べ物'],
    exp: '(1) お菓子 (おかし) = kue manis/camilan (merujuk pada pai dan cheesecake). (2) りんご = apel (dikonfirmasi りんごパイ di baris ke-4). (3) 飲み物 (のみもの) = minuman (sesuai 飲めます dan 紅茶).',
    level: 'medium',
  },
  {
    title: 'Sarapan Cepat di Rumah',
    lines: [
      { speaker: 'A', jp: 'もう 七時半ですよ！ 早く 起きて ___1___ を 食べて ください。', id: 'Sudah jam setengah delapan lho! Tolong cepat bangun dan makan sarapan.' },
      { speaker: 'B', jp: 'すみません、今 行きます！ 今日は 何が ありますか。', id: 'Maaf, saya segera ke sana! Hari ini ada apa?' },
      { speaker: 'A', jp: 'トーストと ゆで___2___ を 用意して いますよ。', id: 'Saya sudah menyiapkan roti panggang dan telur rebus lho.' },
      { speaker: 'B', jp: 'ありがとう。時間が ありませんから、急いで 食べます。', id: 'Terima kasih. Karena tidak ada waktu, saya makan dengan cepat.' },
      { speaker: 'A', jp: '冷たい ___3___ も 飲んで ください。体に いいですから。', id: 'Tolong minum susu dingin juga. Karena bagus untuk tubuh.' },
      { speaker: 'B', jp: 'はい、いただきます！ 食べてから すぐ 家を 出ます。', id: 'Ya, selamat makan! Setelah makan saya segera berangkat dari rumah.' }
    ],
    answers: ['朝ご飯', '卵', '牛乳'],
    distractors: ['晩ご飯', '魚', 'ビール'],
    exp: '(1) 朝ご飯 (あさごはん) = sarapan (sesuai waktu 七時半 pagi dan bangun tidur). (2) 卵 (たまご) = telur (ゆで卵 = telur rebus). (3) 牛乳 (ぎゅうにゅう) = susu sapi (minuman sehat saat sarapan).',
    level: 'medium',
  },
  {
    title: 'Membeli Bumbu di Toko',
    lines: [
      { speaker: 'A', jp: 'すみません、日本の ___1___ を 探して いますが、どこに ありますか。', id: 'Permisi, saya sedang mencari kecap asin Jepang, ada di mana ya?' },
      { speaker: 'B', jp: '醤油ですね。あちらの 三番目の 棚に ありますよ。', id: 'Kecap asin ya. Ada di rak ketiga di sebelah sana lho.' },
      { speaker: 'A', jp: 'ありがとうございます。料理に 使う ___2___ も 一緒に 買いたいです。', id: 'Terima kasih. Saya ingin membeli garam yang dipakai untuk memasak juga sekalian.' },
      { speaker: 'B', jp: '塩は 醤油の すぐ 隣に 並べて あります。', id: 'Garam ditata persis di sebelah kecap asin.' },
      { speaker: 'A', jp: '分かりやすいですね。甘い ___3___ も 同じ 棚ですか。', id: 'Mudah dimengerti ya. Apakah gula yang manis juga di rak yang sama?' },
      { speaker: 'B', jp: 'はい、調味料は 全部 その 棚に ありますよ。', id: 'Ya, semua bumbu dapur ada di rak itu lho.' },
      { speaker: 'A', jp: '助かりました。案内して くれて ありがとうございます。', id: 'Sangat terbantu. Terima kasih sudah menunjukkan tempatnya.' }
    ],
    answers: ['醤油', '塩', '砂糖'],
    distractors: ['牛乳', '紅茶', '野菜'],
    exp: '(1) 醤油 (しょうゆ) = kecap asin (dikonfirmasi pelayan di baris ke-2). (2) 塩 (しお) = garam (dikonfirmasi di baris ke-4). (3) 砂糖 (さとう) = gula (sesuai ciri 甘い = manis dan kategori 調味料 = bumbu).',
    level: 'medium',
  },

  // =========================================================================
  // HARD (10 dialogs)
  // =========================================================================
  {
    title: 'Aturan Makan di Perpustakaan',
    lines: [
      { speaker: 'A', jp: 'すみません、この 図書館の 中で お菓子を 食べ___1___ か。', id: 'Permisi, bolehkah makan camilan di dalam perpustakaan ini?' },
      { speaker: 'B', jp: 'いいえ、本が よごれますから、図書館の 中で ___2___ を 食べては いけません。', id: 'Tidak, karena buku bisa kotor, dilarang makan makanan di dalam perpustakaan.' },
      { speaker: 'A', jp: 'そうですか。分かりました。では、ペットボトルの 水を 飲んでも いいですか。', id: 'Begitu ya. Baiklah. Kalau begitu, bolehkah minum air botol plastik?' },
      { speaker: 'B', jp: 'はい、ふたが しまる 飲み物なら いいですよ。でも、コーヒーは こぼれやすいので 気をつけて ください。', id: 'Ya, kalau minuman yang tutupnya rapat boleh lho. Tapi karena kopi mudah tumpah, harap berhati-hati.' },
      { speaker: 'A', jp: '承知しました。昼ご飯は 図書館に 入る ___3___ 食べて きます。', id: 'Saya mengerti. Makan siang akan saya makan sebelum masuk ke perpustakaan.' },
      { speaker: 'B', jp: '一階に 食堂が ありますので、そちらを ご利用 ください。', id: 'Karena ada kantin di lantai satu, silakan gunakan tempat tersebut.' },
      { speaker: 'A', jp: '教えて くれて ありがとうございます。そう します。', id: 'Terima kasih sudah memberi tahu. Saya akan lakukan itu.' }
    ],
    answers: ['てもいいです', '食べ物', 'まえに'],
    distractors: ['てはいけません', '飲み物', 'てから'],
    exp: '(1) ～てもいいですか = bolehkah ...? (meminta izin makan camilan). (2) 食べ物 (たべもの) = makanan (objek dari 食べてはいけません). (3) ～まえに = sebelum (makan siang sebelum masuk perpustakaan).',
    level: 'hard',
  },
  {
    title: 'Belajar Memasak dari Ibu',
    lines: [
      { speaker: 'A', jp: 'ミキさんは いつも 美味しそうな お弁当を 作って いますね。', id: 'Miki-san selalu membuat bekal bento yang kelihatannya enak ya.' },
      { speaker: 'B', jp: 'ありがとうございます。実は、去年 母に 日本___1___ を 教えて もらいました。', id: 'Terima kasih. Sebenarnya, tahun lalu saya diajari masakan Jepang oleh ibu.' },
      { speaker: 'A', jp: 'へえ、素敵ですね！ どんな ものを 作った ことが ありますか。', id: 'Wah, keren ya! Pernah membuat masakan apa saja?' },
      { speaker: 'B', jp: '肉じゃがや 卵焼きを 作りました。野菜を よく 洗っ___2___ 切る ことが 大切だと 習いました。', id: 'Saya membuat nikujaga dan tamagoyaki. Saya belajar bahwa penting untuk mencuci sayuran baik-baik lalu memotongnya.' },
      { speaker: 'A', jp: 'なるほど。味付けは むずかしいですか。', id: 'Begitu ya. Apakah membumbuinya sulit?' },
      { speaker: 'B', jp: '最初は 失敗しましたけれど、醤油と 砂糖の バランスが 分かれば 簡単だと ___3___ 。', id: 'Awalnya saya gagal, tetapi menurut saya kalau sudah tahu keseimbangan kecap asin dan gula, itu mudah.' },
      { speaker: 'A', jp: '私も 今度 休みの 日に 音楽を 聞きながら 作って みたいです。', id: 'Lain kali di hari libur saya juga ingin mencoba memasak sambil mendengarkan musik.' },
      { speaker: 'B', jp: 'ぜひ やって みて ください。楽しいですよ！', id: 'Silakan dicoba ya. Menyenangkan lho!' }
    ],
    answers: ['料理', 'てから', '思います'],
    distractors: ['果物', 'まえに', '飲みます'],
    exp: '(1) 料理 (りょうり) = masakan (日本料理 = masakan Jepang). (2) ～てから = setelah melakukan ... (mencuci sayuran dulu baru memotong). (3) ～と思います = menurut saya / saya pikir.',
    level: 'hard',
  },
  {
    title: 'Pesta Barbeku Akhir Pekan',
    lines: [
      { speaker: 'A', jp: '今度の 土曜日に 川の 近くで バーベキューを しますね。買い物は どうしますか。', id: 'Hari Sabtu depan kita barbeku di dekat sungai ya. Belanjanya bagaimana?' },
      { speaker: 'B', jp: 'みんなが 食べやすい ように、___1___ と 鶏肉と 野菜を たくさん 買いましょう。', id: 'Agar mudah dimakan semua orang, ayo beli banyak daging sapi, daging ayam, dan sayuran.' },
      { speaker: 'A', jp: '分かりました。アリさんは 豚肉が 食べられないので、間違えない ように 気を つけ___2___ 。', id: 'Baik. Karena Ari-san tidak bisa makan daging babi, kita harus berhati-hati agar tidak salah.' },
      { speaker: 'B', jp: 'そうですね。お皿も 別々に 準備した ほうが いいと 思います。', id: 'Benar ya. Menurut saya lebih baik menyiapkan piringnya secara terpisah juga.' },
      { speaker: 'A', jp: '飲み物は どうしますか。冷たい お茶と ジュースだけで いいですか。', id: 'Minumannya bagaimana? Apakah cukup dengan teh hijau dingin dan jus saja?' },
      { speaker: 'B', jp: '車で 来ない 人は ___3___ も 飲みたいと 言って いましたから、少し 買いましょう。', id: 'Karena orang yang tidak datang naik mobil bilang ingin minum bir juga, ayo beli sedikit.' },
      { speaker: 'A', jp: '了解です。当日は 肉を 焼いたり、果物を 食べたり して 楽しみましょう。', id: 'Siap. Pada hari-H ayo bersenang-senang dengan memanggang daging, makan buah, dan lain-lain.' },
      { speaker: 'B', jp: '晴れると いいですね！ 金曜日の 夕方に 一緒に スーパーへ 行きましょう。', id: 'Semoga cerah ya! Ayo pergi ke supermarket bersama pada Jumat sore.' }
    ],
    answers: ['牛肉', 'なければなりません', 'ビール'],
    distractors: ['豚肉', 'てもいいです', '砂糖'],
    exp: '(1) 牛肉 (ぎゅうにく) = daging sapi (bukan 豚肉 karena Ari-san tidak bisa makan babi). (2) なければなりません = harus (harus berhati-hati agar tidak salah). (3) ビール = bir (konteks orang yang tidak menyetir mobil).',
    level: 'hard',
  },
  {
    title: 'Oleh-Oleh Makanan dari Teman',
    lines: [
      { speaker: 'A', jp: '昨日、静岡に 住んで いる 友達が お土産を 送って ___1___ よ。', id: 'Kemarin, teman yang tinggal di Shizuoka mengirimkan oleh-oleh untuk saya lho.' },
      { speaker: 'B', jp: 'わあ、いいですね！ 何が 入って いましたか。', id: 'Wah, bagus sekali! Ada apa saja di dalamnya?' },
      { speaker: 'A', jp: '静岡で 有名な ___2___ の 葉と、みかんの ゼリーです。', id: 'Daun teh hijau yang terkenal di Shizuoka, dan jeli jeruk.' },
      { speaker: 'B', jp: '静岡の お茶は とても 美味しいですよね。以前 旅行で 飲んだ ことが あります。', id: 'Teh hijau Shizuoka sangat enak ya. Dulu saya pernah meminumnya saat berwisata.' },
      { speaker: 'A', jp: '本当ですか。ちょうど 今 お湯を わかした ところなので、一緒に 飲みませんか。', id: 'Benarkah? Kebetulan saya baru saja merebus air panas, maukah minum bersama?' },
      { speaker: 'B', jp: 'ありがとうございます！ ぜひ いただきたいです。', id: 'Terima kasih! Saya mau sekali.' },
      { speaker: 'A', jp: 'じゃあ、ゼリーを 食べ___3___ 、ゆっくり お話ししましょう。', id: 'Kalau begitu, ayo mengobrol dengan santai sambil makan jeli.' }
    ],
    answers: ['くれました', 'お茶', 'ながら'],
    distractors: ['あげました', 'コーヒー', 'まえに'],
    exp: '(1) くれました = memberi (dari orang lain kepada saya). (2) お茶 (おちゃ) = teh hijau (dikonfirmasi di baris ke-4: 静岡のお茶). (3) ～ながら = sambil (mengobrol sambil makan jeli).',
    level: 'hard',
  },
  {
    title: 'Diet Sehat dan Olahraga',
    lines: [
      { speaker: 'A', jp: '最近、少し 太って しまった___1___ 、食生活を 見直して います。', id: 'Akhir-akhir ini karena agak gemuk, saya sedang meninjau ulang pola makan.' },
      { speaker: 'B', jp: 'そうなんですか。どんな ことに 気をつけて いますか。', id: 'Begitu ya. Hal apa saja yang sedang kamu perhatikan?' },
      { speaker: 'A', jp: '甘い お菓子を あまり 食べないで、___2___ と 魚を 多く 食べる ように して います。', id: 'Saya berusaha tidak banyak makan camilan manis, lalu lebih banyak makan sayuran dan ikan.' },
      { speaker: 'B', jp: 'すごいですね！ 私も 健康の ために 野菜を 食べなければ なりません。', id: 'Hebat ya! Demi kesehatan, saya juga harus makan sayuran.' },
      { speaker: 'A', jp: '夜は ご飯を 少なめに して います___3___ 、お腹が すく 時も あります。', id: 'Malam hari saya mengurangi nasi, tetapi kadang-kadang terasa lapar juga.' },
      { speaker: 'B', jp: 'そんな 時は、温かい スープや お茶を 飲むと いいと 思いますよ。', id: 'Saat seperti itu, menurut saya bagus kalau minum sup hangat atau teh hijau lho.' },
      { speaker: 'A', jp: 'いい アイデアですね！ 毎日 運動して から 水を たくさん 飲む ことも 続けて います。', id: 'Ide yang bagus ya! Saya juga meneruskan kebiasaan minum banyak air setelah berolahraga setiap hari.' },
      { speaker: 'B', jp: '無理を しないで 頑張って ください。応援して いますよ！', id: 'Jangan memaksakan diri dan semangat ya. Saya mendukungmu lho!' }
    ],
    answers: ['ので', '野菜', 'けれど'],
    distractors: ['より', '砂糖', 'ながら'],
    exp: '(1) ～ので = karena (alasan meninjau pola makan). (2) 野菜 (やさい) = sayuran (dikonfirmasi di baris ke-4: 野菜を食べなければなりません). (3) ～けれど = tetapi (mengurangi nasi, tetapi kadang lapar).',
    level: 'hard',
  },
  {
    title: 'Mencoba Masakan Daerah Jepang',
    lines: [
      { speaker: 'A', jp: '来月、初めて 北海道へ 旅行に 行く つもりです。', id: 'Bulan depan saya berencana pergi berwisata ke Hokkaido untuk pertama kalinya.' },
      { speaker: 'B', jp: 'いいですね！ 北海道は 美味しい 食べ物が たくさん ありますよ。', id: 'Bagus sekali! Di Hokkaido ada banyak makanan enak lho.' },
      { speaker: 'A', jp: '佐藤さんは 北海道へ 行った ___1___ か。おすすめの 料理は ありますか。', id: 'Apakah Sato-san pernah pergi ke Hokkaido? Apakah ada masakan yang direkomendasikan?' },
      { speaker: 'B', jp: 'はい、二回 あります。海の 近くなので、新鮮な ___2___ と ラーメンを ぜひ 食べて ください。', id: 'Ya, sudah dua kali. Karena dekat laut, tolong cobalah makan ikan segar dan ramen.' },
      { speaker: 'A', jp: 'わあ、楽しみですね！ 現地で 美味しい ___3___ も 飲んで みたいと 思います。', id: 'Wah, menyenangkan ya! Saya juga berpikir ingin mencoba minum sake enak di sana.' },
      { speaker: 'B', jp: '地元の お酒は とても 香りが いいですよ。飲みすぎない ように 気をつけて くださいね。', id: 'Sake lokal di sana aromanya sangat harum lho. Hati-hati jangan sampai minum terlalu banyak ya.' },
      { speaker: 'A', jp: 'はい！ 美味しい ものを 食べたり、景色を 見たり して 楽しんできます。', id: 'Ya! Saya akan bersenang-senang dengan makan makanan enak, melihat pemandangan, dan lain-lain.' }
    ],
    answers: ['ことがあります', '魚', 'お酒'],
    distractors: ['てはいけません', 'パン', '牛乳'],
    exp: '(1) ～たことがありますか = apakah pernah ...? (menanyakan pengalaman ke Hokkaido). (2) 魚 (さかな) = ikan (sesuai petunjuk 海の近く = dekat laut). (3) お酒 (おさけ) = sake/minuman beralkohol (dikonfirmasi di baris ke-6: 地元のお酒).',
    level: 'hard',
  },
  {
    title: 'Alergi Telur di Restoran',
    lines: [
      { speaker: 'A', jp: 'すみません、注文する まえに 一つ 質問して ___1___ か。', id: 'Permisi, sebelum memesan, bolehkah saya bertanya satu hal?' },
      { speaker: 'B', jp: 'はい、どうぞ。何でしょうか。', id: 'Ya, silakan. Ada apa ya?' },
      { speaker: 'A', jp: '実は、___2___ の アレルギーが あるので、入って いない 料理を 選びたいんです。', id: 'Sebenarnya, karena saya punya alergi telur, saya ingin memilih masakan yang tidak mengandungnya.' },
      { speaker: 'B', jp: 'かしこまりました。こちらの 天ぷらには 卵を 使って いますので、おすすめ できません。', id: 'Baik. Karena tempura yang ini memakai telur, tidak dapat saya rekomendasikan.' },
      { speaker: 'A', jp: '教えて くれて ありがとうございます。焼き魚定食は 大丈夫ですか。', id: 'Terima kasih sudah memberi tahu. Apakah paket ikan bakar tidak masalah?' },
      { speaker: 'B', jp: 'はい、焼き魚と ___3___ と 味噌汁の セットですので、卵は 全く 入って いません。', id: 'Ya, karena ini paket ikan bakar, nasi, dan sup miso, sama sekali tidak ada telurnya.' },
      { speaker: 'A', jp: '安心しました。じゃあ、焼き魚定食と 温かい お茶を お願いします。', id: 'Saya jadi tenang. Kalau begitu, tolong paket ikan bakar dan teh hijau hangat.' },
      { speaker: 'B', jp: 'かしこまりました。厨房にも しっかり 伝えて おきますね。', id: 'Baik. Akan saya sampaikan juga dengan jelas ke bagian dapur ya.' }
    ],
    answers: ['もいいです', '卵', 'ご飯'],
    distractors: ['はいけません', '水', 'ビール'],
    exp: '(1) 質問してもいいですか = bolehkah saya bertanya? (2) 卵 (たまご) = telur (dikonfirmasi pelayan di baris ke-4 dan ke-6). (3) ご飯 (ごはん) = nasi (komponen standar 定食 bersama ikan bakar dan sup miso).',
    level: 'hard',
  },
  {
    title: 'Menyiapkan Makan Malam untuk Orang Tua',
    lines: [
      { speaker: 'A', jp: '明日は 両親の 結婚記念日なので、私が 晩ご飯を 作って ___1___ つもりです。', id: 'Karena besok hari ulang tahun pernikahan orang tua, saya berencana memasakkan makan malam untuk mereka.' },
      { speaker: 'B', jp: 'わあ、親孝行ですね！ どんな 料理を 作りますか。', id: 'Wah, berbakti sekali ya! Masakan seperti apa yang akan kamu buat?' },
      { speaker: 'A', jp: '父は 牛肉が 好きで、母は 魚が 好きなので、両方 用意しなければ なりません。', id: 'Karena ayah suka daging sapi dan ibu suka ikan, saya harus menyiapkan keduanya.' },
      { speaker: 'B', jp: 'それは 大変そうですね。買い物は もう 終わりましたか。', id: 'Kelihatannya cukup repot ya. Apakah belanjanya sudah selesai?' },
      { speaker: 'A', jp: 'いいえ、明日 両親が 帰る ___2___ スーパーへ 行って 新鮮な 材料を 買います。', id: 'Belum, besok sebelum orang tua pulang, saya akan pergi ke supermarket membeli bahan segar.' },
      { speaker: 'B', jp: 'デザートも 作りますか。甘い ___3___ や ケーキが あると 喜びますよ。', id: 'Apakah membuat hidangan penutup juga? Kalau ada buah manis atau kue pasti mereka senang lho.' },
      { speaker: 'A', jp: 'そうですね！ いちごや りんごを 切ったり、紅茶を 淹れたり しようと 思います。', id: 'Benar juga ya! Saya berpikir untuk memotong stroberi dan apel, menyeduh teh hitam, dan lain-lain.' },
      { speaker: 'B', jp: 'きっと 素敵な 夜に なりますね。頑張って ください！', id: 'Pasti akan jadi malam yang indah ya. Semangat!' }
    ],
    answers: ['あげる', 'まえに', '果物'],
    distractors: ['くれる', 'てから', '醤油'],
    exp: '(1) 作ってあげる = membuatkan untuk orang lain (diikuti つもりです memakai bentuk kamus). (2) ～まえに = sebelum (belanja sebelum orang tua pulang). (3) 果物 (くだもの) = buah-buahan (dikonfirmasi いちごやりんご di baris ke-7).',
    level: 'hard',
  },
  {
    title: 'Menghemat Uang dengan Memasak Sendiri',
    lines: [
      { speaker: 'A', jp: '最近、毎日 外食して いた___1___ 、食費が とても 高く なりました。', id: 'Akhir-akhir ini karena setiap hari makan di luar, biaya makan jadi sangat mahal.' },
      { speaker: 'B', jp: '分かります。私も 節約しなければ ならないので、自分で 料理を 始めましたよ。', id: 'Saya mengerti. Karena saya juga harus berhemat, saya sudah mulai memasak sendiri lho.' },
      { speaker: 'A', jp: 'すごいですね！ どんな ものを よく 作って いますか。', id: 'Hebat ya! Masakan apa saja yang sering kamu buat?' },
      { speaker: 'B', jp: '週末に 安い ___2___ と 野菜を 買って、カレーを 作っ___3___ 、炒め物を 作ったり して います。', id: 'Pada akhir pekan saya membeli daging ayam yang murah dan sayuran, lalu membuat kari, membuat tumisan, dan lain-lain.' },
      { speaker: 'A', jp: '鶏肉は 牛肉より 安くて 美味しいですよね。私も 真似して みたいです。', id: 'Daging ayam memang lebih murah daripada daging sapi dan enak ya. Saya juga ingin menirunya.' },
      { speaker: 'B', jp: 'ご飯を たくさん 炊いて 冷凍して おくと、忙しい 朝も とても 便利だと 思います。', id: 'Menurut saya kalau menanak nasi banyak lalu membekukannya, di pagi yang sibuk pun jadi sangat praktis.' },
      { speaker: 'A', jp: 'いい ことを 聞きました！ 今週の 日曜日から 自炊を 始めます。', id: 'Saya mendapat info yang bagus! Mulai hari Minggu ini saya akan mulai memasak sendiri.' }
    ],
    answers: ['ので', '鶏肉', 'たり'],
    distractors: ['けれど', '牛肉', 'ながら'],
    exp: '(1) ～ので = karena (alasan biaya makan menjadi mahal). (2) 鶏肉 (とりにく) = daging ayam (dikonfirmasi di baris ke-5: 鶏肉は牛肉より安くて). (3) ～たり～たり = melakukan hal seperti ... dan ... (作ったり、作ったり).',
    level: 'hard',
  },
  {
    title: 'Minum Teh Sambil Membaca Buku',
    lines: [
      { speaker: 'A', jp: 'いらっしゃいませ。こちらは 本を 読み___1___ お茶が 飲める カフェです。', id: 'Selamat datang. Ini adalah kafe tempat Anda bisa minum teh sambil membaca buku.' },
      { speaker: 'B', jp: '素敵な 店ですね！ あの 棚の 本を 読んでも いいですか。', id: 'Toko yang indah ya! Bolehkah saya membaca buku di rak itu?' },
      { speaker: 'A', jp: 'はい、もちろんです。ただ、本に 飲み物を こぼさない ように 気をつけて ください。', id: 'Ya, tentu saja. Hanya saja, harap berhati-hati agar tidak menumpahkan minuman ke buku.' },
      { speaker: 'B', jp: '分かりました。温かい ___2___ を 一杯 お願いします。', id: 'Baik. Tolong satu cangkir teh hitam hangat.' },
      { speaker: 'A', jp: '紅茶ですね。甘い りんごの ケーキも ありますけれど、いかがですか。', id: 'Teh hitam ya. Ada kue apel manis juga, bagaimana?' },
      { speaker: 'B', jp: '美味しそうですね！ まだ この 店の ケーキを 食べた ことが ないので、一つ ください。', id: 'Kelihatannya enak ya! Karena saya belum pernah makan kue toko ini, tolong satu.' },
      { speaker: 'A', jp: 'かしこまりました。席で お待ち ください。すぐ お持ち します。', id: 'Baik. Silakan tunggu di kursi. Segera saya antarkan.' },
      { speaker: 'B', jp: 'ありがとうございます。静かだし、ゆっくり 過ごせ___3___ 思います。', id: 'Terima kasih. Tempatnya tenang, dan menurut saya bisa menghabiskan waktu dengan santai.' }
    ],
    answers: ['ながら', '紅茶', 'ると'],
    distractors: ['てから', '牛乳', 'ては'],
    exp: '(1) 読みながら = sambil membaca (dua kegiatan dilakukan bersamaan). (2) 紅茶 (こうちゃ) = teh hitam (dikonfirmasi pelayan di baris ke-5: 紅茶ですね). (3) 過ごせると思います = saya pikir bisa menghabiskan waktu dengan santai (bentuk potensial 過ごせる + と).',
    level: 'hard',
  }
];
