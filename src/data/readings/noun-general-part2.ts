import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_GENERAL_PART2: QuizReadingRaw[] = [
  {
    title: 'Pengumuman Jadwal Libur dan Ujian Kanji di Papan Tulis',
    titleJp: '黒板の休みと漢字テストのお知らせ',
    paragraphs: [
      {
        jp: '今朝、教室へ入ると、黒板に先生のお知らせが書いてありました。来週の月曜日は学校の休みですから、授業がありません。でも、水曜日の二時間目に大切な漢字テストがあります。テストの範囲は教科書の五十ページから八十ページまでです。漢字は全部で五十個出ますから、よく復習してくださいと書いてありました。',
        id: 'Pagi ini, saat saya masuk ke ruang kelas, ada pengumuman dari guru yang tertulis di papan tulis. Hari Senin minggu depan adalah hari libur sekolah, jadi tidak ada pelajaran. Namun, pada jam pelajaran kedua hari Rabu ada ujian kanji yang penting. Cakupan ujiannya adalah dari halaman lima puluh sampai halaman delapan puluh di buku pelajaran. Tertulis juga bahwa akan keluar lima puluh huruf kanji seluruhnya, jadi harap mengulang pelajaran dengan baik.',
      },
      {
        jp: 'お知らせの下には、持ち物についても書いてありました。テストの日は黒い鉛筆と消しゴムを必ず持ってきてください。辞書や携帯電話は机の上に置くことができません。もし水曜日に病気で休むときは、朝八時半までに学校へ電話しなければなりません。遅刻すると、テストを受ける時間が短くなりますから、気をつけましょう。',
        id: 'Di bawah pengumuman tersebut, tertulis juga mengenai barang yang harus dibawa. Pada hari ujian, harap selalu membawa pensil hitam dan penghapus. Kamus dan telepon genggam tidak boleh diletakkan di atas meja. Jika pada hari Rabu tidak masuk karena sakit, harus menelepon sekolah sebelum pukul setengah sembilan pagi. Kalau terlambat, waktu untuk mengerjakan ujian akan menjadi lebih singkat, jadi mari berhati-hati.',
      },
      {
        jp: 'わたしは黒板のお知らせをすぐにノートに写しました。隣の席のタナカさんも、携帯電話で写真を撮らずに、きれいにメモしていました。月曜日は休みですが、家で漢字の練習をたくさんするつもりです。特に読み方が難しい漢字は、何度も紙に書いて覚えます。水曜日のテストで八十点以上を取りたいです。',
        id: 'Saya segera menyalin pengumuman di papan tulis itu ke dalam buku catatan. Tanaka yang duduk di sebelah saya juga mencatatnya dengan rapi tanpa memotretnya memakai ponsel. Hari Senin memang libur, tetapi saya berencana banyak berlatih kanji di rumah. Terutama kanji yang cara bacanya sulit akan saya tulis berkali-kali di kertas untuk menghafalnya. Pada ujian hari Rabu, saya ingin mendapatkan nilai delapan puluh ke atas.',
      },
    ],
    questions: [
      {
        questionJp: '漢字テストはいつありますか。',
        questionId: 'Kapan ujian kanji diadakan?',
        options: [
          '来週の月曜日の二時間目です。',
          '来週の水曜日の二時間目です。',
          '今週の水曜日の一時間目です。',
          '来週の金曜日の二時間目です。',
        ],
        optionsId: [
          'Jam pelajaran kedua hari Senin minggu depan.',
          'Jam pelajaran kedua hari Rabu minggu depan.',
          'Jam pelajaran pertama hari Rabu minggu ini.',
          'Jam pelajaran kedua hari Jumat minggu depan.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama dijelaskan bahwa Senin minggu depan libur, sedangkan ujian kanji dilaksanakan pada jam pelajaran kedua hari Rabu (水曜日の二時間目に大切な漢字テストがあります).',
      },
      {
        questionJp: 'テストの日に、机の上に置いてもいいものはどれですか。',
        questionId: 'Barang manakah yang boleh diletakkan di atas meja pada hari ujian?',
        options: [
          '小さい辞書',
          '携帯電話',
          '黒い鉛筆と消しゴム',
          '教科書とノート',
        ],
        optionsId: [
          'Kamus kecil',
          'Telepon genggam',
          'Pensil hitam dan penghapus',
          'Buku pelajaran dan buku catatan',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan siswa harus membawa pensil hitam dan penghapus (黒い鉛筆と消しゴム), sementara kamus dan ponsel tidak boleh diletakkan di atas meja.',
      },
      {
        questionJp: 'この人は来週の月曜日に何をするつもりですか。',
        questionId: 'Apa yang berencana dilakukan orang ini pada hari Senin minggu depan?',
        options: [
          '家で漢字の練習をたくさんします。',
          '学校へ行って先生に質問します。',
          'タナカさんと映画を見に行きます。',
          '朝八時半までに学校へ電話します。',
        ],
        optionsId: [
          'Banyak berlatih kanji di rumah.',
          'Pergi ke sekolah dan bertanya kepada guru.',
          'Pergi menonton film bersama Tanaka.',
          'Menelepon sekolah sebelum pukul 8.30 pagi.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis 「月曜日は休みですが、家で漢字の練習をたくさんするつもりです。」 (Meskipun hari Senin libur, saya berencana banyak berlatih kanji di rumah).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Meminjam Kamus dan Buku Catatan Teman Sekelas',
    titleJp: 'クラスメイトの辞書とノートを借りた話',
    paragraphs: [
      {
        jp: '昨日の朝、わたしは少し寝坊してしまいました。急いで家を出ましたから、大切な辞書を机の上に忘れてしまいました。しかも、一昨日の授業を風邪で休みましたから、その日のノートもありませんでした。教室に着いてから気づいて、とても困りました。授業が始まるまで、あと十分しかありませんでした。',
        id: 'Kemarin pagi, saya sedikit kesiangan. Karena keluar rumah dengan tergesa-gesa, saya melupakan kamus penting di atas meja. Terlebih lagi, karena saya absen pada pelajaran dua hari lalu akibat masuk angin, saya juga tidak punya catatan hari itu. Saya baru menyadarinya setelah sampai di kelas dan merasa sangat kebingungan. Sampai pelajaran dimulai, waktunya hanya tersisa sepuluh menit lagi.',
      },
      {
        jp: 'それで、前に座っているクラスメイトのリナさんに相談しました。リナさんはやさしく笑って、自分の電子辞書とノートを貸してくれました。リナさんのノートは字がとてもきれいで、大事な言葉に赤い線が引いてありました。例もたくさん書いてありましたから、休んだ日の文法がよく分かりました。授業中も電子辞書のおかげで、新しい言葉をすぐに調べることができました。',
        id: 'Oleh karena itu, saya berkonsultasi dengan teman sekelas yang duduk di depan, yaitu Rina. Rina tersenyum ramah dan meminjamkan kamus elektronik serta buku catatannya kepada saya. Tulisan di buku catatan Rina sangat rapi, dan kata-kata penting diberi garis merah. Karena ada banyak contoh kalimat yang tertulis, saya jadi paham dengan baik tata bahasa dari hari saat saya absen. Selama pelajaran pun, berkat kamus elektronik itu saya bisa langsung mencari arti kata-kata baru.',
      },
      {
        jp: '放課後、わたしは図書館でリナさんのノートを全部自分のノートに写しました。それから、駅前のパン屋でリナさんが好きなメロンパンを一つ買いました。今朝、学校へ行ってすぐに辞書とノートを返しました。お礼にメロンパンを渡すと、リナさんはとても喜んでくれました。これからは前の夜にかばんの中を確認しようと思います。',
        id: 'Sepulang sekolah, saya menyalin seluruh catatan Rina ke buku catatan saya sendiri di perpustakaan. Setelah itu, saya membeli satu buah roti melon kesukaan Rina di toko roti depan stasiun. Pagi ini, begitu sampai di sekolah, saya langsung mengembalikan kamus dan buku catatannya. Ketika saya memberikan roti melon sebagai ucapan terima kasih, Rina sangat senang. Mulai sekarang, saya berniat memeriksa isi tas pada malam sebelumnya.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はどうして昨日、教室で困りましたか。',
        questionId: 'Mengapa orang ini kebingungan di kelas kemarin?',
        options: [
          '学校に遅刻して先生に怒られたからです。',
          '図書館で本をなくしてしまったからです。',
          'リナさんが昨日学校を休んだからです。',
          '辞書を忘れて、一昨日のノートもなかったからです。',
        ],
        optionsId: [
          'Karena terlambat ke sekolah dan dimarahi guru.',
          'Karena menghilangkan buku di perpustakaan.',
          'Karena Rina absen sekolah kemarin.',
          'Karena lupa membawa kamus dan juga tidak punya catatan dua hari lalu.',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menjelaskan bahwa ia lupa membawa kamus karena tergesa-gesa, dan juga tidak memiliki catatan pelajaran dua hari sebelumnya karena absen sakit (大切な辞書を机の上に忘れてしまいました…その日のノートもありませんでした).',
      },
      {
        questionJp: 'リナさんのノートはどうでしたか。',
        questionId: 'Bagaimana buku catatan milik Rina?',
        options: [
          '字がきれいで、大事な言葉に赤い線が引いてありました。',
          '字が小さくて、読むのが少し難しかったです。',
          '絵がたくさんあって、例はあまりありませんでした。',
          '青いペンだけで書いてありました。',
        ],
        optionsId: [
          'Tulisannya rapi dan kata-kata penting diberi garis merah.',
          'Tulisannya kecil dan agak sulit dibaca.',
          'Banyak gambarnya, tetapi tidak banyak contoh.',
          'Hanya ditulis memakai pena biru.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyatakan 「リナさんのノートは字がとてもきれいで、大事な言葉に赤い線が引いてありました。」 (Tulisan di catatan Rina sangat rapi dan kata penting diberi garis merah).',
      },
      {
        questionJp: 'この人はいつ辞書とノートを返しましたか。',
        questionId: 'Kapan orang ini mengembalikan kamus dan buku catatan tersebut?',
        options: [
          '昨日の授業の後ですぐに返しました。',
          '昨日の夕方、図書館で返しました。',
          '今朝、学校へ行ってすぐに返しました。',
          '来週の月曜日に返すつもりです。',
        ],
        optionsId: [
          'Langsung dikembalikan setelah pelajaran kemarin.',
          'Dikembalikan kemarin sore di perpustakaan.',
          'Langsung dikembalikan pagi ini begitu sampai di sekolah.',
          'Berencana mengembalikannya hari Senin minggu depan.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「今朝、学校へ行ってすぐに辞書とノートを返しました。」 (Pagi ini, begitu pergi ke sekolah langsung mengembalikan kamus dan buku catatan).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Pengalaman Pertama Menulis Karangan Pendek Bahasa Jepang',
    titleJp: '初めての日本語の作文',
    paragraphs: [
      {
        jp: '先週の金曜日、わたしは初めて日本語で短い作文を書きました。テーマは「わたしの好きな季節」で、原稿用紙を一枚使いました。いつもは短い文だけを書いていましたから、最初は少し緊張しました。でも、自分の好きな春について書くことにしました。春は暖かくて、きれいな桜が咲くからです。',
        id: 'Jumat minggu lalu, untuk pertama kalinya saya menulis karangan pendek dalam bahasa Jepang. Temanya adalah "Musim Kesukaanku", dan saya menggunakan satu lembar kertas kotak-kotak naskah. Karena biasanya saya hanya menulis kalimat pendek, awalnya saya agak gugup. Namun, saya memutuskan untuk menulis tentang musim semi yang saya sukai. Itu karena musim semi hangat dan bunga sakura yang indah bermekaran.',
      },
      {
        jp: '書き始めると、助詞の「は」と「が」の使い方で何度も迷いました。それに、原稿用紙の正しい書き方も少し難しかったです。分からない言葉は辞書で調べて、ゆっくりていねいに書きました。全部書くのに一時間半くらいかかりました。書き終わったあとで、声に出して二回読み直しました。',
        id: 'Begitu mulai menulis, saya berkali-kali ragu dalam penggunaan partikel "wa" dan "ga". Selain itu, cara penulisan yang benar pada kertas naskah kotak-kotak juga sedikit sulit. Kata-kata yang tidak saya ketahui saya cari di kamus, lalu saya menulisnya dengan pelan dan teliti. Butuh waktu sekitar satu setengah jam untuk menulis semuanya. Setelah selesai menulis, saya membacanya ulang dua kali dengan bersuara.',
      },
      {
        jp: '今週の月曜日に、先生が作文を返してくれました。紙の上には赤いペンでいくつか直しがありましたが、最後に「よく書けましたね」とコメントがありました。先生にほめられて、とてもうれしかったです。間違いを直して、もう一回きれいに書き直しました。次は「わたしの家族」について作文を書いてみたいです。',
        id: 'Pada hari Senin minggu ini, guru mengembalikan karangan tersebut kepada saya. Di atas kertas memang ada beberapa koreksi dengan pena merah, tetapi di bagian akhir ada komentar "Sudah ditulis dengan sangat baik, ya". Saya sangat senang karena dipuji oleh guru. Saya memperbaiki kesalahannya dan menulisnya ulang sekali lagi dengan rapi. Lain kali saya ingin mencoba menulis karangan tentang "Keluargaku".',
      },
    ],
    questions: [
      {
        questionJp: 'この人が書いた作文のテーマは何でしたか。',
        questionId: 'Apa tema karangan yang ditulis orang ini?',
        options: [
          'わたしの好きな季節',
          'わたしの家族',
          '日本の有名な食べ物',
          '学校の楽しい友達',
        ],
        optionsId: [
          'Musim kesukaanku',
          'Keluargaku',
          'Makanan terkenal Jepang',
          'Teman sekolah yang menyenangkan',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan 「テーマは『わたしの好きな季節』で…」 (Temanya adalah "Musim Kesukaanku"), dan ia menulis tentang musim semi.',
      },
      {
        questionJp: '作文を書くのに、どのくらい時間がかかりましたか。',
        questionId: 'Berapa lama waktu yang dibutuhkan untuk menulis karangan tersebut?',
        options: [
          '三十分くらいかかりました。',
          '一時間くらいかかりました。',
          '二時間半くらいかかりました。',
          '一時間半くらいかかりました。',
        ],
        optionsId: [
          'Butuh sekitar 30 menit.',
          'Butuh sekitar 1 jam.',
          'Butuh sekitar 2,5 jam.',
          'Butuh sekitar 1,5 jam.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf kedua tertulis 「全部書くのに一時間半くらいかかりました。」 (Untuk menulis seluruhnya membutuhkan waktu sekitar satu setengah jam).',
      },
      {
        questionJp: '作文が返ってきたあとで、この人は何をしましたか。',
        questionId: 'Setelah karangan dikembalikan, apa yang dilakukan orang ini?',
        options: [
          'すぐにかばんにしまって帰りました。',
          '間違いを直して、もう一回きれいに書き直しました。',
          '友達と作文を交換して読みました。',
          '新しい辞書を買いに本屋へ行きました。',
        ],
        optionsId: [
          'Langsung memasukkannya ke tas dan pulang.',
          'Memperbaiki kesalahan dan menulisnya ulang dengan rapi sekali lagi.',
          'Bertukar karangan dengan teman dan membacanya.',
          'Pergi ke toko buku untuk membeli kamus baru.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga disebutkan 「間違いを直して、もう一回きれいに書き直しました。」 (Memperbaiki kesalahan lalu menulisnya ulang sekali lagi dengan rapi).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Pesan Singkat dari Guru tentang Perubahan Ruang Kelas',
    titleJp: '先生からの教室変更のメッセージ',
    paragraphs: [
      {
        jp: 'Bクラスの皆さん、おはようございます。日本語担当の山田です。今日の午後一時からの会話の授業についてお知らせします。いつも使っている二階の二〇三教室は、今朝からエアコンが故障しています。修理の人が午後から来ますから、今日はその教室を使うことができません。',
        id: 'Selamat pagi semuanya, siswa kelas B. Saya Yamada, guru penanggung jawab bahasa Jepang. Saya ingin memberitahukan mengenai kelas percakapan hari ini mulai pukul satu siang. Ruang kelas 203 di lantai dua yang biasa kita gunakan mengalami kerusakan pendingin ruangan sejak pagi ini. Karena teknisi perbaikan akan datang mulai siang hari, hari ini kita tidak bisa menggunakan ruang kelas tersebut.',
      },
      {
        jp: 'ですから、今日の会話の授業は三階の三〇五教室で行います。三〇五教室は図書館の隣にある明るい部屋です。少し広いですから、グループで話す練習がしやすいと思います。授業の時間は変わりませんから、午後一時までに三〇五教室へ集まってください。教科書と先週配ったプリントを忘れないでください。',
        id: 'Oleh karena itu, kelas percakapan hari ini akan dilaksanakan di ruang kelas 305 di lantai tiga. Ruang kelas 305 adalah ruangan terang yang berada di sebelah perpustakaan. Karena agak luas, saya rasa akan mudah untuk berlatih berbicara secara berkelompok. Waktu pelajaran tidak berubah, jadi harap berkumpul di ruang kelas 305 sebelum pukul satu siang. Jangan lupa membawa buku pelajaran dan lembar kerja yang dibagikan minggu lalu.',
      },
      {
        jp: 'なお、明日の朝の漢字の授業は、いつもの二〇三教室に戻ります。今日の午後にエアコンの修理が終わる予定ですから、安心してください。このメッセージを読んだ人は、クラスの友達にも伝えてください。特に携帯電話をあまり見ない人には、昼休みに声をかけてくださいね。では、午後三〇五教室で会いましょう。',
        id: 'Sebagai tambahan, pelajaran kanji besok pagi akan kembali ke ruang kelas 203 seperti biasa. Perbaikan pendingin ruangan dijadwalkan selesai siang ini, jadi tenang saja. Bagi yang sudah membaca pesan ini, tolong sampaikan juga kepada teman-teman sekelas. Terutama bagi yang jarang melihat ponsel, tolong beri tahu mereka saat jam istirahat siang, ya. Kalau begitu, sampai jumpa siang nanti di ruang kelas 305.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして今日、二〇三教室を使うことができませんか。',
        questionId: 'Mengapa hari ini ruang kelas 203 tidak dapat digunakan?',
        options: [
          '他のクラスがテストをしているからです。',
          '教室の掃除をしているからです。',
          'エアコンが故障して、午後から修理するからです。',
          '机といすが足りないからです。',
        ],
        optionsId: [
          'Karena kelas lain sedang mengadakan ujian.',
          'Karena ruang kelas sedang dibersihkan.',
          'Karena AC rusak dan akan diperbaiki mulai siang hari.',
          'Karena meja dan kursi tidak cukup.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menjelaskan bahwa AC di ruang 203 rusak sejak pagi dan teknisi perbaikan datang mulai siang hari (エアコンが故障しています。修理の人が午後から来ますから).',
      },
      {
        questionJp: '今日の午後の授業について、正しいのはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang pelajaran siang hari ini?',
        options: [
          '午後二時から三〇五教室で始まります。',
          '午後一時から三階の三〇五教室で行います。',
          '図書館の中で静かに自習します。',
          '教科書だけ持っていけばいいです。',
        ],
        optionsId: [
          'Dimulai pukul 2 siang di ruang 305.',
          'Dilaksanakan pukul 1 siang di ruang 305 lantai tiga.',
          'Belajar mandiri dengan tenang di dalam perpustakaan.',
          'Cukup membawa buku pelajaran saja.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyebutkan kelas percakapan dilakukan di ruang 305 lantai tiga (三階の三〇五教室) dengan waktu yang tidak berubah yaitu pukul 1 siang (午後一時まで), dan membawa buku pelajaran serta lembar kerja.',
      },
      {
        questionJp: '明日の朝の漢字の授業はどこで行いますか。',
        questionId: 'Di mana pelajaran kanji besok pagi akan diadakan?',
        options: [
          '三階の三〇五教室です。',
          '一階の大きいホールです。',
          '図書館の隣の部屋です。',
          'いつもの二〇三教室です。',
        ],
        optionsId: [
          'Di ruang 305 lantai tiga.',
          'Di aula besar lantai satu.',
          'Di ruangan sebelah perpustakaan.',
          'Di ruang 203 seperti biasa.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga tertulis 「明日の朝の漢字の授業は、いつもの二〇三教室に戻ります。」 (Pelajaran kanji besok pagi kembali ke ruang 203 seperti biasa).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Membersihkan Ruang Kelas Bersama Setelah Pelajaran',
    titleJp: '授業の後の教室の掃除',
    paragraphs: [
      {
        jp: 'わたしの学校では、毎週金曜日の授業の後にみんなで教室を掃除します。今日の授業は午後三時に終わりました。わたしたちはまず、いすを全部机の上に乗せました。それから、教室の後ろに置いてあるほうきと雑巾を取りました。学生は十二人いますから、三つのグループに分かれて掃除を始めました。',
        id: 'Di sekolah saya, setiap hari Jumat setelah pelajaran selesai, kami semua membersihkan ruang kelas. Pelajaran hari ini berakhir pada pukul tiga sore. Pertama-tama, kami menaikkan semua kursi ke atas meja. Setelah itu, kami mengambil sapu dan kain lap yang diletakkan di bagian belakang ruang kelas. Karena ada dua belas siswa, kami dibagi menjadi tiga kelompok lalu mulai bersih-bersih.',
      },
      {
        jp: 'わたしとアリさんとミンさんは、床と黒板を担当しました。アリさんがほうきで床のゴミを集めて、わたしがちりとりでゴミ箱に入れました。ミンさんはぬれた雑巾で黒板をきれいにふきました。他のグループの人は、窓を開けて窓ガラスをふいたり、本棚の本を並べ直したりしました。みんなで協力すると、掃除も楽しいです。',
        id: 'Saya, Ari, dan Min bertugas membersihkan lantai dan papan tulis. Ari mengumpulkan sampah di lantai dengan sapu, lalu saya memasukkannya ke tempat sampah dengan pengki. Min mengelap papan tulis hingga bersih menggunakan kain lap basah. Anggota kelompok lain membuka jendela lalu mengelap kaca jendela, serta merapikan kembali buku-buku di rak buku. Kalau bekerja sama dengan semua orang, bersih-bersih pun terasa menyenangkan.',
      },
      {
        jp: '二十分くらいで教室がとてもきれいになりました。いすを元に戻してから、ゴミ袋を二階のゴミ置き場へ持って行きました。最後に先生が教室を見に来て、「ぴかぴかになりましたね、ありがとう」と言いました。気持ちよく掃除が終わりましたから、そのあとみんなで駅の近くの喫茶店へ寄りました。冷たいジュースを飲みながら、週末の予定を話しました。',
        id: 'Dalam waktu sekitar dua puluh menit, ruang kelas menjadi sangat bersih. Setelah mengembalikan kursi ke posisi semula, kami membawa kantong sampah ke tempat pembuangan sampah di lantai dua. Terakhir, guru datang melihat ruang kelas dan berkata, "Sudah bersih berkilau ya, terima kasih". Karena kegiatan bersih-bersih selesai dengan perasaan lega, setelah itu kami semua mampir ke kafe dekat stasiun. Sambil minum jus dingin, kami membicarakan rencana akhir pekan.',
      },
    ],
    questions: [
      {
        questionJp: 'この学校では、いつ教室を掃除しますか。',
        questionId: 'Di sekolah ini, kapan mereka membersihkan ruang kelas?',
        options: [
          '毎日朝の授業の前です。',
          '毎週金曜日の授業の後です。',
          '毎週月曜日の昼休みです。',
          '毎月最後の土曜日です。',
        ],
        optionsId: [
          'Setiap hari sebelum pelajaran pagi.',
          'Setiap hari Jumat setelah pelajaran.',
          'Setiap hari Senin saat istirahat siang.',
          'Setiap hari Sabtu terakhir setiap bulan.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyatakan 「毎週金曜日の授業の後にみんなで教室を掃除します。」 (Setiap hari Jumat setelah pelajaran selesai, semua membersihkan ruang kelas).',
      },
      {
        questionJp: 'ミンさんは掃除のとき、何をしましたか。',
        questionId: 'Saat bersih-bersih, apa yang dilakukan Min?',
        options: [
          'ぬれた雑巾で黒板をきれいにふきました。',
          'ほうきで床のゴミを集めました。',
          '窓ガラスをふきました。',
          '本棚の本を並べ直しました。',
        ],
        optionsId: [
          'Mengelap papan tulis sampai bersih dengan kain lap basah.',
          'Mengumpulkan sampah lantai dengan sapu.',
          'Mengelap kaca jendela.',
          'Merapikan kembali buku di rak buku.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyebutkan 「ミンさんはぬれた雑巾で黒板をきれいにふきました。」 (Min mengelap papan tulis sampai bersih dengan kain lap basah).',
      },
      {
        questionJp: '掃除が終わった後、学生たちはどこへ行きましたか。',
        questionId: 'Setelah bersih-bersih selesai, ke mana para siswa pergi?',
        options: [
          'すぐ自分の家へ帰りました。',
          '学校の図書館で勉強しました。',
          '駅の近くの喫茶店へ寄りました。',
          'スーパーへ晩ご飯を買いに行きました。',
        ],
        optionsId: [
          'Langsung pulang ke rumah masing-masing.',
          'Belajar di perpustakaan sekolah.',
          'Mampir ke kafe dekat stasiun.',
          'Pergi ke supermarket membeli makan malam.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「そのあとみんなで駅の近くの喫茶店へ寄りました。」 (Setelah itu, semuanya mampir ke kafe dekat stasiun).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Rencana Pesta Perpisahan Kecil di Akhir Semester',
    titleJp: '学期末のお別れパーティーの計画',
    paragraphs: [
      {
        jp: '来週の金曜日で、今学期の日本語の授業が終わります。クラスの友達の中で、三人が来月国へ帰ることになりました。そこで、最後の授業の後で、教室で小さいお別れパーティーを開くことにしました。今日の昼休みに、クラスの全員でパーティーの計画を話し合いました。時間は午後一時半から三時半までの二時間です。',
        id: 'Pada hari Jumat minggu depan, pelajaran bahasa Jepang semester ini akan berakhir. Di antara teman-teman sekelas, ada tiga orang yang akan pulang ke negaranya bulan depan. Karena itu, setelah pelajaran terakhir, kami memutuskan mengadakan pesta perpisahan kecil di ruang kelas. Pada jam istirahat siang hari ini, seluruh anggota kelas mendiskusikan rencana pesta tersebut. Waktunya selama dua jam, dari pukul setengah dua siang sampai setengah empat sore.',
      },
      {
        jp: '食べ物と飲み物はみんなで用意することにしました。わたしとデビさんは、前の日にスーパーでお菓子とお茶と紙コップを買います。料理が上手なソフィアさんは、自分の国の甘いケーキを作って持ってきます。他の友達は教室を飾るために、きれいな色の紙で花を作ります。一人五百円ずつお金を集めることになりました。',
        id: 'Kami memutuskan menyiapkan makanan dan minuman secara bersama-sama. Saya dan Debi akan membeli camilan, teh, serta gelas kertas di supermarket sehari sebelumnya. Sofia yang pandai memasak akan membuat dan membawa kue manis dari negaranya. Teman-teman lain akan membuat bunga dari kertas berwarna indah untuk menghias ruang kelas. Kami juga sepakat mengumpulkan uang masing-masing lima ratus yen per orang.',
      },
      {
        jp: 'パーティーでは、最初にみんなでゲームをして楽しく遊びます。そのあと、国へ帰る三人にクラスからのプレゼントを渡す予定です。プレゼントは全員のメッセージを書いたアルバムにしました。秘密にしていますから、三人はきっとびっくりして喜ぶと思います。最後に先生も一緒に記念写真を撮って、いい思い出を作りたいです。',
        id: 'Pada pesta nanti, mula-mula kami akan bermain permainan bersama dengan gembira. Setelah itu, kami berencana memberikan hadiah dari kelas kepada tiga orang yang akan pulang ke negaranya. Hadiahnya berupa album yang berisi pesan dari semua orang. Karena kami merahasiakannya, saya rasa mereka bertiga pasti akan terkejut dan senang. Terakhir, kami ingin berfoto kenang-kenangan bersama guru juga untuk membuat kenangan indah.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして教室でお別れパーティーを開きますか。',
        questionId: 'Mengapa mereka mengadakan pesta perpisahan di ruang kelas?',
        options: [
          '先生の誕生日が来週だからです。',
          '新しい学生が三人来るからです。',
          '今学期のテストが全部満点だったからです。',
          '今学期が終わって、三人の友達が来月国へ帰るからです。',
        ],
        optionsId: [
          'Karena ulang tahun guru minggu depan.',
          'Karena ada tiga siswa baru yang datang.',
          'Karena semua nilai ujian semester ini sempurna.',
          'Karena semester ini berakhir dan tiga teman akan pulang ke negaranya bulan depan.',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebutkan semester ini berakhir Jumat depan dan tiga teman kelas akan pulang ke negaranya bulan depan (三人が来月国へ帰ることになりました).',
      },
      {
        questionJp: 'ソフィアさんはパーティーのために何をしますか。',
        questionId: 'Apa yang dilakukan Sofia untuk pesta tersebut?',
        options: [
          'スーパーでお菓子と紙コップを買います。',
          'きれいな色の紙で花を作ります。',
          '自分の国の甘いケーキを作って持ってきます。',
          'クラスの全員から五百円を集めます。',
        ],
        optionsId: [
          'Membeli camilan dan gelas kertas di supermarket.',
          'Membuat bunga dari kertas berwarna indah.',
          'Membuat dan membawa kue manis dari negaranya.',
          'Mengumpulkan 500 yen dari seluruh siswa kelas.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyatakan 「料理が上手なソフィアさんは、自分の国の甘いケーキを作って持ってきます。」 (Sofia yang pandai memasak akan membuat dan membawa kue manis dari negaranya).',
      },
      {
        questionJp: '国へ帰る三人へのプレゼントは何ですか。',
        questionId: 'Apa hadiah untuk tiga orang yang akan pulang ke negaranya?',
        options: [
          '全員のメッセージを書いたアルバムです。',
          '日本語の新しい辞書です。',
          'きれいな花とケーキです。',
          'クラスで撮った動画です。',
        ],
        optionsId: [
          'Album yang berisi pesan dari semua orang.',
          'Kamus bahasa Jepang baru.',
          'Bunga yang indah dan kue.',
          'Video yang direkam di kelas.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis 「プレゼントは全員のメッセージを書いたアルバムにしました。」 (Hadiahnya adalah album yang ditulisi pesan oleh semua orang).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Hobi Membaca Buku, Mendengarkan Musik, dan Menonton Anime',
    titleJp: '本と音楽とアニメの趣味',
    paragraphs: [
      {
        jp: 'わたしには好きな趣味が三つあります。本を読むことと、音楽を聴くことと、日本のアニメを見ることです。平日は仕事が忙しいですが、通勤の電車の中でよく本を読みます。最近は日本の短い物語の本を読んでいます。電車に乗っている三十分が、毎日とても楽しい時間になります。',
        id: 'Saya memiliki tiga hobi yang saya sukai. Yaitu membaca buku, mendengarkan musik, dan menonton anime Jepang. Pada hari kerja pekerjaan saya sibuk, tetapi saya sering membaca buku di dalam kereta komuter. Akhir-akhir ini saya sedang membaca buku kumpulan cerita pendek Jepang. Tiga puluh menit saat naik kereta menjadi waktu yang sangat menyenangkan setiap hari.',
      },
      {
        jp: '家へ帰ってからは、よく日本の音楽を聴きます。晩ご飯を作るときや部屋を片づけるときに、明るい歌をかけると元気が出ます。好きな歌は歌詞をノートに書いて、一緒に歌うこともあります。最初は速くて歌えませんでしたが、何度も聴くと少しずつ歌えるようになりました。音楽を聴くと、自然に新しい日本語の言葉も覚えられます。',
        id: 'Setelah pulang ke rumah, saya sering mendengarkan musik Jepang. Saat memasak makan malam atau membereskan kamar, memutar lagu yang ceria membuat saya bersemangat. Untuk lagu yang saya sukai, saya menulis liriknya di buku catatan dan terkadang ikut bernyanyi. Awalnya terlalu cepat sehingga saya tidak bisa menyanyikannya, tetapi setelah didengar berkali-kali perlahan saya jadi bisa bernyanyi. Dengan mendengarkan musik, secara alami saya juga bisa menghafal kata-kata bahasa Jepang baru.',
      },
      {
        jp: '土曜日の夜には、ソファに座って日本のアニメを見ます。特に料理や日常の生活が出てくる静かなアニメが好きです。毎週一話ずつ見るのを楽しみにしています。アニメの中でよく使われるあいさつや会話は、とても勉強になります。これからも好きな趣味を楽しみながら、日本語を続けていきたいです。',
        id: 'Pada malam hari Sabtu, saya duduk di sofa dan menonton anime Jepang. Saya terutama menyukai anime yang tenang yang menampilkan masakan atau kehidupan sehari-hari. Saya selalu menantikan menonton satu episode setiap minggu. Salam dan percakapan yang sering dipakai dalam anime sangat bermanfaat untuk belajar. Ke depannya, sambil menikmati hobi yang saya sukai, saya ingin terus melanjutkan belajar bahasa Jepang.',
      },
    ],
    questions: [
      {
        questionJp: 'この人は平日、いつ本を読みますか。',
        questionId: 'Pada hari kerja, kapan orang ini membaca buku?',
        options: [
          '通勤の電車の中で読みます。',
          '晩ご飯を作るときに読みます。',
          '会社の昼休みに読みます。',
          '夜寝る前にソファで読みます。',
        ],
        optionsId: [
          'Membaca di dalam kereta saat berangkat/pulang kerja.',
          'Membaca saat membuat makan malam.',
          'Membaca saat jam istirahat siang di kantor.',
          'Membaca di sofa sebelum tidur malam.',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan 「通勤の電車の中でよく本を読みます。」 (Sering membaca buku di dalam kereta komuter).',
      },
      {
        questionJp: 'この人は好きな日本の歌があるとき、どうしますか。',
        questionId: 'Saat ada lagu Jepang yang disukai, apa yang dilakukan orang ini?',
        options: [
          'ギターでその歌を弾きます。',
          '歌詞をノートに書いて、一緒に歌うこともあります。',
          '友達とカラオケへ行って歌います。',
          'ラジオで毎日リクエストします。',
        ],
        optionsId: [
          'Memainkan lagu tersebut dengan gitar.',
          'Menulis liriknya di buku catatan dan kadang ikut bernyanyi.',
          'Pergi ke karaoke bersama teman dan bernyanyi.',
          'Meminta lagu tersebut setiap hari di radio.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyatakan 「好きな歌は歌詞をノートに書いて、一緒に歌うこともあります。」 (Menulis lirik lagu kesukaan di catatan dan terkadang ikut bernyanyi).',
      },
      {
        questionJp: 'この人はどんなアニメが特に好きですか。',
        questionId: 'Anime seperti apa yang terutama disukai orang ini?',
        options: [
          'スポーツの試合のアニメです。',
          '昔の日本の歴史のアニメです。',
          'とてもにぎやかな音楽のアニメです。',
          '料理や日常の生活が出てくる静かなアニメです。',
        ],
        optionsId: [
          'Anime tentang pertandingan olahraga.',
          'Anime tentang sejarah Jepang zaman dahulu.',
          'Anime musik yang sangat ramai.',
          'Anime tenang yang menampilkan masakan atau kehidupan sehari-hari.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga tertulis 「特に料理や日常の生活が出てくる静かなアニメが好きです。」 (Terutama menyukai anime tenang yang menampilkan masakan atau kehidupan sehari-hari).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Belajar Bermain Gitar di Akhir Pekan',
    titleJp: '週末にギターを習う経験',
    paragraphs: [
      {
        jp: 'わたしは先月から週末にギターを習い始めました。ずっと前から楽器を弾けるようになりたいと思っていました。家の近くの小さい音楽教室を見つけて、体験レッスンを受けました。先生はとてもやさしくて、ギターの持ち方からていねいに教えてくれました。その日が楽しかったですから、毎週日曜日の午前に通うことにしました。',
        id: 'Sejak bulan lalu, saya mulai belajar bermain gitar pada akhir pekan. Sejak lama saya ingin bisa memainkan alat musik. Saya menemukan sekolah musik kecil di dekat rumah dan mengikuti kelas percobaan. Gurunya sangat baik hati dan mengajari saya dengan teliti mulai dari cara memegang gitar. Karena hari itu menyenangkan, saya memutuskan untuk datang setiap Minggu pagi.',
      },
      {
        jp: '初めてギターを弾いたときは、左手の指がとても痛くなりました。弦を強く押さえるのが難しくて、きれいな音が出ませんでした。でも、先生は「毎日十分だけでも練習すれば、すぐ慣れますよ」と言いました。わたしは先生の言葉を聞いて、平日の夜にも少しだけ練習することにしました。二週間くらいすると、指があまり痛くなくなりました。',
        id: 'Saat pertama kali memetik gitar, jari tangan kiri saya menjadi sangat sakit. Menekan senar dengan kuat terasa sulit sehingga suara yang bagus tidak keluar. Namun, guru berkata, "Kalau berlatih sepuluh menit saja setiap hari, kamu akan cepat terbiasa kok". Mendengar perkataan guru, saya memutuskan berlatih sedikit juga pada malam hari kerja. Setelah sekitar dua minggu, jari saya tidak terlalu sakit lagi.',
      },
      {
        jp: '先週の日曜日、わたしはやっと簡単な日本の歌を一曲弾けるようになりました。まだ少しゆっくりですが、最後まで止まらずに弾けました。先生も拍手してくれて、本当にうれしかったです。今はもっと難しい曲にも挑戦しています。今年の冬に、友達の前でギターを弾いてみたいです。',
        id: 'Minggu lalu, akhirnya saya bisa memainkan satu lagu Jepang yang sederhana. Meskipun masih agak pelan, saya bisa memainkannya sampai akhir tanpa berhenti. Guru pun bertepuk tangan untuk saya, dan saya benar-benar senang. Sekarang saya juga sedang menantang diri dengan lagu yang lebih sulit. Pada musim dingin tahun ini, saya ingin mencoba bermain gitar di depan teman-teman.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はいつ音楽教室へ通っていますか。',
        questionId: 'Kapan orang ini pergi ke sekolah musik?',
        options: [
          '毎週土曜日の夕方です。',
          '毎週日曜日の午後です。',
          '毎週日曜日の午前です。',
          '毎週水曜日の夜です。',
        ],
        optionsId: [
          'Setiap Sabtu sore.',
          'Setiap Minggu siang.',
          'Setiap Minggu pagi.',
          'Setiap Rabu malam.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「毎週日曜日の午前に通うことにしました。」 (Memutuskan untuk rutin pergi setiap Minggu pagi).',
      },
      {
        questionJp: '初めてギターを弾いたとき、どうでしたか。',
        questionId: 'Bagaimana rasanya saat pertama kali bermain gitar?',
        options: [
          '最初からきれいな音が出て簡単でした。',
          'ギターが重くて、持つことができませんでした。',
          '右手の指が痛くて、すぐやめました。',
          '左手の指が痛くなって、きれいな音が出ませんでした。',
        ],
        optionsId: [
          'Dari awal suaranya bagus dan mudah.',
          'Gitarnya berat sehingga tidak bisa memegangnya.',
          'Jari tangan kanan sakit sehingga langsung berhenti.',
          'Jari tangan kiri menjadi sakit dan suara yang bagus tidak keluar.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menjelaskan 「左手の指がとても痛くなりました。弦を強く押さえるのが難しくて、きれいな音が出ませんでした。」 (Jari tangan kiri menjadi sangat sakit dan suara yang bagus tidak keluar).',
      },
      {
        questionJp: '今年の冬に、この人は何をしたいですか。',
        questionId: 'Pada musim dingin tahun ini, apa yang ingin dilakukan orang ini?',
        options: [
          '新しい高いギターを買いたいです。',
          '友達の前でギターを弾いてみたいです。',
          '大きいコンサートを見に行きたいです。',
          'ピアノも習い始めたいです。',
        ],
        optionsId: [
          'Ingin membeli gitar baru yang mahal.',
          'Ingin mencoba bermain gitar di depan teman-teman.',
          'Ingin pergi menonton konser besar.',
          'Ingin mulai belajar piano juga.',
        ],
        answerIdx: 1,
        exp: 'Di kalimat terakhir paragraf ketiga tertulis 「今年の冬に、友達の前でギターを弾いてみたいです。」 (Pada musim dingin tahun ini, saya ingin mencoba bermain gitar di depan teman-teman).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Email Singkat Mengajak Teman Menonton Pertandingan Sepak Bola',
    titleJp: 'サッカーの試合に誘うメール',
    paragraphs: [
      {
        jp: 'ケンタさん、こんにちは。ユウキです。元気ですか。今度の土曜日に、市の大きいスタジアムでサッカーの試合があります。わたしが好きな青いチームと、大阪の強いチームが戦います。昨日、会社の先輩からその試合のチケットを二枚もらいました。',
        id: 'Halo Kenta. Ini Yuki. Apa kabar? Pada hari Sabtu nanti, ada pertandingan sepak bola di stadion besar kota. Tim biru kesukaan saya akan bertanding melawan tim kuat dari Osaka. Kemarin, saya mendapatkan dua lembar tiket pertandingan itu dari senior di kantor.',
      },
      {
        jp: 'ケンタさんもサッカーが好きだと言っていましたよね。もし土曜日に予定がなければ、一緒に見に行きませんか。試合は午後二時に始まりますから、一時十五分にスタジアムの前の駅で会いましょう。天気予報によると、土曜日は晴れて暖かいそうです。でも、夕方は少し涼しくなるかもしれませんから、薄い上着を持ってくるといいと思います。',
        id: 'Kenta juga pernah bilang suka sepak bola, kan? Kalau hari Sabtu tidak ada rencana, maukah pergi menonton bersama? Karena pertandingan dimulai pukul dua siang, mari kita bertemu di stasiun depan stadion pada pukul satu lewat lima belas menit. Menurut prakiraan cuaca, hari Sabtu katanya akan cerah dan hangat. Namun, sore hari mungkin akan sedikit sejuk, jadi saya rasa sebaiknya membawa jaket tipis.',
      },
      {
        jp: 'スタジアムの近くにおいしい焼きそばの店がありますから、試合の前に軽く昼ご飯を食べましょう。試合が終わるのは午後四時ごろの予定です。もしチケット代を心配していたら、先輩にもらったものですから、お金はいりませんよ。行けるかどうか、木曜日の夜までに返事をください。楽しみに待っています。',
        id: 'Di dekat stadion ada kedai yakisoba yang enak, jadi mari kita makan siang ringan sebelum pertandingan. Pertandingan dijadwalkan selesai sekitar pukul empat sore. Kalau kamu mengkhawatirkan harga tiket, tidak perlu membayar karena tiket ini pemberian senior. Tolong beri kabar sebelum Kamis malam apakah kamu bisa pergi atau tidak. Saya menunggu dengan penuh harap.',
      },
    ],
    questions: [
      {
        questionJp: 'ユウキさんはどうしてチケットを二枚持っていますか。',
        questionId: 'Mengapa Yuki memiliki dua lembar tiket?',
        options: [
          '昨日インターネットで買ったからです。',
          '会社の先輩からもらったからです。',
          'ケンタさんから預かったからです。',
          'スタジアムの前で当たったからです。',
        ],
        optionsId: [
          'Karena kemarin membelinya di internet.',
          'Karena mendapatkannya dari senior kantor.',
          'Karena dititipi oleh Kenta.',
          'Karena menang undian di depan stadion.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan 「昨日、会社の先輩からその試合のチケットを二枚もらいました。」 (Kemarin mendapat dua lembar tiket pertandingan itu dari senior di kantor).',
      },
      {
        questionJp: '二人は土曜日に何時にどこで会う予定ですか。',
        questionId: 'Pukul berapa dan di mana mereka berdua berencana bertemu pada hari Sabtu?',
        options: [
          '午後二時にスタジアムの中で会います。',
          '午後一時に焼きそばの店で会います。',
          '午後一時十五分にスタジアムの前の駅で会います。',
          '午後四時に大阪の駅で会います。',
        ],
        optionsId: [
          'Bertemu pukul 2 siang di dalam stadion.',
          'Bertemu pukul 1 siang di kedai yakisoba.',
          'Bertemu pukul 1.15 siang di stasiun depan stadion.',
          'Bertemu pukul 4 sore di stasiun Osaka.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menuliskan 「一時十五分にスタジアムの前の駅で会いましょう。」 (Mari bertemu di stasiun depan stadion pada pukul 1.15 siang).',
      },
      {
        questionJp: 'ケンタさんはいつまでに返事をしなければなりませんか。',
        questionId: 'Paling lambat kapan Kenta harus membalas email tersebut?',
        options: [
          '木曜日の夜までです。',
          '金曜日の朝までです。',
          '土曜日の昼までです。',
          '今日の夕方までです。',
        ],
        optionsId: [
          'Sebelum Kamis malam.',
          'Sebelum Jumat pagi.',
          'Sebelum Sabtu siang.',
          'Sebelum sore hari ini.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis 「行けるかどうか、木曜日の夜までに返事をください。」 (Tolong beri balasan sebelum Kamis malam apakah bisa pergi atau tidak).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Bergabung dengan Klub Fotografi di Kampus',
    titleJp: '大学の写真サークル',
    paragraphs: [
      {
        jp: 'わたしは大学の二年生で、写真サークルに入っています。入学したばかりのころ、先輩のきれいな写真を見て、このサークルに興味を持ちました。メンバーは今、男の人と女の人を合わせて二十人くらいいます。毎週水曜日の午後五時から、大学の小さい部屋で集まっています。みんな明るくて、とても仲がいいです。',
        id: 'Saya mahasiswa tahun kedua dan bergabung dalam klub fotografi. Saat baru masuk kuliah, saya melihat foto-foto indah milik senior dan menjadi tertarik dengan klub ini. Anggotanya sekarang berjumlah sekitar dua puluh orang, gabungan laki-laki dan perempuan. Setiap hari Rabu mulai pukul lima sore, kami berkumpul di sebuah ruangan kecil di universitas. Semuanya ceria dan sangat akrab.',
      },
      {
        jp: '水曜日の集まりでは、みんなが撮った写真を見せ合います。先輩が光の使い方やカメラの設定を分かりやすく教えてくれます。また、月に一回、日曜日にみんなでいろいろな場所へ写真を撮りに行きます。先月は電車で一時間くらいかけて、古い町と海の景色を撮りに行きました。昼ご飯に食べた魚もおいしくて、最高の週末でした。',
        id: 'Pada pertemuan hari Rabu, kami saling memperlihatkan foto yang sudah kami ambil. Para senior mengajarkan cara memanfaatkan cahaya dan pengaturan kamera dengan mudah dipahami. Selain itu, sebulan sekali pada hari Minggu, kami semua pergi ke berbagai tempat untuk memotret. Bulan lalu kami naik kereta sekitar satu jam untuk memotret kota tua dan pemandangan laut. Ikan yang kami makan saat makan siang juga lezat, benar-benar akhir pekan terbaik.',
      },
      {
        jp: '来月の大学の祭りで、わたしたちの写真展を開きます。一人三枚ずつ自分の好きな写真を選んで、大きい紙に印刷して飾ります。わたしは春の桜と、猫と、夕方の海の写真を出すつもりです。今は毎日準備で少し忙しいですが、たくさんの人に見に来てほしいです。写真サークルに入って、大学生活がもっと楽しくなりました。',
        id: 'Pada festival universitas bulan depan, kami akan mengadakan pameran foto. Masing-masing orang memilih tiga foto kesukaannya, lalu mencetaknya di kertas besar untuk dipajang. Saya berencana memajang foto bunga sakura musim semi, kucing, dan laut pada sore hari. Sekarang setiap hari sedikit sibuk dengan persiapan, tetapi saya berharap banyak orang datang melihatnya. Sejak masuk klub fotografi, kehidupan kampus menjadi jauh lebih menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: '写真サークルはいつ大学で集まっていますか。',
        questionId: 'Kapan klub fotografi berkumpul di universitas?',
        options: [
          '毎週月曜日の午後五時からです。',
          '毎週日曜日の朝十時からです。',
          '毎月一回の金曜日です。',
          '毎週水曜日の午後五時からです。',
        ],
        optionsId: [
          'Setiap hari Senin mulai pukul 5 sore.',
          'Setiap hari Minggu mulai pukul 10 pagi.',
          'Hari Jumat sebulan sekali.',
          'Setiap hari Rabu mulai pukul 5 sore.',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebutkan 「毎週水曜日の午後五時から、大学の小さい部屋で集まっています。」 (Berkumpul di ruangan kecil universitas setiap Rabu mulai pukul 5 sore).',
      },
      {
        questionJp: '先月の日曜日に、サークルのメンバーはどこへ写真を撮りに行きましたか。',
        questionId: 'Pada hari Minggu bulan lalu, ke mana anggota klub pergi memotret?',
        options: [
          '古い町と海の景色を撮りに行きました。',
          '山の公園へ桜を撮りに行きました。',
          '大学の近くの動物園へ行きました。',
          '東京の高いビルを撮りに行きました。',
        ],
        optionsId: [
          'Pergi memotret kota tua dan pemandangan laut.',
          'Pergi ke taman gunung memotret sakura.',
          'Pergi ke kebun binatang dekat universitas.',
          'Pergi memotret gedung tinggi di Tokyo.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menjelaskan 「先月は電車で一時間くらいかけて、古い町と海の景色を撮りに行きました。」 (Bulan lalu naik kereta sekitar satu jam untuk memotret kota tua dan pemandangan laut).',
      },
      {
        questionJp: '来月の写真展について、正しいのはどれですか。',
        questionId: 'Manakah pernyataan yang benar mengenai pameran foto bulan depan?',
        options: [
          '先輩だけが五枚ずつ写真を出します。',
          '一人三枚ずつ好きな写真を選んで飾ります。',
          '写真展は海辺の小さい部屋で開きます。',
          'この人は全部海の写真を出すつもりです。',
        ],
        optionsId: [
          'Hanya para senior yang memajang masing-masing lima foto.',
          'Setiap orang memilih dan memajang tiga foto kesukaannya.',
          'Pameran foto diadakan di ruangan kecil tepi laut.',
          'Orang ini berencana memajang semuanya foto laut.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyebutkan 「一人三枚ずつ自分の好きな写真を選んで、大きい紙に印刷して飾ります。」 (Setiap orang memilih tiga foto favoritnya, mencetaknya di kertas besar, dan memajangnya).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Berlatih Percakapan di Acara Pertukaran Bahasa',
    titleJp: '言葉の交流会で日本語を練習した話',
    paragraphs: [
      {
        jp: '先週の土曜日の午後、わたしは市の国際センターで開かれた言葉の交流会に参加しました。この交流会には、日本人と外国人がたくさん集まります。参加費は無料で、お茶とお菓子も用意されていました。わたしは日本語を話す練習をしたかったですから、友達と二人で行きました。会場には三十人くらいの人がいて、とてもにぎやかでした。',
        id: 'Pada Sabtu sore minggu lalu, saya mengikuti acara pertukaran bahasa yang diadakan di pusat internasional kota. Di acara pertukaran ini, banyak orang Jepang dan orang asing berkumpul. Biaya partisipasinya gratis, dan teh serta camilan juga telah disediakan. Karena saya ingin berlatih berbicara bahasa Jepang, saya pergi berdua dengan teman saya. Di lokasi acara ada sekitar tiga puluh orang dan suasananya sangat ramai.',
      },
      {
        jp: '交流会では、四人のグループに分かれてテーブルに座りました。わたしのテーブルには、日本語が話したい学生が二人と、親切な日本人が二人いました。まず一人ずつ自分の名前や趣味について自己紹介しました。最初は少し恥ずかしかったですが、日本人の佐藤さんがゆっくり質問してくれました。おかげで、わたしも自分の国の料理や観光地について話すことができました。',
        id: 'Di acara pertukaran, kami dibagi menjadi kelompok berempat dan duduk di meja. Di meja saya ada dua mahasiswa yang ingin berbicara bahasa Jepang dan dua orang Jepang yang ramah. Pertama-tama, satu per satu memperkenalkan diri mengenai nama dan hobi masing-masing. Awalnya saya sedikit malu, tetapi Sato yang merupakan orang Jepang mengajukan pertanyaan dengan pelan. Berkat itu, saya juga bisa bercerita tentang masakan dan tempat wisata negara saya.',
      },
      {
        jp: '三十分ごとに席を変えて、いろいろな人と話しました。わたしが間違えたときも、みんなやさしく正しい言い方を教えてくれました。二時間の交流会はあっという間に終わりました。最後に、佐藤さんと連絡先を交換して、また会う約束をしました。次の交流会も来月ありますから、ぜひまた参加したいです。',
        id: 'Setiap tiga puluh menit kami berpindah tempat duduk untuk berbicara dengan berbagai orang. Bahkan saat saya membuat kesalahan, semua orang dengan ramah mengajari ungkapan yang benar. Acara pertukaran selama dua jam itu berakhir dalam sekejap. Pada akhirnya, saya bertukar kontak dengan Sato dan berjanji untuk bertemu lagi. Karena acara pertukaran berikutnya juga akan diadakan bulan depan, saya sungguh ingin ikut lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'この交流会について、正しいのはどれですか。',
        questionId: 'Manakah pernyataan yang benar mengenai acara pertukaran bahasa ini?',
        options: [
          '参加費は無料で、お茶とお菓子がありました。',
          '大学の教室で毎週日曜日に開かれます。',
          '参加費は千円ですが、昼ご飯が出ます。',
          'この人は一人で参加しました。',
        ],
        optionsId: [
          'Biaya partisipasinya gratis, dan tersedia teh serta camilan.',
          'Diadakan setiap hari Minggu di ruang kelas universitas.',
          'Biaya partisipasinya 1.000 yen, tetapi mendapat makan siang.',
          'Orang ini ikut sendirian.',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menjelaskan 「参加費は無料で、お茶とお菓子も用意されていました。」 (Biaya partisipasi gratis, dan teh serta camilan juga disediakan).',
      },
      {
        questionJp: '交流会で、三十分ごとに何をしましたか。',
        questionId: 'Di acara pertukaran bahasa, apa yang mereka lakukan setiap 30 menit?',
        options: [
          '十分間お茶を飲んで休みました。',
          '簡単な漢字のゲームをしました。',
          '席を変えて、いろいろな人と話しました。',
          '自分の国の料理を作りました。',
        ],
        optionsId: [
          'Istirahat minum teh selama 10 menit.',
          'Bermain permainan kanji sederhana.',
          'Berpindah tempat duduk dan berbicara dengan berbagai orang.',
          'Memasak masakan negara masing-masing.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyatakan 「三十分ごとに席を変えて、いろいろな人と話しました。」 (Setiap tiga puluh menit berpindah tempat duduk dan berbicara dengan berbagai orang).',
      },
      {
        questionJp: '交流会の最後に、この人は佐藤さんと何をしましたか。',
        questionId: 'Di akhir acara pertukaran bahasa, apa yang dilakukan orang ini bersama Sato?',
        options: [
          '一緒にレストランへ晩ご飯を食べに行きました。',
          '日本の小説を一冊借りました。',
          '会場の机といすを片づけました。',
          '連絡先を交換して、また会う約束をしました。',
        ],
        optionsId: [
          'Pergi makan malam bersama ke restoran.',
          'Meminjam satu buku novel Jepang.',
          'Membereskan meja dan kursi di lokasi acara.',
          'Bertukar kontak dan berjanji untuk bertemu lagi.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyebutkan 「最後に、佐藤さんと連絡先を交換して、また会う約束をしました。」 (Terakhir, bertukar kontak dengan Sato dan berjanji bertemu lagi).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Menghafal Kosakata N5 dengan Kartu Kata dan Buku Catatan',
    titleJp: '単語カードとノートでN5の言葉を覚える',
    paragraphs: [
      {
        jp: 'わたしは今年の十二月に日本語能力試験のN5を受けるつもりです。試験のために、毎日新しい言葉を覚えています。でも、ただ教科書を見るだけでは、次の日にすぐ忘れてしまいます。それで、先月から小さい単語カードとノートを使って勉強することにしました。単語カードは百円ショップで三つ買いました。',
        id: 'Saya berencana mengikuti ujian kemampuan bahasa Jepang JLPT N5 pada bulan Desember tahun ini. Demi ujian tersebut, saya menghafal kosakata baru setiap hari. Namun, kalau hanya melihat buku pelajaran saja, keesokan harinya saya langsung lupa. Karena itu, sejak bulan lalu saya memutuskan belajar memakai kartu kosakata kecil dan buku catatan. Saya membeli tiga buah kartu kosakata di toko serba seratus yen.',
      },
      {
        jp: '単語カードの表に日本語の言葉を書いて、裏に意味と読み方を書きます。毎日十個ずつ新しいカードを作るようにしています。朝、バスを待っているときや、昼休みの短い時間にそのカードを見ます。覚えたカードは後ろに回して、まだ覚えていないカードは何度も見ます。ポケットに入りますから、どこへでも持っていけて便利です。',
        id: 'Di bagian depan kartu kosakata saya menulis kata bahasa Jepang, dan di bagian belakang saya menulis arti serta cara bacanya. Saya berusaha membuat sepuluh kartu baru setiap hari. Di pagi hari saat menunggu bus atau pada waktu singkat saat istirahat siang, saya melihat kartu-kartu itu. Kartu yang sudah hafal saya pindahkan ke belakang, sedangkan yang belum hafal saya lihat berkali-kali. Karena muat di saku, sangat praktis bisa dibawa ke mana saja.',
      },
      {
        jp: '夜、家へ帰ってからは、ノートを使って練習します。カードで覚えた言葉を使って、自分で短い例文をノートに書きます。例えば、「忙しい」を覚えたら、「今週は仕事がとても忙しいです」と書きます。例文を作ると、言葉の使い方がよく分かって、忘れにくくなります。この方法で勉強を続けて、ぜひN5に合格したいです。',
        id: 'Pada malam hari setelah pulang ke rumah, saya berlatih menggunakan buku catatan. Dengan memakai kata-kata yang dihafal dari kartu, saya menulis sendiri contoh kalimat pendek di buku catatan. Misalnya, kalau sudah hafal kata "isogashii" (sibuk), saya menulis "Minggu ini pekerjaan sangat sibuk". Dengan membuat contoh kalimat, cara penggunaan kata jadi lebih dipahami dan tidak mudah lupa. Saya ingin terus belajar dengan cara ini dan sungguh berharap lulus N5.',
      },
    ],
    questions: [
      {
        questionJp: 'この人は毎日いくつ新しい単語カードを作っていますか。',
        questionId: 'Berapa banyak kartu kosakata baru yang dibuat orang ini setiap hari?',
        options: [
          '毎日三個ずつ作ります。',
          '毎日五個ずつ作ります。',
          '毎日十個ずつ作ります。',
          '毎日二十個ずつ作ります。',
        ],
        optionsId: [
          'Membuat 3 kartu setiap hari.',
          'Membuat 5 kartu setiap hari.',
          'Membuat 10 kartu setiap hari.',
          'Membuat 20 kartu setiap hari.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyatakan 「毎日十個ずつ新しいカードを作るようにしています。」 (Berusaha membuat sepuluh kartu baru setiap hari).',
      },
      {
        questionJp: 'この人はいつ単語カードを見ますか。',
        questionId: 'Kapan orang ini melihat kartu kosakata?',
        options: [
          '夜、寝る前に部屋で見ます。',
          '朝バスを待つときや、昼休みの短い時間に見ます。',
          '日本語の授業中に先生と一緒に見ます。',
          '週末だけ図書館で見ます。',
        ],
        optionsId: [
          'Melihatnya malam hari di kamar sebelum tidur.',
          'Melihatnya pagi hari saat menunggu bus atau waktu singkat istirahat siang.',
          'Melihatnya bersama guru saat kelas bahasa Jepang.',
          'Melihatnya hanya di akhir pekan di perpustakaan.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menjelaskan 「朝、バスを待っているときや、昼休みの短い時間にそのカードを見ます。」 (Melihat kartu itu pagi hari saat menunggu bus atau pada waktu singkat istirahat siang).',
      },
      {
        questionJp: '夜、家でノートに何を書きますか。',
        questionId: 'Pada malam hari di rumah, apa yang ditulis di buku catatan?',
        options: [
          '今日あった楽しい日記を書きます。',
          '教科書の漢字を五十回書きます。',
          '友達への長い手紙を書きます。',
          '覚えた言葉を使って、自分で短い例文を書きます。',
        ],
        optionsId: [
          'Menulis buku harian menyenangkan tentang hari ini.',
          'Menulis kanji buku pelajaran sebanyak 50 kali.',
          'Menulis surat panjang untuk teman.',
          'Menulis sendiri contoh kalimat pendek memakai kata yang sudah dihafal.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyebutkan 「カードで覚えた言葉を使って、自分で短い例文をノートに書きます。」 (Memakai kata yang dihafal dari kartu untuk menulis sendiri contoh kalimat pendek di buku catatan).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Presentasi Singkat tentang Negara Asal di Kelas',
    titleJp: 'クラスでの自分の国の紹介',
    paragraphs: [
      {
        jp: '昨日の日本語の授業で、学生が一人ずつ自分の国について短い発表をしました。時間は一人三分くらいで、写真を見せながら話しました。わたしはインドネシアの有名な食べ物と、きれいなバリ島について紹介することにしました。前の日の夜、鏡の前で何回も話す練習をしました。それでも、自分の順番が近づくと、心臓がどきどきしました。',
        id: 'Pada pelajaran bahasa Jepang kemarin, para siswa satu per satu melakukan presentasi singkat tentang negara asal masing-masing. Waktunya sekitar tiga menit per orang, dan kami berbicara sambil memperlihatkan foto. Saya memutuskan untuk memperkenalkan makanan terkenal Indonesia serta Pulau Bali yang indah. Pada malam sebelumnya, saya berlatih berbicara berkali-kali di depan cermin. Meski begitu, saat giliran saya semakin dekat, jantung saya berdebar-debar.',
      },
      {
        jp: '黒板の前に立って、まず元気にあいさつしました。それから、ナシゴレンとサテの写真を大きく見せて、どんな味か説明しました。クラスの友達は「おいしそうですね」と言って、興味を持って聞いてくれました。途中で一つ言葉を忘れて少し止まりましたが、落ち着いて別の簡単な言葉で言い直しました。バリ島の青い海の写真を見せたとき、みんな「きれい」と驚いていました。',
        id: 'Berdiri di depan papan tulis, pertama-tama saya menyapa dengan penuh semangat. Lalu, saya memperlihatkan foto nasi goreng dan sate berukuran besar dan menjelaskan seperti apa rasanya. Teman-teman kelas berkata "Kelihatannya enak ya" dan mendengarkan dengan penuh minat. Di tengah jalan saya sempat lupa satu kata dan terhenti sebentar, tetapi saya tetap tenang lalu mengucapkannya ulang dengan kata lain yang sederhana. Saat saya memperlihatkan foto laut biru Pulau Bali, semua terkejut sambil berkata "Indah".',
      },
      {
        jp: '発表の後で、質問の時間がありました。友達から「バリ島へ行くなら、いつが一番いいですか」と質問されました。わたしは「雨が少なくて晴れる日が多い五月ごろがいいですよ」と答えました。先生も「声が大きくて、とても分かりやすい発表でした」とほめてくれました。とても緊張しましたが、自分の国のことを日本語で伝えられてよかったです。',
        id: 'Setelah presentasi, ada sesi tanya jawab. Seorang teman bertanya, "Kalau mau pergi ke Pulau Bali, kapan waktu yang paling bagus?". Saya menjawab, "Sekitar bulan Mei bagus karena hujannya sedikit dan banyak hari cerah". Guru juga memuji, "Suaranya lantang dan presentasinya sangat mudah dipahami". Meskipun sangat gugup, saya bersyukur bisa menyampaikan tentang negara saya dalam bahasa Jepang.',
      },
    ],
    questions: [
      {
        questionJp: 'この人は発表の前日にどんな練習をしましたか。',
        questionId: 'Latihan seperti apa yang dilakukan orang ini sehari sebelum presentasi?',
        options: [
          '先生の前で三回発表しました。',
          '鏡の前で何回も話す練習をしました。',
          '友達と図書館で原稿を書きました。',
          'バリ島の映画を見て言葉を覚えました。',
        ],
        optionsId: [
          'Presentasi tiga kali di depan guru.',
          'Berlatih berbicara berkali-kali di depan cermin.',
          'Menulis naskah di perpustakaan bersama teman.',
          'Menonton film Bali untuk menghafal kosakata.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyatakan 「前の日の夜、鏡の前で何回も話す練習をしました。」 (Pada malam sebelumnya, berlatih berbicara berkali-kali di depan cermin).',
      },
      {
        questionJp: '発表の途中で言葉を忘れたとき、この人はどうしましたか。',
        questionId: 'Saat lupa kata di tengah presentasi, apa yang dilakukan orang ini?',
        options: [
          'すぐ自分の席に戻りました。',
          '辞書を開いて調べました。',
          '友達に小声で聞きました。',
          '落ち着いて別の簡単な言葉で言い直しました。',
        ],
        optionsId: [
          'Langsung kembali ke kursinya.',
          'Membuka kamus dan mencarinya.',
          'Bertanya pelan kepada teman.',
          'Tetap tenang dan mengucapkannya ulang dengan kata lain yang sederhana.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyebutkan 「途中で一つ言葉を忘れて少し止まりましたが、落ち着いて別の簡単な言葉で言い直しました。」 (Sempat berhenti sebentar karena lupa kata, lalu tenang dan mengucapkannya ulang dengan kata lain yang sederhana).',
      },
      {
        questionJp: '質問の時間に、この人はバリ島へ行くのにいつがいいと答えましたか。',
        questionId: 'Pada sesi tanya jawab, kapan waktu yang disarankan orang ini untuk pergi ke Pulau Bali?',
        options: [
          '一月ごろがいいと言いました。',
          '八月ごろがいいと言いました。',
          '五月ごろがいいと言いました。',
          '十二月ごろがいいと言いました。',
        ],
        optionsId: [
          'Mengatakan sekitar bulan Januari bagus.',
          'Mengatakan sekitar bulan Agustus bagus.',
          'Mengatakan sekitar bulan Mei bagus.',
          'Mengatakan sekitar bulan Desember bagus.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「雨が少なくて晴れる日が多い五月ごろがいいですよ」 (Sekitar bulan Mei bagus karena sedikit hujan dan banyak hari cerah).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Menonton Film Jepang dengan Teks Bahasa Jepang untuk Melatih Pendengaran',
    titleJp: '日本語の字幕で日本の映画を見る勉強',
    paragraphs: [
      {
        jp: 'わたしは日本語を聞く練習のために、よく家で日本の映画を見ます。以前はインドネシア語の字幕をつけて見ていました。でも、それだと日本語の音より字幕ばかり読んでしまいます。そこで、先生に相談したら、「日本語の字幕をつけて見るといいですよ」と教えてくれました。先月からその方法を試しています。',
        id: 'Demi berlatih mendengarkan bahasa Jepang, saya sering menonton film Jepang di rumah. Sebelumnya saya menonton dengan menyalakan teks terjemahan bahasa Indonesia. Namun, dengan cara itu saya malah terus membaca teksnya daripada mendengarkan suara bahasa Jepangnya. Lalu saat saya berkonsultasi dengan guru, beliau memberi tahu, "Sebaiknya menonton dengan menyalakan teks bahasa Jepang". Sejak bulan lalu saya sedang mencoba cara tersebut.',
      },
      {
        jp: '最初は漢字が速く消えてしまって、少し大変でした。ですから、長い映画を一度に全部見ないで、毎日二十分ずつ見ることにしました。聞き取れなかった場面は、少し戻してもう一回聞きます。分からない言葉が出てきたら、動画を止めてメモを取ります。そうすると、漢字の読み方と自然な発音を同時に覚えることができます。',
        id: 'Pada awalnya huruf kanji cepat menghilang sehingga agak berat. Oleh karena itu, saya memutuskan tidak menonton film panjang sekaligus sampai habis, melainkan menontonnya dua puluh menit setiap hari. Adegan yang tidak tertangkap pendengaran saya putar mundur sedikit lalu dengarkan sekali lagi. Kalau muncul kata yang tidak dimengerti, saya menjeda videonya dan mencatat. Dengan begitu, saya bisa menghafal cara baca kanji dan pelafalan alami secara bersamaan.',
      },
      {
        jp: '先週、家族の温かい物語の映画を一本見終わりました。日常の会話がたくさんありましたから、とてもいい練習になりました。特に店での注文の仕方や、友達との話し方がよく分かりました。二回目を見たときは、字幕をあまり見なくても意味が分かる場面が増えました。これからも好きな映画を見ながら、楽しく聞く力を伸ばしたいです。',
        id: 'Minggu lalu, saya selesai menonton satu film tentang kisah keluarga yang hangat. Karena terdapat banyak percakapan sehari-hari, film itu menjadi latihan yang sangat bagus. Terutama cara memesan di toko dan cara berbicara dengan teman menjadi sangat mudah dipahami. Saat menontonnya untuk kedua kali, semakin banyak adegan yang maknanya bisa saya pahami meski tidak terlalu melihat teks. Ke depannya, sambil menonton film kesukaan, saya ingin meningkatkan kemampuan mendengar dengan menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてインドネシア語の字幕をやめましたか。',
        questionId: 'Mengapa ia berhenti menggunakan teks terjemahan bahasa Indonesia?',
        options: [
          '日本語の音より字幕ばかり読んでしまうからです。',
          'インドネシア語の字幕に間違いが多いからです。',
          '映画の字が小さすぎて見えないからです。',
          'インドネシア語の字幕がある映画が少ないからです。',
        ],
        optionsId: [
          'Karena jadi terus membaca teks daripada mendengarkan suara bahasa Jepang.',
          'Karena teks bahasa Indonesia banyak kesalahannya.',
          'Karena huruf di film terlalu kecil sehingga tidak terlihat.',
          'Karena film yang punya teks bahasa Indonesia sedikit.',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menjelaskan 「それだと日本語の音より字幕ばかり読んでしまいます。」 (Kalau begitu, saya malah hanya membaca teks terjemahannya daripada mendengarkan suara bahasa Jepang).',
      },
      {
        questionJp: 'この人は今、毎日どのくらい映画を見ていますか。',
        questionId: 'Sekarang, berapa lama orang ini menonton film setiap hari?',
        options: [
          '毎日一本全部見ます。',
          '毎日一時間ずつ見ます。',
          '毎日二十分ずつ見ます。',
          '毎日十分だけ見ます。',
        ],
        optionsId: [
          'Menonton satu film penuh setiap hari.',
          'Menonton satu jam setiap hari.',
          'Menonton dua puluh menit setiap hari.',
          'Menonton sepuluh menit saja setiap hari.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan 「長い映画を一度に全部見ないで、毎日二十分ずつ見ることにしました。」 (Tidak menonton sekaligus habis, melainkan menonton 20 menit setiap hari).',
      },
      {
        questionJp: '二回目にその映画を見たとき、どうでしたか。',
        questionId: 'Bagaimana saat ia menonton film tersebut untuk kedua kalinya?',
        options: [
          '一回見た話ですから、少しつまらなかったです。',
          '字幕をあまり見なくても意味が分かる場面が増えました。',
          'まだ言葉が速くて、全然分かりませんでした。',
          'インドネシア語の字幕に戻して見ました。',
        ],
        optionsId: [
          'Karena ceritanya sudah pernah ditonton, jadi agak membosankan.',
          'Adegan yang dipahami maknanya tanpa banyak melihat teks bertambah.',
          'Bahasa masih terlalu cepat sehingga sama sekali tidak mengerti.',
          'Kembali menonton memakai teks bahasa Indonesia.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan 「二回目を見たときは、字幕をあまり見なくても意味が分かる場面が増えました。」 (Saat menonton kedua kali, adegan yang dipahami tanpa banyak melihat teks bertambah).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Mengikuti Lomba Pidato Singkat Bahasa Jepang di Sekolah',
    titleJp: '学校の日本語スピーチ大会',
    paragraphs: [
      {
        jp: '先週の水曜日、わたしの学校で日本語のスピーチ大会がありました。いろいろなクラスから十人の学生が参加しました。わたしはまだN5のレベルですが、いい経験になると思って申し込むことにしました。スピーチのテーマは「わたしが日本に来て驚いたこと」にしました。電車の時間がとても正確なことや、町がきれいなことについて書きました。',
        id: 'Rabu minggu lalu, ada lomba pidato bahasa Jepang di sekolah saya. Sepuluh orang siswa dari berbagai kelas ikut berpartisipasi. Meskipun saya masih level N5, saya memutuskan mendaftar karena berpikir itu akan menjadi pengalaman yang baik. Saya memilih tema pidato "Hal yang Membuat Saya Terkejut Setelah Datang ke Jepang". Saya menulis tentang waktu kereta yang sangat tepat dan kota yang bersih.',
      },
      {
        jp: '大会の二週間前から、毎日放課後に先生と練習しました。原稿を見ないで話さなければなりませんでしたから、全部覚えるのは大変でした。でも、声の大きさや話す速さに気をつけて、何度も繰り返しました。大会の当日は、大きいホールに百人くらいの学生と先生が集まりました。わたしの順番は五番目で、ステージに上がる前は手が冷たくなりました。',
        id: 'Sejak dua minggu sebelum lomba, saya berlatih bersama guru setiap sepulang sekolah. Karena harus berbicara tanpa melihat naskah, menghafal semuanya terasa berat. Namun, saya memperhatikan volume suara dan kecepatan bicara sambil mengulanginya berkali-kali. Pada hari pelaksanaan lomba, sekitar seratus siswa dan guru berkumpul di aula besar. Giliran saya adalah nomor lima, dan sebelum naik ke panggung tangan saya menjadi dingin.',
      },
      {
        jp: 'ステージの上で深く息を吸ってから、笑顔で話し始めました。最初は少し声がふるえましたが、途中からは落ち着いて楽しく話せました。最後まで一度も忘れずに話し終わったとき、会場から大きい拍手が聞こえました。結果は三位でしたが、賞状をもらえて本当にうれしかったです。これからももっと日本語を勉強して、来年もまた挑戦したいです。',
        id: 'Di atas panggung, setelah menarik napas dalam-dalam, saya mulai berbicara sambil tersenyum. Awalnya suara saya sedikit bergetar, tetapi dari pertengahan saya bisa berbicara dengan tenang dan gembira. Ketika selesai berbicara sampai akhir tanpa lupa sekali pun, terdengar tepuk tangan meriah dari hadirin. Hasilnya memang juara tiga, tetapi saya benar-benar senang bisa menerima sertifikat penghargaan. Ke depannya saya akan belajar bahasa Jepang lebih giat lagi dan ingin mencoba kembali tahun depan.',
      },
    ],
    questions: [
      {
        questionJp: 'スピーチ大会には何人の学生が参加しましたか。',
        questionId: 'Berapa banyak siswa yang mengikuti lomba pidato tersebut?',
        options: [
          '五人です。',
          '百人です。',
          '十五人です。',
          '十人です。',
        ],
        optionsId: [
          '5 orang.',
          '100 orang.',
          '15 orang.',
          '10 orang.',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyatakan 「いろいろなクラスから十人の学生が参加しました。」 (Sepuluh orang siswa dari berbagai kelas ikut berpartisipasi), sedangkan 100 orang adalah jumlah penonton di aula.',
      },
      {
        questionJp: 'この人はいつから先生とスピーチの練習をしましたか。',
        questionId: 'Sejak kapan orang ini berlatih pidato bersama guru?',
        options: [
          '大会の二週間前からです。',
          '大会の一か月前からです。',
          '大会の三日前からです。',
          '大会の前の日だけです。',
        ],
        optionsId: [
          'Sejak dua minggu sebelum lomba.',
          'Sejak satu bulan sebelum lomba.',
          'Sejak tiga hari sebelum lomba.',
          'Hanya sehari sebelum lomba.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyebutkan 「大会の二週間前から、毎日放課後に先生と練習しました。」 (Berlatih bersama guru setiap sepulang sekolah sejak dua minggu sebelum lomba).',
      },
      {
        questionJp: 'この人のスピーチ大会の結果はどうでしたか。',
        questionId: 'Bagaimana hasil lomba pidato orang ini?',
        options: [
          '一位になって、大きい辞書をもらいました。',
          '途中で忘れてしまって、最後まで話せませんでした。',
          '三位になって、賞状をもらいました。',
          '二位になって、先生と写真を撮りました。',
        ],
        optionsId: [
          'Menjadi juara pertama dan mendapat kamus besar.',
          'Lupa di tengah jalan sehingga tidak bisa selesai berbicara.',
          'Menjadi juara ketiga dan menerima sertifikat penghargaan.',
          'Menjadi juara kedua dan berfoto dengan guru.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyatakan 「結果は三位でしたが、賞状をもらえて本当にうれしかったです。」 (Hasilnya juara tiga, dan sangat senang mendapat sertifikat penghargaan).',
      },
    ],
    level: 'hard',
  },
];
