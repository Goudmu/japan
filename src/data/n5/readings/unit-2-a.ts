import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_2_A: QuizReadingRaw[] = [
  {
    title: 'Buku Harian Hari Minggu yang Santai',
    titleJp: 'のんびりした日曜日の日記',
    level: 'easy',
    paragraphs: [
      {
        jp: '今日は日曜日なので、会社は休みです。いつもは朝六時半に起きますが、今日は八時半に起きました。顔を洗ってから、ゆっくりパンとコーヒーを食べました。外はとてもいい天気で、気持ちがいい朝でした。九時ごろから部屋の掃除と洗濯を始めました。',
        id: 'Karena hari ini hari Minggu, kantor libur. Biasanya saya bangun pukul 6.30 pagi, tetapi hari ini saya bangun pukul 8.30. Setelah mencuci muka, saya makan roti dan minum kopi dengan santai. Cuaca di luar sangat cerah, pagi yang terasa menyenangkan. Sekitar pukul 9 saya mulai membersihkan kamar dan mencuci pakaian.',
      },
      {
        jp: '午後は家の近くの図書館へ歩いて行きました。そこで好きな小説を二冊借りました。家に帰ってから、二時間ぐらい本を読みました。少し眠くなったので、四時から三十分だけ昼寝をしました。起きたあと、とても元気になりました。',
        id: 'Siang harinya saya berjalan kaki ke perpustakaan dekat rumah. Di sana saya meminjam dua buku novel kesukaan saya. Setelah pulang ke rumah, saya membaca buku selama kira-kira dua jam. Karena sedikit mengantuk, saya tidur siang selama 30 menit saja mulai pukul 4. Setelah bangun, badan saya menjadi sangat segar.',
      },
      {
        jp: '晩ご飯は自分でカレーライスを作りました。テレビを見ながら、おいしく食べました。お風呂に入ってから、明日の仕事の準備をしました。月曜日は朝から会議があるので、早く寝なければなりません。今夜は十時半に布団に入りました。',
        id: 'Untuk makan malam saya memasak nasi kari sendiri. Saya memakannya dengan lahap sambil menonton televisi. Setelah mandi berendam, saya menyiapkan keperluan kerja untuk besok. Karena hari Senin ada rapat sejak pagi, saya harus tidur lebih cepat. Malam ini saya masuk ke tempat tidur pukul 10.30.',
      },
    ],
    questions: [
      {
        questionJp: 'この人は今日、何時に起きましたか。',
        questionId: 'Pukul berapa orang ini bangun hari ini?',
        options: ['八時半です。', '六時半です。', '九時です。', '八時です。'],
        optionsId: ['Pukul 8.30.', 'Pukul 6.30.', 'Pukul 9.00.', 'Pukul 8.00.'],
        answerIdx: 0,
        exp: 'Pada paragraf 1 disebutkan biasanya bangun pukul 6.30, tetapi hari ini (Minggu) bangun pukul 8.30 (今日は八時半に起きました).',
      },
      {
        questionJp: '午後に図書館で何をしましたか。',
        questionId: 'Apa yang dilakukan di perpustakaan pada siang hari?',
        options: [
          'コーヒーを飲みました。',
          '三十分だけ昼寝をしました。',
          '小説を二冊借りました。',
          '仕事の準備をしました。',
        ],
        optionsId: [
          'Minum kopi.',
          'Tidur siang selama 30 menit.',
          'Meminjam dua buku novel.',
          'Menyiapkan pekerjaan.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf 2 dijelaskan bahwa di perpustakaan ia meminjam dua buku novel kesukaannya (好きな小説を二冊借りました).',
      },
      {
        questionJp: 'なぜ今夜は早く寝ますか。',
        questionId: 'Mengapa malam ini ia tidur cepat?',
        options: [
          '図書館へ行くからです。',
          '月曜日の朝から会議があるからです。',
          '部屋の掃除をするからです。',
          'カレーライスを作るからです。',
        ],
        optionsId: [
          'Karena akan pergi ke perpustakaan.',
          'Karena hari Senin ada rapat sejak pagi.',
          'Karena akan membersihkan kamar.',
          'Karena akan memasak nasi kari.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf 3 disebutkan alasan harus tidur cepat adalah karena hari Senin ada rapat sejak pagi (月曜日は朝から会議があるので).',
      },
    ],
  },
  {
    title: 'Jadwal Kuliah dari Senin sampai Jumat',
    titleJp: '月曜日から金曜日までの授業',
    level: 'easy',
    paragraphs: [
      {
        jp: '私は東京の大学で経済を勉強しています。月曜日と水曜日と金曜日は、午前九時から授業があります。ですから、その三日間は七時に起きて家を出ます。火曜日と木曜日は十時半から授業が始まります。朝少しゆっくりできるので、とてもうれしいです。',
        id: 'Saya belajar ekonomi di universitas di Tokyo. Pada hari Senin, Rabu, dan Jumat, ada kuliah mulai pukul 9 pagi. Oleh karena itu, pada tiga hari tersebut saya bangun pukul 7 dan berangkat dari rumah. Pada hari Selasa dan Kamis, kuliah dimulai pukul 10.30. Saya sangat senang karena bisa sedikit bersantai di pagi hari.',
      },
      {
        jp: '昼ご飯は毎日十二時十五分に大学の食堂で食べます。食堂の定食は安くておいしいです。よく友達の健太さんと一緒に座って話します。午後は図書館で四時まで宿題や予習をします。静かな場所なので、よく集中できます。',
        id: 'Makan siang saya makan setiap hari pukul 12.15 di kantin universitas. Paket makanan di kantin murah dan enak. Saya sering duduk dan mengobrol bersama teman saya, Kenta. Siang harinya saya mengerjakan PR dan persiapan pelajaran di perpustakaan sampai pukul 4. Karena tempatnya tenang, saya bisa berkonsentrasi dengan baik.',
      },
      {
        jp: '水曜日と金曜日の夕方は、駅の近くの本屋でアルバイトをしています。時間は五時から八時までです。アルバイトがない日は、まっすぐ家に帰ります。夜は十時ごろにお風呂に入って、十一時半に寝ます。毎日忙しいですが、大学生活はとても楽しいです。',
        id: 'Pada sore hari Rabu dan Jumat, saya bekerja paruh waktu di toko buku dekat stasiun. Waktunya dari pukul 5 sampai pukul 8. Pada hari tanpa kerja paruh waktu, saya langsung pulang ke rumah. Malam hari saya mandi sekitar pukul 10 dan tidur pukul 11.30. Setiap hari memang sibuk, tetapi kehidupan kuliah sangat menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: '火曜日の授業は何時から始まりますか。',
        questionId: 'Pukul berapa kuliah hari Selasa dimulai?',
        options: ['七時からです。', '九時からです。', '十二時十五分からです。', '十時半からです。'],
        optionsId: ['Dari pukul 7.00.', 'Dari pukul 9.00.', 'Dari pukul 12.15.', 'Dari pukul 10.30.'],
        answerIdx: 3,
        exp: 'Pada paragraf 1 tertulis bahwa pada hari Selasa dan Kamis kuliah dimulai pukul 10.30 (火曜日と木曜日は十時半から授業が始まります).',
      },
      {
        questionJp: '午後はどこで宿題をしますか。',
        questionId: 'Di mana ia mengerjakan PR pada siang hari?',
        options: ['大学の食堂です。', '図書館です。', '本屋です。', '自分の家です。'],
        optionsId: ['Di kantin universitas.', 'Di perpustakaan.', 'Di toko buku.', 'Di rumah sendiri.'],
        answerIdx: 1,
        exp: 'Pada paragraf 2 disebutkan ia mengerjakan PR dan persiapan pelajaran di perpustakaan sampai pukul 4 (午後は図書館で四時まで宿題や予習をします).',
      },
      {
        questionJp: '何曜日に本屋でアルバイトをしていますか。',
        questionId: 'Pada hari apa saja ia bekerja paruh waktu di toko buku?',
        options: [
          '水曜日と金曜日です。',
          '月曜日と水曜日です。',
          '火曜日と木曜日です。',
          '月曜日と金曜日です。',
        ],
        optionsId: [
          'Hari Rabu dan Jumat.',
          'Hari Senin dan Rabu.',
          'Hari Selasa dan Kamis.',
          'Hari Senin dan Jumat.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf 3 dijelaskan bahwa ia bekerja paruh waktu di toko buku pada sore hari Rabu dan Jumat (水曜日と金曜日の夕方は、駅の近くの本屋でアルバイトをしています).',
      },
    ],
  },
  {
    title: 'Pesan Janji Bertemu Minggu Depan',
    titleJp: '来週の約束のメッセージ',
    level: 'easy',
    paragraphs: [
      {
        jp: 'ゆたさん、こんにちは。美香です。先日はおいしいお菓子をありがとうございました。今日は木曜日ですが、今週は明日まで仕事がとても忙しいです。ですから、来週ぜひ一緒に会いましょう。',
        id: 'Halo Yuta, ini Mika. Terima kasih atas kue enak beberapa hari lalu. Hari ini hari Kamis, tetapi minggu ini sampai besok pekerjaan sangat sibuk. Oleh karena itu, mari kita bertemu minggu depan.',
      },
      {
        jp: '来週の予定を見ましたが、水曜日は夜まで会議があります。でも、土曜日なら一日中ひまです。来週の土曜日は十五日ですね。午後二時に駅の前の喫茶店で会いませんか。おいしいケーキがある店を知っています。',
        id: 'Saya sudah melihat jadwal minggu depan, hari Rabu ada rapat sampai malam. Namun, kalau hari Sabtu saya senggang sepanjang hari. Sabtu minggu depan tanggal 15, bukan? Mau bertemu pukul 2 siang di kedai kopi depan stasiun? Saya tahu kedai yang punya kue enak.',
      },
      {
        jp: 'その日に来月の旅行の計画を話し合いたいです。ホテルや電車の時間も一緒に決めましょう。もし土曜日の午後がだめなら、日曜日の午前中でも大丈夫です。返事を待っています。今週もあと少し、頑張りましょう。',
        id: 'Pada hari itu saya ingin membicarakan rencana perjalanan bulan depan. Mari kita tentukan juga jadwal hotel dan kereta bersama-sama. Kalau Sabtu siang tidak bisa, Minggu pagi juga tidak masalah. Saya tunggu balasannya. Minggu ini tinggal sedikit lagi, mari semangat.',
      },
    ],
    questions: [
      {
        questionJp: '美香さんは来週のいつ会いたいと言っていますか。',
        questionId: 'Kapan Mika ingin bertemu minggu depan?',
        options: [
          '水曜日の夜です。',
          '金曜日の午後です。',
          '土曜日の午後二時です。',
          '日曜日の夕方です。',
        ],
        optionsId: [
          'Rabu malam.',
          'Jumat siang.',
          'Sabtu pukul 2 siang.',
          'Minggu sore.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf 2 Mika mengajak bertemu hari Sabtu tanggal 15 pukul 2 siang di kedai kopi depan stasiun (午後二時に駅の前の喫茶店で会いませんか).',
      },
      {
        questionJp: '来週の水曜日、美香さんはどうですか。',
        questionId: 'Bagaimana keadaan Mika pada hari Rabu minggu depan?',
        options: [
          '夜まで会議があります。',
          '一日中ひまです。',
          '旅行に行きます。',
          '病院へ行きます。',
        ],
        optionsId: [
          'Ada rapat sampai malam.',
          'Senggang sepanjang hari.',
          'Pergi berwisata.',
          'Pergi ke rumah sakit.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf 2 tertulis hari Rabu minggu depan ada rapat sampai malam (水曜日は夜まで会議があります).',
      },
      {
        questionJp: '二人は会ってから何をする予定ですか。',
        questionId: 'Apa yang mereka rencanakan saat bertemu nanti?',
        options: [
          '新しい仕事を探します。',
          'お菓子を作ります。',
          '今週の会議の準備をします。',
          '来月の旅行の計画を話します。',
        ],
        optionsId: [
          'Mencari pekerjaan baru.',
          'Membuat kue.',
          'Menyiapkan rapat minggu ini.',
          'Membicarakan rencana perjalanan bulan depan.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf 3 Mika menulis bahwa ia ingin membicarakan rencana perjalanan bulan depan serta menentukan hotel dan kereta (来月の旅行の計画を話し合いたいです).',
      },
    ],
  },
  {
    title: 'Pesta Ulang Tahun Adik Perempuan',
    titleJp: '妹の誕生日パーティー',
    level: 'easy',
    paragraphs: [
      {
        jp: '今日は五月十二日です。妹の花の十歳の誕生日です。朝起きたとき、家族みんなで「お誕生日おめでとう」と言いました。花はとてもうれしそうに笑いました。今日は土曜日なので、学校も仕事も休みです。',
        id: 'Hari ini tanggal 12 Mei. Ini adalah ulang tahun ke-10 adik perempuan saya, Hana. Saat bangun pagi, seluruh keluarga mengucapkan "Selamat ulang tahun". Hana tersenyum dengan sangat gembira. Karena hari ini hari Sabtu, sekolah maupun kantor libur.',
      },
      {
        jp: '昨日、母と私はデパートへ買い物に行きました。そこで花の好きなイチゴのケーキを注文しました。プレゼントにはかわいいピンク色の腕時計を買いました。今朝、私がそのケーキを店まで取りに行きました。部屋もきれいな花で飾りました。',
        id: 'Kemarin, ibu dan saya pergi berbelanja ke department store. Di sana kami memesan kue stroberi kesukaan Hana. Untuk hadiahnya, kami membeli jam tangan berwarna merah muda yang lucu. Tadi pagi saya pergi mengambil kue itu ke toko. Kamar juga sudah kami hias dengan bunga yang indah.',
      },
      {
        jp: '父は夕方六時に帰ってきます。六時半から家族四人で誕生日パーティーを始めます。母が花の好きなハンバーグとサラダを作っています。食事のあとで、みんなでケーキを食べて歌を歌います。明日は日曜日なので、家族で動物園へ行く予定です。',
        id: 'Ayah akan pulang pukul 6 sore. Mulai pukul 6.30 kami berempat sekeluarga akan memulai pesta ulang tahun. Ibu sedang memasak hamburg dan salad kesukaan Hana. Setelah makan, kami semua akan makan kue dan bernyanyi. Karena besok hari Minggu, kami berencana pergi ke kebun binatang bersama keluarga.',
      },
    ],
    questions: [
      {
        questionJp: '花さんの誕生日はいつですか。',
        questionId: 'Kapan ulang tahun Hana?',
        options: ['五月十日です。', '五月十二日です。', '五月十三日です。', '五月二日です。'],
        optionsId: ['Tanggal 10 Mei.', 'Tanggal 12 Mei.', 'Tanggal 13 Mei.', 'Tanggal 2 Mei.'],
        answerIdx: 1,
        exp: 'Pada paragraf 1 disebutkan hari ini tanggal 12 Mei adalah ulang tahun Hana yang ke-10 (今日は五月十二日です。妹の花の十歳の誕生日です).',
      },
      {
        questionJp: '母と私は昨日、プレゼントに何を買いましたか。',
        questionId: 'Apa yang dibeli ibu dan penulis kemarin sebagai hadiah?',
        options: [
          'きれいな花です。',
          '白い帽子です。',
          '新しい本です。',
          'ピンク色の腕時計です。',
        ],
        optionsId: [
          'Bunga yang indah.',
          'Topi putih.',
          'Buku baru.',
          'Jam tangan merah muda.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf 2 tertulis bahwa sebagai hadiah mereka membeli jam tangan berwarna merah muda yang lucu (プレゼントにはかわいいピンク色の腕時計を買いました).',
      },
      {
        questionJp: '明日、家族でどこへ行きますか。',
        questionId: 'Ke mana keluarga akan pergi besok?',
        options: ['デパートです。', 'レストランです。', '動物園です。', '花の学校です。'],
        optionsId: ['Ke department store.', 'Ke restoran.', 'Ke kebun binatang.', 'Ke sekolah Hana.'],
        answerIdx: 2,
        exp: 'Pada paragraf 3 disebutkan karena besok hari Minggu, mereka berencana pergi ke kebun binatang bersama keluarga (明日は日曜日なので、家族で動物園へ行く予定です).',
      },
    ],
  },
  {
    title: 'Mengatur Waktu dengan Alarm Ponsel',
    titleJp: 'スマホのアラームで時間管理',
    level: 'easy',
    paragraphs: [
      {
        jp: '私は前によく遅刻をしていました。朝起きるのが苦手で、いつも時間が足りませんでした。でも、先月からスマホのアラームを上手に使うようになりました。今では一度も遅刻していません。生活のリズムがとてもよくなりました。',
        id: 'Dulu saya sering terlambat. Saya kurang pandai bangun pagi dan selalu kekurangan waktu. Namun, sejak bulan lalu saya mulai menggunakan alarm ponsel dengan baik. Sekarang saya tidak pernah terlambat sekali pun. Ritme hidup saya menjadi jauh lebih baik.',
      },
      {
        jp: '毎晩寝る前に、アラームを二つセットします。一つ目は六時十五分で、二つ目は六時二十五分です。六時十五分に起きて、すぐにカーテンを開けます。朝ご飯を食べるときは、壁の時計を見ながら食べます。そして、毎日必ず七時半に家を出ます。',
        id: 'Setiap malam sebelum tidur, saya menyetel dua alarm. Yang pertama pukul 6.15 dan yang kedua pukul 6.25. Saya bangun pukul 6.15 lalu langsung membuka gorden. Saat sarapan, saya makan sambil melihat jam dinding. Kemudian, setiap hari saya pasti keluar rumah pukul 7.30.',
      },
      {
        jp: 'スマホのカレンダーも毎日見ています。仕事の予定や友達との約束を全部書いています。予定の三十分前に通知が出るようにしています。だから、大切な約束を忘れることがありません。夜は十一時にスマホを置いて、ゆっくり休みます。',
        id: 'Saya juga melihat kalender ponsel setiap hari. Saya menulis semua jadwal kerja dan janji dengan teman. Saya mengaturnya agar notifikasi muncul 30 menit sebelum jadwal. Karena itu, saya tidak pernah melupakan janji penting. Malam hari pukul 11 saya meletakkan ponsel dan beristirahat dengan tenang.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はいつからスマホのアラームを上手に使い始めましたか。',
        questionId: 'Sejak kapan orang ini mulai menggunakan alarm ponsel dengan baik?',
        options: ['先月からです。', '先週からです。', '去年からです。', '昨日からです。'],
        optionsId: ['Sejak bulan lalu.', 'Sejak minggu lalu.', 'Sejak tahun lalu.', 'Sejak kemarin.'],
        answerIdx: 0,
        exp: 'Pada paragraf 1 disebutkan bahwa ia mulai menggunakan alarm ponsel dengan baik sejak bulan lalu (先月からスマホのアラームを上手に使うようになりました).',
      },
      {
        questionJp: '毎朝、何時に家を出ますか。',
        questionId: 'Pukul berapa ia keluar rumah setiap pagi?',
        options: ['六時十五分です。', '七時半です。', '六時二十五分です。', '八時です。'],
        optionsId: ['Pukul 6.15.', 'Pukul 7.30.', 'Pukul 6.25.', 'Pukul 8.00.'],
        answerIdx: 1,
        exp: 'Pada paragraf 2 dijelaskan setiap hari ia pasti berangkat dari rumah pukul 7.30 (毎日必ず七時半に家を出ます).',
      },
      {
        questionJp: 'スマホのカレンダーの通知はいつ出ますか。',
        questionId: 'Kapan notifikasi kalender ponselnya muncul?',
        options: [
          '予定の一時間前です。',
          '予定の十分前です。',
          '夜十一時です。',
          '予定の三十分前です。',
        ],
        optionsId: [
          'Satu jam sebelum jadwal.',
          'Sepuluh menit sebelum jadwal.',
          'Pukul 11 malam.',
          'Tiga puluh menit sebelum jadwal.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf 3 tertulis ia mengatur notifikasi agar muncul 30 menit sebelum jadwal (予定の三十分前に通知が出るようにしています).',
      },
    ],
  },
  {
    title: 'Hari Bersih-Bersih dan Mencuci Setiap Sabtu',
    titleJp: '毎週土曜日の掃除と洗濯',
    level: 'easy',
    paragraphs: [
      {
        jp: '私はアパートで一人暮らしをしています。平日は仕事が忙しいので、あまり掃除ができません。ですから、毎週土曜日の午前中を掃除と洗濯の日に決めています。朝七時半に起きて、まず窓を全部開けます。新しい空気を入れると、とても気持ちがいいです。',
        id: 'Saya tinggal sendirian di apartemen. Pada hari kerja saya sibuk bekerja sehingga tidak bisa banyak bersih-bersih. Oleh karena itu, saya menetapkan setiap Sabtu pagi sebagai hari bersih-bersih dan mencuci. Saya bangun pukul 7.30 pagi, lalu pertama-tama membuka semua jendela. Memasukkan udara segar terasa sangat menyenangkan.',
      },
      {
        jp: '八時に洗濯機を回します。一週間分の服やタオルをきれいに洗います。九時ごろに洗濯が終わるので、ベランダに干します。そのあと、部屋に掃除機をかけます。台所とお風呂もていねいに洗います。',
        id: 'Pukul 8 saya menyalakan mesin cuci. Saya mencuci pakaian dan handuk selama seminggu hingga bersih. Sekitar pukul 9 cucian selesai, jadi saya menjemurnya di balkon. Setelah itu, saya menyedot debu di kamar. Dapur dan kamar mandi juga saya bersihkan dengan teliti.',
      },
      {
        jp: '十一時半には部屋がぴかぴかになります。ゴミを出してから、熱いコーヒーを入れます。きれいな部屋で飲むコーヒーは格別においしいです。午後は好きな音楽を聞いたり、映画を見たりしてゆっくり過ごします。土曜日をきれいに始めると、週末がもっと楽しくなります。',
        id: 'Pada pukul 11.30 kamar sudah bersih berkilau. Setelah membuang sampah, saya menyeduh kopi panas. Kopi yang diminum di kamar bersih terasa luar biasa nikmat. Siang harinya saya bersantai sambil mendengarkan musik kesukaan atau menonton film. Memulai hari Sabtu dengan bersih membuat akhir pekan semakin menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はいつ掃除と洗濯をしますか。',
        questionId: 'Kapan orang ini melakukan bersih-bersih dan mencuci?',
        options: [
          '毎週日曜日の午後です。',
          '平日の夜です。',
          '毎週土曜日の午前中です。',
          '毎日朝八時です。',
        ],
        optionsId: [
          'Setiap Minggu siang.',
          'Malam hari kerja.',
          'Setiap Sabtu pagi.',
          'Setiap hari pukul 8 pagi.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf 1 disebutkan ia menetapkan setiap Sabtu pagi sebagai hari bersih-bersih dan mencuci (毎週土曜日の午前中を掃除と洗濯の日に決めています).',
      },
      {
        questionJp: '九時ごろに何をしますか。',
        questionId: 'Apa yang dilakukan sekitar pukul 9?',
        options: [
          '窓を全部開けます。',
          '熱いコーヒーを入れます。',
          'ゴミを出します。',
          '洗濯物をベランダに干します。',
        ],
        optionsId: [
          'Membuka semua jendela.',
          'Menyeduh kopi panas.',
          'Membuang sampah.',
          'Menjemur cucian di balkon.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf 2 tertulis sekitar pukul 9 cucian selesai sehingga ia menjemurnya di balkon (九時ごろに洗濯が終わるので、ベランダに干します).',
      },
      {
        questionJp: '土曜日の午後はどのように過ごしますか。',
        questionId: 'Bagaimana ia menghabiskan Sabtu siang?',
        options: [
          '音楽を聞いたり映画を見たりしてゆっくり過ごします。',
          '会社の仕事をします。',
          '台所とお風呂を洗います。',
          'アパートの近くで買い物をします。',
        ],
        optionsId: [
          'Bersantai sambil mendengarkan musik dan menonton film.',
          'Mengerjakan pekerjaan kantor.',
          'Membersihkan dapur dan kamar mandi.',
          'Berbelanja di dekat apartemen.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf 3 disebutkan siang harinya ia bersantai mendengarkan musik kesukaan atau menonton film (午後は好きな音楽を聞いたり、映画を見たりしてゆっくり過ごします).',
      },
    ],
  },
  {
    title: 'Minggu yang Sibuk dan Akhir Pekan yang Senggang',
    titleJp: '忙しい平日とひまな週末',
    level: 'easy',
    paragraphs: [
      {
        jp: '私は大阪の会社で働いている田中です。月曜日から金曜日までは毎日とても忙しいです。仕事は朝九時から夕方六時までです。特に火曜日と木曜日は大きな会議があるので、七時ごろまで会社にいます。家に帰ると、いつも八時を過ぎています。',
        id: 'Saya Tanaka yang bekerja di sebuah perusahaan di Osaka. Dari Senin sampai Jumat setiap hari sangat sibuk. Jam kerja saya dari pukul 9 pagi sampai pukul 6 sore. Khusus hari Selasa dan Kamis ada rapat besar, jadi saya berada di kantor sampai sekitar pukul 7. Saat pulang ke rumah, selalu sudah lewat pukul 8.',
      },
      {
        jp: '平日は本当に時間がないので、晩ご飯はよくスーパーのお弁当を買います。ご飯を食べて、お風呂に入ったら、すぐに眠くなります。本を読む時間もほとんどありません。ですから、金曜日になるとほっとします。一週間よく頑張ったと思います。',
        id: 'Karena pada hari kerja benar-benar tidak ada waktu, untuk makan malam saya sering membeli bento di supermarket. Setelah makan dan mandi, saya langsung mengantuk. Waktu untuk membaca buku pun hampir tidak ada. Oleh karena itu, ketika hari Jumat tiba saya merasa lega. Saya merasa sudah bekerja keras selama seminggu.',
      },
      {
        jp: 'でも、土曜日と日曜日はとてもひまです。土曜日の朝はゆっくり寝て、昼ごろに公園を散歩します。日曜日は家で映画を見たり、好きな料理を作ったりします。たまに友達とランチを食べに行くこともあります。週末にしっかり休むので、月曜日からまた元気よく働けます。',
        id: 'Namun, hari Sabtu dan Minggu sangat senggang. Sabtu pagi saya tidur santai dan berjalan-jalan di taman sekitar tengah hari. Hari Minggu saya menonton film di rumah atau memasak makanan kesukaan. Terkadang saya juga pergi makan siang bersama teman. Karena beristirahat dengan baik di akhir pekan, mulai Senin saya bisa bekerja lagi dengan penuh semangat.',
      },
    ],
    questions: [
      {
        questionJp: '田中さんは何曜日に七時ごろまで会社にいますか。',
        questionId: 'Pada hari apa saja Tanaka berada di kantor sampai sekitar pukul 7?',
        options: [
          '月曜日と水曜日です。',
          '火曜日と木曜日です。',
          '水曜日と金曜日です。',
          '土曜日と日曜日です。',
        ],
        optionsId: [
          'Hari Senin dan Rabu.',
          'Hari Selasa dan Kamis.',
          'Hari Rabu dan Jumat.',
          'Hari Sabtu dan Minggu.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf 1 tertulis khusus hari Selasa dan Kamis ada rapat besar sehingga ia di kantor sampai sekitar pukul 7 (特に火曜日と木曜日は大きな会議があるので、七時ごろまで会社にいます).',
      },
      {
        questionJp: '平日の晩ご飯はどうしていますか。',
        questionId: 'Bagaimana ia makan malam pada hari kerja?',
        options: [
          'よくスーパーのお弁当を買います。',
          '毎日自分で料理を作ります。',
          '友達とレストランで食べます。',
          '会社の食堂で食べます。',
        ],
        optionsId: [
          'Sering membeli bento di supermarket.',
          'Setiap hari memasak sendiri.',
          'Makan di restoran bersama teman.',
          'Makan di kantin perusahaan.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf 2 dijelaskan karena tidak ada waktu pada hari kerja, ia sering membeli bento di supermarket (晩ご飯はよくスーパーのお弁当を買います).',
      },
      {
        questionJp: '田中さんの週末について、正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang akhir pekan Tanaka?',
        options: [
          '土曜日も会社へ行きます。',
          '日曜日は一日中忙しいです。',
          '散歩をしたり映画を見たりしてゆっくり休みます。',
          '週末はいつも朝六時に起きます。',
        ],
        optionsId: [
          'Hari Sabtu juga pergi ke kantor.',
          'Hari Minggu sibuk sepanjang hari.',
          'Beristirahat santai dengan berjalan-jalan dan menonton film.',
          'Saat akhir pekan selalu bangun pukul 6 pagi.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf 3 dijelaskan bahwa Sabtu dan Minggu ia senggang, berjalan-jalan di taman, menonton film, dan memasak untuk beristirahat.',
      },
    ],
  },
  {
    title: 'Rutinitas Malam Sebelum Tidur',
    titleJp: '寝る前の夜の習慣',
    level: 'easy',
    paragraphs: [
      {
        jp: '私は毎日夕方七時ごろに仕事から帰ってきます。手を洗ってから、すぐに晩ご飯を作り始めます。簡単な野菜炒めとみそ汁を作ることが多いです。七時半に晩ご飯を食べて、八時に皿を洗います。食後は少し温かいお茶を飲んで休みます。',
        id: 'Setiap hari saya pulang kerja sekitar pukul 7 sore. Setelah mencuci tangan, saya langsung mulai memasak makan malam. Saya sering membuat tumis sayur sederhana dan sup miso. Pukul 7.30 saya makan malam, lalu pukul 8 mencuci piring. Setelah makan saya minum teh hangat sebentar untuk beristirahat.',
      },
      {
        jp: '八時半にお風呂に入ります。ゆっくりお湯につかると、一日の疲れが取れます。お風呂から出たあと、九時から四十五分間、日本語の勉強をします。新しい漢字を覚えたり、短い文章を読んだりしています。毎日少しずつ勉強することが大切だと思います。',
        id: 'Pukul 8.30 saya mandi berendam. Berendam perlahan di air hangat menghilangkan lelah seharian. Setelah keluar dari kamar mandi, saya belajar bahasa Jepang selama 45 menit mulai pukul 9. Saya menghafal kanji baru dan membaca bacaan pendek. Menurut saya, belajar sedikit demi sedikit setiap hari itu penting.',
      },
      {
        jp: '十時十五分になったら、スマホの電源を切ります。寝る前にスマホを見ると、よく眠れないからです。それから十五分ぐらい静かに本を読みます。十時半に電気を消して寝ます。この習慣のおかげで、毎朝すっきり起きることができます。',
        id: 'Begitu pukul 10.15, saya mematikan daya ponsel. Soalnya, kalau melihat ponsel sebelum tidur, saya tidak bisa tidur nyenyak. Lalu saya membaca buku dengan tenang selama kira-kira 15 menit. Pukul 10.30 saya mematikan lampu dan tidur. Berkat kebiasaan ini, setiap pagi saya bisa bangun dengan segar.',
      },
    ],
    questions: [
      {
        questionJp: 'この人は何時に晩ご飯を食べますか。',
        questionId: 'Pukul berapa orang ini makan malam?',
        options: ['七時です。', '八時です。', '八時半です。', '七時半です。'],
        optionsId: ['Pukul 7.00.', 'Pukul 8.00.', 'Pukul 8.30.', 'Pukul 7.30.'],
        answerIdx: 3,
        exp: 'Pada paragraf 1 disebutkan ia makan malam pukul 7.30 (七時半に晩ご飯を食べて).',
      },
      {
        questionJp: '日本語の勉強はどのぐらいしますか。',
        questionId: 'Berapa lama ia belajar bahasa Jepang?',
        options: ['十五分間です。', '三十分間です。', '四十五分間です。', '一時間です。'],
        optionsId: ['15 menit.', '30 menit.', '45 menit.', '1 jam.'],
        answerIdx: 2,
        exp: 'Pada paragraf 2 tertulis mulai pukul 9 ia belajar bahasa Jepang selama 45 menit (九時から四十五分間、日本語の勉強をします).',
      },
      {
        questionJp: 'なぜ十時十五分にスマホの電源を切りますか。',
        questionId: 'Mengapa ia mematikan ponsel pada pukul 10.15?',
        options: [
          'スマホがこわれているからです。',
          '寝る前に見るとよく眠れないからです。',
          'お風呂に入るからです。',
          '明日仕事が休みだからです。',
        ],
        optionsId: [
          'Karena ponselnya rusak.',
          'Karena jika melihatnya sebelum tidur tidak bisa tidur nyenyak.',
          'Karena akan mandi.',
          'Karena besok libur kerja.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf 3 dijelaskan alasannya adalah karena melihat ponsel sebelum tidur membuatnya tidak bisa tidur nyenyak (寝る前にスマホを見ると、よく眠れないからです).',
      },
    ],
  },
  {
    title: 'Rencana Liburan Bulan Depan',
    titleJp: '来月の旅行の予定',
    level: 'easy',
    paragraphs: [
      {
        jp: '今日は七月二十日です。もうすぐ暑い八月が来ます。来月の八月十日から十三日まで、会社は夏休みです。四日間の長い休みなので、とても楽しみにしています。友達の健さんと由美さんと一緒に京都へ旅行に行く予定です。',
        id: 'Hari ini tanggal 20 Juli. Sebentar lagi bulan Agustus yang panas akan tiba. Bulan depan, dari tanggal 10 sampai 13 Agustus, kantor libur musim panas. Karena libur panjang selama empat hari, saya sangat menantikannya. Saya berencana pergi berwisata ke Kyoto bersama teman saya, Ken dan Yumi.',
      },
      {
        jp: '東京から京都までは新幹線で行きます。先週、三人で集まってホテルを予約しました。駅の近くの便利できれいなホテルです。明日の夕方、みんなで駅へ行って新幹線の切符を買います。旅行の準備をしている時間も楽しいですね。',
        id: 'Dari Tokyo ke Kyoto kami akan naik Shinkansen. Minggu lalu kami bertiga berkumpul dan memesan hotel. Hotelnya bersih dan praktis dekat stasiun. Besok sore kami semua akan pergi ke stasiun untuk membeli tiket Shinkansen. Waktu saat menyiapkan perjalanan juga menyenangkan, ya.',
      },
      {
        jp: '京都では古いお寺や神社をたくさん見たいです。抹茶のアイスクリームもぜひ食べたいと思っています。二日目には電車で奈良へも行くつもりです。カメラを持って行って、きれいな写真をたくさん撮ります。来月の十日が早く来てほしいです。',
        id: 'Di Kyoto saya ingin melihat banyak kuil Buddha dan kuil Shinto yang tua. Saya juga sangat ingin makan es krim matcha. Pada hari kedua kami berniat pergi ke Nara juga naik kereta. Saya akan membawa kamera dan mengambil banyak foto yang indah. Saya berharap tanggal 10 bulan depan segera datang.',
      },
    ],
    questions: [
      {
        questionJp: '夏休みは何日間ですか。',
        questionId: 'Berapa hari libur musim panasnya?',
        options: ['四日間です。', '三日間です。', '五日間です。', '二日間です。'],
        optionsId: ['4 hari.', '3 hari.', '5 hari.', '2 hari.'],
        answerIdx: 0,
        exp: 'Pada paragraf 1 disebutkan libur musim panas dari tanggal 10 sampai 13 Agustus selama 4 hari (四日間の長い休みなので).',
      },
      {
        questionJp: '新幹線の切符はいつ買いますか。',
        questionId: 'Kapan mereka akan membeli tiket Shinkansen?',
        options: ['先週です。', '今日です。', '八月十日です。', '明日の夕方です。'],
        optionsId: ['Minggu lalu.', 'Hari ini.', 'Tanggal 10 Agustus.', 'Besok sore.'],
        answerIdx: 3,
        exp: 'Pada paragraf 2 tertulis bahwa besok sore mereka akan pergi ke stasiun untuk membeli tiket Shinkansen (明日の夕方、みんなで駅へ行って新幹線の切符を買います).',
      },
      {
        questionJp: '旅行の二日目にどこへ行くつもりですか。',
        questionId: 'Ke mana mereka berniat pergi pada hari kedua perjalanan?',
        options: ['大阪です。', '東京です。', '奈良です。', '北海道です。'],
        optionsId: ['Osaka.', 'Tokyo.', 'Nara.', 'Hokkaido.'],
        answerIdx: 2,
        exp: 'Pada paragraf 3 disebutkan pada hari kedua mereka berniat pergi ke Nara naik kereta (二日目には電車で奈良へも行くつもりです).',
      },
    ],
  },
  {
    title: 'Kemarin, Hari Ini, dan Besok di Sekolah Bahasa',
    titleJp: '日本語学校の昨日・今日・明日',
    level: 'easy',
    paragraphs: [
      {
        jp: '私は今、東京の日本語学校に通っています。昨日、火曜日に漢字のテストがありました。一週間前から毎日復習していたので、九十五点を取ることができました。先生に「よく頑張りましたね」とほめられて、とてもうれしかったです。帰りに自分へのごほうびでケーキを買いました。',
        id: 'Sekarang saya bersekolah di sekolah bahasa Jepang di Tokyo. Kemarin, hari Selasa, ada tes kanji. Karena saya mengulang pelajaran setiap hari sejak seminggu sebelumnya, saya berhasil mendapat nilai 95. Saya sangat senang karena dipuji guru "Kamu sudah berusaha dengan baik ya". Saat pulang saya membeli kue sebagai hadiah untuk diri sendiri.',
      },
      {
        jp: '今日、水曜日は午前中に会話の練習をしました。クラスメートと自分の国の料理について話しました。みんなの国の料理はとてもおいしそうでした。授業は午後一時半に終わりました。そのあと、友達と学校の近くのカフェで一時間ぐらいおしゃべりをしました。',
        id: 'Hari ini, hari Rabu, pada pagi hari kami berlatih percakapan. Saya mengobrol dengan teman sekelas tentang masakan negara masing-masing. Masakan negara semua orang terdengar sangat lezat. Pelajaran selesai pukul 1.30 siang. Setelah itu, saya mengobrol bersama teman sekitar satu jam di kafe dekat sekolah.',
      },
      {
        jp: '明日、木曜日は学校の創立記念日なので休みです。朝はいつもより一時間遅く起きるつもりです。午前中は部屋の掃除をして、たまった洗濯物を洗います。午後は国の家族に長い手紙を書きます。金曜日からまた新しい課の勉強が始まります。',
        id: 'Besok, hari Kamis, adalah hari jadi sekolah sehingga libur. Pagi hari saya berniat bangun satu jam lebih lambat dari biasanya. Pagi harinya saya akan membersihkan kamar dan mencuci cucian yang menumpuk. Siang harinya saya akan menulis surat panjang untuk keluarga di negara asal. Mulai hari Jumat pelajaran bab baru akan dimulai lagi.',
      },
    ],
    questions: [
      {
        questionJp: '昨日の漢字のテストはどうでしたか。',
        questionId: 'Bagaimana hasil tes kanji kemarin?',
        options: [
          'とても難しくて五十点でした。',
          'テストは休みでした。',
          '九十五点を取ることができました。',
          'まだ結果が分かりません。',
        ],
        optionsId: [
          'Sangat sulit dan mendapat nilai 50.',
          'Tesnya libur.',
          'Berhasil mendapat nilai 95.',
          'Hasilnya belum diketahui.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf 1 disebutkan ia berhasil mendapat nilai 95 pada tes kanji kemarin (九十五点を取ることができました).',
      },
      {
        questionJp: '今日の授業が終わったあと、何をしましたか。',
        questionId: 'Apa yang ia lakukan setelah pelajaran hari ini selesai?',
        options: [
          'ケーキを買って帰りました。',
          '友達とカフェでおしゃべりをしました。',
          '家族に手紙を書きました。',
          '部屋の掃除をしました。',
        ],
        optionsId: [
          'Membeli kue lalu pulang.',
          'Mengobrol dengan teman di kafe.',
          'Menulis surat untuk keluarga.',
          'Membersihkan kamar.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf 2 tertulis setelah pelajaran selesai ia mengobrol dengan teman sekitar satu jam di kafe dekat sekolah (友達と学校の近くのカフェで一時間ぐらいおしゃべりをしました).',
      },
      {
        questionJp: 'なぜ明日は学校が休みですか。',
        questionId: 'Mengapa besok sekolah libur?',
        options: [
          '学校の創立記念日だからです。',
          '日曜日だからです。',
          '先生が病気だからです。',
          '夏休みだからです。',
        ],
        optionsId: [
          'Karena hari jadi sekolah.',
          'Karena hari Minggu.',
          'Karena guru sedang sakit.',
          'Karena libur musim panas.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf 3 disebutkan besok hari Kamis libur karena hari jadi sekolah (明日、木曜日は学校の創立記念日なので休みです).',
      },
    ],
  },
  {
    title: 'Jam Dinding Baru di Kamar Saya',
    titleJp: '部屋の新しい時計',
    level: 'easy',
    paragraphs: [
      {
        jp: '先週の日曜日、ずっと使っていた目覚まし時計がこわれてしまいました。五年前に父からもらった大切な時計だったので、少しさびしかったです。時計がないと、朝起きるときにとても困ります。そこで、月曜日の仕事帰りにデパートへ見に行きました。いろいろな時計があって、選ぶのが楽しかったです。',
        id: 'Hari Minggu minggu lalu, jam beker yang selama ini saya pakai rusak. Karena itu jam berharga pemberian ayah lima tahun lalu, saya merasa sedikit sedih. Kalau tidak ada jam, saya sangat kesulitan saat bangun pagi. Oleh karena itu, hari Senin sepulang kerja saya pergi melihat-lihat ke department store. Ada berbagai macam jam sehingga menyenangkan untuk memilih.',
      },
      {
        jp: '迷ったすえに、白い壁掛け時計と小さな置き時計を一つずつ買いました。壁掛け時計は数字が大きくて、ベッドからでもよく見えます。音もとても静かなので、夜寝るときに気になりません。置き時計は勉強机の上に置きました。どちらもデザインがシンプルで気に入っています。',
        id: 'Setelah ragu memilih, saya membeli satu jam dinding putih dan satu jam meja kecil. Jam dinding itu angkanya besar sehingga terlihat jelas bahkan dari tempat tidur. Suaranya juga sangat tenang sehingga tidak mengganggu saat tidur malam. Jam meja saya letakkan di atas meja belajar. Keduanya berdesain sederhana dan sangat saya sukai.',
      },
      {
        jp: '新しい時計を買ってから、朝の準備がとても早くなりました。いつも七時四十五分のバスに乗りますが、最近は余裕を持ってバス停に着きます。時間をこまめに確認する習慣がつきました。これからは新しい時計と一緒に、毎日を大切に使いたいです。',
        id: 'Sejak membeli jam baru, persiapan pagi saya menjadi jauh lebih cepat. Saya selalu naik bus pukul 7.45, dan belakangan ini saya tiba di halte dengan waktu yang longgar. Saya jadi terbiasa sering mengecek waktu. Mulai sekarang saya ingin memanfaatkan setiap hari dengan baik bersama jam baru ini.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はいつデパートへ時計を買いに行きましたか。',
        questionId: 'Kapan orang ini pergi ke department store untuk membeli jam?',
        options: [
          '先週の日曜日です。',
          '月曜日の仕事帰りです。',
          '火曜日の朝です。',
          '五年前です。',
        ],
        optionsId: [
          'Hari Minggu minggu lalu.',
          'Hari Senin sepulang kerja.',
          'Hari Selasa pagi.',
          'Lima tahun yang lalu.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf 1 tertulis ia pergi ke department store pada hari Senin sepulang kerja (月曜日の仕事帰りにデパートへ見に行きました).',
      },
      {
        questionJp: '買った壁掛け時計はどんな時計ですか。',
        questionId: 'Seperti apa jam dinding yang dibelinya?',
        options: [
          '黒くて小さい時計です。',
          '音が大きい時計です。',
          '白くて数字が大きい時計です。',
          '父からもらった時計です。',
        ],
        optionsId: [
          'Jam yang hitam dan kecil.',
          'Jam yang suaranya keras.',
          'Jam yang putih dan angkanya besar.',
          'Jam pemberian dari ayah.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf 2 dijelaskan jam dinding putih itu angkanya besar sehingga jelas terlihat dari tempat tidur (白い壁掛け時計...数字が大きくて).',
      },
      {
        questionJp: 'この人はいつも何時のバスに乗りますか。',
        questionId: 'Bus pukul berapa yang selalu dinaiki orang ini?',
        options: ['七時十五分です。', '七時半です。', '八時十五分です。', '七時四十五分です。'],
        optionsId: ['Pukul 7.15.', 'Pukul 7.30.', 'Pukul 8.15.', 'Pukul 7.45.'],
        answerIdx: 3,
        exp: 'Pada paragraf 3 disebutkan ia selalu naik bus pukul 7.45 (いつも七時四十五分のバスに乗りますが).',
      },
    ],
  },
  {
    title: 'Mencuci Pakaian Saat Hari Hujan',
    titleJp: '雨の日の洗濯',
    level: 'easy',
    paragraphs: [
      {
        jp: '昨日はとてもいい天気でしたが、私は朝から晩まで仕事が忙しくて洗濯ができませんでした。今朝起きたら、外は強い雨が降っていました。でも、きれいなシャツがもう一枚もありません。部屋の中に干しても、雨の日はなかなか乾きません。そこで、初めて駅の近くのコインランドリーを使うことにしました。',
        id: 'Kemarin cuacanya sangat cerah, tetapi saya sibuk bekerja dari pagi sampai malam sehingga tidak bisa mencuci. Ketika bangun pagi ini, di luar turun hujan deras. Namun, sudah tidak ada satu pun kemeja bersih yang tersisa. Meskipun dijemur di dalam kamar, saat hari hujan sulit sekali kering. Jadi, untuk pertama kalinya saya memutuskan memakai binatu koin dekat stasiun.',
      },
      {
        jp: '午前十時に大きな袋に服を入れて家を出ました。コインランドリーの中は明るくて、とてもきれいでした。洗濯と乾燥が一緒にできる機械に服を入れました。終わるまで五十分かかります。その間、いすに座って温かいお茶を飲みながら単語を覚えました。',
        id: 'Pukul 10 pagi saya memasukkan pakaian ke tas besar dan keluar rumah. Bagian dalam binatu koin itu terang dan sangat bersih. Saya memasukkan pakaian ke mesin yang bisa mencuci sekaligus mengeringkan. Sampai selesai membutuhkan waktu 50 menit. Selama menunggu, saya duduk di kursi menghafal kosakata sambil minum teh hangat.',
      },
      {
        jp: '十時五十分ごろに洗濯が終わりました。服を出してみると、温かくてふわふわになっていました。雨の日でもこんなに便利なんだとびっくりしました。天気予報によると、明日は朝から晴れるそうです。明日は家でゆっくり布団を干そうと思います。',
        id: 'Sekitar pukul 10.50 cucian selesai. Ketika saya mengeluarkan pakaian, semuanya hangat dan lembut. Saya terkejut ternyata saat hari hujan pun sangat praktis seperti ini. Menurut ramalan cuaca, besok katanya akan cerah sejak pagi. Besok saya berniat menjemur futon dengan santai di rumah.',
      },
    ],
    questions: [
      {
        questionJp: 'なぜ今日コインランドリーを使いましたか。',
        questionId: 'Mengapa hari ini ia menggunakan binatu koin?',
        options: [
          '家の洗濯機がこわれたからです。',
          '昨日洗濯をして、今日もしたいからです。',
          '友達にすすめられたからです。',
          '雨の日できれいなシャツがもうないからです。',
        ],
        optionsId: [
          'Karena mesin cuci di rumah rusak.',
          'Karena kemarin mencuci dan hari ini ingin mencuci lagi.',
          'Karena direkomendasikan teman.',
          'Karena hari hujan dan sudah tidak ada kemeja bersih lagi.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf 1 disebutkan hari ini hujan deras, tidak ada lagi kemeja bersih, dan sulit kering jika dijemur di dalam kamar sehingga ia memakai binatu koin.',
      },
      {
        questionJp: '洗濯を待っている間、何をしましたか。',
        questionId: 'Apa yang dilakukannya selama menunggu cucian?',
        options: [
          '温かいお茶を飲みながら単語を覚えました。',
          '駅の近くで買い物をしました。',
          '家で昼寝をしました。',
          '新聞を読みました。',
        ],
        optionsId: [
          'Menghafal kosakata sambil minum teh hangat.',
          'Berbelanja di dekat stasiun.',
          'Tidur siang di rumah.',
          'Membaca koran.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf 2 tertulis selama menunggu 50 menit ia duduk sambil minum teh hangat dan menghafal kosakata (温かいお茶を飲みながら単語を覚えました).',
      },
      {
        questionJp: '明日は何をするつもりですか。',
        questionId: 'Apa yang berniat dilakukannya besok?',
        options: [
          'またコインランドリーへ行きます。',
          '家で布団を干します。',
          '朝から晩まで仕事をします。',
          '新しいシャツを買います。',
        ],
        optionsId: [
          'Pergi ke binatu koin lagi.',
          'Menjemur futon di rumah.',
          'Bekerja dari pagi sampai malam.',
          'Membeli kemeja baru.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf 3 disebutkan karena besok akan cerah sejak pagi, ia berniat menjemur futon di rumah (明日は家でゆっくり布団を干そうと思います).',
      },
    ],
  },
  {
    title: 'Ulang Tahun Kakek di Bulan November',
    titleJp: '十一月の祖父の誕生日',
    level: 'easy',
    paragraphs: [
      {
        jp: '来週の十一月三日は、私の祖父の誕生日です。祖父は今年で七十五歳になりますが、とても元気です。毎朝六時に起きて、近所を三十分ぐらい散歩しています。十一月三日は日本の祝日なので、家族みんなが休みです。ですから、みんなでお祝いをすることにしました。',
        id: 'Minggu depan tanggal 3 November adalah ulang tahun kakek saya. Tahun ini kakek berusia 75 tahun, tetapi sangat sehat. Setiap pagi ia bangun pukul 6 dan berjalan-jalan di sekitar rumah selama kira-kira 30 menit. Karena tanggal 3 November adalah hari libur nasional Jepang, seluruh keluarga libur. Oleh karena itu, kami memutuskan untuk merayakannya bersama.',
      },
      {
        jp: '大阪に住んでいる兄も、十一月二日の夜に電車で帰ってきます。兄と会うのは去年の冬以来なので、とても楽しみです。私たちは祖父へのプレゼントをもう準備しました。冬は寒いので、暖かくて軽い青いセーターを選びました。きっと祖父に似合うと思います。',
        id: 'Kakak laki-laki saya yang tinggal di Osaka juga akan pulang naik kereta pada malam tanggal 2 November. Karena terakhir bertemu kakak pada musim dingin tahun lalu, saya sangat menantikannya. Kami sudah menyiapkan hadiah untuk kakek. Karena musim dingin itu dingin, kami memilih sweter biru yang hangat dan ringan. Saya yakin sweter itu pasti cocok untuk kakek.',
      },
      {
        jp: '誕生日の日は、昼の十二時に駅の近くの日本料理のレストランを予約しています。祖父の大好きな天ぷらと刺身を食べる予定です。食事のあとで、みんなで写真を撮ってから、プレゼントを渡します。祖父が喜んでくれる顔を見るのが今から楽しみです。',
        id: 'Pada hari ulang tahun, kami sudah memesan restoran masakan Jepang dekat stasiun pukul 12 siang. Kami berencana makan tempura dan sashimi kesukaan kakek. Setelah makan, kami akan berfoto bersama lalu menyerahkan hadiah. Sejak sekarang saya sudah tidak sabar melihat wajah bahagia kakek.',
      },
    ],
    questions: [
      {
        questionJp: 'なぜ家族みんなが十一月三日に集まることができますか。',
        questionId: 'Mengapa seluruh keluarga bisa berkumpul pada tanggal 3 November?',
        options: [
          '日本の祝日でみんな休みだからです。',
          '夏休みだからです。',
          '祖父の家にみんなで住んでいるからです。',
          '日曜日だからです。',
        ],
        optionsId: [
          'Karena hari libur nasional Jepang sehingga semua libur.',
          'Karena libur musim panas.',
          'Karena semuanya tinggal di rumah kakek.',
          'Karena hari Minggu.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf 1 disebutkan tanggal 3 November adalah hari libur nasional Jepang sehingga seluruh keluarga libur (十一月三日は日本の祝日なので、家族みんなが休みです).',
      },
      {
        questionJp: '兄はいつ帰ってきますか。',
        questionId: 'Kapan kakak laki-laki akan pulang?',
        options: [
          '十一月三日の朝です。',
          '十一月二日の夜です。',
          '十一月三日の昼です。',
          '来月の冬です。',
        ],
        optionsId: [
          'Pagi tanggal 3 November.',
          'Malam tanggal 2 November.',
          'Siang tanggal 3 November.',
          'Musim dingin bulan depan.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf 2 tertulis kakak yang tinggal di Osaka akan pulang naik kereta pada malam tanggal 2 November (十一月二日の夜に電車で帰ってきます).',
      },
      {
        questionJp: '祖父へのプレゼントは何ですか。',
        questionId: 'Apa hadiah untuk kakek?',
        options: [
          '散歩の靴です。',
          '家族の写真です。',
          '青いセーターです。',
          '天ぷらと刺身です。',
        ],
        optionsId: [
          'Sepatu jalan-jalan.',
          'Foto keluarga.',
          'Sweter biru.',
          'Tempura dan sashimi.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf 2 dijelaskan mereka memilih sweter biru yang hangat dan ringan untuk hadiah kakek (暖かくて軽い青いセーターを選びました).',
      },
    ],
  },
  {
    title: 'Mengubah Jadwal Kerja Paruh Waktu Bulan Depan',
    titleJp: '来月のアルバイトの予定変更',
    level: 'medium',
    paragraphs: [
      {
        jp: '店長、お疲れ様です。アルバイトの佐藤です。来月のシフトについてお願いがあって、メッセージを送りました。いつもは月曜日と水曜日と金曜日の夕方五時から九時まで働いています。でも、来月の第二週に大学の大切な試験があります。',
        id: 'Manajer, terima kasih atas kerja kerasnya. Saya Sato, pekerja paruh waktu. Saya mengirim pesan karena ada permintaan mengenai jadwal sif bulan depan. Biasanya saya bekerja pada hari Senin, Rabu, dan Jumat dari pukul 5 sore sampai pukul 9 malam. Namun, pada minggu kedua bulan depan ada ujian penting di universitas.',
      },
      {
        jp: '試験は十二日の月曜日から十六日の金曜日まで五日間続きます。特に月曜日と水曜日は難しい科目が多いので、夜まで勉強したいです。ですから、十二日と十四日のアルバイトを休ませていただけませんか。そのかわりに、同じ週の十七日の土曜日の朝九時から一時まで入ることができます。金曜日の試験は午前中で終わるので、十六日の夕方はいつもどおり働けます。',
        id: 'Ujian berlangsung selama lima hari dari hari Senin tanggal 12 sampai Jumat tanggal 16. Khusus hari Senin dan Rabu banyak mata kuliah sulit sehingga saya ingin belajar sampai malam. Oleh karena itu, bolehkah saya izin libur kerja paruh waktu pada tanggal 12 dan 14? Sebagai gantinya, pada minggu yang sama saya bisa masuk hari Sabtu tanggal 17 dari pukul 9 pagi sampai pukul 1 siang. Karena ujian hari Jumat selesai di pagi hari, Jumat sore tanggal 16 saya bisa bekerja seperti biasa.',
      },
      {
        jp: '試験が終わったあとの第三週からは、授業も少なくなって少しひまになります。十九日からはいつもの曜日に戻って、必要なら他の日も手伝えます。急なお願いで本当にすみません。お忙しいところ恐縮ですが、ご返事をお待ちしています。どうぞよろしくお願いいたします。',
        id: 'Mulai minggu ketiga setelah ujian selesai, kuliah juga berkurang dan saya menjadi sedikit senggang. Mulai tanggal 19 saya akan kembali ke hari biasanya, dan jika perlu saya juga bisa membantu di hari lain. Mohon maaf sekali atas permintaan yang mendadak ini. Mohon maaf mengganggu di tengah kesibukan, saya menunggu balasannya. Terima kasih banyak.',
      },
    ],
    questions: [
      {
        questionJp: '佐藤さんはいつも何曜日にアルバイトをしていますか。',
        questionId: 'Pada hari apa saja Sato biasanya bekerja paruh waktu?',
        options: [
          '月曜日と火曜日と木曜日です。',
          '火曜日と木曜日と土曜日です。',
          '月曜日から金曜日まで毎日です。',
          '月曜日と水曜日と金曜日です。',
        ],
        optionsId: [
          'Senin, Selasa, dan Kamis.',
          'Selasa, Kamis, dan Sabtu.',
          'Setiap hari dari Senin sampai Jumat.',
          'Senin, Rabu, dan Jumat.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf 1 disebutkan biasanya Sato bekerja hari Senin, Rabu, dan Jumat pukul 5 sore sampai 9 malam (いつもは月曜日と水曜日と金曜日の夕方五時から九時まで働いています).',
      },
      {
        questionJp: '来月の第二週、佐藤さんはいつ働くことができますか。',
        questionId: 'Pada minggu kedua bulan depan, kapan Sato bisa bekerja?',
        options: [
          '十二日の夕方と十四日の夕方です。',
          '十六日の朝と十七日の夕方です。',
          '十六日の夕方と十七日の午前中です。',
          '第二週は一日も働けません。',
        ],
        optionsId: [
          'Sore tanggal 12 dan sore tanggal 14.',
          'Pagi tanggal 16 dan sore tanggal 17.',
          'Sore tanggal 16 dan pagi tanggal 17.',
          'Tidak bisa bekerja satu hari pun di minggu kedua.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf 2 Sato meminta izin libur tanggal 12 dan 14, tetapi bisa bekerja seperti biasa pada sore tanggal 16 dan menggantinya pada Sabtu tanggal 17 pukul 9.00–13.00.',
      },
      {
        questionJp: '試験が終わったあと、十九日からはどうなりますか。',
        questionId: 'Bagaimana keadaan mulai tanggal 19 setelah ujian selesai?',
        options: [
          'いつもの曜日に戻って、他の日も手伝えるようになります。',
          'アルバイトを全部休むつもりです。',
          '授業が増えてもっと忙しくなります。',
          '土曜日だけ働くことになります。',
        ],
        optionsId: [
          'Kembali ke hari biasanya dan bisa membantu hari lain juga.',
          'Berniat meliburkan semua kerja paruh waktu.',
          'Kuliah bertambah dan menjadi lebih sibuk.',
          'Akan bekerja hanya pada hari Sabtu.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf 3 tertulis mulai tanggal 19 ia kembali ke hari biasanya dan jika perlu bisa membantu di hari lain (十九日からはいつもの曜日に戻って、必要なら他の日も手伝えます).',
      },
    ],
  },
  {
    title: 'Menyeimbangkan Kuliah, Kerja, dan Waktu Istirahat',
    titleJp: '勉強と仕事と休みのバランス',
    level: 'medium',
    paragraphs: [
      {
        jp: '私は大学に通いながら、週に三回アルバイトをしています。先月は予定を詰め込みすぎて、毎日とても忙しかったです。夜の十二時過ぎまで起きていて、睡眠時間は五時間しかありませんでした。その結果、授業中に眠くなったり、風邪をひきそうになったりしました。このままではよくないと思って、今月から時間の使い方を見直しました。',
        id: 'Saya bekerja paruh waktu tiga kali seminggu sambil berkuliah. Bulan lalu saya memasukkan terlalu banyak jadwal sehingga setiap hari sangat sibuk. Saya terjaga sampai lewat pukul 12 malam, dan waktu tidur saya hanya 5 jam. Akibatnya, saya mengantuk saat kuliah dan hampir terserang flu. Karena berpikir tidak baik jika terus begini, mulai bulan ini saya meninjau ulang cara mengatur waktu.',
      },
      {
        jp: 'まず、毎週日曜日の夜に一週間の予定をスマホのアプリに書くことにしました。授業、アルバイト、そして休む時間も全部はっきり決めます。洗濯は水曜日の夜と日曜日の朝の二回に分けてするようにしました。また、アルバイトは夜八時までに終わるシフトに変えてもらいました。これで家に帰ってからゆっくり晩ご飯を食べられるようになりました。',
        id: 'Pertama-tama, saya memutuskan menulis jadwal seminggu di aplikasi ponsel setiap Minggu malam. Saya menentukan dengan jelas waktu kuliah, kerja paruh waktu, dan juga waktu istirahat. Mencuci pakaian saya bagi menjadi dua kali, yaitu Rabu malam dan Minggu pagi. Selain itu, saya meminta sif kerja paruh waktu diubah agar selesai paling lambat pukul 8 malam. Dengan ini saya bisa makan malam dengan santai setelah pulang ke rumah.',
      },
      {
        jp: '今は毎晩十一時半に寝て、翌朝六時半に起きています。七時間しっかり寝られるようになったので、頭がすっきりしています。勉強にもよく集中できて、以前より短い時間で宿題が終わります。忙しいときこそ、時計や予定表を使って休む時間を守ることが大切だと分かりました。来月もこの生活リズムを続けたいと思います。',
        id: 'Sekarang setiap malam saya tidur pukul 11.30 dan bangun pukul 6.30 keesokan paginya. Karena sudah bisa tidur cukup selama 7 jam, pikiran saya terasa segar. Saya juga bisa berkonsentrasi belajar dengan baik sehingga PR selesai dalam waktu lebih singkat daripada sebelumnya. Saya menyadari bahwa justru saat sibuk, penting menjaga waktu istirahat memakai jam dan jadwal. Bulan depan pun saya ingin meneruskan ritme hidup ini.',
      },
    ],
    questions: [
      {
        questionJp: '先月、この人はどんな問題がありましたか。',
        questionId: 'Masalah apa yang dialami orang ini bulan lalu?',
        options: [
          'アルバイトが見つかりませんでした。',
          '睡眠時間が五時間しかなくて、授業中に眠くなりました。',
          'スマホのアプリが使えませんでした。',
          'ひまな時間が多すぎて困りました。',
        ],
        optionsId: [
          'Tidak bisa menemukan kerja paruh waktu.',
          'Waktu tidurnya hanya 5 jam sehingga mengantuk saat kuliah.',
          'Tidak bisa menggunakan aplikasi ponsel.',
          'Kesulitan karena terlalu banyak waktu senggang.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf 1 dijelaskan bulan lalu waktu tidurnya hanya 5 jam sehingga mengantuk saat kuliah dan hampir sakit flu (睡眠時間は五時間しかありませんでした。その結果、授業中に眠くなったり...).',
      },
      {
        questionJp: '今月から新しく始めたこととして、本文に合っていないものはどれですか。',
        questionId: 'Manakah hal baru sejak bulan ini yang TIDAK sesuai dengan isi bacaan?',
        options: [
          '日曜日の夜に一週間の予定をアプリに書くこと。',
          '洗濯を水曜日の夜と日曜日の朝に分けてすること。',
          'アルバイトを夜八時までに終わるようにしたこと。',
          '毎日朝五時に起きて勉強すること。',
        ],
        optionsId: [
          'Menulis jadwal seminggu di aplikasi pada Minggu malam.',
          'Membagi mencuci pakaian pada Rabu malam dan Minggu pagi.',
          'Mengubah kerja paruh waktu agar selesai pukul 8 malam.',
          'Bangun setiap hari pukul 5 pagi untuk belajar.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf 3 disebutkan ia bangun pukul 6.30 pagi (翌朝六時半に起きています), bukan pukul 5 pagi. Tiga pilihan lainnya semuanya sesuai dengan paragraf 2.',
      },
      {
        questionJp: '生活リズムを変えてから、どうなりましたか。',
        questionId: 'Apa yang terjadi setelah ia mengubah ritme hidupnya?',
        options: [
          '宿題をする時間がもっと長くなりました。',
          'アルバイトを週に五回に増やしました。',
          '七時間寝られるようになり、勉強に集中できるようになりました。',
          '晩ご飯を食べる時間がなくなりました。',
        ],
        optionsId: [
          'Waktu mengerjakan PR menjadi lebih lama.',
          'Menambah kerja paruh waktu menjadi lima kali seminggu.',
          'Bisa tidur 7 jam dan bisa berkonsentrasi dalam belajar.',
          'Tidak punya waktu lagi untuk makan malam.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf 3 tertulis sekarang ia bisa tidur cukup 7 jam, pikirannya segar, dan bisa berkonsentrasi belajar dengan baik (七時間しっかり寝られるようになったので...勉強にもよく集中できて).',
      },
    ],
  },
];
