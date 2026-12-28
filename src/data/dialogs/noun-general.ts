import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_GENERAL: QuizDialogRaw[] = [
  {
    title: 'Belajar Bahasa Jepang',
    lines: [
      { speaker: 'A', jp: '最近、___1___ の 勉強は どうですか。楽しく 続けて いますか。', id: 'Akhir-akhir ini bagaimana belajar bahasa Jepangnya? Apakah terus berjalan dengan senang?' },
      { speaker: 'B', jp: 'はい！ 漢字は 少し 難しいですが、とても ___2___ です。', id: 'Ya! Kanji sedikit sulit, tetapi sangat menarik.' },
      { speaker: 'A', jp: '会話は もう 慣れましたか。', id: 'Apakah sudah terbiasa dengan percakapan?' },
      { speaker: 'B', jp: 'まだまだです。話す 時、緊張して しまいます。', id: 'Masih belum. Saat berbicara, saya jadi gugup.' },
      { speaker: 'A', jp: '大丈夫ですよ。毎日 少しずつ ___3___ すれば、きっと 上手に なりますよ。', id: 'Tidak apa-apa kok. Kalau latihan sedikit demi sedikit setiap hari, pasti akan menjadi pandai lho.' },
      { speaker: 'B', jp: 'ありがとうございます。明日からも がんばります！', id: 'Terima kasih banyak. Mulai besok juga saya akan berusaha!' }
    ],
    answers: ['日本語', '面白い', '練習'],
    distractors: ['英語', '宿題'],
    exp: '(1) 日本語 (にほんご) = bahasa Jepang (sesuai 漢字). (2) 面白い (おもしろい) = menarik. (3) 練習する = berlatih.',
    level: 'easy',
  },
  {
    title: 'PR & Persiapan Ujian',
    lines: [
      { speaker: 'A', jp: '山田さん、もう 今日の ___1___ を しましたか。', id: 'Yamada-san, apakah sudah mengerjakan PR hari ini?' },
      { speaker: 'B', jp: 'いいえ、さっき 帰った ばかりなので、まだ して ___2___。', id: 'Belum, karena baru saja pulang tadi, saya belum mengerjakannya.' },
      { speaker: 'A', jp: '文法の 問題が 少し 難しかったですよ。', id: 'Soal tata bahasanya agak sulit lho.' },
      { speaker: 'B', jp: '本当ですか。それは 困りましたね。', id: 'Benarkah? Wah repot ya.' },
      { speaker: 'A', jp: '明日 漢字の ___3___ も ありますから、今から 図書館で 一緒に 勉強しましょう。', id: 'Karena besok ada ujian kanji juga, ayo mulai sekarang belajar bersama di perpustakaan.' },
      { speaker: 'B', jp: 'はい、ぜひ お願いします！ 助かります。', id: 'Ya, tolong sekali! Sangat membantu.' }
    ],
    answers: ['宿題', 'いません', 'テスト'],
    distractors: ['います', 'パーティー'],
    exp: '(1) 宿題 (しゅくだい) = PR. (2) まだ ～ていません = belum selesai. (3) テスト = ujian.',
    level: 'hard',
  },
  {
    title: 'Berbincang Tentang Hobi',
    lines: [
      { speaker: 'A', jp: '休みの 日は よく 何を しますか。田中さんの ___1___ は 何ですか。', id: 'Hari libur sering melakukan apa? Hobi Tanaka-san apa?' },
      { speaker: 'B', jp: '私の 趣味は ___2___ を 聞く ことです。日本の 古い 歌が 大好きです。', id: 'Hobi saya mendengarkan musik. Saya sangat suka lagu lama Jepang.' },
      { speaker: 'A', jp: 'いいですね！ 楽器を 弾く ことも できますか。', id: 'Bagus ya! Apakah bisa bermain alat musik juga?' },
      { speaker: 'B', jp: 'はい、ギターを 少し 弾けます。', id: 'Ya, bisa bermain gitar sedikit.' },
      { speaker: 'A', jp: 'すごいですね。スポーツ ___3___ しますか。', id: 'Hebat ya. Apakah berolahraga juga?' },
      { speaker: 'B', jp: 'はい、週末に 友達と テニスを しますよ。', id: 'Ya, akhir pekan saya bermain tenis bersama teman lho.' }
    ],
    answers: ['趣味', '音楽', 'も'],
    distractors: ['仕事', 'に'],
    exp: '(1) 趣味 (しゅみ) = hobi. (2) 音楽を聞く = mendengarkan musik. (3) スポーツもしますか = apakah berolahraga juga?',
    level: 'easy',
  },
  {
    title: 'Bertanya Arti Kata kepada Guru',
    lines: [
      { speaker: 'A', jp: '先生、すみません。ちょっといいですか。___1___ が あります。', id: 'Guru, permisi. Boleh sebentar? Saya ada pertanyaan.' },
      { speaker: 'B', jp: 'はい、何ですか。どこが 分かりませんか。', id: 'Ya, ada apa? Bagian mana yang tidak dimengerti?' },
      { speaker: 'A', jp: 'この 新聞の 記事に ある 言葉の ___2___ が 分かりません。', id: 'Saya tidak mengerti arti kata yang ada di artikel koran ini.' },
      { speaker: 'B', jp: 'ああ、これは 少し 難しい 言葉ですね。まず 辞書で 調べて ___3___。', id: 'Oh, ini kata yang agak sulit ya. Pertama tolong cari di kamus ya.' },
      { speaker: 'A', jp: 'はい、分かりました。調べてから、また 聞きます。', id: 'Baik, mengerti. Setelah mencari, saya tanya lagi.' },
      { speaker: 'B', jp: 'ええ、いつでも 質問して くださいね。', id: 'Ya, silakan bertanya kapan saja ya.' }
    ],
    answers: ['質問', '意味', 'ください'],
    distractors: ['答え', 'いません'],
    exp: '(1) 質問 (しつもん) = pertanyaan. (2) 意味 (いみ) = arti/makna. (3) 調べてください = tolong periksa/cari.',
    level: 'hard',
  },
  {
    title: 'Masuk Angin & Libur Sekolah',
    lines: [
      { speaker: 'A', jp: 'おはようございます。昨日、どうして 学校を ___1___ ましたか。', id: 'Selamat pagi. Kemarin kenapa absen/libur sekolah?' },
      { speaker: 'B', jp: 'おはようございます。一昨日から ___2___ を ひいて、熱が あったんです。', id: 'Selamat pagi. Sejak kemarin lusa saya kena masuk angin dan demam.' },
      { speaker: 'A', jp: 'それは 大変でしたね。病院へ 行きましたか。', id: 'Itu berat sekali ya. Apakah pergi ke rumah sakit?' },
      { speaker: 'B', jp: 'はい、薬を 飲んで 一日中 寝ました。', id: 'Ya, saya minum obat dan tidur seharian.' },
      { speaker: 'A', jp: '今は もう ___3___ ですか。無理を しないで くださいね。お大事に。', id: 'Sekarang apakah sudah tidak apa-apa? Jangan memaksakan diri ya. Semoga lekas sembuh.' },
      { speaker: 'B', jp: 'ありがとうございます。おかげさまで、もう 元気に なりました。', id: 'Terima kasih banyak. Berkat doanya, sekarang saya sudah sehat kembali.' }
    ],
    answers: ['休み', '風邪', '大丈夫'],
    distractors: ['働き', '病気'],
    exp: '(1) 学校を休みました = libur/absen sekolah. (2) 風邪をひく = kena masuk angin/flu. (3) 大丈夫 (だいじょうぶ) = tidak apa-apa.',
    level: 'easy',
  },
  {
    title: 'Menghafal Kanji Baru',
    lines: [
      { speaker: 'A', jp: '昨日 習った 新しい ___1___ は もう 覚えましたか。', id: 'Apakah kamu sudah menghafal kanji baru yang dipelajari kemarin?' },
      { speaker: 'B', jp: '読み方は だいたい 分かりましたが、___2___ のが まだ 難しいです。', id: 'Cara bacanya kira-kira sudah paham, tapi menulisnya masih sulit.' },
      { speaker: 'A', jp: '分かります！ 私も 何回も ノートに 書いて 練習して います。', id: 'Saya paham! Saya juga berlatih dengan menulis berkali-kali di buku catatan.' },
      { speaker: 'B', jp: '一日 何個ぐらい 覚えて いますか。', id: 'Satu hari menghafal kira-kira berapa buah?' },
      { speaker: 'A', jp: '五個ずつです。寝る まえに もう一度 見ると、よく ___3___ られますよ。', id: 'Lima buah per hari. Kalau dilihat sekali lagi sebelum tidur, mudah diingat lho.' },
      { speaker: 'B', jp: 'いい 方法ですね。私も 今晩から やって みます。', id: 'Cara yang bagus ya. Saya juga akan mencobanya mulai malam ini.' }
    ],
    answers: ['漢字', '書く', '覚え'],
    distractors: ['英語', '聞く'],
    exp: '(1) 漢字 (かんじ) = huruf kanji (sesuai 読み方). (2) 書くのが難しい = menulisnya sulit. (3) 覚えられます = bisa diingat/dihafalkan.',
    level: 'medium',
  },
  {
    title: 'Pesta Ulang Tahun Teman',
    lines: [
      { speaker: 'A', jp: '今度の 土曜日に、リナさんの 誕生日の ___1___ を しますよ。', id: 'Hari Sabtu depan kita akan mengadakan pesta ulang tahun Rina-san lho.' },
      { speaker: 'B', jp: 'わあ、いいですね！ 何時から どこで しますか。', id: 'Wah, bagus sekali! Mulai jam berapa dan di mana?' },
      { speaker: 'A', jp: '午後 六時から 駅の 近くの レストランです。ぜひ 来て ___2___。', id: 'Mulai jam 6 sore di restoran dekat stasiun. Tolong datang ya.' },
      { speaker: 'B', jp: 'はい、行きます！ プレゼントは 何か 準備しますか。', id: 'Ya, saya datang! Apakah menyiapkan hadiah sesuatu?' },
      { speaker: 'A', jp: 'みんなで きれいな 花と ケーキを ___3___ つもりです。', id: 'Kami semua berencana membelikan bunga indah dan kue.' },
      { speaker: 'B', jp: 'いいですね！ リナさん、きっと 喜びますよ。', id: 'Bagus sekali! Rina-san pasti akan senang lho.' }
    ],
    answers: ['パーティー', 'ください', '買う'],
    distractors: ['テスト', '売る'],
    exp: '(1) 誕生日のパーティー = pesta ulang tahun. (2) 来てください = tolong datang. (3) 買うつもりです = berencana membeli.',
    level: 'hard',
  },
  {
    title: 'Menelepon Teman di Malam Hari',
    lines: [
      { speaker: 'A', jp: 'もしもし、山田さんですか。今 ちょっと お___1___ しても いいですか。', id: 'Halo, apakah ini Yamada-san? Bolehkah saya berbicara sebentar sekarang?' },
      { speaker: 'B', jp: 'はい、大丈夫ですよ。どうしましたか。', id: 'Ya, tidak apa-apa kok. Ada apa?' },
      { speaker: 'A', jp: '明日の ___2___ の 開始時間を 忘れて しまったんです。', id: 'Saya lupa jam mulai pelajaran besok.' },
      { speaker: 'B', jp: '明日は いつもより 早くて、午前 九時から ですよ。', id: 'Besok lebih pagi dari biasanya, mulai jam 9 pagi lho.' },
      { speaker: 'A', jp: '本当ですか！ ___3___ して よかったです。ありがとう！', id: 'Benarkah! Untung saya menelepon. Terima kasih!' },
      { speaker: 'B', jp: 'どういたしまして。では、明日 九時に 学校で 会いましょう。', id: 'Sama-sama. Kalau begitu, sampai bertemu besok jam sembilan di sekolah.' }
    ],
    answers: ['話', '授業', '電話'],
    distractors: ['歌', '散歩'],
    exp: '(1) お話してもいいですか = bolehkah saya berbicara? (2) 授業 (じゅぎょう) = pelajaran/kelas. (3) 電話してよかったです = untung menelepon.',
    level: 'easy',
  },
  {
    title: 'Menonton Film & Membaca Buku',
    lines: [
      { speaker: 'A', jp: '先週 見た 日本の ___1___ は どうでしたか。', id: 'Bagaimana film Jepang yang ditonton minggu lalu?' },
      { speaker: 'B', jp: 'とても 感動しました！ 最後は 少し 泣いて しまいましたよ。', id: 'Sangat menyentuh! Bagian akhirnya saya sampai sedikit menangis lho.' },
      { speaker: 'A', jp: 'そんなに よかったんですか。日本語は 全部 ___2___ ましたか。', id: 'Sebagus itu ya? Apakah bahasa Jepangnya dimengerti semua?' },
      { speaker: 'B', jp: '全部じゃ ありませんが、字幕が あったので よく 分かりました。', id: 'Tidak semua, tapi karena ada teks terjemahan jadi paham dengan baik.' },
      { speaker: 'A', jp: 'いいですね。映画を 見るのは 日本語の ___3___ にも なりますね。', id: 'Bagus ya. Menonton film juga menjadi belajar bahasa Jepang ya.' },
      { speaker: 'B', jp: 'はい、とても 楽しいですよ。今度 一緒に 見ませんか。', id: 'Ya, sangat menyenangkan lho. Lain kali maukah menonton bersama?' }
    ],
    answers: ['映画', '分かり', '勉強'],
    distractors: ['新聞', '仕事'],
    exp: '(1) 映画 (えいが) = film (dikonfirmasi kalimat ke-5). (2) 分かりましたか = apakah mengerti? (3) 勉強になります = bermanfaat sebagai pembelajaran.',
    level: 'medium',
  },
  {
    title: 'Bekerja Paruh Waktu di Minimarket',
    lines: [
      { speaker: 'A', jp: 'サントスさんは 最近 とても 忙しそうですね。', id: 'Santos-san akhir-akhir ini kelihatannya sangat sibuk ya.' },
      { speaker: 'B', jp: 'はい、先月から 駅の 前の コンビニで ___1___ を 始めたんです。', id: 'Ya, sejak bulan lalu saya mulai kerja paruh waktu di minimarket depan stasiun.' },
      { speaker: 'A', jp: 'へえ、週に 何回 働いて いますか。', id: 'Wah, seminggu bekerja berapa kali?' },
      { speaker: 'B', jp: '週に 三回、学校の 授業が ___2___ あとで 働きます。', id: 'Seminggu tiga kali, bekerja setelah pelajaran sekolah selesai.' },
      { speaker: 'A', jp: '日本語の 練習にも なって いいですね。でも、___3___ も 大切にして ください。', id: 'Bagus ya karena jadi latihan bahasa Jepang juga. Tapi tolong jaga kesehatan/tubuh juga.' },
      { speaker: 'B', jp: 'ありがとうございます。よく 寝て、気をつけますね。', id: 'Terima kasih. Saya akan tidur yang cukup dan berhati-hati ya.' }
    ],
    answers: ['アルバイト', '終わった', '体'],
    distractors: ['旅行', '始まった'],
    exp: '(1) アルバイト = kerja paruh waktu. (2) 終わったあとで = setelah selesai. (3) 体 (からだ) = tubuh/kesehatan.',
    level: 'hard',
  },
  {
    title: 'Memeriksa Jawaban Latihan Soal',
    lines: [
      { speaker: 'A', jp: 'この 練習問題の 三番、もう 解きましたか。', id: 'Latihan soal nomor tiga ini, apakah sudah dikerjakan?' },
      { speaker: 'B', jp: 'はい、やりましたよ。でも、自分の ___1___ が 合って いるか 分かりません。', id: 'Ya, sudah dikerjakan lho. Tapi tidak tahu apakah jawaban saya benar.' },
      { speaker: 'A', jp: '後ろの ページに ___2___ 答えが 書いて ありますよ。一緒に 見ましょう。', id: 'Di halaman belakang tertulis jawaban yang benar lho. Ayo lihat bersama.' },
      { speaker: 'B', jp: 'あ、よかった！ 三番も 四番も 合って いました！', id: 'Ah, syukurlah! Nomor tiga maupun nomor empat benar!' },
      { speaker: 'A', jp: 'すごいですね！ この 調子なら 来月の 試験も ___3___ ですね。', id: 'Hebat ya! Kalau seperti ini ujian bulan depan juga tidak masalah ya.' },
      { speaker: 'B', jp: 'そうだと いいんですが。これからも 毎日 復習します。', id: 'Semoga saja begitu ya. Mulai sekarang juga saya akan mengulang pelajaran setiap hari.' }
    ],
    answers: ['答え', '正しい', '大丈夫'],
    distractors: ['質問', '悪い'],
    exp: '(1) 答え (こたえ) = jawaban. (2) 正しい答え = jawaban yang benar. (3) 大丈夫 (だいじょうぶ) = tidak masalah/aman.',
    level: 'medium',
  },
  {
    title: 'Rencana Berwisata Bersama Teman',
    lines: [
      { speaker: 'A', jp: '冬休みに 友達と 京都へ ___1___ に 行く つもりです。', id: 'Libur musim dingin saya berencana pergi berwisata ke Kyoto bersama teman.' },
      { speaker: 'B', jp: 'いいですね！ 京都には 古い お寺や 神社が たくさん ありますよ。', id: 'Bagus sekali! Di Kyoto ada banyak kuil Buddha dan kuil Shinto tua lho.' },
      { speaker: 'A', jp: '何日ぐらい 泊まるのが いいと ___2___ か。', id: 'Menurutmu menginap sekitar berapa hari yang bagus?' },
      { speaker: 'B', jp: '三日ぐらい あれば、有名な 場所を ゆっくり 見られますよ。', id: 'Kalau ada sekitar tiga hari, bisa melihat tempat terkenal dengan santai lho.' },
      { speaker: 'A', jp: '分かりました。帰ったら、美味しい ___3___ を 買って きますね。', id: 'Baik. Nanti setelah pulang, saya belikan oleh-oleh yang enak ya.' },
      { speaker: 'B', jp: 'わあ、ありがとう！ 気をつけて 行って きて くださいね。', id: 'Wah, terima kasih! Hati-hati di jalan ya.' }
    ],
    answers: ['旅行', '思います', 'お土産'],
    distractors: ['仕事', '言います'],
    exp: '(1) 旅行に行く = pergi berwisata. (2) ～と思いますか = menurutmu bagaimana? (3) お土産 (おみやげ) = oleh-oleh.',
    level: 'hard',
  },
  {
    title: 'Suka Menyanyi di Karaoke',
    lines: [
      { speaker: 'A', jp: 'テストが 終わりましたね！ 今日、みんなで カラオケへ ___1___ か。', id: 'Ujian sudah selesai ya! Hari ini maukah kita pergi ke karaoke bersama?' },
      { speaker: 'B', jp: 'いいですね！ 私は ___2___ を 歌うのが 大好きです。', id: 'Bagus sekali! Saya sangat suka menyanyikan lagu.' },
      { speaker: 'A', jp: 'どんな 曲を よく 歌いますか。', id: 'Lagu seperti apa yang sering kamu nyanyikan?' },
      { speaker: 'B', jp: '日本の アニメの 歌を よく 歌います。山田さんは？', id: 'Saya sering menyanyikan lagu anime Jepang. Yamada-san?' },
      { speaker: 'A', jp: '私は あまり ___3___ じゃ ありませんが、聞くのが 好きですから 楽しみです！', id: 'Saya tidak begitu pandai, tapi karena suka mendengarkan jadi tidak sabar!' },
      { speaker: 'B', jp: '大丈夫ですよ！ 一緒に 楽しく 歌いましょう。', id: 'Tidak apa-apa kok! Ayo bernyanyi bersama dengan senang.' }
    ],
    answers: ['行きません', '歌', '上手'],
    distractors: ['行きました', '本'],
    exp: '(1) Ajakan sopan memakai ～ませんか (行きませんか). (2) 歌を歌う = menyanyikan lagu. (3) 上手じゃありません = tidak pandai.',
    level: 'easy',
  },
  {
    title: 'Membaca Berita di Koran & Internet',
    lines: [
      { speaker: 'A', jp: '田中さんは 毎朝 ___1___ を 読みますか。', id: 'Apakah Tanaka-san membaca koran setiap pagi?' },
      { speaker: 'B', jp: 'いいえ、紙の 新聞は 買いませんが、スマートフォンで ニュースを ___2___。', id: 'Tidak, saya tidak membeli koran kertas, tapi melihat berita di smartphone.' },
      { speaker: 'A', jp: '電車の中で 読めるので 便利ですね。', id: 'Praktis ya karena bisa dibaca di dalam kereta.' },
      { speaker: 'B', jp: 'ええ。でも、日本の 新聞には まだ 知らない ___3___ が 多いです。', id: 'Ya. Tapi di koran Jepang masih banyak kata/kosakata yang belum saya tahu.' },
      { speaker: 'A', jp: 'やさしい 日本語の ニュースサイトも ありますから、おすすめですよ。', id: 'Ada juga situs berita bahasa Jepang yang mudah, sangat direkomendasikan lho.' },
      { speaker: 'B', jp: '本当ですか。ぜひ 教えて ください。今日 見て みます！', id: 'Benarkah? Tolong beri tahu saya ya. Hari ini akan saya coba lihat!' }
    ],
    answers: ['新聞', '見ます', '言葉'],
    distractors: ['手紙', '食べます'],
    exp: '(1) 新聞 (しんぶん) = koran (dikonfirmasi pembicara B). (2) ニュースを見ます = melihat berita. (3) 言葉 (ことば) = kata/kosakata.',
    level: 'medium',
  },
  {
    title: 'Bersih-bersih dan Mencuci Baju',
    lines: [
      { speaker: 'A', jp: '日曜日の 午前中は いつも 何を して いますか。', id: 'Minggu pagi biasanya sedang melakukan apa?' },
      { speaker: 'B', jp: 'まず 部屋の ___1___ を して、それから 服を 洗濯します。', id: 'Pertama membersihkan kamar, lalu mencuci baju.' },
      { speaker: 'A', jp: 'きれい好きですね！ 天気が いい 日は ___2___ が すぐ 乾きますね。', id: 'Suka kebersihan ya! Hari yang cuacanya bagus cucian cepat kering ya.' },
      { speaker: 'B', jp: 'はい、とても 気持ちがいいです。午後は 図書館へ 行って 本を 読みます。', id: 'Ya, rasanya sangat segar. Siangnya saya pergi ke perpustakaan dan membaca buku.' },
      { speaker: 'A', jp: '充実した 休みの 日ですね。私も 今日 部屋を ___3___ に します。', id: 'Hari libur yang produktif ya. Hari ini saya juga akan membuat kamar menjadi bersih.' },
      { speaker: 'B', jp: 'いいと 思いますよ。部屋が きれいだと 気持ちがいいですからね。', id: 'Menurut saya bagus lho. Karena kalau kamar bersih, rasanya nyaman ya.' }
    ],
    answers: ['掃除', '洗濯物', 'きれい'],
    distractors: ['料理', '静か'],
    exp: '(1) 部屋の掃除 = bersih-bersih kamar. (2) 洗濯物 (せんたくもの) = cucian (sesuai 乾きます = kering). (3) きれいにします = membuat menjadi bersih.',
    level: 'medium',
  }
];
