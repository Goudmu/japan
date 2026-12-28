import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_TIME: QuizDialogRaw[] = [
  {
    title: 'Kebiasaan Bangun Pagi',
    lines: [
      { speaker: 'A', jp: '山田さんは 毎朝 何時 ___1___ 起きますか。', id: 'Yamada-san setiap pagi bangun jam berapa?' },
      { speaker: 'B', jp: '六時に 起きて、公園を 少し 走ります。', id: 'Bangun jam 6, lalu berlari sebentar di taman.' },
      { speaker: 'A', jp: 'すごいですね！ それから 朝ご飯を ___2___ か。', id: 'Hebat ya! Setelah itu apakah makan sarapan?' },
      { speaker: 'B', jp: 'はい、パンと 卵を 食べて、コーヒーを 飲みます。', id: 'Ya, makan roti dan telur, lalu minum kopi.' },
      { speaker: 'A', jp: '早いですね。私は ___3___ 七時ごろ 起きます。', id: 'Cepat sekali ya. Saya setiap hari bangun sekitar jam 7.' },
      { speaker: 'B', jp: '朝 早く 起きると、気持ちがいいですよ。', id: 'Kalau bangun pagi-pagi, rasanya segar lho.' }
    ],
    answers: ['に', '食べます', '毎日'],
    distractors: ['で', '寝ます'],
    exp: '(1) Waktu spesifik jam diikuti partikel に. (2) 朝ご飯を食べます = makan sarapan. (3) 毎日 (まいにち) = setiap hari.',
    level: 'medium',
  },
  {
    title: 'Ajakan Akhir Pekan',
    lines: [
      { speaker: 'A', jp: '今週の ___1___ は 何か 予定が ありますか。', id: 'Apakah ada rencana untuk akhir pekan minggu ini?' },
      { speaker: 'B', jp: 'いいえ、土曜日も 日曜日も 暇ですよ。', id: 'Tidak, hari Sabtu maupun Minggu senggang lho.' },
      { speaker: 'A', jp: 'じゃあ、土曜日に 一緒に 映画を ___2___ か。', id: 'Kalau begitu, hari Sabtu maukah menonton film bersama?' },
      { speaker: 'B', jp: 'いいですね！ 何の 映画を 見ますか。', id: 'Bagus sekali! Menonton film apa?' },
      { speaker: 'A', jp: '新しい アニメの 映画です。午後 二時 ___3___ 駅で 会いましょう。', id: 'Film anime baru. Ayo bertemu di stasiun pada jam 2 siang.' },
      { speaker: 'B', jp: '分かりました。楽しみに しています。', id: 'Baik, saya tunggu dengan senang hati.' }
    ],
    answers: ['週末', '見ません', 'に'],
    distractors: ['先週', 'を'],
    exp: '(1) 週末 (しゅうまつ) = akhir pekan. (2) Ajakan sopan memakai ～ませんか (見ませんか). (3) Waktu spesifik jam 2 memakai に.',
    level: 'medium',
  },
  {
    title: 'Musim Favorit di Jepang',
    lines: [
      { speaker: 'A', jp: '日本の ___1___ の 中で、いつが 一番 好きですか。', id: 'Di antara musim di Jepang, kapan yang paling kamu suka?' },
      { speaker: 'B', jp: '私は ___2___ が 一番 好きです。暖かくて、桜が きれいですから。', id: 'Saya paling suka musim semi. Karena hangat dan sakura indah.' },
      { speaker: 'A', jp: '私も 花見が 大好きです。秋も 涼しくて いいですよね。', id: 'Saya juga sangat suka hanami. Musim gugur juga sejuk dan enak ya.' },
      { speaker: 'B', jp: 'そうですね。食べ物が 美味しいですから、秋も 好きです。', id: 'Benar juga. Karena makanannya enak, saya suka musim gugur juga.' },
      { speaker: 'A', jp: 'でも、___3___ は 毎日 ちょっと 寒すぎますね。', id: 'Tapi musim dingin setiap hari agak terlalu dingin ya.' },
      { speaker: 'B', jp: 'そうですね。でも、雪が 降ると とても きれいですよ。', id: 'Benar juga. Tapi kalau turun salju, sangat indah lho.' }
    ],
    answers: ['季節', '春', '冬'],
    distractors: ['夏', '時間'],
    exp: '(1) 季節 (きせつ) = musim. (2) 春 (はる) = musim semi (hangat & sakura). (3) 冬 (ふゆ) = musim dingin (寒すぎます).',
    level: 'hard',
  },
  {
    title: 'Kegiatan Hari Libur',
    lines: [
      { speaker: 'A', jp: '昨日は ___1___ でしたか。どこかへ 出かけましたか。', id: 'Apakah kemarin hari libur? Apakah pergi keluar ke suatu tempat?' },
      { speaker: 'B', jp: 'いいえ、雨が 降っていたので、一日中 家に いました。', id: 'Tidak, karena turun hujan, seharian saya berada di rumah.' },
      { speaker: 'A', jp: '家で 何を していましたか。', id: 'Melakukan apa di rumah?' },
      { speaker: 'B', jp: '本を 読んだり、音楽を ___2___ しました。ゆっくり 休めましたよ。', id: 'Membaca buku, mendengarkan musik, dll. Bisa istirahat dengan santai lho.' },
      { speaker: 'A', jp: 'いいですね。明日は 朝から 仕事が ___3___ から、今夜は 早く 寝ます。', id: 'Bagus ya. Karena besok dari pagi ada pekerjaan, malam ini saya tidur cepat.' },
      { speaker: 'B', jp: 'はい、ゆっくり 休んで ください。また 来週 会いましょう。', id: 'Ya, silakan beristirahat dengan santai. Ayo bertemu lagi minggu depan.' }
    ],
    answers: ['休み', '聞いたり', 'あります'],
    distractors: ['います', '聞いて'],
    exp: '(1) 休み (やすみ) = libur. (2) Pasangan 読んだり adalah 聞いたりしました. (3) Keberadaan jadwal/pekerjaan memakai あります.',
    level: 'hard',
  },
  {
    title: 'Rencana Pergi ke Jepang',
    lines: [
      { speaker: 'A', jp: '___1___、日本へ 留学する つもりです。', id: 'Tahun depan saya berencana studi ke Jepang.' },
      { speaker: 'B', jp: 'すごいですね！ 何月 ___2___ 行きますか。', id: 'Hebat sekali! Mulai bulan berapa perginya?' },
      { speaker: 'A', jp: '四月からです。東京の 日本語学校で 勉強します。', id: 'Mulai bulan April. Saya akan belajar di sekolah bahasa Jepang di Tokyo.' },
      { speaker: 'B', jp: 'どのぐらい 日本に いますか。', id: 'Kira-kira berapa lama berada di Jepang?' },
      { speaker: 'A', jp: '一年の 予定です。母の 誕生日の ___3___ に 国へ 帰ります。', id: 'Rencananya satu tahun. Saya pulang ke negara asal sebelum ulang tahun ibu.' },
      { speaker: 'B', jp: 'いい 予定ですね。日本での 勉強を 楽しんで ください。', id: 'Rencana yang bagus ya. Silakan nikmati belajar di Jepang.' }
    ],
    answers: ['来年', 'から', 'まえ'],
    distractors: ['去年', 'あと'],
    exp: '(1) 来年 (らいねん) = tahun depan (sesuai つもりです). (2) から = dari/mulai (dijawab 四月からです). (3) 誕生日のまえに = sebelum ulang tahun.',
    level: 'medium',
  },
  {
    title: 'Jam Kerja di Kantor',
    lines: [
      { speaker: 'A', jp: '田中さんの 会社は 毎日 何時 ___1___ 始まりますか。', id: 'Perusahaan Tanaka setiap hari mulai jam berapa?' },
      { speaker: 'B', jp: '午前 九時に 始まります。そして、午後 五時 ___2___ 働きます。', id: 'Mulai jam 9 pagi. Lalu bekerja sampai jam 5 sore.' },
      { speaker: 'A', jp: '昼休みは 何時から ですか。', id: 'Istirahat siang dari jam berapa?' },
      { speaker: 'B', jp: '十二時から 一時までです。一時間 ___3___ あります。', id: 'Dari jam 12 sampai jam 1. Ada sekitar satu jam.' },
      { speaker: 'A', jp: 'ちょうど いいですね。残業は あまり ありませんか。', id: 'Pas sekali ya. Apakah tidak terlalu banyak lembur?' },
      { speaker: 'B', jp: 'はい、たいてい 六時ごろ 家へ 帰ります。', id: 'Ya, biasanya pulang ke rumah sekitar jam 6.' }
    ],
    answers: ['に', 'まで', 'ぐらい'],
    distractors: ['ごろ', 'を'],
    exp: '(1) Titik waktu mulai memakai に. (2) Batas akhir waktu memakai まで ("sampai"). (3) Perkiraan durasi (一時間) memakai ぐらい.',
    level: 'easy',
  },
  {
    title: 'Janji Pertemuan Sore Hari',
    lines: [
      { speaker: 'A', jp: 'すみません、___1___ 何時ですか。', id: 'Permisi, sekarang jam berapa?' },
      { speaker: 'B', jp: '午後 三時 四十分です。何か 予定が ありますか。', id: 'Jam 3.40 sore. Apakah ada jadwal sesuatu?' },
      { speaker: 'A', jp: 'はい、四時 ___2___ 駅へ 行かなければなりません。', id: 'Ya, saya harus pergi ke stasiun paling lambat jam 4.' },
      { speaker: 'B', jp: 'あと 二十分ですね。友達と 会うんですか。', id: 'Tinggal 20 menit lagi ya. Mau bertemu teman?' },
      { speaker: 'A', jp: 'ええ。___3___ が ありませんから、急ぎます。また 明日！', id: 'Ya. Karena tidak ada waktu, saya buru-buru. Sampai besok!' },
      { speaker: 'B', jp: 'はい、気をつけて 行って くださいね。また 明日！', id: 'Ya, hati-hati di jalan ya. Sampai besok!' }
    ],
    answers: ['今', 'までに', '時間'],
    distractors: ['昨日', '季節'],
    exp: '(1) 今 (いま) = sekarang. (2) までに = paling lambat (batas waktu). (3) 時間がありません = tidak ada waktu.',
    level: 'easy',
  },
  {
    title: 'Pindah Rumah Bulan Lalu',
    lines: [
      { speaker: 'A', jp: '新しい アパートは どうですか。もう 慣れましたか。', id: 'Bagaimana apartemen barunya? Apakah sudah terbiasa?' },
      { speaker: 'B', jp: 'はい、___1___ 引っ越しましたが、とても 住みやすいです。', id: 'Ya, saya pindah bulan lalu, dan sangat nyaman ditinggali.' },
      { speaker: 'A', jp: 'それは よかったですね。駅の 近くですか。', id: 'Syukurlah kalau begitu. Apakah dekat stasiun?' },
      { speaker: 'B', jp: 'ええ、歩いて 五分です。___2___ は 忙しいので、まだ 荷物が 多いですが。', id: 'Ya, jalan kaki 5 menit. Karena bulan ini sibuk, barang-barang masih banyak sih.' },
      { speaker: 'A', jp: 'じゃあ、___3___ の 日曜日に 手伝いに 行きましょうか。', id: 'Kalau begitu, hari Minggu minggu depan maukah saya datang membantu?' },
      { speaker: 'B', jp: '本当ですか。ありがとうございます！ とても うれしいです。', id: 'Benarkah? Terima kasih banyak! Saya sangat senang.' }
    ],
    answers: ['先月', '今月', '来週'],
    distractors: ['来月', '先週'],
    exp: '(1) 先月 (せんげつ) = bulan lalu (lampau 引っ越しました). (2) 今月 (こんげつ) = bulan ini (sekarang 忙しい). (3) 来週 (らいしゅう) = minggu depan (ajakan masa depan).',
    level: 'hard',
  },
  {
    title: 'Liburan Musim Panas Setiap Tahun',
    lines: [
      { speaker: 'A', jp: 'もうすぐ 八月ですね。夏休みは どこかへ 行きますか。', id: 'Sebentar lagi bulan Agustus ya. Libur musim panas mau pergi ke mana?' },
      { speaker: 'B', jp: 'はい、___1___ 夏に 家族と 海へ 行きます。', id: 'Ya, setiap tahun di musim panas saya pergi ke laut bersama keluarga.' },
      { speaker: 'A', jp: 'いいですね！ 海で 泳いだり、魚を ___2___ しますか。', id: 'Bagus ya! Apakah berenang di laut, makan ikan, dll?' },
      { speaker: 'B', jp: 'ええ。でも、___3___ の 夏は とても 暑かったので、少し 大変でした。', id: 'Ya. Tapi musim panas tahun lalu sangat panas, jadi agak berat.' },
      { speaker: 'A', jp: '今年は 涼しい日が 多いといいですね。', id: 'Semoga tahun ini banyak hari yang sejuk ya.' },
      { speaker: 'B', jp: 'はい、私も そう 思います。今年の 夏が 楽しみです。', id: 'Ya, saya juga berpikir begitu. Saya menantikan musim panas tahun ini.' }
    ],
    answers: ['毎年', '食べたり', '去年'],
    distractors: ['来年', '食べて'],
    exp: '(1) 毎年 (まいとし) = setiap tahun. (2) Pasangan 泳いだり adalah 食べたりします. (3) 去年 (きょねん) = tahun lalu (sesuai lampau 暑かった).',
    level: 'hard',
  },
  {
    title: 'Ujian Hari Jumat',
    lines: [
      { speaker: 'A', jp: '___1___ の 金曜日に 日本語の テストが ありますね。', id: 'Hari Jumat minggu ini ada ujian bahasa Jepang ya.' },
      { speaker: 'B', jp: 'はい。私は 毎日 二時間ぐらい 漢字を 勉強しています。', id: 'Ya. Saya setiap hari belajar kanji sekitar dua jam.' },
      { speaker: 'A', jp: 'すごいですね。テストは 午前と ___2___ と どちらですか。', id: 'Hebat ya. Ujiannya pagi atau siang?' },
      { speaker: 'B', jp: '午前 十時からです。九時半までに 教室へ 来て ください。', id: 'Mulai jam 10 pagi. Tolong datang ke kelas paling lambat jam 9.30.' },
      { speaker: 'A', jp: '分かりました。テストが 終わった ___3___、一緒に ご飯を 食べましょう。', id: 'Baik. Setelah ujian selesai, ayo makan bersama.' },
      { speaker: 'B', jp: 'いいですね！ テストを がんばって、美味しい ものを 食べましょう。', id: 'Bagus sekali! Ayo semangat ujiannya, lalu makan makanan enak.' }
    ],
    answers: ['今週', '午後', 'あとで'],
    distractors: ['先週', 'まえに'],
    exp: '(1) 今週の金曜日 = hari Jumat minggu ini. (2) Lawan kata 午前 (pagi) adalah 午後 (siang/sore). (3) Bentuk ～た + あとで berarti "setelah".',
    level: 'hard',
  },
  {
    title: 'Rutinitas Malam Hari',
    lines: [
      { speaker: 'A', jp: 'リナさんは ___1___ 何時ごろ 寝ますか。', id: 'Rina-san setiap malam tidur sekitar jam berapa?' },
      { speaker: 'B', jp: 'たいてい 十一時ごろ 寝ます。寝る ___2___ に 少し 本を 読みます。', id: 'Biasanya tidur sekitar jam 11. Sebelum tidur membaca buku sebentar.' },
      { speaker: 'A', jp: '健康的な 生活ですね。私は 昨日 遅くまで 仕事を しました。', id: 'Gaya hidup yang sehat ya. Kemarin saya bekerja sampai larut.' },
      { speaker: 'B', jp: 'それは 大変でしたね。今日は 早く 帰った ___3___ が いいですよ。', id: 'Itu berat sekali ya. Hari ini sebaiknya pulang cepat lho.' },
      { speaker: 'A', jp: 'そうですね。今夜は 十時に 寝ます。', id: 'Benar juga. Malam ini saya tidur jam 10.' },
      { speaker: 'B', jp: 'それが いいですよ。明日 元気に 働けますね。', id: 'Itu bagus lho. Besok bisa bekerja dengan penuh semangat ya.' }
    ],
    answers: ['毎晩', 'まえ', 'ほう'],
    distractors: ['毎朝', 'あと'],
    exp: '(1) 毎晩 (まいばん) = setiap malam. (2) 寝るまえに = sebelum tidur. (3) Saran memakai ～たほうがいいです.',
    level: 'hard',
  },
  {
    title: 'Menelepon Orang Tua Setiap Bulan',
    lines: [
      { speaker: 'A', jp: '国に いる ご両親と よく 話しますか。', id: 'Apakah sering berbicara dengan orang tua yang di negara asal?' },
      { speaker: 'B', jp: 'はい、___1___ 二回 両親に 電話します。', id: 'Ya, setiap bulan dua kali saya menelepon orang tua.' },
      { speaker: 'A', jp: 'いつも 何時ごろ 電話を かけますか。', id: 'Biasanya menelepon sekitar jam berapa?' },
      { speaker: 'B', jp: '日曜日の ___2___ です。みんな 家に いますから。', id: 'Sore hari Minggu. Karena semuanya ada di rumah.' },
      { speaker: 'A', jp: 'いいですね。次の 休みには 国へ 帰る ___3___ ですか。', id: 'Bagus ya. Pada liburan berikutnya apakah berencana pulang ke negara asal?' },
      { speaker: 'B', jp: 'はい、十二月の 冬休みに 帰る つもりです。', id: 'Ya, saya berencana pulang pada libur musim dingin bulan Desember.' }
    ],
    answers: ['毎月', '夕方', 'つもり'],
    distractors: ['毎日', 'こと'],
    exp: '(1) 毎月 (まいつき) = setiap bulan. (2) 夕方 (ゆうがた) = sore hari. (3) 帰るつもりですか = apakah berencana pulang?',
    level: 'hard',
  },
  {
    title: 'Hari Kemarin yang Sangat Panas',
    lines: [
      { speaker: 'A', jp: '昨日の 昼は 本当に ___1___ ですね。', id: 'Siang kemarin benar-benar panas ya.' },
      { speaker: 'B', jp: 'ええ、三十五度も ありましたよ。外を 歩くのが 大変でした。', id: 'Ya, sampai 35 derajat lho. Berjalan di luar sangat berat.' },
      { speaker: 'A', jp: 'でも、今日は 少し 風が あって ___2___ なりましたね。', id: 'Tapi hari ini ada sedikit angin dan menjadi sejuk ya.' },
      { speaker: 'B', jp: 'そうですね。明日も これぐらいだと いいですね。', id: 'Benar juga. Semoga besok juga kira-kira seperti ini ya.' },
      { speaker: 'A', jp: '明日は 休みですから、早く 起き ___3___ いいので うれしいです。', id: 'Karena besok libur, saya senang karena tidak perlu bangun cepat.' },
      { speaker: 'B', jp: 'いいですね。明日は ゆっくり 休んで ください。', id: 'Bagus ya. Besok silakan beristirahat dengan santai.' }
    ],
    answers: ['暑かった', '涼しく', 'なくても'],
    distractors: ['寒かった', 'ては'],
    exp: '(1) Lampau Kata Sifat い: 暑い → 暑かったです. (2) Perubahan menjadi sejuk: 涼しくなりました. (3) Tidak perlu bangun cepat: 起きなくてもいい.',
    level: 'hard',
  },
  {
    title: 'Perbandingan Musim Semi dan Gugur',
    lines: [
      { speaker: 'A', jp: '日本へ 旅行するなら、___1___ と 秋と どちらが いいですか。', id: 'Kalau berwisata ke Jepang, antara musim semi dan musim gugur mana yang lebih baik?' },
      { speaker: 'B', jp: 'どちらも いいですが、私は 秋の ___2___ が おすすめです。', id: 'Keduanya bagus, tapi saya merekomendasikan musim gugur.' },
      { speaker: 'A', jp: 'どうしてですか。桜も きれいだと 聞きましたよ。', id: 'Kenapa? Saya dengar sakura juga indah lho.' },
      { speaker: 'B', jp: '秋は 紅葉が きれいですし、雨が 少ないからです。', id: 'Karena di musim gugur daun musim gugur indah, dan hujannya sedikit.' },
      { speaker: 'A', jp: 'なるほど！ じゃあ、___3___ の 十月に 行く ことに します。', id: 'Begitu ya! Kalau begitu saya putuskan pergi bulan Oktober tahun ini.' },
      { speaker: 'B', jp: 'いい 季節ですよ。きっと 楽しい 旅行に なりますね。', id: 'Musim yang bagus lho. Pasti akan menjadi perjalanan yang menyenangkan ya.' }
    ],
    answers: ['春', 'ほう', '今年'],
    distractors: ['冬', '去年'],
    exp: '(1) 春 (はる) = musim semi (sesuai 桜). (2) 秋のほうが = lebih memilih musim gugur. (3) 今年 (ことし) = tahun ini (rencana yang akan datang).',
    level: 'medium',
  },
  {
    title: 'Jadwal Lusa yang Senggang',
    lines: [
      { speaker: 'A', jp: '明日は 仕事が ありますか。', id: 'Apakah besok ada pekerjaan?' },
      { speaker: 'B', jp: 'はい、朝から 夕方まで 会議が あります。とても ___1___ です。', id: 'Ya, dari pagi sampai sore ada rapat. Sangat sibuk.' },
      { speaker: 'A', jp: 'じゃあ、___2___ の 午前は 暇ですか。', id: 'Kalau begitu, apakah lusa pagi senggang?' },
      { speaker: 'B', jp: 'はい、あさっては 休みですから、一日中 大丈夫ですよ。', id: 'Ya, lusa libur, jadi seharian tidak masalah lho.' },
      { speaker: 'A', jp: 'よかった！ じゃあ、あさっての 朝 十時に 喫茶店で ___3___。', id: 'Syukurlah! Kalau begitu ayo bertemu di kafe jam 10 pagi lusa.' },
      { speaker: 'B', jp: 'はい、分かりました。あさってを 楽しみに しています。', id: 'Ya, baik. Saya menantikan hari lusa.' }
    ],
    answers: ['忙しい', 'あさって', '会いましょう'],
    distractors: ['きのう', '寝ましょう'],
    exp: '(1) 忙しい (いそがしい) = sibuk. (2) あさって = lusa (dikonfirmasi pada kalimat berikutnya). (3) 会いましょう = ayo bertemu.',
    level: 'hard',
  }
];
