export interface KanjiItem {
  k: string;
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
      { k: '一', on: 'いち', kun: 'ひと(つ)', arti: 'Satu' },
      { k: '二', on: 'に', kun: 'ふた(つ)', arti: 'Dua' },
      { k: '三', on: 'さん', kun: 'みっ(つ)', arti: 'Tiga' },
      { k: '四', on: 'し・よん', kun: 'よっ(つ)', arti: 'Empat' },
      { k: '五', on: 'ご', kun: 'いつ(つ)', arti: 'Lima' },
      { k: '六', on: 'ろく', kun: 'むっ(つ)', arti: 'Enam' },
      { k: '七', on: 'しち・なな', kun: 'なな(つ)', arti: 'Tujuh' },
      { k: '八', on: 'はち', kun: 'やっ(つ)', arti: 'Delapan' },
      { k: '九', on: 'きゅう・く', kun: 'ここの(つ)', arti: 'Sembilan' },
      { k: '十', on: 'じゅう', kun: 'とお', arti: 'Sepuluh' },
      { k: '百', on: 'ひゃく', kun: '—', arti: 'Seratus' },
      { k: '千', on: 'せん', kun: '—', arti: 'Seribu' },
      { k: '万', on: 'まん', kun: '—', arti: 'Sepuluh ribu' },
      { k: '円', on: 'えん', kun: 'まる(い)', arti: 'Yen, bulat' }
    ]
  },
  {
    id: 'waktu',
    title: '2. Waktu & Kalender',
    shortTitle: '2. Waktu & Kalender',
    items: [
      { k: '日', on: 'にち・じつ', kun: 'ひ・か', arti: 'Hari, matahari' },
      { k: '月', on: 'げつ・がつ', kun: 'つき', arti: 'Bulan' },
      { k: '年', on: 'ねん', kun: 'とし', arti: 'Tahun' },
      { k: '時', on: 'じ', kun: 'とき', arti: 'Jam, waktu' },
      { k: '分', on: 'ふん・ぶん', kun: 'わ(かる)', arti: 'Menit, mengerti, membagi' },
      { k: '半', on: 'はん', kun: '—', arti: 'Setengah' },
      { k: '毎', on: 'まい', kun: '—', arti: 'Setiap' },
      { k: '今', on: 'こん', kun: 'いま', arti: 'Sekarang' },
      { k: '週', on: 'しゅう', kun: '—', arti: 'Minggu (pekan)' },
      { k: '先', on: 'せん', kun: 'さき', arti: 'Sebelumnya, duluan' },
      { k: '午', on: 'ご', kun: '—', arti: 'Tengah hari (AM/PM)' },
      { k: '前', on: 'ぜん', kun: 'まえ', arti: 'Sebelum, depan' },
      { k: '後', on: 'ご', kun: 'うし(ろ)・あと', arti: 'Setelah, belakang' },
      { k: '間', on: 'かん', kun: 'あいだ', arti: 'Antara, durasi waktu' }
    ]
  },
  {
    id: 'alam',
    title: '3. Alam & Unsur',
    shortTitle: '3. Alam & Unsur',
    items: [
      { k: '火', on: 'か', kun: 'ひ', arti: 'Api' },
      { k: '水', on: 'すい', kun: 'みず', arti: 'Air' },
      { k: '木', on: 'もく', kun: 'き', arti: 'Pohon, kayu' },
      { k: '金', on: 'きん', kun: 'かね', arti: 'Emas, uang' },
      { k: '土', on: 'ど', kun: 'つち', arti: 'Tanah' },
      { k: '山', on: 'さん', kun: 'やま', arti: 'Gunung' },
      { k: '川', on: 'せん', kun: 'かわ', arti: 'Sungai' },
      { k: '天', on: 'てん', kun: '—', arti: 'Langit, surga' },
      { k: '気', on: 'き', kun: '—', arti: 'Udara, perasaan, semangat' },
      { k: '雨', on: 'う', kun: 'あめ', arti: 'Hujan' },
      { k: '電', on: 'でん', kun: '—', arti: 'Listrik' },
      { k: '空', on: 'くう', kun: 'そら', arti: 'Langit, kosong' },
      { k: '花', on: 'か', kun: 'はな', arti: 'Bunga' }
    ]
  },
  {
    id: 'orang',
    title: '4. Orang, Tubuh & Keluarga',
    shortTitle: '4. Orang, Tubuh & Keluarga',
    items: [
      { k: '人', on: 'じん・にん', kun: 'ひと', arti: 'Orang' },
      { k: '子', on: 'し', kun: 'こ', arti: 'Anak' },
      { k: '女', on: 'じょ', kun: 'おんな', arti: 'Perempuan' },
      { k: '男', on: 'だん', kun: 'おとこ', arti: 'Laki-laki' },
      { k: '父', on: 'ふ', kun: 'ちち', arti: 'Ayah' },
      { k: '母', on: 'ぼ', kun: 'はは', arti: 'Ibu' },
      { k: '友', on: 'ゆう', kun: 'とも', arti: 'Teman' },
      { k: '名', on: 'めい', kun: 'な', arti: 'Nama' },
      { k: '目', on: 'もく', kun: 'め', arti: 'Mata' },
      { k: '耳', on: 'じ', kun: 'みみ', arti: 'Telinga' },
      { k: '口', on: 'こう', kun: 'くち', arti: 'Mulut' },
      { k: '手', on: 'しゅ', kun: 'て', arti: 'Tangan' },
      { k: '足', on: 'そく', kun: 'あし・た(りる)', arti: 'Kaki, cukup' }
    ]
  },
  {
    id: 'arah',
    title: '5. Arah, Posisi & Tempat',
    shortTitle: '5. Arah, Posisi & Tempat',
    items: [
      { k: '上', on: 'じょう', kun: 'うえ・あ(がる)', arti: 'Atas, naik' },
      { k: '下', on: 'か・げ', kun: 'した・さ(がる)', arti: 'Bawah, turun' },
      { k: '左', on: 'さ', kun: 'ひだり', arti: 'Kiri' },
      { k: '右', on: 'う・ゆう', kun: 'みぎ', arti: 'Kanan' },
      { k: '中', on: 'ちゅう', kun: 'なか', arti: 'Tengah, dalam' },
      { k: '外', on: 'がい', kun: 'そと', arti: 'Luar' },
      { k: '北', on: 'ほく', kun: 'きた', arti: 'Utara' },
      { k: '南', on: 'なん', kun: 'みなみ', arti: 'Selatan' },
      { k: '東', on: 'とう', kun: 'ひがし', arti: 'Timur' },
      { k: '西', on: 'せい・さい', kun: 'にし', arti: 'Barat' },
      { k: '国', on: 'こく', kun: 'くに', arti: 'Negara' },
      { k: '校', on: 'こう', kun: '—', arti: 'Sekolah' },
      { k: '駅', on: 'えき', kun: '—', arti: 'Stasiun' },
      { k: '店', on: 'てん', kun: 'みせ', arti: 'Toko' },
      { k: '道', on: 'どう', kun: 'みち', arti: 'Jalan' },
      { k: '社', on: 'しゃ', kun: '—', arti: 'Perusahaan, kuil Shinto' }
    ]
  },
  {
    id: 'kerja',
    title: '6. Kata Kerja Dasar',
    shortTitle: '6. Kata Kerja Dasar',
    items: [
      { k: '行', on: 'こう', kun: 'い(く)', arti: 'Pergi' },
      { k: '来', on: 'らい', kun: 'く(る)', arti: 'Datang' },
      { k: '出', on: 'しゅつ', kun: 'で(る)・だ(す)', arti: 'Keluar, mengeluarkan' },
      { k: '入', on: 'にゅう', kun: 'はい(る)・い(れる)', arti: 'Masuk, memasukkan' },
      { k: '見', on: 'けん', kun: 'み(る)', arti: 'Melihat' },
      { k: '聞', on: 'ぶん', kun: 'き(く)', arti: 'Mendengar, bertanya' },
      { k: '食', on: 'しょく', kun: 'た(べる)', arti: 'Makan' },
      { k: '飲', on: 'いん', kun: 'の(む)', arti: 'Minum' },
      { k: '買', on: 'ばい', kun: 'か(う)', arti: 'Membeli' },
      { k: '読', on: 'どく', kun: 'よ(む)', arti: 'Membaca' },
      { k: '書', on: 'しょ', kun: 'か(く)', arti: 'Menulis' },
      { k: '話', on: 'わ', kun: 'はな(す)', arti: 'Berbicara' },
      { k: '言', on: 'げん', kun: 'い(う)', arti: 'Berkata' },
      { k: '立', on: 'りつ', kun: 'た(つ)', arti: 'Berdiri' },
      { k: '休', on: 'きゅう', kun: 'やす(む)', arti: 'Istirahat, libur' },
      { k: '会', on: 'かい', kun: 'あ(う)', arti: 'Bertemu' },
      { k: '生', on: 'せい', kun: 'い(きる)・う(まれる)', arti: 'Hidup, lahir' },
      { k: '学', on: 'がく', kun: 'まな(ぶ)', arti: 'Belajar' },
      { k: '帰', on: 'き', kun: 'かえ(る)', arti: 'Pulang' }
    ]
  },
  {
    id: 'sifat',
    title: '7. Kata Sifat & Benda Lainnya',
    shortTitle: '7. Kata Sifat & Benda',
    items: [
      { k: '大', on: 'だい・たい', kun: 'おお(きい)', arti: 'Besar' },
      { k: '小', on: 'しょう', kun: 'ちい(さい)', arti: 'Kecil' },
      { k: '高', on: 'こう', kun: 'たか(い)', arti: 'Tinggi, mahal' },
      { k: '安', on: 'あん', kun: 'やす(い)', arti: 'Murah, aman' },
      { k: '新', on: 'しん', kun: 'あたら(しい)', arti: 'Baru' },
      { k: '古', on: 'こ', kun: 'ふる(い)', arti: 'Lama, tua (benda)' },
      { k: '長', on: 'ちょう', kun: 'なが(い)', arti: 'Panjang, pemimpin' },
      { k: '多', on: 'た', kun: 'おお(い)', arti: 'Banyak' },
      { k: '少', on: 'しょう', kun: 'すく(ない)・すこ(し)', arti: 'Sedikit' },
      { k: '白', on: 'はく', kun: 'しろ(い)', arti: 'Putih' },
      { k: '本', on: 'ほん', kun: 'もと', arti: 'Buku, asal' },
      { k: '車', on: 'しゃ', kun: 'くるま', arti: 'Mobil, kendaraan' },
      { k: '語', on: 'ご', kun: '—', arti: 'Bahasa' },
      { k: '魚', on: 'ぎょ', kun: 'さかな', arti: 'Ikan' },
      { k: '何', on: 'か', kun: 'なに・なん', arti: 'Apa' }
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
