import type { QuizDialogRaw } from '@/data/dialogs/types';

export const N5_DIALOGS_UNIT_2_B: QuizDialogRaw[] = [
  // =========================================================================
  // MEDIUM (8 dialogs)
  // =========================================================================
  {
    title: 'Perbandingan Jam Bangun Hari Kerja dan Akhir Pekan',
    lines: [
      {
        speaker: 'A',
        jp: '田中さんは平日は何時に___1___か。',
        id: 'Tanaka-san, pada hari kerja biasanya bangun jam berapa?',
      },
      {
        speaker: 'B',
        jp: '仕事がありますから、毎朝六時半に起きます。',
        id: 'Karena ada kerja, setiap pagi saya bangun jam setengah tujuh.',
      },
      {
        speaker: 'A',
        jp: '早いですね。日曜日も同じ時間に起きますか。',
        id: 'Pagi sekali ya. Apakah hari Minggu juga bangun di jam yang sama?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、日曜日は九時___2___まで寝ます。',
        id: 'Tidak, hari Minggu saya tidur sampai sekitar jam sembilan.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。休みの日は___3___朝ごはんを食べたいですね。',
        id: 'Enak ya. Di hari libur memang ingin makan sarapan dengan santai ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、コーヒーを飲みながら新聞を読みます。',
        id: 'Ya, saya membaca koran sambil minum kopi.',
      },
    ],
    answers: ['起きます', 'ごろ', 'ゆっくり'],
    distractors: ['寝ます', 'だけ', 'すぐに'],
    exp: '「起きます」(bangun) sesuai dengan pertanyaan jam bangun pada hari kerja; 「ごろ」(sekitar) dipakai setelah waktu untuk menyatakan perkiraan; 「ゆっくり」(dengan santai) menggambarkan suasana sarapan di hari libur.',
    level: 'medium',
  },
  {
    title: 'Jadwal Bersih-Bersih Kamar dan Mencuci di Hari Minggu',
    lines: [
      {
        speaker: 'A',
        jp: 'アリさんはいつもいつ部屋の掃除をしますか。',
        id: 'Ali-san, biasanya kapan membersihkan kamar?',
      },
      {
        speaker: 'B',
        jp: '平日は忙しいですから、日曜日の朝___1___。',
        id: 'Karena hari kerja sibuk, saya membersihkannya pada Minggu pagi.',
      },
      {
        speaker: 'A',
        jp: '洗濯も日曜日にしますか。',
        id: 'Apakah mencuci baju juga dilakukan pada hari Minggu?',
      },
      {
        speaker: 'B',
        jp: 'はい、掃除が終わってから___2___。',
        id: 'Ya, setelah bersih-bersih selesai, saya mencuci baju.',
      },
      {
        speaker: 'A',
        jp: '___3___午後は何をしますか。',
        id: 'Lalu, sorenya melakukan apa?',
      },
      {
        speaker: 'B',
        jp: 'スーパーへ行って、一週間分の食べ物を買います。',
        id: 'Saya pergi ke supermarket dan membeli makanan untuk satu minggu.',
      },
    ],
    answers: ['掃除します', '洗濯します', 'それから'],
    distractors: ['勉強します', '買い物します', 'しかし'],
    exp: '「掃除します」(membersihkan) menjawab pertanyaan tentang jadwal bersih-bersih; 「洗濯します」(mencuci baju) melanjutkan topik mencuci setelah bersih-bersih; 「それから」(lalu/kemudian) menghubungkan urutan kegiatan ke sore hari.',
    level: 'medium',
  },
  {
    title: 'Merencanakan Janji Makan Siang Minggu Depan',
    lines: [
      {
        speaker: 'A',
        jp: 'さくらさん、___1___いっしょに昼ごはんを食べませんか。',
        id: 'Sakura-san, minggu depan mau makan siang bersama tidak?',
      },
      {
        speaker: 'B',
        jp: 'いいですね。何曜日がいいですか。',
        id: 'Boleh juga. Hari apa yang cocok?',
      },
      {
        speaker: 'A',
        jp: '火曜日は___2___ですか。',
        id: 'Apakah hari Selasa kamu senggang?',
      },
      {
        speaker: 'B',
        jp: 'すみません、火曜日は午後から会議があります。',
        id: 'Maaf, hari Selasa mulai siang ada rapat.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。じゃ、___3___はどうですか。',
        id: 'Begitu ya. Kalau begitu, bagaimana dengan hari Kamis?',
      },
      {
        speaker: 'B',
        jp: '木曜日は大丈夫です。十二時に駅の前で会いましょう。',
        id: 'Hari Kamis bisa. Mari bertemu jam dua belas di depan stasiun.',
      },
    ],
    answers: ['来週', 'ひま', '木曜日'],
    distractors: ['先週', '元気', '火曜日'],
    exp: '「来週」(minggu depan) dipakai untuk rencana mendatang; 「ひま」(senggang/luang) menanyakan ketersediaan waktu; 「木曜日」(hari Kamis) sesuai dengan jawaban B yang menyetujui hari Kamis.',
    level: 'medium',
  },
  {
    title: 'Mengatur Alarm Ponsel agar Tidak Terlambat Kuliah',
    lines: [
      {
        speaker: 'A',
        jp: '明日は一時間目の授業がありますね。',
        id: 'Besok ada kuliah jam pertama ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、九時からですから、早く起きなければなりません。',
        id: 'Ya, karena mulai jam sembilan, saya harus bangun pagi-pagi.',
      },
      {
        speaker: 'A',
        jp: 'どうやって起きますか。目覚まし時計を使いますか。',
        id: 'Bagaimana cara bangunnya? Apakah memakai jam beker?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、___1___のアラームを使います。',
        id: 'Tidak, saya memakai alarm ponsel.',
      },
      {
        speaker: 'A',
        jp: '何時にかけますか。私は___2___にかけます。',
        id: 'Disetel jam berapa? Saya menyetelnya jam setengah tujuh.',
      },
      {
        speaker: 'B',
        jp: '私も六時半にします。これで明日も___3___ですね。',
        id: 'Saya juga jam setengah tujuh. Dengan ini besok juga aman ya.',
      },
    ],
    answers: ['携帯', '六時半', '大丈夫'],
    distractors: ['テレビ', '九時半', '大変'],
    exp: '「携帯」(ponsel) cocok dengan penggunaan alarm selain jam beker; 「六時半」(jam 6:30) sesuai dengan kalimat B berikutnya 「私も六時半にします」; 「大丈夫」(aman/tidak masalah) menyimpulkan persiapan agar tidak terlambat.',
    level: 'medium',
  },
  {
    title: 'Membahas Jadwal Kerja Paruh Waktu Sore sampai Malam',
    lines: [
      {
        speaker: 'A',
        jp: '健太さんは週に何回アルバイトをしていますか。',
        id: 'Kenta-san, dalam seminggu berapa kali kerja paruh waktu?',
      },
      {
        speaker: 'B',
        jp: '月曜日と水曜日と金曜日の___1___に働いています。',
        id: 'Saya bekerja pada sore hari setiap Senin, Rabu, dan Jumat.',
      },
      {
        speaker: 'A',
        jp: '何時から何時までですか。',
        id: 'Dari jam berapa sampai jam berapa?',
      },
      {
        speaker: 'B',
        jp: '五時から___2___です。レストランで働いています。',
        id: 'Dari jam lima sampai jam sembilan. Saya bekerja di restoran.',
      },
      {
        speaker: 'A',
        jp: '授業のあとで四時間も働くんですか。___3___ね。',
        id: 'Setelah kuliah bekerja empat jam juga? Pasti capek ya.',
      },
      {
        speaker: 'B',
        jp: '少し疲れますが、店の人が親切ですから楽しいです。',
        id: 'Sedikit capek, tetapi karena orang-orang di toko ramah jadi menyenangkan.',
      },
    ],
    answers: ['夕方', '九時まで', '疲れます'],
    distractors: ['午前', '六時まで', '休みます'],
    exp: '「夕方」(sore) sesuai dengan jam kerja mulai pukul lima sore; 「九時まで」(sampai jam sembilan) cocok dengan durasi empat jam dari jam lima; 「疲れます」(lelah/capek) sesuai dengan tanggapan B 「少し疲れますが」.',
    level: 'medium',
  },
  {
    title: 'Menanyakan Tanggal Ulang Tahun dan Rencana Perayaan',
    lines: [
      {
        speaker: 'A',
        jp: 'ユリさんの___1___はいつですか。',
        id: 'Yuri-san, ulang tahunmu kapan?',
      },
      {
        speaker: 'B',
        jp: '来月の___2___です。ちょうど土曜日です。',
        id: 'Tanggal lima Oktober bulan depan. Pas hari Sabtu.',
      },
      {
        speaker: 'A',
        jp: 'もうすぐですね。何か予定がありますか。',
        id: 'Sebentar lagi ya. Apakah ada rencana sesuatu?',
      },
      {
        speaker: 'B',
        jp: '家族と家で小さい___3___をするつもりです。',
        id: 'Saya berencana mengadakan pesta kecil di rumah bersama keluarga.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。ケーキも作りますか。',
        id: 'Bagus ya. Apakah membuat kue juga?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、駅の近くの店でおいしいケーキを買います。',
        id: 'Tidak, saya akan membeli kue yang enak di toko dekat stasiun.',
      },
    ],
    answers: ['誕生日', '十月五日', 'パーティー'],
    distractors: ['夏休み', '十月五時', 'テスト'],
    exp: '「誕生日」(ulang tahun) sesuai dengan konteks perayaan dan kue; 「十月五日」(tanggal 5 Oktober) adalah format tanggal yang benar (bukan 五時); 「パーティー」(pesta) tepat untuk 「小さいパーティーをする」.',
    level: 'medium',
  },
  {
    title: 'Cerita Aktivitas Kemarin yang Sangat Sibuk',
    lines: [
      {
        speaker: 'A',
        jp: 'リナさん、___1___は何をしましたか。',
        id: 'Rina-san, kemarin kamu melakukan apa?',
      },
      {
        speaker: 'B',
        jp: '午前中はレポートを書いて、午後は図書館で勉強しました。',
        id: 'Pagi hari saya menulis laporan, dan siang hari saya belajar di perpustakaan.',
      },
      {
        speaker: 'A',
        jp: 'ずいぶん___2___ですね。夜は休めましたか。',
        id: 'Sibuk sekali ya. Malamnya apakah bisa beristirahat?',
      },
      {
        speaker: 'B',
        jp: '夜は家族に電話をかけてから、洗濯もしました。',
        id: 'Malamnya setelah menelepon keluarga, saya juga mencuci baju.',
      },
      {
        speaker: 'A',
        jp: 'わあ、本当に忙しい一日でしたね。何時に___3___か。',
        id: 'Wah, benar-benar hari yang sibuk ya. Jam berapa kamu tidur?',
      },
      {
        speaker: 'B',
        jp: '十二時ごろ寝ました。今日は早く寝たいです。',
        id: 'Saya tidur sekitar jam dua belas. Hari ini saya ingin tidur lebih awal.',
      },
    ],
    answers: ['昨日', '忙しかった', '寝ました'],
    distractors: ['明日', 'ひまだった', '起きました'],
    exp: '「昨日」(kemarin) sesuai dengan bentuk lampau di seluruh dialog; 「忙しかった」(sibuk - bentuk lampau) cocok dengan banyaknya aktivitas kemarin; 「寝ました」(tidur - bentuk lampau) dijawab langsung dengan 「十二時ごろ寝ました」.',
    level: 'medium',
  },
  {
    title: 'Memeriksa Jam Tangan Sebelum Berangkat ke Kantor',
    lines: [
      {
        speaker: 'A',
        jp: 'あっ、壁の時計は八時十分ですね。まだ大丈夫です。',
        id: 'Oh, jam dinding menunjukkan jam delapan lewat sepuluh ya. Masih sempat.',
      },
      {
        speaker: 'B',
        jp: 'ちょっと待ってください。その時計は遅れていますよ。',
        id: 'Tunggu sebentar. Jam itu terlambat lho.',
      },
      {
        speaker: 'A',
        jp: 'えっ、本当ですか。今、___1___は何時ですか。',
        id: 'Eh, benarkah? Sekarang di jam tangan jam berapa?',
      },
      {
        speaker: 'B',
        jp: '八時二十五分です。___2___も遅れています。',
        id: 'Jam delapan lewat dua puluh lima. Terlambat lima belas menit.',
      },
      {
        speaker: 'A',
        jp: '大変だ！電車は八時三十五分です。___3___。',
        id: 'Gawat! Keretanya jam delapan lewat tiga puluh lima. Ayo cepat.',
      },
      {
        speaker: 'B',
        jp: 'はい、かばんを持ってすぐに出ましょう。',
        id: 'Ya, mari ambil tas dan segera berangkat.',
      },
    ],
    answers: ['腕時計', '十五分', '急ぎましょう'],
    distractors: ['カレンダー', '五分', '休みましょう'],
    exp: '「腕時計」(jam tangan) dipakai untuk mengecek waktu yang benar saat jam dinding terlambat; 「十五分」(15 menit) adalah selisih antara 8:10 dan 8:25; 「急ぎましょう」(ayo bergegas) sesuai dengan situasi terburu-buru mengejar kereta.',
    level: 'medium',
  },

  // =========================================================================
  // HARD (14 dialogs)
  // =========================================================================
  {
    title: 'Membandingkan Kesibukan Bulan Ini dan Bulan Depan',
    lines: [
      {
        speaker: 'A',
        jp: '佐藤さん、今月の仕事はどうですか。',
        id: 'Sato-san, bagaimana pekerjaan bulan ini?',
      },
      {
        speaker: 'B',
        jp: '毎日残業があって、とても忙しいです。',
        id: 'Setiap hari ada lembur, jadi sangat sibuk.',
      },
      {
        speaker: 'A',
        jp: '大変ですね。来月も忙しいですか。',
        id: 'Berat ya. Apakah bulan depan juga sibuk?',
      },
      {
        speaker: 'B',
        jp: 'いいえ、___1___来月のほうがずっとひまになります。',
        id: 'Tidak, dibanding bulan ini, bulan depan akan menjadi jauh lebih senggang.',
      },
      {
        speaker: 'A',
        jp: 'それはよかったですね。じゃ、___2___予定を立てやすいですね。',
        id: 'Syukurlah kalau begitu. Berarti bulan depan lebih mudah menyusun rencana ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、友達と京都へ___3___行くつもりです。',
        id: 'Ya, saya berencana pergi berwisata ke Kyoto bersama teman.',
      },
    ],
    answers: ['今月より', '来月のほうが', '旅行に'],
    distractors: ['先月より', '今月のほうが', '仕事に'],
    exp: '「今月より」(dibanding bulan ini) berpasangan dengan 「来月のほうが」 untuk perbandingan; 「来月のほうが」(bulan depan lebih...) menegaskan bulan depan lebih mudah membuat rencana; 「旅行に」(untuk berwisata) sesuai dengan tujuan 「京都へ旅行に行く」.',
    level: 'hard',
  },
  {
    title: 'Mengatur Ulang Jadwal Pertemuan karena Ada Rapat Mendadak',
    lines: [
      {
        speaker: 'A',
        jp: '山田さん、___1___の約束ですが、少し相談があります。',
        id: 'Yamada-san, soal janji besok siang, ada yang ingin saya bicarakan sedikit.',
      },
      {
        speaker: 'B',
        jp: 'どうしましたか。時間が変わりましたか。',
        id: 'Ada apa? Apakah waktunya berubah?',
      },
      {
        speaker: 'A',
        jp: 'すみません、急に大事な___2___入ってしまいました。',
        id: 'Maaf, mendadak ada rapat penting yang masuk.',
      },
      {
        speaker: 'B',
        jp: 'そうですか。じゃ、別の日にしましょうか。',
        id: 'Begitu ya. Kalau begitu, bagaimana kalau kita ganti ke hari lain?',
      },
      {
        speaker: 'A',
        jp: 'ありがとうございます。___3___してもいいですか。',
        id: 'Terima kasih. Bolehkah kita pindahkan ke hari Jumat?',
      },
      {
        speaker: 'B',
        jp: 'はい、金曜日の午後ならあいていますよ。',
        id: 'Ya, kalau hari Jumat siang saya kosong kok.',
      },
    ],
    answers: ['明日の午後', '会議が', '金曜日に'],
    distractors: ['昨日の午後', '休みが', '水曜日に'],
    exp: '「明日の午後」(besok siang) sesuai dengan konteks janji yang akan diubah; 「会議が」(rapat + partikel が) menjadi subjek dari 「入ってしまいました」; 「金曜日に」(ke hari Jumat) cocok dengan jawaban B yang menyebutkan hari Jumat siang kosong.',
    level: 'hard',
  },
  {
    title: 'Rutinitas Malam Sebelum Tidur agar Bisa Bangun Segar',
    lines: [
      {
        speaker: 'A',
        jp: 'みかさんは毎朝元気そうですね。夜はいつも何時に寝ますか。',
        id: 'Mika-san setiap pagi terlihat segar ya. Malam hari biasanya tidur jam berapa?',
      },
      {
        speaker: 'B',
        jp: 'だいたい十時半ごろ寝ます。寝る前に温かい___1___浴びます。',
        id: 'Saya tidur sekitar jam setengah sebelas. Sebelum tidur saya mandi air hangat.',
      },
      {
        speaker: 'A',
        jp: '私はベッドに入ってからも、つい携帯を見てしまいます。',
        id: 'Saya bahkan setelah masuk tempat tidur, tanpa sadar tetap melihat ponsel.',
      },
      {
        speaker: 'B',
        jp: '十時からは携帯を___2___、少し本を読むといいですよ。',
        id: 'Mulai jam sepuluh, sebaiknya tidak melihat ponsel lalu membaca buku sebentar lho.',
      },
      {
        speaker: 'A',
        jp: 'なるほど。今晩から___3___寝るようにしてみます。',
        id: 'Begitu ya. Mulai malam ini saya akan mencoba tidur sebelum jam sebelas.',
      },
      {
        speaker: 'B',
        jp: 'きっと明日の朝は気持ちよく起きられますよ。',
        id: 'Pasti besok pagi kamu bisa bangun dengan segar kok.',
      },
    ],
    answers: ['シャワーを', '見ないで', '十一時前に'],
    distractors: ['テレビを', '見てから', '十二時後に'],
    exp: '「シャワーを」(mandi pancuran + partikel を) berpasangan dengan 「浴びます」; 「見ないで」(tanpa melihat) memberi saran agar tidak melihat ponsel sebelum tidur; 「十一時前に」(sebelum jam sebelas) sesuai dengan target tidur lebih awal.',
    level: 'hard',
  },
  {
    title: 'Pembagian Tugas Rumah Tangga di Apartemen Bersama',
    lines: [
      {
        speaker: 'A',
        jp: 'ルームメイトと家事の予定を決めたいですね。',
        id: 'Kita perlu menentukan jadwal pekerjaan rumah bersama teman sekamar ya.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。私は料理が好きですから、晩ごはんを作りますよ。',
        id: 'Betul. Karena saya suka memasak, saya yang akan membuat makan malam.',
      },
      {
        speaker: 'A',
        jp: '助かります。じゃ、私が部屋の___1___しますね。',
        id: 'Sangat membantu. Kalau begitu, saya yang membersihkan kamar ya.',
      },
      {
        speaker: 'B',
        jp: '___2___はいつにしましょうか。一週間に二回ぐらい必要ですね。',
        id: 'Mencuci baju sebaiknya kapan ya? Perlu sekitar dua kali seminggu ya.',
      },
      {
        speaker: 'A',
        jp: '___3___はどうですか。私が水曜日にします。',
        id: 'Bagaimana dengan hari Rabu dan Sabtu? Saya yang melakukannya hari Rabu.',
      },
      {
        speaker: 'B',
        jp: 'いいですね。じゃ、土曜日は私が洗濯します。',
        id: 'Bagus. Kalau begitu, hari Sabtu saya yang mencuci baju.',
      },
    ],
    answers: ['掃除を', '洗濯', '水曜日と土曜日'],
    distractors: ['料理を', '買い物', '月曜日だけ'],
    exp: '「掃除を」(bersih-bersih + partikel を) berpasangan dengan 「します」 untuk kamar; 「洗濯」(mencuci baju) sesuai dengan konteks kalimat terakhir B 「土曜日は私が洗濯します」; 「水曜日と土曜日」(Rabu dan Sabtu) cocok dengan frekuensi dua kali seminggu dan pembagian hari di dialog.',
    level: 'hard',
  },
  {
    title: 'Rencana Libur Panjang dan Perbandingan Transportasi',
    lines: [
      {
        speaker: 'A',
        jp: '___1___は四日間もありますね。どこかへ行きますか。',
        id: 'Libur bulan depan ada empat hari juga ya. Apakah mau pergi ke suatu tempat?',
      },
      {
        speaker: 'B',
        jp: 'はい、温泉へ行こうと思っています。',
        id: 'Ya, saya berencana pergi ke pemandian air panas.',
      },
      {
        speaker: 'A',
        jp: 'バスで行きますか、電車で行きますか。',
        id: 'Mau pergi naik bus atau naik kereta?',
      },
      {
        speaker: 'B',
        jp: 'バスは___2___安いですが、時間が少しかかります。',
        id: 'Bus lebih murah dibanding kereta, tetapi memakan waktu sedikit lebih lama.',
      },
      {
        speaker: 'A',
        jp: 'どのぐらい___3___か。',
        id: 'Memakan waktu kira-kira berapa lama?',
      },
      {
        speaker: 'B',
        jp: '三時間ぐらいかかります。でも、景色を見ながら行くのも楽しいですよ。',
        id: 'Memakan waktu sekitar tiga jam. Tapi pergi sambil melihat pemandangan juga menyenangkan kok.',
      },
    ],
    answers: ['来月の休み', '電車より', 'かかります'],
    distractors: ['先週の休み', 'バスより', '歩きます'],
    exp: '「来月の休み」(libur bulan depan) sesuai dengan rencana mendatang 「行きますか」; 「電車より」(dibanding kereta) membandingkan harga bus dengan kereta; 「かかります」(memakan waktu) menanyakan durasi perjalanan yang dijawab 「三時間ぐらいかかります」.',
    level: 'hard',
  },
  {
    title: 'Menyiapkan Hadiah Kejutan untuk Ulang Tahun Sahabat',
    lines: [
      {
        speaker: 'A',
        jp: '今週の土曜日はケンさんの___1___ですね。',
        id: 'Hari Sabtu minggu ini adalah hari ulang tahun Ken-san ya.',
      },
      {
        speaker: 'B',
        jp: 'ええ、何かプレゼントを___2___か。',
        id: 'Ya, bagaimana kalau kita memberinya hadiah sesuatu?',
      },
      {
        speaker: 'A',
        jp: 'ケンさんはいつも時計を気にしていますから、新しい時計はどうですか。',
        id: 'Karena Ken-san selalu memperhatikan waktu, bagaimana kalau jam tangan baru?',
      },
      {
        speaker: 'B',
        jp: 'いいですね。でも、いつ買いに行きますか。',
        id: 'Bagus tuh. Tapi kapan kita pergi membelinya?',
      },
      {
        speaker: 'A',
        jp: '明日の授業のあとで、いっしょにデパートへ___3___。',
        id: 'Setelah kuliah besok, mari kita pergi membeli bersama ke department store.',
      },
      {
        speaker: 'B',
        jp: 'わかりました。四時に学校の門の前で待っていますね。',
        id: 'Baik. Saya tunggu jam empat di depan gerbang sekolah ya.',
      },
    ],
    answers: ['誕生日', 'あげましょう', '買いに行きましょう'],
    distractors: ['休み', 'もらいましょう', '売りに行きましょう'],
    exp: '「誕生日」(ulang tahun) sesuai dengan konteks memberi hadiah; 「あげましょう」(mari memberi) dipakai saat memberi hadiah kepada orang lain; 「買いに行きましょう」(mari pergi membeli) menjawab pertanyaan 「いつ買いに行きますか」.',
    level: 'hard',
  },
  {
    title: 'Pengalaman Lupa Menyetel Jam dan Terlambat Kuliah',
    lines: [
      {
        speaker: 'A',
        jp: '___1___、授業に遅れてしまいました。',
        id: 'Kemarin pagi, saya terlambat masuk kuliah.',
      },
      {
        speaker: 'B',
        jp: 'えっ、めずらしいですね。どうしたんですか。',
        id: 'Eh, jarang sekali ya. Kenapa bisa begitu?',
      },
      {
        speaker: 'A',
        jp: '電池が切れて、部屋の時計が___2___。',
        id: 'Baterainya habis, jadi jam di kamar saya berhenti.',
      },
      {
        speaker: 'B',
        jp: 'それは大変でしたね。何時に気づきましたか。',
        id: 'Wah gawat ya. Jam berapa kamu menyadarinya?',
      },
      {
        speaker: 'A',
        jp: '携帯を見て、もう八時半だとわかりました。これからは___3___。',
        id: 'Setelah melihat ponsel, baru tahu ternyata sudah jam setengah sembilan. Mulai sekarang saya akan berhati-hati.',
      },
      {
        speaker: 'B',
        jp: '時計と携帯の両方を使うと安心ですね。',
        id: 'Kalau memakai jam dan ponsel sekaligus jadi lebih tenang ya.',
      },
    ],
    answers: ['昨日の朝', '止まっていました', '気をつけます'],
    distractors: ['明日の朝', '動いていました', '忘れます'],
    exp: '「昨日の朝」(kemarin pagi) sesuai dengan bentuk lampau 「遅れてしまいました」; 「止まっていました」(sudah berhenti) menjelaskan kondisi jam yang kehabisan baterai; 「気をつけます」(akan berhati-hati) menyatakan tekad agar tidak terlambat lagi.',
    level: 'hard',
  },
  {
    title: 'Menyusun Jadwal Belajar Bahasa Jepang di Sela-Sela Kerja',
    lines: [
      {
        speaker: 'A',
        jp: '毎日忙しいのに、いつ日本語を勉強していますか。',
        id: 'Padahal setiap hari sibuk, kapan kamu belajar bahasa Jepang?',
      },
      {
        speaker: 'B',
        jp: '朝___1___、三十分だけ漢字を覚えています。',
        id: 'Pagi hari sebelum bekerja, saya menghafal kanji selama tiga puluh menit saja.',
      },
      {
        speaker: 'A',
        jp: 'すごいですね。昼間も勉強しますか。',
        id: 'Hebat ya. Apakah siang hari juga belajar?',
      },
      {
        speaker: 'B',
        jp: 'ええ、会社へ行く___2___日本語の音声を聞きます。',
        id: 'Ya, di dalam kereta saat pergi ke kantor saya mendengarkan audio bahasa Jepang.',
      },
      {
        speaker: 'A',
        jp: '夜の時間はどう使っていますか。',
        id: 'Waktu malam hari dipakai bagaimana?',
      },
      {
        speaker: 'B',
        jp: '___3___少し文法の問題を解いてから寝ます。',
        id: 'Sebelum tidur, saya mengerjakan sedikit soal tata bahasa lalu tidur.',
      },
    ],
    answers: ['仕事の前に', '電車の中で', '寝る前に'],
    distractors: ['仕事のあとで', '部屋の中で', '起きたあとで'],
    exp: '「仕事の前に」(sebelum kerja) cocok dengan rutinitas pagi; 「電車の中で」(di dalam kereta) sesuai dengan kalimat 「会社へ行く...」; 「寝る前に」(sebelum tidur) berpasangan alami dengan 「〜てから寝ます」.',
    level: 'hard',
  },
  {
    title: 'Mencocokkan Kalender untuk Acara Makan Malam Bersama',
    lines: [
      {
        speaker: 'A',
        jp: '来週、クラスの友達と晩ごはんを食べに行きませんか。',
        id: 'Minggu depan, mau pergi makan malam bersama teman-teman kelas tidak?',
      },
      {
        speaker: 'B',
        jp: 'いいですね。ちょっと___1___見ますね。',
        id: 'Bagus tuh. Sebentar saya lihat kalender dulu ya.',
      },
      {
        speaker: 'A',
        jp: '水曜日の夜は___2___ひまだと言っていましたよ。',
        id: 'Katanya hari Rabu malam semua orang senggang lho.',
      },
      {
        speaker: 'B',
        jp: '水曜日ですね。私も六時にアルバイトが終わります。',
        id: 'Hari Rabu ya. Kerja paruh waktu saya juga selesai jam enam.',
      },
      {
        speaker: 'A',
        jp: 'ちょうどいいですね。じゃ、___3___にしましょうか。',
        id: 'Pas sekali ya. Kalau begitu, bagaimana kalau mulai jam tujuh?',
      },
      {
        speaker: 'B',
        jp: 'はい、七時なら間に合います。楽しみにしています。',
        id: 'Ya, kalau jam tujuh pasti sempat. Saya menantikannya.',
      },
    ],
    answers: ['カレンダーを', 'みんな', '七時から'],
    distractors: ['辞書を', 'だれも', '五時から'],
    exp: '「カレンダーを」(kalender + partikel を) objek yang tepat untuk 「見ます」 saat mengecek jadwal; 「みんな」(semua orang) sesuai dengan kalimat positif 「ひまだと言っていました」; 「七時から」(mulai jam tujuh) cocok dengan jawaban B 「七時なら」 setelah selesai kerja jam enam.',
    level: 'hard',
  },
  {
    title: 'Menghabiskan Hari Libur Nasional di Rumah vs Keluar',
    lines: [
      {
        speaker: 'A',
        jp: '来週の月曜日は祝日ですね。___1___何をしますか。',
        id: 'Hari Senin minggu depan adalah hari libur nasional ya. Di hari libur mau melakukan apa?',
      },
      {
        speaker: 'B',
        jp: '今週はとても疲れましたから、___2___ゆっくり休みたいです。',
        id: 'Karena minggu ini sangat capek, saya ingin beristirahat dengan santai di rumah.',
      },
      {
        speaker: 'A',
        jp: 'そうですか。映画を見たり本を読んだりしますか。',
        id: 'Begitu ya. Apakah akan menonton film atau membaca buku?',
      },
      {
        speaker: 'B',
        jp: 'ええ。でも、午後から少し公園へ散歩に行こうかなと思っています。',
        id: 'Ya. Tapi mulai sore saya berpikir mungkin mau pergi jalan-jalan sebentar ke taman.',
      },
      {
        speaker: 'A',
        jp: 'もしよかったら、いっしょに___3___か。',
        id: 'Kalau kamu mau, bagaimana kalau kita keluar bersama?',
      },
      {
        speaker: 'B',
        jp: 'いいですね。三時ごろ公園の入り口で会いましょう。',
        id: 'Boleh juga. Mari bertemu sekitar jam tiga di pintu masuk taman.',
      },
    ],
    answers: ['休みは', '家で', '出かけません'],
    distractors: ['仕事は', '会社で', '帰りません'],
    exp: '「休みは」(pada hari libur) melanjutkan topik hari libur nasional; 「家で」(di rumah) sesuai dengan keinginan beristirahat dengan santai; 「出かけません」(tidakkah keluar/jalan-jalan) membentuk ajakan sopan 「出かけませんか」.',
    level: 'hard',
  },
  {
    title: 'Mengevaluasi Jadwal Kuliah Semester Baru',
    lines: [
      {
        speaker: 'A',
        jp: '新しい学期の時間割はどうですか。',
        id: 'Bagaimana jadwal kuliah semester baru?',
      },
      {
        speaker: 'B',
        jp: '___1___朝から夕方まで授業が四つもあって、とても忙しいです。',
        id: 'Hari Senin dari pagi sampai sore ada empat kuliah, jadi sangat sibuk.',
      },
      {
        speaker: 'A',
        jp: '一日に四つは___2___ね。ひまな日はありますか。',
        id: 'Empat kuliah dalam sehari berat sekali ya. Apakah ada hari yang senggang?',
      },
      {
        speaker: 'B',
        jp: '木曜日は午前中だけ授業があります。___3___ずっとひまです。',
        id: 'Hari Kamis hanya ada kuliah pagi saja. Mulai siang seterusnya senggang.',
      },
      {
        speaker: 'A',
        jp: 'それはいいですね。木曜日の午後は何をしますか。',
        id: 'Bagus ya. Kamis siang mau melakukan apa?',
      },
      {
        speaker: 'B',
        jp: '図書館で予習をしたり、友達とテニスをしたりするつもりです。',
        id: 'Saya berencana belajar persiapan di perpustakaan atau bermain tenis bersama teman.',
      },
    ],
    answers: ['月曜日は', '大変です', '午後から'],
    distractors: ['日曜日は', '簡単です', '午前から'],
    exp: '「月曜日は」(pada hari Senin) menetapkan hari kuliah yang padat; 「大変です」(berat/melelahkan) menanggapi jadwal 4 kuliah dalam sehari; 「午後から」(mulai siang) kontras dengan 「午前中だけ授業があります」.',
    level: 'hard',
  },
  {
    title: 'Pengalaman Menginap dan Perubahan Jam Tidur Saat Liburan',
    lines: [
      {
        speaker: 'A',
        jp: '___1___はどうでしたか。楽しかったですか。',
        id: 'Bagaimana libur minggu lalu? Apakah menyenangkan?',
      },
      {
        speaker: 'B',
        jp: 'ええ、友達の家に泊まって、とても楽しかったです。',
        id: 'Ya, saya menginap di rumah teman dan sangat menyenangkan.',
      },
      {
        speaker: 'A',
        jp: '夜は何をしましたか。',
        id: 'Malamnya melakukan apa?',
      },
      {
        speaker: 'B',
        jp: '___2___映画を見たり話したりして、一時ごろ寝ました。',
        id: 'Kami menonton film dan mengobrol sampai larut, lalu tidur sekitar jam satu.',
      },
      {
        speaker: 'A',
        jp: 'じゃ、月曜日の朝は起きるのが大変でしたね。',
        id: 'Berarti Senin pagi susah bangun ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、とても___3___。今週末は早く寝ます。',
        id: 'Ya, saya sangat mengantuk. Akhir pekan ini saya akan tidur lebih awal.',
      },
    ],
    answers: ['先週の休み', '遅くまで', '眠かったです'],
    distractors: ['来週の休み', '早くから', '寒かったです'],
    exp: '「先週の休み」(libur minggu lalu) cocok dengan bentuk lampau 「どうでしたか」; 「遅くまで」(sampai larut) menjelaskan aktivitas hingga tidur jam satu; 「眠かったです」(mengantuk - bentuk lampau) sesuai dengan kurang tidur saat Senin pagi.',
    level: 'hard',
  },
  {
    title: 'Menggunakan Aplikasi Kalender di Ponsel untuk Mengatur Waktu',
    lines: [
      {
        speaker: 'A',
        jp: '林さんはいつも予定をどうやって覚えていますか。',
        id: 'Hayashi-san, biasanya bagaimana cara mengingat jadwal?',
      },
      {
        speaker: 'B',
        jp: '前は手帳に書いていましたが、今は___1___管理しています。',
        id: 'Dulu saya menulis di buku catatan, tapi sekarang saya mengaturnya dengan ponsel.',
      },
      {
        speaker: 'A',
        jp: '手帳よりいいですか。',
        id: 'Apakah lebih bagus daripada buku catatan?',
      },
      {
        speaker: 'B',
        jp: 'ええ、いつでも見られますし、音で知らせてくれますから___2___。',
        id: 'Ya, bisa dilihat kapan saja dan memberi tahu dengan suara, jadi praktis.',
      },
      {
        speaker: 'A',
        jp: 'なるほど。そうすれば大事な約束も___3___ね。',
        id: 'Begitu ya. Kalau begitu janji penting juga tidak akan lupa ya.',
      },
      {
        speaker: 'B',
        jp: 'はい、先週から一度も遅刻していませんよ。',
        id: 'Ya, sejak minggu lalu saya tidak pernah terlambat sekali pun lho.',
      },
    ],
    answers: ['携帯で', '便利です', '忘れません'],
    distractors: ['鉛筆で', '不便です', '覚えません'],
    exp: '「携帯で」(dengan ponsel) menunjukkan alat pengatur jadwal yang bisa berbunyi; 「便利です」(praktis) menyimpulkan kelebihan ponsel dibanding buku catatan; 「忘れません」(tidak akan lupa) sesuai dengan manfaat pengingat suara.',
    level: 'hard',
  },
  {
    title: 'Menyambut Bulan Baru dengan Target Rutinitas Lebih Sehat',
    lines: [
      {
        speaker: 'A',
        jp: 'もうすぐ今月が終わりますね。___1___何か新しいことを始めますか。',
        id: 'Sebentar lagi bulan ini berakhir ya. Mulai bulan depan apakah mau memulai sesuatu yang baru?',
      },
      {
        speaker: 'B',
        jp: 'はい、健康のために毎朝六時に起きて散歩するつもりです。',
        id: 'Ya, demi kesehatan saya berencana bangun jam enam setiap pagi dan jalan kaki.',
      },
      {
        speaker: 'A',
        jp: 'いいですね。毎日どのぐらい歩きますか。',
        id: 'Bagus ya. Setiap hari mau jalan kaki kira-kira berapa lama?',
      },
      {
        speaker: 'B',
        jp: 'だいたい___2___ぐらい歩こうと思っています。',
        id: 'Saya berpikir ingin berjalan sekitar tiga puluh menit.',
      },
      {
        speaker: 'A',
        jp: '夜も早く寝たほうがいいですよ。',
        id: 'Malam hari juga sebaiknya tidur lebih awal lho.',
      },
      {
        speaker: 'B',
        jp: 'そうですね。十一時前に寝て、この習慣をずっと___3___。',
        id: 'Betul juga. Saya ingin tidur sebelum jam sebelas dan terus melanjutkan kebiasaan ini.',
      },
    ],
    answers: ['来月から', '三十分', '続けたいです'],
    distractors: ['先月から', '三時間', 'やめたいです'],
    exp: '「来月から」(mulai bulan depan) sesuai dengan kalimat 「もうすぐ今月が終わります」; 「三十分」(30 menit) adalah durasi jalan pagi yang wajar sebelum beraktivitas; 「続けたいです」(ingin melanjutkan) menyatakan harapan menjaga kebiasaan sehat.',
    level: 'hard',
  },
];
