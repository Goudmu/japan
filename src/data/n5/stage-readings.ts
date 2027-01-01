import type { QuizReadingRaw, QuizTopicVocabRef } from '@/data/quiz';
import type { N5VocabThemeResolved } from './vocab-themes';
import type { N5UnitStageMeta } from './stage-meta';
import {
  adjAdv,
  adjMod,
  adjPastPolite,
  adjPolite,
  adjTe,
  cleanPrimaryMeaning,
  cleanPrimaryWord,
  isActionVerbN5,
  isEvaluativeAdjN5,
  isNaAdjective,
  toMashou,
  toMasu,
  toMasuPast,
  toMasuStem,
  toTa,
  toTai,
  toTari,
  verbClassForN5,
} from './jp-conjugate';
import {
  capitalizeId,
  getN5SubId,
  hashSeed,
  pickAt,
  shufflePairOptions,
  slotDifficulty,
  uniqueWords,
} from './stage-utils';

export const N5_READINGS_PER_STAGE = 15;

export function buildReadingsForStage(
  theme: N5VocabThemeResolved,
  stageVocab: QuizTopicVocabRef[],
  stageNum: number,
  seedContent: QuizReadingRaw[],
  meta: N5UnitStageMeta
): QuizReadingRaw[] {
  const out: QuizReadingRaw[] = [];

  if (stageNum === 1 && seedContent.length > 0) {
    out.push(seedContent[0]);
  }

  const stageNouns = uniqueWords(
    [
      ...stageVocab.filter((v) => v.pos === 'noun'),
      ...theme.vocabItems.filter((v) => v.pos === 'noun'),
    ],
    24,
    (stageNum - 1) * 3
  );
  const stageVerbs = uniqueWords(
    [
      ...stageVocab.filter((v) => v.pos === 'verb' && isActionVerbN5(v.w)),
      ...theme.vocabItems.filter((v) => v.pos === 'verb' && isActionVerbN5(v.w)),
    ],
    20,
    (stageNum - 1) * 2
  );
  const stageAdjs = uniqueWords(
    [
      ...stageVocab.filter((v) => v.pos === 'adj' && isEvaluativeAdjN5(v.w)),
      ...theme.vocabItems.filter((v) => v.pos === 'adj' && isEvaluativeAdjN5(v.w)),
    ],
    12,
    stageNum - 1
  );

  const stageTitle = meta.stageTitles[stageNum - 1];
  const days = [
    { jp: '先週の土曜日', id: 'Sabtu minggu lalu' },
    { jp: '昨日の午後', id: 'kemarin siang' },
    { jp: '先週の日曜日', id: 'Minggu minggu lalu' },
    { jp: '今週の水曜日', id: 'Rabu minggu ini' },
    { jp: '先月の休み', id: 'libur bulan lalu' },
  ];
  const hours = [
    { jp: '午前九時', id: 'pukul 9 pagi' },
    { jp: '午前十時半', id: 'pukul 10.30 pagi' },
    { jp: '午後一時', id: 'pukul 1 siang' },
    { jp: '午後三時', id: 'pukul 3 sore' },
    { jp: '夕方五時', id: 'pukul 5 sore' },
  ];

  let slot = 0;

  while (out.length < N5_READINGS_PER_STAGE) {
    const num = out.length + 1;
    const level = slotDifficulty(stageNum, slot);
    const seed = hashSeed(`${theme.id}-s${stageNum}-r-${slot}`);

    const n1 = pickAt(stageNouns, slot);
    const n2 = pickAt(stageNouns, slot + 1);
    const n3 = pickAt(stageNouns, slot + 2);
    const n4 = pickAt(stageNouns, slot + 3);
    const v1 = pickAt(stageVerbs, slot);
    const v2 = pickAt(stageVerbs, slot + 1);
    const a1 = pickAt(stageAdjs, slot);
    const a2 = pickAt(stageAdjs, slot + 1);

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
    const v1Ta = toTa(v1W, v1Cls);
    const v1Masu = toMasu(v1W, v1Cls);
    const v1MasuPast = toMasuPast(v1W, v1Cls);
    const v1Tai = toTai(v1W, v1Cls);
    const v1Tari = toTari(v1W, v1Cls);
    const v1Mashou = toMashou(v1W, v1Cls);
    const v1Stem = toMasuStem(v1W, v1Cls);

    const v2W = cleanPrimaryWord(v2.w);
    const v2M = cleanPrimaryMeaning(v2.m).toLowerCase();
    const v2Cls = verbClassForN5(v2.w);
    const v2Masu = toMasu(v2W, v2Cls);
    const v2MasuPast = toMasuPast(v2W, v2Cls);
    const v2Tari = toTari(v2W, v2Cls);

    const a1W = cleanPrimaryWord(a1.w);
    const a1M = cleanPrimaryMeaning(a1.m).toLowerCase();
    const a1IsNa = isNaAdjective(getN5SubId(a1.w));
    const a1Polite = adjPolite(a1W);
    const a1Past = adjPastPolite(a1W, a1IsNa);
    const a1Mod = adjMod(a1W, a1IsNa);
    const a1Te = adjTe(a1W, a1IsNa);
    const a1Adv = adjAdv(a1W, a1IsNa);

    const a2W = cleanPrimaryWord(a2.w);
    const a2M = cleanPrimaryMeaning(a2.m).toLowerCase();
    const a2IsNa = isNaAdjective(getN5SubId(a2.w));
    const a2Polite = adjPolite(a2W);
    const a2Past = adjPastPolite(a2W, a2IsNa);

    const day = pickAt(days, stageNum + slot);
    const hr = pickAt(hours, stageNum + slot);
    const variant = slot % 15;

    switch (variant) {
      case 0: {
        // 1. Buku Harian Singkat (日記)
        const q1 = shufflePairOptions(
          `${n1W}を見て${v1MasuPast}`,
          `Melihat ${n1M} dan ${v1M}`,
          [
            `${n3W}を家に忘れました`,
            `一日中部屋で寝ました`,
            `${n4W}を全部売りました`,
          ],
          [
            `Melupakan ${n3M} di rumah`,
            `Tidur di kamar sepanjang hari`,
            `Menjual semua ${n4M}`,
          ],
          seed ^ 0x11
        );
        const q2 = shufflePairOptions(
          `とても${a1Past}`,
          `Sangat ${a1M}`,
          [`少し${a2Past}`, `つまらなかったです`, `何も見えませんでした`],
          [`Agak ${a2M}`, `Membosankan`, `Tidak melihat apa-apa`],
          seed ^ 0x22
        );
        const q3 = shufflePairOptions(
          `${meta.partnerJp}と${n2W}を見て${v2Masu}`,
          `Melihat ${n2M} bersama ${meta.partnerId} dan ${v2M}`,
          [
            `もう行きません`,
            `一人で外国へ引っ越します`,
            `${n3W}を全部捨てます`,
          ],
          [
            `Tidak pergi lagi`,
            `Pindah ke luar negeri sendirian`,
            `Membuang semua ${n3M}`,
          ],
          seed ^ 0x33
        );
        out.push({
          title: `${stageTitle} — Catatan ${meta.actorId} (${num})`,
          titleJp: `${meta.actorJp}の日記（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `${day.jp}、${meta.actorJp}は${meta.locationJp}へ行きました。そこで${n1W}を見て、ゆっくり${v1MasuPast}。とても${a1Past}。`,
              id: `${day.id}, ${meta.actorId} pergi ke ${meta.locationId}. Di sana ia melihat ${n1M} dan ${v1M} dengan santai. Sangat ${a1M}.`,
            },
            {
              jp: `来週は${meta.partnerJp}と一緒に${meta.locationJp}へ行くつもりです。次は${n2W}を見て、楽しく${v2W}つもりです。`,
              id: `Minggu depan ia berencana pergi ke ${meta.locationId} bersama ${meta.partnerId}. Berikutnya ia berencana melihat ${n2M} dan ${v2M} dengan gembira.`,
            },
          ],
          questions: [
            {
              questionJp: `${day.jp}、${meta.actorJp}は${meta.locationJp}で何をしましたか。`,
              questionId: `${day.id}, apa yang dilakukan ${meta.actorId} di ${meta.locationId}?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Paragraf pertama menyebutkan ${n1W}を見て、ゆっくり${v1MasuPast}.`,
            },
            {
              questionJp: `${day.jp}の体験はどうでしたか。`,
              questionId: `Bagaimana pengalaman pada ${day.id}?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Kalimat ketiga tertulis とても${a1Past}.`,
            },
            {
              questionJp: `来週、${meta.actorJp}は何をするつもりですか。`,
              questionId: `Apa rencana ${meta.actorId} minggu depan?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Paragraf kedua menyatakan ${meta.partnerJp}と一緒に${n2W}を見て${v2W}つもりです.`,
            },
          ],
        });
        break;
      }

      case 1: {
        // 2. Pesan Singkat / Memo ke Teman
        const q1 = shufflePairOptions(
          `${hr.jp}に${meta.locationJp}で会うこと`,
          `Bertemu di ${meta.locationId} pada ${hr.id}`,
          [
            `夜十時に会社へ行くこと`,
            `明日の予定を全部やめること`,
            `${n4W}を買いに空港へ行くこと`,
          ],
          [
            `Pergi ke kantor pukul 10 malam`,
            `Membatalkan semua rencana besok`,
            `Pergi ke bandara membeli ${n4M}`,
          ],
          seed ^ 0x41
        );
        const q2 = shufflePairOptions(
          `${n1W}を持ってくること`,
          `Membawa ${n1M}`,
          [`${n3W}を家に置くこと`, `${n4W}を売ること`, `何も持たないこと`],
          [`Meninggalkan ${n3M} di rumah`, `Menjual ${n4M}`, `Tidak membawa apa-apa`],
          seed ^ 0x42
        );
        const q3 = shufflePairOptions(
          `みんなで${v1Masu}`,
          `Bersama-sama ${v1M}`,
          [`テストを受けます`, `すぐ家に帰ります`, `${n4W}を掃除します`],
          [`Mengikuti ujian`, `Langsung pulang ke rumah`, `Membersihkan ${n4M}`],
          seed ^ 0x43
        );
        out.push({
          title: `${stageTitle} — Pesan Singkat (${num})`,
          titleJp: `${meta.partnerJp}へのメッセージ（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `${meta.partnerJp}、こんにちは。${meta.actorJp}です。明日は${hr.jp}に${meta.locationJp}の前で会いましょう。`,
              id: `Halo ${meta.partnerId}, ini ${meta.actorId}. Besok ayo bertemu di depan ${meta.locationId} pada ${hr.id}.`,
            },
            {
              jp: `来るまえに、${n1W}を忘れないで持ってきてください。会ってから、みんなで一緒に${v1Mashou}。${n2W}もとても${a1Polite}よ。`,
              id: `Sebelum datang, jangan lupa membawa ${n1M} ya. Setelah bertemu, ayo kita semua ${v1M} bersama. ${capitalizeId(n2M)} juga sangat ${a1M} lho.`,
            },
          ],
          questions: [
            {
              questionJp: `二人は明日いつどこで会いますか。`,
              questionId: `Kapan dan di mana mereka berdua bertemu besok?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Tertulis 明日は${hr.jp}に${meta.locationJp}の前で会いましょう.`,
            },
            {
              questionJp: `${meta.partnerJp}は何を持ってこなければなりませんか。`,
              questionId: `Apa yang harus dibawa ${meta.partnerId}?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Paragraf kedua menyebutkan ${n1W}を忘れないで持ってきてください.`,
            },
            {
              questionJp: `会ってから、みんなで何をしますか。`,
              questionId: `Setelah bertemu, apa yang akan mereka lakukan bersama?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Disebutkan 会ってから、みんなで一緒に${v1Mashou}.`,
            },
          ],
        });
        break;
      }

      case 2: {
        // 3. Pengumuman Sederhana (お知らせ)
        const q1 = shufflePairOptions(
          `${hr.jp}からです`,
          `Mulai ${hr.id}`,
          [`午前六時からです`, `夜十一時からです`, `午後八時からです`],
          [`Mulai pukul 6 pagi`, `Mulai pukul 11 malam`, `Mulai pukul 8 malam`],
          seed ^ 0x51
        );
        const q2 = shufflePairOptions(
          `${n1W}について学ぶこと`,
          `Belajar tentang ${n1M}`,
          [`${n3W}を安く売ること`, `新しいテストを作ること`, `${n4W}を直すこと`],
          [`Menjual ${n3M} murah`, `Membuat ujian baru`, `Memperbaiki ${n4M}`],
          seed ^ 0x52
        );
        const q3 = shufflePairOptions(
          `だれでも無料で行けます`,
          `Siapa saja boleh ikut secara gratis`,
          [`千円払わなければなりません`, `先生だけ入れます`, `夜だけ開いています`],
          [`Harus membayar 1000 yen`, `Hanya guru yang boleh masuk`, `Hanya buka malam hari`],
          seed ^ 0x53
        );
        out.push({
          title: `${stageTitle} — Pengumuman (${num})`,
          titleJp: `${meta.locationJp}のお知らせ（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `今週の日曜日、${meta.locationJp}で${n1W}の小さいイベントがあります。時間は${hr.jp}から二時間です。`,
              id: `Hari Minggu minggu ini ada acara kecil tentang ${n1M} di ${meta.locationId}. Waktunya dua jam mulai ${hr.id}.`,
            },
            {
              jp: `イベントでは、${n1W}について学んだり、みんなで${v1Tari}します。お金はいりませんから、だれでも無料で来ることができます。ぜひ来てください。`,
              id: `Di acara ini kita belajar tentang ${n1M} serta ${v1M} bersama. Karena tidak perlu biaya, siapa saja bisa datang gratis. Silakan datang ya.`,
            },
          ],
          questions: [
            {
              questionJp: `イベントは何時から始まりますか。`,
              questionId: `Acara dimulai pukul berapa?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Paragraf pertama menyebutkan 時間は${hr.jp}から二時間です.`,
            },
            {
              questionJp: `これは何についてのイベントですか。`,
              questionId: `Acara ini mengenai apa?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Tertulis ${n1W}の小さいイベントがあります.`,
            },
            {
              questionJp: `このイベントについて正しいのはどれですか。`,
              questionId: `Manakah pernyataan yang benar tentang acara ini?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Paragraf kedua menjelaskan お金はいりませんから、だれでも無料で来ることができます.`,
            },
          ],
        });
        break;
      }

      case 3: {
        // 4. Kebiasaan Rutin (毎日の習慣)
        const q1 = shufflePairOptions(
          `毎朝${v1Masu}`,
          `Setiap pagi ${v1M}`,
          [`毎朝海で泳ぎます`, `毎朝映画を見ます`, `毎朝旅行します`],
          [`Setiap pagi berenang di laut`, `Setiap pagi menonton film`, `Setiap pagi berwisata`],
          seed ^ 0x61
        );
        const q2 = shufflePairOptions(
          `${a1Polite}から`,
          `Karena ${a1M}`,
          [`時間がまったくないから`, `${a2Polite}から`, `友達がいないから`],
          [`Karena sama sekali tidak ada waktu`, `Karena ${a2M}`, `Karena tidak punya teman`],
          seed ^ 0x62
        );
        const q3 = shufflePairOptions(
          `${n2W}を使いながら${v2Masu}`,
          `${capitalizeId(v2M)} sambil memakai ${n2M}`,
          [`${n3W}を忘れます`, `すぐ寝ます`, `何もしません`],
          [`Melupakan ${n3M}`, `Langsung tidur`, `Tidak melakukan apa-apa`],
          seed ^ 0x63
        );
        out.push({
          title: `${stageTitle} — Kebiasaan Harian (${num})`,
          titleJp: `${meta.actorJp}の毎日の習慣（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `${meta.actorJp}は毎朝${n1W}を確認して、少し${v1Masu}。この習慣はとても${a1Polite}から、一年まえからずっと続けています。`,
              id: `${meta.actorId} setiap pagi mengecek ${n1M} dan ${v1M} sebentar. Karena kebiasaan ini sangat ${a1M}, ia terus melakukannya sejak setahun lalu.`,
            },
            {
              jp: `夜には${meta.locationJp}の近くで${n2W}を使いながら、ゆっくり${v2Masu}。毎日少しずつ練習しているので、だんだん上手になりました。`,
              id: `Pada malam hari di dekat ${meta.locationId}, ia ${v2M} dengan santai sambil menggunakan ${n2M}. Karena berlatih sedikit demi sedikit setiap hari, lama-kelamaan menjadi mahir.`,
            },
          ],
          questions: [
            {
              questionJp: `${meta.actorJp}は毎朝何をしますか。`,
              questionId: `Apa yang dilakukan ${meta.actorId} setiap pagi?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Kalimat pertama menyatakan 毎朝${n1W}を確認して、少し${v1Masu}.`,
            },
            {
              questionJp: `どうしてこの習慣を続けていますか。`,
              questionId: `Mengapa ia meneruskan kebiasaan ini?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Tertulis この習慣はとても${a1Polite}から.`,
            },
            {
              questionJp: `夜には何をしますか。`,
              questionId: `Pada malam hari ia melakukan apa?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Paragraf kedua menyebutkan ${n2W}を使いながら、ゆっくり${v2Masu}.`,
            },
          ],
        });
        break;
      }

      case 4: {
        // 5. Membandingkan Dua Tempat / Hal
        const q1 = shufflePairOptions(
          `${n1W}のほうが${a1Polite}`,
          `${capitalizeId(n1M)} lebih ${a1M}`,
          [
            `${n2W}のほうがずっと高い`,
            `どちらも古くて不便だ`,
            `${n3W}が一番いい`,
          ],
          [
            `${capitalizeId(n2M)} jauh lebih mahal`,
            `Keduanya tua dan tidak praktis`,
            `${capitalizeId(n3M)} yang paling baik`,
          ],
          seed ^ 0x71
        );
        const q2 = shufflePairOptions(
          `${n2W}は${a2Polite}`,
          `${capitalizeId(n2M)} itu ${a2M}`,
          [`${n2W}はまったくない`, `${n2W}は使えない`, `${n2W}は重い`],
          [`${capitalizeId(n2M)} sama sekali tidak ada`, `${capitalizeId(n2M)} tidak bisa dipakai`, `${capitalizeId(n2M)} berat`],
          seed ^ 0x72
        );
        const q3 = shufflePairOptions(
          `${n1W}を選んで${v1MasuPast}`,
          `Memilih ${n1M} dan ${v1M}`,
          [`何も買わないで帰りました`, `${n3W}を借りました`, `${n4W}をなくしました`],
          [`Pulang tanpa membeli apa-apa`, `Meminjam ${n3M}`, `Menghilangkan ${n4M}`],
          seed ^ 0x73
        );
        out.push({
          title: `${stageTitle} — Membandingkan Pilihan (${num})`,
          titleJp: `${n1W}と${n2W}の比較（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `${day.jp}、${meta.partnerJp}は${meta.locationJp}で${n1W}と${n2W}を比べました。${n1W}は${n2W}より${a1Polite}と思いました。`,
              id: `${day.id}, ${meta.partnerId} membandingkan ${n1M} dan ${n2M} di ${meta.locationId}. Ia berpikir ${n1M} lebih ${a1M} daripada ${n2M}.`,
            },
            {
              jp: `${n2W}も${a2Polite}が、今回は${n1W}のほうがいいと思いました。ですから、${n1W}を選んで楽しく${v1MasuPast}。`,
              id: `${capitalizeId(n2M)} juga ${a2M}, tetapi kali ini ia merasa ${n1M} lebih baik. Oleh karena itu, ia memilih ${n1M} dan ${v1M} dengan senang.`,
            },
          ],
          questions: [
            {
              questionJp: `${meta.partnerJp}は${n1W}と${n2W}を比べてどう思いましたか。`,
              questionId: `Setelah membandingkan ${n1M} dan ${n2M}, apa pendapat ${meta.partnerId}?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Tertulis ${n1W}は${n2W}より${a1Polite}と思いました.`,
            },
            {
              questionJp: `${n2W}についてはどう書いてありますか。`,
              questionId: `Apa yang ditulis mengenai ${n2M}?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Paragraf kedua menyebutkan ${n2W}も${a2Polite}が.`,
            },
            {
              questionJp: `${meta.partnerJp}は結局どうしましたか。`,
              questionId: `Pada akhirnya apa yang dilakukan ${meta.partnerId}?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat terakhir tertulis ${n1W}を選んで楽しく${v1MasuPast}.`,
            },
          ],
        });
        break;
      }

      case 5: {
        // 6. Kisah Akhir Pekan (週末の思い出)
        const q1 = shufflePairOptions(
          `${meta.partnerJp}と行きました`,
          `Pergi bersama ${meta.partnerId}`,
          [`一人で行きました`, `先生と行きました`, `医者と行きました`],
          [`Pergi sendirian`, `Pergi bersama guru`, `Pergi bersama dokter`],
          seed ^ 0x81
        );
        const q2 = shufflePairOptions(
          `${v1Tari}、${v2Tari}しました`,
          `${capitalizeId(v1M)}, ${v2M}, dan lain-lain`,
          [`家で宿題だけしました`, `一日中テレビを見ました`, `病院で休みました`],
          [`Hanya mengerjakan PR di rumah`, `Menonton TV seharian`, `Istirahat di rumah sakit`],
          seed ^ 0x82
        );
        const q3 = shufflePairOptions(
          `また来月も${v1Tai}です`,
          `Bulan depan ingin ${v1M} lagi`,
          [`もう二度と行きたくないです`, `別の町へ引っ越したいです`, `家にいたいです`],
          [`Tidak ingin pergi lagi`, `Ingin pindah ke kota lain`, `Ingin tetap di rumah`],
          seed ^ 0x83
        );
        out.push({
          title: `${stageTitle} — Kenangan Akhir Pekan (${num})`,
          titleJp: `楽しい週末（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `先週の週末、${meta.actorJp}は${meta.partnerJp}と一緒に${meta.locationJp}へ行きました。${n1W}があって、とても${a1Te}きれいでした。`,
              id: `Akhir pekan lalu, ${meta.actorId} pergi ke ${meta.locationId} bersama ${meta.partnerId}. Ada ${n1M}, sangat ${a1M} dan bersih/indah.`,
            },
            {
              jp: `二人はそこで${v1Tari}、${v2Tari}しました。時間がたつのがとても早かったです。${meta.actorJp}は「また来月も${v1Tai}です」と言いました。`,
              id: `Mereka berdua ${v1M}, ${v2M}, dan lain-lain di sana. Waktu berlalu sangat cepat. ${meta.actorId} berkata, "Bulan depan saya ingin ${v1M} lagi."`,
            },
          ],
          questions: [
            {
              questionJp: `${meta.actorJp}はだれと${meta.locationJp}へ行きましたか。`,
              questionId: `Bersama siapa ${meta.actorId} pergi ke ${meta.locationId}?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Kalimat pertama menyebutkan ${meta.partnerJp}と一緒に${meta.locationJp}へ行きました.`,
            },
            {
              questionJp: `二人はそこで何をしましたか。`,
              questionId: `Apa yang mereka berdua lakukan di sana?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Paragraf kedua tertulis 二人はそこで${v1Tari}、${v2Tari}しました.`,
            },
            {
              questionJp: `${meta.actorJp}は何と言いましたか。`,
              questionId: `Apa yang dikatakan ${meta.actorId}?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat terakhir menyatakan また来月も${v1Tai}です.`,
            },
          ],
        });
        break;
      }

      case 6: {
        // 7. Aturan Sederhana (ルールとお願い)
        const q1 = shufflePairOptions(
          `${meta.locationJp}のルール`,
          `Aturan di ${meta.locationId}`,
          [`レストランのメニュー`, `友達の誕生日`, `新しい映画の時間`],
          [`Menu restoran`, `Ulang tahun teman`, `Jadwal film baru`],
          seed ^ 0x91
        );
        const q2 = shufflePairOptions(
          `静かに${n1W}を見ること`,
          `Melihat ${n1M} dengan tenang`,
          [`大きい声で歌うこと`, `ここでたばこを吸うこと`, `${n3W}を壊すこと`],
          [`Bernyanyi dengan suara keras`, `Merokok di sini`, `Merusak ${n3M}`],
          seed ^ 0x92
        );
        const q3 = shufflePairOptions(
          `${hr.jp}までに帰ること`,
          `Pulang paling lambat ${hr.id}`,
          [`夜中までいること`, `${n4W}を持って帰ること`, `写真を撮ること`],
          [`Tinggal sampai tengah malam`, `Membawa pulang ${n4M}`, `Mengambil foto`],
          seed ^ 0x93
        );
        out.push({
          title: `${stageTitle} — Aturan Tempat (${num})`,
          titleJp: `${meta.locationJp}のお願い（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `${meta.locationJp}を使う時のお願いです。中では静かに${n1W}を見てください。大きい声で話してはいけません。`,
              id: `Ini adalah imbauan saat menggunakan ${meta.locationId}. Di dalam, tolong lihat ${n1M} dengan tenang. Tidak boleh berbicara dengan suara keras.`,
            },
            {
              jp: `${n2W}を使ってもいいですが、終わったあとで元の場所に戻してください。また、${hr.jp}までに帰らなければなりません。`,
              id: `Boleh menggunakan ${n2M}, tetapi setelah selesai tolong kembalikan ke tempat semula. Selain itu, harus pulang paling lambat ${hr.id}.`,
            },
          ],
          questions: [
            {
              questionJp: `これは何についての文章ですか。`,
              questionId: `Teks ini mengenai apa?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Kalimat pertama jelas menyebutkan ${meta.locationJp}を使う時のお願いです.`,
            },
            {
              questionJp: `中でしてもいいことはどれですか。`,
              questionId: `Hal mana yang boleh dilakukan di dalam?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Tertulis 中では静かに${n1W}を見てください.`,
            },
            {
              questionJp: `何時までに帰らなければなりませんか。`,
              questionId: `Harus pulang paling lambat pukul berapa?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat terakhir menyatakan ${hr.jp}までに帰らなければなりません.`,
            },
          ],
        });
        break;
      }

      case 7: {
        // 8. Pengalaman Pertama (初めての体験)
        const q1 = shufflePairOptions(
          `初めて${v1MasuPast}`,
          `Untuk pertama kalinya ${v1M}`,
          [`毎日${v2MasuPast}`, `一度も行きませんでした`, `すぐ諦めました`],
          [`Setiap hari ${v2M}`, `Belum pernah pergi sekali pun`, `Langsung menyerah`],
          seed ^ 0xa1
        );
        const q2 = shufflePairOptions(
          `${meta.partnerJp}が親切に教えてくれたから`,
          `Karena ${meta.partnerId} mengajari dengan ramah`,
          [`とても簡単だったから`, `本を十冊読んだから`, `友達が手伝ってくれなかったから`],
          [`Karena sangat mudah`, `Karena membaca 10 buku`, `Karena teman tidak membantu`],
          seed ^ 0xa2
        );
        const q3 = shufflePairOptions(
          `今は一人で${v1W}ことができます`,
          `Sekarang bisa ${v1M} sendiri`,
          [`まだ全然できません`, `もうやりたくないです`, `明日やめます`],
          [`Masih sama sekali belum bisa`, `Sudah tidak mau lagi`, `Besok berhenti`],
          seed ^ 0xa3
        );
        out.push({
          title: `${stageTitle} — Pengalaman Pertama (${num})`,
          titleJp: `初めての${n1W}（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `先月、${meta.actorJp}は${meta.locationJp}で初めて${n1W}を使って${v1MasuPast}。初めは少し難しかったですが、${meta.partnerJp}が親切に教えてくれました。`,
              id: `Bulan lalu, ${meta.actorId} untuk pertama kalinya menggunakan ${n1M} dan ${v1M} di ${meta.locationId}. Awalnya sedikit sulit, tetapi ${meta.partnerId} mengajari dengan ramah.`,
            },
            {
              jp: `何回も練習したので、だんだん${a1Adv}なりました。今はもう一人で${v1W}ことができます。次の休みも練習するつもりです。`,
              id: `Karena berlatih berkali-kali, lama-kelamaan menjadi semakin ${a1M}. Sekarang sudah bisa ${v1M} sendiri. Di libur berikutnya juga berencana berlatih.`,
            },
          ],
          questions: [
            {
              questionJp: `先月、${meta.actorJp}は何をしましたか。`,
              questionId: `Bulan lalu, apa yang dilakukan ${meta.actorId}?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Paragraf pertama menyebutkan 初めて${n1W}を使って${v1MasuPast}.`,
            },
            {
              questionJp: `初めは少し難しかったですが、どうして上手になりましたか。`,
              questionId: `Awalnya agak sulit, mengapa bisa menjadi mahir?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Tertulis ${meta.partnerJp}が親切に教えてくれました dan latihan berkali-kali.`,
            },
            {
              questionJp: `今の${meta.actorJp}について正しいのはどれですか。`,
              questionId: `Manakah yang benar tentang ${meta.actorId} sekarang?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Paragraf kedua menyatakan 今はもう一人で${v1W}ことができます.`,
            },
          ],
        });
        break;
      }

      case 8: {
        // 9. Surat kepada Keluarga (家族への手紙)
        const q1 = shufflePairOptions(
          `とても元気で楽しく過ごしています`,
          `Sangat sehat dan menjalani hari dengan gembira`,
          [`毎日病気で寝ています`, `友達が一人もいません`, `仕事がまったくありません`],
          [`Setiap hari sakit dan tidur`, `Tidak punya teman satu pun`, `Sama sekali tidak ada pekerjaan`],
          seed ^ 0xb1
        );
        const q2 = shufflePairOptions(
          `${a1Mod}${n1W}を買いました`,
          `Membeli ${n1M} yang ${a1M}`,
          [`古い${n3W}を売りました`, `${n4W}をなくしました`, `何も買いませんでした`],
          [`Menjual ${n3M} lama`, `Menghilangkan ${n4M}`, `Tidak membeli apa-apa`],
          seed ^ 0xb2
        );
        const q3 = shufflePairOptions(
          `来月、家族に会いに行きます`,
          `Bulan depan akan pergi menemui keluarga`,
          [`来年まで連絡しません`, `今週外国へ引っ越します`, `毎日電話しません`],
          [`Tidak menghubungi sampai tahun depan`, `Minggu ini pindah ke luar negeri`, `Tidak menelepon setiap hari`],
          seed ^ 0xb3
        );
        out.push({
          title: `${stageTitle} — Surat untuk Keluarga (${num})`,
          titleJp: `母への手紙（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `お母さん、お元気ですか。私は新しい町でとても元気に過ごしています。毎日${meta.locationJp}へ行って、${v1Masu}。`,
              id: `Ibu, apa kabar? Saya sangat sehat di kota baru ini. Setiap hari saya pergi ke ${meta.locationId} dan ${v1M}.`,
            },
            {
              jp: `昨日、${a1Mod}${n1W}を買いました。家族へのお土産に${n2W}も買いましたよ。来月休みがありますから、家族に会いに行くつもりです。`,
              id: `Kemarin saya membeli ${n1M} yang ${a1M}. Untuk oleh-oleh keluarga saya juga membeli ${n2M} lho. Karena bulan depan ada libur, saya berencana pergi menemui keluarga.`,
            },
          ],
          questions: [
            {
              questionJp: `手紙を書いた人は今どうですか。`,
              questionId: `Bagaimana keadaan penulis surat sekarang?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Paragraf pertama tertulis 新しい町でとても元気に過ごしています.`,
            },
            {
              questionJp: `昨日、何を買いましたか。`,
              questionId: `Kemarin ia membeli apa?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Paragraf kedua menyebutkan 昨日、${a1Mod}${n1W}を買いました.`,
            },
            {
              questionJp: `来月の予定は何ですか。`,
              questionId: `Apa rencana bulan depan?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat terakhir tertulis 来月休みがありますから、家族に会いに行くつもりです.`,
            },
          ],
        });
        break;
      }

      case 9: {
        // 10. Saran Teman (友達のアドバイス)
        const q1 = shufflePairOptions(
          `${n1W}のことで困っていました`,
          `Kesulitan soal ${n1M}`,
          [`お金を拾いました`, `旅行から帰りました`, `テストで100点を取りました`],
          [`Menemukan uang`, `Pulang dari wisata`, `Mendapat nilai 100 di ujian`],
          seed ^ 0xc1
        );
        const q2 = shufflePairOptions(
          `毎日少し${v1Ta}ほうがいい`,
          `Sebaiknya ${v1M} sedikit setiap hari`,
          [`何もしないほうがいい`, `夜遅くまで起きているほうがいい`, `${n3W}を全部捨てたほうがいい`],
          [`Sebaiknya tidak melakukan apa-apa`, `Sebaiknya begadang sampai larut`, `Sebaiknya membuang semua ${n3M}`],
          seed ^ 0xc2
        );
        const q3 = shufflePairOptions(
          `少し${a1Adv}なりました`,
          `Menjadi sedikit lebih ${a1M}`,
          [`もっと大変になりました`, `まったく変わりませんでした`, `すぐやめました`],
          [`Menjadi lebih berat`, `Sama sekali tidak berubah`, `Langsung berhenti`],
          seed ^ 0xc3
        );
        out.push({
          title: `${stageTitle} — Saran dari Teman (${num})`,
          titleJp: `友達からのアドバイス（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `先週、${meta.actorJp}は${n1W}のことで少し困っていました。そこで、${meta.locationJp}で${meta.partnerJp}に相談しました。`,
              id: `Minggu lalu, ${meta.actorId} agak kesulitan soal ${n1M}. Karena itu, ia berkonsultasi dengan ${meta.partnerId} di ${meta.locationId}.`,
            },
            {
              jp: `${meta.partnerJp}は「毎日少し${v1Ta}ほうがいいよ。それから${n2W}も使うといいよ」と言いました。そのとおりにしたら、少し${a1Adv}なりました。`,
              id: `${meta.partnerId} berkata, "Sebaiknya ${v1M} sedikit setiap hari ya. Lalu bagus juga kalau memakai ${n2M}." Setelah melakukannya sesuai saran, menjadi sedikit lebih ${a1M}.`,
            },
          ],
          questions: [
            {
              questionJp: `先週、${meta.actorJp}はどうしていましたか。`,
              questionId: `Minggu lalu bagaimana keadaan ${meta.actorId}?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Kalimat pertama menyebutkan ${n1W}のことで少し困っていました.`,
            },
            {
              questionJp: `${meta.partnerJp}は何と言いましたか。`,
              questionId: `Apa yang dikatakan ${meta.partnerId}?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Paragraf kedua tertulis 毎日少し${v1Ta}ほうがいいよ.`,
            },
            {
              questionJp: `そのあと、どうなりましたか。`,
              questionId: `Setelah itu, bagaimana hasilnya?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat terakhir menyatakan そのとおりにしたら、少し${a1Adv}なりました.`,
            },
          ],
        });
        break;
      }

      case 10: {
        // 11. Sambil Melakukan Dua Hal (～ながら)
        const q1 = shufflePairOptions(
          `${n1W}を見ながら${v1Masu}`,
          `${capitalizeId(v1M)} sambil melihat ${n1M}`,
          [`テレビを消して寝ます`, `外で走ります`, `${n3W}を洗います`],
          [`Mematikan TV lalu tidur`, `Berlari di luar`, `Mencuci ${n3M}`],
          seed ^ 0xd1
        );
        const q2 = shufflePairOptions(
          `${a1Te}楽しいから`,
          `Karena ${a1M} dan menyenangkan`,
          [`先生に怒られたから`, `時間がないから`, `${a2Polite}から`],
          [`Karena dimarahi guru`, `Karena tidak ada waktu`, `Karena ${a2M}`],
          seed ^ 0xd2
        );
        const q3 = shufflePairOptions(
          `${v1W}まえに${n2W}を準備します`,
          `Menyiapkan ${n2M} sebelum ${v1M}`,
          [`終わったあとで${n4W}を忘れます`, `朝ご飯を食べません`, `一日中休みます`],
          [`Melupakan ${n4M} setelah selesai`, `Tidak sarapan`, `Istirahat seharian`],
          seed ^ 0xd3
        );
        out.push({
          title: `${stageTitle} — Cara Belajar Efektif (${num})`,
          titleJp: `楽しい練習の方法（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `${meta.partnerJp}はいつも${meta.locationJp}で${n1W}を見ながら${v1Masu}。${v1Stem}ながらだと、${a1Te}とても楽しいからです。`,
              id: `${meta.partnerId} selalu ${v1M} di ${meta.locationId} sambil melihat ${n1M}. Karena jika dilakukan sambil begitu, terasa ${a1M} dan sangat menyenangkan.`,
            },
            {
              jp: `${v1W}まえに、いつも机の上に${n2W}を準備します。これからも毎日三十分ずつ続けるつもりです。`,
              id: `Sebelum ${v1M}, ia selalu menyiapkan ${n2M} di atas meja. Mulai sekarang pun ia berencana melanjutkannya 30 menit setiap hari.`,
            },
          ],
          questions: [
            {
              questionJp: `${meta.partnerJp}はいつもどのように${v1Masu}か。`,
              questionId: `Bagaimana cara ${meta.partnerId} biasanya ${v1M}?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Kalimat pertama menyebutkan ${n1W}を見ながら${v1Masu}.`,
            },
            {
              questionJp: `どうしてその方法でやりますか。`,
              questionId: `Mengapa ia melakukannya dengan cara itu?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Tertulis ${a1Te}とても楽しいからです.`,
            },
            {
              questionJp: `${v1W}まえに、何をしますか。`,
              questionId: `Sebelum ${v1M}, apa yang ia lakukan?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Paragraf kedua menyatakan ${v1W}まえに、いつも机の上に${n2W}を準備します.`,
            },
          ],
        });
        break;
      }

      case 11: {
        // 12. Kartu Pos / Undangan Pesta Kecil
        const q1 = shufflePairOptions(
          `来週の土曜日の${hr.jp}`,
          `Sabtu minggu depan ${hr.id}`,
          [`昨日の朝七時`, `来年の冬休み`, `今週の月曜日の夜`],
          [`Kemarin pagi pukul 7`, `Libur musim dingin tahun depan`, `Senin malam minggu ini`],
          seed ^ 0xe1
        );
        const q2 = shufflePairOptions(
          `${meta.locationJp}です`,
          `Di ${meta.locationId}`,
          [`学校の教室です`, `遠い山の上です`, `空港の中です`],
          [`Di ruang kelas sekolah`, `Di atas gunung yang jauh`, `Di dalam bandara`],
          seed ^ 0xe2
        );
        const q3 = shufflePairOptions(
          `金曜日までに電話かメールで返事する`,
          `Membalas lewat telepon/email paling lambat Jumat`,
          [`何も連絡しないで来る`, `${n3W}を十個買ってくる`, `日曜日まで待つ`],
          [`Datang tanpa menghubungi`, `Membeli sepuluh ${n3M}`, `Menunggu sampai Minggu`],
          seed ^ 0xe3
        );
        out.push({
          title: `${stageTitle} — Undangan Acara (${num})`,
          titleJp: `小さいパーティーのご案内（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `来週の土曜日の${hr.jp}から、${meta.locationJp}で楽しい集まりをします。${n1W}や${n2W}をたくさん用意しています。`,
              id: `Mulai Sabtu minggu depan ${hr.id}, kami mengadakan pertemuan seru di ${meta.locationId}. Kami menyiapkan banyak ${n1M} dan ${n2M}.`,
            },
            {
              jp: `みんなで${v1Tari}、楽しく話したりしましょう。来られる人は、今週の金曜日までに${meta.actorJp}に電話かメールで教えてください。`,
              id: `Ayo kita ${v1M}, berbincang santai, dan lain-lain bersama. Bagi yang bisa datang, tolong beri tahu ${meta.actorId} lewat telepon atau email paling lambat Jumat minggu ini.`,
            },
          ],
          questions: [
            {
              questionJp: `集まりはいつ始まりますか。`,
              questionId: `Kapan pertemuan ini dimulai?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Kalimat pertama menyebutkan 来週の土曜日の${hr.jp}から.`,
            },
            {
              questionJp: `場所はどこですか。`,
              questionId: `Di mana lokasinya?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Tertulis ${meta.locationJp}で楽しい集まりをします.`,
            },
            {
              questionJp: `行きたい人はどうしなければなりませんか。`,
              questionId: `Apa yang harus dilakukan orang yang ingin datang?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat terakhir menyatakan 今週の金曜日までに電話かメールで教えてください.`,
            },
          ],
        });
        break;
      }

      case 12: {
        // 13. Tempat Favorit di Kota
        const q1 = shufflePairOptions(
          `${a1Te}、${n1W}が多いところ`,
          `Tempat yang ${a1M} dan banyak ${n1M}`,
          [`遠くて不便なところ`, `暗くて狭いところ`, `うるさくて汚いところ`],
          [`Tempat yang jauh dan tidak praktis`, `Tempat yang gelap dan sempit`, `Tempat yang berisik dan kotor`],
          seed ^ 0xf1
        );
        const q2 = shufflePairOptions(
          `休みの日に${v1Masu}`,
          `Pada hari libur ${v1M}`,
          [`毎晩ここで寝ます`, `ここで働いています`, `一度も行ったことがありません`],
          [`Tidur di sini setiap malam`, `Bekerja di sini`, `Belum pernah pergi sekali pun`],
          seed ^ 0xf2
        );
        const q3 = shufflePairOptions(
          `友達にも紹介したいです`,
          `Ingin memperkenalkannya juga ke teman`,
          [`もう行かないつもりです`, `だれにも教えたくないです`, `すぐ閉まると思います`],
          [`Berencana tidak pergi lagi`, `Tidak ingin memberi tahu siapa pun`, `Pikir akan segera tutup`],
          seed ^ 0xf3
        );
        out.push({
          title: `${stageTitle} — Tempat Favorit (${num})`,
          titleJp: `私の一番好きな場所（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `この町の中で、私が一番好きな場所は${meta.locationJp}です。ここは${a1Te}、いろいろな${n1W}がたくさんあります。`,
              id: `Di kota ini, tempat yang paling saya sukai adalah ${meta.locationId}. Di sini ${a1M}, dan ada bermacam-macam ${n1M}.`,
            },
            {
              jp: `私は休みの日にいつもここへ来て、ゆっくり${v1Masu}。とてもいい場所ですから、今度${meta.partnerJp}にも紹介したいです。`,
              id: `Pada hari libur saya selalu datang ke sini dan ${v1M} dengan santai. Karena tempat yang sangat bagus, lain kali saya ingin memperkenalkannya juga ke ${meta.partnerId}.`,
            },
          ],
          questions: [
            {
              questionJp: `${meta.locationJp}はどんな場所ですか。`,
              questionId: `Seperti apa tempat ${meta.locationId}?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Paragraf pertama menjelaskan ${a1Te}、いろいろな${n1W}がたくさんあります.`,
            },
            {
              questionJp: `書いた人は休みの日にここで何をしますか。`,
              questionId: `Apa yang dilakukan penulis di sini pada hari libur?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Paragraf kedua tertulis 休みの日にいつもここへ来て、ゆっくり${v1Masu}.`,
            },
            {
              questionJp: `書いた人は今度何をしたいですか。`,
              questionId: `Apa yang ingin dilakukan penulis lain kali?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat terakhir menyatakan 今度${meta.partnerJp}にも紹介したいです.`,
            },
          ],
        });
        break;
      }

      case 13: {
        // 14. Membantu Teman (手伝った話)
        const q1 = shufflePairOptions(
          `${n1W}を準備するのを手伝いました`,
          `Membantu menyiapkan ${n1M}`,
          [`${n3W}を壊しました`, `一人で映画を見に行きました`, `図書館で寝ていました`],
          [`Merusak ${n3M}`, `Pergi menonton film sendirian`, `Tidur di perpustakaan`],
          seed ^ 0x101
        );
        const q2 = shufflePairOptions(
          `二時間で終わりました`,
          `Selesai dalam dua jam`,
          [`五日間かかりました`, `まだ終わっていません`, `十分でやめました`],
          [`Memakan waktu lima hari`, `Masih belum selesai`, `Berhenti dalam 10 menit`],
          seed ^ 0x102
        );
        const q3 = shufflePairOptions(
          `お礼に${n2W}をもらいました`,
          `Menerima ${n2M} sebagai ucapan terima kasih`,
          [`お金を払いました`, `何も話しませんでした`, `すぐ帰りました`],
          [`Membayar uang`, `Tidak berbicara apa-apa`, `Langsung pulang`],
          seed ^ 0x103
        );
        out.push({
          title: `${stageTitle} — Saling Membantu (${num})`,
          titleJp: `友達を手伝った日（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `${day.jp}、${meta.partnerJp}が忙しかったので、${meta.actorJp}は${meta.locationJp}で${n1W}を準備するのを手伝いました。二人で一生懸命${v1MasuPast}。`,
              id: `${day.id}, karena ${meta.partnerId} sibuk, ${meta.actorId} membantu menyiapkan ${n1M} di ${meta.locationId}. Mereka berdua ${v1M} dengan sungguh-sungguh.`,
            },
            {
              jp: `思ったより早くて、二時間で全部終わりました。${meta.partnerJp}はとても喜んで、お礼に${a1Mod}${n2W}をくれました。`,
              id: `Lebih cepat dari perkiraan, semua selesai dalam dua jam. ${meta.partnerId} sangat senang dan memberi ${n2M} yang ${a1M} sebagai ucapan terima kasih.`,
            },
          ],
          questions: [
            {
              questionJp: `${day.jp}、${meta.actorJp}は何をしましたか。`,
              questionId: `${day.id}, apa yang dilakukan ${meta.actorId}?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Paragraf pertama menyebutkan ${n1W}を準備するのを手伝いました.`,
            },
            {
              questionJp: `準備はどのぐらいかかりましたか。`,
              questionId: `Berapa lama persiapan tersebut memakan waktu?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Paragraf kedua tertulis 二時間で全部終わりました.`,
            },
            {
              questionJp: `${meta.actorJp}は${meta.partnerJp}に何をもらいましたか。`,
              questionId: `Apa yang diterima ${meta.actorId} dari ${meta.partnerId}?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat terakhir menyatakan お礼に${a1Mod}${n2W}をくれました.`,
            },
          ],
        });
        break;
      }

      default: {
        // 15. Target & Rencana Bulan Depan
        const q1 = shufflePairOptions(
          `${n1W}についてよく分かるようになること`,
          `Menjadi paham betul tentang ${n1M}`,
          [`毎日遅く起きること`, `${n3W}を全部忘れること`, `仕事をやめること`],
          [`Bangun siang setiap hari`, `Melupakan semua ${n3M}`, `Berhenti bekerja`],
          seed ^ 0x111
        );
        const q2 = shufflePairOptions(
          `毎晩三十分${v1Masu}`,
          `Setiap malam ${v1M} selama 30 menit`,
          [`一週間に一分だけ練習します`, `何もしないで待ちます`, `テレビだけ見ます`],
          [`Hanya berlatih satu menit seminggu`, `Menunggu tanpa melakukan apa-apa`, `Hanya menonton TV`],
          seed ^ 0x112
        );
        const q3 = shufflePairOptions(
          `これからも楽しく続けたいです`,
          `Ke depannya ingin terus melanjutkan dengan senang`,
          [`もうすぐやめるつもりです`, `とても嫌いです`, `難しすぎるので諦めます`],
          [`Berencana segera berhenti`, `Sangat tidak suka`, `Menyerah karena terlalu sulit`],
          seed ^ 0x113
        );
        out.push({
          title: `${stageTitle} — Target Belajar (${num})`,
          titleJp: `来月の目標（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `${meta.actorJp}の来月の目標は、${n1W}についてよく分かるようになることです。そのために、毎晩三十分${v1Masu}。`,
              id: `Target ${meta.actorId} bulan depan adalah menjadi paham betul tentang ${n1M}. Untuk itu, setiap malam ia ${v1M} selama 30 menit.`,
            },
            {
              jp: `週末には${meta.locationJp}へ行って、${n2W}を見ながら${v2W}つもりです。少し大変な時もありますが、${a1Polite}からこれからも楽しく続けたいです。`,
              id: `Di akhir pekan ia berencana pergi ke ${meta.locationId} untuk ${v2M} sambil melihat ${n2M}. Kadang agak berat, tetapi karena ${a1M}, ke depannya ia ingin terus melanjutkan dengan senang.`,
            },
          ],
          questions: [
            {
              questionJp: `${meta.actorJp}の来月の目標は何ですか。`,
              questionId: `Apa target ${meta.actorId} bulan depan?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Kalimat pertama tertulis 来月の目標は、${n1W}についてよく分かるようになることです.`,
            },
            {
              questionJp: `そのために、毎晩何をしますか。`,
              questionId: `Untuk itu, apa yang dilakukannya setiap malam?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Tertulis 毎晩三十分${v1Masu}.`,
            },
            {
              questionJp: `${meta.actorJp}はこれからどうしたいと思っていますか。`,
              questionId: `Apa keinginan ${meta.actorId} ke depannya?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat terakhir menyatakan これからも楽しく続けたいです.`,
            },
          ],
        });
        break;
      }
    }

    slot++;
  }

  return out;
}
