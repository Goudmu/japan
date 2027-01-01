import type { QuizDialogRaw, QuizTopicVocabRef } from '@/data/quiz';
import type { N5VocabThemeResolved } from './vocab-themes';
import type { N5UnitStageMeta } from './stage-meta';
import {
  adjAdv,
  adjMod,
  adjNegPolite,
  adjPastPolite,
  adjPolite,
  adjTe,
  cleanPrimaryMeaning,
  cleanPrimaryWord,
  isActionVerbN5,
  isEvaluativeAdjN5,
  isNaAdjective,
  toMashou,
  toMasenKa,
  toMasu,
  toMasuPast,
  toMasuStem,
  toNai,
  toTa,
  toTai,
  toTari,
  toTe,
  verbClassForN5,
} from './jp-conjugate';
import {
  ensureUniqueDialogDistractors,
  getN5SubId,
  pickAt,
  slotDifficulty,
  uniqueWords,
} from './stage-utils';

export const N5_DIALOGS_PER_STAGE = 15;

export function buildDialogsForStage(
  theme: N5VocabThemeResolved,
  stageVocab: QuizTopicVocabRef[],
  stageNum: number,
  seedContent: QuizDialogRaw[],
  meta: N5UnitStageMeta
): QuizDialogRaw[] {
  const out: QuizDialogRaw[] = [];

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
  let slot = 0;

  while (out.length < N5_DIALOGS_PER_STAGE) {
    const num = out.length + 1;
    const level = slotDifficulty(stageNum, slot);

    const n1 = pickAt(stageNouns, slot);
    const n2 = pickAt(stageNouns, slot + 3);
    const n3 = pickAt(stageNouns, slot + 7);
    const v1 = pickAt(stageVerbs, slot);
    const v2 = pickAt(stageVerbs, slot + 4);
    const a1 = pickAt(stageAdjs, slot);
    const a2 = pickAt(stageAdjs, slot + 2);

    const n1W = cleanPrimaryWord(n1.w);
    const n1M = cleanPrimaryMeaning(n1.m).toLowerCase();
    const n2W = cleanPrimaryWord(n2.w);
    const n2M = cleanPrimaryMeaning(n2.m).toLowerCase();
    const n3W = cleanPrimaryWord(n3.w);

    const v1W = cleanPrimaryWord(v1.w);
    const v1M = cleanPrimaryMeaning(v1.m).toLowerCase();
    const v1Cls = verbClassForN5(v1.w);
    const v2W = cleanPrimaryWord(v2.w);
    const v2M = cleanPrimaryMeaning(v2.m).toLowerCase();
    const v2Cls = verbClassForN5(v2.w);

    const a1W = cleanPrimaryWord(a1.w);
    const a1M = cleanPrimaryMeaning(a1.m).toLowerCase();
    const a1IsNa = isNaAdjective(getN5SubId(a1.w));
    const a2W = cleanPrimaryWord(a2.w);
    const a2IsNa = isNaAdjective(getN5SubId(a2.w));

    const variant = slot % 15;

    switch (variant) {
      case 0: {
        // 1. Menanyakan Lokasi & Aksi Dasar (～ます)
        const ans1 = n1W;
        const ans2 = toMasu(v1W, v1Cls);
        const ans3 = adjPolite(a1W);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toMasu(v2W, v2Cls), adjPolite(a2W)],
          [n3W, `${toTe(v2W, v2Cls)}います`, 'まだです']
        );
        out.push({
          title: `${stageTitle} — Menanyakan Lokasi (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `すみません、${meta.locationJp}の___1___はどこですか。`,
              id: `Permisi, ${n1M} di ${meta.locationId} ada di mana?`,
            },
            {
              speaker: 'B',
              jp: `あそこですよ。今からみんなで___2___から、一緒に行きましょう。`,
              id: `Di sebelah sana lho. Karena sekarang kita semua akan ${v1M}, ayo pergi bersama.`,
            },
            {
              speaker: 'A',
              jp: `ありがとうございます！ここは本当に___3___ね。`,
              id: `Terima kasih! Di sini benar-benar ${a1M} ya.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Melatih kosakata Tahap ${stageNum}: ${n1W} (${n1M}), ${ans2} (${v1M}), dan ${ans3} (${a1M}).`,
        });
        break;
      }

      case 1: {
        // 2. Permintaan Sopan (～てください)
        const ans1 = n1W;
        const ans2 = toTe(v1W, v1Cls);
        const ans3 = adjPolite(a1W);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toTa(v1W, v1Cls), adjPolite(a2W)],
          [n3W, toMasu(v2W, v2Cls), 'まだです']
        );
        out.push({
          title: `${stageTitle} — Permintaan Sopan (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `${meta.partnerJp}、ちょっと___1___について聞いてもいいですか。`,
              id: `${meta.partnerId}, bolehkah saya bertanya sebentar soal ${n1M}?`,
            },
            {
              speaker: 'B',
              jp: `いいですよ。まずここでゆっくり___2___ください。`,
              id: `Boleh saja. Pertama tolong ${v1M} dengan santai di sini.`,
            },
            {
              speaker: 'A',
              jp: `わかりました！とても___3___ね。`,
              id: `Mengerti! Sangat ${a1M} ya.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Pola permintaan sopan N5 memakai bentuk ～て + ください (${ans2}ください).`,
        });
        break;
      }

      case 2: {
        // 3. Sedang Berlangsung (～ています)
        const ans1 = n1W;
        const ans2 = toTe(v1W, v1Cls);
        const ans3 = adjMod(a1W, a1IsNa);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toMasu(v1W, v1Cls), adjMod(a2W, a2IsNa)],
          [n3W, toTe(v2W, v2Cls), '古い']
        );
        out.push({
          title: `${stageTitle} — Sedang Berlangsung (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `今、${meta.actorJp}は${meta.locationJp}で何をしていますか。`,
              id: `Sekarang ${meta.actorId} sedang melakukan apa di ${meta.locationId}?`,
            },
            {
              speaker: 'B',
              jp: `___1___を見ながら、一生懸命___2___いますよ。`,
              id: `Sambil melihat ${n1M}, ia sedang sungguh-sungguh ${v1M} lho.`,
            },
            {
              speaker: 'A',
              jp: `へえ、とても___3___人ですね。`,
              id: `Wah, orang yang sangat ${a1M} ya.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Bentuk ～ています (${ans2}います) menyatakan kegiatan yang sedang berlangsung, dan ${ans3} menerangkan kata benda 人.`,
        });
        break;
      }

      case 3: {
        // 4. Mengajak Sopan (～ませんか / ～ましょう)
        const ans1 = n1W;
        const ans2 = toMasenKa(v1W, v1Cls);
        const ans3 = toMashou(v1W, v1Cls);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toMasuPast(v1W, v1Cls), toMasu(v2W, v2Cls)],
          [n3W, adjPolite(a1W), 'いいえ']
        );
        out.push({
          title: `${stageTitle} — Ajakan Bersama (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `明日、${meta.locationJp}で___1___を見に行きます。一緒に___2___。`,
              id: `Besok saya pergi melihat ${n1M} di ${meta.locationId}. Maukah ${v1M} bersama?`,
            },
            {
              speaker: 'B',
              jp: `いいですね！ぜひ一緒に___3___。`,
              id: `Bagus sekali! Ayo kita ${v1M} bersama.`,
            },
            {
              speaker: 'A',
              jp: `やった！じゃあ、午前十時に会いましょう。`,
              id: `Asyik! Kalau begitu ayo bertemu pukul 10 pagi.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Ajakan sopan memakai ～ませんか (${ans2}) dan ditanggapi semangat dengan ～ましょう (${ans3}).`,
        });
        break;
      }

      case 4: {
        // 5. Keinginan (～たいです)
        const ans1 = n1W;
        const ans2 = `${toTai(v1W, v1Cls)}です`;
        const ans3 = adjPolite(a1W);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, `${toTai(v2W, v2Cls)}です`, adjPolite(a2W)],
          [n3W, toMasuPast(v1W, v1Cls), '知っています']
        );
        out.push({
          title: `${stageTitle} — Keinginan Pribadi (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `今度の休みに、何かしたいことがありますか。`,
              id: `Di hari libur nanti, apakah ada hal yang ingin kamu lakukan?`,
            },
            {
              speaker: 'B',
              jp: `はい、${meta.locationJp}で___1___を見て、ゆっくり___2___。`,
              id: `Ya, saya ingin melihat ${n1M} di ${meta.locationId} lalu ${v1M} dengan santai.`,
            },
            {
              speaker: 'A',
              jp: `素敵ですね。あそこは本当に___3___よ。`,
              id: `Indah sekali ya. Di sana benar-benar ${a1M} lho.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Menyatakan keinginan N5 memakai [V-ます stem] + たいです (${ans2}).`,
        });
        break;
      }

      case 5: {
        // 6. Meminta Izin (～てもいいですか)
        const ans1 = n1W;
        const ans2 = toTe(v1W, v1Cls);
        const ans3 = adjPolite(a1W);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toMasu(v1W, v1Cls), adjNegPolite(a1W, a1IsNa)],
          [n3W, toTa(v2W, v2Cls), 'だめです']
        );
        out.push({
          title: `${stageTitle} — Meminta Izin (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `すみません、この___1___を使ってもいいですか。`,
              id: `Permisi, bolehkah saya menggunakan ${n1M} ini?`,
            },
            {
              speaker: 'B',
              jp: `ええ、いいですよ。ここで___2___もいいですよ。`,
              id: `Ya, boleh saja. Di sini juga boleh ${v1M} lho.`,
            },
            {
              speaker: 'A',
              jp: `ありがとうございます。ここは使いやすくて___3___ね。`,
              id: `Terima kasih. Di sini mudah dipakai dan ${a1M} ya.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Pola izin JLPT N5 adalah [V-て] + もいいですか / もいいですよ (${ans2}もいいですよ).`,
        });
        break;
      }

      case 6: {
        // 7. Pengalaman (～たことがあります)
        const ans1 = n1W;
        const ans2 = toTa(v1W, v1Cls);
        const ans3 = adjPastPolite(a1W, a1IsNa);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toTe(v1W, v1Cls), adjPastPolite(a2W, a2IsNa)],
          [n3W, toMasu(v2W, v2Cls), 'まだです']
        );
        out.push({
          title: `${stageTitle} — Berbagi Pengalaman (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `${meta.actorJp}は${meta.locationJp}の___1___を知っていますか。`,
              id: `Apakah ${meta.actorId} tahu tentang ${n1M} di ${meta.locationId}?`,
            },
            {
              speaker: 'B',
              jp: `はい、去年一度___2___ことがありますよ。`,
              id: `Ya, tahun lalu saya pernah ${v1M} sekali lho.`,
            },
            {
              speaker: 'A',
              jp: `どうでしたか。とても___3___か。`,
              id: `Bagaimana waktu itu? Apakah sangat ${a1M}?`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Pola pengalaman N5 memakai [V-た] + ことがあります (${ans2}ことがあります) dan bentuk lampau ${ans3}.`,
        });
        break;
      }

      case 7: {
        // 8. Urutan Aksi (～てから)
        const ans1 = n1W;
        const ans2 = toTe(v1W, v1Cls);
        const ans3 = toMasu(v2W, v2Cls);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toTa(v1W, v1Cls), toMasuPast(v2W, v2Cls)],
          [n3W, adjPolite(a1W), 'あとで']
        );
        out.push({
          title: `${stageTitle} — Urutan Kegiatan (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `${meta.partnerJp}はいつも___1___のあとで何をしますか。`,
              id: `${meta.partnerId} biasanya setelah urusan ${n1M} melakukan apa?`,
            },
            {
              speaker: 'B',
              jp: `まず少し___2___から、家でゆっくり___3___。`,
              id: `Pertama setelah ${v1M} sebentar, lalu di rumah saya ${v2M} dengan santai.`,
            },
            {
              speaker: 'A',
              jp: `いい習慣ですね！私もやってみたいです。`,
              id: `Kebiasaan yang bagus ya! Saya juga ingin mencobanya.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Pola urutan [V-て] + から (${ans2}から) menyatakan "setelah melakukan A, lalu B (${ans3})".`,
        });
        break;
      }

      case 8: {
        // 9. Alasan (～から / ～ので) & Perbandingan (～のほうが)
        const ans1 = n1W;
        const ans2 = n2W;
        const ans3 = adjPolite(a1W);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n3W, adjPolite(a2W), toMasu(v1W, v1Cls)],
          ['どちらも', '一番', adjNegPolite(a1W, a1IsNa)]
        );
        out.push({
          title: `${stageTitle} — Membandingkan Dua Pilihan (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `___1___と___2___と、どちらが好きですか。`,
              id: `Antara ${n1M} dan ${n2M}, mana yang lebih kamu suka?`,
            },
            {
              speaker: 'B',
              jp: `私は${n2W}のほうが好きです。とても___3___から。`,
              id: `Saya lebih suka ${n2M}. Karena sangat ${a1M}.`,
            },
            {
              speaker: 'A',
              jp: `なるほど！私も今度試してみます。`,
              id: `Begitu ya! Lain kali saya juga akan coba.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Pola perbandingan N5 memakai Aと Bと どちらが〜 dan alasan ～から.`,
        });
        break;
      }

      case 9: {
        // 10. Sebelum Melakukan (～まえに)
        const ans1 = n1W;
        const ans2 = v1W;
        const ans3 = adjMod(a1W, a1IsNa);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toTa(v1W, v1Cls), adjMod(a2W, a2IsNa)],
          [n3W, toTe(v2W, v2Cls), 'まえに']
        );
        out.push({
          title: `${stageTitle} — Sebelum Mulai (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `${meta.locationJp}で___1___を準備する時、気をつけることはありますか。`,
              id: `Saat menyiapkan ${n1M} di ${meta.locationId}, apakah ada hal yang perlu diperhatikan?`,
            },
            {
              speaker: 'B',
              jp: `はい、___2___まえに、必ず時間を確認してくださいね。`,
              id: `Ya, sebelum ${v1M}, tolong pastikan mengecek waktu ya.`,
            },
            {
              speaker: 'A',
              jp: `わかりました。___3___メモを書いておきます。`,
              id: `Baik. Saya akan menulis catatan yang ${a1M}.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Pola "sebelum melakukan" memakai bentuk kamus [V-kamus] + まえに (${ans2}まえに).`,
        });
        break;
      }

      case 10: {
        // 11. Rencana (～つもりです)
        const ans1 = n1W;
        const ans2 = v1W;
        const ans3 = adjTe(a1W, a1IsNa);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toMasu(v1W, v1Cls), adjTe(a2W, a2IsNa)],
          [n3W, toTe(v2W, v2Cls), 'つもり']
        );
        out.push({
          title: `${stageTitle} — Rencana Akhir Pekan (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `来週の週末はどんな予定がありますか。`,
              id: `Apakah ada rencana untuk akhir pekan minggu depan?`,
            },
            {
              speaker: 'B',
              jp: `${meta.locationJp}で___1___を見てから、___2___つもりです。`,
              id: `Setelah melihat ${n1M} di ${meta.locationId}, saya berencana untuk ${v1M}.`,
            },
            {
              speaker: 'A',
              jp: `わあ、___3___いいですね！気をつけて行ってきてください。`,
              id: `Wah, ${a1M} dan bagus sekali ya! Hati-hati di jalan.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Pola niat/rencana N5 memakai [V-kamus] + つもりです (${ans2}つもりです) dan sambungan sifat ${ans3}.`,
        });
        break;
      }

      case 11: {
        // 12. Saran (～たほうがいいです)
        const ans1 = n1W;
        const ans2 = toTa(v1W, v1Cls);
        const ans3 = adjAdv(a1W, a1IsNa);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toTe(v1W, v1Cls), adjAdv(a2W, a2IsNa)],
          [n3W, toNai(v1W, v1Cls), 'ほうがいい']
        );
        out.push({
          title: `${stageTitle} — Memberi Saran (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `明日の___1___のことですが、どうすればいいですか。`,
              id: `Soal ${n1M} besok, sebaiknya saya bagaimana ya?`,
            },
            {
              speaker: 'B',
              jp: `早めに___2___ほうがいいですよ。そのほうが安心です。`,
              id: `Sebaiknya lebih cepat ${v1M} lho. Itu lebih menenangkan.`,
            },
            {
              speaker: 'A',
              jp: `ありがとうございます！これからすぐ___3___準備します。`,
              id: `Terima kasih! Mulai sekarang saya akan bersiap dengan ${a1M}.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Saran N5 memakai [V-た] + ほうがいいです (${ans2}ほうがいいです) dan bentuk keterangan ${ans3}.`,
        });
        break;
      }

      case 12: {
        // 13. Aktivitas Bergantian (～たり～たりします)
        const ans1 = n1W;
        const ans2 = toTari(v1W, v1Cls);
        const ans3 = toTari(v2W, v2Cls);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toTe(v1W, v1Cls), toMasu(v2W, v2Cls)],
          [n3W, toTa(v1W, v1Cls), adjPolite(a1W)]
        );
        out.push({
          title: `${stageTitle} — Aktivitas Santai (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `休みの日はいつも${meta.locationJp}で何をしていますか。`,
              id: `Pada hari libur kamu biasanya melakukan apa di ${meta.locationId}?`,
            },
            {
              speaker: 'B',
              jp: `___1___を見ながら、___2___、___3___しますよ。`,
              id: `Sambil melihat ${n1M}, saya ${v1M}, ${v2M}, dan sebagainya lho.`,
            },
            {
              speaker: 'A',
              jp: `とても楽しそうですね！今度私も一緒に行きたいです。`,
              id: `Terdengar sangat menyenangkan ya! Lain kali saya juga ingin ikut.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Pola ～たり～たりします (${ans2}、${ans3}します) menyebutkan beberapa contoh aktivitas.`,
        });
        break;
      }

      case 13: {
        // 14. Kemampuan (～ことができます) & Hobi (～のが好きです)
        const ans1 = n1W;
        const ans2 = v1W;
        const ans3 = adjPolite(a1W);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toMasu(v1W, v1Cls), adjPolite(a2W)],
          [n3W, toTe(v2W, v2Cls), 'できません']
        );
        out.push({
          title: `${stageTitle} — Hobi & Kemampuan (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `${meta.actorJp}は${meta.locationJp}で___1___を練習しているんですね。`,
              id: `${meta.actorId} sedang berlatih soal ${n1M} di ${meta.locationId} ya.`,
            },
            {
              speaker: 'B',
              jp: `はい、私は___2___のが大好きなんです。もう一人でできますよ。`,
              id: `Ya, saya sangat suka ${v1M}. Sekarang sudah bisa melakukannya sendiri lho.`,
            },
            {
              speaker: 'A',
              jp: `すごいですね！とても___3___ね。`,
              id: `Hebat sekali ya! Sangat ${a1M} ya.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Nominalisasi kata kerja untuk hobi memakai [V-kamus] + のが好きです (${ans2}のが大好き).`,
        });
        break;
      }

      default: {
        // 15. Kewajiban / Tidak Perlu & Sambil (～ながら / ～なければなりません)
        const ans1 = n1W;
        const ans2 = `${toMasuStem(v1W, v1Cls)}ながら`;
        const ans3 = adjAdv(a1W, a1IsNa);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toTe(v1W, v1Cls), adjAdv(a2W, a2IsNa)],
          [n3W, toMasu(v2W, v2Cls), 'あとで']
        );
        out.push({
          title: `${stageTitle} — Perubahan & Aktivitas (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `毎日___1___のことを勉強していますか。`,
              id: `Apakah setiap hari belajar tentang ${n1M}?`,
            },
            {
              speaker: 'B',
              jp: `はい、メモを見て___2___練習しています。`,
              id: `Ya, saya berlatih sambil ${v1M} melihat catatan.`,
            },
            {
              speaker: 'A',
              jp: `だんだん___3___なりましたね！頑張りましょう。`,
              id: `Lama-kelamaan menjadi semakin ${a1M} ya! Ayo semangat.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Pola ～ながら (${ans2}) berarti "sambil", dan perubahan sifat memakai ${ans3}なりました.`,
        });
        break;
      }
    }

    slot++;
  }

  return out;
}
