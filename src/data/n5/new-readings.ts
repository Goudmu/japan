import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_NEW_READINGS_BY_UNIT: Record<string, QuizReadingRaw[]> = {
  // =========================================================================
  // UNIT 1: Salam Kenal & Kehidupan Sosial
  // =========================================================================
  'n5-unit-1': [
    // 1. easy
    {
      title: 'Tetangga Baru di Apartemen',
      titleJp: 'アパートの新しいとなりの人',
      paragraphs: [
        {
          jp: '先週の土曜日、わたしのアパートのとなりの部屋に新しい人が引っ越してきました。名前は山田さんです。山田さんは二十六歳で、北海道から東京へ来ました。今は駅の近くの銀行で働いています。とても明るくて、やさしい人です。',
          id: 'Sabtu minggu lalu, seorang penghuni baru pindah ke kamar sebelah di apartemen saya. Namanya Yamada. Yamada berusia dua puluh enam tahun dan datang ke Tokyo dari Hokkaido. Sekarang dia bekerja di bank dekat stasiun. Dia orang yang sangat ceria dan baik hati.',
        },
        {
          jp: '日曜日の午後、山田さんがわたしの部屋へあいさつに来ました。「これからよろしくお願いします」と言って、北海道のクッキーをくれました。わたしは「こちらこそ、よろしくお願いします」と答えました。それから、二人で三十分ぐらい玄関で話しました。山田さんは料理が好きだと言いました。',
          id: 'Pada Minggu siang, Yamada datang ke kamar saya untuk menyapa. Sambil berkata "Mohon kerja samanya mulai sekarang", dia memberi saya kue kering dari Hokkaido. Saya menjawab, "Sama-sama, mohon kerja samanya." Setelah itu, kami berdua mengobrol sekitar tiga puluh menit di pintu masuk. Yamada mengatakan bahwa dia suka memasak.',
        },
        {
          jp: '今朝、アパートの前でまた山田さんに会いました。山田さんは大きい黒いカバンを持っていました。二人で駅までいっしょに歩きました。来週の日曜日に、近くの喫茶店でいっしょにコーヒーを飲むやくそくをしました。新しい友だちができて、とてもうれしいです。',
          id: 'Tadi pagi, saya bertemu Yamada lagi di depan apartemen. Yamada membawa tas hitam yang besar. Kami berdua berjalan kaki bersama sampai ke stasiun. Kami membuat janji untuk minum kopi bersama di kafe dekat sini hari Minggu depan. Saya sangat senang karena mendapat teman baru.',
        },
      ],
      questions: [
        {
          questionJp: '山田さんはどこから来ましたか。',
          questionId: 'Dari mana Yamada berasal?',
          options: [
            '大阪から来ました。',
            '北海道から来ました。',
            '京都から来ました。',
            '沖縄から来ました。',
          ],
          optionsId: [
            'Datang dari Osaka.',
            'Datang dari Hokkaido.',
            'Datang dari Kyoto.',
            'Datang dari Okinawa.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 1 disebutkan 「山田さんは二十六歳で、北海道から東京へ来ました」 (Yamada berusia 26 tahun dan datang ke Tokyo dari Hokkaido).',
        },
        {
          questionJp: '日曜日の午後、山田さんは何をくれましたか。',
          questionId: 'Pada Minggu siang, apa yang diberikan Yamada?',
          options: [
            '北海道のクッキーをくれました。',
            'あたたかいコーヒーをくれました。',
            '黒いカバンをくれました。',
            '料理の本をくれました。',
          ],
          optionsId: [
            'Memberi kue kering Hokkaido.',
            'Memberi kopi hangat.',
            'Memberi tas hitam.',
            'Memberi buku masakan.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 2 dijelaskan 「北海道のクッキーをくれました」 (Dia memberi saya kue kering dari Hokkaido).',
        },
        {
          questionJp: '来週の日曜日、二人は何をしますか。',
          questionId: 'Hari Minggu depan, apa yang akan mereka berdua lakukan?',
          options: [
            'いっしょに銀行へ行きます。',
            '部屋で料理を作ります。',
            '喫茶店でコーヒーを飲みます。',
            '北海道へ旅行に行きます。',
          ],
          optionsId: [
            'Pergi ke bank bersama.',
            'Memasak di kamar.',
            'Minum kopi di kafe.',
            'Pergi berwisata ke Hokkaido.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 3 tertulis 「来週の日曜日に、近くの喫茶店でいっしょにコーヒーを飲むやくそくをしました」 (Kami berjanji minum kopi bersama di kafe dekat sini hari Minggu depan).',
        },
      ],
      level: 'easy',
    },

    // 2. easy
    {
      title: 'Sahabat dari Klub Fotografi',
      titleJp: '写真サークルの親友',
      paragraphs: [
        {
          jp: 'わたしは大学の写真サークルに入っています。サークルには二十人ぐらい学生がいます。その中で、わたしの一番の親友はブディさんです。ブディさんはインドネシアのスラバヤから来た留学生です。背が高くて、いつもカメラを持っています。',
          id: 'Saya tergabung dalam klub fotografi universitas. Di klub ini ada sekitar dua puluh mahasiswa. Di antara mereka, sahabat terbaik saya adalah Budi. Budi adalah mahasiswa asing yang datang dari Surabaya, Indonesia. Dia tinggi dan selalu membawa kamera.',
        },
        {
          jp: 'ブディさんは風景の写真をとるのがとても上手です。毎週木曜日の夕方、サークルの部屋でみんなで写真を見ます。ブディさんの写真はいつもきれいなので、みんながほめます。わからない日本語があるとき、ブディさんはよくわたしに聞きます。わたしもブディさんから少しインドネシア語を習っています。',
          id: 'Budi sangat pandai memotret foto pemandangan. Setiap Kamis sore, kami semua melihat foto-foto di ruang klub. Karena foto-foto Budi selalu indah, semua orang memujinya. Ketika ada bahasa Jepang yang tidak dimengerti, Budi sering bertanya kepada saya. Saya juga belajar sedikit bahasa Indonesia dari Budi.',
        },
        {
          jp: '今度の土曜日、わたしとブディさんは公園へ写真をとりに行きます。朝の九時に大学の正門の前で会います。ひるごはんは公園の近くの小さい店でラーメンを食べるつもりです。ブディさんは「日本の秋の空をとるのが楽しみです」と言いました。いい写真がたくさんとれるといいと思います。',
          id: 'Sabtu ini, saya dan Budi akan pergi ke taman untuk mengambil foto. Kami akan bertemu pukul sembilan pagi di depan gerbang utama universitas. Untuk makan siang, kami berencana makan ramen di kedai kecil dekat taman. Budi berkata, "Saya tidak sabar memotret langit musim gugur Jepang." Saya harap kami bisa mengambil banyak foto yang bagus.',
        },
      ],
      questions: [
        {
          questionJp: 'ブディさんはどんな写真をとるのが上手ですか。',
          questionId: 'Foto seperti apa yang mahir diambil oleh Budi?',
          options: [
            '食べ物の写真です。',
            '動物の写真です。',
            '人の写真です。',
            '風景の写真です。',
          ],
          optionsId: [
            'Foto makanan.',
            'Foto hewan.',
            'Foto orang.',
            'Foto pemandangan.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 2 disebutkan 「ブディさんは風景の写真をとるのがとても上手です」 (Budi sangat pandai memotret foto pemandangan).',
        },
        {
          questionJp: '今度の土曜日、二人はどこで会いますか。',
          questionId: 'Sabtu ini, di mana mereka berdua akan bertemu?',
          options: [
            'ラーメン屋の前です。',
            '大学の正門の前です。',
            'サークルの部屋です。',
            '公園の入り口です。',
          ],
          optionsId: [
            'Di depan kedai ramen.',
            'Di depan gerbang utama universitas.',
            'Di ruang klub.',
            'Di pintu masuk taman.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 3 dijelaskan 「朝の九時に大学の正門の前で会います」 (Kami bertemu pukul 9 pagi di depan gerbang utama universitas).',
        },
        {
          questionJp: '文章の内容と合っているものはどれですか。',
          questionId: 'Manakah yang sesuai dengan isi bacaan?',
          options: [
            'わたしはブディさんから少しインドネシア語を習っています。',
            '写真サークルには五十人ぐらい学生がいます。',
            'ブディさんは毎週月曜日に公園へ行きます。',
            '土曜日のひるごはんは大学で食べます。',
          ],
          optionsId: [
            'Saya belajar sedikit bahasa Indonesia dari Budi.',
            'Di klub fotografi ada sekitar lima puluh mahasiswa.',
            'Budi pergi ke taman setiap hari Senin.',
            'Makan siang hari Sabtu akan dimakan di universitas.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 2 tertulis 「わたしもブディさんから少しインドネシア語を習っています」 (Saya juga belajar sedikit bahasa Indonesia dari Budi).',
        },
      ],
      level: 'easy',
    },

    // 3. medium
    {
      title: 'Pesta Penyambutan di Kantor',
      titleJp: '会社の歓迎会',
      paragraphs: [
        {
          jp: 'わたしは今月から東京の小さいデザイン会社で働きはじめました。会社には十五人の社員がいます。最初は知らない人ばかりだったので、少しきんちょうしました。でも、となりの席の田中さんが仕事のやり方をていねいに教えてくれました。おかげで、毎日少しずつ仕事になれてきました。',
          id: 'Mulai bulan ini saya mulai bekerja di sebuah perusahaan desain kecil di Tokyo. Di perusahaan ini ada lima belas karyawan. Awalnya karena semuanya orang yang belum saya kenal, saya sedikit gugup. Namun, Tanaka yang duduk di sebelah saya mengajarkan cara kerja dengan teliti. Berkat itu, setiap hari saya sedikit demi sedikit mulai terbiasa dengan pekerjaan.',
        },
        {
          jp: 'きのうの夜、会社のみんながわたしのために歓迎会を開いてくれました。場所は駅から歩いて五分の日本料理の店でした。まず、社長が「ミカさん、ようこそ」とあいさつをしました。それから、みんなで冷たいお茶やジュースでかんぱいしました。料理はさしみや天ぷらなど、どれもとてもおいしかったです。',
          id: 'Tadi malam, semua orang di perusahaan mengadakan pesta penyambutan untuk saya. Tempatnya adalah restoran masakan Jepang yang berjarak lima menit jalan kaki dari stasiun. Pertama, direktur memberi sambutan, "Selamat datang, Mika." Setelah itu, kami semua bersulang dengan teh dingin dan jus. Hidangannya seperti sashimi dan tempura, semuanya sangat lezat.',
        },
        {
          jp: '会のあいだに、いろいろな社員とゆっくり話すことができました。営業の佐藤さんは、わたしと同じ町に住んでいることがわかりました。また、デザインのしゅみが似ている人もいて、話がはずみました。帰るとき、みんなが「これからもがんばろう」と言ってくれました。いい会社に入って本当によかったと思います。',
          id: 'Selama acara, saya bisa mengobrol santai dengan berbagai karyawan. Ternyata Sato dari bagian penjualan tinggal di kota yang sama dengan saya. Selain itu, ada juga orang yang hobi desainnya mirip, sehingga obrolan kami menjadi sangat seru. Saat pulang, semua orang berkata, "Mari kita berjuang bersama mulai sekarang." Saya merasa sangat bersyukur bisa masuk ke perusahaan yang baik.',
        },
      ],
      questions: [
        {
          questionJp: 'ミカさんは最初、どうして少しきんちょうしましたか。',
          questionId: 'Mengapa Mika awalnya sedikit gugup?',
          options: [
            '会社がとても大きかったからです。',
            'デザインが好きではなかったからです。',
            '知らない人ばかりだったからです。',
            '駅から会社まで遠かったからです。',
          ],
          optionsId: [
            'Karena perusahaannya sangat besar.',
            'Karena dia tidak suka desain.',
            'Karena semuanya orang yang belum dikenal.',
            'Karena dari stasiun ke perusahaan jauh.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 1 disebutkan 「最初は知らない人ばかりだったので、少しきんちょうしました」 (Awalnya karena semuanya orang yang belum dikenal, saya sedikit gugup).',
        },
        {
          questionJp: '歓迎会はどこで開かれましたか。',
          questionId: 'Di mana pesta penyambutan diadakan?',
          options: [
            '会社の大きい部屋です。',
            '駅から歩いて五分の日本料理の店です。',
            '社長の家の近くにある喫茶店です。',
            '佐藤さんが住んでいる町のレストランです。',
          ],
          optionsId: [
            'Di ruangan besar perusahaan.',
            'Di restoran masakan Jepang, lima menit jalan kaki dari stasiun.',
            'Di kafe dekat rumah direktur.',
            'Di restoran di kota tempat tinggal Sato.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 2 dijelaskan 「場所は駅から歩いて五分の日本料理の店でした」 (Tempatnya adalah restoran masakan Jepang yang berjarak lima menit jalan kaki dari stasiun).',
        },
        {
          questionJp: '佐藤さんについて、正しいものはどれですか。',
          questionId: 'Manakah yang benar mengenai Sato?',
          options: [
            'ミカさんのとなりの席にすわっています。',
            '会社の社長です。',
            'さしみと天ぷらを作りました。',
            'ミカさんと同じ町に住んでいます。',
          ],
          optionsId: [
            'Duduk di kursi sebelah Mika.',
            'Adalah direktur perusahaan.',
            'Membuat sashimi dan tempura.',
            'Tinggal di kota yang sama dengan Mika.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 3 disebutkan 「営業の佐藤さんは、わたしと同じ町に住んでいることがわかりました」 (Ternyata Sato dari bagian penjualan tinggal di kota yang sama dengan saya).',
        },
      ],
      level: 'medium',
    },

    // 4. medium
    {
      title: 'Kunjungan ke Rumah Nenek di Kampung',
      titleJp: '田舎の祖母の家',
      paragraphs: [
        {
          jp: '先月の連休に、わたしは一人で長野の祖母の家へ遊びに行きました。祖母は七十八歳ですが、とても元気で、一人で大きい家に住んでいます。駅まで車でむかえに来てくれたのは、祖母のとなりに住んでいる高橋さんでした。高橋さんは「レンくん、大きくなったね」と笑って言いました。',
          id: 'Pada libur panjang bulan lalu, saya pergi berkunjung sendirian ke rumah nenek di Nagano. Nenek berusia tujuh puluh delapan tahun, tetapi sangat sehat dan tinggal sendirian di rumah yang besar. Yang datang menjemput saya ke stasiun dengan mobil adalah Takahashi, tetangga sebelah nenek. Takahashi berkata sambil tersenyum, "Ren, kamu sudah tumbuh besar ya."',
        },
        {
          jp: '祖母の家には広い畑があって、トマトやきゅうりやなすを育てています。二日目の朝、わたしは祖母といっしょに畑の仕事を手伝いました。とったばかりの野菜を洗って食べたら、とても甘くておいしかったです。昼ごろ、近所のおばさんが手作りのつけものを持って遊びに来ました。みんなで縁側でお茶を飲みながら、長い時間おしゃべりしました。',
          id: 'Di rumah nenek ada ladang yang luas, tempat nenek menanam tomat, mentimun, dan terong. Pada pagi hari kedua, saya membantu pekerjaan ladang bersama nenek. Ketika saya mencuci dan memakan sayuran yang baru dipetik, rasanya sangat manis dan lezat. Sekitar siang hari, ibu tetangga datang berkunjung membawa acar buatan sendiri. Kami semua mengobrol lama di beranda sambil minum teh.',
        },
        {
          jp: '田舎では、近所の人たちがみんな家族のように助け合っています。東京のわたしのアパートでは、となりの人と話すことが少ないので、少しうらやましく感じました。帰る日、祖母は「また冬休みにおいで」と言って、たくさんの野菜をカバンに入れてくれました。心があたたかくなった三日間でした。',
          id: 'Di kampung, para tetangga saling membantu seperti keluarga. Di apartemen saya di Tokyo, saya jarang berbicara dengan tetangga sebelah, jadi saya merasa sedikit iri. Pada hari kepulangan, nenek berkata, "Datanglah lagi saat libur musim dingin," lalu memasukkan banyak sayuran ke dalam tas saya. Itu adalah tiga hari yang menghangatkan hati.',
        },
      ],
      questions: [
        {
          questionJp: '駅までレンさんをむかえに来たのはだれですか。',
          questionId: 'Siapa yang datang menjemput Ren ke stasiun?',
          options: [
            'となりに住んでいる高橋さんです。',
            '七十八歳の祖母です。',
            '近所のおばさんです。',
            '東京の友だちです。',
          ],
          optionsId: [
            'Takahashi yang tinggal di sebelah.',
            'Nenek yang berusia 78 tahun.',
            'Ibu tetangga dekat rumah.',
            'Teman dari Tokyo.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 1 disebutkan 「駅まで車でむかえに来てくれたのは、祖母のとなりに住んでいる高橋さんでした」 (Yang menjemput ke stasiun dengan mobil adalah Takahashi, tetangga sebelah nenek).',
        },
        {
          questionJp: '二日目の朝、レンさんは何をしましたか。',
          questionId: 'Pada pagi hari kedua, apa yang dilakukan Ren?',
          options: [
            '車で町へ買い物に行きました。',
            '近所のおばさんの家でつけものを作りました。',
            '祖母といっしょに畑の仕事を手伝いました。',
            '東京へ帰る準備をしました。',
          ],
          optionsId: [
            'Pergi berbelanja ke kota dengan mobil.',
            'Membuat acar di rumah ibu tetangga.',
            'Membantu pekerjaan ladang bersama nenek.',
            'Bersiap pulang ke Tokyo.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 2 tertulis 「二日目の朝、わたしは祖母といっしょに畑の仕事を手伝いました」 (Pada pagi hari kedua, saya membantu pekerjaan ladang bersama nenek).',
        },
        {
          questionJp: 'レンさんはどうして田舎を少しうらやましく感じましたか。',
          questionId: 'Mengapa Ren merasa sedikit iri terhadap kehidupan di kampung?',
          options: [
            '畑が広くて野菜が安いからです。',
            '東京のアパートではとなりの人と話すことが少ないからです。',
            '祖母の家がとても大きいからです。',
            '冬休みが長いからです。',
          ],
          optionsId: [
            'Karena ladangnya luas dan sayurannya murah.',
            'Karena di apartemen Tokyo jarang berbicara dengan tetangga sebelah.',
            'Karena rumah nenek sangat besar.',
            'Karena libur musim dinginnya panjang.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 3 dijelaskan bahwa tetangga di kampung saling membantu seperti keluarga, sedangkan 「東京のわたしのアパートでは、となりの人と話すことが少ないので、少しうらやましく感じました」.',
        },
      ],
      level: 'medium',
    },

    // 5. hard
    {
      title: 'Acara Pertukaran Budaya di Balai Kota',
      titleJp: '市民ホールの国際交流会',
      paragraphs: [
        {
          jp: '先週の日曜日、わたしは市民ホールで開かれた国際交流会にボランティアとして参加しました。会場には日本人と外国人が合わせて六十人ぐらい集まりました。わたしの仕事は、入り口で参加者の名前を書いてもらって、名札をわたすことでした。最初は少しあわただしく感じましたが、すぐになれて楽しくなりました。',
          id: 'Hari Minggu minggu lalu, saya berpartisipasi sebagai relawan dalam acara pertukaran internasional yang diadakan di balai kota. Di aula berkumpul sekitar enam puluh orang Jepang dan orang asing secara keseluruhan. Tugas saya adalah meminta peserta menulis nama mereka di pintu masuk dan membagikan tanda pengenal. Awalnya terasa agak sibuk, tetapi segera terbiasa dan menjadi menyenangkan.',
        },
        {
          jp: '受付が終わったあと、わたしもテーブルのグループに入って話し合いました。同じテーブルには、ベトナムのランさん、フランスのポールさん、そしてインドネシアのディナさんがいました。わたしたちは、それぞれの国のあいさつの仕方や、よく食べる朝ごはんについて話しました。ランさんは「日本の電車は時間に正確でびっくりしました」と言っていました。ディナさんは日本語がとても上手で、みんなの話を通訳して手伝ってくれました。',
          id: 'Setelah tugas penerimaan tamu selesai, saya juga bergabung ke dalam kelompok meja untuk berbincang. Di meja yang sama ada Lan dari Vietnam, Paul dari Prancis, dan Dina dari Indonesia. Kami berbicara tentang cara menyapa dan sarapan yang sering dimakan di negara masing-masing. Lan mengatakan, "Saya terkejut karena kereta di Jepang tepat waktu." Dina sangat mahir berbahasa Jepang dan membantu menerjemahkan pembicaraan semua orang.',
        },
        {
          jp: '会の最後に、四人で連絡先を交換しました。ポールさんが「月に二回ぐらい、喫茶店でいろいろな言葉を教え合うグループを作りませんか」と提案しました。みんなさんせいして、次の集まりは来週の土曜日の午後二時に決まりました。国のちがう人たちと知り合うと、自分の世界が広がると思いました。',
          id: 'Di akhir acara, kami berempat bertukar kontak. Paul mengusulkan, "Bagaimana kalau kita membuat kelompok untuk saling mengajarkan berbagai bahasa di kafe sekitar dua kali sebulan?" Semua setuju, dan pertemuan berikutnya ditetapkan pada Sabtu depan pukul dua siang. Saya merasa mengenal orang dari negara yang berbeda membuat dunia saya semakin luas.',
        },
      ],
      questions: [
        {
          questionJp: 'わたしのボランティアの仕事は何でしたか。',
          questionId: 'Apa tugas relawan penulis?',
          options: [
            'テーブルで外国語を通訳することでした。',
            '会場で朝ごはんを作ることでした。',
            '参加者に日本の電車の乗り方を教えることでした。',
            '入り口で名前を書いてもらって、名札をわたすことでした。',
          ],
          optionsId: [
            'Menerjemahkan bahasa asing di meja.',
            'Membuat sarapan di aula.',
            'Mengajarkan cara naik kereta Jepang kepada peserta.',
            'Meminta peserta menulis nama di pintu masuk dan memberi tanda pengenal.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 1 disebutkan 「わたしの仕事は、入り口で参加者の名前を書いてもらって、名札をわたすことでした」.',
        },
        {
          questionJp: '同じテーブルで、みんなの話を通訳して手伝ってくれたのはだれですか。',
          questionId: 'Di meja yang sama, siapa yang membantu menerjemahkan pembicaraan semua orang?',
          options: [
            'インドネシアのディナさんです。',
            'ベトナムのランさんです。',
            'フランスのポールさんです。',
            '市民ホールのスタッフです。',
          ],
          optionsId: [
            'Dina dari Indonesia.',
            'Lan dari Vietnam.',
            'Paul dari Prancis.',
            'Staf balai kota.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 2 tertulis 「ディナさんは日本語がとても上手で、みんなの話を通訳して手伝ってくれました」.',
        },
        {
          questionJp: 'ポールさんが提案したことは何ですか。',
          questionId: 'Apa yang diusulkan oleh Paul?',
          options: [
            '毎週日曜日に市民ホールで会うことです。',
            '月に二回ぐらい、喫茶店で言葉を教え合うグループを作ることです。',
            '四人でいっしょにフランスへ旅行に行くことです。',
            '次の土曜日にみんなの国の朝ごはんを作ることです。',
          ],
          optionsId: [
            'Bertemu di balai kota setiap hari Minggu.',
            'Membuat kelompok saling mengajar bahasa di kafe sekitar dua kali sebulan.',
            'Pergi berwisata ke Prancis berempat.',
            'Membuat sarapan negara masing-masing Sabtu depan.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 3 dijelaskan 「ポールさんが『月に二回ぐらい、喫茶店でいろいろな言葉を教え合うグループを作りませんか』と提案しました」.',
        },
      ],
      level: 'hard',
    },
  ],

  // =========================================================================
  // UNIT 2: Rutinitas Harian & Kalender
  // =========================================================================
  'n5-unit-2': [
    // 1. easy
    {
      title: 'Jadwal Pagi Sebelum Berangkat Kerja',
      titleJp: '仕事へ行く前の朝の予定',
      paragraphs: [
        {
          jp: 'わたしは会社員です。月曜日から金曜日まで、毎日朝六時に起きます。起きたらすぐ、かおを洗って歯をみがきます。それから、カーテンを開けて部屋の空気を入れかえます。朝のつめたい空気はとても気持ちがいいです。',
          id: 'Saya seorang karyawan perusahaan. Dari Senin sampai Jumat, setiap hari saya bangun pukul enam pagi. Begitu bangun, saya langsung mencuci muka dan menggosok gigi. Setelah itu, saya membuka tirai dan mengganti udara kamar. Udara pagi yang sejuk terasa sangat menyegarkan.',
        },
        {
          jp: '六時半ごろ、台所で朝ごはんを作ります。たいてい、パンと目玉焼きとコーヒーです。食べながら、テレビで天気予報とニュースを見ます。雨がふりそうな日は、忘れないように玄関にかさを置きます。七時十五分ごろに食べ終わって、お皿を洗います。',
          id: 'Sekitar pukul enam tiga puluh, saya membuat sarapan di dapur. Biasanya roti, telur mata sapi, dan kopi. Sambil makan, saya menonton prakiraan cuaca dan berita di televisi. Pada hari yang tampaknya akan hujan, saya meletakkan payung di pintu masuk agar tidak lupa. Sekitar pukul tujuh lima belas saya selesai makan dan mencuci piring.',
        },
        {
          jp: '七時半にシャツとスーツに着がえます。八時十分前にアパートを出て、駅まで十分ぐらい歩きます。八時十五分の電車に乗ると、八時四十五分に会社の近くの駅に着きます。仕事は九時から始まります。毎日同じリズムで生活しているので、ちこくしたことはありません。',
          id: 'Pada pukul tujuh tiga puluh saya berganti pakaian memakai kemeja dan setelan jas. Sepuluh menit sebelum pukul delapan saya keluar dari apartemen dan berjalan kaki sekitar sepuluh menit ke stasiun. Jika naik kereta pukul delapan lima belas, saya tiba di stasiun dekat kantor pukul delapan empat puluh lima. Pekerjaan dimulai pukul sembilan. Karena hidup dengan ritme yang sama setiap hari, saya tidak pernah terlambat.',
        },
      ],
      questions: [
        {
          questionJp: 'わたしは朝ごはんを食べながら何をしますか。',
          questionId: 'Apa yang dilakukan penulis sambil makan sarapan?',
          options: [
            '部屋の空気を入れかえます。',
            'スーツに着がえます。',
            'テレビで天気予報とニュースを見ます。',
            'お皿を洗います。',
          ],
          optionsId: [
            'Mengganti udara kamar.',
            'Berganti pakaian ke setelan jas.',
            'Menonton prakiraan cuaca dan berita di televisi.',
            'Mencuci piring.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 2 disebutkan 「食べながら、テレビで天気予報とニュースを見ます」 (Sambil makan, saya menonton prakiraan cuaca dan berita di televisi).',
        },
        {
          questionJp: 'わたしは何時にアパートを出ますか。',
          questionId: 'Pukul berapa penulis keluar dari apartemen?',
          options: [
            '七時五十分です。',
            '七時三十分です。',
            '八時十分です。',
            '八時十五分です。',
          ],
          optionsId: [
            'Pukul 7.50.',
            'Pukul 7.30.',
            'Pukul 8.10.',
            'Pukul 8.15.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 3 tertulis 「八時十分前にアパートを出て」 (Sepuluh menit sebelum pukul delapan = pukul 7.50 keluar dari apartemen).',
        },
        {
          questionJp: '仕事は何時から始まりますか。',
          questionId: 'Pukul berapa pekerjaan dimulai?',
          options: [
            '八時からです。',
            '八時四十五分からです。',
            '九時半からです。',
            '九時からです。',
          ],
          optionsId: [
            'Dari pukul 8.',
            'Dari pukul 8.45.',
            'Dari pukul 9.30.',
            'Dari pukul 9.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 3 disebutkan 「仕事は九時から始まります」 (Pekerjaan dimulai dari pukul sembilan).',
        },
      ],
      level: 'easy',
    },

    // 2. easy
    {
      title: 'Rencana Bulan April yang Sibuk',
      titleJp: 'いそがしい四月の予定',
      paragraphs: [
        {
          jp: 'もうすぐ四月になります。わたしのカレンダーには、四月の予定がたくさん書いてあります。四月三日に大学の入学式があります。新しいスーツを着て、午前十時に大学へ行きます。新しい友だちができるのが楽しみです。',
          id: 'Sebentar lagi bulan April. Di kalender saya tertulis banyak rencana bulan April. Pada tanggal tiga April ada upacara penerimaan mahasiswa baru di universitas. Saya akan memakai setelan jas baru dan pergi ke universitas pukul sepuluh pagi. Saya menantikan mendapat teman-teman baru.',
        },
        {
          jp: '四月十日から、大学の授業が始まります。月曜日から木曜日まで毎日授業がありますが、金曜日は休みです。だから、四月十四日の金曜日から本屋でアルバイトを始めることにしました。四月十八日の火曜日は、授業のあとに歯医者へ行く予定です。忘れないように赤いペンで丸をつけました。',
          id: 'Mulai tanggal sepuluh April, kuliah di universitas dimulai. Dari Senin sampai Kamis setiap hari ada kuliah, tetapi hari Jumat libur. Oleh karena itu, saya memutuskan mulai bekerja paruh waktu di toko buku sejak Jumat tanggal empat belas April. Pada Selasa tanggal delapan belas April, saya berencana pergi ke dokter gigi setelah kuliah. Saya memberinya lingkaran dengan pulpen merah agar tidak lupa.',
        },
        {
          jp: '四月二十三日の日曜日は、母の誕生日です。前の日の土曜日にデパートへ行って、母のためにきれいなスカーフを買うつもりです。そして、誕生日の夜に家族みんなでケーキを食べます。四月はとてもいそがしいですが、楽しいこともいっぱいです。',
          id: 'Minggu tanggal dua puluh tiga April adalah ulang tahun ibu. Pada hari sebelumnya, yaitu hari Sabtu, saya berencana pergi ke pusat perbelanjaan untuk membeli syal yang cantik bagi ibu. Lalu, pada malam ulang tahun, seluruh keluarga akan makan kue bersama. Bulan April sangat sibuk, tetapi juga penuh dengan hal-hal menyenangkan.',
        },
      ],
      questions: [
        {
          questionJp: '大学の授業は何曜日が休みですか。',
          questionId: 'Kuliah di universitas libur pada hari apa?',
          options: [
            '月曜日です。',
            '火曜日です。',
            '木曜日です。',
            '金曜日です。',
          ],
          optionsId: [
            'Hari Senin.',
            'Hari Selasa.',
            'Hari Kamis.',
            'Hari Jumat.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 2 disebutkan 「月曜日から木曜日まで毎日授業がありますが、金曜日は休みです」 (Kuliah ada Senin–Kamis, sedangkan hari Jumat libur).',
        },
        {
          questionJp: '四月十八日に何をする予定ですか。',
          questionId: 'Apa yang direncanakan pada tanggal 18 April?',
          options: [
            '本屋でアルバイトを始めます。',
            '授業のあとに歯医者へ行きます。',
            'デパートでスカーフを買います。',
            '大学の入学式に出ます。',
          ],
          optionsId: [
            'Memulai kerja paruh waktu di toko buku.',
            'Pergi ke dokter gigi setelah kuliah.',
            'Membeli syal di pusat perbelanjaan.',
            'Menghadiri upacara penerimaan mahasiswa baru.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 2 tertulis 「四月十八日の火曜日は、授業のあとに歯医者へ行く予定です」 (Selasa 18 April berencana pergi ke dokter gigi setelah kuliah).',
        },
        {
          questionJp: '母のプレゼントはいつ買いに行きますか。',
          questionId: 'Kapan penulis akan pergi membeli hadiah untuk ibu?',
          options: [
            '四月二十二日の土曜日です。',
            '四月二十三日の日曜日です。',
            '四月十四日の金曜日です。',
            '四月三日です。',
          ],
          optionsId: [
            'Sabtu tanggal 22 April.',
            'Minggu tanggal 23 April.',
            'Jumat tanggal 14 April.',
            'Tanggal 3 April.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 3 disebutkan ulang tahun ibu tanggal 23 April (Minggu), dan 「前の日の土曜日にデパートへ行って」 (pergi ke department store pada hari sebelumnya, Sabtu 22 April).',
        },
      ],
      level: 'easy',
    },

    // 3. medium
    {
      title: 'Perbedaan Hari Kerja dan Hari Libur',
      titleJp: '平日と休日のちがい',
      paragraphs: [
        {
          jp: 'わたしの平日の生活はとてもいそがしいです。毎朝六時半に起きて、七時半のバスで会社へ行きます。午前九時から午後六時までパソコンを使って仕事をします。ときどき残業があるので、家へ帰るのは夜八時ごろになります。夜はシャワーをあびて、十一時前にねます。',
          id: 'Kehidupan saya di hari kerja sangat sibuk. Setiap pagi saya bangun pukul enam tiga puluh dan pergi ke kantor naik bus pukul tujuh tiga puluh. Dari pukul sembilan pagi sampai pukul enam sore saya bekerja menggunakan komputer. Kadang-kadang ada lembur, sehingga saya pulang ke rumah sekitar pukul delapan malam. Malam hari saya mandi pancuran dan tidur sebelum pukul sebelas.',
        },
        {
          jp: 'でも、土曜日と日曜日はぜんぜんちがいます。休日の朝は目ざまし時計をかけないので、九時ごろまでゆっくりねます。起きたあと、自分でコーヒーを入れて、ベランダで飲みます。土曜日の午後は、一週間分の洗濯や部屋のそうじをします。夕方になると、スーパーへ行って三日分ぐらいの食べ物を買います。',
          id: 'Namun, hari Sabtu dan Minggu sama sekali berbeda. Pada pagi hari libur saya tidak memasang jam weker, sehingga saya tidur santai sampai sekitar pukul sembilan. Setelah bangun, saya menyeduh kopi sendiri dan meminumnya di balkon. Pada Sabtu siang, saya mencuci pakaian untuk satu minggu dan membersihkan kamar. Saat sore tiba, saya pergi ke supermarket untuk membeli makanan bagi sekitar tiga hari.',
        },
        {
          jp: '日曜日は、たいてい外へ出かけます。天気がいい日は、自転車で大きい公園へ行ったり、図書館で本を借りたりします。雨の日は、家で映画を見たり、ふだん作らない料理にちょうせんしたりします。休日にしっかり休むと、また月曜日から元気に仕事ができます。わたしにとって、週末はとても大切な時間です。',
          id: 'Pada hari Minggu, saya biasanya pergi keluar. Jika cuaca cerah, saya bersepeda ke taman besar atau meminjam buku di perpustakaan. Jika hujan, saya menonton film di rumah atau mencoba memasak masakan yang biasanya tidak saya buat. Kalau beristirahat dengan baik di hari libur, saya bisa kembali bekerja dengan bersemangat mulai hari Senin. Bagi saya, akhir pekan adalah waktu yang sangat berharga.',
        },
      ],
      questions: [
        {
          questionJp: '平日の夜、わたしは何時ごろ家へ帰りますか。',
          questionId: 'Pada malam hari kerja, sekitar pukul berapa penulis pulang ke rumah?',
          options: [
            '午後六時ごろです。',
            '夜八時ごろです。',
            '夜九時ごろです。',
            '夜十一時ごろです。',
          ],
          optionsId: [
            'Sekitar pukul 6 sore.',
            'Sekitar pukul 8 malam.',
            'Sekitar pukul 9 malam.',
            'Sekitar pukul 11 malam.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 1 disebutkan 「ときどき残業があるので、家へ帰るのは夜八時ごろになります」 (Karena kadang lembur, pulang ke rumah sekitar pukul 8 malam).',
        },
        {
          questionJp: '土曜日の午後にすることは何ですか。',
          questionId: 'Apa yang dilakukan pada Sabtu siang?',
          options: [
            '公園へ自転車で行きます。',
            '図書館で本を借ります。',
            '洗濯や部屋のそうじをします。',
            '家で映画を見ます。',
          ],
          optionsId: [
            'Pergi ke taman dengan sepeda.',
            'Meminjam buku di perpustakaan.',
            'Mencuci pakaian dan membersihkan kamar.',
            'Menonton film di rumah.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 2 tertulis 「土曜日の午後は、一週間分の洗濯や部屋のそうじをします」 (Pada Sabtu siang, mencuci pakaian seminggu dan membersihkan kamar).',
        },
        {
          questionJp: '雨の日曜日、わたしは何をしますか。',
          questionId: 'Pada hari Minggu yang hujan, apa yang dilakukan penulis?',
          options: [
            '家で映画を見たり、料理にちょうせんしたりします。',
            'スーパーへ行って一週間分の食べ物を買います。',
            'ベランダで本を読みます。',
            '会社へ行って少し仕事をします。',
          ],
          optionsId: [
            'Menonton film di rumah dan mencoba memasak.',
            'Pergi ke supermarket membeli makanan untuk seminggu.',
            'Membaca buku di balkon.',
            'Pergi ke kantor untuk sedikit bekerja.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 3 dijelaskan 「雨の日は、家で映画を見たり、ふだん作らない料理にちょうせんしたりします」.',
        },
      ],
      level: 'medium',
    },

    // 4. medium
    {
      title: 'Bekerja Paruh Waktu di Toko Roti',
      titleJp: 'パン屋のアルバイト',
      paragraphs: [
        {
          jp: 'わたしは大学生で、半年前から駅の近くのパン屋でアルバイトをしています。アルバイトがある日は、火曜日と木曜日と土曜日です。朝の七時から十時まで働きます。だから、アルバイトの日は朝五時半に起きなければなりません。最初は朝早く起きるのがたいへんでしたが、今はすっかりなれました。',
          id: 'Saya adalah mahasiswa dan sejak setengah tahun lalu bekerja paruh waktu di toko roti dekat stasiun. Hari kerja paruh waktu saya adalah Selasa, Kamis, dan Sabtu. Saya bekerja dari pukul tujuh pagi sampai pukul sepuluh. Karena itu, pada hari kerja paruh waktu saya harus bangun pukul lima tiga puluh pagi. Awalnya bangun pagi-pagi sekali terasa berat, tetapi sekarang saya sudah sepenuhnya terbiasa.',
        },
        {
          jp: 'お店は朝七時半に開きます。開く前に、焼きたてのパンをたなに並べたり、店の前をそうじしたりします。八時ごろになると、会社員や学生のお客さんがたくさん来ます。一番人気があるのは、あたたかいカレーパンとメロンパンです。わたしはレジでお金をもらって、「いってらっしゃいませ」と元気に言います。',
          id: 'Toko buka pada pukul tujuh tiga puluh pagi. Sebelum buka, saya menata roti yang baru dipanggang di rak dan membersihkan depan toko. Sekitar pukul delapan, banyak pelanggan karyawan dan pelajar berdatangan. Yang paling populer adalah roti kari hangat dan roti melon. Saya menerima uang di kasir dan mengucapkan "Selamat beraktivitas" dengan bersemangat.',
        },
        {
          jp: '十時にアルバイトが終わると、店長がいつもパンを二つくれます。火曜日と木曜日は、そのパンを持ってそのまま大学へ行きます。大学の授業は十一時からなので、ちょうどいい時間です。土曜日は授業がないので、家へ帰ってからゆっくり食べます。焼きたてのパンのいいにおいの中で働くのが大好きです。',
          id: 'Ketika kerja paruh waktu selesai pukul sepuluh, manajer toko selalu memberi saya dua buah roti. Pada hari Selasa dan Kamis, saya membawa roti itu dan langsung pergi ke universitas. Karena kuliah dimulai pukul sebelas, waktunya sangat pas. Pada hari Sabtu tidak ada kuliah, jadi saya pulang ke rumah dulu baru memakannya dengan santai. Saya sangat suka bekerja di tengah aroma harum roti yang baru dipanggang.',
        },
      ],
      questions: [
        {
          questionJp: 'わたしは一週間に何回アルバイトをしますか。',
          questionId: 'Berapa kali seminggu penulis bekerja paruh waktu?',
          options: [
            '二回です。',
            '四回です。',
            '五回です。',
            '三回です。',
          ],
          optionsId: [
            'Dua kali.',
            'Empat kali.',
            'Lima kali.',
            'Tiga kali.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 1 disebutkan 「アルバイトがある日は、火曜日と木曜日と土曜日です」 (Selasa, Kamis, dan Sabtu = 3 kali seminggu).',
        },
        {
          questionJp: 'お店が開く前に、わたしは何をしますか。',
          questionId: 'Sebelum toko buka, apa yang dilakukan penulis?',
          options: [
            'レジでお金をもらいます。',
            'パンを並べたり、店の前をそうじしたりします。',
            'カレーパンとメロンパンを食べます。',
            '大学へ行く準備をします。',
          ],
          optionsId: [
            'Menerima uang di kasir.',
            'Menata roti dan membersihkan depan toko.',
            'Makan roti kari dan roti melon.',
            'Bersiap pergi ke universitas.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 2 tertulis 「開く前に、焼きたてのパンをたなに並べたり、店の前をそうじしたりします」.',
        },
        {
          questionJp: '火曜日と木曜日のアルバイトのあと、わたしはどうしますか。',
          questionId: 'Setelah kerja paruh waktu pada Selasa dan Kamis, apa yang dilakukan penulis?',
          options: [
            '一度家へ帰ってパンを食べます。',
            'お店で店長といっしょに食べます。',
            'パンを持ってそのまま大学へ行きます。',
            '駅で友だちと会います。',
          ],
          optionsId: [
            'Pulang ke rumah dulu untuk makan roti.',
            'Makan bersama manajer di toko.',
            'Membawa roti dan langsung pergi ke universitas.',
            'Bertemu teman di stasiun.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 3 disebutkan 「火曜日と木曜日は、そのパンを持ってそのまま大学へ行きます」.',
        },
      ],
      level: 'medium',
    },

    // 5. hard
    {
      title: 'Persiapan Libur Panjang Bulan Mei',
      titleJp: '五月の長い休みの準備',
      paragraphs: [
        {
          jp: '今年の五月は、三日から七日まで五日間の休みがあります。わたしは一か月前から、この休みの計画を立ててきました。まず、三日の朝に新幹線で実家のある静岡へ帰る予定です。切符はもう先週の金曜日に駅の窓口で買いました。連休の初日は電車がとてもこむので、早めに予約しておいてよかったです。',
          id: 'Pada bulan Mei tahun ini, ada libur lima hari dari tanggal tiga sampai tanggal tujuh. Sejak satu bulan lalu, saya telah menyusun rencana untuk liburan ini. Pertama, pada pagi tanggal tiga saya berencana pulang ke rumah orang tua di Shizuoka naik Shinkansen. Tiketnya sudah saya beli di loket stasiun Jumat minggu lalu. Karena hari pertama libur panjang keretanya sangat ramai, untung saya sudah memesannya lebih awal.',
        },
        {
          jp: '三日と四日は、実家で両親とゆっくりすごします。四日の昼には、高校のときの友だち三人といっしょに海へ行くやくそくがあります。そして、五日の午後に東京のアパートへもどります。本当は六日まで実家にいたかったのですが、六日の午前中に家の近くの病院で健康診断があるのです。予約の日をかえることができなかったので、五日に帰ることにしました。',
          id: 'Tanggal tiga dan empat saya akan bersantai bersama orang tua di rumah. Pada siang tanggal empat, saya punya janji pergi ke laut bersama tiga teman SMA. Lalu, pada sore tanggal lima saya kembali ke apartemen di Tokyo. Sebenarnya saya ingin tinggal di rumah orang tua sampai tanggal enam, tetapi pada pagi tanggal enam ada pemeriksaan kesehatan di rumah sakit dekat rumah. Karena tanggal reservasi tidak bisa diubah, saya memutuskan pulang tanggal lima.',
        },
        {
          jp: '最後の日の七日は、家でゆっくり休んで、次の週の仕事の準備をするつもりです。スーツにアイロンをかけたり、部屋のそうじをしたりします。長い休みはあっという間に終わってしまうので、一日一日を大切にしたいです。カレンダーを見ながら、今からとてもわくわくしています。',
          id: 'Pada hari terakhir tanggal tujuh, saya berencana beristirahat santai di rumah dan bersiap untuk pekerjaan minggu berikutnya. Saya akan menyetrika setelan jas dan membersihkan kamar. Karena libur panjang berakhir dalam sekejap, saya ingin menghargai setiap harinya. Sambil melihat kalender, dari sekarang saya sudah merasa sangat bersemangat.',
        },
      ],
      questions: [
        {
          questionJp: '新幹線の切符はいつ買いましたか。',
          questionId: 'Kapan tiket Shinkansen dibeli?',
          options: [
            '先週の金曜日です。',
            '一か月前です。',
            '五月三日の朝です。',
            '五月五日の午後です。',
          ],
          optionsId: [
            'Jumat minggu lalu.',
            'Satu bulan yang lalu.',
            'Pagi tanggal 3 Mei.',
            'Sore tanggal 5 Mei.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 1 disebutkan 「切符はもう先週の金曜日に駅の窓口で買いました」 (Tiket sudah dibeli di loket stasiun Jumat minggu lalu).',
        },
        {
          questionJp: 'わたしはどうして五月五日に東京へもどりますか。',
          questionId: 'Mengapa penulis kembali ke Tokyo pada tanggal 5 Mei?',
          options: [
            '六日から仕事が始まるからです。',
            '六日の午前中に病院で健康診断があるからです。',
            '五日の夜に東京で友だちと会うからです。',
            '六日の新幹線がこんでいるからです。',
          ],
          optionsId: [
            'Karena pekerjaan dimulai tanggal 6.',
            'Karena pagi tanggal 6 ada pemeriksaan kesehatan di rumah sakit.',
            'Karena malam tanggal 5 bertemu teman di Tokyo.',
            'Karena Shinkansen tanggal 6 penuh.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 2 dijelaskan 「六日の午前中に家の近くの病院で健康診断があるのです。予約の日をかえることができなかったので、五日に帰ることにしました」.',
        },
        {
          questionJp: '五月四日の昼に何をする予定ですか。',
          questionId: 'Apa yang direncanakan pada siang tanggal 4 Mei?',
          options: [
            '両親と新幹線に乗ります。',
            'アパートのそうじをします。',
            '病院へ行きます。',
            '高校の友だち三人と海へ行きます。',
          ],
          optionsId: [
            'Naik Shinkansen bersama orang tua.',
            'Membersihkan apartemen.',
            'Pergi ke rumah sakit.',
            'Pergi ke laut bersama tiga teman SMA.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 2 tertulis 「四日の昼には、高校のときの友だち三人といっしょに海へ行くやくそくがあります」.',
        },
      ],
      level: 'hard',
    },
  ],

  // =========================================================================
  // UNIT 3: Ruang Kelas & Belajar Bahasa
  // =========================================================================
  'n5-unit-3': [
    // 1. easy
    {
      title: 'Pelajaran Kanji Hari Rabu',
      titleJp: '水曜日の漢字の授業',
      paragraphs: [
        {
          jp: 'わたしは日本語学校で日本語を勉強しています。毎週水曜日の午前中に、漢字の授業があります。先生は佐藤先生です。佐藤先生はいつも白いシャツを着ていて、黒板に大きくきれいな字を書きます。クラスには十二人の学生がいます。',
          id: 'Saya belajar bahasa Jepang di sekolah bahasa Jepang. Setiap Rabu pagi ada pelajaran kanji. Gurunya adalah Pak Sato. Pak Sato selalu memakai kemeja putih dan menulis huruf yang besar serta rapi di papan tulis. Di kelas ada dua belas siswa.',
        },
        {
          jp: '今日の授業では、新しい漢字を十個習いました。たとえば、「読む」「書く」「聞く」「話す」などの漢字です。まず、先生が読み方と意味を説明しました。それから、みんなで声を出して三回読みました。そのあと、ノートにそれぞれの漢字を五回ずつ書きました。',
          id: 'Pada pelajaran hari ini, kami mempelajari sepuluh kanji baru. Misalnya, kanji "membaca", "menulis", "mendengar", "berbicara", dan sebagainya. Pertama, guru menjelaskan cara baca dan artinya. Setelah itu, kami semua membacanya dengan suara keras tiga kali. Kemudian, kami menulis masing-masing kanji lima kali di buku catatan.',
        },
        {
          jp: '授業の最後に、先週習った漢字の小さいテストがありました。わたしは昨日家でたくさん練習したので、全部できました。佐藤先生はわたしのテストを見て、「リナさん、よくがんばりましたね」と言いました。来週も百点をとれるように、毎日少しずつ復習したいです。',
          id: 'Di akhir pelajaran, ada tes kecil mengenai kanji yang dipelajari minggu lalu. Karena kemarin saya banyak berlatih di rumah, saya bisa mengerjakan semuanya. Pak Sato melihat hasil tes saya dan berkata, "Rina, kamu sudah berusaha keras ya." Agar minggu depan juga bisa mendapat nilai seratus, saya ingin mengulang pelajaran sedikit demi sedikit setiap hari.',
        },
      ],
      questions: [
        {
          questionJp: '漢字の授業は何曜日にありますか。',
          questionId: 'Pelajaran kanji ada pada hari apa?',
          options: [
            '月曜日です。',
            '火曜日です。',
            '水曜日です。',
            '金曜日です。',
          ],
          optionsId: [
            'Hari Senin.',
            'Hari Selasa.',
            'Hari Rabu.',
            'Hari Jumat.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 1 disebutkan 「毎週水曜日の午前中に、漢字の授業があります」 (Setiap Rabu pagi ada pelajaran kanji).',
        },
        {
          questionJp: '学生たちはノートに新しい漢字を何回ずつ書きましたか。',
          questionId: 'Berapa kali masing-masing kanji baru ditulis siswa di buku catatan?',
          options: [
            '五回ずつ書きました。',
            '三回ずつ書きました。',
            '十回ずつ書きました。',
            '十二回ずつ書きました。',
          ],
          optionsId: [
            'Ditulis lima kali masing-masing.',
            'Ditulis tiga kali masing-masing.',
            'Ditulis sepuluh kali masing-masing.',
            'Ditulis dua belas kali masing-masing.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 2 tertulis 「ノートにそれぞれの漢字を五回ずつ書きました」 (Menulis masing-masing kanji lima kali di buku catatan).',
        },
        {
          questionJp: 'リナさんはどうして小さいテストが全部できましたか。',
          questionId: 'Mengapa Rina bisa mengerjakan seluruh tes kecil itu?',
          options: [
            'テストがとてもかんたんだったからです。',
            '昨日家でたくさん練習したからです。',
            '授業のときに友だちに聞いたからです。',
            '辞書を見ながら書いたからです。',
          ],
          optionsId: [
            'Karena tesnya sangat mudah.',
            'Karena kemarin banyak berlatih di rumah.',
            'Karena bertanya kepada teman saat pelajaran.',
            'Karena menulis sambil melihat kamus.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 3 dijelaskan 「わたしは昨日家でたくさん練習したので、全部できました」.',
        },
      ],
      level: 'easy',
    },

    // 2. easy
    {
      title: 'Belajar Bersama di Perpustakaan',
      titleJp: '図書館でのグループ勉強',
      paragraphs: [
        {
          jp: '来週の月曜日に、日本語の大きいテストがあります。だから、今日の午後、わたしはクラスの友だち二人といっしょに図書館へ勉強しに行きました。友だちはタイのマリさんと、韓国のミンさんです。図書館の二階はとても静かで、大きいテーブルがあります。わたしたちは窓の近くの席にすわりました。',
          id: 'Senin minggu depan ada ujian bahasa Jepang yang besar. Oleh karena itu, siang ini saya pergi belajar ke perpustakaan bersama dua teman sekelas. Teman saya adalah Mari dari Thailand dan Min dari Korea. Lantai dua perpustakaan sangat tenang dan memiliki meja yang besar. Kami duduk di kursi dekat jendela.',
        },
        {
          jp: 'わたしたちはまず、教科書を見ながら文法の復習をしました。わたしは助詞の使い方が少し苦手です。でも、ミンさんがやさしい例文を書いて教えてくれたので、よくわかりました。そのあと、マリさんが「単語のクイズをしましょう」と言いました。三人で交代しながら、ことばの意味を答え合いました。',
          id: 'Pertama-tama kami mengulang tata bahasa sambil melihat buku pelajaran. Saya agak lemah dalam penggunaan partikel. Namun, karena Min menuliskan contoh kalimat yang mudah dan mengajarkannya, saya jadi paham betul. Setelah itu, Mari berkata, "Ayo kita main kuis kosakata." Kami bertiga bergantian saling menjawab arti kata.',
        },
        {
          jp: '二時間ぐらい勉強して、少しつかれました。だから、図書館を出て、一階のロビーで冷たいお茶を飲みながら十五分休みました。それから、もう一時間だけ読解の問題を解きました。一人で勉強するより、友だちといっしょのほうが楽しいし、よく覚えられます。月曜日のテストが楽しみです。',
          id: 'Setelah belajar sekitar dua jam, kami sedikit lelah. Karena itu, kami keluar dari perpustakaan dan beristirahat lima belas menit di lobi lantai satu sambil minum teh dingin. Setelah itu, kami mengerjakan soal membaca selama satu jam lagi saja. Dibanding belajar sendiri, belajar bersama teman lebih menyenangkan dan lebih mudah diingat. Saya menantikan ujian hari Senin.',
        },
      ],
      questions: [
        {
          questionJp: '三人は図書館のどこにすわりましたか。',
          questionId: 'Di mana mereka bertiga duduk di perpustakaan?',
          options: [
            '一階のロビーです。',
            '二階の入り口の近くです。',
            '一階の大きいテーブルです。',
            '二階の窓の近くの席です。',
          ],
          optionsId: [
            'Di lobi lantai satu.',
            'Di dekat pintu masuk lantai dua.',
            'Di meja besar lantai satu.',
            'Di kursi dekat jendela lantai dua.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 1 disebutkan 「図書館の二階はとても静かで、大きいテーブルがあります。わたしたちは窓の近くの席にすわりました」.',
        },
        {
          questionJp: 'ミンさんはわたしに何を教えてくれましたか。',
          questionId: 'Apa yang diajarkan Min kepada penulis?',
          options: [
            '漢字の書き方です。',
            '助詞の使い方です。',
            'タイ語のことばです。',
            '読解の答えです。',
          ],
          optionsId: [
            'Cara menulis kanji.',
            'Cara menggunakan partikel.',
            'Kosakata bahasa Thailand.',
            'Jawaban soal membaca.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 2 dijelaskan bahwa penulis kurang mahir dalam 「助詞の使い方」 (penggunaan partikel), lalu 「ミンさんがやさしい例文を書いて教えてくれたので、よくわかりました」.',
        },
        {
          questionJp: '十五分休んだあと、三人は何をしましたか。',
          questionId: 'Setelah beristirahat lima belas menit, apa yang mereka bertiga lakukan?',
          options: [
            'もう一時間読解の問題を解きました。',
            '単語のクイズをしました。',
            'それぞれの家へ帰りました。',
            '一階で本を借りました。',
          ],
          optionsId: [
            'Mengerjakan soal membaca satu jam lagi.',
            'Bermain kuis kosakata.',
            'Pulang ke rumah masing-masing.',
            'Meminjam buku di lantai satu.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 3 tertulis 「それから、もう一時間だけ読解の問題を解きました」 (Setelah itu, mengerjakan soal membaca satu jam lagi saja).',
        },
      ],
      level: 'easy',
    },

    // 3. medium
    {
      title: 'Presentasi Pertama dalam Bahasa Jepang',
      titleJp: 'はじめての日本語のスピーチ',
      paragraphs: [
        {
          jp: 'きのう、日本語のクラスではじめてのスピーチ大会がありました。テーマは「自分の国の好きなもの」で、一人三分ぐらい話さなければなりません。わたしはインドネシアのコーヒーについて話すことにしました。一週間前から原稿を書いて、先生に文法を直してもらいました。',
          id: 'Kemarin ada lomba pidato pertama di kelas bahasa Jepang. Temanya adalah "Hal yang disukai dari negara sendiri", dan setiap orang harus berbicara sekitar tiga menit. Saya memutuskan berbicara tentang kopi Indonesia. Sejak seminggu sebelumnya saya menulis naskah dan meminta guru memperbaiki tata bahasanya.',
        },
        {
          jp: '家では、鏡の前で毎日何回も練習しました。最初は原稿を見ないと話せませんでしたが、四日目ごろから見ないで言えるようになりました。でも、本番の日、教室の前に立ったとき、むねがどきどきして少しことばを忘れてしまいました。そのとき、席にすわっている友だちがえがおでうなずいてくれたので、落ち着きました。',
          id: 'Di rumah, saya berlatih berkali-kali setiap hari di depan cermin. Awalnya saya tidak bisa berbicara tanpa melihat naskah, tetapi sejak sekitar hari keempat saya bisa mengucapkannya tanpa melihat. Namun, pada hari pelaksanaan, ketika berdiri di depan kelas, dada saya berdebar dan saya sempat melupakan sedikit kata. Saat itu, teman yang duduk di bangku mengangguk sambil tersenyum, sehingga saya menjadi tenang.',
        },
        {
          jp: 'わたしはゆっくり、はっきりした声で最後まで話し終わりました。コーヒーの写真をみんなに見せたら、「おいしそう」「飲んでみたい」という声が聞こえました。スピーチのあとで、先生から「発音がとてもきれいでしたよ」とほめられました。とてもきんちょうしましたが、最後までやりとげて自信がつきました。',
          id: 'Saya berbicara perlahan dengan suara yang jelas sampai selesai. Ketika saya menunjukkan foto kopi kepada semua orang, terdengar suara "terlihat enak" dan "ingin mencoba minum". Setelah pidato, guru memuji saya, "Pelafalannya sangat bagus ya." Meskipun sangat gugup, saya menjadi lebih percaya diri karena berhasil menyelesaikannya sampai akhir.',
        },
      ],
      questions: [
        {
          questionJp: 'わたしは何についてスピーチをしましたか。',
          questionId: 'Tentang apa penulis berpidato?',
          options: [
            'インドネシアの旅行についてです。',
            'インドネシアのコーヒーについてです。',
            '日本の学校生活についてです。',
            '自分の家族についてです。',
          ],
          optionsId: [
            'Tentang wisata Indonesia.',
            'Tentang kopi Indonesia.',
            'Tentang kehidupan sekolah di Jepang.',
            'Tentang keluarganya sendiri.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 1 disebutkan 「わたしはインドネシアのコーヒーについて話すことにしました」 (Saya memutuskan berbicara tentang kopi Indonesia).',
        },
        {
          questionJp: '本番の日、わたしはどうして落ち着きましたか。',
          questionId: 'Pada hari pelaksanaan, mengapa penulis menjadi tenang?',
          options: [
            '原稿を見てもいいと言われたからです。',
            '先生がかわりに読んでくれたからです。',
            '友だちがえがおでうなずいてくれたからです。',
            '水を飲んで少し休んだからです。',
          ],
          optionsId: [
            'Karena diperbolehkan melihat naskah.',
            'Karena guru membacakannya sebagai ganti.',
            'Karena teman mengangguk sambil tersenyum.',
            'Karena minum air dan beristirahat sebentar.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 2 tertulis 「席にすわっている友だちがえがおでうなずいてくれたので、落ち着きました」.',
        },
        {
          questionJp: 'スピーチのあとで、先生は何と言いましたか。',
          questionId: 'Setelah pidato, apa yang dikatakan guru?',
          options: [
            '写真がもっと大きいほうがいいと言いました。',
            'もう少し速く話したほうがいいと言いました。',
            'コーヒーを今度持ってきてくださいと言いました。',
            '発音がとてもきれいだったと言いました。',
          ],
          optionsId: [
            'Mengatakan fotonya sebaiknya lebih besar.',
            'Mengatakan sebaiknya berbicara sedikit lebih cepat.',
            'Meminta membawa kopi lain kali.',
            'Mengatakan pelafalannya sangat bagus.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 3 disebutkan 「スピーチのあとで、先生から『発音がとてもきれいでしたよ』とほめられました」.',
        },
      ],
      level: 'medium',
    },

    // 4. medium
    {
      title: 'Mencari Kamus Elektronik yang Hilang',
      titleJp: 'なくした電子辞書',
      paragraphs: [
        {
          jp: '昨日の夕方、家へ帰ってからカバンの中を見たら、電子辞書がありませんでした。その電子辞書は、去年日本へ来るときに父が買ってくれた大切なものです。わたしはびっくりして、すぐに部屋中をさがしましたが、どこにもありませんでした。きっと学校に忘れたのだと思いました。',
          id: 'Kemarin sore, setelah pulang ke rumah dan melihat ke dalam tas, kamus elektronik saya tidak ada. Kamus elektronik itu adalah barang berharga yang dibelikan ayah saat saya datang ke Jepang tahun lalu. Saya terkejut dan segera mencari ke seluruh kamar, tetapi tidak ada di mana pun. Saya berpikir pasti tertinggal di sekolah.',
        },
        {
          jp: '今朝、わたしはいつもより三十分早く学校へ行きました。まず、昨日授業を受けた二〇四号室へ行って、自分の机の中やいすの下を見ました。でも、そこにはありませんでした。次に、クラスの友だちに聞いてみましたが、だれも知りませんでした。わたしは困ってしまって、職員室へ行きました。',
          id: 'Tadi pagi, saya pergi ke sekolah tiga puluh menit lebih awal dari biasanya. Pertama, saya pergi ke ruang 204 tempat saya mengikuti pelajaran kemarin, lalu memeriksa dalam laci meja saya dan di bawah kursi. Namun, tidak ada di sana. Berikutnya, saya mencoba bertanya kepada teman sekelas, tetapi tidak ada yang tahu. Saya merasa bingung dan pergi ke ruang guru.',
        },
        {
          jp: '職員室で田中先生に「白い電子辞書を見ませんでしたか」と聞きました。すると、先生は引き出しから白い電子辞書を出して、「これですか。昨日の夕方、そうじの人が教室の後ろのたなで見つけて、持ってきてくれましたよ」と言いました。わたしは本当に安心しました。これからは、教室を出る前に必ず忘れ物がないか確認しようと思います。',
          id: 'Di ruang guru saya bertanya kepada Pak Tanaka, "Apakah Bapak melihat kamus elektronik berwarna putih?" Lalu, guru mengeluarkan kamus elektronik putih dari laci dan berkata, "Apakah ini? Kemarin sore petugas kebersihan menemukannya di rak belakang kelas dan membawanya ke sini." Saya benar-benar lega. Mulai sekarang, sebelum keluar dari kelas saya akan selalu memeriksa apakah ada barang yang tertinggal.',
        },
      ],
      questions: [
        {
          questionJp: '電子辞書はだれが買ってくれたものですか。',
          questionId: 'Siapa yang membelikan kamus elektronik itu?',
          options: [
            '父が買ってくれました。',
            '母が買ってくれました。',
            '田中先生が買ってくれました。',
            'クラスの友だちが買ってくれました。',
          ],
          optionsId: [
            'Ayah yang membelikannya.',
            'Ibu yang membelikannya.',
            'Pak Tanaka yang membelikannya.',
            'Teman sekelas yang membelikannya.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 1 disebutkan 「去年日本へ来るときに父が買ってくれた大切なものです」 (Barang berharga yang dibelikan ayah saat datang ke Jepang tahun lalu).',
        },
        {
          questionJp: '電子辞書はどこで見つかりましたか。',
          questionId: 'Di mana kamus elektronik itu ditemukan?',
          options: [
            '自分の机の中です。',
            'いすの下です。',
            '教室の後ろのたなです。',
            '学校の入り口です。',
          ],
          optionsId: [
            'Di dalam meja sendiri.',
            'Di bawah kursi.',
            'Di rak belakang kelas.',
            'Di pintu masuk sekolah.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 3 guru berkata 「昨日の夕方、そうじの人が教室の後ろのたなで見つけて、持ってきてくれましたよ」.',
        },
        {
          questionJp: '電子辞書を職員室へ持ってきてくれたのはだれですか。',
          questionId: 'Siapa yang membawa kamus elektronik itu ke ruang guru?',
          options: [
            'クラスの友だちです。',
            'そうじの人です。',
            '別のクラスの学生です。',
            '田中先生です。',
          ],
          optionsId: [
            'Teman sekelas.',
            'Petugas kebersihan.',
            'Siswa dari kelas lain.',
            'Pak Tanaka.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 3 tertulis 「そうじの人が教室の後ろのたなで見つけて、持ってきてくれましたよ」 (Petugas kebersihan menemukannya dan membawanya ke ruang guru).',
        },
      ],
      level: 'medium',
    },

    // 5. hard
    {
      title: 'Cara Efektif Belajar Mendengarkan',
      titleJp: '聞き取りの上手な勉強法',
      paragraphs: [
        {
          jp: 'わたしが日本語を勉強し始めたころ、一番難しかったのは聞き取りでした。教科書を読むことはできましたが、日本人がふつうの速さで話すと、ほとんどわかりませんでした。とくに、駅のアナウンスやテレビのニュースは速すぎて、いつも困っていました。そこで、先輩にどうやって練習したらいいか相談しました。',
          id: 'Ketika saya mulai belajar bahasa Jepang, hal yang paling sulit adalah menyimak. Saya bisa membaca buku pelajaran, tetapi ketika orang Jepang berbicara dengan kecepatan normal, saya hampir tidak mengerti. Terutama pengumuman di stasiun dan berita di televisi terlalu cepat, sehingga saya selalu kesulitan. Oleh karena itu, saya berkonsultasi dengan senior mengenai cara berlatih yang baik.',
        },
        {
          jp: '先輩は二つの方法を教えてくれました。一つ目は、毎朝十五分だけ、やさしい日本語のラジオを聞くことです。全部わからなくても、止めないで最後まで聞くのが大切だそうです。二つ目は、聞こえた文をそのまま声に出してまねる練習です。わたしは毎日、電車に乗っているあいだにラジオを聞いて、夜、家で声に出して練習することにしました。',
          id: 'Senior mengajarkan dua metode. Yang pertama adalah mendengarkan radio bahasa Jepang yang mudah selama lima belas menit saja setiap pagi. Katanya, meskipun tidak mengerti semuanya, penting untuk mendengarkan sampai akhir tanpa berhenti. Yang kedua adalah latihan menirukan kalimat yang terdengar secara langsung dengan bersuara. Saya memutuskan mendengarkan radio setiap hari selama naik kereta, lalu berlatih bersuara di rumah pada malam hari.',
        },
        {
          jp: 'また、わからないことばが出てきたときは、小さいメモ帳に書いて、あとで辞書で調べました。この方法を三か月ぐらい続けたら、少しずつ日本人の話がわかるようになってきました。先週の聞き取りテストでは、前より二十点も高い点数をとることができました。毎日少しずつ続けることが一番大事だと感じています。',
          id: 'Selain itu, ketika muncul kata yang tidak dimengerti, saya menulisnya di buku catatan kecil dan mencarinya di kamus nanti. Setelah melanjutkan cara ini selama sekitar tiga bulan, sedikit demi sedikit saya mulai memahami pembicaraan orang Jepang. Pada tes menyimak minggu lalu, saya berhasil meraih nilai dua puluh poin lebih tinggi dari sebelumnya. Saya merasa melanjutkan sedikit demi sedikit setiap hari adalah hal yang paling penting.',
        },
      ],
      questions: [
        {
          questionJp: 'わたしが日本語を勉強し始めたころ、何が一番難しかったですか。',
          questionId: 'Saat penulis mulai belajar bahasa Jepang, apa yang paling sulit?',
          options: [
            '漢字を書くことでした。',
            '教科書を読むことでした。',
            '文法を覚えることでした。',
            '聞き取りでした。',
          ],
          optionsId: [
            'Menulis kanji.',
            'Membaca buku pelajaran.',
            'Menghafal tata bahasa.',
            'Menyimak (mendengarkan).',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 1 disebutkan 「一番難しかったのは聞き取りでした」 (Yang paling sulit adalah menyimak).',
        },
        {
          questionJp: '先輩が教えてくれたラジオの聞き方について、正しいものはどれですか。',
          questionId: 'Mengenai cara mendengarkan radio yang diajarkan senior, manakah yang benar?',
          options: [
            '全部わからなくても、止めないで最後まで聞くこと。',
            'わからないところで止めて、すぐ辞書を引くこと。',
            '夜ねむる前に一時間聞くこと。',
            'ニュースだけを選んで聞くこと。',
          ],
          optionsId: [
            'Meskipun tidak paham semua, dengarkan sampai akhir tanpa berhenti.',
            'Berhenti di bagian yang tidak paham dan langsung membuka kamus.',
            'Mendengarkan satu jam sebelum tidur malam.',
            'Memilih dan mendengarkan berita saja.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 2 tertulis 「全部わからなくても、止めないで最後まで聞くのが大切だそうです」.',
        },
        {
          questionJp: 'わたしはいつ声に出してまねる練習をしていますか。',
          questionId: 'Kapan penulis melakukan latihan menirukan dengan bersuara?',
          options: [
            '朝、電車に乗っているあいだです。',
            '学校の昼休みです。',
            '夜、家です。',
            '休日の図書館です。',
          ],
          optionsId: [
            'Pagi hari saat naik kereta.',
            'Saat istirahat siang di sekolah.',
            'Malam hari di rumah.',
            'Di perpustakaan saat hari libur.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 2 dijelaskan 「電車に乗っているあいだにラジオを聞いて、夜、家で声に出して練習することにしました」.',
        },
      ],
      level: 'hard',
    },
  ],

  // =========================================================================
  // UNIT 4: Meja Makan & Jajanan Harian
  // =========================================================================
  'n5-unit-4': [
    // 1. easy
    {
      title: 'Bekal Makan Siang Buatan Sendiri',
      titleJp: '手作りのおべんとう',
      paragraphs: [
        {
          jp: 'わたしは先月から、毎日自分でおべんとうを作って会社へ持って行っています。前はいつもコンビニでおべんとうやパンを買っていました。でも、毎日外で買うと、お金がたくさんかかります。それに、野菜をあまり食べない日が多かったです。',
          id: 'Sejak bulan lalu, saya setiap hari membuat bekal sendiri dan membawanya ke kantor. Sebelumnya saya selalu membeli bekal atau roti di minimarket. Namun, kalau setiap hari membeli di luar, uang yang keluar sangat banyak. Selain itu, banyak hari ketika saya jarang makan sayuran.',
        },
        {
          jp: '朝六時ごろに起きて、二十分ぐらいでおべんとうを作ります。おにぎり二つと、たまごやきと、ブロッコリーと、小さいトマトを入れることが多いです。おかずは前の日の夜に少し作っておくこともあります。おべんとう箱は青くてかわいい形です。',
          id: 'Saya bangun sekitar pukul enam pagi dan membuat bekal dalam waktu sekitar dua puluh menit. Saya sering memasukkan dua onigiri, telur dadar gulung, brokoli, dan tomat kecil. Kadang-kadang lauknya sudah saya buat sedikit pada malam sebelumnya. Kotak bekal saya berwarna biru dengan bentuk yang lucu.',
        },
        {
          jp: '昼休みに、会社の食堂で友だちといっしょに食べます。友だちは「とてもおいしそうですね」と言ってくれます。自分で作ると、好きなものを入れられるし、体にもいいと思います。今月は先月よりお金をたくさん貯めることができました。これからも続けたいです。',
          id: 'Pada jam istirahat siang, saya makan bersama teman di kantin kantor. Teman saya berkata, "Terlihat sangat lezat ya." Kalau membuat sendiri, saya bisa memasukkan makanan yang disukai dan menurut saya juga baik untuk tubuh. Bulan ini saya bisa menabung uang jauh lebih banyak daripada bulan lalu. Saya ingin melanjutkannya mulai sekarang.',
        },
      ],
      questions: [
        {
          questionJp: 'わたしはどうしておべんとうを作り始めましたか。',
          questionId: 'Mengapa penulis mulai membuat bekal sendiri?',
          options: [
            '会社の近くにコンビニがないからです。',
            '外で買うとお金がかかり、野菜も少ないからです。',
            '友だちにおべんとうをあげたいからです。',
            '料理の先生になりたいからです。',
          ],
          optionsId: [
            'Karena tidak ada minimarket di dekat kantor.',
            'Karena beli di luar mahal dan sayurannya juga sedikit.',
            'Karena ingin memberi bekal kepada teman.',
            'Karena ingin menjadi guru memasak.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 1 disebutkan bahwa membeli di luar butuh banyak uang (「お金がたくさんかかります」) dan jarang makan sayur (「野菜をあまり食べない日が多かったです」).',
        },
        {
          questionJp: 'おべんとうを作るのにどのくらいかかりますか。',
          questionId: 'Berapa lama waktu yang dibutuhkan untuk membuat bekal?',
          options: [
            '十分ぐらいです。',
            '三十分ぐらいです。',
            '二十分ぐらいです。',
            '一時間ぐらいです。',
          ],
          optionsId: [
            'Sekitar sepuluh menit.',
            'Sekitar tiga puluh menit.',
            'Sekitar dua puluh menit.',
            'Sekitar satu jam.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 2 tertulis 「朝六時ごろに起きて、二十分ぐらいでおべんとうを作ります」.',
        },
        {
          questionJp: 'わたしはどこでおべんとうを食べますか。',
          questionId: 'Di mana penulis makan bekalnya?',
          options: [
            '会社の食堂です。',
            '会社の近くの公園です。',
            'コンビニの中です。',
            '自分の机の前です。',
          ],
          optionsId: [
            'Di kantin kantor.',
            'Di taman dekat kantor.',
            'Di dalam minimarket.',
            'Di depan meja sendiri.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 3 disebutkan 「昼休みに、会社の食堂で友だちといっしょに食べます」.',
        },
      ],
      level: 'easy',
    },

    // 2. easy
    {
      title: 'Toko Es Krim Baru di Dekat Stasiun',
      titleJp: '駅の近くの新しいアイスクリーム屋',
      paragraphs: [
        {
          jp: '先週の金曜日、駅の北口に新しいアイスクリーム屋が開店しました。白くておしゃれな店なので、毎日若い人や子どもがたくさん並んでいます。昨日の午後、わたしは妹といっしょに行ってみました。とてもあつい日だったので、冷たいものが食べたかったのです。',
          id: 'Jumat minggu lalu, sebuah toko es krim baru dibuka di pintu keluar utara stasiun. Karena tokonya putih dan bergaya, setiap hari banyak anak muda dan anak-anak mengantre. Kemarin siang, saya mencoba pergi bersama adik perempuan saya. Karena harinya sangat panas, kami ingin makan sesuatu yang dingin.',
        },
        {
          jp: 'お店の中には、二十種類ぐらいのアイスクリームがありました。バニラやチョコレートだけでなく、抹茶やいちごやマンゴーもありました。わたしは抹茶とバニラを選びました。妹はいちごとチョコレートを選びました。一つ四百円でしたが、開店セールで五十円安くなりました。',
          id: 'Di dalam toko ada sekitar dua puluh jenis es krim. Tidak hanya vanila dan cokelat, tetapi juga ada matcha, stroberi, dan mangga. Saya memilih matcha dan vanila. Adik perempuan saya memilih stroberi dan cokelat. Harganya empat ratus yen satu, tetapi karena promo pembukaan menjadi lebih murah lima puluh yen.',
        },
        {
          jp: 'お店の前のベンチにすわって食べました。抹茶のアイスクリームは甘すぎなくて、お茶の香りがとてもよかったです。妹も「いちごがとてもフレッシュでおいしい！」とよろこんでいました。帰るとき、父と母のおみやげにバニラを二つ買いました。また来週も行きたいです。',
          id: 'Kami duduk di bangku depan toko sambil memakannya. Es krim matcha tidak terlalu manis dan aroma tehnya sangat harum. Adik perempuan saya juga gembira berkata, "Stroberinya sangat segar dan enak!" Saat pulang, saya membeli dua vanila sebagai oleh-oleh untuk ayah dan ibu. Minggu depan saya ingin pergi lagi.',
        },
      ],
      questions: [
        {
          questionJp: '新しいアイスクリーム屋はどこにありますか。',
          questionId: 'Di mana letak toko es krim yang baru?',
          options: [
            '駅の南口です。',
            'デパートの二階です。',
            '公園の中です。',
            '駅の北口です。',
          ],
          optionsId: [
            'Di pintu keluar selatan stasiun.',
            'Di lantai dua pusat perbelanjaan.',
            'Di dalam taman.',
            'Di pintu keluar utara stasiun.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 1 disebutkan 「駅の北口に新しいアイスクリーム屋が開店しました」.',
        },
        {
          questionJp: 'アイスクリームは一ついくらで買いましたか。',
          questionId: 'Berapa harga satu es krim yang mereka beli?',
          options: [
            '三百五十円です。',
            '四百円です。',
            '四百五十円です。',
            '三百円です。',
          ],
          optionsId: [
            '350 yen.',
            '400 yen.',
            '450 yen.',
            '300 yen.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 2 tertulis 「一つ四百円でしたが、開店セールで五十円安くなりました」 (400 yen dikurangi 50 yen = 350 yen).',
        },
        {
          questionJp: '父と母のおみやげに何を買いましたか。',
          questionId: 'Apa yang dibeli sebagai oleh-oleh untuk ayah dan ibu?',
          options: [
            '抹茶を二つ買いました。',
            'バニラを二つ買いました。',
            'いちごを二つ買いました。',
            'マンゴーを二つ買いました。',
          ],
          optionsId: [
            'Membeli dua matcha.',
            'Membeli dua vanila.',
            'Membeli dua stroberi.',
            'Membeli dua mangga.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 3 disebutkan 「父と母のおみやげにバニラを二つ買いました」.',
        },
      ],
      level: 'easy',
    },

    // 3. medium
    {
      title: 'Belajar Membuat Ramen di Rumah',
      titleJp: '家でラーメンを作る',
      paragraphs: [
        {
          jp: 'わたしは日本のラーメンが大好きです。とくに、寒い日に食べるあたたかいみそラーメンが一番好きです。いつもお店で食べますが、先週の日曜日は雨が強かったので、外へ出たくありませんでした。そこで、ルームメイトのユウジさんに「家でラーメンを作ってみませんか」と言いました。',
          id: 'Saya sangat menyukai ramen Jepang. Terutama, saya paling suka miso ramen hangat yang dimakan pada hari dingin. Biasanya saya makan di restoran, tetapi hari Minggu minggu lalu hujannya deras sehingga saya tidak ingin keluar. Maka saya berkata kepada teman sekamar saya, Yuji, "Bagaimana kalau kita mencoba membuat ramen di rumah?"',
        },
        {
          jp: 'まず、近くのスーパーへ行って、めん、みそ、とり肉、ねぎ、もやし、たまごを買いました。ユウジさんは料理が上手なので、作り方を一つずつ教えてくれました。わたしは野菜を切って、ユウジさんはスープを作りました。ゆでたまごは、ちょうどいいかたさにするために七分ゆでました。台所からとてもいいにおいがしてきました。',
          id: 'Pertama, kami pergi ke supermarket dekat sini untuk membeli mi, miso, daging ayam, daun bawang, taoge, dan telur. Karena Yuji pandai memasak, dia mengajari cara membuatnya satu per satu. Saya memotong sayuran, dan Yuji membuat kuahnya. Telur rebus direbus selama tujuh menit agar tingkat kematangannya pas. Dari dapur mulai tercium aroma yang sangat harum.',
        },
        {
          jp: '三十分ぐらいで、おいしそうなみそラーメンができました。わたしは少し辛い味が好きなので、上に少しとうがらしをかけました。食べてみたら、お店のラーメンと同じくらいおいしかったです。二人で「また作ろう」と言いながら、スープまで全部飲みました。雨の日でしたが、とても楽しい日曜日になりました。',
          id: 'Dalam waktu sekitar tiga puluh menit, miso ramen yang tampak lezat selesai dibuat. Karena saya suka rasa yang sedikit pedas, saya menaburkan sedikit bubuk cabai di atasnya. Ketika dicoba, rasanya selezat ramen di restoran. Sambil sama-sama berkata "Ayo buat lagi", kami menghabiskan semuanya sampai ke kuahnya. Meskipun hari hujan, itu menjadi hari Minggu yang sangat menyenangkan.',
        },
      ],
      questions: [
        {
          questionJp: '先週の日曜日、どうして家でラーメンを作ることにしましたか。',
          questionId: 'Mengapa Minggu minggu lalu mereka memutuskan membuat ramen di rumah?',
          options: [
            'お店が休みだったからです。',
            'お金が足りなかったからです。',
            '雨が強くて外へ出たくなかったからです。',
            'スーパーでラーメンが安かったからです。',
          ],
          optionsId: [
            'Karena restorannya tutup.',
            'Karena uangnya tidak cukup.',
            'Karena hujan deras dan tidak ingin keluar.',
            'Karena ramen di supermarket murah.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 1 disebutkan 「先週の日曜日は雨が強かったので、外へ出たくありませんでした」.',
        },
        {
          questionJp: '料理のとき、わたしは何をしましたか。',
          questionId: 'Saat memasak, apa yang dilakukan penulis?',
          options: [
            'スープを作りました。',
            '野菜を切りました。',
            'お皿を洗いました。',
            'めんだけゆでました。',
          ],
          optionsId: [
            'Membuat kuah.',
            'Memotong sayuran.',
            'Mencuci piring.',
            'Hanya merebus mi.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 2 tertulis 「わたしは野菜を切って、ユウジさんはスープを作りました」 (Saya memotong sayuran, Yuji membuat kuah).',
        },
        {
          questionJp: 'わたしはどうしてラーメンの上にとうがらしをかけましたか。',
          questionId: 'Mengapa penulis menaburkan cabai di atas ramen?',
          options: [
            'みそを入れ忘れたからです。',
            'ユウジさんにすすめられたからです。',
            'スープが冷たかったからです。',
            '少し辛い味が好きだからです。',
          ],
          optionsId: [
            'Karena lupa memasukkan miso.',
            'Karena disarankan oleh Yuji.',
            'Karena kuahnya dingin.',
            'Karena menyukai rasa yang sedikit pedas.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 3 dijelaskan 「わたしは少し辛い味が好きなので、上に少しとうがらしをかけました」.',
        },
      ],
      level: 'medium',
    },

    // 4. medium
    {
      title: 'Makan Malam di Restoran Keluarga',
      titleJp: 'ファミリーレストランの夕食',
      paragraphs: [
        {
          jp: '昨日の夜、家族四人で家の近くのファミリーレストランへ夕食を食べに行きました。昨日は弟の十歳の誕生日だったのです。そのレストランは、和食も洋食も中華料理もあるので、家族みんなが好きです。六時半ごろ店に着いたら、少しこんでいて十分ぐらい待ちました。',
          id: 'Tadi malam, kami sekeluarga berempat pergi makan malam ke restoran keluarga dekat rumah. Kemarin adalah ulang tahun ke-10 adik laki-laki saya. Karena restoran itu punya masakan Jepang, Barat, dan Tionghoa, seluruh keluarga menyukainya. Ketika tiba di restoran sekitar pukul enam tiga puluh, tempatnya agak ramai sehingga kami menunggu sekitar sepuluh menit.',
        },
        {
          jp: '席にすわってから、それぞれ好きなメニューを選びました。弟は一番好きなハンバーグとフライドポテトを注文しました。父は魚の定食とみそ汁、母はえびのスパゲッティにしました。わたしはチキンカレーと小さいサラダをたのみました。飲み物は、みんなドリンクバーにしました。',
          id: 'Setelah duduk di meja, masing-masing memilih menu yang disukai. Adik laki-laki memesan hamburg steak dan kentang goreng kesukaannya. Ayah memilih paket ikan dan sup miso, sedangkan ibu memilih spageti udang. Saya memesan kari ayam dan salad kecil. Untuk minuman, kami semua memilih drink bar.',
        },
        {
          jp: '食事が終わったあと、店員さんが小さいチョコレートケーキを持ってきてくれました。ケーキの上には「おたんじょうびおめでとう」と書いてありました。弟はとてもおどろいて、うれしそうにろうそくの火をけしました。家族みんなでゆっくり話しながら食べる夕食は、本当においしかったです。',
          id: 'Setelah selesai makan, pelayan membawakan kue cokelat kecil. Di atas kue tertulis "Selamat ulang tahun". Adik laki-laki sangat terkejut dan meniup api lilin dengan wajah gembira. Makan malam sambil mengobrol santai bersama seluruh keluarga terasa benar-benar lezat.',
        },
      ],
      questions: [
        {
          questionJp: '家族はどうしてファミリーレストランへ行きましたか。',
          questionId: 'Mengapa keluarga pergi ke restoran keluarga?',
          options: [
            '弟の誕生日だったからです。',
            '母が料理を作る時間がなかったからです。',
            '新しいレストランができたからです。',
            '父の仕事の休みだったからです。',
          ],
          optionsId: [
            'Karena hari itu ulang tahun adik laki-laki.',
            'Karena ibu tidak punya waktu memasak.',
            'Karena restoran baru dibuka.',
            'Karena hari libur kerja ayah.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 1 disebutkan 「昨日は弟の十歳の誕生日だったのです」.',
        },
        {
          questionJp: 'お母さんは何を注文しましたか。',
          questionId: 'Apa yang dipesan ibu?',
          options: [
            '魚の定食とみそ汁です。',
            'チキンカレーとサラダです。',
            'えびのスパゲッティです。',
            'ハンバーグとフライドポテトです。',
          ],
          optionsId: [
            'Paket ikan dan sup miso.',
            'Kari ayam dan salad.',
            'Spageti udang.',
            'Hamburg steak dan kentang goreng.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 2 tertulis 「母はえびのスパゲッティにしました」 (Ibu memilih spageti udang).',
        },
        {
          questionJp: 'レストランに着いたとき、どのくらい待ちましたか。',
          questionId: 'Ketika tiba di restoran, berapa lama mereka menunggu?',
          options: [
            'すぐすわれました。',
            '十分ぐらい待ちました。',
            '三十分ぐらい待ちました。',
            '一時間ぐらい待ちました。',
          ],
          optionsId: [
            'Langsung bisa duduk.',
            'Menunggu sekitar sepuluh menit.',
            'Menunggu sekitar tiga puluh menit.',
            'Menunggu sekitar satu jam.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 1 dijelaskan 「少しこんでいて十分ぐらい待ちました」.',
        },
      ],
      level: 'medium',
    },

    // 5. hard
    {
      title: 'Memilih Kue untuk Pesta Sekolah',
      titleJp: '学校のパーティーのケーキ選び',
      paragraphs: [
        {
          jp: '来週の金曜日に、わたしのクラスで十五人のお別れパーティーを開きます。わたしはケーキを買う係になりました。みんなの予算は、ケーキ全部で六千円までです。でも、クラスの中にたまごのアレルギーがある学生が一人いるので、店を選ぶときに気をつけなければなりません。',
          id: 'Jumat minggu depan, kelas saya akan mengadakan pesta perpisahan untuk lima belas orang. Saya menjadi penanggung jawab pembelian kue. Anggaran kami semua adalah maksimal enam ribu yen untuk seluruh kue. Namun, karena di kelas ada satu siswa yang alergi telur, saya harus berhati-hati saat memilih toko.',
        },
        {
          jp: '昨日、わたしは学校の近くの二つのケーキ屋へ行って調べました。一つ目の「さくらケーキ」は、いちごのショートケーキが安くて、十五人分で五千五百円でした。でも、店員さんに聞いたら、たまごを使っていないケーキは置いていないと言われました。二つ目の「みどりベーカリー」には、たまごも牛乳も使っていないフルーツのタルトがありました。',
          id: 'Kemarin, saya pergi mengecek dua toko kue di dekat sekolah. Toko pertama, "Sakura Cake", kue shortcake stroberinya murah, lima ribu lima ratus yen untuk lima belas orang. Namun, saat saya bertanya kepada pelayan, katanya mereka tidak menyediakan kue tanpa telur. Toko kedua, "Midori Bakery", memiliki tart buah yang tidak menggunakan telur maupun susu.',
        },
        {
          jp: '「みどりベーカリー」のタルトは十五人分で五千八百円なので、予算の中に入ります。ただ、受け取りは午後三時以降になるそうです。パーティーは午後四時から始まるので、ちょうど間に合います。わたしは今朝、クラスのみんなに説明してさんせいをもらってから、電話で予約しました。みんなで同じケーキを食べられるのがうれしいです。',
          id: 'Tart di "Midori Bakery" harganya lima ribu delapan ratus yen untuk lima belas orang, jadi masuk dalam anggaran. Hanya saja, pengambilannya mulai pukul tiga sore ke atas. Karena pesta dimulai pukul empat sore, waktunya pas sekali. Tadi pagi, setelah menjelaskan kepada teman-teman sekelas dan mendapat persetujuan, saya memesannya lewat telepon. Saya senang semua orang bisa makan kue yang sama.',
        },
      ],
      questions: [
        {
          questionJp: '「さくらケーキ」でケーキを買わなかった理由は何ですか。',
          questionId: 'Apa alasan tidak membeli kue di "Sakura Cake"?',
          options: [
            '予算より値段が高かったからです。',
            '午後四時までに受け取れなかったからです。',
            '学校からとても遠かったからです。',
            'たまごを使っていないケーキがなかったからです。',
          ],
          optionsId: [
            'Karena harganya lebih mahal dari anggaran.',
            'Karena tidak bisa diambil sebelum pukul 4 sore.',
            'Karena sangat jauh dari sekolah.',
            'Karena tidak ada kue yang tanpa telur.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 1 ada siswa yang alergi telur, dan di paragraf 2 dijelaskan 「たまごを使っていないケーキは置いていないと言われました」.',
        },
        {
          questionJp: '「みどりベーカリー」のタルトはいくらですか。',
          questionId: 'Berapa harga tart di "Midori Bakery"?',
          options: [
            '五千五百円です。',
            '五千八百円です。',
            '六千円です。',
            '六千五百円です。',
          ],
          optionsId: [
            '5.500 yen.',
            '5.800 yen.',
            '6.000 yen.',
            '6.500 yen.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 3 disebutkan 「『みどりベーカリー』のタルトは十五人分で五千八百円なので、予算の中に入ります」.',
        },
        {
          questionJp: 'ケーキの予約はいつ、どのようにしましたか。',
          questionId: 'Kapan dan bagaimana pemesanan kue dilakukan?',
          options: [
            '今朝、電話で予約しました。',
            '昨日、お店で直接予約しました。',
            '今朝、インターネットで予約しました。',
            '来週の金曜日に予約する予定です。',
          ],
          optionsId: [
            'Tadi pagi, memesan lewat telepon.',
            'Kemarin, memesan langsung di toko.',
            'Tadi pagi, memesan lewat internet.',
            'Berencana memesan Jumat depan.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 3 tertulis 「わたしは今朝、クラスのみんなに説明してさんせいをもらってから、電話で予約しました」.',
        },
      ],
      level: 'hard',
    },
  ],

  // =========================================================================
  // UNIT 5: Busana, Kamar & Transaksi Toko
  // =========================================================================
  'n5-unit-5': [
    // 1. easy
    {
      title: 'Membeli Mantel Hangat untuk Musim Dingin',
      titleJp: '冬のためのあたたかいコート',
      paragraphs: [
        {
          jp: '十一月になって、毎日とても寒くなりました。わたしの古いコートは小さくなってしまったので、新しいコートを買うことにしました。昨日の午後、母といっしょに駅の前のデパートへ行きました。デパートの三階に大きい服の売り場があります。冬物のコートがたくさん並んでいました。',
          id: 'Memasuki bulan November, setiap hari menjadi sangat dingin. Karena mantel lama saya sudah kekecilan, saya memutuskan membeli mantel baru. Kemarin siang, saya pergi bersama ibu ke pusat perbelanjaan di depan stasiun. Di lantai tiga pusat perbelanjaan ada area pakaian yang besar. Banyak mantel musim dingin berjejer di sana.',
        },
        {
          jp: 'わたしは黒いコートと茶色いコートを見つけました。どちらもあたたかそうで、デザインがとてもすてきでした。店員さんに「着てみてもいいですか」と聞いて、両方着てみました。黒いコートは少し重かったですが、茶色いコートはとても軽くて動きやすかったです。母も「茶色いほうがよくにあうよ」と言いました。',
          id: 'Saya menemukan mantel berwarna hitam dan mantel berwarna cokelat. Keduanya terlihat hangat dan desainnya sangat bagus. Saya bertanya kepada pelayan toko, "Bolehkah saya mencobanya?" lalu mencoba keduanya. Mantel hitam terasa sedikit berat, tetapi mantel cokelat sangat ringan dan mudah dipakai bergerak. Ibu juga berkata, "Yang cokelat lebih cocok untukmu."',
        },
        {
          jp: '値段を見たら、茶色いコートは一万二千円でした。ちょうど冬のセールだったので、二千円安くなって一万円で買うことができました。お金はクレジットカードで払いました。家に帰ってから、さっそく新しいコートを着て鏡を見ました。今年の冬はこのコートを着てたくさん出かけたいです。',
          id: 'Ketika melihat harganya, mantel cokelat itu dua belas ribu yen. Karena kebetulan sedang obral musim dingin, harganya turun dua ribu yen sehingga saya bisa membelinya dengan harga sepuluh ribu yen. Saya membayar menggunakan kartu kredit. Setelah pulang ke rumah, saya langsung memakai mantel baru itu dan bercermin. Musim dingin tahun ini saya ingin sering pergi keluar memakai mantel ini.',
        },
      ],
      questions: [
        {
          questionJp: 'わたしはどうして新しいコートを買うことにしましたか。',
          questionId: 'Mengapa penulis memutuskan membeli mantel baru?',
          options: [
            '古いコートをなくしてしまったからです。',
            '古いコートが小さくなってしまったからです。',
            '母に新しいコートをもらいたいからです。',
            '黒いコートがほしかったからです。',
          ],
          optionsId: [
            'Karena kehilangan mantel lamanya.',
            'Karena mantel lamanya sudah kekecilan.',
            'Karena ingin diberi mantel baru oleh ibu.',
            'Karena menginginkan mantel hitam.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 1 disebutkan 「わたしの古いコートは小さくなってしまったので、新しいコートを買うことにしました」.',
        },
        {
          questionJp: '茶色いコートはいくらで買いましたか。',
          questionId: 'Berapa harga mantel cokelat yang akhirnya dibeli?',
          options: [
            '八千円です。',
            '一万二千円です。',
            '一万円です。',
            '一万四千円です。',
          ],
          optionsId: [
            '8.000 yen.',
            '12.000 yen.',
            '10.000 yen.',
            '14.000 yen.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 3 tertulis 「一万二千円でした。ちょうど冬のセールだったので、二千円安くなって一万円で買うことができました」.',
        },
        {
          questionJp: 'お金はどうやって払いましたか。',
          questionId: 'Bagaimana cara penulis membayar?',
          options: [
            'クレジットカードで払いました。',
            '現金で払いました。',
            '母が払ってくれました。',
            '銀行から送りました。',
          ],
          optionsId: [
            'Membayar dengan kartu kredit.',
            'Membayar dengan uang tunai.',
            'Ibu yang membayarkannya.',
            'Mentransfer dari bank.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 3 disebutkan 「お金はクレジットカードで払いました」.',
        },
      ],
      level: 'easy',
    },

    // 2. easy
    {
      title: 'Merapikan Kamar pada Hari Sabtu',
      titleJp: '土曜日の部屋のかたづけ',
      paragraphs: [
        {
          jp: '最近仕事がいそがしかったので、わたしの部屋はとてもきたなくなってしまいました。机の上には本やノートがいっぱい置いてあって、いすの上には脱いだシャツやセーターがありました。だから、今日の土曜日、午前中に部屋を全部かたづけることにしました。まず、窓を大きく開けて、音楽をかけました。',
          id: 'Karena akhir-akhir ini pekerjaan sibuk, kamar saya menjadi sangat berantakan. Di atas meja banyak buku dan buku catatan berserakan, dan di atas kursi ada kemeja serta sweter yang sudah dilepas. Oleh karena itu, pada hari Sabtu ini, saya memutuskan membereskan seluruh kamar di pagi hari. Pertama, saya membuka jendela lebar-lebar dan menyalakan musik.',
        },
        {
          jp: 'はじめに、床に落ちていた紙や古い雑誌をゴミ袋に入れました。次に、シャツとセーターをたたんで、タンスの中にしまいました。本やノートは、種類ごとに分けて本棚にきれいに並べました。そのあと、そうじきをかけて、ぞうきんで机と床をふきました。二時間ぐらいかかって、汗をかきました。',
          id: 'Mula-mula, saya memasukkan kertas dan majalah lama yang jatuh di lantai ke kantong sampah. Berikutnya, saya melipat kemeja dan sweter lalu menyimpannya di dalam lemari pakaian. Buku dan catatan saya pisahkan menurut jenisnya dan saya susun rapi di rak buku. Setelah itu, saya memakai penyedot debu, lalu mengelap meja dan lantai dengan kain lap. Butuh waktu sekitar dua jam hingga saya berkeringat.',
        },
        {
          jp: 'かたづけが終わったあと、先週買った新しい白い電気スタンドを机の左側に置きました。それから、小さい花びんに黄色い花をさして、窓のそばにかざりました。部屋がとても広くて明るくなったように見えます。きれいな部屋で読む本は、いつもより楽しく感じます。',
          id: 'Setelah selesai merapikan, saya meletakkan lampu meja putih baru yang saya beli minggu lalu di sisi kiri meja. Lalu, saya menaruh bunga kuning di vas kecil dan memajangnya di dekat jendela. Kamar terlihat menjadi sangat luas dan terang. Buku yang dibaca di kamar yang bersih terasa lebih menyenangkan daripada biasanya.',
        },
      ],
      questions: [
        {
          questionJp: 'かたづける前、いすの上には何がありましたか。',
          questionId: 'Sebelum dirapikan, apa yang ada di atas kursi?',
          options: [
            '本やノートです。',
            '古い雑誌です。',
            '新しい電気スタンドです。',
            '脱いだシャツやセーターです。',
          ],
          optionsId: [
            'Buku dan buku catatan.',
            'Majalah lama.',
            'Lampu meja baru.',
            'Kemeja dan sweter yang sudah dilepas.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 1 tertulis 「いすの上には脱いだシャツやセーターがありました」.',
        },
        {
          questionJp: '新しい白い電気スタンドはどこに置きましたか。',
          questionId: 'Di mana lampu meja putih baru diletakkan?',
          options: [
            '机の左側です。',
            '本棚の上です。',
            'タンスのとなりです。',
            'ベッドの下です。',
          ],
          optionsId: [
            'Di sisi kiri meja.',
            'Di atas rak buku.',
            'Di sebelah lemari pakaian.',
            'Di bawah tempat tidur.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 3 disebutkan 「新しい白い電気スタンドを机の左側に置きました」.',
        },
        {
          questionJp: '部屋をかたづけるのにどのくらい時間がかかりましたか。',
          questionId: 'Berapa lama waktu yang dibutuhkan untuk membereskan kamar?',
          options: [
            '三十分ぐらいです。',
            '二時間ぐらいです。',
            '一時間ぐらいです。',
            '半日ぐらいです。',
          ],
          optionsId: [
            'Sekitar tiga puluh menit.',
            'Sekitar dua jam.',
            'Sekitar satu jam.',
            'Sekitar setengah hari.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 2 dijelaskan 「二時間ぐらいかかって、汗をかきました」.',
        },
      ],
      level: 'easy',
    },

    // 3. medium
    {
      title: 'Belanja di Pasar Loak Taman',
      titleJp: '公園のフリーマーケット',
      paragraphs: [
        {
          jp: '昨日の日曜日、わたしは友だちのユキさんと大きい公園のフリーマーケットへ行きました。フリーマーケットでは、いろいろな人が使わなくなった服やお皿や本を安く売っています。天気もよくて、午前十時ごろにはもうたくさんの人が歩いていました。見ているだけでもとても楽しかったです。',
          id: 'Hari Minggu kemarin, saya pergi ke pasar loak di taman besar bersama teman saya, Yuki. Di pasar loak, berbagai orang menjual pakaian, piring, dan buku yang sudah tidak dipakai dengan harga murah. Cuacanya juga bagus, dan sekitar pukul sepuluh pagi sudah banyak orang berjalan-jalan. Sekadar melihat-lihat saja sudah sangat menyenangkan.',
        },
        {
          jp: 'わたしは一つのお店で、きれいな青いコップを見つけました。お店の人に「これはいくらですか」と聞いたら、「五百円です」と言いました。そのとなりにあった赤いマフラーもすてきだったので、値段を聞いたら八百円でした。わたしは「二つ買うから、もう少し安くなりますか」と聞いてみました。すると、お店の人は笑って「じゃあ、二つで千円にしますよ」と言ってくれました。',
          id: 'Di salah satu lapak, saya menemukan gelas biru yang cantik. Ketika saya bertanya kepada penjual, "Ini berapa harganya?", dia menjawab, "Lima ratus yen." Syal merah yang ada di sebelahnya juga bagus, jadi saat saya tanya harganya, ternyata delapan ratus yen. Saya mencoba bertanya, "Karena saya beli dua, bisa lebih murah sedikit?" Lalu penjual tersenyum dan berkata, "Kalau begitu, dua-duanya jadi seribu yen ya."',
        },
        {
          jp: 'ユキさんは古い日本語の小説を三冊、全部で三百円で買いました。そのあと、公園のベンチでサンドイッチを食べながら、お互いの買い物をみせ合いました。デパートで買うよりずっと安いし、お店の人と話せるのもフリーマーケットのいいところです。来月また開かれるので、次はいらない服を持って売ってみたいです。',
          id: 'Yuki membeli tiga novel Jepang lama dengan total harga tiga ratus yen. Setelah itu, sambil makan roti lapis di bangku taman, kami saling memperlihatkan barang belanjaan. Jauh lebih murah dibanding membeli di pusat perbelanjaan, dan bisa mengobrol dengan penjual juga merupakan sisi menarik pasar loak. Karena bulan depan akan diadakan lagi, lain kali saya ingin membawa baju yang tidak terpakai untuk mencoba menjualnya.',
        },
      ],
      questions: [
        {
          questionJp: 'わたしは青いコップと赤いマフラーをいくらで買いましたか。',
          questionId: 'Berapa harga total penulis membeli gelas biru dan syal merah?',
          options: [
            '八百円です。',
            '千三百円です。',
            '千円です。',
            '五百円です。',
          ],
          optionsId: [
            '800 yen.',
            '1.300 yen.',
            '1.000 yen.',
            '500 yen.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 2 dijelaskan harga awalnya 500 yen + 800 yen, tetapi penjual memberi potongan: 「じゃあ、二つで千円にしますよ」 (Jadi 1.000 yen untuk keduanya).',
        },
        {
          questionJp: 'ユキさんはフリーマーケットで何を買いましたか。',
          questionId: 'Apa yang dibeli Yuki di pasar loak?',
          options: [
            '赤いマフラーを一枚買いました。',
            '古い日本語の小説を三冊買いました。',
            'きれいな青いお皿を三枚買いました。',
            '安い冬物の服を買いました。',
          ],
          optionsId: [
            'Membeli satu syal merah.',
            'Membeli tiga buku novel Jepang lama.',
            'Membeli tiga piring biru yang cantik.',
            'Membeli pakaian musim dingin yang murah.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 3 disebutkan 「ユキさんは古い日本語の小説を三冊、全部で三百円で買いました」.',
        },
        {
          questionJp: '来月のフリーマーケットで、わたしは何をしてみたいですか。',
          questionId: 'Pada pasar loak bulan depan, apa yang ingin dicoba oleh penulis?',
          options: [
            'サンドイッチを売ってみたいです。',
            'もっと安いコップをさがしたいです。',
            '新しい小説を買いたいです。',
            'いらない服を持って売ってみたいです。',
          ],
          optionsId: [
            'Ingin mencoba menjual roti lapis.',
            'Ingin mencari gelas yang lebih murah.',
            'Ingin membeli novel baru.',
            'Ingin membawa pakaian yang tidak terpakai dan mencoba menjualnya.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 3 tertulis 「次はいらない服を持って売ってみたいです」.',
        },
      ],
      level: 'medium',
    },

    // 4. medium
    {
      title: 'Menukar Ukuran Sepatu di Toko',
      titleJp: 'くつのサイズをかえる',
      paragraphs: [
        {
          jp: '先週の水曜日、わたしは父の誕生日のプレゼントにスニーカーを買いました。父は毎朝散歩をするので、歩きやすい白いスニーカーを選んだのです。父のくつのサイズは二十六センチだと思っていたので、お店で二十六センチのを買って帰りました。箱もきれいにつつんでもらいました。',
          id: 'Rabu minggu lalu, saya membeli sepatu kets sebagai hadiah ulang tahun ayah. Karena ayah berjalan-jalan setiap pagi, saya memilih sepatu kets putih yang nyaman dipakai berjalan. Karena saya mengira ukuran sepatu ayah adalah dua puluh enam sentimeter, saya membeli ukuran dua puluh enam sentimeter di toko dan pulang. Kotaknya juga dibungkus dengan rapi.',
        },
        {
          jp: '誕生日の夜、父にプレゼントをわたしました。父はとてもよろこんで、すぐにくつをはいてみました。でも、「デザインはすごく好きだけど、つま先が少しせまいね」と言いました。実は、父の足のサイズは二十六・五センチだったのです。わたしはレシートを大切にしまっていたので、次の日に店へ行ってサイズをかえてもらうことにしました。',
          id: 'Pada malam ulang tahun, saya menyerahkan hadiah kepada ayah. Ayah sangat senang dan langsung mencoba memakai sepatu itu. Namun, dia berkata, "Desainnya sangat aku suka, tetapi bagian ujung jarinya agak sempit ya." Sebenarnya, ukuran kaki ayah adalah dua puluh enam koma lima sentimeter. Karena saya menyimpan struk belanja dengan baik, saya memutuskan pergi ke toko keesokan harinya untuk menukar ukurannya.',
        },
        {
          jp: 'お店へ行って、店員さんにレシートとくつを見せながら事情を話しました。店員さんは「まだ外ではいていないので、すぐにかえられますよ」と親切に言ってくれました。さいわい、同じ白いスニーカーの二十六・五センチがお店に一足だけ残っていました。家へ帰って父にはいてもらったら、「ぴったりだ！ありがとう」とえがおになりました。',
          id: 'Saya pergi ke toko dan menjelaskan situasinya kepada pelayan sambil menunjukkan struk dan sepatunya. Pelayan dengan ramah berkata, "Karena belum dipakai di luar, bisa langsung ditukar kok." Untungnya, sepatu kets putih yang sama ukuran dua puluh enam koma lima sentimeter masih tersisa tepat satu pasang di toko. Ketika pulang dan ayah mencobanya, dia tersenyum sambil berkata, "Pas sekali! Terima kasih."',
        },
      ],
      questions: [
        {
          questionJp: 'わたしはどうして白いスニーカーを選びましたか。',
          questionId: 'Mengapa penulis memilih sepatu kets putih?',
          options: [
            '父が毎朝散歩をするからです。',
            '父が白い服ばかり着るからです。',
            '二十六センチが一番安かったからです。',
            '店員さんがすすめたからです。',
          ],
          optionsId: [
            'Karena ayah berjalan-jalan setiap pagi.',
            'Karena ayah hanya memakai baju putih.',
            'Karena ukuran 26 cm paling murah.',
            'Karena pelayan toko menyarankannya.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 1 disebutkan 「父は毎朝散歩をするので、歩きやすい白いスニーカーを選んだのです」.',
        },
        {
          questionJp: 'どうして店へ行ってサイズをかえてもらいましたか。',
          questionId: 'Mengapa penulis pergi ke toko untuk menukar ukuran?',
          options: [
            'くつの色が父の好きな色ではなかったからです。',
            '二十六センチのくつが少しせまかったからです。',
            'くつがよごれていたからです。',
            '二十七センチのくつが大きすぎたからです。',
          ],
          optionsId: [
            'Karena warna sepatunya bukan warna kesukaan ayah.',
            'Karena sepatu ukuran 26 cm agak sempit.',
            'Karena sepatunya kotor.',
            'Karena sepatu ukuran 27 cm terlalu besar.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 2 ayah berkata 「つま先が少しせまいね」 (bagian ujung jarinya agak sempit), karena ukuran sebenarnya adalah 26,5 cm.',
        },
        {
          questionJp: 'お店でサイズをかえるとき、わたしは何を見せましたか。',
          questionId: 'Saat menukar ukuran di toko, apa yang ditunjukkan penulis?',
          options: [
            'クレジットカードと名前です。',
            '父の古いスニーカーです。',
            'レシートとくつです。',
            '箱のつつみ紙だけです。',
          ],
          optionsId: [
            'Kartu kredit dan nama.',
            'Sepatu kets lama milik ayah.',
            'Struk belanja dan sepatunya.',
            'Kertas bungkus kotaknya saja.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 3 tertulis 「店員さんにレシートとくつを見せながら事情を話しました」.',
        },
      ],
      level: 'medium',
    },

    // 5. hard
    {
      title: 'Memilih Apartemen Baru Dekat Kampus',
      titleJp: '大学の近くの新しいアパート選び',
      paragraphs: [
        {
          jp: '来月から大学で一人ぐらしを始めるので、先週、不動産屋の人といっしょに三つのアパートを見に行きました。はじめての一人ぐらしなので、部屋選びはとても大切です。わたしの条件は、家賃が六万円以下であることと、駅から歩いて十分以内であることです。それに、部屋の日当たりがいいことも大事だと思いました。',
          id: 'Karena mulai bulan depan saya akan mulai tinggal sendiri untuk kuliah, minggu lalu saya pergi melihat tiga apartemen bersama agen properti. Karena ini pertama kalinya tinggal sendiri, memilih kamar sangatlah penting. Syarat saya adalah uang sewa maksimal enam puluh ribu yen dan jaraknya dalam sepuluh menit jalan kaki dari stasiun. Selain itu, menurut saya pencahayaan matahari di kamar yang bagus juga penting.',
        },
        {
          jp: '一つ目の「ひまわり荘」は、家賃が五万円でとても安かったですが、駅から歩いて十八分もかかりました。二つ目の「さくらハイツ」は、駅から五分で、部屋も広くてきれいでした。でも、家賃が六万八千円だったので、わたしの予算より高すぎました。三つ目の「グリーンマンション」は、駅から八分で、家賃は五万八千円でした。',
          id: 'Apartemen pertama, "Himawari-so", uang sewanya lima puluh ribu yen dan sangat murah, tetapi butuh delapan belas menit jalan kaki dari stasiun. Apartemen kedua, "Sakura Heights", berjarak lima menit dari stasiun, dan kamarnya juga luas serta bersih. Namun, karena uang sewanya enam puluh delapan ribu yen, terlalu mahal dari anggaran saya. Apartemen ketiga, "Green Mansion", berjarak delapan menit dari stasiun dan uang sewanya lima puluh delapan ribu yen.',
        },
        {
          jp: '「グリーンマンション」の部屋は三階にあって、南向きの大きい窓から明るい太陽の光が入りました。近くにスーパーとコンビニもあるので、買い物もとても便利です。少し台所がせまいと思いましたが、わたしの三つの条件に全部合っていました。わたしはその日に「グリーンマンション」を借りることに決めました。',
          id: 'Kamar di "Green Mansion" berada di lantai tiga, dan cahaya matahari yang terang masuk melalui jendela besar yang menghadap ke selatan. Karena di dekatnya juga ada supermarket dan minimarket, berbelanja pun sangat praktis. Meskipun saya merasa dapurnya agak sempit, tempat itu memenuhi ketiga syarat saya. Pada hari itu juga saya memutuskan menyewa "Green Mansion".',
        },
      ],
      questions: [
        {
          questionJp: '「ひまわり荘」を選ばなかった理由は何ですか。',
          questionId: 'Apa alasan tidak memilih "Himawari-so"?',
          options: [
            '家賃が六万円より高かったからです。',
            '日当たりが悪かったからです。',
            '台所がせまかったからです。',
            '駅から歩いて十八分もかかったからです。',
          ],
          optionsId: [
            'Karena uang sewanya lebih dari 60.000 yen.',
            'Karena pencahayaan mataharinya buruk.',
            'Karena dapurnya sempit.',
            'Karena butuh 18 menit jalan kaki dari stasiun.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 1 syaratnya maksimal 10 menit jalan kaki dari stasiun, sedangkan di paragraf 2 「ひまわり荘」 memakan waktu 「駅から歩いて十八分」.',
        },
        {
          questionJp: '「さくらハイツ」について、正しいものはどれですか。',
          questionId: 'Manakah yang benar mengenai "Sakura Heights"?',
          options: [
            '駅から五分で部屋も広いが、家賃が高すぎた。',
            '駅から八分で家賃は五万八千円だった。',
            '三階にあって南向きの窓があった。',
            '家賃が五万円で一番安かった。',
          ],
          optionsId: [
            'Lima menit dari stasiun dan kamarnya luas, tetapi sewanya terlalu mahal.',
            'Delapan menit dari stasiun dan sewanya 58.000 yen.',
            'Berada di lantai tiga dan punya jendela menghadap selatan.',
            'Sewanya 50.000 yen dan paling murah.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 2 disebutkan 「さくらハイツ」 berjarak 5 menit dari stasiun, luas dan bersih, tetapi sewanya 68.000 yen sehingga terlalu mahal dari anggaran.',
        },
        {
          questionJp: '「グリーンマンション」の少し残念なところはどこですか。',
          questionId: 'Bagian mana dari "Green Mansion" yang terasa sedikit kurang?',
          options: [
            'スーパーが遠いことです。',
            '少し台所がせまいことです。',
            '窓が小さいことです。',
            '一階にあることです。',
          ],
          optionsId: [
            'Supermarketnya jauh.',
            'Dapurnya agak sempit.',
            'Jendelanya kecil.',
            'Berada di lantai satu.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 3 tertulis 「少し台所がせまいと思いましたが、わたしの三つの条件に全部合っていました」.',
        },
      ],
      level: 'hard',
    },
  ],

  // =========================================================================
  // UNIT 6: Navigasi Kota & Perjalanan
  // =========================================================================
  'n5-unit-6': [
    // 1. easy
    {
      title: 'Pergi ke Museum Seni dengan Bus',
      titleJp: 'バスで美術館へ行く',
      paragraphs: [
        {
          jp: '今日の午後、わたしは市の美術館へ行きました。絵を見るのが好きなので、新しい展覧会を楽しみにしていたのです。美術館は駅から少し遠いので、歩くと三十分ぐらいかかります。だから、駅の南口のバス停からバスに乗ることにしました。',
          id: 'Siang ini, saya pergi ke museum seni kota. Karena saya suka melihat lukisan, saya sudah menantikan pameran baru tersebut. Karena museum seni agak jauh dari stasiun, jika berjalan kaki memakan waktu sekitar tiga puluh menit. Oleh karena itu, saya memutuskan naik bus dari halte di pintu keluar selatan stasiun.',
        },
        {
          jp: '美術館へ行くのは十二番のバスです。わたしはバス停で五分ぐらい待って、十二番のバスに乗りました。バスの中はすいていて、窓のそばの席にすわることができました。料金は二百二十円で、ICカードで払いました。十五分ぐらい走って、「中央公園前」というバス停でおりました。',
          id: 'Bus yang pergi ke museum seni adalah bus nomor dua belas. Saya menunggu sekitar lima menit di halte lalu naik bus nomor dua belas. Di dalam bus lengang sehingga saya bisa duduk di kursi dekat jendela. Tarifnya dua ratus dua puluh yen, dan saya membayarnya dengan kartu IC. Setelah berjalan sekitar lima belas menit, saya turun di halte "Depan Taman Pusat".',
        },
        {
          jp: 'バス停から美術館までは、歩いて二分ぐらいでした。白い大きい建物で、すぐわかりました。美術館の中には、美しい山や海の絵がたくさんかざってありました。二時間ぐらいゆっくり見て回って、おみやげに絵はがきを三枚買いました。帰りも同じ十二番のバスに乗って駅へもどりました。',
          id: 'Dari halte bus ke museum seni sekitar dua menit berjalan kaki. Bangunannya besar dan putih sehingga langsung terlihat jelas. Di dalam museum seni dipajang banyak lukisan gunung dan laut yang indah. Saya berkeliling melihat-lihat santai sekitar dua jam, lalu membeli tiga kartu pos bergambar sebagai oleh-oleh. Saat pulang, saya juga naik bus nomor dua belas yang sama untuk kembali ke stasiun.',
        },
      ],
      questions: [
        {
          questionJp: 'わたしはどうしてバスに乗りましたか。',
          questionId: 'Mengapa penulis naik bus?',
          options: [
            '雨がふっていたからです。',
            '駅から歩くと三十分ぐらいかかるからです。',
            '荷物がおもかったからです。',
            'バスの料金が無料だったからです。',
          ],
          optionsId: [
            'Karena sedang turun hujan.',
            'Karena kalau berjalan kaki dari stasiun memakan waktu sekitar 30 menit.',
            'Karena barang bawaannya berat.',
            'Karena tarif busnya gratis.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 1 disebutkan 「美術館は駅から少し遠いので、歩くと三十分ぐらいかかります。だから、駅の南口のバス停からバスに乗ることにしました」.',
        },
        {
          questionJp: 'わたしはどのバス停でおりましたか。',
          questionId: 'Di halte bus mana penulis turun?',
          options: [
            '駅の南口です。',
            '市役所前です。',
            '中央公園前です。',
            '美術館の後ろです。',
          ],
          optionsId: [
            'Pintu keluar selatan stasiun.',
            'Depan balai kota.',
            'Depan Taman Pusat.',
            'Belakang museum seni.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 2 tertulis 「十五分ぐらい走って、『中央公園前』というバス停でおりました」.',
        },
        {
          questionJp: '美術館でおみやげに何を買いましたか。',
          questionId: 'Apa yang dibeli penulis sebagai oleh-oleh di museum seni?',
          options: [
            '絵はがきを三枚買いました。',
            '小さい絵を一枚買いました。',
            '美術館の本を二冊買いました。',
            'ICカードを買いました。',
          ],
          optionsId: [
            'Membeli tiga kartu pos bergambar.',
            'Membeli satu lukisan kecil.',
            'Membeli dua buku museum seni.',
            'Membeli kartu IC.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 3 disebutkan 「おみやげに絵はがきを三枚買いました」.',
        },
      ],
      level: 'easy',
    },

    // 2. easy
    {
      title: 'Menunjukkan Jalan kepada Wisatawan',
      titleJp: '旅行者に道を教える',
      paragraphs: [
        {
          jp: '昨日の朝、わたしが駅の東口を歩いていたとき、外国人の女の人に声をかけられました。その人は地図を見ながら、「すみません、郵便局はどこですか」と日本語で聞きました。とても上手な日本語でした。わたしは「少しわかりにくいので、説明しますね」と答えました。',
          id: 'Kemarin pagi, ketika saya sedang berjalan di pintu keluar timur stasiun, saya disapa oleh seorang perempuan asing. Sambil melihat peta, orang itu bertanya dalam bahasa Jepang, "Permisi, di mana kantor pos?" Bahasa Jepangnya sangat bagus. Saya menjawab, "Karena agak sulit ditemukan, biar saya jelaskan ya."',
        },
        {
          jp: 'わたしは地図を指さしながら教えました。「まず、この広い道をまっすぐ行ってください。二つ目の信号を右に曲がると、左側に大きい銀行があります。郵便局はその銀行のとなりで、歩いて五分ぐらいですよ」。その人はメモをとりながら、「まっすぐ行って、二つ目の信号を右ですね」と確認しました。',
          id: 'Saya menjelaskan sambil menunjuk peta. "Pertama, silakan jalan lurus di jalan lebar ini. Jika belok kanan di lampu lalu lintas kedua, di sebelah kiri ada bank besar. Kantor pos ada di sebelah bank itu, sekitar lima menit jalan kaki." Sambil mencatat, orang itu memastikan, "Jalan lurus, lalu belok kanan di lampu lalu lintas kedua ya."',
        },
        {
          jp: 'それから、その人は「近くにいい喫茶店はありますか」とも聞きました。わたしは「郵便局の前に、おいしいコーヒーが飲める小さい喫茶店がありますよ」と教えました。その人は「本当にありがとうございます。助かりました」とえがおで言って、歩いて行きました。困っている人の役に立てて、気持ちのいい朝になりました。',
          id: 'Setelah itu, orang tersebut juga bertanya, "Apakah ada kafe yang bagus di dekat sana?" Saya memberi tahu, "Di depan kantor pos ada kafe kecil tempat Anda bisa minum kopi yang enak." Orang itu berkata sambil tersenyum, "Terima kasih banyak. Saya sangat terbantu," lalu berjalan pergi. Bisa membantu orang yang kesulitan membuat pagi itu terasa menyenangkan.',
        },
      ],
      questions: [
        {
          questionJp: '外国人の女の人はどこへ行きたかったですか。',
          questionId: 'Ke mana perempuan asing itu ingin pergi?',
          options: [
            '駅の西口です。',
            '大きい病院です。',
            '郵便局です。',
            '町の図書館です。',
          ],
          optionsId: [
            'Pintu keluar barat stasiun.',
            'Rumah sakit besar.',
            'Kantor pos.',
            'Perpustakaan kota.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 1 disebutkan 「『すみません、郵便局はどこですか』と日本語で聞きました」.',
        },
        {
          questionJp: '郵便局へ行くには、どの信号を右に曲がりますか。',
          questionId: 'Untuk pergi ke kantor pos, harus belok kanan di lampu lalu lintas yang mana?',
          options: [
            '一つ目の信号です。',
            '三つ目の信号です。',
            '四つ目の信号です。',
            '二つ目の信号です。',
          ],
          optionsId: [
            'Lampu lalu lintas pertama.',
            'Lampu lalu lintas ketiga.',
            'Lampu lalu lintas keempat.',
            'Lampu lalu lintas kedua.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 2 dijelaskan 「二つ目の信号を右に曲がると、左側に大きい銀行があります。郵便局はその銀行のとなりですよ」.',
        },
        {
          questionJp: 'おいしいコーヒーが飲める喫茶店はどこにありますか。',
          questionId: 'Di mana letak kafe yang menjual kopi enak?',
          options: [
            '郵便局の前です。',
            '駅の東口のすぐ前です。',
            '銀行の後ろです。',
            '一つ目の信号のかどです。',
          ],
          optionsId: [
            'Di depan kantor pos.',
            'Tepat di depan pintu keluar timur stasiun.',
            'Di belakang bank.',
            'Di sudut lampu lalu lintas pertama.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 3 disebutkan 「郵便局の前に、おいしいコーヒーが飲める小さい喫茶店がありますよ」.',
        },
      ],
      level: 'easy',
    },

    // 3. medium
    {
      title: 'Perjalanan Kereta Shinkansen Pertama',
      titleJp: 'はじめての新幹線の旅',
      paragraphs: [
        {
          jp: '先週の土曜日、わたしははじめて新幹線に乗って、東京から京都へ旅行に行きました。朝八時に東京駅へ着くと、ホームには白くて長い新幹線が止まっていました。新幹線はとてもきれいなので、乗る前にスマートフォンで写真を二枚とりました。座席は窓側を予約しておきました。',
          id: 'Sabtu minggu lalu, saya untuk pertama kalinya naik Shinkansen pergi berwisata dari Tokyo ke Kyoto. Ketika tiba di Stasiun Tokyo pukul delapan pagi, Shinkansen yang putih dan panjang sudah berhenti di peron. Karena Shinkansen sangat bagus, sebelum naik saya mengambil dua foto dengan ponsel pintar. Saya sudah memesan kursi di sisi jendela.',
        },
        {
          jp: '八時三十分に新幹線が出発しました。とても速いですが、ほとんどゆれないのでおどろきました。乗る前に駅で買ったおべんとうとお茶を、座席のテーブルに出して食べました。一時間ぐらい走ったころ、右側の窓から大きい富士山が見えました。山の上が雪で白くなっていて、本当に美しかったです。',
          id: 'Pada pukul delapan tiga puluh Shinkansen berangkat. Meskipun sangat cepat, saya terkejut karena hampir tidak berguncang. Saya mengeluarkan bekal dan teh yang dibeli di stasiun sebelum naik ke meja kursi lalu memakannya. Setelah melaju sekitar satu jam, dari jendela sebelah kanan terlihat Gunung Fuji yang besar. Puncak gunungnya putih tertutup salju dan sungguh indah.',
        },
        {
          jp: '東京から京都までは、二時間十五分ぐらいで着きました。飛行機より手続きがかんたんで、町の中からすぐ乗れるのが便利だと思いました。京都駅を出てすぐ、古いお寺を見に行きました。またお金をためて、次は新幹線で広島へ行ってみたいです。',
          id: 'Dari Tokyo ke Kyoto tiba dalam waktu sekitar dua jam lima belas menit. Saya merasa prosedurnya lebih mudah daripada pesawat dan sangat praktis karena bisa langsung naik dari tengah kota. Begitu keluar dari Stasiun Kyoto, saya langsung pergi melihat kuil tua. Saya ingin menabung lagi dan lain kali mencoba pergi ke Hiroshima naik Shinkansen.',
        },
      ],
      questions: [
        {
          questionJp: '新幹線に乗る前、わたしは何をしましたか。',
          questionId: 'Sebelum naik Shinkansen, apa yang dilakukan penulis?',
          options: [
            '駅でおべんとうを買い、新幹線の写真をとりました。',
            '駅の喫茶店で朝ごはんを食べました。',
            '窓口で窓側の座席を予約しました。',
            '京都のお寺をインターネットで調べました。',
          ],
          optionsId: [
            'Membeli bekal di stasiun dan memotret Shinkansen.',
            'Makan sarapan di kafe stasiun.',
            'Memesan kursi sisi jendela di loket.',
            'Mencari informasi kuil Kyoto di internet.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 1 tertulis 「乗る前にスマートフォンで写真を二枚とりました」 dan di paragraf 2 「乗る前に駅で買ったおべんとうとお茶」.',
        },
        {
          questionJp: '富士山はいつ、どちらの窓から見えましたか。',
          questionId: 'Kapan dan dari jendela sebelah mana Gunung Fuji terlihat?',
          options: [
            '出発してすぐ、左側の窓から見えました。',
            '一時間ぐらい走ったころ、右側の窓から見えました。',
            '京都に着く前、左側の窓から見えました。',
            '二時間走ったころ、右側の窓から見えました。',
          ],
          optionsId: [
            'Segera setelah berangkat, dari jendela sebelah kiri.',
            'Setelah melaju sekitar satu jam, dari jendela sebelah kanan.',
            'Sebelum tiba di Kyoto, dari jendela sebelah kiri.',
            'Setelah melaju dua jam, dari jendela sebelah kanan.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 2 disebutkan 「一時間ぐらい走ったころ、右側の窓から大きい富士山が見えました」.',
        },
        {
          questionJp: 'わたしは次に新幹線でどこへ行ってみたいですか。',
          questionId: 'Lain kali ke mana penulis ingin pergi naik Shinkansen?',
          options: [
            '大阪です。',
            '静岡です。',
            '北海道です。',
            '広島です。',
          ],
          optionsId: [
            'Osaka.',
            'Shizuoka.',
            'Hokkaido.',
            'Hiroshima.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 3 tertulis 「次は新幹線で広島へ行ってみたいです」.',
        },
      ],
      level: 'medium',
    },

    // 4. medium
    {
      title: 'Salah Naik Kereta Ekspres',
      titleJp: '急行電車をまちがえた日',
      paragraphs: [
        {
          jp: '昨日の朝、わたしはいつもより少しねぼうしてしまいました。急いで家を出て、駅まで走りました。ちょうどホームに電車が止まっていたので、行き先をよく見ないで乗ってしまいました。電車に乗れたので、そのときは「よかった、間に合う」と安心したのです。',
          id: 'Kemarin pagi, saya bangun agak kesiangan dari biasanya. Saya bergegas keluar rumah dan berlari ke stasiun. Kebetulan ada kereta yang berhenti di peron, sehingga saya langsung naik tanpa melihat tujuannya dengan teliti. Karena berhasil naik kereta, saat itu saya lega berpikir "Syukurlah, keburu."',
        },
        {
          jp: 'でも、十分ぐらい乗っていたら、いつも止まるはずの会社の最寄り駅を電車が通り過ぎてしまいました。わたしはびっくりして、ドアの上の案内を見ました。わたしが乗ったのは、ふつうの電車ではなく、急行電車だったのです。急行電車は小さい駅には止まらないので、次の大きい駅まで行かなければなりませんでした。',
          id: 'Namun, setelah naik sekitar sepuluh menit, kereta malah melewati stasiun terdekat kantor tempat biasanya berhenti. Saya terkejut dan melihat papan informasi di atas pintu. Ternyata yang saya naiki bukan kereta biasa, melainkan kereta ekspres. Karena kereta ekspres tidak berhenti di stasiun kecil, saya harus pergi sampai stasiun besar berikutnya.',
        },
        {
          jp: '次の大きい駅でおりて、すぐ反対方向のふつうの電車に乗りかえました。会社の上司に「電車をまちがえて、十分おくれます」とメッセージを送りました。けっきょく、会社に着いたのは九時十分でした。急いでいるときほど、電車の種類をしっかり確認しなければならないと学びました。',
          id: 'Saya turun di stasiun besar berikutnya dan segera pindah ke kereta biasa arah sebaliknya. Saya mengirim pesan kepada atasan di kantor, "Saya salah naik kereta, terlambat sepuluh menit." Akhirnya, saya tiba di kantor pukul sembilan sepuluh. Saya belajar bahwa justru saat terburu-buru, kita harus memeriksa jenis kereta dengan cermat.',
        },
      ],
      questions: [
        {
          questionJp: 'わたしはどうして電車をまちがえましたか。',
          questionId: 'Mengapa penulis salah naik kereta?',
          options: [
            'ホームの案内がこわれていたからです。',
            '急いでいて、よく見ないで乗ってしまったからです。',
            '駅の名前を忘れてしまったからです。',
            '友だちと話しながら乗ったからです。',
          ],
          optionsId: [
            'Karena papan informasi peron rusak.',
            'Karena terburu-buru dan naik tanpa melihat dengan teliti.',
            'Karena lupa nama stasiunnya.',
            'Karena naik sambil mengobrol dengan teman.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 1 disebutkan 「ちょうどホームに電車が止まっていたので、行き先をよく見ないで乗ってしまいました」.',
        },
        {
          questionJp: 'わたしが乗ってしまった電車はどれですか。',
          questionId: 'Kereta mana yang terlanjur dinaiki penulis?',
          options: [
            '反対方向の電車です。',
            '新幹線です。',
            '小さい駅に止まらない急行電車です。',
            '会社の前に止まるふつうの電車です。',
          ],
          optionsId: [
            'Kereta arah sebaliknya.',
            'Shinkansen.',
            'Kereta ekspres yang tidak berhenti di stasiun kecil.',
            'Kereta biasa yang berhenti di depan kantor.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 2 tertulis 「わたしが乗ったのは、ふつうの電車ではなく、急行電車だったのです。急行電車は小さい駅には止まらない」.',
        },
        {
          questionJp: 'わたしはけっきょく何時に会社に着きましたか。',
          questionId: 'Akhirnya pukul berapa penulis tiba di kantor?',
          options: [
            '八時五十分です。',
            '九時ちょうどです。',
            '九時三十分です。',
            '九時十分です。',
          ],
          optionsId: [
            'Pukul 8.50.',
            'Tepat pukul 9.',
            'Pukul 9.30.',
            'Pukul 9.10.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 3 disebutkan 「けっきょく、会社に着いたのは九時十分でした」.',
        },
      ],
      level: 'medium',
    },

    // 5. hard
    {
      title: 'Rencana Wisata Sehari di Kamakura',
      titleJp: '鎌倉の日帰り旅行の計画',
      paragraphs: [
        {
          jp: '来週の日曜日、わたしはいとこのマヤさんと鎌倉へ日帰り旅行に行く予定です。鎌倉には古いお寺や大きい大仏、そしてきれいな海があります。二人とも鎌倉へ行くのははじめてなので、とても楽しみにしています。昨日、ガイドブックを見ながら、回る順番と電車の時間を詳しく決めました。',
          id: 'Hari Minggu depan, saya berencana pergi wisata sehari ke Kamakura bersama sepupu saya, Maya. Di Kamakura ada kuil tua, patung Buddha besar, dan laut yang indah. Karena kami berdua baru pertama kali pergi ke Kamakura, kami sangat menantikannya. Kemarin, sambil melihat buku panduan, kami menentukan urutan kunjungan dan jadwal kereta secara rinci.',
        },
        {
          jp: 'まず、朝八時に新宿駅で会って、乗りかえなしの電車で鎌倉駅まで行きます。一時間ぐらいで着くので、午前九時ごろから観光を始められます。午前中は、混む前に大きいお寺と商店街を見て回るつもりです。商店街では、名物のしらす丼をひるごはんに食べる予定です。',
          id: 'Pertama, kami bertemu di Stasiun Shinjuku pukul delapan pagi dan naik kereta tanpa transit menuju Stasiun Kamakura. Karena tiba dalam waktu sekitar satu jam, kami bisa mulai berwisata sejak sekitar pukul sembilan pagi. Pada pagi hari, sebelum ramai, kami berencana melihat kuil besar dan jalan perbelanjaan. Di jalan perbelanjaan, kami berencana makan shirasudon yang terkenal untuk makan siang.',
        },
        {
          jp: '午後は、鎌倉駅から小さい電車に乗って大仏を見に行きます。大仏の見学は午後五時までなので、遅くとも三時には着きたいです。そのあと、時間が残っていたら、海辺を少し散歩してから東京へ帰ります。もし雨がふったら、海へは行かないで、駅の近くのカフェでゆっくり休むことにしました。',
          id: 'Pada siang hari, dari Stasiun Kamakura kami naik kereta kecil untuk melihat patung Buddha besar. Karena kunjungan patung Buddha besar buka sampai pukul lima sore, paling lambat pukul tiga kami ingin sudah tiba. Setelah itu, jika masih ada waktu, kami akan berjalan-jalan sebentar di tepi pantai lalu pulang ke Tokyo. Jika turun hujan, kami memutuskan tidak pergi ke pantai dan bersantai di kafe dekat stasiun.',
        },
      ],
      questions: [
        {
          questionJp: '新宿駅から鎌倉駅まで、どうやって行きますか。',
          questionId: 'Bagaimana cara mereka pergi dari Stasiun Shinjuku ke Stasiun Kamakura?',
          options: [
            '乗りかえなしの電車で行きます。',
            'バスに一回乗りかえて行きます。',
            '新幹線で行きます。',
            '小さい電車に二回乗って行きます。',
          ],
          optionsId: [
            'Pergi dengan kereta tanpa transit.',
            'Pergi dengan transit bus satu kali.',
            'Pergi dengan Shinkansen.',
            'Pergi dengan naik kereta kecil dua kali.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 2 disebutkan 「朝八時に新宿駅で会って、乗りかえなしの電車で鎌倉駅まで行きます」.',
        },
        {
          questionJp: '午前中に大きいお寺を見るのはどうしてですか。',
          questionId: 'Mengapa mereka melihat kuil besar pada pagi hari?',
          options: [
            'お寺が昼に閉まるからです。',
            '混む前に見て回りたいからです。',
            '午後から雨がふる予報だからです。',
            '大仏が午前中は休みだからです。',
          ],
          optionsId: [
            'Karena kuilnya tutup pada siang hari.',
            'Karena ingin berkeliling sebelum ramai.',
            'Karena prakiraan cuaca hujan mulai siang.',
            'Karena patung Buddha besar libur di pagi hari.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 2 tertulis 「午前中は、混む前に大きいお寺と商店街を見て回るつもりです」.',
        },
        {
          questionJp: 'もし雨がふったら、二人はどうしますか。',
          questionId: 'Jika turun hujan, apa yang akan mereka berdua lakukan?',
          options: [
            '旅行をやめて家へ帰ります。',
            '大仏を見ないで東京へもどります。',
            '海へは行かないで、駅の近くのカフェで休みます。',
            'バスに乗って別の町へ行きます。',
          ],
          optionsId: [
            'Membatalkan wisata dan pulang ke rumah.',
            'Kembali ke Tokyo tanpa melihat patung Buddha besar.',
            'Tidak pergi ke pantai, melainkan beristirahat di kafe dekat stasiun.',
            'Naik bus pergi ke kota lain.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 3 dijelaskan 「もし雨がふったら、海へは行かないで、駅の近くのカフェでゆっくり休むことにしました」.',
        },
      ],
      level: 'hard',
    },
  ],

  // =========================================================================
  // UNIT 7: Fisik, Kesehatan & Perawatan
  // =========================================================================
  'n5-unit-7': [
    // 1. easy
    {
      title: 'Pergi ke Klinik Gigi',
      titleJp: '歯医者へ行く',
      paragraphs: [
        {
          jp: '今週の月曜日の朝、冷たい水を飲んだとき、右の奥歯が少し痛くなりました。わたしは甘いお菓子が好きで、毎日よく食べます。でも、夜ねむいときに歯をみがかないでねてしまった日が何回かありました。だから、家の近くの歯医者へ電話をして、午後の予約をしました。',
          id: 'Pada Senin pagi minggu ini, ketika minum air dingin, gigi geraham kanan saya terasa sedikit sakit. Saya suka camilan manis dan sering memakannya setiap hari. Namun, ada beberapa hari ketika saya tidur tanpa menggosok gigi karena mengantuk di malam hari. Oleh karena itu, saya menelepon klinik gigi dekat rumah dan membuat janji untuk siang hari.',
        },
        {
          jp: '午後三時に歯医者へ行きました。病院の中は白くてきれいで、静かな音楽が流れていました。わたしは歯医者が少しこわかったので、待合室でどきどきしながら待ちました。十五分ぐらいして、名前をよばれて診察室に入りました。先生はやさしい声で「どこが痛いですか」と聞いてくれました。',
          id: 'Pukul tiga siang saya pergi ke klinik gigi. Bagian dalam klinik berwarna putih, bersih, dan mengalun musik yang tenang. Karena saya agak takut ke dokter gigi, saya menunggu dengan berdebar di ruang tunggu. Sekitar lima belas menit kemudian, nama saya dipanggil dan saya masuk ke ruang periksa. Dokter bertanya dengan suara lembut, "Bagian mana yang sakit?"',
        },
        {
          jp: '先生が歯を見て、「小さい虫歯が一つありますが、すぐ治りますよ」と言いました。治療は二十分ぐらいで終わって、あまり痛くありませんでした。最後に、看護師さんが正しい歯のみがき方を教えてくれました。これからは、毎日ごはんを食べたあと、ていねいに歯をみがこうと思います。',
          id: 'Dokter memeriksa gigi saya dan berkata, "Ada satu gigi berlubang kecil, tetapi akan segera sembuh kok." Perawatannya selesai dalam waktu sekitar dua puluh menit dan tidak terlalu sakit. Terakhir, perawat mengajarkan cara menggosok gigi yang benar. Mulai sekarang, setiap hari setelah makan saya akan menggosok gigi dengan teliti.',
        },
      ],
      questions: [
        {
          questionJp: 'わたしの歯はいつ痛くなりましたか。',
          questionId: 'Kapan gigi penulis mulai terasa sakit?',
          options: [
            '月曜日の朝、冷たい水を飲んだときです。',
            '日曜日の夜、お菓子を食べたときです。',
            '月曜日の午後、歯をみがいたときです。',
            '火曜日の朝、起きたときです。',
          ],
          optionsId: [
            'Senin pagi saat minum air dingin.',
            'Minggu malam saat makan camilan.',
            'Senin siang saat menggosok gigi.',
            'Selasa pagi saat bangun tidur.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 1 disebutkan 「今週の月曜日の朝、冷たい水を飲んだとき、右の奥歯が少し痛くなりました」.',
        },
        {
          questionJp: '歯医者の治療はどのくらいかかりましたか。',
          questionId: 'Berapa lama perawatan dokter gigi berlangsung?',
          options: [
            '十分ぐらいです。',
            '十五分ぐらいです。',
            '二十分ぐらいです。',
            '一時間ぐらいです。',
          ],
          optionsId: [
            'Sekitar sepuluh menit.',
            'Sekitar lima belas menit.',
            'Sekitar dua puluh menit.',
            'Sekitar satu jam.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 3 tertulis 「治療は二十分ぐらいで終わって、あまり痛くありませんでした」 (15 menit adalah waktu menunggu di ruang tunggu).',
        },
        {
          questionJp: '最後に、看護師さんは何を教えてくれましたか。',
          questionId: 'Terakhir, apa yang diajarkan oleh perawat?',
          options: [
            'おいしいお菓子の作り方です。',
            '正しい歯のみがき方です。',
            '次の予約のしかたです。',
            '薬の飲み方です。',
          ],
          optionsId: [
            'Cara membuat camilan yang enak.',
            'Cara menggosok gigi yang benar.',
            'Cara membuat janji berikutnya.',
            'Cara minum obat.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 3 disebutkan 「最後に、看護師さんが正しい歯のみがき方を教えてくれました」.',
        },
      ],
      level: 'easy',
    },

    // 2. easy
    {
      title: 'Kebiasaan Lari Pagi demi Kesehatan',
      titleJp: '健康のための朝のジョギング',
      paragraphs: [
        {
          jp: 'わたしは今年四十歳になりました。去年まであまり運動をしていなかったので、少し太ってしまいました。それに、仕事が終わったあと、体がとてもつかれやすかったです。そこで、健康のために、三か月前から毎朝ジョギングを始めることにしました。',
          id: 'Tahun ini saya berusia empat puluh tahun. Karena sampai tahun lalu saya jarang berolahraga, berat badan saya sedikit bertambah. Selain itu, setelah selesai bekerja, tubuh saya sangat mudah lelah. Oleh karena itu, demi kesehatan, sejak tiga bulan lalu saya memutuskan mulai lari pagi setiap hari.',
        },
        {
          jp: '毎朝六時に起きて、運動着に着がえてから、家の近くの公園へ行きます。走る前に、五分ぐらい足と腰のストレッチをします。それから、公園の広い道を二十分ぐらいゆっくり走ります。朝は犬を連れた人や、お年よりもたくさん散歩しています。すれちがうとき、「おはようございます」とあいさつするのが気持ちいいです。',
          id: 'Setiap pagi saya bangun pukul enam, berganti pakaian olahraga, lalu pergi ke taman dekat rumah. Sebelum berlari, saya melakukan peregangan kaki dan pinggang sekitar lima menit. Setelah itu, saya berlari pelan sekitar dua puluh menit di jalan taman yang luas. Di pagi hari, banyak juga orang yang membawa anjing dan lansia yang berjalan-jalan. Saat berpapasan, saling menyapa "Selamat pagi" terasa menyenangkan.',
        },
        {
          jp: '雨の日は外で走れないので、家の中で体操をします。ジョギングを始めてから、体重が三キロ減りました。夜もぐっすりねむれるようになって、朝ごはんがとてもおいしいです。これからも無理をしないで、楽しく運動を続けたいと思います。',
          id: 'Pada hari hujan karena tidak bisa berlari di luar, saya melakukan senam di dalam rumah. Sejak mulai lari pagi, berat badan saya turun tiga kilogram. Malam hari juga menjadi bisa tidur nyenyak, dan sarapan terasa sangat lezat. Mulai sekarang saya ingin terus berolahraga dengan menyenangkan tanpa memaksakan diri.',
        },
      ],
      questions: [
        {
          questionJp: 'わたしはいつからジョギングを始めましたか。',
          questionId: 'Sejak kapan penulis mulai lari pagi?',
          options: [
            '一年前からです。',
            '一か月前からです。',
            '先週からです。',
            '三か月前からです。',
          ],
          optionsId: [
            'Sejak satu tahun lalu.',
            'Sejak satu bulan lalu.',
            'Sejak minggu lalu.',
            'Sejak tiga bulan lalu.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 1 tertulis 「三か月前から毎朝ジョギングを始めることにしました」.',
        },
        {
          questionJp: '走る前に、わたしは何をしますか。',
          questionId: 'Sebelum berlari, apa yang dilakukan penulis?',
          options: [
            '五分ぐらい足と腰のストレッチをします。',
            '朝ごはんを食べます。',
            '犬と散歩をします。',
            '冷たい水をたくさん飲みます。',
          ],
          optionsId: [
            'Melakukan peregangan kaki dan pinggang sekitar lima menit.',
            'Makan sarapan.',
            'Berjalan-jalan dengan anjing.',
            'Minum banyak air dingin.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 2 disebutkan 「走る前に、五分ぐらい足と腰のストレッチをします」.',
        },
        {
          questionJp: '雨の日はどうしますか。',
          questionId: 'Apa yang dilakukan pada hari hujan?',
          options: [
            'かさをさして公園を歩きます。',
            '家の中で体操をします。',
            '運動をしないでずっとねます。',
            'スポーツジムへ行きます。',
          ],
          optionsId: [
            'Berjalan di taman sambil memakai payung.',
            'Melakukan senam di dalam rumah.',
            'Tidur terus tanpa berolahraga.',
            'Pergi ke pusat kebugaran.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 3 dijelaskan 「雨の日は外で走れないので、家の中で体操をします」.',
        },
      ],
      level: 'easy',
    },

    // 3. medium
    {
      title: 'Masuk Angin Setelah Kehujanan',
      titleJp: '雨にぬれてかぜをひいた',
      paragraphs: [
        {
          jp: 'おとといの夕方、学校から帰るとき、急に強い雨がふり始めました。朝はいい天気だったので、わたしはかさを持って行っていませんでした。しかたなく、駅からアパートまで雨の中を走って帰りました。服も髪もびしょぬれになって、体がすっかり冷えてしまいました。',
          id: 'Sore dua hari yang lalu, saat pulang dari sekolah, tiba-tiba hujan deras mulai turun. Karena pagi harinya cuaca cerah, saya tidak membawa payung. Mau tidak mau, saya berlari pulang dari stasiun ke apartemen di tengah hujan. Pakaian dan rambut saya basah kuyup, dan tubuh saya menjadi sangat dingin.',
        },
        {
          jp: '次の日の朝、起きたらのどが痛くて、せきも出ました。体温計で熱をはかったら、三十八度二分もありました。わたしは学校へ電話をして、「かぜをひいたので、今日は休みます」と連絡しました。そのあと、マスクをつけて、近くの小さい病院へ行きました。',
          id: 'Keesokan paginya, ketika bangun tenggorokan saya sakit dan saya juga batuk. Saat mengukur suhu dengan termometer, demamnya mencapai tiga puluh delapan koma dua derajat. Saya menelepon sekolah dan memberi kabar, "Karena saya masuk angin, hari ini saya izin tidak masuk." Setelah itu, saya memakai masker dan pergi ke klinik kecil dekat rumah.',
        },
        {
          jp: 'お医者さんは「かぜですね。薬を飲んで、あたたかいものを食べて、ゆっくり休んでください」と言いました。帰りに薬局で薬をもらって、スーパーでうどんとリンゴを買いました。一日中ベッドで寝ていたので、今朝は熱が下がってだいぶ元気になりました。これからは、天気予報をしっかり見てから出かけたいです。',
          id: 'Dokter berkata, "Ini masuk angin ya. Minumlah obat, makan makanan hangat, dan beristirahatlah dengan tenang." Dalam perjalanan pulang saya mengambil obat di apotek dan membeli udon serta apel di supermarket. Karena tidur di tempat tidur seharian, tadi pagi demam saya sudah turun dan kondisi jauh lebih membaik. Mulai sekarang, saya ingin memeriksa prakiraan cuaca dengan baik sebelum bepergian.',
        },
      ],
      questions: [
        {
          questionJp: 'わたしはどうしてかさを持って行っていませんでしたか。',
          questionId: 'Mengapa penulis tidak membawa payung?',
          options: [
            'かさがこわれていたからです。',
            '朝はいい天気だったからです。',
            '学校にかさを忘れていたからです。',
            'バスで帰るつもりだったからです。',
          ],
          optionsId: [
            'Karena payungnya rusak.',
            'Karena pagi harinya cuaca cerah.',
            'Karena lupa meninggalkan payung di sekolah.',
            'Karena berencana pulang naik bus.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 1 disebutkan 「朝はいい天気だったので、わたしはかさを持って行っていませんでした」.',
        },
        {
          questionJp: '次の日の朝、熱はどのくらいありましたか。',
          questionId: 'Keesokan paginya, berapa suhu demam penulis?',
          options: [
            '三十七度二分です。',
            '三十九度です。',
            '三十八度二分です。',
            '熱はありませんでした。',
          ],
          optionsId: [
            '37,2 derajat.',
            '39 derajat.',
            '38,2 derajat.',
            'Tidak ada demam.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 2 tertulis 「体温計で熱をはかったら、三十八度二分もありました」.',
        },
        {
          questionJp: '病院の帰りに、スーパーで何を買いましたか。',
          questionId: 'Dalam perjalanan pulang dari klinik, apa yang dibeli di supermarket?',
          options: [
            'うどんとリンゴです。',
            'マスクと体温計です。',
            'かぜの薬とお茶です。',
            'おかゆとバナナです。',
          ],
          optionsId: [
            'Udon dan apel.',
            'Masker dan termometer.',
            'Obat masuk angin dan teh.',
            'Bubur dan pisang.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 3 disebutkan 「帰りに薬局で薬をもらって、スーパーでうどんとリンゴを買いました」.',
        },
      ],
      level: 'medium',
    },

    // 4. medium
    {
      title: 'Merawat Mata yang Lelah',
      titleJp: 'つかれた目のケア',
      paragraphs: [
        {
          jp: 'わたしはITの会社で働いているので、毎日八時間ぐらいパソコンの画面を見ています。家へ帰ってからも、スマートフォンでニュースや動画を見ることが多いです。先週ごろから、夕方になると目がとてもつかれるようになりました。ときどき少し頭も痛くなって、仕事に集中しにくかったです。',
          id: 'Karena saya bekerja di perusahaan IT, setiap hari saya melihat layar komputer sekitar delapan jam. Setelah pulang ke rumah pun, saya sering melihat berita dan video di ponsel pintar. Sejak sekitar minggu lalu, ketika sore tiba mata saya menjadi sangat lelah. Kadang-kadang kepala saya juga sedikit sakit sehingga sulit berkonsentrasi pada pekerjaan.',
        },
        {
          jp: 'そこで、土曜日に家の近くのドラッグストアへ行って、店員さんに相談しました。店員さんは、目のつかれによく効く目薬をすすめてくれました。また、「パソコンを使うときは、一時間に一回、五分ぐらい遠くの景色を見ると目が休まりますよ」と教えてくれました。わたしはその目薬と、目をあたためるアイマスクを買いました。',
          id: 'Oleh karena itu, pada hari Sabtu saya pergi ke toko obat dekat rumah dan berkonsultasi dengan staf toko. Staf toko merekomendasikan obat tetes mata yang ampuh untuk mata lelah. Selain itu, dia memberi tahu, "Saat memakai komputer, satu kali setiap jam, melihat pemandangan jauh sekitar lima menit akan membuat mata beristirahat." Saya membeli obat tetes mata itu dan masker mata penghangat.',
        },
        {
          jp: '今週から、会社で一時間ごとに窓の外の遠いビルや木を見るようにしています。そして、夜ねむる前に、あたたかいアイマスクを十分ぐらい目に乗せます。すると、目のまわりの血の流れがよくなって、とても気持ちいいです。寝る前のスマートフォンの時間も減らしたので、最近は目のつかれがずいぶん軽くなりました。',
          id: 'Mulai minggu ini, di kantor saya membiasakan melihat gedung atau pohon yang jauh di luar jendela setiap satu jam. Lalu, sebelum tidur malam, saya meletakkan masker mata hangat di mata selama sekitar sepuluh menit. Hasilnya, aliran darah di sekitar mata menjadi lancar dan terasa sangat nyaman. Karena saya juga mengurangi waktu bermain ponsel sebelum tidur, akhir-akhir ini rasa lelah di mata saya jauh berkurang.',
        },
      ],
      questions: [
        {
          questionJp: 'わたしはどうして目がとてもつかれるようになりましたか。',
          questionId: 'Mengapa mata penulis menjadi sangat lelah?',
          options: [
            '暗い部屋で本ばかり読んでいたからです。',
            'めがねをなくしてしまったからです。',
            '長時間パソコンやスマートフォンを見ていたからです。',
            '外で強い風にあたったからです。',
          ],
          optionsId: [
            'Karena hanya membaca buku di kamar gelap.',
            'Karena kehilangan kacamatanya.',
            'Karena melihat komputer dan ponsel pintar dalam waktu lama.',
            'Karena terkena angin kencang di luar.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 1 disebutkan setiap hari melihat layar komputer 8 jam di kantor, dan di rumah juga sering melihat ponsel pintar.',
        },
        {
          questionJp: 'ドラッグストアの店員さんは、パソコンを使うとき何をすすめてくれましたか。',
          questionId: 'Apa yang disarankan staf toko obat saat menggunakan komputer?',
          options: [
            '一時間に一回、五分ぐらい遠くの景色を見ることです。',
            'パソコンの画面をできるだけ明るくすることです。',
            '三十分ごとに冷たい水で目を洗うことです。',
            '会社でアイマスクをつけて寝ることです。',
          ],
          optionsId: [
            'Melihat pemandangan jauh sekitar 5 menit sekali setiap jam.',
            'Membuat layar komputer seterang mungkin.',
            'Mencuci mata dengan air dingin setiap 30 menit.',
            'Tidur di kantor sambil memakai masker mata.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 2 tertulis 「パソコンを使うときは、一時間に一回、五分ぐらい遠くの景色を見ると目が休まりますよ」.',
        },
        {
          questionJp: 'わたしは夜ねむる前に何をしていますか。',
          questionId: 'Apa yang dilakukan penulis sebelum tidur malam?',
          options: [
            '動画を一時間見ます。',
            '窓の外の遠いビルを見ます。',
            '目薬を三回さします。',
            'あたたかいアイマスクを十分ぐらい目に乗せます。',
          ],
          optionsId: [
            'Menonton video selama satu jam.',
            'Melihat gedung jauh di luar jendela.',
            'Meneteskan obat mata tiga kali.',
            'Meletakkan masker mata hangat di mata sekitar 10 menit.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 3 disebutkan 「夜ねむる前に、あたたかいアイマスクを十分ぐらい目に乗せます」.',
        },
      ],
      level: 'medium',
    },

    // 5. hard
    {
      title: 'Mengubah Pola Tidur dan Makan',
      titleJp: '生活習慣をかえる',
      paragraphs: [
        {
          jp: '二か月前まで、わたしの生活習慣はあまりよくありませんでした。夜おそくまでゲームをしたりSNSを見たりして、いつも午前二時ごろにねていました。だから、朝はぎりぎりまで起きられず、朝ごはんを食べないで大学へ行く日がほとんどでした。午前中の授業はいつもねむくて、先生の話が頭に入りませんでした。',
          id: 'Sampai dua bulan lalu, kebiasaan hidup saya tidak terlalu baik. Saya bermain gim atau melihat media sosial sampai larut malam, dan selalu tidur sekitar pukul dua dini hari. Karena itu, di pagi hari saya tidak bisa bangun sampai mepet waktu, dan hampir setiap hari pergi ke universitas tanpa sarapan. Saat kuliah pagi saya selalu mengantuk dan penjelasan dosen tidak masuk ke kepala.',
        },
        {
          jp: 'このままでは体をこわしてしまうと思い、わたしは生活をかえることにしました。まず、夜の十二時前には必ず電気をけしてベッドに入るルールを作りました。スマートフォンはベッドのそばに置かないで、机の上で充電することにしました。そうすると、つい見てしまうことがなくなりました。',
          id: 'Karena berpikir kalau dibiarkan seperti ini tubuh saya bisa rusak, saya memutuskan mengubah pola hidup. Pertama, saya membuat aturan untuk selalu mematikan lampu dan masuk ke tempat tidur sebelum pukul dua belas malam. Ponsel pintar tidak saya letakkan di dekat tempat tidur, melainkan saya isi dayanya di atas meja. Dengan begitu, saya tidak lagi tergoda untuk melihatnya.',
        },
        {
          jp: '朝は七時に起きられるようになり、ごはんやみそ汁やたまごなどの朝ごはんを毎日食べるようになりました。最初は一週間ぐらいつらかったですが、一か月たったら体がとても軽くなりました。今では、午前中の授業もしっかり集中できます。健康のためには、特別なことよりも毎日の基本が一番大切だとわかりました。',
          id: 'Di pagi hari saya jadi bisa bangun pukul tujuh, dan mulai makan sarapan seperti nasi, sup miso, dan telur setiap hari. Awalnya terasa berat selama sekitar satu minggu, tetapi setelah satu bulan berlalu tubuh saya terasa sangat ringan. Sekarang, saya juga bisa berkonsentrasi penuh pada kuliah pagi. Saya menyadari bahwa demi kesehatan, hal-hal dasar setiap hari jauh lebih penting daripada hal yang istimewa.',
        },
      ],
      questions: [
        {
          questionJp: '二か月前まで、わたしはどうして朝ごはんを食べないで大学へ行っていましたか。',
          questionId: 'Sampai dua bulan lalu, mengapa penulis pergi ke universitas tanpa sarapan?',
          options: [
            '朝ごはんを作るのがきらいだったからです。',
            '夜おそくまで起きていて、朝ぎりぎりまで起きられなかったからです。',
            '大学の食堂で安く食べたかったからです。',
            'ダイエットをしていたからです。',
          ],
          optionsId: [
            'Karena tidak suka membuat sarapan.',
            'Karena begadang sampai larut malam dan baru bangun mepet di pagi hari.',
            'Karena ingin makan murah di kantin universitas.',
            'Karena sedang diet.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 1 disebutkan selalu tidur sekitar pukul 2 dini hari, sehingga 「朝はぎりぎりまで起きられず、朝ごはんを食べないで大学へ行く日がほとんどでした」.',
        },
        {
          questionJp: '夜、スマートフォンをつい見てしまわないように、わたしはどうしましたか。',
          questionId: 'Agar tidak tergoda melihat ponsel di malam hari, apa yang dilakukan penulis?',
          options: [
            '電源を切ってカバンの中に入れました。',
            '友だちにあずけました。',
            'ベッドのそばに置かないで、机の上で充電することにしました。',
            '夜九時から使えないようにしました。',
          ],
          optionsId: [
            'Mematikan daya dan memasukkannya ke dalam tas.',
            'Menitipkannya kepada teman.',
            'Tidak meletakkannya di dekat tempat tidur, melainkan mengisi daya di atas meja.',
            'Mengaturnya agar tidak bisa dipakai sejak pukul 9 malam.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 2 tertulis 「スマートフォンはベッドのそばに置かないで、机の上で充電することにしました」.',
        },
        {
          questionJp: '生活習慣をかえて、どのくらいで体がとても軽くなりましたか。',
          questionId: 'Setelah mengubah kebiasaan hidup, berapa lama hingga tubuh penulis terasa sangat ringan?',
          options: [
            '一か月たってからです。',
            '三日たってからです。',
            '一週間たってからです。',
            '半年たってからです。',
          ],
          optionsId: [
            'Setelah satu bulan berlalu.',
            'Setelah tiga hari berlalu.',
            'Setelah satu minggu berlalu.',
            'Setelah setengah tahun berlalu.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 3 disebutkan 「最初は一週間ぐらいつらかったですが、一か月たったら体がとても軽くなりました」.',
        },
      ],
      level: 'hard',
    },
  ],

  // =========================================================================
  // UNIT 8: Musim, Alam & Akhir Pekan
  // =========================================================================
  'n5-unit-8': [
    // 1. easy
    {
      title: 'Melihat Bunga Sakura di Pinggir Sungai',
      titleJp: '川ぞいの花見',
      paragraphs: [
        {
          jp: '四月の初め、町に春が来ました。家の近くの川ぞいには、桜の木がたくさん並んでいます。今週はちょうど桜が満開になって、川の両側がきれいなピンク色になりました。だから、土曜日の昼、わたしは大学の友だち四人と花見に行きました。',
          id: 'Pada awal bulan April, musim semi datang ke kota. Di sepanjang sungai dekat rumah berjejer banyak pohon sakura. Minggu ini kebetulan bunga sakura sedang mekar penuh, sehingga kedua sisi sungai berubah menjadi warna merah muda yang indah. Oleh karena itu, pada Sabtu siang saya pergi melihat bunga sakura bersama empat teman universitas.',
        },
        {
          jp: 'わたしたちは桜の木の下に大きい青いシートを敷いてすわりました。みんなで持ちよったサンドイッチやおにぎりやからあげを並べて食べました。天気はとてもあたたかくて、やわらかい風がふいていました。ときどき、桜の花びらがひらひらと空から落ちてきて、とてもきれいでした。',
          id: 'Kami menggelar tikar biru besar di bawah pohon sakura lalu duduk. Kami menata dan memakan roti lapis, onigiri, serta ayam goreng karaage yang dibawa masing-masing. Cuacanya sangat hangat dan angin lembut berembus. Kadang-kadang kelopak bunga sakura jatuh melayang dari langit dan terlihat sangat indah.',
        },
        {
          jp: '昼ごはんのあと、みんなでギターをひいたり、日本の歌を歌ったりしました。川の上には白い鳥が飛んでいて、子どもたちも楽しそうに遊んでいました。夕方になって少しすずしくなったので、ゴミを全部きれいにかたづけて帰りました。春の一番いい思い出になりました。',
          id: 'Setelah makan siang, kami bermain gitar dan menyanyikan lagu-lagu Jepang bersama. Di atas sungai ada burung-burung putih terbang, dan anak-anak juga bermain dengan gembira. Ketika sore tiba dan udara mulai agak sejuk, kami membereskan semua sampah sampai bersih lalu pulang. Itu menjadi kenangan musim semi terbaik.',
        },
      ],
      questions: [
        {
          questionJp: '花見には全部で何人で行きましたか。',
          questionId: 'Total berapa orang yang pergi melihat bunga sakura?',
          options: [
            '三人です。',
            '四人です。',
            '五人です。',
            '六人です。',
          ],
          optionsId: [
            'Tiga orang.',
            'Empat orang.',
            'Lima orang.',
            'Enam orang.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 1 tertulis 「わたしは大学の友だち四人と花見に行きました」 (Penulis + 4 teman = 5 orang).',
        },
        {
          questionJp: '昼ごはんのあと、みんなは何をしましたか。',
          questionId: 'Setelah makan siang, apa yang mereka lakukan bersama?',
          options: [
            '川でおよぎました。',
            'ギターをひいたり、歌を歌ったりしました。',
            'ボールで遊びました。',
            '桜の絵をかきました。',
          ],
          optionsId: [
            'Berenang di sungai.',
            'Bermain gitar dan menyanyikan lagu.',
            'Bermain bola.',
            'Menggambar bunga sakura.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 3 disebutkan 「昼ごはんのあと、みんなでギターをひいたり、日本の歌を歌ったりしました」.',
        },
        {
          questionJp: '帰るとき、わたしたちは何をしましたか。',
          questionId: 'Saat pulang, apa yang mereka lakukan?',
          options: [
            'ゴミを全部きれいにかたづけました。',
            '近くの喫茶店へ寄りました。',
            '桜の枝を少し持ち帰りました。',
            'シートを公園に置いて帰りました。',
          ],
          optionsId: [
            'Membereskan semua sampah sampai bersih.',
            'Mampir ke kafe dekat sana.',
            'Membawa pulang sedikit ranting sakura.',
            'Meninggalkan tikar di taman.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 3 tertulis 「ゴミを全部きれいにかたづけて帰りました」.',
        },
      ],
      level: 'easy',
    },

    // 2. easy
    {
      title: 'Hari Salju Pertama di Tahun Ini',
      titleJp: '今年の初雪',
      paragraphs: [
        {
          jp: '今朝、起きてカーテンを開けたら、外の世界がまっ白になっていました。夜のうちに、今年はじめての雪がたくさんふったのです。家の屋根も、庭の木も、道路も全部雪でおおわれていました。とても静かで、きれいな朝の景色でした。',
          id: 'Tadi pagi, ketika bangun dan membuka tirai, dunia di luar sudah menjadi putih bersih. Semalaman, salju pertama tahun ini turun sangat lebat. Atap rumah, pohon di halaman, dan jalanan semuanya tertutup salju. Itu adalah pemandangan pagi yang sangat sunyi dan indah.',
        },
        {
          jp: '今日は日曜日で学校が休みだったので、小学生の弟は大よろこびしました。「お兄ちゃん、雪だるまを作ろうよ！」と言って、すぐにあついコートと手ぶくろをつけました。わたしたちは庭へ出て、冷たい雪を丸めて大きい雪だるまを作りました。目は小さい黒い石、はなはニンジンで作りました。',
          id: 'Karena hari ini hari Minggu dan sekolah libur, adik laki-laki saya yang masih SD sangat bergembira. Sambil berkata, "Kak, ayo kita buat boneka salju!", dia langsung memakai mantel tebal dan sarung tangan. Kami keluar ke halaman, membulatkan salju yang dingin, dan membuat boneka salju yang besar. Matanya dibuat dari batu hitam kecil, dan hidungnya dari wortel.',
        },
        {
          jp: '一時間ぐらい遊んでいたら、手と耳がとても冷たくなりました。家の中へ入ると、母があたたかいココアを作って待っていてくれました。ストーブの前でココアを飲みながら、窓から自分たちの雪だるまを見ました。寒い冬の日でしたが、とても楽しい午前中でした。',
          id: 'Setelah bermain sekitar satu jam, tangan dan telinga kami menjadi sangat dingin. Ketika masuk ke dalam rumah, ibu sudah menunggu sambil membuatkan cokelat panas. Sambil minum cokelat panas di depan penghangat ruangan, kami melihat boneka salju buatan kami dari jendela. Meskipun hari musim dingin yang dingin, itu adalah pagi yang sangat menyenangkan.',
        },
      ],
      questions: [
        {
          questionJp: '雪はいつふりましたか。',
          questionId: 'Kapan salju turun?',
          options: [
            '今日の昼ごろです。',
            '昨日の午後です。',
            '先週の日曜日です。',
            '夜のうちです。',
          ],
          optionsId: [
            'Sekitar siang hari ini.',
            'Kemarin siang.',
            'Minggu lalu.',
            'Semalaman (saat malam hari).',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 1 disebutkan 「夜のうちに、今年はじめての雪がたくさんふったのです」.',
        },
        {
          questionJp: '雪だるまのはなは何で作りましたか。',
          questionId: 'Dari apa hidung boneka salju dibuat?',
          options: [
            '小さい黒い石です。',
            'ニンジンです。',
            '木の枝です。',
            '赤いボタンです。',
          ],
          optionsId: [
            'Batu hitam kecil.',
            'Wortel.',
            'Ranting pohon.',
            'Kancing merah.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 2 tertulis 「目は小さい黒い石、はなはニンジンで作りました」.',
        },
        {
          questionJp: '家の中へ入ったあと、二人は何を飲みましたか。',
          questionId: 'Setelah masuk ke dalam rumah, apa yang mereka berdua minum?',
          options: [
            'あたたかいココアです。',
            'あたたかいお茶です。',
            '冷たい牛乳です。',
            'コーンスープです。',
          ],
          optionsId: [
            'Cokelat panas (kokoa hangat).',
            'Teh hangat.',
            'Susu dingin.',
            'Sup jagung.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 3 disebutkan 「母があたたかいココアを作って待っていてくれました。ストーブの前でココアを飲みながら」.',
        },
      ],
      level: 'easy',
    },

    // 3. medium
    {
      title: 'Mendaki Gunung Rendah di Akhir Pekan',
      titleJp: '週末のハイキング',
      paragraphs: [
        {
          jp: '先週の土曜日、わたしは大学の友だち三人と高尾山へハイキングに行きました。十一月の半ばだったので、山の木々が赤や黄色に色づいていました。朝九時に駅の前に集まって、歩きやすいスニーカーとリュックサックで出発しました。空は雲が一つもなくて、とてもさわやかな秋晴れでした。',
          id: 'Sabtu minggu lalu, saya pergi mendaki ke Gunung Takao bersama tiga teman universitas. Karena sudah pertengahan November, pepohonan di gunung berubah warna menjadi merah dan kuning. Kami berkumpul di depan stasiun pukul sembilan pagi dan berangkat dengan sepatu kets yang nyaman serta tas ransel. Langit tidak berawan sama sekali, benar-benar hari musim gugur yang cerah dan segar.',
        },
        {
          jp: '山のふもとから頂上まで、ケーブルカーに乗ることもできましたが、わたしたちは歩いて登ることにしました。途中の道は少しきゅうな坂もありましたが、きれいな空気をすいながら歩いたので気持ちよかったです。一時間半ぐらいかかって、ようやく頂上に着きました。頂上にはもうたくさんの家族連れや観光客がいました。',
          id: 'Dari kaki gunung ke puncak sebenarnya bisa naik kereta gantung, tetapi kami memutuskan mendaki dengan berjalan kaki. Di tengah jalan memang ada tanjakan yang agak curam, tetapi karena berjalan sambil menghirup udara bersih rasanya menyegarkan. Setelah memakan waktu sekitar satu setengah jam, akhirnya kami tiba di puncak. Di puncak sudah ada banyak keluarga dan wisatawan.',
        },
        {
          jp: '頂上から遠くの町や山々が見わたせて、とてもすばらしい景色でした。わたしたちはベンチにすわって、持ってきたおにぎりとあたたかいお茶で昼ごはんを食べました。下りは少し足がつかれたので、ケーブルカーに乗ってふもとまでおりました。自然の中で体を動かすと、一週間のつかれがすっかり消えると思いました。',
          id: 'Dari puncak, kota dan pegunungan di kejauhan tampak membentang, pemandangannya sungguh menakjubkan. Kami duduk di bangku dan makan siang dengan onigiri serta teh hangat yang kami bawa. Saat turun karena kaki agak lelah, kami naik kereta gantung hingga ke kaki gunung. Saya merasa menggerakkan tubuh di tengah alam membuat rasa lelah selama seminggu lenyap sepenuhnya.',
        },
      ],
      questions: [
        {
          questionJp: 'わたしたちはどうやって山の頂上まで登りましたか。',
          questionId: 'Bagaimana cara mereka naik sampai ke puncak gunung?',
          options: [
            'ケーブルカーに乗って登りました。',
            'バスに乗って登りました。',
            '歩いて登りました。',
            '自転車で登りました。',
          ],
          optionsId: [
            'Naik kereta gantung.',
            'Naik bus.',
            'Mendaki dengan berjalan kaki.',
            'Naik sepeda.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 2 disebutkan 「ケーブルカーに乗ることもできましたが、わたしたちは歩いて登ることにしました」 (Kereta gantung baru dipakai saat turun di paragraf 3).',
        },
        {
          questionJp: '頂上に着くまでどのくらいかかりましたか。',
          questionId: 'Berapa lama waktu yang dibutuhkan untuk sampai ke puncak?',
          options: [
            '三十分ぐらいです。',
            '一時間ぐらいです。',
            '二時間半ぐらいです。',
            '一時間半ぐらいです。',
          ],
          optionsId: [
            'Sekitar 30 menit.',
            'Sekitar 1 jam.',
            'Sekitar 2,5 jam.',
            'Sekitar 1,5 jam.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 2 tertulis 「一時間半ぐらいかかって、ようやく頂上に着きました」.',
        },
        {
          questionJp: '下りにケーブルカーに乗ったのはどうしてですか。',
          questionId: 'Mengapa saat turun mereka naik kereta gantung?',
          options: [
            '少し足がつかれたからです。',
            '雨がふり始めたからです。',
            '帰りの電車の時間がせまっていたからです。',
            '友だちがけがをしたからです。',
          ],
          optionsId: [
            'Karena kaki sedikit lelah.',
            'Karena hujan mulai turun.',
            'Karena waktu kereta pulang sudah mepet.',
            'Karena ada teman yang terluka.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 3 dijelaskan 「下りは少し足がつかれたので、ケーブルカーに乗ってふもとまでおりました」.',
        },
      ],
      level: 'medium',
    },

    // 4. medium
    {
      title: 'Pergi ke Pantai Saat Libur Musim Panas',
      titleJp: '夏休みの海',
      paragraphs: [
        {
          jp: '八月の夏休みに、わたしは家族といっしょに千葉の海へ一泊旅行に行きました。朝早く父の車で家を出ましたが、夏休みなので高速道路が少しこんでいました。それでも、午前十時半ごろには青い海が見える砂浜に着きました。太陽がまぶしくて、海の波の音がとても心地よかったです。',
          id: 'Pada libur musim panas bulan Agustus, saya pergi wisata menginap satu malam ke pantai di Chiba bersama keluarga. Kami berangkat pagi-pagi dari rumah naik mobil ayah, tetapi karena libur musim panas jalan tol agak macet. Meskipun begitu, sekitar pukul sepuluh tiga puluh pagi kami sudah tiba di pantai berpasir yang memperlihatkan laut biru. Matahari bersinar terik dan suara ombak laut terasa sangat menenangkan.',
        },
        {
          jp: '午前中は、わたしと弟は水着に着がえて海でおよぎました。水が冷たくてとても気持ちよかったです。昼ごはんは海の家で焼きそばと冷たいジュースを食べました。午後になって日差しが強くなったので、大きいパラソルの下でよく冷えたスイカを食べながら休みました。海で食べるスイカは、家で食べるよりずっと甘く感じました。',
          id: 'Pada pagi hari, saya dan adik laki-laki berganti baju renang dan berenang di laut. Airnya dingin dan sangat menyegarkan. Untuk makan siang kami makan yakisoba dan minum jus dingin di kedai pantai. Ketika siang hari sinar matahari semakin terik, kami beristirahat di bawah payung pantai besar sambil makan semangka yang dingin. Semangka yang dimakan di pantai terasa jauh lebih manis daripada dimakan di rumah.',
        },
        {
          jp: '夕方、海の近くの旅館に泊まって、新鮮な魚の料理を食べました。夜八時からは、砂浜で小さい花火大会がありました。暗い夜空に赤や青の大きい花火が上がったとき、家族みんなで「わあ、きれい！」と声を出しました。少し日焼けしてしまいましたが、忘れられない夏休みになりました。',
          id: 'Sore harinya, kami menginap di penginapan tradisional dekat pantai dan menyantap hidangan ikan segar. Mulai pukul delapan malam, ada pertunjukan kembang api kecil di pantai. Ketika kembang api besar berwarna merah dan biru melesat ke langit malam yang gelap, kami sekeluarga serempak berseru, "Wah, indahnya!" Meskipun kulit saya sedikit terbakar matahari, itu menjadi libur musim panas yang tak terlupakan.',
        },
      ],
      questions: [
        {
          questionJp: '家族はどうやって千葉の海へ行きましたか。',
          questionId: 'Bagaimana cara keluarga pergi ke pantai di Chiba?',
          options: [
            '電車で行きました。',
            '父の車で行きました。',
            'バスで行きました。',
            '船で行きました。',
          ],
          optionsId: [
            'Pergi dengan kereta.',
            'Pergi dengan mobil ayah.',
            'Pergi dengan bus.',
            'Pergi dengan kapal.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 1 disebutkan 「朝早く父の車で家を出ましたが、夏休みなので高速道路が少しこんでいました」.',
        },
        {
          questionJp: '午後、日差しが強くなったとき、わたしたちは何をしましたか。',
          questionId: 'Pada siang hari ketika sinar matahari menjadi terik, apa yang mereka lakukan?',
          options: [
            '海でずっとおよぎ続けました。',
            'すぐ旅館へ帰って寝ました。',
            'パラソルの下でスイカを食べながら休みました。',
            '海の家で焼きそばを食べました。',
          ],
          optionsId: [
            'Terus berenang di laut.',
            'Langsung pulang ke penginapan dan tidur.',
            'Beristirahat di bawah payung pantai sambil makan semangka.',
            'Makan yakisoba di kedai pantai.',
          ],
          answerIdx: 2,
          exp: 'Di paragraf 2 tertulis 「午後になって日差しが強くなったので、大きいパラソルの下でよく冷えたスイカを食べながら休みました」.',
        },
        {
          questionJp: '夜八時から何がありましたか。',
          questionId: 'Ada acara apa mulai pukul delapan malam?',
          options: [
            '旅館で魚の料理を食べる会です。',
            '砂浜のそうじです。',
            '歌のコンサートです。',
            '砂浜で小さい花火大会です。',
          ],
          optionsId: [
            'Acara makan hidangan ikan di penginapan.',
            'Pembersihan pantai.',
            'Konser musik.',
            'Pertunjukan kembang api kecil di pantai.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 3 disebutkan 「夜八時からは、砂浜で小さい花火大会がありました」.',
        },
      ],
      level: 'medium',
    },

    // 5. hard
    {
      title: 'Berkemah di Tepi Danau',
      titleJp: '湖のそばのキャンプ',
      paragraphs: [
        {
          jp: '先月の週末、わたしは会社の同僚三人と山の湖のそばへキャンプに行きました。土曜日の午前中にキャンプ場に着いたときは、空が青くてとてもいい天気でした。わたしたちはまず、みんなで力を合わせて大きいテントを二つ張りました。それから、湖でボートに乗る予定だったのです。',
          id: 'Pada akhir pekan bulan lalu, saya pergi berkemah ke tepi danau gunung bersama tiga rekan kerja kantor. Ketika tiba di bumi perkemahan pada Sabtu pagi, langit biru dan cuacanya sangat bagus. Pertama-tama kami bekerja sama mendirikan dua tenda besar. Setelah itu, rencananya kami akan naik perahu di danau.',
        },
        {
          jp: 'ところが、午後二時ごろに急に黒い雲が出てきて、強い雨がふり始めました。山の天気は変わりやすいと聞いていましたが、本当にあっという間でした。ボートには乗れなくなったので、わたしたちは屋根のある炊事場へ移動しました。そこで、早めに夕食のカレーライスを作りながら、トランプをして雨がやむのを待ちました。',
          id: 'Akan tetapi, sekitar pukul dua siang tiba-tiba awan hitam muncul dan hujan deras mulai turun. Saya pernah mendengar bahwa cuaca gunung mudah berubah, dan ternyata benar-benar terjadi dalam sekejap. Karena tidak jadi bisa naik perahu, kami pindah ke area dapur umum yang beratap. Di sana, sambil membuat nasi kari untuk makan malam lebih awal, kami bermain kartu remi menunggu hujan reda.',
        },
        {
          jp: 'うれしいことに、夜七時ごろには雨がすっかりやんで、雲もなくなりました。外へ出て空を見上げたら、都会では見られないほどたくさんの星が光っていました。湖の水面にも星がうつって、まるで絵のようでした。予定どおりにはいきませんでしたが、かえって心に残るすてきな週末になりました。',
          id: 'Untungnya, sekitar pukul tujuh malam hujan sudah benar-benar reda dan awannya pun menghilang. Ketika keluar dan menengadah ke langit, begitu banyak bintang bersinar yang tidak bisa dilihat di kota besar. Di permukaan air danau pun bintang-bintang terpantul, persis seperti lukisan. Meskipun tidak berjalan sesuai rencana, justru menjadi akhir pekan indah yang sangat berkesan di hati.',
        },
      ],
      questions: [
        {
          questionJp: '土曜日の午後、どうしてボートに乗れなくなりましたか。',
          questionId: 'Pada Sabtu siang, mengapa mereka tidak jadi bisa naik perahu?',
          options: [
            '急に黒い雲が出て、強い雨がふり始めたからです。',
            'ボートの料金が高すぎたからです。',
            'テントを張るのに時間がかかりすぎたからです。',
            '湖の水が冷たすぎたからです。',
          ],
          optionsId: [
            'Karena tiba-tiba awan hitam muncul dan hujan deras mulai turun.',
            'Karena tarif perahunya terlalu mahal.',
            'Karena mendirikan tenda memakan waktu terlalu lama.',
            'Karena air danaunya terlalu dingin.',
          ],
          answerIdx: 0,
          exp: 'Di paragraf 2 dijelaskan 「午後二時ごろに急に黒い雲が出てきて、強い雨がふり始めました。…ボートには乗れなくなった」.',
        },
        {
          questionJp: '雨がふっているあいだ、わたしたちはどこで何をしましたか。',
          questionId: 'Selama hujan turun, di mana dan apa yang mereka lakukan?',
          options: [
            'テントの中でずっと寝ていました。',
            '屋根のある炊事場でカレーライスを作ったり、トランプをしたりしました。',
            '車の中で音楽を聞いていました。',
            '近くの店へ夕食を食べに行きました。',
          ],
          optionsId: [
            'Tidur terus di dalam tenda.',
            'Membuat nasi kari dan bermain kartu di area dapur beratap.',
            'Mendengarkan musik di dalam mobil.',
            'Pergi makan malam ke restoran terdekat.',
          ],
          answerIdx: 1,
          exp: 'Di paragraf 2 tertulis 「屋根のある炊事場へ移動しました。そこで、早めに夕食のカレーライスを作りながら、トランプをして雨がやむのを待ちました」.',
        },
        {
          questionJp: '夜七時ごろ、雨がやんだあとに見たものは何ですか。',
          questionId: 'Sekitar pukul tujuh malam setelah hujan reda, apa yang mereka lihat?',
          options: [
            '大きい花火です。',
            '山のきれいな朝日です。',
            '湖のそばの動物たちです。',
            '空いっぱいの星と、湖にうつった星です。',
          ],
          optionsId: [
            'Kembang api yang besar.',
            'Matahari terbit yang indah di gunung.',
            'Hewan-hewan di tepi danau.',
            'Banyak bintang di langit dan pantulan bintang di danau.',
          ],
          answerIdx: 3,
          exp: 'Di paragraf 3 disebutkan 「都会では見られないほどたくさんの星が光っていました。湖の水面にも星がうつって、まるで絵のようでした」.',
        },
      ],
      level: 'hard',
    },
  ],
};
