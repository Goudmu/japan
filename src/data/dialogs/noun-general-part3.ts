import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_GENERAL_PART3: QuizDialogRaw[] = [
  // =========================================================================
  // MEDIUM (10 dialogs: 6–7 lines, mid-level N5 grammar)
  // =========================================================================
  {
    title: 'Memilih Kursus Bahasa di Pusat Budaya',
    lines: [
      { speaker: 'A', jp: '市民センターで 外国語の ___1___ を 受けたいと 思って います。', id: 'Saya berpikir ingin mengikuti pelajaran bahasa asing di pusat warga.' },
      { speaker: 'B', jp: 'いいですね！ 何語を 勉強したいですか。', id: 'Bagus ya! Ingin belajar bahasa apa?' },
      { speaker: 'A', jp: '今は ___2___ を 勉強して いますが、会話が まだ 苦手なんです。', id: 'Sekarang saya sedang belajar bahasa Inggris, tetapi percakapannya masih kurang mahir.' },
      { speaker: 'B', jp: '火曜日の クラスは 木曜日より 人が 少ないですから、たくさん 話せますよ。', id: 'Kelas hari Selasa pesertanya lebih sedikit daripada hari Kamis, jadi bisa banyak berbicara lho.' },
      { speaker: 'A', jp: 'そうですか！ ちなみに、___3___ の クラスも ありますか。友達も 探して いるんです。', id: 'Begitu ya! Ngomong-ngomong, apakah ada kelas bahasa Jepang juga? Teman saya juga sedang mencari.' },
      { speaker: 'B', jp: 'はい、毎週 水曜日の 午後に ありますよ。今度 一緒に 見学に 行きませんか。', id: 'Ya, ada setiap Rabu siang lho. Lain kali maukah pergi melihat-lihat bersama?' }
    ],
    answers: ['授業', '英語', '日本語'],
    distractors: ['仕事', '旅行', '宿題'],
    exp: '(1) 授業 (じゅぎょう) = pelajaran/kelas (受ける = mengikuti pelajaran). (2) 英語 (えいご) = bahasa Inggris (sesuai konteks 外国語 dan kontras dengan 日本語 di baris 5). (3) 日本語 (にほんご) = bahasa Jepang.',
    level: 'medium',
  },
  {
    title: 'Menanyakan Alamat Paket Kiriman',
    lines: [
      { speaker: 'A', jp: 'リンさん、インドネシアの 家族に 荷物を 送りたいんですが、少し 教えて ください。', id: 'Rin-san, saya ingin mengirim paket ke keluarga di Indonesia, tolong beri tahu sedikit.' },
      { speaker: 'B', jp: 'はい、いいですよ。まず、この 紙に 届ける 所の ___1___ を 書きます。', id: 'Ya, boleh. Pertama, di kertas ini tulis alamat tempat tujuannya.' },
      { speaker: 'A', jp: '分かりました。ここに 相手の ___2___ も 書きますか。', id: 'Mengerti. Di sini tulis nama penerima juga?' },
      { speaker: 'B', jp: 'はい、漢字じゃ なくて、ローマ字で 大きく 書いて ください。', id: 'Ya, bukan dengan kanji, tolong tulis besar dengan huruf alfabet.' },
      { speaker: 'A', jp: 'それから、一番 下の わくには 何を 書きますか。', id: 'Lalu, di kotak paling bawah menulis apa?' },
      { speaker: 'B', jp: 'そこは ___3___ です。何か あった ときに 郵便局から 連絡が 来ますから。', id: 'Di situ nomor telepon. Karena kalau ada apa-apa, kantor pos akan menghubungi.' }
    ],
    answers: ['住所', '名前', '電話番号'],
    distractors: ['番号', '意味', '答え'],
    exp: '(1) 住所 (じゅうしょ) = alamat (届ける所の住所 = alamat tempat tujuan). (2) 名前 (なまえ) = nama penerima. (3) 電話番号 (でんわばんごう) = nomor telepon (untuk dihubungi kantor pos).',
    level: 'medium',
  },
  {
    title: 'Berlatih Pidato Bahasa Jepang',
    lines: [
      { speaker: 'A', jp: '来月の スピーチ大会に 出ますから、毎日 話す ___1___ を して います。', id: 'Karena bulan depan ikut lomba pidato, setiap hari saya sedang berlatih berbicara.' },
      { speaker: 'B', jp: 'すごいですね！ どんな テーマで 話すんですか。', id: 'Hebat ya! Berbicara tentang tema seperti apa?' },
      { speaker: 'A', jp: '日本の 食文化について 話します。でも、発音が 難しい ___2___ が 多いです。', id: 'Saya berbicara tentang budaya kuliner Jepang. Tapi banyak kata yang pelafalannya sulit.' },
      { speaker: 'B', jp: 'よかったら、今から 私の 前で 読んで みませんか。', id: 'Kalau berkenan, maukah mulai sekarang mencoba membacanya di depan saya?' },
      { speaker: 'A', jp: '本当ですか！ 発表の あとに 審査員から ___3___ も ありますから、それも 助けて ください。', id: 'Benarkah! Karena setelah presentasi ada pertanyaan dari juri juga, tolong bantu itu juga.' },
      { speaker: 'B', jp: 'もちろんです！ まず 一回 最初から 最後まで 聞いて みましょう。', id: 'Tentu saja! Pertama ayo saya coba dengarkan sekali dari awal sampai akhir.' }
    ],
    answers: ['練習', '言葉', '質問'],
    distractors: ['宿題', '答え', '問題'],
    exp: '(1) 練習 (れんしゅう) = latihan (話す練習をする = berlatih berbicara). (2) 言葉 (ことば) = kata/kosakata (発音が難しい言葉 = kata yang sulit dilafalkan). (3) 質問 (しつもん) = pertanyaan (dari juri setelah presentasi).',
    level: 'medium',
  },
  {
    title: 'Suara Aneh dari Mesin Cuci',
    lines: [
      { speaker: 'A', jp: 'ちょっと 聞いて ください。さっきから 洗濯機から 変な ___1___ が して いますよ。', id: 'Tolong dengarkan sebentar. Dari tadi keluar suara aneh dari mesin cuci lho.' },
      { speaker: 'B', jp: '本当ですね。ガタガタと 大きい 音が しますね。', id: 'Benar ya. Terdengar suara berderak yang keras ya.' },
      { speaker: 'A', jp: '機械に 何か ___2___ が あるかもしれません。一度 止めましょう。', id: 'Mungkin ada masalah sesuatu pada mesinnya. Ayo matikan dulu sekali.' },
      { speaker: 'B', jp: 'そうですね。説明書の 後ろに 修理の ___3___ が 書いて ありますから、電話しましょう。', id: 'Benar juga. Karena di belakang buku panduan tertulis nomor reparasi, ayo kita telepon.' },
      { speaker: 'A', jp: '分かりました。今 説明書を 持って 来ますから、少し 待って ください。', id: 'Mengerti. Sekarang saya ambilkan buku panduannya, tolong tunggu sebentar.' },
      { speaker: 'B', jp: 'はい、ありがとうございます。今日中に 直ると いいですね。', id: 'Ya, terima kasih banyak. Semoga bisa diperbaiki hari ini ya.' }
    ],
    answers: ['音', '問題', '番号'],
    distractors: ['色', '歌', '住所'],
    exp: '(1) 音 (おと) = suara/bunyi (dikonfirmasi oleh 大きい音 di baris 2). (2) 問題 (もんだい) = masalah/gangguan pada mesin. (3) 番号 (ばんごう) = nomor (telepon layanan reparasi).',
    level: 'medium',
  },
  {
    title: 'Mengunjungi Konser Musik Akhir Pekan',
    lines: [
      { speaker: 'A', jp: '今度の 日曜日に 公園で 野外の ___1___ の イベントが ありますよ。一緒に 行きませんか。', id: 'Hari Minggu depan ada acara musik ruang terbuka di taman lho. Maukah pergi bersama?' },
      { speaker: 'B', jp: 'いいですね！ 私は ライブを 見るのが ___2___ ですから、ぜひ 行きたいです。', id: 'Bagus sekali! Karena hobi saya menonton konser live, saya ingin sekali pergi.' },
      { speaker: 'A', jp: 'どんな 歌手が 来るか 知って いますか。', id: 'Apakah kamu tahu penyanyi seperti apa yang akan datang?' },
      { speaker: 'B', jp: '有名な バンドが 三組 来ますよ。去年の イベントより 豪華だそうです。', id: 'Tiga grup band terkenal akan datang lho. Katanya lebih meriah daripada acara tahun lalu.' },
      { speaker: 'A', jp: '楽しみですね！ あの バンドの 新しい ___3___ が 聞きたいです。', id: 'Tidak sabar ya! Saya ingin mendengarkan lagu baru band itu.' },
      { speaker: 'B', jp: '私も 大好きです！ では、日曜日の 一時に 駅で 会いましょう。', id: 'Saya juga sangat suka! Kalau begitu, ayo bertemu di stasiun jam satu hari Minggu.' }
    ],
    answers: ['音楽', '趣味', '歌'],
    distractors: ['映画', 'スポーツ', '仕事'],
    exp: '(1) 音楽 (おんがく) = musik (音楽のイベント = acara musik). (2) 趣味 (しゅみ) = hobi. (3) 歌 (うた) = lagu (バンドの新しい歌 = lagu baru band).',
    level: 'medium',
  },
  {
    title: 'Berbelanja Jaket Musim Dingin',
    lines: [
      { speaker: 'A', jp: '寒く なりましたね。暖かい コートを 買いたいんですが、どれが いいですか。', id: 'Sudah menjadi dingin ya. Saya ingin membeli mantel hangat, yang mana yang bagus?' },
      { speaker: 'B', jp: 'この 店は 種類が 多いですね。どんな ___1___ が いいですか。', id: 'Toko ini jenisnya banyak ya. Warna seperti apa yang bagus?' },
      { speaker: 'A', jp: '毎日 ___2___ で 着ますから、赤より 黒か 茶色が いいです。', id: 'Karena saya pakai setiap hari untuk bekerja, daripada merah lebih baik hitam atau cokelat.' },
      { speaker: 'B', jp: 'なるほど。では、この 茶色の コートを 着て みませんか。とても 軽そうですよ。', id: 'Oh begitu. Kalau begitu, maukah mencoba memakai mantel cokelat ini? Kelihatannya sangat ringan lho.' },
      { speaker: 'A', jp: 'あ、ちょうど いいです！ 店員さんに サイズの ___3___ を 聞いて みましょう。', id: 'Ah, pas sekali! Ayo coba tanyakan nomor ukurannya kepada pegawai toko.' },
      { speaker: 'B', jp: 'すみません、この コートの Ｌサイズは ありますか。', id: 'Permisi, apakah ada ukuran L untuk mantel ini?' }
    ],
    answers: ['色', '仕事', '番号'],
    distractors: ['音', '名前', '趣味'],
    exp: '(1) 色 (いろ) = warna (sesuai 赤, 黒, 茶色). (2) 仕事 (しごと) = pekerjaan (dipakai sehari-hari untuk kerja). (3) 番号 (ばんごう) = nomor (nomor ukuran/kode barang).',
    level: 'medium',
  },
  {
    title: 'Mengajak Teman Berenang di Kolam Umum',
    lines: [
      { speaker: 'A', jp: '高橋さんは 最近 何か ___1___ を して いますか。', id: 'Apakah Takahashi-san akhir-akhir ini sedang melakukan olahraga sesuatu?' },
      { speaker: 'B', jp: 'はい、週に 二回 市民プールで 泳いで います。体力が つきますよ。', id: 'Ya, seminggu dua kali saya berenang di kolam renang umum. Stamina jadi bertambah lho.' },
      { speaker: 'A', jp: 'いいですね！ 私も 運動したいんですが、毎日 ___2___ が 忙しくて。', id: 'Bagus ya! Saya juga ingin berolahraga, tapi setiap hari pekerjaan sibuk.' },
      { speaker: 'B', jp: 'プールは 夜 九時まで 開いて いますから、会社の あとでも 行けますよ。', id: 'Karena kolam renangnya buka sampai jam sembilan malam, setelah kantor pun bisa pergi lho.' },
      { speaker: 'A', jp: '本当ですか。実は あまり 速く 泳げないんですが、大丈夫ですか。', id: 'Benarkah? Sebenarnya saya tidak bisa berenang terlalu cepat, apakah tidak apa-apa?' },
      { speaker: 'B', jp: 'もちろんです！ 最初は ゆっくり 泳ぐ ___3___ から 始めましょう。今度 一緒に 行きませんか。', id: 'Tentu saja! Awalnya ayo mulai dari latihan berenang pelan-pelan. Lain kali maukah pergi bersama?' }
    ],
    answers: ['スポーツ', '仕事', '練習'],
    distractors: ['旅行', 'パーティー', '音楽'],
    exp: '(1) スポーツ = olahraga (sesuai 泳いでいます dan 運動したい). (2) 仕事 (しごと) = pekerjaan (dikonfirmasi 会社のあとでも). (3) 練習 (れんしゅう) = latihan.',
    level: 'medium',
  },
  {
    title: 'Mengecek Hasil Ujian Harian',
    lines: [
      { speaker: 'A', jp: 'さっき 返された 漢字の ___1___ は どうでしたか。', id: 'Bagaimana hasil tes kanji yang baru saja dikembalikan tadi?' },
      { speaker: 'B', jp: '八十点でした！ 先週より 十点 高かったですよ。', id: 'Dapat delapan puluh poin! Lebih tinggi sepuluh poin daripada minggu lalu lho.' },
      { speaker: 'A', jp: 'すごいですね！ 私は 最後の ___2___ が 難しくて、間違えて しまいました。', id: 'Hebat ya! Saya soal terakhirnya sulit, jadi sampai salah.' },
      { speaker: 'B', jp: 'ああ、五番ですね。私も 少し 迷いましたよ。', id: 'Oh, nomor lima ya. Saya juga agak ragu-ragu lho.' },
      { speaker: 'A', jp: 'よかったら、正しい ___3___ を 教えて くださいませんか。', id: 'Kalau berkenan, maukah kamu memberi tahu jawaban yang benar?' },
      { speaker: 'B', jp: 'はい、いいですよ。昼休みに ノートを 見ながら 一緒に 復習しましょう。', id: 'Ya, boleh. Saat istirahat siang ayo kita ulang bersama sambil melihat buku catatan.' }
    ],
    answers: ['テスト', '問題', '答え'],
    distractors: ['宿題', '質問', '授業'],
    exp: '(1) テスト = ujian/tes (mendapat 80 poin). (2) 問題 (もんだい) = soal (soal terakhir/nomor 5). (3) 答え (こたえ) = jawaban (正しい答え = jawaban yang benar).',
    level: 'medium',
  },
  {
    title: 'Persiapan Pesta Perpisahan Rekan Kerja',
    lines: [
      { speaker: 'A', jp: '鈴木さんが 来月 大阪へ 転勤しますから、お別れの ___1___ を 開きませんか。', id: 'Karena Suzuki-san bulan depan pindah tugas ke Osaka, maukah kita mengadakan pesta perpisahan?' },
      { speaker: 'B', jp: '賛成です！ 鈴木さんは いつも ___2___ を 手伝って くれましたからね。', id: 'Setuju! Karena Suzuki-san selalu membantu pekerjaan kita ya.' },
      { speaker: 'A', jp: '金曜日の 夜 七時から 駅の 近くの 居酒屋を 予約して います。', id: 'Saya sudah memesan izakaya dekat stasiun mulai jam tujuh malam hari Jumat.' },
      { speaker: 'B', jp: 'ありがとうございます。みんなで 何か 出し物を しましょうか。', id: 'Terima kasih banyak. Bagaimana kalau kita semua menampilkan sesuatu?' },
      { speaker: 'A', jp: 'いいですね！ 鈴木さんが 好きな ___3___ を みんなで 歌いましょう。', id: 'Bagus sekali! Ayo kita semua menyanyikan lagu kesukaan Suzuki-san.' },
      { speaker: 'B', jp: 'きっと 喜んで くれますよ。明日 ほかの 人にも 連絡して ください。', id: 'Pasti beliau akan senang lho. Besok tolong hubungi orang-orang lain juga ya.' }
    ],
    answers: ['パーティー', '仕事', '歌'],
    distractors: ['旅行', 'テスト', '映画'],
    exp: '(1) パーティー = pesta (お別れのパーティー = pesta perpisahan). (2) 仕事 (しごと) = pekerjaan (rekan kerja yang pindah tugas). (3) 歌 (うた) = lagu (sesuai 歌いましょう).',
    level: 'medium',
  },
  {
    title: 'Merawat Teman yang Masuk Angin',
    lines: [
      { speaker: 'A', jp: 'さっきから ずっと せきが 出て いますね。___1___ を ひきましたか。', id: 'Dari tadi kamu terus batuk ya. Apakah kena masuk angin?' },
      { speaker: 'B', jp: 'はい、昨日の 夜 薄い 服で 出かけたからだと 思います。', id: 'Ya, saya pikir karena tadi malam keluar dengan pakaian tipis.' },
      { speaker: 'A', jp: '___2___ は ありますか。おでこが 少し 熱いようですよ。', id: 'Apakah ada demam? Dahimu sepertinya agak panas lho.' },
      { speaker: 'B', jp: '今朝 計った ときは 三十七度五分でした。少し だるいです。', id: 'Waktu diukur tadi pagi 37,5 derajat. Agak lemas.' },
      { speaker: 'A', jp: 'ひどい ___3___ に なったら 大変ですから、早く 病院へ 行って ください。', id: 'Karena repot kalau menjadi penyakit yang parah, tolong cepat pergi ke rumah sakit.' },
      { speaker: 'B', jp: '分かりました。温かい お茶を 飲んで、今から 病院へ 行きます。', id: 'Mengerti. Saya minum teh hangat lalu mulai sekarang pergi ke rumah sakit.' }
    ],
    answers: ['風邪', '熱', '病気'],
    distractors: ['音', '色', '趣味'],
    exp: '(1) 風邪 (かぜ) = masuk angin/flu (風邪をひく). (2) 熱 (ねつ) = demam (sesuai suhu 37,5 derajat). (3) 病気 (びょうき) = penyakit.',
    level: 'medium',
  },

  // =========================================================================
  // HARD (10 dialogs: 7–8 lines, richer N5/upper-N5 grammar, 3 distractors)
  // =========================================================================
  {
    title: 'Aturan Selama Ujian Akhir Semester',
    lines: [
      { speaker: 'A', jp: 'これから 期末の ___1___ を 始めます。机の 上には 鉛筆と 消しゴムだけ 置いて ください。', id: 'Sebentar lagi kita mulai ujian akhir semester. Di atas meja tolong letakkan pensil dan penghapus saja.' },
      { speaker: 'B', jp: '先生、辞書や スマートフォンを 使っても いいですか。', id: 'Guru, bolehkah menggunakan kamus atau smartphone?' },
      { speaker: 'A', jp: 'いいえ、試験中は 絶対に 使ってはいけません。かばんの 中に しまって ください。', id: 'Tidak, selama ujian sama sekali tidak boleh digunakan. Tolong simpan di dalam tas.' },
      { speaker: 'B', jp: '分かりました。問題を 解く まえに、用紙の 右上に 名前を 書きますか。', id: 'Mengerti. Sebelum mengerjakan soal, apakah menulis nama di kanan atas lembar jawaban?' },
      { speaker: 'A', jp: 'はい、名前と 学生の ___2___ を 必ず 書かなければなりません。', id: 'Ya, kamu harus selalu menulis nama dan nomor mahasiswa.' },
      { speaker: 'B', jp: 'もし 印刷が 見えない ときなど、途中で ___3___ しても いいですか。', id: 'Kalau misalnya cetakan tidak terlihat, bolehkah bertanya di tengah jalan?' },
      { speaker: 'A', jp: 'はい、その ときは 声を出さないで、静かに 手を 上げて ください。', id: 'Ya, saat itu jangan bersuara, tolong angkat tangan dengan tenang.' },
      { speaker: 'B', jp: 'よく 分かりました。ありがとうございます。', id: 'Saya paham dengan baik. Terima kasih banyak.' }
    ],
    answers: ['テスト', '番号', '質問'],
    distractors: ['住所', '答え', '宿題'],
    exp: '(1) テスト = ujian (dikonfirmasi 試験中 di baris 3). (2) 番号 (ばんごう) = nomor (学生の番号 = nomor mahasiswa). (3) 質問 (しつもん) = bertanya (質問してもいいですか).',
    level: 'hard',
  },
  {
    title: 'Belajar Sambil Mendengarkan Musik',
    lines: [
      { speaker: 'A', jp: '中村さんは いつも 部屋で ___1___ を 聞きながら 勉強するんですか。', id: 'Apakah Nakamura-san selalu belajar sambil mendengarkan musik di kamar?' },
      { speaker: 'B', jp: 'はい、静かすぎると 眠く なりますので、小さい 音で かけて います。', id: 'Ya, karena kalau terlalu sunyi jadi mengantuk, saya menyetelnya dengan suara kecil.' },
      { speaker: 'A', jp: 'すごいですね。私は 曲を 聞くと、つい 一緒に 歌って しまいますけれど。', id: 'Hebat ya. Kalau saya mendengarkan lagu, malah jadi ikut bernyanyi sih.' },
      { speaker: 'B', jp: '分かります！ 実は、歌の ___2___ が 入って いる 曲は 集中できません。', id: 'Saya paham! Sebenarnya, lagu yang ada kata/liriknya membuat saya tidak bisa fokus.' },
      { speaker: 'A', jp: 'ああ、ピアノだけの 曲なら 勉強の じゃまに ならないと 思いますね。', id: 'Oh, kalau lagu piano saja menurut saya tidak akan mengganggu belajar ya.' },
      { speaker: 'B', jp: 'そうです！ 今晩も たくさんの ___3___ を 出さなければなりませんから、ピアノ曲を かけます。', id: 'Betul! Malam ini juga karena saya harus mengumpulkan banyak PR, saya akan memutar lagu piano.' },
      { speaker: 'A', jp: 'いい アイデアですね。私も 今日 帰ってから 試して みます！', id: 'Ide yang bagus ya. Hari ini setelah pulang saya juga akan mencobanya!' },
      { speaker: 'B', jp: 'ええ、ぜひ やって みて ください。とても リラックスできますよ。', id: 'Ya, silakan dicoba. Sangat bisa membuat rileks lho.' }
    ],
    answers: ['音楽', '言葉', '宿題'],
    distractors: ['映画', '意味', '授業'],
    exp: '(1) 音楽 (おんがく) = musik (音楽を聞きながら勉強する). (2) 言葉 (ことば) = kata/lirik (kontras dengan ピアノだけの曲). (3) 宿題 (しゅくだい) = PR (宿題を出す = mengumpulkan PR).',
    level: 'hard',
  },
  {
    title: 'Pengalaman Nonton Film Jepang Tanpa Subtitel',
    lines: [
      { speaker: 'A', jp: 'アリさんは 字幕なしで 日本の ___1___ を 見た ことが ありますか。', id: 'Apakah Ari-san pernah menonton film Jepang tanpa subtitel?' },
      { speaker: 'B', jp: 'はい、先月 初めて 映画館で 見ましたけれど、話す スピードが とても 速かったです。', id: 'Ya, bulan lalu untuk pertama kalinya saya menonton di bioskop, tapi kecepatan bicaranya sangat cepat.' },
      { speaker: 'A', jp: '全部 理解するのは まだ 難しいですよね。', id: 'Memahami semuanya memang masih sulit ya.' },
      { speaker: 'B', jp: 'ええ、知らない 表現が たくさん ありました。でも、家に 帰ってから 辞書で ___2___ を 調べましたよ。', id: 'Ya, ada banyak ungkapan yang tidak saya tahu. Tapi setelah pulang ke rumah saya mencari artinya di kamus lho.' },
      { speaker: 'A', jp: 'えらいですね！ 私も いつか 字幕なしで 楽しめるように なりたいと 思います。', id: 'Rajin sekali ya! Saya juga berpikir suatu hari ingin bisa menikmatinya tanpa subtitel.' },
      { speaker: 'B', jp: '最初は アニメの ほうが 聞き取りやすいので、___3___ の 勉強に おすすめですよ。', id: 'Awalnya anime lebih mudah didengar, jadi direkomendasikan untuk belajar bahasa Jepang lho.' },
      { speaker: 'A', jp: 'なるほど。今度の 休みに 見て みます。いい 作品を 教えて くれますか。', id: 'Oh begitu. Libur nanti akan saya coba tonton. Maukah kamu memberi tahu karya yang bagus?' },
      { speaker: 'B', jp: 'もちろんです！ 後で リストを 送って あげますね。', id: 'Tentu saja! Nanti saya kirimkan daftarnya untukmu ya.' }
    ],
    answers: ['映画', '意味', '日本語'],
    distractors: ['音楽', '答え', '英語'],
    exp: '(1) 映画 (えいが) = film (dikonfirmasi 映画館 di baris 2). (2) 意味 (いみ) = arti/makna (mencari arti ungkapan di kamus). (3) 日本語 (にほんご) = bahasa Jepang.',
    level: 'hard',
  },
  {
    title: 'Membantu Teman Mendaftar Kartu Perpustakaan',
    lines: [
      { speaker: 'A', jp: '図書館で 本を 借りたいんですが、最初に 何を しなければなりませんか。', id: 'Saya ingin meminjam buku di perpustakaan, pertama-tama apa yang harus saya lakukan?' },
      { speaker: 'B', jp: 'まず 利用カードを 作ります。この 申込書に ___1___ と 生年月日を 書いて ください。', id: 'Pertama membuat kartu anggota. Di formulir pendaftaran ini tolong tulis nama dan tanggal lahir.' },
      { speaker: 'A', jp: 'はい。今 住んで いる ___2___ も 書く 必要が ありますか。', id: 'Baik. Apakah perlu menulis alamat tempat tinggal sekarang juga?' },
      { speaker: 'B', jp: 'ええ、確認しますから、在留カードか 学生証を 見せて ください。', id: 'Ya, karena kami akan mengeceknya, tolong perlihatkan kartu tinggal atau kartu pelajar.' },
      { speaker: 'A', jp: '分かりました。それから、連絡先の ___3___ は 携帯でも いいですか。', id: 'Mengerti. Lalu, untuk nomor telepon kontak, apakah boleh nomor HP?' },
      { speaker: 'B', jp: 'はい、大丈夫ですよ。書き終わってから、あちらの カウンターへ 出して ください。', id: 'Ya, tidak apa-apa kok. Setelah selesai menulis, tolong serahkan ke meja di sebelah sana.' },
      { speaker: 'A', jp: '親切に 教えて くれて ありがとうございます。これで たくさん 本が 借りられます！', id: 'Terima kasih telah mengajari saya dengan ramah. Dengan ini saya bisa meminjam banyak buku!' },
      { speaker: 'B', jp: 'いいえ、どういたしまして。一回に 十冊まで 借りられますよ。', id: 'Tidak, sama-sama. Sekali pinjam bisa sampai sepuluh buku lho.' }
    ],
    answers: ['名前', '住所', '電話番号'],
    distractors: ['番号', '仕事', '質問'],
    exp: '(1) 名前 (なまえ) = nama (bersama tanggal lahir di formulir). (2) 住所 (じゅうしょ) = alamat tempat tinggal (今住んでいる住所). (3) 電話番号 (でんわばんごう) = nomor telepon (携帯でもいいですか = boleh nomor HP?).',
    level: 'hard',
  },
  {
    title: 'Rencana Liburan Panjang ke Okinawa',
    lines: [
      { speaker: 'A', jp: '来月の 連休に 沖縄へ ___1___ に 行こうと 思って いますが、行った ことが ありますか。', id: 'Libur panjang bulan depan saya berpikir ingin pergi berwisata ke Okinawa, apakah kamu pernah pergi?' },
      { speaker: 'B', jp: 'はい、二年前に 友達と 行きましたよ。海が とても きれいでした！', id: 'Ya, dua tahun lalu saya pergi bersama teman lho. Lautnya sangat indah!' },
      { speaker: 'A', jp: '沖縄では どんな ことを しましたか。', id: 'Di Okinawa melakukan hal seperti apa?' },
      { speaker: 'B', jp: '泳いだり、おいしい 料理を 食べたり しました。海の ___2___ も 楽しかったですよ。', id: 'Saya berenang, makan masakan enak, dan lain-lain. Olahraga laut juga menyenangkan lho.' },
      { speaker: 'A', jp: 'いいですね！ 沖縄の 海は 本州より 青い ___3___ を して いるんですか。', id: 'Bagus sekali! Apakah laut Okinawa memiliki warna yang lebih biru daripada Honshu?' },
      { speaker: 'B', jp: 'ええ、本当に 透き通って いて 絵みたいです。ただ、連休は 混みますので、早く 予約しなければなりませんよ。', id: 'Ya, benar-benar jernih seperti lukisan. Hanya saja, karena libur panjang ramai, kamu harus memesan lebih awal lho.' },
      { speaker: 'A', jp: '教えて くれて ありがとう！ 値段が 上がる まえに、今日 ホテルを 予約します。', id: 'Terima kasih sudah memberi tahu! Sebelum harganya naik, hari ini saya pesan hotelnya.' },
      { speaker: 'B', jp: '楽しんで きて くださいね。写真も 見せて ください！', id: 'Selamat bersenang-senang ya. Tolong perlihatkan fotonya juga!' }
    ],
    answers: ['旅行', 'スポーツ', '色'],
    distractors: ['パーティー', '音楽', '音'],
    exp: '(1) 旅行 (りょこう) = wisata/perjalanan (旅行に行く). (2) スポーツ = olahraga (海のスポーツ = olahraga air/laut). (3) 色 (いろ) = warna (青い色をしている = berwarna biru).',
    level: 'hard',
  },
  {
    title: 'Menanyakan Tugas Setelah Absen karena Demam',
    lines: [
      { speaker: 'A', jp: '昨日は 急に ___1___ が 出て しまったので、学校を 休みました。すみません。', id: 'Kemarin karena tiba-tiba saya demam, saya libur sekolah. Maaf ya.' },
      { speaker: 'B', jp: '大変でしたね。もう 具合は よくなりましたか。', id: 'Berat sekali ya. Apakah kondisimu sudah membaik?' },
      { speaker: 'A', jp: 'おかげさまで、今朝は すっかり 下がりました。昨日の ___2___ では どこまで 進みましたか。', id: 'Syukurlah, pagi ini sudah turun sepenuhnya. Pada pelajaran kemarin sampai mana materinya?' },
      { speaker: 'B', jp: '教科書の 第十二課を 勉強しましたよ。私の ノートを 貸して あげますから、コピーしても いいですよ。', id: 'Kami belajar bab dua belas buku teks lho. Saya pinjamkan catatan saya, jadi boleh kamu fotokopi kok.' },
      { speaker: 'A', jp: '本当ですか！ ありがとうございます。それから、何か ___3___ は 出ましたか。', id: 'Benarkah! Terima kasih banyak. Lalu, apakah ada PR yang diberikan?' },
      { speaker: 'B', jp: 'はい、短い 作文が 一つ ありました。金曜日の まえに 出さなければなりませんよ。', id: 'Ya, ada satu karangan pendek. Harus dikumpulkan sebelum hari Jumat lho.' },
      { speaker: 'A', jp: '分かりました。ノートを 読んでから、今晩 書いて おきます。', id: 'Mengerti. Setelah membaca catatan, malam ini akan saya tulis dulu.' },
      { speaker: 'B', jp: 'まだ 病み上がりですから、あまり 無理を しないで くださいね。', id: 'Karena baru sembuh dari sakit, jangan terlalu memaksakan diri ya.' }
    ],
    answers: ['熱', '授業', '宿題'],
    distractors: ['風邪', 'テスト', '仕事'],
    exp: '(1) 熱 (ねつ) = demam (熱が出る dan 下がりました = suhunya turun). (2) 授業 (じゅぎょう) = pelajaran kelas (kemarin belajar bab 12). (3) 宿題 (しゅくだい) = PR (宿題が出る = ada PR diberikan).',
    level: 'hard',
  },
  {
    title: 'Memilih Hadiah untuk Pesta Ulang Tahun Adik',
    lines: [
      { speaker: 'A', jp: '今度の 日曜日に 妹の 誕生日の ___1___ を するんですが、何を あげようか 迷って います。', id: 'Hari Minggu depan kami akan mengadakan pesta ulang tahun adik perempuan saya, tapi saya bingung mau memberinya apa.' },
      { speaker: 'B', jp: '妹さんは いくつに なりますか。どんな ___2___ が ありますか。', id: 'Adikmu jadi umur berapa? Dia punya hobi seperti apa?' },
      { speaker: 'A', jp: '十六歳です。絵を 描いたり、写真を 撮ったり するのが 好きなんですけれど。', id: 'Enam belas tahun. Dia suka menggambar, memotret foto, dan sebagainya sih.' },
      { speaker: 'B', jp: 'それなら、かわいい カメラケースや スケッチブックは どうですか。きっと 喜ぶと 思いますよ。', id: 'Kalau begitu, bagaimana dengan tas kamera yang lucu atau buku sketsa? Menurut saya dia pasti senang lho.' },
      { speaker: 'A', jp: 'いいですね！ 妹は 明るい ___3___ が 好きなので、黄色の ケースを 探して みます。', id: 'Bagus sekali! Karena adik saya suka warna cerah, saya akan coba mencari tas warna kuning.' },
      { speaker: 'B', jp: '駅の 前の デパートなら 種類が 多いですよ。日曜日が 来る まえに 行った ほうが いいですね。', id: 'Kalau di toserba depan stasiun jenisnya banyak lho. Sebaiknya pergi sebelum hari Minggu tiba ya.' },
      { speaker: 'A', jp: 'はい、明日 授業が 終わってから 買いに 行きます。相談に 乗って くれて ありがとう！', id: 'Ya, besok setelah pelajaran selesai saya akan pergi membelinya. Terima kasih sudah mau diajak berdiskusi!' },
      { speaker: 'B', jp: 'いいえ、すてきな プレゼントが 見つかると いいですね。', id: 'Sama-sama, semoga menemukan hadiah yang bagus ya.' }
    ],
    answers: ['パーティー', '趣味', '色'],
    distractors: ['旅行', '仕事', '音'],
    exp: '(1) パーティー = pesta (誕生日のパーティー). (2) 趣味 (しゅみ) = hobi (menggambar dan memotret). (3) 色 (いろ) = warna (明るい色 dan 黄色).',
    level: 'hard',
  },
  {
    title: 'Kesulitan Memahami Soal Bahasa Inggris',
    lines: [
      { speaker: 'A', jp: 'さっきから ずっと 悩んで いますね。何か 分からない ことが ありますか。', id: 'Dari tadi kamu terus terlihat bingung ya. Apakah ada sesuatu yang tidak dimengerti?' },
      { speaker: 'B', jp: '実は、___1___ の 長文を 読んで いるんですけれど、難しい 単語が 多くて 進まないんです。', id: 'Sebenarnya, saya sedang membaca teks panjang bahasa Inggris, tapi karena banyak kosakata sulit jadi tidak maju-maju.' },
      { speaker: 'A', jp: 'どれですか。見せて ください。ああ、この ___2___ は 文が 長いですね。', id: 'Yang mana? Tolong perlihatkan. Oh, soal ini kalimatnya panjang ya.' },
      { speaker: 'B', jp: '辞書を 引きながら 読んで いますけれど、正しい ___3___ が 選べないんです。', id: 'Saya membacanya sambil membuka kamus, tapi tidak bisa memilih jawaban yang benar.' },
      { speaker: 'A', jp: 'まず 主語と 動詞を 見つけてから 訳すと、ずっと 分かりやすくなりますよ。', id: 'Pertama kalau menemukan subjek dan kata kerja dulu baru diterjemahkan, akan jadi jauh lebih mudah dimengerti lho.' },
      { speaker: 'B', jp: '本当ですね！ 教えて もらって よく 分かりました。', id: 'Benar ya! Setelah diajari olehmu, saya jadi paham dengan baik.' },
      { speaker: 'A', jp: '明日の クラスまでに 全部 解かなければなりませんから、頑張って くださいね。', id: 'Karena harus menyelesaikan semuanya sebelum kelas besok, semangat ya.' },
      { speaker: 'B', jp: 'はい！ もう 一度 最初から 丁寧に 読んで みます。', id: 'Ya! Saya akan coba membacanya sekali lagi dengan teliti dari awal.' }
    ],
    answers: ['英語', '問題', '答え'],
    distractors: ['日本語', '質問', '意味'],
    exp: '(1) 英語 (えいご) = bahasa Inggris (teks panjang berbahasa Inggris dengan subjek dan kata kerja). (2) 問題 (もんだい) = soal (soal bacaan). (3) 答え (こたえ) = jawaban (memilih jawaban yang benar).',
    level: 'hard',
  },
  {
    title: 'Aturan Suara dan Latihan Musik di Asrama',
    lines: [
      { speaker: 'A', jp: '管理人さん、すみません。寮の ルールについて 確認しても いいですか。', id: 'Pak pengurus, permisi. Bolehkah saya memastikan tentang aturan asrama?' },
      { speaker: 'B', jp: 'はい、何ですか。どうぞ 聞いて ください。', id: 'Ya, ada apa? Silakan tanya.' },
      { speaker: 'A', jp: '部屋で ギターの ___1___ を したいんですが、夜でも 大丈夫ですか。', id: 'Saya ingin berlatih gitar di kamar, apakah malam hari juga tidak apa-apa?' },
      { speaker: 'B', jp: '夜 十時以降は 大きい ___2___ を 出してはいけません。ほかの 人の 迷惑に なりますので。', id: 'Setelah jam sepuluh malam tidak boleh mengeluarkan suara keras. Karena akan mengganggu orang lain.' },
      { speaker: 'A', jp: '分かりました。では、九時の まえなら 一階の ラウンジで ___3___ を 歌っても いいですか。', id: 'Mengerti. Kalau begitu, kalau sebelum jam sembilan, bolehkah menyanyikan lagu di ruang santai lantai satu?' },
      { speaker: 'B', jp: 'はい、九時までなら 構いませんよ。ただ、使った あとは きれいに 片付けて くださいね。', id: 'Ya, kalau sampai jam sembilan tidak masalah kok. Hanya saja, setelah dipakai tolong dirapikan dengan bersih ya.' },
      { speaker: 'A', jp: 'はい、必ず 守ります。丁寧に 教えて くださって ありがとうございます。', id: 'Ya, pasti saya patuhi. Terima kasih telah memberi tahu dengan sopan.' },
      { speaker: 'B', jp: 'いいえ、みんなで 気持ちよく 暮らせるように 協力して くださいね。', id: 'Tidak apa-apa, tolong kerja samanya agar semua bisa tinggal dengan nyaman ya.' }
    ],
    answers: ['練習', '音', '歌'],
    distractors: ['色', '仕事', '映画'],
    exp: '(1) 練習 (れんしゅう) = latihan (ギターの練習 = latihan gitar). (2) 音 (おと) = suara/bunyi (大きい音を出す = mengeluarkan suara keras). (3) 歌 (うた) = lagu (歌を歌う = menyanyikan lagu).',
    level: 'hard',
  },
  {
    title: 'Menjaga Kesehatan di Musim Dingin',
    lines: [
      { speaker: 'A', jp: '最近 急に 寒く なりましたね。会社の 中でも ___1___ を ひいて いる 人が 多いですよ。', id: 'Akhir-akhir ini tiba-tiba menjadi dingin ya. Di dalam kantor juga banyak orang yang sedang kena masuk angin lho.' },
      { speaker: 'B', jp: 'そうですね。特に 年末は ___2___ が 忙しいので、絶対に 休めませんね。', id: 'Benar juga. Terutama akhir tahun karena pekerjaan sibuk, sama sekali tidak bisa absen ya.' },
      { speaker: 'A', jp: '林さんは いつも 元気ですが、何か 気をつけて いる ことが ありますか。', id: 'Hayashi-san selalu sehat, apakah ada sesuatu yang kamu perhatikan?' },
      { speaker: 'B', jp: '外から 帰ってから、ご飯を 食べる まえに 必ず 手を 洗ったり うがいを したり して います。', id: 'Setelah pulang dari luar, sebelum makan saya selalu mencuci tangan, berkumur, dan sebagainya.' },
      { speaker: 'A', jp: '基本的な ことですけれど、毎日 続けるのが 大切だと 思いますね。', id: 'Hal dasar sih, tapi menurut saya melanjutkannya setiap hari itu penting ya.' },
      { speaker: 'B', jp: 'ええ、それに 栄養の ある 食べ物を 食べて、よく 寝なければなりません。', id: 'Ya, selain itu harus makan makanan bergizi dan tidur dengan cukup.' },
      { speaker: 'A', jp: 'なるほど。___3___ に なってからでは 遅いですから、私も 今日から 気をつけます。', id: 'Oh begitu. Karena kalau sudah jatuh sakit akan terlambat, mulai hari ini saya juga akan berhati-hati.' },
      { speaker: 'B', jp: 'はい、お互い 元気に この 冬を 乗り切りましょうね！', id: 'Ya, ayo kita saling melewati musim dingin ini dengan sehat ya!' }
    ],
    answers: ['風邪', '仕事', '病気'],
    distractors: ['熱', '趣味', '旅行'],
    exp: '(1) 風邪 (かぜ) = masuk angin/flu (風邪をひいている). (2) 仕事 (しごと) = pekerjaan (di kantor akhir tahun sibuk). (3) 病気 (びょうき) = sakit/penyakit (病気になる = jatuh sakit).',
    level: 'hard',
  }
];
