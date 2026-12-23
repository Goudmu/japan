export interface AksaraItem {
  h: string;
  k: string;
  r: string;
  hint: string;
}

export const AKSARA_DATA: (AksaraItem | null)[] = [
  { h: 'あ', k: 'ア', r: 'a', hint: 'Vokal "a" seperti pada kata "api".' },
  { h: 'い', k: 'イ', r: 'i', hint: 'Vokal "i" seperti pada kata "ibu".' },
  { h: 'う', k: 'ウ', r: 'u', hint: 'Vokal "u" dengan bibir sedikit rileks.' },
  { h: 'え', k: 'エ', r: 'e', hint: 'Vokal "e" seperti pada kata "enak".' },
  { h: 'お', k: 'オ', r: 'o', hint: 'Vokal "o" seperti pada kata "obat".' },

  { h: 'か', k: 'カ', r: 'ka', hint: 'Konsonan k + a.' },
  { h: 'き', k: 'キ', r: 'ki', hint: 'Konsonan k + i.' },
  { h: 'く', k: 'ク', r: 'ku', hint: 'Konsonan k + u.' },
  { h: 'け', k: 'ケ', r: 'ke', hint: 'Konsonan k + e.' },
  { h: 'こ', k: 'コ', r: 'ko', hint: 'Konsonan k + o.' },

  { h: 'さ', k: 'サ', r: 'sa', hint: 'Konsonan s + a.' },
  { h: 'し', k: 'シ', r: 'shi', hint: 'Dibaca "shi" (bukan si).' },
  { h: 'す', k: 'ス', r: 'su', hint: 'Konsonan s + u (u sering terdengar samar).' },
  { h: 'せ', k: 'セ', r: 'se', hint: 'Konsonan s + e.' },
  { h: 'そ', k: 'ソ', r: 'so', hint: 'Konsonan s + o.' },

  { h: 'た', k: 'タ', r: 'ta', hint: 'Konsonan t + a.' },
  { h: 'ち', k: 'チ', r: 'chi', hint: 'Dibaca "chi" seperti "cinta".' },
  { h: 'つ', k: 'ツ', r: 'tsu', hint: 'Dibaca "tsu" dengan lidah di belakang gigi.' },
  { h: 'て', k: 'テ', r: 'te', hint: 'Konsonan t + e.' },
  { h: 'と', k: 'ト', r: 'to', hint: 'Konsonan t + o.' },

  { h: 'な', k: 'ナ', r: 'na', hint: 'Konsonan n + a.' },
  { h: 'に', k: 'ニ', r: 'ni', hint: 'Konsonan n + i.' },
  { h: 'ぬ', k: 'ヌ', r: 'nu', hint: 'Konsonan n + u.' },
  { h: 'ね', k: 'ネ', r: 'ne', hint: 'Konsonan n + e.' },
  { h: 'の', k: 'ノ', r: 'no', hint: 'Konsonan n + o.' },

  { h: 'は', k: 'ハ', r: 'ha', hint: 'Dibaca "ha", namun sebagai partikel dibaca "wa".' },
  { h: 'ひ', k: 'ヒ', r: 'hi', hint: 'Konsonan h + i.' },
  { h: 'ふ', k: 'フ', r: 'fu', hint: 'Bunyi antara "hu" dan "fu" yang lembut.' },
  { h: 'へ', k: 'ヘ', r: 'he', hint: 'Dibaca "he", namun sebagai partikel dibaca "e".' },
  { h: 'ほ', k: 'ホ', r: 'ho', hint: 'Konsonan h + o.' },

  { h: 'ま', k: 'マ', r: 'ma', hint: 'Konsonan m + a.' },
  { h: 'み', k: 'ミ', r: 'mi', hint: 'Konsonan m + i.' },
  { h: 'む', k: 'ム', r: 'mu', hint: 'Konsonan m + u.' },
  { h: 'め', k: 'メ', r: 'me', hint: 'Konsonan m + e.' },
  { h: 'も', k: 'モ', r: 'mo', hint: 'Konsonan m + o.' },

  { h: 'や', k: 'ヤ', r: 'ya', hint: 'Konsonan y + a.' },
  null,
  { h: 'ゆ', k: 'ユ', r: 'yu', hint: 'Konsonan y + u.' },
  null,
  { h: 'よ', k: 'ヨ', r: 'yo', hint: 'Konsonan y + o.' },

  { h: 'ら', k: 'ラ', r: 'ra', hint: 'Bunyi "r" Jepang lembut, antara r dan l.' },
  { h: 'り', k: 'リ', r: 'ri', hint: 'Konsonan r + i lembut.' },
  { h: 'る', k: 'ル', r: 'ru', hint: 'Konsonan r + u lembut.' },
  { h: 'れ', k: 'レ', r: 're', hint: 'Konsonan r + e lembut.' },
  { h: 'ろ', k: 'ロ', r: 'ro', hint: 'Konsonan r + o lembut.' },

  { h: 'わ', k: 'ワ', r: 'wa', hint: 'Konsonan w + a.' },
  null,
  null,
  null,
  { h: 'を', k: 'ヲ', r: 'wo', hint: 'Partikel objek, umumnya dibaca "o".' },

  { h: 'ん', k: 'ン', r: 'n', hint: 'Satu-satunya konsonan berdiri sendiri ("n" / "ng").' }
];

export const VALID_AKSARA: AksaraItem[] = AKSARA_DATA.filter(
  (item): item is AksaraItem => item !== null
);
