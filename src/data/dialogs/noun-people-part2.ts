import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_PEOPLE_PART2: QuizDialogRaw[] = [
  {
    title: 'Bertemu Pacar Teman di Kafe',
    lines: [
      { speaker: 'A', jp: 'さっき 喫茶店で 話していた 男の 人は だれですか。', id: 'Laki-laki yang tadi berbicara denganmu di kafe itu siapa?' },
      { speaker: 'B', jp: 'ああ、私の ___1___ です。名前は けんじさんです。', id: 'Oh, itu pacar laki-laki saya. Namanya Kenji.' },
      { speaker: 'A', jp: 'そうなんですね！ けんじさんも 学生ですか。', id: 'Begitu ya! Apakah Kenji juga mahasiswa?' },
      { speaker: 'B', jp: 'いいえ、去年 大学を 出て、今は ___2___ です。', id: 'Tidak, tahun lalu dia lulus universitas dan sekarang karyawan perusahaan.' },
      { speaker: 'A', jp: '休みの 日は よく 二人で 出かけますか。', id: 'Apakah di hari libur kalian sering pergi berdua?' },
      { speaker: 'B', jp: 'はい、映画が 好き ___3___、よく 映画館へ 行きます。', id: 'Ya, karena suka film, kami sering pergi ke bioskop.' }
    ],
    answers: ['彼', '会社員', 'ですから'],
    distractors: ['彼女', '生徒', 'でも'],
    exp: '(1) 彼 (かれ) = pacar laki-laki / dia (laki-laki), sesuai 男の人. (2) 会社員 (かいしゃいん) = karyawan perusahaan. (3) ですから = karena (menyatakan alasan untuk kata sifat な 好き).',
    level: 'medium',
  },
  {
    title: 'Foto Keluarga di Ruang Tamu',
    lines: [
      { speaker: 'A', jp: 'わあ、テーブルの 上に 素敵な 写真が ありますね。', id: 'Wah, di atas meja ada foto yang bagus sekali ya.' },
      { speaker: 'B', jp: '去年、旅行に 行った 時、家族 みんなで 撮りました。', id: 'Tahun lalu saat pergi berwisata, kami berfoto bersama seluruh keluarga.' },
      { speaker: 'A', jp: '真ん中に 座っている 二人は ご ___1___ ですか。', id: 'Dua orang yang duduk di tengah itu kedua orang tuamu ya?' },
      { speaker: 'B', jp: 'はい、父と 母です。そして、右に 立っているのは ___2___ です。', id: 'Ya, ayah dan ibu. Lalu, yang berdiri di kanan adalah kakak perempuan saya.' },
      { speaker: 'A', jp: 'お姉さんは 田中さん ___3___ とても 似ていますね。', id: 'Kakak perempuanmu sangat mirip denganmu ya, Tanaka.' },
      { speaker: 'B', jp: 'よく そう 言われます。二人とも 笑うのが 好きなんです。', id: 'Sering dibilang begitu. Kami berdua suka tertawa.' }
    ],
    answers: ['両親', '姉', 'に'],
    distractors: ['兄弟', '兄', 'を'],
    exp: '(1) ご両親 (ごりょうしん) = kedua orang tua (orang lain). (2) 姉 (あね) = kakak perempuan sendiri (ditanggapi お姉さん). (3) Pola Aに似ている = mirip dengan A, memakai partikel に.',
    level: 'easy',
  },
  {
    title: 'Mencari Barang Hilang di Pos Polisi',
    lines: [
      { speaker: 'A', jp: 'どうしたんですか。とても 困った 顔を していますね。', id: 'Ada apa? Wajahmu terlihat sangat kebingungan ya.' },
      { speaker: 'B', jp: 'さっき 電車の中に 黒い さいふを 忘れて しまったんです。', id: 'Tadi saya tidak sengaja meninggalkan dompet hitam di dalam kereta.' },
      { speaker: 'A', jp: 'それは 大変ですね！ すぐ 駅の 前の 交番へ 行きましょう。', id: 'Wah, gawat ya! Ayo segera pergi ke pos polisi di depan stasiun.' },
      { speaker: 'B', jp: 'あそこに いる ___1___ に 相談して みましょうか。', id: 'Bagaimana kalau kita coba berkonsultasi dengan polisi yang ada di sana?' },
      { speaker: 'A', jp: 'ええ、きっと 親切 ___2___ 調べて くれますよ。', id: 'Ya, pasti beliau akan memeriksa dengan ramah kok.' },
      { speaker: 'B', jp: 'ありがとうございます。早く ___3___ と いいんですが。', id: 'Terima kasih. Semoga cepat ketemu ya.' }
    ],
    answers: ['警察官', 'に', '見つかる'],
    distractors: ['医者', 'で', '見つける'],
    exp: '(1) 警察官 (けいさつかん) = polisi (di pos polisi 交番). (2) 親切に = dengan ramah (kata sifat な + に). (3) 見つかる = ketemu/ditemukan (kata kerja intransitif untuk barang yang hilang).',
    level: 'medium',
  },
  {
    title: 'Anak-anak Bermain di Taman',
    lines: [
      { speaker: 'A', jp: '日曜日の 公園は いつも にぎやかですね。', id: 'Taman di hari Minggu selalu ramai ya.' },
      { speaker: 'B', jp: 'ええ、小さい ___1___ たちが 楽しそうに 遊んでいますよ。', id: 'Ya, anak-anak kecil sedang bermain dengan gembira lho.' },
      { speaker: 'A', jp: 'あそこで ボールを けっている ___2___ の 子は だれですか。', id: 'Anak laki-laki yang sedang menendang bola di sana itu siapa?' },
      { speaker: 'B', jp: 'あれは となりの 家の けんたくんです。今年 小学校に 入りました。', id: 'Itu Kenta dari rumah sebelah. Tahun ini dia masuk SD.' },
      { speaker: 'A', jp: 'とても 元気ですね。お母さんも ベンチ ___3___ 見て いますよ。', id: 'Sangat aktif ya. Ibunya juga sedang melihat dari bangku lho.' },
      { speaker: 'B', jp: '天気も いいですから、外で 遊ぶのは 気持ちが いいですね。', id: 'Karena cuacanya juga bagus, bermain di luar terasa menyenangkan ya.' }
    ],
    answers: ['子供', '男', 'で'],
    distractors: ['大人', '女', 'を'],
    exp: '(1) 子供 (こども) = anak-anak. (2) 男の子 (おとこのこ) = anak laki-laki (sesuai けんたくん). (3) Tempat melakukan aktivitas melihat/duduk memakai partikel で.',
    level: 'easy',
  },
  {
    title: 'Kakak Perempuan yang Bekerja di Toko Buku',
    lines: [
      { speaker: 'A', jp: '昨日、駅の 近くの 本屋で 佐藤さんの ___1___ に 会いましたよ。', id: 'Kemarin di toko buku dekat stasiun saya bertemu kakak perempuan Sato lho.' },
      { speaker: 'B', jp: 'あ、姉は 先月から あの 店で ___2___ として 働いています。', id: 'Oh, sejak bulan lalu kakak perempuan saya bekerja sebagai pegawai toko di sana.' },
      { speaker: 'A', jp: 'そうだったんですか。本を 探して いたので、丁寧に 案内して くれました。', id: 'Begitu rupanya. Karena saya sedang mencari buku, beliau memandu saya dengan sopan.' },
      { speaker: 'B', jp: '姉は 本が 大好きですから、毎日 仕事が 楽しいそうです。', id: 'Karena kakak sangat suka buku, katanya setiap hari pekerjaannya menyenangkan.' },
      { speaker: 'A', jp: '佐藤さんも ___3___ その 本屋へ 行きますか。', id: 'Apakah Sato juga sering pergi ke toko buku itu?' },
      { speaker: 'B', jp: 'はい、学校の 帰りに ときどき 寄って、漫画を 買います。', id: 'Ya, sepulang sekolah saya kadang-kadang mampir untuk membeli komik.' }
    ],
    answers: ['お姉さん', '店員', 'よく'],
    distractors: ['姉', '医者', 'あまり'],
    exp: '(1) Menyebut kakak perempuan orang lain memakai お姉さん. (2) 店員 (てんいん) = pegawai toko. (3) よく = sering (sesuai kalimat tanya positif tentang kebiasaan).',
    level: 'hard',
  },
  {
    title: 'Bertanya tentang Saudara Kandung',
    lines: [
      { speaker: 'A', jp: 'リンさんは ___1___ が いますか。', id: 'Apakah Rin punya saudara kandung?' },
      { speaker: 'B', jp: 'はい、三歳 下の ___2___ が 一人 います。今、大学生です。', id: 'Ya, saya punya satu adik laki-laki yang lebih muda tiga tahun. Sekarang mahasiswa.' },
      { speaker: 'A', jp: 'そうですか。どんな 人ですか。', id: 'Begitu ya. Orang yang seperti apa?' },
      { speaker: 'B', jp: 'とても 背が 高くて、私 ___3___ 料理が 上手ですよ。', id: 'Dia sangat tinggi dan lebih pandai memasak daripada saya lho.' },
      { speaker: 'A', jp: '料理が 上手な 弟さんなんて、うらやましいですね。', id: 'Punya adik laki-laki yang pandai memasak, bikin iri ya.' },
      { speaker: 'B', jp: '今度、弟が 作った お菓子を 持って 来ますね。', id: 'Lain kali saya akan membawa kue buatan adik saya ya.' }
    ],
    answers: ['兄弟', '弟', 'より'],
    distractors: ['両親', '兄', 'から'],
    exp: '(1) 兄弟 (きょうだい) = saudara kandung. (2) 弟 (おとうと) = adik laki-laki (sesuai 三歳下 dan 弟さん). (3) より = daripada (menyatakan perbandingan).',
    level: 'medium',
  },
  {
    title: 'Mahasiswa Asing Baru di Asrama',
    lines: [
      { speaker: 'A', jp: '昨日、寮の となりの 部屋に 新しい ___1___ が 来ましたよ。', id: 'Kemarin mahasiswa asing baru datang ke kamar sebelah di asrama lho.' },
      { speaker: 'B', jp: 'へえ、どこの 国から 来た 人ですか。', id: 'Wah, orang yang datang dari negara mana?' },
      { speaker: 'A', jp: 'ベトナムから 来た ミンさんです。まだ 日本に 来た ばかりだそうです。', id: 'Min yang datang dari Vietnam. Katanya baru saja tiba di Jepang.' },
      { speaker: 'B', jp: 'じゃあ、まだ 近くに ___2___ が 少ないかもしれませんね。', id: 'Kalau begitu, mungkin temannya di sekitar sini masih sedikit ya.' },
      { speaker: 'A', jp: 'そうですね。週末に 寮の みんなで 歓迎パーティーを し ___3___。', id: 'Benar juga. Akhir pekan nanti ayo kita adakan pesta penyambutan bersama anak-anak asrama.' },
      { speaker: 'B', jp: 'いい アイデアですね！ 私も 料理の 準備を 手伝います。', id: 'Ide yang bagus! Saya juga akan membantu persiapan makanannya.' }
    ],
    answers: ['留学生', '友達', 'ましょう'],
    distractors: ['警察官', '家族', 'ました'],
    exp: '(1) 留学生 (りゅうがくせい) = pelajar/mahasiswa asing. (2) 友達 (ともだち) = teman. (3) しましょう = ajakan "ayo melakukan ...".',
    level: 'hard',
  },
  {
    title: 'Meminta Bantuan Pegawai Toko Sepatu',
    lines: [
      { speaker: 'A', jp: 'すみません、この 白い くつを はいて みても いいですか。', id: 'Permisi, bolehkah saya mencoba memakai sepatu putih ini?' },
      { speaker: 'B', jp: 'はい、どうぞ。サイズは いくつが よろしいですか。', id: 'Ya, silakan. Ukuran berapa yang Anda inginkan?' },
      { speaker: 'A', jp: '二十四センチを お願いします。あ、少し 小さいですね。', id: 'Tolong ukuran 24 cm. Oh, agak kekecilan ya.' },
      { speaker: 'B', jp: 'それでは、もう少し ___1___ サイズを 持って 来ますね。', id: 'Kalau begitu, saya akan membawakan ukuran yang sedikit lebih besar ya.' },
      { speaker: 'A', jp: 'ありがとうございます。ここの ___2___ さんは みんな 優しいですね。', id: 'Terima kasih. Semua pegawai toko di sini ramah ya.' },
      { speaker: 'B', jp: 'いいえ、とんでもないです。どうぞ こちら ___3___ お試し ください。', id: 'Tidak, sama sekali tidak. Silakan coba yang ini.' }
    ],
    answers: ['大きい', '店員', 'を'],
    distractors: ['古い', '先生', 'に'],
    exp: '(1) 大きい (おおきい) = besar (lawan dari 小さい). (2) 店員さん (てんいんさん) = pegawai toko. (3) Objek langsung kata kerja 試す (mencoba) memakai partikel を.',
    level: 'easy',
  },
  {
    title: 'Kunjungan ke Dokter Gigi',
    lines: [
      { speaker: 'A', jp: '山田さん、昨日 歯医者へ 行ったんですね。どうでしたか。', id: 'Yamada, kemarin pergi ke dokter gigi ya. Bagaimana hasilnya?' },
      { speaker: 'B', jp: 'はい。最初は とても こわかったですが、___1___ が 優しかったです。', id: 'Ya. Awalnya saya sangat takut, tapi dokternya ramah.' },
      { speaker: 'A', jp: 'それは よかったですね。歯は もう ___2___ ないですか。', id: 'Syukurlah kalau begitu. Apakah giginya sudah tidak sakit lagi?' },
      { speaker: 'B', jp: 'はい、薬を もらいました ___3___、今朝は もう 大丈夫です。', id: 'Ya, karena sudah diberi obat, pagi ini sudah baik-baik saja.' },
      { speaker: 'A', jp: '安心しました。甘い 物を 食べすぎないで くださいね。', id: 'Lega mendengarnya. Jangan makan makanan manis terlalu banyak ya.' },
      { speaker: 'B', jp: 'はい、気をつけます。毎日 丁寧に 歯を みがきます。', id: 'Ya, saya akan berhati-hati. Setiap hari saya akan menggosok gigi dengan teliti.' }
    ],
    answers: ['医者', '痛く', 'から'],
    distractors: ['店員', '安く', 'まで'],
    exp: '(1) 医者 (いしゃ) = dokter. (2) Bentuk negatif kata sifat い 痛い menjadi 痛くない (tidak sakit). (3) から = karena (menghubungkan alasan dan hasil).',
    level: 'hard',
  },
  {
    title: 'Bertanya kepada Guru di Koridor',
    lines: [
      { speaker: 'A', jp: 'あ、木村 ___1___、今 少し お時間が ありますか。', id: 'Oh, Kimura-sensei, apakah sekarang ada sedikit waktu?' },
      { speaker: 'B', jp: 'はい、大丈夫ですよ。どうしましたか。', id: 'Ya, tidak apa-apa. Ada apa?' },
      { speaker: 'A', jp: '今日の 漢字の 宿題について ___2___ が あるんです。', id: 'Ada pertanyaan mengenai PR kanji hari ini.' },
      { speaker: 'B', jp: 'そうですか。どの 漢字が 分かりませんでしたか。', id: 'Begitu ya. Kanji mana yang tidak dimengerti?' },
      { speaker: 'A', jp: 'この ページの 三番です。読み方を 教えて いただいても ___3___ ですか。', id: 'Nomor tiga di halaman ini. Bolehkah saya minta diajarkan cara bacanya?' },
      { speaker: 'B', jp: 'もちろん です。さあ、一緒に 見て みましょう。', id: 'Tentu saja. Ayo kita lihat bersama.' }
    ],
    answers: ['先生', '質問', 'いい'],
    distractors: ['生徒', '散歩', '悪い'],
    exp: '(1) 先生 (せんせい) = guru (panggilan untuk pengajar). (2) 質問 (しつもん) = pertanyaan. (3) Pola izin ～てもいいですか ("bolehkah ...?").',
    level: 'hard',
  },
  {
    title: 'Menjaga Bayi di Akhir Pekan',
    lines: [
      { speaker: 'A', jp: '今度の 土曜日、一緒に 買い物に 行きませんか。', id: 'Sabtu ini, maukah pergi berbelanja bersama?' },
      { speaker: 'B', jp: 'すみません。土曜日は 家で 姉の ___1___ を 見なければ なりません。', id: 'Maaf. Hari Sabtu saya harus menjaga bayi kakak perempuan saya di rumah.' },
      { speaker: 'A', jp: 'そうなんですね。お姉さんは お仕事ですか。', id: 'Begitu ya. Apakah kakak perempuanmu bekerja?' },
      { speaker: 'B', jp: 'いいえ、午前中 病院へ 行くので、___2___ ___3___ 二人で 世話を します。', id: 'Tidak, karena pagi hari dia pergi ke rumah sakit, saya merawatnya berdua dengan ibu.' },
      { speaker: 'A', jp: '優しいですね。では、日曜日なら 時間が ありますか。', id: 'Baik sekali ya. Kalau begitu, apakah hari Minggu ada waktu?' },
      { speaker: 'B', jp: 'はい、日曜日なら 一日中 大丈夫です！ ぜひ 行きましょう。', id: 'Ya, kalau hari Minggu saya bisa seharian! Ayo kita pergi.' }
    ],
    answers: ['赤ちゃん', '母', 'と'],
    distractors: ['大人', '父', 'を'],
    exp: '(1) 赤ちゃん (あかちゃん) = bayi. (2) 母 (はは) = ibu sendiri. (3) Partikel と menyatakan "bersama" (母と二人で = berdua bersama ibu).',
    level: 'hard',
  },
  {
    title: 'Pekerjaan Baru Kakak Laki-laki',
    lines: [
      { speaker: 'A', jp: 'お兄さんは もう 大学を 卒業しましたか。', id: 'Apakah kakak laki-lakimu sudah lulus universitas?' },
      { speaker: 'B', jp: 'はい、この 春に 卒業して、四月から ___1___ に なりました。', id: 'Ya, lulus musim semi ini, dan sejak April menjadi karyawan perusahaan.' },
      { speaker: 'A', jp: 'おめでとうございます！ どこで 働いて いるんですか。', id: 'Selamat ya! Di mana beliau bekerja?' },
      { speaker: 'B', jp: '大阪の 会社 ___2___ 働いています。今は 毎日 勉強中だそうです。', id: 'Bekerja di perusahaan di Osaka. Katanya sekarang setiap hari masih belajar.' },
      { speaker: 'A', jp: 'お父さんも お母さんも きっと 喜んで いますね。', id: 'Ayah dan ibumu pasti sangat senang ya.' },
      { speaker: 'B', jp: 'ええ、___3___ が 初めての 給料で 両親に プレゼントを 買いましたよ。', id: 'Ya, kakak laki-laki saya membelikan hadiah untuk kedua orang tua dengan gaji pertamanya lho.' }
    ],
    answers: ['会社員', 'で', '兄'],
    distractors: ['学生', 'へ', '弟'],
    exp: '(1) 会社員 (かいしゃいん) = karyawan perusahaan. (2) Tempat melakukan aktivitas bekerja memakai partikel で. (3) 兄 (あに) = kakak laki-laki sendiri (menanggapi お兄さん).',
    level: 'medium',
  },
  {
    title: 'Perempuan yang Pandai Memasak',
    lines: [
      { speaker: 'A', jp: 'あの 台所で 料理を 作っている ___1___ の 人は だれですか。', id: 'Perempuan yang sedang memasak di dapur itu siapa?' },
      { speaker: 'B', jp: 'あれは 兄の 友達の ゆかさんです。今日 遊びに 来ました。', id: 'Itu Yuka, teman kakak laki-laki saya. Hari ini dia datang bermain.' },
      { speaker: 'A', jp: 'とても いい においが しますね。何を 作っているんですか。', id: 'Baunya sangat harum ya. Sedang membuat apa?' },
      { speaker: 'B', jp: '日本料理の 天ぷらです。___2___ は 料理が とても 上手なんですよ。', id: 'Tempura masakan Jepang. Dia (perempuan) sangat pandai memasak lho.' },
      { speaker: 'A', jp: 'わあ、楽しみですね！ 私も 天ぷら ___3___ 大好きです。', id: 'Wah, tidak sabar ya! Saya juga sangat suka tempura.' },
      { speaker: 'B', jp: 'もうすぐ できますから、テーブルの 準備を 手伝いましょう。', id: 'Sebentar lagi matang, jadi ayo kita bantu menyiapkan meja.' }
    ],
    answers: ['女', '彼女', 'が'],
    distractors: ['男', '彼', 'を'],
    exp: '(1) 女の人 (おんなのひと) = perempuan (sesuai ゆかさん). (2) 彼女 (かのじょ) = dia (perempuan). (3) Kata sifat 好き/大好き memakai partikel が untuk objeknya.',
    level: 'easy',
  },
  {
    title: 'Keluarga Besar di Hari Tahun Baru',
    lines: [
      { speaker: 'A', jp: 'お正月は いつも どんな ふうに 過ごしますか。', id: 'Saat Tahun Baru biasanya menghabiskan waktu seperti apa?' },
      { speaker: 'B', jp: '祖父と 祖母の 家に ___1___ みんなが 集まります。', id: 'Seluruh keluarga berkumpul di rumah kakek dan nenek.' },
      { speaker: 'A', jp: 'にぎやかで 楽しそうですね！ 全部で 何人ぐらい ですか。', id: 'Kelihatannya ramai dan menyenangkan ya! Totalnya sekitar berapa orang?' },
      { speaker: 'B', jp: '___2___ が 八人、子供が 四人で、十二人です。', id: 'Orang dewasa 8 orang, anak-anak 4 orang, jadi 12 orang.' },
      { speaker: 'A', jp: 'わあ、大勢ですね！ 一緒に どんな ことを しますか。', id: 'Wah, banyak sekali! Melakukan apa saja bersama-sama?' },
      { speaker: 'B', jp: 'おせち料理を 食べたり、___3___ で ゲームを したり します。', id: 'Makan hidangan osechi dan bermain gim bersama semuanya.' }
    ],
    answers: ['家族', '大人', 'みんな'],
    distractors: ['友達', '赤ちゃん', 'だれ'],
    exp: '(1) 家族 (かぞく) = keluarga. (2) 大人 (おとな) = orang dewasa (pasangan 子供). (3) みんなで = bersama semuanya.',
    level: 'hard',
  },
  {
    title: 'Belajar Bersama Murid SMA',
    lines: [
      { speaker: 'A', jp: '週末、図書館で 高校の ___1___ たちと 勉強しましたよ。', id: 'Akhir pekan kemarin saya belajar bersama murid-murid SMA di perpustakaan lho.' },
      { speaker: 'B', jp: 'へえ、どなたと 一緒だったんですか。', id: 'Wah, bersama siapa saja?' },
      { speaker: 'A', jp: '私の ___2___ と、その クラスの 友達 二人です。', id: 'Adik perempuan saya dan dua orang teman sekelasnya.' },
      { speaker: 'B', jp: 'もうすぐ 試験が あるんですか。', id: 'Apakah sebentar lagi ada ujian?' },
      { speaker: 'A', jp: 'ええ、数学が 難しいと 言っていたので、少し ___3___ あげました。', id: 'Ya, karena mereka bilang matematika sulit, saya sedikit mengajari mereka.' },
      { speaker: 'B', jp: '優しい お兄さんですね。きっと いい 点が 取れますよ。', id: 'Kakak yang baik sekali ya. Pasti mereka bisa mendapat nilai bagus.' }
    ],
    answers: ['生徒', '妹', '教えて'],
    distractors: ['会社員', '母', '聞いて'],
    exp: '(1) 生徒 (せいと) = murid sekolah (高校の生徒 = murid SMA). (2) 妹 (いもうと) = adik perempuan sendiri. (3) 教えてあげました = mengajari (memberikan bantuan kepada orang lain).',
    level: 'hard',
  }
];
