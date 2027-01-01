export type N5VerbClass = 'g1' | 'g2' | 'g3' | 'kuru';

const GODAN_I_ROW: Record<string, string> = {
  う: 'い',
  く: 'き',
  ぐ: 'ぎ',
  す: 'し',
  つ: 'ち',
  ぬ: 'に',
  ぶ: 'び',
  む: 'み',
  る: 'り',
};

const GODAN_A_ROW: Record<string, string> = {
  う: 'わ',
  く: 'か',
  ぐ: 'が',
  す: 'さ',
  つ: 'た',
  ぬ: 'な',
  ぶ: 'ば',
  む: 'ま',
  る: 'ら',
};

/**
 * Exact set of JLPT N5 Ichidan (Group 2) verbs in src/data/vocab.ts.
 * Note: Godan -ru verbs like 帰る, 入る, 走る, 切る, 知る, かぶる, 作る, 登る, 乗る, 曲がる, 渡る, 止まる, 分かる, 売る, 取る, 送る, ある, なる, 始まる, 終わる, 降る, 曇る, 困る, 太る are NOT in this set.
 */
const N5_ICHIDAN_VERBS = new Set([
  '食べる',
  '寝る',
  '起きる',
  '浴びる',
  '開ける',
  '閉める',
  'つける',
  '着る',
  'かける',
  '出る',
  '出かける',
  '降りる',
  '見る',
  '教える',
  '覚える',
  '忘れる',
  '答える',
  '借りる',
  'あげる',
  'くれる',
  '見つける',
  '壊れる',
  '生まれる',
  'いる',
  'できる',
  '晴れる',
  '疲れる',
  '痩せる',
]);

/**
 * Non-action / weather / state / existential verbs excluded from generic personal-action N5 templates
 * (they still appear in Vocab drills, Furigana, and hand-crafted seed questions).
 */
const NON_ACTION_VERBS = new Set([
  'ある',
  'いる',
  'なる',
  'できる',
  '始まる',
  '終わる',
  '降る',
  '吹く',
  '咲く',
  '晴れる',
  '曇る',
  '困る',
  '疲れる',
  '太る',
  '痩せる',
  '壊れる',
  '生まれる',
  '死ぬ',
  'くれる',
  '分かる',
  '知る',
]);

/**
 * Adjectives that are awkward in generic evaluative templates like "この〜はとても___です".
 * They still appear in Vocab drills, Furigana, and unit vocabulary previews.
 */
const NON_EVALUATIVE_ADJS = new Set([
  '欲しい',
  '嫌い',
  '嫌',
  '好き',
  '大好き',
  '痛い',
  '眠い',
  'いろいろ',
  '真っ直ぐ',
  '赤い',
  '青い',
  '白い',
  '黒い',
  '黄色い',
  '茶色い',
  '丸い',
]);

export function verbClassForN5(w: string): N5VerbClass {
  const clean = cleanPrimaryWord(w);
  if (clean === '来る') return 'kuru';
  if (clean === 'する' || clean.endsWith('する')) return 'g3';
  if (N5_ICHIDAN_VERBS.has(clean)) return 'g2';
  return 'g1';
}

export function isActionVerbN5(w: string): boolean {
  const clean = cleanPrimaryWord(w);
  return !NON_ACTION_VERBS.has(clean);
}

export function isEvaluativeAdjN5(w: string): boolean {
  const clean = cleanPrimaryWord(w);
  return !NON_EVALUATIVE_ADJS.has(clean);
}

export function toMasuStem(w: string, cls: N5VerbClass): string {
  const clean = cleanPrimaryWord(w);
  if (cls === 'kuru') return '来';
  if (cls === 'g3' && clean.endsWith('する')) return `${clean.slice(0, -2)}し`;
  if (cls === 'g2' && clean.endsWith('る')) return clean.slice(0, -1);
  const last = clean.slice(-1);
  return `${clean.slice(0, -1)}${GODAN_I_ROW[last] ?? last}`;
}

export function toMasu(w: string, cls: N5VerbClass): string {
  return `${toMasuStem(w, cls)}ます`;
}

export function toMasen(w: string, cls: N5VerbClass): string {
  return `${toMasuStem(w, cls)}ません`;
}

export function toMasuPast(w: string, cls: N5VerbClass): string {
  return `${toMasuStem(w, cls)}ました`;
}

export function toMashou(w: string, cls: N5VerbClass): string {
  return `${toMasuStem(w, cls)}ましょう`;
}

export function toMasenKa(w: string, cls: N5VerbClass): string {
  return `${toMasuStem(w, cls)}ませんか`;
}

export function toTai(w: string, cls: N5VerbClass): string {
  return `${toMasuStem(w, cls)}たい`;
}

export function toTe(w: string, cls: N5VerbClass): string {
  const clean = cleanPrimaryWord(w);
  if (cls === 'kuru') return '来て';
  if (clean === '行く') return '行って';
  if (cls === 'g3' && clean.endsWith('する')) return `${clean.slice(0, -2)}して`;
  if (cls === 'g2' && clean.endsWith('る')) return `${clean.slice(0, -1)}て`;
  const stem = clean.slice(0, -1);
  const last = clean.slice(-1);
  if (last === 'う' || last === 'つ' || last === 'る') return `${stem}って`;
  if (last === 'む' || last === 'ぶ' || last === 'ぬ') return `${stem}んで`;
  if (last === 'く') return `${stem}いて`;
  if (last === 'ぐ') return `${stem}いで`;
  if (last === 'す') return `${stem}して`;
  return `${clean}て`;
}

export function toTa(w: string, cls: N5VerbClass): string {
  const te = toTe(w, cls);
  if (te.endsWith('で')) return `${te.slice(0, -1)}だ`;
  if (te.endsWith('て')) return `${te.slice(0, -1)}た`;
  return `${cleanPrimaryWord(w)}た`;
}

export function toTari(w: string, cls: N5VerbClass): string {
  return `${toTa(w, cls)}り`;
}

export function toNai(w: string, cls: N5VerbClass): string {
  const clean = cleanPrimaryWord(w);
  if (clean === 'ある') return 'ない';
  if (cls === 'kuru') return '来ない';
  if (cls === 'g3' && clean.endsWith('する')) return `${clean.slice(0, -2)}しない`;
  if (cls === 'g2' && clean.endsWith('る')) return `${clean.slice(0, -1)}ない`;
  const last = clean.slice(-1);
  return `${clean.slice(0, -1)}${GODAN_A_ROW[last] ?? last}ない`;
}

export function toNakereba(w: string, cls: N5VerbClass): string {
  const nai = toNai(w, cls);
  return `${nai.slice(0, -1)}ければなりません`;
}

export function toNakuteMoIi(w: string, cls: N5VerbClass): string {
  const nai = toNai(w, cls);
  return `${nai.slice(0, -1)}くてもいいです`;
}

export function isNaAdjective(subId: string): boolean {
  return subId === 'adj-na';
}

export function adjPolite(w: string): string {
  return `${cleanPrimaryWord(w)}です`;
}

export function adjPlain(w: string, isNa: boolean): string {
  const clean = cleanPrimaryWord(w);
  return isNa ? `${clean}だ` : clean;
}

export function adjMod(w: string, isNa: boolean): string {
  const clean = cleanPrimaryWord(w);
  return isNa ? `${clean}な` : clean;
}

export function adjTe(w: string, isNa: boolean): string {
  const clean = cleanPrimaryWord(w);
  if (clean === 'いい') return 'よくて';
  if (isNa) return `${clean}で`;
  if (clean.endsWith('い')) return `${clean.slice(0, -1)}くて`;
  return `${clean}で`;
}

export function adjAdv(w: string, isNa: boolean): string {
  const clean = cleanPrimaryWord(w);
  if (clean === 'いい') return 'よく';
  if (isNa) return `${clean}に`;
  if (clean.endsWith('い')) return `${clean.slice(0, -1)}く`;
  return `${clean}に`;
}

export function adjPastPolite(w: string, isNa: boolean): string {
  const clean = cleanPrimaryWord(w);
  if (clean === 'いい') return 'よかったです';
  if (isNa) return `${clean}でした`;
  if (clean.endsWith('い')) return `${clean.slice(0, -1)}かったです`;
  return `${clean}でした`;
}

export function adjNegPolite(w: string, isNa: boolean): string {
  const clean = cleanPrimaryWord(w);
  if (clean === 'いい') return 'よくないです';
  if (isNa) return `${clean}じゃありません`;
  if (clean.endsWith('い')) return `${clean.slice(0, -1)}くないです`;
  return `${clean}じゃありません`;
}

export function cleanPrimaryWord(w: string): string {
  const idx = w.indexOf(' / ');
  return idx >= 0 ? w.slice(0, idx).trim() : w.trim();
}

export function cleanPrimaryReading(r: string): string {
  const idx = r.indexOf(' / ');
  return idx >= 0 ? r.slice(0, idx).trim() : r.trim();
}

export function cleanPrimaryMeaning(m: string): string {
  const first = m.split(',')[0]?.trim() || m.trim();
  return first;
}

const DAKUTEN_SWAPS: Array<[string, string]> = [
  ['か', 'が'], ['き', 'ぎ'], ['く', 'ぐ'], ['け', 'げ'], ['こ', 'ご'],
  ['さ', 'ざ'], ['し', 'じ'], ['す', 'ず'], ['せ', 'ぜ'], ['そ', 'ぞ'],
  ['た', 'だ'], ['ち', 'ぢ'], ['つ', 'づ'], ['て', 'で'], ['と', 'ど'],
  ['は', 'ば'], ['ひ', 'び'], ['ふ', 'ぶ'], ['へ', 'べ'], ['ほ', 'ぼ'],
  ['ぱ', 'ば'], ['ぴ', 'び'], ['ぷ', 'ぶ'], ['ぺ', 'べ'], ['ぽ', 'ぼ'],
];

const SWAP_MAP = new Map<string, string>();
for (const [a, b] of DAKUTEN_SWAPS) {
  SWAP_MAP.set(a, b);
  if (!SWAP_MAP.has(b)) SWAP_MAP.set(b, a);
}

/**
 * Generates 3 plausible phonetic near-miss hiragana reading distractors for a given N5 reading.
 */
export function buildReadingDistractors(
  reading: string,
  fallbackReadings: string[],
  seed: number
): [string, string, string] {
  const target = cleanPrimaryReading(reading);
  const candidates = new Set<string>();

  for (let i = 0; i < target.length; i++) {
    const ch = target[i];
    const swapped = SWAP_MAP.get(ch);
    if (swapped) {
      const cand = target.slice(0, i) + swapped + target.slice(i + 1);
      if (cand !== target) candidates.add(cand);
    }
  }

  if (target.includes('う')) {
    const c = target.replace('う', '');
    if (c.length >= 2 && c !== target) candidates.add(c);
  }
  if (target.includes('い') && target.length >= 3) {
    const c = target.replace('い', '');
    if (c.length >= 2 && c !== target) candidates.add(c);
  }
  if (target.includes('っ')) {
    const c = target.replace('っ', '');
    if (c.length >= 2 && c !== target) candidates.add(c);
  }
  if (target.includes('ゅ')) {
    candidates.add(target.replace('ゅ', 'ゆ'));
  }
  if (target.includes('ょ')) {
    candidates.add(target.replace('ょ', 'よ'));
  }
  if (target.includes('ゃ')) {
    candidates.add(target.replace('ゃ', 'や'));
  }

  const vowelShifts: Record<string, string> = {
    あ: 'お', い: 'え', う: 'お', え: 'い', お: 'あ',
    か: 'こ', き: 'け', く: 'こ', け: 'き', こ: 'か',
    さ: 'そ', し: 'せ', す: 'そ', せ: 'し', そ: 'さ',
    た: 'と', ち: 'て', つ: 'と', て: 'ち', と: 'た',
    な: 'の', に: 'ね', ぬ: 'の', ね: 'に', の: 'な',
    ま: 'も', み: 'め', む: 'も', め: 'み', も: 'ま',
    ら: 'ろ', り: 'れ', る: 'ろ', れ: 'り', ろ: 'ら',
  };
  for (let i = 0; i < Math.min(3, target.length); i++) {
    const alt = vowelShifts[target[i]];
    if (alt) {
      const cand = target.slice(0, i) + alt + target.slice(i + 1);
      if (cand !== target) candidates.add(cand);
    }
  }

  for (const fb of fallbackReadings) {
    const clean = cleanPrimaryReading(fb);
    if (clean && clean !== target) candidates.add(clean);
  }

  const arr = [...candidates];
  const picked: string[] = [];
  let s = seed || 17;
  while (picked.length < 3 && arr.length > 0) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const idx = s % arr.length;
    picked.push(arr.splice(idx, 1)[0]);
  }
  while (picked.length < 3) {
    picked.push(`${target}ん`.slice(0, target.length + 1) + String(picked.length));
  }
  return [picked[0], picked[1], picked[2]];
}
