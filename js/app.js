/* ==========================================================================
   CO1005 Introduction to Computing (HK261) — Main SPA Controller
   Warmly Tactile Study Studio Edition
   Modes: Practice (310 Qs) | Mock Exam (45Q/60m + HK221 50Q + Ngũ Âm 15Q)
          | Unlimited Structural & AI | Full History Hub | Browse | Guide (56 Traps)
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'co1005_ic_prep_v2';
  const LEGACY_STORAGE_KEY = 'co1005_ic_prep_v1';
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];
  const BLOOM_LABELS = {
    Remember: 'Ghi nhớ',
    Understand: 'Thông hiểu',
    Apply: 'Vận dụng',
    Analyze: 'Phân tích'
  };

  const ALL_QUESTIONS = []
    .concat(window.CS_QUESTIONS_P1 || [])
    .concat(window.CS_QUESTIONS_P2 || [])
    .concat(window.CS_QUESTIONS_P3 || [])
    .concat(window.CS_QUESTIONS_P4 || [])
    .concat(window.CS_QUESTIONS_P5 || []);

  const CATEGORIES = window.CS_CATEGORIES || [];
  const CAT_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

  const state = {
    mode: 'practice',
    theme: 'light',
    wallpaper: 'warm',
    blur: 14,
    motion: true,
    // Practice
    order: ALL_QUESTIONS.map((q) => q.id),
    answers: {},
    revealed: {},
    flagged: {},
    hintOpen: {},
    catFilter: 'all',
    statusFilter: 'all',
    trapIdFilter: null,
    instantGrade: true,
    currentPos: 0,
    // Dedicated Guide Page (Traps / APIs / Matrix & Formulas)
    guideTab: 'traps',
    guideTrapCat: 'all',
    guideTrapTier: 'all',
    guideQuery: '',
    // Exam
    examPreset: 'matrix45',
    examActive: false,
    examQuestions: [],
    examAnswers: {},
    examTimerSec: 0,
    examTotalSec: 0,
    examInterval: null,
    examTitle: '',
    examSubmitted: false,
    customMatrix: { 1: 8, 2: 7, 3: 7, 4: 6, 5: 6, 6: 6, 7: 5 },
    // Generator
    genEngine: 'algo', // 'algo' | 'ai'
    genType: 'all',
    genCurrent: null,
    genChosen: null,
    genStreak: 0,
    genBestStreak: 0,
    genRight: 0,
    genTotal: 0,
    aiLoading: false,
    // Persistent History
    examHistory: [],    // [{ id, ts, title, right, total, scale10, passed, spentSec, catStats, bloomStats, questions, answers }]
    genHistory: [],     // [{ id, ts, chosen, isOk, q }]
    practiceLog: [],    // [{ ts, qId, chosen, isOk }]
    historyTab: 'exams',
    historyOnlyWrong: false,
    // Browse
    browseQuery: '',
    browseCat: 'all',
    browseTag: 'all',
    browseShowAns: true,
    browseUserPick: {},
    browseOpenExp: {},
    genHistOnlyWrong: false
  };

  // ==================== PERSISTENCE ====================
  function loadState() {
    try {
      let raw = localStorage.getItem(STORAGE_KEY);
      let isMigrated = false;
      if (!raw) {
        raw = localStorage.getItem(LEGACY_STORAGE_KEY);
        isMigrated = Boolean(raw);
      }
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.theme) state.theme = saved.theme;
      if (!isMigrated) {
        if (saved.wallpaper) state.wallpaper = saved.wallpaper;
        if (typeof saved.blur === 'number') state.blur = saved.blur;
      }
      if (typeof saved.motion === 'boolean') state.motion = saved.motion;
      if (saved.answers && typeof saved.answers === 'object') state.answers = saved.answers;
      if (saved.revealed && typeof saved.revealed === 'object') state.revealed = saved.revealed;
      if (saved.flagged && typeof saved.flagged === 'object') state.flagged = saved.flagged;
      if (typeof saved.instantGrade === 'boolean') state.instantGrade = saved.instantGrade;
      if (Array.isArray(saved.order) && saved.order.length === ALL_QUESTIONS.length) {
        state.order = saved.order;
      }
      if (typeof saved.genStreak === 'number') state.genStreak = saved.genStreak;
      if (typeof saved.genBestStreak === 'number') state.genBestStreak = saved.genBestStreak;
      if (typeof saved.genRight === 'number') state.genRight = saved.genRight;
      if (typeof saved.genTotal === 'number') state.genTotal = saved.genTotal;
      if (Array.isArray(saved.examHistory)) state.examHistory = saved.examHistory;
      if (Array.isArray(saved.genHistory)) state.genHistory = saved.genHistory;
      if (Array.isArray(saved.practiceLog)) state.practiceLog = saved.practiceLog;
    } catch (_) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        theme: state.theme,
        wallpaper: state.wallpaper,
        blur: state.blur,
        motion: state.motion,
        answers: state.answers,
        revealed: state.revealed,
        flagged: state.flagged,
        instantGrade: state.instantGrade,
        order: state.order,
        genStreak: state.genStreak,
        genBestStreak: state.genBestStreak,
        genRight: state.genRight,
        genTotal: state.genTotal,
        examHistory: state.examHistory.slice(0, 25),
        genHistory: state.genHistory.slice(0, 60),
        practiceLog: state.practiceLog.slice(0, 100)
      }));
    } catch (_) {}
    updateHistoryBadges();
  }

  function formatDateTime(ts) {
    try {
      return new Date(ts).toLocaleString('vi-VN', {
        hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric'
      });
    } catch (_) {
      return '';
    }
  }

  function updateHistoryBadges() {
    const totalCount = state.examHistory.length + state.genHistory.length + state.practiceLog.length;
    const elTab = document.getElementById('tabHistoryCount');
    if (elTab) elTab.textContent = String(totalCount);
    const elEx = document.getElementById('histExamBadge');
    if (elEx) elEx.textContent = String(state.examHistory.length);
    const elGen = document.getElementById('histGenBadge');
    if (elGen) elGen.textContent = String(state.genHistory.length);
    const elAct = document.getElementById('histActBadge');
    if (elAct) elAct.textContent = String(state.practiceLog.length);
  }

  // ==================== HELPERS & SYNTAX HIGHLIGHTER ====================
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getQById(id) {
    return ALL_QUESTIONS.find((q) => q.id === id);
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function highlightCode(code, lang) {
    const safe = esc(code);
    let rx;
    if (lang === 'SQL') {
      rx = /(--[^\n]*)|('[^']*?')|\b(SELECT|FROM|WHERE|GROUP BY|HAVING|ORDER BY|INSERT INTO|VALUES|BETWEEN|AND|OR|NOT|IN|LIKE|IS|NULL|ASC|DESC|COUNT|AVG|SUM|MIN|MAX|CREATE TABLE|PRIMARY KEY|FOREIGN KEY)\b|\b(\d+(?:\.\d+)?)\b/gi;
      return safe.replace(rx, (m, cm, str, kw, num) => {
        if (cm) return `<span class="tok-cm">${cm}</span>`;
        if (str) return `<span class="tok-str">${str}</span>`;
        if (kw) return `<span class="tok-kw">${kw}</span>`;
        if (num) return `<span class="tok-num">${num}</span>`;
        return m;
      });
    }
    if (lang === 'Toy ASM') {
      rx = /(;[^\n]*)|\b(LOAD|ADD|SUB|STORE|JUMP|JPOS|JZERO|HALT|COMPARE)\b|\b(\d+(?:\.\d+)?)\b/g;
      return safe.replace(rx, (m, cm, kw, num) => {
        if (cm) return `<span class="tok-cm">${cm}</span>`;
        if (kw) return `<span class="tok-kw">${kw}</span>`;
        if (num) return `<span class="tok-num">${num}</span>`;
        return m;
      });
    }
    rx = /(\/\/[^\n]*)|(&quot;[^&]*?&quot;|'[^']*?')|\b(if|else|switch|case|default|break|continue|while|do|for|return|static|const|true|false|using|namespace|goto|typeid)\b|\b(int|double|float|char|bool|void|string|auto)\b|\b(cout|cin|endl|std|setprecision|setw|fixed|abs|sqrt|setup|loop|delay|pinMode|analogRead|analogWrite|digitalRead|digitalWrite|line_read_all|motor_set|motor_stop|HIGH|LOW|INPUT|OUTPUT|LEFT|RIGHT)\b|\b(\d+(?:\.\d+)?)\b/g;
    return safe.replace(rx, (m, cm, str, kw, typ, fn, num) => {
      if (cm) return `<span class="tok-cm">${cm}</span>`;
      if (str) return `<span class="tok-str">${str}</span>`;
      if (kw) return `<span class="tok-kw">${kw}</span>`;
      if (typ) return `<span class="tok-type">${typ}</span>`;
      if (fn) return `<span class="tok-fn">${fn}</span>`;
      if (num) return `<span class="tok-num">${num}</span>`;
      return m;
    });
  }

  function renderCodeBlock(code, lang) {
    if (!code) return '';
    return `
      <div class="code-block-wrap">
        <div class="code-block-head">
          <span class="code-dots"><i></i><i></i><i></i></span>
          <span>${esc(lang || 'C++17')}</span>
        </div>
        <pre class="code-pre"><code>${highlightCode(code, lang || 'C++17')}</code></pre>
      </div>
    `;
  }

  function renderTraceTable(trace) {
    if (!Array.isArray(trace) || trace.length < 2) return '';
    const head = trace[0].map((c) => `<th>${esc(c)}</th>`).join('');
    const rows = trace.slice(1).map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('');
    return `
      <div class="trace-table-wrap">
        <table class="trace-table">
          <thead><tr>${head}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function showToast(msg) {
    const host = document.getElementById('toastHost');
    const el = document.createElement('div');
    el.className = 'toast-msg';
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 0.2s, transform 0.2s';
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  let modalConfirmCallback = null;
  function openConfirmModal(title, message, confirmText, onConfirm) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalMessage').textContent = message;
    document.getElementById('modalConfirmBtn').textContent = confirmText || 'Xác nhận';
    modalConfirmCallback = onConfirm;
    document.getElementById('confirmModal').hidden = false;
  }
  function closeConfirmModal() {
    document.getElementById('confirmModal').hidden = true;
    modalConfirmCallback = null;
  }

  // ==================== APPEARANCE ====================
  function applyAppearance(instantTheme) {
    const root = document.documentElement;
    if (instantTheme) root.classList.add('theme-switching');
    root.setAttribute('data-theme', state.theme);
    root.setAttribute('data-wallpaper', state.wallpaper);
    root.style.setProperty('--glass-blur', state.blur + 'px');
    root.classList.toggle('motion-paused', !state.motion);
    if (instantTheme) {
      void root.offsetHeight;
      requestAnimationFrame(() => root.classList.remove('theme-switching'));
    }

    document.getElementById('blurSlider').value = String(state.blur);
    document.getElementById('blurValueLabel').textContent = state.blur + 'px';
    document.getElementById('motionToggle').checked = state.motion;
    document.querySelectorAll('.wp-swatch').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.wp === state.wallpaper);
    });
    const isDark = state.theme === 'dark';
    document.getElementById('themeToggleLabel').textContent = isDark ? 'Nền sáng' : 'Nền tối';
    document.getElementById('themeIcon').innerHTML = isDark
      ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
      : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  }

  // ==================== MODE SWITCHING ====================
  function switchMode(newMode) {
    if (state.examActive && !state.examSubmitted && newMode !== 'exam') {
      openConfirmModal(
        'Đang trong phòng thi thử!',
        'Bạn đang có bài thi bấm giờ chưa nộp. Rời sang chế độ khác sẽ huỷ bài thi hiện tại.',
        'Huỷ đề & Rời đi',
        () => {
          stopExamTimer();
          state.examActive = false;
          updateGuideLock();
          document.getElementById('examActiveView').hidden = true;
          document.getElementById('examResultsView').hidden = true;
          document.getElementById('examSetupView').hidden = false;
          actuallySwitchMode(newMode);
        }
      );
      return;
    }
    actuallySwitchMode(newMode);
  }

  // ==================== SLIDING SEGMENTED THUMB ====================
  function syncSegmentedThumb(navEl, thumbEl, instant) {
    if (!navEl || !thumbEl) return;
    const activeBtn = navEl.querySelector('.active');
    if (!activeBtn) return;
    if (activeBtn.offsetWidth === 0) {
      requestAnimationFrame(() => syncSegmentedThumb(navEl, thumbEl, true));
      return;
    }
    const left = activeBtn.offsetLeft;
    const width = activeBtn.offsetWidth;
    if (instant) {
      thumbEl.classList.add('no-transition');
      thumbEl.style.width = width + 'px';
      thumbEl.style.transform = `translateX(${left}px)`;
      navEl.classList.add('has-thumb');
      thumbEl.classList.add('ready');
      void thumbEl.offsetWidth;
      requestAnimationFrame(() => thumbEl.classList.remove('no-transition'));
    } else {
      navEl.classList.add('has-thumb');
      thumbEl.classList.add('ready');
      thumbEl.style.width = width + 'px';
      thumbEl.style.transform = `translateX(${left}px)`;
    }
  }

  function syncAllThumbs(instant) {
    syncSegmentedThumb(document.getElementById('modeTabs'), document.getElementById('modeTabThumb'), instant);
    if (state.mode === 'guide') {
      syncSegmentedThumb(document.getElementById('guidePageTabs'), document.getElementById('guideTabThumb'), instant);
    }
  }

  function actuallySwitchMode(newMode) {
    if (newMode === 'guide' && state.examActive && !state.examSubmitted) {
      showToast('Trang Cẩm nang Bẫy đã khóa trong phòng thi!');
      return;
    }
    state.mode = newMode;
    try { history.replaceState(null, '', '#' + newMode); } catch (_) {}
    document.querySelectorAll('.mode-tab').forEach((tab) => {
      const active = tab.dataset.mode === newMode;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.mode-view').forEach((sec) => {
      const active = sec.id === 'view-' + newMode;
      sec.hidden = !active;
      sec.classList.toggle('active', active);
    });
    syncSegmentedThumb(document.getElementById('modeTabs'), document.getElementById('modeTabThumb'), false);
    if (newMode === 'practice') renderPractice();
    else if (newMode === 'guide') renderGuidePage(true);
    else if (newMode === 'generator') {
      if (!state.genCurrent && state.genEngine === 'algo') nextGeneratedQuestion();
      else renderGeneratorCard();
      renderInlineGenHistory();
    } else if (newMode === 'history') renderHistory();
    else if (newMode === 'browse') renderBrowse();
  }

  function updateGuideLock() {
    const locked = state.examActive && !state.examSubmitted;
    const btn = document.getElementById('guideModeTab');
    const lbl = document.getElementById('guideTabLabel');
    if (btn) btn.disabled = locked;
    if (lbl) lbl.textContent = locked ? 'Đã khóa (Phòng thi)' : 'Cẩm nang Bẫy';
    syncSegmentedThumb(document.getElementById('modeTabs'), document.getElementById('modeTabThumb'), true);
  }

  // ==================== PRACTICE MODE ====================
  function getFilteredIds() {
    return state.order.filter((id) => {
      const q = getQById(id);
      if (!q) return false;
      if (state.trapIdFilter && q.trapId !== state.trapIdFilter) return false;
      if (state.catFilter !== 'all' && String(q.cat) !== String(state.catFilter)) return false;
      const ans = state.answers[id];
      const hasAns = ans !== undefined;
      switch (state.statusFilter) {
        case 'unanswered': return !hasAns;
        case 'correct': return hasAns && ans === q.answer;
        case 'wrong': return hasAns && ans !== q.answer;
        case 'flagged': return Boolean(state.flagged[id]);
        case 'revision': return Boolean(q.isRevision);
        case 'hk221': return q.examSet === 'hk221';
        case 'nguam': return q.examSet === 'nguam';
        case 'trap': return Boolean(q.isTrap);
        case 'trapS': return q.trapTier === 'S';
        case 'code': return Boolean(q.code);
        case 'applyAnalyze': return q.bloom === 'Apply' || q.bloom === 'Analyze';
        case 'svg': return Boolean(q.diagram);
        default: return true;
      }
    });
  }

  function renderPracticeStats() {
    const total = ALL_QUESTIONS.length;
    let answered = 0, correct = 0, wrong = 0, flagged = 0;
    for (const q of ALL_QUESTIONS) {
      if (state.answers[q.id] !== undefined) {
        answered++;
        if (state.answers[q.id] === q.answer) correct++;
        else wrong++;
      }
      if (state.flagged[q.id]) flagged++;
    }
    const pct = total ? Math.round((answered / total) * 100) : 0;
    document.getElementById('statAnswered').textContent = String(answered);
    document.getElementById('statTotal').textContent = '/' + total;
    document.getElementById('statCorrect').textContent = String(correct);
    document.getElementById('statWrong').textContent = String(wrong);
    document.getElementById('statFlagged').textContent = String(flagged);
    document.getElementById('progressPercent').textContent = pct + '%';
    document.getElementById('progressBarFill').style.width = pct + '%';
    document.getElementById('tabPracticeCount').textContent = String(total);
  }

  function renderPractice() {
    renderPracticeStats();
    const list = getFilteredIds();
    const card = document.getElementById('practiceQuestionCard');
    const navGrid = document.getElementById('practiceNavGrid');
    document.getElementById('navCountLabel').textContent = list.length + ' câu';

    if (list.length === 0) {
      card.innerHTML = `
        <div class="empty-state">
          <h3>Không có câu hỏi nào khớp bộ lọc hiện tại</h3>
          <p class="muted-text">Hãy đổi lại bộ lọc chủ đề/trạng thái để tiếp tục luyện tập.</p>
          <button type="button" class="glass-btn btn-primary" id="clearFiltersBtn">Xoá toàn bộ bộ lọc</button>
        </div>
      `;
      navGrid.innerHTML = '';
      const clearBtn = document.getElementById('clearFiltersBtn');
      if (clearBtn) clearBtn.onclick = () => {
        state.catFilter = 'all';
        state.statusFilter = 'all';
        state.trapIdFilter = null;
        document.getElementById('catFilter').value = 'all';
        document.getElementById('statusFilter').value = 'all';
        state.currentPos = 0;
        renderPractice();
      };
      return;
    }

    if (state.currentPos >= list.length) state.currentPos = list.length - 1;
    if (state.currentPos < 0) state.currentPos = 0;

    const qId = list[state.currentPos];
    const q = getQById(qId);
    const chosen = state.answers[qId];
    const isRevealed = Boolean(state.revealed[qId]);
    const isFlagged = Boolean(state.flagged[qId]);
    const catObj = CAT_MAP[q.cat] || { short: 'Chủ đề ' + q.cat };
    const svgHtml = q.diagram ? window.CS_SVG.get(q.diagram) : '';
    const bloomVi = BLOOM_LABELS[q.bloom] || q.bloom || 'Vận dụng';

    const trapBanner = state.trapIdFilter
      ? `<div class="diff-banner" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
           <span>🎯 Đang lọc chuyên sâu theo bẫy <strong>${esc(state.trapIdFilter)}</strong> (${list.length} câu hỏi)</span>
           <button type="button" class="glass-btn" style="min-height:30px;padding:4px 10px;font-size:12px;" id="clearTrapFilterBtn">Thoát lọc bẫy</button>
         </div>`
      : '';

    const optsHtml = q.options.map((opt, idx) => {
      let cls = 'opt-btn';
      let tag = '';
      if (isRevealed) {
        if (idx === q.answer) {
          cls += ' correct';
          tag = chosen === idx ? '✓ Chính xác' : '✓ Đáp án đúng';
        } else if (chosen === idx) {
          cls += ' wrong';
          tag = '✗ Bạn chọn';
        }
      } else if (chosen === idx) {
        cls += ' selected';
        tag = 'Đã chọn';
      }
      return `
        <button type="button" class="${cls}" data-opt="${idx}" ${isRevealed ? 'disabled' : ''}>
          <span class="opt-letter">${LETTERS[idx]}</span>
          <span class="opt-text">${esc(opt)}</span>
          ${tag ? `<span class="opt-tag">${tag}</span>` : ''}
        </button>
      `;
    }).join('');

    const expHtml = isRevealed ? `
      <div class="exp-box">
        <div class="exp-head">
          <span class="exp-title">Giải thích chi tiết (Song ngữ Việt – Anh)</span>
          <span class="pill ${chosen === q.answer ? 'pill-correct' : (chosen !== undefined ? 'pill-wrong' : 'pill-accent')}">
            Đáp án đúng: ${LETTERS[q.answer]}
          </span>
        </div>
        <div class="exp-section"><strong>Phân tích:</strong> ${esc(q.exp.core)}</div>
        ${renderTraceTable(q.exp.trace)}
        <div class="exp-tip"><strong>💡 Mẹo ghi nhớ &amp; tránh bẫy:</strong> ${esc(q.exp.tip)}</div>
        ${q.exp.distractors ? `<div class="exp-warn"><strong>⚠️ Bẫy ở các phương án nhiễu:</strong> ${esc(q.exp.distractors)}</div>` : ''}
      </div>
    ` : '';

    card.innerHTML = `
      ${trapBanner}
      <div class="q-header">
        <div class="q-pills">
          <span class="pill pill-num">Câu ${state.currentPos + 1} / ${list.length}</span>
          <span class="pill pill-accent">${esc(catObj.short)}</span>
          <span class="pill">${esc(bloomVi)} (${esc(q.bloom || 'Apply')})</span>
          ${q.isRevision ? '<span class="pill pill-correct">Slide Revision HK261</span>' : ''}
          ${q.examSet === 'hk221' ? '<span class="pill pill-accent">HK221 #2211 · Q' + String(q.examQNum).padStart(2, '0') + '</span>' : ''}
          ${q.examSet === 'nguam' ? '<span class="pill pill-accent">Ngũ Âm · Gap Closer</span>' : ''}
          ${q.trapTier === 'S' ? `<span class="pill pill-trap-s">☠️ Bẫy S-Tier${q.trapId ? ' · ' + q.trapId : ''}</span>` : (q.isTrap ? `<span class="pill pill-trap">⚡ Bẫy A-Tier${q.trapId ? ' · ' + q.trapId : ''}</span>` : '')}
        </div>
        <button type="button" class="bookmark-btn ${isFlagged ? 'flagged' : ''}" id="toggleFlagBtn">
          ${isFlagged ? '★ Đã đánh dấu' : '☆ Đánh dấu'}
        </button>
      </div>

      <div class="q-source-line">
        <span>ID #${q.id}</span>
        <span>•</span>
        <span>${esc(q.source)}</span>
      </div>

      <h2 class="q-stem">${esc(q.stem)}</h2>

      ${renderCodeBlock(q.code, q.codeLang)}
      ${svgHtml ? `<div class="diagram-sheet">${svgHtml}</div>` : ''}

      ${q.hint && !isRevealed ? (state.hintOpen[qId]
        ? `<div class="q-hint-bar"><strong>Gợi ý (Hint):</strong> ${esc(q.hint)}</div>`
        : `<div><button type="button" class="glass-btn" style="min-height:32px;padding:4px 12px;font-size:12px;" id="showHintBtn">💡 Xem gợi ý (Hint)</button></div>`
      ) : ''}

      <div class="options-list">${optsHtml}</div>
      ${expHtml}

      <div class="q-footer">
        <div class="q-footer-left">
          <button type="button" class="glass-btn" id="prevQBtn" ${state.currentPos === 0 ? 'disabled' : ''}>← Câu trước</button>
          <button type="button" class="glass-btn btn-primary" id="nextQBtn" ${state.currentPos === list.length - 1 ? 'disabled' : ''}>Câu tiếp →</button>
          ${!isRevealed ? '<button type="button" class="glass-btn btn-accent-soft" id="revealAnsBtn">Xem đáp án</button>' : '<button type="button" class="glass-btn" id="retryQBtn">Làm lại câu này</button>'}
          <button type="button" class="glass-btn btn-warning-soft" id="mutateThisQBtn">⚡ Đột biến dạng này (∞)</button>
        </div>
        <div class="q-footer-right">
          <span class="kbd-hint"><kbd>1</kbd>-<kbd>4</kbd> chọn • <kbd>←</kbd><kbd>→</kbd> chuyển • <kbd>F</kbd> đánh dấu</span>
        </div>
      </div>
    `;

    const clearTrapBtn = document.getElementById('clearTrapFilterBtn');
    if (clearTrapBtn) clearTrapBtn.onclick = () => { state.trapIdFilter = null; state.currentPos = 0; renderPractice(); };

    const hintBtn = document.getElementById('showHintBtn');
    if (hintBtn) hintBtn.onclick = () => { state.hintOpen[qId] = true; renderPractice(); };

    card.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => handlePracticeChoice(qId, Number(btn.dataset.opt)));
    });
    document.getElementById('toggleFlagBtn').onclick = () => {
      if (state.flagged[qId]) delete state.flagged[qId];
      else state.flagged[qId] = true;
      saveState();
      renderPractice();
    };
    document.getElementById('prevQBtn').onclick = () => { if (state.currentPos > 0) { state.currentPos--; renderPractice(); } };
    document.getElementById('nextQBtn').onclick = () => { if (state.currentPos < list.length - 1) { state.currentPos++; renderPractice(); } };
    const revealBtn = document.getElementById('revealAnsBtn');
    if (revealBtn) revealBtn.onclick = () => { state.revealed[qId] = true; saveState(); renderPractice(); };
    const retryBtn = document.getElementById('retryQBtn');
    if (retryBtn) retryBtn.onclick = () => {
      delete state.answers[qId];
      delete state.revealed[qId];
      saveState();
      renderPractice();
    };
    document.getElementById('mutateThisQBtn').onclick = () => {
      state.genEngine = 'algo';
      syncEngineTabs();
      state.genCurrent = window.CS_GENERATOR.mutateFromQuestion(q);
      state.genChosen = null;
      actuallySwitchMode('generator');
      renderGeneratorCard();
      showToast('Đã tạo biến thể cấu trúc mới từ Chủ đề ' + q.cat + '!');
    };

    // Navigator Grid
    const frag = document.createDocumentFragment();
    list.forEach((id, pos) => {
      const itemQ = getQById(id);
      const cell = document.createElement('button');
      cell.type = 'button';
      let cls = 'nav-cell';
      if (pos === state.currentPos) cls += ' current';
      if (state.revealed[id] && state.answers[id] !== undefined) {
        cls += state.answers[id] === itemQ.answer ? ' is-correct' : ' is-wrong';
      }
      if (state.flagged[id]) cls += ' is-flagged';
      cell.className = cls;
      cell.textContent = String(pos + 1);
      cell.title = `Câu #${id} — ${itemQ.source}`;
      cell.onclick = () => { state.currentPos = pos; renderPractice(); };
      frag.appendChild(cell);
    });
    navGrid.innerHTML = '';
    navGrid.appendChild(frag);
  }

  function handlePracticeChoice(qId, optIdx) {
    if (state.revealed[qId]) return;
    const q = getQById(qId);
    state.answers[qId] = optIdx;
    if (state.instantGrade) state.revealed[qId] = true;
    if (q) {
      state.practiceLog.unshift({
        ts: Date.now(),
        qId: q.id,
        chosen: optIdx,
        isOk: optIdx === q.answer
      });
      if (state.practiceLog.length > 100) state.practiceLog.length = 100;
    }
    saveState();
    renderPractice();
  }

  // ==================== MOCK EXAM MODE (OFFICIAL 7x4 HK261 MATRIX!) ====================
  function buildCustomMatrixInputs() {
    const host = document.getElementById('customMatrixInputs');
    host.innerHTML = CATEGORIES.map((c) => {
      const avail = ALL_QUESTIONS.filter((q) => q.cat === c.id).length;
      const val = state.customMatrix[c.id] || 0;
      return `
        <div class="matrix-item">
          <span>${esc(c.short)} <small style="color:var(--ink-muted)">(max ${avail})</small></span>
          <input type="number" class="glass-input matrix-num" data-mcat="${c.id}" min="0" max="${avail}" value="${val}">
        </div>
      `;
    }).join('');
    host.querySelectorAll('input').forEach((inp) => {
      inp.addEventListener('input', () => {
        const cid = Number(inp.dataset.mcat);
        state.customMatrix[cid] = Math.max(0, Math.min(Number(inp.max), Number(inp.value) || 0));
        updateCustomMatrixSummary();
      });
    });
    updateCustomMatrixSummary();
  }

  function updateCustomMatrixSummary() {
    const tot = Object.values(state.customMatrix).reduce((a, b) => a + b, 0);
    const mins = Number(document.getElementById('customExamMinutes').value) || 60;
    document.getElementById('customMatrixTotal').textContent = `Tổng: ${tot} câu • ${mins} phút`;
  }

  function pickExactMatrix45() {
    const matrix = window.CS_GUIDE.matrix;
    const chosen = [];
    const usedIds = new Set();

    for (const row of matrix.rows) {
      const catPool = shuffleArr(ALL_QUESTIONS.filter((q) => q.cat === row.cat && !q.isLegacyArduino));
      const rowPicked = [];
      for (const level of ['Remember', 'Understand', 'Apply', 'Analyze']) {
        const need = row[level] || 0;
        const levelPool = catPool.filter((q) => q.bloom === level && !usedIds.has(q.id));
        for (const q of levelPool.slice(0, need)) {
          rowPicked.push(q);
          usedIds.add(q.id);
        }
      }
      // Top-up from same topic if any Bloom bucket was slightly short
      if (rowPicked.length < row.total) {
        const fallback = catPool.filter((q) => !usedIds.has(q.id));
        for (const q of fallback.slice(0, row.total - rowPicked.length)) {
          rowPicked.push(q);
          usedIds.add(q.id);
        }
      }
      chosen.push(...rowPicked);
    }
    return shuffleArr(chosen);
  }

  function buildExamQuestionList(preset) {
    if (preset === 'matrix45') {
      return { title: 'Đề Cuối Kỳ Chính Thức HK261 (Ma trận 45 câu)', minutes: 60, list: pickExactMatrix45() };
    }
    if (preset === 'hk221') {
      const hk = ALL_QUESTIONS
        .filter((q) => q.examSet === 'hk221')
        .sort((a, b) => (a.examQNum || 0) - (b.examQNum || 0));
      return { title: 'Đề Thật Cuối Kỳ HK221 — Mã đề 2211 (50 câu · 100% EN)', minutes: 60, list: hk };
    }
    if (preset === 'nguam15') {
      const na = ALL_QUESTIONS
        .filter((q) => q.examSet === 'nguam')
        .sort((a, b) => (a.examQNum || 0) - (b.examQNum || 0));
      return { title: 'Bộ 15 Câu Bẫy Gắt Ngũ Âm Điện Toán (100% EN)', minutes: 20, list: na };
    }
    if (preset === 'revision20') {
      const rev = ALL_QUESTIONS.filter((q) => q.isRevision);
      return { title: 'Bộ 20 Câu Slide Revision Chính Thức HK261', minutes: 30, list: rev };
    }
    if (preset === 'traps30') {
      const sTraps = shuffleArr(ALL_QUESTIONS.filter((q) => q.trapTier === 'S'));
      const aTraps = shuffleArr(ALL_QUESTIONS.filter((q) => q.isTrap && q.trapTier !== 'S'));
      return { title: 'Đề Săn Bẫy Boss (30 câu S/A-Tier)', minutes: 45, list: sTraps.concat(aTraps).slice(0, 30) };
    }
    // Custom matrix
    const onlyTraps = document.getElementById('customOnlyTraps').checked;
    const mins = Math.max(10, Math.min(180, Number(document.getElementById('customExamMinutes').value) || 60));
    const list = [];
    for (const c of CATEGORIES) {
      const need = state.customMatrix[c.id] || 0;
      if (need <= 0) continue;
      let pool = ALL_QUESTIONS.filter((q) => q.cat === c.id);
      if (onlyTraps) {
        const t = shuffleArr(pool.filter((q) => q.isTrap));
        const r = shuffleArr(pool.filter((q) => !q.isTrap));
        pool = t.concat(r);
      } else {
        pool = shuffleArr(pool);
      }
      list.push(...pool.slice(0, need));
    }
    return { title: `Đề Ma Trận Tùy Chỉnh (${list.length} câu)`, minutes: mins, list: shuffleArr(list) };
  }

  function prepareExamItems(rawList, shuffleOpts) {
    return rawList.map((q) => {
      if (!shuffleOpts || q.noShuffleOpts) return Object.assign({}, q, { options: q.options.slice() });
      const indexed = q.options.map((text, idx) => ({ text, isAns: idx === q.answer }));
      const sh = shuffleArr(indexed);
      return Object.assign({}, q, {
        options: sh.map((x) => x.text),
        answer: sh.findIndex((x) => x.isAns)
      });
    });
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function stopExamTimer() {
    if (state.examInterval) {
      clearInterval(state.examInterval);
      state.examInterval = null;
    }
  }

  function startMockExam() {
    const built = buildExamQuestionList(state.examPreset);
    if (!built.list.length) {
      showToast('Hãy chọn ít nhất 1 câu hỏi trong Ma trận tùy chỉnh!');
      return;
    }
    const shuffleOpts = document.getElementById('examShuffleOpts').checked;
    state.examTitle = built.title;
    state.examQuestions = prepareExamItems(built.list, shuffleOpts);
    state.examAnswers = {};
    state.examTotalSec = built.minutes * 60;
    state.examTimerSec = state.examTotalSec;
    state.examActive = true;
    state.examSubmitted = false;

    updateGuideLock();
    document.getElementById('examSetupView').hidden = true;
    document.getElementById('examResultsView').hidden = true;
    document.getElementById('examActiveView').hidden = false;
    document.getElementById('examActiveTitle').textContent = state.examTitle;
    renderExamSheet();
    updateExamTopBar();

    stopExamTimer();
    state.examInterval = setInterval(() => {
      state.examTimerSec--;
      updateExamTopBar();
      if (state.examTimerSec <= 0) {
        stopExamTimer();
        showToast('Hết giờ làm bài! Hệ thống tự động nộp bài.');
        finishExam();
      }
    }, 1000);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateExamTopBar() {
    const answered = Object.keys(state.examAnswers).length;
    const total = state.examQuestions.length;
    document.getElementById('examTimerDisplay').textContent = formatTime(Math.max(0, state.examTimerSec));
    document.getElementById('examAnsweredDisplay').textContent = `Đã chọn: ${answered}/${total} câu`;
  }

  function renderExamSheet() {
    const host = document.getElementById('examSheetContainer');
    host.innerHTML = state.examQuestions.map((q, idx) => {
      const chosen = state.examAnswers[idx];
      const svgHtml = q.diagram ? window.CS_SVG.get(q.diagram) : '';
      const catShort = (CAT_MAP[q.cat] && CAT_MAP[q.cat].short) || ('Chủ đề ' + q.cat);
      const bloomVi = BLOOM_LABELS[q.bloom] || q.bloom || 'Apply';
      const opts = q.options.map((text, oi) => `
        <button type="button" class="opt-btn ${chosen === oi ? 'selected' : ''}" data-eq="${idx}" data-eo="${oi}">
          <span class="opt-letter">${LETTERS[oi]}</span>
          <span class="opt-text">${esc(text)}</span>
        </button>
      `).join('');
      return `
        <article class="glass-panel exam-q-card">
          <div class="q-pills">
            <span class="pill pill-num">Câu ${idx + 1} / ${state.examQuestions.length}</span>
            <span class="pill pill-accent">${esc(catShort)}</span>
            <span class="pill">${esc(bloomVi)}</span>
            ${q.trapTier === 'S' ? '<span class="pill pill-trap-s">Bẫy S-Tier</span>' : ''}
          </div>
          <h3 class="q-stem">${esc(q.stem)}</h3>
          ${renderCodeBlock(q.code, q.codeLang)}
          ${svgHtml ? `<div class="diagram-sheet">${svgHtml}</div>` : ''}
          <div class="exam-opts-2x2">${opts}</div>
        </article>
      `;
    }).join('');

    host.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qi = Number(btn.dataset.eq);
        const oi = Number(btn.dataset.eo);
        state.examAnswers[qi] = oi;
        btn.parentElement.querySelectorAll('.opt-btn').forEach((b) => {
          b.classList.toggle('selected', Number(b.dataset.eo) === oi);
        });
        updateExamTopBar();
      });
    });
  }

  function finishExam() {
    stopExamTimer();
    state.examSubmitted = true;
    updateGuideLock();

    const qs = state.examQuestions;
    let right = 0;
    const catStats = {};
    const bloomStats = { Remember: { right: 0, total: 0 }, Understand: { right: 0, total: 0 }, Apply: { right: 0, total: 0 }, Analyze: { right: 0, total: 0 } };
    const wrongOriginals = [];

    qs.forEach((q, idx) => {
      if (!catStats[q.cat]) catStats[q.cat] = { right: 0, total: 0 };
      catStats[q.cat].total++;
      const bKey = bloomStats[q.bloom] ? q.bloom : 'Apply';
      bloomStats[bKey].total++;

      if (state.examAnswers[idx] === q.answer) {
        right++;
        catStats[q.cat].right++;
        bloomStats[bKey].right++;
      } else {
        wrongOriginals.push(q);
      }
    });

    const pct = qs.length ? Math.round((right / qs.length) * 100) : 0;
    const scale10 = qs.length ? (Math.round(((right / qs.length) * 10) * 4) / 4).toFixed(2) : '0.00';
    const passed = Number(scale10) >= 5.0;
    const spentSec = state.examTotalSec - Math.max(0, state.examTimerSec);

    if (!state._reviewingHistory) {
      state.examHistory.unshift({
        id: 'ex_' + Date.now(),
        ts: Date.now(),
        title: state.examTitle,
        right,
        total: qs.length,
        pct,
        scale10,
        passed,
        spentSec,
        catStats,
        bloomStats,
        questions: qs,
        answers: Object.assign({}, state.examAnswers)
      });
      if (state.examHistory.length > 25) state.examHistory.length = 25;
      saveState();
    }
    state._reviewingHistory = false;

    const catBreakdownHtml = CATEGORIES.filter((c) => catStats[c.id]).map((c) => {
      const st = catStats[c.id];
      const p = Math.round((st.right / st.total) * 100);
      return `
        <div class="bd-item">
          <div class="bd-row"><span>${esc(c.short)}</span><span class="mono-val">${st.right}/${st.total} (${p}%)</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${p}%"></div></div>
        </div>
      `;
    }).join('');

    const bloomBreakdownHtml = Object.entries(bloomStats).filter(([, st]) => st.total > 0).map(([k, st]) => {
      const p = Math.round((st.right / st.total) * 100);
      return `
        <div class="bd-item">
          <div class="bd-row"><span>${esc(BLOOM_LABELS[k])} (${k})</span><span class="mono-val">${st.right}/${st.total} (${p}%)</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${p}%"></div></div>
        </div>
      `;
    }).join('');

    const reviewHtml = qs.map((q, idx) => {
      const chosen = state.examAnswers[idx];
      const isOk = chosen === q.answer;
      const svgHtml = q.diagram ? window.CS_SVG.get(q.diagram) : '';
      return `
        <article class="glass-panel exam-q-card">
          <div class="q-header">
            <div class="q-pills">
              <span class="pill pill-num">Câu ${idx + 1}</span>
              <span class="pill ${isOk ? 'pill-correct' : 'pill-wrong'}">${isOk ? '✓ Đúng' : (chosen === undefined ? '○ Bỏ trống' : '✗ Sai')}</span>
              <span class="pill">${esc(BLOOM_LABELS[q.bloom] || q.bloom)}</span>
              ${q.trapTier === 'S' ? '<span class="pill pill-trap-s">Bẫy S-Tier</span>' : ''}
            </div>
            <span class="muted-text" style="font-size:12px;">${esc(q.source)}</span>
          </div>
          <h3 class="q-stem">${esc(q.stem)}</h3>
          ${renderCodeBlock(q.code, q.codeLang)}
          ${svgHtml ? `<div class="diagram-sheet">${svgHtml}</div>` : ''}
          <div class="options-list">
            ${q.options.map((text, oi) => {
              let cls = 'opt-btn';
              let tag = '';
              if (oi === q.answer) { cls += ' correct'; tag = '✓ Đáp án đúng'; }
              else if (oi === chosen) { cls += ' wrong'; tag = '✗ Bạn chọn'; }
              return `<div class="${cls}"><span class="opt-letter">${LETTERS[oi]}</span><span class="opt-text">${esc(text)}</span>${tag ? `<span class="opt-tag">${tag}</span>` : ''}</div>`;
            }).join('')}
          </div>
          <div class="exp-box">
            <div class="exp-section"><strong>Giải thích:</strong> ${esc(q.exp.core)}</div>
            ${renderTraceTable(q.exp.trace)}
            <div class="exp-tip"><strong>💡 Mẹo:</strong> ${esc(q.exp.tip)}</div>
          </div>
        </article>
      `;
    }).join('');

    const resView = document.getElementById('examResultsView');
    resView.innerHTML = `
      <div class="glass-panel results-summary">
        <div class="score-hero">
          <div>
            <span class="pill ${passed ? 'pill-correct' : 'pill-wrong'}">${passed ? 'ĐẠT MỨC CHUẨN (≥ 5.0)' : 'CHƯA ĐẠT — CẦN ÔN LẠI CÁC CÂU BẪY'}</span>
            <h2 style="margin:8px 0 4px;">${esc(state.examTitle)}</h2>
            <p class="muted-text">Đúng <strong>${right}/${qs.length}</strong> câu (${pct}%) • Thời gian làm bài: <strong>${formatTime(spentSec)}</strong></p>
          </div>
          <div style="text-align:right;">
            <div class="score-big" style="color:${passed ? 'var(--success)' : 'var(--danger)'}">${scale10} / 10</div>
            <span class="muted-text" style="font-size:12px;">Thang điểm 10 (làm tròn 0,25)</span>
          </div>
        </div>
        <div>
          <div class="pop-label">Phân tích theo 7 Chủ đề CO1005</div>
          <div class="breakdown-grid">${catBreakdownHtml}</div>
        </div>
        <div>
          <div class="pop-label">Phân tích theo 4 Mức độ nhận thức (Ma trận chính thức HK261)</div>
          <div class="breakdown-grid">${bloomBreakdownHtml}</div>
        </div>
        <div class="q-footer-left">
          <button type="button" class="glass-btn btn-primary" id="newExamBtn">Tạo đề thi mới</button>
          ${wrongOriginals.length ? `<button type="button" class="glass-btn btn-danger-soft" id="redoWrongExamBtn">Thi lại ${wrongOriginals.length} câu làm sai</button>` : ''}
        </div>
      </div>
      <div class="exam-sheet">${reviewHtml}</div>
    `;

    document.getElementById('examActiveView').hidden = true;
    resView.hidden = false;

    document.getElementById('newExamBtn').onclick = () => {
      state.examActive = false;
      state.examSubmitted = false;
      resView.hidden = true;
      document.getElementById('examSetupView').hidden = false;
    };
    const redoBtn = document.getElementById('redoWrongExamBtn');
    if (redoBtn) redoBtn.onclick = () => {
      const shuffleOpts = document.getElementById('examShuffleOpts').checked;
      state.examTitle = `Ôn lại ${wrongOriginals.length} câu sai`;
      state.examQuestions = prepareExamItems(wrongOriginals, shuffleOpts);
      state.examAnswers = {};
      state.examTotalSec = Math.max(10, Math.ceil(wrongOriginals.length * 1.5)) * 60;
      state.examTimerSec = state.examTotalSec;
      state.examActive = true;
      state.examSubmitted = false;
      updateGuideLock();
      resView.hidden = true;
      document.getElementById('examActiveView').hidden = false;
      document.getElementById('examActiveTitle').textContent = state.examTitle;
      renderExamSheet();
      updateExamTopBar();
      stopExamTimer();
      state.examInterval = setInterval(() => {
        state.examTimerSec--;
        updateExamTopBar();
        if (state.examTimerSec <= 0) finishExam();
      }, 1000);
    };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== INFINITE STRUCTURAL & AI GENERATOR ====================
  function syncEngineTabs() {
    document.querySelectorAll('#view-generator .engine-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.engine === state.genEngine);
    });
    document.getElementById('genAlgoControls').hidden = state.genEngine !== 'algo';
    document.getElementById('genAiControls').hidden = state.genEngine !== 'ai';
  }

  function renderGenPills() {
    const host = document.getElementById('genTypePills');
    const types = [{ id: 'all', name: 'Ngẫu nhiên cả 13 bộ sinh' }].concat(window.CS_GENERATOR.types);
    host.innerHTML = types.map((t) => `
      <button type="button" class="gen-pill ${state.genType === t.id ? 'active' : ''}" data-gtype="${t.id}">
        ${esc(t.name)}
      </button>
    `).join('');
    host.querySelectorAll('.gen-pill').forEach((btn) => {
      btn.onclick = () => {
        state.genType = btn.dataset.gtype;
        renderGenPills();
        nextGeneratedQuestion();
      };
    });
  }

  function nextGeneratedQuestion() {
    state.genCurrent = window.CS_GENERATOR.generate(state.genType);
    state.genChosen = null;
    renderGeneratorCard();
  }

  function renderAiHistoryBar() {
    const hist = window.CS_AI.loadHistory();
    const bar = document.getElementById('aiHistoryBar');
    if (!hist.length) { bar.hidden = true; return; }
    bar.hidden = false;
    bar.innerHTML = `<span class="filter-label" style="font-size:12px;">Câu AI đã tạo (${hist.length}):</span>` +
      hist.slice(0, 8).map((q, i) => `<button type="button" class="gen-pill" style="padding:4px 10px;font-size:11.5px;" data-aihist="${i}">#${i + 1} ${esc(q.badge)}</button>`).join('');
    bar.querySelectorAll('[data-aihist]').forEach((b) => {
      b.onclick = () => {
        state.genCurrent = hist[Number(b.dataset.aihist)];
        state.genChosen = null;
        renderGeneratorCard();
      };
    });
  }

  function renderGeneratorCard() {
    const q = state.genCurrent;
    const card = document.getElementById('genQuestionCard');
    document.getElementById('genStreak').textContent = String(state.genStreak);
    const bestEl = document.getElementById('genBestStreak');
    if (bestEl) bestEl.textContent = String(state.genBestStreak);
    document.getElementById('genScore').textContent = `${state.genRight}/${state.genTotal}`;

    if (!q) {
      card.innerHTML = `
        <div class="empty-state">
          <h3>Sẵn sàng sinh câu hỏi AI!</h3>
          <p class="muted-text">Nhập API Key (Gemini / OpenAI / Groq / OpenRouter) ở khung trên rồi bấm <strong>✨ Sinh câu hỏi mới bằng AI</strong>, hoặc chuyển sang tab <strong>Thuật toán Biến thể Cấu trúc (100% Offline)</strong>.</p>
        </div>
      `;
      return;
    }

    const done = state.genChosen !== null;
    const svgHtml = q.diagram ? window.CS_SVG.get(q.diagram) : '';
    const catShort = (CAT_MAP[q.cat] && CAT_MAP[q.cat].short) || 'CO1005';
    const bloomVi = BLOOM_LABELS[q.bloom] || q.bloom || 'Vận dụng';

    card.innerHTML = `
      <div class="q-header">
        <div class="q-pills">
          <span class="pill pill-num">${q.isAI ? '✨ AI Generated' : '∞ Structural Sim'}</span>
          <span class="pill pill-accent">${esc(q.badge)}</span>
          <span class="pill">${esc(catShort)}</span>
          <span class="pill">${esc(bloomVi)}</span>
          ${q.trapTier === 'S' ? '<span class="pill pill-trap-s">☠️ Bẫy S-Tier</span>' : (q.isTrap ? '<span class="pill pill-trap">⚡ Bẫy A-Tier</span>' : '')}
        </div>
        <button type="button" class="glass-btn btn-primary" id="genNextTopBtn">${state.genEngine === 'ai' ? '✨ Sinh câu AI tiếp →' : 'Sinh câu biến thể mới →'}</button>
      </div>

      ${q.mutationNote ? `<div class="diff-banner"><strong>🔄 Biến thể cấu trúc:</strong> ${esc(q.mutationNote)}</div>` : ''}
      <h2 class="q-stem">${esc(q.stem)}</h2>
      ${renderCodeBlock(q.code, q.codeLang)}
      ${svgHtml ? `<div class="diagram-sheet">${svgHtml}</div>` : ''}

      <div class="options-list">
        ${q.options.map((opt, idx) => {
          let cls = 'opt-btn';
          let tag = '';
          if (done) {
            if (idx === q.answer) { cls += ' correct'; tag = state.genChosen === idx ? '✓ Chính xác!' : '✓ Đáp án đúng'; }
            else if (idx === state.genChosen) { cls += ' wrong'; tag = '✗ Bạn chọn'; }
          }
          return `
            <button type="button" class="${cls}" data-gopt="${idx}" ${done ? 'disabled' : ''}>
              <span class="opt-letter">${LETTERS[idx]}</span>
              <span class="opt-text">${esc(opt)}</span>
              ${tag ? `<span class="opt-tag">${tag}</span>` : ''}
            </button>
          `;
        }).join('')}
      </div>

      ${done ? `
        <div class="exp-box">
          <div class="exp-head">
            <span class="exp-title">Lời giải &amp; Mô phỏng chi tiết (Song ngữ)</span>
            <span class="pill ${state.genChosen === q.answer ? 'pill-correct' : 'pill-wrong'}">${state.genChosen === q.answer ? 'Chính xác (+1 chuỗi)' : 'Sai — Đáp án là ' + LETTERS[q.answer]}</span>
          </div>
          <div class="exp-section"><strong>Phân tích:</strong> ${esc(q.exp.core)}</div>
          ${renderTraceTable(q.exp.trace)}
          <div class="exp-tip"><strong>💡 Mẹo phá bẫy:</strong> ${esc(q.exp.tip)}</div>
          ${q.exp.distractors ? `<div class="exp-warn"><strong>⚠️ Bẫy nhiễu:</strong> ${esc(q.exp.distractors)}</div>` : ''}
        </div>
      ` : ''}

      <div class="q-footer">
        <button type="button" class="glass-btn btn-primary" id="genNextBotBtn">${state.genEngine === 'ai' ? '✨ Sinh câu AI tiếp →' : 'Sinh bài mới cùng dạng →'}</button>
        <span class="kbd-hint">Phím tắt: <kbd>1</kbd>-<kbd>4</kbd> chọn • <kbd>Enter</kbd> sinh bài tiếp</span>
      </div>
    `;

    card.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.genChosen !== null) return;
        const idx = Number(btn.dataset.gopt);
        state.genChosen = idx;
        state.genTotal++;
        const isOk = idx === q.answer;
        if (isOk) {
          state.genRight++;
          state.genStreak++;
          if (state.genStreak > state.genBestStreak) state.genBestStreak = state.genStreak;
        } else {
          state.genStreak = 0;
        }
        state.genHistory.unshift({
          id: 'gh_' + Date.now(),
          ts: Date.now(),
          chosen: idx,
          isOk,
          q: JSON.parse(JSON.stringify(q))
        });
        if (state.genHistory.length > 60) state.genHistory.length = 60;
        saveState();
        renderGeneratorCard();
      });
    });

    const onNext = () => {
      if (state.genEngine === 'ai') triggerAiGenerate();
      else nextGeneratedQuestion();
    };
    document.getElementById('genNextTopBtn').onclick = onNext;
    document.getElementById('genNextBotBtn').onclick = onNext;
    renderInlineGenHistory();
  }

  function renderInlineGenHistory() {
    const host = document.getElementById('genHistoryCard');
    if (!host) return;
    const total = state.genHistory.length;
    const wrongCnt = state.genHistory.filter((x) => !x.isOk).length;
    const shown = (state.genHistOnlyWrong ? state.genHistory.filter((x) => !x.isOk) : state.genHistory).slice(0, 8);

    host.innerHTML = `
      <div class="gen-history-head">
        <div>
          <h2 class="gen-history-title">Lịch sử Vô hạn ∞ &amp; AI gần đây (${total})</h2>
          <p class="muted-text" style="font-size:13px;">Tự động lưu từng câu bạn vừa giải để bấm mở xem lại lời giải hoặc ôn lại câu làm sai ngay tại đây.</p>
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          ${total > 0 ? `
            <label class="instant-toggle" style="margin-left:0;">
              <input type="checkbox" id="inlineGenOnlyWrong" ${state.genHistOnlyWrong ? 'checked' : ''}>
              <span>Chỉ câu sai (${wrongCnt})</span>
            </label>
          ` : ''}
          <button type="button" class="glass-btn btn-accent-soft" style="min-height:34px;padding:5px 13px;font-size:12.5px;" id="openFullGenHistBtn">
            Mở Trung tâm Lịch sử →
          </button>
        </div>
      </div>
      ${total === 0 ? `
        <div class="muted-text" style="font-size:13.5px;padding:6px 0;">Chưa có câu nào trong lịch sử. Hãy chọn 1 đáp án ở thẻ bài phía trên để bắt đầu ghi nhận chuỗi đúng &amp; lưu lịch sử tự động!</div>
      ` : (shown.length === 0 ? `
        <div class="muted-text" style="font-size:13.5px;padding:6px 0;">Tuyệt vời! Bạn chưa làm sai câu nào trong ${total} câu Vô hạn đã lưu.</div>
      ` : `
        <div class="gen-history-list">
          ${shown.map((it) => {
            const idx = state.genHistory.indexOf(it);
            const q = it.q;
            return `
              <div class="gen-hist-item">
                <div class="gen-hist-top">
                  <div class="q-pills">
                    <span class="pill ${it.isOk ? 'pill-correct' : 'pill-wrong'}">${it.isOk ? '✓ Đúng' : '✗ Sai'}</span>
                    <span class="pill pill-accent">${q.isAI ? '✨ AI' : '∞ Algo'} · ${esc(q.badge || 'Variant')}</span>
                    <span class="pill">${esc(formatDateTime(it.ts))}</span>
                  </div>
                  <button type="button" class="glass-btn" style="min-height:30px;padding:4px 11px;font-size:12px;" data-inline-reopen="${idx}">Xem lại bài này</button>
                </div>
                <div style="font-weight:700;font-size:13.8px;color:var(--ink);">${esc(q.stem)}</div>
                <div class="muted-text" style="font-size:12.5px;">Bạn chọn: <strong>${LETTERS[it.chosen]}</strong> • Đáp án đúng: <strong style="color:var(--success)">${LETTERS[q.answer]} (${esc(q.options[q.answer] || '')})</strong></div>
              </div>
            `;
          }).join('')}
        </div>
      `)}
    `;

    const chk = document.getElementById('inlineGenOnlyWrong');
    if (chk) chk.onchange = (e) => { state.genHistOnlyWrong = e.target.checked; renderInlineGenHistory(); };
    const openFullBtn = document.getElementById('openFullGenHistBtn');
    if (openFullBtn) openFullBtn.onclick = () => { state.historyTab = 'generator'; switchMode('history'); };
    host.querySelectorAll('[data-inline-reopen]').forEach((b) => {
      b.onclick = () => {
        const it = state.genHistory[Number(b.dataset.inlineReopen)];
        if (!it) return;
        state.genEngine = it.q.isAI ? 'ai' : 'algo';
        syncEngineTabs();
        state.genCurrent = JSON.parse(JSON.stringify(it.q));
        state.genChosen = it.chosen;
        renderGeneratorCard();
        document.getElementById('genQuestionCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    });
  }

  async function triggerAiGenerate() {
    if (state.aiLoading) return;
    const cfg = {
      provider: document.getElementById('aiProviderSelect').value,
      model: document.getElementById('aiModelInput').value.trim(),
      apiKey: document.getElementById('aiApiKeyInput').value.trim()
    };
    if (!cfg.apiKey) {
      showToast('Vui lòng nhập API Key của bạn (Gemini/OpenAI/Groq/OpenRouter) trước!');
      document.getElementById('aiApiKeyInput').focus();
      return;
    }
    window.CS_AI.saveConfig(cfg);
    const topicCat = document.getElementById('aiTopicSelect').value;
    const style = document.getElementById('aiStyleSelect').value;
    const extraFocus = document.getElementById('aiFocusInput').value.trim();

    let sampleQuestion = null;
    if (style === 'from_wrong') {
      const wrongQs = ALL_QUESTIONS.filter((q) => state.answers[q.id] !== undefined && state.answers[q.id] !== q.answer);
      sampleQuestion = wrongQs.length ? wrongQs[Math.floor(Math.random() * wrongQs.length)] : ALL_QUESTIONS[Math.floor(Math.random() * ALL_QUESTIONS.length)];
    } else if (style === 'mutate_existing') {
      const pool = topicCat === 'all' ? ALL_QUESTIONS : ALL_QUESTIONS.filter((q) => String(q.cat) === String(topicCat));
      sampleQuestion = pool[Math.floor(Math.random() * pool.length)];
    }

    state.aiLoading = true;
    const btn = document.getElementById('aiGenerateBtn');
    const status = document.getElementById('aiStatusMsg');
    btn.disabled = true;
    btn.textContent = '⏳ AI đang thiết kế & kiểm chứng câu hỏi...';
    status.textContent = 'Đang gọi ' + cfg.provider.toUpperCase() + ' (' + cfg.model + ')...';

    try {
      const generated = await window.CS_AI.generateWithAI({ cfg, topicCat, style, extraFocus, sampleQuestion });
      state.genCurrent = generated;
      state.genChosen = null;
      status.textContent = '✓ Đã sinh thành công 1 câu mới (đã kiểm định JSON 4 đáp án)!';
      renderAiHistoryBar();
      renderGeneratorCard();
      showToast('Đã tạo câu hỏi AI mới thành công!');
    } catch (err) {
      status.textContent = '✗ Lỗi: ' + err.message;
      showToast('Lỗi AI: ' + err.message);
    } finally {
      state.aiLoading = false;
      btn.disabled = false;
      btn.textContent = '✨ Sinh câu hỏi mới bằng AI';
    }
  }

  // ==================== HISTORY & ANALYTICS MODE ====================
  function openHistoricalExamReview(rec) {
    state.examTitle = rec.title + ' (Xem lại lịch sử)';
    state.examQuestions = rec.questions || [];
    state.examAnswers = rec.answers || {};
    state.examTotalSec = rec.spentSec || 0;
    state.examTimerSec = 0;
    state.examActive = true;
    state.examSubmitted = true;
    state._reviewingHistory = true;
    actuallySwitchMode('exam');
    document.getElementById('examSetupView').hidden = true;
    finishExam();
  }

  function renderHistory() {
    updateHistoryBadges();
    document.querySelectorAll('.history-subtabs .engine-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.htab === state.historyTab);
    });

    const bestExam = state.examHistory.length
      ? Math.max(...state.examHistory.map((r) => Number(r.scale10) || 0)).toFixed(2)
      : '—';
    const avgExam = state.examHistory.length
      ? (state.examHistory.reduce((s, r) => s + (Number(r.scale10) || 0), 0) / state.examHistory.length).toFixed(2)
      : '—';
    const pracDone = Object.keys(state.answers).length;
    const pracRight = ALL_QUESTIONS.filter((q) => state.answers[q.id] === q.answer).length;
    const pracAcc = pracDone ? Math.round((pracRight / pracDone) * 100) + '%' : '—';

    document.getElementById('historySummaryGrid').innerHTML = `
      <div class="stat-box">
        <span class="stat-label">Số đề thi thử đã nộp</span>
        <span class="stat-val" style="color:var(--accent)">${state.examHistory.length}</span>
      </div>
      <div class="stat-box">
        <span class="stat-label">Điểm thi cao nhất / TB</span>
        <span class="stat-val val-correct">${bestExam}<span class="stat-sub"> / ${avgExam}</span></span>
      </div>
      <div class="stat-box">
        <span class="stat-label">Vô hạn ∞ &amp; AI (Kỷ lục chuỗi)</span>
        <span class="stat-val val-flag">${state.genRight}/${state.genTotal}<span class="stat-sub"> (Max ${state.genBestStreak})</span></span>
      </div>
      <div class="stat-box">
        <span class="stat-label">Độ chính xác Luyện tập</span>
        <span class="stat-val">${pracAcc}<span class="stat-sub"> (${pracDone}/${ALL_QUESTIONS.length})</span></span>
      </div>
    `;

    const host = document.getElementById('historyContentHost');

    if (state.historyTab === 'exams') {
      if (!state.examHistory.length) {
        host.innerHTML = `
          <div class="glass-panel empty-state">
            <h3>Chưa có bài thi thử nào được lưu</h3>
            <p class="muted-text">Hãy vào tab <strong>Thi thử</strong> làm 1 đề (Ma trận 45 câu, Bộ 20 câu Revision hoặc Đề Săn Bẫy) và bấm Nộp bài — kết quả sẽ tự động lưu trọn đời tại đây!</p>
            <button type="button" class="glass-btn btn-primary" id="goStartFirstExamBtn">Vào phòng thi thử ngay →</button>
          </div>
        `;
        document.getElementById('goStartFirstExamBtn').onclick = () => switchMode('exam');
        return;
      }

      host.innerHTML = `
        <div class="glass-panel hist-filter-bar">
          <span class="filter-label">Đã lưu ${state.examHistory.length} bài thi gần nhất (tối đa 25 bài)</span>
          <button type="button" class="glass-btn btn-danger-soft" style="min-height:34px;padding:4px 12px;font-size:12px;" id="clearExamHistoryBtn">Xoá toàn bộ lịch sử thi</button>
        </div>
        ${state.examHistory.map((rec, idx) => {
          const wrongCount = rec.total - rec.right;
          const miniBars = CATEGORIES.filter((c) => rec.catStats && rec.catStats[c.id]).map((c) => {
            const st = rec.catStats[c.id];
            const p = Math.round((st.right / st.total) * 100);
            return `<div class="bd-item" style="padding:7px 10px;"><div class="bd-row" style="font-size:11.5px;"><span>${esc(c.short)}</span><span>${st.right}/${st.total}</span></div><div class="progress-track" style="height:5px;"><div class="progress-fill" style="width:${p}%"></div></div></div>`;
          }).join('');
          return `
            <article class="glass-panel hist-card">
              <div class="hist-card-top">
                <div>
                  <div class="q-pills" style="margin-bottom:6px;">
                    <span class="pill ${rec.passed ? 'pill-correct' : 'pill-wrong'}">${rec.passed ? 'ĐẠT' : 'CHƯA ĐẠT'}</span>
                    <span class="pill">${esc(formatDateTime(rec.ts))}</span>
                    <span class="pill">Thời gian: ${formatTime(rec.spentSec || 0)}</span>
                  </div>
                  <h3 style="margin:0;font-size:16px;font-weight:800;">${esc(rec.title)}</h3>
                  <p class="muted-text" style="font-size:13px;margin-top:2px;">Đúng <strong>${rec.right}/${rec.total}</strong> câu (${rec.pct}%)${wrongCount ? ` • Sai/bỏ trống: <strong>${wrongCount}</strong> câu` : ' • Hoàn hảo!'}</p>
                </div>
                <div style="text-align:right;">
                  <div class="hist-score-badge" style="color:${rec.passed ? 'var(--success)' : 'var(--danger)'}">${rec.scale10} / 10</div>
                </div>
              </div>
              <div class="hist-mini-bars">${miniBars}</div>
              <div class="hist-actions">
                <button type="button" class="glass-btn btn-primary" style="min-height:34px;padding:4px 13px;font-size:12.5px;" data-review-exam="${idx}">Xem lại toàn bộ đề &amp; lời giải</button>
                ${wrongCount > 0 ? `<button type="button" class="glass-btn btn-warning-soft" style="min-height:34px;padding:4px 13px;font-size:12.5px;" data-redo-hist-exam="${idx}">Thi lại ${wrongCount} câu sai</button>` : ''}
                <button type="button" class="glass-btn btn-danger-soft" style="min-height:34px;padding:4px 11px;font-size:12px;margin-left:auto;" data-del-exam="${idx}">Xoá</button>
              </div>
            </article>
          `;
        }).join('')}
      `;

      document.getElementById('clearExamHistoryBtn').onclick = () => {
        openConfirmModal('Xoá lịch sử thi thử?', 'Toàn bộ bản ghi các lần thi thử trước sẽ bị xoá.', 'Xoá tất cả', () => {
          state.examHistory = [];
          saveState();
          renderHistory();
          showToast('Đã xoá lịch sử thi thử.');
        });
      };
      host.querySelectorAll('[data-review-exam]').forEach((b) => {
        b.onclick = () => openHistoricalExamReview(state.examHistory[Number(b.dataset.reviewExam)]);
      });
      host.querySelectorAll('[data-redo-hist-exam]').forEach((b) => {
        b.onclick = () => {
          const rec = state.examHistory[Number(b.dataset.redoHistExam)];
          const wrongQs = (rec.questions || []).filter((q, i) => rec.answers[i] !== q.answer);
          if (!wrongQs.length) return;
          state.examTitle = `Ôn lại ${wrongQs.length} câu sai (${rec.title})`;
          state.examQuestions = prepareExamItems(wrongQs, true);
          state.examAnswers = {};
          state.examTotalSec = Math.max(10, Math.ceil(wrongQs.length * 1.5)) * 60;
          state.examTimerSec = state.examTotalSec;
          state.examActive = true;
          state.examSubmitted = false;
          actuallySwitchMode('exam');
          updateGuideLock();
          document.getElementById('examSetupView').hidden = true;
          document.getElementById('examResultsView').hidden = true;
          document.getElementById('examActiveView').hidden = false;
          document.getElementById('examActiveTitle').textContent = state.examTitle;
          renderExamSheet();
          updateExamTopBar();
          stopExamTimer();
          state.examInterval = setInterval(() => {
            state.examTimerSec--;
            updateExamTopBar();
            if (state.examTimerSec <= 0) finishExam();
          }, 1000);
        };
      });
      host.querySelectorAll('[data-del-exam]').forEach((b) => {
        b.onclick = () => {
          state.examHistory.splice(Number(b.dataset.delExam), 1);
          saveState();
          renderHistory();
        };
      });
      return;
    }

    if (state.historyTab === 'generator') {
      const list = state.historyOnlyWrong ? state.genHistory.filter((it) => !it.isOk) : state.genHistory;
      if (!state.genHistory.length) {
        host.innerHTML = `
          <div class="glass-panel empty-state">
            <h3>Chưa có lịch sử Vô hạn ∞ &amp; AI</h3>
            <p class="muted-text">Mỗi câu biến thể cấu trúc hoặc câu do AI tạo sau khi bạn chọn đáp án sẽ tự động lưu lại đây để xem lại bất cứ lúc nào.</p>
            <button type="button" class="glass-btn btn-primary" id="goStartGenBtn">Luyện Vô hạn ∞ ngay →</button>
          </div>
        `;
        document.getElementById('goStartGenBtn').onclick = () => switchMode('generator');
        return;
      }

      host.innerHTML = `
        <div class="glass-panel hist-filter-bar">
          <label class="instant-toggle" style="margin-left:0;">
            <input type="checkbox" id="histOnlyWrongChk" ${state.historyOnlyWrong ? 'checked' : ''}>
            <span>Chỉ hiện câu làm sai (${state.genHistory.filter((x) => !x.isOk).length})</span>
          </label>
          <button type="button" class="glass-btn btn-danger-soft" style="min-height:34px;padding:4px 12px;font-size:12px;" id="clearGenHistBtn">Xoá lịch sử Vô hạn</button>
        </div>
        ${list.length ? list.map((it) => {
          const origIdx = state.genHistory.indexOf(it);
          const q = it.q;
          return `
            <article class="glass-panel hist-card">
              <div class="hist-card-top">
                <div class="q-pills">
                  <span class="pill ${it.isOk ? 'pill-correct' : 'pill-wrong'}">${it.isOk ? '✓ Đúng' : '✗ Sai'}</span>
                  <span class="pill pill-accent">${q.isAI ? '✨ AI' : '∞ Algo'} · ${esc(q.badge || 'Variant')}</span>
                  <span class="pill">${esc(formatDateTime(it.ts))}</span>
                </div>
                <button type="button" class="glass-btn btn-accent-soft" style="min-height:32px;padding:4px 12px;font-size:12px;" data-reopen-gen="${origIdx}">Mở xem lại / Làm lại →</button>
              </div>
              <div style="font-weight:700;font-size:14.5px;">${esc(q.stem)}</div>
              <div class="muted-text" style="font-size:12.5px;">Bạn chọn: <strong>${LETTERS[it.chosen]} (${esc(q.options[it.chosen] || '')})</strong> • Đáp án đúng: <strong style="color:var(--success)">${LETTERS[q.answer]} (${esc(q.options[q.answer] || '')})</strong></div>
            </article>
          `;
        }).join('') : '<div class="glass-panel empty-state"><h3>Tuyệt vời! Chưa có câu làm sai nào ở chế độ Vô hạn ∞.</h3></div>'}
      `;

      document.getElementById('histOnlyWrongChk').onchange = (e) => { state.historyOnlyWrong = e.target.checked; renderHistory(); };
      document.getElementById('clearGenHistBtn').onclick = () => {
        openConfirmModal('Xoá lịch sử Vô hạn ∞?', 'Danh sách các câu sinh động đã làm sẽ bị xoá.', 'Xoá lịch sử', () => {
          state.genHistory = [];
          saveState();
          renderHistory();
        });
      };
      host.querySelectorAll('[data-reopen-gen]').forEach((b) => {
        b.onclick = () => {
          const it = state.genHistory[Number(b.dataset.reopenGen)];
          if (!it) return;
          state.genEngine = it.q.isAI ? 'ai' : 'algo';
          syncEngineTabs();
          state.genCurrent = JSON.parse(JSON.stringify(it.q));
          state.genChosen = it.chosen;
          actuallySwitchMode('generator');
          renderGeneratorCard();
        };
      });
      return;
    }

    if (!state.practiceLog.length) {
      host.innerHTML = `
        <div class="glass-panel empty-state">
          <h3>Chưa có nhật ký Luyện tập gần đây</h3>
          <p class="muted-text">Mỗi khi bạn trả lời câu hỏi ở tab <strong>Luyện tập</strong>, nhật ký thời gian và trạng thái đúng/sai sẽ xuất hiện tại đây.</p>
          <button type="button" class="glass-btn btn-primary" id="goStartPracBtn">Về trang Luyện tập →</button>
        </div>
      `;
      document.getElementById('goStartPracBtn').onclick = () => switchMode('practice');
      return;
    }
    const filteredLog = state.historyOnlyWrong ? state.practiceLog.filter((x) => !x.isOk) : state.practiceLog;
    host.innerHTML = `
      <div class="glass-panel hist-filter-bar">
        <label class="instant-toggle" style="margin-left:0;">
          <input type="checkbox" id="histLogWrongChk" ${state.historyOnlyWrong ? 'checked' : ''}>
          <span>Chỉ hiện câu làm sai (${state.practiceLog.filter((x) => !x.isOk).length})</span>
        </label>
        <button type="button" class="glass-btn btn-danger-soft" style="min-height:34px;padding:4px 12px;font-size:12px;" id="clearLogBtn">Xoá nhật ký</button>
      </div>
      ${filteredLog.map((entry) => {
        const q = getQById(entry.qId);
        if (!q) return '';
        const catShort = (CAT_MAP[q.cat] && CAT_MAP[q.cat].short) || ('Chủ đề ' + q.cat);
        return `
          <article class="glass-panel hist-card" style="padding:14px 18px;">
            <div class="hist-card-top">
              <div class="q-pills">
                <span class="pill ${entry.isOk ? 'pill-correct' : 'pill-wrong'}">${entry.isOk ? '✓ Đúng' : '✗ Sai'}</span>
                <span class="pill pill-num">#${q.id}</span>
                <span class="pill pill-accent">${esc(catShort)}</span>
                <span class="pill">${esc(formatDateTime(entry.ts))}</span>
              </div>
              <button type="button" class="glass-btn" style="min-height:30px;padding:4px 11px;font-size:12px;" data-jump-q="${q.id}">Mở câu #${q.id} →</button>
            </div>
            <div style="font-weight:700;font-size:14px;">${esc(q.stem)}</div>
          </article>
        `;
      }).join('')}
    `;
    document.getElementById('histLogWrongChk').onchange = (e) => { state.historyOnlyWrong = e.target.checked; renderHistory(); };
    document.getElementById('clearLogBtn').onclick = () => { state.practiceLog = []; saveState(); renderHistory(); };
    host.querySelectorAll('[data-jump-q]').forEach((b) => {
      b.onclick = () => {
        const qid = Number(b.dataset.jumpQ);
        state.catFilter = 'all';
        state.statusFilter = 'all';
        state.trapIdFilter = null;
        document.getElementById('catFilter').value = 'all';
        document.getElementById('statusFilter').value = 'all';
        const pos = state.order.indexOf(qid);
        state.currentPos = pos >= 0 ? pos : 0;
        actuallySwitchMode('practice');
      };
    });
  }

  function exportBackupJson() {
    const raw = localStorage.getItem(STORAGE_KEY) || '{}';
    const blob = new Blob([raw], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `co1005-prep-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Đã tải xuống file sao lưu tiến độ & lịch sử!');
  }

  function importBackupJson(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (!parsed || typeof parsed !== 'object') throw new Error('File JSON không hợp lệ.');
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        loadState();
        applyAppearance();
        updateHistoryBadges();
        renderHistory();
        showToast('Đã khôi phục thành công tiến độ và lịch sử học tập!');
      } catch (err) {
        showToast('Không thể nhập file: ' + err.message);
      }
    };
    reader.readAsText(file);
  }

  // ==================== BROWSE MODE ====================
  function renderBrowse() {
    const qStr = state.browseQuery.trim().toLowerCase();
    const filtered = ALL_QUESTIONS.filter((q) => {
      if (state.browseCat !== 'all' && String(q.cat) !== String(state.browseCat)) return false;
      if (state.browseTag === 'revision' && !q.isRevision) return false;
      if (state.browseTag === 'hk221' && q.examSet !== 'hk221') return false;
      if (state.browseTag === 'nguam' && q.examSet !== 'nguam') return false;
      if (state.browseTag === 'trap' && !q.isTrap) return false;
      if (state.browseTag === 'trapS' && q.trapTier !== 'S') return false;
      if (state.browseTag === 'code' && !q.code) return false;
      if (state.browseTag === 'svg' && !q.diagram) return false;
      if (qStr) {
        const hay = `${q.stem} ${q.code || ''} ${q.options.join(' ')} ${q.source} ${q.trapId || ''} ${q.exp.core} ${q.exp.tip}`.toLowerCase();
        if (!hay.includes(qStr)) return false;
      }
      return true;
    });

    document.getElementById('browseCountMeta').textContent = `Hiển thị ${filtered.length} / ${ALL_QUESTIONS.length} câu hỏi`;
    const listHost = document.getElementById('browseListContainer');
    if (!filtered.length) {
      listHost.innerHTML = '<div class="glass-panel empty-state"><h3>Không tìm thấy câu hỏi phù hợp</h3><p class="muted-text">Thử từ khóa khác như switch, static, MAR, HAVING, hallucination, analogRead...</p></div>';
      return;
    }

    listHost.innerHTML = filtered.map((q) => {
      const catObj = CAT_MAP[q.cat] || { short: 'Chủ đề ' + q.cat };
      const svgHtml = q.diagram ? window.CS_SVG.get(q.diagram) : '';
      const pick = state.browseUserPick[q.id];
      const showKey = state.browseShowAns || pick !== undefined;
      const expOpen = Boolean(state.browseOpenExp[q.id]);

      return `
        <article class="glass-panel question-card" data-bid="${q.id}">
          <div class="q-header">
            <div class="q-pills">
              <span class="pill pill-num">#${q.id}</span>
              <span class="pill pill-accent">${esc(catObj.short)}</span>
              <span class="pill">${esc(BLOOM_LABELS[q.bloom] || q.bloom)}</span>
              ${q.isRevision ? '<span class="pill pill-correct">Revision HK261</span>' : ''}
              ${q.examSet === 'hk221' ? '<span class="pill pill-accent">HK221 #2211 · Q' + String(q.examQNum).padStart(2, '0') + '</span>' : ''}
              ${q.examSet === 'nguam' ? '<span class="pill pill-accent">Ngũ Âm</span>' : ''}
              ${q.trapTier === 'S' ? `<span class="pill pill-trap-s">☠️ S-Tier ${q.trapId || ''}</span>` : (q.isTrap ? '<span class="pill pill-trap">⚡ Bẫy</span>' : '')}
            </div>
            <span class="muted-text" style="font-size:12px;">${esc(q.source)}</span>
          </div>
          <h3 class="q-stem">${esc(q.stem)}</h3>
          ${renderCodeBlock(q.code, q.codeLang)}
          ${svgHtml ? `<div class="diagram-sheet">${svgHtml}</div>` : ''}
          <div class="exam-opts-2x2">
            ${q.options.map((opt, oi) => {
              let cls = 'opt-btn';
              let tag = '';
              if (showKey) {
                if (oi === q.answer) { cls += ' correct'; tag = '✓'; }
                else if (pick === oi) { cls += ' wrong'; tag = '✗'; }
              }
              return `<button type="button" class="${cls}" data-bq="${q.id}" data-bo="${oi}"><span class="opt-letter">${LETTERS[oi]}</span><span class="opt-text">${esc(opt)}</span>${tag ? `<span class="opt-tag">${tag}</span>` : ''}</button>`;
            }).join('')}
          </div>
          <div>
            <button type="button" class="glass-btn" style="min-height:34px;padding:4px 12px;font-size:12.5px;" data-toggle-bexp="${q.id}">
              ${expOpen ? 'Ẩn lời giải ▲' : 'Xem lời giải chi tiết ▼'}
            </button>
          </div>
          ${expOpen ? `
            <div class="exp-box">
              <div class="exp-section"><strong>Phân tích:</strong> ${esc(q.exp.core)}</div>
              ${renderTraceTable(q.exp.trace)}
              <div class="exp-tip"><strong>💡 Mẹo:</strong> ${esc(q.exp.tip)}</div>
              ${q.exp.distractors ? `<div class="exp-warn"><strong>⚠️ Bẫy nhiễu:</strong> ${esc(q.exp.distractors)}</div>` : ''}
            </div>
          ` : ''}
        </article>
      `;
    }).join('');

    listHost.querySelectorAll('[data-bq]').forEach((btn) => {
      btn.onclick = () => {
        const qid = Number(btn.dataset.bq);
        state.browseUserPick[qid] = Number(btn.dataset.bo);
        state.browseOpenExp[qid] = true;
        renderBrowse();
      };
    });
    listHost.querySelectorAll('[data-toggle-bexp]').forEach((btn) => {
      btn.onclick = () => {
        const qid = Number(btn.dataset.toggleBexp);
        state.browseOpenExp[qid] = !state.browseOpenExp[qid];
        renderBrowse();
      };
    });
  }

  // ==================== DEDICATED GUIDE & 56 TRAPS FULL PAGE ====================
  function renderGuidePage(instantThumb) {
    const body = document.getElementById('guidePageBody');
    const guide = window.CS_GUIDE;
    if (!body || !guide) return;

    document.querySelectorAll('#guidePageTabs .guide-tab').forEach((t) => {
      const active = t.dataset.dtab === state.guideTab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    syncSegmentedThumb(document.getElementById('guidePageTabs'), document.getElementById('guideTabThumb'), Boolean(instantThumb));

    if (state.guideTab === 'traps') {
      const traps = guide.traps || [];
      const radarHtml = CATEGORIES.map((c) => {
        const catTraps = traps.filter((t) => t.topic === c.id);
        const catTrapQs = ALL_QUESTIONS.filter((q) => q.cat === c.id && q.isTrap);
        const solved = catTrapQs.filter((q) => state.answers[q.id] === q.answer).length;
        const pct = catTrapQs.length ? Math.round((solved / catTrapQs.length) * 100) : 0;
        const isActive = String(state.guideTrapCat) === String(c.id);
        return `
          <button type="button" class="radar-card ${isActive ? 'active' : ''}" data-radar-cat="${c.id}">
            <span class="radar-name">${esc(c.short)}</span>
            <span class="radar-meta"><span>${catTraps.length} bẫy</span><strong style="color:var(--accent-strong)">${solved}/${catTrapQs.length} (${pct}%)</strong></span>
            <div class="progress-track" style="height:5px;margin-top:2px;"><div class="progress-fill" style="width:${pct}%"></div></div>
          </button>
        `;
      }).join('');

      body.innerHTML = `
        <div class="glass-panel guide-toolbar">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div>
              <strong style="font-size:14.5px;color:var(--ink);">Radar Quét Bẫy Theo 7 Chủ Đề HK261</strong>
              <span class="muted-text" style="font-size:12.5px;margin-left:8px;">(Bấm vào chủ đề để lọc nhanh các bẫy tương ứng)</span>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="glass-btn btn-primary" style="min-height:36px;padding:6px 14px;font-size:12.8px;" id="guideLaunchAllTrapsBtn">Luyện ngay tất cả câu Bẫy →</button>
              <button type="button" class="glass-btn btn-warning-soft" style="min-height:36px;padding:6px 14px;font-size:12.8px;" id="guideLaunchMutatorBtn">Biến Thể Phá Bẫy (∞)</button>
            </div>
          </div>

          <div class="trap-radar-grid" id="guideTrapRadar">${radarHtml}</div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
            <div class="search-box-wrap" style="min-width:220px;">
              <svg class="ic search-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="search" id="guideSearchInput" class="glass-input" placeholder="Tìm nhanh bẫy (switch, static, MAR, HAVING, NULL, delay, active-low...)" value="${esc(state.guideQuery)}">
            </div>
            <select id="guideTrapCatSelect" class="glass-select" aria-label="Lọc bẫy theo chủ đề">
              <option value="all">Cả 7 chủ đề (${traps.length} bẫy)</option>
              ${CATEGORIES.map((c) => {
                const cnt = traps.filter((t) => t.topic === c.id).length;
                return `<option value="${c.id}" ${String(state.guideTrapCat) === String(c.id) ? 'selected' : ''}>${esc(c.short)} (${cnt})</option>`;
              }).join('')}
            </select>
            <select id="guideTrapTierSelect" class="glass-select" aria-label="Lọc bẫy theo cấp độ">
              <option value="all" ${state.guideTrapTier === 'all' ? 'selected' : ''}>Tất cả cấp độ (S &amp; A-Tier)</option>
              <option value="S" ${state.guideTrapTier === 'S' ? 'selected' : ''}>☠️ Chỉ Bẫy S-Tier (Chí mạng)</option>
              <option value="A" ${state.guideTrapTier === 'A' ? 'selected' : ''}>⚡ Chỉ Bẫy A-Tier (Hay nhầm)</option>
            </select>
          </div>
          <div class="muted-text" style="font-size:12.5px;" id="guideTrapCountMeta"></div>
        </div>
        <div class="guide-grid" id="guideTrapsGrid"></div>
      `;

      document.getElementById('guideLaunchAllTrapsBtn').onclick = () => {
        state.catFilter = 'all';
        state.statusFilter = 'trap';
        state.trapIdFilter = null;
        document.getElementById('catFilter').value = 'all';
        document.getElementById('statusFilter').value = 'trap';
        state.currentPos = 0;
        actuallySwitchMode('practice');
      };
      document.getElementById('guideLaunchMutatorBtn').onclick = () => {
        state.genEngine = 'algo';
        state.genType = 'structural_mutator';
        syncEngineTabs();
        renderGenPills();
        nextGeneratedQuestion();
        actuallySwitchMode('generator');
      };
      document.getElementById('guideTrapRadar').querySelectorAll('.radar-card').forEach((btn) => {
        btn.onclick = () => {
          const cid = btn.dataset.radarCat;
          state.guideTrapCat = String(state.guideTrapCat) === String(cid) ? 'all' : cid;
          document.getElementById('guideTrapCatSelect').value = String(state.guideTrapCat);
          document.getElementById('guideTrapRadar').querySelectorAll('.radar-card').forEach((b) => {
            b.classList.toggle('active', String(state.guideTrapCat) === String(b.dataset.radarCat));
          });
          renderGuideTrapsList();
        };
      });
      document.getElementById('guideSearchInput').oninput = (e) => {
        state.guideQuery = e.target.value;
        renderGuideTrapsList();
      };
      document.getElementById('guideTrapCatSelect').onchange = (e) => {
        state.guideTrapCat = e.target.value;
        document.getElementById('guideTrapRadar').querySelectorAll('.radar-card').forEach((b) => {
          b.classList.toggle('active', String(state.guideTrapCat) === String(b.dataset.radarCat));
        });
        renderGuideTrapsList();
      };
      document.getElementById('guideTrapTierSelect').onchange = (e) => {
        state.guideTrapTier = e.target.value;
        renderGuideTrapsList();
      };

      renderGuideTrapsList();
      return;
    }

    if (state.guideTab === 'apis') {
      body.innerHTML = `
        <div class="guide-grid">
          ${guide.apis.map((a) => `
            <article class="ic-card">
              <div class="ic-card-head">
                <span class="ic-code">${esc(a.code)}</span>
                <span class="pill pill-accent">${esc(a.family)}</span>
              </div>
              <div class="ic-name">${esc(a.name)}</div>
              <div class="ic-detail">${esc(a.detail)}</div>
              <div class="ic-tip"><strong>💡 Mẹo đi thi:</strong> ${esc(a.tip)}</div>
            </article>
          `).join('')}
        </div>
      `;
      return;
    }

    // Tab 3: Official 7x4 HK261 Matrix + Formulas & Checklist
    const m = guide.matrix;
    const remPct = ((m.bloomTotals.Remember / m.totalQuestions) * 100).toFixed(2) + '%';
    const undPct = ((m.bloomTotals.Understand / m.totalQuestions) * 100).toFixed(2) + '%';
    const appPct = ((m.bloomTotals.Apply / m.totalQuestions) * 100).toFixed(2) + '%';
    const anaPct = ((m.bloomTotals.Analyze / m.totalQuestions) * 100).toFixed(2) + '%';

    body.innerHTML = `
      <div class="formula-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:6px;">
          <div>
            <div class="ic-name" style="color:var(--accent-strong);font-size:17px;">📋 ${esc(m.title)}</div>
            <div class="muted-text" style="font-size:13px;">Đề chính thức gồm <strong>${m.totalQuestions} câu trắc nghiệm</strong> • Thời gian <strong>${m.durationMin} phút</strong> • 53.33% là Vận dụng &amp; Phân tích</div>
          </div>
          <button type="button" class="glass-btn btn-primary" style="min-height:36px;padding:6px 15px;font-size:12.8px;" id="guideLaunchMatrixExamBtn">Thi thử đúng Ma trận 45 câu →</button>
        </div>
        <div class="trace-table-wrap">
          <table class="trace-table matrix-table">
            <thead>
              <tr>
                <th>TT &amp; Nội dung ôn tập</th>
                <th>Ghi nhớ</th>
                <th>Thông hiểu</th>
                <th>Vận dụng</th>
                <th>Phân tích</th>
                <th>Tổng</th>
              </tr>
            </thead>
            <tbody>
              ${m.rows.map((r) => `
                <tr>
                  <td><strong>${r.cat}.</strong> ${esc(CAT_MAP[r.cat] ? CAT_MAP[r.cat].name.replace(/^\d+\.\s*/, '') : 'Chủ đề ' + r.cat)}</td>
                  <td>${r.Remember}</td>
                  <td>${r.Understand}</td>
                  <td>${r.Apply}</td>
                  <td>${r.Analyze}</td>
                  <td><strong>${r.total}</strong></td>
                </tr>
              `).join('')}
              <tr>
                <td><strong>Tổng số câu hỏi</strong></td>
                <td><strong>${m.bloomTotals.Remember}</strong></td>
                <td><strong>${m.bloomTotals.Understand}</strong></td>
                <td><strong>${m.bloomTotals.Apply}</strong></td>
                <td><strong>${m.bloomTotals.Analyze}</strong></td>
                <td><strong>${m.totalQuestions}</strong></td>
              </tr>
              <tr>
                <td><strong>Tỷ lệ theo mức độ nhận thức</strong></td>
                <td><strong>${remPct}</strong></td>
                <td><strong>${undPct}</strong></td>
                <td><strong>${appPct}</strong></td>
                <td><strong>${anaPct}</strong></td>
                <td><strong>100.00%</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="guide-grid">
        ${guide.formulas.map((grp) => `
          <div class="formula-card">
            <div class="ic-name" style="margin-bottom:4px;color:var(--accent-strong);">${esc(grp.group)}</div>
            ${grp.items.map((it) => `
              <div class="formula-row">
                <span class="formula-k">${esc(it.k)}</span>
                <span class="formula-v">${esc(it.v)}</span>
              </div>
            `).join('')}
          </div>
        `).join('')}
      </div>
    `;

    const launchBtn = document.getElementById('guideLaunchMatrixExamBtn');
    if (launchBtn) {
      launchBtn.onclick = () => {
        state.examPreset = 'matrix45';
        document.querySelectorAll('.preset-card').forEach((c) => c.classList.toggle('active', c.dataset.preset === 'matrix45'));
        document.getElementById('customMatrixBox').hidden = true;
        switchMode('exam');
      };
    }
  }

  function renderGuideTrapsList() {
    const traps = (window.CS_GUIDE && window.CS_GUIDE.traps) || [];
    const q = state.guideQuery.trim().toLowerCase();
    const filtered = traps.filter((t) => {
      if (state.guideTrapCat !== 'all' && String(t.topic) !== String(state.guideTrapCat)) return false;
      if (state.guideTrapTier !== 'all' && t.tier !== state.guideTrapTier) return false;
      if (q && !`${t.id} ${t.title} ${t.myth} ${t.truth} ${t.fix} ${t.code || ''}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const meta = document.getElementById('guideTrapCountMeta');
    if (meta) {
      const sCount = filtered.filter((t) => t.tier === 'S').length;
      meta.innerHTML = `Hiển thị <strong>${filtered.length}</strong> / ${traps.length} bẫy kinh điển (${sCount} S-Tier chí mạng · ${filtered.length - sCount} A-Tier hay nhầm)`;
    }

    const grid = document.getElementById('guideTrapsGrid');
    if (!grid) return;
    if (!filtered.length) {
      grid.innerHTML = '<div class="glass-panel empty-state" style="grid-column:1/-1;"><h3>Không tìm thấy bẫy phù hợp</h3><p class="muted-text">Thử xoá từ khóa tìm kiếm hoặc chọn lại "Cả 7 chủ đề".</p></div>';
      return;
    }

    grid.innerHTML = filtered.map((t) => {
      const linkedCount = ALL_QUESTIONS.filter((item) => item.trapId === t.id).length;
      const catShort = (CAT_MAP[t.topic] && CAT_MAP[t.topic].short) || ('Chủ đề ' + t.topic);
      return `
        <article class="trap-card tier-${t.tier}">
          <div class="ic-card-head">
            <div class="q-pills">
              <span class="pill ${t.tier === 'S' ? 'pill-trap-s' : 'pill-trap'}">${t.tier === 'S' ? '☠️ S-Tier' : '⚡ A-Tier'} · ${esc(t.id)}</span>
              <span class="pill">${esc(catShort)}</span>
            </div>
          </div>
          <h3 class="ic-name" style="margin:0;font-size:15.5px;font-weight:800;">${esc(t.title)}</h3>
          <div class="trap-compare">
            <div class="trap-myth"><span class="trap-label-mini">✗ Thí sinh hay nghĩ</span>${esc(t.myth)}</div>
            <div class="trap-truth"><span class="trap-label-mini">✓ Sự thật chuẩn đề</span>${esc(t.truth)}</div>
          </div>
          ${t.code ? renderCodeBlock(t.code, t.topic === 4 ? 'SQL' : t.topic === 3 ? 'Toy ASM' : t.topic === 7 ? 'YOLO UNO' : 'C++17') : ''}
          <div class="exp-tip" style="font-size:12.8px;"><strong>🛡️ Phá bẫy 3 giây:</strong> ${esc(t.fix)}</div>
          <div class="trap-arena-foot">
            <span class="muted-text" style="font-size:12.2px;">Liên kết <strong>${linkedCount}</strong> câu thực chiến</span>
            ${linkedCount > 0 ? `<button type="button" class="glass-btn btn-accent-soft" style="min-height:32px;padding:4px 12px;font-size:12px;" data-practice-trap="${esc(t.id)}">Luyện ${linkedCount} câu này →</button>` : ''}
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-practice-trap]').forEach((btn) => {
      btn.onclick = () => {
        state.catFilter = 'all';
        state.statusFilter = 'all';
        state.trapIdFilter = btn.dataset.practiceTrap;
        document.getElementById('catFilter').value = 'all';
        document.getElementById('statusFilter').value = 'all';
        state.currentPos = 0;
        actuallySwitchMode('practice');
      };
    });
  }

  // ==================== POPULATE SELECTS & BOOT ====================
  function populateSelects() {
    const catSelects = [
      { el: document.getElementById('catFilter'), allLabel: `Tất cả 7 chủ đề (${ALL_QUESTIONS.length} câu)` },
      { el: document.getElementById('browseCatFilter'), allLabel: 'Tất cả 7 chủ đề' },
      { el: document.getElementById('aiTopicSelect'), allLabel: 'Ngẫu nhiên cả 7 chủ đề (Ưu tiên câu khó)' }
    ];
    for (const item of catSelects) {
      item.el.innerHTML = `<option value="all">${item.allLabel}</option>` +
        CATEGORIES.map((c) => {
          const cnt = ALL_QUESTIONS.filter((q) => q.cat === c.id).length;
          return `<option value="${c.id}">${esc(c.name)} (${cnt})</option>`;
        }).join('');
    }
    document.getElementById('tabTrapCount').textContent = String((window.CS_GUIDE && window.CS_GUIDE.traps.length) || 56);
  }

  function wireEvents() {
    document.querySelectorAll('.mode-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchMode(btn.dataset.mode));
    });
    document.getElementById('brandHomeBtn').onclick = () => switchMode('practice');

    // Theme & Appearance
    document.getElementById('themeToggleBtn').onclick = () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyAppearance(true);
      saveState();
    };
    const pop = document.getElementById('appearancePopover');
    const appBtn = document.getElementById('appearanceBtn');
    appBtn.onclick = (e) => {
      e.stopPropagation();
      const willOpen = pop.hidden;
      pop.classList.remove('align-left');
      pop.hidden = !willOpen;
      appBtn.setAttribute('aria-expanded', String(willOpen));
      if (willOpen) {
        const rect = pop.getBoundingClientRect();
        if (rect.left < 12) pop.classList.add('align-left');
      }
    };
    document.addEventListener('click', (e) => {
      if (!pop.hidden && !pop.contains(e.target) && e.target !== appBtn) {
        pop.hidden = true;
        appBtn.setAttribute('aria-expanded', 'false');
      }
    });
    document.querySelectorAll('.wp-swatch').forEach((btn) => {
      btn.onclick = () => { state.wallpaper = btn.dataset.wp; applyAppearance(); saveState(); };
    });
    document.getElementById('blurSlider').oninput = (e) => { state.blur = Number(e.target.value); applyAppearance(); saveState(); };
    document.getElementById('motionToggle').onchange = (e) => { state.motion = e.target.checked; applyAppearance(); saveState(); };

    // Practice filters & actions
    document.getElementById('catFilter').onchange = (e) => { state.catFilter = e.target.value; state.trapIdFilter = null; state.currentPos = 0; renderPractice(); };
    document.getElementById('statusFilter').onchange = (e) => { state.statusFilter = e.target.value; state.trapIdFilter = null; state.currentPos = 0; renderPractice(); };
    document.getElementById('instantGradeCheck').onchange = (e) => { state.instantGrade = e.target.checked; saveState(); };
    document.getElementById('shuffleQuestionsBtn').onclick = () => {
      state.order = shuffleArr(state.order);
      state.currentPos = 0;
      saveState();
      renderPractice();
      showToast(`Đã trộn ngẫu nhiên toàn bộ ${ALL_QUESTIONS.length} câu hỏi!`);
    };
    document.getElementById('resetProgressBtn').onclick = () => {
      openConfirmModal('Làm lại từ đầu?', 'Toàn bộ tiến độ trả lời và đánh dấu sẽ được đặt về 0.', 'Xoá tiến độ', () => {
        state.answers = {};
        state.revealed = {};
        state.flagged = {};
        state.hintOpen = {};
        state.order = ALL_QUESTIONS.map((q) => q.id);
        state.currentPos = 0;
        saveState();
        renderPractice();
        showToast('Đã đặt lại toàn bộ tiến độ!');
      });
    };

    // Mock Exam
    document.querySelectorAll('.preset-card').forEach((card) => {
      card.onclick = () => {
        state.examPreset = card.dataset.preset;
        document.querySelectorAll('.preset-card').forEach((c) => c.classList.toggle('active', c === card));
        document.getElementById('customMatrixBox').hidden = state.examPreset !== 'custom';
      };
    });
    document.getElementById('customExamMinutes').addEventListener('input', updateCustomMatrixSummary);
    document.getElementById('startExamBtn').onclick = startMockExam;
    document.getElementById('submitExamBtn').onclick = () => {
      const answered = Object.keys(state.examAnswers).length;
      const total = state.examQuestions.length;
      const msg = answered < total ? `Bạn mới trả lời ${answered}/${total} câu. Chắc chắn nộp bài ngay?` : `Bạn đã hoàn thành đủ ${total}/${total} câu. Nộp bài và chấm điểm ngay?`;
      openConfirmModal('Nộp bài thi thử?', msg, 'Nộp bài & Chấm điểm', finishExam);
    };
    document.getElementById('cancelExamBtn').onclick = () => {
      openConfirmModal('Huỷ bài thi?', 'Tiến độ bài thi thử hiện tại sẽ không được lưu.', 'Huỷ đề', () => {
        stopExamTimer();
        state.examActive = false;
        state.examSubmitted = false;
        updateGuideLock();
        document.getElementById('examActiveView').hidden = true;
        document.getElementById('examSetupView').hidden = false;
      });
    };

    // Generator engine tabs & AI config
    document.querySelectorAll('#view-generator .engine-tab').forEach((tab) => {
      tab.onclick = () => {
        state.genEngine = tab.dataset.engine;
        syncEngineTabs();
        if (state.genEngine === 'algo' && (!state.genCurrent || state.genCurrent.isAI)) {
          nextGeneratedQuestion();
        } else if (state.genEngine === 'ai') {
          renderAiHistoryBar();
          if (!state.genCurrent || !state.genCurrent.isAI) {
            const hist = window.CS_AI.loadHistory();
            state.genCurrent = hist[0] || null;
            state.genChosen = null;
          }
          renderGeneratorCard();
        }
      };
    });
    const savedAi = window.CS_AI.loadConfig();
    document.getElementById('aiProviderSelect').value = savedAi.provider || 'gemini';
    document.getElementById('aiModelInput').value = savedAi.model || window.CS_AI.DEFAULT_MODELS[savedAi.provider || 'gemini'];
    document.getElementById('aiApiKeyInput').value = savedAi.apiKey || '';
    document.getElementById('aiProviderSelect').onchange = (e) => {
      const p = e.target.value;
      document.getElementById('aiModelInput').value = window.CS_AI.DEFAULT_MODELS[p] || '';
    };
    document.getElementById('aiSaveKeyBtn').onclick = () => {
      window.CS_AI.saveConfig({
        provider: document.getElementById('aiProviderSelect').value,
        model: document.getElementById('aiModelInput').value.trim(),
        apiKey: document.getElementById('aiApiKeyInput').value.trim()
      });
      showToast('Đã lưu cấu hình AI cục bộ vào trình duyệt!');
    };
    document.getElementById('aiClearKeyBtn').onclick = () => {
      window.CS_AI.clearConfig();
      document.getElementById('aiApiKeyInput').value = '';
      showToast('Đã xoá API Key khỏi trình duyệt.');
    };
    document.getElementById('aiGenerateBtn').onclick = triggerAiGenerate;

    // History subtabs & Backup
    document.querySelectorAll('.history-subtabs .engine-tab').forEach((t) => {
      t.onclick = () => { state.historyTab = t.dataset.htab; renderHistory(); };
    });
    document.getElementById('exportBackupBtn').onclick = exportBackupJson;
    document.getElementById('importBackupBtn').onclick = () => document.getElementById('importBackupInput').click();
    document.getElementById('importBackupInput').onchange = (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) importBackupJson(f);
      e.target.value = '';
    };

    // Browse
    document.getElementById('browseSearchInput').oninput = (e) => { state.browseQuery = e.target.value; renderBrowse(); };
    document.getElementById('browseCatFilter').onchange = (e) => { state.browseCat = e.target.value; renderBrowse(); };
    document.getElementById('browseTagFilter').onchange = (e) => { state.browseTag = e.target.value; renderBrowse(); };
    document.getElementById('browseShowAnswers').onchange = (e) => { state.browseShowAns = e.target.checked; renderBrowse(); };

    // Dedicated Guide Page sub-tabs & Resize thumb sync & Hash navigation
    document.querySelectorAll('#guidePageTabs .guide-tab').forEach((t) => {
      t.onclick = () => { state.guideTab = t.dataset.dtab; renderGuidePage(false); };
    });
    window.addEventListener('resize', () => syncAllThumbs(true));
    window.addEventListener('hashchange', () => {
      const rawHash = (window.location.hash || '').replace('#', '');
      const target = rawHash === 'traps' ? 'guide' : rawHash;
      if (['practice', 'exam', 'generator', 'history', 'browse', 'guide'].includes(target) && target !== state.mode) {
        switchMode(target);
      }
    });

    // Modal
    document.getElementById('modalCancelBtn').onclick = closeConfirmModal;
    document.getElementById('modalConfirmBtn').onclick = () => {
      const cb = modalConfirmCallback;
      closeConfirmModal();
      if (cb) cb();
    };

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (!document.getElementById('confirmModal').hidden) {
        if (e.key === 'Escape') closeConfirmModal();
        return;
      }
      const key = e.key.toLowerCase();
      if (state.mode === 'practice') {
        const list = getFilteredIds();
        if (!list.length) return;
        const qId = list[state.currentPos];
        if (key === 'arrowright') { if (state.currentPos < list.length - 1) { state.currentPos++; renderPractice(); } }
        else if (key === 'arrowleft') { if (state.currentPos > 0) { state.currentPos--; renderPractice(); } }
        else if (key === 'f') {
          if (state.flagged[qId]) delete state.flagged[qId]; else state.flagged[qId] = true;
          saveState(); renderPractice();
        } else if (['1', '2', '3', '4', '5', 'a', 'b', 'c', 'd', 'e'].includes(key)) {
          const idx = ['1', '2', '3', '4', '5'].includes(key) ? Number(key) - 1 : 'abcde'.indexOf(key);
          const qObj = getQById(qId);
          if (qObj && idx < qObj.options.length) handlePracticeChoice(qId, idx);
        }
      } else if (state.mode === 'generator' && state.genCurrent) {
        if (['1', '2', '3', '4', 'a', 'b', 'c', 'd'].includes(key) && state.genChosen === null) {
          const idx = ['1', '2', '3', '4'].includes(key) ? Number(key) - 1 : 'abcd'.indexOf(key);
          const q = state.genCurrent;
          state.genChosen = idx;
          state.genTotal++;
          const isOk = idx === q.answer;
          if (isOk) {
            state.genRight++;
            state.genStreak++;
            if (state.genStreak > state.genBestStreak) state.genBestStreak = state.genStreak;
          } else {
            state.genStreak = 0;
          }
          state.genHistory.unshift({
            id: 'gh_' + Date.now(),
            ts: Date.now(),
            chosen: idx,
            isOk,
            q: JSON.parse(JSON.stringify(q))
          });
          if (state.genHistory.length > 60) state.genHistory.length = 60;
          saveState();
          renderGeneratorCard();
        } else if (key === 'enter' && state.genEngine === 'algo') {
          nextGeneratedQuestion();
        }
      }
    });
  }

  function init() {
    loadState();
    applyAppearance();
    populateSelects();
    buildCustomMatrixInputs();
    renderGenPills();
    document.getElementById('instantGradeCheck').checked = state.instantGrade;
    wireEvents();
    updateHistoryBadges();
    const rawHash = (window.location.hash || '').replace('#', '');
    const initialHash = rawHash === 'traps' ? 'guide' : rawHash;
    if (['practice', 'exam', 'generator', 'history', 'browse', 'guide'].includes(initialHash)) {
      actuallySwitchMode(initialHash);
    } else {
      renderPractice();
    }
    syncAllThumbs(true);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => syncAllThumbs(true));
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
