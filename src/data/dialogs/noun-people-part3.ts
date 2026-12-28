import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_PEOPLE_PART3: QuizDialogRaw[] = [
  // =========================================================================
  // 10 MEDIUM DIALOGS (6-7 lines, JLPT N5 mid-level grammar)
  // =========================================================================
  {
    title: 'Menjemput Ayah di Bandara',
    lines: [
      { speaker: 'A', jp: '明日、空港へ 行くんですか。旅行ですか。', id: 'Besok mau pergi ke bandara ya? Mau berwisata?' },
      { speaker: 'B', jp: 'いいえ、出張から 帰る 父を 迎えに 行きます。', id: 'Tidak, saya mau menjemput ayah yang pulang dari perjalanan dinas.' },
      { speaker: 'A', jp: 'そうですか。___1___ は よく 外国へ 行くんですか。', id: 'Begitu ya. Apakah ayahmu sering pergi ke luar negeri?' },
      { speaker: 'B', jp: 'ええ、貿易の ___2___ ですから、月に 一回 ぐらい 出張が あります。', id: 'Ya, karena beliau karyawan perusahaan perdagangan, ada perjalanan dinas sekitar sebulan sekali.' },
      { speaker: 'A', jp: '大変ですね。何時 ごろ 空港に 着きますか。', id: 'Pasti berat ya. Sekitar jam berapa tiba di bandara?' },
      { speaker: 'B', jp: '午後 三時です。よかったら、帰りに 喫茶店で お茶を 飲み ___3___。', id: 'Jam tiga sore. Kalau berkenan, sepulang dari sana maukah minum teh di kafe?' }
    ],
    answers: ['お父さん', '会社員', 'ませんか'],
    distractors: ['父', '警察官', 'ました'],
    exp: '(1) Menyebut ayah orang lain memakai お父さん (bukan 父 yang untuk ayah sendiri). (2) 会社員 (かいしゃいん) = karyawan perusahaan (sesuai 出張 perjalanan dinas). (3) Ajakan sopan "maukah minum ...?" memakai ～ませんか.',
    level: 'medium',
  },
  {
    title: 'Belanja Oleh-oleh bersama Adik Perempuan',
    lines: [
      { speaker: 'A', jp: 'いらっしゃいませ。何か お探しですか。', id: 'Selamat datang. Sedang mencari sesuatu?' },
      { speaker: 'B', jp: 'はい、国に いる ___1___ に おみやげを 買いたいんです。', id: 'Ya, saya ingin membeli oleh-oleh untuk adik perempuan saya yang ada di kampung halaman.' },
      { speaker: 'A', jp: '妹さんは 何歳ですか。どんな 物が 好きですか。', id: 'Adik perempuan Anda umur berapa? Suka barang yang seperti apa?' },
      { speaker: 'B', jp: '十五歳です。かわいい ハンカチか、小さい かばんが ほしいと 言っていました。', id: 'Umur 15 tahun. Dia bilang ingin saputangan yang lucu atau tas kecil.' },
      { speaker: 'A', jp: 'それなら、こちらの 赤い ハンカチは いかがですか。若い 女の 人に 人気ですよ。', id: 'Kalau begitu, bagaimana dengan saputangan merah ini? Populer di kalangan perempuan muda lho.' },
      { speaker: 'B', jp: 'わあ、素敵ですね！ すみません、___2___ さん、これを 二枚 ___3___。', id: 'Wah, bagus sekali! Permisi, pegawai toko, tolong dua lembar yang ini.' }
    ],
    answers: ['妹', '店員', 'ください'],
    distractors: ['弟', '医者', 'います'],
    exp: '(1) 妹 (いもうと) = adik perempuan sendiri (ditegaskan oleh lawan bicara dengan 妹さん). (2) 店員さん (てんいんさん) = panggilan untuk pegawai toko. (3) Meminta/membeli barang memakai ～をください.',
    level: 'medium',
  },
  {
    title: 'Klub Musik Mahasiswa',
    lines: [
      { speaker: 'A', jp: '高橋さんは 大学で 何か サークルに 入っていますか。', id: 'Takahashi, apakah kamu ikut klub di universitas?' },
      { speaker: 'B', jp: 'はい、音楽の サークルに 入っています。___1___ が 三十人 ぐらい いますよ。', id: 'Ya, saya ikut klub musik. Ada sekitar tiga puluh mahasiswa lho.' },
      { speaker: 'A', jp: 'にぎやかですね！ 高橋さんは どの 楽器を 弾いていますか。', id: 'Ramai sekali ya! Takahashi memainkan alat musik apa?' },
      { speaker: 'B', jp: '私は ギターです。友達の けんたさんは ピアノを 弾いています。', id: 'Saya gitar. Teman saya, Kenta, bermain piano.' },
      { speaker: 'A', jp: 'けんたさんも 同じ 大学ですか。', id: 'Apakah Kenta juga dari universitas yang sama?' },
      { speaker: 'B', jp: 'はい。___2___ は 私より ずっと 音楽が 上手なんですよ。', id: 'Ya. Dia (laki-laki) jauh lebih pandai bermusik daripada saya lho.' },
      { speaker: 'A', jp: 'すごいですね。今度の 土曜日、一緒に 練習を 見に 行き ___3___。', id: 'Hebat ya. Sabtu ini ayo pergi melihat latihannya bersama.' }
    ],
    answers: ['学生', '彼', 'ましょう'],
    distractors: ['生徒', '彼女', 'ません'],
    exp: '(1) 学生 (がくせい) = mahasiswa (sesuai konteks 大学). (2) 彼 (かれ) = dia (laki-laki), merujuk pada けんたさん. (3) Ajakan "ayo pergi melihat" memakai ～ましょう.',
    level: 'medium',
  },
  {
    title: 'Rencana Makan Malam Keluarga',
    lines: [
      { speaker: 'A', jp: '来週の 日曜日は どんな 予定が ありますか。', id: 'Minggu depan hari Minggu ada rencana apa?' },
      { speaker: 'B', jp: '結婚記念日 ですから、___1___ と レストランで 晩ご飯を 食べます。', id: 'Karena hari ulang tahun pernikahan, saya akan makan malam di restoran bersama kedua orang tua.' },
      { speaker: 'A', jp: 'わあ、いいですね！ どんな 料理を 食べるんですか。', id: 'Wah, bagus sekali! Mau makan masakan apa?' },
      { speaker: 'B', jp: '父は 日本料理が 好きですが、母は イタリア料理を 食べ ___2___ と 言っています。', id: 'Ayah suka masakan Jepang, tetapi ibu bilang ingin makan masakan Italia.' },
      { speaker: 'A', jp: 'どちらに するか 迷いますね。駅の 近くに おいしい イタリア料理の 店が ありますよ。', id: 'Bingung ya mau pilih yang mana. Di dekat stasiun ada restoran Italia yang enak lho.' },
      { speaker: 'B', jp: '本当ですか。場所も 便利 ___3___、今晩 家族 みんなで 相談して みます。', id: 'Benarkah? Karena tempatnya juga praktis, malam ini saya coba berdiskusi dengan seluruh keluarga.' }
    ],
    answers: ['両親', 'たい', 'ですから'],
    distractors: ['兄弟', 'ほしい', 'まで'],
    exp: '(1) 両親 (りょうしん) = kedua orang tua (sesuai konteks 結婚記念日 serta 父 dan 母). (2) Menyatakan keinginan melakukan kata kerja (ingin makan) memakai 食べたい. (3) ですから = karena (kata sifat な 便利 + ですから).',
    level: 'medium',
  },
  {
    title: 'Mengunjungi Rumah Sakit Anak',
    lines: [
      { speaker: 'A', jp: '鈴木さん、昨日 会社を 休みましたね。どこか 悪いんですか。', id: 'Suzuki, kemarin libur kerja ya. Apakah ada bagian tubuh yang sakit?' },
      { speaker: 'B', jp: 'いいえ、私は 元気ですが、五歳の ___1___ が 急に 熱を 出したんです。', id: 'Tidak, saya sehat, tapi anak saya yang berumur lima tahun tiba-tiba demam.' },
      { speaker: 'A', jp: 'それは 心配ですね。すぐ 病院へ 連れて 行きましたか。', id: 'Itu mengkhawatirkan ya. Apakah langsung dibawa ke rumah sakit?' },
      { speaker: 'B', jp: 'はい、午前中に 小児科の ___2___ に 見てもらいました。', id: 'Ya, pagi harinya sudah diperiksa oleh dokter spesialis anak.' },
      { speaker: 'A', jp: '今は どうですか。熱は 下がりましたか。', id: 'Sekarang bagaimana? Apakah demamnya sudah turun?' },
      { speaker: 'B', jp: 'おかげさまで、今朝は 元気に 朝ご飯を 食べて ___3___。', id: 'Syukurlah, pagi ini dia sedang makan sarapan dengan semangat.' },
      { speaker: 'A', jp: '安心しました。今日も 早めに 帰って あげて ください。', id: 'Lega mendengarnya. Hari ini juga tolong pulang lebih awal untuknya ya.' }
    ],
    answers: ['子供', '医者', 'います'],
    distractors: ['大人', '店員', 'あります'],
    exp: '(1) 子供 (こども) = anak (sesuai 五歳 dan 小児科 dokter anak). (2) 医者 (いしゃ) = dokter. (3) Bentuk sedang berlangsung/keadaan memakai ～ています (食べています).',
    level: 'medium',
  },
  {
    title: 'Bertemu Guru Bahasa Jepang di Stasiun',
    lines: [
      { speaker: 'A', jp: 'あ、佐藤 ___1___！ おはようございます。', id: 'Oh, Sato-sensei! Selamat pagi.' },
      { speaker: 'B', jp: 'おはようございます、アリさん。早いですね。これから 学校ですか。', id: 'Selamat pagi, Ali. Pagi sekali ya. Mau ke sekolah sekarang?' },
      { speaker: 'A', jp: 'はい、図書館で 漢字の テストの 勉強を したいんです。', id: 'Ya, saya ingin belajar untuk ujian kanji di perpustakaan.' },
      { speaker: 'B', jp: 'えらいですね。他の ___2___ たちも もう 来ていますか。', id: 'Rajin sekali ya. Apakah mahasiswa asing lainnya juga sudah datang?' },
      { speaker: 'A', jp: 'はい、インドネシアと タイの 友達と 午前 八時に 駅の 前 ___3___ 会います。', id: 'Ya, saya akan bertemu teman dari Indonesia dan Thailand jam delapan pagi di depan stasiun.' },
      { speaker: 'B', jp: 'そうですか。テスト、がんばって くださいね。教室で 待っていますよ。', id: 'Begitu ya. Semangat ya untuk ujiannya. Saya tunggu di kelas.' }
    ],
    answers: ['先生', '留学生', 'で'],
    distractors: ['会社員', '警察官', 'を'],
    exp: '(1) 先生 (せんせい) = guru (panggilan murid kepada guru di sekolah). (2) 留学生 (りゅうがくせい) = pelajar asing (sesuai teman dari Indonesia dan Thailand). (3) Lokasi terjadinya aktivitas bertemu (会います) memakai partikel で.',
    level: 'medium',
  },
  {
    title: 'Membeli Kado untuk Pacar Perempuan',
    lines: [
      { speaker: 'A', jp: '来週、___1___ の 誕生日なんですが、何を あげたら いいでしょうか。', id: 'Minggu depan ulang tahun pacar perempuan saya, sebaiknya memberi apa ya?' },
      { speaker: 'B', jp: 'いいですね！ 彼女は どんな 物が 好きですか。', id: 'Bagus sekali! Dia (perempuan) suka barang yang seperti apa?' },
      { speaker: 'A', jp: '花や 甘い お菓子が 好きです。でも、何か ずっと 使える 物を あげたいです。', id: 'Dia suka bunga dan kue manis. Tapi saya ingin memberi barang yang bisa dipakai terus.' },
      { speaker: 'B', jp: 'それなら、時計や マフラーは どうですか。花 ___2___ 長く 使えますよ。', id: 'Kalau begitu, bagaimana dengan jam tangan atau syal? Bisa dipakai lebih lama daripada bunga lho.' },
      { speaker: 'A', jp: 'あ、マフラーは いいですね！ これから 寒く なりますから。', id: 'Oh, syal bagus juga! Karena sebentar lagi akan menjadi dingin.' },
      { speaker: 'B', jp: '今日の 午後、一緒に デパートへ 見に 行き ___3___。私も 手伝いますよ。', id: 'Siang ini ayo pergi melihat ke department store bersama. Saya juga bantu ya.' }
    ],
    answers: ['彼女', 'より', 'ましょう'],
    distractors: ['彼', 'から', 'ました'],
    exp: '(1) 彼女 (かのじょ) = pacar perempuan (ditegaskan oleh kalimat B). (2) より = daripada (membandingkan dengan bunga). (3) Ajakan "ayo pergi melihat" memakai ～ましょう.',
    level: 'medium',
  },
  {
    title: 'Adik Laki-laki yang Suka Berlari',
    lines: [
      { speaker: 'A', jp: '毎朝、公園で 走っている 男の 人は 田中さんの ___1___ ですか。', id: 'Laki-laki yang berlari setiap pagi di taman itu adik laki-lakimu, Tanaka?' },
      { speaker: 'B', jp: 'はい、そうです。高校の 陸上部で 毎日 練習して います。', id: 'Ya, benar. Dia berlatih setiap hari di klub atletik SMA.' },
      { speaker: 'A', jp: 'すごいですね！ 毎日 何キロ ぐらい 走っているんですか。', id: 'Hebat ya! Setiap hari berlari sekitar berapa kilometer?' },
      { speaker: 'B', jp: 'だいたい 五キロ ぐらいです。私 ___2___ ずっと 速く 走れますよ。', id: 'Kira-kira lima kilometer. Dia bisa berlari jauh lebih cepat daripada saya lho.' },
      { speaker: 'A', jp: 'お兄さんも スポーツを していますか。', id: 'Apakah kakak laki-lakinya juga berolahraga?' },
      { speaker: 'B', jp: 'いいえ、私は 走るのが 苦手ですから、家で 音楽を 聞いて ___3___。', id: 'Tidak, karena saya kurang pandai berlari, di rumah saya mendengarkan musik.' },
      { speaker: 'A', jp: '今度、弟さんの 大会が あったら、ぜひ 応援に 行きたいです。', id: 'Lain kali kalau ada lomba adikmu, saya benar-benar ingin datang mendukung.' }
    ],
    answers: ['弟さん', 'より', 'います'],
    distractors: ['お姉さん', 'まで', 'あります'],
    exp: '(1) Menyebut adik laki-laki orang lain memakai 弟さん (sesuai 男の人 dan 弟さんの大会). (2) より = daripada (perbandingan kecepatan berlari). (3) Kebiasaan/keadaan saat ini memakai ～ています (聞いています).',
    level: 'medium',
  },
  {
    title: 'Anak-anak dan Orang Dewasa di Perpustakaan',
    lines: [
      { speaker: 'A', jp: 'すみません、この 図書館で 絵本は どこに ありますか。', id: 'Permisi, di perpustakaan ini buku bergambar ada di mana?' },
      { speaker: 'B', jp: '絵本は 一階の 子供の コーナーに ありますよ。', id: 'Buku bergambar ada di sudut anak-anak di lantai satu lho.' },
      { speaker: 'A', jp: 'ありがとうございます。___1___ の 本は 二階ですか。', id: 'Terima kasih. Apakah buku untuk orang dewasa ada di lantai dua?' },
      { speaker: 'B', jp: 'はい、小説や 雑誌は 二階です。あちらの 階段を 使って ___2___。', id: 'Ya, novel dan majalah ada di lantai dua. Silakan gunakan tangga di sebelah sana.' },
      { speaker: 'A', jp: '本は 一人 何冊 まで 借りられますか。', id: 'Buku bisa dipinjam sampai berapa jilid per orang?' },
      { speaker: 'B', jp: '十冊 まで 借りられます。二週間 以内に 返して くださいね。今日は 雨 ___3___、濡れないように 気をつけて ください。', id: 'Bisa meminjam sampai sepuluh jilid. Tolong kembalikan dalam dua minggu ya. Karena hari ini hujan, hati-hati agar tidak basah.' }
    ],
    answers: ['大人', 'ください', 'ですから'],
    distractors: ['赤ちゃん', 'います', 'より'],
    exp: '(1) 大人 (おとな) = orang dewasa (pasangan 子供のコーナー). (2) Permintaan sopan "silakan gunakan" memakai ～てください. (3) ですから = karena (kata benda 雨 + ですから).',
    level: 'medium',
  },
  {
    title: 'Tersesat di Festival Kota',
    lines: [
      { speaker: 'A', jp: 'わあ、お祭りは 人が とても 多いですね！', id: 'Wah, di festival orangnya banyak sekali ya!' },
      { speaker: 'B', jp: '本当ですね。あ、待って ください。友達の けんじさんが いませんよ。', id: 'Benar sekali. Eh, tunggu sebentar. Teman kita, Kenji, tidak ada lho.' },
      { speaker: 'A', jp: 'えっ、さっき まで 後ろを 歩いて いましたよね。電話して みましょうか。', id: 'Hah, padahal sampai tadi dia berjalan di belakang kita ya. Coba kita telepon?' },
      { speaker: 'B', jp: '今 かけたんですけど、音が うるさくて 出ないみたいです。', id: 'Baru saja saya telepon, tapi sepertinya karena suaranya berisik dia tidak mengangkat.' },
      { speaker: 'A', jp: 'あそこに ___1___ が 立っていますよ。迷子センターの 場所を 聞いて みませんか。', id: 'Di sana ada polisi yang sedang berdiri lho. Maukah kita coba bertanya lokasi pusat orang hilang?' },
      { speaker: 'B', jp: 'いいですね。あの 人 ___2___ 聞いて、入口の 前で ___3___。', id: 'Bagus juga. Ayo bertanya kepada orang itu, lalu kita tunggu di depan pintu masuk.' }
    ],
    answers: ['警察官', 'に', '待ちましょう'],
    distractors: ['生徒', 'を', '待ちました'],
    exp: '(1) 警察官 (けいさつかん) = polisi (yang bertugas menjaga keamanan di festival). (2) Orang yang ditanyai memakai partikel に (あの人に聞いて). (3) Ajakan "ayo menunggu" memakai 待ちましょう.',
    level: 'medium',
  },

  // =========================================================================
  // 10 HARD DIALOGS (7-8 lines, upper-N5 grammar, cross-turn comprehension)
  // =========================================================================
  {
    title: 'Karyawan Baru yang Sibuk Lembur',
    lines: [
      { speaker: 'A', jp: 'お兄さんは 新しい 仕事に もう 慣れましたか。', id: 'Apakah kakak laki-lakimu sudah terbiasa dengan pekerjaan barunya?' },
      { speaker: 'B', jp: '少しずつ 慣れて きた みたいですが、___1___ に なってから とても 忙しそうです。', id: 'Sepertinya sedikit demi sedikit mulai terbiasa, tetapi sejak menjadi karyawan perusahaan dia terlihat sangat sibuk.' },
      { speaker: 'A', jp: '毎日 残業が あるんですか。大変ですね。', id: 'Apakah setiap hari ada lembur? Berat sekali ya.' },
      { speaker: 'B', jp: 'はい、今週は 大切な 会議が ある ___2___、夜 九時ごろ まで 会社に いるそうです。', id: 'Ya, karena minggu ini ada rapat penting, katanya dia berada di kantor sampai sekitar jam sembilan malam.' },
      { speaker: 'A', jp: '体、大丈夫ですか。ちゃんと ご飯を 食べて いますか。', id: 'Apakah tubuhnya baik-baik saja? Apakah dia makan dengan teratur?' },
      { speaker: 'B', jp: 'それが、家に 帰って から 料理する 時間が ないので、コンビニで 買う ことが 多いみたいです。', id: 'Nah itu dia, karena tidak ada waktu memasak setelah pulang ke rumah, sepertinya dia sering beli di minimarket.' },
      { speaker: 'A', jp: '週末は ゆっくり 休めると いいですね。', id: 'Semoga akhir pekan dia bisa beristirahat dengan santai ya.' },
      { speaker: 'B', jp: 'ええ、でも 土曜日も 資料の 準備を し ___3___ と 言っていました。体に 気をつけて ほしいと 思います。', id: 'Ya, tetapi dia bilang hari Sabtu pun harus menyiapkan dokumen. Saya berharap dia menjaga kesehatannya.' }
    ],
    answers: ['会社員', 'ので', 'なければなりません'],
    distractors: ['学生', 'けれど', 'てもいいです'],
    exp: '(1) 会社員 (かいしゃいん) = karyawan perusahaan (sesuai 残業, 会議, 会社). (2) ので = karena (menghubungkan alasan objektif adanya rapat penting dengan lembur). (3) ～なければなりません = harus (harus menyiapkan dokumen di hari Sabtu).',
    level: 'hard',
  },
  {
    title: 'Mengajak Mahasiswa Asing ke Rumah',
    lines: [
      { speaker: 'A', jp: '今度の 日曜日、大学の ___1___ を 家に 招待したいと 思っているんです。', id: 'Hari Minggu ini saya berencana ingin mengundang mahasiswa asing dari universitas ke rumah.' },
      { speaker: 'B', jp: 'わあ、いいですね！ どこの 国から 来た 人ですか。', id: 'Wah, bagus sekali! Orang yang datang dari negara mana?' },
      { speaker: 'A', jp: 'インドネシアの デウィさんです。まだ 日本人の 家に 行った ___2___ そうです。', id: 'Dewi dari Indonesia. Katanya dia belum pernah pergi ke rumah orang Jepang.' },
      { speaker: 'B', jp: 'それは きっと 喜びますよ！ どんな 料理を 作って あげるんですか。', id: 'Dia pasti akan senang sekali! Masakan apa yang mau dibuatkan untuknya?' },
      { speaker: 'A', jp: '母と 一緒に すしと 天ぷらを 作る 予定です。あ、豚肉は 食べられないので、気をつけます。', id: 'Rencananya saya akan membuat sushi dan tempura bersama ibu. Oh, karena dia tidak bisa makan daging babi, kami akan berhati-hati.' },
      { speaker: 'B', jp: 'とても 親切ですね。私も デウィさんに 会って みたいんですが、少し だけ 遊びに 行っ ___3___。', id: 'Baik hati sekali ya. Saya juga ingin bertemu Dewi, bolehkah saya ikut main sebentar saja?' },
      { speaker: 'A', jp: 'もちろんです！ 両親も 友達が 来て くれたら 嬉しいと 思いますよ。', id: 'Tentu saja! Menurut saya kedua orang tua juga akan senang kalau teman ikut datang.' },
      { speaker: 'B', jp: 'ありがとうございます！ じゃあ、おいしい ケーキを 買って 持って 行きますね。', id: 'Terima kasih! Kalau begitu saya akan membeli dan membawa kue yang enak ya.' }
    ],
    answers: ['留学生', 'ことがない', 'てもいいですか'],
    distractors: ['店員', 'ことがある', 'てはいけません'],
    exp: '(1) 留学生 (りゅうがくせい) = mahasiswa asing (sesuai インドネシアのデウィさん). (2) まだ～たことがない = belum pernah (karena ada kata まだ). (3) ～てもいいですか = meminta izin ("bolehkah saya ...?").',
    level: 'hard',
  },
  {
    title: 'Aturan di Ruang Tunggu Dokter',
    lines: [
      { speaker: 'A', jp: 'すみません、受付の 人に 聞いたんですが、診察まで あと 三十分 ぐらい かかるそうです。', id: 'Permisi, saya tadi bertanya pada petugas resepsionis, katanya sampai pemeriksaan butuh sekitar tiga puluh menit lagi.' },
      { speaker: 'B', jp: '今日は 患者さんが 多いですね。あ、隣の いすで ___1___ が 寝て いますよ。', id: 'Hari ini pasiennya banyak ya. Oh, di kursi sebelah ada bayi yang sedang tidur lho.' },
      { speaker: 'A', jp: '本当ですね。静かに しましょう。あそこに「待合室で 携帯電話を 使って ___2___」と 書いて ありますね。', id: 'Benar juga. Ayo kita tenang. Di sana tertulis "Tidak boleh menggunakan ponsel di ruang tunggu" ya.' },
      { speaker: 'B', jp: 'はい、電話を かける 時は 外へ 出なければ なりませんね。', id: 'Ya, saat menelepon harus keluar dulu ya.' },
      { speaker: 'A', jp: '医者に 会う ___3___、問診票を 書いて おきましょうか。', id: 'Sebelum bertemu dokter, bagaimana kalau kita tulis dulu formulir pemeriksaan medisnya?' },
      { speaker: 'B', jp: 'そうですね。音楽を 聞きながら 待つ より、先に 書いて おいた ほうが 安心です。', id: 'Benar juga. Daripada menunggu sambil mendengarkan musik, lebih tenang kalau ditulis duluan.' },
      { speaker: 'A', jp: 'ペンが なかったら、私のを 貸して あげますよ。どうぞ。', id: 'Kalau tidak punya pulpen, saya pinjamkan punya saya lho. Silakan.' }
    ],
    answers: ['赤ちゃん', 'はいけません', 'まえに'],
    distractors: ['警察官', 'もいいです', 'あとで'],
    exp: '(1) 赤ちゃん (あかちゃん) = bayi (yang sedang tidur di kursi sebelah). (2) ～てはいけません = larangan ("tidak boleh menggunakan ponsel di ruang tunggu"). (3) ～まえに = sebelum (menulis formulir sebelum bertemu dokter, ditegaskan oleh 先に).',
    level: 'hard',
  },
  {
    title: 'Hadiah Wisuda untuk Kakak Perempuan',
    lines: [
      { speaker: 'A', jp: '来月、___1___ が 大学を 卒業するんですが、何か お祝いを あげたいんです。', id: 'Bulan depan kakak perempuan saya akan lulus universitas, saya ingin memberinya hadiah perayaan.' },
      { speaker: 'B', jp: 'おめでとうございます！ お姉さんは 四月から 働くんですか。', id: 'Selamat ya! Apakah kakak perempuanmu akan bekerja mulai April?' },
      { speaker: 'A', jp: 'はい、東京の 会社で 働きます。両親は スーツを 買って あげる そうです。', id: 'Ya, dia akan bekerja di perusahaan di Tokyo. Katanya kedua orang tua akan membelikannya setelan jas.' },
      { speaker: 'B', jp: 'それは 素敵ですね。じゃあ、かばんや 名刺入れは どうですか。', id: 'Bagus sekali ya. Kalau begitu, bagaimana dengan tas atau tempat kartu nama?' },
      { speaker: 'A', jp: 'かばんも いいと 思う ___2___、少し 値段が 高いですね。', id: 'Menurut saya tas juga bagus, tetapi harganya agak mahal ya.' },
      { speaker: 'B', jp: 'それなら、きれいな ボールペンは いかがですか。仕事で 毎日 使えますよ。', id: 'Kalau begitu, bagaimana dengan pulpen yang bagus? Bisa dipakai setiap hari saat bekerja lho.' },
      { speaker: 'A', jp: 'なるほど！ 弟と お金を 出し合って、いい ペンを 買って ___3___ と 思います。', id: 'Begitu ya! Saya berencana patungan dengan adik laki-laki untuk membelikannya pulpen yang bagus.' },
      { speaker: 'B', jp: '兄弟からの プレゼントなら、お姉さんも きっと 大切に 使って くれますよ。', id: 'Kalau hadiah dari saudara kandung, kakak perempuanmu pasti akan memakainya dengan baik lho.' }
    ],
    answers: ['姉', 'けれど', 'あげたい'],
    distractors: ['妹', 'ので', 'もらいたい'],
    exp: '(1) 姉 (あね) = kakak perempuan sendiri (ditegaskan oleh お姉さん dari lawan bicara). (2) けれど = tetapi (menghubungkan pendapat bagus dengan kendala harga mahal). (3) 買ってあげたい = ingin membelikan (memberi kepada orang lain, bukan もらいたい yang artinya menerima).',
    level: 'hard',
  },
  {
    title: 'Hari Libur bersama Kedua Orang Tua',
    lines: [
      { speaker: 'A', jp: '先週の 連休は どこへ 行ったんですか。', id: 'Libur panjang minggu lalu pergi ke mana?' },
      { speaker: 'B', jp: '久しぶりに ___1___ を 連れて、箱根の 温泉へ 行って 来ました。', id: 'Setelah sekian lama, saya mengajak kedua orang tua pergi ke pemandian air panas di Hakone.' },
      { speaker: 'A', jp: 'わあ、親孝行ですね！ 温泉で どんな ことを しましたか。', id: 'Wah, berbakti sekali pada orang tua! Melakukan apa saja di onsen?' },
      { speaker: 'B', jp: 'おいしい 旅館の 料理を 食べ ___2___、湖の 周りを 散歩したり しました。', id: 'Kami makan masakan penginapan yang enak, berjalan-jalan di sekitar danau, dan lain-lain.' },
      { speaker: 'A', jp: 'お父さんも お母さんも とても 喜んだでしょうね。', id: 'Ayah dan ibumu pasti sangat senang ya.' },
      { speaker: 'B', jp: 'ええ、父は 温泉に 入っ ___3___、ぐっすり 眠れたと 言っていました。', id: 'Ya, ayah bilang setelah berendam di onsen, beliau bisa tidur nyenyak.' },
      { speaker: 'A', jp: '私も まだ 家族と 温泉に 行った ことが ないので、いつか 行きたいと 思います。', id: 'Saya juga belum pernah pergi ke onsen bersama keluarga, jadi suatu saat saya ingin pergi.' },
      { speaker: 'B', jp: '秋は 紅葉も きれいですから、ぜひ 計画して みて ください。', id: 'Musim gugur daun musim gugurnya juga indah, jadi coba rencanakan ya.' }
    ],
    answers: ['両親', 'たり', 'てから'],
    distractors: ['友達', 'ながら', 'まえに'],
    exp: '(1) 両親 (りょうしん) = kedua orang tua (ditegaskan oleh お父さん dan お母さん). (2) Pola ～たり～たりします menyebutkan beberapa aktivitas contoh (食べたり、散歩したり). (3) ～てから = setelah (setelah berendam di onsen, lalu tidur nyenyak).',
    level: 'hard',
  },
  {
    title: 'Menanyakan Jalan Pulang pada Polisi Malam Hari',
    lines: [
      { speaker: 'A', jp: '昨日、部活が 遅く なって しまって、帰りに 道に 迷ったんです。', id: 'Kemarin kegiatan klub selesai terlambat, dan saat pulang saya tersesat di jalan.' },
      { speaker: 'B', jp: 'えっ、夜は 暗くて 危ないですね。大丈夫でしたか。', id: 'Hah, malam hari gelap dan berbahaya ya. Apakah baik-baik saja?' },
      { speaker: 'A', jp: 'はい、交番の ___1___ が 駅まで 案内して くれたので、助かりました。', id: 'Ya, karena polisi dari pos polisi mengantar saya sampai stasiun, saya sangat terbantu.' },
      { speaker: 'B', jp: 'それは 本当に よかったですね！ どうして 道に 迷ったんですか。', id: 'Syukurlah kalau begitu! Kenapa bisa tersesat di jalan?' },
      { speaker: 'A', jp: 'スマホを 見 ___2___ 歩いて いたら、いつもと 違う 角を 曲がって しまったんです。', id: 'Saat berjalan sambil melihat ponsel, saya malah belok di sudut yang berbeda dari biasanya.' },
      { speaker: 'B', jp: 'わあ、歩きスマホは 危ないですから、して は いけませんよ。', id: 'Wah, jalan sambil main ponsel berbahaya, jadi tidak boleh dilakukan lho.' },
      { speaker: 'A', jp: 'はい、とても 反省しました。駅に 着いたら、母が 心配して 迎えに 来て ___3___。', id: 'Ya, saya sangat menyesalinya. Begitu sampai di stasiun, ibu yang khawatir datang menjemput saya.' }
    ],
    answers: ['警察官', 'ながら', 'くれました'],
    distractors: ['医者', 'たり', 'あげました'],
    exp: '(1) 警察官 (けいさつかん) = polisi (di pos polisi 交番). (2) ～ながら = sambil (berjalan sambil melihat ponsel). (3) ～てくれました = seseorang melakukan sesuatu untuk pembicara (ibu datang menjemput saya).',
    level: 'hard',
  },
  {
    title: 'Murid yang Meminjam Buku dari Guru',
    lines: [
      { speaker: 'A', jp: 'すみません、山田 ___1___、この 歴史の 本を 借りても いいですか。', id: 'Permisi, Yamada-sensei, bolehkah saya meminjam buku sejarah ini?' },
      { speaker: 'B', jp: 'いいですよ。来週の 発表の ために 読むんですか。', id: 'Boleh. Apakah mau dibaca untuk presentasi minggu depan?' },
      { speaker: 'A', jp: 'はい、金曜日の 授業の ___2___、レポートを まとめなければ なりません。', id: 'Ya, sebelum pelajaran hari Jumat, saya harus merangkum laporannya.' },
      { speaker: 'B', jp: '分かりました。ただ、他の 生徒も 読みたいと 言っていたので、木曜日 までに 返して くださいね。', id: 'Baiklah. Hanya saja, karena murid lain juga bilang ingin membacanya, tolong kembalikan paling lambat hari Kamis ya.' },
      { speaker: 'A', jp: 'はい、約束します。それから、この 本に メモを 書いて は いけませんよね。', id: 'Ya, saya janji. Lalu, tidak boleh menulis catatan di buku ini ya.' },
      { speaker: 'B', jp: 'ええ、自分の ノートに 書いて ください。分からない 言葉が あったら、いつでも 聞いて くださいね。', id: 'Ya, tolong tulis di buku catatan sendiri. Kalau ada kata yang tidak dimengerti, silakan bertanya kapan saja.' },
      { speaker: 'A', jp: 'ありがとうございます。先週も 先生に いい 辞書を 貸して ___3___、とても 助かりました。', id: 'Terima kasih. Minggu lalu pun saya dipinjami kamus yang bagus oleh Sensei, sangat membantu.' },
      { speaker: 'B', jp: 'いいえ、発表を 楽しみに していますよ。がんばって ください。', id: 'Sama-sama, saya menantikan presentasimu ya. Semangat!' }
    ],
    answers: ['先生', 'まえに', 'もらって'],
    distractors: ['生徒', 'てから', 'あげて'],
    exp: '(1) 先生 (せんせい) = guru (pembicara A adalah murid yang meminjam buku untuk kelas dan laporan). (2) ～まえに = sebelum (merangkum laporan sebelum pelajaran hari Jumat). (3) 貸してもらって = menerima kebaikan dipinjami (dari guru kepada pembicara).',
    level: 'hard',
  },
  {
    title: 'Bekerja Paruh Waktu sebagai Pegawai Toko',
    lines: [
      { speaker: 'A', jp: 'リナさん、最近 よく 駅の 近くの パン屋に いますね。', id: 'Rina, akhir-akhir ini sering ada di toko roti dekat stasiun ya.' },
      { speaker: 'B', jp: 'あ、先月から あそこで ___1___ の アルバイトを 始めたんです。', id: 'Oh, sejak bulan lalu saya mulai kerja paruh waktu sebagai pegawai toko di sana.' },
      { speaker: 'A', jp: 'そうなんですか！ 大学の 勉強を し ___2___ 働くのは 大変じゃ ありませんか。', id: 'Begitu ya! Bukankah bekerja sambil belajar di universitas itu berat?' },
      { speaker: 'B', jp: '最初は 少し 疲れた けれど、今は 慣れて きました。お客さんと 話すのが 楽しいです。', id: 'Awalnya agak lelah, tetapi sekarang sudah mulai terbiasa. Berbicara dengan pelanggan itu menyenangkan.' },
      { speaker: 'A', jp: 'どんな 仕事を しているんですか。', id: 'Pekerjaan seperti apa yang kamu lakukan?' },
      { speaker: 'B', jp: 'パンを 袋に 入れたり、レジで お金を もらったり します。', id: 'Memasukkan roti ke kantong, menerima uang di kasir, dan lain-lain.' },
      { speaker: 'A', jp: '日本語の 練習にも なって、とても いい 経験だ ___3___。', id: 'Bisa sekalian jadi latihan bahasa Jepang juga, menurut saya itu pengalaman yang sangat bagus.' },
      { speaker: 'B', jp: 'ありがとうございます！ 今度 ぜひ おいしい メロンパンを 買いに 来て ください。', id: 'Terima kasih! Lain kali silakan datang membeli roti melon yang enak ya.' }
    ],
    answers: ['店員', 'ながら', 'と思います'],
    distractors: ['医者', 'てから', 'ことがあります'],
    exp: '(1) 店員 (てんいん) = pegawai toko (sesuai kerja paruh waktu di toko roti dan melayani kasir). (2) ～ながら = sambil (bekerja sambil kuliah). (3) ～と思います = menurut saya / saya pikir (menyatakan pendapat atas pengalaman kerja).',
    level: 'hard',
  },
  {
    title: 'Menceritakan Pacar kepada Kakak Laki-laki',
    lines: [
      { speaker: 'A', jp: 'ねえ お兄ちゃん、今度の 日曜日、友達を 家に 連れて 来ても いい？', id: 'Hei Kak, hari Minggu ini boleh tidak saya membawa teman ke rumah?' },
      { speaker: 'B', jp: 'いいよ。もしかして、前 話していた ___1___ の こと？', id: 'Boleh. Jangan-jangan pacar laki-laki yang pernah kamu ceritakan sebelumnya?' },
      { speaker: 'A', jp: 'うん、そう。名前は たけしさん。お兄ちゃんに まだ 会った ことが ないからね。', id: 'Iya, benar. Namanya Takeshi. Soalnya dia belum pernah bertemu dengan Kakak.' },
      { speaker: 'B', jp: 'どんな 人なの？ 同じ 大学の 学生？', id: 'Orang seperti apa dia? Mahasiswa dari universitas yang sama?' },
      { speaker: 'A', jp: 'ううん、二歳 上の 会社員だよ。少し 静かな 人だ ___2___、とても 優しいんだ。', id: 'Bukan, dia karyawan perusahaan yang dua tahun lebih tua. Orangnya agak pendiam, tetapi sangat baik hati.' },
      { speaker: 'B', jp: 'そうか、よかったね。お父さんも どんな 人か 気に なっている みたいだよ。', id: 'Begitu ya, baguslah. Sepertinya ayah juga penasaran dia orang yang seperti apa.' },
      { speaker: 'A', jp: 'たけしさんは 料理が 上手だから、今度 みんなに カレーを 作って ___3___ って 言っていたよ。', id: 'Karena Takeshi pandai memasak, dia bilang lain kali mau membuatkan kari untuk semuanya lho.' }
    ],
    answers: ['彼', 'けれど', 'くれる'],
    distractors: ['彼女', 'ので', 'もらう'],
    exp: '(1) 彼 (かれ) = pacar laki-laki (sesuai nama たけしさん). (2) けれど = tetapi (menghubungkan sifat agak pendiam dengan sangat baik hati). (3) 作ってくれる = membuatkan untuk kita/semua (Takeshi sebagai subjek yang memberi kebaikan kepada keluarga pembicara).',
    level: 'hard',
  },
  {
    title: 'Merawat Adik dan Bayi Saat Ibu Pergi',
    lines: [
      { speaker: 'A', jp: '今日、放課後に みんなで 映画を 見に 行くけれど、一緒に どうですか。', id: 'Hari ini sepulang sekolah kami semua mau pergi menonton film, bagaimana kalau ikut?' },
      { speaker: 'B', jp: '行きたいんですが、今日は 母が 夕方まで 用事で 出かけて いるので、早く 帰らなければ なりません。', id: 'Saya ingin ikut, tetapi karena hari ini ibu pergi ada urusan sampai sore, saya harus pulang cepat.' },
      { speaker: 'A', jp: 'そうですか。家で 何か 手伝いが あるんですか。', id: 'Begitu ya. Apakah ada pekerjaan rumah yang harus dibantu?' },
      { speaker: 'B', jp: 'はい、小学校の ___1___ を 迎えに 行って、それから 生まれた ばかりの 赤ちゃんの 世話を します。', id: 'Ya, saya akan menjemput adik perempuan yang masih SD, lalu merawat bayi yang baru lahir.' },
      { speaker: 'A', jp: 'わあ、お姉さんとして 大変ですね！ 赤ちゃんを 見る 時は どんな ことを するんですか。', id: 'Wah, sebagai kakak perempuan berat juga ya! Saat menjaga bayi melakukan apa saja?' },
      { speaker: 'B', jp: 'ミルクを あげたり、絵本を 読んで あげたり します。部屋を 静かに し ___2___、寝かせます。', id: 'Memberi susu, membacakan buku bergambar, dan lain-lain. Setelah membuat kamar tenang, saya menidurkannya.' },
      { speaker: 'A', jp: '本当に 優しいですね。赤ちゃんが 寝て いる 間は 大きい 音を 出して は いけませんね。', id: 'Benar-benar baik hati ya. Selama bayi tidur tidak boleh membuat suara keras ya.' },
      { speaker: 'B', jp: 'ええ、母が 帰る までに 晩ご飯の 準備も し ___3___。映画は また 今度 誘って ください。', id: 'Ya, sebelum ibu pulang saya juga harus menyiapkan makan malam. Untuk film, lain kali ajak saya lagi ya.' }
    ],
    answers: ['妹', 'てから', 'なければなりません'],
    distractors: ['姉', 'まえに', 'てはいけません'],
    exp: '(1) 妹 (いもうと) = adik perempuan (pembicara B disebut お姉さん oleh A, dan menjemput adiknya di SD). (2) ～てから = setelah (setelah membuat kamar tenang, lalu menidurkan bayi). (3) ～なければなりません = harus (harus menyiapkan makan malam sebelum ibu pulang).',
    level: 'hard',
  }
];
