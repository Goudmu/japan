import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_TRANSPORT_PART2: QuizDialogRaw[] = [
  {
    title: 'Naik Taksi saat Hujan Deras',
    lines: [
      { speaker: 'A', jp: '外は 強い 雨が 降って いますね。どうやって 帰りますか。', id: 'Di luar sedang turun hujan deras ya. Bagaimana cara pulangnya?' },
      { speaker: 'B', jp: 'かさも ありませんから、___1___ で 帰りましょう。', id: 'Karena tidak punya payung juga, ayo pulang naik taksi.' },
      { speaker: 'A', jp: 'いいですね。駅の ___2___ に タクシー乗り場が ありますよ。', id: 'Bagus ya. Di depan stasiun ada pangkalan taksi lho.' },
      { speaker: 'B', jp: 'あ、見えました！ すみません、さくらホテルまで お願いします。', id: 'Ah, kelihatan! Permisi, tolong antar ke Hotel Sakura.' },
      { speaker: 'A', jp: 'ホテルは 次の 角を ___3___ に 曲がった ところに ありますよ。', id: 'Hotelnya ada di tempat setelah belok kiri di sudut berikutnya lho.' },
      { speaker: 'B', jp: 'すぐ 着きますね。タクシーに 乗って よかったです。', id: 'Sebentar lagi sampai ya. Untung kita naik taksi.' }
    ],
    answers: ['タクシー', '前', '左'],
    distractors: ['自転車', '後ろ'],
    exp: '(1) タクシー = taksi (sesuai kalimat berikutnya タクシー乗り場). (2) 駅の前に = di depan stasiun. (3) 左に曲がる = belok kiri.',
    level: 'medium',
  },
  {
    title: 'Mencari Kunci di Atas dan Bawah Meja',
    lines: [
      { speaker: 'A', jp: 'あれ、車の かぎが ありません。どこに おきましたか。', id: 'Lho, kunci mobil tidak ada. Tadi ditaruh di mana ya?' },
      { speaker: 'B', jp: 'さっき テーブルの ___1___ に ありましたよ。見て みて ください。', id: 'Tadi ada di atas meja lho. Coba lihat.' },
      { speaker: 'A', jp: 'テーブルの 上には 新聞しか ありませんよ。', id: 'Di atas meja cuma ada koran lho.' },
      { speaker: 'B', jp: 'じゃあ、おちたのかも しれません。テーブルの ___2___ を 見て ください。', id: 'Kalau begitu, mungkin jatuh. Tolong lihat di bawah meja.' },
      { speaker: 'A', jp: 'あ！ ありました！ いすの ___3___ の ところに おちて いました。', id: 'Ah! Ketemu! Jatuh di bagian samping kursi.' },
      { speaker: 'B', jp: 'よかったですね。すぐ 出かけられますね。', id: 'Syukurlah. Kita bisa segera berangkat ya.' }
    ],
    answers: ['上', '下', '横'],
    distractors: ['北', '外'],
    exp: '(1) テーブルの上に = di atas meja (dikonfirmasi kalimat ke-3). (2) テーブルの下 = di bawah meja (karena diduga jatuh). (3) いすの横 = di samping kursi.',
    level: 'easy',
  },
  {
    title: 'Menanyakan Arah ke Kantor Pos',
    lines: [
      { speaker: 'A', jp: 'すみません、この 近くに 郵便局は ありますか。', id: 'Permisi, apakah ada kantor pos di dekat sini?' },
      { speaker: 'B', jp: 'はい、ありますよ。この 道を まっすぐ 行って、一つ目の 角を ___1___ に 曲がって ください。', id: 'Ya, ada lho. Jalan lurus di jalan ini, lalu tolong belok kiri di sudut pertama.' },
      { speaker: 'A', jp: '一つ目の 角を 左ですね。それから どのぐらい 歩きますか。', id: 'Sudut pertama belok kiri ya. Setelah itu jalan kaki sekitar berapa lama?' },
      { speaker: 'B', jp: '二分ぐらい 歩くと、大きい 公園が あります。郵便局は 公園の ___2___ です。', id: 'Kalau berjalan sekitar dua menit, ada taman besar. Kantor pos ada di sebelah taman.' },
      { speaker: 'A', jp: '分かりやすいですね。郵便局の ___3___ に ポストも ありますか。', id: 'Mudah dipahami ya. Apakah di depan kantor pos ada kotak pos juga?' },
      { speaker: 'B', jp: 'はい、赤い ポストが 二つ ありますから、すぐ 分かりますよ。', id: 'Ya, ada dua kotak pos merah, jadi langsung kelihatan kok.' }
    ],
    answers: ['左', '隣', '前'],
    distractors: ['中', '南'],
    exp: '(1) 左 (ひだり) = kiri (dikonfirmasi kalimat ke-3). (2) 公園の隣 = di sebelah taman. (3) 郵便局の前に = di depan kantor pos.',
    level: 'easy',
  },
  {
    title: 'Pulang Kampung Naik Pesawat',
    lines: [
      { speaker: 'A', jp: '冬休みに 国へ 帰りますか。', id: 'Apakah saat libur musim dingin pulang ke negara asal?' },
      { speaker: 'B', jp: 'はい、来週の 金曜日に ___1___ で 帰ります。', id: 'Ya, hari Jumat minggu depan saya pulang naik pesawat.' },
      { speaker: 'A', jp: 'いいですね。空港まで どうやって 行きますか。', id: 'Bagus ya. Bagaimana cara pergi ke bandara?' },
      { speaker: 'B', jp: '大きい 荷物が ありますから、駅から 速い ___2___ に 乗って 行きます。', id: 'Karena ada barang bawaan besar, dari stasiun saya naik kereta cepat.' },
      { speaker: 'A', jp: '空港は 町の ___3___ の ほうに ありますね。気をつけて 帰って ください。', id: 'Bandara ada di arah timur kota ya. Hati-hati saat pulang ya.' },
      { speaker: 'B', jp: 'ありがとうございます。おみやげを 買って きますね。', id: 'Terima kasih. Nanti saya belikan oleh-oleh ya.' }
    ],
    answers: ['飛行機', '電車', '東'],
    distractors: ['船', '上'],
    exp: '(1) 飛行機 (ひこうき) = pesawat terbang (sesuai 空港). (2) 電車 (でんしゃ) = kereta listrik (berangkat dari 駅). (3) 東 (ひがし) = timur.',
    level: 'medium',
  },
  {
    title: 'Mencari Kucing di Halaman Rumah',
    lines: [
      { speaker: 'A', jp: 'あれ、うちの ねこが へやに いませんよ。どこへ 行きましたか。', id: 'Lho, kucing kita tidak ada di kamar lho. Pergi ke mana ya?' },
      { speaker: 'B', jp: 'さっき 窓から ___1___ へ 出ましたよ。庭に いると 思います。', id: 'Tadi keluar ke luar lewat jendela lho. Menurut saya ada di halaman.' },
      { speaker: 'A', jp: '庭を 見ましたが、見えません。木の ___2___ に かくれて いるのかな。', id: 'Saya sudah lihat halaman, tapi tidak kelihatan. Jangan-jangan bersembunyi di belakang pohon ya.' },
      { speaker: 'B', jp: 'あ、本当だ！ 木の 後ろに しろい しっぽが 見えますよ。', id: 'Ah, benar! Di belakang pohon terlihat ekor putih lho.' },
      { speaker: 'A', jp: 'もう すぐ 暗く なりますから、家の ___3___ へ つれて 帰りましょう。', id: 'Sebentar lagi hari menjadi gelap, jadi ayo kita bawa masuk ke dalam rumah.' },
      { speaker: 'B', jp: 'ええ、おさかなを あげたら すぐ 来ますよ。', id: 'Ya, kalau dikasih ikan pasti langsung datang kok.' }
    ],
    answers: ['外', '後ろ', '中'],
    distractors: ['東', 'バス'],
    exp: '(1) 外へ出る = keluar ke luar ruangan. (2) 木の後ろ = di belakang pohon (dikonfirmasi pembicara B). (3) 家の中へ = ke dalam rumah.',
    level: 'easy',
  },
  {
    title: 'Memilih Tempat Duduk di Kereta',
    lines: [
      { speaker: 'A', jp: 'あ、この 電車は すいて いますね。どこに 座りましょうか。', id: 'Ah, kereta ini sepi ya. Ayo duduk di mana?' },
      { speaker: 'B', jp: '景色を 見たいですから、窓の ___1___ に 座りましょう。', id: 'Karena ingin melihat pemandangan, ayo duduk di samping jendela.' },
      { speaker: 'A', jp: 'いいですね。私は 田中さんの ___2___ に 座りますね。', id: 'Bagus ya. Saya duduk di sebelah Tanaka-san ya.' },
      { speaker: 'B', jp: 'あ、ちょっと 待って ください。山田さんも 一緒ですから、私と 山田さんの ___3___ に 座りませんか。', id: 'Ah, tunggu sebentar. Karena Yamada-san juga ikut, bagaimana kalau duduk di antara saya dan Yamada-san?' },
      { speaker: 'A', jp: 'そうですね、その ほうが 話しやすいですね。', id: 'Benar juga, dengan begitu lebih mudah mengobrol ya.' },
      { speaker: 'B', jp: 'はい、じゃあ ここに 座りましょう。', id: 'Ya, kalau begitu ayo duduk di sini.' }
    ],
    answers: ['横', '隣', '間'],
    distractors: ['下', '北'],
    exp: '(1) 窓の横 = di samping jendela. (2) ～の隣 = di sebelah seseorang. (3) AとBの間 (あいだ) = di antara A dan B.',
    level: 'easy',
  },
  {
    title: 'Berbelanja Naik Sepeda ke Supermarket',
    lines: [
      { speaker: 'A', jp: 'これから スーパーへ 買い物に 行きますが、何で 行きますか。', id: 'Sebentar lagi saya mau pergi belanja ke supermarket, pergi naik apa ya?' },
      { speaker: 'B', jp: '天気が いいですから、___1___ で 行ったら どうですか。', id: 'Karena cuacanya cerah, bagaimana kalau pergi naik sepeda?' },
      { speaker: 'A', jp: 'そうですね。新しい スーパーは 駅の ___2___ に ありますか。', id: 'Benar juga. Apakah supermarket baru ada di dekat stasiun?' },
      { speaker: 'B', jp: 'はい、駅の 北口から 自転車で 五分ぐらいですよ。', id: 'Ya, dari Pintu Utara stasiun naik sepeda sekitar lima menit lho.' },
      { speaker: 'A', jp: '入り口は 道の ___3___ 側ですか、左側ですか。', id: 'Pintu masuknya ada di sisi kanan jalan atau sisi kiri jalan?' },
      { speaker: 'B', jp: '右側ですよ。大きい 青い 看板が あります。', id: 'Di sisi kanan lho. Ada papan nama biru yang besar.' }
    ],
    answers: ['自転車', '近く', '右'],
    distractors: ['飛行機', '後ろ'],
    exp: '(1) 自転車 (じてんしゃ) = sepeda (dikonfirmasi kalimat ke-4). (2) 駅の近くに = di dekat stasiun. (3) 右側 (みぎがわ) = sisi kanan (pasangan 左側 dan dikonfirmasi B).',
    level: 'hard',
  },
  {
    title: 'Menyeberang Jembatan Menuju Selatan Kota',
    lines: [
      { speaker: 'A', jp: '週末に 家族と ___1___ で 新しい 公園へ 行きました。', id: 'Akhir pekan saya pergi ke taman baru bersama keluarga naik mobil.' },
      { speaker: 'B', jp: 'いいですね！ その 公園は 町の どの へんに ありますか。', id: 'Bagus ya! Taman itu berada di sekitar mana di kota?' },
      { speaker: 'A', jp: '大きい 川の ___2___ に あります。橋を 渡って すぐですよ。', id: 'Ada di sebelah selatan sungai besar. Begitu menyeberangi jembatan langsung sampai lho.' },
      { speaker: 'B', jp: '私の 家は 川の ___3___ に ありますから、ちょっと 遠いですね。', id: 'Rumah saya ada di sebelah utara sungai, jadi agak jauh ya.' },
      { speaker: 'A', jp: 'でも、車なら 二十分ぐらいで 着きますよ。駐車場も 広いです。', id: 'Tapi kalau naik mobil, sekitar 20 menit sudah sampai kok. Tempat parkirnya juga luas.' },
      { speaker: 'B', jp: 'そうですか。今度の日曜日に 行って みます！', id: 'Begitu ya. Hari Minggu nanti saya coba pergi!' }
    ],
    answers: ['車', '南', '北'],
    distractors: ['船', '中'],
    exp: '(1) 車 (くるま) = mobil (dikonfirmasi kalimat ke-5 車なら dan 駐車場). (2) 川の南 = sebelah selatan sungai. (3) 川の北 = sebelah utara sungai (berlawanan dengan selatan).',
    level: 'medium',
  },
  {
    title: 'Turun di Stasiun Kereta Bawah Tanah',
    lines: [
      { speaker: 'A', jp: 'すみません、美術館へ 行くには どの ___1___ に 乗れば いいですか。', id: 'Permisi, untuk pergi ke museum seni sebaiknya naik kereta bawah tanah yang mana?' },
      { speaker: 'B', jp: '緑の 線の 地下鉄に 乗って、三つ目の 駅で 降りて ください。', id: 'Tolong naik kereta bawah tanah jalur hijau, lalu turun di stasiun ketiga.' },
      { speaker: 'A', jp: '分かりました。駅の どの 出口から ___2___ へ 出ますか。', id: 'Mengerti. Keluar ke luar dari pintu keluar stasiun yang mana?' },
      { speaker: 'B', jp: '___3___ の 出口から 出て ください。すぐ 前に 美術館が 見えますよ。', id: 'Tolong keluar dari pintu keluar timur. Tepat di depannya akan terlihat museum seni lho.' },
      { speaker: 'A', jp: '東の 出口ですね。分かりやすく 教えて くださって ありがとうございます。', id: 'Pintu keluar timur ya. Terima kasih sudah menjelaskan dengan mudah dipahami.' },
      { speaker: 'B', jp: 'いいえ、楽しんで きて くださいね。', id: 'Sama-sama, selamat menikmati ya.' }
    ],
    answers: ['地下鉄', '外', '東'],
    distractors: ['タクシー', '下'],
    exp: '(1) 地下鉄 (ちかてつ) = kereta bawah tanah (dikonfirmasi kalimat ke-2). (2) 外へ出る = keluar ke bagian luar stasiun. (3) 東 (ひがし) = timur (dikonfirmasi kalimat ke-5).',
    level: 'medium',
  },
  {
    title: 'Meletakkan Tas di Dalam Loker',
    lines: [
      { speaker: 'A', jp: '荷物が 重いですね。駅の コインロッカーを 使いませんか。', id: 'Barang bawaannya berat ya. Bagaimana kalau kita pakai loker koin di stasiun?' },
      { speaker: 'B', jp: 'いいですね！ 大きい かばんは ロッカーの ___1___ に 入れましょう。', id: 'Bagus ya! Ayo masukkan tas besar ke dalam loker.' },
      { speaker: 'A', jp: '上の ロッカーは いっぱいですから、___2___ の ロッカーを 使いましょう。', id: 'Karena loker atas penuh, ayo pakai loker bawah.' },
      { speaker: 'B', jp: 'はい、かぎを かけました。この ロッカーは 売店の ___3___ に ありますね。', id: 'Ya, sudah saya kunci. Loker ini ada di sebelah kios ya.' },
      { speaker: 'A', jp: 'ええ、場所を おぼえて おきましょう。さあ、買い物に 行きましょう！', id: 'Ya, ayo kita ingat tempatnya. Nah, ayo pergi berbelanja!' },
      { speaker: 'B', jp: '荷物が なくなって、とても 歩きやすいですね。', id: 'Setelah tidak bawa barang, jadi sangat nyaman untuk berjalan ya.' }
    ],
    answers: ['中', '下', '隣'],
    distractors: ['外', '西'],
    exp: '(1) ロッカーの中に入れる = memasukkan ke dalam loker. (2) 下 (した) = bawah (lawan kata 上のロッカー). (3) 売店の隣 = di sebelah kios.',
    level: 'easy',
  },
  {
    title: 'Naik Kapal Feri Menyeberangi Teluk',
    lines: [
      { speaker: 'A', jp: '日曜日に 友だちと 港から ___1___ に 乗りました。', id: 'Hari Minggu saya naik kapal dari pelabuhan bersama teman.' },
      { speaker: 'B', jp: 'わあ、楽しそうですね！ どちらの ほうへ 行きましたか。', id: 'Wah, kelihatannya seru ya! Pergi ke arah mana?' },
      { speaker: 'A', jp: '港から ___2___ の ほうへ 三十分ぐらい 行って、小さい 町に 着きました。', id: 'Dari pelabuhan pergi ke arah barat sekitar tiga puluh menit, lalu tiba di kota kecil.' },
      { speaker: 'B', jp: '船の 中は にぎやかでしたか。', id: 'Apakah di dalam kapal ramai?' },
      { speaker: 'A', jp: 'はい、でも 私たちは 船の ___3___ の ほうに 立って、ずっと 海を 見て いました。', id: 'Ya, tapi kami berdiri di bagian depan kapal dan terus melihat laut.' },
      { speaker: 'B', jp: 'すてきですね。私も 今度 船に 乗って みたいです。', id: 'Indah sekali ya. Lain kali saya juga ingin mencoba naik kapal.' }
    ],
    answers: ['船', '西', '前'],
    distractors: ['電車', '下'],
    exp: '(1) 船 (ふね) = kapal (sesuai 港 dan kalimat ke-4 船の中). (2) 西 (にし) = barat. (3) 船の前 = bagian depan kapal.',
    level: 'medium',
  },
  {
    title: 'Mencari Toko Roti di Antara Bank dan Apotek',
    lines: [
      { speaker: 'A', jp: 'おいしい パン屋が あると 聞きましたが、どこに ありますか。', id: 'Saya dengar ada toko roti yang enak, ada di mana ya?' },
      { speaker: 'B', jp: '駅の 近くに ありますよ。銀行と 薬屋の ___1___ に ある 小さい 店です。', id: 'Ada di dekat stasiun lho. Toko kecil yang ada di antara bank dan apotek.' },
      { speaker: 'A', jp: '銀行と 薬屋ですね。駅を 出て、___2___ へ 歩きますか。', id: 'Bank dan apotek ya. Keluar dari stasiun lalu berjalan ke kiri?' },
      { speaker: 'B', jp: 'はい、左へ 三分ぐらい 歩くと、すぐ 見えますよ。', id: 'Ya, kalau berjalan ke kiri sekitar tiga menit, langsung terlihat kok.' },
      { speaker: 'A', jp: 'お店の ___3___ に 自転車を 止める 場所は ありますか。', id: 'Apakah di belakang toko ada tempat untuk memarkir sepeda?' },
      { speaker: 'B', jp: 'ええ、小さいですが ありますよ。ぜひ 行って みて ください。', id: 'Ya, meskipun kecil tapi ada lho. Silakan coba pergi ke sana.' }
    ],
    answers: ['間', '左', '後ろ'],
    distractors: ['上', '北'],
    exp: '(1) 銀行と薬屋の間 (あいだ) = di antara bank dan apotek. (2) 左 (ひだり) = kiri (dikonfirmasi pembicara B). (3) お店の後ろ = di belakang toko.',
    level: 'easy',
  },
  {
    title: 'Pergi ke Museum Naik Bus Kota',
    lines: [
      { speaker: 'A', jp: '明日、みんなで 町の 博物館へ 行きますね。何で 行きましょうか。', id: 'Besok kita semua pergi ke museum kota ya. Ayo pergi naik apa?' },
      { speaker: 'B', jp: '駅から 少し 遠いですから、五番の ___1___ に 乗って 行きましょう。', id: 'Karena agak jauh dari stasiun, ayo pergi naik bus nomor lima.' },
      { speaker: 'A', jp: 'いいですね。バスは 博物館の ___2___ で 止まりますか。', id: 'Bagus ya. Apakah bus berhenti di depan museum?' },
      { speaker: 'B', jp: 'はい、すぐ 前で 降りますから、ぜんぜん 歩かなくても いいですよ。', id: 'Ya, turun tepat di depannya, jadi tidak perlu jalan kaki sama sekali kok.' },
      { speaker: 'A', jp: '博物館の ___3___ に きれいな 喫茶店も ありますよね。', id: 'Di samping museum ada kafe yang bagus juga kan?' },
      { speaker: 'B', jp: 'ええ、見学の あとで そこで コーヒーを 飲みましょう！', id: 'Ya, setelah melihat-lihat ayo kita minum kopi di sana!' }
    ],
    answers: ['バス', '前', '横'],
    distractors: ['船', '中'],
    exp: '(1) バス = bus (dikonfirmasi kalimat ke-3). (2) 博物館の前 = di depan museum (dikonfirmasi kalimat ke-4). (3) 博物館の横 = di samping museum.',
    level: 'hard',
  },
  {
    title: 'Memarkir Mobil di Samping Rumah',
    lines: [
      { speaker: 'A', jp: '新しい ___1___ を 買ったんですね！ とても かっこいいですね。', id: 'Kamu membeli mobil baru ya! Keren sekali ya.' },
      { speaker: 'B', jp: 'ありがとうございます。家族みんなで 乗れる 大きい 車に しました。', id: 'Terima kasih. Saya memilih mobil besar yang bisa dinaiki seluruh keluarga.' },
      { speaker: 'A', jp: 'いつも 家の ___2___ に 止めて いますか。', id: 'Apakah selalu diparkir di samping rumah?' },
      { speaker: 'B', jp: 'はい、横の 駐車場に 止めて います。自転車も そこに あります。', id: 'Ya, saya parkir di tempat parkir samping. Sepeda juga ada di sana.' },
      { speaker: 'A', jp: '広いですね。大きい 荷物は 車の ___3___ に たくさん 入りますか。', id: 'Luas ya. Apakah barang bawaan besar bisa muat banyak di bagian belakang mobil?' },
      { speaker: 'B', jp: 'ええ、とても 広いですから、旅行の ときに 便利ですよ。', id: 'Ya, karena sangat luas, jadi praktis saat berwisata lho.' }
    ],
    answers: ['車', '横', '後ろ'],
    distractors: ['電車', '東'],
    exp: '(1) 車 (くるま) = mobil (dikonfirmasi kalimat ke-2). (2) 家の横 = di samping rumah (dikonfirmasi kalimat ke-4). (3) 車の後ろ = bagian belakang mobil.',
    level: 'easy',
  },
  {
    title: 'Menjelaskan Letak Kamar di Apartemen',
    lines: [
      { speaker: 'A', jp: '鈴木さんの 新しい アパートは どの へやですか。', id: 'Kamar apartemen baru milik Suzuki-san yang mana?' },
      { speaker: 'B', jp: '三階です。一階に コンビニが あって、私の へやは その ___1___ です。', id: 'Di lantai tiga. Di lantai satu ada minimarket, dan kamar saya ada di atasnya.' },
      { speaker: 'A', jp: 'コンビニが すぐ 下に あって 便利ですね！ へやは 明るいですか。', id: 'Praktis ya karena minimarket ada tepat di bawah! Apakah kamarnya terang?' },
      { speaker: 'B', jp: 'はい、大きい 窓が ___2___ に ありますから、ひるまは とても 暖かいですよ。', id: 'Ya, karena jendela besarnya ada di sebelah selatan, siang hari sangat hangat lho.' },
      { speaker: 'A', jp: 'それは いいですね。へやの ___3___ は 静かですか。', id: 'Itu bagus sekali. Apakah kamar sebelah tenang?' },
      { speaker: 'B', jp: 'ええ、親切な 大学生が 住んで いて、とても 静かですよ。', id: 'Ya, seorang mahasiswa yang ramah tinggal di sana dan sangat tenang kok.' }
    ],
    answers: ['上', '南', '隣'],
    distractors: ['下', '自転車'],
    exp: '(1) 上 (うえ) = atas (lantai 3 di atas lantai 1). (2) 南 (みなみ) = selatan (menghadap selatan sehingga terang dan hangat). (3) へやの隣 = kamar sebelah.',
    level: 'easy',
  }
];
