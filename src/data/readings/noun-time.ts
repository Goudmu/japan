import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_TIME: QuizReadingRaw[] = [
  {
    title: 'Rutinitas Pagi hingga Malam Hari',
    titleJp: '朝と夜の毎日',
    paragraphs: [
      {
        jp: '私は毎朝午前六時半に起きます。顔を洗ってから、七時に台所で朝ごはんを食べます。いつもパンとたまごを食べて、あたたかいコーヒーを飲みます。七時四十分ごろ家を出て、駅まで十分ぐらい歩きます。午前八時の電車に乗って、学校へ行きます。',
        id: 'Saya bangun setiap pagi pukul 06.30 AM. Setelah mencuci muka, saya makan sarapan di dapur pada pukul 07.00. Biasanya saya makan roti dan telur serta minum kopi hangat. Sekitar pukul 07.40 saya keluar rumah dan berjalan kaki sekitar sepuluh menit ke stasiun. Saya naik kereta pukul 08.00 AM dan pergi ke sekolah.',
      },
      {
        jp: '学校のじゅぎょうは午前九時から午後三時までです。昼の十二時から一時まで昼休みがあります。私はいつも友達と学校のしょくどうで昼ごはんを食べます。食べ終わってから、図書館で少し日本語の本を読みます。午後のじゅぎょうは少しねむいですが、毎日がんばっています。',
        id: 'Pelajaran sekolah berlangsung dari pukul 09.00 AM sampai pukul 03.00 PM. Dari pukul 12.00 siang sampai pukul 01.00 ada istirahat makan siang. Saya selalu makan siang bersama teman di kantin sekolah. Setelah selesai makan, saya membaca sedikit buku bahasa Jepang di perpustakaan. Pelajaran sore hari sedikit membuat mengantuk, tetapi saya berusaha keras setiap hari.',
      },
      {
        jp: '夕方五時ごろ家に帰ります。少し休んでから、六時半に家族と晩ごはんを食べます。毎晩八時から九時半まで部屋のつくえでしゅくだいをします。そのあとでおふろに入って、音楽を聞きます。夜はいつも十一時にねますから、次の日の朝も元気です。',
        id: 'Sekitar pukul 05.00 sore saya pulang ke rumah. Setelah beristirahat sebentar, saya makan malam bersama keluarga pada pukul 06.30. Setiap malam dari pukul 08.00 sampai pukul 09.30 saya mengerjakan pekerjaan rumah di meja kamar. Setelah itu saya berendam mandi dan mendengarkan musik. Pada malam hari saya selalu tidur pukul 11.00, jadi keesokan paginya saya tetap bersemangat.',
      },
    ],
    questions: [
      {
        questionJp: '「私」は何時の電車に乗って学校へ行きますか。',
        questionId: 'Pukul berapa "saya" naik kereta untuk pergi ke sekolah?',
        options: ['午前七時四十分です。', '午前八時です。', '午前七時です。', '午前九時です。'],
        optionsId: ['Pukul 07.40 AM.', 'Pukul 08.00 AM.', 'Pukul 07.00 AM.', 'Pukul 09.00 AM.'],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「午前八時の電車に乗って、学校へ行きます。」 (Saya naik kereta pukul 08.00 AM untuk pergi ke sekolah). Pukul 07.40 adalah waktu keluar rumah, dan pukul 09.00 adalah waktu mulai pelajaran.',
      },
      {
        questionJp: '「私」は昼休みに昼ごはんを食べたあとで、何をしますか。',
        questionId: 'Apa yang dilakukan "saya" setelah makan siang saat istirahat siang?',
        options: [
          '家で少し休みます。',
          '友達と音楽を聞きます。',
          '図書館で日本語の本を読みます。',
          '部屋のつくえでしゅくだいをします。',
        ],
        optionsId: [
          'Beristirahat sebentar di rumah.',
          'Mendengarkan musik bersama teman.',
          'Membaca buku bahasa Jepang di perpustakaan.',
          'Mengerjakan pekerjaan rumah di meja kamar.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「食べ終わってから、図書館で少し日本語の本を読みます。」 (Setelah selesai makan, saya membaca sedikit buku bahasa Jepang di perpustakaan).',
      },
      {
        questionJp: '「私」は毎晩何時間ぐらいしゅくだいをしますか。',
        questionId: 'Kira-kira berapa jam "saya" mengerjakan PR setiap malam?',
        options: ['一時間半です。', '一時間です。', '二時間です。', '三時間です。'],
        optionsId: ['Satu setengah jam.', 'Satu jam.', 'Dua jam.', 'Tiga jam.'],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「毎晩八時から九時半まで部屋のつくえでしゅくだいをします。」 (Setiap malam dari pukul 08.00 sampai 09.30 mengerjakan PR), yang berarti durasinya 1 jam 30 menit (一時間半).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Jadwal Kegiatan dalam Satu Minggu',
    titleJp: '一週間のスケジュール',
    paragraphs: [
      {
        jp: '私は大学生ですから、一週間のスケジュールがとても忙しいです。月曜日と水曜日と金曜日は、午前中から大学でじゅぎょうがあります。月曜日の午後は英語のクラスがあって、たくさん話します。火曜日と木曜日は午前中にじゅぎょうがありません。ですから、火曜日と木曜日の朝はゆっくり寝ることができます。',
        id: 'Karena saya mahasiswa, jadwal satu minggu saya sangat sibuk. Pada hari Senin, Rabu, dan Jumat, ada kuliah di universitas sejak pagi hari. Pada Senin sore ada kelas bahasa Inggris dan saya banyak berbicara. Pada hari Selasa dan Kamis tidak ada kuliah di pagi hari. Oleh karena itu, pada Selasa dan Kamis pagi saya bisa tidur dengan santai.',
      },
      {
        jp: '火曜日と木曜日の夕方からは、駅の近くの喫茶店でアルバイトをします。午後四時から夜八時まで働きます。店のお客さんはみんな親切ですから、仕事はとても楽しいです。水曜日の夕方は友達と公園でテニスをします。体を動かすと、とても気持ちがいいです。',
        id: 'Mulai sore hari Selasa dan Kamis, saya bekerja paruh waktu di kafe dekat stasiun. Saya bekerja dari pukul 04.00 sore sampai pukul 08.00 malam. Para pelanggan toko semuanya ramah, sehingga pekerjaan sangat menyenangkan. Pada Rabu sore saya bermain tenis bersama teman di taman. Menggerakkan badan terasa sangat menyegarkan.',
      },
      {
        jp: '土曜日と日曜日の週末は大学のじゅぎょうが休みです。土曜日の朝は部屋のそうじとせんたくをします。午後はスーパーへ行って、一週間分の食べ物を買います。日曜日はたいてい家で映画を見たり、料理を作ったりします。ときどき家族に電話をして、一週間のことを話します。',
        id: 'Pada akhir pekan Sabtu dan Minggu, kuliah universitas libur. Pada Sabtu pagi saya membersihkan kamar dan mencuci pakaian. Sore harinya saya pergi ke supermarket untuk membeli makanan untuk satu minggu. Pada hari Minggu biasanya saya menonton film atau memasak di rumah. Kadang-kadang saya menelepon keluarga dan menceritakan hal-hal selama seminggu.',
      },
    ],
    questions: [
      {
        questionJp: '午前中に大学のじゅぎょうがないのは何曜日ですか。',
        questionId: 'Hari apa saja yang tidak ada kuliah universitas di pagi hari?',
        options: [
          '月曜日と水曜日です。',
          '水曜日と金曜日です。',
          '月曜日と金曜日です。',
          '火曜日と木曜日です。',
        ],
        optionsId: [
          'Hari Senin dan Rabu.',
          'Hari Rabu dan Jumat.',
          'Hari Senin dan Jumat.',
          'Hari Selasa dan Kamis.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 disebutkan dengan jelas: 「火曜日と木曜日は午前中にじゅぎょうがありません。」 (Pada hari Selasa dan Kamis tidak ada kuliah di pagi hari).',
      },
      {
        questionJp: '「私」は水曜日の夕方に何をしますか。',
        questionId: 'Apa yang dilakukan "saya" pada Rabu sore?',
        options: [
          '友達と公園でテニスをします。',
          '喫茶店でアルバイトをします。',
          'スーパーへ買い物に行きます。',
          '英語のクラスに出ます。',
        ],
        optionsId: [
          'Bermain tenis bersama teman di taman.',
          'Bekerja paruh waktu di kafe.',
          'Pergi berbelanja ke supermarket.',
          'Mengikuti kelas bahasa Inggris.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「水曜日の夕方は友達と公園でテニスをします。」 (Pada Rabu sore saya bermain tenis bersama teman di taman).',
      },
      {
        questionJp: '「私」は週末について何と言っていますか。',
        questionId: 'Apa yang dikatakan "saya" mengenai akhir pekan?',
        options: [
          '土曜日も日曜日もアルバイトがあります。',
          '土曜日の夜に家族とレストランへ行きます。',
          '土曜日にそうじや買い物をして、日曜日は家でゆっくりします。',
          '日曜日の朝に大学の図書館で勉強します。',
        ],
        optionsId: [
          'Baik Sabtu maupun Minggu ada kerja paruh waktu.',
          'Pada Sabtu malam pergi ke restoran bersama keluarga.',
          'Pada hari Sabtu bersih-bersih dan belanja, dan hari Minggu bersantai di rumah.',
          'Pada Minggu pagi belajar di perpustakaan universitas.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menjelaskan bahwa hari Sabtu digunakan untuk bersih-bersih, mencuci, dan belanja ke supermarket, sedangkan hari Minggu biasanya di rumah menonton film, memasak, dan kadang menelepon keluarga.',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Minggu Lalu, Minggu Ini, dan Minggu Depan',
    titleJp: '先週と今週と来週',
    paragraphs: [
      {
        jp: '先週はとても大変な一週間でした。月曜日から金曜日まで日本語のテストが毎日ありました。私は毎晩おそくまで漢字とぶんぽうを勉強しました。先週の土曜日にテストが終わって、とてもうれしかったです。日曜日はつかれていましたから、一日中家で休みました。',
        id: 'Minggu lalu adalah satu minggu yang sangat berat. Dari hari Senin sampai Jumat ada ujian bahasa Jepang setiap hari. Saya belajar kanji dan tata bahasa sampai larut setiap malam. Pada hari Sabtu minggu lalu ujian berakhir dan saya sangat senang. Hari Minggu karena lelah, saya beristirahat seharian di rumah.',
      },
      {
        jp: '今週は先週より少しひまになりました。おとといは友達と映画館へ行って、日本の映画を見ました。昨日は図書館で新しい本を三さつかりました。今日は午後から先生の部屋へ行って、テストのけっかを聞きます。明日とあさってはクラスで小さいはっぴょうがありますから、今晩少しれんしゅうします。',
        id: 'Minggu ini menjadi sedikit lebih senggang dibandingkan minggu lalu. Kemarin lusa saya pergi ke bioskop bersama teman dan menonton film Jepang. Kemarin saya meminjam tiga buku baru di perpustakaan. Hari ini mulai sore saya pergi ke ruangan guru untuk menanyakan hasil ujian. Besok dan lusa ada presentasi kecil di kelas, jadi malam ini saya akan berlatih sebentar.',
      },
      {
        jp: '来週から学校の春休みが始まります。来週の火曜日に、クラスの友達と京都へ旅行に行きます。三日間のりょこうで、古いお寺やきれいな庭を見たいです。おいしい抹茶のおかしもたくさん食べるつもりです。来週の旅行がとても楽しみですから、今週もがんばります。',
        id: 'Mulai minggu depan liburan musim semi sekolah akan dimulai. Pada hari Selasa minggu depan, saya akan pergi berwisata ke Kyoto bersama teman-teman sekelas. Dalam perjalanan selama tiga hari itu, saya ingin melihat kuil tua dan taman yang indah. Saya juga berencana makan banyak kue teh hijau (matcha) yang enak. Karena perjalanan minggu depan sangat saya nantikan, minggu ini pun saya akan bersemangat.',
      },
    ],
    questions: [
      {
        questionJp: '先週の日曜日に、「私」は何をしましたか。',
        questionId: 'Pada hari Minggu minggu lalu, apa yang dilakukan "saya"?',
        options: [
          '一日中家で休みました。',
          '友達と映画館へ行きました。',
          '図書館で本を三さつかりました。',
          '夜おそくまでテストの勉強をしました。',
        ],
        optionsId: [
          'Beristirahat seharian di rumah.',
          'Pergi ke bioskop bersama teman.',
          'Meminjam tiga buku di perpustakaan.',
          'Belajar ujian sampai larut malam.',
        ],
        answerIdx: 0,
        exp: 'Di akhir paragraf 1 tertulis 「日曜日はつかれていましたから、一日中家で休みました。」 (Hari Minggu karena lelah, saya beristirahat seharian di rumah).',
      },
      {
        questionJp: '「私」は今日、何をしますか。',
        questionId: 'Apa yang dilakukan "saya" hari ini?',
        options: [
          'クラスの友達と京都へ行きます。',
          'クラスで小さいはっぴょうをします。',
          '映画館で日本の映画を見ます。',
          '先生の部屋へ行ってテストのけっかを聞き、晩にはっぴょうのれんしゅうをします。',
        ],
        optionsId: [
          'Pergi ke Kyoto bersama teman sekelas.',
          'Melakukan presentasi kecil di kelas.',
          'Menonton film Jepang di bioskop.',
          'Pergi ke ruangan guru mendengar hasil ujian, lalu malamnya berlatih presentasi.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「今日は午後から先生の部屋へ行って、テストのけっかを聞きます。」 dan 「今晩少しれんしゅうします。」 (Hari ini sore ke ruangan guru menanyakan hasil ujian dan malam ini berlatih sedikit).',
      },
      {
        questionJp: '京都への旅行はいつ始まりますか。',
        questionId: 'Kapan perjalanan ke Kyoto dimulai?',
        options: [
          '今週の火曜日です。',
          '来週の火曜日です。',
          'あさってです。',
          '来月の火曜日です。',
        ],
        optionsId: [
          'Hari Selasa minggu ini.',
          'Hari Selasa minggu depan.',
          'Lusa.',
          'Hari Selasa bulan depan.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis jelas 「来週の火曜日に、クラスの友達と京都へ旅行に行きます。」 (Pada hari Selasa minggu depan, pergi berwisata ke Kyoto bersama teman sekelas).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Empat Musim di Jepang',
    titleJp: '日本の四つの季節',
    paragraphs: [
      {
        jp: '日本には春・夏・秋・冬の四つの季節があります。春は三月から五月ごろまでで、だんだん暖かくなります。公園や川の近くにピンク色のさくらの花がたくさんさきます。春の週末には、家族や友達とさくらを見ながらお弁当を食べます。天気がいい日は散歩するだけでもとても楽しいです。',
        id: 'Di Jepang ada empat musim: semi, panas, gugur, dan dingin. Musim semi berlangsung dari sekitar bulan Maret sampai Mei, dan perlahan menjadi hangat. Di dekat taman dan sungai banyak bunga sakura berwarna merah muda yang mekar. Pada akhir pekan musim semi, orang makan bekal sambil melihat sakura bersama keluarga dan teman. Pada hari bercuaca cerah, sekadar berjalan-jalan pun sangat menyenangkan.',
      },
      {
        jp: '夏は六月から八月ごろまでです。七月と八月はとても暑いですから、海やプールへ行って泳ぐ人が多いです。夏の夜にはきれいな花火大会もあって、町がとてもにぎやかになります。秋は九月から十一月ごろまでで、涼しくてすごしやすい季節です。山の木が赤や黄色になって、りんごやぶどうなどおいしい食べ物が増えます。',
        id: 'Musim panas berlangsung dari sekitar bulan Juni sampai Agustus. Bulan Juli dan Agustus sangat panas, sehingga banyak orang pergi ke laut atau kolam renang untuk berenang. Pada malam musim panas ada juga festival kembang api yang indah, membuat kota menjadi sangat ramai. Musim gugur berlangsung dari sekitar bulan September sampai November, merupakan musim yang sejuk dan nyaman dijalani. Pepohonan di gunung berubah menjadi merah dan kuning, serta makanan lezat seperti apel dan anggur bertambah banyak.',
      },
      {
        jp: '冬は十二月から二月ごろまでで、とても寒くなります。北の町では白い雪がたくさんふります。寒い日にはあたたかいおんせんに入ったり、なべ料理を食べたりします。私は四つの季節の中で秋がいちばん好きです。暑くも寒くもありませんし、おいしい食べ物がたくさんあるからです。',
        id: 'Musim dingin berlangsung dari sekitar bulan Desember sampai Februari, dan menjadi sangat dingin. Di kota-kota bagian utara turun banyak salju putih. Pada hari yang dingin orang berendam di pemandian air panas atau makan masakan nabe. Di antara keempat musim, saya paling menyukai musim gugur. Karena tidak panas dan tidak dingin, serta ada banyak makanan yang enak.',
      },
    ],
    questions: [
      {
        questionJp: '日本の春はいつごろからいつごろまでですか。',
        questionId: 'Dari sekitar kapan sampai kapan musim semi di Jepang?',
        options: [
          '二月から四月ごろまでです。',
          '十二月から二月ごろまでです。',
          '三月から五月ごろまでです。',
          '六月から八月ごろまでです。',
        ],
        optionsId: [
          'Dari sekitar Februari sampai April.',
          'Dari sekitar Desember sampai Februari.',
          'Dari sekitar Maret sampai Mei.',
          'Dari sekitar Juni sampai Agustus.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「春は三月から五月ごろまでで、だんだん暖かくなります。」 (Musim semi dari sekitar Maret sampai Mei, dan perlahan menjadi hangat).',
      },
      {
        questionJp: '冬の寒い日には、どんなことをすると書いてありますか。',
        questionId: 'Menurut bacaan, hal apa yang dilakukan pada hari dingin di musim dingin?',
        options: [
          '海やプールで泳ぎます。',
          'あたたかいおんせんに入ったり、なべ料理を食べたりします。',
          '公園でさくらを見ながらお弁当を食べます。',
          '夜に花火大会を見に行きます。',
        ],
        optionsId: [
          'Berenang di laut atau kolam renang.',
          'Berendam di pemandian air panas atau makan masakan nabe.',
          'Makan bekal sambil melihat sakura di taman.',
          'Pergi menonton festival kembang api di malam hari.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「寒い日にはあたたかいおんせんに入ったり、なべ料理を食べたりします。」 (Pada hari yang dingin berendam di onsen yang hangat atau makan masakan nabe).',
      },
      {
        questionJp: '「私」がいちばん好きな季節はどれですか。また、なぜですか。',
        questionId: 'Musim mana yang paling disukai "saya", dan mengapa?',
        options: [
          '春です。さくらの花がきれいだからです。',
          '夏です。花火大会があってにぎやかだからです。',
          '冬です。白い雪がたくさんふるからです。',
          '秋です。すごしやすくて、おいしい食べ物が多いからです。',
        ],
        optionsId: [
          'Musim semi, karena bunga sakuranya indah.',
          'Musim panas, karena ada festival kembang api dan ramai.',
          'Musim dingin, karena turun banyak salju putih.',
          'Musim gugur, karena nyaman dijalani dan banyak makanan enak.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「私は四つの季節の中で秋がいちばん好きです。暑くも寒くもありませんし、おいしい食べ物がたくさんあるからです。」 (Di antara empat musim saya paling suka musim gugur, karena tidak panas tidak dingin dan banyak makanan enak).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Pesta Ulang Tahun di Bulan Mei',
    titleJp: '五月の誕生日パーティー',
    paragraphs: [
      {
        jp: '今月は五月です。五月二十日は妹のさちこの十二さいの誕生日です。先月の四月は父の誕生日でしたから、家族でイタリアンレストランへ行きました。来月の六月は私の誕生日ですが、まだ予定は決めていません。でも今月は、妹のために家で楽しいパーティーを開きたいです。',
        id: 'Bulan ini adalah bulan Mei. Tanggal 20 Mei adalah ulang tahun adik perempuan saya, Sachiko, yang ke-12. Bulan lalu, yaitu bulan April, adalah ulang tahun ayah, sehingga kami sekeluarga pergi ke restoran Italia. Bulan depan, bulan Juni, adalah ulang tahun saya, tetapi rencananya belum ditentukan. Namun bulan ini, saya ingin mengadakan pesta yang menyenangkan di rumah untuk adik saya.',
      },
      {
        jp: '誕生日の前の日の夕方、母と私は駅前のデパートへ買い物に行きました。妹は絵をかくのが大好きですから、私は新しい色えんぴつを買いました。母は大きいケーキといちごを買いました。家に帰ってから、妹にわからないように、プレゼントを私のへやにかくしました。パーティーのじゅんびをするのはとてもわくわくしました。',
        id: 'Pada sore hari sehari sebelum ulang tahun, ibu dan saya pergi berbelanja ke department store di depan stasiun. Karena adik saya sangat suka menggambar, saya membeli pensil warna baru. Ibu membeli kue besar dan stroberi. Setelah pulang ke rumah, agar tidak ketahuan oleh adik, saya menyembunyikan hadiah di kamar saya. Mempersiapkan pesta terasa sangat mendebarkan.',
      },
      {
        jp: '五月二十日の日曜日、午後四時にパーティーが始まりました。妹の友達も三人来て、部屋がとてもにぎやかになりました。みんなで「ハッピーバースデー」の歌を歌ってから、ケーキを切りました。妹は私のプレゼントを開けて、「ありがとう！」と大きな声で言いました。夜七時に終わるまで、ずっと笑っていて素敵な一日でした。',
        id: 'Pada hari Minggu tanggal 20 Mei, pesta dimulai pada pukul 04.00 sore. Tiga teman adik saya juga datang, membuat ruangan menjadi sangat ramai. Setelah semuanya menyanyikan lagu "Happy Birthday", kami memotong kue. Adik saya membuka hadiah dari saya dan berkata "Terima kasih!" dengan suara lantang. Sampai selesai pada pukul 07.00 malam, kami terus tertawa dan itu adalah hari yang indah.',
      },
    ],
    questions: [
      {
        questionJp: 'お父さんの誕生日は何月ですか。',
        questionId: 'Bulan apa ulang tahun ayah?',
        options: ['三月です。', '四月です。', '五月です。', '六月です。'],
        optionsId: ['Bulan Maret.', 'Bulan April.', 'Bulan Mei.', 'Bulan Juni.'],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「先月の四月は父の誕生日でしたから、家族でイタリアンレストランへ行きました。」 (Bulan lalu yaitu bulan April adalah ulang tahun ayah).',
      },
      {
        questionJp: '「私」は妹にどんなプレゼントを買いましたか。',
        questionId: 'Hadiah apa yang dibeli "saya" untuk adik perempuannya?',
        options: [
          '新しい色えんぴつです。',
          '大きいケーキといちごです。',
          'きれいな絵の本です。',
          'レストランの食事です。',
        ],
        optionsId: [
          'Pensil warna baru.',
          'Kue besar dan stroberi.',
          'Buku gambar yang bagus.',
          'Makan di restoran.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「妹は絵をかくのが大好きですから、私は新しい色えんぴつを買いました。」 (Karena adik sangat suka menggambar, saya membeli pensil warna baru). Kue dan stroberi dibeli oleh ibu.',
      },
      {
        questionJp: '誕生日パーティーは何時から何時まででしたか。',
        questionId: 'Dari pukul berapa sampai pukul berapa pesta ulang tahun berlangsung?',
        options: [
          '午前十時から午後一時までです。',
          '午後二時から夕方五時までです。',
          '午後三時から夜六時までです。',
          '午後四時から夜七時までです。',
        ],
        optionsId: [
          'Dari pukul 10.00 pagi sampai 01.00 siang.',
          'Dari pukul 02.00 siang sampai 05.00 sore.',
          'Dari pukul 03.00 sore sampai 06.00 malam.',
          'Dari pukul 04.00 sore sampai 07.00 malam.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「午後四時にパーティーが始まりました。」 dan 「夜七時に終わるまで」 (Dimulai pukul 04.00 sore sampai berakhir pukul 07.00 malam).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Rencana Liburan Musim Panas di Kampung Halaman',
    titleJp: '夏休みの計画',
    paragraphs: [
      {
        jp: 'もうすぐ八月になります。八月は会社も学校も夏休みがありますから、いろいろな計画を立てています。去年の夏休みは仕事がとても忙しくて、どこへも行けませんでした。しかし今年の夏は十日間の長い休みを取ることができます。ですから、飛行機に乗って家族のいる国へ帰るつもりです。',
        id: 'Sebentar lagi bulan Agustus tiba. Karena pada bulan Agustus perusahaan maupun sekolah memiliki liburan musim panas, saya menyusun berbagai rencana. Liburan musim panas tahun lalu pekerjaan sangat sibuk sehingga saya tidak bisa pergi ke mana pun. Akan tetapi, musim panas tahun ini saya bisa mengambil libur panjang selama sepuluh hari. Oleh karena itu, saya berencana naik pesawat dan pulang ke negara tempat keluarga saya berada.',
      },
      {
        jp: '八月十日の朝、空港から飛行機に乗ります。七時間ぐらいかかって、夕方ごろに家族のいる町に着きます。家では毎朝早く起きて、父と近くの公園を散歩したいです。昼は母が作ったおいしい国の料理をたくさん食べるつもりです。古い友達にも会って、日本での生活についていろいろ話したいです。',
        id: 'Pada pagi tanggal 10 Agustus, saya akan naik pesawat dari bandara. Memakan waktu sekitar tujuh jam, dan sekitar sore hari saya akan tiba di kota tempat keluarga saya tinggal. Di rumah, setiap pagi saya ingin bangun cepat dan berjalan-jalan di taman dekat rumah bersama ayah. Siang harinya saya berencana makan banyak masakan khas negara saya yang dibuat ibu. Saya juga ingin bertemu teman lama dan menceritakan berbagai hal tentang kehidupan di Jepang.',
      },
      {
        jp: '休みの最後の二日間は、家族みんなと海へ行く予定です。あたたかい海で泳いだり、すなはまで写真を撮ったりします。夜には海の近くのホテルでゆっくりごはんを食べます。八月二十日に日本へ戻ってから、また仕事をがんばります。来年の夏休みは、家族を日本へよびたいと思っています。',
        id: 'Dua hari terakhir liburan, saya berencana pergi ke laut bersama seluruh keluarga. Kami akan berenang di laut yang hangat dan berfoto di pantai berpasir. Pada malam harinya kami akan makan malam dengan santai di hotel dekat laut. Setelah kembali ke Jepang pada tanggal 20 Agustus, saya akan kembali bekerja keras. Pada liburan musim panas tahun depan, saya ingin mengundang keluarga ke Jepang.',
      },
    ],
    questions: [
      {
        questionJp: '去年の夏休み、「私」はどうでしたか。',
        questionId: 'Bagaimana keadaan "saya" pada liburan musim panas tahun lalu?',
        options: [
          '家族と海へ旅行に行きました。',
          '飛行機で国へ帰りました。',
          '友達と日本で写真をたくさん撮りました。',
          '仕事が忙しくて、どこへも行けませんでした。',
        ],
        optionsId: [
          'Pergi berwisata ke laut bersama keluarga.',
          'Pulang ke negara asal dengan pesawat.',
          'Mengambil banyak foto bersama teman di Jepang.',
          'Sibuk bekerja sehingga tidak bisa pergi ke mana pun.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 tertulis 「去年の夏休みは仕事がとても忙しくて、どこへも行けませんでした。」 (Liburan musim panas tahun lalu pekerjaan sangat sibuk, jadi tidak bisa pergi ke mana pun).',
      },
      {
        questionJp: '「私」はいつ家族のいる町に着きますか。',
        questionId: 'Kapan "saya" tiba di kota tempat keluarganya tinggal?',
        options: [
          '八月十日の朝です。',
          '八月二十日の夕方です。',
          '八月十日の夕方ごろです。',
          '八月十一日の昼です。',
        ],
        optionsId: [
          'Pagi tanggal 10 Agustus.',
          'Sore tanggal 20 Agustus.',
          'Sekitar sore tanggal 10 Agustus.',
          'Siang tanggal 11 Agustus.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「八月十日の朝、空港から飛行機に乗ります。七時間ぐらいかかって、夕方ごろに家族のいる町に着きます。」 (Naik pesawat pagi tanggal 10 Agustus, memakan waktu sekitar 7 jam, tiba sekitar sore hari).',
      },
      {
        questionJp: '「私」の来年の夏休みの計画は何ですか。',
        questionId: 'Apa rencana "saya" untuk liburan musim panas tahun depan?',
        options: [
          'また十日間国へ帰ることです。',
          '家族を日本へよぶことです。',
          '会社を休まずに働くことです。',
          '友達と別の国へ行くことです。',
        ],
        optionsId: [
          'Pulang lagi ke negara asal selama sepuluh hari.',
          'Mengundang keluarga ke Jepang.',
          'Bekerja tanpa mengambil libur perusahaan.',
          'Pergi ke negara lain bersama teman.',
        ],
        answerIdx: 1,
        exp: 'Di akhir paragraf 3 tertulis 「来年の夏休みは、家族を日本へよびたいと思っています。」 (Liburan musim panas tahun depan, saya ingin mengundang keluarga ke Jepang).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Akhir Pekan yang Padat namun Menyenangkan',
    titleJp: '忙しいけれど楽しい週末',
    paragraphs: [
      {
        jp: '月曜日から金曜日までは毎朝七時に起きますが、週末は少しおそく起きます。今週の土曜日は午前九時に起きて、ゆっくり朝ごはんを食べました。そのあとで、十時から十一時まで部屋のそうじをしました。まどを開けると、気もちのいい風が入ってきました。午前中のうちにせんたくも終わって、部屋がとてもきれいになりました。',
        id: 'Dari hari Senin sampai Jumat saya bangun pukul 07.00 setiap pagi, tetapi pada akhir pekan saya bangun sedikit lebih siang. Sabtu minggu ini saya bangun pukul 09.00 AM dan makan sarapan dengan santai. Setelah itu, dari pukul 10.00 sampai 11.00 saya membersihkan kamar. Ketika membuka jendela, angin yang sejuk berhembus masuk. Sebelum tengah hari mencuci pakaian pun selesai, dan kamar menjadi sangat bersih.',
      },
      {
        jp: '土曜日の午後一時に、駅の前で大学の友達のたなかさんに会いました。私たちは近くのイタリアンレストランで昼ごはんを食べながら、二時間ぐらい話しました。たなかさんは来月あたらしい会社で働き始めるそうです。そのあとで、二人で本屋へ行って、りょこうのガイドブックを見ました。夕方六時に別れて、私はスーパーで晩ごはんのざいりょうを買って帰りました。',
        id: 'Pada Sabtu pukul 01.00 siang, saya bertemu teman universitas saya, Tanaka-san, di depan stasiun. Kami makan siang di restoran Italia dekat situ sambil mengobrol selama sekitar dua jam. Katanya Tanaka-san akan mulai bekerja di perusahaan baru bulan depan. Setelah itu, kami berdua pergi ke toko buku dan melihat buku panduan wisata. Pada pukul 06.00 sore kami berpisah, dan saya membeli bahan makan malam di supermarket lalu pulang.',
      },
      {
        jp: '日曜日は朝から雨がたくさんふりました。外へ出かけないで、一日中家でのんびりすごしました。昼まえにカレーライスを作って、おいしく食べました。午後はソファで好きな音楽を聞きながら、本を半分ぐらい読みました。土曜日は忙しかったですが、日曜日にゆっくり休めたので、月曜日からも元気に働けます。',
        id: 'Pada hari Minggu sejak pagi hujan turun dengan deras. Tanpa pergi keluar, saya menghabiskan waktu seharian dengan santai di rumah. Sebelum siang saya memasak nasi kari dan memakannya dengan lahap. Sore harinya sambil mendengarkan musik favorit di sofa, saya membaca sekitar setengah buku. Hari Sabtu memang sibuk, tetapi karena hari Minggu bisa beristirahat dengan tenang, mulai hari Senin pun saya bisa bekerja dengan penuh semangat.',
      },
    ],
    questions: [
      {
        questionJp: '今週の土曜日、「私」は午前十時から十一時まで何をしましたか。',
        questionId: 'Pada hari Sabtu minggu ini, apa yang dilakukan "saya" dari pukul 10.00 sampai 11.00 pagi?',
        options: [
          '部屋のそうじをしました。',
          'たなかさんと昼ごはんを食べました。',
          '朝ごはんを食べました。',
          'カレーライスを作りました。',
        ],
        optionsId: [
          'Membersihkan kamar.',
          'Makan siang bersama Tanaka-san.',
          'Makan sarapan.',
          'Memasak nasi kari.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis 「そのあとで、十時から十一時まで部屋のそうじをしました。」 (Setelah itu, dari pukul 10.00 sampai 11.00 saya membersihkan kamar).',
      },
      {
        questionJp: 'たなかさんは来月どうしますか。',
        questionId: 'Apa yang akan dilakukan Tanaka-san bulan depan?',
        options: [
          '外国へ旅行に行きます。',
          'あたらしい会社で働き始めます。',
          '大学のじゅぎょうが始まります。',
          '新しい本屋を開きます。',
        ],
        optionsId: [
          'Pergi berwisata ke luar negeri.',
          'Mulai bekerja di perusahaan baru.',
          'Kuliah universitasnya dimulai.',
          'Membuka toko buku baru.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「たなかさんは来月あたらしい会社で働き始めるそうです。」 (Katanya Tanaka-san mulai bekerja di perusahaan baru bulan depan).',
      },
      {
        questionJp: '日曜日に「私」が外へ出かけなかった理由は何ですか。',
        questionId: 'Apa alasan "saya" tidak pergi keluar pada hari Minggu?',
        options: [
          '部屋のそうじがたくさんあったからです。',
          '仕事があって忙しかったからです。',
          '朝から雨がたくさんふったからです。',
          '頭がいたくて休みたかったからです。',
        ],
        optionsId: [
          'Karena ada banyak pekerjaan membersihkan kamar.',
          'Karena ada pekerjaan dan sibuk.',
          'Karena sejak pagi hujan turun dengan deras.',
          'Karena sakit kepala dan ingin beristirahat.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「日曜日は朝から雨がたくさんふりました。外へ出かけないで、一日中家でのんびりすごしました。」 (Hari Minggu hujan deras sejak pagi, sehingga tidak keluar rumah dan bersantai seharian).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Musim Semi dan Tahun Ajaran Baru',
    titleJp: '春と新しい一年',
    paragraphs: [
      {
        jp: '日本では四月に新しい学校の一年が始まります。私は去年まで自分の国で日本語を勉強していました。そして今年の三月の終わりに、初めて日本へ来ました。四月五日に日本語学校のにゅうがくしきがあって、いろいろな国の留学生に会いました。最初は少しきんちょうしましたが、みんなすぐに友達になりました。',
        id: 'Di Jepang tahun ajaran baru sekolah dimulai pada bulan April. Sampai tahun lalu saya belajar bahasa Jepang di negara saya sendiri. Lalu pada akhir bulan Maret tahun ini, saya pertama kali datang ke Jepang. Pada tanggal 5 April diadakan upacara penerimaan siswa sekolah bahasa Jepang, dan saya bertemu pelajar asing dari berbagai negara. Awalnya saya sedikit gugup, tetapi semuanya segera menjadi teman.',
      },
      {
        jp: '四月の天気は毎日暖かくて、とてもすごしやすいです。学校へ行く道のりょうがわに、たくさんのさくらの木があります。毎朝八時ごろ、ピンク色の花の下を歩きながら学校へ通っています。ときどき強い風がふくと、花びらが雪のようにまいおちます。私はスマホでそのきれいなけしきを何枚も写真に撮りました。',
        id: 'Cuaca bulan April setiap hari hangat dan sangat nyaman dijalani. Di kedua sisi jalan menuju sekolah terdapat banyak pohon sakura. Setiap pagi sekitar pukul 08.00, saya berangkat ke sekolah sambil berjalan di bawah bunga berwarna merah muda. Kadang-kadang saat angin kencang bertiup, kelopak bunga berjatuhan melayang seperti salju. Saya mengambil beberapa foto pemandangan indah itu dengan ponsel pintar.',
      },
      {
        jp: '今年の目標は、十二月の日本語のテストにごうかくすることです。そのために毎日二時間は家で日本語をふくしゅうしています。毎週金曜日には漢字の小テストがありますから、木曜日の夜にしっかり覚えます。来年の春には日本の大学に入りたいと思っています。新しい一年を大切にすごしたいです。',
        id: 'Target tahun ini adalah lulus ujian bahasa Jepang bulan Desember. Untuk itu, setiap hari saya mengulang pelajaran bahasa Jepang di rumah selama dua jam. Setiap hari Jumat ada kuis kecil kanji, jadi pada Kamis malam saya menghafalnya dengan sungguh-sungguh. Pada musim semi tahun depan, saya ingin masuk ke universitas di Jepang. Saya ingin menjalani tahun yang baru ini dengan sebaik-baiknya.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はいつ日本へ来ましたか。',
        questionId: 'Kapan "saya" datang ke Jepang?',
        options: [
          '去年の四月です。',
          '今年の四月五日です。',
          '今年の三月の終わりです。',
          '来年の春です。',
        ],
        optionsId: [
          'Bulan April tahun lalu.',
          'Tanggal 5 April tahun ini.',
          'Akhir bulan Maret tahun ini.',
          'Musim semi tahun depan.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「そして今年の三月の終わりに、初めて日本へ来ました。」 (Lalu pada akhir bulan Maret tahun ini, pertama kali datang ke Jepang). Tanggal 5 April adalah hari upacara masuk sekolah.',
      },
      {
        questionJp: '漢字の小テストは何曜日にありますか。',
        questionId: 'Pada hari apa ada kuis kecil kanji?',
        options: [
          '月曜日です。',
          '水曜日です。',
          '木曜日です。',
          '金曜日です。',
        ],
        optionsId: [
          'Hari Senin.',
          'Hari Rabu.',
          'Hari Kamis.',
          'Hari Jumat.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「毎週金曜日には漢字の小テストがありますから、木曜日の夜にしっかり覚えます。」 (Setiap hari Jumat ada kuis kecil kanji, sehingga Kamis malam menghafalnya dengan baik).',
      },
      {
        questionJp: '「私」の今年の目標と来年の春の希望はどれですか。',
        questionId: 'Manakah target tahun ini dan harapan musim semi tahun depan dari "saya"?',
        options: [
          '十二月のテストにごうかくして、来年の春に日本の大学に入りたいです。',
          '四月に国へ帰って、来年の春に仕事を始めたいです。',
          '毎日一時間だけ勉強して、来年の春に旅行したいです。',
          '十二月にさくらの写真を撮って、来年の春に友達に会いたいです。',
        ],
        optionsId: [
          'Lulus ujian bulan Desember, dan ingin masuk universitas Jepang pada musim semi tahun depan.',
          'Pulang ke negara asal bulan April, dan mulai bekerja musim semi tahun depan.',
          'Belajar hanya satu jam sehari, dan berwisata musim semi tahun depan.',
          'Memotret sakura di bulan Desember, dan bertemu teman musim semi tahun depan.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyatakan 「今年の目標は、十二月の日本語のテストにごうかくすることです。」 dan 「来年の春には日本の大学に入りたいと思っています。」.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Musim Gugur yang Sejuk dan Hobi Membaca',
    titleJp: '涼しい秋と本を読む時間',
    paragraphs: [
      {
        jp: '九月の終わりになると、夏の暑い日が終わって、だんだん涼しくなります。十月に入ると、朝と夜は少し寒いですから、うすい上ぎを着て出かけます。秋は昼の時間が夏より短くなります。夕方五時半ごろにはもう外が暗くなりますから、早めに家に帰ることが多いです。しずかな秋の夜はとても気もちがいいです。',
        id: 'Ketika tiba akhir bulan September, hari-hari panas musim panas berakhir dan perlahan menjadi sejuk. Memasuki bulan Oktober, pagi dan malam hari sedikit dingin, sehingga saya pergi keluar memakai jaket tipis. Di musim gugur waktu siang menjadi lebih pendek dibanding musim panas. Sekitar pukul 05.30 sore di luar sudah menjadi gelap, sehingga saya sering pulang ke rumah lebih awal. Malam musim gugur yang tenang terasa sangat nyaman.',
      },
      {
        jp: '日本では「どくしょの秋」という言葉があって、秋に本を読む人が多いです。私も秋になると、いろいろな本を読みたくなります。毎週水曜日の午後と土曜日の午前に、町の図書館へ行きます。図書館は静かで広いですから、一時間でも二時間でもゆっくり本を読むことができます。先月は日本のれきしの本を読んで、今月はやさしいしょうせつを読んでいます。',
        id: 'Di Jepang ada ungkapan "musim gugur untuk membaca", dan banyak orang membaca buku di musim gugur. Ketika musim gugur tiba, saya pun ingin membaca berbagai macam buku. Setiap Rabu sore dan Sabtu pagi, saya pergi ke perpustakaan kota. Karena perpustakaan tenang dan luas, saya bisa membaca buku dengan santai baik satu jam maupun dua jam. Bulan lalu saya membaca buku sejarah Jepang, dan bulan ini saya sedang membaca novel yang mudah.',
      },
      {
        jp: '十一月には学校の近くのお寺で、きれいなもみじを見ることができます。赤やオレンジ色の葉がとても美しくて、毎年たくさんの人が見に来ます。私は毎晩本を読みながら、あたたかいお茶とあまいくりのおかしを食べるのが好きです。秋は勉強もしやすいですし、外を歩くのも楽しい季節です。もう少し長く秋がつづけばいいのにと思います。',
        id: 'Pada bulan November, di kuil dekat sekolah kita bisa melihat daun momiji (maple gugur) yang indah. Daun berwarna merah dan oranye sangat cantik, sehingga setiap tahun banyak orang datang melihatnya. Setiap malam sambil membaca buku, saya suka minum teh hangat dan makan kue kastanye manis. Musim gugur adalah musim yang nyaman untuk belajar sekaligus menyenangkan untuk berjalan di luar. Saya berharap musim gugur bisa berlangsung sedikit lebih lama.',
      },
    ],
    questions: [
      {
        questionJp: '秋の夕方について、本文にどう書いてありますか。',
        questionId: 'Apa yang tertulis dalam bacaan tentang sore hari di musim gugur?',
        options: [
          '夜七時ごろまで明るいです。',
          '夕方五時半ごろにはもう暗くなります。',
          '夏より昼の時間が長くなります。',
          'とても暑いですから上ぎを着ません。',
        ],
        optionsId: [
          'Masih terang sampai sekitar pukul 07.00 malam.',
          'Sekitar pukul 05.30 sore sudah menjadi gelap.',
          'Waktu siang lebih panjang dibanding musim panas.',
          'Sangat panas sehingga tidak memakai jaket.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「夕方五時半ごろにはもう外が暗くなりますから、早めに家に帰ることが多いです。」 (Sekitar pukul 05.30 sore di luar sudah gelap).',
      },
      {
        questionJp: '「私」はいつ町の図書館へ行きますか。',
        questionId: 'Kapan "saya" pergi ke perpustakaan kota?',
        options: [
          '毎週月曜日の朝と金曜日の夜です。',
          '毎日学校のあとです。',
          '毎週水曜日の午後と土曜日の午前です。',
          '毎週日曜日の午後だけです。',
        ],
        optionsId: [
          'Setiap Senin pagi dan Jumat malam.',
          'Setiap hari sepulang sekolah.',
          'Setiap Rabu sore dan Sabtu pagi.',
          'Hanya setiap Minggu sore.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis jelas 「毎週水曜日の午後と土曜日の午前に、町の図書館へ行きます。」 (Setiap Rabu sore dan Sabtu pagi pergi ke perpustakaan kota).',
      },
      {
        questionJp: '「私」が今月読んでいる本は何ですか。',
        questionId: 'Buku apa yang sedang dibaca "saya" bulan ini?',
        options: [
          '日本のれきしの本です。',
          '料理の本です。',
          '旅行のガイドブックです。',
          'やさしいしょうせつです。',
        ],
        optionsId: [
          'Buku sejarah Jepang.',
          'Buku masakan.',
          'Buku panduan wisata.',
          'Novel yang mudah.',
        ],
        answerIdx: 3,
        exp: 'Di akhir paragraf 2 tertulis 「先月は日本のれきしの本を読んで、今月はやさしいしょうせつを読んでいます。」 (Bulan lalu membaca buku sejarah Jepang, dan bulan ini sedang membaca novel yang mudah).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Musim Dingin dan Tradisi Tahun Baru',
    titleJp: '冬とお正月',
    paragraphs: [
      {
        jp: '十二月になると、毎日とても寒くなります。朝起きるとき、ふとんから出るのが大変です。私の町では十二月の終わりに、初めて雪がふることが多いです。会社の仕事は十二月二十八日に終わって、一月三日まで長い休みになります。毎年十二月三十日には、家族みんなで家の大そうじをします。',
        id: 'Ketika memasuki bulan Desember, setiap hari menjadi sangat dingin. Saat bangun di pagi hari, keluar dari selimut terasa berat. Di kota saya, pada akhir bulan Desember sering kali turun salju untuk pertama kalinya. Pekerjaan kantor selesai pada tanggal 28 Desember, dan menjadi libur panjang sampai tanggal 3 Januari. Setiap tahun pada tanggal 30 Desember, seluruh keluarga bersama-sama melakukan pembersihan besar-besaran di rumah.',
      },
      {
        jp: '十二月三十一日の夜は、日本の大切な日です。家族みんなでこたつに入って、あたたかいそばを食べます。テレビで有名な歌のばんぐみを見ながら、一年間の思い出を話します。夜十二時ごろになると、近くのお寺のかねの音が聞こえてきます。その音を聞くと、「もうすぐ新しい年だ」と感じます。',
        id: 'Malam tanggal 31 Desember adalah hari yang penting di Jepang. Seluruh keluarga masuk ke dalam kotatsu (meja penghangat) dan makan mi soba hangat. Sambil menonton acara musik terkenal di televisi, kami membicarakan kenangan selama satu tahun. Ketika mendekati pukul 12.00 malam, terdengar suara lonceng dari kuil di dekat rumah. Saat mendengar suara itu, terasa bahwa "sebentar lagi tahun baru".',
      },
      {
        jp: '一月一日の朝は、午前八時に起きて「あけましておめでとうございます」とあいさつします。おせち料理とおもちを食べてから、午前十時ごろ家族で近くのじんじゃへ行きます。じんじゃにはたくさんの人がいて、とてもにぎやかです。私は「今年も家族みんなが元気でありますように」とお願いしました。一月四日からまた仕事が始まりますが、新しい年も元気にがんばりたいです。',
        id: 'Pada pagi tanggal 1 Januari, saya bangun pukul 08.00 AM dan mengucapkan salam "Selamat Tahun Baru". Setelah makan hidangan osechi dan mochi, sekitar pukul 10.00 AM saya pergi bersama keluarga ke kuil Shinto dekat rumah. Di kuil ada banyak orang dan sangat ramai. Saya berdoa "semoga tahun ini seluruh keluarga tetap sehat". Mulai tanggal 4 Januari pekerjaan dimulai kembali, dan di tahun yang baru ini pun saya ingin berusaha dengan penuh semangat.',
      },
    ],
    questions: [
      {
        questionJp: '「私」の会社の年末年始の休みはいつまでですか。',
        questionId: 'Sampai kapan libur akhir dan awal tahun perusahaan "saya"?',
        options: [
          '一月三日までです。',
          '十二月二十八日までです。',
          '一月一日までです。',
          '一月四日までです。',
        ],
        optionsId: [
          'Sampai tanggal 3 Januari.',
          'Sampai tanggal 28 Desember.',
          'Sampai tanggal 1 Januari.',
          'Sampai tanggal 4 Januari.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis 「会社の仕事は十二月二十八日に終わって、一月三日まで長い休みになります。」 (Pekerjaan selesai tanggal 28 Desember dan libur panjang sampai 3 Januari; tanggal 4 Januari mulai kerja kembali).',
      },
      {
        questionJp: '十二月三十一日の夜に、家族で何を食べますか。',
        questionId: 'Apa yang dimakan bersama keluarga pada malam tanggal 31 Desember?',
        options: [
          'おせち料理です。',
          'おもちです。',
          'カレーライスです。',
          'あたたかいそばです。',
        ],
        optionsId: [
          'Hidangan osechi.',
          'Mochi.',
          'Nasi kari.',
          'Mi soba hangat.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「十二月三十一日の夜は、日本の大切な日です。家族みんなでこたつに入って、あたたかいそばを食べます。」 (Malam 31 Desember makan soba hangat di dalam kotatsu). Osechi dan mochi dimakan pada pagi 1 Januari.',
      },
      {
        questionJp: '一月一日の午前十時ごろ、「私」は家族とどこへ行きますか。',
        questionId: 'Ke mana "saya" pergi bersama keluarga sekitar pukul 10.00 pagi tanggal 1 Januari?',
        options: [
          '会社へ行きます。',
          '近くのじんじゃへ行きます。',
          '駅前のデパートへ行きます。',
          '北の町のおんせんへ行きます。',
        ],
        optionsId: [
          'Pergi ke perusahaan.',
          'Pergi ke kuil Shinto dekat rumah.',
          'Pergi ke department store depan stasiun.',
          'Pergi ke pemandian air panas di kota utara.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「おせち料理とおもちを食べてから、午前十時ごろ家族で近くのじんじゃへ行きます。」 (Setelah makan osechi dan mochi, sekitar pukul 10.00 AM pergi ke kuil Shinto dekat rumah bersama keluarga).',
      },
    ],
    level: 'medium',
  },
];
