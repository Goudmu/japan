import type { QuizDialogRaw } from '@/data/dialogs/types';

export const N5_DIALOGS_UNIT_6_B: QuizDialogRaw[] = [
  // =========================================================================
  // MEDIUM (8 dialogs)
  // =========================================================================
  {
    title: 'Membandingkan Naik Kereta dan Bus ke Bandara',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません。空港まで電車とバスと、___1___が速いですか。',
        id: 'Permisi. Ke bandara, antara kereta dan bus, mana yang lebih cepat?',
      },
      {
        speaker: 'B',
        jp: '電車の___2___速いですよ。バスは道が混みますから。',
        id: 'Kereta lebih cepat lho. Soalnya jalan untuk bus sering macet.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。電車でどのぐらい___3___か。',
        id: 'Begitu ya. Dengan kereta memakan waktu kira-kira berapa lama?',
      },
      {
        speaker: 'B',
        jp: 'だいたい四十分ぐらいです。',
        id: 'Kira-kira sekitar 40 menit.',
      },
      {
        speaker: 'A',
        jp: '分かりました。じゃあ、電車で行きます。',
        id: 'Baik, mengerti. Kalau begitu, saya pergi naik kereta.',
      },
      {
        speaker: 'B',
        jp: '気をつけて行ってらっしゃい。',
        id: 'Hati-hati di jalan, selamat jalan.',
      },
    ],
    answers: ['どちら', 'ほうが', 'かかります'],
    distractors: ['どこ', 'より', 'いります'],
    exp: '1) 「どちら」 digunakan untuk menanyakan pilihan di antara dua hal (kereta dan bus). 2) 「Aのほうが〜」 menyatakan "A lebih ~" dalam kalimat perbandingan. 3) 「かかります」 adalah kata kerja untuk menyatakan waktu atau biaya yang dibutuhkan.',
    level: 'medium',
  },
  {
    title: 'Merencanakan Perjalanan ke Kyoto',
    lines: [
      {
        speaker: 'A',
        jp: '来週、友達と京都へ旅行に行きます。',
        id: 'Minggu depan saya akan pergi berwisata ke Kyoto bersama teman.',
      },
      {
        speaker: 'B',
        jp: 'いいですね。___1___で行きますか、電車で行きますか。',
        id: 'Asyik sekali. Apakah pergi naik pesawat atau naik kereta?',
      },
      {
        speaker: 'A',
        jp: '電車のほうが飛行機___2___安いですから、電車で行きます。',
        id: 'Karena kereta lebih murah daripada pesawat, kami pergi naik kereta.',
      },
      {
        speaker: 'B',
        jp: '京都の駅に着いてから、どうしますか。',
        id: 'Setelah tiba di Stasiun Kyoto, mau bagaimana?',
      },
      {
        speaker: 'A',
        jp: 'バスに___3___、古いお寺を見に行きたいです。',
        id: 'Saya ingin naik bus lalu pergi melihat kuil-kuil tua.',
      },
      {
        speaker: 'B',
        jp: '楽しそうですね。写真をたくさん撮ってくださいね。',
        id: 'Kedengarannya menyenangkan. Tolong ambil banyak foto ya.',
      },
    ],
    answers: ['飛行機', 'より', '乗って'],
    distractors: ['自転車', 'から', '歩いて'],
    exp: '1) 「飛行機」 (pesawat) cocok sebagai pembanding kereta untuk perjalanan jarak jauh ke Kyoto. 2) 「より」 berarti "daripada" dalam pola perbandingan 「AのほうがBより〜」. 3) 「乗って」 (bentuk-te dari 乗る) digunakan untuk "naik kendaraan lalu ~" dengan partikel に.',
    level: 'medium',
  },
  {
    title: 'Menanyakan Arah ke Hotel dari Pintu Keluar Selatan',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、さくらホテルはどこにありますか。',
        id: 'Permisi, di manakah letak Hotel Sakura?',
      },
      {
        speaker: 'B',
        jp: 'まず駅の___1___を出てください。',
        id: 'Pertama-tama, silakan keluar dari Pintu Keluar Selatan stasiun.',
      },
      {
        speaker: 'A',
        jp: 'はい、それからどう行きますか。',
        id: 'Baik, setelah itu pergi ke arah mana?',
      },
      {
        speaker: 'B',
        jp: '大きい道を___2___行って、一つ目の角を右へ___3___と、左にあります。',
        id: 'Jalan lurus di jalan besar, lalu kalau belok kanan di tikungan pertama, ada di sebelah kiri.',
      },
      {
        speaker: 'A',
        jp: 'ここから歩いて遠いですか。',
        id: 'Apakah jauh kalau jalan kaki dari sini?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、五分ぐらいですから、すぐ着きますよ。',
        id: 'Tidak, hanya sekitar 5 menit, jadi segera sampai kok.',
      },
    ],
    answers: ['南口', 'まっすぐ', '曲がる'],
    distractors: ['北口', 'ゆっくり', '渡る'],
    exp: '1) 「南口」 (minamiguchi) berarti Pintu Keluar Selatan sesuai konteks arah. 2) 「まっすぐ」 berarti "lurus" untuk petunjuk jalan. 3) 「曲がる」 (belok) dipasangkan dengan 「角を右へ」 (belok kanan di tikungan) sebelum 「と」.',
    level: 'medium',
  },
  {
    title: 'Mencari Bank di Sekitar Stasiun',
    lines: [
      {
        speaker: 'A',
        jp: 'あのう、この近くに___1___はありますか。お金を下ろしたいんですが。',
        id: 'Permisi, apakah ada bank di dekat sini? Saya ingin mengambil uang.',
      },
      {
        speaker: 'B',
        jp: 'ええ、郵便局の___2___に大きい銀行がありますよ。',
        id: 'Ya, di sebelah kantor pos ada bank yang besar lho.',
      },
      {
        speaker: 'A',
        jp: '郵便局はどこですか。',
        id: 'Kantor posnya ada di mana?',
      },
      {
        speaker: 'B',
        jp: 'あそこに白い建物が見えますね。あの建物の___3___です。',
        id: 'Di sana terlihat gedung putih kan? Ada di belakang gedung itu.',
      },
      {
        speaker: 'A',
        jp: 'ああ、分かりました。どうもありがとうございます。',
        id: 'Ah, saya mengerti. Terima kasih banyak.',
      },
      {
        speaker: 'B',
        jp: 'いいえ、どういたしまして。',
        id: 'Tidak masalah, sama-sama.',
      },
    ],
    answers: ['銀行', '隣', '後ろ'],
    distractors: ['交番', '上', '下'],
    exp: '1) 「銀行」 (bank) adalah tempat yang tepat untuk mengambil uang (お金を下ろす). 2) 「隣」 (sebelah) digunakan untuk posisi gedung yang berdampingan. 3) 「後ろ」 (belakang) menunjukkan letak kantor pos di belakang gedung putih.',
    level: 'medium',
  },
  {
    title: 'Bertanya Jalan ke Pos Polisi',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、道に迷いました。近くに___1___はありますか。',
        id: 'Permisi, saya tersesat. Apakah ada pos polisi di dekat sini?',
      },
      {
        speaker: 'B',
        jp: 'はい、ありますよ。あそこの___2___まで歩いてください。',
        id: 'Ya, ada kok. Silakan berjalan sampai persimpangan di sana.',
      },
      {
        speaker: 'A',
        jp: 'あの信号のところですね。',
        id: 'Di tempat lampu lalu lintas itu ya.',
      },
      {
        speaker: 'B',
        jp: 'そうです。そこを___3___へ曲がると、すぐ右にあります。',
        id: 'Betul. Kalau belok kiri di sana, langsung ada di sebelah kanan.',
      },
      {
        speaker: 'A',
        jp: '助かりました。ありがとうございます。',
        id: 'Sangat terbantu. Terima kasih.',
      },
      {
        speaker: 'B',
        jp: 'いえいえ、気をつけて行ってください。',
        id: 'Sama-sama, hati-hati di jalan.',
      },
    ],
    answers: ['交番', '交差点', '左'],
    distractors: ['空港', '地下鉄', '東'],
    exp: '1) 「交番」 (pos polisi) adalah tempat bertanya saat tersesat. 2) 「交差点」 (persimpangan jalan) cocok dengan konteks lampu lalu lintas (信号). 3) 「左」 (kiri) berpasangan dengan 「〜へ曲がる」 untuk petunjuk arah belok.',
    level: 'medium',
  },
  {
    title: 'Membeli Tiket Subway di Mesin Tiket',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、___1___の乗り方がよく分かりません。',
        id: 'Permisi, saya kurang mengerti cara naik kereta bawah tanah.',
      },
      {
        speaker: 'B',
        jp: 'まず、この機械で___2___を買いますよ。どこまで行きますか。',
        id: 'Pertama-tama, beli tiket di mesin ini ya. Anda mau pergi sampai mana?',
      },
      {
        speaker: 'A',
        jp: '新宿駅まで行きます。いくらですか。',
        id: 'Saya mau pergi sampai Stasiun Shinjuku. Berapa harganya?',
      },
      {
        speaker: 'B',
        jp: '二百円です。ここにお金を___3___、ボタンを押してください。',
        id: '200 yen. Masukkan uang di sini, lalu tekan tombolnya.',
      },
      {
        speaker: 'A',
        jp: 'あ、切符が出ました。教えてくれてありがとうございます。',
        id: 'Oh, tiketnya sudah keluar. Terima kasih sudah mengajari saya.',
      },
      {
        speaker: 'B',
        jp: 'どういたしまして。電車は二番線から出ますよ。',
        id: 'Sama-sama. Keretanya berangkat dari peron nomor 2 ya.',
      },
    ],
    answers: ['地下鉄', '切符', '入れて'],
    distractors: ['タクシー', '地図', '出して'],
    exp: '1) 「地下鉄」 (kereta bawah tanah/subway) sesuai dengan konteks stasiun dan peron kereta. 2) 「切符」 (tiket) adalah benda yang dibeli di mesin tiket. 3) 「入れて」 (bentuk-te dari 入れる) berarti memasukkan uang ke mesin lalu melanjutkan tindakan berikutnya.',
    level: 'medium',
  },
  {
    title: 'Pergi ke Kantor dengan Sepeda atau Bus',
    lines: [
      {
        speaker: 'A',
        jp: '田中さんは毎日どうやって会社へ行きますか。',
        id: 'Tanaka, setiap hari bagaimana caramu pergi ke kantor?',
      },
      {
        speaker: 'B',
        jp: '晴れの日はいつも___1___で行きます。家から十五分ぐらいです。',
        id: 'Di hari yang cerah, saya selalu pergi naik sepeda. Sekitar 15 menit dari rumah.',
      },
      {
        speaker: 'A',
        jp: '健康的でいいですね。___2___はどうしますか。',
        id: 'Sehat dan bagus sekali ya. Kalau di hari hujan bagaimana?',
      },
      {
        speaker: 'B',
        jp: '家の前のバス停から___3___に乗って行きます。',
        id: 'Saya naik bus dari halte bus di depan rumah.',
      },
      {
        speaker: 'A',
        jp: 'バス停が近くて便利ですね。',
        id: 'Halte busnya dekat jadi praktis ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、でも雨の日はバスが少し遅れます。',
        id: 'Ya, tapi di hari hujan busnya agak terlambat.',
      },
    ],
    answers: ['自転車', '雨の日', 'バス'],
    distractors: ['飛行機', '土曜日', 'ホテル'],
    exp: '1) 「自転車」 (sepeda) sesuai dengan komentar "sehat" (健康的) dan waktu tempuh 15 menit. 2) 「雨の日」 (hari hujan) menjadi kontras dari 「晴れの日は」 (hari cerah) dan nyambung dengan baris terakhir. 3) 「バス」 (bus) adalah kendaraan yang dinaiki dari halte bus (バス停).',
    level: 'medium',
  },
  {
    title: 'Menunggu Taksi di Depan Hotel',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、駅まで行きたいんですが、ホテルの___1___にタクシー乗り場はありますか。',
        id: 'Permisi, saya ingin pergi ke stasiun, apakah ada pangkalan taksi di depan hotel?',
      },
      {
        speaker: 'B',
        jp: 'はい、玄関を出てすぐ右にありますよ。',
        id: 'Ya, keluar dari pintu masuk utama langsung ada di sebelah kanan.',
      },
      {
        speaker: 'A',
        jp: '今、___2___はすぐ来ますか。',
        id: 'Sekarang, apakah taksinya akan segera datang?',
      },
      {
        speaker: 'B',
        jp: 'ええ、いつも二、三台止まっていますから、すぐ乗れますよ。',
        id: 'Ya, biasanya selalu ada dua atau tiga mobil yang menunggu, jadi bisa langsung naik.',
      },
      {
        speaker: 'A',
        jp: '駅まで___3___かかりますか。',
        id: 'Kira-kira butuh waktu berapa lama sampai stasiun?',
      },
      {
        speaker: 'B',
        jp: '十分ぐらいで着きますよ。',
        id: 'Akan sampai dalam waktu sekitar 10 menit.',
      },
    ],
    answers: ['前', 'タクシー', 'どのぐらい'],
    distractors: ['中', '電車', 'いくつ'],
    exp: '1) 「前」 (depan) adalah lokasi wajar untuk pangkalan taksi di luar pintu masuk hotel. 2) 「タクシー」 (taksi) sesuai dengan konteks pangkalan taksi dan satuan kendaraan 「台」. 3) 「どのぐらい」 digunakan untuk menanyakan perkiraan lama waktu bersama 「かかりますか」.',
    level: 'medium',
  },

  // =========================================================================
  // HARD (14 dialogs)
  // =========================================================================
  {
    title: 'Pengalaman Pertama Naik Pesawat ke Hokkaido',
    lines: [
      {
        speaker: 'A',
        jp: '夏休みに北海道へ行ったそうですね。飛行機に___1___ことがありますか。',
        id: 'Katanya saat liburan musim panas kamu pergi ke Hokkaido ya. Pernah naik pesawat sebelumnya?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、今回が___2___でした。最初はちょっと怖かったです。',
        id: 'Tidak, kali ini yang pertama kalinya. Awalnya agak menakutkan.',
      },
      {
        speaker: 'A',
        jp: 'そうなんですね。空港まではどうやって行きましたか。',
        id: 'Oh begitu ya. Sampai bandara kamu pergi naik apa?',
      },
      {
        speaker: 'B',
        jp: '大きい荷物がありました___3___、家から空港までタクシーで行きました。',
        id: 'Karena ada barang bawaan yang besar, saya pergi naik taksi dari rumah ke bandara.',
      },
      {
        speaker: 'A',
        jp: 'それは楽でいいですね。北海道はどうでしたか。',
        id: 'Itu praktis dan nyaman ya. Bagaimana Hokkaido-nya?',
      },
      {
        speaker: 'B',
        jp: '涼しくて、食べ物もおいしくて、とても楽しかったです。',
        id: 'Sejuk, makanannya juga enak, sangat menyenangkan.',
      },
    ],
    answers: ['乗った', '初めて', 'から'],
    distractors: ['降りた', 'いつも', 'まで'],
    exp: '1) 「乗った」 membentuk pola pengalaman 「〜たことがありますか」 (pernahkah naik pesawat). 2) 「初めて」 berarti "pertama kalinya", cocok dengan jawaban 「いいえ」. 3) 「から」 menyatakan alasan ("karena ada barang bawaan besar").',
    level: 'hard',
  },
  {
    title: 'Rencana ke Kantor Pos Sebelum ke Bank',
    lines: [
      {
        speaker: 'A',
        jp: '午後、銀行へ行く___1___、少し用事があります。',
        id: 'Siang ini, sebelum pergi ke bank, saya ada sedikit urusan.',
      },
      {
        speaker: 'B',
        jp: '何の用事ですか。',
        id: 'Urusan apa?',
      },
      {
        speaker: 'A',
        jp: '___2___へ行って、インドネシアの家族に荷物を送りたいんです。',
        id: 'Saya ingin pergi ke kantor pos untuk mengirim paket ke keluarga di Indonesia.',
      },
      {
        speaker: 'B',
        jp: '銀行は三時に___3___から、気をつけてくださいね。',
        id: 'Bank tutup pada pukul 3, jadi harap hati-hati ya.',
      },
      {
        speaker: 'A',
        jp: 'あ、そうでしたね。じゃあ、一時ごろに出かけます。',
        id: 'Oh iya, betul juga ya. Kalau begitu, saya akan berangkat sekitar pukul 1.',
      },
      {
        speaker: 'B',
        jp: 'それなら十分間に合いますね。',
        id: 'Kalau begitu pasti sempat.',
      },
    ],
    answers: ['前に', '郵便局', '閉まります'],
    distractors: ['後で', '図書館', '開きます'],
    exp: '1) 「〜前に」 (sebelum ~) dipakai dengan kata kerja bentuk kamus 「行く前に」. 2) 「郵便局」 (kantor pos) adalah tempat mengirim paket (荷物を送る). 3) 「閉まります」 (tutup) sesuai peringatan agar tidak terlambat ke bank.',
    level: 'hard',
  },
  {
    title: 'Salah Pintu Keluar Stasiun Saat Janjian',
    lines: [
      {
        speaker: 'A',
        jp: 'もしもし、山田さん？今、駅の___1___にいますが、どこですか。',
        id: 'Halo, Yamada? Sekarang saya ada di Pintu Keluar Timur stasiun, kamu di mana?',
      },
      {
        speaker: 'B',
        jp: 'えっ、私は___2___にいますよ。約束は西口じゃなかったですか。',
        id: 'Eh, saya ada di Pintu Keluar Barat lho. Bukankah janjiannya di Pintu Keluar Barat?',
      },
      {
        speaker: 'A',
        jp: 'あっ、すみません！私が間違えました。',
        id: 'Ah, maaf! Saya yang salah.',
      },
      {
        speaker: 'B',
        jp: '大丈夫ですよ。駅の中を通ってすぐ来られますか。',
        id: 'Tidak apa-apa kok. Apakah bisa langsung datang lewat dalam stasiun?',
      },
      {
        speaker: 'A',
        jp: 'はい、五分ぐらいで行きます。そこで___3___いてください。',
        id: 'Ya, saya akan ke sana dalam sekitar 5 menit. Tolong tunggu di sana ya.',
      },
      {
        speaker: 'B',
        jp: '分かりました。本屋の前で待っていますね。',
        id: 'Baik, mengerti. Saya tunggu di depan toko buku ya.',
      },
    ],
    answers: ['東口', '西口', '待って'],
    distractors: ['南口', '北口', '座って'],
    exp: '1) 「東口」 (Pintu Keluar Timur) berlawanan dengan pintu keluar tempat B berada. 2) 「西口」 (Pintu Keluar Barat) disebut secara eksplisit di kalimat berikutnya 「約束は西口じゃなかったですか」. 3) 「待って」 membentuk 「待っていてください」 (tolong tunggu).',
    level: 'hard',
  },
  {
    title: 'Mencari Kunci Kamar dan Peta di Hotel',
    lines: [
      {
        speaker: 'A',
        jp: 'あれ、ホテルの部屋の鍵がないよ。どこに置いたか覚えてる？',
        id: 'Lho, kunci kamar hotelnya tidak ada. Kamu ingat aku taruh di mana?',
      },
      {
        speaker: 'B',
        jp: 'さっきテーブルの___1___に置いてあったよ。見てみて。',
        id: 'Tadi ditaruh di atas meja lho. Coba lihat.',
      },
      {
        speaker: 'A',
        jp: 'あ、あった！じゃあ、町の地図はどこ？かばんの___2___に入れたはずなんだけど。',
        id: 'Ah, ketemu! Kalau begitu, peta kotanya di mana? Harusnya aku masukkan ke dalam tas.',
      },
      {
        speaker: 'B',
        jp: 'あ、地図ならさっき落ちたよ。椅子の___3___にあるよ。',
        id: 'Oh, kalau peta tadi jatuh lho. Ada di bawah kursi.',
      },
      {
        speaker: 'A',
        jp: '本当だ、ありがとう。これで出かけられるね。',
        id: 'Benar juga, terima kasih. Dengan ini kita bisa berangkat ya.',
      },
      {
        speaker: 'B',
        jp: 'うん、忘れ物がないかもう一度確認しよう。',
        id: 'Ya, ayo periksa sekali lagi apakah ada barang yang tertinggal.',
      },
    ],
    answers: ['上', '中', '下'],
    distractors: ['横', '外', '前'],
    exp: '1) 「上」 (atas) cocok dengan benda yang diletakkan di atas meja (テーブルの上). 2) 「中」 (dalam) dipasangkan dengan kata kerja 「入れる」 (memasukkan ke dalam tas). 3) 「下」 (bawah) logis untuk benda yang jatuh ke bawah kursi (椅子の下).',
    level: 'hard',
  },
  {
    title: 'Memilih Subway Saat Hujan Deras',
    lines: [
      {
        speaker: 'A',
        jp: '外はすごい雨ですね。美術館まで___1___行けますか。',
        id: 'Di luar hujan deras sekali ya. Apakah kita bisa pergi jalan kaki sampai museum seni?',
      },
      {
        speaker: 'B',
        jp: '二十分ぐらいかかりますから、傘があっても濡れますよ。',
        id: 'Karena butuh waktu sekitar 20 menit, walaupun pakai payung tetap akan basah lho.',
      },
      {
        speaker: 'A',
        jp: 'そうですね。じゃあ、___2___で行きましょうか。',
        id: 'Betul juga ya. Kalau begitu, bagaimana kalau pergi naik kereta bawah tanah?',
      },
      {
        speaker: 'B',
        jp: 'ええ、その___3___いいですね。美術館のすぐ近くに駅がありますから。',
        id: 'Ya, itu lebih baik. Soalnya tepat di dekat museum seni ada stasiunnya.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、ここから地下道を通って駅へ行きましょう。',
        id: 'Kalau begitu, ayo pergi ke stasiun lewat jalan bawah tanah dari sini.',
      },
      {
        speaker: 'B',
        jp: 'はい、濡れなくて助かりますね。',
        id: 'Ya, syukurlah kita jadi tidak kehujanan.',
      },
    ],
    answers: ['歩いて', '地下鉄', 'ほうが'],
    distractors: ['走って', '自転車', 'より'],
    exp: '1) 「歩いて」 (dengan berjalan kaki) membentuk 「歩いて行けますか」. 2) 「地下鉄」 (kereta bawah tanah) sesuai dengan konteks 「地下道」 dan stasiun dekat museum. 3) 「そのほうがいいです」 adalah ungkapan alami untuk "itu lebih baik".',
    level: 'hard',
  },
  {
    title: 'Bertanya Cara Pindah Kereta ke Stasiun Tujuan',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、この電車は東京駅へ行きますか。',
        id: 'Permisi, apakah kereta ini pergi ke Stasiun Tokyo?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、行きませんよ。次の駅で___1___ください。',
        id: 'Tidak, tidak pergi ke sana. Silakan pindah kereta di stasiun berikutnya.',
      },
      {
        speaker: 'A',
        jp: '次の駅ですね。東京行きの電車は___2___から出ますか。',
        id: 'Stasiun berikutnya ya. Kereta tujuan Tokyo berangkat dari peron nomor berapa?',
      },
      {
        speaker: 'B',
        jp: '四番線です。階段を上って、左へ行ってください。',
        id: 'Peron nomor 4. Silakan naik tangga lalu pergi ke kiri.',
      },
      {
        speaker: 'A',
        jp: 'それから、三つ目の駅で___3___ね。',
        id: 'Lalu, saya turun di stasiun ketiga ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、そうです。お気をつけて。',
        id: 'Ya, betul. Hati-hati di jalan.',
      },
    ],
    answers: ['乗り換えて', '何番線', '降ります'],
    distractors: ['曲がって', '何時', '乗ります'],
    exp: '1) 「乗り換えて」 (bentuk-te dari 乗り換える) berarti pindah/transit kereta. 2) 「何番線」 menanyakan nomor peron, dijawab dengan 「四番線」. 3) 「降ります」 (turun dari kendaraan) digunakan bersama partikel 「で」 untuk tempat turun.',
    level: 'hard',
  },
  {
    title: 'Melaporkan Dompet Hilang di Pos Polisi',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、ここは___1___ですね。ちょっと困ったことがあって。',
        id: 'Permisi, ini pos polisi ya. Saya sedang ada sedikit masalah.',
      },
      {
        speaker: 'B',
        jp: 'はい、どうしましたか。',
        id: 'Ya, ada apa?',
      },
      {
        speaker: 'A',
        jp: 'さっき財布を___2___しまったんです。',
        id: 'Tadi saya kehilangan dompet.',
      },
      {
        speaker: 'B',
        jp: '大変ですね。どこでなくしましたか。',
        id: 'Gawat ya. Di mana Anda menghilangkannya?',
      },
      {
        speaker: 'A',
        jp: 'たぶん駅の___3___のバス停だと思います。黒くて小さい財布です。',
        id: 'Mungkin di halte bus dekat stasiun. Dompet kecil berwarna hitam.',
      },
      {
        speaker: 'B',
        jp: '分かりました。ここに名前と電話番号を書いてください。',
        id: 'Baik, mengerti. Silakan tulis nama dan nomor telepon Anda di sini.',
      },
    ],
    answers: ['交番', 'なくして', '近く'],
    distractors: ['銀行', 'わすれて', '遠く'],
    exp: '1) 「交番」 (pos polisi) adalah tempat melapor barang hilang. 2) 「なくして」 (dari なくす, menghilangkan) membentuk 「なくしてしまった」 dan cocok dengan pertanyaan B 「どこでなくしましたか」. 3) 「近く」 (dekat) membentuk frasa 「駅の近くのバス停」 (halte bus dekat stasiun).',
    level: 'hard',
  },
  {
    title: 'Membandingkan Biaya dan Waktu ke Osaka',
    lines: [
      {
        speaker: 'A',
        jp: '来月、大阪へ行くつもりです。電車と___1___と、どちらがいいでしょうか。',
        id: 'Bulan depan saya berencana pergi ke Osaka. Antara kereta dan bus, mana yang lebih baik ya?',
      },
      {
        speaker: 'B',
        jp: 'バスのほうが安いですよ。電車はちょっと___2___ですからね。',
        id: 'Bus lebih murah lho. Soalnya kereta agak mahal ya.',
      },
      {
        speaker: 'A',
        jp: 'でも、バスは時間がかかりますよね。',
        id: 'Tapi, bus memakan waktu lama kan ya?',
      },
      {
        speaker: 'B',
        jp: 'ええ、八時間ぐらいかかります。電車のほうが時間が___3___です。',
        id: 'Ya, memakan waktu sekitar 8 jam. Kereta waktunya lebih singkat.',
      },
      {
        speaker: 'A',
        jp: '休みは二日しかありませんから、電車にしようと思います。',
        id: 'Karena libur saya cuma dua hari, saya pikir akan pilih kereta saja.',
      },
      {
        speaker: 'B',
        jp: 'それがいいですね。早く切符を予約したほうがいいですよ。',
        id: 'Itu bagus. Sebaiknya cepat pesan tiketnya ya.',
      },
    ],
    answers: ['バス', '高い', '短い'],
    distractors: ['タクシー', '広い', '長い'],
    exp: '1) 「バス」 (bus) adalah moda transportasi yang dibandingkan dengan kereta dan disebut di kalimat B. 2) 「高い」 (mahal) adalah lawan dari 「安い」 untuk menjelaskan harga kereta. 3) 「短い」 (singkat/pendek) menjelaskan waktu tempuh kereta yang lebih singkat daripada bus.',
    level: 'hard',
  },
  {
    title: 'Menanyakan Jalan ke Taman di Sebelah Utara Stasiun',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、中央公園へはどうやって行きますか。',
        id: 'Permisi, bagaimana cara pergi ke Taman Pusat?',
      },
      {
        speaker: 'B',
        jp: '中央公園は駅の___1___にあります。ここから歩いて十分ぐらいですよ。',
        id: 'Taman Pusat ada di sebelah utara stasiun. Sekitar 10 menit jalan kaki dari sini.',
      },
      {
        speaker: 'A',
        jp: 'この道をまっすぐ行けばいいですか。',
        id: 'Apakah cukup jalan lurus di jalan ini?',
      },
      {
        speaker: 'B',
        jp: 'はい、まっすぐ行って、___2___の角を___3___へ曲がってください。',
        id: 'Ya, jalan lurus, lalu belok kanan di tikungan kedua.',
      },
      {
        speaker: 'A',
        jp: '二つ目の角を右ですね。公園の前に目印はありますか。',
        id: 'Belok kanan di tikungan kedua ya. Apakah ada patokan di depan taman?',
      },
      {
        speaker: 'B',
        jp: 'ええ、大きい銀行がありますから、すぐ分かりますよ。',
        id: 'Ya, ada bank besar, jadi Anda akan langsung tahu.',
      },
    ],
    answers: ['北', '二つ目', '右'],
    distractors: ['南', '三つ', '後ろ'],
    exp: '1) 「北」 (utara) sesuai dengan konteks arah mata angin di sebelah utara stasiun. 2) 「二つ目」 (yang kedua) dikonfirmasi langsung oleh A pada baris berikutnya 「二つ目の角を右ですね」. 3) 「右」 (kanan) juga cocok dengan konfirmasi A.',
    level: 'hard',
  },
  {
    title: 'Merencanakan Penjemputan Teman di Bandara',
    lines: [
      {
        speaker: 'A',
        jp: '今週の日曜日、姉が日本へ遊びに来ます。',
        id: 'Hari Minggu minggu ini, kakak perempuan saya akan datang berkunjung ke Jepang.',
      },
      {
        speaker: 'B',
        jp: 'それは楽しみですね。飛行機は何時に___1___に___2___か。',
        id: 'Pasti sangat dinanti-nanti ya. Pesawatnya tiba di bandara jam berapa?',
      },
      {
        speaker: 'A',
        jp: '午後二時ごろに着きます。',
        id: 'Akan tiba sekitar pukul 2 siang.',
      },
      {
        speaker: 'B',
        jp: '空港まで___3___行きますか。',
        id: 'Apakah kamu akan pergi menjemput sampai ke bandara?',
      },
      {
        speaker: 'A',
        jp: 'はい、電車で行って、姉と一緒にホテルへ行くつもりです。',
        id: 'Ya, saya berencana pergi naik kereta lalu pergi ke hotel bersama kakak.',
      },
      {
        speaker: 'B',
        jp: '優しいですね。楽しい日曜日になるといいですね。',
        id: 'Baik sekali ya. Semoga menjadi hari Minggu yang menyenangkan.',
      },
    ],
    answers: ['空港', '着きます', '迎えに'],
    distractors: ['交番', '出ます', '遊びに'],
    exp: '1) 「空港」 (bandara) adalah tempat mendaratnya pesawat. 2) 「着きます」 (tiba/sampai) digunakan bersama partikel 「に」 untuk waktu kedatangan. 3) 「迎えに」 membentuk 「迎えに行きます」 yang berarti pergi menjemput.',
    level: 'hard',
  },
  {
    title: 'Mencari Tempat Parkir Sepeda di Belakang Stasiun',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、ここに自転車を___1___もいいですか。',
        id: 'Permisi, apakah boleh memarkir sepeda di sini?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、ここは店の前ですから、止めてはいけませんよ。',
        id: 'Tidak, karena ini di depan toko, tidak boleh parkir di sini.',
      },
      {
        speaker: 'A',
        jp: 'あ、すみません。どこに止めたら___2___ですか。',
        id: 'Oh, maaf. Sebaiknya saya parkir di mana ya?',
      },
      {
        speaker: 'B',
        jp: '駅の___3___に大きい自転車置き場がありますよ。',
        id: 'Di belakang stasiun ada tempat parkir sepeda yang besar lho.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。お金はかかりますか。',
        id: 'Begitu ya. Apakah dikenakan biaya?',
      },
      {
        speaker: 'B',
        jp: '一日百円ですが、最初の二時間は無料ですよ。',
        id: 'Sehari 100 yen, tapi dua jam pertama gratis kok.',
      },
    ],
    answers: ['止めて', 'いい', '後ろ'],
    distractors: ['渡って', '悪い', '上'],
    exp: '1) 「止めて」 membentuk pola izin 「〜てもいいですか」 (bolehkah memarkir sepeda). 2) 「いい」 membentuk ungkapan meminta saran 「どこに止めたらいいですか」 (sebaiknya parkir di mana). 3) 「後ろ」 (belakang) menunjukkan posisi tempat parkir di belakang stasiun.',
    level: 'hard',
  },
  {
    title: 'Pengalaman Tersesat Mencari Hotel di Malam Hari',
    lines: [
      {
        speaker: 'A',
        jp: 'きのうの夜、無事にホテルに着きましたか。',
        id: 'Tadi malam, apakah kamu sampai di hotel dengan selamat?',
      },
      {
        speaker: 'B',
        jp: 'ええ、でも暗くて道が___1___なって、ちょっと迷いました。',
        id: 'Ya, tapi karena gelap saya jadi tidak tahu jalannya, sempat sedikit tersesat.',
      },
      {
        speaker: 'A',
        jp: '大変でしたね。どうやってホテルを見つけましたか。',
        id: 'Repot sekali ya. Bagaimana kamu menemukan hotelnya?',
      },
      {
        speaker: 'B',
        jp: '近くに交番がありましたから、お巡りさんに聞きました。___2___を見ながら丁寧に___3___くれました。',
        id: 'Karena ada pos polisi di dekat situ, saya bertanya kepada Pak Polisi. Beliau memberitahu dengan ramah sambil melihat peta.',
      },
      {
        speaker: 'A',
        jp: 'それはよかったですね。親切な人で安心しましたね。',
        id: 'Syukurlah kalau begitu. Lega ya karena orangnya ramah.',
      },
      {
        speaker: 'B',
        jp: 'はい、本当に感謝しています。',
        id: 'Ya, saya benar-benar berterima kasih.',
      },
    ],
    answers: ['分からなく', '地図', '教えて'],
    distractors: ['見えなく', '切符', '見せて'],
    exp: '1) 「分からなく」 + 「なって」 (menjadi tidak tahu/tidak paham jalan). 2) 「地図」 (peta) adalah benda yang dilihat saat menjelaskan jalan. 3) 「教えて」 + 「くれました」 berarti "memberitahu/mengajari (kepada saya)".',
    level: 'hard',
  },
  {
    title: 'Berbagi Taksi Karena Kereta Terakhir Sudah Lewat',
    lines: [
      {
        speaker: 'A',
        jp: 'あ、大変！もう十二時ですよ。___1___電車が行ってしまいました。',
        id: 'Aduh, gawat! Sudah jam 12 malam lho. Kereta terakhir sudah berangkat.',
      },
      {
        speaker: 'B',
        jp: '本当ですか。バスももうありませんね。どうしましょうか。',
        id: 'Benarkah? Bus juga sudah tidak ada ya. Bagaimana ini?',
      },
      {
        speaker: 'A',
        jp: '鈴木さんの家も駅の西のほうですよね。___2___タクシーで帰りませんか。',
        id: 'Rumah Suzuki juga di sebelah barat stasiun kan? Bagaimana kalau kita pulang naik taksi bersama?',
      },
      {
        speaker: 'B',
        jp: 'いいですね。二人で乗れば、料金も___3___なりますね。',
        id: 'Ide bagus. Kalau naik berdua, ongkosnya juga jadi lebih murah ya.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、西口のタクシー乗り場へ行きましょう。',
        id: 'Kalau begitu, ayo pergi ke pangkalan taksi di Pintu Keluar Barat.',
      },
      {
        speaker: 'B',
        jp: 'はい、急ぎましょう。',
        id: 'Ya, ayo cepat.',
      },
    ],
    answers: ['最後の', '一緒に', '安く'],
    distractors: ['最初の', '一人で', '高く'],
    exp: '1) 「最後の」 (terakhir) cocok dengan situasi pukul 12 malam ketika kereta terakhir sudah lewat. 2) 「一緒に」 (bersama-sama) sesuai ajakan berbagi taksi. 3) 「安く」 + 「なります」 berarti "menjadi murah" saat ongkos dibagi berdua.',
    level: 'hard',
  },
  {
    title: 'Menanyakan Letak Kantor Pos di Persimpangan Utama',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、この辺に郵便局はありますか。',
        id: 'Permisi, apakah ada kantor pos di sekitar sini?',
      },
      {
        speaker: 'B',
        jp: 'はい、この道をまっすぐ行くと、大きい___1___があります。',
        id: 'Ya, kalau jalan lurus di jalan ini, ada persimpangan besar.',
      },
      {
        speaker: 'A',
        jp: 'はい、そこで曲がりますか。',
        id: 'Baik, apakah saya belok di sana?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、曲がらないで、横断歩道を___2___ください。',
        id: 'Tidak, jangan belok, silakan seberangi zebra cross-nya.',
      },
      {
        speaker: 'A',
        jp: '渡ってから、すぐ分かりますか。',
        id: 'Setelah menyeberang, apakah langsung kelihatan?',
      },
      {
        speaker: 'B',
        jp: 'ええ、銀行とホテルの___3___にありますから、すぐ分かりますよ。',
        id: 'Ya, karena ada di antara bank dan hotel, Anda akan langsung tahu kok.',
      },
    ],
    answers: ['交差点', '渡って', '間'],
    distractors: ['階段', '曲がって', '中'],
    exp: '1) 「交差点」 (persimpangan) sesuai konteks jalan lurus sebelum menyeberang zebra cross. 2) 「渡って」 (bentuk-te dari 渡る) adalah kata kerja untuk menyeberangi jalan/zebra cross (横断歩道を渡る). 3) 「間」 (di antara) digunakan dalam pola 「AとBの間」 (di antara bank dan hotel).',
    level: 'hard',
  },
];
