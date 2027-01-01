import type { QuizDialogRaw } from '@/data/dialogs/types';

export const N5_DIALOGS_UNIT_8_A: QuizDialogRaw[] = [
  // =========================================================================
  // EASY (13 dialogs)
  // =========================================================================
  {
    title: 'Cuaca Cerah di Pagi Hari',
    lines: [
      {
        speaker: 'A',
        jp: 'おはようございます。今日はいい___1___ですね。',
        id: 'Selamat pagi. Hari ini cuacanya bagus ya.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。とても___2___です。',
        id: 'Iya betul. Sangat hangat.',
      },
      {
        speaker: 'A',
        jp: '午後から公園へ行きませんか。',
        id: 'Mau pergi ke taman mulai siang nanti?',
      },
      {
        speaker: 'B',
        jp: 'いいですね。ゆっくり___3___をしましょう。',
        id: 'Ide bagus. Ayo jalan-jalan santai.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、二時に駅で会いましょう。',
        id: 'Kalau begitu, ayo bertemu di stasiun jam dua.',
      },
      {
        speaker: 'B',
        jp: 'はい、わかりました。',
        id: 'Baik, saya mengerti.',
      },
    ],
    answers: ['天気', '暖かい', '散歩'],
    distractors: ['季節', '寒い', '勉強'],
    exp: '天気 (てんき) berarti cuaca, 暖かい (あたたかい) berarti hangat, dan 散歩 (さんぽ) berarti jalan-jalan santai.',
    level: 'easy',
  },
  {
    title: 'Hujan Deras Saat Pulang',
    lines: [
      {
        speaker: 'A',
        jp: 'あ、外は___1___が降っていますよ。',
        id: 'Oh, di luar sedang turun hujan lho.',
      },
      {
        speaker: 'B',
        jp: '本当ですか。私は___2___を持っていません。',
        id: 'Benarkah? Saya tidak membawa payung.',
      },
      {
        speaker: 'A',
        jp: '駅まで一緒に私の傘に入りましょうか。',
        id: 'Mau memakai payung saya bersama sampai stasiun?',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。とても助かります。',
        id: 'Terima kasih banyak. Sangat membantu.',
      },
      {
        speaker: 'A',
        jp: '今日は歩いて帰るのは大変ですね。',
        id: 'Hari ini berat ya kalau pulang jalan kaki.',
      },
      {
        speaker: 'B',
        jp: 'ええ、駅から___3___で帰ります。',
        id: 'Ya, dari stasiun saya akan pulang naik bus.',
      },
    ],
    answers: ['雨', '傘', 'バス'],
    distractors: ['雪', '靴', '自転車'],
    exp: '雨 (あめ) berarti hujan, 傘 (かさ) berarti payung, dan バス berarti bus.',
    level: 'easy',
  },
  {
    title: 'Musim Favorit di Jepang',
    lines: [
      {
        speaker: 'A',
        jp: '田中さんは日本の季節の中で、いつが一番___1___ですか。',
        id: 'Tanaka-san, di antara musim di Jepang, kapan yang paling Anda sukai?',
      },
      {
        speaker: 'B',
        jp: '私は___2___が一番好きです。',
        id: 'Saya paling suka musim semi.',
      },
      {
        speaker: 'A',
        jp: 'どうしてですか。',
        id: 'Kenapa?',
      },
      {
        speaker: 'B',
        jp: 'きれいな___3___の花を見ることができますから。',
        id: 'Karena bisa melihat bunga sakura yang indah.',
      },
      {
        speaker: 'A',
        jp: '私も春が好きです。暖かくて気持ちがいいですね。',
        id: 'Saya juga suka musim semi. Hangat dan terasa nyaman ya.',
      },
      {
        speaker: 'B',
        jp: '来月、一緒に花見に行きましょう。',
        id: 'Bulan depan, ayo pergi hanami bersama.',
      },
    ],
    answers: ['好き', '春', '桜'],
    distractors: ['嫌い', '冬', '雪'],
    exp: '好き (すき) berarti suka, 春 (はる) berarti musim semi, dan 桜 (さくら) berarti bunga sakura.',
    level: 'easy',
  },
  {
    title: 'Hari yang Panas di Musim Panas',
    lines: [
      {
        speaker: 'A',
        jp: '今日は本当に___1___ですね。',
        id: 'Hari ini benar-benar panas ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ。日本の___2___はとても暑いですね。',
        id: 'Ya. Musim panas di Jepang sangat panas ya.',
      },
      {
        speaker: 'A',
        jp: 'のどが渇きました。何か飲みませんか。',
        id: 'Saya haus. Mau minum sesuatu?',
      },
      {
        speaker: 'B',
        jp: 'いいですね。___3___お茶が飲みたいです。',
        id: 'Ide bagus. Saya ingin minum teh yang dingin.',
      },
      {
        speaker: 'A',
        jp: 'あそこに喫茶店がありますよ。',
        id: 'Di sana ada kedai kopi lho.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、あそこで少し休みましょう。',
        id: 'Kalau begitu, ayo istirahat sebentar di sana.',
      },
    ],
    answers: ['暑い', '夏', '冷たい'],
    distractors: ['寒い', '秋', '熱い'],
    exp: '暑い (あつい) untuk cuaca panas, 夏 (なつ) berarti musim panas, dan 冷たい (つめたい) untuk benda atau minuman dingin.',
    level: 'easy',
  },
  {
    title: 'Salju Pertama di Musim Dingin',
    lines: [
      {
        speaker: 'A',
        jp: '見てください！___1___が降っていますよ。',
        id: 'Lihat! Sedang turun salju lho.',
      },
      {
        speaker: 'B',
        jp: 'わあ、本当ですね。とてもきれいです。',
        id: 'Wah, benar ya. Sangat indah.',
      },
      {
        speaker: 'A',
        jp: '国でも雪が降りますか。',
        id: 'Apakah di negara Anda juga turun salju?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、降りません。初めて見ました。',
        id: 'Tidak, tidak turun. Ini pertama kalinya saya melihatnya.',
      },
      {
        speaker: 'A',
        jp: '今日はとても___2___ですから、気をつけてくださいね。',
        id: 'Hari ini sangat dingin, jadi hati-hati ya.',
      },
      {
        speaker: 'B',
        jp: 'はい。暖かい___3___を着て出かけます。',
        id: 'Baik. Saya akan keluar dengan memakai mantel hangat.',
      },
    ],
    answers: ['雪', '寒い', 'コート'],
    distractors: ['雨', '暑い', '傘'],
    exp: '雪 (ゆき) berarti salju, 寒い (さむい) berarti dingin (untuk cuaca), dan コート berarti mantel.',
    level: 'easy',
  },
  {
    title: 'Melihat Bintang di Langit Malam',
    lines: [
      {
        speaker: 'A',
        jp: '今晩はいい天気ですね。',
        id: 'Malam ini cuacanya bagus ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ。___1___を見てください。',
        id: 'Ya. Coba lihat ke langit.',
      },
      {
        speaker: 'A',
        jp: 'わあ、___2___がたくさん見えますね。',
        id: 'Wah, terlihat banyak sekali bintang ya.',
      },
      {
        speaker: 'B',
        jp: '東京ではあまり見えませんが、ここはきれいですね。',
        id: 'Di Tokyo tidak terlalu terlihat, tapi di sini indah ya.',
      },
      {
        speaker: 'A',
        jp: '静かで、とても___3___です。',
        id: 'Tenang, dan sangat indah.',
      },
      {
        speaker: 'B',
        jp: 'もう少しここにいましょうか。',
        id: 'Mau tetap di sini sebentar lagi?',
      },
    ],
    answers: ['空', '星', 'きれい'],
    distractors: ['海', '花', 'にぎやか'],
    exp: '空 (そら) berarti langit, 星 (ほし) berarti bintang, dan きれい berarti indah atau bersih.',
    level: 'easy',
  },
  {
    title: 'Berjalan-jalan dengan Anjing Peliharaan',
    lines: [
      {
        speaker: 'A',
        jp: 'こんにちは。かわいい___1___ですね。',
        id: 'Halo. Anjing yang lucu ya.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。名前はポチです。',
        id: 'Terima kasih. Namanya Pochi.',
      },
      {
        speaker: 'A',
        jp: '___2___散歩に来ますか。',
        id: 'Apakah setiap hari datang jalan-jalan?',
      },
      {
        speaker: 'B',
        jp: 'はい、毎朝この___3___を歩きます。',
        id: 'Ya, setiap pagi kami berjalan di taman ini.',
      },
      {
        speaker: 'A',
        jp: '元気な犬ですね。何歳ですか。',
        id: 'Anjing yang aktif ya. Berapa umurnya?',
      },
      {
        speaker: 'B',
        jp: '三歳です。走るのが大好きです。',
        id: 'Tiga tahun. Dia sangat suka berlari.',
      },
    ],
    answers: ['犬', '毎日', '公園'],
    distractors: ['猫', '毎週', '病院'],
    exp: '犬 (いぬ) berarti anjing, 毎日 (まいにち) berarti setiap hari, dan 公園 (こうえん) berarti taman.',
    level: 'easy',
  },
  {
    title: 'Kucing Kecil di Dekat Rumah',
    lines: [
      {
        speaker: 'A',
        jp: 'あ、あそこに小さい___1___がいますよ。',
        id: 'Oh, di sana ada kucing kecil lho.',
      },
      {
        speaker: 'B',
        jp: '本当だ。白くて、とても___2___ですね。',
        id: 'Benar juga. Putih dan sangat lucu ya.',
      },
      {
        speaker: 'A',
        jp: '山下さんはペットを飼っていますか。',
        id: 'Yamashita-san, apakah Anda memelihara hewan peliharaan?',
      },
      {
        speaker: 'B',
        jp: 'はい、うちに猫が二匹います。',
        id: 'Ya, di rumah ada dua ekor kucing.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。何を食べますか。',
        id: 'Begitu ya. Mereka makan apa?',
      },
      {
        speaker: 'B',
        jp: '___3___が大好きです。',
        id: 'Mereka sangat suka ikan.',
      },
    ],
    answers: ['猫', 'かわいい', '魚'],
    distractors: ['鳥', 'こわい', '野菜'],
    exp: '猫 (ねこ) berarti kucing, かわいい berarti lucu/imut, dan 魚 (さかな) berarti ikan. Untuk makhluk hidup digunakan います.',
    level: 'easy',
  },
  {
    title: 'Mendengarkan Musik Sebelum Tidur',
    lines: [
      {
        speaker: 'A',
        jp: 'マリアさんは休みの日に何をしますか。',
        id: 'Maria-san, apa yang Anda lakukan di hari libur?',
      },
      {
        speaker: 'B',
        jp: 'よく___1___を聴きます。',
        id: 'Saya sering mendengarkan musik.',
      },
      {
        speaker: 'A',
        jp: 'どんな音楽が好きですか。',
        id: 'Musik seperti apa yang Anda suka?',
      },
      {
        speaker: 'B',
        jp: '日本の古い歌やクラシックが好きです。',
        id: 'Saya suka lagu lama Jepang dan musik klasik.',
      },
      {
        speaker: 'A',
        jp: 'いつ___2___か。',
        id: 'Kapan Anda mendengarkannya?',
      },
      {
        speaker: 'B',
        jp: '毎晩、___3___で寝る前に聴きます。',
        id: 'Setiap malam, saya mendengarkannya di kamar sebelum tidur.',
      },
    ],
    answers: ['音楽', '聴きます', '部屋'],
    distractors: ['映画', '見ます', '台所'],
    exp: '音楽 (おんがく) berarti musik, 聴きます (ききます) berarti mendengarkan, dan 部屋 (へや) berarti kamar.',
    level: 'easy',
  },
  {
    title: 'Menonton Film di Akhir Pekan',
    lines: [
      {
        speaker: 'A',
        jp: '今度の___1___、暇ですか。',
        id: 'Akhir pekan ini, apakah kamu senggang?',
      },
      {
        speaker: 'B',
        jp: 'はい、日曜日は暇です。',
        id: 'Ya, hari Minggu saya senggang.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、一緒に___2___を見に行きませんか。',
        id: 'Kalau begitu, mau pergi menonton film bersama?',
      },
      {
        speaker: 'B',
        jp: 'いいですね。どんな映画ですか。',
        id: 'Ide bagus. Film seperti apa?',
      },
      {
        speaker: 'A',
        jp: '新しい日本のアニメです。とても___3___ですよ。',
        id: 'Anime Jepang yang baru. Sangat menarik lho.',
      },
      {
        speaker: 'B',
        jp: '楽しみです。ぜひ行きましょう。',
        id: 'Saya tidak sabar. Ayo kita pergi.',
      },
    ],
    answers: ['週末', '映画', '面白い'],
    distractors: ['先週', '新聞', '難しい'],
    exp: '週末 (しゅうまつ) berarti akhir pekan, 映画 (えいが) berarti film, dan 面白い (おもしろい) berarti menarik.',
    level: 'easy',
  },
  {
    title: 'Bermain di Laut Saat Libur',
    lines: [
      {
        speaker: 'A',
        jp: '夏休みはどこかへ行きましたか。',
        id: 'Saat libur musim panas, apakah kamu pergi ke suatu tempat?',
      },
      {
        speaker: 'B',
        jp: 'はい、家族と___1___へ行きました。',
        id: 'Ya, saya pergi ke laut bersama keluarga.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。水は___2___でしたか。',
        id: 'Enak ya. Apakah airnya bersih?',
      },
      {
        speaker: 'B',
        jp: 'はい、とてもきれいでした。',
        id: 'Ya, sangat bersih.',
      },
      {
        speaker: 'A',
        jp: '海で何をしましたか。',
        id: 'Apa yang kamu lakukan di laut?',
      },
      {
        speaker: 'B',
        jp: 'たくさん___3___、写真を撮りました。',
        id: 'Saya banyak berenang dan mengambil foto.',
      },
    ],
    answers: ['海', 'きれい', '泳いで'],
    distractors: ['山', '高い', '歩いて'],
    exp: '海 (うみ) berarti laut, きれい berarti bersih/indah, dan 泳いで (およいで) adalah bentuk-te dari 泳ぐ (berenang) untuk menghubungkan kegiatan.',
    level: 'easy',
  },
  {
    title: 'Pohon dan Bunga di Halaman',
    lines: [
      {
        speaker: 'A',
        jp: 'すてきな___1___ですね。広いです。',
        id: 'Halaman yang indah ya. Luas sekali.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。母が毎日世話をしています。',
        id: 'Terima kasih. Ibu saya merawatnya setiap hari.',
      },
      {
        speaker: 'A',
        jp: 'あそこに大きい___2___がありますね。',
        id: 'Di sana ada pohon besar ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ。夏はその下で涼しくなります。',
        id: 'Ya. Saat musim panas, di bawahnya terasa sejuk.',
      },
      {
        speaker: 'A',
        jp: '赤い___3___もたくさん咲いていますね。',
        id: 'Bunga merah juga banyak yang mekar ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、今が一番きれいな時です。',
        id: 'Ya, sekarang adalah waktu yang paling indah.',
      },
    ],
    answers: ['庭', '木', '花'],
    distractors: ['駅', '川', '葉'],
    exp: '庭 (にわ) berarti halaman/kebun rumah, 木 (き) berarti pohon, dan 花 (はな) berarti bunga.',
    level: 'easy',
  },
  {
    title: 'Burung yang Bernyanyi di Pagi Hari',
    lines: [
      {
        speaker: 'A',
        jp: '聞いてください。外で___1___が鳴いていますよ。',
        id: 'Coba dengarkan. Di luar ada burung yang berkicau lho.',
      },
      {
        speaker: 'B',
        jp: '本当ですね。きれいな声ですね。',
        id: 'Benar ya. Suaranya indah sekali.',
      },
      {
        speaker: 'A',
        jp: 'ここは緑が多いですから、毎___2___来ます。',
        id: 'Karena di sini banyak pepohonan hijau, mereka datang setiap pagi.',
      },
      {
        speaker: 'B',
        jp: 'いいところに住んでいますね。',
        id: 'Kamu tinggal di tempat yang bagus ya.',
      },
      {
        speaker: 'A',
        jp: '鳥の声を聞くと、___3___な気持ちになります。',
        id: 'Kalau mendengar suara burung, hati jadi terasa senang.',
      },
      {
        speaker: 'B',
        jp: '私もこんな静かな町に住みたいです。',
        id: 'Saya juga ingin tinggal di kota yang tenang seperti ini.',
      },
    ],
    answers: ['鳥', '朝', '元気'],
    distractors: ['犬', '夜', '大変'],
    exp: '鳥 (とり) berarti burung, 朝 (あさ) membentuk 毎朝 (setiap pagi), dan 元気 (げんき) berarti bersemangat/segar.',
    level: 'easy',
  },

  // =========================================================================
  // MEDIUM (10 dialogs)
  // =========================================================================
  {
    title: 'Angin Kencang dan Langit Berawan',
    lines: [
      {
        speaker: 'A',
        jp: '今日の午後は晴れますか。',
        id: 'Apakah siang ini akan cerah?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、天気予報によると___1___だそうです。',
        id: 'Tidak, menurut prakiraan cuaca katanya akan berawan.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。さっきから___2___も強くなってきましたね。',
        id: 'Begitu ya. Dari tadi anginnya juga mulai kencang ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ。夕方から雨が降るかもしれませんよ。',
        id: 'Ya. Mulai sore mungkin akan turun hujan lho.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、___3___を早く家に入れたほうがいいですね。',
        id: 'Kalau begitu, sebaiknya segera memasukkan jemuran ke dalam rumah ya.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。今すぐ入れましょう。',
        id: 'Betul. Ayo kita masukkan sekarang juga.',
      },
    ],
    answers: ['曇り', '風', '洗濯物'],
    distractors: ['晴れ', '雲', '荷物'],
    exp: '曇り (くもり) berarti berawan, 風 (かぜ) berarti angin, dan 洗濯物 (せんたくもの) berarti jemuran/cucian.',
    level: 'medium',
  },
  {
    title: 'Berencana Mendaki Gunung di Musim Gugur',
    lines: [
      {
        speaker: 'A',
        jp: 'もうすぐ___1___ですね。涼しくなりました。',
        id: 'Sebentar lagi musim gugur ya. Sudah menjadi sejuk.',
      },
      {
        speaker: 'B',
        jp: 'ええ。来週の土曜日、友達と___2___に登ります。',
        id: 'Ya. Sabtu depan saya akan mendaki gunung bersama teman.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。どこの山ですか。',
        id: 'Seru ya. Gunung yang mana?',
      },
      {
        speaker: 'B',
        jp: '高尾山です。それほど高くないですから、___3___ですよ。',
        id: 'Gunung Takao. Karena tidak terlalu tinggi, mudah didaki lho.',
      },
      {
        speaker: 'A',
        jp: '山の木が赤や黄色になって、きれいでしょうね。',
        id: 'Pohon-pohon di gunung pasti jadi merah dan kuning, indah sekali ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、たくさん写真を撮ってきます。',
        id: 'Ya, saya akan mengambil banyak foto nanti.',
      },
    ],
    answers: ['秋', '山', '登りやすい'],
    distractors: ['春', '川', '泳ぎやすい'],
    exp: '秋 (あき) berarti musim gugur, 山 (やま) berarti gunung, dan 登りやすい (のぼりやすい) berarti mudah didaki (bentuk ます-stem + やすい).',
    level: 'medium',
  },
  {
    title: 'Piknik Santai di Tepi Sungai',
    lines: [
      {
        speaker: 'A',
        jp: '昨日の日曜日は何をしましたか。',
        id: 'Hari Minggu kemarin kamu melakukan apa?',
      },
      {
        speaker: 'B',
        jp: '友達と近くの___1___へ行って、ピクニックをしました。',
        id: 'Saya pergi ke sungai dekat sini bersama teman dan berpiknik.',
      },
      {
        speaker: 'A',
        jp: '楽しそうですね。お昼ご飯はどうしましたか。',
        id: 'Kedengarannya menyenangkan. Bagaimana dengan makan siangnya?',
      },
      {
        speaker: 'B',
        jp: '朝早く起きて、自分で___2___を作りました。',
        id: 'Saya bangun pagi-pagi dan membuat bekal sendiri.',
      },
      {
        speaker: 'A',
        jp: 'すごいですね。外で食べると、もっと___3___ですよね。',
        id: 'Hebat ya. Kalau makan di luar, rasanya jadi lebih enak ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、風も気持ちよくて、最高でした。',
        id: 'Ya, anginnya juga sejuk, luar biasa sekali.',
      },
    ],
    answers: ['川', 'お弁当', 'おいしい'],
    distractors: ['橋', 'お菓子', 'からい'],
    exp: '川 (かわ) berarti sungai, お弁当 (おべんとう) berarti kotak bekal, dan おいしい berarti enak/lezat.',
    level: 'medium',
  },
  {
    title: 'Berbicara tentang Hobi Menggambar',
    lines: [
      {
        speaker: 'A',
        jp: '佐藤さんの___1___は何ですか。',
        id: 'Sato-san, hobi Anda apa?',
      },
      {
        speaker: 'B',
        jp: '私の趣味は___2___を描くことです。',
        id: 'Hobi saya adalah menggambar.',
      },
      {
        speaker: 'A',
        jp: 'へえ、すごいですね。どんな絵を描きますか。',
        id: 'Wah, hebat ya. Gambar seperti apa yang Anda buat?',
      },
      {
        speaker: 'B',
        jp: '公園の木や花、それから動物をよく描きます。',
        id: 'Saya sering menggambar pohon dan bunga di taman, lalu hewan juga.',
      },
      {
        speaker: 'A',
        jp: '今度、佐藤さんの絵を見せてください。',
        id: 'Lain kali, tolong perlihatkan gambar Anda ya.',
      },
      {
        speaker: 'B',
        jp: 'まだあまり___3___じゃありませんが、いいですよ。',
        id: 'Saya masih belum terlalu pandai, tapi boleh saja.',
      },
    ],
    answers: ['趣味', '絵', '上手'],
    distractors: ['仕事', '字', '下手'],
    exp: '趣味 (しゅみ) berarti hobi, 絵 (え) berarti gambar/lukisan (dengan kata kerja 描く), dan 上手 (じょうず) berarti pandai/mahir (あまり上手じゃありません = tidak terlalu pandai).',
    level: 'medium',
  },
  {
    title: 'Pesta Ulang Tahun di Rumah Teman',
    lines: [
      {
        speaker: 'A',
        jp: '土曜日に木村さんの家で___1___がありますよ。',
        id: 'Hari Sabtu ada pesta di rumah Kimura-san lho.',
      },
      {
        speaker: 'B',
        jp: 'あ、木村さんの誕生日ですね。何時からですか。',
        id: 'Oh, ulang tahun Kimura-san ya. Mulai jam berapa?',
      },
      {
        speaker: 'A',
        jp: '夕方五時からです。みんな何か___2___を持って行きます。',
        id: 'Mulai jam lima sore. Semua orang akan membawa makanan/masakan.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、私はケーキを買って行きます。',
        id: 'Kalau begitu, saya akan membeli kue untuk dibawa.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。音楽をかけたり、ゲームをしたりして、きっと___3___ですよ。',
        id: 'Ide bagus. Memutar musik, bermain gim, pasti sangat menyenangkan lho.',
      },
      {
        speaker: 'B',
        jp: 'プレゼントも買いに行かないといけませんね。',
        id: 'Saya juga harus pergi membeli kado ya.',
      },
    ],
    answers: ['パーティー', '料理', '楽しい'],
    distractors: ['テスト', '写真', '忙しい'],
    exp: 'パーティー berarti pesta, 料理 (りょうり) berarti masakan/hidangan, dan 楽しい (たのしい) berarti menyenangkan.',
    level: 'medium',
  },
  {
    title: 'Menyanyikan Lagu Jepang di Karaoke',
    lines: [
      {
        speaker: 'A',
        jp: 'テストが終わりましたね！これからカラオケに行きませんか。',
        id: 'Ujiannya sudah selesai ya! Mau pergi ke karaoke sekarang?',
      },
      {
        speaker: 'B',
        jp: 'いいですね。行きましょう。',
        id: 'Ide bagus. Ayo pergi.',
      },
      {
        speaker: 'A',
        jp: 'アリさんは日本の___1___を知っていますか。',
        id: 'Ali-san, apakah kamu tahu lagu Jepang?',
      },
      {
        speaker: 'B',
        jp: '少し知っています。アニメの歌をよく___2___。',
        id: 'Saya tahu sedikit. Saya sering menyanyikan lagu anime.',
      },
      {
        speaker: 'A',
        jp: '私もアニメが好きです。じゃあ、___3___歌いましょう。',
        id: 'Saya juga suka anime. Kalau begitu, ayo bernyanyi bersama.',
      },
      {
        speaker: 'B',
        jp: 'はい、とても楽しみです。',
        id: 'Ya, saya sangat menantikannya.',
      },
    ],
    answers: ['歌', '歌います', '一緒に'],
    distractors: ['本', '読みます', '一人で'],
    exp: '歌 (うた) berarti lagu, 歌います (うたいます) berarti menyanyikan, dan 一緒に (いっしょに) berarti bersama-sama.',
    level: 'medium',
  },
  {
    title: 'Rencana Wisata Akhir Pekan ke Kyoto',
    lines: [
      {
        speaker: 'A',
        jp: '来週の連休は何か予定がありますか。',
        id: 'Apakah kamu punya rencana untuk libur panjang minggu depan?',
      },
      {
        speaker: 'B',
        jp: 'はい、友達と京都へ___1___に行くつもりです。',
        id: 'Ya, saya berencana pergi berwisata ke Kyoto bersama teman.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。どうやって行きますか。',
        id: 'Enak ya. Pergi naik apa?',
      },
      {
        speaker: 'B',
        jp: '東京から___2___で行きます。二時間ぐらいかかります。',
        id: 'Dari Tokyo naik kereta cepat (shinkansen). Memakan waktu sekitar dua jam.',
      },
      {
        speaker: 'A',
        jp: '京都のお寺や庭は本当にきれいですよ。',
        id: 'Kuil dan taman di Kyoto benar-benar indah lho.',
      },
      {
        speaker: 'B',
        jp: 'はい、カメラを持って行って、たくさん___3___を撮りたいです。',
        id: 'Ya, saya akan membawa kamera dan ingin mengambil banyak foto.',
      },
    ],
    answers: ['旅行', '新幹線', '写真'],
    distractors: ['散歩', '自転車', '手紙'],
    exp: '旅行 (りょこう) berarti wisata/perjalanan, 新幹線 (しんかんせん) berarti kereta cepat Jepang, dan 写真 (しゃしん) berarti foto.',
    level: 'medium',
  },
  {
    title: 'Cahaya Matahari Setelah Hujan',
    lines: [
      {
        speaker: 'A',
        jp: 'あ、雨がやみましたよ。',
        id: 'Oh, hujannya sudah berhenti lho.',
      },
      {
        speaker: 'B',
        jp: '本当ですね。雲の間から___1___が出てきました。',
        id: 'Benar ya. Matahari mulai muncul dari balik awan.',
      },
      {
        speaker: 'A',
        jp: 'だんだん___2___きましたね。よかったです。',
        id: 'Perlahan mulai cerah ya. Syukurlah.',
      },
      {
        speaker: 'B',
        jp: '雨のあとは空気がきれいですね。',
        id: 'Setelah hujan, udaranya terasa bersih ya.',
      },
      {
        speaker: 'A',
        jp: 'そうですね。少し窓を開けましょうか。',
        id: 'Betul. Bagaimana kalau kita buka jendela sebentar?',
      },
      {
        speaker: 'B',
        jp: 'ええ、涼しい風が入って___3___ですね。',
        id: 'Ya, angin sejuk masuk dan rasanya nyaman sekali ya.',
      },
    ],
    answers: ['太陽', '晴れて', '気持ちいい'],
    distractors: ['月', '降って', 'うるさい'],
    exp: '太陽 (たいよう) berarti matahari, 晴れて (はれて) + きました berarti mulai cerah, dan 気持ちいい (きもちいい) berarti terasa nyaman/segar.',
    level: 'medium',
  },
  {
    title: 'Mengajak Teman ke Taman Bunga',
    lines: [
      {
        speaker: 'A',
        jp: '次の___1___、よかったら一緒に花の公園へ行きませんか。',
        id: 'Hari Sabtu berikutnya, kalau berkenan mau pergi ke taman bunga bersama?',
      },
      {
        speaker: 'B',
        jp: 'いいですね！今、どんな花が___2___いますか。',
        id: 'Ide bagus! Sekarang bunga apa yang sedang mekar?',
      },
      {
        speaker: 'A',
        jp: 'チューリップがたくさん咲いているそうですよ。',
        id: 'Katanya banyak bunga tulip yang sedang mekar lho.',
      },
      {
        speaker: 'B',
        jp: '公園はここから近いですか。',
        id: 'Apakah taman itu dekat dari sini?',
      },
      {
        speaker: 'A',
        jp: 'はい、___3___で十五分ぐらいです。',
        id: 'Ya, sekitar lima belas menit naik sepeda.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、天気予報を見て、晴れたら行きましょう。',
        id: 'Kalau begitu, kita lihat prakiraan cuaca, kalau cerah ayo kita pergi.',
      },
    ],
    answers: ['土曜日', '咲いて', '自転車'],
    distractors: ['昨日', '降って', '飛行機'],
    exp: '土曜日 (どようび) berarti hari Sabtu, 咲いて (さいて) + います berarti sedang mekar, dan 自転車 (じてんしゃ) berarti sepeda.',
    level: 'medium',
  },
  {
    title: 'Berbagi Cerita Tentang Liburan di Pantai',
    lines: [
      {
        speaker: 'A',
        jp: '___1___の週末はいかがでしたか。',
        id: 'Bagaimana akhir pekan minggu lalu?',
      },
      {
        speaker: 'B',
        jp: 'とてもよかったです。友達と海へドライブに行きました。',
        id: 'Sangat bagus. Saya pergi berkendara ke pantai bersama teman.',
      },
      {
        speaker: 'A',
        jp: '海ではどんなことをしましたか。',
        id: 'Hal apa saja yang kamu lakukan di pantai?',
      },
      {
        speaker: 'B',
        jp: '魚を食べたり、海で___2___しました。',
        id: 'Kami makan ikan, berenang di laut, dan lain-lain.',
      },
      {
        speaker: 'A',
        jp: 'うらやましいですね。何時ごろ帰りましたか。',
        id: 'Iri deh. Sekitar jam berapa kamu pulang?',
      },
      {
        speaker: 'B',
        jp: '夜九時ごろです。少し___3___が、とても楽しかったです。',
        id: 'Sekitar jam sembilan malam. Agak lelah, tapi sangat menyenangkan.',
      },
    ],
    answers: ['先週', '泳いだり', '疲れました'],
    distractors: ['来週', '飲んだり', '忘れました'],
    exp: '先週 (せんしゅう) berarti minggu lalu, 泳いだり (およいだり) adalah bentuk ～たり untuk menyebutkan contoh kegiatan (berenang), dan 疲れました (つかれました) berarti lelah.',
    level: 'medium',
  },
];
