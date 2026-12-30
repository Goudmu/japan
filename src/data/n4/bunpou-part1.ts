import type { BunpouGroup } from '@/data/bunpou';

export const N4_BUNPOU_GROUPS_PART1: BunpouGroup[] = [
  {
    id: 'n4-potensial-rencana',
    title: '1. Kemampuan, Niat, Rencana & Keputusan',
    shortTitle: '1. Kemampuan & Rencana',
    items: [
      {
        id: 'n4-bp-1-1',
        pattern: '～られる / ～える (Bentuk Potensial)',
        title: 'Menyatakan Kemampuan ("Bisa...")',
        desc: 'Digunakan untuk menyatakan kemampuan melakukan sesuatu (Gol. 1: u→e+ru, Gol. 2: ru→rareru, する→できる, 来る→来られる). Objek sering ditandai partikel が.',
        examples: [
          { jp: '日本語が話せます。', romaji: 'Nihongo ga hanasemasu.', id: 'Saya bisa berbicara bahasa Jepang.' },
          { jp: '辛い料理が食べられます。', romaji: 'Karai ryouri ga taberaremasu.', id: 'Saya bisa makan masakan pedas.' },
        ],
      },
      {
        id: 'n4-bp-1-2',
        pattern: '～ようと思う / ～ようと思っている',
        title: 'Menyatakan Niat ("Bermaksud untuk...")',
        desc: 'Bentuk kehendak (volitional) + と思う (baru terpikir sekarang) atau と思っている (sudah diniatkan sejak beberapa waktu lalu).',
        examples: [
          { jp: '来年日本へ行こうと思っています。', romaji: 'Rainen Nihon e ikou to omotte imasu.', id: 'Saya berniat pergi ke Jepang tahun depan.' },
        ],
      },
      {
        id: 'n4-bp-1-3',
        pattern: '～つもりだ',
        title: 'Rencana yang Sudah Mantap ("Berencana...")',
        desc: 'V-kamus / V-ない + つもりだ menyatakan niat atau rencana yang sudah diputuskan dengan cukup mantap oleh pembicara.',
        examples: [
          { jp: '週末は家でゆっくり休むつもりです。', romaji: 'Shuumatsu wa ie de yukkuri yasumu tsumori desu.', id: 'Akhir pekan saya berencana istirahat santai di rumah.' },
          { jp: 'もうタバコは吸わないつもりです。', romaji: 'Mou tabako wa suwanai tsumori desu.', id: 'Saya berniat tidak merokok lagi.' },
        ],
      },
      {
        id: 'n4-bp-1-4',
        pattern: '～予定だ',
        title: 'Jadwal yang Sudah Ditetapkan ("Dijadwalkan...")',
        desc: 'V-kamus / Kata Benda + の + 予定だ digunakan untuk jadwal resmi atau rencana yang waktunya sudah pasti.',
        examples: [
          { jp: '会議は3時に始まる予定です。', romaji: 'Kaigi wa san-ji ni hajimaru yotei desu.', id: 'Rapat dijadwalkan mulai jam 3.' },
        ],
      },
      {
        id: 'n4-bp-1-5',
        pattern: '～ことにする',
        title: 'Memutuskan Sendiri ("Memutuskan untuk...")',
        desc: 'V-kamus / V-ない + ことにする menyatakan keputusan pribadi yang diambil secara sadar oleh pembicara.',
        examples: [
          { jp: '毎日30分歩くことにしました。', romaji: 'Mainichi sanjuppun aruku koto ni shimashita.', id: 'Saya memutuskan untuk berjalan kaki 30 menit setiap hari.' },
        ],
      },
      {
        id: 'n4-bp-1-6',
        pattern: '～ことになる',
        title: 'Keputusan dari Luar ("Diputuskan bahwa...")',
        desc: 'V-kamus / V-ない + ことになる menyatakan keputusan yang dibuat oleh pihak lain, organisasi, atau keadaan di luar kehendak pribadi.',
        examples: [
          { jp: '来月、東京へ転勤することになりました。', romaji: 'Raigetsu, Toukyou e tenkin suru koto ni narimashita.', id: 'Bulan depan saya diputuskan pindah tugas ke Tokyo.' },
        ],
      },
      {
        id: 'n4-bp-1-7',
        pattern: '～ことにしている',
        title: 'Kebiasaan dari Keputusan Pribadi',
        desc: 'V-kamus / V-ない + ことにしている menyatakan kebiasaan rutin yang secara sadar terus dijalankan sebagai aturan diri sendiri.',
        examples: [
          { jp: '寝る前に必ず本を読むことにしています。', romaji: 'Neru mae ni kanarazu hon o yomu koto ni shite imasu.', id: 'Saya membiasakan diri untuk selalu membaca buku sebelum tidur.' },
        ],
      },
      {
        id: 'n4-bp-1-8',
        pattern: '～ことになっている',
        title: 'Aturan atau Jadwal yang Berlaku',
        desc: 'V-kamus / V-ない + ことになっている menyatakan peraturan yang sudah ditetapkan atau jadwal resmi yang berlaku.',
        examples: [
          { jp: 'この部屋では靴を脱ぐことになっています。', romaji: 'Kono heya de wa kutsu o nugu koto ni natte imasu.', id: 'Di ruangan ini aturannya harus melepas sepatu.' },
        ],
      },
      {
        id: 'n4-bp-1-9',
        pattern: '～ようになる',
        title: 'Perubahan Kemampuan / Kebiasaan ("Menjadi bisa / mulai...")',
        desc: 'V-kamus / V-potensial / V-ない + ようになる menyatakan perubahan kondisi dari sebelumnya tidak bisa/tidak biasa menjadi bisa/biasa.',
        examples: [
          { jp: '毎日練習して、漢字が読めるようになりました。', romaji: 'Mainichi renshuu shite, kanji ga yomeru you ni narimashita.', id: 'Dengan berlatih setiap hari, saya jadi bisa membaca kanji.' },
        ],
      },
      {
        id: 'n4-bp-1-10',
        pattern: '～ようにする / ～ようにしている',
        title: 'Berusaha Membiasakan Diri ("Berusaha untuk...")',
        desc: 'V-kamus / V-ない + ようにする menyatakan upaya sadar untuk melakukan atau menghindari sesuatu.',
        examples: [
          { jp: '野菜をたくさん食べるようにしています。', romaji: 'Yasai o takusan taberu you ni shite imasu.', id: 'Saya berusaha untuk banyak makan sayuran.' },
          { jp: '遅刻しないようにしてください。', romaji: 'Chikoku shinai you ni shite kudasai.', id: 'Usahakan agar tidak terlambat.' },
        ],
      },
      {
        id: 'n4-bp-1-11',
        pattern: '～てほしい / ～ないでほしい',
        title: 'Berharap Orang Lain Melakukan ("Ingin agar kamu...")',
        desc: 'Menyatakan keinginan pembicara agar orang lain melakukan (～てほしい) atau tidak melakukan (～ないでほしい) suatu tindakan.',
        examples: [
          { jp: 'もっとゆっくり話してほしいです。', romaji: 'Motto yukkuri hanashite hoshii desu.', id: 'Saya ingin kamu berbicara lebih pelan.' },
          { jp: '誰にも言わないでほしい。', romaji: 'Dare ni mo iwanai de hoshii.', id: 'Saya ingin kamu tidak mengatakannya kepada siapa pun.' },
        ],
      },
      {
        id: 'n4-bp-1-12',
        pattern: '～がる / ～たがる',
        title: 'Menyatakan Perasaan/Keinginan Orang Ketiga',
        desc: 'Digunakan saat menggambarkan emosi atau keinginan orang ketiga (dia/mereka) yang tampak dari luar (Sifat-い hilangkan い + がる; ～たい → ～たがる).',
        examples: [
          { jp: '子供は新しいおもちゃを欲しがっています。', romaji: 'Kodomo wa atarashii omocha o hoshigatte imasu.', id: 'Anak itu tampak menginginkan mainan baru.' },
          { jp: '妹は日本へ行きたがっています。', romaji: 'Imouto wa Nihon e ikitagatte imasu.', id: 'Adik perempuan saya tampak ingin pergi ke Jepang.' },
        ],
      },
      {
        id: 'n4-bp-1-13',
        pattern: '～ために (Tujuan)',
        title: 'Menyatakan Tujuan Jelas ("Demi / Untuk...")',
        desc: 'V-kamus / Kata Benda + の + ために menyatakan tujuan yang dicapai dengan tindakan sadar (subjek klausa 1 & 2 sama).',
        examples: [
          { jp: '日本へ留学するために貯金しています。', romaji: 'Nihon e ryuugaku suru tame ni chokin shite imasu.', id: 'Saya menabung demi bisa belajar di Jepang.' },
          { jp: '健康のために毎日走ります。', romaji: 'Kenkou no tame ni mainichi hashirimasu.', id: 'Demi kesehatan, saya berlari setiap hari.' },
        ],
      },
      {
        id: 'n4-bp-1-14',
        pattern: '～ように (Tujuan)',
        title: 'Menyatakan Harapan Tujuan ("Agar / Supaya...")',
        desc: 'V-potensial / V-intransitif / V-ない + ように digunakan untuk tujuan berupa kondisi yang diharapkan terwujud.',
        examples: [
          { jp: '忘れないようにメモを書きます。', romaji: 'Wasurenai you ni memo o kakimasu.', id: 'Saya menulis catatan agar tidak lupa.' },
          { jp: '後ろの人にも聞こえるように大きな声で話しました。', romaji: 'Ushiro no hito ni mo kikoeru you ni ookina koe de hanashimashita.', id: 'Saya berbicara dengan suara keras agar terdengar sampai orang di belakang.' },
        ],
      },
      {
        id: 'n4-bp-1-15',
        pattern: '～にする',
        title: 'Memilih / Menentukan Pilihan',
        desc: 'Kata Benda + にする digunakan saat memilih suatu hal dari beberapa pilihan (misalnya memesan menu atau menentukan jadwal).',
        examples: [
          { jp: '私はコーヒーにします。', romaji: 'Watashi wa koohii ni shimasu.', id: 'Saya pilih kopi saja.' },
        ],
      },
    ],
  },
  {
    id: 'n4-te-lanjutan',
    title: '2. Pola Bentuk て Lanjutan & Nuansa Aksi',
    shortTitle: '2. Bentuk て Lanjutan',
    items: [
      {
        id: 'n4-bp-2-3',
        pattern: '～てみる',
        title: 'Mencoba Melakukan ("Coba...")',
        desc: 'Bentuk ～て + みる menyatakan mencoba melakukan suatu tindakan untuk melihat hasilnya atau merasakannya.',
        examples: [
          { jp: 'この靴を履いてみてもいいですか。', romaji: 'Kono kutsu o haite mite mo ii desu ka.', id: 'Bolehkah saya mencoba memakai sepatu ini?' },
        ],
      },
      {
        id: 'n4-bp-2-4',
        pattern: '～てしまう / ～ちゃう・～じゃう',
        title: 'Selesai Tuntas / Penyesalan ("Terlanjur / Habis...")',
        desc: 'Menyatakan tindakan selesai sepenuhnya atau terjadi tanpa disengaja/menimbulkan penyesalan. Dalam bahasa percakapan disingkat menjadi ～ちゃう / ～じゃう.',
        examples: [
          { jp: '電車に傘を忘れてしまいました。', romaji: 'Densha ni kasa o wasurete shimaimashita.', id: 'Saya tidak sengaja melupakan payung di kereta.' },
          { jp: 'この本を全部読んでしまった。', romaji: 'Kono hon o zenbu yonde shimatta.', id: 'Saya sudah selesai membaca seluruh buku ini.' },
        ],
      },
      {
        id: 'n4-bp-4-4',
        pattern: '～ておく / ～とく',
        title: 'Melakukan Sebagai Persiapan ("...terlebih dahulu")',
        desc: 'Melakukan suatu tindakan sebelumnya demi tujuan atau keperluan berikutnya, atau membiarkan suatu kondisi tetap seperti semula.',
        examples: [
          { jp: '旅行の前にホテルを予約しておきます。', romaji: 'Ryokou no mae ni hoteru o yoyaku shite okimasu.', id: 'Saya memesan hotel terlebih dahulu sebelum bepergian.' },
        ],
      },
      {
        id: 'n4-bp-4-5',
        pattern: '～てある',
        title: 'Keadaan Hasil Tindakan Sengaja',
        desc: 'Kata kerja transitif bentuk ～て + ある menyatakan keadaan suatu benda sebagai hasil tindakan yang sengaja dilakukan seseorang (objek memakai が).',
        examples: [
          { jp: 'テーブルの上に花瓶が置いてあります。', romaji: 'Teeburu no ue ni kabin ga oite arimasu.', id: 'Di atas meja sudah diletakkan vas bunga.' },
          { jp: '窓が開けてあります。', romaji: 'Mado ga akete arimasu.', id: 'Jendelanya sengaja dibiarkan terbuka.' },
        ],
      },
      {
        id: 'n4-bp-2-6',
        pattern: '～てくる',
        title: 'Perubahan Menuju Sekarang / Pergi Lalu Kembali',
        desc: 'Menyatakan perubahan yang berlangsung dari masa lalu hingga saat ini, munculnya fenomena baru, atau pergi melakukan sesuatu lalu kembali lagi.',
        examples: [
          { jp: 'だんだん暖かくなってきました。', romaji: 'Dandan atatakaku natte kimashita.', id: 'Lama-kelamaan menjadi hangat.' },
          { jp: 'ちょっと飲み物を買ってきます。', romaji: 'Chotto nomimono o katte kimasu.', id: 'Saya pergi beli minuman sebentar (lalu kembali).' },
        ],
      },
      {
        id: 'n4-bp-2-7',
        pattern: '～ていく',
        title: 'Perubahan Berlanjut ke Depan / Pergi Menjauh',
        desc: 'Menyatakan perubahan yang terus berlanjut dari sekarang ke masa depan, atau melakukan sesuatu sebelum berangkat.',
        examples: [
          { jp: 'これからも日本語の勉強を続けていきます。', romaji: 'Kore kara mo Nihongo no benkyou o tsuzukete ikimasu.', id: 'Mulai sekarang pun saya akan terus melanjutkan belajar bahasa Jepang.' },
        ],
      },
      {
        id: 'n4-bp-2-8',
        pattern: '～てばかりいる',
        title: 'Terus-menerus Melakukan Hal yang Sama ("Melulu...")',
        desc: 'Menyatakan kebiasaan melakukan satu hal saja secara berulang (sering bernuansa kritik atau keluhan).',
        examples: [
          { jp: '弟は毎日ゲームをしてばかりいます。', romaji: 'Otouto wa mainichi geemu o shite bakari imasu.', id: 'Adik laki-laki saya setiap hari melulu main game.' },
        ],
      },
      {
        id: 'n4-bp-2-9',
        pattern: '～ないで',
        title: 'Melakukan A Tanpa Melakukan B ("Tanpa...")',
        desc: 'V-ない + で menyatakan melakukan tindakan kedua tanpa melakukan tindakan pertama, atau memilih opsi kedua alih-alih yang pertama.',
        examples: [
          { jp: '辞書を使わないで新聞を読みます。', romaji: 'Jisho o tsukawanai de shinbun o yomimasu.', id: 'Saya membaca koran tanpa menggunakan kamus.' },
        ],
      },
      {
        id: 'n4-bp-2-10',
        pattern: '～ずに',
        title: 'Tanpa Melakukan (Bentuk Lebih Formal)',
        desc: 'Bentuk lebih tertulis/formal dari ～ないで (V-ない hilangkan ない + ずに; khusus する → せずに).',
        examples: [
          { jp: '朝ご飯を食べずに会社へ行きました。', romaji: 'Asagohan o tabezu ni kaisha e ikimashita.', id: 'Saya pergi ke kantor tanpa sarapan.' },
        ],
      },
      {
        id: 'n4-bp-2-11',
        pattern: '～たばかり',
        title: 'Baru Saja Dilakukan (Kesan Pembicara)',
        desc: 'V-た + ばかり menyatakan suatu kejadian terasa baru saja terjadi menurut perasaan pembicara (bisa beberapa menit, hari, atau bulan lalu).',
        examples: [
          { jp: '日本へ来たばかりなので、まだ道が分かりません。', romaji: 'Nihon e kita bakari na no de, mada michi ga wakarimasen.', id: 'Karena baru saja datang ke Jepang, saya masih belum tahu jalan.' },
        ],
      },
      {
        id: 'n4-bp-2-12',
        pattern: '～ところだ (～るところ / ～ているところ / ～たところ)',
        title: 'Tepat Akan / Sedang / Baru Saja Terjadi',
        desc: 'Menunjukkan titik waktu yang sangat tepat: V-kamus + ところだ (baru akan), V-ている + ところだ (sedang berlangsung), V-た + ところだ (baru saja selesai detik/menit ini).',
        examples: [
          { jp: '今から昼ご飯を食べるところです。', romaji: 'Ima kara hirugohan o taberu tokoro desu.', id: 'Saya tepat baru akan makan siang sekarang.' },
          { jp: '今駅に着いたところです。', romaji: 'Ima eki ni tsuita tokoro desu.', id: 'Saya baru saja tiba di stasiun sekarang.' },
        ],
      },
      {
        id: 'n4-bp-2-13',
        pattern: '～はじめる / ～だす',
        title: 'Mulai Melakukan / Tiba-tiba Mulai',
        desc: 'Akar ます + 始める (mulai secara bertahap/terencana) atau + 出す (tiba-tiba mulai terjadi).',
        examples: [
          { jp: '急に雨が降り出しました。', romaji: 'Kyuu ni ame ga furidashimashita.', id: 'Tiba-tiba hujan mulai turun.' },
          { jp: '日本語を勉強し始めたのは去年です。', romaji: 'Nihongo o benkyou shihajimeta no wa kyonen desu.', id: 'Saya mulai belajar bahasa Jepang tahun lalu.' },
        ],
      },
      {
        id: 'n4-bp-2-14',
        pattern: '～おわる / ～つづける',
        title: 'Selesai Melakukan / Terus Melakukan',
        desc: 'Akar ます + 終わる (selesai menuntaskan aksi) atau + 続ける (terus melanjutkan aksi tanpa berhenti).',
        examples: [
          { jp: 'その小説はもう読み終わりました。', romaji: 'Sono shousetsu wa mou yomiowarimashita.', id: 'Novel itu sudah selesai saya baca.' },
          { jp: '雨が三日間降り続けています。', romaji: 'Ame ga mikkakan furitsuzukete imasu.', id: 'Hujan terus turun selama tiga hari.' },
        ],
      },
      {
        id: 'n4-bp-2-15',
        pattern: '～て (Alasan Perasaan / Penyebab)',
        title: 'Bentuk て Sebagai Penyebab Emosi/Keadaan',
        desc: 'Bentuk て (kata kerja/sifat) menyatakan penyebab munculnya perasaan, kondisi, atau kejadian yang tidak bisa dikendalikan.',
        examples: [
          { jp: 'ニュースを聞いてびっくりしました。', romaji: 'Nyuusu o kiite bikkuri shimashita.', id: 'Saya terkejut mendengar berita itu.' },
          { jp: '遅れてすみません。', romaji: 'Okurete sumimasen.', id: 'Maaf saya terlambat.' },
        ],
      },
    ],
  },
  {
    id: 'n4-pengalaman-derajat',
    title: '3. Pengalaman, Saran, Kemudahan & Derajat',
    shortTitle: '3. Saran & Derajat',
    items: [
      {
        id: 'n4-bp-2-1',
        pattern: '～たことがある',
        title: 'Menyatakan Pengalaman ("Pernah...")',
        desc: 'Kata kerja bentuk ～た + ことがある digunakan untuk menyatakan pengalaman di masa lalu.',
        examples: [
          { jp: '富士山に登ったことがあります。', romaji: 'Fujisan ni nobotta koto ga arimasu.', id: 'Saya pernah mendaki Gunung Fuji.' },
        ],
      },
      {
        id: 'n4-bp-3-6',
        pattern: '～ことがある',
        title: 'Ada Kalanya / Kadang-kadang Terjadi',
        desc: 'V-kamus / V-ない + ことがある (tanpa ～た) berarti "kadang-kadang / ada kalanya melakukan...".',
        examples: [
          { jp: '忙しいときは朝ご飯を食べないことがあります。', romaji: 'Isogashii toki wa asagohan o tabenai koto ga arimasu.', id: 'Saat sibuk, ada kalanya saya tidak sarapan.' },
        ],
      },
      {
        id: 'n4-bp-2-2',
        pattern: '～ほうがいい',
        title: 'Memberi Saran ("Sebaiknya...")',
        desc: 'Bentuk ～た + ほうがいい untuk saran positif ("sebaiknya melakukan"), bentuk ～ない + ほうがいい untuk saran negatif ("sebaiknya jangan").',
        examples: [
          { jp: '早く寝たほうがいいですよ。', romaji: 'Hayaku neta hou ga ii desu yo.', id: 'Sebaiknya kamu tidur lebih cepat.' },
          { jp: 'あまり無理をしないほうがいいです。', romaji: 'Amari muri o shinai hou ga ii desu.', id: 'Sebaiknya jangan terlalu memaksakan diri.' },
        ],
      },
      {
        id: 'n4-bp-2-5',
        pattern: '～やすい / ～にくい',
        title: 'Mudah / Sulit Dilakukan',
        desc: 'Akar bentuk ます + やすい (mudah di-...) atau にくい (sulit di-...). Juga bisa berarti mudah/sulit terjadi secara alami.',
        examples: [
          { jp: 'この辞書はとても使いやすいです。', romaji: 'Kono jisho wa totemo tsukaiyasui desu.', id: 'Kamus ini sangat mudah digunakan.' },
          { jp: 'この漢字は覚えにくいです。', romaji: 'Kono kanji wa oboenikui desu.', id: 'Kanji ini sulit dihafal.' },
        ],
      },
      {
        id: 'n4-bp-3-7',
        pattern: '～すぎる',
        title: 'Terlalu / Berlebihan',
        desc: 'Akar ます / Sifat-い (tanpa い) / Sifat-な + すぎる menyatakan sesuatu melampaui batas wajar.',
        examples: [
          { jp: '昨夜はお酒を飲みすぎました。', romaji: 'Yuube wa osake o nomisugimashita.', id: 'Tadi malam saya minum alkohol terlalu banyak.' },
          { jp: 'この部屋は静かすぎます。', romaji: 'Kono heya wa shizukasugimasu.', id: 'Ruangan ini terlalu sunyi.' },
        ],
      },
      {
        id: 'n4-bp-3-8',
        pattern: '～方 (～かた)',
        title: 'Cara Melakukan Sesuatu',
        desc: 'Akar bentuk ます + 方 membentuk kata benda yang berarti "cara ...".',
        examples: [
          { jp: 'この漢字の読み方を教えてください。', romaji: 'Kono kanji no yomikata o oshiete kudasai.', id: 'Tolong beri tahu cara membaca kanji ini.' },
        ],
      },
      {
        id: 'n4-bp-3-9',
        pattern: '～のに (Kegunaan / Fungsi)',
        title: 'Digunakan / Dibutuhkan Untuk...',
        desc: 'V-kamus + のに digunakan bersama kata seperti 使う (pakai), 便利だ (praktis), 役に立つ (berguna), かかる (memakan waktu/biaya).',
        examples: [
          { jp: 'このアプリは漢字を覚えるのに便利です。', romaji: 'Kono apuri wa kanji o oboeru no ni benri desu.', id: 'Aplikasi ini praktis untuk menghafal kanji.' },
        ],
      },
      {
        id: 'n4-bp-3-10',
        pattern: '～ほど / ～ほど ～ない',
        title: 'Sampai Tingkat... / Tidak Se-... Seperti...',
        desc: 'Menyatakan tingkat/derajat sesuatu, atau perbandingan negatif: "A tidak se-[sifat] B" (A は B ほど ～ない).',
        examples: [
          { jp: '今年は去年ほど寒くありません。', romaji: 'Kotoshi wa kyonen hodo samuku arimasen.', id: 'Tahun ini tidak sedingin tahun lalu.' },
          { jp: '泣きたいほど嬉しかったです。', romaji: 'Nakitai hodo ureshikatta desu.', id: 'Saya senang sampai rasanya ingin menangis.' },
        ],
      },
      {
        id: 'n4-bp-3-11',
        pattern: '～くらい / ～ぐらい',
        title: 'Kira-kira / Sekitar / Sampai Tingkat',
        desc: 'Menyatakan perkiraan jumlah/durasi, atau tingkat yang dianggap ringan/sebanding.',
        examples: [
          { jp: '自分の名前くらい漢字で書けます。', romaji: 'Jibun no namae kurai kanji de kakemasu.', id: 'Sekadar nama sendiri saja saya bisa menulisnya dengan kanji.' },
        ],
      },
      {
        id: 'n4-bp-3-12',
        pattern: '～しか ～ない',
        title: 'Hanya... (Nuansa Sedikit / Tidak Cukup)',
        desc: 'Selalu berpasangan dengan bentuk negatif (～ない) untuk menekankan keterbatasan atau jumlah yang dirasa sedikit.',
        examples: [
          { jp: '財布に千円しかありません。', romaji: 'Saifu ni sen-en shika arimasen.', id: 'Di dompet hanya ada 1.000 yen.' },
        ],
      },
      {
        id: 'n4-bp-3-13',
        pattern: '～ばかり',
        title: 'Hanya / Melulu (Benda/Aktivitas)',
        desc: 'Kata Benda + ばかり menyatakan dipenuhi oleh satu hal saja (sering bernuansa terlalu banyak/tidak seimbang).',
        examples: [
          { jp: '甘いものばかり食べないでください。', romaji: 'Amai mono bakari tabenai de kudasai.', id: 'Tolong jangan makan makanan manis melulu.' },
        ],
      },
      {
        id: 'n4-bp-3-14',
        pattern: '～ずつ',
        title: 'Masing-masing / Sedikit Demi Sedikit',
        desc: 'Menempel pada angka/jumlah untuk menyatakan pembagian rata atau kemajuan bertahap.',
        examples: [
          { jp: '毎日漢字を五つずつ覚えます。', romaji: 'Mainichi kanji o itsutsu zutsu oboemasu.', id: 'Setiap hari saya menghafal 5 kanji sedikit demi sedikit.' },
        ],
      },
      {
        id: 'n4-bp-3-15',
        pattern: '～さ (Nominalisasi Kata Sifat)',
        title: 'Mengubah Kata Sifat Menjadi Kata Benda',
        desc: 'Sifat-い (hilangkan い) atau Sifat-な + さ membentuk kata benda ukuran atau derajat (misal: 高い → 高さ = ketinggian).',
        examples: [
          { jp: '富士山の高さを知っていますか。', romaji: 'Fujisan no takasa o shitte imasu ka.', id: 'Apakah kamu tahu ketinggian Gunung Fuji?' },
        ],
      },
      {
        id: 'n4-bp-3-16',
        pattern: '～以上 / ～以下 / ～以内',
        title: 'Lebih Dari / Kurang Dari / Dalam Batas',
        desc: 'Angka + 以上 (minimal / ≥), 以下 (maksimal / ≤), 以内 (dalam rentang batas waktu/jarak/jumlah).',
        examples: [
          { jp: 'レポートは三日以内に出してください。', romaji: 'Repooto wa mikka inai ni dashite kudasai.', id: 'Tolong kumpulkan laporan dalam waktu 3 hari.' },
        ],
      },
    ],
  },
  {
    id: 'n4-syarat',
    title: '4. Pengandaian, Syarat & Kontras',
    shortTitle: '4. Pengandaian',
    items: [
      {
        id: 'n4-bp-3-1',
        pattern: '～たら',
        title: 'Pengandaian Umum ("Kalau / Setelah...")',
        desc: 'Paling serbaguna (V-た + ら): bisa dipakai untuk syarat, urutan kejadian yang pasti terjadi, maupun kalimat ajakan/perintah.',
        examples: [
          { jp: '家に着いたら、電話してください。', romaji: 'Ie ni tsuitara, denwa shite kudasai.', id: 'Kalau sudah sampai rumah, tolong telepon ya.' },
          { jp: '安かったら、買います。', romaji: 'Yasukattara, kaimasu.', id: 'Kalau murah, saya akan beli.' },
        ],
      },
      {
        id: 'n4-bp-3-2',
        pattern: '～ば',
        title: 'Syarat Logis ("Jika / Apabila...")',
        desc: 'Menekankan syarat yang perlu dipenuhi agar hasil berikutnya tercapai (Gol. 1: u→e+ba, Gol. 2: ru→reba, Sifat-い: i→kereba).',
        examples: [
          { jp: '毎日練習すれば、上手になります。', romaji: 'Mainichi renshuu sureba, jouzu ni narimasu.', id: 'Jika berlatih setiap hari, akan menjadi mahir.' },
        ],
      },
      {
        id: 'n4-bp-3-3',
        pattern: '～なら',
        title: 'Syarat Berdasarkan Topik/Konteks ("Kalau memang...")',
        desc: 'Digunakan untuk memberi saran, informasi, atau tanggapan berdasarkan topik yang disebutkan lawan bicara.',
        examples: [
          { jp: '日本へ行くなら、春がいいですよ。', romaji: 'Nihon e iku nara, haru ga ii desu yo.', id: 'Kalau mau pergi ke Jepang, musim semi itu bagus lho.' },
        ],
      },
      {
        id: 'n4-bp-3-4',
        pattern: '～と',
        title: 'Akibat Alami / Pasti ("Setiap kali / Kalau...")',
        desc: 'V-kamus / V-ない + と menyatakan hubungan sebab-akibat yang pasti terjadi (hukum alam, mesin, petunjuk jalan, kebiasaan). Tidak diikuti kalimat perintah/ajakan.',
        examples: [
          { jp: 'このボタンを押すと、ドアが開きます。', romaji: 'Kono botan o osu to, doa ga akimasu.', id: 'Kalau menekan tombol ini, pintunya terbuka.' },
          { jp: '春になると、桜が咲きます。', romaji: 'Haru ni naru to, sakura ga sakimasu.', id: 'Kalau musim semi tiba, bunga sakura bermekaran.' },
        ],
      },
      {
        id: 'n4-bp-3-5',
        pattern: '～ても / ～でも',
        title: 'Meskipun / Walaupun',
        desc: 'Menyatakan bahwa meskipun syarat A terjadi, hasil B tetap tidak berubah.',
        examples: [
          { jp: '雨が降っても、試合はあります。', romaji: 'Ame ga futte mo, shiai wa arimasu.', id: 'Meskipun hujan turun, pertandingan tetap ada.' },
          { jp: '高くても、このカメラが欲しいです。', romaji: 'Takakute mo, kono kamera ga hoshii desu.', id: 'Meskipun mahal, saya menginginkan kamera ini.' },
        ],
      },
      {
        id: 'n4-bp-4-6',
        pattern: '～のに (Kontras / Kekecewaan)',
        title: 'Padahal... (Tidak Sesuai Harapan)',
        desc: 'Bentuk biasa (Sifat-な/KB + な) + のに menyatakan kenyataan yang bertolak belakang dengan ekspektasi, disertai nuansa kecewa atau heran.',
        examples: [
          { jp: '一生懸命勉強したのに、試験に落ちました。', romaji: 'Isshoukenmei benkyou shita no ni, shiken ni ochimashita.', id: 'Padahal sudah belajar sungguh-sungguh, saya gagal ujian.' },
        ],
      },
      {
        id: 'n4-bp-4-7',
        pattern: '～ばよかった / ～たらよかった',
        title: 'Penyesalan ("Seandainya dulu...")',
        desc: 'Menyatakan penyesalan karena tidak melakukan (atau malah melakukan) sesuatu di masa lalu.',
        examples: [
          { jp: 'もっと早く出発すればよかったです。', romaji: 'Motto hayaku shuppatsu sureba yokatta desu.', id: 'Seandainya tadi saya berangkat lebih awal.' },
        ],
      },
      {
        id: 'n4-bp-4-8',
        pattern: '～たらどうですか',
        title: 'Memberi Usulan Ramah ("Bagaimana kalau...?")',
        desc: 'Digunakan untuk menyarankan suatu tindakan kepada lawan bicara dengan nada lembut.',
        examples: [
          { jp: '疲れているなら、少し休んだらどうですか。', romaji: 'Tsukarete iru nara, sukoshi yasundara dou desu ka.', id: 'Kalau lelah, bagaimana kalau istirahat sebentar?' },
        ],
      },
      {
        id: 'n4-bp-4-9',
        pattern: 'もし ～たら / もし ～ば',
        title: 'Pengandaian Hipotetis ("Seandainya...")',
        desc: 'Kata もし diletakkan di awal kalimat untuk menegaskan situasi pengandaian yang belum tentu terjadi.',
        examples: [
          { jp: 'もし一億円あったら、世界を旅行したいです。', romaji: 'Moshi ichi-oku-en attara, sekai o ryokou shitai desu.', id: 'Seandainya punya 100 juta yen, saya ingin berkeliling dunia.' },
        ],
      },
      {
        id: 'n4-bp-4-10',
        pattern: 'いくら ～ても',
        title: 'Seberapa Pun... Tetap Saja...',
        desc: 'Menekankan bahwa tidak peduli seberapa besar upaya atau tingkatannya, hasilnya tidak akan berubah.',
        examples: [
          { jp: 'いくら考えても、答えが分かりません。', romaji: 'Ikura kangaete mo, kotae ga wakarimasen.', id: 'Seberapa pun saya berpikir, saya tidak tahu jawabannya.' },
        ],
      },
      {
        id: 'n4-bp-4-11',
        pattern: '～かどうか',
        title: 'Apakah ... Atau Tidak',
        desc: 'Menyisipkan pertanyaan ya/tidak ke dalam kalimat utama (sering bersama 分かる, 知る, 確認する, 聞く).',
        examples: [
          { jp: '明日雨が降るかどうか分かりません。', romaji: 'Ashita ame ga furu ka dou ka wakarimasen.', id: 'Saya tidak tahu apakah besok turun hujan atau tidak.' },
        ],
      },
      {
        id: 'n4-bp-4-12',
        pattern: '[Kata Tanya] + ～か',
        title: 'Klausa Tanya Tertanam di Dalam Kalimat',
        desc: 'Menyisipkan pertanyaan dengan kata tanya (何, どこ, いつ, だれ, なぜ) ke dalam kalimat yang lebih panjang.',
        examples: [
          { jp: '会議が何時に始まるか知っていますか。', romaji: 'Kaigi ga nan-ji ni hajimaru ka shitte imasu ka.', id: 'Apakah kamu tahu jam berapa rapatnya dimulai?' },
        ],
      },
      {
        id: 'n4-bp-4-13',
        pattern: '～でも (Usulan Contoh / Apa Pun)',
        title: 'Seperti ... Misalnya / Siapa Pun',
        desc: 'Kata Benda + でも dipakai untuk memberi contoh santai ("... misalnya"), atau bersama kata tanya (誰でも, 何でも, いつでも = siapa/apa/kapan pun).',
        examples: [
          { jp: 'お茶でも飲みませんか。', romaji: 'Ocha demo nomimasen ka.', id: 'Mau minum teh atau semacamnya?' },
          { jp: '何でも聞いてください。', romaji: 'Nandemo kiite kudasai.', id: 'Silakan tanyakan apa saja.' },
        ],
      },
      {
        id: 'n4-bp-4-14',
        pattern: '～のに / ～けど (Akhir Kalimat)',
        title: 'Akhiran Kalimat Bernuansa Halus/Tersirat',
        desc: 'Menempatkan けど / が di akhir kalimat melembutkan permintaan atau menyisakan makna tersirat agar lebih sopan.',
        examples: [
          { jp: 'すみません、ちょっと聞きたいことがあるんですが…。', romaji: 'Sumimasen, chotto kikitai koto ga aru n desu ga...', id: 'Permisi, ada sedikit hal yang ingin saya tanyakan...' },
        ],
      },
    ],
  },
];
