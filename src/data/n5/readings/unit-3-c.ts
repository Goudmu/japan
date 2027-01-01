import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_3_C: QuizReadingRaw[] = [
  // 1. medium
  {
    title: 'Aturan Perpustakaan Universitas',
    titleJp: '大学の図書館のルール',
    level: 'medium',
    paragraphs: [
      {
        jp: 'これは大学の図書館のルールです。図書館は月曜日から土曜日まで、朝九時から夜八時まで開いています。日曜日と休みの日は閉まっています。学生は学生証を持って来てください。図書館の中で大きな声で話してはいけません。',
        id: 'Ini adalah aturan perpustakaan universitas. Perpustakaan buka dari hari Senin sampai Sabtu, dari pukul 9 pagi sampai pukul 8 malam. Hari Minggu dan hari libur tutup. Mahasiswa harap membawa kartu mahasiswa. Di dalam perpustakaan tidak boleh berbicara dengan suara keras.',
      },
      {
        jp: '本は一人五冊まで借りることができます。借りる期間は二週間です。新しい雑誌と辞書は外へ持って行くことができません。図書館の中で読んでください。本を返す日が遅れると、一週間本を借りることができません。',
        id: 'Setiap orang dapat meminjam maksimal lima buku. Lama peminjaman adalah dua minggu. Majalah baru dan kamus tidak dapat dibawa keluar. Silakan baca di dalam perpustakaan. Jika terlambat mengembalikan buku, selama satu minggu tidak dapat meminjam buku.',
      },
      {
        jp: '図書館の中で食べ物を食べてはいけません。でも、ふたがある水やお茶は飲んでもいいです。勉強の机には、鉛筆とノートと辞書を置くことができます。分からない本があったら、図書館の人に聞いてください。みんなできれいに図書館を使いましょう。',
        id: 'Di dalam perpustakaan tidak boleh makan makanan. Namun, air atau teh yang memiliki tutup boleh diminum. Di meja belajar, Anda boleh meletakkan pensil, buku catatan, dan kamus. Jika ada buku yang tidak diketahui letaknya, silakan bertanya kepada petugas perpustakaan. Mari kita gunakan perpustakaan dengan bersih bersama-sama.',
      },
    ],
    questions: [
      {
        questionJp: '図書館はいつ閉まっていますか。',
        questionId: 'Kapan perpustakaan tutup?',
        options: [
          '土曜日と日曜日',
          '日曜日と休みの日',
          '月曜日と休みの日',
          '毎日夜七時から',
        ],
        optionsId: [
          'Hari Sabtu dan Minggu',
          'Hari Minggu dan hari libur',
          'Hari Senin dan hari libur',
          'Setiap hari mulai pukul 7 malam',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama disebutkan "日曜日と休みの日は閉まっています" (Hari Minggu dan hari libur tutup).',
      },
      {
        questionJp: '外へ持って行くことができないものは何ですか。',
        questionId: 'Barang apa yang tidak boleh dibawa keluar?',
        options: [
          '日本語の本とノート',
          '学生証と鉛筆',
          '新しい雑誌と辞書',
          '古い本と教科書',
        ],
        optionsId: [
          'Buku bahasa Jepang dan buku catatan',
          'Kartu mahasiswa dan pensil',
          'Majalah baru dan kamus',
          'Buku lama dan buku pelajaran',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menjelaskan "新しい雑誌と辞書は外へ持って行くことができません" (Majalah baru dan kamus tidak bisa dibawa keluar).',
      },
      {
        questionJp: '図書館の中でしてもいいことは何ですか。',
        questionId: 'Apa yang boleh dilakukan di dalam perpustakaan?',
        options: [
          'ふたがあるお茶を飲むこと',
          '大きな声で友だちと話すこと',
          '机の上でお弁当を食べること',
          '本を六冊借りること',
        ],
        optionsId: [
          'Minum teh yang memiliki tutup',
          'Berbicara dengan suara keras bersama teman',
          'Makan bekal di atas meja',
          'Meminjam enam buku',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga tertulis "ふたがある水やお茶は飲んでもいいです" (Air atau teh yang bertutup boleh diminum).',
      },
    ],
  },

  // 2. hard
  {
    title: 'Pengumuman Ujian Bahasa Jepang Akhir Bulan',
    titleJp: '今月の日本語テストのお知らせ',
    level: 'hard',
    paragraphs: [
      {
        jp: '学生のみなさんへ、今月の日本語テストのお知らせです。テストは今月の二十八日、金曜日の朝十時から十一時半まで行います。いつもの三階の教室ではなくて、二階の大きい教室でテストをします。九時四十五分までに教室へ来てください。遅れたら、テストを受けることができません。',
        id: 'Kepada seluruh mahasiswa, ini adalah pengumuman ujian bahasa Jepang bulan ini. Ujian dilaksanakan pada tanggal 28 bulan ini, hari Jumat, dari pukul 10.00 sampai 11.30 pagi. Ujian tidak dilakukan di ruang kelas lantai 3 seperti biasa, melainkan di ruang kelas besar di lantai 2. Harap datang ke ruang kelas paling lambat pukul 9.45. Jika terlambat, tidak dapat mengikuti ujian.',
      },
      {
        jp: 'テストの日に机の上に置いてもいいものは、鉛筆と消しゴムだけです。ボールペンや赤いペンは使わないでください。辞書とノートとスマートフォンは、テストが始まる前にかばんの中に入れてください。テストの範囲は教科書の第五課から第八課までです。漢字の問題と読む問題がたくさん出ます。',
        id: 'Barang yang boleh diletakkan di atas meja pada hari ujian hanyalah pensil dan penghapus. Jangan menggunakan pulpen atau pena merah. Masukkan kamus, buku catatan, dan ponsel ke dalam tas sebelum ujian dimulai. Cakupan ujian adalah dari Bab 5 sampai Bab 8 buku pelajaran. Soal kanji dan soal membaca akan keluar cukup banyak.',
      },
      {
        jp: 'テストの前の木曜日に、教室で質問の時間があります。分からない文法や漢字があったら、先生に聞いてください。宿題のプリントをもう一度よく復習するといいと思います。病気でテストに来られない人は、朝九時までに学校へ電話をしてください。みんながんばりましょう。',
        id: 'Pada hari Kamis sebelum ujian, ada sesi tanya jawab di ruang kelas. Jika ada tata bahasa atau kanji yang belum dipahami, silakan bertanya kepada guru. Sebaiknya ulang kembali lembar PR dengan saksama. Bagi yang tidak bisa datang ujian karena sakit, harap menelepon sekolah sebelum pukul 9 pagi. Mari kita berusaha sebaik mungkin.',
      },
    ],
    questions: [
      {
        questionJp: 'テストはどこの教室で何時から始まりますか。',
        questionId: 'Di ruang kelas mana dan jam berapa ujian dimulai?',
        options: [
          '三階の教室で十時から',
          '二階の教室で九時四十五分から',
          '三階の教室で九時半から',
          '二階の大きい教室で十時から',
        ],
        optionsId: [
          'Di ruang kelas lantai 3 mulai pukul 10.00',
          'Di ruang kelas lantai 2 mulai pukul 9.45',
          'Di ruang kelas lantai 3 mulai pukul 9.30',
          'Di ruang kelas besar lantai 2 mulai pukul 10.00',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebut ujian dimulai pukul 10.00 ("朝十時から") di ruang kelas besar lantai 2 ("二階の大きい教室"). Pukul 9.45 adalah batas waktu kedatangan.',
      },
      {
        questionJp: 'テストのとき、使ってはいけないものはどれですか。',
        questionId: 'Manakah barang yang tidak boleh digunakan saat ujian?',
        options: [
          'ボールペンと辞書',
          '鉛筆と消しゴム',
          '黒い鉛筆だけ',
          '新しい消しゴム',
        ],
        optionsId: [
          'Pulpen dan kamus',
          'Pensil dan penghapus',
          'Hanya pensil hitam',
          'Penghapus baru',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua melarang penggunaan pulpen ("ボールペンや赤いペンは使わないでください") dan meminta kamus dimasukkan ke tas.',
      },
      {
        questionJp: '病気でテストに行けない人は、どうしますか。',
        questionId: 'Apa yang harus dilakukan orang yang tidak bisa ikut ujian karena sakit?',
        options: [
          '木曜日に教室へ行く',
          '友だちに宿題をわたす',
          '朝九時までに学校へ電話する',
          '十一時半に教室へ来る',
        ],
        optionsId: [
          'Pergi ke ruang kelas pada hari Kamis',
          'Menyerahkan PR kepada teman',
          'Menelepon sekolah sebelum pukul 9 pagi',
          'Datang ke ruang kelas pada pukul 11.30',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyatakan "病気でテストに来られない人は、朝九時までに学校へ電話をしてください" (Harap menelepon sekolah sebelum pukul 9 pagi).',
      },
    ],
  },

  // 3. hard
  {
    title: 'Akhir Pekan di Perpustakaan Kota',
    titleJp: '週末の町の図書館',
    level: 'hard',
    paragraphs: [
      {
        jp: '先週の週末は、ほとんど町の図書館で過ごしました。来週の火曜日に大学の大きい試験があるからです。土曜日の朝九時半に、クラスメートのケンさんと図書館の前で会いました。二階の静かな勉強室に入って、まず日本語の文法を復習しました。分からない言葉は紙の辞書で調べて、ノートにきれいに書きました。',
        id: 'Akhir pekan lalu, saya hampir sepenuhnya berada di perpustakaan kota. Itu karena hari Selasa minggu depan ada ujian besar di universitas. Pada Sabtu pagi pukul 9.30, saya bertemu teman sekelas saya, Ken, di depan perpustakaan. Kami masuk ke ruang belajar yang tenang di lantai dua, lalu pertama-tama mengulang tata bahasa Jepang. Kata-kata yang tidak kami ketahui kami cari di kamus cetak dan tulis rapi di buku catatan.',
      },
      {
        jp: '昼の十二時半に図書館を出て、近くの安い食堂でカレーを食べました。ケンさんは英語がとても上手なので、食べながら英語の宿題も教えてくれました。午後二時に図書館へ戻って、今度は漢字の練習をしました。二人で問題を出し合って、五十個の漢字を覚えました。夕方五時ごろ、頭が少し疲れましたが、とてもいい勉強になりました。',
        id: 'Pukul 12.30 siang, kami keluar dari perpustakaan dan makan kari di rumah makan murah terdekat. Karena Ken sangat mahir berbahasa Inggris, sambil makan ia juga mengajari saya PR bahasa Inggris. Pukul 2 siang kami kembali ke perpustakaan, lalu kali ini berlatih kanji. Kami saling memberi soal dan menghafal lima puluh kanji. Sekitar pukul 5 sore kepala terasa agak lelah, tetapi belajarnya sangat bermanfaat.',
      },
      {
        jp: '日曜日は一人でもう一度図書館へ行きました。土曜日より人が少なかったので、窓の近くの明るい席に座ることができました。午前中は試験の練習問題を解いて、間違えたところを赤いペンで直しました。帰る前に、やさしい日本語の小説を二冊借りました。今週末もまた図書館で勉強したいです。',
        id: 'Pada hari Minggu, saya pergi ke perpustakaan sekali lagi seorang diri. Karena pengunjungnya lebih sedikit daripada hari Sabtu, saya bisa duduk di kursi terang dekat jendela. Sepanjang pagi saya mengerjakan soal latihan ujian, lalu memperbaiki bagian yang salah dengan pena merah. Sebelum pulang, saya meminjam dua novel bahasa Jepang yang mudah. Akhir pekan ini pun saya ingin belajar di perpustakaan lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして週末に図書館で勉強しましたか。',
        questionId: 'Mengapa penulis belajar di perpustakaan pada akhir pekan?',
        options: [
          '家がうるさいから',
          '来週の火曜日に大学の大きい試験があるから',
          'ケンさんに本を返すから',
          '図書館で新しい辞書を買いたいから',
        ],
        optionsId: [
          'Karena rumah sedang berisik',
          'Karena Selasa depan ada ujian besar di universitas',
          'Karena ingin mengembalikan buku kepada Ken',
          'Karena ingin membeli kamus baru di perpustakaan',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menjelaskan "来週の火曜日に大学の大きい試験があるからです" (Karena hari Selasa minggu depan ada ujian besar di universitas).',
      },
      {
        questionJp: '土曜日の午後に何をしていましたか。',
        questionId: 'Apa yang mereka lakukan pada Sabtu sore?',
        options: [
          '近くの食堂でカレーを食べた',
          '英語の宿題を一人でやった',
          'やさしい日本語の小説を読んだ',
          'ケンさんと問題を出し合って漢字を覚えた',
        ],
        optionsId: [
          'Makan kari di rumah makan terdekat',
          'Mengerjakan PR bahasa Inggris sendiri',
          'Membaca novel bahasa Jepang yang mudah',
          'Saling memberi soal dengan Ken untuk menghafal kanji',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua disebutkan "午後二時に図書館へ戻って、今度は漢字の練習をしました。二人で問題を出し合って、五十個の漢字を覚えました".',
      },
      {
        questionJp: '日曜日の図書館はどうでしたか。',
        questionId: 'Bagaimana keadaan perpustakaan pada hari Minggu?',
        options: [
          '土曜日より人が少なくて、窓の近くに座れた',
          '人がとても多くて、席がなかった',
          'ケンさんと一緒に練習問題を解いた',
          '本を借りることができなかった',
        ],
        optionsId: [
          'Lebih sedikit orang daripada Sabtu, sehingga bisa duduk dekat jendela',
          'Sangat ramai sampai tidak ada tempat duduk',
          'Mengerjakan soal latihan bersama Ken',
          'Tidak bisa meminjam buku',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan "土曜日より人が少なかったので、窓の近くの明るい席に座ることができました".',
      },
    ],
  },

  // 4. hard
  {
    title: 'Rencana Belajar Kelompok Sebelum Ujian',
    titleJp: 'テストの前のグループ勉強の計画',
    level: 'hard',
    paragraphs: [
      {
        jp: '来週の月曜日に漢字と会話のテストがあります。一人で勉強するとすぐに眠くなるので、クラスメートと四人でグループ勉強をすることにしました。メンバーは私と、アユさんと、リナさんと、タナカさんです。場所は学校の二〇三番の教室で、金曜日の授業のあと午後三時半から始めます。先生に話して、教室を借りる許可をもらいました。',
        id: 'Hari Senin minggu depan ada ujian kanji dan percakapan. Karena kalau belajar sendiri cepat mengantuk, saya memutuskan belajar kelompok berempat bersama teman sekelas. Anggotanya adalah saya, Ayu, Rina, dan Tanaka. Tempatnya di ruang kelas 203 sekolah, dimulai pukul 3.30 sore setelah pelajaran hari Jumat. Saya sudah berbicara dengan guru dan mendapat izin meminjam ruang kelas.',
      },
      {
        jp: '時間が二時間しかないので、計画をきちんと立てました。最初の四十分は、アユさんが作った漢字のカードを使って読み方と書き方を練習します。次の四十分は、二人ずつのペアになって会話の練習をします。タナカさんは発音がきれいなので、みんなの会話を聞いてアドバイスをしてくれます。私は大きい日本語の辞書と余分なノートを持って行くつもりです。',
        id: 'Karena waktunya hanya dua jam, kami menyusun rencana dengan rapi. Empat puluh menit pertama, kami akan berlatih cara baca dan tulis menggunakan kartu kanji buatan Ayu. Empat puluh menit berikutnya, kami berpasangan dua-dua untuk berlatih percakapan. Karena pelafalan Tanaka bagus, ia akan mendengarkan percakapan kami semua dan memberi saran. Saya berencana membawa kamus bahasa Jepang yang besar dan buku catatan cadangan.',
      },
      {
        jp: '最後の四十分は、去年のテストの問題をみんなで一緒に解きます。分からない文法があったら、月曜日の朝に先生に質問するためにメモを書きます。勉強が終わったら、学校の近くのカフェでお茶を飲みながら少し休みたいです。みんなで助け合って勉強すれば、きっと全員いい点が取れると思います。金曜日の午後がとても楽しみです。',
        id: 'Empat puluh menit terakhir, kami akan mengerjakan soal ujian tahun lalu bersama-sama. Jika ada tata bahasa yang tidak dipahami, kami akan menulis catatan untuk ditanyakan kepada guru pada Senin pagi. Setelah belajar selesai, saya ingin beristirahat sebentar sambil minum teh di kafe dekat sekolah. Jika kami belajar saling membantu, saya rasa semuanya pasti bisa mendapat nilai bagus. Saya sangat menantikan Jumat sore.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてグループ勉強をすることにしましたか。',
        questionId: 'Mengapa mereka memutuskan untuk belajar kelompok?',
        options: [
          '先生に言われたから',
          '家で辞書がないから',
          '一人で勉強するとすぐに眠くなるから',
          '学校のカフェへ行きたいから',
        ],
        optionsId: [
          'Karena disuruh oleh guru',
          'Karena di rumah tidak ada kamus',
          'Karena kalau belajar sendiri cepat mengantuk',
          'Karena ingin pergi ke kafe sekolah',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan "一人で勉強するとすぐに眠くなるので、クラスメートと四人でグループ勉強をすることにしました".',
      },
      {
        questionJp: 'グループ勉強でタナカさんは何をしますか。',
        questionId: 'Apa yang dilakukan Tanaka dalam belajar kelompok?',
        options: [
          '漢字のカードを作って持って来る',
          'みんなの会話を聞いてアドバイスをする',
          '大きい辞書とノートを持って行く',
          '教室を借りる許可を先生にもらう',
        ],
        optionsId: [
          'Membuat dan membawa kartu kanji',
          'Mendengarkan percakapan semua orang dan memberi saran',
          'Membawa kamus besar dan buku catatan',
          'Meminta izin meminjam ruang kelas kepada guru',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua dijelaskan "タナカさんは発音がきれいなので、みんなの会話を聞いてアドバイスをしてくれます".',
      },
      {
        questionJp: '分からない文法があったら、どうしますか。',
        questionId: 'Jika ada tata bahasa yang tidak dipahami, apa yang akan mereka lakukan?',
        options: [
          'その場ですぐ先生に電話する',
          'カフェの人に聞いて調べる',
          'あきらめて次の問題へ行く',
          'メモを書いて月曜日の朝に先生に質問する',
        ],
        optionsId: [
          'Langsung menelepon guru saat itu juga',
          'Bertanya kepada pegawai kafe untuk mencarinya',
          'Menyerah dan lanjut ke soal berikutnya',
          'Menulis catatan dan bertanya kepada guru pada Senin pagi',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyatakan "分からない文法があったら、月曜日の朝に先生に質問するためにメモを書きます".',
      },
    ],
  },

  // 5. hard
  {
    title: 'Pengumuman Perubahan Jadwal Kelas Bahasa Inggris',
    titleJp: '英語のクラスの時間変更のお知らせ',
    level: 'hard',
    paragraphs: [
      {
        jp: '一年生の英語のクラスのみなさんへお知らせします。来週の火曜日の朝、スミス先生が別の大学の会議へ行くことになりました。そのため、火曜日の朝九時の英語の授業は休みになります。代わりに、木曜日の午後一時半から三時まで授業を行います。いつもと曜日も時間も違うので、間違えないでください。',
        id: 'Pengumuman untuk seluruh mahasiswa kelas bahasa Inggris tingkat satu. Selasa pagi minggu depan, Pak Smith harus menghadiri rapat di universitas lain. Oleh karena itu, pelajaran bahasa Inggris hari Selasa pukul 9 pagi diliburkan. Sebagai gantinya, pelajaran akan dilaksanakan pada hari Kamis pukul 1.30 sampai 3.00 siang. Karena hari dan jamnya berbeda dari biasanya, harap jangan sampai keliru.',
      },
      {
        jp: '木曜日の教室は、いつもの一〇五番ではなくて、三階の三〇二番の教室です。三〇二番の教室には大きいテレビがあるので、英語の短い映画を見て勉強します。教科書とノートと筆記用具を忘れずに持って来てください。特に、新しい単語を調べるための辞書があると便利です。教室に入る前に、廊下で静かに待っていてください。',
        id: 'Ruang kelas pada hari Kamis bukanlah ruang 105 seperti biasa, melainkan ruang 302 di lantai tiga. Karena di ruang 302 ada televisi besar, kita akan belajar dengan menonton film pendek berbahasa Inggris. Jangan lupa membawa buku pelajaran, buku catatan, dan alat tulis. Terutama, akan sangat membantu jika membawa kamus untuk mencari kosakata baru. Sebelum masuk ruang kelas, harap menunggu dengan tenang di koridor.',
      },
      {
        jp: '火曜日に出す予定だった英語の宿題は、木曜日の授業の最初に先生へわたしてください。もし木曜日の午後にほかの授業があって来られない学生は、水曜日の夕方五時までにスミス先生の部屋へ宿題を持って行ってください。質問がある人は、学校の事務所で聞くことができます。みんなにこのお知らせを伝えてください。',
        id: 'PR bahasa Inggris yang semula dijadwalkan dikumpulkan hari Selasa, silakan diserahkan kepada guru di awal pelajaran hari Kamis. Jika ada mahasiswa yang tidak bisa datang karena ada kuliah lain pada Kamis siang, harap membawa PR ke ruangan Pak Smith paling lambat Rabu pukul 5 sore. Bagi yang memiliki pertanyaan, dapat bertanya di kantor sekolah. Tolong sampaikan pengumuman ini kepada semuanya.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして来週の火曜日の英語の授業は休みですか。',
        questionId: 'Mengapa kelas bahasa Inggris Selasa depan libur?',
        options: [
          'スミス先生が別の大学の会議へ行くから',
          '一〇五番の教室が使えないから',
          '火曜日は学校の休みの日だから',
          'スミス先生が病気になったから',
        ],
        optionsId: [
          'Karena Pak Smith pergi ke rapat di universitas lain',
          'Karena ruang kelas 105 tidak dapat dipakai',
          'Karena hari Selasa adalah hari libur sekolah',
          'Karena Pak Smith sedang sakit',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menjelaskan "来週の火曜日の朝、スミス先生が別の大学の会議へ行くことになりました。そのため、火曜日の朝九時の英語の授業は休みになります".',
      },
      {
        questionJp: '木曜日の授業では、どの教室で何をしますか。',
        questionId: 'Pada pelajaran hari Kamis, di ruang kelas mana dan apa yang dilakukan?',
        options: [
          '一〇五番の教室でテストをする',
          '三〇二番の教室で漢字を書く',
          '三〇二番の教室で英語の短い映画を見て勉強する',
          '学校の事務所でスミス先生と話す',
        ],
        optionsId: [
          'Mengerjakan ujian di ruang 105',
          'Menulis kanji di ruang 302',
          'Belajar dengan menonton film pendek berbahasa Inggris di ruang 302',
          'Berbicara dengan Pak Smith di kantor sekolah',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebut kelas pindah ke "三階の三〇二番の教室" dan di sana "英語の短い映画を見て勉強します".',
      },
      {
        questionJp: '木曜日の授業に来られない学生は、いつまでに宿題を出しますか。',
        questionId: 'Paling lambat kapan mahasiswa yang tidak bisa hadir hari Kamis harus mengumpulkan PR?',
        options: [
          '火曜日の朝九時まで',
          '水曜日の夕方五時まで',
          '木曜日の午後三時まで',
          '金曜日の昼十二時まで',
        ],
        optionsId: [
          'Sampai Selasa pukul 9 pagi',
          'Sampai Rabu pukul 5 sore',
          'Sampai Kamis pukul 3 sore',
          'Sampai Jumat pukul 12 siang',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan "水曜日の夕方五時までにスミス先生の部屋へ宿題を持って行ってください".',
      },
    ],
  },

  // 6. hard
  {
    title: 'Mencari Kamus Baru di Toko Buku',
    titleJp: '本屋で新しい辞書を探した週末',
    level: 'hard',
    paragraphs: [
      {
        jp: '大学に入ってから、日本語の授業が高校のときよりずっと難しくなりました。今まで使っていた小さい辞書には、新しい言葉があまり載っていません。それで、先週の日曜日に友だちのミカさんと駅の前の大きい本屋へ行きました。新しい日本語の辞書と、授業で使う文房具を買うためです。本屋は三階まであって、とても広かったです。',
        id: 'Sejak masuk universitas, pelajaran bahasa Jepang menjadi jauh lebih sulit dibanding saat SMA. Di kamus kecil yang selama ini saya pakai, kata-kata baru tidak banyak tercantum. Karena itu, hari Minggu lalu saya pergi ke toko buku besar di depan stasiun bersama teman saya, Mika. Tujuannya untuk membeli kamus bahasa Jepang baru dan alat tulis untuk kuliah. Toko bukunya terdiri dari tiga lantai dan sangat luas.',
      },
      {
        jp: '二階の語学のコーナーには、いろいろな種類の辞書が並んでいました。紙の辞書は少し重いですが、字が大きくて見やすかったです。一方、電子辞書は軽くてすぐ言葉を調べられますが、値段がとても高かったです。三十分ぐらい迷ってから、例文がたくさん載っている紙の辞書を選びました。ミカさんも「それが一番勉強しやすいよ」と言いました。',
        id: 'Di bagian bahasa di lantai dua, berjejer berbagai jenis kamus. Kamus cetak agak berat, tetapi hurufnya besar dan mudah dibaca. Di sisi lain, kamus elektronik ringan dan bisa mencari kata dengan cepat, tetapi harganya sangat mahal. Setelah ragu sekitar tiga puluh menit, saya memilih kamus cetak yang memuat banyak contoh kalimat. Mika juga berkata, "Itu yang paling mudah untuk belajar."',
      },
      {
        jp: '辞書を買ったあと、一階の文房具のコーナーへ降りました。そこで、漢字の練習用のノートを三冊と、書きやすい黒いボールペンを二本買いました。消しゴムも一つ欲しかったので、白い小さい消しゴムを選びました。買い物が終わって家へ帰ってから、さっそく新しい辞書で月曜日の授業の言葉を調べました。いい辞書が見つかって本当にうれしかったです。',
        id: 'Setelah membeli kamus, kami turun ke bagian alat tulis di lantai satu. Di sana, saya membeli tiga buku catatan khusus latihan kanji dan dua pulpen hitam yang enak dipakai menulis. Karena saya juga ingin satu penghapus, saya memilih penghapus kecil berwarna putih. Setelah selesai berbelanja dan pulang ke rumah, saya langsung mencari kosakata untuk pelajaran hari Senin dengan kamus baru itu. Saya sangat senang karena menemukan kamus yang bagus.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして新しい辞書を買いに行きましたか。',
        questionId: 'Mengapa penulis pergi membeli kamus baru?',
        options: [
          '前の辞書を学校でなくしたから',
          'ミカさんに辞書を貸したから',
          '電子辞書が安くなっていたから',
          '今までの小さい辞書に新しい言葉があまり載っていないから',
        ],
        optionsId: [
          'Karena kamus sebelumnya hilang di sekolah',
          'Karena meminjamkan kamus kepada Mika',
          'Karena kamus elektronik sedang murah',
          'Karena di kamus kecil sebelumnya kata-kata baru tidak banyak tercantum',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menjelaskan "今まで使っていた小さい辞書には、新しい言葉があまり載っていません。それで…買いに行きました".',
      },
      {
        questionJp: 'どんな辞書を買いましたか。',
        questionId: 'Kamus seperti apa yang dibeli?',
        options: [
          '例文がたくさん載っている紙の辞書',
          '軽くてすぐ調べられる電子辞書',
          '値段が一番安い小さい辞書',
          '英語と日本語の薄い辞書',
        ],
        optionsId: [
          'Kamus cetak yang memuat banyak contoh kalimat',
          'Kamus elektronik yang ringan dan cepat dicari',
          'Kamus kecil yang harganya paling murah',
          'Kamus tipis bahasa Inggris dan Jepang',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyebutkan "三十分ぐらい迷ってから、例文がたくさん載っている紙の辞書を選びました".',
      },
      {
        questionJp: '一階の文房具のコーナーで買わなかったものはどれですか。',
        questionId: 'Manakah barang yang TIDAK dibeli di bagian alat tulis lantai satu?',
        options: [
          '漢字の練習用のノート',
          '赤い鉛筆',
          '黒いボールペン',
          '白い小さい消しゴム',
        ],
        optionsId: [
          'Buku catatan latihan kanji',
          'Pensil merah',
          'Pulpen hitam',
          'Penghapus kecil berwarna putih',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyebut penulis membeli 3 buku catatan latihan kanji, 2 pulpen hitam, dan 1 penghapus kecil putih. Pensil merah tidak dibeli.',
      },
    ],
  },

  // 7. hard
  {
    title: 'Mengapa Saya Belajar Bahasa Jepang di Universitas',
    titleJp: '大学で日本語を勉強する理由',
    level: 'hard',
    paragraphs: [
      {
        jp: '私は今、大学の二年生で、毎日日本語を勉強しています。日本語に興味を持ったきっかけは、高校のときに見た日本のアニメと旅行の本でした。日本の文化や町がとてもきれいだったので、いつか日本へ行ってみたいと思いました。そして、日本の人と直接日本語で話したいと考えて、大学で日本語を専攻することにしました。家族も私の夢を応援してくれています。',
        id: 'Saya sekarang mahasiswa tingkat dua universitas, dan setiap hari belajar bahasa Jepang. Awal mula saya tertarik pada bahasa Jepang adalah anime Jepang dan buku perjalanan yang saya lihat saat SMA. Karena budaya dan kota-kota di Jepang sangat indah, saya berpikir ingin pergi ke Jepang suatu hari nanti. Lalu, karena ingin berbicara langsung dengan orang Jepang dalam bahasa Jepang, saya memutuskan mengambil jurusan bahasa Jepang di universitas. Keluarga saya juga mendukung impian saya.',
      },
      {
        jp: '日本語の勉強の中で一番大変なのは、やはり漢字を覚えることです。読み方が二つ以上ある漢字が多いので、よく間違えます。でも、毎日寝る前に新しい漢字を十個ノートに書いて覚えるようにしています。分からないことがあるときは、授業のあとですぐ先生に質問します。先生はいつもやさしい日本語で丁寧に答えてくれます。',
        id: 'Hal yang paling berat dalam belajar bahasa Jepang tentu saja menghafal kanji. Karena banyak kanji yang memiliki lebih dari dua cara baca, saya sering salah. Namun, setiap hari sebelum tidur saya berusaha menulis dan menghafal sepuluh kanji baru di buku catatan. Saat ada hal yang tidak dipahami, saya langsung bertanya kepada guru setelah pelajaran. Guru selalu menjawab dengan ramah menggunakan bahasa Jepang yang mudah.',
      },
      {
        jp: '私のこれからの計画は、今年の十二月にJLPTのN5とN4の勉強をしっかり終わらせることです。来年、大学の留学プログラムに応募して、一年間東京の大学で勉強したいです。そのために、今は図書館で日本の本を借りたり、日本人の留学生と話したりしています。毎日少しずつ続けることが大切だと思います。夢に向かってこれからもがんばります。',
        id: 'Rencana saya ke depannya adalah menyelesaikan pelajaran JLPT N5 dan N4 dengan baik pada bulan Desember tahun ini. Tahun depan, saya ingin mendaftar program pertukaran pelajar universitas dan belajar selama satu tahun di universitas di Tokyo. Untuk itu, sekarang saya meminjam buku Jepang di perpustakaan dan mengobrol dengan mahasiswa asing asal Jepang. Saya rasa terus belajar sedikit demi sedikit setiap hari adalah hal yang penting. Saya akan terus berusaha menuju impian saya.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして日本語に興味を持ちましたか。',
        questionId: 'Mengapa penulis mulai tertarik pada bahasa Jepang?',
        options: [
          '日本人の友だちが高校にいたから',
          '大学の先生にすすめられたから',
          '高校のときに見た日本のアニメと旅行の本がきっかけだったから',
          '日本の会社でアルバイトをしていたから',
        ],
        optionsId: [
          'Karena ada teman orang Jepang di SMA',
          'Karena disarankan oleh dosen universitas',
          'Karena berawal dari anime Jepang dan buku perjalanan saat SMA',
          'Karena pernah kerja paruh waktu di perusahaan Jepang',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan "日本語に興味を持ったきっかけは、高校のときに見た日本のアニメと旅行の本でした".',
      },
      {
        questionJp: '漢字を覚えるために、毎日どんなことをしていますか。',
        questionId: 'Apa yang dilakukan setiap hari untuk menghafal kanji?',
        options: [
          '朝五時に起きて教科書を読む',
          '友だちと毎日テストをする',
          '日本のアニメを二時間見る',
          '寝る前に新しい漢字を十個ノートに書いて覚える',
        ],
        optionsId: [
          'Bangun jam 5 pagi dan membaca buku pelajaran',
          'Melakukan ujian setiap hari dengan teman',
          'Menonton anime Jepang selama dua jam',
          'Menulis dan menghafal 10 kanji baru di buku catatan sebelum tidur',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menjelaskan "毎日寝る前に新しい漢字を十個ノートに書いて覚えるようにしています".',
      },
      {
        questionJp: '来年、どんな計画がありますか。',
        questionId: 'Rencana apa yang dimiliki penulis untuk tahun depan?',
        options: [
          '留学プログラムに応募して東京の大学で一年間勉強したい',
          '大学をやめて日本の会社で働きたい',
          '高校の日本語の先生になりたい',
          '家族と一緒に日本へ旅行に行きたい',
        ],
        optionsId: [
          'Ingin mendaftar program pertukaran dan belajar setahun di universitas Tokyo',
          'Ingin berhenti kuliah dan bekerja di perusahaan Jepang',
          'Ingin menjadi guru bahasa Jepang di SMA',
          'Ingin berwisata ke Jepang bersama keluarga',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan "来年、大学の留学プログラムに応募して、一年間東京の大学で勉強したいです".',
      },
    ],
  },

  // 8. hard
  {
    title: 'Aturan Meminjam Alat Tulis dan Buku di Ruang Belajar',
    titleJp: '勉強室の本と文房具のルール',
    level: 'hard',
    paragraphs: [
      {
        jp: '学校の二階に、学生が自由に使える勉強室があります。授業のあとや昼休みに、宿題をしたり本を読んだりすることができます。勉強室の本棚には、日本語や英語の辞書と、テストの問題集がたくさん置いてあります。もし鉛筆や消しゴムを忘れたら、部屋の入り口の箱から借りることもできます。ただし、みんなが気持ちよく使うために大切なルールがあります。',
        id: 'Di lantai dua sekolah, ada ruang belajar yang dapat digunakan mahasiswa secara bebas. Setelah pelajaran atau saat jam istirahat siang, mahasiswa dapat mengerjakan PR atau membaca buku. Di rak buku ruang belajar, tersedia banyak kamus bahasa Jepang dan Inggris serta buku kumpulan soal ujian. Jika lupa membawa pensil atau penghapus, mahasiswa juga boleh meminjam dari kotak di pintu masuk ruangan. Namun, ada aturan penting agar semua orang bisa menggunakannya dengan nyaman.',
      },
      {
        jp: 'まず、本棚の辞書や問題集を借りるときは、机の上のノートに名前と時間を書いてください。問題集の中に鉛筆やボールペンで直接答えを書いてはいけません。必ず自分のノートに答えを書いてください。また、勉強室の辞書や文房具は、部屋の外へ持って行ってはいけません。使い終わったら、元の場所へきれいに戻してください。',
        id: 'Pertama, saat meminjam kamus atau buku soal di rak, tulislah nama dan waktu di buku catatan di atas meja. Tidak boleh menulis jawaban langsung di dalam buku soal dengan pensil atau pulpen. Pastikan selalu menulis jawaban di buku catatan sendiri. Selain itu, kamus dan alat tulis milik ruang belajar tidak boleh dibawa keluar ruangan. Setelah selesai dipakai, kembalikan dengan rapi ke tempat semula.',
      },
      {
        jp: '勉強室は夕方六時に閉まります。五時五十分になったら、机の上を片付けて、ごみをゴミ箱に捨ててください。最後に部屋を出る人は、電気とエアコンを消してからドアを閉めてください。もし壊れている鉛筆削りや破れている本を見つけたら、すぐ職員室の先生に教えてください。ルールを守って楽しく勉強しましょう。',
        id: 'Ruang belajar tutup pada pukul 6 sore. Saat sudah pukul 5.50, rapikan atas meja dan buang sampah ke tempat sampah. Orang yang keluar terakhir dari ruangan harap mematikan lampu dan AC sebelum menutup pintu. Jika menemukan rautan pensil yang rusak atau buku yang sobek, segera beri tahu guru di ruang guru. Mari belajar dengan menyenangkan sambil mematuhi aturan.',
      },
    ],
    questions: [
      {
        questionJp: '問題集を使うとき、何をしてはいけませんか。',
        questionId: 'Saat menggunakan buku kumpulan soal, apa yang tidak boleh dilakukan?',
        options: [
          '自分のノートに答えを書くこと',
          '問題集の中に直接答えを書くこと',
          '昼休みに勉強室で読むこと',
          '入り口の箱から鉛筆を借りること',
        ],
        optionsId: [
          'Menulis jawaban di buku catatan sendiri',
          'Menulis jawaban langsung di dalam buku soal',
          'Membacanya di ruang belajar saat istirahat siang',
          'Meminjam pensil dari kotak di pintu masuk',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua melarang: "問題集の中に鉛筆やボールペンで直接答えを書いてはいけません" (Tidak boleh menulis jawaban langsung di dalam buku soal).',
      },
      {
        questionJp: '勉強室の辞書は家へ持って帰ることができますか。',
        questionId: 'Apakah kamus ruang belajar boleh dibawa pulang ke rumah?',
        options: [
          'いいえ、部屋の外へ持って行ってはいけません',
          'はい、名前を書けば一週間借りられます',
          'はい、先生に聞けば持って帰れます',
          'はい、夕方六時までなら大丈夫です',
        ],
        optionsId: [
          'Tidak, tidak boleh dibawa keluar ruangan',
          'Ya, asal menulis nama bisa dipinjam satu minggu',
          'Ya, kalau bertanya pada guru boleh dibawa pulang',
          'Ya, asalkan sampai pukul 6 sore tidak masalah',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua tegas menyebutkan "勉強室の辞書や文房具は、部屋の外へ持って行ってはいけません".',
      },
      {
        questionJp: '最後に部屋を出る人は何をしなければなりませんか。',
        questionId: 'Apa yang harus dilakukan orang yang keluar terakhir dari ruangan?',
        options: [
          'すべての本を職員室へ運ぶ',
          'ドアを開けたまま帰る',
          '五時に部屋のかぎを先生にわたす',
          '電気とエアコンを消してからドアを閉める',
        ],
        optionsId: [
          'Membawa semua buku ke ruang guru',
          'Pulang dengan membiarkan pintu terbuka',
          'Menyerahkan kunci ruangan kepada guru pukul 5',
          'Mematikan lampu dan AC lalu menutup pintu',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyatakan "最後に部屋を出る人は、電気とエアコンを消してからドアを閉めてください".',
      },
    ],
  },

  // 9. hard
  {
    title: 'Akhir Pekan yang Sibuk dengan PR dan Kanji',
    titleJp: '宿題と漢字で忙しい週末',
    level: 'hard',
    paragraphs: [
      {
        jp: '今週の金曜日、日本語の先生と英語の先生からたくさん宿題が出ました。日本語の宿題は作文を一つ書くことと、漢字を二十個覚えることです。英語の宿題は教科書を五ページ読んで質問に答えることです。月曜日の朝までに全部終わらせなければならないので、土曜日の朝からすぐ勉強を始めました。机の上をきれいにしてから、まず日本語の作文を書きました。',
        id: 'Jumat minggu ini, guru bahasa Jepang dan guru bahasa Inggris memberi banyak PR. PR bahasa Jepang adalah menulis satu karangan dan menghafal dua puluh kanji. PR bahasa Inggris adalah membaca lima halaman buku pelajaran dan menjawab pertanyaan. Karena semuanya harus selesai sebelum Senin pagi, saya langsung mulai belajar sejak Sabtu pagi. Setelah merapikan meja, pertama-tama saya menulis karangan bahasa Jepang.',
      },
      {
        jp: '作文のテーマは「私の好きな季節」でした。辞書でいろいろな言葉を調べながら書いたので、二時間ぐらいかかりました。そのあと、新しい漢字を二十個、ノートに何回も書いて練習しました。午後三時ごろ目が疲れたので、近くの公園へ散歩に行きました。公園で冷たいジュースを飲んで三十分休んだら、また元気になりました。',
        id: 'Tema karangannya adalah "Musim Kesukaanku". Karena menulis sambil mencari berbagai kata di kamus, butuh waktu sekitar dua jam. Setelah itu, saya berlatih menulis dua puluh kanji baru berkali-kali di buku catatan. Sekitar pukul 3 sore mata saya lelah, jadi saya pergi berjalan-jalan ke taman terdekat. Setelah minum jus dingin dan beristirahat tiga puluh menit di taman, saya kembali bersemangat.',
      },
      {
        jp: '日曜日の午前中は、英語の宿題をしました。難しい単語がいくつかありましたが、昨日より早く終わりました。午後は友だちのサトウさんが家へ来て、一緒に宿題の答えを確かめました。サトウさんが私の日本語の作文を読んで、文法の間違いを二つ見つけてくれました。おかげで週末の間に全部の宿題がきれいに終わりました。',
        id: 'Pada Minggu pagi, saya mengerjakan PR bahasa Inggris. Ada beberapa kosakata sulit, tetapi selesai lebih cepat daripada kemarin. Siangnya, teman saya Sato datang ke rumah dan kami memeriksa jawaban PR bersama. Sato membaca karangan bahasa Jepang saya dan menemukan dua kesalahan tata bahasa. Berkat itu, selama akhir pekan semua PR selesai dengan rapi.',
      },
    ],
    questions: [
      {
        questionJp: '日本語の宿題は何でしたか。',
        questionId: 'Apa saja PR bahasa Jepangnya?',
        options: [
          '教科書を五ページ読むこと',
          'テストの答えを直すこと',
          '作文を一つ書くことと漢字を二十個覚えること',
          '英語の単語を二十個書くこと',
        ],
        optionsId: [
          'Membaca buku pelajaran lima halaman',
          'Memperbaiki jawaban ujian',
          'Menulis satu karangan dan menghafal dua puluh kanji',
          'Menulis dua puluh kosakata bahasa Inggris',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan "日本語の宿題は作文を一つ書くことと、漢字を二十個覚えることです".',
      },
      {
        questionJp: '土曜日の午後三時ごろ、どうして公園へ行きましたか。',
        questionId: 'Mengapa penulis pergi ke taman sekitar pukul 3 sore hari Sabtu?',
        options: [
          'サトウさんと公園で会う約束があったから',
          '目が疲れて少し休みたかったから',
          '公園で作文のテーマを考えたかったから',
          '家でジュースがなくなったから',
        ],
        optionsId: [
          'Karena ada janji bertemu Sato di taman',
          'Karena mata lelah dan ingin istirahat sebentar',
          'Karena ingin memikirkan tema karangan di taman',
          'Karena jus di rumah habis',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menjelaskan "午後三時ごろ目が疲れたので、近くの公園へ散歩に行きました。公園で冷たいジュースを飲んで三十分休んだら…".',
      },
      {
        questionJp: '日曜日の午後にサトウさんは何をしてくれましたか。',
        questionId: 'Apa yang dilakukan Sato pada Minggu siang?',
        options: [
          '日本語の作文を読んで文法の間違いを見つけてくれた',
          '英語の宿題を代わりに全部書いてくれた',
          '新しい漢字を二十個教えてくれた',
          '一緒に本屋へ辞書を買いに行ってくれた',
        ],
        optionsId: [
          'Membaca karangan bahasa Jepang dan menemukan kesalahan tata bahasa',
          'Menuliskan semua PR bahasa Inggris sebagai ganti',
          'Mengajarkan dua puluh kanji baru',
          'Pergi bersama ke toko buku untuk membeli kamus',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan "サトウさんが私の日本語の作文を読んで、文法の間違いを二つ見つけてくれました".',
      },
    ],
  },

  // 10. hard
  {
    title: 'Rencana Liburan Musim Panas: Kursus Bahasa di Sekolah',
    titleJp: '夏休みの計画：学校の日本語クラス',
    level: 'hard',
    paragraphs: [
      {
        jp: '来月から一か月間の夏休みが始まります。友だちの多くは海へ旅行に行ったり、国へ帰ったりする予定です。でも、私は今年の夏休みは旅行に行かないで、学校の特別な日本語クラスに入ることにしました。十二月のJLPTのN5の試験にぜひ合格したいからです。今のままだと、聞く問題と読む時間がまだ足りないと感じています。',
        id: 'Mulai bulan depan, liburan musim panas selama satu bulan akan dimulai. Banyak teman saya berencana pergi berwisata ke pantai atau pulang ke kampung halaman. Namun, liburan musim panas tahun ini saya memutuskan tidak bepergian, melainkan mengikuti kelas bahasa Jepang khusus di sekolah. Itu karena saya sangat ingin lulus ujian JLPT N5 bulan Desember. Dengan kemampuan sekarang, saya merasa bagian mendengarkan dan kecepatan membaca masih kurang.',
      },
      {
        jp: 'この特別クラスは、月曜日から木曜日まで毎日朝九時半から十二時まであります。クラスには十二人しかいないので、一人ずつたくさん話すことができます。授業では、先生に日本語で質問したり、友だちの意見に答えたりする練習をします。午後は学校に残って、図書館で一時間ぐらいその日の復習をする計画です。金曜日と週末は家でゆっくり休むつもりです。',
        id: 'Kelas khusus ini berlangsung dari hari Senin sampai Kamis setiap hari pukul 9.30 pagi hingga 12.00 siang. Karena di kelas hanya ada dua belas orang, masing-masing bisa banyak berbicara. Di dalam pelajaran, kami akan berlatih bertanya kepada guru dalam bahasa Jepang dan menjawab pendapat teman. Siangnya saya berencana tetap di sekolah untuk mengulang pelajaran hari itu sekitar satu jam di perpustakaan. Hari Jumat dan akhir pekan saya berniat beristirahat santai di rumah.',
      },
      {
        jp: 'クラスに入る前に、新しいノートと色鉛筆と単語カードを用意しました。先生によると、このクラスを最後まで受けた学生はみんな会話がとても上手になるそうです。一か月毎日学校へ通うのは少し大変ですが、いい経験になると思います。夏休みが終わるころには、日本語の短い本が辞書なしで読めるようになりたいです。今から新しいクラスが始まるのが楽しみです。',
        id: 'Sebelum masuk kelas, saya sudah menyiapkan buku catatan baru, pensil warna, dan kartu kosakata. Menurut guru, semua mahasiswa yang mengikuti kelas ini sampai selesai menjadi sangat mahir bercakap-cakap. Pergi ke sekolah setiap hari selama sebulan memang agak berat, tetapi saya rasa akan menjadi pengalaman yang bagus. Menjelang akhir liburan musim panas, saya ingin bisa membaca buku pendek bahasa Jepang tanpa kamus. Dari sekarang saya sudah menantikan kelas baru itu dimulai.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして今年の夏休みは旅行に行きませんか。',
        questionId: 'Mengapa penulis tidak pergi berwisata pada liburan musim panas tahun ini?',
        options: [
          'お金が足りないから',
          '夏休みはアルバイトが忙しいから',
          '暑い季節が嫌いだから',
          '十二月のN5の試験に合格するために学校の特別クラスに入るから',
        ],
        optionsId: [
          'Karena uang tidak cukup',
          'Karena sibuk kerja paruh waktu saat liburan musim panas',
          'Karena tidak suka musim panas',
          'Karena masuk kelas khusus sekolah agar lulus ujian N5 bulan Desember',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menjelaskan "学校の特別な日本語クラスに入ることにしました。十二月のJLPTのN5の試験にぜひ合格したいからです".',
      },
      {
        questionJp: '特別クラスのあと、月曜日から木曜日の午後は何をする計画ですか。',
        questionId: 'Setelah kelas khusus, apa rencana penulis pada siang hari Senin sampai Kamis?',
        options: [
          'すぐ家へ帰ってゆっくり休む',
          '友だちと海へ遊びに行く',
          '学校の図書館で一時間ぐらいその日の復習をする',
          '本屋で日本語の短い本を買う',
        ],
        optionsId: [
          'Langsung pulang ke rumah dan beristirahat santai',
          'Pergi bermain ke pantai bersama teman',
          'Mengulang pelajaran hari itu sekitar satu jam di perpustakaan sekolah',
          'Membeli buku pendek bahasa Jepang di toko buku',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan "午後は学校に残って、図書館で一時間ぐらいその日の復習をする計画です".',
      },
      {
        questionJp: '夏休みが終わるころ、どのようになりたいですか。',
        questionId: 'Menjelang akhir liburan musim panas, penulis ingin menjadi seperti apa?',
        options: [
          '英語の新聞が読めるようになりたい',
          '日本語の短い本が辞書なしで読めるようになりたい',
          '日本語の先生になりたい',
          '漢字を千個書けるようになりたい',
        ],
        optionsId: [
          'Ingin bisa membaca koran bahasa Inggris',
          'Ingin bisa membaca buku pendek bahasa Jepang tanpa kamus',
          'Ingin menjadi guru bahasa Jepang',
          'Ingin bisa menulis seribu kanji',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan "夏休みが終わるころには、日本語の短い本が辞書なしで読めるようになりたいです".',
      },
    ],
  },

  // 11. hard
  {
    title: 'Pengumuman Lomba Membaca dan Menulis Kanji',
    titleJp: '漢字大会と発表のお知らせ',
    level: 'hard',
    paragraphs: [
      {
        jp: '日本語クラブから楽しいイベントのお知らせです。来週の金曜日、午後四時から五時半まで、学校の講堂で「漢字と読む大会」を開きます。この大会は、一年生から四年生まで誰でも参加することができます。参加費は無料です。日本語を楽しく勉強したい人は、ぜひ申し込んでください。',
        id: 'Pengumuman acara seru dari Klub Bahasa Jepang. Hari Jumat minggu depan, pukul 4.00 sampai 5.30 sore, akan diadakan "Lomba Kanji dan Membaca" di aula sekolah. Lomba ini boleh diikuti oleh siapa saja mulai dari mahasiswa tingkat satu sampai tingkat empat. Biaya pendaftaran gratis. Bagi yang ingin belajar bahasa Jepang dengan menyenangkan, silakan mendaftar.',
      },
      {
        jp: '大会では二つのゲームをします。一つ目は、スクリーンに出る五十個の漢字を紙に書くゲームです。二つ目は、短い日本語の話をみんなの前で分かりやすく読むゲームです。当日は、黒いボールペンと小さいノートを持って来てください。辞書やスマートフォンを見ながら答えてはいけません。',
        id: 'Di dalam lomba akan ada dua permainan. Pertama, permainan menulis di kertas lima puluh kanji yang muncul di layar. Kedua, permainan membaca cerita pendek bahasa Jepang dengan jelas di depan semua orang. Pada hari H, harap membawa pulpen hitam dan buku catatan kecil. Tidak boleh menjawab sambil melihat kamus atau ponsel.',
      },
      {
        jp: '一番から三番までに入った人には、きれいな日本の文房具セットをプレゼントします。参加したい人は、今週の水曜日の夕方五時までに、二階のクラブの部屋で名前を書いてください。分からないことがあれば、クラブのリーダーの山本さんに聞いてください。みなさんの参加を待っています。',
        id: 'Bagi yang meraih peringkat pertama sampai ketiga, akan diberikan hadiah set alat tulis Jepang yang bagus. Bagi yang ingin ikut, tuliskan nama Anda di ruang klub lantai dua paling lambat Rabu minggu ini pukul 5 sore. Jika ada yang belum jelas, silakan bertanya kepada ketua klub, Yamamoto. Kami menunggu partisipasi Anda semua.',
      },
    ],
    questions: [
      {
        questionJp: '「漢字と読む大会」に参加できるのは誰ですか。',
        questionId: 'Siapa yang boleh mengikuti "Lomba Kanji dan Membaca"?',
        options: [
          '一年生から四年生まで誰でも',
          '日本語クラブのメンバーだけ',
          '一年生と二年生だけ',
          '日本語がとても上手な四年生だけ',
        ],
        optionsId: [
          'Siapa saja dari tingkat satu sampai tingkat empat',
          'Hanya anggota Klub Bahasa Jepang',
          'Hanya mahasiswa tingkat satu dan dua',
          'Hanya mahasiswa tingkat empat yang sangat mahir bahasa Jepang',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyatakan "一年生から四年生まで誰でも参加することができます" (Siapa saja dari tingkat 1 sampai tingkat 4 boleh ikut).',
      },
      {
        questionJp: '大会の日に持って来るものは何ですか。',
        questionId: 'Apa yang harus dibawa pada hari lomba?',
        options: [
          '紙の辞書と教科書',
          '鉛筆と大きい消しゴム',
          '参加費と学生証',
          '黒いボールペンと小さいノート',
        ],
        optionsId: [
          'Kamus cetak dan buku pelajaran',
          'Pensil dan penghapus besar',
          'Biaya pendaftaran dan kartu mahasiswa',
          'Pulpen hitam dan buku catatan kecil',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyebutkan "当日は、黒いボールペンと小さいノートを持って来てください".',
      },
      {
        questionJp: '参加したい人はいつまでに申し込みますか。',
        questionId: 'Paling lambat kapan orang yang ingin ikut harus mendaftar?',
        options: [
          '来週の金曜日の午後四時まで',
          '今週の金曜日の昼まで',
          '今週の水曜日の夕方五時まで',
          '大会が終わるまでいつでも',
        ],
        optionsId: [
          'Sampai Jumat depan pukul 4 sore',
          'Sampai Jumat ini siang',
          'Sampai Rabu minggu ini pukul 5 sore',
          'Kapan saja sampai lomba selesai',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menjelaskan "今週の水曜日の夕方五時までに、二階のクラブの部屋で名前を書いてください".',
      },
    ],
  },

  // 12. hard
  {
    title: 'Cara Saya Menghafal Kanji yang Sulit',
    titleJp: '難しい漢字の覚え方',
    level: 'hard',
    paragraphs: [
      {
        jp: '日本語を勉強し始めたころ、私は漢字がとても苦手でした。授業で習ったときは覚えていますが、三日たつとすぐに忘れてしまいました。何度も同じ漢字をノートに書きましたが、ただ書くだけではあまり頭に入りませんでした。テストで悪い点を取ってしまって、少し悲しくなりました。それで、先生にいい勉強の仕方を相談しました。',
        id: 'Ketika baru mulai belajar bahasa Jepang, saya sangat lemah dalam hal kanji. Saat dipelajari di kelas saya ingat, tetapi setelah tiga hari langsung lupa. Saya sudah menulis kanji yang sama berkali-kali di buku catatan, tetapi hanya menulis saja tidak terlalu masuk ke kepala. Saya sempat mendapat nilai jelek di ujian dan merasa agak sedih. Karena itu, saya berkonsultasi dengan guru tentang cara belajar yang baik.',
      },
      {
        jp: '先生は「漢字を言葉や文の中で覚えるといいですよ」と教えてくれました。それから、私は勉強のやり方を変えました。まず、漢字専用のノートを一冊作って、新しい漢字を十回ずつ丁寧に書きます。次に、その漢字を使った短い文を二つ自分で作って、声に出して読みます。例えば、「図書館で本を借ります」のように身近な文を書くと忘れにくいです。',
        id: 'Guru memberi tahu saya, "Sebaiknya hafalkan kanji di dalam kosakata atau kalimat." Sejak saat itu, saya mengubah cara belajar saya. Pertama, saya membuat satu buku catatan khusus kanji dan menulis setiap kanji baru sepuluh kali dengan rapi. Berikutnya, saya membuat sendiri dua kalimat pendek yang menggunakan kanji tersebut lalu membacanya dengan suara keras. Misalnya, menulis kalimat yang dekat dengan keseharian seperti "Saya meminjam buku di perpustakaan" membuatnya tidak mudah lupa.',
      },
      {
        jp: 'もう一つ効果があったのは、授業のあとに友だちとクイズをすることです。私がノートに漢字を書いて、友だちに読み方を答えてもらいます。そのあと、友だちが出す問題に私が答えます。この方法を二か月続けたら、先週の漢字テストで九十五点を取ることができました。今では漢字の勉強が前よりずっと楽しくなりました。',
        id: 'Satu hal lagi yang efektif adalah bermain kuis dengan teman setelah pelajaran. Saya menulis kanji di buku catatan, lalu meminta teman menjawab cara bacanya. Setelah itu, saya menjawab soal yang diberikan teman. Setelah meneruskan cara ini selama dua bulan, pada ujian kanji minggu lalu saya berhasil mendapat nilai 95. Sekarang belajar kanji menjadi jauh lebih menyenangkan daripada sebelumnya.',
      },
    ],
    questions: [
      {
        questionJp: '前は漢字の勉強でどんな問題がありましたか。',
        questionId: 'Masalah apa yang sebelumnya dialami penulis dalam belajar kanji?',
        options: [
          '漢字専用のノートを買うお金がなかった',
          '三日たつとすぐに忘れてしまい、テストで悪い点を取った',
          '先生が漢字の書き方を教えてくれなかった',
          '辞書を引く時間がなかった',
        ],
        optionsId: [
          'Tidak punya uang untuk membeli buku catatan khusus kanji',
          'Setelah tiga hari langsung lupa dan mendapat nilai jelek di ujian',
          'Guru tidak mengajarkan cara menulis kanji',
          'Tidak punya waktu untuk membuka kamus',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menceritakan "三日たつとすぐに忘れてしまいました…テストで悪い点を取ってしまって".',
      },
      {
        questionJp: '先生に相談したあと、新しい漢字をどう覚えていますか。',
        questionId: 'Setelah berkonsultasi dengan guru, bagaimana cara penulis menghafal kanji baru?',
        options: [
          '十回書いて、短い文を二つ作って声に出して読む',
          '百回ノートに書くだけにする',
          '書かないで見て覚えるだけにする',
          '辞書を毎日一ページずつ写す',
        ],
        optionsId: [
          'Menulis sepuluh kali, membuat dua kalimat pendek, lalu membacanya bersuara',
          'Hanya menulis seratus kali di buku catatan',
          'Hanya menghafal dengan melihat tanpa menulis',
          'Menyalin kamus satu halaman setiap hari',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menjelaskan "新しい漢字を十回ずつ丁寧に書きます。次に、その漢字を使った短い文を二つ自分で作って、声に出して読みます".',
      },
      {
        questionJp: '新しい方法を二か月続けて、どうなりましたか。',
        questionId: 'Setelah meneruskan cara baru selama dua bulan, apa hasilnya?',
        options: [
          'まだテストでいい点が取れない',
          '友だちとけんかをしてしまった',
          '先週の漢字テストで九十五点を取れて、勉強が楽しくなった',
          '漢字の勉強をやめて英語だけ勉強することにした',
        ],
        optionsId: [
          'Masih belum bisa mendapat nilai bagus di ujian',
          'Malah bertengkar dengan teman',
          'Mendapat nilai 95 pada ujian kanji minggu lalu dan belajar jadi menyenangkan',
          'Berhenti belajar kanji dan hanya belajar bahasa Inggris',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyatakan "この方法を二か月続けたら、先週の漢字テストで九十五点を取ることができました。今では漢字の勉強が前よりずっと楽しくなりました".',
      },
    ],
  },

  // 13. hard
  {
    title: 'Hari Sabtu di Ruang Kelas untuk Latihan Presentasi',
    titleJp: '土曜日の教室での発表の練習',
    level: 'hard',
    paragraphs: [
      {
        jp: '来週の水曜日に、日本語のクラスでグループ発表があります。私たちのグループのテーマは「インドネシアの学校生活」です。平日はみんなほかの授業やアルバイトで忙しいので、先週の土曜日の朝、学校へ来て練習することにしました。朝十時に二階の教室で、ディナさんとブディさんと待ち合わせました。土曜日の学校はとても静かでした。',
        id: 'Hari Rabu minggu depan ada presentasi kelompok di kelas bahasa Jepang. Tema kelompok kami adalah "Kehidupan Sekolah di Indonesia". Karena pada hari kerja semuanya sibuk dengan kuliah lain dan kerja paruh waktu, Sabtu pagi lalu kami memutuskan datang ke sekolah untuk berlatih. Pukul 10 pagi kami janjian di ruang kelas lantai dua bersama Dina dan Budi. Sekolah pada hari Sabtu sangat tenang.',
      },
      {
        jp: 'まず、黒板に発表の流れをチョークで書きました。ブディさんが学校の制服について話して、ディナさんが部活動について話して、私が昼ご飯について話すことになりました。一人三分ぐらい話す予定ですが、最初は緊張して言葉が詰まってしまいました。お互いに時計で時間を計りながら、三回も最初から最後まで練習しました。メモを見ないで話せるようにがんばりました。',
        id: 'Pertama, kami menulis alur presentasi di papan tulis dengan kapur. Disepakati bahwa Budi berbicara tentang seragam sekolah, Dina berbicara tentang kegiatan ekstrakurikuler, dan saya berbicara tentang makan siang. Rencananya masing-masing berbicara sekitar tiga menit, tetapi awalnya saya gugup sampai kata-kata tersendat. Sambil saling menghitung waktu dengan jam, kami berlatih dari awal sampai akhir sebanyak tiga kali. Kami berusaha agar bisa berbicara tanpa melihat catatan.',
      },
      {
        jp: '昼ごろ、ちょうど学校に来ていた山田先生が教室をのぞいてくれました。先生の前でもう一度発表をしたら、「声の大きさもスピードもちょうどいいですよ」とほめてくれました。ただ、最後の質問に答える練習もしたほうがいいとアドバイスをくれました。それで、午後はみんなで予想される質問を考えて答える練習をしました。水曜日の発表がもう怖くありません。',
        id: 'Sekitar tengah hari, Pak Yamada yang kebetulan sedang datang ke sekolah menengok ke ruang kelas. Ketika kami presentasi sekali lagi di depan guru, beliau memuji, "Volume suara dan kecepatannya sudah pas." Hanya saja, beliau memberi saran agar kami juga berlatih menjawab pertanyaan di akhir. Karena itu, siangnya kami memikirkan pertanyaan yang mungkin muncul dan berlatih menjawabnya. Presentasi hari Rabu tidak lagi menakutkan.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして土曜日の朝に学校で練習しましたか。',
        questionId: 'Mengapa mereka berlatih di sekolah pada Sabtu pagi?',
        options: [
          '水曜日の授業が休みになったから',
          '山田先生に土曜日来るように言われたから',
          '土曜日しか教室が使えないから',
          '平日はみんなほかの授業やアルバイトで忙しいから',
        ],
        optionsId: [
          'Karena pelajaran hari Rabu libur',
          'Karena disuruh Pak Yamada datang hari Sabtu',
          'Karena ruang kelas hanya bisa dipakai hari Sabtu',
          'Karena hari kerja semuanya sibuk kuliah lain dan kerja paruh waktu',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebutkan "平日はみんなほかの授業やアルバイトで忙しいので、先週の土曜日の朝、学校へ来て練習することにしました".',
      },
      {
        questionJp: '発表で「私」は何について話しますか。',
        questionId: 'Dalam presentasi, "saya" berbicara tentang apa?',
        options: [
          '学校の制服について',
          '学校の昼ご飯について',
          '学校の部活動について',
          '日本の学校生活について',
        ],
        optionsId: [
          'Tentang seragam sekolah',
          'Tentang makan siang di sekolah',
          'Tentang kegiatan ekstrakurikuler',
          'Tentang kehidupan sekolah di Jepang',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menjelaskan "ブディさんが学校の制服について話して、ディナさんが部活動について話して、私が昼ご飯について話すことになりました".',
      },
      {
        questionJp: '山田先生はどんなアドバイスをくれましたか。',
        questionId: 'Saran apa yang diberikan oleh Pak Yamada?',
        options: [
          '最後の質問に答える練習もしたほうがいい',
          'もっと大きい声で速く話したほうがいい',
          '発表のテーマを変えたほうがいい',
          '黒板に絵をもっと描いたほうがいい',
        ],
        optionsId: [
          'Sebaiknya berlatih menjawab pertanyaan di akhir juga',
          'Sebaiknya berbicara dengan suara lebih keras dan cepat',
          'Sebaiknya mengganti tema presentasi',
          'Sebaiknya menggambar lebih banyak di papan tulis',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan "ただ、最後の質問に答える練習もしたほうがいいとアドバイスをくれました".',
      },
    ],
  },

  // 14. hard
  {
    title: 'Aturan Penggunaan Ruang Komputer dan Perpustakaan Kecil',
    titleJp: '学校のパソコン室と図書室のルール',
    level: 'hard',
    paragraphs: [
      {
        jp: '学校の三階には、外国語を勉強するためのパソコン室と小さい図書室があります。パソコン室には二十台のパソコンがあって、日本語や英語の聞く練習ができます。一回に使うことができる時間は一時間までです。待っている学生がいないときは、もう三十分続けて使ってもいいです。使う前に、入り口の紙に学生番号と名前を書いてください。',
        id: 'Di lantai tiga sekolah terdapat ruang komputer dan perpustakaan kecil untuk belajar bahasa asing. Di ruang komputer ada dua puluh komputer yang bisa digunakan untuk latihan mendengarkan bahasa Jepang dan Inggris. Waktu penggunaan sekali pakai maksimal satu jam. Jika tidak ada mahasiswa yang menunggu, boleh melanjutkan pemakaian selama tiga puluh menit lagi. Sebelum menggunakan, tulislah nomor mahasiswa dan nama pada kertas di pintu masuk.',
      },
      {
        jp: 'パソコンで音を聞くときは、必ずヘッドホンを使ってください。ヘッドホンは自分のものを持って来てもいいですし、受付で借りることもできます。パソコン室では、飲み物も食べ物も禁止です。水がパソコンにかかると壊れてしまうからです。使い終わったら、自分のファイルを消して、パソコンの電源を切ってください。',
        id: 'Saat mendengarkan suara di komputer, pastikan selalu menggunakan headphone. Anda boleh membawa headphone sendiri atau meminjam di meja resepsionis. Di ruang komputer, baik minuman maupun makanan dilarang. Itu karena jika air tumpah mengenai komputer, komputer akan rusak. Setelah selesai menggunakan, hapus berkas pribadi Anda dan matikan daya komputer.',
      },
      {
        jp: '隣の小さい図書室には、マンガや新聞や簡単な小説がたくさんあります。図書室の本は一人三冊まで、一週間借りることができます。ただし、新聞は図書室の中だけで読んでください。借りた本を返したいときは、受付の箱に入れておけば大丈夫です。ぜひ上手に利用して、語学の力を伸ばしてください。',
        id: 'Di perpustakaan kecil di sebelahnya, terdapat banyak komik, koran, dan novel sederhana. Buku di perpustakaan kecil boleh dipinjam maksimal tiga buku per orang selama satu minggu. Namun, koran harap dibaca di dalam perpustakaan saja. Saat ingin mengembalikan buku yang dipinjam, cukup memasukkannya ke dalam kotak di meja resepsionis. Silakan manfaatkan dengan baik untuk meningkatkan kemampuan bahasa Anda.',
      },
    ],
    questions: [
      {
        questionJp: '待っている人がいないとき、パソコンは全部で何時間使えますか。',
        questionId: 'Saat tidak ada orang yang menunggu, total berapa lama komputer boleh digunakan?',
        options: [
          '三十分だけ',
          '一時間だけ',
          '一時間半',
          '二時間',
        ],
        optionsId: [
          'Hanya 30 menit',
          'Hanya 1 jam',
          '1 jam 30 menit',
          '2 jam',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebut batas awal "一時間まで" (1 jam) dan jika tidak ada yang menunggu "もう三十分続けて使ってもいいです" (boleh tambah 30 menit), jadi total 1 jam 30 menit.',
      },
      {
        questionJp: 'パソコン室で飲み物を飲んではいけない理由は何ですか。',
        questionId: 'Apa alasan tidak boleh minum di ruang komputer?',
        options: [
          'ごみがたくさん出るから',
          '部屋がせまいから',
          'ほかの学生がうるさいから',
          '水がパソコンにかかると壊れてしまうから',
        ],
        optionsId: [
          'Karena menghasilkan banyak sampah',
          'Karena ruangannya sempit',
          'Karena mengganggu mahasiswa lain',
          'Karena jika air mengenai komputer, komputer akan rusak',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menjelaskan "水がパソコンにかかると壊れてしまうからです".',
      },
      {
        questionJp: '小さい図書室について正しいものはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang perpustakaan kecil?',
        options: [
          '新聞も一週間家へ借りることができる',
          '本は一人三冊まで一週間借りられる',
          '本を返すときは先生に直接わたす',
          'マンガは図書室に置いていない',
        ],
        optionsId: [
          'Koran juga boleh dipinjam pulang selama satu minggu',
          'Buku boleh dipinjam maksimal tiga buku per orang selama satu minggu',
          'Saat mengembalikan buku harus diserahkan langsung kepada guru',
          'Komik tidak tersedia di perpustakaan kecil',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan "図書室の本は一人三冊まで、一週間借りることができます" (koran hanya dibaca di tempat, dan pengembalian ditaruh di kotak resepsionis).',
      },
    ],
  },

  // 15. hard
  {
    title: 'Rencana Belajar Bahasa Inggris dan Jepang Tahun Depan',
    titleJp: '来年の英語と日本語の勉強計画',
    level: 'hard',
    paragraphs: [
      {
        jp: 'もうすぐ今年が終わるので、来年の勉強の計画を立てました。私は大学で日本語を勉強していますが、英語も上手になりたいと思っています。将来、外国からの旅行者を案内する仕事がしたいからです。日本語と英語の両方が話せたら、もっとたくさんの人の役に立つことができます。でも、二つの言葉を同時に勉強するのは大変なので、毎日の時間をきちんと分けることにしました。',
        id: 'Karena tahun ini sebentar lagi berakhir, saya menyusun rencana belajar untuk tahun depan. Saya belajar bahasa Jepang di universitas, tetapi saya juga ingin menjadi mahir berbahasa Inggris. Itu karena di masa depan saya ingin bekerja memandu wisatawan dari luar negeri. Jika bisa berbicara bahasa Jepang dan bahasa Inggris sekaligus, saya bisa membantu lebih banyak orang. Namun, karena belajar dua bahasa bersamaan itu berat, saya memutuskan membagi waktu setiap hari dengan teratur.',
      },
      {
        jp: '来年は、朝六時半に起きて、大学へ行く前に三十分だけ英語を勉強します。朝は頭がすっきりしているので、英語の短いニュースを読んだり新しい単語を覚えたりするのにちょうどいいです。そして、夜ご飯のあとに一時間、日本語の文法と漢字を復習します。分からないところがあったら、次の日の授業のときに必ず先生に質問しようと思います。',
        id: 'Tahun depan, saya akan bangun pukul 6.30 pagi dan belajar bahasa Inggris selama tiga puluh menit saja sebelum berangkat ke universitas. Karena di pagi hari pikiran masih segar, waktu itu pas untuk membaca berita pendek bahasa Inggris dan menghafal kosakata baru. Lalu, setelah makan malam, selama satu jam saya mengulang tata bahasa dan kanji bahasa Jepang. Jika ada bagian yang tidak dipahami, saya berniat selalu bertanya kepada guru saat pelajaran keesokan harinya.',
      },
      {
        jp: 'それから、毎週土曜日に大学の図書館でやさしい日本語の本を一冊借りるつもりです。一か月で四冊読めば、一年で五十冊近く読むことができます。読む力がつけば、試験のときもあわてずに答えられると思います。無理な計画にすると続かないので、毎日少しずつ楽しく勉強するつもりです。来年の今ごろ、自分の成長を見るのが楽しみです。',
        id: 'Selain itu, setiap hari Sabtu saya berencana meminjam satu buku bahasa Jepang yang mudah di perpustakaan universitas. Jika dalam sebulan membaca empat buku, dalam setahun saya bisa membaca hampir lima puluh buku. Jika kemampuan membaca meningkat, saya rasa saat ujian pun saya bisa menjawab tanpa panik. Karena rencana yang terlalu memaksakan tidak akan bertahan lama, saya berniat belajar sedikit demi sedikit dengan senang setiap hari. Saya menantikan melihat perkembangan diri saya sekitar waktu ini tahun depan.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして日本語と英語の両方を勉強したいですか。',
        questionId: 'Mengapa penulis ingin belajar bahasa Jepang dan bahasa Inggris sekaligus?',
        options: [
          '将来、外国からの旅行者を案内する仕事がしたいから',
          '大学の試験で両方受けなければならないから',
          '英語の先生になりたいから',
          '友だちと外国へ旅行に行きたいから',
        ],
        optionsId: [
          'Karena di masa depan ingin bekerja memandu wisatawan dari luar negeri',
          'Karena harus mengikuti ujian keduanya di universitas',
          'Karena ingin menjadi guru bahasa Inggris',
          'Karena ingin pergi berwisata ke luar negeri bersama teman',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menjelaskan "将来、外国からの旅行者を案内する仕事がしたいからです。日本語と英語の両方が話せたら、もっとたくさんの人の役に立つことができます".',
      },
      {
        questionJp: '来年、英語はいつ勉強する計画ですか。',
        questionId: 'Tahun depan, kapan penulis berencana belajar bahasa Inggris?',
        options: [
          '夜ご飯のあとに一時間',
          '学校の昼休みに三十分',
          '大学へ行く前の朝に三十分',
          '毎週土曜日の午後に二時間',
        ],
        optionsId: [
          'Satu jam setelah makan malam',
          'Tiga puluh menit saat jam istirahat siang',
          'Tiga puluh menit di pagi hari sebelum berangkat ke universitas',
          'Dua jam setiap Sabtu siang',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan "朝六時半に起きて、大学へ行く前に三十分だけ英語を勉強します".',
      },
      {
        questionJp: '毎週土曜日に図書館でする予定は何ですか。',
        questionId: 'Apa rencana yang akan dilakukan di perpustakaan setiap hari Sabtu?',
        options: [
          '英語のニュースを三十分聞く',
          '先生に日本語の文法を質問する',
          '漢字を五十個ノートに書く',
          'やさしい日本語の本を一冊借りる',
        ],
        optionsId: [
          'Mendengarkan berita bahasa Inggris selama tiga puluh menit',
          'Bertanya tata bahasa Jepang kepada guru',
          'Menulis lima puluh kanji di buku catatan',
          'Meminjam satu buku bahasa Jepang yang mudah',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyatakan "毎週土曜日に大学の図書館でやさしい日本語の本を一冊借りるつもりです".',
      },
    ],
  },
];
