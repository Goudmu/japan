import type {
  QuizArrangeTuple,
  QuizChoiceTuple,
  QuizDialogRaw,
  QuizReadingRaw,
} from '@/data/quiz';

export interface N4UnitQuizContent {
  furigana: QuizChoiceTuple[];
  grammar: QuizChoiceTuple[];
  arrange: QuizArrangeTuple[];
  dialog: QuizDialogRaw[];
  reading: QuizReadingRaw[];
}

export const N4_QUIZ_CONTENT_PART1: Record<string, N4UnitQuizContent> = {
  'n4-unit-1': {
    furigana: [
      [
        'お客さんが 来る 前に、部屋を <u>片付けます</u>。',
        ['かたづけます', 'かたつけます', 'へんづけます', 'ひらづけます'],
        0,
        'お客さんが来る前に、部屋を片付けます。',
        'Sebelum tamu datang, saya membereskan kamar.',
        '片付ける (かたづける) berarti membereskan atau merapikan.',
        'easy',
      ],
      [
        '<u>洗濯機</u>が 壊れて しまいました。',
        ['せんたくき', 'せんたっき', 'あらいき', 'せんたいき'],
        0,
        '洗濯機が壊れてしまいました。',
        'Mesin cucinya rusak.',
        '洗濯機 dibaca せんたくき (mesin cuci).',
        'easy',
      ],
      [
        '新しい マンションは とても <u>快適</u>です。',
        ['かいてき', 'けいてき', 'かいでき', 'かてき'],
        0,
        '新しいマンションはとても快適です。',
        'Apartemen barunya sangat nyaman.',
        '快適 dibaca かいてき (nyaman).',
        'medium',
      ],
      [
        '<u>押入れ</u>の 中に 布団を 入れました。',
        ['おしいれ', 'おしれ', 'おすいれ', 'おういれ'],
        0,
        '押入れの中に布団を入れました。',
        'Saya memasukkan futon ke dalam lemari dinding Jepang.',
        '押入れ dibaca おしいれ (lemari dinding khas Jepang).',
        'medium',
      ],
    ],
    grammar: [
      [
        '雨が 降った ので、洗濯物が まだ ＿＿＿ いません。',
        ['乾いて', '乾かして', '乾き', '乾いた'],
        0,
        '雨が降ったので、洗濯物がまだ乾いていません。',
        'Karena turun hujan, jemurannya masih belum kering.',
        'Keadaan subjek (洗濯物が) memakai kata kerja intransitif 乾く → 乾いていません.',
        'medium',
      ],
      [
        'コップを 落として ＿＿＿ しまいました。',
        ['割って', '割れて', '折って', '破れて'],
        0,
        'コップを落として割ってしまいました。',
        'Saya menjatuhkan gelas dan tidak sengaja memecahkannya.',
        'Karena ada objek を (コップを), gunakan transitif 割る → 割ってしまいました.',
        'medium',
      ],
      [
        '冬に なる 前に、暖房を 修理して ＿＿＿。',
        ['おきます', 'しまいます', 'きます', 'あります'],
        0,
        '冬になる前に、暖房を修理しておきます。',
        'Sebelum musim dingin tiba, saya memperbaiki pemanas ruangan terlebih dahulu.',
        '～ておく menyatakan tindakan persiapan sebelum sesuatu terjadi.',
        'easy',
      ],
    ],
    arrange: [
      [
        'Saya mengelap meja dan menghias vas bunga di rak.',
        ['机を拭いて、', '棚に', '花瓶を', '飾りました。'],
        'Urutan aksi: 拭いて (mengelap) lalu 棚に花瓶を飾りました (menghias vas di rak).',
        'medium',
      ],
      [
        'Karena selotipnya tidak ada, saya menempelkannya dengan lem.',
        ['テープが', 'ないので、', 'のりで', '貼りました。'],
        'Alasan ないので diikuti alat で (のりで) + 貼りました (menempelkan).',
        'easy',
      ],
    ],
    dialog: [
      {
        title: 'Membersihkan Apartemen Baru',
        level: 'medium',
        lines: [
          {
            speaker: 'A',
            jp: '新しいアパート、もう___1___か。',
            id: 'Apartemen barunya, apakah sudah beres dirapikan?',
          },
          {
            speaker: 'B',
            jp: 'はい、掃除機をかけて、家具も全部___2___よ。',
            id: 'Ya, sudah saya vakum, dan semua perabot juga sudah saya susun lho.',
          },
          {
            speaker: 'A',
            jp: 'すごい！でも、この掃除機はちょっと___3___ね。',
            id: 'Hebat! Tapi penyedot debu ini agak menghalangi ya.',
          },
        ],
        answers: ['片付きました', '並べました', '邪魔です'],
        distractors: ['汚してしまいました', '乾かしました'],
        exp: 'Melatih 片付く (menjadi rapi), 並べる (menyusun), dan kata sifat 邪魔 (mengganggu/menghalangi).',
      },
    ],
    reading: [
      {
        title: 'Akhir Pekan Membereskan Rumah',
        titleJp: '週末の部屋の片付け',
        level: 'medium',
        paragraphs: [
          {
            jp: '先週の日曜日、私はマンションの部屋をきれいに片付けることにしました。最近忙しくて、棚の上に本や紙がいっぱいになっていたからです。',
            id: 'Hari Minggu lalu, saya memutuskan untuk membereskan kamar apartemen dengan bersih. Karena akhir-akhir ini sibuk, buku dan kertas menumpuk di atas rak.',
          },
          {
            jp: 'まず、いらない紙をゴミ箱に捨てて、床を掃除機できれいにしました。それから、窓を開けてカーテンを洗い、ベランダで乾かしました。最後に花瓶に花を飾ったら、部屋がとても快適になりました。',
            id: 'Pertama, saya membuang kertas tak terpakai ke tempat sampah dan membersihkan lantai dengan vacuum cleaner. Lalu saya membuka jendela, mencuci gorden, dan mengeringkannya di balkon. Terakhir setelah memajang bunga di vas, kamar menjadi sangat nyaman.',
          },
        ],
        questions: [
          {
            questionJp: 'どうして部屋を片付けることにしましたか。',
            questionId: 'Mengapa ia memutuskan untuk membereskan kamar?',
            options: [
              '忙しくて棚の上に本や紙がいっぱいだったから',
              '友達が引っ越してくるから',
              '掃除機が壊れてしまったから',
              'カーテンが破れてしまったから',
            ],
            optionsId: [
              'Karena sibuk sehingga buku dan kertas menumpuk di rak',
              'Karena teman akan pindah ke sini',
              'Karena vacuum cleaner rusak',
              'Karena gordennya robek',
            ],
            answerIdx: 0,
            exp: 'Dijelaskan bahwa 最近忙しくて、棚の上に本や紙がいっぱいになっていたからです.',
          },
          {
            questionJp: '洗ったカーテンはどうしましたか。',
            questionId: 'Apa yang dilakukan pada gorden yang sudah dicuci?',
            options: [
              'ベランダで乾かした',
              '押入れに入れた',
              'ゴミ箱に捨てた',
              '花瓶の横に置いた',
            ],
            optionsId: [
              'Dikeringkan di balkon',
              'Dimasukkan ke lemari dinding',
              'Dibuang ke tempat sampah',
              'Diletakkan di samping vas',
            ],
            answerIdx: 0,
            exp: 'Teks menyebutkan: カーテンを洗い、ベランダで乾かしました.',
          },
          {
            questionJp: '最後に何をして、部屋がどうなりましたか。',
            questionId: 'Apa yang dilakukan terakhir dan bagaimana keadaan kamarnya?',
            options: [
              '花瓶に花を飾って、とても快適になった',
              '家具を全部売って、広くなった',
              '壁紙を塗って、暗くなった',
              '暖房を修理して、暑くなった',
            ],
            optionsId: [
              'Menghias bunga di vas, dan kamar menjadi sangat nyaman',
              'Menjual semua perabot, dan menjadi luas',
              'Mengecat dinding, dan menjadi gelap',
              'Memperbaiki pemanas, dan menjadi panas',
            ],
            answerIdx: 0,
            exp: 'Kalimat terakhir: 最後に花瓶に花を飾ったら、部屋がとても快適になりました.',
          },
        ],
      },
    ],
  },

  'n4-unit-2': {
    furigana: [
      [
        'やかんの お湯が <u>沸きました</u>。',
        ['わきました', 'ふきました', 'やきました', 'ひえました'],
        0,
        'やかんのお湯が沸きました。',
        'Air panas di ketel sudah mendidih.',
        '沸く dibaca わく (mendidih).',
        'easy',
      ],
      [
        'この <u>豆腐</u>は とても <u>新鮮</u>です。',
        ['とうふ・しんせん', 'まめふ・しんせん', 'とうふ・しんぜん', 'どふ・しんせん'],
        0,
        'この豆腐はとても新鮮です。',
        'Tahu ini sangat segar.',
        '豆腐 = とうふ (tahu), 新鮮 = しんせん (segar).',
        'easy',
      ],
      [
        'コーヒーが <u>苦い</u> ので、砂糖を 入れました。',
        ['にがい', 'からい', 'すっぱい', 'こい'],
        0,
        'コーヒーが苦いので、砂糖を入れました。',
        'Karena kopinya pahit, saya menambahkan gula.',
        '苦い dibaca にがい (pahit).',
        'medium',
      ],
      [
        '<u>包丁</u>で <u>玉ねぎ</u>を 切ります。',
        ['ほうちょう・たまねぎ', 'ほうちょう・きゅうり', 'つつみちょう・たまねぎ', 'ほちょう・たまねぎ'],
        0,
        '包丁で玉ねぎを切ります。',
        'Saya memotong bawang bombai dengan pisau dapur.',
        '包丁 = ほうちょう (pisau dapur), 玉ねぎ = たまねぎ (bawang bombai).',
        'medium',
      ],
    ],
    grammar: [
      [
        'スープが ＿＿＿ うちに、早く 食べましょう。',
        ['冷めない', '冷める', '冷めた', '冷めなくて'],
        0,
        'スープが冷めないうちに、早く食べましょう。',
        'Selagi supnya belum dingin, ayo cepat makan.',
        'Pola [V-ない] + うちに berarti "selagi belum ... / sebelum ...".',
        'medium',
      ],
      [
        '食べ物を ＿＿＿ のは もったいないです。',
        ['残す', '残る', '残って', '残し'],
        0,
        '食べ物を残すのはもったいないです。',
        'Menyisakan makanan itu mubazir (sayang sekali).',
        'Dengan objek 食べ物を, gunakan transitif 残す + のは.',
        'easy',
      ],
      [
        '冷蔵庫に 入れなかった ので、牛乳が 腐って ＿＿＿。',
        ['しまいました', 'おきました', 'みました', 'ありました'],
        0,
        '冷蔵庫に入れなかったので、牛乳が腐ってしまいました。',
        'Karena tidak dimasukkan ke kulkas, susunya jadi basi/membusuk.',
        '～てしまう menyatakan kejadian buruk/tidak diinginkan yang sudah terjadi.',
        'easy',
      ],
    ],
    arrange: [
      [
        'Saya memanaskan bento di microwave.',
        ['電子レンジで', '弁当を', '温めました。'],
        'Alat 電子レンジで + objek 弁当を + 温めました (memanaskan).',
        'easy',
      ],
      [
        'Karena bahan-bahannya cukup, ayo coba membuat sup miso.',
        ['材料が', '足りるので、', '味噌汁を', '作ってみましょう。'],
        '材料が足りるので (karena bahan cukup) + 作ってみましょう (ayo coba buat).',
        'medium',
      ],
    ],
    dialog: [
      {
        title: 'Memesan Makanan di Restoran Jepang',
        level: 'easy',
        lines: [
          {
            speaker: 'A',
            jp: 'お腹が___1___ね。何を___2___か。',
            id: 'Perut sudah lapar ya. Mau pesan apa?',
          },
          {
            speaker: 'B',
            jp: '私は新鮮な刺身と味噌汁にします。天ぷらもおいしそうですね。',
            id: 'Saya pilih sashimi segar dan sup miso. Tempura juga kelihatannya enak ya.',
          },
          {
            speaker: 'A',
            jp: 'じゃあ、天ぷらも頼みましょう。でも、食べきれないと___3___から、少しにしましょう。',
            id: 'Kalau begitu, ayo pesan tempura juga. Tapi kalau tidak habis sayang/mubazir, jadi sedikit saja ya.',
          },
        ],
        answers: ['空きました', '注文します', 'もったいない'],
        distractors: ['腐りました', '冷めました'],
        exp: 'Melatih お腹が空く (lapar), 注文する (memesan), dan もったいない (mubazir/sayang).',
      },
    ],
    reading: [
      {
        title: 'Mencoba Memasak Sendiri',
        titleJp: '初めての料理',
        level: 'easy',
        paragraphs: [
          {
            jp: '昨日、スーパーで新鮮な野菜と豆腐を買って、初めて自分で味噌汁と焼き魚を作りました。前はいつも食堂や弁当で食事をしていましたが、栄養を考えて料理することにしたのです。',
            id: 'Kemarin saya membeli sayur segar dan tahu di supermarket, lalu untuk pertama kalinya membuat sup miso dan ikan panggang sendiri. Sebelumnya saya selalu makan di kantin atau bento, tapi saya memutuskan memasak demi memikirkan gizi.',
          },
          {
            jp: '最初は少ししょっぱくなってしまいましたが、お湯を足したらちょうどいい味になりました。いい香りがして、とてもおいしかったです。',
            id: 'Awalnya rasanya jadi agak terlalu asin, tetapi setelah menambah air panas rasanya menjadi pas. Aromanya harum dan sangat enak.',
          },
        ],
        questions: [
          {
            questionJp: 'どうして自分で料理することにしましたか。',
            questionId: 'Mengapa ia memutuskan untuk memasak sendiri?',
            options: [
              '栄養を考えたから',
              '食堂が閉まっていたから',
              '料理の試験があるから',
              '友達に頼まれたから',
            ],
            optionsId: [
              'Karena memikirkan gizi/nutrisi',
              'Karena kantin tutup',
              'Karena ada ujian memasak',
              'Karena diminta teman',
            ],
            answerIdx: 0,
            exp: 'Disebutkan: 栄養を考えて料理することにしたのです.',
          },
          {
            questionJp: '作った味噌汁は最初どんな味でしたか。',
            questionId: 'Bagaimana rasa sup miso yang dibuat pada awalnya?',
            options: ['少ししょっぱかった', 'とても苦かった', '酸っぱかった', '甘すぎた'],
            optionsId: ['Agak asin', 'Sangat pahit', 'Asam', 'Terlalu manis'],
            answerIdx: 0,
            exp: 'Kalimat di paragraf kedua: 最初は少ししょっぱくなってしまいました.',
          },
          {
            questionJp: 'どうやって味を直しましたか。',
            questionId: 'Bagaimana ia memperbaiki rasanya?',
            options: [
              'お湯を足した',
              '胡椒を入れた',
              '酢を混ぜた',
              '冷蔵庫で冷やした',
            ],
            optionsId: [
              'Menambahkan air panas',
              'Memasukkan merica',
              'Mencampur cuka',
              'Mendinginkan di kulkas',
            ],
            answerIdx: 0,
            exp: 'Disebutkan: お湯を足したらちょうどいい味になりました.',
          },
        ],
      },
    ],
  },

  'n4-unit-3': {
    furigana: [
      [
        '<u>体調</u>が 悪い ので、<u>薬局</u>へ 行きます。',
        ['たいちょう・やっきょく', 'たいちょ・やくきょく', 'からだちょう・やっきょく', 'たいちょう・くすりきょく'],
        0,
        '体調が悪いので、薬局へ行きます。',
        'Karena kondisi fisik kurang baik, saya pergi ke apotek.',
        '体調 = たいちょう (kondisi fisik), 薬局 = やっきょく (apotek).',
        'easy',
      ],
      [
        '転んで <u>膝</u>に <u>怪我</u>を しました。',
        ['ひざ・けが', 'ひじ・けが', 'こし・けが', 'ひざ・やけど'],
        0,
        '転んで膝に怪我をしました。',
        'Saya terjatuh dan terluka di lutut.',
        '膝 = ひざ (lutut), 怪我 = けが (luka/cedera).',
        'medium',
      ],
      [
        '<u>歯医者</u>で <u>虫歯</u>を 治して もらいました。',
        ['はいしゃ・むしば', 'しいしゃ・むしば', 'はいしゃ・ちゅうば', 'はいじゃ・むしば'],
        0,
        '歯医者で虫歯を治してもらいました。',
        'Saya mengobati gigi berlubang di dokter gigi.',
        '歯医者 = はいしゃ (dokter gigi), 虫歯 = むしば (gigi berlubang).',
        'easy',
      ],
      [
        '今日は <u>寝坊</u>して しまって、急いで 着替えました。',
        ['ねぼう', 'しんぼう', 'ねぼ', 'ねるぼう'],
        0,
        '今日は寝坊してしまって、急いで着替えました。',
        'Hari ini saya bangun kesiangan, lalu bergegas berganti pakaian.',
        '寝坊 = ねぼう (bangun kesiangan).',
        'easy',
      ],
    ],
    grammar: [
      [
        '頭痛が ひどい ときは、＿＿＿ ほうがいいです。',
        ['無理をしない', '無理をしないて', '無理をせずた', '無理をする'],
        0,
        '頭痛がひどいときは、無理をしないほうがいいです。',
        'Saat sakit kepala parah, sebaiknya jangan memaksakan diri.',
        'Saran negatif menggunakan bentuk [V-ない] + ほうがいいです.',
        'easy',
      ],
      [
        '毎日 散歩する ように なってから、健康に ＿＿＿。',
        ['なりました', 'しました', 'おきました', 'しまいました'],
        0,
        '毎日散歩するようになってから、健康になりました。',
        'Sejak mulai berjalan santai setiap hari, saya menjadi sehat.',
        'Kata sifat な + になる menyatakan perubahan kondisi (健康になりました).',
        'easy',
      ],
      [
        '祖父は 来週 病院を ＿＿＿ 予定です。',
        ['退院する', '退院して', '退院した', '退院します'],
        0,
        '祖父は来週病院を退院する予定です。',
        'Kakek dijadwalkan keluar dari rumah sakit minggu depan.',
        'Pola jadwal: [V-kamus] + 予定です.',
        'medium',
      ],
    ],
    arrange: [
      [
        'Karena tubuh terasa lemas, saya akan beristirahat sejenak.',
        ['体が', 'だるいので、', '少し', '休憩します。'],
        '体がだるいので (karena badan lemas) + 少し休憩します (istirahat sejenak).',
        'easy',
      ],
      [
        'Dokter memeriksa tenggorokan saya dan memberi suntikan.',
        ['医者が', '喉を', '診察して、', '注射をしました。'],
        '喉を診察して (memeriksa tenggorokan) + 注射をしました (memberi suntikan).',
        'medium',
      ],
    ],
    dialog: [
      {
        title: 'Menjenguk Teman yang Sakit',
        level: 'medium',
        lines: [
          {
            speaker: 'A',
            jp: '具合はどうですか。___1___に来ましたよ。',
            id: 'Bagaimana kondisimu? Saya datang untuk menjenguk lho.',
          },
          {
            speaker: 'B',
            jp: 'わざわざありがとう。熱も下がって、ずいぶん___2___。',
            id: 'Terima kasih sudah repot-repot. Demam juga sudah turun, sudah jauh membaik.',
          },
          {
            speaker: 'A',
            jp: 'よかった！___3___しないで、ゆっくり休んでね。',
            id: 'Syukurlah! Jangan memaksakan diri, istirahatlah dengan tenang ya.',
          },
        ],
        answers: ['お見舞い', '治りました', '無理'],
        distractors: ['火傷', '寝坊'],
        exp: 'Melatih お見舞い (menjenguk orang sakit), 治る (sembuh), dan 無理しない (tidak memaksakan diri).',
      },
    ],
    reading: [
      {
        title: 'Menjaga Kesehatan di Musim Dingin',
        titleJp: '冬の健康管理',
        level: 'medium',
        paragraphs: [
          {
            jp: '冬になると、風邪をひいたり咳が出たりする人が増えます。外に出るときは、手袋やマフラーをして体を冷やさないようにすることが大事です。',
            id: 'Saat musim dingin tiba, orang yang masuk angin atau batuk bertambah. Saat keluar rumah, penting untuk memakai sarung tangan dan syal agar tubuh tidak kedinginan.',
          },
          {
            jp: 'また、毎日よく眠って、軽い運動を続けると体調が良くなります。もし具合が悪くなったら、無理をしないで早めに病院で診察を受けましょう。',
            id: 'Selain itu, tidur nyenyak setiap hari dan rutin berolahraga ringan membuat kondisi tubuh membaik. Jika merasa tidak enak badan, jangan memaksakan diri dan segera periksa ke dokter.',
          },
        ],
        questions: [
          {
            questionJp: '冬に外へ出るとき、何をするのが大事だと言っていますか。',
            questionId: 'Apa yang dikatakan penting saat keluar rumah di musim dingin?',
            options: [
              '手袋やマフラーをして体を冷やさないこと',
              '毎日薬局へ行くこと',
              'パジャマのまま散歩すること',
              '冷たい水をたくさん飲むこと',
            ],
            optionsId: [
              'Memakai sarung tangan dan syal agar tubuh tidak kedinginan',
              'Pergi ke apotek setiap hari',
              'Jalan-jalan dengan piyama',
              'Minum banyak air dingin',
            ],
            answerIdx: 0,
            exp: 'Paragraf 1: 手袋やマフラーをして体を冷やさないようにすることが大事です.',
          },
          {
            questionJp: '体調を良くするために何がいいと書いてありますか。',
            questionId: 'Apa yang tertulis baik untuk meningkatkan kondisi fisik?',
            options: [
              'よく眠って、軽い運動を続けること',
              '毎日残業すること',
              '寝坊すること',
              '甘いものを食べること',
            ],
            optionsId: [
              'Tidur nyenyak dan rutin berolahraga ringan',
              'Lembur setiap hari',
              'Bangun kesiangan',
              'Makan makanan manis',
            ],
            answerIdx: 0,
            exp: 'Paragraf 2: 毎日よく眠って、軽い運動を続けると体調が良くなります.',
          },
          {
            questionJp: '具合が悪くなったらどうしたほうがいいですか。',
            questionId: 'Sebaiknya bagaimana jika kondisi badan memburuk?',
            options: [
              '無理をしないで早めに診察を受ける',
              '誰にも言わないで我慢する',
              'すぐに入院の準備をする',
              '美容院へ行って休む',
            ],
            optionsId: [
              'Jangan memaksakan diri dan segera periksa ke dokter',
              'Menahan diri tanpa memberi tahu siapa pun',
              'Langsung menyiapkan rawat inap',
              'Pergi ke salon untuk istirahat',
            ],
            answerIdx: 0,
            exp: 'Kalimat terakhir: 無理をしないで早めに病院で診察を受けましょう.',
          },
        ],
      },
    ],
  },

  'n4-unit-4': {
    furigana: [
      [
        '<u>親戚</u>の 結婚式に <u>招待</u>されました。',
        ['しんせき・しょうたい', 'おやせき・しょうたい', 'しんせき・じょうたい', 'しんぜき・しょうたい'],
        0,
        '親戚の結婚式に招待されました。',
        'Saya diundang ke pesta pernikahan kerabat.',
        '親戚 = しんせき (kerabat), 招待 = しょうたい (undangan).',
        'medium',
      ],
      [
        '古い 写真を 見て、とても <u>懐かしい</u> 気持ちに なりました。',
        ['なつかしい', 'はずかしい', 'さびしい', 'うらやましい'],
        0,
        '古い写真を見て、とても懐かしい気持ちになりました。',
        'Melihat foto lama, saya merasakan perasaan nostalgia.',
        '懐かしい dibaca なつかしい (nostalgia/rindu kenangan lama).',
        'medium',
      ],
      [
        '約束を 破って しまった ので、友達に <u>謝りました</u>。',
        ['あやまりました', 'しかりました', 'ことわりました', 'よろこびました'],
        0,
        '約束を破ってしまったので、友達に謝りました。',
        'Karena melanggar janji, saya meminta maaf kepada teman.',
        '謝る dibaca あやまる (meminta maaf).',
        'easy',
      ],
      [
        '試験の 前に とても <u>緊張</u>して います。',
        ['きんちょう', 'しんぱい', 'あんしん', 'きもち'],
        0,
        '試験の前にとても緊張しています。',
        'Saya sangat gugup sebelum ujian.',
        '緊張 dibaca きんちょう (gugup/tegang).',
        'easy',
      ],
    ],
    grammar: [
      [
        'スピーチが 上手だった ので、先生に ＿＿＿。',
        ['褒められました', '褒めました', '叱りました', '怒らせました'],
        0,
        'スピーチが上手だったので、先生に褒められました。',
        'Karena pidato saya bagus, saya dipuji oleh guru.',
        'Bentuk pasif lampau dari 褒める adalah 褒められました.',
        'medium',
      ],
      [
        '子供が 無事に 帰って きて、本当に ＿＿＿ しました。',
        ['安心', '心配', '緊張', 'がっかり'],
        0,
        '子供が無事に帰ってきて、本当に安心しました。',
        'Anak saya pulang dengan selamat, saya benar-benar merasa lega.',
        '安心する berarti merasa lega / tenang.',
        'easy',
      ],
      [
        '友達に 映画に ＿＿＿ が、用事が あって 断りました。',
        ['誘われました', '誘いました', '祈りました', '信じました'],
        0,
        '友達に映画に誘われましたが、用事があって断りました。',
        'Saya diajak menonton film oleh teman, tapi karena ada urusan saya menolak.',
        'Bentuk pasif 誘われる (diajak) cocok dengan konteks 断りました (menolak).',
        'medium',
      ],
    ],
    arrange: [
      [
        'Anak perempuan saya sangat mirip dengan ibunya.',
        ['娘は', '妻に', 'とても', '似ています。'],
        'Pola kemiripan: [A]は[B]に似ている (mirip dengan B).',
        'easy',
      ],
      [
        'Saya menantikan untuk bertemu kerabat setelah sekian lama.',
        ['久しぶりに', '親戚に', '会うのが', '楽しみです。'],
        '久しぶりに (sudah lama) + 会うのが楽しみです (menantikan bertemu).',
        'medium',
      ],
    ],
    dialog: [
      {
        title: 'Mengundang Teman ke Pesta Ulang Tahun',
        level: 'easy',
        lines: [
          {
            speaker: 'A',
            jp: '今度の日曜日、妹の誕生日を___1___つもりなんですが、よかったら来ませんか。',
            id: 'Hari Minggu nanti kami berencana merayakan ulang tahun adik perempuan, kalau berkenan maukah datang?',
          },
          {
            speaker: 'B',
            jp: 'えっ、___2___くれてありがとう！ぜひ行きます。',
            id: 'Eh, terima kasih sudah mengundang! Saya pasti datang.',
          },
          {
            speaker: 'A',
            jp: '妹もきっと___3___と思います。',
            id: 'Adik saya juga pasti akan sangat senang.',
          },
        ],
        answers: ['お祝いする', '招待して', '喜ぶ'],
        distractors: ['離婚する', '叱る'],
        exp: 'Melatih お祝いする (merayakan), 招待する (mengundang), dan 喜ぶ (bergembira).',
      },
    ],
    reading: [
      {
        title: 'Kenangan Bersama Kakek dan Nenek',
        titleJp: '祖父と祖母の思い出',
        level: 'medium',
        paragraphs: [
          {
            jp: '私がまだ幼いころ、夏休みになるといつも祖父と祖母の家へ遊びに行きました。従兄弟たちと一緒に庭で遊んだり、近所の友達と笑ったりしたことは、今でも大切な思い出です。',
            id: 'Saat saya masih kecil, setiap libur musim panas saya selalu pergi bermain ke rumah kakek dan nenek. Bermain di halaman bersama para sepupu dan tertawa dengan teman tetangga hingga kini menjadi kenangan berharga.',
          },
          {
            jp: '先月、久しぶりに親戚みんなで集まって、祖父の誕生日をお祝いしました。祖父はとても喜んでくれて、私も本当にうれしかったです。',
            id: 'Bulan lalu, setelah sekian lama seluruh kerabat berkumpul untuk merayakan ulang tahun kakek. Kakek sangat bergembira, dan saya pun sungguh bahagia.',
          },
        ],
        questions: [
          {
            questionJp: '「私」は幼いころ、夏休みにどこへ行きましたか。',
            questionId: 'Ke mana penulis pergi saat libur musim panas ketika masih kecil?',
            options: [
              '祖父と祖母の家',
              '海外の大学',
              '会社の事務所',
              '病院のお見舞い',
            ],
            optionsId: [
              'Rumah kakek dan nenek',
              'Universitas luar negeri',
              'Kantor perusahaan',
              'Menjenguk di rumah sakit',
            ],
            answerIdx: 0,
            exp: 'Paragraf 1: 夏休みになるといつも祖父と祖母の家へ遊びに行きました.',
          },
          {
            questionJp: '先月、親戚みんなで何をしましたか。',
            questionId: 'Bulan lalu, apa yang dilakukan bersama seluruh kerabat?',
            options: [
              '祖父の誕生日をお祝いした',
              '引っ越しの手伝いをした',
              '温泉旅行を断った',
              '新しい家を買った',
            ],
            optionsId: [
              'Merayakan ulang tahun kakek',
              'Membantu pindahan',
              'Menolak wisata onsen',
              'Membeli rumah baru',
            ],
            answerIdx: 0,
            exp: 'Paragraf 2: 親戚みんなで集まって、祖父の誕生日をお祝いしました.',
          },
          {
            questionJp: '祖父の様子はどうでしたか。',
            questionId: 'Bagaimana reaksi kakek?',
            options: ['とても喜んだ', 'がっかりした', '緊張していた', '怒っていた'],
            optionsId: ['Sangat bergembira', 'Kecewa', 'Gugup', 'Marah'],
            answerIdx: 0,
            exp: 'Kalimat terakhir: 祖父はとても喜んでくれて.',
          },
        ],
      },
    ],
  },

  'n4-unit-5': {
    furigana: [
      [
        'レポートの <u>締め切り</u>は 金曜日です。',
        ['しめきり', 'きめきり', 'とめきり', 'しまきり'],
        0,
        'レポートの締め切りは金曜日です。',
        'Tenggat waktu (deadline) laporan adalah hari Jumat.',
        '締め切り dibaca しめきり (tenggat waktu / deadline).',
        'medium',
      ],
      [
        '今週は 毎日 <u>残業</u>して います。',
        ['ざんぎょう', 'のこぎょう', 'さんぎょう', 'ざんごう'],
        0,
        '今週は毎日残業しています。',
        'Minggu ini saya lembur setiap hari.',
        '残業 dibaca ざんぎょう (lembur kerja).',
        'easy',
      ],
      [
        '<u>同僚</u>と <u>会議室</u>で 計画を 話しました。',
        ['どうりょう・かいぎしつ', 'どりょう・かいぎしつ', 'どうりょう・かいきしつ', 'とうりょう・かいぎしつ'],
        0,
        '同僚と会議室で計画を話しました。',
        'Saya membicarakan rencana dengan rekan kerja di ruang rapat.',
        '同僚 = どうりょう (rekan kerja), 会議室 = かいぎしつ (ruang rapat).',
        'medium',
      ],
      [
        '<u>一生懸命</u> 練習すれば、きっと <u>成功</u>します。',
        ['いっしょうけんめい・せいこう', 'いっせけんめい・せいこう', 'いっしょうけんめい・せいごう', 'いちしょうけんめい・せいこう'],
        0,
        '一生懸命練習すれば、きっと成功します。',
        'Jika berlatih dengan sungguh-sungguh, pasti akan berhasil.',
        '一生懸命 = いっしょうけんめい (sungguh-sungguh), 成功 = せいこう (berhasil).',
        'hard',
      ],
    ],
    grammar: [
      [
        '電車の 時間に ＿＿＿ ように、早く 家を 出ました。',
        ['間に合う', '間に合って', '間に合った', '間に合います'],
        0,
        '電車の時間に間に合うように、早く家を出ました。',
        'Saya berangkat lebih awal agar sempat mengejar kereta.',
        'Pola tujuan [V-kamus/potensial] + ように berarti "agar ...".',
        'medium',
      ],
      [
        '明日の 会議に ＿＿＿ 人は、受付で 名前を 書いて ください。',
        ['出席する', '出席して', '出席し', '出席します'],
        0,
        '明日の会議に出席する人は、受付で名前を書いてください。',
        'Orang yang hadir di rapat besok, silakan tulis nama di resepsionis.',
        'Modifikasi kata benda (人) menggunakan bentuk biasa (出席する人).',
        'easy',
      ],
      [
        '先輩は 仕事が ＿＿＿ ので、みんなから 信頼されて います。',
        ['真面目な', '真面目だ', '真面目に', '真面目の'],
        0,
        '先輩は仕事が真面目なので、みんなから信頼されています。',
        'Karena senior serius dalam bekerja, beliau dipercaya semua orang.',
        'Kata sifat な sebelum ので memerlukan な (真面目なので).',
        'easy',
      ],
    ],
    arrange: [
      [
        'Kepala bagian akan dinas luar kota ke Osaka minggu depan.',
        ['部長は', '来週', '大阪へ', '出張する予定です。'],
        '部長は (Kepala bagian) + 来週大阪へ出張する予定です (dijadwalkan dinas ke Osaka minggu depan).',
        'easy',
      ],
      [
        'Pengalaman ini pasti akan berguna bagi pekerjaan di masa depan.',
        ['この経験は', 'きっと', '仕事の', '役に立ちます。'],
        'Ungkapan 役に立つ memakai partikel の (仕事の役に立つ = berguna bagi pekerjaan).',
        'medium',
      ],
    ],
    dialog: [
      {
        title: 'Menyiapkan Laporan untuk Atasan',
        level: 'medium',
        lines: [
          {
            speaker: 'A',
            jp: '田中さん、会議の___1___はもうできましたか。',
            id: 'Pak Tanaka, apakah materi rapatnya sudah selesai?',
          },
          {
            speaker: 'B',
            jp: 'すみません、今作っています。___2___までには必ず___3___。',
            id: 'Maaf, sedang saya buat sekarang. Sebelum tenggat waktu pasti akan saya usahakan tepat waktu.',
          },
          {
            speaker: 'A',
            jp: 'わかりました。できたら上司に報告してくださいね。',
            id: 'Baik. Kalau sudah selesai, tolong laporkan ke atasan ya.',
          },
        ],
        answers: ['資料', '締め切り', '間に合わせます'],
        distractors: ['ボーナス', '欠席します'],
        exp: 'Melatih 資料 (materi/dokumen), 締め切り (deadline), dan 間に合わせる (mengusahakan tepat waktu).',
      },
    ],
    reading: [
      {
        title: 'Proyek Baru di Kantor',
        titleJp: '会社の新しいプロジェクト',
        level: 'medium',
        paragraphs: [
          {
            jp: '今月から、私は同僚と一緒に新しい仕事の計画を進めています。課長はとても厳しいですが、いつも丁寧に方法や目標を教えてくれるので、とても勉強になります。',
            id: 'Mulai bulan ini, saya menjalankan rencana kerja baru bersama rekan kerja. Kepala seksi sangat tegas, tetapi selalu mengajarkan metode dan target dengan teliti, sehingga sangat bermanfaat sebagai pembelajaran.',
          },
          {
            jp: '昨日は締め切りに間に合わせるために少し残業しましたが、無事レポートを書き終えました。来週の会議で発表するのが楽しみです。',
            id: 'Kemarin saya lembur sedikit agar tepat waktu mengejar deadline, dan berhasil menyelesaikan penulisan laporan. Saya menantikan presentasi di rapat minggu depan.',
          },
        ],
        questions: [
          {
            questionJp: '課長はどんな人だと書いてありますか。',
            questionId: 'Seperti apa sosok kepala seksi menurut teks?',
            options: [
              '厳しいが、丁寧に教えてくれる人',
              'いつも会議を欠席する人',
              '優しくて何も言わない人',
              '残業が嫌いな人',
            ],
            optionsId: [
              'Tegas, tetapi mengajarkan dengan teliti',
              'Orang yang selalu absen rapat',
              'Baik hati dan tidak pernah berkata apa-apa',
              'Orang yang benci lembur',
            ],
            answerIdx: 0,
            exp: 'Paragraf 1: 課長はとても厳しいですが、いつも丁寧に方法や目標を教えてくれる.',
          },
          {
            questionJp: 'どうして昨日残業しましたか。',
            questionId: 'Mengapa kemarin ia lembur?',
            options: [
              '締め切りに間に合わせるため',
              '給料を増やすため',
              '出張の準備をするため',
              '同僚と話すため',
            ],
            optionsId: [
              'Agar sempat mengejar tenggat waktu (deadline)',
              'Untuk menambah gaji',
              'Untuk persiapan dinas luar kota',
              'Untuk mengobrol dengan rekan kerja',
            ],
            answerIdx: 0,
            exp: 'Paragraf 2: 締め切りに間に合わせるために少し残業しました.',
          },
          {
            questionJp: '来週の会議で何をしますか。',
            questionId: 'Apa yang akan dilakukan di rapat minggu depan?',
            options: [
              '発表する',
              '出張する',
              'アルバイトを始める',
              '会社をやめる',
            ],
            optionsId: [
              'Melakukan presentasi',
              'Pergi dinas luar kota',
              'Memulai kerja paruh waktu',
              'Berhenti kerja',
            ],
            answerIdx: 0,
            exp: 'Kalimat terakhir: 来週の会議で発表するのが楽しみです.',
          },
        ],
      },
    ],
  },

  'n4-unit-6': {
    furigana: [
      [
        '部長、お茶を <u>召し上がって</u> ください。',
        ['めしあがって', 'よびあがって', 'たべあがって', 'みしあがって'],
        0,
        '部長、お茶を召し上がってください。',
        'Pak Kepala Bagian, silakan menikmati tehnya.',
        '召し上がる (めしあがる) adalah bentuk Sonkeigo dari 食べる / 飲む.',
        'medium',
      ],
      [
        '資料を <u>拝見</u>しました。',
        ['はいけん', 'ばいけん', 'はいきん', 'おがみけん'],
        0,
        '資料を拝見しました。',
        'Saya sudah melihat (membaca) dokumennya (sopan merendah).',
        '拝見する (はいけんする) adalah bentuk Kenjougo dari 見る.',
        'hard',
      ],
      [
        'あした 社長の ところへ <u>伺います</u>。',
        ['うかがいます', 'まいます', 'もうします', 'ぞんじます'],
        0,
        'あした社長のところへ伺います。',
        'Besok saya akan berkunjung ke tempat Pak Direktur (Kenjougo).',
        '伺う (うかがう) adalah Kenjougo untuk 行く/訪問する (berkunjung) dan 聞く (bertanya).',
        'hard',
      ],
      [
        '<u>丁寧</u>に <u>案内</u>して くださり、ありがとう ございます。',
        ['ていねい・あんない', 'でいねい・あんない', 'ていねい・あない', 'てねい・あんない'],
        0,
        '丁寧に案内してくださり、ありがとうございます。',
        'Terima kasih telah memandu dengan sopan.',
        '丁寧 = ていねい (sopan/teliti), 案内 = あんない (memandu).',
        'medium',
      ],
    ],
    grammar: [
      [
        '田中と ＿＿＿。どうぞ よろしく お願いいたします。',
        ['申します', 'おっしゃいます', 'いらっしゃいます', 'なさいます'],
        0,
        '田中と申します。どうぞよろしくお願いいたします。',
        'Nama saya Tanaka. Mohon kerja samanya.',
        'Untuk memperkenalkan nama sendiri secara sopan (Kenjougo), gunakan 申します.',
        'easy',
      ],
      [
        '社長は もう 会議室に ＿＿＿ か。',
        ['いらっしゃいます', 'おります', 'まいります', 'いたします'],
        0,
        '社長はもう会議室にいらっしゃいますか。',
        'Apakah Pak Direktur sudah ada di ruang rapat?',
        'Untuk menanyakan keberadaan atasan (Sonkeigo), gunakan いらっしゃいます.',
        'easy',
      ],
      [
        'こちらの パンフレットを ＿＿＿ に なって ください。',
        ['ご覧', '拝見', 'ご存知', 'お目'],
        0,
        'こちらのパンフレットをご覧になってください。',
        'Silakan melihat pamflet ini (Sonkeigo).',
        'Sonkeigo dari 見る adalah ご覧になる (ごらんになる).',
        'medium',
      ],
    ],
    arrange: [
      [
        'Tolong sampaikan kepada Pak Kepala Seksi bahwa saya akan menelepon lagi.',
        ['後でまた', '電話すると', '課長に', '伝えていただけますか。'],
        'Kutipan と + 伝えていただけますか (bolehkah tolong sampaikan).',
        'hard',
      ],
      [
        'Saya senang bisa bertemu dengan Anda hari ini (Kenjougo).',
        ['今日は', 'お目に', 'かかれて', 'うれしいです。'],
        'お目にかかる (bertemu secara merendah) → bentuk potensial て: お目にかかれて.',
        'hard',
      ],
    ],
    dialog: [
      {
        title: 'Menerima Tamu Perusahaan dengan Keigo',
        level: 'hard',
        lines: [
          {
            speaker: 'A',
            jp: 'いらっしゃいませ。お名前を___1___よろしいでしょうか。',
            id: 'Selamat datang. Bolehkah saya menanyakan nama Anda?',
          },
          {
            speaker: 'B',
            jp: 'さくら会社の佐藤と___2___。山田部長とお約束があるのですが。',
            id: 'Saya Sato dari Perusahaan Sakura. Saya ada janji dengan Kepala Bagian Yamada.',
          },
          {
            speaker: 'A',
            jp: '少々お待ちください。ただいま確認___3___。',
            id: 'Mohon tunggu sebentar. Akan segera saya konfirmasi.',
          },
        ],
        answers: ['伺っても', '申します', 'いたします'],
        distractors: ['召し上がっても', 'おっしゃいます'],
        exp: 'Melatih Kenjougo resepsionis: 伺う (bertanya), 申す (bernama), dan いたす (melakukan).',
      },
    ],
    reading: [
      {
        title: 'Etika dan Bahasa Sopan di Jepang',
        titleJp: '日本のマナーと敬語',
        level: 'hard',
        paragraphs: [
          {
            jp: '日本の会社では、お客様や上司に対して丁寧な言葉を使うことがとても大事です。例えば、相手の行動には「いらっしゃる」「おっしゃる」などの尊敬語を使い、自分の行動には「参る」「申す」「拝見する」などの謙譲語を使います。',
            id: 'Di perusahaan Jepang, menggunakan bahasa yang sopan terhadap pelanggan dan atasan sangatlah penting. Misalnya, untuk tindakan lawan bicara digunakan Sonkeigo seperti いらっしゃる dan おっしゃる, sedangkan untuk tindakan sendiri digunakan Kenjougo seperti 参る, 申す, dan 拝見する.',
          },
          {
            jp: '最初は少し複雑ですが、毎日の挨拶や連絡の中で少しずつ練習すれば、自然に使えるようになります。相手の都合を考えて行動することも大切なマナーです。',
            id: 'Awalnya memang agak rumit, tetapi jika dilatih sedikit demi sedikit dalam salam dan komunikasi harian, kita akan bisa menggunakannya secara alami. Mempertimbangkan kelonggaran waktu lawan bicara juga merupakan tata krama yang penting.',
          },
        ],
        questions: [
          {
            questionJp: '自分の行動を表すときに使う言葉はどれですか。',
            questionId: 'Manakah ungkapan yang digunakan untuk tindakan diri sendiri?',
            options: [
              '参る・申す・拝見する',
              'いらっしゃる・おっしゃる',
              '召し上がる・ご覧になる',
              'なさる・くださる',
            ],
            optionsId: [
              '参る・申す・拝見する (Kenjougo)',
              'いらっしゃる・おっしゃる (Sonkeigo)',
              '召し上がる・ご覧になる (Sonkeigo)',
              'なさる・くださる (Sonkeigo)',
            ],
            answerIdx: 0,
            exp: 'Paragraf 1: 自分の行動には「参る」「申す」「拝見する」などの謙譲語を使います.',
          },
          {
            questionJp: '敬語が自然に使えるようになるにはどうすればいいですか。',
            questionId: 'Bagaimana agar bisa menggunakan Keigo secara alami?',
            options: [
              '毎日の挨拶や連絡の中で少しずつ練習する',
              '誰とも話さないようにする',
              '本を一回だけ読む',
              '友達にだけ敬語を使う',
            ],
            optionsId: [
              'Berlatih sedikit demi sedikit dalam salam dan komunikasi harian',
              'Tidak berbicara dengan siapa pun',
              'Membaca buku satu kali saja',
              'Hanya memakai keigo kepada teman',
            ],
            answerIdx: 0,
            exp: 'Paragraf 2: 毎日の挨拶や連絡の中で少しずつ練習すれば、自然に使えるようになります.',
          },
          {
            questionJp: '言葉のほかに、どんなことが大切なマナーだと書いてありますか。',
            questionId: 'Selain bahasa, hal apa lagi yang tertulis sebagai tata krama penting?',
            options: [
              '相手の都合を考えて行動すること',
              '毎日お礼のプレゼントを買うこと',
              '約束をすぐ変えること',
              '大きな声で話すこと',
            ],
            optionsId: [
              'Bertindak dengan mempertimbangkan kelonggaran waktu lawan bicara',
              'Membeli hadiah terima kasih setiap hari',
              'Segera mengubah janji',
              'Berbicara dengan suara keras',
            ],
            answerIdx: 0,
            exp: 'Kalimat terakhir: 相手の都合を考えて行動することも大切なマナーです.',
          },
        ],
      },
    ],
  },
};
