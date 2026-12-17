# Agent Instructions — CO1005 Intro to Computing Prep (HCMUT HK261)

1. **Read [`PROJECT_CONTEXT.md`](./PROJECT_CONTEXT.md) first** before scanning or searching files — do not waste tokens re-reading the whole repository.
2. **Design & Architecture Rules**: Preserve the zero-build classic `<script>` architecture (works on both `file://` and GitHub Pages), the **Warmly Tactile Study Studio** UI (Light Warmly Apricot / Dark Smoked Espresso), 100% English MCQs + bilingual VI–EN explanations, and the dedicated `#view-guide` (`Cẩm nang Bẫy 48`) page.
3. **Verification Gate**: Run `node --check` on all edited `js/*.js` files and `npm run validate` (`node scripts/validate_bank.mjs`) before every commit; bump `?v=N` query params in `index.html` when changing `css/styles.css` or `js/*.js`.
4. **Update Rule**: Update [`PROJECT_CONTEXT.md`](./PROJECT_CONTEXT.md) (affected sections + `Recent Changelog`) after any bug fix, feature, data/UI/config change, or release. Never put API keys, tokens, or secrets in git.
