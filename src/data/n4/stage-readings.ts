import type { QuizReadingRaw, QuizTopicVocabRef } from '@/data/quiz';
import type { N4VocabThemeResolved } from './vocab-themes';
import type { N4UnitStageMeta } from './stage-meta';
import {
  adjAdv,
  adjMod,
  adjPastPolite,
  adjPlain,
  adjStem,
  adjTe,
  cleanPrimaryMeaning,
  cleanPrimaryWord,
  isConjugatableVerb,
  isNaAdjective,
  toMasu,
  toMasuPast,
  toMasuStem,
  toPotential,
  toTa,
  toTe,
  verbClassFromSubId,
} from './jp-conjugate';
import {
  capitalizeId,
  getN4SubId,
  hashSeed,
  pickAt,
  shufflePairOptions,
  slotDifficulty,
  uniqueWords,
} from './stage-utils';

export const N4_READINGS_PER_STAGE = 15;

export function buildReadingsForStage(
  theme: N4VocabThemeResolved,
  stageVocab: QuizTopicVocabRef[],
  stageNum: number,
  seedContent: QuizReadingRaw[],
  meta: N4UnitStageMeta
): QuizReadingRaw[] {
  const out: QuizReadingRaw[] = [];

  // Keep hand-crafted seed reading on Stage 1 when provided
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
  const days = [
    { jp: '先週の土曜日', id: 'Sabtu minggu lalu' },
    { jp: '昨日の午後', id: 'kemarin siang' },
    { jp: '今月の初め', id: 'awal bulan ini' },
    { jp: '先日の日曜日', id: 'hari Minggu lalu' },
    { jp: '今週の水曜日', id: 'Rabu minggu ini' },
  ];
  const hours = [
    { jp: '午前十時', id: 'pukul 10 pagi' },
    { jp: '午後二時', id: 'pukul 2 siang' },
    { jp: '午後三時半', id: 'pukul 3.30 sore' },
    { jp: '午前九時半', id: 'pukul 9.30 pagi' },
    { jp: '夕方五時', id: 'pukul 5 sore' },
  ];

  let slot = 0;

  while (out.length < N4_READINGS_PER_STAGE) {
    const num = out.length + 1;
    const level = slotDifficulty(stageNum, slot);
    const seed = hashSeed(`${theme.id}-s${stageNum}-r-${slot}`);

    const n1 = pickAt(stageNouns, slot);
    const n2 = pickAt(stageNouns, slot + 1);
    const n3 = pickAt(stageNouns, slot + 2);
    const n4 = pickAt(stageNouns, slot + 3);
    const v1 = pickAt(stageVerbs, slot);
    const v2 = pickAt(stageVerbs, slot + 1);
    const v3 = pickAt(stageVerbs, slot + 2);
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
    const v1Cls = verbClassFromSubId(getN4SubId(v1.w));
    const v1Te = toTe(v1W, v1Cls);
    const v1Ta = toTa(v1W, v1Cls);
    const v1MasuPast = toMasuPast(v1W, v1Cls);
    const v1Pot = toPotential(v1W, v1Cls);
    const v1Stem = toMasuStem(v1W, v1Cls);

    const v2W = cleanPrimaryWord(v2.w);
    const v2M = cleanPrimaryMeaning(v2.m).toLowerCase();
    const v2Cls = verbClassFromSubId(getN4SubId(v2.w));
    const v2Masu = toMasu(v2W, v2Cls);

    const v3W = cleanPrimaryWord(v3.w);
    const v3M = cleanPrimaryMeaning(v3.m).toLowerCase();

    const a1W = cleanPrimaryWord(a1.w);
    const a1M = cleanPrimaryMeaning(a1.m).toLowerCase();
    const a1IsNa = isNaAdjective(getN4SubId(a1.w));
    const a1Plain = adjPlain(a1W, a1IsNa);
    const a1Mod = adjMod(a1W, a1IsNa);
    const a1Te = adjTe(a1W, a1IsNa);
    const a1Adv = adjAdv(a1W, a1IsNa);
    const a1Past = adjPastPolite(a1W, a1IsNa);

    const a2W = cleanPrimaryWord(a2.w);
    const a2M = cleanPrimaryMeaning(a2.m).toLowerCase();
    const a2IsNa = isNaAdjective(getN4SubId(a2.w));
    const a2Stem = adjStem(a2W, a2IsNa);

    const day = pickAt(days, stageNum + slot);
    const hr = pickAt(hours, stageNum + slot);
    const variant = slot % 15;

    switch (variant) {
      case 0: {
        // 1. Catatan Harian / Pengalaman
        const q1 = shufflePairOptions(
          `${n1W}について調べて${v1MasuPast}`,
          `Mencari tahu tentang ${n1M} dan ${v1M}`,
          [
            `${n3W}を売って帰りました`,
            `${n4W}を全部忘れてしまいました`,
            `一日中家で寝ていました`,
          ],
          [
            `Menjual ${n3M} lalu pulang`,
            `Melupakan semua ${n4M}`,
            `Tidur di rumah sepanjang hari`,
          ],
          seed ^ 0x11
        );
        const q2 = shufflePairOptions(
          `思っていた以上に${a1Plain}と感じた`,
          `Merasa lebih ${a1M} daripada yang dibayangkan`,
          [
            `つまらなくてすぐ帰った`,
            `${a2Stem}すぎて困った`,
            `何も分からなかった`,
          ],
          [
            `Bosan lalu langsung pulang`,
            `Terlalu ${a2M} sehingga kesulitan`,
            `Tidak mengerti apa-apa`,
          ],
          seed ^ 0x22
        );
        const q3 = shufflePairOptions(
          `${meta.partnerJp}と一緒に${n2W}を見て${v2Masu}`,
          `Melihat ${n2M} bersama ${meta.partnerId} dan ${v2M}`,
          [
            `もう二度と行かないことにした`,
            `${n3W}を全部捨てることにした`,
            `来月から別の国へ引っ越す`,
          ],
          [
            `Memutuskan tidak pergi lagi selamanya`,
            `Memutuskan membuang semua ${n3M}`,
            `Pindah ke negara lain bulan depan`,
          ],
          seed ^ 0x33
        );
        out.push({
          title: `${stageTitle} — Catatan ${meta.actorId} (${num})`,
          titleJp: `${meta.actorJp}の日記（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `${day.jp}、${meta.actorJp}は${meta.locationJp}へ行って、${n1W}について調べて${v1MasuPast}。前からずっと気になっていたので、時間をかけて確認することにしたのです。`,
              id: `${day.id}, ${meta.actorId} pergi ke ${meta.locationId} untuk mencari tahu tentang ${n1M} dan ${v1M}. Karena sudah penasaran sejak lama, ia memutuskan untuk meluangkan waktu mengeceknya.`,
            },
            {
              jp: `実際に体験してみると、思っていた以上に${a1Plain}と感じました。次は${meta.partnerJp}と一緒に${n2W}を見て、${v2W}予定です。`,
              id: `Setelah benar-benar mengalaminya, ia merasa lebih ${a1M} daripada yang dibayangkan. Berikutnya ia berencana melihat ${n2M} bersama ${meta.partnerId} dan ${v2M}.`,
            },
          ],
          questions: [
            {
              questionJp: `${day.jp}、${meta.actorJp}は${meta.locationJp}で何をしましたか。`,
              questionId: `${day.id}, apa yang dilakukan ${meta.actorId} di ${meta.locationId}?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Di paragraf pertama disebutkan ${n1W}について調べて${v1MasuPast}.`,
            },
            {
              questionJp: `${meta.actorJp}は体験してみてどう感じましたか。`,
              questionId: `Bagaimana perasaan ${meta.actorId} setelah mengalaminya?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Paragraf kedua menyebutkan 思っていた以上に${a1Plain}と感じました.`,
            },
            {
              questionJp: `${meta.actorJp}は次に何をする予定ですか。`,
              questionId: `Apa yang direncanakan ${meta.actorId} selanjutnya?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat terakhir menyatakan 次は${meta.partnerJp}と一緒に${n2W}を見て、${v2W}予定です.`,
            },
          ],
        });
        break;
      }

      case 1: {
        // 2. Email / Pesan ke Rekan
        const q1 = shufflePairOptions(
          `集合時間が${hr.jp}に変わったこと`,
          `Bahwa jam berkumpul berubah menjadi ${hr.id}`,
          [
            `イベントが中止になったこと`,
            `場所が外国に変わったこと`,
            `${meta.partnerJp}が休みになったこと`,
          ],
          [
            `Bahwa acara dibatalkan`,
            `Bahwa lokasinya pindah ke luar negeri`,
            `Bahwa ${meta.partnerId} libur`,
          ],
          seed ^ 0x101
        );
        const q2 = shufflePairOptions(
          `${n1W}を持ってきて${v1W}こと`,
          `Membawa ${n1M} dan ${v1M}`,
          [
            `${n3W}を全部捨てること`,
            `何も持たずに早く帰ること`,
            `${n4W}を自分で修理すること`,
          ],
          [
            `Membuang semua ${n3M}`,
            `Pulang cepat tanpa membawa apa pun`,
            `Memperbaiki ${n4M} sendiri`,
          ],
          seed ^ 0x102
        );
        const q3 = shufflePairOptions(
          `${n2W}について事前に準備しておく`,
          `Menyiapkan hal mengenai ${n2M} terlebih dahulu`,
          [
            `メールの返事を送らない`,
            `${meta.locationJp}へ行かない`,
            `明日まで何もしない`,
          ],
          [
            `Tidak membalas email`,
            `Tidak pergi ke ${meta.locationId}`,
            `Tidak melakukan apa pun sampai besok`,
          ],
          seed ^ 0x103
        );
        out.push({
          title: `${stageTitle} — Email Perubahan Jadwal (${num})`,
          titleJp: `${meta.partnerJp}へのメール（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `${meta.partnerJp}、お疲れさまです。明日の${meta.locationJp}での予定ですが、集合時間が${hr.jp}に変わりました。少し早くなったので、気をつけて来てくださいね。`,
              id: `${meta.partnerId}, terima kasih kerja kerasnya. Mengenai jadwal besok di ${meta.locationId}, jam berkumpul berubah menjadi ${hr.id}. Karena sedikit lebih awal, harap datang dengan hati-hati ya.`,
            },
            {
              jp: `当日は${n1W}を持ってきて、みんなで${v1W}予定です。私は${n2W}について事前に準備しておきますから、着いたら連絡してもらえますか。`,
              id: `Pada hari H rencananya kita membawa ${n1M} lalu ${v1M} bersama. Saya akan menyiapkan hal mengenai ${n2M} terlebih dahulu, jadi bisakah hubungi saya saat tiba?`,
            },
          ],
          questions: [
            {
              questionJp: `このメールで一番伝えたい変更点は何ですか。`,
              questionId: `Apa perubahan utama yang ingin disampaikan dalam email ini?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Pada paragraf pertama disebutkan 集合時間が${hr.jp}に変わりました.`,
            },
            {
              questionJp: `当日、${meta.partnerJp}たちに予定されていることは何ですか。`,
              questionId: `Apa yang dijadwalkan untuk dilakukan pada hari H?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Teks menyebutkan 当日は${n1W}を持ってきて、みんなで${v1W}予定です.`,
            },
            {
              questionJp: `メールを書いた人は、あらかじめ何をしておきますか。`,
              questionId: `Apa yang disiapkan terlebih dahulu oleh pengirim email?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Pengirim menulis 私は${n2W}について事前に準備しておきます.`,
            },
          ],
        });
        break;
      }

      case 2: {
        // 3. Pengumuman Resmi
        const q1 = shufflePairOptions(
          `${hr.jp}に${meta.locationJp}で開かれる`,
          `Diadakan pada ${hr.id} di ${meta.locationId}`,
          [
            `夜中の十二時に公園で開かれる`,
            `来年の冬に別の駅で開かれる`,
            `毎週日曜日の朝五時に開かれる`,
          ],
          [
            `Diadakan tengah malam pukul 12 di taman`,
            `Diadakan musim dingin tahun depan di stasiun lain`,
            `Diadakan setiap Minggu pukul 5 pagi`,
          ],
          seed ^ 0x201
        );
        const q2 = shufflePairOptions(
          `${n1W}を持参すること`,
          `Membawa ${n1M} sendiri`,
          [
            `${n3W}を五つ買うこと`,
            `参加費を十万円払うこと`,
            `事前にテストに合格すること`,
          ],
          [
            `Membeli lima buah ${n3M}`,
            `Membayar biaya 100.000 yen`,
            `Lulus ujian terlebih dahulu`,
          ],
          seed ^ 0x202
        );
        const q3 = shufflePairOptions(
          `受付で名前を伝えて申し込む`,
          `Mendaftar dengan menyebutkan nama di resepsionis`,
          [
            `予約なしで勝手に入る`,
            `手紙を外国へ送る`,
            `当日キャンセルする`,
          ],
          [
            `Masuk begitu saja tanpa reservasi`,
            `Mengirim surat ke luar negeri`,
            `Membatalkan pada hari H`,
          ],
          seed ^ 0x203
        );
        out.push({
          title: `${stageTitle} — Pengumuman Kegiatan (${num})`,
          titleJp: `${meta.locationJp}からのお知らせ（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `今度の土曜日、${hr.jp}より${meta.locationJp}で「${n1W}と${n2W}の体験会」を開きます。初めての方でも分かりやすいように、スタッフが丁寧に案内しながら${v1W}ことができます。`,
              id: `Sabtu nanti mulai ${hr.id} di ${meta.locationId} akan diadakan "Sesi Pengalaman ${capitalizeId(n1M)} dan ${capitalizeId(n2M)}". Agar mudah dipahami pemula sekalipun, Anda dapat ${v1M} sambil dipandu staf dengan ramah.`,
            },
            {
              jp: `参加は無料ですが、当日は${n1W}を持参してください。参加したい方は、前日までに受付で名前を伝えて申し込んでください。`,
              id: `Partisipasi gratis, tetapi harap membawa ${n1M} sendiri pada hari H. Bagi yang ingin ikut, silakan mendaftar dengan menyebutkan nama di resepsionis paling lambat sehari sebelumnya.`,
            },
          ],
          questions: [
            {
              questionJp: `この体験会はいつ、どこで開かれますか。`,
              questionId: `Kapan dan di mana sesi pengalaman ini diadakan?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Paragraf pertama mencantumkan ${hr.jp}より${meta.locationJp}で開きます.`,
            },
            {
              questionJp: `参加する人が当日持って行かなければならないものは何ですか。`,
              questionId: `Apa yang harus dibawa peserta pada hari H?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Pada paragraf kedua tertulis 当日は${n1W}を持参してください.`,
            },
            {
              questionJp: `参加したい人はどうすればいいですか。`,
              questionId: `Apa yang harus dilakukan orang yang ingin ikut serta?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Pengumuman meminta 受付で名前を伝えて申し込んでください.`,
            },
          ],
        });
        break;
      }

      case 3: {
        // 4. Wawancara Singkat
        const q1 = shufflePairOptions(
          `毎日少しの時間でも${v1W}ようにしている`,
          `Berusaha ${v1M} setiap hari meski sebentar`,
          [
            `月に一度だけ${v2W}`,
            `休みの日しか勉強しない`,
            `誰にも相談しないで一人で決める`,
          ],
          [
            `Hanya ${v2M} sebulan sekali`,
            `Hanya belajar di hari libur`,
            `Memutuskan sendiri tanpa berkonsultasi`,
          ],
          seed ^ 0x301
        );
        const q2 = shufflePairOptions(
          `${a1Te}飽きないから`,
          `Karena ${a1M} dan tidak membosankan`,
          [
            `誰かに無理やり頼まれたから`,
            `${a2Stem}すぎるから`,
            `ほかにすることがないから`,
          ],
          [
            `Karena dipaksa oleh seseorang`,
            `Karena terlalu ${a2M}`,
            `Karena tidak ada hal lain untuk dilakukan`,
          ],
          seed ^ 0x302
        );
        const q3 = shufflePairOptions(
          `${n2W}についてももっと詳しくなって${v2W}こと`,
          `Menjadi lebih paham tentang ${n2M} dan ${v2M}`,
          [
            `今の趣味をすぐやめること`,
            `${n3W}を全部処分すること`,
            `来年仕事を辞めて休むこと`,
          ],
          [
            `Segera menghentikan hobi saat ini`,
            `Menyingkirkan semua ${n3M}`,
            `Berhenti kerja dan istirahat tahun depan`,
          ],
          seed ^ 0x303
        );
        out.push({
          title: `${stageTitle} — Wawancara ${meta.actorId} (${num})`,
          titleJp: `${meta.actorJp}へのインタビュー（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `「私が${n1W}に興味を持ったのは二年前のことです。上手になるために、毎日少しの時間でも${v1W}ようにしています。」と${meta.actorJp}は笑顔で話してくれました。`,
              id: `"Saya mulai tertarik pada ${n1M} dua tahun lalu. Agar menjadi mahir, saya berusaha ${v1M} setiap hari walau hanya sebentar," cerita ${meta.actorId} sambil tersenyum.`,
            },
            {
              jp: `続けている理由を聞くと、「とても${a1Te}飽きないからです」と答えました。これからは${n2W}についてももっと詳しくなって、${v2W}ことが目標だそうです。`,
              id: `Saat ditanya alasannya terus menekuninya, ia menjawab, "Karena sangat ${a1M} dan tidak membosankan." Ke depannya, targetnya adalah menjadi lebih paham soal ${n2M} dan ${v2M}.`,
            },
          ],
          questions: [
            {
              questionJp: `${meta.actorJp}は上手になるためにどんな工夫をしていますか。`,
              questionId: `Upaya apa yang dilakukan ${meta.actorId} agar menjadi mahir?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Teks menyatakan 毎日少しの時間でも${v1W}ようにしています.`,
            },
            {
              questionJp: `${meta.actorJp}が今も続けている理由は何ですか。`,
              questionId: `Mengapa ${meta.actorId} masih melanjutkannya hingga sekarang?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Ia menjawab とても${a1Te}飽きないからです.`,
            },
            {
              questionJp: `${meta.actorJp}のこれからの目標は何ですか。`,
              questionId: `Apa target ${meta.actorId} ke depannya?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat terakhir menyatakan ${n2W}についてももっと詳しくなって、${v2W}ことが目標だそうです.`,
            },
          ],
        });
        break;
      }

      case 4: {
        // 5. Ulasan & Perbandingan
        const q1 = shufflePairOptions(
          `${n1W}のほうが${a1Te}使いやすい`,
          `${capitalizeId(n1M)} lebih ${a1M} dan mudah dipakai`,
          [
            `${n2W}のほうがずっと安くて軽い`,
            `どちらもまったく同じだった`,
            `${n3W}が一番問題が多かった`,
          ],
          [
            `${capitalizeId(n2M)} jauh lebih murah dan ringan`,
            `Keduanya sama persis`,
            `${capitalizeId(n3M)} punya paling banyak masalah`,
          ],
          seed ^ 0x401
        );
        const q2 = shufflePairOptions(
          `初めての人でも${v1Stem}やすい点`,
          `Fakta bahwa pemula pun mudah ${v1M}`,
          [
            `色が黒くて重すぎる点`,
            `値段が三倍高い点`,
            `どこにも売っていない点`,
          ],
          [
            `Fakta bahwa warnanya hitam dan terlalu berat`,
            `Fakta bahwa harganya tiga kali lipat`,
            `Fakta bahwa tidak dijual di mana pun`,
          ],
          seed ^ 0x402
        );
        const q3 = shufflePairOptions(
          `${n2W}より${n1W}をおすすめしている`,
          `Merekomendasikan ${n1M} daripada ${n2M}`,
          [
            `どちらも買わないほうがいいと言っている`,
            `${n4W}だけを選ぶように言っている`,
            `自分で作るべきだと言っている`,
          ],
          [
            `Mengatakan sebaiknya tidak membeli keduanya`,
            `Mengatakan agar hanya memilih ${n4M}`,
            `Mengatakan harus membuatnya sendiri`,
          ],
          seed ^ 0x403
        );
        out.push({
          title: `${stageTitle} — Ulasan Perbandingan (${num})`,
          titleJp: `${n1W}と${n2W}の比較レビュー（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `${meta.locationJp}で${n1W}と${n2W}の両方を比べてみました。${n2W}も悪くありませんでしたが、実際に試すと${n1W}のほうが${a1Te}使いやすいと感じました。`,
              id: `Saya membandingkan ${n1M} dan ${n2M} di ${meta.locationId}. ${capitalizeId(n2M)} juga tidak buruk, tetapi setelah dicoba langsung saya merasa ${n1M} lebih ${a1M} dan mudah dipakai.`,
            },
            {
              jp: `特に気に入ったのは、初めての人でも${v1Stem}やすい点です。これから選ぶ人には、${n2W}より${n1W}をおすすめします。`,
              id: `Hal yang paling saya sukai adalah pemula sekalipun mudah untuk ${v1M}. Bagi orang yang akan memilih nanti, saya merekomendasikan ${n1M} daripada ${n2M}.`,
            },
          ],
          questions: [
            {
              questionJp: `筆者は比べてみてどう思いましたか。`,
              questionId: `Apa pendapat penulis setelah membandingkan keduanya?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Penulis menyatakan ${n1W}のほうが${a1Te}使いやすいと感じました.`,
            },
            {
              questionJp: `筆者が特に気に入った点はどこですか。`,
              questionId: `Bagian mana yang paling disukai oleh penulis?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Di paragraf kedua tertulis 初めての人でも${v1Stem}やすい点です.`,
            },
            {
              questionJp: `筆者はこれから選ぶ人に何をおすすめしていますか。`,
              questionId: `Apa yang direkomendasikan penulis untuk orang yang akan memilih?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat penutup menyatakan ${n2W}より${n1W}をおすすめします.`,
            },
          ],
        });
        break;
      }

      case 5: {
        // 6. Masalah & Solusi
        const q1 = shufflePairOptions(
          `${n1W}のことで困ってしまった`,
          `Mengalami kesulitan mengenai ${n1M}`,
          [
            `電車に乗り遅れて帰れなくなった`,
            `財布を落として警察へ行った`,
            `約束の日に寝坊してしまった`,
          ],
          [
            `Ketinggalan kereta dan tidak bisa pulang`,
            `Menjatuhkan dompet lalu pergi ke kantor polisi`,
            `Kesiangan di hari janji temu`,
          ],
          seed ^ 0x501
        );
        const q2 = shufflePairOptions(
          `先に${v1Ta}ほうがいいとアドバイスした`,
          `Memberi saran agar sebaiknya ${v1M} terlebih dahulu`,
          [
            `もう諦めたほうがいいと言った`,
            `すぐ帰ったほうがいいと言った`,
            `誰にも言わないほうがいいと言った`,
          ],
          [
            `Mengatakan sebaiknya menyerah saja`,
            `Mengatakan sebaiknya langsung pulang`,
            `Mengatakan sebaiknya tidak bilang siapa-siapa`,
          ],
          seed ^ 0x502
        );
        const q3 = shufflePairOptions(
          `無事に解決して${a1Adv}なった`,
          `Berhasil terselesaikan dan menjadi ${a1M}`,
          [
            `さらに問題が大きくなった`,
            `結局解決できなかった`,
            `${n2W}をなくしてしまった`,
          ],
          [
            `Masalahnya justru makin besar`,
            `Akhirnya tidak bisa diselesaikan`,
            `Kehilangan ${n2M}`,
          ],
          seed ^ 0x503
        );
        out.push({
          title: `${stageTitle} — Mengatasi Kendala (${num})`,
          titleJp: `困ったときの相談（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `${day.jp}、${meta.actorJp}は${meta.locationJp}で${n1W}のことで困ってしまいました。自分一人で何度やり直しても、うまくいかなかったからです。`,
              id: `${day.id}, ${meta.actorId} mengalami kesulitan mengenai ${n1M} di ${meta.locationId}. Karena walau diulang berkali-kali sendirian tetap tidak berhasil.`,
            },
            {
              jp: `そこで${meta.partnerJp}に相談すると、「先に${v1Ta}ほうがいいよ」とアドバイスしてくれました。そのとおりにしたら、無事に解決してとても${a1Adv}なりました。`,
              id: `Lalu saat berkonsultasi dengan ${meta.partnerId}, ia memberi saran, "Sebaiknya ${v1M} dulu lho." Setelah melakukannya, masalah terselesaikan dengan baik dan menjadi sangat ${a1M}.`,
            },
          ],
          questions: [
            {
              questionJp: `${day.jp}、${meta.actorJp}にどんな問題がありましたか。`,
              questionId: `Masalah apa yang dialami ${meta.actorId} pada ${day.id}?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Paragraf pertama menjelaskan ${n1W}のことで困ってしまいました.`,
            },
            {
              questionJp: `${meta.partnerJp}はどんなアドバイスをしましたか。`,
              questionId: `Saran apa yang diberikan oleh ${meta.partnerId}?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `${meta.partnerId} menyarankan 先に${v1Ta}ほうがいいよ.`,
            },
            {
              questionJp: `アドバイスのとおりにした結果、どうなりましたか。`,
              questionId: `Bagaimana hasilnya setelah mengikuti saran tersebut?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat terakhir menyatakan 無事に解決してとても${a1Adv}なりました.`,
            },
          ],
        });
        break;
      }

      case 6: {
        // 7. Laporan Kegiatan / Survei
        const q1 = shufflePairOptions(
          `${meta.locationJp}の${n1W}について調査した`,
          `Meneliti tentang ${n1M} di ${meta.locationId}`,
          [
            `外国の料理の作り方を調査した`,
            `古い映画の歴史を調査した`,
            `駅の電車の本数を数えた`,
          ],
          [
            `Meneliti cara memasak makanan luar negeri`,
            `Meneliti sejarah film lama`,
            `Menghitung jumlah kereta di stasiun`,
          ],
          seed ^ 0x601
        );
        const q2 = shufflePairOptions(
          `${n1W}がとても${a1Plain}という意見`,
          `Pendapat bahwa ${n1M} sangat ${a1M}`,
          [
            `${n3W}がまったく役に立たないという意見`,
            `誰も興味がないという意見`,
            `値段が高すぎるという意見`,
          ],
          [
            `Pendapat bahwa ${n3M} sama sekali tidak berguna`,
            `Pendapat bahwa tidak ada yang tertarik`,
            `Pendapat bahwa harganya terlalu mahal`,
          ],
          seed ^ 0x602
        );
        const q3 = shufflePairOptions(
          `来週までに${n2W}を改善して${v2W}`,
          `Memperbaiki ${n2M} dan ${v2M} sebelum minggu depan`,
          [
            `調査を途中でやめる`,
            `レポートを提出しない`,
            `別のチームに全部任せる`,
          ],
          [
            `Menghentikan survei di tengah jalan`,
            `Tidak mengumpulkan laporan`,
            `Menyerahkan semuanya ke tim lain`,
          ],
          seed ^ 0x603
        );
        out.push({
          title: `${stageTitle} — Laporan Survei Tim (${num})`,
          titleJp: `グループ調査レポート（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `私たちのグループは今週、${meta.locationJp}の${n1W}について二十人にアンケート調査を行いました。その結果、${n1W}がとても${a1Plain}という意見が一番多かったです。`,
              id: `Kelompok kami minggu ini melakukan survei kuesioner terhadap 20 orang mengenai ${n1M} di ${meta.locationId}. Hasilnya, pendapat bahwa ${n1M} sangat ${a1M} adalah yang paling banyak.`,
            },
            {
              jp: `一方で、${n2W}についてはもっと分かりやすくしてほしいという声もありました。来週までに${n2W}を改善して、みんなで${v2W}予定です。`,
              id: `Di sisi lain, ada juga masukan agar ${n2M} dibuat lebih mudah dipahami. Sebelum minggu depan kami berencana memperbaiki ${n2M} dan ${v2M} bersama.`,
            },
          ],
          questions: [
            {
              questionJp: `グループは何について調査しましたか。`,
              questionId: `Tentang apa kelompok tersebut melakukan survei?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Paragraf pertama menyebutkan ${meta.locationJp}の${n1W}についてアンケート調査を行いました.`,
            },
            {
              questionJp: `アンケートで一番多かった意見は何ですか。`,
              questionId: `Pendapat apa yang paling banyak muncul dalam kuesioner?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Hasil terbanyak adalah ${n1W}がとても${a1Plain}という意見.`,
            },
            {
              questionJp: `来週までにグループは何をする予定ですか。`,
              questionId: `Apa yang direncanakan kelompok sebelum minggu depan?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Di akhir laporan tertulis 来週までに${n2W}を改善して、みんなで${v2W}予定です.`,
            },
          ],
        });
        break;
      }

      case 7: {
        // 8. Rencana Akhir Pekan & Cadangan Cuaca
        const q1 = shufflePairOptions(
          `${meta.locationJp}へ行って${n1W}を見ながら${v1W}`,
          `Pergi ke ${meta.locationId} untuk ${v1M} sambil melihat ${n1M}`,
          [
            `一日中図書館でテスト勉強する`,
            `遠くの山へ一人で登る`,
            `家でテレビを見ながら寝る`,
          ],
          [
            `Belajar ujian di perpustakaan seharian`,
            `Mendaki gunung jauh sendirian`,
            `Tidur sambil menonton TV di rumah`,
          ],
          seed ^ 0x701
        );
        const q2 = shufflePairOptions(
          `近くで${n2W}を買ってから${v2W}`,
          `Membeli ${n2M} di dekat situ lalu ${v2M}`,
          [
            `午前中だけで解散する`,
            `すぐ実家へ帰る`,
            `何も食べずに歩き続ける`,
          ],
          [
            `Bubar pada pagi hari saja`,
            `Langsung pulang ke kampung halaman`,
            `Terus berjalan tanpa makan apa pun`,
          ],
          seed ^ 0x702
        );
        const q3 = shufflePairOptions(
          `室内で${n3W}についてゆっくり話す`,
          `Berbincang santai tentang ${n3M} di dalam ruangan`,
          [
            `雨の中でも外で走る`,
            `約束を全部キャンセルする`,
            `傘を持たずに出かける`,
          ],
          [
            `Tetap berlari di luar meski hujan`,
            `Membatalkan semua janji`,
            `Pergi keluar tanpa membawa payung`,
          ],
          seed ^ 0x703
        );
        out.push({
          title: `${stageTitle} — Rencana Akhir Pekan (${num})`,
          titleJp: `週末のスケジュール（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `今度の日曜日、${meta.actorJp}と${meta.partnerJp}は${meta.locationJp}へ出かける計画を立てました。午前中は${n1W}を見ながら${v1W}つもりです。`,
              id: `Hari Minggu nanti, ${meta.actorId} dan ${meta.partnerId} menyusun rencana pergi ke ${meta.locationId}. Pada pagi hari mereka berniat ${v1M} sambil melihat ${n1M}.`,
            },
            {
              jp: `午後になったら、近くで${n2W}を買ってから${v2W}予定です。もし雨が降ったら、予定を変えて室内で${n3W}についてゆっくり話すことにしました。`,
              id: `Saat siang tiba, mereka berencana membeli ${n2M} di dekat situ lalu ${v2M}. Jika turun hujan, mereka memutuskan mengubah rencana dan berbincang santai soal ${n3M} di dalam ruangan.`,
            },
          ],
          questions: [
            {
              questionJp: `二人は午前中に何をするつもりですか。`,
              questionId: `Apa yang berniat dilakukan keduanya pada pagi hari?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Teks menyebutkan 午前中は${n1W}を見ながら${v1W}つもりです.`,
            },
            {
              questionJp: `午後になってからの予定は何ですか。`,
              questionId: `Apa rencana mereka setelah masuk siang hari?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Paragraf kedua menyatakan 午後になったら、近くで${n2W}を買ってから${v2W}予定です.`,
            },
            {
              questionJp: `もし雨が降ったら、どうすることにしましたか。`,
              questionId: `Jika turun hujan, apa yang mereka putuskan?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat terakhir menjelaskan 室内で${n3W}についてゆっくり話すことにしました.`,
            },
          ],
        });
        break;
      }

      case 8: {
        // 9. Tips & Panduan Praktis
        const q1 = shufflePairOptions(
          `最初に${n1W}をしっかり確認すること`,
          `Pertama-tama mengecek ${n1M} dengan teliti`,
          [
            `説明を読まずにすぐ始めること`,
            `${n3W}を全部隠しておくこと`,
            `急いで終わらせること`,
          ],
          [
            `Langsung mulai tanpa membaca penjelasan`,
            `Menyembunyikan semua ${n3M}`,
            `Menyelesaikannya dengan terburu-buru`,
          ],
          seed ^ 0x801
        );
        const q2 = shufflePairOptions(
          `慌てて失敗しないように、順番に${v1W}こと`,
          `Agar tidak panik dan gagal, ${v1M} secara berurutan`,
          [
            `一度に全部まとめてやること`,
            `途中でやめてしまうこと`,
            `メモを取らないで覚えること`,
          ],
          [
            `Melakukan semuanya sekaligus`,
            `Berhenti di tengah jalan`,
            `Menghafal tanpa mencatat`,
          ],
          seed ^ 0x802
        );
        const q3 = shufflePairOptions(
          `誰でも${a1Adv}${v2W}ことができる`,
          `Siapa pun dapat ${v2M} dengan ${a1M}`,
          [
            `時間が三倍長くかかる`,
            `必ず専門家に頼まなければならない`,
            `${n2W}が使えなくなる`,
          ],
          [
            `Memakan waktu tiga kali lebih lama`,
            `Harus selalu meminta bantuan ahli`,
            `${capitalizeId(n2M)} menjadi tidak bisa dipakai`,
          ],
          seed ^ 0x803
        );
        out.push({
          title: `${stageTitle} — Panduan Praktis (${num})`,
          titleJp: `うまく進めるコツ（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `${meta.locationJp}で${n1W}を上手に扱うには、いくつか大切なコツがあります。まず最初に、${n1W}の状態をしっかり確認してから始めてください。`,
              id: `Untuk menangani ${n1M} dengan baik di ${meta.locationId}, ada beberapa tips penting. Pertama-tama, mulailah setelah mengecek kondisi ${n1M} dengan teliti.`,
            },
            {
              jp: `次に、慌てて失敗しないように、一つずつ順番に${v1W}ことが大切です。この手順を守れば、誰でも${a1Adv}${v2W}ことができますよ。`,
              id: `Selanjutnya, agar tidak panik dan gagal, penting untuk ${v1M} satu per satu secara berurutan. Jika mengikuti langkah ini, siapa pun dapat ${v2M} dengan ${a1M} lho.`,
            },
          ],
          questions: [
            {
              questionJp: `まず最初に何をするべきだと書いてありますか。`,
              questionId: `Apa yang tertulis harus dilakukan pertama kali?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Teks menyarankan まず最初に、${n1W}の状態をしっかり確認してから始めてください.`,
            },
            {
              questionJp: `失敗しないために何が大切ですか。`,
              questionId: `Apa yang penting dilakukan agar tidak gagal?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Paragraf kedua menyebutkan 慌てて失敗しないように、一つずつ順番に${v1W}ことが大切です.`,
            },
            {
              questionJp: `この手順を守るとどうなりますか。`,
              questionId: `Apa yang terjadi jika mematuhi langkah-langkah ini?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat penutup menyatakan 誰でも${a1Adv}${v2W}ことができますよ.`,
            },
          ],
        });
        break;
      }

      case 9: {
        // 10. Memo Pesan Singkat
        const q1 = shufflePairOptions(
          `${n1W}を確認して${v1Te}おいたこと`,
          `Sudah mengecek ${n1M} dan ${v1M} terlebih dahulu`,
          [
            `${n3W}を全部捨ててしまったこと`,
            `鍵をなくして中に入れないこと`,
            `明日まで戻らないこと`,
          ],
          [
            `Sudah membuang semua ${n3M}`,
            `Kehilangan kunci dan tidak bisa masuk`,
            `Tidak akan kembali sampai besok`,
          ],
          seed ^ 0x901
        );
        const q2 = shufflePairOptions(
          `${hr.jp}ごろに${meta.locationJp}へ戻る`,
          `Kembali ke ${meta.locationId} sekitar ${hr.id}`,
          [
            `今日はもう戻らない`,
            `来週の月曜日に戻る`,
            `夜遅くに駅へ行く`,
          ],
          [
            `Hari ini tidak kembali lagi`,
            `Kembali hari Senin minggu depan`,
            `Pergi ke stasiun larut malam`,
          ],
          seed ^ 0x902
        );
        const q3 = shufflePairOptions(
          `戻ったら${n2W}を見ながら一緒に${v2W}`,
          `Setelah kembali, ${v2M} bersama sambil melihat ${n2M}`,
          [
            `${n4W}を一人で片付けて帰る`,
            `メモを捨てて寝る`,
            `電話をかけないで待つ`,
          ],
          [
            `Membereskan ${n4M} sendirian lalu pulang`,
            `Membuang memo lalu tidur`,
            `Menunggu tanpa menelepon`,
          ],
          seed ^ 0x903
        );
        out.push({
          title: `${stageTitle} — Memo Singkat (${num})`,
          titleJp: `机の上の伝言メモ（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `${meta.actorJp}へ。さっき少し出かける前に、頼まれていた${n1W}を確認して${v1Te}おきました。とても${a1Past}ので、安心して大丈夫ですよ。`,
              id: `Untuk ${meta.actorId}. Barusan sebelum keluar sebentar, saya sudah mengecek ${n1M} yang diminta dan ${v1M} terlebih dahulu. Karena sangat ${a1M}, kamu bisa tenang kok.`,
            },
            {
              jp: `用事が終わったら${hr.jp}ごろに${meta.locationJp}へ戻ります。戻ったら、${n2W}を見ながら一緒に${v2W}ことにしましょう。— ${meta.partnerJp}`,
              id: `Setelah urusan selesai saya akan kembali ke ${meta.locationId} sekitar ${hr.id}. Setelah kembali, mari kita ${v2M} bersama sambil melihat ${n2M}. — ${meta.partnerId}`,
            },
          ],
          questions: [
            {
              questionJp: `${meta.partnerJp}は出かける前に何をしておきましたか。`,
              questionId: `Apa yang sudah dilakukan ${meta.partnerId} sebelum keluar?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Memo menjelaskan ${n1W}を確認して${v1Te}おきました.`,
            },
            {
              questionJp: `${meta.partnerJp}はいつ戻る予定ですか。`,
              questionId: `Kapan ${meta.partnerId} berencana kembali?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Tertulis ${hr.jp}ごろに${meta.locationJp}へ戻ります.`,
            },
            {
              questionJp: `${meta.partnerJp}が戻ったあと、二人は何をする予定ですか。`,
              questionId: `Setelah ${meta.partnerId} kembali, apa yang akan mereka lakukan?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat terakhir menyatakan ${n2W}を見ながら一緒に${v2W}ことにしましょう.`,
            },
          ],
        });
        break;
      }

      case 10: {
        // 11. Cerita Perkembangan Diri (～ようになる)
        const q1 = shufflePairOptions(
          `半年前の最初は${v1Stem}にくくて苦労した`,
          `Enam bulan lalu awalnya sulit ${v1M} dan bersusah payah`,
          [
            `最初から何でも完璧にできた`,
            `一度も練習しなかった`,
            `${n3W}が嫌いで辞めてしまった`,
          ],
          [
            `Sejak awal bisa melakukan semuanya dengan sempurna`,
            `Tidak pernah berlatih sekali pun`,
            `Membenci ${n3M} lalu berhenti`,
          ],
          seed ^ 0xa01
        );
        const q2 = shufflePairOptions(
          `自分でスムーズに${v1Pot}ようになった`,
          `Menjadi bisa ${v1M} sendiri dengan lancar`,
          [
            `まったく上達しなかった`,
            `前よりも忘れてしまった`,
            `${meta.partnerJp}に全部やってもらっている`,
          ],
          [
            `Sama sekali tidak mengalami kemajuan`,
            `Justru lebih lupa dibanding sebelumnya`,
            `Meminta ${meta.partnerId} mengerjakan semuanya`,
          ],
          seed ^ 0xa02
        );
        const q3 = shufflePairOptions(
          `${meta.locationJp}での時間が前より${a1Adv}なった`,
          `Waktu di ${meta.locationId} menjadi lebih ${a1M} dari sebelumnya`,
          [
            `毎日とてもつまらなくなった`,
            `もう${n1W}を使わなくなった`,
            `友達と会えなくなった`,
          ],
          [
            `Setiap hari menjadi sangat membosankan`,
            `Sudah tidak memakai ${n1M} lagi`,
            `Tidak bisa bertemu teman lagi`,
          ],
          seed ^ 0xa03
        );
        out.push({
          title: `${stageTitle} — Perkembangan Kemampuan (${num})`,
          titleJp: `できるようになったこと（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `半年前、私が${n1W}の練習を始めたばかりのころは、思うように${v1Stem}にくくて本当に苦労しました。何度も諦めそうになりましたが、少しずつ続けることにしました。`,
              id: `Enam bulan lalu, saat saya baru mulai berlatih soal ${n1M}, rasanya sulit ${v1M} sesuai keinginan dan sungguh bersusah payah. Berkali-kali hampir menyerah, tetapi saya memutuskan terus sedikit demi sedikit.`,
            },
            {
              jp: `そのおかげで、今では自分でスムーズに${v1Pot}ようになりました。自信がついて、${meta.locationJp}での時間が前よりずっと${a1Adv}なりました。`,
              id: `Berkat itu, sekarang saya sudah bisa ${v1M} sendiri dengan lancar. Rasa percaya diri tumbuh, dan waktu di ${meta.locationId} menjadi jauh lebih ${a1M} dari sebelumnya.`,
            },
          ],
          questions: [
            {
              questionJp: `半年前の最初、筆者はどうでしたか。`,
              questionId: `Bagaimana kondisi penulis di awal enam bulan lalu?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Paragraf pertama menyebutkan 思うように${v1Stem}にくくて本当に苦労しました.`,
            },
            {
              questionJp: `練習を続けた結果、今どうなりましたか。`,
              questionId: `Setelah terus berlatih, bagaimana keadaannya sekarang?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Paragraf kedua menyatakan 今では自分でスムーズに${v1Pot}ようになりました.`,
            },
            {
              questionJp: `自信がついてから、どんな変化がありましたか。`,
              questionId: `Perubahan apa yang terjadi setelah rasa percaya diri tumbuh?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat terakhir menjelaskan ${meta.locationJp}での時間が前よりずっと${a1Adv}なりました.`,
            },
          ],
        });
        break;
      }

      case 11: {
        // 12. Undangan Acara
        const q1 = shufflePairOptions(
          `${n1W}をテーマにした交流会`,
          `Acara temu ramah bertema ${n1M}`,
          [
            `静かに試験を受ける会`,
            `引っ越しの荷物を運ぶ会`,
            `古い本を売るバザー`,
          ],
          [
            `Sesi ujian yang hening`,
            `Kegiatan memindahkan barang pindahan`,
            `Bazar menjual buku bekas`,
          ],
          seed ^ 0xb01
        );
        const q2 = shufflePairOptions(
          `${n2W}と飲み物を用意しておく`,
          `Menyiapkan ${n2M} dan minuman terlebih dahulu`,
          [
            `何も用意しない`,
            `参加者全員に料理を作らせる`,
            `${n3W}だけを販売する`,
          ],
          [
            `Tidak menyiapkan apa pun`,
            `Menyuruh semua peserta memasak`,
            `Hanya menjual ${n3M}`,
          ],
          seed ^ 0xb02
        );
        const q3 = shufflePairOptions(
          `出席できるかどうか金曜日までに返事する`,
          `Membalas paling lambat hari Jumat apakah bisa hadir`,
          [
            `返事をしないで当日行く`,
            `一ヶ月後に連絡する`,
            `招待状を別の人にあげる`,
          ],
          [
            `Datang di hari H tanpa membalas`,
            `Menghubungi satu bulan lagi`,
            `Memberikan undangan ke orang lain`,
          ],
          seed ^ 0xb03
        );
        out.push({
          title: `${stageTitle} — Undangan Acara (${num})`,
          titleJp: `交流会のご案内（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `来週の土曜日、${hr.jp}から${meta.locationJp}で${n1W}をテーマにした交流会を開きます。参加者みんなで楽しく${v1W}時間を予定しています。`,
              id: `Sabtu minggu depan mulai ${hr.id} di ${meta.locationId} akan diadakan acara temu ramah bertema ${n1M}. Dijadwalkan ada sesi untuk ${v1M} dengan menyenangkan bersama seluruh peserta.`,
            },
            {
              jp: `こちらで${n2W}と飲み物を用意しておきますので、手ぶらで来ていただいて構いません。出席できるかどうか、金曜日までに返事をください。`,
              id: `Dari pihak kami akan menyiapkan ${n2M} dan minuman terlebih dahulu, jadi silakan datang tanpa membawa apa-apa. Mohon beri balasan paling lambat hari Jumat apakah Anda bisa hadir.`,
            },
          ],
          questions: [
            {
              questionJp: `来週の土曜日に開かれるのはどんな会ですか。`,
              questionId: `Acara seperti apa yang diadakan Sabtu minggu depan?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Teks menjelaskan ${n1W}をテーマにした交流会を開きます.`,
            },
            {
              questionJp: `主催者側は何を用意しておきますか。`,
              questionId: `Apa yang disiapkan oleh pihak penyelenggara?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Paragraf kedua menyebutkan ${n2W}と飲み物を用意しておきます.`,
            },
            {
              questionJp: `この案内を受け取った人は何をしなければなりませんか。`,
              questionId: `Apa yang harus dilakukan penerima undangan ini?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat penutup meminta 出席できるかどうか、金曜日までに返事をください.`,
            },
          ],
        });
        break;
      }

      case 12: {
        // 13. Artikel Majalah / Kolom Tren
        const q1 = shufflePairOptions(
          `${a1Mod}${n1W}が注目されていること`,
          `Bahwa ${n1M} yang ${a1M} sedang menjadi perhatian`,
          [
            `${n3W}がまったく売れなくなったこと`,
            `すべての店が閉まったこと`,
            `人々が外出をやめたこと`,
          ],
          [
            `Bahwa ${n3M} sama sekali tidak laku lagi`,
            `Bahwa semua toko telah tutup`,
            `Bahwa orang-orang berhenti keluar rumah`,
          ],
          seed ^ 0xc01
        );
        const q2 = shufflePairOptions(
          `忙しい毎日でも手軽に${v1W}ことができるから`,
          `Karena di hari sibuk pun dapat ${v1M} dengan mudah`,
          [
            `法律で必ず使うように決まったから`,
            `無料で配られているから`,
            `他に選択肢がないから`,
          ],
          [
            `Karena diwajibkan oleh hukum`,
            `Karena dibagikan gratis`,
            `Karena tidak ada pilihan lain`,
          ],
          seed ^ 0xc02
        );
        const q3 = shufflePairOptions(
          `今後も${n2W}と合わせてさらに広がるはずだ`,
          `Ke depan seharusnya makin meluas bersama ${n2M}`,
          [
            `来月には完全に忘れられるだろう`,
            `もう人気は終わってしまった`,
            `一部の専門家しか使わないだろう`,
          ],
          [
            `Bulan depan mungkin akan terlupakan sepenuhnya`,
            `Popularitasnya sudah berakhir`,
            `Hanya sebagian ahli yang akan memakainya`,
          ],
          seed ^ 0xc03
        );
        out.push({
          title: `${stageTitle} — Artikel Kolom (${num})`,
          titleJp: `暮らしのコラム（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `最近、若い人から家族連れまで幅広い世代の間で、${a1Mod}${n1W}が注目されています。忙しい毎日でも手軽に${v1W}ことができるため、人気が高まっているそうです。`,
              id: `Akhir-akhir ini, di kalangan berbagai generasi dari anak muda hingga keluarga, ${n1M} yang ${a1M} sedang mendapat perhatian. Katanya popularitasnya meningkat karena di hari-hari sibuk pun orang dapat ${v1M} dengan mudah.`,
            },
            {
              jp: `${meta.locationJp}の担当者によると、今後は${n2W}と合わせてさらに広がるはずだとのことです。これからの動きにも期待が集まっています。`,
              id: `Menurut penanggung jawab di ${meta.locationId}, ke depannya tren ini seharusnya akan makin meluas bersama ${n2M}. Harapan pun tertuju pada perkembangan selanjutnya.`,
            },
          ],
          questions: [
            {
              questionJp: `最近、幅広い世代の間で何が注目されていますか。`,
              questionId: `Apa yang belakangan ini menjadi perhatian berbagai generasi?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Paragraf pertama menyebutkan ${a1Mod}${n1W}が注目されています.`,
            },
            {
              questionJp: `人気が高まっている理由は何ですか。`,
              questionId: `Apa alasan popularitasnya meningkat?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Alasannya adalah 忙しい毎日でも手軽に${v1W}ことができるため.`,
            },
            {
              questionJp: `${meta.locationJp}の担当者は今後についてどう予想していますか。`,
              questionId: `Bagaimana prediksi penanggung jawab ${meta.locationId} ke depannya?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Teks mengutip 今後は${n2W}と合わせてさらに広がるはずだ.`,
            },
          ],
        });
        break;
      }

      case 13: {
        // 14. Kejadian Tak Terduga
        const q1 = shufflePairOptions(
          `偶然${meta.partnerJp}に会って${n1W}を見せてもらった`,
          `Bertemu ${meta.partnerId} secara kebetulan dan diperlihatkan ${n1M}`,
          [
            `道に迷って交番へ行った`,
            `急な雨でずぶ濡れになった`,
            `財布を家に忘れてしまった`,
          ],
          [
            `Tersesat lalu pergi ke pos polisi`,
            `Basah kuyup karena hujan mendadak`,
            `Lupa membawa dompet dari rumah`,
          ],
          seed ^ 0xd01
        );
        const q2 = shufflePairOptions(
          `あまりにも${a1Past}のでとても驚いた`,
          `Sangat terkejut karena ternyata sangat ${a1M}`,
          [
            `がっかりしてすぐ帰った`,
            `怒って文句を言った`,
            `眠くなって寝てしまった`,
          ],
          [
            `Kecewa lalu langsung pulang`,
            `Marah lalu mengeluh`,
            `Mengantuk lalu tertidur`,
          ],
          seed ^ 0xd02
        );
        const q3 = shufflePairOptions(
          `普段から周囲に目を向けて${v2W}大切さ`,
          `Pentingnya memperhatikan sekitar dan ${v2M} sehari-hari`,
          [
            `一人で行動しないほうがいいこと`,
            `外へ出かけないほうがいいこと`,
            `${n3W}を買わないほうがいいこと`,
          ],
          [
            `Bahwa sebaiknya tidak beraktivitas sendirian`,
            `Bahwa sebaiknya tidak keluar rumah`,
            `Bahwa sebaiknya tidak membeli ${n3M}`,
          ],
          seed ^ 0xd03
        );
        out.push({
          title: `${stageTitle} — Kejutan Tak Terduga (${num})`,
          titleJp: `思いがけない発見（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `${day.jp}、${meta.actorJp}が一人で${meta.locationJp}を歩いていると、偶然${meta.partnerJp}に会いました。そして、珍しい${n1W}を見せてもらいながら一緒に${v1MasuPast}。`,
              id: `${day.id}, saat ${meta.actorId} berjalan sendirian di ${meta.locationId}, ia bertemu ${meta.partnerId} secara kebetulan. Lalu sambil diperlihatkan ${n1M} yang langka, mereka ${v1M} bersama.`,
            },
            {
              jp: `実物があまりにも${a1Past}ので、${meta.actorJp}はとても驚きました。この出来事を通して、普段から周囲に目を向けて${v2W}大切さを学んだそうです。`,
              id: `Karena wujud aslinya begitu ${a1M}, ${meta.actorId} sangat terkejut. Melalui kejadian ini, katanya ia belajar pentingnya memperhatikan sekitar dan ${v2M} dalam keseharian.`,
            },
          ],
          questions: [
            {
              questionJp: `${day.jp}、${meta.actorJp}にどんな偶然がありましたか。`,
              questionId: `Kebetulan apa yang dialami ${meta.actorId} pada ${day.id}?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Teks menceritakan 偶然${meta.partnerJp}に会いました dan 珍しい${n1W}を見せてもらった.`,
            },
            {
              questionJp: `実物を見た${meta.actorJp}の反応はどうでしたか。`,
              questionId: `Bagaimana reaksi ${meta.actorId} saat melihat wujud aslinya?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Paragraf kedua menyebutkan 実物があまりにも${a1Past}ので、とても驚きました.`,
            },
            {
              questionJp: `${meta.actorJp}はこの出来事から何を学びましたか。`,
              questionId: `Apa yang dipelajari ${meta.actorId} dari kejadian ini?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat terakhir menyatakan 普段から周囲に目を向けて${v2W}大切さを学んだ.`,
            },
          ],
        });
        break;
      }

      default: {
        // 15. Refleksi & Rencana Baru
        const q1 = shufflePairOptions(
          `${n1W}と${n2W}のつながりを理解できたこと`,
          `Dapat memahami keterkaitan antara ${n1M} dan ${n2M}`,
          [
            `一度も復習せずに終わったこと`,
            `全部忘れてしまったこと`,
            `別の場所へ転勤したこと`,
          ],
          [
            `Selesai tanpa mengulang sekali pun`,
            `Melupakan semuanya`,
            `Dipindah tugas ke tempat lain`,
          ],
          seed ^ 0xe01
        );
        const q2 = shufflePairOptions(
          `毎週末にノートを見直して${v1W}ことにした`,
          `Memutuskan meninjau catatan dan ${v1M} setiap akhir pekan`,
          [
            `ノートを全部捨てることにした`,
            `来月から勉強をやめることにした`,
            `夜遅くまで遊ぶことにした`,
          ],
          [
            `Memutuskan membuang semua catatan`,
            `Memutuskan berhenti belajar bulan depan`,
            `Memutuskan bermain sampai larut malam`,
          ],
          seed ^ 0xe02
        );
        const q3 = shufflePairOptions(
          `${meta.partnerJp}と協力してさらに${v3W}こと`,
          `Bekerja sama dengan ${meta.partnerId} untuk lebih ${v3M}`,
          [
            `誰とも話さずに過ごすこと`,
            `もう${meta.locationJp}へ行かないこと`,
            `${n4W}を全部やめること`,
          ],
          [
            `Menghabiskan waktu tanpa berbicara dengan siapa pun`,
            `Tidak pergi ke ${meta.locationId} lagi`,
            `Menghentikan semua ${n4M}`,
          ],
          seed ^ 0xe03
        );
        out.push({
          title: `${stageTitle} — Refleksi Akhir (${num})`,
          titleJp: `今月の振り返り（${stageNum}-${num}）`,
          level,
          paragraphs: [
            {
              jp: `今月は${meta.locationJp}でたくさんの経験をして、${n1W}と${n2W}のつながりを深く理解できました。最初は難しそうに見えましたが、今ではとても${a1Plain}と思います。`,
              id: `Bulan ini saya mendapat banyak pengalaman di ${meta.locationId}, dan dapat memahami keterkaitan ${n1M} serta ${n2M} secara mendalam. Awalnya terlihat sulit, tetapi sekarang saya rasa sangat ${a1M}.`,
            },
            {
              jp: `学んだことを忘れないために、毎週末にノートを見直して${v1W}ことにしました。これからも${meta.partnerJp}と協力して、さらに${v3W}ことができるよう頑張ります。`,
              id: `Agar tidak melupakan apa yang dipelajari, saya memutuskan untuk meninjau catatan dan ${v1M} setiap akhir pekan. Ke depan saya akan berusaha bekerja sama dengan ${meta.partnerId} agar bisa lebih ${v3M}.`,
            },
          ],
          questions: [
            {
              questionJp: `筆者は今月の経験で何ができるようになりましたか。`,
              questionId: `Apa yang berhasil dicapai penulis dari pengalaman bulan ini?`,
              options: q1.options,
              optionsId: q1.optionsId,
              answerIdx: q1.answerIdx,
              exp: `Paragraf pertama menyatakan ${n1W}と${n2W}のつながりを深く理解できました.`,
            },
            {
              questionJp: `学んだことを忘れないために、筆者は何を決めましたか。`,
              questionId: `Apa yang diputuskan penulis agar tidak melupakan pelajaran?`,
              options: q2.options,
              optionsId: q2.optionsId,
              answerIdx: q2.answerIdx,
              exp: `Paragraf kedua menyebutkan 毎週末にノートを見直して${v1W}ことにしました.`,
            },
            {
              questionJp: `筆者はこれから何を目指して頑張りますか。`,
              questionId: `Apa yang ingin dicapai penulis ke depannya?`,
              options: q3.options,
              optionsId: q3.optionsId,
              answerIdx: q3.answerIdx,
              exp: `Kalimat penutup menyatakan ${meta.partnerJp}と協力して、さらに${v3W}ことができるよう頑張ります.`,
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
