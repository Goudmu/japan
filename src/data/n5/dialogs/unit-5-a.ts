import type { QuizDialogRaw } from '@/data/dialogs/types';

export const N5_DIALOGS_UNIT_5_A: QuizDialogRaw[] = [
  {
    title: 'Memilih Warna Kemeja di Toko',
    lines: [
      {
        speaker: 'A',
        jp: 'いらっしゃいませ。何をお探しですか。',
        id: 'Selamat datang. Sedang mencari apa?',
      },
      {
        speaker: 'B',
        jp: '仕事で着る___1___がほしいです。',
        id: 'Saya ingin kemeja untuk dipakai bekerja.',
      },
      {
        speaker: 'A',
        jp: 'こちらはいかがですか。___2___のと青いのがありますよ。',
        id: 'Bagaimana dengan yang ini? Ada yang putih dan yang biru.',
      },
      {
        speaker: 'B',
        jp: 'きれいですね。これは___3___ですか。',
        id: 'Bagus ya. Yang ini berapa harganya?',
      },
      {
        speaker: 'A',
        jp: '三千円です。',
        id: 'Tiga ribu yen.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、白いのをください。',
        id: 'Kalau begitu, saya minta yang putih.',
      },
    ],
    answers: ['シャツ', '白い', 'いくら'],
    distractors: ['ズボン', '黒い', 'いくつ'],
    exp: '1) 「着る」 (memakai atasan) berpasangan dengan 「シャツ」 (kemeja), bukan 「ズボン」 (celana, memakai kata kerja 「はく」). 2) Pembicara B di akhir memilih 「白いの」 (yang putih), sehingga pilihan yang ditawarkan adalah 「白い」 (putih). 3) 「いくら」 digunakan untuk menanyakan harga, sedangkan 「いくつ」 untuk menanyakan jumlah benda.',
    level: 'easy',
  },
  {
    title: 'Mencari Kacamata di Kamar',
    lines: [
      {
        speaker: 'A',
        jp: 'あれ、ぼくの___1___がありません。',
        id: 'Lho, kacamata saya tidak ada.',
      },
      {
        speaker: 'B',
        jp: 'さっき___2___の上にありませんでしたか。',
        id: 'Bukankah tadi ada di atas meja?',
      },
      {
        speaker: 'A',
        jp: '見ましたが、ありませんでした。',
        id: 'Saya sudah lihat, tapi tidak ada.',
      },
      {
        speaker: 'B',
        jp: 'あ、たけしさん、今___3___いますよ。',
        id: 'Eh, Takeshi, kamu sedang memakainya sekarang lho.',
      },
      {
        speaker: 'A',
        jp: 'えっ、本当だ！ぜんぜん気がつきませんでした。',
        id: 'Eh, benar juga! Saya sama sekali tidak sadar.',
      },
      {
        speaker: 'B',
        jp: 'あはは、よかったですね。',
        id: 'Hahaha, syukurlah.',
      },
    ],
    answers: ['めがね', 'テーブル', 'かけて'],
    distractors: ['ぼうし', 'トイレ', 'はいて'],
    exp: '1) 「めがね」 berarti kacamata, cocok dengan kata kerja 「かける」 pada baris keempat. 2) 「テーブルの上」 berarti di atas meja, tempat yang wajar untuk meletakkan kacamata. 3) Untuk memakai kacamata digunakan kata kerja 「かける」 (bentuk-te: 「かけて」), bukan 「はく」 (untuk celana/sepatu).',
    level: 'easy',
  },
  {
    title: 'Membeli Payung di Minimarket',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、___1___はありますか。',
        id: 'Permisi, apakah ada payung?',
      },
      {
        speaker: 'B',
        jp: 'はい、入り口のとなりに___2___よ。',
        id: 'Ya, ada di sebelah pintu masuk.',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。いくらですか。',
        id: 'Terima kasih. Berapa harganya?',
      },
      {
        speaker: 'B',
        jp: '一本___3___です。',
        id: 'Satu buah lima ratus yen.',
      },
      {
        speaker: 'A',
        jp: '急に雨がふりましたからね。これを一本ください。',
        id: 'Soalnya hujan turun tiba-tiba. Saya minta yang ini satu.',
      },
      {
        speaker: 'B',
        jp: 'かしこまりました。',
        id: 'Baik, segera.',
      },
    ],
    answers: ['かさ', 'あります', '五百円'],
    distractors: ['かばん', 'います', '五枚'],
    exp: '1) Karena hujan turun tiba-tiba (「急に雨がふりました」) dan memakai kata bantu bilangan 「一本」, benda yang dibeli adalah 「かさ」 (payung). 2) Untuk menyatakan keberadaan benda mati digunakan 「あります」, bukan 「います」. 3) Untuk menjawab pertanyaan harga 「いくらですか」, digunakan satuan mata uang 「五百円」 (500 yen).',
    level: 'easy',
  },
  {
    title: 'Menata Kamar Baru',
    lines: [
      {
        speaker: 'A',
        jp: '新しい部屋、ひろいですね。___1___はどこに置きますか。',
        id: 'Kamar barumu luas ya. Tempat tidur mau diletakkan di mana?',
      },
      {
        speaker: 'B',
        jp: '___2___の近くに置きたいです。朝、明るいですから。',
        id: 'Saya ingin meletakkannya di dekat jendela. Soalnya pagi hari terang.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。つくえと___3___はあちらですか。',
        id: 'Bagus ya. Meja belajar dan rak bukunya di sebelah sana?',
      },
      {
        speaker: 'B',
        jp: 'はい、本がたくさんありますから、かべの前に置きます。',
        id: 'Ya, karena bukunya banyak, akan saya letakkan di depan dinding.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、いっしょに運びましょう。',
        id: 'Kalau begitu, ayo kita angkat bersama.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。助かります。',
        id: 'Terima kasih. Sangat terbantu.',
      },
    ],
    answers: ['ベッド', 'まど', '本棚'],
    distractors: ['台所', '玄関', 'れいぞうこ'],
    exp: '1) 「ベッド」 (tempat tidur) adalah perabot kamar yang bisa diletakkan (「置く」), bukan ruangan seperti 「台所」. 2) 「まど」 (jendela) sesuai dengan alasan 「朝、明るいですから」 (karena pagi hari terang). 3) 「本棚」 (rak buku) sesuai dengan konteks kalimat berikutnya 「本がたくさんありますから」 (karena bukunya banyak).',
    level: 'easy',
  },
  {
    title: 'Membayar di Kasir Supermarket',
    lines: [
      {
        speaker: 'A',
        jp: '全部で八百五十円です。___1___はいりますか。',
        id: 'Semuanya 850 yen. Apakah perlu kantong belanja?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、マイバッグがありますから、___2___です。',
        id: 'Tidak, karena saya bawa tas belanja sendiri, tidak usah.',
      },
      {
        speaker: 'A',
        jp: 'はい。千円お預かりします。',
        id: 'Baik. Saya terima uang seribu yen.',
      },
      {
        speaker: 'B',
        jp: 'よろしくお願いします。',
        id: 'Mohon bantuannya.',
      },
      {
        speaker: 'A',
        jp: '百五十円の___3___とレシートです。',
        id: 'Ini kembalian 150 yen dan struknya.',
      },
      {
        speaker: 'B',
        jp: 'どうもありがとうございました。',
        id: 'Terima kasih banyak.',
      },
    ],
    answers: ['ふくろ', 'だいじょうぶ', 'おつり'],
    distractors: ['さいふ', 'たいへん', 'きって'],
    exp: '1) 「ふくろ」 (kantong/tas plastik) ditanyakan kasir saat membayar di supermarket. 2) 「いいえ、〜だいじょうぶです」 dipakai secara sopan untuk menolak tawaran ("tidak usah/tidak apa-apa"). 3) Pembeli membayar 1.000 yen untuk belanjaan 850 yen, sehingga 150 yen adalah 「おつり」 (uang kembalian).',
    level: 'easy',
  },
  {
    title: 'Membeli Sepatu Baru',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、この黒い___1___をはいてもいいですか。',
        id: 'Permisi, bolehkah saya mencoba sepatu hitam ini?',
      },
      {
        speaker: 'B',
        jp: 'はい、どうぞ。サイズはいかがですか。',
        id: 'Ya, silakan. Bagaimana ukurannya?',
      },
      {
        speaker: 'A',
        jp: 'うーん、ちょっと___2___ですね。',
        id: 'Hmm, agak kekecilan ya.',
      },
      {
        speaker: 'B',
        jp: 'では、もう少し___3___のをお持ちします。',
        id: 'Kalau begitu, saya bawakan yang sedikit lebih besar.',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。',
        id: 'Terima kasih.',
      },
      {
        speaker: 'B',
        jp: '少々お待ちください。',
        id: 'Mohon tunggu sebentar.',
      },
    ],
    answers: ['くつ', '小さい', '大きい'],
    distractors: ['ぼうし', '古い', '重い'],
    exp: '1) Kata kerja 「はく」 (memakai di bagian bawah/kaki) berpasangan dengan 「くつ」 (sepatu), bukan 「ぼうし」 (topi). 2) Pembeli mengeluhkan ukuran yang terlalu sempit/kecil dengan 「小さい」. 3) Pelayan menawarkan ukuran yang lebih besar, yaitu 「大きい」.',
    level: 'easy',
  },
  {
    title: 'Memilih Topi untuk Musim Panas',
    lines: [
      {
        speaker: 'A',
        jp: '夏は日差しが強いですね。新しい___1___がほしいです。',
        id: 'Saat musim panas sinar mataharinya terik ya. Saya ingin topi baru.',
      },
      {
        speaker: 'B',
        jp: 'あの___2___のはどうですか。とても似合いそうですよ。',
        id: 'Bagaimana dengan yang cokelat itu? Sepertinya sangat cocok denganmu.',
      },
      {
        speaker: 'A',
        jp: 'かわいいですね。ちょっと___3___みます。',
        id: 'Lucu ya. Saya coba pakai sebentar.',
      },
      {
        speaker: 'B',
        jp: 'わあ、すごくいいですね！',
        id: 'Wah, bagus sekali!',
      },
      {
        speaker: 'A',
        jp: '本当に？じゃあ、これを買います。',
        id: 'Benarkah? Kalau begitu, saya beli ini.',
      },
      {
        speaker: 'B',
        jp: '旅行の時も使えていいですね。',
        id: 'Bagus juga bisa dipakai saat jalan-jalan nanti.',
      },
    ],
    answers: ['ぼうし', '茶色い', 'かぶって'],
    distractors: ['めがね', '寒い', '着て'],
    exp: '1) Untuk melindungi kepala dari sinar matahari musim panas digunakan 「ぼうし」 (topi). 2) 「茶色い」 (cokelat) adalah kata sifat warna yang tepat untuk menjelaskan tampilan topi, bukan 「寒い」 (dingin). 3) Kata kerja untuk memakai topi adalah 「かぶる」 (bentuk 「〜てみる」 menjadi 「かぶってみます」).',
    level: 'easy',
  },
  {
    title: 'Membeli Perangko di Kantor Pos',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、百十円の___1___をください。',
        id: 'Permisi, saya minta perangko 110 yen.',
      },
      {
        speaker: 'B',
        jp: 'はい、何枚ですか。',
        id: 'Baik, berapa lembar?',
      },
      {
        speaker: 'A',
        jp: '___2___お願いします。',
        id: 'Tolong tiga lembar.',
      },
      {
        speaker: 'B',
        jp: '三百三十円になります。',
        id: 'Jadi tiga ratus tiga puluh yen.',
      },
      {
        speaker: 'A',
        jp: 'あのう、___3___はどこにありますか。',
        id: 'Anu, kotak pos ada di mana ya?',
      },
      {
        speaker: 'B',
        jp: '外に出てすぐ右にありますよ。',
        id: 'Begitu keluar, langsung ada di sebelah kanan.',
      },
    ],
    answers: ['きって', '三枚', 'ポスト'],
    distractors: ['ふうとう', '三本', 'デパート'],
    exp: '1) Benda yang dibeli di kantor pos dengan harga 110 yen dan dihitung dengan 「枚」 (lembar) adalah 「きって」 (perangko). 2) Jawaban untuk pertanyaan 「何枚ですか」 harus menggunakan akhiran 「枚」, yaitu 「三枚」 (tiga lembar). 3) Tempat memasukkan surat di luar kantor pos adalah 「ポスト」 (kotak pos).',
    level: 'easy',
  },
  {
    title: 'Dompet Tertinggal di Rumah',
    lines: [
      {
        speaker: 'A',
        jp: 'あ、たいへん！___1___を忘れました。',
        id: 'Aduh, gawat! Saya lupa membawa dompet.',
      },
      {
        speaker: 'B',
        jp: 'えっ、本当ですか。家に置いてきましたか。',
        id: 'Eh, benarkah? Kamu meninggalkannya di rumah?',
      },
      {
        speaker: 'A',
        jp: 'はい、たぶん部屋の___2___の上です。',
        id: 'Ya, mungkin di atas meja belajar di kamar.',
      },
      {
        speaker: 'B',
        jp: '今、お金がぜんぜんありませんか。',
        id: 'Sekarang kamu sama sekali tidak punya uang?',
      },
      {
        speaker: 'A',
        jp: 'すみません、千円___3___くれませんか。明日返します。',
        id: 'Maaf, maukah kamu meminjamkan seribu yen? Besok saya kembalikan.',
      },
      {
        speaker: 'B',
        jp: 'いいですよ。はい、どうぞ。',
        id: 'Boleh saja. Ini, silakan.',
      },
    ],
    answers: ['さいふ', 'つくえ', '貸して'],
    distractors: ['かさ', 'まど', '借りて'],
    exp: '1) Karena kalimat selanjutnya membahas tidak adanya uang dan meminjam 1.000 yen, benda yang tertinggal adalah 「さいふ」 (dompet). 2) 「つくえの上」 (di atas meja belajar) adalah tempat yang logis untuk meletakkan dompet, bukan 「まど」 (jendela). 3) 「貸してくれますか／くれませんか」 berarti "maukah meminjamkan kepada saya", sedangkan 「借りる」 berarti meminjam dari orang lain.',
    level: 'easy',
  },
  {
    title: 'Membeli Oleh-oleh Kue di Stasiun',
    lines: [
      {
        speaker: 'A',
        jp: '家族に東京の___1___を買いたいです。',
        id: 'Saya ingin membeli oleh-oleh Tokyo untuk keluarga.',
      },
      {
        speaker: 'B',
        jp: 'このお菓子はどうですか。とても人気がありますよ。',
        id: 'Bagaimana dengan kue ini? Sangat populer lho.',
      },
      {
        speaker: 'A',
        jp: 'おいしそうですね。小さい___2___もありますか。',
        id: 'Kelihatannya enak ya. Apakah ada kotak yang kecil juga?',
      },
      {
        speaker: 'B',
        jp: 'はい、こちらが小さいほうです。千円です。',
        id: 'Ya, yang ini ukuran kecilnya. Harganya seribu yen.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、これを___3___ください。',
        id: 'Kalau begitu, saya minta yang ini dua buah.',
      },
      {
        speaker: 'B',
        jp: 'はい、ありがとうございます。',
        id: 'Baik, terima kasih banyak.',
      },
    ],
    answers: ['おみやげ', 'はこ', 'ふたつ'],
    distractors: ['きって', 'かぎ', 'ふたり'],
    exp: '1) 「おみやげ」 berarti oleh-oleh yang dibeli saat bepergian untuk keluarga atau teman. 2) Kue oleh-oleh biasanya dikemas dalam 「はこ」 (kotak). 3) 「ふたつ」 adalah kata bilangan untuk 2 buah benda, sedangkan 「ふたり」 adalah untuk 2 orang.',
    level: 'easy',
  },
  {
    title: 'Menyalakan AC di Kamar',
    lines: [
      {
        speaker: 'A',
        jp: 'きょうはとても___1___ですね。',
        id: 'Hari ini sangat panas ya.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。___2___をつけましょうか。',
        id: 'Betul ya. Mau saya nyalakan AC-nya?',
      },
      {
        speaker: 'A',
        jp: 'はい、お願いします。涼しくなりますね。',
        id: 'Ya, tolong. Pasti jadi sejuk ya.',
      },
      {
        speaker: 'B',
        jp: 'あ、まどが開いていますよ。___3___くださいね。',
        id: 'Oh, jendelanya terbuka lho. Tolong ditutup ya.',
      },
      {
        speaker: 'A',
        jp: 'わかりました。今しめます。',
        id: 'Baik. Sekarang saya tutup.',
      },
      {
        speaker: 'B',
        jp: 'ありがとう。これで快適ですね。',
        id: 'Terima kasih. Dengan ini jadi nyaman ya.',
      },
    ],
    answers: ['暑い', 'エアコン', 'しめて'],
    distractors: ['寒い', 'テレビ', 'あけて'],
    exp: '1) Karena mereka ingin ruangan menjadi sejuk (「涼しくなります」), cuaca hari itu adalah 「暑い」 (panas). 2) Alat yang dinyalakan agar ruangan sejuk adalah 「エアコン」 (AC). 3) Karena jendela sedang terbuka saat AC menyala, permintaannya adalah 「しめて」 (tutup), sesuai jawaban 「今しめます」.',
    level: 'easy',
  },
  {
    title: 'Memakai Sweter karena Dingin',
    lines: [
      {
        speaker: 'A',
        jp: '外はけっこう___1___ですよ。',
        id: 'Di luar cukup dingin lho.',
      },
      {
        speaker: 'B',
        jp: '本当ですか。じゃあ、暖かい___2___を着て行きます。',
        id: 'Benarkah? Kalau begitu, saya akan berangkat memakai sweter yang hangat.',
      },
      {
        speaker: 'A',
        jp: 'それがいいですね。風も強いですから。',
        id: 'Itu bagus. Soalnya anginnya juga kencang.',
      },
      {
        speaker: 'B',
        jp: 'あ、赤いコートも___3___ほうがいいですか。',
        id: 'Oh, apakah lebih baik memakai mantel merah juga?',
      },
      {
        speaker: 'A',
        jp: 'はい、夜はもっと寒くなりますよ。',
        id: 'Ya, malam hari akan menjadi lebih dingin lho.',
      },
      {
        speaker: 'B',
        jp: 'わかりました。コートも持って行きます。',
        id: 'Mengerti. Saya akan membawa mantel juga.',
      },
    ],
    answers: ['寒い', 'セーター', '着た'],
    distractors: ['暑い', 'くつした', 'はいた'],
    exp: '1) Konteks memakai pakaian hangat dan 「もっと寒くなります」 menunjukkan cuaca di luar 「寒い」 (dingin). 2) 「セーター」 (sweter) adalah pakaian atasan yang hangat dan berpasangan dengan 「着る」. 3) Pola nasihat 「〜たほうがいい」 dengan kata kerja memakai mantel 「着る」 menjadi 「着たほうがいい」.',
    level: 'easy',
  },
  {
    title: 'Mencari Rok di Department Store',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、女の人の___1___売り場はどこですか。',
        id: 'Permisi, bagian penjualan rok wanita ada di mana ya?',
      },
      {
        speaker: 'B',
        jp: '___2___でございます。',
        id: 'Ada di lantai tiga.',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。___3___はどこにありますか。',
        id: 'Terima kasih. Lift ada di sebelah mana?',
      },
      {
        speaker: 'B',
        jp: 'まっすぐ行って、左にございます。',
        id: 'Jalan lurus, lalu ada di sebelah kiri.',
      },
      {
        speaker: 'A',
        jp: 'わかりました。行ってみます。',
        id: 'Mengerti. Saya akan ke sana.',
      },
      {
        speaker: 'B',
        jp: 'ごゆっくりご覧くださいませ。',
        id: 'Silakan melihat-lihat dengan santai.',
      },
    ],
    answers: ['スカート', '三階', 'エレベーター'],
    distractors: ['ネクタイ', '三番', 'テーブル'],
    exp: '1) 「スカート」 (rok) adalah pakaian wanita (「女の人」), bukan 「ネクタイ」 (dasi). 2) Untuk menyebutkan lantai di department store digunakan 「階」, sehingga lantai tiga adalah 「三階」. 3) 「エレベーター」 (lift) adalah fasilitas untuk naik ke lantai tiga.',
    level: 'easy',
  },
  {
    title: 'Mencoba Celana Panjang di Toko',
    lines: [
      {
        speaker: 'A',
        jp: 'この黒いズボンを___1___みてもいいですか。',
        id: 'Bolehkah saya mencoba celana hitam ini?',
      },
      {
        speaker: 'B',
        jp: 'はい、どうぞ。試着室はあちらです。',
        id: 'Ya, silakan. Ruang pas ada di sebelah sana.',
      },
      {
        speaker: 'A',
        jp: 'あのう、ちょっとたけが___2___ですね。',
        id: 'Anu, panjang celananya agak kependekan ya.',
      },
      {
        speaker: 'B',
        jp: 'そうですか。では、もう少し___3___のをお持ちしますね。',
        id: 'Begitu ya. Kalau begitu, saya bawakan yang sedikit lebih panjang ya.',
      },
      {
        speaker: 'A',
        jp: 'すみません、お願いします。',
        id: 'Maaf merepotkan, tolong ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、すぐにお持ちします。',
        id: 'Baik, segera saya bawakan.',
      },
    ],
    answers: ['はいて', '短い', '長い'],
    distractors: ['着て', '広い', '重い'],
    exp: '1) Untuk memakai celana (「ズボン」), digunakan kata kerja 「はく」 (bentuk-te: 「はいて」), bukan 「着て」. 2) Untuk panjang celana yang kurang panjang digunakan 「短い」 (pendek). 3) Pelayan menawarkan gantinya yang lebih panjang, yaitu 「長い」 (panjang).',
    level: 'medium',
  },
  {
    title: 'Mengirim Paket ke Negara Asal',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、この___1___をインドネシアへ___2___んですが。',
        id: 'Permisi, saya ingin mengirim paket ini ke Indonesia.',
      },
      {
        speaker: 'B',
        jp: 'はい。飛行機と船、どちらにしますか。',
        id: 'Baik. Mau lewat pesawat atau kapal?',
      },
      {
        speaker: 'A',
        jp: '飛行機だと、どのくらい___3___か。',
        id: 'Kalau lewat pesawat, kira-kira memakan waktu berapa lama?',
      },
      {
        speaker: 'B',
        jp: 'だいたい一週間ぐらいです。',
        id: 'Kira-kira sekitar satu minggu.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、飛行機でお願いします。',
        id: 'Kalau begitu, tolong lewat pesawat.',
      },
      {
        speaker: 'B',
        jp: 'かしこまりました。まず重さをはかりますね。',
        id: 'Baik. Pertama saya timbang beratnya dulu ya.',
      },
    ],
    answers: ['にもつ', '送りたい', 'かかります'],
    distractors: ['きっぷ', '買いたい', 'なります'],
    exp: '1) Benda yang dikirim dan ditimbang beratnya (「重さをはかります」) adalah 「にもつ」 (paket/barang). 2) 「送りたい」 (ingin mengirim) tepat untuk konteks mengirim paket ke luar negeri. 3) Untuk menanyakan lamanya waktu yang dibutuhkan digunakan 「かかります」 (memakan waktu).',
    level: 'medium',
  },
  {
    title: 'Memilih Hadiah Ulang Tahun untuk Ibu',
    lines: [
      {
        speaker: 'A',
        jp: '来週、母のたんじょうびなんです。何か___1___を買いたいです。',
        id: 'Minggu depan ulang tahun ibu saya. Saya ingin membeli hadiah.',
      },
      {
        speaker: 'B',
        jp: 'いいですね。何を___2___か。',
        id: 'Bagus ya. Mau memberikan apa?',
      },
      {
        speaker: 'A',
        jp: '小さいかばんはどうかなと思っています。',
        id: 'Saya berpikir bagaimana kalau tas kecil.',
      },
      {
        speaker: 'B',
        jp: 'お母さんは何色が好きですか。',
        id: 'Ibumu suka warna apa?',
      },
      {
        speaker: 'A',
        jp: '___3___色が好きなので、このかばんにします。',
        id: 'Karena ibu suka warna merah, saya pilih tas ini saja.',
      },
      {
        speaker: 'B',
        jp: 'きっと喜びますよ。',
        id: 'Pasti beliau senang sekali.',
      },
    ],
    answers: ['プレゼント', 'あげます', '赤い'],
    distractors: ['にもつ', 'もらいます', '暗い'],
    exp: '1) Hadiah untuk ulang tahun adalah 「プレゼント」. 2) Memberikan sesuatu kepada orang lain (ibu) menggunakan 「あげます」, bukan 「もらいます」 (menerima). 3) 「赤い」 (merah) adalah warna yang tepat untuk menjawab pertanyaan 「何色が好きですか」.',
    level: 'medium',
  },
  {
    title: 'Memakai Kimono saat Festival',
    lines: [
      {
        speaker: 'A',
        jp: 'わあ、ゆみさん、その___1___とてもきれいですね！',
        id: 'Wah, Yumi, kimono itu sangat indah ya!',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。お祭りなので、___2___きました。',
        id: 'Terima kasih. Karena ada festival, saya datang memakainya.',
      },
      {
        speaker: 'A',
        jp: '自分で着ましたか。',
        id: 'Kamu memakainya sendiri?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、一人では___3___ので、母に手伝ってもらいました。',
        id: 'Tidak, karena sulit kalau sendirian, saya minta bantuan ibu.',
      },
      {
        speaker: 'A',
        jp: 'そうなんですね。写真、撮ってもいいですか。',
        id: 'Oh begitu ya. Bolehkah saya memfoto?',
      },
      {
        speaker: 'B',
        jp: 'はい、ぜひいっしょに撮りましょう！',
        id: 'Ya, ayo kita foto bersama!',
      },
    ],
    answers: ['着物', '着て', 'むずかしい'],
    distractors: ['ズボン', 'はいて', 'やさしい'],
    exp: '1) Pakaian tradisional Jepang yang dipakai saat festival dan perlu bantuan saat memakainya adalah 「着物」 (kimono). 2) Kata kerja untuk memakai kimono adalah 「着る」 (bentuk 「〜てくる」 menjadi 「着てきました」). 3) Karena ia meminta bantuan ibu (「手伝ってもらいました」), alasannya adalah 「むずかしい」 (sulit), bukan 「やさしい」 (mudah).',
    level: 'medium',
  },
  {
    title: 'Melepas Sepatu di Pintu Masuk Rumah',
    lines: [
      {
        speaker: 'A',
        jp: 'こんにちは。おじゃまします。',
        id: 'Halo. Permisi (masuk ke rumah).',
      },
      {
        speaker: 'B',
        jp: 'いらっしゃい。どうぞ、___1___でくつを___2___ください。',
        id: 'Selamat datang. Silakan lepas sepatumu di pintu masuk.',
      },
      {
        speaker: 'A',
        jp: 'はい、わかりました。',
        id: 'Baik, mengerti.',
      },
      {
        speaker: 'B',
        jp: 'こちらの___3___をはいてくださいね。',
        id: 'Tolong pakai sandal rumah yang ini ya.',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。きれいな部屋ですね。',
        id: 'Terima kasih. Rumah/ruangannya bersih sekali ya.',
      },
      {
        speaker: 'B',
        jp: 'さあ、あちらのいすに座ってください。',
        id: 'Ayo, silakan duduk di kursi sebelah sana.',
      },
    ],
    answers: ['玄関', 'ぬいで', 'スリッパ'],
    distractors: ['台所', 'かけて', 'ぼうし'],
    exp: '1) 「玄関」 (genkan/pintu masuk rumah Jepang) adalah tempat melepas sepatu saat bertamu. 2) Melepas sepatu menggunakan kata kerja 「ぬぐ」 (bentuk-te: 「ぬいで」). 3) 「スリッパ」 (sandal rumah) adalah alas kaki dalam ruangan yang dipasangkan dengan kata kerja 「はく」.',
    level: 'medium',
  },
  {
    title: 'Menanyakan Perabot di Apartemen Baru',
    lines: [
      {
        speaker: 'A',
        jp: '新しいアパートにはもう慣れましたか。',
        id: 'Apakah sudah terbiasa dengan apartemen barunya?',
      },
      {
        speaker: 'B',
        jp: 'はい、でもまだ家具がぜんぜんないんです。',
        id: 'Ya, tapi masih belum ada perabotan sama sekali.',
      },
      {
        speaker: 'A',
        jp: '___1___やテレビはありますか。',
        id: 'Apakah ada kulkas dan televisi?',
      },
      {
        speaker: 'B',
        jp: 'テレビはありますが、テーブルと___2___がまだです。',
        id: 'Televisi ada, tetapi meja dan kursi masih belum.',
      },
      {
        speaker: 'A',
        jp: '週末に___3___なりませんね。',
        id: 'Akhir pekan harus membelinya ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、近くの大きいお店に行くつもりです。',
        id: 'Ya, saya berencana pergi ke toko besar di dekat sini.',
      },
    ],
    answers: ['れいぞうこ', 'いす', '買わなければ'],
    distractors: ['てんき', 'にわ', '買わなくて'],
    exp: '1) 「れいぞうこ」 (kulkas) adalah perabot elektronik rumah tangga yang sejajar dengan 「テレビ」. 2) 「いす」 (kursi) adalah pasangan perabot alami dari 「テーブル」 (meja). 3) Pola keharusan "harus membeli" adalah 「買わなければなりません」, bukan 「買わなくて」.',
    level: 'medium',
  },
  {
    title: 'Membeli Mantel Musim Dingin',
    lines: [
      {
        speaker: 'A',
        jp: '冬用の___1___を探しています。',
        id: 'Saya sedang mencari mantel untuk musim dingin.',
      },
      {
        speaker: 'B',
        jp: 'こちらの黒いのはいかがですか。とても___2___て暖かいですよ。',
        id: 'Bagaimana dengan yang hitam ini? Sangat ringan dan hangat lho.',
      },
      {
        speaker: 'A',
        jp: '本当だ、重くないですね。おいくらですか。',
        id: 'Benar juga, tidak berat ya. Berapa harganya?',
      },
      {
        speaker: 'B',
        jp: '今セールで、___3___なっています。八千円です。',
        id: 'Sekarang sedang diskon, jadi harganya lebih murah. Delapan ribu yen.',
      },
      {
        speaker: 'A',
        jp: 'ちょうどいいですね。これにします。',
        id: 'Pas sekali ya. Saya ambil yang ini.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。お包みしますね。',
        id: 'Terima kasih. Saya bungkuskan ya.',
      },
    ],
    answers: ['コート', '軽く', '安く'],
    distractors: ['くつした', '重く', '高く'],
    exp: '1) Pakaian luar untuk musim dingin (「冬用」) adalah 「コート」 (mantel). 2) Pembeli menanggapi 「重くないですね」 (tidak berat ya), sehingga sifatnya adalah 「軽い」 (ringan; bentuk sambung: 「軽くて」). 3) Karena sedang diskon (「セール」), harganya menjadi lebih murah: 「安くなっています」.',
    level: 'medium',
  },
  {
    title: 'Kembalian yang Kurang di Kasir',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、さっき千円___1___が。',
        id: 'Permisi, tadi saya menyerahkan uang seribu yen.',
      },
      {
        speaker: 'B',
        jp: 'はい、何かありましたか。',
        id: 'Ya, ada apa?',
      },
      {
        speaker: 'A',
        jp: '六百円の買い物をしたんですが、___2___が百円___3___です。',
        id: 'Saya berbelanja 600 yen, tetapi kembaliannya kurang 100 yen.',
      },
      {
        speaker: 'B',
        jp: 'あ、大変申し訳ございません！すぐ確認します。',
        id: 'Ah, mohon maaf sebesar-besarnya! Segera saya periksa.',
      },
      {
        speaker: 'A',
        jp: 'はい、お願いします。',
        id: 'Ya, silakan.',
      },
      {
        speaker: 'B',
        jp: '本当にすみません。こちら百円です。',
        id: 'Sungguh minta maaf. Ini 100 yen-nya.',
      },
    ],
    answers: ['出しました', 'おつり', '少ない'],
    distractors: ['借りました', 'レシート', '多い'],
    exp: '1) Menyerahkan/mengeluarkan uang untuk membayar menggunakan 「出しました」 (dari 「出す」), bukan 「借りました」 (meminjam). 2) Uang sisa dari pembayaran 1.000 yen untuk belanjaan 600 yen adalah 「おつり」 (kembalian). 3) Karena kasir kemudian memberikan tambahan 100 yen, berarti kembaliannya 「少ない」 (kurang/terlalu sedikit), bukan 「多い」 (terlalu banyak).',
    level: 'medium',
  },
  {
    title: 'Menerima Oleh-oleh dari Teman',
    lines: [
      {
        speaker: 'A',
        jp: 'これ、京都の___1___です。どうぞ。',
        id: 'Ini oleh-oleh dari Kyoto. Silakan.',
      },
      {
        speaker: 'B',
        jp: 'わあ、きれいなお茶ですね！ありがとう。',
        id: 'Wah, teh yang bagus ya! Terima kasih.',
      },
      {
        speaker: 'A',
        jp: '有名な店で買いました。とてもおいしいですよ。',
        id: 'Saya membelinya di toko terkenal. Sangat enak lho.',
      },
      {
        speaker: 'B',
        jp: '先月もおいしいお菓子を___2___ね。本当にありがとう。',
        id: 'Bulan lalu juga kamu memberi saya kue yang enak ya. Terima kasih banyak.',
      },
      {
        speaker: 'A',
        jp: 'いいえ。よかったら、今___3___飲みませんか。',
        id: 'Sama-sama. Kalau berkenan, bagaimana kalau kita minum bersama sekarang?',
      },
      {
        speaker: 'B',
        jp: 'ぜひ！今お湯をわかしますね。',
        id: 'Tentu saja! Sekarang saya rebus airnya ya.',
      },
    ],
    answers: ['おみやげ', 'くれました', 'いっしょに'],
    distractors: ['きって', 'あげました', 'ひとりで'],
    exp: '1) Barang yang dibawa pulang dari perjalanan ke Kyoto untuk diberikan kepada teman adalah 「おみやげ」 (oleh-oleh). 2) Ketika orang lain memberikan sesuatu kepada kita, digunakan 「くれました」, bukan 「あげました」. 3) Kalimat ajakan 「〜ませんか」 cocok dengan 「いっしょに」 (bersama-sama).',
    level: 'medium',
  },
  {
    title: 'Mengirim Kartu Pos ke Teman',
    lines: [
      {
        speaker: 'A',
        jp: 'さきさん、そのきれいな___1___、どうしたんですか。',
        id: 'Saki, kartu pos yang bagus itu, dapat dari mana?',
      },
      {
        speaker: 'B',
        jp: 'きのう美術館で買いました。国の友達に送るんです。',
        id: 'Kemarin saya beli di museum seni. Mau saya kirim ke teman di negara asal.',
      },
      {
        speaker: 'A',
        jp: 'すてきですね。外国へ送る___2___はもう買いましたか。',
        id: 'Bagus sekali ya. Apakah sudah beli perangko untuk mengirim ke luar negeri?',
      },
      {
        speaker: 'B',
        jp: 'はい、さっき郵便局で買いました。',
        id: 'Ya, tadi saya sudah beli di kantor pos.',
      },
      {
        speaker: 'A',
        jp: 'これからポストに___3___きますか。',
        id: 'Apakah sekarang mau pergi memasukkannya ke kotak pos?',
      },
      {
        speaker: 'B',
        jp: 'ええ、駅へ行くついでに出します。',
        id: 'Ya, saya kirim sekalian dalam perjalanan ke stasiun.',
      },
    ],
    answers: ['はがき', 'きって', '出して'],
    distractors: ['さいふ', 'かぎ', '書いて'],
    exp: '1) Kartu bergambar dari museum seni yang dikirim lewat pos adalah 「はがき」 (kartu pos). 2) Untuk mengirim kartu pos ke luar negeri dibutuhkan 「きって」 (perangko) yang dibeli di kantor pos. 3) Mengirim/memasukkan surat atau kartu pos ke kotak pos menggunakan kata kerja 「出す」 (「ポストに出してきます」), sesuai dengan kalimat penutup 「出します」.',
    level: 'medium',
  },
];
