import { ALL_VOCAB_LIST } from '@/data/vocab';
import type { QuizTopicVocabRef } from '@/data/quiz';

export interface N5VocabThemeMeta {
  id: string;
  unitNumber: number;
  unitLabel: string;
  icon: string;
  title: string;
  subtitle: string;
  words: string[];
}

export interface N5VocabThemeResolved extends Omit<N5VocabThemeMeta, 'words'> {
  vocabItems: QuizTopicVocabRef[];
  verbCount: number;
  nounCount: number;
  adjCount: number;
}

/**
 * Pemetaan seluruh 472 kosakata JLPT N5 (104 Kata Kerja, 281 Kata Benda, 87 Kata Sifat)
 * ke dalam 8 Unit Tematik baru khusus pemula N5 bergaya Duolingo.
 * Setiap unit menggabungkan Kata Kerja + Kata Benda + Kata Sifat dalam satu konteks belajar.
 */
export const N5_VOCAB_THEME_DEFS: N5VocabThemeMeta[] = [
  {
    id: 'n5-unit-1',
    unitNumber: 1,
    unitLabel: 'Unit 1',
    icon: '👋',
    title: 'Salam Kenal & Kehidupan Sosial',
    subtitle:
      'Memperkenalkan diri, anggota keluarga, teman, profesi dasar, dan interaksi sosial pertama.',
    words: [
      // Kata Kerja (14)
      '会う', '話す', '言う', '呼ぶ', '住む', '結婚する', '生まれる', '死ぬ',
      '知る', '手伝う', 'あげる', 'もらう', 'くれる', 'いる',
      // Kata Benda (34)
      '人', '男', '女', '子供', '大人', '赤ちゃん', '私', 'あなた',
      '彼', '彼女', '家族', '父', '母', 'お父さん', 'お母さん',
      '兄', '姉', '弟', '妹', '両親', '兄弟', '友達',
      '先生', '生徒', '学生', '留学生', '会社員', '医者', '警察官', '店員',
      '名前', '住所', '電話番号', '仕事',
      // Kata Sifat (10)
      '優しい', '親切', '元気', '若い', '有名', '立派', 'いい / よい', '悪い', '好き', '大好き',
    ],
  },
  {
    id: 'n5-unit-2',
    unitNumber: 2,
    unitLabel: 'Unit 2',
    icon: '⏰',
    title: 'Rutinitas Harian & Kalender',
    subtitle:
      'Jam, hari, kalender mingguan hingga tahunan, jadwal harian pagi sampai malam, serta ritme kerja.',
    words: [
      // Kata Kerja (11)
      '起きる', '寝る', '働く', '掃除する', '洗濯する', '始まる', '終わる',
      'なる', 'する', 'できる', '困る',
      // Kata Benda (35)
      '時間', '今', '今日', '昨日', '明日', 'あさって', 'おととい',
      '朝', '昼', '夕方', '夜 / 晩', '午前', '午後',
      '毎日', '毎朝', '毎晩', '毎週', '毎月', '毎年',
      '今週', '先週', '来週', '今月', '先月', '来月',
      '今年', '去年', '来年', '週末', '休み', '誕生日',
      '時計', '電話', '携帯電話', 'ベッド',
      // Kata Sifat (9)
      '早い', '遅い', '忙しい', '暇', '眠い', '大変', '簡単', '多い', '少ない',
    ],
  },
  {
    id: 'n5-unit-3',
    unitNumber: 3,
    unitLabel: 'Unit 3',
    icon: '🎒',
    title: 'Ruang Kelas & Belajar Bahasa',
    subtitle:
      'Sekolah, universitas, perpustakaan, alat tulis, kamus, PR, ujian, dan komunikasi belajar.',
    words: [
      // Kata Kerja (15)
      '勉強する', '読む', '書く', '聞く', '見る', '教える', '習う', '覚える',
      '忘れる', '分かる', '質問する', '答える', '電話する', '開ける', '閉める',
      // Kata Benda (31)
      '学校', '教室', '図書館', '大学', '会社',
      '言葉', '日本語', '英語', '意味', '質問', '答え', '宿題', 'テスト',
      '授業', '練習', '問題', '番号', '音',
      '机', '椅子', '本棚', '本', '辞書', '雑誌', '新聞', 'ノート',
      '紙', '鉛筆', 'ボールペン', '消しゴム', 'パソコン',
      // Kata Sifat (11)
      '難しい', '易しい', '上手', '下手', '面白い', 'つまらない', '大切',
      '厚い', '薄い', '新しい', '古い',
    ],
  },
  {
    id: 'n5-unit-4',
    unitNumber: 4,
    unitLabel: 'Unit 4',
    icon: '🍙',
    title: 'Meja Makan & Jajanan Harian',
    subtitle:
      'Waktu makan, bahan pangan, minuman, alat makan, memasak, serta memesan di restoran dan kafe.',
    words: [
      // Kata Kerja (11)
      '食べる', '飲む', '料理する', '作る', '切る', '頼む', '吸う',
      '取る', '置く', '渡す', 'ある',
      // Kata Benda (42)
      '食べ物', '飲み物', 'ご飯', '朝ご飯', '昼ご飯', '晩ご飯', 'パン',
      '肉', '牛肉', '豚肉', '鶏肉', '魚', '卵', '野菜', '果物', 'りんご', 'みかん',
      '砂糖', '塩', '醤油', '料理', 'お菓子',
      '水', 'お茶', '紅茶', 'コーヒー', '牛乳', 'ジュース', 'お酒', 'ビール',
      '皿', '茶碗', 'コップ', '箸', 'スプーン', 'フォーク', 'ナイフ',
      '冷蔵庫', 'テーブル', '台所', 'レストラン', '喫茶店',
      // Kata Sifat (10)
      '美味しい', 'まずい', '甘い', '辛い', '熱い', '冷たい', '嫌い', '嫌', '欲しい', '安い',
    ],
  },
  {
    id: 'n5-unit-5',
    unitNumber: 5,
    unitLabel: 'Unit 5',
    icon: '🛍️',
    title: 'Busana, Kamar & Transaksi Toko',
    subtitle:
      'Pakaian, aksesori, warna, ukuran, perabot kamar, surat-menyurat, dan aktivitas belanja.',
    words: [
      // Kata Kerja (19)
      '着る', '履く', 'かぶる', 'かける', '脱ぐ', '買う', '売る', '払う',
      '貸す', '借りる', '持つ', '送る', '使う', '探す', '見つける',
      'なくす', '壊れる', 'つける', '消す',
      // Kata Benda (44)
      '家', '部屋', 'トイレ / お手洗い', 'お風呂', '玄関', '庭',
      '店', 'デパート', 'スーパー', 'コンビニ',
      '物', '窓', 'ドア', '鍵', 'テレビ', 'ラジオ', 'カメラ', 'エアコン', '電気',
      'かばん', '財布', 'お金', '傘', '眼鏡', '靴', '靴下', '服', '洋服', '着物',
      'シャツ', 'ズボン', 'スカート', 'コート', 'セーター', '帽子', 'ハンカチ',
      '手紙', '切手', 'はがき', '封筒', 'プレゼント', 'お土産', '箱', '色',
      // Kata Sifat (16)
      '大きい', '小さい', '高い', '低い', '長い', '短い',
      '赤い', '青い', '白い', '黒い', '黄色い', '茶色い',
      '便利', '不便', 'いろいろ', 'きれい',
    ],
  },
  {
    id: 'n5-unit-6',
    unitNumber: 6,
    unitLabel: 'Unit 6',
    icon: '🗺️',
    title: 'Navigasi Kota & Perjalanan',
    subtitle:
      'Kendaraan, stasiun, arah mata angin, posisi benda, peta kota, fasilitas umum, dan penunjuk jalan.',
    words: [
      // Kata Kerja (13)
      '行く', '来る', '帰る', '出る', '入る', '乗る', '降りる',
      '曲がる', '渡る', '止まる', '待つ', '着く', '引っ越す',
      // Kata Benda (41)
      '車 / 自動車', '自転車', '電車', '地下鉄', 'バス', 'タクシー', '飛行機', '船',
      '上', '下', '前', '後ろ', '右', '左', '中', '外', '隣', '近く', '横', '間',
      '北', '南', '東', '西',
      '場所', '銀行', '郵便局', '駅', '空港', 'ホテル', '交番',
      '橋', '道', '角', '交差点', '国', '町', '村',
      '切符', '地図', '写真',
      // Kata Sifat (6)
      '遠い', '近い', '速い', '真っ直ぐ', '広い', '狭い',
    ],
  },
  {
    id: 'n5-unit-7',
    unitNumber: 7,
    unitLabel: 'Unit 7',
    icon: '💪',
    title: 'Fisik, Kesehatan & Perawatan',
    subtitle:
      'Bagian tubuh, kebersihan diri, olahraga, kondisi fisik, flu, demam, klinik, dan obat.',
    words: [
      // Kata Kerja (10)
      '泳ぐ', '走る', '歩く', '休む', '疲れる', '太る', '痩せる',
      '洗う', '浴びる', '磨く',
      // Kata Benda (21)
      '体', '頭', '顔', '目', '耳', '鼻', '口', '歯', '首', '手', '足', 'お腹', '声',
      '病院', 'タオル', '石鹸', '薬', '病気', '風邪', '熱', 'スポーツ',
      // Kata Sifat (12)
      '痛い', '強い', '弱い', '危ない', '大丈夫', '丈夫',
      '重い', '軽い', '太い', '細い', '丸い', '汚い',
    ],
  },
  {
    id: 'n5-unit-8',
    unitNumber: 8,
    unitLabel: 'Unit 8',
    icon: '🌺',
    title: 'Musim, Alam & Akhir Pekan',
    subtitle:
      'Empat musim, cuaca, langit, bentang alam, hewan, hobi, musik, film, dan rekreasi akhir pekan.',
    words: [
      // Kata Kerja (11)
      '出かける', '遊ぶ', '歌う', '弾く', '飛ぶ', '登る',
      '降る', '吹く', '咲く', '晴れる', '曇る',
      // Kata Benda (33)
      '季節', '春', '夏', '秋', '冬',
      '天気', '空', '太陽', '月', '星', '雲', '雨', '雪', '風',
      '山', '川', '海', '池', '木', '花', '動物', '犬', '猫', '鳥',
      '公園', '映画館', '外国',
      '趣味', '音楽', '歌', '映画', '旅行', 'パーティー',
      // Kata Sifat (13)
      '暑い', '寒い', '暖かい', '涼しい', '明るい', '暗い',
      '静か', '賑やか', '素敵', 'うるさい', '楽しい', '嬉しい', '悲しい',
    ],
  },
];

const N5_VOCAB_BY_WORD = new Map(ALL_VOCAB_LIST.map((v) => [v.w, v]));

function resolvePos(mainId: string): 'verb' | 'noun' | 'adj' {
  if (mainId === 'verb') return 'verb';
  if (mainId === 'adj') return 'adj';
  return 'noun';
}

export const N5_VOCAB_THEMES: N5VocabThemeResolved[] = N5_VOCAB_THEME_DEFS.map(
  (def) => {
    const vocabItems: QuizTopicVocabRef[] = [];
    for (const word of def.words) {
      const entry = N5_VOCAB_BY_WORD.get(word);
      if (!entry) continue;
      vocabItems.push({
        w: entry.w,
        r: entry.r,
        m: entry.m,
        pos: resolvePos(entry.mainId),
      });
    }
    return {
      id: def.id,
      unitNumber: def.unitNumber,
      unitLabel: def.unitLabel,
      icon: def.icon,
      title: def.title,
      subtitle: def.subtitle,
      vocabItems,
      verbCount: vocabItems.filter((i) => i.pos === 'verb').length,
      nounCount: vocabItems.filter((i) => i.pos === 'noun').length,
      adjCount: vocabItems.filter((i) => i.pos === 'adj').length,
    };
  }
);
