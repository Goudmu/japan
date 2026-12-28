import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_BODY: QuizDialogRaw[] = [
  {
    title: 'Sakit Kepala Sejak Pagi',
    lines: [
      { speaker: 'A', jp: 'あれ、顔色が 悪いですね。どうしたん ___1___ か。', id: 'Lho, wajahmu pucat ya. Ada apa?' },
      { speaker: 'B', jp: '実は、今朝から ___2___ が 少し 痛いんです。', id: 'Sebenarnya, sejak pagi tadi kepala saya agak sakit.' },
      { speaker: 'A', jp: '熱は ありますか。昨日 遅くまで 働きましたか。', id: 'Apakah ada demam? Kemarin bekerja sampai larut?' },
      { speaker: 'B', jp: '熱は ありませんが、あまり よく 眠れませんでした。', id: 'Demam tidak ada, tapi saya tidak bisa tidur nyenyak.' },
      { speaker: 'A', jp: 'それは いけませんね。薬を 飲んで、今日は 早く ___3___ ほうが いいですよ。', id: 'Itu tidak baik ya. Sebaiknya minum obat dan hari ini cepat tidur lho.' },
      { speaker: 'B', jp: 'はい、ありがとう ございます。家に 帰ったら すぐ 休みます。', id: 'Ya, terima kasih. Begitu pulang ke rumah saya langsung istirahat.' }
    ],
    answers: ['です', '頭', '寝た'],
    distractors: ['声', '寝る'],
    exp: '(1) どうしたんですか = ada apa/kenapa? (2) 頭 (あたま) = kepala. (3) Saran positif memakai bentuk ～た + ほうがいいです (寝た).',
    level: 'medium',
  },
  {
    title: 'Sakit Gigi',
    lines: [
      { speaker: 'A', jp: '昨日から 右の 奥の ___1___ が すごく 痛いんです。', id: 'Sejak kemarin gigi geraham kanan saya sakit sekali.' },
      { speaker: 'B', jp: 'えっ、大変ですね！ 甘い お菓子を ___2___ たんですか。', id: 'Eh, gawat ya! Apakah kamu terlalu banyak makan camilan manis?' },
      { speaker: 'A', jp: 'はい、最近 毎日 チョコレートを 食べて いました。', id: 'Ya, akhir-akhir ini setiap hari saya makan cokelat.' },
      { speaker: 'B', jp: '冷たい 水を 飲んでも 痛いですか。', id: 'Minum air dingin pun sakit?' },
      { speaker: 'A', jp: 'はい。ですから、今日 仕事が 終わったら、歯医者へ 行か ___3___ なりません。', id: 'Ya. Karena itu, hari ini setelah pekerjaan selesai, saya harus pergi ke dokter gigi.' },
      { speaker: 'B', jp: 'そうですね。早く みて もらって ください。お大事に！', id: 'Benar juga. Tolong cepat diperiksakan ya. Semoga lekas sembuh!' }
    ],
    answers: ['歯', '食べすぎ', 'なければ'],
    distractors: ['耳', 'なくても'],
    exp: '(1) 歯 (は) = gigi (sesuai 歯医者 = dokter gigi). (2) 食べすぎた = terlalu banyak makan. (3) Keharusan memakai ～なければなりません.',
    level: 'hard',
  },
  {
    title: 'Cuci Tangan Sebelum Makan',
    lines: [
      { speaker: 'A', jp: 'もうすぐ 晩ご飯が できますよ。テーブルの 上を 片づけて ください。', id: 'Sebentar lagi makan malam siap lho. Tolong bereskan atas meja.' },
      { speaker: 'B', jp: 'はい、分かりました。あ、お腹が すきましたね！', id: 'Ya, baik. Ah, perut sudah lapar ya!' },
      { speaker: 'A', jp: 'ちょっと 待って。ご飯の まえに、___1___ を 洗いましたか。', id: 'Tunggu sebentar. Sebelum makan, apakah sudah mencuci tangan?' },
      { speaker: 'B', jp: 'あ、まだです。今 洗面所で 石鹸 ___2___ 洗います。', id: 'Ah, belum. Sekarang saya cuci dengan sabun di wastafel.' },
      { speaker: 'A', jp: 'きれいに 洗って ___3___、みんなで 一緒に 食べましょう。', id: 'Setelah mencuci dengan bersih, ayo makan bersama-sama.' },
      { speaker: 'B', jp: 'はい！ すぐ 洗って きますね。', id: 'Ya! Saya segera cuci tangan dulu ya.' }
    ],
    answers: ['手', 'で', 'から'],
    distractors: ['足', 'まで'],
    exp: '(1) 手 (て) = tangan. (2) Alat/bahan pencuci (石鹸) memakai partikel で. (3) ～てから = setelah melakukan.',
    level: 'easy',
  },
  {
    title: 'Kaki Pegal Setelah Lari',
    lines: [
      { speaker: 'A', jp: 'おはようございます。あれ、歩き方が 変ですね。どうしましたか。', id: 'Selamat pagi. Lho, cara jalanmu aneh ya. Kenapa?' },
      { speaker: 'B', jp: '昨日は 公園を 走りすぎて ___1___ が とても 痛いんです。', id: 'Kemarin terlalu banyak berlari di taman sehingga kaki saya sangat sakit.' },
      { speaker: 'A', jp: '何キロぐらい 走りましたか。', id: 'Berlari kira-kira berapa kilometer?' },
      { speaker: 'B', jp: '十キロ 走りました。久しぶりの 運動だったんです。', id: 'Saya berlari 10 kilometer. Itu olahraga setelah sekian lama.' },
      { speaker: 'A', jp: 'それは 頑張りすぎですね。無理を しない ___2___ ください。___3___ が 一番 大切ですよ。', id: 'Itu terlalu memaksakan diri ya. Tolong jangan memaksakan diri. Tubuh adalah yang paling penting lho.' },
      { speaker: 'B', jp: 'はい、気を つけます。今日は ゆっくり 足を 休ませます。', id: 'Ya, saya akan berhati-hati. Hari ini saya akan mengistirahatkan kaki dengan santai.' }
    ],
    answers: ['足', 'で', '体'],
    distractors: ['目', 'て'],
    exp: '(1) 足 (あし) = kaki (sesuai 走りすぎて). (2) Larangan sopan memakai ～ないでください. (3) 体 (からだ) = tubuh.',
    level: 'medium',
  },
  {
    title: 'Mata Lelah & Perut Lapar',
    lines: [
      { speaker: 'A', jp: 'ふう、朝から ずっと パソコンを 見たので、___1___ が 疲れました。', id: 'Huh, karena sejak pagi terus melihat komputer, mata saya lelah.' },
      { speaker: 'B', jp: 'もう 三時間も 続けて 仕事を して いますからね。少し ___2___ ましょう。', id: 'Soalnya sudah 3 jam berturut-turut bekerja ya. Ayo istirahat sebentar.' },
      { speaker: 'A', jp: 'そうですね。遠くの 景色を 見たり、顔を 洗ったり すると いいですね。', id: 'Benar juga. Bagus ya kalau melihat pemandangan jauh atau cuci muka.' },
      { speaker: 'B', jp: 'ええ、目薬も ありますよ。使いますか。', id: 'Ya, ada obat tetes mata juga lho. Mau pakai?' },
      { speaker: 'A', jp: 'ありがとう。___3___ も すきましたから、少し お菓子を 食べて お茶を 飲みます。', id: 'Terima kasih. Karena perut juga lapar, saya makan sedikit camilan dan minum teh.' },
      { speaker: 'B', jp: 'それが いいですね。私も 一緒に 休みます。', id: 'Itu bagus sekali. Saya juga ikut istirahat bersama.' }
    ],
    answers: ['目', '休み', 'お腹'],
    distractors: ['口', '働き'],
    exp: '(1) 目 (め) = mata. (2) 休みましょう = ayo beristirahat. (3) お腹がすく = perut lapar.',
    level: 'hard',
  },
  {
    title: 'Tinggi Badan Kakak dan Adik',
    lines: [
      { speaker: 'A', jp: '弟さんは ずいぶん ___1___ が 高く なりましたね！', id: 'Adik laki-lakimu badannya jadi tinggi sekali ya!' },
      { speaker: 'B', jp: 'はい、去年より 十センチも 伸びたんですよ。今は 私より 高いです。', id: 'Ya, bertambah 10 cm dibanding tahun lalu lho. Sekarang lebih tinggi dari saya.' },
      { speaker: 'A', jp: 'すごいですね！ 毎日 よく 食べて 運動して ___2___ か。', id: 'Hebat ya! Apakah setiap hari banyak makan dan berolahraga?' },
      { speaker: 'B', jp: 'ええ、バスケットボールを して います。牛乳も 毎日 飲みますよ。', id: 'Ya, dia bermain basket. Setiap hari juga minum susu lho.' },
      { speaker: 'A', jp: '顔も お父さん ___3___ よく 似て いますね。', id: 'Wajahnya juga sangat mirip dengan ayah ya.' },
      { speaker: 'B', jp: 'よく そう 言われますよ。声も 似て いるんです。', id: 'Sering dikatakan begitu lho. Suaranya juga mirip.' }
    ],
    answers: ['背', 'います', 'に'],
    distractors: ['髪', 'を'],
    exp: '(1) 背が高い = tinggi badan. (2) Kebiasaan/keadaan berlangsung memakai ～ています. (3) 似ています (mirip) memakai partikel に.',
    level: 'easy',
  },
  {
    title: 'Suara Tidak Terdengar Jelas',
    lines: [
      { speaker: 'A', jp: 'すみません、周りが 少し うるさくて よく ___1___ ません。', id: 'Maaf, sekitar agak berisik sehingga saya tidak mendengar dengan jelas.' },
      { speaker: 'B', jp: 'あ、ごめんなさい。もう少し 大きい ___2___ で 話しますね。', id: 'Ah, maaf. Saya bicara dengan suara sedikit lebih besar ya.' },
      { speaker: 'A', jp: 'ありがとうございます。明日の 集合時間は 何時でしたか。', id: 'Terima kasih. Jam berkumpul besok jam berapa ya?' },
      { speaker: 'B', jp: '朝 八時半に 駅の 南口です。今度は ___3___ ましたか。', id: 'Jam 8.30 pagi di pintu selatan stasiun. Kali ini apakah mengerti?' },
      { speaker: 'A', jp: 'はい、はっきり 聞こえました！ 明日 よろしく お願いします。', id: 'Ya, terdengar jelas! Besok mohon kerja samanya.' },
      { speaker: 'B', jp: 'こちらこそ、よろしく お願いします。遅れないで くださいね。', id: 'Sama-sama, mohon kerja samanya. Jangan terlambat ya.' }
    ],
    answers: ['聞こえ', '声', '分かり'],
    distractors: ['見え', '顔'],
    exp: '(1) 聞こえません = tidak terdengar. (2) 大きい声 = suara keras/besar. (3) 分かりましたか = apakah sudah mengerti?',
    level: 'medium',
  },
  {
    title: 'Memotong Rambut Pendek',
    lines: [
      { speaker: 'A', jp: 'あ、リナさん！ ___1___ を 切りましたね。とても 似合いますよ！', id: 'Ah, Rina-san! Kamu memotong rambut ya. Sangat cocok lho!' },
      { speaker: 'B', jp: '本当ですか？ ありがとうございます。昨日 美容院へ 行ったんです。', id: 'Benarkah? Terima kasih. Kemarin saya pergi ke salon.' },
      { speaker: 'A', jp: '前は とても ___2___ でしたよね。短く すると 涼しそうですね。', id: 'Sebelumnya sangat panjang kan ya. Kalau dipendekkan kelihatannya sejuk ya.' },
      { speaker: 'B', jp: 'はい、洗うのも 乾かすのも とても ___3___ に なりました。', id: 'Ya, mencuci maupun mengeringkannya menjadi sangat mudah.' },
      { speaker: 'A', jp: '夏は 短い ほうが 快適ですね。', id: 'Musim panas memang lebih nyaman yang pendek ya.' },
      { speaker: 'B', jp: 'ええ、本当に そうですね。切って よかったです。', id: 'Ya, memang benar begitu. Untung saya potong.' }
    ],
    answers: ['髪', '長かった', '簡単'],
    distractors: ['歯', '重かった'],
    exp: '(1) 髪を切る = memotong rambut. (2) Lampau 長い → 長かったです. (3) 簡単になる = menjadi mudah.',
    level: 'hard',
  },
  {
    title: 'Sakit Tenggorokan dan Pilek',
    lines: [
      { speaker: 'A', jp: '田中さん、鼻水が 出て いますよ。風邪ですか。', id: 'Tanaka-san, hidungmu meler lho. Masuk angin?' },
      { speaker: 'B', jp: 'ええ、昨日の 夜から ___1___ も 痛いんです。', id: 'Ya, sejak tadi malam tenggorokan saya juga sakit.' },
      { speaker: 'A', jp: '声も 少し 変ですね。暖かい お茶を ___2___ ほうが いいですよ。', id: 'Suaramu juga agak aneh ya. Sebaiknya minum teh hangat lho.' },
      { speaker: 'B', jp: 'はい、今 喉飴を なめて います。マスクも しました。', id: 'Ya, sekarang saya sedang makan permen pelega tenggorokan. Sudah pakai masker juga.' },
      { speaker: 'A', jp: '今日は 授業が 終わったら、まっすぐ 家へ ___3___ ください。お大事に。', id: 'Hari ini setelah pelajaran selesai, langsung pulang ke rumah ya. Semoga lekas sembuh.' },
      { speaker: 'B', jp: 'ありがとう ございます。今日は 暖かく して 早く 寝ます。', id: 'Terima kasih. Hari ini saya akan berpakaian hangat dan tidur lebih awal.' }
    ],
    answers: ['喉', '飲んだ', '帰って'],
    distractors: ['足', '食べた'],
    exp: '(1) 喉 (のど) = tenggorokan. (2) Saran memakai bentuk ～た + ほうがいい (飲んだほうがいい). (3) 帰ってください = tolong pulang.',
    level: 'medium',
  },
  {
    title: 'Sakit Perut Karena Makan Terlalu Banyak',
    lines: [
      { speaker: 'A', jp: 'うう、さっきから ___1___ が 少し 痛いです。', id: 'Aduh, dari tadi perut saya agak sakit.' },
      { speaker: 'B', jp: '大丈夫ですか？ 昼ご飯に 何か 変な ものを 食べましたか。', id: 'Apakah baik-baik saja? Apakah makan sesuatu yang aneh saat makan siang?' },
      { speaker: 'A', jp: 'いいえ、バイキングで ケーキと アイスクリームを ___2___ て しまいました。', id: 'Tidak, di prasmanan saya kebanyakan makan kue dan es krim.' },
      { speaker: 'B', jp: '冷たい ものを 食べすぎたんですね。温かい お湯を 飲みますか。', id: 'Kebanyakan makan makanan dingin ya. Mau minum air putih hangat?' },
      { speaker: 'A', jp: 'はい、お願いします。少し 椅子に ___3___ 休みます。', id: 'Ya, tolong. Saya duduk di kursi dan istirahat sebentar.' },
      { speaker: 'B', jp: '分かりました。今 すぐ 温かい お湯を 持って きますね。', id: 'Baik. Sekarang juga saya bawakan air putih hangat ya.' }
    ],
    answers: ['お腹', '食べすぎ', '座って'],
    distractors: ['背中', '立って'],
    exp: '(1) お腹 (おなか) = perut. (2) 食べすぎてしまいました = telanjur makan terlalu banyak. (3) 座って休みます = duduk lalu istirahat.',
    level: 'hard',
  },
  {
    title: 'Menggosok Gigi Setelah Makan',
    lines: [
      { speaker: 'A', jp: 'あ、もう 十時半ですね。そろそろ 寝る 準備を します。', id: 'Ah, sudah jam 10.30 ya. Sebentar lagi bersiap tidur.' },
      { speaker: 'B', jp: '寝る まえに、ちゃんと ___1___ を 磨きましたか。', id: 'Sebelum tidur, apakah sudah menggosok gigi dengan benar?' },
      { speaker: 'A', jp: 'はい、晩ご飯を 食べた ___2___、すぐに 磨きましたよ。', id: 'Ya, setelah makan malam, saya langsung menggosoknya lho.' },
      { speaker: 'B', jp: 'えらいですね。私は 顔を ___3___ から 寝ます。', id: 'Hebat ya. Saya mencuci muka dulu baru tidur.' },
      { speaker: 'A', jp: 'じゃあ、おやすみなさい。また 明日！', id: 'Kalau begitu, selamat tidur. Sampai besok!' },
      { speaker: 'B', jp: 'おやすみなさい。いい 夢を 見て くださいね。', id: 'Selamat tidur. Semoga mimpi indah ya.' }
    ],
    answers: ['歯', 'あとで', '洗って'],
    distractors: ['耳', 'まえに'],
    exp: '(1) 歯を磨く = menggosok gigi. (2) 食べたあとで = setelah makan. (3) 顔を洗ってから = setelah mencuci muka.',
    level: 'medium',
  },
  {
    title: 'Tangan Kanan dan Tangan Kiri',
    lines: [
      { speaker: 'A', jp: 'あれ、山田さんは ___1___ の 手で 箸を 持ちますね。', id: 'Lho, Yamada-san memegang sumpit dengan tangan kiri ya.' },
      { speaker: 'B', jp: 'はい、私は 左利きなんです。字を 書く 時も 左___2___ です。', id: 'Ya, saya kidal. Saat menulis huruf juga tangan kiri.' },
      { speaker: 'A', jp: 'すごいですね！ はさみを 使う 時は 大変じゃ ありませんか。', id: 'Hebat ya! Saat memakai gunting apakah tidak susah?' },
      { speaker: 'B', jp: 'はさみだけは ___3___ の 手で 使いますよ。慣れました。', id: 'Hanya gunting saja yang saya pakai dengan tangan kanan lho. Sudah terbiasa.' },
      { speaker: 'A', jp: '両方の 手が 上手に 使えて 便利ですね！', id: 'Bisa memakai kedua tangan dengan baik, praktis sekali ya!' },
      { speaker: 'B', jp: 'ありがとう ございます。でも、最初は 少し 大変でしたよ。', id: 'Terima kasih. Tapi awalnya agak susah lho.' }
    ],
    answers: ['左', '手', '右'],
    distractors: ['足', '上'],
    exp: '(1) 左の手 = tangan kiri (sesuai 左利き). (2) 左手 (ひだりて) = tangan kiri. (3) 右の手 = tangan kanan (lawan dari 左).',
    level: 'easy',
  },
  {
    title: 'Olahraga Agar Tubuh Sehat',
    lines: [
      { speaker: 'A', jp: '最近 少し ___1___ ので、ダイエットを 始めました。', id: 'Karena akhir-akhir ini agak gemuk, saya mulai diet.' },
      { speaker: 'B', jp: 'そうですか。どんな ことを して いますか。', id: 'Begitu ya. Melakukan hal seperti apa?' },
      { speaker: 'A', jp: '毎朝 三十分 歩いたり、野菜を 多く ___2___ して います。', id: 'Setiap pagi berjalan 30 menit, banyak makan sayuran, dll.' },
      { speaker: 'B', jp: 'とても いいですね。無理な ダイエットは ___3___ に よくないですからね。', id: 'Sangat bagus ya. Soalnya diet yang memaksakan tidak baik untuk tubuh ya.' },
      { speaker: 'A', jp: 'はい、元気に 痩せたいと 思います。', id: 'Ya, saya ingin kurus dengan sehat.' },
      { speaker: 'B', jp: '応援して いますよ！ 無理しないで 頑張って ください。', id: 'Saya mendukungmu lho! Jangan memaksakan diri dan semangat ya.' }
    ],
    answers: ['太った', '食べたり', '体'],
    distractors: ['痩せた', '食べて'],
    exp: '(1) 太ったので = karena bertambah gemuk (alasan mulai diet). (2) Pasangan 歩いたり adalah 食べたりしています. (3) 体によくない = tidak baik untuk tubuh.',
    level: 'hard',
  },
  {
    title: 'Punggung dan Bahu Pegal',
    lines: [
      { speaker: 'A', jp: '昨日 重い 荷物を たくさん 運んだので、___1___ が 痛いです。', id: 'Kemarin saya mengangkat banyak barang berat sehingga punggung saya sakit.' },
      { speaker: 'B', jp: 'それは 大変でしたね。肩も 凝って ___2___ か。', id: 'Itu berat sekali ya. Apakah bahu juga pegal?' },
      { speaker: 'A', jp: 'はい、肩も 腰も とても 重いです。', id: 'Ya, bahu maupun pinggang sangat terasa berat.' },
      { speaker: 'B', jp: '今晩は 熱い ___3___ に ゆっくり 入ると いいですよ。', id: 'Malam ini bagus lho kalau berendam santai di bak mandi air panas.' },
      { speaker: 'A', jp: 'そうですね。帰ったら すぐ お風呂に 入ります。', id: 'Benar juga. Begitu pulang saya langsung mandi berendam.' },
      { speaker: 'B', jp: 'はい、ゆっくり 温まって くださいね。お大事に。', id: 'Ya, berendamlah hangat-hangat dengan santai ya. Semoga lekas sembuh.' }
    ],
    answers: ['背中', 'います', 'お風呂'],
    distractors: ['鼻', 'あります'],
    exp: '(1) 背中 (せなか) = punggung. (2) Keadaan pegal memakai 凝っています. (3) お風呂に入る = mandi berendam.',
    level: 'hard',
  },
  {
    title: 'Cuci Muka Biar Tidak Mengantuk',
    lines: [
      { speaker: 'A', jp: 'うわあ、昼ご飯の あとで とても ___1___ なりました。', id: 'Wah, setelah makan siang saya jadi sangat mengantuk.' },
      { speaker: 'B', jp: 'もうすぐ 午後の 授業が 始まりますよ。冷たい 水で ___2___ を 洗って きたら どうですか。', id: 'Sebentar lagi pelajaran siang mulai lho. Bagaimana kalau cuci muka dengan air dingin?' },
      { speaker: 'A', jp: 'いいですね！ そう します。それから コーヒーも 買います。', id: 'Bagus sekali! Saya lakukan itu. Lalu saya beli kopi juga.' },
      { speaker: 'B', jp: 'あ、背伸びをして ___3___ を 動かすのも いいですよ。', id: 'Ah, meregangkan badan dan menggerakkan tubuh juga bagus lho.' },
      { speaker: 'A', jp: 'ありがとう！ これで 目が 覚めそうです。', id: 'Terima kasih! Dengan ini mata kelihatannya akan melek.' },
      { speaker: 'B', jp: 'よかったです。午後の 授業も 一緒に 頑張りましょう！', id: 'Syukurlah. Ayo semangat juga di pelajaran siang bersama-sama!' }
    ],
    answers: ['眠く', '顔', '体'],
    distractors: ['高く', '耳'],
    exp: '(1) 眠くなりました = menjadi mengantuk. (2) 顔を洗う = mencuci muka. (3) 体を動かす = menggerakkan tubuh.',
    level: 'medium',
  }
];
