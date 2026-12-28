import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_BODY_PART2: QuizDialogRaw[] = [
  {
    title: 'Memakai Kacamata Baru',
    lines: [
      { speaker: 'A', jp: 'あ、佐藤さん、新しい めがねですね。とても ___1___ ますよ！', id: 'Ah, Sato-san, kacamata baru ya. Sangat cocok lho!' },
      { speaker: 'B', jp: 'ありがとう ございます。きのう 駅の 近くの 店で 買いました。', id: 'Terima kasih. Kemarin saya membelinya di toko dekat stasiun.' },
      { speaker: 'A', jp: 'まえの めがねは どうしたんですか。', id: 'Kacamata yang sebelumnya kenapa?' },
      { speaker: 'B', jp: '最近 少し ___2___ が 悪く なって、遠くの 字が よく 見えなかったんです。', id: 'Akhir-akhir ini mata saya agak memburuk, jadi huruf yang jauh tidak terlihat jelas.' },
      { speaker: 'A', jp: '新しい めがねは どうですか。よく ___3___ ますか。', id: 'Bagaimana dengan kacamata barunya? Apakah terlihat dengan jelas?' },
      { speaker: 'B', jp: 'はい、とても はっきり 見えて、楽に なりました。', id: 'Ya, terlihat sangat jelas dan menjadi nyaman.' }
    ],
    answers: ['似合い', '目', '見え'],
    distractors: ['耳', '聞こえ'],
    exp: '(1) 似合います = cocok/pantas dipakai. (2) 目が悪くなる = penglihatan mata memburuk. (3) 見えます = terlihat (sesuai konteks kacamata).',
    level: 'easy',
  },
  {
    title: 'Telinga Sakit Karena Musik Terlalu Keras',
    lines: [
      { speaker: 'A', jp: 'ケンさん、さっきから イヤホンで 音楽を 聞いて いますね。', id: 'Ken-san, dari tadi kamu mendengarkan musik dengan earphone ya.' },
      { speaker: 'B', jp: 'ええ、好きな バンドの 新しい 曲なんです。', id: 'Ya, ini lagu baru dari band kesukaan saya.' },
      { speaker: 'A', jp: '音が ここまで 聞こえて いますよ。___1___ が 痛く なりませんか。', id: 'Suaranya terdengar sampai sini lho. Apakah telingamu tidak sakit?' },
      { speaker: 'B', jp: 'あっ、本当ですか。少し 音が ___2___ すぎましたね。', id: 'Ah, benarkah? Suaranya agak terlalu keras ya.' },
      { speaker: 'A', jp: '大きい 音で 毎日 聞くと 体に よくないですから、もう少し 音を ___3___ ほうが いいですよ。', id: 'Karena mendengarkan dengan suara keras setiap hari tidak baik untuk tubuh, sebaiknya kecilkan sedikit suaranya lho.' },
      { speaker: 'B', jp: '分かりました。気を つけます。教えて くれて ありがとう。', id: 'Baik. Saya akan berhati-hati. Terima kasih sudah memberi tahu.' }
    ],
    answers: ['耳', '大き', '下げた'],
    distractors: ['鼻', '上げた'],
    exp: '(1) 耳 (みみ) = telinga (bagian tubuh untuk mendengar musik). (2) 大きすぎました = terlalu besar/keras. (3) 音を下げたほうがいい = sebaiknya mengecilkan volume suara.',
    level: 'easy',
  },
  {
    title: 'Hidung Tersumbat di Musim Semi',
    lines: [
      { speaker: 'A', jp: '林さん、だいじょうぶですか。何度も くしゃみを して いますね。', id: 'Hayashi-san, apakah baik-baik saja? Kamu bersin berkali-kali ya.' },
      { speaker: 'B', jp: 'はい、春に なると いつも ___1___ が つまって しまうんです。', id: 'Ya, setiap memasuki musim semi hidung saya selalu tersumbat.' },
      { speaker: 'A', jp: 'それは つらいですね。目も かゆいですか。', id: 'Itu menyiksa ya. Apakah mata juga gatal?' },
      { speaker: 'B', jp: 'ええ、外へ 出る ときは いつも マスク ___2___ して います。', id: 'Ya, saat keluar rumah saya selalu memakai masker.' },
      { speaker: 'A', jp: '病院へ 行って、___3___ を もらいましたか。', id: 'Apakah kamu sudah pergi ke rumah sakit dan mendapatkan obat?' },
      { speaker: 'B', jp: 'まだです。今週の 土曜日に 行く よていです。', id: 'Belum. Rencananya saya akan pergi hari Sabtu minggu ini.' }
    ],
    answers: ['鼻', 'を', '薬'],
    distractors: ['口', 'に'],
    exp: '(1) 鼻がつまる = hidung tersumbat. (2) マスクをする memakai partikel を. (3) 薬をもらう = mendapatkan obat dari rumah sakit.',
    level: 'easy',
  },
  {
    title: 'Leher Pegal Karena Salah Bantal',
    lines: [
      { speaker: 'A', jp: 'おはようございます。あれ、鈴木さん、___1___ を 押さえて いますね。どうしましたか。', id: 'Selamat pagi. Lho, Suzuki-san, kamu memegangi leher ya. Ada apa?' },
      { speaker: 'B', jp: '今朝 起きたら、右の 首が とても ___2___ んです。', id: 'Saat bangun pagi ini, leher kanan saya sangat sakit.' },
      { speaker: 'A', jp: 'きのうの 夜、変な かっこうで 寝ましたか。', id: 'Tadi malam apakah kamu tidur dengan posisi aneh?' },
      { speaker: 'B', jp: 'はい、ソファの 上で うっかり 寝て しまいました。', id: 'Ya, saya tidak sengaja ketiduran di atas sofa.' },
      { speaker: 'A', jp: 'それは いけませんね。無理に 首を ___3___ ほうが いいですよ。', id: 'Itu tidak baik ya. Sebaiknya jangan memaksakan menggerakkan leher lho.' },
      { speaker: 'B', jp: 'そうですね。今日は 静かに して います。', id: 'Benar juga. Hari ini saya akan diam tenang saja.' }
    ],
    answers: ['首', '痛い', '動かさない'],
    distractors: ['足', '動かした'],
    exp: '(1) 首 (くび) = leher (sesuai kalimat berikutnya). (2) 痛いんです = terasa sakit. (3) Saran negatif memakai ～ないほうがいい (動かさないほうがいい).',
    level: 'medium',
  },
  {
    title: 'Mengukur Suhu Tubuh Saat Demam',
    lines: [
      { speaker: 'A', jp: 'ママ、なんだか さっきから ___1___ が すごく あついよ。', id: 'Ma, entah kenapa dari tadi tubuhku terasa sangat panas.' },
      { speaker: 'B', jp: 'あら、本当ね。顔も 赤いわよ。___2___ を はかりましょう。', id: 'Wah, benar ya. Wajahmu juga merah lho. Ayo kita ukur demamnya.' },
      { speaker: 'A', jp: 'うん、分かった。頭も 少し いたいんだ。', id: 'Iya, baik. Kepalaku juga agak sakit.' },
      { speaker: 'B', jp: '三十七度八分 あるわね。今日は 学校を ___3___、家で 寝ましょう。', id: 'Suhunya 37,8 derajat ya. Hari ini libur sekolah dan tidur di rumah ya.' },
      { speaker: 'A', jp: 'うん。あたたかい お茶が 飲みたいな。', id: 'Iya. Aku ingin minum teh hangat.' },
      { speaker: 'B', jp: '今 すぐ 作って 持って くるから、布団に 入って いてね。', id: 'Sekarang juga Mama buatkan dan bawakan, jadi masuklah ke dalam futon ya.' }
    ],
    answers: ['体', '熱', '休んで'],
    distractors: ['声', '行って'],
    exp: '(1) 体 (からだ) = tubuh. (2) 熱をはかる = mengukur suhu/demam. (3) 休んで = beristirahat/libur lalu melanjutkan tindakan berikutnya.',
    level: 'easy',
  },
  {
    title: 'Berkumur Setelah Pulang ke Rumah',
    lines: [
      { speaker: 'A', jp: 'ただいま！ 今日は 外が とても 寒かったよ。', id: 'Aku pulang! Hari ini di luar sangat dingin lho.' },
      { speaker: 'B', jp: 'おかえりなさい。最近 ___1___ が はやって いるから、気を つけてね。', id: 'Selamat datang kembali. Akhir-akhir ini flu sedang mewabah, jadi hati-hati ya.' },
      { speaker: 'A', jp: 'うん、今 洗面所で ___2___ を 洗って くるよ。', id: 'Iya, sekarang aku cuci tangan di wastafel dulu.' },
      { speaker: 'B', jp: '手だけじゃ なくて、___3___ の 中も きれいに うがいしてね。', id: 'Jangan hanya tangan saja, berkumurlah dengan bersih di dalam mulut juga ya.' },
      { speaker: 'A', jp: 'はーい、分かった！ 石鹸で よく 洗うよ。', id: 'Iyaa, mengerti! Aku cuci bersih dengan sabun.' },
      { speaker: 'B', jp: '終わったら、あたたかい ココアを 飲もうね。', id: 'Kalau sudah selesai, ayo kita minum cokelat panas ya.' }
    ],
    answers: ['風邪', '手', '口'],
    distractors: ['耳', '足'],
    exp: '(1) 風邪がはやっている = flu/masuk angin sedang mewabah. (2) 手を洗う = mencuci tangan. (3) 口の中 = di dalam mulut (berkaitan dengan うがい = berkumur).',
    level: 'easy',
  },
  {
    title: 'Luka Kecil di Jari Tangan',
    lines: [
      { speaker: 'A', jp: 'あっ、いたっ！ 紙で 右手の ___1___ を 切って しまいました。', id: 'Aduh, sakit! Saya teriris kertas di jari tangan kanan.' },
      { speaker: 'B', jp: 'えっ、だいじょうぶですか。少し 血が 出て いますね。', id: 'Eh, apakah baik-baik saja? Keluar sedikit darah ya.' },
      { speaker: 'A', jp: 'はい、小さい 傷ですが、ちょっと しみます。', id: 'Ya, lukanya kecil, tapi agak perih.' },
      { speaker: 'B', jp: 'まず きれいな 水で よく ___2___ ください。', id: 'Pertama-tama tolong cuci dengan baik memakai air bersih.' },
      { speaker: 'A', jp: '分かりました。今 洗って きます。', id: 'Baik. Sekarang saya cuci dulu.' },
      { speaker: 'B', jp: 'かばんに ばんそうこうが ありますから、あとで 指に ___3___ くださいね。', id: 'Di tas saya ada plester luka, jadi nanti tempelkan di jari ya.' }
    ],
    answers: ['指', '洗って', '貼って'],
    distractors: ['頭', '飲んで'],
    exp: '(1) 指 (ゆび) = jari. (2) 水でよく洗ってください = tolong cuci bersih dengan air. (3) ばんそうこうを貼る = menempelkan plester luka.',
    level: 'medium',
  },
  {
    title: 'Memeriksa Kondisi Kesehatan di Rumah Sakit',
    lines: [
      { speaker: 'A', jp: 'こんにちは。今日は どうしましたか。', id: 'Halo. Hari ini ada keluhan apa?' },
      { speaker: 'B', jp: 'きのうの 夕方から ___1___ が 痛くて、少し 熱も あります。', id: 'Sejak kemarin sore kepala saya sakit, dan ada sedikit demam juga.' },
      { speaker: 'A', jp: '分かりました。のどを 見ますから、大きく ___2___ を 開けて ください。', id: 'Baik. Saya akan memeriksa tenggorokan, jadi tolong buka mulut lebar-lebar.' },
      { speaker: 'B', jp: 'はい、あー。先生、かぜでしょうか。', id: 'Ya, aaa. Dokter, apakah ini flu?' },
      { speaker: 'A', jp: 'ええ、少し のどが 赤いですね。薬を 出しますから、ご飯の あとで ___3___ ください。', id: 'Ya, tenggorokan agak merah ya. Saya berikan obat, jadi tolong minum setelah makan.' },
      { speaker: 'B', jp: 'ありがとう ございます。今日は 家で ゆっくり 休みます。', id: 'Terima kasih. Hari ini saya akan istirahat santai di rumah.' }
    ],
    answers: ['頭', '口', '飲んで'],
    distractors: ['足', '食べて'],
    exp: '(1) 頭が痛い = sakit kepala. (2) 口を開ける = membuka mulut. (3) 薬を飲む = minum obat (bentuk sopan 飲んでください).',
    level: 'medium',
  },
  {
    title: 'Suara Serak Setelah Menonton Pertandingan',
    lines: [
      { speaker: 'A', jp: 'あれ、高橋さん、___1___ が いつもと ちがいますね。風邪ですか。', id: 'Lho, Takahashi-san, suaramu berbeda dari biasanya ya. Masuk angin?' },
      { speaker: 'B', jp: 'いいえ、きのう サッカーの 試合を 見に 行って、大きい 声で 応援しすぎたんです。', id: 'Tidak, kemarin saya pergi menonton pertandingan sepak bola dan terlalu keras bersorak.' },
      { speaker: 'A', jp: 'なるほど！ それで ___2___ が いたく なったんですね。', id: 'Begitu rupanya! Karena itu tenggorokanmu jadi sakit ya.' },
      { speaker: 'B', jp: 'ええ、今朝 起きたら 声があまり 出なく なって しまいました。', id: 'Ya, saat bangun pagi ini suara saya jadi hampir tidak keluar.' },
      { speaker: 'A', jp: '今日は あまり 話さないで、___3___ お茶を たくさん 飲んで くださいね。', id: 'Hari ini jangan terlalu banyak bicara, dan banyaklah minum teh hangat ya.' },
      { speaker: 'B', jp: 'はい、そう します。あしたまでに なおると いいんですが。', id: 'Ya, saya akan melakukan itu. Semoga sembuh sebelum besok.' }
    ],
    answers: ['声', 'のど', '温かい'],
    distractors: ['顔', '冷たい'],
    exp: '(1) 声 (こえ) = suara. (2) のどがいたくなる = tenggorokan menjadi sakit. (3) 温かいお茶 = teh hangat (baik untuk tenggorokan, lawan dari 冷たい).',
    level: 'medium',
  },
  {
    title: 'Sepatu Baru Membuat Kaki Lecet',
    lines: [
      { speaker: 'A', jp: 'ユキさん、さっきから 歩くのが 遅いですね。___1___ が 痛いんですか。', id: 'Yuki-san, dari tadi jalanmu lambat ya. Apakah kakimu sakit?' },
      { speaker: 'B', jp: 'はい、今日 新しい 靴を はいて 来たんですが、少し きついんです。', id: 'Ya, hari ini saya datang memakai sepatu baru, tapi agak sempit.' },
      { speaker: 'A', jp: 'それは 大変ですね。ずいぶん 長く ___2___ ましたからね。', id: 'Itu susah sekali ya. Soalnya kita sudah berjalan cukup lama ya.' },
      { speaker: 'B', jp: 'ええ、右の かかとが 赤く なって しまいました。', id: 'Ya, tumit kanan saya sampai jadi merah.' },
      { speaker: 'A', jp: 'あそこの 喫茶店で ___3___ 休みましょうか。', id: 'Bagaimana kalau kita istirahat sebentar di kafe di sebelah sana?' },
      { speaker: 'B', jp: 'ありがとう！ すごく 助かります。', id: 'Terima kasih! Sangat terbantu.' }
    ],
    answers: ['足', '歩き', '少し'],
    distractors: ['手', '走り'],
    exp: '(1) 足 (あし) = kaki (sesuai konteks berjalan dan sepatu). (2) 歩きました = sudah berjalan. (3) 少し休みましょうか = mari istirahat sebentar.',
    level: 'easy',
  },
  {
    title: 'Wajah Memerah Karena Kepanasan',
    lines: [
      { speaker: 'A', jp: 'わあ、ケンタさん、___1___ が 真っ赤ですよ！ だいじょうぶですか。', id: 'Wah, Kenta-san, wajahmu merah sekali lho! Apakah baik-baik saja?' },
      { speaker: 'B', jp: 'はい、今 自転車で 駅まで 急いで 来たので、とても 暑いんです。', id: 'Ya, barusan saya buru-buru ke stasiun naik sepeda, jadi sangat panas.' },
      { speaker: 'A', jp: '今日は 三十五度も ありますからね。冷たい ___2___ を 飲みませんか。', id: 'Soalnya hari ini suhunya mencapai 35 derajat ya. Mau minum air dingin?' },
      { speaker: 'B', jp: 'ありがとう ございます！ のどが すごく かわいて いました。', id: 'Terima kasih! Tenggorokan saya sangat haus.' },
      { speaker: 'A', jp: '少し ___3___ 部屋で 休んで から 出かけましょう。', id: 'Ayo kita istirahat sebentar di ruangan yang sejuk dulu baru pergi.' },
      { speaker: 'B', jp: 'そうですね。汗が ひいたら 行きましょう。', id: 'Benar juga. Setelah keringat reda ayo kita pergi.' }
    ],
    answers: ['顔', '水', '涼しい'],
    distractors: ['歯', '熱い'],
    exp: '(1) 顔が真っ赤 = wajah merah padam. (2) 冷たい水を飲む = minum air dingin. (3) 涼しい部屋 = ruangan yang sejuk.',
    level: 'hard',
  },
  {
    title: 'Perut Kenyang Setelah Makan Ramen',
    lines: [
      { speaker: 'A', jp: 'ふう、ごちそうさまでした！ この 店の ラーメンは 本当に ___1___ ですね。', id: 'Huh, terima kasih atas makanannya! Ramen di kedai ini benar-benar enak ya.' },
      { speaker: 'B', jp: 'ええ、ギョーザも 食べましたから、___2___ が いっぱいです。', id: 'Ya, karena makan gyoza juga, perut saya penuh/kenyang.' },
      { speaker: 'A', jp: '私も です。食べすぎて 少し 苦しいぐらいですよ。', id: 'Saya juga. Sampai agak begah karena kebanyakan makan lho.' },
      { speaker: 'B', jp: 'すぐ 電車に 乗らないで、駅の まえの 公園を ___3___ しませんか。', id: 'Jangan langsung naik kereta, bagaimana kalau kita jalan-jalan santai di taman depan stasiun?' },
      { speaker: 'A', jp: 'いいですね！ 少し 歩くと 体に いいですからね。', id: 'Bagus sekali! Soalnya berjalan sedikit itu baik untuk tubuh ya.' },
      { speaker: 'B', jp: 'じゃあ、ゆっくり 話しながら 歩きましょう。', id: 'Kalau begitu, ayo jalan pelan-pelan sambil mengobrol.' }
    ],
    answers: ['おいしい', 'お腹', '散歩'],
    distractors: ['からい', '背中'],
    exp: '(1) おいしい = enak. (2) お腹がいっぱい = perut kenyang. (3) 公園を散歩する = berjalan-jalan santai di taman.',
    level: 'hard',
  },
  {
    title: 'Tangan Dingin di Musim Dingin',
    lines: [
      { speaker: 'A', jp: 'うわあ、今日の 風は 本当に 冷たいですね。', id: 'Wah, angin hari ini benar-benar dingin ya.' },
      { speaker: 'B', jp: 'ええ、外に 少し いただけなのに、___1___ が 氷のように 冷たく なりました。', id: 'Ya, padahal cuma sebentar di luar, tangan saya jadi sedingin es.' },
      { speaker: 'A', jp: '___2___ は 持って いませんか。', id: 'Apakah kamu tidak membawa sarung tangan?' },
      { speaker: 'B', jp: '今朝 急いで 家を 出たので、テーブルの 上に 忘れて しまいました。', id: 'Karena pagi ini buru-buru keluar rumah, saya kelupaan di atas meja.' },
      { speaker: 'A', jp: 'そこの 自販機で 温かい 飲み物を 買って、手を ___3___ しましょう。', id: 'Ayo beli minuman hangat di mesin penjual otomatis di sana, lalu hangatkan tangan.' },
      { speaker: 'B', jp: 'いい アイデアですね！ 温かい コーンスープに します。', id: 'Ide bagus ya! Saya pilih sup jagung hangat.' }
    ],
    answers: ['手', '手袋', '温かく'],
    distractors: ['首', '冷たく'],
    exp: '(1) 手 (て) = tangan. (2) 手袋 (てぶくろ) = sarung tangan. (3) 手を温かくする = menghangatkan tangan.',
    level: 'hard',
  },
  {
    title: 'Mulut Terbuka Lebar di Dokter Gigi',
    lines: [
      { speaker: 'A', jp: '今日は 右の 下の ___1___ を みますね。', id: 'Hari ini saya periksa gigi kanan bawah ya.' },
      { speaker: 'B', jp: 'はい、よろしく お願いします。少し どきどき します。', id: 'Ya, mohon bantuannya. Saya agak deg-degan.' },
      { speaker: 'A', jp: 'だいじょうぶですよ。では、___2___ を 大きく 開けて ください。', id: 'Tidak apa-apa lho. Kalau begitu, tolong buka mulut lebar-lebar.' },
      { speaker: 'B', jp: 'はい、分かりました。', id: 'Ya, baik.' },
      { speaker: 'A', jp: 'もし ___3___、左手を 上げて 教えて くださいね。', id: 'Kalau terasa sakit, tolong angkat tangan kiri untuk memberi tahu ya.' },
      { speaker: 'B', jp: 'はい、ありがとう ございます。', id: 'Ya, terima kasih.' }
    ],
    answers: ['歯', '口', '痛かったら'],
    distractors: ['鼻', '眠かったら'],
    exp: '(1) 歯 (は) = gigi. (2) 口を大きく開ける = membuka mulut lebar-lebar. (3) 痛かったら = jika sakit (bentuk ～たら dari 痛い).',
    level: 'easy',
  },
  {
    title: 'Menjaga Kesehatan Tubuh Sebelum Ujian',
    lines: [
      { speaker: 'A', jp: 'いよいよ 来週は 日本語の 試験ですね。勉強は 進みましたか。', id: 'Akhirnya minggu depan ujian bahasa Jepang ya. Apakah belajarmu sudah lancar?' },
      { speaker: 'B', jp: 'はい、毎日 頑張って います。でも、少し 疲れて きました。', id: 'Ya, setiap hari saya berusaha keras. Tapi sudah mulai agak lelah.' },
      { speaker: 'A', jp: '試験の まえに 風邪を ひいたら 大変ですから、___1___ に 気を つけて くださいね。', id: 'Karena gawat kalau masuk angin sebelum ujian, tolong jaga tubuh/kesehatan ya.' },
      { speaker: 'B', jp: 'そうですね。きのうは 夜 遅くまで 起きて いましたが、今晩は ___2___ 寝ます。', id: 'Benar juga. Kemarin saya begadang sampai larut malam, tapi malam ini saya akan tidur lebih awal.' },
      { speaker: 'A', jp: 'それが いいですよ。よく 食べて、よく 寝るのが 一番ですね。', id: 'Itu bagus sekali. Makan yang baik dan tidur yang cukup memang yang terbaik ya.' },
      { speaker: 'B', jp: 'はい！ ___3___ な 体で 試験を 受けたいです。', id: 'Ya! Saya ingin mengikuti ujian dengan tubuh yang sehat/bugar.' }
    ],
    answers: ['体', '早く', '元気'],
    distractors: ['頭', '遅く'],
    exp: '(1) 体に気をつける = menjaga kesehatan tubuh. (2) 早く寝る = tidur lebih awal (lawan dari 夜遅くまで起きる). (3) 元気な体 = tubuh yang sehat/bugar.',
    level: 'hard',
  }
];
