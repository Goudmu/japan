import type { QuizDialogRaw, QuizTopicVocabRef } from '@/data/quiz';
import type { N4VocabThemeResolved } from './vocab-themes';
import type { N4UnitStageMeta } from './stage-meta';
import {
  adjAdv,
  adjMod,
  adjPastPolite,
  adjPlain,
  adjPolite,
  adjStem,
  adjTe,
  canTakeSugiru,
  cleanPrimaryMeaning,
  cleanPrimaryWord,
  isConjugatableVerb,
  isNaAdjective,
  toBa,
  toMashou,
  toMasu,
  toMasuPast,
  toMasuStem,
  toNai,
  toPotential,
  toTa,
  toTara,
  toTe,
  toVolitional,
  verbClassFromSubId,
} from './jp-conjugate';
import {
  ensureUniqueDialogDistractors,
  getN4SubId,
  pickAt,
  slotDifficulty,
  uniqueWords,
} from './stage-utils';

export const N4_DIALOGS_PER_STAGE = 15;

export function buildDialogsForStage(
  theme: N4VocabThemeResolved,
  stageVocab: QuizTopicVocabRef[],
  stageNum: number,
  seedContent: QuizDialogRaw[],
  meta: N4UnitStageMeta
): QuizDialogRaw[] {
  const out: QuizDialogRaw[] = [];

  // Keep hand-crafted seed dialog on Stage 1 when provided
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
      ...stageVocab.filter(
        (v) => v.pos === 'verb' && isConjugatableVerb(v.w, getN4SubId(v.w))
      ),
      ...theme.vocabItems.filter(
        (v) => v.pos === 'verb' && isConjugatableVerb(v.w, getN4SubId(v.w))
      ),
    ],
    20,
    (stageNum - 1) * 2
  );
  const stageAdjs = uniqueWords(
    [
      ...stageVocab.filter((v) => v.pos === 'adj'),
      ...theme.vocabItems.filter((v) => v.pos === 'adj'),
    ],
    12,
    stageNum - 1
  );

  const stageTitle = meta.stageTitles[stageNum - 1];
  let slot = 0;

  while (out.length < N4_DIALOGS_PER_STAGE) {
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
    const v1Cls = verbClassFromSubId(getN4SubId(v1.w));
    const v2W = cleanPrimaryWord(v2.w);
    const v2Cls = verbClassFromSubId(getN4SubId(v2.w));

    const a1W = cleanPrimaryWord(a1.w);
    const a1M = cleanPrimaryMeaning(a1.m).toLowerCase();
    const a1IsNa = isNaAdjective(getN4SubId(a1.w));
    const a2W = cleanPrimaryWord(a2.w);
    const a2IsNa = isNaAdjective(getN4SubId(a2.w));

    const variant = slot % 15;

    switch (variant) {
      case 0: {
        // 1. Mencari Lokasi & Aksi Bersama
        const ans1 = n1W;
        const ans2 = toMasu(v1W, v1Cls);
        const ans3 = adjPolite(a1W);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toMasu(v2W, v2Cls), adjPolite(a2W)],
          [n3W, `${toTe(v2W, v2Cls)}います`, 'まだです']
        );
        out.push({
          title: `${stageTitle} — Persiapan (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `すみません、${meta.locationJp}の___1___はどこにありますか。`,
              id: `Permisi, ${n1M} di ${meta.locationId} ada di mana ya?`,
            },
            {
              speaker: 'B',
              jp: `あちらですよ。今からみんなで___2___から、一緒に見ましょう。`,
              id: `Di sebelah sana. Karena sekarang kita semua akan ${v1M}, ayo lihat bersama.`,
            },
            {
              speaker: 'A',
              jp: `ありがとうございます！本当に___3___ね。`,
              id: `Terima kasih! Benar-benar ${a1M} ya.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Melatih kosakata Tahap ${stageNum}: ${n1W} (${n1M}), ${v1W} (${v1M}), dan ${a1W} (${a1M}).`,
        });
        break;
      }

      case 1: {
        // 2. Persiapan Sebelumnya (～ておく)
        const ans1 = n1W;
        const ans2 = toTe(v1W, v1Cls);
        const ans3 = adjPolite(a1W);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toTe(v2W, v2Cls), toTa(v1W, v1Cls)],
          [n3W, toNai(v2W, v2Cls), adjPolite(a2W)]
        );
        out.push({
          title: `${stageTitle} — Persiapan Awal (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `明日の___1___について、もう確認しましたか。`,
              id: `Tentang ${n1M} besok, apakah sudah dikonfirmasi?`,
            },
            {
              speaker: 'B',
              jp: `はい、さっき___2___おきましたよ。`,
              id: `Ya, barusan sudah saya ${v1M} terlebih dahulu lho.`,
            },
            {
              speaker: 'A',
              jp: `助かります！準備が早くて___3___ね。`,
              id: `Sangat membantu! Persiapannya cepat dan ${a1M} ya.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Melatih ${n1W} (${n1M}), pola persiapan ～ておく (${ans2}おく), dan kata sifat ${a1W} (${a1M}).`,
        });
        break;
      }

      case 2: {
        // 3. Pengalaman (～たことがある)
        const ans1 = n1W;
        const ans2 = toTa(v1W, v1Cls);
        const ans3 = adjPastPolite(a1W, a1IsNa);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toTa(v2W, v2Cls), adjPastPolite(a2W, a2IsNa)],
          [n3W, toNai(v1W, v1Cls), '知っています']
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
              jp: `ええ、先週初めて___2___ことがありますよ。`,
              id: `Ya, minggu lalu saya pernah ${v1M} untuk pertama kalinya lho.`,
            },
            {
              speaker: 'A',
              jp: `そうなんですか。思っていたより___3___か。`,
              id: `Begitu ya. Apakah kemarin lebih ${a1M} daripada yang dikira?`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Pola pengalaman N4 memakai [V-た]ことがあります (${ans2}ことがあります) dengan ${n1W} dan bentuk lampau ${ans3}.`,
        });
        break;
      }

      case 3: {
        // 4. Saran (～たほうがいい)
        const ans1 = n1W;
        const ans2 = toTa(v1W, v1Cls);
        const ans3 = adjMod(a1W, a1IsNa);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toTe(v1W, v1Cls), adjMod(a2W, a2IsNa)],
          [n3W, toMasu(v2W, v2Cls), '無理な']
        );
        out.push({
          title: `${stageTitle} — Memberi Saran (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `${meta.partnerJp}、今度___1___について発表するんですが、不安で……。`,
              id: `${meta.partnerId}, nanti saya akan presentasi soal ${n1M}, tapi agak cemas...`,
            },
            {
              speaker: 'B',
              jp: `それなら、早めに___2___ほうがいいですよ。`,
              id: `Kalau begitu, sebaiknya lebih cepat ${v1M} ya.`,
            },
            {
              speaker: 'A',
              jp: `なるほど！___3___アドバイスをありがとうございます。`,
              id: `Begitu ya! Terima kasih atas saran yang ${a1M}.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Pola saran positif memakai [V-た]ほうがいい (${ans2}ほうがいい) serta modifikasi kata benda ${ans3}アドバイス.`,
        });
        break;
      }

      case 4: {
        // 5. Mencoba Melakukan (～てみる)
        const ans1 = n1W;
        const ans2 = `${toTe(v1W, v1Cls)}みます`;
        const ans3 = `${adjPlain(a1W, a1IsNa)}と`;
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, `${toTe(v2W, v2Cls)}しまいます`, `${adjPlain(a2W, a2IsNa)}と`],
          [n3W, toMasuPast(v1W, v1Cls), 'そうだと']
        );
        out.push({
          title: `${stageTitle} — Mencoba Hal Baru (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `この新しい___1___、もう試しましたか。`,
              id: `Apakah sudah mencoba ${n1M} yang baru ini?`,
            },
            {
              speaker: 'B',
              jp: `まだなんです。今日帰ったらさっそく___2___！`,
              id: `Belum nih. Hari ini setelah pulang akan langsung saya coba ${v1M}!`,
            },
            {
              speaker: 'A',
              jp: `ぜひ！きっと___3___思いますよ。`,
              id: `Silakan! Pasti kamu akan merasa itu ${a1M} kok.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Pola mencoba memakai ～てみます (${ans2}), dan opini memakai bentuk biasa + と思います (${ans3}思います).`,
        });
        break;
      }

      case 5: {
        // 6. Niat & Rencana (～ようと思っている)
        const ans1 = n1W;
        const ans2 = toVolitional(v1W, v1Cls);
        const ans3 = adjPolite(a1W);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toVolitional(v2W, v2Cls), adjPolite(a2W)],
          [n3W, toMasu(v1W, v1Cls), 'やめます']
        );
        out.push({
          title: `${stageTitle} — Niat Akhir Pekan (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `今度の週末は${meta.locationJp}で何をする予定ですか。`,
              id: `Akhir pekan nanti berencana melakukan apa di ${meta.locationId}?`,
            },
            {
              speaker: 'B',
              jp: `___1___を見ながら、ゆっくり___2___と思っています。`,
              id: `Sambil melihat ${n1M}, saya berniat untuk ${v1M} dengan santai.`,
            },
            {
              speaker: 'A',
              jp: `いいですね！週末の${meta.locationJp}は___3___よ。`,
              id: `Bagus sekali ya! ${meta.locationId} saat akhir pekan itu ${a1M} lho.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Pola niat memakai bentuk volitional (${ans2}) + と思っています, dikombinasikan dengan ${n1W} dan ${a1W}.`,
        });
        break;
      }

      case 6: {
        // 7. Alasan Sopan & Perbandingan (～ので / ～のほうが)
        const ans1 = n1W;
        const ans2 = `${adjMod(a1W, a1IsNa)}ので`;
        const ans3 = toMashou(v1W, v1Cls);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, `${adjMod(a2W, a2IsNa)}ので`, toMashou(v2W, v2Cls)],
          [n3W, toNai(v1W, v1Cls), '帰りました']
        );
        out.push({
          title: `${stageTitle} — Membandingkan Pilihan (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `${n2W}と___1___と、どちらを選んだらいいでしょうか。`,
              id: `Antara ${n2M} dan ${n1M}, sebaiknya pilih yang mana ya?`,
            },
            {
              speaker: 'B',
              jp: `${n1W}のほうが___2___、こちらのほうがいいと思います。`,
              id: `Karena ${n1M} lebih ${a1M}, menurut saya lebih baik yang ini.`,
            },
            {
              speaker: 'A',
              jp: `わかりました。じゃあ一緒に___3___。`,
              id: `Baik, mengerti. Kalau begitu mari kita ${v1M} bersama.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Alasan sopan ので memakai bentuk modifikasi (${ans2}), dan ajakan memakai ～ましょう (${ans3}).`,
        });
        break;
      }

      case 7: {
        // 8. Bentuk Syarat (～ば) & Perubahan (～になる)
        const ans1 = n1W;
        const ans2 = toBa(v1W, v1Cls);
        const ans3 = `${adjAdv(a1W, a1IsNa)}なります`;
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toBa(v2W, v2Cls), `${adjAdv(a2W, a2IsNa)}なります`],
          [n3W, toTe(v1W, v1Cls), '変わりません']
        );
        out.push({
          title: `${stageTitle} — Syarat & Hasil (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `どうすれば${meta.locationJp}の___1___をもっと良くできますか。`,
              id: `Bagaimana caranya agar ${n1M} di ${meta.locationId} bisa lebih baik?`,
            },
            {
              speaker: 'B',
              jp: `みんなで協力して___2___、きっとうまくいきますよ。`,
              id: `Jika semua bekerja sama dan ${v1M}, pasti akan berjalan lancar kok.`,
            },
            {
              speaker: 'A',
              jp: `そうですね。そうすればもっと___3___ね。`,
              id: `Benar juga ya. Dengan begitu akan menjadi lebih ${a1M} ya.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Bentuk syarat ～ば (${ans2}) dipasangkan dengan perubahan keadaan kata sifat + なります (${ans3}).`,
        });
        break;
      }

      case 8: {
        // 9. Keputusan Pribadi (～ことにする)
        const ans1 = n1W;
        const ans2 = `${v1W}ことに`;
        const ans3 = adjPolite(a1W);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, `${v2W}ことに`, adjPolite(a2W)],
          [n3W, `${toTa(v1W, v1Cls)}ばかり`, '反対です']
        );
        out.push({
          title: `${stageTitle} — Keputusan Baru (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `最近、___1___のことで何か新しい目標を決めましたか。`,
              id: `Akhir-akhir ini, apakah kamu menentukan target baru soal ${n1M}?`,
            },
            {
              speaker: 'B',
              jp: `はい、今月から毎週欠かさず___2___しました。`,
              id: `Ya, mulai bulan ini saya memutuskan untuk rutin ${v1M} setiap minggu.`,
            },
            {
              speaker: 'A',
              jp: `素晴らしいですね！その習慣はとても___3___。`,
              id: `Luar biasa! Kebiasaan itu sangat ${a1M}.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Pola keputusan pribadi adalah [V-kamus] + ことにしました (${ans2}しました).`,
        });
        break;
      }

      case 9: {
        // 10. Mudah Dilakukan (～やすい)
        const ans1 = n1W;
        const ans2 = `${toMasuStem(v1W, v1Cls)}やすい`;
        const ans3 = adjPastPolite(a1W, a1IsNa);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, `${toMasuStem(v2W, v2Cls)}にくい`, adjPastPolite(a2W, a2IsNa)],
          [n3W, toMasu(v1W, v1Cls), '難しすぎます']
        );
        out.push({
          title: `${stageTitle} — Kemudahan Cara (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `${meta.actorJp}、さっきの___1___の説明はどうでしたか。`,
              id: `${meta.actorId}, bagaimana penjelasan tentang ${n1M} barusan?`,
            },
            {
              speaker: 'B',
              jp: `手順がシンプルで、とても___2___と思いました。`,
              id: `Langkahnya sederhana, menurutku sangat mudah untuk ${v1M}.`,
            },
            {
              speaker: 'A',
              jp: `よかったです！思ったより___3___ね。`,
              id: `Syukurlah! Ternyata lebih ${a1M} daripada yang dikira ya.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Pola "mudah dilakukan" memakai akar ます + やすい (${ans2}).`,
        });
        break;
      }

      case 10: {
        // 11. Upaya / Kebiasaan (～ようにしている)
        const ans1 = n1W;
        const ans2 = `${v1W}ように`;
        const ans3 = adjTe(a1W, a1IsNa);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, `${v2W}ように`, adjTe(a2W, a2IsNa)],
          [n3W, toTa(v1W, v1Cls), '忘れて']
        );
        out.push({
          title: `${stageTitle} — Menjaga Kebiasaan (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `${meta.partnerJp}はいつも___1___の管理が上手ですね。`,
              id: `${meta.partnerId} selalu pandai mengatur soal ${n1M} ya.`,
            },
            {
              speaker: 'B',
              jp: `いいえ、メモを見て毎日___2___しているだけですよ。`,
              id: `Tidak kok, saya hanya berusaha ${v1M} setiap hari sambil melihat catatan.`,
            },
            {
              speaker: 'A',
              jp: `とても___3___、見習いたいです！`,
              id: `Sangat ${a1M}, saya ingin mencontohnya!`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Pola kebiasaan yang diusahakan: [V-kamus] + ようにしている (${ans2}している), diikuti bentuk ～て kata sifat (${ans3}).`,
        });
        break;
      }

      case 11: {
        // 12. Permintaan Sopan (～てもらえますか)
        const ans1 = n1W;
        const ans2 = `${toTe(v1W, v1Cls)}もらえますか`;
        const ans3 = adjPolite(a1W);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, `${toTe(v2W, v2Cls)}あげます`, adjPolite(a2W)],
          [n3W, toMasuPast(v1W, v1Cls), 'できません']
        );
        out.push({
          title: `${stageTitle} — Meminta Bantuan (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `すみません、今ちょっと___1___の件でお願いがあるんですが。`,
              id: `Permisi, sekarang saya ada sedikit permintaan mengenai ${n1M}.`,
            },
            {
              speaker: 'B',
              jp: `はい、何でしょうか。`,
              id: `Ya, ada apa ya?`,
            },
            {
              speaker: 'A',
              jp: `夕方までにこちらを___2___。本当に___3___。`,
              id: `Bisakah tolong ${v1M} yang ini sebelum sore? Ini benar-benar ${a1M}.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Meminta bantuan dengan sopan memakai [V-て]もらえますか (${ans2}).`,
        });
        break;
      }

      case 12: {
        // 13. Kabar Angin & Kemungkinan (～そうです / ～かもしれません)
        const ans1 = n1W;
        const ans2 = `${adjPlain(a1W, a1IsNa)}そうです`;
        const ans3 = `${v1W}かもしれません`;
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, `${adjPlain(a2W, a2IsNa)}そうです`, `${v2W}はずです`],
          [n3W, toMasuPast(v1W, v1Cls), 'ありません']
        );
        out.push({
          title: `${stageTitle} — Kabar & Dugaan (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `ニュースで見ましたが、${meta.locationJp}の___1___が話題ですね。`,
              id: `Saya lihat di berita, ${n1M} di ${meta.locationId} sedang jadi topik ya.`,
            },
            {
              speaker: 'B',
              jp: `ええ、行った人の話ではとても___2___よ。`,
              id: `Ya, menurut cerita orang yang pergi ke sana, katanya sangat ${a1M} lho.`,
            },
            {
              speaker: 'A',
              jp: `今週末は混むので、予定を変更して___3___ね。`,
              id: `Karena akhir pekan ini ramai, mungkin jadwal diubah dan kita akan ${v1M} ya.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Kabar angin memakai [bentuk biasa] + そうです (${ans2}), dan kemungkinan memakai [bentuk biasa] + かもしれません (${ans3}).`,
        });
        break;
      }

      case 13: {
        // 14. Perubahan Kemampuan (～ようになる)
        const ans1 = n1W;
        const ans2 = `${toPotential(v1W, v1Cls)}ように`;
        const ans3 = adjPolite(a1W);
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, `${toPotential(v2W, v2Cls)}ように`, adjPolite(a2W)],
          [n3W, toNai(v1W, v1Cls), 'やめました']
        );
        out.push({
          title: `${stageTitle} — Perkembangan Diri (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `${meta.actorJp}は前よりずっと___1___に詳しくなりましたね。`,
              id: `${meta.actorId} menjadi jauh lebih paham tentang ${n1M} daripada sebelumnya ya.`,
            },
            {
              speaker: 'B',
              jp: `ありがとうございます！最近やっと自分で___2___なりました。`,
              id: `Terima kasih! Akhir-akhir ini akhirnya saya jadi bisa ${v1M} sendiri.`,
            },
            {
              speaker: 'A',
              jp: `努力の成果が出て本当に___3___ね。`,
              id: `Hasil usahanya terlihat, benar-benar ${a1M} ya.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Perubahan kemampuan memakai bentuk potensial (${toPotential(v1W, v1Cls)}) + ようになりました.`,
        });
        break;
      }

      default: {
        // 15. Kondisi ～たら & Kesan ～すぎる
        const regAdj =
          stageAdjs.find((a) => canTakeSugiru(cleanPrimaryWord(a.w))) ?? a1;
        const regAdjW = cleanPrimaryWord(regAdj.w);
        const regAdjM = cleanPrimaryMeaning(regAdj.m).toLowerCase();
        const regAdjIsNa = isNaAdjective(getN4SubId(regAdj.w));
        const ans1 = n1W;
        const ans2 = toTara(v1W, v1Cls);
        const ans3 = `${adjStem(regAdjW, regAdjIsNa)}すぎる`;
        const distractors = ensureUniqueDialogDistractors(
          [ans1, ans2, ans3],
          [n2W, toTara(v2W, v2Cls), `${adjStem(a2W, a2IsNa)}すぎる`],
          [n3W, toMasu(v1W, v1Cls), 'ちょうどいい']
        );
        out.push({
          title: `${stageTitle} — Evaluasi & Situasi (${num})`,
          level,
          lines: [
            {
              speaker: 'A',
              jp: `さっき${meta.locationJp}で___1___をチェックしてきましたよ。`,
              id: `Barusan saya sudah mengecek ${n1M} di ${meta.locationId} lho.`,
            },
            {
              speaker: 'B',
              jp: `お疲れさまです！あとで___2___、もう一度確認しましょうか。`,
              id: `Terima kasih kerja kerasnya! Nanti kalau sudah ${v1M}, mau kita cek sekali lagi?`,
            },
            {
              speaker: 'A',
              jp: `いいですね。今のままだと少し___3___気がしますから。`,
              id: `Boleh juga. Karena kalau tetap seperti sekarang rasanya agak terlalu ${regAdjM}.`,
            },
          ],
          answers: [ans1, ans2, ans3],
          distractors,
          exp: `Pola pengandaian ～たら (${ans2}) dan tingkat berlebihan ～すぎる (${ans3}) pada kosakata ${n1W}.`,
        });
        break;
      }
    }

    slot++;
  }

  return out;
}
