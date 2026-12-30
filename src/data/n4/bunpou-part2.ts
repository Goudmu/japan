import type { BunpouGroup } from '@/data/bunpou';

export const N4_BUNPOU_GROUPS_PART2: BunpouGroup[] = [
  {
    id: 'n4-pasif-kausatif',
    title: '5. Pasif, Kausatif & Memberi-Menerima',
    shortTitle: '5. Pasif & Kausatif',
    items: [
      {
        id: 'n4-bp-4-1',
        pattern: '～られる (Bentuk Pasif / 受身形)',
        title: 'Kalimat Pasif ("Di-...")',
        desc: 'Menyatakan subjek dikenai tindakan oleh pihak lain (Gol. 1: u→a+reru, Gol. 2: ru→rareru, する→される, 来る→来られる). Pelaku ditandai partikel に.',
        examples: [
          { jp: '先生に褒められました。', romaji: 'Sensei ni homeraremashita.', id: 'Saya dipuji oleh guru.' },
          { jp: 'この本は世界中で読まれています。', romaji: 'Kono hon wa sekaijuu de yomarete imasu.', id: 'Buku ini dibaca di seluruh dunia.' },
        ],
      },
      {
        id: 'n4-bp-5-6',
        pattern: '～られる (Pasif Dampak / 迷惑の受身)',
        title: 'Pasif Ketidaknyamanan / Kerugian',
        desc: 'Khas bahasa Jepang: dipakai saat subjek merasa dirugikan atau terganggu oleh kejadian/tindakan pihak lain (termasuk kata kerja intransitif seperti hujan atau menangis).',
        examples: [
          { jp: '帰る途中で雨に降られました。', romaji: 'Kaeru tochuu de ame ni furaremashita.', id: 'Di tengah jalan pulang saya kehujanan.' },
          { jp: '電車の中で足を踏まれました。', romaji: 'Densha no naka de ashi o fumaremashita.', id: 'Di dalam kereta kaki saya terinjak.' },
        ],
      },
      {
        id: 'n4-bp-5-7',
        pattern: '～によって (Pasif Pencipta / Penemu)',
        title: 'Diciptakan / Ditemukan Oleh...',
        desc: 'Saat kalimat pasif membicarakan karya seni, buku, bangunan, atau penemuan bersejarah, pelakunya ditandai dengan によって (bukan に).',
        examples: [
          { jp: 'この建物は有名な建築家によって建てられました。', romaji: 'Kono tatemono wa yuumei na kenchikuka ni yotte tateraremashita.', id: 'Bangunan ini dibangun oleh arsitek terkenal.' },
        ],
      },
      {
        id: 'n4-bp-5-8',
        pattern: '～から作る / ～で作る',
        title: 'Terbuat Dari (Bahan Berubah vs Tetap)',
        desc: 'から作る untuk bahan baku yang wujudnya berubah (anggur → wine), で作る untuk bahan yang wujudnya masih terlihat (kayu → meja).',
        examples: [
          { jp: '日本酒はお米から作られます。', romaji: 'Nihonshu wa okome kara tsukuraremasu.', id: 'Sake Jepang dibuat dari beras.' },
          { jp: 'この机は木で作られています。', romaji: 'Kono tsukue wa ki de tsukurarete imasu.', id: 'Meja ini terbuat dari kayu.' },
        ],
      },
      {
        id: 'n4-bp-4-2',
        pattern: '～させる (Bentuk Kausatif / 使役形)',
        title: 'Menyuruh / Membiarkan ("Membuat / Mengizinkan...")',
        desc: 'Gol. 1: u→a+seru, Gol. 2: ru→saseru, する→させる, 来る→来させる. Dipakai saat menyuruh atau mengizinkan orang lain melakukan sesuatu.',
        examples: [
          { jp: '母は子供に野菜を食べさせました。', romaji: 'Haha wa kodomo ni yasai o tabesasemashita.', id: 'Ibu menyuruh anak makan sayur.' },
          { jp: '父は私を留学させてくれました。', romaji: 'Chichi wa watashi o ryuugaku sasete kuremashita.', id: 'Ayah mengizinkan saya belajar di luar negeri.' },
        ],
      },
      {
        id: 'n4-bp-5-9',
        pattern: '～させてください / ～させていただけませんか',
        title: 'Meminta Izin Melakukan Sesuatu ("Izinkan saya...")',
        desc: 'Bentuk kausatif + てください / ていただけませんか digunakan untuk meminta izin secara sopan agar diperbolehkan melakukan sesuatu.',
        examples: [
          { jp: '少し休ませてください。', romaji: 'Sukoshi yasumasete kudasai.', id: 'Tolong izinkan saya beristirahat sebentar.' },
          { jp: '明日、会社を休ませていただけませんか。', romaji: 'Ashita, kaisha o yasumasete itadakemasen ka.', id: 'Bolehkah saya meminta izin libur kerja besok?' },
        ],
      },
      {
        id: 'n4-bp-5-10',
        pattern: '～させられる (Kausatif-Pasif)',
        title: 'Disuruh / Terpaksa Melakukan',
        desc: 'Gabungan kausatif + pasif menyatakan subjek dipaksa atau disuruh oleh pihak lain untuk melakukan sesuatu tanpa kehendak sendiri.',
        examples: [
          { jp: '子供のとき、毎日ピアノを練習させられました。', romaji: 'Kodomo no toki, mainichi piano o renshuu saseraremashita.', id: 'Waktu kecil saya disuruh latihan piano setiap hari.' },
        ],
      },
      {
        id: 'n4-bp-4-3',
        pattern: '～てあげる / ～てくれる / ～てもらう',
        title: 'Memberi & Menerima Bantuan',
        desc: 'てあげる (saya bantu orang lain), てくれる (orang lain bantu saya), てもらう (saya mendapat bantuan dari orang lain).',
        examples: [
          { jp: '友達が日本語を教えてくれました。', romaji: 'Tomodachi ga Nihongo o oshiete kuremashita.', id: 'Teman mengajari saya bahasa Jepang.' },
          { jp: '先輩にレポートを見てもらいました。', romaji: 'Senpai ni repooto o mite moraimashita.', id: 'Laporan saya diperiksakan oleh senior.' },
        ],
      },
      {
        id: 'n4-bp-5-11',
        pattern: '～てやる / ～てさしあげる',
        title: 'Memberi Bantuan (Ke Bawah vs Sangat Sopan)',
        desc: 'てやる dipakai kepada hewan, tanaman, atau adik/anak kecil; てさしあげる adalah bentuk sangat sopan dari てあげる.',
        examples: [
          { jp: '毎朝、花に水をやっています。', romaji: 'Maiasa, hana ni mizu o yatte imasu.', id: 'Setiap pagi saya menyiram bunga.' },
        ],
      },
      {
        id: 'n4-bp-5-12',
        pattern: '～てくださる / ～ていただく',
        title: 'Menerima Kebaikan dari Orang yang Dihormati',
        desc: 'てくださる adalah bentuk hormat dari てくれる; ていただく adalah bentuk rendah hati dari てもらう.',
        examples: [
          { jp: '先生が丁寧に説明してくださいました。', romaji: 'Sensei ga teinei ni setsumei shite kudasaimashita.', id: 'Pak/Bu Guru menjelaskan dengan sangat teliti untuk saya.' },
          { jp: '部長に紹介していただきました。', romaji: 'Buchou ni shoukai shite itadakimashita.', id: 'Saya diperkenalkan oleh Bapak Kepala Bagian.' },
        ],
      },
      {
        id: 'n4-bp-5-13',
        pattern: '～ていただけませんか / ～てくださいませんか',
        title: 'Permohonan Sangat Sopan ("Sudikah Anda...?")',
        desc: 'Lebih sopan daripada ～てください. Sangat penting untuk berbicara dengan guru, atasan, atau orang yang baru dikenal.',
        examples: [
          { jp: 'もう一度説明していただけませんか。', romaji: 'Mou ichido setsumei shite itadakemasen ka.', id: 'Bolehkah Anda menjelaskannya sekali lagi?' },
        ],
      },
      {
        id: 'n4-bp-5-14',
        pattern: '～てもらえませんか / ～てくれませんか',
        title: 'Meminta Tolong Secara Halus ("Bisakah kamu...?")',
        desc: 'Bentuk permintaan sopan kepada teman atau rekan kerja sejawat.',
        examples: [
          { jp: 'ちょっとこの荷物を運んでくれませんか。', romaji: 'Chotto kono nimotsu o hakonde kuremasen ka.', id: 'Bisakah kamu bantu mengangkat barang ini sebentar?' },
        ],
      },
    ],
  },
  {
    id: 'n4-dugaan-kutipan',
    title: '6. Dugaan, Penampilan, Kepastian & Kutipan',
    shortTitle: '6. Dugaan & Kutipan',
    items: [
      {
        id: 'n4-bp-5-1',
        pattern: '～そうだ (Tampaknya / Katanya)',
        title: 'Kesan Visual vs Kabar Angin',
        desc: 'Akar ます / Sifat (tanpa い/な) + そうだ = "tampaknya/kelihatannya"; Bentuk biasa + そうだ = "katanya/kabarnya".',
        examples: [
          { jp: '今にも雨が降りそうです。', romaji: 'Ima ni mo ame ga furisou desu.', id: 'Tampaknya sebentar lagi akan turun hujan.' },
          { jp: '天気予報によると、明日は晴れだそうです。', romaji: 'Tenki yohou ni yoru to, ashita wa hare da sou desu.', id: 'Menurut ramalan cuaca, katanya besok cerah.' },
        ],
      },
      {
        id: 'n4-bp-5-2',
        pattern: '～かもしれない',
        title: 'Kemungkinan ("Mungkin...")',
        desc: 'Bentuk biasa (tanpa だ untuk KB/Sifat-な) + かもしれない menyatakan kemungkinan yang belum pasti (sekitar 50%).',
        examples: [
          { jp: '電車が遅れるかもしれません。', romaji: 'Densha ga okureru kamo shiremasen.', id: 'Keretanya mungkin akan terlambat.' },
          { jp: '明日は暇かもしれません。', romaji: 'Ashita wa hima kamo shiremasen.', id: 'Besok saya mungkin senggang.' },
        ],
      },
      {
        id: 'n4-bp-5-3',
        pattern: '～ようだ / ～みたいだ',
        title: 'Dugaan Berdasarkan Pengamatan ("Sepertinya...")',
        desc: 'Menyatakan dugaan dari apa yang dilihat/didengar/dirasakan (みたいだ lebih kasual untuk percakapan sehari-hari).',
        examples: [
          { jp: '誰もいないようです。', romaji: 'Dare mo inai you desu.', id: 'Sepertinya tidak ada siapa-siapa.' },
          { jp: '外は寒いみたいだよ。', romaji: 'Soto wa samui mitai da yo.', id: 'Di luar sepertinya dingin lho.' },
        ],
      },
      {
        id: 'n4-bp-6-4',
        pattern: '～らしい',
        title: 'Kabarnya / Tampaknya (Berdasarkan Info) & Khas',
        desc: 'Bentuk biasa (tanpa だ) + らしい menyatakan dugaan dari informasi/rumor yang didengar; KB + らしい juga berarti "khas seperti...".',
        examples: [
          { jp: '新しいレストランはとても美味しいらしいです。', romaji: 'Atarashii resutoran wa totemo oishii rashii desu.', id: 'Kabarnya restoran baru itu sangat enak.' },
          { jp: '今日は春らしい天気ですね。', romaji: 'Kyou wa haru rashii tenki desu ne.', id: 'Hari ini cuacanya khas musim semi ya.' },
        ],
      },
      {
        id: 'n4-bp-6-5',
        pattern: '～はずだ',
        title: 'Keyakinan Logis ("Seharusnya / Pasti...")',
        desc: 'Bentuk biasa (KB+の / Sifat-な+な) + はずだ menyatakan keyakinan kuat pembicara berdasarkan alasan atau fakta yang jelas.',
        examples: [
          { jp: '薬を飲んだから、もうすぐ熱が下がるはずです。', romaji: 'Kusuri o nonda kara, mou sugu netsu ga sagaru hazu desu.', id: 'Karena sudah minum obat, seharusnya demamnya segera turun.' },
        ],
      },
      {
        id: 'n4-bp-6-6',
        pattern: '～はずがない',
        title: 'Mustahil Secara Logika ("Tidak mungkin...")',
        desc: 'Bentuk negatif dari はずだ untuk menyangkal sesuatu dengan penuh keyakinan.',
        examples: [
          { jp: '真面目な田中さんが嘘をつくはずがありません。', romaji: 'Majime na Tanaka-san ga uso o tsuku hazu ga arimasen.', id: 'Tidak mungkin Pak Tanaka yang jujur itu berbohong.' },
        ],
      },
      {
        id: 'n4-bp-6-7',
        pattern: '～にちがいない',
        title: 'Dugaan Sangat Kuat ("Pasti / Tidak Salah Lagi")',
        desc: 'Bentuk biasa (tanpa だ) + にちがいない menyatakan keyakinan subjektif yang sangat kuat dari pembicara.',
        examples: [
          { jp: 'あの人は日本人に違いありません。', romaji: 'Ano hito wa Nihonjin ni chigai arimasen.', id: 'Orang itu pasti orang Jepang.' },
        ],
      },
      {
        id: 'n4-bp-6-8',
        pattern: '～でしょう / ～だろう',
        title: 'Perkiraan ("Mungkin") & Konfirmasi ("Ya kan?")',
        desc: 'Digunakan untuk menyatakan perkiraan (intonasi turun) atau meminta persetujuan lawan bicara (intonasi naik).',
        examples: [
          { jp: '明日は晴れるでしょう。', romaji: 'Ashita wa hareru deshou.', id: 'Besok mungkin akan cerah.' },
          { jp: 'この料理、美味しいでしょう？', romaji: 'Kono ryouri, oishii deshou?', id: 'Masakan ini enak, kan?' },
        ],
      },
      {
        id: 'n4-bp-5-4',
        pattern: '～と言っていた',
        title: 'Mengutip Ucapan Orang Lain ("Mengatakan bahwa...")',
        desc: 'Digunakan untuk menyampaikan kembali apa yang dikatakan pihak ketiga.',
        examples: [
          { jp: '田中さんは明日休むと言っていました。', romaji: 'Tanaka-san wa ashita yasumu to itte imashita.', id: 'Pak Tanaka mengatakan bahwa besok beliau libur.' },
        ],
      },
      {
        id: 'n4-bp-6-10',
        pattern: '～という',
        title: 'Yang Bernama / Disebut...',
        desc: 'A という B digunakan untuk memperkenalkan nama, istilah, atau tempat yang mungkin belum dikenal lawan bicara.',
        examples: [
          { jp: 'これは「たこ焼き」という食べ物です。', romaji: 'Kore wa "takoyaki" to iu tabemono desu.', id: 'Ini adalah makanan yang bernama "Takoyaki".' },
        ],
      },
      {
        id: 'n4-bp-6-11',
        pattern: '～ということだ',
        title: 'Berarti Bahwa... / Kabarnya Bahwa...',
        desc: 'Dipakai untuk menyimpulkan makna suatu hal atau menyampaikan berita/informasi tidak langsung.',
        examples: [
          { jp: '「立入禁止」は入ってはいけないということです。', romaji: '"Tachiiri kinshi" wa haitte wa ikenai to iu koto desu.', id: '"Tachiiri kinshi" artinya adalah tidak boleh masuk.' },
        ],
      },
      {
        id: 'n4-bp-6-12',
        pattern: '～ように言う / ～ように頼む / ～ように伝える',
        title: 'Menyuruh / Meminta / Menyampaikan Pesan Agar...',
        desc: 'V-kamus / V-ない + ように + 言う/頼む/注意する digunakan untuk mengutip perintah, nasihat, atau permintaan secara tidak langsung.',
        examples: [
          { jp: '医者に毎日薬を飲むように言われました。', romaji: 'Isha ni mainichi kusuri o nomu you ni iwaremashita.', id: 'Saya diberitahu dokter agar minum obat setiap hari.' },
        ],
      },
      {
        id: 'n4-bp-6-13',
        pattern: '～と書いてある / ～と読む',
        title: 'Tertulis Bahwa... / Dibaca...',
        desc: 'Digunakan untuk menjelaskan isi tulisan pada papan pengumuman, tanda, atau cara baca suatu kanji.',
        examples: [
          { jp: 'あそこに「非常口」と書いてあります。', romaji: 'Asoko ni "hijouguchi" to kaite arimasu.', id: 'Di sana tertulis "Pintu Darurat".' },
        ],
      },
      {
        id: 'n4-bp-6-14',
        pattern: '～のような / ～のように / ～みたいな',
        title: 'Perumpamaan & Contoh ("Seperti...")',
        desc: 'Digunakan untuk membandingkan sesuatu dengan hal lain atau memberikan contoh konkret.',
        examples: [
          { jp: '雪のように白いです。', romaji: 'Yuki no you ni shiroi desu.', id: 'Putih seperti salju.' },
          { jp: '寿司や天ぷらのような日本料理が好きです。', romaji: 'Sushi ya tenpura no you na Nihon ryouri ga suki desu.', id: 'Saya suka masakan Jepang seperti sushi dan tempura.' },
        ],
      },
      {
        id: 'n4-bp-6-15',
        pattern: '～かな / ～かしら',
        title: 'Bertanya pada Diri Sendiri ("Kira-kira... ya?")',
        desc: 'Partikel akhir untuk mengungkapkan keraguan, pertanyaan pada diri sendiri, atau ajakan ringan (かしら bernuansa feminin).',
        examples: [
          { jp: '明日は雨が降るかな。', romaji: 'Ashita wa ame ga furu ka na.', id: 'Kira-kira besok turun hujan nggak ya?' },
        ],
      },
    ],
  },
  {
    id: 'n4-waktu-relasi',
    title: '7. Waktu, Keadaan, Sumber & Relasi Kalimat',
    shortTitle: '7. Waktu & Relasi',
    items: [
      {
        id: 'n4-bp-7-1',
        pattern: '～間 (あいだ) / ～間に (あいだに)',
        title: 'Selama (Terus-menerus) vs Di Sela Waktu',
        desc: '間 = kejadian B berlangsung terus sepanjang A; 間に = kejadian B terjadi sesaat di tengah periode A.',
        examples: [
          { jp: '夏休みの間、毎日アルバイトをしていました。', romaji: 'Natsuyasumi no aida, mainichi arubaito o shite imashita.', id: 'Selama libur musim panas, saya bekerja paruh waktu setiap hari.' },
          { jp: '子供が寝ている間に、掃除をしました。', romaji: 'Kodomo ga nete iru aida ni, souji o shimashita.', id: 'Selagi anak sedang tidur, saya membersihkan rumah.' },
        ],
      },
      {
        id: 'n4-bp-7-2',
        pattern: '～うちに',
        title: 'Selagi / Mumpung (Sebelum Keadaan Berubah)',
        desc: 'Menyatakan melakukan sesuatu sebelum kondisi yang menguntungkan saat ini berakhir atau berubah.',
        examples: [
          { jp: '温かいうちに食べてください。', romaji: 'Atatakai uchi ni tabete kudasai.', id: 'Silakan dimakan selagi masih hangat.' },
          { jp: '雨が降らないうちに帰りましょう。', romaji: 'Ame ga furanai uchi ni kaerimashou.', id: 'Ayo pulang sebelum turun hujan.' },
        ],
      },
      {
        id: 'n4-bp-7-3',
        pattern: '～までに vs ～まで',
        title: 'Batas Akhir ("Paling Lambat") vs Durasi ("Sampai")',
        desc: 'までに = batas waktu (deadline) suatu aksi harus selesai; まで = aksi berlangsung terus-menerus hingga titik waktu tersebut.',
        examples: [
          { jp: '金曜日までにレポートを出してください。', romaji: 'Kinyoubi made ni repooto o dashite kudasai.', id: 'Tolong kumpulkan laporan paling lambat hari Jumat.' },
          { jp: '五時まで図書館で勉強します。', romaji: 'Go-ji made toshokan de benkyou shimasu.', id: 'Saya belajar di perpustakaan sampai jam 5.' },
        ],
      },
      {
        id: 'n4-bp-7-4',
        pattern: '～たびに',
        title: 'Setiap Kali... Selalu...',
        desc: 'V-kamus / KB + の + たびに menyatakan setiap kali peristiwa A terjadi, peristiwa B selalu ikut terjadi.',
        examples: [
          { jp: 'この写真をみるたびに、家族を思い出します。', romaji: 'Kono shashin o miru tabi ni, kazoku o omoidashimasu.', id: 'Setiap kali melihat foto ini, saya teringat keluarga.' },
        ],
      },
      {
        id: 'n4-bp-7-5',
        pattern: '～まま',
        title: 'Tetap Dalam Keadaan Semula ("Sambil tetap...")',
        desc: 'V-た / V-ない / KB+の + まま menyatakan suatu kondisi dibiarkan tetap tidak berubah saat melakukan tindakan lain.',
        examples: [
          { jp: 'テレビをつけたまま寝てしまいました。', romaji: 'Terebi o tsuketa mama nete shimaimashita.', id: 'Saya ketiduran dengan TV tetap menyala.' },
          { jp: '靴を履いたまま入らないでください。', romaji: 'Kutsu o haita mama hairanai de kudasai.', id: 'Tolong jangan masuk sambil tetap memakai sepatu.' },
        ],
      },
      {
        id: 'n4-bp-7-6',
        pattern: '～とおりに / ～どおりに',
        title: 'Sesuai Dengan...',
        desc: 'V-kamus / V-た / KB+の + とおりに (atau KB + どおりに) menyatakan melakukan sesuatu persis mengikuti contoh, ucapan, atau rencana.',
        examples: [
          { jp: '私が言うとおりに繰り返してください。', romaji: 'Watashi ga iu toori ni kurikaeshite kudasai.', id: 'Tolong ulangi sesuai dengan yang saya ucapkan.' },
          { jp: '計画どおりに進んでいます。', romaji: 'Keikaku doori ni susunde imasu.', id: 'Berjalan sesuai rencana.' },
        ],
      },
      {
        id: 'n4-bp-7-7',
        pattern: '～について',
        title: 'Tentang / Mengenai...',
        desc: 'KB + について digunakan untuk menyatakan topik yang sedang dibicarakan, diteliti, atau dipelajari.',
        examples: [
          { jp: '日本の文化について調べています。', romaji: 'Nihon no bunka ni tsuite shirabete imasu.', id: 'Saya sedang mencari tahu mengenai budaya Jepang.' },
        ],
      },
      {
        id: 'n4-bp-7-8',
        pattern: '～にとって',
        title: 'Bagi / Menurut Sudut Pandang...',
        desc: 'KB (orang/kelompok) + にとって menyatakan penilaian atau arti penting suatu hal dari sudut pandang subjek tersebut.',
        examples: [
          { jp: '私にとって家族が一番大切です。', romaji: 'Watashi ni totte kazoku ga ichiban taisetsu desu.', id: 'Bagi saya, keluarga adalah yang paling penting.' },
        ],
      },
      {
        id: 'n4-bp-7-9',
        pattern: '～によって (Tergantung / Berbeda-beda)',
        title: 'Tergantung Pada / Berbeda Menurut...',
        desc: 'KB + によって menyatakan bahwa hasil atau keadaan berbeda-beda tergantung faktor tertentu.',
        examples: [
          { jp: '国によって習慣が違います。', romaji: 'Kuni ni yotte shuukan ga chigaimasu.', id: 'Tergantung negaranya, kebiasaannya berbeda.' },
        ],
      },
      {
        id: 'n4-bp-7-10',
        pattern: '～によると / ～によれば',
        title: 'Menurut (Sumber Informasi)...',
        desc: 'KB + によると menyebutkan sumber informasi dan biasanya diakhiri dengan ～そうだ / ～らしい / ～とのことだ.',
        examples: [
          { jp: 'ニュースによると、大きな台風が来るそうです。', romaji: 'Nyuusu ni yoru to, ookina taifuu ga kuru sou desu.', id: 'Menurut berita, katanya akan datang topan besar.' },
        ],
      },
      {
        id: 'n4-bp-7-11',
        pattern: '～おかげで / ～せいで',
        title: 'Berkat... (Positif) vs Gara-gara... (Negatif)',
        desc: 'おかげで untuk penyebab hasil yang baik (disertai rasa syukur); せいで untuk penyebab hasil yang buruk/tidak diinginkan.',
        examples: [
          { jp: '先生のおかげで試験に合格しました。', romaji: 'Sensei no okage de shiken ni goukaku shimashita.', id: 'Berkat guru, saya lulus ujian.' },
          { jp: '渋滞のせいで遅刻しました。', romaji: 'Juutai no sei de chikoku shimashita.', id: 'Gara-gara macet, saya terlambat.' },
        ],
      },
      {
        id: 'n4-bp-7-12',
        pattern: '～てからでないと / ～てからでなければ',
        title: 'Jika Belum... Maka Tidak Bisa...',
        desc: 'Menyatakan bahwa syarat A harus diselesaikan terlebih dahulu sebelum B dapat terjadi.',
        examples: [
          { jp: '親に相談してからでないと、決められません。', romaji: 'Oya ni soudan shite kara de nai to, kimeraremasen.', id: 'Jika belum berkonsultasi dengan orang tua, saya tidak bisa memutuskan.' },
        ],
      },
      {
        id: 'n4-bp-7-13',
        pattern: '～だけでなく / ～ばかりでなく',
        title: 'Tidak Hanya... Tetapi Juga...',
        desc: 'Menambahkan informasi kedua di atas informasi pertama (sering diikuti partikel も).',
        examples: [
          { jp: '彼は英語だけでなく、日本語も話せます。', romaji: 'Kare wa Eigo dake de naku, Nihongo mo hanasemasu.', id: 'Dia tidak hanya bisa bahasa Inggris, tetapi juga bahasa Jepang.' },
        ],
      },
      {
        id: 'n4-bp-7-14',
        pattern: '～のに (Sebab-Akibat) / ～ため (Penyebab)',
        title: 'Karena... (Penyebab Formal/Objektif)',
        desc: 'Bentuk biasa (KB+の / Sifat-な+な) + ため(に) menyatakan penyebab secara formal dan objektif (sering dipakai di pengumuman & berita).',
        examples: [
          { jp: '事故のため、電車が止まっています。', romaji: 'Jiko no tame, densha ga tomatte imasu.', id: 'Karena kecelakaan, kereta sedang berhenti.' },
        ],
      },
    ],
  },
  {
    id: 'n4-perintah-keigo',
    title: '8. Perintah, Larangan, Kewajiban & Keigo (敬語)',
    shortTitle: '8. Perintah & Keigo',
    items: [
      {
        id: 'n4-bp-8-1',
        pattern: 'Bentuk Perintah (命令形)',
        title: 'Perintah Tegas / Darurat / Sorakan',
        desc: 'Gol. 1: u→e (書け), Gol. 2: ru→ro (食べろ), する→しろ, 来る→来い. Dipakai dalam keadaan darurat, rambu lalu lintas, sorakan olahraga, atau percakapan akrab laki-laki.',
        examples: [
          { jp: '危ない！早く逃げろ！', romaji: 'Abunai! Hayaku nigero!', id: 'Berbahaya! Cepat lari!' },
          { jp: '頑張れ！', romaji: 'Ganbare!', id: 'Semangat!' },
        ],
      },
      {
        id: 'n4-bp-8-2',
        pattern: '～な (Bentuk Larangan / 禁止形)',
        title: 'Larangan Tegas ("Jangan...!")',
        desc: 'V-kamus + な menyatakan larangan keras (sering muncul di rambu peringatan, darurat, atau teguran tegas).',
        examples: [
          { jp: '危ないから、ここに触るな！', romaji: 'Abunai kara, koko ni sawaru na!', id: 'Karena berbahaya, jangan sentuh di sini!' },
        ],
      },
      {
        id: 'n4-bp-8-3',
        pattern: '～なさい',
        title: 'Perintah Halus (Orang Tua / Guru / Instruksi Soal)',
        desc: 'Akar bentuk ます + なさい dipakai oleh atasan, orang tua kepada anak, atau instruksi tertulis pada lembar ujian.',
        examples: [
          { jp: '正しい答えを選びなさい。', romaji: 'Tadashii kotae o erabinasai.', id: 'Pilihlah jawaban yang benar.' },
          { jp: '早く寝なさい。', romaji: 'Hayaku nenasai.', id: 'Cepat tidur ya.' },
        ],
      },
      {
        id: 'n4-bp-8-4',
        pattern: '～ちゃいけない / ～じゃいけない',
        title: 'Larangan Kasual ("Nggak boleh...")',
        desc: 'Bentuk percakapan akrab dari ～てはいけない / ～ではいけない.',
        examples: [
          { jp: 'ここで写真を撮っちゃいけないよ。', romaji: 'Koko de shashin o totcha ikenai yo.', id: 'Di sini nggak boleh ambil foto lho.' },
        ],
      },
      {
        id: 'n4-bp-8-5',
        pattern: '～なければならない / ～なきゃ・～なくちゃ',
        title: 'Kewajiban Formal & Kasual ("Harus...")',
        desc: 'Selain ～なければならない / ～なくてはいけない, dalam percakapan sehari-hari sering disingkat menjadi ～なきゃ atau ～なくちゃ.',
        examples: [
          { jp: 'もう帰らなくちゃ。', romaji: 'Mou kaeranakucha.', id: 'Aku harus pulang sekarang.' },
          { jp: '明日までに宿題を終わらせなければなりません。', romaji: 'Ashita made ni shukudai o owarasenakereba narimasen.', id: 'Saya harus menyelesaikan PR paling lambat besok.' },
        ],
      },
      {
        id: 'n4-bp-8-6',
        pattern: '～てもかまわない / ～なくてもかまわない',
        title: 'Tidak Masalah Jika... / Tidak Masalah Jika Tidak...',
        desc: 'Sinonim yang sedikit lebih formal dari ～てもいい / ～なくてもいい ("tidak apa-apa / silakan saja").',
        examples: [
          { jp: 'ペンで書いてもかまいません。', romaji: 'Pen de kaite mo kamaimasen.', id: 'Tidak masalah jika menulis dengan pulpen.' },
        ],
      },
      {
        id: 'n4-bp-5-5',
        pattern: 'お～になる / ご～になる (Sonkeigo)',
        title: 'Bahasa Hormat untuk Tindakan Lawan Bicara',
        desc: 'お + akar ます + になる (atau ご + KB する + になる) untuk meninggikan tindakan orang yang dihormati seperti guru, tamu, atau atasan.',
        examples: [
          { jp: '先生はもうお帰りになりました。', romaji: 'Sensei wa mou okaeri ni narimashita.', id: 'Pak/Bu Guru sudah pulang.' },
          { jp: '社長はこの資料をお読みになりましたか。', romaji: 'Shachou wa kono shiryou o oyomi ni narimashita ka.', id: 'Apakah Pak Direktur sudah membaca dokumen ini?' },
        ],
      },
      {
        id: 'n4-bp-8-8',
        pattern: 'お～ください / ご～ください',
        title: 'Silakan... (Permintaan / Instruksi Hormat)',
        desc: 'Bentuk hormat dari ～てください, sangat sering dipakai dalam pelayanan pelanggan, pengumuman stasiun, dan bisnis.',
        examples: [
          { jp: 'こちらでお待ちください。', romaji: 'Kochira de omachi kudasai.', id: 'Silakan menunggu di sebelah sini.' },
          { jp: '足元にご注意ください。', romaji: 'Ashimoto ni gochuui kudasai.', id: 'Harap berhati-hati dengan langkah Anda.' },
        ],
      },
      {
        id: 'n4-bp-8-9',
        pattern: '～れる / ～られる (Sonkeigo Bentuk Pasif)',
        title: 'Bahasa Hormat Menggunakan Bentuk Pasif',
        desc: 'Mengubah kata kerja ke bentuk pasif untuk membuat Sonkeigo yang lebih ringkas (tidak seformal お～になる namun sopan).',
        examples: [
          { jp: '部長は明日大阪へ行かれます。', romaji: 'Buchou wa ashita Oosaka e ikaremasu.', id: 'Bapak Kepala Bagian besok pergi ke Osaka.' },
        ],
      },
      {
        id: 'n4-bp-8-10',
        pattern: 'お～する / ご～する (Kenjougo)',
        title: 'Bahasa Rendah Hati untuk Tindakan Diri Sendiri',
        desc: 'お + akar ます + する (atau ご + KB する + する) untuk merendahkan tindakan sendiri yang ditujukan kepada orang yang dihormati.',
        examples: [
          { jp: 'お荷物をお持ちしましょうか。', romaji: 'Onimotsu o omochi shimashou ka.', id: 'Bolehkah saya bantu membawakan barang Anda?' },
          { jp: '後ほどご連絡します。', romaji: 'Nochihodo gorenraku shimasu.', id: 'Nanti saya akan menghubungi Anda.' },
        ],
      },
      {
        id: 'n4-bp-8-11',
        pattern: 'お～いたす / ご～いたす (Kenjougo Formal)',
        title: 'Bahasa Rendah Hati Sangat Sopan (Bisnis/Layanan)',
        desc: 'Mengganti する pada お～する menjadi いたす untuk tingkat kesopanan yang lebih tinggi dalam situasi resmi atau layanan.',
        examples: [
          { jp: '会場までご案内いたします。', romaji: 'Kaijou made goannai itashimasu.', id: 'Saya akan memandu Anda sampai ke tempat acara.' },
        ],
      },
      {
        id: 'n4-bp-8-12',
        pattern: 'Keigo Khusus: いらっしゃる・おっしゃる・召し上がる',
        title: 'Kata Kerja Hormat Tak Beraturan (Sonkeigo)',
        desc: 'Beberapa kata kerja dasar memiliki bentuk hormat khusus: いる/行く/来る→いらっしゃる, 言う→おっしゃる, 食べる/飲む→召し上がる, 見る→ご覧になる, する→なさる.',
        examples: [
          { jp: '先生は今研究室にいらっしゃいます。', romaji: 'Sensei wa ima kenkyuushitsu ni irasshaimasu.', id: 'Pak/Bu Guru sekarang berada di ruang penelitian.' },
          { jp: 'どうぞ召し上がってください。', romaji: 'Douzo meshiagatte kudasai.', id: 'Silakan dinikmati (makan/minum).' },
        ],
      },
      {
        id: 'n4-bp-8-13',
        pattern: 'Keigo Khusus: 参る・申す・いただく・拝見する',
        title: 'Kata Kerja Rendah Hati Tak Beraturan (Kenjougo)',
        desc: 'Bentuk rendah hati khusus: 行く/来る→参る, 言う→申す, もらう/食べる→いただく, 見る→拝見する, 聞く/行く→伺う, いる→おる.',
        examples: [
          { jp: 'インドネシアから参りました。', romaji: 'Indonesia kara mairimashita.', id: 'Saya datang dari Indonesia.' },
          { jp: 'リナと申します。', romaji: 'Rina to moushimasu.', id: 'Nama saya Rina.' },
        ],
      },
      {
        id: 'n4-bp-8-14',
        pattern: '～ございます / ～でございます',
        title: 'Teineigo Sangat Sopan (Bentuk Formal あります / です)',
        desc: 'Bentuk sangat sopan untuk menyatakan keberadaan/kepemilikan (ございます) dan kopula です (でございます).',
        examples: [
          { jp: 'お手洗いは二階にございます。', romaji: 'Otearai wa nikai ni gozaimasu.', id: 'Toilet berada di lantai dua.' },
          { jp: 'こちらが受付でございます。', romaji: 'Kochira ga uketsuke de gozaimasu.', id: 'Sebelah sini adalah meja resepsionis.' },
        ],
      },
    ],
  },
];
