import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_2_C: QuizReadingRaw[] = [
  {
    title: 'Pengumuman Jam Buka Perpustakaan Kota',
    titleJp: 'としょかんの じかんの おしらせ',
    level: 'medium',
    paragraphs: [
      {
        jp: 'みなさん、こんにちは。さくらとしょかんから じかんの おしらせです。ふつうの ひは あさ 九じから よる 八じまで あいています。どようびと にちようびは あさ 九じはんから ゆうがた 六じまでです。げつようびと やすみの ひは しまっています。',
        id: 'Halo semuanya. Ini adalah pengumuman jam buka dari Perpustakaan Sakura. Pada hari biasa, perpustakaan buka dari pukul 09.00 pagi sampai pukul 20.00 malam. Pada hari Sabtu dan Minggu, buka dari pukul 09.30 pagi sampai pukul 18.00 sore. Pada hari Senin dan hari libur nasional, perpustakaan tutup.',
      },
      {
        jp: 'らいしゅうの すいようびは くにの やすみの ひです。ですから、すいようびは としょかんに はいる ことが できません。かわりに、らいしゅうの げつようびは とくべつに あさ 十じから ゆうがた 五じまで あけます。ほんを かえしたい ひとは、そとの しろい はこに いれて ください。',
        id: 'Hari Rabu minggu depan adalah hari libur nasional. Oleh karena itu, pada hari Rabu Anda tidak dapat masuk ke perpustakaan. Sebagai gantinya, hari Senin minggu depan dibuka secara khusus dari pukul 10.00 pagi sampai pukul 17.00 sore. Bagi yang ingin mengembalikan buku, silakan masukkan ke kotak putih di luar.',
      },
      {
        jp: 'ほんは ひとり 五さつまで にしゅうかん かりる ことが できます。としょかんの なかで けいたいでんわを つかわないで ください。たべものも たべては いけませんが、ふたが ある みずは のんでも いいです。じかんを まもって、きもちよく としょかんを つかいましょう。',
        id: 'Setiap orang dapat meminjam maksimal 5 buku selama dua minggu. Tolong jangan menggunakan ponsel di dalam perpustakaan. Makanan juga tidak boleh dimakan, tetapi air minum yang memiliki tutup boleh diminum. Mari patuhi waktu dan gunakan perpustakaan dengan nyaman.',
      },
    ],
    questions: [
      {
        questionJp: 'ふつうの どようびは なんじから なんじまで あいていますか。',
        questionId: 'Pada hari Sabtu biasa, perpustakaan buka dari jam berapa sampai jam berapa?',
        options: [
          'あさ 九じから よる 八じまで',
          'あさ 九じはんから ゆうがた 六じまで',
          'あさ 十じから ゆうがた 五じまで',
          'あさ 九じはんから よる 八じまで',
        ],
        optionsId: [
          'Dari pukul 09.00 pagi sampai pukul 20.00 malam',
          'Dari pukul 09.30 pagi sampai pukul 18.00 sore',
          'Dari pukul 10.00 pagi sampai pukul 17.00 sore',
          'Dari pukul 09.30 pagi sampai pukul 20.00 malam',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menyebutkan bahwa pada hari Sabtu dan Minggu perpustakaan buka dari pukul 09.30 pagi sampai pukul 18.00 sore.',
      },
      {
        questionJp: 'らいしゅうの げつようびは どうですか。',
        questionId: 'Bagaimana jadwal perpustakaan pada hari Senin minggu depan?',
        options: [
          'いつもの ように しまっています',
          'あさ 九じから よる 八じまで あいています',
          'あさ 十じから ゆうがた 五じまで あいています',
          'そとの しろい はこだけ つかえます',
        ],
        optionsId: [
          'Tutup seperti biasanya',
          'Buka dari pukul 09.00 pagi sampai pukul 20.00 malam',
          'Buka dari pukul 10.00 pagi sampai pukul 17.00 sore',
          'Hanya kotak putih di luar yang bisa dipakai',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menjelaskan bahwa sebagai pengganti hari Rabu yang libur, Senin minggu depan dibuka khusus pukul 10.00 sampai 17.00.',
      },
      {
        questionJp: 'としょかんの なかで しても いい ことは どれですか。',
        questionId: 'Hal manakah yang boleh dilakukan di dalam perpustakaan?',
        options: [
          'ふたが ある みずを のむ こと',
          'けいたいでんわで はなす こと',
          'パンや おかしを たべる こと',
          'ひとりで 十さつ ほんを かりる こと',
        ],
        optionsId: [
          'Minum air yang memiliki tutup',
          'Berbicara di ponsel',
          'Makan roti atau camilan',
          'Meminjam 10 buku seorang diri',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyatakan bahwa air minum yang memiliki tutup boleh diminum, sedangkan ponsel, makanan, dan meminjam lebih dari 5 buku tidak diperbolehkan.',
      },
    ],
  },
  {
    title: 'Aturan Mencuci dan Membersihkan Asrama',
    titleJp: 'りょうの せんたくと そうじの ルール',
    level: 'hard',
    paragraphs: [
      {
        jp: 'みどりりょうに すんでいる みなさんへ、たいせつな ルールの おしらせです。せんたくきは あさ 七じから よる 九じまで つかう ことが できます。よる 九じの あとは おとが うるさいですから、つかわないで ください。せんたくが おわったら、すぐに ふくを とって ください。',
        id: 'Kepada seluruh penghuni Asrama Midori, ini adalah pengumuman aturan penting. Mesin cuci dapat digunakan dari pukul 07.00 pagi sampai pukul 21.00 malam. Setelah pukul 21.00 malam suaranya berisik, jadi tolong jangan digunakan. Setelah mencuci selesai, segera ambil pakaian Anda.',
      },
      {
        jp: 'まいしゅう どようびの あさ 九じから 十じまで、みんなで りょうの そうじを します。いっかいと にかいの ひとが げんかんと ろうかを そうじします。さんがいの ひとは だいどころと ごみばこを きれいに します。どようびの あさに しごとや ようじが ある ひとは、きんようびの よるまでに りょうちょうに いって ください。',
        id: 'Setiap hari Sabtu dari pukul 09.00 sampai 10.00 pagi, semua orang membersihkan asrama bersama-sama. Penghuni lantai 1 dan 2 membersihkan pintu masuk dan koridor. Penghuni lantai 3 membersihkan dapur dan tempat sampah. Bagi yang ada pekerjaan atau urusan pada Sabtu pagi, tolong beri tahu kepala asrama paling lambat Jumat malam.',
      },
      {
        jp: 'ごみは きめられた ようびに ださなければ なりません。もえる ごみは かようびと きんようびの あさ 八じまでに だして ください。びんや かんは すいようびの あさだけです。みんなが きもちよく せいかつする ために、ルールを まもりましょう。',
        id: 'Sampah harus dibuang pada hari yang telah ditentukan. Sampah yang bisa dibakar tolong dibuang pada hari Selasa dan Jumat paling lambat pukul 08.00 pagi. Botol dan kaleng hanya pada hari Rabu pagi. Demi semua orang bisa tinggal dengan nyaman, mari patuhi aturan.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして よる 九じの あとに せんたくきを つかっては いけませんか。',
        questionId: 'Mengapa tidak boleh menggunakan mesin cuci setelah pukul 21.00 malam?',
        options: [
          'みずが でないからです',
          'でんきが けされるからです',
          'りょうちょうが ねるからです',
          'おとが うるさいからです',
        ],
        optionsId: [
          'Karena airnya tidak keluar',
          'Karena listriknya dimatikan',
          'Karena kepala asrama tidur',
          'Karena suaranya berisik',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menjelaskan bahwa setelah pukul 21.00 malam suara mesin cuci berisik (おとが うるさいですから), sehingga tidak boleh digunakan.',
      },
      {
        questionJp: 'どようびの あさの そうじに こられない ひとは どうしますか。',
        questionId: 'Apa yang harus dilakukan oleh orang yang tidak bisa datang saat bersih-bersih Sabtu pagi?',
        options: [
          'きんようびの よるまでに りょうちょうに はなします',
          'にちようびの あさに ひとりで そうじします',
          'ともだちに たのんで かわりに そうじしてもらいます',
          'なにも いわないで やすみます',
        ],
        optionsId: [
          'Memberi tahu kepala asrama paling lambat Jumat malam',
          'Membersihkan sendiri pada Minggu pagi',
          'Meminta teman menggantikan bersih-bersih',
          'Absen tanpa mengatakan apa-apa',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menyebutkan bahwa penghuni yang ada pekerjaan atau urusan pada Sabtu pagi harus memberi tahu kepala asrama paling lambat Jumat malam.',
      },
      {
        questionJp: 'もえる ごみは いつ だしますか。',
        questionId: 'Kapan sampah yang bisa dibakar dibuang?',
        options: [
          'すいようびの あさ 八じまでに',
          'どようびの あさ 九じから 十じまでに',
          'かようびと きんようびの あさ 八じまでに',
          'まいにち よる 九じまでに',
        ],
        optionsId: [
          'Rabu pagi paling lambat pukul 08.00',
          'Sabtu pagi pukul 09.00 sampai 10.00',
          'Selasa dan Jumat pagi paling lambat pukul 08.00',
          'Setiap hari paling lambat pukul 21.00 malam',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyatakan bahwa sampah yang bisa dibakar dibuang pada hari Selasa dan Jumat paling lambat pukul 08.00 pagi.',
      },
    ],
  },
  {
    title: 'Akhir Pekan yang Sibuk di Bulan Oktober',
    titleJp: 'じゅうがつの いそがしい しゅうまつ',
    level: 'hard',
    paragraphs: [
      {
        jp: 'きょうは じゅうがつ 二十にちの にちようびです。きのうの どようびは あさから よるまで とても いそがしかったです。あさ 七じに おきて、へやを そうじしたり、せんたくを したり しました。それから、ひる 十二じまえに スーパーへ いって、いっしゅうかんの たべものを かいました。',
        id: 'Hari ini adalah hari Minggu, 20 Oktober. Kemarin, hari Sabtu, sangat sibuk dari pagi sampai malam. Saya bangun pukul 07.00 pagi, lalu membersihkan kamar dan mencuci baju. Setelah itu, sebelum pukul 12.00 siang saya pergi ke supermarket dan membeli makanan untuk satu minggu.',
      },
      {
        jp: 'きのうの ごごは としょかんで 三じかん にほんごの しゅくだいを しました。よるは ともだちの たなかさんと えきの ちかくで ばんごはんを たべました。たのしかったですが、うちに かえったのは よる 十じすぎでした。とても つかれたので、シャワーを あびて すぐに ねました。',
        id: 'Kemarin siang saya mengerjakan PR bahasa Jepang selama tiga jam di perpustakaan. Malamnya saya makan malam bersama teman saya, Tanaka, di dekat stasiun. Menyenangkan, tetapi saya baru pulang ke rumah lewat pukul 22.00 malam. Karena sangat lelah, saya mandi shower lalu langsung tidur.',
      },
      {
        jp: 'きょうは ゆっくり やすみたかったので、あさ 九じまで ねました。ごぜんちゅうは コーヒーを のみながら、すきな ほんを よみました。ごごは こうえんを さんぽしてから、あしたの かいしゃの じゅんびを する つもりです。あしたは げつようびで あさ 八じから かいぎが あるので、こんやは はやく ねます。',
        id: 'Hari ini karena ingin beristirahat dengan santai, saya tidur sampai pukul 09.00 pagi. Sepanjang pagi saya membaca buku kesukaan sambil minum kopi. Siang nanti setelah berjalan-jalan di taman, saya berencana menyiapkan keperluan kantor untuk besok. Karena besok hari Senin dan ada rapat pukul 08.00 pagi, malam ini saya akan tidur lebih awal.',
      },
    ],
    questions: [
      {
        questionJp: 'きのうの どようびの ごぜんちゅうに しなかった ことは どれですか。',
        questionId: 'Kegiatan manakah yang TIDAK dilakukan pada Sabtu pagi kemarin?',
        options: [
          'としょかんで しゅくだいを した',
          'へやを そうじした',
          'せんたくを した',
          'スーパーで たべものを かった',
        ],
        optionsId: [
          'Mengerjakan PR di perpustakaan',
          'Membersihkan kamar',
          'Mencuci baju',
          'Membeli makanan di supermarket',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan bersih-bersih, mencuci, dan belanja dilakukan sebelum jam 12 siang, sedangkan mengerjakan PR di perpustakaan dilakukan pada siang/sore hari (ごご) di paragraf 2.',
      },
      {
        questionJp: 'どうして きょうは あさ 九じまで ねましたか。',
        questionId: 'Mengapa hari ini ia tidur sampai pukul 09.00 pagi?',
        options: [
          'あさ 八じから かいぎが あるからです',
          'めざましどけいが こわれたからです',
          'ともだちと やくそくが あったからです',
          'きのう つかれて ゆっくり やすみたかったからです',
        ],
        optionsId: [
          'Karena ada rapat mulai pukul 08.00 pagi',
          'Karena jam wekernya rusak',
          'Karena ada janji dengan teman',
          'Karena kemarin lelah dan ingin beristirahat dengan santai',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 dan 3 menjelaskan bahwa kemarin ia sangat lelah dan hari ini ingin beristirahat santai, sehingga tidur sampai pukul 09.00 pagi.',
      },
      {
        questionJp: 'どうして こんやは はやく ねますか。',
        questionId: 'Mengapa malam ini ia akan tidur lebih awal?',
        options: [
          'あした としょかんへ いくからです',
          'あしたの あさ 八じから かいぎが あるからです',
          'こんや スーパーへ いくからです',
          'あした ともだちと あうからです',
        ],
        optionsId: [
          'Karena besok akan pergi ke perpustakaan',
          'Karena besok pagi pukul 08.00 ada rapat',
          'Karena malam ini akan pergi ke supermarket',
          'Karena besok akan bertemu teman',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyatakan bahwa besok hari Senin ada rapat pukul 08.00 pagi, jadi malam ini ia akan tidur lebih awal.',
      },
    ],
  },
  {
    title: 'Rencana Pesta Ulang Tahun Ibu Bulan Depan',
    titleJp: 'らいげつの ははの たんじょうびの けいかく',
    level: 'hard',
    paragraphs: [
      {
        jp: 'らいげつの 十一がつ 十よっかは ははの たんじょうびです。ことしの 十一がつ 十よっかは にちようびなので、かぞく みんなで うちの なかで パーティーを する つもりです。あには へいじつ かいしゃで とても いそがしいですが、その ひは やすみです。いもうとも だいがくの じゅぎょうが ないですから、ひるから てつだって くれます。',
        id: 'Tanggal 14 November bulan depan adalah ulang tahun ibu. Karena tanggal 14 November tahun ini jatuh pada hari Minggu, seluruh keluarga berencana mengadakan pesta di rumah. Kakak laki-laki sangat sibuk di kantor pada hari kerja, tetapi hari itu ia libur. Adik perempuan juga tidak ada kuliah, jadi ia akan membantu sejak siang.',
      },
      {
        jp: 'きのうの よる、ちちと あにと いもうとの 四にんで けいかくを はなしました。ははには まだ いわないで、びっくりさせたいと おもっています。あには えきの まえの ゆうめいな みせで ケーキを よやくします。わたしと いもうとは どようびの ゆうがたに プレゼントと はなを かいに いきます。',
        id: 'Kemarin malam, kami berempat—ayah, kakak, adik, dan saya—membicarakan rencananya. Kami belum memberi tahu ibu karena ingin memberinya kejutan. Kakak akan memesan kue di toko terkenal di depan stasiun. Saya dan adik akan pergi membeli hadiah dan bunga pada hari Sabtu sore.',
      },
      {
        jp: 'にちようびの ごぜんちゅう、ちちが ははを こうえんや カフェに つれて いきます。その あいだに、わたしたちは りょうりを つくったり、へやを かざったり します。ごご 五じに ちちと ははが かえって きたら、みんなで ばんごはんを たべます。ははが よろこんで くれたら うれしいです。',
        id: 'Pada Minggu pagi, ayah akan mengajak ibu ke taman dan kafe. Sementara itu, kami akan memasak makanan dan menghias ruangan. Saat ayah dan ibu pulang pukul 17.00 sore, kami semua akan makan malam bersama. Saya akan sangat senang jika ibu merasa gembira.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして かぞく みんなで パーティーが できますか。',
        questionId: 'Mengapa seluruh keluarga bisa mengadakan pesta bersama?',
        options: [
          'ははが りょこうから かえるからです',
          'あにが かいしゃを やめたからです',
          'たんじょうびが にちようびで、みんな やすみだからです',
          'だいがくの なつやすみだからです',
        ],
        optionsId: [
          'Karena ibu pulang dari perjalanan',
          'Karena kakak berhenti bekerja',
          'Karena ulang tahunnya hari Minggu dan semua libur',
          'Karena sedang liburan musim panas universitas',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menjelaskan bahwa 14 November jatuh pada hari Minggu sehingga kakak libur kerja dan adik tidak ada kuliah.',
      },
      {
        questionJp: 'ケーキは だれが よやくしますか。',
        questionId: 'Siapa yang akan memesan kue?',
        options: [
          'ちち',
          'あに',
          'いもうと',
          'わたし',
        ],
        optionsId: [
          'Ayah',
          'Kakak laki-laki',
          'Adik perempuan',
          'Saya',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyebutkan bahwa kakak laki-laki (あに) yang akan memesan kue di toko terkenal di depan stasiun.',
      },
      {
        questionJp: 'にちようびの ごぜんちゅう、わたしと きょうだいは なにを しますか。',
        questionId: 'Pada Minggu pagi, apa yang akan dilakukan saya dan saudara-saudara?',
        options: [
          'えきの まえへ はなを かいに いきます',
          'ちちと いっしょに カフェへ いきます',
          'こうえんで パーティーを します',
          'うちで りょうりを つくったり へやを かざったり します',
        ],
        optionsId: [
          'Pergi membeli bunga ke depan stasiun',
          'Pergi ke kafe bersama ayah',
          'Mengadakan pesta di taman',
          'Memasak makanan dan menghias ruangan di rumah',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menjelaskan bahwa saat ayah mengajak ibu keluar pada Minggu pagi, mereka di rumah memasak dan menghias ruangan.',
      },
    ],
  },
  {
    title: 'Mengubah Kebiasaan Bangun Pagi dengan Jam Weker dan Ponsel',
    titleJp: 'めざましどけいと けいたいで あさの じかんを かえる',
    level: 'hard',
    paragraphs: [
      {
        jp: 'せんげつまで、わたしは まいにち あさ おきるのが とても たいへんでした。よる 十一じに ベッドに はいっても、けいたいで どうがを みたり メッセージを おくったり していました。ですから、いつも ねるのは よる 一じすぎでした。あさは ねむくて、あさごはんを たべる じかんも ありませんでした。',
        id: 'Sampai bulan lalu, saya sangat kesulitan bangun pagi setiap hari. Meskipun masuk tempat tidur pukul 23.00 malam, saya menonton video dan mengirim pesan di ponsel. Karena itu, saya selalu tidur lewat pukul 01.00 dini hari. Pagi hari saya mengantuk dan bahkan tidak punya waktu untuk sarapan.',
      },
      {
        jp: 'こんげつから、まいにちの せいかつを かえる ことに しました。まず、よる 十じはんに けいたいを つくえの うえに おいて、ベッドの ちかくに もって いきません。かわりに、おおきい おとが でる めざましどけいを かって、ベッドから すこし とおい ところに おきました。とめる ために たたなければ なりませんから、すぐに めが さめます。',
        id: 'Mulai bulan ini, saya memutuskan untuk mengubah rutinitas harian saya. Pertama, pukul 22.30 malam saya meletakkan ponsel di atas meja dan tidak membawanya ke dekat tempat tidur. Sebagai gantinya, saya membeli jam weker bersuara keras dan meletakkannya agak jauh dari tempat tidur. Karena harus berdiri untuk mematikannya, saya langsung terbangun.',
      },
      {
        jp: 'いまは まいあさ 六じはんに おきて、ゆっくり あさごはんを たべています。でんしゃに のる まえに、十五ふん ニュースを よむ じかんも できました。よるも 十一じまえに ねられる ように なったので、ひるま しごとの あいだに ねむく なりません。これからも この しゅうかんを つづけたいです。',
        id: 'Sekarang setiap pagi saya bangun pukul 06.30 dan makan sarapan dengan santai. Sebelum naik kereta, saya juga punya waktu 15 menit untuk membaca berita. Karena malam hari sudah bisa tidur sebelum pukul 23.00, di siang hari saat bekerja saya tidak lagi mengantuk. Saya ingin terus mempertahankan kebiasaan ini.',
      },
    ],
    questions: [
      {
        questionJp: 'せんげつまで、どうして ねるのが おそかったですか。',
        questionId: 'Sampai bulan lalu, mengapa ia selalu tidur larut malam?',
        options: [
          'しごとが よる 一じまで あったからです',
          'ベッドで けいたいを みて いたからです',
          'めざましどけいが うるさかったからです',
          'よるに ニュースを よんで いたからです',
        ],
        optionsId: [
          'Karena pekerjaan sampai pukul 01.00 malam',
          'Karena melihat ponsel di tempat tidur',
          'Karena jam wekernya berisik',
          'Karena membaca berita di malam hari',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menyebutkan bahwa meski naik ke tempat tidur pukul 23.00, ia menonton video dan berkirim pesan di ponsel sehingga tidur lewat pukul 01.00.',
      },
      {
        questionJp: 'いま、めざましどけいは どこに おいて ありますか。',
        questionId: 'Sekarang, di mana jam weker diletakkan?',
        options: [
          'ベッドから すこし とおい ところ',
          'ベッドの すぐ そば',
          'げんかんの ちかく',
          'だいどころの つくえの うえ',
        ],
        optionsId: [
          'Tempat yang agak jauh dari tempat tidur',
          'Tepat di samping tempat tidur',
          'Di dekat pintu masuk',
          'Di atas meja dapur',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menyatakan bahwa ia meletakkan jam weker agak jauh dari tempat tidur agar harus berdiri untuk mematikannya.',
      },
      {
        questionJp: 'あさの じかんを かえて、どう なりましたか。',
        questionId: 'Setelah mengubah kebiasaan paginya, bagaimana hasilnya?',
        options: [
          'でんしゃに おくれる ように なりました',
          'あさごはんを たべなく なりました',
          'よる 一じまで べんきょうできる ように なりました',
          'あさ ゆっくり すごせて、ひるま ねむく ならなく なりました',
        ],
        optionsId: [
          'Menjadi sering terlambat naik kereta',
          'Menjadi tidak makan sarapan',
          'Menjadi bisa belajar sampai pukul 01.00 malam',
          'Bisa melewati pagi dengan santai dan tidak mengantuk di siang hari',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menjelaskan bahwa sekarang ia bisa sarapan santai, membaca berita 15 menit, dan tidak mengantuk saat bekerja di siang hari.',
      },
    ],
  },
  {
    title: 'Jadwal Kuliah dan Kerja Paruh Waktu Semester Ini',
    titleJp: 'こんがっきの だいがくと アルバイトの よてい',
    level: 'hard',
    paragraphs: [
      {
        jp: 'わたしは だいがく 二ねんせいで、こんがっきは とても いそがしいです。げつようびと すいようびと きんようびは、あさ 九じから ゆうがた 四じまで じゅぎょうが あります。その あと、五じから よる 九じまで パンやで アルバイトを します。うちへ かえると 九じはんに なるので、ばんごはんを たべて すぐに やすみます。',
        id: 'Saya mahasiswa tahun kedua dan semester ini sangat sibuk. Pada hari Senin, Rabu, dan Jumat, saya ada kuliah dari pukul 09.00 pagi sampai pukul 16.00 sore. Setelah itu, dari pukul 17.00 sampai 21.00 malam saya kerja paruh waktu di toko roti. Karena sampai rumah pukul 21.30, saya langsung beristirahat setelah makan malam.',
      },
      {
        jp: 'かようびと もくようびは じゅぎょうが ごぜんちゅう だけです。ですから、ひるから としょかんで レポートを かいたり、えいごを べんきょうしたり します。ゆうがたは じかんが ありますから、へやの そうじや せんたくを します。スーパーで やすい やさいを かって、じぶんで ばんごはんを つくるのも たのしいです。',
        id: 'Pada hari Selasa dan Kamis, kuliah saya hanya di pagi hari saja. Oleh karena itu, sejak siang saya menulis laporan dan belajar bahasa Inggris di perpustakaan. Karena sore hari ada waktu luang, saya membersihkan kamar dan mencuci baju. Membeli sayuran murah di supermarket dan memasak makan malam sendiri juga menyenangkan.',
      },
      {
        jp: 'しゅうまつは アルバイトを いれない ことに しています。どようびは ともだちと えいがを みたり、テニスを したり して あそびます。にちようびは すこし べんきょうしてから、らいしゅうの よていを かくにんします。いそがしい ひ と ひまな ひを じょうずに わけると、まいにちが たのしく なります。',
        id: 'Pada akhir pekan saya memutuskan untuk tidak mengambil kerja paruh waktu. Hari Sabtu saya bermain bersama teman, seperti menonton film atau bermain tenis. Hari Minggu setelah belajar sebentar, saya mengecek jadwal untuk minggu depan. Jika membagi hari sibuk dan hari senggang dengan baik, setiap hari menjadi menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'パンやの アルバイトは いっしゅうかんに なんにち しますか。',
        questionId: 'Berapa hari dalam seminggu ia bekerja paruh waktu di toko roti?',
        options: [
          'ふつか',
          'いつか',
          'みっか',
          'よっか',
        ],
        optionsId: [
          'Dua hari',
          'Lima hari',
          'Tiga hari',
          'Empat hari',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menyebutkan bahwa ia kerja paruh waktu setelah kuliah pada hari Senin, Rabu, dan Jumat (3 hari dalam seminggu).',
      },
      {
        questionJp: 'かようびと もくようびの ごごに するのは どれですか。',
        questionId: 'Apa yang ia lakukan pada Selasa dan Kamis siang hingga sore?',
        options: [
          'パンやで アルバイトを します',
          'ともだちと テニスを します',
          'あさから ゆうがたまで じゅぎょうに でます',
          'としょかんで べんきょうしたり、そうじや せんたくを したり します',
        ],
        optionsId: [
          'Kerja paruh waktu di toko roti',
          'Bermain tenis bersama teman',
          'Mengikuti kuliah dari pagi sampai sore',
          'Belajar di perpustakaan, bersih-bersih, dan mencuci baju',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyatakan bahwa pada Selasa dan Kamis setelah kuliah pagi selesai, ia belajar di perpustakaan lalu membersihkan kamar dan mencuci di sore hari.',
      },
      {
        questionJp: 'どうして しゅうまつに アルバイトを しませんか。',
        questionId: 'Apa yang ia lakukan di akhir pekan karena tidak bekerja paruh waktu?',
        options: [
          'あそんだり、べんきょうして らいしゅうの よていを かくにんしたり します',
          'まいにち 九じはんまで アルバイトが あるからです',
          'どようびと にちようびは パンやが やすみだからです',
          'しゅうまつも じゅぎょうが あるからです',
        ],
        optionsId: [
          'Bermain, belajar, dan mengecek jadwal minggu depan',
          'Karena setiap hari ada kerja paruh waktu sampai 21.30',
          'Karena toko roti tutup pada Sabtu dan Minggu',
          'Karena akhir pekan juga ada kuliah',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menjelaskan bahwa ia sengaja tidak mengambil shift akhir pekan agar hari Sabtu bisa bermain bersama teman dan hari Minggu belajar serta mengecek jadwal minggu depan.',
      },
    ],
  },
  {
    title: 'Pengumuman Perubahan Jadwal Kelas Bahasa Jepang',
    titleJp: 'にほんごの じゅぎょうの じかん へんこう',
    level: 'hard',
    paragraphs: [
      {
        jp: 'にほんごクラスの がくせい みなさんへ、らいしゅうの よていの おしらせです。らいしゅうの すいようびは がっこうの やすみの ひなので、じゅぎょうが ありません。その かわりに、きんようびの ごご 一じから 三じまで とくべつな じゅぎょうを します。きょうしつは いつもの 二〇一ではなくて、三〇五ですから きを つけて ください。',
        id: 'Kepada seluruh siswa kelas bahasa Jepang, ini adalah pengumuman jadwal minggu depan. Karena hari Rabu minggu depan adalah hari libur sekolah, tidak ada kelas. Sebagai gantinya, pada hari Jumat pukul 13.00 sampai 15.00 siang akan diadakan kelas khusus. Ruang kelasnya bukan ruang 201 seperti biasa, melainkan ruang 305, jadi harap diperhatikan.',
      },
      {
        jp: 'また、かんじの テストの ひも かわりました。まえの よていでは こんげつの 二十五にちでしたが、らいげつの 二日に なりました。テストの まえの ひまでに、きょうかしょの 五十ページから 八十ページまで ふくしゅうして おいて ください。テストは あさ 十じに はじまりますから、九じ五十ぷんまでに きょうしつに きて ください。',
        id: 'Selain itu, tanggal ujian kanji juga berubah. Pada jadwal sebelumnya adalah tanggal 25 bulan ini, tetapi berubah menjadi tanggal 2 bulan depan. Sebelum hari ujian, tolong pelajari ulang buku pelajaran dari halaman 50 sampai halaman 80. Karena ujian dimulai pukul 10.00 pagi, silakan datang ke ruang kelas paling lambat pukul 09.50.',
      },
      {
        jp: 'もし きんようびの じゅぎょうに こられない がくせいが いたら、もくようびの ひる 十二じまでに せんせいに メールを おくって ください。あとで じゅぎょうの プリントを わたします。しつもんが ある ひとは、じゅぎょうの あとに せんせいの へやへ きて ください。じかんを まちがえない ように、よく かくにんして ください。',
        id: 'Jika ada siswa yang tidak dapat menghadiri kelas hari Jumat, tolong kirim email kepada guru paling lambat hari Kamis pukul 12.00 siang. Nanti lembar materi kelas akan diberikan. Bagi yang memiliki pertanyaan, silakan datang ke ruang guru setelah kelas selesai. Tolong periksa dengan baik agar tidak salah waktu.',
      },
    ],
    questions: [
      {
        questionJp: 'らいしゅうの きんようびの じゅぎょうは どこで しますか。',
        questionId: 'Di mana kelas khusus hari Jumat minggu depan akan dilaksanakan?',
        options: [
          '三〇五の きょうしつ',
          '二〇一の きょうしつ',
          'せんせいの へや',
          'としょかんの へや',
        ],
        optionsId: [
          'Ruang kelas 305',
          'Ruang kelas 201',
          'Ruang guru',
          'Ruang perpustakaan',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menjelaskan bahwa ruang kelas untuk kelas pengganti hari Jumat bukan 201 seperti biasa, melainkan ruang 305.',
      },
      {
        questionJp: 'かんじの テストは いつに なりましたか。',
        questionId: 'Kapan jadwal baru ujian kanji dilaksanakan?',
        options: [
          'こんげつの 二十五にち',
          'らいしゅうの すいようび',
          'らいげつの 二日',
          'らいしゅうの きんようび',
        ],
        optionsId: [
          'Tanggal 25 bulan ini',
          'Hari Rabu minggu depan',
          'Tanggal 2 bulan depan',
          'Hari Jumat minggu depan',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan bahwa ujian kanji yang tadinya tanggal 25 bulan ini diubah menjadi tanggal 2 bulan depan (らいげつの 二日).',
      },
      {
        questionJp: 'きんようびの じゅぎょうを やすむ ひとは いつまでに せんせいに れんらくしますか。',
        questionId: 'Paling lambat kapan siswa yang absen pada kelas hari Jumat harus menghubungi guru?',
        options: [
          'すいようびの ゆうがたまでに',
          'もくようびの ひる 十二じまでに',
          'きんようびの あさ 九じ五十ぷんまでに',
          'テストの まえの ひまでに',
        ],
        optionsId: [
          'Paling lambat Rabu sore',
          'Paling lambat Kamis pukul 12.00 siang',
          'Paling lambat Jumat pukul 09.50 pagi',
          'Paling lambat sehari sebelum ujian',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyatakan bahwa siswa yang tidak bisa hadir hari Jumat harus mengirim email ke guru paling lambat hari Kamis pukul 12.00 siang.',
      },
    ],
  },
  {
    title: 'Akhir Pekan Bersih-Bersih Besar Sebelum Musim Hujan',
    titleJp: 'つゆの まえの おおそうじの しゅうまつ',
    level: 'hard',
    paragraphs: [
      {
        jp: 'らいしゅうから あめが おおい きせつに なります。てんきよほうを みると、こんしゅうの どようびは いちにちじゅう はれでした。ですから、わたしは どようびの あさ はやく おきて、へやの おおそうじを する ことに しました。まず、あさ 八じから カーテンや ふとんを あらって、ベランダに ほしました。',
        id: 'Mulai minggu depan akan memasuki musim yang banyak hujan. Saat melihat prakiraan cuaca, hari Sabtu minggu ini cerah sepanjang hari. Oleh karena itu, saya memutuskan untuk bangun pagi pada hari Sabtu dan melakukan bersih-bersih besar di kamar. Pertama, mulai pukul 08.00 pagi saya mencuci tirai dan futon, lalu menjemurnya di balkon.',
      },
      {
        jp: 'ひるごはんを たべてから、まどと ゆかを きれいに ふきました。その あと、もう きない ふくや よまない ふるい ほんを わけて、おおきい ふくろに いれました。いらない ものが おおくて、ふくろが 三つに なりました。ぜんぶ おわったのは ゆうがた 五じごろでしたが、へやが ひろく なって とても うれしかったです。',
        id: 'Setelah makan siang, saya mengelap jendela dan lantai hingga bersih. Setelah itu, saya memilah pakaian yang sudah tidak dipakai dan buku lama yang tidak dibaca, lalu memasukkannya ke dalam kantong besar. Karena barang yang tidak diperlukan banyak, terkumpul sampai tiga kantong. Semuanya selesai sekitar pukul 17.00 sore, tetapi kamar menjadi luas sehingga saya sangat senang.',
      },
      {
        jp: 'にちようびの あさは、きのう かたづけた ふるい ほんを ちかくの ふるほんやに うりに いきました。すこし おかねが もらえたので、かえりに ケーキと おいしい こうちゃを かいました。ごごは きれいな へやで おんがくを ききながら ゆっくり やすみました。あしたからの しごとも がんばれそうです。',
        id: 'Pada Minggu pagi, saya pergi menjual buku-buku lama yang kemarin dirapikan ke toko buku bekas terdekat. Karena mendapat sedikit uang, dalam perjalanan pulang saya membeli kue dan teh hitam yang enak. Siang harinya saya beristirahat santai di kamar yang bersih sambil mendengarkan musik. Sepertinya saya bisa semangat bekerja mulai besok.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして こんしゅうの どようびに おおそうじを しましたか。',
        questionId: 'Mengapa ia melakukan bersih-bersih besar pada hari Sabtu minggu ini?',
        options: [
          'ともだちが あそびに くるからです',
          'にちようびに しごとが あるからです',
          'へやが せまくて ねられないからです',
          'らいしゅうから あめが おおくて、どようびは はれだったからです',
        ],
        optionsId: [
          'Karena teman akan datang bermain',
          'Karena hari Minggu ada pekerjaan',
          'Karena kamarnya sempit dan tidak bisa tidur',
          'Karena mulai minggu depan banyak hujan dan hari Sabtu cerah',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menyebutkan bahwa minggu depan mulai musim hujan dan prakiraan cuaca menunjukkan hari Sabtu cerah sepanjang hari.',
      },
      {
        questionJp: 'どようびの ごごに しなかった ことは どれですか。',
        questionId: 'Kegiatan manakah yang TIDAK dilakukan pada Sabtu siang hingga sore?',
        options: [
          'まどと ゆかを ふいた',
          'カーテンと ふとんを あらった',
          'きない ふくを わけた',
          'ふるい ほんを ふくろに いれた',
        ],
        optionsId: [
          'Mengelap jendela dan lantai',
          'Mencuci tirai dan futon',
          'Memilah pakaian yang tidak dipakai',
          'Memasukkan buku lama ke kantong',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menyatakan mencuci tirai dan futon dilakukan mulai pukul 08.00 pagi, sedangkan mengelap jendela/lantai dan memilah barang dilakukan setelah makan siang (paragraf 2).',
      },
      {
        questionJp: 'にちようびの あさに した ことは なんですか。',
        questionId: 'Apa yang dilakukan pada hari Minggu pagi?',
        options: [
          'ベランダの ふとんを とりこみました',
          'かいしゃへ しごとに いきました',
          'ふるい ほんを うって、ケーキと こうちゃを かいました',
          'へやの ゆかを もう いちど ふきました',
        ],
        optionsId: [
          'Mengangkat futon di balkon',
          'Pergi bekerja ke kantor',
          'Menjual buku lama lalu membeli kue dan teh hitam',
          'Mengelap lantai kamar sekali lagi',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menjelaskan bahwa pada Minggu pagi ia menjual buku lama ke toko buku bekas dan membeli kue serta teh hitam dalam perjalanan pulang.',
      },
    ],
  },
  {
    title: 'Janji Makan Malam Minggu Depan yang Sulit Diatur',
    titleJp: 'らいしゅうの ばんごはんの やくそく',
    level: 'hard',
    paragraphs: [
      {
        jp: 'らいしゅう、だいがくの ともだち 四にんで ひさしぶりに ばんごはんを たべる やくそくを しました。さいごに みんなで あってから、もう はんとしくらい たちます。でも、みんな まいにち いそがしいですから、いつ あうか きめるのが とても むずかしかったです。きのうの よる、けいたいの グループメッセージで いっしゅうかんの よていを そうだんしました。',
        id: 'Minggu depan, saya dan tiga teman universitas (berempat) berjanji untuk makan malam bersama setelah sekian lama. Sejak terakhir kali kami semua bertemu, sudah berlalu sekitar setengah tahun. Namun, karena semua orang sibuk setiap hari, sangat sulit menentukan kapan harus bertemu. Kemarin malam, kami mendiskusikan jadwal satu minggu melalui pesan grup di ponsel.',
      },
      {
        jp: 'まず、げつようびと かようびは さとうさんが かいしゃの ざんぎょうで よる おそく なります。すいようびは わたしが にほんごの べんきょうかいへ いきますから、むりです。もくようびは リーさんが びょういんへ いかなければ なりません。それに、どようびは けんじさんが かぞくと りょこうに いきます。',
        id: 'Pertama, pada hari Senin dan Selasa, Sato akan pulang larut malam karena lembur di kantor. Hari Rabu saya pergi ke kelompok belajar bahasa Jepang, jadi tidak bisa. Hari Kamis Lee harus pergi ke rumah sakit. Selain itu, pada hari Sabtu Kenji pergi berwisata bersama keluarganya.',
      },
      {
        jp: 'いろいろ はなして、みんなが あいているのは きんようびの よる だけだと わかりました。ですから、らいしゅうの きんようびの よる 七じはんに、えきの きたぐちで あう ことに なりました。みせは けんじさんが きのうのうちに ネットから よやくして くれました。らいしゅうの きんようびが とても たのしみです。',
        id: 'Setelah banyak berdiskusi, kami tahu bahwa waktu luang semua orang hanyalah hari Jumat malam. Oleh karena itu, kami memutuskan bertemu pada Jumat minggu depan pukul 19.30 malam di pintu utara stasiun. Kenji sudah memesankan restorannya lewat internet sejak kemarin. Saya sangat menantikan hari Jumat minggu depan.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして すいようびに あう ことが できませんか。',
        questionId: 'Mengapa mereka tidak bisa bertemu pada hari Rabu?',
        options: [
          'さとうさんが ざんぎょうするからです',
          'わたしが べんきょうかいへ いくからです',
          'リーさんが びょういんへ いくからです',
          'けんじさんが りょこうに いくからです',
        ],
        optionsId: [
          'Karena Sato lembur',
          'Karena saya pergi ke kelompok belajar',
          'Karena Lee pergi ke rumah sakit',
          'Karena Kenji pergi berwisata',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyebutkan bahwa pada hari Rabu, pembicara (わたし) pergi ke kelompok belajar bahasa Jepang sehingga tidak bisa.',
      },
      {
        questionJp: '四にんは いつ どこで あいますか。',
        questionId: 'Kapan dan di mana mereka berempat akan bertemu?',
        options: [
          'もくようびの よる 七じはんに びょういんの まえで',
          'どようびの ゆうがたに レストランの なかで',
          'きんようびの よる 七じに えきの みなみぐちで',
          'きんようびの よる 七じはんに えきの きたぐちで',
        ],
        optionsId: [
          'Kamis malam pukul 19.30 di depan rumah sakit',
          'Sabtu sore di dalam restoran',
          'Jumat malam pukul 19.00 di pintu selatan stasiun',
          'Jumat malam pukul 19.30 di pintu utara stasiun',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyatakan mereka akan bertemu pada Jumat minggu depan pukul 19.30 malam di pintu utara stasiun (えきの きたぐち).',
      },
      {
        questionJp: 'みせは だれが よやくしましたか。',
        questionId: 'Siapa yang memesan restoran?',
        options: [
          'けんじさん',
          'さとうさん',
          'リーさん',
          'わたし',
        ],
        optionsId: [
          'Kenji',
          'Sato',
          'Lee',
          'Saya',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyebutkan bahwa Kenji (けんじさん) yang memesan restoran lewat internet sejak kemarin.',
      },
    ],
  },
  {
    title: 'Perbedaan Hari Sibuk dan Hari Senggang di Kantor',
    titleJp: 'かいしゃの いそがしい ひ と ひまな ひ',
    level: 'hard',
    paragraphs: [
      {
        jp: 'わたしの かいしゃは まいしゅう げつようびと きんようびが いちばん いそがしいです。げつようびは あさ 九じから ながい かいぎが 二つ あります。ひるごはんを ゆっくり たべる じかんも なくて、いつも コンビニの おにぎりを 十五ふんで たべます。しごとが おわるのは たいがい よる 八じごろです。',
        id: 'Di kantor saya, setiap minggu hari Senin dan Jumat adalah hari yang paling sibuk. Hari Senin ada dua rapat panjang mulai pukul 09.00 pagi. Saya bahkan tidak punya waktu makan siang dengan santai, sehingga selalu makan onigiri minimarket dalam 15 menit. Pekerjaan biasanya baru selesai sekitar pukul 20.00 malam.',
      },
      {
        jp: 'でも、かようびと すいようびは あまり いそがしく ありません。かいぎが ないので、じぶんの ペースで しごとを する ことが できます。この ふつかかんは ゆうがた 五じに かいしゃを でて、ちかくの プールで 三十分 およぎます。その あと うちへ かえって、あたたかい ばんごはんを つくります。',
        id: 'Akan tetapi, hari Selasa dan Rabu tidak terlalu sibuk. Karena tidak ada rapat, saya bisa bekerja sesuai ritme saya sendiri. Pada dua hari ini saya pulang kantor pukul 17.00 sore lalu berenang selama 30 menit di kolam renang terdekat. Setelah itu saya pulang ke rumah dan memasak makan malam yang hangat.',
      },
      {
        jp: 'もくようびは らいしゅうの しりょうを つくる ひなので、すこし いそがしいですが、六じはんには かえれます。よるは へやで おちゃを のみながら すきな ほんを 三十分 よんで、十じはんに ねます。まいにち おなじ じかんに ねる ように してから、いそがしい ひも げんきに はたらける ように なりました。これからも しごとと やすみの バランスを たいせつに したいです。',
        id: 'Hari Kamis adalah hari membuat materi untuk minggu depan, jadi sedikit sibuk, tetapi saya bisa pulang pukul 18.30. Malamnya saya minum teh di kamar sambil membaca buku kesukaan selama 30 menit, lalu tidur pukul 22.30. Sejak berusaha tidur pada jam yang sama setiap hari, saya bisa bekerja dengan bugar bahkan di hari yang sibuk. Ke depannya juga saya ingin menjaga keseimbangan antara pekerjaan dan istirahat.',
      },
    ],
    questions: [
      {
        questionJp: 'げつようびの ひるごはんは どうしますか。',
        questionId: 'Bagaimana ia makan siang pada hari Senin?',
        options: [
          'かいしゃの しょくどうで ゆっくり たべます',
          'うちから もって きた おべんとうを たべます',
          'コンビニの おにぎりを 十五ふんで たべます',
          'いそがしいので なにも たべません',
        ],
        optionsId: [
          'Makan dengan santai di kantin kantor',
          'Makan bekal yang dibawa dari rumah',
          'Makan onigiri minimarket dalam 15 menit',
          'Tidak makan apa-apa karena sibuk',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menyebutkan bahwa pada hari Senin tidak ada waktu makan siang santai, jadi ia makan onigiri minimarket dalam 15 menit.',
      },
      {
        questionJp: 'プールで およぐのは なんようびですか。',
        questionId: 'Hari apa saja ia berenang di kolam renang?',
        options: [
          'かようびと すいようび',
          'げつようびと きんようび',
          'もくようびと きんようび',
          'どようびと にちようび',
        ],
        optionsId: [
          'Selasa dan Rabu',
          'Senin dan Jumat',
          'Kamis dan Jumat',
          'Sabtu dan Minggu',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menyatakan bahwa pada hari Selasa dan Rabu ia pulang pukul 17.00 dan berenang 30 menit di kolam renang terdekat.',
      },
      {
        questionJp: 'いそがしい ひも げんきに はたらける りゆうは なんですか。',
        questionId: 'Apa alasan ia tetap bisa bekerja dengan bugar di hari yang sibuk?',
        options: [
          'まいにち プールで およいで いるからです',
          'まいにち おなじ じかんに ねる ように しているからです',
          'もくようびに やすみを とって いるからです',
          'まいあさ コーヒーを のんで いるからです',
        ],
        optionsId: [
          'Karena berenang di kolam renang setiap hari',
          'Karena berusaha tidur pada jam yang sama setiap hari',
          'Karena mengambil cuti pada hari Kamis',
          'Karena minum kopi setiap pagi',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menjelaskan bahwa sejak ia berusaha tidur pada jam yang sama setiap hari (pukul 22.30), ia bisa bekerja dengan bugar di hari sibuk.',
      },
    ],
  },
  {
    title: 'Rencana Liburan Panjang Tiga Hari Bulan Depan',
    titleJp: 'らいげつの みっかかんの やすみの よてい',
    level: 'hard',
    paragraphs: [
      {
        jp: 'らいげつは どようびから げつようびまで みっかかん やすみが つづきます。いつも やすみが みじかいので、こんかいは ともだちの ユナさんと きょうとへ りょこうに いく ことに しました。どようびの あさ 七じの しんかんせんに のって、十じまえに きょうとに つく よていです。ホテルに にもつを おいてから、ふるい おてらを みます。',
        id: 'Bulan depan ada libur berturut-turut selama tiga hari dari Sabtu sampai Senin. Karena biasanya liburan singkat, kali ini saya memutuskan pergi berwisata ke Kyoto bersama teman saya, Yuna. Kami berencana naik shinkansen pukul 07.00 pagi pada hari Sabtu dan tiba di Kyoto sebelum pukul 10.00. Setelah menaruh barang di hotel, kami akan melihat kuil-kuil tua.',
      },
      {
        jp: 'にちようびは あさ はやく おきて、ひとが すくない うちに ゆうめいな にわを さんぽしたいです。ひるは わしょくの レストランで おいしい りょうりを たべます。ごごは かわの ちかくを あるいたり、かぞくや かいしゃの ひとに おみやげを かったり します。しゃしんも たくさん とる つもりです。',
        id: 'Pada hari Minggu kami ingin bangun pagi dan berjalan-jalan di taman terkenal selagi masih sedikit orang. Siangnya kami akan makan masakan lezat di restoran masakan Jepang. Sorenya kami akan berjalan di dekat sungai serta membeli oleh-oleh untuk keluarga dan rekan kantor. Kami juga berencana mengambil banyak foto.',
      },
      {
        jp: 'げつようびは よるまで きょうとに いる ことも できますが、ごご 二じの でんしゃで かえります。どうしてかというと、かようびの あさから たいせつな しごとが あるからです。ゆうがた 六じまえに うちへ かえって、せんたくを したり はやく ねたり したいと おもっています。たのしみですが、からだも たいせつに したいです。',
        id: 'Pada hari Senin sebenarnya kami bisa tinggal di Kyoto sampai malam, tetapi kami akan pulang dengan kereta pukul 14.00 siang. Alasannya karena mulai Selasa pagi ada pekerjaan yang penting. Saya ingin pulang ke rumah sebelum pukul 18.00 sore, mencuci baju, dan tidur lebih awal. Meskipun sangat menantikannya, saya juga ingin menjaga kesehatan tubuh.',
      },
    ],
    questions: [
      {
        questionJp: 'どようびの あさ、きょうとに ついたら まず なにを しますか。',
        questionId: 'Pada Sabtu pagi, setelah tiba di Kyoto, apa yang pertama kali akan mereka lakukan?',
        options: [
          'わしょくの レストランで ひるごはんを たべます',
          'おみやげを かいに いきます',
          'ゆうめいな にわを さんぽします',
          'ホテルに にもつを おきます',
        ],
        optionsId: [
          'Makan siang di restoran masakan Jepang',
          'Pergi membeli oleh-oleh',
          'Berjalan-jalan di taman terkenal',
          'Menaruh barang di hotel',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menyebutkan bahwa setelah tiba di Kyoto sebelum pukul 10.00, mereka akan menaruh barang di hotel terlebih dahulu baru melihat kuil tua.',
      },
      {
        questionJp: 'どうして にちようびの あさ はやく おきたいですか。',
        questionId: 'Mengapa mereka ingin bangun pagi pada hari Minggu?',
        options: [
          'あさ 七じの しんかんせんに のるからです',
          'レストランが すぐに こむからです',
          'ひとが すくない うちに にわを さんぽしたいからです',
          'ごご 二じの でんしゃで かえるからです',
        ],
        optionsId: [
          'Karena naik shinkansen pukul 07.00 pagi',
          'Karena restoran cepat penuh',
          'Karena ingin berjalan-jalan di taman selagi masih sedikit orang',
          'Karena pulang dengan kereta pukul 14.00 siang',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyatakan bahwa pada Minggu pagi mereka ingin bangun awal untuk berjalan-jalan di taman terkenal selagi orang masih sedikit.',
      },
      {
        questionJp: 'どうして げつようびは ごご 二じの でんしゃで かえりますか。',
        questionId: 'Mengapa pada hari Senin mereka pulang naik kereta pukul 14.00 siang?',
        options: [
          'かようびの あさから たいせつな しごとが あるからです',
          'ユナさんが げつようびの よるに アルバイトが あるからです',
          'よるの しんかんせんが たかいからです',
          'ホテルが ごご 二じまでだからです',
        ],
        optionsId: [
          'Karena mulai Selasa pagi ada pekerjaan penting',
          'Karena Yuna ada kerja paruh waktu pada Senin malam',
          'Karena shinkansen malam mahal',
          'Karena hotelnya hanya sampai pukul 14.00',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menjelaskan alasannya pulang lebih cepat adalah karena ada pekerjaan penting mulai Selasa pagi sehingga ingin mencuci dan tidur awal.',
      },
    ],
  },
  {
    title: 'Aturan Jam Penggunaan Ruang Belajar Bersama',
    titleJp: 'べんきょうしつの つかいかたの おしらせ',
    level: 'hard',
    paragraphs: [
      {
        jp: 'だいがくの べんきょうしつを つかう みなさんへ、じかんと ルールの おしらせです。この へやは げつようびから きんようびまで あさ 七じから よる 十じまで つかえます。どようびと にちようびは あさ 九じから よる 八じまでです。まいつき さいごの にちようびは おおそうじの ために やすみですから、つかえません。',
        id: 'Kepada semua pengguna ruang belajar universitas, ini adalah pengumuman waktu dan aturan. Ruangan ini dapat digunakan dari Senin sampai Jumat pukul 07.00 pagi hingga 22.00 malam. Pada hari Sabtu dan Minggu buka pukul 09.00 pagi hingga 20.00 malam. Hari Minggu terakhir setiap bulan tutup untuk bersih-bersih besar, sehingga tidak dapat digunakan.',
      },
      {
        jp: 'べんきょうしつの なかでは しずかに して ください。けいたいでんわの おとは けして おいて ください。でんわで はなしたい ときは、かならず ろうかに でて ください。また、へやの なかで たべものを たべては いけませんが、みずや おちゃは のんでも いいです。',
        id: 'Di dalam ruang belajar, harap tenang. Tolong matikan suara ponsel Anda. Ketika ingin berbicara di telepon, pastikan keluar ke koridor. Selain itu, tidak boleh makan makanan di dalam ruangan, tetapi air putih atau teh boleh diminum.',
      },
      {
        jp: 'かえる まえに、じぶんが つかった つくえの うえを きれいにして ください。ごみや わすれものが ないか よく みてから でて ください。また、よる 十じに でんきを けしますから、九じ五十ぷんまでに かえる じゅんびを おわらせて ください。みんなで きもちよく べんきょうしましょう。',
        id: 'Sebelum pulang, tolong bersihkan meja yang telah Anda gunakan. Periksa dengan baik agar tidak ada sampah atau barang tertinggal sebelum keluar. Selain itu, karena lampu dimatikan pada pukul 22.00 malam, tolong selesaikan persiapan pulang paling lambat pukul 21.50. Mari belajar dengan nyaman bersama-sama.',
      },
    ],
    questions: [
      {
        questionJp: 'この べんきょうしつが つかえない ひは いつですか。',
        questionId: 'Kapan ruang belajar ini tidak dapat digunakan?',
        options: [
          'まいつき さいごの にちようび',
          'まいしゅう どようびと にちようび',
          'まいつき はじめの げつようび',
          'まいしゅう きんようびの よる',
        ],
        optionsId: [
          'Hari Minggu terakhir setiap bulan',
          'Setiap hari Sabtu dan Minggu',
          'Hari Senin pertama setiap bulan',
          'Setiap hari Jumat malam',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan bahwa hari Minggu terakhir setiap bulan tutup untuk bersih-bersih besar sehingga tidak bisa dipakai.',
      },
      {
        questionJp: 'でんわで はなしたい ときは どうしますか。',
        questionId: 'Apa yang harus dilakukan jika ingin berbicara di telepon?',
        options: [
          'ちいさい こえで つくえで はなします',
          'かならず ろうかに でて はなします',
          'よる 八じの あとに はなします',
          'けいたいの おとを おおきく します',
        ],
        optionsId: [
          'Berbicara di meja dengan suara pelan',
          'Pastikan keluar ke koridor untuk berbicara',
          'Berbicara setelah pukul 20.00 malam',
          'Membesarkan suara ponsel',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyatakan bahwa jika ingin berbicara di telepon, harus keluar ke koridor (かならず ろうかに でて ください).',
      },
      {
        questionJp: 'へいじつの よる、なんじまでに かえる じゅんびを おわらせますか。',
        questionId: 'Pada malam hari kerja, paling lambat jam berapa harus menyelesaikan persiapan pulang?',
        options: [
          'よる 八じまでに',
          'よる 九じまでに',
          'よる 十じまでに',
          'よる 九じ五十ぷんまでに',
        ],
        optionsId: [
          'Paling lambat pukul 20.00 malam',
          'Paling lambat pukul 21.00 malam',
          'Paling lambat pukul 22.00 malam',
          'Paling lambat pukul 21.50 malam',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menjelaskan bahwa lampu dimatikan pukul 22.00, jadi persiapan pulang harus selesai paling lambat pukul 21.50.',
      },
    ],
  },
  {
    title: 'Jadwal Harian Baru Setelah Pindah Rumah',
    titleJp: 'ひっこしの あとの あたらしい まいにち',
    level: 'hard',
    paragraphs: [
      {
        jp: 'せんげつ、えきの ちかくの あたらしい アパートに ひっこしました。まえの うちは えきから あるいて 三十分 かかりましたから、まいあさ 五じはんに おきなければ なりませんでした。かいしゃから かえるのも よる 九じごろで、じぶんの じかんが ほとんど ありませんでした。いつも つかれていて、しゅうまつは ねて ばかり いました。',
        id: 'Bulan lalu, saya pindah ke apartemen baru yang dekat dengan stasiun. Rumah saya sebelumnya membutuhkan 30 menit berjalan kaki dari stasiun, sehingga saya harus bangun pukul 05.30 setiap pagi. Pulang dari kantor pun sekitar pukul 21.00 malam, sehingga hampir tidak punya waktu untuk diri sendiri. Saya selalu lelah dan saat akhir pekan hanya tidur terus.',
      },
      {
        jp: 'いまの アパートは えきまで あるいて 五ふん だけです。ですから、あさ 六じ四十五ふんに おきても じゅうぶん まに あいます。あさ じかんが できたので、まいにち コーヒーを いれて トーストと たまごを たべています。まえは えきで パンを かって いそいで たべて いましたが、いまの ほうが ずっと いいです。',
        id: 'Apartemen sekarang hanya 5 menit berjalan kaki ke stasiun. Oleh karena itu, bangun pukul 06.45 pagi pun sangat cukup waktunya. Karena ada waktu di pagi hari, setiap hari saya menyeduh kopi serta makan roti panggang dan telur. Dulu saya membeli roti di stasiun dan memakannya terburu-buru, tetapi sekarang jauh lebih baik.',
      },
      {
        jp: 'よるも 七じはんには うちへ かえる ことが できます。ばんごはんを たべてから、ちかくの こうえんを 二十分 はしる ように しました。シャワーを あびて、十一じに ねます。やちんは まえより すこし たかく なりましたが、まいにち げんきで たのしいので、ひっこして ほんとうに よかったです。',
        id: 'Malam hari pun saya bisa pulang ke rumah pada pukul 19.30. Setelah makan malam, saya membiasakan lari selama 20 menit di taman terdekat. Saya mandi shower lalu tidur pukul 23.00. Uang sewanya memang sedikit lebih mahal dari sebelumnya, tetapi karena setiap hari bugar dan menyenangkan, saya benar-benar bersyukur sudah pindah rumah.',
      },
    ],
    questions: [
      {
        questionJp: 'まえの うちでは どうして あさ 五じはんに おきて いましたか。',
        questionId: 'Di rumah sebelumnya, mengapa ia bangun pukul 05.30 pagi?',
        options: [
          'あさごはんを つくる ためです',
          'こうえんを はしる ためです',
          'えきまで あるいて 三十分 かかったからです',
          'かいしゃが 七じに はじまったからです',
        ],
        optionsId: [
          'Untuk membuat sarapan',
          'Untuk lari di taman',
          'Karena berjalan kaki ke stasiun memakan waktu 30 menit',
          'Karena kantor mulai pukul 07.00',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menjelaskan bahwa rumah sebelumnya berjarak 30 menit jalan kaki dari stasiun sehingga harus bangun pukul 05.30.',
      },
      {
        questionJp: 'ひっこしの あと、よるの せいかつは どう かわりましたか。',
        questionId: 'Setelah pindah rumah, bagaimana perubahan rutinitas malamnya?',
        options: [
          'よる 九じごろに うちへ かえる ように なりました',
          'えきで パンを かって たべる ように なりました',
          'しゅうまつに ねて ばかり いる ように なりました',
          '七じはんに かえって、ばんごはんの あと こうえんを はしる ように なりました',
        ],
        optionsId: [
          'Menjadi pulang ke rumah sekitar pukul 21.00 malam',
          'Menjadi membeli roti di stasiun untuk dimakan',
          'Menjadi hanya tidur terus di akhir pekan',
          'Pulang pukul 19.30 dan lari di taman setelah makan malam',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyebutkan bahwa sekarang ia pulang pukul 19.30 dan setelah makan malam berlari 20 menit di taman terdekat.',
      },
      {
        questionJp: 'あたらしい アパートについて ただしい ものは どれですか。',
        questionId: 'Manakah pernyataan yang benar mengenai apartemen barunya?',
        options: [
          'やちんは まえより やすいです',
          'やちんは すこし たかいですが、まいにち たのしいです',
          'えきから あるいて 十五ふん かかります',
          'ちかくに こうえんが ありません',
        ],
        optionsId: [
          'Uang sewanya lebih murah dari sebelumnya',
          'Uang sewanya sedikit lebih mahal, tetapi setiap hari menyenangkan',
          'Memakan waktu 15 menit jalan kaki dari stasiun',
          'Tidak ada taman di dekatnya',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyatakan bahwa uang sewanya sedikit lebih mahal daripada sebelumnya, tetapi setiap hari bugar dan menyenangkan sehingga ia senang pindah.',
      },
    ],
  },
  {
    title: 'Persiapan Ulang Tahun Adik di Hari Libur',
    titleJp: 'やすみの ひの いもうとの たんじょうび',
    level: 'hard',
    paragraphs: [
      {
        jp: 'こんしゅうの どようびは いもうとの じゅうごさいの たんじょうびでした。わたしは きんようびの じゅぎょうが おわってから、えきの デパートへ プレゼントを かいに いきました。いもうとは えを かくのが すきですから、きれいな いろえんぴつと スケッチブックを えらびました。おかねが たりるか しんぱいでしたが、ちょうど ありました。',
        id: 'Hari Sabtu minggu ini adalah ulang tahun adik perempuan saya yang ke-15. Setelah kuliah selesai pada hari Jumat, saya pergi ke department store di stasiun untuk membeli hadiah. Karena adik suka menggambar, saya memilih pensil warna yang bagus dan buku sketsa. Saya sempat khawatir apakah uangnya cukup, tetapi ternyata pas.',
      },
      {
        jp: 'どようびの あさは、おじいさんと おばあさんも うちに くるので、かぞく みんなで そうじを しました。あさ 九じから げんかんと リビングを きれいにして、ははと いっしょに カレーと サラダを つくりました。ごご 一じごろ おじいさんと おばあさんが きて、二じから たんじょうびパーティーが はじまりました。いもうとは プレゼントを あけて、とても うれしそうに わらいました。',
        id: 'Pada Sabtu pagi, karena kakek dan nenek juga datang ke rumah, seluruh keluarga bersih-bersih bersama. Mulai pukul 09.00 pagi kami membersihkan pintu masuk dan ruang tamu, lalu saya membuat kari dan salad bersama ibu. Sekitar pukul 13.00 siang kakek dan nenek datang, dan pukul 14.00 pesta ulang tahun dimulai. Adik membuka hadiahnya dan tersenyum dengan sangat gembira.',
      },
      {
        jp: 'パーティーは ゆうがた 六じごろ おわりました。おじいさんと おばあさんを えきまで おくってから、みんなで さらを あらいました。きのうは いちにちじゅう うごいて つかれましたから、きょうの にちようびは うちで ゆっくり しています。いもうとは さっそく あたらしい いろえんぴつで かぞくの えを かいて います。',
        id: 'Pesta selesai sekitar pukul 18.00 sore. Setelah mengantar kakek dan nenek sampai stasiun, kami semua mencuci piring bersama. Karena kemarin bergerak seharian dan lelah, hari Minggu ini kami bersantai di rumah. Adik langsung menggambar lukisan keluarga dengan pensil warna barunya.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしは いつ プレゼントを かいましたか。',
        questionId: 'Kapan saya membeli hadiah untuk adik?',
        options: [
          'どようびの あさ 九じに',
          'きんようびの じゅぎょうの あとに',
          'どようびの ごご 二じまえに',
          'にちようびの ひるに',
        ],
        optionsId: [
          'Sabtu pagi pukul 09.00',
          'Hari Jumat setelah kuliah selesai',
          'Sabtu siang sebelum pukul 14.00',
          'Minggu siang',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menyebutkan bahwa pembicara pergi membeli hadiah ke department store pada hari Jumat setelah kuliah selesai.',
      },
      {
        questionJp: 'たんじょうびパーティーは なんじから はじまりましたか。',
        questionId: 'Pesta ulang tahun dimulai pukul berapa?',
        options: [
          'ごご 二じから',
          'ごご 一じから',
          'あさ 九じから',
          'ゆうがた 六じから',
        ],
        optionsId: [
          'Mulai pukul 14.00 siang',
          'Mulai pukul 13.00 siang',
          'Mulai pukul 09.00 pagi',
          'Mulai pukul 18.00 sore',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menyatakan kakek dan nenek datang sekitar pukul 13.00, lalu pesta ulang tahun dimulai pukul 14.00 (二じから).',
      },
      {
        questionJp: 'きょうの にちようび、いもうとは なにを して いますか。',
        questionId: 'Pada hari Minggu ini, apa yang sedang dilakukan adik perempuan?',
        options: [
          'おじいさんの うちへ あそびに いって います',
          'ははと カレーを つくって います',
          'あたらしい いろえんぴつで かぞくの えを かいて います',
          'えきの デパートへ かいものに いって います',
        ],
        optionsId: [
          'Pergi bermain ke rumah kakek',
          'Membuat kari bersama ibu',
          'Menggambar lukisan keluarga dengan pensil warna baru',
          'Pergi berbelanja ke department store stasiun',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyebutkan bahwa hari Minggu ini adik langsung menggambar lukisan keluarga menggunakan pensil warna barunya.',
      },
    ],
  },
  {
    title: 'Mengatur Waktu dengan Buku Catatan dan Kalender Ponsel',
    titleJp: 'てちょうと けいたいの カレンダーの つかいかた',
    level: 'hard',
    paragraphs: [
      {
        jp: 'わたしは まえ、やくそくや しゅくだいの じかんを よく わすれました。あたまで おぼえようと しましたが、いそがしいと すぐに わすれて しまいます。ある ひ、ともだちとの ばんごはんの やくそくを わすれて、とても こまりました。それから、てちょうと けいたいの カレンダーの りょうほうを つかう ことに しました。',
        id: 'Dulu, saya sering lupa waktu janji atau pekerjaan rumah. Saya mencoba mengingatnya di kepala, tetapi saat sibuk langsung lupa. Suatu hari, saya melupakan janji makan malam dengan teman dan menjadi sangat repot. Sejak saat itu, saya memutuskan menggunakan keduanya: buku catatan dan kalender ponsel.',
      },
      {
        jp: 'まいばん ねる まえに、てちょうに あした する ことを かきます。あさ、ひる、よるの 三つに わけて かくと、いちにちの ながれが よく わかります。たとえば、「あさ せんたく」「ひる ぎんこうへ いく」「よる かんじの べんきょう」の ように みじかく かきます。おわった ことに しるしを つけると、とても きもちが いいです。',
        id: 'Setiap malam sebelum tidur, saya menulis hal-hal yang akan dilakukan besok di buku catatan. Jika ditulis terbagi menjadi tiga—pagi, siang, dan malam—alur satu hari menjadi sangat jelas. Misalnya, saya menulis singkat seperti "pagi: mencuci", "siang: ke bank", "malam: belajar kanji". Memberi tanda pada hal yang sudah selesai terasa sangat menyenangkan.',
      },
      {
        jp: 'いっぽうで、らいしゅうや らいげつの たいせつな やくそくは けいたいの カレンダーに いれます。けいたいなら、やくそくの 一じかんまえに アラームが なりますから、ぜったいに わすれません。びょういんの よやくや ともだちの たんじょうびも ぜんぶ けいたいに いれて あります。この ほうほうを はじめてから、じかんを じょうずに つかえる ように なりました。',
        id: 'Di sisi lain, janji penting minggu depan atau bulan depan saya masukkan ke kalender ponsel. Jika menggunakan ponsel, alarm akan berbunyi satu jam sebelum janji, sehingga pasti tidak lupa. Janji dokter maupun ulang tahun teman semuanya saya masukkan ke ponsel. Sejak memulai cara ini, saya menjadi bisa mengatur waktu dengan baik.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして てちょうと けいたいの カレンダーを つかう ように なりましたか。',
        questionId: 'Mengapa ia mulai menggunakan buku catatan dan kalender ponsel?',
        options: [
          'あたらしい てちょうを プレゼントに もらったからです',
          'かいしゃの ひとに つかう ように いわれたからです',
          'けいたいを あたらしく かったからです',
          'ともだちとの やくそくを わすれて こまったからです',
        ],
        optionsId: [
          'Karena mendapat hadiah buku catatan baru',
          'Karena disuruh menggunakannya oleh orang kantor',
          'Karena baru membeli ponsel baru',
          'Karena pernah repot akibat melupakan janji dengan teman',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menjelaskan bahwa suatu hari ia melupakan janji makan malam dengan teman dan sangat repot, sehingga mulai memakai buku catatan dan kalender ponsel.',
      },
      {
        questionJp: 'てちょうには いつ なにを かきますか。',
        questionId: 'Kapan dan apa yang ia tulis di buku catatannya?',
        options: [
          'まいあさ おきてから、きょうの ニュースを かきます',
          'しゅうまつに らいげつの たんじょうびを かきます',
          'まいばん ねる まえに、あした する ことを 三つに わけて かきます',
          'ひるごはんの あとに、ともだちの やくそくを かきます',
        ],
        optionsId: [
          'Setiap pagi setelah bangun, menulis berita hari ini',
          'Di akhir pekan, menulis ulang tahun bulan depan',
          'Setiap malam sebelum tidur, menulis tugas besok dibagi menjadi tiga waktu',
          'Setelah makan siang, menulis janji dengan teman',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan bahwa setiap malam sebelum tidur ia menulis hal yang akan dilakukan besok di buku catatan, dibagi menjadi pagi, siang, dan malam.',
      },
      {
        questionJp: 'けいたいの カレンダーの いい ところは なんですか。',
        questionId: 'Apa kelebihan dari kalender ponsel menurut cerita tersebut?',
        options: [
          'おわった ことに しるしを つけやすい ところです',
          'やくそくの 一じかんまえに アラームが なる ところです',
          'あさ ひる よるの 三つに わけられる ところです',
          'かみなので どこでも かきやすい ところです',
        ],
        optionsId: [
          'Mudah memberi tanda pada hal yang sudah selesai',
          'Alarm berbunyi satu jam sebelum janji',
          'Bisa dibagi menjadi tiga bagian: pagi, siang, malam',
          'Karena dari kertas sehingga mudah ditulis di mana saja',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyatakan bahwa kelebihan kalender ponsel adalah alarm berbunyi satu jam sebelum janji sehingga tidak akan lupa.',
      },
    ],
  },
];
