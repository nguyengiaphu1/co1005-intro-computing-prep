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
  ...w.CS_QUESTIONS_P4
];

const errors = [];
console.log(`Loaded ${allQ.length} static questions across ${w.CS_CATEGORIES.length} topics.`);
console.log(`Loaded ${w.CS_GUIDE.traps.length} traps, ${w.CS_GUIDE.apis.length} API guides, ${w.CS_GUIDE.formulas.length} formula groups.`);

if (allQ.length !== 245) errors.push(`Expected 245 questions, got ${allQ.length}`);
if (w.CS_GUIDE.traps.length !== 48) errors.push(`Expected 48 traps, got ${w.CS_GUIDE.traps.length}`);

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
  if (!Array.isArray(q.options) || q.options.length !== 4) errors.push(`Q${q.id}: must have 4 options`);
  else if (new Set(q.options.map((o) => String(o).trim())).size !== 4) {
    errors.push(`Q${q.id}: duplicate option text: ${JSON.stringify(q.options)}`);
  }
  if (typeof q.answer !== 'number' || q.answer < 0 || q.answer > 3) errors.push(`Q${q.id}: invalid answer ${q.answer}`);
  if (!q.exp || !q.exp.core || !q.exp.tip) errors.push(`Q${q.id}: missing explanation core/tip`);
  if (q.diagram) {
    const svg = w.CS_SVG.get(q.diagram);
    if (!svg || !svg.startsWith('<svg')) errors.push(`Q${q.id}: diagram failed to render`);
  }
}

for (let i = 1; i <= allQ.length; i++) {
  if (!ids.has(i)) errors.push(`Missing ID ${i}`);
}

// Verify all 20 official Revision HK261 questions are present
if (revCount !== 20) errors.push(`Expected 20 official Revision HK261 questions, got ${revCount}`);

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

// Stress-test all 13 procedural structural generators (50 runs each = 650 problems!)
let genRuns = 0;
for (const gtype of w.CS_GENERATOR.types) {
  for (let i = 0; i < 50; i++) {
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
