import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_2_B: QuizReadingRaw[] = [
  {
    title: 'Perbandingan Hari Kerja dan Hari Libur',
    titleJp: '仕事の日と休みの日',
    level: 'medium',
    paragraphs: [
      {
        jp: 'わたしは月曜日から金曜日まで会社で働いています。仕事の日は毎日朝六時半に起きて、急いで朝ごはんを食べます。七時半に家を出て、電車で四十分ぐらい会社へ行きます。仕事は九時から五時までですが、いそがしい日は夜七時ごろまで残業します。うちに帰ってから、ばんごはんを作って、十一時半ごろ寝ます。',
        id: 'Saya bekerja di perusahaan dari hari Senin sampai Jumat. Pada hari kerja, setiap hari saya bangun jam 6.30 pagi dan makan sarapan dengan terburu-buru. Jam 7.30 saya keluar rumah dan pergi ke perusahaan naik kereta sekitar 40 menit. Pekerjaan berlangsung dari jam 9 sampai jam 5, tetapi pada hari yang sibuk saya lembur sampai sekitar jam 7 malam. Setelah pulang ke rumah, saya memasak makan malam lalu tidur sekitar jam 11.30.',
      },
      {
        jp: 'いっぽう、土曜日と日曜日は休みですから、とてもひまです。休みの日は朝八時ごろゆっくり起きて、コーヒーを飲みながらパンを食べます。昼前にへやのそうじをしたり、せんたくをしたりします。午後は友達とえいがを見に行ったり、公園をさんぽしたりします。夕方スーパーで来週の食べ物を買って、うちへ帰ります。',
        id: 'Di sisi lain, hari Sabtu dan Minggu adalah hari libur, jadi saya sangat senggang. Pada hari libur, saya bangun santai sekitar jam 8 pagi dan makan roti sambil minum kopi. Sebelum siang, saya membersihkan kamar dan mencuci pakaian. Pada sore hari, saya pergi menonton film bersama teman atau berjalan-jalan di taman. Menjelang malam, saya membeli makanan untuk minggu depan di supermarket lalu pulang ke rumah.',
      },
      {
        jp: '仕事の日は時間がなくて大変ですが、しごとはおもしろいです。でも、休みの日は好きなことができるので、もっと楽しいです。とくに日曜日の午後にきっさてんで本を読む時間がいちばん好きです。来週は水曜日も休みなので、すこし遠くのまちへ遊びに行きたいです。今から来週の休みをとても楽しみにしています。',
        id: 'Hari kerja berat karena tidak punya banyak waktu, tetapi pekerjaannya menarik. Namun, hari libur lebih menyenangkan karena saya bisa melakukan hal yang disukai. Terutama, saya paling suka waktu membaca buku di kedai kopi pada Minggu sore. Minggu depan hari Rabu juga libur, jadi saya ingin pergi bermain ke kota yang agak jauh. Dari sekarang saya sangat menantikan libur minggu depan.',
      },
    ],
    questions: [
      {
        questionJp: '仕事の日の朝、わたしは何時に家を出ますか。',
        questionId: 'Pada pagi hari kerja, jam berapa penulis keluar dari rumah?',
        options: ['六時半です', '七時半です', '八時です', '九時です'],
        optionsId: ['Jam 6.30', 'Jam 7.30', 'Jam 8.00', 'Jam 9.00'],
        answerIdx: 1,
        exp: 'Pada paragraf pertama disebutkan 「七時半に家を出て」 (keluar rumah jam 7.30). Jam 6.30 adalah waktu bangun tidur.',
      },
      {
        questionJp: '休みの日の昼前に、わたしは何をしますか。',
        questionId: 'Apa yang dilakukan penulis sebelum siang pada hari libur?',
        options: [
          'スーパーへ買い物に行きます',
          '友達とえいがを見ます',
          'そうじやせんたくをします',
          'きっさてんで本を読みます',
        ],
        optionsId: [
          'Pergi berbelanja ke supermarket',
          'Menonton film bersama teman',
          'Membersihkan kamar dan mencuci pakaian',
          'Membaca buku di kedai kopi',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua tertulis 「昼前にへやのそうじをしたり、せんたくをしたりします」 (sebelum siang membersihkan kamar dan mencuci).',
      },
      {
        questionJp: '来週の水曜日、わたしは何をしたいですか。',
        questionId: 'Apa rencana penulis untuk hari Rabu minggu depan yang juga libur?',
        options: [
          '遠くのまちへ遊びに行きたいです',
          '会社で残業をしたいです',
          'うちで一日中寝たいです',
          '友達とうちで料理を作りたいです',
        ],
        optionsId: [
          'Ingin pergi bermain ke kota yang agak jauh',
          'Ingin lembur di perusahaan',
          'Ingin tidur seharian di rumah',
          'Ingin memasak di rumah bersama teman',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga dijelaskan 「来週は水曜日も休みなので、すこし遠くのまちへ遊びに行きたいです」 (karena Rabu depan juga libur, ingin pergi bermain ke kota yang agak jauh).',
      },
    ],
  },
  {
    title: 'Email Undangan Pesta Ulang Tahun',
    titleJp: 'たんじょうびパーティーのメール',
    level: 'medium',
    paragraphs: [
      {
        jp: 'ケンさん、こんにちは。あかりです。元気にしていますか。来週の土曜日、十月十八日はわたしの二十歳のたんじょうびです。それで、うちに友達をよんで、小さなパーティーをしようと思っています。ケンさんもぜひ遊びに来てください。',
        id: 'Halo Ken, ini Akari. Apa kabar? Hari Sabtu minggu depan, tanggal 18 Oktober, adalah ulang tahun saya yang ke-20. Karena itu, saya berencana mengundang teman-teman ke rumah dan mengadakan pesta kecil. Ken juga tolong datang bermain, ya.',
      },
      {
        jp: 'パーティーは午後五時に始まりますが、四時半ごろからうちへ入ることができます。大学の友達のユキさんとマリアさんも来ます。わたしがカレーとサラダを作って、ユキさんがケーキを買って来てくれます。飲み物はいろいろじゅんびしますから、ケンさんは何も持って来なくてもいいです。みんなでゲームをしたり、写真をとったりしましょう。',
        id: 'Pestanya mulai jam 5 sore, tetapi kamu sudah bisa masuk ke rumah sejak sekitar jam 4.30. Teman kampus Yuki dan Maria juga akan datang. Saya akan memasak kari dan salad, lalu Yuki akan membelikan kue dan membawanya. Karena saya akan menyiapkan berbagai minuman, Ken tidak perlu membawa apa pun. Ayo kita bermain game dan berfoto bersama.',
      },
      {
        jp: 'わたしの家は駅の北口から歩いて十分ぐらいのところにあります。道の地図もこのメールにつけましたから、見てください。もし来週の土曜日がいそがしかったら、水曜日までにへんじをください。来られるかどうか、楽しみに待っています。では、また大学で会いましょう。',
        id: 'Rumah saya berada di tempat sekitar 10 menit berjalan kaki dari pintu utara stasiun. Saya juga melampirkan peta jalan di email ini, jadi silakan dilihat. Jika Sabtu minggu depan kamu sibuk, tolong beri balasan paling lambat hari Rabu. Saya menantikan kabar apakah kamu bisa datang atau tidak. Sampai jumpa lagi di kampus.',
      },
    ],
    questions: [
      {
        questionJp: 'パーティーは何時から始まりますか。',
        questionId: 'Jam berapa pesta ulang tahunnya dimulai?',
        options: ['午後三時です', '午後四時です', '午後四時半です', '午後五時です'],
        optionsId: ['Jam 3.00 sore', 'Jam 4.00 sore', 'Jam 4.30 sore', 'Jam 5.00 sore'],
        answerIdx: 3,
        exp: 'Paragraf kedua menyebutkan 「パーティーは午後五時に始まります」 (pesta dimulai jam 5 sore). Jam 4.30 adalah waktu mulai boleh masuk rumah.',
      },
      {
        questionJp: 'ケーキはだれが持って来ますか。',
        questionId: 'Siapa yang akan membawa kue?',
        options: ['ユキさんです', 'あかりさんです', 'マリアさんです', 'ケンさんです'],
        optionsId: ['Yuki', 'Akari', 'Maria', 'Ken'],
        answerIdx: 0,
        exp: 'Di paragraf kedua tertulis 「ユキさんがケーキを買って来てくれます」 (Yuki yang akan membeli dan membawakan kue).',
      },
      {
        questionJp: 'ケンさんはいつまでにメールのへんじをしなければなりませんか。',
        questionId: 'Paling lambat kapan Ken harus membalas email jika ia sibuk?',
        options: [
          'あしたまでです',
          '来週の土曜日までです',
          '水曜日までです',
          '十月十八日までです',
        ],
        optionsId: [
          'Sampai besok',
          'Sampai Sabtu minggu depan',
          'Sampai hari Rabu',
          'Sampai tanggal 18 Oktober',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga disebutkan 「水曜日までにへんじをください」 (tolong beri balasan paling lambat hari Rabu).',
      },
    ],
  },
  {
    title: 'Jadwal Bersih-Bersih Bersama di Akhir Pekan',
    titleJp: 'しゅうまつのそうじとせんたく',
    level: 'medium',
    paragraphs: [
      {
        jp: 'わたしは今、大学のアパートで友達のリナさんと一緒に住んでいます。平日は二人ともじゅぎょうやアルバイトでいそがしいので、あまりそうじができません。だから、毎週土曜日の朝に二人でアパートをきれいにすることにしています。いつも九時に始めて、十一時ごろまでに終わります。ルールを決めると、とてもべんりです。',
        id: 'Sekarang saya tinggal bersama teman saya, Rina, di apartemen kampus. Pada hari kerja kami berdua sibuk kuliah dan kerja paruh waktu, jadi tidak bisa terlalu sering bersih-bersih. Oleh karena itu, kami memutuskan untuk membersihkan apartemen berdua setiap Sabtu pagi. Biasanya kami mulai jam 9 dan selesai sekitar jam 11. Kalau menentukan aturan seperti ini, sangat praktis.',
      },
      {
        jp: 'わたしはせんたくとだいどころのそうじを担当しています。せんたくきを回している間に、お皿を洗ったり、テーブルをふいたりします。リナさんはリビングのそうじきをかけて、おふろとトイレをきれいにします。ときどき、ベランダのまども二人で一緒にふきます。音楽を聞きながらそうじすると、時間がたつのが早いです。',
        id: 'Saya bertugas mencuci pakaian dan membersihkan dapur. Sambil menyalakan mesin cuci, saya mencuci piring dan mengelap meja. Rina menyedot debu di ruang tamu lalu membersihkan kamar mandi dan toilet. Kadang-kadang kami berdua juga mengelap jendela balkon bersama. Kalau bersih-bersih sambil mendengarkan musik, waktu terasa cepat berlalu.',
      },
      {
        jp: 'そうじが終わったら、二人で近くのパン屋へ昼ごはんを買いに行きます。きれいなへやでおいしいパンとスープを食べるのは、最高に気持ちがいいです。でも、先週の土曜日は雨がふって、せんたくものがかわきませんでした。それで、日曜日にコインランドリーへ行ってかわかしました。今週の土曜日はいい天気だといいなと思います。',
        id: 'Setelah selesai bersih-bersih, kami berdua pergi membeli makan siang di toko roti dekat rumah. Makan roti dan sup yang enak di kamar yang bersih rasanya sangat nyaman. Namun, Sabtu minggu lalu hujan turun sehingga cucian tidak kering. Karena itu, pada hari Minggu saya pergi ke tempat cuci koin untuk mengeringkannya. Saya berharap Sabtu minggu ini cuacanya cerah.',
      },
    ],
    questions: [
      {
        questionJp: '二人はいつアパートのそうじをしますか。',
        questionId: 'Kapan mereka berdua membersihkan apartemen?',
        options: [
          '毎週土曜日の朝です',
          '毎週日曜日の午後です',
          '毎日夜九時からです',
          '平日の昼休みです',
        ],
        optionsId: [
          'Setiap Sabtu pagi',
          'Setiap Minggu sore',
          'Setiap hari mulai jam 9 malam',
          'Saat istirahat siang hari kerja',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyatakan 「毎週土曜日の朝に二人でアパートをきれいにすることにしています」 (memutuskan membersihkan apartemen berdua setiap Sabtu pagi).',
      },
      {
        questionJp: 'リナさんの担当はどれですか。',
        questionId: 'Manakah yang merupakan tugas Rina?',
        options: [
          'せんたくとお皿洗い',
          'だいどころとテーブル',
          'パンを買いに行くこと',
          'リビングとおふろとトイレ',
        ],
        optionsId: [
          'Mencuci baju dan mencuci piring',
          'Dapur dan meja',
          'Pergi membeli roti',
          'Ruang tamu, kamar mandi, dan toilet',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua disebutkan 「リナさんはリビングのそうじきをかけて、おふろとトイレをきれいにします」 (Rina menyedot debu ruang tamu serta membersihkan kamar mandi dan toilet).',
      },
      {
        questionJp: '先週の日曜日、どうしてコインランドリーへ行きましたか。',
        questionId: 'Mengapa penulis pergi ke tempat cuci koin pada hari Minggu minggu lalu?',
        options: [
          'アパートのせんたくきがこわれたから',
          '土曜日に雨がふって、せんたくものがかわかなかったから',
          'リナさんがいそがしかったから',
          '土曜日そうじをする時間がなかったから',
        ],
        optionsId: [
          'Karena mesin cuci apartemen rusak',
          'Karena hari Sabtu hujan sehingga cucian tidak kering',
          'Karena Rina sibuk',
          'Karena hari Sabtu tidak ada waktu bersih-bersih',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menjelaskan 「先週の土曜日は雨がふって、せんたくものがかわきませんでした。それで、日曜日にコインランドリーへ行ってかわかしました」.',
      },
    ],
  },
  {
    title: 'Mengubah Kebiasaan Bangun Pagi',
    titleJp: '早おきのしゅうかん',
    level: 'medium',
    paragraphs: [
      {
        jp: '去年まで、わたしは夜おそくまで起きていて、朝なかなか起きられませんでした。いつも夜中の一時ごろまでスマートフォンで動画を見ていました。だから、朝七時にアラームがなっても、すぐ止めてまた寝てしまいました。朝ごはんを食べる時間がなくて、学校へおくれそうになったことが何度もあります。毎日とてもねむくて、じゅぎょうに集中できませんでした。',
        id: 'Sampai tahun lalu, saya begadang sampai larut malam dan sulit sekali bangun pagi. Saya selalu menonton video di ponsel sampai sekitar jam 1 tengah malam. Karena itu, meskipun alarm berbunyi jam 7 pagi, saya langsung mematikannya dan tidur lagi. Saya tidak punya waktu makan sarapan dan berkali-kali hampir terlambat ke sekolah. Setiap hari saya sangat mengantuk dan tidak bisa berkonsentrasi di kelas.',
      },
      {
        jp: '今年の四月から、生活のしゅうかんを変えることにしました。まず、夜十一時にスマートフォンをテーブルの上に置いて、ベッドへ持って行かないようにしました。そして、スマートフォンの代わりに、音が大きいめざましどけいを買いました。そのとけいをベッドからすこし遠いところに置きました。朝アラームを止めるために、かならずベッドから出なければなりません。',
        id: 'Sejak bulan April tahun ini, saya memutuskan mengubah kebiasaan hidup. Pertama, jam 11 malam saya meletakkan ponsel di atas meja agar tidak membawanya ke tempat tidur. Lalu, sebagai pengganti ponsel, saya membeli jam weker yang suaranya keras. Saya meletakkan jam itu di tempat yang agak jauh dari tempat tidur. Untuk mematikan alarm di pagi hari, saya pasti harus bangun keluar dari tempat tidur.',
      },
      {
        jp: 'この方法を始めてから、毎日朝六時半に起きられるようになりました。今は朝ごはんをゆっくり食べて、二十分ぐらい漢字のべんきょうもできます。夜も十一時半ごろには自然にねむくなって、よく寝られます。前は朝がとてもきらいでしたが、今はしずかな朝の時間が大好きです。これからもこのいいしゅうかんを続けたいと思います。',
        id: 'Sejak memulai cara ini, saya jadi bisa bangun jam 6.30 pagi setiap hari. Sekarang saya bisa makan sarapan dengan santai dan belajar kanji sekitar 20 menit. Malam hari pun sekitar jam 11.30 saya mengantuk secara alami dan bisa tidur nyenyak. Dulu saya sangat membenci pagi hari, tetapi sekarang saya sangat menyukai waktu pagi yang tenang. Ke depannya saya ingin terus melanjutkan kebiasaan baik ini.',
      },
    ],
    questions: [
      {
        questionJp: '去年まで、わたしはどうして朝なかなか起きられませんでしたか。',
        questionId: 'Sampai tahun lalu, mengapa penulis sulit bangun pagi?',
        options: [
          '毎日夜おそくまでアルバイトをしていたから',
          'めざましどけいを持っていなかったから',
          '夜おそくまでスマートフォンで動画を見ていたから',
          '学校がとても遠かったから',
        ],
        optionsId: [
          'Karena bekerja paruh waktu sampai larut malam setiap hari',
          'Karena tidak punya jam weker',
          'Karena menonton video di ponsel sampai larut malam',
          'Karena sekolahnya sangat jauh',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「いつも夜中の一時ごろまでスマートフォンで動画を見ていました」 (selalu menonton video di ponsel sampai sekitar jam 1 tengah malam).',
      },
      {
        questionJp: '新しいめざましどけいはどこに置きましたか。',
        questionId: 'Di mana penulis meletakkan jam weker yang baru?',
        options: [
          'ベッドのすぐそば',
          'ベッドからすこし遠いところ',
          'だいどころのテーブルの上',
          'かばんの中',
        ],
        optionsId: [
          'Tepat di samping tempat tidur',
          'Di tempat yang agak jauh dari tempat tidur',
          'Di atas meja dapur',
          'Di dalam tas',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua tertulis 「そのとけいをベッドからすこし遠いところに置きました」 (meletakkan jam itu di tempat yang agak jauh dari tempat tidur).',
      },
      {
        questionJp: '今のわたしの朝について、正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang pagi hari penulis sekarang?',
        options: [
          '朝七時に起きて急いで学校へ行きます',
          '朝ごはんを食べる時間がありません',
          '今でも朝の時間があまり好きではありません',
          '朝六時半に起きて、朝ごはんを食べて漢字もべんきょうします',
        ],
        optionsId: [
          'Bangun jam 7 pagi dan buru-buru ke sekolah',
          'Tidak punya waktu untuk makan sarapan',
          'Sampai sekarang masih kurang menyukai waktu pagi',
          'Bangun jam 6.30 pagi, makan sarapan, dan juga belajar kanji',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menjelaskan bahwa sekarang penulis bangun jam 6.30, sarapan santai, dan belajar kanji sekitar 20 menit.',
      },
    ],
  },
  {
    title: 'Perbedaan Jadwal Kuliah Semester Ini dan Lalu',
    titleJp: '今学期と前の学期のじゅぎょう',
    level: 'medium',
    paragraphs: [
      {
        jp: 'わたしは日本の大学でけいざいをべんきょうしている留学生です。前の学期は月曜日から金曜日まで毎日じゅぎょうがあって、とてもいそがしかったです。とくに月曜日と木曜日は一日に四つもじゅぎょうがありました。朝九時から夕方五時まで学校にいたので、アルバイトをする時間がほとんどありませんでした。夜帰ってからしゅくだいをして、毎日つかれていました。',
        id: 'Saya mahasiswa asing yang belajar ekonomi di universitas Jepang. Semester lalu ada kelas setiap hari dari Senin sampai Jumat, jadi sangat sibuk. Terutama hari Senin dan Kamis, ada sampai empat kelas dalam sehari. Karena berada di kampus dari jam 9 pagi sampai jam 5 sore, saya hampir tidak punya waktu kerja paruh waktu. Malamnya pulang mengerjakan PR, dan setiap hari saya kelelahan.',
      },
      {
        jp: 'でも、今学期のスケジュールは前の学期よりずっと楽になりました。水曜日はじゅぎょうが一つもないので、一日中ひまです。火曜日と金曜日も午前のじゅぎょうだけで、昼十二時半には終わります。だから、水曜日と金曜日の午後にレストランでアルバイトを始めました。じゅぎょうの数はすこし減りましたが、レポートが多いのでべんきょうはしっかりしています。',
        id: 'Akan tetapi, jadwal semester ini menjadi jauh lebih ringan daripada semester lalu. Hari Rabu tidak ada satu pun kelas, jadi saya senggang seharian. Hari Selasa dan Jumat pun hanya ada kelas pagi dan selesai jam 12.30 siang. Oleh karena itu, saya mulai bekerja paruh waktu di restoran pada Rabu dan Jumat sore. Jumlah kelas agak berkurang, tetapi karena banyak laporan, saya tetap belajar dengan sungguh-sungguh.',
      },
      {
        jp: '今学期はいそがしい日とひまな日のバランスがいいと思います。じゅぎょうがない水曜日の午前は、図書館でしずかにレポートを書きます。そして、火曜日の午後は友達とテニスクラブで運動します。前の学期は遊ぶ時間がありませんでしたが、今は大学生活がとても楽しいです。次の学期も、じょうずにスケジュールを作りたいです。',
        id: 'Menurut saya semester ini keseimbangan antara hari sibuk dan hari senggang sangat bagus. Pada Rabu pagi saat tidak ada kelas, saya menulis laporan dengan tenang di perpustakaan. Lalu pada Selasa sore, saya berolahraga bersama teman di klub tenis. Semester lalu tidak ada waktu bermain, tetapi sekarang kehidupan kampus sangat menyenangkan. Semester depan pun saya ingin menyusun jadwal dengan pandai.',
      },
    ],
    questions: [
      {
        questionJp: '前の学期はどの曜日がいちばんいそがしかったですか。',
        questionId: 'Pada semester lalu, hari apa saja yang paling sibuk?',
        options: [
          '火曜日と金曜日です',
          '月曜日と木曜日です',
          '水曜日と土曜日です',
          '木曜日と金曜日です',
        ],
        optionsId: [
          'Selasa dan Jumat',
          'Senin dan Kamis',
          'Rabu dan Sabtu',
          'Kamis dan Jumat',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan 「とくに月曜日と木曜日は一日に四つもじゅぎょうがありました」 (terutama Senin dan Kamis ada 4 kelas sehari).',
      },
      {
        questionJp: '今学期、水曜日の午前にわたしは何をしていますか。',
        questionId: 'Pada semester ini, apa yang dilakukan penulis pada Rabu pagi?',
        options: [
          '図書館でレポートを書きます',
          'レストランでアルバイトをします',
          'テニスクラブで運動します',
          '大学でじゅぎょうを受けます',
        ],
        optionsId: [
          'Menulis laporan di perpustakaan',
          'Kerja paruh waktu di restoran',
          'Berolahraga di klub tenis',
          'Mengikuti kelas di universitas',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「じゅぎょうがない水曜日の午前は、図書館でしずかにレポートを書きます」 (Rabu pagi menulis laporan di perpustakaan).',
      },
      {
        questionJp: '今学期と前の学期をくらべて、正しいものはどれですか。',
        questionId: 'Dibandingkan semester lalu, manakah yang benar tentang semester ini?',
        options: [
          '今学期のほうがじゅぎょうが多くて大変です',
          '今学期はレポートがぜんぜんありません',
          '今学期もアルバイトをする時間がありません',
          '今学期はじゅぎょうが減って、アルバイトや運動もできるようになりました',
        ],
        optionsId: [
          'Semester ini kelasnya lebih banyak dan lebih berat',
          'Semester ini sama sekali tidak ada laporan',
          'Semester ini juga tidak ada waktu untuk kerja paruh waktu',
          'Semester ini kelasnya berkurang sehingga bisa kerja paruh waktu dan berolahraga juga',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua dan ketiga menjelaskan bahwa semester ini kelas berkurang sehingga penulis bisa mulai kerja paruh waktu dan bermain tenis.',
      },
    ],
  },
  {
    title: 'Surat Rencana Liburan Bulan Depan',
    titleJp: '来月の休みについてのてがみ',
    level: 'medium',
    paragraphs: [
      {
        jp: 'おばあちゃん、お元気ですか。こちらはすこしずつすずしくなって、とても過ごしやすいです。今月は会社の仕事がいそがしくて、なかなか電話ができませんでした。でも、来月の十日から十三日まで、四日間の長い休みがあります。それで、ひさしぶりにおばあちゃんの家へ遊びに行こうと思っています。',
        id: 'Nenek, apa kabar? Di sini perlahan mulai sejuk dan sangat nyaman. Bulan ini pekerjaan di perusahaan sibuk, jadi saya jarang bisa menelepon. Namun, dari tanggal 10 sampai 13 bulan depan ada libur panjang selama empat hari. Oleh karena itu, setelah sekian lama saya berencana pergi berkunjung ke rumah Nenek.',
      },
      {
        jp: '十日の朝九時の新幹線に乗って、昼十二時ごろそちらの駅に着くよていです。駅からはバスで行きますから、むかえに来なくてもだいじょうぶですよ。おばあちゃんの家に着いたら、まず一緒に昼ごはんを食べましょう。東京のおいしいお菓子をおみやげに買って行きますね。十一日と十二日はとくに予定がないので、うちでゆっくり話したり、近くの温泉へ行ったりしたいです。',
        id: 'Saya berencana naik Shinkansen jam 9 pagi tanggal 10 dan tiba di stasiun sana sekitar jam 12 siang. Dari stasiun saya akan naik bus, jadi Nenek tidak perlu menjemput. Setibanya di rumah Nenek, mari kita makan siang bersama dulu. Saya akan membelikan kue enak dari Tokyo sebagai oleh-oleh. Tanggal 11 dan 12 tidak ada jadwal khusus, jadi saya ingin mengobrol santai di rumah atau pergi ke pemandian air panas terdekat.',
      },
      {
        jp: '十三日の夕方の電車で東京へ帰るつもりです。その前に、にわの草取りや重い荷物の片づけなども手伝いますから、何でも言ってくださいね。来月おばあちゃんに会えるのを、今からとても楽しみにしています。だんだんさむくなりますから、かぜをひかないように気をつけてください。また来週の夜に電話をします。',
        id: 'Saya bermaksud pulang ke Tokyo naik kereta pada sore hari tanggal 13. Sebelum itu, saya juga akan membantu mencabut rumput di taman atau membereskan barang berat, jadi katakan saja apa pun. Dari sekarang saya sangat menantikan bertemu Nenek bulan depan. Karena perlahan mulai dingin, jaga kesehatan agar tidak masuk angin. Minggu depan malam saya akan menelepon lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは来月何日間おばあちゃんの家の方へ行きますか。',
        questionId: 'Berapa hari libur yang dimiliki penulis bulan depan untuk berkunjung ke rumah nenek?',
        options: ['四日間です', '三日間です', '五日間です', '一週間です'],
        optionsId: ['Empat hari', 'Tiga hari', 'Lima hari', 'Satu minggu'],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan 「来月の十日から十三日まで、四日間の長い休みがあります」 (libur panjang 4 hari dari tanggal 10 sampai 13).',
      },
      {
        questionJp: '十日に着いたあと、駅からおばあちゃんの家までどうやって行きますか。',
        questionId: 'Setelah tiba tanggal 10, bagaimana penulis pergi dari stasiun ke rumah nenek?',
        options: [
          'おばあちゃんの車で行きます',
          '歩いて行きます',
          'バスで行きます',
          'タクシーで行きます',
        ],
        optionsId: [
          'Naik mobil nenek',
          'Berjalan kaki',
          'Naik bus',
          'Naik taksi',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis 「駅からはバスで行きますから、むかえに来なくてもだいじょうぶですよ」 (dari stasiun naik bus, tidak perlu dijemput).',
      },
      {
        questionJp: 'この手紙の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi surat ini?',
        options: [
          '今月はとてもひまだったので、毎日電話をしました',
          '東京のお菓子をおみやげに持って行きます',
          '十三日の朝早く東京へ帰ります',
          '十一日には友達と会う約束があります',
        ],
        optionsId: [
          'Bulan ini sangat senggang sehingga menelepon setiap hari',
          'Membawa kue dari Tokyo sebagai oleh-oleh',
          'Pulang ke Tokyo pada pagi hari tanggal 13',
          'Tanggal 11 ada janji bertemu teman',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyebutkan 「東京のおいしいお菓子をおみやげに買って行きますね」 (membeli kue enak dari Tokyo sebagai oleh-oleh).',
      },
    ],
  },
  {
    title: 'Hari Kemarin yang Sangat Sibuk',
    titleJp: 'きのうのいそがしい一日',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きのうは本当によく働いた、いそがしい一日でした。朝八時に家を出て、まず銀行とゆうびんきょくへ行きました。それから十時に会社の会議があったので、急いで会社へ向かいました。午後は新しいお客さんと会って、二時間ぐらい仕事の話をしました。夕方もメールのへんじがたくさんあって、帰ったのは夜九時すぎでした。',
        id: 'Kemarin adalah hari yang sibuk di mana saya benar-benar bekerja keras. Jam 8 pagi saya keluar rumah, lalu pergi ke bank dan kantor pos terlebih dahulu. Setelah itu ada rapat perusahaan jam 10, jadi saya buru-buru menuju perusahaan. Siang harinya saya bertemu klien baru dan membicarakan pekerjaan sekitar dua jam. Sore hari pun ada banyak balasan email, sehingga saya baru pulang lewat jam 9 malam.',
      },
      {
        jp: 'それに比べて、今日はとてもしずかでひまな一日です。きのう大事な仕事が全部終わったので、今日は休みをもらいました。朝は九時までゆっくり寝て、それから好きな音楽を聞きながらコーヒーを飲みました。昼すぎに近くの公園をさんぽして、ベンチで本を読みました。今はうちで、あしたの旅行の荷物をじゅんびしています。',
        id: 'Dibandingkan itu, hari ini adalah hari yang sangat tenang dan senggang. Karena semua pekerjaan penting selesai kemarin, hari ini saya mendapat libur. Pagi tadi saya tidur santai sampai jam 9, lalu minum kopi sambil mendengarkan musik kesukaan. Lewat tengah hari saya berjalan-jalan di taman dekat rumah dan membaca buku di bangku. Sekarang di rumah saya sedang menyiapkan barang untuk perjalanan besok.',
      },
      {
        jp: 'あしたから二日間、友達と山のホテルへ泊まりに行きます。朝七時半に駅で待ち合わせをする約束なので、今夜は早く寝なければなりません。山の天気予報をスマートフォンで見たら、あしたは晴れだそうです。きのうは本当につかれましたが、今日ゆっくり休めたので、もうすっかり元気になりました。あしたの旅行がとても楽しみです。',
        id: 'Mulai besok selama dua hari, saya akan pergi menginap di hotel pegunungan bersama teman. Karena janjian bertemu di stasiun jam 7.30 pagi, malam ini saya harus tidur lebih cepat. Saat saya melihat prakiraan cuaca gunung di ponsel, katanya besok cerah. Kemarin saya benar-benar lelah, tetapi karena hari ini bisa beristirahat santai, saya sudah kembali segar sepenuhnya. Saya sangat menantikan perjalanan besok.',
      },
    ],
    questions: [
      {
        questionJp: 'きのうの午前、わたしは会社へ行く前にどこへ行きましたか。',
        questionId: 'Kemarin pagi, ke mana penulis pergi sebelum ke perusahaan?',
        options: [
          '公園と図書館です',
          'スーパーと病院です',
          '駅とホテルです',
          '銀行とゆうびんきょくです',
        ],
        optionsId: [
          'Taman dan perpustakaan',
          'Supermarket dan rumah sakit',
          'Stasiun dan hotel',
          'Bank dan kantor pos',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebutkan 「朝八時に家を出て、まず銀行とゆうびんきょくへ行きました」 (pertama pergi ke bank dan kantor pos).',
      },
      {
        questionJp: '今日はどうして休みですか。',
        questionId: 'Mengapa hari ini penulis libur?',
        options: [
          'かぜをひいて元気がないから',
          'きのう大事な仕事が全部終わったから',
          '会社が日曜日で休みだから',
          '銀行へ行く用事があるから',
        ],
        optionsId: [
          'Karena masuk angin dan tidak sehat',
          'Karena semua pekerjaan penting sudah selesai kemarin',
          'Karena perusahaan libur hari Minggu',
          'Karena ada urusan pergi ke bank',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua tertulis 「きのう大事な仕事が全部終わったので、今日は休みをもらいました」.',
      },
      {
        questionJp: 'あしたの朝、わたしは何時に友達と会いますか。',
        questionId: 'Besok pagi, jam berapa penulis bertemu dengan temannya?',
        options: ['七時半です', '八時です', '九時です', '十時です'],
        optionsId: ['Jam 7.30', 'Jam 8.00', 'Jam 9.00', 'Jam 10.00'],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan 「朝七時半に駅で待ち合わせをする約束なので」 (janjian bertemu di stasiun jam 7.30 pagi).',
      },
    ],
  },
  {
    title: 'Belajar Bersama Sebelum Ujian Minggu Depan',
    titleJp: '来週のテストのべんきょう',
    level: 'medium',
    paragraphs: [
      {
        jp: '来週の火曜日に、日本語の大きなテストがあります。文法と漢字と読解のテストなので、範囲がとても広いです。一人でべんきょうすると、わからないことがあってもすぐ聞けません。それで、クラスメートのタンさんとソラさんと三人で一緒にべんきょうすることにしました。今週の木曜日から日曜日まで、毎日図書館へ行く予定です。',
        id: 'Hari Selasa minggu depan ada ujian bahasa Jepang yang besar. Karena ujiannya mencakup tata bahasa, kanji, dan membaca, cakupannya sangat luas. Kalau belajar sendirian, saat ada hal yang tidak dimengerti tidak bisa langsung bertanya. Karena itu, saya memutuskan belajar bertiga bersama teman sekelas, Tan dan Sora. Dari Kamis sampai Minggu minggu ini, kami berencana pergi ke perpustakaan setiap hari.',
      },
      {
        jp: '木曜日と金曜日はじゅぎょうのあと、午後三時から五時半まで図書館でべんきょうします。土曜日と日曜日はじゅぎょうがないので、朝十時から夕方四時までべんきょうするつもりです。でも、ずっとべんきょうするとつかれるので、一時間ごとに十分休むことに決めました。昼ごはんは十二時半に大学の食堂で一緒に食べます。タンさんは漢字が得意で、ソラさんは文法がじょうずなので、おたがいに教え合います。',
        id: 'Hari Kamis dan Jumat setelah kelas, kami belajar di perpustakaan dari jam 3 sore sampai jam 5.30. Hari Sabtu dan Minggu tidak ada kelas, jadi kami bermaksud belajar dari jam 10 pagi sampai jam 4 sore. Namun, karena akan lelah jika terus belajar, kami memutuskan istirahat 10 menit setiap satu jam. Makan siang jam 12.30 kami makan bersama di kantin kampus. Tan jago kanji dan Sora mahir tata bahasa, jadi kami saling mengajari.',
      },
      {
        jp: '月曜日はテストの前の日ですから、それぞれ自分の家で復習します。スマートフォンで時間をはかりながら、練習問題をとく予定です。夜は十時半までにべんきょうを終えて、早く寝ようと三人で約束しました。テストが終わったら、火曜日の夜にみんなでレストランへ行って、おいしいごはんを食べたいです。みんな合格できるように、今週はがんばります。',
        id: 'Hari Senin adalah sehari sebelum ujian, jadi masing-masing mengulang pelajaran di rumah sendiri. Kami berencana mengerjakan soal latihan sambil mengukur waktu dengan ponsel. Kami bertiga berjanji mengakhiri belajar paling lambat jam 10.30 malam lalu tidur lebih cepat. Setelah ujian selesai, Selasa malam kami ingin pergi ke restoran bersama dan makan makanan enak. Agar semua bisa lulus, minggu ini kami akan berusaha keras.',
      },
    ],
    questions: [
      {
        questionJp: '三人は土曜日、何時から何時まで図書館でべんきょうしますか。',
        questionId: 'Pada hari Sabtu, dari jam berapa sampai jam berapa mereka bertiga belajar di perpustakaan?',
        options: [
          '午後三時から五時半まで',
          '朝九時から昼十二時半まで',
          '朝十時から夕方四時まで',
          '朝十時から夜十時半まで',
        ],
        optionsId: [
          'Jam 3.00 sore sampai 5.30 sore',
          'Jam 9.00 pagi sampai 12.30 siang',
          'Jam 10.00 pagi sampai 4.00 sore',
          'Jam 10.00 pagi sampai 10.30 malam',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyatakan 「土曜日と日曜日はじゅぎょうがないので、朝十時から夕方四時までべんきょうするつもりです」.',
      },
      {
        questionJp: '月曜日はどこでべんきょうしますか。',
        questionId: 'Di mana mereka belajar pada hari Senin?',
        options: [
          '大学の図書館です',
          '大学の食堂です',
          'レストランです',
          'それぞれ自分の家です',
        ],
        optionsId: [
          'Di perpustakaan universitas',
          'Di kantin universitas',
          'Di restoran',
          'Di rumah masing-masing',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyebutkan 「月曜日はテストの前の日ですから、それぞれ自分の家で復習します」 (masing-masing mengulang pelajaran di rumah sendiri).',
      },
      {
        questionJp: 'テストが終わった火曜日の夜、三人は何をしたいですか。',
        questionId: 'Pada Selasa malam setelah ujian selesai, apa yang ingin mereka lakukan?',
        options: [
          '図書館でまたべんきょうしたいです',
          'レストランでおいしいごはんを食べたいです',
          '家で漢字の練習をしたいです',
          'タンさんの家でパーティーをしたいです',
        ],
        optionsId: [
          'Ingin belajar lagi di perpustakaan',
          'Ingin makan makanan enak di restoran',
          'Ingin berlatih kanji di rumah',
          'Ingin mengadakan pesta di rumah Tan',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga tertulis 「テストが終わったら、火曜日の夜にみんなでレストランへ行って、おいしいごはんを食べたいです」.',
      },
    ],
  },
  {
    title: 'Jam Dinding Baru dan Ponsel Pintar',
    titleJp: '新しいとけいとスマートフォン',
    level: 'medium',
    paragraphs: [
      {
        jp: 'わたしは今まで、時間を見るときいつもスマートフォンを使っていました。スマートフォンのカレンダーには、仕事や友達との約束も全部入っています。アラームやタイマーもあって、外にいるときはとてもべんりです。でも、うちにいるときスマートフォンで時間を見ると、ついメッセージやニュースも見てしまいます。気がつくと、三十分ぐらいすぐたってしまうことがよくありました。',
        id: 'Sampai sekarang, saya selalu menggunakan ponsel pintar saat melihat waktu. Di kalender ponsel juga sudah tersimpan semua jadwal kerja dan janji dengan teman. Ada alarm dan timer juga, jadi sangat praktis ketika berada di luar. Akan tetapi, kalau melihat waktu di ponsel saat berada di rumah, saya tanpa sadar ikut melihat pesan dan berita. Saat tersadar, sering kali 30 menit sudah berlalu begitu saja.',
      },
      {
        jp: 'それで、先月デパートで大きくて見やすいかべどけいを買いました。しろい色で、数字が大きいシンプルなデザインです。リビングのかべにかけたら、へやのどこからでもすぐ時間がわかるようになりました。料理をするときも、べんきょうするときも、スマートフォンをさわらないで時間を確認できます。おかげで、うちでの時間の使い方が前よりずっとじょうずになりました。',
        id: 'Karena itu, bulan lalu saya membeli jam dinding yang besar dan mudah dilihat di toserba. Warnanya putih dengan desain sederhana dan angka yang besar. Setelah digantung di dinding ruang tamu, waktu jadi langsung terlihat dari mana saja di ruangan. Baik saat memasak maupun belajar, saya bisa mengecek waktu tanpa menyentuh ponsel. Berkat itu, cara saya menggunakan waktu di rumah menjadi jauh lebih baik dari sebelumnya.',
      },
      {
        jp: '今は、外へ出かけるときと予定をメモするときだけスマートフォンを使います。うちで時間を知るときは、いつも新しいかべどけいを見ています。スマートフォンはべんりですが、かべどけいにはかべどけいのよさがあると思いました。来月は友人の新居のお祝いに、同じようないいとけいをプレゼントする予定です。きっとよろこんでくれると思います。',
        id: 'Sekarang, saya hanya menggunakan ponsel saat pergi keluar dan saat mencatat jadwal. Ketika ingin mengetahui waktu di rumah, saya selalu melihat jam dinding baru itu. Ponsel memang praktis, tetapi saya merasa jam dinding punya kelebihannya sendiri. Bulan depan saya berencana menghadiahkan jam bagus yang serupa untuk syukuran rumah baru teman. Saya rasa dia pasti akan senang.',
      },
    ],
    questions: [
      {
        questionJp: 'うちでスマートフォンを使って時間を見ると、どんな問題がありましたか。',
        questionId: 'Masalah apa yang terjadi ketika penulis melihat waktu menggunakan ponsel di rumah?',
        options: [
          'メッセージやニュースも見てしまい、時間がすぐたってしまうこと',
          '数字が小さくて時間がよく見えないこと',
          '電池がすぐなくなって使えないこと',
          'アラームの音が小さくて聞こえないこと',
        ],
        optionsId: [
          'Tanpa sadar melihat pesan dan berita sehingga waktu cepat berlalu',
          'Angkanya kecil sehingga waktu tidak terlihat jelas',
          'Baterainya cepat habis sehingga tidak bisa dipakai',
          'Suara alarmnya kecil sehingga tidak terdengar',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menjelaskan 「ついメッセージやニュースも見てしまいます。気がつくと、三十分ぐらいすぐたってしまうことがよくありました」.',
      },
      {
        questionJp: '先月買ったかべどけいはどんなとけいですか。',
        questionId: 'Seperti apa jam dinding yang dibeli bulan lalu?',
        options: [
          '小さくてくろいとけい',
          'しろくて数字が大きいシンプルなとけい',
          '音楽がなるかわいいとけい',
          '数字がないおしゃれなとけい',
        ],
        optionsId: [
          'Jam kecil berwarna hitam',
          'Jam sederhana berwarna putih dengan angka besar',
          'Jam lucu yang berbunyi musik',
          'Jam bergaya tanpa angka',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua tertulis 「しろい色で、数字が大きいシンプルなデザインです」 (warna putih, desain sederhana dengan angka besar).',
      },
      {
        questionJp: '来月、わたしは友人に何をプレゼントする予定ですか。',
        questionId: 'Bulan depan, apa yang rencananya akan penulis hadiahkan kepada temannya?',
        options: [
          '新しいスマートフォン',
          '大きいカレンダー',
          '同じようないいとけい',
          '料理の本',
        ],
        optionsId: [
          'Ponsel pintar baru',
          'Kalender besar',
          'Jam bagus yang serupa',
          'Buku resep masakan',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyebutkan 「来月は友人の新居のお祝いに、同じようないいとけいをプレゼントする予定です」.',
      },
    ],
  },
  {
    title: 'Kejutan Ulang Tahun untuk Ibu',
    titleJp: '母のたんじょうびのじゅんび',
    level: 'medium',
    paragraphs: [
      {
        jp: 'あしたの日曜日は母のたんじょうびです。母は毎日朝から晩まで家族のために料理やせんたくをしてくれて、とてもいそがしいです。だから、今年のたんじょうびは姉とわたしでサプライズを計画しました。あしたの午前中、母は友達と買い物に出かける予定です。その間に、二人で家のそうじとパーティーのじゅんびを全部終わらせようと思っています。',
        id: 'Besok hari Minggu adalah ulang tahun Ibu. Ibu setiap hari dari pagi sampai malam memasak dan mencuci untuk keluarga, sehingga sangat sibuk. Oleh karena itu, untuk ulang tahun kali ini, kakak perempuan saya dan saya merencanakan kejutan. Besok pagi, Ibu berencana pergi berbelanja bersama temannya. Sementara itu, kami berdua berniat menyelesaikan bersih-bersih rumah dan seluruh persiapan pesta.',
      },
      {
        jp: '今日はもう姉と一緒にデパートへ行って、母のプレゼントを買いました。母がずっとほしがっていたあたたかい赤いマフラーを選びました。それから、スーパーでケーキの材料と母が好きなえびや野菜も買いました。あしたは朝十時に母が出かけたら、すぐじゅんびを始めます。わたしがリビングとげんかんのそうじをして、姉がだいどころで特別なごちそうを作ります。',
        id: 'Hari ini saya sudah pergi ke toserba bersama Kakak dan membeli hadiah untuk Ibu. Kami memilih syal merah yang hangat yang sudah lama diinginkan Ibu. Setelah itu, di supermarket kami membeli bahan kue serta udang dan sayuran kesukaan Ibu. Besok begitu Ibu berangkat jam 10 pagi, kami akan langsung mulai persiapan. Saya akan membersihkan ruang tamu dan pintu masuk, sementara Kakak memasak hidangan spesial di dapur.',
      },
      {
        jp: '母は午後二時ごろうちに帰って来ると言っていました。一時半までには料理もかざりつけも全部終わらせて、きれいなテーブルにしておきたいです。もし時間が足りなかったら、わたしも料理を手伝います。母がドアを開けたとき、きっとおどろいて笑顔になると思います。あしたは家族みんなで楽しい時間を過ごしたいです。',
        id: 'Ibu bilang akan pulang ke rumah sekitar jam 2 siang. Paling lambat jam 1.30, kami ingin semua masakan dan dekorasi selesai dengan meja yang rapi. Jika waktunya kurang, saya juga akan membantu memasak. Saat Ibu membuka pintu, saya rasa Ibu pasti terkejut lalu tersenyum. Besok kami ingin menghabiskan waktu yang menyenangkan bersama seluruh keluarga.',
      },
    ],
    questions: [
      {
        questionJp: 'あしたの午前、母は何をする予定ですか。',
        questionId: 'Besok pagi, apa rencana Ibu?',
        options: [
          '家でゆっくりテレビを見ます',
          '姉とデパートへ行きます',
          '会社で仕事をします',
          '友達と買い物に出かけます',
        ],
        optionsId: [
          'Menonton TV santai di rumah',
          'Pergi ke toserba bersama Kakak',
          'Bekerja di perusahaan',
          'Pergi berbelanja bersama temannya',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebutkan 「あしたの午前中、母は友達と買い物に出かける予定です」 (besok pagi Ibu berencana pergi belanja bersama temannya).',
      },
      {
        questionJp: '姉とわたしは今日、母のプレゼントに何を買いましたか。',
        questionId: 'Apa yang dibeli Kakak dan penulis hari ini sebagai hadiah untuk Ibu?',
        options: [
          'きれいな花です',
          '大きいケーキです',
          'あたたかい赤いマフラーです',
          '新しいかばんです',
        ],
        optionsId: [
          'Bunga yang indah',
          'Kue yang besar',
          'Syal merah yang hangat',
          'Tas baru',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua tertulis 「母がずっとほしがっていたあたたかい赤いマフラーを選びました」 (memilih syal merah yang hangat).',
      },
      {
        questionJp: 'あしたのじゅんびは何時までに終わらせたいですか。',
        questionId: 'Paling lambat jam berapa mereka ingin menyelesaikan persiapan besok?',
        options: ['午後一時半までです', '朝十時までです', '午後二時までです', '夕方五時までです'],
        optionsId: ['Sampai jam 1.30 siang', 'Sampai jam 10.00 pagi', 'Sampai jam 2.00 siang', 'Sampai jam 5.00 sore'],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan 「一時半までには料理もかざりつけも全部終わらせて」 (paling lambat jam 1.30 menyelesaikan masakan dan dekorasi).',
      },
    ],
  },
  {
    title: 'Email Perubahan Jadwal Kerja Paruh Waktu',
    titleJp: 'アルバイトのよていへんこうのメール',
    level: 'medium',
    paragraphs: [
      {
        jp: 'てんちょう、おつかれさまです。アルバイトのミカです。来週のシフトのことで、一つお願いがあってメールを書きました。わたしは来週の月曜日と木曜日の午後五時から九時まで入っています。でも、来週の木曜日に大学のとても大切な発表が急に入ってしまいました。',
        id: 'Manajer, terima kasih atas kerja kerasnya. Ini Mika, pekerja paruh waktu. Saya menulis email karena ada satu permintaan mengenai jadwal shift minggu depan. Saya terjadwal masuk pada Senin dan Kamis minggu depan dari jam 5 sore sampai jam 9 malam. Namun, pada hari Kamis minggu depan tiba-tiba ada presentasi universitas yang sangat penting.',
      },
      {
        jp: '発表は午後四時から始まって、六時半ごろまで続く予定です。それで、来週の木曜日はアルバイトを休ませていただけませんか。代わりに、水曜日か金曜日の午後五時から九時まで働くことができます。さっき同じアルバイトのタロウさんにも電話で聞きましたが、タロウさんは木曜日にかわれると言っていました。もしよろしければ、タロウさんとシフトをかえてもいいでしょうか。',
        id: 'Presentasinya dimulai jam 4 sore dan dijadwalkan berlangsung sampai sekitar jam 6.30. Karena itu, bolehkah saya meminta izin libur kerja paruh waktu pada Kamis minggu depan? Sebagai gantinya, saya bisa bekerja pada hari Rabu atau Jumat dari jam 5 sore sampai jam 9 malam. Tadi saya juga sudah bertanya kepada Taro, sesama pekerja paruh waktu, lewat telepon, dan Taro bilang dia bisa menggantikan hari Kamis. Jika diperbolehkan, bolehkah saya bertukar shift dengan Taro?',
      },
      {
        jp: '急に予定が変わってしまって、本当にすみません。来週の月曜日はいつもどおり午後五時に行きますので、よろしくお願いいたします。あしたも昼の一時からアルバイトに入っていますから、そのとき直接またお話しします。お忙しいところすみませんが、おへんじをお待ちしています。どうぞよろしくお願いいたします。',
        id: 'Mohon maaf sekali karena jadwal berubah secara mendadak. Hari Senin minggu depan saya akan masuk jam 5 sore seperti biasa, mohon pengertiannya. Besok juga saya masuk kerja paruh waktu mulai jam 1 siang, jadi saat itu saya akan berbicara langsung lagi. Maaf mengganggu di tengah kesibukan, saya menantikan balasan Manajer. Terima kasih banyak.',
      },
    ],
    questions: [
      {
        questionJp: 'ミカさんはどうして来週の木曜日にアルバイトを休みたいですか。',
        questionId: 'Mengapa Mika ingin izin tidak masuk kerja paruh waktu pada Kamis minggu depan?',
        options: [
          '家族と旅行に行くから',
          '大学の大切な発表が急に入ったから',
          '病院へ行かなければならないから',
          '友達のたんじょうびパーティーがあるから',
        ],
        optionsId: [
          'Karena pergi berwisata bersama keluarga',
          'Karena tiba-tiba ada presentasi penting di universitas',
          'Karena harus pergi ke rumah sakit',
          'Karena ada pesta ulang tahun teman',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan 「来週の木曜日に大学のとても大切な発表が急に入ってしまいました」.',
      },
      {
        questionJp: 'ミカさんは来週の木曜日の代わりに、いつ働くことができますか。',
        questionId: 'Sebagai ganti hari Kamis minggu depan, kapan Mika bisa bekerja?',
        options: [
          '火曜日か土曜日です',
          '土曜日か日曜日です',
          '月曜日の午前中です',
          '水曜日か金曜日です',
        ],
        optionsId: [
          'Selasa atau Sabtu',
          'Sabtu atau Minggu',
          'Senin pagi',
          'Rabu atau Jumat',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyatakan 「代わりに、水曜日か金曜日の午後五時から九時まで働くことができます」.',
      },
      {
        questionJp: 'タロウさんについて、正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang Taro?',
        options: [
          '店のてんちょうです',
          '来週の木曜日はいそがしいと言いました',
          '木曜日にミカさんの代わりに働けると言いました',
          'あしたの昼一時からアルバイトをします',
        ],
        optionsId: [
          'Ia adalah manajer toko',
          'Ia bilang sibuk pada Kamis minggu depan',
          'Ia bilang bisa menggantikan Mika pada hari Kamis',
          'Ia bekerja paruh waktu besok mulai jam 1 siang',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis 「タロウさんは木曜日にかわれると言っていました」 (Taro bilang bisa menggantikan hari Kamis).',
      },
    ],
  },
  {
    title: 'Pagi di Musim Panas dan Pagi di Musim Dingin',
    titleJp: '夏の朝と冬の朝',
    level: 'medium',
    paragraphs: [
      {
        jp: '日本には四つの季節があって、季節によってわたしの朝の生活もすこし変わります。夏は朝五時ごろにはもう外が明るくなります。だから、目覚ましがなる前に自然に目がさめることが多いです。夏の朝はすずしくて気持ちがいいので、六時ごろ近くの川まで三十分ぐらいジョギングをします。うちへ帰ってシャワーを浴びてから、冷たい牛乳とパンを食べます。',
        id: 'Di Jepang ada empat musim, dan tergantung musimnya, rutinitas pagi saya pun sedikit berubah. Pada musim panas, sekitar jam 5 pagi di luar sudah terang. Oleh karena itu, saya sering terbangun secara alami sebelum jam weker berbunyi. Pagi musim panas sejuk dan nyaman, jadi sekitar jam 6 saya joging sekitar 30 menit ke sungai terdekat. Setelah pulang dan mandi pancuran, saya makan roti dengan susu dingin.',
      },
      {
        jp: 'でも、冬は夏とぜんぜんちがいます。朝六時でも外はまだ暗くて、へやもとてもさむいです。あたたかいふとんから出るのが大変なので、冬は夏より三十分おそく、六時半に起きます。ジョギングはしないで、へやの中で十分ぐらいストレッチをします。朝ごはんも冷たい飲み物ではなく、あたたかいみそしるとごはんを食べます。',
        id: 'Namun, musim dingin sama sekali berbeda dengan musim panas. Meskipun sudah jam 6 pagi, di luar masih gelap dan kamar pun sangat dingin. Karena sulit keluar dari futon yang hangat, pada musim dingin saya bangun 30 menit lebih lambat daripada musim panas, yaitu jam 6.30. Saya tidak joging, melainkan melakukan peregangan sekitar 10 menit di dalam kamar. Sarapannya pun bukan minuman dingin, melainkan nasi dan sup miso hangat.',
      },
      {
        jp: 'どちらの朝もそれぞれいいところがありますが、わたしは夏の朝のほうが好きです。早く起きて外で運動すると、一日中元気が出るからです。でも、冬の朝にあたたかいお茶やみそしるを飲む時間もけっこう好きです。今は十一月ですから、そろそろ冬用のあたたかいパジャマを出さなければなりません。季節に合わせて、毎日元気に過ごしたいです。',
        id: 'Kedua pagi itu masing-masing punya kelebihan, tetapi saya lebih menyukai pagi musim panas. Karena jika bangun pagi dan berolahraga di luar, saya merasa bersemangat sepanjang hari. Namun, saya juga cukup menyukai waktu minum teh hangat atau sup miso pada pagi musim dingin. Sekarang bulan November, jadi sebentar lagi saya harus mengeluarkan piyama hangat untuk musim dingin. Saya ingin menjalani setiap hari dengan sehat sesuai musim.',
      },
    ],
    questions: [
      {
        questionJp: '夏の朝、わたしはジョギングをしたあと何をしますか。',
        questionId: 'Pada pagi musim panas, apa yang dilakukan penulis setelah joging?',
        options: [
          'シャワーを浴びて、牛乳とパンを食べます',
          'へやでストレッチをします',
          'みそしるとごはんを食べます',
          'また三十分ぐらい寝ます',
        ],
        optionsId: [
          'Mandi pancuran lalu makan roti dan susu',
          'Melakukan peregangan di kamar',
          'Makan nasi dan sup miso',
          'Tidur lagi sekitar 30 menit',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan 「うちへ帰ってシャワーを浴びてから、冷たい牛乳とパンを食べます」.',
      },
      {
        questionJp: '冬の朝、わたしは何時に起きますか。',
        questionId: 'Jam berapa penulis bangun pada pagi musim dingin?',
        options: ['朝五時です', '朝六時です', '朝六時半です', '朝七時です'],
        optionsId: ['Jam 5.00 pagi', 'Jam 6.00 pagi', 'Jam 6.30 pagi', 'Jam 7.00 pagi'],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis 「冬は夏より三十分おそく、六時半に起きます」 (pada musim dingin bangun jam 6.30).',
      },
      {
        questionJp: 'わたしはどうして夏の朝のほうが好きですか。',
        questionId: 'Mengapa penulis lebih menyukai pagi musim panas?',
        options: [
          'あたたかいみそしるがおいしいから',
          'ふとんの中でゆっくり寝られるから',
          'パジャマを着なくてもいいから',
          '早く起きて外で運動すると、一日中元気が出るから',
        ],
        optionsId: [
          'Karena sup miso hangat terasa enak',
          'Karena bisa tidur santai di dalam futon',
          'Karena tidak perlu memakai piyama',
          'Karena bangun pagi dan olahraga di luar membuat bersemangat seharian',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyatakan 「早く起きて外で運動すると、一日中元気が出るからです」.',
      },
    ],
  },
  {
    title: 'Mencuci Baju Saat Musim Hujan',
    titleJp: '雨の日のせんたく',
    level: 'medium',
    paragraphs: [
      {
        jp: '六月は日本のつゆの季節で、毎日雨がふったりやんだりします。わたしはふだん二日に一回せんたくをしますが、六月はとても大変です。雨がふると、ベランダにせんたくものをほすことができません。へやの中にほすと、なかなかかわかなくて困ります。だから、最近は毎日朝起きるとすぐスマートフォンで天気予報をチェックします。',
        id: 'Bulan Juni adalah musim hujan di Jepang, setiap hari hujan turun lalu berhenti. Biasanya saya mencuci pakaian dua hari sekali, tetapi di bulan Juni hal itu sangat merepotkan. Kalau hujan turun, saya tidak bisa menjemur cucian di balkon. Kalau dijemur di dalam kamar, lama sekali keringnya sehingga merepotkan. Karena itu, akhir-akhir ini begitu bangun pagi setiap hari, saya langsung mengecek prakiraan cuaca di ponsel.',
      },
      {
        jp: 'きのうの朝、天気予報を見たら「今日は一日晴れ、あしたは雨」と書いてありました。それで、会社へ行く前に急いで大きいシーツやタオルを全部洗いました。いつもより三十分早く六時に起きて、せんたくきを二回も回しました。夕方会社から帰ったとき、ぜんぶきれいに乾いていたので、とてもうれしかったです。晴れの日にせんたくできると、気持ちまで明るくなります。',
        id: 'Kemarin pagi saat melihat prakiraan cuaca, tertulis "hari ini cerah seharian, besok hujan". Karena itu, sebelum berangkat ke perusahaan saya buru-buru mencuci semua seprai besar dan handuk. Saya bangun jam 6, tiga puluh menit lebih awal dari biasanya, dan menyalakan mesin cuci sampai dua kali. Saat pulang dari perusahaan sore harinya, semuanya sudah kering dengan bersih, jadi saya sangat senang. Kalau bisa mencuci di hari cerah, perasaan pun ikut cerah.',
      },
      {
        jp: '今日は予報のとおり朝からずっと雨がふっています。きのう全部洗っておいたので、今日はせんたくをしなくてもだいじょうぶです。でも、今週の金曜日まで雨の日が続くそうですから、次はいつ洗えるかわかりません。もしせんたくものがたまったら、木曜日の夜に駅の近くのコインランドリーへ行こうと思います。早くあたたかい夏になってほしいです。',
        id: 'Hari ini sesuai prakiraan, sejak pagi hujan terus turun. Karena kemarin sudah mencuci semuanya, hari ini tidak perlu mencuci tidak apa-apa. Namun, katanya hari hujan akan berlanjut sampai Jumat minggu ini, jadi saya tidak tahu kapan bisa mencuci lagi. Jika cucian menumpuk, saya berencana pergi ke tempat cuci koin dekat stasiun pada Kamis malam. Saya berharap musim panas yang hangat segera tiba.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは最近、朝起きるとすぐ何をしますか。',
        questionId: 'Akhir-akhir ini, apa yang langsung dilakukan penulis saat bangun pagi?',
        options: [
          'ベランダのそうじをします',
          'コインランドリーへ行きます',
          'スマートフォンで天気予報をチェックします',
          'シーツとタオルを洗います',
        ],
        optionsId: [
          'Membersihkan balkon',
          'Pergi ke tempat cuci koin',
          'Mengecek prakiraan cuaca di ponsel',
          'Mencuci seprai dan handuk',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「最近は毎日朝起きるとすぐスマートフォンで天気予報をチェックします」.',
      },
      {
        questionJp: 'きのうの朝、わたしは何時に起きましたか。',
        questionId: 'Kemarin pagi, jam berapa penulis bangun tidur?',
        options: ['六時です', '六時半です', '七時です', '五時半です'],
        optionsId: ['Jam 6.00', 'Jam 6.30', 'Jam 7.00', 'Jam 5.30'],
        answerIdx: 0,
        exp: 'Paragraf kedua menyatakan 「いつもより三十分早く六時に起きて」 (bangun jam 6, 30 menit lebih awal dari biasanya).',
      },
      {
        questionJp: 'もしせんたくものがたまったら、わたしはどうするつもりですか。',
        questionId: 'Jika cucian menumpuk, apa yang rencananya akan dilakukan penulis?',
        options: [
          '金曜日の朝にベランダへほします',
          '木曜日の夜にコインランドリーへ行きます',
          '友達のアパートで洗います',
          '新しい服を買います',
        ],
        optionsId: [
          'Menjemurnya di balkon pada Jumat pagi',
          'Pergi ke tempat cuci koin pada Kamis malam',
          'Mencucinya di apartemen teman',
          'Membeli pakaian baru',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga tertulis 「もしせんたくものがたまったら、木曜日の夜に駅の近くのコインランドリーへ行こうと思います」.',
      },
    ],
  },
  {
    title: 'Rencana Piknik Hari Libur Nasional',
    titleJp: 'しゅくじつのピクニック',
    level: 'medium',
    paragraphs: [
      {
        jp: '来週の月曜日は日本のしゅくじつで、学校も会社も休みです。土曜日から月曜日まで三連休なので、日本語学校のクラスメート五人でピクニックをすることにしました。きのうの昼休みにみんなで集まって、場所や時間を話し合いました。最初は海へ行こうと言いましたが、海はすこし遠いので、大きい公園へ行くことにしました。その公園は駅からバスで十五分ぐらいで行けます。',
        id: 'Hari Senin minggu depan adalah hari libur nasional di Jepang, sehingga sekolah dan perusahaan libur. Karena libur tiga hari berturut-turut dari Sabtu sampai Senin, kami berlima teman sekelas di sekolah bahasa Jepang memutuskan berpiknik. Saat istirahat siang kemarin kami berkumpul dan mendiskusikan tempat serta waktunya. Awalnya kami bilang ingin ke laut, tetapi karena laut agak jauh, kami memutuskan pergi ke taman besar. Taman itu bisa ditempuh sekitar 15 menit naik bus dari stasiun.',
      },
      {
        jp: 'ピクニックは月曜日の朝十時に駅の南口で待ち合わせをします。食べ物と飲み物はみんなで分けて持って行くことにしました。わたしはおにぎりとたまごやきを作って持って行きます。アンさんはくだものを、パクさんはサンドイッチを用意してくれます。飲み物とお皿、紙コップは、当日公園の近くのスーパーで一緒に買う予定です。公園ではごはんを食べたあと、バドミントンをしたり歌をうたったりするつもりです。',
        id: 'Untuk piknik, kami janjian bertemu di pintu selatan stasiun pada Senin jam 10 pagi. Makanan dan minuman kami bagi agar semua membawa bagian masing-masing. Saya akan membuat dan membawa onigiri serta telur gulung. An akan menyiapkan buah-buahan, sedangkan Park menyiapkan roti lapis. Minuman, piring, dan gelas kertas rencananya kami beli bersama hari itu di supermarket dekat taman. Di taman setelah makan, kami bermaksud bermain bulu tangkis dan bernyanyi.',
      },
      {
        jp: 'もし月曜日に雨がふったら、ピクニックは中止にして、みんなでボーリングへ行く約束です。日曜日のお昼に天気予報を見て、グループのメッセージで連絡し合います。日本の学校に来てから、クラスのみんなで遠くへ遊びに行くのは初めてです。日曜日の夜に材料を買いに行って、月曜日の朝早くおにぎりを作るつもりです。いい天気になってほしいです。',
        id: 'Jika hari Senin turun hujan, kami berjanji membatalkan piknik dan pergi bermain boling bersama. Pada Minggu siang kami akan melihat prakiraan cuaca dan saling menghubungi lewat pesan grup. Sejak datang ke sekolah di Jepang, ini pertama kalinya saya pergi bermain agak jauh bersama teman sekelas. Minggu malam saya bermaksud pergi membeli bahan, lalu Senin pagi-pagi membuat onigiri. Semoga cuacanya cerah.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして海ではなくて公園へ行くことにしましたか。',
        questionId: 'Mengapa mereka memutuskan pergi ke taman, bukan ke laut?',
        options: [
          '海はさむいから',
          '海はすこし遠いから',
          '公園のほうが食べ物が安いから',
          'バドミントンは海でできないから',
        ],
        optionsId: [
          'Karena laut dingin',
          'Karena laut agak jauh',
          'Karena makanan di taman lebih murah',
          'Karena tidak bisa bermain bulu tangkis di laut',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menjelaskan 「最初は海へ行こうと言いましたが、海はすこし遠いので、大きい公園へ行くことにしました」.',
      },
      {
        questionJp: '飲み物と紙コップはどうしますか。',
        questionId: 'Bagaimana dengan minuman dan gelas kertasnya?',
        options: [
          'わたしが家から持って行きます',
          'アンさんが用意します',
          'パクさんが日曜日に買います',
          '当日公園の近くのスーパーで一緒に買います',
        ],
        optionsId: [
          'Penulis membawanya dari rumah',
          'An yang menyiapkannya',
          'Park membelinya hari Minggu',
          'Dibeli bersama hari itu di supermarket dekat taman',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua tertulis 「飲み物とお皿、紙コップは、当日公園の近くのスーパーで一緒に買う予定です」.',
      },
      {
        questionJp: 'もし来週の月曜日に雨がふったら、みんなは何をしますか。',
        questionId: 'Jika hari Senin minggu depan turun hujan, apa yang akan mereka lakukan?',
        options: [
          'みんなでボーリングへ行きます',
          '公園の屋根の下でごはんを食べます',
          '学校でべんきょうします',
          '次の週の日曜日にピクニックをします',
        ],
        optionsId: [
          'Pergi bermain boling bersama',
          'Makan di bawah atap taman',
          'Belajar di sekolah',
          'Berpiknik pada hari Minggu pekan berikutnya',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan 「もし月曜日に雨がふったら、ピクニックは中止にして、みんなでボーリングへ行く約束です」.',
      },
    ],
  },
  {
    title: 'Catatan Jadwal dari Kemarin hingga Besok',
    titleJp: 'きのうからあしたまでのよてい',
    level: 'medium',
    paragraphs: [
      {
        jp: 'わたしは毎週金曜日の夜に、てちょうを見て今週と来週の予定を整理します。きのうの木曜日は、仕事があまりいそがしくありませんでした。夕方五時に会社を出て、途中で本屋へ寄って新しい小説を買いました。うちへ帰ってからは、ゆっくりごはんを作って、十時ごろまでその小説を読みました。とてもおだやかでいい一日でした。',
        id: 'Setiap Jumat malam, saya melihat buku catatan untuk merapikan jadwal minggu ini dan minggu depan. Kemarin hari Kamis, pekerjaan tidak terlalu sibuk. Jam 5 sore saya keluar dari perusahaan, mampir ke toko buku di jalan, dan membeli novel baru. Setelah pulang ke rumah, saya memasak dengan santai lalu membaca novel itu sampai sekitar jam 10. Hari yang sangat tenang dan menyenangkan.',
      },
      {
        jp: 'でも、今日の金曜日はきのうと違って、朝からとてもいそがしかったです。午前中に大事な会議が二つあって、昼ごはんを食べる時間も三十分しかありませんでした。午後も来週の資料をたくさん作ったので、仕事が終わったのは夜七時半でした。今はもううちへ帰って、あたたかいおふろに入ったところです。つかれましたが、今週の仕事が全部終わってほっとしています。',
        id: 'Akan tetapi, hari ini hari Jumat berbeda dengan kemarin, sejak pagi sangat sibuk. Pada pagi hari ada dua rapat penting, dan waktu makan siang pun hanya 30 menit. Siang harinya saya juga membuat banyak bahan untuk minggu depan, jadi pekerjaan baru selesai jam 7.30 malam. Sekarang saya sudah pulang ke rumah dan baru saja selesai berendam air hangat. Meskipun lelah, saya lega semua pekerjaan minggu ini sudah selesai.',
      },
      {
        jp: 'あしたの土曜日は一日休みなので、朝は目覚ましをかけないでゆっくり寝るつもりです。午後は歯医者の予約が二時にありますが、そのあとはぜんぜん予定がありません。歯医者の帰りにデパートで来月の友達のけっこんしきに着る服を見ようと思っています。日曜日は家でそうじをして、木曜日に買った小説を最後まで読みたいです。いい週末になりそうです。',
        id: 'Besok hari Sabtu adalah hari libur seharian, jadi saya berniat tidur santai di pagi hari tanpa menyetel alarm. Siang hari ada janji dokter gigi jam 2, tetapi setelah itu sama sekali tidak ada jadwal. Sepulangnya dari dokter gigi, saya berencana melihat pakaian di toserba untuk dipakai di pernikahan teman bulan depan. Hari Minggu saya ingin bersih-bersih di rumah dan membaca novel yang dibeli hari Kamis sampai selesai. Tampaknya akan menjadi akhir pekan yang menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'きのうの木曜日、わたしは会社を出たあとどこへ寄りましたか。',
        questionId: 'Kemarin hari Kamis, penulis mampir ke mana setelah keluar dari perusahaan?',
        options: ['デパートです', '歯医者です', 'スーパーです', '本屋です'],
        optionsId: ['Toserba', 'Dokter gigi', 'Supermarket', 'Toko buku'],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebutkan 「夕方五時に会社を出て、途中で本屋へ寄って新しい小説を買いました」 (mampir ke toko buku membeli novel baru).',
      },
      {
        questionJp: '今日の金曜日について、正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang hari ini (Jumat)?',
        options: [
          '仕事がひまで夕方五時に終わりました',
          '午前中に会議が二つあって、とてもいそがしかったです',
          '昼ごはんを食べる時間がぜんぜんありませんでした',
          'あしたの資料はまだ終わっていません',
        ],
        optionsId: [
          'Pekerjaan senggang dan selesai jam 5 sore',
          'Ada dua rapat di pagi hari dan sangat sibuk',
          'Sama sekali tidak ada waktu untuk makan siang',
          'Bahan untuk besok masih belum selesai',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menjelaskan 「午前中に大事な会議が二つあって、昼ごはんを食べる時間も三十分しかありませんでした」 dan semua pekerjaan minggu ini sudah selesai.',
      },
      {
        questionJp: 'あしたの土曜日、午後二時の予定は何ですか。',
        questionId: 'Besok hari Sabtu, apa jadwal penulis pada jam 2 siang?',
        options: [
          '友達のけっこんしきです',
          'うちの大そうじです',
          '歯医者の予約です',
          '会社の会議です',
        ],
        optionsId: [
          'Pernikahan teman',
          'Bersih-bersih besar di rumah',
          'Janji dokter gigi',
          'Rapat perusahaan',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「午後は歯医者の予約が二時にありますが」 (siang hari ada janji dokter gigi jam 2).',
      },
    ],
  },
];
