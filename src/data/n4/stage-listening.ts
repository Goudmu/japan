import type { QuizListeningRaw, QuizTopicVocabRef } from '@/data/quiz';
import type { N4VocabThemeResolved } from './vocab-themes';
import type { N4UnitStageMeta } from './stage-meta';
import {
  adjMod,
  adjPastPolite,
  adjPlain,
  adjPolite,
  cleanPrimaryMeaning,
  cleanPrimaryWord,
  isConjugatableVerb,
  isNaAdjective,
  toMasu,
  toNai,
  toTa,
  toTara,
  toTe,
  toVolitional,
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

export const N4_LISTENING_PER_STAGE = 15;

const TIME_SLOTS = [
  { jp: '三時', id: 'pukul 3' },
  { jp: '五時半', id: 'pukul 5.30' },
  { jp: '明日の朝九時', id: 'besok pagi pukul 9' },
  { jp: '午後二時', id: 'pukul 2 siang' },
  { jp: '夕方六時', id: 'pukul 6 sore' },
  { jp: '午前十時半', id: 'pukul 10.30 pagi' },
] as const;

const DAY_SLOTS = [
  { jp: '火曜日', id: 'hari Selasa' },
  { jp: '水曜日', id: 'hari Rabu' },
  { jp: '木曜日', id: 'hari Kamis' },
  { jp: '金曜日', id: 'hari Jumat' },
  { jp: '土曜日', id: 'hari Sabtu' },
  { jp: '月曜日', id: 'hari Senin' },
] as const;

const PLACE_SPOTS = [
  { jp: '入り口の棚', id: 'rak dekat pintu masuk' },
  { jp: 'テーブルの上', id: 'atas meja' },
  { jp: '奥の引き出し', id: 'laci bagian dalam' },
  { jp: '窓のそば', id: 'dekat jendela' },
  { jp: '受付の横', id: 'samping meja resepsionis' },
] as const;

function pick4DistinctNouns(
  pool: QuizTopicVocabRef[],
  startIdx: number
): [
  QuizTopicVocabRef,
  QuizTopicVocabRef,
  QuizTopicVocabRef,
  QuizTopicVocabRef,
] {
  const picked: QuizTopicVocabRef[] = [];
  const usedWords = new Set<string>();
  const usedMeanings = new Set<string>();

  for (let i = 0; i < pool.length && picked.length < 4; i++) {
    const item = pickAt(pool, startIdx + i);
    const w = cleanPrimaryWord(item.w);
    const m = cleanPrimaryMeaning(item.m).toLowerCase();
    if (!usedWords.has(w) && !usedMeanings.has(m)) {
      usedWords.add(w);
      usedMeanings.add(m);
      picked.push(item);
    }
  }
  while (picked.length < 4) {
    picked.push(pickAt(pool, startIdx + picked.length));
  }
  return [picked[0], picked[1], picked[2], picked[3]];
}

export function buildListeningForStage(
  theme: N4VocabThemeResolved,
  stageVocab: QuizTopicVocabRef[],
  stageNum: number,
  meta: N4UnitStageMeta
): QuizListeningRaw[] {
  const out: QuizListeningRaw[] = [];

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

  for (let slot = 0; slot < N4_LISTENING_PER_STAGE; slot++) {
    const num = slot + 1;
    const level = slotDifficulty(stageNum, slot);
    const seed = hashSeed(`${theme.id}-s${stageNum}-lv4-${slot}`);

    const [n1, n2, n3, n4] = pick4DistinctNouns(stageNouns, slot);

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
    const v1Masu = toMasu(v1W, v1Cls);
    const v1Vol = toVolitional(v1W, v1Cls);
    const v1Tara = toTara(v1W, v1Cls);

    const v2W = cleanPrimaryWord(v2.w);
    const v2M = cleanPrimaryMeaning(v2.m).toLowerCase();
    const v2Cls = verbClassFromSubId(getN4SubId(v2.w));
    const v2Masu = toMasu(v2W, v2Cls);
    const v2Nai = toNai(v2W, v2Cls);

    const v3W = cleanPrimaryWord(v3.w);
    const v3M = cleanPrimaryMeaning(v3.m).toLowerCase();
    const v3Cls = verbClassFromSubId(getN4SubId(v3.w));
    const v3Masu = toMasu(v3W, v3Cls);

    const a1W = cleanPrimaryWord(a1.w);
    const a1M = cleanPrimaryMeaning(a1.m).toLowerCase();
    const a1IsNa = isNaAdjective(getN4SubId(a1.w));
    const a1Plain = adjPlain(a1W, a1IsNa);
    const a1Mod = adjMod(a1W, a1IsNa);
    const a1Past = adjPastPolite(a1W, a1IsNa);
    const a1Polite = adjPolite(a1W);

    const a2W = cleanPrimaryWord(a2.w);
    const a2M = cleanPrimaryMeaning(a2.m).toLowerCase();
    const a2IsNa = isNaAdjective(getN4SubId(a2.w));
    const a2Plain = adjPlain(a2W, a2IsNa);
    const a2Polite = adjPolite(a2W);

    const t1 = pickAt([...TIME_SLOTS], stageNum + slot);
    const t2 = pickAt([...TIME_SLOTS], stageNum + slot + 1);
    const t3 = pickAt([...TIME_SLOTS], stageNum + slot + 2);
    const t4 = pickAt([...TIME_SLOTS], stageNum + slot + 3);

    const d1 = pickAt([...DAY_SLOTS], stageNum + slot);
    const d2 = pickAt([...DAY_SLOTS], stageNum + slot + 1);
    const d3 = pickAt([...DAY_SLOTS], stageNum + slot + 2);
    const d4 = pickAt([...DAY_SLOTS], stageNum + slot + 3);

    const p1 = pickAt([...PLACE_SPOTS], stageNum + slot);
    const p2 = pickAt([...PLACE_SPOTS], stageNum + slot + 1);
    const p3 = pickAt([...PLACE_SPOTS], stageNum + slot + 2);
    const p4 = pickAt([...PLACE_SPOTS], stageNum + slot + 3);

    switch (slot % 15) {
      case 0: {
        // 1. Rencana Persiapan Sebelum Tenggat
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
          title: `${stageTitle} — Rencana Persiapan (${num})`,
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
              jp: `${n1W}のほう。${t1.jp}までに${n1W}を準備して${v1Masu}から、手伝ってくれる？`,
              id: `Yang soal ${n1M}. Sebelum ${t1.id} aku akan menyiapkan ${n1M} lalu ${v1M}, maukah membantuku?`,
            },
            {
              speaker: 'B',
              jp: `もちろん！じゃあ、すぐ始めよう。`,
              id: `Tentu saja! Kalau begitu ayo langsung mulai.`,
            },
          ],
          questionJp: `Aさんは${t1.jp}までに何をするつもりですか。`,
          questionId: `Apa yang berniat dilakukan A sebelum ${t1.id}?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          exp: `A mengatakan: ${t1.jp}までに${n1W}を準備して${v1Masu} (menyiapkan ${n1M} lalu ${v1M}).`,
          level,
        });
        break;
      }

      case 1: {
        // 2. Membandingkan & Memilih Opsi
        const shuffled = shufflePairOptions(
          n2W,
          capitalizeId(n2M),
          [n1W, n3W, n4W],
          [capitalizeId(n1M), capitalizeId(n3M), capitalizeId(n4M)],
          seed ^ 0x51
        );
        out.push({
          title: `${stageTitle} — Memilih Opsi (${num})`,
          situation: `Dua orang sedang membandingkan ${n1M} dan ${n2M} di ${meta.locationId}.`,
          lines: [
            {
              speaker: 'A',
              jp: `${n1W}と${n2W}と、どちらがいいと思いますか。`,
              id: `Antara ${n1M} dan ${n2M}, menurutmu mana yang lebih baik?`,
            },
            {
              speaker: 'B',
              jp: `${n1W}もいいですが、${n2W}のほうがずっと${a1Plain}と思いますよ。`,
              id: `${capitalizeId(n1M)} juga bagus, tapi menurutku ${n2M} jauh lebih ${a1M} lho.`,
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
          exp: `Di baris ketiga A berkata: 今回は${n2W}に決めます (kali ini memutuskan memilih ${n2M}).`,
          level,
        });
        break;
      }

      case 2: {
        // 3. Konfirmasi Urutan Langkah
        const shuffled = shufflePairOptions(
          `まず${v1Te}から、${t1.jp}に連絡する`,
          `Terlebih dahulu ${v1M}, lalu menghubungi pada ${t1.id}`,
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
          title: `${stageTitle} — Konfirmasi Langkah (${num})`,
          situation: `Percakapan konfirmasi urutan kegiatan terkait ${n1M} dan ${v1M}.`,
          lines: [
            {
              speaker: 'A',
              jp: `すみません、${n1W}の件ですが、これからどうすればいいですか。`,
              id: `Permisi, mengenai urusan ${n1M}, mulai sekarang saya harus bagaimana?`,
            },
            {
              speaker: 'B',
              jp: `まず${v1Te}おいてください。そのあと、${t1.jp}に連絡してもらえますか。`,
              id: `Pertama tolong ${v1M} terlebih dahulu. Setelah itu, bisakah hubungi saya pada ${t1.id}?`,
            },
            {
              speaker: 'A',
              jp: `わかりました。まず${v1Te}から、${t1.jp}に必ず連絡します。`,
              id: `Baik, mengerti. Setelah ${v1M} terlebih dahulu, saya pasti akan menghubungi pada ${t1.id}.`,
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
          exp: `B meminta dan A mengonfirmasi: まず${v1Te}から、${t1.jp}に連絡します.`,
          level,
        });
        break;
      }

      case 3: {
        // 4. Perubahan Jadwal (Jebakan Waktu ala JLPT N4)
        const shuffled = shufflePairOptions(
          t2.jp,
          capitalizeId(t2.id),
          [t1.jp, t3.jp, t4.jp],
          [capitalizeId(t1.id), capitalizeId(t3.id), capitalizeId(t4.id)],
          seed ^ 0x73
        );
        out.push({
          title: `${stageTitle} — Perubahan Jadwal (${num})`,
          situation: `${meta.actorId} dan ${meta.partnerId} membahas perubahan jam pertemuan di ${meta.locationId}.`,
          lines: [
            {
              speaker: 'A',
              jp: `${meta.locationJp}での${n1W}の集まりは、${t1.jp}からですよね。`,
              id: `Pertemuan soal ${n1M} di ${meta.locationId} mulai ${t1.id}, kan?`,
            },
            {
              speaker: 'B',
              jp: `それが、さっき予定が変わって、${t2.jp}からになったんです。`,
              id: `Sebenarnya, tadi jadwalnya berubah menjadi mulai ${t2.id}.`,
            },
            {
              speaker: 'A',
              jp: `えっ、そうなんですか。${n2W}の準備が間に合うかな。`,
              id: `Eh, benarkah? Apakah persiapan ${n2M} akan sempat ya.`,
            },
            {
              speaker: 'B',
              jp: `大丈夫ですよ。${t3.jp}まで終わらせる必要はないそうですから。`,
              id: `Tidak apa-apa kok. Katanya tidak perlu selesai sebelum ${t3.id}.`,
            },
          ],
          questionJp: `${n1W}の集まりは何時から始まりますか。`,
          questionId: `Mulai pukul berapa pertemuan tentang ${n1M} tersebut?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          exp: `Jadwal awal ${t1.jp} berubah menjadi ${t2.jp} (予定が変わって、${t2.jp}からになったんです).`,
          level,
        });
        break;
      }

      case 4: {
        // 5. Menolak Ajakan Secara Halus & Alasannya
        const shuffled = shufflePairOptions(
          `${n2W}のために${v2Masu}から`,
          `Karena harus ${v2M} untuk ${n2M}`,
          [
            `${n1W}があまり好きじゃないから`,
            `${meta.locationJp}が遠すぎるから`,
            `今日はずっと眠いから`,
          ],
          [
            `Karena kurang menyukai ${n1M}`,
            `Karena ${meta.locationId} terlalu jauh`,
            `Karena hari ini sangat mengantuk`,
          ],
          seed ^ 0x84
        );
        out.push({
          title: `${stageTitle} — Alasan Menolak Ajakan (${num})`,
          situation: `${meta.partnerId} mengajak ${meta.actorId} pergi ke ${meta.locationId}, tetapi ia tidak bisa ikut.`,
          lines: [
            {
              speaker: 'A',
              jp: `これから${meta.locationJp}へ行って、${n1W}を見ませんか。`,
              id: `Apakah mau pergi ke ${meta.locationId} sekarang untuk melihat ${n1M}?`,
            },
            {
              speaker: 'B',
              jp: `行きたいんですが、今日はちょっと無理なんです。`,
              id: `Saya ingin pergi, tapi hari ini agak tidak bisa.`,
            },
            {
              speaker: 'A',
              jp: `何か用事があるんですか。`,
              id: `Apakah ada urusan sesuatu?`,
            },
            {
              speaker: 'B',
              jp: `ええ、夕方までに${n2W}のために${v2Masu}から。また今度お願いします。`,
              id: `Ya, karena sebelum sore saya harus ${v2M} untuk ${n2M}. Lain kali ya.`,
            },
          ],
          questionJp: `Bさんはどうして一緒に行けませんか。`,
          questionId: `Mengapa B tidak bisa ikut pergi bersama?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          exp: `B menjelaskan alasannya: 夕方までに${n2W}のために${v2Masu}から.`,
          level,
        });
        break;
      }

      case 5: {
        // 6. Saran & Rekomendasi (～たほうがいい)
        const shuffled = shufflePairOptions(
          `早めに${v1W}こと`,
          `Segera ${v1M}`,
          [
            `すぐに${v2W}こと`,
            `${n3W}を全部捨てること`,
            `明日まで何もしないこと`,
          ],
          [
            `Langsung ${v2M}`,
            `Membuang semua ${n3M}`,
            `Tidak melakukan apa-apa sampai besok`,
          ],
          seed ^ 0x95
        );
        out.push({
          title: `${stageTitle} — Saran & Rekomendasi (${num})`,
          situation: `${meta.actorId} meminta saran kepada ${meta.partnerId} mengenai ${n1M}.`,
          lines: [
            {
              speaker: 'A',
              jp: `${n1W}のことなんですが、どうしたらいいと思いますか。`,
              id: `Soal ${n1M}, menurutmu sebaiknya saya bagaimana ya?`,
            },
            {
              speaker: 'B',
              jp: `そのままにしておくと大変なので、早めに${v1Ta}ほうがいいですよ。`,
              id: `Kalau dibiarkan begitu saja akan repot, jadi sebaiknya segera ${v1M} lho.`,
            },
            {
              speaker: 'A',
              jp: `${v2W}必要はありませんか。`,
              id: `Apakah tidak perlu ${v2M}?`,
            },
            {
              speaker: 'B',
              jp: `いいえ、今は${v2Nai}で大丈夫です。まず${v1Te}みてください。`,
              id: `Tidak, sekarang tidak usah ${v2M} juga tidak apa-apa. Coba ${v1M} dulu saja.`,
            },
          ],
          questionJp: `BさんはAさんに何をすすめましたか。`,
          questionId: `Apa yang disarankan oleh B kepada A?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          exp: `B menyarankan: 早めに${v1Ta}ほうがいいですよ (sebaiknya segera ${v1M}) dan tidak perlu ${v2M}.`,
          level,
        });
        break;
      }

      case 6: {
        // 7. Meminjam Barang & Batas Pengembalian
        const shuffled = shufflePairOptions(
          d2.jp,
          capitalizeId(d2.id),
          [d1.jp, d3.jp, d4.jp],
          [capitalizeId(d1.id), capitalizeId(d3.id), capitalizeId(d4.id)],
          seed ^ 0xa6
        );
        out.push({
          title: `${stageTitle} — Pinjam & Kembalikan (${num})`,
          situation: `${meta.actorId} meminjam ${n1M} milik ${meta.partnerId} dan memastikan jadwal pengembaliannya.`,
          lines: [
            {
              speaker: 'A',
              jp: `すみません、その${n1W}を少し貸していただけませんか。`,
              id: `Permisi, bolehkah saya meminjam ${n1M} itu sebentar?`,
            },
            {
              speaker: 'B',
              jp: `いいですよ。いつごろ返せそうですか。`,
              id: `Boleh saja. Kira-kira kapan bisa mengembalikannya?`,
            },
            {
              speaker: 'A',
              jp: `${d1.jp}には使い終わるので、${d2.jp}の朝に持ってきます。`,
              id: `Pada ${d1.id} akan selesai dipakai, jadi saya bawa kembali pada ${d2.id} pagi.`,
            },
            {
              speaker: 'B',
              jp: `わかりました。私は${d3.jp}まで使わないので、ゆっくりでいいですよ。`,
              id: `Baik. Saya tidak akan memakainya sampai ${d3.id}, jadi santai saja ya.`,
            },
          ],
          questionJp: `Aさんはいつ${n1W}を返しますか。`,
          questionId: `Kapan A akan mengembalikan ${n1M}?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          exp: `A selesai memakai pada ${d1.jp} dan akan membawanya kembali pada ${d2.jp} pagi (${d2.jp}の朝に持ってきます).`,
          level,
        });
        break;
      }

      case 7: {
        // 8. Menanyakan Lokasi Barang (～てあります)
        const shuffled = shufflePairOptions(
          p2.jp,
          capitalizeId(p2.id),
          [p1.jp, p3.jp, p4.jp],
          [capitalizeId(p1.id), capitalizeId(p3.id), capitalizeId(p4.id)],
          seed ^ 0xb7
        );
        out.push({
          title: `${stageTitle} — Mencari Lokasi Barang (${num})`,
          situation: `${meta.actorId} mencari ${n1M} di ${meta.locationId}.`,
          lines: [
            {
              speaker: 'A',
              jp: `あれ、${n1W}が見当たらないんですが、知りませんか。`,
              id: `Lho, ${n1M} tidak ketemu, apakah kamu tahu di mana?`,
            },
            {
              speaker: 'B',
              jp: `さっきまで${p1.jp}にありましたよ。`,
              id: `Sampai tadi sih ada di ${p1.id} lho.`,
            },
            {
              speaker: 'A',
              jp: `今見てきたんですが、そこには${n2W}しかありませんでした。`,
              id: `Tadi sudah saya cek, tapi di sana cuma ada ${n2M}.`,
            },
            {
              speaker: 'B',
              jp: `あ、ごめんなさい！私が掃除したときに${p2.jp}に移しておきました。`,
              id: `Oh, maaf! Tadi waktu saya bersih-bersih, saya pindahkan ke ${p2.id}.`,
            },
          ],
          questionJp: `${n1W}は今どこにありますか。`,
          questionId: `Di mana letak ${n1M} sekarang?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          exp: `Awalnya di ${p1.jp}, tetapi B memindahkannya ke ${p2.jp} (${p2.jp}に移しておきました).`,
          level,
        });
        break;
      }

      case 8: {
        // 9. Pembagian Tugas Tim
        const shuffled = shufflePairOptions(
          `${n2W}をチェックして${v2Masu}`,
          `Mengecek ${n2M} lalu ${v2M}`,
          [
            `${n1W}を準備して${v1Masu}`,
            `${n3W}を一人で片付ける`,
            `${n4W}を駅まで運ぶ`,
          ],
          [
            `Menyiapkan ${n1M} lalu ${v1M}`,
            `Membereskan ${n3M} sendirian`,
            `Membawa ${n4M} sampai stasiun`,
          ],
          seed ^ 0xc8
        );
        out.push({
          title: `${stageTitle} — Pembagian Tugas (${num})`,
          situation: `${meta.actorId} dan ${meta.partnerId} membagi tugas persiapan di ${meta.locationId}.`,
          lines: [
            {
              speaker: 'A',
              jp: `今日の作業、どうやって分担しましょうか。`,
              id: `Pekerjaan hari ini, bagaimana cara kita membaginya ya?`,
            },
            {
              speaker: 'B',
              jp: `じゃあ、私は${n2W}をチェックして${v2Masu}ね。`,
              id: `Kalau begitu, saya akan mengecek ${n2M} lalu ${v2M} ya.`,
            },
            {
              speaker: 'A',
              jp: `助かります！それなら私は${n1W}を準備して${v1Masu}。`,
              id: `Sangat membantu! Kalau begitu saya akan menyiapkan ${n1M} lalu ${v1M}.`,
            },
            {
              speaker: 'B',
              jp: `終わったら、${meta.locationJp}で合流しましょう。`,
              id: `Kalau sudah selesai, mari bertemu di ${meta.locationId}.`,
            },
          ],
          questionJp: `Bさんは何を担当しますか。`,
          questionId: `Tugas apa yang ditangani oleh B?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          exp: `B mengambil tugas: 私は${n2W}をチェックして${v2Masu} (mengecek ${n2M} lalu ${v2M}).`,
          level,
        });
        break;
      }

      case 9: {
        // 10. Pengalaman & Kesan Nyata (～てみました / 思ったより)
        const shuffled = shufflePairOptions(
          `思ったより${a1Past}`,
          `Lebih ${a1M} daripada yang dibayangkan`,
          [
            `とても${a2Polite}`,
            `ぜんぜん使えなかった`,
            `まだ試していない`,
          ],
          [
            `Sangat ${a2M}`,
            `Sama sekali tidak bisa dipakai`,
            `Belum mencobanya`,
          ],
          seed ^ 0xd9
        );
        out.push({
          title: `${stageTitle} — Kesan & Pengalaman (${num})`,
          situation: `${meta.actorId} menanyakan kesan ${meta.partnerId} setelah mencoba ${n1M} baru.`,
          lines: [
            {
              speaker: 'A',
              jp: `この前話していた${n1W}、もう使ってみましたか。`,
              id: `${capitalizeId(n1M)} yang dibicarakan tempo hari, apakah sudah dicoba?`,
            },
            {
              speaker: 'B',
              jp: `はい、昨日${meta.locationJp}で試してみましたよ。`,
              id: `Ya, kemarin saya sudah mencobanya di ${meta.locationId}.`,
            },
            {
              speaker: 'A',
              jp: `どうでしたか。少し${a2Polite}か。`,
              id: `Bagaimana rasanya? Apakah agak ${a2M}?`,
            },
            {
              speaker: 'B',
              jp: `最初は${a2Plain}と思っていたんですが、実際は思ったより${a1Past}。`,
              id: `Awalnya saya kira ${a2M}, tapi nyatanya lebih ${a1M} daripada yang saya bayangkan.`,
            },
          ],
          questionJp: `Bさんは${n1W}を使ってみて、どう感じましたか。`,
          questionId: `Bagaimana kesan B setelah mencoba ${n1M}?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          exp: `Awalnya B mengira ${a2Plain}, namun kenyataannya 思ったより${a1Past} (lebih ${a1M} dari perkiraan).`,
          level,
        });
        break;
      }

      case 10: {
        // 11. Syarat & Hal yang Harus Diperhatikan (～たら / ～ないように)
        const shuffled = shufflePairOptions(
          `先に${n2W}を確認すること`,
          `Memastikan ${n2M} terlebih dahulu`,
          [
            `すぐ${n3W}を片付けること`,
            `絶対に${n1W}に触らないこと`,
            `${meta.locationJp}へ一人で行かないこと`,
          ],
          [
            `Segera membereskan ${n3M}`,
            `Jangan pernah menyentuh ${n1M}`,
            `Tidak pergi sendirian ke ${meta.locationId}`,
          ],
          seed ^ 0xea
        );
        out.push({
          title: `${stageTitle} — Peringatan & Syarat (${num})`,
          situation: `${meta.partnerId} memberi tahu hal penting sebelum ${meta.actorId} melakukan ${v1M}.`,
          lines: [
            {
              speaker: 'A',
              jp: `これから${n1W}を使って${v1Masu}が、気をつけることはありますか。`,
              id: `Sebentar lagi saya akan memakai ${n1M} untuk ${v1M}, adakah hal yang perlu diperhatikan?`,
            },
            {
              speaker: 'B',
              jp: `ええ。${v1Tara}、途中で止めにくいので、先に${n2W}を確認してください。`,
              id: `Ya. Kalau sudah ${v1M}, sulit dihentikan di tengah jalan, jadi tolong pastikan ${n2M} dulu.`,
            },
            {
              speaker: 'A',
              jp: `なるほど。${n2W}を忘れて間違えないように気をつけます。`,
              id: `Begitu ya. Saya akan berhati-hati agar tidak lupa ${n2M} dan membuat kesalahan.`,
            },
            {
              speaker: 'B',
              jp: `何か困ったら、いつでも呼んでくださいね。`,
              id: `Kalau ada kesulitan, panggil saya kapan saja ya.`,
            },
          ],
          questionJp: `Aさんは${v1W}前に何に気をつけなければなりませんか。`,
          questionId: `Apa yang harus diperhatikan A sebelum ${v1M}?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          exp: `B berpesan: 先に${n2W}を確認してください (pastikan ${n2M} terlebih dahulu).`,
          level,
        });
        break;
      }

      case 11: {
        // 12. Pesan Telepon / Titip Pesan (～と伝えてください)
        const shuffled = shufflePairOptions(
          `${n1W}の件で${t1.jp}にもう一度電話する`,
          `Akan menelepon lagi pada ${t1.id} soal ${n1M}`,
          [
            `今からすぐ${meta.locationJp}へ向かう`,
            `${n2W}の予約を全部取り消す`,
            `${d1.jp}まで連絡はいらない`,
          ],
          [
            `Sekarang langsung menuju ${meta.locationId}`,
            `Membatalkan semua reservasi ${n2M}`,
            `Tidak perlu menghubungi sampai ${d1.id}`,
          ],
          seed ^ 0xfb
        );
        out.push({
          title: `${stageTitle} — Pesan Telepon (${num})`,
          situation: `${meta.actorId} menelepon untuk mencari ${meta.partnerId}, tetapi sedang keluar.`,
          lines: [
            {
              speaker: 'A',
              jp: `もしもし、${meta.actorJp}と申します。${meta.partnerJp}はいらっしゃいますか。`,
              id: `Halo, saya ${meta.actorId}. Apakah ${meta.partnerId} ada di tempat?`,
            },
            {
              speaker: 'B',
              jp: `申し訳ありません。ただいま席を外しております。何かお伝えしましょうか。`,
              id: `Mohon maaf. Saat ini sedang tidak ada di meja. Ada pesan yang ingin disampaikan?`,
            },
            {
              speaker: 'A',
              jp: `では、${n1W}の件で${t1.jp}にもう一度お電話すると伝えていただけますか。`,
              id: `Kalau begitu, bisakah sampaikan bahwa saya akan menelepon lagi pada ${t1.id} soal ${n1M}?`,
            },
            {
              speaker: 'B',
              jp: `かしこまりました。戻りましたらすぐ伝えます。`,
              id: `Baik, dimengerti. Begitu kembali akan segera saya sampaikan.`,
            },
          ],
          questionJp: `AさんはBさんにどんな伝言をお願いしましたか。`,
          questionId: `Pesan apa yang dititipkan A kepada B?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          exp: `A menitipkan pesan: ${n1W}の件で${t1.jp}にもう一度お電話すると伝えていただけますか.`,
          level,
        });
        break;
      }

      case 12: {
        // 13. Memilih Barang Berdasarkan Alasan (～ので)
        const shuffled = shufflePairOptions(
          `${a1Plain}から`,
          `Karena ${a1M}`,
          [
            `値段が一番安いから`,
            `色がとても目立つから`,
            `友達にもらったから`,
          ],
          [
            `Karena harganya paling murah`,
            `Karena warnanya sangat mencolok`,
            `Karena diberi oleh teman`,
          ],
          seed ^ 0x11c
        );
        out.push({
          title: `${stageTitle} — Alasan Memilih Barang (${num})`,
          situation: `Dua orang sedang memilih ${n1M} dan ${n2M} di toko dekat ${meta.locationId}.`,
          lines: [
            {
              speaker: 'A',
              jp: `この${n1W}、デザインが素敵ですね。それにしますか。`,
              id: `${capitalizeId(n1M)} ini desainnya bagus ya. Mau pilih yang itu?`,
            },
            {
              speaker: 'B',
              jp: `うーん、迷いますね。でも、こちらの${n2W}のほうが${a1Polite}よ。`,
              id: `Hmm, bingung ya. Tapi ${n2M} yang sebelah sini lebih ${a1M} lho.`,
            },
            {
              speaker: 'A',
              jp: `確かにそうですね。毎日使うものだから、${a1Mod}ほうがいいですよね。`,
              id: `Memang benar ya. Karena dipakai setiap hari, lebih baik yang ${a1M} ya.`,
            },
            {
              speaker: 'B',
              jp: `じゃあ、${a1Mod}ので、こちらの${n2W}を買うことにします。`,
              id: `Kalau begitu, karena ${a1M}, saya putuskan membeli ${n2M} yang ini.`,
            },
          ],
          questionJp: `Bさんはどうして${n2W}を買うことにしましたか。`,
          questionId: `Mengapa B memutuskan untuk membeli ${n2M}?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          exp: `B mengatakan: ${a1Mod}ので、こちらの${n2W}を買うことにします (karena ${a1M}).`,
          level,
        });
        break;
      }

      case 13: {
        // 14. Rencana Cadangan Jika Hujan / Kondisi Berubah
        const shuffled = shufflePairOptions(
          `家で${n2W}を使って${v2Masu}`,
          `${capitalizeId(v2M)} di rumah memakai ${n2M}`,
          [
            `そのまま${meta.locationJp}で${v1Masu}`,
            `友達と${n3W}を買いに行く`,
            `一日中テレビを見て寝る`,
          ],
          [
            `Tetap ${v1M} di ${meta.locationId}`,
            `Pergi membeli ${n3M} bersama teman`,
            `Menonton TV dan tidur seharian`,
          ],
          seed ^ 0x12d
        );
        out.push({
          title: `${stageTitle} — Rencana Cadangan (${num})`,
          situation: `${meta.actorId} dan ${meta.partnerId} membicarakan rencana akhir pekan jika hujan turun.`,
          lines: [
            {
              speaker: 'A',
              jp: `今度の${d1.jp}、${meta.locationJp}で${n1W}を見ながら${v1W}つもりです。`,
              id: `${capitalizeId(d1.id)} nanti, saya berniat ${v1M} sambil melihat ${n1M} di ${meta.locationId}.`,
            },
            {
              speaker: 'B',
              jp: `楽しそうですね！でも、天気予報では雨が降るかもしれませんよ。`,
              id: `Kedengarannya seru ya! Tapi menurut ramalan cuaca, mungkin akan turun hujan lho.`,
            },
            {
              speaker: 'A',
              jp: `本当ですか。もし雨が降ったら、出かけるのはやめます。`,
              id: `Benarkah? Kalau hujan turun, saya batalkan keluar rumah.`,
            },
            {
              speaker: 'B',
              jp: `そのときはどうするんですか。`,
              id: `Kalau begitu, apa yang akan kamu lakukan?`,
            },
            {
              speaker: 'A',
              jp: `家で${n2W}を使って${v2Masu}。それも楽しみです。`,
              id: `Saya akan ${v2M} di rumah memakai ${n2M}. Itu juga menyenangkan.`,
            },
          ],
          questionJp: `もし雨が降ったら、Aさんは何をしますか。`,
          questionId: `Jika turun hujan, apa yang akan dilakukan A?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          exp: `Jika hujan turun, A membatalkan pergi dan berkata: 家で${n2W}を使って${v2Masu}.`,
          level,
        });
        break;
      }

      default: {
        // 15. Evaluasi & Keputusan Berikutnya (～ようと思います)
        const shuffled = shufflePairOptions(
          `${n2W}を持って行って${v1W}`,
          `Membawa ${n2M} dan ${v1M}`,
          [
            `もう${meta.locationJp}へは行かない`,
            `${n3W}をすべて${v3Masu}`,
            `${d2.jp}に引っ越しをする`,
          ],
          [
            `Tidak pergi lagi ke ${meta.locationId}`,
            `${capitalizeId(v3M)} semua ${n3M}`,
            `Pindah rumah pada ${d2.id}`,
          ],
          seed ^ 0x13e
        );
        out.push({
          title: `${stageTitle} — Evaluasi & Rencana Berikutnya (${num})`,
          situation: `Setelah kegiatan di ${meta.locationId} selesai, ${meta.actorId} dan ${meta.partnerId} mengevaluasi hasilnya.`,
          lines: [
            {
              speaker: 'A',
              jp: `今日の${meta.locationJp}での活動、お疲れさまでした。${n1W}はうまくいきましたね。`,
              id: `Terima kasih atas kerja kerasnya hari ini di ${meta.locationId}. Soal ${n1M} berjalan lancar ya.`,
            },
            {
              speaker: 'B',
              jp: `はい、でも途中で${n2W}が足りなくなって、少し困りましたね。`,
              id: `Ya, tapi di tengah jalan kita kekurangan ${n2M}, jadi agak kerepotan ya.`,
            },
            {
              speaker: 'A',
              jp: `そうですね。良い経験になりました。次は最初から${n2W}を持って行って${v1Vol}と思います。`,
              id: `Benar juga. Ini jadi pengalaman yang bagus. Lain kali sejak awal saya berniat membawa ${n2M} dan ${v1M}.`,
            },
            {
              speaker: 'B',
              jp: `いいですね！そうすれば、きっともっとスムーズに進みますよ。`,
              id: `Bagus sekali! Kalau begitu, pasti akan berjalan jauh lebih lancar.`,
            },
          ],
          questionJp: `Aさんは次回どうしようと思っていますか。`,
          questionId: `Apa yang berniat dilakukan A pada kesempatan berikutnya?`,
          options: shuffled.options,
          optionsId: shuffled.optionsId,
          answerIdx: shuffled.answerIdx,
          exp: `A menyimpulkan rencananya untuk lain kali: 次は最初から${n2W}を持って行って${v1Vol}と思います.`,
          level,
        });
        break;
      }
    }
  }

  return out;
}
