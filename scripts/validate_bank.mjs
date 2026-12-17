// Automated Node.js Validation Suite for CO1005 Intro to Computing Question Bank,
// Official 7x4 HK261 Matrix Coverage, SVGs, 48 Traps, and 13 Structural Generators
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const sandbox = { window: {} };
sandbox.globalThis = sandbox;
sandbox.self = sandbox.window;

const files = [
  'js/svg-diagrams.js',
  'js/data-trap-guide.js',
  'js/data-part1.js',
  'js/data-part2.js',
  'js/data-part3.js',
  'js/data-part4.js',
  'js/data-part5-hk221.js',
  'js/generator.js'
];

for (const f of files) {
  const code = fs.readFileSync(path.join(root, f), 'utf8');
  vm.runInNewContext(code, sandbox, { filename: f });
}

const w = sandbox.window;
const allQ = [
  ...w.CS_QUESTIONS_P1,
  ...w.CS_QUESTIONS_P2,
  ...w.CS_QUESTIONS_P3,
  ...w.CS_QUESTIONS_P4,
  ...w.CS_QUESTIONS_P5
];

const errors = [];
console.log(`Loaded ${allQ.length} static questions across ${w.CS_CATEGORIES.length} topics.`);
console.log(`Loaded ${w.CS_GUIDE.traps.length} traps, ${w.CS_GUIDE.apis.length} API guides, ${w.CS_GUIDE.formulas.length} formula groups.`);

if (allQ.length !== 310) errors.push(`Expected 310 questions, got ${allQ.length}`);
if (w.CS_GUIDE.traps.length !== 56) errors.push(`Expected 56 traps, got ${w.CS_GUIDE.traps.length}`);

const trapIds = new Set(w.CS_GUIDE.traps.map((t) => t.id));
const ids = new Set();
const catCounts = {};
const bloomMatrix = {};
let revCount = 0, trapCount = 0, trapSCount = 0, codeCount = 0, svgCount = 0;

for (const q of allQ) {
  if (ids.has(q.id)) errors.push(`Duplicate ID: ${q.id}`);
  ids.add(q.id);
  catCounts[q.cat] = (catCounts[q.cat] || 0) + 1;
  const bKey = `${q.cat}:${q.bloom}`;
  bloomMatrix[bKey] = (bloomMatrix[bKey] || 0) + 1;

  if (q.isRevision) revCount++;
  if (q.isTrap) trapCount++;
  if (q.trapTier === 'S') trapSCount++;
  if (q.code) codeCount++;
  if (q.diagram) svgCount++;

  if (!q.stem || q.stem.trim().length < 10) errors.push(`Q${q.id}: invalid stem`);
  if (!['Remember', 'Understand', 'Apply', 'Analyze'].includes(q.bloom)) errors.push(`Q${q.id}: invalid bloom ${q.bloom}`);
  if (q.trapId && !trapIds.has(q.trapId)) errors.push(`Q${q.id}: unknown trapId ${q.trapId}`);
  if (!Array.isArray(q.options) || (q.options.length !== 4 && q.options.length !== 5)) errors.push(`Q${q.id}: must have 4 or 5 options`);
  else if (new Set(q.options.map((o) => String(o).trim())).size !== q.options.length) {
    errors.push(`Q${q.id}: duplicate option text: ${JSON.stringify(q.options)}`);
  }
  if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= q.options.length) errors.push(`Q${q.id}: invalid answer ${q.answer}`);
  if (!q.exp || !q.exp.core || !q.exp.tip) errors.push(`Q${q.id}: missing explanation core/tip`);
  if (q.diagram) {
    const svg = w.CS_SVG.get(q.diagram);
    if (!svg || !svg.startsWith('<svg')) errors.push(`Q${q.id}: diagram failed to render`);
  }
}

for (let i = 1; i <= allQ.length; i++) {
  if (!ids.has(i)) errors.push(`Missing ID ${i}`);
}

// Verify all 20 official Revision HK261 questions & exact answer keys from 65-slide Instructor PDF!
const expectedRevisionAnswers = [
  { id: 1, mustContain: 'Tue Wed' },
  { id: 2, mustContain: '12' },
  { id: 3, mustContain: '6 100C' },
  { id: 31, mustContain: '1 12' },
  { id: 32, mustContain: '7' },
  { id: 33, mustContain: '15' },
  { id: 61, mustContain: '4096' },
  { id: 62, mustContain: 'R = 14, M[31] = 14' },
  { id: 63, mustContain: '40' },
  { id: 91, mustContain: 'rejected' },
  { id: 92, mustContain: '8 and 6' },
  { id: 93, mustContain: '(An, 3) and (Binh, 2)' },
  { id: 121, mustContain: 'phone app labels a new photo' },
  { id: 122, mustContain: 'Overfitting' },
  { id: 123, mustContain: 'Reduce the learning rate' },
  { id: 151, mustContain: 'Less common character sequences' },
  { id: 152, mustContain: 'Integrity' },
  { id: 153, mustContain: 'Multi-factor authentication' },
  { id: 181, mustContain: "'R', turn right" },
  { id: 182, mustContain: '18' }
];
if (revCount !== 20) errors.push(`Expected 20 official Revision HK261 questions, got ${revCount}`);
for (const chk of expectedRevisionAnswers) {
  const q = allQ.find((x) => x.id === chk.id);
  if (!q || !q.isRevision) errors.push(`Revision Q#${chk.id} missing or not marked isRevision`);
  else {
    const ansText = q.options[q.answer];
    if (!ansText.includes(chk.mustContain)) {
      errors.push(`Revision Q#${chk.id} answer mismatch: got "${ansText}", expected substring "${chk.mustContain}"`);
    }
  }
}

// Verify all 50 official HK221 (Code 2211) answers against Solution 2211!
const hk221Expected = 'cdaaadaddbaaacaadeabccbbcabcbacbdcdccdbddddcecdbbb';
const hk221Qs = allQ.filter((x) => x.examSet === 'hk221').sort((a, b) => a.examQNum - b.examQNum);
if (hk221Qs.length !== 50) errors.push(`Expected 50 HK221 questions, got ${hk221Qs.length}`);
for (let i = 0; i < hk221Qs.length; i++) {
  const q = hk221Qs[i];
  const expectedIdx = 'abcde'.indexOf(hk221Expected[i]);
  if (q.examQNum !== i + 1) errors.push(`HK221 ordering mismatch at idx ${i}: got examQNum ${q.examQNum}`);
  if (q.answer !== expectedIdx) {
    errors.push(`HK221 Q${q.examQNum} (ID #${q.id}) answer mismatch: got ${'abcde'[q.answer]}, expected ${hk221Expected[i]}`);
  }
}
const nguamQs = allQ.filter((x) => x.examSet === 'nguam');
if (nguamQs.length !== 15) errors.push(`Expected 15 Ngũ Âm questions, got ${nguamQs.length}`);

// Check for stray CJK chars or placeholder corruption across all questions & traps
const cjkRx = /[\u4E00-\u9FFF]/;
for (const q of allQ) {
  const blob = `${q.stem} ${q.code || ''} ${q.options.join(' ')} ${q.exp.core} ${q.exp.tip} ${q.exp.distractors || ''}`;
  if (cjkRx.test(blob)) errors.push(`Q${q.id}: unexpected CJK character found`);
  if (/[\u0001\u0002]/.test(blob)) errors.push(`Q${q.id}: unexpected control char found`);
}
for (const t of w.CS_GUIDE.traps) {
  const blob = `${t.title} ${t.myth} ${t.truth} ${t.fix} ${t.code || ''}`;
  if (cjkRx.test(blob)) errors.push(`Trap ${t.id}: unexpected CJK character found`);
}

// Verify official 7x4 HK261 Matrix cell coverage!
console.log('\nChecking Official 7x4 HK261 Matrix cell coverage (need vs available):');
for (const row of w.CS_GUIDE.matrix.rows) {
  const parts = [];
  for (const level of ['Remember', 'Understand', 'Apply', 'Analyze']) {
    const need = row[level];
    const have = bloomMatrix[`${row.cat}:${level}`] || 0;
    parts.push(`${level}:${have}/${need}`);
    if (have < need) {
      errors.push(`Matrix shortage at Topic ${row.cat} (${level}): need ${need}, have ${have}`);
    }
  }
  console.log(`  Topic ${row.cat} (total ${row.total}): ${parts.join(' | ')}`);
}

// Stress-test all 13 procedural structural generators (100 runs each = 1300 problems!)
let genRuns = 0;
for (const gtype of w.CS_GENERATOR.types) {
  for (let i = 0; i < 100; i++) {
    const gq = w.CS_GENERATOR.generate(gtype.id);
    genRuns++;
    if (!gq || !gq.stem || gq.stem.includes('undefined') || gq.stem.includes('NaN')) {
      errors.push(`Generator ${gtype.id} bad stem: ${gq && gq.stem}`);
    }
    if (!Array.isArray(gq.options) || gq.options.length !== 4 || new Set(gq.options).size !== 4) {
      errors.push(`Generator ${gtype.id} bad options: ${JSON.stringify(gq && gq.options)}`);
    }
    if (typeof gq.answer !== 'number' || gq.answer < 0 || gq.answer > 3) {
      errors.push(`Generator ${gtype.id} bad answer: ${gq && gq.answer}`);
    }
    if (gq.code && (gq.code.includes('undefined') || gq.code.includes('NaN'))) {
      errors.push(`Generator ${gtype.id} bad code: ${gq.code}`);
    }
    if (cjkRx.test(`${gq.stem} ${gq.exp?.core || ''} ${gq.exp?.tip || ''}`)) {
      errors.push(`Generator ${gtype.id}: unexpected CJK character`);
    }
    if (gq.diagram) {
      const svg = w.CS_SVG.get(gq.diagram);
      if (!svg || !svg.startsWith('<svg')) errors.push(`Generator ${gtype.id} failed to render SVG`);
    }
  }
}

console.log('\nCategory counts:', catCounts);
console.log(`Stats: Revision20=${revCount}, Traps=${trapCount} (S-Tier=${trapSCount}), CodeQs=${codeCount}, SVGs=${svgCount}`);
console.log(`Stress-tested ${genRuns} dynamically generated questions across ${w.CS_GENERATOR.types.length} structural engines.`);

if (errors.length) {
  console.error('\nVALIDATION FAILED with', errors.length, 'errors:');
  for (const e of errors.slice(0, 30)) console.error(' -', e);
  process.exit(1);
} else {
  console.log('\nALL VALIDATIONS PASSED WITH 0 ERRORS!');
}
