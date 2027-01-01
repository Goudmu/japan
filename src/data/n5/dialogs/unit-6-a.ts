import type { QuizDialogRaw } from '@/data/dialogs/types';

export const N5_DIALOGS_UNIT_6_A: QuizDialogRaw[] = [
  {
    title: 'Pergi ke Stasiun dengan Sepeda',
    lines: [
      {
        speaker: 'A',
        jp: '毎日、駅までどうやって行きますか。',
        id: 'Setiap hari, kamu pergi ke stasiun naik apa?',
      },
      {
        speaker: 'B',
        jp: '___1___で行きます。早いですから。',
        id: 'Saya pergi naik sepeda. Karena cepat.',
      },
      {
        speaker: 'A',
        jp: 'うちから駅まで何分ぐらい___2___か。',
        id: 'Dari rumah ke stasiun kira-kira memakan waktu berapa menit?',
      },
      {
        speaker: 'B',
        jp: '十分ぐらいです。',
        id: 'Kira-kira sepuluh menit.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。自転車はどこに___3___か。',
        id: 'Enak ya. Sepedanya diletakkan di mana?',
      },
      {
        speaker: 'B',
        jp: '駅前に置きます。',
        id: 'Saya letakkan di depan stasiun.',
      },
    ],
    answers: ['自転車', 'かかります', '置きます'],
    distractors: ['自動車', 'なります', '乗ります'],
    exp: '1. 自転車 (じてんしゃ) berarti sepeda, cocok dengan konteks kalimat kelima. 2. かかります digunakan untuk menyatakan durasi waktu yang dibutuhkan. 3. 置きます (おきます) berarti meletakkan/memarkirkan sepeda di tempat tertentu.',
    level: 'easy',
  },
  {
    title: 'Membeli Tiket Kereta di Mesin',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、___1___はどこで買いますか。',
        id: 'Permisi, tiket dibeli di mana ya?',
      },
      {
        speaker: 'B',
        jp: 'あの機械で買います。どこまで行きますか。',
        id: 'Dibeli di mesin itu. Anda mau pergi sampai mana?',
      },
      {
        speaker: 'A',
        jp: '新宿まで行きます。___2___ですか。',
        id: 'Saya mau ke Shinjuku. Berapa harganya?',
      },
      {
        speaker: 'B',
        jp: '二百円です。お金を___3___ください。',
        id: 'Dua ratus yen. Silakan masukkan uangnya.',
      },
      {
        speaker: 'A',
        jp: '分かりました。ありがとうございます。',
        id: 'Baik, saya mengerti. Terima kasih.',
      },
      {
        speaker: 'B',
        jp: 'いいえ、どういたしまして。',
        id: 'Tidak masalah, sama-sama.',
      },
    ],
    answers: ['切符', 'いくら', '入れて'],
    distractors: ['切手', 'いくつ', '出して'],
    exp: '1. 切符 (きっぷ) berarti tiket transportasi (berbeda dengan 切手/perangko). 2. いくら digunakan untuk menanyakan harga. 3. 入れてください berarti silakan masukkan (uang ke mesin).',
    level: 'easy',
  },
  {
    title: 'Menanyakan Letak Bank',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、この近くに___1___はありますか。',
        id: 'Permisi, apakah di dekat sini ada bank?',
      },
      {
        speaker: 'B',
        jp: 'はい、駅の___2___にありますよ。',
        id: 'Ya, ada di sebelah stasiun.',
      },
      {
        speaker: 'A',
        jp: '駅の東口ですか、西口ですか。',
        id: 'Di pintu keluar timur stasiun atau pintu keluar barat?',
      },
      {
        speaker: 'B',
        jp: '___3___です。大きい建物ですから、すぐ分かりますよ。',
        id: 'Di pintu keluar timur. Karena gedungnya besar, Anda akan langsung tahu.',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。行ってみます。',
        id: 'Terima kasih. Saya akan coba pergi ke sana.',
      },
      {
        speaker: 'B',
        jp: '気をつけて。',
        id: 'Hati-hati di jalan.',
      },
    ],
    answers: ['銀行', '隣', '東口'],
    distractors: ['病院', '中', '入り口'],
    exp: '1. 銀行 (ぎんこう) berarti bank. 2. 隣 (となり) berarti sebelah/di samping. 3. 東口 (ひがしぐち) berarti pintu keluar timur, menjawab pilihan antara 東口 dan 西口.',
    level: 'easy',
  },
  {
    title: 'Naik Bus ke Universitas',
    lines: [
      {
        speaker: 'A',
        jp: '田中さんは毎朝___1___で大学へ行きますか。',
        id: 'Tanaka, apakah kamu setiap pagi pergi ke universitas naik bus?',
      },
      {
        speaker: 'B',
        jp: 'はい、七番のバスに___2___。',
        id: 'Ya, saya naik bus nomor tujuh.',
      },
      {
        speaker: 'A',
        jp: 'バス停はどこにありますか。',
        id: 'Halte busnya ada di mana?',
      },
      {
        speaker: 'B',
        jp: '郵便局の___3___にあります。',
        id: 'Ada di depan kantor pos.',
      },
      {
        speaker: 'A',
        jp: '便利ですね。私もあした乗ってみます。',
        id: 'Praktis ya. Besok saya juga akan coba naik.',
      },
      {
        speaker: 'B',
        jp: 'ええ、とても便利ですよ。',
        id: 'Ya, sangat praktis lho.',
      },
    ],
    answers: ['バス', '乗ります', '前'],
    distractors: ['タクシー', '降ります', '上'],
    exp: '1. バス (bus) sesuai dengan topik halte dan bus nomor tujuh pada kalimat berikutnya. 2. 乗ります (のります) berarti naik kendaraan, berpasangan dengan partikel に. 3. 前 (まえ) berarti di depan (kantor pos).',
    level: 'easy',
  },
  {
    title: 'Mencari Pos Polisi di Dekat Stasiun',
    lines: [
      {
        speaker: 'A',
        jp: 'あのう、___1___はどこにありますか。',
        id: 'Permisi, pos polisi ada di mana ya?',
      },
      {
        speaker: 'B',
        jp: 'この道をまっすぐ___2___ください。',
        id: 'Silakan jalan lurus menyusuri jalan ini.',
      },
      {
        speaker: 'A',
        jp: 'まっすぐですね。遠いですか。',
        id: 'Lurus ya. Apakah jauh?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、すぐ___3___ですよ。コンビニの隣です。',
        id: 'Tidak, sangat dekat kok. Di sebelah minimarket.',
      },
      {
        speaker: 'A',
        jp: '分かりました。助かりました。',
        id: 'Saya mengerti. Sangat terbantu.',
      },
      {
        speaker: 'B',
        jp: 'どういたしまして。',
        id: 'Sama-sama.',
      },
    ],
    answers: ['交番', '行って', '近く'],
    distractors: ['公園', '来て', '遠く'],
    exp: '1. 交番 (こうばん) berarti pos polisi. 2. まっすぐ行ってください berarti silakan pergi lurus. 3. 近く (ちかく) berarti dekat, menjawab pertanyaan apakah tempatnya jauh (遠いですか) dengan jawaban negatif いいえ.',
    level: 'easy',
  },
  {
    title: 'Berangkat ke Bandara dengan Kereta',
    lines: [
      {
        speaker: 'A',
        jp: 'あした、___1___で北海道へ行きます。',
        id: 'Besok saya akan pergi ke Hokkaido naik pesawat.',
      },
      {
        speaker: 'B',
        jp: 'いいですね！___2___までどうやって行きますか。',
        id: 'Seru ya! Kamu pergi ke bandara naik apa?',
      },
      {
        speaker: 'A',
        jp: '電車で行きます。一時ごろ着きます。',
        id: 'Saya pergi naik kereta. Sekitar jam satu sampai.',
      },
      {
        speaker: 'B',
        jp: '電車の___3___はもう買いましたか。',
        id: 'Apakah tiket keretanya sudah dibeli?',
      },
      {
        speaker: 'A',
        jp: 'はい、きのう買いました。',
        id: 'Ya, kemarin sudah saya beli.',
      },
      {
        speaker: 'B',
        jp: '楽しい旅行になりますように。',
        id: 'Semoga perjalanannya menyenangkan.',
      },
    ],
    answers: ['飛行機', '空港', '切符'],
    distractors: ['新幹線', '駅', '地図'],
    exp: '1. 飛行機 (ひこうき) berarti pesawat terbang. 2. 空港 (くうこう) berarti bandara, tempat naik pesawat. 3. 切符 (きっぷ) berarti tiket kereta.',
    level: 'easy',
  },
  {
    title: 'Meletakkan Tas di Atas Meja Hotel',
    lines: [
      {
        speaker: 'A',
        jp: 'きれいな___1___ですね。部屋も広いです。',
        id: 'Hotel yang bersih ya. Kamarnya juga luas.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。かばんはどこに置きましょうか。',
        id: 'Betul. Tasnya mau kita letakkan di mana?',
      },
      {
        speaker: 'A',
        jp: 'テーブルの___2___に置いてください。',
        id: 'Tolong letakkan di atas meja.',
      },
      {
        speaker: 'B',
        jp: 'はい。あ、ルームキーはどこですか。',
        id: 'Baik. Oh, kunci kamarnya di mana?',
      },
      {
        speaker: 'A',
        jp: 'ポケットの___3___にありますよ。',
        id: 'Ada di dalam saku kok.',
      },
      {
        speaker: 'B',
        jp: 'よかった。安心しました。',
        id: 'Syukurlah. Saya jadi lega.',
      },
    ],
    answers: ['ホテル', '上', '中'],
    distractors: ['デパート', '下', '外'],
    exp: '1. ホテル berarti hotel, sesuai dengan konteks kamar (部屋) dan kunci kamar (ルームキー). 2. 上 (うえ) berarti di atas (meja). 3. 中 (なか) berarti di dalam (saku).',
    level: 'easy',
  },
  {
    title: 'Belok Kanan di Persimpangan Pertama',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、図書館へはどう行きますか。',
        id: 'Permisi, bagaimana cara pergi ke perpustakaan?',
      },
      {
        speaker: 'B',
        jp: 'あの___1___を右へ曲がってください。',
        id: 'Silakan belok kanan di persimpangan itu.',
      },
      {
        speaker: 'A',
        jp: '右ですね。それからどうしますか。',
        id: 'Ke kanan ya. Setelah itu bagaimana?',
      },
      {
        speaker: 'B',
        jp: 'すこし歩くと、___2___に大きい公園が見えます。',
        id: 'Kalau berjalan sedikit, di sebelah kiri akan terlihat taman besar.',
      },
      {
        speaker: 'A',
        jp: '図書館はその公園の___3___ですか。',
        id: 'Apakah perpustakaannya di sebelah taman itu?',
      },
      {
        speaker: 'B',
        jp: 'はい、そうです。白い建物です。',
        id: 'Ya, betul. Gedung berwarna putih.',
      },
    ],
    answers: ['交差点', '左', '隣'],
    distractors: ['橋', '前', '後ろ'],
    exp: '1. 交差点 (こうさてん) berarti persimpangan jalan, tempat untuk belok (曲がる). 2. 左 (ひだり) berarti sebelah kiri. 3. 隣 (となり) berarti di sebelah bangunan/tempat lain.',
    level: 'easy',
  },
  {
    title: 'Naik Taksi Menuju Hotel saat Hujan',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、東京ホテルまで___1___。',
        id: 'Permisi, tolong antar ke Hotel Tokyo.',
      },
      {
        speaker: 'B',
        jp: 'かしこまりました。荷物が多いですね。トランクに___2___ましょうか。',
        id: 'Baik. Barangnya banyak ya. Mau saya masukkan ke bagasi?',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。ホテルまで何分ぐらいかかりますか。',
        id: 'Terima kasih. Kira-kira berapa menit sampai hotel?',
      },
      {
        speaker: 'B',
        jp: '道がすいていますから、十分ぐらいで___3___ますよ。',
        id: 'Karena jalannya lengang, kira-kira sepuluh menit akan sampai.',
      },
      {
        speaker: 'A',
        jp: 'それはよかったです。雨の日なのでタクシーが助かります。',
        id: 'Syukurlah. Karena hari hujan, naik taksi sangat membantu.',
      },
      {
        speaker: 'B',
        jp: 'ええ、安全運転で行きますね。',
        id: 'Ya, saya akan menyetir dengan aman.',
      },
    ],
    answers: ['お願いします', '入れ', '着き'],
    distractors: ['すみません', '出し', '歩き'],
    exp: '1. ～までお願いします adalah ungkapan standar untuk menyebutkan tujuan kepada sopir taksi. 2. 入れましょうか (いれましょうか) berarti "mau saya masukkan?". 3. 着きます (つきます) berarti tiba/sampai.',
    level: 'easy',
  },
  {
    title: 'Mencari Pintu Keluar Selatan Stasiun',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、___1___はどこですか。',
        id: 'Permisi, pintu keluar selatan di mana ya?',
      },
      {
        speaker: 'B',
        jp: 'あの階段を___2___て、左へ行ってください。',
        id: 'Silakan turun tangga itu, lalu pergi ke kiri.',
      },
      {
        speaker: 'A',
        jp: '分かりました。南口の前にバス停はありますか。',
        id: 'Saya mengerti. Apakah di depan pintu selatan ada halte bus?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、バス停は___3___のほうにありますよ。',
        id: 'Tidak, halte busnya ada di arah pintu keluar utara.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。教えてくれてありがとうございます。',
        id: 'Begitu ya. Terima kasih sudah memberi tahu.',
      },
      {
        speaker: 'B',
        jp: 'どういたしまして。',
        id: 'Sama-sama.',
      },
    ],
    answers: ['南口', '降り', '北口'],
    distractors: ['東口', '登り', '出口'],
    exp: '1. 南口 (みなみぐち) berarti pintu keluar selatan, selaras dengan kalimat ketiga. 2. 降りて (おりて) berarti menuruni tangga. 3. 北口 (きたぐち) berarti pintu keluar utara, sebagai lawan arah dari pintu selatan.',
    level: 'easy',
  },
  {
    title: 'Naik Subway ke Pusat Kota',
    lines: [
      {
        speaker: 'A',
        jp: 'これから___1___で渋谷へ行きます。',
        id: 'Sebentar lagi saya akan pergi ke Shibuya naik kereta bawah tanah.',
      },
      {
        speaker: 'B',
        jp: 'いいですね。どの___2___に乗りますか。',
        id: 'Enak ya. Kamu naik kereta yang mana?',
      },
      {
        speaker: 'A',
        jp: '銀座線に乗ります。三つ目の駅で___3___ます。',
        id: 'Saya naik jalur Ginza. Saya turun di stasiun ketiga.',
      },
      {
        speaker: 'B',
        jp: '分かりやすいですね。私も今度乗ってみます。',
        id: 'Mudah dipahami ya. Lain kali saya juga mau coba naik.',
      },
      {
        speaker: 'A',
        jp: '雨が降ってもぬれませんから、とても便利ですよ。',
        id: 'Meskipun hujan tidak kehujanan, jadi sangat praktis lho.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。いってらっしゃい。',
        id: 'Betul juga. Hati-hati di jalan.',
      },
    ],
    answers: ['地下鉄', '電車', '降り'],
    distractors: ['飛行機', 'バス', '乗り'],
    exp: '1. 地下鉄 (ちかてつ) berarti kereta bawah tanah (subway), sesuai dengan jalur Ginza dan tidak kehujanan. 2. 電車 (でんしゃ) berarti kereta. 3. 降ります (おります) berarti turun dari kendaraan, berpasangan dengan partikel で untuk tempat turun.',
    level: 'easy',
  },
  {
    title: 'Mengirim Surat di Kantor Pos',
    lines: [
      {
        speaker: 'A',
        jp: 'これから___1___へ行って、手紙を出します。',
        id: 'Sebentar lagi saya mau pergi ke kantor pos untuk mengirim surat.',
      },
      {
        speaker: 'B',
        jp: 'いいですね。___2___はもう買いましたか。',
        id: 'Bagus ya. Apakah perangkonya sudah dibeli?',
      },
      {
        speaker: 'A',
        jp: 'いいえ、あそこで買います。郵便局は何時まで___3___いますか。',
        id: 'Belum, saya beli di sana. Kantor pos buka sampai jam berapa?',
      },
      {
        speaker: 'B',
        jp: '五時まで開いていますよ。',
        id: 'Buka sampai jam lima lho.',
      },
      {
        speaker: 'A',
        jp: '今四時ですから、急いで行きます。',
        id: 'Karena sekarang jam empat, saya pergi cepat-cepat.',
      },
      {
        speaker: 'B',
        jp: 'はい、気をつけて行ってきてください。',
        id: 'Ya, hati-hati di jalan ya.',
      },
    ],
    answers: ['郵便局', '切手', '開いて'],
    distractors: ['図書館', '切符', '閉まって'],
    exp: '1. 郵便局 (ゆうびんきょく) berarti kantor pos, tempat mengirim surat. 2. 切手 (きって) berarti perangko untuk mengirim surat. 3. 開いています (あいています) berarti sedang buka, cocok dengan jawaban B.',
    level: 'easy',
  },
  {
    title: 'Mencari Tas di Sekitar Bangku Stasiun',
    lines: [
      {
        speaker: 'A',
        jp: 'あれ、私の小さいかばんが___1___。',
        id: 'Lho, tas kecil saya tidak ada.',
      },
      {
        speaker: 'B',
        jp: 'いすの___2___を見てみてください。',
        id: 'Coba lihat di bawah kursi.',
      },
      {
        speaker: 'A',
        jp: 'あ、ないですね。どこでしょう。',
        id: 'Oh, tidak ada ya. Di mana ya?',
      },
      {
        speaker: 'B',
        jp: 'ちょっと待ってください。いすの___3___にありましたよ！',
        id: 'Tunggu sebentar. Ada di belakang kursi lho!',
      },
      {
        speaker: 'A',
        jp: '本当だ！見つけてくれてありがとうございます。',
        id: 'Benar! Terima kasih sudah menemukannya.',
      },
      {
        speaker: 'B',
        jp: 'よかったですね。電車が来ますから、急ぎましょう。',
        id: 'Syukurlah. Keretanya mau datang, ayo cepat.',
      },
    ],
    answers: ['ありません', '下', '後ろ'],
    distractors: ['いません', '上', '前'],
    exp: '1. ありません digunakan untuk menyatakan ketiadaan benda mati (かばん), bukan いません. 2. 下 (した) berarti di bawah (kursi). 3. 後ろ (うしろ) berarti di belakang (kursi).',
    level: 'easy',
  },
  {
    title: 'Transit Kereta di Stasiun Besar',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、この電車は東京駅に___1___か。',
        id: 'Permisi, apakah kereta ini berhenti di Stasiun Tokyo?',
      },
      {
        speaker: 'B',
        jp: 'はい、止まりますよ。東京駅からどこかへ行きますか。',
        id: 'Ya, berhenti kok. Dari Stasiun Tokyo mau pergi ke suatu tempat?',
      },
      {
        speaker: 'A',
        jp: 'ええ、そこから新幹線に___2___つもりです。',
        id: 'Ya, dari sana saya berencana pindah ke Shinkansen.',
      },
      {
        speaker: 'B',
        jp: 'そうですか。東京駅は広いですから、___3___を見て歩いたほうがいいですよ。',
        id: 'Begitu ya. Karena Stasiun Tokyo luas, sebaiknya berjalan sambil melihat peta.',
      },
      {
        speaker: 'A',
        jp: '分かりました。気をつけて行きます。',
        id: 'Saya mengerti. Saya akan pergi dengan hati-hati.',
      },
      {
        speaker: 'B',
        jp: 'よい旅を。',
        id: 'Selamat menikmati perjalanan.',
      },
    ],
    answers: ['止まります', '乗り換える', '地図'],
    distractors: ['走ります', '降りる', '切符'],
    exp: '1. 止まります (とまります) berarti berhenti di stasiun. 2. 乗り換える (のりかえる) berarti transit/pindah kendaraan, diikuti つもりです (berencana). 3. 地図 (ちず) berarti peta, agar tidak tersesat di stasiun yang luas.',
    level: 'medium',
  },
  {
    title: 'Menyeberangi Jembatan Menuju Kantor Pos',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、郵便局へ行く___1___を教えていただけませんか。',
        id: 'Permisi, bisakah Anda memberi tahu jalan menuju kantor pos?',
      },
      {
        speaker: 'B',
        jp: 'この道をまっすぐ行って、大きい橋を___2___ください。',
        id: 'Jalan lurus menyusuri jalan ini, lalu silakan seberangi jembatan besar.',
      },
      {
        speaker: 'A',
        jp: '橋を渡ってから、どちらへ行きますか。',
        id: 'Setelah menyeberangi jembatan, pergi ke arah mana?',
      },
      {
        speaker: 'B',
        jp: '二つ目の角を左へ___3___と、右側に郵便局があります。',
        id: 'Kalau belok kiri di tikungan kedua, di sebelah kanan ada kantor pos.',
      },
      {
        speaker: 'A',
        jp: '歩いて何分ぐらいかかりますか。',
        id: 'Kalau jalan kaki kira-kira memakan waktu berapa menit?',
      },
      {
        speaker: 'B',
        jp: '七分ぐらいですよ。すぐ分かります。',
        id: 'Kira-kira tujuh menit. Anda akan langsung tahu.',
      },
    ],
    answers: ['道', '渡って', '曲がる'],
    distractors: ['駅', '歩いて', '止まる'],
    exp: '1. 道 (みち) berarti jalan. 2. 橋を渡って (はしをわたって) berarti menyeberangi jembatan. 3. 角を左へ曲がると berarti "jika belok kiri di tikungan", menggunakan bentuk kamus sebelum と.',
    level: 'medium',
  },
  {
    title: 'Membandingkan Kereta dan Bus ke Bandara',
    lines: [
      {
        speaker: 'A',
        jp: '空港まで電車とバスと、どちら___1___早いですか。',
        id: 'Ke bandara, antara kereta dan bus mana yang lebih cepat?',
      },
      {
        speaker: 'B',
        jp: '電車のほうが早いですよ。バスは道がこむことがありますから。',
        id: 'Kereta lebih cepat lho. Karena kalau bus, jalannya kadang macet.',
      },
      {
        speaker: 'A',
        jp: 'なるほど。でも、荷物が重いので、___2___のが大変ですね。',
        id: 'Begitu ya. Tapi karena barangnya berat, berjalan kaki jadi repot ya.',
      },
      {
        speaker: 'B',
        jp: 'リムジンバスならホテルの前から乗る___3___ができますよ。',
        id: 'Kalau bus limusin, Anda bisa naik dari depan hotel lho.',
      },
      {
        speaker: 'A',
        jp: 'それは便利ですね！じゃあ、バスで行きます。',
        id: 'Itu praktis sekali! Kalau begitu, saya pergi naik bus saja.',
      },
      {
        speaker: 'B',
        jp: 'ええ、早めに出発したほうがいいですよ。',
        id: 'Ya, sebaiknya berangkat lebih awal ya.',
      },
    ],
    answers: ['のほうが', '歩く', 'こと'],
    distractors: ['より', '走る', 'もの'],
    exp: '1. どちらのほうが digunakan untuk menanyakan perbandingan dua hal. 2. 歩くのが大変 (berjalan kaki itu berat/repot) menggunakan kata kerja bentuk kamus sebelum のが. 3. ～ことができます adalah pola untuk menyatakan kemampuan/bisa melakukan sesuatu.',
    level: 'medium',
  },
  {
    title: 'Arah Mata Angin di Peta Kota',
    lines: [
      {
        speaker: 'A',
        jp: 'この地図を見ると、海は町の___1___にありますね。',
        id: 'Kalau melihat peta ini, lautnya ada di sebelah selatan kota ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、そして山は___2___のほうにあります。',
        id: 'Ya, lalu gunungnya ada di arah utara.',
      },
      {
        speaker: 'A',
        jp: 'じゃあ、私たちが泊まるホテルはどこですか。',
        id: 'Kalau begitu, hotel tempat kita menginap di mana?',
      },
      {
        speaker: 'B',
        jp: '駅から___3___へ十分ぐらい歩いたところです。',
        id: 'Di tempat sekitar sepuluh menit berjalan kaki ke arah barat dari stasiun.',
      },
      {
        speaker: 'A',
        jp: '駅の西側ですね。夕日がきれいそうです。',
        id: 'Di sisi barat stasiun ya. Matahari terbenamnya sepertinya indah.',
      },
      {
        speaker: 'B',
        jp: 'ええ、とても静かでいい場所ですよ。',
        id: 'Ya, tempatnya sangat tenang dan bagus lho.',
      },
    ],
    answers: ['南', '北', '西'],
    distractors: ['東', '右', '左'],
    exp: '1. 南 (みなみ) berarti selatan. 2. 北 (きた) berarti utara, berlawanan dengan selatan. 3. 西 (にし) berarti barat, sesuai dengan penegasan 駅の西側 (sisi barat stasiun) pada kalimat kelima.',
    level: 'medium',
  },
  {
    title: 'Check-in di Resepsionis Hotel',
    lines: [
      {
        speaker: 'A',
        jp: 'いらっしゃいませ。ご予約のお名前を___1___。',
        id: 'Selamat datang. Mohon sebutkan nama pemesanan Anda.',
      },
      {
        speaker: 'B',
        jp: '山田です。二泊で予約しました。',
        id: 'Saya Yamada. Saya memesan untuk dua malam.',
      },
      {
        speaker: 'A',
        jp: '山田様ですね。お部屋は五階の502号室です。エレベーターはフロントの___2___にあります。',
        id: 'Atas nama Yamada ya. Kamar Anda di lantai lima nomor 502. Lift ada di sebelah kanan resepsionis.',
      },
      {
        speaker: 'B',
        jp: '分かりました。朝ごはんはどこで食べますか。',
        id: 'Saya mengerti. Sarapannya makan di mana?',
      },
      {
        speaker: 'A',
        jp: '一階のレストランです。七時から九時まで___3___ことができます。',
        id: 'Di restoran lantai satu. Anda bisa makan dari jam tujuh sampai jam sembilan.',
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。',
        id: 'Terima kasih.',
      },
    ],
    answers: ['お願いします', '右', '食べる'],
    distractors: ['ください', '上', '飲む'],
    exp: '1. お名前をお願いします adalah ungkapan sopan untuk meminta nama tamu. 2. 右 (みぎ) berarti sebelah kanan (resepsionis). 3. 食べることができます menggunakan bentuk kamus 食べる sebelum ことができます.',
    level: 'medium',
  },
  {
    title: 'Bertanya di Pos Polisi Karena Tersesat',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、ちょっと道に___1___しまいました。',
        id: 'Permisi, saya sedikit tersesat.',
      },
      {
        speaker: 'B',
        jp: 'どちらへ行きたいですか。地図を見ましょう。',
        id: 'Anda mau pergi ke mana? Mari kita lihat petanya.',
      },
      {
        speaker: 'A',
        jp: 'さくら銀行へ行きたいんですが、この近くにありますか。',
        id: 'Saya mau ke Bank Sakura, apakah ada di dekat sini?',
      },
      {
        speaker: 'B',
        jp: 'はい、この通りを___2___行って、三つ目の信号を右へ曲がってください。',
        id: 'Ya, jalan lurus menyusuri jalan ini, lalu belok kanan di lampu merah ketiga.',
      },
      {
        speaker: 'A',
        jp: '三つ目の信号ですね。銀行はその___3___にありますか。',
        id: 'Lampu merah ketiga ya. Apakah banknya ada di sudut/tikungan itu?',
      },
      {
        speaker: 'B',
        jp: 'ええ、白いビルの隣ですよ。',
        id: 'Ya, di sebelah gedung putih itu.',
      },
    ],
    answers: ['迷って', 'まっすぐ', '角'],
    distractors: ['困って', 'ゆっくり', '橋'],
    exp: '1. 道に迷ってしまいました (みちにまよってしまいました) berarti tersesat di jalan. 2. まっすぐ行って berarti pergi lurus. 3. 角 (かど) berarti sudut/tikungan jalan.',
    level: 'medium',
  },
  {
    title: 'Mengambil Uang di ATM Bank',
    lines: [
      {
        speaker: 'A',
        jp: 'すみません、銀行は何時に___1___ますか。',
        id: 'Permisi, bank tutup jam berapa ya?',
      },
      {
        speaker: 'B',
        jp: '窓口は三時に閉まりますが、ATMは九時まで使えますよ。',
        id: 'Loketnya tutup jam tiga, tapi ATM bisa dipakai sampai jam sembilan lho.',
      },
      {
        speaker: 'A',
        jp: 'よかった！今から銀行でお金を___2___たいです。',
        id: 'Syukurlah! Sekarang saya mau mengambil uang di bank.',
      },
      {
        speaker: 'B',
        jp: '駅の___3___にもATMがありますから、そこが近いですよ。',
        id: 'Di dalam stasiun juga ada ATM, jadi di sana lebih dekat lho.',
      },
      {
        speaker: 'A',
        jp: '本当ですか。じゃあ、駅のATMを使います。',
        id: 'Benarkah? Kalau begitu, saya pakai ATM stasiun saja.',
      },
      {
        speaker: 'B',
        jp: 'はい、改札のすぐそばにありますよ。',
        id: 'Ya, ada tepat di dekat gerbang tiket.',
      },
    ],
    answers: ['閉まり', '出し', '中'],
    distractors: ['開き', '入れ', '外'],
    exp: '1. 閉まります (しまります) berarti tutup, cocok dengan jawaban B tentang jam tutup loket. 2. お金を出す (おかねをだす) di sini bermakna mengeluarkan/mengambil uang dari ATM. 3. 中 (なか) berarti di dalam (stasiun).',
    level: 'medium',
  },
  {
    title: 'Naik Subway Saat Jam Sibuk',
    lines: [
      {
        speaker: 'A',
        jp: '朝の地下鉄はいつも___1___いますね。',
        id: 'Kereta bawah tanah di pagi hari selalu penuh/padat ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、八時ごろは本当に人が多いです。',
        id: 'Ya, sekitar jam delapan orangnya benar-benar banyak.',
      },
      {
        speaker: 'A',
        jp: 'だから、私は毎日三十分早くうちを___2___ことにしています。',
        id: 'Makanya, setiap hari saya membiasakan keluar rumah 30 menit lebih awal.',
      },
      {
        speaker: 'B',
        jp: 'それはいいですね。早い時間なら___3___ことができますか。',
        id: 'Itu bagus ya. Kalau jam lebih awal, apakah bisa duduk?',
      },
      {
        speaker: 'A',
        jp: 'はい、たいてい座れますよ。本も読めます。',
        id: 'Ya, biasanya bisa duduk kok. Bisa baca buku juga.',
      },
      {
        speaker: 'B',
        jp: '私もあしたから早起きしてみます。',
        id: 'Saya juga mau coba bangun pagi mulai besok.',
      },
    ],
    answers: ['こんで', '出る', '座る'],
    distractors: ['すいて', '入る', '立つ'],
    exp: '1. こんでいます (混んでいます) berarti padat/ramai. 2. うちを出る (うちをでる) berarti keluar/berangkat dari rumah. 3. 座る (すわる) berarti duduk, cocok dengan jawaban たいてい座れます (biasanya bisa duduk).',
    level: 'medium',
  },
  {
    title: 'Menyewa Sepeda untuk Berkeliling Kota',
    lines: [
      {
        speaker: 'A',
        jp: 'この町を観光するのに、___1___を借りたいです。',
        id: 'Untuk jalan-jalan wisata di kota ini, saya ingin menyewa sepeda.',
      },
      {
        speaker: 'B',
        jp: '駅の近くにレンタサイクルの店がありますよ。一日五百円です。',
        id: 'Di dekat stasiun ada toko sewa sepeda lho. Sehari lima ratus yen.',
      },
      {
        speaker: 'A',
        jp: '安いですね！どこかおすすめのコースはありますか。',
        id: 'Murah ya! Apakah ada rute yang direkomendasikan?',
      },
      {
        speaker: 'B',
        jp: '川のそばを___2___へ走ると、きれいな公園に着きますよ。',
        id: 'Kalau bersepeda ke arah timur di tepi sungai, akan sampai di taman yang indah lho.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。天気もいいし、とても気持ちよさそうです。',
        id: 'Bagus ya. Cuacanya juga cerah, sepertinya sangat menyegarkan.',
      },
      {
        speaker: 'B',
        jp: 'でも、夕方は風が___3___なりますから、上着を持っていってくださいね。',
        id: 'Tapi sore hari anginnya menjadi dingin, jadi bawalah jaket ya.',
      },
    ],
    answers: ['自転車', '東', '冷たく'],
    distractors: ['自動車', '南', '暖かく'],
    exp: '1. 自転車 (じてんしゃ) berarti sepeda, sesuai dengan toko レンタサイクル (rental sepeda). 2. 東 (ひがし) berarti arah timur. 3. 冷たく (つめたく) adalah bentuk kata sifat-i + なります untuk menyatakan angin menjadi dingin.',
    level: 'medium',
  },
  {
    title: 'Berangkat Pagi ke Bandara dengan Taksi',
    lines: [
      {
        speaker: 'A',
        jp: 'あしたの飛行機は朝八時に___1___ます。',
        id: 'Pesawat besok berangkat jam delapan pagi.',
      },
      {
        speaker: 'B',
        jp: '早いですね。何時までに空港へ___2___なりませんか。',
        id: 'Pagi sekali ya. Harus pergi ke bandara paling lambat jam berapa?',
      },
      {
        speaker: 'A',
        jp: '七時前には着きたいです。だから、六時にタクシーを予約しました。',
        id: 'Saya ingin sampai sebelum jam tujuh. Makanya saya memesan taksi jam enam.',
      },
      {
        speaker: 'B',
        jp: 'タクシーなら重い荷物があっても___3___ですね。',
        id: 'Kalau naik taksi, meskipun ada barang berat tetap praktis ya.',
      },
      {
        speaker: 'A',
        jp: 'ええ、忘れ物がないように、今夜じゅんびします。',
        id: 'Ya, supaya tidak ada barang yang tertinggal, saya bersiap malam ini.',
      },
      {
        speaker: 'B',
        jp: '気をつけて行ってきてくださいね。',
        id: 'Hati-hati di jalan ya.',
      },
    ],
    answers: ['出発し', '行かなければ', '便利'],
    distractors: ['到着し', '行かなくて', '大変'],
    exp: '1. 出発します (しゅっぱつします) berarti berangkat. 2. ～なければなりません adalah pola untuk menyatakan keharusan ("harus pergi"). 3. 便利 (べんり) berarti praktis/nyaman, cocok dengan konteks membawa barang berat naik taksi.',
    level: 'medium',
  },
];
