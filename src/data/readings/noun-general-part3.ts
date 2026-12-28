import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_GENERAL_PART3: QuizReadingRaw[] = [
  {
    title: 'Mengisi Formulir Kartu Perpustakaan Baru',
    titleJp: '図書館の新しいカードを作った日',
    paragraphs: [
      {
        jp: '先週の土曜日、わたしは町の大きな図書館へ行きました。家で日本語の本をたくさん読みたいので、初めて図書館のカードを作ることにしました。受付へ行くと、係の人が白い紙と黒いペンを渡してくれました。その紙には、名前と住所と電話番号を書く場所がありました。わたしは間違えないように、ゆっくり丁寧な字で書きました。',
        id: 'Hari Sabtu minggu lalu, saya pergi ke perpustakaan besar di kota. Karena ingin membaca banyak buku bahasa Jepang di rumah, saya memutuskan membuat kartu perpustakaan untuk pertama kalinya. Ketika pergi ke meja resepsionis, petugas memberikan kertas putih dan pena hitam. Di kertas itu terdapat kolom untuk menulis nama, alamat, dan nomor telepon. Agar tidak salah, saya menulisnya pelan-pelan dengan tulisan yang rapi.',
      },
      {
        jp: '紙を書いているとき、一つ分からない言葉がありました。それで、係の人に「すみません、この言葉の意味は何ですか」と質問しました。係の人はやさしい声で分かりやすく説明してくれました。わたしはすぐ理解して、最後まで全部書くことができました。紙を出すと、五分ぐらいで青い新しいカードができました。',
        id: 'Saat sedang mengisi kertas itu, ada satu kata yang tidak saya mengerti. Oleh karena itu, saya bertanya kepada petugas, "Permisi, apa arti kata ini?". Petugas menjelaskannya dengan suara ramah dan mudah dipahami. Saya langsung mengerti dan bisa menulis semuanya sampai selesai. Setelah menyerahkan kertas, dalam waktu sekitar lima menit kartu baru berwarna biru pun jadi.',
      },
      {
        jp: 'カードにはわたしの名前と番号がきれいに印刷してありました。このカードがあれば、一度に五冊まで二週間本を借りることができます。わたしはさっそく日本語の簡単な物語の本を二冊と、料理の本を一冊選びました。全部で三冊借りて、とてもうれしい気持ちで家へ帰りました。これからは毎週土曜日にこの図書館へ通うつもりです。',
        id: 'Di kartu tersebut tercetak rapi nama dan nomor saya. Dengan kartu ini, saya bisa meminjam hingga lima buku sekaligus selama dua minggu. Saya segera memilih dua buku cerita bahasa Jepang yang mudah dan satu buku masakan. Saya meminjam total tiga buku dan pulang ke rumah dengan perasaan sangat senang. Mulai sekarang, saya berencana datang rutin ke perpustakaan ini setiap hari Sabtu.',
      },
    ],
    questions: [
      {
        questionJp: 'この人は受付の白い紙に何を書きましたか。',
        questionId: 'Apa yang ditulis orang ini di kertas putih dari resepsionis?',
        options: [
          '名前と住所と電話番号です。',
          '名前と仕事と趣味です。',
          '住所と学校の番号だけです。',
          '好きな本の名前と色です。',
        ],
        optionsId: [
          'Nama, alamat, dan nomor telepon.',
          'Nama, pekerjaan, dan hobi.',
          'Hanya alamat dan nomor sekolah.',
          'Judul dan warna buku kesukaan.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama dijelaskan bahwa di kertas tersebut ada tempat untuk menulis nama, alamat, dan nomor telepon (その紙には、名前と住所と電話番号を書く場所がありました).',
      },
      {
        questionJp: 'この人は紙を書いているとき、どうして係の人に質問しましたか。',
        questionId: 'Mengapa orang ini bertanya kepada petugas saat mengisi kertas?',
        options: [
          '黒いペンが書けなかったからです。',
          'カードの番号が分からなかったからです。',
          '一つ分からない言葉があったからです。',
          '図書館の休みの日を知りたかったからです。',
        ],
        optionsId: [
          'Karena pena hitamnya tidak bisa dipakai menulis.',
          'Karena tidak tahu nomor kartunya.',
          'Karena ada satu kata yang tidak dimengerti.',
          'Karena ingin tahu hari libur perpustakaan.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan 「紙を書いているとき、一つ分からない言葉がありました。それで、係の人に…質問しました。」 (Saat menulis kertas ada satu kata yang tidak dimengerti, sehingga ia bertanya kepada petugas).',
      },
      {
        questionJp: 'この人はその日、本を何冊借りましたか。',
        questionId: 'Berapa buku yang dipinjam orang ini pada hari itu?',
        options: [
          '一冊です。',
          '二冊です。',
          '五冊です。',
          '三冊です。',
        ],
        optionsId: [
          'Satu buku.',
          'Dua buku.',
          'Lima buku.',
          'Tiga buku.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga tertulis 「日本語の簡単な物語の本を二冊と、料理の本を一冊選びました。全部で三冊借りて…」 (Memilih dua buku cerita bahasa Jepang dan satu buku masakan, total meminjam tiga buku).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Beristirahat di Rumah Saat Demam dan Masuk Angin',
    titleJp: '熱と風邪で家で休んだ一日',
    paragraphs: [
      {
        jp: '昨日の朝、目が覚めたとき、体がとてもだるかったです。体温計で計ってみると、三十八度の熱がありました。前の日に雨の中を歩いて帰りましたから、風邪をひいたようでした。わたしは朝八時に学校の電話番号を見て、先生に電話をしました。病気で今日の授業を休むことを伝えると、先生は「ゆっくり休んでください」と言ってくれました。',
        id: 'Kemarin pagi, saat bangun tidur, tubuh saya terasa sangat lemas. Ketika saya ukur dengan termometer, saya demam tiga puluh delapan derajat. Karena hari sebelumnya saya pulang berjalan kaki di tengah hujan, sepertinya saya terkena masuk angin. Pada pukul delapan pagi saya melihat nomor telepon sekolah dan menelepon guru. Saat saya memberi tahu bahwa saya absen pelajaran hari ini karena sakit, guru berkata, "Tolong beristirahatlah dengan tenang."',
      },
      {
        jp: '電話のあと、わたしは温かいお茶を飲んで、病院の薬を飲みました。午前中はずっとベッドで静かに寝ていました。昼ごろ、同じクラスのサントスさんが心配してメッセージを送ってくれました。今日の授業の内容と、明日の宿題のページを親切に教えてくれました。わたしは「ありがとう、助かります」と返事を書きました。',
        id: 'Setelah menelepon, saya minum teh hangat dan meminum obat dari rumah sakit. Sepanjang pagi saya terus tidur dengan tenang di tempat tidur. Sekitar siang hari, teman sekelas saya, Santos, merasa khawatir dan mengirim pesan. Ia dengan ramah memberi tahu isi pelajaran hari ini dan halaman PR untuk besok. Saya membalas, "Terima kasih, sangat membantu."',
      },
      {
        jp: '夕方になると、熱は三十六度五分まで下がりました。お腹がすいたので、温かいおかゆとりんごを少し食べました。夜も早く寝たおかげで、今朝はとても元気になりました。学校へ行って、サントスさんにお礼を言おうと思います。これからは雨の日に必ず傘を持って出るつもりです。',
        id: 'Menjelang sore, demam saya turun hingga tiga puluh enam koma lima derajat. Karena lapar, saya makan sedikit bubur hangat dan apel. Berkat tidur cepat juga di malam hari, pagi ini saya menjadi sangat sehat. Saya berencana pergi ke sekolah dan mengucapkan terima kasih kepada Santos. Mulai sekarang, saya berniat selalu membawa payung saat hari hujan.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はどうして風邪をひいたと思っていますか。',
        questionId: 'Mengapa orang ini mengira dirinya terkena masuk angin?',
        options: [
          '冷たい飲み物をたくさん飲んだからです。',
          '前の日に雨の中を歩いて帰ったからです。',
          '夜遅くまで宿題をしていたからです。',
          '窓を開けたまま寝てしまったからです。',
        ],
        optionsId: [
          'Karena minum banyak minuman dingin.',
          'Karena hari sebelumnya pulang berjalan kaki di tengah hujan.',
          'Karena mengerjakan PR sampai larut malam.',
          'Karena tertidur dengan jendela terbuka.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyatakan 「前の日に雨の中を歩いて帰りましたから、風邪をひいたようでした。」 (Karena hari sebelumnya berjalan kaki pulang di tengah hujan, sepertinya terkena masuk angin).',
      },
      {
        questionJp: 'サントスさんはメッセージで何を教えてくれましたか。',
        questionId: 'Apa yang diberi tahu oleh Santos melalui pesan?',
        options: [
          '近くの病院の電話番号と住所です。',
          '来週のテストの答えです。',
          '今日の授業の内容と明日の宿題のページです。',
          '温かいおかゆの作り方です。',
        ],
        optionsId: [
          'Nomor telepon dan alamat rumah sakit terdekat.',
          'Jawaban ujian minggu depan.',
          'Isi pelajaran hari ini dan halaman PR besok.',
          'Cara membuat bubur hangat.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua tertulis 「今日の授業の内容と、明日の宿題のページを親切に教えてくれました。」 (Dengan ramah memberi tahu isi pelajaran hari ini dan halaman PR besok).',
      },
      {
        questionJp: 'この人の熱はいつ下がりましたか。',
        questionId: 'Kapan demam orang ini turun?',
        options: [
          '昨日の夕方です。',
          '昨日の朝八時です。',
          '昨日の昼ごろです。',
          'まだ下がっていません。',
        ],
        optionsId: [
          'Kemarin sore.',
          'Kemarin pukul delapan pagi.',
          'Kemarin sekitar siang.',
          'Belum turun.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga disebutkan 「夕方になると、熱は三十六度五分まで下がりました。」 (Ketika sore tiba, demam turun sampai 36,5 derajat).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Suara Hujan dan Musik Favorit di Hari Minggu',
    titleJp: '雨の音と日曜日の音楽',
    paragraphs: [
      {
        jp: '先週の日曜日は、朝からずっと雨が降っていました。外へ散歩に行くことができなかったので、家でゆっくり過ごすことにしました。窓を少し開けると、静かな雨の音が聞こえてきました。わたしは雨の音を聞きながら、温かいコーヒーを入れました。部屋の中がコーヒーのいいにおいになって、とてもリラックスできました。',
        id: 'Hari Minggu minggu lalu, hujan turun terus sejak pagi. Karena tidak bisa pergi jalan-jalan ke luar, saya memutuskan menghabiskan waktu dengan santai di rumah. Saat membuka jendela sedikit, terdengar suara hujan yang tenang. Sambil mendengarkan suara hujan, saya menyeduh kopi hangat. Di dalam kamar tercium aroma kopi yang harum sehingga saya bisa merasa sangat rileks.',
      },
      {
        jp: 'わたしの趣味は音楽を聞くことと、絵を描くことです。その日はパソコンで大好きな日本の古い歌を流しました。やさしいピアノの音と歌手の声が、雨の日にぴったりでした。音楽を聞きながら、いろいろな色の色鉛筆を使って、窓の外の風景を描きました。青い傘をさして歩く人の絵が、とてもきれいに描けました。',
        id: 'Hobi saya adalah mendengarkan musik dan menggambar. Hari itu saya memutar lagu lama Jepang kesukaan saya di komputer. Suara piano yang lembut dan suara penyanyinya sangat cocok dengan hari hujan. Sambil mendengarkan musik, saya menggunakan pensil warna berbagai warna untuk menggambar pemandangan di luar jendela. Gambar orang yang berjalan memakai payung biru berhasil tergambar dengan sangat indah.',
      },
      {
        jp: '午後はソファーに座って、前に借りた映画を二時間ぐらい見ました。少し悲しい話でしたが、最後の歌がとてもすてきでした。映画が終わるころには、外は晴れてきれいな夕焼けが見えました。外出しなくても、家で音楽や映画を楽しむ休日は最高だと思いました。次の雨の日も、また同じようにゆっくり過ごしたいです。',
        id: 'Sore harinya saya duduk di sofa dan menonton film yang sebelumnya dipinjam selama sekitar dua jam. Meskipun ceritanya sedikit sedih, lagu di bagian akhirnya sangat indah. Saat film berakhir, di luar sudah cerah dan terlihat matahari terbenam yang indah. Saya berpikir bahwa hari libur dengan menikmati musik dan film di rumah meski tanpa pergi keluar itu luar biasa. Pada hari hujan berikutnya pun, saya ingin menghabiskan waktu dengan santai seperti itu lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はどうして先週の日曜日、家で過ごしましたか。',
        questionId: 'Mengapa orang ini menghabiskan hari Minggu minggu lalu di rumah?',
        options: [
          '宿題がたくさんあったからです。',
          '朝からずっと雨が降っていたからです。',
          '風邪をひいて熱があったからです。',
          '友達が家へ遊びに来たからです。',
        ],
        optionsId: [
          'Karena ada banyak PR.',
          'Karena sejak pagi terus turun hujan.',
          'Karena terkena flu dan demam.',
          'Karena teman datang bermain ke rumah.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menjelaskan 「先週の日曜日は、朝からずっと雨が降っていました。外へ散歩に行くことができなかったので、家でゆっくり過ごすことにしました。」 (Sejak pagi terus turun hujan sehingga tidak bisa jalan-jalan keluar dan memilih bersantai di rumah).',
      },
      {
        questionJp: 'この人は色鉛筆を使って何を描きましたか。',
        questionId: 'Apa yang digambar orang ini menggunakan pensil warna?',
        options: [
          '大好きな歌手の顔です。',
          '部屋の中のコーヒーとパソコンです。',
          '映画に出てくる動物です。',
          '窓の外の風景と青い傘をさした人です。',
        ],
        optionsId: [
          'Wajah penyanyi kesukaannya.',
          'Kopi dan komputer di dalam kamar.',
          'Hewan yang muncul di film.',
          'Pemandangan di luar jendela dan orang yang memakai payung biru.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua tertulis 「いろいろな色の色鉛筆を使って、窓の外の風景を描きました。青い傘をさして歩く人の絵が、とてもきれいに描けました。」.',
      },
      {
        questionJp: '映画が終わったとき、外の天気はどうでしたか。',
        questionId: 'Bagaimana cuaca di luar ketika film selesai?',
        options: [
          '晴れてきれいな夕焼けが見えました。',
          'まだ強い雨が降っていました。',
          '雪が降り始めました。',
          '風がとても強かったです。',
        ],
        optionsId: [
          'Cerah dan terlihat matahari terbenam yang indah.',
          'Masih turun hujan deras.',
          'Mulai turun salju.',
          'Anginnya sangat kencang.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan 「映画が終わるころには、外は晴れてきれいな夕焼けが見えました。」 (Saat film berakhir, di luar cerah dan terlihat matahari terbenam yang indah).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Berlatih Olahraga Bulu Tangkis Bersama Teman',
    titleJp: '友達とのバドミントンの練習',
    paragraphs: [
      {
        jp: 'わたしは先月から、毎週水曜日の夜にバドミントンを始めました。平日はずっと会社でパソコンの仕事をしていて、運動が足りなかったからです。同じ会社の山田さんが「一緒にスポーツをしませんか」と誘ってくれました。最初の日は、ラケットを振るだけで腕がとても疲れました。でも、たくさん汗をかいて、とても気持ちよかったです。',
        id: 'Sejak bulan lalu, saya mulai bermain bulu tangkis setiap Rabu malam. Alasannya karena pada hari kerja saya terus bekerja memakai komputer di kantor sehingga kurang berolahraga. Yamada dari kantor yang sama mengajak, "Maukah berolahraga bersama?". Pada hari pertama, hanya dengan mengayunkan raket saja lengan saya sangat lelah. Namun, karena banyak berkeringat, rasanya sangat menyegarkan.',
      },
      {
        jp: '練習は駅の近くにある大きな体育館で、夜七時から九時まで行います。メンバーは会社の友達や近所の人など、全部で十二人ぐらいいます。最初の三十分はみんなで準備運動をして、そのあと二人ずつで練習します。わたしは先週まであまり上手じゃありませんでしたが、だんだん長く続くようになりました。山田さんが打ち方を親切に教えてくれるので、毎回とても楽しいです。',
        id: 'Latihannya diadakan di gedung olahraga besar dekat stasiun dari pukul tujuh sampai sembilan malam. Anggotanya terdiri dari teman kantor dan tetangga sekitar, total ada sekitar dua belas orang. Tiga puluh menit pertama semuanya melakukan pemanasan, lalu setelah itu berlatih berpasangan dua orang. Sampai minggu lalu saya belum begitu pandai, tetapi lama-kelamaan pukulan bisa berlangsung lebih lama. Karena Yamada mengajari cara memukul dengan ramah, setiap pertemuan terasa sangat menyenangkan.',
      },
      {
        jp: '来月の最後の日曜日には、チームの小さな大会とパーティーがあります。大会のあとで、みんなで近くのレストランへ行って夕食を食べる予定です。わたしは今、大会で一回でも勝つために、一生懸命練習しています。新しい趣味ができて、毎週水曜日がとても楽しみになりました。これからも元気な体を保つために、バドミントンを続けたいです。',
        id: 'Pada hari Minggu terakhir bulan depan, ada turnamen kecil tim dan pesta. Setelah turnamen, semuanya berencana pergi ke restoran terdekat untuk makan malam. Sekarang saya berlatih dengan sungguh-sungguh agar bisa menang setidaknya satu kali di turnamen. Karena mendapatkan hobi baru, setiap hari Rabu menjadi sangat saya nantikan. Ke depannya saya ingin terus bermain bulu tangkis agar tetap menjaga tubuh yang sehat.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はどうしてバドミントンを始めましたか。',
        questionId: 'Mengapa orang ini mulai bermain bulu tangkis?',
        options: [
          '学校の授業で必要だったからです。',
          '小さいころからバドミントンの選手だったからです。',
          '仕事でパソコンばかり使っていて、運動が足りなかったからです。',
          '体育館が家のすぐ隣にあるからです。',
        ],
        optionsId: [
          'Karena diperlukan untuk pelajaran sekolah.',
          'Karena sejak kecil adalah atlet bulu tangkis.',
          'Karena terus memakai komputer saat bekerja dan kurang olahraga.',
          'Karena gedung olahraganya tepat di sebelah rumah.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyatakan 「平日はずっと会社でパソコンの仕事をしていて、運動が足りなかったからです。」 (Karena hari kerja terus bekerja di depan komputer di kantor sehingga kurang olahraga).',
      },
      {
        questionJp: '練習の最初の三十分は何をしますか。',
        questionId: 'Apa yang dilakukan pada tiga puluh menit pertama latihan?',
        options: [
          'みんなで準備運動をします。',
          'レストランで夕食を食べます。',
          '山田さんと試合をします。',
          '体育館の掃除をします。',
        ],
        optionsId: [
          'Semuanya melakukan pemanasan.',
          'Makan malam di restoran.',
          'Bertanding melawan Yamada.',
          'Membersihkan gedung olahraga.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyebutkan 「最初の三十分はみんなで準備運動をして、そのあと二人ずつで練習します。」 (Tiga puluh menit pertama semuanya melakukan pemanasan).',
      },
      {
        questionJp: '来月の最後の日曜日には何がありますか。',
        questionId: 'Ada acara apa pada hari Minggu terakhir bulan depan?',
        options: [
          '会社の大きい会議があります。',
          '新しいラケットを買いに行きます。',
          '体育館が休みになります。',
          'チームの小さな大会とパーティーがあります。',
        ],
        optionsId: [
          'Ada rapat besar perusahaan.',
          'Pergi membeli raket baru.',
          'Gedung olahraganya libur.',
          'Ada turnamen kecil tim dan pesta.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga tertulis 「来月の最後の日曜日には、チームの小さな大会とパーティーがあります。」 (Pada hari Minggu terakhir bulan depan ada turnamen kecil tim dan pesta).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Belajar Bahasa Inggris dan Bertukar Bahasa dengan Teman Baru',
    titleJp: '英語の勉強と新しい友達',
    paragraphs: [
      {
        jp: '今月から、わたしは大学の図書館でアメリカ人のマイクさんと勉強を始めました。マイクさんは日本語を勉強していて、わたしは英語を勉強しています。二人は毎週火曜日の午後に二時間だけ会うことにしました。最初の五十分は英語だけで話して、次の五十分は日本語だけで話します。お互いに間違えた言葉や文法を優しく直します。',
        id: 'Mulai bulan ini, saya mulai belajar bersama Mike, orang Amerika, di perpustakaan universitas. Mike sedang belajar bahasa Jepang, sedangkan saya sedang belajar bahasa Inggris. Kami berdua memutuskan bertemu hanya dua jam setiap Selasa siang. Lima puluh menit pertama kami berbicara hanya dalam bahasa Inggris, dan lima puluh menit berikutnya hanya dalam bahasa Jepang. Kami saling memperbaiki kata atau tata bahasa yang salah dengan ramah.',
      },
      {
        jp: '昨日の勉強会では、お互いの国の食べ物や旅行について話しました。わたしが英語の問題で分からないところを質問すると、マイクさんは簡単な言葉で答えを教えてくれました。反対に、マイクさんが漢字の意味を聞いたとき、わたしが絵を描いて説明しました。二人でたくさん笑いながら勉強したので、二時間があっという間に終わりました。一人で教科書を読むより、ずっと頭に入りました。',
        id: 'Pada sesi belajar kemarin, kami berbicara tentang makanan dan perjalanan wisata dari negara masing-masing. Ketika saya menanyakan bagian yang tidak saya pahami pada soal bahasa Inggris, Mike memberi tahu jawabannya dengan kata-kata yang mudah. Sebaliknya, saat Mike menanyakan arti kanji, saya menjelaskannya sambil menggambar. Karena kami belajar sambil banyak tertawa, dua jam berlalu begitu cepat. Dibandingkan membaca buku pelajaran sendirian, materinya jauh lebih mudah masuk ke kepala.',
      },
      {
        jp: '勉強のあと、大学の前のカフェで一緒にお茶を飲みました。マイクさんは来月の日本語のテストに合格したいと言っていました。わたしも今年中に英語で映画を見られるようになりたいです。来週の火曜日は、お互いに好きな歌を紹介する約束をしました。新しい友達と一緒に勉強できて、本当にうれしいです。',
        id: 'Setelah belajar, kami minum teh bersama di kafe depan universitas. Mike berkata bahwa ia ingin lulus ujian bahasa Jepang bulan depan. Saya pun ingin bisa menonton film dalam bahasa Inggris sebelum akhir tahun ini. Untuk Selasa minggu depan, kami berjanji saling memperkenalkan lagu kesukaan masing-masing. Saya benar-benar senang bisa belajar bersama teman baru.',
      },
    ],
    questions: [
      {
        questionJp: '二人はいつ、どこで一緒に勉強しますか。',
        questionId: 'Kapan dan di mana mereka berdua belajar bersama?',
        options: [
          '毎週月曜日の朝、カフェで勉強します。',
          '毎週火曜日の午後、大学の図書館で勉強します。',
          '毎週水曜日の夜、マイクさんの家で勉強します。',
          '毎週金曜日の午後、教室で勉強します。',
        ],
        optionsId: [
          'Setiap Senin pagi di kafe.',
          'Setiap Selasa siang di perpustakaan universitas.',
          'Setiap Rabu malam di rumah Mike.',
          'Setiap Jumat siang di ruang kelas.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan 「大学の図書館でアメリカ人のマイクさんと勉強を始めました…二人は毎週火曜日の午後に二時間だけ会うことにしました。」 (Setiap Selasa siang di perpustakaan universitas).',
      },
      {
        questionJp: 'マイクさんが漢字の意味を聞いたとき、この人はどうやって説明しましたか。',
        questionId: 'Bagaimana orang ini menjelaskan saat Mike menanyakan arti kanji?',
        options: [
          '電子辞書を貸してあげました。',
          '英語の長い手紙を書きました。',
          '絵を描いて説明しました。',
          '先生に電話して聞きました。',
        ],
        optionsId: [
          'Meminjamkan kamus elektronik.',
          'Menulis surat panjang dalam bahasa Inggris.',
          'Menjelaskannya sambil menggambar.',
          'Menelepon guru untuk bertanya.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua tertulis 「マイクさんが漢字の意味を聞いたとき、わたしが絵を描いて説明しました。」 (Saat Mike menanyakan arti kanji, saya menggambar untuk menjelaskannya).',
      },
      {
        questionJp: '来週の火曜日に、二人は何をする約束をしましたか。',
        questionId: 'Apa yang mereka janjikan untuk dilakukan pada hari Selasa minggu depan?',
        options: [
          '一緒に英語の映画を見に行きます。',
          '図書館で日本語のテストを受けます。',
          'お互いの国の料理を作ります。',
          'お互いに好きな歌を紹介します。',
        ],
        optionsId: [
          'Pergi menonton film bahasa Inggris bersama.',
          'Mengikuti ujian bahasa Jepang di perpustakaan.',
          'Membuat masakan negara masing-masing.',
          'Saling memperkenalkan lagu kesukaan.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyatakan 「来週の火曜日は、お互いに好きな歌を紹介する約束をしました。」 (Hari Selasa minggu depan berjanji saling memperkenalkan lagu kesukaan).',
      },
    ],
    level: 'medium',
  },
];
