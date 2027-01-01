import type { QuizDialogRaw } from '@/data/dialogs/types';

export const N5_DIALOGS_UNIT_4_B: QuizDialogRaw[] = [
  {
    title: 'Membandingkan Rasa Kopi dan Teh Hijau',
    lines: [
      {
        speaker: 'A',
        jp: 'たなかさんは コーヒーと おちゃと、どちらが すきですか。',
        id: 'Tanaka, antara kopi dan teh, mana yang lebih kamu suka?',
      },
      {
        speaker: 'B',
        jp: 'わたしは コーヒー___1___ おちゃの ほうが すきです。',
        id: 'Saya lebih suka teh daripada kopi.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。つめたい おちゃと あつい おちゃ、どちらを よく のみますか。',
        id: 'Begitu ya. Antara teh dingin dan teh panas, mana yang lebih sering kamu minum?',
      },
      {
        speaker: 'B',
        jp: 'なつは つめたい おちゃを のみますが、ふゆは ___2___ おちゃを のみます。',
        id: 'Saat musim panas saya minum teh dingin, tetapi saat musim dingin saya minum teh panas.',
      },
      {
        speaker: 'A',
        jp: 'おちゃに さとうを いれますか。',
        id: 'Apakah kamu memasukkan gula ke dalam teh?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、___3___ おちゃは あまり すきじゃ ありません。',
        id: 'Tidak, saya tidak terlalu suka teh yang manis.',
      },
    ],
    answers: ['より', 'あつい', 'あまい'],
    distractors: ['から', 'からい', 'つめたい'],
    exp: '1. Pola perbandingan "A より B のほうが" berarti "B lebih ... daripada A", sehingga jawabannya より. 2. Di musim dingin (ふゆ) minum teh panas (あつい). 3. Karena tidak memasukkan gula (さとう), yang tidak disukai adalah teh manis (あまい).',
    level: 'medium',
  },
  {
    title: 'Merencanakan Menu Sarapan Besok',
    lines: [
      {
        speaker: 'A',
        jp: 'あしたの あさごはんは なにに しましょうか。',
        id: 'Besok sarapan apa ya enaknya?',
      },
      {
        speaker: 'B',
        jp: 'パンと たまごが ありますから、サンドイッチを ___1___。',
        id: 'Karena ada roti dan telur, ayo kita buat roti lapis.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。のみものは なにが いいですか。',
        id: 'Bagus sekali. Untuk minumannya mau apa?',
      },
      {
        speaker: 'B',
        jp: 'わたしは ぎゅうにゅうを のみたいです。やまださんは？',
        id: 'Saya ingin minum susu. Kalau Yamada?',
      },
      {
        speaker: 'A',
        jp: 'わたしは あたたかい コーヒー___2___ します。',
        id: 'Saya pilih kopi hangat saja.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、あさ はやく おきて、いっしょに ___3___ たべましょう。',
        id: 'Kalau begitu, besok bangun pagi lalu ayo buat dan makan bersama.',
      },
    ],
    answers: ['つくりましょう', 'に', 'つくって'],
    distractors: ['つくりました', 'を', 'つくる'],
    exp: '1. Ajakan "ayo buat" menggunakan bentuk ～ましょう, yaitu つくりましょう. 2. Pola "～にします" dipakai untuk memutuskan pilihan makanan/minuman, sehingga partikelnya に. 3. Untuk menghubungkan dua aksi berurutan ("membuat lalu makan"), gunakan bentuk-て, yaitu つくって.',
    level: 'medium',
  },
  {
    title: 'Meminta Sendok dan Air Dingin di Restoran',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません。カレーライスを ふたつ おねがいします。',
        id: 'Permisi. Tolong dua porsi nasi kari.',
      },
      {
        speaker: 'B',
        jp: 'かしこまりました。おのみものは いかがですか。',
        id: 'Baik. Bagaimana dengan minumannya?',
      },
      {
        speaker: 'A',
        jp: '___1___ みずを ふたつ ください。',
        id: 'Tolong dua gelas air dingin.',
      },
      {
        speaker: 'B',
        jp: 'はい、すぐ おもちします。',
        id: 'Baik, segera saya bawakan.',
      },
      {
        speaker: 'A',
        jp: 'あ、すみません。テーブルに ___2___が ありません。',
        id: 'Oh, permisi. Di meja tidak ada sendok.',
      },
      {
        speaker: 'B',
        jp: 'しつれいしました。いま すぐ もって ___3___。',
        id: 'Mohon maaf. Sekarang segera saya bawakan ke sini.',
      },
    ],
    answers: ['つめたい', 'スプーン', 'きます'],
    distractors: ['あつい', 'ナイフ', 'いきます'],
    exp: '1. Air dingin dalam bahasa Jepang adalah つめたい みず. 2. Alat makan untuk makan nasi kari adalah sendok (スプーン). 3. Pelayan membawakan barang ke arah pelanggan (ke sini), sehingga menggunakan もってきます.',
    level: 'medium',
  },
  {
    title: 'Memilih Buah Segar untuk Dimakan Bersama',
    lines: [
      {
        speaker: 'A',
        jp: 'くだものを かいたいですが、なにが おいしいですか。',
        id: 'Saya ingin membeli buah, buah apa yang enak?',
      },
      {
        speaker: 'B',
        jp: 'この りんごは あまくて、___1___ おいしいですよ。',
        id: 'Apel ini manis dan sangat enak, lho.',
      },
      {
        speaker: 'A',
        jp: 'バナナと りんごの なかで、どちらが やすいですか。',
        id: 'Di antara pisang dan apel, mana yang lebih murah?',
      },
      {
        speaker: 'B',
        jp: 'バナナの ほうが やすいですが、りんごの ほうが ___2___。',
        id: 'Pisang lebih murah, tetapi apel lebih segar dan enak.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、りんごを みっつ かって、いえで ___3___ たべましょう。',
        id: 'Kalau begitu, ayo beli tiga apel lalu potong dan makan di rumah.',
      },
      {
        speaker: 'B',
        jp: 'いいですね。ナイフと おさらを よういしますね。',
        id: 'Bagus sekali. Nanti saya siapkan pisau dan piringnya, ya.',
      },
    ],
    answers: ['とても', 'おいしいです', 'きって'],
    distractors: ['あまり', 'やすいです', 'きります'],
    exp: '1. Kalimat positif untuk menekankan "sangat enak" menggunakan とても (sedangkan あまり dipakai dengan bentuk negatif). 2. Setelah が (tetapi) yang membandingkan harga dan rasa, apel lebih enak: おいしいです. 3. Menghubungkan aksi "memotong lalu makan" memakai bentuk-て dari きります, yaitu きって.',
    level: 'medium',
  },
  {
    title: 'Menanyakan Tingkat Kepedasan Kari',
    lines: [
      {
        speaker: 'A',
        jp: 'この みせの カレーは とても ___1___ ですか。',
        id: 'Apakah kari di kedai ini sangat pedas?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、ふつうの カレーは ___2___ からく ありませんよ。',
        id: 'Tidak, kari yang biasa tidak terlalu pedas, kok.',
      },
      {
        speaker: 'A',
        jp: 'よかった。わたしは からい りょうりが あまり すきじゃ ないんです。',
        id: 'Syukurlah. Saya tidak terlalu suka masakan pedas.',
      },
      {
        speaker: 'B',
        jp: 'それなら、やさいカレーが いいですよ。すこし ___3___ おいしいです。',
        id: 'Kalau begitu, kari sayur cocok lho. Sedikit manis dan enak.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、やさいカレーを たのみます。',
        id: 'Kalau begitu, saya pesan kari sayur.',
      },
      {
        speaker: 'B',
        jp: 'わたしは とりにくの カレーに します。',
        id: 'Saya pilih kari daging ayam saja.',
      },
    ],
    answers: ['からい', 'あまり', 'あまくて'],
    distractors: ['あまい', 'とても', 'からくて'],
    exp: '1. Menanyakan apakah karinya pedas: からい. 2. Pola negatif "tidak terlalu pedas" menggunakan あまり + bentuk negatif (からく ありません). 3. Untuk menghubungkan dua kata sifat-i ("manis dan enak"), あまい diubah menjadi bentuk-て: あまくて.',
    level: 'medium',
  },
  {
    title: 'Memasak Sup Sayur di Dapur',
    lines: [
      {
        speaker: 'A',
        jp: 'だいどころで なにを つくって いますか。',
        id: 'Kamu sedang memasak apa di dapur?',
      },
      {
        speaker: 'B',
        jp: 'やさいスープを つくって います。ちょっと てつだって ___1___。',
        id: 'Saya sedang membuat sup sayur. Tolong bantu sebentar, ya.',
      },
      {
        speaker: 'A',
        jp: 'いいですよ。なにを しましょうか。',
        id: 'Boleh. Apa yang harus saya lakukan?',
      },
      {
        speaker: 'B',
        jp: 'まず、やさいを きれいに ___2___、ちいさく きって ください。',
        id: 'Pertama, cuci sayurnya sampai bersih, lalu potong kecil-kecil.',
      },
      {
        speaker: 'A',
        jp: 'はい、わかりました。きった あとで なべに ___3___ いいですか。',
        id: 'Baik, mengerti. Setelah dipotong, boleh saya masukkan ke panci?',
      },
      {
        speaker: 'B',
        jp: 'ええ、おねがいします。それから しおを すこし いれます。',
        id: 'Ya, tolong ya. Setelah itu kita masukkan sedikit garam.',
      },
    ],
    answers: ['ください', 'あらってから', 'いれても'],
    distractors: ['います', 'あらうまえに', 'いれないで'],
    exp: '1. Meminta bantuan secara sopan menggunakan pola ～てください: てつだって ください. 2. Urutan memasak "setelah mencuci lalu memotong" memakai ～てから: あらってから. 3. Meminta izin "bolehkah memasukkan" menggunakan pola ～てもいいですか: いれても.',
    level: 'medium',
  },
  {
    title: 'Mencoba Jus Buah di Kafe Baru',
    lines: [
      {
        speaker: 'A',
        jp: 'この カフェの オレンジジュース、もう のみましたか。',
        id: 'Kamu sudah minum jus jeruk di kafe ini?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、きょうが ___1___ です。おいしいですか。',
        id: 'Belum, hari ini pertama kalinya. Apakah enak?',
      },
      {
        speaker: 'A',
        jp: 'ええ、とても ___2___、あまくて おいしいですよ。',
        id: 'Ya, sangat dingin, manis, dan enak lho.',
      },
      {
        speaker: 'B',
        jp: 'わあ、ほんとうですね！のみやすくて おいしいです。',
        id: 'Wah, benar ya! Mudah diminum dan enak.',
      },
      {
        speaker: 'A',
        jp: 'ケーキも ありますよ。いっしょに たべませんか。',
        id: 'Ada kue juga lho. Mau makan bersama?',
      },
      {
        speaker: 'B',
        jp: 'いいですね。ジュースも ___3___ のみたいです。',
        id: 'Bagus sekali. Saya juga ingin minum segelas jus lagi.',
      },
    ],
    answers: ['はじめて', 'つめたくて', 'もう いっぱい'],
    distractors: ['いつも', 'つめたい', 'ひとつ'],
    exp: '1. "Pertama kalinya" dalam bahasa Jepang adalah はじめて. 2. Untuk merangkai kata sifat-i ("dingin, manis, dan enak"), つめたい menjadi bentuk-て つめたくて. 3. "Satu gelas lagi" menggunakan kata bantu bilangan minuman はい/っぱい: もう いっぱい.',
    level: 'medium',
  },
  {
    title: 'Berbagi Camilan Setelah Makan Siang',
    lines: [
      {
        speaker: 'A',
        jp: 'ひるごはんは もう ___1___ か。',
        id: 'Apakah kamu sudah makan siang?',
      },
      {
        speaker: 'B',
        jp: 'はい、さっき おべんとうを たべました。',
        id: 'Ya, tadi saya sudah makan bekal.',
      },
      {
        speaker: 'A',
        jp: 'おかしを もって きましたよ。いっしょに ___2___。',
        id: 'Saya membawa camilan lho. Mau makan bersama?',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。じゃあ、わたしが あつい おちゃを ___3___。',
        id: 'Terima kasih. Kalau begitu, saya buatkan teh panas ya.',
      },
      {
        speaker: 'A',
        jp: 'すみません、おねがいします。この クッキーは あまり あまく ありませんよ。',
        id: 'Maaf merepotkan, tolong ya. Kue kering ini tidak terlalu manis, lho.',
      },
      {
        speaker: 'B',
        jp: 'ちょうど いいですね。いただきます！',
        id: 'Pas sekali ya. Selamat makan!',
      },
    ],
    answers: ['たべました', 'たべませんか', 'いれましょうか'],
    distractors: ['たべます', 'たべましたか', 'のみましょうか'],
    exp: '1. Menanyakan apakah sudah selesai makan siang ("もう ...") menggunakan bentuk lampau たべました. 2. Mengajak dengan sopan "maukah makan bersama?" menggunakan ～ませんか: たべませんか. 3. Menawarkan diri menyeduh teh untuk orang lain menggunakan いれましょうか (おちゃを いれる = menyeduh teh).',
    level: 'medium',
  },
  {
    title: 'Membandingkan Restoran Ikan dan Restoran Daging',
    lines: [
      {
        speaker: 'A',
        jp: 'こんやの ばんごはん、にくの レストランと さかなの レストラン、___1___ が いいですか。',
        id: 'Untuk makan malam nanti, antara restoran daging dan restoran ikan, mana yang lebih bagus?',
      },
      {
        speaker: 'B',
        jp: 'きのう にくを たべましたから、きょうは さかなの ___2___ いいです。',
        id: 'Karena kemarin sudah makan daging, hari ini saya lebih memilih ikan.',
      },
      {
        speaker: 'A',
        jp: 'えきの まえに あたらしい さかなの レストランが ありますよ。',
        id: 'Di depan stasiun ada restoran ikan baru lho.',
      },
      {
        speaker: 'B',
        jp: 'そこは もう いきましたか。ねだんは どうでしたか。',
        id: 'Kamu sudah pernah ke sana? Harganya bagaimana?',
      },
      {
        speaker: 'A',
        jp: 'ええ、せんしゅう いきました。にくの レストランより ___3___ おいしかったですよ。',
        id: 'Ya, minggu lalu saya ke sana. Lebih murah dan enak daripada restoran daging, lho.',
      },
      {
        speaker: 'B',
        jp: 'それは いいですね！じゃあ、ろくじに えきの まえで あいましょう。',
        id: 'Wah, bagus sekali! Kalau begitu, ayo bertemu jam enam di depan stasiun.',
      },
    ],
    answers: ['どちら', 'ほうが', 'やすくて'],
    distractors: ['どれ', 'より', 'やすい'],
    exp: '1. Memilih di antara dua pilihan menggunakan kata tanya どちら (bukan どれ yang untuk tiga atau lebih). 2. Menyatakan pilihan yang lebih disukai memakai pola ～のほうが いいです. 3. Menghubungkan "murah dan enak" membutuhkan bentuk-て dari やすい, yaitu やすくて.',
    level: 'hard',
  },
  {
    title: 'Menyiapkan Makan Malam Sebelum Tamu Datang',
    lines: [
      {
        speaker: 'A',
        jp: 'ともだちは なんじごろ うちに きますか。',
        id: 'Teman-teman kira-kira jam berapa datang ke rumah?',
      },
      {
        speaker: 'B',
        jp: 'しちじごろ です。ともだちが くる ___1___、ばんごはんを つくりましょう。',
        id: 'Sekitar jam tujuh. Ayo kita masak makan malam sebelum teman-teman datang.',
      },
      {
        speaker: 'A',
        jp: 'そうですね。わたしは ごはんを たいて、サラダを つくりますね。',
        id: 'Benar juga. Saya akan menanak nasi dan membuat salad ya.',
      },
      {
        speaker: 'B',
        jp: 'ありがとう。わたしは さかなを やいて、スープを ___2___。',
        id: 'Terima kasih. Saya akan memanggang ikan dan membuat sup.',
      },
      {
        speaker: 'A',
        jp: 'のみものは れいぞうこに いれて ありますか。',
        id: 'Apakah minumannya sudah dimasukkan ke dalam kulkas?',
      },
      {
        speaker: 'B',
        jp: 'はい、ジュースと おちゃを つめたく して ありますから、___3___ です。',
        id: 'Ya, jus dan tehnya sudah didinginkan, jadi tidak masalah.',
      },
    ],
    answers: ['まえに', 'つくります', 'だいじょうぶ'],
    distractors: ['あとで', 'つくりました', 'たいへん'],
    exp: '1. Pola "bentuk kamus + まえに" berarti "sebelum melakukan ...": くる まえに (sebelum datang). 2. Menyatakan rencana yang akan dikerjakan sekarang memakai bentuk non-lampau つくります. 3. Karena minuman sudah didinginkan, kondisinya aman/beres: だいじょうぶ です.',
    level: 'hard',
  },
  {
    title: 'Pengalaman Pertama Menggunakan Sumpit',
    lines: [
      {
        speaker: 'A',
        jp: 'アリさんは はしを つかう ___1___ できますか。',
        id: 'Ali, apakah kamu bisa menggunakan sumpit?',
      },
      {
        speaker: 'B',
        jp: 'はい、すこし できます。でも、さいしょは とても ___2___ です。',
        id: 'Ya, bisa sedikit. Tetapi awalnya sangat sulit.',
      },
      {
        speaker: 'A',
        jp: 'にほんへ くる まえは、フォークや スプーンで たべて いましたか。',
        id: 'Sebelum datang ke Jepang, apakah kamu makan dengan garpu atau sendok?',
      },
      {
        speaker: 'B',
        jp: 'ええ。でも、まいにち れんしゅう しましたから、いまは ラーメンも ___3___ たべられます。',
        id: 'Ya. Tetapi karena saya berlatih setiap hari, sekarang ramen pun bisa saya makan dengan mahir.',
      },
      {
        speaker: 'A',
        jp: 'すごいですね！わたしも まえは まめを つかむのが むずかしかったです。',
        id: 'Hebat ya! Saya dulu juga kesulitan mengambil kacang dengan sumpit.',
      },
      {
        speaker: 'B',
        jp: 'これからも もっと じょうずに なりたいです。',
        id: 'Mulai sekarang pun saya ingin menjadi lebih mahir lagi.',
      },
    ],
    answers: ['ことが', 'むずかしかった', 'じょうずに'],
    distractors: ['ものを', 'むずかしい', 'へたに'],
    exp: '1. Pola kemampuan N5 adalah "bentuk kamus + ことが できます", sehingga jawabannya ことが. 2. Menceritakan pengalaman awal di masa lalu ("awalnya sangat sulit") menggunakan bentuk lampau むずかしかった. 3. Karena sudah berlatih tiap hari, sekarang bisa makan dengan mahir/baik: kata keterangan じょうずに.',
    level: 'hard',
  },
  {
    title: 'Memesan Makanan Tanpa Daging di Kafe',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません。この パスタに にくは ___1___ いますか。',
        id: 'Permisi. Apakah di dalam pasta ini ada dagingnya?',
      },
      {
        speaker: 'B',
        jp: 'はい、とりにくが すこし はいって います。',
        id: 'Ya, di dalamnya ada sedikit daging ayam.',
      },
      {
        speaker: 'A',
        jp: 'わたしは にくを たべません。にくを ___2___ つくる ことが できますか。',
        id: 'Saya tidak makan daging. Bisakah dibuat tanpa memasukkan daging?',
      },
      {
        speaker: 'B',
        jp: 'はい、だいじょうぶです。かわりに やさいを おおく しましょうか。',
        id: 'Ya, bisa. Mau saya perbanyak sayurnya sebagai gantinya?',
      },
      {
        speaker: 'A',
        jp: 'はい、ぜひ おねがいします。それから、あたたかい こうちゃも ___3___ ください。',
        id: 'Ya, tolong ya. Lalu, tolong satu cangkir teh hitam hangat juga.',
      },
      {
        speaker: 'B',
        jp: 'かしこまりました。しょうしょう おまち ください。',
        id: 'Baik. Mohon tunggu sebentar.',
      },
    ],
    answers: ['はいって', 'いれないで', 'ひとつ'],
    distractors: ['いれて', 'いれなくて', 'ひとり'],
    exp: '1. Menyatakan kondisi "mengandung/masuk di dalam" secara intransitif memakai はいって います. 2. "Tanpa memasukkan (daging)" menggunakan pola ～ないで: いれないで. 3. Memesan satu cangkir/item minuman memakai ひとつ (bukan ひとり yang untuk orang).',
    level: 'hard',
  },
  {
    title: 'Belanja Bahan untuk Membuat Nasi Goreng',
    lines: [
      {
        speaker: 'A',
        jp: 'こんや チャーハンを つくりたいですが、れいぞうこに なにが ありますか。',
        id: 'Malam ini saya ingin membuat nasi goreng, ada bahan apa saja di kulkas?',
      },
      {
        speaker: 'B',
        jp: 'ごはんと やさいは ありますが、たまごと にくが ___1___。',
        id: 'Nasi dan sayur ada, tetapi telur dan daging tidak ada.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。じゃあ、いまから スーパーへ ___2___ きますね。',
        id: 'Begitu ya. Kalau begitu, sekarang saya pergi beli ke supermarket lalu kembali, ya.',
      },
      {
        speaker: 'B',
        jp: 'ありがとう。あ、しおも もう すこししか ありませんから、___3___ かって ください。',
        id: 'Terima kasih. Oh, garam juga tinggal sedikit, jadi jangan lupa beli ya.',
      },
      {
        speaker: 'A',
        jp: 'わかりました。たまごと にくと しおですね。メモを かきます。',
        id: 'Mengerti. Telur, daging, dan garam ya. Saya catat dulu.',
      },
      {
        speaker: 'B',
        jp: 'おねがいします。その あいだに やさいを きって おきますね。',
        id: 'Tolong ya. Sementara itu saya potong sayurnya dulu ya.',
      },
    ],
    answers: ['ありません', 'かって', 'わすれないで'],
    distractors: ['あります', 'かい', 'わすれて'],
    exp: '1. Setelah が (tetapi) yang kontras dengan "ada", telur dan daging tidak ada: ありません. 2. Pola "pergi membeli lalu kembali" adalah かって きます (bentuk-て + きます). 3. "Jangan lupa (membeli)" menggunakan bentuk negatif permintaan わすれないで.',
    level: 'hard',
  },
  {
    title: 'Memilih Minuman yang Cocok dengan Kue Manis',
    lines: [
      {
        speaker: 'A',
        jp: 'この チョコレートケーキ、とても ___1___ ですね。',
        id: 'Kue cokelat ini kelihatannya enak sekali ya.',
      },
      {
        speaker: 'B',
        jp: 'ほんとうですね。でも、かなり あまいと おもいますよ。',
        id: 'Benar ya. Tetapi menurut saya cukup manis, lho.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、のみものは あまい ジュースより ブラックコーヒーの ___2___ いいですかね。',
        id: 'Kalau begitu, untuk minumannya lebih baik kopi hitam daripada jus manis, ya?',
      },
      {
        speaker: 'B',
        jp: 'ええ、わたしも そう ___3___。さとうを いれない コーヒーと よく あいますよ。',
        id: 'Ya, saya juga berpikir begitu. Sangat cocok dengan kopi tanpa gula, lho.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、ブラックコーヒーを ふたつと ケーキを ひとつ たのみましょうか。',
        id: 'Kalau begitu, kita pesan dua kopi hitam dan satu kue saja?',
      },
      {
        speaker: 'B',
        jp: 'いいですね。はんぶんずつ たべましょう。',
        id: 'Bagus sekali. Ayo kita makan masing-masing setengah.',
      },
    ],
    answers: ['おいしそう', 'ほうが', 'おもいます'],
    distractors: ['おいしい', 'より', 'いいます'],
    exp: '1. Menyatakan kesan visual "kelihatannya enak" menggunakan akar kata sifat + そう: おいしそう. 2. Pasangan pola perbandingan "A より B のほうが いい" adalah ほうが. 3. Menyetujui pendapat orang lain ("saya juga berpikir begitu") adalah そう おもいます.',
    level: 'hard',
  },
  {
    title: 'Membandingkan Kebiasaan Sarapan di Jepang dan Indonesia',
    lines: [
      {
        speaker: 'A',
        jp: 'インドネシアでは あさごはんに よく なにを たべますか。',
        id: 'Di Indonesia, saat sarapan biasanya sering makan apa?',
      },
      {
        speaker: 'B',
        jp: 'ごはんと やさいや たまごを ___1___ ことが おおいです。パンの ひも ありますよ。',
        id: 'Seringnya makan nasi dengan sayur atau telur. Ada juga hari saat makan roti, kok.',
      },
      {
        speaker: 'A',
        jp: 'にほんと にている ところも ありますね。わたしの うちでは ごはんと さかなと みそしるを たべます。',
        id: 'Ada kemiripannya juga dengan Jepang ya. Di rumah saya, kami makan nasi, ikan, dan sup miso.',
      },
      {
        speaker: 'B',
        jp: 'あさから さかなを やくんですか。たいへん___2___ か。',
        id: 'Memanggang ikan sejak pagi? Apakah tidak repot?',
      },
      {
        speaker: 'A',
        jp: 'いそがしい ひは パンと コーヒーだけ です。じかんが ある ひは ゆっくり ___3___。',
        id: 'Di hari sibuk hanya roti dan kopi. Di hari yang punya waktu, kami makan dengan santai.',
      },
      {
        speaker: 'B',
        jp: 'なるほど。どちらの あさごはんも おいしそうですね。',
        id: 'Begitu ya. Kedua jenis sarapannya kelihatannya enak semua ya.',
      },
    ],
    answers: ['たべる', 'じゃ ありません', 'たべます'],
    distractors: ['たべて', 'です', 'たべました'],
    exp: '1. Pola "sering melakukan ..." adalah bentuk kamus + ことが おおいです, sehingga たべる. 2. Bertanya dengan nada heran/memastikan "bukankah repot?" menggunakan bentuk negatif たいへん じゃ ありませんか. 3. Menyatakan kebiasaan sehari-hari memakai bentuk non-lampau たべます.',
    level: 'hard',
  },
  {
    title: 'Mengatur Meja Makan dan Alat Makan',
    lines: [
      {
        speaker: 'A',
        jp: 'もう すぐ ばんごはんが できますよ。テーブルの じゅんびを おねがいします。',
        id: 'Sebentar lagi makan malamnya matang, ya. Tolong siapkan mejanya.',
      },
      {
        speaker: 'B',
        jp: 'はい、わかりました。おさらと はしは なんにんぶん ___1___ いいですか。',
        id: 'Baik, mengerti. Piring dan sumpitnya sebaiknya saya keluarkan untuk berapa orang?',
      },
      {
        speaker: 'A',
        jp: 'きょうは おとうとが いませんから、さんにんぶん ___2___ ください。',
        id: 'Hari ini adik laki-laki tidak ada, jadi tolong susun untuk tiga orang.',
      },
      {
        speaker: 'B',
        jp: 'コップも いりますか。',
        id: 'Apakah gelas juga perlu?',
      },
      {
        speaker: 'A',
        jp: 'ええ、コップも みっつ おいて、なかに つめたい おちゃを ___3___ ください。',
        id: 'Ya, letakkan tiga gelas juga, lalu tolong tuangkan teh dingin ke dalamnya.',
      },
      {
        speaker: 'B',
        jp: 'はい、できました！わあ、いい においですね。',
        id: 'Baik, sudah selesai! Wah, baunya harum sekali ya.',
      },
    ],
    answers: ['だせば', 'ならべて', 'いれて'],
    distractors: ['だして', 'ならんで', 'はいって'],
    exp: '1. Meminta arahan "sebaiknya mengeluarkan ..." memakai pola kondisional だせば いいですか (atau bentuk-て tidak tepat tanpa も). 2. Menyusun piring (transitif) memakai ならべて ください (bukan ならんで yang intransitif). 3. Menuangkan/memasukkan teh ke gelas (transitif) memakai いれて ください.',
    level: 'hard',
  },
  {
    title: 'Menceritakan Pengalaman Makan Ramen Pedas',
    lines: [
      {
        speaker: 'A',
        jp: 'きのう、あたらしい ラーメンやへ いったそうですね。どうでしたか。',
        id: 'Kudengar kemarin kamu pergi ke kedai ramen baru ya. Bagaimana rasanya?',
      },
      {
        speaker: 'B',
        jp: 'からい ラーメンを たのみましたが、おもったより ___1___ びっくり しました。',
        id: 'Saya memesan ramen pedas, tetapi lebih pedas dari yang saya kira sampai saya kaget.',
      },
      {
        speaker: 'A',
        jp: 'そんなに からかったんですか。ぜんぶ たべる ことが できましたか。',
        id: 'Sepedas itu ya? Apakah kamu bisa menghabiskan semuanya?',
      },
      {
        speaker: 'B',
        jp: 'つめたい みずを さんばい ___2___、なんとか ぜんぶ たべました。',
        id: 'Sambil minum tiga gelas air dingin, akhirnya saya berhasil menghabiskan semuanya.',
      },
      {
        speaker: 'A',
        jp: 'たいへんでしたね。でも、あじは どうでしたか。',
        id: 'Berat juga ya. Tapi, rasanya bagaimana?',
      },
      {
        speaker: 'B',
        jp: 'からかったですが、とても おいしかったですよ。つぎは ふつうの あじを ___3___ です。',
        id: 'Memang pedas, tetapi sangat enak lho. Lain kali saya ingin makan rasa yang biasa.',
      },
    ],
    answers: ['からくて', 'のみながら', 'たべたい'],
    distractors: ['からい', 'のんでから', 'たべます'],
    exp: '1. Menyatakan sebab-akibat dengan kata sifat-i ("karena pedas jadi kaget") menggunakan bentuk-て からくて. 2. Melakukan dua hal bersamaan ("sambil minum air, makan") memakai bentuk ます-stem + ながら: のみながら. 3. Menyatakan keinginan ("ingin makan") memakai たべたい です.',
    level: 'hard',
  },
  {
    title: 'Memasak Bersama di Akhir Pekan',
    lines: [
      {
        speaker: 'A',
        jp: 'こんしゅうの どようび、わたしの いえで りょうりパーティーを しませんか。',
        id: 'Sabtu minggu ini, mau mengadakan pesta memasak di rumah saya?',
      },
      {
        speaker: 'B',
        jp: 'いいですね！どんな りょうりを つくりますか。',
        id: 'Bagus sekali! Masakan seperti apa yang akan kita buat?',
      },
      {
        speaker: 'A',
        jp: 'みんなで ピザを ___1___、フルーツサラダを つくったり しましょう。',
        id: 'Ayo kita bersama-sama membuat pizza, membuat salad buah, dan lain-lain.',
      },
      {
        speaker: 'B',
        jp: 'たのしそうですね。わたしは なにか ___2___ いきましょうか。',
        id: 'Kelihatannya seru ya. Mau saya bawakan sesuatu?',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、リンゴジュースか コーラを もって きて ください。',
        id: 'Kalau begitu, tolong bawakan jus apel atau kola.',
      },
      {
        speaker: 'B',
        jp: 'わかりました。どようびが とても ___3___ です。',
        id: 'Mengerti. Saya sangat menantikan hari Sabtu.',
      },
    ],
    answers: ['つくったり', 'もって', 'たのしみ'],
    distractors: ['つくって', 'かって', 'たのしい'],
    exp: '1. Pola menyebutkan beberapa contoh kegiatan adalah "～たり ～たり します", sehingga pasangannya つくったり. 2. "Membawa pergi (ke rumah A)" adalah もって いきます, sehingga jawabannya もって. 3. "Menantikan (sesuatu yang akan datang)" dalam bahasa Jepang adalah たのしみ です (bukan たのしい yang berarti menyenangkan).',
    level: 'hard',
  },
  {
    title: 'Meminta Rekomendasi Menu Makan Siang di Kantin',
    lines: [
      {
        speaker: 'A',
        jp: 'この しょくどうの メニューの ___1___、なにが いちばん おいしいですか。',
        id: 'Di antara menu di kantin ini, apa yang paling enak?',
      },
      {
        speaker: 'B',
        jp: 'やきざかなていしょくが いちばん にんきが ありますよ。',
        id: 'Paket nasi ikan bakar yang paling populer, lho.',
      },
      {
        speaker: 'A',
        jp: 'へえ、さかなは どんな さかなですか。',
        id: 'Wah, ikannya ikan apa?',
      },
      {
        speaker: 'B',
        jp: 'きょうは さけです。あたたかい みそしると ごはんも ___2___ いますよ。',
        id: 'Hari ini salmon. Sup miso hangat dan nasinya juga sudah termasuk, lho.',
      },
      {
        speaker: 'A',
        jp: 'おいしそうですね！じゃあ、きょうは ___3___ します。',
        id: 'Kelihatannya enak ya! Kalau begitu, hari ini saya pilih itu saja.',
      },
      {
        speaker: 'B',
        jp: 'わたしも おなじ ものに します。あちらの せきに すわりましょう。',
        id: 'Saya juga pilih yang sama. Ayo duduk di kursi sebelah sana.',
      },
    ],
    answers: ['なかで', 'ついて', 'それに'],
    distractors: ['うえで', 'はいって', 'それを'],
    exp: '1. Pola superlatif "di antara ..." menggunakan の なかで. 2. Menyatakan sudah termasuk dalam paket menu memakai ついて います. 3. Memutuskan pilihan "saya pilih itu" menggunakan pola ～にします: それに します.',
    level: 'hard',
  },
  {
    title: 'Menghangatkan Sup yang Sudah Dingin',
    lines: [
      {
        speaker: 'A',
        jp: 'あ、この スープ、もう ___1___ なって しまいましたね。',
        id: 'Oh, sup ini sudah terlanjur menjadi dingin ya.',
      },
      {
        speaker: 'B',
        jp: 'ほんとうですね。ちょっと ながく はなしすぎました。',
        id: 'Benar juga. Kita mengobrol terlalu lama.',
      },
      {
        speaker: 'A',
        jp: 'だいどころで また ___2___ しましょうか。',
        id: 'Mau saya hangatkan lagi di dapur?',
      },
      {
        speaker: 'B',
        jp: 'すみません、おねがいします。でも、おさらが あつく なりますから、きを ___3___ ください。',
        id: 'Maaf merepotkan, tolong ya. Tapi mangkuknya nanti jadi panas, jadi harap hati-hati.',
      },
      {
        speaker: 'A',
        jp: 'はい、ありがとう。さんぷんくらい まって いて ください。',
        id: 'Ya, terima kasih. Tolong tunggu sekitar tiga menit ya.',
      },
      {
        speaker: 'B',
        jp: 'あたたかい スープの ほうが おいしいですものね。',
        id: 'Sup yang hangat memang lebih enak ya.',
      },
    ],
    answers: ['つめたく', 'あたたかく', 'つけて'],
    distractors: ['つめたい', 'あたたかい', 'きいて'],
    exp: '1. Pola perubahan keadaan "menjadi dingin" mengubah kata sifat-i つめたい menjadi bentuk-く + なります: つめたく なって. 2. Pola "membuat jadi hangat" mengubah あたたかい menjadi あたたかく + します. 3. Ungkapan "berhati-hati" adalah きを つける, bentuk permintaannya きを つけて ください.',
    level: 'hard',
  },
  {
    title: 'Membagi Pembayaran Setelah Makan Malam Bersama',
    lines: [
      {
        speaker: 'A',
        jp: 'ごちそうさまでした！きょうの りょうりは どれも とても ___1___ ですね。',
        id: 'Terima kasih atas makanannya! Masakan hari ini semuanya enak sekali ya.',
      },
      {
        speaker: 'B',
        jp: 'ほんとうに！とくに とりにくと やさいの いためものが さいこうでした。',
        id: 'Benar sekali! Terutama tumis ayam dan sayurnya luar biasa.',
      },
      {
        speaker: 'A',
        jp: 'おかいけいは ___2___ いくらですか。',
        id: 'Tagihannya semuanya berapa?',
      },
      {
        speaker: 'B',
        jp: 'えーと、にせんよんひゃくえん ですから、ひとり せんにひゃくえん です。',
        id: 'Mmm, karena 2.400 yen, jadi satu orang 1.200 yen.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、わたしが いま せんにひゃくえん ___3___。',
        id: 'Kalau begitu, sekarang saya berikan 1.200 yen ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、ありがとう。まとめて レジで はらって きますね。',
        id: 'Ya, terima kasih. Biar saya bayar sekaligus di kasir ya.',
      },
    ],
    answers: ['おいしかった', 'ぜんぶで', 'だします'],
    distractors: ['おいしい', 'みんなで', 'もらいます'],
    exp: '1. Karena sudah selesai makan (ごちそうさまでした), pujian rasa memakai bentuk lampau おいしかった. 2. Menanyakan total keseluruhan harga menggunakan ぜんぶで (semuanya/total). 3. Memberikan/mengeluarkan bagian uang untuk patungan memakai だします.',
    level: 'hard',
  },
  {
    title: 'Merencanakan Piknik dengan Bekal Buatan Sendiri',
    lines: [
      {
        speaker: 'A',
        jp: 'にちようびの てんきは はれ だそうですよ。こうえんへ いきませんか。',
        id: 'Katanya cuaca hari Minggu cerah lho. Mau pergi ke taman?',
      },
      {
        speaker: 'B',
        jp: 'いいですね！おひるは じぶんで おべんとうを つくって ___1___ いきましょう。',
        id: 'Bagus sekali! Untuk makan siang, ayo buat bekal sendiri lalu bawa ke sana.',
      },
      {
        speaker: 'A',
        jp: 'さんせい です。わたしは たまごサンドと フルーツを ___2___ つもりです。',
        id: 'Setuju. Saya berencana membuat roti lapis telur dan menyiapkan buah.',
      },
      {
        speaker: 'B',
        jp: 'じゃあ、わたしは おにぎりと からあげを つくりますね。',
        id: 'Kalau begitu, saya akan membuat onigiri dan ayam goreng karaage ya.',
      },
      {
        speaker: 'A',
        jp: 'のみものは どう しましょうか。こうえんの ちかくで ___3___ いいですか。',
        id: 'Bagaimana dengan minumannya? Bagaimana kalau beli di dekat taman saja?',
      },
      {
        speaker: 'B',
        jp: 'ええ、おもく なりませんから、その ほうが いいですね。',
        id: 'Ya, supaya tidak berat, begitu lebih baik.',
      },
    ],
    answers: ['もって', 'つくる', 'かっても'],
    distractors: ['もつ', 'つくって', 'かわないで'],
    exp: '1. Pola "membawa pergi" adalah bentuk-て + いきます: もって いきましょう. 2. Pola rencana "berencana untuk ..." menggunakan bentuk kamus + つもりです: つくる つもりです. 3. Bertanya "bolehkah/bagaimana kalau beli ..." memakai bentuk-て + も いいですか: かっても.',
    level: 'hard',
  },
];
