import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_PEOPLE: QuizDialogRaw[] = [
  {
    title: 'Perkenalan & Pekerjaan',
    lines: [
      { speaker: 'A', jp: 'はじめまして。すみません、お名前は ___1___ ですか。', id: 'Perkenalkan. Permisi, nama Anda siapa?' },
      { speaker: 'B', jp: 'はじめまして、山田です。東京から 来ました。', id: 'Perkenalkan, saya Yamada. Saya datang dari Tokyo.' },
      { speaker: 'A', jp: '山田さんは どんな 仕事を していますか。', id: 'Yamada-san bekerja sebagai apa?' },
      { speaker: 'B', jp: '銀行 ___2___ 働いています。毎日 とても 忙しいです。', id: 'Saya bekerja di bank. Setiap hari sangat sibuk.' },
      { speaker: 'A', jp: 'そうですか。私は 大学の ___3___ です。よろしく お願いします。', id: 'Begitu ya. Saya mahasiswa universitas. Mohon kerja samanya.' },
      { speaker: 'B', jp: 'こちらこそ、よろしく お願いします。', id: 'Sama-sama, mohon kerja samanya juga.' }
    ],
    answers: ['何', 'で', '学生'],
    distractors: ['に', '子供'],
    exp: '(1) お名前は何ですか = menanyakan nama secara sopan. (2) Tempat aktivitas bekerja memakai partikel で. (3) 大学の学生 = mahasiswa/pelajar universitas.',
    level: 'easy',
  },
  {
    title: 'Jumlah Anggota Keluarga',
    lines: [
      { speaker: 'A', jp: '田中さんの ___1___ は 何人 いますか。', id: 'Keluarga Tanaka ada berapa orang?' },
      { speaker: 'B', jp: '四人です。___2___ と 兄と 私です。', id: 'Empat orang. Kedua orang tua, kakak laki-laki, dan saya.' },
      { speaker: 'A', jp: 'みんな 東京に 住んでいますか。', id: 'Apakah semuanya tinggal di Tokyo?' },
      { speaker: 'B', jp: 'いいえ、父と 母は 静かな 町に 住んでいます。', id: 'Tidak, ayah dan ibu tinggal di kota kecil yang tenang.' },
      { speaker: 'A', jp: 'お兄さんは もう 結婚して ___3___ か。', id: 'Apakah kakak laki-lakimu sudah menikah?' },
      { speaker: 'B', jp: 'はい、去年の 秋に 結婚しました。', id: 'Ya, menikah pada musim gugur tahun lalu.' }
    ],
    answers: ['家族', '両親', 'います'],
    distractors: ['友達', 'あります'],
    exp: '(1) 家族 (かぞく) = keluarga. (2) 両親 (りょうしん) = kedua orang tua. (3) Status kondisi sudah menikah memakai ～ています (結婚しています).',
    level: 'easy',
  },
  {
    title: 'Bertemu Dokter di Rumah Sakit',
    lines: [
      { speaker: 'A', jp: '昨日、頭が 痛かったので、病院 ___1___ 行きました。', id: 'Kemarin karena kepala sakit, saya pergi ke rumah sakit.' },
      { speaker: 'B', jp: 'えっ、大丈夫ですか。とても 心配しましたよ。', id: 'Eh, apakah baik-baik saja? Saya sangat khawatir lho.' },
      { speaker: 'A', jp: 'ありがとうございます。優しい ___2___ に 会いました。', id: 'Terima kasih. Saya bertemu dokter yang ramah.' },
      { speaker: 'B', jp: 'よく 見てもらいましたか。薬は 出ましたか。', id: 'Apakah sudah diperiksa dengan baik? Apakah diberi obat?' },
      { speaker: 'A', jp: 'はい、薬を ___3___ ました。今日は もう 元気です。', id: 'Ya, saya menerima obat. Hari ini sudah sehat lagi.' },
      { speaker: 'B', jp: 'よかったですね。でも、今日は 無理を しないで ください。', id: 'Syukurlah. Tapi hari ini jangan memaksakan diri ya.' }
    ],
    answers: ['へ', '医者', 'もらい'],
    distractors: ['店員', 'あげ'],
    exp: '(1) Arah tujuan pergi ke rumah sakit memakai へ. (2) 医者 (いしゃ) = dokter. (3) Menerima obat dari dokter memakai もらいました.',
    level: 'medium',
  },
  {
    title: 'Bertanya Jalan kepada Polisi',
    lines: [
      { speaker: 'A', jp: 'すみません、この 近くに 駅が ありますが、場所が ___1___ ません。', id: 'Permisi, di dekat sini ada stasiun, tapi saya tidak tahu letaknya.' },
      { speaker: 'B', jp: '私も この 町は 初めてですから、よく 知りません。', id: 'Saya juga baru pertama kali ke kota ini, jadi tidak begitu tahu.' },
      { speaker: 'A', jp: 'どうしましょうか。時間が あまり ありませんね。', id: 'Bagaimana ya? Waktunya tidak banyak lagi ya.' },
      { speaker: 'B', jp: 'あ、あそこの 交番に ___2___ が いますよ。', id: 'Ah, di pos polisi sebelah sana ada polisi lho.' },
      { speaker: 'A', jp: '本当ですね。あの 人に 道を ___3___。', id: 'Benar juga. Ayo bertanya jalan kepada orang itu.' },
      { speaker: 'B', jp: 'はい、早く 行きましょう。きっと 親切に 教えて くれますよ。', id: 'Ya, ayo cepat pergi. Pasti akan diberi tahu dengan ramah lho.' }
    ],
    answers: ['分かり', '警察官', '聞きましょう'],
    distractors: ['生徒', '見ます'],
    exp: '(1) 分かりません = tidak tahu/mengerti. (2) 警察官 (けいさつかん) = polisi. (3) Ajakan bertanya jalan memakai 聞きましょう.',
    level: 'medium',
  },
  {
    title: 'Memperkenalkan Adik',
    lines: [
      { speaker: 'A', jp: 'あそこで 本を 読んでいる 女の 人は ___1___ ですか。', id: 'Perempuan yang sedang membaca buku di sana itu siapa?' },
      { speaker: 'B', jp: 'ああ、私の ___2___ です。高校の 生徒です。', id: 'Oh, itu adik perempuan saya. Murid SMA.' },
      { speaker: 'A', jp: 'そうですか。とても 静かで 優しそうな 人ですね。', id: 'Begitu ya. Terlihat orang yang sangat tenang dan baik hati ya.' },
      { speaker: 'B', jp: 'でも、家では いつも 元気に 歌を 歌っていますよ。', id: 'Tapi di rumah dia selalu bernyanyi dengan ceria lho.' },
      { speaker: 'A', jp: '面白そうですね。弟さん ___3___ いますか。', id: 'Menarik sekali ya. Apakah punya adik laki-laki juga?' },
      { speaker: 'B', jp: 'いいえ、兄弟は 二人だけです。', id: 'Tidak, saudara kandung hanya berdua saja.' }
    ],
    answers: ['だれ', '妹', 'も'],
    distractors: ['兄', 'を'],
    exp: '(1) だれ = siapa. (2) 妹 (いもうと) = adik perempuan (sesuai 女の人). (3) Partikel も menyatakan "juga".',
    level: 'easy',
  },
  {
    title: 'Pekerjaan Ayah dan Ibu',
    lines: [
      { speaker: 'A', jp: 'サントスさんの ___1___ は どんな 仕事を していますか。', id: 'Ayah Santos bekerja sebagai apa?' },
      { speaker: 'B', jp: '父は 会社員です。毎日 電車で 会社へ 通っています。', id: 'Ayah saya karyawan perusahaan. Setiap hari pulang-pergi ke kantor naik kereta.' },
      { speaker: 'A', jp: 'お母さんも 会社で ___2___ いますか。', id: 'Apakah ibumu juga bekerja di perusahaan?' },
      { speaker: 'B', jp: 'いいえ、母は 高校の ___3___ です。英語を 教えています。', id: 'Tidak, ibu saya guru SMA. Beliau mengajar bahasa Inggris.' },
      { speaker: 'A', jp: 'すごいですね！ だから サントスさんも 英語が 上手なんですね。', id: 'Hebat sekali! Pantas saja Santos juga pandai bahasa Inggris ya.' },
      { speaker: 'B', jp: 'いいえ、まだまだです。母の ほうが ずっと 上手ですよ。', id: 'Tidak, saya masih belum seberapa. Ibu jauh lebih pandai lho.' }
    ],
    answers: ['お父さん', '働いて', '先生'],
    distractors: ['弟', '生徒'],
    exp: '(1) Menyebut ayah orang lain memakai お父さん. (2) Sedang bekerja memakai 働いています. (3) 先生 (せんせい) = guru (sesuai 英語を教えています).',
    level: 'medium',
  },
  {
    title: 'Bayi Kakak yang Lucu',
    lines: [
      { speaker: 'A', jp: 'これ、姉の ___1___ の 写真です。見て ください。', id: 'Ini foto bayi kakak perempuan saya. Tolong lihat.' },
      { speaker: 'B', jp: 'わあ、とても 小さくて かわいいですね！ 今 何歳ですか。', id: 'Wah, sangat kecil dan lucu ya! Sekarang umur berapa?' },
      { speaker: 'A', jp: 'まだ 五か月です。よく 寝て、よく ミルクを ___2___。', id: 'Masih lima bulan. Sering tidur dan banyak minum susu.' },
      { speaker: 'B', jp: '名前は もう 決まりましたか。', id: 'Apakah namanya sudah ditentukan?' },
      { speaker: 'A', jp: 'はい、「はな」です。お姉さん ___3___ とても 元気ですよ。', id: 'Ya, "Hana". Kakak perempuan juga sangat sehat lho.' },
      { speaker: 'B', jp: 'かわいい 名前ですね。今度 ぜひ 会って みたいです。', id: 'Nama yang manis ya. Lain kali saya benar-benar ingin bertemu.' }
    ],
    answers: ['赤ちゃん', '飲みます', 'も'],
    distractors: ['大人', '食べます'],
    exp: '(1) 赤ちゃん (あかちゃん) = bayi. (2) Minum susu (ミルク) memakai 飲みます. (3) Partikel も menyatakan "juga".',
    level: 'hard',
  },
  {
    title: 'Teman Mahasiswa Asing',
    lines: [
      { speaker: 'A', jp: '昨日、大学で 新しい ___1___ が できました。', id: 'Kemarin saya mendapat teman baru di universitas.' },
      { speaker: 'B', jp: 'いいですね！ どこの 国の 人ですか。', id: 'Bagus sekali! Orang dari negara mana?' },
      { speaker: 'A', jp: 'インドネシアから 来た ___2___ です。名前は リナさんです。', id: 'Mahasiswa asing yang datang dari Indonesia. Namanya Rina.' },
      { speaker: 'B', jp: '日本語は もう たくさん 話せますか。', id: 'Apakah sudah bisa berbicara banyak bahasa Jepang?' },
      { speaker: 'A', jp: 'はい、とても 上手です。今度 一緒に 昼ご飯を ___3___。', id: 'Ya, sangat pandai. Lain kali ayo makan siang bersama.' },
      { speaker: 'B', jp: 'いいですね！ ぜひ リナさんを 紹介して ください。', id: 'Bagus sekali! Tolong perkenalkan saya dengan Rina ya.' }
    ],
    answers: ['友達', '留学生', '食べましょう'],
    distractors: ['家族', '警察官'],
    exp: '(1) 友達ができました = mendapat teman. (2) 留学生 (りゅうがくせい) = pelajar/mahasiswa asing. (3) Ajakan makan siang bersama memakai 食べましょう.',
    level: 'medium',
  },
  {
    title: 'Kakak yang Suka Olahraga',
    lines: [
      { speaker: 'A', jp: 'あの 背が 高い ___1___ の 人は だれですか。', id: 'Laki-laki yang tinggi itu siapa?' },
      { speaker: 'B', jp: '私の ___2___ です。大学で サッカーを しています。', id: 'Itu kakak laki-laki saya. Dia bermain sepak bola di universitas.' },
      { speaker: 'A', jp: 'かっこいいですね！ 弟さんも スポーツが 好きですか。', id: 'Keren ya! Apakah adik laki-lakimu juga suka olahraga?' },
      { speaker: 'B', jp: 'いいえ、弟は サッカー ___3___ 音楽の ほうが 好きです。', id: 'Tidak, adik laki-laki lebih suka musik daripada sepak bola.' },
      { speaker: 'A', jp: '兄弟でも 趣味が 違うんですね。面白いです。', id: 'Meskipun saudara kandung, hobinya berbeda ya. Menarik.' },
      { speaker: 'B', jp: 'ええ、でも 二人とも とても 仲が いいですよ。', id: 'Ya, tapi mereka berdua sangat akrab lho.' }
    ],
    answers: ['男', '兄', 'より'],
    distractors: ['女', 'から'],
    exp: '(1) 男の人 = laki-laki. (2) 兄 (あに) = kakak laki-laki sendiri. (3) Pola perbandingan Aより Bのほうが好きです ("lebih suka B daripada A").',
    level: 'easy',
  },
  {
    title: 'Pegawai Toko yang Ramah',
    lines: [
      { speaker: 'A', jp: 'この デパートは いつも 人が 多くて 賑やかですね。', id: 'Department store ini selalu ramai dan banyak orang ya.' },
      { speaker: 'B', jp: 'ええ、それに あの ___1___ さんは とても 親切ですよ。', id: 'Ya, selain itu pegawai toko di sana sangat ramah lho.' },
      { speaker: 'A', jp: '本当ですか。実は 母の 誕生日の プレゼントを 探しています。', id: 'Benarkah? Sebenarnya saya sedang mencari hadiah ulang tahun ibu.' },
      { speaker: 'B', jp: 'じゃあ、あの 人 ___2___ 聞いて みましょう。', id: 'Kalau begitu, ayo coba bertanya kepada orang itu.' },
      { speaker: 'A', jp: 'ありがとう。いい かばんが 見つかると ___3___ ね。', id: 'Terima kasih. Semoga bisa menemukan tas yang bagus ya.' },
      { speaker: 'B', jp: 'きっと 素敵な かばんが 見つかりますよ。私も 一緒に 探しますね。', id: 'Pasti akan ketemu tas yang bagus kok. Saya juga ikut mencari ya.' }
    ],
    answers: ['店員', 'に', 'いいです'],
    distractors: ['医者', 'を'],
    exp: '(1) 店員さん (てんいんさん) = pegawai toko. (2) Orang yang ditanyai memakai partikel に. (3) ～といいですね = semoga ....',
    level: 'easy',
  },
  {
    title: 'Hadiah Sweter dari Ibu',
    lines: [
      { speaker: 'A', jp: 'きれいな 青い セーターですね。どこで 買いましたか。', id: 'Sweter biru yang bagus ya. Beli di mana?' },
      { speaker: 'B', jp: 'これは 先月 ___1___ が 私に くれたんです。', id: 'Ini bulan lalu ibu saya berikan kepada saya.' },
      { speaker: 'A', jp: 'わあ、素敵ですね！ お母さんが 選んだんですか。', id: 'Wah, bagus sekali! Apakah ibumu yang memilihnya?' },
      { speaker: 'B', jp: 'はい。私より 姉の ほうが 買い物に 詳しいので、二人 ___2___ 選んだそうです。', id: 'Ya. Karena kakak perempuan lebih tahu soal belanja daripada saya, katanya mereka memilih berdua.' },
      { speaker: 'A', jp: 'とても 優しい ご家族ですね。大切 ___3___ 着て ください。', id: 'Keluarga yang sangat baik hati ya. Tolong dipakai dengan baik.' },
      { speaker: 'B', jp: 'ありがとうございます。寒い 日に よく 着ています。', id: 'Terima kasih. Saya sering memakainya di hari yang dingin.' }
    ],
    answers: ['母', 'で', 'に'],
    distractors: ['姉', 'を'],
    exp: '(1) 母 (はは) = ibu sendiri (dijawab お母さん oleh lawan bicara). (2) Jumlah orang pelaku aksi memakai で (二人で = berdua). (3) Kata sifat な + に mengubah menjadi kata keterangan (大切に着る).',
    level: 'medium',
  },
  {
    title: 'Membeli Tiket untuk Dewasa dan Anak',
    lines: [
      { speaker: 'A', jp: 'いらっしゃいませ。切符は 何枚 ___1___ か。', id: 'Selamat datang. Tiketnya berapa lembar?' },
      { speaker: 'B', jp: '___2___ を 二枚と、子供を 一枚 お願いします。', id: 'Tolong dua lembar dewasa dan satu lembar anak-anak.' },
      { speaker: 'A', jp: 'かしこまりました。全部で 二千円に なります。', id: 'Baik. Totalnya menjadi dua ribu yen.' },
      { speaker: 'B', jp: 'すみません、赤ちゃんも 切符が 要りますか。', id: 'Permisi, apakah bayi juga perlu tiket?' },
      { speaker: 'A', jp: 'いいえ、赤ちゃんは 要りませんよ。どうぞ ___3___ 楽しんで ください。', id: 'Tidak, bayi tidak perlu lho. Silakan bersenang-senang dengan santai.' },
      { speaker: 'B', jp: 'わかりました。どうも ありがとうございます。', id: 'Baik, mengerti. Terima kasih banyak.' }
    ],
    answers: ['です', '大人', 'ゆっくり'],
    distractors: ['生徒', 'すぐに'],
    exp: '(1) 何枚ですか = berapa lembar? (2) 大人 (おとな) = orang dewasa (pasangan 子供). (3) ゆっくり楽しんでください = silakan menikmati dengan santai.',
    level: 'easy',
  },
  {
    title: 'Teman yang Pandai Bahasa Inggris',
    lines: [
      { speaker: 'A', jp: 'あそこに 立っている 人は 田中さんの ___1___ ですか。', id: 'Orang yang berdiri di sana itu pacar perempuanmu, Tanaka?' },
      { speaker: 'B', jp: 'いいえ、同じ 会社の 友達です。彼女は ___2___ が とても 上手ですよ。', id: 'Bukan, teman sekantor. Dia (perempuan) sangat pandai bahasa Inggris lho.' },
      { speaker: 'A', jp: 'へえ、外国に 住んでいた ことが ありますか。', id: 'Wah, apakah pernah tinggal di luar negeri?' },
      { speaker: 'B', jp: 'はい、学生の 時、アメリカに 二年 住んでいました。', id: 'Ya, saat masih mahasiswa, dia tinggal di Amerika selama dua tahun.' },
      { speaker: 'A', jp: 'すごいですね。私も 英語を 教えて ___3___ たいです。', id: 'Hebat ya. Saya juga ingin diajari bahasa Inggris.' },
      { speaker: 'B', jp: 'じゃあ、今度 彼女に 聞いて みますね。きっと 喜んで くれますよ。', id: 'Kalau begitu, lain kali saya coba tanyakan padanya ya. Pasti dia akan senang membantu.' }
    ],
    answers: ['彼女', '英語', 'もらい'],
    distractors: ['彼', 'あげ'],
    exp: '(1) 彼女 (かのじょ) = pacar perempuan / dia perempuan. (2) 英語 (えいご) = bahasa Inggris (sesuai アメリカ). (3) 教えてもらいたい = ingin menerima bantuan pengajaran (diajari).',
    level: 'medium',
  },
  {
    title: 'Murid-murid di Ruang Kelas',
    lines: [
      { speaker: 'A', jp: '山田先生、この クラスには ___1___ が 何人 いますか。', id: 'Yamada-sensei, di kelas ini ada berapa murid?' },
      { speaker: 'B', jp: '全部で 二十人 います。男の子が 十人、女の子が 十人です。', id: 'Totalnya ada 20 orang. Laki-laki 10 orang, perempuan 10 orang.' },
      { speaker: 'A', jp: 'ちょうど 半分ずつですね。みんな ___2___ に 勉強していますか。', id: 'Pas setengah-setengah ya. Apakah semuanya belajar dengan semangat/serius?' },
      { speaker: 'B', jp: 'はい、とても 元気な クラスです。よく 質問も しますよ。', id: 'Ya, kelas yang sangat bersemangat. Mereka juga sering bertanya lho.' },
      { speaker: 'A', jp: '楽しそうですね。今度 先生の 授業を ___3___ みたいです。', id: 'Kelihatannya menyenangkan ya. Lain kali saya ingin mencoba melihat pelajaran Sensei.' },
      { speaker: 'B', jp: 'いつでも どうぞ。生徒たちも きっと 喜びますよ。', id: 'Kapan saja silakan. Murid-murid juga pasti akan senang lho.' }
    ],
    answers: ['生徒', '元気', '見て'],
    distractors: ['会社員', '食べて'],
    exp: '(1) 生徒 (せいと) = murid sekolah. (2) 元気に = dengan bersemangat (kata sifat な + に). (3) 見てみたい = ingin mencoba melihat.',
    level: 'hard',
  },
  {
    title: 'Membantu Pekerjaan Rumah',
    lines: [
      { speaker: 'A', jp: '日曜日は いつも 家で 何を していますか。', id: 'Hari Minggu biasanya melakukan apa di rumah?' },
      { speaker: 'B', jp: '午前中は 台所で ___1___ の 料理を 手伝います。', id: 'Pagi hari saya membantu masakan ibu di dapur.' },
      { speaker: 'A', jp: 'えらいですね！ どんな 料理を 作りますか。', id: 'Hebat ya! Masakan seperti apa yang dibuat?' },
      { speaker: 'B', jp: 'カレーや 野菜スープを 作ります。父も 弟も とても ___2___ くれます。', id: 'Membuat kari dan sup sayur. Ayah dan adik laki-laki sangat senang.' },
      { speaker: 'A', jp: '家族 みんなで 食べる ご飯は 一番 ___3___ ですね。', id: 'Makanan yang dimakan bersama seluruh keluarga paling enak ya.' },
      { speaker: 'B', jp: '本当に そうですね。料理を 作るのも とても 楽しいです。', id: 'Benar sekali. Memasak juga sangat menyenangkan.' }
    ],
    answers: ['母', '喜んで', '美味しい'],
    distractors: ['店員', '辛い'],
    exp: '(1) 母の料理 = masakan ibu. (2) 喜んでくれます = senang/gembira (untuk kita). (3) 一番美味しい = paling enak.',
    level: 'hard',
  }
];
