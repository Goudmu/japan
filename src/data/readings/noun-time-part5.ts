import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_TIME_PART5: QuizReadingRaw[] = [
  {
    title: 'Perubahan Jam Kerja dari Pagi ke Siang',
    titleJp: '朝の仕事から昼の仕事への変更',
    paragraphs: [
      {
        jp: '私は去年の四月から、駅の近くの大きなスーパーで働いています。先月までは朝六時から午後二時までのシフトでしたが、今月から午前十時から夕方六時までのシフトに変わりました。前のシフトのときは、毎朝四時半に起きなければなりませんでした。朝はとても眠かったけれど、午後二時に仕事が終わるので、夕方に自分の時間がたくさんありました。その時間を使って、図書館で勉強したり、公園を走ったりしていました。',
        id: 'Sejak April tahun lalu, saya bekerja di supermarket besar dekat stasiun. Sampai bulan lalu shift saya dari pukul 06.00 pagi sampai pukul 02.00 siang, tetapi mulai bulan ini berubah menjadi shift dari pukul 10.00 pagi sampai pukul 06.00 sore. Saat shift sebelumnya, saya harus bangun pukul 04.30 setiap pagi. Meskipun pagi hari sangat mengantuk, karena pekerjaan selesai pukul 02.00 siang, saya punya banyak waktu sendiri di sore hari. Dengan menggunakan waktu itu, saya belajar di perpustakaan atau berlari di taman.',
      },
      {
        jp: '今月からの新しいシフトでは、朝八時に起きてもいいので、体はずいぶん楽になりました。出かけるまえに、ゆっくり朝ごはんを食べながらニュースを見ることもできます。しかし、昼の十二時から午後二時ごろまではお客さんがとても多くて、休む時間がほとんどありません。仕事中に携帯電話を見てはいけませんし、レジを離れるまえに必ず店長に言わなければなりません。前のシフトよりお客さんと話すことが多いので、最初は少しきんちょうしました。',
        id: 'Pada shift baru mulai bulan ini, karena boleh bangun pukul 08.00 pagi, tubuh saya terasa jauh lebih ringan. Sebelum berangkat, saya juga bisa menonton berita sambil makan sarapan dengan santai. Namun, dari pukul 12.00 siang sampai sekitar pukul 02.00 siang pelanggan sangat banyak, sehingga hampir tidak ada waktu istirahat. Selama bekerja tidak boleh melihat ponsel, dan sebelum meninggalkan kasir harus selalu memberi tahu manajer toko. Karena lebih sering berbicara dengan pelanggan dibanding shift sebelumnya, awalnya saya agak gugup.',
      },
      {
        jp: '仕事が終わったあとで、同じシフトの山田さんがいつも近くの喫茶店へ誘ってくれます。先週の金曜日には、山田さんが美味しいケーキをごちそうしてくれました。私はお礼に、次の日にふるさとのお茶をあげました。夕方六時に終わると、家に着くのは七時すぎになりますが、毎日楽しく働いています。前のシフトにもいいところがあったけれど、今は新しいシフトのほうが私に合っていると思います。',
        id: 'Setelah pekerjaan selesai, Yamada dari shift yang sama selalu mengajak saya ke kafe dekat sana. Pada hari Jumat minggu lalu, Yamada mentraktir saya kue yang enak. Sebagai ucapan terima kasih, keesokan harinya saya memberinya teh dari kampung halaman saya. Jika selesai pukul 06.00 sore, saya tiba di rumah lewat pukul 07.00 malam, tetapi setiap hari saya bekerja dengan gembira. Shift sebelumnya memang punya sisi baik, tetapi sekarang saya rasa shift baru lebih cocok untuk saya.',
      },
    ],
    questions: [
      {
        questionJp: '前のシフトと比べて、新しいシフトの生活はどう変わりましたか。',
        questionId: 'Dibandingkan shift sebelumnya, bagaimana kehidupan pada shift baru berubah?',
        options: [
          '毎朝四時半に起きなければならなくなりました。',
          '朝八時に起きてもよくなり、朝ごはんをゆっくり食べられます。',
          '午後二時に仕事が終わるので、夕方に公園を走れます。',
          'お客さんが少なくなって、休む時間が増えました。',
        ],
        optionsId: [
          'Harus bangun pukul 04.30 setiap pagi.',
          'Boleh bangun pukul 08.00 pagi dan bisa makan sarapan dengan santai.',
          'Karena kerja selesai pukul 02.00 siang, bisa berlari di taman pada sore hari.',
          'Pelanggan berkurang dan waktu istirahat bertambah.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「今月からの新しいシフトでは、朝八時に起きてもいいので、体はずいぶん楽になりました。出かけるまえに、ゆっくり朝ごはんを食べながらニュースを見ることもできます。」 (Pada shift baru mulai bulan ini, boleh bangun pukul 08.00 pagi dan bisa sarapan dengan santai sebelum berangkat).',
      },
      {
        questionJp: 'どうして「私」は新しいシフトの最初、少しきんちょうしましたか。',
        questionId: 'Mengapa "saya" agak gugup pada awal shift baru?',
        options: [
          '朝早く起きられなかったからです。',
          '店長がとてもきびしかったからです。',
          '前のシフトよりお客さんと話すことが多いからです。',
          '仕事が終わるのが夜九時すぎになったからです。',
        ],
        optionsId: [
          'Karena tidak bisa bangun pagi.',
          'Karena manajer toko sangat tegas.',
          'Karena lebih sering berbicara dengan pelanggan dibanding shift sebelumnya.',
          'Karena pekerjaan selesai lewat pukul 09.00 malam.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「前のシフトよりお客さんと話すことが多いので、最初は少しきんちょうしました。」 (Karena lebih sering berbicara dengan pelanggan dibanding shift sebelumnya, awalnya saya agak gugup).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '仕事中に携帯電話を見てもいいです。',
          '「私」は山田さんからふるさとのお茶をもらいました。',
          '「私」は前のシフトのほうが自分に合っていると思っています。',
          'レジを離れるまえに、店長に言わなければなりません。',
        ],
        optionsId: [
          'Boleh melihat ponsel selama bekerja.',
          '"Saya" menerima teh kampung halaman dari Yamada.',
          '"Saya" merasa shift sebelumnya lebih cocok untuk dirinya.',
          'Sebelum meninggalkan kasir, harus memberi tahu manajer toko.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 2 tertulis 「レジを離れるまえに必ず店長に言わなければなりません。」 (Sebelum meninggalkan kasir harus selalu memberi tahu manajer toko). Pilihan lain bertentangan dengan teks.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Aturan Peminjaman Ruang Belajar di Perpustakaan Universitas',
    titleJp: '大学図書館の勉強室のルール',
    paragraphs: [
      {
        jp: '私の大学の図書館には、学生が静かに勉強できる部屋が三階に十部屋あります。平日は朝九時から夜八時まで使えますが、土曜日と日曜日は朝十時から夕方五時までしか使えません。テストの二週間まえになると、夜九時半まで時間が延びるので、たくさんの学生が利用します。部屋を使いたいときは、使う日の三日まえまでにインターネットで予約しなければなりません。予約なしで当日に行っても、部屋が空いていれば二時間だけ使うことができます。',
        id: 'Di perpustakaan universitas saya, ada sepuluh ruangan di lantai tiga tempat mahasiswa dapat belajar dengan tenang. Pada hari kerja dapat digunakan dari pukul 09.00 pagi sampai 08.00 malam, tetapi pada hari Sabtu dan Minggu hanya dapat digunakan dari pukul 10.00 pagi sampai 05.00 sore. Ketika memasuki dua minggu sebelum ujian, jamnya diperpanjang sampai pukul 09.30 malam sehingga banyak mahasiswa menggunakannya. Jika ingin memakai ruangan, harus memesan lewat internet paling lambat tiga hari sebelum hari pemakaian. Meskipun datang pada hari itu tanpa reservasi, jika ada ruangan kosong bisa menggunakannya selama dua jam saja.',
      },
      {
        jp: '勉強室の中では、いくつかの大切なルールを守らなければなりません。まず、部屋の中で食べ物を食べてはいけません。しかし、ふたのある飲み物なら、持ち込んで飲んでもいいです。また、音楽を聴きながら勉強する人は、ほかの人に聞こえないようにイヤホンを使わなければなりません。携帯電話で話すことも禁止なので、電話が来たときは一度部屋の外へ出て話します。',
        id: 'Di dalam ruang belajar, ada beberapa aturan penting yang harus dipatuhi. Pertama, tidak boleh makan makanan di dalam ruangan. Namun, jika minuman bertutup, boleh dibawa masuk dan diminum. Selain itu, orang yang belajar sambil mendengarkan musik harus memakai earphone agar tidak terdengar oleh orang lain. Berbicara di ponsel juga dilarang, sehingga ketika ada telepon masuk, harus keluar ruangan dulu untuk berbicara.',
      },
      {
        jp: '私は先月初めて友達と二人で勉強室を使ったことがあります。その日は午前十時から午後一時まで、レポートを書いたり、英語の単語を覚えたりしました。部屋を出るまえに、机の上をきれいに掃除して、電気を消さなければなりません。使ったあとで、一階の受付に鍵を返して終わります。家より静かで集中できるので、来月のテストのまえにもまた予約しようと思います。',
        id: 'Bulan lalu untuk pertama kalinya saya pernah menggunakan ruang belajar berdua bersama teman. Hari itu dari pukul 10.00 pagi sampai pukul 01.00 siang, kami menulis laporan dan menghafal kosakata bahasa Inggris. Sebelum keluar ruangan, harus membersihkan atas meja dengan rapi dan mematikan lampu. Setelah selesai memakai, mengembalikan kunci ke meja resepsionis lantai satu lalu selesai. Karena lebih tenang dan bisa berkonsentrasi dibanding di rumah, saya berencana memesan lagi sebelum ujian bulan depan.',
      },
    ],
    questions: [
      {
        questionJp: 'テストの二週間まえになると、図書館の勉強室は何時まで使えますか。',
        questionId: 'Ketika memasuki dua minggu sebelum ujian, sampai pukul berapa ruang belajar perpustakaan bisa digunakan?',
        options: [
          '夕方五時までです。',
          '夜八時までです。',
          '夜九時半までです。',
          '午後一時までです。',
        ],
        optionsId: [
          'Sampai pukul 05.00 sore.',
          'Sampai pukul 08.00 malam.',
          'Sampai pukul 09.30 malam.',
          'Sampai pukul 01.00 siang.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「テストの二週間まえになると、夜九時半まで時間が延びるので、たくさんの学生が利用します。」 (Ketika memasuki dua minggu sebelum ujian, jamnya diperpanjang sampai pukul 09.30 malam).',
      },
      {
        questionJp: 'どうして「私」は来月のテストのまえにも勉強室を予約しようと思っていますか。',
        questionId: 'Mengapa "saya" berencana memesan ruang belajar lagi sebelum ujian bulan depan?',
        options: [
          '家より静かで集中できるからです。',
          '部屋の中で食べ物を食べてもいいからです。',
          '予約しなくても一日中使えるからです。',
          '友達がいつも鍵を返してくれるからです。',
        ],
        optionsId: [
          'Karena lebih tenang dan bisa berkonsentrasi dibanding di rumah.',
          'Karena boleh makan makanan di dalam ruangan.',
          'Karena bisa dipakai seharian penuh tanpa reservasi.',
          'Karena teman selalu mengembalikan kuncinya.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「家より静かで集中できるので、来月のテストのまえにもまた予約しようと思います。」 (Karena lebih tenang dan bisa berkonsentrasi dibanding di rumah, saya berencana memesan lagi sebelum ujian bulan depan).',
      },
      {
        questionJp: '勉強室のルールについて正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar mengenai aturan ruang belajar?',
        options: [
          '土曜日も夜八時まで使うことができます。',
          'ふたのある飲み物なら、部屋の中で飲んでもいいです。',
          '予約がない人は、部屋が空いていても絶対に使えません。',
          '部屋の中で小さい声なら携帯電話で話してもいいです。',
        ],
        optionsId: [
          'Hari Sabtu juga dapat digunakan sampai pukul 08.00 malam.',
          'Jika minuman bertutup, boleh diminum di dalam ruangan.',
          'Orang tanpa reservasi sama sekali tidak bisa memakai meski ruangan kosong.',
          'Boleh berbicara di ponsel di dalam ruangan asalkan dengan suara pelan.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「しかし、ふたのある飲み物なら、持ち込んで飲んでもいいです。」 (Namun, jika minuman bertutup, boleh dibawa masuk dan diminum).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Pengalaman Pertama Pergi ke Pemandian Air Panas di Musim Dingin',
    titleJp: '冬に初めて温泉へ行った思い出',
    paragraphs: [
      {
        jp: '私は日本へ来てから二年になりますが、今年の二月に初めて冬の温泉へ行ったことがあります。去年の秋にも一度温泉へ行ったけれど、雪の降る季節に行くのは初めてでした。金曜日の夜に仕事が終わったあとで、会社の先輩の佐藤さんと車で出発しました。道が少し混んでいたので、旅館に着いたのは夜九時すぎでした。とても寒かったけれど、旅館の人があたたかいお茶を出してくれてうれしかったです。',
        id: 'Sudah dua tahun sejak saya datang ke Jepang, dan pada bulan Februari tahun ini untuk pertama kalinya saya pergi ke pemandian air panas di musim dingin. Meskipun musim gugur tahun lalu saya juga pernah pergi ke pemandian air panas sekali, pergi saat musim bersalju adalah yang pertama kali. Pada Jumat malam setelah pekerjaan selesai, saya berangkat naik mobil bersama senior kantor, Sato. Karena jalan sedikit macet, kami tiba di penginapan tradisional lewat pukul 09.00 malam. Meskipun sangat dingin, saya senang karena pegawai penginapan menyajikan teh hangat untuk kami.',
      },
      {
        jp: '旅館では、温泉に入るまえに守らなければならないことがあります。まず、お湯に入るまえに必ず体をきれいに洗わなければなりません。そして、タオルをお湯の中に入れてはいけません。私は夜十時ごろ、外にある温泉に初めて入りました。冷たい雪が降る中で、あたたかいお湯に入りながら山を見るのは本当に気持ちよかったです。',
        id: 'Di penginapan, ada hal-hal yang harus dipatuhi sebelum masuk ke pemandian air panas. Pertama, sebelum masuk ke air panas harus selalu mencuci tubuh sampai bersih. Lalu, tidak boleh memasukkan handuk ke dalam air panas. Sekitar pukul 10.00 malam, untuk pertama kalinya saya masuk ke pemandian air panas di luar ruangan. Di tengah salju dingin yang turun, memandang gunung sambil berendam di air panas sungguh terasa nyaman.',
      },
      {
        jp: '次の日の土曜日は、朝六時半に起きて、朝ごはんのまえにもう一度温泉に入りました。朝ごはんのあとで、旅館の近くを散歩したり、おみやげの店を見たりしました。チェックアウトは午前十時までだったので、九時四十五分に旅館を出ました。私は家族においしいまんじゅうを買って、佐藤さんには運転のお礼にコーヒーをあげました。秋の温泉もよかったけれど、雪を見ながら入る冬の温泉のほうがずっと特別だと思います。',
        id: 'Keesokan harinya pada hari Sabtu, saya bangun pukul 06.30 pagi dan masuk ke pemandian air panas sekali lagi sebelum sarapan. Setelah sarapan, kami berjalan-jalan di sekitar penginapan dan melihat-lihat toko oleh-oleh. Karena waktu check-out sampai pukul 10.00 pagi, kami keluar dari penginapan pukul 09.45. Saya membeli kue manju yang enak untuk keluarga, dan memberi kopi kepada Sato sebagai ucapan terima kasih telah menyetir. Pemandian air panas di musim gugur memang bagus, tetapi menurut saya pemandian air panas di musim dingin sambil melihat salju jauh lebih istimewa.',
      },
    ],
    questions: [
      {
        questionJp: '「私」たちが旅館に着いたのが夜九時すぎになったのはどうしてですか。',
        questionId: 'Mengapa "saya" dan Sato tiba di penginapan lewat pukul 09.00 malam?',
        options: [
          '途中で雪がたくさん降って車が止まったからです。',
          '道が少し混んでいたからです。',
          'おみやげの店に寄ってから行ったからです。',
          '金曜日の夜八時に仕事が終わったからです。',
        ],
        optionsId: [
          'Karena di tengah jalan salju turun lebat sehingga mobil berhenti.',
          'Karena jalan sedikit macet.',
          'Karena mampir ke toko oleh-oleh dulu sebelum pergi.',
          'Karena pekerjaan selesai pukul 08.00 malam pada hari Jumat.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「道が少し混んでいたので、旅館に着いたのは夜九時すぎでした。」 (Karena jalan sedikit macet, kami tiba di penginapan lewat pukul 09.00 malam).',
      },
      {
        questionJp: '「私」は土曜日の朝、朝ごはんを食べるまえに何をしましたか。',
        questionId: 'Pada Sabtu pagi, apa yang dilakukan "saya" sebelum makan sarapan?',
        options: [
          '旅館の近くを散歩しました。',
          'おみやげの店でまんじゅうを買いました。',
          'もう一度温泉に入りました。',
          '佐藤さんにコーヒーをあげました。',
        ],
        optionsId: [
          'Berjalan-jalan di sekitar penginapan.',
          'Membeli kue manju di toko oleh-oleh.',
          'Masuk ke pemandian air panas sekali lagi.',
          'Memberi kopi kepada Sato.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「次の日の土曜日は、朝六時半に起きて、朝ごはんのまえにもう一度温泉に入りました。」 (Keesokan harinya hari Sabtu, bangun pukul 06.30 dan masuk ke pemandian air panas sekali lagi sebelum sarapan).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '「私」は温泉に行ったことが一度もありませんでした。',
          '温泉では、タオルをお湯の中に入れてもいいです。',
          'チェックアウトは午前十時まででした。',
          '「私」は冬の温泉より秋の温泉のほうが特別だと思っています。',
        ],
        optionsId: [
          '"Saya" belum pernah pergi ke pemandian air panas sama sekali sebelumnya.',
          'Di pemandian air panas, boleh memasukkan handuk ke dalam air panas.',
          'Waktu check-out adalah sampai pukul 10.00 pagi.',
          '"Saya" menganggap pemandian air panas musim gugur lebih istimewa daripada musim dingin.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「チェックアウトは午前十時までだったので、九時四十五分に旅館を出ました。」 (Karena waktu check-out sampai pukul 10.00 pagi, kami keluar pukul 09.45). Pilihan A salah karena tahun lalu pernah pergi di musim gugur; B salah karena dilarang memasukkan handuk; D terbalik.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Jadwal Festival Kebudayaan Sekolah Selama Dua Hari',
    titleJp: '二日間の文化祭のスケジュール',
    paragraphs: [
      {
        jp: '来週の土曜日と日曜日に、私の日本語学校で一年に一度の文化祭が開かれます。土曜日は午前十時から午後四時までで、日曜日は午前九時半から午後三時までです。私のクラスでは、二日間とも一階の教室で日本のゲームと世界の料理を紹介することになりました。学生は始まる一時間まえまでに学校へ来て、机を並べたり、料理のじゅんびをしたりしなければなりません。去年の文化祭はとてもにぎやかだったので、今年もたくさんの人が来ると思います。',
        id: 'Hari Sabtu dan Minggu minggu depan, festival kebudayaan tahunan akan diadakan di sekolah bahasa Jepang saya. Hari Sabtu dari pukul 10.00 pagi sampai pukul 04.00 sore, sedangkan hari Minggu dari pukul 09.30 pagi sampai pukul 03.00 sore. Di kelas saya, selama dua hari itu kami memutuskan memperkenalkan permainan Jepang dan masakan dunia di ruang kelas lantai satu. Para siswa harus datang ke sekolah paling lambat satu jam sebelum mulai untuk menata meja dan menyiapkan masakan. Karena festival kebudayaan tahun lalu sangat ramai, saya rasa tahun ini juga banyak orang akan datang.',
      },
      {
        jp: '土曜日の午後一時から二時半まで、三階の講堂で歌とダンスのショーがあります。私は友達とギターを弾きながら日本の歌を歌う予定なので、今週は毎日授業のあとで練習しています。日曜日の午前十一時からは、二階でお茶の体験教室が開かれます。体験教室は参加費がいりませんが、二十人までしか入れないので、早めに行かなければなりません。なお、学校の中でお酒を飲んではいけませんが、教室の外の庭で写真を撮るのは自由にしてもいいです。',
        id: 'Pada hari Sabtu dari pukul 01.00 sampai 02.30 siang, ada pertunjukan lagu dan tari di aula lantai tiga. Karena saya berencana menyanyikan lagu Jepang sambil bermain gitar bersama teman, minggu ini setiap hari saya berlatih setelah pelajaran selesai. Mulai pukul 11.00 pagi hari Minggu, kelas pengalaman minum teh dibuka di lantai dua. Kelas pengalaman itu tidak memerlukan biaya partisipasi, tetapi hanya bisa menampung sampai dua puluh orang, sehingga harus pergi lebih awal. Selain itu, di dalam sekolah tidak boleh minum alkohol, tetapi boleh bebas mengambil foto di halaman luar kelas.',
      },
      {
        jp: '文化祭が終わったあとで、日曜日の午後三時から五時まで全員で教室を掃除しなければなりません。片付けが終わってから、先生がみんなにジュースとお菓子をくれます。私は日本の友達の鈴木さんを招待したので、土曜日の昼ごろに遊びに来てくれる予定です。鈴木さんにも私の国の料理を食べてもらいたいと思っています。去年よりじゅんびが大変だけれど、みんなで協力すればすばらしい二日間になると思います。',
        id: 'Setelah festival kebudayaan selesai, pada hari Minggu dari pukul 03.00 sampai pukul 05.00 sore semua orang harus membersihkan ruang kelas. Setelah beres-beres selesai, guru akan memberikan jus dan camilan kepada semuanya. Karena saya mengundang teman Jepang saya Suzuki, dia berencana datang berkunjung sekitar siang hari Sabtu. Saya juga ingin Suzuki mencicipi masakan negara saya. Meskipun persiapannya lebih berat daripada tahun lalu, saya rasa jika semua bekerja sama, ini akan menjadi dua hari yang luar biasa.',
      },
    ],
    questions: [
      {
        questionJp: '学生は日曜日に何時までに学校へ来なければなりませんか。',
        questionId: 'Pada hari Minggu, paling lambat pukul berapa siswa harus datang ke sekolah?',
        options: [
          '午前八時半までです。',
          '午前九時までです。',
          '午前九時半までです。',
          '午前十時までです。',
        ],
        optionsId: [
          'Paling lambat pukul 08.30 pagi.',
          'Paling lambat pukul 09.00 pagi.',
          'Paling lambat pukul 09.30 pagi.',
          'Paling lambat pukul 10.00 pagi.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis 「日曜日は午前九時半から午後三時までです」 dan 「学生は始まる一時間まえまでに学校へ来て」 (Hari Minggu mulai pukul 09.30 pagi, dan siswa harus datang paling lambat satu jam sebelum mulai, yaitu pukul 08.30 pagi).',
      },
      {
        questionJp: 'どうして日曜日の体験教室には早めに行かなければなりませんか。',
        questionId: 'Mengapa harus pergi lebih awal ke kelas pengalaman pada hari Minggu?',
        options: [
          '参加費を払わなければならないからです。',
          '二十人までしか入れないからです。',
          '午後三時に終わるからです。',
          '鈴木さんと待ち合わせをしているからです。',
        ],
        optionsId: [
          'Karena harus membayar biaya partisipasi.',
          'Karena hanya bisa menampung sampai dua puluh orang.',
          'Karena selesai pukul 03.00 sore.',
          'Karena janjian bertemu dengan Suzuki.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「二十人までしか入れないので、早めに行かなければなりません。」 (Karena hanya bisa menampung sampai dua puluh orang, harus pergi lebih awal).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '土曜日の歌とダンスのショーは一階の教室で行われます。',
          '教室の外の庭で写真を撮ってはいけません。',
          '日曜日の午後三時から五時まで、全員で教室を掃除します。',
          '鈴木さんは日曜日の朝に遊びに来る予定です。',
        ],
        optionsId: [
          'Pertunjukan lagu dan tari hari Sabtu diadakan di ruang kelas lantai satu.',
          'Tidak boleh mengambil foto di halaman luar kelas.',
          'Pada hari Minggu pukul 03.00 sampai 05.00 sore, semua orang membersihkan ruang kelas.',
          'Suzuki berencana datang berkunjung pada Minggu pagi.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「文化祭が終わったあとで、日曜日の午後三時から五時まで全員で教室を掃除しなければなりません。」 (Setelah festival selesai, hari Minggu pukul 03.00–05.00 sore semua orang harus membersihkan ruang kelas).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Perbedaan Musim dan Panjang Siang antara Kampung Halaman dan Tokyo',
    titleJp: 'ふるさとと東京の季節のちがい',
    paragraphs: [
      {
        jp: '私はインドネシアのジャカルタから来て、今東京の大学で勉強しています。ふるさとには雨季と乾季の二つの季節しかありませんが、日本には春、夏、秋、冬の四つの季節があります。ジャカルタでは一年中あたたかいので、厚いコートを着たことがありませんでした。しかし、東京では十一月の終わりごろから急に寒くなるので、去年の冬に初めてコートと手袋を買いました。季節ごとに服を変えなければならないのは大変だけれど、とても面白いと感じています。',
        id: 'Saya berasal dari Jakarta, Indonesia, dan sekarang sedang belajar di universitas di Tokyo. Di kampung halaman hanya ada dua musim yaitu musim hujan dan musim kemarau, tetapi di Jepang ada empat musim: semi, panas, gugur, dan dingin. Karena di Jakarta hangat sepanjang tahun, saya belum pernah memakai mantel tebal. Namun, di Tokyo mulai mendadak dingin sekitar akhir November, sehingga musim dingin tahun lalu untuk pertama kalinya saya membeli mantel dan sarung tangan. Harus mengganti pakaian setiap musim memang merepotkan, tetapi saya merasa sangat menarik.',
      },
      {
        jp: '東京に住んでみて一番びっくりしたのは、季節によって昼の長さが大きく変わることです。ふるさとでは一年中、朝六時ごろに明るくなり、夕方六時ごろに暗くなります。けれど、東京の夏は朝四時半ごろにもう明るくなって、夜七時ごろまで外が明るいです。反対に、十二月の冬は夕方四時半ごろにはもう暗くなってしまいます。初めて東京の冬を過ごしたとき、午後五時に外を見て「もう夜八時くらいかな」と思ったことがあります。',
        id: 'Hal yang paling mengejutkan saya setelah tinggal di Tokyo adalah panjang waktu siang berubah drastis tergantung musim. Di kampung halaman, sepanjang tahun mulai terang sekitar pukul 06.00 pagi dan menjadi gelap sekitar pukul 06.00 sore. Namun, musim panas di Tokyo sudah terang sekitar pukul 04.30 pagi dan di luar masih terang sampai sekitar pukul 07.00 malam. Sebaliknya, pada musim dingin bulan Desember, sekitar pukul 04.30 sore sudah menjadi gelap. Saat pertama kali menjalani musim dingin di Tokyo, ketika melihat ke luar pukul 05.00 sore, saya pernah berpikir "apakah sudah sekitar pukul 08.00 malam ya".',
      },
      {
        jp: '日本の六月は雨の日が多いので、出かけるまえに天気予報を見なければなりません。雨の日はくつがぬれたり、電車が遅れたりするので、少し困ります。でも、七月の終わりごろに雨が上がると、青い空が広がって夏が来ます。私は四つの季節の中で、暑すぎず寒すぎない十月の秋が一番好きです。来年の秋には、ふるさとの両親を東京へ呼んで、いっしょにきれいな紅葉を見たいと思います。',
        id: 'Karena bulan Juni di Jepang banyak hari hujan, saya harus melihat ramalan cuaca sebelum berangkat. Pada hari hujan sepatu menjadi basah dan kereta terlambat, sehingga agak merepotkan. Namun, ketika hujan mereda sekitar akhir Juli, langit biru terbentang dan musim panas datang. Di antara empat musim, saya paling suka musim gugur di bulan Oktober yang tidak terlalu panas dan tidak terlalu dingin. Pada musim gugur tahun depan, saya ingin mengundang orang tua dari kampung halaman ke Tokyo dan melihat daun gugur yang indah bersama-sama.',
      },
    ],
    questions: [
      {
        questionJp: '「私」が東京に住んでみて一番びっくりしたことは何ですか。',
        questionId: 'Apa hal yang paling mengejutkan "saya" setelah tinggal di Tokyo?',
        options: [
          '六月に電車がよく遅れることです。',
          '季節によって昼の長さが大きく変わることです。',
          '十一月から雪がたくさん降ることです。',
          '冬のコートと手袋がとても高いことです。',
        ],
        optionsId: [
          'Kereta sering terlambat di bulan Juni.',
          'Panjang waktu siang berubah drastis tergantung musim.',
          'Banyak salju turun mulai bulan November.',
          'Mantel musim dingin dan sarung tangan sangat mahal.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 2 tertulis 「東京に住んでみて一番びっくりしたのは、季節によって昼の長さが大きく変わることです。」 (Hal yang paling mengejutkan setelah tinggal di Tokyo adalah panjang waktu siang berubah drastis tergantung musim).',
      },
      {
        questionJp: 'どうして「私」は十月の秋が一番好きですか。',
        questionId: 'Mengapa "saya" paling menyukai musim gugur di bulan Oktober?',
        options: [
          '夜七時ごろまで外が明るいからです。',
          'ふるさとの天気とまったく同じだからです。',
          '暑すぎず寒すぎないからです。',
          '雨が毎日降って涼しいからです。',
        ],
        optionsId: [
          'Karena di luar masih terang sampai sekitar pukul 07.00 malam.',
          'Karena sama persis dengan cuaca di kampung halaman.',
          'Karena tidak terlalu panas dan tidak terlalu dingin.',
          'Karena hujan turun setiap hari sehingga sejuk.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「私は四つの季節の中で、暑すぎず寒すぎない十月の秋が一番好きです。」 (Di antara empat musim, saya paling suka musim gugur di bulan Oktober yang tidak terlalu panas dan tidak terlalu dingin).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'ジャカルタでは十二月に夕方四時半ごろ暗くなります。',
          '「私」は日本へ来るまえにも厚いコートをよく着ていました。',
          '東京の夏は朝四時半ごろにもう明るくなります。',
          '「私」は今年、両親といっしょに紅葉を見ました。',
        ],
        optionsId: [
          'Di Jakarta, pada bulan Desember menjadi gelap sekitar pukul 04.30 sore.',
          'Sebelum datang ke Jepang, "saya" sudah sering memakai mantel tebal.',
          'Musim panas di Tokyo sudah terang sekitar pukul 04.30 pagi.',
          'Tahun ini "saya" melihat daun gugur bersama orang tua.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「東京の夏は朝四時半ごろにもう明るくなって、夜七時ごろまで外が明るいです。」 (Musim panas di Tokyo sudah terang sekitar pukul 04.30 pagi).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Perjalanan Dua Hari ke Kyoto pada Akhir Musim Gugur',
    titleJp: '秋の終わりの京都二日間旅行',
    paragraphs: [
      {
        jp: '十一月の最後の週末に、私は友達の木村さんと一泊二日で京都へ旅行しました。秋の京都はとても人気があるので、一か月まえにホテルと新幹線の切符を予約しておきました。土曜日の朝七時半の新幹線に乗るために、私は六時に起きて家を出ました。京都駅に着いたのは午前九時四十五分ごろでした。まず駅のロッカーに重い荷物を預けてから、バスでお寺へ向かいました。',
        id: 'Pada akhir pekan terakhir bulan November, saya berwisata dua hari satu malam ke Kyoto bersama teman saya Kimura. Karena Kyoto di musim gugur sangat populer, satu bulan sebelumnya kami sudah memesan hotel dan tiket Shinkansen. Untuk naik Shinkansen pukul 07.30 Sabtu pagi, saya bangun pukul 06.00 dan keluar rumah. Kami tiba di Stasiun Kyoto sekitar pukul 09.45 pagi. Pertama-tama, setelah menitipkan barang bawaan yang berat di loker stasiun, kami menuju kuil dengan bus.',
      },
      {
        jp: '最初に行ったお寺では、赤や黄色の木々がとてもきれいでした。しかし、お寺の建物の中では写真を撮ってはいけなかったので、庭だけで写真をたくさん撮りました。昼ごはんのあとで、木村さんが見つけてくれた有名な喫茶店へ行って、あたたかい抹茶を飲みました。夕方四時半になるとお寺が閉まるので、三時半ごろに最後のお寺を見終わってホテルへ戻りました。夜はホテルの近くで京料理を食べながら、一日の楽しかったことを話しました。',
        id: 'Di kuil pertama yang kami kunjungi, pepohonan merah dan kuning sangat indah. Namun, karena di dalam bangunan kuil tidak boleh mengambil foto, kami mengambil banyak foto di tamannya saja. Setelah makan siang, kami pergi ke kafe terkenal yang dicarikan Kimura dan minum matcha hangat. Karena kuil tutup saat pukul 04.30 sore, sekitar pukul 03.30 kami selesai melihat kuil terakhir dan kembali ke hotel. Pada malam hari, sambil makan masakan Kyoto di dekat hotel, kami membicarakan hal-hal menyenangkan hari itu.',
      },
      {
        jp: '二日目の日曜日は、朝八時にホテルを出て、静かな川の近くを散歩しました。昼より朝のほうが人が少ないので、ゆっくり写真を撮ることができました。午前十一時ごろからおみやげを買ったり、おいしいうどんを食べたりしました。帰りの新幹線は午後四時二十分発だったので、三時半まえに駅へ戻らなければなりませんでした。二日間は少し短かったけれど、一生忘れられないすばらしい旅行になったと思います。',
        id: 'Pada hari kedua yaitu hari Minggu, kami keluar hotel pukul 08.00 pagi dan berjalan-jalan di dekat sungai yang tenang. Karena pagi hari lebih sepi daripada siang hari, kami bisa mengambil foto dengan santai. Mulai sekitar pukul 11.00 pagi, kami membeli oleh-oleh dan makan udon yang enak. Karena Shinkansen pulang berangkat pukul 04.20 sore, kami harus kembali ke stasiun sebelum pukul 03.30. Meskipun dua hari terasa agak singkat, saya rasa perjalanan ini menjadi wisata luar biasa yang tak terlupakan seumur hidup.',
      },
    ],
    questions: [
      {
        questionJp: '「私」と木村さんは京都駅に着いてから最初に何をしましたか。',
        questionId: 'Apa yang pertama kali dilakukan "saya" dan Kimura setelah tiba di Stasiun Kyoto?',
        options: [
          'すぐにおみやげを買いました。',
          '駅のロッカーに重い荷物を預けました。',
          '有名な喫茶店で抹茶を飲みました。',
          'ホテルへ行って荷物を置きました。',
        ],
        optionsId: [
          'Langsung membeli oleh-oleh.',
          'Menitipkan barang bawaan yang berat di loker stasiun.',
          'Minum matcha di kafe terkenal.',
          'Pergi ke hotel dan menaruh barang.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「京都駅に着いたのは午前九時四十五分ごろでした。まず駅のロッカーに重い荷物を預けてから、バスでお寺へ向かいました。」 (Pertama-tama menitipkan barang bawaan yang berat di loker stasiun).',
      },
      {
        questionJp: 'どうして二日目の朝八時に川の近くを散歩しましたか。',
        questionId: 'Mengapa pada pagi hari kedua pukul 08.00 mereka berjalan-jalan di dekat sungai?',
        options: [
          'お寺が朝八時に閉まるからです。',
          '午後四時二十分の新幹線に乗らなければならないからです。',
          '昼より朝のほうが人が少なくて、ゆっくり写真が撮れるからです。',
          'ホテルの朝ごはんが八時までだったからです。',
        ],
        optionsId: [
          'Karena kuil tutup pukul 08.00 pagi.',
          'Karena harus naik Shinkansen pukul 04.20 sore.',
          'Karena pagi hari lebih sepi daripada siang hari sehingga bisa berfoto dengan santai.',
          'Karena sarapan hotel hanya sampai pukul 08.00.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 3 tertulis 「昼より朝のほうが人が少ないので、ゆっくり写真を撮ることができました。」 (Karena pagi hari lebih sepi daripada siang hari, kami bisa mengambil foto dengan santai).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'お寺の建物の中でも自由に写真を撮ってもよかったです。',
          'ホテルと新幹線の切符は旅行の一週間まえに予約しました。',
          '土曜日の夕方三時半ごろに最後のお寺を見終わりました。',
          '帰りの新幹線は日曜日の午後三時半発でした。',
        ],
        optionsId: [
          'Di dalam bangunan kuil juga boleh bebas mengambil foto.',
          'Hotel dan tiket Shinkansen dipesan satu minggu sebelum perjalanan.',
          'Pada Sabtu sekitar pukul 03.30 sore selesai melihat kuil terakhir.',
          'Shinkansen pulang berangkat pada Minggu pukul 03.30 sore.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「夕方四時半になるとお寺が閉まるので、三時半ごろに最後のお寺を見終わってホテルへ戻りました。」 (Sekitar pukul 03.30 sore selesai melihat kuil terakhir). Pilihan A salah (dilarang foto di dalam bangunan); B salah (satu bulan sebelumnya); D salah (berangkat 04.20).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Jadwal Klinik Gigi dan Kebiasaan Merawat Kesehatan Setiap Bulan',
    titleJp: '歯医者の予約と毎月の健康管理',
    paragraphs: [
      {
        jp: '私は今年から、三か月に一度、家の近くにある歯医者へ通うことにしました。去年までは歯が痛くなったときしか行かなかったけれど、先生に「定期的に見てもらったほうがいい」と言われたからです。この歯医者は月曜日から金曜日まで午前九時から夕方六時半まで開いています。土曜日も午前中だけ開いていますが、とても混むので、私はいつも水曜日の夕方五時に予約します。木曜日と日曜日は休みなので、気をつけなければなりません。',
        id: 'Mulai tahun ini, saya memutuskan pergi ke dokter gigi dekat rumah sekali setiap tiga bulan. Sampai tahun lalu saya hanya pergi saat gigi sakit, tetapi karena dokter berkata "sebaiknya diperiksa secara rutin". Klinik gigi ini buka dari hari Senin sampai Jumat pukul 09.00 pagi sampai 06.30 sore. Hari Sabtu juga buka pagi hari saja, tetapi sangat ramai, sehingga saya selalu memesan pada Rabu pukul 05.00 sore. Hari Kamis dan Minggu tutup, jadi harus berhati-hati.',
      },
      {
        jp: '診察を受けるまえに、必ず家で歯をきれいに磨いてから行かなければなりません。また、予約の時間より十分まえに受付に着くようにしています。先月の診察のあとで、先生は新しい歯ブラシを私にくれました。そのとき先生は、「夜寝るまえに三十分以上かけて甘いものを食べてはいけません」と教えてくれました。食べてしまったら、寝るまえに必ずよく歯を磨くようにと言われました。',
        id: 'Sebelum menjalani pemeriksaan, saya harus selalu menyikat gigi dengan bersih di rumah baru pergi. Selain itu, saya berusaha tiba di meja resepsionis sepuluh menit sebelum jam reservasi. Setelah pemeriksaan bulan lalu, dokter memberi saya sikat gigi baru. Saat itu dokter mengajari saya, "Sebelum tidur malam, tidak boleh memakan makanan manis selama lebih dari tiga puluh menit." Saya juga diberitahu agar selalu menyikat gigi dengan baik sebelum tidur jika terlanjur makan.',
      },
      {
        jp: 'それから私は、毎日朝ごはんのあとと夜寝るまえに、五分くらいかけてていねいに歯を磨いています。前は一分くらいで終わらせていたけれど、今は音楽を聴きながらゆっくり磨くのが習慣になりました。おかげで、先月の診察では「とてもきれいですね」とほめてもらいました。次の予約は三か月後の九月の第一水曜日です。これからも毎月自分の健康を大切にしていこうと思います。',
        id: 'Sejak saat itu, setiap hari setelah sarapan dan sebelum tidur malam, saya menyikat gigi dengan teliti sekitar lima menit. Sebelumnya saya menyelesaikannya dalam sekitar satu menit, tetapi sekarang sudah menjadi kebiasaan menyikat dengan perlahan sambil mendengarkan musik. Berkat itu, pada pemeriksaan bulan lalu saya dipuji "sangat bersih ya". Reservasi berikutnya adalah tiga bulan lagi pada hari Rabu pertama bulan September. Ke depannya juga saya ingin terus menjaga kesehatan diri sendiri setiap bulan.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして「私」は土曜日ではなく水曜日に歯医者を予約しますか。',
        questionId: 'Mengapa "saya" memesan dokter gigi pada hari Rabu, bukan hari Sabtu?',
        options: [
          '土曜日は歯医者が休みだからです。',
          '土曜日の午前中はとても混むからです。',
          '水曜日は診察の料金が安いからです。',
          '水曜日しか先生がいないからです。',
        ],
        optionsId: [
          'Karena hari Sabtu klinik gigi tutup.',
          'Karena Sabtu pagi sangat ramai.',
          'Karena pada hari Rabu biaya pemeriksaan murah.',
          'Karena dokter hanya ada pada hari Rabu.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「土曜日も午前中だけ開いていますが、とても混むので、私はいつも水曜日の夕方五時に予約します。」 (Hari Sabtu juga buka pagi saja, tetapi sangat ramai, sehingga selalu memesan Rabu pukul 05.00 sore).',
      },
      {
        questionJp: '「私」は先月、歯医者の先生から何をもらいましたか。',
        questionId: 'Apa yang diterima "saya" dari dokter gigi bulan lalu?',
        options: [
          '甘いお菓子です。',
          '歯の薬です。',
          '新しい歯ブラシです。',
          '九月のカレンダーです。',
        ],
        optionsId: [
          'Camilan manis.',
          'Obat gigi.',
          'Sikat gigi baru.',
          'Kalender bulan September.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「先月の診察のあとで、先生は新しい歯ブラシを私にくれました。」 (Setelah pemeriksaan bulan lalu, dokter memberi saya sikat gigi baru).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          'この歯医者は木曜日と日曜日が休みです。',
          '「私」は毎月一回、歯医者へ通っています。',
          '今は毎日一分くらいで歯を磨いています。',
          '次の予約は九月の最後の日曜日です。',
        ],
        optionsId: [
          'Klinik gigi ini tutup pada hari Kamis dan Minggu.',
          '"Saya" pergi ke dokter gigi sebulan sekali.',
          'Sekarang setiap hari menyikat gigi sekitar satu menit.',
          'Reservasi berikutnya adalah hari Minggu terakhir bulan September.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 1 tertulis 「木曜日と日曜日は休みなので、気をつけなければなりません。」 (Hari Kamis dan Minggu tutup). Pilihan B salah (3 bulan sekali); C salah (sekarang 5 menit); D salah (Rabu pertama September).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Kebiasaan Memberi Hadiah Musim Panas dan Musim Dingin di Jepang',
    titleJp: '日本の夏と冬の贈り物の習慣',
    paragraphs: [
      {
        jp: '日本には、一年に二回、お世話になった人に感謝の気持ちを伝える贈り物の習慣があります。夏の贈り物は七月ごろに送る「お中元」で、冬の贈り物は十二月ごろに送る「お歳暮」と言います。私は去年、会社の先輩からこの習慣について教えてもらいました。特に冬の贈り物は、十二月二十日ごろまでに相手へ届くように送らなければならないと知って、少しおどろきました。遅れてしまったときは、お正月のあとで別の名前で送ってもいいそうです。',
        id: 'Di Jepang ada kebiasaan memberi hadiah dua kali setahun untuk menyampaikan rasa terima kasih kepada orang yang telah banyak membantu. Hadiah musim panas yang dikirim sekitar bulan Juli disebut "Ochugen", dan hadiah musim dingin yang dikirim sekitar bulan Desember disebut "Oseibo". Tahun lalu saya diajari oleh senior kantor tentang kebiasaan ini. Saya agak terkejut mengetahui bahwa khususnya hadiah musim dingin harus dikirim agar sampai kepada penerima sekitar tanggal 20 Desember. Katanya, jika terlanjur terlambat, boleh dikirim setelah Tahun Baru dengan nama yang berbeda.',
      },
      {
        jp: '季節によって、選ばれる贈り物の中身も変わります。夏は暑い日が続くので、つめたいジュースやアイスクリーム、ゼリーなどが人気があります。一方、冬は寒いので、あたたかいコーヒーやお茶、家族みんなで食べられるお肉やみかんがよく選ばれます。デパートでは六月の終わりや十一月の終わりになると、贈り物のための特別な売り場ができます。私は去年の十二月に初めてデパートへ行って、お世話になった日本語の先生にお茶のセットを送ったことがあります。',
        id: 'Isi hadiah yang dipilih juga berubah tergantung musim. Di musim panas, karena hari-hari panas terus berlanjut, jus dingin, es krim, jeli, dan sebagainya sangat populer. Di sisi lain, karena musim dingin terasa dingin, kopi hangat, teh, daging yang bisa dimakan sekeluarga, atau jeruk mikan sering dipilih. Di department store, saat akhir Juni atau akhir November dibuat area penjualan khusus untuk hadiah. Pada bulan Desember tahun lalu, untuk pertama kalinya saya pernah pergi ke department store dan mengirim satu set teh kepada guru bahasa Jepang yang telah banyak membantu saya.',
      },
      {
        jp: '先生は荷物を受け取ったあとで、すぐにていねいな手紙を書いてくれました。手紙には「寒い冬の夜に、あたたかいお茶を飲みながら家族と楽しく過ごしています」と書いてありました。私はその手紙を読んで、日本の贈り物の習慣はとてもあたたかい文化だと思いました。最近の若い人はあまり送らないことも多いけれど、感謝を伝えるのは大切なことです。今年の七月も、いつも親切にしてくれる先輩に冷たい飲み物をあげようと考えています。',
        id: 'Setelah menerima paket itu, guru segera menuliskan surat yang sopan untuk saya. Di dalam surat tertulis, "Pada malam musim dingin yang dingin, saya menghabiskan waktu dengan gembira bersama keluarga sambil minum teh hangat." Membaca surat itu, saya berpikir bahwa kebiasaan memberi hadiah di Jepang adalah budaya yang sangat hangat. Meskipun belakangan ini banyak anak muda yang tidak terlalu sering mengirimnya, menyampaikan rasa terima kasih adalah hal yang penting. Bulan Juli tahun ini juga saya berencana memberi minuman dingin kepada senior yang selalu bersikap ramah kepada saya.',
      },
    ],
    questions: [
      {
        questionJp: '冬の贈り物「お歳暮」はいつごろまでに届くように送らなければなりませんか。',
        questionId: 'Kira-kira paling lambat kapan hadiah musim dingin "Oseibo" harus dikirim agar sampai?',
        options: [
          '十一月の終わりごろまでです。',
          '十二月二十日ごろまでです。',
          '十二月三十一日までです。',
          'お正月のあとまでです。',
        ],
        optionsId: [
          'Sekitar akhir bulan November.',
          'Sekitar tanggal 20 Desember.',
          'Sampai tanggal 31 Desember.',
          'Sampai setelah Tahun Baru.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「特に冬の贈り物は、十二月二十日ごろまでに相手へ届くように送らなければならないと知って、少しおどろきました。」 (Khususnya hadiah musim dingin harus dikirim agar sampai sekitar tanggal 20 Desember).',
      },
      {
        questionJp: '「私」が去年の十二月に日本語の先生に送ったものは何ですか。',
        questionId: 'Apa yang dikirim "saya" kepada guru bahasa Jepang pada Desember tahun lalu?',
        options: [
          'つめたいジュースとゼリーです。',
          'みかんとお肉です。',
          'お茶のセットです。',
          'コーヒーとアイスクリームです。',
        ],
        optionsId: [
          'Jus dingin dan jeli.',
          'Jeruk mikan dan daging.',
          'Satu set teh.',
          'Kopi dan es krim.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「私は去年の十二月に初めてデパートへ行って、お世話になった日本語の先生にお茶のセットを送ったことがあります。」 (Desember tahun lalu saya mengirim satu set teh kepada guru bahasa Jepang).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '「お中元」は十二月ごろに送る冬の贈り物です。',
          '十二月二十日に遅れたら、もう絶対に送ってはいけません。',
          'デパートの特別な売り場は七月の終わりと十二月の終わりにできます。',
          '「私」は今年の七月に先輩へ冷たい飲み物をあげようと考えています。',
        ],
        optionsId: [
          '"Ochugen" adalah hadiah musim dingin yang dikirim sekitar Desember.',
          'Jika terlambat dari tanggal 20 Desember, sama sekali tidak boleh mengirim lagi.',
          'Area khusus di department store dibuat pada akhir Juli dan akhir Desember.',
          '"Saya" berencana memberi minuman dingin kepada senior pada Juli tahun ini.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf 3 tertulis 「今年の七月も、いつも親切にしてくれる先輩に冷たい飲み物をあげようと考えています。」 (Bulan Juli tahun ini juga berencana memberi minuman dingin kepada senior). Pilihan A terbalik; B salah (boleh setelah Tahun Baru); C salah (akhir Juni dan akhir November).',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Rencana Latihan Maraton dari Bulan Oktober hingga Bulan Februari',
    titleJp: '十月から二月までのマラソン練習',
    paragraphs: [
      {
        jp: '私は来年二月の第三日曜日に開かれる町のマラソン大会に出ることにしました。今まで十キロ以上走ったことがないけれど、友達の小林さんに誘われたので挑戦してみたいと思いました。大会まであと五か月しかないので、十月の初めから計画を立てて練習を始めました。無理をして足を痛めてはいけないので、毎日走る必要はなく、一週間に四日だけ練習することにしました。走るまえには必ず十分くらい体を伸ばして、けがをしないように気をつけています。',
        id: 'Saya memutuskan ikut lomba maraton kota yang akan diadakan pada hari Minggu ketiga bulan Februari tahun depan. Meskipun sampai sekarang saya belum pernah berlari lebih dari sepuluh kilometer, karena diajak teman saya Kobayashi, saya ingin mencobanya. Karena sampai lomba hanya tersisa lima bulan lagi, saya membuat rencana dan mulai berlatih sejak awal Oktober. Karena tidak boleh memaksakan diri hingga kaki sakit, tidak perlu berlari setiap hari, melainkan memutuskan berlatih empat hari saja dalam seminggu. Sebelum berlari, saya selalu melakukan peregangan sekitar sepuluh menit agar berhati-hati tidak cedera.',
      },
      {
        jp: '十月と十一月は涼しくて走りやすかったので、平日の夜に五キロずつ走りました。土曜日と日曜日の朝には、小林さんといっしょに公園で十キロ走る練習をしました。しかし、十二月に入って急に寒くなると、夜の練習がとてもつらくなりました。外は暗いし風も冷たいので、夜八時すぎに一人で走るのは少しあぶないと思いました。ですから、十二月からは平日の朝六時に起きて、仕事へ行くまえに走るように変えました。',
        id: 'Karena bulan Oktober dan November sejuk dan nyaman untuk berlari, pada malam hari kerja saya berlari masing-masing lima kilometer. Pada Sabtu dan Minggu pagi, saya berlatih lari sepuluh kilometer di taman bersama Kobayashi. Namun, ketika memasuki bulan Desember dan tiba-tiba menjadi dingin, latihan malam hari menjadi sangat berat. Karena di luar gelap dan anginnya dingin, saya pikir berlari sendirian lewat pukul 08.00 malam agak berbahaya. Oleh karena itu, mulai bulan Desember saya mengubahnya menjadi bangun pukul 06.00 pagi pada hari kerja dan berlari sebelum pergi bekerja.',
      },
      {
        jp: '一月になってからは、十五キロくらいの長い距離を走る日も増やしました。雨や雪が降った日は外で走らなくてもいいことにして、家で運動したり、ゆっくり休んだりしています。練習が終わったあとで、あたたかいお風呂に入りながら好きな音楽を聴く時間が一番の楽しみです。小林さんがいつも「最後までいっしょにがんばろう」と言ってくれるので、つらい日も続けることができました。二月の大会では、途中で歩かないでゴールできるようにがんばりたいと思います。',
        id: 'Sejak memasuki bulan Januari, saya juga menambah hari untuk berlari jarak jauh sekitar lima belas kilometer. Pada hari turun hujan atau salju, saya menetapkan boleh tidak berlari di luar, lalu berolahraga di rumah atau beristirahat dengan santai. Setelah latihan selesai, waktu mendengarkan musik kesukaan sambil berendam di bak mandi hangat adalah kesenangan terbesar saya. Karena Kobayashi selalu berkata "ayo berjuang bersama sampai akhir", saya bisa terus melanjutkannya bahkan di hari yang berat. Pada lomba bulan Februari nanti, saya ingin berusaha agar bisa mencapai garis finis tanpa berjalan di tengah jalan.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして「私」は十二月から平日の朝に走るように変えましたか。',
        questionId: 'Mengapa mulai bulan Desember "saya" mengubah latihan hari kerja ke pagi hari?',
        options: [
          '小林さんが朝しか時間がなかったからです。',
          '仕事が夜遅くまで忙しくなったからです。',
          '夜は暗くて風も冷たく、一人で走るのはあぶないと思ったからです。',
          '十月と十一月に足を痛めてしまったからです。',
        ],
        optionsId: [
          'Karena Kobayashi hanya punya waktu di pagi hari.',
          'Karena pekerjaan menjadi sibuk sampai larut malam.',
          'Karena malam hari gelap dan anginnya dingin, sehingga merasa agak berbahaya berlari sendirian.',
          'Karena kakinya sakit pada bulan Oktober dan November.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 2 tertulis 「外は暗いし風も冷たいので、夜八時すぎに一人で走るのは少しあぶないと思いました。ですから、十二月からは平日の朝六時に起きて、仕事へ行くまえに走るように変えました。」 (Karena di luar gelap dan anginnya dingin, terasa agak berbahaya berlari sendiri malam hari).',
      },
      {
        questionJp: '雨や雪が降った日、「私」はどうしていますか。',
        questionId: 'Pada hari turun hujan atau salju, apa yang dilakukan "saya"?',
        options: [
          '外で走らないで、家で運動したり休んだりしています。',
          'かさをさしながら五キロだけ走っています。',
          '小林さんと公園で十キロ走っています。',
          '必ずジムへ行って十五キロ走っています。',
        ],
        optionsId: [
          'Tidak berlari di luar, melainkan berolahraga di rumah atau beristirahat.',
          'Berlari lima kilometer saja sambil memakai payung.',
          'Berlari sepuluh kilometer di taman bersama Kobayashi.',
          'Selalu pergi ke gym dan berlari lima belas kilometer.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf 3 tertulis 「雨や雪が降った日は外で走らなくてもいいことにして、家で運動したり、ゆっくり休んだりしています。」 (Pada hari hujan atau salju boleh tidak berlari di luar, lalu berolahraga di rumah atau beristirahat).',
      },
      {
        questionJp: 'この文章の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi bacaan ini?',
        options: [
          '「私」は今まで何度も十キロ以上走ったことがあります。',
          'マラソン大会は来年二月の第三日曜日に開かれます。',
          '「私」は毎日休まないで走る計画を立てました。',
          '走るまえには何もせず、すぐ走り始めます。',
        ],
        optionsId: [
          '"Saya" sudah berkali-kali berlari lebih dari sepuluh kilometer sebelumnya.',
          'Lomba maraton diadakan pada hari Minggu ketiga bulan Februari tahun depan.',
          '"Saya" membuat rencana berlari setiap hari tanpa istirahat.',
          'Sebelum berlari tidak melakukan apa-apa dan langsung mulai berlari.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「私は来年二月の第三日曜日に開かれる町のマラソン大会に出ることにしました。」 (Lomba maraton kota diadakan pada hari Minggu ketiga bulan Februari tahun depan). Pilihan A, C, dan D bertentangan dengan bacaan.',
      },
    ],
    level: 'hard',
  },
  {
    title: 'Pengumuman Jam Buka Kolam Renang Umum Menurut Musim',
    titleJp: '市民プールの季節ごとの営業時間',
    paragraphs: [
      {
        jp: '市民プールをご利用のみなさまへ、季節ごとの営業時間とルールをお知らせします。七月と八月の夏休み期間は、朝九時から夜八時まで開いています。九月から六月までは、平日は午前十時から夜七時半までで、土曜日と日曜日は午前九時半から夕方六時までです。毎月第一月曜日は掃除と点検のため休みになりますが、その日が祝日の場合は次の火曜日が休みになります。また、十二月二十九日から一月三日までの年末年始も休みですので、ご注意ください。',
        id: 'Kepada para pengguna kolam renang umum, kami mengumumkan jam operasional dan aturan menurut musim. Selama masa liburan musim panas bulan Juli dan Agustus, buka dari pukul 09.00 pagi sampai pukul 08.00 malam. Dari bulan September sampai Juni, hari kerja dari pukul 10.00 pagi sampai 07.30 malam, sedangkan hari Sabtu dan Minggu dari pukul 09.30 pagi sampai 06.00 sore. Setiap hari Senin pertama tiap bulan tutup untuk pembersihan dan pemeriksaan, tetapi jika hari itu adalah hari libur nasional, maka hari Selasa berikutnya yang tutup. Selain itu, harap diperhatikan bahwa libur akhir dan awal tahun dari 29 Desember sampai 3 Januari juga tutup.',
      },
      {
        jp: 'プールを利用するまえに、必ずシャワーを浴びてから水に入らなければなりません。水着と水泳帽子を持っていない人はプールに入れませんが、受付で借りてもいいです。プールの中では走ったり、飛び込んだりしてはいけません。また、小学生以下の子どもだけで入ることはできないので、必ず大人の人といっしょに来てください。五十分泳いだあとで、安全のため十分間の休み時間がありますから、アナウンスが聞こえたら一度プールから上がってください。',
        id: 'Sebelum menggunakan kolam renang, Anda harus selalu mandi shower terlebih dahulu sebelum masuk ke air. Orang yang tidak membawa baju renang dan topi renang tidak bisa masuk kolam, tetapi boleh menyewanya di meja resepsionis. Di area kolam renang tidak boleh berlari atau melompat terjun. Selain itu, anak usia SD ke bawah tidak bisa masuk sendirian, sehingga harap selalu datang bersama orang dewasa. Setelah berenang selama lima puluh menit, demi keselamatan ada waktu istirahat sepuluh menit, jadi jika terdengar pengumuman harap keluar dari kolam sejenak.',
      },
      {
        jp: '利用料金は、大人が二時間で四百円、中学生と小学生は二百円です。二時間を過ぎると、一時間ごとに百円を追加で払わなければなりません。特に七月と八月の午後一時から四時ごろまでは、家族連れが多くてとても混みます。ゆっくり泳ぎたい方は、朝の時間や夕方六時すぎの利用をおすすめします。みなさんが安全で楽しく泳げるように、ルールを守ってご利用ください。',
        id: 'Biaya penggunaan adalah 400 yen untuk dewasa selama dua jam, dan 200 yen untuk siswa SMP dan SD. Jika melewati dua jam, harus membayar tambahan 100 yen setiap satu jam. Khususnya pada bulan Juli dan Agustus dari pukul 01.00 sampai sekitar pukul 04.00 sore, banyak pengunjung keluarga sehingga sangat ramai. Bagi Anda yang ingin berenang dengan santai, kami menyarankan penggunaan pada waktu pagi atau lewat pukul 06.00 sore. Agar semua orang dapat berenang dengan aman dan menyenangkan, harap patuhi aturan saat menggunakan fasilitas ini.',
      },
    ],
    questions: [
      {
        questionJp: '毎月第一月曜日が祝日のとき、プールはいつ休みになりますか。',
        questionId: 'Ketika hari Senin pertama setiap bulan adalah hari libur nasional, kapan kolam renang tutup?',
        options: [
          'その月曜日です。',
          '次の火曜日です。',
          '前の日曜日です。',
          'その月は休みになりません。',
        ],
        optionsId: [
          'Hari Senin tersebut.',
          'Hari Selasa berikutnya.',
          'Hari Minggu sebelumnya.',
          'Bulan itu tidak ada hari libur.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 1 tertulis 「毎月第一月曜日は掃除と点検のため休みになりますが、その日が祝日の場合は次の火曜日が休みになります。」 (Jika hari Senin pertama adalah hari libur nasional, maka hari Selasa berikutnya yang tutup).',
      },
      {
        questionJp: '大人がこのプールを三時間利用したとき、料金はいくらになりますか。',
        questionId: 'Jika orang dewasa menggunakan kolam renang ini selama tiga jam, berapa biayanya?',
        options: [
          '四百円です。',
          '五百円です。',
          '六百円です。',
          '三百円です。',
        ],
        optionsId: [
          '400 yen.',
          '500 yen.',
          '600 yen.',
          '300 yen.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis 「大人が二時間で四百円」 dan 「二時間を過ぎると、一時間ごとに百円を追加で払わなければなりません」 (2 jam = 400 yen, lewat 2 jam tambah 100 yen per jam, jadi 3 jam = 400 + 100 = 500 yen).',
      },
      {
        questionJp: 'このお知らせの内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi pengumuman ini?',
        options: [
          '水着を持っていない人は、絶対にプールに入れません。',
          '小学生は一人だけでプールに入ってもいいです。',
          '十月の土曜日は午前九時半から夕方六時まで開いています。',
          '七月と八月は夕方六時すぎが一番混みます。',
        ],
        optionsId: [
          'Orang yang tidak membawa baju renang sama sekali tidak bisa masuk kolam.',
          'Siswa SD boleh masuk kolam renang sendirian.',
          'Pada hari Sabtu bulan Oktober, buka dari pukul 09.30 pagi sampai 06.00 sore.',
          'Pada bulan Juli dan Agustus, waktu paling ramai adalah lewat pukul 06.00 sore.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf 1 tertulis 「九月から六月までは、平日は午前十時から夜七時半までで、土曜日と日曜日は午前九時半から夕方六時までです。」 (Dari September sampai Juni, termasuk Oktober, hari Sabtu buka pukul 09.30 pagi sampai 06.00 sore).',
      },
    ],
    level: 'hard',
  },
];
