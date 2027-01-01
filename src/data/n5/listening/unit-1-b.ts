import type { QuizListeningRaw } from '@/data/listening/types';

export const N5_LISTENING_UNIT_1_B: QuizListeningRaw[] = [
  // =========================================================================
  // MEDIUM (8 soal)
  // =========================================================================
  {
    title: 'Perubahan Jadwal Makan Malam dengan Tetangga',
    situation:
      'Seorang laki-laki (A) dan tetangga perempuannya (B) di apartemen membicarakan rencana makan malam bersama.',
    lines: [
      {
        speaker: 'A',
        jp: '田中さん、今週の土曜日の夜、うちでいっしょに晩ごはんを食べませんか。',
        id: 'Tanaka-san, Sabtu malam minggu ini mau makan malam bersama di rumah saya?',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。あ、でも土曜日の夜は弟を駅へ迎えに行かなければなりません。',
        id: 'Terima kasih. Oh, tapi Sabtu malam saya harus pergi menjemput adik laki-laki saya di stasiun.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。じゃあ、日曜日の夜はどうですか。昼はちょっと用事があるんですが。',
        id: 'Begitu ya. Kalau begitu, bagaimana dengan Minggu malam? Siang hari saya ada sedikit urusan.',
      },
      {
        speaker: 'B',
        jp: '日曜日の夜なら大丈夫です。楽しみにしています。',
        id: 'Kalau Minggu malam tidak masalah. Saya menantikannya.',
      },
    ],
    questionJp: '二人はいついっしょに晩ごはんを食べますか。',
    questionId: 'Kapan mereka berdua akan makan malam bersama?',
    options: ['土曜日の昼', '土曜日の夜', '日曜日の夜', '日曜日の昼'],
    optionsId: ['Sabtu siang', 'Sabtu malam', 'Minggu malam', 'Minggu siang'],
    answerIdx: 2,
    exp: 'Awalnya A mengundang pada Sabtu malam, tetapi B harus menjemput adiknya di stasiun. Karena A ada urusan pada Minggu siang, mereka akhirnya sepakat makan malam bersama pada Minggu malam (日曜日の夜).',
    level: 'medium',
  },
  {
    title: 'Pekerjaan Kakak Laki-laki Sekarang',
    situation:
      'Mahasiswa laki-laki (A) dan mahasiswa perempuan (B) berbicara tentang pekerjaan saudara kandung mereka.',
    lines: [
      {
        speaker: 'A',
        jp: '鈴木さんのご兄弟はどんな仕事をしていますか。',
        id: 'Saudara-saudara Suzuki-san bekerja sebagai apa?',
      },
      {
        speaker: 'B',
        jp: '姉は病院で医者をしています。兄は去年まで会社員でした。',
        id: 'Kakak perempuan saya bekerja sebagai dokter di rumah sakit. Kakak laki-laki saya sampai tahun lalu adalah karyawan perusahaan.',
      },
      {
        speaker: 'A',
        jp: 'へえ、じゃあ今はお兄さんは何をしていますか。',
        id: 'Wah, lalu sekarang kakak laki-lakimu bekerja apa?',
      },
      {
        speaker: 'B',
        jp: '春から中学校の先生になりました。毎日忙しいと言っています。',
        id: 'Sejak musim semi dia menjadi guru SMP. Katanya setiap hari sibuk.',
      },
    ],
    questionJp: '女の人の兄の今の仕事は何ですか。',
    questionId: 'Apa pekerjaan kakak laki-laki si perempuan sekarang?',
    options: ['先生', '会社員', '医者', '店員'],
    optionsId: ['Guru', 'Karyawan perusahaan', 'Dokter', 'Pegawai toko'],
    answerIdx: 0,
    exp: 'Kakak perempuannya adalah dokter (医者), dan kakak laki-lakinya dulu karyawan perusahaan (会社員) sampai tahun lalu, tetapi sejak musim semi sekarang menjadi guru SMP (先生).',
    level: 'medium',
  },
  {
    title: 'Konfirmasi Nomor Telepon Baru Rekan Kerja',
    situation:
      'Di kantor, seorang karyawan laki-laki (A) mencatat nomor telepon baru rekan kerja perempuannya (B).',
    lines: [
      {
        speaker: 'A',
        jp: '山田さん、新しい携帯電話の番号を教えてくれませんか。',
        id: 'Yamada-san, maukah Anda memberitahu nomor ponsel baru Anda?',
      },
      {
        speaker: 'B',
        jp: 'いいですよ。080の4521の7839です。',
        id: 'Boleh. 080-4521-7839.',
      },
      {
        speaker: 'A',
        jp: 'ええと、080の4521の7893ですね。',
        id: 'Ehm, 080-4521-7893 ya.',
      },
      {
        speaker: 'B',
        jp: 'あ、最後が違います。93じゃなくて、39です。',
        id: 'Oh, bagian akhirnya salah. Bukan 93, melainkan 39.',
      },
      {
        speaker: 'A',
        jp: 'すみません、7839ですね。わかりました。',
        id: 'Maaf, 7839 ya. Saya mengerti.',
      },
    ],
    questionJp: '女の人の新しい電話番号はどれですか。',
    questionId: 'Yang mana nomor telepon baru si perempuan?',
    options: [
      '080-4521-7893',
      '080-4512-7839',
      '080-4521-7389',
      '080-4521-7839',
    ],
    optionsId: [
      '080-4521-7893',
      '080-4512-7839',
      '080-4521-7389',
      '080-4521-7839',
    ],
    answerIdx: 3,
    exp: 'A sempat salah mencatat dua angka terakhir menjadi 93, lalu B mengoreksinya bahwa dua angka terakhir adalah 39. Jadi nomor yang benar adalah 080-4521-7839.',
    level: 'medium',
  },
  {
    title: 'Memilih Hadiah Ulang Tahun untuk Ibu',
    situation:
      'Kakak laki-laki (A) dan adik perempuan (B) berdiskusi tentang hadiah ulang tahun untuk ibu mereka.',
    lines: [
      {
        speaker: 'A',
        jp: '来週、母の誕生日だね。きれいな花をあげない？',
        id: 'Minggu depan ulang tahun ibu, ya. Bagaimana kalau kita beri bunga yang indah?',
      },
      {
        speaker: 'B',
        jp: '花は父がもう買うと言っていたよ。かばんはどう？',
        id: 'Bunga katanya sudah akan dibeli oleh ayah. Bagaimana kalau tas?',
      },
      {
        speaker: 'A',
        jp: 'うーん、かばんはちょっと高いなあ。二人のお金じゃ足りないよ。',
        id: 'Hmm, tas agak mahal ya. Uang kita berdua tidak cukup.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、駅前の有名な店でケーキを買ってあげよう。母は甘い物が好きだから。',
        id: 'Kalau begitu, ayo kita belikan kue di toko terkenal depan stasiun. Ibu kan suka makanan manis.',
      },
      {
        speaker: 'A',
        jp: 'うん、それがいいね。そうしよう。',
        id: 'Ya, itu bagus. Ayo lakukan itu.',
      },
    ],
    questionJp: '二人はお母さんに何をあげますか。',
    questionId: 'Apa yang akan mereka berdua berikan kepada ibu?',
    options: ['花', 'ケーキ', 'かばん', 'くつ'],
    optionsId: ['Bunga', 'Kue', 'Tas', 'Sepatu'],
    answerIdx: 1,
    exp: 'Bunga sudah akan dibeli ayah, sedangkan tas terlalu mahal. Akhirnya mereka sepakat membelikan kue (ケーキ) karena ibu menyukai makanan manis.',
    level: 'medium',
  },
  {
    title: 'Anggota Keluarga yang Tinggal Bersama',
    situation:
      'Perempuan (A) dan laki-laki (B) yang baru berkenalan di kelas bahasa Jepang membicarakan keluarga masing-masing.',
    lines: [
      {
        speaker: 'A',
        jp: '佐藤さんはご家族は何人ですか。',
        id: 'Keluarga Sato-san ada berapa orang?',
      },
      {
        speaker: 'B',
        jp: '父と母と姉と弟と私で、五人家族です。',
        id: 'Ayah, ibu, kakak perempuan, adik laki-laki, dan saya, jadi keluarga berlima.',
      },
      {
        speaker: 'A',
        jp: 'にぎやかでいいですね。みんな一緒に住んでいますか。',
        id: 'Ramai dan menyenangkan ya. Apakah semuanya tinggal bersama?',
      },
      {
        speaker: 'B',
        jp: '姉は去年結婚して大阪に住んでいますから、今は四人です。',
        id: 'Kakak perempuan saya menikah tahun lalu dan tinggal di Osaka, jadi sekarang empat orang.',
      },
    ],
    questionJp: '男の人は今、何人で住んでいますか。',
    questionId: 'Sekarang si laki-laki tinggal serumah berapa orang totalnya?',
    options: ['三人', '四人', '五人', '二人'],
    optionsId: ['Tiga orang', 'Empat orang', 'Lima orang', 'Dua orang'],
    answerIdx: 1,
    exp: 'Total anggota keluarganya memang lima orang, tetapi kakak perempuannya sudah menikah dan tinggal di Osaka, sehingga yang tinggal bersama sekarang adalah empat orang (四人).',
    level: 'medium',
  },
  {
    title: 'Perubahan Tempat Bertemu Teman Kuliah',
    situation:
      'Mahasiswa laki-laki (A) dan mahasiswa perempuan (B) menentukan tempat bertemu sebelum pergi ke rumah teman.',
    lines: [
      {
        speaker: 'A',
        jp: '明日、高橋さんの家へ行く前にどこで会いましょうか。駅の東口の前がいいですか。',
        id: 'Besok sebelum pergi ke rumah Takahashi-san kita bertemu di mana? Apakah di depan pintu timur stasiun bagus?',
      },
      {
        speaker: 'B',
        jp: '明日は雨が降るそうですから、外はちょっと大変ですね。',
        id: 'Besok kabarnya akan turun hujan, jadi di luar agak merepotkan ya.',
      },
      {
        speaker: 'A',
        jp: 'そうですね。じゃあ、駅の中の本屋の前にしましょうか。',
        id: 'Benar juga. Kalau begitu, bagaimana kalau di depan toko buku di dalam stasiun?',
      },
      {
        speaker: 'B',
        jp: '本屋の前は人が多いですよ。そのとなりの喫茶店で待っていませんか。',
        id: 'Di depan toko buku banyak orang lho. Bagaimana kalau menunggu di kafe di sebelahnya saja?',
      },
      {
        speaker: 'A',
        jp: 'わかりました。じゃあ、そこで会いましょう。',
        id: 'Baiklah. Kalau begitu kita bertemu di sana.',
      },
    ],
    questionJp: '二人は明日どこで会いますか。',
    questionId: 'Di mana mereka berdua akan bertemu besok?',
    options: [
      '駅の東口の前',
      '駅の中の本屋の前',
      '高橋さんの家の前',
      '本屋のとなりの喫茶店',
    ],
    optionsId: [
      'Di depan pintu timur stasiun',
      'Di depan toko buku di dalam stasiun',
      'Di depan rumah Takahashi-san',
      'Di kafe di sebelah toko buku',
    ],
    answerIdx: 3,
    exp: 'Di depan pintu timur hujan dan di depan toko buku terlalu ramai, sehingga akhirnya mereka sepakat bertemu di kafe di sebelah toko buku (本屋のとなりの喫茶店).',
    level: 'medium',
  },
  {
    title: 'Asal Kamus Bahasa Jepang Baru',
    situation:
      'Di ruang kelas, siswa laki-laki (A) melihat kamus baru milik teman perempuannya (B).',
    lines: [
      {
        speaker: 'A',
        jp: 'リナさん、その日本語の辞書、新しくてきれいですね。自分で買いましたか。',
        id: 'Rina-san, kamus bahasa Jepang itu baru dan bagus ya. Apakah kamu beli sendiri?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、誕生日に兄からもらったんです。とても使いやすいですよ。',
        id: 'Bukan, saya menerimanya dari kakak laki-laki saya saat ulang tahun. Sangat mudah digunakan lho.',
      },
      {
        speaker: 'A',
        jp: 'へえ、やさしいお兄さんですね。あれ、その横の本は？',
        id: 'Wah, kakak yang baik ya. Eh, lalu buku di sampingnya itu?',
      },
      {
        speaker: 'B',
        jp: 'これは昨日、木村先生に借りた本です。来週返します。',
        id: 'Ini buku yang kemarin saya pinjam dari Guru Kimura. Minggu depan akan saya kembalikan.',
      },
    ],
    questionJp: '女の人はだれに辞書をもらいましたか。',
    questionId: 'Dari siapa si perempuan menerima kamus tersebut?',
    options: ['お兄さん', '木村先生', 'お母さん', '友だち'],
    optionsId: ['Kakak laki-laki', 'Guru Kimura', 'Ibu', 'Teman'],
    answerIdx: 0,
    exp: 'B mengatakan bahwa kamus itu diterima dari kakak laki-lakinya (兄からもらった) saat ulang tahun. Guru Kimura hanya meminjamkan buku yang ada di samping kamus.',
    level: 'medium',
  },
  {
    title: 'Alasan Tidak Bisa Hadir di Pesta Penyambutan',
    situation:
      'Mahasiswi (A) mengundang teman laki-lakinya (B) ke pesta penyambutan mahasiswa baru.',
    lines: [
      {
        speaker: 'A',
        jp: 'ケンさん、明日の夜、新入生のパーティーがありますよ。一緒に行きませんか。',
        id: 'Ken-san, besok malam ada pesta mahasiswa baru lho. Mau pergi bersama?',
      },
      {
        speaker: 'B',
        jp: '行きたいんですが、明日の夜はちょっと無理なんです。',
        id: 'Saya ingin pergi, tapi besok malam agak tidak bisa.',
      },
      {
        speaker: 'A',
        jp: 'あれ、アルバイトですか。それともテストの勉強？',
        id: 'Eh, kerja paruh waktu ya? Atau belajar untuk ujian?',
      },
      {
        speaker: 'B',
        jp: 'いえ、両方ともありません。明日、国から両親が遊びに来るんです。空港へ迎えに行きます。',
        id: 'Bukan, keduanya tidak ada. Besok orang tua saya datang berkunjung dari kampung halaman. Saya akan pergi menjemput ke bandara.',
      },
    ],
    questionJp: '男の人はどうしてパーティーに行けませんか。',
    questionId: 'Mengapa si laki-laki tidak bisa pergi ke pesta?',
    options: [
      'アルバイトがあるから',
      'テストの勉強があるから',
      '両親を迎えに行くから',
      '体の調子が悪いから',
    ],
    optionsId: [
      'Karena ada kerja paruh waktu',
      'Karena ada belajar untuk ujian',
      'Karena pergi menjemput orang tuanya',
      'Karena kondisi badan kurang sehat',
    ],
    answerIdx: 2,
    exp: 'B menyangkal punya kerja paruh waktu maupun belajar ujian. Alasan sebenarnya adalah orang tuanya datang berkunjung dan ia harus menjemput mereka di bandara (両親を迎えに行くから).',
    level: 'medium',
  },

  // =========================================================================
  // HARD (14 soal)
  // =========================================================================
  {
    title: 'Waktu yang Tepat Mengunjungi Tetangga Baru',
    situation:
      'Laki-laki (A) ingin mengantarkan oleh-oleh ke rumah tetangga baru dan meminta saran kepada istrinya (B).',
    lines: [
      {
        speaker: 'A',
        jp: '今日、となりに引っ越してきた森さんの家へお菓子を持って行こうと思うんだけど、何時がいいかな。',
        id: 'Hari ini aku berencana mengantar kue ke rumah Mori-san yang baru pindah di sebelah, kira-kira jam berapa ya yang pas?',
      },
      {
        speaker: 'B',
        jp: '午前中は掃除で忙しいと思うからやめたほうがいいよ。それに、1時から3時までは買い物に出かけると言っていたわ。',
        id: 'Pagi hari sepertinya mereka sibuk bersih-bersih jadi lebih baik jangan. Lagipula, tadi katanya jam 1 sampai jam 3 mereka keluar berbelanja.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、夕方の5時ごろはどう？',
        id: 'Kalau begitu, bagaimana sekitar jam 5 sore?',
      },
      {
        speaker: 'B',
        jp: '5時は晩ごはんの準備があるから迷惑よ。3時半ごろなら帰ってきているし、ちょうどいいんじゃない？',
        id: 'Jam 5 ada persiapan makan malam jadi mengganggu. Sekitar jam 3:30 mereka sudah pulang, bukankah pas sekali?',
      },
      {
        speaker: 'A',
        jp: 'なるほど、わかった。じゃあ、その時間に行ってくるよ。',
        id: 'Oh begitu, mengerti. Baiklah, aku pergi pada jam itu.',
      },
    ],
    questionJp: '男の人は何時に森さんの家へ行きますか。',
    questionId: 'Jam berapa si laki-laki akan pergi ke rumah Keluarga Mori?',
    options: ['午前10時ごろ', '午後1時ごろ', '午後5時ごろ', '午後3時半ごろ'],
    optionsId: [
      'Sekitar jam 10 pagi',
      'Sekitar jam 1 siang',
      'Sekitar jam 5 sore',
      'Sekitar jam 3:30 sore',
    ],
    answerIdx: 3,
    exp: 'Pagi hari sibuk bersih-bersih, jam 1–3 keluar berbelanja, dan jam 5 sibuk memasak makan malam. Jadi waktu yang disepakati adalah sekitar jam 3:30 sore (午後3時半ごろ).',
    level: 'hard',
  },
  {
    title: 'Mengenali Adik Laki-laki di Foto Keluarga',
    situation:
      'Perempuan (A) melihat foto keluarga milik teman laki-lakinya (B) dan bertanya tentang saudara-saudaranya.',
    lines: [
      {
        speaker: 'A',
        jp: 'わあ、ご兄弟の写真ですか。三人ともよく似ていますね。このめがねをかけている人がお兄さんですか。',
        id: 'Wah, ini foto saudara-saudaramu ya? Kalian bertiga sangat mirip. Orang yang memakai kacamata ini kakak laki-lakimu?',
      },
      {
        speaker: 'B',
        jp: 'ええ、そうです。兄は私より三つ年上です。',
        id: 'Ya, benar. Kakak saya tiga tahun lebih tua dari saya.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、いちばん背が高い人はお兄さんじゃないんですね。',
        id: 'Kalau begitu, orang yang paling tinggi itu bukan kakakmu ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、いちばん背が高いのが弟のゆうたです。まだ高校生ですが、バスケットボールをしているんです。',
        id: 'Ya, yang paling tinggi itu adik saya, Yuta. Masih anak SMA, tapi dia main bola basket.',
      },
    ],
    questionJp: '弟のゆうたさんはどの人ですか。',
    questionId: 'Yang mana adik laki-laki bernama Yuta?',
    options: [
      'いちばん背が高い人',
      'めがねをかけている人',
      'いちばん背が低い人',
      'いちばん年が上の人',
    ],
    optionsId: [
      'Orang yang paling tinggi',
      'Orang yang memakai kacamata',
      'Orang yang paling pendek',
      'Orang yang paling tua',
    ],
    answerIdx: 0,
    exp: 'Orang yang memakai kacamata adalah kakak laki-lakinya yang paling tua. B menegaskan bahwa adiknya, Yuta, adalah orang yang paling tinggi (いちばん背が高い人).',
    level: 'hard',
  },
  {
    title: 'Syarat Mengembalikan Sepeda Rekan Kerja',
    situation:
      'Di kantor, seorang karyawan laki-laki (A) ingin meminjam sepeda rekan kerja perempuannya (B).',
    lines: [
      {
        speaker: 'A',
        jp: '渡辺さん、ちょっと郵便局と銀行へ行きたいんですが、自転車を貸してくれませんか。',
        id: 'Watanabe-san, saya mau pergi sebentar ke kantor pos dan bank, bolehkah saya meminjam sepeda Anda?',
      },
      {
        speaker: 'B',
        jp: 'いいですよ。今、3時ですね。どのくらいかかりますか。',
        id: 'Boleh saja. Sekarang jam 3 ya. Kira-kira butuh berapa lama?',
      },
      {
        speaker: 'A',
        jp: '1時間くらいで戻ります。5時までには必ず返します。',
        id: 'Sekitar 1 jam saya kembali. Paling lambat jam 5 pasti saya kembalikan.',
      },
      {
        speaker: 'B',
        jp: 'すみません、私は5時に子どもを迎えに出たいんです。ですから、4時半までに返してもらえますか。',
        id: 'Maaf, jam 5 saya harus keluar menjemput anak saya. Jadi, bisakah dikembalikan paling lambat jam 4:30?',
      },
      {
        speaker: 'A',
        jp: 'あ、わかりました。急いで行ってきます。',
        id: 'Oh, baiklah. Saya akan pergi dengan cepat.',
      },
    ],
    questionJp: '男の人は何時までに自転車を返さなければなりませんか。',
    questionId: 'Paling lambat jam berapa si laki-laki harus mengembalikan sepeda?',
    options: ['3時まで', '5時まで', '4時半まで', '5時半まで'],
    optionsId: [
      'Sampai jam 3',
      'Sampai jam 5',
      'Sampai jam 4:30',
      'Sampai jam 5:30',
    ],
    answerIdx: 2,
    exp: 'A awalnya berniat mengembalikan sebelum jam 5, tetapi B harus keluar menjemput anaknya tepat jam 5, sehingga B meminta sepeda dikembalikan paling lambat jam 4:30 (4時半まで).',
    level: 'hard',
  },
  {
    title: 'Cara Mengumpulkan Laporan kepada Profesor',
    situation:
      'Mahasiswa laki-laki (A) dan mahasiswi (B) membicarakan cara menyerahkan tugas kepada Profesor Yamada.',
    lines: [
      {
        speaker: 'A',
        jp: 'レポートがやっと終わったよ。明日、山田先生の部屋へ持って行こうか。',
        id: 'Laporannya akhirnya selesai. Besok kita bawa ke ruang Profesor Yamada?',
      },
      {
        speaker: 'B',
        jp: 'あ、山田先生は明日、別の大学で会議があるから学校へ来ないって言っていたよ。',
        id: 'Oh, Profesor Yamada bilang besok ada rapat di universitas lain jadi tidak datang ke kampus.',
      },
      {
        speaker: 'A',
        jp: 'えっ、そうなの？じゃあ、先生の家へ持って行く？それとも郵便で送る？',
        id: 'Eh, benarkah? Kalau begitu, kita bawa ke rumah beliau? Atau kirim lewat pos?',
      },
      {
        speaker: 'B',
        jp: '先生は今日中にメールで送ってくださいと言っていたから、パソコンから送ろうよ。',
        id: 'Beliau bilang tolong kirim lewat email hari ini juga, jadi ayo kirim dari komputer saja.',
      },
      {
        speaker: 'A',
        jp: 'そうか、よかった。じゃあ今からすぐ送るね。',
        id: 'Oh begitu, syukurlah. Kalau begitu aku kirim sekarang juga ya.',
      },
    ],
    questionJp: '二人はどうやってレポートを出しますか。',
    questionId: 'Bagaimana mereka berdua akan mengumpulkan laporan?',
    options: [
      '明日、先生の部屋へ持って行く',
      '今日、メールで送る',
      '先生の家へ持って行く',
      '郵便で送る',
    ],
    optionsId: [
      'Besok dibawa ke ruang guru',
      'Hari ini dikirim lewat email',
      'Dibawa ke rumah guru',
      'Dikirim lewat pos',
    ],
    answerIdx: 1,
    exp: 'Karena besok Profesor Yamada tidak datang ke kampus dan beliau meminta laporan dikirim melalui email hari ini juga, mereka memutuskan mengirimnya hari ini lewat email (今日、メールで送る).',
    level: 'hard',
  },
  {
    title: 'Pekerjaan Ayah Teman Sekelas Sekarang',
    situation:
      'Siswa laki-laki (A) dan siswi (B) mengobrol tentang pekerjaan orang tua mereka saat jam istirahat.',
    lines: [
      {
        speaker: 'A',
        jp: '中村さんのお父さんは、たしか警察官ですよね。',
        id: 'Ayah Nakamura-san kalau tidak salah polisi, ya?',
      },
      {
        speaker: 'B',
        jp: 'ええ、3年前までは警察官でした。でも、もう仕事をやめたんです。',
        id: 'Ya, sampai 3 tahun yang lalu beliau memang polisi. Tapi beliau sudah berhenti dari pekerjaan itu.',
      },
      {
        speaker: 'A',
        jp: 'そうなんですか。今はうちでゆっくりしていますか。',
        id: 'Begitu ya. Sekarang sedang bersantai di rumah?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、料理が好きですから、母と一緒に小さいパン屋を始めました。毎日楽しそうですよ。',
        id: 'Tidak, karena suka memasak, beliau membuka toko roti kecil bersama ibu saya. Setiap hari terlihat senang lho.',
      },
    ],
    questionJp: '女の人の父は今、何の仕事をしていますか。',
    questionId: 'Apa pekerjaan ayah si perempuan sekarang?',
    options: ['パン屋の仕事', '警察官', '学校の先生', '医者'],
    optionsId: [
      'Pekerjaan toko roti',
      'Polisi',
      'Guru sekolah',
      'Dokter',
    ],
    answerIdx: 0,
    exp: 'Ayah B memang polisi sampai 3 tahun yang lalu, tetapi sekarang sudah berhenti dan membuka toko roti kecil bersama ibunya (パン屋の仕事).',
    level: 'hard',
  },
  {
    title: 'Pembagian Tugas Persiapan Pesta Rumah',
    situation:
      'Karyawan laki-laki (A) dan rekan kerja perempuannya (B) membagi tugas sebelum mengundang teman-teman kantor ke rumah A.',
    lines: [
      {
        speaker: 'A',
        jp: '日曜日のパーティー、みんな来るって。僕がカレーを作るから、野菜と肉は土曜日に買っておくよ。',
        id: 'Pesta hari Minggu katanya semua akan datang. Karena aku yang masak kari, sayur dan daging akan kubeli hari Sabtu.',
      },
      {
        speaker: 'B',
        jp: 'ありがとう。じゃあ、私は何を手伝おうか。部屋の掃除をしようか。',
        id: 'Terima kasih. Kalau begitu aku bantu apa ya? Mau kubantu bersihkan kamar?',
      },
      {
        speaker: 'A',
        jp: '掃除は大丈夫。飲み物とケーキを買ってきてくれると助かるんだけど。',
        id: 'Bersih-bersih tidak usah. Aku sangat terbantu kalau kamu bisa membelikan minuman dan kue.',
      },
      {
        speaker: 'B',
        jp: 'わかった、日曜日の朝に駅前のスーパーで買って行くね。お皿やコップはある？',
        id: 'Mengerti, Minggu pagi akan kubeli di supermarket depan stasiun. Piring dan gelas ada?',
      },
      {
        speaker: 'A',
        jp: 'うん、うちにたくさんあるから買わなくていいよ。',
        id: 'Ya, di rumahku ada banyak jadi tidak perlu beli.',
      },
    ],
    questionJp: '女の人はパーティーの前に何を買いますか。',
    questionId: 'Apa yang akan dibeli si perempuan sebelum pesta?',
    options: [
      '野菜と肉',
      'お皿とコップ',
      '飲み物とケーキ',
      '花と飲み物',
    ],
    optionsId: [
      'Sayur dan daging',
      'Piring dan gelas',
      'Minuman dan kue',
      'Bunga dan minuman',
    ],
    answerIdx: 2,
    exp: 'Sayur dan daging dibeli oleh A, piring dan gelas sudah tersedia di rumah A. Tugas B sebelum pesta adalah membeli minuman dan kue (飲み物とケーキ).',
    level: 'hard',
  },
  {
    title: 'Petunjuk Jalan ke Apartemen Baru Teman',
    situation:
      'Laki-laki (A) menelepon teman perempuannya (B) karena bingung mencari gedung apartemen baru B.',
    lines: [
      {
        speaker: 'A',
        jp: 'もしもし、佐藤さん？今、駅の東口に着いたんだけど、アパートはどこ？',
        id: 'Halo, Sato-san? Aku baru sampai di pintu timur stasiun, apartemenmu di mana?',
      },
      {
        speaker: 'B',
        jp: '東口からまっすぐ行くと、右に大きい銀行があるでしょう。そこを過ぎて、次の郵便局の角を左に曲がって。',
        id: 'Kalau jalan lurus dari pintu timur, di sebelah kanan ada bank besar kan. Lewati itu, lalu di sudut kantor pos berikutnya belok kiri.',
      },
      {
        speaker: 'A',
        jp: '郵便局のすぐとなりの建物？',
        id: 'Gedung tepat di sebelah kantor pos?',
      },
      {
        speaker: 'B',
        jp: 'ううん、そこは喫茶店。その次、二つ目の白い建物が私のアパートよ。',
        id: 'Bukan, itu kafe. Setelahnya, gedung putih yang kedua adalah apartemenku.',
      },
      {
        speaker: 'A',
        jp: 'わかった！すぐ行くね。',
        id: 'Mengerti! Aku segera ke sana.',
      },
    ],
    questionJp: '女の人のアパートはどこにありますか。',
    questionId: 'Di mana letak apartemen si perempuan?',
    options: [
      '銀行のとなり',
      '郵便局の角を左に曲がって二つ目の建物',
      '郵便局のすぐとなりの建物',
      '郵便局の角を右に曲がったところ',
    ],
    optionsId: [
      'Di sebelah bank',
      'Setelah belok kiri di sudut kantor pos, gedung kedua',
      'Gedung tepat di sebelah kantor pos',
      'Setelah belok kanan di sudut kantor pos',
    ],
    answerIdx: 1,
    exp: 'B menjelaskan untuk belok kiri di sudut kantor pos; gedung pertama di sebelahnya adalah kafe, sedangkan apartemennya adalah gedung putih yang kedua (郵便局の角を左に曲がって二つ目の建物).',
    level: 'hard',
  },
  {
    title: 'Perubahan Orang yang Menjemput Nenek',
    situation:
      'Ibu (A) dan anak laki-lakinya (B) berdiskusi di rumah tentang siapa yang akan menjemput nenek di stasiun.',
    lines: [
      {
        speaker: 'A',
        jp: '困ったわ。今日、おばあさんを駅へ迎えに行くはずだったお父さん、急に会社で残業になったんですって。',
        id: 'Gawat nih. Ayah yang seharusnya menjemput nenek di stasiun hari ini katanya mendadak lembur di kantor.',
      },
      {
        speaker: 'B',
        jp: 'えっ、じゃあお母さんが車で行くの？',
        id: 'Eh, kalau begitu ibu yang pergi naik mobil?',
      },
      {
        speaker: 'A',
        jp: 'それが、朝から少し頭が痛くて運転できないのよ。お姉ちゃんもアルバイトだし。',
        id: 'Masalahnya, sejak pagi kepala ibu agak sakit jadi tidak bisa menyetir. Kakakmu juga sedang kerja paruh waktu.',
      },
      {
        speaker: 'B',
        jp: 'わかったよ、じゃあ僕が行くよ。バスで駅へ行って、帰りは荷物が多いからタクシーでおばあさんと帰ってくるよ。',
        id: 'Baiklah, kalau begitu aku saja yang pergi. Aku naik bus ke stasiun, lalu pulangnya karena barangnya banyak aku pulang naik taksi bersama nenek.',
      },
    ],
    questionJp: 'だれがおばあさんを駅へ迎えに行きますか。',
    questionId: 'Siapa yang akan pergi menjemput nenek ke stasiun?',
    options: ['お父さん', 'お母さん', 'お姉さん', '男の人'],
    optionsId: ['Ayah', 'Ibu', 'Kakak perempuan', 'Si laki-laki'],
    answerIdx: 3,
    exp: 'Ayah mendadak lembur, ibu sakit kepala sehingga tidak bisa menyetir, dan kakak perempuan sedang kerja paruh waktu. Akhirnya si anak laki-laki (男の人) yang pergi menjemput nenek.',
    level: 'hard',
  },
  {
    title: 'Memilih Restoran untuk Menyambut Rekan Baru',
    situation:
      'Dua karyawan, laki-laki (A) dan perempuan (B), memilih tempat makan siang untuk menyambut rekan baru mereka, Budi.',
    lines: [
      {
        speaker: 'A',
        jp: '明日、新しい社員のブディさんとみんなでお昼を食べますが、どの店がいいでしょうか。八人で行きます。',
        id: 'Besok kita makan siang bersama karyawan baru Budi-san, restoran mana ya yang cocok? Kita pergi berdelapan.',
      },
      {
        speaker: 'B',
        jp: '駅前のラーメン屋は安くておいしいですが、ブディさんは豚肉が食べられませんよ。',
        id: 'Kedai ramen depan stasiun murah dan enak, tapi Budi-san tidak bisa makan daging babi lho.',
      },
      {
        speaker: 'A',
        jp: 'そうですね。じゃあ、2階の喫茶店はどうですか。',
        id: 'Benar juga. Kalau begitu bagaimana kafe di lantai 2?',
      },
      {
        speaker: 'B',
        jp: 'あそこは狭くて八人は入れません。すし屋はちょっと高いですし、となりの和食のレストランはどうですか。広くて焼き魚がおいしいですよ。',
        id: 'Di sana sempit dan tidak muat untuk delapan orang. Restoran sushi agak mahal juga, bagaimana restoran masakan Jepang di sebelah? Luas dan ikan bakarnya enak lho.',
      },
      {
        speaker: 'A',
        jp: 'いいですね！すぐ予約します。',
        id: 'Bagus sekali! Saya segera reservasi.',
      },
    ],
    questionJp: '二人はどの店に決めますか。',
    questionId: 'Restoran mana yang mereka pilih?',
    options: [
      '駅前のラーメン屋',
      'すし屋',
      '和食のレストラン',
      '2階の喫茶店',
    ],
    optionsId: [
      'Kedai ramen depan stasiun',
      'Restoran sushi',
      'Restoran masakan Jepang',
      'Kafe di lantai 2',
    ],
    answerIdx: 2,
    exp: 'Kedai ramen ada daging babi, kafe di lantai 2 terlalu sempit untuk 8 orang, dan restoran sushi mahal. Akhirnya mereka memilih restoran masakan Jepang (和食のレストラン) yang luas dan punya menu ikan bakar.',
    level: 'hard',
  },
  {
    title: 'Pemberi Oleh-Oleh Teh Hijau di Kantor',
    situation:
      'Di kantor, seorang karyawan laki-laki (A) melihat kotak teh hijau di meja rekan perempuannya (B).',
    lines: [
      {
        speaker: 'A',
        jp: '林さん、きれいな箱ですね。京都の緑茶ですか。旅行へ行ったんですか。',
        id: 'Hayashi-san, kotaknya bagus ya. Teh hijau dari Kyoto? Apakah Anda baru pergi berwisata?',
      },
      {
        speaker: 'B',
        jp: 'いえ、私は行っていません。昨日、出張で京都へ行った佐藤さんがみんなのために買ってきてくれたんです。',
        id: 'Tidak, bukan saya yang pergi. Kemarin Sato-san yang pergi dinas ke Kyoto membelikannya untuk semua orang.',
      },
      {
        speaker: 'A',
        jp: 'そうなんですか。林さんは先週、佐藤さんにチョコレートをあげていましたよね。',
        id: 'Begitu ya. Minggu lalu Hayashi-san juga memberi cokelat kepada Sato-san, kan?',
      },
      {
        speaker: 'B',
        jp: 'ええ。佐藤さんは今、部長と会議中ですから、あとでみんなに配ってくださいと私に頼んだんです。',
        id: 'Ya. Sato-san sekarang sedang rapat dengan kepala bagian, jadi beliau meminta saya membagikannya ke semua orang nanti.',
      },
    ],
    questionJp: '緑茶はだれが買ってきましたか。',
    questionId: 'Siapa yang membeli dan membawa teh hijau tersebut?',
    options: ['佐藤さん', '林さん', '男の人', '部長'],
    optionsId: ['Sato-san', 'Hayashi-san', 'Si laki-laki', 'Kepala bagian'],
    answerIdx: 0,
    exp: 'Hayashi-san (B) hanya diminta membagikannya karena Sato-san sedang rapat. Orang yang membeli dan membawa teh hijau dari Kyoto adalah Sato-san (佐藤さん).',
    level: 'hard',
  },
  {
    title: 'Alasan Rekan Kerja Pindah Apartemen',
    situation:
      'Perempuan (A) bertanya kepada rekan kerja laki-lakinya (B) tentang rencana kepindahan apartemennya.',
    lines: [
      {
        speaker: 'A',
        jp: '高橋さん、来月引っ越しをするそうですね。今の部屋は駅から遠いですか。',
        id: 'Takahashi-san, kabarnya bulan depan Anda akan pindah rumah ya. Apakah kamar sekarang jauh dari stasiun?',
      },
      {
        speaker: 'B',
        jp: 'いえ、歩いて5分ですからとても便利です。部屋も広いし、家賃も安いですよ。',
        id: 'Tidak, jalan kaki 5 menit jadi sangat praktis. Kamarnya juga luas dan uang sewanya murah lho.',
      },
      {
        speaker: 'A',
        jp: 'えっ、そんなにいい部屋なのに、どうして引っ越すんですか。',
        id: 'Eh, padahal kamarnya sebagus itu, kenapa pindah?',
      },
      {
        speaker: 'B',
        jp: 'アパートの前に大きい道があって、夜も車がたくさん通るんです。うるさくてよく眠れないんですよ。',
        id: 'Di depan apartemen ada jalan besar, jadi malam pun banyak mobil lewat. Berisik sekali sampai saya tidak bisa tidur nyenyak.',
      },
    ],
    questionJp: '男の人はどうして引っ越しをしますか。',
    questionId: 'Mengapa si laki-laki pindah rumah?',
    options: [
      '駅から遠いから',
      '家賃が高いから',
      '部屋がせまいから',
      '夜、外がうるさいから',
    ],
    optionsId: [
      'Karena jauh dari stasiun',
      'Karena uang sewanya mahal',
      'Karena kamarnya sempit',
      'Karena malam hari di luar berisik',
    ],
    answerIdx: 3,
    exp: 'Apartemennya dekat stasiun, luas, dan murah. Satu-satunya alasan ia pindah adalah jalan besar di depannya sangat berisik pada malam hari sehingga ia sulit tidur (夜、外がうるさいから).',
    level: 'hard',
  },
  {
    title: 'Membuat Janji dengan Dokter Gigi Kenalan',
    situation:
      'Laki-laki (A) memperkenalkan klinik dokter gigi milik temannya kepada teman perempuannya (B).',
    lines: [
      {
        speaker: 'A',
        jp: '歯が痛いんですか。僕の友だちが駅前の歯医者で働いていますよ。紹介しましょうか。',
        id: 'Gigimu sakit ya? Temanku bekerja di klinik dokter gigi depan stasiun lho. Mau kuperkenalkan?',
      },
      {
        speaker: 'B',
        jp: 'ぜひお願いします！いつ開いていますか。私は月曜から木曜までは夕方5時まで仕事があるんです。',
        id: 'Tolong sekali! Bukanya kapan saja? Aku dari Senin sampai Kamis ada kerja sampai jam 5 sore.',
      },
      {
        speaker: 'A',
        jp: '水曜と日曜は休みで、木曜は午前中だけだよ。金曜は夕方6時まで開いているけど、行ける？',
        id: 'Hari Rabu dan Minggu tutup, lalu Kamis hanya buka pagi saja. Hari Jumat buka sampai jam 6 sore, bisa pergi?',
      },
      {
        speaker: 'B',
        jp: '金曜は仕事が3時に終わりますから、金曜日の午後に行きます！',
        id: 'Hari Jumat kerjaku selesai jam 3, jadi aku akan pergi Jumat sore!',
      },
    ],
    questionJp: '女の人はいつ歯医者へ行きますか。',
    questionId: 'Kapan si perempuan akan pergi ke dokter gigi?',
    options: [
      '水曜日の午後',
      '金曜日の午後',
      '木曜日の夕方',
      '日曜日の午前',
    ],
    optionsId: ['Rabu sore', 'Jumat sore', 'Kamis petang', 'Minggu pagi'],
    answerIdx: 1,
    exp: 'Rabu dan Minggu klinik tutup, Kamis hanya buka pagi sementara B bekerja sampai jam 5. Karena Jumat B pulang kerja jam 3 dan klinik buka sampai jam 6, ia memilih pergi Jumat sore (金曜日の午後).',
    level: 'hard',
  },
  {
    title: 'Mencari Orang yang Mengajari Bahasa Inggris',
    situation:
      'Laki-laki (A) meminta bantuan rekan perempuannya (B) untuk mencari guru percakapan bahasa Inggris.',
    lines: [
      {
        speaker: 'A',
        jp: '来月から外国の会社と仕事をするんです。英語を練習したいんですが、吉田さん、教えてくれませんか。',
        id: 'Mulai bulan depan saya akan bekerja dengan perusahaan luar negeri. Saya ingin latihan bahasa Inggris, Yoshida-san maukah mengajari saya?',
      },
      {
        speaker: 'B',
        jp: 'すみません、今月は新しい仕事で毎日遅いんです。あ、私の弟は大学で英語を勉強していますよ。',
        id: 'Maaf, bulan ini saya setiap hari pulang malam karena pekerjaan baru. Oh, adik laki-laki saya kuliah jurusan bahasa Inggris lho.',
      },
      {
        speaker: 'A',
        jp: '本当ですか！お願いできますか。',
        id: 'Benarkah! Bisakah saya minta tolong padanya?',
      },
      {
        speaker: 'B',
        jp: 'あ、ごめんなさい。弟は今月ずっと国へ帰っているんでした。じゃあ、同じテニス部のミラーさんを紹介しますよ。英語の先生なんです。',
        id: 'Oh, maaf. Saya lupa, adik saya bulan ini pulang kampung terus. Kalau begitu, saya perkenalkan Miller-san dari klub tenis yang sama. Beliau guru bahasa Inggris.',
      },
      {
        speaker: 'A',
        jp: 'わあ、助かります！よろしくお願いします。',
        id: 'Wah, sangat terbantu! Mohon bantuannya ya.',
      },
    ],
    questionJp: 'だれが男の人に英語を教えますか。',
    questionId: 'Siapa yang akan mengajari si laki-laki bahasa Inggris?',
    options: [
      '吉田さん',
      '吉田さんの弟',
      'テニス部のミラーさん',
      '会社の上司',
    ],
    optionsId: [
      'Yoshida-san',
      'Adik laki-laki Yoshida-san',
      'Miller-san dari klub tenis',
      'Atasan di perusahaan',
    ],
    answerIdx: 2,
    exp: 'Yoshida-san (B) sibuk pulang malam, sedangkan adiknya sedang pulang kampung sepanjang bulan ini. Akhirnya B memperkenalkan Miller-san dari klub tenis (テニス部のミラーさん) yang merupakan guru bahasa Inggris.',
    level: 'hard',
  },
  {
    title: 'Rencana Cadangan Acara Barbeku Keluarga',
    situation:
      'Laki-laki (A) mengundang teman perempuannya (B) ke acara barbeku bersama keluarganya di taman.',
    lines: [
      {
        speaker: 'A',
        jp: '今度の日曜日、うちの家族と公園でバーベキューをするんですが、アンナさんも来ませんか。',
        id: 'Hari Minggu ini keluarga saya akan mengadakan barbeku di taman, Anna-san mau ikut datang?',
      },
      {
        speaker: 'B',
        jp: 'わあ、うれしいです！食べ物や飲み物を持って行ったほうがいいですか。',
        id: 'Wah, senangnya! Apakah sebaiknya saya membawa makanan atau minuman?',
      },
      {
        speaker: 'A',
        jp: '肉も飲み物も父が全部用意しますから、いりませんよ。あ、でも公園は暑いので帽子を持って来てください。',
        id: 'Daging dan minuman semuanya disiapkan oleh ayah saya, jadi tidak perlu. Oh, tapi di taman panas jadi tolong bawa topi ya.',
      },
      {
        speaker: 'B',
        jp: 'わかりました。もし日曜日が雨だったら、やめますか。',
        id: 'Baiklah. Kalau hari Minggu hujan, apakah dibatalkan?',
      },
      {
        speaker: 'A',
        jp: 'いいえ、雨が降ったら公園はやめて、僕の家でパーティーをしますから来てくださいね。',
        id: 'Tidak, kalau turun hujan kita batal ke taman dan mengadakan pesta di rumah saya, jadi tetap datang ya.',
      },
    ],
    questionJp: '日曜日に雨が降ったら、どうしますか。',
    questionId: 'Jika hari Minggu turun hujan, apa yang akan mereka lakukan?',
    options: [
      'バーベキューをやめる',
      '男の人の家でパーティーをする',
      '次の日曜日にする',
      '駅前のレストランへ行く',
    ],
    optionsId: [
      'Membatalkan barbeku',
      'Mengadakan pesta di rumah si laki-laki',
      'Memindahnya ke hari Minggu depan',
      'Pergi ke restoran di depan stasiun',
    ],
    answerIdx: 1,
    exp: 'A menegaskan bahwa jika turun hujan acaranya tidak dibatalkan, melainkan batal ke taman dan dipindah menjadi pesta di rumah A (男の人の家でパーティーをする).',
    level: 'hard',
  },
];
