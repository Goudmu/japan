import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_TIME_PART2: QuizDialogRaw[] = [
  {
    title: 'Ulang Tahun Bulan Depan',
    lines: [
      { speaker: 'A', jp: 'さとうさんの ___1___ は いつですか。', id: 'Kapan hari ulang tahun Sato-san?' },
      { speaker: 'B', jp: '___2___ の 十五日です。もうすぐですよ。', id: 'Tanggal 15 bulan depan. Sebentar lagi lho.' },
      { speaker: 'A', jp: 'そうなんですね！ 何か パーティーを しますか。', id: 'Begitu ya! Apakah akan mengadakan pesta?' },
      { speaker: 'B', jp: 'はい、その 日の ___3___ に 家族と レストランへ 行きます。', id: 'Ya, pada malam hari itu saya akan pergi ke restoran bersama keluarga.' },
      { speaker: 'A', jp: 'いいですね。楽しい 一日に なるといいですね。', id: 'Bagus sekali. Semoga menjadi hari yang menyenangkan ya.' },
      { speaker: 'B', jp: 'ありがとうございます。とても 楽しみです。', id: 'Terima kasih banyak. Saya sangat menantikannya.' }
    ],
    answers: ['誕生日', '来月', '夜'],
    distractors: ['先月', '季節'],
    exp: '(1) 誕生日 (たんじょうび) = hari ulang tahun. (2) 来月 (らいげつ) = bulan depan (sesuai もうすぐ = sebentar lagi). (3) 夜 (よる) = malam hari (waktu pergi ke restoran bersama keluarga).',
    level: 'easy',
  },
  {
    title: 'Jadwal Olahraga Setiap Minggu',
    lines: [
      { speaker: 'A', jp: 'たなかさんは よく スポーツを しますか。', id: 'Apakah Tanaka-san sering berolahraga?' },
      { speaker: 'B', jp: 'はい、___1___ 土曜日に 公園で テニスを します。', id: 'Ya, setiap minggu pada hari Sabtu saya bermain tenis di taman.' },
      { speaker: 'A', jp: '何時ごろから 始めますか。', id: 'Mulai sekitar jam berapa?' },
      { speaker: 'B', jp: '___2___ 九時から 十一時まで 練習します。', id: 'Berlatih dari jam 9 pagi sampai jam 11.' },
      { speaker: 'A', jp: '二 ___3___ ぐらい 練習するんですね。すごいですね！', id: 'Berlatih sekitar dua jam ya. Hebat sekali!' },
      { speaker: 'B', jp: 'いい 運動に なりますよ。今度 一緒に やりませんか。', id: 'Menjadi olahraga yang bagus lho. Lain kali maukah bermain bersama?' }
    ],
    answers: ['毎週', '午前', '時間'],
    distractors: ['毎月', '午後'],
    exp: '(1) 毎週 (まいしゅう) = setiap minggu (diikuti hari 土曜日に). (2) 午前 (ごぜん) = pagi (AM), sesuai rentang 九時から十一時まで. (3) 二時間 (にじかん) = dua jam.',
    level: 'easy',
  },
  {
    title: 'Hujan Kemarin Lusa',
    lines: [
      { speaker: 'A', jp: '___1___ は 一日中 強い 雨が 降りましたね。', id: 'Kemarin lusa turun hujan deras seharian ya.' },
      { speaker: 'B', jp: 'ええ、傘を さしても 服が ぬれて しまいました。', id: 'Ya, meskipun memakai payung, pakaian saya tetap basah.' },
      { speaker: 'A', jp: '昨日の ___2___ ごろから ようやく 晴れましたね。', id: 'Sejak sekitar sore kemarin akhirnya cerah ya.' },
      { speaker: 'B', jp: 'はい。___3___ は とても いい 天気ですから、洗濯が できます。', id: 'Ya. Karena hari ini cuacanya sangat bagus, bisa mencuci pakaian.' },
      { speaker: 'A', jp: '私も これから ふとんを ほします。', id: 'Saya juga sekarang mau menjemur futon.' },
      { speaker: 'B', jp: '太陽が 出ていて 気持ちがいいですね。', id: 'Mataharinya bersinar dan terasa menyegarkan ya.' }
    ],
    answers: ['おととい', '夕方', '今日'],
    distractors: ['あさって', '明日'],
    exp: '(1) おととい = kemarin lusa (lampau 降りました, sebelum 昨日). (2) 夕方 (ゆうがた) = sore hari. (3) 今日 (きょう) = hari ini (sesuai これから = mulai sekarang).',
    level: 'medium',
  },
  {
    title: 'Jam Buka Perpustakaan',
    lines: [
      { speaker: 'A', jp: '駅の 近くの 図書館は 朝 ___1___ から 開いていますか。', id: 'Perpustakaan dekat stasiun buka mulai jam berapa pagi?' },
      { speaker: 'B', jp: '午前 九時 ___2___ 午後 八時まで 開いていますよ。', id: 'Buka dari jam 9 pagi sampai jam 8 malam lho.' },
      { speaker: 'A', jp: '毎日 開いていますか。', id: 'Apakah buka setiap hari?' },
      { speaker: 'B', jp: 'いいえ、毎週 月曜日が ___3___ です。', id: 'Tidak, setiap hari Senin libur/tutup.' },
      { speaker: 'A', jp: '教えて くれて ありがとうございます。明日 勉強しに 行きます。', id: 'Terima kasih sudah memberi tahu. Besok saya akan pergi belajar ke sana.' },
      { speaker: 'B', jp: '静かで 勉強しやすい 場所ですよ。', id: 'Tempatnya tenang dan nyaman untuk belajar lho.' }
    ],
    answers: ['何時', 'から', '休み'],
    distractors: ['何日', 'まで'],
    exp: '(1) 何時 (なんじ) = jam berapa. (2) から = dari/mulai (berpasangan dengan まで). (3) 休み (やすみ) = libur/tutup.',
    level: 'medium',
  },
  {
    title: 'Rencana Libur Musim Dingin',
    lines: [
      { speaker: 'A', jp: '___1___ の 十二月に 北海道へ 旅行します。', id: 'Bulan Desember tahun ini saya akan berwisata ke Hokkaido.' },
      { speaker: 'B', jp: 'いいですね！ ___2___ の 北海道は 雪が 多いですね。', id: 'Bagus sekali! Hokkaido di musim dingin banyak saljunya ya.' },
      { speaker: 'A', jp: 'はい、スキーを したり、温かい ラーメンを 食べたり します。', id: 'Ya, saya akan bermain ski, makan ramen hangat, dll.' },
      { speaker: 'B', jp: '何日ぐらい 行く 予定ですか。', id: 'Berencana pergi sekitar berapa hari?' },
      { speaker: 'A', jp: '四日間です。___3___ の 一月二日に 帰って きます。', id: 'Empat hari. Saya akan pulang pada tanggal 2 Januari tahun depan.' },
      { speaker: 'B', jp: '寒いから、厚い コートを 持って 行って くださいね。', id: 'Karena dingin, bawalah mantel tebal ya.' }
    ],
    answers: ['今年', '冬', '来年'],
    distractors: ['去年', '夏'],
    exp: '(1) 今年 (ことし) = tahun ini (Desember yang akan datang). (2) 冬 (ふゆ) = musim dingin (sesuai salju dan ski). (3) 来年 (らいねん) = tahun depan (Januari setelah Desember tahun ini).',
    level: 'medium',
  },
  {
    title: 'Makan Siang di Kantin',
    lines: [
      { speaker: 'A', jp: '___1___ 何時ですか。もう おなかが すきました。', id: 'Sekarang jam berapa? Perut saya sudah lapar.' },
      { speaker: 'B', jp: '十二時十分です。そろそろ ___2___ ご飯の 時間ですね。', id: 'Jam 12 lewat 10 menit. Sudah waktunya makan siang ya.' },
      { speaker: 'A', jp: '一緒に 会社の しょくどうへ 行きませんか。', id: 'Maukah pergi ke kantin perusahaan bersama?' },
      { speaker: 'B', jp: 'いいですね。私は ___3___ しょくどうで 食べていますよ。', id: 'Bagus sekali. Saya setiap hari makan di kantin lho.' },
      { speaker: 'A', jp: '今日の おすすめは 何ですか。', id: 'Rekomendasi hari ini apa?' },
      { speaker: 'B', jp: 'カレーライスが 安くて 美味しいですよ。', id: 'Nasi kari murah dan enak lho.' }
    ],
    answers: ['今', '昼', '毎日'],
    distractors: ['晩', '毎週'],
    exp: '(1) 今 (いま) = sekarang. (2) 昼ご飯 (ひるごはん) = makan siang (pukul 12.10). (3) 毎日 (まいにち) = setiap hari.',
    level: 'easy',
  },
  {
    title: 'Pertemuan dengan Teman Minggu Lalu',
    lines: [
      { speaker: 'A', jp: '___1___ の 週末は 何を しましたか。', id: 'Akhir pekan minggu lalu kamu melakukan apa?' },
      { speaker: 'B', jp: '___2___ に 高校の 友達と 会いました。', id: 'Pada hari Sabtu saya bertemu dengan teman SMA.' },
      { speaker: 'A', jp: 'どこで 会ったんですか。', id: 'Bertemu di mana?' },
      { speaker: 'B', jp: '駅前の 喫茶店で 話して、___3___ は 居酒屋で ご飯を 食べました。', id: 'Kami mengobrol di kafe depan stasiun, lalu malamnya makan di izakaya.' },
      { speaker: 'A', jp: '久しぶりに 会えて 楽しかったですね。', id: 'Menyenangkan ya bisa bertemu setelah sekian lama.' },
      { speaker: 'B', jp: 'はい、来月 また 会う 約束を しました。', id: 'Ya, kami berjanji akan bertemu lagi bulan depan.' }
    ],
    answers: ['先週', '土曜日', '夜'],
    distractors: ['来週', '朝'],
    exp: '(1) 先週 (せんしゅう) = minggu lalu (lampau しましたか). (2) 土曜日 (どようび) = hari Sabtu (bagian dari akhir pekan). (3) 夜 (よる) = malam hari (sesuai makan di izakaya).',
    level: 'easy',
  },
  {
    title: 'Jadwal Kelas Bahasa Jepang',
    lines: [
      { speaker: 'A', jp: '日本語の クラスは ___1___ 何曜日に ありますか。', id: 'Kelas bahasa Jepang ada setiap minggu pada hari apa?' },
      { speaker: 'B', jp: '火曜日と 木曜日に あります。', id: 'Ada pada hari Selasa dan Kamis.' },
      { speaker: 'A', jp: '___2___ の クラスですか。', id: 'Apakah kelas siang/sore?' },
      { speaker: 'B', jp: 'はい、一時半から 三時半 ___3___ です。', id: 'Ya, dari jam 1.30 sampai jam 3.30.' },
      { speaker: 'A', jp: '授業の あとは 何を していますか。', id: 'Setelah pelajaran selesai, melakukan apa?' },
      { speaker: 'B', jp: '図書館で 宿題を してから 家へ 帰ります。', id: 'Saya mengerjakan PR di perpustakaan dulu, baru pulang ke rumah.' }
    ],
    answers: ['毎週', '午後', 'まで'],
    distractors: ['毎月', 'から'],
    exp: '(1) 毎週 (まいしゅう) = setiap minggu (menanyakan hari dalam seminggu). (2) 午後 (ごご) = siang/sore (PM, sesuai jam 1.30–3.30). (3) まで = sampai (berpasangan dengan 一時半から).',
    level: 'medium',
  },
  {
    title: 'Belanja Bulanan di Supermarket',
    lines: [
      { speaker: 'A', jp: 'お米や 飲み物は よく スーパーで 買いますか。', id: 'Apakah sering membeli beras dan minuman di supermarket?' },
      { speaker: 'B', jp: 'はい、___1___ 一回 大きい スーパーへ 行きます。', id: 'Ya, setiap bulan satu kali saya pergi ke supermarket besar.' },
      { speaker: 'A', jp: '___2___ は もう 行きましたか。', id: 'Apakah bulan ini sudah pergi?' },
      { speaker: 'B', jp: 'いいえ、まだです。今週の ___3___ に 車で 行く つもりです。', id: 'Belum. Saya berencana pergi naik mobil pada akhir pekan minggu ini.' },
      { speaker: 'A', jp: '車で 行くと、重い 荷物も 運べて 便利ですね。', id: 'Kalau pergi naik mobil, praktis ya bisa membawa barang berat juga.' },
      { speaker: 'B', jp: 'ええ、たくさん 買っても 大丈夫ですから。', id: 'Ya, karena meskipun beli banyak tidak masalah.' }
    ],
    answers: ['毎月', '今月', '週末'],
    distractors: ['毎年', '先月'],
    exp: '(1) 毎月 (まいつき) = setiap bulan. (2) 今月 (こんげつ) = bulan ini (sesuai jawaban "belum, akhir pekan minggu ini"). (3) 週末 (しゅうまつ) = akhir pekan.',
    level: 'medium',
  },
  {
    title: 'Perjalanan ke Kyoto Bulan Depan',
    lines: [
      { speaker: 'A', jp: '___1___、友達と 京都へ 行く 予定です。', id: 'Bulan depan saya berencana pergi ke Kyoto bersama teman.' },
      { speaker: 'B', jp: 'いいですね！ 十一月ですから、ちょうど ___2___ ですね。', id: 'Bagus sekali! Karena bulan November, pas musim gugur ya.' },
      { speaker: 'A', jp: 'はい、お寺の きれいな 紅葉を 見たいです。', id: 'Ya, saya ingin melihat daun musim gugur yang indah di kuil.' },
      { speaker: 'B', jp: '京都は どの ___3___ に 行っても 素敵ですよね。', id: 'Kyoto itu pergi di musim apa pun tetap indah ya.' },
      { speaker: 'A', jp: 'ええ、カメラを 持って 写真を たくさん 撮ります。', id: 'Ya, saya akan membawa kamera dan mengambil banyak foto.' },
      { speaker: 'B', jp: '帰ったら、ぜひ 写真を 見せて くださいね。', id: 'Kalau sudah pulang, tolong perlihatkan fotonya ya.' }
    ],
    answers: ['来月', '秋', '季節'],
    distractors: ['先月', '春'],
    exp: '(1) 来月 (らいげつ) = bulan depan (sesuai 予定です = berencana). (2) 秋 (あき) = musim gugur (bulan November & 紅葉). (3) 季節 (きせつ) = musim.',
    level: 'easy',
  },
  {
    title: 'Kebiasaan Minum Teh Setiap Pagi',
    lines: [
      { speaker: 'A', jp: 'すずきさんは ___1___ コーヒーを 飲みますか。', id: 'Apakah Suzuki-san setiap pagi minum kopi?' },
      { speaker: 'B', jp: 'いいえ、朝は いつも 温かい お茶を 飲みます。', id: 'Tidak, pagi hari saya selalu minum teh hangat.' },
      { speaker: 'A', jp: 'いいですね。朝は ゆっくり お茶を 飲む ___2___ が ありますか。', id: 'Bagus ya. Apakah pagi hari ada waktu untuk minum teh dengan santai?' },
      { speaker: 'B', jp: 'はい、六時半に 起きますから、三十分ぐらい 大丈夫です。', id: 'Ya, karena bangun jam 6.30, sekitar 30 menit tidak masalah.' },
      { speaker: 'A', jp: 'じゃあ、___3___ も お茶を 飲みますか。', id: 'Kalau begitu, apakah malam hari juga minum teh?' },
      { speaker: 'B', jp: 'ええ、晩ご飯の あとで 家族と 飲みます。', id: 'Ya, setelah makan malam saya minum bersama keluarga.' }
    ],
    answers: ['毎朝', '時間', '晩'],
    distractors: ['毎晩', '昼'],
    exp: '(1) 毎朝 (まいあさ) = setiap pagi (dikonfirmasi 朝は). (2) 時間 (じかん) = waktu. (3) 晩 (ばん) = malam (dikonfirmasi 晩ご飯のあとで).',
    level: 'easy',
  },
  {
    title: 'Acara Pesta Ulang Tahun Adik',
    lines: [
      { speaker: 'A', jp: '___1___ は 妹の ___2___ です。', id: 'Besok adalah hari ulang tahun adik perempuan saya.' },
      { speaker: 'B', jp: 'おめでとうございます！ プレゼントは もう 買いましたか。', id: 'Selamat ya! Apakah hadiahnya sudah dibeli?' },
      { speaker: 'A', jp: 'はい、昨日の 午後に 可愛い かばんを 買いました。', id: 'Ya, kemarin siang saya sudah membeli tas yang lucu.' },
      { speaker: 'B', jp: 'きっと 喜びますね。パーティーは 何時からですか。', id: 'Pasti dia senang ya. Pestanya mulai jam berapa?' },
      { speaker: 'A', jp: '___3___ の 五時半から 家で 始めます。ケーキも 作りますよ。', id: 'Mulai jam 5.30 sore di rumah. Kami juga akan membuat kue lho.' },
      { speaker: 'B', jp: '楽しそうですね！ 妹さんに よろしく お伝え ください。', id: 'Terdengar menyenangkan ya! Tolong sampaikan salam kepada adikmu.' }
    ],
    answers: ['明日', '誕生日', '夕方'],
    distractors: ['昨日', '午前'],
    exp: '(1) 明日 (あした) = besok (hadiahnya sudah dibeli kemarin, pestanya akan dimulai). (2) 誕生日 (たんじょうび) = ulang tahun. (3) 夕方 (ゆうがた) = sore hari (jam 5.30 sore).',
    level: 'medium',
  },
  {
    title: 'Cuaca Musim Panas dan Musim Gugur',
    lines: [
      { speaker: 'A', jp: '___1___ の ___2___ は 本当に 暑かったですね。', id: 'Musim panas tahun ini benar-benar panas ya.' },
      { speaker: 'B', jp: 'そうですね。毎日 エアコンを つけて 寝ました。', id: 'Benar juga. Setiap hari saya menyalakan AC saat tidur.' },
      { speaker: 'A', jp: 'でも、九月に なって 少し 涼しく なりましたね。', id: 'Tapi setelah masuk bulan September menjadi sedikit sejuk ya.' },
      { speaker: 'B', jp: 'はい、もうすぐ ___3___ ですね。夜の 風が 気持ちいいです。', id: 'Ya, sebentar lagi musim gugur ya. Angin malamnya terasa segar.' },
      { speaker: 'A', jp: '涼しく なったら、山へ ハイキングに 行きませんか。', id: 'Kalau sudah sejuk, maukah pergi mendaki santai ke gunung?' },
      { speaker: 'B', jp: 'いいですね！ ぜひ 一緒に 行きましょう。', id: 'Bagus sekali! Ayo kita pergi bersama.' }
    ],
    answers: ['今年', '夏', '秋'],
    distractors: ['去年', '冬'],
    exp: '(1) 今年 (ことし) = tahun ini (baru saja masuk bulan September). (2) 夏 (なつ) = musim panas (sesuai 暑かった dan AC). (3) 秋 (あき) = musim gugur (setelah September, menjadi sejuk).',
    level: 'easy',
  },
  {
    title: 'Jadwal Kerja Paruh Waktu',
    lines: [
      { speaker: 'A', jp: '___1___ は アルバイトが 何日 ありますか。', id: 'Minggu ini ada kerja paruh waktu berapa hari?' },
      { speaker: 'B', jp: '月曜日と 水曜日と 金曜日の 三日です。', id: 'Tiga hari, yaitu Senin, Rabu, dan Jumat.' },
      { speaker: 'A', jp: '忙しいですね。___2___ は どうですか。', id: 'Sibuk ya. Bagaimana dengan minggu depan?' },
      { speaker: 'B', jp: 'テストが ありますから、二日だけに しました。', id: 'Karena ada ujian, saya kurangi jadi dua hari saja.' },
      { speaker: 'A', jp: '日曜日は いつも ___3___ ですか。', id: 'Apakah hari Minggu selalu libur?' },
      { speaker: 'B', jp: 'はい、日曜日は アルバイトを しないで 家で ゆっくり 休みます。', id: 'Ya, hari Minggu saya tidak kerja paruh waktu dan beristirahat santai di rumah.' }
    ],
    answers: ['今週', '来週', '休み'],
    distractors: ['先週', '仕事'],
    exp: '(1) 今週 (こんしゅう) = minggu ini (menanyakan jadwal saat ini). (2) 来週 (らいしゅう) = minggu depan. (3) 休み (やすみ) = libur (dikonfirmasi 家でゆっくり休みます).',
    level: 'easy',
  },
  {
    title: 'Mengingat Tanggal Ujian',
    lines: [
      { speaker: 'A', jp: '___1___ の 漢字テストは いつでしたか。', id: 'Ujian kanji bulan ini kapan ya?' },
      { speaker: 'B', jp: '二十日ですよ。つまり、___2___ です。', id: 'Tanggal 20 lho. Dengan kata lain, lusa.' },
      { speaker: 'A', jp: 'えっ、もう すぐですね！ 今日が 十八日ですからね。', id: 'Hah, sebentar lagi ya! Karena hari ini tanggal 18 ya.' },
      { speaker: 'B', jp: 'はい。テストは ___3___ 九時半から 始まりますよ。', id: 'Ya. Ujiannya mulai jam 9.30 pagi lho.' },
      { speaker: 'A', jp: '教えて くれて 助かりました。今夜から 一生懸命 勉強します。', id: 'Terima kasih sudah memberi tahu, sangat terbantu. Mulai malam ini saya akan belajar sungguh-sungguh.' },
      { speaker: 'B', jp: '私も これから 復習します。お互い がんばりましょう！', id: 'Saya juga sekarang mau mengulang pelajaran. Ayo kita sama-sama semangat!' }
    ],
    answers: ['今月', 'あさって', '午前'],
    distractors: ['来月', 'おととい'],
    exp: '(1) 今月 (こんげつ) = bulan ini (hari ini tanggal 18, ujian tanggal 20). (2) あさって = lusa (2 hari setelah tanggal 18). (3) 午前 (ごぜん) = pagi (AM, jam 9.30 pagi).',
    level: 'hard',
  }
];
