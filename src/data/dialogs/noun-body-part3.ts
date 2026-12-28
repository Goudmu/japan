import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_BODY_PART3: QuizDialogRaw[] = [
  {
    title: 'Peregangan Tubuh di Pagi Hari',
    lines: [
      { speaker: 'A', jp: 'おはようございます。田中さんは 毎朝 公園で 体操を して ___1___ ね。', id: 'Selamat pagi. Tanaka-san setiap pagi melakukan senam di taman ya.' },
      { speaker: 'B', jp: 'ええ、毎朝 六時半から 十五分ぐらい ___2___ を 動かして います。', id: 'Ya, setiap pagi dari jam 6.30 saya menggerakkan tubuh sekitar 15 menit.' },
      { speaker: 'A', jp: 'すごいですね！ 朝 運動すると 気持ちいいですか。', id: 'Hebat ya! Apakah terasa menyegarkan kalau berolahraga pagi?' },
      { speaker: 'B', jp: 'はい、とても すっきり しますよ。夜 ___3___ 朝の ほうが 空気が きれいですから。', id: 'Ya, sangat menyegarkan lho. Soalnya udara pagi lebih bersih daripada malam.' },
      { speaker: 'A', jp: '私も 最近 運動不足なので、明日から 一緒に やりませんか。', id: 'Saya juga akhir-akhir ini kurang olahraga, bagaimana kalau mulai besok kita lakukan bersama?' },
      { speaker: 'B', jp: 'いいですね！ じゃあ、明日の 朝 六時半に ここで 会いましょう。', id: 'Bagus sekali! Kalau begitu, mari bertemu di sini besok pagi jam 6.30.' }
    ],
    answers: ['います', '体', 'より'],
    distractors: ['あります', '声', 'から'],
    exp: '(1) Kebiasaan rutin memakai ～ています (しています). (2) 体を動かす = menggerakkan tubuh. (3) Perbandingan memakai ～より (daripada malam).',
    level: 'medium',
  },
  {
    title: 'Suara Kucing di Dekat Jendela',
    lines: [
      { speaker: 'A', jp: 'あれ、ちょっと 待って ください。外から かわいい ___1___ が 聞こえませんか。', id: 'Lho, tunggu sebentar. Apakah tidak terdengar suara lucu dari luar?' },
      { speaker: 'B', jp: '本当ですね。小さな 猫が 鳴いて いるようですよ。', id: 'Benar ya. Sepertinya anak kucing sedang mengeong lho.' },
      { speaker: 'A', jp: 'さっきから 窓の 近くで ずっと 鳴いて います。___2___ を すませて 聞いて ください。', id: 'Dari tadi terus mengeong di dekat jendela. Tolong pasang telinga dan dengarkan.' },
      { speaker: 'B', jp: 'あっ、あそこの 木の 下に 白い 子猫が いますよ！', id: 'Ah, di bawah pohon sebelah sana ada anak kucing putih lho!' },
      { speaker: 'A', jp: 'お腹が すいて いる ___3___ 鳴いて いるのかもしれませんね。', id: 'Mungkin ia mengeong karena perutnya lapar ya.' },
      { speaker: 'B', jp: 'かわいそうですね。少し 外へ 出て 様子を 見ましょう。', id: 'Kasihan ya. Ayo keluar sebentar dan lihat keadaannya.' }
    ],
    answers: ['声', '耳', 'から'],
    distractors: ['顔', '目', 'より'],
    exp: '(1) 声 (こえ) = suara orang/hewan. (2) 耳をすませる = memasang telinga/mendengarkan saksama. (3) Alasan memakai から (karena lapar).',
    level: 'medium',
  },
  {
    title: 'Sikat Gigi Baru di Toko Obat',
    lines: [
      { speaker: 'A', jp: 'すみません、新しい 歯ブラシを 買い ___1___ んですが、どこに ありますか。', id: 'Permisi, saya ingin membeli sikat gigi baru, ada di sebelah mana ya?' },
      { speaker: 'B', jp: '歯ブラシは あの 棚の 二段目に ありますよ。', id: 'Sikat gigi ada di rak itu tingkat kedua lho.' },
      { speaker: 'A', jp: 'ありがとうございます。種類が たくさん ありますね。どれが いいですか。', id: 'Terima kasih. Jenisnya ada banyak sekali ya. Mana yang bagus?' },
      { speaker: 'B', jp: 'これは 先が 細くて、奥の ___2___ まで きれいに 磨けますよ。', id: 'Yang ini ujungnya ramping, jadi bisa menyikat bersih sampai gigi bagian belakang lho.' },
      { speaker: 'A', jp: 'いいですね。普通の 歯ブラシ ___3___ 使いやすそうですね。', id: 'Bagus ya. Kelihatannya lebih mudah dipakai daripada sikat gigi biasa.' },
      { speaker: 'B', jp: 'はい、とても 人気が あります。歯磨き粉も 一緒に いかがですか。', id: 'Ya, sangat populer. Apakah mau sekalian pasta giginya?' },
      { speaker: 'A', jp: 'じゃあ、この 歯ブラシを 二本 ください。', id: 'Kalau begitu, saya minta dua buah sikat gigi ini.' }
    ],
    answers: ['たい', '歯', 'より'],
    distractors: ['ます', '鼻', 'まで'],
    exp: '(1) Keinginan memakai ～たい (買いたいんです). (2) 歯 (は) = gigi. (3) Perbandingan memakai ～より (daripada sikat gigi biasa).',
    level: 'medium',
  },
  {
    title: 'Hidung Gatal Saat Membersihkan Kamar',
    lines: [
      { speaker: 'A', jp: 'うっ、はくしょん！ ほこりが 多くて ___1___ が むずむず します。', id: 'Uh, hatsyi! Karena banyak debu, hidung saya terasa gatal.' },
      { speaker: 'B', jp: '大丈夫ですか。ずっと 本棚の 上を 掃除して います ___2___ ね。', id: 'Apakah baik-baik saja? Soalnya dari tadi kamu membersihkan atas rak buku ya.' },
      { speaker: 'A', jp: 'ええ、___3___ にも 少し ほこりが 入ったみたいです。', id: 'Ya, sepertinya sedikit debu juga masuk ke mata.' },
      { speaker: 'B', jp: '窓を 全部 開けましょう。その ほうが 空気が きれいに なりますよ。', id: 'Ayo kita buka semua jendela. Dengan begitu udaranya jadi lebih bersih lho.' },
      { speaker: 'A', jp: 'ありがとう。私も マスクを して 続けます。', id: 'Terima kasih. Saya juga akan memakai masker lalu melanjutkan.' },
      { speaker: 'B', jp: '無理しないで、少し 休んで くださいね。', id: 'Jangan memaksakan diri, tolong istirahat sebentar ya.' }
    ],
    answers: ['鼻', 'から', '目'],
    distractors: ['耳', 'より', '足'],
    exp: '(1) 鼻がむずむずする = hidung terasa gatal (bersin). (2) ～からね = soalnya/karena. (3) 目にほこりが入る = debu masuk ke mata.',
    level: 'medium',
  },
  {
    title: 'Menghafal Nama dan Wajah Teman Baru',
    lines: [
      { speaker: 'A', jp: '今月から 新しい クラスに なりましたね。もう みんなの 名前を 覚えましたか。', id: 'Mulai bulan ini sudah masuk kelas baru ya. Apakah kamu sudah menghafal nama semua orang?' },
      { speaker: 'B', jp: 'まだ 半分ぐらいです。人数が 多い ___1___、なかなか 覚えられません。', id: 'Baru sekitar setengahnya. Karena jumlah orangnya banyak, susah dihafal.' },
      { speaker: 'A', jp: '私も です。___2___ は 覚えて いるんですが、名前が 出て こないんです。', id: 'Saya juga. Wajahnya saya ingat, tapi namanya tidak muncul di ingatan.' },
      { speaker: 'B', jp: 'わかります！ 去年 ___3___ クラスメートが 十人も 増えましたからね。', id: 'Saya mengerti! Soalnya teman sekelas bertambah sampai 10 orang dibanding tahun lalu.' },
      { speaker: 'A', jp: 'ノートに 名前と 特徴を 書くと、頭に 入りやすいですよ。', id: 'Kalau menulis nama dan ciri-cirinya di buku catatan, lebih mudah masuk ke kepala lho.' },
      { speaker: 'B', jp: 'なるほど、いい 方法ですね。昼休みに みんなと 話して みませんか。', id: 'Begitu ya, cara yang bagus. Bagaimana kalau saat istirahat siang kita coba mengobrol dengan semuanya?' },
      { speaker: 'A', jp: 'はい、そう しましょう！', id: 'Ya, ayo kita lakukan itu!' }
    ],
    answers: ['から', '顔', 'より'],
    distractors: ['まで', '首', 'でも'],
    exp: '(1) Alasan memakai から (karena jumlahnya banyak). (2) 顔 (かお) = wajah (ingat wajah tapi lupa nama). (3) 去年より = dibandingkan tahun lalu.',
    level: 'medium',
  },
  {
    title: 'Berjalan Kaki ke Stasiun Setiap Hari',
    lines: [
      { speaker: 'A', jp: '木村さんは 会社まで 毎日 どうやって 通って ___1___ か。', id: 'Kimura-san setiap hari pulang-pergi ke kantor naik apa?' },
      { speaker: 'B', jp: '家から 駅まで 二十分ぐらい 歩いて、それから 電車に 乗ります。', id: 'Saya berjalan kaki sekitar 20 menit dari rumah ke stasiun, lalu naik kereta.' },
      { speaker: 'A', jp: '二十分も 歩くんですか。バスを 使わないんですか。', id: 'Berjalan kaki sampai 20 menit? Tidak memakai bus?' },
      { speaker: 'B', jp: 'ええ、歩くのは ___2___ の 運動に なりますから。おかげで 体も 丈夫に なりました。', id: 'Ya, karena berjalan menjadi olahraga untuk kaki. Berkat itu tubuh saya juga jadi kuat.' },
      { speaker: 'A', jp: 'すばらしいですね。私も 週末は 少し 歩き ___3___ です。', id: 'Luar biasa ya. Saya juga ingin sedikit berjalan kaki saat akhir pekan.' },
      { speaker: 'B', jp: 'じゃあ、今度の 日曜日に 川沿いを 一緒に 歩きませんか。', id: 'Kalau begitu, bagaimana kalau hari Minggu nanti kita jalan bersama di sepanjang sungai?' }
    ],
    answers: ['います', '足', 'たい'],
    distractors: ['あります', '頭', 'ます'],
    exp: '(1) Kebiasaan harian memakai ～ています (通っていますか). (2) 足の運動 = olahraga kaki (sesuai 歩く). (3) Keinginan memakai ～たいです (歩きたいです).',
    level: 'medium',
  },
  {
    title: 'Syal Hangat untuk Melindungi Leher',
    lines: [
      { speaker: 'A', jp: 'うわあ、今日は 昨日 ___1___ ずっと 寒いですね。', id: 'Wah, hari ini jauh lebih dingin daripada kemarin ya.' },
      { speaker: 'B', jp: '本当に そうですね。風が 冷たくて ___2___ が とても 寒いです。', id: 'Benar sekali. Anginnya dingin sehingga leher saya sangat kedinginan.' },
      { speaker: 'A', jp: 'マフラーを 巻いて いないんですか。', id: 'Apakah kamu tidak memakai syal?' },
      { speaker: 'B', jp: 'はい、家に 忘れて しまいました。駅前の デパートで 新しいのを 買い ___3___ です。', id: 'Ya, saya kelupaan di rumah. Saya ingin membeli yang baru di department store depan stasiun.' },
      { speaker: 'A', jp: 'いいですね。暖かい マフラーを すると、体 全体が 温まりますよ。', id: 'Bagus ya. Kalau memakai syal yang hangat, seluruh tubuh akan terasa hangat lho.' },
      { speaker: 'B', jp: 'じゃあ、ちょっと 寄って 行っても いいですか。', id: 'Kalau begitu, bolehkah kita mampir sebentar?' },
      { speaker: 'A', jp: 'もちろん です。一緒に 選びましょう。', id: 'Tentu saja. Ayo kita pilih bersama.' }
    ],
    answers: ['より', '首', 'たい'],
    distractors: ['から', '歯', 'ない'],
    exp: '(1) Perbandingan 昨日より = daripada kemarin. (2) 首 (くび) = leher (sesuai konteks マフラー = syal). (3) Keinginan memakai ～たいです (買いたいです).',
    level: 'medium',
  },
  {
    title: 'Tangan Kotor Setelah Berkebun',
    lines: [
      { speaker: 'A', jp: '庭の 花に 水を やって、雑草を 抜きましたよ。', id: 'Saya sudah menyiram bunga di taman dan mencabut rumput liar lho.' },
      { speaker: 'B', jp: 'お疲れさま！ わあ、___1___ が 土で 真っ黒に なって いますね。', id: 'Terima kasih kerja kerasnya! Wah, tanganmu jadi hitam kotor oleh tanah ya.' },
      { speaker: 'A', jp: '本当だ。今 庭の 水道で 洗って きます。', id: 'Benar juga. Sekarang saya cuci dulu di keran taman.' },
      { speaker: 'B', jp: '爪の 間も きれいに 洗って ___2___ ね。もうすぐ おやつの 時間ですよ。', id: 'Tolong cuci bersih juga sela-sela kukunya ya. Sebentar lagi waktu camilan lho.' },
      { speaker: 'A', jp: 'わあ、うれしいです！ たくさん 動いたから ___3___ が ペコペコです。', id: 'Wah, senangnya! Karena banyak bergerak, perut saya keroncongan.' },
      { speaker: 'B', jp: '冷たい 麦茶と おにぎりを 用意して ありますから、すぐ 食べましょう。', id: 'Saya sudah menyiapkan teh jelai dingin dan onigiri, jadi ayo segera makan.' }
    ],
    answers: ['手', 'ください', 'お腹'],
    distractors: ['耳', 'ません', '背中'],
    exp: '(1) 手 (て) = tangan (kotor tanah saat berkebun, cocok dengan 爪 = kuku). (2) Permintaan sopan memakai ～てください. (3) お腹がペコペコ = perut sangat lapar/keroncongan.',
    level: 'medium',
  },
  {
    title: 'Sakit Perut di Sekolah',
    lines: [
      { speaker: 'A', jp: 'マリアさん、さっきから 元気が ありませんね。___1___ が 少し 青いですよ。', id: 'Maria-san, dari tadi kamu tampak tidak bersemangat ya. Wajahmu agak pucat lho.' },
      { speaker: 'B', jp: 'すみません、一時間目の あとから ___2___ が きりきり 痛むんです。', id: 'Maaf, sejak setelah jam pelajaran pertama perut saya terasa melilit sakit.' },
      { speaker: 'A', jp: 'それは 大変ですね。朝ご飯は 食べましたか。', id: 'Itu gawat ya. Apakah kamu sudah makan sarapan?' },
      { speaker: 'B', jp: 'はい、食べました。でも、冷たい 牛乳を 急いで 飲んだ ___3___ かもしれません。', id: 'Ya, sudah makan. Tapi mungkin karena saya minum susu dingin buru-buru.' },
      { speaker: 'A', jp: '次の 授業は 無理しないで、保健室へ 行って ください。', id: 'Pelajaran berikutnya jangan dipaksakan, tolong pergi ke ruang UKS.' },
      { speaker: 'B', jp: 'はい、ありがとう ございます。先生に 伝えて きます。', id: 'Ya, terima kasih. Saya akan memberi tahu guru dulu.' },
      { speaker: 'A', jp: 'かばんは 私が 持って 行きますから、ゆっくり 歩いて くださいね。', id: 'Tasmu akan saya bawakan, jadi tolong jalan pelan-pelan ya.' }
    ],
    answers: ['顔', 'お腹', 'から'],
    distractors: ['声', '首', 'より'],
    exp: '(1) 顔が青い = wajah pucat. (2) お腹が痛む = perut sakit (sesuai minum susu dingin). (3) Alasan memakai から (mungkin karena minum buru-buru).',
    level: 'medium',
  },
  {
    title: 'Mengeringkan Kepala Setelah Kehujanan',
    lines: [
      { speaker: 'A', jp: 'ただいま！ 急に 雨が 降って きて、すっかり ぬれて しまいました。', id: 'Aku pulang! Tiba-tiba turun hujan, jadi aku basah kuyup.' },
      { speaker: 'B', jp: 'まあ、大変！ ___1___ から 水が たれて いますよ。すぐ この タオルを 使って ください。', id: 'Wah, gawat! Air menetes dari kepalamu lho. Tolong segera pakai handuk ini.' },
      { speaker: 'A', jp: 'ありがとう。傘を 持って いませんでした ___2___、駅まで 走ったんです。', id: 'Terima kasih. Karena tidak membawa payung, aku berlari sampai stasiun.' },
      { speaker: 'B', jp: '___3___ が 冷えると 風邪を ひきますよ。早く 乾いた 服に 着替えましょう。', id: 'Kalau tubuh kedinginan nanti masuk angin lho. Ayo cepat ganti dengan baju kering.' },
      { speaker: 'A', jp: 'はい、すぐ 着替えます。ドライヤーも 貸して ください。', id: 'Ya, aku segera ganti baju. Tolong pinjamkan pengering rambut juga.' },
      { speaker: 'B', jp: '洗面所に 置いて ありますよ。熱い スープも 作って おきますね。', id: 'Sudah ditaruh di kamar mandi/wastafel lho. Aku buatkan sup panas juga ya.' }
    ],
    answers: ['頭', 'から', '体'],
    distractors: ['口', 'より', '耳'],
    exp: '(1) 頭 (あたま) = kepala (sesuai air menetes dan pengering rambut). (2) Alasan memakai から (karena tidak membawa payung). (3) 体が冷える = tubuh menjadi dingin.',
    level: 'medium',
  },
  {
    title: 'Pemeriksaan Mata di Klinik',
    lines: [
      { speaker: 'A', jp: '最近 細かい 字を 読むと すぐ 疲れる ___1___、眼科へ 来ました。', id: 'Karena akhir-akhir ini langsung lelah saat membaca huruf kecil, saya datang ke klinik mata.' },
      { speaker: 'B', jp: 'そうですか。毎日 スマホや パソコンを 長い 時間 見て いますか。', id: 'Begitu ya. Apakah setiap hari melihat ponsel atau komputer dalam waktu lama?' },
      { speaker: 'A', jp: 'はい、仕事で 一日 八時間ぐらい 画面を 見て います。頭も 痛く なる ことが あります。', id: 'Ya, karena pekerjaan saya melihat layar sekitar 8 jam sehari. Kadang kepala juga jadi sakit.' },
      { speaker: 'B', jp: 'それは ___2___ が かなり 乾いて 疲れて いますね。目薬を 出しますよ。', id: 'Itu mata Anda sudah cukup kering dan lelah ya. Saya akan meresepkan obat tetes mata.' },
      { speaker: 'A', jp: 'ありがとうございます。仕事中は どんな ことに 気を つけたら いいですか。', id: 'Terima kasih. Selama bekerja, hal seperti apa yang harus saya perhatikan?' },
      { speaker: 'B', jp: '一時間に 一回は 画面から 目を 離して、少し 休ま ___3___ なりません。', id: 'Sekali dalam satu jam Anda harus mengalihkan mata dari layar dan beristirahat sebentar.' },
      { speaker: 'A', jp: '分かりました。暗い 部屋で スマホを 見るのも よくないですね。', id: 'Mengerti. Melihat ponsel di ruangan gelap juga tidak baik ya.' },
      { speaker: 'B', jp: 'ええ、暗い ところで 見ては いけませんよ。どうぞ お大事に。', id: 'Ya, tidak boleh melihatnya di tempat gelap lho. Semoga lekas membaik.' }
    ],
    answers: ['ので', '目', 'なければ'],
    distractors: ['けれど', '耳', 'なくても'],
    exp: '(1) Alasan halus memakai ～ので (karena cepat lelah). (2) 目が乾く = mata kering (sesuai 眼科 dan 目薬). (3) Keharusan memakai ～なければなりません.',
    level: 'hard',
  },
  {
    title: 'Pelajaran Musik dan Latihan Suara',
    lines: [
      { speaker: 'A', jp: '来月の 発表会で 歌う ことになったんですが、大きい ___1___ が なかなか 出ないんです。', id: 'Bulan depan saya akan menyanyi di acara pertunjukan, tapi suara keras susah sekali keluar.' },
      { speaker: 'B', jp: '歌う ___2___、ちゃんと 準備運動を して いますか。', id: 'Sebelum bernyanyi, apakah kamu sudah melakukan pemanasan dengan benar?' },
      { speaker: 'A', jp: 'いいえ、あまり して いません。どんな 練習を すれば いいですか。', id: 'Tidak, saya jarang melakukannya. Latihan seperti apa yang sebaiknya saya lakukan?' },
      { speaker: 'B', jp: 'まず 鏡を 見 ___3___、口を 大きく 開けて 「あ・い・う・え・お」と 言って みて ください。', id: 'Pertama, sambil melihat cermin, coba buka mulut lebar-lebar dan ucapkan "a-i-u-e-o".' },
      { speaker: 'A', jp: 'なるほど！ 毎日 続ければ 少しは 上手に なるでしょうか。', id: 'Begitu rupanya! Kalau dilanjutkan setiap hari, apakah akan jadi sedikit lebih mahir?' },
      { speaker: 'B', jp: 'ええ、お腹から 息を 出す 練習を すれば、きっと よく 響くように なると 思いますよ。', id: 'Ya, kalau berlatih mengeluarkan napas dari perut, saya rasa pasti akan bergema dengan baik lho.' },
      { speaker: 'A', jp: '分かりました。今日から 毎日 練習して みます！', id: 'Mengerti. Mulai hari ini saya akan coba berlatih setiap hari!' }
    ],
    answers: ['声', 'まえに', 'ながら'],
    distractors: ['首', 'あとで', 'たり'],
    exp: '(1) 大きい声が出る = suara keras keluar (konteks bernyanyi). (2) 歌うまえに = sebelum bernyanyi (untuk pemanasan). (3) 鏡を見ながら = sambil melihat cermin.',
    level: 'hard',
  },
  {
    title: 'Membeli Krim Tangan untuk Ibu',
    lines: [
      { speaker: 'A', jp: 'もうすぐ 母の 誕生日な ___1___、プレゼントを 探して いるんです。', id: 'Karena sebentar lagi ulang tahun ibu, saya sedang mencari hadiah.' },
      { speaker: 'B', jp: 'すてきですね。何か 決まって いますか。', id: 'Bagus sekali ya. Apakah sudah memutuskan sesuatu?' },
      { speaker: 'A', jp: '母は 毎日 食器を 洗うので、冬に なると ___2___ が 荒れて しまうんです。', id: 'Karena ibu setiap hari mencuci piring, saat musim dingin tangannya jadi kasar/pecah-pecah.' },
      { speaker: 'B', jp: 'それなら、いい 香りの ハンドクリームを ___3___ と 喜ぶと 思いますよ。', id: 'Kalau begitu, saya rasa beliau akan senang jika kamu memberinya krim tangan beraroma harum lho.' },
      { speaker: 'A', jp: 'いいですね！ 去年 姉が 母に 顔の クリームを あげた けれど、とても 喜んで いました。', id: 'Bagus sekali! Tahun lalu kakak perempuan memberi ibu krim wajah, dan beliau sangat senang.' },
      { speaker: 'B', jp: '駅ビルの 三階に いい お店が ありますよ。', id: 'Di lantai 3 gedung stasiun ada toko yang bagus lho.' },
      { speaker: 'A', jp: '教えて くれて ありがとう ございます。帰り道に 見て みます。', id: 'Terima kasih sudah memberi tahu. Saya akan coba lihat di jalan pulang.' },
      { speaker: 'B', jp: 'きっと お母さんに 似合う ものが 見つかりますよ。', id: 'Pasti akan ketemu yang cocok untuk ibumu lho.' }
    ],
    answers: ['ので', '手', 'あげる'],
    distractors: ['けれど', '足', 'もらう'],
    exp: '(1) Alasan memakai ～ので (karena sebentar lagi ulang tahun). (2) 手が荒れる = kulit tangan kasar/pecah-pecah (sesuai mencuci piring & hand cream). (3) Memberi hadiah kepada ibu memakai あげる.',
    level: 'hard',
  },
  {
    title: 'Aturan Makan Sebelum Pemeriksaan Kesehatan',
    lines: [
      { speaker: 'A', jp: '来週の 火曜日に 会社の 健康診断が ありますね。', id: 'Selasa minggu depan ada pemeriksaan kesehatan kantor ya.' },
      { speaker: 'B', jp: 'ええ、私は 午前 九時からです。前の 日の 夜は 何時までに 食べれば いいですか。', id: 'Ya, saya mulai jam 9 pagi. Malam sebelumnya sebaiknya makan paling lambat jam berapa?' },
      { speaker: 'A', jp: '夜 九時以降は 何も 食べては ___1___ と 紙に 書いて ありましたよ。', id: 'Di kertas tertulis bahwa setelah jam 9 malam tidak boleh makan apa pun lho.' },
      { speaker: 'B', jp: 'そうですか。朝 お水を 少し 飲ん ___2___ いいですか。', id: 'Begitu ya. Pagi harinya bolehkah minum sedikit air putih?' },
      { speaker: 'A', jp: 'コップ 一杯ぐらいなら 大丈夫だそうです。でも、コーヒーや ジュースは だめですよ。', id: 'Katanya kalau sekitar segelas tidak apa-apa. Tapi kopi atau jus tidak boleh lho.' },
      { speaker: 'B', jp: '分かりました。朝 ___3___ が すいて 大変そうですね。', id: 'Mengerti. Paginya perut pasti lapar dan berat sekali ya.' },
      { speaker: 'A', jp: '検査が 終わって から、近くの 店で 一緒に 美味しい 朝ご飯を 食べましょう。', id: 'Setelah pemeriksaan selesai, ayo kita makan sarapan enak bersama di kedai dekat sana.' },
      { speaker: 'B', jp: 'それが いいですね！ それを 楽しみに 頑張ります。', id: 'Itu bagus sekali! Saya akan bertahan menantikan itu.' }
    ],
    answers: ['いけません', 'でも', 'お腹'],
    distractors: ['います', 'から', '頭'],
    exp: '(1) Larangan memakai ～てはいけません (食べてはいけません). (2) Meminta izin memakai ～てもいいですか (飲んでもいいですか). (3) お腹がすく = perut lapar.',
    level: 'hard',
  },
  {
    title: 'Kaki Terkilir Saat Naik Tangga',
    lines: [
      { speaker: 'A', jp: 'あれ、佐々木さん、どうしたんですか。包帯を 巻いて いますね。', id: 'Lho, Sasaki-san, ada apa? Kamu memakai perban ya.' },
      { speaker: 'B', jp: 'きのう 駅の 階段で 転んで、右の ___1___ を ひねって しまったんです。', id: 'Kemarin saya jatuh di tangga stasiun, lalu kaki kanan saya terkilir.' },
      { speaker: 'A', jp: 'えっ、大丈夫ですか！ 私も 前に 同じ けがを した ___2___ が ありますよ。', id: 'Eh, apakah baik-baik saja! Saya dulu juga pernah mengalami cedera yang sama lho.' },
      { speaker: 'B', jp: '本当ですか。すぐ 病院へ 行って、医者に みて ___3___ ました。', id: 'Benarkah? Saya langsung pergi ke rumah sakit dan diperiksa oleh dokter.' },
      { speaker: 'A', jp: '骨は 大丈夫でしたか。', id: 'Apakah tulangnya baik-baik saja?' },
      { speaker: 'B', jp: '幸い 折れて いませんでした けれど、一週間は 走っては いけないと 言われました。', id: 'Untungnya tidak patah, tapi saya dibilang tidak boleh berlari selama satu minggu.' },
      { speaker: 'A', jp: 'それは よかったですね。重い 荷物が あったら、いつでも 手伝いますから 言って くださいね。', id: 'Syukurlah ya. Kalau ada barang berat, saya siap membantu kapan saja jadi bilang ya.' }
    ],
    answers: ['足', 'こと', 'もらい'],
    distractors: ['首', 'とき', 'あげ'],
    exp: '(1) 右の足をひねる = kaki kanan terkilir (sesuai jatuh di tangga & dilarang berlari). (2) Pengalaman memakai ～たことがあります. (3) Diperiksa oleh dokter memakai みて もらいました.',
    level: 'hard',
  },
  {
    title: 'Sakit Telinga Saat Naik Pesawat',
    lines: [
      { speaker: 'A', jp: '来月 初めて 飛行機に 乗るんですが、少し 緊張して いるんです。', id: 'Bulan depan saya pertama kali naik pesawat, jadi saya agak tegang.' },
      { speaker: 'B', jp: 'そうですか。楽しみですね！ でも、高い 所へ 上がると ___1___ が 痛く なる ことが ありますよ。', id: 'Begitu ya. Menyenangkan ya! Tapi saat naik ke tempat tinggi, kadang telinga bisa terasa sakit lho.' },
      { speaker: 'A', jp: 'えっ、本当ですか。どうして 痛く なるんですか。', id: 'Eh, benarkah? Kenapa bisa jadi sakit?' },
      { speaker: 'B', jp: '外の 空気の 変化の せいだそうです。私も 以前 とても 痛く なった ___2___ が あります。', id: 'Katanya karena perubahan udara di luar. Saya dulu juga pernah merasa sangat sakit.' },
      { speaker: 'A', jp: '痛く なったら、どう すれば いいですか。', id: 'Kalau jadi sakit, sebaiknya bagaimana?' },
      { speaker: 'B', jp: '飴を なめ ___3___ 乗ったり、大きく 口を 開けて あくびを したり すると 楽に なると 思いますよ。', id: 'Saya rasa akan lebih lega kalau naik sambil makan permen atau membuka mulut lebar untuk menguap lho.' },
      { speaker: 'A', jp: 'なるほど、いい ことを 聞きました！ 空港で 飴を 買って おきます。', id: 'Begitu rupanya, info yang bagus sekali! Saya akan beli permen dulu di bandara.' },
      { speaker: 'B', jp: 'ええ、そう して ください。楽しい 旅行に なりますように！', id: 'Ya, lakukan itu ya. Semoga perjalanannya menyenangkan!' }
    ],
    answers: ['耳', 'こと', 'ながら'],
    distractors: ['鼻', 'まえ', 'てから'],
    exp: '(1) 耳 (みみ) = telinga (sakit telinga saat naik pesawat). (2) Pengalaman lampau memakai ～たことがあります. (3) 飴をなめながら = sambil makan permen.',
    level: 'hard',
  },
  {
    title: 'Menjaga Wajah dan Hidung Saat Alergi',
    lines: [
      { speaker: 'A', jp: '春は 暖かくて 好きです ___1___、花粉が 多くて 困りますね。', id: 'Musim semi itu hangat jadi saya suka, tapi serbuk sarinya banyak sehingga merepotkan ya.' },
      { speaker: 'B', jp: '本当に そうですね。外を 歩くだけで ___2___ が 止まらなく なります。', id: 'Benar sekali. Hanya berjalan di luar saja ingus/hidung jadi tidak berhenti.' },
      { speaker: 'A', jp: '私は 外から 帰って ___3___、すぐ 顔を 洗って 服の 花粉を 落とすように して います。', id: 'Kalau saya, setelah pulang dari luar, saya langsung mencuci muka dan membersihkan serbuk sari di baju.' },
      { speaker: 'B', jp: 'それは いい 習慣ですね。私は 薬を 飲んだり、眼鏡を かけたり して います。', id: 'Itu kebiasaan yang bagus ya. Kalau saya minum obat, memakai kacamata, dan sebagainya.' },
      { speaker: 'A', jp: '眼鏡を かけると、目も 楽に なりますか。', id: 'Kalau memakai kacamata, apakah mata juga jadi lebih nyaman?' },
      { speaker: 'B', jp: 'ええ、かなり ちがうと 思いますよ。洗濯物も 外に 干さない ほうが いいそうです。', id: 'Ya, saya rasa cukup berbeda lho. Katanya jemuran juga sebaiknya tidak dijemur di luar.' },
      { speaker: 'A', jp: 'ありがとう ございます。私も 部屋の中に 干す ことに します。', id: 'Terima kasih. Saya juga akan menjemur di dalam ruangan saja.' }
    ],
    answers: ['けれど', '鼻水', 'から'],
    distractors: ['ので', '顔色', 'まえに'],
    exp: '(1) Pertentangan memakai けれど (suka tapi merepotkan). (2) 鼻水 (はなみず) = ingus/pilek (sesuai alergi serbuk sari). (3) 帰ってから = setelah pulang.',
    level: 'hard',
  },
  {
    title: 'Merawat Gigi Agar Tidak Berlubang',
    lines: [
      { speaker: 'A', jp: '最近 半年に 一回、歯医者へ 定期検診に 通って いるんです。', id: 'Akhir-akhir ini setiap setengah tahun sekali saya rutin pergi ke dokter gigi untuk pemeriksaan berkala.' },
      { speaker: 'B', jp: 'えらいですね！ 痛く ないのに 行って いるんですか。', id: 'Hebat ya! Padahal tidak sakit tapi kamu tetap pergi?' },
      { speaker: 'A', jp: 'ええ、虫歯に なる ___1___ 予防した ほうが いいと 思いますから。', id: 'Ya, karena saya rasa lebih baik mencegah sebelum menjadi gigi berlubang.' },
      { speaker: 'B', jp: 'たしかに そうですね。私は 甘い ものが 好きです ___2___、歯を 磨く 時間が 短いです。', id: 'Memang benar ya. Saya suka makanan manis, tapi waktu menggosok gigi saya singkat.' },
      { speaker: 'A', jp: '先生に よると、一回 三分ぐらい 丁寧に ___3___ を 磨か なければ ならないそうですよ。', id: 'Menurut dokter, katanya sekali gosok kita harus menyikat gigi dengan teliti sekitar 3 menit lho.' },
      { speaker: 'B', jp: '三分も ですか！ 私は 一分ぐらいしか 磨いて いませんでした。', id: 'Sampai 3 menit! Saya cuma menggosok sekitar 1 menit saja.' },
      { speaker: 'A', jp: '音楽を 聞きながら 磨くと、あっという間に 三分 たつので おすすめですよ。', id: 'Kalau menggosok sambil mendengarkan musik, 3 menit berlalu dalam sekejap jadi saya sarankan lho.' },
      { speaker: 'B', jp: 'それは いいですね。今晩から やって みます！', id: 'Itu bagus sekali. Mulai malam ini saya coba!' }
    ],
    answers: ['まえに', 'けれど', '歯'],
    distractors: ['あとで', 'ので', '声'],
    exp: '(1) 虫歯になるまえに = sebelum menjadi gigi berlubang. (2) Pertentangan memakai けれど (suka manis tapi sebentar gosok gigi). (3) 歯を磨く = menggosok gigi.',
    level: 'hard',
  },
  {
    title: 'Pijat Leher dan Bahu untuk Ayah',
    lines: [
      { speaker: 'A', jp: 'お父さん、今週は 残業が 続いて 大変そうでしたね。', id: 'Ayah, minggu ini lembur terus-menerus jadi kelihatannya berat sekali ya.' },
      { speaker: 'B', jp: 'ああ、パソコンの 前に ずっと 座って いた ___1___、首も 肩も ガチガチだよ。', id: 'Iya, karena terus duduk di depan komputer, leher maupun bahu terasa kaku sekali.' },
      { speaker: 'A', jp: 'じゃあ、私が ___2___ と 肩を もんで あげましょうか。', id: 'Kalau begitu, maukah aku pijatkan leher dan bahu?' },
      { speaker: 'B', jp: '本当かい？ それは 助かるよ。ぜひ お願いするよ。', id: 'Benarkah? Itu sangat membantu. Tolong sekali ya.' },
      { speaker: 'A', jp: 'テレビを 見 ___3___ ゆっくり 座って いて くださいね。強さは これぐらいで いいですか。', id: 'Tolong duduk santai sambil menonton TV ya. Kekuatannya segini cukup?' },
      { speaker: 'B', jp: 'うん、ちょうど いいよ！ とても 上手に なったね。体が すごく 楽に なったよ。', id: 'Iya, pas sekali! Kamu jadi sangat pandai ya. Tubuhku terasa sangat lega.' },
      { speaker: 'A', jp: 'よかった！ 疲れた ときは いつでも 言って くださいね。', id: 'Syukurlah! Kalau lelah bilang saja kapan pun ya.' }
    ],
    answers: ['ので', '首', 'ながら'],
    distractors: ['けれど', '足', 'てから'],
    exp: '(1) Alasan memakai ～ので (karena terus duduk di depan komputer). (2) 首と肩をもむ = memijat leher dan bahu (sesuai kalimat sebelumnya). (3) テレビを見ながら = sambil menonton TV.',
    level: 'hard',
  },
  {
    title: 'Kebiasaan Sehat di Hari Libur',
    lines: [
      { speaker: 'A', jp: '山本さんは いつも 元気ですね。休みの 日は どんな ことを して いますか。', id: 'Yamamoto-san selalu bugar ya. Di hari libur kamu melakukan hal seperti apa?' },
      { speaker: 'B', jp: '近くの プールで 泳い ___1___、公園を 散歩したり して います。', id: 'Saya berenang di kolam renang dekat rumah, jalan-jalan di taman, dan sebagainya.' },
      { speaker: 'A', jp: 'すごいですね！ 私は 疲れて いると、つい 昼まで 寝て しまいます。', id: 'Hebat ya! Kalau saya sedang lelah, sering tanpa sadar tidur sampai siang.' },
      { speaker: 'B', jp: '休むのも 大切です けれど、少し ___2___ を 動かした ほうが 頭も すっきり すると 思いますよ。', id: 'Beristirahat juga penting, tapi saya rasa kalau sedikit menggerakkan tubuh, kepala juga jadi lebih segar lho.' },
      { speaker: 'A', jp: 'なるほど。今度の 土曜日、その プールに 私も 一緒に 行っ ___3___ いいですか。', id: 'Begitu rupanya. Sabtu nanti, bolehkah saya ikut pergi ke kolam renang itu bersama?' },
      { speaker: 'B', jp: 'もちろん です！ 泳いで から、隣の カフェで 野菜の 多い ランチを 食べましょう。', id: 'Tentu saja! Setelah berenang, ayo makan siang yang banyak sayuran di kafe sebelah.' },
      { speaker: 'A', jp: '楽しみですね。水着と タオルを 用意して おきます。', id: 'Menyenangkan ya. Saya akan menyiapkan baju renang dan handuk dulu.' },
      { speaker: 'B', jp: 'はい、無理しないで 楽しく 続けましょうね。', id: 'Ya, jangan memaksakan diri dan mari kita lanjutkan dengan senang hati ya.' }
    ],
    answers: ['だり', '体', 'ても'],
    distractors: ['たり', '口', 'てから'],
    exp: '(1) Bentuk ～たり dari 泳ぐ adalah 泳いだり (berpasangan dengan 散歩したり). (2) 体を動かす = menggerakkan tubuh. (3) Meminta izin memakai ～てもいいですか (行ってもいいですか).',
    level: 'hard',
  }
];
