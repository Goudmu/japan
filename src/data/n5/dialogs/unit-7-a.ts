import type { QuizDialogRaw } from '@/data/dialogs/types';

export const N5_DIALOGS_UNIT_7_A: QuizDialogRaw[] = [
  // =========================================================================
  // EASY (13 dialogs)
  // =========================================================================
  {
    title: 'Mencuci Tangan Sebelum Makan',
    lines: [
      {
        speaker: 'A',
        jp: 'もうすぐ晩ごはんですよ。',
        id: 'Sebentar lagi makan malam, lho.',
      },
      {
        speaker: 'B',
        jp: 'はい、わかりました。',
        id: 'Baik, saya mengerti.',
      },
      {
        speaker: 'A',
        jp: '食べる前に、ちゃんと___1___を洗ってくださいね。',
        id: 'Sebelum makan, tolong cuci tangan dengan bersih ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、今せっけんで___2___。',
        id: 'Ya, sekarang saya cuci dengan sabun.',
      },
      {
        speaker: 'A',
        jp: '___3___になりましたか。',
        id: 'Apakah sudah bersih?',
      },
      {
        speaker: 'B',
        jp: 'はい、とてもきれいです。いただきます！',
        id: 'Ya, sangat bersih. Selamat makan!',
      },
    ],
    answers: ['手', '洗います', 'きれい'],
    distractors: ['足', '磨きます', '痛い'],
    exp: '1) 「手 (て)」 berarti tangan; mencuci tangan sebelum makan adalah 「手を洗う」. 2) 「洗います (あらいます)」 berarti mencuci (dengan sabun). 3) 「きれい」 berarti bersih, sesuai dengan jawaban B 「とてもきれいです」.',
    level: 'easy',
  },
  {
    title: 'Menggosok Gigi Sebelum Tidur',
    lines: [
      {
        speaker: 'A',
        jp: 'もう十時半ですよ。',
        id: 'Sudah pukul setengah sebelas, lho.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。そろそろ___1___。',
        id: 'Benar ya. Sebentar lagi saya mau tidur.',
      },
      {
        speaker: 'A',
        jp: 'もう___2___を磨きましたか。',
        id: 'Apakah kamu sudah menggosok gigi?',
      },
      {
        speaker: 'B',
        jp: 'あっ、まだです。これから___3___。',
        id: 'Ah, belum. Sekarang saya akan menggosoknya.',
      },
      {
        speaker: 'A',
        jp: '毎日ちゃんと磨いたほうがいいですよ。',
        id: 'Sebaiknya setiap hari menggosok gigi dengan baik ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、わかりました。おやすみなさい。',
        id: 'Baik, saya mengerti. Selamat malam.',
      },
    ],
    answers: ['寝ます', '歯', '磨きます'],
    distractors: ['起きます', '顔', '洗います'],
    exp: '1) 「寝ます (ねます)」 berarti tidur, cocok dengan waktu malam pukul 10:30. 2) 「歯 (は)」 berarti gigi, berpasangan dengan 「磨く」. 3) 「磨きます (みがきます)」 berarti menggosok (gigi).',
    level: 'easy',
  },
  {
    title: 'Mandi Pagi dengan Shower',
    lines: [
      {
        speaker: 'A',
        jp: 'おはようございます。早いですね。',
        id: 'Selamat pagi. Pagi sekali ya.',
      },
      {
        speaker: 'B',
        jp: 'おはようございます。今、___1___を浴びました。',
        id: 'Selamat pagi. Baru saja saya mandi dengan shower.',
      },
      {
        speaker: 'A',
        jp: '毎朝シャワーを___2___か。',
        id: 'Apakah setiap pagi mandi dengan shower?',
      },
      {
        speaker: 'B',
        jp: 'はい、朝は時間がありませんから。',
        id: 'Ya, karena di pagi hari tidak punya banyak waktu.',
      },
      {
        speaker: 'A',
        jp: '私は朝、冷たい水で___3___を洗います。',
        id: 'Kalau saya, pagi hari mencuci wajah dengan air dingin.',
      },
      {
        speaker: 'B',
        jp: 'それも気持ちいいですね。',
        id: 'Itu juga terasa segar ya.',
      },
    ],
    answers: ['シャワー', '浴びます', '顔'],
    distractors: ['お風呂', '入ります', '耳'],
    exp: '1) 「シャワー」 berpasangan dengan kata kerja 「浴びる (あびる)」. 2) 「浴びます (あびます)」 adalah bentuk sopan dari 「浴びる」 (mandi shower). 3) 「顔 (かお)」 berarti wajah; mencuci wajah di pagi hari adalah 「顔を洗う」.',
    level: 'easy',
  },
  {
    title: 'Sakit Kepala di Sekolah',
    lines: [
      {
        speaker: 'A',
        jp: '田中さん、どうしましたか。元気がないですね。',
        id: 'Tanaka, ada apa? Kamu terlihat tidak bersemangat ya.',
      },
      {
        speaker: 'B',
        jp: 'さっきから___1___が痛いんです。',
        id: 'Dari tadi kepala saya sakit.',
      },
      {
        speaker: 'A',
        jp: 'えっ、___2___ですか。熱はありますか。',
        id: 'Eh, apakah kamu baik-baik saja? Apakah ada demam?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、熱はありません。',
        id: 'Tidak, tidak ada demam.',
      },
      {
        speaker: 'A',
        jp: '少し___3___ほうがいいですよ。',
        id: 'Sebaiknya kamu beristirahat sebentar ya.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。そうします。',
        id: 'Terima kasih. Saya akan melakukannya.',
      },
    ],
    answers: ['頭', '大丈夫', '休んだ'],
    distractors: ['足', '元気', '走った'],
    exp: '1) 「頭 (あたま)」 berarti kepala; 「頭が痛い」 berarti sakit kepala. 2) 「大丈夫 (だいじょうぶ)」 berarti baik-baik saja, ungkapan umum saat mengkhawatirkan kondisi teman. 3) Pola saran 「〜たほうがいい」 membutuhkan bentuk lampau, yaitu 「休んだ (やすんだ)」.',
    level: 'easy',
  },
  {
    title: 'Sakit Perut Setelah Makan Pedas',
    lines: [
      {
        speaker: 'A',
        jp: 'さっきの辛いカレー、おいしかったですね。',
        id: 'Kari pedas tadi enak sekali ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、でも今ちょっと___1___が痛いです。',
        id: 'Ya, tetapi sekarang perut saya agak sakit.',
      },
      {
        speaker: 'A',
        jp: 'あら、大変ですね。___2___を持っていますか。',
        id: 'Wah, gawat ya. Apakah kamu membawa obat?',
      },
      {
        speaker: 'B',
        jp: 'はい、かばんの中にあります。',
        id: 'Ya, ada di dalam tas.',
      },
      {
        speaker: 'A',
        jp: 'すぐ水といっしょに___3___ください。',
        id: 'Tolong segera minum bersama air.',
      },
      {
        speaker: 'B',
        jp: 'はい、ありがとうございます。',
        id: 'Baik, terima kasih.',
      },
    ],
    answers: ['おなか', '薬', '飲んで'],
    distractors: ['みみ', '本', '食べて'],
    exp: '1) 「おなか」 berarti perut; sakit perut setelah makan pedas adalah 「おなかが痛い」. 2) 「薬 (くすり)」 berarti obat. 3) Minum obat dalam bahasa Jepang selalu menggunakan 「飲む」, sehingga bentuk permintaannya 「飲んでください」.',
    level: 'easy',
  },
  {
    title: 'Pergi ke Klinik Gigi',
    lines: [
      {
        speaker: 'A',
        jp: '午後からどこへ行きますか。',
        id: 'Siang nanti kamu mau pergi ke mana?',
      },
      {
        speaker: 'B',
        jp: '駅の近くの___1___へ行きます。',
        id: 'Saya mau pergi ke rumah sakit dekat stasiun.',
      },
      {
        speaker: 'A',
        jp: 'どうしたんですか。病気ですか。',
        id: 'Kenapa? Apakah kamu sakit?',
      },
      {
        speaker: 'B',
        jp: 'きのうから___2___がとても痛いんです。',
        id: 'Sejak kemarin gigi saya sangat sakit.',
      },
      {
        speaker: 'A',
        jp: 'それはつらいですね。冷たいものが___3___か。',
        id: 'Itu menyakitkan ya. Apakah kamu bisa minum minuman dingin?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、全然飲めません。',
        id: 'Tidak, sama sekali tidak bisa minum.',
      },
    ],
    answers: ['病院', '歯', '飲めます'],
    distractors: ['銀行', '手', '歩けます'],
    exp: '1) 「病院 (びょういん)」 berarti rumah sakit atau klinik. 2) 「歯 (は)」 berarti gigi, sesuai dengan keluhan tidak bisa minum yang dingin. 3) 「飲めます (のめます)」 adalah bentuk potensial dari 「飲む」 (bisa minum), sesuai jawaban B 「飲めません」.',
    level: 'easy',
  },
  {
    title: 'Berjalan Kaki ke Stasiun',
    lines: [
      {
        speaker: 'A',
        jp: '毎日どうやって会社へ行きますか。',
        id: 'Setiap hari kamu pergi ke kantor naik apa?',
      },
      {
        speaker: 'B',
        jp: 'うちから駅まで___1___行きます。',
        id: 'Dari rumah sampai stasiun saya pergi dengan berjalan kaki.',
      },
      {
        speaker: 'A',
        jp: '駅まで遠いですか。',
        id: 'Apakah stasiunnya jauh?',
      },
      {
        speaker: 'B',
        jp: '二十分ぐらいかかります。いい___2___になりますよ。',
        id: 'Memakan waktu sekitar dua puluh menit. Jadi olahraga yang bagus, lho.',
      },
      {
        speaker: 'A',
        jp: 'すごいですね。___3___にいいですからね。',
        id: 'Hebat ya. Karena bagus untuk tubuh.',
      },
      {
        speaker: 'B',
        jp: 'ええ、おかげでとても元気です。',
        id: 'Ya, berkat itu saya sangat sehat.',
      },
    ],
    answers: ['歩いて', '運動', '体'],
    distractors: ['泳いで', '勉強', '顔'],
    exp: '1) 「歩いて (あるいて)」 berarti dengan berjalan kaki. 2) 「運動 (うんどう)」 berarti olahraga; 「いい運動になる」 artinya menjadi olahraga yang baik. 3) 「体 (からだ)」 berarti tubuh; 「体にいい」 artinya baik untuk kesehatan tubuh.',
    level: 'easy',
  },
  {
    title: 'Lari Pagi di Taman',
    lines: [
      {
        speaker: 'A',
        jp: '山田さんは何かスポーツをしますか。',
        id: 'Yamada, apakah kamu melakukan olahraga tertentu?',
      },
      {
        speaker: 'B',
        jp: 'はい、毎朝___1___を走ります。',
        id: 'Ya, setiap pagi saya berlari di taman.',
      },
      {
        speaker: 'A',
        jp: 'どのぐらい___2___か。',
        id: 'Kira-kira berapa lama kamu berlari?',
      },
      {
        speaker: 'B',
        jp: '三十分ぐらいです。',
        id: 'Sekitar tiga puluh menit.',
      },
      {
        speaker: 'A',
        jp: 'すごいですね。___3___は痛くなりませんか。',
        id: 'Hebat ya. Apakah kakimu tidak jadi sakit?',
      },
      {
        speaker: 'B',
        jp: '最初は少し痛かったですが、今は大丈夫です。',
        id: 'Awalnya agak sakit, tetapi sekarang sudah tidak apa-apa.',
      },
    ],
    answers: ['公園', '走ります', '足'],
    distractors: ['台所', '泳ぎます', '耳'],
    exp: '1) 「公園 (こうえん)」 berarti taman, tempat yang wajar untuk berlari pagi. 2) 「走ります (はしります)」 berarti berlari. 3) 「足 (あし)」 berarti kaki, bagian tubuh yang paling terasa saat berlari.',
    level: 'easy',
  },
  {
    title: 'Berenang di Kolam Renang',
    lines: [
      {
        speaker: 'A',
        jp: '日曜日に何をしましたか。',
        id: 'Hari Minggu kemarin kamu melakukan apa?',
      },
      {
        speaker: 'B',
        jp: '友達と___1___へ行きました。',
        id: 'Saya pergi ke kolam renang bersama teman.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。たくさん___2___か。',
        id: 'Bagus ya. Apakah kamu banyak berenang?',
      },
      {
        speaker: 'B',
        jp: 'はい、一時間ぐらい泳ぎました。',
        id: 'Ya, saya berenang sekitar satu jam.',
      },
      {
        speaker: 'A',
        jp: '佐藤さんは泳ぐのが___3___ですね。',
        id: 'Sato, kamu pandai berenang ya.',
      },
      {
        speaker: 'B',
        jp: 'いいえ、まだまだです。でも楽しいです。',
        id: 'Tidak, belum seberapa. Tetapi menyenangkan.',
      },
    ],
    answers: ['プール', '泳ぎました', '上手'],
    distractors: ['病院', '歩きました', '下手'],
    exp: '1) 「プール」 berarti kolam renang. 2) 「泳ぎました (およぎました)」 adalah bentuk lampau dari 「泳ぎます」 (berenang). 3) 「上手 (じょうず)」 berarti pandai/mahir, cocok untuk pujian yang dibalas B dengan merendah 「いいえ、まだまだです」.',
    level: 'easy',
  },
  {
    title: 'Demam di Rumah',
    lines: [
      {
        speaker: 'A',
        jp: '顔が赤いですね。大丈夫ですか。',
        id: 'Wajahmu merah ya. Apakah kamu baik-baik saja?',
      },
      {
        speaker: 'B',
        jp: 'ちょっと___1___があるみたいです。',
        id: 'Sepertinya saya agak demam.',
      },
      {
        speaker: 'A',
        jp: '今、何度___2___か。',
        id: 'Sekarang berapa derajat?',
      },
      {
        speaker: 'B',
        jp: '三十八度です。とても寒いです。',
        id: 'Tiga puluh delapan derajat. Rasanya dingin sekali.',
      },
      {
        speaker: 'A',
        jp: '今日は何もしないで、ゆっくり___3___ください。',
        id: 'Hari ini jangan melakukan apa-apa, tolong tidurlah dengan tenang.',
      },
      {
        speaker: 'B',
        jp: 'はい、ありがとうございます。',
        id: 'Ya, terima kasih.',
      },
    ],
    answers: ['熱', 'あります', '寝て'],
    distractors: ['薬', 'います', '立って'],
    exp: '1) 「熱 (ねつ)」 berarti demam; 「熱がある」 artinya demam. 2) Untuk menyatakan suhu/demam digunakan 「あります」, bukan 「います」. 3) 「寝てください (ねてください)」 berarti tolong tidurlah.',
    level: 'easy',
  },
  {
    title: 'Berendam Air Hangat di Malam Hari',
    lines: [
      {
        speaker: 'A',
        jp: '今日は本当に寒かったですね。',
        id: 'Hari ini benar-benar dingin ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、手も足も冷たいです。',
        id: 'Ya, tangan dan kaki saya dingin semua.',
      },
      {
        speaker: 'A',
        jp: '今夜はゆっくり___1___に入りたいですね。',
        id: 'Malam ini rasanya ingin berendam dengan santai di bak mandi ya.',
      },
      {
        speaker: 'B',
        jp: 'いいですね。私はいつも夜九時ごろ___2___。',
        id: 'Bagus ya. Saya biasanya berendam sekitar pukul sembilan malam.',
      },
      {
        speaker: 'A',
        jp: '___3___お湯に入ると、よく眠れますよ。',
        id: 'Kalau berendam di air hangat, bisa tidur nyenyak lho.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。早くうちへ帰りましょう。',
        id: 'Benar ya. Ayo cepat pulang ke rumah.',
      },
    ],
    answers: ['お風呂', '入ります', '暖かい'],
    distractors: ['シャワー', '浴びます', '冷たい'],
    exp: '1) 「お風呂 (おふろ)」 berpasangan dengan 「に入る」 (berendam di bak mandi). 2) 「入ります (はいります)」 adalah bentuk sopan dari 「入る」. 3) 「暖かい (あたたかい)」 berarti hangat, sesuai dengan 「お湯」 (air hangat/panas).',
    level: 'easy',
  },
  {
    title: 'Mata Lelah Karena Membaca',
    lines: [
      {
        speaker: 'A',
        jp: 'ずっとパソコンを見ていますね。',
        id: 'Kamu terus-terusan melihat komputer ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、今日中にレポートを書かなければなりません。',
        id: 'Ya, saya harus menulis laporan hari ini juga.',
      },
      {
        speaker: 'A',
        jp: '___1___は痛くないですか。',
        id: 'Apakah matamu tidak sakit?',
      },
      {
        speaker: 'B',
        jp: '実は、少し___2___んです。',
        id: 'Sebenarnya, agak sakit.',
      },
      {
        speaker: 'A',
        jp: '十分ぐらい___3___。お茶を飲みませんか。',
        id: 'Ayo istirahat sekitar sepuluh menit. Mau minum teh?',
      },
      {
        speaker: 'B',
        jp: 'いいですね。そうします。',
        id: 'Bagus juga. Saya mau.',
      },
    ],
    answers: ['目', '痛い', '休みましょう'],
    distractors: ['耳', '寒い', '走りましょう'],
    exp: '1) 「目 (め)」 berarti mata, yang lelah karena melihat layar komputer terus-menerus. 2) 「痛い (いたい)」 berarti sakit/perih. 3) 「休みましょう (やすみましょう)」 berarti ayo beristirahat.',
    level: 'easy',
  },
  {
    title: 'Minum Obat Setelah Makan',
    lines: [
      {
        speaker: 'A',
        jp: 'その___1___はいつ飲みますか。',
        id: 'Obat itu diminum kapan?',
      },
      {
        speaker: 'B',
        jp: '朝と昼と夜、ご飯のあとで飲みます。',
        id: 'Diminum pagi, siang, dan malam setelah makan.',
      },
      {
        speaker: 'A',
        jp: '今、昼ごはんを食べましたね。すぐ___2___か。',
        id: 'Sekarang kamu baru makan siang ya. Apakah langsung diminum?',
      },
      {
        speaker: 'B',
        jp: 'はい。すみません、___3___を一杯ください。',
        id: 'Ya. Permisi, tolong beri saya segelas air.',
      },
      {
        speaker: 'A',
        jp: 'はい、どうぞ。早くよくなるといいですね。',
        id: 'Ini, silakan. Semoga cepat sembuh ya.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。',
        id: 'Terima kasih.',
      },
    ],
    answers: ['薬', '飲みます', '水'],
    distractors: ['熱', '洗います', 'ご飯'],
    exp: '1) 「薬 (くすり)」 berarti obat, sesuai konteks jadwal minum obat setelah makan. 2) 「飲みます (のみます)」 berarti minum. 3) 「水 (みず)」 berarti air, yang diminta dengan satuan 「一杯 (いっぱい)」 (segelas) untuk minum obat.',
    level: 'easy',
  },

  // =========================================================================
  // MEDIUM (10 dialogs)
  // =========================================================================
  {
    title: 'Tidak Masuk Kerja Karena Flu',
    lines: [
      {
        speaker: 'A',
        jp: 'きのう会社を___1___ね。どうしましたか。',
        id: 'Kemarin kamu tidak masuk kantor ya. Ada apa?',
      },
      {
        speaker: 'B',
        jp: 'すみません。___2___をひいて、熱が出たんです。',
        id: 'Maaf. Saya terkena flu dan demam.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。病院へ行きましたか。',
        id: 'Begitu ya. Apakah kamu pergi ke rumah sakit?',
      },
      {
        speaker: 'B',
        jp: 'はい、お医者さんに薬をもらいました。',
        id: 'Ya, saya diberi obat oleh dokter.',
      },
      {
        speaker: 'A',
        jp: '今日はもう大丈夫ですか。___3___帰って休んでくださいね。',
        id: 'Hari ini sudah tidak apa-apa? Tolong pulang cepat dan beristirahat ya.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。気をつけます。',
        id: 'Terima kasih. Saya akan berhati-hati.',
      },
    ],
    answers: ['休みました', '風邪', '早く'],
    distractors: ['働きました', 'おなか', '遅く'],
    exp: '1) 「会社を休みました」 berarti tidak masuk kerja (libur/izin dari kantor). 2) 「風邪 (かぜ)」 berpasangan dengan 「をひく」 yang artinya terkena flu/masuk angin. 3) 「早く (はやく)」 berarti cepat; 「早く帰って」 artinya pulang cepat.',
    level: 'medium',
  },
  {
    title: 'Kaki Pegal Setelah Lari Jauh',
    lines: [
      {
        speaker: 'A',
        jp: 'あれ、歩き方が変ですよ。どうしましたか。',
        id: 'Lho, cara jalanmu aneh lho. Kenapa?',
      },
      {
        speaker: 'B',
        jp: 'きのう公園で十キロも___1___。',
        id: 'Kemarin saya berlari sampai sepuluh kilometer di taman.',
      },
      {
        speaker: 'A',
        jp: '十キロですか！すごいですね。',
        id: 'Sepuluh kilometer?! Hebat sekali ya.',
      },
      {
        speaker: 'B',
        jp: 'でも、今朝から___2___がとても痛いんです。',
        id: 'Tetapi, sejak pagi ini kaki saya sangat sakit.',
      },
      {
        speaker: 'A',
        jp: '今日は運動しないで、ゆっくり___3___くださいね。',
        id: 'Hari ini jangan berolahraga, tolong istirahatlah dengan tenang ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、そうします。',
        id: 'Baik, saya akan melakukannya.',
      },
    ],
    answers: ['走りました', '足', '休んで'],
    distractors: ['泳ぎました', '手', '走って'],
    exp: '1) 「走りました (はしりました)」 berarti sudah berlari (10 km di taman). 2) 「足 (あし)」 berarti kaki, yang terasa sakit setelah lari jauh. 3) 「休んでください」 berarti tolong beristirahatlah.',
    level: 'medium',
  },
  {
    title: 'Periksa ke Dokter di Klinik',
    lines: [
      {
        speaker: 'A',
        jp: '今日はどうしましたか。',
        id: 'Hari ini keluhannya apa?',
      },
      {
        speaker: 'B',
        jp: 'きのうの夜からのどが痛くて、___1___も少しあります。',
        id: 'Sejak tadi malam tenggorokan saya sakit, dan ada sedikit demam juga.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。ちょっと___2___を大きく開けてください。',
        id: 'Begitu ya. Tolong buka mulut Anda lebar-lebar sebentar.',
      },
      {
        speaker: 'B',
        jp: 'はい、あー。',
        id: 'Baik, aaa.',
      },
      {
        speaker: 'A',
        jp: '少し赤いですね。薬を出しますから、ご飯のあとで___3___ください。',
        id: 'Agak merah ya. Saya beri obat, jadi tolong minum setelah makan.',
      },
      {
        speaker: 'B',
        jp: 'わかりました。ありがとうございました。',
        id: 'Saya mengerti. Terima kasih banyak.',
      },
    ],
    answers: ['熱', '口', '飲んで'],
    distractors: ['水', '目', '食べて'],
    exp: '1) 「熱 (ねつ)」 berarti demam; 「熱が少しあります」 berarti ada sedikit demam. 2) 「口 (くち)」 berarti mulut; dokter meminta pasien membuka mulut 「口を大きく開けてください」 untuk memeriksa tenggorokan. 3) 「飲んでください」 adalah ungkapan untuk minum obat.',
    level: 'medium',
  },
  {
    title: 'Hidung Tersumbat Saat Udara Dingin',
    lines: [
      {
        speaker: 'A',
        jp: '鈴木さん、さっきからくしゃみが多いですね。',
        id: 'Suzuki, dari tadi kamu sering bersin ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、今朝は___1___から、風邪をひいたかもしれません。',
        id: 'Ya, karena pagi ini dingin, mungkin saya terkena flu.',
      },
      {
        speaker: 'A',
        jp: '___2___も赤くなっていますよ。大丈夫ですか。',
        id: 'Hidungmu juga jadi merah lho. Apakah tidak apa-apa?',
      },
      {
        speaker: 'B',
        jp: 'ティッシュをたくさん使いましたから。',
        id: 'Karena saya memakai banyak tisu.',
      },
      {
        speaker: 'A',
        jp: '___3___お茶を飲むといいですよ。今いれますね。',
        id: 'Minum teh hangat itu bagus lho. Sekarang saya buatkan ya.',
      },
      {
        speaker: 'B',
        jp: 'すみません、ありがとうございます。',
        id: 'Maaf merepotkan, terima kasih.',
      },
    ],
    answers: ['寒かった', '鼻', '暖かい'],
    distractors: ['暑かった', '耳', '冷たい'],
    exp: '1) 「寒かった (さむかった)」 berarti dingin (lampau), penyebab flu di pagi hari. 2) 「鼻 (はな)」 berarti hidung, yang menjadi merah karena sering bersin dan memakai tisu. 3) 「暖かい (あたたかい)」 berarti hangat, cocok untuk teh saat sedang flu.',
    level: 'medium',
  },
  {
    title: 'Telinga Kemasukan Air di Kolam Renang',
    lines: [
      {
        speaker: 'A',
        jp: 'どうしたんですか。さっきから頭を振っていますね。',
        id: 'Kenapa? Dari tadi kamu menggeleng-gelengkan kepala ya.',
      },
      {
        speaker: 'B',
        jp: 'さっきプールで___1___とき、水が入ったんです。',
        id: 'Tadi waktu berenang di kolam renang, airnya masuk.',
      },
      {
        speaker: 'A',
        jp: 'えっ、___2___に水が入りましたか。',
        id: 'Eh, telingamu kemasukan air?',
      },
      {
        speaker: 'B',
        jp: 'はい、左の耳がよく聞こえません。',
        id: 'Ya, telinga kiri saya kurang bisa mendengar dengan jelas.',
      },
      {
        speaker: 'A',
        jp: '痛くなったら、すぐ___3___へ行ったほうがいいですよ。',
        id: 'Kalau mulai sakit, sebaiknya segera pergi ke rumah sakit ya.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。もう少し待って、だめなら行きます。',
        id: 'Benar juga. Saya tunggu sebentar lagi, kalau masih belum keluar saya akan pergi.',
      },
    ],
    answers: ['泳いだ', '耳', '病院'],
    distractors: ['走った', '口', '学校'],
    exp: '1) 「泳いだとき (およいだとき)」 berarti saat berenang. 2) 「耳 (みみ)」 berarti telinga, sesuai dengan pernyataan B 「左の耳がよく聞こえません」. 3) 「病院 (びょういん)」 berarti rumah sakit/klinik.',
    level: 'medium',
  },
  {
    title: 'Wajah Pucat di Ruang Kelas',
    lines: [
      {
        speaker: 'A',
        jp: 'リーさん、___1___の色がよくないですよ。',
        id: 'Lee, warna wajahmu terlihat tidak baik (pucat) lho.',
      },
      {
        speaker: 'B',
        jp: 'そうですか。実は、朝から少し___2___が痛いんです。',
        id: 'Benarkah? Sebenarnya, sejak pagi perut saya agak sakit.',
      },
      {
        speaker: 'A',
        jp: '朝ごはんを食べましたか。',
        id: 'Apakah kamu sudah sarapan?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、時間がなくて食べませんでした。',
        id: 'Tidak, karena tidak punya waktu saya tidak makan.',
      },
      {
        speaker: 'A',
        jp: '先生に話して、早くうちへ___3___ください。',
        id: 'Tolong bilang ke guru, lalu pulanglah cepat ke rumah.',
      },
      {
        speaker: 'B',
        jp: 'はい、ありがとうございます。そうします。',
        id: 'Baik, terima kasih. Saya akan melakukannya.',
      },
    ],
    answers: ['顔', 'おなか', '帰って'],
    distractors: ['手', 'みみ', '歩いて'],
    exp: '1) 「顔の色がよくない (かおのいろがよくない)」 berarti wajah terlihat pucat/tidak sehat. 2) 「おなか」 berarti perut, cocok dengan konteks belum sarapan pagi. 3) 「帰ってください (かえってください)」 berarti tolong pulanglah.',
    level: 'medium',
  },
  {
    title: 'Rutin Berolahraga di Akhir Pekan',
    lines: [
      {
        speaker: 'A',
        jp: '木村さんはいつも___1___ですね。何かしていますか。',
        id: 'Kimura, kamu selalu sehat dan bugar ya. Apakah kamu melakukan sesuatu?',
      },
      {
        speaker: 'B',
        jp: '毎週末、いろいろな___2___をしていますよ。',
        id: 'Setiap akhir pekan saya melakukan berbagai olahraga, lho.',
      },
      {
        speaker: 'A',
        jp: 'たとえば、どんなことをしますか。',
        id: 'Misalnya, kamu melakukan apa saja?',
      },
      {
        speaker: 'B',
        jp: '公園を___3___、プールで泳いだりします。',
        id: 'Saya berlari di taman, berenang di kolam renang, dan sebagainya.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。私も来週から始めたいです。',
        id: 'Bagus ya. Saya juga ingin mulai dari minggu depan.',
      },
      {
        speaker: 'B',
        jp: 'ぜひいっしょにやりましょう！',
        id: 'Ayo kita lakukan bersama-sama!',
      },
    ],
    answers: ['元気', '運動', '走ったり'],
    distractors: ['病気', '仕事', '寝たり'],
    exp: '1) 「元気 (げんき)」 berarti sehat/bugar. 2) 「運動 (うんどう)」 berarti olahraga. 3) Pola 「〜たり〜たりします」 untuk menyebutkan beberapa kegiatan; 「走ったり (はしったり)」 berpasangan alami dengan 「公園を」 dan 「泳いだり」.',
    level: 'medium',
  },
  {
    title: 'Lupa Minum Obat Pagi',
    lines: [
      {
        speaker: 'A',
        jp: 'あれ、まだせきが出ていますね。',
        id: 'Lho, kamu masih batuk ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ。実は、___1___薬を飲むのを忘れました。',
        id: 'Ya. Sebenarnya, tadi pagi saya lupa minum obat.',
      },
      {
        speaker: 'A',
        jp: 'それはいけませんね。今、薬を持っていますか。',
        id: 'Wah, tidak boleh begitu ya. Sekarang apakah kamu membawa obatnya?',
      },
      {
        speaker: 'B',
        jp: 'あっ、うちに___2___。',
        id: 'Ah, tertinggal (saya lupa bawa) di rumah.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、うちへ帰ったらすぐ___3___くださいね。',
        id: 'Kalau begitu, begitu pulang ke rumah tolong segera minum ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、今度は忘れません。',
        id: 'Baik, kali ini saya tidak akan lupa.',
      },
    ],
    answers: ['今朝', '忘れました', '飲んで'],
    distractors: ['来週', '覚えました', '洗って'],
    exp: '1) 「今朝 (けさ)」 berarti tadi pagi, sesuai dengan bentuk lampau 「忘れました」. 2) 「忘れました (わすれました)」 juga dipakai untuk menyatakan barang tertinggal di suatu tempat (「うちに忘れました」). 3) 「飲んでください」 berarti tolong minum (obat).',
    level: 'medium',
  },
  {
    title: 'Sakit Gigi Karena Makanan Manis',
    lines: [
      {
        speaker: 'A',
        jp: 'このケーキ、おいしいですよ。食べませんか。',
        id: 'Kue ini enak lho. Mau makan?',
      },
      {
        speaker: 'B',
        jp: 'すみません。今、___1___ものは食べられないんです。',
        id: 'Maaf. Sekarang saya tidak bisa makan makanan yang manis.',
      },
      {
        speaker: 'A',
        jp: 'えっ、どうしてですか。',
        id: 'Eh, kenapa?',
      },
      {
        speaker: 'B',
        jp: 'お菓子を食べすぎて、___2___が悪くなりました。',
        id: 'Karena terlalu banyak makan camilan, gigi saya jadi bermasalah.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。食べたあと、よく歯を___3___くださいね。',
        id: 'Begitu ya. Setelah makan, tolong gosok gigi dengan baik ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、今は毎日三回磨いています。',
        id: 'Ya, sekarang setiap hari saya menggosok gigi tiga kali.',
      },
    ],
    answers: ['甘い', '歯', '磨いて'],
    distractors: ['辛い', '目', '洗って'],
    exp: '1) 「甘い (あまい)」 berarti manis, merujuk pada kue (ケーキ). 2) 「歯 (は)」 berarti gigi; 「歯が悪くなる」 artinya gigi menjadi rusak/bermasalah. 3) 「磨いてください (みがいてください)」 berarti tolong gosoklah (gigi).',
    level: 'medium',
  },
  {
    title: 'Menanyakan Kabar Teman yang Baru Sembuh',
    lines: [
      {
        speaker: 'A',
        jp: '先週ずっと学校を休んでいましたね。もう___1___ですか。',
        id: 'Minggu lalu kamu terus-terusan tidak masuk sekolah ya. Apakah sekarang sudah baik-baik saja?',
      },
      {
        speaker: 'B',
        jp: 'はい、おかげさまで。たくさん___2___から、元気になりました。',
        id: 'Ya, terima kasih. Karena saya banyak tidur, saya sudah sehat kembali.',
      },
      {
        speaker: 'A',
        jp: 'よかったですね。とても心配しましたよ。',
        id: 'Syukurlah ya. Saya sangat khawatir lho.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。まだ少し___3___が痛いですが、大丈夫です。',
        id: 'Terima kasih. Kepala saya masih agak sakit sedikit, tetapi tidak apa-apa.',
      },
      {
        speaker: 'A',
        jp: '無理をしないで、ゆっくり休んでくださいね。',
        id: 'Jangan memaksakan diri, tolong istirahatlah dengan tenang ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、気をつけます。',
        id: 'Baik, saya akan berhati-hati.',
      },
    ],
    answers: ['大丈夫', '寝ました', '頭'],
    distractors: ['大変', '走りました', '靴'],
    exp: '1) 「大丈夫 (だいじょうぶ)」 berarti baik-baik saja/sudah pulih. 2) 「寝ました (ねました)」 berarti sudah tidur (banyak tidur/istirahat hingga sembuh). 3) 「頭 (あたま)」 berarti kepala; 「頭が痛い」 artinya sakit kepala.',
    level: 'medium',
  },
];
