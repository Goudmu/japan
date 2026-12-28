import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_FOOD: QuizDialogRaw[] = [
  {
    title: 'Memesan Minuman di Kafe',
    lines: [
      { speaker: 'A', jp: 'いらっしゃいませ。お飲み物は ___1___ に しますか。', id: 'Selamat datang. Minumannya mau pilih apa?' },
      { speaker: 'B', jp: '今日は 少し 暑いですね。冷たい ___2___ を お願いします。', id: 'Hari ini agak panas ya. Tolong kopi dingin.' },
      { speaker: 'A', jp: 'かしこまりました。砂糖と 牛乳は ___3___ ますか。', id: 'Baik. Apakah memasukkan gula dan susu?' },
      { speaker: 'B', jp: '砂糖は 要りませんが、牛乳を 少し ください。', id: 'Gula tidak perlu, tapi tolong sedikit susu.' },
      { speaker: 'A', jp: '分かりました。少し お待ち ください。', id: 'Baik. Mohon tunggu sebentar.' },
      { speaker: 'B', jp: 'はい、ありがとうございます。ここで 待って います。', id: 'Baik, terima kasih. Saya tunggu di sini.' }
    ],
    answers: ['何', 'コーヒー', '入れ'],
    distractors: ['だれ', '食べ'],
    exp: '(1) 何にしますか = mau memilih apa? (2) コーヒー = kopi. (3) 入れます = memasukkan (gula & susu).',
    level: 'easy',
  },
  {
    title: 'Menu Makan Malam',
    lines: [
      { speaker: 'A', jp: 'ただいま！ いい 匂いですね。今晩の ___1___ は 何ですか。', id: 'Saya pulang! Baunya enak ya. Makan malam nanti malam apa?' },
      { speaker: 'B', jp: 'おかえりなさい。カレーですよ。鶏肉と ___2___ を たくさん 入れました。', id: 'Selamat datang pulang. Kari lho. Saya memasukkan banyak daging ayam dan sayuran.' },
      { speaker: 'A', jp: 'わあ、カレーは 大好きです！ もう できましたか。', id: 'Wah, saya sangat suka kari! Apakah sudah matang?' },
      { speaker: 'B', jp: 'あと 十分ぐらいです。少し 辛く 作りましたよ。', id: 'Tinggal sekitar 10 menit lagi. Saya buat agak pedas lho.' },
      { speaker: 'A', jp: 'いいですね。でも、弟も 食べますから、あまり ___3___ しないで ください。', id: 'Bagus ya. Tapi karena adik laki-laki juga makan, tolong jangan dibuat terlalu pedas.' },
      { speaker: 'B', jp: '分かりました。では、少し だけ 辛く しますね。', id: 'Baik. Kalau begitu, saya buat sedikit pedas saja ya.' }
    ],
    answers: ['晩ご飯', '野菜', '辛く'],
    distractors: ['朝ご飯', '高く'],
    exp: '(1) 晩ご飯 (ばんごはん) = makan malam (sesuai 今晩). (2) 野菜 (やさい) = sayuran. (3) 辛くしないでください = tolong jangan dibuat pedas.',
    level: 'easy',
  },
  {
    title: 'Memilih Buah Kesukaan',
    lines: [
      { speaker: 'A', jp: '果物は 好きですか。りんごと みかんと ___1___ が 好きですか。', id: 'Apakah suka buah? Antara apel dan jeruk, mana yang lebih kamu suka?' },
      { speaker: 'B', jp: 'どちらも 好きですが、みかんの ___2___ が 好きです。', id: 'Keduanya suka, tapi saya lebih suka jeruk.' },
      { speaker: 'A', jp: 'そうですか。昨日 スーパーで たくさん 買いましたよ。', id: 'Begitu ya. Kemarin saya beli banyak di supermarket lho.' },
      { speaker: 'B', jp: 'わあ、いいですね！ 今の 季節の みかんは 美味しいですよね。', id: 'Wah, bagus ya! Jeruk musim sekarang enak ya.' },
      { speaker: 'A', jp: 'この みかんは とても ___3___ ですよ。どうぞ 食べて ください。', id: 'Jeruk ini sangat manis lho. Silakan makan.' },
      { speaker: 'B', jp: 'ありがとうございます！ いただきます。わあ、本当に 美味しいですね。', id: 'Terima kasih! Selamat makan. Wah, benar-benar enak ya.' }
    ],
    answers: ['どちら', 'ほう', '甘い'],
    distractors: ['どれ', '辛い'],
    exp: '(1) Perbandingan dua hal memakai どちら. (2) Jawaban perbandingan memakai ～のほうが. (3) 甘い (あまい) = manis.',
    level: 'easy',
  },
  {
    title: 'Sudah atau Belum Sarapan',
    lines: [
      { speaker: 'A', jp: 'おはようございます。もう 朝ご飯を ___1___ か。', id: 'Selamat pagi. Apakah sudah makan sarapan?' },
      { speaker: 'B', jp: 'おはようございます。いいえ、今朝は 寝坊したので、___2___ 食べて いません。', id: 'Selamat pagi. Belum, karena pagi ini kesiangan, saya belum makan.' },
      { speaker: 'A', jp: 'それは お腹が すきますね。私も これから 食べる ところです。', id: 'Itu pasti lapar ya. Saya juga baru akan makan sekarang.' },
      { speaker: 'B', jp: '本当ですか。どこで 食べますか。', id: 'Benarkah? Makan di mana?' },
      { speaker: 'A', jp: '食堂で 一緒に ___3___ と 卵を 食べましょう。コーヒーも ありますよ。', id: 'Ayo makan roti dan telur bersama di kantin. Ada kopi juga lho.' },
      { speaker: 'B', jp: 'いいですね！ じゃあ、すぐ 食堂へ 行きましょう。', id: 'Bagus sekali! Kalau begitu, ayo segera pergi ke kantin.' }
    ],
    answers: ['食べました', 'まだ', 'パン'],
    distractors: ['もう', 'お茶'],
    exp: '(1) もう ～ましたか = apakah sudah makan? (2) まだ ～ていません = belum. (3) パン = roti (dimakan bersama telur).',
    level: 'medium',
  },
  {
    title: 'Makan Ikan di Restoran',
    lines: [
      { speaker: 'A', jp: 'この レストランの 焼き___1___ は 本当に 美味しいですね。', id: 'Ikan bakar di restoran ini benar-benar enak ya.' },
      { speaker: 'B', jp: 'はい、とても 新鮮ですよ。___2___ を 少し かけると、もっと 美味しいです。', id: 'Ya, sangat segar lho. Kalau diberi sedikit kecap asin, lebih enak.' },
      { speaker: 'A', jp: '本当だ！ ご飯も 進みますね。味噌汁も 美味しいです。', id: 'Benar juga! Nasi pun jadi makin lahap ya. Sup miso juga enak.' },
      { speaker: 'B', jp: '食後に 何か 飲みますか。', id: 'Setelah makan mau minum sesuatu?' },
      { speaker: 'A', jp: 'はい、熱い お茶を ___3___ たいです。', id: 'Ya, saya ingin minum teh hijau panas.' },
      { speaker: 'B', jp: '私も お茶に します。すみません、熱い お茶を 二つ お願いします。', id: 'Saya juga pilih teh hijau. Permisi, tolong dua teh hijau panas.' }
    ],
    answers: ['魚', '醤油', '飲み'],
    distractors: ['砂糖', '買い'],
    exp: '(1) 魚 (さかな) = ikan (焼き魚 = ikan bakar). (2) 醤油 (しょうゆ) = kecap asin. (3) 飲みたいです = ingin minum.',
    level: 'easy',
  },
  {
    title: 'Makan Siang di Kantin Sekolah',
    lines: [
      { speaker: 'A', jp: 'もう 十二時ですね。今日の ___1___ は 何を 食べますか。', id: 'Sudah jam 12 ya. Makan siang hari ini mau makan apa?' },
      { speaker: 'B', jp: '私は ラーメンが 食べたいです。学校の 食堂の ラーメンは 安いですよ。', id: 'Saya ingin makan ramen. Ramen di kantin sekolah murah lho.' },
      { speaker: 'A', jp: 'いいですね。私は 昨日の 夜 ___2___ を 食べたので、今日は うどんに します。', id: 'Bagus ya. Karena tadi malam saya sudah makan ramen, hari ini saya pilih udon.' },
      { speaker: 'B', jp: 'うどんも 美味しいですよね。飲み物は どうしますか。', id: 'Udon juga enak ya. Minumannya bagaimana?' },
      { speaker: 'A', jp: '冷たい ___3___ を 飲みます。さあ、食堂へ 行きましょう。', id: 'Saya minum air dingin. Ayo, kita pergi ke kantin.' },
      { speaker: 'B', jp: 'はい、行きましょう。すいていると いいですね。', id: 'Ya, ayo pergi. Semoga tidak terlalu ramai ya.' }
    ],
    answers: ['昼ご飯', 'ラーメン', '水'],
    distractors: ['晩ご飯', '肉'],
    exp: '(1) 昼ご飯 (ひるごはん) = makan siang (sesuai 十二時). (2) ラーメン = ramen (disebut oleh pembicara B). (3) 冷たい水 = air dingin.',
    level: 'medium',
  },
  {
    title: 'Belanja Bahan Masakan',
    lines: [
      { speaker: 'A', jp: '今から スーパーへ 行きますが、冷蔵庫に 何が ___1___ か。', id: 'Sekarang saya mau pergi ke supermarket, ada apa saja di kulkas?' },
      { speaker: 'B', jp: 'ええと、卵と 牛乳が あります。でも、___2___ は ありません。', id: 'Mmm, ada telur dan susu. Tapi tidak ada daging.' },
      { speaker: 'A', jp: 'じゃあ、牛肉と 豚肉を 買って きますね。野菜は どうですか。', id: 'Kalau begitu saya beli daging sapi dan babi ya. Bagaimana dengan sayuran?' },
      { speaker: 'B', jp: 'トマトと 玉ねぎが 少し だけ 残っています。', id: 'Tomat dan bawang bombai tersisa sedikit saja.' },
      { speaker: 'A', jp: '分かりました。野菜も たくさん ___3___ きます。', id: 'Baik. Saya akan membeli banyak sayuran juga.' },
      { speaker: 'B', jp: 'お願いします。気をつけて 行って きて ください。', id: 'Tolong ya. Hati-hati di jalan.' }
    ],
    answers: ['あります', '肉', '買って'],
    distractors: ['います', '飲んで'],
    exp: '(1) Keberadaan makanan di kulkas memakai あります. (2) 肉 (にく) = daging (dijawab 牛肉と豚肉). (3) 買ってきます = pergi membeli lalu kembali.',
    level: 'easy',
  },
  {
    title: 'Teh Hijau atau Teh Hitam',
    lines: [
      { speaker: 'A', jp: 'ちょっと 休憩しませんか。___1___ を 入れましょうか。', id: 'Mau istirahat sebentar? Bagaimana kalau saya buatkan teh hijau?' },
      { speaker: 'B', jp: 'ありがとうございます。私は 日本の 緑茶が 大好きです。', id: 'Terima kasih. Saya sangat suka teh hijau Jepang.' },
      { speaker: 'A', jp: '甘い ___2___ も ありますよ。京都の お土産です。', id: 'Ada camilan/kue manis juga lho. Oleh-oleh dari Kyoto.' },
      { speaker: 'B', jp: 'わあ、とても きれいですね！ いただきます。', id: 'Wah, sangat cantik ya! Selamat makan.' },
      { speaker: 'A', jp: 'お茶と よく ___3___ でしょう？ どうぞ たくさん 食べて ください。', id: 'Cocok sekali dengan teh kan? Silakan makan yang banyak.' },
      { speaker: 'B', jp: 'はい、とても 美味しいです。本当に ありがとうございます。', id: 'Ya, sangat enak. Terima kasih banyak.' }
    ],
    answers: ['お茶', 'お菓子', '合います'],
    distractors: ['塩', '書きます'],
    exp: '(1) お茶 (おちゃ) = teh hijau Jepang. (2) お菓子 (おかし) = camilan/kue manis. (3) よく合います = sangat cocok/serasi.',
    level: 'medium',
  },
  {
    title: 'Memasak Nasi Goreng Bersama',
    lines: [
      { speaker: 'A', jp: '今日、家で 一緒に 料理を ___1___ か。', id: 'Hari ini maukah memasak bersama di rumah?' },
      { speaker: 'B', jp: 'いいですね！ 何を 作りますか。', id: 'Bagus sekali! Mau membuat apa?' },
      { speaker: 'A', jp: 'インドネシアの ナシゴレンを 作りましょう。___2___ と 卵と 鶏肉を 使います。', id: 'Ayo membuat nasi goreng Indonesia. Kita memakai nasi, telur, dan daging ayam.' },
      { speaker: 'B', jp: '楽しそうですね！ 調味料は ___3___ と 醤油が 要りますか。', id: 'Kelihatannya seru ya! Bumbunya apakah perlu garam dan kecap asin?' },
      { speaker: 'A', jp: 'はい、それから 少し 辛い ソースも 入れますよ。', id: 'Ya, lalu memasukkan sedikit saus pedas juga lho.' },
      { speaker: 'B', jp: 'わあ、美味しそうですね！ 早く 食べて みたいです。', id: 'Wah, kelihatannya enak ya! Saya ingin cepat-cepat mencobanya.' }
    ],
    answers: ['しません', 'ご飯', '塩'],
    distractors: ['しました', 'りんご'],
    exp: '(1) Ajakan sopan memakai ～ませんか (料理をしませんか). (2) ご飯 (ごはん) = nasi. (3) 塩 (しお) = garam (bumbu masakan).',
    level: 'hard',
  },
  {
    title: 'Makanan Pedas dan Tidak Pedas',
    lines: [
      { speaker: 'A', jp: '田中さんは ___1___ 料理が 食べられますか。', id: 'Apakah Tanaka-san bisa makan masakan pedas?' },
      { speaker: 'B', jp: 'いいえ、あまり 得意じゃ ありません。少し だけなら 大丈夫です。', id: 'Tidak, saya kurang kuat. Kalau sedikit saja tidak masalah.' },
      { speaker: 'A', jp: 'そうですか。じゃあ、この 店では 辛くない ___2___ を 選びましょう。', id: 'Begitu ya. Kalau begitu di restoran ini ayo pilih menu yang tidak pedas.' },
      { speaker: 'B', jp: 'ありがとう。この 野菜スープは どうですか。とても 美味しそうですね。', id: 'Terima kasih. Bagaimana dengan sup sayur ini? Kelihatannya sangat enak ya.' },
      { speaker: 'A', jp: 'それは まったく 辛く ___3___ よ。私も それに します。', id: 'Itu sama sekali tidak pedas lho. Saya juga pesan itu.' },
      { speaker: 'B', jp: 'よかった！ じゃあ、野菜スープを 二つ 頼みましょう。', id: 'Syukurlah! Kalau begitu, ayo pesan dua sup sayur.' }
    ],
    answers: ['辛い', 'メニュー', 'ありません'],
    distractors: ['甘い', 'います'],
    exp: '(1) 辛い料理 = masakan pedas. (2) メニュー = menu. (3) Negatif Kata Sifat い: 辛くありません.',
    level: 'hard',
  },
  {
    title: 'Makan Sushi Pertama Kali',
    lines: [
      { speaker: 'A', jp: '日本へ 来てから、もう 寿司を ___1___ ことが ありますか。', id: 'Sejak datang ke Jepang, apakah sudah pernah makan sushi?' },
      { speaker: 'B', jp: 'いいえ、まだ 一度も ありません。生の 魚は ちょっと 初めてです。', id: 'Belum, belum pernah sekali pun. Ikan mentah agak pertama kali bagi saya.' },
      { speaker: 'A', jp: 'じゃあ、今度の 日曜日に 回転寿司へ 行って ___2___ か。', id: 'Kalau begitu, hari Minggu depan maukah mencoba pergi ke kaitenzushi?' },
      { speaker: 'B', jp: 'はい、行って みたいです！ 卵や 野菜の 寿司も ありますか。', id: 'Ya, ingin mencoba pergi! Apakah ada sushi telur dan sayuran juga?' },
      { speaker: 'A', jp: 'もちろん ありますよ。値段も ___3___ ので、学生に 人気です。', id: 'Tentu saja ada lho. Karena harganya juga murah, populer di kalangan pelajar.' },
      { speaker: 'B', jp: 'それは いいですね。日曜日が とても 楽しみです！', id: 'Itu bagus sekali. Saya sangat menantikan hari Minggu!' }
    ],
    answers: ['食べた', 'みません', '安い'],
    distractors: ['食べる', '重い'],
    exp: '(1) Pengalaman memakai bentuk ～た + ことがあります (食べた). (2) 行ってみませんか = maukah mencoba pergi? (3) 安い (やすい) = murah.',
    level: 'hard',
  },
  {
    title: 'Minum Susu Setiap Pagi',
    lines: [
      { speaker: 'A', jp: 'リナさんは 毎朝 コーヒーを ___1___ ますか。', id: 'Apakah Rina-san minum kopi setiap pagi?' },
      { speaker: 'B', jp: 'いいえ、コーヒーは 苦いので あまり 飲みません。', id: 'Tidak, karena kopi pahit saya jarang minum.' },
      { speaker: 'A', jp: 'じゃあ、朝は 何を 飲みますか。', id: 'Kalau begitu pagi hari minum apa?' },
      { speaker: 'B', jp: 'いつも 冷たい ___2___ か オレンジジュースを 飲みます。', id: 'Selalu minum susu dingin atau jus jeruk.' },
      { speaker: 'A', jp: '体 ___3___ いいですね。私も 明日からは 牛乳を 飲みます。', id: 'Bagus untuk tubuh ya. Mulai besok saya juga akan minum susu.' },
      { speaker: 'B', jp: 'ぜひ 飲んで ください。毎朝 元気に なりますよ。', id: 'Silakan dicoba minum. Setiap pagi jadi lebih bersemangat lho.' }
    ],
    answers: ['飲み', '牛乳', 'に'],
    distractors: ['食べ', 'を'],
    exp: '(1) 飲みます = minum. (2) 牛乳 (ぎゅうにゅう) = susu sapi (dikonfirmasi pembicara A). (3) 体にいい = bagus untuk tubuh (partikel に).',
    level: 'easy',
  },
  {
    title: 'Membuat Kue Ulang Tahun',
    lines: [
      { speaker: 'A', jp: '明日は 妹の 誕生日なので、ケーキを ___1___ つもりです。', id: 'Karena besok ulang tahun adik perempuan, saya berencana membuat kue.' },
      { speaker: 'B', jp: 'すごいですね！ 手作りの ケーキですか。', id: 'Hebat sekali! Kue buatan sendiri?' },
      { speaker: 'A', jp: 'はい。卵と 小麦粉と ___2___ を たくさん 買いました。', id: 'Ya. Saya sudah membeli banyak telur, tepung terigu, dan gula.' },
      { speaker: 'B', jp: '果物は 何を のせますか。', id: 'Buahnya mau ditaruh apa di atasnya?' },
      { speaker: 'A', jp: '妹は いちごが 大好きですから、赤くて ___3___ いちごを 選びました。', id: 'Karena adik sangat suka stroberi, saya memilih stroberi yang merah dan manis.' },
      { speaker: 'B', jp: '妹さんは きっと 喜びますね。ケーキ作り、頑張って ください。', id: 'Adik perempuanmu pasti akan senang ya. Semangat membuat kuenya.' }
    ],
    answers: ['作る', '砂糖', '甘い'],
    distractors: ['醤油', '辛い'],
    exp: '(1) Bentuk kamus + つもりです (作るつもりです = berencana membuat). (2) 砂糖 (さとう) = gula. (3) 甘い (あまい) = manis.',
    level: 'medium',
  },
  {
    title: 'Tidak Minum Alkohol di Pesta',
    lines: [
      { speaker: 'A', jp: '乾杯！ 山田さん、___1___ は 飲みますか。', id: 'Bersulang! Yamada-san, apakah minum alkohol/sake?' },
      { speaker: 'B', jp: 'いいえ、私は お酒が 飲めません。今日は 車で 来ましたし。', id: 'Tidak, saya tidak bisa minum alkohol. Lagi pula hari ini saya datang naik mobil.' },
      { speaker: 'A', jp: 'そうでしたね。じゃあ、___2___ は いかがですか。冷たいですよ。', id: 'Benar juga ya. Kalau begitu bagaimana dengan jus? Dingin lho.' },
      { speaker: 'B', jp: 'ありがとうございます。じゃあ、りんごジュースを いただきます。', id: 'Terima kasih. Kalau begitu saya minum jus apel.' },
      { speaker: 'A', jp: '料理も たくさん ありますから、どんどん ___3___ ください。', id: 'Makanannya juga banyak, jadi silakan makan terus ya.' },
      { speaker: 'B', jp: 'はい、いただきます。どの 料理も とても 美味しそうですね。', id: 'Ya, selamat makan. Semua masakannya kelihatan sangat enak ya.' }
    ],
    answers: ['お酒', 'ジュース', '食べて'],
    distractors: ['塩', '飲んで'],
    exp: '(1) お酒 (おさけ) = minuman beralkohol. (2) ジュース = jus (dijawab りんごジュース). (3) 料理を食べてください = silakan makan makanannya.',
    level: 'medium',
  },
  {
    title: 'Bento Buatan Sendiri',
    lines: [
      { speaker: 'A', jp: 'わあ、とても 美味しそうな ___1___ ですね！ 自分で 作りましたか。', id: 'Wah, bekal bento yang kelihatannya sangat enak ya! Buat sendiri?' },
      { speaker: 'B', jp: 'はい、毎朝 七時に 起きて 作っています。', id: 'Ya, setiap pagi saya bangun jam 7 dan membuatnya.' },
      { speaker: 'A', jp: 'すごいですね！ 中に 何が 入って ___2___ か。', id: 'Hebat ya! Di dalamnya berisi apa saja?' },
      { speaker: 'B', jp: 'ご飯と 卵焼きと、鶏肉と 野菜の 炒め物です。', id: 'Nasi, telur dadar gulung, serta tumis ayam dan sayuran.' },
      { speaker: 'A', jp: 'レストランで 食べる ___3___ 安くて 健康に いいですね。', id: 'Lebih murah dan lebih sehat daripada makan di restoran ya.' },
      { speaker: 'B', jp: 'そうですね。今度 簡単な 作り方を 教えますよ。', id: 'Benar ya. Lain kali saya ajari cara membuatnya yang mudah lho.' }
    ],
    answers: ['お弁当', 'います', 'より'],
    distractors: ['あります', 'から'],
    exp: '(1) お弁当 (おべんとう) = kotak bekal. (2) Keadaan berisi sesuatu memakai 入っています. (3) Perbandingan "daripada ..." memakai より.',
    level: 'medium',
  }
];
