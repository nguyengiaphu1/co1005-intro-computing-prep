# CO1005 Intro to Computing Prep (HK261) — Project Context & Agent Quickstart

> **Purpose**: Single-source-of-truth context file for AI assistants and developers. Read this file first in a new session instead of scanning the entire repository.
> **Last Updated**: 2026-12-17 (`main`: Added Full HK221 Final Exam Code 2211 50Q EN preset + 15 Ngũ Âm gap-closing traps + 8 S-Tier traps T49–T56 + 2 SVG flowcharts)

## 1. Project Overview & Tech Stack
- **Product**: Static SPA exam-prep web app for **CO1005 — Introduction to Computing (HCMUT HK261, classes CC01/CC02/CC04)** aligned with the official 45-question / 60-minute HK261 7×4 Bloom Matrix and instructor review slides (`https://lexuanbach.github.io/1005/index.html`).
- **Target Users & Devices**: HCMUT students on Desktop (`1366×900+`), Tablet (`805×900`), and Mobile (`390×844`), both online (GitHub Pages) and 100% offline (`file://`).
- **Stack**: Vanilla HTML5 + CSS3 + ES2020 JavaScript (zero build step, zero bundler, zero npm runtime dependencies). Classic deferred `<script>` tags populate `window.CS_*` globals so `index.html` works directly via `file://` and static hosting.
- **UI System**: **Warmly Tactile Study Studio** (matching `co1023-digital-systems-prep` v4) — Warmly Apricot light porcelain surfaces, Smoked Espresso dark mode (`color-scheme: dark` + `.theme-switching` atomic swap), 4 atmosphere presets (`warm`, `emerald`, `aqua`, `sunset`), Warmly Orb badge, sliding spring `.segmented-thumb` tabs, syntax-highlighted espresso code blocks, and 12 inline SVG diagram types.
- **Validation**: Node.js CLI validator (`npm run validate` → `node scripts/validate_bank.mjs`) + `node --check`.

## 2. Environments, Git & Live Deployment (Non-Secret)
- **Local Path**: `C:\Users\ASUS\.gemini\antigravity\scratch\co1005-intro-computing-prep`
- **GitHub Repo (Public)**: `https://github.com/nguyengiaphu1/co1005-intro-computing-prep` (remote `origin`, default branch `main`).
- **Live GitHub Pages URL**: `https://nguyengiaphu1.github.io/co1005-intro-computing-prep/` (deploys automatically from `main` root `/`; `.nojekyll` present).
- **Local Preview**: `python -m http.server 8768 --bind 127.0.0.1`
- **Client-Side Storage Keys (`localStorage`, no server/env vars)**:
  - `co1005_ic_prep_v2` — main app state & history (auto-migrates progress/history from legacy `co1005_ic_prep_v1`).
  - AI Generator config/history keys managed inside `js/ai-generator.js` (`localStorage` only; user supplies their own Gemini / OpenAI / Groq / OpenRouter key in the browser UI — never stored in repo).

## 3. Data Model / Schema, Security & Core APIs
- **Global Namespace (`window.*`)**:
  - `window.CS_SVG`: `{ get(key) }` — 13 static SVGs (incl. `hk221_q10_flowchart`, `hk221_q39_flowchart`) + dynamic 4-eye YOLO UNO line-follower SVG (`yolo_line_XXXX`).
  - `window.CS_CATEGORIES`: 7 official HK261 topics (`id: 1..7`, `name`, `short`).
  - `window.CS_GUIDE`: `{ traps[56], apis[8], formulas[3], matrix }`
    - `matrix`: Official HK261 45Q / 60m table — Topics 1..7 totals `[8, 7, 7, 6, 6, 6, 5]`; Bloom totals `{ Remember: 8, Understand: 13, Apply: 15, Analyze: 9 }`.
    - `traps`: 56 S/A-Tier traps (`T01`–`T56`: `id, topic, tier, title, myth, truth, code, fix`), including 8 past-exam/Ngũ Âm S-Tier traps (`T49`–`T56`).
  - `window.CS_QUESTIONS_P1`..`P5`: **310 static MCQs** (245 HK261 core + 50 full HK221 Final Exam Code 2211 in 100% English + 15 Ngũ Âm Điện Toán gap-closing traps; 20/20 official Revision HK261 Q01–Q20; 192 traps incl. 121 S-Tier; 143 code Qs; 24 SVGs).
    - Schema: `{ id, cat, bloom, isRevision?, examSet? ('hk221'|'nguam'), examQNum?, isLegacyArduino?, noShuffleOpts?, isTrap?, trapTier?, trapId?, source, stem, code?, codeLang?, diagram?, hint?, options[4|5], answer (0..options.length-1), exp: { core, trace?, tip, distractors? } }`.
  - `window.CS_GENERATOR`: `{ types[13], generate(typeId), mutateFromQuestion(q) }` — 13 offline structural/simulation engines (C++ switch/short-circuit/static/aliasing/recursion, Toy ASM, Mini SQL with `NULL`/`HAVING`, AI/GD, Security/LLM, YOLO UNO 4-eye + dynamic SVG, Structural Mutator).
  - `window.CS_AI`: `{ DEFAULT_MODELS, loadConfig, saveConfig, clearConfig, loadHistory, generateWithAI }` — optional browser-only LLM calls.
- **Persistent State (`co1005_ic_prep_v2`)**:
  - Practice progress (`answers`, `revealed`, `flagged`, `order`, `instantGrade`)
  - Appearance (`theme`, `wallpaper`, `blur`, `motion`)
  - History (`examHistory` max 25 full snapshots, `genHistory` max 60 solved variants + `genStreak`/`genBestStreak`/`genRight`/`genTotal`, `practiceLog` max 100 entries) + JSON Export/Import backup.
- **Security / HTML Safety**: All dynamic text goes through `esc()`; `highlightCode()` runs on already-escaped text via a **single-pass regex tokenizer** (never multi-pass placeholder tokens).

## 4. Codebase Map
- **Entry & Docs**:
  - `index.html` — SPA shell with 6 views (`#view-practice`, `#view-exam`, `#view-generator` + inline `#genHistoryCard`, `#view-history`, `#view-browse`, `#view-guide`), `#modeTabs` + `#modeTabThumb`, `#guidePageTabs` + `#guideTabThumb`, cache-busted asset links (`?v=3`).
  - `README.md`, `package.json`, `.nojekyll`, `.gitignore`.
- **Styles**:
  - `css/styles.css` — Full Warmly Tactile design system (tokens, Light/Dark + 4 atmospheres, `.segmented-thumb`, `.code-block-wrap` / `.code-pre code`, `.matrix-table`, `.trap-radar-grid` 7-col desktop, `.guide-grid`, `.gen-history-card`, responsive breakpoints `1120px`, `860px`, `720px`).
- **Controller & Engines**:
  - `js/app.js` — Main SPA state machine, `syncSegmentedThumb()`, `applyAppearance(instantTheme)`, Practice, 7×4 Mock Exam (`pickExactMatrix45`, locks `#guideModeTab` during active exam), Infinite/AI Generator + `renderInlineGenHistory()`, History Hub + JSON backup, Browse, Dedicated `renderGuidePage()` (3 sub-tabs + focus-safe live search), `hashchange` & keyboard shortcuts (`1-4`/`A-D`, `←`/`→`, `F`, `Enter`, `Esc`).
  - `js/generator.js` — 13 offline procedural & simulation question engines + `mutateFromQuestion()`.
  - `js/ai-generator.js` — Optional Gemini/OpenAI/Groq/OpenRouter JSON-validated question generator.
  - `js/svg-diagrams.js` — Static + dynamic SVG generators.
- **Question Bank & Guide Data**:
  - `js/data-trap-guide.js` — 7 `CS_CATEGORIES`, 56 `traps` (`T01`–`T56`), 8 `apis`, 3 `formulas` groups, official 7×4 `matrix`.
  - `js/data-part1.js` (IDs 1–60), `js/data-part2.js` (IDs 61–120), `js/data-part3.js` (IDs 121–210), `js/data-part4.js` (IDs 211–245 Hard Boss Apply/Analyze), `js/data-part5-hk221.js` (IDs 246–295 Full HK221 Final Exam Code 2211 EN + IDs 296–310 Ngũ Âm 15 Gap-Closing Traps).
- **Validation**:
  - `scripts/validate_bank.mjs` — Verifies 310 Qs, 20 official Revision HK261 keys, 50/50 official HK221 Solution 2211 keys, 15 Ngũ Âm gap-closing Qs, zero CJK/control-char leaks, all 28 cells of the 7×4 HK261 matrix, 56 traps, SVG references, and 1,300 dynamic generator runs.

## 5. Non-Negotiable Conventions & Verification Gate
- **Language Policy**: All MCQ stems & options are **100% English**; explanations (`exp.core`, `exp.tip`, `exp.distractors`) and UI chrome are **bilingual VI–EN / Vietnamese**.
- **Exam Integrity**: Active Mock Exam must disable `#guideModeTab` (`Đã khóa (Phòng thi)`) and block `#guide` navigation until submitted or cancelled.
- **UI Invariants**:
  - Every grid card containing `.code-block-wrap` must keep `min-width: 0; max-width: 100%;` so Mobile `390×844` has zero horizontal overflow.
  - `.code-pre code` must stay `background: transparent; border: 0; padding: 0;` so inline `code` rules inside `.trap-card` never stripe code blocks.
  - Theme toggle uses `.theme-switching` to suppress transitions atomically (preventing white-on-white button flash).
  - Bump `?v=N` in `index.html` after editing `css/styles.css` or `js/*.js`.
- **Verification Gate (Run before every commit)**:
  ```powershell
  Get-ChildItem js\*.js | ForEach-Object { node --check $_.FullName; if ($LASTEXITCODE -ne 0) { exit 1 } }
  npm run validate
  ```

## 6. Current Status & Open Backlog
- **Live Status**: Production live on GitHub Pages (`main` @ `63fb6cc`). All 245 static Qs, 28/28 matrix cells, 48 traps, 1,300 generator stress-tests, and Desktop/Tablet/Mobile E2E browser checks pass with 0 errors.
- **Open Backlog**:
  - Optional: add more hard past-exam / lab-specific variants if user shares additional CO1005 quizzes or YOLO UNO lab sheets.
  - Optional: verify live GitHub Pages URL after CDN cache settles when making future visual updates.

## 7. Maintenance Protocol & Recent Changelog
Update `Last Updated`, patch affected Sections 1–6, and append a row below before wrapping up any code/data/UI change. Skip updates for pure Q&A.

| Date | Version / Scope | Summary |
|---|---|---|
| 2026-12-17 | `d9f19c6` | Initial CO1005 HK261 SPA: 245 Qs (20/20 Revision), 7×4 matrix exam, 48 traps, 13 structural sims, AI generator. |
| 2026-12-17 | `1ac1016` | Added persistent History Hub (Exam/Generator/Practice + JSON backup), fixed mobile overflow, published GitHub Pages. |
| 2026-12-17 | `63fb6cc` | Redesigned UI to Warmly Tactile Study Studio (CO1023 v4 parity), promoted `Cẩm nang Bẫy` to dedicated full page `#guide`, added inline `#genHistoryCard`, fixed Dark Mode atomic toggle, mobile `.trap-card` overflow, popover edge clamping, and `.code-pre code` background striping. |
| 2026-12-17 | `context` | Bootstrapped `AGENTS.md` and `PROJECT_CONTEXT.md` following the `project-context` skill protocol. |
| 2026-12-17 | `v1.3.0` | Added `js/data-part5-hk221.js` (50Q full HK221 Final Exam Code 2211 in 100% EN + 15Q Ngũ Âm Điện Toán gap closers = 310 Qs), 8 S-Tier traps (`T49`–`T56` = 56 traps), 2 SVG flowcharts (`hk221_q10_flowchart`, `hk221_q39_flowchart`), 5-option (`A–E`) & `noShuffleOpts` support, dedicated HK221 & Ngũ Âm Mock Exam presets + Practice/Browse filters, and Solution 2211 automated key verification. |
