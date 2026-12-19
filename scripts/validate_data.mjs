import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const errors = [];
const warnings = [];
const fail = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

async function main() {
  const vite = await createServer({
    root: ROOT,
    server: { middlewareMode: true, ws: false },
    appType: 'custom',
    logLevel: 'silent',
  });

  try {
    const data = await vite.ssrLoadModule('/src/data/index.ts');
    const {
      ALL_QUESTIONS,
      THEORY_QUESTIONS,
      EXERCISE_QUESTIONS,
      PRACTICE_EXAM_1_QUESTIONS,
      LECTURE_PLAYLIST,
      LECTURE_VIDEOS,
      QUESTION_MAP,
      FIGURES,
      MOCK_EXAMS,
      ESSAY_MODELS,
      PAST_EXAMS,
      EXAM_ANALYTICS,
      EXERCISE_FREQUENCY_STATS,
      THEORY_FREQUENCY_STATS,
      FLASHCARDS,
    } = data;

    console.log('--- 1. Checking Questions ---');
    if (ALL_QUESTIONS.length !== 210) fail(`Expected 210 questions, got ${ALL_QUESTIONS.length}`);
    if (THEORY_QUESTIONS.length !== 80) fail(`Expected 80 theory bank questions, got ${THEORY_QUESTIONS.length}`);
    if (EXERCISE_QUESTIONS.length !== 80) fail(`Expected 80 exercise bank questions, got ${EXERCISE_QUESTIONS.length}`);
    if (PRACTICE_EXAM_1_QUESTIONS.length !== 50) fail(`Expected 50 Practice Exam 1 questions, got ${PRACTICE_EXAM_1_QUESTIONS.length}`);
    const totalTheory = ALL_QUESTIONS.filter((q) => q.kind === 'theory').length;
    const totalExercise = ALL_QUESTIONS.filter((q) => q.kind === 'exercise').length;
    if (totalTheory !== 100 || totalExercise !== 110) fail(`Expected 100 theory / 110 exercise total, got ${totalTheory}/${totalExercise}`);

    const seenIds = new Set();
    for (const q of ALL_QUESTIONS) {
      if (!q.id || seenIds.has(q.id)) fail(`Duplicate/missing ID: ${q.id}`);
      seenIds.add(q.id);
      if (![2, 4].includes(q.options.length)) fail(`${q.id}: options length ${q.options.length} (expected 2 or 4)`);
      if (new Set(q.options.map((o) => o.trim())).size !== q.options.length) {
        fail(`${q.id}: duplicate options`);
      }
      if (q.correctIndex < 0 || q.correctIndex >= q.options.length) {
        fail(`${q.id}: invalid correctIndex ${q.correctIndex}`);
      }
      // Check for unescaped USD currency traps like $100 ... $200
      const allText = [q.prompt, q.explanation, q.tip, ...q.options].join('\n');
      if (/\$\d+[\d,\.]*\s+(?:USD|đ|triệu)/i.test(allText)) {
        fail(`${q.id}: suspicious bare $ currency sign found`);
      }
    }
    console.log(`Questions OK: ${ALL_QUESTIONS.length} (${totalTheory} theory, ${totalExercise} exercise)`);

    console.log('--- 2. Checking Out-of-Scope Keywords ---');
    const forbidden = [
      /\bPayback\b/gi,
      /\bCU\s*method\b/gi,
      /\bMulti-Criteria\b/gi,
      /\bLearning\s*Curve\b/gi,
      /\bFunction\s*Points\b/gi,
      /\bPhase\s*Gate\b/gi,
      /Bài\s*tập\s*lớn/gi,
    ];
    for (const q of ALL_QUESTIONS) {
      const txt = [q.prompt, q.explanation, ...q.options].join('\n');
      for (const re of forbidden) {
        re.lastIndex = 0;
        if (re.test(txt)) fail(`Out-of-scope term ${re} in ${q.id}`);
      }
    }
    for (const e of ESSAY_MODELS) {
      const txt = [e.title, e.problemStatement, e.finalAnswer, ...e.steps.map((s) => s.content)].join('\n');
      for (const re of forbidden) {
        re.lastIndex = 0;
        if (re.test(txt)) fail(`Out-of-scope term ${re} in essay ${e.id}`);
      }
    }

    console.log('--- 3. Checking Figures & public/exam-figs/ ---');
    const refFigs = new Set();
    for (const [k, f] of Object.entries(FIGURES)) {
      if (f.id !== k) fail(`FIGURES['${k}'].id mismatch`);
      const p = path.join(ROOT, 'public', 'exam-figs', f.filename);
      if (!fs.existsSync(p)) fail(`Missing figure: ${p}`);
      else if (fs.statSync(p).size <= 500) fail(`Tiny figure: ${p}`);
      refFigs.add(f.filename);
    }
    for (const fn of fs.readdirSync(path.join(ROOT, 'public', 'exam-figs'))) {
      if (!refFigs.has(fn)) warn(`Unreferenced figure in public/exam-figs/: ${fn}`);
    }
    for (const q of ALL_QUESTIONS) {
      if (q.figureId && !FIGURES[q.figureId]) fail(`${q.id}: unknown figureId ${q.figureId}`);
    }
    for (const e of ESSAY_MODELS) {
      for (const fid of e.figureIds || []) {
        if (!FIGURES[fid]) fail(`Essay ${e.id}: unknown figureId ${fid}`);
      }
    }
    console.log(`Figures OK: ${Object.keys(FIGURES).length}`);

    console.log('--- 4. Checking MOCK_EXAMS ---');
    if (MOCK_EXAMS.length !== 5) fail(`Expected 5 MOCK_EXAMS, got ${MOCK_EXAMS.length}`);
    for (const m of MOCK_EXAMS) {
      if (m.id === 'mock-de-lt1') {
        if (m.durationMinutes !== 50) fail(`${m.id}: duration=${m.durationMinutes}, expected 50`);
        if (m.questionIds.length !== 50) fail(`${m.id}: length=${m.questionIds.length}, expected 50`);
        if (new Set(m.questionIds).size !== 50) fail(`${m.id}: duplicate questionIds`);
        let ex = 0, th = 0;
        for (const id of m.questionIds) {
          const q = QUESTION_MAP[id];
          if (!q) fail(`${m.id}: unknown questionId ${id}`);
          else if (q.kind === 'exercise') ex++;
          else th++;
        }
        if (ex !== 30 || th !== 20) fail(`${m.id}: expected 30 ex / 20 th, got ${ex}/${th}`);
        console.log(`  ${m.id}: 50 Qs (30 ex / 20 th), 50m`);
        continue;
      }
      if (m.durationMinutes !== 70) fail(`${m.id}: duration=${m.durationMinutes}, expected 70`);
      if (m.questionIds.length !== 30) fail(`${m.id}: length=${m.questionIds.length}, expected 30`);
      if (new Set(m.questionIds).size !== 30) fail(`${m.id}: duplicate questionIds`);
      let ex = 0, th = 0;
      for (const id of m.questionIds) {
        const q = QUESTION_MAP[id];
        if (!q) fail(`${m.id}: unknown questionId ${id}`);
        else if (q.kind === 'exercise') ex++;
        else th++;
      }
      if (ex !== 18 || th !== 12) fail(`${m.id}: expected 18 ex / 12 th, got ${ex}/${th}`);
      console.log(`  ${m.id}: 30 Qs (18 ex / 12 th), 70m`);
    }

    console.log('--- 5. Checking ESSAY_MODELS ---');
    if (ESSAY_MODELS.length !== 10) fail(`Expected 10 ESSAY_MODELS, got ${ESSAY_MODELS.length}`);
    for (const e of ESSAY_MODELS) {
      const sum = e.steps.reduce((s, st) => s + st.points, 0);
      if (Math.abs(sum - 10) > 1e-6) fail(`Essay ${e.id}: points sum to ${sum}, expected 10`);
    }
    console.log(`Essays OK: ${ESSAY_MODELS.length} (all sum to 10.0 pts)`);

    console.log('--- 6. Checking PAST_EXAMS & public/past-exams/ ---');
    if (PAST_EXAMS.length !== 4) fail(`Expected 4 PAST_EXAMS, got ${PAST_EXAMS.length}`);
    const peMap = new Map();
    const peRefFiles = new Set();
    for (const pe of PAST_EXAMS) {
      const qm = new Set();
      peMap.set(pe.id, qm);
      let mcqCount = 0;
      for (const q of pe.questions) {
        qm.add(q.id);
        for (const f of q.figures) {
          const rel = `${pe.id}/${f.filename}`;
          peRefFiles.add(rel);
          const fp = path.join(ROOT, 'public', 'past-exams', pe.id, f.filename);
          if (!fs.existsSync(fp)) fail(`Missing past-exam image: ${fp}`);
          else if (fs.statSync(fp).size <= 500) fail(`Tiny past-exam image: ${fp}`);
        }
        q.subQuestions.forEach((sub, sIdx) => {
          if (sub.options !== undefined) {
            mcqCount += 1;
            if (!Array.isArray(sub.options) || sub.options.length < 2 || sub.options.length > 5) {
              fail(`${pe.id}/${q.id}#${sIdx}: options length invalid (${sub.options?.length})`);
            }
            if (new Set(sub.options.map((o) => o.trim())).size !== sub.options.length) {
              fail(`${pe.id}/${q.id}#${sIdx}: duplicate options`);
            }
            if (typeof sub.correctIndex !== 'number' || sub.correctIndex < 0 || sub.correctIndex >= sub.options.length) {
              fail(`${pe.id}/${q.id}#${sIdx}: invalid correctIndex ${sub.correctIndex}`);
            }
            if (sub.questionId && !QUESTION_MAP[sub.questionId]) {
              fail(`${pe.id}/${q.id}#${sIdx}: unknown linked questionId ${sub.questionId}`);
            }
          }
        });
      }
      if (pe.id === 'de-lt1' && mcqCount !== 50) fail(`de-lt1: expected 50 MCQ subQuestions, got ${mcqCount}`);
      if (pe.id === 'hk211' && mcqCount !== 16) fail(`hk211: expected 16 MCQ subQuestions, got ${mcqCount}`);
      if (mcqCount > 0) console.log(`  ${pe.id}: ${mcqCount} interactive MCQ subQuestions OK`);
    }
    const peRoot = path.join(ROOT, 'public', 'past-exams');
    for (const d of fs.readdirSync(peRoot)) {
      const sub = path.join(peRoot, d);
      if (!fs.statSync(sub).isDirectory()) continue;
      for (const fn of fs.readdirSync(sub)) {
        if (!peRefFiles.has(`${d}/${fn}`)) warn(`Orphaned past-exam image: ${d}/${fn}`);
      }
    }
    console.log(`Past exams OK: ${PAST_EXAMS.length} exams, ${peRefFiles.size} images`);

    console.log('--- 7. Checking EXAM_ANALYTICS Cross-Refs ---');
    for (const stat of [...EXERCISE_FREQUENCY_STATS, ...THEORY_FREQUENCY_STATS]) {
      for (const ref of stat.examRefs) {
        if (!peMap.has(ref.examId) || !peMap.get(ref.examId).has(ref.questionId)) {
          fail(`Stat ${stat.id}: broken ref ${ref.examId}/${ref.questionId}`);
        }
      }
    }
    for (const pil of EXAM_ANALYTICS.topMustKnowPillars) {
      for (const ref of pil.targetExamRefs) {
        if (!peMap.has(ref.examId) || !peMap.get(ref.examId).has(ref.questionId)) {
          fail(`Pillar ${pil.title}: broken ref ${ref.examId}/${ref.questionId}`);
        }
      }
    }

    console.log('--- 8. Checking FLASHCARDS ---');
    if (FLASHCARDS.length !== 35) fail(`Expected 35 FLASHCARDS, got ${FLASHCARDS.length}`);
    const fcIds = new Set(FLASHCARDS.map((c) => c.id));
    if (fcIds.size !== FLASHCARDS.length) fail('Duplicate flashcard IDs');
    console.log(`Flashcards OK: ${FLASHCARDS.length}`);

    console.log('--- 9. Checking LECTURE_VIDEOS ---');
    if (LECTURE_VIDEOS.length !== 15) fail(`Expected 15 LECTURE_VIDEOS, got ${LECTURE_VIDEOS.length}`);
    if (!LECTURE_PLAYLIST.playlistUrl.startsWith('https://')) fail('Invalid playlistUrl');
    const lvIds = new Set();
    for (const v of LECTURE_VIDEOS) {
      if (!v.id || lvIds.has(v.id)) fail(`Duplicate/missing lecture id: ${v.id}`);
      lvIds.add(v.id);
      if (!v.url.startsWith('https://www.youtube.com/watch?v=')) fail(`Invalid lecture URL: ${v.url}`);
    }
    console.log(`Lectures OK: ${LECTURE_VIDEOS.length} videos`);

    console.log('\n=== SUMMARY ===');
    if (warnings.length > 0) {
      console.log(`Warnings (${warnings.length}):`);
      for (const w of warnings) console.log(`  [WARN] ${w}`);
    }
    if (errors.length > 0) {
      console.error(`FAILED with ${errors.length} error(s):`);
      for (const e of errors) console.error(`  [ERR] ${e}`);
      process.exitCode = 1;
    } else {
      console.log('ALL VALIDATION CHECKS PASSED!');
    }
  } finally {
    await vite.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
