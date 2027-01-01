import type { QuizListeningRaw } from '@/data/listening/types';

export const N5_LISTENING_UNIT_4_B: QuizListeningRaw[] = [
  {
    title: 'Sarapan Sebelum Berangkat Kerja',
    situation:
      'Di ruang makan pada pagi hari, suami (A) dan istri (B) membicarakan menu sarapan sebelum berangkat kerja.',
    lines: [
      {
        speaker: 'A',
        jp: 'おはよう。今日は時間がないから、ご飯と魚じゃなくて、パンと卵だけ食べるよ。',
        id: 'Selamat pagi. Hari ini tidak ada waktu, jadi bukan nasi dan ikan, aku makan roti dan telur saja ya.',
      },
      {
        speaker: 'B',
        jp: 'ごめんね、卵は昨日の晩ご飯で全部使っちゃったの。',
        id: 'Maaf ya, telurnya sudah dipakai semua untuk makan malam kemarin.',
      },
      {
        speaker: 'A',
        jp: 'えっ、そうなんだ。じゃあ、他にすぐ食べられるものはある？',
        id: 'Eh, begitu ya. Kalau begitu, ada makanan lain yang bisa langsung dimakan?',
      },
      {
        speaker: 'B',
        jp: 'パンとりんごならあるよ。りんごを切ろうか。',
        id: 'Kalau roti dan apel ada. Mau kupotongkan apel?',
      },
      {
        speaker: 'A',
        jp: 'うん、ありがとう。それにするよ。',
        id: 'Iya, terima kasih. Aku makan itu saja.',
      },
    ],
    questionJp: '男の人は朝ご飯に何を食べますか。',
    questionId: 'Pria itu akan makan apa untuk sarapan?',
    options: ['ご飯と魚', 'パンとりんご', 'パンと卵', '卵とりんご'],
    optionsId: ['Nasi dan ikan', 'Roti dan apel', 'Roti dan telur', 'Telur dan apel'],
    answerIdx: 1,
    exp: 'Pria itu awalnya ingin makan roti dan telur, tetapi telur sudah habis. Akhirnya ia memilih roti dan apel yang ditawarkan istrinya.',
    level: 'medium',
  },
  {
    title: 'Memilih Tempat Makan Siang',
    situation:
      'Dua rekan kerja, pria (A) dan wanita (B), sedang menentukan tempat makan siang di dekat kantor.',
    lines: [
      {
        speaker: 'A',
        jp: 'もう十二時ですね。駅の近くのカレー屋へ行きませんか。',
        id: 'Sudah jam 12 nih. Mau pergi ke restoran kari di dekat stasiun?',
      },
      {
        speaker: 'B',
        jp: 'すみません、今日は少しお腹が痛いので、辛いものはちょっと…。',
        id: 'Maaf, hari ini perut saya agak sakit, jadi makanan pedas agak kurang cocok...',
      },
      {
        speaker: 'A',
        jp: 'そうですか。じゃあ、銀行の隣のうどん屋はどうですか。辛くないですよ。',
        id: 'Begitu ya. Kalau begitu, bagaimana dengan restoran udon di sebelah bank? Tidak pedas lho.',
      },
      {
        speaker: 'B',
        jp: 'いいですね。温かいものが食べたいです。そこへ行きましょう。',
        id: 'Bagus tuh. Saya ingin makan sesuatu yang hangat. Ayo kita pergi ke sana.',
      },
    ],
    questionJp: '二人はどこで昼ご飯を食べますか。',
    questionId: 'Di mana mereka berdua akan makan siang?',
    options: [
      '駅の近くのカレー屋',
      '会社の食堂',
      '銀行の隣のうどん屋',
      '公園の前のパン屋',
    ],
    optionsId: [
      'Restoran kari dekat stasiun',
      'Kantin perusahaan',
      'Restoran udon di sebelah bank',
      'Toko roti di depan taman',
    ],
    answerIdx: 2,
    exp: 'Wanita itu tidak bisa makan makanan pedas karena sedang sakit perut, sehingga mereka sepakat makan di restoran udon di sebelah bank.',
    level: 'medium',
  },
  {
    title: 'Mengubah Pesanan Minuman',
    situation:
      'Di sebuah kafe, pelayan (A) melayani seorang pelanggan wanita (B) yang memesan minuman.',
    lines: [
      {
        speaker: 'A',
        jp: 'いらっしゃいませ。ご注文はお決まりですか。',
        id: 'Selamat datang. Apakah sudah memutuskan pesanannya?',
      },
      {
        speaker: 'B',
        jp: 'はい、熱いコーヒーを一つお願いします。',
        id: 'Ya, tolong satu kopi panas.',
      },
      {
        speaker: 'A',
        jp: 'かしこまりました。熱いコーヒーですね。',
        id: 'Baik. Kopi panas ya.',
      },
      {
        speaker: 'B',
        jp: 'あ、すみません。たくさん歩いて暑いですから、やっぱり冷たい紅茶にしてください。',
        id: 'Ah, maaf. Karena habis banyak berjalan dan terasa panas, tolong ganti jadi teh dingin saja.',
      },
      {
        speaker: 'A',
        jp: 'はい、冷たい紅茶ですね。すぐお持ちします。',
        id: 'Baik, teh dingin ya. Akan segera saya bawakan.',
      },
    ],
    questionJp: 'お客さんは何を飲みますか。',
    questionId: 'Apa yang akan diminum oleh pelanggan?',
    options: ['冷たい紅茶', '熱いコーヒー', '冷たいコーヒー', '熱い紅茶'],
    optionsId: ['Teh dingin', 'Kopi panas', 'Kopi dingin', 'Teh panas'],
    answerIdx: 0,
    exp: 'Awalnya pelanggan memesan kopi panas, tetapi kemudian mengubah pesanannya menjadi teh dingin (冷たい紅茶) karena merasa kepanasan.',
    level: 'medium',
  },
  {
    title: 'Berbelanja Bahan untuk Makan Malam',
    situation:
      'Di rumah, seorang pria (A) hendak pergi ke supermarket dan bertanya kepada istrinya (B) tentang bahan untuk memasak kari.',
    lines: [
      {
        speaker: 'A',
        jp: '今からスーパーへ行くけど、カレーの材料は何が足りない？',
        id: 'Aku mau ke supermarket sekarang, bahan kari apa yang kurang?',
      },
      {
        speaker: 'B',
        jp: 'にんじんとじゃがいもは冷蔵庫にあるよ。鶏肉と玉ねぎがなかったの。',
        id: 'Wortel dan kentang ada di kulkas. Tadi daging ayam dan bawang bombai tidak ada.',
      },
      {
        speaker: 'A',
        jp: '分かった。じゃあ、鶏肉と玉ねぎを買ってくるね。',
        id: 'Mengerti. Kalau begitu, aku beli daging ayam dan bawang bombai ya.',
      },
      {
        speaker: 'B',
        jp: 'あ、玉ねぎはさっき隣のスーパーで買ってきたから、もう大丈夫。',
        id: 'Oh, bawang bombai tadi sudah kubeli di supermarket sebelah, jadi sudah aman.',
      },
      {
        speaker: 'A',
        jp: 'そっか。じゃあ、それだけ買えばいいね。',
        id: 'Oh begitu. Kalau begitu, aku cukup beli itu saja ya.',
      },
    ],
    questionJp: '男の人はスーパーで何を買いますか。',
    questionId: 'Apa yang akan dibeli pria itu di supermarket?',
    options: ['にんじんとじゃがいも', '玉ねぎと牛肉', '玉ねぎと鶏肉', '鶏肉だけ'],
    optionsId: [
      'Wortel dan kentang',
      'Bawang bombai dan daging sapi',
      'Bawang bombai dan daging ayam',
      'Daging ayam saja',
    ],
    answerIdx: 3,
    exp: 'Wortel dan kentang sudah ada di kulkas, sedangkan bawang bombai baru saja dibeli oleh istrinya. Jadi pria itu hanya perlu membeli daging ayam (鶏肉だけ).',
    level: 'medium',
  },
  {
    title: 'Meminta Alat Makan Tambahan',
    situation:
      'Di restoran, pelanggan pria (A) memanggil pelayan (B) karena alat makan yang dibutuhkan belum ada di meja.',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません。カレーを頼んだんですが、テーブルにはししかありません。',
        id: 'Permisi. Saya memesan kari, tetapi di meja hanya ada sumpit.',
      },
      {
        speaker: 'B',
        jp: '申し訳ございません。スプーンとフォークをお持ちしましょうか。',
        id: 'Mohon maaf. Apakah saya bawakan sendok dan garpu?',
      },
      {
        speaker: 'A',
        jp: 'サラダははしで食べますから、スプーンだけで大丈夫です。',
        id: 'Saladnya saya makan pakai sumpit, jadi sendok saja sudah cukup.',
      },
      {
        speaker: 'B',
        jp: 'かしこまりました。すぐにお持ちします。',
        id: 'Baik. Akan segera saya bawakan.',
      },
    ],
    questionJp: '店員は何を持ってきますか。',
    questionId: 'Apa yang akan dibawakan oleh pelayan?',
    options: ['はしだけ', 'スプーンだけ', 'フォークだけ', 'スプーンとフォーク'],
    optionsId: ['Sumpit saja', 'Sendok saja', 'Garpu saja', 'Sendok dan garpu'],
    answerIdx: 1,
    exp: 'Pelayan menawarkan sendok dan garpu, tetapi pelanggan mengatakan sendok saja sudah cukup (スプーンだけで大丈夫です).',
    level: 'medium',
  },
  {
    title: 'Membandingkan Rasa Kue di Toko',
    situation:
      'Di toko kue, seorang wanita (A) berkonsultasi dengan penjaga toko (B) untuk memilih kue ulang tahun ibunya.',
    lines: [
      {
        speaker: 'A',
        jp: '母の誕生日にケーキを買いたいんですが、どれが人気ですか。',
        id: 'Saya ingin membeli kue untuk ulang tahun ibu, yang mana yang populer?',
      },
      {
        speaker: 'B',
        jp: 'こちらのチョコレートケーキといちごのケーキがよく売れますよ。',
        id: 'Kue cokelat ini dan kue stroberi ini sangat laris lho.',
      },
      {
        speaker: 'A',
        jp: '母はあまり甘いものが好きじゃないんです。どちらが甘くないですか。',
        id: 'Ibu saya tidak terlalu suka makanan manis. Mana yang tidak terlalu manis?',
      },
      {
        speaker: 'B',
        jp: 'チョコレートケーキはかなり甘いですが、いちごのケーキはさっぱりしていて食べやすいですよ。',
        id: 'Kue cokelat cukup manis, sedangkan kue stroberi rasanya segar dan mudah dimakan.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、そっちを一つください。',
        id: 'Kalau begitu, saya minta yang itu satu.',
      },
    ],
    questionJp: '女の人はどのケーキを買いますか。',
    questionId: 'Kue mana yang akan dibeli oleh wanita itu?',
    options: [
      'チョコレートケーキ',
      'チーズケーキ',
      'いちごのケーキ',
      'バナナケーキ',
    ],
    optionsId: ['Kue cokelat', 'Kue keju', 'Kue stroberi', 'Kue pisang'],
    answerIdx: 2,
    exp: 'Karena ibunya tidak terlalu suka makanan manis dan kue stroberi rasanya lebih segar serta tidak semanis kue cokelat, wanita itu memilih kue stroberi.',
    level: 'medium',
  },
  {
    title: 'Minuman untuk Tamu di Rumah',
    situation:
      'Seorang wanita (A) menjamu temannya yang seorang pria (B) di rumah pada sore hari.',
    lines: [
      {
        speaker: 'A',
        jp: '何か飲み物を入れますね。コーヒーと紅茶、どちらがいいですか。',
        id: 'Saya buatkan minuman ya. Kopi atau teh hitam, mana yang lebih Anda suka?',
      },
      {
        speaker: 'B',
        jp: 'うーん、夕方コーヒーを飲むと夜寝られなくなるんです。',
        id: 'Hmm, kalau minum kopi sore-sore, malamnya saya jadi tidak bisa tidur.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、温かい紅茶にしましょうか。',
        id: 'Kalau begitu, bagaimana kalau teh hitam hangat?',
      },
      {
        speaker: 'B',
        jp: 'すみません、今すごく喉が渇いているので、冷たいものがいいんですが…。',
        id: 'Maaf, sekarang saya sangat haus, jadi ingin yang dingin...',
      },
      {
        speaker: 'A',
        jp: '分かりました。冷蔵庫に冷たいお茶とオレンジジュースがありますよ。',
        id: 'Baik. Di kulkas ada teh dingin dan jus jeruk lho.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。じゃあ、お茶をお願いします。',
        id: 'Terima kasih. Kalau begitu, tolong tehnya saja.',
      },
    ],
    questionJp: '男の人は何を飲みますか。',
    questionId: 'Apa yang akan diminum oleh pria itu?',
    options: ['冷たいお茶', '熱い紅茶', 'コーヒー', 'オレンジジュース'],
    optionsId: ['Teh dingin', 'Teh hitam panas', 'Kopi', 'Jus jeruk'],
    answerIdx: 0,
    exp: 'Pria itu menghindari kopi karena takut tidak bisa tidur dan memilih minuman dingin karena haus. Dari teh dingin dan jus jeruk di kulkas, ia memilih teh dingin.',
    level: 'medium',
  },
  {
    title: 'Menyiapkan Bekal Piknik',
    situation:
      'Pria (A) dan wanita (B) sedang memeriksa makanan dan minuman yang mereka bawa untuk piknik di taman.',
    lines: [
      {
        speaker: 'A',
        jp: '僕は家でおにぎりを作ってきたよ。水も二本持ってきた。',
        id: 'Aku sudah buat nasi kepal di rumah. Aku juga bawa dua botol air.',
      },
      {
        speaker: 'B',
        jp: 'ありがとう！私はサンドイッチを作るつもりだったけど、パンが買えなかったの。',
        id: 'Terima kasih! Aku tadinya mau buat sandwich, tapi tidak sempat beli roti.',
      },
      {
        speaker: 'A',
        jp: '大丈夫だよ、おにぎりがたくさんあるから。',
        id: 'Tidak apa-apa kok, nasi kepalnya ada banyak.',
      },
      {
        speaker: 'B',
        jp: 'その代わりに、バナナとお茶を持ってきたよ。後で一緒に食べようね。',
        id: 'Sebagai gantinya, aku membawa pisang dan teh. Nanti kita makan bersama ya.',
      },
    ],
    questionJp: '女の人はピクニックに何を持ってきましたか。',
    questionId: 'Apa yang dibawa oleh wanita itu untuk piknik?',
    options: ['おにぎりと水', 'サンドイッチとお茶', 'パンと牛乳', 'バナナとお茶'],
    optionsId: [
      'Nasi kepal dan air',
      'Sandwich dan teh',
      'Roti dan susu',
      'Pisang dan teh',
    ],
    answerIdx: 3,
    exp: 'Wanita itu tidak jadi membuat sandwich karena tidak bisa membeli roti, lalu sebagai gantinya ia membawa pisang dan teh (バナナとお茶).',
    level: 'medium',
  },
  {
    title: 'Syarat Diskon Set Makan Siang',
    situation:
      'Di sebuah restoran, pelanggan pria (A) bertanya kepada pelayan (B) tentang harga paket makan siang dan minuman.',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、この焼き魚セットは八百円ですね。飲み物も付いていますか。',
        id: 'Permisi, paket ikan bakar ini 800 yen ya. Apakah sudah termasuk minuman?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、別になります。コーヒーか紅茶なら百五十円で付けられますよ。',
        id: 'Tidak, terpisah. Kalau kopi atau teh hitam bisa ditambahkan dengan harga 150 yen.',
      },
      {
        speaker: 'A',
        jp: 'オレンジジュースも百五十円ですか。',
        id: 'Apakah jus jeruk juga 150 yen?',
      },
      {
        speaker: 'B',
        jp: 'オレンジジュースは二百五十円です。',
        id: 'Kalau jus jeruk 250 yen.',
      },
      {
        speaker: 'A',
        jp: '今、財布に千円しかないんです。じゃあ、焼き魚セットとコーヒーにします。',
        id: 'Sekarang di dompet saya hanya ada 1000 yen. Kalau begitu, saya pesan paket ikan bakar dan kopi.',
      },
    ],
    questionJp: 'お客さんは何を注文しますか。',
    questionId: 'Apa yang dipesan oleh pelanggan?',
    options: [
      '焼き魚セットだけ',
      '焼き魚セットとコーヒー',
      '焼き魚セットとオレンジジュース',
      '焼き魚セットと紅茶',
    ],
    optionsId: [
      'Paket ikan bakar saja',
      'Paket ikan bakar dan kopi',
      'Paket ikan bakar dan jus jeruk',
      'Paket ikan bakar dan teh hitam',
    ],
    answerIdx: 1,
    exp: 'Total paket ikan bakar (800 yen) + jus jeruk (250 yen) adalah 1050 yen, melebihi uangnya (1000 yen). Jadi ia memesan paket ikan bakar + kopi (950 yen).',
    level: 'hard',
  },
  {
    title: 'Urutan Memasak Sup Sayur',
    situation:
      'Di dapur, kakak perempuan (A) mengajari adik laki-lakinya (B) cara memasak sup sayur dan telur.',
    lines: [
      {
        speaker: 'B',
        jp: '野菜を切ったよ。今から全部一緒に鍋に入れていい？',
        id: 'Sayurnya sudah kupotong. Boleh kumasukkan semuanya bersamaan ke panci sekarang?',
      },
      {
        speaker: 'A',
        jp: 'だめだよ。にんじんとじゃがいもは硬いから、先に入れて十分ぐらい煮てね。',
        id: 'Jangan. Wortel dan kentang itu keras, jadi masukkan lebih dulu dan rebus sekitar 10 menit ya.',
      },
      {
        speaker: 'B',
        jp: '分かった。肉と卵はいつ入れるの？',
        id: 'Mengerti. Daging dan telur dimasukkan kapan?',
      },
      {
        speaker: 'A',
        jp: '野菜が柔らかくなったら肉を入れて、卵は火を止める少し前に一番最後に入れてね。',
        id: 'Setelah sayurnya empuk masukkan daging, lalu telur masukkan paling terakhir sesaat sebelum mematikan api ya.',
      },
    ],
    questionJp: '最初に鍋に何を入れますか。',
    questionId: 'Apa yang dimasukkan ke panci paling pertama?',
    options: ['卵と肉', '肉とにんじん', 'にんじんとじゃがいも', '卵とじゃがいも'],
    optionsId: [
      'Telur dan daging',
      'Daging dan wortel',
      'Wortel dan kentang',
      'Telur dan kentang',
    ],
    answerIdx: 2,
    exp: 'Kakaknya menjelaskan bahwa wortel dan kentang (にんじんとじゃがいも) harus dimasukkan lebih dulu karena keras, baru kemudian daging, dan terakhir telur.',
    level: 'hard',
  },
  {
    title: 'Membagi Porsi Makanan di Meja',
    situation:
      'Pria (A) dan wanita (B) makan malam di restoran dan berbagi beberapa hidangan yang sudah dipesan.',
    lines: [
      {
        speaker: 'A',
        jp: '料理が全部来ましたね。サラダと魚のフライと焼き肉です。一緒に食べましょう。',
        id: 'Semua makanannya sudah datang ya. Ada salad, ikan goreng, dan daging panggang. Ayo makan bersama.',
      },
      {
        speaker: 'B',
        jp: 'あのう、すみません。私、肉が食べられないんです。',
        id: 'Anu, maaf. Saya tidak bisa makan daging.',
      },
      {
        speaker: 'A',
        jp: 'そうなんですか！知りませんでした。じゃあ、焼き肉は僕が食べますね。',
        id: 'Oh begitu! Saya tidak tahu. Kalau begitu, daging panggangnya biar saya yang makan ya.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。魚のフライも半分どうぞ。',
        id: 'Terima kasih. Silakan ambil setengah ikan gorengnya juga.',
      },
      {
        speaker: 'A',
        jp: 'いえ、量が多くないですから、魚は全部食べてください。僕はサラダと焼き肉で十分ですよ。',
        id: 'Tidak usah, porsinya tidak banyak, jadi silakan habiskan semua ikannya. Saya cukup salad dan daging panggang saja.',
      },
    ],
    questionJp: '女の人はどの料理を食べますか。',
    questionId: 'Hidangan mana saja yang akan dimakan oleh wanita itu?',
    options: [
      'サラダと魚のフライ',
      'サラダと焼き肉',
      '魚のフライと焼き肉',
      'サラダだけ',
    ],
    optionsId: [
      'Salad dan ikan goreng',
      'Salad dan daging panggang',
      'Ikan goreng dan daging panggang',
      'Salad saja',
    ],
    answerIdx: 0,
    exp: 'Wanita itu tidak bisa makan daging, dan pria itu menyuruhnya menghabiskan ikan goreng sambil berbagi salad. Jadi wanita itu makan salad dan ikan goreng.',
    level: 'hard',
  },
  {
    title: 'Perubahan Menu Makan Malam Keluarga',
    situation:
      'Suami (A) dan istri (B) di rumah sedang berdiskusi untuk menentukan menu makan malam keluarga.',
    lines: [
      {
        speaker: 'B',
        jp: '今日は寒いから、晩ご飯は辛いラーメンにしようと思うんだけど。',
        id: 'Hari ini dingin, jadi kupikir makan malamnya ramen pedas saja.',
      },
      {
        speaker: 'A',
        jp: 'うーん、子どもたちは辛いものが食べられないよ。それに、ラーメンは二人分しかないんじゃない？',
        id: 'Hmm, anak-anak kan tidak bisa makan pedas. Lagipula, ramennya bukannya cuma cukup untuk dua porsi?',
      },
      {
        speaker: 'B',
        jp: '本当だ、足りないね。じゃあ、卵のチャーハンにしようか。',
        id: 'Benar juga, kurang ya. Kalau begitu, nasi goreng telur saja?',
      },
      {
        speaker: 'A',
        jp: 'あ、さっきおばあちゃんから新鮮な魚をもらったのを忘れてた！',
        id: 'Oh, aku lupa tadi dapat ikan segar dari nenek!',
      },
      {
        speaker: 'B',
        jp: 'それはいいね！じゃあ、今日は焼き魚とみそ汁にしよう。',
        id: 'Wah bagus tuh! Kalau begitu, hari ini kita masak ikan bakar dan sup miso saja.',
      },
    ],
    questionJp: '今夜の晩ご飯は何にしますか。',
    questionId: 'Apa yang diputuskan menjadi menu makan malam nanti?',
    options: ['辛いラーメン', '卵のチャーハン', '野菜カレー', '焼き魚とみそ汁'],
    optionsId: [
      'Ramen pedas',
      'Nasi goreng telur',
      'Kari sayur',
      'Ikan bakar dan sup miso',
    ],
    answerIdx: 3,
    exp: 'Ramen pedas batal karena anak-anak tidak makan pedas dan bahannya kurang; nasi goreng telur juga diganti setelah teringat ada ikan segar dari nenek, sehingga akhirnya memilih ikan bakar dan sup miso.',
    level: 'hard',
  },
  {
    title: 'Memilih Susu di Minimarket',
    situation:
      'Pria (A) menelepon istrinya (B) dari minimarket untuk menanyakan ukuran susu yang harus dibeli.',
    lines: [
      {
        speaker: 'A',
        jp: '今コンビニにいるよ。牛乳は大きいの一リットルと、小さい五百ミリリットルのどちらがいい？',
        id: 'Aku lagi di minimarket nih. Susunya mau yang besar 1 liter atau yang kecil 500 ml?',
      },
      {
        speaker: 'B',
        jp: '明日プリンを作るのに四百ミリリットル使うの。',
        id: 'Besok buat bikin puding perlu 400 ml.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、小さいの一本で足りるね。',
        id: 'Kalau begitu, satu botol kecil saja cukup ya.',
      },
      {
        speaker: 'B',
        jp: 'でも、明日の朝コーヒーにも少し入れたいし、あなたも飲むでしょ？五百だと足りないよ。',
        id: 'Tapi besok pagi mau kucampur sedikit ke kopi juga, dan kamu juga minum kan? Kalau 500 ml tidak cukup.',
      },
      {
        speaker: 'A',
        jp: '確かにそうだね。じゃあ、大きい方を一本買っていくよ。',
        id: 'Benar juga ya. Kalau begitu, aku beli yang besar satu ya.',
      },
    ],
    questionJp: '男の人はどの牛乳を買いますか。',
    questionId: 'Susu mana yang akan dibeli oleh pria itu?',
    options: [
      '500ミリリットルの牛乳を1本',
      '1リットルの牛乳を1本',
      '500ミリリットルの牛乳を2本',
      '牛乳は買わない',
    ],
    optionsId: [
      '1 botol susu 500 ml',
      '1 botol susu 1 liter',
      '2 botol susu 500 ml',
      'Tidak membeli susu',
    ],
    answerIdx: 1,
    exp: 'Meskipun puding hanya butuh 400 ml, mereka juga butuh susu untuk kopi dan diminum besok pagi, sehingga 500 ml kurang. Pria itu memutuskan membeli 1 botol ukuran 1 liter.',
    level: 'hard',
  },
  {
    title: 'Memesan Roti dan Minuman untuk Rekan',
    situation:
      'Pria (A) dan wanita (B) membeli roti dan minuman di toko roti untuk mereka berdua serta rekan kerja mereka, Tanaka.',
    lines: [
      {
        speaker: 'B',
        jp: '私はチーズパンとコーヒーにします。田中さんは卵パンとりんごジュースがいいって言っていましたよ。',
        id: 'Saya pilih roti keju dan kopi. Pak Tanaka tadi bilang mau roti telur dan jus apel.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、僕も卵パンとミルクティーにしよう。',
        id: 'Kalau begitu, saya juga mau roti telur dan teh susu.',
      },
      {
        speaker: 'B',
        jp: 'あ、見てください。卵パンはあそこに一つしか残っていませんよ。',
        id: 'Oh, lihat deh. Roti telurnya di sana tinggal satu saja.',
      },
      {
        speaker: 'A',
        jp: '本当だ。じゃあ、卵パンは田中さんにあげて、僕はカレーパンにします。飲み物はそのままで。',
        id: 'Benar juga. Kalau begitu, roti telurnya untuk Pak Tanaka saja, saya ganti roti kari. Minumannya tetap sama.',
      },
    ],
    questionJp: '男の人は自分のために何を買いますか。',
    questionId: 'Apa yang dibeli pria itu untuk dirinya sendiri?',
    options: [
      '卵パンとミルクティー',
      'チーズパンとコーヒー',
      'カレーパンとミルクティー',
      '卵パンとりんごジュース',
    ],
    optionsId: [
      'Roti telur dan teh susu',
      'Roti keju dan kopi',
      'Roti kari dan teh susu',
      'Roti telur dan jus apel',
    ],
    answerIdx: 2,
    exp: 'Karena roti telur tinggal satu, pria itu memberikannya kepada Tanaka dan mengganti pilihannya sendiri menjadi roti kari, sementara minumannya tetap teh susu.',
    level: 'hard',
  },
  {
    title: 'Alasan Tidak Jadi Makan di Restoran Baru',
    situation:
      'Di kantor setelah jam makan siang, pria (A) bertanya kepada rekan wanitanya (B) tentang restoran Italia baru.',
    lines: [
      {
        speaker: 'A',
        jp: 'さっき、新しいイタリア料理の店へ行ったんですよね。どうでしたか。',
        id: 'Tadi kamu pergi ke restoran Italia baru itu kan? Bagaimana?',
      },
      {
        speaker: 'B',
        jp: '実は、入らないでコンビニでお弁当を買って帰ってきたんです。',
        id: 'Sebenarnya, saya tidak jadi masuk, lalu beli bento di minimarket dan kembali ke sini.',
      },
      {
        speaker: 'A',
        jp: 'えっ、どうしてですか。休みだったんですか。それとも値段が高かったんですか。',
        id: 'Eh, kenapa? Apakah tutup? Atau harganya mahal?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、安くておいしそうでしたよ。でも、店の前に長い列ができていて、昼休みに間に合わないと思ったんです。',
        id: 'Bukan, murah dan kelihatannya enak kok. Tapi di depan toko ada antrean panjang, jadi saya pikir tidak akan sempat sebelum jam istirahat habis.',
      },
    ],
    questionJp: '女の人はどうして新しいレストランで食べませんでしたか。',
    questionId: 'Mengapa wanita itu tidak jadi makan di restoran baru tersebut?',
    options: [
      '人が多くて時間がなかったから',
      '値段がとても高かったから',
      '料理がおいしくなかったから',
      '店が休みだったから',
    ],
    optionsId: [
      'Karena ramai orang dan tidak cukup waktu',
      'Karena harganya sangat mahal',
      'Karena makanannya tidak enak',
      'Karena tokonya tutup',
    ],
    answerIdx: 0,
    exp: 'Restoran itu buka, murah, dan terlihat enak, tetapi antreannya panjang sehingga tidak sempat dalam waktu istirahat siang.',
    level: 'hard',
  },
  {
    title: 'Menyesuaikan Tingkat Kepedasan',
    situation:
      'Pria (A) dan wanita (B) sedang memilih tingkat kepedasan kari di sebuah restoran.',
    lines: [
      {
        speaker: 'A',
        jp: 'ここのカレーは甘口、中辛、辛口があるんだね。僕は辛いのが好きだから、辛口にしようかな。',
        id: 'Kari di sini ada yang manis, sedang, dan pedas ya. Karena aku suka pedas, pesan yang pedas saja kali ya.',
      },
      {
        speaker: 'B',
        jp: 'ちょっと待って。この店の辛口はすごく辛いよ。前、友達が水を何杯も飲んでいたよ。',
        id: 'Tunggu dulu. Level pedas di toko ini sangat pedas lho. Dulu temanku sampai minum air berkali-kali.',
      },
      {
        speaker: 'A',
        jp: 'そんなに辛いの？でも、甘口は子ども向けみたいであまり好きじゃないんだ。',
        id: 'Sepedas itu ya? Tapi yang manis sepertinya buat anak-anak dan aku kurang suka.',
      },
      {
        speaker: 'B',
        jp: '中辛でも十分辛いから、初めてなら中辛がいいと思うよ。',
        id: 'Yang sedang saja sudah cukup pedas, jadi kalau baru pertama kali, menurutku yang sedang lebih baik.',
      },
      {
        speaker: 'A',
        jp: '分かった。じゃあ、今日はそれにするよ。',
        id: 'Baiklah. Kalau begitu, hari ini aku pesan yang itu saja.',
      },
    ],
    questionJp: '男の人はどのカレーを注文しますか。',
    questionId: 'Kari level mana yang akan dipesan oleh pria itu?',
    options: [
      '甘口のカレー',
      '辛口のカレー',
      'カレーは注文しない',
      '中辛のカレー',
    ],
    optionsId: [
      'Kari rasa manis',
      'Kari rasa pedas',
      'Tidak memesan kari',
      'Kari rasa sedang',
    ],
    answerIdx: 3,
    exp: 'Pria itu membatalkan niat memesan level pedas (辛口) karena terlalu pedas, tidak suka level manis (甘口), dan akhirnya mengikuti saran untuk memesan level sedang (中辛).',
    level: 'hard',
  },
  {
    title: 'Membawa Pulang Sisa Kue',
    situation:
      'Di sebuah kafe, pelanggan wanita (A) bertanya kepada pelayan (B) mengenai aturan membawa pulang makanan.',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、お腹がいっぱいでケーキが全部食べられないんですが、持って帰ってもいいですか。',
        id: 'Permisi, saya sudah kenyang dan tidak sanggup menghabiskan kuenya, bolehkah dibawa pulang?',
      },
      {
        speaker: 'B',
        jp: '申し訳ございません。今日は暑いですから、クリームのケーキはお持ち帰りできないんです。',
        id: 'Mohon maaf. Karena hari ini panas, kue krim tidak boleh dibawa pulang.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。残念ですね。じゃあ、ゆっくりここで食べます。',
        id: 'Begitu ya. Sayang sekali. Kalau begitu, saya makan pelan-pelan di sini.',
      },
      {
        speaker: 'B',
        jp: 'レジの横にあるパンやクッキーでしたら、お持ち帰りできますよ。',
        id: 'Kalau roti atau kue kering di sebelah kasir, boleh dibawa pulang kok.',
      },
      {
        speaker: 'A',
        jp: 'あ、本当ですか。じゃあ、明日の朝ご飯にパンを二つ買って帰ります。',
        id: 'Oh, benarkah? Kalau begitu, saya beli dua roti untuk sarapan besok dan bawa pulang.',
      },
    ],
    questionJp: 'お客さんは何を持って帰りますか。',
    questionId: 'Apa yang akan dibawa pulang oleh pelanggan?',
    options: [
      '食べ残したケーキ',
      '新しく買ったパン',
      'クッキーとケーキ',
      '何も持って帰らない',
    ],
    optionsId: [
      'Kue yang tersisa',
      'Roti yang baru dibeli',
      'Kue kering dan kue',
      'Tidak membawa pulang apa pun',
    ],
    answerIdx: 1,
    exp: 'Sisa kue krim tidak boleh dibawa pulang karena cuaca panas, sehingga ia memakannya di tempat dan membeli dua roti baru (新しく買ったパン) untuk dibawa pulang.',
    level: 'hard',
  },
  {
    title: 'Menyiapkan Meja Makan untuk Pesta Kecil',
    situation:
      'Di rumah, wanita (A) sedang menata alat makan di meja dan berbicara dengan suaminya (B) tentang tamu yang datang.',
    lines: [
      {
        speaker: 'A',
        jp: '今日の晩ご飯、私たちを入れて四人だから、はしを四ぜん並べておくね。',
        id: 'Makan malam hari ini termasuk kita berdua ada empat orang, jadi kusiapkan empat pasang sumpit ya.',
      },
      {
        speaker: 'B',
        jp: 'あ、さっき連絡があったんだ。佐藤さんは来られなくなったけど、山田さんが五歳の弟さんを連れてくるって。',
        id: 'Oh, tadi ada kabar. Pak Sato tidak bisa datang, tapi Pak Yamada mau membawa adiknya yang berumur lima tahun.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、人数は四人のままだね。',
        id: 'Kalau begitu, jumlah orangnya tetap empat ya.',
      },
      {
        speaker: 'B',
        jp: 'うん。でも、弟さんはまだ小さくてはしが使えないから、スプーンとフォークを用意しておいて。',
        id: 'Iya. Tapi adiknya masih kecil dan belum bisa memakai sumpit, jadi siapkan sendok dan garpu ya.',
      },
      {
        speaker: 'A',
        jp: '分かった。じゃあ、はしは三ぜんにしておくね。',
        id: 'Mengerti. Kalau begitu, sumpitnya kujadikan tiga pasang saja ya.',
      },
    ],
    questionJp: 'テーブルに何を用意しますか。',
    questionId: 'Alat makan apa yang akan disiapkan di meja?',
    options: [
      'はしを4ぜん',
      'はしを5ぜんとスプーンを1本',
      'はしを3ぜんとスプーンとフォークを1つずつ',
      'はしを3ぜんだけ',
    ],
    optionsId: [
      '4 pasang sumpit',
      '5 pasang sumpit dan 1 sendok',
      '3 pasang sumpit serta masing-masing 1 sendok dan garpu',
      '3 pasang sumpit saja',
    ],
    answerIdx: 2,
    exp: 'Jumlah orang tetap 4 (Sato batal, adik Yamada ikut), tetapi adik Yamada memakai sendok dan garpu. Jadi yang disiapkan adalah 3 pasang sumpit plus sendok dan garpu.',
    level: 'hard',
  },
  {
    title: 'Memilih Buah untuk Salad Buah',
    situation:
      'Di toko buah, pria (A) dan wanita (B) memilih buah-buahan untuk membuat salad buah.',
    lines: [
      {
        speaker: 'B',
        jp: 'フルーツサラダを作りたいから、りんごとバナナとぶどうを買おうと思うの。',
        id: 'Aku mau buat salad buah, jadi kupikir beli apel, pisang, dan anggur.',
      },
      {
        speaker: 'A',
        jp: 'りんごとバナナは安いね。あ、でも見て、今日のぶどうはすごく高いよ。',
        id: 'Apel dan pisang murah ya. Oh, tapi lihat deh, anggur hari ini mahal sekali.',
      },
      {
        speaker: 'B',
        jp: '本当だ、高すぎるね。じゃあ、ぶどうはやめようか。',
        id: 'Benar juga, terlalu mahal. Kalau begitu, anggurnya tidak usah ya.',
      },
      {
        speaker: 'A',
        jp: '代わりにみかんはどう？安くて甘そうだよ。',
        id: 'Sebagai gantinya, bagaimana dengan jeruk? Murah dan kelihatannya manis.',
      },
      {
        speaker: 'B',
        jp: 'いいね！じゃあ、みかんを入れて三種類にしよう。',
        id: 'Bagus tuh! Kalau begitu, kita pakai jeruk supaya jadi tiga jenis.',
      },
    ],
    questionJp: '二人はどの果物を買いますか。',
    questionId: 'Buah apa saja yang akan mereka berdua beli?',
    options: [
      'りんごとバナナとみかん',
      'りんごとバナナとぶどう',
      'バナナとみかんとぶどう',
      'りんごとみかんだけ',
    ],
    optionsId: [
      'Apel, pisang, dan jeruk',
      'Apel, pisang, dan anggur',
      'Pisang, jeruk, dan anggur',
      'Apel dan jeruk saja',
    ],
    answerIdx: 0,
    exp: 'Mereka tetap membeli apel dan pisang yang murah, membatalkan anggur karena terlalu mahal, dan menggantinya dengan jeruk (みかん).',
    level: 'hard',
  },
  {
    title: 'Waktu Menyeduh Teh Hijau',
    situation:
      'Di dapur, pria (A) hendak menyeduh teh hijau Jepang dan mendapat saran dari temannya yang wanita (B).',
    lines: [
      {
        speaker: 'A',
        jp: 'お湯が沸いたよ。今すぐ急須に入れてお茶を作るね。',
        id: 'Airnya sudah mendidih. Sekarang langsung kutuang ke teko untuk bikin teh ya.',
      },
      {
        speaker: 'B',
        jp: 'ちょっと待って！熱すぎるお湯をすぐ入れると、お茶が苦くなるよ。',
        id: 'Tunggu sebentar! Kalau langsung menuang air yang terlalu panas, tehnya jadi pahit lho.',
      },
      {
        speaker: 'A',
        jp: 'えっ、そうなの？じゃあ、冷たい水を入れた方がいい？',
        id: 'Eh, begitu ya? Kalau begitu, lebih baik pakai air dingin?',
      },
      {
        speaker: 'B',
        jp: 'ううん、まずお湯を湯呑みに入れて、一分ぐらい少し冷ましてから急須に入れるとおいしくなるよ。',
        id: 'Bukan, pertama tuang dulu air panasnya ke cangkir, tunggu dingin sedikit sekitar satu menit, baru dituang ke teko supaya enak.',
      },
      {
        speaker: 'A',
        jp: 'へえ、知らなかった。やってみるよ。',
        id: 'Wah, aku baru tahu. Kucoba deh.',
      },
    ],
    questionJp: 'お茶を入れる前に、まず何をしますか。',
    questionId: 'Sebelum menyeduh teh di teko, apa yang harus dilakukan pertama kali?',
    options: [
      '急須に熱いお湯をすぐ入れる',
      '冷蔵庫の冷たい水を使う',
      '砂糖を少し入れる',
      'お湯を少し冷ます',
    ],
    optionsId: [
      'Langsung menuang air panas ke teko',
      'Menggunakan air dingin dari kulkas',
      'Menambahkan sedikit gula',
      'Mendinginkan air panasnya sedikit terlebih dahulu',
    ],
    answerIdx: 3,
    exp: 'Wanita itu menjelaskan agar air panas jangan langsung dituang ke teko, melainkan didinginkan sedikit dulu (お湯を少し冷ます) selama sekitar satu menit supaya teh tidak pahit.',
    level: 'hard',
  },
  {
    title: 'Berbagi Biaya Makan Bersama',
    situation:
      'Setelah makan malam di restoran, pria (A) dan wanita (B) melihat struk pembayaran di meja.',
    lines: [
      {
        speaker: 'A',
        jp: '全部で三千円だね。僕は焼き魚定食の千二百円で、水しか飲んでいないよ。',
        id: 'Totalnya 3000 yen ya. Punyaku set ikan bakar 1200 yen, dan aku cuma minum air putih.',
      },
      {
        speaker: 'B',
        jp: '私は肉定食が千五百円で、ジュースが三百円だったね。',
        id: 'Punyaku set daging 1500 yen, dan jusnya 300 yen ya.',
      },
      {
        speaker: 'A',
        jp: 'うん、じゃあ別々に払おうか。',
        id: 'Iya, kalau begitu kita bayar masing-masing saja ya.',
      },
      {
        speaker: 'B',
        jp: 'いいの？半分ずつ千五百円にしようかと思ったけど、私の方が高いもんね。',
        id: 'Tidak apa-apa? Tadinya kupikir bagi dua 1500 yen, tapi memang punyaku lebih mahal sih.',
      },
      {
        speaker: 'A',
        jp: 'そうだね、その方が公平だよ。',
        id: 'Benar, begitu lebih adil.',
      },
    ],
    questionJp: '女の人はいくら払いますか。',
    questionId: 'Berapa yang harus dibayar oleh wanita itu?',
    options: ['1200円', '1800円', '1500円', '3000円'],
    optionsId: ['1200 yen', '1800 yen', '1500 yen', '3000 yen'],
    answerIdx: 1,
    exp: 'Mereka sepakat membayar sesuai pesanan masing-masing (別々に払う). Pesanan wanita itu adalah set daging (1500 yen) + jus (300 yen) = 1800 yen.',
    level: 'hard',
  },
  {
    title: 'Menyimpan Bahan Makanan di Dapur',
    situation:
      'Pria (A) baru pulang berbelanja dan merapikan bahan makanan di dapur bersama istrinya (B).',
    lines: [
      {
        speaker: 'A',
        jp: '卵とトマトとバナナとパンを買ってきたよ。全部冷蔵庫に入れようか。',
        id: 'Aku sudah beli telur, tomat, pisang, dan roti. Kumasukkan semua ke kulkas ya?',
      },
      {
        speaker: 'B',
        jp: '待って。卵とトマトは冷蔵庫に入れていいけど、バナナは入れないでね。',
        id: 'Tunggu. Telur dan tomat boleh masuk kulkas, tapi pisang jangan dimasukkan ya.',
      },
      {
        speaker: 'A',
        jp: 'どうして？',
        id: 'Kenapa?',
      },
      {
        speaker: 'B',
        jp: '冷やすと皮が黒くなっちゃうから。あと、パンも明日の朝食べるから、硬くならないようにテーブルの上に置いておいて。',
        id: 'Karena kalau didinginkan kulitnya jadi hitam. Lalu, roti juga mau dimakan besok pagi, jadi taruh saja di atas meja supaya tidak keras.',
      },
      {
        speaker: 'A',
        jp: '分かった。じゃあ、その二つは外に出しておくね。',
        id: 'Mengerti. Kalau begitu, dua itu kubiarkan di luar ya.',
      },
    ],
    questionJp: '冷蔵庫に入れないものはどれですか。',
    questionId: 'Mana saja yang tidak dimasukkan ke dalam kulkas?',
    options: ['卵とトマト', 'トマトとバナナ', 'バナナとパン', '卵とパン'],
    optionsId: [
      'Telur dan tomat',
      'Tomat dan pisang',
      'Pisang dan roti',
      'Telur dan roti',
    ],
    answerIdx: 2,
    exp: 'Telur dan tomat dimasukkan ke kulkas, sedangkan pisang (agar kulitnya tidak hitam) dan roti (agar tidak keras) tidak dimasukkan ke kulkas.',
    level: 'hard',
  },
];
