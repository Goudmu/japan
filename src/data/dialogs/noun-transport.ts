import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_TRANSPORT: QuizDialogRaw[] = [
  {
    title: 'Berangkat ke Kantor',
    lines: [
      { speaker: 'A', jp: '山田さんは 毎日 家から 何 ___1___ 会社へ 行きますか。', id: 'Yamada-san setiap hari dari rumah pergi ke perusahaan naik apa?' },
      { speaker: 'B', jp: '___2___ に 乗って 行きます。三十分ぐらい かかります。', id: 'Saya pergi naik kereta listrik. Butuh sekitar 30 menit.' },
      { speaker: 'A', jp: '朝の 電車は 混んで いますか。', id: 'Apakah kereta pagi ramai?' },
      { speaker: 'B', jp: 'はい、八時ごろは とても 混んで いますから、少し 早く 家を 出ます。', id: 'Ya, sekitar jam 8 sangat penuh, jadi saya keluar rumah agak cepat.' },
      { speaker: 'A', jp: '駅の ___3___ に 会社が ありますか。', id: 'Apakah perusahaannya ada di dekat stasiun?' },
      { speaker: 'B', jp: 'ええ、駅から 歩いて 五分なので 便利です。', id: 'Ya, jalan kaki 5 menit dari stasiun jadi praktis.' }
    ],
    answers: ['で', '電車', '近く'],
    distractors: ['に', '船'],
    exp: '(1) 何で = dengan (transportasi) apa. (2) 電車 (でんしゃ) = kereta listrik (sesuai 駅). (3) 駅の近くに = di dekat stasiun.',
    level: 'hard',
  },
  {
    title: 'Menunjukkan Arah ke Rumah Sakit',
    lines: [
      { speaker: 'A', jp: 'すみません、この 近くに 大きい 病院は ありますか。', id: 'Permisi, apakah ada rumah sakit besar di dekat sini?' },
      { speaker: 'B', jp: 'はい、ありますよ。まず 次の 交差点を ___1___ に 曲がって ください。', id: 'Ya, ada lho. Pertama tolong belok kanan di persimpangan berikutnya.' },
      { speaker: 'A', jp: '次の 交差点を 右ですね。それから ___2___ 行きますか。', id: 'Belok kanan di persimpangan berikutnya ya. Lalu jalan lurus?' },
      { speaker: 'B', jp: 'ええ、三百メートルぐらい 真っ直ぐ 歩くと、大きい 銀行が 見えます。', id: 'Ya, setelah jalan lurus sekitar 300 meter, akan terlihat bank besar.' },
      { speaker: 'A', jp: '病院は 銀行の 近くですか。', id: 'Apakah rumah sakitnya dekat bank?' },
      { speaker: 'B', jp: 'はい、銀行の すぐ ___3___ に ありますよ。', id: 'Ya, ada tepat di sebelah bank lho.' }
    ],
    answers: ['右', '真っ直ぐ', '隣'],
    distractors: ['後ろ', 'ゆっくり'],
    exp: '(1) 右に曲がる = belok kanan. (2) 真っ直ぐ行く = jalan lurus. (3) 銀行の隣に = di sebelah bank.',
    level: 'medium',
  },
  {
    title: 'Naik Bus ke Bandara',
    lines: [
      { speaker: 'A', jp: '明日 空港 ___1___ 何で 行きますか。バスで 行きますか。', id: 'Besok pergi ke bandara naik apa? Naik bus?' },
      { speaker: 'B', jp: 'はい、リムジンバスに 乗ります。荷物も 大きいですから。', id: 'Ya, saya naik bus bandara. Soalnya barang bawaan juga besar.' },
      { speaker: 'A', jp: 'タクシーは どうですか。もっと 速いですよ。', id: 'Bagaimana dengan taksi? Lebih cepat lho.' },
      { speaker: 'B', jp: 'タクシーは 速いですが、ちょっと ___2___ ですから。バスなら 二千円です。', id: 'Taksi cepat sih, tapi agak mahal. Kalau bus 2.000 yen.' },
      { speaker: 'A', jp: 'そうですね。バスは 空港の どこで ___3___ ますか。', id: 'Benar juga. Busnya turun di mana di bandara?' },
      { speaker: 'B', jp: '第二ターミナルの 前で 降ります。', id: 'Turun di depan Terminal 2.' }
    ],
    answers: ['まで', '高い', '降り'],
    distractors: ['から', '安い'],
    exp: '(1) 空港まで = sampai ke bandara. (2) 高い (たかい) = mahal (kontras dengan 速いですが). (3) 降ります = turun kendaraan.',
    level: 'medium',
  },
  {
    title: 'Pesawat & Kereta Bawah Tanah',
    lines: [
      { speaker: 'A', jp: '田中さんは 北海道へ ___1___ で 行った ことが ありますか。', id: 'Apakah Tanaka-san pernah pergi ke Hokkaido naik pesawat?' },
      { speaker: 'B', jp: 'はい、去年の 冬に 行きました。東京から 一時間半で 着いて、とても ___2___ でした。', id: 'Ya, pergi musim dingin tahun lalu. Dari Tokyo sampai dalam 1,5 jam, sangat praktis.' },
      { speaker: 'A', jp: '速いですね！ 北海道の 中は どうやって 移動しましたか。', id: 'Cepat ya! Di dalam Hokkaido berpindah dengan cara apa?' },
      { speaker: 'B', jp: '札幌では 地下鉄や バスに 乗りましたよ。', id: 'Di Sapporo saya naik kereta bawah tanah dan bus lho.' },
      { speaker: 'A', jp: 'そうですか。東京の ___3___ は 路線が 多くて 少し 難しいですね。', id: 'Begitu ya. Kereta bawah tanah Tokyo jalurnya banyak sehingga agak sulit ya.' },
      { speaker: 'B', jp: 'そうですね。でも、なれると とても 便利ですよ。', id: 'Benar juga. Tapi kalau sudah terbiasa, sangat praktis lho.' }
    ],
    answers: ['飛行機', '便利', '地下鉄'],
    distractors: ['橋', '不便'],
    exp: '(1) 飛行機 (ひこうき) = pesawat terbang. (2) 便利 (べんり) = praktis. (3) 地下鉄 (ちかてつ) = kereta bawah tanah.',
    level: 'hard',
  },
  {
    title: 'Mencari Letak Benda di Ruangan',
    lines: [
      { speaker: 'A', jp: 'すみません、日本語の 辞書を 使いませんか。どこに ありますか。', id: 'Permisi, boleh saya pakai kamus bahasa Jepang? Ada di mana?' },
      { speaker: 'B', jp: '私の 辞書は その 本棚の ___1___ に ありますよ。どうぞ 使って ください。', id: 'Kamus saya ada di dalam rak buku itu lho. Silakan pakai.' },
      { speaker: 'A', jp: 'あ、本当だ！ 見つけました。椅子の ___2___ には ノートと かばんも ありますね。', id: 'Ah, benar! Sudah ketemu. Di bawah kursi ada buku catatan dan tas juga ya.' },
      { speaker: 'B', jp: 'ありがとう、それも 私の です。これから 帰りますか。', id: 'Terima kasih, itu juga punya saya. Mau pulang sekarang?' },
      { speaker: 'A', jp: 'はい。___3___ は 雨が 降って いますから、気をつけて 帰りましょう。', id: 'Ya. Di luar sedang turun hujan, jadi ayo pulang dengan hati-hati.' },
      { speaker: 'B', jp: 'ええ、かさを わすれないで くださいね。また 明日！', id: 'Ya, jangan lupa payungnya ya. Sampai besok!' }
    ],
    answers: ['中', '下', '外'],
    distractors: ['北', '東'],
    exp: '(1) 本棚の中に = di dalam rak buku. (2) 椅子の下に = di bawah kursi. (3) 外 (そと) = di luar (sedang hujan).',
    level: 'easy',
  },
  {
    title: 'Pergi ke Sekolah Naik Sepeda',
    lines: [
      { speaker: 'A', jp: 'リナさんは 毎日 どうやって 学校へ 来ますか。', id: 'Rina-san setiap hari datang ke sekolah naik apa?' },
      { speaker: 'B', jp: '私は いつも ___1___ で 来ます。家から 十五分ぐらいです。', id: 'Saya selalu datang naik sepeda. Dari rumah sekitar 15 menit.' },
      { speaker: 'A', jp: 'いいですね！ 運動にも なりますし、お金も かかりませんね。', id: 'Bagus ya! Jadi olahraga juga, dan tidak keluar uang ya.' },
      { speaker: 'B', jp: 'はい。でも、___2___ の 日は 危ないので、バスに 乗ります。', id: 'Ya. Tapi saat hari hujan berbahaya, jadi saya naik bus.' },
      { speaker: 'A', jp: '学校の 前の 駐輪場に 自転車を ___3___ んですか。', id: 'Apakah memarkir sepeda di tempat parkir sepeda depan sekolah?' },
      { speaker: 'B', jp: 'ええ、すぐ そこなので とても 便利です。', id: 'Ya, tepat di sana jadi sangat praktis.' }
    ],
    answers: ['自転車', '雨', '止める'],
    distractors: ['飛行機', '降りる'],
    exp: '(1) 自転車 (じてんしゃ) = sepeda (dikonfirmasi kalimat ke-5). (2) 雨の日 = hari hujan. (3) 自転車を止める = memarkir sepeda.',
    level: 'hard',
  },
  {
    title: 'Pindah Jalur Kereta di Stasiun',
    lines: [
      { speaker: 'A', jp: 'すみません、渋谷へ 行きたいんですが、この 電車は 渋谷に ___1___ ますか。', id: 'Permisi, saya ingin pergi ke Shibuya, apakah kereta ini berhenti di Shibuya?' },
      { speaker: 'B', jp: 'いいえ、これは 急行なので 止まりませんよ。', id: 'Tidak, karena ini kereta ekspres jadi tidak berhenti lho.' },
      { speaker: 'A', jp: 'そうですか。じゃあ、どこで ___2___ た ほうが いいですか。', id: 'Begitu ya. Kalau begitu, sebaiknya turun di mana?' },
      { speaker: 'B', jp: '次の 新宿駅で 降りて、山手線に 乗り換えて ください。', id: 'Tolong turun di Stasiun Shinjuku berikutnya, lalu pindah ke Jalur Yamanote.' },
      { speaker: 'A', jp: '新宿で ___3___ ですね。親切に 教えて くださって ありがとうございます。', id: 'Pindah kereta di Shinjuku ya. Terima kasih sudah memberi tahu dengan ramah.' },
      { speaker: 'B', jp: 'いいえ、どういたしまして。気をつけて 行って くださいね。', id: 'Tidak apa-apa, sama-sama. Hati-hati di jalan ya.' }
    ],
    answers: ['止まり', '降り', '乗り換え'],
    distractors: ['曲がり', '乗り'],
    exp: '(1) 電車が止まります = kereta berhenti. (2) 降りたほうがいい = sebaiknya turun. (3) 乗り換え (のりかえ) = pindah kereta/transit.',
    level: 'hard',
  },
  {
    title: 'Naik Kapal ke Pulau',
    lines: [
      { speaker: 'A', jp: '夏休みに 伊豆の 島へ 旅行する つもりです。', id: 'Libur musim panas saya berencana berwisata ke pulau di Izu.' },
      { speaker: 'B', jp: 'いいですね！ 島までは 何で ___1___ ますか。', id: 'Bagus ya! Sampai pulau pergi naik apa?' },
      { speaker: 'A', jp: '港から 大きい ___2___ に 乗って 行きます。二時間ぐらい かかります。', id: 'Dari pelabuhan pergi naik kapal besar. Butuh sekitar 2 jam.' },
      { speaker: 'B', jp: '海の上は 風が 気持ちいいでしょうね！', id: 'Di atas laut anginnya pasti segar sekali ya!' },
      { speaker: 'A', jp: 'はい、天気さえ よければ 富士山も ___3___ そうですよ。', id: 'Ya, asal cuacanya bagus katanya Gunung Fuji juga terlihat lho.' },
      { speaker: 'B', jp: 'それは すてきですね！ 写真を たくさん とって きて ください。', id: 'Itu indah sekali ya! Tolong ambil banyak foto ya.' }
    ],
    answers: ['行き', '船', '見える'],
    distractors: ['バス', '聞こえる'],
    exp: '(1) 行きます = pergi. (2) 船 (ふね) = kapal (sesuai 港 = pelabuhan & 海の上). (3) 見えるそうです = katanya terlihat.',
    level: 'hard',
  },
  {
    title: 'Menyetir Mobil ke Gunung',
    lines: [
      { speaker: 'A', jp: '山田さんは ___1___ の 運転が できますか。', id: 'Apakah Yamada-san bisa menyetir mobil?' },
      { speaker: 'B', jp: 'はい、去年の 夏に 免許を 取りました。', id: 'Ya, musim panas tahun lalu saya mendapat SIM.' },
      { speaker: 'A', jp: 'すごいですね！ よく ドライブへ 行きますか。', id: 'Hebat ya! Apakah sering pergi jalan-jalan naik mobil?' },
      { speaker: 'B', jp: 'ええ、週末に レンタカーを ___2___、友達と 山へ 行きます。', id: 'Ya, akhir pekan saya menyewa mobil rental lalu pergi ke gunung bersama teman.' },
      { speaker: 'A', jp: '楽しそうですね！ 運転する 時は ___3___ に 気をつけて ください。', id: 'Kelihatannya seru ya! Saat menyetir tolong hati-hati terhadap kecelakaan ya.' },
      { speaker: 'B', jp: 'はい、ありがとうございます。ゆっくり 安全に 運転します。', id: 'Ya, terima kasih. Saya akan menyetir pelan-pelan dan aman.' }
    ],
    answers: ['車', '借りて', '事故'],
    distractors: ['電車', '貸して'],
    exp: '(1) 車の運転 = menyetir mobil. (2) 借りて = menyewa/meminjam. (3) 事故 (じこ) = kecelakaan lalu lintas.',
    level: 'medium',
  },
  {
    title: 'Arah Mata Angin di Peta',
    lines: [
      { speaker: 'A', jp: '日本の ___1___ を 見て います。北海道は 日本の 一番 上ですね。', id: 'Saya sedang melihat peta Jepang. Hokkaido paling atas di Jepang ya.' },
      { speaker: 'B', jp: 'はい、北海道は 日本の 一番 ___2___ に あります。冬は とても 寒いですよ。', id: 'Ya, Hokkaido ada di paling utara Jepang. Musim dingin sangat dingin lho.' },
      { speaker: 'A', jp: 'じゃあ、沖縄は 一番 ___3___ ですね。', id: 'Kalau begitu, Okinawa paling selatan ya.' },
      { speaker: 'B', jp: 'そうです。沖縄は 一年中 暖かくて、海が きれいですよ。', id: 'Benar. Okinawa hangat sepanjang tahun dan lautnya indah lho.' },
      { speaker: 'A', jp: '東京は 東の ほうに あるんですね。よく 分かりました。', id: 'Tokyo ada di bagian timur ya. Saya jadi paham.' },
      { speaker: 'B', jp: 'よかったですね。こんど 日本の いろいろな 町へ 行って みて ください。', id: 'Syukurlah. Lain kali cobalah pergi ke berbagai kota di Jepang.' }
    ],
    answers: ['地図', '北', '南'],
    distractors: ['写真', '西'],
    exp: '(1) 地図 (ちず) = peta. (2) 北 (きた) = utara (Hokkaido). (3) 南 (みなみ) = selatan (Okinawa).',
    level: 'medium',
  },
  {
    title: 'Posisi Orang dalam Foto',
    lines: [
      { speaker: 'A', jp: 'この クラス写真、とても いいですね！ 山田さんは どこですか。', id: 'Foto kelas ini bagus sekali ya! Yamada-san di mana?' },
      { speaker: 'B', jp: '私は 一番 ___1___ の 列の 真ん中に 立って いますよ。', id: 'Saya berdiri di tengah barisan paling belakang lho.' },
      { speaker: 'A', jp: 'あ、分かりました！ 先生は どこに いますか。', id: 'Ah, ketemu! Sensei ada di mana?' },
      { speaker: 'B', jp: '先生は 一番 ___2___ に 座って います。眼鏡を かけた 人です。', id: 'Sensei duduk di paling depan. Orang yang memakai kacamata.' },
      { speaker: 'A', jp: '先生と 田中さんの ___3___ に いるのは だれですか。', id: 'Yang berada di antara Sensei dan Tanaka-san itu siapa?' },
      { speaker: 'B', jp: 'ああ、それは 新しい 友だちの スミスさんですよ。', id: 'Oh, itu teman baru, Smith-san lho.' }
    ],
    answers: ['後ろ', '前', '間'],
    distractors: ['中', '上'],
    exp: '(1) 一番後ろの列 = barisan paling belakang. (2) 一番前 = paling depan. (3) ～の間 (あいだ) = di antara.',
    level: 'easy',
  },
  {
    title: 'Naik Shinkansen ke Osaka',
    lines: [
      { speaker: 'A', jp: '来週、仕事で 東京から 大阪へ 出張します。', id: 'Minggu depan saya dinas dari Tokyo ke Osaka karena pekerjaan.' },
      { speaker: 'B', jp: 'そうですか。大阪まで ___1___ で 行きますか。', id: 'Begitu ya. Pergi ke Osaka naik Shinkansen?' },
      { speaker: 'A', jp: 'はい、二時間半ぐらいで 着きますから、とても ___2___ ですよ。', id: 'Ya, karena sampai dalam sekitar 2,5 jam, sangat cepat lho.' },
      { speaker: 'B', jp: '切符は もう 買いましたか。', id: 'Apakah tiketnya sudah dibeli?' },
      { speaker: 'A', jp: 'はい、窓側の 席を 予約しました。途中で 富士山が ___3___ と いいですね。', id: 'Ya, saya memesan kursi dekat jendela. Semoga di tengah jalan Gunung Fuji terlihat ya.' },
      { speaker: 'B', jp: 'ええ、天気が いいと いいですね。出張、がんばって ください。', id: 'Ya, semoga cuacanya bagus ya. Semangat untuk dinasnya.' }
    ],
    answers: ['新幹線', '速い', '見える'],
    distractors: ['自転車', '遅い'],
    exp: '(1) 新幹線 (しんかんせん) = kereta cepat Shinkansen. (2) 速い (はやい) = cepat (kecepatan). (3) 見えるといいですね = semoga terlihat.',
    level: 'hard',
  },
  {
    title: 'Aturan Parkir di Depan Toko',
    lines: [
      { speaker: 'A', jp: 'あ、あの 店に 寄りたいです。ここに 車を 止めても ___1___ ですか。', id: 'Ah, saya ingin mampir ke toko itu. Bolehkah memarkir mobil di sini?' },
      { speaker: 'B', jp: 'いいえ、あそこに 標識が ありますよ。ここは 止めては ___2___。', id: 'Tidak, di sana ada rambu lho. Di sini tidak boleh parkir.' },
      { speaker: 'A', jp: '本当ですね、気づきませんでした。近くに 駐車場は ありますか。', id: 'Benar juga, saya tidak sadar. Apakah ada tempat parkir di dekat sini?' },
      { speaker: 'B', jp: 'ええ、店の ___3___ に 無料の 駐車場が ありますよ。', id: 'Ya, di belakang toko ada tempat parkir gratis lho.' },
      { speaker: 'A', jp: 'ありがとう！ じゃあ、そっちへ 回りますね。', id: 'Terima kasih! Kalau begitu saya memutar ke sana ya.' },
      { speaker: 'B', jp: 'はい、気をつけて 運転して くださいね。', id: 'Ya, tolong menyetir dengan hati-hati ya.' }
    ],
    answers: ['いい', 'いけません', '後ろ'],
    distractors: ['だめ', 'ください'],
    exp: '(1) ～てもいいですか = bolehkah ...? (2) Larangan memakai ～てはいけません. (3) 店の後ろに = di belakang toko.',
    level: 'hard',
  },
  {
    title: 'Menunggu Teman di Pintu Keluar Barat',
    lines: [
      { speaker: 'A', jp: 'もしもし、田中さん？ 今 もう 駅に ___1___ ましたよ。', id: 'Halo, Tanaka-san? Sekarang saya sudah sampai di stasiun lho.' },
      { speaker: 'B', jp: 'あ、ごめんなさい！ 私は あと 五分で 着きます。今 どちらに いますか。', id: 'Ah, maaf! Saya sampai 5 menit lagi. Sekarang berada di sebelah mana?' },
      { speaker: 'A', jp: '___2___ の 本屋の 前に いますよ。', id: 'Saya ada di depan toko buku di Pintu Barat lho.' },
      { speaker: 'B', jp: '分かりました。東口じゃ なくて、西口ですね。', id: 'Mengerti. Bukan Pintu Timur, tapi Pintu Barat ya.' },
      { speaker: 'A', jp: 'はい、ここで ゆっくり ___3___ いますから、急がなくても いいですよ。', id: 'Ya, saya menunggu dengan santai di sini, jadi tidak perlu terburu-buru kok.' },
      { speaker: 'B', jp: 'ありがとうございます。すぐ 行きますから、もう少し 待って いて ください。', id: 'Terima kasih. Saya segera ke sana, jadi tolong tunggu sebentar lagi ya.' }
    ],
    answers: ['着き', '西口', '待って'],
    distractors: ['東口', '歩いて'],
    exp: '(1) 駅に着きました = sudah tiba di stasiun. (2) 西口 (にしぐち) = Pintu Keluar Barat (dikonfirmasi pembicara B). (3) 待っています = sedang menunggu.',
    level: 'hard',
  },
  {
    title: 'Halte Bus di Depan Sekolah',
    lines: [
      { speaker: 'A', jp: 'すみません、図書館へ 行く ___1___ は ここから 出ますか。', id: 'Permisi, apakah bus yang menuju perpustakaan berangkat dari sini?' },
      { speaker: 'B', jp: 'いいえ、ここは 駅へ 行く バス停ですよ。', id: 'Tidak, ini halte bus yang menuju stasiun lho.' },
      { speaker: 'A', jp: 'そうですか。図書館行きの バス停は どこですか。', id: 'Begitu ya. Halte bus jurusan perpustakaan di mana?' },
      { speaker: 'B', jp: 'この 道を 渡って、___2___ の 側に ありますよ。', id: 'Menyeberangi jalan ini, ada di sisi seberang (lawan) lho.' },
      { speaker: 'A', jp: 'あ、あそこの 青い 看板ですね！ 次の バスは あと 何分 ___3___ 来ますか。', id: 'Ah, papan biru di sana ya! Bus berikutnya datang sekitar berapa menit lagi?' },
      { speaker: 'B', jp: 'あと 十分ぐらいで 来ると 思いますよ。', id: 'Menurut saya sekitar 10 menit lagi akan datang kok.' }
    ],
    answers: ['バス', '向こう', 'で'],
    distractors: ['タクシー', 'に'],
    exp: '(1) バス = bus (sesuai バス停). (2) 向こうの側 = sisi seberang. (3) Durasi sampai kejadian terjadi memakai で (何分で来ますか).',
    level: 'medium',
  }
];
