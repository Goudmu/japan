/**
 * Validasi jumlah, format, level & furigana soal Percakapan (dialog),
 * Bacaan Cerita (reading), dan Soal Gambar (image) untuk setiap kelompok kata.
 *
 * Aturan:
 *  - Dialog : 50 soal per kelompok, tiap soal minimal 3 baris per pembicara
 *             (total minimal 6 baris), tepat 3 blank ___1___..___3___.
 *             Soal tambahan (#31..#50) wajib level 'medium' atau 'hard'.
 *  - Reading: 50 soal per kelompok, minimal 3 paragraf, tiap paragraf minimal
 *             5 kalimat (dihitung dari tanda 。！？), 3 sub-soal valid.
 *             Soal tambahan (#31..#50) wajib level 'medium' atau 'hard'.
 *  - Image  : 50 soal per kelompok, 4 opsi unik, answerIdx 0..3.
 *             Soal tambahan (#31..#50) wajib level 'medium' atau 'hard'.
 *
 * Jalankan:
 *   node scripts/run-ts.mjs scripts/check-quiz-stats.ts [--topic=noun-people] [--type=dialog|reading|image] [--target=50] [--furigana] [--new-only] [--verbose]
 */
import { QUIZ_TOPIC_GROUPS } from '../src/data/quiz';
import { tokenizePlainFurigana } from '../src/lib/furigana';

const targetArg = process.argv.find((a) => a.startsWith('--target='));
const TARGET = targetArg ? Number(targetArg.slice('--target='.length)) : 50;
const verbose = process.argv.includes('--verbose');
const checkFurigana = process.argv.includes('--furigana');
const topicArg = process.argv.find((a) => a.startsWith('--topic='));
const topicFilter = topicArg ? topicArg.slice('--topic='.length) : null;
const typeArg = process.argv.find((a) => a.startsWith('--type='));
const typeFilter = typeArg ? typeArg.slice('--type='.length) : null;
const newOnly = process.argv.includes('--new-only');

const BASE_EXISTING = 30;
const KANJI_RE = /[\u4e00-\u9faf\u3005]/;
const VALID_LEVELS = new Set(['easy', 'medium', 'hard']);
const NEW_LEVELS = new Set(['medium', 'hard']);

function countSentences(jp: string): number {
  return jp
    .split(/[。！？!?]/)
    .map((s) => s.replace(/[」』）)\s]/g, '').trim())
    .filter((s) => s.length > 0).length;
}

function furiganaIssues(text: string): string[] {
  const issues: string[] = [];
  const tokens = tokenizePlainFurigana(text.replace(/___\d___/g, '　'));
  tokens.forEach((t, i) => {
    if (t.type === 'text') {
      const missing = [...t.text].filter((ch) => KANJI_RE.test(ch));
      if (missing.length) issues.push(`tanpa furigana: ${missing.join('')}`);
      return;
    }
    const next = tokens[i + 1];
    if (
      t.text.length === 1 &&
      next &&
      next.type === 'ruby' &&
      next.text.length === 1
    ) {
      issues.push(
        `kompon terpecah: ${t.text}(${t.reading})+${next.text}(${next.reading})`
      );
    }
  });
  return issues;
}

let problems = 0;
const report = (msg: string) => {
  problems++;
  console.log('  ✗ ' + msg);
};

const checkDialog = !typeFilter || typeFilter === 'dialog';
const checkReading = !typeFilter || typeFilter === 'reading';
const checkImage = !typeFilter || typeFilter === 'image';

for (const g of QUIZ_TOPIC_GROUPS) {
  if (topicFilter && g.id !== topicFilter) continue;
  console.log(
    `\n[${g.id}] dialog=${g.dialog.length} reading=${g.reading.length} image=${g.image.length}`
  );

  if (checkDialog) {
    if (g.dialog.length < TARGET)
      report(`dialog kurang: ${g.dialog.length}/${TARGET}`);
    const dialogTitles = new Set<string>();
    g.dialog.forEach((d, i) => {
      const a = d.lines.filter((l) => l.speaker === 'A').length;
      const b = d.lines.filter((l) => l.speaker === 'B').length;
      const tag = `dialog #${i + 1} "${d.title}"`;
      if (a < 3 || b < 3) report(`${tag}: A=${a} B=${b} (min 3 masing-masing)`);
      const all = d.lines.map((l) => l.jp).join('\n');
      for (const n of [1, 2, 3]) {
        const c = all.split(`___${n}___`).length - 1;
        if (c !== 1) report(`${tag}: blank ___${n}___ muncul ${c}x`);
      }
      if (d.answers.length !== 3) report(`${tag}: answers != 3`);
      if (d.distractors.length < 2) report(`${tag}: distractors < 2`);
      const bank = [...d.answers, ...d.distractors];
      if (new Set(bank).size !== bank.length)
        report(`${tag}: token bank duplikat (${bank.join(',')})`);
      if (dialogTitles.has(d.title)) report(`${tag}: judul duplikat`);
      dialogTitles.add(d.title);
      if (!VALID_LEVELS.has(d.level)) report(`${tag}: level invalid (${d.level})`);
      if (i >= BASE_EXISTING && !NEW_LEVELS.has(d.level))
        report(`${tag}: soal baru harus medium/hard (got ${d.level})`);
      if (checkFurigana && (!newOnly || i >= BASE_EXISTING)) {
        const texts = [
          ...d.lines.map((l) => l.jp),
          ...d.answers,
          ...d.distractors,
        ];
        texts.forEach((t) =>
          furiganaIssues(t).forEach((m) => report(`${tag}: ${m} | ${t}`))
        );
      }
      if (verbose) console.log(`  · ${tag} A=${a} B=${b} level=${d.level}`);
    });
  }

  if (checkReading) {
    if (g.reading.length < TARGET)
      report(`reading kurang: ${g.reading.length}/${TARGET}`);
    const readingTitles = new Set<string>();
    g.reading.forEach((r, i) => {
      const tag = `reading #${i + 1} "${r.title}"`;
      if (r.paragraphs.length < 3)
        report(`${tag}: paragraf ${r.paragraphs.length} (min 3)`);
      r.paragraphs.forEach((p, pi) => {
        const n = countSentences(p.jp);
        if (n < 5) report(`${tag}: paragraf ${pi + 1} hanya ${n} kalimat`);
      });
      if (r.questions.length !== 3) report(`${tag}: sub-soal != 3`);
      r.questions.forEach((q, qi) => {
        if (q.options.length !== 4 || q.optionsId.length !== 4)
          report(`${tag}: sub-soal ${qi + 1} opsi != 4`);
        if (!(q.answerIdx >= 0 && q.answerIdx <= 3))
          report(`${tag}: sub-soal ${qi + 1} answerIdx invalid`);
        if (new Set(q.options).size !== 4)
          report(`${tag}: sub-soal ${qi + 1} opsi duplikat`);
      });
      if (readingTitles.has(r.title)) report(`${tag}: judul duplikat`);
      readingTitles.add(r.title);
      if (!VALID_LEVELS.has(r.level)) report(`${tag}: level invalid (${r.level})`);
      if (i >= BASE_EXISTING && !NEW_LEVELS.has(r.level))
        report(`${tag}: soal baru harus medium/hard (got ${r.level})`);
      if (checkFurigana && (!newOnly || i >= BASE_EXISTING)) {
        const texts = [
          r.titleJp,
          ...r.paragraphs.flatMap((p) => p.jp.split(/(?<=[。！？])/)),
          ...r.questions.flatMap((q) => [q.questionJp, ...q.options]),
        ];
        texts.forEach((t) =>
          furiganaIssues(t).forEach((m) => report(`${tag}: ${m} | ${t}`))
        );
      }
      if (verbose)
        console.log(
          `  · ${tag} paragraf=${r.paragraphs.length} level=${r.level}`
        );
    });
  }

  if (checkImage) {
    if (g.image.length < TARGET)
      report(`image kurang: ${g.image.length}/${TARGET}`);
    g.image.forEach((img, i) => {
      const tag = `image #${i + 1} "${img.visualTag}"`;
      if (img.options.length !== 4 || img.optionsId.length !== 4)
        report(`${tag}: opsi != 4`);
      if (!(img.answerIdx >= 0 && img.answerIdx <= 3))
        report(`${tag}: answerIdx invalid`);
      if (new Set(img.options).size !== 4) report(`${tag}: opsi duplikat`);
      if (!VALID_LEVELS.has(img.level))
        report(`${tag}: level invalid (${img.level})`);
      if (i >= BASE_EXISTING && !NEW_LEVELS.has(img.level))
        report(`${tag}: soal baru harus medium/hard (got ${img.level})`);
      if (checkFurigana && (!newOnly || i >= BASE_EXISTING)) {
        const texts = [img.questionJp, ...img.options, img.fullJp];
        texts.forEach((t) =>
          furiganaIssues(t).forEach((m) => report(`${tag}: ${m} | ${t}`))
        );
      }
      if (verbose) console.log(`  · ${tag} kind=${img.visual.kind} level=${img.level}`);
    });
  }
}

console.log(`\nTotal masalah: ${problems}`);
process.exit(problems > 0 ? 1 : 0);
