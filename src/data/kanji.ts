export interface KanjiItem {
  k: string;
  word: string;
  reading: string;
  on: string;
  kun: string;
  arti: string;
}

export interface KanjiGroup {
  id: string;
  title: string;
  shortTitle: string;
  items: KanjiItem[];
}

export interface KanjiEntry extends KanjiItem {
  groupId: string;
  groupTitle: string;
}

export const KANJI_GROUPS: KanjiGroup[] = [
  {
    id: 'angka',
    title: '1. Angka & Satuan',
    shortTitle: '1. Angka & Satuan',
    items: [
      { k: '一', word: '一', reading: 'いち', on: 'いち', kun: 'ひと(つ)', arti: 'Satu' },
      { k: '二', word: '二', reading: 'に', on: 'に', kun: 'ふた(つ)', arti: 'Dua' },
      { k: '三', word: '三', reading: 'さん', on: 'さん', kun: 'みっ(つ)', arti: 'Tiga' },
      { k: '四', word: '四', reading: 'よん', on: 'し・よん', kun: 'よっ(つ)', arti: 'Empat' },
      { k: '五', word: '五', reading: 'ご', on: 'ご', kun: 'いつ(つ)', arti: 'Lima' },
      { k: '六', word: '六', reading: 'ろく', on: 'ろく', kun: 'むっ(つ)', arti: 'Enam' },
      { k: '七', word: '七', reading: 'なな', on: 'しち・なな', kun: 'なな(つ)', arti: 'Tujuh' },
      { k: '八', word: '八', reading: 'はち', on: 'はち', kun: 'やっ(つ)', arti: 'Delapan' },
      { k: '九', word: '九', reading: 'きゅう', on: 'きゅう・く', kun: 'ここの(つ)', arti: 'Sembilan' },
      { k: '十', word: '十', reading: 'じゅう', on: 'じゅう', kun: 'とお', arti: 'Sepuluh' },
      { k: '百', word: '百', reading: 'ひゃく', on: 'ひゃく', kun: '—', arti: 'Seratus' },
      { k: '千', word: '千', reading: 'せん', on: 'せん', kun: '—', arti: 'Seribu' },
      { k: '万', word: '一万', reading: 'いちまん', on: 'まん', kun: '—', arti: 'Sepuluh ribu' },
      { k: '円', word: '円', reading: 'えん', on: 'えん', kun: 'まる(い)', arti: 'Yen' }
    ]
  },
  {
    id: 'waktu',
    title: '2. Waktu & Kalender',
    shortTitle: '2. Waktu & Kalender',
    items: [
      { k: '日', word: '日', reading: 'ひ', on: 'にち・じつ', kun: 'ひ・か', arti: 'Hari, matahari' },
      { k: '月', word: '月', reading: 'つき', on: 'げつ・がつ', kun: 'つき', arti: 'Bulan' },
      { k: '年', word: '年', reading: 'とし', on: 'ねん', kun: 'とし', arti: 'Tahun' },
      { k: '時', word: '時間', reading: 'じかん', on: 'じ', kun: 'とき', arti: 'Waktu, jam' },
      { k: '分', word: '分かる', reading: 'わかる', on: 'ふん・ぶん', kun: 'わ(かる)', arti: 'Mengerti' },
      { k: '半', word: '半分', reading: 'はんぶん', on: 'はん', kun: '—', arti: 'Setengah' },
      { k: '毎', word: '毎日', reading: 'まいにち', on: 'まい', kun: '—', arti: 'Setiap hari' },
      { k: '今', word: '今', reading: 'いま', on: 'こん', kun: 'いま', arti: 'Sekarang' },
      { k: '週', word: '今週', reading: 'こんしゅう', on: 'しゅう', kun: '—', arti: 'Minggu ini' },
      { k: '先', word: '先週', reading: 'せんしゅう', on: 'せん', kun: 'さき', arti: 'Minggu lalu' },
      { k: '午', word: '午前', reading: 'ごぜん', on: 'ご', kun: '—', arti: 'Pagi / AM (sebelum tengah hari)' },
      { k: '前', word: '前', reading: 'まえ', on: 'ぜん', kun: 'まえ', arti: 'Sebelum, depan' },
      { k: '後', word: '後ろ', reading: 'うしろ', on: 'ご', kun: 'うし(ろ)・あと', arti: 'Belakang' },
      { k: '間', word: '間', reading: 'あいだ', on: 'かん', kun: 'あいだ', arti: 'Antara, selang waktu' }
    ]
  },
  {
    id: 'alam',
    title: '3. Alam & Unsur',
    shortTitle: '3. Alam & Unsur',
    items: [
      { k: '火', word: '火', reading: 'ひ', on: 'か', kun: 'ひ', arti: 'Api' },
      { k: '水', word: '水', reading: 'みず', on: 'すい', kun: 'みず', arti: 'Air' },
      { k: '木', word: '木', reading: 'き', on: 'もく', kun: 'き', arti: 'Pohon, kayu' },
      { k: '金', word: 'お金', reading: 'おかね', on: 'きん', kun: 'かね', arti: 'Uang' },
      { k: '土', word: '土', reading: 'つち', on: 'ど', kun: 'つち', arti: 'Tanah' },
      { k: '山', word: '山', reading: 'やま', on: 'さん', kun: 'やま', arti: 'Gunung' },
      { k: '川', word: '川', reading: 'かわ', on: 'せん', kun: 'かわ', arti: 'Sungai' },
      { k: '天', word: '天気', reading: 'てんき', on: 'てん', kun: '—', arti: 'Cuaca' },
      { k: '気', word: '元気', reading: 'げんき', on: 'き', kun: '—', arti: 'Sehat, bersemangat' },
      { k: '雨', word: '雨', reading: 'あめ', on: 'う', kun: 'あめ', arti: 'Hujan' },
      { k: '電', word: '電気', reading: 'でんき', on: 'でん', kun: '—', arti: 'Listrik, lampu' },
      { k: '空', word: '空', reading: 'そら', on: 'くう', kun: 'そら', arti: 'Langit' },
      { k: '花', word: '花', reading: 'はな', on: 'か', kun: 'はな', arti: 'Bunga' }
    ]
  },
  {
    id: 'orang',
    title: '4. Orang, Tubuh & Keluarga',
    shortTitle: '4. Orang, Tubuh & Keluarga',
    items: [
      { k: '人', word: '人', reading: 'ひと', on: 'じん・にん', kun: 'ひと', arti: 'Orang' },
      { k: '子', word: '子供', reading: 'こども', on: 'し', kun: 'こ', arti: 'Anak' },
      { k: '女', word: '女の人', reading: 'おんなのひと', on: 'じょ', kun: 'おんな', arti: 'Perempuan' },
      { k: '男', word: '男の人', reading: 'おとこのひと', on: 'だん', kun: 'おとこ', arti: 'Laki-laki' },
      { k: '父', word: '父', reading: 'ちち', on: 'ふ', kun: 'ちち', arti: 'Ayah' },
      { k: '母', word: '母', reading: 'はは', on: 'ぼ', kun: 'はは', arti: 'Ibu' },
      { k: '友', word: '友達', reading: 'ともだち', on: 'ゆう', kun: 'とも', arti: 'Teman' },
      { k: '名', word: '名前', reading: 'なまえ', on: 'めい', kun: 'な', arti: 'Nama' },
      { k: '目', word: '目', reading: 'め', on: 'もく', kun: 'め', arti: 'Mata' },
      { k: '耳', word: '耳', reading: 'みみ', on: 'じ', kun: 'みみ', arti: 'Telinga' },
      { k: '口', word: '口', reading: 'くち', on: 'こう', kun: 'くち', arti: 'Mulut' },
      { k: '手', word: '手', reading: 'て', on: 'しゅ', kun: 'て', arti: 'Tangan' },
      { k: '足', word: '足', reading: 'あし', on: 'そく', kun: 'あし・た(りる)', arti: 'Kaki' }
    ]
  },
  {
    id: 'arah',
    title: '5. Arah, Posisi & Tempat',
    shortTitle: '5. Arah, Posisi & Tempat',
    items: [
      { k: '上', word: '上', reading: 'うえ', on: 'じょう', kun: 'うえ・あ(がる)', arti: 'Atas' },
      { k: '下', word: '下', reading: 'した', on: 'か・げ', kun: 'した・さ(がる)', arti: 'Bawah' },
      { k: '左', word: '左', reading: 'ひだり', on: 'さ', kun: 'ひだり', arti: 'Kiri' },
      { k: '右', word: '右', reading: 'みぎ', on: 'う・ゆう', kun: 'みぎ', arti: 'Kanan' },
      { k: '中', word: '中', reading: 'なか', on: 'ちゅう', kun: 'なか', arti: 'Tengah, dalam' },
      { k: '外', word: '外', reading: 'そと', on: 'がい', kun: 'そと', arti: 'Luar' },
      { k: '北', word: '北', reading: 'きた', on: 'ほく', kun: 'きた', arti: 'Utara' },
      { k: '南', word: '南', reading: 'みなみ', on: 'なん', kun: 'みなみ', arti: 'Selatan' },
      { k: '東', word: '東', reading: 'ひがし', on: 'とう', kun: 'ひがし', arti: 'Timur' },
      { k: '西', word: '西', reading: 'にし', on: 'せい・さい', kun: 'にし', arti: 'Barat' },
      { k: '国', word: '国', reading: 'くに', on: 'こく', kun: 'くに', arti: 'Negara' },
      { k: '校', word: '学校', reading: 'がっこう', on: 'こう', kun: '—', arti: 'Sekolah' },
      { k: '駅', word: '駅', reading: 'えき', on: 'えき', kun: '—', arti: 'Stasiun' },
      { k: '店', word: '店', reading: 'みせ', on: 'てん', kun: 'みせ', arti: 'Toko' },
      { k: '道', word: '道', reading: 'みち', on: 'どう', kun: 'みち', arti: 'Jalan' },
      { k: '社', word: '会社', reading: 'かいしゃ', on: 'しゃ', kun: '—', arti: 'Perusahaan' }
    ]
  },
  {
    id: 'kerja',
    title: '6. Kata Kerja Dasar',
    shortTitle: '6. Kata Kerja Dasar',
    items: [
      { k: '行', word: '行く', reading: 'いく', on: 'こう', kun: 'い(く)', arti: 'Pergi' },
      { k: '来', word: '来る', reading: 'くる', on: 'らい', kun: 'く(る)', arti: 'Datang' },
      { k: '出', word: '出る', reading: 'でる', on: 'しゅつ', kun: 'で(る)・だ(す)', arti: 'Keluar' },
      { k: '入', word: '入る', reading: 'はいる', on: 'にゅう', kun: 'はい(る)・い(れる)', arti: 'Masuk' },
      { k: '見', word: '見る', reading: 'みる', on: 'けん', kun: 'み(る)', arti: 'Melihat' },
      { k: '聞', word: '聞く', reading: 'きく', on: 'ぶん', kun: 'き(く)', arti: 'Mendengar, bertanya' },
      { k: '食', word: '食べる', reading: 'たべる', on: 'しょく', kun: 'た(べる)', arti: 'Makan' },
      { k: '飲', word: '飲む', reading: 'のむ', on: 'いん', kun: 'の(む)', arti: 'Minum' },
      { k: '買', word: '買う', reading: 'かう', on: 'ばい', kun: 'か(う)', arti: 'Membeli' },
      { k: '読', word: '読む', reading: 'よむ', on: 'どく', kun: 'よ(む)', arti: 'Membaca' },
      { k: '書', word: '書く', reading: 'かく', on: 'しょ', kun: 'か(く)', arti: 'Menulis' },
      { k: '話', word: '話す', reading: 'はなす', on: 'わ', kun: 'はな(す)', arti: 'Berbicara' },
      { k: '言', word: '言う', reading: 'いう', on: 'げん', kun: 'い(う)', arti: 'Berkata' },
      { k: '立', word: '立つ', reading: 'たつ', on: 'りつ', kun: 'た(つ)', arti: 'Berdiri' },
      { k: '休', word: '休む', reading: 'やすむ', on: 'きゅう', kun: 'やす(む)', arti: 'Istirahat, libur' },
      { k: '会', word: '会う', reading: 'あう', on: 'かい', kun: 'あ(う)', arti: 'Bertemu' },
      { k: '生', word: '生きる', reading: 'いきる', on: 'せい', kun: 'い(きる)・う(まれる)', arti: 'Hidup' },
      { k: '学', word: '学ぶ', reading: 'まなぶ', on: 'がく', kun: 'まな(ぶ)', arti: 'Belajar' },
      { k: '帰', word: '帰る', reading: 'かえる', on: 'き', kun: 'かえ(る)', arti: 'Pulang' }
    ]
  },
  {
    id: 'sifat',
    title: '7. Kata Sifat & Benda Lainnya',
    shortTitle: '7. Kata Sifat & Benda',
    items: [
      { k: '大', word: '大きい', reading: 'おおきい', on: 'だい・たい', kun: 'おお(きい)', arti: 'Besar' },
      { k: '小', word: '小さい', reading: 'ちいさい', on: 'しょう', kun: 'ちい(さい)', arti: 'Kecil' },
      { k: '高', word: '高い', reading: 'たかい', on: 'こう', kun: 'たか(い)', arti: 'Tinggi, mahal' },
      { k: '安', word: '安い', reading: 'やすい', on: 'あん', kun: 'やす(い)', arti: 'Murah' },
      { k: '新', word: '新しい', reading: 'あたらしい', on: 'しん', kun: 'あたら(しい)', arti: 'Baru' },
      { k: '古', word: '古い', reading: 'ふるい', on: 'こ', kun: 'ふる(い)', arti: 'Lama, tua (benda)' },
      { k: '長', word: '長い', reading: 'ながい', on: 'ちょう', kun: 'なが(い)', arti: 'Panjang' },
      { k: '多', word: '多い', reading: 'おおい', on: 'た', kun: 'おお(い)', arti: 'Banyak' },
      { k: '少', word: '少ない', reading: 'すくない', on: 'しょう', kun: 'すく(ない)・すこ(し)', arti: 'Sedikit' },
      { k: '白', word: '白い', reading: 'しろい', on: 'はく', kun: 'しろ(い)', arti: 'Putih' },
      { k: '本', word: '本', reading: 'ほん', on: 'ほん', kun: 'もと', arti: 'Buku' },
      { k: '車', word: '車', reading: 'くるま', on: 'しゃ', kun: 'くるま', arti: 'Mobil, kendaraan' },
      { k: '語', word: '日本語', reading: 'にほんご', on: 'ご', kun: '—', arti: 'Bahasa Jepang' },
      { k: '魚', word: '魚', reading: 'さかな', on: 'ぎょ', kun: 'さかな', arti: 'Ikan' },
      { k: '何', word: '何', reading: 'なに', on: 'か', kun: 'なに・なん', arti: 'Apa' }
    ]
  }
];

export const ALL_KANJI_LIST: KanjiEntry[] = KANJI_GROUPS.flatMap((g) =>
  g.items.map((item) => ({
    ...item,
    groupId: g.id,
    groupTitle: g.title,
  }))
);
