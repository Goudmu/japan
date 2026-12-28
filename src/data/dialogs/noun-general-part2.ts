import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_GENERAL_PART2: QuizDialogRaw[] = [
  {
    title: 'Mengisi Formulir Pendaftaran Kelas',
    lines: [
      { speaker: 'A', jp: 'すみません、この 紙に 何を 書けば いいですか。', id: 'Permisi, di kertas ini saya harus menulis apa?' },
      { speaker: 'B', jp: 'まず、一番 上に お___1___ を 書いて ください。', id: 'Pertama, tolong tulis nama Anda di bagian paling atas.' },
      { speaker: 'A', jp: 'はい、書きました。次の 行には 何を 書きますか。', id: 'Baik, sudah saya tulis. Di baris berikutnya menulis apa?' },
      { speaker: 'B', jp: '今 住んで いる ___2___ を 書いて ください。', id: 'Tolong tulis alamat tempat tinggal Anda sekarang.' },
      { speaker: 'A', jp: '分かりました。一番 下は ___3___ ですね。', id: 'Mengerti. Bagian paling bawah adalah nomor telepon ya.' },
      { speaker: 'B', jp: 'はい、そうです。書いたら、こちらへ 出して ください。', id: 'Ya, benar. Setelah selesai menulis, tolong serahkan ke sini.' }
    ],
    answers: ['名前', '住所', '電話番号'],
    distractors: ['仕事', '趣味'],
    exp: '(1) お名前 (おなまえ) = nama (bentuk sopan). (2) 住所 (じゅうしょ) = alamat tempat tinggal. (3) 電話番号 (でんわばんごう) = nomor telepon.',
    level: 'medium',
  },
  {
    title: 'Memilih Warna Tas Baru',
    lines: [
      { speaker: 'A', jp: 'この かばん、とても 軽くて 使いやすそうですね。', id: 'Tas ini kelihatannya sangat ringan dan mudah dipakai ya.' },
      { speaker: 'B', jp: '本当ですね。どの ___1___ が いいと 思いますか。', id: 'Benar ya. Menurutmu warna yang mana yang bagus?' },
      { speaker: 'A', jp: '私は 明るい 青が いいと 思いますよ。', id: 'Menurut saya biru muda bagus lho.' },
      { speaker: 'B', jp: '私も 青が ___2___ です。黒も きれいですが、青に しましょう。', id: 'Saya juga suka biru. Hitam juga bagus, tapi pilih biru saja.' },
      { speaker: 'A', jp: '学校へ 行く ときも 毎日 使えますね。', id: 'Saat pergi ke sekolah juga bisa dipakai setiap hari ya.' },
      { speaker: 'B', jp: 'はい！ 今日 この 青い かばんを ___3___。', id: 'Ya! Hari ini saya akan membeli tas biru ini.' }
    ],
    answers: ['色', '好き', '買います'],
    distractors: ['音', '高い'],
    exp: '(1) 色 (いろ) = warna (sesuai 青 dan 黒). (2) 好き (すき) = suka. (3) 買います (かいます) = membeli.',
    level: 'easy',
  },
  {
    title: 'Suara Musik dari Kamar Sebelah',
    lines: [
      { speaker: 'A', jp: 'あれ、隣の 部屋から 何か ___1___ が 聞こえますね。', id: 'Eh, dari kamar sebelah terdengar suara sesuatu ya.' },
      { speaker: 'B', jp: 'ああ、隣の 人は 毎晩 ピアノを 弾いて いるんですよ。', id: 'Oh, orang di sebelah memang bermain piano setiap malam lho.' },
      { speaker: 'A', jp: 'とても きれいな ___2___ ですね。上手ですね。', id: 'Musik yang sangat indah ya. Pandai sekali ya.' },
      { speaker: 'B', jp: 'ええ、音楽の 学校の 学生だそうです。', id: 'Ya, katanya dia mahasiswa sekolah musik.' },
      { speaker: 'A', jp: 'でも、夜 十時からは とても ___3___ に なりますよ。', id: 'Tapi mulai jam sepuluh malam menjadi sangat tenang lho.' },
      { speaker: 'B', jp: 'それは よかったですね。ゆっくり 寝られますね。', id: 'Syukurlah kalau begitu. Jadi bisa tidur dengan tenang ya.' }
    ],
    answers: ['音', '音楽', '静か'],
    distractors: ['色', '映画'],
    exp: '(1) 音 (おと) = suara/bunyi (sesuai 聞こえます = terdengar). (2) 音楽 (おんがく) = musik. (3) 静か (しずか) = tenang/sunyi.',
    level: 'easy',
  },
  {
    title: 'Belajar Bahasa Inggris di Sekolah',
    lines: [
      { speaker: 'A', jp: '今日の 午後は 何の ___1___ が ありますか。', id: 'Siang hari ini ada pelajaran apa?' },
      { speaker: 'B', jp: '二時から ___2___ の クラスが あります。外国人の 先生が 教えて くれます。', id: 'Mulai jam dua ada kelas bahasa Inggris. Guru orang asing yang mengajar.' },
      { speaker: 'A', jp: 'いいですね！ 話す 機会が たくさん ありますか。', id: 'Bagus ya! Apakah ada banyak kesempatan berbicara?' },
      { speaker: 'B', jp: 'はい、毎回 友達と 会話の ___3___ を します。', id: 'Ya, setiap kali kami melakukan latihan percakapan bersama teman.' },
      { speaker: 'A', jp: '私も 英語を 話せるように なりたいです。', id: 'Saya juga ingin bisa berbicara bahasa Inggris.' },
      { speaker: 'B', jp: '一緒に 頑張りましょう！ とても 楽しい クラスですよ。', id: 'Ayo semangat bersama! Kelasnya sangat menyenangkan lho.' }
    ],
    answers: ['授業', '英語', '練習'],
    distractors: ['仕事', '旅行'],
    exp: '(1) 授業 (じゅぎょう) = pelajaran/kelas. (2) 英語 (えいご) = bahasa Inggris (dikonfirmasi kalimat ke-5). (3) 会話の練習 = latihan percakapan.',
    level: 'medium',
  },
  {
    title: 'Menanyakan Nomor Ruang Kelas',
    lines: [
      { speaker: 'A', jp: 'すみません、ちょっと ___1___ しても いいですか。', id: 'Permisi, bolehkah saya bertanya sebentar?' },
      { speaker: 'B', jp: 'はい、何ですか。どうぞ。', id: 'Ya, ada apa? Silakan.' },
      { speaker: 'A', jp: '次の 日本語の ___2___ は どこですか。', id: 'Ruang kelas bahasa Jepang berikutnya di mana?' },
      { speaker: 'B', jp: '三階の 三〇五号室ですよ。ドアに ___3___ が 書いて あります。', id: 'Ruang 305 di lantai tiga lho. Di pintu tertulis nomornya.' },
      { speaker: 'A', jp: '三階の 三〇五ですね。よく 分かりました。', id: '305 di lantai tiga ya. Saya paham dengan baik.' },
      { speaker: 'B', jp: 'どういたしまして。エレベーターは あちらですよ。', id: 'Sama-sama. Liftnya di sebelah sana lho.' }
    ],
    answers: ['質問', '教室', '番号'],
    distractors: ['答え', '名前'],
    exp: '(1) 質問してもいいですか = bolehkah bertanya? (2) 教室 (きょうしつ) = ruang kelas. (3) 番号 (ばんごう) = nomor.',
    level: 'easy',
  },
  {
    title: 'Berbicara Tentang Pekerjaan Impian',
    lines: [
      { speaker: 'A', jp: '大学を 卒業したら、どんな ___1___ が したいですか。', id: 'Setelah lulus universitas, pekerjaan seperti apa yang ingin kamu lakukan?' },
      { speaker: 'B', jp: '私は 旅行の ___2___ で 働きたいと 思って います。', id: 'Saya ingin bekerja di perusahaan wisata.' },
      { speaker: 'A', jp: 'いいですね！ どうして 旅行の 仕事が いいんですか。', id: 'Bagus ya! Kenapa ingin pekerjaan wisata?' },
      { speaker: 'B', jp: 'いろいろな 国へ 行って、___3___ や 英語を 使いたいからです。', id: 'Karena saya ingin pergi ke berbagai negara dan menggunakan bahasa Jepang serta bahasa Inggris.' },
      { speaker: 'A', jp: 'すてきな 夢ですね。きっと 叶いますよ。', id: 'Impian yang indah ya. Pasti akan terwujud lho.' },
      { speaker: 'B', jp: 'ありがとうございます。今から たくさん 勉強します。', id: 'Terima kasih banyak. Mulai sekarang saya akan belajar banyak.' }
    ],
    answers: ['仕事', '会社', '日本語'],
    distractors: ['趣味', '学校'],
    exp: '(1) 仕事 (しごと) = pekerjaan. (2) 旅行の会社 = perusahaan perjalanan/wisata. (3) 日本語 (にほんご) = bahasa Jepang.',
    level: 'easy',
  },
  {
    title: 'Olahraga Favorit di Akhir Pekan',
    lines: [
      { speaker: 'A', jp: '佐藤さんは 何か ___1___ を して いますか。', id: 'Apakah Sato-san melakukan olahraga sesuatu?' },
      { speaker: 'B', jp: 'はい、毎週 日曜日に 公園で サッカーの ___2___ を して います。', id: 'Ya, setiap hari Minggu saya berlatih sepak bola di taman.' },
      { speaker: 'A', jp: 'いいですね！ チームで やって いるんですか。', id: 'Bagus ya! Apakah melakukannya dalam tim?' },
      { speaker: 'B', jp: 'ええ、会社の 友達と 十人ぐらいで 集まります。', id: 'Ya, saya berkumpul sekitar sepuluh orang dengan teman kantor.' },
      { speaker: 'A', jp: '体を 動かすと、とても ___3___ ですね。', id: 'Kalau menggerakkan tubuh, rasanya sangat menyenangkan ya.' },
      { speaker: 'B', jp: 'はい、今度 よかったら 見学に 来て くださいね。', id: 'Ya, lain kali kalau berkenan silakan datang menonton ya.' }
    ],
    answers: ['スポーツ', '練習', '楽しい'],
    distractors: ['音楽', '難しい'],
    exp: '(1) スポーツ = olahraga (sesuai サッカー). (2) 練習 (れんしゅう) = latihan. (3) 楽しい (たのしい) = menyenangkan.',
    level: 'medium',
  },
  {
    title: 'Mengukur Suhu Badan Saat Demam',
    lines: [
      { speaker: 'A', jp: '顔色が あまり よくないですね。どこか 具合が 悪いですか。', id: 'Warna wajahmu tidak begitu baik ya. Apakah ada bagian tubuh yang tidak enak?' },
      { speaker: 'B', jp: '朝から 頭が 痛くて、少し ___1___ が ある みたいです。', id: 'Sejak pagi kepala saya sakit, sepertinya agak demam.' },
      { speaker: 'A', jp: 'それは いけませんね。___2___ か 疲れかもしれませんよ。', id: 'Wah tidak baik itu. Mungkin sakit atau kelelahan lho.' },
      { speaker: 'B', jp: '午後の 授業は ___3___ して、早く 家へ 帰ろうと 思います。', id: 'Saya pikir pelajaran siang saya libur/absen saja dan pulang cepat ke rumah.' },
      { speaker: 'A', jp: 'そうして ください。先生には 私から 伝えて おきますね。', id: 'Tolong lakukan itu. Nanti saya sampaikan kepada guru ya.' },
      { speaker: 'B', jp: '本当に ありがとうございます。助かります。', id: 'Terima kasih banyak. Sangat membantu.' }
    ],
    answers: ['熱', '病気', '休み'],
    distractors: ['音', '仕事'],
    exp: '(1) 熱がある = mengalami demam. (2) 病気 (びょうき) = sakit/penyakit. (3) 休み (やすみ) = libur/absen.',
    level: 'hard',
  },
  {
    title: 'Meminjam Kamus di Perpustakaan',
    lines: [
      { speaker: 'A', jp: 'すみません、この 本に 出て くる ___1___ が 分からないんです。', id: 'Permisi, saya tidak mengerti kata yang muncul di buku ini.' },
      { speaker: 'B', jp: 'どれですか。見せて ください。ああ、これは あまり 使わない 言葉ですね。', id: 'Yang mana? Coba perlihatkan. Oh, ini kata yang jarang dipakai ya.' },
      { speaker: 'A', jp: '図書館の ___2___ で 調べても いいですか。', id: 'Bolehkah saya mencarinya di kamus perpustakaan?' },
      { speaker: 'B', jp: 'はい、あそこの 棚に 大きな 辞書が ありますよ。すぐ ___3___ が 分かります。', id: 'Ya, di rak sebelah sana ada kamus besar lho. Artinya akan langsung ketahuan.' },
      { speaker: 'A', jp: 'ありがとうございます。すぐ 調べて みます。', id: 'Terima kasih banyak. Akan segera saya coba cari.' },
      { speaker: 'B', jp: 'まだ 分からなかったら、いつでも 聞いて くださいね。', id: 'Kalau masih belum mengerti, silakan tanya kapan saja ya.' }
    ],
    answers: ['言葉', '辞書', '意味'],
    distractors: ['番号', '手紙'],
    exp: '(1) 言葉 (ことば) = kata (dikonfirmasi kalimat ke-2). (2) 辞書 (じしょ) = kamus. (3) 意味 (いみ) = arti/makna.',
    level: 'easy',
  },
  {
    title: 'Menyiapkan Soal Latihan Ujian',
    lines: [
      { speaker: 'A', jp: '来週の 金曜日に 大切な ___1___ が ありますね。', id: 'Hari Jumat minggu depan ada ujian yang penting ya.' },
      { speaker: 'B', jp: 'はい、私は 今 教科書の 練習___2___ を やって いるところです。', id: 'Ya, saya sekarang sedang mengerjakan soal latihan di buku pelajaran.' },
      { speaker: 'A', jp: '難しい ところは ありますか。', id: 'Apakah ada bagian yang sulit?' },
      { speaker: 'B', jp: '十番の ___3___ が よく 分かりません。一緒に 考えて くれませんか。', id: 'Saya tidak begitu paham jawaban nomor sepuluh. Maukah kamu memikirkannya bersama?' },
      { speaker: 'A', jp: 'いいですよ。どれどれ、この 文法を 使えば できますよ。', id: 'Boleh. Coba lihat, kalau memakai tata bahasa ini bisa kok.' },
      { speaker: 'B', jp: 'なるほど！ よく 分かりました。ありがとうございます。', id: 'Oh begitu! Saya paham dengan baik. Terima kasih banyak.' }
    ],
    answers: ['テスト', '問題', '答え'],
    distractors: ['パーティー', '質問'],
    exp: '(1) テスト = ujian. (2) 練習問題 (れんしゅうもんだい) = soal latihan. (3) 答え (こたえ) = jawaban.',
    level: 'medium',
  },
  {
    title: 'Mengajak Teman ke Pesta Kelas',
    lines: [
      { speaker: 'A', jp: '今月の 終わりに、クラスの みんなで ___1___ を 開きますよ。', id: 'Di akhir bulan ini, seluruh kelas akan mengadakan pesta lho.' },
      { speaker: 'B', jp: 'わあ、いいですね！ 何か 持って 行った ほうが いいですか。', id: 'Wah, bagus sekali! Apakah sebaiknya membawa sesuatu?' },
      { speaker: 'A', jp: 'みんな 自分の 国の ___2___ を 一つ 作って 持って 来る 予定です。', id: 'Semuanya berencana membuat dan membawa satu masakan dari negara masing-masing.' },
      { speaker: 'B', jp: '面白いですね！ 私は インドネシアの 焼き飯を 作ります。', id: 'Menarik sekali! Saya akan membuat nasi goreng Indonesia.' },
      { speaker: 'A', jp: 'おいしそうですね！ いろいろな 料理が 食べられて ___3___ です。', id: 'Kelihatannya enak ya! Tidak sabar karena bisa makan berbagai masakan.' },
      { speaker: 'B', jp: 'ええ、みんなと たくさん 話せるのも うれしいですね。', id: 'Ya, senang juga bisa banyak mengobrol dengan semuanya ya.' }
    ],
    answers: ['パーティー', '料理', '楽しみ'],
    distractors: ['テスト', '宿題'],
    exp: '(1) パーティーを開く = mengadakan pesta. (2) 料理 (りょうり) = masakan (dikonfirmasi kalimat ke-5). (3) 楽しみ (たのしみ) = menantikan/tidak sabar.',
    level: 'hard',
  },
  {
    title: 'Berbagi Foto Perjalanan Liburan',
    lines: [
      { speaker: 'A', jp: '夏休みの 北海道___1___ は どうでしたか。', id: 'Bagaimana perjalanan liburan musim panas ke Hokkaido?' },
      { speaker: 'B', jp: 'とても 楽しかったです！ 涼しくて 食べ物も おいしかったですよ。', id: 'Sangat menyenangkan! Sejuk dan makanannya juga enak lho.' },
      { speaker: 'A', jp: '___2___ を たくさん 撮りましたか。ぜひ 見たいです。', id: 'Apakah memotret banyak foto? Saya ingin sekali melihatnya.' },
      { speaker: 'B', jp: 'はい、これです。広い 花畑が とても ___3___ でしたよ。', id: 'Ya, ini dia. Ladang bunga yang luas sangat indah lho.' },
      { speaker: 'A', jp: 'わあ、本当に 絵みたいですね！ 私も 行って みたいです。', id: 'Wah, benar-benar seperti lukisan ya! Saya juga ingin mencoba pergi.' },
      { speaker: 'B', jp: 'おすすめですよ。今度 いい ホテルも 教えますね。', id: 'Sangat direkomendasikan lho. Lain kali saya beri tahu hotel yang bagus juga ya.' }
    ],
    answers: ['旅行', '写真', 'きれい'],
    distractors: ['仕事', '映画'],
    exp: '(1) 北海道旅行 = perjalanan wisata Hokkaido. (2) 写真を撮る = memotret foto. (3) きれい = indah/cantik.',
    level: 'hard',
  },
  {
    title: 'Latihan Menulis Surat dalam Bahasa Jepang',
    lines: [
      { speaker: 'A', jp: '今、何を 書いて いるんですか。宿題ですか。', id: 'Sekarang sedang menulis apa? Apakah PR?' },
      { speaker: 'B', jp: 'いいえ、日本の 友達に ___1___ を 書いて いるんです。', id: 'Bukan, saya sedang menulis surat untuk teman di Jepang.' },
      { speaker: 'A', jp: 'すごいですね！ 全部 日本語で 書いて いるんですか。', id: 'Hebat ya! Apakah ditulis semuanya dalam bahasa Jepang?' },
      { speaker: 'B', jp: 'はい、まだ 難しい ___2___ は 書けませんが、ひらがなで 頑張って います。', id: 'Ya, saya belum bisa menulis kanji yang sulit, tapi saya berusaha dengan hiragana.' },
      { speaker: 'A', jp: '気持ちが 伝われば、___3___ は ちゃんと 分かりますよ。', id: 'Asalkan perasaannya tersampaikan, artinya pasti akan dimengerti dengan baik lho.' },
      { speaker: 'B', jp: 'そうですね。書き終わったら、郵便局へ 出しに 行きます。', id: 'Benar juga ya. Setelah selesai menulis, saya akan pergi ke kantor pos untuk mengirimnya.' }
    ],
    answers: ['手紙', '漢字', '意味'],
    distractors: ['新聞', '英語'],
    exp: '(1) 手紙 (てがみ) = surat (sesuai 郵便局へ出す = mengirim ke kantor pos). (2) 漢字 (かんじ) = huruf kanji (kontras dengan ひらがな). (3) 意味 (いみ) = arti/maksud.',
    level: 'hard',
  },
  {
    title: 'Mencari Film Baru untuk Ditonton',
    lines: [
      { speaker: 'A', jp: '今度の 日曜日、何か 予定が ありますか。', id: 'Hari Minggu depan apakah ada rencana sesuatu?' },
      { speaker: 'B', jp: '特に ありません。家で ゆっくり ___1___ を 見ようと 思って います。', id: 'Tidak ada yang khusus. Saya berencana menonton film dengan santai di rumah.' },
      { speaker: 'A', jp: '私も 映画を 見るのが ___2___ なんです。どんな 種類が 好きですか。', id: 'Hobi saya juga menonton film lho. Suka jenis yang seperti apa?' },
      { speaker: 'B', jp: 'コメディーや アニメが 好きです。何か ___3___ 映画を 知って いますか。', id: 'Saya suka komedi dan anime. Apakah kamu tahu film yang menarik?' },
      { speaker: 'A', jp: '最近 見た 日本の アニメが とても よかったですよ。後で 名前を 送りますね。', id: 'Anime Jepang yang saya tonton baru-baru ini sangat bagus lho. Nanti saya kirim judulnya ya.' },
      { speaker: 'B', jp: 'わあ、ありがとう！ 日曜日が 楽しみに なりました。', id: 'Wah, terima kasih! Hari Minggu jadi saya nantikan.' }
    ],
    answers: ['映画', '趣味', '面白い'],
    distractors: ['音楽', '仕事'],
    exp: '(1) 映画 (えいが) = film (dikonfirmasi kalimat ke-3). (2) 趣味 (しゅみ) = hobi. (3) 面白い (おもしろい) = menarik.',
    level: 'medium',
  },
  {
    title: 'Mengecek Tugas Sekolah Sebelum Pulang',
    lines: [
      { speaker: 'A', jp: '今日の 授業は 終わりましたね。もう 帰りますか。', id: 'Pelajaran hari ini sudah selesai ya. Apakah sudah mau pulang?' },
      { speaker: 'B', jp: 'はい、その 前に 今日の ___1___ を 確認して おきます。', id: 'Ya, sebelum itu saya akan mengecek PR hari ini dulu.' },
      { speaker: 'A', jp: 'ワークブックの 十ページと、作文が 一つ ありましたよ。', id: 'Ada halaman sepuluh buku latihan dan satu karangan lho.' },
      { speaker: 'B', jp: 'ああ、ありがとう！ 忘れないように ___2___ に 書いて おきます。', id: 'Oh, terima kasih! Supaya tidak lupa saya catat dulu di buku catatan.' },
      { speaker: 'A', jp: '作文は 次の 月曜日に 出しますから、___3___ くださいね。', id: 'Karena karangan dikumpulkan hari Senin depan, jangan lupa ya.' },
      { speaker: 'B', jp: '分かりました！ 土曜日の 午前中に 書く つもりです。', id: 'Mengerti! Saya berencana menulisnya pada Sabtu pagi.' }
    ],
    answers: ['宿題', 'ノート', '忘れないで'],
    distractors: ['テスト', '辞書'],
    exp: '(1) 宿題 (しゅくだい) = PR/tugas rumah. (2) ノート = buku catatan. (3) 忘れないでください = tolong jangan lupa.',
    level: 'hard',
  }
];
