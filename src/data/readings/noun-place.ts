import type { QuizReadingRaw } from './types';

export const READINGS_NOUN_PLACE: QuizReadingRaw[] = [
  {
    title: 'Perpustakaan di Dekat Universitas',
    titleJp: '大学の近くの図書館',
    paragraphs: [
      {
        jp: 'わたしはさくらです。まいにち電車で大学へ行きます。わたしの大学は大きい駅の近くにあります。大学のとなりにあたらしくて広い図書館があります。学生はだれでもその図書館をつかうことができます。',
        id: 'Saya Sakura. Setiap hari saya pergi ke universitas naik kereta. Universitas saya berada di dekat stasiun yang besar. Di sebelah universitas ada perpustakaan yang baru dan luas. Mahasiswa siapa pun boleh menggunakan perpustakaan itu.',
      },
      {
        jp: 'この図書館は三階まであります。一階にうけつけと新聞やざっしの部屋があります。二階には日本語やえいごの本がたくさんあります。三階はべんきょうの部屋で、とてもしずかです。いすもつくえもたくさんありますから、とてもべんりです。',
        id: 'Perpustakaan ini memiliki tiga lantai. Di lantai satu ada meja resepsionis serta ruangan koran dan majalah. Di lantai dua ada banyak buku bahasa Jepang dan bahasa Inggris. Lantai tiga adalah ruang belajar dan sangat tenang. Karena kursi dan mejanya juga banyak, tempat itu sangat nyaman dan praktis.',
      },
      {
        jp: 'わたしは土曜日の午後にいつもこの図書館へ行きます。三階で二時間くらい日本語の本を読みます。帰る前に二階で本を三さつかります。図書館のまえに小さいカフェがあります。べんきょうのあとで、よくそこであたたかいお茶を飲みます。',
        id: 'Pada Sabtu sore, saya selalu pergi ke perpustakaan ini. Di lantai tiga saya membaca buku bahasa Jepang sekitar dua jam. Sebelum pulang, saya meminjam tiga jilid buku di lantai dua. Di depan perpustakaan ada kafe kecil. Setelah belajar, saya sering minum teh hangat di sana.',
      },
    ],
    questions: [
      {
        questionJp: '図書館の三階はどんな部屋ですか。',
        questionId: 'Ruangan seperti apakah lantai tiga perpustakaan itu?',
        options: [
          '新聞やざっしを読む部屋です。',
          'しずかにべんきょうする部屋です。',
          'あたたかいお茶を飲む部屋です。',
          '本をかりるうけつけの部屋です。',
        ],
        optionsId: [
          'Ruangan untuk membaca koran dan majalah.',
          'Ruangan untuk belajar dengan tenang.',
          'Ruangan untuk minum teh hangat.',
          'Ruangan resepsionis untuk meminjam buku.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf kedua dijelaskan 「三階はべんきょうの部屋で、とてもしずかです」(Lantai tiga adalah ruang belajar dan sangat tenang). Koran dan majalah ada di lantai satu, sedangkan minum teh dilakukan di kafe depan perpustakaan.',
      },
      {
        questionJp: 'さくらさんは図書館のまえのカフェでなにをしますか。',
        questionId: 'Apa yang dilakukan Sakura di kafe depan perpustakaan?',
        options: [
          '二時間くらい本を読みます。',
          '大学の友達と昼ごはんを食べます。',
          'えいごの新聞を買います。',
          'べんきょうのあとでお茶を飲みます。',
        ],
        optionsId: [
          'Membaca buku sekitar dua jam.',
          'Makan siang bersama teman universitas.',
          'Membeli koran bahasa Inggris.',
          'Minum teh setelah belajar.',
        ],
        answerIdx: 3,
        exp: 'Di akhir paragraf ketiga tertulis 「図書館のまえに小さいカフェがあります。べんきょうのあとで、よくそこであたたかいお茶を飲みます」(Di depan perpustakaan ada kafe kecil. Setelah belajar, saya sering minum teh hangat di sana).',
      },
      {
        questionJp: 'さくらさんの話とあっているのはどれですか。',
        questionId: 'Manakah yang sesuai dengan cerita Sakura?',
        options: [
          '図書館は大学のとなりにあります。',
          'さくらさんは日曜日に図書館へ行きます。',
          '図書館の一階に日本語の本がたくさんあります。',
          'さくらさんは毎日図書館で本を三さつかります。',
        ],
        optionsId: [
          'Perpustakaan berada di sebelah universitas.',
          'Sakura pergi ke perpustakaan pada hari Minggu.',
          'Di lantai satu perpustakaan ada banyak buku bahasa Jepang.',
          'Sakura setiap hari meminjam tiga buku di perpustakaan.',
        ],
        answerIdx: 0,
        exp: 'Paragraf pertama menyebutkan 「大学のとなりにあたらしくて広い図書館があります」(Di sebelah universitas ada perpustakaan baru dan luas). Ia pergi pada Sabtu sore (bukan Minggu), dan buku bahasa Jepang berada di lantai dua.',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Di Sekitar Stasiun Baru',
    titleJp: '新しい駅のまわり',
    paragraphs: [
      {
        jp: 'わたしの町の近くに去年新しい駅ができました。駅のまわりはまえよりずっとにぎやかになりました。高い建物もたくさんたてられました。わたしは毎日この駅から電車に乗って会社へ行きます。うちから駅まで歩いて十分くらいかかります。',
        id: 'Tahun lalu sebuah stasiun baru selesai dibangun di dekat kota saya. Sekitar stasiun menjadi jauh lebih ramai daripada sebelumnya. Banyak gedung tinggi juga telah dibangun. Setiap hari saya naik kereta dari stasiun ini untuk pergi ke kantor. Dari rumah ke stasiun memakan waktu sekitar sepuluh menit dengan berjalan kaki.',
      },
      {
        jp: '駅の東口に大きいデパートと銀行があります。デパートは午前十時から午後八時まであいています。銀行はデパートの右がわにあって、とてもきれいな建物です。いっぽう、駅の西口には安いスーパーと郵便局があります。西口は東口よりすこししずかです。',
        id: 'Di pintu keluar timur stasiun ada department store besar dan bank. Department store buka dari jam sepuluh pagi sampai jam delapan malam. Bank ada di sebelah kanan department store dan bangunannya sangat bersih dan indah. Di sisi lain, di pintu keluar barat stasiun ada supermarket murah dan kantor pos. Pintu keluar barat sedikit lebih tenang daripada pintu keluar timur.',
      },
      {
        jp: 'わたしは金曜日の夕方によく西口へ行きます。まず郵便局へ行って、いなかのははに手紙を出します。そのあとで、となりのスーパーで野菜と魚を買います。このスーパーの食べ物はやすくておいしいです。だから、夕方になるといつもお客さんがおおいです。',
        id: 'Pada Jumat sore saya sering pergi ke pintu keluar barat. Pertama-tama saya pergi ke kantor pos untuk mengirim surat kepada ibu di kampung halaman. Setelah itu, saya membeli sayuran dan ikan di supermarket sebelahnya. Makanan di supermarket ini murah dan enak. Oleh karena itu, ketika sore tiba, pelanggannya selalu ramai.',
      },
    ],
    questions: [
      {
        questionJp: '銀行はどこにありますか。',
        questionId: 'Di manakah letak bank?',
        options: [
          '駅の西口の郵便局のとなりにあります。',
          'スーパーの左がわにあります。',
          '駅の東口のデパートの右がわにあります。',
          '新しい駅の二階にあります。',
        ],
        optionsId: [
          'Di sebelah kantor pos pintu keluar barat stasiun.',
          'Di sebelah kiri supermarket.',
          'Di sebelah kanan department store pintu keluar timur stasiun.',
          'Di lantai dua stasiun baru.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyatakan 「駅の東口に大きいデパートと銀行があります... 銀行はデパートの右がわにあって」(Di pintu keluar timur stasiun ada department store besar dan bank... bank berada di sebelah kanan department store).',
      },
      {
        questionJp: 'わたしが金曜日の夕方に西口ですることはなんですか。',
        questionId: 'Apa yang saya lakukan di pintu keluar barat pada Jumat sore?',
        options: [
          '郵便局で手紙を出して、スーパーで買い物をします。',
          'デパートでふくを買って、銀行へ行きます。',
          '友達と東口のレストランで晩ごはんを食べます。',
          'スーパーで手紙を買って、家で書きます。',
        ],
        optionsId: [
          'Mengirim surat di kantor pos dan berbelanja di supermarket.',
          'Membeli pakaian di department store dan pergi ke bank.',
          'Makan malam bersama teman di restoran pintu keluar timur.',
          'Membeli surat di supermarket dan menulisnya di rumah.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menjelaskan bahwa pada Jumat sore ia mengirim surat di kantor pos 「郵便局へ行って、いなかのははに手紙を出します」 lalu membeli sayuran dan ikan di supermarket 「となりのスーパーで野菜と魚を買います」.',
      },
      {
        questionJp: '西口のスーパーは夕方どうして人がおおいですか。',
        questionId: 'Mengapa supermarket di pintu keluar barat ramai orang pada sore hari?',
        options: [
          '建物がとても高くてあたらしいからです。',
          '夜十時まであいているからです。',
          '駅の東口にあるからです。',
          '食べ物がやすくておいしいからです。',
        ],
        optionsId: [
          'Karena gedungnya sangat tinggi dan baru.',
          'Karena buka sampai jam sepuluh malam.',
          'Karena terletak di pintu keluar timur stasiun.',
          'Karena makanannya murah dan enak.',
        ],
        answerIdx: 3,
        exp: 'Pada dua kalimat terakhir paragraf ketiga tertulis 「このスーパーの食べ物はやすくておいしいです。だから、夕方になるといつもお客さんがおおいです」(Makanan supermarket ini murah dan enak. Karena itu, saat sore pelanggannya selalu banyak).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Rumah Sakit dan Taman di Kota Saya',
    titleJp: 'わたしの町の病院と公園',
    paragraphs: [
      {
        jp: 'きのうの朝、わたしはすこしかぜをひきました。あたまがいたくて、ねつもありました。だから、会社を休んで町の病院へ行きました。病院はうちからとおいので、バスで行きました。病院のまえにバスていがあって、とてもべんりでした。',
        id: 'Kemarin pagi saya sedikit masuk angin. Kepala saya sakit dan saya juga demam. Oleh karena itu, saya libur kerja dan pergi ke rumah sakit kota. Karena rumah sakit jauh dari rumah, saya pergi naik bus. Di depan rumah sakit ada halte bus sehingga sangat praktis.',
      },
      {
        jp: 'その病院は大きくて白い建物です。なかはとてもきれいで、あかるいです。お医者さんはとてもしんせつで、ゆっくり話してくれました。わたしは一時間くらい待って、お医者さんにみてもらいました。そのあとで、病院のとなりのくすりやでくすりをもらいました。',
        id: 'Rumah sakit itu adalah gedung besar berwarna putih. Bagian dalamnya sangat bersih dan terang. Dokternya sangat ramah dan berbicara dengan perlahan kepada saya. Saya menunggu sekitar satu jam lalu diperiksa oleh dokter. Setelah itu, saya mengambil obat di apotek sebelah rumah sakit.',
      },
      {
        jp: '病院のうしろにとても広い公園があります。公園には大きい木とあかい花がたくさんあります。きのうはいい天気で、あたたかかったです。わたしはくすりをもらったあとで、公園のベンチにすわってすこし休みました。子どもたちが公園でたのしそうに遊んでいました。',
        id: 'Di belakang rumah sakit ada taman yang sangat luas. Di taman ada banyak pohon besar dan bunga merah. Kemarin cuacanya cerah dan hangat. Setelah mengambil obat, saya duduk di bangku taman dan beristirahat sebentar. Anak-anak sedang bermain dengan riang di taman.',
      },
    ],
    questions: [
      {
        questionJp: 'わたしはきのうどうやって病院へ行きましたか。',
        questionId: 'Bagaimana cara saya pergi ke rumah sakit kemarin?',
        options: [
          'バスで行きました。',
          '歩いて行きました。',
          '自転車で行きました。',
          '電車で行きました。',
        ],
        optionsId: [
          'Pergi naik bus.',
          'Pergi dengan berjalan kaki.',
          'Pergi naik sepeda.',
          'Pergi naik kereta.',
        ],
        answerIdx: 0,
        exp: 'Pada paragraf pertama tertulis 「病院はうちからとおいので、バスで行きました」(Karena rumah sakit jauh dari rumah, saya pergi naik bus).',
      },
      {
        questionJp: 'くすりやはどこにありますか。',
        questionId: 'Di manakah letak apotek?',
        options: [
          '病院のうしろにあります。',
          '公園のなかにあります。',
          '病院のとなりにあります。',
          'わたしのうちのまえにあります。',
        ],
        optionsId: [
          'Di belakang rumah sakit.',
          'Di dalam taman.',
          'Di sebelah rumah sakit.',
          'Di depan rumah saya.',
        ],
        answerIdx: 2,
        exp: 'Paragraf kedua menyebutkan 「病院のとなりのくすりやでくすりをもらいました」(Saya mengambil obat di apotek di sebelah rumah sakit). Di belakang rumah sakit adalah taman.',
      },
      {
        questionJp: 'くすりをもらったあとで、わたしはなにをしましたか。',
        questionId: 'Setelah menerima obat, apa yang saya lakukan?',
        options: [
          'すぐ会社へ行きました。',
          '公園のベンチですこし休みました。',
          '子どもたちといっしょに遊びました。',
          '病院のなかでもう一時間待ちました。',
        ],
        optionsId: [
          'Segera pergi ke kantor.',
          'Beristirahat sebentar di bangku taman.',
          'Bermain bersama anak-anak.',
          'Menunggu satu jam lagi di dalam rumah sakit.',
        ],
        answerIdx: 1,
        exp: 'Pada paragraf ketiga tertulis 「わたしはくすりをもらったあとで、公園のベンチにすわってすこし休みました」(Setelah mengambil obat, saya duduk di bangku taman dan beristirahat sebentar).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Hari Minggu di Department Store',
    titleJp: 'デパートの日曜日',
    paragraphs: [
      {
        jp: '日曜日にわたしは母と妹といっしょに大きいデパートへ行きました。このデパートは町のまんなかにあって、とてもゆうめいです。ぜんぶで八階まであります。日曜日でしたから、朝からたくさんの人が来ていました。エレベーターもかいだんもとてもにぎやかでした。',
        id: 'Pada hari Minggu saya pergi ke department store besar bersama ibu dan adik perempuan. Department store ini terletak di tengah kota dan sangat terkenal. Semuanya ada sampai lantai delapan. Karena hari Minggu, sejak pagi banyak orang yang datang. Baik lift maupun tangga sangat ramai.',
      },
      {
        jp: 'まず、わたしたちは三階で妹の新しいくつを買いました。妹は白いくつをえらんで、とてもうれしそうでした。つぎに、二階で母のくろいかばんを見ました。すこし高かったですが、とてもじょうぶなかばんでしたから、母はそれを買いました。買い物のあとで、おなかがすきました。',
        id: 'Pertama-tama, kami membeli sepatu baru adik perempuan di lantai tiga. Adik memilih sepatu putih dan tampak sangat senang. Berikutnya, di lantai dua kami melihat tas hitam untuk ibu. Meskipun sedikit mahal, karena tasnya sangat kuat, ibu membelinya. Setelah berbelanja, kami merasa lapar.',
      },
      {
        jp: '十二時半に七階のレストランへ行きました。そこには日本料理やイタリア料理の店がたくさんありました。わたしたちはてんぷらとそばを食べました。帰るまえに、地下一階の食べ物のうりばへおりました。そこで父のおみやげにおいしいケーキを四つ買いました。',
        id: 'Pada pukul setengah satu siang kami pergi ke restoran di lantai tujuh. Di sana ada banyak restoran masakan Jepang dan masakan Italia. Kami makan tempura dan soba. Sebelum pulang, kami turun ke bagian penjualan makanan di lantai bawah tanah satu. Di sana kami membeli empat kue yang enak sebagai oleh-oleh untuk ayah.',
      },
    ],
    questions: [
      {
        questionJp: '母のかばんは何階で買いましたか。',
        questionId: 'Di lantai berapa tas ibu dibeli?',
        options: [
          '地下一階です。',
          '三階です。',
          '七階です。',
          '二階です。',
        ],
        optionsId: [
          'Lantai bawah tanah satu.',
          'Lantai tiga.',
          'Lantai tujuh.',
          'Lantai dua.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyebutkan 「つぎに、二階で母のくろいかばんを見ました... 母はそれを買いました」(Berikutnya, di lantai dua kami melihat tas hitam ibu... ibu membelinya). Lantai tiga untuk sepatu adik.',
      },
      {
        questionJp: 'わたしたちは昼ごはんになにを食べましたか。',
        questionId: 'Apa yang kami makan untuk makan siang?',
        options: [
          'イタリア料理を食べました。',
          'てんぷらとそばを食べました。',
          'おいしいケーキを食べました。',
          'すしとラーメンを食べました。',
        ],
        optionsId: [
          'Makan masakan Italia.',
          'Makan tempura dan soba.',
          'Makan kue yang enak.',
          'Makan sushi dan ramen.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf ketiga tertulis 「わたしたちはてんぷらとそばを食べました」(Kami makan tempura dan soba). Kue dibeli di lantai bawah tanah sebagai oleh-oleh untuk ayah.',
      },
      {
        questionJp: 'デパートへ行った人はだれとだれですか。',
        questionId: 'Siapa saja yang pergi ke department store?',
        options: [
          'わたしと父と母です。',
          'わたしと父と妹です。',
          'わたしと母と妹です。',
          'わたしと父と母と妹です。',
        ],
        optionsId: [
          'Saya, ayah, dan ibu.',
          'Saya, ayah, dan adik perempuan.',
          'Saya, ibu, dan adik perempuan.',
          'Saya, ayah, ibu, dan adik perempuan.',
        ],
        answerIdx: 2,
        exp: 'Kalimat pertama paragraf pertama jelas menyatakan 「日曜日にわたしは母と妹といっしょに大きいデパートへ行きました」(Pada hari Minggu saya pergi ke department store besar bersama ibu dan adik perempuan). Ayah tidak ikut, sehingga mereka membelikan kue sebagai oleh-oleh untuk ayah.',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Rumah Tua di Desa yang Tenang',
    titleJp: 'しずかな村の古い家',
    paragraphs: [
      {
        jp: '夏休みにわたしはおじいさんとおばあさんの家へあそびに行きました。二人の家は山の中の小さい村にあります。東京から電車とバスで三時間くらいかかります。その村には高い建物やデパートがありません。でも、くうきがとてもきれいで、夜になるとほしがたくさん見えます。',
        id: 'Pada liburan musim panas, saya pergi berkunjung ke rumah kakek dan nenek. Rumah mereka berdua berada di sebuah desa kecil di tengah pegunungan. Dari Tokyo memakan waktu sekitar tiga jam naik kereta dan bus. Di desa itu tidak ada gedung tinggi maupun department store. Namun, udaranya sangat bersih dan saat malam banyak bintang terlihat.',
      },
      {
        jp: 'おじいさんたちの家は木で作った古い家です。へやは五つあって、たたみの部屋もあります。家のまえに広い庭があります。おばあさんは庭でやさいやあかい花をそだてています。家のうしろにはきれいな川がながれていて、夏はそこで泳ぐこともできます。',
        id: 'Rumah kakek dan nenek adalah rumah tua yang terbuat dari kayu. Ada lima ruangan, dan ada kamar beralas tatami juga. Di depan rumah ada halaman yang luas. Nenek menanam sayuran dan bunga merah di halaman. Di belakang rumah mengalir sungai yang bersih, dan pada musim panas kita juga bisa berenang di sana.',
      },
      {
        jp: '村のまんなかに小さい小学校とみせが一つだけあります。わたしはおばあさんといっしょに朝そのみせへ買い物に行きました。みせの人はみんなやさしくて、村の人とよく話をします。この村はとてもしずかで、にぎやかな東京とはぜんぜんちがいます。わたしはこの村とおじいさんたちの家がだいすきです。',
        id: 'Di tengah desa hanya ada satu sekolah dasar kecil dan satu toko. Pada pagi hari saya pergi berbelanja ke toko itu bersama nenek. Orang-orang di toko semuanya baik hati dan sering mengobrol dengan warga desa. Desa ini sangat tenang, benar-benar berbeda dengan Tokyo yang ramai. Saya sangat menyukai desa ini dan rumah kakek-nenek.',
      },
    ],
    questions: [
      {
        questionJp: 'おじいさんとおばあさんの家はどんな家ですか。',
        questionId: 'Rumah seperti apakah rumah kakek dan nenek?',
        options: [
          '東京の駅の近くにある新しい家です。',
          '木で作った古い家で、部屋が五つあります。',
          'デパートのとなりにある高い建物です。',
          '庭がない小さい家です。',
        ],
        optionsId: [
          'Rumah baru yang ada di dekat stasiun Tokyo.',
          'Rumah tua terbuat dari kayu dan memiliki lima ruangan.',
          'Gedung tinggi di sebelah department store.',
          'Rumah kecil yang tidak memiliki halaman.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menjelaskan 「おじいさんたちの家は木で作った古い家です。へやは五つあって」(Rumah kakek dan nenek adalah rumah tua terbuat dari kayu. Ada lima ruangan).',
      },
      {
        questionJp: '家のうしろにはなにがありますか。',
        questionId: 'Apa yang ada di belakang rumah?',
        options: [
          'きれいな川があります。',
          '大きいデパートがあります。',
          '広い庭があります。',
          '小さい小学校があります。',
        ],
        optionsId: [
          'Ada sungai yang bersih.',
          'Ada department store besar.',
          'Ada halaman yang luas.',
          'Ada sekolah dasar kecil.',
        ],
        answerIdx: 0,
        exp: 'Pada kalimat terakhir paragraf kedua tertulis 「家のうしろにはきれいな川がながれていて」(Di belakang rumah mengalir sungai yang bersih). Halaman luas ada di depan rumah, sedangkan SD kecil ada di tengah desa.',
      },
      {
        questionJp: 'この村についてただしいのはどれですか。',
        questionId: 'Manakah pernyataan yang benar mengenai desa ini?',
        options: [
          '東京から電車だけで一時間かかります。',
          '村には高い建物がたくさんあります。',
          '村にはみせが一つもありません。',
          'とてもしずかで、夜にほしがたくさん見えます。',
        ],
        optionsId: [
          'Memakan waktu satu jam dari Tokyo hanya dengan kereta.',
          'Di desa ada banyak gedung tinggi.',
          'Di desa tidak ada satu toko pun.',
          'Sangat tenang, dan pada malam hari terlihat banyak bintang.',
        ],
        answerIdx: 3,
        exp: 'Paragraf pertama dan ketiga menjelaskan bahwa desa itu sangat tenang 「とてもしずかで」 dan saat malam banyak bintang terlihat 「夜になるとほしがたくさん見えます」. Dari Tokyo butuh 3 jam naik kereta dan bus, tidak ada gedung tinggi, dan ada satu toko kecil.',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Hotel di Dekat Laut',
    titleJp: 'うみの近くのホテル',
    paragraphs: [
      {
        jp: 'せんしゅうの土曜日、わたしはつまといっしょにうみの近くのホテルへとまりました。そのホテルは去年たてられたばかりで、とてもきれいです。駅からタクシーで十五分くらいかかります。ホテルの入口は広くて、ロビーに大きな花が飾ってありました。ホテルの人はみんなえがおであいさつをしてくれました。',
        id: 'Sabtu minggu lalu, saya menginap di sebuah hotel dekat laut bersama istri saya. Hotel itu baru saja dibangun tahun lalu dan sangat indah. Dari stasiun memakan waktu sekitar lima belas menit naik taksi. Pintu masuk hotel luas, dan di lobi terpajang bunga besar. Semua staf hotel menyapa kami dengan senyuman.',
      },
      {
        jp: 'わたしたちの部屋は五階にありました。部屋のまどはとても大きくて、青い海がよく見えました。部屋には大きいベッドが二つと、きれいなシャワーがありました。夕方、わたしたちは一階の大きいおふろに入りました。おふろはとてもあたたかくて、つかれがぜんぶとれました。',
        id: 'Kamar kami berada di lantai lima. Jendela kamar sangat besar dan laut biru terlihat dengan jelas. Di kamar ada dua tempat tidur besar dan kamar mandi pancuran yang bersih. Pada sore hari, kami berendam di pemandian besar di lantai satu. Pemandiannya sangat hangat sehingga semua rasa lelah hilang.',
      },
      {
        jp: '晩ごはんは六時半から一階のレストランで食べました。そのレストランのさしみとやきざかなはしんせんで、とてもおいしかったです。つぎの日の朝、はやめに起きてあさごはんを食べました。そのあとで、ホテルのまえのうみを三十分くらいさんぽしました。とてもたのしいりょこうでしたから、また来たいです。',
        id: 'Makan malam kami santap mulai pukul setengah tujuh di restoran lantai satu. Sashimi dan ikan bakar restoran itu segar dan sangat enak. Keesokan paginya, kami bangun agak awal lalu makan sarapan. Setelah itu, kami berjalan-jalan di pantai depan hotel sekitar tiga puluh menit. Karena perjalanannya sangat menyenangkan, saya ingin datang lagi.',
      },
    ],
    questions: [
      {
        questionJp: '駅からホテルまでどのくらいかかりますか。',
        questionId: 'Berapa lama waktu tempuh dari stasiun ke hotel?',
        options: [
          '歩いて十五分くらいかかります。',
          'バスで三十分くらいかかります。',
          'タクシーで十五分くらいかかります。',
          '電車で五分くらいかかります。',
        ],
        optionsId: [
          'Sekitar lima belas menit berjalan kaki.',
          'Sekitar tiga puluh menit naik bus.',
          'Sekitar lima belas menit naik taksi.',
          'Sekitar lima menit naik kereta.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyatakan 「駅からタクシーで十五分くらいかかります」(Dari stasiun memakan waktu sekitar lima belas menit naik taksi).',
      },
      {
        questionJp: 'わたしたちの部屋についてただしいのはどれですか。',
        questionId: 'Manakah yang benar tentang kamar kami?',
        options: [
          '一階にあって、庭が見えます。',
          '小さいベッドが一つだけあります。',
          '古い部屋ですが、とても安いです。',
          '五階にあって、まどから青い海が見えます。',
        ],
        optionsId: [
          'Berada di lantai satu dan terlihat taman.',
          'Hanya ada satu tempat tidur kecil.',
          'Kamar tua, tetapi sangat murah.',
          'Berada di lantai lima dan dari jendela terlihat laut biru.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyebutkan 「わたしたちの部屋は五階にありました。部屋のまどはとても大きくて、青い海がよく見えました」(Kamar kami di lantai lima. Jendelanya sangat besar dan laut biru terlihat jelas).',
      },
      {
        questionJp: 'つぎの日の朝、あさごはんのあとでなにをしましたか。',
        questionId: 'Keesokan paginya, apa yang dilakukan setelah sarapan?',
        options: [
          'ホテルのまえのうみをさんぽしました。',
          '一階のおふろに入りました。',
          'レストランでさしみを食べました。',
          'すぐタクシーで駅へ帰りました。',
        ],
        optionsId: [
          'Berjalan-jalan di pantai depan hotel.',
          'Berendam di pemandian lantai satu.',
          'Makan sashimi di restoran.',
          'Segera pulang ke stasiun naik taksi.',
        ],
        answerIdx: 0,
        exp: 'Paragraf ketiga menyatakan 「つぎの日の朝、はやめに起きてあさごはんを食べました。そのあとで、ホテルのまえのうみを三十分くらいさんぽしました」(Keesokan paginya bangun lebih awal dan sarapan. Setelah itu berjalan-jalan di pantai depan hotel sekitar tiga puluh menit).',
      },
    ],
    level: 'easy',
  },
  {
    title: 'Bioskop dan Kafe Favorit',
    titleJp: 'えいがかんとすきなカフェ',
    paragraphs: [
      {
        jp: 'わたしはりなです。わたしは映画を見るのがとてもすきです。駅の近くに大きいビルがあって、その四階に新しいえいがかんがあります。このえいがかんは部屋が六つあって、スクリーンがとても大きいです。いすもやわらかいので、長い映画を見てもつかれません。',
        id: 'Saya Rina. Saya sangat suka menonton film. Di dekat stasiun ada gedung bertingkat besar, dan di lantai empatnya ada bioskop baru. Bioskop ini memiliki enam ruangan dan layarnya sangat besar. Karena kursinya juga empuk, menonton film panjang pun tidak terasa lelah.',
      },
      {
        jp: 'このえいがかんは水曜日にきっぷが安くなります。だから、わたしはこんしゅうの水曜日の夜、友達のまりさんと映画を見に行きました。わたしたちは日本の古い町の映画を見ました。その映画はすこしかなしかったですが、とてもおもしろかったです。まりさんも「また見たいね」と言いました。',
        id: 'Di bioskop ini, tiket menjadi lebih murah pada hari Rabu. Oleh karena itu, pada Rabu malam minggu ini saya pergi menonton film bersama teman saya, Mari. Kami menonton film tentang kota tua di Jepang. Film itu sedikit sedih, tetapi sangat menarik. Mari juga berkata, "Ingin menonton lagi ya."',
      },
      {
        jp: '映画のあとで、わたしたちは同じビルの一階へおりました。一階には大きい本屋と小さいカフェがあります。そのカフェは本屋のとなりにあって、いつもいいコーヒーのにおいがします。わたしたちはそこでコーヒーとパンをちゅうもんしました。一時間くらい映画の話をして、九時ごろ家に帰りました。',
        id: 'Setelah film selesai, kami turun ke lantai satu gedung yang sama. Di lantai satu ada toko buku besar dan kafe kecil. Kafe itu terletak di sebelah toko buku dan selalu beraroma kopi yang harum. Kami memesan kopi dan roti di sana. Kami mengobrol tentang film sekitar satu jam, lalu pulang ke rumah sekitar jam sembilan.',
      },
    ],
    questions: [
      {
        questionJp: 'りなさんとまりさんはどうして水曜日に映画を見に行きましたか。',
        questionId: 'Mengapa Rina dan Mari pergi menonton film pada hari Rabu?',
        options: [
          '水曜日はきっぷが安くなるからです。',
          '水曜日はえいがかんがすいているからです。',
          '水曜日は会社が休みだからです。',
          '水曜日はコーヒーが安いからです。',
        ],
        optionsId: [
          'Karena pada hari Rabu tiket menjadi murah.',
          'Karena pada hari Rabu bioskop sepi.',
          'Karena pada hari Rabu kantor libur.',
          'Karena pada hari Rabu kopi murah.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua jelas menyebutkan 「このえいがかんは水曜日にきっぷが安くなります。だから、わたしはこんしゅうの水曜日の夜、友達のまりさんと映画を見に行きました」(Di bioskop ini tiket menjadi murah pada hari Rabu. Karena itu...).',
      },
      {
        questionJp: 'カフェはどこにありますか。',
        questionId: 'Di manakah letak kafe tersebut?',
        options: [
          'ビルの四階のえいがかんのとなりにあります。',
          'ビルの一階の本屋のとなりにあります。',
          '駅のうしろの小さいビルの二階にあります。',
          'まりさんの家の近くにあります。',
        ],
        optionsId: [
          'Di sebelah bioskop lantai empat gedung.',
          'Di sebelah toko buku lantai satu gedung.',
          'Di lantai dua gedung kecil di belakang stasiun.',
          'Di dekat rumah Mari.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menyatakan 「同じビルの一階へおりました。一階には大きい本屋と小さいカフェがあります。そのカフェは本屋のとなりにあって」(Kami turun ke lantai satu gedung yang sama. Di lantai satu ada toko buku besar dan kafe kecil. Kafe itu ada di sebelah toko buku).',
      },
      {
        questionJp: 'りなさんは映画のあとでなにをしましたか。',
        questionId: 'Apa yang dilakukan Rina setelah menonton film?',
        options: [
          '本屋で日本の古い町の本を買いました。',
          'えいがかんでもう一本映画を見ました。',
          'カフェでコーヒーとパンを食べながら話しました。',
          'すぐ電車に乗って家に帰りました。',
        ],
        optionsId: [
          'Membeli buku tentang kota tua Jepang di toko buku.',
          'Menonton satu film lagi di bioskop.',
          'Mengobrol di kafe sambil menikmati kopi dan roti.',
          'Langsung naik kereta dan pulang ke rumah.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menjelaskan bahwa di kafe mereka memesan kopi dan roti 「そこでコーヒーとパンをちゅうもんしました」 lalu mengobrol tentang film sekitar satu jam sebelum pulang pukul sembilan.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Sekolah Bahasa Jepang di Tokyo',
    titleJp: '東京の日本語学校',
    paragraphs: [
      {
        jp: 'わたしはインドネシアから来たブディです。今年の四月から東京の日本語学校でべんきょうしています。わたしの学校は駅から歩いて五分のところにあります。学校のまえにコンビニがあって、朝よくそこで飲み物を買います。先生のへやも学生のへやもとてもあかるいです。',
        id: 'Saya Budi yang berasal dari Indonesia. Sejak bulan April tahun ini saya belajar di sekolah bahasa Jepang di Tokyo. Sekolah saya berada lima menit berjalan kaki dari stasiun. Di depan sekolah ada minimarket, dan pada pagi hari saya sering membeli minuman di sana. Baik ruang guru maupun ruang murid sangat terang.',
      },
      {
        jp: '学校の建物は三階まであります。一階にはじむしょとしょくどうがあります。二階と三階にきょうしつが六つあります。わたしのクラスは二階のいちばんおくのきょうしつです。クラスにはタイやかんこくやベトナムの学生が十五人います。',
        id: 'Gedung sekolah memiliki tiga lantai. Di lantai satu ada kantor tata usaha dan kantin. Di lantai dua dan tiga ada enam ruang kelas. Kelas saya berada di ruang kelas paling dalam di lantai dua. Di kelas ada lima belas siswa dari Thailand, Korea, dan Vietnam.',
      },
      {
        jp: 'じゅぎょうは月曜日から金曜日まで、午前九時から十二時半までです。先生はやさしくて、かんじやぶんぽうをわかりやすくおしえてくれます。じゅぎょうがおわったあとで、わたしはよく一階のしょくどうで友達と昼ごはんを食べます。しょくどうのカレーライスは四百円で、とてもおいしいです。午後は図書館へ行ってしゅくだいをします。',
        id: 'Pelajaran berlangsung dari Senin sampai Jumat, dari jam sembilan pagi sampai setengah satu siang. Guru ramah dan mengajarkan kanji serta tata bahasa dengan mudah dipahami. Setelah pelajaran selesai, saya sering makan siang bersama teman di kantin lantai satu. Nasi kari di kantin harganya empat ratus yen dan sangat enak. Pada sore hari saya pergi ke perpustakaan untuk mengerjakan PR.',
      },
    ],
    questions: [
      {
        questionJp: 'ブディさんの学校のじむしょとしょくどうは何階にありますか。',
        questionId: 'Di lantai berapa kantor tata usaha dan kantin sekolah Budi?',
        options: [
          '三階にあります。',
          '二階のいちばんおくにあります。',
          '地下一階にあります。',
          '一階にあります。',
        ],
        optionsId: [
          'Di lantai tiga.',
          'Di paling dalam lantai dua.',
          'Di lantai bawah tanah satu.',
          'Di lantai satu.',
        ],
        answerIdx: 3,
        exp: 'Paragraf kedua menyebutkan 「一階にはじむしょとしょくどうがあります」(Di lantai satu ada kantor tata usaha dan kantin).',
      },
      {
        questionJp: 'ブディさんはじゅぎょうのあとで、よくどこで昼ごはんを食べますか。',
        questionId: 'Setelah pelajaran, di manakah Budi sering makan siang?',
        options: [
          '学校のまえのコンビニです。',
          '駅の近くのレストランです。',
          '学校の一階のしょくどうです。',
          '二階のきょうしつです。',
        ],
        optionsId: [
          'Di minimarket depan sekolah.',
          'Di restoran dekat stasiun.',
          'Di kantin lantai satu sekolah.',
          'Di ruang kelas lantai dua.',
        ],
        answerIdx: 2,
        exp: 'Paragraf ketiga menyatakan 「じゅぎょうがおわったあとで、わたしはよく一階のしょくどうで友達と昼ごはんを食べます」(Setelah pelajaran selesai, saya sering makan siang bersama teman di kantin lantai satu). Di minimarket depan sekolah ia membeli minuman pada pagi hari.',
      },
      {
        questionJp: 'ブディさんの学校についてあっているのはどれですか。',
        questionId: 'Manakah yang sesuai tentang sekolah Budi?',
        options: [
          '駅から歩いて十五分かかります。',
          '月曜日から金曜日まで午前九時からじゅぎょうがあります。',
          'ブディさんのクラスは三階にあります。',
          'しょくどうのカレーライスは五百円です。',
        ],
        optionsId: [
          'Memakan waktu lima belas menit jalan kaki dari stasiun.',
          'Dari Senin sampai Jumat ada pelajaran mulai jam sembilan pagi.',
          'Kelas Budi berada di lantai tiga.',
          'Nasi kari di kantin harganya lima ratus yen.',
        ],
        answerIdx: 1,
        exp: 'Paragraf ketiga menulis 「じゅぎょうは月曜日から金曜日まで、午前九時から十二時半までです」(Pelajaran dari Senin sampai Jumat, pukul 09.00–12.30). Jarak dari stasiun 5 menit (bukan 15), kelas di lantai 2 (bukan 3), dan nasi kari 400 yen (bukan 500).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Jalan-jalan ke Museum Seni dan Taman',
    titleJp: 'びじゅつかんと公園のさんぽ',
    paragraphs: [
      {
        jp: '日曜日の朝、さとうさんは大きい公園のなかにあるびじゅつかんへ行きました。そのびじゅつかんは今年あたらしくオープンしました。駅からバスで二十分くらいかかります。びじゅつかんの建物はしろくて、まどがとても大きいです。だから、外から見てもとてもきれいです。',
        id: 'Pada Minggu pagi, Sato pergi ke museum seni yang berada di dalam taman besar. Museum seni itu baru dibuka tahun ini. Dari stasiun memakan waktu sekitar dua puluh menit naik bus. Bangunan museum seni itu berwarna putih dan jendelanya sangat besar. Karena itu, dilihat dari luar pun sangat indah.',
      },
      {
        jp: '入口できっぷを買ってから、なかに入りました。なかには広い部屋が四つありました。一階には日本の古いえがたくさんかざってありました。二階には山のしゃしんや海のしゃしんがありました。どの部屋もとてもしずかで、さとうさんはゆっくりえを見ることができました。',
        id: 'Setelah membeli tiket di pintu masuk, ia masuk ke dalam. Di dalam ada empat ruangan yang luas. Di lantai satu terpajang banyak lukisan tua Jepang. Di lantai dua ada foto-foto gunung dan foto-foto laut. Semua ruangannya sangat tenang, sehingga Sato bisa melihat lukisan dengan santai.',
      },
      {
        jp: 'びじゅつかんのなかではしゃしんをとってはいけません。だから、さとうさんは出口の近くの小さいみせへ行きました。そのみせで、きれいなえはがきを三まいかいました。そのあとで、外に出て公園をさんぽしました。公園のいけのそばで昼ごはんのパンを食べてから、家へ帰りました。',
        id: 'Di dalam museum seni tidak boleh mengambil foto. Oleh karena itu, Sato pergi ke toko kecil di dekat pintu keluar. Di toko itu, ia membeli tiga lembar kartu pos yang indah. Setelah itu, ia keluar dan berjalan-jalan di taman. Setelah makan roti makan siang di dekat kolam taman, ia pulang ke rumah.',
      },
    ],
    questions: [
      {
        questionJp: 'びじゅつかんの二階にはなにがありましたか。',
        questionId: 'Apa yang ada di lantai dua museum seni?',
        options: [
          '日本の古いえがありました。',
          '山や海のしゃしんがありました。',
          'きっぷを売るうけつけがありました。',
          'えはがきを売る小さいみせがありました。',
        ],
        optionsId: [
          'Ada lukisan tua Jepang.',
          'Ada foto-foto gunung dan laut.',
          'Ada loket yang menjual tiket.',
          'Ada toko kecil yang menjual kartu pos.',
        ],
        answerIdx: 1,
        exp: 'Paragraf kedua menyebutkan 「二階には山のしゃしんや海のしゃしんがありました」(Di lantai dua ada foto gunung dan foto laut). Lukisan tua Jepang ada di lantai satu.',
      },
      {
        questionJp: 'さとうさんはどうしてえはがきを買いましたか。',
        questionId: 'Mengapa Sato membeli kartu pos?',
        options: [
          '友達におみやげをたのまれたからです。',
          'きっぷといっしょに安く買えたからです。',
          '入口のみせがとても広かったからです。',
          'びじゅつかんのなかではしゃしんをとってはいけないからです。',
        ],
        optionsId: [
          'Karena diminta oleh-oleh oleh teman.',
          'Karena bisa dibeli murah bersama tiket.',
          'Karena toko di pintu masuk sangat luas.',
          'Karena di dalam museum seni tidak boleh mengambil foto.',
        ],
        answerIdx: 3,
        exp: 'Paragraf ketiga menyatakan 「びじゅつかんのなかではしゃしんをとってはいけません。だから、さとうさんは出口の近くの小さいみせへ行きました。そのみせで、きれいなえはがきを三まいかいました」(Di dalam museum tidak boleh memotret. Karena itu Sato pergi ke toko kecil dekat pintu keluar dan membeli tiga kartu pos).',
      },
      {
        questionJp: 'さとうさんは昼ごはんをどこで食べましたか。',
        questionId: 'Di manakah Sato makan siang?',
        options: [
          'びじゅつかんのなかのカフェです。',
          '駅の近くのレストランです。',
          '公園のいけのそばです。',
          '自分の家のなかです。',
        ],
        optionsId: [
          'Di kafe dalam museum seni.',
          'Di restoran dekat stasiun.',
          'Di dekat kolam taman.',
          'Di dalam rumahnya sendiri.',
        ],
        answerIdx: 2,
        exp: 'Kalimat terakhir paragraf ketiga tertulis 「公園のいけのそばで昼ごはんのパンを食べてから、家へ帰りました」(Setelah makan roti makan siang di dekat kolam taman, ia pulang ke rumah).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Pagi Sibuk di Bank dan Kantor Pos',
    titleJp: '銀行と郵便局のいそがしい朝',
    paragraphs: [
      {
        jp: 'きょうは月曜日です。たかはしさんは会社へ行くまえに、いろいろ用事がありました。いつもより三十分はやく、午前八時半にマンションを出ました。マンションの近くに大きいみちがあります。まず、そのみちのかどにある郵便局へ行きました。',
        id: 'Hari ini hari Senin. Sebelum pergi ke kantor, Takahashi memiliki berbagai urusan. Ia keluar dari apartemen pada pukul setengah sembilan pagi, tiga puluh menit lebih awal daripada biasanya. Di dekat apartemen ada jalan besar. Pertama-tama, ia pergi ke kantor pos yang ada di sudut jalan itu.',
      },
      {
        jp: 'たかはしさんは大阪に住んでいる兄に大きいにもつを送りました。にもつのなかにはあたらしい本とおかしが入っていました。郵便局の人がていねいにお金をけいさんしてくれました。そのあとで、みちをわたってむかいがわの銀行へ行きました。九時ちょうどに銀行があいたので、すぐなかに入ってお金をおろしました。',
        id: 'Takahashi mengirim paket besar kepada kakak laki-lakinya yang tinggal di Osaka. Di dalam paket itu ada buku baru dan camilan. Petugas kantor pos menghitung biayanya dengan sopan. Setelah itu, ia menyeberang jalan dan pergi ke bank di seberangnya. Karena bank buka tepat pukul sembilan, ia segera masuk dan mengambil uang.',
      },
      {
        jp: '銀行を出てから、たかはしさんは急いで駅まで歩きました。電車はとてもこんでいましたが、九時半に会社の近くの駅につきました。会社のとなりに小さいコンビニがあります。そこであたたかいコーヒーとパンを買いました。九時四十五分に会社について、すこしほっとしました。',
        id: 'Setelah keluar dari bank, Takahashi berjalan tergesa-gesa menuju stasiun. Keretanya sangat penuh, tetapi pada pukul setengah sepuluh ia tiba di stasiun dekat kantornya. Di sebelah kantor ada minimarket kecil. Di sana ia membeli kopi hangat dan roti. Pada pukul sembilan lewat empat puluh lima ia tiba di kantor dan merasa sedikit lega.',
      },
    ],
    questions: [
      {
        questionJp: 'たかはしさんはいつも何時にマンションを出ますか。',
        questionId: 'Jam berapa biasanya Takahashi keluar dari apartemen?',
        options: [
          '午前八時に出ます。',
          '午前八時半に出ます。',
          '午前九時に出ます。',
          '午前九時半に出ます。',
        ],
        optionsId: [
          'Keluar pukul delapan pagi.',
          'Keluar pukul setengah sembilan pagi.',
          'Keluar pukul sembilan pagi.',
          'Keluar pukul setengah sepuluh pagi.',
        ],
        answerIdx: 2,
        exp: 'Paragraf pertama menyebutkan 「いつもより三十分はやく、午前八時半にマンションを出ました」(Keluar apartemen pukul 08.30, tiga puluh menit lebih awal dari biasanya). Artinya, biasanya ia keluar pukul 09.00 (午前九時).',
      },
      {
        questionJp: '銀行はどこにありますか。',
        questionId: 'Di manakah letak bank tersebut?',
        options: [
          'みちをはさんで郵便局のむかいがわにあります。',
          'たかはしさんの会社のとなりにあります。',
          'コンビニの二階にあります。',
          '大阪の駅のまえにあります。',
        ],
        optionsId: [
          'Di seberang jalan dari kantor pos.',
          'Di sebelah perusahaan Takahashi.',
          'Di lantai dua minimarket.',
          'Di depan stasiun Osaka.',
        ],
        answerIdx: 0,
        exp: 'Paragraf kedua menjelaskan bahwa setelah dari kantor pos, ia menyeberang jalan menuju bank di seberangnya: 「みちをわたってむかいがわの銀行へ行きました」.',
      },
      {
        questionJp: 'たかはしさんはきょうの朝、どのじゅんばんで場所へ行きましたか。',
        questionId: 'Dengan urutan tempat yang manakah Takahashi pergi pagi ini?',
        options: [
          '銀行 → 郵便局 → コンビニ → 会社',
          '郵便局 → 銀行 → コンビニ → 会社',
          '郵便局 → コンビニ → 銀行 → 会社',
          'コンビニ → 郵便局 → 銀行 → 会社',
        ],
        optionsId: [
          'Bank → Kantor pos → Minimarket → Kantor',
          'Kantor pos → Bank → Minimarket → Kantor',
          'Kantor pos → Minimarket → Bank → Kantor',
          'Minimarket → Kantor pos → Bank → Kantor',
        ],
        answerIdx: 1,
        exp: 'Urutan perjalanan Takahashi sesuai cerita adalah: pertama ke kantor pos (郵便局) untuk mengirim paket, kedua menyeberang ke bank (銀行) jam 09.00, ketiga naik kereta lalu ke minimarket (コンビニ) sebelah kantor untuk membeli kopi dan roti, dan terakhir tiba di kantor (会社) jam 09.45.',
      },
    ],
    level: 'medium',
  },
];
