import type { N5VocabThemeResolved } from './vocab-themes';
import type { N5UnitQuizContent } from './quiz-content';
import { N5_UNIT_STAGE_META, type N5UnitStageMeta } from './stage-meta';
import {
  adjMod,
  adjPolite,
  buildReadingDistractors,
  cleanPrimaryMeaning,
  cleanPrimaryReading,
  cleanPrimaryWord,
  isActionVerbN5,
  isEvaluativeAdjN5,
  isNaAdjective,
  toMashou,
  toMasu,
  toMasuStem,
  toNai,
  toTa,
  toTai,
  toTe,
  verbClassForN5,
} from './jp-conjugate';
import {
  capitalizeId,
  getN5SubId,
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
 * Partition all vocab of an N5 unit into 10 balanced stages (round-robin by POS so every stage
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
  theme: N5VocabThemeResolved,
  stageVocab: QuizTopicVocabRef[],
  stageNum: number,
  seedContent: QuizChoiceTuple[],
  meta: N5UnitStageMeta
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
    const subId = getN5SubId(item.w);
    const seed = hashSeed(`${theme.id}-s${stageNum}-f-${w}-${out.length}`);

    const dist = buildReadingDistractors(r, allReadings, seed);
    const { options, answerIdx } = shuffleWithAnswer(r, dist, seed ^ 0x51a);

    let promptHtml: string;
    let fullJp: string;
    let artiId: string;

    if (item.pos === 'noun') {
      promptHtml = `${meta.actorJp}は <u>${w}</u>が 好きです。`;
      fullJp = `${meta.actorJp}は${w}が好きです。`;
      artiId = `${meta.actorId} menyukai ${m.toLowerCase()}.`;
    } else if (item.pos === 'adj') {
      const isNa = isNaAdjective(subId);
      promptHtml = isNa
        ? `これは とても <u>${w}</u>です。`
        : `これは とても <u>${w}</u>ですね。`;
      fullJp = isNa
        ? `これはとても${w}です。`
        : `これはとても${w}ですね。`;
      artiId = `Ini sangat ${m.toLowerCase()} ya.`;
    } else {
      promptHtml = `明日、みんなで <u>${w}</u> つもりです。`;
      fullJp = `明日、みんなで${w}つもりです。`;
      artiId = `Besok kami berencana untuk ${m.toLowerCase()} bersama.`;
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
  theme: N5VocabThemeResolved,
  stageVocab: QuizTopicVocabRef[],
  stageNum: number,
  seedContent: QuizChoiceTuple[],
  meta: N5UnitStageMeta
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
    (v) => v.pos === 'verb' && isActionVerbN5(v.w)
  );
  const unitVerbs = theme.vocabItems.filter(
    (v) => v.pos === 'verb' && isActionVerbN5(v.w)
  );
  const verbPool = stageVerbs.length > 0 ? stageVerbs : unitVerbs;

  const stageNouns = stageVocab.filter((v) => v.pos === 'noun');
  const unitNouns = theme.vocabItems.filter((v) => v.pos === 'noun');
  const nounPool = stageNouns.length > 0 ? stageNouns : unitNouns;

  const stageAdjs = stageVocab.filter(
    (v) => v.pos === 'adj' && isEvaluativeAdjN5(v.w)
  );
  const unitAdjs = theme.vocabItems.filter(
    (v) => v.pos === 'adj' && isEvaluativeAdjN5(v.w)
  );
  const adjPool = stageAdjs.length > 0 ? stageAdjs : unitAdjs;

  let slot = 0;
  while (out.length < 3) {
    const patternIdx = ((stageNum - 1) * 3 + slot) % 9;
    const vItem = pickAt(verbPool, stageNum + slot);
    const nItem = pickAt(nounPool, stageNum + slot);
    const aItem = pickAt(adjPool, stageNum + slot);

    const vW = cleanPrimaryWord(vItem.w);
    const vM = cleanPrimaryMeaning(vItem.m).toLowerCase();
    const vCls = verbClassForN5(vItem.w);
    const nW = cleanPrimaryWord(nItem.w);
    const nM = cleanPrimaryMeaning(nItem.m).toLowerCase();
    const aW = cleanPrimaryWord(aItem.w);
    const aM = cleanPrimaryMeaning(aItem.m).toLowerCase();
    const aIsNa = isNaAdjective(getN5SubId(aItem.w));
    const seed = hashSeed(`${theme.id}-s${stageNum}-g-${slot}-${patternIdx}`);

    let promptHtml: string;
    let correct: string;
    let distractors: [string, string, string];
    let fullJp: string;
    let artiId: string;
    let exp: string;

    switch (patternIdx) {
      case 0: {
        // ～てください (Permintaan sopan N5)
        const te = toTe(vW, vCls);
        promptHtml = `ここで ゆっくり ＿＿＿ ください。`;
        correct = te;
        distractors = [vW, toMasu(vW, vCls), toTa(vW, vCls)];
        fullJp = `ここでゆっくり${te}ください。`;
        artiId = `Tolong ${vM} dengan santai di sini.`;
        exp = `Permintaan sopan JLPT N5 memakai bentuk ～て + ください (${te}ください).`;
        break;
      }
      case 1: {
        // ～てもいいですか (Meminta izin N5)
        const te = toTe(vW, vCls);
        promptHtml = `${meta.locationJp}で ${te}（　　）いいですか。`;
        correct = 'も';
        distractors = ['は', 'を', 'に'];
        fullJp = `${meta.locationJp}で${te}もいいですか。`;
        artiId = `Bolehkah ${vM} di ${meta.locationId}?`;
        exp = `Pola meminta izin JLPT N5 adalah [V-て] + もいいですか (${te}もいいですか).`;
        break;
      }
      case 2: {
        // ～たいです (Keinginan N5)
        const tai = toTai(vW, vCls);
        promptHtml = `明日、${meta.locationJp}で ＿＿＿ です。`;
        correct = tai;
        distractors = [toTe(vW, vCls), toTa(vW, vCls), toMasu(vW, vCls)];
        fullJp = `明日、${meta.locationJp}で${tai}です。`;
        artiId = `Besok saya ingin ${vM} di ${meta.locationId}.`;
        exp = `Menyatakan keinginan memakai akar ます + たいです (${tai}です).`;
        break;
      }
      case 3: {
        // ～たことがあります (Pengalaman N5)
        const ta = toTa(vW, vCls);
        promptHtml = `私は 去年 ＿＿＿ ことが あります。`;
        correct = ta;
        distractors = [vW, toTe(vW, vCls), toMasu(vW, vCls)];
        fullJp = `私は去年${ta}ことがあります。`;
        artiId = `Tahun lalu saya pernah ${vM}.`;
        exp = `Menyatakan pengalaman pernah melakukan sesuatu memakai [V-た] + ことがあります (${ta}ことがあります).`;
        break;
      }
      case 4: {
        // ～まえに (Sebelum melakukan N5)
        promptHtml = `＿＿＿ まえに、時間を確認します。`;
        correct = vW;
        distractors = [toTe(vW, vCls), toTa(vW, vCls), toMasu(vW, vCls)];
        fullJp = `${vW}まえに、時間を確認します。`;
        artiId = `Sebelum ${vM}, saya mengecek waktu.`;
        exp = `Pola "sebelum melakukan" memakai bentuk kamus [V-kamus] + まえに (${vW}まえに).`;
        break;
      }
      case 5: {
        // ～のが好きです / ～ことができます (Nominalisasi N5)
        promptHtml = `${meta.actorJp}は ${vW}（　　）が 好きです。`;
        correct = 'の';
        distractors = ['を', 'に', 'で'];
        fullJp = `${meta.actorJp}は${vW}のが好きです。`;
        artiId = `${meta.actorId} suka ${vM}.`;
        exp = `Untuk menjadikan kata kerja sebagai objek 好きです, tambahkan の ([V-kamus] + のが好きです).`;
        break;
      }
      case 6: {
        // ～なければなりません (Keharusan N5)
        const nai = toNai(vW, vCls);
        const stem = nai.slice(0, -1);
        promptHtml = `今日中に ＿＿＿ なりません。`;
        correct = `${stem}ければ`;
        distractors = [`${toTe(vW, vCls)}は`, `${toMasuStem(vW, vCls)}ながら`, `${toTa(vW, vCls)}り`];
        fullJp = `今日中に${stem}ければなりません。`;
        artiId = `Hari ini saya harus ${vM}.`;
        exp = `Pola keharusan JLPT N5: [V-ない → なければ] + なりません (${stem}ければなりません).`;
        break;
      }
      case 7: {
        // Modifikasi Kata Benda dengan Kata Sifat い/な (N5)
        const mod = adjMod(aW, aIsNa);
        promptHtml = `これは とても ＿＿＿ ${nW} です。`;
        correct = mod;
        distractors = aIsNa
          ? [`${aW}だ`, `${aW}に`, `${aW}の`]
          : [`${aW}な`, `${aW}に`, `${aW}だ`];
        fullJp = `これはとても${mod}${nW}です。`;
        artiId = `Ini adalah ${nM} yang sangat ${aM}.`;
        exp = aIsNa
          ? `Kata sifat な (${aW}) memakai な saat menerangkan kata benda (${aW}な${nW}).`
          : `Kata sifat い (${aW}) langsung diletakkan sebelum kata benda (${aW}${nW}).`;
        break;
      }
      default: {
        // ～つもりです (Rencana N5)
        promptHtml = `週末に ${meta.locationJp}で ${vW}（　　）です。`;
        correct = 'つもり';
        distractors = ['まえに', 'ながら', 'より'];
        fullJp = `週末に${meta.locationJp}で${vW}つもりです。`;
        artiId = `Di akhir pekan saya berencana ${vM} di ${meta.locationId}.`;
        exp = `Pola rencana/niat N5 adalah [V-kamus] + つもりです (${vW}つもりです).`;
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
  theme: N5VocabThemeResolved,
  stageVocab: QuizTopicVocabRef[],
  stageNum: number,
  seedContent: QuizArrangeTuple[],
  meta: N5UnitStageMeta
): QuizArrangeTuple[] {
  const out: QuizArrangeTuple[] = [];
  const level = stageDifficulty(stageNum);

  if (stageNum === 1 && seedContent.length > 0) {
    out.push(seedContent[0]);
  } else if (stageNum === 2 && seedContent.length > 1) {
    out.push(seedContent[1]);
  }

  const stageVerbs = stageVocab.filter(
    (v) => v.pos === 'verb' && isActionVerbN5(v.w)
  );
  const unitVerbs = theme.vocabItems.filter(
    (v) => v.pos === 'verb' && isActionVerbN5(v.w)
  );
  const verbPool = stageVerbs.length > 0 ? stageVerbs : unitVerbs;

  const stageNouns = stageVocab.filter((v) => v.pos === 'noun');
  const unitNouns = theme.vocabItems.filter((v) => v.pos === 'noun');
  const nounPool = stageNouns.length > 0 ? stageNouns : unitNouns;

  const stageAdjs = stageVocab.filter(
    (v) => v.pos === 'adj' && isEvaluativeAdjN5(v.w)
  );
  const unitAdjs = theme.vocabItems.filter(
    (v) => v.pos === 'adj' && isEvaluativeAdjN5(v.w)
  );
  const adjPool = stageAdjs.length > 0 ? stageAdjs : unitAdjs;

  let slot = 0;
  while (out.length < 3) {
    const templateIdx = (stageNum + slot) % 5;
    const vItem = pickAt(verbPool, stageNum * 2 + slot);
    const nItem = pickAt(nounPool, stageNum * 2 + slot);
    const aItem = pickAt(adjPool, stageNum + slot);

    const vW = cleanPrimaryWord(vItem.w);
    const vM = cleanPrimaryMeaning(vItem.m).toLowerCase();
    const vCls = verbClassForN5(vItem.w);
    const nW = cleanPrimaryWord(nItem.w);
    const nM = cleanPrimaryMeaning(nItem.m).toLowerCase();
    const aW = cleanPrimaryWord(aItem.w);
    const aM = cleanPrimaryMeaning(aItem.m).toLowerCase();

    if (templateIdx === 0) {
      out.push([
        `${meta.actorId} berencana ${vM} besok.`,
        [`${meta.actorJp}は`, '明日', vW, 'つもりです。'],
        `Pola rencana N5: [Subjek]は + 明日 + [V-kamus: ${vW}] + つもりです.`,
        level,
      ]);
    } else if (templateIdx === 1) {
      const te = toTe(vW, vCls);
      out.push([
        `Tolong ${vM} di ${meta.locationId}.`,
        [`${meta.locationJp}で`, 'ゆっくり', te, 'ください。'],
        `Permintaan sopan N5: [Tempat]で + [V-て: ${te}] + ください.`,
        level,
      ]);
    } else if (templateIdx === 2) {
      out.push([
        `${capitalizeId(nM)} di ${meta.locationId} sangat ${aM}.`,
        [`${meta.locationJp}の`, `${nW}は`, 'とても', adjPolite(aW) + '。'],
        `Struktur kalimat deskriptif N5: [${meta.locationJp}の${nW}は] + とても + [${adjPolite(aW)}].`,
        level,
      ]);
    } else if (templateIdx === 3) {
      const tai = toTai(vW, vCls);
      out.push([
        `Akhir pekan saya ingin ${vM} bersama ${meta.partnerId}.`,
        ['週末に', `${meta.partnerJp}と`, `${tai}です。`],
        `Keinginan N5 memakai [V-ます stem] + たいです (${tai}です).`,
        level,
      ]);
    } else {
      const ta = toTa(vW, vCls);
      out.push([
        `Sebaiknya lebih cepat ${vM}.`,
        ['早く', ta, 'ほうが', 'いいです。'],
        `Pola saran N5: 早く + [V-た: ${ta}] + ほうがいいです.`,
        level,
      ]);
    }
    slot++;
  }

  return out;
}

function buildListeningForStage(
  theme: N5VocabThemeResolved,
  stageVocab: QuizTopicVocabRef[],
  stageNum: number,
  meta: N5UnitStageMeta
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
      ...stageVocab.filter((v) => v.pos === 'verb' && isActionVerbN5(v.w)),
      ...theme.vocabItems.filter((v) => v.pos === 'verb' && isActionVerbN5(v.w)),
    ],
    6,
    stageNum * 2
  );
  const stageAdjs = uniqueWords(
    [
      ...stageVocab.filter((v) => v.pos === 'adj' && isEvaluativeAdjN5(v.w)),
      ...theme.vocabItems.filter((v) => v.pos === 'adj' && isEvaluativeAdjN5(v.w)),
    ],
    4,
    stageNum
  );

  const stageTitle = meta.stageTitles[stageNum - 1];
  const slotsTime = [
    { jp: '午前十時', id: 'pukul 10 pagi' },
    { jp: '午後三時', id: 'pukul 3 sore' },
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
    const v1Cls = verbClassForN5(v1.w);
    const v1Te = toTe(v1W, v1Cls);
    const v1Masu = toMasu(v1W, v1Cls);
    const v1Mashou = toMashou(v1W, v1Cls);

    const a1W = cleanPrimaryWord(a1.w);
    const a1M = cleanPrimaryMeaning(a1.m).toLowerCase();

    const t = slotsTime[(stageNum + slot) % slotsTime.length];
    const seed = hashSeed(`${theme.id}-s${stageNum}-lv4-${slot}`);

    if (slot === 0) {
      const shuffled = shufflePairOptions(
        `${n1W}を見て${v1Masu}`,
        `Melihat ${n1M} lalu ${v1M}`,
        [
          `${n2W}を買いに行きます`,
          `${n3W}を友達に返します`,
          `${n4W}を家に置きます`,
        ],
        [
          `Pergi membeli ${n2M}`,
          `Mengembalikan ${n3M} ke teman`,
          `Meletakkan ${n4M} di rumah`,
        ],
        seed
      );
      out.push({
        title: `${stageTitle} — Rencana Bersama (${slot + 1})`,
        situation: `${meta.actorId} dan ${meta.partnerId} berbicara di ${meta.locationId} tentang rencana ${n1M}.`,
        lines: [
          {
            speaker: 'A',
            jp: `ねえ、明日${meta.locationJp}へ行きますか。`,
            id: `Hei, apakah besok kamu pergi ke ${meta.locationId}?`,
          },
          {
            speaker: 'B',
            jp: `はい、行きますよ。${n2W}を見るんですか。`,
            id: `Ya, saya pergi lho. Apakah mau melihat ${n2M}?`,
          },
          {
            speaker: 'A',
            jp: `いいえ、${t.jp}に${n1W}を見て、一緒に${v1Mashou}。`,
            id: `Bukan, pada ${t.id} ayo melihat ${n1M} lalu ${v1M} bersama.`,
          },
          {
            speaker: 'B',
            jp: `いいですね！じゃあ、${t.jp}に会いましょう。`,
            id: `Bagus sekali! Kalau begitu ayo bertemu pada ${t.id}.`,
          },
        ],
        questionJp: `二人は${t.jp}に何をしますか。`,
        questionId: `Apa yang akan mereka berdua lakukan pada ${t.id}?`,
        options: shuffled.options,
        optionsId: shuffled.optionsId,
        answerIdx: shuffled.answerIdx,
        exp: `A mengajak: ${t.jp}に${n1W}を見て、一緒に${v1Mashou} (melihat ${n1M} lalu ${v1M}).`,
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
        title: `${stageTitle} — Memilih Favorit (${slot + 1})`,
        situation: `Dua teman sedang membandingkan ${n1M} dan ${n2M} di ${meta.locationId}.`,
        lines: [
          {
            speaker: 'A',
            jp: `${n1W}と${n2W}と、どちらが好きですか。`,
            id: `Antara ${n1M} dan ${n2M}, mana yang lebih kamu suka?`,
          },
          {
            speaker: 'B',
            jp: `${n1W}もいいですが、${n2W}のほうがとても${adjPolite(a1W)}よ。`,
            id: `${capitalizeId(n1M)} juga bagus, tapi ${n2M} jauh lebih ${a1M} lho.`,
          },
          {
            speaker: 'A',
            jp: `そうですか。じゃあ、今日は${n2W}にします。`,
            id: `Begitu ya. Kalau begitu hari ini saya pilih ${n2M}.`,
          },
          {
            speaker: 'B',
            jp: `それが一番いいですよ。`,
            id: `Itu pilihan yang paling baik lho.`,
          },
        ],
        questionJp: `Aさんは今日どちらにしますか。`,
        questionId: `Hari ini A memilih yang mana?`,
        options: shuffled.options,
        optionsId: shuffled.optionsId,
        answerIdx: shuffled.answerIdx,
        exp: `Di baris ketiga A berkata: 今日は${n2W}にします (hari ini memilih ${n2M}).`,
        level,
      });
    } else {
      const shuffled = shufflePairOptions(
        `まず${v1Te}から、${t.jp}に電話する`,
        `Terlebih dahulu ${v1M}, lalu menelepon pada ${t.id}`,
        [
          `今日は何もしないで寝る`,
          `${n3W}を忘れる`,
          `${n4W}を全部売る`,
        ],
        [
          `Hari ini tidur tanpa melakukan apa-apa`,
          `Melupakan ${n3M}`,
          `Menjual semua ${n4M}`,
        ],
        seed ^ 0x62
      );
      out.push({
        title: `${stageTitle} — Urutan Kegiatan (${slot + 1})`,
        situation: `Percakapan menanyakan urutan kegiatan mengenai ${n1M} dan ${v1M}.`,
        lines: [
          {
            speaker: 'A',
            jp: `すみません、${n1W}のあとで何をすればいいですか。`,
            id: `Permisi, setelah urusan ${n1M} saya harus melakukan apa?`,
          },
          {
            speaker: 'B',
            jp: `まずここで${v1Te}ください。それから、${t.jp}に電話してください。`,
            id: `Pertama tolong ${v1M} di sini. Setelah itu tolong telepon pada ${t.id}.`,
          },
          {
            speaker: 'A',
            jp: `わかりました。まず${v1Te}から、${t.jp}に電話します。`,
            id: `Baik, mengerti. Setelah ${v1M} terlebih dahulu, saya akan menelepon pada ${t.id}.`,
          },
          {
            speaker: 'B',
            jp: `よろしくお願いしますね。`,
            id: `Mohon kerja samanya ya.`,
          },
        ],
        questionJp: `Aさんはこのあと何をしますか。`,
        questionId: `Apa yang akan dilakukan A setelah ini?`,
        options: shuffled.options,
        optionsId: shuffled.optionsId,
        answerIdx: shuffled.answerIdx,
        exp: `A mengonfirmasi: まず${v1Te}から、${t.jp}に電話します.`,
        level,
      });
    }
  }

  return out;
}

export function build10StagesForN5Unit(
  theme: N5VocabThemeResolved,
  seedContent?: N5UnitQuizContent
): QuizStage[] {
  const meta = N5_UNIT_STAGE_META[theme.id];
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
