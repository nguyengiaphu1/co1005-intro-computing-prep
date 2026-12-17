/* ==========================================================================
   CO1005 Introduction to Computing (HK261) — Optional AI Question Generator
   Supports Gemini (Google AI Studio), OpenAI, Groq, and OpenRouter directly
   from the browser (API key stored ONLY in user's localStorage).
   Generates brand-new high-difficulty Apply/Analyze MCQs or structural
   mutations matching the official HK261 45-question exam matrix.
   ========================================================================== */
(function (global) {
  'use strict';

  const KEY_STORAGE = 'co1005_ai_cfg_v1';
  const HIST_STORAGE = 'co1005_ai_hist_v1';

  const DEFAULT_MODELS = {
    gemini: 'gemini-2.5-flash',
    openai: 'gpt-4o-mini',
    groq: 'llama-3.3-70b-versatile',
    openrouter: 'google/gemini-2.5-flash'
  };

  function loadConfig() {
    try {
      const raw = localStorage.getItem(KEY_STORAGE);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { provider: 'gemini', model: DEFAULT_MODELS.gemini, apiKey: '' };
  }

  function saveConfig(cfg) {
    try {
      localStorage.setItem(KEY_STORAGE, JSON.stringify(cfg));
    } catch (_) {}
  }

  function clearConfig() {
    try {
      localStorage.removeItem(KEY_STORAGE);
    } catch (_) {}
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(HIST_STORAGE);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return [];
  }

  function pushHistory(q) {
    try {
      const hist = loadHistory();
      hist.unshift(q);
      localStorage.setItem(HIST_STORAGE, JSON.stringify(hist.slice(0, 30)));
    } catch (_) {}
  }

  function buildPrompt({ topicCat, style, extraFocus, sampleQuestion }) {
    const cats = global.CS_CATEGORIES || [];
    const catObj = cats.find((c) => c.id === Number(topicCat)) || null;
    const topicLabel = catObj ? catObj.name : 'Any of the 7 CO1005 HK261 Topics (prefer high-difficulty Apply/Analyze)';

    const trapsPool = (global.CS_GUIDE && global.CS_GUIDE.traps) || [];
    const relevantTraps = (catObj ? trapsPool.filter((t) => t.topic === catObj.id) : trapsPool)
      .slice(0, 6)
      .map((t) => `- [${t.id} ${t.tier}-Tier] ${t.title}: ${t.truth}`)
      .join('\n');

    let modeInstruction = '';
    if (style === 'mutate_existing' && sampleQuestion) {
      modeInstruction = `TASK MODE: STRUCTURAL MUTATION (DO NOT merely change numbers or variable names!).
Take the reference question below and mutate its LOGIC/CONTROL FLOW/CONDITION/BUG/SCHEMA so that a student who memorized the original answer will fall into the trap if they don't trace carefully.
Reference question:
Stem: ${sampleQuestion.stem}
${sampleQuestion.code ? 'Code:\n' + sampleQuestion.code : ''}
Original correct answer: ${sampleQuestion.options[sampleQuestion.answer]}`;
    } else if (style === 'trap_boss') {
      modeInstruction = 'TASK MODE: S-TIER TRAP BOSS (Analyze level). Combine 2 classic CO1005 misconceptions into a realistic exam question (e.g., bug detection & fix, subtle trace, SQL NULL + HAVING, YOLO UNO local prev bug, or indirect prompt injection defense).';
    } else if (style === 'from_wrong' && sampleQuestion) {
      modeInstruction = `TASK MODE: TARGETED REMEDIATION. The student recently missed this question:
Stem: ${sampleQuestion.stem}
${sampleQuestion.code ? 'Code:\n' + sampleQuestion.code : ''}
Create a BRAND-NEW question testing the EXACT SAME underlying concept/trap in a different scenario or code structure (do not just swap numbers).`;
    } else {
      modeInstruction = 'TASK MODE: BRAND-NEW HIGH-PROBABILITY EXAM QUESTION (Apply or Analyze level, matching HCMUT CO1005 HK261 difficulty).';
    }

    return `You are an expert HCMUT Computer Science professor writing a challenging, 100% mathematically & technically verified multiple-choice question for the CO1005 (Introduction to Computing, Semester 261) English-medium final exam (45 questions / 60 minutes).

TARGET TOPIC: ${topicLabel}
${modeInstruction}
${extraFocus ? 'USER EXTRA FOCUS: ' + extraFocus : ''}

COURSE RULES & TRAPS TO RESPECT:
- C++ follows C++17 (assume headers & using namespace std;).
- Toy Machine: LOAD X (R<-M[X]), ADD X (R<-R+M[X]), SUB X (R<-R-M[X]), STORE X (M[X]<-R), JUMP X (PC<-X).
- SQL: standard SQL where COUNT(*), COUNT(col), AVG, SUM skip NULLs; WHERE runs before GROUP BY; HAVING filters groups; FK violations are REJECTED.
- AI regression error convention: e = y - y_hat (actual minus predicted).
- YOLO UNO course simulator: analogRead returns 0-4095, analogWrite takes 0-1023, line_read_all(sensor) fills eye[0..3], delay() pauses code but does NOT stop motors/LEDs.

Relevant high-yield traps:
${relevantTraps}

REQUIREMENTS:
1. Question stem, code (if any), and all 4 options MUST be in crisp academic ENGLISH (just like the official exam).
2. Double-check EVERY calculation, code trace, SQL query, or logic step before writing the answer index!
3. All 4 options must be distinct, plausible, and unambiguous, with exactly ONE best answer (index 0..3).
4. Explanations ("core", "tip", "distractors") MUST be BILINGUAL: detailed Vietnamese explanation first, followed by a concise [EN: ...] summary!
5. Output ONLY a single valid JSON object (no markdown fences, no commentary outside JSON) with this exact schema:
{
  "cat": 1,
  "bloom": "Apply" | "Analyze" | "Understand" | "Remember",
  "badge": "Short 2-4 word tag",
  "isTrap": true,
  "trapTier": "S" | "A",
  "codeLang": "C++17" | "SQL" | "Toy ASM" | "YOLO UNO" | null,
  "code": "optional multiline code string or null",
  "mutationNote": "optional note explaining how this differs structurally, or null",
  "stem": "Full English question stem",
  "options": ["Option A text", "Option B text", "Option C text", "Option D text"],
  "answer": 0,
  "exp": {
    "core": "Giải thích chi tiết bằng tiếng Việt + [EN: concise English explanation]",
    "tip": "Mẹo làm nhanh / tránh bẫy bằng tiếng Việt",
    "distractors": "Giải thích vì sao các đáp án nhiễu còn lại sai"
  }
}`;
  }

  function extractJson(text) {
    let clean = String(text || '').trim();
    const fence = clean.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fence) clean = fence[1].trim();
    const firstBrace = clean.indexOf('{');
    const lastBrace = clean.lastIndexOf('}');
    if (firstBrace >= 0 && lastBrace > firstBrace) {
      clean = clean.slice(firstBrace, lastBrace + 1);
    }
    return JSON.parse(clean);
  }

  function validateGenerated(obj, fallbackCat) {
    if (!obj || typeof obj !== 'object') throw new Error('Phản hồi AI không phải JSON hợp lệ.');
    if (!obj.stem || typeof obj.stem !== 'string') throw new Error('Thiếu nội dung câu hỏi (stem).');
    if (!Array.isArray(obj.options) || obj.options.length !== 4) throw new Error('AI phải trả về đúng 4 phương án.');
    const opts = obj.options.map((o) => String(o).trim());
    if (new Set(opts).size !== 4) throw new Error('Các phương án bị trùng lặp.');
    const ans = Number(obj.answer);
    if (!Number.isInteger(ans) || ans < 0 || ans > 3) throw new Error('Chỉ số đáp án không hợp lệ (phải 0..3).');

    return {
      genId: 'ai_custom',
      isAI: true,
      cat: (obj.cat >= 1 && obj.cat <= 7) ? Number(obj.cat) : (Number(fallbackCat) || 1),
      bloom: ['Remember', 'Understand', 'Apply', 'Analyze'].includes(obj.bloom) ? obj.bloom : 'Analyze',
      badge: obj.badge || '✨ AI Generated',
      isTrap: Boolean(obj.isTrap !== false),
      trapTier: obj.trapTier === 'A' ? 'A' : 'S',
      codeLang: obj.code ? (obj.codeLang || 'C++17') : null,
      code: obj.code || null,
      mutationNote: obj.mutationNote || null,
      diagram: null,
      stem: obj.stem.trim(),
      options: opts,
      answer: ans,
      exp: {
        core: (obj.exp && obj.exp.core) || 'Xem lại định nghĩa và trace từng bước.',
        tip: (obj.exp && obj.exp.tip) || 'Kiểm tra điều kiện biên và quy ước của môn CO1005.',
        distractors: (obj.exp && obj.exp.distractors) || ''
      }
    };
  }

  async function callProvider(cfg, prompt) {
    const provider = cfg.provider || 'gemini';
    const apiKey = (cfg.apiKey || '').trim();
    const model = (cfg.model || DEFAULT_MODELS[provider] || '').trim();
    if (!apiKey) throw new Error('Vui lòng nhập API Key trước khi sinh đề bằng AI!');

    if (provider === 'gemini') {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.75, responseMimeType: 'application/json' }
        })
      });
      if (!res.ok) {
        const errTxt = await res.text();
        throw new Error(`Gemini API lỗi (${res.status}): ${errTxt.slice(0, 180)}`);
      }
      const data = await res.json();
      const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!txt) throw new Error('Gemini không trả về văn bản.');
      return txt;
    }

    const endpointMap = {
      openai: 'https://api.openai.com/v1/chat/completions',
      groq: 'https://api.groq.com/openai/v1/chat/completions',
      openrouter: 'https://openrouter.ai/api/v1/chat/completions'
    };
    const url = endpointMap[provider] || endpointMap.openai;
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    };
    if (provider === 'openrouter') {
      headers['HTTP-Referer'] = global.location ? global.location.href : 'https://localhost';
      headers['X-Title'] = 'CO1005 Intro to Computing Prep';
    }
    const res = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model,
        temperature: 0.75,
        messages: [
          { role: 'system', content: 'You are a strict JSON generator for CO1005 computer science exam questions. Return ONLY valid JSON.' },
          { role: 'user', content: prompt }
        ]
      })
    });
    if (!res.ok) {
      const errTxt = await res.text();
      throw new Error(`${provider.toUpperCase()} API lỗi (${res.status}): ${errTxt.slice(0, 180)}`);
    }
    const data = await res.json();
    const txt = data?.choices?.[0]?.message?.content;
    if (!txt) throw new Error('API không trả về nội dung.');
    return txt;
  }

  async function generateWithAI(opts) {
    const cfg = opts.cfg || loadConfig();
    const prompt = buildPrompt(opts);
    const raw = await callProvider(cfg, prompt);
    const parsed = extractJson(raw);
    const valid = validateGenerated(parsed, opts.topicCat);
    pushHistory(valid);
    return valid;
  }

  global.CS_AI = {
    DEFAULT_MODELS,
    loadConfig,
    saveConfig,
    clearConfig,
    loadHistory,
    generateWithAI
  };
})(window);
