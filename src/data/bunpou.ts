export interface BunpouExample {
  jp: string;
  romaji: string;
  id: string;
}

export interface BunpouItem {
  id: string;
  pattern: string;
  title: string;
  desc: string;
  examples: BunpouExample[];
}

export interface BunpouGroup {
  id: string;
  title: string;
  shortTitle: string;
  items: BunpouItem[];
}

export interface BunpouEntry extends BunpouItem {
  groupId: string;
  groupTitle: string;
}

export const BUNPOU_GROUPS: BunpouGroup[] = [
  {
    id: 'partikel',
    title: '1. Partikel Dasar (助詞)',
    shortTitle: '1. Partikel Dasar',
    items: [
      {
        id: 'bp-1-1',
        pattern: 'は (wa)',
        title: 'Penanda Topik Kalimat',
        desc: 'Penanda topik kalimat yang sedang dibicarakan (huruf は dibaca "wa" saat berfungsi sebagai partikel).',
        examples: [
          { jp: '私は学生です。', romaji: 'Watashi wa gakusei desu.', id: 'Saya adalah pelajar.' }
        ]
      },
      {
        id: 'bp-1-2',
        pattern: 'が (ga)',
        title: 'Penanda Subjek & Objek Suka/Bisa',
        desc: 'Penanda subjek, penekanan informasi baru, atau objek kata sifat/kata kerja tertentu (seperti suka, bisa, ada).',
        examples: [
          { jp: '猫が好きです。', romaji: 'Neko ga suki desu.', id: 'Saya suka kucing.' }
        ]
      },
      {
        id: 'bp-1-3',
        pattern: 'を (o)',
        title: 'Penanda Objek Langsung',
        desc: 'Penanda objek langsung yang dikenai tindakan oleh kata kerja.',
        examples: [
          { jp: 'パンを食べます。', romaji: 'Pan o tabemasu.', id: 'Makan roti.' }
        ]
      },
      {
        id: 'bp-1-4',
        pattern: 'に (ni)',
        title: 'Penanda Waktu Spesifik, Tujuan & Keberadaan',
        desc: 'Penanda waktu spesifik (jam/hari/tanggal), tujuan perpindahan, lokasi keberadaan, atau penerima.',
        examples: [
          { jp: '7時に起きます。', romaji: 'Shichi-ji ni okimasu.', id: 'Bangun jam 7.' },
          { jp: '学校に行きます。', romaji: 'Gakkou ni ikimasu.', id: 'Pergi ke sekolah.' }
        ]
      },
      {
        id: 'bp-1-5',
        pattern: 'で (de)',
        title: 'Penanda Tempat Aktivitas, Alat & Cara',
        desc: 'Penanda tempat berlangsungnya suatu aktivitas, alat yang digunakan, atau sarana/cara.',
        examples: [
          { jp: '図書館で勉強します。', romaji: 'Toshokan de benkyou shimasu.', id: 'Belajar di perpustakaan.' },
          { jp: 'バスで行きます。', romaji: 'Basu de ikimasu.', id: 'Pergi naik bus.' }
        ]
      },
      {
        id: 'bp-1-6',
        pattern: 'へ (e)',
        title: 'Penanda Arah Tujuan',
        desc: 'Penanda arah tujuan pergerakan (huruf へ dibaca "e" saat berfungsi sebagai partikel).',
        examples: [
          { jp: '日本へ行きます。', romaji: 'Nihon e ikimasu.', id: 'Pergi ke arah/ke Jepang.' }
        ]
      },
      {
        id: 'bp-1-7',
        pattern: 'の (no)',
        title: 'Penanda Kepemilikan & Penghubung Kata Benda',
        desc: 'Penanda kepemilikan atau penghubung dua kata benda (Benda 1 menerangkan Benda 2).',
        examples: [
          { jp: '私の本。', romaji: 'Watashi no hon.', id: 'Buku saya.' }
        ]
      },
      {
        id: 'bp-1-8',
        pattern: 'も (mo)',
        title: 'Partikel "Juga"',
        desc: 'Menyatakan kesamaan hal atau tindakan ("Juga"), menggantikan partikel は, が, atau を.',
        examples: [
          { jp: '私も行きます。', romaji: 'Watashi mo ikimasu.', id: 'Saya juga pergi.' }
        ]
      },
      {
        id: 'bp-1-9',
        pattern: 'と (to)',
        title: 'Partikel "Dan" / "Bersama"',
        desc: 'Menghubungkan kata benda secara lengkap ("dan"), atau menyatakan partner melakukan aktivitas ("bersama/dengan").',
        examples: [
          { jp: '友達と話します。', romaji: 'Tomodachi to hanashimasu.', id: 'Berbicara dengan teman.' }
        ]
      },
      {
        id: 'bp-1-10',
        pattern: 'や (ya) ... など (nado)',
        title: 'Partikel "Dan Lain-lain"',
        desc: 'Menyebutkan beberapa contoh secara tidak menyeluruh ("... dan ..., dan lain-lain").',
        examples: [
          { jp: 'りんごやみかんなど。', romaji: 'Ringo ya mikan nado.', id: 'Apel, jeruk, dll.' }
        ]
      },
      {
        id: 'bp-1-11',
        pattern: 'か (ka)',
        title: 'Penanda Tanya & Pilihan "Atau"',
        desc: 'Diletakkan di akhir kalimat sebagai penanda tanya, atau di antara dua kata benda untuk menyatakan pilihan ("atau").',
        examples: [
          { jp: 'コーヒーかお茶。', romaji: 'Koohii ka ocha.', id: 'Kopi atau teh.' }
        ]
      },
      {
        id: 'bp-1-12',
        pattern: 'から (kara) ～ まで (made)',
        title: 'Rentang "Dari ... Sampai ..."',
        desc: 'Menunjukkan titik awal (から = dari) hingga titik akhir (まで = sampai) untuk waktu maupun tempat.',
        examples: [
          { jp: '9時から5時まで。', romaji: 'Ku-ji kara go-ji made.', id: 'Dari jam 9 sampai jam 5.' }
        ]
      },
      {
        id: 'bp-1-13',
        pattern: 'ね (ne)',
        title: 'Partikel Akhir Penegas ("Ya Kan?")',
        desc: 'Diletakkan di akhir kalimat untuk meminta persetujuan atau konfirmasi perasaan lawan bicara ("ya kan?", "kan").',
        examples: [
          { jp: '暑いですね。', romaji: 'Atsui desu ne.', id: 'Panas ya.' }
        ]
      },
      {
        id: 'bp-1-14',
        pattern: 'よ (yo)',
        title: 'Partikel Akhir Pemberi Informasi ("Lho")',
        desc: 'Diletakkan di akhir kalimat untuk memberi tahu informasi baru atau menekankan pendapat kepada lawan bicara ("lho").',
        examples: [
          { jp: '美味しいですよ。', romaji: 'Oishii desu yo.', id: 'Enak lho.' }
        ]
      },
      {
        id: 'bp-1-15',
        pattern: 'だけ (dake)',
        title: 'Partikel Pembatas ("Hanya")',
        desc: 'Menyatakan batasan jumlah atau ruang lingkup ("Hanya / cuma").',
        examples: [
          { jp: '水だけ飲みます。', romaji: 'Mizu dake nomimasu.', id: 'Hanya minum air.' }
        ]
      }
    ]
  },
  {
    id: 'dasar',
    title: '2. Kalimat Dasar, Kata Tunjuk & Keberadaan',
    shortTitle: '2. Kalimat Dasar & Keberadaan',
    items: [
      {
        id: 'bp-2-1',
        pattern: 'A は B です / じゃありません',
        title: 'Kalimat Nominal Positif & Negatif',
        desc: 'Menyatakan "A adalah B" (です) atau "A bukan B" (じゃありません / ではありません) dalam bentuk sopan masa kini.',
        examples: [
          { jp: 'これは本じゃありません。', romaji: 'Kore wa hon ja arimasen.', id: 'Ini bukan buku.' }
        ]
      },
      {
        id: 'bp-2-2',
        pattern: 'A は B でした / じゃありませんでした',
        title: 'Kalimat Nominal Bentuk Lampau',
        desc: 'Bentuk lampau sopan dari です (menjadi でした) dan じゃありません (menjadi じゃありませんでした).',
        examples: [
          { jp: '昨日は休みでした。', romaji: 'Kinou wa yasumi deshita.', id: 'Kemarin libur.' }
        ]
      },
      {
        id: 'bp-2-3',
        pattern: 'これ・それ・あれ・どれ',
        title: 'Kata Tunjuk Benda (Berdiri Sendiri)',
        desc: 'これ (ini, dekat pembicara), それ (itu, dekat lawan bicara), あれ (itu, jauh dari keduanya), どれ (yang mana).',
        examples: [
          { jp: 'それは何ですか。', romaji: 'Sore wa nan desu ka.', id: 'Itu apa?' }
        ]
      },
      {
        id: 'bp-2-4',
        pattern: 'この・その・あの・どの (+ Kata Benda)',
        title: 'Kata Tunjuk Penjelas Kata Benda',
        desc: 'Kata tunjuk ini/itu/yang mana yang wajib diikuti langsung oleh kata benda di belakangnya.',
        examples: [
          { jp: 'このかばんは高いです。', romaji: 'Kono kaban wa takai desu.', id: 'Tas ini mahal.' }
        ]
      },
      {
        id: 'bp-2-5',
        pattern: 'ここ・そこ・あそこ・どこ',
        title: 'Kata Tunjuk Tempat',
        desc: 'Menunjukkan lokasi: ここ (di sini), そこ (di situ), あそこ (di sana), どこ (di mana).',
        examples: [
          { jp: 'トイレはどこですか。', romaji: 'Toire wa doko desu ka.', id: 'Toilet di mana?' }
        ]
      },
      {
        id: 'bp-2-6',
        pattern: '～があります / ～がいます',
        title: 'Menyatakan Keberadaan (Ada)',
        desc: 'あります digunakan untuk benda mati atau tumbuhan; います digunakan untuk makhluk hidup (manusia dan hewan).',
        examples: [
          { jp: '机の上に本があります。', romaji: 'Tsukue no ue ni hon ga arimasu.', id: 'Di atas meja ada buku.' }
        ]
      }
    ]
  },
  {
    id: 'teform',
    title: '3. Pola Bentuk て (Te-form)',
    shortTitle: '3. Pola Bentuk て',
    items: [
      {
        id: 'bp-3-1',
        pattern: '～てください',
        title: 'Permintaan / Instruksi Sopan',
        desc: 'Kata kerja bentuk ～て + ください digunakan untuk meminta tolong atau memberi instruksi sopan ("Tolong lakukan ...").',
        examples: [
          { jp: 'ここに書いてください。', romaji: 'Koko ni kaite kudasai.', id: 'Tolong tulis di sini.' }
        ]
      },
      {
        id: 'bp-3-2',
        pattern: '～ています',
        title: 'Sedang Berlangsung / Kondisi Bertahan',
        desc: 'Menyatakan aktivitas yang sedang berlangsung saat ini (continuous) atau kondisi hasil aksi yang masih bertahan.',
        examples: [
          { jp: '今、食べています。', romaji: 'Ima, tabete imasu.', id: 'Sekarang sedang makan.' }
        ]
      },
      {
        id: 'bp-3-3',
        pattern: '～てもいいですか',
        title: 'Meminta Izin ("Bolehkah saya...?")',
        desc: 'Digunakan untuk meminta izin melakukan sesuatu secara sopan ("Bolehkah saya ...?").',
        examples: [
          { jp: '写真を撮ってもいいですか。', romaji: 'Shashin o totte mo ii desu ka.', id: 'Bolehkah saya mengambil foto?' }
        ]
      },
      {
        id: 'bp-3-4',
        pattern: '～てはいけません',
        title: 'Larangan Keras ("Tidak boleh...")',
        desc: 'Digunakan untuk menyatakan aturan atau larangan ("Tidak boleh ...").',
        examples: [
          { jp: 'ここで吸ってはいけません。', romaji: 'Koko de sutte wa ikemasen.', id: 'Tidak boleh merokok di sini.' }
        ]
      },
      {
        id: 'bp-3-5',
        pattern: '～てから',
        title: 'Urutan Aksi ("Setelah melakukan...")',
        desc: 'Menyatakan bahwa aksi kedua dilakukan setelah aksi pertama selesai ("Setelah melakukan ...").',
        examples: [
          { jp: '手を洗ってから食べます。', romaji: 'Te o aratte kara tabemasu.', id: 'Makan setelah mencuci tangan.' }
        ]
      },
      {
        id: 'bp-3-6',
        pattern: '～て、～ (Urutan aksi)',
        title: 'Rangkaian Urutan Aktivitas',
        desc: 'Menghubungkan dua atau lebih kata kerja secara berurutan sesuai kronologi waktu ("Melakukan A, lalu B").',
        examples: [
          { jp: '朝起きて、顔を洗います。', romaji: 'Asa okite, kao o araimasu.', id: 'Bangun pagi, lalu cuci muka.' }
        ]
      },
      {
        id: 'bp-3-7',
        pattern: '～てあげる / ～てもらう / ～てくれる',
        title: 'Memberi & Menerima Bantuan',
        desc: '～てあげる (melakukan untuk orang lain), ～てもらう (menerima kebaikan/bantuan dari orang lain), ～てくれる (orang lain melakukan untuk saya).',
        examples: [
          { jp: '友達に教えてもらいました。', romaji: 'Tomodachi ni oshiete moraimashita.', id: 'Saya diajari oleh teman.' }
        ]
      }
    ]
  },
  {
    id: 'keinginan',
    title: '4. Keinginan, Ajakan, Larangan & Kemampuan',
    shortTitle: '4. Keinginan & Kemampuan',
    items: [
      {
        id: 'bp-4-1',
        pattern: '～たいです',
        title: 'Ingin Melakukan Sesuatu',
        desc: 'Menyatakan keinginan melakukan aktivitas (kata kerja bentuk ます tanpa ます + たいです).',
        examples: [
          { jp: '日本へ行きたいです。', romaji: 'Nihon e ikitai desu.', id: 'Ingin pergi ke Jepang.' }
        ]
      },
      {
        id: 'bp-4-2',
        pattern: '～がほしいです',
        title: 'Menginginkan Suatu Benda',
        desc: 'Menyatakan keinginan memiliki suatu benda (Kata Benda + がほしいです).',
        examples: [
          { jp: '新しい車がほしいです。', romaji: 'Atarashii kuruma ga hoshii desu.', id: 'Ingin mobil baru.' }
        ]
      },
      {
        id: 'bp-4-3',
        pattern: '～ませんか',
        title: 'Mengajak dengan Sopan ("Maukah...?")',
        desc: 'Bentuk negatif tanya dari ～ます yang dipakai untuk mengajak lawan bicara dengan sopan.',
        examples: [
          { jp: '一緒に食べませんか。', romaji: 'Issho ni tabemasen ka.', id: 'Maukah makan bersama?' }
        ]
      },
      {
        id: 'bp-4-4',
        pattern: '～ましょう',
        title: 'Ajakan Langsung ("Ayo...")',
        desc: 'Digunakan untuk mengajak melakukan sesuatu bersama-sama ("Ayo ...").',
        examples: [
          { jp: '行きましょう。', romaji: 'Ikimashou.', id: 'Ayo pergi.' }
        ]
      },
      {
        id: 'bp-4-5',
        pattern: '～ましょうか',
        title: 'Menawarkan Bantuan',
        desc: 'Digunakan untuk menawarkan bantuan atau mengusulkan sesuatu kepada lawan bicara ("Bagaimana kalau saya ...?").',
        examples: [
          { jp: '窓を開けましょうか。', romaji: 'Mado o akemashou ka.', id: 'Bagaimana kalau saya bukakan jendelanya?' }
        ]
      },
      {
        id: 'bp-4-6',
        pattern: '～ないでください',
        title: 'Larangan Sopan ("Tolong jangan...")',
        desc: 'Kata kerja bentuk ～ない + でください untuk meminta orang lain agar tidak melakukan sesuatu.',
        examples: [
          { jp: '忘れないでください。', romaji: 'Wasurenaide kudasai.', id: 'Tolong jangan lupa.' }
        ]
      },
      {
        id: 'bp-4-7',
        pattern: '～なくてもいいです',
        title: 'Tidak Perlu / Tidak Harus',
        desc: 'Kata kerja bentuk ～ない (tanpa い) + くてもいいです untuk menyatakan bahwa suatu hal tidak wajib dilakukan.',
        examples: [
          { jp: '明日来なくてもいいです。', romaji: 'Ashita konakute mo ii desu.', id: 'Besok tidak perlu datang.' }
        ]
      },
      {
        id: 'bp-4-8',
        pattern: '～なければなりません',
        title: 'Keharusan / Kewajiban ("Harus...")',
        desc: 'Kata kerja bentuk ～ない (tanpa い) + ければなりません untuk menyatakan kewajiban ("Harus ...").',
        examples: [
          { jp: '薬を飲まなければなりません。', romaji: 'Kusuri o nomanakereba narimasen.', id: 'Harus minum obat.' }
        ]
      },
      {
        id: 'bp-4-9',
        pattern: '～ことができます / ～ができる',
        title: 'Menyatakan Kemampuan ("Bisa...")',
        desc: 'Kata kerja bentuk kamus + ことができます (atau Kata Benda + ができます) untuk menyatakan kemampuan.',
        examples: [
          { jp: '日本語を話すことができます。', romaji: 'Nihongo o hanasu koto ga dekimasu.', id: 'Bisa berbicara bahasa Jepang.' }
        ]
      }
    ]
  },
  {
    id: 'perbandingan',
    title: '5. Perbandingan & Waktu',
    shortTitle: '5. Perbandingan & Waktu',
    items: [
      {
        id: 'bp-5-1',
        pattern: 'A は B より ～',
        title: 'Perbandingan Dua Hal (Lebih ... daripada)',
        desc: 'Membandingkan dua subjek: "A lebih [kata sifat] daripada B".',
        examples: [
          { jp: '東京は大阪より大きいです。', romaji: 'Toukyou wa Oosaka yori ookii desu.', id: 'Tokyo lebih besar daripada Osaka.' }
        ]
      },
      {
        id: 'bp-5-2',
        pattern: 'A と B と どちらが ～',
        title: 'Bertanya Pilihan Perbandingan',
        desc: 'Digunakan untuk menanyakan pilihan di antara dua hal ("Antara A dan B, mana yang lebih ...?").',
        examples: [
          { jp: '犬と猫とどちらが好きですか。', romaji: 'Inu to neko to dochira ga suki desu ka.', id: 'Antara anjing dan kucing, mana yang lebih suka?' }
        ]
      },
      {
        id: 'bp-5-3',
        pattern: 'A のほうが ～',
        title: 'Menjawab Pilihan Perbandingan',
        desc: 'Digunakan untuk menjawab pertanyaan どちらが ("A lebih ...").',
        examples: [
          { jp: '猫のほうが好きです。', romaji: 'Neko no hou ga suki desu.', id: 'Lebih suka kucing.' }
        ]
      },
      {
        id: 'bp-5-4',
        pattern: '～の中で一番 ～',
        title: 'Superlatif ("Paling ... di antara ...")',
        desc: 'Menyatakan tingkatan paling tinggi di dalam suatu kelompok atau kategori.',
        examples: [
          { jp: '果物の中でりんごが一番好きです。', romaji: 'Kudamono no naka de ringo ga ichiban suki desu.', id: 'Di antara buah-buahan, paling suka apel.' }
        ]
      },
      {
        id: 'bp-5-5',
        pattern: '～まえに',
        title: 'Keterangan Waktu "Sebelum..."',
        desc: 'Kata kerja bentuk kamus (atau Kata Benda + の) + まえに untuk menyatakan "Sebelum melakukan ...".',
        examples: [
          { jp: '寝るまえに本を読みます。', romaji: 'Neru mae ni hon o yomimasu.', id: 'Membaca buku sebelum tidur.' }
        ]
      },
      {
        id: 'bp-5-6',
        pattern: '～あとで',
        title: 'Keterangan Waktu "Setelah..."',
        desc: 'Kata kerja bentuk ～た (atau Kata Benda + の) + あとで untuk menyatakan "Setelah ...".',
        examples: [
          { jp: '仕事のあとで飲みます。', romaji: 'Shigoto no ato de nomimasu.', id: 'Minum setelah bekerja.' }
        ]
      },
      {
        id: 'bp-5-7',
        pattern: '～とき',
        title: 'Keterangan Waktu "Ketika / Saat..."',
        desc: 'Menghubungkan klausa waktu ("Ketika / saat ..."). Untuk Kata Sifat な tambahkan な, Kata Benda tambahkan の.',
        examples: [
          { jp: '暇なとき、映画を見ます。', romaji: 'Hima na toki, eiga o mimasu.', id: 'Saat senggang, menonton film.' }
        ]
      }
    ]
  },
  {
    id: 'alasan',
    title: '6. Alasan, Kontras & Penghubung',
    shortTitle: '6. Alasan & Penghubung',
    items: [
      {
        id: 'bp-6-1',
        pattern: '～から',
        title: 'Menyatakan Alasan ("Karena...")',
        desc: 'Diletakkan setelah klausa sebab/alasan untuk menjelaskan alasan dari klausa berikutnya ("Karena ...").',
        examples: [
          { jp: '雨が降っていますから、行きません。', romaji: 'Ame ga futte imasu kara, ikimasen.', id: 'Karena sedang hujan, saya tidak pergi.' }
        ]
      },
      {
        id: 'bp-6-2',
        pattern: '～ので',
        title: 'Alasan Halus & Objektif ("Karena...")',
        desc: 'Menyatakan alasan dengan nuansa yang lebih halus, sopan, dan objektif dibandingkan から.',
        examples: [
          { jp: '頭が痛いので、帰ります。', romaji: 'Atama ga itai node, kaerimasu.', id: 'Karena sakit kepala, saya pulang.' }
        ]
      },
      {
        id: 'bp-6-3',
        pattern: '～が / ～けれど',
        title: 'Kata Hubung Kontras ("Tetapi...")',
        desc: 'Menghubungkan dua pernyataan yang berlawanan atau kontras ("Tetapi / namun").',
        examples: [
          { jp: '高いですが、美味しいです。', romaji: 'Takai desu ga, oishii desu.', id: 'Mahal, tetapi enak.' }
        ]
      },
      {
        id: 'bp-6-4',
        pattern: '～たり ～たり する',
        title: 'Menyebutkan Contoh Aktivitas',
        desc: 'Menyebutkan beberapa contoh kegiatan secara acak dari banyak kegiatan lain ("Melakukan hal seperti A, B, dan sebagainya").',
        examples: [
          { jp: '日曜日は本を読んだり、寝たりします。', romaji: 'Nichiyoubi wa hon o yondari, netari shimasu.', id: 'Hari Minggu membaca buku, tidur, dll.' }
        ]
      },
      {
        id: 'bp-6-5',
        pattern: '～ながら',
        title: 'Dua Aksi Bersamaan ("Sambil...")',
        desc: 'Kata kerja bentuk ます (tanpa ます) + ながら untuk menyatakan dua tindakan yang dilakukan bersamaan oleh satu subjek.',
        examples: [
          { jp: '音楽を聞きながら勉強します。', romaji: 'Ongaku o kikinagara benkyou shimasu.', id: 'Belajar sambil mendengarkan musik.' }
        ]
      },
      {
        id: 'bp-6-6',
        pattern: '～し、～し',
        title: 'Menyebutkan Beberapa Alasan / Sifat',
        desc: 'Menyebutkan beberapa sifat atau alasan sekaligus untuk memperkuat pernyataan ("sudah ..., ... lagi").',
        examples: [
          { jp: 'この店は安いし、美味しいです。', romaji: 'Kono mise wa yasui shi, oishii desu.', id: 'Toko ini sudah murah, enak lagi.' }
        ]
      }
    ]
  },
  {
    id: 'pengalaman',
    title: '7. Pengalaman, Pendapat, Rencana & Perubahan',
    shortTitle: '7. Pengalaman & Perubahan',
    items: [
      {
        id: 'bp-7-1',
        pattern: '～たことがあります',
        title: 'Pengalaman ("Pernah...")',
        desc: 'Kata kerja bentuk ～た + ことがあります digunakan untuk menyatakan pengalaman di masa lalu ("Pernah ...").',
        examples: [
          { jp: '富士山に登ったことがあります。', romaji: 'Fujisan ni nobotta koto ga arimasu.', id: 'Pernah mendaki Gunung Fuji.' }
        ]
      },
      {
        id: 'bp-7-2',
        pattern: '～つもりです',
        title: 'Rencana / Niat ("Berencana...")',
        desc: 'Kata kerja bentuk kamus (atau bentuk ない) + つもりです untuk menyatakan niat atau rencana yang sudah diputuskan.',
        examples: [
          { jp: '来年日本へ行くつもりです。', romaji: 'Rainen Nihon e iku tsumori desu.', id: 'Berencana pergi ke Jepang tahun depan.' }
        ]
      },
      {
        id: 'bp-7-3',
        pattern: '～ほうがいいです',
        title: 'Memberi Saran ("Sebaiknya...")',
        desc: 'Kata kerja bentuk ～た (untuk anjuran positif) atau bentuk ～ない (untuk anjuran mencegah) + ほうがいいです.',
        examples: [
          { jp: '早く寝たほうがいいです。', romaji: 'Hayaku neta hou ga ii desu.', id: 'Sebaiknya cepat tidur.' }
        ]
      },
      {
        id: 'bp-7-4',
        pattern: '～と思います',
        title: 'Menyatakan Pendapat ("Menurut saya...")',
        desc: 'Bentuk biasa (futsuukei) + と思います digunakan untuk menyampaikan opini atau dugaan pembicara ("Saya pikir ...").',
        examples: [
          { jp: '明日は雨だと思います。', romaji: 'Ashita wa ame da to omoimasu.', id: 'Menurut saya besok hujan.' }
        ]
      },
      {
        id: 'bp-7-5',
        pattern: '～と言いました',
        title: 'Kutipan Tidak Langsung ("Berkata bahwa...")',
        desc: 'Menyampaikan kembali ucapan seseorang menggunakan kutipan langsung maupun bentuk biasa + と言いました.',
        examples: [
          { jp: '田中さんは来ないと言いました。', romaji: 'Tanaka-san wa konai to iimashita.', id: 'Tanaka berkata tidak akan datang.' }
        ]
      },
      {
        id: 'bp-7-6',
        pattern: '～なります',
        title: 'Perubahan Kondisi ("Menjadi...")',
        desc: 'Menyatakan perubahan keadaan: Kata Sifat い (～い → ～く + なります), Kata Sifat な / Kata Benda (+ に + なります).',
        examples: [
          { jp: '暖かくなりました。', romaji: 'Atatakaku narimashita.', id: 'Menjadi hangat.' },
          { jp: 'きれいになりました。', romaji: 'Kirei ni narimashita.', id: 'Menjadi bersih/cantik.' }
        ]
      },
      {
        id: 'bp-7-7',
        pattern: '～すぎる',
        title: 'Berlebihan ("Terlalu...")',
        desc: 'Kata kerja bentuk ます (tanpa ます) atau akar Kata Sifat + すぎる untuk menyatakan sesuatu yang melampaui batas wajar.',
        examples: [
          { jp: '食べすぎました。', romaji: 'Tabesugimashita.', id: 'Terlalu banyak makan.' }
        ]
      },
      {
        id: 'bp-7-8',
        pattern: '～の / ～こと (Nominalisasi)',
        title: 'Mengubah Kata Kerja Menjadi Kata Benda',
        desc: 'Menambahkan の atau こと setelah kata kerja bentuk kamus agar dapat berfungsi sebagai subjek atau objek kalimat.',
        examples: [
          { jp: '泳ぐのが好きです。', romaji: 'Oyogu no ga suki desu.', id: 'Suka berenang.' }
        ]
      },
      {
        id: 'bp-7-9',
        pattern: '～んです / ～のです',
        title: 'Penekanan Penjelasan / Rasa Ingin Tahu',
        desc: 'Digunakan saat meminta penjelasan atas situasi yang terlihat, atau saat memberikan alasan/penjelasan dengan penekanan.',
        examples: [
          { jp: 'どうしたんですか。', romaji: 'Doushita n desu ka.', id: 'Ada apa / kenapa?' }
        ]
      },
      {
        id: 'bp-7-10',
        pattern: 'まだ ～ていません',
        title: 'Kondisi Belum Terjadi ("Belum...")',
        desc: 'Menyatakan bahwa suatu tindakan atau keadaan belum terjadi hingga saat ini ("Belum ...").',
        examples: [
          { jp: 'まだ昼ご飯を食べていません。', romaji: 'Mada hirugohan o tabete imasen.', id: 'Belum makan siang.' }
        ]
      },
      {
        id: 'bp-7-11',
        pattern: 'もう ～ました',
        title: 'Kondisi Sudah Selesai ("Sudah...")',
        desc: 'Menyatakan bahwa suatu tindakan telah selesai dilakukan ("Sudah ...").',
        examples: [
          { jp: 'もう宿題をしました。', romaji: 'Mou shukudai o shimashita.', id: 'Sudah mengerjakan PR.' }
        ]
      }
    ]
  }
];

export const ALL_BUNPOU_LIST: BunpouEntry[] = BUNPOU_GROUPS.flatMap((g) =>
  g.items.map((item) => ({
    ...item,
    groupId: g.id,
    groupTitle: g.title,
  }))
);
