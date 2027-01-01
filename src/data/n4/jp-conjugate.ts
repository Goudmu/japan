export type N4VerbClass = 'g1' | 'g2' | 'g3' | 'keigo';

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

const GODAN_E_ROW: Record<string, string> = {
  う: 'え',
  く: 'け',
  ぐ: 'げ',
  す: 'せ',
  つ: 'て',
  ぬ: 'ね',
  ぶ: 'べ',
  む: 'め',
  る: 'れ',
};

const GODAN_O_ROW: Record<string, string> = {
  う: 'おう',
  く: 'こう',
  ぐ: 'ごう',
  す: 'そう',
  つ: 'とう',
  ぬ: 'のう',
  ぶ: 'ぼう',
  む: 'もう',
  る: 'ろう',
};

export function verbClassFromSubId(subId: string): N4VerbClass {
  if (subId.startsWith('n4-verb-g2')) return 'g2';
  if (subId.startsWith('n4-verb-g3')) return 'g3';
  if (subId === 'n4-verb-keigo') return 'keigo';
  return 'g1';
}

/** Whether a verb is a standard action verb safe for general N4 conjugation templates */
export function isConjugatableVerb(w: string, subId: string): boolean {
  if (subId === 'n4-verb-keigo') return false;
  if (w.endsWith('だ')) return false;
  return true;
}

export function toMasuStem(w: string, cls: N4VerbClass): string {
  if (cls === 'g3' && w.endsWith('する')) return `${w.slice(0, -2)}し`;
  if (cls === 'g2' && w.endsWith('る')) return w.slice(0, -1);
  if (cls === 'keigo') {
    if (w === 'いらっしゃる') return 'いらっしゃい';
    if (w === 'おっしゃる') return 'おっしゃい';
    if (w === 'なさる') return 'なさい';
    if (w === 'くださる') return 'ください';
    if (w === 'ござる') return 'ござい';
    if (w.endsWith('する')) return `${w.slice(0, -2)}し`;
  }
  const last = w.slice(-1);
  return `${w.slice(0, -1)}${GODAN_I_ROW[last] ?? last}`;
}

export function toMasu(w: string, cls: N4VerbClass): string {
  return `${toMasuStem(w, cls)}ます`;
}

export function toTe(w: string, cls: N4VerbClass): string {
  if (cls === 'g3' && w.endsWith('する')) return `${w.slice(0, -2)}して`;
  if (cls === 'g2' && w.endsWith('る')) return `${w.slice(0, -1)}て`;
  const stem = w.slice(0, -1);
  const last = w.slice(-1);
  if (last === 'う' || last === 'つ' || last === 'る') return `${stem}って`;
  if (last === 'む' || last === 'ぶ' || last === 'ぬ') return `${stem}んで`;
  if (last === 'く') return `${stem}いて`;
  if (last === 'ぐ') return `${stem}いで`;
  if (last === 'す') return `${stem}して`;
  return `${w}て`;
}

export function toTa(w: string, cls: N4VerbClass): string {
  const te = toTe(w, cls);
  if (te.endsWith('で')) return `${te.slice(0, -1)}だ`;
  if (te.endsWith('て')) return `${te.slice(0, -1)}た`;
  return `${w}た`;
}

export function toNai(w: string, cls: N4VerbClass): string {
  if (cls === 'g3' && w.endsWith('する')) return `${w.slice(0, -2)}しない`;
  if (cls === 'g2' && w.endsWith('る')) return `${w.slice(0, -1)}ない`;
  const last = w.slice(-1);
  return `${w.slice(0, -1)}${GODAN_A_ROW[last] ?? last}ない`;
}

export function toBa(w: string, cls: N4VerbClass): string {
  if (cls === 'g3' && w.endsWith('する')) return `${w.slice(0, -2)}すれば`;
  if (cls === 'g2' && w.endsWith('る')) return `${w.slice(0, -1)}れば`;
  const last = w.slice(-1);
  return `${w.slice(0, -1)}${GODAN_E_ROW[last] ?? last}ば`;
}

export function toVolitional(w: string, cls: N4VerbClass): string {
  if (cls === 'g3' && w.endsWith('する')) return `${w.slice(0, -2)}しよう`;
  if (cls === 'g2' && w.endsWith('る')) return `${w.slice(0, -1)}よう`;
  const last = w.slice(-1);
  return `${w.slice(0, -1)}${GODAN_O_ROW[last] ?? last}`;
}

export function toPotential(w: string, cls: N4VerbClass): string {
  if (cls === 'g3' && w.endsWith('する')) return `${w.slice(0, -2)}できる`;
  if (cls === 'g2' && w.endsWith('る')) return `${w.slice(0, -1)}られる`;
  const last = w.slice(-1);
  return `${w.slice(0, -1)}${GODAN_E_ROW[last] ?? last}る`;
}

export function toTara(w: string, cls: N4VerbClass): string {
  return `${toTa(w, cls)}ら`;
}

export function toMashou(w: string, cls: N4VerbClass): string {
  return `${toMasuStem(w, cls)}ましょう`;
}

export function toMasenKa(w: string, cls: N4VerbClass): string {
  return `${toMasuStem(w, cls)}ませんか`;
}

export function toMasuPast(w: string, cls: N4VerbClass): string {
  return `${toMasuStem(w, cls)}ました`;
}

export function isNaAdjective(subId: string): boolean {
  return subId === 'n4-adj-na';
}

/** Predicate before と思います / と感じました / そうです (hearsay) */
export function adjPlain(w: string, isNa: boolean): string {
  return isNa ? `${w}だ` : w;
}

/** Modifier before a noun or ので / のに */
export function adjMod(w: string, isNa: boolean): string {
  return isNa ? `${w}な` : w;
}

/** て-form of adjective (きれいで / 美しくて) */
export function adjTe(w: string, isNa: boolean): string {
  if (isNa) return `${w}で`;
  if (w.endsWith('い')) return `${w.slice(0, -1)}くて`;
  return `${w}で`;
}

/** Adverbial / before なる (安全に / 美しく) */
export function adjAdv(w: string, isNa: boolean): string {
  if (isNa) return `${w}に`;
  if (w.endsWith('い')) return `${w.slice(0, -1)}く`;
  return `${w}に`;
}

const IRREGULAR_SUGIRU_ADJS = new Set([
  'いっぱい',
  'まあまあ',
  'だめ',
  '仕方がない',
  '久しぶり',
  '反対',
  '楽しみ',
]);

export function canTakeSugiru(w: string): boolean {
  return !IRREGULAR_SUGIRU_ADJS.has(w);
}

/** Stem before すぎる (複雑すぎ / 硬すぎ) */
export function adjStem(w: string, isNa: boolean): string {
  if (IRREGULAR_SUGIRU_ADJS.has(w)) return '大変';
  if (isNa) return w;
  if (w.endsWith('い')) return w.slice(0, -1);
  return w;
}

/** Polite past form (快適でした / 美しかったです) */
export function adjPastPolite(w: string, isNa: boolean): string {
  if (isNa) return `${w}でした`;
  if (w.endsWith('い')) return `${w.slice(0, -1)}かったです`;
  return `${w}でした`;
}

/** Polite present form (快適です / 美しいです) */
export function adjPolite(w: string): string {
  return `${w}です`;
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
 * Generates 3 plausible phonetic near-miss hiragana reading distractors for a given reading.
 */
export function buildReadingDistractors(
  reading: string,
  fallbackReadings: string[],
  seed: number
): [string, string, string] {
  const target = cleanPrimaryReading(reading);
  const candidates = new Set<string>();

  // 1. Dakuten/handakuten swap on any character
  for (let i = 0; i < target.length; i++) {
    const ch = target[i];
    const swapped = SWAP_MAP.get(ch);
    if (swapped) {
      const cand = target.slice(0, i) + swapped + target.slice(i + 1);
      if (cand !== target) candidates.add(cand);
    }
  }

  // 2. Long vowel shorten/lengthen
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

  // 3. Vowel shift on first or second kana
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

  // 4. Fallback from other unit readings
  for (const fb of fallbackReadings) {
    const clean = cleanPrimaryReading(fb);
    if (clean && clean !== target) candidates.add(clean);
  }

  const arr = [...candidates];
  // Deterministic pick of 3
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
