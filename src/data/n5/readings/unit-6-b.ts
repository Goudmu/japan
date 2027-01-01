import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_6_B: QuizReadingRaw[] = [
  {
    title: 'Kereta atau Bus ke Bandara?',
    titleJp: 'くうこうまで でんしゃと バス、どちらが いいか',
    level: 'medium',
    paragraphs: [
      {
        jp: 'らいしゅうの にちようびに、ともだちの たなかさんと ほっかいどうへ りょこうに いきます。あさ はちじの ひこうきに のりますから、しちじまでに くうこうへ つかなければ なりません。きのう、たなかさんと くうこうまでの いきかたを そうだんしました。えきから でんしゃに のるか、ホテルの まえから バスに のるか まよいました。ふたりとも おおきい にもつが あります。',
        id: 'Hari Minggu minggu depan, saya akan pergi berwisata ke Hokkaido bersama teman saya, Tanaka. Karena kami naik pesawat pukul delapan pagi, kami harus tiba di bandara sebelum pukul tujuh. Kemarin, saya dan Tanaka berdiskusi tentang cara pergi ke bandara. Kami bingung apakah naik kereta dari stasiun atau naik bus dari depan hotel. Kami berdua membawa barang bawaan yang besar.',
      },
      {
        jp: 'でんしゃは やすくて はやいです。えきから くうこうまで よんじゅっぷん ぐらいで つきます。でも、とちゅうで いっかい のりかえなければ なりません。おおきい にもつを もって かいだんを のぼるのは すこし たいへんです。それに、あさの でんしゃは ひとが おおいかもしれません。',
        id: 'Kereta murah dan cepat. Dari stasiun ke bandara tiba dalam sekitar empat puluh menit. Tetapi, di tengah jalan kami harus transit satu kali. Naik tangga sambil membawa barang bawaan yang besar agak merepotkan. Selain itu, kereta pagi mungkin banyak penumpangnya.',
      },
      {
        jp: 'バスは でんしゃより すこし たかくて、ごじゅっぷん ぐらい かかります。しかし、のりかえが ありませんから、とても べんりです。バスの したに おおきい にもつを いれることも できます。わたしたちは ゆっくり すわって いきたいので、バスに のることに しました。あした、えきの まえの きっぷうりばで バスの きっぷを かいます。',
        id: 'Bus sedikit lebih mahal daripada kereta dan memakan waktu sekitar lima puluh menit. Namun, karena tidak ada transit, bus sangat praktis. Kami juga bisa menaruh barang bawaan besar di bagian bawah bus. Karena kami ingin pergi sambil duduk santai, kami memutuskan untuk naik bus. Besok, kami akan membeli tiket bus di loket tiket di depan stasiun.',
      },
    ],
    questions: [
      {
        questionJp: 'ふたりは なんじまでに くうこうへ つかなければ なりませんか。',
        questionId: 'Pukul berapa paling lambat mereka berdua harus tiba di bandara?',
        options: ['あさ ろくじまで', 'あさ しちじまで', 'あさ はちじまで', 'あさ くじまで'],
        optionsId: ['Sebelum jam 6 pagi', 'Sebelum jam 7 pagi', 'Sebelum jam 8 pagi', 'Sebelum jam 9 pagi'],
        answerIdx: 1,
        exp: 'Di paragraf pertama disebutkan bahwa pesawat berangkat jam 8 pagi sehingga mereka harus tiba di bandara sebelum jam 7 (しちじまでに くうこうへ つかなければ なりません).',
      },
      {
        questionJp: 'でんしゃで いくときの もんだいは なんですか。',
        questionId: 'Apa masalahnya jika pergi dengan kereta?',
        options: [
          'ねだんが とても たかいです',
          'じかんが いちじかん いじょう かかります',
          'のりかえが あって にもつを もつのが たいへんです',
          'えきが ホテルから とても とおいです',
        ],
        optionsId: [
          'Harganya sangat mahal',
          'Waktunya lebih dari satu jam',
          'Ada transit dan repot membawa barang bawaan',
          'Stasiunnya sangat jauh dari hotel',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menjelaskan bahwa naik kereta harus transit sekali dan naik tangga sambil membawa barang besar agak merepotkan.',
      },
      {
        questionJp: 'ふたりは どうやって くうこうへ いきますか。',
        questionId: 'Dengan apa mereka berdua pergi ke bandara?',
        options: ['バスで いきます', 'でんしゃで いきます', 'タクシーで いきます', 'じてんしゃで いきます'],
        optionsId: ['Pergi dengan bus', 'Pergi dengan kereta', 'Pergi dengan taksi', 'Pergi dengan sepeda'],
        answerIdx: 0,
        exp: 'Di paragraf ketiga disebutkan bahwa mereka memutuskan naik bus (バスに のることに しました) karena tidak perlu transit dan bisa duduk santai.',
      },
    ],
  },
  {
    title: 'Email Petunjuk Jalan ke Hotel',
    titleJp: 'ホテルまでの みちあんないメール',
    level: 'medium',
    paragraphs: [
      {
        jp: 'アンディさん、こんにちは。あした とうきょうへ きますね。えきから ホテルまでの みちを メールで おしえます。ホテルは えきの ひがしぐちから あるいて じゅっぷん ぐらいの ところに あります。ちずも いっしょに おくりますから、みてください。',
        id: 'Halo Andi. Besok kamu datang ke Tokyo, ya. Saya akan memberi tahu jalan dari stasiun ke hotel lewat email. Hotelnya berada di tempat sekitar sepuluh menit berjalan kaki dari pintu keluar timur stasiun. Saya juga mengirimkan peta bersama email ini, jadi silakan dilihat.',
      },
      {
        jp: 'まず、えきの ひがしぐちを でて、まっすぐ みなみへ あるいて ください。ごふん ぐらい あるくと、おおきい こうさてんが あります。その こうさてんを ひだりに まがって ください。みぎがわに おおきい ぎんこうと ゆうびんきょくが あります。ゆうびんきょくの まえに バスていが あります。',
        id: 'Pertama, keluarlah dari pintu keluar timur stasiun, lalu berjalan lurus ke arah selatan. Setelah berjalan sekitar lima menit, ada persimpangan besar. Beloklah ke kiri di persimpangan itu. Di sebelah kanan ada bank besar dan kantor pos. Di depan kantor pos ada halte bus.',
      },
      {
        jp: 'その バスていから すこし あるくと、しろい たてものが みえます。それが アンディさんの ホテルです。ホテルの となりには ちいさい コンビニが ありますから、すぐ わかります。もし みちが わからなくなったら、こうさてんの ちかくの こうばんで きいて ください。では、あした ホテルの ロビーで まって います。',
        id: 'Setelah berjalan sedikit dari halte bus itu, akan terlihat bangunan putih. Itulah hotel milik Andi. Karena di sebelah hotel ada minimarket kecil, kamu akan langsung tahu. Jika kamu tersesat, silakan bertanya di pos polisi dekat persimpangan. Kalau begitu, besok saya menunggu di lobi hotel.',
      },
    ],
    questions: [
      {
        questionJp: 'えきの どの でぐちから でますか。',
        questionId: 'Keluar dari pintu keluar stasiun yang mana?',
        options: ['きたぐち', 'みなみぐち', 'にしぐち', 'ひがしぐち'],
        optionsId: ['Pintu keluar utara', 'Pintu keluar selatan', 'Pintu keluar barat', 'Pintu keluar timur'],
        answerIdx: 3,
        exp: 'Di paragraf pertama dan kedua dijelaskan untuk keluar dari pintu keluar timur (ひがしぐち).',
      },
      {
        questionJp: 'おおきい こうさてんで どちらへ まがりますか。',
        questionId: 'Di persimpangan besar belok ke arah mana?',
        options: ['ひだりに まがります', 'みぎに まがります', 'まっすぐ いきます', 'うしろへ もどります'],
        optionsId: ['Belok ke kiri', 'Belok ke kanan', 'Jalan lurus', 'Kembali ke belakang'],
        answerIdx: 0,
        exp: 'Paragraf kedua menyebutkan untuk belok ke kiri di persimpangan besar (その こうさてんを ひだりに まがって ください).',
      },
      {
        questionJp: 'ホテルの となりに なにが ありますか。',
        questionId: 'Ada apa di sebelah hotel?',
        options: ['おおきい ぎんこう', 'ゆうびんきょく', 'ちいさい コンビニ', 'こうばん'],
        optionsId: ['Bank besar', 'Kantor pos', 'Minimarket kecil', 'Pos polisi'],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyatakan bahwa di sebelah hotel ada minimarket kecil (ホテルの となりには ちいさい コンビニが あります).',
      },
    ],
  },
  {
    title: 'Naik Kereta Bawah Tanah Pertama Kali',
    titleJp: 'はじめての ちかてつ',
    level: 'medium',
    paragraphs: [
      {
        jp: 'せんしゅうの どようびに、わたしは はじめて ひとりで ちかてつに のりました。デパートで ともだちの たんじょうびプレゼントを かいたかったのです。いえから ちかてつの えきまで あるいて はっぷん かかります。えきの なかは おおきくて、みせも たくさん ありました。すこし きんちょうしましたが、とても わくわくしました。',
        id: 'Hari Sabtu minggu lalu, saya untuk pertama kalinya naik kereta bawah tanah sendirian. Saya ingin membeli hadiah ulang tahun teman di toserba. Dari rumah ke stasiun kereta bawah tanah memakan waktu delapan menit berjalan kaki. Di dalam stasiun sangat besar dan ada banyak toko. Saya sedikit gugup, tetapi sangat bersemangat.',
      },
      {
        jp: 'まず、きっぷうりばの うえに ある ちずを みました。デパートの ちかくの えきまで にひゃくえんでした。きかいに おかねを いれて、にひゃくえんの ボタンを おしました。すぐに ちいさい きっぷと おつりが でました。つぎに、かいさつぐちに きっぷを いれて、ホームへ おりました。',
        id: 'Pertama, saya melihat peta yang ada di atas tempat penjualan tiket. Ke stasiun dekat toserba biayanya dua ratus yen. Saya memasukkan uang ke mesin lalu menekan tombol dua ratus yen. Langsung keluar tiket kecil dan uang kembalian. Berikutnya, saya memasukkan tiket ke gerbang tiket lalu turun ke peron.',
      },
      {
        jp: 'ホームには いちばんせんと にばんせんが ありました。どちらに のれば いいか わからなかったので、えきいんさんに ききました。えきいんさんは しんせつに 「にばんせんの でんしゃですよ」と おしえて くれました。でんしゃは さんぷん ごに きて、じゅうごふんで デパートの えきに つきました。ちかてつは とても べんりだと おもいました。',
        id: 'Di peron ada jalur satu dan jalur dua. Karena saya tidak tahu harus naik yang mana, saya bertanya kepada petugas stasiun. Petugas stasiun dengan ramah memberi tahu, "Kereta di jalur dua." Kereta datang tiga menit kemudian, dan dalam lima belas menit saya tiba di stasiun toserba. Saya merasa kereta bawah tanah sangat praktis.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは どうして デパートへ いきましたか。',
        questionId: 'Mengapa saya pergi ke toserba?',
        options: [
          'ともだちに あうため',
          'たんじょうびプレゼントを かうため',
          'えきいんさんと はなすため',
          'あたらしい くつを みるため',
        ],
        optionsId: [
          'Untuk bertemu teman',
          'Untuk membeli hadiah ulang tahun',
          'Untuk berbicara dengan petugas stasiun',
          'Untuk melihat sepatu baru',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama disebutkan bahwa penulis ingin membeli hadiah ulang tahun teman di toserba (デパートで ともだちの たんじょうびプレゼントを かいたかったのです).',
      },
      {
        questionJp: 'デパートの ちかくの えきまで きっぷは いくらでしたか。',
        questionId: 'Berapa harga tiket ke stasiun dekat toserba?',
        options: ['ひゃくえん', 'ひゃくごじゅうえん', 'にひゃくえん', 'さんびゃくえん'],
        optionsId: ['100 yen', '150 yen', '200 yen', '300 yen'],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan bahwa ongkosnya 200 yen (デパートの ちかくの えきまで にひゃくえんでした).',
      },
      {
        questionJp: 'ホームで どちらの でんしゃに のりましたか。',
        questionId: 'Di peron, kereta mana yang dinaiki?',
        options: ['いちばんせんの でんしゃ', 'さんばんせんの でんしゃ', 'よんばんせんの でんしゃ', 'にばんせんの でんしゃ'],
        optionsId: ['Kereta jalur satu', 'Kereta jalur tiga', 'Kereta jalur empat', 'Kereta jalur dua'],
        answerIdx: 3,
        exp: 'Petugas stasiun memberi tahu bahwa keretanya ada di jalur dua (にばんせんの でんしゃですよ).',
      },
    ],
  },
  {
    title: 'Berwisata Sepeda Bersama Teman',
    titleJp: 'ともだちと じてんしゃりょこう',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きのうは いい てんきでしたから、だいがくの ともだち さんにんと じてんしゃで きたの こうえんへ いきました。いつもは バスで いきますが、きのうは みんなで じてんしゃに のることに しました。バスは らくですが、みちが こむと じかんが かかります。じてんしゃなら かぜが きもちよくて、すきな ところで とまることも できます。あさ くじに えきの きたぐちで あつまりました。',
        id: 'Kemarin cuacanya cerah, jadi saya pergi ke taman utara dengan sepeda bersama tiga teman kuliah. Biasanya kami pergi dengan bus, tetapi kemarin kami memutuskan untuk naik sepeda bersama. Bus memang nyaman, tetapi kalau jalanan macet memakan waktu. Kalau naik sepeda anginnya terasa segar dan kami juga bisa berhenti di tempat yang disukai. Kami berkumpul di pintu keluar utara stasiun pada pukul sembilan pagi.',
      },
      {
        jp: 'わたしたちは かわの そばの みちを きたへ はしりました。みちの りょうがわに きれいな はなが たくさん さいて いました。とちゅうで パンやの まえに じてんしゃを とめて、ひるごはんの パンと おちゃを かいました。そこから さらに にじゅっぷん ぐらい はしると、おおきい こうえんに つきました。ぜんぶで いちじかん ぐらい かかりました。',
        id: 'Kami bersepeda ke arah utara menyusuri jalan di tepi sungai. Di kedua sisi jalan ada banyak bunga indah yang bermekaran. Di tengah jalan, kami memarkir sepeda di depan toko roti dan membeli roti serta teh untuk makan siang. Dari sana setelah bersepeda sekitar dua puluh menit lagi, kami tiba di taman besar. Semuanya memakan waktu sekitar satu jam.',
      },
      {
        jp: 'こうえんの きの したで、みんなで パンを たべました。その あと、いけの ちかくで しゃしんを とったり、ボールで あそんだり しました。ゆうがた よじごろ、じてんしゃで いえへ かえりました。あしが すこし つかれましたが、バスより ずっと たのしかったです。また はるに みんなで いきたいと おもいます。',
        id: 'Di bawah pohon di taman, kami makan roti bersama-sama. Setelah itu, kami berfoto di dekat kolam dan bermain bola. Sekitar pukul empat sore, kami pulang ke rumah dengan sepeda. Kaki saya agak lelah, tetapi jauh lebih menyenangkan daripada naik bus. Saya ingin pergi bersama lagi pada musim semi nanti.',
      },
    ],
    questions: [
      {
        questionJp: 'ぜんぶで なんにんで こうえんへ いきましたか。',
        questionId: 'Total berapa orang yang pergi ke taman?',
        options: ['よにん', 'さんにん', 'ふたり', 'ごにん'],
        optionsId: ['Empat orang', 'Tiga orang', 'Dua orang', 'Lima orang'],
        answerIdx: 0,
        exp: 'Di paragraf pertama tertulis "わたし" (saya) pergi bersama 3 teman kuliah (だいがくの ともだち さんにんと), sehingga totalnya 4 orang (よにん).',
      },
      {
        questionJp: 'とちゅうで なにを しましたか。',
        questionId: 'Apa yang mereka lakukan di tengah jalan?',
        options: [
          'バスに のりかえました',
          'パンやで ひるごはんを かいました',
          'いけで しゃしんを とりました',
          'えきの まえで やすみました',
        ],
        optionsId: [
          'Transit ke bus',
          'Membeli makan siang di toko roti',
          'Berfoto di kolam',
          'Beristirahat di depan stasiun',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyebutkan mereka memarkir sepeda di depan toko roti untuk membeli roti dan teh sebagai makan siang.',
      },
      {
        questionJp: 'じてんしゃの りょこうは どうでしたか。',
        questionId: 'Bagaimana perjalanan dengan sepeda itu?',
        options: [
          'みちが こんで つまらなかったです',
          'あめが ふって たいへんでした',
          'すこし つかれましたが バスより たのしかったです',
          'じかんが みじかくて ものたりなかったです',
        ],
        optionsId: [
          'Jalannya macet dan membosankan',
          'Hujan turun sehingga merepotkan',
          'Agak lelah tetapi lebih menyenangkan daripada bus',
          'Waktunya terlalu singkat sehingga kurang puas',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga disebutkan kaki agak lelah, tetapi jauh lebih menyenangkan daripada bus (あしが すこし つかれましたが、バスより ずっと たのしかったです).',
      },
    ],
  },
  {
    title: 'Mencari Dompet di Pos Polisi',
    titleJp: 'こうばんで さいふを さがす',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きのうの ゆうがた、わたしは えきの ちかくで さいふを おとして しまいました。ゆうびんきょくで はがきを かって、ほんやへ いった あとで きづきました。かばんの なかを なんども さがしましたが、さいふは ありませんでした。なかに がくせいしょうと にせんえんが はいって いましたから、とても こまりました。',
        id: 'Kemarin sore, saya tidak sengaja menjatuhkan dompet di dekat stasiun. Saya baru menyadarinya setelah membeli kartu pos di kantor pos dan pergi ke toko buku. Saya mencari berkali-kali di dalam tas, tetapi dompetnya tidak ada. Karena di dalamnya ada kartu pelajar dan uang dua ribu yen, saya sangat kebingungan.',
      },
      {
        jp: 'わたしは ゆうびんきょくの うしろに ある こうばんへ いきました。こうばんには やさしそうな けいかんが ふたり いました。わたしは 「くろい さいふを おとしました」と いいました。けいかんは おとした ばしょと さいふの なかの ものを ききました。わたしは ぜんぶ せつめいしました。',
        id: 'Saya pergi ke pos polisi yang ada di belakang kantor pos. Di pos polisi ada dua polisi yang tampak ramah. Saya berkata, "Saya menjatuhkan dompet hitam." Polisi menanyakan tempat jatuhnya dan isi di dalam dompet. Saya menjelaskan semuanya.',
      },
      {
        jp: 'すると、けいかんが 「ちょっと まって ください」と いって、つくえの ひきだしを あけました。その なかに わたしの くろい さいふが ありました。じゅっぷん まえに わかい おんなの ひとが ゆうびんきょくの まえで ひろって もって きて くれた そうです。おかねも がくせいしょうも ぜんぶ ありました。にほんは ほんとうに あんぜんな くにだと おもいました。',
        id: 'Lalu, polisi berkata "Tunggu sebentar" dan membuka laci meja. Di dalamnya ada dompet hitam milik saya. Katanya sepuluh menit sebelumnya seorang wanita muda menemukannya di depan kantor pos dan membawanya ke sini. Uang maupun kartu pelajarnya semuanya masih ada. Saya merasa Jepang benar-benar negara yang aman.',
      },
    ],
    questions: [
      {
        questionJp: 'こうばんは どこに ありますか。',
        questionId: 'Di mana letak pos polisi?',
        options: [
          'ほんやの となり',
          'えきの なか',
          'ゆうびんきょくの まえ',
          'ゆうびんきょくの うしろ',
        ],
        optionsId: [
          'Di sebelah toko buku',
          'Di dalam stasiun',
          'Di depan kantor pos',
          'Di belakang kantor pos',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyebutkan pos polisi ada di belakang kantor pos (ゆうびんきょくの うしろに ある こうばんへ いきました).',
      },
      {
        questionJp: 'さいふは どこに おちて いましたか。',
        questionId: 'Di mana dompet itu terjatuh?',
        options: [
          'ゆうびんきょくの まえ',
          'ほんやの なか',
          'えきの ホーム',
          'こうばんの うしろ',
        ],
        optionsId: [
          'Di depan kantor pos',
          'Di dalam toko buku',
          'Di peron stasiun',
          'Di belakang pos polisi',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga dijelaskan seorang wanita muda menemukannya di depan kantor pos (ゆうびんきょくの まえで ひろって).',
      },
      {
        questionJp: 'さいふの なかに なにが はいって いましたか。',
        questionId: 'Apa yang ada di dalam dompet?',
        options: [
          'きっぷと かぎ',
          'がくせいしょうと にせんえん',
          'はがきと しゃしん',
          'でんわばんごうと せんえん',
        ],
        optionsId: [
          'Tiket dan kunci',
          'Kartu pelajar dan 2.000 yen',
          'Kartu pos dan foto',
          'Nomor telepon dan 1.000 yen',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama menyebutkan di dalam dompet ada kartu pelajar dan uang 2.000 yen (がくせいしょうと にせんえんが はいって いました).',
      },
    ],
  },
  {
    title: 'Surat dari Liburan di Hokkaido',
    titleJp: 'ほっかいどうからの てがみ',
    level: 'medium',
    paragraphs: [
      {
        jp: 'やまださん、おげんきですか。わたしは いま かぞくと ほっかいどうに きて います。きのうの あさ、とうきょうから ひこうきで さっぽろへ きました。ひこうきは いちじかんはん ぐらいで つきましたから、とても はやかったです。まどから しろい やまが みえて、とても きれいでした。',
        id: 'Yamada, apa kabar? Sekarang saya sedang berada di Hokkaido bersama keluarga. Kemarin pagi, saya datang ke Sapporo dari Tokyo dengan pesawat. Karena pesawat tiba dalam sekitar satu setengah jam, rasanya sangat cepat. Dari jendela terlihat gunung-gunung putih yang sangat indah.',
      },
      {
        jp: 'くうこうから ホテルまでは でんしゃに のりました。わたしたちの ホテルは さっぽろえきの みなみぐちの ちかくに あります。えきから あるいて ごふんですから、どこへ いくのにも べんりです。きょうは あさから ゆきが ふって いたので、タクシーで どうぶつえんへ いきました。タクシーの うんてんしゅさんが おいしい ラーメンやを おしえて くれました。',
        id: 'Dari bandara ke hotel kami naik kereta. Hotel kami terletak di dekat pintu keluar selatan Stasiun Sapporo. Karena hanya lima menit berjalan kaki dari stasiun, sangat praktis untuk pergi ke mana saja. Hari ini karena sejak pagi turun salju, kami pergi ke kebun binatang dengan taksi. Sopir taksinya memberi tahu kami kedai ramen yang enak.',
      },
      {
        jp: 'ひるごはんに その みせで あたたかい ラーメンを たべました。みせは ぎんこうの したに あって、ひとが たくさん ならんで いました。あしたは バスで みなみの まちへ いく よていです。あさっての よる、とうきょうへ かえります。おみやげを かいましたから、らいしゅう わたしますね。',
        id: 'Untuk makan siang, kami makan ramen hangat di kedai itu. Kedainya berada di bawah bank dan banyak orang mengantre. Besok kami berencana pergi ke kota selatan dengan bus. Lusa malam, kami akan pulang ke Tokyo. Saya sudah membeli oleh-oleh, jadi minggu depan saya berikan ya.',
      },
    ],
    questions: [
      {
        questionJp: 'とうきょうから さっぽろまで ひこうきで どのぐらい かかりましたか。',
        questionId: 'Berapa lama perjalanan pesawat dari Tokyo ke Sapporo?',
        options: ['ごじゅっぷん ぐらい', 'いちじかん ぐらい', 'いちじかんはん ぐらい', 'にじかん ぐらい'],
        optionsId: ['Sekitar 50 menit', 'Sekitar 1 jam', 'Sekitar 1,5 jam', 'Sekitar 2 jam'],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan pesawat tiba dalam sekitar satu setengah jam (いちじかんはん ぐらいで つきました).',
      },
      {
        questionJp: 'きょう どうぶつえんへ なんで いきましたか。',
        questionId: 'Hari ini mereka pergi ke kebun binatang naik apa?',
        options: ['でんしゃ', 'バス', 'じてんしゃ', 'タクシー'],
        optionsId: ['Kereta', 'Bus', 'Sepeda', 'Taksi'],
        answerIdx: 3,
        exp: 'Paragraf kedua menyatakan karena turun salju sejak pagi, mereka pergi ke kebun binatang naik taksi (タクシーで どうぶつえんへ いきました).',
      },
      {
        questionJp: 'ラーメンやは どこに ありましたか。',
        questionId: 'Di mana letak kedai ramen itu?',
        options: ['ぎんこうの した', 'ホテルの となり', 'えきの きたぐち', 'くうこうの なか'],
        optionsId: ['Di bawah bank', 'Di sebelah hotel', 'Di pintu keluar utara stasiun', 'Di dalam bandara'],
        answerIdx: 0,
        exp: 'Di paragraf ketiga disebutkan bahwa kedai ramen berada di bawah bank (みせは ぎんこうの したに あって).',
      },
    ],
  },
  {
    title: 'Membandingkan Taksi dan Kereta Saat Hujan',
    titleJp: 'あめの ひの タクシーと でんしゃ',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きのうの ごご、あねと ふたりで えきの まえの デパートで かいものを しました。ふゆの コートや くつ、ほんなどを たくさん かいました。みせを でると、そとは つよい あめが ふって いました。かさは いっぽんしか ありませんでしたし、にもつも おもかったです。わたしたちは でんしゃで かえるか、タクシーで かえるか かんがえました。',
        id: 'Kemarin sore, saya dan kakak perempuan berbelanja di toserba depan stasiun. Kami membeli banyak barang seperti mantel musim dingin, sepatu, dan buku. Begitu keluar toko, di luar sedang turun hujan deras. Payung hanya ada satu dan barang bawaan juga berat. Kami berpikir apakah pulang naik kereta atau naik taksi.',
      },
      {
        jp: 'でんしゃなら ふたりで よんひゃくえんですから、とても やすいです。でも、えきから いえまで じゅうごふん あるかなければ なりません。つよい あめの なかを おもい にもつを もって あるくのは たいへんです。それに、あたらしい コートが ぬれて しまうかもしれません。あねは 「タクシーの ほうが いいよ」と いいました。',
        id: 'Kalau naik kereta, untuk berdua hanya empat ratus yen sehingga sangat murah. Tetapi, dari stasiun ke rumah harus berjalan kaki lima belas menit. Berjalan di tengah hujan deras sambil membawa barang berat sangat repot. Selain itu, mantel baru mungkin akan basah. Kakak berkata, "Lebih baik naik taksi."',
      },
      {
        jp: 'タクシーは いえの まえまで すぐ つきますから、あめに ぬれません。ねだんは せんろっぴゃくえん ぐらいで、でんしゃより たかいですが、ふたりで はらえば はっぴゃくえんです。わたしたちは デパートの まえの タクシーのりばで じゅっぷん まって、タクシーに のりました。にじゅっぷんで いえに ついて、とても らくでした。あめの ひで にもつが おおい ときは、タクシーが べんりだと おもいました。',
        id: 'Taksi langsung tiba di depan rumah, jadi tidak kehujanan. Harganya sekitar seribu enam ratus yen, lebih mahal daripada kereta, tetapi jika dibayar berdua masing-masing delapan ratus yen. Kami menunggu sepuluh menit di pangkalan taksi depan toserba lalu naik taksi. Dalam dua puluh menit kami tiba di rumah dengan sangat nyaman. Saya merasa saat hari hujan dan barang bawaan banyak, taksi sangat praktis.',
      },
    ],
    questions: [
      {
        questionJp: 'ふたりは どうして でんしゃに のりませんでしたか。',
        questionId: 'Mengapa mereka berdua tidak naik kereta?',
        options: [
          'でんしゃが とまって いたから',
          'あめの なかを にもつを もって あるくのが たいへんだから',
          'えきの きっぷうりばが こんで いたから',
          'でんしゃの ほうが たかいから',
        ],
        optionsId: [
          'Karena keretanya sedang berhenti',
          'Karena repot berjalan membawa barang di tengah hujan',
          'Karena loket tiket stasiun sedang ramai',
          'Karena kereta lebih mahal',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menjelaskan dari stasiun ke rumah harus jalan 15 menit dan repot berjalan di tengah hujan deras sambil membawa barang berat.',
      },
      {
        questionJp: 'タクシーの おかねは ひとり いくらぐらい でしたか。',
        questionId: 'Berapa kira-kira ongkos taksi untuk satu orang?',
        options: ['よんひゃくえん', 'ろっぴゃくえん', 'はっぴゃくえん', 'せんろっぴゃくえん'],
        optionsId: ['400 yen', '600 yen', '800 yen', '1.600 yen'],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyebutkan totalnya sekitar 1.600 yen, dan jika dibayar berdua menjadi 800 yen per orang (ふたりで はらえば はっぴゃくえんです).',
      },
      {
        questionJp: 'タクシーに のってから どのぐらいで いえに つきましたか。',
        questionId: 'Berapa lama waktu sampai di rumah setelah naik taksi?',
        options: ['ごふん', 'じゅっぷん', 'じゅうごふん', 'にじゅっぷん'],
        optionsId: ['5 menit', '10 menit', '15 menit', '20 menit'],
        answerIdx: 3,
        exp: 'Di paragraf ketiga disebutkan mereka menunggu 10 menit lalu naik taksi, dan tiba di rumah dalam 20 menit (にじゅっぷんで いえに ついて).',
      },
    ],
  },
  {
    title: 'Mengirim Paket di Kantor Pos',
    titleJp: 'ゆうびんきょくで にもつを おくる',
    level: 'medium',
    paragraphs: [
      {
        jp: 'けさ、わたしは ルームメイトの リンさんと ゆうびんきょくへ いきました。くにの かぞくに にほんの おかしと おちゃを おくりたかったのです。でかける まえに、つくえの うえに おいた はこと メモを かくにんしました。リンさんも ははに てがみを おくる ため、いっしょに いくことに なりました。わたしたちは アパートから じてんしゃで でかけました。',
        id: 'Tadi pagi, saya pergi ke kantor pos bersama teman sekamar saya, Lin. Saya ingin mengirim camilan dan teh Jepang kepada keluarga di kampung halaman. Sebelum berangkat, saya memeriksa kotak dan catatan yang saya letakkan di atas meja. Karena Lin juga ingin mengirim surat kepada ibunya, kami pergi bersama. Kami berangkat dari apartemen dengan sepeda.',
      },
      {
        jp: 'ゆうびんきょくは おおきい ぎんこうと ほんやの あいだに あります。アパートから じてんしゃで じゅっぷん ぐらいです。ゆうびんきょくの まえに じてんしゃを とめて、なかに はいりました。あさの くじはんでしたが、なかに ひとが たくさん いました。わたしたちは ばんごうふだを とって、いすに すわって まちました。',
        id: 'Kantor pos terletak di antara bank besar dan toko buku. Dari apartemen sekitar sepuluh menit dengan sepeda. Kami memarkir sepeda di depan kantor pos lalu masuk ke dalam. Meskipun pukul sembilan tiga puluh pagi, di dalam ada banyak orang. Kami mengambil nomor antrean lalu duduk menunggu di kursi.',
      },
      {
        jp: 'じゅっぷん ぐらいで わたしの ばんごうが よばれました。まどぐちの ひとに はこを わたして、ふなびんか こうくうびんか えらびました。ふなびんは やすいですが、いっかげつ いじょう かかります。はやく とどけたいので、すこし たかい こうくうびんに しました。リンさんも きってを かって、てがみを だして、ふたりで ほんやへ よって かえりました。',
        id: 'Sekitar sepuluh menit kemudian, nomor saya dipanggil. Saya menyerahkan kotak kepada petugas loket, lalu memilih pengiriman laut atau udara. Pengiriman laut murah, tetapi memakan waktu lebih dari satu bulan. Karena ingin cepat sampai, saya memilih pengiriman udara yang sedikit lebih mahal. Lin juga membeli prangko dan mengirim suratnya, lalu kami berdua mampir ke toko buku sebelum pulang.',
      },
    ],
    questions: [
      {
        questionJp: 'ゆうびんきょくは どこに ありますか。',
        questionId: 'Di mana letak kantor pos?',
        options: [
          'ぎんこうと ほんやの あいだ',
          'アパートの となり',
          'えきの きたぐちの まえ',
          'ぎんこうの うしろ',
        ],
        optionsId: [
          'Di antara bank dan toko buku',
          'Di sebelah apartemen',
          'Di depan pintu keluar utara stasiun',
          'Di belakang bank',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyebutkan kantor pos berada di antara bank besar dan toko buku (ゆうびんきょくは おおきい ぎんこうと ほんやの あいだに あります).',
      },
      {
        questionJp: 'わたしは どうして こうくうびんを えらびましたか。',
        questionId: 'Mengapa saya memilih pengiriman udara?',
        options: [
          'ふなびんより やすいから',
          'はやく とどけたいから',
          'リンさんに すすめられたから',
          'はこが とても おおきいから',
        ],
        optionsId: [
          'Karena lebih murah daripada pengiriman laut',
          'Karena ingin cepat sampai',
          'Karena disarankan oleh Lin',
          'Karena kotaknya sangat besar',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan penulis memilih pengiriman udara karena ingin paketnya cepat sampai (はやく とどけたいので、すこし たかい こうくうびんに しました).',
      },
      {
        questionJp: 'ふたりは ゆうびんきょくの あと、どこへ いきましたか。',
        questionId: 'Ke mana mereka berdua pergi setelah dari kantor pos?',
        options: ['ぎんこう', 'えき', 'ほんや', 'カフェ'],
        optionsId: ['Bank', 'Stasiun', 'Toko buku', 'Kafe'],
        answerIdx: 2,
        exp: 'Di akhir paragraf ketiga tertulis mereka berdua mampir ke toko buku sebelum pulang (ふたりで ほんやへ よって かえりました).',
      },
    ],
  },
  {
    title: 'Salah Naik Kereta di Stasiun Besar',
    titleJp: 'おおきい えきで でんしゃを まちがえる',
    level: 'medium',
    paragraphs: [
      {
        jp: 'せんげつの にちようびに、ともだちと にしの まちの えいがかんへ いく やくそくを しました。じゅういちじに えいがかんの まえで あう よていでした。わたしは じゅうじに おおきい えきへ ついて、きっぷを かいました。ホームが ろくつも あって、ひとが とても おおかったです。いそいで いたので、よく みないで でんしゃに のって しまいました。',
        id: 'Hari Minggu bulan lalu, saya berjanji dengan teman untuk pergi ke bioskop di kota barat. Rencananya kami bertemu di depan bioskop pada pukul sebelas. Saya tiba di stasiun besar pukul sepuluh dan membeli tiket. Peronnya ada enam buah dan orang-orang sangat ramai. Karena terburu-buru, saya naik kereta tanpa melihat dengan teliti.',
      },
      {
        jp: 'でんしゃが はしりだして じゅっぷん たった とき、まどの そとを みました。いつもと ちがう けしきだったので、へんだと おもいました。でんしゃの なかの ちずを みると、にしではなく ひがしへ むかって いました。わたしは あわてて つぎの えきで おりました。そして、はんたいの ホームへ はしって、にしへ いく でんしゃに のりかえました。',
        id: 'Ketika sepuluh menit berlalu setelah kereta mulai berjalan, saya melihat ke luar jendela. Karena pemandangannya berbeda dari biasanya, saya merasa aneh. Saat melihat peta di dalam kereta, ternyata kereta mengarah ke timur, bukan ke barat. Saya dengan panik turun di stasiun berikutnya. Lalu saya berlari ke peron seberang dan berganti ke kereta yang menuju ke barat.',
      },
      {
        jp: 'わたしは ともだちに 「でんしゃを まちがえて、すこし おくれます」と メッセージを おくりました。ともだちは 「だいじょうぶだよ、カフェで まって いるね」と へんじを くれました。えいがかんの えきに ついたのは じゅういちじ じゅうごふんでした。えいがの じかんには まにあって、ほんとうに あんしんしました。つぎからは ホームの あんないを よく みてから のります。',
        id: 'Saya mengirim pesan kepada teman, "Saya salah naik kereta, jadi sedikit terlambat." Teman saya membalas, "Tidak apa-apa, aku tunggu di kafe ya." Saya tiba di stasiun bioskop pada pukul sebelas lewat lima belas. Saya masih sempat mengejar waktu film, sehingga benar-benar lega. Mulai lain kali, saya akan naik setelah melihat papan petunjuk peron dengan baik.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは どうして でんしゃを まちがえましたか。',
        questionId: 'Mengapa saya salah naik kereta?',
        options: [
          'きっぷを おとしたから',
          'ともだちが まちがった ホームを おしえたから',
          'でんしゃが こしょうしたから',
          'いそいで よく みないで のったから',
        ],
        optionsId: [
          'Karena menjatuhkan tiket',
          'Karena teman memberi tahu peron yang salah',
          'Karena keretanya rusak',
          'Karena terburu-buru dan naik tanpa melihat dengan teliti',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebutkan karena terburu-buru, penulis naik kereta tanpa melihat dengan teliti (いそいで いたので、よく みないで でんしゃに のって しまいました).',
      },
      {
        questionJp: 'はじめに のった でんしゃは どちらへ いって いましたか。',
        questionId: 'Ke arah mana kereta yang pertama kali dinaiki pergi?',
        options: ['ひがし', 'にし', 'きた', 'みなみ'],
        optionsId: ['Timur', 'Barat', 'Utara', 'Selatan'],
        answerIdx: 0,
        exp: 'Paragraf kedua menjelaskan bahwa kereta tersebut menuju ke timur, bukan ke barat (にしではなく ひがしへ むかって いました).',
      },
      {
        questionJp: 'えいがかんの えきに なんじに つきましたか。',
        questionId: 'Pukul berapa saya tiba di stasiun bioskop?',
        options: ['じゅうじ じゅうごふん', 'じゅういちじ じゅうごふん', 'じゅういちじ', 'じゅうにじ じゅうごふん'],
        optionsId: ['10:15', '11:15', '11:00', '12:15'],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyebutkan penulis tiba di stasiun bioskop pada pukul 11:15 (えいがかんの えきに ついたのは じゅういちじ じゅうごふんでした).',
      },
    ],
  },
  {
    title: 'Menjelajahi Area Baru di Sebelah Bank',
    titleJp: 'ぎんこうの となりの あたらしい まち',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きょうの ほうかご、クラスメイトの けんじさんと さくらさんと えきの みなみぐちの ちかくを さんぽしました。みなみぐちの ちかくに あたらしい ビルが できたのです。いちばん おおきい ビルには、いっかいに ぎんこうが はいって います。その ぎんこうの うえの にかいに、あたらしい カフェが ありました。まどが おおきくて、とても あかるい みせでした。',
        id: 'Sepulang sekolah hari ini, saya berjalan-jalan di dekat pintu keluar selatan stasiun bersama teman sekelas, Kenji dan Sakura. Di dekat pintu keluar selatan baru saja dibangun gedung baru. Di gedung yang paling besar, di lantai satu ada bank. Di lantai dua di atas bank itu, ada kafe baru. Jendelanya besar dan merupakan toko yang sangat terang.',
      },
      {
        jp: 'ビルの したには ちかてつの えきへ つながる みちが あります。その ちかの みちの りょうがわに、パンや や ほんや や はなやが ならんで います。あめの ひでも ぬれないで かいものが できますから、とても べんりです。また、ビルの まえには あたらしい バスていが できました。そこから だいがくまで バスで じゅうごふんで いける ように なりました。',
        id: 'Di bawah gedung ada jalan yang terhubung ke stasiun kereta bawah tanah. Di kedua sisi jalan bawah tanah itu berjajar toko roti, toko buku, dan toko bunga. Karena bisa berbelanja tanpa kehujanan bahkan di hari hujan, tempat itu sangat praktis. Selain itu, di depan gedung dibuat halte bus baru. Dari sana sekarang bisa pergi ke universitas dengan bus dalam lima belas menit.',
      },
      {
        jp: 'わたしたちは にかいの カフェで コーヒーと ケーキを たべました。まどから ホテルや こうばん、おおきい こうさてんが よく みえました。けんじさんは 「まえの カフェより ここは しずかで いいね」と いいました。さくらさんも 「こんど ここで いっしょに にほんごを べんきょうしよう」と いいました。あたらしい まちは とても すてきでした。',
        id: 'Kami minum kopi dan makan kue di kafe lantai dua. Dari jendela, hotel, pos polisi, dan persimpangan besar terlihat dengan jelas. Kenji berkata, "Dibanding kafe yang sebelumnya, di sini lebih tenang dan bagus ya." Sakura juga berkata, "Lain kali ayo belajar bahasa Jepang bersama di sini." Area baru itu sangat indah.',
      },
    ],
    questions: [
      {
        questionJp: 'あたらしい カフェは どこに ありますか。',
        questionId: 'Di mana letak kafe baru itu?',
        options: [
          'ホテルの となり',
          'ちかの みちの なか',
          'ぎんこうの うえの にかい',
          'こうばんの うしろ',
        ],
        optionsId: [
          'Di sebelah hotel',
          'Di dalam jalan bawah tanah',
          'Di lantai dua di atas bank',
          'Di belakang pos polisi',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan di lantai dua di atas bank ada kafe baru (その ぎんこうの うえの にかいに、あたらしい カフェが ありました).',
      },
      {
        questionJp: 'ちかの みちが べんりな りゆうは なんですか。',
        questionId: 'Apa alasan jalan bawah tanah itu praktis?',
        options: [
          'ねだんが やすいから',
          'じてんしゃで はしれるから',
          'よるも あいて いるから',
          'あめの ひでも ぬれないで かいものが できるから',
        ],
        optionsId: [
          'Karena harganya murah',
          'Karena bisa dilewati sepeda',
          'Karena buka di malam hari juga',
          'Karena bisa berbelanja tanpa kehujanan di hari hujan',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyatakan jalan bawah tanah praktis karena bisa berbelanja tanpa kehujanan meski hujan turun.',
      },
      {
        questionJp: 'けんじさんは あたらしい カフェについて どう いいましたか。',
        questionId: 'Apa yang dikatakan Kenji tentang kafe baru itu?',
        options: [
          'まえの カフェより しずかで いい',
          'ケーキが とても やすい',
          'だいがくから すこし とおい',
          'ひとが おおくて にぎやかだ',
        ],
        optionsId: [
          'Lebih tenang dan bagus daripada kafe sebelumnya',
          'Kuenya sangat murah',
          'Agak jauh dari universitas',
          'Ramai dan banyak orang',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga Kenji berkata kafe ini lebih tenang dan bagus dibanding kafe sebelumnya (まえの カフェより ここは しずかで いいね).',
      },
    ],
  },
  {
    title: 'Email Persiapan Perjalanan ke Kyoto',
    titleJp: 'きょうとへ いく まえの メール',
    level: 'medium',
    paragraphs: [
      {
        jp: 'リナさん、こんばんは。こんしゅうまつの きょうとりょこうが たのしみですね。どようびの あさ はちじはんに、とうきょうえきの きたかいさつぐちの まえで あいましょう。しんかんせんの きっぷは きのう わたしが ふたりぶん かいました。おかねは どようびに あってからで いいですよ。',
        id: 'Selamat malam Rina. Perjalanan ke Kyoto akhir pekan ini sangat menyenangkan ya. Mari kita bertemu di depan gerbang tiket utara Stasiun Tokyo pada Sabtu pagi pukul delapan tiga puluh. Tiket shinkansen sudah saya beli kemarin untuk berdua. Uangnya nanti saja setelah kita bertemu hari Sabtu.',
      },
      {
        jp: 'しんかんせんは くじに でて、じゅういちじ じゅうごふんごろ きょうとえきに つきます。きょうとえきに ついたら、まず ホテルへ いって おおきい にもつを あずけましょう。ホテルは えきの みなみがわに あって、あるいて さんぷんです。その あと、えきの まえから バスに のって、おてらを みに いきます。いちにちじょうしゃけんを かうと、バスに なんかいも のれて おとくですよ。',
        id: 'Shinkansen berangkat pukul sembilan dan tiba di Stasiun Kyoto sekitar pukul sebelas lewat lima belas. Setelah tiba di Stasiun Kyoto, pertama-tama mari pergi ke hotel untuk menitipkan barang bawaan besar. Hotelnya ada di sisi selatan stasiun, tiga menit berjalan kaki. Setelah itu, kita naik bus dari depan stasiun untuk melihat kuil. Kalau membeli tiket terusan satu hari, kita bisa naik bus berkali-kali dan lebih hemat lho.',
      },
      {
        jp: 'にちようびは ひがしの ほうの じんじゃへ いく つもりです。にちようびの ごごは あめが ふるかもしれないので、ちいさい かさを もって きた ほうが いいです。よるの ごじの しんかんせんで とうきょうへ かえります。もし ほかに いきたい ところが あったら、あしたまでに メールで おしえて くださいね。',
        id: 'Hari Minggu saya berencana pergi ke kuil Shinto di arah timur. Karena hari Minggu sore mungkin turun hujan, sebaiknya membawa payung kecil. Kita akan pulang ke Tokyo dengan shinkansen pukul lima sore. Jika ada tempat lain yang ingin kamu kunjungi, beri tahu saya lewat email sebelum besok ya.',
      },
    ],
    questions: [
      {
        questionJp: 'ふたりは どようびの あさ、どこで あいますか。',
        questionId: 'Di mana mereka berdua bertemu pada Sabtu pagi?',
        options: [
          'ホテルの まえ',
          'とうきょうえきの きたかいさつぐちの まえ',
          'きょうとえきの みなみぐち',
          'バスていの まえ',
        ],
        optionsId: [
          'Di depan hotel',
          'Di depan gerbang tiket utara Stasiun Tokyo',
          'Di pintu keluar selatan Stasiun Kyoto',
          'Di depan halte bus',
        ],
        answerIdx: 1,
        exp: 'Paragraf pertama mengajak bertemu di depan gerbang tiket utara Stasiun Tokyo pukul 08:30 (とうきょうえきの きたかいさつぐちの まえで あいましょう).',
      },
      {
        questionJp: 'きょうとえきに ついたら、はじめに なにを しますか。',
        questionId: 'Setelah tiba di Stasiun Kyoto, apa yang pertama dilakukan?',
        options: [
          'バスで おてらへ いきます',
          'えきで ひるごはんを たべます',
          'ホテルに おおきい にもつを あずけます',
          'じんじゃへ いきます',
        ],
        optionsId: [
          'Pergi ke kuil dengan bus',
          'Makan siang di stasiun',
          'Menitipkan barang besar di hotel',
          'Pergi ke kuil Shinto',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan setelah tiba di Stasiun Kyoto, pertama-tama pergi ke hotel untuk menitipkan barang bawaan besar.',
      },
      {
        questionJp: 'どうして ちいさい かさを もって きた ほうが いいですか。',
        questionId: 'Mengapa sebaiknya membawa payung kecil?',
        options: [
          'どようびの あさ あめだから',
          'ホテルに かさが ないから',
          'きょうとは まいにち あめだから',
          'にちようびの ごご あめが ふるかもしれないから',
        ],
        optionsId: [
          'Karena Sabtu pagi hujan',
          'Karena di hotel tidak ada payung',
          'Karena di Kyoto hujan setiap hari',
          'Karena Minggu sore mungkin turun hujan',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menjelaskan bahwa hari Minggu sore mungkin turun hujan (にちようびの ごごは あめが ふるかもしれないので).',
      },
    ],
  },
  {
    title: 'Latihan Naik Sepeda di Taman Selatan',
    titleJp: 'みなみの こうえんで じてんしゃの れんしゅう',
    level: 'medium',
    paragraphs: [
      {
        jp: 'おとうとの ゆうたは いま しょうがくいちねんせいです。せんしゅうの たんじょうびに、ちちから あおい じてんしゃを もらいました。でも、ゆうたは まだ じてんしゃに うまく のれません。きのうの ごご、わたしは ゆうたと いっしょに みなみの こうえんへ れんしゅうに いきました。こうえんは いえから あるいて じゅっぷんの ところに あります。',
        id: 'Adik laki-laki saya, Yuta, sekarang kelas satu SD. Pada ulang tahunnya minggu lalu, dia mendapat sepeda biru dari ayah. Tetapi, Yuta belum bisa naik sepeda dengan lancar. Kemarin sore, saya pergi ke taman selatan bersama Yuta untuk berlatih. Taman itu berada di tempat sepuluh menit berjalan kaki dari rumah.',
      },
      {
        jp: 'こうえんの なかは ひろくて くるまが きませんから、れんしゅうするのに あんぜんです。はじめは わたしが じてんしゃの うしろを もって はしりました。ゆうたは にかい ころんで、すこし なきそうに なりました。でも、「もう いっかい がんばる」と いって、また のりました。さんじゅっぷん ぐらい れんしゅうすると、すこし ひとりで はしれる ように なりました。',
        id: 'Di dalam taman luas dan tidak ada mobil yang lewat, sehingga aman untuk berlatih. Awalnya saya berlari sambil memegang bagian belakang sepeda. Yuta terjatuh dua kali dan hampir menangis. Tetapi, dia berkata "Aku coba sekali lagi" lalu naik lagi. Setelah berlatih sekitar tiga puluh menit, dia mulai bisa mengayuh sendiri sedikit demi sedikit.',
      },
      {
        jp: 'ゆうたは とても うれしそうに わらいました。かえりに こうえんの まえの みせで ふたりで アイスクリームを たべました。ゆうたは 「あるくより じてんしゃの ほうが はやくて たのしいね」と いいました。らいしゅうの どようびも また れんしゅうする やくそくを しました。はやく いっしょに とおくの こうえんまで いきたいです。',
        id: 'Yuta tersenyum dengan sangat gembira. Saat pulang, kami berdua makan es krim di toko di depan taman. Yuta berkata, "Naik sepeda lebih cepat dan menyenangkan daripada berjalan kaki ya." Kami berjanji untuk berlatih lagi hari Sabtu minggu depan. Saya ingin cepat-cepat pergi bersama ke taman yang lebih jauh.',
      },
    ],
    questions: [
      {
        questionJp: 'ゆうたは だれから じてんしゃを もらいましたか。',
        questionId: 'Dari siapa Yuta mendapatkan sepeda?',
        options: ['ちち', 'はは', 'あに', 'ともだち'],
        optionsId: ['Ayah', 'Ibu', 'Kakak laki-laki', 'Teman'],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan Yuta mendapat sepeda biru dari ayah pada ulang tahunnya (ちちから あおい じてんしゃを もらいました).',
      },
      {
        questionJp: 'どうして みなみの こうえんで れんしゅうしましたか。',
        questionId: 'Mengapa mereka berlatih di taman selatan?',
        options: [
          'ともだちが たくさん いるから',
          'ひろくて くるまが こないから',
          'じてんしゃを かりられるから',
          'いえの すぐ となりだから',
        ],
        optionsId: [
          'Karena ada banyak teman',
          'Karena luas dan tidak ada mobil yang lewat',
          'Karena bisa menyewa sepeda',
          'Karena tepat di sebelah rumah',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyebutkan di dalam taman luas dan tidak ada mobil sehingga aman untuk berlatih (ひろくて くるまが きませんから、れんしゅうするのに あんぜんです).',
      },
      {
        questionJp: 'かえりに ふたりは なにを しましたか。',
        questionId: 'Apa yang mereka berdua lakukan saat pulang?',
        options: [
          'バスに のりました',
          'パンを かいました',
          'アイスクリームを たべました',
          'ともだちの いえへ いきました',
        ],
        optionsId: [
          'Naik bus',
          'Membeli roti',
          'Makan es krim',
          'Pergi ke rumah teman',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyebutkan saat pulang mereka berdua makan es krim di toko depan taman (ふたりで アイスクリームを たべました).',
      },
    ],
  },
  {
    title: 'Pengalaman Pertama Naik Pesawat',
    titleJp: 'はじめて ひこうきに のった ひ',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きょねんの なつやすみに、わたしは はじめて ひこうきに のりました。おきなわに すんで いる おばあちゃんの いえへ いったのです。あさ はやく とっきゅうでんしゃで くうこうへ いきました。くうこうは おおきい えきより ずっと ひろくて、みせや レストランが たくさん ありました。まどから おおきい ひこうきを みて、どきどきしました。',
        id: 'Pada liburan musim panas tahun lalu, saya untuk pertama kalinya naik pesawat. Saya pergi ke rumah nenek yang tinggal di Okinawa. Pagi-pagi sekali saya pergi ke bandara dengan kereta ekspres. Bandara jauh lebih luas daripada stasiun besar, dan ada banyak toko serta restoran. Melihat pesawat besar dari jendela, jantung saya berdebar-debar.',
      },
      {
        jp: 'カウンターで パスポートと きっぷを みせて、おおきい かばんを あずけました。その あと、にもつの けんさを うけて、まって いる へやへ いきました。じゅうじに ひこうきに のりました。わたしの せきは まどの そばでした。ひこうきが そらへ とんだ とき、すこし こわかったですが、すぐ たのしく なりました。',
        id: 'Di loket, saya menunjukkan paspor dan tiket, lalu menitipkan tas besar. Setelah itu, saya melewati pemeriksaan barang dan pergi ke ruang tunggu. Pukul sepuluh saya naik ke pesawat. Kursi saya berada di dekat jendela. Saat pesawat terbang ke langit, awalnya sedikit menakutkan, tetapi langsung menjadi menyenangkan.',
      },
      {
        jp: 'まどの したを みると、いえや くるまが おもちゃのように ちいさく みえました。しろい くもの うえを とんで、あおい うみも みえました。ひこうきの なかで おいしい ジュースを のみながら、えいがを みました。にじかんはん ごに おきなわの くうこうに つきました。おばあちゃんが でぐちで まって いて、とても うれしかったです。',
        id: 'Ketika melihat ke bawah jendela, rumah dan mobil terlihat kecil seperti mainan. Kami terbang di atas awan putih, dan laut biru juga terlihat. Di dalam pesawat saya menonton film sambil minum jus yang enak. Dua setengah jam kemudian saya tiba di bandara Okinawa. Nenek sedang menunggu di pintu keluar, dan saya sangat senang.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは なんで くうこうへ いきましたか。',
        questionId: 'Naik apa saya pergi ke bandara?',
        options: ['バス', 'タクシー', 'ちかてつ', 'とっきゅうでんしゃ'],
        optionsId: ['Bus', 'Taksi', 'Kereta bawah tanah', 'Kereta ekspres'],
        answerIdx: 3,
        exp: 'Paragraf pertama menyebutkan penulis pergi ke bandara dengan kereta ekspres (とっきゅうでんしゃで くうこうへ いきました).',
      },
      {
        questionJp: 'わたしの せきは どこでしたか。',
        questionId: 'Di mana kursi saya di pesawat?',
        options: ['まどの そば', 'いちばん うしろ', 'いりぐちの まえ', 'まんなか'],
        optionsId: ['Di dekat jendela', 'Paling belakang', 'Di depan pintu masuk', 'Di tengah'],
        answerIdx: 0,
        exp: 'Paragraf kedua menyebutkan kursi penulis berada di dekat jendela (わたしの せきは まどの そばでした).',
      },
      {
        questionJp: 'ひこうきの なかで なにを しましたか。',
        questionId: 'Apa yang dilakukan di dalam pesawat?',
        options: [
          'ほんを よみました',
          'ジュースを のみながら えいがを みました',
          'てがみを かきました',
          'ずっと ねて いました',
        ],
        optionsId: [
          'Membaca buku',
          'Menonton film sambil minum jus',
          'Menulis surat',
          'Tidur terus-menerus',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan penulis menonton film sambil minum jus yang enak di dalam pesawat.',
      },
    ],
  },
  {
    title: 'Membantu Turis yang Bertanya Jalan',
    titleJp: 'がいこくじんに みちを おしえる',
    level: 'medium',
    paragraphs: [
      {
        jp: 'きのうの ごご、わたしが ぎんこうから でた とき、がいこくじんの だんせいに はなしかけられました。その ひとは ちずを みながら、「すみません、さくらホテルは どこですか」と ききました。わたしは さくらホテルを しって いました。ここから あるいて ごふん ぐらいの ところに あります。でも、みちが すこし わかりにくいです。',
        id: 'Kemarin sore, ketika saya keluar dari bank, saya disapa oleh seorang pria asing. Sambil melihat peta, orang itu bertanya, "Permisi, di mana Hotel Sakura?" Saya tahu Hotel Sakura. Letaknya sekitar lima menit berjalan kaki dari sini. Tetapi, jalannya agak sulit dipahami.',
      },
      {
        jp: 'わたしは 「まず、この みちを まっすぐ いって、ふたつめの こうさてんを みぎに まがります」と せつめいしました。それから、「こうばんの まえを とおって、ゆうびんきょくの となりです」と いいました。しかし、その ひとは すこし こまった かおを しました。わたしは じかんが ありましたから、「いっしょに いきましょうか」と いいました。だんせいは よろこんで 「ありがとうございます」と いいました。',
        id: 'Saya menjelaskan, "Pertama, jalan lurus di jalan ini lalu belok kanan di persimpangan kedua." Lalu saya berkata, "Lewati depan pos polisi, letaknya di sebelah kantor pos." Namun, orang itu memasang wajah agak bingung. Karena saya punya waktu, saya berkata, "Bagaimana kalau kita pergi bersama?" Pria itu dengan gembira berkata, "Terima kasih banyak."',
      },
      {
        jp: 'ふたりで はなしながら あるきました。その ひとは オーストラリアから きて、きょう にほんに ついた そうです。ホテルの まえに つくと、だんせいは 「ほんとうに たすかりました」と なんども いいました。そして、わたしも にほんごや えいごで はなせて とても たのしかったです。だれかの やくに たって、いい いちにちに なりました。',
        id: 'Kami berjalan sambil mengobrol berdua. Katanya orang itu datang dari Australia dan baru tiba di Jepang hari ini. Begitu sampai di depan hotel, pria itu berkali-kali berkata, "Saya benar-benar terbantu." Saya sendiri juga sangat senang bisa berbicara dalam bahasa Jepang dan Inggris. Karena bisa membantu seseorang, hari itu menjadi hari yang menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'がいこくじんの だんせいは どこを さがして いましたか。',
        questionId: 'Tempat mana yang sedang dicari oleh pria asing itu?',
        options: ['ぎんこう', 'ゆうびんきょく', 'さくらホテル', 'こうばん'],
        optionsId: ['Bank', 'Kantor pos', 'Hotel Sakura', 'Pos polisi'],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan pria asing itu menanyakan letak Hotel Sakura (さくらホテルは どこですか).',
      },
      {
        questionJp: 'わたしは どうして ホテルまで いっしょに いきましたか。',
        questionId: 'Mengapa saya pergi bersama ke hotel?',
        options: [
          'わたしも その ホテルに とまるから',
          'ゆうびんきょくに ようじが あったから',
          'えいごを ならいたかったから',
          'だんせいが こまって いて、わたしに じかんが あったから',
        ],
        optionsId: [
          'Karena saya juga menginap di hotel itu',
          'Karena ada urusan di kantor pos',
          'Karena ingin belajar bahasa Inggris',
          'Karena pria itu tampak bingung dan saya punya waktu',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menjelaskan pria itu memasang wajah bingung dan penulis sedang punya waktu sehingga mengajak pergi bersama.',
      },
      {
        questionJp: 'さくらホテルは どこに ありますか。',
        questionId: 'Di mana letak Hotel Sakura?',
        options: [
          'ゆうびんきょくの となり',
          'ぎんこうの となり',
          'こうばんの うしろ',
          'えきの なか',
        ],
        optionsId: [
          'Di sebelah kantor pos',
          'Di sebelah bank',
          'Di belakang pos polisi',
          'Di dalam stasiun',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menyebutkan Hotel Sakura berada di sebelah kantor pos (ゆうびんきょくの となりです).',
      },
    ],
  },
  {
    title: 'Perjalanan Pulang Kampung dengan Kereta dan Bus',
    titleJp: 'でんしゃと バスで かえる やすみ',
    level: 'medium',
    paragraphs: [
      {
        jp: 'もうすぐ ふゆやすみです。わたしと あには とうきょうに すんで いますが、りょうしんは みなみの まちに すんで います。ことしの ふゆやすみは ふたりとも じっかへ かえります。あには いつも ひこうきで かえりますが、わたしは でんしゃと バスで かえるのが すきです。ふたりで かえりかたの はなしを しました。',
        id: 'Sebentar lagi liburan musim dingin. Saya dan kakak laki-laki tinggal di Tokyo, sedangkan orang tua tinggal di kota selatan. Liburan musim dingin tahun ini kami berdua akan pulang ke rumah orang tua. Kakak selalu pulang dengan pesawat, tetapi saya suka pulang dengan kereta dan bus. Kami berdua membicarakan cara pulang masing-masing.',
      },
      {
        jp: 'ひこうきは いちじかんぐらいで つきますから、いそがしい あにには ぴったりです。でも、ふゆやすみの ひこうきは きっぷが とても たかいです。わたしは おかねを せつやくしたいので、でんしゃと バスを つかいます。とうきょうから おおきい えきまで でんしゃで さんじかん かかります。その あと、えきの きたぐちから バスに よんじゅっぷん のります。',
        id: 'Pesawat tiba dalam sekitar satu jam, sehingga sangat cocok bagi kakak yang sibuk. Tetapi, tiket pesawat liburan musim dingin sangat mahal. Karena ingin menghemat uang, saya menggunakan kereta dan bus. Dari Tokyo ke stasiun besar memakan waktu tiga jam dengan kereta. Setelah itu, saya naik bus empat puluh menit dari pintu keluar utara stasiun.',
      },
      {
        jp: 'じかんは ぜんぶで よじかん ぐらい かかりますが、でんしゃの なかで おべんとうを たべたり、やまや うみの けしきを みたり できます。すきな ほんを よむ じかんも あります。バスを おりると、ちちが くるまで むかえに きて くれます。ことしも まどから きれいな ふゆの けしきを みるのが たのしみです。',
        id: 'Waktunya memang memakan sekitar empat jam secara keseluruhan, tetapi di dalam kereta saya bisa makan bekal dan melihat pemandangan gunung serta laut. Ada juga waktu untuk membaca buku kesukaan. Begitu turun dari bus, ayah datang menjemput dengan mobil. Tahun ini pun saya menantikan untuk melihat pemandangan musim dingin yang indah dari jendela.',
      },
    ],
    questions: [
      {
        questionJp: 'あには どうして ひこうきで かえりますか。',
        questionId: 'Mengapa kakak laki-laki pulang dengan pesawat?',
        options: [
          'ひこうきの ほうが やすいから',
          'いそがしくて ひこうきの ほうが はやいから',
          'でんしゃが きらいだから',
          'くうこうが いえの となりだから',
        ],
        optionsId: [
          'Karena pesawat lebih murah',
          'Karena sibuk dan pesawat lebih cepat',
          'Karena tidak suka kereta',
          'Karena bandara di sebelah rumah',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyebutkan pesawat tiba dalam sekitar satu jam sehingga cocok bagi kakak yang sibuk (いちじかんぐらいで つきますから、いそがしい あにには ぴったりです).',
      },
      {
        questionJp: 'わたしは でんしゃを おりてから どう しますか。',
        questionId: 'Setelah turun dari kereta, apa yang saya lakukan?',
        options: [
          'タクシーに のります',
          'ちちの くるまで かえります',
          'きたぐちから バスに のります',
          'ホテルに とまります',
        ],
        optionsId: [
          'Naik taksi',
          'Pulang dengan mobil ayah',
          'Naik bus dari pintu keluar utara',
          'Menginap di hotel',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan setelah kereta, penulis naik bus 40 menit dari pintu keluar utara stasiun (えきの きたぐちから バスに よんじゅっぷん のります).',
      },
      {
        questionJp: 'バスを おりた あと、だれが むかえに きますか。',
        questionId: 'Siapa yang datang menjemput setelah turun dari bus?',
        options: ['あに', 'はは', 'ともだち', 'ちち'],
        optionsId: ['Kakak laki-laki', 'Ibu', 'Teman', 'Ayah'],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyatakan begitu turun dari bus, ayah datang menjemput dengan mobil (ちちが くるまで むかえに きて くれます).',
      },
    ],
  },
];
