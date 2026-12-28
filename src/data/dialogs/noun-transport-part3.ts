import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_TRANSPORT_PART3: QuizDialogRaw[] = [
  {
    title: 'Membandingkan Bus dan Kereta ke Kyoto',
    lines: [
      { speaker: 'A', jp: '来月の 休みに 京都へ 行きたいんですが、バスと ___1___ と どちらが いいですか。', id: 'Liburan bulan depan saya ingin pergi ke Kyoto, lebih baik naik bus atau kereta listrik?' },
      { speaker: 'B', jp: '時間を 大切に したいなら、バス ___2___ 電車の ほうが 速いですよ。', id: 'Kalau ingin menghemat waktu, kereta listrik lebih cepat daripada bus lho.' },
      { speaker: 'A', jp: 'そうですね。でも、夜行バスは とても 安いですから 迷って います。', id: 'Benar juga. Tapi bus malam sangat murah sehingga saya sedang bimbang.' },
      { speaker: 'B', jp: 'ホテルは 駅の ___3___ に 予約しましたか。', id: 'Apakah hotelnya sudah dipesan di dekat stasiun?' },
      { speaker: 'A', jp: 'はい、京都駅から 歩いて 三分の ホテルです。', id: 'Ya, hotel yang berjarak tiga menit jalan kaki dari Stasiun Kyoto.' },
      { speaker: 'B', jp: 'それなら 電車で 行くと 荷物が あっても 楽ですよ。', id: 'Kalau begitu, pergi naik kereta akan nyaman meskipun membawa barang lho.' }
    ],
    answers: ['電車', 'より', '近く'],
    distractors: ['船', 'から', '後ろ'],
    exp: '(1) 電車 (でんしゃ) = kereta listrik (dikonfirmasi kalimat ke-2). (2) より dipakai untuk perbandingan (バスより電車のほうが = daripada bus, kereta lebih...). (3) 駅の近くに = di dekat stasiun (sesuai keterangan jalan kaki tiga menit).',
    level: 'medium',
  },
  {
    title: 'Mencari Sepeda di Depan Stasiun',
    lines: [
      { speaker: 'A', jp: 'あれ、今朝 とめた 私の ___1___ が 見つかりません。', id: 'Lho, sepeda saya yang diparkir tadi pagi tidak ketemu.' },
      { speaker: 'B', jp: 'この 駐輪場は 広いですからね。どの へんに 止めましたか。', id: 'Tempat parkir sepeda ini memang luas ya. Tadi diparkir di sekitar mana?' },
      { speaker: 'A', jp: '入り口から 入って、___2___ の 列に 止めたと 思います。', id: 'Masuk dari pintu masuk, sepertinya saya parkir di barisan sebelah kanan.' },
      { speaker: 'B', jp: 'じゃあ、右の 列を 見て みましょう。何色の 自転車ですか。', id: 'Kalau begitu, ayo kita coba lihat barisan sebelah kanan. Sepedanya warna apa?' },
      { speaker: 'A', jp: '青い 自転車です。あ、あの 赤い 自転車の ___3___ に ありますよ！', id: 'Sepeda biru. Ah, ada di belakang sepeda merah itu lho!' },
      { speaker: 'B', jp: '本当だ、すぐ 見つかって よかったですね。', id: 'Benar juga, syukurlah langsung ketemu ya.' }
    ],
    answers: ['自転車', '右', '後ろ'],
    distractors: ['車', '北', '上'],
    exp: '(1) 自転車 (じてんしゃ) = sepeda (sesuai 駐輪場 dan kalimat ke-4). (2) 右 (みぎ) = kanan (dikonfirmasi kalimat ke-4 右の列). (3) 後ろ (うしろ) = di belakang (sepeda merah).',
    level: 'medium',
  },
  {
    title: 'Berangkat ke Bandara Lebih Awal',
    lines: [
      { speaker: 'A', jp: '明日の 飛行機の 出発は 朝 八時ですね。何時に 家を 出ましょうか。', id: 'Keberangkatan pesawat besok jam delapan pagi ya. Ayo keluar rumah jam berapa?' },
      { speaker: 'B', jp: '六時に 出ましょう。大きい スーツケースが 二つ ありますから、___1___ を 呼びませんか。', id: 'Ayo keluar jam enam. Karena ada dua koper besar, bagaimana kalau kita panggil taksi?' },
      { speaker: 'A', jp: 'いいですね。駅の ロータリーまで 歩くのは 大変ですからね。', id: 'Bagus ya. Soalnya berjalan sampai bundaran stasiun pasti berat.' },
      { speaker: 'B', jp: 'はい、五時五十分ごろ マンションの ___2___ に 来て もらいましょう。', id: 'Ya, ayo kita minta datang di depan apartemen sekitar jam 5.50.' },
      { speaker: 'A', jp: 'じゃあ、私は 五時四十五分に ___3___ へ 出て 待って いますね。', id: 'Kalau begitu, saya akan keluar ke luar pada jam 5.45 dan menunggu ya.' },
      { speaker: 'B', jp: 'ありがとう。私も 荷物を 持って すぐ 降ります。', id: 'Terima kasih. Saya juga akan segera turun membawa barang.' }
    ],
    answers: ['タクシー', '前', '外'],
    distractors: ['船', '中', '南'],
    exp: '(1) タクシー = taksi (dipanggil dengan 呼ぶ untuk membawa koper besar). (2) マンションの前に = di depan apartemen. (3) 外へ出て = keluar ke bagian luar gedung untuk menunggu.',
    level: 'medium',
  },
  {
    title: 'Menemukan Restoran di Lantai Bawah',
    lines: [
      { speaker: 'A', jp: 'おなかが すきましたね。この デパートで 昼ごはんを 食べませんか。', id: 'Perut sudah lapar ya. Bagaimana kalau kita makan siang di toserba ini?' },
      { speaker: 'B', jp: 'いいですね！ ここは 三階ですが、レストランは 何階に ありますか。', id: 'Bagus ya! Di sini lantai tiga, tapi restorannya ada di lantai berapa?' },
      { speaker: 'A', jp: '案内板を 見て ください。一階より ___1___ の 地下一階に たくさん ありますよ。', id: 'Tolong lihat papan petunjuk. Ada banyak di lantai basement satu yang berada di bawah lantai satu lho.' },
      { speaker: 'B', jp: '地下一階ですね。私は ラーメンか カレーを 食べたいです。', id: 'Lantai basement satu ya. Saya ingin makan ramen atau kari.' },
      { speaker: 'A', jp: 'おいしい ラーメン屋が パン屋と コーヒー屋の ___2___ に あるそうですよ。', id: 'Katanya ada kedai ramen enak di antara toko roti dan kedai kopi lho.' },
      { speaker: 'B', jp: 'それなら そこに しましょう！ コーヒー屋の ___3___ に デザート屋も ありますね。', id: 'Kalau begitu ayo ke sana saja! Di sebelah kedai kopi ada toko makanan penutup juga ya.' },
      { speaker: 'A', jp: '食後に そこで ケーキも 買って 帰りましょう。', id: 'Setelah makan ayo beli kue di sana juga lalu pulang.' }
    ],
    answers: ['下', '間', '隣'],
    distractors: ['上', '東', '外'],
    exp: '(1) 下 (した) = bawah (地下一階 berada di bawah lantai satu). (2) AとBの間 (あいだ) = di antara toko roti dan kedai kopi. (3) 隣 (となり) = di sebelah kedai kopi.',
    level: 'medium',
  },
  {
    title: 'Pergi ke Pantai Naik Mobil',
    lines: [
      { speaker: 'A', jp: '今度の 土曜日、みんなで 海へ 遊びに 行きませんか。', id: 'Hari Sabtu nanti, bagaimana kalau kita semua pergi bermain ke pantai?' },
      { speaker: 'B', jp: 'いいですね！ 電車より ___1___ で 行った ほうが 荷物を たくさん 運べますよ。', id: 'Bagus ya! Dibandingkan kereta, pergi naik mobil bisa membawa lebih banyak barang lho.' },
      { speaker: 'A', jp: 'たしかに。どこの 海へ 行きましょうか。', id: 'Memang benar. Ayo pergi ke pantai yang mana?' },
      { speaker: 'B', jp: 'この 町から ___2___ の ほうへ 一時間ぐらい 走ると、きれいな 砂浜が あります。', id: 'Kalau berkendara sekitar satu jam ke arah selatan dari kota ini, ada pantai berpasir yang indah.' },
      { speaker: 'A', jp: '南の 海ですね。そこに 車を 止める 場所は ありますか。', id: 'Pantai selatan ya. Apakah di sana ada tempat untuk memarkir mobil?' },
      { speaker: 'B', jp: 'はい、海の 家の すぐ ___3___ に 広い 駐車場が ありますから 安心ですよ。', id: 'Ya, tepat di samping pondok pantai ada tempat parkir luas, jadi tenang saja kok.' }
    ],
    answers: ['車', '南', '横'],
    distractors: ['飛行機', '北', '中'],
    exp: '(1) 車 (くるま) = mobil (dikonfirmasi kalimat ke-5 車を止める dan 駐車場). (2) 南 (みなみ) = selatan (dikonfirmasi kalimat ke-5 南の海). (3) 横 (よこ) = di samping pondok pantai.',
    level: 'medium',
  },
  {
    title: 'Naik Kereta Bawah Tanah saat Jam Sibuk',
    lines: [
      { speaker: 'A', jp: '朝は バスより ___1___ の ほうが 時間が 正確ですね。', id: 'Pagi hari kereta bawah tanah waktunya lebih tepat daripada bus ya.' },
      { speaker: 'B', jp: 'ええ、道が 混んで いても 遅れませんから、毎日 使って います。', id: 'Ya, meskipun jalan macet tidak terlambat, jadi saya memakainya setiap hari.' },
      { speaker: 'A', jp: 'でも、八時ごろは 電車の ___2___ が とても 混んで いますよね。', id: 'Tapi sekitar jam delapan bagian dalam keretanya sangat penuh ya.' },
      { speaker: 'B', jp: 'はい、だから 私は いつも ドアの 近くに 立たないで、奥へ 入って います。', id: 'Ya, karena itu saya selalu tidak berdiri di dekat pintu, melainkan masuk ke bagian dalam.' },
      { speaker: 'A', jp: '次の 駅は どちらの ドアが 開きますか。', id: 'Di stasiun berikutnya pintu sebelah mana yang terbuka?' },
      { speaker: 'B', jp: 'アナウンスを 聞いて ください。___3___ 側の ドアが 開きますよ。', id: 'Tolong dengarkan pengumumannya. Pintu sebelah kiri akan terbuka lho.' },
      { speaker: 'A', jp: '左ですね。降りる 準備を しましょう。', id: 'Sebelah kiri ya. Ayo bersiap-siap turun.' }
    ],
    answers: ['地下鉄', '中', '左'],
    distractors: ['タクシー', '外', '東'],
    exp: '(1) 地下鉄 (ちかてつ) = kereta bawah tanah (tidak terpengaruh macet di jalan). (2) 電車の中 = di dalam kereta. (3) 左 (ひだり) = kiri (dikonfirmasi kalimat ke-7 左ですね).',
    level: 'medium',
  },
  {
    title: 'Mengirim Paket ke Wilayah Utara',
    lines: [
      { speaker: 'A', jp: 'すみません、この 荷物を 日本の 一番 ___1___ の 北海道まで 送りたいです。', id: 'Permisi, saya ingin mengirim paket ini sampai ke Hokkaido yang paling utara di Jepang.' },
      { speaker: 'B', jp: 'はい、かしこまりました。急いで いますか。', id: 'Baik, dimengerti. Apakah sedang terburu-buru?' },
      { speaker: 'A', jp: 'はい、あさっての 午前中までに 着いて ほしいんです。', id: 'Ya, saya ingin sampai paling lambat lusa pagi.' },
      { speaker: 'B', jp: 'それなら ___2___ で 送る びんを 選んで ください。明日には 着きますよ。', id: 'Kalau begitu, tolong pilih layanan yang dikirim dengan pesawat. Besok sudah sampai lho.' },
      { speaker: 'A', jp: '少し 高く なりますか。', id: 'Apakah jadi sedikit lebih mahal?' },
      { speaker: 'B', jp: 'はい、トラックや ___3___ より 少し 高いですが、とても 速くて 便利です。', id: 'Ya, sedikit lebih mahal daripada truk atau kapal laut, tapi sangat cepat dan praktis.' }
    ],
    answers: ['北', '飛行機', '船'],
    distractors: ['南', '自転車', '地下鉄'],
    exp: '(1) 北 (きた) = utara (Hokkaido berada di paling utara Jepang). (2) 飛行機 (ひこうき) = pesawat terbang (pengiriman tercepat, sampai besok). (3) 船 (ふね) = kapal laut (dibandingkan dengan pengiriman pesawat yang lebih mahal namun cepat).',
    level: 'medium',
  },
  {
    title: 'Menata Buku di Rak Kamar',
    lines: [
      { speaker: 'A', jp: '引っ越しの 荷物が たくさん ありますね。手伝いましょうか。', id: 'Barang pindahannya banyak sekali ya. Mau saya bantu?' },
      { speaker: 'B', jp: 'ありがとう！ まず この 重い 辞書を 本棚の 一番 ___1___ の だんに 並べて ください。', id: 'Terima kasih! Pertama tolong susun kamus-kamus berat ini di rak paling bawah.' },
      { speaker: 'A', jp: '分かりました。軽い 写真立てや 時計は どこに 置きますか。', id: 'Mengerti. Bingkai foto dan jam yang ringan ditaruh di mana?' },
      { speaker: 'B', jp: 'それは 本棚の 一番 ___2___ に 飾りたいです。', id: 'Itu ingin saya pajang di paling atas rak buku.' },
      { speaker: 'A', jp: 'はい、並べましたよ。この 小さい ランプは ベッドの ___3___ に 置きますか。', id: 'Ya, sudah saya susun lho. Lampu kecil ini ditaruh di samping tempat tidur?' },
      { speaker: 'B', jp: 'ええ、夜 本を 読む ときに 使いますから、そこに お願いします。', id: 'Ya, karena saya pakai saat membaca buku malam hari, tolong taruh di sana.' }
    ],
    answers: ['下', '上', '横'],
    distractors: ['北', '西', '外'],
    exp: '(1) 下 (した) = bawah (kamus berat diletakkan di rak paling bawah). (2) 上 (うえ) = atas (barang ringan dan pajangan diletakkan di paling atas). (3) ベッドの横 = di samping tempat tidur.',
    level: 'medium',
  },
  {
    title: 'Jalan-jalan ke Taman Kota Timur',
    lines: [
      { speaker: 'A', jp: '桜が きれいに 咲いて いますね。日曜日に お花見に 行きませんか。', id: 'Bunga sakura sedang mekar indah ya. Hari Minggu bagaimana kalau pergi hanami?' },
      { speaker: 'B', jp: 'ぜひ 行きましょう！ 町の ___1___ の ほうに ある 桜公園は どうですか。', id: 'Ayo pergi! Bagaimana dengan Taman Sakura yang ada di arah timur kota?' },
      { speaker: 'A', jp: '東の 公園ですね。家から 少し 遠いですが、どうやって 行きますか。', id: 'Taman timur ya. Agak jauh dari rumah, tapi pergi naik apa?' },
      { speaker: 'B', jp: '駅前の一番 乗り場から ___2___ に 乗ると、十五分で 着きますよ。', id: 'Kalau naik bus dari peron nomor satu depan stasiun, sampai dalam 15 menit lho.' },
      { speaker: 'A', jp: 'バス停は 公園の ___3___ に ありますか。', id: 'Apakah halte busnya ada di dekat taman?' },
      { speaker: 'B', jp: 'はい、降りて 歩いて 一分ですから とても 便利です。', id: 'Ya, turun lalu jalan kaki satu menit, jadi sangat praktis.' },
      { speaker: 'A', jp: 'よかった！ お弁当を 作って 持って 行きましょう。', id: 'Syukurlah! Ayo buat bekal lalu kita bawa ke sana.' }
    ],
    answers: ['東', 'バス', '近く'],
    distractors: ['西', '飛行機', '後ろ'],
    exp: '(1) 東 (ひがし) = timur (dikonfirmasi kalimat ke-3 東の公園). (2) バス = bus (dikonfirmasi kalimat ke-5 バス停). (3) 公園の近くに = di dekat taman (sesuai jalan kaki satu menit).',
    level: 'medium',
  },
  {
    title: 'Menunggu Taksi di Sisi Barat Hotel',
    lines: [
      { speaker: 'A', jp: 'もしもし、佐藤さん？ 今 ホテルの ロビーで 待って いますが、どこに いますか。', id: 'Halo, Sato-san? Sekarang saya sedang menunggu di lobi hotel, kamu di mana?' },
      { speaker: 'B', jp: 'すみません、今 ホテルの ___1___ 側の 入り口に います。', id: 'Maaf, sekarang saya ada di pintu masuk sisi barat hotel.' },
      { speaker: 'A', jp: '西側ですね。そっちに タクシーが 止まって いますか。', id: 'Sisi barat ya. Apakah di sana ada taksi yang berhenti?' },
      { speaker: 'B', jp: 'いいえ、道路工事を して いますから、ホテルの ___2___ の 大通りへ 出ましょう。', id: 'Tidak, karena sedang ada perbaikan jalan, ayo kita keluar ke jalan besar di luar hotel.' },
      { speaker: 'A', jp: '分かりました。すぐ そっちへ 行きますから、入り口の ___3___ で 待って いて ください。', id: 'Mengerti. Saya segera ke sana, jadi tolong tunggu di depan pintu masuk ya.' },
      { speaker: 'B', jp: 'はい、青い コートを 着て 立って いますね。', id: 'Ya, saya berdiri memakai mantel biru ya.' }
    ],
    answers: ['西', '外', '前'],
    distractors: ['東', '中', '下'],
    exp: '(1) 西 (にし) = barat (dikonfirmasi kalimat ke-3 西側ですね). (2) ホテルの外 = di luar hotel (menuju jalan besar). (3) 入り口の前 = di depan pintu masuk.',
    level: 'medium',
  },
  {
    title: 'Perjalanan Dinas Naik Pesawat dan Kereta',
    lines: [
      { speaker: 'A', jp: '来週、急な 仕事が 入った ___1___、北海道へ 出張しなければ なりません。', id: 'Minggu depan karena ada pekerjaan mendadak, saya harus dinas ke Hokkaido.' },
      { speaker: 'B', jp: '大変ですね。羽田空港から ___2___ で 行くんですか。', id: 'Berat ya. Apakah pergi naik pesawat dari Bandara Haneda?' },
      { speaker: 'A', jp: 'はい、朝 八時の びんに 乗ります。空港に 着いてから、電車で 札幌の 会社へ 行きます。', id: 'Ya, saya naik penerbangan jam delapan pagi. Setelah tiba di bandara, saya pergi ke perusahaan di Sapporo naik kereta.' },
      { speaker: 'B', jp: '今の 季節は ___3___ の ほうは もう 雪が 降って いると 思いますよ。', id: 'Menurut saya pada musim sekarang di bagian utara sudah turun salju lho.' },
      { speaker: 'A', jp: 'そうですね。出発する まえに、暖かい コートと ブーツを 準備しなければ なりませんね。', id: 'Benar juga. Sebelum berangkat, saya harus menyiapkan mantel hangat dan sepatu bot ya.' },
      { speaker: 'B', jp: 'ええ、風邪を ひかない ように 気をつけて ください。', id: 'Ya, tolong berhati-hati agar tidak masuk angin.' },
      { speaker: 'A', jp: 'ありがとうございます。仕事が 終わってから、おいしい ラーメンを 食べて きます。', id: 'Terima kasih. Setelah pekerjaan selesai, saya akan makan ramen yang enak sebelum pulang.' },
      { speaker: 'B', jp: 'いいですね！ 気をつけて 行って らっしゃい。', id: 'Bagus ya! Hati-hati di jalan.' }
    ],
    answers: ['ので', '飛行機', '北'],
    distractors: ['けれど', '船', '南'],
    exp: '(1) ～ので = karena (menyatakan alasan objektif mengapa harus dinas). (2) 飛行機 (ひこうき) = pesawat terbang (sesuai 羽田空港 dan 朝八時の便). (3) 北 (きた) = utara (merujuk ke Hokkaido yang sudah turun salju).',
    level: 'hard',
  },
  {
    title: 'Aturan Membawa Sepeda ke Dalam Kereta',
    lines: [
      { speaker: 'A', jp: 'すみません、駅員さん。この 折り畳みの ___1___ を 電車に 乗せても いいですか。', id: 'Permisi, petugas stasiun. Bolehkah saya membawa sepeda lipat ini ke dalam kereta?' },
      { speaker: 'B', jp: 'そのままの 形では 乗せては ___2___。', id: 'Dalam bentuk apa adanya tidak boleh dinaikkan.' },
      { speaker: 'A', jp: 'そうなんですか。どうすれば 乗せられますか。', id: 'Begitu ya. Bagaimana caranya agar bisa dinaikkan?' },
      { speaker: 'B', jp: '改札を 通る まえに、きちんと 畳んで 専用の 袋の ___3___ に 入れなければ なりません。', id: 'Sebelum melewati gerbang tiket, Anda harus melipatnya dengan rapi dan memasukkannya ke dalam tas khusus.' },
      { speaker: 'A', jp: '分かりました。袋は かばんに 入って いますので、今 すぐ 畳みます。', id: 'Mengerti. Karena tasnya ada di dalam ransel, saya akan melipatnya sekarang juga.' },
      { speaker: 'B', jp: 'はい、ありがとうございます。ほかの お客さんに 当たらない ように 気をつけて ください。', id: 'Ya, terima kasih. Tolong berhati-hati agar tidak mengenai penumpang lain.' },
      { speaker: 'A', jp: 'はい、一番 後ろの 車両の すみに 置く つもりです。', id: 'Ya, saya berencana meletakkannya di sudut gerbong paling belakang.' },
      { speaker: 'B', jp: 'ご協力 ありがとうございます。いってらっしゃいませ。', id: 'Terima kasih atas kerja samanya. Selamat jalan.' }
    ],
    answers: ['自転車', 'いけません', '中'],
    distractors: ['車', 'いいです', '外'],
    exp: '(1) 自転車 (じてんしゃ) = sepeda (折り畳みの自転車 = sepeda lipat). (2) ～てはいけません = tidak boleh (aturan larangan membawa sepeda tanpa dilipat). (3) 袋の中に = ke dalam tas khusus.',
    level: 'hard',
  },
  {
    title: 'Pengalaman Pertama Naik Kapal Malam',
    lines: [
      { speaker: 'A', jp: '森さんは 夜に 出る 大きい ___1___ に 乗った ことが ありますか。', id: 'Apakah Mori-san pernah naik kapal besar yang berangkat malam hari?' },
      { speaker: 'B', jp: 'いいえ、まだ 乗った ___2___ ありません。揺れませんか。', id: 'Tidak, saya belum pernah naik. Apakah tidak bergoyang?' },
      { speaker: 'A', jp: '少し 揺れますけれど、大きい 船なので 思ったより 静かでしたよ。', id: 'Sedikit bergoyang sih, tapi karena kapalnya besar jadi lebih tenang dari yang saya kira lho.' },
      { speaker: 'B', jp: '船の 中では どんな ことを して 過ごしましたか。', id: 'Di dalam kapal kamu menghabiskan waktu dengan melakukan apa saja?' },
      { speaker: 'A', jp: '音楽を 聞きながら 本を 読んだり、お風呂に 入ったり しました。', id: 'Saya membaca buku sambil mendengarkan musik, berendam di pemandian, dan lain-lain.' },
      { speaker: 'B', jp: 'お風呂も あるんですか！ 夜、___3___ に 出て 星も 見ましたか。', id: 'Ada pemandian juga ya! Malam hari, apakah kamu keluar ke luar untuk melihat bintang juga?' },
      { speaker: 'A', jp: 'はい、デッキから 見た 星空が とても きれいで、また 乗りたいと 思いました。', id: 'Ya, langit berbintang yang dilihat dari dek sangat indah, sampai saya berpikir ingin naik lagi.' }
    ],
    answers: ['船', 'ことが', '外'],
    distractors: ['飛行機', 'ほうが', '中'],
    exp: '(1) 船 (ふね) = kapal (dikonfirmasi kalimat ke-3 大きい船 dan ke-7 デッキ). (2) ～たことがありません = belum pernah (menjawab pertanyaan 乗ったことがありますか). (3) 外に出て = keluar ke luar ruangan (dek kapal) untuk melihat bintang.',
    level: 'hard',
  },
  {
    title: 'Dijemput Ayah dengan Mobil di Stasiun',
    lines: [
      { speaker: 'A', jp: '雨が ひどく なって きましたね。どうやって 家へ 帰りますか。', id: 'Hujannya makin deras ya. Bagaimana kamu pulang ke rumah?' },
      { speaker: 'B', jp: '荷物も 重いので、父が ___1___ で 駅まで 迎えに 来て くれます。', id: 'Karena barang bawaan juga berat, ayah akan datang menjemput ke stasiun dengan mobil.' },
      { speaker: 'A', jp: 'それは 助かりますね！ もう すぐ 着きますか。', id: 'Itu sangat membantu ya! Apakah sebentar lagi sampai?' },
      { speaker: 'B', jp: 'さっき 電話を もらったんですが、道が 混んで いる ___2___、あと 十分ぐらい かかるそうです。', id: 'Tadi saya ditelepon, katanya karena jalanan macet butuh sekitar sepuluh menit lagi.' },
      { speaker: 'A', jp: 'お父さんは 駅の どちらの 出口に 来て くれるんですか。', id: 'Ayahmu datang menjemput di pintu keluar stasiun sebelah mana?' },
      { speaker: 'B', jp: '西口は バスが 多くて 止めにくいので、___3___ の ほうで 待つ ことに しました。', id: 'Karena di Pintu Barat banyak bus dan sulit parkir, kami memutuskan menunggu di sebelah timur.' },
      { speaker: 'A', jp: '東口なら 広いですね。私も 家が 近いので、少し 一緒に 待ちましょうか。', id: 'Kalau Pintu Timur memang luas ya. Karena rumah saya juga dekat, mau saya temani menunggu sebentar?' },
      { speaker: 'B', jp: 'ありがとう！ お父さんが 来る まえに、そこで 温かい お茶でも 買いましょう。', id: 'Terima kasih! Sebelum ayah datang, ayo kita beli teh hangat di sana.' }
    ],
    answers: ['自動車', 'ので', '東'],
    distractors: ['地下鉄', 'ながら', '北'],
    exp: '(1) 自動車 (じどうしゃ) = mobil (datang menjemput di jalan raya yang macet). (2) ～ので = karena (alasan keterlambatan akibat jalan macet). (3) 東 (ひがし) = timur (dikonfirmasi kalimat ke-7 東口なら).',
    level: 'hard',
  },
  {
    title: 'Mencari Jalan Pintas ke Perpustakaan',
    lines: [
      { speaker: 'A', jp: '図書館が 閉まる ___1___ 本を 返さなければ なりません。あと 十分しか ありません！', id: 'Saya harus mengembalikan buku sebelum perpustakaan tutup. Waktunya tinggal sepuluh menit lagi!' },
      { speaker: 'B', jp: 'それなら 大通りを 行くより、公園の 中を 通る ほうが 速いと 思いますよ。', id: 'Kalau begitu, menurut saya lewat dalam taman lebih cepat daripada lewat jalan besar lho.' },
      { speaker: 'A', jp: '公園を 抜けてから、どちらへ 曲がりますか。', id: 'Setelah melewati taman, belok ke arah mana?' },
      { speaker: 'B', jp: '小さい 橋を 渡ってから、すぐ ___2___ に 曲がって ください。右へ 行くと 駅に 戻って しまいます。', id: 'Setelah menyeberangi jembatan kecil, tolong segera belok kiri. Kalau ke kanan nanti kembali ke stasiun.' },
      { speaker: 'A', jp: '分かりました！ 図書館は どの 建物の そばですか。', id: 'Mengerti! Perpustakaannya di dekat gedung yang mana?' },
      { speaker: 'B', jp: '小学校と 市民ホールの ___3___ に ある 白い 建物ですから、すぐ 見えますよ。', id: 'Gedung putih yang ada di antara SD dan balai warga, jadi langsung kelihatan kok.' },
      { speaker: 'A', jp: '教えて くれて ありがとうございます！ 急いで 行って きます！', id: 'Terima kasih sudah memberi tahu! Saya berangkat buru-buru ya!' }
    ],
    answers: ['まえに', '左', '間'],
    distractors: ['あとで', '右', '上'],
    exp: '(1) ～まえに = sebelum (harus mengembalikan buku sebelum tutup). (2) 左 (ひだり) = kiri (kontras dengan kalimat berikutnya 右へ行くと駅に戻ってしまう). (3) AとBの間 (あいだ) = di antara SD dan balai warga.',
    level: 'hard',
  },
  {
    title: 'Transit Kereta Bawah Tanah ke Stadion',
    lines: [
      { speaker: 'A', jp: 'すみません、サッカーの 試合を 見に 行きたいんですが、この 線で スタジアムまで 行けますか。', id: 'Permisi, saya ingin pergi menonton pertandingan sepak bola, apakah bisa sampai ke stadion dengan jalur ini?' },
      { speaker: 'B', jp: 'いいえ、途中で 青い 線の ___1___ に 乗り換えなければ なりませんよ。', id: 'Tidak, di tengah jalan Anda harus pindah ke kereta bawah tanah jalur biru lho.' },
      { speaker: 'A', jp: 'どの 駅で 乗り換えるんですか。', id: 'Pindah keretanya di stasiun yang mana?' },
      { speaker: 'B', jp: '次の 中央駅で 降りてから、階段を 下へ 降りて ください。案内が 出て います。', id: 'Setelah turun di Stasiun Chuo berikutnya, tolong turun tangga ke bawah. Ada petunjuknya.' },
      { speaker: 'A', jp: '分かりました。スタジアムの 駅に 着いてから、どのぐらい 歩きますか。', id: 'Mengerti. Setelah tiba di stasiun stadion, jalan kaki sekitar berapa lama?' },
      { speaker: 'B', jp: '___2___ の 出口から 出れば、歩いて 五分ぐらいだと 思います。東の 出口は 反対側ですよ。', id: 'Kalau keluar dari pintu keluar barat, menurut saya jalan kaki sekitar lima menit. Pintu keluar timur ada di sisi berlawanan lho.' },
      { speaker: 'A', jp: '間違えない ように 気をつけなければ ___3___ ね。詳しく ありがとうございます。', id: 'Saya harus berhati-hati agar tidak salah ya. Terima kasih atas penjelasan detailnya.' },
      { speaker: 'B', jp: 'いいえ、試合を 楽しんで きて くださいね。', id: 'Sama-sama, selamat menikmati pertandingannya ya.' }
    ],
    answers: ['地下鉄', '西', 'なりません'],
    distractors: ['タクシー', '東', 'いけません'],
    exp: '(1) 地下鉄 (ちかてつ) = kereta bawah tanah (sesuai 階段を下へ降りる menuju jalur bawah tanah). (2) 西 (にし) = barat (lawan dari 東の出口は反対側). (3) ～なければなりません = harus (bentuk keharusan).',
    level: 'hard',
  },
  {
    title: 'Menyimpan Barang di Bagasi dan Kabin Bus',
    lines: [
      { speaker: 'A', jp: '運転手さん、この 大きい スーツケースを 席の 近くに 置いても ___1___ ですか。', id: 'Pak sopir, bolehkah saya meletakkan koper besar ini di dekat kursi?' },
      { speaker: 'B', jp: 'すみません、通路に 置くと 危ないので、席の 近くには 置いては いけません。', id: 'Maaf, karena berbahaya kalau ditaruh di lorong, tidak boleh ditaruh di dekat kursi.' },
      { speaker: 'A', jp: 'そうですか。では、どこに 入れれば いいですか。', id: 'Begitu ya. Kalau begitu, sebaiknya dimasukkan ke mana?' },
      { speaker: 'B', jp: '___2___ の 下に 荷物入れが ありますので、私が 入れて あげますよ。', id: 'Karena di bawah bus ada bagasi barang, saya akan memasukkannya untuk Anda.' },
      { speaker: 'A', jp: 'ありがとうございます！ この 小さい リュックサックは 持って 入っても いいですか。', id: 'Terima kasih! Bolehkah saya membawa masuk ransel kecil ini?' },
      { speaker: 'B', jp: 'はい、それは 席の ___3___ の 棚に 乗せるか、ひざの 上に 置いて ください。', id: 'Ya, itu tolong taruh di rak atas kursi atau letakkan di atas pangkuan.' },
      { speaker: 'A', jp: '分かりました。出発する まえに、シートベルトも しっかり しめますね。', id: 'Mengerti. Sebelum berangkat, saya juga akan memasang sabuk pengaman dengan baik ya.' },
      { speaker: 'B', jp: 'はい、お願いします。それでは まもなく 出発します。', id: 'Ya, silakan. Kalau begitu sebentar lagi kita berangkat.' }
    ],
    answers: ['いい', 'バス', '上'],
    distractors: ['だめ', '船', '後ろ'],
    exp: '(1) ～てもいいですか = bolehkah...? (meminta izin). (2) バス = bus (sesuai 運転手さん, 通路, dan シートベルト). (3) 席の上の棚 = rak di atas kursi.',
    level: 'hard',
  },
  {
    title: 'Bersepeda Menyusuri Sungai di Sisi Selatan',
    lines: [
      { speaker: 'A', jp: '休みの 日は よく 自転車に 乗って いますね。いつも どこを 走るんですか。', id: 'Hari libur kamu sering naik sepeda ya. Biasanya bersepeda di mana?' },
      { speaker: 'B', jp: '町の ___1___ を 流れる 川の そばの 道を 走ります。北の ほうは さかが 多いので 大変なんです。', id: 'Saya bersepeda di jalan dekat sungai yang mengalir di selatan kota. Karena sebelah utara banyak tanjakan jadi berat.' },
      { speaker: 'A', jp: '気持ちよさそうですね！ どんな ふうに 楽しんで いますか。', id: 'Kelihatannya menyegarkan ya! Kamu menikmatinya dengan cara seperti apa?' },
      { speaker: 'B', jp: 'きれいな 景色を 見 ___2___ ゆっくり 走ったり、川の 近くで コーヒーを 飲んだり します。', id: 'Saya bersepeda pelan sambil melihat pemandangan indah, minum kopi di dekat sungai, dan lain-lain.' },
      { speaker: 'A', jp: 'いいですね！ 私も 前に 一度 そこを 歩いた ことが ありますが、本当に 静かでした。', id: 'Bagus ya! Saya juga dulu pernah berjalan di sana sekali, dan memang sangat tenang.' },
      { speaker: 'B', jp: '今度 一緒に 行きませんか。橋の ___3___ に 自転車を 借りられる 店が ありますよ。', id: 'Lain kali mau pergi bersama? Di samping jembatan ada toko tempat bisa menyewa sepeda lho.' },
      { speaker: 'A', jp: 'ぜひ！ 天気が いい 日に 連れて 行って ください。', id: 'Tentu saja! Di hari yang cerah tolong ajak saya ke sana ya.' }
    ],
    answers: ['南', 'ながら', '横'],
    distractors: ['北', 'てから', '中'],
    exp: '(1) 南 (みなみ) = selatan (kontras dengan 北のほうは坂が多い). (2) ～ながら = sambil (melihat pemandangan sambil bersepeda). (3) 橋の横 = di samping jembatan.',
    level: 'hard',
  },
  {
    title: 'Meminjamkan Peta Arah ke Teman Baru',
    lines: [
      { speaker: 'A', jp: 'リーさん、まだ この 町の 道に 慣れて いないので、ちょっと 心配なんです。', id: 'Lee-san, karena saya belum terbiasa dengan jalan di kota ini, saya agak khawatir.' },
      { speaker: 'B', jp: '大丈夫ですよ。私が 書いた 詳しい 地図を 貸して あげますから。', id: 'Tidak apa-apa kok. Saya akan meminjamkan peta detail yang saya tulis untukmu.' },
      { speaker: 'A', jp: 'わあ、ありがとう！ 大学の 近くの 安い スーパーは どこですか。', id: 'Wah, terima kasih! Supermarket murah di dekat universitas di mana?' },
      { speaker: 'B', jp: '正門を 出てから、___1___ へ まっすぐ 歩いて ください。左は 住宅街だけです。', id: 'Setelah keluar dari gerbang utama, tolong berjalan lurus ke kanan. Sebelah kiri hanya daerah perumahan saja.' },
      { speaker: 'A', jp: '右ですね。大きな 病院が 見えたら、もう すぐですか。', id: 'Kanan ya. Kalau sudah terlihat rumah sakit besar, apakah sudah dekat?' },
      { speaker: 'B', jp: 'はい、その 病院の すぐ ___2___ に スーパーが あります。入り口は 裏通り側ですよ。', id: 'Ya, tepat di belakang rumah sakit itu ada supermarketnya. Pintu masuknya di sisi jalan belakang lho.' },
      { speaker: 'A', jp: 'なるほど。その スーパーの ___3___ に ある パン屋も おいしいと 聞きました。', id: 'Begitu ya. Saya dengar toko roti yang ada di sebelah supermarket itu juga enak.' },
      { speaker: 'B', jp: 'ええ、帰る まえに ぜひ 寄って みて ください。', id: 'Ya, sebelum pulang cobalah mampir ke sana ya.' }
    ],
    answers: ['右', '後ろ', '隣'],
    distractors: ['左', '上', '北'],
    exp: '(1) 右 (みぎ) = kanan (dikonfirmasi kalimat ke-5 右ですね dan kontras dengan 左). (2) 後ろ (うしろ) = di belakang (sesuai keterangan 裏通り側 = sisi jalan belakang). (3) 隣 (となり) = di sebelah supermarket.',
    level: 'hard',
  },
  {
    title: 'Memilih Transportasi saat Badai Salju',
    lines: [
      { speaker: 'A', jp: '外を 見て ください！ 大雪が 降って いますよ。', id: 'Tolong lihat ke luar! Sedang turun salju lebat lho.' },
      { speaker: 'B', jp: '本当だ。今 ニュースを 見ましたけれど、___1___ が 止まって いるそうです。', id: 'Benar juga. Saya baru melihat berita, katanya kereta listrik sedang berhenti.' },
      { speaker: 'A', jp: 'えっ、困りましたね。十時までに 会社へ 行かなければ ならないのに。', id: 'Hah, gawat ya. Padahal saya harus pergi ke kantor sebelum jam sepuluh.' },
      { speaker: 'B', jp: '道も 滑るので 自転車は 危ないですし、___2___ を 呼んだ ほうが いいと 思いますよ。', id: 'Karena jalanan juga licin sepeda berbahaya, jadi menurut saya sebaiknya memanggil taksi lho.' },
      { speaker: 'A', jp: 'そうですね。でも、こんな 雪の 日は なかなか 来ないかも しれません。', id: 'Benar juga. Tapi pada hari bersalju seperti ini mungkin agak susah datang.' },
      { speaker: 'B', jp: '早く アプリで 予約して おきましょう。玄関の ___3___ まで 来て もらえますよ。', id: 'Ayo kita pesan cepat lewat aplikasi. Bisa minta datang sampai depan pintu masuk rumah lho.' },
      { speaker: 'A', jp: 'ありがとう、すぐ 予約します！ 出かける まえに 会社にも 連絡して おきますね。', id: 'Terima kasih, saya segera pesan! Sebelum berangkat saya akan menghubungi kantor dulu ya.' },
      { speaker: 'B', jp: 'ええ、道が 混んで いると 思いますから、気をつけて 行って ください。', id: 'Ya, menurut saya jalannya macet, jadi tolong hati-hati di jalan.' }
    ],
    answers: ['電車', 'タクシー', '前'],
    distractors: ['船', '飛行機', '上'],
    exp: '(1) 電車 (でんしゃ) = kereta listrik (berhenti beroperasi karena salju lebat). (2) タクシー = taksi (dipanggil/dipesan lewat aplikasi sebagai pengganti kereta dan sepeda). (3) 玄関の前 = di depan pintu masuk rumah.',
    level: 'hard',
  }
];
