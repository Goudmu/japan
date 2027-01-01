import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_8_A: QuizReadingRaw[] = [
  {
    title: 'Jalan-Jalan Pagi di Taman pada Musim Semi',
    titleJp: '春の朝の公園散歩',
    paragraphs: [
      {
        jp: '今は春です。きょうの朝はとてもいい天気でした。空は青くて、あたたかい風がふいていました。わたしは七時に起きて、近くの公園へ行きました。',
        id: 'Sekarang adalah musim semi. Pagi ini cuacanya sangat cerah. Langit biru, dan angin hangat bertiup. Saya bangun pukul tujuh lalu pergi ke taman dekat rumah.',
      },
      {
        jp: '公園にはきれいな花がたくさんさいていました。大きな木の上で、小さな鳥が歌っていました。犬といっしょに散歩している人もいました。みんなとても楽しそうでした。',
        id: 'Di taman ada banyak bunga cantik yang sedang mekar. Di atas pohon besar, burung kecil sedang berkicau. Ada juga orang-orang yang berjalan-jalan bersama anjingnya. Semuanya tampak sangat senang.',
      },
      {
        jp: 'わたしは三十分ぐらい歩いて、ベンチにすわりました。そこで持ってきたお茶を飲みました。春の朝は静かで気持ちがいいです。またあしたも来たいです。',
        id: 'Saya berjalan kaki sekitar tiga puluh menit, lalu duduk di bangku. Di sana saya minum teh yang saya bawa. Pagi di musim semi terasa tenang dan menyegarkan. Besok saya ingin datang lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'きょうの朝の天気はどうでしたか。',
        questionId: 'Bagaimana cuaca pagi ini?',
        options: [
          '雨がふっていました。',
          'とてもいい天気でした。',
          'くもっていました。',
          '雪がふっていました。',
        ],
        optionsId: [
          'Sedang turun hujan.',
          'Cuacanya sangat cerah.',
          'Sedang berawan.',
          'Sedang turun salju.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama disebutkan 「きょうの朝はとてもいい天気でした」 (Pagi ini cuacanya sangat cerah).',
      },
      {
        questionJp: '大きな木の上で何が歌っていましたか。',
        questionId: 'Apa yang sedang berkicau di atas pohon besar?',
        options: ['小さな鳥です。', '白いねこです。', '大きな犬です。', '小さい子どもです。'],
        optionsId: [
          'Burung kecil.',
          'Kucing putih.',
          'Anjing besar.',
          'Anak kecil.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua disebutkan 「大きな木の上で、小さな鳥が歌っていました」 (Di atas pohon besar, burung kecil sedang berkicau).',
      },
      {
        questionJp: 'わたしはベンチで何をしましたか。',
        questionId: 'Apa yang dilakukan penulis di bangku?',
        options: [
          '本を読みました。',
          'パンを食べました。',
          'お茶を飲みました。',
          '音楽を聞きました。',
        ],
        optionsId: [
          'Membaca buku.',
          'Makan roti.',
          'Minum teh.',
          'Mendengarkan musik.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga disebutkan 「ベンチにすわりました。そこで持ってきたお茶を飲みました」 (Duduk di bangku, lalu minum teh yang dibawa).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Berenang di Laut pada Musim Panas',
    titleJp: '夏の海で泳ぐ',
    paragraphs: [
      {
        jp: '先週の日曜日、かぞくと海へ行きました。夏なので、太陽が強くてとてもあつかったです。海の水は青くてきれいでした。たくさんの人が泳いだり、あそんだりしていました。',
        id: 'Hari Minggu minggu lalu, saya pergi ke laut bersama keluarga. Karena musim panas, matahari terik dan udaranya sangat panas. Air lautnya biru dan jernih. Banyak orang yang sedang berenang dan bermain.',
      },
      {
        jp: 'わたしは弟といっしょに一時間ぐらい海で泳ぎました。水がつめたくて、とても気持ちよかったです。そのあと、すなの上で大きな山を作りました。父はわたしたちの写真をたくさんとりました。',
        id: 'Saya berenang di laut bersama adik laki-laki sekitar satu jam. Airnya dingin dan terasa sangat menyegarkan. Setelah itu, kami membuat gunung besar dari pasir. Ayah mengambil banyak foto kami.',
      },
      {
        jp: 'お昼にみんなですいかとおにぎりを食べました。海の近くで食べるすいかはとてもおいしかったです。夕方五時ごろ、バスで家に帰りました。つかれましたが、とてもいい思い出になりました。',
        id: 'Pada siang hari kami semua makan semangka dan onigiri. Semangka yang dimakan di dekat laut terasa sangat enak. Sekitar pukul lima sore, kami pulang ke rumah naik bus. Meski lelah, itu menjadi kenangan yang sangat indah.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはだれと海で泳ぎましたか。',
        questionId: 'Dengan siapa penulis berenang di laut?',
        options: ['友だちと泳ぎました。', '父と泳ぎました。', '母と泳ぎました。', '弟と泳ぎました。'],
        optionsId: [
          'Berenang bersama teman.',
          'Berenang bersama ayah.',
          'Berenang bersama ibu.',
          'Berenang bersama adik laki-laki.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua disebutkan 「わたしは弟といっしょに一時間ぐらい海で泳ぎました」 (Saya berenang di laut bersama adik laki-laki sekitar satu jam).',
      },
      {
        questionJp: 'お昼に何を食べましたか。',
        questionId: 'Apa yang dimakan pada siang hari?',
        options: [
          'すいかとおにぎりです。',
          'パンとサラダです。',
          'ラーメンとぎょうざです。',
          'カレーとたまごです。',
        ],
        optionsId: [
          'Semangka dan onigiri.',
          'Roti dan salad.',
          'Ramen dan gyoza.',
          'Kari dan telur.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga disebutkan 「お昼にみんなですいかとおにぎりを食べました」 (Pada siang hari kami semua makan semangka dan onigiri).',
      },
      {
        questionJp: 'かぞくは何で家に帰りましたか。',
        questionId: 'Keluarga pulang ke rumah naik apa?',
        options: ['電車で帰りました。', 'バスで帰りました。', '車で帰りました。', '歩いて帰りました。'],
        optionsId: [
          'Pulang naik kereta.',
          'Pulang naik bus.',
          'Pulang naik mobil.',
          'Pulang dengan berjalan kaki.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga disebutkan 「夕方五時ごろ、バスで家に帰りました」 (Sekitar pukul lima sore, pulang ke rumah naik bus).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Hari Hujan di Rumah',
    titleJp: '雨の日の家',
    paragraphs: [
      {
        jp: 'きょうは朝からずっと雨がふっています。空は暗くて、外は少しさむいです。本当は友だちと公園へ行くよていでした。でも、雨なので家にいることにしました。',
        id: 'Hari ini sejak pagi hujan terus turun. Langitnya gelap dan di luar agak dingin. Sebenarnya saya berencana pergi ke taman bersama teman. Namun, karena hujan, saya memutuskan tinggal di rumah.',
      },
      {
        jp: '午前中、わたしは自分のへやで好きな音楽を聞きました。静かなピアノの曲がとてもよかったです。そのあと、あたたかいこうちゃを入れて、マンガを二さつ読みました。雨の音を聞きながら読むのは楽しかったです。',
        id: 'Pada pagi hari, saya mendengarkan musik kesukaan di kamar saya sendiri. Lagu piano yang tenang terasa sangat nyaman. Setelah itu, saya membuat teh hitam hangat dan membaca dua jilid komik. Membaca sambil mendengarkan suara hujan sangat menyenangkan.',
      },
      {
        jp: '午後は母といっしょにクッキーを作りました。へやの中がいいにおいになりました。雨の日も家でゆっくりすごすのはいいです。つぎの休みに、また友だちと公園へ行きたいです。',
        id: 'Pada sore hari, saya membuat kue kering bersama ibu. Di dalam ruangan menjadi harum sekali. Menghabiskan waktu dengan santai di rumah pada hari hujan juga menyenangkan. Pada hari libur berikutnya, saya ingin pergi ke taman bersama teman lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして公園へ行きませんでしたか。',
        questionId: 'Mengapa penulis tidak jadi pergi ke taman?',
        options: [
          'あたまがいたいからです。',
          'しゅくだいがたくさんあるからです。',
          '雨がふっているからです。',
          '友だちがいそがしいからです。',
        ],
        optionsId: [
          'Karena sakit kepala.',
          'Karena ada banyak PR.',
          'Karena sedang turun hujan.',
          'Karena teman sedang sibuk.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf pertama disebutkan 「でも、雨なので家にいることにしました」 (Namun, karena hujan, saya memutuskan tinggal di rumah).',
      },
      {
        questionJp: '午前中、わたしはマンガを何さつ読みましたか。',
        questionId: 'Berapa jilid komik yang dibaca penulis pada pagi hari?',
        options: ['一さつです。', '二さつです。', '三さつです。', '四さつです。'],
        optionsId: ['Satu jilid.', 'Dua jilid.', 'Tiga jilid.', 'Empat jilid.'],
        answerIdx: 1,
        exp: 'Pada paragraf kedua disebutkan 「マンガを二さつ読みました」 (Saya membaca dua jilid komik).',
      },
      {
        questionJp: '午後はだれとクッキーを作りましたか。',
        questionId: 'Dengan siapa penulis membuat kue kering pada sore hari?',
        options: ['友だちと作りました。', 'あねと作りました。', '父と作りました。', '母と作りました。'],
        optionsId: [
          'Membuat bersama teman.',
          'Membuat bersama kakak perempuan.',
          'Membuat bersama ayah.',
          'Membuat bersama ibu.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga disebutkan 「午後は母といっしょにクッキーを作りました」 (Pada sore hari, saya membuat kue kering bersama ibu).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Hari Bersalju Pertama di Musim Dingin',
    titleJp: '冬の初めての雪',
    paragraphs: [
      {
        jp: 'きのうの夜から雪がふり始めました。今朝まどを開けると、外はまっ白でした。木の上にも道の上にも雪がたくさんありました。今年初めての雪だったので、とてもうれしかったです。',
        id: 'Sejak semalam salju mulai turun. Ketika saya membuka jendela pagi ini, di luar putih seluruhnya. Di atas pohon dan di atas jalan ada banyak salju. Karena ini salju pertama tahun ini, saya sangat senang.',
      },
      {
        jp: '朝ごはんを食べてから、わたしはあたたかいコートを着ました。そして、妹とにわへ出ました。外は風がつめたくて、手も赤くなりました。でも、わたしたちは元気いっぱいに雪だるまを作りました。',
        id: 'Setelah makan sarapan, saya memakai mantel hangat. Lalu, saya keluar ke halaman bersama adik perempuan. Di luar anginnya dingin dan tangan kami menjadi merah. Namun, kami membuat manusia salju dengan penuh semangat.',
      },
      {
        jp: '雪だるまに小さいぼうしをかぶせました。とてもかわいくて、妹は何度もわらいました。一時間ぐらいあそんでから、家に入ってあたたかいスープを飲みました。冬の雪の日はさむいですが、大好きです。',
        id: 'Kami memakaikan topi kecil pada manusia salju itu. Bentuknya sangat lucu sehingga adik perempuan tertawa berkali-kali. Setelah bermain sekitar satu jam, kami masuk ke rumah dan minum sup hangat. Hari bersalju di musim dingin memang dingin, tetapi saya sangat menyukainya.',
      },
    ],
    questions: [
      {
        questionJp: '雪はいつからふり始めましたか。',
        questionId: 'Sejak kapan salju mulai turun?',
        options: [
          'きのうの夜からです。',
          '今朝の七時からです。',
          'おとといの午後からです。',
          '先週の日曜日からです。',
        ],
        optionsId: [
          'Sejak semalam.',
          'Sejak pukul tujuh pagi ini.',
          'Sejak sore dua hari lalu.',
          'Sejak hari Minggu minggu lalu.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama disebutkan 「きのうの夜から雪がふり始めました」 (Sejak semalam salju mulai turun).',
      },
      {
        questionJp: 'わたしと妹はにわで何を作りましたか。',
        questionId: 'Apa yang dibuat penulis dan adik perempuan di halaman?',
        options: ['すなの山です。', '小さい家です。', '雪だるまです。', '紙のひこうきです。'],
        optionsId: [
          'Gunung pasir.',
          'Rumah kecil.',
          'Manusia salju.',
          'Pesawat kertas.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua disebutkan 「わたしたちは元気いっぱいに雪だるまを作りました」 (Kami membuat manusia salju dengan penuh semangat).',
      },
      {
        questionJp: '家に入ってから何を飲みましたか。',
        questionId: 'Apa yang diminum setelah masuk ke rumah?',
        options: [
          'つめたいジュースです。',
          'あたたかいスープです。',
          'コーヒーです。',
          '牛乳です。',
        ],
        optionsId: ['Jus dingin.', 'Sup hangat.', 'Kopi.', 'Susu.'],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga disebutkan 「家に入ってあたたかいスープを飲みました」 (Masuk ke rumah dan minum sup hangat).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Kucing Peliharaanku, Shiro',
    titleJp: 'わたしのねこ、しろ',
    paragraphs: [
      {
        jp: 'わたしの家には白いねこが一ぴきいます。名前は「しろ」です。しろは三さいで、目が大きくてとてもかわいいです。毎日わたしが学校から帰ると、げんかんまで来ます。',
        id: 'Di rumah saya ada seekor kucing putih. Namanya "Shiro". Shiro berumur tiga tahun, matanya besar dan sangat lucu. Setiap hari ketika saya pulang dari sekolah, ia datang sampai ke pintu masuk.',
      },
      {
        jp: '晴れた日、しろはいつもまどの近くでねています。太陽の光があたたかいから、そこが大好きです。魚が大好きで、朝と夕方にしっかりごはんを食べます。でも、大きい音と雨の日が少しきらいです。',
        id: 'Pada hari cerah, Shiro selalu tidur di dekat jendela. Karena sinar matahari hangat, ia sangat menyukai tempat itu. Ia sangat suka ikan, dan makan dengan lahap pada pagi serta sore hari. Namun, ia agak tidak suka suara keras dan hari hujan.',
      },
      {
        jp: '週末はよくへやの中でボールを使ってあそびます。しろは速く走ることができます。わたしが本を読んでいるとき、しろはわたしのひざの上に来ます。しろは大切なわたしの友だちです。',
        id: 'Pada akhir pekan kami sering bermain memakai bola di dalam kamar. Shiro bisa berlari dengan cepat. Saat saya sedang membaca buku, Shiro naik ke atas pangkuan saya. Shiro adalah teman saya yang berharga.',
      },
    ],
    questions: [
      {
        questionJp: 'しろはどんなねこですか。',
        questionId: 'Kucing seperti apakah Shiro?',
        options: [
          '黒くて大きいねこです。',
          '茶色で五さいのねこです。',
          '白くて小さい目のねこです。',
          '白くて目が大きいねこです。',
        ],
        optionsId: [
          'Kucing hitam yang besar.',
          'Kucing cokelat berumur lima tahun.',
          'Kucing putih bermata kecil.',
          'Kucing putih bermata besar.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf pertama disebutkan 「白いねこが一ぴきいます…目が大きくてとてもかわいいです」 (Ada seekor kucing putih, matanya besar dan sangat lucu).',
      },
      {
        questionJp: '晴れた日、しろはいつもどこでねていますか。',
        questionId: 'Pada hari cerah, di mana Shiro selalu tidur?',
        options: ['まどの近くです。', 'ベッドの下です。', 'にわの木の下です。', 'だいどころです。'],
        optionsId: [
          'Di dekat jendela.',
          'Di bawah tempat tidur.',
          'Di bawah pohon di halaman.',
          'Di dapur.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua disebutkan 「晴れた日、しろはいつもまどの近くでねています」 (Pada hari cerah, Shiro selalu tidur di dekat jendela).',
      },
      {
        questionJp: 'しろは何がきらいですか。',
        questionId: 'Apa yang tidak disukai Shiro?',
        options: [
          '魚とボールです。',
          '太陽の光です。',
          '大きい音と雨の日です。',
          'ひざの上です。',
        ],
        optionsId: [
          'Ikan dan bola.',
          'Sinar matahari.',
          'Suara keras dan hari hujan.',
          'Di atas pangkuan.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua disebutkan 「大きい音と雨の日が少しきらいです」 (Ia agak tidak suka suara keras dan hari hujan).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Menonton Film di Akhir Pekan',
    titleJp: '週末の映画',
    paragraphs: [
      {
        jp: '土曜日の午後、友だちのけんたさんと映画を見に行きました。映画かんは駅のすぐ近くにあります。わたしたちは一時半に駅の前で会いました。その日はくもっていましたが、雨はふりませんでした。',
        id: 'Pada Sabtu sore, saya pergi menonton film bersama teman saya, Kenta. Bioskopnya berada tepat di dekat stasiun. Kami bertemu di depan stasiun pukul setengah dua. Hari itu berawan, tetapi tidak turun hujan.',
      },
      {
        jp: 'わたしたちが見た映画は、音楽と旅行についての話でした。きれいな海や山のけしきがたくさん出てきました。映画の中の歌もとてもすてきでした。二時間の映画でしたが、すぐにおわりました。',
        id: 'Film yang kami tonton bercerita tentang musik dan perjalanan. Banyak pemandangan laut dan gunung yang indah muncul di dalamnya. Lagu-lagu di dalam film juga sangat bagus. Meskipun filmnya berdurasi dua jam, rasanya cepat sekali selesai.',
      },
      {
        jp: '映画のあと、近くのきっさてんに入りました。わたしはコーヒーを飲んで、けんたさんはオレンジジュースを飲みました。二人で映画のおもしろいところについてたくさん話しました。また来月もいっしょに見に行きたいです。',
        id: 'Setelah film selesai, kami masuk ke kafe terdekat. Saya minum kopi, dan Kenta minum jus jeruk. Kami berdua banyak mengobrol tentang bagian-bagian menarik dari film itu. Bulan depan saya ingin pergi menonton bersama lagi.',
      },
    ],
    questions: [
      {
        questionJp: '二人は何時に駅の前で会いましたか。',
        questionId: 'Pukul berapa mereka berdua bertemu di depan stasiun?',
        options: ['一時に会いました。', '一時半に会いました。', '二時に会いました。', '二時半に会いました。'],
        optionsId: [
          'Bertemu pukul satu.',
          'Bertemu pukul setengah dua.',
          'Bertemu pukul dua.',
          'Bertemu pukul setengah tiga.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama disebutkan 「わたしたちは一時半に駅の前で会いました」 (Kami bertemu di depan stasiun pukul setengah dua).',
      },
      {
        questionJp: '見た映画はどんな話でしたか。',
        questionId: 'Film yang ditonton bercerita tentang apa?',
        options: [
          'スポーツと学校の話です。',
          'どうぶつと森の話です。',
          '料理と仕事の話です。',
          '音楽と旅行の話です。',
        ],
        optionsId: [
          'Cerita tentang olahraga dan sekolah.',
          'Cerita tentang hewan dan hutan.',
          'Cerita tentang masakan dan pekerjaan.',
          'Cerita tentang musik dan perjalanan.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua disebutkan 「わたしたちが見た映画は、音楽と旅行についての話でした」 (Film yang kami tonton bercerita tentang musik dan perjalanan).',
      },
      {
        questionJp: 'きっさてんでけんたさんは何を飲みましたか。',
        questionId: 'Apa yang diminum Kenta di kafe?',
        options: [
          'オレンジジュースです。',
          'コーヒーです。',
          'こうちゃです。',
          'みどりのお茶です。',
        ],
        optionsId: ['Jus jeruk.', 'Kopi.', 'Teh hitam.', 'Teh hijau.'],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga disebutkan 「けんたさんはオレンジジュースを飲みました」 (Kenta minum jus jeruk).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Pesta Ulang Tahun di Taman',
    titleJp: '公園のたんじょうびパーティー',
    paragraphs: [
      {
        jp: 'きのうは友だちのゆいさんのたんじょうびでした。わたしたちは大きな公園で小さいパーティーをしました。天気は晴れで、風もすずしくて最高でした。全部で六人の友だちが集まりました。',
        id: 'Kemarin adalah ulang tahun teman saya, Yui. Kami mengadakan pesta kecil di sebuah taman besar. Cuacanya cerah dan anginnya juga sejuk, sungguh luar biasa. Total ada enam orang teman yang berkumpul.',
      },
      {
        jp: 'みんなでおべんとうやフルーツを持ちよりました。わたしが作ったサンドイッチもみんなに人気でした。それから、みんなでたんじょうびの歌を歌いました。ゆいさんはとてもうれしそうにケーキを切りました。',
        id: 'Kami semua masing-masing membawa bekal dan buah-buahan. Sandwich yang saya buat juga disukai semua orang. Setelah itu, kami semua menyanyikan lagu ulang tahun. Yui memotong kue dengan wajah yang sangat bahagia.',
      },
      {
        jp: '食べたあと、広いしばふでバドミントンをしました。ゆいさんにきれいな花のプレゼントもわたしました。四時ごろまであそんで、みんなでゴミをかたづけました。外のパーティーは本当に楽しかったです。',
        id: 'Setelah makan, kami bermain bulu tangkis di padang rumput yang luas. Kami juga memberikan hadiah bunga yang cantik kepada Yui. Kami bermain sampai sekitar pukul empat, lalu bersama-sama membereskan sampah. Pesta di luar ruangan sungguh menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'パーティーには全部で何人の友だちが集まりましたか。',
        questionId: 'Total berapa orang teman yang berkumpul di pesta?',
        options: ['四人です。', '五人です。', '六人です。', '八人です。'],
        optionsId: ['Empat orang.', 'Lima orang.', 'Enam orang.', 'Delapan orang.'],
        answerIdx: 2,
        exp: 'Pada paragraf pertama disebutkan 「全部で六人の友だちが集まりました」 (Total ada enam orang teman yang berkumpul).',
      },
      {
        questionJp: 'わたしはパーティーに何を作って持って行きましたか。',
        questionId: 'Apa yang dibuat dan dibawa penulis ke pesta?',
        options: ['ケーキです。', 'サンドイッチです。', 'おにぎりです。', 'クッキーです。'],
        optionsId: ['Kue.', 'Sandwich.', 'Onigiri.', 'Kue kering.'],
        answerIdx: 1,
        exp: 'Pada paragraf kedua disebutkan 「わたしが作ったサンドイッチもみんなに人気でした」 (Sandwich yang saya buat juga disukai semua orang).',
      },
      {
        questionJp: 'みんなはゆいさんに何をプレゼントしましたか。',
        questionId: 'Apa yang dihadiahkan teman-teman kepada Yui?',
        options: [
          'あたらしい本です。',
          '白いぼうしです。',
          '音楽のＣＤです。',
          'きれいな花です。',
        ],
        optionsId: [
          'Buku baru.',
          'Topi putih.',
          'CD musik.',
          'Bunga yang cantik.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga disebutkan 「ゆいさんにきれいな花のプレゼントもわたしました」 (Kami juga memberikan hadiah bunga yang cantik kepada Yui).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Melihat Bintang di Malam Musim Gugur',
    titleJp: '秋の夜の星',
    paragraphs: [
      {
        jp: '十月になって、毎日すずしくなりました。秋の夜は空気がきれいです。きのうの夜、わたしはおじいさんとにわへ出ました。くもが一つもなくて、空に星がたくさん光っていました。',
        id: 'Memasuki bulan Oktober, setiap hari menjadi sejuk. Malam musim gugur udaranya bersih. Tadi malam, saya keluar ke halaman bersama kakek. Tidak ada satu pun awan, dan di langit ada banyak bintang yang bersinar.',
      },
      {
        jp: '丸くて明るい月もよく見えました。おじいさんは星の名前をたくさん知っています。「あれは秋の星だよ」とおじいさんが教えてくれました。わたしは空を見上げながら、静かに話を聞きました。',
        id: 'Bulan yang bulat dan terang juga terlihat dengan jelas. Kakek tahu banyak nama bintang. "Itu adalah bintang musim gugur," kata kakek memberi tahu saya. Saya mendengarkan ceritanya dengan tenang sambil menengadah ke langit.',
      },
      {
        jp: '少しさむくなってきたので、三十分ぐらいで家に入りました。母があたたかいみどりのお茶を出してくれました。テレビを消して、かぞくで少し話しました。秋の静かな夜がとても好きになりました。',
        id: 'Karena mulai terasa agak dingin, setelah sekitar tiga puluh menit kami masuk ke rumah. Ibu menyajikan teh hijau hangat untuk kami. Kami mematikan televisi dan mengobrol sebentar bersama keluarga. Saya jadi sangat menyukai malam musim gugur yang tenang.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはだれとにわへ出ましたか。',
        questionId: 'Dengan siapa penulis keluar ke halaman?',
        options: [
          'おじいさんと出ました。',
          'おばあさんと出ました。',
          '父と出ました。',
          '兄と出ました。',
        ],
        optionsId: [
          'Keluar bersama kakek.',
          'Keluar bersama nenek.',
          'Keluar bersama ayah.',
          'Keluar bersama kakak laki-laki.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama disebutkan 「わたしはおじいさんとにわへ出ました」 (Saya keluar ke halaman bersama kakek).',
      },
      {
        questionJp: 'おじいさんは何について教えてくれましたか。',
        questionId: 'Tentang apa kakek memberi tahu penulis?',
        options: [
          '古い町のことです。',
          '山の木のことです。',
          '星の名前です。',
          '昔の歌のことです。',
        ],
        optionsId: [
          'Tentang kota tua.',
          'Tentang pohon di gunung.',
          'Nama-nama bintang.',
          'Tentang lagu zaman dulu.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua disebutkan 「おじいさんは星の名前をたくさん知っています。『あれは秋の星だよ』とおじいさんが教えてくれました」.',
      },
      {
        questionJp: 'どうして三十分ぐらいで家に入りましたか。',
        questionId: 'Mengapa mereka masuk ke rumah setelah sekitar tiga puluh menit?',
        options: [
          '雨がふってきたからです。',
          '少しさむくなってきたからです。',
          'ねむくなったからです。',
          'くもが出てきたからです。',
        ],
        optionsId: [
          'Karena mulai turun hujan.',
          'Karena mulai terasa agak dingin.',
          'Karena mengantuk.',
          'Karena awan mulai muncul.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga disebutkan 「少しさむくなってきたので、三十分ぐらいで家に入りました」 (Karena mulai terasa agak dingin, setelah sekitar tiga puluh menit kami masuk ke rumah).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Hobiku Bermain Gitar dan Menyanyi',
    titleJp: 'ギターと歌のしゅみ',
    paragraphs: [
      {
        jp: 'わたしのしゅみはギターをひくことです。去年の春にギターを買いました。最初はとてもむずかしかったです。でも、毎日三十分ずつれんしゅうしました。',
        id: 'Hobi saya adalah bermain gitar. Musim semi tahun lalu saya membeli gitar. Awalnya sangat sulit. Namun, setiap hari saya berlatih tiga puluh menit.',
      },
      {
        jp: '今はかんたんな日本の歌をひくことができます。ギターをひきながら歌うのが大好きです。とくに静かでやさしい歌が好きです。わたしのへやのまどを開けてひくと、とても気持ちがいいです。',
        id: 'Sekarang saya bisa memainkan lagu-lagu Jepang yang sederhana. Saya sangat suka bernyanyi sambil bermain gitar. Terutama saya suka lagu yang tenang dan lembut. Bermain gitar dengan membuka jendela kamar terasa sangat nyaman.',
      },
      {
        jp: '毎週土曜日、友だちのりょうさんの家でいっしょに音楽をたのしみます。りょうさんはピアノがとても上手です。来月の学校の小さいコンサートで、二人で一曲ひくよていです。今からとても楽しみです。',
        id: 'Setiap hari Sabtu, saya bermain musik bersama di rumah teman saya, Ryo. Ryo sangat pandai bermain piano. Pada konser kecil sekolah bulan depan, kami berdua berencana membawakan satu lagu. Mulai sekarang saya sudah sangat menantikannya.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはいつギターを買いましたか。',
        questionId: 'Kapan penulis membeli gitar?',
        options: [
          '今年の夏です。',
          '去年の冬です。',
          '去年の秋です。',
          '去年の春です。',
        ],
        optionsId: [
          'Musim panas tahun ini.',
          'Musim dingin tahun lalu.',
          'Musim gugur tahun lalu.',
          'Musim semi tahun lalu.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf pertama disebutkan 「去年の春にギターを買いました」 (Musim semi tahun lalu saya membeli gitar).',
      },
      {
        questionJp: '友だちのりょうさんは何が上手ですか。',
        questionId: 'Teman penulis, Ryo, pandai dalam hal apa?',
        options: [
          'ピアノが上手です。',
          'ギターが上手です。',
          '絵をかくのが上手です。',
          'ダンスが上手です。',
        ],
        optionsId: [
          'Pandai bermain piano.',
          'Pandai bermain gitar.',
          'Pandai menggambar.',
          'Pandai menari.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga disebutkan 「りょうさんはピアノがとても上手です」 (Ryo sangat pandai bermain piano).',
      },
      {
        questionJp: '来月、二人は何をするよていですか。',
        questionId: 'Apa rencana mereka berdua bulan depan?',
        options: [
          'あたらしいギターを買います。',
          '音楽の映画を見に行きます。',
          '学校のコンサートで一曲ひきます。',
          '公園でパーティーをします。',
        ],
        optionsId: [
          'Membeli gitar baru.',
          'Pergi menonton film musik.',
          'Membawakan satu lagu di konser sekolah.',
          'Mengadakan pesta di taman.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga disebutkan 「来月の学校の小さいコンサートで、二人で一曲ひくよていです」.',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Mendaki Gunung Kecil bersama Ayah',
    titleJp: '父と小さな山へ',
    paragraphs: [
      {
        jp: '日曜日の朝、父と二人で町の近くの山にのぼりました。朝八時に家を出て、バスで山の入口まで行きました。とてもいい天気で、山のみどりがきれいでした。道には小さな白い花もさいていました。',
        id: 'Pada Minggu pagi, saya dan ayah berdua mendaki gunung di dekat kota. Kami berangkat dari rumah pukul delapan pagi, lalu naik bus ke pintu masuk gunung. Cuacanya sangat cerah dan warna hijau pegunungan tampak indah. Di sepanjang jalan juga mekar bunga-bunga putih kecil.',
      },
      {
        jp: '山道は少しきゅうでしたが、ゆっくり歩きました。とちゅうで鳥の声が聞こえて、すずしい風がふきました。一時間半ぐらい歩いて、山の上に着きました。上から見た町は小さくて、川の光もよく見えました。',
        id: 'Jalan gunung agak curam, tetapi kami berjalan pelan-pelan. Di tengah jalan terdengar suara burung dan angin sejuk bertiup. Setelah berjalan sekitar satu setengah jam, kami tiba di puncak gunung. Kota yang terlihat dari atas tampak kecil, dan kilau sungai pun terlihat jelas.',
      },
      {
        jp: '山の上で母が作ってくれたおにぎりを食べました。外で食べるおにぎりはいつもよりおいしかったです。三十分休んでから、気をつけて山をおりました。足は少しつかれましたが、また父とのぼりたいです。',
        id: 'Di puncak gunung kami makan onigiri buatan ibu. Onigiri yang dimakan di luar ruangan terasa lebih enak daripada biasanya. Setelah beristirahat tiga puluh menit, kami turun gunung dengan hati-hati. Kaki sedikit lelah, tetapi saya ingin mendaki lagi bersama ayah.',
      },
    ],
    questions: [
      {
        questionJp: '二人はどうやって山の入口まで行きましたか。',
        questionId: 'Bagaimana mereka berdua pergi ke pintu masuk gunung?',
        options: ['電車で行きました。', 'バスで行きました。', '自転車で行きました。', '車で行きました。'],
        optionsId: [
          'Pergi naik kereta.',
          'Pergi naik bus.',
          'Pergi naik sepeda.',
          'Pergi naik mobil.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf pertama disebutkan 「バスで山の入口まで行きました」 (Pergi ke pintu masuk gunung naik bus).',
      },
      {
        questionJp: '山の上に着くまでどのくらい歩きましたか。',
        questionId: 'Berapa lama mereka berjalan hingga tiba di puncak gunung?',
        options: [
          '三十分ぐらいです。',
          '一時間ぐらいです。',
          '二時間ぐらいです。',
          '一時間半ぐらいです。',
        ],
        optionsId: [
          'Sekitar tiga puluh menit.',
          'Sekitar satu jam.',
          'Sekitar dua jam.',
          'Sekitar satu setengah jam.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf kedua disebutkan 「一時間半ぐらい歩いて、山の上に着きました」 (Berjalan sekitar satu setengah jam lalu tiba di puncak gunung).',
      },
      {
        questionJp: 'だれがおにぎりを作りましたか。',
        questionId: 'Siapa yang membuat onigiri?',
        options: ['母です。', '父です。', 'わたしです。', 'おばあさんです。'],
        optionsId: ['Ibu.', 'Ayah.', 'Penulis.', 'Nenek.'],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga disebutkan 「母が作ってくれたおにぎりを食べました」 (Kami makan onigiri yang dibuatkan ibu).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Burung Kecil di Pohon Depan Rumah',
    titleJp: '家の前の木の小鳥',
    paragraphs: [
      {
        jp: 'わたしの家の前に大きな木が一本あります。春になると、その木にきれいな花がさきます。毎日朝六時半ごろ、二わの小さい鳥がその木に来ます。鳥たちはとても元気な声で歌います。',
        id: 'Di depan rumah saya ada sebatang pohon besar. Ketika musim semi tiba, bunga-bunga cantik mekar di pohon itu. Setiap hari sekitar pukul setengah tujuh pagi, dua ekor burung kecil datang ke pohon itu. Burung-burung itu berkicau dengan suara yang sangat ceria.',
      },
      {
        jp: 'わたしは毎朝、鳥の声を聞いて起きます。まどから静かに見ると、茶色と白のかわいい鳥です。ときどきにわにおりて、水のみ場の近くであそんでいます。わたしは鳥をおどろかせないように、遠くから見ます。',
        id: 'Setiap pagi saya bangun karena mendengar suara burung. Jika dilihat diam-diam dari jendela, itu adalah burung-burung lucu berwarna cokelat dan putih. Kadang-kadang mereka turun ke halaman dan bermain di dekat tempat minum air. Supaya tidak mengejutkan mereka, saya melihat dari jauh.',
      },
      {
        jp: 'きょうは日曜日だったので、鳥の絵をノートにかきました。母に見せたら、「よくかけたね」と言ってくれました。鳥がいると、わたしの家の朝はとても明るくなります。これからもずっと来てほしいです。',
        id: 'Karena hari ini hari Minggu, saya menggambar burung itu di buku catatan. Ketika saya tunjukkan kepada ibu, beliau berkata, "Gambarmu bagus ya." Dengan adanya burung-burung itu, pagi di rumah saya menjadi sangat ceria. Saya berharap mereka terus datang seterusnya.',
      },
    ],
    questions: [
      {
        questionJp: '毎朝、何わの小さい鳥が木に来ますか。',
        questionId: 'Setiap pagi, berapa ekor burung kecil yang datang ke pohon?',
        options: ['一わです。', '三わです。', '二わです。', '五わです。'],
        optionsId: ['Satu ekor.', 'Tiga ekor.', 'Dua ekor.', 'Lima ekor.'],
        answerIdx: 2,
        exp: 'Pada paragraf pertama disebutkan 「毎日朝六時半ごろ、二わの小さい鳥がその木に来ます」 (Setiap hari sekitar pukul setengah tujuh pagi, dua ekor burung kecil datang ke pohon itu).',
      },
      {
        questionJp: '鳥は何色ですか。',
        questionId: 'Apa warna burung-burung itu?',
        options: [
          '青と黒です。',
          '茶色と白です。',
          '赤と黄色です。',
          'みどりと白です。',
        ],
        optionsId: [
          'Biru dan hitam.',
          'Cokelat dan putih.',
          'Merah dan kuning.',
          'Hijau dan putih.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua disebutkan 「茶色と白のかわいい鳥です」 (Burung lucu berwarna cokelat dan putih).',
      },
      {
        questionJp: 'きょう、わたしはノートに何をかきましたか。',
        questionId: 'Apa yang digambar penulis di buku catatan hari ini?',
        options: [
          '鳥の絵です。',
          '花の絵です。',
          '家の絵です。',
          'ねこの絵です。',
        ],
        optionsId: [
          'Gambar burung.',
          'Gambar bunga.',
          'Gambar rumah.',
          'Gambar kucing.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga disebutkan 「鳥の絵をノートにかきました」 (Saya menggambar burung di buku catatan).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Bermain di Sungai Saat Libur',
    titleJp: '休みの日の川あそび',
    paragraphs: [
      {
        jp: '夏の休みに、いとこのたくやさんと近くの川へ行きました。川の水はとてもきれいで、底の石まで見えました。まわりにはみどりの木がたくさんあって、風がすずしかったです。わたしたちはくつをぬいで、水に入りました。',
        id: 'Pada libur musim panas, saya pergi ke sungai dekat rumah bersama sepupu saya, Takuya. Air sungainya sangat jernih sampai batu-batu di dasarnya terlihat. Di sekitarnya ada banyak pohon hijau sehingga anginnya sejuk. Kami melepas sepatu lalu masuk ke dalam air.',
      },
      {
        jp: '川の水は思っていたよりつめたかったです。小さい魚が何びきも泳いでいました。わたしたちはきれいな石をさがしたり、水をかけあったりしました。たくやさんは大きい丸い石を見つけて、とてもよろこんでいました。',
        id: 'Air sungai lebih dingin daripada yang saya kira. Ada beberapa ekor ikan kecil yang berenang. Kami mencari batu-batu yang bagus dan saling memercikkan air. Takuya menemukan batu bulat besar dan tampak sangat senang.',
      },
      {
        jp: 'お昼すぎに木の下で休んで、つめたいお茶とパンを食べました。スマホで川と山の写真もたくさんとりました。三時ごろに少しくもってきたので、家に帰りました。夏に川であそぶのは本当に楽しいです。',
        id: 'Lewat tengah hari kami beristirahat di bawah pohon, lalu minum teh dingin dan makan roti. Kami juga mengambil banyak foto sungai dan gunung dengan ponsel. Karena sekitar pukul tiga mulai agak berawan, kami pulang ke rumah. Bermain di sungai pada musim panas sungguh menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはだれと川へ行きましたか。',
        questionId: 'Dengan siapa penulis pergi ke sungai?',
        options: [
          '弟と行きました。',
          '学校の友だちと行きました。',
          '父と行きました。',
          'いとこと行きました。',
        ],
        optionsId: [
          'Pergi bersama adik laki-laki.',
          'Pergi bersama teman sekolah.',
          'Pergi bersama ayah.',
          'Pergi bersama sepupu.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf pertama disebutkan 「いとこのたくやさんと近くの川へ行きました」 (Saya pergi ke sungai dekat rumah bersama sepupu saya, Takuya).',
      },
      {
        questionJp: 'たくやさんは川で何を見つけましたか。',
        questionId: 'Apa yang ditemukan Takuya di sungai?',
        options: [
          '大きい魚です。',
          'きれいな花です。',
          '大きい丸い石です。',
          '小さいかえるです。',
        ],
        optionsId: [
          'Ikan besar.',
          'Bunga cantik.',
          'Batu bulat besar.',
          'Katak kecil.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua disebutkan 「たくやさんは大きい丸い石を見つけて、とてもよろこんでいました」.',
      },
      {
        questionJp: 'どうして三時ごろに家に帰りましたか。',
        questionId: 'Mengapa mereka pulang ke rumah sekitar pukul tiga?',
        options: [
          'おなかがすいたからです。',
          '少しくもってきたからです。',
          '水がつめたすぎたからです。',
          '雨が強くふったからです。',
        ],
        optionsId: [
          'Karena lapar.',
          'Karena mulai agak berawan.',
          'Karena airnya terlalu dingin.',
          'Karena turun hujan deras.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga disebutkan 「三時ごろに少しくもってきたので、家に帰りました」 (Karena sekitar pukul tiga mulai agak berawan, kami pulang ke rumah).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Pesan Tentang Cuaca Besok',
    titleJp: 'あしたの天気のメッセージ',
    paragraphs: [
      {
        jp: 'みかさん、こんにちは。さっきテレビであしたの天気を見ました。あしたの朝はくもりですが、昼から強い風と雨がふるそうです。だから、公園でピクニックをするのは少しむずかしいですね。',
        id: 'Halo, Mika. Tadi saya melihat prakiraan cuaca besok di televisi. Katanya besok pagi berawan, tetapi mulai siang akan turun hujan disertai angin kencang. Jadi, piknik di taman agak sulit dilakukan ya.',
      },
      {
        jp: 'かわりに、駅の近くのあたらしい映画かんへ行きませんか。十一時からおもしろいアニメの映画があります。映画のあと、その建物の三階にあるきっさてんで昼ごはんを食べましょう。そこは音楽もよくて、ケーキがおいしいそうです。',
        id: 'Sebagai gantinya, maukah pergi ke bioskop baru di dekat stasiun? Mulai pukul sebelas ada film anime yang menarik. Setelah film, mari makan siang di kafe yang ada di lantai tiga gedung itu. Katanya musik di sana bagus dan kuenya enak.',
      },
      {
        jp: 'もしよければ、あした十時半に駅の北口で会いましょう。かさを持って来るのをわすれないでくださいね。公園のピクニックは、来週の晴れた日にまた行きましょう。へんじをまっています。',
        id: 'Kalau setuju, mari bertemu besok pukul setengah sebelas di pintu utara stasiun. Jangan lupa membawa payung ya. Untuk piknik di taman, mari kita pergi lagi pada hari cerah minggu depan. Saya tunggu balasannya.',
      },
    ],
    questions: [
      {
        questionJp: 'あしたの昼から天気はどうなりますか。',
        questionId: 'Bagaimana cuaca besok mulai siang hari?',
        options: [
          '強い風と雨がふります。',
          '一日中晴れます。',
          '雪がふります。',
          'ずっとくもりです。',
        ],
        optionsId: [
          'Turun hujan disertai angin kencang.',
          'Cerah sepanjang hari.',
          'Turun salju.',
          'Berawan terus.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama disebutkan 「昼から強い風と雨がふるそうです」 (Katanya mulai siang akan turun hujan disertai angin kencang).',
      },
      {
        questionJp: 'きっさてんはどこにありますか。',
        questionId: 'Di mana letak kafe tersebut?',
        options: [
          '公園の中です。',
          '駅の南口の前です。',
          '映画かんの建物の三階です。',
          'みかさんの家の近くです。',
        ],
        optionsId: [
          'Di dalam taman.',
          'Di depan pintu selatan stasiun.',
          'Di lantai tiga gedung bioskop.',
          'Di dekat rumah Mika.',
        ],
        answerIdx: 2,
        exp: 'Pada paragraf kedua disebutkan 「その建物の三階にあるきっさてんで昼ごはんを食べましょう」 (Mari makan siang di kafe di lantai tiga gedung itu).',
      },
      {
        questionJp: '二人は何時にどこで会うよていですか。',
        questionId: 'Pukul berapa dan di mana mereka berencana bertemu?',
        options: [
          '十時に駅の南口です。',
          '十一時に映画かんの前です。',
          '十二時に公園の入口です。',
          '十時半に駅の北口です。',
        ],
        optionsId: [
          'Pukul sepuluh di pintu selatan stasiun.',
          'Pukul sebelas di depan bioskop.',
          'Pukul dua belas di pintu masuk taman.',
          'Pukul setengah sebelas di pintu utara stasiun.',
        ],
        answerIdx: 3,
        exp: 'Pada paragraf ketiga disebutkan 「あした十時半に駅の北口で会いましょう」 (Mari bertemu besok pukul setengah sebelas di pintu utara stasiun).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Empat Musim di Kota Tempat Tinggalku',
    titleJp: 'わたしの町の四つの季節',
    paragraphs: [
      {
        jp: 'わたしの町には春、夏、秋、冬の四つの季節があります。春はあたたかくなって、川や公園のまわりにピンクや黄色の花がたくさんさきます。夏はとてもあついですが、近くの海へ泳ぎに行くことができます。どの季節もそれぞれちがう良さがあります。',
        id: 'Di kota saya ada empat musim: musim semi, musim panas, musim gugur, dan musim dingin. Pada musim semi udara menghangat, dan di sekitar sungai serta taman mekar banyak bunga merah muda dan kuning. Musim panas memang sangat panas, tetapi kita bisa pergi berenang ke laut terdekat. Setiap musim memiliki keindahannya masing-masing.',
      },
      {
        jp: '秋になると、あつさがおわってすずしい風がふきます。山の木々が赤や黄色にかわって、とてもきれいです。冬はさむくてときどき雪がふりますが、町が白くなって静かになります。さむい夜に家であたたかい料理を食べるのも楽しいです。',
        id: 'Ketika musim gugur tiba, hawa panas berakhir dan angin sejuk bertiup. Pepohonan di gunung berubah menjadi merah dan kuning, sangat indah. Pada musim dingin udaranya dingin dan kadang turun salju, tetapi kota menjadi putih dan tenang. Makan masakan hangat di rumah pada malam yang dingin juga menyenangkan.',
      },
      {
        jp: 'わたしは四つの季節の中で、秋がいちばん好きです。あつすぎないし、さむすぎないからです。秋の週末にはよくカメラを持って山や公園へ散歩に行きます。みなさんはどの季節がいちばん好きですか。',
        id: 'Di antara keempat musim, saya paling menyukai musim gugur. Sebab udaranya tidak terlalu panas dan tidak terlalu dingin. Pada akhir pekan musim gugur, saya sering membawa kamera dan pergi berjalan-jalan ke gunung atau taman. Kalian paling suka musim apa?',
      },
    ],
    questions: [
      {
        questionJp: '秋になると、山の木々はどうなりますか。',
        questionId: 'Ketika musim gugur tiba, bagaimana keadaan pepohonan di gunung?',
        options: [
          '白い花がさきます。',
          '赤や黄色にかわります。',
          '雪でまっ白になります。',
          'みどり色がこくなります。',
        ],
        optionsId: [
          'Mekar bunga putih.',
          'Berubah menjadi merah dan kuning.',
          'Menjadi putih bersih karena salju.',
          'Warna hijaunya makin pekat.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua disebutkan 「山の木々が赤や黄色にかわって、とてもきれいです」 (Pepohonan di gunung berubah menjadi merah dan kuning, sangat indah).',
      },
      {
        questionJp: 'わたしはどうして秋がいちばん好きですか。',
        questionId: 'Mengapa penulis paling menyukai musim gugur?',
        options: [
          'あつすぎないし、さむすぎないからです。',
          '海で泳ぐことができるからです。',
          '雪だるまを作れるからです。',
          'ピンクの花がたくさんさくからです。',
        ],
        optionsId: [
          'Karena tidak terlalu panas dan tidak terlalu dingin.',
          'Karena bisa berenang di laut.',
          'Karena bisa membuat manusia salju.',
          'Karena banyak bunga merah muda yang mekar.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf ketiga disebutkan 「あつすぎないし、さむすぎないからです」 (Karena tidak terlalu panas dan tidak terlalu dingin).',
      },
      {
        questionJp: '秋の週末、わたしはよく何を持って散歩に行きますか。',
        questionId: 'Pada akhir pekan musim gugur, penulis sering membawa apa saat berjalan-jalan?',
        options: ['ギターです。', 'おべんとうです。', 'カメラです。', 'マンガです。'],
        optionsId: ['Gitar.', 'Bekal.', 'Kamera.', 'Komik.'],
        answerIdx: 2,
        exp: 'Pada paragraf ketiga disebutkan 「秋の週末にはよくカメラを持って山や公園へ散歩に行きます」 (Pada akhir pekan musim gugur, saya sering membawa kamera dan berjalan-jalan ke gunung atau taman).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Catatan Wisata Akhir Pekan ke Desa Pegunungan',
    titleJp: '週末の山の村への旅行日記',
    paragraphs: [
      {
        jp: '先週末、友だちと三人で山の小さな村へ一ぱくの旅行に行きました。土曜日は朝から晴れていて、電車から見えた川と山がとてもきれいでした。村に着いてから、まず古い木が多い道を歩いて、小さな川の近くで昼ごはんを食べました。鳥の声を聞きながら休むのは最高でした。',
        id: 'Akhir pekan lalu, saya bersama dua teman (bertiga) pergi berwisata menginap satu malam ke sebuah desa kecil di pegunungan. Hari Sabtu sejak pagi cuaca cerah, dan sungai serta gunung yang terlihat dari kereta sangat indah. Setelah tiba di desa, pertama kami berjalan di jalan yang banyak pohon tuanya, lalu makan siang di dekat sungai kecil. Beristirahat sambil mendengarkan suara burung sungguh luar biasa.',
      },
      {
        jp: '夜はやどの外で空を見上げました。村には町のような明るい光がないので、星が数えられないほどたくさん見えました。そのあと、やどの食堂で村の人のギターに合わせてみんなで古い歌を歌いました。とてもあたたかい時間でした。',
        id: 'Pada malam hari kami menengadah ke langit di luar penginapan. Karena di desa tidak ada cahaya terang seperti di kota, bintang-bintang terlihat sangat banyak hingga tak terhitung. Setelah itu, di ruang makan penginapan kami semua bernyanyi lagu lama mengikuti gitar penduduk desa. Itu adalah waktu yang sangat hangat.',
      },
      {
        jp: '日曜日の朝は静かな雨がふっていました。山の上には白い雲がかかっていて、きのうとはちがうけしきでした。わたしたちは帰る前に村の小さなきっさてんであたたかいコーヒーを飲みました。雨の山の村もすてきだったので、またつぎの季節にも来たいです。',
        id: 'Pada Minggu pagi turun hujan yang tenang. Di atas gunung terselimuti awan putih, pemandangannya berbeda dari kemarin. Sebelum pulang, kami minum kopi hangat di kafe kecil milik desa. Karena desa pegunungan saat hujan juga sangat indah, saya ingin datang lagi pada musim berikutnya.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしたちは何人で山の村へ旅行に行きましたか。',
        questionId: 'Berapa orang yang pergi berwisata ke desa pegunungan?',
        options: ['二人です。', '四人です。', '五人です。', '三人です。'],
        optionsId: ['Dua orang.', 'Empat orang.', 'Lima orang.', 'Tiga orang.'],
        answerIdx: 3,
        exp: 'Pada paragraf pertama disebutkan 「友だちと三人で山の小さな村へ一ぱくの旅行に行きました」 (Pergi berwisata bertiga bersama teman ke desa kecil di pegunungan).',
      },
      {
        questionJp: 'どうして村では星がたくさん見えましたか。',
        questionId: 'Mengapa di desa bintang-bintang terlihat sangat banyak?',
        options: [
          '町のような明るい光がないからです。',
          '山がとても低いからです。',
          '雨がふったあとだからです。',
          '月がとても大きいからです。',
        ],
        optionsId: [
          'Karena tidak ada cahaya terang seperti di kota.',
          'Karena gunungnya sangat rendah.',
          'Karena setelah turun hujan.',
          'Karena bulannya sangat besar.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf kedua disebutkan 「村には町のような明るい光がないので、星が数えられないほどたくさん見えました」.',
      },
      {
        questionJp: '日曜日の朝、帰る前に何をしましたか。',
        questionId: 'Pada Minggu pagi sebelum pulang, apa yang mereka lakukan?',
        options: [
          '川の近くでおにぎりを食べました。',
          '村のきっさてんでコーヒーを飲みました。',
          'やどで映画を見ました。',
          '山の上までのぼりました。',
        ],
        optionsId: [
          'Makan onigiri di dekat sungai.',
          'Minum kopi di kafe desa.',
          'Menonton film di penginapan.',
          'Mendaki sampai ke puncak gunung.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga disebutkan 「わたしたちは帰る前に村の小さなきっさてんであたたかいコーヒーを飲みました」 (Sebelum pulang kami minum kopi hangat di kafe kecil di desa).',
      },
    ],
    level: 'medium',
  },
];
