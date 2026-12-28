import type { QuizDialogRaw } from './types';

export const DIALOGS_NOUN_TIME_PART3: QuizDialogRaw[] = [
  {
    title: 'Janji ke Dokter Gigi Minggu Depan',
    lines: [
      { speaker: 'A', jp: 'さとうさん、___1___ の 火曜日に 歯医者へ 行きますか。', id: 'Sato-san, apakah kamu akan pergi ke dokter gigi pada hari Selasa minggu depan?' },
      { speaker: 'B', jp: 'はい、先月から 少し 歯が 痛いので、予約を しています。', id: 'Ya, karena sejak bulan lalu gigi saya sedikit sakit, saya sudah membuat janji.' },
      { speaker: 'A', jp: '何時の 予約ですか。午前ですか。', id: 'Janji jam berapa? Apakah pagi?' },
      { speaker: 'B', jp: 'いいえ、___2___ 三時から です。仕事が 終わってから 行きたいと 思っています。', id: 'Tidak, mulai jam 3 sore. Saya ingin pergi setelah pekerjaan selesai.' },
      { speaker: 'A', jp: 'そうですか。診察は 長い ___3___ が かかりますか。', id: 'Begitu ya. Apakah pemeriksaannya memakan waktu lama?' },
      { speaker: 'B', jp: '三十分ぐらいだと 思います。終わったら すぐ 家へ 帰ります。', id: 'Saya rasa sekitar 30 menit. Setelah selesai saya langsung pulang ke rumah.' }
    ],
    answers: ['来週', '午後', '時間'],
    distractors: ['先週', '午前'],
    exp: '(1) 来週 (らいしゅう) = minggu depan (sesuai bentuk akan datang 行きますか). (2) 午後 (ごご) = siang/sore (dijawab いいえ terhadap 午前ですか). (3) 時間 (じかん) = waktu (長い時間がかかります = memakan waktu lama).',
    level: 'medium',
  },
  {
    title: 'Perubahan Cuaca di Musim Semi',
    lines: [
      { speaker: 'A', jp: 'もう 三月ですね。___1___ は 冬より ずっと 暖かくて 過ごしやすいですね。', id: 'Sudah bulan Maret ya. Musim semi jauh lebih hangat dan nyaman daripada musim dingin ya.' },
      { speaker: 'B', jp: 'ええ、昼間は コートが なくても 大丈夫ですよ。', id: 'Ya, siang hari tanpa mantel pun tidak masalah lho.' },
      { speaker: 'A', jp: 'でも、___2___ の 通勤の 時間は まだ 少し 寒く ありませんか。', id: 'Tapi, bukankah waktu berangkat kerja di pagi hari masih agak dingin?' },
      { speaker: 'B', jp: 'そうですね。七時ごろは 風が 冷たいですから、上着を 着ています。', id: 'Benar juga. Karena sekitar jam 7 anginnya dingin, saya memakai jaket.' },
      { speaker: 'A', jp: '___3___ も 暗く なると 急に 涼しく なりますから、気をつけて ください。', id: 'Malam hari juga kalau sudah gelap tiba-tiba menjadi sejuk, jadi berhati-hatilah.' },
      { speaker: 'B', jp: 'ありがとうございます。風邪を ひかないように 気をつけます。', id: 'Terima kasih. Saya akan berhati-hati agar tidak masuk angin.' }
    ],
    answers: ['春', '朝', '夜'],
    distractors: ['夏', '昼'],
    exp: '(1) 春 (はる) = musim semi (bulan Maret, lebih hangat daripada musim dingin). (2) 朝 (あさ) = pagi (sesuai waktu berangkat kerja dan jam 7). (3) 夜 (よる) = malam (sesuai 暗くなると = saat menjadi gelap).',
    level: 'medium',
  },
  {
    title: 'Belajar Memasak Setiap Akhir Pekan',
    lines: [
      { speaker: 'A', jp: 'たなかさんは 最近 よく 料理を していますね。', id: 'Tanaka-san akhir-akhir ini sering memasak ya.' },
      { speaker: 'B', jp: 'はい、___1___ は 時間がありますから、家で 新しい メニューを 練習しています。', id: 'Ya, karena akhir pekan ada waktu, saya berlatih menu baru di rumah.' },
      { speaker: 'A', jp: 'すごいですね！ ___2___ 土曜日に 作っているんですか。', id: 'Hebat sekali! Apakah setiap minggu kamu membuatnya pada hari Sabtu?' },
      { speaker: 'B', jp: 'ええ、スーパーで 野菜を 買ってから 作ります。日本料理も 作りたいです。', id: 'Ya, saya membuatnya setelah membeli sayuran di supermarket. Saya juga ingin membuat masakan Jepang.' },
      { speaker: 'A', jp: '今度 一緒に カレーや 肉じゃがを 作りませんか。', id: 'Lain kali maukah kita membuat kari atau nikujaga bersama?' },
      { speaker: 'B', jp: 'いいですね！ 日曜日の ___3___ ごろに 私の 家へ 来て ください。', id: 'Bagus sekali! Hari Minggu sekitar siang hari silakan datang ke rumah saya.' },
      { speaker: 'A', jp: '分かりました。美味しい デザートを 買って 行きますね。', id: 'Baik. Saya akan membeli makanan penutup yang enak dan membawanya ya.' }
    ],
    answers: ['週末', '毎週', '昼'],
    distractors: ['毎月', '晩'],
    exp: '(1) 週末 (しゅうまつ) = akhir pekan (sesuai konteks hari Sabtu dan Minggu). (2) 毎週 (まいしゅう) = setiap minggu (diikuti hari 土曜日に). (3) 昼 (ひる) = siang hari (日曜日の昼ごろ = sekitar siang hari Minggu).',
    level: 'medium',
  },
  {
    title: 'Kunjungan Teman dari Luar Negeri Bulan Depan',
    lines: [
      { speaker: 'A', jp: '___1___、インドネシアから 大学の 友達が 日本へ 遊びに 来ます。', id: 'Bulan depan, teman kuliah saya dari Indonesia akan datang berkunjung ke Jepang.' },
      { speaker: 'B', jp: '楽しみですね！ 日本の どの 町を 案内したいですか。', id: 'Pasti sangat dinantikan ya! Kota Jepang mana yang ingin kamu tunjukkan?' },
      { speaker: 'A', jp: '東京と 日光へ 連れて 行きたいです。十月は 旅行に 一番 いい ___2___ ですから。', id: 'Saya ingin mengajaknya ke Tokyo dan Nikko. Karena bulan Oktober adalah musim terbaik untuk berwisata.' },
      { speaker: 'B', jp: 'そうですね。___3___ の 日光は 山の 景色が とても きれいですよ。', id: 'Benar juga. Nikko di musim gugur pemandangan gunungnya sangat indah lho.' },
      { speaker: 'A', jp: '温泉にも 一緒に 入りたいと 言っています。', id: 'Dia bilang ingin berendam di pemandian air panas bersama juga.' },
      { speaker: 'B', jp: 'きっと 素敵な 思い出に なりますね。楽しんで ください！', id: 'Pasti akan menjadi kenangan yang indah ya. Selamat bersenang-senang!' }
    ],
    answers: ['来月', '季節', '秋'],
    distractors: ['先月', '冬'],
    exp: '(1) 来月 (らいげつ) = bulan depan (sesuai bentuk akan datang 遊びに来ます). (2) 季節 (きせつ) = musim (旅行に一番いい季節 = musim terbaik untuk berwisata). (3) 秋 (あき) = musim gugur (bulan Oktober).',
    level: 'medium',
  },
  {
    title: 'Membayar Tagihan Setiap Bulan',
    lines: [
      { speaker: 'A', jp: 'アパートの 電気代は いつも どこで 払っていますか。', id: 'Tagihan listrik apartemen biasanya kamu bayar di mana?' },
      { speaker: 'B', jp: '私は ___1___ 二十五日に 近くの コンビニで 払っています。', id: 'Saya setiap bulan pada tanggal 25 membayarnya di minimarket dekat rumah.' },
      { speaker: 'A', jp: '便利ですね。___2___ の 電気代は もう 払いましたか。', id: 'Praktis ya. Apakah tagihan listrik bulan ini sudah dibayar?' },
      { speaker: 'B', jp: 'いいえ、まだです。今日は ちょっと 忙しいから、___3___ の 朝 払いに 行きます。', id: 'Belum. Karena hari ini agak sibuk, saya akan pergi membayarnya besok pagi.' },
      { speaker: 'A', jp: '忘れないように、メモを 書いて おいて ください。', id: 'Supaya tidak lupa, tolong tulis catatan ya.' },
      { speaker: 'B', jp: 'はい、ありがとうございます。玄関の ところに 置いて おきます。', id: 'Ya, terima kasih. Saya akan menaruhnya di dekat pintu masuk.' }
    ],
    answers: ['毎月', '今月', '明日'],
    distractors: ['毎年', '昨日'],
    exp: '(1) 毎月 (まいつき) = setiap bulan (diikuti tanggal 二十五日に). (2) 今月 (こんげつ) = bulan ini (menanyakan tagihan yang sedang berjalan). (3) 明日 (あした) = besok (karena hari ini sibuk, akan pergi besok pagi).',
    level: 'medium',
  },
  {
    title: 'Jalan-Jalan Sore di Taman',
    lines: [
      { speaker: 'A', jp: 'やまださんは よく この 公園を 散歩していますね。', id: 'Yamada-san sering berjalan-jalan di taman ini ya.' },
      { speaker: 'B', jp: 'はい、___1___ の 五時ごろは 昼より 涼しいですから、歩きやすいんです。', id: 'Ya, karena sore hari sekitar jam 5 lebih sejuk daripada siang hari, jadi enak untuk berjalan.' },
      { speaker: 'A', jp: '___2___ ぐらい 来ているんですか。', id: 'Apakah kamu datang sekitar setiap hari?' },
      { speaker: 'B', jp: 'ええ、雨の 日以外は たいてい 三十分ぐらい 歩いています。', id: 'Ya, selain hari hujan, biasanya saya berjalan sekitar 30 menit.' },
      { speaker: 'A', jp: '健康的ですね。___3___ 何時ですか。少し 暗く なって きましたね。', id: 'Sehat sekali ya. Sekarang jam berapa? Sudah mulai agak gelap ya.' },
      { speaker: 'B', jp: '五時四十分です。そろそろ 晩ご飯の 準備を しに 帰りましょうか。', id: 'Jam 5.40. Bagaimana kalau kita pulang untuk menyiapkan makan malam?' },
      { speaker: 'A', jp: 'そうですね。また 公園で 会いましょう。', id: 'Benar juga. Sampai bertemu lagi di taman.' }
    ],
    answers: ['夕方', '毎日', '今'],
    distractors: ['午前', '毎年'],
    exp: '(1) 夕方 (ゆうがた) = sore hari (sekitar jam 5, lebih sejuk dari siang). (2) 毎日 (まいにち) = setiap hari (dikonfirmasi 雨の日以外は = selain hari hujan). (3) 今 (いま) = sekarang (今何時ですか = sekarang jam berapa?).',
    level: 'medium',
  },
  {
    title: 'Persiapan Festival Musim Panas',
    lines: [
      { speaker: 'A', jp: 'もうすぐ 八月ですね。___1___ は 花火大会や お祭りが たくさん ありますね。', id: 'Sebentar lagi bulan Agustus ya. Di musim panas ada banyak festival kembang api dan matsuri ya.' },
      { speaker: 'B', jp: 'はい！ 私は ___2___ の お祭りには 仕事で 行けませんでしたから、とても 残念でした。', id: 'Ya! Pada festival tahun lalu saya tidak bisa pergi karena pekerjaan, jadi sangat disayangkan.' },
      { speaker: 'A', jp: 'そうだったんですか。じゃあ、___3___ は ぜひ 一緒に 行きませんか。', id: 'Begitu ya. Kalau begitu, tahun ini maukah kita pergi bersama?' },
      { speaker: 'B', jp: '行きたいです！ 浴衣を 着て 写真を 撮りたいですね。', id: 'Saya mau pergi! Saya ingin memakai yukata dan berfoto ya.' },
      { speaker: 'A', jp: 'いいですね。駅前の 広場は 人より 屋台が 多いぐらい にぎやかですよ。', id: 'Bagus sekali. Alun-alun depan stasiun sangat ramai sampai-sampai banyak sekali kedai makanannya lho.' },
      { speaker: 'B', jp: 'たこ焼きや かき氷を 食べるのが 楽しみです。', id: 'Saya menantikan makan takoyaki dan es serut.' }
    ],
    answers: ['夏', '去年', '今年'],
    distractors: ['秋', '来年'],
    exp: '(1) 夏 (なつ) = musim panas (bulan Agustus, kembang api, yukata). (2) 去年 (きょねん) = tahun lalu (sesuai bentuk lampau 行けませんでした). (3) 今年 (ことし) = tahun ini (ajakan untuk musim panas yang sebentar lagi datang).',
    level: 'medium',
  },
  {
    title: 'Rapat Pagi di Perusahaan',
    lines: [
      { speaker: 'A', jp: 'すみません、会議の 資料は もう 準備が できましたか。', id: 'Permisi, apakah bahan rapatnya sudah siap?' },
      { speaker: 'B', jp: 'はい、___1___ の 夕方までに 全部 コピーして おきました。', id: 'Ya, saya sudah memfotokopi semuanya paling lambat kemarin sore.' },
      { speaker: 'A', jp: 'ありがとうございます。会議は ___2___ 十時から 始まりますね。', id: 'Terima kasih banyak. Rapatnya mulai jam 10 pagi ya.' },
      { speaker: 'B', jp: 'ええ、九時四十五分までに 三階の 会議室へ 来て ください。', id: 'Ya, silakan datang ke ruang rapat lantai 3 paling lambat jam 9.45.' },
      { speaker: 'A', jp: '分かりました。___3___ は 部長も 出席していますか。', id: 'Baik. Hari ini apakah kepala bagian juga hadir?' },
      { speaker: 'B', jp: 'はい、もう 会議室で 待っていますよ。そろそろ 行きましょう。', id: 'Ya, beliau sudah menunggu di ruang rapat lho. Ayo kita berangkat sekarang.' }
    ],
    answers: ['昨日', '午前', '今日'],
    distractors: ['明日', '午後'],
    exp: '(1) 昨日 (きのう) = kemarin (lampau コピーしておきました). (2) 午前 (ごぜん) = pagi/AM (sesuai 九時四十五分までに dan もう待っています). (3) 今日 (きょう) = hari ini (rapat sedang akan dimulai sekarang).',
    level: 'medium',
  },
  {
    title: 'Membaca Buku Sebelum Tidur Setiap Malam',
    lines: [
      { speaker: 'A', jp: 'リナさんは 寝る まえに いつも 何を していますか。', id: 'Rina-san sebelum tidur biasanya melakukan apa?' },
      { speaker: 'B', jp: '___1___、ベッドの 中で 二十分ぐらい 小説を 読んでいます。', id: 'Setiap malam, saya membaca novel sekitar 20 menit di tempat tidur.' },
      { speaker: 'A', jp: 'いいですね。スマホを 見るより よく 眠れそうですね。', id: 'Bagus ya. Sepertinya bisa tidur lebih nyenyak daripada melihat ponsel.' },
      { speaker: 'B', jp: 'ええ。でも、面白い 本だと つい 遅い ___2___ まで 読んで しまいます。', id: 'Ya. Tapi kalau bukunya menarik, saya tanpa sadar membaca sampai larut malam.' },
      { speaker: 'A', jp: 'そうすると、次の ___3___ は 起きるのが 大変ですね。', id: 'Kalau begitu, pagi berikutnya jadi berat untuk bangun ya.' },
      { speaker: 'B', jp: 'はい、ですから 十一時に なったら 必ず 電気を 消すように しています。', id: 'Ya, karena itu kalau sudah jam 11 saya selalu berusaha mematikan lampu.' },
      { speaker: 'A', jp: 'いい 習慣ですね。私も 今夜から やって みたいです。', id: 'Kebiasaan yang bagus ya. Saya juga ingin mencobanya mulai malam ini.' }
    ],
    answers: ['毎晩', '時間', '朝'],
    distractors: ['毎朝', '昼'],
    exp: '(1) 毎晩 (まいばん) = setiap malam (sesuai 寝るまえに = sebelum tidur). (2) 時間 (じかん) = waktu (遅い時間まで = sampai waktu larut). (3) 朝 (あさ) = pagi (次の朝 = pagi berikutnya, sesuai 起きるのが大変).',
    level: 'medium',
  },
  {
    title: 'Libur Panjang Awal Tahun',
    lines: [
      { speaker: 'A', jp: 'もうすぐ 十二月も 終わりますね。___1___ の 予定は 決まりましたか。', id: 'Sebentar lagi bulan Desember juga berakhir ya. Apakah rencana musim dingin sudah diputuskan?' },
      { speaker: 'B', jp: 'はい、年末年始の ___2___ は 五日間 ありますから、実家へ 帰りたいと 思っています。', id: 'Ya, karena libur akhir dan awal tahun ada 5 hari, saya ingin pulang ke rumah orang tua.' },
      { speaker: 'A', jp: 'いいですね！ ___3___ お正月は ご家族と 過ごしていますか。', id: 'Bagus sekali! Apakah setiap tahun kamu menghabiskan Tahun Baru bersama keluarga?' },
      { speaker: 'B', jp: 'ええ、母の おせち料理を 食べながら ゆっくり 話すのが 好きなんです。', id: 'Ya, saya suka mengobrol santai sambil makan masakan osechi buatan ibu.' },
      { speaker: 'A', jp: '新幹線は とても 混みますから、早く 切符を 買って くださいね。', id: 'Karena Shinkansen sangat ramai, belilah tiketnya cepat-cepat ya.' },
      { speaker: 'B', jp: 'ありがとうございます。今週中に 予約します。', id: 'Terima kasih. Saya akan memesannya dalam minggu ini.' }
    ],
    answers: ['冬', '休み', '毎年'],
    distractors: ['春', '毎月'],
    exp: '(1) 冬 (ふゆ) = musim dingin (akhir Desember & Tahun Baru). (2) 休み (やすみ) = libur (年末年始の休み = libur akhir dan awal tahun). (3) 毎年 (まいとし) = setiap tahun (kebiasaan setiap Tahun Baru).',
    level: 'medium',
  },
  {
    title: 'Perubahan Jadwal Pengiriman Paket',
    lines: [
      { speaker: 'A', jp: 'すみません、インターネットで 注文した 荷物が まだ 届かないんですが。', id: 'Permisi, paket yang saya pesan di internet masih belum sampai.' },
      { speaker: 'B', jp: 'お調べしますね。___1___ の 朝に お店を 出たので、本来は 今日 届く 予定です。', id: 'Saya periksa dulu ya. Karena dikirim dari toko kemarin lusa pagi, seharusnya dijadwalkan sampai hari ini.' },
      { speaker: 'A', jp: 'そうですか。でも、今日は 急な 会議が 入って しまったので、家に いられないんです。', id: 'Begitu ya. Tapi hari ini ada rapat mendadak, jadi saya tidak bisa ada di rumah.' },
      { speaker: 'B', jp: 'では、配達の 日時を 変更しましょうか。明日は いかがですか。', id: 'Kalau begitu, bagaimana kalau kita ubah tanggal dan jam pengirimannya? Bagaimana dengan besok?' },
      { speaker: 'A', jp: '明日も 出張で 遅く なるので、___2___ に して もらっても いいですか。', id: 'Karena besok juga dinas luar dan pulang larut, bolehkah saya minta diubah menjadi lusa?' },
      { speaker: 'B', jp: '承知しました。時間帯は いつが よろしいですか。', id: 'Baik, dimengerti. Rentang waktu kapan yang Anda inginkan?' },
      { speaker: 'A', jp: '午前中は 病院へ 行かなければなりませんから、___3___ の 二時から 四時の 間に お願いします。', id: 'Karena pagi hari saya harus pergi ke rumah sakit, tolong antara jam 2 sampai jam 4 siang.' },
      { speaker: 'B', jp: '分かりました。では、その 時間までに 必ず お届けします。', id: 'Baik. Kalau begitu, kami pasti akan mengirimkannya sebelum waktu tersebut.' }
    ],
    answers: ['おととい', 'あさって', '午後'],
    distractors: ['昨日', '明日', '午前'],
    exp: '(1) おととい = kemarin lusa (paket dikirim dua hari lalu dan dijadwalkan tiba hari ini). (2) あさって = lusa (hari ini dan besok tidak bisa, jadi minta lusa). (3) 午後 (ごご) = siang/sore (pagi ke rumah sakit, minta jam 2–4 siang).',
    level: 'hard',
  },
  {
    title: 'Hadiah Ulang Tahun untuk Ibu',
    lines: [
      { speaker: 'A', jp: 'デパートへ 行くんですか。何か 探している ものが あるんですか。', id: 'Apakah kamu mau pergi ke department store? Apakah ada sesuatu yang sedang kamu cari?' },
      { speaker: 'B', jp: 'ええ、___1___ の 十日が 母の ___2___ なので、プレゼントを 選ぼうと 思っています。', id: 'Ya, karena tanggal 10 bulan depan adalah ulang tahun ibu saya, saya berencana memilih hadiah.' },
      { speaker: 'A', jp: 'もうすぐですね。何を あげるか 決めましたか。', id: 'Sebentar lagi ya. Sudah memutuskan mau memberi apa?' },
      { speaker: 'B', jp: '___3___ は きれいな 花束を あげたんですけれど、今年は 暖かい マフラーに しようと 思います。', id: 'Tahun lalu saya sudah memberinya buket bunga yang indah, tetapi tahun ini saya pikir mau memberi syal hangat.' },
      { speaker: 'A', jp: 'いいですね！ 寒く なる まえに 渡したら、きっと 喜んで くれますよ。', id: 'Bagus sekali! Kalau diberikan sebelum menjadi dingin, beliau pasti akan senang lho.' },
      { speaker: 'B', jp: 'はい。母は いつも 私の ために 料理を 作って くれますから、感謝の 気持ちを 伝えたいんです。', id: 'Ya. Karena ibu selalu memasakkan untuk saya, saya ingin menyampaikan rasa terima kasih.' },
      { speaker: 'A', jp: '素敵な 考え方ですね。いい マフラーが 見つかると いいですね。', id: 'Pemikiran yang indah ya. Semoga menemukan syal yang bagus ya.' },
      { speaker: 'B', jp: 'ありがとうございます。買ってから メッセージカードも 書く つもりです。', id: 'Terima kasih. Setelah membeli, saya juga berencana menulis kartu ucapan.' }
    ],
    answers: ['来月', '誕生日', '去年'],
    distractors: ['先月', '季節', '今年'],
    exp: '(1) 来月 (らいげつ) = bulan depan (sesuai もうすぐですね = sebentar lagi). (2) 誕生日 (たんじょうび) = ulang tahun (sesuai プレゼントをあげる). (3) 去年 (きょねん) = tahun lalu (kontras dengan 今年は dan bentuk lampau あげた).',
    level: 'hard',
  },
  {
    title: 'Menjaga Kesehatan Saat Pergantian Musim',
    lines: [
      { speaker: 'A', jp: 'たなかさん、顔色が あまり よく ありませんね。大丈夫ですか。', id: 'Tanaka-san, wajahmu terlihat kurang segar ya. Apakah kamu baik-baik saja?' },
      { speaker: 'B', jp: 'すみません、少し 熱が あって のども 痛いんです。___1___ の 変わり目は いつも 風邪を ひきやすいんです。', id: 'Maaf, saya sedikit demam dan tenggorokan juga sakit. Saat pergantian musim saya selalu mudah masuk angin.' },
      { speaker: 'A', jp: 'それは いけませんね。最近 忙しくて 無理を して いませんか。', id: 'Wah, bahaya ya. Apakah akhir-akhir ini kamu sibuk sampai memaksakan diri?' },
      { speaker: 'B', jp: '実は、___2___ 十二時ごろまで パソコンを 見ながら レポートを 書いて いたんです。', id: 'Sebenarnya, setiap malam sampai sekitar jam 12 saya menulis laporan sambil melihat komputer.' },
      { speaker: 'A', jp: 'そんな 遅くまで 起きて いては いけませんよ。しっかり 寝なければなりません。', id: 'Tidak boleh begadang selarut itu lho. Kamu harus tidur dengan cukup.' },
      { speaker: 'B', jp: 'はい、分かっているんですけれど、___3___ の 月曜日に 大切な 発表が あるので 焦って いました。', id: 'Ya, saya mengerti sih, tapi karena hari Senin minggu depan ada presentasi penting, saya jadi panik.' },
      { speaker: 'A', jp: '今日は 早く 帰って、温かい スープを 飲んだり 薬を 飲んだり して 休んで ください。', id: 'Hari ini pulanglah cepat, minum sup hangat, minum obat, dan beristirahatlah.' },
      { speaker: 'B', jp: 'ありがとうございます。体力が 戻ってから また がんばります。', id: 'Terima kasih banyak. Setelah tenaga pulih, saya akan semangat lagi.' }
    ],
    answers: ['季節', '毎晩', '来週'],
    distractors: ['時間', '毎朝', '先週'],
    exp: '(1) 季節 (きせつ) = musim (季節の変わり目 = pergantian musim). (2) 毎晩 (まいばん) = setiap malam (sesuai 十二時ごろまで dan 遅くまで起きていてはいけません). (3) 来週 (らいしゅう) = minggu depan (presentasi yang akan datang).',
    level: 'hard',
  },
  {
    title: 'Pengalaman Melihat Salju Pertama Kali',
    lines: [
      { speaker: 'A', jp: 'アリさんは 日本で 雪を 見た ことが ありますか。', id: 'Ali-san, apakah kamu pernah melihat salju di Jepang?' },
      { speaker: 'B', jp: 'はい、___1___ の ___2___ に 友達と 長野へ 行った とき、初めて 見ました。', id: 'Ya, pada musim dingin tahun lalu ketika pergi ke Nagano bersama teman, saya melihatnya untuk pertama kali.' },
      { speaker: 'A', jp: 'どうでしたか。寒く ありませんでしたか。', id: 'Bagaimana rasanya? Apakah tidak dingin?' },
      { speaker: 'B', jp: 'とても 寒かったんですけれど、町 全体が 真っ白で 本当に きれいだと 思いました。', id: 'Sangat dingin sih, tapi seluruh kota berwarna putih bersih dan saya rasa benar-benar indah.' },
      { speaker: 'A', jp: '雪だるまを 作ったり、スキーを したり しましたか。', id: 'Apakah kamu membuat boneka salju, bermain ski, dll?' },
      { speaker: 'B', jp: 'ええ、スキーは 難しかったので 何回も 転びましたが、とても 楽しかったです。___3___ は 家族も 連れて 行きたいです。', id: 'Ya, karena ski sulit saya terjatuh berkali-kali, tapi sangat menyenangkan. Tahun depan saya ingin mengajak keluarga juga.' },
      { speaker: 'A', jp: 'いいですね！ ご家族も きっと びっくりして 喜びますよ。', id: 'Bagus sekali! Keluargamu juga pasti akan terkejut dan senang lho.' }
    ],
    answers: ['去年', '冬', '来年'],
    distractors: ['今年', '夏', '先月'],
    exp: '(1) 去年 (きょねん) = tahun lalu (pengalaman lampau 行ったとき). (2) 冬 (ふゆ) = musim dingin (sesuai salju dan ski). (3) 来年 (らいねん) = tahun depan (keinginan masa depan 連れて行きたいです).',
    level: 'hard',
  },
  {
    title: 'Mengatur Waktu Belajar dan Kerja',
    lines: [
      { speaker: 'A', jp: 'スミスさんは 会社で 働きながら、日本語学校の 授業も 受けて いるんですね。', id: 'Smith-san sambil bekerja di perusahaan, juga mengikuti kelas sekolah bahasa Jepang ya.' },
      { speaker: 'B', jp: 'はい、___1___ は 会社で 仕事をして、夕方 六時から 学校へ 通って います。', id: 'Ya, siang hari saya bekerja di perusahaan, lalu mulai jam 6 sore saya pergi ke sekolah.' },
      { speaker: 'A', jp: 'すごいですね！ 宿題や 漢字の 勉強は いつ しているんですか。', id: 'Hebat sekali! PR dan belajar kanjinya kamu lakukan kapan?' },
      { speaker: 'B', jp: '夜は 疲れて しまうので、___2___ 六時に 起きて、出かける まえに 一時間 勉強します。', id: 'Karena malam hari saya kelelahan, saya bangun jam 6 setiap pagi dan belajar satu jam sebelum berangkat.' },
      { speaker: 'A', jp: '平日は ゆっくり 休む ___3___ が あまり ありませんね。', id: 'Hari kerja tidak terlalu banyak waktu untuk beristirahat santai ya.' },
      { speaker: 'B', jp: 'ええ、でも 日本語が 上手に なって きたと 思うので、毎日が 充実しています。', id: 'Ya, tapi karena saya rasa bahasa Jepang saya makin mahir, setiap hari terasa bermakna.' },
      { speaker: 'A', jp: '尊敬します。でも、体を 壊しては いけませんから、週末は 休んで くださいね。', id: 'Saya kagum. Tapi karena tidak boleh merusak kesehatan, akhir pekan beristirahatlah ya.' },
      { speaker: 'B', jp: 'ありがとうございます。日曜日は 好きな 映画を 見たり して リラックスしています。', id: 'Terima kasih. Hari Minggu saya bersantai dengan menonton film kesukaan dan lainnya.' }
    ],
    answers: ['昼', '毎朝', '時間'],
    distractors: ['晩', '毎晩', '休み'],
    exp: '(1) 昼 (ひる) = siang hari (kontras dengan 夕方六時から). (2) 毎朝 (まいあさ) = setiap pagi (bangun jam 6 sebelum berangkat kerja). (3) 時間 (じかん) = waktu (休む時間があまりありません = tidak banyak waktu istirahat).',
    level: 'hard',
  },
  {
    title: 'Menyewa Sepeda untuk Jalan-Jalan Akhir Pekan',
    lines: [
      { speaker: 'A', jp: 'すみません、今度の ___1___ に レンタサイクルを 借りたいんですが、予約は 必要ですか。', id: 'Permisi, saya ingin menyewa sepeda pada akhir pekan ini, apakah perlu reservasi?' },
      { speaker: 'B', jp: 'はい、土曜日と 日曜日は とても 混むので、前日までに 予約しなければなりません。', id: 'Ya, karena hari Sabtu dan Minggu sangat ramai, Anda harus memesan paling lambat sehari sebelumnya.' },
      { speaker: 'A', jp: '分かりました。自転車は 駅の 反対側の お店に 返しても いいですか。', id: 'Baik. Bolehkah sepedanya dikembalikan ke toko di sisi seberang stasiun?' },
      { speaker: 'B', jp: '申し訳ありませんが、こちらへ 戻して ください。ほかの 場所に 置いては いけません。', id: 'Mohon maaf, silakan kembalikan ke sini. Tidak boleh ditaruh di tempat lain.' },
      { speaker: 'A', jp: '承知しました。何時までに 返せば いいですか。', id: 'Dimengerti. Harus dikembalikan paling lambat jam berapa?' },
      { speaker: 'B', jp: 'お店が 閉まる まえに お願いします。___2___ の 五時半までです。', id: 'Tolong sebelum toko tutup. Paling lambat jam 5.30 sore.' },
      { speaker: 'A', jp: '___3___ は 雨が 降って 行けなかったので、今回は 晴れると いいと 思います。', id: 'Karena minggu lalu turun hujan dan tidak bisa pergi, saya harap kali ini cerah.' },
      { speaker: 'B', jp: '天気予報では 晴れの 予定ですよ。川沿いを 走ると 気持ちがいいです。', id: 'Menurut prakiraan cuaca akan cerah lho. Bersepeda di sepanjang sungai rasanya menyegarkan.' }
    ],
    answers: ['週末', '夕方', '先週'],
    distractors: ['毎日', '午前', '今週'],
    exp: '(1) 週末 (しゅうまつ) = akhir pekan (dikonfirmasi 土曜日と日曜日は). (2) 夕方 (ゆうがた) = sore hari (jam 5.30 sore sebelum toko tutup). (3) 先週 (せんしゅう) = minggu lalu (lampau 行けなかった, kontras dengan 今回は).',
    level: 'hard',
  },
  {
    title: 'Rencana Pindah Kantor Bulan Ini',
    lines: [
      { speaker: 'A', jp: 'オフィスが 広くて きれいな ビルへ 引っ越すそうですね。いつですか。', id: 'Kabarnya kantor akan pindah ke gedung yang luas dan bagus ya. Kapan?' },
      { speaker: 'B', jp: '___1___ の 二十八日なので、あと 一週間しか ないんです。', id: 'Karena tanggal 28 bulan ini, tinggal satu minggu lagi.' },
      { speaker: 'A', jp: 'もう すぐですね！ 準備は 大変じゃ ありませんか。', id: 'Sebentar lagi ya! Apakah persiapannya tidak berat?' },
      { speaker: 'B', jp: 'はい、今週の 金曜日までに 自分の 机の 荷物を 全部 箱に 入れなければなりません。', id: 'Ya, paling lambat hari Jumat minggu ini saya harus memasukkan semua barang meja saya ke dalam kardus.' },
      { speaker: 'A', jp: 'もう 片づけ始めましたか。', id: 'Apakah kamu sudah mulai merapikan?' },
      { speaker: 'B', jp: 'ええ、___2___ の 午後に いらない 書類を 捨ててから、本を 箱に 詰めました。', id: 'Ya, kemarin siang setelah membuang dokumen yang tidak perlu, saya memasukkan buku-buku ke kardus.' },
      { speaker: 'A', jp: '新しい ビルは 駅から 近いので、___3___ の 通勤が 今より ずっと 楽に なると 思いますよ。', id: 'Karena gedung baru dekat dari stasiun, saya rasa perjalanan kerja setiap hari akan jauh lebih mudah daripada sekarang lho.' }
    ],
    answers: ['今月', '昨日', '毎日'],
    distractors: ['先月', '明日', '毎月'],
    exp: '(1) 今月 (こんげつ) = bulan ini (tinggal satu minggu lagi menuju tanggal 28). (2) 昨日 (きのう) = kemarin (lampau 詰めました). (3) 毎日 (まいにち) = setiap hari (毎日の通勤 = perjalanan berangkat kerja setiap hari).',
    level: 'hard',
  },
  {
    title: 'Meminjam Buku di Perpustakaan Kampus',
    lines: [
      { speaker: 'A', jp: 'すみません、この 経済学の 本を 三冊 借りても いいですか。', id: 'Permisi, bolehkah saya meminjam tiga buku ekonomi ini?' },
      { speaker: 'B', jp: 'はい、学生証を 見せて ください。___1___ から 二週間 借りられますよ。', id: 'Ya, tolong perlihatkan kartu mahasiswa. Mulai hari ini Anda bisa meminjam selama dua minggu lho.' },
      { speaker: 'A', jp: 'ありがとうございます。あのう、本に 鉛筆で 線を 引いても いいですか。', id: 'Terima kasih. Anu, bolehkah saya menggarisbawahi buku dengan pensil?' },
      { speaker: 'B', jp: 'いいえ、図書館の 本には 何も 書いては いけません。ノートに メモして ください。', id: 'Tidak, tidak boleh menulis apa pun di buku perpustakaan. Silakan catat di buku catatan.' },
      { speaker: 'A', jp: '分かりました、気をつけます。___2___ の ゼミの 発表で 使う 予定なんです。', id: 'Baik, saya akan berhati-hati. Saya berencana menggunakannya untuk presentasi seminar minggu depan.' },
      { speaker: 'B', jp: 'そうですか。返却日の まえに 読み終わらなかったら、延長も できますよ。', id: 'Begitu ya. Kalau tidak selesai dibaca sebelum tanggal pengembalian, bisa diperpanjang juga lho.' },
      { speaker: 'A', jp: '助かります。ちなみに、祝日の ___3___ でも 返却ポストに 入れられますか。', id: 'Sangat membantu. Ngomong-ngomong, meskipun hari libur tanggal merah apakah tetap bisa dimasukkan ke kotak pengembalian?' },
      { speaker: 'B', jp: 'はい、玄関の そばに ありますから、二十四時間 いつでも 返せます。', id: 'Ya, karena ada di dekat pintu masuk, bisa dikembalikan kapan saja selama 24 jam.' }
    ],
    answers: ['今日', '来週', '休み'],
    distractors: ['昨日', '先週', '仕事'],
    exp: '(1) 今日 (きょう) = hari ini (mulai hari ini meminjam selama dua minggu). (2) 来週 (らいしゅう) = minggu depan (rencana yang akan datang 使う予定です). (3) 休み (やすみ) = libur (祝日の休み = libur hari raya/tanggal merah).',
    level: 'hard',
  },
  {
    title: 'Menerima Oleh-Oleh dari Teman',
    lines: [
      { speaker: 'A', jp: 'おいしい クッキーですね！ どこで 買ったんですか。', id: 'Kue kering yang enak ya! Kamu beli di mana?' },
      { speaker: 'B', jp: '___1___ 沖縄へ 旅行に 行った 友達に お土産で もらったんです。', id: 'Saya mendapatkannya sebagai oleh-oleh dari teman yang berwisata ke Okinawa bulan lalu.' },
      { speaker: 'A', jp: 'へえ、いいですね。やまださんは 沖縄へ 行った ことが ありますか。', id: 'Wah, bagus ya. Yamada-san apakah pernah pergi ke Okinawa?' },
      { speaker: 'B', jp: 'いいえ、まだ 一度も ありません。きれいな 海で 泳いだり、沖縄料理を 食べたり したいです。', id: 'Belum, belum pernah sekali pun. Saya ingin berenang di laut yang indah, makan masakan Okinawa, dll.' },
      { speaker: 'A', jp: '___2___ の 沖縄は 太陽が 強くて とても 暑いので、日焼け止めが 必要ですよ。', id: 'Karena Okinawa di musim panas mataharinya terik dan sangat panas, tabir surya sangat diperlukan lho.' },
      { speaker: 'B', jp: 'そうですか。私は あまり 暑いのが 好きじゃないので、___3___ ごろに 行くのが いいと 思います。', id: 'Begitu ya. Karena saya tidak terlalu suka panas, saya rasa pergi sekitar musim semi itu bagus.' },
      { speaker: 'A', jp: '三月から 四月は 暖かくて ちょうど いいですよ。友達に おすすめの 場所を 聞いて あげましょうか。', id: 'Bulan Maret sampai April hangat dan pas sekali lho. Maukah saya tanyakan tempat rekomendasi kepada teman saya untukmu?' },
      { speaker: 'B', jp: '本当ですか！ ぜひ お願いします。', id: 'Benarkah! Tolong sekali ya.' }
    ],
    answers: ['先月', '夏', '春'],
    distractors: ['来月', '秋', '冬'],
    exp: '(1) 先月 (せんげつ) = bulan lalu (lampau 行った & もらった). (2) 夏 (なつ) = musim panas (sesuai 太陽が強くてとても暑い). (3) 春 (はる) = musim semi (dikonfirmasi 三月から四月は暖かくて).',
    level: 'hard',
  },
  {
    title: 'Menyiapkan Presentasi Bahasa Jepang',
    lines: [
      { speaker: 'A', jp: 'リナさん、___1___ の 日本語スピーチの 準備は もう 終わりましたか。', id: 'Rina-san, apakah persiapan pidato bahasa Jepang untuk besok sudah selesai?' },
      { speaker: 'B', jp: '原稿は 書き終わったんですけれど、まだ 覚えるのが 完璧じゃ ないんです。', id: 'Naskahnya sudah selesai ditulis sih, tapi menghafalnya masih belum sempurna.' },
      { speaker: 'A', jp: 'スピーチは 何時から 始まりますか。', id: 'Pidatonya mulai jam berapa?' },
      { speaker: 'B', jp: '___2___ 十時からです。九時半までに 講堂へ 集まらなければなりません。', id: 'Mulai jam 10 pagi. Kami harus berkumpul di aula paling lambat jam 9.30.' },
      { speaker: 'A', jp: 'じゃあ、今日の ___3___ は 遅くまで 練習しないで、早く 寝た ほうが いいと 思いますよ。', id: 'Kalau begitu, malam hari ini sebaiknya jangan berlatih sampai larut dan tidur cepat saja lho.' },
      { speaker: 'B', jp: 'そうですね。晩ご飯を 食べてから、鏡を 見ながら 三回だけ 練習して 寝ます。', id: 'Benar juga. Setelah makan malam, saya akan berlatih tiga kali saja sambil melihat cermin lalu tidur.' },
      { speaker: 'A', jp: 'よかったら、今 少し 聞いて あげましょうか。発音も チェックできますよ。', id: 'Kalau kamu mau, maukah saya dengarkan sebentar sekarang? Saya bisa cek pelafalannya juga lho.' },
      { speaker: 'B', jp: 'ありがとうございます！ ぜひ お願いします。とても 助かります。', id: 'Terima kasih banyak! Tolong ya. Sangat membantu.' }
    ],
    answers: ['明日', '午前', '夜'],
    distractors: ['あさって', '午後', '昼'],
    exp: '(1) 明日 (あした) = besok (sesuai 今日の夜は早く寝たほうがいい = malam ini sebaiknya tidur cepat). (2) 午前 (ごぜん) = pagi/AM (jam 9.30–10.00 pagi). (3) 夜 (よる) = malam hari (sesuai 遅くまで練習しないで早く寝たほうがいい).',
    level: 'hard',
  }
];
