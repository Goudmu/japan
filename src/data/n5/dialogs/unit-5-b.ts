import type { QuizDialogRaw } from '@/data/dialogs/types';

export const N5_DIALOGS_UNIT_5_B: QuizDialogRaw[] = [
  // =========================================================================
  // MEDIUM (8)
  // =========================================================================
  {
    title: 'Membandingkan Dua Sweter di Department Store',
    lines: [
      {
        speaker: 'A',
        jp: 'この赤いセーターと青いセーターと、___1___がいいと思いますか。',
        id: 'Antara sweter merah ini dan sweter biru ini, menurutmu yang mana yang bagus?',
      },
      {
        speaker: 'B',
        jp: 'どちらもすてきですね。でも、青いほうがあたたかそうですよ。',
        id: 'Keduanya bagus ya. Tapi yang biru kelihatannya lebih hangat.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。赤いセーターは青いセーター___2___すこし安いです。',
        id: 'Begitu ya. Sweter merah sedikit lebih murah daripada sweter biru.',
      },
      {
        speaker: 'B',
        jp: 'まず、両方___3___みませんか。',
        id: 'Pertama-tama, bagaimana kalau coba memakai keduanya?',
      },
      {
        speaker: 'A',
        jp: 'いいですね。お店の人に聞いてみます。',
        id: 'Ide bagus. Aku coba tanya ke pegawai toko.',
      },
      {
        speaker: 'B',
        jp: 'はい、ここで待っていますね。',
        id: 'Baik, aku tunggu di sini ya.',
      },
    ],
    answers: ['どちら', 'より', '着て'],
    distractors: ['どれ', 'から', 'はいて'],
    exp: '`どちら` digunakan untuk memilih di antara dua benda. `より` berarti "daripada" dalam kalimat perbandingan. `着て` berasal dari `着る` (memakai pakaian bagian atas seperti sweter), berbeda dengan `はく` untuk celana atau sepatu.',
    level: 'medium',
  },
  {
    title: 'Menata Perabot di Kamar Baru',
    lines: [
      {
        speaker: 'A',
        jp: '新しい部屋は広くていいですね。つくえは___1___に置きますか。',
        id: 'Kamar barunya luas dan bagus ya. Mejanya mau ditaruh di mana?',
      },
      {
        speaker: 'B',
        jp: 'まどの___2___に置きたいです。明るいですから。',
        id: 'Aku ingin menaruhnya di dekat jendela. Karena terang.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。じゃあ、本だなはベッドのよこに___3___か。',
        id: 'Bagus tuh. Kalau begitu, mari kita taruh rak bukunya di samping tempat tidur ya?',
      },
      {
        speaker: 'B',
        jp: 'はい、そうすると本が取りやすいですね。',
        id: 'Ya, kalau begitu bukunya jadi mudah diambil.',
      },
      {
        speaker: 'A',
        jp: 'この大きいテーブルは部屋のまん中にしましょう。',
        id: 'Meja besar ini kita taruh di tengah ruangan saja.',
      },
      {
        speaker: 'B',
        jp: '手伝ってくれて、本当にありがとうございます。',
        id: 'Terima kasih banyak sudah membantu.',
      },
    ],
    answers: ['どこ', 'そば', '置きましょう'],
    distractors: ['いつ', 'なか', '座りましょう'],
    exp: '`どこ` menanyakan tempat ("di mana"). `そば` berarti "di dekat/di samping" (`まどのそば`). `置きましょう` berarti "mari kita letakkan" dari kata kerja `置く` (meletakkan).',
    level: 'medium',
  },
  {
    title: 'Mencari Kacamata di Ruang Tamu',
    lines: [
      {
        speaker: 'A',
        jp: 'あれ、ぼくのめがねを知りませんか。さっきまで___1___いたんですが。',
        id: 'Lho, apakah kamu tahu kacamataku di mana? Padahal tadi aku memakainya.',
      },
      {
        speaker: 'B',
        jp: 'さっき、ソファーの___2___に置いていませんでしたか。',
        id: 'Tadi bukankah kamu menaruhnya di atas sofa?',
      },
      {
        speaker: 'A',
        jp: '見てみましたが、ありませんでした。かばんの中にもないんです。',
        id: 'Sudah aku lihat, tapi tidak ada. Di dalam tas juga tidak ada.',
      },
      {
        speaker: 'B',
        jp: 'あ、テレビのよこにありますよ。新聞のしたです。',
        id: 'Ah, ada di samping TV tuh. Di bawah koran.',
      },
      {
        speaker: 'A',
        jp: '本当だ！新聞を読むときに、そこに置いたのを___3___。',
        id: 'Benar! Aku lupa kalau tadi menaruhnya di situ saat membaca koran.',
      },
      {
        speaker: 'B',
        jp: '見つかってよかったですね。',
        id: 'Syukurlah sudah ketemu.',
      },
    ],
    answers: ['かけて', '上', '忘れました'],
    distractors: ['かぶって', '外', '覚えました'],
    exp: 'Untuk memakai kacamata digunakan kata kerja `かける` (`かけていた`). `ソファーの上` berarti "di atas sofa". `忘れました` berarti "lupa", sesuai konteks lupa menaruh kacamata.',
    level: 'medium',
  },
  {
    title: 'Membeli Sepatu Olahraga yang Pas',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、この白いくつを___1___みてもいいですか。',
        id: 'Permisi, bolehkah saya mencoba memakai sepatu putih ini?',
      },
      {
        speaker: 'B',
        jp: 'はい、どうぞ。サイズはいかがですか。',
        id: 'Ya, silakan. Bagaimana ukurannya?',
      },
      {
        speaker: 'A',
        jp: 'うーん、ちょっと小さいですね。___2___大きいサイズはありますか。',
        id: 'Hmm, agak kekecilan ya. Apakah ada ukuran yang sedikit lebih besar?',
      },
      {
        speaker: 'B',
        jp: 'かしこまりました。25センチを持ってきますので、少々お待ちください。',
        id: 'Baik. Saya akan bawakan ukuran 25 cm, mohon tunggu sebentar.',
      },
      {
        speaker: 'A',
        jp: 'あ、これは___3___いいです。歩きやすいですね。',
        id: 'Ah, ini pas sekali. Nyaman dipakai berjalan ya.',
      },
      {
        speaker: 'B',
        jp: 'よかったです。では、こちらになさいますか。',
        id: 'Syukurlah. Kalau begitu, apakah Anda jadi mengambil yang ini?',
      },
    ],
    answers: ['はいて', 'もう少し', 'ちょうど'],
    distractors: ['着て', 'あまり', 'ぜんぜん'],
    exp: 'Untuk memakai sepatu digunakan kata kerja `はく` (`はいてみる` = mencoba memakai). `もう少し` berarti "sedikit lebih" (`もう少し大きい`). `ちょうどいい` adalah ungkapan "pas sekali".',
    level: 'medium',
  },
  {
    title: 'Mengirim Paket Oleh-oleh ke Rumah',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、このにもつをインドネシアへ___1___んですが。',
        id: 'Permisi, saya ingin mengirim paket ini ke Indonesia.',
      },
      {
        speaker: 'B',
        jp: 'はい。航空便にしますか、船便にしますか。',
        id: 'Baik. Mau lewat pos udara atau pos laut?',
      },
      {
        speaker: 'A',
        jp: '航空便だと、___2___かかりますか。',
        id: 'Kalau lewat pos udara, kira-kira butuh berapa lama?',
      },
      {
        speaker: 'B',
        jp: 'だいたい一週間くらい___3___。料金は三千円です。',
        id: 'Kira-kira memakan waktu sekitar satu minggu. Biayanya 3.000 yen.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、航空便でお願いします。おかしが入っていますから。',
        id: 'Kalau begitu, tolong lewat pos udara saja. Karena di dalamnya ada kue.',
      },
      {
        speaker: 'B',
        jp: 'わかりました。こちらにお名前と住所を書いてください。',
        id: 'Baik. Silakan tulis nama dan alamat di sebelah sini.',
      },
    ],
    answers: ['送りたい', 'どのくらい', 'かかります'],
    distractors: ['借りたい', 'だれ', 'います'],
    exp: '`送りたい` berarti "ingin mengirim" dari `送る`. `どのくらい` menanyakan durasi atau jumlah ("berapa lama/berapa banyak"). `かかります` digunakan untuk menyatakan waktu atau biaya yang dibutuhkan.',
    level: 'medium',
  },
  {
    title: 'Mencari Hadiah Ulang Tahun untuk Ibu',
    lines: [
      {
        speaker: 'A',
        jp: '来週は母の誕生日なので、何かプレゼントを___1___んです。',
        id: 'Minggu depan adalah ulang tahun ibuku, jadi aku ingin memberinya hadiah.',
      },
      {
        speaker: 'B',
        jp: 'すてきですね。お母さんは___2___ものが好きですか。',
        id: 'Bagus sekali ya. Ibumu suka barang yang seperti apa?',
      },
      {
        speaker: 'A',
        jp: 'きれいな花や、明るい色のふくが___3___です。',
        id: 'Beliau suka bunga yang indah dan pakaian berwarna cerah.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、このピンクのぼうしや、花のもようのかさはどうですか。',
        id: 'Kalau begitu, bagaimana dengan topi merah muda ini atau payung bermotif bunga?',
      },
      {
        speaker: 'A',
        jp: 'あ、そのかさはとてもきれいですね。雨の日も楽しくなりそうです。',
        id: 'Ah, payung itu sangat cantik ya. Hari hujan pun sepertinya bakal jadi menyenangkan.',
      },
      {
        speaker: 'B',
        jp: 'きっとお母さんもよろこびますよ。',
        id: 'Pasti ibumu juga akan senang.',
      },
    ],
    answers: ['あげたい', 'どんな', '好き'],
    distractors: ['もらいたい', 'いくつ', 'きらい'],
    exp: '`あげたい` berarti "ingin memberi" (dari pembicara kepada orang lain). `どんな` berarti "yang seperti apa". `好きです` menyatakan kesukaan, selaras dengan pertanyaan B dan konteks memilih hadiah.',
    level: 'medium',
  },
  {
    title: 'Berbelanja di Minimarket Malam Hari',
    lines: [
      {
        speaker: 'A',
        jp: 'いらっしゃいませ。お弁当は___1___か。',
        id: 'Selamat datang. Apakah bentonya mau dihangatkan?',
      },
      {
        speaker: 'B',
        jp: 'はい、お願いします。それと、おはしを一ぜんください。',
        id: 'Ya, tolong. Lalu, minta satu pasang sumpit ya.',
      },
      {
        speaker: 'A',
        jp: 'かしこまりました。レジぶくろはご利用になりますか。',
        id: 'Baik. Apakah Anda memerlukan kantong plastik?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、マイバッグがありますから、___2___。',
        id: 'Tidak, saya punya tas belanja sendiri, jadi tidak perlu.',
      },
      {
        speaker: 'A',
        jp: 'はい、___3___七百五十円になります。',
        id: 'Baik, semuanya total menjadi 750 yen.',
      },
      {
        speaker: 'B',
        jp: '千円札でお願いします。',
        id: 'Saya bayar dengan uang kertas 1.000 yen ya.',
      },
    ],
    answers: ['あたためます', 'いりません', 'ぜんぶで'],
    distractors: ['あらいます', 'わかりません', 'ひとりで'],
    exp: '`あたためますか` adalah ungkapan khas kasir minimarket ("apakah mau dihangatkan?"). `いりません` berarti "tidak perlu". `ぜんぶで` berarti "semuanya/total".',
    level: 'medium',
  },
  {
    title: 'Mencoba Kimono untuk Festival Musim Panas',
    lines: [
      {
        speaker: 'A',
        jp: 'あさってのお祭りで、きものを着るんですね。まえにきものを___1___ことがありますか。',
        id: 'Pada festival lusa nanti kamu mau memakai kimono ya. Apakah sebelumnya kamu pernah memakai kimono?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、まだありません。だから、とても楽しみです。',
        id: 'Belum, aku belum pernah. Makanya aku sangat menantikannya.',
      },
      {
        speaker: 'A',
        jp: 'お店で借りることができますよ。いろいろな色があって___2___です。',
        id: 'Kita bisa menyewanya di toko lho. Ada bermacam-macam warna dan semuanya cantik.',
      },
      {
        speaker: 'B',
        jp: 'いいですね。私は水色のきものを選んでみたいです。',
        id: 'Bagus ya. Aku ingin coba memilih kimono warna biru muda.',
      },
      {
        speaker: 'A',
        jp: 'きものを着たら、___3___写真をたくさん撮りましょう。',
        id: 'Setelah memakai kimono, ayo kita berfoto bersama banyak-banyak.',
      },
      {
        speaker: 'B',
        jp: 'はい、ぜひ撮りましょう！',
        id: 'Ya, ayo kita foto!',
      },
    ],
    answers: ['着た', 'きれい', 'いっしょに'],
    distractors: ['着る', 'にぎやか', 'べつべつに'],
    exp: 'Pola pengalaman `～たことがありますか` memerlukan bentuk lampau `着た`. `きれい` (cantik/indah) cocok untuk menggambarkan warna kimono. `いっしょに` berarti "bersama-sama".',
    level: 'medium',
  },

  // =========================================================================
  // HARD (14)
  // =========================================================================
  {
    title: 'Merencanakan Perubahan Interior Kamar Tidur',
    lines: [
      {
        speaker: 'A',
        jp: 'この部屋、すこしくらいですね。もっと___1___したいんですが。',
        id: 'Kamar ini agak gelap ya. Aku ingin membuatnya jadi lebih terang.',
      },
      {
        speaker: 'B',
        jp: 'それなら、その黒い___2___を白いものに変えてみたらどうですか。',
        id: 'Kalau begitu, bagaimana kalau coba mengganti tirai hitam itu dengan yang putih?',
      },
      {
        speaker: 'A',
        jp: 'なるほど！たしかに、まどの近くが明るくなりそうですね。',
        id: 'Oh iya! Benar juga, dekat jendela sepertinya akan jadi terang.',
      },
      {
        speaker: 'B',
        jp: 'あと、つくえの電気も新しいのに___3___ほうがいいですよ。',
        id: 'Selain itu, sebaiknya kamu juga mengganti lampu meja dengan yang baru.',
      },
      {
        speaker: 'A',
        jp: 'そうですね。今度の休みにデパートへ見に行きます。',
        id: 'Benar juga. Libur nanti aku akan pergi melihatnya ke department store.',
      },
      {
        speaker: 'B',
        jp: 'いいのが見つかるといいですね。',
        id: 'Semoga ketemu yang bagus ya.',
      },
    ],
    answers: ['明るく', 'カーテン', '変えた'],
    distractors: ['明るい', 'カレンダー', '変える'],
    exp: 'Sebelum `する` (membuat jadi...), kata sifat-i berubah menjadi bentuk `～く` (`明るくしたい`). `カーテン` berarti tirai/gorden. Pola saran `～たほうがいいです` memerlukan bentuk lampau `変えた`.',
    level: 'hard',
  },
  {
    title: 'Membandingkan Harga di Dua Supermarket',
    lines: [
      {
        speaker: 'A',
        jp: 'いつもどのスーパーで買い物をしていますか。',
        id: 'Kamu biasanya berbelanja di supermarket yang mana?',
      },
      {
        speaker: 'B',
        jp: '駅の前のスーパーは近いですが、すこし高いです。だから、川ぞいのスーパーのほうが___1___ですよ。',
        id: 'Supermarket di depan stasiun dekat, tapi agak mahal. Jadi, supermarket di tepi sungai lebih murah.',
      },
      {
        speaker: 'A',
        jp: 'へえ、そうなんですか。でも、家からちょっと___2___ありませんか。',
        id: 'Oh, begitu ya. Tapi bukankah itu agak jauh dari rumah?',
      },
      {
        speaker: 'B',
        jp: 'ええ、___3___二十分くらいかかりますが、自転車なら七分で行けます。',
        id: 'Ya, kalau jalan kaki butuh sekitar 20 menit, tapi kalau naik sepeda bisa sampai dalam 7 menit.',
      },
      {
        speaker: 'A',
        jp: '野菜やくだものも安いですか。',
        id: 'Apakah sayur dan buahnya juga murah?',
      },
      {
        speaker: 'B',
        jp: 'はい、とても安くて新鮮なので、今度いっしょに行きましょう。',
        id: 'Ya, sangat murah dan segar, jadi lain kali ayo kita pergi bersama.',
      },
    ],
    answers: ['安い', '遠く', '歩いて'],
    distractors: ['高い', '近く', '走って'],
    exp: 'Kontras dengan `すこし高い` (agak mahal), supermarket lain lebih `安い` (murah). Bentuk negatif sopan dari `遠い` adalah `遠くありません` (`遠くありませんか` = bukankah jauh?). `歩いて` berarti "dengan berjalan kaki".',
    level: 'hard',
  },
  {
    title: 'Dompet Tertinggal di Toko Buku',
    lines: [
      {
        speaker: 'A',
        jp: 'あっ、大変です！かばんの中に___1___がありません！',
        id: 'Ah, gawat! Di dalam tas tidak ada dompetku!',
      },
      {
        speaker: 'B',
        jp: 'えっ、本当ですか。コートの___2___も見てみましたか。',
        id: 'Hah, benarkah? Sudah coba cek saku mantelmu juga?',
      },
      {
        speaker: 'A',
        jp: 'はい、見ましたが、入っていませんでした。さっき本屋でお金をはらったときはありました。',
        id: 'Sudah, tapi tidak ada di dalamnya. Tadi waktu bayar di toko buku masih ada.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、本屋のレジに忘れたかもしれませんね。すぐ___3___！',
        id: 'Kalau begitu, mungkin tertinggal di kasir toko buku. Ayo segera kembali!',
      },
      {
        speaker: 'A',
        jp: 'はい、いっしょに来てもらえますか。',
        id: 'Ya, bisakah kamu ikut bersamaku?',
      },
      {
        speaker: 'B',
        jp: 'もちろんです。急いで行きましょう。',
        id: 'Tentu saja. Ayo cepat pergi.',
      },
    ],
    answers: ['さいふ', 'ポケット', 'もどりましょう'],
    distractors: ['きっぷ', 'ボタン', 'でかけましょう'],
    exp: '`さいふ` berarti dompet, cocok dengan konteks membayar uang. `ポケット` berarti saku/kantong baju atau mantel. `もどりましょう` berarti "ayo kembali" dari kata kerja `もどる`.',
    level: 'hard',
  },
  {
    title: 'Menukar Kemeja yang Ukurannya Tidak Cocok',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、きのうここで買ったシャツなんですが、___1___が少し小さかったんです。',
        id: 'Permisi, tentang kemeja yang saya beli di sini kemarin, ukurannya agak kekecilan.',
      },
      {
        speaker: 'B',
        jp: 'かしこまりました。___2___はお持ちですか。',
        id: 'Baik. Apakah Anda membawa struk belanjanya?',
      },
      {
        speaker: 'A',
        jp: 'はい、これです。Lサイズに変えていただくことはできますか。',
        id: 'Ya, ini dia. Apakah bisa saya tukar dengan ukuran L?',
      },
      {
        speaker: 'B',
        jp: '少々お待ちください。今、お調べいたします。',
        id: 'Mohon tunggu sebentar. Sekarang saya periksa dulu.',
      },
      {
        speaker: 'A',
        jp: 'もし同じ色がなければ、青いシャツでもかまいません。',
        id: 'Kalau tidak ada warna yang sama, kemeja warna biru juga tidak apa-apa.',
      },
      {
        speaker: 'B',
        jp: 'お待たせいたしました。同じ白いシャツのLサイズがございました。こちらを___3___ください。',
        id: 'Terima kasih sudah menunggu. Ada ukuran L untuk kemeja putih yang sama. Silakan lihat yang ini.',
      },
    ],
    answers: ['サイズ', 'レシート', '見て'],
    distractors: ['デザイン', 'チケット', '聞いて'],
    exp: '`サイズ` (ukuran) cocok dengan `少し小さかった` dan `Lサイズ`. `レシート` berarti struk belanja yang diminta kasir saat menukar barang. `見てください` berarti "silakan lihat".',
    level: 'hard',
  },
  {
    title: 'Mengirim Kartu Pos dari Jepang ke Indonesia',
    lines: [
      {
        speaker: 'A',
        jp: '日本のお寺の写真をとったので、家族に___1___を出したいんです。',
        id: 'Karena aku sudah memfoto kuil di Jepang, aku ingin mengirim kartu pos ke keluargaku.',
      },
      {
        speaker: 'B',
        jp: 'いいですね。インドネシアまで送るなら、郵便局で___2___を買わなければなりませんよ。',
        id: 'Bagus ya. Kalau mau mengirim ke Indonesia, kamu harus membeli prangko di kantor pos lho.',
      },
      {
        speaker: 'A',
        jp: '外国へ送る場合、一枚___3___くらいですか。',
        id: 'Kalau mengirim ke luar negeri, satu lembarnya kira-kira berapa ya?',
      },
      {
        speaker: 'B',
        jp: 'たしか百円くらいだったと思います。郵便局の人に聞けばすぐわかりますよ。',
        id: 'Kalau tidak salah sekitar 100 yen. Kalau tanya petugas kantor pos pasti langsung tahu.',
      },
      {
        speaker: 'A',
        jp: 'わかりました。あしたの午後、郵便局へ行ってみます。',
        id: 'Mengerti. Besok siang aku akan coba pergi ke kantor pos.',
      },
      {
        speaker: 'B',
        jp: '家族の人もきっとうれしいですね。',
        id: 'Keluargamu pasti juga akan senang.',
      },
    ],
    answers: ['はがき', '切手', 'いくら'],
    distractors: ['ふうとう', 'きっぷ', 'なんまい'],
    exp: '`はがき` berarti kartu pos (`はがきを出す` = mengirim kartu pos). `切手` berarti prangko (berbeda dengan `きっぷ` yang berarti tiket). `いくら` menanyakan harga ("berapa harganya").',
    level: 'hard',
  },
  {
    title: 'Memilih Oleh-oleh untuk Teman Kantor',
    lines: [
      {
        speaker: 'A',
        jp: '来週国へ帰るので、会社のみんなに___1___を買いたいんです。',
        id: 'Minggu depan aku pulang ke negaraku, jadi aku ingin membeli oleh-oleh untuk semua orang di kantor.',
      },
      {
        speaker: 'B',
        jp: '何人くらいいますか。人数が多いなら、___2___がいいと思いますよ。',
        id: 'Ada sekitar berapa orang? Kalau orangnya banyak, menurutku kue/camilan yang bagus.',
      },
      {
        speaker: 'A',
        jp: '十五人くらいです。たしかに、みんなで分けられますね。',
        id: 'Sekitar 15 orang. Benar juga, bisa dibagi bersama-sama ya.',
      },
      {
        speaker: 'B',
        jp: 'それに、にもつが重くなりますから、___3___もののほうが持ち帰りやすいですよ。',
        id: 'Lagipula, barang bawaan akan jadi berat, jadi barang yang ringan lebih mudah dibawa pulang.',
      },
      {
        speaker: 'A',
        jp: 'そうですね。抹茶のクッキーを二箱買おうと思います。',
        id: 'Benar juga. Aku rasa aku mau beli dua kotak kue kering matcha.',
      },
      {
        speaker: 'B',
        jp: '抹茶のクッキーは人気がありますから、いい選択ですね。',
        id: 'Kue kering matcha populer, jadi itu pilihan yang bagus.',
      },
    ],
    answers: ['おみやげ', 'おかし', '軽い'],
    distractors: ['にもつ', 'おちゃ', '重い'],
    exp: '`おみやげ` berarti oleh-oleh. `おかし` (kue/camilan) cocok dengan `みんなで分けられます` dan `クッキー`. `軽い` (ringan) adalah lawan kata `重い` (berat) sehingga mudah dibawa pulang.',
    level: 'hard',
  },
  {
    title: 'Mencari Payung Saat Hujan Mulai Turun',
    lines: [
      {
        speaker: 'A',
        jp: 'わあ、外は雨がふってきましたね。___1___を持ってきましたか。',
        id: 'Wah, di luar mulai turun hujan ya. Apakah kamu membawa payung?',
      },
      {
        speaker: 'B',
        jp: 'ええ、朝、___2___の近くに置いておいたはずですが…あれ、ありませんね。',
        id: 'Ya, pagi tadi seharusnya aku menaruhnya di dekat pintu masuk... lho, tidak ada ya.',
      },
      {
        speaker: 'A',
        jp: 'だれかがまちがえて持っていったのかもしれませんね。',
        id: 'Mungkin ada orang yang salah membawanya.',
      },
      {
        speaker: 'B',
        jp: 'こまりましたね。駅まで歩いて十分かかります。',
        id: 'Repot juga ya. Jalan kaki ke stasiun butuh 10 menit.',
      },
      {
        speaker: 'A',
        jp: '私の傘は大きいですから、駅までいっしょに入りませんか。',
        id: 'Payungku besar, jadi bagaimana kalau pakai bareng sampai stasiun?',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。途中のコンビニで新しいのを買いますね。本当に___3___。',
        id: 'Terima kasih. Aku akan beli yang baru di minimarket di tengah jalan ya. Benar-benar tertolong.',
      },
    ],
    answers: ['かさ', '玄関', '助かります'],
    distractors: ['かばん', '台所', 'こまります'],
    exp: '`かさ` berarti payung. `玄関` berarti pintu masuk rumah/gedung tempat biasanya menaruh payung. `助かります` berarti "sangat tertolong/terbantu", ungkapan sopan saat menerima kebaikan orang lain.',
    level: 'hard',
  },
  {
    title: 'Mencari Mantel Musim Dingin di Department Store',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、女の人のコート売り場は___1___ですか。',
        id: 'Permisi, bagian penjualan mantel wanita ada di lantai berapa?',
      },
      {
        speaker: 'B',
        jp: '三階でございます。エスカレーターを上がって右側にあります。',
        id: 'Ada di lantai 3. Naik eskalator lalu ada di sebelah kanan.',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。（三階で）あの、___2___軽いコートを探しているんですが。',
        id: 'Terima kasih. (Di lantai 3) Anu, saya sedang mencari mantel yang hangat dan ringan.',
      },
      {
        speaker: 'B',
        jp: 'でしたら、こちらの黒いコートがおすすめです。とても着やすいですよ。',
        id: 'Kalau begitu, mantel hitam ini yang direkomendasikan. Sangat nyaman dipakai lho.',
      },
      {
        speaker: 'A',
        jp: '本当ですね。この中で、どれが___3___人気がありますか。',
        id: 'Benar ya. Di antara ini semua, yang mana yang paling populer?',
      },
      {
        speaker: 'B',
        jp: 'やはり、その茶色と黒がよく売れています。',
        id: 'Tetap saja yang warna cokelat dan hitam itu yang paling laku.',
      },
    ],
    answers: ['何階', 'あたたかくて', 'いちばん'],
    distractors: ['何番', 'あたたかい', 'ぜんぜん'],
    exp: '`何階` menanyakan lantai berapa di gedung. Untuk menyambung dua kata sifat-i (`あたたかい` + `軽い`), digunakan bentuk `～くて` (`あたたかくて`). `いちばん` berarti "paling" (superlatif).',
    level: 'hard',
  },
  {
    title: 'Menyiapkan Kamar untuk Tamu dari Luar Negeri',
    lines: [
      {
        speaker: 'A',
        jp: 'あした、友だちが家にとまりに来ますね。部屋のじゅんびはできましたか。',
        id: 'Besok temanmu akan datang menginap di rumah ya. Apakah persiapan kamarnya sudah selesai?',
      },
      {
        speaker: 'B',
        jp: 'さっき部屋を___1___、まどもふきました。',
        id: 'Tadi aku sudah membersihkan kamar, dan jendelanya juga sudah aku lap.',
      },
      {
        speaker: 'A',
        jp: 'それはよかった。___2___はもう出しましたか。',
        id: 'Syukurlah. Apakah futonnya sudah dikeluarkan?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、まだです。これからおしいれから出して、干しておきます。',
        id: 'Belum. Sebentar lagi aku akan mengeluarkannya dari lemari dan menjemurnya.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、私はつくえの上に___3___花をかざっておきますね。',
        id: 'Kalau begitu, aku akan memajang bunga yang cantik di atas meja ya.',
      },
      {
        speaker: 'B',
        jp: 'ありがとう。きっと友だちもよろこぶと思います。',
        id: 'Terima kasih. Aku rasa temanku pasti akan senang.',
      },
    ],
    answers: ['そうじして', 'ふとん', 'きれいな'],
    distractors: ['せんたくして', 'イス', 'きれいの'],
    exp: '`そうじして` (membersihkan ruangan) menyambung dua aksi berurutan. `ふとん` (kasur lipat Jepang) cocok dengan `おしいれから出して、干す` (mengeluarkan dari lemari dan menjemur). Kata sifat-na `きれい` memerlukan partikel `な` sebelum kata benda (`きれいな花`).',
    level: 'hard',
  },
  {
    title: 'Memilih Pakaian untuk Wawancara Kerja',
    lines: [
      {
        speaker: 'A',
        jp: '来週アルバイトの面接があるんですが、どんなふくを着て行けばいいですか。',
        id: 'Minggu depan aku ada wawancara kerja paruh waktu, sebaiknya aku memakai pakaian seperti apa?',
      },
      {
        speaker: 'B',
        jp: 'きれいな___1___シャツと、黒かこんのズボンがいいと思いますよ。',
        id: 'Menurutku kemeja putih yang rapi dan celana hitam atau biru tua itu bagus.',
      },
      {
        speaker: 'A',
        jp: '___2___でもいいですか。',
        id: 'Kalau rok apakah juga boleh?',
      },
      {
        speaker: 'B',
        jp: 'はい、短すぎなければ大丈夫です。くつは黒い革ぐつを___3___ほうがいいですよ。',
        id: 'Ya, asal tidak terlalu pendek tidak masalah. Untuk sepatu, sebaiknya memakai sepatu kulit hitam.',
      },
      {
        speaker: 'A',
        jp: 'わかりました。スニーカーはだめなんですね。',
        id: 'Mengerti. Berarti sepatu kets tidak boleh ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、きれいなふくで行けば、いい印象になりますよ。がんばってください！',
        id: 'Ya, kalau datang dengan pakaian rapi, kesannya akan bagus. Semangat ya!',
      },
    ],
    answers: ['白い', 'スカート', 'はいた'],
    distractors: ['白く', 'セーター', '着た'],
    exp: '`白いシャツ` menggunakan bentuk kamus kata sifat-i di depan kata benda. `スカート` (rok) cocok dengan penjelasan `短すぎなければ` (asal tidak terlalu pendek). Untuk sepatu (`くつ`), dipakai kata kerja `はく` dalam bentuk `～たほうがいい` menjadi `はいた`.',
    level: 'hard',
  },
  {
    title: 'Membayar Belanjaan dan Mengecek Uang Kembalian',
    lines: [
      {
        speaker: 'A',
        jp: 'いらっしゃいませ。ぜんぶで三千二百八十円になります。',
        id: 'Selamat datang. Semuanya total menjadi 3.280 yen.',
      },
      {
        speaker: 'B',
        jp: 'すみません、五千円札しかありません。これでおねがいします。',
        id: 'Maaf, saya hanya punya uang kertas 5.000 yen. Tolong terima ini.',
      },
      {
        speaker: 'A',
        jp: '五千円お預かりいたします。千七百二十円の___1___です。お確かめください。',
        id: 'Saya terima 5.000 yen. Ini uang kembaliannya 1.720 yen. Silakan diperiksa.',
      },
      {
        speaker: 'B',
        jp: 'はい、たしかにいただきました。あ、___2___もいただけますか。',
        id: 'Ya, sudah pas saya terima. Oh, bolehkah saya minta struknya juga?',
      },
      {
        speaker: 'A',
        jp: 'はい、どうぞ。こちらの___3___にお入れしましょうか。',
        id: 'Ya, silakan. Apakah mau saya masukkan ke dalam kantong ini?',
      },
      {
        speaker: 'B',
        jp: 'はい、お願いします。ありがとうございました。',
        id: 'Ya, tolong. Terima kasih banyak.',
      },
    ],
    answers: ['おつり', 'レシート', 'ふくろ'],
    distractors: ['おかね', 'メモ', 'はこ'],
    exp: '`おつり` berarti uang kembalian (5.000 - 3.280 = 1.720 yen). `レシート` berarti struk belanja. `ふくろ` berarti kantong belanja tempat memasukkan barang.',
    level: 'hard',
  },
  {
    title: 'Menyiapkan Topi dan Kacamata untuk Liburan ke Pantai',
    lines: [
      {
        speaker: 'A',
        jp: 'あした海へ行きますね。もう荷物のじゅんびは終わりましたか。',
        id: 'Besok kita pergi ke pantai ya. Apakah persiapan barang bawaannya sudah selesai?',
      },
      {
        speaker: 'B',
        jp: 'はい、でも海はあついので、___1___を持っていくかどうか迷っています。',
        id: 'Ya, tapi karena di pantai panas, aku masih bingung apakah perlu membawa topi atau tidak.',
      },
      {
        speaker: 'A',
        jp: 'あしたはいい天気ですから、ぜったい___2___行ったほうがいいですよ。',
        id: 'Besok cuacanya cerah, jadi sebaiknya kamu pasti pergi sambil memakainya.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。じゃあ、サングラスもいっしょに___3___。',
        id: 'Benar juga. Kalau begitu, aku akan membawa kacamata hitam juga sekalian.',
      },
      {
        speaker: 'A',
        jp: '私は大きいタオルと飲み物を持っていきますね。',
        id: 'Aku akan membawa handuk besar dan minuman ya.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。あしたがとても楽しみですね！',
        id: 'Terima kasih. Besok pasti seru sekali ya!',
      },
    ],
    answers: ['ぼうし', 'かぶって', '持っていきます'],
    distractors: ['くつした', 'かけて', '持ってきます'],
    exp: '`ぼうし` (topi) dipasangkan dengan kata kerja `かぶる` (`かぶって行く` = pergi sambil memakai topi). `持っていきます` berarti "membawa pergi" (dari rumah ke pantai), bukan `持ってきます` (membawa datang ke sini).',
    level: 'hard',
  },
  {
    title: 'Pengalaman Pertama Belanja di Pasar Pagi',
    lines: [
      {
        speaker: 'A',
        jp: 'きのう、駅の近くの朝市へ行きましたよ。___1___行ったんですが、とてもおもしろかったです。',
        id: 'Kemarin aku pergi ke pasar pagi dekat stasiun lho. Itu pertama kalinya aku pergi, dan seru sekali.',
      },
      {
        speaker: 'B',
        jp: 'へえ、朝市ではどんなものを売っていましたか。',
        id: 'Wah, barang apa saja yang dijual di pasar pagi?',
      },
      {
        speaker: 'A',
        jp: '野菜や魚だけでなく、手作りのバッグやふくもありました。どれも___2___びっくりしました。',
        id: 'Bukan hanya sayur dan ikan, ada juga tas dan baju buatan tangan. Semuanya murah sampai aku kaget.',
      },
      {
        speaker: 'B',
        jp: 'いいですね！何か買いましたか。',
        id: 'Bagus ya! Apakah kamu membeli sesuatu?',
      },
      {
        speaker: 'A',
        jp: 'はい、りんごを五つと、かわいい小さなさいふを買いました。お店のおばさんも親切でしたよ。',
        id: 'Ya, aku membeli 5 buah apel dan dompet kecil yang lucu. Ibu penjualnya juga ramah lho.',
      },
      {
        speaker: 'B',
        jp: '聞いているだけで楽しそうですね。今度___3___いっしょに行きましょう！',
        id: 'Mendengarnya saja kelihatannya seru. Lain kali ayo kita pergi bersama lagi!',
      },
    ],
    answers: ['はじめて', '安くて', 'また'],
    distractors: ['いつも', '安い', 'もう'],
    exp: '`はじめて` berarti "pertama kali". Untuk menyatakan alasan/sebab dengan kata sifat-i (`安くてびっくりしました` = kaget karena murah), digunakan bentuk `～くて`. `また` berarti "lagi" (di lain waktu).',
    level: 'hard',
  },
  {
    title: 'Membungkus Hadiah Kelulusan untuk Kakak',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、この黒いネクタイをください。兄の卒業の___1___なんです。',
        id: 'Permisi, saya mau dasi hitam ini. Ini untuk hadiah kelulusan kakak laki-laki saya.',
      },
      {
        speaker: 'B',
        jp: 'おめでとうございます。プレゼント用にきれいに___2___か。',
        id: 'Selamat ya. Apakah mau saya bungkuskan dengan rapi untuk hadiah?',
      },
      {
        speaker: 'A',
        jp: 'はい、ぜひお願いします。青いリボンがいいんですが、ありますか。',
        id: 'Ya, tolong sekali. Saya ingin pita warna biru, apakah ada?',
      },
      {
        speaker: 'B',
        jp: 'はい、ございますよ。メッセージ___3___もお付けしますか。',
        id: 'Ya, ada. Apakah mau saya sertakan kartu ucapan juga?',
      },
      {
        speaker: 'A',
        jp: 'はい、一枚お願いします。家に帰ってから書きます。',
        id: 'Ya, minta satu lembar. Nanti saya tulis setelah pulang ke rumah.',
      },
      {
        speaker: 'B',
        jp: 'かしこまりました。五分ほどでお包みいたしますので、少々お待ちください。',
        id: 'Baik. Akan saya bungkus dalam waktu sekitar 5 menit, mohon tunggu sebentar.',
      },
    ],
    answers: ['プレゼント', 'つつみましょう', 'カード'],
    distractors: ['パーティー', 'あけましょう', 'ノート'],
    exp: '`プレゼント` berarti hadiah. `つつみましょうか` berasal dari `つつむ` (membungkus hadiah, "apakah mau saya bungkuskan?"). `メッセージカード` berarti kartu ucapan/pesan untuk dilampirkan pada hadiah.',
    level: 'hard',
  },
];
