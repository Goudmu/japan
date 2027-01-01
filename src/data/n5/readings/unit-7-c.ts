import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_7_C: QuizReadingRaw[] = [
  {
    title: 'Aturan Kolam Renang Umum',
    titleJp: '市民プールのきまり',
    level: 'medium',
    paragraphs: [
      {
        jp: 'みなさん、市民プールへようこそ。プールに入るまえに、かならずシャワーをあびてください。かおやて、あしをきれいにあらってください。かみのながいひとは、ぼうしをかぶってください。とけいやめがねは、ロッカーにおいてください。',
        id: 'Semuanya, selamat datang di kolam renang umum. Sebelum masuk ke kolam, pastikan untuk mandi pancuran. Cucilah wajah, tangan, dan kaki dengan bersih. Orang yang berambut panjang harap memakai topi renang. Jam tangan dan kacamata harap diletakkan di loker.',
      },
      {
        jp: 'プールのちかくでは、はしらないでください。ゆかがぬれているので、とてもあぶないです。およぐまえに、あしやてのたいそうをしてください。つかれたときは、いすにすわってやすんでください。みずをのんで、ゆっくりやすむことがたいせつです。',
        id: 'Di dekat kolam renang, tolong jangan berlari. Karena lantainya basah, itu sangat berbahaya. Sebelum berenang, lakukanlah pemanasan kaki dan tangan. Ketika lelah, duduklah di kursi dan beristirahatlah. Minum air dan beristirahat dengan tenang itu penting.',
      },
      {
        jp: 'かぜをひいているひとは、プールに入らないでください。ねつがあるときや、おなかがいたいときもやすんでください。プールからでたら、もういちどシャワーをあびます。それから、めをよくあらってください。きまりをまもって、たのしくおよぎましょう。',
        id: 'Orang yang sedang masuk angin tolong jangan masuk ke kolam. Ketika demam atau sakit perut juga harap beristirahat. Setelah keluar dari kolam, mandilah pancuran sekali lagi. Setelah itu, cucilah mata dengan baik. Mari patuhi aturan dan berenang dengan gembira.',
      },
    ],
    questions: [
      {
        questionJp: 'プールに入るまえに、かならずなにをしますか。',
        questionId: 'Apa yang harus dilakukan sebelum masuk ke kolam renang?',
        options: [
          'シャワーをあびます。',
          'いすにすわってねます。',
          'プールのちかくをはしります。',
          'めがねをかけます。',
        ],
        optionsId: [
          'Mandi pancuran.',
          'Duduk di kursi lalu tidur.',
          'Berlari di dekat kolam renang.',
          'Memakai kacamata.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan 「プールに入るまえに、かならずシャワーをあびてください」(sebelum masuk kolam, pastikan mandi pancuran).',
      },
      {
        questionJp: 'どうしてプールのちかくではしってはいけませんか。',
        questionId: 'Mengapa tidak boleh berlari di dekat kolam renang?',
        options: [
          'みずがつめたいからです。',
          'ひとがおおいからです。',
          'ゆかがぬれていてあぶないからです。',
          'ぼうしがおちるからです。',
        ],
        optionsId: [
          'Karena airnya dingin.',
          'Karena banyak orang.',
          'Karena lantainya basah dan berbahaya.',
          'Karena topinya akan jatuh.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menjelaskan 「ゆかがぬれているので、とてもあぶないです」(karena lantainya basah, sangat berbahaya).',
      },
      {
        questionJp: 'プールからでたあと、なにをしますか。',
        questionId: 'Apa yang dilakukan setelah keluar dari kolam renang?',
        options: [
          'すぐにかえります。',
          'もういちどシャワーをあびて、めをあらいます。',
          'ロッカーでごはんをたべます。',
          'あしのたいそうをします。',
        ],
        optionsId: [
          'Langsung pulang.',
          'Mandi pancuran sekali lagi dan mencuci mata.',
          'Makan nasi di loker.',
          'Melakukan pemanasan kaki.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyebutkan setelah keluar dari kolam, mandi pancuran sekali lagi lalu mencuci mata dengan baik.',
      },
    ],
  },
  {
    title: 'Akhir Pekan di Rumah Sakit',
    titleJp: 'しゅうまつのびょういん',
    level: 'hard',
    paragraphs: [
      {
        jp: 'せんしゅうのどようびのあさ、わたしはあたまがとてもいたかったです。からだもあつくて、ねつをはかったら３８どありました。はなみずもでて、のどもいたかったです。はははしんぱいして、「いっしょにびょういんへいきましょう」といいました。それで、わたしたちはバスでちかくのびょういんへいきました。',
        id: 'Sabtu pagi minggu lalu, kepala saya sangat sakit. Badan saya juga panas, dan ketika mengukur suhu, demamnya 38 derajat. Hidung saya juga meler dan tenggorokan terasa sakit. Ibu khawatir dan berkata, "Ayo pergi ke rumah sakit bersama." Karena itu, kami pergi ke rumah sakit terdekat naik bus.',
      },
      {
        jp: 'びょういんはどようびだったので、ひとがたくさんいました。３０ぷんくらいまって、いしゃのへやに入りました。いしゃはわたしのくちのなかとみみをみました。それから、「つよいかぜですね。くすりをだしますから、うちでゆっくりやすんでください」といいました。わたしはくすりやでくすりをもらって、うちへかえりました。',
        id: 'Karena hari Sabtu, rumah sakit ramai sekali. Setelah menunggu sekitar 30 menit, saya masuk ke ruang dokter. Dokter memeriksa bagian dalam mulut dan telinga saya. Setelah itu, beliau berkata, "Ini flu berat ya. Saya beri obat, jadi beristirahatlah dengan tenang di rumah." Saya mengambil obat di apotek lalu pulang ke rumah.',
      },
      {
        jp: 'どようびのごごとにちようびは、どこへもいきませんでした。あたたかいスープをのんで、まいにちさんかいくすりをのみました。へやであたたかくして、たくさんねました。げつようびのあさには、ねつがさがってげんきになりました。けんこうはとてもたいせつだとおもいました。',
        id: 'Pada Sabtu sore dan hari Minggu, saya tidak pergi ke mana pun. Saya minum sup hangat dan minum obat tiga kali sehari. Saya menghangatkan diri di kamar dan tidur banyak. Pada Senin pagi, demamnya turun dan saya kembali sehat. Saya merasa bahwa kesehatan itu sangat penting.',
      },
    ],
    questions: [
      {
        questionJp: 'どようびのあさ、わたしのねつはなんどありましたか。',
        questionId: 'Pada Sabtu pagi, berapa derajat demam tokoh "saya"?',
        options: ['３６どです。', '３７どです。', '３９どです。', '３８どです。'],
        optionsId: ['36 derajat.', '37 derajat.', '39 derajat.', '38 derajat.'],
        answerIdx: 3,
        exp: 'Paragraf 1 menyatakan 「ねつをはかったら３８どありました」(ketika mengukur demam, suhunya 38 derajat).',
      },
      {
        questionJp: 'いしゃはわたしのどこをみましたか。',
        questionId: 'Bagian tubuh mana yang diperiksa oleh dokter?',
        options: [
          'くちのなかとみみです。',
          'めとてです。',
          'おなかとあしです。',
          'はとあたまです。',
        ],
        optionsId: [
          'Bagian dalam mulut dan telinga.',
          'Mata dan tangan.',
          'Perut dan kaki.',
          'Gigi dan kepala.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menyebutkan 「いしゃはわたしのくちのなかとみみをみました」(dokter memeriksa bagian dalam mulut dan telinga saya).',
      },
      {
        questionJp: 'にちようび、わたしはなにをしましたか。',
        questionId: 'Apa yang dilakukan tokoh "saya" pada hari Minggu?',
        options: [
          'ともだちとあそびました。',
          'もういちどびょういんへいきました。',
          'うちでくすりをのんで、たくさんねました。',
          'こうえんをさんぽしました。',
        ],
        optionsId: [
          'Bermain bersama teman.',
          'Pergi ke rumah sakit sekali lagi.',
          'Minum obat di rumah dan tidur banyak.',
          'Berjalan-jalan di taman.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menjelaskan pada hari Minggu ia tidak pergi ke mana pun, minum sup hangat dan obat, lalu tidur banyak di rumah.',
      },
    ],
  },
  {
    title: 'Rencana Lari Pagi Setiap Hari',
    titleJp: 'まいあさのランニングのけいかく',
    level: 'hard',
    paragraphs: [
      {
        jp: 'さいきん、わたしはすぐにつかれます。まいにちかいしゃでずっとすわってしごとをしているからです。あしのちからもよわくなって、かいだんをのぼるのがたいへんです。だから、らいげつからまいあさはしるけいかくをつくりました。からだをつよくして、まいにちげんきにすごしたいです。',
        id: 'Akhir-akhir ini, saya cepat merasa lelah. Itu karena setiap hari di kantor saya terus duduk saat bekerja. Kekuatan kaki saya juga melemah sehingga naik tangga terasa berat. Oleh karena itu, saya membuat rencana untuk berlari setiap pagi mulai bulan depan. Saya ingin menguatkan tubuh dan menjalani setiap hari dengan bugar.',
      },
      {
        jp: 'まいあさ６じにおきて、まずみずを一ぱいのむつもりです。それから、うごきやすいふくをきて、ちかくのこうえんへいきます。こうえんで５ふんくらいあしとてのたいそうをしてから、３０ぷんゆっくりはしります。はじめからたくさんはしるとあしがいたくなるので、むりはしません。あめがふるひは、へやでたいそうだけをします。',
        id: 'Saya berencana bangun jam 6 setiap pagi lalu minum segelas air terlebih dahulu. Setelah itu, saya memakai pakaian yang mudah digerakkan dan pergi ke taman terdekat. Setelah melakukan pemanasan kaki dan tangan sekitar 5 menit di taman, saya berlari pelan selama 30 menit. Karena kaki akan sakit jika berlari terlalu banyak sejak awal, saya tidak memaksakan diri. Pada hari hujan, saya hanya melakukan senam di kamar.',
      },
      {
        jp: 'はしったあとは、すぐうちへかえってシャワーをあびます。かおやからだのあせをきれいにあらうと、とてもきもちがいいです。そのあとで、やさいとたまごのあさごはんをたべます。よるは１１じまでにねて、あさはやくおきられるようにします。このけいかくをながくつづけたいです。',
        id: 'Setelah berlari, saya langsung pulang ke rumah dan mandi pancuran. Jika mencuci keringat di wajah dan tubuh dengan bersih, rasanya sangat segar. Setelah itu, saya makan sarapan sayur dan telur. Malam harinya saya tidur sebelum jam 11 agar bisa bangun pagi. Saya ingin melanjutkan rencana ini dalam waktu lama.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてわたしはまいあさはしることにしましたか。',
        questionId: 'Mengapa tokoh "saya" memutuskan untuk berlari setiap pagi?',
        options: [
          'かいしゃまでとおいからです。',
          'すぐにつかれて、あしもよわくなったからです。',
          'こうえんがあたらしくできたからです。',
          'いしゃにはしりなさいといわれたからです。',
        ],
        optionsId: [
          'Karena jarak ke kantor jauh.',
          'Karena cepat lelah dan kaki juga melemah.',
          'Karena taman baru saja dibangun.',
          'Karena disuruh berlari oleh dokter.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menjelaskan ia cepat lelah dan kekuatan kakinya melemah karena terus duduk saat bekerja, sehingga ingin menguatkan tubuh.',
      },
      {
        questionJp: 'あめがふるひは、どうしますか。',
        questionId: 'Apa yang akan dilakukan pada hari hujan?',
        options: [
          'かさをさしてこうえんをあるきます。',
          'プールでおよぎます。',
          'なにもしないでねます。',
          'へやでたいそうだけをします。',
        ],
        optionsId: [
          'Memakai payung dan berjalan di taman.',
          'Berenang di kolam renang.',
          'Tidur tanpa melakukan apa-apa.',
          'Hanya melakukan senam di kamar.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyebutkan 「あめがふるひは、へやでたいそうだけをします」(pada hari hujan, hanya melakukan senam di kamar).',
      },
      {
        questionJp: 'はしったあと、すぐなにをしますか。',
        questionId: 'Apa yang langsung dilakukan setelah berlari?',
        options: [
          'うちへかえってシャワーをあびます。',
          'こうえんであさごはんをたべます。',
          'そのままかいしゃへいきます。',
          'いすで１じかんねます。',
        ],
        optionsId: [
          'Pulang ke rumah dan mandi pancuran.',
          'Makan sarapan di taman.',
          'Langsung pergi ke kantor.',
          'Tidur selama 1 jam di kursi.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyatakan 「はしったあとは、すぐうちへかえってシャワーをあびます」(setelah berlari, langsung pulang dan mandi pancuran).',
      },
    ],
  },
  {
    title: 'Pengumuman Pemeriksaan Kesehatan Sekolah',
    titleJp: 'がっこうのけんこうしんだんのおしらせ',
    level: 'hard',
    paragraphs: [
      {
        jp: 'がくせいのみなさんへ。らいしゅうのすいようびのあさ９じから、がっこうでけんこうしんだんがあります。ばしょはたいいくかんとほけんしつです。みんなかならずうけてください。うごきやすいふくをきて、きれいなタオルをもってきてください。',
        id: 'Kepada seluruh siswa. Hari Rabu minggu depan mulai pukul 9 pagi akan ada pemeriksaan kesehatan di sekolah. Tempatnya di gedung olahraga dan ruang kesehatan. Semuanya harap wajib mengikutinya. Pakailah pakaian yang mudah digerakkan dan bawalah handuk bersih.',
      },
      {
        jp: 'こんかいのけんこうしんだんでは、めとみみ、はをしらべます。せのたかさとたいじゅうもはかります。はをしらべますから、あさごはんのあとで、ていねいにはをみがいてきてください。あまいおかしやジュースは、けんこうしんだんがおわるまでたべないでください。めがねをつかっているひとは、わすれずにもってきてください。',
        id: 'Pada pemeriksaan kesehatan kali ini, mata, telinga, dan gigi akan diperiksa. Tinggi badan dan berat badan juga akan diukur. Karena gigi akan diperiksa, setelah sarapan gosoklah gigi dengan teliti sebelum datang. Jangan makan camilan manis atau jus sampai pemeriksaan selesai. Bagi yang memakai kacamata, jangan lupa membawanya.',
      },
      {
        jp: 'もしそのひにねつがあったり、おなかがいたかったりしたら、せんせいにいってください。かぜをひいているひとは、マスクをしてきてください。すいようびにこられないひとは、きんようびのひるにほけんしつへきてください。じぶんのからだのことをよくしるために、たいせつなひです。しつもんがあるひとは、ほけんしつのせんせいにきいてください。',
        id: 'Jika pada hari itu kalian demam atau sakit perut, beri tahu guru. Siswa yang sedang masuk angin harap datang memakai masker. Bagi yang tidak bisa hadir pada hari Rabu, silakan datang ke ruang kesehatan pada hari Jumat siang. Ini adalah hari yang penting untuk mengenal kondisi tubuh sendiri dengan baik. Jika ada pertanyaan, tanyakan kepada guru di ruang kesehatan.',
      },
    ],
    questions: [
      {
        questionJp: 'けんこうしんだんはいつ、どこでありますか。',
        questionId: 'Kapan dan di mana pemeriksaan kesehatan diadakan?',
        options: [
          'きんようびのあさ、きょうしつです。',
          'すいようびのひる、としょかんです。',
          'らいしゅうのすいようびのあさ、たいいくかんとほけんしつです。',
          'あしたのあさ、びょういんです。',
        ],
        optionsId: [
          'Jumat pagi di ruang kelas.',
          'Rabu siang di perpustakaan.',
          'Rabu pagi minggu depan di gedung olahraga dan ruang kesehatan.',
          'Besok pagi di rumah sakit.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menyebutkan pemeriksaan kesehatan diadakan Rabu minggu depan pukul 9 pagi di gedung olahraga dan ruang kesehatan.',
      },
      {
        questionJp: 'けんこうしんだんがおわるまで、なにをしてはいけませんか。',
        questionId: 'Apa yang tidak boleh dilakukan sebelum pemeriksaan kesehatan selesai?',
        options: [
          'あさごはんをたべることです。',
          'あまいおかしやジュースをとることです。',
          'はをみがくことです。',
          'めがねをもってくることです。',
        ],
        optionsId: [
          'Makan sarapan.',
          'Mengonsumsi camilan manis atau jus.',
          'Menggosok gigi.',
          'Membawa kacamata.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyatakan 「あまいおかしやジュースは、けんこうしんだんがおわるまでたべないでください」(jangan makan camilan manis atau jus sampai selesai).',
      },
      {
        questionJp: 'すいようびにこられないがくせいは、どうしますか。',
        questionId: 'Apa yang harus dilakukan siswa yang tidak bisa hadir hari Rabu?',
        options: [
          'らいげつまでまちます。',
          'びょういんへいきます。',
          'うけなくてもいいです。',
          'きんようびのひるにほけんしつへいきます。',
        ],
        optionsId: [
          'Menunggu sampai bulan depan.',
          'Pergi ke rumah sakit.',
          'Tidak perlu mengikutinya.',
          'Datang ke ruang kesehatan pada hari Jumat siang.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyebutkan siswa yang tidak bisa datang hari Rabu diminta datang ke ruang kesehatan pada hari Jumat siang.',
      },
    ],
  },
  {
    title: 'Sakit Perut Setelah Makan Malam',
    titleJp: 'ばんごはんのあとのおなかのいたみ',
    level: 'hard',
    paragraphs: [
      {
        jp: 'どようびのよる、わたしはともだちとえきのちかくのレストランへいきました。とてもおなかがすいていたので、からいりょうりをたくさんたべました。そのあとで、つめたいアイスクリームもふたつたべました。ともだちは「たべすぎないでね」といいましたが、おいしかったのでぜんぶたべました。うちへかえったのはよる１０じごろでした。',
        id: 'Sabtu malam, saya pergi ke restoran dekat stasiun bersama teman. Karena sangat lapar, saya makan banyak masakan pedas. Setelah itu, saya juga makan dua porsi es krim dingin. Teman saya berkata, "Jangan makan terlalu banyak ya," tetapi karena enak saya habiskan semuanya. Saya pulang ke rumah sekitar jam 10 malam.',
      },
      {
        jp: 'よる１２じごろ、きゅうにおなかがとてもいたくなりました。トイレになんかいもいって、ぜんぜんねられませんでした。あたたかいおゆをすこしのんで、おなかにあたたかいタオルをおきました。それでもいたみはとまりませんでした。かおもあおくみえて、とてもつらかったです。',
        id: 'Sekitar jam 12 malam, tiba-tiba perut saya terasa sangat sakit. Saya pergi ke toilet berkali-kali dan sama sekali tidak bisa tidur. Saya minum sedikit air hangat lalu meletakkan handuk hangat di perut. Meskipun begitu, rasa sakitnya tidak berhenti. Wajah saya juga tampak pucat dan rasanya sangat menyiksa.',
      },
      {
        jp: 'にちようびのあさ、ちちがくるまでクリニックへつれていってくれました。いしゃはおなかをおして、「からいものとつめたいものをたべすぎましたね」といいました。わたしはくすりをもらって、うちでやわらかいおかゆだけをたべました。ごごにゆっくりねたら、よるにはいたみがなくなりました。これからはたべすぎないようにきをつけます。',
        id: 'Minggu pagi, ayah mengantar saya ke klinik naik mobil. Dokter menekan perut saya dan berkata, "Kamu terlalu banyak makan makanan pedas dan dingin ya." Saya mendapat obat lalu hanya makan bubur lembut di rumah. Setelah tidur nyenyak di sore hari, pada malam hari rasa sakitnya hilang. Mulai sekarang saya akan berhati-hati agar tidak makan berlebihan.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてわたしはおなかがいたくなりましたか。',
        questionId: 'Mengapa tokoh "saya" mengalami sakit perut?',
        options: [
          'からいりょうりとつめたいアイスクリームをたべすぎたからです。',
          'あさごはんをたべなかったからです。',
          'ふるいぎゅうにゅうをのんだからです。',
          'あめのなかでながくあるいたからです。',
        ],
        optionsId: [
          'Karena terlalu banyak makan masakan pedas dan es krim dingin.',
          'Karena tidak makan sarapan.',
          'Karena minum susu basi.',
          'Karena berjalan lama di tengah hujan.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 dan 3 menjelaskan dokter mengatakan penyebabnya adalah makan makanan pedas dan dingin secara berlebihan.',
      },
      {
        questionJp: 'よる１２じごろ、わたしはうちでなにをしましたか。',
        questionId: 'Sekitar jam 12 malam, apa yang dilakukan tokoh "saya" di rumah?',
        options: [
          'すぐクリニックへはしりました。',
          'つめたいみずをたくさんのみました。',
          'ともだちにでんわしました。',
          'あたたかいおゆをのんで、おなかにあたたかいタオルをおきました。',
        ],
        optionsId: [
          'Langsung berlari ke klinik.',
          'Minum banyak air dingin.',
          'Menelepon teman.',
          'Minum air hangat dan meletakkan handuk hangat di perut.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyebutkan 「あたたかいおゆをすこしのんで、おなかにあたたかいタオルをおきました」(minum sedikit air hangat dan menaruh handuk hangat di perut).',
      },
      {
        questionJp: 'にちようびにクリニックからかえったあと、なにをたべましたか。',
        questionId: 'Setelah pulang dari klinik pada hari Minggu, apa yang ia makan?',
        options: [
          'からいりょうりです。',
          'やわらかいおかゆです。',
          'パンとアイスクリームです。',
          'なにもたべませんでした。',
        ],
        optionsId: [
          'Masakan pedas.',
          'Bubur lembut.',
          'Roti dan es krim.',
          'Tidak makan apa-apa.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyatakan 「うちでやわらかいおかゆだけをたべました」(di rumah hanya makan bubur yang lembut).',
      },
    ],
  },
  {
    title: 'Aturan Kebersihan di Asrama',
    titleJp: 'りょうのせいかつのきまり',
    level: 'hard',
    paragraphs: [
      {
        jp: 'このりょうでは、みんながきもちよくくらすためにきまりがあります。おふろのじかんは、まいにちゆうがた６じからよる１１じまでです。よる１１じすぎはおふろに入ることができません。あさシャワーだけあびたいひとは、６じから８じまでつかえます。みずやおゆをだいじにつかってください。',
        id: 'Di asrama ini ada aturan agar semua orang bisa tinggal dengan nyaman. Jam mandi setiap hari adalah dari pukul 6 sore sampai pukul 11 malam. Lewat pukul 11 malam tidak boleh masuk kamar mandi. Bagi yang hanya ingin mandi pancuran di pagi hari, dapat digunakan dari pukul 6 sampai pukul 8. Gunakan air dan air panas dengan hemat.',
      },
      {
        jp: 'おふろに入るときは、まずそとでからだとかみをきれいにあらってください。せっけんがついたまま、おゆの中に入らないでください。タオルはおゆの中に入れないで、あたまの上かそとにおいてください。つかったいすやおけは、もとのばしょにもどしてください。かみのけがおちていたら、ひろってごみばこにすててください。',
        id: 'Saat masuk kamar mandi, terlebih dahulu cucilah tubuh dan rambut dengan bersih di luar bak. Jangan masuk ke dalam air bak dengan sabun yang masih menempel. Jangan masukkan handuk ke dalam air bak, letakkan di atas kepala atau di luar. Kembalikan kursi dan ember yang dipakai ke tempat semula. Jika ada rambut jatuh, pungut dan buang ke tempat sampah.',
      },
      {
        jp: 'そとからりょうへかえったら、すぐてをあらってうがいをしてください。ふゆはかぜがはやりやすいので、とくにたいせつです。じぶんのへやのまどは、まいあさすこしあけてくうきをいれかえてください。つかったタオルはぬれたままにしないで、ベランダにほしてください。みんなでせいけつなりょうをまもりましょう。',
        id: 'Setelah pulang dari luar ke asrama, segera cuci tangan dan berkumurlah. Pada musim dingin flu mudah menyebar, jadi ini sangat penting. Bukalah jendela kamar sendiri sedikit setiap pagi untuk mengganti udara. Jangan biarkan handuk yang sudah dipakai tetap basah, jemurlah di balkon. Mari kita semua menjaga asrama tetap bersih.',
      },
    ],
    questions: [
      {
        questionJp: 'あさシャワーをつかえるのはなんじからなんじまでですか。',
        questionId: 'Dari jam berapa sampai jam berapa pancuran pagi bisa digunakan?',
        options: [
          '５じから７じまでです。',
          '７じから９じまでです。',
          '６じから８じまでです。',
          '６じから１１じまでです。',
        ],
        optionsId: [
          'Dari jam 5 sampai jam 7.',
          'Dari jam 7 sampai jam 9.',
          'Dari jam 6 sampai jam 8.',
          'Dari jam 6 sampai jam 11.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menyebutkan 「あさシャワーだけあびたいひとは、６じから８じまでつかえます」(pancuran pagi bisa dipakai pukul 6 sampai 8).',
      },
      {
        questionJp: 'おふろに入るとき、ただしいことはどれですか。',
        questionId: 'Manakah hal yang benar saat masuk ke kamar mandi?',
        options: [
          'まずそとでからだとかみをあらってから、おゆに入ります。',
          'タオルをおゆの中に入れてあらいます。',
          'せっけんがついたまま、すぐおゆに入ります。',
          'いすはそのままおいてでます。',
        ],
        optionsId: [
          'Mencuci tubuh dan rambut di luar terlebih dahulu, lalu masuk ke air bak.',
          'Memasukkan handuk ke dalam air bak untuk dicuci.',
          'Langsung masuk ke air bak dengan sabun masih menempel.',
          'Keluar sambil membiarkan kursi begitu saja.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menginstruksikan untuk mencuci tubuh dan rambut di luar terlebih dahulu sebelum masuk ke air bak.',
      },
      {
        questionJp: 'そとからかえったら、どうしててをあらってうがいをしますか。',
        questionId: 'Mengapa harus mencuci tangan dan berkumur setelah pulang dari luar?',
        options: [
          'おふろのじかんがながいからです。',
          'ベランダがせまいからです。',
          'ごはんがおいしくなるからです。',
          'かぜをふせぐために、とくにふゆはたいせつだからです。',
        ],
        optionsId: [
          'Karena jam mandi lama.',
          'Karena balkonnya sempit.',
          'Karena makanan menjadi enak.',
          'Karena penting untuk mencegah flu, terutama di musim dingin.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menjelaskan 「ふゆはかぜがはやりやすいので、とくにたいせつです」(di musim dingin flu mudah menyebar, jadi sangat penting).',
      },
    ],
  },
  {
    title: 'Berjalan Kaki ke Kantor',
    titleJp: 'かいしゃまであるくこと',
    level: 'hard',
    paragraphs: [
      {
        jp: 'きょねんまで、わたしはまいにちでんしゃでかいしゃへいっていました。うちからかいしゃまでは、でんしゃで１５ふんですが、あさはとてもこんでいます。それに、かいしゃではいちにちじゅうパソコンをみているので、めもかたもいつもいたかったです。うんどうをするじかんがなくて、からだのおもさもふえました。それで、ことしからあるいてかようことにしました。',
        id: 'Sampai tahun lalu, saya pergi ke kantor setiap hari naik kereta. Dari rumah ke kantor naik kereta memakan waktu 15 menit, tetapi pagi hari sangat penuh sesak. Selain itu, karena di kantor melihat komputer seharian, mata dan bahu saya selalu sakit. Saya tidak punya waktu berolahraga dan berat badan juga bertambah. Oleh karena itu, mulai tahun ini saya memutuskan berangkat dengan berjalan kaki.',
      },
      {
        jp: 'うちからかいしゃまで、あるくと４０ぷんかかります。あさはすこしはやくおきますが、みちのきやはなをみながらあるくのはたのしいです。あしがいたくならないように、かるくてやわらかいくつをはいています。あめがつよいひだけバスにのりますが、はれのひはかならずあるきます。かえりもよるのかぜをかんじながらあるきます。',
        id: 'Dari rumah ke kantor memakan waktu 40 menit jika berjalan kaki. Pagi hari saya bangun sedikit lebih awal, tetapi berjalan sambil melihat pepohonan dan bunga di jalan itu menyenangkan. Agar kaki tidak sakit, saya memakai sepatu yang ringan dan empuk. Hanya pada hari hujan deras saya naik bus, tetapi pada hari cerah saya selalu berjalan kaki. Saat pulang juga saya berjalan sambil merasakan angin malam.',
      },
      {
        jp: 'さんかげつつづけて、からだにいいへんかがありました。まず、あしがじょうぶになって、ながくあるいてもつかれなくなりました。また、そとをあるくとめがやすまるので、めのいたみもすくなくなりました。よるもすぐねむれて、あさすっきりおきられます。これからもむりをしないで、あるくしゅうかんをつづけたいです。',
        id: 'Setelah melanjutkannya selama tiga bulan, terjadi perubahan baik pada tubuh saya. Pertama, kaki menjadi kuat dan tidak lagi lelah meski berjalan lama. Selain itu, karena mata beristirahat saat berjalan di luar, sakit mata juga berkurang. Malam hari pun saya langsung bisa tertidur dan bangun segar di pagi hari. Ke depannya saya ingin terus menjaga kebiasaan berjalan kaki tanpa memaksakan diri.',
      },
    ],
    questions: [
      {
        questionJp: 'きょねんまで、わたしはどんなこまったことがありましたか。',
        questionId: 'Masalah apa yang dialami tokoh "saya" sampai tahun lalu?',
        options: [
          'くつがこわれてあるけませんでした。',
          'めもかたもいたくて、からだのおもさもふえました。',
          'バスがいつもおくれました。',
          'かいしゃがとおすぎてちこくしました。',
        ],
        optionsId: [
          'Sepatunya rusak sehingga tidak bisa berjalan.',
          'Mata dan bahu sakit, serta berat badan bertambah.',
          'Bus selalu terlambat.',
          'Kantor terlalu jauh sehingga terlambat.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menyebutkan 「めもかたもいつもいたかったです」「からだのおもさもふえました」(mata dan bahu selalu sakit, berat badan juga bertambah).',
      },
      {
        questionJp: 'あしがいたくならないように、わたしはどうしていますか。',
        questionId: 'Apa yang dilakukan tokoh "saya" agar kakinya tidak sakit?',
        options: [
          'まいにちでんしゃにのっています。',
          'あさ３０ぷんはしっています。',
          'かるくてやわらかいくつをはいています。',
          'かいしゃでくつをぬいでいます。',
        ],
        optionsId: [
          'Naik kereta setiap hari.',
          'Berlari 30 menit di pagi hari.',
          'Memakai sepatu yang ringan dan empuk.',
          'Melepas sepatu di kantor.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menjelaskan 「あしがいたくならないように、かるくてやわらかいくつをはいています」(memakai sepatu yang ringan dan empuk agar kaki tidak sakit).',
      },
      {
        questionJp: 'さんかげつあるいたあと、どうなりましたか。',
        questionId: 'Bagaimana kondisinya setelah berjalan kaki selama tiga bulan?',
        options: [
          'あしがじょうぶになり、めのいたみもすくなくなりました。',
          'かたのいたみがつよくなりました。',
          'よるあまりねられなくなりました。',
          'あさおきるのがもっとたいへんになりました。',
        ],
        optionsId: [
          'Kaki menjadi kuat dan sakit mata berkurang.',
          'Sakit bahu bertambah parah.',
          'Malam hari jadi sulit tidur.',
          'Bangun pagi menjadi semakin sulit.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyebutkan kakinya menjadi kuat, sakit mata berkurang, dan malam hari langsung bisa tidur nyenyak.',
      },
    ],
  },
  {
    title: 'Pengumuman Kelas Renang Musim Panas',
    titleJp: 'なつのすいえいきょうしつのおしらせ',
    level: 'hard',
    paragraphs: [
      {
        jp: 'みなみスポーツセンターからのおしらせです。７がつと８がつに、なつのすいえいきょうしつをひらきます。はじめておよぐひとのクラスは、かようびともくようびのあさ１０じからです。すこしおよげるひとのクラスは、すいようびときんようびのごご２じからです。じかんはどちらも１じかんです。',
        id: 'Pengumuman dari Pusat Olahraga Minami. Pada bulan Juli dan Agustus, kami akan membuka kelas renang musim panas. Kelas untuk pemula diadakan hari Selasa dan Kamis mulai pukul 10 pagi. Kelas untuk yang sudah sedikit bisa berenang diadakan hari Rabu dan Jumat mulai pukul 2 siang. Durasi keduanya adalah 1 jam.',
      },
      {
        jp: 'さんかするひとは、みずぎ、ぼうし、タオル、のみものをもってきてください。めをまもるために、すいえいようのめがねもあるといいです。はじまる１５ふんまえまでに、スポーツセンターへきてください。プールに入るまえに、みんなでてとあしのたいそうをします。じぶんのからだにあわせて、ゆっくりれんしゅうしましょう。',
        id: 'Peserta harap membawa baju renang, topi renang, handuk, dan minuman. Untuk melindungi mata, sebaiknya membawa kacamata renang juga. Harap datang ke pusat olahraga paling lambat 15 menit sebelum mulai. Sebelum masuk kolam, semuanya akan melakukan pemanasan tangan dan kaki bersama. Mari berlatih perlahan sesuai kondisi tubuh masing-masing.',
      },
      {
        jp: 'ねつがあるひや、かぜをひいているひは、さんかできません。せきがでたり、みみがいたかったりするときも、むりをしないでやすんでください。やすむときは、はじまるまえにスポーツセンターへでんわしてください。もうしこみは６がつ２５にちまで、うけつけでできます。みなさんといっしょにおよぐのをたのしみにしています。',
        id: 'Pada hari ketika demam atau sedang masuk angin, peserta tidak diperbolehkan ikut. Saat batuk atau telinga sakit juga jangan memaksakan diri dan beristirahatlah. Jika absen, harap telepon pusat olahraga sebelum kelas dimulai. Pendaftaran dapat dilakukan di meja resepsionis hingga 25 Juni. Kami menantikan untuk berenang bersama kalian semua.',
      },
    ],
    questions: [
      {
        questionJp: 'はじめておよぐひとのクラスはいつですか。',
        questionId: 'Kapan jadwal kelas untuk pemula?',
        options: [
          'すいようびときんようびのごご２じからです。',
          'どようびのあさ１０じからです。',
          'まいにちごご２じからです。',
          'かようびともくようびのあさ１０じからです。',
        ],
        optionsId: [
          'Rabu dan Jumat mulai pukul 2 siang.',
          'Sabtu mulai pukul 10 pagi.',
          'Setiap hari mulai pukul 2 siang.',
          'Selasa dan Kamis mulai pukul 10 pagi.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menyebutkan 「はじめておよぐひとのクラスは、かようびともくようびのあさ１０じからです」(kelas pemula Selasa dan Kamis pukul 10 pagi).',
      },
      {
        questionJp: 'どうしてすいえいようのめがねがあるといいですか。',
        questionId: 'Mengapa sebaiknya membawa kacamata renang?',
        options: [
          'プールがくらいからです。',
          'めをまもるためです。',
          'はやくおよげるからです。',
          'ぼうしがとれないためです。',
        ],
        optionsId: [
          'Karena kolamnya gelap.',
          'Untuk melindungi mata.',
          'Agar bisa berenang cepat.',
          'Agar topi tidak lepas.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyatakan 「めをまもるために、すいえいようのめがねもあるといいです」(untuk melindungi mata, sebaiknya ada kacamata renang).',
      },
      {
        questionJp: 'かぜでクラスをやすむときは、どうしますか。',
        questionId: 'Apa yang harus dilakukan jika absen kelas karena masuk angin?',
        options: [
          'つぎのひにうけつけへいきます。',
          'なにもしなくてもいいです。',
          'はじまるまえにスポーツセンターへでんわします。',
          'ともだちにかわりにおよいでもらいます。',
        ],
        optionsId: [
          'Pergi ke resepsionis keesokan harinya.',
          'Tidak perlu melakukan apa-apa.',
          'Menelepon pusat olahraga sebelum kelas dimulai.',
          'Meminta teman berenang menggantikan.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyebutkan 「やすむときは、はじまるまえにスポーツセンターへでんわしてください」(saat absen, telepon sebelum kelas dimulai).',
      },
    ],
  },
  {
    title: 'Akhir Pekan Merawat Adik yang Demam',
    titleJp: 'ねつがあるいもうとのおせわ',
    level: 'hard',
    paragraphs: [
      {
        jp: 'せんしゅうのどようび、りょうしんはしごとでとおいまちへいきました。うちにはわたしと、しょうがくせいのいもうとだけでした。ひるごろ、いもうとが「あたまがいたいよ、さむいよ」といいました。おでこをさわると、とてもあつかったです。ねつをはかったら３８ど５ぶあったので、わたしはすぐははにでんわしました。',
        id: 'Sabtu minggu lalu, orang tua saya pergi ke kota jauh untuk bekerja. Di rumah hanya ada saya dan adik perempuan saya yang masih SD. Sekitar siang hari, adik berkata, "Kepalaku sakit, dingin." Saat saya menyentuh dahinya, terasa sangat panas. Ketika mengukur suhu ternyata 38,5 derajat, jadi saya langsung menelepon ibu.',
      },
      {
        jp: 'ははは「うちにあるかぜぐすりをのませて、よくやすませてね。よるにはかえるよ」といいました。わたしはまず、いもうとにあたたかいやさいスープをつくりました。いもうとはすこしだけスープをのんで、くすりをのみました。それから、つめたいみずでタオルをしぼって、いもうとのかおとおでこをやさしくふきました。いもうとはあんしんして、すぐねむりました。',
        id: 'Ibu berkata, "Beri dia obat flu yang ada di rumah dan suruh istirahat ya. Ibu akan pulang malam hari." Pertama-tama saya membuatkan sup sayur hangat untuk adik. Adik minum sedikit sup lalu minum obat. Setelah itu, saya memeras handuk dengan air dingin lalu menyeka wajah dan dahi adik dengan lembut. Adik merasa tenang dan langsung tertidur.',
      },
      {
        jp: 'よる８じごろ、りょうしんがうちへかえってきました。そのころには、いもうとのねつは３７ど２ぶまでさがっていました。にちようびのあさ、いもうとはおなかがすいたといって、たまごとパンをたべました。そして、わたしに「おにいちゃん、きのうはありがとう」といいました。たいへんでしたが、いもうとがげんきになってとてもうれしかったです。',
        id: 'Sekitar pukul 8 malam, orang tua saya pulang ke rumah. Saat itu, demam adik sudah turun sampai 37,2 derajat. Minggu pagi, adik berkata lapar lalu makan telur dan roti. Lalu ia berkata kepada saya, "Kakak, terima kasih untuk kemarin." Meskipun melelahkan, saya sangat senang adik kembali sehat.',
      },
    ],
    questions: [
      {
        questionJp: 'どようびのひるごろ、いもうとはどうなりましたか。',
        questionId: 'Apa yang terjadi pada adik perempuan sekitar Sabtu siang?',
        options: [
          'あたまがいたくて、３８ど５ぶのねつがでました。',
          'おなかがいたくて、びょういんへいきました。',
          'こうえんでころんで、あしをけがしました。',
          'はがいたくて、なにもたべられませんでした。',
        ],
        optionsId: [
          'Kepalanya sakit dan mengalami demam 38,5 derajat.',
          'Perutnya sakit lalu pergi ke rumah sakit.',
          'Jatuh di taman dan kakinya terluka.',
          'Giginya sakit sehingga tidak bisa makan apa-apa.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan adik mengeluh sakit kepala dan kedinginan, dan setelah diukur demamnya 38,5 derajat.',
      },
      {
        questionJp: 'わたしはいもうとにどんなごはんをつくりましたか。',
        questionId: 'Makanan apa yang dibuatkan tokoh "saya" untuk adiknya?',
        options: [
          'たまごとパンです。',
          'つめたいジュースです。',
          'あたたかいやさいスープです。',
          'さかなとごはんです。',
        ],
        optionsId: [
          'Telur dan roti.',
          'Jus dingin.',
          'Sup sayur hangat.',
          'Ikan dan nasi.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan 「わたしはまず、いもうとにあたたかいやさいスープをつくりました」(pertama membuatkan sup sayur hangat untuk adik).',
      },
      {
        questionJp: 'りょうしんがかえってきたとき、いもうとのねつはなんどでしたか。',
        questionId: 'Berapa suhu demam adik ketika orang tua pulang?',
        options: [
          '３８ど５ぶです。',
          '３８どです。',
          '３６どです。',
          '３７ど２ぶです。',
        ],
        optionsId: [
          '38,5 derajat.',
          '38 derajat.',
          '36 derajat.',
          '37,2 derajat.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyatakan saat orang tua pulang pukul 8 malam, demam adik sudah turun menjadi 37,2 derajat.',
      },
    ],
  },
  {
    title: 'Menjaga Kesehatan Mata dan Telinga',
    titleJp: 'めとみみのけんこう',
    level: 'hard',
    paragraphs: [
      {
        jp: 'せんげつ、わたしはよるおそくまでまいにちスマートフォンをみていました。くらいへやでどうがをみたり、おおきいおとでおんがくをきいたりしていました。あるあさ、めがとてもいたくて、あかくみえました。みみもすこしへんにかんじたので、しんぱいになりました。それで、ごごにちかくのびょういんへいきました。',
        id: 'Bulan lalu, setiap hari saya melihat ponsel pintar sampai larut malam. Saya menonton video di kamar gelap dan mendengarkan musik dengan suara keras. Suatu pagi, mata saya sangat sakit dan terlihat merah. Telinga saya juga terasa sedikit aneh sehingga saya khawatir. Karena itu, pada sore hari saya pergi ke rumah sakit terdekat.',
      },
      {
        jp: 'いしゃはわたしのめとみみをていねいにみました。そして、「めとみみがとてもつかれていますよ」といいました。いしゃはめぐすりをだして、「くらいところでスマートフォンをみないでください。おんがくのおともちいさくしてください」とちゅういしました。わたしはまいにちのせいかつをかえなければいけないとおもいました。',
        id: 'Dokter memeriksa mata dan telinga saya dengan teliti. Lalu beliau berkata, "Mata dan telingamu sangat lelah lho." Dokter memberikan obat tetes mata dan mengingatkan, "Jangan melihat ponsel di tempat gelap. Kecilkan juga suara musiknya." Saya berpikir bahwa saya harus mengubah kebiasaan hidup sehari-hari.',
      },
      {
        jp: 'そのひから、わたしはあたらしいやくそくをじぶんできめました。よる１０じからはスマートフォンをつかわないで、ほんをよんだりゆっくりやすんだりします。パソコンをつかうときは、１じかんに１かい、まどからとおくのきをみてめをやすめます。おんがくをきくときも、みみにやさしいちいさいおとにしています。いまはめもみみもげんきになりました。',
        id: 'Sejak hari itu, saya menetapkan aturan baru untuk diri sendiri. Mulai jam 10 malam saya tidak memakai ponsel, melainkan membaca buku atau beristirahat dengan santai. Ketika memakai komputer, sekali setiap jam saya melihat pohon di kejauhan dari jendela untuk mengistirahatkan mata. Saat mendengarkan musik pun saya menggunakan volume kecil yang ramah bagi telinga. Sekarang mata dan telinga saya sudah sehat kembali.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてわたしはびょういんへいきましたか。',
        questionId: 'Mengapa tokoh "saya" pergi ke rumah sakit?',
        options: [
          'あたまがいたくてねつがでたからです。',
          'めがいたくてあかく、みみもへんだったからです。',
          'かぜをひいてせきがとまらなかったからです。',
          'めがねをあたらしくつくりたかったからです。',
        ],
        optionsId: [
          'Karena sakit kepala dan demam.',
          'Karena mata sakit dan merah, serta telinga terasa aneh.',
          'Karena masuk angin dan batuk tidak berhenti.',
          'Karena ingin membuat kacamata baru.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menjelaskan matanya sangat sakit dan merah, serta telinganya terasa sedikit aneh sehingga ia khawatir dan pergi ke rumah sakit.',
      },
      {
        questionJp: 'いしゃはわたしにどんなちゅういをしましたか。',
        questionId: 'Peringatan apa yang diberikan dokter kepada tokoh "saya"?',
        options: [
          'くらいところでスマートフォンをみないで、おんがくのおとをちいさくすることです。',
          'まいにち２じかんあるくことです。',
          'よる１２じまでねないことです。',
          'めがねをかけないでほんをよむことです。',
        ],
        optionsId: [
          'Jangan melihat ponsel di tempat gelap dan kecilkan volume musik.',
          'Berjalan kaki 2 jam setiap hari.',
          'Tidak tidur sampai jam 12 malam.',
          'Membaca buku tanpa memakai kacamata.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menyebutkan dokter memperingatkan agar tidak melihat ponsel di tempat gelap dan mengecilkan suara musik.',
      },
      {
        questionJp: 'いま、パソコンをつかうとき、わたしはどうしていますか。',
        questionId: 'Sekarang, apa yang dilakukan tokoh "saya" ketika memakai komputer?',
        options: [
          'おおきいおとでおんがくをききます。',
          'へやをくらくしてつかいます。',
          '１じかんに１かい、とおくのきをみてめをやすめます。',
          '１０ぷんごとにシャワーをあびます。',
        ],
        optionsId: [
          'Mendengarkan musik dengan suara keras.',
          'Memakainya sambil menggelapkan kamar.',
          'Sekali setiap jam melihat pohon di kejauhan untuk mengistirahatkan mata.',
          'Mandi pancuran setiap 10 menit.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyatakan 「パソコンをつかうときは、１じかんに１かい、まどからとおくのきをみてめをやすめます」(sekali sejam melihat pohon jauh dari jendela).',
      },
    ],
  },
  {
    title: 'Aturan Klinik Kesehatan Lingkungan',
    titleJp: 'まちのクリニックのごあんない',
    level: 'hard',
    paragraphs: [
      {
        jp: 'さくらクリニックのごあんないです。あいているじかんは、げつようび、かようび、もくようび、きんようびのあさ９じから１２じまでと、ごご３じから６じまでです。どようびはあさ９じから１２じまでだけあいています。すいようびとにちようびはおやすみです。はじめてくるひとは、おわる３０ぷんまえまでにうけつけへきてください。',
        id: 'Informasi Klinik Sakura. Jam buka adalah hari Senin, Selasa, Kamis, dan Jumat pukul 9 sampai 12 pagi, serta pukul 3 sampai 6 sore. Hari Sabtu hanya buka dari pukul 9 sampai 12 pagi. Hari Rabu dan Minggu tutup. Bagi pasien baru, harap datang ke resepsionis paling lambat 30 menit sebelum tutup.',
      },
      {
        jp: 'クリニックへくるときは、かならずほけんしょうをもってきてください。くすりのてちょうがあるひとは、それもみせてください。せきやはなみずがでているひとは、なかに入るときにマスクをしてください。うけつけのまえに、てをきれいにするえきがおいてあります。まずてをきれいにしてから、いすにすわってまってください。',
        id: 'Saat datang ke klinik, pastikan membawa kartu asuransi kesehatan. Bagi yang memiliki buku catatan obat, harap tunjukkan juga. Pasien yang sedang batuk atau pilek harap memakai masker saat masuk ke dalam. Di depan resepsionis tersedia cairan pembersih tangan. Bersihkan tangan terlebih dahulu sebelum duduk menunggu di kursi.',
      },
      {
        jp: '３８どいじょうのねつがあるひとは、くるまえにクリニックへでんわしてください。ほかのひとにうつらないように、べつのへやでまっていただきます。おなかがとてもいたいときや、あたまがひどくいたいときは、すぐうけつけのひとにつたえてください。くるまでくるひとは、クリニックのうらのちゅうしゃじょうをつかってください。みなさんのけんこうをまもるために、きょうりょくをおねがいします。',
        id: 'Pasien dengan demam 38 derajat atau lebih harap menelepon klinik sebelum datang. Agar tidak menular ke orang lain, Anda akan diminta menunggu di ruangan terpisah. Jika perut sangat sakit atau kepala sakit parah, segera beri tahu petugas resepsionis. Bagi yang datang naik mobil, gunakan tempat parkir di belakang klinik. Kami mohon kerja samanya demi menjaga kesehatan semua orang.',
      },
    ],
    questions: [
      {
        questionJp: 'さくらクリニックのおやすみはなんようびですか。',
        questionId: 'Hari apa saja Klinik Sakura tutup?',
        options: [
          'どようびとにちようびです。',
          'げつようびとすいようびです。',
          'もくようびとにちようびです。',
          'すいようびとにちようびです。',
        ],
        optionsId: [
          'Sabtu dan Minggu.',
          'Senin dan Rabu.',
          'Kamis dan Minggu.',
          'Rabu dan Minggu.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menyebutkan 「すいようびとにちようびはおやすみです」(hari Rabu dan Minggu tutup).',
      },
      {
        questionJp: 'せきやはなみずがでているひとは、なかに入るときになにをしますか。',
        questionId: 'Apa yang harus dilakukan pasien yang batuk atau pilek saat masuk ke klinik?',
        options: [
          'うらのちゅうしゃじょうでまちます。',
          'マスクをして、てをきれいにします。',
          'ほけんしょうをださないで入ります。',
          'すぐいしゃのへやへはしります。',
        ],
        optionsId: [
          'Menunggu di tempat parkir belakang.',
          'Memakai masker dan membersihkan tangan.',
          'Masuk tanpa menunjukkan kartu asuransi.',
          'Langsung berlari ke ruang dokter.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyebutkan pasien yang batuk atau pilek harus memakai masker dan membersihkan tangan sebelum duduk menunggu.',
      },
      {
        questionJp: '３８どいじょうのねつがあるひとは、どうしますか。',
        questionId: 'Apa yang harus dilakukan pasien yang demam 38 derajat atau lebih?',
        options: [
          'くるまえにでんわして、べつのへやでまちます。',
          'どようびのあさだけきます。',
          'うけつけのまえのいすにすわります。',
          'くすりだけもらってすぐかえります。',
        ],
        optionsId: [
          'Menelepon sebelum datang dan menunggu di ruangan terpisah.',
          'Hanya datang pada Sabtu pagi.',
          'Duduk di kursi depan resepsionis.',
          'Hanya mengambil obat lalu langsung pulang.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menjelaskan pasien dengan demam 38 derajat atau lebih diminta menelepon sebelum datang dan menunggu di ruangan terpisah.',
      },
    ],
  },
  {
    title: 'Mandi Air Hangat di Pemandian Umum',
    titleJp: 'おんせんでのしゅうまつ',
    level: 'hard',
    paragraphs: [
      {
        jp: 'こんしゅうはしごとがとてもいそがしかったです。まいにちあさからよるまでたくさんあるいたので、あしもからだもつかれました。それで、どようびにともだちとやまのちかくのおんせんへいきました。でんしゃとバスで１じかんはんくらいかかりました。やまのくうきはすずしくて、とてもきもちがよかったです。',
        id: 'Minggu ini pekerjaan sangat sibuk. Karena setiap hari berjalan banyak dari pagi sampai malam, kaki dan badan saya lelah. Karena itu, pada hari Sabtu saya pergi ke pemandian air panas dekat gunung bersama teman. Perjalanannya memakan waktu sekitar satu setengah jam dengan kereta dan bus. Udara gunung sejuk dan sangat menyegarkan.',
      },
      {
        jp: 'おんせんについてから、まずへやですこしおちゃをのみました。それから、おおきなおふろへいきました。おゆに入るまえに、からだとかお、あしをきれいにあらいました。あたたかいおゆにゆっくり入ると、あしのつかれがだんだんなくなりました。そとのきをみながらおんせんに入るのは、ほんとうにさいこうでした。',
        id: 'Setelah tiba di pemandian air panas, pertama-tama kami minum teh sebentar di kamar. Setelah itu, kami pergi ke pemandian besar. Sebelum masuk ke air panas, saya mencuci tubuh, wajah, dan kaki dengan bersih. Ketika berendam perlahan di air hangat, rasa lelah di kaki perlahan menghilang. Berendam di air panas sambil melihat pepohonan di luar benar-benar luar biasa.',
      },
      {
        jp: 'おふろからでたあと、つめたいみずをたくさんのみました。ばんごはんは、あたたかいさかなとやさいのりょうりをたべました。そのよるはからだがぽかぽかして、すぐふかくねむれました。にちようびのあさおきると、からだのかるさにおどろきました。またつかれたときは、このおんせんへきたいです。',
        id: 'Setelah keluar dari pemandian, saya minum banyak air dingin. Untuk makan malam, saya makan masakan ikan hangat dan sayuran. Malam itu tubuh terasa hangat dan saya langsung tertidur lelap. Saat bangun di Minggu pagi, saya terkejut betapa ringannya tubuh saya. Kalau lelah lagi, saya ingin datang ke pemandian air panas ini lagi.',
      },
    ],
    questions: [
      {
        questionJp: 'どうしてわたしはおんせんへいきましたか。',
        questionId: 'Mengapa tokoh "saya" pergi ke pemandian air panas?',
        options: [
          'かぜをひいてねつがあったからです。',
          'ともだちのたんじょうびだったからです。',
          'しごとがいそがしくて、あしもからだもつかれたからです。',
          'やまをのぼりたかったからです。',
        ],
        optionsId: [
          'Karena masuk angin dan demam.',
          'Karena ulang tahun teman.',
          'Karena pekerjaan sibuk sehingga kaki dan badan lelah.',
          'Karena ingin mendaki gunung.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menjelaskan minggu itu pekerjaan sangat sibuk dan ia banyak berjalan sehingga kaki dan tubuhnya lelah.',
      },
      {
        questionJp: 'おんせんについてから、まずなにをしましたか。',
        questionId: 'Apa yang pertama dilakukan setelah tiba di pemandian air panas?',
        options: [
          'すぐおゆに入りました。',
          'ばんごはんをたべました。',
          'そとをさんぽしました。',
          'へやですこしおちゃをのみました。',
        ],
        optionsId: [
          'Langsung masuk ke air panas.',
          'Makan malam.',
          'Berjalan-jalan di luar.',
          'Minum teh sebentar di kamar.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyebutkan 「おんせんについてから、まずへやですこしおちゃをのみました」(setelah tiba, pertama minum teh sebentar di kamar).',
      },
      {
        questionJp: 'おふろからでたあと、わたしはどうなりましたか。',
        questionId: 'Bagaimana kondisi tokoh "saya" setelah mandi air panas?',
        options: [
          'あしがもっといたくなりました。',
          'よくねむれて、つぎのあさからだがかるくなりました。',
          'おなかがすいてねられませんでした。',
          'やまのくうきでかぜをひきました。',
        ],
        optionsId: [
          'Kakinya menjadi semakin sakit.',
          'Tidur nyenyak dan keesokan paginya tubuh terasa ringan.',
          'Lapar sehingga tidak bisa tidur.',
          'Masuk angin karena udara gunung.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyatakan ia tidur sangat nyenyak dan pada Minggu pagi terkejut karena tubuhnya terasa ringan.',
      },
    ],
  },
  {
    title: 'Kebiasaan Baik Sebelum Tidur',
    titleJp: 'ねるまえのいいしゅうかん',
    level: 'hard',
    paragraphs: [
      {
        jp: 'まえのわたしは、よるのせいかつがよくありませんでした。つかれたひは、はをみがかないでそのままねてしまうこともありました。そのせいで、きょねんははがいたくなって、なんかいもはいしゃへいきました。それに、いつもよるおそくまでおきていたので、かぜもよくひきました。ことしから、ねるまえのいいしゅうかんをつくることにしました。',
        id: 'Saya yang dulu memiliki kebiasaan malam yang kurang baik. Pada hari yang melelahkan, kadang saya langsung tidur begitu saja tanpa menggosok gigi. Gara-gara itu, tahun lalu gigi saya sakit dan harus pergi ke dokter gigi berkali-kali. Selain itu, karena selalu begadang sampai larut malam, saya juga sering masuk angin. Mulai tahun ini, saya memutuskan membangun kebiasaan baik sebelum tidur.',
      },
      {
        jp: 'いまは、まいばん９じごろにあたたかいおふろに入ります。からだをきれいにあらって、かおやてのよごれもしっかりおとします。おふろからでたら、あたたかいぎゅうにゅうを一ぱいのんで、すこしゆっくりします。そのあと、かならず３ぷんかけてていねいにはをみがきます。とくにうしろのはもわすれないようにあらっています。',
        id: 'Sekarang, setiap malam sekitar jam 9 saya mandi air hangat. Saya mencuci tubuh dengan bersih dan membersihkan kotoran di wajah dan tangan dengan saksama. Setelah keluar dari kamar mandi, saya minum segelas susu hangat lalu bersantai sebentar. Setelah itu, saya selalu menggosok gigi dengan teliti selama 3 menit. Khususnya gigi bagian belakang juga saya bersihkan agar tidak terlewat.',
      },
      {
        jp: 'そして、まいばん１１じにはでんきをけしてねます。７じかんくらいねるので、あさ６じにめがさめます。このしゅうかんをはじめてから、ことしはいちどもはがいたくなっていません。かぜもひかなくなって、まいにちげんきにがっこうへいっています。ちいさなしゅうかんですが、からだをまもるためにとてもだいじだとおもいます。',
        id: 'Lalu, setiap malam pukul 11 saya mematikan lampu dan tidur. Karena tidur sekitar 7 jam, saya terbangun pukul 6 pagi. Sejak memulai kebiasaan ini, tahun ini gigi saya belum pernah sakit sekali pun. Saya juga tidak lagi masuk angin dan pergi ke sekolah dengan sehat setiap hari. Ini kebiasaan kecil, tetapi saya rasa sangat penting untuk menjaga tubuh.',
      },
    ],
    questions: [
      {
        questionJp: 'きょねん、どうしてわたしはなんかいもはいしゃへいきましたか。',
        questionId: 'Mengapa tahun lalu tokoh "saya" pergi ke dokter gigi berkali-kali?',
        options: [
          'はをみがかないでねることがあって、はがいたくなったからです。',
          'あまいものをまいにちたべたからです。',
          'はをみがくときにいためたからです。',
          'かぜぐすりをのんだからです。',
        ],
        optionsId: [
          'Karena kadang tidur tanpa menggosok gigi sehingga giginya sakit.',
          'Karena makan makanan manis setiap hari.',
          'Karena melukai gigi saat menggosoknya.',
          'Karena minum obat flu.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan ia kadang langsung tidur tanpa menggosok gigi sehingga tahun lalu giginya sakit dan harus ke dokter gigi berkali-kali.',
      },
      {
        questionJp: 'いま、わたしはおふろからでたあと、なにをしますか。',
        questionId: 'Sekarang, apa yang dilakukan tokoh "saya" setelah keluar dari kamar mandi?',
        options: [
          'すぐでんきをけしてねます。',
          'あたたかいぎゅうにゅうをのんで、３ぷんはをみがきます。',
          'つめたいみずをのんで、べんきょうします。',
          'かおをあらってから、おかしをたべます。',
        ],
        optionsId: [
          'Langsung mematikan lampu dan tidur.',
          'Minum susu hangat lalu menggosok gigi selama 3 menit.',
          'Minum air dingin lalu belajar.',
          'Mencuci wajah lalu makan camilan.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menjelaskan setelah mandi ia minum segelas susu hangat, bersantai sebentar, lalu menggosok gigi dengan teliti selama 3 menit.',
      },
      {
        questionJp: 'あたらしいしゅうかんをはじめて、どうなりましたか。',
        questionId: 'Apa hasil setelah memulai kebiasaan baru tersebut?',
        options: [
          'よるあまりねられなくなりました。',
          'あさ７じにおきるようになりました。',
          'はがいたくなくなりましたが、かぜはよくひきます。',
          'はがいたくならず、かぜもひかなくなりました。',
        ],
        optionsId: [
          'Menjadi sulit tidur di malam hari.',
          'Menjadi bangun pukul 7 pagi.',
          'Gigi tidak sakit lagi, tetapi masih sering masuk angin.',
          'Gigi tidak sakit dan tidak lagi masuk angin.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyatakan tahun ini giginya belum pernah sakit sekali pun dan ia juga tidak lagi masuk angin.',
      },
    ],
  },
  {
    title: 'Pengumuman Lomba Jalan Sehat Kota',
    titleJp: 'まちのウォーキングたいかい',
    level: 'hard',
    paragraphs: [
      {
        jp: 'まちのみなさんへ。こんげつのさいごのにちようびに、たのしいウォーキングたいかいをひらきます。あつまるばしょはえきのちかくのちゅうおうこうえんで、じかんはあさ８じです。コースはかわのちかくをあるく５キロのみちです。こどもからおとしよりまで、だれでもさんかできます。',
        id: 'Kepada warga kota. Pada hari Minggu terakhir bulan ini, kami akan mengadakan acara jalan sehat yang menyenangkan. Tempat berkumpul adalah Taman Pusat dekat stasiun pada pukul 8 pagi. Rutenya adalah jalan sepanjang 5 km di dekat sungai. Dari anak-anak hingga lansia, siapa saja boleh ikut.',
      },
      {
        jp: 'さんかするひとは、あるきやすいくつをはいて、ぼうしをかぶってきてください。あせをふくタオルと、のみものもわすれずにもってきてください。あるきはじめるまえに、みんなで５ふんくらいあしとこしをのばすたいそうをします。とちゅうにやすむばしょがふたつありますから、みずをのんでやすんでください。はやさをきそうたいかいではないので、じぶんのペースであるきましょう。',
        id: 'Peserta harap memakai sepatu yang nyaman untuk berjalan dan memakai topi. Jangan lupa membawa handuk untuk menyeka keringat dan minuman. Sebelum mulai berjalan, semua peserta akan melakukan pemanasan peregangan kaki dan pinggang sekitar 5 menit. Di tengah jalan ada dua tempat istirahat, jadi minumlah air dan beristirahatlah. Karena ini bukan lomba adu cepat, mari berjalan sesuai kecepatan masing-masing.',
      },
      {
        jp: 'もしとちゅうであしがいたくなったり、あたまがいたくなったりしたら、すぐあるくのをやめてください。みちにはみどりのふくをきたスタッフがいますから、そのひとにいってください。つよいあめがふるひは、たいかいはちゅうしになります。ちゅうしのときは、あさ６じ半にまちのホームページでおしらせします。みんなでげんきにまちをあるきましょう。',
        id: 'Jika di tengah jalan kaki terasa sakit atau kepala terasa sakit, segera berhenti berjalan. Di sepanjang jalan ada staf yang memakai baju hijau, jadi beri tahu mereka. Jika turun hujan deras, acara akan dibatalkan. Jika dibatalkan, akan diumumkan di situs web kota pukul 6.30 pagi. Mari berjalan bersama dengan penuh semangat mengelilingi kota.',
      },
    ],
    questions: [
      {
        questionJp: 'ウォーキングたいかいはどこからスタートしますか。',
        questionId: 'Dari mana acara jalan sehat ini dimulai?',
        options: [
          'かわのちかくのがっこうです。',
          'スポーツセンターです。',
          'えきのちかくのちゅうおうこうえんです。',
          'まちのびょういんのまえです。',
        ],
        optionsId: [
          'Sekolah dekat sungai.',
          'Pusat olahraga.',
          'Taman Pusat dekat stasiun.',
          'Depan rumah sakit kota.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menyebutkan 「あつまるばしょはえきのちかくのちゅうおうこうえんで、じかんはあさ８じです」(berkumpul di Taman Pusat dekat stasiun pukul 8 pagi).',
      },
      {
        questionJp: 'とちゅうであたまがいたくなったら、どうしますか。',
        questionId: 'Apa yang harus dilakukan jika kepala terasa sakit di tengah jalan?',
        options: [
          'すぐあるくのをやめて、みどりのふくのスタッフにいいます。',
          'みずをのんで、もっとはやくあるきます。',
          'だれにもいわないで、うちへかえります。',
          'やすむばしょまでがんばってはしります。',
        ],
        optionsId: [
          'Segera berhenti berjalan dan memberi tahu staf berbaju hijau.',
          'Minum air lalu berjalan lebih cepat.',
          'Pulang ke rumah tanpa memberi tahu siapa pun.',
          'Berlari sekuat tenaga sampai tempat istirahat.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menginstruksikan untuk segera berhenti berjalan dan memberi tahu staf yang memakai baju hijau.',
      },
      {
        questionJp: 'つよいあめがふるとき、どうやってちゅうしをしりますか。',
        questionId: 'Bagaimana cara mengetahui pembatalan saat turun hujan deras?',
        options: [
          'あさ８じにこうえんへいってききます。',
          'あさ６じ半にまちのホームページをみます。',
          'スタッフからでんわがきます。',
          'まえのひのよるにテレビをみます。',
        ],
        optionsId: [
          'Pergi ke taman jam 8 pagi untuk bertanya.',
          'Melihat situs web kota pada pukul 6.30 pagi.',
          'Akan ada telepon dari staf.',
          'Menonton TV pada malam sebelumnya.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyebutkan 「ちゅうしのときは、あさ６じ半にまちのホームページでおしらせします」(diumumkan di situs web kota pukul 6.30 pagi).',
      },
    ],
  },
  {
    title: 'Persiapan Lomba Lari Bulan Depan',
    titleJp: 'らいげつのマラソンたいかいのじゅんび',
    level: 'hard',
    paragraphs: [
      {
        jp: 'らいげつのにちようびに、まちで５キロのマラソンたいかいがあります。わたしははじめてさんかすることにしました。きょねん、ともだちがたのしそうにはしっているのをみて、わたしもやってみたいとおもったからです。さいごまであるかないではしりきるのが、わたしのたいせつなもくひょうです。いま、まいしゅういっしょうけんめいれんしゅうしています。',
        id: 'Hari Minggu bulan depan, akan ada lomba lari maraton 5 km di kota. Saya memutuskan untuk ikut serta untuk pertama kalinya. Itu karena tahun lalu saya melihat teman berlari dengan gembira sehingga saya juga ingin mencobanya. Berlari sampai akhir tanpa berjalan adalah tujuan penting saya. Sekarang saya berlatih dengan sungguh-sungguh setiap minggu.',
      },
      {
        jp: 'へいじつはかようびともくようびのゆうがた、こうえんを３キロくらいはしります。まいにちはしるとあしがいたくなるので、ほかのひはやすみます。どようびには市民プールへいって、３０ぷんゆっくりおよぎます。およぐとてやあし、からだぜんたいのれんしゅうになるからです。れんしゅうのあとは、かならずあたたかいおふろに入ってあしをもみます。',
        id: 'Pada hari kerja, Selasa dan Kamis sore, saya berlari sekitar 3 km di taman. Karena kaki akan sakit jika berlari setiap hari, pada hari lainnya saya beristirahat. Pada hari Sabtu saya pergi ke kolam renang umum dan berenang pelan selama 30 menit. Itu karena berenang melatih tangan, kaki, dan seluruh tubuh. Setelah berlatih, saya selalu mandi air hangat dan memijat kaki.',
      },
      {
        jp: 'うんどうだけではなく、たべものとねむるじかんにもきをつけています。にくやたまご、やさいをバランスよくたべて、あまいものはすこしだけにしました。たいかいのまえにかぜをひくとさんかできないので、そとからかえったらすぐてをあらっています。よるもはやくねて、からだのちょうしをととのえています。らいげつのたいかいがとてもたのしみです。',
        id: 'Bukan hanya olahraga, saya juga memperhatikan makanan dan waktu tidur. Saya makan daging, telur, dan sayuran secara seimbang, serta mengurangi makanan manis menjadi sedikit saja. Karena jika masuk angin sebelum lomba saya tidak bisa ikut, setelah pulang dari luar saya langsung mencuci tangan. Malam hari pun saya tidur lebih awal untuk menjaga kondisi tubuh. Saya sangat menantikan lomba bulan depan.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしのたいかいのたいせつなもくひょうはなんですか。',
        questionId: 'Apa tujuan penting tokoh "saya" dalam lomba tersebut?',
        options: [
          'いちばんにはしることです。',
          'ともだちよりはやくなることです。',
          '３キロだけはしることです。',
          'さいごまであるかないではしりきることです。',
        ],
        optionsId: [
          'Menjadi juara pertama.',
          'Menjadi lebih cepat daripada teman.',
          'Hanya berlari sejauh 3 km.',
          'Berlari sampai garis akhir tanpa berjalan.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menyebutkan 「さいごまであるかないではしりきるのが、わたしのたいせつなもくひょうです」(berlari sampai selesai tanpa berjalan).',
      },
      {
        questionJp: 'どうしてどようびにプールでおよぎますか。',
        questionId: 'Mengapa ia berenang di kolam renang pada hari Sabtu?',
        options: [
          'こうえんがしまっているからです。',
          'ともだちがプールではたらいているからです。',
          'てやあし、からだぜんたいのれんしゅうになるからです。',
          'あついひにおふろに入りたくないからです。',
        ],
        optionsId: [
          'Karena tamannya tutup.',
          'Karena temannya bekerja di kolam renang.',
          'Karena melatih tangan, kaki, dan seluruh tubuh.',
          'Karena tidak ingin mandi air hangat di hari panas.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyatakan 「およぐとてやあし、からだぜんたいのれんしゅうになるからです」(karena berenang menjadi latihan tangan, kaki, dan seluruh tubuh).',
      },
      {
        questionJp: 'かぜをひかないように、わたしはなにをしていますか。',
        questionId: 'Apa yang dilakukan tokoh "saya" agar tidak masuk angin?',
        options: [
          'そとからかえったらすぐてをあらって、よるははやくねます。',
          'まいにちかぜぐすりをのみます。',
          'どようびはどこへもいきません。',
          'つめたいシャワーをあびます。',
        ],
        optionsId: [
          'Langsung mencuci tangan sepulang dari luar dan tidur lebih awal di malam hari.',
          'Minum obat flu setiap hari.',
          'Tidak pergi ke mana pun pada hari Sabtu.',
          'Mandi pancuran air dingin.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyebutkan ia langsung mencuci tangan setelah pulang dari luar dan tidur lebih awal untuk menjaga kondisi tubuh agar tidak masuk angin.',
      },
    ],
  },
];
