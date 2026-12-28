import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_THINGS: QuizDialogRaw[] = [
  {
    title: 'Meminjam Alat Tulis di Kelas',
    lines: [
      { speaker: 'A', jp: 'すみません、今朝 急いでいたので、___1___ を 家に 忘れました。', id: 'Maaf, karena pagi ini terburu-buru, saya lupa membawa pensil di rumah.' },
      { speaker: 'B', jp: 'あ、二本 持っていますよ。これ、使って ___2___ いいですよ。', id: 'Ah, saya bawa dua batang lho. Ini, boleh kamu pakai kok.' },
      { speaker: 'A', jp: '本当に ありがとうございます！ 助かりました。', id: 'Terima kasih banyak! Sangat terbantu.' },
      { speaker: 'B', jp: 'いいえ、どういたしまして。ノートは ありますか。', id: 'Sama-sama. Apakah kamu bawa buku catatan?' },
      { speaker: 'A', jp: 'はい、ノートは あります。すみませんが、消しゴムも ___3___ ください。', id: 'Ya, buku catatan ada. Maaf, tolong pinjamkan penghapus juga.' },
      { speaker: 'B', jp: 'はい、どうぞ。じゅぎょうが 終わってから 返して ください。', id: 'Ya, silakan. Tolong kembalikan setelah pelajaran selesai.' }
    ],
    answers: ['鉛筆', 'も', '貸して'],
    distractors: ['財布', '借りて'],
    exp: '(1) 鉛筆 (えんぴつ) = pensil. (2) Memberi izin memakai ～てもいいです. (3) 貸してください = tolong pinjamkan.',
    level: 'easy',
  },
  {
    title: 'Kamar yang Panas',
    lines: [
      { speaker: 'A', jp: '今日は とても 暑いですね。少し 空気を 入れ替えましょう。___1___ を 開けましょうか。', id: 'Hari ini sangat panas ya. Ayo ganti udara sedikit. Bagaimana kalau saya bukakan jendela?' },
      { speaker: 'B', jp: 'はい、お願いします。風が少し 入りますね。', id: 'Ya, tolong. Sedikit angin masuk ya.' },
      { speaker: 'A', jp: 'でも、まだ 暑いですね。___2___ も つけて ください。', id: 'Tapi masih panas ya. Tolong nyalakan AC juga.' },
      { speaker: 'B', jp: '分かりました。今 つけますね。少し 涼しく なりましたか。', id: 'Baik. Sekarang saya nyalakan ya. Sudah agak sejuk?' },
      { speaker: 'A', jp: 'ええ、ちょうど いいです。部屋を 出る 時、忘れずに 電気を ___3___ ね。', id: 'Ya, pas sekali. Saat keluar kamar, jangan lupa matikan lampu ya.' },
      { speaker: 'B', jp: 'はい、電気も エアコンも ちゃんと 消しますよ。', id: 'Ya, lampu maupun AC akan saya matikan dengan benar kok.' }
    ],
    answers: ['窓', 'エアコン', '消します'],
    distractors: ['鍵', '飲みます'],
    exp: '(1) 窓 (まど) = jendela. (2) エアコン = AC (dinyalakan dengan つける). (3) 電気を消します = mematikan lampu.',
    level: 'medium',
  },
  {
    title: 'Mencari Dompet yang Hilang',
    lines: [
      { speaker: 'A', jp: 'あれ、困りました。私の ___1___ が ありません。', id: 'Lho, gawat. Dompet saya tidak ada.' },
      { speaker: 'B', jp: 'えっ、本当ですか？ さっき 食堂で お金を 払いましたよね。', id: 'Eh, benarkah? Tadi di kantin kamu membayar uang kan.' },
      { speaker: 'A', jp: 'はい、その あと 教室へ 戻りました。', id: 'Ya, setelah itu saya kembali ke ruang kelas.' },
      { speaker: 'B', jp: '机の ___2___ に ありませんか。よく 見て ください。', id: 'Apakah tidak ada di atas meja? Tolong lihat baik-baik.' },
      { speaker: 'A', jp: '机には ないですが…あ、かばんの 一番 下に ___3___ ました！ よかったです。', id: 'Di meja tidak ada, tapi… ah, ada di paling bawah tas! Syukurlah.' },
      { speaker: 'B', jp: '本当に よかったですね。見つかって 安心しました。', id: 'Syukurlah ya. Saya lega karena sudah ketemu.' }
    ],
    answers: ['財布', '上', 'あり'],
    distractors: ['傘', 'い'],
    exp: '(1) 財布 (さいふ) = dompet. (2) 机の上に = di atas meja. (3) Keberadaan benda mati memakai ありました.',
    level: 'easy',
  },
  {
    title: 'Berbelanja Pakaian',
    lines: [
      { speaker: 'A', jp: 'すみません、この 白い ___1___ は いくらですか。', id: 'Permisi, kemeja putih ini berapa harganya?' },
      { speaker: 'B', jp: 'そちらは 二千円です。今 セール中なので とても ___2___ ですよ。', id: 'Yang itu 2.000 yen. Karena sedang diskon, sangat murah lho.' },
      { speaker: 'A', jp: '本当ですね！ 試着しても いいですか。', id: 'Benar juga! Bolehkah saya mencobanya?' },
      { speaker: 'B', jp: 'はい、どうぞ。サイズも ちょうど いいですね。', id: 'Ya, silakan. Ukurannya juga pas sekali ya.' },
      { speaker: 'A', jp: 'じゃあ、これと あの 黒い ___3___ を ください。', id: 'Kalau begitu, tolong ini dan celana panjang hitam di sana.' },
      { speaker: 'B', jp: 'かしこまりました。全部で 五千円に なります。', id: 'Baik. Semuanya menjadi 5.000 yen.' }
    ],
    answers: ['シャツ', '安い', 'ズボン'],
    distractors: ['高い', '時計'],
    exp: '(1) シャツ = kemeja. (2) 安い (やすい) = murah. (3) ズボン = celana panjang.',
    level: 'easy',
  },
  {
    title: 'Mengirim Surat ke Negara Asal',
    lines: [
      { speaker: 'A', jp: '久しぶりに 国に いる 母へ ___1___ を 送りたいです。', id: 'Sudah lama tidak mengirim, saya ingin mengirim surat untuk ibu di negara asal.' },
      { speaker: 'B', jp: 'いいですね。お母さんは きっと 喜びますよ。', id: 'Bagus ya. Ibumu pasti akan senang lho.' },
      { speaker: 'A', jp: '外国へ 送る 時は、郵便局で ___2___ を 買わなければ なりませんね。', id: 'Saat mengirim ke luar negeri, harus membeli prangko di kantor pos ya.' },
      { speaker: 'B', jp: 'はい、重さに よって 値段が 違いますから、窓口で 聞いて ください。', id: 'Ya, karena harganya berbeda tergantung berat, silakan tanya di loket.' },
      { speaker: 'A', jp: '分かりました。今、封筒の 上に 住所を ___3___ います。', id: 'Baik. Sekarang saya sedang menulis alamat di atas amplop.' },
      { speaker: 'B', jp: '書き終わったら、一緒に 郵便局へ 行きましょうか。', id: 'Setelah selesai menulis, bagaimana kalau kita pergi ke kantor pos bersama?' }
    ],
    answers: ['手紙', '切手', '書いて'],
    distractors: ['切符', '読んで'],
    exp: '(1) 手紙 (てがみ) = surat. (2) 切手 (きって) = prangko (bukan 切符 = tiket). (3) 書いています = sedang menulis.',
    level: 'medium',
  },
  {
    title: 'Lupa Membawa Payung Saat Hujan',
    lines: [
      { speaker: 'A', jp: 'あ、外は 雨が 降って いますよ。___1___ を 持って きましたか。', id: 'Ah, di luar sedang turun hujan lho. Apakah kamu bawa payung?' },
      { speaker: 'B', jp: 'いいえ、朝は 晴れて いたので、家に 置いて きました。', id: 'Tidak, karena pagi tadi cerah, saya tinggalkan di rumah.' },
      { speaker: 'A', jp: '駅まで 濡れて しまいますね。私の 傘は 大きいので、一緒に ___2___ ませんか。', id: 'Sampai stasiun nanti kehujanan ya. Karena payung saya besar, mau masuk (berpayung) bersama?' },
      { speaker: 'B', jp: 'いいんですか？ ありがとうございます！ 助かります。', id: 'Boleh? Terima kasih banyak! Sangat terbantu.' },
      { speaker: 'A', jp: 'コンビニで 新しい 傘を ___3___ ことも できますよ。', id: 'Bisa juga membeli payung baru di minimarket lho.' },
      { speaker: 'B', jp: 'そうですね、駅前の コンビニで 一本 買います。', id: 'Benar juga, saya akan beli satu di minimarket depan stasiun.' }
    ],
    answers: ['傘', '入り', '買う'],
    distractors: ['靴', '売る'],
    exp: '(1) 傘 (かさ) = payung. (2) 傘に入る = masuk ke bawah payung (berpayung bersama). (3) 買うことができます = bisa membeli.',
    level: 'hard',
  },
  {
    title: 'Sepatu Baru untuk Berlari',
    lines: [
      { speaker: 'A', jp: 'かっこいい 赤い ___1___ ですね！ 新しく 買いましたか。', id: 'Sepatu merah yang keren ya! Baru beli?' },
      { speaker: 'B', jp: 'はい、先週の 日曜日に デパートで 買いました。', id: 'Ya, saya beli hari Minggu minggu lalu di department store.' },
      { speaker: 'A', jp: 'とても ___2___ そうですね。履き心地は どうですか。', id: 'Kelihatannya sangat ringan ya. Bagaimana rasa memakainya?' },
      { speaker: 'B', jp: '軽くて 歩きやすいですよ。毎日 これを ___3___ 公園を 走っています。', id: 'Ringan dan nyaman untuk berjalan lho. Setiap hari saya memakai ini dan berlari di taman.' },
      { speaker: 'A', jp: 'いいですね。私も 運動用の 靴が 欲しいです。', id: 'Bagus ya. Saya juga ingin sepatu olahraga.' },
      { speaker: 'B', jp: '今度 一緒に デパートへ 見に 行きましょう。', id: 'Lain kali ayo pergi melihatnya bersama ke department store.' }
    ],
    answers: ['靴', '軽', '履いて'],
    distractors: ['帽子', '着て'],
    exp: '(1) 靴 (くつ) = sepatu. (2) 軽そう (かるそう) = kelihatannya ringan (sesuai 軽くて). (3) Memakai sepatu memakai kata kerja 履く (履いて).',
    level: 'easy',
  },
  {
    title: 'Kunci Pintu yang Terkunci',
    lines: [
      { speaker: 'A', jp: 'さあ、出かけましょう。部屋の ___1___ は 閉めましたか。', id: 'Ayo berangkat. Apakah pintu kamar sudah ditutup?' },
      { speaker: 'B', jp: 'はい、ドアも 窓も 全部 閉めましたよ。', id: 'Ya, pintu maupun jendela semuanya sudah ditutup lho.' },
      { speaker: 'A', jp: '部屋の ___2___ は かばんの 中に 入れましたか。', id: 'Apakah kunci kamar sudah dimasukkan ke dalam tas?' },
      { speaker: 'B', jp: 'あ、ちょっと 待って ください！ テーブルの 上に 忘れていました。', id: 'Ah, tunggu sebentar! Saya lupa di atas meja.' },
      { speaker: 'A', jp: '気がついて よかったです。忘れると 部屋に ___3___ なくなりますからね。', id: 'Syukurlah sadar. Soalnya kalau lupa nanti tidak bisa masuk kamar.' },
      { speaker: 'B', jp: 'はい、かばんの ポケットに 入れました。もう 大丈夫です。', id: 'Ya, sudah saya masukkan ke saku tas. Sekarang sudah aman.' }
    ],
    answers: ['ドア', '鍵', '入れ'],
    distractors: ['電話', '出れ'],
    exp: '(1) ドア = pintu. (2) 鍵 (かぎ) = kunci. (3) 入れなくなります = menjadi tidak bisa masuk.',
    level: 'easy',
  },
  {
    title: 'Kacamata dan Membaca Koran',
    lines: [
      { speaker: 'A', jp: 'お父さん、新聞の 字が 小さくて 見えにくいですね。', id: 'Ayah, huruf korannya kecil sehingga sulit terlihat ya.' },
      { speaker: 'B', jp: 'そうだね。私の ___1___ は どこに あるかな。', id: 'Benar juga ya. Kacamata saya ada di mana ya?' },
      { speaker: 'A', jp: 'テレビの 前に ___2___ ありましたよ。今 取って きますね。', id: 'Tadi diletakkan di depan TV lho. Sekarang saya ambilkan ya.' },
      { speaker: 'B', jp: 'ありがとう。これを かけると、よく ___3___ よ。', id: 'Terima kasih. Kalau memakai ini, terlihat jelas lho.' },
      { speaker: 'A', jp: 'よかったです。電気も もう少し 明るく しましょうか。', id: 'Syukurlah. Lampunya mau saya buat sedikit lebih terang juga?' },
      { speaker: 'B', jp: 'ありがとう。そうして くれると とても 読みやすいよ。', id: 'Terima kasih. Kalau begitu jadi sangat mudah dibaca.' }
    ],
    answers: ['眼鏡', '置いて', '見えます'],
    distractors: ['時計', '聞こえます'],
    exp: '(1) 眼鏡 (めがね) = kacamata (dipakai dengan かける). (2) 置いてありました = telah diletakkan di sana. (3) 見えます = terlihat.',
    level: 'easy',
  },
  {
    title: 'Hadiah Jam Tangan',
    lines: [
      { speaker: 'A', jp: '素敵な ___1___ ですね。いつも それを つけて いますね。', id: 'Jam tangan yang bagus ya. Kamu selalu memakainya ya.' },
      { speaker: 'B', jp: 'はい、二十歳の 誕生日に 父が ___2___ んです。', id: 'Ya, ayah memberikannya saat ulang tahun ke-20.' },
      { speaker: 'A', jp: 'とても 大切な ものなんですね。デザインも シンプルで いいですね。', id: 'Barang yang sangat berharga ya. Desainnya juga simpel dan bagus.' },
      { speaker: 'B', jp: 'ええ、時間も 正確だし、軽くて とても ___3___ やすいです。', id: 'Ya, waktunya akurat, dan ringan sehingga sangat mudah dipakai.' },
      { speaker: 'A', jp: 'これからも 長く 使えますね。', id: 'Ke depannya juga bisa dipakai lama ya.' },
      { speaker: 'B', jp: 'はい、ずっと 大切に 使おうと 思っています。', id: 'Ya, saya berniat memakainya dengan hati-hati terus.' }
    ],
    answers: ['時計', 'くれた', '使い'],
    distractors: ['写真', 'あげた'],
    exp: '(1) 時計 (とけい) = jam / jam tangan. (2) Pemberian dari ayah kepada pembicara memakai くれた. (3) 使いやすい = mudah dipakai.',
    level: 'easy',
  },
  {
    title: 'Memotret dengan Kamera',
    lines: [
      { speaker: 'A', jp: 'きれいな 景色ですね！ ここで 一緒に ___1___ を 撮りませんか。', id: 'Pemandangan yang indah ya! Maukah berfoto bersama di sini?' },
      { speaker: 'B', jp: 'いいですね！ でも、今日は ___2___ を 持って きませんでした。', id: 'Bagus sekali! Tapi hari ini saya tidak membawa kamera.' },
      { speaker: 'A', jp: '大丈夫ですよ、私の スマートフォンで 撮ります。', id: 'Tidak apa-apa kok, saya foto dengan smartphone saya.' },
      { speaker: 'B', jp: 'ありがとう。あ、あそこの 人に 頼んで ___3___ か。', id: 'Terima kasih. Ah, bagaimana kalau kita coba minta tolong orang di sana?' },
      { speaker: 'A', jp: 'そうですね。二人 一緒に 写りたいですからね。', id: 'Benar juga. Soalnya kita ingin masuk foto berdua ya.' },
      { speaker: 'B', jp: 'じゃあ、私が あの 人に 聞いて きますね。', id: 'Kalau begitu, saya pergi bertanya kepada orang itu ya.' }
    ],
    answers: ['写真', 'カメラ', 'みましょう'],
    distractors: ['地図', 'います'],
    exp: '(1) 写真を撮る = mengambil foto. (2) カメラ = kamera. (3) 頼んでみましょうか = bagaimana kalau mencoba minta tolong?',
    level: 'medium',
  },
  {
    title: 'Tas yang Berat',
    lines: [
      { speaker: 'A', jp: 'わあ、とても 大きい ___1___ ですね。中に 何が 入っていますか。', id: 'Wah, tas yang sangat besar ya. Di dalamnya berisi apa?' },
      { speaker: 'B', jp: 'パソコンと 辞書と、日本語の ___2___ が 三冊 入っています。', id: 'Berisi laptop, kamus, dan tiga jilid buku bahasa Jepang.' },
      { speaker: 'A', jp: 'それは とても ___3___ でしょう！ 少し 持ちましょうか。', id: 'Itu pasti sangat berat kan! Mau saya bawakan sedikit?' },
      { speaker: 'B', jp: 'いいえ、大丈夫です。もうすぐ 駅に 着きますから。', id: 'Tidak, tidak apa-apa. Soalnya sebentar lagi sampai stasiun.' },
      { speaker: 'A', jp: 'そうですか。階段では 気をつけて ください。', id: 'Begitu ya. Di tangga hati-hati ya.' },
      { speaker: 'B', jp: 'ありがとうございます。ゆっくり 歩きますね。', id: 'Terima kasih. Saya akan berjalan pelan-pelan ya.' }
    ],
    answers: ['かばん', '本', '重い'],
    distractors: ['財布', '軽い'],
    exp: '(1) かばん = tas. (2) 本 (ほん) = buku (satuan 冊). (3) 重い (おもい) = berat.',
    level: 'medium',
  },
  {
    title: 'Memakai Mantel di Musim Dingin',
    lines: [
      { speaker: 'A', jp: '外は 風が 強くて 寒いですよ。暖かい ___1___ を 着た ほうが いいです。', id: 'Di luar anginnya kencang dan dingin lho. Sebaiknya memakai mantel yang hangat.' },
      { speaker: 'B', jp: '本当ですか。じゃあ、この 黒い コートの 上に マフラーも ___2___ ますね。', id: 'Benarkah? Kalau begitu, di atas mantel hitam ini saya lilitkan syal juga ya.' },
      { speaker: 'A', jp: 'ええ、その ほうが 暖かいですよ。___3___ も かぶりますか。', id: 'Ya, itu lebih hangat lho. Apakah memakai topi juga?' },
      { speaker: 'B', jp: 'はい、耳が 冷たいですからね。準備が できました。', id: 'Ya, soalnya telinga dingin. Sudah siap.' },
      { speaker: 'A', jp: 'じゃあ、早く 行きましょう。', id: 'Kalau begitu ayo cepat pergi.' },
      { speaker: 'B', jp: 'はい、手袋も 持ったので もう 出かけられますよ。', id: 'Ya, karena saya sudah bawa sarung tangan juga, sekarang bisa berangkat kok.' }
    ],
    answers: ['コート', '巻き', '帽子'],
    distractors: ['ズボン', '履く'],
    exp: '(1) コート = mantel (dikonfirmasi pembicara B). (2) マフラーを巻く = melilitkan syal. (3) 帽子 (ぼうし) = topi (dipakai dengan かぶる).',
    level: 'medium',
  },
  {
    title: 'Membeli Meja dan Kursi Baru',
    lines: [
      { speaker: 'A', jp: '部屋の 模様替えを したんですか。新しい ___1___ が ありますね。', id: 'Apakah kamu menata ulang kamar? Ada meja belajar baru ya.' },
      { speaker: 'B', jp: 'はい、前の 机は 小さかったので、広くて 白い 机を ___2___。', id: 'Ya, karena meja sebelumnya kecil, saya membeli meja putih yang luas.' },
      { speaker: 'A', jp: 'パソコンを 置いても 余裕が あって いいですね！', id: 'Meskipun menaruh komputer masih lega, bagus ya!' },
      { speaker: 'B', jp: 'ええ、それに この ___3___ も 座りやすいですよ。', id: 'Ya, selain itu kursi ini juga nyaman diduduki lho.' },
      { speaker: 'A', jp: 'これなら 毎日 楽しく 勉強 できますね。', id: 'Kalau begini setiap hari bisa belajar dengan senang ya.' },
      { speaker: 'B', jp: 'はい、これから もっと 日本語を 頑張ります。', id: 'Ya, mulai sekarang saya akan lebih giat belajar bahasa Jepang.' }
    ],
    answers: ['机', '買いました', '椅子'],
    distractors: ['本棚', '売りました'],
    exp: '(1) 机 (つくえ) = meja belajar. (2) 買いました = sudah membeli. (3) 椅子 (いす) = kursi (sesuai 座りやすい).',
    level: 'medium',
  },
  {
    title: 'Menggunakan Kamus Elektronik',
    lines: [
      { speaker: 'A', jp: '山田さん、それは 何ですか。とても 小さい パソコンですか。', id: 'Yamada-san, itu apa? Komputer yang sangat kecil?' },
      { speaker: 'B', jp: 'いいえ、これは 電子___1___ です。漢字や 英語を 調べる 時に 使います。', id: 'Bukan, ini kamus elektronik. Saya pakai saat mencari kanji atau bahasa Inggris.' },
      { speaker: 'A', jp: '紙の 辞書 ___2___ 軽くて 便利そうですね。', id: 'Kelihatannya lebih ringan dan praktis daripada kamus kertas ya.' },
      { speaker: 'B', jp: 'はい、かばんに 入れやすいですし、発音も ___3___ ことができますよ。', id: 'Ya, mudah dimasukkan ke tas, dan bisa mendengarkan pelafalannya juga lho.' },
      { speaker: 'A', jp: 'へえ、すごいですね！ 私も 今度 電気屋で 見て みます。', id: 'Wah, hebat ya! Lain kali saya juga mau coba lihat di toko elektronik.' },
      { speaker: 'B', jp: 'いろいろな 種類が ありますから、きっと いい ものが 見つかりますよ。', id: 'Karena ada berbagai macam jenis, pasti akan ketemu yang bagus lho.' }
    ],
    answers: ['辞書', 'より', '聞く'],
    distractors: ['新聞', '読む'],
    exp: '(1) 電子辞書 (でんしじしょ) = kamus elektronik. (2) より = daripada (perbandingan). (3) 発音を聞くことができる = bisa mendengar pelafalan.',
    level: 'hard',
  }
];
