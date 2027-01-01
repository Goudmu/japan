import type { QuizReadingRaw } from '@/data/readings/types';

export const N5_READINGS_UNIT_7_B: QuizReadingRaw[] = [
  {
    title: 'Lari Pagi atau Berenang di Kolam?',
    titleJp: '朝のジョギングとプール',
    paragraphs: [
      {
        jp: 'わたしは体のために、毎週三回ぐらい運動をしています。天気のいい朝は、家の近くの公園で三十分ぐらいジョギングをします。公園には大きい木がたくさんあって、朝の空気がとてもきれいです。走ると足が少しつかれてきますが、気持ちがいいです。家へ帰ってから、すぐシャワーをあびて顔を洗います。',
        id: 'Demi kesehatan tubuh, saya berolahraga sekitar tiga kali setiap minggu. Pada pagi hari yang cerah, saya joging sekitar tiga puluh menit di taman dekat rumah. Di taman ada banyak pohon besar dan udara paginya sangat bersih. Saat berlari kaki saya sedikit lelah, tetapi rasanya menyenangkan. Setelah pulang ke rumah, saya langsung mandi pancuran dan mencuci muka.',
      },
      {
        jp: 'でも、雨の日やとても暑い日は、公園で走ることができません。そんな日は、駅の近くのスポーツセンターへ行ってプールで泳ぎます。プールは建物の中にあるので、天気に関係なく運動ができます。水の中で手と足を大きく動かすと、体全体が元気になります。ジョギングよりお金がかかりますが、夏はとてもすずしくて好きです。',
        id: 'Namun, pada hari hujan atau hari yang sangat panas, saya tidak bisa berlari di taman. Pada hari seperti itu, saya pergi ke pusat olahraga dekat stasiun dan berenang di kolam renang. Karena kolam renangnya berada di dalam gedung, saya bisa berolahraga tanpa terpengaruh cuaca. Ketika menggerakkan tangan dan kaki lebar-lebar di dalam air, seluruh tubuh menjadi bugar. Meski biayanya lebih mahal daripada joging, saya menyukainya karena sangat sejuk di musim panas.',
      },
      {
        jp: 'ジョギングと水泳は、どちらもいい運動だと思います。ジョギングはお金がかからなくて、いつでも始められるのが便利です。水泳は足にやさしくて、たくさん泳いでもあまり痛くなりません。これからは、晴れの日は公園で走って、雨の日はプールで泳ぎたいです。毎日元気でいられるように、楽しく続けようと思います。',
        id: 'Menurut saya, joging dan berenang sama-sama olahraga yang bagus. Joging praktis karena tidak memerlukan biaya dan bisa dimulai kapan saja. Berenang ramah bagi kaki, dan meskipun berenang banyak, kaki tidak terlalu terasa sakit. Mulai sekarang, pada hari cerah saya ingin berlari di taman, dan pada hari hujan saya ingin berenang di kolam renang. Supaya bisa tetap sehat setiap hari, saya berniat melanjutkannya dengan gembira.',
      },
    ],
    questions: [
      {
        questionJp: 'この人は、どんな日にプールへ行きますか。',
        questionId: 'Pada hari seperti apa orang ini pergi ke kolam renang?',
        options: [
          '天気のいい朝',
          '雨の日やとても暑い日',
          '毎週日曜日の夜',
          '足がとても痛い日',
        ],
        optionsId: [
          'Pagi hari yang cerah',
          'Hari hujan atau hari yang sangat panas',
          'Setiap malam hari Minggu',
          'Hari ketika kaki sangat sakit',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyebutkan bahwa pada hari hujan atau hari yang sangat panas (雨の日やとても暑い日), ia pergi ke pusat olahraga dan berenang di kolam.',
      },
      {
        questionJp: 'ジョギングのどんなところが便利だと言っていますか。',
        questionId: 'Bagian mana dari joging yang menurutnya praktis?',
        options: [
          '夏でもとてもすずしいところ',
          '建物の中でいつでもできるところ',
          'お金がかからなくて、いつでも始められるところ',
          '手と足をあまり動かさなくていいところ',
        ],
        optionsId: [
          'Sangat sejuk meskipun di musim panas',
          'Bisa dilakukan kapan saja di dalam gedung',
          'Tidak memerlukan biaya dan bisa dimulai kapan saja',
          'Tidak perlu banyak menggerakkan tangan dan kaki',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menjelaskan bahwa joging praktis karena tidak mengeluarkan uang dan bisa dimulai kapan saja (お金がかからなくて、いつでも始められるのが便利です).',
      },
      {
        questionJp: 'この人は、ジョギングをしたあとですぐ何をしますか。',
        questionId: 'Apa yang langsung dilakukan orang ini setelah joging?',
        options: [
          'シャワーをあびて顔を洗います。',
          'スポーツセンターで泳ぎます。',
          '公園で大きい木を見ます。',
          '病院へ行って休みます。',
        ],
        optionsId: [
          'Mandi pancuran dan mencuci muka.',
          'Berenang di pusat olahraga.',
          'Melihat pohon besar di taman.',
          'Pergi ke rumah sakit dan beristirahat.',
        ],
        answerIdx: 0,
        exp: 'Di akhir paragraf 1 tertulis bahwa setelah pulang ke rumah, ia langsung mandi pancuran dan mencuci muka (すぐシャワーをあびて顔を洗います).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Email untuk Ibu tentang Flu di Tokyo',
    titleJp: '東京から母へのメール',
    paragraphs: [
      {
        jp: 'お母さん、元気ですか。わたしは先週の金曜日から少しかぜをひいてしまいました。木曜日の夜に雨がふって、かさを持たないで家へ帰ったからです。金曜日の朝起きたとき、のどが痛くて、頭も少し重かったです。ねつをはかったら、三十七度八分ありました。',
        id: 'Ibu, apakah Ibu sehat? Sejak hari Jumat minggu lalu saya sedikit masuk angin. Itu karena pada Kamis malam turun hujan dan saya pulang ke rumah tanpa membawa payung. Saat bangun pada Jumat pagi, tenggorokan saya sakit dan kepala saya juga terasa agak berat. Ketika saya mengukur suhu badan, demamnya 37,8 derajat.',
      },
      {
        jp: 'その日は学校を休んで、近くのクリニックへ行きました。医者に口とのどを見てもらって、かぜの薬をもらいました。医者は「あたたかい物を飲んで、よく寝てください」と言いました。帰りにスーパーでりんごとやわらかいパンを買いました。薬を飲んで一日中ベッドで寝たら、夜にはねつが少し下がりました。',
        id: 'Hari itu saya libur sekolah dan pergi ke klinik terdekat. Dokter memeriksa mulut dan tenggorokan saya, lalu saya diberi obat flu. Dokter berkata, "Minumlah sesuatu yang hangat dan tidurlah yang nyenyak." Dalam perjalanan pulang, saya membeli apel dan roti lembut di supermarket. Setelah minum obat dan tidur seharian di tempat tidur, pada malam hari demam saya sedikit turun.',
      },
      {
        jp: '土曜日と日曜日も外へ出ないで、部屋で静かに休みました。今日、月曜日の朝にはねつもなくなって、頭もすっかり軽くなりました。もう元気ですから、心配しないでください。これからは雨の日にかさを忘れないように気をつけます。また来週、電話をしますね。',
        id: 'Hari Sabtu dan Minggu juga saya tidak keluar rumah dan beristirahat dengan tenang di kamar. Hari ini, Senin pagi, demam saya sudah hilang dan kepala saya sudah terasa sangat ringan. Saya sudah sehat kembali, jadi jangan khawatir ya. Mulai sekarang saya akan berhati-hati agar tidak lupa membawa payung saat hari hujan. Minggu depan saya akan menelepon lagi ya.',
      },
    ],
    questions: [
      {
        questionJp: 'この人は、どうしてかぜをひきましたか。',
        questionId: 'Mengapa orang ini terkena flu?',
        options: [
          '毎日とても遅くまで勉強したから',
          '冷たい水をたくさん飲んだから',
          'プールで長い時間泳いだから',
          '雨の夜にかさを持たないで帰ったから',
        ],
        optionsId: [
          'Karena belajar sampai sangat larut setiap hari',
          'Karena minum banyak air dingin',
          'Karena berenang dalam waktu lama di kolam renang',
          'Karena pulang tanpa membawa payung di malam hujan',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menjelaskan penyebabnya: pada Kamis malam turun hujan dan ia pulang tanpa membawa payung (かさを持たないで家へ帰ったからです).',
      },
      {
        questionJp: '金曜日に医者は何と言いましたか。',
        questionId: 'Apa yang dikatakan dokter pada hari Jumat?',
        options: [
          'あたたかい物を飲んで、よく寝てください。',
          '毎日公園で少し歩いてください。',
          '月曜日まで何も食べないでください。',
          '大きい病院へすぐ行ってください。',
        ],
        optionsId: [
          'Minumlah sesuatu yang hangat dan tidurlah yang nyenyak.',
          'Berjalanlah sedikit di taman setiap hari.',
          'Jangan makan apa pun sampai hari Senin.',
          'Segeralah pergi ke rumah sakit besar.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 mengutip pesan dokter: 「あたたかい物を飲んで、よく寝てください」.',
      },
      {
        questionJp: 'メールを書いた月曜日の朝、この人の体はどうですか。',
        questionId: 'Bagaimana kondisi tubuh orang ini pada Senin pagi saat menulis email?',
        options: [
          'まだねつがあって学校を休んでいます。',
          '頭がまだとても重くて痛いです。',
          'ねつがなくなって、もう元気です。',
          'のどが痛くて電話ができません。',
        ],
        optionsId: [
          'Masih demam dan libur sekolah.',
          'Kepalanya masih sangat berat dan sakit.',
          'Demamnya sudah hilang dan sudah sehat kembali.',
          'Tenggorokannya sakit sehingga tidak bisa menelepon.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyatakan bahwa pada Senin pagi demamnya hilang, kepalanya ringan, dan ia sudah sehat (もう元気ですから).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Berjalan Kaki Bersama di Akhir Pekan',
    titleJp: '週末のウォーキング',
    paragraphs: [
      {
        jp: '先週の日曜日、友達のさくらさんとけんたさんと一緒にウォーキングをしました。朝九時に駅の前で会って、川の近くの道を歩きました。三人で楽しく話しながら歩いたので、時間がたつのがとても早かったです。途中できれいな白い鳥や小さい花をたくさん見ました。一時間ぐらい歩いてから、公園のベンチで少し休みました。',
        id: 'Hari Minggu minggu lalu, saya berjalan kaki bersama teman saya, Sakura dan Kenta. Kami bertemu di depan stasiun pukul sembilan pagi dan berjalan di jalan dekat sungai. Karena berjalan sambil mengobrol dengan gembira bertiga, waktu terasa berlalu sangat cepat. Di tengah jalan kami melihat banyak burung putih yang indah dan bunga-bunga kecil. Setelah berjalan sekitar satu jam, kami beristirahat sebentar di bangku taman.',
      },
      {
        jp: 'ベンチに座って、持って来た水とバナナを食べました。けんたさんはスマートフォンの画面を見て、「もう七千歩も歩きましたよ」と言いました。さくらさんは「一万歩までがんばりましょう」と言って笑いました。わたしの足は少しつかれていましたが、みんなと一緒だったので元気が出ました。十五分休んでから、また歩き始めました。',
        id: 'Sambil duduk di bangku, kami minum air dan makan pisang yang kami bawa. Kenta melihat layar ponselnya lalu berkata, "Kita sudah berjalan tujuh ribu langkah lho." Sakura tertawa dan berkata, "Ayo semangat sampai sepuluh ribu langkah." Kaki saya sedikit lelah, tetapi karena bersama teman-teman saya kembali bersemangat. Setelah beristirahat lima belas menit, kami mulai berjalan lagi.',
      },
      {
        jp: '昼の十二時ごろ、大きい公園に着いたとき、ちょうど一万歩になりました。三人で手と足のストレッチをして、ゆっくり体をのばしました。そのあと、近くのレストランで野菜がたくさん入った昼ごはんを食べました。一人で歩くより、友達と一緒に歩くほうがずっと楽しいと思いました。来月もみんなで別の道を歩く約束をしました。',
        id: 'Sekitar pukul dua belas siang, saat tiba di taman besar, jumlah langkah kami tepat mencapai sepuluh ribu langkah. Kami bertiga melakukan peregangan tangan dan kaki untuk meluruskan tubuh perlahan. Setelah itu, kami makan siang berisi banyak sayuran di restoran terdekat. Saya merasa berjalan bersama teman jauh lebih menyenangkan daripada berjalan sendirian. Bulan depan kami juga berjanji untuk berjalan di rute yang berbeda bersama-sama.',
      },
    ],
    questions: [
      {
        questionJp: '三人は日曜日の朝、どこで会いましたか。',
        questionId: 'Di mana mereka bertiga bertemu pada Minggu pagi?',
        options: [
          '駅の前',
          '大きい公園の中',
          'レストランの前',
          '川の橋の上',
        ],
        optionsId: [
          'Di depan stasiun',
          'Di dalam taman besar',
          'Di depan restoran',
          'Di atas jembatan sungai',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan bahwa mereka bertemu di depan stasiun pada pukul sembilan pagi (朝九時に駅の前で会って).',
      },
      {
        questionJp: '一万歩になったあと、三人はすぐ何をしましたか。',
        questionId: 'Apa yang langsung dilakukan mereka bertiga setelah mencapai sepuluh ribu langkah?',
        options: [
          'ベンチでバナナを食べました。',
          'すぐ電車に乗って家へ帰りました。',
          '川の近くの道をもう一回歩きました。',
          '手と足のストレッチをしました。',
        ],
        optionsId: [
          'Makan pisang di bangku.',
          'Langsung naik kereta dan pulang ke rumah.',
          'Berjalan sekali lagi di jalan dekat sungai.',
          'Melakukan peregangan tangan dan kaki.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyatakan bahwa setelah mencapai sepuluh ribu langkah, mereka bertiga melakukan peregangan tangan dan kaki (三人で手と足のストレッチをして).',
      },
      {
        questionJp: 'この人はウォーキングについてどう思いましたか。',
        questionId: 'Bagaimana pendapat orang ini tentang jalan kaki?',
        options: [
          '一人で歩くほうが早くていいと思いました。',
          '友達と一緒に歩くほうがずっと楽しいと思いました。',
          '一万歩は多すぎるので来月は休みたいと思いました。',
          '足が痛いからもう歩きたくないと思いました。',
        ],
        optionsId: [
          'Berjalan sendirian lebih cepat dan bagus.',
          'Berjalan bersama teman jauh lebih menyenangkan.',
          'Sepuluh ribu langkah terlalu banyak sehingga bulan depan ingin libur.',
          'Karena kaki sakit, tidak ingin berjalan lagi.',
        ],
        answerIdx: 1,
        exp: 'Di paragraf 3 tertulis bahwa berjalan bersama teman terasa jauh lebih menyenangkan daripada berjalan sendiri (友達と一緒に歩くほうがずっと楽しいと思いました).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Mandi Berendam atau Mandi Pancuran?',
    titleJp: 'おふろとシャワー',
    paragraphs: [
      {
        jp: 'わたしは毎日、朝と夜に体をきれいにします。朝は時間があまりないので、五分ぐらいシャワーをあびます。あたたかいお湯で顔と体を洗うと、ねむい目がはっきり覚めます。それから、ていねいに歯をみがいて、きれいな服を着ます。朝のシャワーは短くて、いそがしい日にとても便利です。',
        id: 'Setiap hari, saya membersihkan tubuh pada pagi dan malam hari. Pada pagi hari tidak ada banyak waktu, jadi saya mandi pancuran sekitar lima menit. Saat mencuci wajah dan tubuh dengan air hangat, mata yang mengantuk menjadi benar-benar terjaga. Setelah itu, saya menyikat gigi dengan teliti dan memakai pakaian bersih. Mandi pancuran di pagi hari singkat dan sangat praktis di hari yang sibuk.',
      },
      {
        jp: 'でも、夜はゆっくりおふろに入るのが好きです。特に冬やたくさん歩いた日は、あたたかいおふろに十五分ぐらい入ります。お湯につかると、つかれた足と体がとても楽になります。おふろの中で目を閉じて休むと、一日のつかれがなくなります。シャワーだけの日より、おふろに入った日のほうが夜よく眠れます。',
        id: 'Namun, pada malam hari saya suka berendam dengan santai di bak mandi. Terutama di musim dingin atau pada hari ketika saya banyak berjalan, saya berendam di air hangat sekitar lima belas menit. Saat berendam di air hangat, kaki dan tubuh yang lelah terasa sangat lega. Ketika memejamkan mata dan beristirahat di dalam bak mandi, rasa lelah seharian pun hilang. Saya bisa tidur lebih nyenyak pada malam hari saat berendam dibandingkan hari saat hanya mandi pancuran.',
      },
      {
        jp: 'わたしの妹は、夜もシャワーだけのことが多いです。妹は「おふろを洗うのがたいへんだから、シャワーのほうが好き」と言います。わたしは毎週日曜日に妹と一緒にふろ場をきれいに掃除します。おふろもシャワーもそれぞれいいところがあると思います。みなさんは、夜おふろに入りますか、それともシャワーだけですか。',
        id: 'Adik perempuan saya sering hanya mandi pancuran bahkan pada malam hari. Adik saya berkata, "Karena membersihkan bak mandi itu merepotkan, saya lebih suka pancuran." Setiap hari Minggu saya membersihkan kamar mandi bersama adik perempuan saya. Menurut saya, baik berendam maupun pancuran masing-masing memiliki kelebihan. Kalian semua, apakah malam hari berendam atau hanya mandi pancuran?',
      },
    ],
    questions: [
      {
        questionJp: 'この人は、どうして朝シャワーをあびますか。',
        questionId: 'Mengapa orang ini mandi pancuran pada pagi hari?',
        options: [
          'おふろのお湯が冷たいから',
          '妹がおふろを使っているから',
          '時間がなくて、目が覚めるから',
          '医者にそう言われたから',
        ],
        optionsId: [
          'Karena air di bak mandi dingin',
          'Karena adik perempuannya sedang memakai bak mandi',
          'Karena tidak punya banyak waktu dan membuat mata terjaga',
          'Karena dokter menyuruh begitu',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menjelaskan bahwa pada pagi hari tidak ada banyak waktu (朝は時間があまりないので) dan air hangat membuat mata yang mengantuk menjadi segar terjaga.',
      },
      {
        questionJp: 'この人は、夜おふろに入るとどうなると言っていますか。',
        questionId: 'Apa yang terjadi menurut orang ini jika ia berendam pada malam hari?',
        options: [
          '朝早く起きられなくなります。',
          'つかれがなくなって、よく眠れます。',
          'おなかがすいてしまいます。',
          '頭が少し痛くなります。',
        ],
        optionsId: [
          'Tidak bisa bangun pagi-pagi.',
          'Rasa lelah hilang dan bisa tidur lebih nyenyak.',
          'Perut menjadi lapar.',
          'Kepala menjadi sedikit sakit.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyebutkan bahwa berendam menghilangkan rasa lelah seharian dan membuatnya tidur lebih nyenyak (おふろに入った日のほうが夜よく眠れます).',
      },
      {
        questionJp: '妹は、どうしてシャワーのほうが好きだと言っていますか。',
        questionId: 'Mengapa adik perempuannya mengatakan lebih suka mandi pancuran?',
        options: [
          'お湯が熱すぎるから',
          '夜はおふろに入る時間がないから',
          'ふろ場がとても狭いから',
          'おふろを洗うのがたいへんだから',
        ],
        optionsId: [
          'Karena air panasnya terlalu panas',
          'Karena pada malam hari tidak ada waktu berendam',
          'Karena kamar mandinya sangat sempit',
          'Karena membersihkan bak mandi itu merepotkan',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 mengutip perkataan adiknya: 「おふろを洗うのがたいへんだから、シャワーのほうが好き」.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Pengalaman Sakit Perut Setelah Makan Pedas',
    titleJp: 'からい料理でおなかが痛い',
    paragraphs: [
      {
        jp: '先週の土曜日、友達のたかしさんと新しいラーメン屋へ行きました。その店はとてもからいラーメンで有名な店です。たかしさんはからい料理が大好きで、いちばんからいラーメンを注文しました。わたしはあまりからい物が得意ではありませんが、少し食べてみたくて同じ物を頼みました。一口食べたら、口の中がすごく熱くなって、顔からあせがたくさん出ました。',
        id: 'Sabtu minggu lalu, saya pergi ke kedai ramen baru bersama teman saya, Takashi. Kedai itu terkenal dengan ramennya yang sangat pedas. Takashi sangat menyukai makanan pedas dan memesan ramen yang paling pedas. Saya sebenarnya tidak terlalu kuat makan pedas, tetapi karena ingin mencoba sedikit, saya memesan menu yang sama. Begitu makan satu suap, mulut saya terasa sangat panas dan banyak keringat keluar dari wajah saya.',
      },
      {
        jp: '冷たい水を何ばいも飲みながら、なんとか半分ぐらい食べました。でも、家へ帰ってから三時間ぐらいして、急におなかが痛くなりました。トイレに何度も行って、ベッドで横になってもなかなか眠れませんでした。冷蔵庫に冷たい飲み物がありましたが、母に「あたたかいお湯を飲みなさい」と言われました。おなかの薬を飲んで、あたたかいお湯をゆっくり飲みました。',
        id: 'Sambil minum beberapa gelas air dingin, entah bagaimana saya berhasil makan sekitar setengahnya. Namun, sekitar tiga jam setelah pulang ke rumah, tiba-tiba perut saya terasa sakit. Saya berkali-kali pergi ke toilet, dan meskipun berbaring di tempat tidur, saya sulit tidur. Di kulkas ada minuman dingin, tetapi ibu berkata, "Minumlah air hangat." Saya minum obat sakit perut lalu meminum air hangat perlahan-lahan.',
      },
      {
        jp: '次の日の朝、おなかの痛みはやっとなくなりました。でも、まだ少しおなかが弱かったので、朝はおかゆだけ食べました。昼も夜も、あぶらが多い料理やからい料理はやめて、やさしい味のスープを飲みました。たかしさんは全然おなかが痛くならなかったと聞いて、とてもおどろきました。これからは、自分の体に合う食べ物をえらぼうと思います。',
        id: 'Pada keesokan paginya, sakit perut saya akhirnya hilang. Namun, karena perut saya masih sedikit lemah, pagi itu saya hanya makan bubur. Siang dan malam juga saya menghindari makanan berminyak atau pedas, dan minum sup dengan rasa yang ringan. Saya sangat terkejut mendengar bahwa perut Takashi tidak sakit sama sekali. Mulai sekarang, saya berniat memilih makanan yang cocok dengan tubuh saya sendiri.',
      },
    ],
    questions: [
      {
        questionJp: 'この人は、ラーメン屋で何を注文しましたか。',
        questionId: 'Apa yang dipesan orang ini di kedai ramen?',
        options: [
          'あぶらが少ないやさしい味のラーメン',
          'たかしさんと同じ、いちばんからいラーメン',
          '野菜がたくさん入った冷たいラーメン',
          'おかゆとあたたかいスープ',
        ],
        optionsId: [
          'Ramen rasa ringan dengan sedikit minyak',
          'Ramen paling pedas yang sama dengan Takashi',
          'Ramen dingin dengan banyak sayuran',
          'Bubur dan sup hangat',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menyebutkan bahwa Takashi memesan ramen paling pedas dan ia memesan menu yang sama (同じ物を頼みました).',
      },
      {
        questionJp: 'おなかが痛くなったとき、この人は何を飲みましたか。',
        questionId: 'Apa yang diminum orang ini saat perutnya sakit?',
        options: [
          'おなかの薬とあたたかいお湯',
          '冷蔵庫にあった冷たい水',
          '甘いジュースと牛乳',
          'あたたかいコーヒー',
        ],
        optionsId: [
          'Obat sakit perut dan air hangat',
          'Air dingin yang ada di kulkas',
          'Jus manis dan susu',
          'Kopi hangat',
        ],
        answerIdx: 0,
        exp: 'Di akhir paragraf 2 tertulis bahwa ia minum obat sakit perut dan air hangat perlahan-lahan (おなかの薬を飲んで、あたたかいお湯をゆっくり飲みました).',
      },
      {
        questionJp: '次の日、この人はどんな食事をしましたか。',
        questionId: 'Makanan seperti apa yang dimakan orang ini pada hari berikutnya?',
        options: [
          '朝からラーメンを半分食べました。',
          '一日中何も食べないで寝ました。',
          'からい料理を少しだけ食べました。',
          '朝はおかゆを食べて、昼と夜はスープを飲みました。',
        ],
        optionsId: [
          'Makan setengah porsi ramen sejak pagi.',
          'Tidur seharian tanpa makan apa pun.',
          'Makan sedikit makanan pedas.',
          'Pagi makan bubur, lalu siang dan malam minum sup.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menjelaskan bahwa paginya ia hanya makan bubur, dan siang serta malam minum sup dengan rasa yang ringan.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Surat untuk Teman yang Sedang Sakit',
    titleJp: '病気の友達への手紙',
    paragraphs: [
      {
        jp: 'けんじさんへ。今週の火曜日から学校を休んでいると聞きました。体の調子はどうですか。先生から「けんじさんは高いねつとせきが出て、家で休んでいます」と聞きました。クラスの友達もみんな、けんじさんのことをとても心配しています。',
        id: 'Untuk Kenji. Saya mendengar kamu libur sekolah sejak Selasa minggu ini. Bagaimana kondisi tubuhmu? Saya mendengar dari guru bahwa "Kenji mengalami demam tinggi dan batuk, jadi sedang beristirahat di rumah." Semua teman di kelas juga sangat mengkhawatirkanmu.',
      },
      {
        jp: '火曜日と水曜日の授業のノートをコピーして、この手紙と一緒に送ります。数学と英語の新しいページを分かりやすくまとめておきました。でも、今すぐ勉強しなくても大丈夫ですから、まずゆっくり休んでください。医者からもらった薬を毎日ちゃんと飲んで、あたたかいお茶をたくさん飲んでくださいね。部屋がかわきやすいので、のどを大切にしてください。',
        id: 'Saya menyalin catatan pelajaran hari Selasa dan Rabu, lalu mengirimkannya bersama surat ini. Saya sudah merangkum halaman baru matematika dan bahasa Inggris agar mudah dipahami. Namun, tidak apa-apa jika tidak langsung belajar sekarang, jadi istirahatlah dengan tenang terlebih dahulu. Minumlah obat dari dokter dengan teratur setiap hari dan minumlah banyak teh hangat ya. Karena kamar mudah kering, jagalah tenggorokanmu baik-baik.',
      },
      {
        jp: '来週の金曜日にクラスでスポーツ大会がありますが、むりをしないでください。けんじさんが元気になるのがいちばん大切です。もし買い物などで困っていることがあったら、いつでもメールを送ってください。わたしが家の近くまで持って行きますよ。一日も早く元気になって、また学校で一緒に話しましょう。',
        id: 'Jumat minggu depan ada festival olahraga di kelas, tetapi jangan memaksakan diri ya. Yang paling penting adalah kamu sembuh kembali. Jika ada kesulitan seperti berbelanja dan sebagainya, kirimlah email kapan saja. Saya akan mengantarkannya sampai ke dekat rumahmu. Semoga lekas sembuh dan mari mengobrol bersama lagi di sekolah.',
      },
    ],
    questions: [
      {
        questionJp: 'けんじさんはどうして学校を休んでいますか。',
        questionId: 'Mengapa Kenji libur sekolah?',
        options: [
          '足をけがして歩けないから',
          'おなかが痛くて病院にいるから',
          '高いねつとせきが出ているから',
          '歯が痛くてクリニックへ行くから',
        ],
        optionsId: [
          'Karena kakinya cedera dan tidak bisa berjalan',
          'Karena perutnya sakit dan berada di rumah sakit',
          'Karena mengalami demam tinggi dan batuk',
          'Karena giginya sakit dan pergi ke klinik',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menyebutkan informasi dari guru bahwa Kenji mengalami demam tinggi dan batuk (高いねつとせきが出て).',
      },
      {
        questionJp: '手紙を書いた人は、手紙と一緒に何を送りましたか。',
        questionId: 'Apa yang dikirim penulis surat bersama surat ini?',
        options: [
          'あたたかいお茶とくだもの',
          'スポーツ大会の服',
          'かぜの薬',
          '火曜日と水曜日の授業のノートのコピー',
        ],
        optionsId: [
          'Teh hangat dan buah-buahan',
          'Pakaian festival olahraga',
          'Obat flu',
          'Salinan catatan pelajaran hari Selasa dan Rabu',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyatakan bahwa penulis menyalin catatan pelajaran hari Selasa dan Rabu dan mengirimkannya bersama surat ini (火曜日と水曜日の授業のノートをコピーして、この手紙と一緒に送ります).',
      },
      {
        questionJp: '手紙を書いた人は、けんじさんにどんなことを伝えましたか。',
        questionId: 'Hal apa yang disampaikan penulis surat kepada Kenji?',
        options: [
          '今すぐ勉強しなくてもいいから、まずゆっくり休んでほしい。',
          '来週のスポーツ大会にはかならず来てほしい。',
          '毎日ノートのコピーを学校へ持って来てほしい。',
          '買い物は自分で歩いて行ったほうがいい。',
        ],
        optionsId: [
          'Tidak perlu langsung belajar sekarang, beristirahatlah dengan tenang dulu.',
          'Harus pasti datang ke festival olahraga minggu depan.',
          'Bawalah salinan catatan ke sekolah setiap hari.',
          'Sebaiknya pergi berbelanja sendiri dengan berjalan kaki.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 2 dengan jelas menulis: 「今すぐ勉強しなくても大丈夫ですから、まずゆっくり休んでください」.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Belajar Berenang di Kolam Renang Kota',
    titleJp: '市民プールで泳ぐ練習',
    paragraphs: [
      {
        jp: 'わたしは今までほとんど泳ぐことができませんでした。でも、今年の夏は海へ行きたいので、兄に泳ぎ方を教えてもらうことにしました。先週の土曜日、二人で近くの市民プールへ行きました。プールへ入る前に、シャワーで体をよく洗って、手と足の準備運動をしました。水が少し冷たかったですが、とても気持ちよかったです。',
        id: 'Sampai sekarang saya hampir tidak bisa berenang. Namun, karena musim panas ini saya ingin pergi ke laut, saya memutuskan meminta kakak laki-laki saya mengajari cara berenang. Sabtu minggu lalu, kami berdua pergi ke kolam renang kota terdekat. Sebelum masuk ke kolam, kami mencuci tubuh dengan baik di pancuran lalu melakukan pemanasan tangan dan kaki. Airnya sedikit dingin, tetapi terasa sangat menyegarkan.',
      },
      {
        jp: '最初に、水の中に顔をつけて息を止める練習をしました。目と鼻に水が入って、最初は少しこわかったです。でも、兄が「ゴーグルを使うと目が痛くならないよ」と言って、ゴーグルをかしてくれました。ゴーグルをつけたら水の中がよく見えて、楽しくなりました。それから、ビート板を持って足をばたばた動かす練習を二十分ぐらいしました。',
        id: 'Pertama-tama, saya berlatih memasukkan wajah ke dalam air dan menahan napas. Air masuk ke mata dan hidung, sehingga awalnya agak menakutkan. Namun, kakak berkata, "Kalau memakai kacamata renang, mata tidak akan sakit," lalu meminjamkan kacamata renangnya. Setelah memakai kacamata renang, bagian dalam air terlihat jelas dan menjadi menyenangkan. Setelah itu, saya memegang papan pelampung dan berlatih menggerakkan kaki selama sekitar dua puluh menit.',
      },
      {
        jp: '一時間半ぐらい練習して、最後に十メートルだけ自分で泳ぐことができました。耳に少し水が入りましたが、首をかたむけたらすぐ出ました。プールのあと、あたたかいシャワーをあびて、タオルでかみと体をよくふきました。とてもつかれましたが、十メートル泳げて本当にうれしかったです。来週もまた兄と一緒に練習する予定です。',
        id: 'Setelah berlatih sekitar satu setengah jam, akhirnya saya bisa berenang sendiri sejauh sepuluh meter saja. Sedikit air masuk ke telinga saya, tetapi setelah memiringkan kepala airnya langsung keluar. Setelah dari kolam renang, saya mandi pancuran hangat dan mengeringkan rambut serta tubuh dengan handuk. Saya sangat lelah, tetapi benar-benar senang bisa berenang sepuluh meter. Minggu depan saya juga berencana berlatih lagi bersama kakak.',
      },
    ],
    questions: [
      {
        questionJp: 'この人は、どうして泳ぐ練習を始めましたか。',
        questionId: 'Mengapa orang ini mulai berlatih berenang?',
        options: [
          '今年の夏に海へ行きたいから',
          '学校のテストがあるから',
          '医者に泳ぐように言われたから',
          '兄より速く泳ぎたいから',
        ],
        optionsId: [
          'Karena ingin pergi ke laut musim panas ini',
          'Karena ada ujian sekolah',
          'Karena disuruh berenang oleh dokter',
          'Karena ingin berenang lebih cepat dari kakaknya',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan bahwa musim panas ini ia ingin pergi ke laut sehingga meminta kakaknya mengajari berenang (今年の夏は海へ行きたいので).',
      },
      {
        questionJp: 'ゴーグルを使ったあと、どうなりましたか。',
        questionId: 'Apa yang terjadi setelah memakai kacamata renang?',
        options: [
          '鼻に水がたくさん入りました。',
          '水が冷たくてすぐ出ました。',
          '水の中がよく見えて、楽しくなりました。',
          '耳が痛くなって休みました。',
        ],
        optionsId: [
          'Banyak air masuk ke hidung.',
          'Airnya dingin sehingga langsung keluar.',
          'Bagian dalam air terlihat jelas dan menjadi menyenangkan.',
          'Telinganya sakit lalu beristirahat.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyatakan bahwa setelah memakai kacamata renang, bagian dalam air terlihat jelas dan terasa menyenangkan (水の中がよく見えて、楽しくなりました).',
      },
      {
        questionJp: 'この日、最後にどのぐらい自分で泳ぐことができましたか。',
        questionId: 'Pada hari itu, akhirnya seberapa jauh ia bisa berenang sendiri?',
        options: [
          '五メートル',
          '十メートル',
          '二十メートル',
          '五十メートル',
        ],
        optionsId: [
          'Lima meter',
          'Sepuluh meter',
          'Dua puluh meter',
          'Lima puluh meter',
        ],
        answerIdx: 1,
        exp: 'Paragraf 3 menyebutkan bahwa akhirnya ia bisa berenang sendiri sejauh sepuluh meter (最後に十メートルだけ自分で泳ぐことができました).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Membandingkan Klinik Dekat Rumah dan Rumah Sakit Besar',
    titleJp: '近くのクリニックと大きい病院',
    paragraphs: [
      {
        jp: 'わたしの町には、小さいクリニックと大きい病院が一つずつあります。小さいクリニックはわたしの家から歩いて五分のところにあります。かぜをひいたときや、おなかが少し痛いときは、いつもそのクリニックへ行きます。医者は一人だけですが、とてもやさしくて、わたしの話をよく聞いてくれます。待つ時間も短くて、たいてい二十分ぐらいで終わります。',
        id: 'Di kota saya, ada masing-masing satu klinik kecil dan satu rumah sakit besar. Klinik kecil itu terletak lima menit berjalan kaki dari rumah saya. Ketika masuk angin atau perut sedikit sakit, saya selalu pergi ke klinik tersebut. Dokternya hanya satu orang, tetapi sangat ramah dan mendengarkan cerita saya dengan baik. Waktu tunggunya juga singkat, biasanya selesai dalam sekitar dua puluh menit.',
      },
      {
        jp: '一方、大きい病院は駅からバスで十五分かかります。そこにはいろいろな医者がいて、目や耳や足のくわしい検査もできます。去年、自転車から落ちて足をけがしたとき、大きい病院へ行きました。レントゲンのしゃしんをとってもらって、ほねがおれていないことが分かりました。とても安心しましたが、人が多くて二時間ぐらい待ちました。',
        id: 'Di sisi lain, rumah sakit besar memerlukan waktu lima belas menit naik bus dari stasiun. Di sana ada berbagai dokter, dan pemeriksaan mendalam untuk mata, telinga, maupun kaki juga bisa dilakukan. Tahun lalu, ketika saya jatuh dari sepeda dan kaki saya cedera, saya pergi ke rumah sakit besar. Saya difoto rontgen dan diketahui bahwa tulang saya tidak patah. Saya sangat lega, tetapi karena banyak orang, saya menunggu sekitar dua jam.',
      },
      {
        jp: 'クリニックと大きい病院は、病気やけがによって使い分けるのがいいと思います。軽いかぜやねつのときは、近くて早いクリニックがとても便利です。でも、大きいけがをしたり、長い間痛みが続いたりしたときは、大きい病院へ行ったほうが安心です。クリニックのすぐとなりに薬局があるので、薬をもらうのも楽です。どちらも町の大切な場所です。',
        id: 'Menurut saya, sebaiknya membedakan penggunaan klinik dan rumah sakit besar sesuai penyakit atau cedera. Saat flu ringan atau demam, klinik yang dekat dan cepat sangat praktis. Namun, ketika mengalami cedera besar atau rasa sakit berlangsung lama, lebih tenang jika pergi ke rumah sakit besar. Tepat di sebelah klinik ada apotek, jadi mengambil obat juga mudah. Keduanya adalah tempat yang penting di kota ini.',
      },
    ],
    questions: [
      {
        questionJp: 'この人は、去年どうして大きい病院へ行きましたか。',
        questionId: 'Mengapa orang ini pergi ke rumah sakit besar tahun lalu?',
        options: [
          'とても高いねつが出たから',
          '目と耳が痛くなったから',
          'かぜの薬をもらいたかったから',
          '自転車から落ちて足をけがしたから',
        ],
        optionsId: [
          'Karena mengalami demam yang sangat tinggi',
          'Karena mata dan telinganya terasa sakit',
          'Karena ingin mendapatkan obat flu',
          'Karena jatuh dari sepeda dan kakinya cedera',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyebutkan bahwa tahun lalu ia jatuh dari sepeda dan kakinya cedera, lalu pergi ke rumah sakit besar (自転車から落ちて足をけがしたとき、大きい病院へ行きました).',
      },
      {
        questionJp: '小さいクリニックのいいところはどれですか。',
        questionId: 'Manakah kelebihan dari klinik kecil?',
        options: [
          'いろいろな専門の医者がたくさんいる。',
          '家から近くて、待つ時間が短い。',
          'レントゲンのしゃしんがすぐとれる。',
          '駅からバスで十五分で行ける。',
        ],
        optionsId: [
          'Ada banyak dokter spesialis yang beragam.',
          'Dekat dari rumah dan waktu tunggunya singkat.',
          'Bisa langsung mengambil foto rontgen.',
          'Bisa ditempuh 15 menit naik bus dari stasiun.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 dan 3 menyebutkan bahwa klinik kecil hanya 5 menit jalan kaki dari rumah dan waktu tunggunya singkat sekitar 20 menit.',
      },
      {
        questionJp: 'クリニックのとなりに何がありますか。',
        questionId: 'Ada apa di sebelah klinik?',
        options: [
          '大きい病院',
          'バス停',
          '薬局',
          'スーパー',
        ],
        optionsId: [
          'Rumah sakit besar',
          'Halte bus',
          'Apotek',
          'Supermarket',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyatakan bahwa tepat di sebelah klinik ada apotek (クリニックのすぐとなりに薬局があるので).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Menjaga Kesehatan Mata Saat Belajar',
    titleJp: '勉強と目の健康',
    paragraphs: [
      {
        jp: '最近、わたしはテストのために毎日長い時間勉強しています。パソコンで資料を読んだり、スマートフォンで単語を調べたりすることが多いです。先週、夜の十二時まで画面を見ていたら、目がとても赤くなって痛くなりました。次の日の朝も目がかわいていて、黒板の小さい字が見えにくかったです。そこで、目の休み方について調べることにしました。',
        id: 'Akhir-akhir ini, saya belajar dalam waktu lama setiap hari demi ujian. Saya sering membaca materi di komputer dan mencari kosakata di ponsel pintar. Minggu lalu, ketika saya melihat layar sampai pukul dua belas malam, mata saya menjadi sangat merah dan sakit. Keesokan paginya pun mata saya masih kering dan huruf kecil di papan tulis sulit terlihat. Karena itu, saya memutuskan mencari tahu cara mengistirahatkan mata.',
      },
      {
        jp: 'インターネットで調べて、いくつかいい方法を見つけました。まず、一時間勉強したら、五分間だけ目を閉じて休むことにしました。それから、窓の外を見て、遠くの緑色の木を見るようにしています。近くばかり見ていると、目がすぐつかれるそうです。また、目が熱いと感じたときは、冷たい水で顔を洗うか、あたたかいタオルを目にのせます。',
        id: 'Setelah mencari di internet, saya menemukan beberapa cara yang bagus. Pertama, setelah belajar satu jam, saya memutuskan memejamkan mata dan beristirahat selama lima menit saja. Lalu, saya membiasakan melihat ke luar jendela dan memandang pohon hijau di kejauhan. Katanya, jika terus melihat jarak dekat saja, mata cepat lelah. Selain itu, saat mata terasa panas, saya mencuci wajah dengan air dingin atau meletakkan handuk hangat di atas mata.',
      },
      {
        jp: 'その習慣を始めてから、もう二週間たちました。前より目が痛くならなくなって、夜もよく眠れるようになりました。寝る前の三十分はスマートフォンを見ないことにもしています。勉強はとても大切ですが、健康な目がないと本も読めません。これからも毎日、目を大切にしながら勉強を続けたいです。',
        id: 'Sudah dua minggu berlalu sejak saya memulai kebiasaan itu. Mata saya tidak lagi mudah sakit seperti sebelumnya, dan saya juga bisa tidur lebih nyenyak di malam hari. Saya juga membiasakan untuk tidak melihat ponsel pintar selama tiga puluh menit sebelum tidur. Belajar memang sangat penting, tetapi tanpa mata yang sehat kita tidak bisa membaca buku. Mulai sekarang saya ingin terus belajar sambil menjaga mata setiap hari.',
      },
    ],
    questions: [
      {
        questionJp: '先週、この人の目はどうして赤くて痛くなりましたか。',
        questionId: 'Mengapa mata orang ini menjadi merah dan sakit minggu lalu?',
        options: [
          'プールでゴーグルをつけないで泳いだから',
          '夜遅くまでパソコンやスマホの画面を見ていたから',
          '暗い部屋でテレビゲームばかりしたから',
          '冷たい風の中で長く歩いたから',
        ],
        optionsId: [
          'Karena berenang di kolam tanpa kacamata renang',
          'Karena melihat layar komputer dan ponsel sampai larut malam',
          'Karena terus bermain video game di kamar gelap',
          'Karena berjalan lama di tengah angin dingin',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menjelaskan bahwa saat ia melihat layar sampai pukul 12 malam untuk belajar, matanya menjadi sangat merah dan sakit.',
      },
      {
        questionJp: '一時間勉強したあと、この人は何をしますか。',
        questionId: 'Apa yang dilakukan orang ini setelah belajar selama satu jam?',
        options: [
          'すぐベッドで一時間寝ます。',
          '外へ出て公園で走ります。',
          '冷たいジュースを飲みます。',
          '五分間目を閉じて休みます。',
        ],
        optionsId: [
          'Langsung tidur satu jam di tempat tidur.',
          'Keluar dan berlari di taman.',
          'Minum jus dingin.',
          'Memejamkan mata dan beristirahat selama lima menit.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menyebutkan bahwa setelah belajar satu jam, ia memejamkan mata dan beristirahat selama lima menit (一時間勉強したら、五分間だけ目を閉じて休むことにしました).',
      },
      {
        questionJp: '寝る前の三十分、この人はどんなことに気をつけていますか。',
        questionId: 'Hal apa yang diperhatikan orang ini selama tiga puluh menit sebelum tidur?',
        options: [
          'スマートフォンを見ないこと',
          'あたたかいお茶をたくさん飲むこと',
          '窓を開けて遠くの木を見ること',
          '大きい声で単語を読むこと',
        ],
        optionsId: [
          'Tidak melihat ponsel pintar',
          'Minum banyak teh hangat',
          'Membuka jendela dan melihat pohon di kejauhan',
          'Membaca kosakata dengan suara keras',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyatakan bahwa ia tidak melihat ponsel pintar selama 30 menit sebelum tidur (寝る前の三十分はスマートフォンを見ないことにもしています).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Pesan Email dari Guru Olahraga',
    titleJp: 'スポーツの先生からのメール',
    paragraphs: [
      {
        jp: '学生のみなさん、こんにちは。スポーツクラブの田中です。今週の日曜日は、いよいよ公園でのマラソン大会ですね。天気予報によると、日曜日は晴れて少し暑くなるそうです。みんなが安全に楽しく走れるように、いくつか大切な連絡を書きます。',
        id: 'Halo para siswa semuanya. Saya Tanaka dari klub olahraga. Hari Minggu minggu ini akhirnya tiba lomba maraton di taman ya. Menurut prakiraan cuaca, hari Minggu akan cerah dan sedikit panas. Supaya semua bisa berlari dengan aman dan gembira, saya menuliskan beberapa pengumuman penting.',
      },
      {
        jp: 'まず、土曜日の夜は早く寝て、日曜日の朝はかならず朝ごはんを食べて来てください。おなかがすいたまま走ると、途中で気分が悪くなります。持ち物は、動きやすい服とくつ、大きいタオル、そして十分な水です。朝八時半に公園の北口に集まって、九時からみんなで手と足のストレッチをします。走る前に体をしっかりあたためましょう。',
        id: 'Pertama, Sabtu malam tidurlah lebih awal, dan Minggu pagi pastikan datang setelah sarapan. Jika berlari dengan perut kosong, di tengah jalan kondisi badan bisa memburuk. Barang bawaannya adalah pakaian dan sepatu yang mudah untuk bergerak, handuk besar, serta air yang cukup. Kita berkumpul di pintu utara taman pukul 08.30 pagi, lalu pukul 09.00 bersama-sama melakukan peregangan tangan dan kaki. Mari hangatkan tubuh dengan baik sebelum berlari.',
      },
      {
        jp: 'もし日曜日の朝、ねつがあったり、頭やおなかが痛かったりしたら、むりをして来ないでください。そのときは、朝八時までにわたしのメールへ連絡してください。走っている途中で足が痛くなったり、息が苦しくなったりしたときも、すぐ止まって近くの先生に言ってください。自分の体の声を聞くことがいちばん大切です。では、日曜日に元気な顔で会いましょう。',
        id: 'Jika pada Minggu pagi ada yang demam, atau kepala maupun perut terasa sakit, jangan memaksakan diri untuk datang. Jika begitu, hubungi email saya sebelum pukul delapan pagi. Saat sedang berlari pun, jika kaki terasa sakit atau napas menjadi sesak, segera berhenti dan beri tahu guru terdekat. Mendengarkan kondisi tubuh sendiri adalah hal yang paling penting. Kalau begitu, sampai jumpa hari Minggu dengan wajah yang ceria.',
      },
    ],
    questions: [
      {
        questionJp: '学生たちは、日曜日の朝何時にどこへ集まりますか。',
        questionId: 'Pukul berapa dan di mana para siswa berkumpul pada Minggu pagi?',
        options: [
          '朝八時に学校の教室',
          '朝九時に駅の北口',
          '朝八時半に公園の北口',
          '朝九時半にスポーツクラブ',
        ],
        optionsId: [
          'Pukul 08.00 pagi di ruang kelas sekolah',
          'Pukul 09.00 pagi di pintu utara stasiun',
          'Pukul 08.30 pagi di pintu utara taman',
          'Pukul 09.30 pagi di klub olahraga',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan bahwa mereka berkumpul di pintu utara taman pukul 08.30 pagi (朝八時半に公園の北口に集まって).',
      },
      {
        questionJp: 'ねつがあって参加できないとき、どうしなければなりませんか。',
        questionId: 'Jika sedang demam dan tidak bisa ikut, apa yang harus dilakukan?',
        options: [
          '朝八時までに田中先生へメールで連絡する。',
          '公園へ行って先生に直接話す。',
          '薬を飲んで少しだけ走る。',
          '次の日の月曜日に学校で話す。',
        ],
        optionsId: [
          'Menghubungi Pak Tanaka lewat email sebelum pukul 08.00 pagi.',
          'Pergi ke taman dan berbicara langsung dengan guru.',
          'Minum obat lalu berlari sedikit saja.',
          'Berbicara di sekolah pada hari Senin berikutnya.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyatakan bahwa jika sakit, jangan memaksakan diri dan hubungi email guru sebelum pukul delapan pagi (朝八時までにわたしのメールへ連絡してください).',
      },
      {
        questionJp: '田中先生が持って来るように言った物はどれですか。',
        questionId: 'Manakah barang yang diminta Pak Tanaka untuk dibawa?',
        options: [
          'かさとおべんとうと本',
          '動きやすい服とくつ、大きいタオル、水',
          'かぜの薬とゴーグル',
          'あたたかいお茶とノート',
        ],
        optionsId: [
          'Payung, bekal makan siang, dan buku',
          'Pakaian dan sepatu yang nyaman untuk bergerak, handuk besar, air',
          'Obat flu dan kacamata renang',
          'Teh hangat dan buku catatan',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyebutkan barang bawaan: 動きやすい服とくつ、大きいタオル、そして十分な水です.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Kebiasaan Kebersihan Diri di Musim Dingin',
    titleJp: '手洗いとうがいの習慣',
    paragraphs: [
      {
        jp: '冬になると、かぜをひく人がとても多くなります。わたしと弟は、毎年冬を元気にすごすために、毎日の清潔な習慣を大切にしています。外から家へ帰ったら、まず洗面所へ行ってせっけんで手をよく洗います。指の間や手首まで三十秒ぐらいかけてていねいに洗います。そのあと、きれいな水でのどのうがいもかならずします。',
        id: 'Ketika musim dingin tiba, orang yang terkena flu menjadi sangat banyak. Saya dan adik laki-laki saya menjaga kebiasaan kebersihan setiap hari agar bisa melewati musim dingin dengan sehat setiap tahun. Setelah pulang ke rumah dari luar, pertama-tama kami pergi ke wastafel dan mencuci tangan dengan sabun secara bersih. Kami mencuci dengan teliti selama sekitar tiga puluh detik hingga ke sela-sela jari dan pergelangan tangan. Setelah itu, kami juga selalu berkumur tenggorokan dengan air bersih.',
      },
      {
        jp: 'でも、わたしと弟では、少しちがうところもあります。わたしは朝ごはんのあとと夜寝る前に、毎回五分ぐらいゆっくり歯をみがきます。弟はみがくのが早くて、いつも一分ぐらいで終わってしまいます。母は弟に「もっと奥の歯までしっかりみがきなさい」とよく注意します。また、わたしは毎晩つめが長くなっていないか確認しますが、弟はときどき忘れます。',
        id: 'Namun, ada juga sedikit perbedaan antara saya dan adik laki-laki saya. Setelah sarapan dan sebelum tidur malam, saya selalu menyikat gigi perlahan selama sekitar lima menit. Adik laki-laki saya menyikatnya terlalu cepat, biasanya selesai dalam sekitar satu menit. Ibu sering mengingatkan adik, "Sikatlah dengan baik sampai ke gigi bagian dalam." Selain itu, setiap malam saya memeriksa apakah kuku saya sudah panjang, sedangkan adik kadang-kadang lupa.',
      },
      {
        jp: '去年、弟はうがいを忘れた日が続いて、一度だけかぜをひいてしまいました。そのとき、三日間も高いねつが出てとても苦しそうでした。それからは、弟も家へ帰ったらすぐ手洗いとうがいをするようになりました。おかげで、今年の冬はわたしも弟もまだ一度も病院へ行っていません。小さい習慣ですが、体を守るためにとても大切だと思います。',
        id: 'Tahun lalu, adik saya berturut-turut lupa berkumur sehingga sempat sekali terkena flu. Saat itu, ia mengalami demam tinggi selama tiga hari dan tampak sangat menderita. Sejak saat itu, adik saya juga langsung mencuci tangan dan berkumur begitu pulang ke rumah. Berkat itu, musim dingin tahun ini baik saya maupun adik belum pernah sekali pun pergi ke rumah sakit. Meskipun kebiasaan kecil, menurut saya sangat penting untuk melindungi tubuh.',
      },
    ],
    questions: [
      {
        questionJp: '外から帰ったあと、この人は最初に何をしますか。',
        questionId: 'Apa yang pertama kali dilakukan orang ini setelah pulang dari luar?',
        options: [
          'せっけんで手をよく洗います。',
          '五分ぐらい歯をみがきます。',
          'すぐおふろに入ります。',
          'つめを切ります。',
        ],
        optionsId: [
          'Mencuci tangan dengan sabun secara bersih.',
          'Menyikat gigi sekitar lima menit.',
          'Langsung berendam di bak mandi.',
          'Memotong kuku.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan bahwa setelah pulang dari luar, pertama-tama ia pergi ke wastafel dan mencuci tangan dengan sabun (まず洗面所へ行ってせっけんで手をよく洗います).',
      },
      {
        questionJp: '母は弟にどんな注意をよくしますか。',
        questionId: 'Peringatan seperti apa yang sering diberikan ibu kepada adik laki-lakinya?',
        options: [
          '毎日公園で走りなさい。',
          'もっと奥の歯までしっかりみがきなさい。',
          '冷たい水を飲まないでください。',
          '夜早く寝なさい。',
        ],
        optionsId: [
          'Berlarilah di taman setiap hari.',
          'Sikatlah dengan baik sampai ke gigi bagian dalam.',
          'Jangan minum air dingin.',
          'Tidurlah lebih awal di malam hari.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 mengutip perkataan ibu kepada adik: 「もっと奥の歯までしっかりみがきなさい」.',
      },
      {
        questionJp: '今年の冬、この人と弟の健康はどうですか。',
        questionId: 'Bagaimana kesehatan orang ini dan adiknya pada musim dingin tahun ini?',
        options: [
          '二人とも三日間高いねつが出ました。',
          '弟だけ一度病院へ行きました。',
          '二人ともかぜの薬を毎日飲んでいます。',
          '二人ともまだ一度も病院へ行っていません。',
        ],
        optionsId: [
          'Keduanya mengalami demam tinggi selama tiga hari.',
          'Hanya adiknya yang sekali pergi ke rumah sakit.',
          'Keduanya minum obat flu setiap hari.',
          'Keduanya belum pernah sekali pun pergi ke rumah sakit.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyebutkan bahwa berkat kebiasaan itu, musim dingin tahun ini keduanya belum pernah sekali pun pergi ke rumah sakit (まだ一度も病院へ行っていません).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Pengalaman Pertama ke Pemandian Air Panas Bersama Keluarga',
    titleJp: '家族とはじめての温泉',
    paragraphs: [
      {
        jp: '先月の連休に、父と母と姉と四人で山の温泉へ行きました。わたしは温泉に入るのがはじめてだったので、とても楽しみにしていました。ホテルに着いてから、まず部屋で少し休んで、あたたかい緑茶を飲みました。夕方五時ごろ、わたしは母と姉と一緒に女の人の温泉へ行きました。父は一人で男の人の温泉へ行きました。',
        id: 'Pada libur panjang bulan lalu, saya pergi ke pemandian air panas di pegunungan berempat bersama ayah, ibu, dan kakak perempuan saya. Karena ini pertama kalinya saya berendam di onsen, saya sangat menantikannya. Setelah tiba di hotel, kami beristirahat sebentar di kamar dan minum teh hijau hangat. Sekitar pukul lima sore, saya pergi ke onsen wanita bersama ibu dan kakak perempuan. Ayah pergi sendiri ke onsen pria.',
      },
      {
        jp: '母はわたしに「お湯に入る前に、体と顔をきれいに洗うんだよ」と教えてくれました。石けんでよく洗ってから、ゆっくり大きいおふろに入りました。お湯は少し熱かったですが、だんだん体が慣れてとても気持ちよくなりました。外の温泉からは、きれいな山と赤い夕日が見えました。長い間歩いた足と、かたくなった肩がとても軽くなりました。',
        id: 'Ibu mengajari saya, "Sebelum masuk ke air panas, cuci dulu tubuh dan wajahmu sampai bersih ya." Setelah mencuci bersih dengan sabun, saya masuk perlahan ke bak mandi yang besar. Air panasnya agak panas, tetapi lama-kelamaan tubuh saya terbiasa dan terasa sangat nyaman. Dari pemandian luar ruangan, terlihat gunung yang indah dan matahari terbenam yang merah. Kaki yang banyak berjalan dan bahu yang kaku terasa sangat ringan.',
      },
      {
        jp: '温泉から出たあと、みんなで冷たい牛乳を飲みました。あたたかい体のまま飲む冷たい牛乳は、びっくりするほどおいしかったです。その夜の晩ごはんには、山の野菜とおいしい魚が出ました。体がぽかぽかしていたので、その日は布団に入ってすぐぐっすり眠りました。また寒い季節に家族みんなで行きたいと思いました。',
        id: 'Setelah keluar dari pemandian air panas, kami semua minum susu dingin. Susu dingin yang diminum saat tubuh masih hangat terasa sangat lezat hingga membuat terkejut. Pada makan malam hari itu, disajikan sayuran gunung dan ikan yang enak. Karena tubuh terasa hangat, hari itu begitu masuk ke kasur futon saya langsung tidur lelap. Saya ingin pergi lagi bersama seluruh keluarga di musim dingin.',
      },
    ],
    questions: [
      {
        questionJp: 'この人は、だれと温泉へ行きましたか。',
        questionId: 'Dengan siapa orang ini pergi ke pemandian air panas?',
        options: [
          '学校の友達三人',
          '父と母と弟',
          '姉と二人だけ',
          '父と母と姉',
        ],
        optionsId: [
          'Tiga orang teman sekolah',
          'Ayah, ibu, dan adik laki-laki',
          'Hanya berdua dengan kakak perempuan',
          'Ayah, ibu, dan kakak perempuan',
        ],
        answerIdx: 3,
        exp: 'Paragraf 1 menyebutkan bahwa ia pergi berempat bersama ayah, ibu, dan kakak perempuannya (父と母と姉と四人で山の温泉へ行きました).',
      },
      {
        questionJp: '温泉のお湯に入る前に、何をしなければなりませんか。',
        questionId: 'Apa yang harus dilakukan sebelum masuk ke air panas onsen?',
        options: [
          '冷たい牛乳を飲むこと',
          '晩ごはんを食べること',
          '体と顔をきれいに洗うこと',
          '山の外を少し歩くこと',
        ],
        optionsId: [
          'Minum susu dingin',
          'Makan malam',
          'Mencuci tubuh dan wajah sampai bersih',
          'Berjalan sedikit di luar gunung',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 menyebutkan pesan ibu bahwa sebelum masuk ke air panas harus mencuci tubuh dan wajah sampai bersih (お湯に入る前に、体と顔をきれいに洗うんだよ).',
      },
      {
        questionJp: '温泉から出たあと、みんなで何を飲みましたか。',
        questionId: 'Apa yang diminum mereka semua setelah keluar dari onsen?',
        options: [
          '冷たい牛乳',
          'あたたかい緑茶',
          '甘いりんごジュース',
          'あたたかいスープ',
        ],
        optionsId: [
          'Susu dingin',
          'Teh hijau hangat',
          'Jus apel manis',
          'Sup hangat',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyebutkan bahwa setelah keluar dari onsen, mereka semua minum susu dingin (温泉から出たあと、みんなで冷たい牛乳を飲みました).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Sakit Kepala di Hari Ujian',
    titleJp: 'テストの日の頭痛',
    paragraphs: [
      {
        jp: '昨日の朝、目が覚めたとき、頭がずきずき痛かったです。昨日は日本語の大切なテストの日だったので、とても困りました。前の夜、心配で午前二時まで勉強していたからだと思います。すぐに体温計でねつをはかりましたが、三十六度五分で、ねつはありませんでした。かぜではなくて、寝不足のせいだと思いました。',
        id: 'Kemarin pagi, ketika bangun tidur, kepala saya terasa sakit berdenyut-denyut. Karena kemarin adalah hari ujian penting bahasa Jepang, saya sangat kebingungan. Menurut saya itu karena malam sebelumnya saya khawatir dan belajar sampai pukul dua dini hari. Saya langsung mengukur suhu badan dengan termometer, tetapi suhunya 36,5 derajat dan tidak ada demam. Saya rasa itu bukan flu, melainkan karena kurang tidur.',
      },
      {
        jp: 'わたしはあまりおなかがすいていませんでしたが、薬を飲むためにパンと卵を少し食べました。そして、頭痛の薬を水と一緒に飲んで、十五分だけいすに座って目を閉じました。学校へ行く時間になったとき、痛みは半分ぐらいになりました。電車の中では本を読まないで、静かに休んでいました。テストが始まる前には、頭がだいぶすっきりしました。',
        id: 'Saya sebenarnya tidak terlalu lapar, tetapi demi minum obat saya makan sedikit roti dan telur. Lalu, saya minum obat sakit kepala bersama air dan duduk di kursi memejamkan mata selama lima belas menit saja. Ketika tiba waktunya berangkat ke sekolah, rasa sakitnya berkurang sekitar setengahnya. Di dalam kereta saya tidak membaca buku dan beristirahat dengan tenang. Sebelum ujian dimulai, kepala saya sudah terasa jauh lebih segar.',
      },
      {
        jp: 'おかげで、九十分のテストを最後までしっかり受けることができました。テストが終わったあと、友達に「カフェへ行こう」とさそわれましたが、わたしはことわってまっすぐ家へ帰りました。家へ帰ってすぐおふろに入って、夕方の六時からもう寝ました。今朝は十時間ぐらい寝たので、頭も体もとても元気です。次のテストの前日は、かならず夜十時に寝ようと思います。',
        id: 'Berkat itu, saya bisa mengikuti ujian sembilan puluh menit dengan baik sampai selesai. Setelah ujian selesai, teman mengajak saya, "Ayo pergi ke kafe," tetapi saya menolak dan pulang langsung ke rumah. Begitu sampai di rumah saya langsung mandi berendam, dan sejak pukul enam sore saya sudah tidur. Pagi ini karena saya tidur sekitar sepuluh jam, kepala dan tubuh saya sangat bugar. Sehari sebelum ujian berikutnya, saya bertekad pasti tidur pukul sepuluh malam.',
      },
    ],
    questions: [
      {
        questionJp: '昨日の朝、この人はどうして頭が痛くなったと思いましたか。',
        questionId: 'Menurut orang ini, mengapa kepalanya sakit kemarin pagi?',
        options: [
          '高いねつが出てかぜをひいたから',
          '前の夜、遅くまで勉強して寝不足だったから',
          '朝ごはんをたくさん食べすぎたから',
          '電車の中でずっと本を読んだから',
        ],
        optionsId: [
          'Karena demam tinggi dan terkena flu',
          'Karena malam sebelumnya belajar sampai larut dan kurang tidur',
          'Karena makan sarapan terlalu banyak',
          'Karena terus membaca buku di dalam kereta',
        ],
        answerIdx: 1,
        exp: 'Paragraf 1 menjelaskan bahwa ia tidak demam (36,5 derajat) dan menduga sakit kepalanya karena belajar sampai jam 2 pagi sehingga kurang tidur (寝不足のせいだと思いました).',
      },
      {
        questionJp: 'この人は、どうしてあまりおなかがすいていないのに朝ごはんを食べましたか。',
        questionId: 'Mengapa orang ini tetap sarapan meskipun tidak terlalu lapar?',
        options: [
          '母が作った料理だったから',
          'テストの時間が長いから',
          '頭痛の薬を飲むため',
          '友達と一緒に食べる約束だったから',
        ],
        optionsId: [
          'Karena masakan buatan ibu',
          'Karena waktu ujiannya lama',
          'Untuk minum obat sakit kepala',
          'Karena janji makan bersama teman',
        ],
        answerIdx: 2,
        exp: 'Paragraf 2 dengan jelas menyebutkan: 薬を飲むためにパンと卵を少し食べました (makan sedikit roti dan telur untuk minum obat).',
      },
      {
        questionJp: 'テストが終わったあと、この人は何をしましたか。',
        questionId: 'Apa yang dilakukan orang ini setelah ujian selesai?',
        options: [
          '友達とカフェへ行って話しました。',
          '近くのクリニックへ行きました。',
          '図書館で次のテストの勉強をしました。',
          'まっすぐ家へ帰って、おふろに入って早く寝ました。',
        ],
        optionsId: [
          'Pergi ke kafe bersama teman dan mengobrol.',
          'Pergi ke klinik terdekat.',
          'Belajar untuk ujian berikutnya di perpustakaan.',
          'Pulang langsung ke rumah, mandi berendam, lalu tidur lebih awal.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 3 menyatakan bahwa ia menolak ajakan ke kafe, pulang langsung ke rumah, berendam, dan tidur sejak pukul enam sore.',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Olahraga di Rumah atau di Taman?',
    titleJp: '家での運動と公園での運動',
    paragraphs: [
      {
        jp: 'わたしは半年前から、毎日少しでも体を動かすようにしています。運動する場所は、自分の家か、近くの大きい公園です。家で運動するときは、動画を見ながらストレッチや簡単な体操をします。外へ出なくてもいいので、雨の日や寒い夜でもすぐできます。それに、人の目を気にしないで自分のペースでできるのもいいところです。',
        id: 'Sejak setengah tahun yang lalu, saya berusaha menggerakkan tubuh setiap hari meski sedikit. Tempat berolahraganya adalah rumah saya sendiri atau taman besar terdekat. Saat berolahraga di rumah, saya melakukan peregangan dan senam sederhana sambil menonton video. Karena tidak perlu keluar rumah, saya bisa langsung melakukannya bahkan di hari hujan atau malam yang dingin. Selain itu, kelebihan lainnya adalah bisa melakukannya dengan ritme sendiri tanpa memedulikan pandangan orang.',
      },
      {
        jp: 'でも、家の部屋はあまり広くないので、走ったり大きくジャンプしたりできません。天気のいい週末は、大きい公園へ行って運動します。公園では、広い道を走ったり、友達とバドミントンをしたりできます。外の新しい空気をすいながら体を動かすと、頭もすっきりします。公園でいつも会う近所のおじいさんとおばあさんに「おはようございます」とあいさつするのも楽しいです。',
        id: 'Namun, karena kamar di rumah tidak terlalu luas, saya tidak bisa berlari atau melompat lebar. Pada akhir pekan yang cerah, saya pergi ke taman besar untuk berolahraga. Di taman, saya bisa berlari di jalan yang luas atau bermain bulu tangkis bersama teman. Saat menggerakkan tubuh sambil menghirup udara luar yang segar, kepala pun terasa jernih. Menyapa "selamat pagi" kepada kakek dan nenek tetangga yang selalu ditemui di taman juga menyenangkan.',
      },
      {
        jp: '家での運動と公園での運動を比べると、どちらも大切な役割があると思います。平日の夜は仕事や勉強でいそがしいので、家で十五分だけストレッチをします。休みの日は公園へ出て、一時間ぐらい楽しく体を動かします。この二つの方法を組み合わせるようになってから、肩のこりや足のつかれが減りました。みなさんも、自分に合った場所を見つけて運動してみてください。',
        id: 'Jika membandingkan olahraga di rumah dan di taman, menurut saya keduanya memiliki peran penting. Pada malam hari kerja karena sibuk dengan pekerjaan atau belajar, saya hanya melakukan peregangan selama lima belas menit di rumah. Pada hari libur saya keluar ke taman dan menggerakkan tubuh dengan gembira selama sekitar satu jam. Sejak menggabungkan kedua cara ini, pegal di bahu dan rasa lelah di kaki berkurang. Kalian semua juga cobalah berolahraga dengan menemukan tempat yang cocok bagi diri sendiri.',
      },
    ],
    questions: [
      {
        questionJp: '家で運動するとき、この人はどうやって運動しますか。',
        questionId: 'Saat berolahraga di rumah, bagaimana cara orang ini berolahraga?',
        options: [
          '動画を見ながらストレッチや簡単な体操をする。',
          '部屋の中で三十分ぐらい走る。',
          '友達を呼んでバドミントンをする。',
          '音楽を聞きながら大きくジャンプする。',
        ],
        optionsId: [
          'Melakukan peregangan dan senam sederhana sambil menonton video.',
          'Berlari sekitar tiga puluh menit di dalam kamar.',
          'Mengundang teman dan bermain bulu tangkis.',
          'Melompat lebar sambil mendengarkan musik.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 1 menyebutkan bahwa saat di rumah, ia melakukan peregangan dan senam sederhana sambil menonton video (動画を見ながらストレッチや簡単な体操をします).',
      },
      {
        questionJp: '公園での運動のいいところはどれですか。',
        questionId: 'Manakah kelebihan dari berolahraga di taman?',
        options: [
          '雨の日や寒い夜でもすぐできる。',
          '人の目を気にしないでできる。',
          '十五分だけで早く終わる。',
          '広い場所で走れて、外の空気で頭もすっきりする。',
        ],
        optionsId: [
          'Bisa langsung dilakukan saat hari hujan atau malam dingin.',
          'Bisa dilakukan tanpa memedulikan pandangan orang.',
          'Cepat selesai hanya dalam lima belas menit.',
          'Bisa berlari di tempat luas dan udara luar membuat kepala jernih.',
        ],
        answerIdx: 3,
        exp: 'Paragraf 2 menjelaskan bahwa di taman ia bisa berlari di jalan luas dan udara luar yang segar membuat kepalanya jernih (外の新しい空気をすいながら体を動かすと、頭もすっきりします).',
      },
      {
        questionJp: '二つの方法を組み合わせたあと、この人の体はどうなりましたか。',
        questionId: 'Bagaimana kondisi tubuh orang ini setelah menggabungkan kedua cara tersebut?',
        options: [
          '足が前より痛くなりました。',
          '毎日ねむくなりました。',
          '肩のこりや足のつかれが減りました。',
          'おなかがすぐすくようになりました。',
        ],
        optionsId: [
          'Kaki menjadi lebih sakit dari sebelumnya.',
          'Menjadi mengantuk setiap hari.',
          'Pegal di bahu dan rasa lelah di kaki berkurang.',
          'Perut menjadi cepat lapar.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 3 menyatakan bahwa sejak menggabungkan kedua cara tersebut, pegal di bahu dan kelelahan kaki berkurang (肩のこりや足のつかれが減りました).',
      },
    ],
    level: 'medium',
  },
  {
    title: 'Hari Istirahat Total untuk Memulihkan Tenaga',
    titleJp: '体を休める一日',
    paragraphs: [
      {
        jp: '今週は仕事がとてもいそがしくて、月曜日から土曜日までずっと動き回っていました。土曜日の夜、家へ帰ったとき、足がぼうのように重くて、目もとてもねむかったです。肩もかたくて、少し頭がぼんやりしていました。病気ではありませんが、体が「休みたい」と言っているように感じました。だから、日曜日は何の予定も入れないで、一日中体を休めることにしました。',
        id: 'Minggu ini pekerjaan sangat sibuk, dan dari hari Senin sampai Sabtu saya terus bergerak ke sana kemari. Pada Sabtu malam ketika pulang ke rumah, kaki saya terasa berat sekali dan mata saya juga sangat mengantuk. Bahu saya juga kaku dan kepala terasa agak linglung. Saya tidak sakit, tetapi saya merasa tubuh saya seolah berkata "ingin istirahat". Oleh karena itu, hari Minggu saya tidak memasukkan jadwal apa pun dan memutuskan mengistirahatkan tubuh seharian.',
      },
      {
        jp: '日曜日の朝は、目覚まし時計をかけないで九時半までゆっくり寝ました。起きてから顔を洗って、あたたかい野菜スープとトーストをゆっくり食べました。昼の間は、スマートフォンをあまり見ないで、ソファに座って好きな音楽を静かに聞きました。午後は三十分ぐらいひるねもして、目がとても楽になりました。外へ一歩も出ませんでしたが、心も体もゆっくり休むことができました。',
        id: 'Pada Minggu pagi, saya tidak menyalakan jam weker dan tidur santai sampai pukul 09.30. Setelah bangun saya mencuci muka, lalu makan sup sayuran hangat dan roti panggang dengan santai. Sepanjang siang, saya tidak banyak melihat ponsel pintar, melainkan duduk di sofa mendengarkan musik kesukaan dengan tenang. Sore harinya saya juga tidur siang sekitar tiga puluh menit sehingga mata terasa sangat lega. Meski tidak keluar rumah selangkah pun, hati dan tubuh saya bisa beristirahat dengan tenang.',
      },
      {
        jp: '夜はおふろにゆっくり入って、手と足をやさしくマッサージしました。そのあと、あたたかいハーブティーを飲んで、十時半にベッドへ入りました。今日、月曜日の朝起きたら、足の重さも肩のかたさもすっかり消えていました。いそがしいときほど、しっかり休む日を作ることが大切だと分かりました。今週もまた元気な体で仕事をがんばろうと思います。',
        id: 'Pada malam hari saya berendam dengan santai di bak mandi lalu memijat tangan dan kaki dengan lembut. Setelah itu, saya minum teh herbal hangat dan masuk ke tempat tidur pukul 22.30. Hari ini, saat bangun pada Senin pagi, rasa berat di kaki dan kaku di bahu sudah benar-benar hilang. Saya sadar bahwa justru saat sedang sibuk, membuat hari untuk beristirahat dengan baik itu sangat penting. Minggu ini juga saya berniat bekerja keras dengan tubuh yang bugar.',
      },
    ],
    questions: [
      {
        questionJp: '土曜日の夜、この人の体はどんな状態でしたか。',
        questionId: 'Bagaimana kondisi tubuh orang ini pada Sabtu malam?',
        options: [
          '高いねつとのどの痛みがあった。',
          'おなかが痛くて何も食べられなかった。',
          '足が重くて、肩がかたくて、目がとてもねむかった。',
          'かぜをひいてせきが止まらなかった。',
        ],
        optionsId: [
          'Mengalami demam tinggi dan sakit tenggorokan.',
          'Perutnya sakit dan tidak bisa makan apa pun.',
          'Kaki terasa berat, bahu kaku, dan mata sangat mengantuk.',
          'Terkena flu dan batuknya tidak berhenti.',
        ],
        answerIdx: 2,
        exp: 'Paragraf 1 menjelaskan bahwa pada Sabtu malam kakinya terasa berat, matanya sangat mengantuk, dan bahunya kaku (足がぼうのように重くて、目もとてもねむかったです。肩もかたくて).',
      },
      {
        questionJp: '日曜日の昼と午後、この人は何をしてすごしましたか。',
        questionId: 'Apa yang dilakukan orang ini pada siang dan sore hari Minggu?',
        options: [
          '公園で歩いてから、レストランで食べました。',
          '静かに音楽を聞いたり、三十分ぐらいひるねをしたりしました。',
          '友達と電話で長い時間話しました。',
          'スマートフォンで映画を三本見ました。',
        ],
        optionsId: [
          'Berjalan di taman lalu makan di restoran.',
          'Mendengarkan musik dengan tenang dan tidur siang sekitar tiga puluh menit.',
          'Berbicara lama di telepon dengan teman.',
          'Menonton tiga film di ponsel pintar.',
        ],
        answerIdx: 1,
        exp: 'Paragraf 2 menyebutkan bahwa siang itu ia duduk di sofa mendengarkan musik dengan tenang dan sorenya tidur siang sekitar 30 menit.',
      },
      {
        questionJp: '月曜日の朝、この人の体はどうなりましたか。',
        questionId: 'Bagaimana kondisi tubuh orang ini pada Senin pagi?',
        options: [
          '足の重さも肩のかたさもすっかり消えて、元気になった。',
          '寝すぎて頭が少し痛くなった。',
          'まだつかれていたので仕事を休んだ。',
          '目がまだねむくて、コーヒーを三ばい飲んだ。',
        ],
        optionsId: [
          'Rasa berat di kaki dan kaku di bahu hilang sepenuhnya dan menjadi bugar.',
          'Kepalanya agak sakit karena terlalu banyak tidur.',
          'Masih lelah sehingga libur kerja.',
          'Matanya masih mengantuk dan minum tiga cangkir kopi.',
        ],
        answerIdx: 0,
        exp: 'Paragraf 3 menyebutkan bahwa saat bangun Senin pagi, rasa berat di kaki dan kaku di bahu benar-benar hilang (足の重さも肩のかたさもすっかり消えていました).',
      },
    ],
    level: 'medium',
  },
];
