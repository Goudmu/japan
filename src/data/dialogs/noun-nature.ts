import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_NATURE: QuizDialogRaw[] = [
  {
    title: 'Ramalan Cuaca Besok',
    lines: [
      { speaker: 'A', jp: '明日は 友達と 公園へ 行く 予定ですが、___1___ は どうですか。', id: 'Besok saya berencana pergi ke taman bersama teman, bagaimana cuacanya?' },
      { speaker: 'B', jp: 'さっき ニュースを 見ましたよ。午前中は 曇りだそうです。', id: 'Tadi saya melihat berita lho. Katanya pagi hari berawan.' },
      { speaker: 'A', jp: '午後は 晴れますか。', id: 'Apakah siang/sore akan cerah?' },
      { speaker: 'B', jp: 'いいえ、午後から ___2___ が 降ると 思います。', id: 'Tidak, menurut saya mulai siang/sore akan turun hujan.' },
      { speaker: 'A', jp: 'そうですか。じゃあ、忘れずに ___3___ を 持って 行きます。', id: 'Begitu ya. Kalau begitu saya tidak lupa membawa payung.' },
      { speaker: 'B', jp: 'ええ、そうした ほうが いいですよ。明日 気をつけて 行って くださいね。', id: 'Ya, sebaiknya begitu. Besok hati-hati saat pergi ya.' }
    ],
    answers: ['天気', '雨', '傘'],
    distractors: ['花', '靴'],
    exp: '(1) 天気 (てんき) = cuaca. (2) 雨が降る = turun hujan. (3) 傘 (かさ) = payung.',
    level: 'hard',
  },
  {
    title: 'Hewan Peliharaan Kesukaan',
    lines: [
      { speaker: 'A', jp: '田中さんは 動物が 好きですか。犬と 猫と どちらが ___1___ ですか。', id: 'Apakah Tanaka-san suka hewan? Antara anjing dan kucing, mana yang lebih suka?' },
      { speaker: 'B', jp: '私は 猫の ほうが 好きです。とても 静か ___2___ から。', id: 'Saya lebih suka kucing. Karena sangat tenang.' },
      { speaker: 'A', jp: '家で 猫を 飼って いますか。', id: 'Apakah memelihara kucing di rumah?' },
      { speaker: 'B', jp: 'はい、白い 猫が 一匹 います。よく ソファの 上で 寝て いますよ。', id: 'Ya, ada satu ekor kucing putih. Sering tidur di atas sofa lho.' },
      { speaker: 'A', jp: 'かわいいですね！ 私は 公園で 毎日 ___3___ と 散歩しますよ。', id: 'Lucu ya! Saya setiap hari jalan-jalan bersama anjing di taman lho.' },
      { speaker: 'B', jp: '毎日 散歩するのは 楽しそうですね。今度 公園で 会えると いいですね。', id: 'Jalan-jalan setiap hari kelihatannya menyenangkan ya. Lain kali semoga kita bisa bertemu di taman.' }
    ],
    answers: ['好き', 'です', '犬'],
    distractors: ['嫌い', '木'],
    exp: '(1) どちらが好きですか = mana yang lebih suka? (2) Kata Sifat な (静か) + ですから. (3) 犬 (いぬ) = anjing (diajak 散歩 di taman).',
    level: 'hard',
  },
  {
    title: 'Pengalaman Mendaki Gunung Fuji',
    lines: [
      { speaker: 'A', jp: '山田さんは 富士山に ___1___ ことが ありますか。', id: 'Apakah Yamada-san pernah mendaki Gunung Fuji?' },
      { speaker: 'B', jp: 'はい、去年の 夏に 友達と 一緒に 行きました。', id: 'Ya, musim panas tahun lalu saya pergi bersama teman.' },
      { speaker: 'A', jp: 'すごいですね！ 頂上まで どのぐらい かかりましたか。', id: 'Hebat ya! Sampai puncak butuh berapa lama?' },
      { speaker: 'B', jp: '六時間ぐらい かかりました。大変でしたが、青い ___2___ が とても きれいでした。', id: 'Butuh sekitar 6 jam. Berat sih, tapi langit birunya sangat indah.' },
      { speaker: 'A', jp: '夜には ___3___ も たくさん 見えましたか。私も いつか 登って みたいです。', id: 'Saat malam apakah bintang juga terlihat banyak? Saya juga suatu hari ingin mencoba mendaki.' },
      { speaker: 'B', jp: 'はい、とても きれいでしたよ。ぜひ 夏に 行って みて ください。', id: 'Ya, sangat indah lho. Silakan coba pergi saat musim panas.' }
    ],
    answers: ['登った', '空', '星'],
    distractors: ['泳いだ', '池'],
    exp: '(1) 登ったことがあります = pernah mendaki. (2) 空 (そら) = langit. (3) 星 (ほし) = bintang (terlihat saat malam).',
    level: 'medium',
  },
  {
    title: 'Taman di Musim Semi',
    lines: [
      { speaker: 'A', jp: 'わあ、公園に きれいな ___1___ が たくさん 咲いて いますね。', id: 'Wah, di taman banyak bunga yang indah sedang mekar ya.' },
      { speaker: 'B', jp: 'ええ、桜も チューリップも 今が 一番 きれいですよ。', id: 'Ya, sakura maupun tulip sekarang paling indah lho.' },
      { speaker: 'A', jp: '暖かい ___2___ が 吹いて、本当に 気持ちいいですね。', id: 'Angin hangat bertiup, rasanya benar-benar nyaman ya.' },
      { speaker: 'B', jp: 'あ、見て ください！ あの 大きい 木の 上で ___3___ が 歌って いますよ。', id: 'Ah, coba lihat! Di atas pohon besar itu burung sedang bernyanyi lho.' },
      { speaker: 'A', jp: '本当ですね。春は 散歩するのに 最高の 季節ですね。', id: 'Benar juga. Musim semi adalah musim terbaik untuk jalan-jalan ya.' },
      { speaker: 'B', jp: 'ええ、もう少し 公園の 中を ゆっくり 歩きましょうか。', id: 'Ya, bagaimana kalau kita berjalan santai sedikit lagi di dalam taman?' }
    ],
    answers: ['花', '風', '鳥'],
    distractors: ['雪', '魚'],
    exp: '(1) 花が咲く = bunga mekar. (2) 風が吹く = angin bertiup. (3) 鳥 (とり) = burung (di atas pohon).',
    level: 'easy',
  },
  {
    title: 'Berenang di Laut & Sungai',
    lines: [
      { speaker: 'A', jp: '夏休みに 海へ 行きませんか。海で ___1___ のが 好きですか。', id: 'Libur musim panas mau pergi ke laut? Apakah suka berenang di laut?' },
      { speaker: 'B', jp: 'はい、大好きです！ 去年も 沖縄の 海で 泳ぎました。', id: 'Ya, sangat suka! Tahun lalu juga saya berenang di laut Okinawa.' },
      { speaker: 'A', jp: '山の 近くの 川でも 泳げますか。', id: 'Apakah di sungai dekat gunung juga bisa berenang?' },
      { speaker: 'B', jp: 'いいえ、この ___2___ は 流れが 速くて 危ないから、泳いでは いけません。', id: 'Tidak, sungai ini arusnya deras dan berbahaya, jadi tidak boleh berenang.' },
      { speaker: 'A', jp: '分かりました。じゃあ、今日は 海の 近くで きれいな 写真を ___3___。', id: 'Mengerti. Kalau begitu, hari ini ayo mengambil foto indah di dekat laut.' },
      { speaker: 'B', jp: 'いいですね！ たくさん 写真を 撮って、おいしい 魚も 食べましょう。', id: 'Bagus sekali! Ayo ambil banyak foto dan makan ikan yang enak juga.' }
    ],
    answers: ['泳ぐ', '川', '撮りましょう'],
    distractors: ['歩く', '山'],
    exp: '(1) 海で泳ぐのが好き = suka berenang di laut. (2) 川 (かわ) = sungai. (3) 写真を撮りましょう = ayo mengambil foto.',
    level: 'hard',
  },
  {
    title: 'Turun Salju di Musim Dingin',
    lines: [
      { speaker: 'A', jp: 'わあ、窓の 外を 見て ください！ ___1___ が 降って いますよ！', id: 'Wah, coba lihat ke luar jendela! Sedang turun salju lho!' },
      { speaker: 'B', jp: '本当だ！ 町が 真っ___2___ に なりましたね。', id: 'Benar juga! Kotanya menjadi putih bersih ya.' },
      { speaker: 'A', jp: 'リナさんは 雪を 見るのは 初めてですか。', id: 'Apakah ini pertama kalinya Rina melihat salju?' },
      { speaker: 'B', jp: 'はい、インドネシアには 雪が ありませんから、とても 感動しました！', id: 'Ya, karena di Indonesia tidak ada salju, saya sangat terharu!' },
      { speaker: 'A', jp: '道が 滑りますから、外へ 出る 時は ___3___ 歩いて ください。', id: 'Karena jalannya licin, saat keluar rumah tolong berjalan dengan hati-hati ya.' },
      { speaker: 'B', jp: 'はい、ありがとうございます。あたたかい 上着と 手ぶくろも 着て 行きます。', id: 'Baik, terima kasih. Saya juga akan memakai jaket hangat dan sarung tangan.' }
    ],
    answers: ['雪', '白', '気をつけて'],
    distractors: ['雨', '黒'],
    exp: '(1) 雪が降っています = sedang turun salju. (2) 真っ白 (まっしろ) = putih bersih. (3) 気をつけて歩いてください = tolong berjalan dengan hati-hati.',
    level: 'easy',
  },
  {
    title: 'Angin Kencang dan Topan',
    lines: [
      { speaker: 'A', jp: 'さっきから ___1___ が すごく 強く なりましたね。', id: 'Dari tadi angin menjadi sangat kencang ya.' },
      { speaker: 'B', jp: 'ええ、今夜 台風が 来るそうですよ。___2___ も 強く 降って きました。', id: 'Ya, katanya malam ini topan akan datang lho. Hujan juga mulai turun deras.' },
      { speaker: 'A', jp: '明日の 電車は 止まるでしょうか。', id: 'Apakah kereta besok akan berhenti ya?' },
      { speaker: 'B', jp: '分かりませんが、朝の ニュースを 見た ほうが いいですね。', id: 'Tidak tahu, tapi sebaiknya menonton berita pagi ya.' },
      { speaker: 'A', jp: 'そうですね。今夜は 危ないですから、外へ ___3___ ほうが いいです。', id: 'Benar juga. Karena malam ini berbahaya, sebaiknya tidak keluar rumah.' },
      { speaker: 'B', jp: 'ええ、窓も しっかり 閉めて、家で ゆっくり 休みましょう。', id: 'Ya, ayo tutup jendela rapat-rapat juga dan beristirahat dengan tenang di rumah.' }
    ],
    answers: ['風', '雨', '出ない'],
    distractors: ['太陽', '出る'],
    exp: '(1) 風が強くなりました = angin menjadi kencang. (2) 雨が降る = turun hujan. (3) Saran negatif memakai bentuk ～ない + ほうがいい (出ないほうがいい).',
    level: 'hard',
  },
  {
    title: 'Matahari Terbit dan Terbenam',
    lines: [
      { speaker: 'A', jp: '海辺の ホテルに 泊まった 時は、朝 早く 起きましたか。', id: 'Waktu menginap di hotel tepi laut, apakah bangun pagi-pagi?' },
      { speaker: 'B', jp: 'はい、五時に 起きて、海から 昇る ___1___ を 見ました。', id: 'Ya, bangun jam 5, lalu melihat matahari yang terbit dari laut.' },
      { speaker: 'A', jp: 'わあ、素敵ですね！ 夕方も きれいでしたか。', id: 'Wah, indah sekali! Apakah sore harinya juga indah?' },
      { speaker: 'B', jp: 'ええ、夕方に ___2___ が 赤く なって、本当に きれいでしたよ。', id: 'Ya, saat sore langit menjadi merah, benar-benar indah lho.' },
      { speaker: 'A', jp: '写真も 撮りましたか。今度 私にも ___3___ ください。', id: 'Apakah mengambil foto juga? Lain kali tolong perlihatkan kepada saya juga.' },
      { speaker: 'B', jp: 'もちろんです！ 明日 学校へ 持って 行きますから、楽しみに して いて ください。', id: 'Tentu saja! Besok akan saya bawa ke sekolah, jadi nantikan ya.' }
    ],
    answers: ['太陽', '空', '見せて'],
    distractors: ['月', '聞いて'],
    exp: '(1) 太陽 (たいよう) = matahari (昇る = terbit). (2) 空が赤くなる = langit menjadi merah. (3) 見せてください = tolong perlihatkan.',
    level: 'medium',
  },
  {
    title: 'Melihat Bulan Purnama di Malam Hari',
    lines: [
      { speaker: 'A', jp: '今夜は 雲が なくて、とても いい 天気ですね。', id: 'Malam ini tidak ada awan, cuaca sangat bagus ya.' },
      { speaker: 'B', jp: 'あ、本当ですね！ 見て ください、___1___ が 丸くて 明るいですよ。', id: 'Ah, benar juga! Coba lihat, bulannya bulat dan terang lho.' },
      { speaker: 'A', jp: 'わあ、今日は 満月ですね。庭へ 出て 見ましょうか。', id: 'Wah, hari ini bulan purnama ya. Ayo keluar ke halaman untuk melihatnya?' },
      { speaker: 'B', jp: 'いいですね。日本の 秋は 月を 見ながら お菓子を ___2___ 習慣が ありますよ。', id: 'Bagus sekali. Di musim gugur Jepang ada kebiasaan makan kue sambil melihat bulan lho.' },
      { speaker: 'A', jp: 'お月見ですね！ じゃあ、熱い ___3___ も 持って 行きましょう。', id: 'Otsukimi ya! Kalau begitu ayo bawa teh hijau panas juga.' },
      { speaker: 'B', jp: 'いいですね。ゆっくり 月を 見ながら 話しましょう。', id: 'Bagus sekali. Ayo mengobrol santai sambil melihat bulan.' }
    ],
    answers: ['月', '食べる', 'お茶'],
    distractors: ['山', '書く'],
    exp: '(1) 月 (つき) = bulan (bulat & terang di malam hari). (2) お菓子を食べる = makan camilan/kue. (3) 熱いお茶 = teh hijau panas.',
    level: 'hard',
  },
  {
    title: 'Ikan dan Burung di Kolam Taman',
    lines: [
      { speaker: 'A', jp: 'この 公園には 大きい ___1___ が ありますね。', id: 'Di taman ini ada kolam yang besar ya.' },
      { speaker: 'B', jp: 'はい、中に 赤くて きれいな ___2___ が たくさん 泳いで いますよ。', id: 'Ya, di dalamnya banyak ikan merah yang cantik sedang berenang lho.' },
      { speaker: 'A', jp: '本当だ！ 鯉ですね。あ、水辺に 白い 鳥も 三羽 いますよ。', id: 'Benar juga! Ikan koi ya. Ah, di tepi air ada tiga ekor burung putih juga lho.' },
      { speaker: 'B', jp: 'この 池の 周りは 静かで、木も 多いですから 涼しいですね。', id: 'Di sekitar kolam ini tenang dan banyak pohon, jadi sejuk ya.' },
      { speaker: 'A', jp: 'ベンチに 座って、少し ここで ___3___ ましょう。', id: 'Ayo duduk di bangku dan istirahat sebentar di sini.' },
      { speaker: 'B', jp: 'はい、いいですね。冷たい お茶も 飲みながら 休みましょう。', id: 'Ya, bagus sekali. Ayo beristirahat sambil minum teh dingin juga.' }
    ],
    answers: ['池', '魚', '休み'],
    distractors: ['海', '犬'],
    exp: '(1) 池 (いけ) = kolam (dikonfirmasi pembicara B: この池). (2) 魚 (さかな) = ikan (berenang di kolam). (3) 休みましょう = ayo beristirahat.',
    level: 'medium',
  },
  {
    title: 'Menanam Bunga di Halaman Rumah',
    lines: [
      { speaker: 'A', jp: 'お母さん、庭で 何を して いますか。', id: 'Ibu, sedang melakukan apa di halaman?' },
      { speaker: 'B', jp: '昨日 買った 赤い ___1___ に 水を あげて いるんですよ。', id: 'Sedang menyiram air ke bunga merah yang dibeli kemarin.' },
      { speaker: 'A', jp: 'わあ、とても きれいですね。いつごろ たくさん ___2___ ますか。', id: 'Wah, sangat indah ya. Kira-kira kapan akan mekar banyak?' },
      { speaker: 'B', jp: '毎日 太陽の 光が 当たれば、来週には 咲くと 思いますよ。', id: 'Kalau setiap hari terkena sinar matahari, menurut saya minggu depan akan mekar lho.' },
      { speaker: 'A', jp: '楽しみですね！ 明日からは 私も 水やりを ___3___ ます。', id: 'Tidak sabar ya! Mulai besok saya juga akan membantu menyiram.' },
      { speaker: 'B', jp: 'ありがとう！ 毎日 一緒に せわを すれば、きっと 元気に 育ちますよ。', id: 'Terima kasih! Kalau setiap hari merawatnya bersama, pasti akan tumbuh dengan sehat lho.' }
    ],
    answers: ['花', '咲き', '手伝い'],
    distractors: ['木', '泳ぎ'],
    exp: '(1) 花 (はな) = bunga. (2) 花が咲きます = bunga mekar. (3) 手伝います = membantu.',
    level: 'medium',
  },
  {
    title: 'Jalan-jalan di Hutan',
    lines: [
      { speaker: 'A', jp: '週末に 友達と 山の ___1___ へ ハイキングに 行きました。', id: 'Akhir pekan saya pergi mendaki ke hutan di gunung bersama teman.' },
      { speaker: 'B', jp: 'いいですね！ 緑が たくさん あって、空気が ___2___ でしょう？', id: 'Bagus ya! Banyak tanaman hijau, pasti udaranya bersih/segar kan?' },
      { speaker: 'A', jp: 'はい、高い 木が いっぱい ありました。小さい 動物も 見ましたよ。', id: 'Ya, banyak sekali pohon tinggi. Kami juga melihat hewan kecil lho.' },
      { speaker: 'B', jp: 'どんな 動物を 見ましたか。', id: 'Melihat hewan seperti apa?' },
      { speaker: 'A', jp: 'かわいい リスが 木の 上を 走って いました。とても ___3___ でした。', id: 'Tupai lucu sedang berlari di atas pohon. Sangat menyenangkan.' },
      { speaker: 'B', jp: 'それは よかったですね！ 今度は 私も 一緒に 連れて 行って ください。', id: 'Syukurlah! Lain kali tolong ajak saya pergi bersama juga ya.' }
    ],
    answers: ['森', 'きれいだった', '楽しかった'],
    distractors: ['駅', '寒かった'],
    exp: '(1) 森 (もり) = hutan. (2) Lampau Kata Sifat な: きれいだった (bersih/indah). (3) Lampau Kata Sifat い: 楽しかったです (menyenangkan).',
    level: 'hard',
  },
  {
    title: 'Cuaca Cerah Setelah Hujan',
    lines: [
      { speaker: 'A', jp: 'あ、さっきまで 降っていた 雨が やみましたね！', id: 'Ah, hujan yang turun sampai tadi sudah berhenti ya!' },
      { speaker: 'B', jp: '本当ですね。雲が なくなって、___1___ て きましたよ。', id: 'Benar juga. Awan menghilang dan mulai cerah lho.' },
      { speaker: 'A', jp: '見て！ 東の ___2___ に 大きな 虹が 出て いますよ！', id: 'Lihat! Di langit timur muncul pelangi besar lho!' },
      { speaker: 'B', jp: 'わあ、色が はっきり 見えますね！ とても 珍しいです。', id: 'Wah, warnanya terlihat jelas ya! Sangat langka.' },
      { speaker: 'A', jp: 'すぐに 消えるかも しれませんから、早く 写真を ___3___。', id: 'Karena mungkin segera menghilang, ayo cepat ambil foto.' },
      { speaker: 'B', jp: 'はい！ きれいに 撮れたら、家族にも 送って 見せますね。', id: 'Baik! Kalau terfoto dengan bagus, saya akan kirim dan perlihatkan ke keluarga juga ya.' }
    ],
    answers: ['晴れ', '空', '撮りましょう'],
    distractors: ['曇り', '川'],
    exp: '(1) 晴れてきました = mulai menjadi cerah. (2) 東の空 = langit timur. (3) 写真を撮りましょう = ayo mengambil foto.',
    level: 'medium',
  },
  {
    title: 'Pergi ke Kebun Binatang',
    lines: [
      { speaker: 'A', jp: '昨日の 日曜日は 家族で ___1___ へ 行きました。', id: 'Hari Minggu kemarin saya pergi ke kebun binatang bersama keluarga.' },
      { speaker: 'B', jp: '楽しそうですね！ どんな 動物が 一番 人気でしたか。', id: 'Kelihatannya seru ya! Hewan apa yang paling populer?' },
      { speaker: 'A', jp: 'パンダと 象です。弟は 大きい 象を 見て とても ___2___ いました。', id: 'Panda dan gajah. Adik laki-laki sangat senang melihat gajah besar.' },
      { speaker: 'B', jp: '子供たちに 大人気ですよね。混んで いましたか。', id: 'Sangat populer bagi anak-anak ya. Apakah ramai?' },
      { speaker: 'A', jp: 'ええ、天気が よかったので、人が たくさん ___3___。', id: 'Ya, karena cuacanya bagus, ada banyak sekali orang.' },
      { speaker: 'B', jp: 'そうでしたか。私も 来週の 日曜日に 行って みたいです。', id: 'Begitu ya. Saya juga ingin mencoba pergi hari Minggu minggu depan.' }
    ],
    answers: ['動物園', '喜んで', 'いました'],
    distractors: ['図書館', 'ありました'],
    exp: '(1) 動物園 (どうぶつえん) = kebun binatang. (2) 喜んでいました = sedang merasa senang/gembira. (3) Keberadaan orang (人) memakai いました.',
    level: 'hard',
  },
  {
    title: 'Kucing Tetangga yang Lucu',
    lines: [
      { speaker: 'A', jp: 'あ、隣の 家の 庭に かわいい 茶色い ___1___ が いますよ。', id: 'Ah, di halaman rumah sebelah ada kucing cokelat yang lucu lho.' },
      { speaker: 'B', jp: 'ああ、あの 子は いつも あそこで 日向ぼっこを して いるんです。', id: 'Oh, dia selalu berjemur di sana.' },
      { speaker: 'A', jp: 'とても 人懐っこいですね。触っても ___2___ ですか。', id: 'Sangat ramah ya. Bolehkah disentuh?' },
      { speaker: 'B', jp: 'ええ、おとなしいですから 大丈夫ですよ。頭を なでると 喜びます。', id: 'Ya, karena jinak tidak apa-apa kok. Kalau kepalanya dielus dia senang.' },
      { speaker: 'A', jp: 'わあ、毛が ふわふわして 暖かいですね！ 私も 猫を ___3___ たいです。', id: 'Wah, bulunya lembut dan hangat ya! Saya juga ingin memelihara kucing.' },
      { speaker: 'B', jp: '猫が いると 毎日 楽しいですよ。また いつでも 会いに 来て くださいね。', id: 'Kalau ada kucing, setiap hari menyenangkan lho. Kapan pun silakan datang bertemu lagi ya.' }
    ],
    answers: ['猫', '大丈夫', '飼い'],
    distractors: ['鳥', '泳ぎ'],
    exp: '(1) 猫 (ねこ) = kucing (dikonfirmasi kalimat terakhir). (2) 触っても大丈夫ですか = apakah tidak apa-apa disentuh? (3) 飼いたいです = ingin memelihara hewan.',
    level: 'medium',
  }
];
