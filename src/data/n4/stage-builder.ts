import type { N4VocabThemeResolved } from './vocab-themes';
import type { N4UnitQuizContent } from './quiz-content-1';
import { N4_UNIT_STAGE_META, type N4UnitStageMeta } from './stage-meta';
import {
  buildReadingDistractors,
  cleanPrimaryMeaning,
  cleanPrimaryReading,
  cleanPrimaryWord,
  isConjugatableVerb,
  toBa,
  toMasu,
  toMasuStem,
  toNai,
  toTa,
  toTe,
  toVolitional,
  verbClassFromSubId,
} from './jp-conjugate';
import {
  getN4SubId,
  hashSeed,
  pickAt,
  shufflePairOptions,
  shuffleWithAnswer,
  stageDifficulty,
  uniqueWords,
} from './stage-utils';
import { buildDialogsForStage } from './stage-dialogs';
import { buildReadingsForStage } from './stage-readings';
import { buildImagesForStage } from './stage-images';
import type {
  QuizArrangeTuple,
  QuizChoiceTuple,
  QuizListeningRaw,
  QuizStage,
  QuizTopicVocabRef,
} from '@/data/quiz';

const KANJI_RE = /[\u4e00-\u9faf\u3005]/;

/**
 * Partition all vocab of a unit into 10 balanced stages (round-robin by POS so every stage
 * mixes Kata Kerja + Kata Benda + Kata Sifat).
 */
export function partitionUnitVocabInto10(
  vocabItems: QuizTopicVocabRef[]
): QuizTopicVocabRef[][] {
  const buckets: QuizTopicVocabRef[][] = Array.from({ length: 10 }, () => []);
  const verbs = vocabItems.filter((v) => v.pos === 'verb');
  const nouns = vocabItems.filter((v) => v.pos === 'noun');
  const adjs = vocabItems.filter((v) => v.pos === 'adj');

  verbs.forEach((v, i) => buckets[i % 10].push(v));
  nouns.forEach((n, i) => buckets[(i + 3) % 10].push(n));
  adjs.forEach((a, i) => buckets[(i + 7) % 10].push(a));

  return buckets;
}

function buildFuriganaForStage(
  theme: N4VocabThemeResolved,
  stageVocab: QuizTopicVocabRef[],
  stageNum: number,
  seedContent: QuizChoiceTuple[],
  meta: N4UnitStageMeta
): QuizChoiceTuple[] {
  const out: QuizChoiceTuple[] = [];
  const level = stageDifficulty(stageNum);

  if (stageNum === 1 && seedContent.length > 0) {
    out.push(...seedContent.slice(0, 2));
  } else if (stageNum === 2 && seedContent.length > 2) {
    out.push(...seedContent.slice(2, 4));
  }

  const allKanjiInUnit = theme.vocabItems.filter(
    (v) => KANJI_RE.test(v.w) && Boolean(v.r)
  );
  const stageKanji = stageVocab.filter(
    (v) => KANJI_RE.test(v.w) && Boolean(v.r)
  );
  const candidates = [
    ...stageKanji,
    ...allKanjiInUnit.filter((u) => !stageKanji.some((s) => s.w === u.w)),
  ];
  const allReadings = allKanjiInUnit.map((v) => v.r);

  let cursor = (stageNum - 1) * 3;
  const usedWords = new Set<string>();
  while (out.length < 3 && candidates.length > 0) {
    const item = pickAt(candidates, cursor++);
    if (usedWords.has(item.w) && usedWords.size < candidates.length) continue;
    usedWords.add(item.w);

    const w = cleanPrimaryWord(item.w);
    const r = cleanPrimaryReading(item.r);
    const m = cleanPrimaryMeaning(item.m);
    const subId = getN4SubId(item.w);
    const seed = hashSeed(`${theme.id}-s${stageNum}-f-${w}-${out.length}`);

    const dist = buildReadingDistractors(r, allReadings, seed);
    const { options, answerIdx } = shuffleWithAnswer(r, dist, seed ^ 0x51a);

    let promptHtml: string;
    let fullJp: string;
    let artiId: string;

    if (item.pos === 'noun') {
      promptHtml = `${meta.actorJp}は <u>${w}</u>に ついて 話して います。`;
      fullJp = `${meta.actorJp}は${w}について話しています。`;
      artiId = `${meta.actorId} sedang berbicara tentang ${m.toLowerCase()}.`;
    } else if (item.pos === 'adj') {
      const isNa = subId === 'n4-adj-na';
      promptHtml = isNa
        ? `これは とても <u>${w}</u>だと 思います。`
        : `この 様子は とても <u>${w}</u>です。`;
      fullJp = isNa
        ? `これはとても${w}だと思います。`
        : `この様子はとても${w}です。`;
      artiId = `Menurut saya ini sangat ${m.toLowerCase()}.`;
    } else {
      promptHtml = `あした <u>${w}</u> 予定です。`;
      fullJp = `あした${w}予定です。`;
      artiId = `Besok dijadwalkan untuk ${m.toLowerCase()}.`;
    }

    out.push([
      promptHtml,
      options,
      answerIdx,
      fullJp,
      artiId,
      `Kosakata ${w} dibaca ${r} (${m}).`,
      level,
    ]);
  }

  return out;
}

function buildGrammarForStage(
  theme: N4VocabThemeResolved,
  stageVocab: QuizTopicVocabRef[],
  stageNum: number,
  seedContent: QuizChoiceTuple[],
  meta: N4UnitStageMeta
): QuizChoiceTuple[] {
  const out: QuizChoiceTuple[] = [];
  const level = stageDifficulty(stageNum);

  if (stageNum === 1 && seedContent.length > 0) {
    out.push(seedContent[0]);
  } else if (stageNum === 2 && seedContent.length > 1) {
    out.push(seedContent[1]);
  } else if (stageNum === 3 && seedContent.length > 2) {
    out.push(seedContent[2]);
  }

  const stageVerbs = stageVocab.filter(
    (v) => v.pos === 'verb' && isConjugatableVerb(v.w, getN4SubId(v.w))
  );
  const unitVerbs = theme.vocabItems.filter(
    (v) => v.pos === 'verb' && isConjugatableVerb(v.w, getN4SubId(v.w))
  );
  const verbPool = stageVerbs.length > 0 ? stageVerbs : unitVerbs;

  const stageNouns = stageVocab.filter((v) => v.pos === 'noun');
  const unitNouns = theme.vocabItems.filter((v) => v.pos === 'noun');
  const nounPool = stageNouns.length > 0 ? stageNouns : unitNouns;

  const stageAdjs = stageVocab.filter((v) => v.pos === 'adj');
  const unitAdjs = theme.vocabItems.filter((v) => v.pos === 'adj');
  const adjPool = stageAdjs.length > 0 ? stageAdjs : unitAdjs;

  let slot = 0;
  while (out.length < 3) {
    const patternIdx = ((stageNum - 1) * 3 + slot) % 9;
    const vItem = pickAt(verbPool, stageNum + slot);
    const nItem = pickAt(nounPool, stageNum + slot);
    const aItem = pickAt(adjPool, stageNum + slot);
    const vW = cleanPrimaryWord(vItem.w);
    const vM = cleanPrimaryMeaning(vItem.m).toLowerCase();
    const vCls = verbClassFromSubId(getN4SubId(vItem.w));
    const nW = cleanPrimaryWord(nItem.w);
    const nM = cleanPrimaryMeaning(nItem.m).toLowerCase();
    const aW = cleanPrimaryWord(aItem.w);
    const aM = cleanPrimaryMeaning(aItem.m).toLowerCase();
    const aIsNa = getN4SubId(aItem.w) === 'n4-adj-na';
    const seed = hashSeed(`${theme.id}-s${stageNum}-g-${slot}-${patternIdx}`);

    let promptHtml: string;
    let correct: string;
    let distractors: [string, string, string];
    let fullJp: string;
    let artiId: string;
    let exp: string;

    switch (patternIdx) {
      case 0: {
        const te = toTe(vW, vCls);
        promptHtml = `来る 前に、きちんと ${te} ＿＿＿。`;
        correct = 'おきます';
        distractors = ['しまいます', 'みます', 'あります'];
        fullJp = `来る前に、きちんと${te}おきます。`;
        artiId = `Sebelum datang, saya ${vM} terlebih dahulu dengan rapi.`;
        exp = `Pola ～ておく menyatakan persiapan sebelumnya (${te}おきます).`;
        break;
      }
      case 1: {
        const ta = toTa(vW, vCls);
        promptHtml = `早めに ＿＿＿ ほうが いいですよ。`;
        correct = ta;
        distractors = [vW, toTe(vW, vCls), toMasu(vW, vCls)];
        fullJp = `早めに${ta}ほうがいいですよ。`;
        artiId = `Sebaiknya lebih cepat ${vM} ya.`;
        exp = `Saran positif JLPT N4 memakai bentuk lampau [V-た] + ほうがいい (${ta}ほうがいい).`;
        break;
      }
      case 2: {
        const ba = toBa(vW, vCls);
        promptHtml = `毎日 ＿＿＿、きっと 上手に なります。`;
        correct = ba;
        distractors = [toTe(vW, vCls), toMasu(vW, vCls), toVolitional(vW, vCls)];
        fullJp = `毎日${ba}、きっと上手になります。`;
        artiId = `Jika ${vM} setiap hari, pasti akan menjadi mahir.`;
        exp = `Bentuk syarat ～ば dari ${vW} adalah ${ba}.`;
        break;
      }
      case 3: {
        const vol = toVolitional(vW, vCls);
        promptHtml = `今週末、${meta.locationJp}で ＿＿＿ と 思って います。`;
        correct = vol;
        distractors = [toTe(vW, vCls), toTa(vW, vCls), toMasu(vW, vCls)];
        fullJp = `今週末、${meta.locationJp}で${vol}と思っています。`;
        artiId = `Akhir pekan ini saya berniat ${vM} di ${meta.locationId}.`;
        exp = `Pola niat memakai bentuk ajakan/volitional (${vol}) + と思っています.`;
        break;
      }
      case 4: {
        const stem = toMasuStem(vW, vCls);
        promptHtml = `この 方法は とても ${stem}＿＿＿ です。`;
        correct = 'やすい';
        distractors = ['すぎる', 'らしい', 'みたい'];
        fullJp = `この方法はとても${stem}やすいです。`;
        artiId = `Cara ini sangat mudah untuk ${vM}.`;
        exp = `Akar bentuk ます (${stem}) + やすい menyatakan "mudah dilakukan".`;
        break;
      }
      case 5: {
        promptHtml = `${meta.actorJp}は ${nW}を 買う ＿＿＿ に しました。`;
        correct = 'こと';
        distractors = ['もの', 'ところ', 'はず'];
        fullJp = `${meta.actorJp}は${nW}を買うことにしました。`;
        artiId = `${meta.actorId} memutuskan untuk membeli ${nM}.`;
        exp = `Pola keputusan pribadi adalah [V-kamus] + ことにする.`;
        break;
      }
      case 6: {
        const nai = toNai(vW, vCls);
        promptHtml = `忘れない ように、メモを 見て ＿＿＿ ように します。`;
        correct = vW;
        distractors = [toTe(vW, vCls), toMasu(vW, vCls), `${nai}て`];
        fullJp = `忘れないように、メモを見て${vW}ようにします。`;
        artiId = `Agar tidak lupa, saya berusaha melihat catatan dan ${vM}.`;
        exp = `Pola upaya/kebiasaan memakai [V-kamus] + ようにする.`;
        break;
      }
      case 7: {
        promptHtml = aIsNa
          ? `この ${nW}は ＿＿＿ ので、人気が あります。`
          : `この ${nW}は とても ＿＿＿ ので、おすすめ です。`;
        correct = aIsNa ? `${aW}な` : aW;
        distractors = aIsNa
          ? [`${aW}だ`, `${aW}に`, `${aW}の`]
          : [`${aW}な`, `${aW}に`, `${aW}だ`];
        fullJp = aIsNa
          ? `この${nW}は${aW}なので、人気があります。`
          : `この${nW}はとても${aW}ので、おすすめです。`;
        artiId = `Karena ${nM} ini ${aM}, sangat direkomendasikan/populer.`;
        exp = aIsNa
          ? `Kata sifat な (${aW}) sebelum ので harus memakai な (${aW}なので).`
          : `Kata sifat い (${aW}) langsung menyambung ke ので (${aW}ので).`;
        break;
      }
      default: {
        promptHtml = `${meta.locationJp}に ${nW}が ある ＿＿＿。確認しましょう。`;
        correct = 'かもしれません';
        distractors = ['つもりです', '予定です', 'ながら'];
        fullJp = `${meta.locationJp}に${nW}があるかもしれません。確認しましょう。`;
        artiId = `Di ${meta.locationId} mungkin ada ${nM}. Ayo kita cek.`;
        exp = `～かもしれません menyatakan kemungkinan ("mungkin ...").`;
        break;
      }
    }

    const { options, answerIdx } = shuffleWithAnswer(
      correct,
      distractors,
      seed ^ 0x33b
    );
    out.push([promptHtml, options, answerIdx, fullJp, artiId, exp, level]);
    slot++;
  }

  return out;
}

function buildArrangeForStage(
  theme: N4VocabThemeResolved,
  stageVocab: QuizTopicVocabRef[],
  stageNum: number,
  seedContent: QuizArrangeTuple[],
  meta: N4UnitStageMeta
): QuizArrangeTuple[] {
  const out: QuizArrangeTuple[] = [];
  const level = stageDifficulty(stageNum);

  if (stageNum === 1 && seedContent.length > 0) {
    out.push(seedContent[0]);
  } else if (stageNum === 2 && seedContent.length > 1) {
    out.push(seedContent[1]);
  }

  const stageVerbs = stageVocab.filter(
    (v) => v.pos === 'verb' && isConjugatableVerb(v.w, getN4SubId(v.w))
  );
  const unitVerbs = theme.vocabItems.filter(
    (v) => v.pos === 'verb' && isConjugatableVerb(v.w, getN4SubId(v.w))
  );
  const verbPool = stageVerbs.length > 0 ? stageVerbs : unitVerbs;

  const stageNouns = stageVocab.filter((v) => v.pos === 'noun');
  const unitNouns = theme.vocabItems.filter((v) => v.pos === 'noun');
  const nounPool = stageNouns.length > 0 ? stageNouns : unitNouns;

  const stageAdjs = stageVocab.filter((v) => v.pos === 'adj');
  const unitAdjs = theme.vocabItems.filter((v) => v.pos === 'adj');
  const adjPool = stageAdjs.length > 0 ? stageAdjs : unitAdjs;

  let slot = 0;
  while (out.length < 3) {
    const templateIdx = (stageNum + slot) % 5;
    const vItem = pickAt(verbPool, stageNum * 2 + slot);
    const nItem = pickAt(nounPool, stageNum * 2 + slot);
    const aItem = pickAt(adjPool, stageNum + slot);

    const vW = cleanPrimaryWord(vItem.w);
    const vM = cleanPrimaryMeaning(vItem.m).toLowerCase();
    const vCls = verbClassFromSubId(getN4SubId(vItem.w));
    const nW = cleanPrimaryWord(nItem.w);
    const nM = cleanPrimaryMeaning(nItem.m).toLowerCase();
    const aW = cleanPrimaryWord(aItem.w);
    const aM = cleanPrimaryMeaning(aItem.m).toLowerCase();

    if (templateIdx === 0) {
      out.push([
        `${meta.actorId} dijadwalkan untuk ${vM} besok.`,
        [`${meta.actorJp}は`, '明日', vW, '予定です。'],
        `Pola jadwal N4: [Subjek]は + 明日 + [V-kamus: ${vW}] + 予定です.`,
        level,
      ]);
    } else if (templateIdx === 1) {
      const te = toTe(vW, vCls);
      out.push([
        `Saya ${vM} terlebih dahulu sebelum pergi ke ${meta.locationId}.`,
        [`${meta.locationJp}へ`, '行く前に、', te, 'おきます。'],
        `Pola persiapan: [V-kamus]前に + [V-て: ${te}] + おきます.`,
        level,
      ]);
    } else if (templateIdx === 2) {
      out.push([
        `${nM.charAt(0).toUpperCase() + nM.slice(1)} di ${meta.locationId} sangat ${aM}.`,
        [`${meta.locationJp}の`, `${nW}は`, 'とても', `${aW}です。`],
        `Struktur topik: [${meta.locationJp}の${nW}は] + とても + [${aW}です].`,
        level,
      ]);
    } else if (templateIdx === 3) {
      const ta = toTa(vW, vCls);
      out.push([
        `Sebaiknya segera ${vM} ya.`,
        ['早めに', ta, 'ほうが', 'いいですよ。'],
        `Pola saran: 早めに + [V-た: ${ta}] + ほうがいいですよ.`,
        level,
      ]);
    } else {
      out.push([
        `${meta.actorId} berkata bahwa ${nM} itu penting.`,
        [`${meta.actorJp}は`, `その${nW}が`, '大事だと', '言いました。'],
        `Kutipan tidak langsung memakai bentuk biasa + と + 言いました.`,
        level,
      ]);
    }
    slot++;
  }

  return out;
}

function buildListeningForStage(
  theme: N4VocabThemeResolved,
  stageVocab: QuizTopicVocabRef[],
  stageNum: number,
  meta: N4UnitStageMeta
): QuizListeningRaw[] {
  const out: QuizListeningRaw[] = [];
  const level = stageDifficulty(stageNum);

  const stageNouns = uniqueWords(
    [
      ...stageVocab.filter((v) => v.pos === 'noun'),
      ...theme.vocabItems.filter((v) => v.pos === 'noun'),
    ],
    6,
    stageNum * 2
  );
  const stageVerbs = uniqueWords(
    [
      ...stageVocab.filter(
        (v) => v.pos === 'verb' && isConjugatableVerb(v.w, getN4SubId(v.w))
      ),
      ...theme.vocabItems.filter(
        (v) => v.pos === 'verb' && isConjugatableVerb(v.w, getN4SubId(v.w))
      ),
    ],
    6,
    stageNum * 2
  );
  const stageAdjs = uniqueWords(
    [
      ...stageVocab.filter((v) => v.pos === 'adj'),
      ...theme.vocabItems.filter((v) => v.pos === 'adj'),
    ],
    4,
    stageNum
  );

  const stageTitle = meta.stageTitles[stageNum - 1];
  const slotsTime = [
    { jp: '三時', id: 'pukul 3' },
    { jp: '五時半', id: 'pukul 5.30' },
    { jp: '明日の朝九時', id: 'besok pagi pukul 9' },
  ];

  for (let slot = 0; slot < 3; slot++) {
    const n1 = pickAt(stageNouns, slot);
    const n2 = pickAt(stageNouns, slot + 1);
    const n3 = pickAt(stageNouns, slot + 2);
    const n4 = pickAt(stageNouns, slot + 3);
    const v1 = pickAt(stageVerbs, slot);
    const a1 = pickAt(stageAdjs, slot);

    const n1W = cleanPrimaryWord(n1.w);
    const n1M = cleanPrimaryMeaning(n1.m).toLowerCase();
    const n2W = cleanPrimaryWord(n2.w);
    const n2M = cleanPrimaryMeaning(n2.m).toLowerCase();
    const n3W = cleanPrimaryWord(n3.w);
    const n3M = cleanPrimaryMeaning(n3.m).toLowerCase();
    const n4W = cleanPrimaryWord(n4.w);
    const n4M = cleanPrimaryMeaning(n4.m).toLowerCase();

    const v1W = cleanPrimaryWord(v1.w);
    const v1M = cleanPrimaryMeaning(v1.m).toLowerCase();
    const v1Cls = verbClassFromSubId(getN4SubId(v1.w));
    const v1Te = toTe(v1W, v1Cls);
    const v1Masu = toMasu(v1W, v1Cls);

    const a1W = cleanPrimaryWord(a1.w);
    const a1M = cleanPrimaryMeaning(a1.m).toLowerCase();

    const t = slotsTime[(stageNum + slot) % slotsTime.length];
    const seed = hashSeed(`${theme.id}-s${stageNum}-lv4-${slot}`);

    if (slot === 0) {
      const shuffled = shufflePairOptions(
        `${n1W}を準備して${v1Masu}`,
        `Menyiapkan ${n1M} lalu ${v1M}`,
        [
          `${n2W}を買いに行きます`,
          `${n3W}を友達に返します`,
          `${n4W}を家に置いてきます`,
        ],
        [
          `Pergi membeli ${n2M}`,
          `Mengembalikan ${n3M} ke teman`,
          `Meninggalkan ${n4M} di rumah`,
        ],
        seed
      );
      out.push({
        title: `${stageTitle} — Rencana (${slot + 1})`,
        situation: `${meta.actorId} dan ${meta.partnerId} berbicara di ${meta.locationId} tentang persiapan ${n1M}.`,
        lines: [
          {
            speaker: 'A',
            jp: `ねえ、${meta.locationJp}のことで相談があるんだけど、今いい？`,
            id: `Hei, ada hal yang ingin kudiskusikan soal ${meta.locationId}, apakah sekarang bisa?`,
          },
          {
            speaker: 'B',
            jp: `いいよ。${n2W}の件？それとも${n1W}のこと？`,
            id: `Boleh. Soal ${n2M}? Atau soal ${n1M}?`,
          },
          {
            speaker: 'A',
            jp: `${n1W}のほう。${t.jp}までに${n1W}を準備して${v1Masu}から、手伝ってくれる？`,
            id: `Yang soal ${n1M}. Sebelum ${t.id} aku akan menyiapkan ${n1M} lalu ${v1M}, maukah membantuku?`,
          },
          {
            speaker: 'B',
            jp: `もちろん！じゃあ、すぐ始めよう。`,
            id: `Tentu saja! Kalau begitu ayo langsung mulai.`,
          },
        ],
        questionJp: `Aさんは${t.jp}までに何をするつもりですか。`,
        questionId: `Apa yang berniat dilakukan A sebelum ${t.id}?`,
        options: shuffled.options,
        optionsId: shuffled.optionsId,
        answerIdx: shuffled.answerIdx,
        exp: `A mengatakan: ${t.jp}までに${n1W}を準備して${v1Masu} (menyiapkan ${n1M} lalu ${v1M}).`,
        level,
      });
    } else if (slot === 1) {
      const shuffled = shufflePairOptions(
        n2W,
        n2M,
        [n1W, n3W, n4W],
        [n1M, n3M, n4M],
        seed ^ 0x51
      );
      out.push({
        title: `${stageTitle} — Memilih Opsi (${slot + 1})`,
        situation: `Dua orang sedang membandingkan ${n1M} dan ${n2M} di ${meta.locationId}.`,
        lines: [
          {
            speaker: 'A',
            jp: `${n1W}と${n2W}と、どちらがいいと思いますか。`,
            id: `Antara ${n1M} dan ${n2M}, menurutmu mana yang lebih baik?`,
          },
          {
            speaker: 'B',
            jp: `${n1W}もいいですが、${n2W}のほうがずっと${a1W}と思いますよ。`,
            id: `${n1M} juga bagus, tapi menurutku ${n2M} jauh lebih ${a1M} lho.`,
          },
          {
            speaker: 'A',
            jp: `そうですね。じゃあ、今回は${n2W}に決めます。`,
            id: `Benar juga ya. Kalau begitu kali ini saya pilih ${n2M}.`,
          },
          {
            speaker: 'B',
            jp: `それが一番いいと思います。`,
            id: `Menurutku itu pilihan terbaik.`,
          },
        ],
        questionJp: `Aさんは結局どちらに決めましたか。`,
        questionId: `Pada akhirnya, mana yang dipilih oleh A?`,
        options: shuffled.options,
        optionsId: shuffled.optionsId,
        answerIdx: shuffled.answerIdx,
        exp: `Di baris ketiga A berkata: 今回は${n2W}に決めます (kali ini memutuskan pilih ${n2M}).`,
        level,
      });
    } else {
      const shuffled = shufflePairOptions(
        `まず${v1Te}から、${t.jp}に連絡する`,
        `Terlebih dahulu ${v1M}, lalu menghubungi pada ${t.id}`,
        [
          `今日は何もしないで帰る`,
          `${n3W}をすぐキャンセルする`,
          `${n4W}を一人で全部買う`,
        ],
        [
          `Hari ini pulang tanpa melakukan apa-apa`,
          `Segera membatalkan ${n3M}`,
          `Membeli semua ${n4M} sendirian`,
        ],
        seed ^ 0x62
      );
      out.push({
        title: `${stageTitle} — Konfirmasi (${slot + 1})`,
        situation: `Percakapan konfirmasi jadwal kegiatan terkait ${n1M} dan ${v1M}.`,
        lines: [
          {
            speaker: 'A',
            jp: `すみません、${n1W}の件ですが、これからどうすればいいですか。`,
            id: `Permisi, mengenai urusan ${n1M}, mulai sekarang saya harus bagaimana?`,
          },
          {
            speaker: 'B',
            jp: `まず${v1Te}おいてください。そのあと、${t.jp}に連絡してもらえますか。`,
            id: `Pertama tolong ${v1M} terlebih dahulu. Setelah itu, bisakah hubungi saya pada ${t.id}?`,
          },
          {
            speaker: 'A',
            jp: `わかりました。まず${v1Te}から、${t.jp}に必ず連絡します。`,
            id: `Baik, mengerti. Setelah ${v1M} terlebih dahulu, saya pasti akan menghubungi pada ${t.id}.`,
          },
          {
            speaker: 'B',
            jp: `よろしくお願いしますね。`,
            id: `Mohon bantuannya ya.`,
          },
        ],
        questionJp: `Aさんはこのあと何をしますか。`,
        questionId: `Apa yang akan dilakukan A setelah ini?`,
        options: shuffled.options,
        optionsId: shuffled.optionsId,
        answerIdx: shuffled.answerIdx,
        exp: `B meminta dan A mengonfirmasi: まず${v1Te}から、${t.jp}に連絡します.`,
        level,
      });
    }
  }

  return out;
}

export function build10StagesForUnit(
  theme: N4VocabThemeResolved,
  seedContent?: N4UnitQuizContent
): QuizStage[] {
  const meta = N4_UNIT_STAGE_META[theme.id];
  const buckets = partitionUnitVocabInto10(theme.vocabItems);

  return buckets.map((stageVocab, idx) => {
    const stageNumber = idx + 1;
    const title = meta?.stageTitles[idx] ?? `Tahap ${stageNumber}`;
    return {
      id: `${theme.id}-s${stageNumber}`,
      stageNumber,
      title,
      vocabItems: stageVocab,
      furigana: buildFuriganaForStage(
        theme,
        stageVocab,
        stageNumber,
        seedContent?.furigana ?? [],
        meta
      ),
      grammar: buildGrammarForStage(
        theme,
        stageVocab,
        stageNumber,
        seedContent?.grammar ?? [],
        meta
      ),
      arrange: buildArrangeForStage(
        theme,
        stageVocab,
        stageNumber,
        seedContent?.arrange ?? [],
        meta
      ),
      dialog: buildDialogsForStage(
        theme,
        stageVocab,
        stageNumber,
        seedContent?.dialog ?? [],
        meta
      ),
      reading: buildReadingsForStage(
        theme,
        stageVocab,
        stageNumber,
        seedContent?.reading ?? [],
        meta
      ),
      image: buildImagesForStage(theme, stageVocab, stageNumber, meta),
      listeningV4: buildListeningForStage(theme, stageVocab, stageNumber, meta),
    };
  });
}
