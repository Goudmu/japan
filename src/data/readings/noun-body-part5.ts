import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_BODY_PART5: QuizReadingRaw[] = [
  // =========================================================================
  // CERITA 1: Cedera Pinggang Saat Membantu Pindahan Rumah
  // =========================================================================
  {
    title: 'Cedera Pinggang Saat Membantu Pindahan Rumah',
    titleJp: '引っ越しの手伝いで腰を痛めました',
    paragraphs: [
      {
        jp: '先週の土曜日、わたしは兄の引っ越しを手伝いました。兄のアパートは三階にありますが、エレベーターがないので、階段で荷物を運ばなければなりませんでした。本や食器が入った重い箱をいくつも持ち上げながら、何往復もしました。夕方ごろ、最後に大きな箱を床から持ち上げたとき、急に腰に強い痛みを感じました。そのときは少し休んだら歩けたので、あまり心配しませんでした。',
        id: 'Sabtu minggu lalu, saya membantu pindahan kakak laki-laki saya. Apartemen kakak ada di lantai tiga, tetapi karena tidak ada lift, kami harus membawa barang-barang lewat tangga. Sambil mengangkat beberapa kardus berat berisi buku dan peralatan makan, saya bolak-balik berkali-kali. Sekitar sore hari, ketika terakhir kali mengangkat kardus besar dari lantai, tiba-tiba saya merasakan nyeri kuat di pinggang. Saat itu setelah beristirahat sebentar saya masih bisa berjalan, jadi saya tidak terlalu khawatir.',
      },
      {
        jp: 'ところが、日曜日の朝に起きようとしたら、腰が痛くて体をまっすぐにできませんでした。靴下をはくのも大変だったので、一日中ベッドで横になって過ごしました。月曜日の朝、会社へ行くまえに家の近くの病院へ行きました。お医者さんはわたしの腰と足を調べて、「重いものを無理に持ったので、腰の筋肉を痛めています」と言いました。そして、痛みを和らげるしっぷと飲み薬を出してくれました。',
        id: 'Akan tetapi, ketika hendak bangun pada Minggu pagi, pinggang saya sangat sakit hingga tidak bisa meluruskan tubuh. Memakai kaus kaki pun sangat sulit, sehingga saya menghabiskan sepanjang hari dengan berbaring di tempat tidur. Senin pagi, sebelum pergi ke kantor, saya pergi ke rumah sakit dekat rumah. Dokter memeriksa pinggang dan kaki saya lalu berkata, "Karena mengangkat barang berat dengan memaksa, otot pinggang Anda terluka." Lalu dokter memberi saya koyo pereda nyeri dan obat minum.',
      },
      {
        jp: 'お医者さんは「これから二週間は重い荷物を持ってはいけません」と注意しました。また、シャワーだけですませないで、ぬるいお風呂に入って体を温めたほうがいいと教えてくれました。その日の夜、心配した兄がわたしの家まで来て、体にいいお弁当と果物を買ってきてくれました。お医者さんの言うとおりに休んだり、ゆっくり歩いたりしたら、少しずつ痛みが軽くなってきました。これからは重い箱を持つまえに、ひざをしっかり曲げてから持ち上げようと思います。',
        id: 'Dokter memperingatkan, "Selama dua minggu ke depan, Anda tidak boleh mengangkat barang berat." Dokter juga memberi tahu bahwa sebaiknya tidak hanya mandi pancuran, melainkan berendam di air hangat untuk menghangatkan tubuh. Malam harinya, kakak yang khawatir datang ke rumah saya dan membelikan bekal sehat serta buah-buahan. Setelah saya beristirahat dan berjalan perlahan sesuai nasihat dokter, rasa sakitnya sedikit demi sedikit mulai berkurang. Mulai sekarang, sebelum mengangkat kotak berat, saya pikir saya akan menekuk lutut dengan baik terlebih dahulu.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はどうして腰を痛めましたか。',
        questionId: 'Mengapa "saya" mengalami cedera pinggang?',
        options: [
          '兄のアパートの階段で転んだから',
          'エレベーターの中で重い荷物を落としたから',
          '引っ越しで重い箱を無理に持ち上げたから',
          '日曜日の朝に激しい運動をしたから',
        ],
        optionsId: [
          'Karena terjatuh di tangga apartemen kakak',
          'Karena menjatuhkan barang berat di dalam lift',
          'Karena memaksakan diri mengangkat kotak berat saat pindahan',
          'Karena berolahraga berat pada Minggu pagi',
        ],
        answerIdx: 2,
        exp: 'Di paragraf pertama dan kedua disebutkan bahwa saat membantu pindahan, 「最後に大きな箱を床から持ち上げたとき、急に腰に強い痛みを感じました」 dan dokter menjelaskan 「重いものを無理に持ったので、腰の筋肉を痛めています」.',
      },
      {
        questionJp: 'お医者さんは「わたし」にどんなアドバイスをしましたか。',
        questionId: 'Nasihat apa yang diberikan dokter kepada "saya"?',
        options: [
          '二週間は重い物を持たず、ぬるいお風呂で体を温めること',
          '一週間は会社を休んで、シャワーだけあびること',
          '毎日三十分走って、腰の筋肉を強くすること',
          'しっぷを貼らないで、冷たい水で腰を冷やすこと',
        ],
        optionsId: [
          'Tidak mengangkat barang berat selama dua minggu dan menghangatkan tubuh dengan mandi air hangat',
          'Libur kerja selama satu minggu dan hanya mandi pancuran',
          'Berlari tiga puluh menit setiap hari untuk menguatkan otot pinggang',
          'Tidak menempel koyo dan mendinginkan pinggang dengan air dingin',
        ],
        answerIdx: 0,
        exp: 'Di paragraf ketiga tertulis 「これから二週間は重い荷物を持ってはいけません」 dan 「シャワーだけですませないで、ぬるいお風呂に入って体を温めたほうがいい」.',
      },
      {
        questionJp: 'この話の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi cerita ini?',
        options: [
          '「わたし」は土曜日の夜にすぐ病院へ行った。',
          '兄は月曜日の夜に「わたし」の家へお弁当と果物を持ってきてくれた。',
          '「わたし」は日曜日の朝、問題なく靴下をはくことができた。',
          '兄のアパートにはエレベーターがあったが、壊れていた。',
        ],
        optionsId: [
          '"Saya" langsung pergi ke rumah sakit pada Sabtu malam.',
          'Kakak datang ke rumah "saya" pada Senin malam membawakan bekal dan buah-buahan.',
          '"Saya" bisa memakai kaus kaki tanpa masalah pada Minggu pagi.',
          'Apartemen kakak memiliki lift, tetapi sedang rusak.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua dan ketiga, "saya" pergi ke rumah sakit Senin pagi, lalu 「その日の夜、心配した兄がわたしの家まで来て、体にいいお弁当と果物を買ってきてくれました」 (Malam harinya, kakak datang membawakan bekal dan buah).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // CERITA 2: Mengikuti Lomba Maraton Kota Pertama Kali
  // =========================================================================
  {
    title: 'Mengikuti Lomba Maraton Kota Pertama Kali',
    titleJp: '初めて市のマラソン大会に出ました',
    paragraphs: [
      {
        jp: 'わたしは今まで十キロも続けて走ったことがありませんでした。けれど、今年の春に友だちから「秋にある市のマラソン大会にいっしょに出よう」とさそわれました。体力をつけたいと思っていたので、申し込むことにしました。大会の二か月まえから、週に三回、仕事が終わったあとで川の近くを走る練習を始めました。最初のころは三キロ走っただけで息が苦しくなって、足もすぐ重くなりました。',
        id: 'Sampai sekarang saya belum pernah berlari sejauh sepuluh kilometer tanpa berhenti. Namun, musim semi tahun ini saya diajak teman, "Ayo ikut lomba maraton kota pada musim gugur bersama-sama." Karena memang ingin meningkatkan stamina, saya memutuskan mendaftar. Sejak dua bulan sebelum lomba, tiga kali seminggu sepulang kerja, saya mulai berlatih berlari di dekat sungai. Pada awalnya, baru berlari tiga kilometer saja napas saya sudah terasa sesak dan kaki juga cepat menjadi berat.',
      },
      {
        jp: 'けがをしないように、走るまえには必ず十五分ぐらいかけて、ひざや足首や肩をしっかり伸ばしました。走り終わったあとでも、すぐに座らないで、ゆっくり歩きながら息を整えるようにしました。練習を続けているうちに、だんだん長い距離でも楽に走れるようになりました。休みの日には友だちといっしょに走って、ペースを確かめることもありました。大会の一週間まえには、風邪をひかないように早く寝たり、栄養のある食事を心がけたりしました。',
        id: 'Agar tidak cedera, sebelum berlari saya selalu meluangkan sekitar lima belas menit untuk meregangkan lutut, pergelangan kaki, dan bahu dengan baik. Setelah selesai berlari pun, saya tidak langsung duduk, melainkan berusaha mengatur napas sambil berjalan pelan. Seiring terus berlatih, lambat laun saya menjadi bisa berlari jarak jauh dengan lebih mudah. Pada hari libur, terkadang saya berlari bersama teman untuk memeriksa kecepatan lari. Seminggu sebelum lomba, agar tidak masuk angin, saya berusaha tidur lebih awal dan menjaga pola makan bergizi.',
      },
      {
        jp: '大会当日はいい天気でしたが、少し風が強かったです。七キロをすぎたころ、両足のふくらはぎが痛くなり、額から流れた汗が目に入って大変でした。途中で歩こうかと思いましたが、道ばたで応援してくれる人たちの声を聞いて、もう少し頑張ろうと思いました。五十八分でゴールしたときは、体はくたくたでしたが、心はとてもうれしかったです。家に帰ってから、冷たい水で足を冷やしてゆっくり休んだので、次の日は思ったより体が楽でした。',
        id: 'Pada hari lomba cuacanya cerah, tetapi anginnya agak kencang. Setelah melewati tujuh kilometer, betis kedua kaki saya mulai terasa sakit, dan keringat yang mengalir dari dahi masuk ke mata sehingga cukup menyulitkan. Sempat terpikir untuk berjalan di tengah jalan, tetapi mendengar suara orang-orang yang menyemangati di pinggir jalan, saya berpikir untuk berusaha sedikit lagi. Ketika mencapai garis finis dalam lima puluh delapan menit, tubuh saya sangat lelah, namun hati saya sangat gembira. Setelah pulang ke rumah, saya mendinginkan kaki dengan air dingin dan beristirahat tenang, sehingga keesokan harinya tubuh saya terasa lebih nyaman dari yang saya kira.',
      },
    ],
    questions: [
      {
        questionJp: '「わたし」はけがをしないために、走るまえに何をしましたか。',
        questionId: 'Agar tidak cedera, apa yang dilakukan "saya" sebelum berlari?',
        options: [
          '冷たい水をたくさん飲んだ',
          '十五分ぐらいかけて、ひざや足首や肩を伸ばした',
          '三キロだけゆっくり歩いた',
          '川の近くのベンチで十五分休んだ',
        ],
        optionsId: [
          'Minum banyak air dingin',
          'Meluangkan sekitar 15 menit untuk meregangkan lutut, pergelangan kaki, dan bahu',
          'Berjalan pelan sejauh tiga kilometer saja',
          'Beristirahat 15 menit di bangku dekat sungai',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua tertulis 「けがをしないように、走るまえには必ず十五分ぐらいかけて、ひざや足首や肩をしっかり伸ばしました。」.',
      },
      {
        questionJp: '大会の途中、七キロをすぎたころ「わたし」はどうして諦めないで走れましたか。',
        questionId: 'Di tengah lomba, setelah melewati 7 km, mengapa "saya" bisa terus berlari tanpa menyerah?',
        options: [
          '風が止んで急に涼しくなったから',
          '友だちが水を渡してくれたから',
          '道ばたで応援してくれる人たちの声を聞いたから',
          '五十分以内にゴールしたかったから',
        ],
        optionsId: [
          'Karena angin berhenti dan tiba-tiba menjadi sejuk',
          'Karena teman memberinya air minum',
          'Karena mendengar suara orang-orang yang menyemangati di pinggir jalan',
          'Karena ingin mencapai garis finis dalam waktu kurang dari lima puluh menit',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「道ばたで応援してくれる人たちの声を聞いて、もう少し頑張ろうと思いました。」.',
      },
      {
        questionJp: 'この話の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi cerita ini?',
        options: [
          '「わたし」は以前にも十キロのマラソンに出たことがある。',
          '「わたし」は大会のまえ、毎週三回、朝に練習していた。',
          '「わたし」はゴールしたあと、家で足を冷やして休んだ。',
          '大会の次の日、「わたし」は足が痛くて全く動けなかった。',
        ],
        optionsId: [
          '"Saya" sebelumnya pernah mengikuti maraton sepuluh kilometer.',
          'Sebelum lomba, "saya" berlatih tiga kali seminggu pada pagi hari.',
          'Setelah mencapai finis, "saya" mendinginkan kaki dan beristirahat di rumah.',
          'Keesokan hari setelah lomba, kaki "saya" sangat sakit hingga sama sekali tidak bisa bergerak.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「家に帰ってから、冷たい水で足を冷やしてゆっくり休んだので、次の日は思ったより体が楽でした。」. Opsi lain salah karena belum pernah lari 10 km sebelumnya dan latihan dilakukan sepulang kerja.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // CERITA 3: Alergi Makanan dan Memeriksa Bahan di Supermarket
  // =========================================================================
  {
    title: 'Alergi Makanan dan Memeriksa Bahan di Supermarket',
    titleJp: '食べ物のアレルギーとスーパーでの買い物',
    paragraphs: [
      {
        jp: 'だいきさんはえびとピーナッツのアレルギーがあります。これらを食べると、顔や腕の肌が赤くなってかゆくなったり、のどが変な感じになったりします。小学生のとき、知らずにピーナッツの入ったクッキーを食べてしまい、急に息が苦しくなって病院へ行ったことがあります。お医者さんから「少しだけでも食べてはいけません」と言われて、それからは食べ物にとても気をつけています。だから、だいきさんは自分で料理を作ることが多いです。',
        id: 'Daiki memiliki alergi terhadap udang dan kacang tanah. Jika memakan bahan-bahan ini, kulit wajah dan lengannya menjadi merah dan gatal, atau tenggorokannya terasa aneh. Saat SD, ia pernah tanpa sadar memakan kue kering yang mengandung kacang tanah, lalu tiba-tiba napasnya sesak dan harus pergi ke rumah sakit. Karena dokter berkata, "Sedikit pun tidak boleh dimakan," sejak saat itu ia sangat berhati-hati terhadap makanan. Oleh karena itu, Daiki sering memasak sendiri.',
      },
      {
        jp: 'スーパーで買い物をするまえに、だいきさんはいつも袋の裏に書いてある材料を丁寧に読みます。新しいお菓子やパンを見つけても、えびやピーナッツが入っていないか確認しなければなりません。もし少しでも不安なときは、その商品を買わないことにしています。外で友だちと食事をするときも、注文するまえに店の人に材料を聞くようにしています。最初は少し面倒だと思っていましたが、今は習慣になったので、自分の体を守るために大切だと感じています。',
        id: 'Sebelum membeli barang di supermarket, Daiki selalu membaca dengan teliti daftar bahan yang tertulis di belakang kemasan. Meskipun menemukan camilan atau roti baru, ia harus memastikan tidak ada udang atau kacang tanah di dalamnya. Jika merasa ragu sedikit saja, ia memutuskan tidak membeli produk tersebut. Saat makan di luar bersama teman pun, sebelum memesan ia selalu menanyakan bahannya kepada pegawai restoran. Awalnya ia merasa sedikit repot, tetapi sekarang sudah menjadi kebiasaan sehingga ia merasa hal itu penting untuk melindungi tubuhnya.',
      },
      {
        jp: '先週の日曜日、友だちの美香さんがだいきさんを誕生日パーティーに招待してくれました。だいきさんは「パーティーの料理にピーナッツが入っていたらどうしよう」と少し心配していました。けれど、美香さんはだいきさんのアレルギーを知っていたので、ピーナッツを使わない手作りのケーキを用意してくれました。さらに、サラダにもえびを入れないで、代わりに鶏肉を使ってくれました。だいきさんは「安心して全部食べられて本当にうれしい」と言って、何度も美香さんにお礼を言いました。',
        id: 'Minggu lalu, temannya yang bernama Mika mengundang Daiki ke pesta ulang tahun. Daiki sempat sedikit khawatir, "Bagaimana kalau makanan di pesta mengandung kacang tanah?" Namun, karena Mika mengetahui alergi Daiki, ia menyiapkan kue buatan sendiri tanpa menggunakan kacang tanah. Selain itu, ia juga tidak memasukkan udang ke dalam salad, melainkan menggantinya dengan daging ayam. Daiki berkata, "Saya benar-benar senang bisa makan semuanya dengan tenang," lalu berkali-kali mengucapkan terima kasih kepada Mika.',
      },
    ],
    questions: [
      {
        questionJp: 'だいきさんがえびやピーナッツを食べると、体にどんなことが起きますか。',
        questionId: 'Apa yang terjadi pada tubuh Daiki jika ia memakan udang atau kacang tanah?',
        options: [
          '高い熱が出て頭がとても痛くなる',
          '顔や腕の肌が赤くなってかゆくなったり、のどが変になったりする',
          'お腹が痛くなって、一週間歩けなくなる',
          '目が赤くなって、耳が聞こえにくくなる',
        ],
        optionsId: [
          'Demam tinggi dan sakit kepala parah',
          'Kulit wajah dan lengan menjadi merah dan gatal, atau tenggorokan terasa aneh',
          'Sakit perut dan tidak bisa berjalan selama satu minggu',
          'Mata memerah dan pendengaran berkurang',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「これらを食べると、顔や腕の肌が赤くなってかゆくなったり、のどが変な感じになったりします。」.',
      },
      {
        questionJp: 'だいきさんはスーパーやレストランでいつも何をしますか。',
        questionId: 'Apa yang selalu dilakukan Daiki di supermarket dan restoran?',
        options: [
          'アレルギーの薬を飲んでから食べる',
          '袋の裏の材料を読んだり、注文するまえに店の人に聞いたりする',
          '値段がいちばん高い料理だけを選ぶ',
          '友だちに先に少し食べてもらう',
        ],
        optionsId: [
          'Minum obat alergi sebelum makan',
          'Membaca bahan di belakang kemasan atau bertanya kepada pegawai sebelum memesan',
          'Hanya memilih makanan yang harganya paling mahal',
          'Meminta teman mencicipinya sedikit terlebih dahulu',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua disebutkan 「いつも袋の裏に書いてある材料を丁寧に読みます」 dan 「注文するまえに店の人に材料を聞くようにしています」.',
      },
      {
        questionJp: '誕生日パーティーについて、正しいものはどれですか。',
        questionId: 'Mengenai pesta ulang tahun tersebut, pernyataan manakah yang benar?',
        options: [
          '美香さんはだいきさんのアレルギーを知らなかった。',
          'だいきさんは心配だったので、パーティーで何も食べなかった。',
          '美香さんはピーナッツのないケーキとえびのないサラダを作ってくれた。',
          'だいきさんはパーティーのあとで病院へ行かなければならなかった。',
        ],
        optionsId: [
          'Mika tidak mengetahui alergi Daiki.',
          'Karena khawatir, Daiki tidak makan apa pun di pesta.',
          'Mika membuatkan kue tanpa kacang tanah dan salad tanpa udang.',
          'Setelah pesta, Daiki harus pergi ke rumah sakit.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis bahwa Mika menyiapkan 「ピーナッツを使わない手作りのケーキ」 dan 「サラダにもえびを入れないで、代わりに鶏肉を使ってくれました」.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // CERITA 4: Mengatasi Telinga Sakit Setelah Naik Pesawat
  // =========================================================================
  {
    title: 'Mengatasi Telinga Sakit Setelah Naik Pesawat',
    titleJp: '飛行機に乗ったあとで耳が痛くなりました',
    paragraphs: [
      {
        jp: '冬休みに、はるとさんは家族といっしょに三日間の北海道旅行へ行きました。出発する二日まえから、はるとさんは少し風邪ぎみで、鼻がつまっていました。熱はなかったので、「これくらいなら大丈夫だろう」と思って、そのまま飛行機に乗りました。飛行機が飛んでいる間は元気で、窓から白い雲を見ながらお弁当を食べていました。ところが、飛行機が降り始めると、急に両方の耳がつまったように痛くなりました。',
        id: 'Saat liburan musim dingin, Haruto pergi berwisata selama tiga hari ke Hokkaido bersama keluarganya. Sejak dua hari sebelum berangkat, Haruto agak masuk angin dan hidungnya tersumbat. Karena tidak demam, ia berpikir, "Kalau cuma segini pasti tidak apa-apa," lalu tetap naik pesawat. Selama pesawat terbang ia baik-baik saja dan makan bekal sambil melihat awan putih dari jendela. Akan tetapi, ketika pesawat mulai turun, tiba-tiba kedua telinganya terasa tersumbat dan sakit.',
      },
      {
        jp: 'となりに座っていた母の声も遠くに聞こえて、はるとさんはとてもびっくりしました。それを見た飛行機のスタッフの人が、温かいお茶とあめを持ってきてくれました。「つばをゆっくり飲み込んだり、あめをなめたりすると、少し楽になりますよ」と優しく教えてくれました。はるとさんが言われたとおりにすると、右の耳の痛みは少しずつ軽くなりました。しかし、空港に着いたあとも、左の耳はまだ変な感じが続いていました。',
        id: 'Suara ibu yang duduk di sebelahnya pun terdengar jauh, sehingga Haruto sangat terkejut. Pramugari yang melihat hal itu membawakan teh hangat dan permen. Ia memberi tahu dengan ramah, "Kalau menelan ludah perlahan atau mengisap permen, akan terasa sedikit lebih lega, lho." Ketika Haruto melakukan seperti yang dikatakan, rasa sakit di telinga kanannya berangsur-angsur berkurang. Namun, setelah tiba di bandara pun, telinga kirinya masih terus terasa aneh.',
      },
      {
        jp: 'ホテルで一晩寝ても左の耳がよくならなかったので、次の日の朝、家族とホテルの近くの耳鼻科へ行きました。お医者さんは耳と鼻の中を見て、「鼻がつまったまま飛行機に乗ったので、耳に強い負担がかかりました」と説明しました。そして、鼻の通りをよくする薬を出して、「風邪がひどいときは、無理に飛行機に乗らないほうがいいですよ」と言いました。薬を飲んで半日たつと、左の耳もはっきり聞こえるようになり、残りの旅行を楽しく過ごせました。はるとさんは、次に旅行するまえは鼻やのどの調子をしっかり整えなければいけないと思いました。',
        id: 'Meskipun sudah tidur semalam di hotel, telinga kirinya tidak membaik, sehingga keesokan paginya ia pergi ke klinik THT dekat hotel bersama keluarga. Dokter memeriksa bagian dalam telinga dan hidung lalu menjelaskan, "Karena naik pesawat dalam keadaan hidung tersumbat, telinga mendapat tekanan yang kuat." Lalu dokter memberikan obat untuk melancarkan hidung dan berkata, "Saat flu sedang parah, sebaiknya tidak memaksakan diri naik pesawat." Setengah hari setelah minum obat, telinga kirinya pun kembali mendengar dengan jelas dan ia bisa menikmati sisa perjalanan dengan gembira. Haruto berpikir bahwa sebelum bepergian lain kali, ia harus menjaga kondisi hidung dan tenggorokannya dengan baik.',
      },
    ],
    questions: [
      {
        questionJp: 'はるとさんの耳はどうして痛くなりましたか。',
        questionId: 'Mengapa telinga Haruto menjadi sakit?',
        options: [
          '飛行機の中で大きい音の音楽を聞きすぎたから',
          '鼻がつまったまま飛行機に乗ったから',
          '北海道がとても寒くて耳が冷えたから',
          '飛行機の中で冷たい飲み物を飲みすぎたから',
        ],
        optionsId: [
          'Karena terlalu lama mendengarkan musik keras di pesawat',
          'Karena naik pesawat dalam keadaan hidung tersumbat',
          'Karena Hokkaido sangat dingin sehingga telinganya kedinginan',
          'Karena terlalu banyak minum minuman dingin di pesawat',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga dokter menjelaskan 「鼻がつまったまま飛行機に乗ったので、耳に強い負担がかかりました」 (Karena naik pesawat dengan hidung tersumbat, telinga mendapat tekanan kuat).',
      },
      {
        questionJp: '飛行機の中でスタッフの人ははるとさんに何をしてくれましたか。',
        questionId: 'Apa yang dilakukan staf pesawat untuk Haruto di dalam pesawat?',
        options: [
          '耳の薬と冷たいタオルを持ってきてくれた',
          '温かいお茶とあめを持ってきて、楽になる方法を教えてくれた',
          '前の静かな席に案内してくれた',
          '空港の耳鼻科に電話をかけてくれた',
        ],
        optionsId: [
          'Membawakan obat telinga dan handuk dingin',
          'Membawakan teh hangat dan permen serta memberi tahu cara agar lebih lega',
          'Mengantarkannya ke kursi depan yang tenang',
          'Menelepon klinik THT di bandara',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua tertulis 「飛行機のスタッフの人が、温かいお茶とあめを持ってきてくれました。『つばをゆっくり飲み込んだり、あめをなめたりすると、少し楽になりますよ』と優しく教えてくれました。」.',
      },
      {
        questionJp: 'この話の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi cerita ini?',
        options: [
          'はるとさんは出発するまえから高い熱があった。',
          '空港に着いたときには、両方の耳がもう治っていた。',
          'はるとさんは旅行の二日目の朝に耳鼻科へ行った。',
          '薬を飲んでも左の耳は帰国するまで治らなかった。',
        ],
        optionsId: [
          'Haruto sudah mengalami demam tinggi sebelum berangkat.',
          'Saat tiba di bandara, kedua telinganya sudah sembuh.',
          'Haruto pergi ke klinik THT pada pagi hari kedua perjalanan.',
          'Meskipun sudah minum obat, telinga kirinya tidak sembuh sampai pulang.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「ホテルで一晩寝ても左の耳がよくならなかったので、次の日の朝、家族とホテルの近くの耳鼻科へ行きました。」 (Pagi keesokan harinya setelah menginap semalam = hari kedua perjalanan).',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // CERITA 5: Merawat Luka Bakar Ringan di Jari Saat Memasak
  // =========================================================================
  {
    title: 'Merawat Luka Bakar Ringan di Jari Saat Memasak',
    titleJp: '料理中に指をやけどしました',
    paragraphs: [
      {
        jp: 'きのうの夕方、あおいさんは晩ご飯のためにカレーを作っていました。キッチンで好きな音楽を聞きながら、妹と電話で話していたので、少し注意が足りませんでした。熱い鍋のふたをミトンを使わずに開けたとき、強い湯気が右手にかかってしまいました。あおいさんは「あつっ！」と声を出して、すぐふたを置きました。見ると、右手の親指と人差し指が赤くなって、ひりひり痛んでいました。',
        id: 'Kemarin sore, Aoi sedang membuat kari untuk makan malam. Karena berbicara di telepon dengan adiknya sambil mendengarkan musik kesukaan di dapur, konsentrasinya agak kurang. Saat membuka tutup panci yang panas tanpa menggunakan sarung tangan dapur, uap panas yang kuat mengenai tangan kanannya. Aoi berseru, "Panas!" dan segera meletakkan tutup panci. Saat dilihat, ibu jari dan jari telunjuk tangan kanannya memerah dan terasa perih.',
      },
      {
        jp: 'あおいさんは以前、母から「やけどをしたときは、氷を直接つけないで、水道の冷たい水で十五分ぐらい冷やすといいよ」と聞いたことがありました。それで、すぐ洗面所へ行って、流れる冷たい水に右手の指を当て続けました。最初はとても痛かったですが、十分以上冷やすと、少しずつ痛みが落ち着いてきました。そのあと、きれいなタオルで優しく水気をふいて、右手を動かさないようにして休みました。けれど、夜になってから親指に小さな水ぶくれができたので、少し心配になりました。',
        id: 'Sebelumnya Aoi pernah mendengar dari ibunya, "Kalau terkena luka bakar, jangan menempelkan es langsung, sebaiknya dinginkan dengan air keran dingin selama sekitar lima belas menit." Oleh karena itu, ia segera pergi ke wastafel dan terus menaruh jari tangan kanannya di bawah air dingin yang mengalir. Awalnya sangat sakit, tetapi setelah didinginkan lebih dari sepuluh menit, rasa sakitnya perlahan mulai mereda. Setelah itu, ia menyeka airnya dengan lembut menggunakan handuk bersih dan beristirahat tanpa menggerakkan tangan kanannya. Namun, ketika malam tiba, muncul lepuhan kecil di ibu jarinya sehingga ia menjadi agak khawatir.',
      },
      {
        jp: 'けさ、あおいさんは学校の授業が始まるまえに、近くの皮膚科へ行きました。お医者さんは指を見て、「すぐに水で冷やしたのはとてもよかったですね」とほめてくれました。そして、塗り薬を塗って、きれいなガーゼで指を包んでくれました。お医者さんは「水ぶくれを自分でつぶしてはいけませんよ。お風呂に入るときも、指をぬらさないように気をつけてくださいね」と注意しました。あおいさんは、これからは料理をしながら電話をしないで、必ずミトンを使おうと思いました。',
        id: 'Pagi ini, sebelum pelajaran sekolah dimulai, Aoi pergi ke klinik kulit terdekat. Dokter melihat jarinya dan memuji, "Langsung mendinginkannya dengan air itu sangat bagus, ya." Lalu dokter mengoleskan salep dan membalut jarinya dengan kain kasa yang bersih. Dokter memperingatkan, "Jangan memecahkan lepuhannya sendiri, ya. Saat mandi pun berhati-hatilah agar jarinya tidak basah." Aoi berpikir bahwa mulai sekarang ia tidak akan menelepon sambil memasak dan pasti akan selalu menggunakan sarung tangan dapur.',
      },
    ],
    questions: [
      {
        questionJp: 'あおいさんはどうして指をやけどしましたか。',
        questionId: 'Mengapa jari Aoi terkena luka bakar?',
        options: [
          '熱いカレーを手にかけてしまったから',
          'ミトンを使わないで熱い鍋のふたを開けて、湯気がかかったから',
          'フライパンを洗うときに熱いお湯を出したから',
          '妹がキッチンで熱いお茶をこぼしたから',
        ],
        optionsId: [
          'Karena menumpahkan kari panas ke tangannya',
          'Karena membuka tutup panci panas tanpa sarung tangan dapur sehingga terkena uap panas',
          'Karena mengeluarkan air panas saat mencuci penggorengan',
          'Karena adiknya menumpahkan teh panas di dapur',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「熱い鍋のふたをミトンを使わずに開けたとき、強い湯気が右手にかかってしまいました。」.',
      },
      {
        questionJp: 'あおいさんはやけどをした直後に何をしましたか。',
        questionId: 'Apa yang dilakukan Aoi segera setelah terkena luka bakar?',
        options: [
          '氷を直接指につけて五分待った',
          '自分で薬局へ行って塗り薬を買った',
          '水道の流れる冷たい水で指を十分以上冷やした',
          'すぐ母に電話して病院へ連れて行ってもらった',
        ],
        optionsId: [
          'Menempelkan es langsung ke jari dan menunggu lima menit',
          'Pergi sendiri ke apotek untuk membeli salep',
          'Mendinginkan jari di bawah air keran dingin yang mengalir selama lebih dari sepuluh menit',
          'Segera menelepon ibu untuk diantar ke rumah sakit',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis 「すぐ洗面所へ行って、流れる冷たい水に右手の指を当て続けました。最初はとても痛かったですが、十分以上冷やすと、少しずつ痛みが落ち着いてきました。」.',
      },
      {
        questionJp: 'お医者さんの注意として正しいものはどれですか。',
        questionId: 'Manakah yang benar sebagai peringatan dari dokter?',
        options: [
          '水ぶくれは家で針を使ってつぶしてもいい。',
          '水ぶくれをつぶさず、お風呂で指をぬらさないようにする。',
          'ガーゼは毎日外して、熱いお湯で指を洗わなければならない。',
          '一週間は右手を使って勉強してはいけない。',
        ],
        optionsId: [
          'Lepuhan boleh dipecahkan sendiri di rumah menggunakan jarum.',
          'Tidak memecahkan lepuhan dan menjaga agar jari tidak basah saat mandi.',
          'Kain kasa harus dilepas setiap hari lalu jari dicuci dengan air panas.',
          'Selama satu minggu tidak boleh belajar menggunakan tangan kanan.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga dokter berkata 「水ぶくれを自分でつぶしてはいけませんよ。お風呂に入るときも、指をぬらさないように気をつけてくださいね」.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // CERITA 6: Mengatur Jadwal Tidur Menjelang Ujian Kampus
  // =========================================================================
  {
    title: 'Mengatur Jadwal Tidur Menjelang Ujian Kampus',
    titleJp: 'テストの前に生活リズムを整えました',
    paragraphs: [
      {
        jp: '大学生のれんさんは、これまでテストのまえになると、いつも夜中の二時ごろまで起きて勉強していました。眠くならないように濃いコーヒーを何杯も飲んでいましたが、次の日は頭が重くて目の下に黒いくまができていました。前の学期のテストでは、寝不足のせいで朝からめまいがして、お腹も痛くなってしまいました。テストの途中で問題に集中できなくなり、思ったより悪い点数を取ってしまいました。その経験から、れんさんは勉強のやり方と生活リズムを変えなければならないと思いました。',
        id: 'Ren, seorang mahasiswa, selama ini selalu begadang belajar hingga sekitar pukul dua dini hari setiap menjelang ujian. Agar tidak mengantuk ia minum beberapa cangkir kopi kental, tetapi keesokan harinya kepalanya terasa berat dan muncul lingkaran hitam di bawah matanya. Pada ujian semester lalu, akibat kurang tidur ia merasa pusing sejak pagi dan perutnya juga menjadi sakit. Di tengah ujian ia tidak bisa berkonsentrasi pada soal dan mendapat nilai lebih buruk dari yang diperkirakan. Dari pengalaman itu, Ren berpikir ia harus mengubah cara belajar dan ritme hidupnya.',
      },
      {
        jp: '今月のテストの三週間まえから、れんさんは新しいスケジュールを作りました。夜おそくまで起きるのをやめて、毎晩十時半にはスマホの電源を切って、十一時までに寝るようにしました。その代わり、毎朝六時に起きて、頭がすっきりしている朝の二時間を使って勉強することにしました。また、昼ご飯を食べたあとで、キャンパスの外を十五分ぐらい散歩して体を動かすようにしました。コーヒーも午後三時以降は飲まないで、代わりに温かいお茶や水を飲むことにしました。',
        id: 'Sejak tiga minggu sebelum ujian bulan ini, Ren membuat jadwal baru. Ia berhenti begadang hingga larut malam, mematikan ponsel setiap malam pukul setengah sebelas, dan berusaha tidur sebelum pukul sebelas. Sebagai gantinya, ia bangun pukul enam setiap pagi dan menggunakan dua jam pagi saat kepalanya segar untuk belajar. Selain itu, setelah makan siang, ia membiasakan diri berjalan-jalan di luar kampus sekitar lima belas menit untuk menggerakkan tubuh. Ia juga memutuskan tidak minum kopi setelah pukul tiga sore, dan sebagai gantinya minum teh hangat atau air putih.',
      },
      {
        jp: '最初の数日は朝六時に起きるのが少しつらかったですが、一週間続けると体が慣れてきました。朝しっかりご飯を食べられるようになり、以前よりお腹の調子もずっとよくなりました。それに、夜に勉強していたときより、朝のほうが漢字や英語の単語をはっきり覚えられることに気がつきました。今週のテストは全部終わりましたが、めまいも頭痛も一度も起きませんでした。れんさんは「健康な体があってこそ、勉強も頑張れるのだ」と強く感じました。',
        id: 'Beberapa hari pertama bangun pukul enam pagi terasa agak berat, tetapi setelah melanjutkannya selama satu minggu tubuhnya mulai terbiasa. Ia menjadi bisa sarapan dengan baik dan kondisi perutnya jauh lebih baik dibanding sebelumnya. Selain itu, ia menyadari bahwa dibanding saat belajar malam hari, di pagi hari ia dapat menghafal kanji dan kosakata bahasa Inggris dengan lebih jelas. Semua ujian minggu ini telah selesai, dan ia tidak mengalami pusing maupun sakit kepala sekali pun. Ren merasakan dengan kuat bahwa "Justru karena memiliki tubuh yang sehat, belajar pun bisa dilakukan dengan maksimal."',
      },
    ],
    questions: [
      {
        questionJp: 'れんさんはどうして前の学期のテストで悪い点数を取ってしまいましたか。',
        questionId: 'Mengapa Ren mendapat nilai buruk pada ujian semester lalu?',
        options: [
          'テストの日程を間違えて遅刻したから',
          '寝不足でめまいやお腹の痛みが起きて、問題に集中できなかったから',
          'テストのまえに全く勉強しなかったから',
          '風邪をひいてテストを受けられなかったから',
        ],
        optionsId: [
          'Karena salah melihat jadwal ujian dan terlambat',
          'Karena kurang tidur hingga pusing dan sakit perut, sehingga tidak bisa berkonsentrasi pada soal',
          'Karena sama sekali tidak belajar sebelum ujian',
          'Karena masuk angin sehingga tidak bisa mengikuti ujian',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「寝不足のせいで朝からめまいがして、お腹も痛くなってしまいました。テストの途中で問題に集中できなくなり、思ったより悪い点数を取ってしまいました。」.',
      },
      {
        questionJp: '新しいスケジュールで、れんさんはいつ勉強することにしましたか。',
        questionId: 'Dalam jadwal barunya, kapan Ren memutuskan untuk belajar?',
        options: [
          '毎晩十一時から二時まで',
          '毎朝六時から二時間',
          '昼ご飯を食べながら一時間',
          '午後三時からコーヒーを飲みながら',
        ],
        optionsId: [
          'Setiap malam dari pukul 11 sampai pukul 2',
          'Setiap pagi mulai pukul 6 selama dua jam',
          'Satu jam sambil makan siang',
          'Mulai pukul 3 sore sambil minum kopi',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua tertulis 「毎朝六時に起きて、頭がすっきりしている朝の二時間を使って勉強することにしました。」.',
      },
      {
        questionJp: '生活リズムを変えたあとのれんさんについて、正しいものはどれですか。',
        questionId: 'Mengenai Ren setelah mengubah ritme hidupnya, pernyataan manakah yang benar?',
        options: [
          '午後三時以降も濃いコーヒーを毎日飲んでいる。',
          '朝より夜のほうが単語を覚えやすいと気づいた。',
          'お腹の調子がよくなり、テスト中もめまいや頭痛が起きなかった。',
          '一週間続けても朝六時に起きることに慣れなかった。',
        ],
        optionsId: [
          'Ia tetap minum kopi kental setiap hari setelah pukul tiga sore.',
          'Ia menyadari bahwa lebih mudah menghafal kosakata di malam hari dibanding pagi hari.',
          'Kondisi perutnya membaik, dan selama ujian tidak mengalami pusing maupun sakit kepala.',
          'Meskipun sudah melanjutkannya seminggu, ia tetap tidak terbiasa bangun pukul enam pagi.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「以前よりお腹の調子もずっとよくなりました」 dan 「めまいも頭痛も一度も起きませんでした」.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // CERITA 7: Pergi ke Pusat Donor Darah untuk Pertama Kalinya
  // =========================================================================
  {
    title: 'Pergi ke Pusat Donor Darah untuk Pertama Kalinya',
    titleJp: '初めて献血センターへ行きました',
    paragraphs: [
      {
        jp: '先月、ゆなさんは十八歳になりました。ゆなさんの姉はこれまでに五回も献血をしたことがあり、「だれかの命を助けることができるんだよ」といつも話していました。それを聞いて興味を持ったので、先週の土曜日、姉といっしょに駅の近くの献血センターへ行きました。センターの中はとても明るくて、カフェのようにきれいな場所でした。受付の人が笑顔で迎えてくれて、ゆなさんの緊張が少しほぐれました。',
        id: 'Bulan lalu, Yuna genap berusia delapan belas tahun. Kakak perempuan Yuna sejauh ini sudah pernah mendonorkan darah sebanyak lima kali, dan selalu bercerita, "Kita bisa membantu menyelamatkan nyawa seseorang, lho." Karena tertarik mendengarnya, Sabtu minggu lalu ia pergi bersama kakaknya ke pusat donor darah dekat stasiun. Bagian dalam pusat donor darah itu sangat terang dan bersih seperti kafe. Petugas resepsionis menyambut dengan senyuman sehingga ketegangan Yuna sedikit berkurang.',
      },
      {
        jp: '献血をするまえに、まず自分の健康状態やきのうの睡眠時間について用紙に書かなければなりませんでした。そのあと、お医者さんに血圧と脈を測ってもらい、腕から少しだけ血を取って検査しました。ゆなさんは前の晩に八時間しっかり寝て、朝ご飯も食べてきたと答えました。スタッフの人が「血を取るまえに、しっかり水分を取ってくださいね」と言ったので、ゆなさんはコップ二杯のスポーツドリンクを飲みました。検査の結果に問題がなかったので、ゆなさんは初めて献血をすることができました。',
        id: 'Sebelum mendonorkan darah, pertama-tama ia harus menulis tentang kondisi kesehatannya dan jam tidur kemarin di formulir. Setelah itu, dokter mengukur tekanan darah dan denyut nadinya, lalu mengambil sedikit darah dari lengan untuk diperiksa. Yuna menjawab bahwa semalam ia sudah tidur cukup selama delapan jam dan sudah sarapan pagi. Karena staf berkata, "Sebelum diambil darahnya, pastikan minum cukup cairan ya," Yuna minum dua gelas minuman olahraga. Karena hasil pemeriksaannya tidak ada masalah, Yuna bisa mendonorkan darah untuk pertama kalinya.',
      },
      {
        jp: 'ベッドに横になったとき、針が少しこわくて心臓がどきどきしました。けれど、看護師さんがゆなさんの腕を見ながら優しく話しかけてくれたので、思ったほど痛くありませんでした。十五分ほどで無事に終わり、そのあとで休憩室で二十分ぐらい休みました。休憩室ではクッキーを食べたり、オレンジジュースを飲んだりしてもいいことになっていました。帰るまえに、看護師さんから「今日は激しい運動をしたり、長い時間お風呂に入ったりしてはいけませんよ」と言われたので、ゆなさんは家でゆっくり過ごしました。',
        id: 'Saat berbaring di tempat tidur, ia agak takut pada jarum sehingga jantungnya berdebar kencang. Namun, karena perawat mengajaknya mengobrol dengan ramah sambil melihat lengan Yuna, rasanya tidak sesakit yang ia bayangkan. Dalam sekitar lima belas menit prosesnya selesai dengan aman, dan setelah itu ia beristirahat sekitar dua puluh menit di ruang istirahat. Di ruang istirahat, pendonor diperbolehkan makan kue kering dan minum jus jeruk. Sebelum pulang, perawat berkata, "Hari ini tidak boleh berolahraga berat atau berendam lama di kamar mandi, ya," sehingga Yuna beristirahat santai di rumah.',
      },
    ],
    questions: [
      {
        questionJp: 'ゆなさんはどうして献血センターへ行こうと思いましたか。',
        questionId: 'Mengapa Yuna ingin pergi ke pusat donor darah?',
        options: [
          '学校の授業で行かなければならなかったから',
          '姉の話を聞いて、だれかの命を助けることに興味を持ったから',
          '自分の血圧が高いかどうか調べたかったから',
          'カフェでおいしいクッキーが食べたかったから',
        ],
        optionsId: [
          'Karena harus pergi untuk pelajaran sekolah',
          'Karena mendengar cerita kakaknya dan tertarik untuk membantu nyawa seseorang',
          'Karena ingin memeriksa apakah tekanan darahnya tinggi',
          'Karena ingin makan kue kering yang enak di kafe',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「ゆなさんの姉はこれまでに五回も献血をしたことがあり、『だれかの命を助けることができるんだよ』といつも話していました。それを聞いて興味を持ったので…献血センターへ行きました。」.',
      },
      {
        questionJp: 'ゆなさんは献血をするまえに何を飲みましたか。',
        questionId: 'Apa yang diminum Yuna sebelum mendonorkan darah?',
        options: [
          'オレンジジュースを一杯',
          '温かいお茶を二杯',
          'スポーツドリンクを二杯',
          '冷たい牛乳を一杯',
        ],
        optionsId: [
          'Segelas jus jeruk',
          'Dua gelas teh hangat',
          'Dua gelas minuman olahraga',
          'Segelas susu dingin',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua tertulis 「血を取るまえに、しっかり水分を取ってくださいね」と言ったので、「ゆなさんはコップ二杯のスポーツドリンクを飲みました」. Jus jeruk diminum di ruang istirahat setelah donor.',
      },
      {
        questionJp: 'この話の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi cerita ini?',
        options: [
          'ゆなさんの姉も今回が初めての献血だった。',
          '献血のあと、ゆなさんはすぐ走って家へ帰った。',
          'ゆなさんは献血のあとで二十分ぐらい休み、その日は家でゆっくり過ごした。',
          '検査の結果に問題があったので、ゆなさんは献血ができなかった。',
        ],
        optionsId: [
          'Bagi kakak Yuna pun ini adalah donor darah pertamanya.',
          'Setelah donor darah, Yuna langsung berlari pulang ke rumah.',
          'Setelah donor darah, Yuna beristirahat sekitar 20 menit dan bersantai di rumah hari itu.',
          'Karena ada masalah pada hasil pemeriksaan, Yuna tidak bisa mendonorkan darah.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「そのあとで休憩室で二十分ぐらい休みました」 dan 「ゆなさんは家でゆっくり過ごしました」.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // CERITA 8: Mencegah Sengatan Panas Saat Latihan di Musim Panas
  // =========================================================================
  {
    title: 'Mencegah Sengatan Panas Saat Latihan di Musim Panas',
    titleJp: 'とても暑い夏の日に熱中症に気をつけました',
    paragraphs: [
      {
        jp: '八月に入ってから、毎日気温が三十五度を超えるとても暑い日が続いています。かいとさんのサッカー部は、暑さがいちばん強い昼間を避けるために、朝八時から十一時まで外のグラウンドで練習しています。それでも、九時をすぎると太陽の日差しが強くなって、ユニフォームが汗でびっしょりになります。コーチは練習を始めるまえに、「のどがかわいていなくても、二十分に一回は必ず水分と塩分を取らなければなりません」と言います。また、頭を日差しから守るために、休むときは必ず木かげに入ることになっています。',
        id: 'Sejak memasuki bulan Agustus, hari-hari yang sangat panas dengan suhu melebihi 35 derajat terus berlanjut setiap hari. Klub sepak bola Kaito berlatih di lapangan luar dari pukul delapan sampai sebelas pagi untuk menghindari siang hari saat panas paling menyengat. Meski begitu, lewat pukul sembilan sinar matahari menjadi sangat terik hingga seragam basah kuyup oleh keringat. Sebelum mulai latihan, pelatih berkata, "Meskipun tidak merasa haus, setiap dua puluh menit kalian wajib mengonsumsi cairan dan garam." Selain itu, demi melindungi kepala dari sinar matahari, saat beristirahat semuanya harus masuk ke tempat teduh di bawah pohon.',
      },
      {
        jp: '先週の水曜日、練習の途中で後輩のたくやさんの顔が急に白くなりました。かいとさんが「大丈夫か」と声をかけると、たくやさんは「少しめまいがして、気持ち悪いです」と小さい声で答えました。かいとさんはすぐコーチを呼んで、二人でたくやさんをエアコンの効いた部室へ運びました。部室でたくやさんを横にして、首のボタンを外し、冷たいぬれたタオルで首や脇の下を冷やしました。そして、スポーツドリンクを少しずつ飲ませながら様子を見ました。',
        id: 'Rabu minggu lalu, di tengah latihan wajah adik kelasnya, Takuya, tiba-tiba menjadi pucat. Ketika Kaito menyapa, "Kamu baik-baik saja?" Takuya menjawab dengan suara pelan, "Saya agak pusing dan merasa mual." Kaito segera memanggil pelatih, lalu mereka berdua membawa Takuya ke ruang klub yang ber-AC. Di ruang klub, mereka membaringkan Takuya, membuka kancing kerahnya, lalu mendinginkan leher dan ketiaknya dengan handuk basah yang dingin. Kemudian mereka memantau keadaannya sambil memberinya minum minuman olahraga sedikit demi sedikit.',
      },
      {
        jp: '三十分ほど休むと、たくやさんの顔色が少しずつ戻ってきて、めまいも治まりました。あとで聞くと、たくやさんはその朝あまり眠れなくて、朝ご飯も食べないで練習に来ていたそうです。コーチは部員みんなを集めて、「寝不足や朝ご飯ぬきで暑い日に運動してはいけません。少しでも体の調子が悪かったら、我慢しないで早く言ってください」と注意しました。かいとさんも、自分の体だけでなく、仲間の顔色や様子にも気をつけようと思いました。',
        id: 'Setelah beristirahat sekitar tiga puluh menit, warna wajah Takuya perlahan kembali normal dan pusingnya pun mereda. Ketika ditanya belakangan, ternyata pagi itu Takuya kurang tidur dan datang latihan tanpa sarapan. Pelatih mengumpulkan semua anggota klub dan memperingatkan, "Kalian tidak boleh berolahraga di hari panas dalam keadaan kurang tidur atau tanpa sarapan. Kalau kondisi tubuh terasa tidak enak sedikit saja, jangan ditahan dan cepatlah melapor." Kaito pun berpikir untuk memperhatikan tidak hanya tubuhnya sendiri, tetapi juga raut wajah dan kondisi teman-temannya.',
      },
    ],
    questions: [
      {
        questionJp: 'かいとさんのサッカー部は、どうして朝八時から練習していますか。',
        questionId: 'Mengapa klub sepak bola Kaito berlatih mulai pukul delapan pagi?',
        options: [
          '午後は学校の授業があるから',
          '暑さがいちばん強い昼間を避けるため',
          'コーチが午後に別の仕事をしているから',
          'グラウンドが午前中しか使えないから',
        ],
        optionsId: [
          'Karena siang harinya ada pelajaran sekolah',
          'Untuk menghindari siang hari saat panas paling menyengat',
          'Karena pelatih memiliki pekerjaan lain di siang hari',
          'Karena lapangan hanya bisa dipakai pada pagi hari',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「暑さがいちばん強い昼間を避けるために、朝八時から十一時まで外のグラウンドで練習しています。」.',
      },
      {
        questionJp: 'たくやさんの具合が悪くなった原因は何でしたか。',
        questionId: 'Apa penyebab kondisi tubuh Takuya memburuk?',
        options: [
          '練習中に足にけがをしたから',
          '冷たい水を一度にたくさん飲んだから',
          'あまり眠れなくて、朝ご飯も食べないで練習に来たから',
          '帽子をかぶらないで昼間まで走ったから',
        ],
        optionsId: [
          'Karena kakinya terluka saat latihan',
          'Karena minum banyak air dingin sekaligus',
          'Karena kurang tidur dan datang latihan tanpa sarapan',
          'Karena berlari sampai siang tanpa memakai topi',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「たくやさんはその朝あまり眠れなくて、朝ご飯も食べないで練習に来ていたそうです。」.',
      },
      {
        questionJp: 'この話の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi cerita ini?',
        options: [
          'のどがかわいたときだけ水を飲めばいい。',
          'かいとさんとコーチはたくやさんを部室へ運んで、首や脇の下を冷やした。',
          'たくやさんは三十分休んでも治らなかったので、病院へ運ばれた。',
          'コーチは少し具合が悪くても最後まで我慢して練習しなさいと言った。',
        ],
        optionsId: [
          'Cukup minum air hanya ketika merasa haus.',
          'Kaito dan pelatih membawa Takuya ke ruang klub dan mendinginkan leher serta ketiaknya.',
          'Meskipun sudah istirahat 30 menit Takuya tidak membaik sehingga dibawa ke rumah sakit.',
          'Pelatih menyuruh tetap menahan dan berlatih sampai selesai meski agak tidak enak badan.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf kedua tertulis 「二人でたくやさんをエアコンの効いた部室へ運びました。…冷たいぬれたタオルで首や脇の下を冷やしました。」.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // CERITA 9: Terapi Bahu dan Leher di Klinik Tulang
  // =========================================================================
  {
    title: 'Terapi Bahu dan Leher di Klinik Tulang',
    titleJp: '肩と首の痛みのために接骨院へ通っています',
    paragraphs: [
      {
        jp: '佐藤さんは会社で事務の仕事をしています。毎日七時間ぐらいパソコンに向かって仕事をしているので、三か月まえから右の肩と首がとても硬くなりました。先月からは、右の腕を高く上げたり、首を横に回したりするのも痛くなってしまいました。夜も肩が痛くて目が覚めることがあり、仕事のあとにとても疲れを感じるようになりました。湿布を貼ってもあまりよくならなかったので、佐藤さんはどうすればいいか困っていました。',
        id: 'Ibu Sato bekerja di bagian administrasi di sebuah perusahaan. Karena setiap hari bekerja menghadap komputer sekitar tujuh jam, sejak tiga bulan lalu bahu kanan dan lehernya menjadi sangat kaku. Sejak bulan lalu, mengangkat lengan kanan tinggi-tinggi maupun menolehkan leher ke samping pun menjadi sakit. Pada malam hari ia kadang terbangun karena bahunya sakit, dan setelah bekerja ia merasa sangat lelah. Meskipun sudah menempel koyo tidak banyak membaik, sehingga Ibu Sato bingung harus berbuat apa.',
      },
      {
        jp: 'そのことを会社の同僚に話すと、「駅の南口にいい接骨院がありますよ」と教えてくれました。その接骨院は平日の夜八時まで開いているので、仕事が終わったあとでも通うことができます。佐藤さんはさっそく予約をして、火曜日の夕方六時半に行きました。先生は佐藤さんの肩や背中を優しく押しながら、「同じ姿勢が長く続いて、血の流れが悪くなっていますね」と言いました。まず温かいタオルで肩を十分間温めてから、丁寧にマッサージをしてくれました。',
        id: 'Ketika ia menceritakan hal itu kepada rekan kerjanya, rekannya memberi tahu, "Di pintu selatan stasiun ada klinik tulang yang bagus, lho." Klinik tulang itu buka sampai pukul delapan malam pada hari kerja, sehingga bisa dikunjungi bahkan setelah pulang kerja. Ibu Sato segera membuat janji dan pergi pada Selasa sore pukul setengah tujuh. Sambil menekan lembut bahu dan punggung Ibu Sato, terapis berkata, "Karena posisi yang sama berlangsung lama, aliran darahnya menjadi kurang lancar ya." Pertama-tama bahunya dihangatkan dengan handuk hangat selama sepuluh menit, lalu dipijat dengan teliti.',
      },
      {
        jp: '治療が終わったあと、肩が前よりずっと軽くなって、腕も上げやすくなりました。先生は「一週間に二回ぐらい通いながら、家でも毎日五分だけ体操をすると早くよくなりますよ」と言って、簡単な体操を教えてくれました。それから佐藤さんは、毎週火曜日と金曜日の仕事帰りに接骨院へ通っています。会社でも、一時間に一度は席を立って肩を回したり、首をゆっくり伸ばしたりするようにしています。一か月たった今、夜もぐっすり眠れるようになり、教えてくれた同僚に感謝しています。',
        id: 'Setelah terapi selesai, bahunya terasa jauh lebih ringan daripada sebelumnya dan lengannya juga lebih mudah diangkat. Terapis berkata, "Jika rutin datang sekitar dua kali seminggu sambil melakukan senam di rumah lima menit saja setiap hari, akan cepat membaik lho," lalu mengajarkan senam sederhana. Sejak itu, Ibu Sato pergi ke klinik tulang setiap Selasa dan Jumat sepulang kerja. Di kantor pun, sekali dalam satu jam ia berusaha berdiri dari kursi untuk memutar bahu dan meregangkan leher perlahan. Sekarang setelah satu bulan berlalu, ia bisa tidur nyenyak di malam hari dan berterima kasih kepada rekan kerja yang telah memberi tahu.',
      },
    ],
    questions: [
      {
        questionJp: '佐藤さんの肩と首が痛くなった理由は何ですか。',
        questionId: 'Apa alasan bahu dan leher Ibu Sato menjadi sakit?',
        options: [
          '毎朝重い荷物を運んでいたから',
          'パソコンの仕事で同じ姿勢が長く続いて、血の流れが悪くなったから',
          '週末にテニスをしすぎたから',
          '家のベッドが硬くて眠れなかったから',
        ],
        optionsId: [
          'Karena membawa barang berat setiap pagi',
          'Karena posisi yang sama berlangsung lama saat bekerja di komputer sehingga aliran darah tidak lancar',
          'Karena terlalu banyak bermain tenis di akhir pekan',
          'Karena tempat tidur di rumah keras sehingga tidak bisa tidur',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama dan kedua disebutkan bahwa ia bekerja di depan komputer 7 jam setiap hari dan terapis berkata 「同じ姿勢が長く続いて、血の流れが悪くなっていますね」.',
      },
      {
        questionJp: '佐藤さんは今、いつ接骨院へ通っていますか。',
        questionId: 'Sekarang, kapan Ibu Sato pergi ke klinik tulang?',
        options: [
          '毎週土曜日と日曜日の朝',
          '毎週月曜日と水曜日の昼休み',
          '毎週火曜日と金曜日の仕事帰り',
          '毎日夜八時のあと',
        ],
        optionsId: [
          'Setiap Sabtu dan Minggu pagi',
          'Setiap Senin dan Rabu saat istirahat siang',
          'Setiap Selasa dan Jumat sepulang kerja',
          'Setiap hari setelah pukul delapan malam',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「毎週火曜日と金曜日の仕事帰りに接骨院へ通っています。」.',
      },
      {
        questionJp: 'この話の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi cerita ini?',
        options: [
          '接骨院は平日の夕方五時に閉まる。',
          '佐藤さんは湿布を貼っただけで痛みがすぐ治った。',
          '先生は肩を冷たいタオルで冷やしてからマッサージをした。',
          '佐藤さんは今、会社でも一時間に一度は席を立って肩や首を動かしている。',
        ],
        optionsId: [
          'Klinik tulang tutup pukul lima sore pada hari kerja.',
          'Rasa sakit Ibu Sato langsung sembuh hanya dengan menempel koyo.',
          'Terapis mendinginkan bahunya dengan handuk dingin sebelum memijat.',
          'Sekarang di kantor pun Ibu Sato berdiri sekali setiap jam untuk menggerakkan bahu dan lehernya.',
        ],
        answerIdx: 3,
        exp: 'Di paragraf ketiga tertulis 「会社でも、一時間に一度は席を立って肩を回したり、首をゆっくり伸ばしたりするようにしています。」.',
      },
    ],
    level: 'hard',
  },

  // =========================================================================
  // CERITA 10: Menemani Kakek Memeriksa Pendengaran di Rumah Sakit
  // =========================================================================
  {
    title: 'Menemani Kakek Memeriksa Pendengaran di Rumah Sakit',
    titleJp: 'おじいちゃんと耳の検査に行きました',
    paragraphs: [
      {
        jp: '最近、わたしの家のおじいちゃんは、テレビの音を以前よりずっと大きくして見るようになりました。家族が後ろから話しかけても、気づかないで「えっ、何て言ったの？」と聞き返すことが増えました。母が「一度病院で耳を調べてもらったほうがいいよ」と言いましたが、おじいちゃんは「年のせいだから大丈夫だ」と言って、行きたがりませんでした。けれど、先週の火曜日に散歩をしていたとき、後ろから来た自転車のベルが聞こえなくて、ぶつかりそうになったそうです。その話を聞いて家族みんなが心配したので、おじいちゃんも病院へ行くことにしました。',
        id: 'Akhir-akhir ini, kakek di rumah saya mulai menonton TV dengan suara yang jauh lebih keras daripada sebelumnya. Meskipun keluarga mengajaknya bicara dari belakang, ia sering tidak sadar dan semakin sering bertanya balik, "Hah, tadi bilang apa?" Ibu berkata, "Sebaiknya periksakan telinga sekali di rumah sakit," tetapi kakek berkata, "Tidak apa-apa, ini cuma karena faktor usia," dan tidak mau pergi. Namun, saat berjalan-jalan hari Selasa minggu lalu, katanya ia tidak mendengar bel sepeda yang datang dari belakang dan hampir tertabrak. Mendengar cerita itu semua keluarga khawatir, sehingga kakek akhirnya memutuskan pergi ke rumah sakit.',
      },
      {
        jp: '木曜日の朝、わたしはおじいちゃんといっしょに大きな病院の耳鼻科へ行きました。病院はとても混んでいて、名前を呼ばれるまで四十分ぐらい待ちました。検査室では、おじいちゃんがヘッドホンをつけて、小さい音が聞こえたらボタンを押す検査を受けました。そのあとでお医者さんは検査の結果を見せながら、「右の耳はわりといいですが、左の耳が少し聞こえにくくなっています」と丁寧に説明してくれました。病気ではないけれど、安全のために補聴器を使ったほうがいいとアドバイスしてくれました。',
        id: 'Kamis pagi, saya pergi bersama kakek ke bagian THT di rumah sakit besar. Rumah sakit sangat ramai, dan kami menunggu sekitar empat puluh menit sampai nama kakek dipanggil. Di ruang pemeriksaan, kakek memakai headphone dan menjalani tes menekan tombol ketika mendengar suara kecil. Setelah itu, sambil menunjukkan hasil tes, dokter menjelaskan dengan teliti, "Telinga kanan cukup baik, tetapi telinga kiri sudah agak sulit mendengar." Dokter menasihati bahwa ini bukan penyakit, tetapi demi keselamatan sebaiknya menggunakan alat bantu dengar.',
      },
      {
        jp: '病院の専門のスタッフが、おじいちゃんの耳の形に合わせて、試用の補聴器を二週間貸してくれました。それをつけて病院の廊下を歩くと、おじいちゃんは「おお、鳥の声や人の足音までよく聞こえるぞ！」とびっくりした顔で笑いました。家に帰ってからも、テレビの音を小さくしてもはっきり聞こえるようになったので、とてもうれしそうです。今はまだ少し耳に違和感があるけれど、毎日少しずつ使いながら慣れていけばいいとスタッフに言われました。二週間後にまた病院へ行って、おじいちゃんがいちばん使いやすい補聴器を選ぶ予定です。',
        id: 'Staf ahli di rumah sakit meminjamkan alat bantu dengar uji coba selama dua minggu yang disesuaikan dengan bentuk telinga kakek. Ketika memakainya dan berjalan di koridor rumah sakit, kakek tertawa dengan wajah terkejut, "Wah, suara burung dan langkah kaki orang pun terdengar jelas!" Setelah pulang ke rumah pun, meskipun suara TV dikecilkan tetap terdengar jelas sehingga ia tampak sangat senang. Sekarang masih terasa sedikit asing di telinga, tetapi staf mengatakan cukup dibiasakan sambil dipakai sedikit demi sedikit setiap hari. Dua minggu lagi kami berencana pergi ke rumah sakit lagi untuk memilih alat bantu dengar yang paling nyaman digunakan oleh kakek.',
      },
    ],
    questions: [
      {
        questionJp: 'おじいちゃんはどうして病院へ行くことにしましたか。',
        questionId: 'Mengapa kakek akhirnya memutuskan pergi ke rumah sakit?',
        options: [
          '左の耳が急にとても痛くなったから',
          '自転車のベルが聞こえずにぶつかりそうになり、家族が心配したから',
          'テレビが壊れて音が聞こえなくなったから',
          '友だちに新しい補聴器をもらったから',
        ],
        optionsId: [
          'Karena telinga kirinya tiba-tiba sangat sakit',
          'Karena tidak mendengar bel sepeda hingga hampir tertabrak dan keluarga khawatir',
          'Karena TV rusak sehingga suaranya tidak terdengar',
          'Karena diberi alat bantu dengar baru oleh temannya',
        ],
        answerIdx: 1,
        exp: 'Di paragraf pertama tertulis 「後ろから来た自転車のベルが聞こえなくて、ぶつかりそうになったそうです。その話を聞いて家族みんなが心配したので、おじいちゃんも病院へ行くことにしました。」.',
      },
      {
        questionJp: '耳の検査の結果はどうでしたか。',
        questionId: 'Bagaimana hasil pemeriksaan telinga kakek?',
        options: [
          '両方の耳が重い病気にかかっていた',
          '右の耳が全く聞こえなくなっていた',
          '右の耳はわりといいけれど、左の耳が少し聞こえにくくなっていた',
          '左右の耳に全く問題はなかった',
        ],
        optionsId: [
          'Kedua telinganya terkena penyakit berat',
          'Telinga kanannya sama sekali tidak bisa mendengar',
          'Telinga kanannya cukup baik, tetapi telinga kirinya agak sulit mendengar',
          'Sama sekali tidak ada masalah pada telinga kiri maupun kanan',
        ],
        answerIdx: 2,
        exp: 'Di paragraf kedua dokter menjelaskan 「右の耳はわりといいですが、左の耳が少し聞こえにくくなっています」.',
      },
      {
        questionJp: 'この話の内容と合っているものはどれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi cerita ini?',
        options: [
          'おじいちゃんは最初から喜んで病院へ行きたがっていた。',
          '病院はすいていて、五分待っただけで名前を呼ばれた。',
          'おじいちゃんは二週間、試用の補聴器を借りて使っている。',
          '補聴器をつけてもテレビの音はあまり聞こえなかった。',
        ],
        optionsId: [
          'Sejak awal kakek dengan senang hati ingin pergi ke rumah sakit.',
          'Rumah sakit sepi dan namanya dipanggil hanya setelah menunggu lima menit.',
          'Kakek meminjam dan menggunakan alat bantu dengar uji coba selama dua minggu.',
          'Meskipun memakai alat bantu dengar, suara TV tetap kurang terdengar.',
        ],
        answerIdx: 2,
        exp: 'Di paragraf ketiga tertulis 「病院の専門のスタッフが、おじいちゃんの耳の形に合わせて、試用の補聴器を二週間貸してくれました。」.',
      },
    ],
    level: 'hard',
  },
];
