import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_FOOD_PART2: QuizDialogRaw[] = [
  {
    title: 'Membeli Roti di Toko Roti',
    lines: [
      { speaker: 'A', jp: 'いらっしゃいませ。どの ___1___ に しますか。', id: 'Selamat datang. Mau pilih roti yang mana?' },
      { speaker: 'B', jp: '明日の ___2___ に 食べます。甘い パンは ありますか。', id: 'Akan saya makan untuk sarapan besok. Apakah ada roti yang manis?' },
      { speaker: 'A', jp: 'はい、この クリームパンが 人気ですよ。', id: 'Ya, roti krim ini populer lho.' },
      { speaker: 'B', jp: '美味しそうですね。それを 二つ ___3___ 。', id: 'Kelihatannya enak ya. Tolong dua buah yang itu.' },
      { speaker: 'A', jp: 'かしこまりました。全部で 三百円です。', id: 'Baik. Semuanya 300 yen.' },
      { speaker: 'B', jp: 'はい、どうぞ。ありがとうございます。', id: 'Ini uangnya. Terima kasih.' }
    ],
    answers: ['パン', '朝ご飯', 'ください'],
    distractors: ['肉', '晩ご飯', 'あります'],
    exp: '(1) パン = roti (sesuai クリームパン di baris berikutnya). (2) 朝ご飯 (あさごはん) = sarapan (sesuai 明日の). (3) ～をください = tolong berikan ... (saat memesan/membeli).',
    level: 'medium',
  },
  {
    title: 'Memilih Teh Hitam di Kedai Teh',
    lines: [
      { speaker: 'A', jp: 'こんにちは。今日は コーヒーと ___1___ と どちらを 飲みますか。', id: 'Halo. Hari ini antara kopi dan teh hitam, mana yang mau diminum?' },
      { speaker: 'B', jp: '今日は 紅茶に します。熱いのが いいです。', id: 'Hari ini saya pilih teh hitam. Saya mau yang panas.' },
      { speaker: 'A', jp: '分かりました。紅茶に レモンか ___2___ を 入れますか。', id: 'Baik. Apakah mau memasukkan lemon atau susu ke dalam teh hitamnya?' },
      { speaker: 'B', jp: '牛乳を 少し 入れます。ミルクティーが 好きですから。', id: 'Saya masukkan sedikit susu. Karena saya suka teh susu.' },
      { speaker: 'A', jp: '___3___ も テーブルに ありますから、使って ください。', id: 'Gula juga ada di meja, jadi silakan dipakai.' },
      { speaker: 'B', jp: 'ありがとうございます。とても いい 香りですね。', id: 'Terima kasih. Aromanya sangat harum ya.' }
    ],
    answers: ['紅茶', '牛乳', '砂糖'],
    distractors: ['醤油', '魚', '塩'],
    exp: '(1) 紅茶 (こうちゃ) = teh hitam (dikonfirmasi oleh pembicara B). (2) 牛乳 (ぎゅうにゅう) = susu sapi (dijawab pembicara B untuk membuat milk tea). (3) 砂糖 (さとう) = gula (pemanis untuk teh).',
    level: 'easy',
  },
  {
    title: 'Makan Daging Sapi dan Sayuran',
    lines: [
      { speaker: 'A', jp: '今晩は すき焼きを 作りましょう。___1___ を 買って きましたよ。', id: 'Malam ini ayo buat sukiyaki. Saya sudah membeli daging sapi lho.' },
      { speaker: 'B', jp: 'わあ、いいですね！ ___2___ は 何を 入れますか。', id: 'Wah, bagus sekali! Sayurannya mau memasukkan apa?' },
      { speaker: 'A', jp: 'ねぎと 白菜を たくさん 入れます。卵も ありますよ。', id: 'Saya memasukkan banyak daun bawang dan sawi putih. Ada telur juga lho.' },
      { speaker: 'B', jp: '味付けは 砂糖と ___3___ ですか。', id: 'Bumbunya gula dan kecap asin ya?' },
      { speaker: 'A', jp: 'はい、そうです。少し 甘くて 美味しいですよ。', id: 'Ya, benar. Agak manis dan enak lho.' },
      { speaker: 'B', jp: '私も 手伝いますね。野菜を 洗いましょうか。', id: 'Saya juga ikut membantu ya. Bagaimana kalau saya cuci sayurannya?' }
    ],
    answers: ['牛肉', '野菜', '醤油'],
    distractors: ['果物', 'コーヒー', 'パン'],
    exp: '(1) 牛肉 (ぎゅうにく) = daging sapi (bahan utama sukiyaki). (2) 野菜 (やさい) = sayuran (dijawab ねぎと白菜). (3) 醤油 (しょうゆ) = kecap asin (bumbu sukiyaki bersama gula).',
    level: 'hard',
  },
  {
    title: 'Minum Bir Dingin Setelah Bekerja',
    lines: [
      { speaker: 'A', jp: '今日も 仕事が 終わりましたね。お疲れ様でした！', id: 'Pekerjaan hari ini selesai juga ya. Terima kasih atas kerja kerasnya!' },
      { speaker: 'B', jp: 'お疲れ様でした。とても 暑かったですね。冷たい ___1___ が 飲みたいです。', id: 'Terima kasih kembali. Hari ini panas sekali ya. Saya ingin minum bir dingin.' },
      { speaker: 'A', jp: 'いいですね！ 駅の 近くの 店へ 行きませんか。', id: 'Bagus sekali! Maukah pergi ke kedai di dekat stasiun?' },
      { speaker: 'B', jp: 'はい、行きましょう。あそこの お店は ___2___ も 安くて 美味しいですよね。', id: 'Ya, ayo pergi. Kedai di sana makanannya juga murah dan enak ya.' },
      { speaker: 'A', jp: 'そうですね。ビールと 焼き鳥を ___3___ ましょう。', id: 'Benar ya. Ayo pesan bir dan yakitori.' },
      { speaker: 'B', jp: '楽しみです！ さあ、すぐ 出ましょう。', id: 'Menyenangkan sekali! Ayo, kita segera berangkat.' }
    ],
    answers: ['ビール', '食べ物', '頼み'],
    distractors: ['朝ご飯', '読み', '牛乳'],
    exp: '(1) ビール = bir (dikonfirmasi di baris ke-5: ビールと焼き鳥). (2) 食べ物 (たべもの) = makanan. (3) 頼みましょう (たのみましょう) = ayo memesan.',
    level: 'hard',
  },
  {
    title: 'Membuat Sandwich Telur',
    lines: [
      { speaker: 'A', jp: '昼ご飯に サンドイッチを 作ります。___1___ は 冷蔵庫に ありますか。', id: 'Untuk makan siang saya mau membuat sandwich. Apakah ada telur di kulkas?' },
      { speaker: 'B', jp: 'はい、六個 ありますよ。パンも テーブルの 上に あります。', id: 'Ya, ada enam butir lho. Roti juga ada di atas meja.' },
      { speaker: 'A', jp: 'ありがとう。じゃあ、卵を ゆでて、少し ___2___ を 入れますね。', id: 'Terima kasih. Kalau begitu, saya rebus telurnya lalu masukkan sedikit garam ya.' },
      { speaker: 'B', jp: 'マヨネーズも 入れますか。その ほうが 美味しいですよ。', id: 'Apakah memasukkan mayones juga? Lebih enak begitu lho.' },
      { speaker: 'A', jp: 'いいですね、入れましょう。飲み物は ___3___ に しますか。', id: 'Bagus ya, ayo masukkan. Minumannya mau pilih apa?' },
      { speaker: 'B', jp: '冷たい ジュースが いいです。手伝ってくれて ありがとう。', id: 'Saya mau jus dingin. Terima kasih sudah membantu.' }
    ],
    answers: ['卵', '塩', '何'],
    distractors: ['だれ', '砂糖', '魚'],
    exp: '(1) 卵 (たまご) = telur (dikonfirmasi di baris ke-3: 卵をゆでて). (2) 塩 (しお) = garam (bumbu untuk sandwich telur). (3) 何にしますか = mau memilih apa?',
    level: 'easy',
  },
  {
    title: 'Buah Apel dari Kampung Halaman',
    lines: [
      { speaker: 'A', jp: 'これ、田舎の 祖母から 送って くれた ___1___ です。どうぞ。', id: 'Ini apel yang dikirimkan oleh nenek dari kampung halaman. Silakan.' },
      { speaker: 'B', jp: 'わあ、大きくて 赤いですね！ ___2___ が 大好きなんです。', id: 'Wah, besar dan merah ya! Saya sangat suka buah-buahan.' },
      { speaker: 'A', jp: 'よかったです。そのまま 食べても ___3___ て 美味しいですよ。', id: 'Syukurlah. Dimakan langsung pun manis dan enak lho.' },
      { speaker: 'B', jp: 'じゃあ、今 一つ 切っても いいですか。一緒に 食べましょう。', id: 'Kalau begitu, bolehkah saya potong satu sekarang? Ayo makan bersama.' },
      { speaker: 'A', jp: 'はい、ぜひ！ お茶も 入れますね。', id: 'Ya, silakan! Saya buatkan teh hijau juga ya.' },
      { speaker: 'B', jp: 'ありがとうございます。いただきながら 話しましょう。', id: 'Terima kasih. Ayo mengobrol sambil menikmatinya.' }
    ],
    answers: ['りんご', '果物', '甘く'],
    distractors: ['野菜', 'みかん', '辛く'],
    exp: '(1) りんご = apel (sesuai ciri 赤い = merah). (2) 果物 (くだもの) = buah-buahan. (3) 甘くて (あまくて) = manis dan ... (bentuk sambung kata sifat い).',
    level: 'medium',
  },
  {
    title: 'Makanan Jepang yang Disukai',
    lines: [
      { speaker: 'A', jp: 'アリさんは 日本の ___1___ の 中で、何が 一番 好きですか。', id: 'Di antara masakan Jepang, Ari-san paling suka apa?' },
      { speaker: 'B', jp: '私は 天ぷらと 焼き___2___ が 一番 好きです。', id: 'Saya paling suka tempura dan ikan bakar.' },
      { speaker: 'A', jp: 'そうですか。魚は よく 食べますか。', id: 'Begitu ya. Apakah kamu sering makan ikan?' },
      { speaker: 'B', jp: 'はい、週に 三回ぐらい 食べます。とても ___3___ ですね。', id: 'Ya, saya makan sekitar tiga kali seminggu. Sangat enak ya.' },
      { speaker: 'A', jp: '日本の 魚は 新鮮ですからね。私も 大好きです。', id: 'Karena ikan di Jepang segar ya. Saya juga sangat suka.' },
      { speaker: 'B', jp: '今度、美味しい 魚の お店を 教えて ください。', id: 'Lain kali, tolong beri tahu kedai ikan yang enak ya.' }
    ],
    answers: ['料理', '魚', '美味しい'],
    distractors: ['飲み物', '砂糖', '長い'],
    exp: '(1) 料理 (りょうり) = masakan. (2) 魚 (さかな) = ikan (dikonfirmasi di baris ke-3: 魚はよく食べますか). (3) 美味しい (おいしい) = enak.',
    level: 'hard',
  },
  {
    title: 'Memilih Minuman di Mesin Penjual Otomatis',
    lines: [
      { speaker: 'A', jp: 'たくさん 歩きましたね。のどが 渇きました。', id: 'Kita sudah berjalan jauh ya. Tenggorokan terasa haus.' },
      { speaker: 'B', jp: 'あそこに 自動販売機が ありますよ。何か ___1___ を 買いましょう。', id: 'Di sana ada mesin penjual otomatis lho. Ayo beli minuman.' },
      { speaker: 'A', jp: 'いいですね。私は 冷たい ___2___ に します。', id: 'Bagus ya. Saya pilih air dingin.' },
      { speaker: 'B', jp: '私は 緑茶に します。日本の ___3___ は 砂糖が 入って いなくて さっぱり しますね。', id: 'Saya pilih teh hijau. Teh hijau Jepang tidak memakai gula jadi terasa segar ya.' },
      { speaker: 'A', jp: '本当に そうですね。ベンチで 少し 休みましょうか。', id: 'Benar sekali. Bagaimana kalau kita istirahat sebentar di bangku?' },
      { speaker: 'B', jp: 'はい、そうしましょう。涼しい 風が 気持ち いいですね。', id: 'Ya, ayo begitu. Angin sejuknya terasa nyaman ya.' }
    ],
    answers: ['飲み物', '水', 'お茶'],
    distractors: ['食べ物', '肉', 'パン'],
    exp: '(1) 飲み物 (のみもの) = minuman (sesuai のどが渇きました = haus). (2) 水 (みず) = air. (3) お茶 (おちゃ) = teh hijau (merujuk pada 緑茶).',
    level: 'medium',
  },
  {
    title: 'Memasak Daging Ayam dan Sayur',
    lines: [
      { speaker: 'A', jp: '今日の 晩ご飯は 何を 作りますか。', id: 'Makan malam hari ini mau membuat apa?' },
      { speaker: 'B', jp: '___1___ と 野菜の 炒め物を 作ろうと 思います。', id: 'Saya berpikir mau membuat tumis daging ayam dan sayuran.' },
      { speaker: 'A', jp: 'いいですね。鶏肉は もう 切りましたか。', id: 'Bagus ya. Apakah daging ayamnya sudah dipotong?' },
      { speaker: 'B', jp: 'はい、切りました。味付けは ___2___ と こしょう だけで いいですか。', id: 'Ya, sudah dipotong. Bumbunya apakah cukup dengan garam dan merica saja?' },
      { speaker: 'A', jp: '醤油も 少し ___3___ と、もっと 香ばしく なりますよ。', id: 'Kalau memasukkan sedikit kecap asin juga, akan jadi lebih harum lho.' },
      { speaker: 'B', jp: 'なるほど、そう してみます！ ありがとう。', id: 'Begitu ya, akan saya coba begitu! Terima kasih.' }
    ],
    answers: ['鶏肉', '塩', '入れる'],
    distractors: ['牛肉', '砂糖', '飲む'],
    exp: '(1) 鶏肉 (とりにく) = daging ayam (dikonfirmasi di baris ke-3: 鶏肉はもう切りましたか). (2) 塩 (しお) = garam (pasangan umum 塩とこしょう). (3) 入れる (いれる) = memasukkan.',
    level: 'easy',
  },
  {
    title: 'Camilan Sore Bersama Teman',
    lines: [
      { speaker: 'A', jp: 'もう 三時ですね。ちょっと 甘い ___1___ を 食べませんか。', id: 'Sudah jam tiga ya. Maukah makan camilan manis sebentar?' },
      { speaker: 'B', jp: 'いいですね！ どんな お菓子が ありますか。', id: 'Bagus sekali! Ada camilan apa saja?' },
      { speaker: 'A', jp: 'クッキーと チョコレートが ありますよ。飲み物は ___2___ が いいですか。', id: 'Ada kue kering dan cokelat lho. Minumannya apakah mau kopi?' },
      { speaker: 'B', jp: 'コーヒーは 夕方 飲むと 眠れなく なるので、___3___ に します。', id: 'Karena kalau minum kopi sore hari saya jadi tidak bisa tidur, saya pilih teh hitam.' },
      { speaker: 'A', jp: '分かりました。じゃあ、温かい 紅茶を 入れますね。', id: 'Baik. Kalau begitu, saya buatkan teh hitam hangat ya.' },
      { speaker: 'B', jp: 'ありがとうございます。クッキーを お皿に 出しますね。', id: 'Terima kasih. Saya taruh kue keringnya di piring ya.' }
    ],
    answers: ['お菓子', 'コーヒー', '紅茶'],
    distractors: ['お酒', '野菜', 'ご飯'],
    exp: '(1) お菓子 (おかし) = camilan/kue manis (dikonfirmasi di baris ke-2). (2) コーヒー = kopi (dijawab di baris ke-4). (3) 紅茶 (こうちゃ) = teh hitam (dikonfirmasi di baris ke-5: 温かい紅茶).',
    level: 'hard',
  },
  {
    title: 'Tidak Makan Daging Babi',
    lines: [
      { speaker: 'A', jp: 'すみません、この ラーメンに ___1___ は 入って いますか。', id: 'Permisi, apakah di dalam ramen ini ada daging babi?' },
      { speaker: 'B', jp: 'はい、チャーシューが 入って います。豚肉は 食べられませんか。', id: 'Ya, ada daging chashu. Apakah Anda tidak bisa makan daging babi?' },
      { speaker: 'A', jp: 'はい、宗教の 理由で 食べられません。___2___ の ラーメンは ありますか。', id: 'Ya, saya tidak bisa memakannya karena alasan agama. Apakah ada ramen daging ayam?' },
      { speaker: 'B', jp: 'はい、鶏肉の 塩ラーメンが ありますよ。とても ___3___ です。', id: 'Ya, ada ramen shio daging ayam lho. Sangat enak.' },
      { speaker: 'A', jp: 'よかった！ じゃあ、その 鶏肉の 塩ラーメンを 一つ お願いします。', id: 'Syukurlah! Kalau begitu, tolong satu ramen shio daging ayam itu.' },
      { speaker: 'B', jp: 'かしこまりました。少々 お待ち ください。', id: 'Baik. Mohon tunggu sebentar.' }
    ],
    answers: ['豚肉', '鶏肉', '美味しい'],
    distractors: ['果物', '牛乳', '寒い'],
    exp: '(1) 豚肉 (ぶたにく) = daging babi (dikonfirmasi di baris ke-2). (2) 鶏肉 (とりにく) = daging ayam (dikonfirmasi di baris ke-4). (3) 美味しい (おいしい) = enak.',
    level: 'medium',
  },
  {
    title: 'Membuat Jus Buah Segar',
    lines: [
      { speaker: 'A', jp: 'お母さん、今 何を 作って いますか。', id: 'Ibu, sekarang sedang membuat apa?' },
      { speaker: 'B', jp: '___1___ と みかんの ミックスジュースを 作って いるのよ。', id: 'Sedang membuat jus campur apel dan jeruk lho.' },
      { speaker: 'A', jp: 'わあ、美味しそう！ ___2___ は 入れますか。', id: 'Wah, kelihatannya enak! Apakah memasukkan gula?' },
      { speaker: 'B', jp: 'いいえ、果物が 十分に 甘いから、入れませんよ。', id: 'Tidak, karena buahnya sudah cukup manis, tidak dimasukkan.' },
      { speaker: 'A', jp: 'へえ、体に いいですね。冷たい ___3___ を 早く 飲みたいです！', id: 'Wah, bagus untuk tubuh ya. Saya ingin cepat-cepat minum jus dingin!' },
      { speaker: 'B', jp: 'もうすぐ できるから、コップを 二つ 用意して ちょうだい。', id: 'Sebentar lagi jadi, tolong siapkan dua gelas ya.' }
    ],
    answers: ['りんご', '砂糖', 'ジュース'],
    distractors: ['醤油', '魚', 'ビール'],
    exp: '(1) りんご = apel (buah yang dicampur dengan jeruk untuk jus). (2) 砂糖 (さとう) = gula (sesuai jawaban 果物が十分に甘いから). (3) ジュース = jus.',
    level: 'hard',
  },
  {
    title: 'Makan Siang Cepat Sebelum Kelas',
    lines: [
      { speaker: 'A', jp: '次の 授業は 一時からですね。もう ___1___ は 食べましたか。', id: 'Kelas berikutnya mulai jam satu ya. Apakah kamu sudah makan siang?' },
      { speaker: 'B', jp: 'いいえ、まだです。時間が あまり ありませんね。', id: 'Belum. Waktunya tidak banyak ya.' },
      { speaker: 'A', jp: 'コンビニで おにぎりと パンを 買いましょうか。すぐ ___2___ ますよ。', id: 'Bagaimana kalau kita beli onigiri dan roti di minimarket? Bisa langsung dimakan lho.' },
      { speaker: 'B', jp: 'いいですね。私は 鮭の おにぎりと ___3___ を 買います。', id: 'Bagus ya. Saya akan beli onigiri salmon dan air.' },
      { speaker: 'A', jp: '私は 卵サンドと お茶に します。急いで 行きましょう。', id: 'Saya pilih sandwich telur dan teh hijau. Ayo pergi dengan cepat.' },
      { speaker: 'B', jp: 'はい、教室の 前の ベンチで 食べましょう。', id: 'Ya, ayo makan di bangku depan ruang kelas.' }
    ],
    answers: ['昼ご飯', '食べられ', '水'],
    distractors: ['朝ご飯', '書かれ', '塩'],
    exp: '(1) 昼ご飯 (ひるごはん) = makan siang (sesuai waktu sebelum jam satu siang). (2) 食べられます = bisa dimakan (bentuk potensial dari 食べる). (3) 水 (みず) = air.',
    level: 'easy',
  },
  {
    title: 'Makan Malam Bersama Keluarga',
    lines: [
      { speaker: 'A', jp: '今晩は 家族 みんなで ___1___ を 食べます。', id: 'Malam ini kita makan malam bersama seluruh keluarga.' },
      { speaker: 'B', jp: 'いいですね！ お父さんは 何が 食べたいと 言って いましたか。', id: 'Bagus sekali! Ayah bilang ingin makan apa?' },
      { speaker: 'A', jp: 'お父さんは 新鮮な ___2___ が 食べたいそうです。お刺身を 買いましたよ。', id: 'Katanya ayah ingin makan ikan segar. Saya sudah beli sashimi lho.' },
      { speaker: 'B', jp: 'わあ、豪華ですね！ じゃあ、私は 温かい 味噌汁と ___3___ を 準備します。', id: 'Wah, mewah sekali! Kalau begitu, saya siapkan sup miso hangat dan nasi.' },
      { speaker: 'A', jp: 'ありがとう。野菜サラダも 作りましたから、テーブルに 並べて ください。', id: 'Terima kasih. Saya juga sudah membuat salad sayur, jadi tolong tata di meja ya.' },
      { speaker: 'B', jp: 'はい、分かりました。みんな 喜びますね。', id: 'Ya, baik. Semuanya pasti senang ya.' }
    ],
    answers: ['晩ご飯', '魚', 'ご飯'],
    distractors: ['朝ご飯', 'パン', 'お菓子'],
    exp: '(1) 晩ご飯 (ばんごはん) = makan malam (sesuai 今晩). (2) 魚 (さかな) = ikan (dikonfirmasi oleh お刺身 = sashimi). (3) ご飯 (ごはん) = nasi (pasangan umum sup miso).',
    level: 'hard',
  },
  {
    title: 'Sarapan Roti atau Nasi',
    lines: [
      { speaker: 'A', jp: 'ケンさんは 毎朝 ___1___ を 食べますか。', id: 'Apakah Ken-san makan sarapan setiap pagi?' },
      { speaker: 'B', jp: 'はい、毎日 食べます。でも、時間が ない 時は パン だけです。', id: 'Ya, saya makan setiap hari. Tapi saat tidak ada waktu, hanya roti saja.' },
      { speaker: 'A', jp: 'そうですか。休みの 日は 何を 食べますか。', id: 'Begitu ya. Pada hari libur makan apa?' },
      { speaker: 'B', jp: '休みの 日は ゆっくり ___2___ と 味噌汁と 焼き魚を 食べます。', id: 'Pada hari libur saya makan nasi, sup miso, dan ikan bakar dengan santai.' },
      { speaker: 'A', jp: '日本の 朝ご飯ですね！ ___3___ は 食べますか。', id: 'Sarapan khas Jepang ya! Apakah kamu makan telur?' },
      { speaker: 'B', jp: 'はい、卵焼きも 大好きなので、よく 作りますよ。', id: 'Ya, karena saya juga sangat suka telur dadar gulung, saya sering membuatnya.' }
    ],
    answers: ['朝ご飯', 'ご飯', '卵'],
    distractors: ['晩ご飯', 'ビール', '砂糖'],
    exp: '(1) 朝ご飯 (あさごはん) = sarapan (sesuai 毎朝). (2) ご飯 (ごはん) = nasi (pasangan 味噌汁と焼き魚). (3) 卵 (たまご) = telur (dikonfirmasi di baris ke-6: 卵焼き).',
    level: 'hard',
  }
];
