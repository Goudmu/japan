import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_GENERAL: QuizReadingRaw[] = [
  {
    title: 'Belajar Bahasa Jepang dan Kamus Baru',
    titleJp: '日本語の勉強と新しい辞書',
    paragraphs: [
      {
        jp: 'わたしは今年の四月から東京の日本語学校で勉強しています。クラスにはいろいろな国の学生が十五人います。授業は月曜日から金曜日まで、毎日午前九時に始まります。先生はとても親切で、いつもゆっくり分かりやすく話してくれます。クラスの友達もやさしいですから、毎日学校へ行くのが楽しいです。',
        id: 'Saya belajar di sekolah bahasa Jepang di Tokyo sejak bulan April tahun ini. Di kelas ada lima belas orang siswa dari berbagai negara. Pelajaran dimulai setiap hari pukul sembilan pagi dari hari Senin sampai Jumat. Guru sangat ramah dan selalu berbicara dengan pelan serta mudah dipahami. Teman-teman kelas juga baik hati, sehingga pergi ke sekolah setiap hari terasa menyenangkan.',
      },
      {
        jp: '最近、授業で新しい漢字や言葉をたくさん勉強します。最初は漢字がとても難しかったです。だから、先週の土曜日に駅の近くの本屋で新しい辞書を買いました。その辞書は少し高かったですが、小さいですから、毎日かばんに入れて持っていきます。分からない言葉があるとき、すぐ辞書で調べますから、とても便利です。',
        id: 'Akhir-akhir ini, saya belajar banyak kanji dan kosakata baru di kelas. Pada awalnya, kanji terasa sangat sulit. Oleh karena itu, pada hari Sabtu minggu lalu saya membeli kamus baru di toko buku dekat stasiun. Kamus itu sedikit mahal, tetapi karena ukurannya kecil, saya memasukkannya ke dalam tas dan membawanya setiap hari. Ketika ada kata yang tidak saya mengerti, saya langsung mencarinya di kamus, jadi sangat praktis.',
      },
      {
        jp: '毎日晩ご飯を食べる前に、一時間くらい日本語を復習します。新しい言葉をノートに書いて、大きい声で読みます。それから、日本の短い記事も少し読みます。まだ全部は分かりませんが、前よりずっと分かるようになりました。来年の夏までに、日本の小説を辞書なしで読みたいです。',
        id: 'Setiap hari sebelum makan malam, saya mengulang pelajaran bahasa Jepang selama sekitar satu jam. Saya menulis kosakata baru di buku catatan lalu membacanya dengan suara keras. Setelah itu, saya juga membaca sedikit artikel pendek Jepang. Meskipun belum mengerti semuanya, sekarang saya sudah jauh lebih paham daripada sebelumnya. Sebelum musim panas tahun depan, saya ingin bisa membaca novel Jepang tanpa kamus.',
      },
    ],
    questions: [
      {
        questionJp: 'この人の学校で、授業は何時に始まりますか。',
        questionId: 'Di sekolah orang ini, pelajaran dimulai pukul berapa?',
        options: [
          '午前九時に始まります。',
          '午前八時に始まります。',
          '午後一時に始まります。',
          '午前十時に始まります。',
        ],
        optionsId: [
          'Dimulai pukul 9 pagi.',
          'Dimulai pukul 8 pagi.',
          'Dimulai pukul 1 siang.',
          'Dimulai pukul 10 pagi.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama disebutkan 「授業は月曜日から金曜日まで、毎日午前九時に始まります。」 (Pelajaran dimulai setiap hari pukul 9 pagi dari Senin sampai Jumat).',
      },
      {
        questionJp: '新しい辞書について、正しいのはどれですか。',
        questionId: 'Manakah pernyataan yang benar tentang kamus baru tersebut?',
        options: [
          'とても安くて大きいです。',
          '学校の先生からもらいました。',
          '少し高かったですが、小さくて便利です。',
          '重いですから、家で使います。',
        ],
        optionsId: [
          'Sangat murah dan besar.',
          'Didapat dari guru sekolah.',
          'Sedikit mahal, tetapi kecil dan praktis.',
          'Karena berat, hanya dipakai di rumah.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menjelaskan bahwa kamus itu sedikit mahal, kecil sehingga mudah dibawa di tas setiap hari, dan sangat praktis (少し高かったですが、小さいですから…とても便利です).',
      },
      {
        questionJp: 'この人は毎日晩ご飯の前に何をしますか。',
        questionId: 'Apa yang dilakukan orang ini setiap hari sebelum makan malam?',
        options: [
          '友達と電話で日本語を話します。',
          '一時間くらい日本語を復習します。',
          '本屋へ行って辞書を見ます。',
          '日本の長い小説を全部読みます。',
        ],
        optionsId: [
          'Berbicara bahasa Jepang di telepon dengan teman.',
          'Mengulang pelajaran bahasa Jepang sekitar satu jam.',
          'Pergi ke toko buku untuk melihat kamus.',
          'Membaca seluruh novel panjang Jepang.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan 「毎日晩ご飯を食べる前に、一時間くらい日本語を復習します。」 (Setiap hari sebelum makan malam, mengulang bahasa Jepang sekitar satu jam).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Ujian Bahasa Inggris dan Tugas Sekolah',
    titleJp: '英語のテストと宿題',
    paragraphs: [
      {
        jp: 'わたしは大学生です。今週は毎日とても忙しいです。来週の火曜日に大事な英語のテストがあります。昨日の授業で、先生はテストの範囲を説明しました。それから、プリントの宿題を三ページ出しました。',
        id: 'Saya adalah seorang mahasiswa. Minggu ini setiap hari sangat sibuk. Pada hari Selasa minggu depan ada ujian bahasa Inggris yang penting. Pada pelajaran kemarin, guru menjelaskan cakupan materi ujian. Selain itu, guru memberikan tugas lembar kerja sebanyak tiga halaman.',
      },
      {
        jp: '昨日の夜、わたしは自分の部屋で宿題を始めました。でも、難しい言葉がたくさんありましたから、一ページしか終わりませんでした。一人で勉強すると、少し眠くなります。ですから、今日は授業の後で友達の健二さんと一緒に勉強することにしました。健二さんは英語がとても上手です。',
        id: 'Tadi malam, saya mulai mengerjakan tugas di kamar saya sendiri. Namun, karena ada banyak kata yang sulit, saya hanya menyelesaikan satu halaman. Kalau belajar sendirian, saya jadi sedikit mengantuk. Oleh karena itu, hari ini setelah kelas saya memutuskan untuk belajar bersama teman saya, Kenji. Kenji sangat pandai berbahasa Inggris.',
      },
      {
        jp: '午後は大学の静かな図書館で勉強しました。健二さんが分からない文法をていねいに教えてくれました。おかげで、残りの二ページの宿題が全部終わりました。そのあと、図書館の前のベンチで英語の会話を三十分練習しました。来週のテストでいい点を取りたいと思います。',
        id: 'Pada siang hari kami belajar di perpustakaan universitas yang tenang. Kenji mengajarkan tata bahasa yang tidak saya mengerti dengan teliti. Berkat itu, sisa tugas dua halaman selesai seluruhnya. Setelah itu, kami berlatih percakapan bahasa Inggris selama tiga puluh menit di bangku depan perpustakaan. Saya ingin mendapatkan nilai bagus pada ujian minggu depan.',
      },
    ],
    questions: [
      {
        questionJp: '英語のテストはいつですか。',
        questionId: 'Kapan ujian bahasa Inggris diadakan?',
        options: [
          '今週の火曜日です。',
          '明日の午後です。',
          '来週の月曜日です。',
          '来週の火曜日です。',
        ],
        optionsId: [
          'Hari Selasa minggu ini.',
          'Besok siang.',
          'Hari Senin minggu depan.',
          'Hari Selasa minggu depan.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf pertama tertulis 「来週の火曜日に大事な英語のテストがあります。」 (Pada hari Selasa minggu depan ada ujian bahasa Inggris yang penting).',
      },
      {
        questionJp: '昨日の夜、宿題は何ページ終わりましたか。',
        questionId: 'Tadi malam, berapa halaman tugas yang selesai?',
        options: [
          '三ページ全部終わりました。',
          '一ページだけ終わりました。',
          '二ページ終わりました。',
          '一ページも終わりませんでした。',
        ],
        optionsId: [
          'Selesai seluruhnya tiga halaman.',
          'Hanya selesai satu halaman.',
          'Selesai dua halaman.',
          'Tidak selesai satu halaman pun.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua dikatakan 「一ページしか終わりませんでした。」 yang berarti hanya selesai satu halaman saja.',
      },
      {
        questionJp: '図書館で勉強した後で、二人は何をしましたか。',
        questionId: 'Setelah belajar di perpustakaan, apa yang dilakukan mereka berdua?',
        options: [
          '図書館の前のベンチで英語の会話を練習しました。',
          '教室へ戻って先生に質問しました。',
          '健二さんの家で晩ご飯を食べました。',
          '本屋へ行って英語の辞書を買いました。',
        ],
        optionsId: [
          'Berlatih percakapan bahasa Inggris di bangku depan perpustakaan.',
          'Kembali ke kelas dan bertanya kepada guru.',
          'Makan malam di rumah Kenji.',
          'Pergi ke toko buku untuk membeli kamus bahasa Inggris.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyebutkan 「そのあと、図書館の前のベンチで英語の会話を三十分練習しました。」 (Setelah itu, berlatih percakapan bahasa Inggris selama 30 menit di bangku depan perpustakaan).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Membaca Buku, Majalah, dan Koran di Perpustakaan',
    titleJp: '図書館で読む本と新聞',
    paragraphs: [
      {
        jp: 'わたしの趣味は本を読むことです。家の近くに大きくてきれいな図書館があります。歩いて十分くらいですから、毎週土曜日の朝にそこへ行きます。図書館の中はとても静かで、明るい窓の近くに長い机があります。いつもその窓の席に座って読みます。',
        id: 'Hobi saya adalah membaca buku. Di dekat rumah ada perpustakaan yang besar dan bersih. Karena hanya sekitar sepuluh menit berjalan kaki, saya pergi ke sana setiap Sabtu pagi. Di dalam perpustakaan sangat tenang, dan dekat jendela yang terang terdapat meja panjang. Saya selalu duduk di kursi dekat jendela itu untuk membaca.',
      },
      {
        jp: '図書館に着いたら、まず日本の新聞を読みます。新聞には難しい漢字が多いですが、写真を見ながら読むとだいたい分かります。とくに天気やスポーツの記事が好きです。新聞を三十分くらい読んだ後で、旅行や料理の雑誌を見ます。きれいな写真がたくさんありますから、見ているだけで楽しいです。',
        id: 'Setibanya di perpustakaan, pertama-tama saya membaca koran Jepang. Di koran ada banyak kanji yang sulit, tetapi jika dibaca sambil melihat foto, saya bisa memahaminya secara garis besar. Terutama saya suka artikel cuaca dan olahraga. Setelah membaca koran sekitar tiga puluh menit, saya melihat majalah wisata dan masakan. Karena ada banyak foto yang indah, melihatnya saja sudah menyenangkan.',
      },
      {
        jp: '昼前に家へ帰るとき、いつも本を二冊借ります。先週は日本の歴史の本と簡単な小説を借りました。その二冊はとても面白かったですから、三日で全部読みました。図書館のカードがあると、二週間本を借りることができます。次の土曜日もまた新しい本を借りに行きます。',
        id: 'Saat pulang ke rumah sebelum siang, saya selalu meminjam dua buku. Minggu lalu saya meminjam buku sejarah Jepang dan novel sederhana. Kedua buku itu sangat menarik, jadi saya membaca semuanya dalam tiga hari. Jika memiliki kartu perpustakaan, kita dapat meminjam buku selama dua minggu. Sabtu depan saya akan pergi lagi untuk meminjam buku baru.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はいつ図書館へ行きますか。',
        questionId: 'Kapan orang ini pergi ke perpustakaan?',
        options: [
          '毎日学校の後で行きます。',
          '毎週日曜日の午後に行きます。',
          '毎週土曜日の朝に行きます。',
          '毎月一回だけ行きます。',
        ],
        optionsId: [
          'Setiap hari setelah sekolah.',
          'Setiap Minggu siang.',
          'Setiap Sabtu pagi.',
          'Hanya sebulan sekali.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「毎週土曜日の朝にそこへ行きます。」 (Saya pergi ke sana setiap Sabtu pagi).',
      },
      {
        questionJp: '図書館で最初に何を読んでから、雑誌を見ますか。',
        questionId: 'Di perpustakaan, setelah membaca apa terlebih dahulu barulah ia melihat majalah?',
        options: [
          '日本の新聞を読みます。',
          '日本の歴史の本を読みます。',
          '英語の簡単な小説を読みます。',
          '大学の教科書を読みます。',
        ],
        optionsId: [
          'Membaca koran Jepang.',
          'Membaca buku sejarah Jepang.',
          'Membaca novel sederhana bahasa Inggris.',
          'Membaca buku pelajaran universitas.',
        ],
        answerIdx: 0,
        exp: 'Di paragraf kedua disebutkan 「まず日本の新聞を読みます…新聞を三十分くらい読んだ後で、旅行や料理の雑誌を見ます。」 (Pertama membaca koran Jepang, lalu setelah sekitar 30 menit melihat majalah).',
      },
      {
        questionJp: 'この図書館では、どのくらい本を借りることができますか。',
        questionId: 'Di perpustakaan ini, berapa lama buku bisa dipinjam?',
        options: [
          '三日間借りることができます。',
          '一週間借りることができます。',
          '一か月借りることができます。',
          '二週間借りることができます。',
        ],
        optionsId: [
          'Bisa dipinjam selama tiga hari.',
          'Bisa dipinjam selama satu minggu.',
          'Bisa dipinjam selama satu bulan.',
          'Bisa dipinjam selama dua minggu.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyatakan 「図書館のカードがあると、二週間本を借りることができます。」 (Dengan kartu perpustakaan, bisa meminjam buku selama dua minggu). Tiga hari adalah waktu yang ia habiskan untuk menamatkan dua buku minggu lalu.',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Hobi Musik dan Lagu Jepang',
    titleJp: '音楽と日本の歌',
    paragraphs: [
      {
        jp: 'わたしは音楽を聴くことが大好きです。朝起きてからすぐ部屋で好きな音楽をかけます。学校へ行く電車の中でも、いつもイヤホンで日本の歌を聴いています。とくに明るくて元気な歌をよく聴きます。いい音楽を聴くと、朝からとてもいい気持ちになります。',
        id: 'Saya sangat suka mendengarkan musik. Segera setelah bangun pagi, saya memutar musik kesukaan di kamar. Di dalam kereta menuju sekolah pun, saya selalu mendengarkan lagu Jepang dengan earphone. Terutama saya sering mendengarkan lagu yang ceria dan bersemangat. Kalau mendengarkan musik yang bagus, perasaan menjadi sangat baik sejak pagi.',
      },
      {
        jp: '日本の歌は日本語の勉強にもとても役に立ちます。好きな歌の歌詞を紙に書いて、分からない言葉を調べます。同じ歌を何回も聴きますから、新しい言葉を自然に覚えることができます。先週は古い有名な日本の歌を一つ覚えました。きれいな言葉がたくさんあって、とても気に入りました。',
        id: 'Lagu Jepang juga sangat bermanfaat untuk belajar bahasa Jepang. Saya menulis lirik lagu kesukaan di kertas lalu mencari kata-kata yang tidak saya pahami. Karena mendengarkan lagu yang sama berkali-kali, saya bisa menghafal kata-kata baru secara alami. Minggu lalu saya menghafal satu lagu Jepang lama yang terkenal. Ada banyak kata yang indah sehingga saya sangat menyukainya.',
      },
      {
        jp: 'わたしは聴くだけではなく、ギターを弾くことも好きです。去年の誕生日に兄から古いギターをもらいました。毎週日曜日の午後、友達の家で一緒にギターを弾いて歌います。今度の学校のパーティーで、みんなで日本の歌を二曲歌う予定です。上手に歌えるように、毎日少し練習しています。',
        id: 'Saya tidak hanya suka mendengarkan, tetapi juga suka bermain gitar. Pada ulang tahun tahun lalu, saya mendapat gitar lama dari kakak laki-laki saya. Setiap Minggu siang, saya bermain gitar dan bernyanyi bersama di rumah teman. Pada pesta sekolah yang akan datang, kami berencana menyanyikan dua lagu Jepang bersama-sama. Supaya bisa bernyanyi dengan baik, saya berlatih sedikit setiap hari.',
      },
    ],
    questions: [
      {
        questionJp: 'この人は電車の中でいつも何をしていますか。',
        questionId: 'Apa yang selalu dilakukan orang ini di dalam kereta?',
        options: [
          '日本の新聞を読んでいます。',
          'イヤホンで日本の歌を聴いています。',
          '友達と歌の練習をしています。',
          'ギターの本を見ています。',
        ],
        optionsId: [
          'Membaca koran Jepang.',
          'Mendengarkan lagu Jepang dengan earphone.',
          'Berlatih menyanyi bersama teman.',
          'Melihat buku gitar.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menjelaskan 「学校へ行く電車の中でも、いつもイヤホンで日本の歌を聴いています。」 (Di dalam kereta menuju sekolah pun selalu mendengarkan lagu Jepang dengan earphone).',
      },
      {
        questionJp: 'この人はどうやってギターを手に入れましたか。',
        questionId: 'Bagaimana orang ini mendapatkan gitarnya?',
        options: [
          '駅の近くの店で買いました。',
          '友達から借りました。',
          '学校の先生からもらいました。',
          '去年の誕生日に兄からもらいました。',
        ],
        optionsId: [
          'Membelinya di toko dekat stasiun.',
          'Meminjamnya dari teman.',
          'Mendapatnya dari guru sekolah.',
          'Mendapatnya dari kakak laki-laki pada ulang tahun tahun lalu.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyatakan 「去年の誕生日に兄から古いギターをもらいました。」 (Pada ulang tahun tahun lalu, mendapat gitar lama dari kakak laki-laki).',
      },
      {
        questionJp: '今度の学校のパーティーで、何をする予定ですか。',
        questionId: 'Apa rencana mereka pada pesta sekolah yang akan datang?',
        options: [
          '一人で有名な古い歌を一曲歌います。',
          '英語の歌を三曲歌います。',
          'みんなで日本の歌を二曲歌います。',
          '音楽を聴きながらお菓子を食べます。',
        ],
        optionsId: [
          'Menyanyikan satu lagu lama terkenal sendirian.',
          'Menyanyikan tiga lagu bahasa Inggris.',
          'Menyanyikan dua lagu Jepang bersama-sama.',
          'Makan camilan sambil mendengarkan musik.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga tertulis 「今度の学校のパーティーで、みんなで日本の歌を二曲歌う予定です。」 (Pada pesta sekolah yang akan datang, berencana menyanyikan dua lagu Jepang bersama-sama).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Menonton Film Bersama Teman di Akhir Pekan',
    titleJp: '週末の映画',
    paragraphs: [
      {
        jp: '先週の日曜日、友達の由紀さんと映画を見に行きました。駅の前にある大きい映画館へ午後一時ごろ行きました。日曜日でしたから、映画館のロビーには人がたくさんいました。わたしたちはチケットを買ってから、飲み物とポップコーンも買いました。席は真ん中の後ろのほうで、とても見やすかったです。',
        id: 'Hari Minggu minggu lalu, saya pergi menonton film bersama teman saya, Yuki. Kami pergi ke bioskop besar di depan stasiun sekitar pukul satu siang. Karena hari Minggu, di lobi bioskop ada banyak orang. Setelah membeli tiket, kami juga membeli minuman dan popcorn. Kursi kami berada di bagian tengah agak belakang, sehingga sangat nyaman untuk menonton.',
      },
      {
        jp: '見たのは日本の有名なアニメの映画です。高校生の友達と音楽の話でした。絵がとてもきれいで、音楽もすばらしかったです。途中に少し悲しい場面がありましたから、由紀さんは泣きました。日本語のせりふは少し速かったですが、だいたい話が分かって面白かったです。',
        id: 'Yang kami tonton adalah film anime Jepang yang terkenal. Ceritanya tentang persahabatan siswa SMA dan musik. Gambarnya sangat indah, dan musiknya juga luar biasa. Karena di tengah cerita ada adegan yang sedikit sedih, Yuki menangis. Dialog bahasa Jepangnya sedikit cepat, tetapi saya mengerti garis besar ceritanya dan merasa sangat menarik.',
      },
      {
        jp: '映画は二時間くらいで終わりました。映画館を出てから、近くの小さいカフェに入りました。温かいコーヒーを飲みながら、一時間くらい映画の感想を話しました。由紀さんは「次は英語の映画も見たいね」と言いました。来月の休みにまた二人で映画館へ行く約束をしました。',
        id: 'Film berakhir dalam waktu sekitar dua jam. Setelah keluar dari bioskop, kami masuk ke kafe kecil di dekat situ. Sambil minum kopi hangat, kami membicarakan kesan tentang film itu selama sekitar satu jam. Yuki berkata, "Lain kali aku ingin menonton film bahasa Inggris juga, ya." Kami berjanji akan pergi ke bioskop berdua lagi pada hari libur bulan depan.',
      },
    ],
    questions: [
      {
        questionJp: '二人はいつ、どこで映画を見ましたか。',
        questionId: 'Kapan dan di mana mereka berdua menonton film?',
        options: [
          '先週の日曜日に駅の前の映画館で見ました。',
          '先週の土曜日に学校の近くで見ました。',
          '昨日の午後に由紀さんの家で見ました。',
          '先週の日曜日にカフェの隣の映画館で見ました。',
        ],
        optionsId: [
          'Hari Minggu minggu lalu di bioskop depan stasiun.',
          'Hari Sabtu minggu lalu di dekat sekolah.',
          'Kemarin siang di rumah Yuki.',
          'Hari Minggu minggu lalu di bioskop sebelah kafe.',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan 「先週の日曜日、友達の由紀さんと映画を見に行きました。駅の前にある大きい映画館へ午後一時ごろ行きました。」 (Minggu lalu menonton film bersama Yuki di bioskop besar di depan stasiun).',
      },
      {
        questionJp: '見た映画について、合っているのはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai mengenai film yang ditonton?',
        options: [
          '全部英語の長い映画でした。',
          '日本の有名なアニメで、少し悲しい場面がありました。',
          '日本語が難しくて、話がぜんぜん分かりませんでした。',
          '三時間以上あって、とても長かったです。',
        ],
        optionsId: [
          'Film panjang yang seluruhnya berbahasa Inggris.',
          'Anime terkenal Jepang, dan ada adegan yang sedikit sedih.',
          'Bahasa Jepangnya sulit sehingga ceritanya sama sekali tidak dimengerti.',
          'Durasinya lebih dari tiga jam dan sangat panjang.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyatakan film itu adalah anime Jepang terkenal (日本の有名なアニメの映画), ada adegan sedikit sedih sampai Yuki menangis, dan durasinya sekitar 2 jam (paragraf 3).',
      },
      {
        questionJp: '映画を見た後で、二人は何を約束しましたか。',
        questionId: 'Setelah menonton film, apa yang mereka berdua janjikan?',
        options: [
          '来週もう一度同じ映画を見ることです。',
          '由紀さんの家でアニメの音楽を聴くことです。',
          '毎日カフェで日本語を勉強することです。',
          '来月の休みにまた二人で映画館へ行くことです。',
        ],
        optionsId: [
          'Menonton film yang sama sekali lagi minggu depan.',
          'Mendengarkan musik anime di rumah Yuki.',
          'Belajar bahasa Jepang di kafe setiap hari.',
          'Pergi ke bioskop berdua lagi pada hari libur bulan depan.',
        ],
        answerIdx: 3,
        exp: 'Kalimat terakhir paragraf ketiga menyebutkan 「来月の休みにまた二人で映画館へ行く約束をしました。」 (Mereka berjanji akan pergi ke bioskop berdua lagi pada hari libur bulan depan).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Memotret Pemandangan dan Mengirim Surat ke Keluarga',
    titleJp: '写真と家族への手紙',
    paragraphs: [
      {
        jp: 'わたしの趣味は写真を撮ることです。去年の秋、アルバイトのお金で白い小さいカメラを買いました。軽いですから、休みの日はいつもカメラを持って出かけます。公園の花や古い建物、きれいな空をよく撮ります。いい写真が撮れると、とてもうれしいです。',
        id: 'Hobi saya adalah mengambil foto. Musim gugur tahun lalu, saya membeli kamera kecil berwarna putih dengan uang hasil kerja paruh waktu. Karena ringan, pada hari libur saya selalu keluar membawa kamera. Saya sering memotret bunga di taman, bangunan tua, dan langit yang indah. Jika berhasil mengambil foto yang bagus, saya merasa sangat senang.',
      },
      {
        jp: '先週の水曜日は天気がとてもよかったです。学校の授業が早く終わりましたから、一人で大きい公園へ行きました。赤い花と白い花がたくさん咲いていて、とてもきれいでした。池の近くに小さい鳥もいましたから、静かに近づいて写真を撮りました。その日、全部で四十枚くらい写真を撮りました。',
        id: 'Hari Rabu minggu lalu cuacanya sangat cerah. Karena pelajaran sekolah selesai lebih cepat, saya pergi sendirian ke taman besar. Banyak bunga merah dan putih yang mekar, sangat indah. Di dekat kolam juga ada burung kecil, jadi saya mendekat dengan pelan dan mengambil fotonya. Pada hari itu, total saya mengambil sekitar empat puluh foto.',
      },
      {
        jp: '昨日、その中からとくにきれいな写真を五枚選びました。それから、店の機械で写真を印刷しました。夜に国の両親へ長い手紙を書きました。学校での楽しい毎日や友達のことをたくさん書きました。今朝、郵便局へ行って、五枚の写真と一緒に手紙を送りました。',
        id: 'Kemarin, saya memilih lima foto yang paling bagus di antaranya. Lalu, saya mencetak foto-foto tersebut dengan mesin di toko. Pada malam hari, saya menulis surat yang panjang kepada orang tua di negara asal. Saya menulis banyak tentang keseharian yang menyenangkan di sekolah dan tentang teman-teman. Tadi pagi, saya pergi ke kantor pos dan mengirimkan surat itu bersama lima lembar foto.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はどうやってカメラを買いましたか。',
        questionId: 'Bagaimana orang ini membeli kameranya?',
        options: [
          '国の両親からお金をもらって買いました。',
          '友達から安いカメラを買いました。',
          'アルバイトのお金で去年の秋に買いました。',
          '先週の水曜日に公園の近くで買いました。',
        ],
        optionsId: [
          'Membelinya dengan uang pemberian orang tua di kampung halaman.',
          'Membeli kamera murah dari teman.',
          'Membelinya dengan uang kerja paruh waktu pada musim gugur tahun lalu.',
          'Membelinya di dekat taman hari Rabu minggu lalu.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「去年の秋、アルバイトのお金で白い小さいカメラを買いました。」 (Musim gugur tahun lalu, membeli kamera putih kecil dengan uang kerja paruh waktu).',
      },
      {
        questionJp: 'この人は何枚の写真を両親に送りましたか。',
        questionId: 'Berapa lembar foto yang dikirimkan orang ini kepada orang tuanya?',
        options: [
          '四十枚全部送りました。',
          '十枚送りました。',
          '三枚送りました。',
          '五枚送りました。',
        ],
        optionsId: [
          'Mengirim seluruh empat puluh lembar.',
          'Mengirim sepuluh lembar.',
          'Mengirim tiga lembar.',
          'Mengirim lima lembar.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyatakan 「とくにきれいな写真を五枚選びました…今朝、郵便局へ行って、五枚の写真と一緒に手紙を送りました。」 (Memilih 5 foto yang paling indah dan mengirimkannya bersama surat).',
      },
      {
        questionJp: '手紙はいつ書きましたか。',
        questionId: 'Kapan surat itu ditulis?',
        options: [
          '先週の水曜日に書きました。',
          '昨日の夜に書きました。',
          '今朝、郵便局で書きました。',
          '去年の秋に書きました。',
        ],
        optionsId: [
          'Ditulis pada hari Rabu minggu lalu.',
          'Ditulis pada malam kemarin.',
          'Ditulis tadi pagi di kantor pos.',
          'Ditulis pada musim gugur tahun lalu.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga tertulis 「昨日…夜に国の両親へ長い手紙を書きました。」 (Kemarin malam menulis surat panjang untuk orang tua), lalu mengirimkannya tadi pagi (今朝).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Perjalanan Wisata ke Kyoto saat Libur Sekolah',
    titleJp: '休みの京都旅行',
    paragraphs: [
      {
        jp: '先月の休みに、クラスの友達二人と一緒に京都へ旅行に行きました。旅行の前に、みんなで旅行の本と地図を見ながら計画を立てました。東京駅から朝早い新幹線に乗りました。電車の中で駅弁を食べながら、窓の外の富士山を見ました。二時間半くらいで京都に着きました。',
        id: 'Pada hari libur bulan lalu, saya pergi berwisata ke Kyoto bersama dua teman sekelas. Sebelum perjalanan, kami semua membuat rencana sambil melihat buku wisata dan peta. Kami naik Shinkansen pagi-pagi sekali dari Stasiun Tokyo. Di dalam kereta, sambil makan bekal stasiun (ekiben), kami melihat Gunung Fuji di luar jendela. Kami tiba di Kyoto dalam waktu sekitar dua setengah jam.',
      },
      {
        jp: '京都には三日間泊まりました。一日目は有名なお寺と大きい神社へ行きました。古い建物と静かな庭がとてもすばらしかったです。二日目は着物を借りて、古い町を歩きました。いろいろな場所でおいしい日本料理や抹茶のお菓子を食べて、写真をたくさん撮りました。',
        id: 'Kami menginap di Kyoto selama tiga hari. Pada hari pertama, kami pergi ke kuil Buddha yang terkenal dan kuil Shinto yang besar. Bangunan tua dan tamannya yang tenang sangat luar biasa. Pada hari kedua, kami menyewa kimono dan berjalan-jalan di kota tua. Di berbagai tempat kami makan masakan Jepang yang lezat serta kue matcha, lalu mengambil banyak foto.',
      },
      {
        jp: '三日目の午後に、駅の近くでお土産を買いました。家族にはきれいなはがきと日本のお茶を買いました。日本語学校の先生には、京都の有名なお菓子を買いました。少し疲れましたが、とても楽しい三日間でした。次は冬に雪の京都へも行ってみたいです。',
        id: 'Pada siang hari ketiga, kami membeli oleh-oleh di dekat stasiun. Untuk keluarga, saya membeli kartu pos yang indah dan teh Jepang. Untuk guru sekolah bahasa Jepang, saya membeli kue terkenal dari Kyoto. Meskipun sedikit lelah, itu adalah tiga hari yang sangat menyenangkan. Lain kali saya juga ingin mencoba pergi ke Kyoto bersalju di musim dingin.',
      },
    ],
    questions: [
      {
        questionJp: 'この人はだれと京都へ行きましたか。',
        questionId: 'Dengan siapa orang ini pergi ke Kyoto?',
        options: [
          '家族と一緒に三人で行きました。',
          'クラスの友達二人と行きました。',
          '学校の先生と一緒に行きました。',
          '一人で新幹線に乗って行きました。',
        ],
        optionsId: [
          'Pergi bertiga bersama keluarga.',
          'Pergi bersama dua teman sekelas.',
          'Pergi bersama guru sekolah.',
          'Pergi sendirian naik Shinkansen.',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan 「クラスの友達二人と一緒に京都へ旅行に行きました。」 (Pergi berwisata ke Kyoto bersama dua teman sekelas).',
      },
      {
        questionJp: '二日目に何をしましたか。',
        questionId: 'Apa yang mereka lakukan pada hari kedua?',
        options: [
          '着物を借りて古い町を歩きました。',
          '有名なお寺と大きい神社へ行きました。',
          '駅の近くでお土産を買いました。',
          '新幹線の中で富士山を見ました。',
        ],
        optionsId: [
          'Menyewa kimono dan berjalan-jalan di kota tua.',
          'Pergi ke kuil Buddha terkenal dan kuil Shinto besar.',
          'Membeli oleh-oleh di dekat stasiun.',
          'Melihat Gunung Fuji di dalam Shinkansen.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyatakan 「二日目は着物を借りて、古い町を歩きました。」 (Pada hari kedua, menyewa kimono dan berjalan di kota tua).',
      },
      {
        questionJp: '日本語学校の先生にどんなお土産を買いましたか。',
        questionId: 'Oleh-oleh seperti apa yang dibeli untuk guru sekolah bahasa Jepang?',
        options: [
          'きれいなはがきを買いました。',
          '日本のお茶を買いました。',
          '京都の有名なお菓子を買いました。',
          '京都の旅行の本を買いました。',
        ],
        optionsId: [
          'Membeli kartu pos yang indah.',
          'Membeli teh Jepang.',
          'Membeli kue terkenal dari Kyoto.',
          'Membeli buku wisata Kyoto.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menjelaskan 「日本語学校の先生には、京都の有名なお菓子を買いました。」 (Untuk guru sekolah bahasa Jepang, membeli kue terkenal dari Kyoto). Kartu pos dan teh adalah untuk keluarga.',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Kerja Paruh Waktu di Toko Buku',
    titleJp: '本屋でのアルバイト',
    paragraphs: [
      {
        jp: 'わたしは今年の四月から大学の近くの本屋でアルバイトをしています。週に三回、月曜日と水曜日と金曜日の夕方五時から八時まで働きます。授業が終わってから歩いて五分で店に着きますから、とても便利です。本が好きですから、このアルバイトを選びました。店の中には新しい本や雑誌がたくさん並んでいます。',
        id: 'Sejak bulan April tahun ini, saya bekerja paruh waktu di toko buku dekat universitas. Saya bekerja tiga kali seminggu, yaitu hari Senin, Rabu, dan Jumat dari pukul lima sore sampai pukul delapan malam. Karena toko bisa dicapai dengan berjalan kaki lima menit setelah kelas selesai, lokasinya sangat praktis. Karena saya suka buku, saya memilih kerja paruh waktu ini. Di dalam toko berjajar banyak buku dan majalah baru.',
      },
      {
        jp: 'わたしの仕事は本や雑誌を棚にきれいに並べることです。また、お客さんが探している本を案内することもあります。最初のころは、日本の本の場所が分からなくて少し大変でした。ていねいな日本語で話すのも緊張しました。でも、店長やほかのアルバイトの人がやさしく教えてくれましたから、すぐ慣れました。',
        id: 'Pekerjaan saya adalah menata buku dan majalah dengan rapi di rak. Selain itu, terkadang saya juga menunjukkan buku yang dicari oleh pelanggan. Pada awalnya, agak sulit karena saya belum tahu letak buku-buku Jepang. Berbicara dengan bahasa Jepang yang sopan juga membuat saya gugup. Namun, karena manajer toko dan pekerja paruh waktu lainnya mengajari dengan ramah, saya segera terbiasa.',
      },
      {
        jp: 'このアルバイトを始めてから、いろいろな漢字や言葉が読めるようになりました。お客さんに「ありがとう」と言われると、とてもうれしいです。アルバイトのお金は毎月半分くらい貯金しています。残りの半分で、学校の教科書や好きな本を買ったり、友達と食事をしたりします。これからも大学を卒業するまで続けたいです。',
        id: 'Sejak memulai kerja paruh waktu ini, saya menjadi bisa membaca berbagai kanji dan kosakata. Ketika pelanggan mengucapkan "terima kasih", saya merasa sangat senang. Setiap bulan saya menabung sekitar setengah dari uang kerja paruh waktu. Dengan setengah sisanya, saya membeli buku pelajaran sekolah dan buku kesukaan, atau makan bersama teman. Ke depannya saya ingin terus melanjutkannya sampai lulus universitas.',
      },
    ],
    questions: [
      {
        questionJp: 'この人は一週間に何日アルバイトをしますか。',
        questionId: 'Berapa hari dalam seminggu orang ini bekerja paruh waktu?',
        options: [
          '毎日働きます。',
          '一週間に五日働きます。',
          '一週間に二日働きます。',
          '一週間に三日働きます。',
        ],
        optionsId: [
          'Bekerja setiap hari.',
          'Bekerja lima hari seminggu.',
          'Bekerja dua hari seminggu.',
          'Bekerja tiga hari seminggu.',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyatakan 「週に三回、月曜日と水曜日と金曜日の夕方五時から八時まで働きます。」 (Bekerja tiga kali seminggu pada hari Senin, Rabu, dan Jumat).',
      },
      {
        questionJp: 'アルバイトを始めたころ、何が大変でしたか。',
        questionId: 'Ketika baru memulai kerja paruh waktu, apa yang terasa berat?',
        options: [
          '大学から店まで遠くて大変でした。',
          '店長がとても厳しくて大変でした。',
          '本の場所が分からなくて、ていねいな日本語も緊張しました。',
          '夜遅くまで働きますから、授業に遅れました。',
        ],
        optionsId: [
          'Tokonya jauh dari universitas sehingga melelahkan.',
          'Manajer tokonya sangat galak sehingga berat.',
          'Belum tahu letak buku dan gugup saat berbicara bahasa Jepang sopan.',
          'Karena bekerja sampai larut malam, jadi terlambat masuk kelas.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menjelaskan 「最初のころは、日本の本の場所が分からなくて少し大変でした。ていねいな日本語で話すのも緊張しました。」 (Pada awalnya belum tahu letak buku dan gugup berbicara bahasa Jepang sopan).',
      },
      {
        questionJp: 'アルバイトのお金をどうしていますか。',
        questionId: 'Bagaimana ia menggunakan uang hasil kerja paruh waktunya?',
        options: [
          '半分くらい貯金して、残りで本を買ったり食事をしたりします。',
          '全部貯金して、ぜんぜん使いません。',
          '全部国の家族に送ります。',
          '旅行のためだけに全部使います。',
        ],
        optionsId: [
          'Menabung sekitar setengahnya, dan sisanya untuk membeli buku atau makan.',
          'Menabung semuanya dan sama sekali tidak memakainya.',
          'Mengirim semuanya ke keluarga di negara asal.',
          'Memakai semuanya hanya untuk berwisata.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyebutkan 「アルバイトのお金は毎月半分くらい貯金しています。残りの半分で、学校の教科書や好きな本を買ったり、友達と食事をしたりします。」 (Menabung sekitar setengahnya tiap bulan, sisanya dipakai membeli buku dan makan bersama teman).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Bersih-Bersih Kamar dan Ruang Kelas',
    titleJp: '部屋と教室の掃除',
    paragraphs: [
      {
        jp: 'わたしの日本語学校では、毎週金曜日の授業の後で教室を掃除します。日本の学校では、学生が自分たちで掃除をする習慣があります。わたしたちは黒板をきれいにしたり、机を並べたり、床を掃いたりします。みんなで協力してやりますから、十五分くらいで終わります。最初は少し驚きましたが、今はとてもいい習慣だと思います。',
        id: 'Di sekolah bahasa Jepang saya, setiap hari Jumat setelah pelajaran kami membersihkan ruang kelas. Di sekolah-sekolah Jepang, ada kebiasaan siswa membersihkan sendiri. Kami membersihkan papan tulis, merapikan meja, dan menyapu lantai. Karena dikerjakan bersama-sama dengan saling membantu, selesai dalam sekitar lima belas menit. Awalnya saya sedikit terkejut, tetapi sekarang saya pikir itu kebiasaan yang sangat baik.',
      },
      {
        jp: 'わたしは自分の部屋も毎週日曜日の朝に掃除します。平日は授業やアルバイトで忙しいですから、机の上が少し散らかります。まず、窓を大きく開けて、新しい空気を入れます。次に、古い新聞や雑誌をまとめてごみの袋に入れます。それから、本やノートを本棚にきれいに並べて、机の上をふきます。',
        id: 'Saya juga membersihkan kamar saya sendiri setiap hari Minggu pagi. Karena pada hari kerja saya sibuk dengan kelas dan kerja paruh waktu, bagian atas meja menjadi agak berantakan. Pertama, saya membuka jendela lebar-lebar agar udara segar masuk. Berikutnya, saya mengumpulkan koran dan majalah lama lalu memasukkannya ke kantong sampah. Setelah itu, saya menyusun buku dan buku catatan dengan rapi di rak buku, lalu mengelap permukaan meja.',
      },
      {
        jp: '部屋の掃除が終わってから、一週間分の服を洗濯します。天気のいい日はベランダに干すと、午後にはすぐ乾きます。部屋がきれいになると、気持ちもすっきりします。机の上が広くなりますから、日本語の宿題も楽しくできます。きれいな部屋で好きな音楽を聴きながらお茶を飲む時間が大好きです。',
        id: 'Setelah selesai membersihkan kamar, saya mencuci pakaian untuk satu minggu. Pada hari yang cerah, jika dijemur di balkon, sore hari sudah langsung kering. Saat kamar menjadi bersih, perasaan pun terasa segar. Karena permukaan meja menjadi luas, mengerjakan PR bahasa Jepang juga terasa menyenangkan. Saya sangat suka waktu minum teh sambil mendengarkan musik kesukaan di kamar yang bersih.',
      },
    ],
    questions: [
      {
        questionJp: '学校の教室はいつ、だれが掃除しますか。',
        questionId: 'Kapan dan siapa yang membersihkan ruang kelas di sekolah?',
        options: [
          '毎週金曜日の授業の後で、学生みんなで掃除します。',
          '毎日朝早く、先生だけで掃除します。',
          '毎週日曜日の朝に、学生一人で掃除します。',
          '毎月一回だけ、学校の外の人が掃除します。',
        ],
        optionsId: [
          'Setiap Jumat setelah kelas, dibersihkan bersama oleh semua siswa.',
          'Setiap pagi sekali, dibersihkan oleh guru saja.',
          'Setiap Minggu pagi, dibersihkan oleh satu siswa.',
          'Hanya sebulan sekali, dibersihkan oleh orang luar sekolah.',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan 「毎週金曜日の授業の後で教室を掃除します…みんなで協力してやります」 (Setiap Jumat setelah pelajaran, para siswa bekerja sama membersihkan kelas).',
      },
      {
        questionJp: '日曜日の朝、自分の部屋を掃除するとき、最初に何をしますか。',
        questionId: 'Pada Minggu pagi saat membersihkan kamar sendiri, apa yang ia lakukan pertama kali?',
        options: [
          '一週間分の服を洗濯します。',
          '本やノートを本棚に並べます。',
          '古い新聞をごみの袋に入れます。',
          '窓を大きく開けて空気を入れます。',
        ],
        optionsId: [
          'Mencuci pakaian untuk satu minggu.',
          'Menyusun buku dan catatan di rak buku.',
          'Memasukkan koran lama ke kantong sampah.',
          'Membuka jendela lebar-lebar agar udara masuk.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyatakan 「まず、窓を大きく開けて、新しい空気を入れます。」 (Pertama, membuka jendela lebar-lebar dan memasukkan udara segar).',
      },
      {
        questionJp: '部屋がきれいになると、どうなりますか。',
        questionId: 'Ketika kamar menjadi bersih, bagaimana keadaannya?',
        options: [
          'とても疲れてすぐ寝てしまいます。',
          '気持ちがすっきりして、宿題も楽しくできます。',
          '本が見つからなくなります。',
          'アルバイトへ行く時間がなくなります。',
        ],
        optionsId: [
          'Sangat lelah lalu langsung tertidur.',
          'Perasaan menjadi segar, dan PR pun bisa dikerjakan dengan menyenangkan.',
          'Buku menjadi tidak bisa ditemukan.',
          'Tidak punya waktu untuk pergi kerja paruh waktu.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyebutkan 「部屋がきれいになると、気持ちもすっきりします。机の上が広くなりますから、日本語の宿題も楽しくできます。」 (Perasaan menjadi segar dan mengerjakan PR bahasa Jepang terasa menyenangkan).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Kelas Kanji yang Menyenangkan dan Hobi Baru',
    titleJp: '楽しい漢字の授業と新しい趣味',
    paragraphs: [
      {
        jp: '毎週木曜日の午後に、佐藤先生の漢字の授業があります。わたしの国では漢字を使いませんから、最初は漢字がとても苦手でした。形が似ていて、すぐ忘れてしまいました。でも、佐藤先生は漢字の古い絵や意味を黒板に描いて教えてくれます。その説明がとても面白いですから、少しずつ漢字が好きになりました。',
        id: 'Setiap Kamis siang, ada pelajaran kanji dari Pak Sato. Karena di negara saya tidak menggunakan kanji, awalnya saya sangat lemah dalam kanji. Bentuknya mirip-mirip sehingga saya cepat lupa. Namun, Pak Sato menggambar ilustrasi kuno dan menjelaskan makna kanji di papan tulis. Karena penjelasannya sangat menarik, sedikit demi sedikit saya mulai menyukai kanji.',
      },
      {
        jp: '漢字をしっかり覚えるために、毎日寝る前に練習をしています。新しい漢字を一つずつノートに十回書いて、読み方も声に出して言います。それから、その漢字を使う短い文も自分で作ります。毎日続けるのは少し大変ですが、二十分くらいですから無理がありません。先月よりずっとたくさんの漢字が書けるようになりました。',
        id: 'Untuk menghafal kanji dengan baik, saya berlatih setiap hari sebelum tidur. Saya menulis setiap kanji baru sepuluh kali di buku catatan, dan juga mengucapkan cara bacanya dengan bersuara. Selain itu, saya juga membuat kalimat pendek sendiri yang menggunakan kanji tersebut. Melanjutkannya setiap hari memang agak berat, tetapi karena hanya sekitar dua puluh menit, tidak terasa memaksakan. Dibanding bulan lalu, saya sudah bisa menulis jauh lebih banyak kanji.',
      },
      {
        jp: '先週の木曜日に漢字の小さいテストがありました。五十問の中で四十七問合っていましたから、とてもうれしかったです。佐藤先生にも「よくがんばりましたね」とほめられました。最近、きれいな字を書くことも楽しくなって、書道に興味を持ちました。来月から学校のクラブで書道を始めてみたいと思います。',
        id: 'Hari Kamis minggu lalu ada ujian kecil kanji. Dari lima puluh soal, empat puluh tujuh soal benar, sehingga saya sangat gembira. Saya juga dipuji oleh Pak Sato, "Kamu sudah berusaha dengan sangat baik, ya." Akhir-akhir ini, menulis huruf yang indah juga menjadi menyenangkan, sehingga saya tertarik pada kaligrafi Jepang (shodo). Mulai bulan depan, saya ingin mencoba memulai kaligrafi di klub sekolah.',
      },
    ],
    questions: [
      {
        questionJp: '佐藤先生はどうやって漢字を教えてくれますか。',
        questionId: 'Bagaimana cara Pak Sato mengajarkan kanji?',
        options: [
          '毎日英語の辞書だけを使って教えます。',
          '学生に百回漢字を書かせて教えます。',
          '漢字の古い絵や意味を黒板に描いて教えます。',
          'テストの問題だけを読んで教えます。',
        ],
        optionsId: [
          'Mengajar hanya menggunakan kamus bahasa Inggris setiap hari.',
          'Menyuruh siswa menulis kanji seratus kali.',
          'Menggambar ilustrasi kuno dan makna kanji di papan tulis.',
          'Mengajar hanya dengan membacakan soal ujian.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「佐藤先生は漢字の古い絵や意味を黒板に描いて教えてくれます。」 (Pak Sato menggambar ilustrasi kuno dan makna kanji di papan tulis untuk mengajar).',
      },
      {
        questionJp: 'この人は毎日寝る前に何分くらい漢字を練習しますか。',
        questionId: 'Sekitar berapa menit orang ini berlatih kanji setiap hari sebelum tidur?',
        options: [
          '十分くらい練習します。',
          '二十分くらい練習します。',
          '一時間くらい練習します。',
          '木曜日だけ練習します。',
        ],
        optionsId: [
          'Berlatih sekitar sepuluh menit.',
          'Berlatih sekitar dua puluh menit.',
          'Berlatih sekitar satu jam.',
          'Hanya berlatih pada hari Kamis.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyatakan 「毎日寝る前に練習をしています…二十分くらいですから無理がありません。」 (Berlatih setiap hari sebelum tidur sekitar dua puluh menit).',
      },
      {
        questionJp: 'この人は来月から何を始めたいですか。',
        questionId: 'Apa yang ingin dimulai orang ini mulai bulan depan?',
        options: [
          '本屋でアルバイトを始めたいです。',
          'ギターのクラブを始めたいです。',
          '英語の授業を始めたいです。',
          '学校のクラブで書道を始めたいです。',
        ],
        optionsId: [
          'Ingin memulai kerja paruh waktu di toko buku.',
          'Ingin memulai klub gitar.',
          'Ingin memulai pelajaran bahasa Inggris.',
          'Ingin memulai kaligrafi di klub sekolah.',
        ],
        answerIdx: 3,
        exp: 'Kalimat terakhir paragraf ketiga menyatakan 「来月から学校のクラブで書道を始めてみたいと思います。」 (Mulai bulan depan, saya ingin mencoba memulai kaligrafi di klub sekolah).',
      },
    ],
    level: 'easy',
  },
];
