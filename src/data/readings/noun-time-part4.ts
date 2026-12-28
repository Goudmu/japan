import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_TIME_PART4: QuizReadingRaw[] = [
  {
    title: 'Belajar Memasak Setiap Minggu Sore',
    titleJp: '毎週日曜日の料理教室',
    paragraphs: [
      {
        jp: '私は先月から駅の近くにある料理教室に通っています。教室は毎週日曜日の午後二時から四時まであります。前は家で料理をあまり作りませんでしたが、今年から自分で美味しいご飯を作りたいと思っています。先生はとてもやさしくて、ゆっくり教えてくれますから分かりやすいです。今は同じクラスに六人の生徒がいて、みんな仲がいいです。',
        id: 'Sejak bulan lalu saya mengikuti kelas memasak yang ada di dekat stasiun. Kelas diadakan setiap hari Minggu dari pukul 02.00 sampai pukul 04.00 sore. Sebelumnya saya tidak terlalu sering memasak di rumah, tetapi mulai tahun ini saya ingin membuat makanan enak sendiri. Gurunya sangat ramah dan mengajar dengan pelan, sehingga mudah dipahami. Sekarang ada enam murid di kelas yang sama, dan semuanya akrab.',
      },
      {
        jp: '先週の日曜日は、みんなで日本のカレーとサラダを作りました。野菜を切ってから肉といっしょに煮たので、とてもいいにおいがしました。今週は午前中にスーパーで買い物をしてから、午後二時に教室へ行きます。今週のメニューは魚の料理とみそ汁です。魚を料理するのは野菜よりむずかしいですが、上手に作りたいです。',
        id: 'Hari Minggu minggu lalu, kami semua membuat kari Jepang dan salad. Karena setelah memotong sayuran kami merebusnya bersama daging, aromanya sangat harum. Minggu ini, setelah berbelanja di supermarket pada pagi hari, saya akan pergi ke kelas pukul 02.00 siang. Menu minggu ini adalah masakan ikan dan sup miso. Memasak ikan lebih sulit daripada sayuran, tetapi saya ingin membuatnya dengan pandai.',
      },
      {
        jp: '教室が終わるのは夕方四時ですが、みんなですこしお茶を飲んでから帰ります。家に着くのはいつも五時ごろです。夜に習った料理をもう一度作ると、家族がとても喜んでくれます。昨日、友達の田中さんに教室のことを話したら、「来週、いっしょに行きましょう」と言いました。来週の日曜日が今からとても楽しみです。',
        id: 'Kelas selesai pada pukul 04.00 sore, tetapi kami semua minum teh sebentar baru pulang. Saya selalu tiba di rumah sekitar pukul 05.00. Saat malam hari saya membuat lagi masakan yang dipelajari, keluarga sangat senang. Kemarin, ketika saya bercerita tentang kelas ini kepada teman saya Tanaka, dia berkata, "Minggu depan, ayo pergi bersama." Mulai sekarang saya sangat menantikan hari Minggu minggu depan.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はいつ料理教室に通っていますか。',
        questionId: 'Kapan "saya" pergi ke kelas memasak?',
        options: [
          '毎週日曜日の午前十時から十二時までです。',
          '毎週日曜日の午後二時から四時までです。',
          '毎週土曜日の午後二時から四時までです。',
          '毎週日曜日の夕方五時からです。',
        ],
        optionsId: [
          'Setiap hari Minggu pukul 10.00 sampai 12.00 siang.',
          'Setiap hari Minggu pukul 02.00 sampai 04.00 sore.',
          'Setiap hari Sabtu pukul 02.00 sampai 04.00 sore.',
          'Setiap hari Minggu mulai pukul 05.00 sore.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「教室は毎週日曜日の午後二時から四時まであります。」 (Kelas diadakan setiap hari Minggu dari pukul 02.00 sampai pukul 04.00 sore).',
      },
      {
        questionJp: '今週の日曜日、「私」は教室へ行く前に何をしますか。',
        questionId: 'Pada hari Minggu minggu ini, apa yang dilakukan "saya" sebelum pergi ke kelas?',
        options: [
          '家でカレーを作ります。',
          '田中さんとお茶を飲みます。',
          '午前中にスーパーで買い物をします。',
          '家族と朝ごはんを食べます。',
        ],
        optionsId: [
          'Membuat kari di rumah.',
          'Minum teh bersama Tanaka.',
          'Berbelanja di supermarket pada pagi hari.',
          'Makan sarapan bersama keluarga.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「今週は午前中にスーパーで買い物をしてから、午後二時に教室へ行きます。」 (Minggu ini, setelah berbelanja di supermarket pada pagi hari, saya akan pergi ke kelas pukul 02.00 siang).',
      },
      {
        questionJp: 'どうして「私」は来週の日曜日が楽しみですか。',
        questionId: 'Mengapa "saya" menantikan hari Minggu minggu depan?',
        options: [
          '友達の田中さんといっしょに教室へ行くからです。',
          '来週は教室が休みだからです。',
          '家族が教室へ見に来るからです。',
          '来週はカレーを作るからです。',
        ],
        optionsId: [
          'Karena akan pergi ke kelas bersama teman bernama Tanaka.',
          'Karena minggu depan kelas libur.',
          'Karena keluarga akan datang melihat ke kelas.',
          'Karena minggu depan akan membuat kari.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「昨日、友達の田中さんに教室のことを話したら、『来週、いっしょに行きましょう』と言いました。来週の日曜日が今からとても楽しみです。」 (Kemarin saat bercerita kepada Tanaka, dia mengajak pergi bersama minggu depan, sehingga "saya" sangat menantikan hari Minggu minggu depan).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Perjalanan Kereta Pagi Menuju Laut di Bulan Agustus',
    titleJp: '八月の朝の電車で海へ',
    paragraphs: [
      {
        jp: '今年の八月はとても暑い日が続いています。先週の土曜日、私は大学の友達三人と海へ行きました。昼は電車が混むから、朝の早い時間に出かけることにしました。私は朝五時半に起きて、サンドイッチとつめたいお茶を用意しました。六時四十分の電車に乗るために、六時十五分に家を出ました。',
        id: 'Bulan Agustus tahun ini hari-hari yang sangat panas terus berlanjut. Hari Sabtu minggu lalu, saya pergi ke laut bersama tiga orang teman universitas. Karena pada siang hari kereta ramai, kami memutuskan berangkat pada waktu pagi yang awal. Saya bangun pukul 05.30 pagi lalu menyiapkan roti lapis dan teh dingin. Untuk naik kereta pukul 06.40, saya keluar rumah pukul 06.15.',
      },
      {
        jp: '海の近くの駅に着いたのは午前九時ごろでした。朝の海は昼より涼しくて、とても気持ちよかったです。私たちは十時から十二時まで海で泳いだり、ボールで遊んだりしました。昼ごはんは海の近くの小さな店で、美味しいラーメンを食べました。午後は日差しが強くなったので、木の下で休みながらたくさん話しました。',
        id: 'Kami tiba di stasiun dekat laut sekitar pukul 09.00 pagi. Laut di pagi hari lebih sejuk daripada siang hari, dan terasa sangat menyegarkan. Dari pukul 10.00 sampai pukul 12.00 kami berenang di laut dan bermain bola. Untuk makan siang, kami makan ramen yang enak di kedai kecil dekat laut. Karena pada siang hari sinar matahari menjadi terik, kami banyak mengobrol sambil beristirahat di bawah pohon.',
      },
      {
        jp: '夕方五時ごろになると、空がオレンジ色になってとてもきれいでした。みんなで写真をたくさん撮ってから、駅へ向かいました。帰りの電車ではみんなつかれていて、すこし寝てしまいました。家に着いたのは夜八時すぎでした。来年の夏休みも、またみんなで朝早く海へ行きましょうと話しています。',
        id: 'Saat sekitar pukul 05.00 sore, langit berubah menjadi warna oranye dan sangat indah. Setelah kami semua mengambil banyak foto, kami menuju ke stasiun. Di kereta pulang semua orang lelah dan sempat tertidur sebentar. Saya tiba di rumah lewat pukul 08.00 malam. Kami berbicara bahwa pada liburan musim panas tahun depan juga, ayo pergi lagi ke laut pagi-pagi bersama-sama.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして「私」たちは朝の早い時間に出かけましたか。',
        questionId: 'Mengapa "saya" dan teman-teman berangkat pada pagi hari yang awal?',
        options: [
          '昼は電車が混むからです。',
          '午後は雨が降るからです。',
          'ラーメンの店が朝しか開いていないからです。',
          '夕方五時に帰らなければならなかったからです。',
        ],
        optionsId: [
          'Karena pada siang hari kereta ramai.',
          'Karena pada siang hari turun hujan.',
          'Karena kedai ramen hanya buka di pagi hari.',
          'Karena harus pulang pukul 05.00 sore.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis 「昼は電車が混むから、朝の早い時間に出かけることにしました。」 (Karena pada siang hari kereta ramai, kami memutuskan berangkat pada waktu pagi yang awal).',
      },
      {
        questionJp: '「私」たちは午前十時から十二時まで何をしましたか。',
        questionId: 'Apa yang dilakukan "saya" dan teman-teman dari pukul 10.00 sampai 12.00 siang?',
        options: [
          '電車に乗っていました。',
          'ラーメンを食べていました。',
          '木の下で休んでいました。',
          '海で泳いだり、ボールで遊んだりしました。',
        ],
        optionsId: [
          'Sedang naik kereta.',
          'Sedang makan ramen.',
          'Sedang beristirahat di bawah pohon.',
          'Berenang di laut dan bermain bola.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「私たちは十時から十二時まで海で泳いだり、ボールで遊んだりしました。」 (Dari pukul 10.00 sampai pukul 12.00 kami berenang di laut dan bermain bola).',
      },
      {
        questionJp: '「私」が家に着いたのは何時ごろですか。',
        questionId: 'Sekitar pukul berapa "saya" tiba di rumah?',
        options: [
          '夕方五時ごろです。',
          '夜八時すぎです。',
          '午前九時ごろです。',
          '朝六時四十分です。',
        ],
        optionsId: [
          'Sekitar pukul 05.00 sore.',
          'Lewat pukul 08.00 malam.',
          'Sekitar pukul 09.00 pagi.',
          'Pukul 06.40 pagi.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「家に着いたのは夜八時すぎでした。」 (Saya tiba di rumah lewat pukul 08.00 malam).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Kebiasaan Olahraga Lari Pagi di Musim Semi',
    titleJp: '春の朝のジョギング',
    paragraphs: [
      {
        jp: '四月になって、朝がだんだん暖かくなってきました。冬の間は寒くてなかなか起きられませんでしたが、今は毎日六時に起きています。私は先週から、近くの公園で毎朝ジョギングを始めました。六時十五分に家を出て、公園まで歩いて行きます。春の朝は空気がきれいですから、走るととても元気が出ます。',
        id: 'Memasuki bulan April, pagi hari perlahan menjadi hangat. Selama musim dingin karena dingin saya sulit bangun, tetapi sekarang setiap hari saya bangun pukul 06.00. Sejak minggu lalu, saya mulai jogging setiap pagi di taman dekat rumah. Saya keluar rumah pukul 06.15 dan berjalan kaki sampai ke taman. Karena udara pagi musim semi bersih, saat berlari saya menjadi sangat bersemangat.',
      },
      {
        jp: '平日は会社へ行きますから、六時四十五分まで三十分ぐらい走ります。公園には私と同じように走っている人や、犬と散歩している人がたくさんいます。土曜日と日曜日は仕事が休みなので、平日より長く一時間ぐらい走ります。走ってから家でシャワーを浴びて、朝ごはんを食べます。運動したあとの朝ごはんは、いつもよりずっと美味しいです。',
        id: 'Pada hari kerja karena saya pergi ke kantor, saya berlari sekitar tiga puluh menit sampai pukul 06.45. Di taman ada banyak orang yang berlari sama seperti saya dan orang yang berjalan-jalan dengan anjing. Hari Sabtu dan Minggu karena libur kerja, saya berlari lebih lama daripada hari kerja, yaitu sekitar satu jam. Setelah berlari saya mandi shower di rumah lalu makan sarapan. Sarapan setelah berolahraga jauh lebih enak daripada biasanya.',
      },
      {
        jp: '今朝は少し雨が降っていたので、公園へ行きませんでした。そのかわりに、部屋の中で十五分ぐらいストレッチをしました。明日は晴れると言っていましたから、また公園で走りたいです。これから夏になって暑くなったら、もう少し早い時間に起きて走ろうと思っています。体を動かす習慣をこれからも続けたいです。',
        id: 'Pagi ini karena turun sedikit hujan, saya tidak pergi ke taman. Sebagai gantinya, saya melakukan peregangan sekitar lima belas menit di dalam kamar. Karena katanya besok akan cerah, saya ingin berlari di taman lagi. Nanti jika memasuki musim panas dan menjadi panas, saya berencana bangun di waktu yang sedikit lebih awal untuk berlari. Saya ingin terus melanjutkan kebiasaan menggerakkan tubuh ini ke depannya.',
      },
    ],
    questions: [
      {
        questionJp: '土曜日と日曜日、「私」はどのぐらい走りますか。',
        questionId: 'Berapa lama "saya" berlari pada hari Sabtu dan Minggu?',
        options: [
          '十五分ぐらいです。',
          '三十分ぐらいです。',
          '一時間ぐらいです。',
          '二時間ぐらいです。',
        ],
        optionsId: [
          'Sekitar lima belas menit.',
          'Sekitar tiga puluh menit.',
          'Sekitar satu jam.',
          'Sekitar dua jam.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「土曜日と日曜日は仕事が休みなので、平日より長く一時間ぐらい走ります。」 (Hari Sabtu dan Minggu karena libur kerja, saya berlari lebih lama daripada hari kerja, yaitu sekitar satu jam).',
      },
      {
        questionJp: 'どうして「私」は今朝公園へ行きませんでしたか。',
        questionId: 'Mengapa "saya" tidak pergi ke taman pagi ini?',
        options: [
          '少し雨が降っていたからです。',
          '朝六時に起きられなかったからです。',
          '仕事が忙しかったからです。',
          '足がいたかったからです。',
        ],
        optionsId: [
          'Karena turun sedikit hujan.',
          'Karena tidak bisa bangun pukul 06.00 pagi.',
          'Karena pekerjaan sibuk.',
          'Karena kaki sakit.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「今朝は少し雨が降っていたので、公園へ行きませんでした。」 (Pagi ini karena turun sedikit hujan, saya tidak pergi ke taman).',
      },
      {
        questionJp: '夏になって暑くなったら、「私」はどうするつもりですか。',
        questionId: 'Jika musim panas tiba dan menjadi panas, apa yang berencana dilakukan "saya"?',
        options: [
          'ジョギングをやめるつもりです。',
          '部屋の中でストレッチだけするつもりです。',
          '夜に公園で走るつもりです。',
          'もう少し早い時間に起きて走るつもりです。',
        ],
        optionsId: [
          'Berencana berhenti jogging.',
          'Berencana hanya melakukan peregangan di kamar.',
          'Berencana berlari di taman pada malam hari.',
          'Berencana bangun di waktu yang sedikit lebih awal untuk berlari.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「これから夏になって暑くなったら、もう少し早い時間に起きて走ろうと思っています。」 (Nanti jika memasuki musim panas dan menjadi panas, saya berencana bangun di waktu yang sedikit lebih awal untuk berlari).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Menonton Festival Kembang Api di Malam Musim Panas',
    titleJp: '夏の夜の花火大会',
    paragraphs: [
      {
        jp: '七月十五日の土曜日に、私の町の川の近くで花火大会がありました。去年は仕事があって行けませんでしたが、今年は休みでしたから姉といっしょに行きました。花火は夜七時半から始まりますが、いい場所を取るために夕方五時半に家を出ました。六時ごろ川に着くと、もうたくさんの人が集まっていました。青い浴衣を着ている人も多くて、とてもにぎやかでした。',
        id: 'Pada hari Sabtu tanggal 15 Juli, ada festival kembang api di dekat sungai kota saya. Tahun lalu saya tidak bisa pergi karena ada pekerjaan, tetapi tahun ini karena libur saya pergi bersama kakak perempuan. Kembang api dimulai pukul 07.30 malam, tetapi untuk mendapatkan tempat yang bagus kami keluar rumah pukul 05.30 sore. Ketika tiba di sungai sekitar pukul 06.00, sudah banyak orang yang berkumpul. Banyak juga orang yang memakai yukata biru, sehingga sangat ramai.',
      },
      {
        jp: '花火が始まる前に、私たちは屋台でやきそばとつめたい飲み物を買いました。川のそばに座って、晩ごはんを食べながら待ちました。七時ごろになると、空がだんだん暗くなって涼しい風が吹いてきました。昼よりずっと涼しくて、外にいても気持ちよかったです。七時半にちょうど最初の大きな花火が上がりました。',
        id: 'Sebelum kembang api dimulai, kami membeli yakisoba dan minuman dingin di kedai tenda. Kami duduk di tepi sungai dan menunggu sambil makan malam. Saat sekitar pukul 07.00, langit perlahan menjadi gelap dan angin sejuk bertiup. Jauh lebih sejuk daripada siang hari, sehingga berada di luar pun terasa nyaman. Tepat pukul 07.30 kembang api besar pertama meluncur naik.',
      },
      {
        jp: '赤や黄色や青のきれいな花火が、暗い夜空に次々と開きました。大きな音がひびいて、周りの人たちから「わあ、きれい！」という声が聞こえました。花火は九時まで一時間半続きました。終わったあとは駅がとても混んでいましたから、少し歩いてから電車に乗りました。来年もまた姉といっしょに見に行きたいです。',
        id: 'Kembang api indah berwarna merah, kuning, dan biru bermekaran satu demi satu di langit malam yang gelap. Suara keras bergema, dan terdengar suara "Wah, indahnya!" dari orang-orang di sekitar. Kembang api berlangsung selama satu setengah jam sampai pukul 09.00. Setelah selesai, karena stasiun sangat padat, kami berjalan kaki sebentar baru naik kereta. Tahun depan juga saya ingin pergi menontonnya lagi bersama kakak perempuan.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして「私」と姉は夕方五時半に家を出ましたか。',
        questionId: 'Mengapa "saya" dan kakak perempuan keluar rumah pukul 05.30 sore?',
        options: [
          '花火が六時に始まるからです。',
          'いい場所を取るためです。',
          '浴衣を買うためです。',
          '川まで二時間かかるからです。',
        ],
        optionsId: [
          'Karena kembang api dimulai pukul 06.00.',
          'Untuk mendapatkan tempat yang bagus.',
          'Untuk membeli yukata.',
          'Karena butuh dua jam sampai ke sungai.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「花火は夜七時半から始まりますが、いい場所を取るために夕方五時半に家を出ました。」 (Kembang api dimulai pukul 07.30 malam, tetapi untuk mendapatkan tempat yang bagus kami keluar rumah pukul 05.30 sore).',
      },
      {
        questionJp: '花火はどのぐらいの時間続きましたか。',
        questionId: 'Berapa lama kembang api berlangsung?',
        options: [
          '一時間です。',
          '二時間です。',
          '一時間半です。',
          '三十分です。',
        ],
        optionsId: [
          'Satu jam.',
          'Dua jam.',
          'Satu setengah jam.',
          'Tiga puluh menit.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「花火は九時まで一時間半続きました。」 (Kembang api berlangsung selama satu setengah jam sampai pukul 09.00).',
      },
      {
        questionJp: '花火が終わったあと、「私」たちはどうしましたか。',
        questionId: 'Setelah kembang api selesai, apa yang dilakukan "saya" dan kakak?',
        options: [
          'すぐ屋台でやきそばを買いました。',
          '川のそばで十時まで休みました。',
          'タクシーで家へ帰りました。',
          '少し歩いてから電車に乗りました。',
        ],
        optionsId: [
          'Langsung membeli yakisoba di kedai tenda.',
          'Beristirahat di tepi sungai sampai pukul 10.00.',
          'Pulang ke rumah naik taksi.',
          'Berjalan kaki sebentar baru naik kereta.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「終わったあとは駅がとても混んでいましたから、少し歩いてから電車に乗りました。」 (Setelah selesai, karena stasiun sangat padat, kami berjalan kaki sebentar baru naik kereta).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Hari Hujan di Bulan Juni dan Kunjungan ke Kafe',
    titleJp: '六月の雨の日と喫茶店',
    paragraphs: [
      {
        jp: '六月は雨の日が多い季節です。今週も月曜日から毎日雨が降っています。雨が降ると外でスポーツができませんから、少し残念です。でも、私は雨の日に静かな喫茶店で本を読むのが好きです。学校の近くに古い喫茶店があって、そこにときどき行っています。',
        id: 'Bulan Juni adalah musim yang banyak hari hujannya. Minggu ini juga sejak hari Senin hujan turun setiap hari. Kalau hujan turun saya tidak bisa berolahraga di luar, jadi agak disayangkan. Akan tetapi, saya suka membaca buku di kafe yang tenang pada hari hujan. Di dekat sekolah ada kafe tua, dan saya kadang-kadang pergi ke sana.',
      },
      {
        jp: '昨日の木曜日も、午後三時に授業が終わってからその喫茶店へ行きました。雨の日は晴れた日よりお客さんが少ないですから、窓の近くの席に座れました。あたたかい紅茶とチーズケーキを注文して、ゆっくり食べました。窓から雨を見ながら、持って来た小説を一時間半ぐらい読みました。店の中には静かな音楽が流れていて、とても落ち着きました。',
        id: 'Kemarin hari Kamis juga, setelah kelas selesai pukul 03.00 siang, saya pergi ke kafe itu. Pada hari hujan karena pelanggan lebih sedikit daripada hari cerah, saya bisa duduk di kursi dekat jendela. Saya memesan teh hitam hangat dan kue keju, lalu memakannya dengan santai. Sambil melihat hujan dari jendela, saya membaca novel yang saya bawa selama sekitar satu setengah jam. Di dalam toko mengalun musik yang tenang, sehingga sangat menenangkan.',
      },
      {
        jp: '夕方五時ごろになると、雨が少し弱くなりました。私は店を出て、傘をさして駅まで歩きました。今日はまだ曇っていますが、明日の土曜日は晴れるそうです。週末に晴れたら、友達と公園へ行ってテニスをしましょうと約束しています。雨の日も晴れた日も、それぞれの楽しみ方があると思います。',
        id: 'Ketika sekitar pukul 05.00 sore, hujan menjadi sedikit mereda. Saya keluar dari toko lalu berjalan ke stasiun sambil memakai payung. Hari ini masih mendung, tetapi kabarnya besok hari Sabtu akan cerah. Jika akhir pekan cerah, saya sudah berjanji dengan teman untuk pergi ke taman dan bermain tenis. Baik hari hujan maupun hari cerah, menurut saya masing-masing punya cara tersendiri untuk dinikmati.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして「私」は昨日、窓の近くの席に座れましたか。',
        questionId: 'Mengapa kemarin "saya" bisa duduk di kursi dekat jendela?',
        options: [
          '朝早く喫茶店へ行ったからです。',
          '雨の日は晴れた日よりお客さんが少ないからです。',
          '店の人が席を取っておいてくれたからです。',
          '木曜日は喫茶店が安いからです。',
        ],
        optionsId: [
          'Karena pergi ke kafe pagi-pagi sekali.',
          'Karena pada hari hujan pelanggan lebih sedikit daripada hari cerah.',
          'Karena pegawai toko sudah menyimpankan kursi.',
          'Karena pada hari Kamis kafe itu murah.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「雨の日は晴れた日よりお客さんが少ないですから、窓の近くの席に座れました。」 (Pada hari hujan karena pelanggan lebih sedikit daripada hari cerah, saya bisa duduk di kursi dekat jendela).',
      },
      {
        questionJp: '「私」は喫茶店で何を注文しましたか。',
        questionId: 'Apa yang dipesan "saya" di kafe?',
        options: [
          'あたたかい紅茶とチーズケーキです。',
          'つめたいコーヒーとサンドイッチです。',
          'あたたかいコーヒーとパンです。',
          'ジュースとアイスクリームです。',
        ],
        optionsId: [
          'Teh hitam hangat dan kue keju.',
          'Kopi dingin dan roti lapis.',
          'Kopi hangat dan roti.',
          'Jus dan es krim.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「あたたかい紅茶とチーズケーキを注文して、ゆっくり食べました。」 (Saya memesan teh hitam hangat dan kue keju, lalu memakannya dengan santai).',
      },
      {
        questionJp: '明日の土曜日が晴れたら、「私」は何をする予定ですか。',
        questionId: 'Jika besok hari Sabtu cerah, apa rencana yang akan dilakukan "saya"?',
        options: [
          'また古い喫茶店で小説を読みます。',
          '家でゆっくり音楽を聞きます。',
          '友達と公園でテニスをします。',
          '駅の近くで新しい傘を買います。',
        ],
        optionsId: [
          'Membaca novel lagi di kafe tua.',
          'Mendengarkan musik dengan santai di rumah.',
          'Bermain tenis di taman bersama teman.',
          'Membeli payung baru di dekat stasiun.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「明日の土曜日は晴れるそうです。週末に晴れたら、友達と公園へ行ってテニスをしましょうと約束しています。」 (Kabarnya besok hari Sabtu cerah. Jika akhir pekan cerah, sudah berjanji pergi ke taman bermain tenis bersama teman).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Mengunjungi Kakek dan Nenek saat Libur Musim Dingin',
    titleJp: '冬休みに祖父母の家へ',
    paragraphs: [
      {
        jp: 'もうすぐ十二月が終わって、新しい年が始まります。私の会社は十二月二十九日から一月三日まで冬休みです。去年はかぜをひいてずっと家にいましたが、今年はとても元気です。ですから、二十九日の朝に新幹線に乗って、祖父母の家へ行くことにしました。祖父母の家は山の近くの静かな町にあります。',
        id: 'Sebentar lagi bulan Desember berakhir dan tahun baru akan dimulai. Perusahaan saya libur musim dingin dari tanggal 29 Desember sampai tanggal 3 Januari. Tahun lalu saya masuk angin sehingga terus di rumah, tetapi tahun ini saya sangat sehat. Oleh karena itu, saya memutuskan naik shinkansen pada pagi tanggal 29 untuk pergi ke rumah kakek dan nenek. Rumah kakek dan nenek berada di kota yang tenang dekat gunung.',
      },
      {
        jp: '朝八時の新幹線に乗ると、昼の十二時ごろに祖父母の町に着きます。駅まで祖父が車でむかえに来てくれる予定です。祖父母の町は私の住んでいる町よりずっと寒くて、雪がたくさん降っています。ですから、あたたかいコートとてぶくろを持って行きます。家に着いてから、まず祖母の美味しいあたたかいスープを飲みたいです。',
        id: 'Jika naik shinkansen pukul 08.00 pagi, saya akan tiba di kota kakek dan nenek sekitar pukul 12.00 siang. Rencananya kakek akan datang menjemput dengan mobil ke stasiun. Kota kakek dan nenek jauh lebih dingin daripada kota tempat tinggal saya, dan salju turun sangat banyak. Oleh karena itu, saya akan membawa mantel hangat dan sarung tangan. Setelah tiba di rumah, pertama-tama saya ingin minum sup hangat buatan nenek yang enak.',
      },
      {
        jp: '祖父母の家には四日間泊まる予定です。昼間は家の手伝いをしたり、近くの町を散歩したりしたいと思っています。夜は七時ごろからみんなで晩ごはんを食べて、昔の写真をみながらゆっくり話します。一月二日の午後に自分の家へ帰って、三日は家で休みます。久しぶりの祖父母との時間がとても楽しみです。',
        id: 'Saya berencana menginap selama empat hari di rumah kakek dan nenek. Pada siang hari saya ingin membantu pekerjaan rumah dan berjalan-jalan di kota sekitar. Pada malam hari mulai sekitar pukul 07.00 kami semua makan malam dan mengobrol santai sambil melihat foto-foto lama. Pada siang hari tanggal 2 Januari saya akan pulang ke rumah sendiri, dan tanggal 3 beristirahat di rumah. Saya sangat menantikan waktu bersama kakek dan nenek setelah sekian lama.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして「私」は去年、祖父母の家へ行きませんでしたか。',
        questionId: 'Mengapa tahun lalu "saya" tidak pergi ke rumah kakek dan nenek?',
        options: [
          '仕事が忙しかったからです。',
          '雪がたくさん降っていたからです。',
          '新幹線の切符が買えなかったからです。',
          'かぜをひいてずっと家にいたからです。',
        ],
        optionsId: [
          'Karena pekerjaan sibuk.',
          'Karena salju turun sangat banyak.',
          'Karena tidak bisa membeli tiket shinkansen.',
          'Karena masuk angin sehingga terus di rumah.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 tertulis 「去年はかぜをひいてずっと家にいましたが、今年はとても元気です。」 (Tahun lalu saya masuk angin sehingga terus di rumah, tetapi tahun ini saya sangat sehat).',
      },
      {
        questionJp: 'だれが駅まで「私」をむかえに来ますか。',
        questionId: 'Siapa yang akan datang menjemput "saya" ke stasiun?',
        options: [
          '祖父です。',
          '祖母です。',
          '父です。',
          '会社の友達です。',
        ],
        optionsId: [
          'Kakek.',
          'Nenek.',
          'Ayah.',
          'Teman kantor.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「駅まで祖父が車でむかえに来てくれる予定です。」 (Rencananya kakek akan datang menjemput dengan mobil ke stasiun).',
      },
      {
        questionJp: '「私」はいつ自分の家へ帰りますか。',
        questionId: 'Kapan "saya" pulang ke rumah sendiri?',
        options: [
          '十二月三十一日です。',
          '一月一日です。',
          '一月二日の午後です。',
          '一月三日の夜です。',
        ],
        optionsId: [
          'Tanggal 31 Desember.',
          'Tanggal 1 Januari.',
          'Siang hari tanggal 2 Januari.',
          'Malam hari tanggal 3 Januari.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「一月二日の午後に自分の家へ帰って、三日は家で休みます。」 (Pada siang hari tanggal 2 Januari saya akan pulang ke rumah sendiri, dan tanggal 3 beristirahat di rumah).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Jadwal Latihan Gitar di Hari Rabu dan Jumat',
    titleJp: '水曜日と金曜日のギター練習',
    paragraphs: [
      {
        jp: '来月の十一月十日に、学校で小さい音楽会があります。私は友達の山田さんといっしょにギターをひくことになりました。先月から毎週水曜日と金曜日に、学校の音楽室で練習しています。時間は授業が終わったあとの午後四時半から六時までです。二人ともまだ上手ではありませんが、毎日楽しく練習しています。',
        id: 'Bulan depan tanggal 10 November, akan ada konser musik kecil di sekolah. Saya dan teman saya Yamada akan bermain gitar bersama. Sejak bulan lalu, setiap hari Rabu dan Jumat kami berlatih di ruang musik sekolah. Waktunya adalah setelah pelajaran selesai, dari pukul 04.30 sampai pukul 06.00 sore. Kami berdua memang belum mahir, tetapi setiap hari berlatih dengan gembira.',
      },
      {
        jp: '学校の練習がない日は、自分の部屋で毎晩三十分ぐらい練習しています。晩ごはんを食べてから、八時ごろにギターを持ちます。最初はむずかしい曲だと思いましたが、先月よりだいぶ上手になりました。先週の金曜日に山田さんとあわせてみたら、とてもいい音が出ました。先生も「そのちょうしでがんばりましょう」と言ってくれました。',
        id: 'Pada hari tanpa latihan di sekolah, saya berlatih sekitar tiga puluh menit setiap malam di kamar sendiri. Setelah makan malam, sekitar pukul 08.00 saya memegang gitar. Awalnya saya pikir ini lagu yang sulit, tetapi sudah jauh lebih mahir dibanding bulan lalu. Jumat minggu lalu saat kami mencoba menyelaraskannya bersama Yamada, keluar suara yang sangat bagus. Guru juga berkata, "Mari berusaha dengan ritme seperti itu."',
      },
      {
        jp: '音楽会まであと二週間しかありません。ですから、今週と来週は土曜日にも二時間ぐらい練習するつもりです。本番では日本の有名な春の歌と秋の歌の二曲をひきます。たくさんの人の前でひくのは少しきんちょうしますが、失敗しないようにがんばりたいです。十一月十日が成功したら、山田さんと美味しいケーキを食べに行く予定です。',
        id: 'Sampai konser musik hanya tersisa dua minggu lagi. Oleh karena itu, minggu ini dan minggu depan saya berencana berlatih sekitar dua jam pada hari Sabtu juga. Pada hari pertunjukan nanti kami akan memainkan dua lagu, yaitu lagu musim semi dan lagu musim gugur Jepang yang terkenal. Bermain di depan banyak orang sedikit membuat gugup, tetapi saya ingin berusaha agar tidak gagal. Jika tanggal 10 November berhasil, saya berencana pergi makan kue yang enak bersama Yamada.',
      },
    ],
    questions: [
      {
        questionJp: '「私」と山田さんは何曜日に学校の音楽室で練習していますか。',
        questionId: 'Pada hari apa "saya" dan Yamada berlatih di ruang musik sekolah?',
        options: [
          '月曜日と木曜日です。',
          '水曜日と金曜日です。',
          '火曜日と金曜日です。',
          '水曜日と日曜日です。',
        ],
        optionsId: [
          'Hari Senin dan Kamis.',
          'Hari Rabu dan Jumat.',
          'Hari Selasa dan Jumat.',
          'Hari Rabu dan Minggu.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「先月から毎週水曜日と金曜日に、学校の音楽室で練習しています。」 (Sejak bulan lalu, setiap hari Rabu dan Jumat kami berlatih di ruang musik sekolah).',
      },
      {
        questionJp: '学校の練習がない日、「私」は家でいつ練習していますか。',
        questionId: 'Pada hari tanpa latihan di sekolah, kapan "saya" berlatih di rumah?',
        options: [
          '毎朝七時ごろに三十分ぐらいです。',
          '昼ごはんのあとに一時間ぐらいです。',
          '晩ごはんのあと、八時ごろに三十分ぐらいです。',
          '夜十時から二時間ぐらいです。',
        ],
        optionsId: [
          'Setiap pagi sekitar pukul 07.00 selama sekitar tiga puluh menit.',
          'Setelah makan siang selama sekitar satu jam.',
          'Setelah makan malam, sekitar pukul 08.00 selama sekitar tiga puluh menit.',
          'Dari pukul 10.00 malam selama sekitar dua jam.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「学校の練習がない日は、自分の部屋で毎晩三十分ぐらい練習しています。晩ごはんを食べてから、八時ごろにギターを持ちます。」 (Setiap malam berlatih sekitar 30 menit, setelah makan malam sekitar pukul 08.00 memegang gitar).',
      },
      {
        questionJp: 'どうして今週と来週は土曜日にも練習するつもりですか。',
        questionId: 'Mengapa minggu ini dan minggu depan berencana berlatih di hari Sabtu juga?',
        options: [
          '音楽会まであと二週間しかないからです。',
          '平日は音楽室が使えないからです。',
          '新しい曲をもう一曲ふやしたからです。',
          '山田さんが水曜日に休みだからです。',
        ],
        optionsId: [
          'Karena sampai konser musik hanya tersisa dua minggu lagi.',
          'Karena pada hari kerja ruang musik tidak bisa dipakai.',
          'Karena menambah satu lagu baru lagi.',
          'Karena Yamada libur pada hari Rabu.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「音楽会まであと二週間しかありません。ですから、今週と来週は土曜日にも二時間ぐらい練習するつもりです。」 (Sampai konser musik hanya tersisa dua minggu lagi. Oleh karena itu, minggu ini dan minggu depan berencana berlatih di hari Sabtu juga).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Menanam Tomat di Balkon dari Musim Semi hingga Musim Panas',
    titleJp: '春から夏までのベランダのトマト',
    paragraphs: [
      {
        jp: '今年の五月に、私はアパートのベランダで小さいトマトを育て始めました。料理が好きな母に「自分で野菜を育てると楽しいよ」と言われたからです。五月は暖かくて日差しもちょうどいいですから、野菜を育てるのにいい季節です。私は花屋でトマトのなえと土を買ってきて、大きいはちに植えました。それから毎朝七時に水をあげるのが私の日課になりました。',
        id: 'Pada bulan Mei tahun ini, saya mulai menanam tomat kecil di balkon apartemen. Itu karena ibu yang suka memasak berkata, "Kalau menanam sayuran sendiri itu menyenangkan, lho." Karena bulan Mei hangat dan sinar mataharinya juga pas, itu musim yang bagus untuk menanam sayuran. Saya membeli bibit tomat dan tanah di toko bunga lalu menanamnya di pot besar. Sejak saat itu, menyiram air setiap pagi pukul 07.00 menjadi rutinitas harian saya.',
      },
      {
        jp: '六月になると、トマトの葉がどんどん大きくなって、小さい黄色い花が咲きました。雨が降らない暑い日は、朝だけでなく夕方六時にも水をあげました。毎日ベランダに出て様子を見るのがとても楽しかったです。七月の初めには緑色の小さい実が十個以上できました。スーパーで買うトマトより、自分で育てたトマトのほうがずっとかわいく見えました。',
        id: 'Memasuki bulan Juni, daun tomat tumbuh semakin besar dan bunga kuning kecil pun mekar. Pada hari panas yang tidak turun hujan, saya menyiram air bukan hanya di pagi hari, tetapi juga pada pukul 06.00 sore. Setiap hari keluar ke balkon untuk melihat keadaannya sangat menyenangkan. Pada awal bulan Juli, lebih dari sepuluh buah kecil berwarna hijau muncul. Dibanding tomat yang dibeli di supermarket, tomat yang saya tanam sendiri terlihat jauh lebih menggemaskan.',
      },
      {
        jp: 'そして昨日の朝、ついに五つのトマトがきれいな赤色になっていました。私はさっそく取って洗ってから、朝ごはんのサラダに入れて食べました。とても甘くて、今まで食べたトマトの中でいちばん美味しかったです。今晩は残りの赤いトマトを使って、美味しいパスタを作りたいと思っています。八月の終わりまで、まだまだたくさん取れそうです。',
        id: 'Lalu kemarin pagi, akhirnya lima buah tomat sudah berubah menjadi warna merah yang indah. Saya langsung memetik dan mencucinya, lalu memasukkannya ke dalam salad sarapan dan memakannya. Rasanya sangat manis, dan merupakan yang paling enak di antara tomat yang pernah saya makan. Malam ini saya ingin menggunakan sisa tomat merah untuk membuat pasta yang enak. Tampaknya sampai akhir bulan Agustus masih bisa dipanen banyak lagi.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はいつからトマトを育て始めましたか。',
        questionId: 'Sejak kapan "saya" mulai menanam tomat?',
        options: [
          '今年の四月です。',
          '今年の五月です。',
          '今年の六月です。',
          '今年の七月です。',
        ],
        optionsId: [
          'Bulan April tahun ini.',
          'Bulan Mei tahun ini.',
          'Bulan Juni tahun ini.',
          'Bulan Juli tahun ini.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「今年の五月に、私はアパートのベランダで小さいトマトを育て始めました。」 (Pada bulan Mei tahun ini, saya mulai menanam tomat kecil di balkon apartemen).',
      },
      {
        questionJp: '雨が降らない暑い日、「私」はいつ水をあげましたか。',
        questionId: 'Pada hari panas yang tidak turun hujan, kapan "saya" menyiram air?',
        options: [
          '毎朝七時だけです。',
          '昼の十二時と夜八時です。',
          '夕方六時だけです。',
          '朝だけでなく夕方六時にもあげました。',
        ],
        optionsId: [
          'Hanya setiap pagi pukul 07.00.',
          'Pukul 12.00 siang dan pukul 08.00 malam.',
          'Hanya pukul 06.00 sore.',
          'Bukan hanya pagi hari, tetapi juga pukul 06.00 sore.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「雨が降らない暑い日は、朝だけでなく夕方六時にも水をあげました。」 (Pada hari panas yang tidak turun hujan, saya menyiram air bukan hanya di pagi hari, tetapi juga pada pukul 06.00 sore).',
      },
      {
        questionJp: '今晩、「私」は赤いトマトを使って何を作りたいと思っていますか。',
        questionId: 'Malam ini, "saya" ingin membuat apa menggunakan tomat merah?',
        options: [
          '美味しいパスタです。',
          '朝ごはんのサラダです。',
          'トマトのスープです。',
          'トマトのジュースです。',
        ],
        optionsId: [
          'Pasta yang enak.',
          'Salad sarapan.',
          'Sup tomat.',
          'Jus tomat.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「今晩は残りの赤いトマトを使って、美味しいパスタを作りたいと思っています。」 (Malam ini saya ingin menggunakan sisa tomat merah untuk membuat pasta yang enak).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Belanja Pakaian Musim Gugur di Akhir Pekan',
    titleJp: '秋の服を買いに行く週末',
    paragraphs: [
      {
        jp: '十月に入って、朝と夜が急に涼しくなりました。夏の服だけでは少し寒いですから、新しい秋の服がほしいと思っています。今週の土曜日、私は妹といっしょに駅前の大きいデパートへ買い物に行くことにしました。デパートは午前十時に開きますが、私たちは十時半に駅の前で会う約束をしています。土曜日の午後は人がとても多くなりますから、午前中から行くほうがゆっくり見られます。',
        id: 'Memasuki bulan Oktober, pagi dan malam hari mendadak menjadi sejuk. Karena dengan pakaian musim panas saja agak dingin, saya ingin pakaian musim gugur yang baru. Hari Sabtu minggu ini, saya memutuskan pergi berbelanja bersama adik perempuan ke toserba besar di depan stasiun. Toserba buka pukul 10.00 pagi, tetapi kami berjanji bertemu di depan stasiun pukul 10.30. Karena Sabtu siang orang menjadi sangat banyak, pergi sejak pagi hari memungkinkan kami melihat-lihat dengan lebih santai.',
      },
      {
        jp: '私はあたたかい茶色のセーターと、歩きやすい黒い靴を買いたいです。妹は仕事で着る白いシャツと小さいかばんを探しています。まず三階と四階で服を見てから、昼の十二時半ごろに八階のレストランで昼ごはんを食べる予定です。デパートのレストランは少し高いですが、景色がとてもきれいですから好きです。昼ごはんのあと、午後二時ごろに一階で家族へのおみやげにお菓子を買います。',
        id: 'Saya ingin membeli sweter cokelat yang hangat dan sepatu hitam yang nyaman untuk berjalan. Adik perempuan sedang mencari kemeja putih untuk dipakai bekerja dan tas kecil. Pertama-tama setelah melihat pakaian di lantai 3 dan lantai 4, sekitar pukul 12.30 siang kami berencana makan siang di restoran lantai 8. Restoran toserba memang sedikit mahal, tetapi saya suka karena pemandangannya sangat indah. Setelah makan siang, sekitar pukul 02.00 siang kami akan membeli kue di lantai 1 sebagai oleh-oleh untuk keluarga.',
      },
      {
        jp: '買い物は夕方四時ごろに終わると思います。家に帰ってから、買った服をすぐ着てみたいです。日曜日は特に予定がありませんから、新しい服を着て近くの公園へ散歩に行きましょうと妹と話しています。十月の公園は夏よりずっと歩きやすいです。いい買い物ができて、楽しい週末になるといいなと思っています。',
        id: 'Saya rasa belanja akan selesai sekitar pukul 04.00 sore. Setelah pulang ke rumah, saya ingin langsung mencoba memakai pakaian yang dibeli. Karena hari Minggu tidak ada jadwal khusus, saya berbincang dengan adik perempuan, "Ayo pergi berjalan-jalan ke taman dekat rumah memakai baju baru." Taman di bulan Oktober jauh lebih nyaman untuk berjalan kaki daripada musim panas. Saya berharap bisa berbelanja dengan baik dan menjadi akhir pekan yang menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして「私」と妹は午前中からデパートへ行きますか。',
        questionId: 'Mengapa "saya" dan adik perempuan pergi ke toserba sejak pagi hari?',
        options: [
          '午後はデパートが閉まるからです。',
          '午前中は服が安くなるからです。',
          '土曜日の午後は人が多くなるからです。',
          '午後二時に家に帰りたいからです。',
        ],
        optionsId: [
          'Karena siang hari toserba tutup.',
          'Karena pagi hari pakaian menjadi murah.',
          'Karena Sabtu siang orang menjadi banyak.',
          'Karena ingin pulang ke rumah pukul 02.00 siang.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「土曜日の午後は人がとても多くなりますから、午前中から行くほうがゆっくり見られます。」 (Karena Sabtu siang orang menjadi sangat banyak, pergi sejak pagi hari memungkinkan kami melihat-lihat dengan lebih santai).',
      },
      {
        questionJp: '二人は何時に駅の前で会う約束をしていますか。',
        questionId: 'Pukul berapa mereka berdua berjanji bertemu di depan stasiun?',
        options: [
          '午前十時です。',
          '午前十時半です。',
          '昼の十二時半です。',
          '夕方四時です。',
        ],
        optionsId: [
          'Pukul 10.00 pagi.',
          'Pukul 10.30 pagi.',
          'Pukul 12.30 siang.',
          'Pukul 04.00 sore.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「デパートは午前十時に開きますが、私たちは十時半に駅の前で会う約束をしています。」 (Toserba buka pukul 10.00 pagi, tetapi kami berjanji bertemu di depan stasiun pukul 10.30).',
      },
      {
        questionJp: '妹は何を探していますか。',
        questionId: 'Apa yang sedang dicari adik perempuan?',
        options: [
          '茶色のセーターと黒い靴です。',
          'あたたかいコートとてぶくろです。',
          '夏の服と大きい傘です。',
          '白いシャツと小さいかばんです。',
        ],
        optionsId: [
          'Sweter cokelat dan sepatu hitam.',
          'Mantel hangat dan sarung tangan.',
          'Pakaian musim panas dan payung besar.',
          'Kemeja putih dan tas kecil.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「妹は仕事で着る白いシャツと小さいかばんを探しています。」 (Adik perempuan sedang mencari kemeja putih untuk dipakai bekerja dan tas kecil).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Persiapan Pindah Rumah di Bulan Maret',
    titleJp: '三月の引っ越しのじゅんび',
    paragraphs: [
      {
        jp: '私は今月の三月二十五日に、新しいアパートへ引っ越します。今の部屋は駅から歩いて二十分かかりますが、新しい部屋は歩いて五分です。四月から仕事がもう少し忙しくなりますから、駅の近くに引っ越すことにしました。新しい部屋は今の部屋より少しせまいですが、とてもきれいで明るいです。引っ越しの日まであと一週間なので、毎日じゅんびをしています。',
        id: 'Pada tanggal 25 Maret bulan ini, saya akan pindah ke apartemen baru. Kamar sekarang memakan waktu dua puluh menit berjalan kaki dari stasiun, tetapi kamar baru hanya lima menit berjalan kaki. Karena mulai bulan April pekerjaan akan menjadi sedikit lebih sibuk, saya memutuskan pindah ke dekat stasiun. Kamar baru memang sedikit lebih sempit daripada kamar sekarang, tetapi sangat bersih dan terang. Karena tinggal satu minggu lagi sampai hari pindahan, setiap hari saya sedang bersiap-siap.',
      },
      {
        jp: '先週の週末に、まずいらない本や古い服をかたづけました。今週は平日の仕事が終わってから、毎晩八時から十時まで荷物を箱に入れています。昨日は台所の皿やコップをていねいに包んで箱に入れました。今晩は机の上の本とノートをかたづける予定です。毎日少しずつ進めていますから、二十四日までには全部終わりそうです。',
        id: 'Pada akhir pekan minggu lalu, pertama-tama saya merapikan buku yang tidak diperlukan dan pakaian lama. Minggu ini setelah pekerjaan hari kerja selesai, setiap malam dari pukul 08.00 sampai pukul 10.00 saya memasukkan barang-barang ke dalam kardus. Kemarin saya membungkus piring dan gelas dapur dengan teliti lalu memasukkannya ke kardus. Malam ini saya berencana merapikan buku dan buku catatan di atas meja. Karena saya mengerjakannya sedikit demi sedikit setiap hari, tampaknya semuanya akan selesai paling lambat tanggal 24.',
      },
      {
        jp: '二十五日の日曜日は、午前九時に引っ越しの車が来ます。友達の木村さんも手伝いに来てくれますから、とても心強いです。荷物を全部運んでから、木村さんといっしょに近くのレストランで昼ごはんを食べるつもりです。新しい生活が落ち着いたら、四月の週末に友達を部屋に呼びたいです。みんなで新しい部屋で楽しくお茶を飲みましょうと話しています。',
        id: 'Pada hari Minggu tanggal 25, mobil pindahan akan datang pukul 09.00 pagi. Karena teman saya Kimura juga akan datang membantu, saya merasa sangat tenang. Setelah memindahkan semua barang, saya berencana makan siang bersama Kimura di restoran dekat sana. Jika kehidupan baru sudah tenang, pada akhir pekan bulan April saya ingin mengundang teman-teman ke kamar. Kami berbicara bahwa mari minum teh bersama dengan gembira di kamar baru.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして「私」は駅の近くへ引っ越すことにしましたか。',
        questionId: 'Mengapa "saya" memutuskan pindah ke dekat stasiun?',
        options: [
          '四月から仕事がもう少し忙しくなるからです。',
          '新しい部屋のほうが今の部屋より広いからです。',
          '木村さんの家がすぐ近くにあるからです。',
          '今のアパートがとても古いからです。',
        ],
        optionsId: [
          'Karena mulai bulan April pekerjaan akan menjadi sedikit lebih sibuk.',
          'Karena kamar baru lebih luas daripada kamar sekarang.',
          'Karena rumah Kimura berada tepat di dekatnya.',
          'Karena apartemen sekarang sangat tua.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis 「四月から仕事がもう少し忙しくなりますから、駅の近くに引っ越すことにしました。」 (Karena mulai bulan April pekerjaan akan menjadi sedikit lebih sibuk, saya memutuskan pindah ke dekat stasiun).',
      },
      {
        questionJp: '「私」は昨日、何をかたづけましたか。',
        questionId: 'Apa yang dirapikan "saya" kemarin?',
        options: [
          'いらない本や古い服です。',
          '机の上の本とノートです。',
          '台所の皿やコップです。',
          '新しい部屋のテーブルです。',
        ],
        optionsId: [
          'Buku yang tidak diperlukan dan pakaian lama.',
          'Buku dan buku catatan di atas meja.',
          'Piring dan gelas dapur.',
          'Meja di kamar baru.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「昨日は台所の皿やコップをていねいに包んで箱に入れました。」 (Kemarin saya membungkus piring dan gelas dapur dengan teliti lalu memasukkannya ke kardus).',
      },
      {
        questionJp: '三月二十五日の午前九時に何が来ますか。',
        questionId: 'Apa yang akan datang pada pukul 09.00 pagi tanggal 25 Maret?',
        options: [
          '新しい机が届きます。',
          '引っ越しの車が来ます。',
          '会社の人が来ます。',
          '家族が遊びに来ます。',
        ],
        optionsId: [
          'Meja baru akan tiba.',
          'Mobil pindahan akan datang.',
          'Orang kantor akan datang.',
          'Keluarga akan datang bermain.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「二十五日の日曜日は、午前九時に引っ越しの車が来ます。」 (Pada hari Minggu tanggal 25, mobil pindahan akan datang pukul 09.00 pagi).',
      },
    ],
    level: 'medium',
  },
];
