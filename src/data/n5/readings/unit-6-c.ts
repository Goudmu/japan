import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_6_C: QuizReadingRaw[] = [
  {
    title: 'Pengumuman Bus Wisata ke Pegunungan',
    titleJp: '山への 観光バスの お知らせ',
    level: 'medium',
    paragraphs: [
      {
        jp: '今度の 日曜日に、山へ 行く 観光バスが 出ます。バスは 駅の 東口から 午前 八時に 出発します。バス停は 銀行の 前に あります。みなさんは 七時四十五分までに バス停へ 来てください。八時に バスが 出ますから、遅れないでください。',
        id: 'Hari Minggu nanti, bus wisata yang pergi ke pegunungan akan berangkat. Bus berangkat dari Pintu Timur stasiun pada pukul 08.00 pagi. Halte bus berada di depan bank. Semuanya, harap datang ke halte bus paling lambat pukul 07.45. Karena bus berangkat pukul 08.00, tolong jangan terlambat.',
      },
      {
        jp: 'バスの 切符は 駅の 窓口で 買う ことが できます。切符は 一人 千五百円です。当日 バスの中で 買う ことは できませんから、土曜日の 夕方までに 買ってください。子どもは 七百円です。買った 切符は なくさないように してください。',
        id: 'Tiket bus dapat dibeli di loket stasiun. Harga tiketnya 1.500 yen per orang. Karena tidak bisa membeli di dalam bus pada hari-H, harap beli paling lambat Sabtu sore. Untuk anak-anak harganya 700 yen. Harap berhati-hati agar tiket yang sudah dibeli tidak hilang.',
      },
      {
        jp: '山までは バスで 二時間ぐらい かかります。途中で 一度 トイレの ために 止まります。山の上は 少し 寒いですから、暖かい 服を 持って 来た ほうが いいです。昼ご飯は 山の レストランで 食べます。夕方 六時に 駅へ 戻ります。',
        id: 'Perjalanan ke pegunungan memakan waktu sekitar dua jam dengan bus. Di tengah jalan, bus akan berhenti satu kali untuk ke toilet. Karena di atas gunung agak dingin, sebaiknya membawa pakaian hangat. Makan siang akan dilakukan di restoran di gunung. Pada pukul 18.00 sore, bus akan kembali ke stasiun.',
      },
    ],
    questions: [
      {
        questionJp: 'バス停は どこに ありますか。',
        questionId: 'Di manakah letak halte busnya?',
        options: [
          '駅の 東口の 銀行の 前',
          '駅の 西口の 郵便局の 前',
          '山の レストランの 後ろ',
          '駅の 窓口の 隣',
        ],
        optionsId: [
          'Di depan bank di Pintu Timur stasiun',
          'Di depan kantor pos di Pintu Barat stasiun',
          'Di belakang restoran di gunung',
          'Di sebelah loket stasiun',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan bahwa bus berangkat dari Pintu Timur (東口) dan halte bus berada di depan bank (銀行の 前).',
      },
      {
        questionJp: 'バスの 切符は いつ どこで 買いますか。',
        questionId: 'Kapan dan di mana tiket bus harus dibeli?',
        options: [
          '日曜日の 朝、バスの中で 買います',
          '日曜日の 夕方、山で 買います',
          '土曜日の 夕方までに、駅の 窓口で 買います',
          '土曜日の 朝、銀行で 買います',
        ],
        optionsId: [
          'Minggu pagi, beli di dalam bus',
          'Minggu sore, beli di gunung',
          'Paling lambat Sabtu sore, beli di loket stasiun',
          'Sabtu pagi, beli di bank',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menjelaskan tiket dibeli di loket stasiun (駅の 窓口) paling lambat Sabtu sore (土曜日の 夕方までに) karena tidak bisa dibeli di dalam bus pada hari-H.',
      },
      {
        questionJp: 'お知らせの 内容と 合っている ものは どれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan isi pengumuman?',
        options: [
          'バスは 午前 七時四十五分に 出発します',
          '山の上は 少し 寒いですから、暖かい 服が いいです',
          'バスは 途中で 一度も 止まりません',
          '駅へ 戻るのは 夕方 五時です',
        ],
        optionsId: [
          'Bus berangkat pada pukul 07.45 pagi',
          'Di atas gunung agak dingin, jadi sebaiknya bawa pakaian hangat',
          'Bus tidak berhenti sama sekali di tengah jalan',
          'Kembali ke stasiun pada pukul 17.00 sore',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyatakan bahwa di atas gunung agak dingin sehingga sebaiknya membawa pakaian hangat (暖かい 服を 持って 来た ほうが いいです).',
      },
    ],
  },
  {
    title: 'Bertanya Jalan di Pos Polisi Dekat Stasiun',
    titleJp: '駅の 近くの 交番で 道を 聞く',
    level: 'hard',
    paragraphs: [
      {
        jp: 'きのう、わたしは 仕事で 初めて 桜町へ 行きました。駅から 予約した ホテルまで 歩いて 行く つもりでした。しかし、駅の 北口を 出てから、どちらへ 行けば いいか 分かりませんでした。地図を 見ましたが、新しい 建物が 多くて とても 難しかったです。それで、駅の すぐ 隣に ある 交番へ 入りました。',
        id: 'Kemarin, saya pergi ke Sakuramachi untuk pertama kalinya karena pekerjaan. Saya berencana berjalan kaki dari stasiun ke hotel yang sudah dipesan. Namun, setelah keluar dari Pintu Utara stasiun, saya tidak tahu harus pergi ke arah mana. Saya sudah melihat peta, tetapi karena banyak gedung baru, sangat sulit dipahami. Oleh karena itu, saya masuk ke pos polisi yang ada tepat di sebelah stasiun.',
      },
      {
        jp: '交番には 親切な 警察官が 二人 いました。わたしは 「すみません、みどりホテルへ 行きたいのですが」と 聞きました。警察官は 地図を 見ながら、分かりやすく 教えて くれました。「この 道を 北へ まっすぐ 行って、二つ目の 交差点を 左へ 曲がってください。すると、右側に 郵便局が ありますよ」と 言いました。',
        id: 'Di pos polisi ada dua orang petugas polisi yang ramah. Saya bertanya, "Permisi, saya ingin pergi ke Hotel Midori." Sambil melihat peta, petugas polisi menjelaskan dengan mudah dipahami. Beliau berkata, "Jalan lurus ke utara di jalan ini, lalu belok kiri di persimpangan kedua. Nanti di sebelah kanan ada kantor pos."',
      },
      {
        jp: '「ホテルは その 郵便局の 向かいに あります。ホテルの 隣には 大きい 銀行が ありますから、すぐ 分かりますよ」と 教えて くれました。わたしは 「ありがとう ございました」と 言って、交番を 出ました。歩いて 十分ぐらいで、無事に ホテルに 着く ことが できました。迷った ときは、すぐ 交番で 聞く ほうが いいと 思いました。',
        id: 'Beliau juga menjelaskan, "Hotelnya ada di seberang kantor pos itu. Di sebelah hotel ada bank besar, jadi Anda akan langsung tahu." Saya mengucapkan "Terima kasih banyak" lalu keluar dari pos polisi. Dengan berjalan kaki sekitar sepuluh menit, saya berhasil sampai di hotel dengan selamat. Saya berpikir bahwa saat tersesat, sebaiknya langsung bertanya di pos polisi.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしが 交番へ 入ったのは どうしてですか。',
        questionId: 'Mengapa saya masuk ke pos polisi?',
        options: [
          '財布を なくしたからです',
          'ホテルの 予約を 忘れたからです',
          '駅の 場所が 分からなかったからです',
          'ホテルまでの 道が 分からなかったからです',
        ],
        optionsId: [
          'Karena kehilangan dompet',
          'Karena lupa memesan hotel',
          'Karena tidak tahu lokasi stasiun',
          'Karena tidak tahu jalan menuju hotel',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menyebutkan setelah keluar dari Pintu Utara, ia tidak tahu arah ke hotel dan peta sulit dipahami karena banyak gedung baru, sehingga ia masuk ke pos polisi.',
      },
      {
        questionJp: 'みどりホテルへ 行くには、二つ目の 交差点を どう しますか。',
        questionId: 'Untuk pergi ke Hotel Midori, apa yang harus dilakukan di persimpangan kedua?',
        options: [
          '左へ 曲がります',
          '右へ 曲がります',
          'まっすぐ 行きます',
          '南へ 戻ります',
        ],
        optionsId: [
          'Belok ke kiri',
          'Belok ke kanan',
          'Jalan lurus terus',
          'Kembali ke selatan',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf 2, polisi berkata untuk berjalan lurus ke utara lalu belok kiri di persimpangan kedua (二つ目の 交差点を 左へ 曲がってください).',
      },
      {
        questionJp: 'みどりホテルは どこに ありますか。',
        questionId: 'Di manakah letak Hotel Midori?',
        options: [
          '駅の すぐ 隣に あります',
          '郵便局の 後ろに あります',
          '郵便局の 向かいで、銀行の 隣に あります',
          '交番の 前に あります',
        ],
        optionsId: [
          'Tepat di sebelah stasiun',
          'Di belakang kantor pos',
          'Di seberang kantor pos dan di sebelah bank',
          'Di depan pos polisi',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menjelaskan bahwa hotel berada di seberang kantor pos (郵便局の 向かい) dan di sebelah hotel ada bank besar (ホテルの 隣には 大きい 銀行).',
      },
    ],
  },
  {
    title: 'Aturan Parkir Sepeda di Depan Stasiun',
    titleJp: '駅前の 自転車 駐車場の ルール',
    level: 'hard',
    paragraphs: [
      {
        jp: '南駅の 南口に 新しい 自転車の 駐車場が できました。ここは 朝 五時から 夜 十二時まで 使う ことが できます。毎日 たくさんの 人が 自転車で 駅へ 来ます。ですから、駅の 前や 銀行の 前には 自転車を 止めないでください。そこに 止めると、歩く 人の じゃまに なります。',
        id: 'Tempat parkir sepeda baru telah dibuat di Pintu Selatan Stasiun Minami. Tempat ini dapat digunakan dari pukul 05.00 pagi hingga pukul 12.00 malam. Setiap hari banyak orang datang ke stasiun dengan sepeda. Oleh karena itu, jangan memarkir sepeda di depan stasiun atau di depan bank. Jika parkir di sana, akan mengganggu orang yang berjalan kaki.',
      },
      {
        jp: '駐車場を 使う ときは、入り口の 機械で 切符を 買わなければ なりません。一日 百円です。毎日 使う 人は、一か月の 切符を 買う ほうが 安いです。一か月の 切符は 二千円です。一か月の 切符は、駐車場の 事務所で 買う ことが できます。',
        id: 'Saat menggunakan tempat parkir, Anda harus membeli tiket di mesin pintu masuk. Biayanya 100 yen per hari. Bagi orang yang menggunakannya setiap hari, membeli tiket satu bulan lebih murah. Tiket satu bulan harganya 2.000 yen. Tiket satu bulan dapat dibeli di kantor pengelola tempat parkir.',
      },
      {
        jp: '駐車場は 一階と 二階が あります。一階は 一日 使う 人の 場所です。一か月の 切符を 持って いる 人は、二階に 自転車を 止めてください。また、雨の 日は すべりやすいですから、駐車場の 中では 自転車から 降りて 歩いてください。みなさんが 気持ちよく 使えるように、ルールを 守りましょう。',
        id: 'Tempat parkir memiliki lantai satu dan lantai dua. Lantai satu adalah area untuk pengguna harian. Orang yang memiliki tiket satu bulan harap memarkir sepeda di lantai dua. Selain itu, pada hari hujan lantainya mudah licin, jadi di dalam tempat parkir harap turun dari sepeda dan berjalan kaki. Mari patuhi aturan agar semua orang dapat menggunakannya dengan nyaman.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして 銀行の 前に 自転車を 止めては いけませんか。',
        questionId: 'Mengapa tidak boleh memarkir sepeda di depan bank?',
        options: [
          '銀行が すぐ 閉まるからです',
          '歩く 人の じゃまに なるからです',
          'お金が 高く なるからです',
          '自転車が ぬれるからです',
        ],
        optionsId: [
          'Karena bank segera tutup',
          'Karena akan mengganggu pejalan kaki',
          'Karena biayanya menjadi mahal',
          'Karena sepeda akan basah',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menjelaskan agar tidak parkir di depan stasiun atau bank karena akan mengganggu pejalan kaki (歩く 人の じゃまに なります).',
      },
      {
        questionJp: '一か月の 切符を 持って いる 人は、どこに 自転車を 止めますか。',
        questionId: 'Di mana pemilik tiket satu bulan memarkir sepedanya?',
        options: [
          '駅の 南口の 前',
          '駐車場の 入り口の 外',
          '駐車場の 一階',
          '駐車場の 二階',
        ],
        optionsId: [
          'Di depan Pintu Selatan stasiun',
          'Di luar pintu masuk tempat parkir',
          'Di lantai satu tempat parkir',
          'Di lantai dua tempat parkir',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyatakan bahwa pemegang tiket satu bulan harus memarkir sepedanya di lantai dua (二階に 自転車を 止めてください).',
      },
      {
        questionJp: '駐車場の 中で して いい ことは どれですか。',
        questionId: 'Manakah hal yang boleh/benar dilakukan di dalam tempat parkir?',
        options: [
          '自転車から 降りて 歩く こと',
          '一か月の 切符を 機械で 買う こと',
          '夜 一時に 自転車を 出す こと',
          '雨の 日に 自転車に 乗って 走る こと',
        ],
        optionsId: [
          'Turun dari sepeda dan berjalan kaki',
          'Membeli tiket bulanan di mesin',
          'Mengeluarkan sepeda pada pukul 01.00 malam',
          'Mengendarai sepeda di hari hujan',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 meminta pengguna turun dari sepeda dan berjalan kaki di dalam tempat parkir (自転車から 降りて 歩いてください). Tiket bulanan dibeli di kantor, jam buka sampai jam 12 malam.',
      },
    ],
  },
  {
    title: 'Perjalanan Akhir Pekan ke Hokkaido dengan Pesawat',
    titleJp: '飛行機で 北海道へ 行く 週末',
    level: 'hard',
    paragraphs: [
      {
        jp: '来週の 土曜日と 日曜日に、友達と 二人で 北海道へ 旅行に 行きます。電車で 行くと 時間が とても かかりますから、飛行機で 行く ことにしました。飛行機の 切符は 先月 インターネットで 買いました。朝 七時に うちを 出て、地下鉄で 空港まで 行きます。地下鉄の 駅は うちの 近くに あって、とても 便利です。',
        id: 'Hari Sabtu dan Minggu depan, saya dan teman berdua akan pergi berwisata ke Hokkaido. Karena pergi dengan kereta memakan waktu sangat lama, kami memutuskan pergi dengan pesawat. Tiket pesawat sudah kami beli bulan lalu lewat internet. Kami akan keluar rumah pukul 07.00 pagi dan pergi ke bandara dengan kereta bawah tanah. Stasiun kereta bawah tanah ada di dekat rumah saya sehingga sangat praktis.',
      },
      {
        jp: '飛行機は 九時半に 出発しますから、八時半までに 空港に 着く 予定です。空港で 荷物を 預けてから、コーヒーを 飲もうと 思います。北海道の 空港に 着いたら、そこから バスで 札幌の ホテルへ 行きます。ホテルは 札幌駅の 東側に あります。荷物を ホテルに 置いてから、おいしい ラーメンを 食べに 行きます。',
        id: 'Karena pesawat berangkat pukul 09.30, kami berencana tiba di bandara paling lambat pukul 08.30. Setelah menitipkan bagasi di bandara, saya berpikir untuk minum kopi. Setibanya di bandara Hokkaido, dari sana kami akan naik bus ke hotel di Sapporo. Hotelnya berada di sebelah timur Stasiun Sapporo. Setelah menaruh barang di hotel, kami akan pergi makan ramen yang lezat.',
      },
      {
        jp: '日曜日の 午前中は、バスで 有名な 公園や 市場へ 行く つもりです。市場で 家族の ための お土産を 買いたいです。帰りの 飛行機は 夕方 六時ですから、四時ごろ 空港へ 行きます。短い 旅行ですが、とても 楽しみです。帰ったら、会社の 人にも お土産を あげようと 思います。',
        id: 'Pada Minggu pagi, kami berencana pergi ke taman terkenal dan pasar dengan bus. Di pasar, saya ingin membeli oleh-oleh untuk keluarga. Karena pesawat pulang berangkat pukul 18.00 sore, kami akan pergi ke bandara sekitar pukul 16.00. Meskipun perjalanan singkat, saya sangat menantikannya. Setelah pulang, saya juga berencana memberi oleh-oleh kepada rekan kerja.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして 飛行機で 北海道へ 行きますか。',
        questionId: 'Mengapa mereka pergi ke Hokkaido dengan pesawat?',
        options: [
          '飛行機の 切符が とても 安かったからです',
          '空港が うちの すぐ 隣に あるからです',
          '電車で 行くと 時間が とても かかるからです',
          '友達が 電車に 乗りたくなかったからです',
        ],
        optionsId: [
          'Karena tiket pesawat sangat murah',
          'Karena bandara tepat di sebelah rumah',
          'Karena pergi dengan kereta memakan waktu sangat lama',
          'Karena teman tidak ingin naik kereta',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menyebutkan alasan memilih pesawat adalah karena pergi dengan kereta memakan waktu sangat lama (電車で 行くと 時間が とても かかりますから).',
      },
      {
        questionJp: '北海道の 空港に 着いてから、最初に どこへ 行きますか。',
        questionId: 'Setelah tiba di bandara Hokkaido, ke mana mereka pergi pertama kali?',
        options: [
          '市場へ お土産を 買いに 行きます',
          'バスで 札幌の ホテルへ 行きます',
          '有名な 公園へ 散歩に 行きます',
          '空港の 中で ラーメンを 食べます',
        ],
        optionsId: [
          'Pergi ke pasar untuk membeli oleh-oleh',
          'Pergi ke hotel di Sapporo dengan bus',
          'Pergi jalan-jalan ke taman terkenal',
          'Makan ramen di dalam bandara',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyebutkan setelah tiba di bandara Hokkaido, mereka naik bus ke hotel di Sapporo terlebih dahulu (そこから バスで 札幌の ホテルへ 行きます) untuk menaruh barang.',
      },
      {
        questionJp: '帰りの 飛行機は 何時に 出発しますか。',
        questionId: 'Pukul berapa pesawat pulang berangkat?',
        options: [
          '午前 八時半',
          '午前 九時半',
          '夕方 四時',
          '夕方 六時',
        ],
        optionsId: [
          'Pukul 08.30 pagi',
          'Pukul 09.30 pagi',
          'Pukul 16.00 sore',
          'Pukul 18.00 sore',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyatakan bahwa pesawat pulang berangkat pukul 18.00 sore (帰りの 飛行機は 夕方 六時です), sedangkan pukul 16.00 adalah waktu pergi ke bandara.',
      },
    ],
  },
  {
    title: 'Mengirim Paket dan ke Bank Sebelum Berangkat',
    titleJp: '旅行の 前の 郵便局と 銀行',
    level: 'hard',
    paragraphs: [
      {
        jp: 'あしたから 三日間、京都へ 旅行に 行きます。それで、今日は 仕事の あとで 郵便局と 銀行へ 行かなければ なりません。まず、大きい かばんを 郵便局から 京都の ホテルへ 送ります。重い 荷物を 持って 電車に 乗るのは 大変だからです。郵便局は デパートの 後ろに あります。',
        id: 'Mulai besok, saya akan pergi berwisata ke Kyoto selama tiga hari. Oleh karena itu, hari ini setelah bekerja saya harus pergi ke kantor pos dan bank. Pertama, saya akan mengirim tas besar dari kantor pos ke hotel di Kyoto. Itu karena naik kereta sambil membawa barang berat sangat merepotkan. Kantor pos berada di belakang department store.',
      },
      {
        jp: '次に、郵便局の 隣に ある 銀行へ 行きます。旅行で 使う お金を 銀行から 出さなければ なりません。銀行は 午後 三時に 閉まりますが、ATMは 夜 九時まで 使う ことが できます。仕事が 終わるのは 五時ですから、わたしは ATMを 使います。郵便局は 六時まで 開いて いますから、間に合います。',
        id: 'Berikutnya, saya akan pergi ke bank yang ada di sebelah kantor pos. Saya harus mengambil uang yang akan dipakai untuk wisata dari bank. Bank tutup pada pukul 15.00 sore, tetapi ATM dapat digunakan sampai pukul 21.00 malam. Karena pekerjaan selesai pukul 17.00, saya akan menggunakan ATM. Kantor pos buka sampai pukul 18.00, jadi saya masih sempat.',
      },
      {
        jp: '郵便局と 銀行の あとで、駅へ 行って 新幹線の 切符を 買います。あしたの 朝は 駅が とても 混みますから、今日 買って おく ほうが いいです。切符を 買ったら、すぐ うちに 帰って 早く 寝ます。あしたは 六時に 起きて、七時の 新幹線に 乗ります。忘れ物を しないように、今晩 よく 確認します。',
        id: 'Setelah dari kantor pos dan bank, saya akan pergi ke stasiun untuk membeli tiket Shinkansen. Karena besok pagi stasiun sangat ramai, lebih baik membelinya hari ini terlebih dahulu. Setelah membeli tiket, saya akan langsung pulang ke rumah dan tidur lebih awal. Besok saya bangun pukul 06.00 dan naik Shinkansen pukul 07.00. Agar tidak ada barang yang tertinggal, malam ini saya akan memeriksa dengan baik.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして 大きい かばんを 郵便局から 送りますか。',
        questionId: 'Mengapa ia mengirim tas besar melalui kantor pos?',
        options: [
          '重い 荷物を 持って 電車に 乗るのが 大変だから',
          'ホテルの 人に 頼まれたから',
          '電車に 大きい かばんを 持ち込めないから',
          '友達に お土産を 送りたいから',
        ],
        optionsId: [
          'Karena naik kereta sambil membawa barang berat sangat merepotkan',
          'Karena diminta oleh staf hotel',
          'Karena tas besar tidak boleh dibawa masuk kereta',
          'Karena ingin mengirim oleh-oleh kepada teman',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan alasan mengirim tas lewat kantor pos adalah karena naik kereta sambil membawa barang berat sangat merepotkan (重い 荷物を 持って 電車に 乗るのは 大変だからです).',
      },
      {
        questionJp: '銀行で どうして ATMを 使いますか。',
        questionId: 'Mengapa ia menggunakan ATM di bank?',
        options: [
          'ATMの ほうが 手数料が 安いから',
          '銀行の 窓口が とても 混んで いるから',
          '仕事が 終わる 五時には 銀行が 閉まって いるから',
          '郵便局の 中に ATMが あるから',
        ],
        optionsId: [
          'Karena biaya ATM lebih murah',
          'Karena loket bank sangat ramai',
          'Karena saat kerja selesai pukul 17.00 bank sudah tutup',
          'Karena ATM ada di dalam kantor pos',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyatakan bank tutup pukul 15.00, sedangkan pekerjaannya selesai pukul 17.00, sehingga ia memakai ATM yang buka sampai pukul 21.00.',
      },
      {
        questionJp: '今日、仕事が 終わってから 行く 順番は どれですか。',
        questionId: 'Manakah urutan tempat yang dikunjungi hari ini setelah selesai bekerja?',
        options: [
          '銀行 → 郵便局 → 駅',
          '駅 → 銀行 → 郵便局',
          'デパート → 駅 → 郵便局',
          '郵便局 → 銀行 → 駅',
        ],
        optionsId: [
          'Bank → Kantor pos → Stasiun',
          'Stasiun → Bank → Kantor pos',
          'Department store → Stasiun → Kantor pos',
          'Kantor pos → Bank → Stasiun',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1-3 menunjukkan urutannya: pertama ke kantor pos (まず、郵便局), berikutnya ke bank (次に、銀行), lalu ke stasiun (あとで、駅へ 行って).',
      },
    ],
  },
  {
    title: 'Tersesat di Stasiun Bawah Tanah yang Besar',
    titleJp: '大きい 地下鉄の 駅で 迷う',
    level: 'hard',
    paragraphs: [
      {
        jp: '先週の 日曜日に、わたしは 地下鉄に 乗って 友達の うちへ 遊びに 行きました。友達の うちは 町の 西に ある 駅の 近くです。その 日は 朝から 強い 雨が 降って いました。わたしは 傘と ケーキの 箱を 持って いましたから、歩くのが 少し 大変でした。',
        id: 'Hari Minggu lalu, saya naik kereta bawah tanah untuk pergi main ke rumah teman. Rumah teman berada di dekat stasiun di bagian barat kota. Hari itu sejak pagi turun hujan deras. Karena saya membawa payung dan kotak kue, berjalan kaki terasa agak sulit.',
      },
      {
        jp: '駅に 着いてから、わたしは 西口へ 出る つもりでした。しかし、その 駅は とても 広くて、出口が 十も ありました。わたしは 間違えて 北口へ 出て しまいました。外へ 出ると、見た ことが ない 大きい 道路が ありました。すぐに 階段の 下に ある 地図を 見て、間違えた ことが 分かりました。',
        id: 'Setelah tiba di stasiun, saya berencana keluar melalui Pintu Barat. Namun, stasiun itu sangat luas dan memiliki sampai sepuluh pintu keluar. Saya salah keluar melalui Pintu Utara. Saat keluar, ada jalan raya besar yang belum pernah saya lihat. Saya segera melihat peta di bawah tangga dan menyadari bahwa saya salah keluar.',
      },
      {
        jp: '西口まで 歩いて 戻ろうと 思いましたが、雨が もっと 強く なりました。それに、約束の 時間まで あと 十分しか ありませんでした。それで、北口の 前に 止まって いた タクシーに 乗りました。運転手さんに 友達の うちの 住所を 見せると、五分で 着きました。少し お金が かかりましたが、遅刻しないで よかったです。',
        id: 'Saya sempat berpikir untuk berjalan kembali ke Pintu Barat, tetapi hujan semakin deras. Selain itu, waktu hingga jam janji tinggal sepuluh menit lagi. Oleh karena itu, saya naik taksi yang sedang berhenti di depan Pintu Utara. Saat saya memperlihatkan alamat rumah teman kepada sopir, kami sampai dalam lima menit. Memang butuh sedikit biaya, tetapi syukurlah saya tidak terlambat.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしが 間違えて 出て しまったのは どの 出口ですか。',
        questionId: 'Pintu keluar manakah yang salah dimasuki/dikeluari oleh saya?',
        options: [
          '西口',
          '北口',
          '東口',
          '南口',
        ],
        optionsId: [
          'Pintu Barat',
          'Pintu Utara',
          'Pintu Timur',
          'Pintu Selatan',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyebutkan bahwa ia berniat keluar dari Pintu Barat (西口), tetapi salah keluar melalui Pintu Utara (間違えて 北口へ 出て しまいました).',
      },
      {
        questionJp: 'どうして タクシーに 乗りましたか。',
        questionId: 'Mengapa ia naik taksi?',
        options: [
          '雨が 強く なって、時間も なかったから',
          '友達が タクシーで 来てと 言ったから',
          'ケーキの 箱を 落として しまったから',
          '地下鉄が 雨で 止まって しまったから',
        ],
        optionsId: [
          'Karena hujan makin deras dan waktunya tidak cukup',
          'Karena teman menyuruh datang dengan taksi',
          'Karena menjatuhkan kotak kue',
          'Karena kereta bawah tanah berhenti akibat hujan',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menjelaskan dua alasan naik taksi: hujan makin deras (雨が もっと 強く なりました) dan waktu menuju janji tinggal sepuluh menit (あと 十分しか ありませんでした).',
      },
      {
        questionJp: 'この 話と 合っている ものは どれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan cerita ini?',
        options: [
          '友達の うちまで タクシーで 十五分 かかりました',
          'わたしは 友達の うちに 遅刻しました',
          '階段の 下の 地図を 見て、出口の 間違いに 気づきました',
          'その 日は 晴れて いて、とても 暑かったです',
        ],
        optionsId: [
          'Naik taksi ke rumah teman memakan waktu 15 menit',
          'Saya terlambat tiba di rumah teman',
          'Saya menyadari salah pintu keluar setelah melihat peta di bawah tangga',
          'Hari itu cerah dan sangat panas',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyatakan bahwa ia melihat peta di bawah tangga dan menyadari kesalahannya (階段の 下に ある 地図を 見て、間違えた ことが 分かりました).',
      },
    ],
  },
  {
    title: 'Pemberitahuan Perubahan Jadwal Kereta Malam',
    titleJp: '夜の 電車の 時間の 変更',
    level: 'hard',
    paragraphs: [
      {
        jp: 'お客様に お知らせします。今度の 日曜日の 夜、線路の 工事を します。そのため、東駅と 南駅の 間の 電車が いつもより 早く 終わります。普通は 夜の 十二時まで 電車が ありますが、日曜日は 夜の 十時が 最後の 電車です。十時より あとは、この 区間を 電車が 走りません。',
        id: 'Pemberitahuan kepada para penumpang. Hari Minggu malam nanti akan dilakukan perbaikan rel. Oleh karena itu, kereta antara Stasiun Timur dan Stasiun Selatan akan berakhir lebih awal dari biasanya. Biasanya kereta ada sampai pukul 12.00 malam, tetapi hari Minggu kereta terakhir adalah pukul 10.00 malam. Setelah pukul 10.00, kereta tidak beroperasi di rute ini.',
      },
      {
        jp: '夜の 十時から 十二時までは、電車の かわりに バスが 走ります。バスは 十五分ごとに 出発します。東駅の バス停は 交番の 前に あります。南駅の バス停は ホテルの 前に あります。電車の 切符や 定期券を 持って いる 人は、その まま バスに 乗る ことが できます。',
        id: 'Dari pukul 10.00 hingga 12.00 malam, bus akan beroperasi sebagai pengganti kereta. Bus berangkat setiap 15 menit. Halte bus Stasiun Timur ada di depan pos polisi. Halte bus Stasiun Selatan ada di depan hotel. Penumpang yang memiliki tiket kereta atau kartu langganan dapat langsung naik bus tanpa membeli lagi.',
      },
      {
        jp: 'バスは 電車より 時間が かかります。電車なら 十分ですが、バスは 二十分ぐらい かかります。ですから、夜 遅く 出かける 方は、時間に 気をつけてください。月曜日の 朝 五時からは、いつもの ように 電車が 動きます。ご迷惑を おかけしますが、よろしく お願いします。',
        id: 'Bus memakan waktu lebih lama daripada kereta. Jika dengan kereta sepuluh menit, tetapi dengan bus memakan waktu sekitar dua puluh menit. Oleh karena itu, bagi yang bepergian larut malam, harap perhatikan waktu. Mulai Senin pukul 05.00 pagi, kereta akan beroperasi seperti biasa. Mohon maaf atas ketidaknyamanannya dan terima kasih atas pengertiannya.',
      },
    ],
    questions: [
      {
        questionJp: '今度の 日曜日の 夜、どうして 電車が 早く 終わりますか。',
        questionId: 'Mengapa kereta berakhir lebih awal pada hari Minggu malam nanti?',
        options: [
          '強い 台風が 来るからです',
          'お祭りが あるからです',
          '運転手さんが 少ないからです',
          '線路の 工事を するからです',
        ],
        optionsId: [
          'Karena akan datang topan besar',
          'Karena ada festival',
          'Karena masinis sedikit',
          'Karena ada perbaikan rel',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menjelaskan alasan kereta berakhir lebih awal adalah karena adanya perbaikan rel (線路の 工事を します).',
      },
      {
        questionJp: '日曜日の 夜 十時半に 東駅から 南駅へ 行きたい 人は どう しますか。',
        questionId: 'Apa yang harus dilakukan orang yang ingin pergi dari Stasiun Timur ke Stasiun Selatan pada Minggu pukul 22.30?',
        options: [
          '最後の 電車に 乗ります',
          '交番の 前から 出る バスに 乗ります',
          'ホテルの 前から 出る 電車に 乗ります',
          '月曜日の 朝まで 待ちます',
        ],
        optionsId: [
          'Naik kereta terakhir',
          'Naik bus yang berangkat dari depan pos polisi',
          'Naik kereta yang berangkat dari depan hotel',
          'Menunggu sampai Senin pagi',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyebutkan dari pukul 22.00 sampai 24.00 ada bus pengganti, dan halte di Stasiun Timur berada di depan pos polisi (交番の 前).',
      },
      {
        questionJp: '電車の かわりに 走る バスについて、正しい ものは どれですか。',
        questionId: 'Manakah pernyataan yang benar mengenai bus pengganti kereta?',
        options: [
          '電車の 定期券が あれば、そのまま 乗れます',
          '東駅から 南駅まで 十分で 着きます',
          '三十分ごとに 出発します',
          '月曜日の 朝も ずっと 走ります',
        ],
        optionsId: [
          'Jika punya kartu langganan kereta, bisa langsung naik',
          'Dari Stasiun Timur ke Stasiun Selatan sampai dalam 10 menit',
          'Berangkat setiap 30 menit',
          'Tetap beroperasi terus pada Senin pagi',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menyatakan penumpang yang memiliki tiket kereta atau kartu langganan (定期券) dapat langsung naik bus (そのまま バスに 乗る ことが できます).',
      },
    ],
  },
  {
    title: 'Menginap di Hotel Baru di Sebelah Timur Kota',
    titleJp: '町の 東の 新しい ホテル',
    level: 'hard',
    paragraphs: [
      {
        jp: 'わたしは 先月、旅行で 青山市の 新しい ホテルに 泊まりました。その ホテルは 町の 東に あって、とても 静かな 場所でした。駅の 前の ホテルは 便利ですが、夜も 車が 多くて うるさいです。わたしは ゆっくり 休みたかったですから、駅から 少し 遠い この ホテルを 選びました。駅から ホテルまでは バスで 十分でした。',
        id: 'Bulan lalu, saya menginap di hotel baru di Kota Aoyama saat berwisata. Hotel itu berada di sebelah timur kota dan merupakan tempat yang sangat tenang. Hotel di depan stasiun memang praktis, tetapi malam hari pun banyak mobil sehingga berisik. Karena saya ingin beristirahat dengan santai, saya memilih hotel yang agak jauh dari stasiun ini. Dari stasiun ke hotel memakan waktu sepuluh menit dengan bus.',
      },
      {
        jp: 'わたしの 部屋は 五階に ありました。窓の 下に 大きい 机が あって、その 上に 町の 地図と ガイドブックが 置いて ありました。ベッドの 隣には 小さい テーブルが ありました。部屋は 広くて きれいでしたから、とても 気持ちが よかったです。一階には コンビニが あって、夜 おなかが すいた ときに 便利でした。',
        id: 'Kamar saya berada di lantai lima. Di bawah jendela ada meja besar, dan di atasnya diletakkan peta kota serta buku panduan. Di sebelah tempat tidur ada meja kecil. Karena kamarnya luas dan bersih, rasanya sangat nyaman. Di lantai satu ada minimarket sehingga praktis saat lapar di malam hari.',
      },
      {
        jp: '次の 日の 朝、わたしは 早く 起きて ホテルの 周りを 散歩しました。ホテルの 後ろに 小さい 川が あって、橋の 上から 山が よく 見えました。朝ご飯を 食べてから、ホテルの 人に 自転車を 借りました。自転車で 美術館や 古い 郵便局を 見て 回りました。また 青山市へ 行ったら、ぜひ この ホテルに 泊まりたいです。',
        id: 'Keesokan paginya, saya bangun pagi dan berjalan-jalan di sekitar hotel. Di belakang hotel ada sungai kecil, dan dari atas jembatan gunung terlihat dengan jelas. Setelah sarapan, saya meminjam sepeda dari staf hotel. Dengan sepeda, saya berkeliling melihat museum seni dan kantor pos tua. Jika pergi ke Kota Aoyama lagi, saya pasti ingin menginap di hotel ini.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしが 駅から 少し 遠い ホテルを 選んだのは どうしてですか。',
        questionId: 'Mengapa saya memilih hotel yang agak jauh dari stasiun?',
        options: [
          '駅の 前の ホテルは 満室だったからです',
          '値段が とても 安かったからです',
          '静かな 場所で ゆっくり 休みたかったからです',
          '友達の うちが 近くに あったからです',
        ],
        optionsId: [
          'Karena hotel di depan stasiun penuh',
          'Karena harganya sangat murah',
          'Karena ingin beristirahat dengan tenang di tempat yang sepi',
          'Karena rumah teman ada di dekat situ',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menjelaskan hotel depan stasiun berisik karena banyak mobil, sedangkan ia ingin beristirahat santai di tempat tenang (静かな 場所 / ゆっくり 休みたかった).',
      },
      {
        questionJp: '町の 地図は どこに 置いて ありましたか。',
        questionId: 'Di manakah peta kota diletakkan?',
        options: [
          '一階の コンビニの 中',
          'ベッドの 隣の 小さい テーブルの 上',
          'ホテルの 入り口の 近く',
          '窓の 下の 大きい 机の 上',
        ],
        optionsId: [
          'Di dalam minimarket lantai satu',
          'Di atas meja kecil sebelah tempat tidur',
          'Di dekat pintu masuk hotel',
          'Di atas meja besar di bawah jendela',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyebutkan di bawah jendela ada meja besar dan di atasnya diletakkan peta kota dan buku panduan (窓の 下に 大きい 机が あって、その 上に 町の 地図).',
      },
      {
        questionJp: '次の 日の 朝、わたしは 何で 美術館へ 行きましたか。',
        questionId: 'Keesokan paginya, dengan apa saya pergi ke museum seni?',
        options: [
          'バスで 行きました',
          'ホテルで 借りた 自転車で 行きました',
          '歩いて 行きました',
          'タクシーで 行きました',
        ],
        optionsId: [
          'Pergi dengan bus',
          'Pergi dengan sepeda yang dipinjam di hotel',
          'Pergi dengan berjalan kaki',
          'Pergi dengan taksi',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyebutkan ia meminjam sepeda dari staf hotel dan berkeliling melihat museum seni serta kantor pos tua (ホテルの 人に 自転車を 借りました。自転車で 美術館や…).',
      },
    ],
  },
  {
    title: 'Memilih Transportasi ke Kantor Setiap Hari',
    titleJp: '会社へ 行く 乗り物の 選び方',
    level: 'hard',
    paragraphs: [
      {
        jp: 'わたしの うちから 会社まで、行き方が 三つ あります。電車と バスと 自転車です。一番 早いのは 電車で、うちから 二十分で 着きます。しかし、朝の 電車は とても 混んで いて、座る ことが できません。それに、駅から 会社まで 十分 歩かなければ なりません。',
        id: 'Dari rumah saya ke kantor ada tiga cara pergi. Yaitu kereta, bus, dan sepeda. Yang paling cepat adalah kereta, sampai dalam dua puluh menit dari rumah. Namun, kereta pagi sangat penuh sehingga tidak bisa duduk. Selain itu, dari stasiun ke kantor harus berjalan kaki sepuluh menit.',
      },
      {
        jp: 'バスは うちの 近くから 会社の すぐ 前まで 行きます。歩く 時間が 短くて 楽ですが、雨の 日は 道が 混みます。晴れの日なら 三十分ですが、雨の 日は 五十分も かかる ことが あります。だから、雨の 日は バスに 乗らない ほうが いいです。バス代は 一回 二百二十円です。',
        id: 'Bus berangkat dari dekat rumah langsung sampai tepat di depan kantor. Waktu berjalan kakinya singkat dan nyaman, tetapi pada hari hujan jalanan macet. Jika hari cerah tiga puluh menit, tetapi pada hari hujan bisa memakan waktu sampai lima puluh menit. Karena itu, pada hari hujan sebaiknya tidak naik bus. Ongkos bus 220 yen sekali jalan.',
      },
      {
        jp: 'わたしは 天気が いい 日は、たいてい 自転車で 会社へ 行きます。自転車なら 三十五分 かかりますが、お金が かかりません。それに、毎日 運動に なりますから、体に いいと 思います。雨の 日や 荷物が 多い 日だけ、電車で 行きます。天気や 予定に 合わせて 乗り物を 選ぶと 便利です。',
        id: 'Pada hari yang cuacanya cerah, saya biasanya pergi ke kantor dengan sepeda. Dengan sepeda memang butuh tiga puluh lima menit, tetapi tidak mengeluarkan uang. Selain itu, karena menjadi olahraga setiap hari, saya rasa baik untuk tubuh. Hanya pada hari hujan atau saat barang banyak, saya pergi dengan kereta. Memilih kendaraan sesuai cuaca dan jadwal sangat praktis.',
      },
    ],
    questions: [
      {
        questionJp: '雨の 日に バスに 乗らない ほうが いいのは どうしてですか。',
        questionId: 'Mengapa sebaiknya tidak naik bus pada hari hujan?',
        options: [
          '道が 混んで、時間が とても かかるから',
          'バス代が 高く なるから',
          'バス停から 会社まで 遠いから',
          '雨の 日は バスが 走らないから',
        ],
        optionsId: [
          'Karena jalanan macet dan memakan waktu sangat lama',
          'Karena ongkos bus menjadi mahal',
          'Karena dari halte bus ke kantor jauh',
          'Karena pada hari hujan bus tidak beroperasi',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 menyatakan bahwa pada hari hujan jalanan macet sehingga bisa memakan waktu 50 menit (雨の 日は 道が 混みます / 五十分も かかる ことが あります).',
      },
      {
        questionJp: 'わたしは 天気が いい 日、たいてい 何で 会社へ 行きますか。',
        questionId: 'Pada hari yang cerah, biasanya saya pergi ke kantor dengan apa?',
        options: [
          '電車',
          '自転車',
          'バス',
          'タクシー',
        ],
        optionsId: [
          'Kereta',
          'Sepeda',
          'Bus',
          'Taksi',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyebutkan pada hari cerah ia biasanya pergi ke kantor dengan sepeda (天気が いい 日は、たいてい 自転車で 会社へ 行きます).',
      },
      {
        questionJp: 'この 文章と 合っている ものは どれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan bacaan ini?',
        options: [
          '朝の 電車は すいて いて、いつも 座れます',
          '自転車で 行くと 二十分で 着きます',
          '荷物が 多い 日は 電車で 会社へ 行きます',
          'バスは 駅の 前までしか 行きません',
        ],
        optionsId: [
          'Kereta pagi sepi dan selalu bisa duduk',
          'Pergi dengan sepeda sampai dalam 20 menit',
          'Pada hari banyak barang, ia pergi ke kantor dengan kereta',
          'Bus hanya pergi sampai depan stasiun saja',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyebutkan bahwa hanya pada hari hujan atau hari ketika banyak barang, ia pergi dengan kereta (雨の 日や 荷物が 多い 日だけ、電車で 行きます).',
      },
    ],
  },
  {
    title: 'Mencari Dompet yang Tertinggal di Taksi',
    titleJp: 'タクシーに 忘れた 財布を 探す',
    level: 'hard',
    paragraphs: [
      {
        jp: 'きのうの 夕方、わたしは 空港から ホテルまで タクシーに 乗りました。大きい スーツケースが 二つ ありましたから、バスより タクシーの ほうが 便利だと 思ったのです。ホテルに 着いて、お金を 払って タクシーを 降りました。部屋へ 入ってから、かばんの 中を 見ましたが、財布が ありませんでした。',
        id: 'Kemarin sore, saya naik taksi dari bandara ke hotel. Karena ada dua koper besar, saya pikir taksi lebih praktis daripada bus. Setibanya di hotel, saya membayar lalu turun dari taksi. Setelah masuk ke kamar, saya memeriksa isi tas, tetapi dompet saya tidak ada.',
      },
      {
        jp: 'わたしは とても びっくりして、すぐ ホテルの 前に ある 交番へ 行きました。交番の 警察官に 「タクシーの 後ろの 席に 財布を 忘れて しまいました」と 話しました。警察官は 財布の 色や 中に 入って いる ものを 聞きました。わたしは 「黒い 財布で、中に お金と 銀行の カードが 入って います」と 答えました。',
        id: 'Saya sangat terkejut dan segera pergi ke pos polisi di depan hotel. Saya melapor kepada petugas polisi di pos polisi, "Saya melupakan dompet di kursi belakang taksi." Petugas polisi menanyakan warna dompet dan barang di dalamnya. Saya menjawab, "Dompet hitam, di dalamnya ada uang dan kartu bank."',
      },
      {
        jp: 'ホテルへ 戻って 待って いると、二時間後に 交番から 電話が ありました。タクシーの 運転手さんが 掃除の ときに 座席の 下で 財布を 見つけて くれたそうです。わたしは すぐ タクシーの 会社へ 取りに 行きました。中身は 全部 ありましたから、本当に 安心しました。これからは、降りる 前に 必ず 座席を 確認します。',
        id: 'Saat kembali ke hotel dan menunggu, dua jam kemudian ada telepon dari pos polisi. Katanya, sopir taksi menemukan dompet saya di bawah kursi saat membersihkan mobil. Saya segera pergi ke perusahaan taksi untuk mengambilnya. Karena semua isinya utuh, saya benar-benar lega. Mulai sekarang, sebelum turun saya akan selalu memeriksa kursi.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして 空港から タクシーに 乗りましたか。',
        questionId: 'Mengapa ia naik taksi dari bandara?',
        options: [
          'バスが もう 終わって いたから',
          '雨が たくさん 降って いたから',
          'ホテルの 場所を 知らなかったから',
          '大きい スーツケースが 二つ あったから',
        ],
        optionsId: [
          'Karena bus sudah habis jam operasinya',
          'Karena hujan turun sangat deras',
          'Karena tidak tahu lokasi hotel',
          'Karena membawa dua koper besar',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menjelaskan bahwa ia naik taksi karena membawa dua koper besar sehingga merasa taksi lebih praktis daripada bus (大きい スーツケースが 二つ ありましたから).',
      },
      {
        questionJp: '財布は どこで 見つかりましたか。',
        questionId: 'Di manakah dompet tersebut ditemukan?',
        options: [
          'ホテルの 部屋の テーブルの 下',
          '交番の 入り口の 前',
          'タクシーの 座席の 下',
          '空港の バスの 中',
        ],
        optionsId: [
          'Di bawah meja kamar hotel',
          'Di depan pintu masuk pos polisi',
          'Di bawah kursi taksi',
          'Di dalam bus bandara',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyebutkan sopir taksi menemukan dompet di bawah kursi saat membersihkan taksi (座席の 下で 財布を 見つけて くれたそうです).',
      },
      {
        questionJp: '財布を 取りに 行ったのは どこですか。',
        questionId: 'Ke manakah ia pergi untuk mengambil dompetnya?',
        options: [
          'タクシーの 会社',
          'ホテルの 前の 交番',
          '空港の 案内所',
          '銀行の 窓口',
        ],
        optionsId: [
          'Perusahaan taksi',
          'Pos polisi di depan hotel',
          'Pusat informasi bandara',
          'Loket bank',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyatakan bahwa setelah mendapat telepon dari pos polisi, ia langsung pergi ke perusahaan taksi untuk mengambil dompetnya (すぐ タクシーの 会社へ 取りに 行きました).',
      },
    ],
  },
  {
    title: 'Panduan Menggunakan Mesin Tiket Baru di Stasiun',
    titleJp: '駅の 新しい 切符売り場の 使い方',
    level: 'hard',
    paragraphs: [
      {
        jp: '今月から、北駅の 北口に 新しい 切符の 機械が 五台 置かれました。この 機械では、普通の 切符だけでなく、往復の 切符や ICカードも 買う ことが できます。画面の 右上に 言葉を 選ぶ ボタンが ありますから、英語や 中国語でも 使う ことが できます。お金は 現金と クレジットカードが 使えます。',
        id: 'Mulai bulan ini, lima mesin tiket baru dipasang di Pintu Utara Stasiun Kita. Di mesin ini, tidak hanya tiket biasa, Anda juga dapat membeli tiket pulang-pergi dan kartu IC. Karena ada tombol pilih bahasa di kanan atas layar, mesin ini juga bisa digunakan dalam bahasa Inggris atau bahasa Mandarin. Untuk pembayaran, uang tunai dan kartu kredit dapat digunakan.',
      },
      {
        jp: '切符を 買う ときは、まず 画面の 地図で 行きたい 駅を 探してください。次に、人数を 選んでから お金を 入れます。おつりと 切符は 機械の 下から 出ますから、忘れずに 取ってください。もし 間違えて 高い 切符を 買って しまったら、機械の 隣に ある 駅員の 窓口へ 行ってください。',
        id: 'Saat membeli tiket, pertama-tama cari stasiun tujuan pada peta di layar. Berikutnya, pilih jumlah orang lalu masukkan uang. Kembalian dan tiket akan keluar dari bagian bawah mesin, jadi jangan lupa mengambilnya. Jika tidak sengaja membeli tiket yang terlalu mahal, harap pergi ke loket petugas stasiun di sebelah mesin.',
      },
      {
        jp: '駅員の 窓口は 階段の 隣に あって、朝 六時から 夜 十時まで 開いて います。ただし、一度 改札を 通った 切符は、お金を 返す ことが できません。また、新しい 定期券を 作りたい ときは、機械ではなく 窓口で 申し込んでください。分からない ことが あったら、いつでも 駅員に 聞いてください。',
        id: 'Loket petugas stasiun berada di sebelah tangga dan buka dari pukul 06.00 pagi hingga pukul 22.00 malam. Namun, tiket yang sudah melewati gerbang tiket tidak dapat diuangkan kembali. Selain itu, jika ingin membuat kartu langganan baru, harap mendaftar di loket bukan di mesin. Jika ada hal yang tidak dimengerti, silakan bertanya kepada petugas kapan saja.',
      },
    ],
    questions: [
      {
        questionJp: '新しい 機械で 買う ことが できない ものは どれですか。',
        questionId: 'Manakah yang tidak dapat dibeli di mesin tiket baru?',
        options: [
          '往復の 切符',
          '新しい 定期券',
          'ICカード',
          '普通の 切符',
        ],
        optionsId: [
          'Tiket pulang-pergi',
          'Kartu langganan baru',
          'Kartu IC',
          'Tiket biasa',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyatakan bahwa untuk membuat kartu langganan baru harus mendaftar di loket, bukan di mesin (新しい 定期券を 作りたい ときは、機械ではなく 窓口で 申し込んでください).',
      },
      {
        questionJp: '間違えて 高い 切符を 買って しまったら、どう しますか。',
        questionId: 'Apa yang harus dilakukan jika salah membeli tiket yang terlalu mahal?',
        options: [
          'そのまま 改札を 通ります',
          '画面の 右上の ボタンを 押します',
          '機械の 下から やり直します',
          '機械の 隣に ある 駅員の 窓口へ 行きます',
        ],
        optionsId: [
          'Langsung melewati gerbang tiket',
          'Menekan tombol di kanan atas layar',
          'Mengulang dari bagian bawah mesin',
          'Pergi ke loket petugas stasiun di sebelah mesin',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyebutkan jika salah membeli tiket mahal, harap pergi ke loket petugas stasiun di sebelah mesin (機械の 隣に ある 駅員の 窓口へ 行ってください).',
      },
      {
        questionJp: 'この 案内と 合っている ものは どれですか。',
        questionId: 'Manakah pernyataan yang sesuai dengan panduan ini?',
        options: [
          '新しい 機械では 現金しか 使えません',
          '駅員の 窓口は 夜 十二時まで 開いて います',
          '一度 改札を 通った 切符は、お金を 返せません',
          '新しい 機械は 南口に 五台 あります',
        ],
        optionsId: [
          'Di mesin baru hanya bisa memakai uang tunai',
          'Loket petugas buka sampai pukul 12.00 malam',
          'Tiket yang sudah lewat gerbang tidak bisa diuangkan kembali',
          'Mesin baru ada lima unit di Pintu Selatan',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menegaskan bahwa tiket yang sudah melewati gerbang tiket tidak dapat diuangkan kembali (一度 改札を 通った 切符は、お金を 返す ことが できません).',
      },
    ],
  },
  {
    title: 'Akhir Pekan di Kota Lama Bersama Keluarga',
    titleJp: '家族と 古い 町へ 行く 週末',
    level: 'hard',
    paragraphs: [
      {
        jp: 'この 前の 土曜日に、家族 四人で 電車に 乗って 古い 町へ 行きました。朝 八時の 特急電車に 乗ったので、一時間半で 着きました。駅の 西口の 近くに 自転車を 借りる 店が ありました。父が 「バスより 自転車の ほうが いろいろな 場所へ 行けるよ」と 言いましたから、四台 借りました。',
        id: 'Hari Sabtu lalu, kami sekeluarga berempat naik kereta pergi ke kota lama. Karena naik kereta ekspres pukul 08.00 pagi, kami sampai dalam satu setengah jam. Di dekat Pintu Barat stasiun ada toko penyewaan sepeda. Karena Ayah berkata, "Dengan sepeda kita bisa pergi ke lebih banyak tempat daripada naik bus," kami menyewa empat sepeda.',
      },
      {
        jp: 'わたしたちは 地図を 見ながら、川に そって 南へ 走りました。道が 平らで、風も 気持ちよかったです。二十分ぐらい 走ってから、古い 郵便局の 後ろに ある 美術館へ 入りました。美術館の 中には 昔の 町の 写真や 絵が たくさん ありました。昼ご飯は 美術館の 隣の そば屋で 食べました。',
        id: 'Sambil melihat peta, kami bersepeda ke selatan menyusuri sungai. Jalannya datar dan anginnya juga terasa sejuk. Setelah bersepeda sekitar dua puluh menit, kami masuk ke museum seni yang berada di belakang kantor pos tua. Di dalam museum seni ada banyak foto dan lukisan kota zaman dahulu. Kami makan siang di kedai soba di sebelah museum seni.',
      },
      {
        jp: '午後は 町の 東側に ある 古い お寺へ 行きました。お寺の 庭で お茶を 飲んだり、写真を 撮ったり しました。四時ごろ 空が 暗く なって きましたから、雨が 降る 前に 駅へ 戻りました。自転車を 返してから、お土産を 買って 五時の 電車に 乗りました。少し 疲れましたが、とても 楽しい 一日でした。',
        id: 'Sore harinya kami pergi ke kuil tua yang ada di sebelah timur kota. Di taman kuil kami minum teh dan berfoto-foto. Sekitar pukul 16.00 langit mulai gelap, jadi kami kembali ke stasiun sebelum hujan turun. Setelah mengembalikan sepeda, kami membeli oleh-oleh lalu naik kereta pukul 17.00. Agak lelah, tetapi hari yang sangat menyenangkan.',
      },
    ],
    questions: [
      {
        questionJp: 'どうして 自転車を 借りましたか。',
        questionId: 'Mengapa mereka menyewa sepeda?',
        options: [
          'バスより いろいろな 場所へ 行けると 思ったから',
          'バスが とても 混んで いたから',
          '駅の 近くに バス停が なかったから',
          'お寺まで 歩いて 行けなかったから',
        ],
        optionsId: [
          'Karena berpikir bisa pergi ke lebih banyak tempat dibanding bus',
          'Karena bus sangat penuh',
          'Karena tidak ada halte bus di dekat stasiun',
          'Karena tidak bisa berjalan kaki ke kuil',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan Ayah berkata bahwa dengan sepeda bisa pergi ke lebih banyak tempat daripada naik bus (バスより 自転車の ほうが いろいろな 場所へ 行けるよ).',
      },
      {
        questionJp: '昼ご飯は どこで 食べましたか。',
        questionId: 'Di manakah mereka makan siang?',
        options: [
          '駅の 西口の レストラン',
          '美術館の 隣の そば屋',
          '古い お寺の 庭',
          '川の 前の 喫茶店',
        ],
        optionsId: [
          'Restoran di Pintu Barat stasiun',
          'Kedai soba di sebelah museum seni',
          'Taman kuil tua',
          'Kafe di depan sungai',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyatakan bahwa mereka makan siang di kedai soba di sebelah museum seni (昼ご飯は 美術館の 隣の そば屋で 食べました).',
      },
      {
        questionJp: '四時ごろ 駅へ 戻ったのは どうしてですか。',
        questionId: 'Mengapa mereka kembali ke stasiun sekitar pukul 16.00?',
        options: [
          'お寺が 四時に 閉まったから',
          '自転車の 店が 四時までだったから',
          'とても おなかが すいたから',
          '空が 暗く なって、雨が 降りそうだったから',
        ],
        optionsId: [
          'Karena kuil tutup pukul 16.00',
          'Karena toko sepeda hanya buka sampai pukul 16.00',
          'Karena sangat lapar',
          'Karena langit gelap dan sepertinya akan turun hujan',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menjelaskan sekitar pukul 16.00 langit mulai gelap sehingga mereka kembali sebelum hujan turun (空が 暗く なって きましたから、雨が 降る 前に 駅へ 戻りました).',
      },
    ],
  },
  {
    title: 'Menjemput Teman dari Luar Negeri di Bandara',
    titleJp: '空港へ 外国の 友達を 迎えに 行く',
    level: 'hard',
    paragraphs: [
      {
        jp: 'あさって、タイの 友達の ソムチャイさんが 日本へ 来ます。ソムチャイさんは 日本へ 来るのが 初めてですから、わたしが 空港まで 迎えに 行く つもりです。飛行機は 午後 二時に 着く 予定です。わたしは 十二時半に 駅で 空港行きの 特急電車の 切符を 買って 乗ります。電車なら 空港まで 四十五分ぐらいで 着きます。',
        id: 'Lusa, teman saya dari Thailand, Somchai, akan datang ke Jepang. Karena ini pertama kalinya Somchai datang ke Jepang, saya berencana menjemputnya ke bandara. Pesawatnya dijadwalkan tiba pukul 14.00 siang. Pada pukul 12.30 saya akan membeli tiket kereta ekspres tujuan bandara di stasiun lalu naik. Dengan kereta, sampai ke bandara sekitar 45 menit.',
      },
      {
        jp: '空港は とても 広くて 人が 多いですから、待ち合わせの 場所を 決めて おきました。到着口の 近くに ある 案内所の 隣で 会う 約束です。わたしが すぐ 分かるように、大きい 紙に ソムチャイさんの 名前を 書いて 持って 行きます。荷物が 多いでしょうから、会ったら すぐ 一緒に バス乗り場へ 行きます。',
        id: 'Karena bandara sangat luas dan banyak orang, kami sudah menentukan tempat bertemu terlebih dahulu. Kami berjanji bertemu di sebelah pusat informasi dekat pintu kedatangan. Agar saya langsung dikenali, saya akan menulis nama Somchai di kertas besar dan membawanya. Karena barangnya pasti banyak, setelah bertemu kami akan langsung pergi bersama ke tempat naik bus.',
      },
      {
        jp: '空港から 町の ホテルまでは リムジンバスで 行きます。電車より 少し 高いですが、乗り換えが ありませんから とても 楽です。ホテルは 銀行と 郵便局の 間に あって、分かりやすい 場所です。ホテルに 着いて 少し 休んでから、近くの レストランで 一緒に 晩ご飯を 食べようと 思います。',
        id: 'Dari bandara ke hotel di kota kami akan pergi dengan bus limusin. Meskipun sedikit lebih mahal daripada kereta, tidak perlu transit sehingga sangat nyaman. Hotelnya berada di antara bank dan kantor pos, tempat yang mudah dikenali. Setelah sampai di hotel dan beristirahat sebentar, saya berencana makan malam bersama di restoran dekat situ.',
      },
    ],
    questions: [
      {
        questionJp: 'ソムチャイさんと どこで 会う 約束ですか。',
        questionId: 'Di manakah mereka berjanji bertemu dengan Somchai?',
        options: [
          '駅の 切符売り場の 前',
          'バス乗り場の 後ろ',
          '到着口の 近くの 案内所の 隣',
          'ホテルの 一階の ロビー',
        ],
        optionsId: [
          'Di depan tempat penjualan tiket stasiun',
          'Di belakang tempat naik bus',
          'Di sebelah pusat informasi dekat pintu kedatangan',
          'Di lobi lantai satu hotel',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan janji bertemu adalah di sebelah pusat informasi dekat pintu kedatangan (到着口の 近くの 案内所の 隣で 会う 約束です).',
      },
      {
        questionJp: '空港から ホテルまで リムジンバスで 行くのは どうしてですか。',
        questionId: 'Mengapa mereka pergi dari bandara ke hotel dengan bus limusin?',
        options: [
          '乗り換えが なくて 楽だから',
          '電車より 値段が 安いから',
          '電車の 切符が 売り切れたから',
          'ソムチャイさんが バスが 好きだから',
        ],
        optionsId: [
          'Karena tidak ada transit sehingga nyaman',
          'Karena harganya lebih murah daripada kereta',
          'Karena tiket kereta habis terjual',
          'Karena Somchai suka bus',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menjelaskan bahwa bus limusin dipilih karena tidak ada transit sehingga sangat nyaman (乗り換えが ありませんから とても 楽です).',
      },
      {
        questionJp: 'ソムチャイさんが 泊まる ホテルは どこに ありますか。',
        questionId: 'Di manakah letak hotel tempat Somchai menginap?',
        options: [
          '空港の すぐ 隣',
          '銀行と 郵便局の 間',
          '駅の 北口の 前',
          '交番の 後ろ',
        ],
        optionsId: [
          'Tepat di sebelah bandara',
          'Di antara bank dan kantor pos',
          'Di depan Pintu Utara stasiun',
          'Di belakang pos polisi',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyebutkan hotel berada di antara bank dan kantor pos (ホテルは 銀行と 郵便局の 間に あって).',
      },
    ],
  },
  {
    title: 'Aturan Naik Bus Kota untuk Wisatawan',
    titleJp: '町の バスに 乗る ときの ルール',
    level: 'hard',
    paragraphs: [
      {
        jp: 'この 町を 旅行する ときは、町の バスを 使うと とても 便利です。しかし、乗り方が 少し 特別ですから、気をつけてください。まず、バスが 来たら、後ろの ドアから 乗ります。ドアの 隣に 小さい 機械が ありますから、そこから 番号が 書いて ある 紙を 一枚 取ってください。ICカードを 使う 人は、機械に タッチします。',
        id: 'Saat berwisata di kota ini, menggunakan bus kota sangat praktis. Namun, cara naiknya agak khusus jadi harap berhati-hati. Pertama, saat bus datang, naiklah dari pintu belakang. Di sebelah pintu ada mesin kecil, jadi ambillah satu lembar kertas bernomor dari sana. Bagi pengguna kartu IC, cukup tempelkan ke mesin.',
      },
      {
        jp: '降りたい バス停の 名前が 聞こえたら、近くの ボタンを押してください。お金は 降りる ときに 払います。運転手さんの 隣に 料金の 箱が ありますから、番号の 紙と お金を 一緒に 入れます。バスは おつりが 出ませんから、乗る 前に 小さい お金を 用意して おく ほうが いいです。降りるのは 前の ドアからです。',
        id: 'Saat mendengar nama halte tujuan yang ingin dituju, tekan tombol di dekat Anda. Ongkos dibayar saat turun. Di sebelah sopir ada kotak ongkos, jadi masukkan kertas bernomor dan uang secara bersamaan. Karena bus tidak mengeluarkan uang kembalian, sebaiknya siapkan uang kecil sebelum naik. Turun melalui pintu depan.',
      },
      {
        jp: 'もし 一日に 三回 以上 バスに 乗る なら、「一日 乗車券」を 買う ほうが お得です。普通は 一回 二百三十円ですが、一日 乗車券は 六百円です。この 切符は 駅の 案内所や ホテルの フロントで 買う ことが できます。降りる ときに 運転手さんに 見せるだけで いいですから、とても 簡単です。',
        id: 'Jika naik bus tiga kali atau lebih dalam sehari, membeli "Tiket Terusan Satu Hari" lebih hemat. Biasanya sekali naik 230 yen, tetapi tiket terusan satu hari harganya 600 yen. Tiket ini dapat dibeli di pusat informasi stasiun atau resepsionis hotel. Saat turun cukup menunjukkannya kepada sopir, jadi sangat mudah.',
      },
    ],
    questions: [
      {
        questionJp: 'この 町の バスは どこから 乗って、どこから 降りますか。',
        questionId: 'Dari mana penumpang naik dan turun bus kota ini?',
        options: [
          '前の ドアから 乗って、後ろの ドアから 降ります',
          '前の ドアから 乗って、前の ドアから 降ります',
          '後ろの ドアから 乗って、後ろの ドアから 降ります',
          '後ろの ドアから 乗って、前の ドアから 降ります',
        ],
        optionsId: [
          'Naik dari pintu depan, turun dari pintu belakang',
          'Naik dari pintu depan, turun dari pintu depan',
          'Naik dari pintu belakang, turun dari pintu belakang',
          'Naik dari pintu belakang, turun dari pintu depan',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menyatakan naik dari pintu belakang (後ろの ドアから 乗ります) dan paragraf 2 menyatakan turun dari pintu depan (降りるのは 前の ドアからです).',
      },
      {
        questionJp: '乗る 前に 小さい お金を 用意して おく ほうが いいのは どうしてですか。',
        questionId: 'Mengapa sebaiknya menyiapkan uang kecil sebelum naik bus?',
        options: [
          '大きい お金は 使えない 駅が あるから',
          'ICカードが 使えないから',
          'バスでは おつりが 出ないから',
          '運転手さんが 忙しいから',
        ],
        optionsId: [
          'Karena ada stasiun yang tidak menerima uang besar',
          'Karena kartu IC tidak bisa dipakai',
          'Karena di dalam bus tidak keluar uang kembalian',
          'Karena sopirnya sibuk',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan bahwa bus tidak mengeluarkan uang kembalian sehingga sebaiknya menyiapkan uang kecil sebelum naik (おつりが 出ませんから).',
      },
      {
        questionJp: '「一日 乗車券」について、正しい ものは どれですか。',
        questionId: 'Manakah pernyataan yang benar tentang "Tiket Terusan Satu Hari"?',
        options: [
          'バスの中で 運転手さんから 買います',
          '駅の 案内所や ホテルの フロントで 買えます',
          '一日に 二回 乗る ときに 一番 安いです',
          '降りる ときに 料金の 箱に 入れます',
        ],
        optionsId: [
          'Dibeli dari sopir di dalam bus',
          'Bisa dibeli di pusat informasi stasiun atau resepsionis hotel',
          'Paling murah jika naik dua kali sehari',
          'Dimasukkan ke kotak ongkos saat turun',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyatakan tiket ini bisa dibeli di pusat informasi stasiun atau resepsionis hotel (駅の 案内所や ホテルの フロントで 買う ことが できます).',
      },
    ],
  },
  {
    title: 'Rencana Pindah ke Dekat Stasiun Selatan',
    titleJp: '南駅の 近くへ 引っ越しする 計画',
    level: 'hard',
    paragraphs: [
      {
        jp: '来月、わたしは 南駅の 近くにある アパートへ 引っ越しする ことに しました。今の うちは 静かですが、駅から 歩いて 二十分も かかります。雨の 日や 寒い 朝は 駅まで 歩くのが とても 大変でした。新しい アパートは 南駅の 南口から 歩いて 五分です。',
        id: 'Bulan depan, saya memutuskan untuk pindah ke apartemen yang ada di dekat Stasiun Selatan. Rumah yang sekarang memang tenang, tetapi memakan waktu sampai dua puluh menit jalan kaki dari stasiun. Pada hari hujan atau pagi yang dingin, berjalan ke stasiun sangat melelahkan. Apartemen baru hanya lima menit jalan kaki dari Pintu Selatan Stasiun Selatan.',
      },
      {
        jp: '新しい アパートの 周りは とても 便利です。アパートの すぐ 前に 銀行と 郵便局が あります。交差点を 渡った ところに 交番も ありますから、夜 遅く 帰る ときも 安心です。地下鉄の 入り口も 近くにあって、会社まで 乗り換えなしで 行けます。アパートの 後ろには 広い 自転車 駐車場も あります。',
        id: 'Lingkungan sekitar apartemen baru sangat praktis. Tepat di depan apartemen ada bank dan kantor pos. Di seberang persimpangan juga ada pos polisi, jadi saat pulang larut malam pun terasa aman. Pintu masuk kereta bawah tanah juga dekat, dan saya bisa pergi ke kantor tanpa transit. Di belakang apartemen juga ada tempat parkir sepeda yang luas.',
      },
      {
        jp: '引っ越しは 来月の 二日目の 日曜日に します。大きい 机や ベッドは 引っ越し会社に 頼みました。小さい 荷物は 友達と 一緒に 車で 運ぶ つもりです。今の うちより 家賃は 少し 高く なりますが、毎日の 生活が ずっと 楽に なると 思います。引っ越しが 終わったら、友達を 部屋に 呼びたいです。',
        id: 'Pindahan akan dilakukan pada hari Minggu kedua bulan depan. Meja besar dan tempat tidur sudah saya serahkan ke perusahaan pindahan. Barang-barang kecil rencananya akan saya angkut bersama teman memakai mobil. Biaya sewa memang sedikit lebih mahal dari rumah sekarang, tetapi saya rasa kehidupan sehari-hari akan jauh lebih nyaman. Setelah pindahan selesai, saya ingin mengundang teman ke kamar.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしが 引っ越しする 一番の 理由は 何ですか。',
        questionId: 'Apakah alasan utama saya pindah rumah?',
        options: [
          '今の うちが 駅から 遠くて 通うのが 大変だったから',
          '今の うちの 家賃が とても 高かったから',
          '今の うちの 周りが うるさかったから',
          '新しい 会社へ 変わったから',
        ],
        optionsId: [
          'Karena rumah sekarang jauh dari stasiun sehingga repot saat bepergian',
          'Karena biaya sewa rumah sekarang sangat mahal',
          'Karena lingkungan rumah sekarang berisik',
          'Karena pindah ke perusahaan baru',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menjelaskan rumah sekarang butuh 20 menit jalan kaki ke stasiun sehingga sangat merepotkan saat hujan atau dingin, sedangkan apartemen baru hanya 5 menit dari stasiun.',
      },
      {
        questionJp: '新しい アパートの 後ろに 何が ありますか。',
        questionId: 'Apa yang ada di belakang apartemen baru?',
        options: [
          '銀行と 郵便局',
          '大きい 交番',
          '地下鉄の 入り口',
          '広い 自転車 駐車場',
        ],
        optionsId: [
          'Bank dan kantor pos',
          'Pos polisi besar',
          'Pintu masuk kereta bawah tanah',
          'Tempat parkir sepeda yang luas',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyebutkan di belakang apartemen ada tempat parkir sepeda yang luas (アパートの 後ろには 広い 自転車 駐車場も あります).',
      },
      {
        questionJp: '大きい 机や ベッドは どうやって 新しい アパートへ 運びますか。',
        questionId: 'Bagaimana meja besar dan tempat tidur diangkut ke apartemen baru?',
        options: [
          '友達の 車で 運びます',
          '郵便局から 送ります',
          '引っ越し会社に 頼んで 運びます',
          '電車と バスで 運びます',
        ],
        optionsId: [
          'Diangkut dengan mobil teman',
          'Dikirim lewat kantor pos',
          'Diangkut dengan meminta bantuan perusahaan pindahan',
          'Diangkut dengan kereta dan bus',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyatakan bahwa meja besar dan tempat tidur diserahkan kepada perusahaan pindahan (大きい 机や ベッドは 引っ越し会社に 頼みました).',
      },
    ],
  },
];
