import { N4_ALL_VOCAB_LIST } from './vocab';
import type { QuizTopicVocabRef } from '@/data/quiz';

export interface N4VocabThemeMeta {
  id: string;
  unitNumber: number;
  unitLabel: string;
  icon: string;
  title: string;
  subtitle: string;
  words: string[];
}

export interface N4VocabThemeResolved extends Omit<N4VocabThemeMeta, 'words'> {
  vocabItems: QuizTopicVocabRef[];
  verbCount: number;
  nounCount: number;
  adjCount: number;
}

/**
 * Pemetaan seluruh 871 kosakata JLPT N4 (271 Kata Kerja, 507 Kata Benda, 93 Kata Sifat)
 * ke dalam 12 Unit Tematik bergaya Duolingo.
 * Setiap unit menggabungkan Kata Kerja + Kata Benda + Kata Sifat dalam satu tema kontekstual.
 */
export const N4_VOCAB_THEME_DEFS: N4VocabThemeMeta[] = [
  {
    id: 'n4-unit-1',
    unitNumber: 1,
    unitLabel: 'Unit 1',
    icon: '🏠',
    title: 'Rumah, Perabot & Kebersihan',
    subtitle: 'Apartemen, perabotan, elektronik rumah tangga, merapikan, dan memperbaiki barang.',
    words: [
      // Kata Kerja (28)
      '片付く', '片付ける', '拭く', '乾く', '乾かす', '汚す', '汚れる', '濡れる',
      '飾る', '並べる', '並ぶ', '塗る', '貼る', '包む', '折る', '折れる',
      '破る', '破れる', '割る', '割れる', '壊す', '直す', '直る', '修理する',
      '開く', '閉まる', 'つく', '消える', '掛ける', '掛かる', '建つ', '建てる',
      '結ぶ', '抜く', '押す', '引く', '引っ張る',
      // Kata Benda (49)
      'アパート', 'マンション', '寮', '屋上', '地下', '廊下', '階段',
      'エレベーター', 'エスカレーター', '家具', '道具', '機械', '電気製品',
      '洗濯機', '掃除機', '電子レンジ', '炊飯器', '暖房', '冷房', '扇風機',
      'ストーブ', 'ガス', '水道', 'コンセント', '電池', '鏡', '布団', '毛布',
      '枕', 'カーテン', '畳', '押入れ', '棚', '引き出し', '壁', '天井', '床',
      '屋根', 'ゴミ', 'ゴミ箱', '袋', '紐', '糸', '針', 'はさみ', 'のり',
      'テープ', '花瓶', '人形', 'おもちゃ',
      // Kata Sifat (9)
      '快適', 'だらしない', '硬い', '柔らかい', '鋭い', '鈍い', '邪魔', '無駄', 'だめ',
    ],
  },
  {
    id: 'n4-unit-2',
    unitNumber: 2,
    unitLabel: 'Unit 2',
    icon: '🍜',
    title: 'Dapur, Makanan & Rasa',
    subtitle: 'Hidangan Jepang, bahan masakan, alat dapur, proses memasak, dan aneka rasa.',
    words: [
      // Kata Kerja (19)
      '焼く', '焼ける', '沸かす', '沸く', '冷やす', '冷える', '冷める',
      '温める', '混ぜる', '噛む', '酔う', '腐る', '注文する', '支度する',
      '空く', '足りる', '余る', '残す', '残る',
      // Kata Benda (48)
      '食堂', '食事', '食料品', '材料', '米', '麦', '豆腐', '味噌', '味噌汁',
      '寿司', '刺身', '天ぷら', 'うどん', 'そば', 'ラーメン', '弁当', 'おかず',
      '漬物', 'サラダ', 'スープ', 'ステーキ', 'サンドイッチ', 'ケーキ',
      'アイスクリーム', 'ぶどう', 'いちご', 'すいか', 'もも', '玉ねぎ',
      'じゃがいも', 'にんじん', 'キャベツ', '油', '酢', '胡椒', '味', '香り',
      '匂い', '栄養', 'メニュー', '注文', '鍋', 'フライパン', '包丁', 'やかん',
      // Kata Sifat (11)
      '苦い', '酸っぱい', 'しょっぱい', '濃い', '淡い', '新鮮', 'ぬるい',
      'いっぱい', 'もったいない', '贅沢', 'まあまあ',
    ],
  },
  {
    id: 'n4-unit-3',
    unitNumber: 3,
    unitLabel: 'Unit 3',
    icon: '🩺',
    title: 'Tubuh, Gaya Hidup & Kesehatan',
    subtitle: 'Bagian tubuh, pakaian, perawatan diri, kebiasaan sehat, dan perawatan medis.',
    words: [
      // Kata Kerja (21)
      '治す', '治る', '眠る', '目を覚ます', '髭を剃る', '着替える', '寝坊する',
      '化粧する', '運動する', '散歩する', '休憩する', '入院する', '退院する',
      '怪我する', '火傷する', '倒れる', '転ぶ', '滑る', '亡くなる', '触る', 'やめる',
      // Kata Benda (60)
      '薬局', '美容院', '床屋', 'クリーニング屋', '看護師', '歯医者',
      '髪 / 髪の毛', '額', '眉毛', '頬', '顎', '喉', '肩', '腕', '肘', '指',
      '爪', '胸', '背中', '腰', '膝', '肌', '骨', '血', '心臓', '胃', '涙',
      '汗', '息', '髭', '怪我', '火傷', '咳', 'くしゃみ', '頭痛', '腹痛',
      '虫歯', '具合', '体調', '注射', '手術', '診察', '入院', '退院', 'お見舞い',
      '手袋', 'マフラー', 'ネクタイ', 'スーツ', '下着', 'パジャマ', '指輪',
      'ネックレス', 'イヤリング', '化粧品', '歯ブラシ', 'シャンプー', 'ティッシュ',
      // Kata Sifat (9)
      '健康', '苦しい', 'だるい', '痒い', '辛い', '酷い', '無理', '派手', '地味',
    ],
  },
  {
    id: 'n4-unit-4',
    unitNumber: 4,
    unitLabel: 'Unit 4',
    icon: '💞',
    title: 'Keluarga, Relasi & Perasaan',
    subtitle: 'Anggota keluarga, kenalan, perasaan hati, ekspresi emosi, dan perayaan.',
    words: [
      // Kata Kerja (27)
      '育つ', '育てる', '謝る', '叱る', '怒る', '笑う', '泣く', '驚く', '喜ぶ',
      '誘う', '断る', '思う', '思い出す', '信じる', '褒める', '安心する',
      '心配する', '緊張する', 'がっかりする', 'びっくりする', '招待する',
      'お祝いする', '離婚する', '別れる', '許す', '祈る', '似る',
      // Kata Benda (32)
      '恋人', '夫婦', '夫 / 主人', '妻 / 家内', 'ご主人', '奥さん', '息子',
      '娘', 'お子さん', '祖父', '祖母', 'おじいさん', 'おばあさん',
      '叔父 / 伯父', '叔母 / 伯母', '従兄弟', '親戚', '孫', '近所', '知り合い',
      '男性', '女性', '若者', 'お年寄り', '気持ち', '心', '夢', '希望', '記憶',
      '思い出', '秘密', '嘘', '冗談',
      // Kata Sifat (15)
      '親しい', '恥ずかしい', '寂しい', '怖い', '羨ましい', '懐かしい',
      '惜しい', '悔しい', '残念', '楽しみ', '久しぶり', '大人しい', '幼い',
      'しつこい', 'ずうずうしい',
    ],
  },
  {
    id: 'n4-unit-5',
    unitNumber: 5,
    unitLabel: 'Unit 5',
    icon: '💼',
    title: 'Kantor, Karier & Rapat',
    subtitle: 'Struktur jabatan, pekerjaan kantor, jadwal, tenggat waktu, dan proyek tim.',
    words: [
      // Kata Kerja (25)
      '残業する', '出張する', '通勤する', 'アルバイトする', '出席する', '欠席する',
      '参加する', '報告する', '発表する', '計画する', '経験する', '成功する',
      '失敗する', '決める', '決まる', '続ける', '続く', '始める', '終える',
      '間に合う', '間に合わせる', '遅れる', '頑張る', '役に立つ', '必要になる',
      // Kata Benda (36)
      '社長', '部長', '課長', '店長', '社員', '公務員', '銀行員', '弁護士',
      '先輩', '後輩', '同僚', '上司', '部下', '平日', '昼休み', '期間', '期限',
      '締め切り', '事務所', '工場', '受付', '会議室', '会議', '資料', '書類',
      'レポート', '給料', 'ボーナス', '経験', '計画', '目的', '目標', '失敗',
      '成功', '間違い', '方法', '種類',
      // Kata Sifat (7)
      '必要', '厳しい', '真面目', '熱心', '一生懸命', '得意', '苦手',
    ],
  },
  {
    id: 'n4-unit-6',
    unitNumber: 6,
    unitLabel: 'Unit 6',
    icon: '🙇',
    title: 'Keigo & Komunikasi Sopan',
    subtitle: 'Bahasa hormat (Sonkeigo & Kenjougo), melayani tamu, konsultasi, dan etika.',
    words: [
      // Kata Kerja (32: 19 Keigo + 13 Komunikasi Sopan)
      'いらっしゃる', 'おっしゃる', 'ご覧になる', '召し上がる', 'なさる',
      'くださる', 'ご存知だ', '参る', 'おる', '申す', '申し上げる', 'いたす',
      '拝見する', '伺う', 'いただく', '差し上げる', '存じる', 'お目にかかる',
      'ござる', '伝える', '知らせる', '説明する', '紹介する', '相談する',
      '連絡する', '返事する', '挨拶する', '約束する', '確認する', '準備する',
      '用意する', '案内する',
      // Kata Benda (19)
      '客 / お客様', '予定', '都合', '連絡', '案内', '説明', '紹介', '相談',
      '予約', '準備', '確認', '挨拶', 'お礼', '返事', '約束', 'マナー', '関係',
      '場合', '様子',
      // Kata Sifat (7)
      '丁寧', '安心', '正直', '素直', '確か', '適当', '大事',
    ],
  },
  {
    id: 'n4-unit-7',
    unitNumber: 7,
    unitLabel: 'Unit 7',
    icon: '📚',
    title: 'Pendidikan, Sains & Media',
    subtitle: 'Belajar, ujian, penelitian, buku, berita, bahasa, dan menyampaikan pendapat.',
    words: [
      // Kata Kerja (23)
      '留学する', '帰国する', '予習する', '復習する', '合格する', '卒業する',
      '入学する', '研究する', '計算する', '翻訳する', '通訳する', '放送する',
      '調べる', '考える', '比べる', '数える', '写す', '間違う', '間違える',
      '受ける', '打つ', '賛成する', '反対する', '議論する', '見つかる',
      // Kata Benda (40)
      '校長', '研究室', '技術', '科学', '医学', '文学', '地理', '数学', '教育',
      '研究', '実験', '試験', '入学試験', '成績', '点数', '教科書', '文法',
      '発音', '会話', '作文', '文章', '漢字', 'インターネット', 'メール', '日記',
      '小説', '物語', '漫画', '記事', 'ニュース', '番組', '放送', '広告', '情報',
      '理由', '原因', '結果', '意見', '考え', '特技',
      // Kata Sifat (8)
      '賢い', '詳しい', '正しい', '複雑', '反対', '不思議', 'おかしい', '等しい',
    ],
  },
  {
    id: 'n4-unit-8',
    unitNumber: 8,
    unitLabel: 'Unit 8',
    icon: '💴',
    title: 'Belanja, Ekonomi & Keuangan',
    subtitle: 'Transaksi, uang, harga, diskon, perbankan, perdagangan, dan kuantitas.',
    words: [
      // Kata Kerja (21)
      '貯金する', '両替する', '輸出する', '輸入する', '生産する', '利用する',
      '受け取る', '届く', '届ける', '預かる', '預ける', '取り替える', '増やす',
      '増える', '減る', '減らす', '上がる', '下がる', '上げる', '下げる', '選ぶ',
      '合う',
      // Kata Benda (41)
      '売り場', '品物', '商品', '免許証', '証明書', '領収書', 'レシート', '現金',
      'クレジットカード', '硬貨', 'お札', '経済', '貿易', '産業', '農業', '工業',
      '商業', '税金', '値段', '料金', '費用', '割引', '無料', '有料', 'お釣り',
      '勘定', '売店', '商店街', '小包', '形', '大きさ', '重さ', '長さ', '高さ',
      '数', '量', '割合', '半分', '全部',
      // Kata Sifat (6)
      '豊か', '貧しい', '細かい', '十分', '普通', '変',
    ],
  },
  {
    id: 'n4-unit-9',
    unitNumber: 9,
    unitLabel: 'Unit 9',
    icon: '🚄',
    title: 'Transportasi, Lalu Lintas & Arah',
    subtitle: 'Kereta cepat, berkendara, rambu jalan, kemacetan, stasiun, dan posisi arah.',
    words: [
      // Kata Kerja (25)
      '運転する', '出発する', '到着する', '乗り換える', '乗り遅れる', '通る',
      '通う', '進む', '戻る', '戻す', '寄る', '近づく', '離れる', '向かう',
      '回る', '回す', '急ぐ', '運ぶ', '動く', '動かす', '迷う', 'ぶつかる',
      '踏む', '込む', '故障する', '注意する', '鳴る',
      // Kata Benda (46)
      '駅員', '運転手', '交通', '交通機関', '新幹線', '急行', '特急', '普通電車',
      'オートバイ', 'トラック', '救急車', '消防車', 'パトカー', '信号',
      '横断歩道', '歩道', '道路', '高速道路', '渋滞', '事故', '故障', 'ガソリン',
      '踏切', 'ホーム', '改札口', '出口', '入口', '非常口', '片道', '往復',
      '運賃', '定期券', '座席', '指定席', '自由席', '駐車場', '方向', '正面',
      '裏', '表', '隅', '真ん中', '周り', '向こう', '距離', '注意',
      // Kata Sifat (4)
      '安全', '危険', '急', '滑らか',
    ],
  },
  {
    id: 'n4-unit-10',
    unitNumber: 10,
    unitLabel: 'Unit 10',
    icon: '🏯',
    title: 'Wisata, Kota & Penginapan',
    subtitle: 'Tempat wisata, fasilitas umum, penginapan tradisional, dan petualangan.',
    words: [
      // Kata Kerja (14)
      '泊まる', '予約する', '見物する', '探検する', '釣る', '見える', '聞こえる',
      '差す', '移る', '移す', '落とす', '落ちる', '倒す', '投げる', '掴む',
      // Kata Benda (33)
      '美術館', '博物館', '動物園', '水族館', '体育館', '大使館', '市役所',
      '警察署', '消防署', '港', '海岸', '島', '田舎', '都会', '郊外', '首都',
      '都道府県', '神社', 'お寺', '教会', 'お城', '旅館', '温泉', '民宿',
      '待合室', '広場', '会場', '荷物', 'パスポート', '景色', '風景', '農場',
      '牧場',
      // Kata Sifat (5)
      '素晴らしい', '珍しい', '特別', '自由', '華やか',
    ],
  },
  {
    id: 'n4-unit-11',
    unitNumber: 11,
    unitLabel: 'Unit 11',
    icon: '🌿',
    title: 'Alam, Cuaca, Bencana & Hewan',
    subtitle: 'Lingkungan hidup, ramalan cuaca, bencana alam, tumbuhan, dan aneka hewan.',
    words: [
      // Kata Kerja (10)
      '植える', '飼う', '止む', '積もる', '光る', '鳴く', '燃える', '燃やす',
      '揺れる', '変わる', '変える',
      // Kata Benda (45)
      '自然', '環境', '地球', '宇宙', '世界', '空気', '気温', '温度', '湿度',
      '天気予報', '晴れ', '曇り', '台風', '雷', '虹', '霧', '氷', '地震',
      '津波', '火事', '森', '林', '草', '葉', '枝', '根', '石', '砂', '波',
      '湖', '滝', '谷', '坂', '虫', '蝶', '蚊', '馬', '牛', '豚', '羊', '猿',
      '象', '熊', '兎', '鼠', '小鳥',
      // Kata Sifat (8)
      '美しい', '浅い', '深い', '険しい', '蒸し暑い', '眩しい', '激しい',
      '爽やか', '穏やか',
    ],
  },
  {
    id: 'n4-unit-12',
    unitNumber: 12,
    unitLabel: 'Unit 12',
    icon: '🎭',
    title: 'Masyarakat, Waktu, Budaya & Hobi',
    subtitle: 'Sejarah, kalender & hari libur, tradisi, hukum, olahraga, dan seni hiburan.',
    words: [
      // Kata Kerja (9)
      '守る', '助ける', '助かる', '盗む', '捕まえる', '逃げる', '追いかける',
      '集まる', '集める', '慣れる',
      // Kata Benda (59)
      '政治家', '小説家', '音楽家', '画家', '歌手', '俳優', '選手', '泥棒',
      '犯人', '住民', '国民', '外国人', '人間', '人口', '時代', '世紀', '昔',
      '将来', '未来', '過去', '現在', '最近', 'この間', '今度', '次回', '普段',
      '休日', '祝日', '連休', 'お正月', '大晦日', 'お盆', '祭り', '春休み',
      '夏休み', '冬休み', '梅雨', '真夜中', '早朝', '今夜', '昨夜', '翌朝',
      '瞬間', '社会', '政治', '法律', '規則', '習慣', '文化', '歴史', '伝統',
      '宗教', '平和', '戦争', '国際', '試合', '競争', '優勝', 'コンサート',
      '展覧会', '絵画',
      // Kata Sifat (3)
      '盛ん', '凄い', '仕方がない',
    ],
  },
];

const N4_VOCAB_BY_WORD = new Map(N4_ALL_VOCAB_LIST.map((v) => [v.w, v]));

function resolvePos(mainId: string): 'verb' | 'noun' | 'adj' {
  if (mainId === 'n4-verb') return 'verb';
  if (mainId === 'n4-adj') return 'adj';
  return 'noun';
}

export const N4_VOCAB_THEMES: N4VocabThemeResolved[] = N4_VOCAB_THEME_DEFS.map(
  (def) => {
    const vocabItems: QuizTopicVocabRef[] = [];
    for (const word of def.words) {
      const entry = N4_VOCAB_BY_WORD.get(word);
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
