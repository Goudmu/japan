import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_TIME_PART2: QuizReadingRaw[] = [
  {
    title: 'Sehari Penuh Kehidupan Seorang Mahasiswa',
    titleJp: '大学生の一日',
    paragraphs: [
      {
        jp: '私は大学生で、毎日午前七時に起きます。まずまどを開けて、あたらしい空気を入れます。七時十五分ごろ台所で朝ごはんを作ります。たいてい白いごはんとみそしるを食べます。八時にアパートを出て、自転車で大学へ行きます。',
        id: 'Saya adalah seorang mahasiswa dan setiap hari bangun pukul 07.00 pagi. Pertama-tama saya membuka jendela dan memasukkan udara segar. Sekitar pukul 07.15 saya membuat sarapan di dapur. Biasanya saya makan nasi putih dan sup miso. Pukul 08.00 saya keluar dari apartemen dan pergi ke universitas dengan sepeda.',
      },
      {
        jp: '大学のじゅぎょうは午前八時四十五分に始まります。午前中は二つのクラスに出て、ノートに大切なことを書きます。十二時十五分から友達と学生しょくどうで昼ごはんを食べます。午後は図書館へ行って、パソコンでレポートを書きます。夕方四時半に大学を出て、近くのスーパーで晩ごはんの材料を買います。',
        id: 'Kuliah di universitas dimulai pukul 08.45 pagi. Pada pagi hari saya mengikuti dua kelas dan menulis hal-hal penting di buku catatan. Mulai pukul 12.15 saya makan siang bersama teman di kantin mahasiswa. Pada siang hari saya pergi ke perpustakaan dan menulis laporan dengan komputer. Pukul 04.30 sore saya keluar dari universitas dan membeli bahan makan malam di supermarket dekat sana.',
      },
      {
        jp: '五時すぎにアパートへ帰って、少しお茶を飲みます。六時半から自分で晩ごはんを作って食べます。夜八時から十時までは次の日の予習や復習をします。十時半におふろに入って、一日のつかれをとります。十一時半には電気を消して、すぐにねます。',
        id: 'Lewat pukul 05.00 saya pulang ke apartemen dan minum teh sebentar. Mulai pukul 06.30 saya memasak dan makan malam sendiri. Dari pukul 08.00 sampai 10.00 malam saya melakukan persiapan dan mengulang pelajaran untuk keesokan harinya. Pukul 10.30 saya mandi berendam untuk menghilangkan lelah seharian. Pada pukul 11.30 saya mematikan lampu dan langsung tidur.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうやって大学へ行きますか。',
        questionId: 'Bagaimana cara "saya" pergi ke universitas?',
        options: [
          'バスで行きます。',
          '自転車で行きます。',
          '電車で行きます。',
          '歩いて行きます。',
        ],
        optionsId: [
          'Pergi dengan bus.',
          'Pergi dengan sepeda.',
          'Pergi dengan kereta.',
          'Pergi dengan berjalan kaki.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「八時にアパートを出て、自転車で大学へ行きます。」 (Pukul 08.00 saya keluar dari apartemen dan pergi ke universitas dengan sepeda).',
      },
      {
        questionJp: '「私」は午後に大学の図書館で何をしますか。',
        questionId: 'Apa yang dilakukan "saya" di perpustakaan universitas pada siang hari?',
        options: [
          '友達と昼ごはんを食べます。',
          'お茶を飲んで休みます。',
          'パソコンでレポートを書きます。',
          '次の日の予習をします。',
        ],
        optionsId: [
          'Makan siang bersama teman.',
          'Minum teh dan beristirahat.',
          'Menulis laporan dengan komputer.',
          'Melakukan persiapan pelajaran untuk besok.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「午後は図書館へ行って、パソコンでレポートを書きます。」 (Pada siang hari saya pergi ke perpustakaan dan menulis laporan dengan komputer).',
      },
      {
        questionJp: '「私」は何時にねますか。',
        questionId: 'Pukul berapa "saya" tidur?',
        options: [
          '夜十一時半です。',
          '夜十時半です。',
          '夜十時です。',
          '夜十二時です。',
        ],
        optionsId: [
          'Pukul 11.30 malam.',
          'Pukul 10.30 malam.',
          'Pukul 10.00 malam.',
          'Pukul 12.00 malam.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「十一時半には電気を消して、すぐにねます。」 (Pada pukul 11.30 saya mematikan lampu dan langsung tidur). Pukul 10.30 adalah waktu mandi.',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Perbedaan Pagi di Hari Kerja dan Hari Libur',
    titleJp: '平日の朝と休みの日の朝',
    paragraphs: [
      {
        jp: '月曜日から金曜日までの平日は、朝がとても早いです。いつも午前六時にめざまし時計の音で起きます。時間がありませんから、急いで顔を洗ってふくを着替えます。朝ごはんはいつも同じで、トーストと牛乳だけです。六時四十五分には家を出て、駅へ向かいます。',
        id: 'Pada hari kerja dari Senin sampai Jumat, pagi hari dimulai sangat awal. Saya selalu bangun pukul 06.00 pagi karena bunyi jam beker. Karena tidak ada waktu, saya buru-buru mencuci muka dan berganti pakaian. Sarapannya selalu sama, hanya roti panggang dan susu. Pukul 06.45 saya sudah keluar rumah dan menuju stasiun.',
      },
      {
        jp: 'でも、土曜日と日曜日の休みの日はまったくちがいます。めざまし時計をかけませんから、午前九時ごろまでゆっくり寝ます。目が覚めても、すぐには起きません。ベッドの中で十分ぐらいニュースを見ます。それからゆっくり台所へ行って、顔を洗います。',
        id: 'Akan tetapi, hari libur Sabtu dan Minggu sama sekali berbeda. Karena tidak memasang jam beker, saya tidur santai sampai sekitar pukul 09.00 pagi. Meskipun sudah terbangun, saya tidak langsung bangun dari tempat tidur. Di atas tempat tidur saya melihat berita sekitar sepuluh menit. Setelah itu saya pergi ke dapur dengan santai dan mencuci muka.',
      },
      {
        jp: '休みの日の朝ごはんは、時間をかけてていねいに作ります。たまごやきやサラダ、あたたかいスープも用意します。ときどき近くのパン屋で焼きたてのパンを買ってきます。音楽を聞きながら、十時ごろゆっくり朝ごはんを食べます。平日は忙しいですが、休みの日の朝があるので一週間がんばれます。',
        id: 'Sarapan di hari libur saya buat dengan teliti dan meluangkan waktu. Saya juga menyiapkan telur dadar gulung, salad, dan sup hangat. Kadang-kadang saya membeli roti yang baru dipanggang di toko roti dekat rumah. Sambil mendengarkan musik, saya makan sarapan dengan santai sekitar pukul 10.00. Hari kerja memang sibuk, tetapi karena ada pagi hari libur, saya bisa bersemangat selama seminggu.',
      },
    ],
    questions: [
      {
        questionJp: '「私」は平日の朝に何を食べますか。',
        questionId: 'Apa yang dimakan "saya" pada pagi hari kerja?',
        options: [
          '白いごはんとみそしるです。',
          'たまごやきとサラダです。',
          '焼きたてのパンとスープです。',
          'トーストと牛乳だけです。',
        ],
        optionsId: [
          'Nasi putih dan sup miso.',
          'Telur dadar gulung dan salad.',
          'Roti baru dipanggang dan sup.',
          'Hanya roti panggang dan susu.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 tertulis 「朝ごはんはいつも同じで、トーストと牛乳だけです。」 (Sarapannya selalu sama, hanya roti panggang dan susu).',
      },
      {
        questionJp: '「私」は休みの日の朝、何時ごろまで寝ますか。',
        questionId: 'Sampai sekitar pukul berapa "saya" tidur pada pagi hari libur?',
        options: [
          '午前九時ごろまでです。',
          '午前六時ごろまでです。',
          '午前十時ごろまでです。',
          '午前七時ごろまでです。',
        ],
        optionsId: [
          'Sampai sekitar pukul 09.00 pagi.',
          'Sampai sekitar pukul 06.00 pagi.',
          'Sampai sekitar pukul 10.00 pagi.',
          'Sampai sekitar pukul 07.00 pagi.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「めざまし時計をかけませんから、午前九時ごろまでゆっくり寝ます。」 (Karena tidak memasang jam beker, saya tidur santai sampai sekitar pukul 09.00 pagi). Pukul 10.00 adalah waktu sarapannya.',
      },
      {
        questionJp: '休みの日の朝ごはんについて正しいのはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang sarapan di hari libur?',
        options: [
          '時間がありませんから、食べません。',
          'いつもレストランへ食べに行きます。',
          '音楽を聞きながらゆっくり食べます。',
          '六時四十五分に急いで食べます。',
        ],
        optionsId: [
          'Karena tidak ada waktu, tidak makan.',
          'Selalu pergi makan ke restoran.',
          'Makan dengan santai sambil mendengarkan musik.',
          'Makan terburu-buru pada pukul 06.45.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「音楽を聞きながら、十時ごろゆっくり朝ごはんを食べます。」 (Sambil mendengarkan musik, saya makan sarapan dengan santai sekitar pukul 10.00).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Kebiasaan Belajar Bahasa Jepang Sebelum Tidur',
    titleJp: '寝る前の日本語の勉強',
    paragraphs: [
      {
        jp: '私は三か月前から、毎晩寝る前に日本語を勉強しています。昼間は仕事がありますから、夜しか時間がありません。毎日夜九時半になったら、部屋のつくえにすわります。スマートフォンの音は消して、勉強だけに集中します。短い時間でも、毎日続けることが大切だと思います。',
        id: 'Sejak tiga bulan yang lalu, saya belajar bahasa Jepang setiap malam sebelum tidur. Karena pada siang hari ada pekerjaan, saya hanya punya waktu di malam hari. Setiap hari begitu pukul 09.30 malam, saya duduk di meja kamar. Saya mematikan suara ponsel dan hanya fokus belajar. Meskipun waktunya singkat, saya rasa penting untuk melanjutkannya setiap hari.',
      },
      {
        jp: '最初の二十分はあたらしいことばと漢字を覚えます。小さなノートに何度も書きながら、声を出して読みます。次の十五分は日本語の短い文章を読んで、意味を調べます。わからないことばがあったら、辞書ですぐに確認します。最後の十分は、日本のラジオや会話の音声を聞きます。',
        id: 'Dua puluh menit pertama saya menghafal kosakata dan kanji baru. Sambil menulisnya berulang kali di buku catatan kecil, saya membacanya dengan bersuara. Lima belas menit berikutnya saya membaca teks pendek bahasa Jepang dan memeriksa artinya. Jika ada kata yang tidak dipahami, saya segera memeriksanya di kamus. Sepuluh menit terakhir saya mendengarkan radio Jepang atau audio percakapan.',
      },
      {
        jp: '勉強はいつも十時十五分ごろに終わります。終わってからあたたかいお茶を少し飲んで、ベッドに入ります。最初は漢字を覚えるのがとてもむずかしかったです。でも、今はかんたんな日本語の本が少し読めるようになりました。これからも毎晩の習慣を大切にしたいです。',
        id: 'Belajarnya selalu selesai sekitar pukul 10.15. Setelah selesai, saya minum sedikit teh hangat lalu masuk ke tempat tidur. Awalnya menghafal kanji sangat sulit. Namun, sekarang saya sudah bisa membaca sedikit buku bahasa Jepang yang sederhana. Ke depannya pun saya ingin menjaga kebiasaan setiap malam ini dengan baik.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうして夜に日本語を勉強しますか。',
        questionId: 'Mengapa "saya" belajar bahasa Jepang pada malam hari?',
        options: [
          '夜は学校のテストがあるからです。',
          '夜のほうがラジオが安いからです。',
          '昼間は仕事があって時間がないからです。',
          '友達が夜だけ教えてくれるからです。',
        ],
        optionsId: [
          'Karena pada malam hari ada ujian sekolah.',
          'Karena pada malam hari radio lebih murah.',
          'Karena pada siang hari ada pekerjaan sehingga tidak punya waktu.',
          'Karena teman hanya mengajari pada malam hari.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「昼間は仕事がありますから、夜しか時間がありません。」 (Karena pada siang hari ada pekerjaan, saya hanya punya waktu di malam hari).',
      },
      {
        questionJp: '「私」は毎晩ぜんぶで何分ぐらい日本語を勉強しますか。',
        questionId: 'Kira-kira berapa menit total "saya" belajar bahasa Jepang setiap malam?',
        options: [
          '二十分ぐらいです。',
          '三十分ぐらいです。',
          '一時間ぐらいです。',
          '四十五分ぐらいです。',
        ],
        optionsId: [
          'Sekitar 20 menit.',
          'Sekitar 30 menit.',
          'Sekitar 1 jam.',
          'Sekitar 45 menit.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 dan 3 tertulis mulai pukul 09.30 hingga selesai sekitar pukul 10.15, dan di paragraf 2 rinciannya adalah 20 menit + 15 menit + 10 menit = 45 menit (四十五分).',
      },
      {
        questionJp: '「私」は勉強の最後の十分で何をしますか。',
        questionId: 'Apa yang dilakukan "saya" pada sepuluh menit terakhir belajar?',
        options: [
          'ノートに漢字を何度も書きます。',
          'ラジオや会話の音声を聞きます。',
          '辞書でことばの意味を調べます。',
          'あたたかいお茶を作ります。',
        ],
        optionsId: [
          'Menulis kanji berulang kali di buku catatan.',
          'Mendengarkan radio atau audio percakapan.',
          'Memeriksa arti kata di kamus.',
          'Membuat teh hangat.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「最後の十分は、日本のラジオや会話の音声を聞きます。」 (Sepuluh menit terakhir saya mendengarkan radio Jepang atau audio percakapan).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Rutinitas Pagi Pegawai Kantor Sebelum Naik Kereta',
    titleJp: '会社員の朝のじゅんび',
    paragraphs: [
      {
        jp: '田中さんは東京の会社で働いている会社員です。毎朝六時十五分に起きて、すぐにシャワーを浴びます。シャワーのあとで、きょうの天気予報をテレビで見ます。雨がふりそうな日は、かさとかばんの用意を先にします。六時四十分ごろに、スーツを着てネクタイをしめます。',
        id: 'Pak Tanaka adalah pegawai kantor yang bekerja di sebuah perusahaan di Tokyo. Setiap pagi ia bangun pukul 06.15 dan langsung mandi shower. Setelah mandi shower, ia melihat prakiraan cuaca hari ini di televisi. Pada hari yang tampaknya akan hujan, ia menyiapkan payung dan tas lebih dulu. Sekitar pukul 06.40 ia memakai setelan jas dan mengikat dasi.',
      },
      {
        jp: '六時四十五分から七時まで、台所で軽く朝ごはんを食べます。いつもバナナとヨーグルトを食べて、ブラックコーヒーを飲みます。食べながら、スマートフォンで会社のメールを少し見ます。七時五分に歯をみがいて、くつをはきます。家を出る前に、必ずかぎと定期券を確認します。',
        id: 'Dari pukul 06.45 sampai 07.00, ia makan sarapan ringan di dapur. Ia selalu makan pisang dan yogurt serta minum kopi hitam. Sambil makan, ia melihat sedikit email perusahaan di ponselnya. Pukul 07.05 ia menggosok gigi dan memakai sepatu. Sebelum keluar rumah, ia selalu memeriksa kunci dan kartu langganan kereta.',
      },
      {
        jp: '田中さんは七時十分に家を出て、駅まで十二分ぐらい歩きます。毎朝七時二十五分の電車に乗らなければなりません。朝の電車はとてもこみますから、少し早めにホームへ着くようにしています。電車の中では、いつも本を読んだりニュースを見たりします。会社の近くの駅には八時ごろ着きます。',
        id: 'Pak Tanaka keluar rumah pukul 07.10 dan berjalan kaki sekitar dua belas menit ke stasiun. Setiap pagi ia harus naik kereta pukul 07.25. Karena kereta pagi sangat penuh sesak, ia berusaha tiba di peron sedikit lebih awal. Di dalam kereta, ia selalu membaca buku atau melihat berita. Ia tiba di stasiun dekat kantor sekitar pukul 08.00.',
      },
    ],
    questions: [
      {
        questionJp: '田中さんは朝起きてから、すぐに何をしますか。',
        questionId: 'Apa yang langsung dilakukan Pak Tanaka setelah bangun pagi?',
        options: [
          'シャワーを浴びます。',
          '朝ごはんを食べます。',
          'スーツを着ます。',
          'メールを見ます。',
        ],
        optionsId: [
          'Mandi shower.',
          'Makan sarapan.',
          'Memakai setelan jas.',
          'Melihat email.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis 「毎朝六時十五分に起きて、すぐにシャワーを浴びます。」 (Setiap pagi ia bangun pukul 06.15 dan langsung mandi shower).',
      },
      {
        questionJp: '田中さんは家を出る前に、必ず何を確認しますか。',
        questionId: 'Apa yang selalu diperiksa Pak Tanaka sebelum keluar rumah?',
        options: [
          'テレビの天気予報と新聞です。',
          'かぎと定期券です。',
          'ネクタイとくつです。',
          'バナナとコーヒーです。',
        ],
        optionsId: [
          'Prakiraan cuaca TV dan koran.',
          'Kunci dan kartu langganan kereta.',
          'Dasi dan sepatu.',
          'Pisang dan kopi.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「家を出る前に、必ずかぎと定期券を確認します。」 (Sebelum keluar rumah, ia selalu memeriksa kunci dan kartu langganan kereta).',
      },
      {
        questionJp: '田中さんの乗る電車について正しいのはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang kereta yang dinaiki Pak Tanaka?',
        options: [
          '七時十分の電車に乗ります。',
          '朝の電車はすいていますから、いつも座れます。',
          '電車の中で朝ごはんを食べます。',
          '七時二十五分の電車に乗って、八時ごろ着きます。',
        ],
        optionsId: [
          'Naik kereta pukul 07.10.',
          'Kereta pagi lengang sehingga ia selalu bisa duduk.',
          'Makan sarapan di dalam kereta.',
          'Naik kereta pukul 07.25 dan tiba sekitar pukul 08.00.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「毎朝七時二十五分の電車に乗らなければなりません。」 dan 「会社の近くの駅には八時ごろ着きます。」 (Setiap pagi harus naik kereta pukul 07.25, dan tiba di stasiun dekat kantor sekitar pukul 08.00).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Akhir Pekan Bersama Keluarga di Rumah',
    titleJp: '家族と過ごす週末',
    paragraphs: [
      {
        jp: '私の家族は父と母と弟と私の四人です。平日はみんな仕事や学校があって、いっしょにいる時間が少ないです。でも、土曜日と日曜日は家族みんなで家にいることが多いです。土曜日の朝は八時半にみんなで朝ごはんを食べます。そのあとで、十時まで家族で家のそうじをします。',
        id: 'Keluarga saya berempat, yaitu ayah, ibu, adik laki-laki, dan saya. Pada hari kerja semua orang ada pekerjaan atau sekolah, sehingga waktu bersama sedikit. Namun, pada hari Sabtu dan Minggu kami sekeluarga sering berada di rumah. Pada Sabtu pagi pukul 08.30 kami semua makan sarapan bersama. Setelah itu, sampai pukul 10.00 kami sekeluarga membersihkan rumah.',
      },
      {
        jp: '土曜日の昼は、父がよく焼きそばを作ってくれます。午後一時からはリビングでみんなでトランプやゲームをして遊びます。弟はゲームがとても上手ですから、いつも勝ちます。夕方四時ごろに母と私はスーパーへ行って、日曜日の料理の材料を買います。土曜日の夜は七時から家族で映画を見ます。',
        id: 'Pada Sabtu siang, ayah sering membuatkan yakisoba untuk kami. Mulai pukul 01.00 siang kami semua bermain kartu remi atau gim di ruang keluarga. Adik laki-laki sangat pandai bermain gim sehingga ia selalu menang. Sekitar pukul 04.00 sore ibu dan saya pergi ke supermarket untuk membeli bahan masakan hari Minggu. Pada Sabtu malam mulai pukul 07.00 kami sekeluarga menonton film.',
      },
      {
        jp: '日曜日の朝はみんな少しゆっくり起きます。午前十時ごろから庭で花に水をやったり、草をとったりします。昼ごはんのあとで、父と弟は近くの公園でキャッチボールをします。私は母といっしょに台所でお菓子を作ります。日曜日の夜八時には、次の週の準備をして早めに休みます。',
        id: 'Pada Minggu pagi semuanya bangun sedikit lebih santai. Mulai sekitar pukul 10.00 pagi kami menyiram bunga atau mencabut rumput di halaman. Setelah makan siang, ayah dan adik laki-laki bermain lempar tangkap bola di taman dekat rumah. Saya membuat kue bersama ibu di dapur. Pada Minggu malam pukul 08.00 kami menyiapkan keperluan minggu depan dan beristirahat lebih awal.',
      },
    ],
    questions: [
      {
        questionJp: '土曜日の朝ごはんのあとで、家族みんなで何をしますか。',
        questionId: 'Setelah sarapan Sabtu pagi, apa yang dilakukan keluarga bersama-sama?',
        options: [
          '公園でキャッチボールをします。',
          'リビングで映画を見ます。',
          'スーパーへ買い物に行きます。',
          '家のそうじをします。',
        ],
        optionsId: [
          'Bermain lempar tangkap bola di taman.',
          'Menonton film di ruang keluarga.',
          'Pergi berbelanja ke supermarket.',
          'Membersihkan rumah.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 tertulis 「土曜日の朝は八時半にみんなで朝ごはんを食べます。そのあとで、十時まで家族で家のそうじをします。」 (Pada Sabtu pagi makan sarapan pukul 08.30, setelah itu sampai pukul 10.00 sekeluarga membersihkan rumah).',
      },
      {
        questionJp: '土曜日の夕方にスーパーへ行くのはだれですか。',
        questionId: 'Siapa yang pergi ke supermarket pada Sabtu sore?',
        options: [
          '父と母です。',
          '父と弟です。',
          '母と「私」です。',
          '家族四人みんなです。',
        ],
        optionsId: [
          'Ayah dan ibu.',
          'Ayah dan adik laki-laki.',
          'Ibu dan "saya".',
          'Semua empat anggota keluarga.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「夕方四時ごろに母と私はスーパーへ行って、日曜日の料理の材料を買います。」 (Sekitar pukul 04.00 sore ibu dan saya pergi ke supermarket untuk membeli bahan masakan hari Minggu).',
      },
      {
        questionJp: '日曜日の午後に「私」は何をしますか。',
        questionId: 'Apa yang dilakukan "saya" pada Minggu siang?',
        options: [
          '父と公園でキャッチボールをします。',
          '母と台所でお菓子を作ります。',
          '弟とリビングでゲームをします。',
          '父と焼きそばを作ります。',
        ],
        optionsId: [
          'Bermain lempar tangkap bola di taman bersama ayah.',
          'Membuat kue bersama ibu di dapur.',
          'Bermain gim di ruang keluarga bersama adik.',
          'Membuat yakisoba bersama ayah.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「昼ごはんのあとで、父と弟は近くの公園でキャッチボールをします。私は母といっしょに台所でお菓子を作ります。」 (Setelah makan siang, ayah dan adik bermain lempar tangkap bola, sementara saya membuat kue bersama ibu di dapur).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Membagi Waktu Kuliah, Kerja Paruh Waktu, dan Istirahat',
    titleJp: '勉強とアルバイトと休み',
    paragraphs: [
      {
        jp: '私は今、大学へ通いながらコンビニでアルバイトをしています。先月までは毎日とても忙しくて、いつもねむかったです。そこで、今月から手帳に一週間の予定をきちんと書くことにしました。勉強の時間と働く時間と休む時間を分けるためです。予定を見えるようにすると、毎日がとても楽になりました。',
        id: 'Saat ini saya bekerja paruh waktu di minimarket sambil berkuliah di universitas. Sampai bulan lalu setiap hari saya sangat sibuk dan selalu mengantuk. Karena itu, mulai bulan ini saya memutuskan menulis jadwal satu minggu dengan rapi di buku agenda. Tujuannya agar memisahkan waktu belajar, waktu bekerja, dan waktu istirahat. Begitu jadwal dibuat terlihat jelas, setiap hari menjadi jauh lebih mudah.',
      },
      {
        jp: 'アルバイトは火曜日と木曜日と土曜日の週三回だけです。火曜日と木曜日は大学のじゅぎょうが終わったあと、夕方五時から九時まで働きます。土曜日は午前九時から午後二時まで働きます。月曜日と水曜日と金曜日はアルバイトを入れません。その三日間の夕方は、図書館でレポートを書いたり本を読んだりします。',
        id: 'Kerja paruh waktu saya hanya tiga kali seminggu, yaitu Selasa, Kamis, dan Sabtu. Pada hari Selasa dan Kamis setelah kuliah selesai, saya bekerja dari pukul 05.00 sore sampai 09.00 malam. Pada hari Sabtu saya bekerja dari pukul 09.00 pagi sampai 02.00 siang. Pada hari Senin, Rabu, dan Jumat saya tidak memasukkan jadwal kerja paruh waktu. Pada sore hari di tiga hari tersebut, saya menulis laporan atau membaca buku di perpustakaan.',
      },
      {
        jp: '日曜日は一日中何の予定も入れない休みの日にしました。日曜日の朝は好きな時間まで寝て、昼はゆっくり散歩します。前の晩に夜おそくまで起きないようにして、毎日七時間は寝ます。じゅうぶん休むと、月曜日のじゅぎょうもアルバイトも元気よくできます。これからも自分のペースを大事にしたいです。',
        id: 'Hari Minggu saya jadikan hari libur tanpa memasukkan jadwal apa pun sepanjang hari. Pada Minggu pagi saya tidur sampai jam yang saya suka, dan siang harinya berjalan-jalan santai. Saya menjaga agar tidak begadang larut malam sebelumnya dan tidur tujuh jam setiap hari. Jika beristirahat cukup, baik kuliah hari Senin maupun kerja paruh waktu bisa dijalani dengan bersemangat. Ke depannya saya juga ingin menjaga ritme diri sendiri.',
      },
    ],
    questions: [
      {
        questionJp: '「私」は今月から何を始めましたか。',
        questionId: 'Apa yang mulai dilakukan "saya" sejak bulan ini?',
        options: [
          'コンビニでアルバイトを始めました。',
          '手帳に一週間の予定を書くことにしました。',
          '大学のじゅぎょうを少なくしました。',
          '毎日図書館で働くことにしました。',
        ],
        optionsId: [
          'Memulai kerja paruh waktu di minimarket.',
          'Memutuskan menulis jadwal satu minggu di buku agenda.',
          'Mengurangi jumlah kuliah di universitas.',
          'Memutuskan bekerja di perpustakaan setiap hari.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「そこで、今月から手帳に一週間の予定をきちんと書くことにしました。」 (Karena itu, mulai bulan ini saya memutuskan menulis jadwal satu minggu dengan rapi di buku agenda).',
      },
      {
        questionJp: '「私」がアルバイトをしないのは何曜日ですか。',
        questionId: 'Hari apa saja "saya" tidak bekerja paruh waktu?',
        options: [
          '月曜日と水曜日と金曜日と日曜日です。',
          '火曜日と木曜日と土曜日です。',
          '土曜日と日曜日だけです。',
          '月曜日と火曜日と水曜日です。',
        ],
        optionsId: [
          'Senin, Rabu, Jumat, dan Minggu.',
          'Selasa, Kamis, dan Sabtu.',
          'Hanya Sabtu dan Minggu.',
          'Senin, Selasa, dan Rabu.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis kerja paruh waktu hanya Selasa, Kamis, Sabtu, sedangkan Senin, Rabu, Jumat tidak ada arubaito, dan paragraf 3 menyebutkan Minggu adalah hari libur tanpa jadwal apa pun.',
      },
      {
        questionJp: '「私」は毎日何時間寝るようにしていますか。',
        questionId: 'Berapa jam "saya" berusaha tidur setiap hari?',
        options: [
          '五時間です。',
          '六時間です。',
          '八時間です。',
          '七時間です。',
        ],
        optionsId: [
          'Lima jam.',
          'Enam jam.',
          'Delapan jam.',
          'Tujuh jam.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「前の晩に夜おそくまで起きないようにして、毎日七時間は寝ます。」 (Saya menjaga agar tidak begadang larut malam sebelumnya dan tidur tujuh jam setiap hari).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Memo Jadwal Ujian Sekolah Selama Satu Minggu',
    titleJp: '一週間のテストの予定メモ',
    paragraphs: [
      {
        jp: '来週は学校の大切なテスト週間です。テストは月曜日から金曜日まで五日間あります。毎日午前九時に一時間目のテストが始まります。ですから、八時四十分までに必ず教室へ入らなければなりません。テストの日は午後のじゅぎょうがありませんから、昼前に家に帰れます。',
        id: 'Minggu depan adalah pekan ujian penting di sekolah. Ujian berlangsung selama lima hari dari hari Senin sampai hari Jumat. Setiap hari ujian jam pertama dimulai pukul 09.00 pagi. Oleh karena itu, kita harus masuk ke ruang kelas paling lambat pukul 08.40. Pada hari ujian tidak ada pelajaran sore, sehingga bisa pulang ke rumah sebelum tengah hari.',
      },
      {
        jp: '月曜日は一時間目が日本語で、二時間目が数学です。火曜日は英語と歴史のテストがあります。水曜日はテストが一つだけで、理科だけです。木曜日は地理と漢字のテストがありますから、たくさん覚えなければなりません。最後の金曜日は音楽と社会があって、午前十一時半にぜんぶ終わります。',
        id: 'Pada hari Senin jam pertama adalah bahasa Jepang dan jam kedua adalah matematika. Pada hari Selasa ada ujian bahasa Inggris dan sejarah. Pada hari Rabu hanya ada satu ujian, yaitu IPA saja. Pada hari Kamis ada ujian geografi dan kanji, sehingga harus menghafal banyak hal. Pada hari Jumat terakhir ada musik dan IPS, dan semuanya selesai pada pukul 11.30 pagi.',
      },
      {
        jp: 'テストの時に持って行く物もメモに書きました。えんぴつ三本とけしゴム、それに腕時計をわすれないようにします。教室に大きな時計がありますが、自分の時計があると安心です。スマートフォンはテストの前に電源を切って、かばんの中に入れます。今週の週末は家でしっかり復習して、いい点を取りたいです。',
        id: 'Barang-barang yang dibawa saat ujian juga sudah saya tulis di memo. Saya menjaga agar tidak lupa tiga batang pensil, penghapus, serta jam tangan. Di ruang kelas ada jam besar, tetapi memiliki jam sendiri membuat tenang. Sebelum ujian, ponsel dimatikan dayanya dan dimasukkan ke dalam tas. Akhir pekan minggu ini saya ingin mengulang pelajaran dengan sungguh-sungguh di rumah dan mendapat nilai bagus.',
      },
    ],
    questions: [
      {
        questionJp: 'テストの日、何時までに教室へ入らなければなりませんか。',
        questionId: 'Paling lambat pukul berapa harus masuk ke ruang kelas pada hari ujian?',
        options: [
          '午前八時までです。',
          '午前九時までです。',
          '午前八時四十分までです。',
          '午前十一時半までです。',
        ],
        optionsId: [
          'Paling lambat pukul 08.00 pagi.',
          'Paling lambat pukul 09.00 pagi.',
          'Paling lambat pukul 08.40 pagi.',
          'Paling lambat pukul 11.30 pagi.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「ですから、八時四十分までに必ず教室へ入らなければなりません。」 (Oleh karena itu, kita harus masuk ke ruang kelas paling lambat pukul 08.40). Pukul 09.00 adalah waktu dimulainya ujian.',
      },
      {
        questionJp: 'テストが一つしかないのは何曜日ですか。',
        questionId: 'Hari apa yang hanya memiliki satu ujian?',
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
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「水曜日はテストが一つだけで、理科だけです。」 (Pada hari Rabu hanya ada satu ujian, yaitu IPA saja).',
      },
      {
        questionJp: 'テストの前にスマートフォンをどうしますか。',
        questionId: 'Apa yang dilakukan terhadap ponsel sebelum ujian?',
        options: [
          '電源を切って、かばんの中に入れます。',
          '時計のかわりにつくえの上に出します。',
          '家のつくえに置いて学校へ行きます。',
          'テストが終わるまで先生に預けます。',
        ],
        optionsId: [
          'Mematikan dayanya dan memasukkannya ke dalam tas.',
          'Meletakkannya di atas meja sebagai pengganti jam.',
          'Meninggalkannya di meja rumah lalu pergi ke sekolah.',
          'Menitipkannya kepada guru sampai ujian selesai.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「スマートフォンはテストの前に電源を切って、かばんの中に入れます。」 (Sebelum ujian, ponsel dimatikan dayanya dan dimasukkan ke dalam tas).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Hari yang Sangat Sibuk Karena Banyak Tugas Kampus',
    titleJp: 'レポートがたくさんあった忙しい一日',
    paragraphs: [
      {
        jp: 'きのうの木曜日は、今月の中でいちばん忙しい一日でした。来週の月曜日までに出さなければならないレポートが三つもありました。それに、水曜日の夜に風邪をひきそうになって、あまり勉強できませんでした。ですから、きのうは朝六時に起きてすぐにつくえへ向かいました。朝ごはんを食べる時間もほとんどありませんでした。',
        id: 'Kemarin hari Kamis adalah hari tersibuk dalam bulan ini. Ada sampai tiga laporan yang harus dikumpulkan paling lambat Senin depan. Selain itu, pada Rabu malam saya hampir masuk angin sehingga tidak bisa belajar banyak. Oleh karena itu, kemarin saya bangun pukul 06.00 pagi dan langsung menuju meja belajar. Bahkan hampir tidak ada waktu untuk makan sarapan.',
      },
      {
        jp: '大学では午前中に二つのじゅぎょうがありました。昼休みは友達と話をしないで、パンを一つだけ食べました。そのあと、すぐ図書館へ行って歴史のレポートを書き始めました。午後は三時から英語の発表があって、とてもきんちょうしました。五時にじゅぎょうが終わってからも、図書館で夜八時まで残って勉強しました。',
        id: 'Di universitas ada dua kelas kuliah pada pagi hari. Saat istirahat siang saya tidak mengobrol dengan teman dan hanya makan satu buah roti. Setelah itu, saya langsung pergi ke perpustakaan dan mulai menulis laporan sejarah. Pada siang hari mulai pukul 03.00 ada presentasi bahasa Inggris dan saya sangat gugup. Setelah kuliah selesai pukul 05.00 pun, saya tetap tinggal belajar di perpustakaan sampai pukul 08.00 malam.',
      },
      {
        jp: '夜八時半にアパートへ帰って、あたたかいラーメンを作りました。九時からまたパソコンを開いて、二つ目のレポートを仕上げました。十一時ごろには目がとてもつかれましたが、もう一つだけがんばりました。夜中の十二時半にやっと三つぜんぶ終わりました。次はもっと早くから少しずつ準備しようと思いました。',
        id: 'Pukul 08.30 malam saya pulang ke apartemen dan membuat ramen hangat. Mulai pukul 09.00 saya membuka komputer lagi dan menyelesaikan laporan kedua. Sekitar pukul 11.00 mata saya sangat lelah, tetapi saya bertahan sedikit lagi untuk satu tugas terakhir. Pada pukul 12.30 tengah malam akhirnya ketiga-tiganya selesai semua. Lain kali saya berpikir untuk mulai mempersiapkan sedikit demi sedikit dari jauh lebih awal.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はきのう、どうしてそんなに忙しかったですか。',
        questionId: 'Mengapa "saya" begitu sibuk kemarin?',
        options: [
          '月曜日までに出すレポートが三つあったからです。',
          'コンビニのアルバイトが夜中まであったからです。',
          '友達と三人で旅行の準備をしたからです。',
          '木曜日にテストが五つもあったからです。',
        ],
        optionsId: [
          'Karena ada tiga laporan yang harus dikumpulkan sampai Senin.',
          'Karena kerja paruh waktu di minimarket sampai tengah malam.',
          'Karena menyiapkan perjalanan bersama tiga teman.',
          'Karena ada lima ujian pada hari Kamis.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis 「来週の月曜日までに出さなければならないレポートが三つもありました。」 (Ada sampai tiga laporan yang harus dikumpulkan paling lambat Senin depan).',
      },
      {
        questionJp: 'きのうの午後三時に何がありましたか。',
        questionId: 'Ada acara apa pada pukul 03.00 siang kemarin?',
        options: [
          '歴史のテストがありました。',
          '友達との昼休みがありました。',
          '図書館のそうじがありました。',
          '英語の発表がありました。',
        ],
        optionsId: [
          'Ada ujian sejarah.',
          'Ada istirahat siang bersama teman.',
          'Ada bersih-bersih perpustakaan.',
          'Ada presentasi bahasa Inggris.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「午後は三時から英語の発表があって、とてもきんちょうしました。」 (Pada siang hari mulai pukul 03.00 ada presentasi bahasa Inggris dan saya sangat gugup).',
      },
      {
        questionJp: '三つのレポートがぜんぶ終わったのは何時ですか。',
        questionId: 'Pukul berapa ketiga laporan tersebut semuanya selesai?',
        options: [
          '夜八時です。',
          '夜十一時です。',
          '夜中の十二時半です。',
          '朝六時です。',
        ],
        optionsId: [
          'Pukul 08.00 malam.',
          'Pukul 11.00 malam.',
          'Pukul 12.30 tengah malam.',
          'Pukul 06.00 pagi.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「夜中の十二時半にやっと三つぜんぶ終わりました。」 (Pada pukul 12.30 tengah malam akhirnya ketiga-tiganya selesai semua).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Perbandingan Rutinitas Musim Panas dan Musim Dingin di Jepang',
    titleJp: '日本の夏と冬の毎日',
    paragraphs: [
      {
        jp: '日本は夏と冬で天気や気温が大きくちがいますから、毎日の生活も変わります。七月と八月の夏は、朝五時ごろからもう外が明るいです。私も夏は早起きになって、午前六時前に散歩へ出かけます。朝のうちはまだすずしいですから、公園を歩くと気持ちがいいです。昼はとても暑くなりますから、冷たい麦茶をたくさん飲みます。',
        id: 'Di Jepang cuaca dan suhu antara musim panas dan musim dingin sangat berbeda, sehingga kehidupan sehari-hari pun berubah. Pada musim panas bulan Juli dan Agustus, di luar sudah terang sejak sekitar pukul 05.00 pagi. Saya pun di musim panas bangun lebih pagi dan pergi berjalan-jalan sebelum pukul 06.00 pagi. Karena pada pagi hari udara masih sejuk, berjalan di taman terasa menyegarkan. Siang harinya menjadi sangat panas, sehingga saya minum banyak teh jelai dingin.',
      },
      {
        jp: '夏の夜は七時ごろまで明るい日があります。ですから、仕事が終わってから友達と外で晩ごはんを食べることも多いです。夏は暑いので、おふろに入らないでシャワーだけで済ませる日もあります。でも、エアコンをつけて寝ないと、夜も暑くてねむれません。冷たいそうめんやスイカを食べるのが夏の楽しみです。',
        id: 'Pada malam musim panas ada hari-hari yang masih terang sampai sekitar pukul 07.00. Oleh karena itu, sepulang kerja saya sering makan malam di luar bersama teman. Karena musim panas terasa panas, ada juga hari saat saya tidak berendam dan cukup mandi shower saja. Namun, jika tidak tidur sambil menyalakan AC, malam hari pun terlalu panas untuk tidur. Makan somen dingin atau semangka adalah kesenangan di musim panas.',
      },
      {
        jp: '反対に、十二月から二月の冬は朝六時半でもまだ暗いです。寒いですから、あたたかいふとんから出るのがとても大変です。冬は散歩をしないで、朝はあたたかいココアを飲んで体をあたためます。夜は毎日ゆっくりおふろに入って、あついおゆにつかります。なべ料理を食べて、冬は夏より一時間ぐらい早く寝ます。',
        id: 'Sebaliknya, pada musim dingin dari Desember sampai Februari, pukul 06.30 pagi pun masih gelap. Karena dingin, keluar dari selimut futon yang hangat sangatlah berat. Di musim dingin saya tidak berjalan-jalan, melainkan pagi hari minum cokelat panas untuk menghangatkan tubuh. Setiap malam saya berendam di bak mandi dengan santai dalam air panas. Saya makan hidangan panci panas nabe, dan di musim dingin tidur sekitar satu jam lebih awal dibanding musim panas.',
      },
    ],
    questions: [
      {
        questionJp: '「私」は夏どうして午前六時前に散歩へ出かけますか。',
        questionId: 'Mengapa pada musim panas "saya" pergi berjalan-jalan sebelum pukul 06.00 pagi?',
        options: [
          '公園に友達がたくさんいるからです。',
          '昼は仕事が休みになるからです。',
          '朝六時に雨がふり始めるからです。',
          '朝はまだすずしくて気持ちがいいからです。',
        ],
        optionsId: [
          'Karena ada banyak teman di taman.',
          'Karena pada siang hari pekerjaan libur.',
          'Karena pukul 06.00 pagi hujan mulai turun.',
          'Karena pagi hari masih sejuk dan terasa menyegarkan.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 tertulis 「朝のうちはまだすずしいですから、公園を歩くと気持ちがいいです。」 (Karena pada pagi hari udara masih sejuk, berjalan di taman terasa menyegarkan).',
      },
      {
        questionJp: '「私」は冬の朝、散歩のかわりに何をしますか。',
        questionId: 'Pada pagi musim dingin, apa yang dilakukan "saya" sebagai pengganti jalan-jalan?',
        options: [
          '冷たい麦茶をたくさん飲みます。',
          'あたたかいココアを飲みます。',
          'シャワーだけを浴びます。',
          '公園でスイカを食べます。',
        ],
        optionsId: [
          'Minum banyak teh jelai dingin.',
          'Minum cokelat panas.',
          'Hanya mandi shower saja.',
          'Makan semangka di taman.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「冬は散歩をしないで、朝はあたたかいココアを飲んで体をあたためます。」 (Di musim dingin saya tidak berjalan-jalan, melainkan pagi hari minum cokelat panas untuk menghangatkan tubuh).',
      },
      {
        questionJp: '夏と冬の生活について、文章の内容と合っているのはどれですか。',
        questionId: 'Tentang kehidupan musim panas dan musim dingin, manakah yang sesuai dengan isi teks?',
        options: [
          '冬は夏より一時間ぐらい早く寝ます。',
          '冬は寒いので、シャワーだけで済ませます。',
          '夏は朝六時半でもまだ暗いです。',
          '冬は毎朝公園を散歩します。',
        ],
        optionsId: [
          'Pada musim dingin tidur sekitar satu jam lebih awal dibanding musim panas.',
          'Karena musim dingin itu dingin, cukup mandi shower saja.',
          'Pada musim panas pukul 06.30 pagi pun masih gelap.',
          'Pada musim dingin berjalan-jalan di taman setiap pagi.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「なべ料理を食べて、冬は夏より一時間ぐらい早く寝ます。」 (Makan hidangan nabe, dan di musim dingin tidur sekitar satu jam lebih awal dibanding musim panas).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Musim Favorit dalam Setahun',
    titleJp: '一年でいちばん好きな季節',
    paragraphs: [
      {
        jp: '日本には春、夏、秋、冬の四つの季節があります。どの季節にもいいところがあって、それぞれ楽しいです。春は桜がきれいで、夏は海や花火が楽しいです。冬は雪景色が美しく、温泉に入るのも最高です。でも、私が一年の中でいちばん好きな季節は秋です。',
        id: 'Di Jepang ada empat musim, yaitu semi, panas, gugur, dan dingin. Setiap musim memiliki sisi baiknya dan masing-masing menyenangkan. Musim semi bunga sakuranya indah, dan musim panas laut serta kembang apinya menyenangkan. Musim dingin pemandangan saljunya cantik, dan berendam di pemandian air panas pun luar biasa. Namun, musim yang paling saya sukai dalam setahun adalah musim gugur.',
      },
      {
        jp: '秋がいちばん好きな理由は、大きく分けて二つあります。一つ目の理由は、天気がよくて気温がちょうどいいからです。暑すぎないし寒すぎませんから、外で過ごすのがとても快適です。十月や十一月は晴れた日が多く、空が高くて青いです。週末に山へ登ったり、自転車で遠くまで行ったりできます。',
        id: 'Alasan saya paling menyukai musim gugur secara garis besar ada dua. Alasan pertama adalah karena cuacanya bagus dan suhunya pas sekali. Tidak terlalu panas dan tidak terlalu dingin, sehingga menghabiskan waktu di luar ruangan sangat nyaman. Pada bulan Oktober dan November banyak hari cerah, dan langitnya tinggi serta biru. Pada akhir pekan saya bisa mendaki gunung atau pergi jauh naik sepeda.',
      },
      {
        jp: '二つ目の理由は、おいしい食べ物がたくさんあるからです。秋になると、あまいりんごやぶどう、くりなどがお店に並びます。さんまという魚も脂がのっていて、とてもおいしいです。また、公園や山の木が赤や黄色に変わって、景色も素晴らしいです。来月の休みには、家族と紅葉を見に京都へ行きたいと思っています。',
        id: 'Alasan kedua adalah karena ada banyak makanan lezat. Ketika musim gugur tiba, apel manis, anggur, kastanye, dan lainnya berjajar di toko. Ikan yang disebut sanma juga berlemak dan sangat lezat. Selain itu, pepohonan di taman dan gunung berubah menjadi merah dan kuning, sehingga pemandangannya pun luar biasa. Pada libur bulan depan, saya ingin pergi ke Kyoto bersama keluarga untuk melihat dedaunan musim gugur.',
      },
    ],
    questions: [
      {
        questionJp: '「私」は一年の中でどの季節がいちばん好きですか。',
        questionId: 'Musim manakah dalam setahun yang paling disukai "saya"?',
        options: [
          '春です。',
          '夏です。',
          '秋です。',
          '冬です。',
        ],
        optionsId: [
          'Musim semi.',
          'Musim panas.',
          'Musim gugur.',
          'Musim dingin.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「でも、私が一年の中でいちばん好きな季節は秋です。」 (Namun, musim yang paling saya sukai dalam setahun adalah musim gugur).',
      },
      {
        questionJp: '「私」が秋を好きな理由として、文章に書いてあるのはどれですか。',
        questionId: 'Manakah alasan "saya" menyukai musim gugur yang tertulis dalam teks?',
        options: [
          '気温がちょうどよくて、おいしい食べ物が多いからです。',
          '海で泳いだり花火を見たりできるからです。',
          '桜の花がきれいで、雪もたくさんふるからです。',
          '温泉が安くなって、休みが長いからです。',
        ],
        optionsId: [
          'Karena suhunya pas dan banyak makanan lezat.',
          'Karena bisa berenang di laut dan melihat kembang api.',
          'Karena bunga sakura indah dan salju juga banyak turun.',
          'Karena pemandian air panas menjadi murah dan liburnya panjang.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menyebutkan alasan pertama yaitu cuaca bagus dan suhu pas (気温がちょうどいい), sedangkan paragraf 3 menyebutkan alasan kedua yaitu banyak makanan lezat (おいしい食べ物がたくさんある).',
      },
      {
        questionJp: '「私」は来月の休みにどこへ行きたいと言っていますか。',
        questionId: 'Ke mana "saya" mengatakan ingin pergi pada libur bulan depan?',
        options: [
          '桜を見に東京へ行きたいです。',
          '海へ泳ぎに行きたいです。',
          '温泉に入りに行きたいです。',
          '紅葉を見に京都へ行きたいです。',
        ],
        optionsId: [
          'Ingin pergi ke Tokyo untuk melihat sakura.',
          'Ingin pergi berenang ke laut.',
          'Ingin pergi berendam di pemandian air panas.',
          'Ingin pergi ke Kyoto untuk melihat dedaunan musim gugur.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「来月の休みには、家族と紅葉を見に京都へ行きたいと思っています。」 (Pada libur bulan depan, saya ingin pergi ke Kyoto bersama keluarga untuk melihat dedaunan musim gugur).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Pengumuman Jam Buka dan Hari Libur Perpustakaan Kota',
    titleJp: '市営図書館のおしらせ',
    paragraphs: [
      {
        jp: 'みなさん、こんにちは、さくら市営図書館からのおしらせです。来月の四月から、図書館の開いている時間が少し変わります。火曜日から金曜日までは、午前九時半から午後七時まで開いています。土曜日と日曜日は、午前九時半から午後五時までです。平日も週末も、朝は今までより三十分早く開きます。',
        id: 'Halo semuanya, ini adalah pengumuman dari Perpustakaan Kota Sakura. Mulai bulan depan yaitu bulan April, jam buka perpustakaan akan sedikit berubah. Dari hari Selasa sampai hari Jumat, perpustakaan buka dari pukul 09.30 pagi sampai pukul 07.00 malam. Pada hari Sabtu dan Minggu, buka dari pukul 09.30 pagi sampai pukul 05.00 sore. Baik hari kerja maupun akhir pekan, pagi harinya buka tiga puluh menit lebih awal dari sebelumnya.',
      },
      {
        jp: '図書館のお休みは、毎週月曜日と毎月最後の木曜日です。ただし、月曜日が祝日のときは開いています。そのかわりに、次の日の火曜日がお休みになります。また、十二月二十九日から一月三日までの年末年始もお休みです。お休みの日でも、入り口の白いポストに本を返すことができます。',
        id: 'Hari libur perpustakaan adalah setiap hari Senin dan hari Kamis terakhir setiap bulan. Namun, apabila hari Senin adalah hari libur nasional, perpustakaan tetap buka. Sebagai gantinya, hari berikutnya yaitu hari Selasa menjadi hari libur. Selain itu, libur akhir dan awal tahun dari tanggal 29 Desember sampai 3 Januari juga tutup. Meskipun pada hari libur, buku tetap dapat dikembalikan ke kotak pos putih di pintu masuk.',
      },
      {
        jp: '本の貸し出しは、一人十冊まで二週間借りることができます。DVDやCDは一人三点まで一週間です。もし返却の日に間に合わないときは、電話かホームページで一回だけ一週間長くできます。図書館の中では、飲み物を飲んだり大きな声で話したりしないでください。あたらしい本もたくさん入りましたから、ぜひ遊びに来てください。',
        id: 'Untuk peminjaman buku, satu orang dapat meminjam hingga sepuluh buku selama dua minggu. DVD atau CD maksimal tiga buah per orang selama satu minggu. Jika tidak sempat pada tanggal pengembalian, Anda dapat memperpanjang satu minggu sebanyak satu kali saja melalui telepon atau situs web. Di dalam perpustakaan, harap tidak minum atau berbicara dengan suara keras. Banyak buku baru yang telah masuk, jadi silakan datang berkunjung.',
      },
    ],
    questions: [
      {
        questionJp: '四月から、日曜日の図書館は何時から何時まで開いていますか。',
        questionId: 'Mulai bulan April, dari pukul berapa sampai pukul berapa perpustakaan buka pada hari Minggu?',
        options: [
          '午前九時から午後五時までです。',
          '午前九時半から午後五時までです。',
          '午前九時半から午後七時までです。',
          '午前十時から午後七時までです。',
        ],
        optionsId: [
          'Dari pukul 09.00 pagi sampai pukul 05.00 sore.',
          'Dari pukul 09.30 pagi sampai pukul 05.00 sore.',
          'Dari pukul 09.30 pagi sampai pukul 07.00 malam.',
          'Dari pukul 10.00 pagi sampai pukul 07.00 malam.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「土曜日と日曜日は、午前九時半から午後五時までです。」 (Pada hari Sabtu dan Minggu, buka dari pukul 09.30 pagi sampai pukul 05.00 sore).',
      },
      {
        questionJp: '月曜日が祝日のとき、図書館はどうなりますか。',
        questionId: 'Bagaimana ketentuan perpustakaan jika hari Senin adalah hari libur nasional?',
        options: [
          '月曜日も火曜日もお休みになります。',
          '月曜日はお休みで、火曜日は開いています。',
          '月曜日も火曜日も開いています。',
          '月曜日は開いていて、火曜日がお休みになります。',
        ],
        optionsId: [
          'Baik Senin maupun Selasa tutup.',
          'Senin tutup dan Selasa buka.',
          'Baik Senin maupun Selasa buka.',
          'Senin buka dan Selasa menjadi hari libur.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「ただし、月曜日が祝日のときは開いています。そのかわりに、次の日の火曜日がお休みになります。」 (Namun, apabila Senin adalah hari libur nasional, perpustakaan buka. Sebagai gantinya, keesokan harinya Selasa libur).',
      },
      {
        questionJp: 'お休みの日に本を返したいとき、どうすればいいですか。',
        questionId: 'Apa yang harus dilakukan jika ingin mengembalikan buku pada hari libur perpustakaan?',
        options: [
          '次の週の月曜日まで家で待ちます。',
          '図書館の中へ入ってつくえに置きます。',
          '入り口の白いポストに入れます。',
          '電話をして家の前まで取りに来てもらいます。',
        ],
        optionsId: [
          'Menunggu di rumah sampai hari Senin minggu depan.',
          'Masuk ke dalam perpustakaan dan menaruhnya di meja.',
          'Memasukkannya ke kotak pos putih di pintu masuk.',
          'Menelepon agar diambil ke depan rumah.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「お休みの日でも、入り口の白いポストに本を返すことができます。」 (Meskipun pada hari libur, buku tetap dapat dikembalikan ke kotak pos putih di pintu masuk).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Harapan dan Rencana untuk Tahun Depan',
    titleJp: '来年の目標と計画',
    paragraphs: [
      {
        jp: 'もうすぐ十二月が終わって、あたらしい年が始まります。きのうの夜、私はノートに今年の思い出と来年の計画を書きました。今年は日本語の勉強を始めて、ひらがなとカタカナをぜんぶ覚えました。とてもうれしかったですが、まだ話すことがあまり上手ではありません。ですから、来年はもっとたくさん日本語を話したいと思っています。',
        id: 'Sebentar lagi bulan Desember berakhir dan tahun baru akan dimulai. Tadi malam saya menulis kenangan tahun ini dan rencana tahun depan di buku catatan. Tahun ini saya memulai belajar bahasa Jepang dan menghafal seluruh hiragana dan katakana. Saya sangat senang, tetapi kemampuan berbicara saya masih belum begitu lancar. Oleh karena itu, tahun depan saya ingin berbicara bahasa Jepang jauh lebih banyak.',
      },
      {
        jp: '来年の春には、まず日本語の会話教室に通う予定です。週に二回、日本人の先生と楽しく会話の練習をします。七月には日本語のテストを受けて、ぜひ合格したいです。そのために、一月から毎日三十分はリスニングの練習を続けます。漢字も来年の夏までに三百字ぐらい覚えるつもりです。',
        id: 'Pada musim semi tahun depan, pertama-tama saya berencana masuk ke kelas percakapan bahasa Jepang. Dua kali seminggu saya akan berlatih percakapan dengan menyenangkan bersama guru orang Jepang. Pada bulan Juli saya ingin mengikuti ujian bahasa Jepang dan benar-benar lulus. Untuk itu, mulai bulan Januari saya akan terus berlatih mendengarkan selama tiga puluh menit setiap hari. Saya juga bermaksud menghafal sekitar tiga ratus kanji paling lambat musim panas tahun depan.',
      },
      {
        jp: '勉強だけではなく、健康と旅行の目標もあります。毎朝二十分ぐらいジョギングをして、強い体を作りたいです。また、少しずつ貯金をして、来年の秋に初めて日本へ旅行に行きたいです。東京と大阪へ行って、おいしいラーメンやおすしを食べるのがゆめです。今から来年が来るのがとても楽しみです。',
        id: 'Tidak hanya belajar, saya juga memiliki target kesehatan dan perjalanan. Setiap pagi saya ingin joging sekitar dua puluh menit agar membentuk tubuh yang kuat. Selain itu, saya ingin menabung sedikit demi sedikit lalu pergi berwisata ke Jepang untuk pertama kalinya pada musim gugur tahun depan. Pergi ke Tokyo dan Osaka serta makan ramen dan sushi yang lezat adalah impian saya. Dari sekarang saya sudah sangat menantikan datangnya tahun depan.',
      },
    ],
    questions: [
      {
        questionJp: '「私」は今年、日本語の勉強で何ができるようになりましたか。',
        questionId: 'Apa yang berhasil dikuasai "saya" dalam belajar bahasa Jepang tahun ini?',
        options: [
          'ひらがなとカタカナをぜんぶ覚えました。',
          '漢字を三百字ぐらい覚えました。',
          '日本語で上手に話せるようになりました。',
          '日本語のテストに合格しました。',
        ],
        optionsId: [
          'Menghafal seluruh hiragana dan katakana.',
          'Menghafal sekitar tiga ratus huruf kanji.',
          'Menjadi pandai berbicara dalam bahasa Jepang.',
          'Lulus ujian bahasa Jepang.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis 「今年は日本語の勉強を始めて、ひらがなとカタカナをぜんぶ覚えました。」 (Tahun ini saya memulai belajar bahasa Jepang dan menghafal seluruh hiragana dan katakana).',
      },
      {
        questionJp: '「私」は来年の七月に何をする予定ですか。',
        questionId: 'Apa yang direncanakan "saya" pada bulan Juli tahun depan?',
        options: [
          '初めて日本へ旅行に行きます。',
          '会話教室に通い始めます。',
          '日本語のテストを受けます。',
          '毎朝のジョギングを始めます。',
        ],
        optionsId: [
          'Pergi berwisata ke Jepang untuk pertama kalinya.',
          'Mulai masuk ke kelas percakapan.',
          'Mengikuti ujian bahasa Jepang.',
          'Memulai joging setiap pagi.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「七月には日本語のテストを受けて、ぜひ合格したいです。」 (Pada bulan Juli saya ingin mengikuti ujian bahasa Jepang dan benar-benar lulus).',
      },
      {
        questionJp: '「私」はいつ日本へ旅行に行きたいと思っていますか。',
        questionId: 'Kapan "saya" ingin pergi berwisata ke Jepang?',
        options: [
          '来年の一月です。',
          '来年の秋です。',
          '来年の春です。',
          '今年の十二月です。',
        ],
        optionsId: [
          'Bulan Januari tahun depan.',
          'Musim gugur tahun depan.',
          'Musim semi tahun depan.',
          'Bulan Desember tahun ini.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「また、少しずつ貯金をして、来年の秋に初めて日本へ旅行に行きたいです。」 (Selain itu, saya ingin menabung sedikit demi sedikit lalu pergi berwisata ke Jepang untuk pertama kalinya pada musim gugur tahun depan).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Menghitung Mundur Libur Panjang Golden Week di Bulan Mei',
    titleJp: '五月のゴールデンウィークが楽しみ',
    paragraphs: [
      {
        jp: 'きょうは四月二十日ですから、ゴールデンウィークまであと少しです。日本の四月末から五月のはじめには、祝日がいくつも続きます。私の会社も今年は四月二十九日から五月五日まで七日間のお休みです。机の上のカレンダーを見るたびに、わくわくした気持ちになります。あと九日で、長いお休みが始まります。',
        id: 'Hari ini tanggal 20 April, sehingga tinggal sebentar lagi menuju Golden Week. Dari akhir April hingga awal Mei di Jepang, beberapa hari libur nasional datang berturut-turut. Perusahaan saya tahun ini juga libur selama tujuh hari dari tanggal 29 April sampai tanggal 5 Mei. Setiap kali melihat kalender di atas meja, hati saya terasa berdebar gembira. Dalam sembilan hari lagi, liburan panjang pun akan dimulai.',
      },
      {
        jp: 'ゴールデンウィークの予定は、もう先月にぜんぶ決めました。最初の二日間は、遠くに住んでいる両親の家へ帰ります。母の手料理を食べながら、ゆっくり話をするつもりです。五月一日からは大学時代の友達と二人で北海道へ二泊三日の旅行に行きます。飛行機とホテルの予約も終わりましたから、とても安心です。',
        id: 'Rencana untuk Golden Week sudah saya tentukan semua pada bulan lalu. Dua hari pertama saya akan pulang ke rumah orang tua yang tinggal jauh. Sambil makan masakan buatan ibu, saya berencana mengobrol dengan santai. Mulai tanggal 1 Mei saya akan berwisata tiga hari dua malam ke Hokkaido berdua dengan teman semasa universitas. Pemesanan pesawat dan hotel juga sudah selesai, jadi sangat tenang.',
      },
      {
        jp: '旅行から帰ってきたあとの五月四日と五日は、家でゆっくり過ごします。たくさん写真を撮ってきますから、パソコンでアルバムを作る予定です。お休みの前に会社の仕事をぜんぶ終わらせなければなりません。今週と来週は少し忙しいですが、楽しい休みを考えてがんばります。いい天気が続くといいなと思っています。',
        id: 'Pada tanggal 4 dan 5 Mei setelah pulang dari perjalanan, saya akan bersantai di rumah. Karena saya akan mengambil banyak foto, saya berencana membuat album di komputer. Sebelum liburan, saya harus menyelesaikan semua pekerjaan kantor. Minggu ini dan minggu depan sedikit sibuk, tetapi saya akan berusaha keras sambil membayangkan liburan yang menyenangkan. Saya berharap cuaca cerah terus berlanjut.',
      },
    ],
    questions: [
      {
        questionJp: '今年の「私」の会社のゴールデンウィークは何日間ですか。',
        questionId: 'Berapa hari libur Golden Week perusahaan "saya" tahun ini?',
        options: [
          '三日間です。',
          '五日間です。',
          '九日間です。',
          '七日間です。',
        ],
        optionsId: [
          'Tiga hari.',
          'Lima hari.',
          'Sembilan hari.',
          'Tujuh hari.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 1 tertulis 「私の会社も今年は四月二十九日から五月五日まで七日間のお休みです。」 (Perusahaan saya tahun ini juga libur selama tujuh hari dari 29 April sampai 5 Mei).',
      },
      {
        questionJp: '「私」はだれと北海道へ旅行に行きますか。',
        questionId: 'Dengan siapa "saya" pergi berwisata ke Hokkaido?',
        options: [
          '大学時代の友達です。',
          '両親です。',
          '会社の人です。',
          '一人で行きます。',
        ],
        optionsId: [
          'Teman semasa universitas.',
          'Orang tua.',
          'Orang dari perusahaan.',
          'Pergi sendirian.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 2 tertulis 「五月一日からは大学時代の友達と二人で北海道へ二泊三日の旅行に行きます。」 (Mulai 1 Mei pergi berwisata tiga hari dua malam ke Hokkaido berdua dengan teman semasa universitas).',
      },
      {
        questionJp: '「私」は五月四日と五日に何をする予定ですか。',
        questionId: 'Apa yang direncanakan "saya" pada tanggal 4 dan 5 Mei?',
        options: [
          '会社へ行って仕事をします。',
          '家でゆっくり過ごしてアルバムを作ります。',
          '両親の家へ帰って手料理を食べます。',
          '飛行機とホテルを予約します。',
        ],
        optionsId: [
          'Pergi ke kantor untuk bekerja.',
          'Bersantai di rumah dan membuat album foto.',
          'Pulang ke rumah orang tua dan makan masakan rumahan.',
          'Memesan pesawat dan hotel.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「旅行から帰ってきたあとの五月四日と五日は、家でゆっくり過ごします。たくさん写真を撮ってきますから、パソコンでアルバムを作る予定です。」 (Tanggal 4 dan 5 Mei bersantai di rumah dan berencana membuat album di komputer).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Perubahan Jadwal Saat Musim Gugur yang Cepat Gelap',
    titleJp: '日が短くなった秋のスケジュール',
    paragraphs: [
      {
        jp: '十月に入ってから、毎日夕方になるのがとても早くなりました。八月のころは夕方六時半でも外が明るかったです。でも、今は午後五時にはもう暗くなり始めます。風もすずしくなって、夜になると少し寒いです。季節が変わりましたから、私も毎日のスケジュールを少し変えました。',
        id: 'Sejak memasuki bulan Oktober, setiap hari sore menjadi datang sangat cepat. Pada bulan Agustus, pukul 06.30 sore pun di luar masih terang. Namun, sekarang pukul 05.00 sore langit sudah mulai gelap. Angin juga menjadi sejuk dan saat malam terasa agak dingin. Karena musim telah berubah, saya pun sedikit mengubah jadwal sehari-hari saya.',
      },
      {
        jp: '夏の間は、夕方五時半から公園で三十分ぐらい走っていました。でも、今はその時間にもう暗いので、危ないと思います。ですから、走る時間を朝に変えることにしました。今は毎朝六時半に起きて、七時から公園を走っています。秋の朝の空気はきれいで、走ると頭がすっきりします。',
        id: 'Selama musim panas, saya biasa berlari sekitar tiga puluh menit di taman mulai pukul 05.30 sore. Namun, sekarang pada jam itu sudah gelap sehingga menurut saya berbahaya. Oleh karena itu, saya memutuskan mengubah waktu berlari menjadi pagi hari. Sekarang setiap pagi saya bangun pukul 06.30 dan berlari di taman mulai pukul 07.00. Udara pagi musim gugur bersih dan berlari membuat kepala terasa segar.',
      },
      {
        jp: '夕方の買い物も、以前より一時間ぐらい早く行くようにしています。明るいうちにスーパーへ行って、五時前には家へ帰ります。家に帰るのが早くなりましたから、晩ごはんを作る時間も増えました。夜はあたたかいシチューやスープをゆっくり作ります。秋は夜が長いので、食後に本を読む時間もできてうれしいです。',
        id: 'Belanja sore pun saya usahakan pergi sekitar satu jam lebih awal daripada sebelumnya. Saya pergi ke supermarket selagi masih terang, dan sebelum pukul 05.00 sudah pulang ke rumah. Karena pulang ke rumah menjadi lebih awal, waktu untuk memasak makan malam pun bertambah. Pada malam hari saya memasak semur hangat atau sup dengan santai. Karena malam di musim gugur panjang, saya senang punya waktu membaca buku setelah makan.',
      },
    ],
    questions: [
      {
        questionJp: '「私」はどうして公園を走る時間を変えましたか。',
        questionId: 'Mengapa "saya" mengubah waktu berlari di taman?',
        options: [
          '夕方は公園が閉まっているからです。',
          '夕方はもう暗くて危ないと思うからです。',
          '夕方にスーパーでアルバイトを始めたからです。',
          '朝の方が人が少なくて暑いからです。',
        ],
        optionsId: [
          'Karena pada sore hari taman sudah tutup.',
          'Karena pada sore hari sudah gelap sehingga dirasa berbahaya.',
          'Karena mulai kerja paruh waktu di supermarket pada sore hari.',
          'Karena pada pagi hari orang lebih sedikit dan panas.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「でも、今はその時間にもう暗いので、危ないと思います。ですから、走る時間を朝に変えることにしました。」 (Namun sekarang pada jam itu sudah gelap sehingga berbahaya, maka saya mengubah waktu berlari ke pagi hari).',
      },
      {
        questionJp: '今、「私」は何時から公園を走っていますか。',
        questionId: 'Sekarang, mulai pukul berapa "saya" berlari di taman?',
        options: [
          '夕方五時半からです。',
          '朝六時半からです。',
          '朝七時からです。',
          '夕方五時からです。',
        ],
        optionsId: [
          'Mulai pukul 05.30 sore.',
          'Mulai pukul 06.30 pagi.',
          'Mulai pukul 07.00 pagi.',
          'Mulai pukul 05.00 sore.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「今は毎朝六時半に起きて、七時から公園を走っています。」 (Sekarang setiap pagi saya bangun pukul 06.30 dan berlari di taman mulai pukul 07.00).',
      },
      {
        questionJp: '家に帰るのが早くなって、どんなよいことがありましたか。',
        questionId: 'Hal baik apa yang terjadi setelah pulang ke rumah lebih awal?',
        options: [
          '友達と外で晩ごはんを食べる日が増えました。',
          '夜九時にすぐ寝られるようになりました。',
          'スーパーの買い物が安くなりました。',
          'ゆっくり料理を作ったり、本を読んだりする時間ができました。',
        ],
        optionsId: [
          'Hari untuk makan malam di luar bersama teman bertambah.',
          'Bisa langsung tidur pada pukul 09.00 malam.',
          'Belanja di supermarket menjadi lebih murah.',
          'Memiliki waktu untuk memasak dengan santai dan membaca buku.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「晩ごはんを作る時間も増えました。夜はあたたかいシチューやスープをゆっくり作ります。秋は夜が長いので、食後に本を読む時間もできてうれしいです。」 (Waktu memasak bertambah untuk membuat semur/sup dengan santai, dan ada waktu membaca buku setelah makan).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Mengatur Jadwal Belajar Sebulan Sebelum Ujian JLPT N5',
    titleJp: '日本語テスト一か月前の勉強計画',
    paragraphs: [
      {
        jp: '私は去年の十二月に日本語能力試験のN5を受けました。テストの一か月前の十一月のはじめは、とても不安でした。覚えることがまだたくさん残っていて、どこから勉強すればいいかわかりませんでした。そこで、四週間分の勉強カレンダーを作って、部屋の壁にはりました。毎日やることを決めておくと、落ち着いて勉強できました。',
        id: 'Saya mengikuti ujian JLPT N5 pada bulan Desember tahun lalu. Pada awal bulan November, satu bulan sebelum ujian, saya merasa sangat cemas. Masih banyak hal yang harus dihafal tersisa, dan saya tidak tahu harus mulai belajar dari mana. Karena itu, saya membuat kalender belajar untuk empat minggu dan menempelkannya di dinding kamar. Dengan menentukan apa yang harus dikerjakan setiap hari, saya bisa belajar dengan tenang.',
      },
      {
        jp: '一週目と二週目は、単語と文法を毎日少しずつ復習しました。平日は朝の通勤電車の中で二十分間単語を見て、夜は家で一時間文法の問題をときました。三週目は、短い文章を読む練習と聞く練習に時間をたくさん使いました。特に聞く問題が苦手でしたから、同じ音声を三回ずつ聞きました。まちがえた問題はノートにまとめて、何度も見直しました。',
        id: 'Pada minggu pertama dan kedua, saya mengulang kosakata dan tata bahasa sedikit demi sedikit setiap hari. Pada hari kerja saya melihat kosakata selama dua puluh menit di dalam kereta komuter pagi, dan malam harinya mengerjakan soal tata bahasa selama satu jam di rumah. Pada minggu ketiga, saya menggunakan banyak waktu untuk latihan membaca teks pendek dan latihan mendengarkan. Terutama karena saya lemah pada soal mendengarkan, saya mendengarkan audio yang sama tiga kali setiap soal. Soal yang salah saya rangkum di buku catatan dan saya tinjau berulang kali.',
      },
      {
        jp: '最後の四週目は、本番と同じ時間で練習テストを二回しました。最初は時間がたりませんでしたが、二回目は最後まで全部できました。テストの前の日の土曜日は、新しい勉強をしないで早めに寝ました。おかげで当日は元気な気持ちでテストを受けることができました。一月に合格の知らせが届いたとき、計画を立てて本当によかったと思いました。',
        id: 'Pada minggu keempat terakhir, saya melakukan tes latihan dua kali dengan durasi yang sama seperti ujian asli. Awalnya waktunya tidak cukup, tetapi pada percobaan kedua saya bisa menyelesaikan semuanya sampai akhir. Pada hari Sabtu sehari sebelum ujian, saya tidak mempelajari materi baru dan tidur lebih awal. Berkat itu, pada hari pelaksanaan saya bisa mengikuti ujian dengan perasaan bugar. Ketika kabar kelulusan tiba pada bulan Januari, saya merasa sangat bersyukur telah membuat rencana belajar.',
      },
    ],
    questions: [
      {
        questionJp: '「私」は一週目と二週目の平日、電車の中で何をしましたか。',
        questionId: 'Pada hari kerja minggu pertama dan kedua, apa yang dilakukan "saya" di dalam kereta?',
        options: [
          '文法の問題を一時間ときました。',
          '本番と同じ練習テストをしました。',
          '単語を二十分間見ました。',
          '同じ音声を三回ずつ聞きました。',
        ],
        optionsId: [
          'Mengerjakan soal tata bahasa selama satu jam.',
          'Melakukan tes latihan seperti ujian asli.',
          'Melihat kosakata selama dua puluh menit.',
          'Mendengarkan audio yang sama tiga kali.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「平日は朝の通勤電車の中で二十分間単語を見て、夜は家で一時間文法の問題をときました。」 (Pada hari kerja melihat kosakata selama dua puluh menit di kereta pagi, dan malam hari mengerjakan soal tata bahasa di rumah).',
      },
      {
        questionJp: '「私」は三週目にどうして同じ音声を三回ずつ聞きましたか。',
        questionId: 'Mengapa pada minggu ketiga "saya" mendengarkan audio yang sama tiga kali setiap soal?',
        options: [
          'テストの時間がたりなかったからです。',
          '日本の音楽がとても好きだったからです。',
          '先生に三回聞くように言われたからです。',
          '聞く問題が苦手だったからです。',
        ],
        optionsId: [
          'Karena waktu ujian tidak cukup.',
          'Karena sangat menyukai musik Jepang.',
          'Karena disuruh guru untuk mendengarkan tiga kali.',
          'Karena lemah pada soal mendengarkan.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「特に聞く問題が苦手でしたから、同じ音声を三回ずつ聞きました。」 (Terutama karena saya lemah pada soal mendengarkan, saya mendengarkan audio yang sama tiga kali).',
      },
      {
        questionJp: 'テストの前の日の土曜日、「私」はどう過ごしましたか。',
        questionId: 'Bagaimana "saya" menghabiskan hari Sabtu sehari sebelum ujian?',
        options: [
          '新しい勉強をしないで早めに寝ました。',
          '夜おそくまで単語と漢字を覚えました。',
          '本番と同じ練習テストを二回しました。',
          '部屋の壁に勉強カレンダーをはりました。',
        ],
        optionsId: [
          'Tidak mempelajari materi baru dan tidur lebih awal.',
          'Menghafal kosakata dan kanji sampai larut malam.',
          'Melakukan tes latihan seperti ujian asli dua kali.',
          'Menempelkan kalender belajar di dinding kamar.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「テストの前の日の土曜日は、新しい勉強をしないで早めに寝ました。」 (Pada hari Sabtu sehari sebelum ujian, saya tidak mempelajari materi baru dan tidur lebih awal).',
      },
    ],
    level: 'hard',
  },
];
