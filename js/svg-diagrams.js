/* ==========================================================================
   CO1005 Introduction to Computing — Interactive & Static SVG Diagrams Engine
   Supports Architecture, Memory Hierarchy, SQL Pipeline, AI Curves,
   LLM Flow, CIA Triad, Call Stack, and Dynamic 4-Eye YOLO UNO Robot SVG
   ========================================================================== */
(function (global) {
  'use strict';

  function svgWrap(w, h, inner) {
    return `<svg class="ds-svg" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
  }

  function renderYoloLine(eyes) {
    const e = Array.isArray(eyes) && eyes.length === 4 ? eyes : [0, 0, 1, 1];
    // Compute approximate black line strip position based on active eyes
    const xs = [110, 175, 240, 305];
    const activeXs = xs.filter((_, i) => e[i]);
    let lineRect = '';
    if (activeXs.length > 0) {
      const minX = Math.min(...activeXs) - 22;
      const maxX = Math.max(...activeXs) + 22;
      lineRect = `<rect x="${minX}" y="12" width="${maxX - minX}" height="176" rx="6" fill="#0f172a" opacity="0.86"/>`;
    }
    const sensors = xs.map((x, idx) => {
      const on = Boolean(e[idx]);
      return `
        <g>
          <rect x="${x - 24}" y="76" width="48" height="44" rx="10" fill="${on ? '#f59e0b' : '#e2e8f0'}" stroke="${on ? '#b45309' : '#64748b'}" stroke-width="2.2"/>
          <circle cx="${x}" cy="94" r="7" fill="${on ? '#0f172a' : '#ffffff'}" stroke="#334155" stroke-width="1.8"/>
          <text x="${x}" y="114" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#0f172a">eye[${idx}]=${on ? 1 : 0}</text>
        </g>`;
    }).join('');

    return svgWrap(420, 200, `
      <rect x="16" y="12" width="388" height="176" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.8"/>
      ${lineRect}
      <rect x="64" y="52" width="292" height="96" rx="18" fill="rgba(2,132,199,0.14)" stroke="#0284c7" stroke-width="2" stroke-dasharray="6 4"/>
      <text x="210" y="40" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="700" fill="#0369a1">YOLO UNO 4-Eye Line Sensor (1 = thấy vạch đen)</text>
      ${sensors}
      <text x="74" y="170" font-family="Be Vietnam Pro, sans-serif" font-size="11.5" font-weight="700" fill="#475569">← Trái (Left)</text>
      <text x="346" y="170" text-anchor="end" font-family="Be Vietnam Pro, sans-serif" font-size="11.5" font-weight="700" fill="#475569">Phải (Right) →</text>
    `);
  }

  function renderVonNeumann() {
    return svgWrap(560, 220, `
      <rect x="16" y="24" width="198" height="172" rx="14" fill="rgba(2,132,199,0.12)" stroke="#0284c7" stroke-width="2"/>
      <text x="115" y="46" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="13" font-weight="800" fill="#0369a1">CPU</text>
      <rect x="30" y="58" width="170" height="44" rx="9" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
      <text x="115" y="77" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">Control Unit (CU)</text>
      <text x="115" y="93" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#475569">PC · IR · MAR · MDR</text>
      <rect x="30" y="114" width="170" height="44" rx="9" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>
      <text x="115" y="133" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">ALU &amp; Registers</text>
      <text x="115" y="149" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#475569">R (Accumulator), Flags</text>
      <text x="115" y="182" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" font-weight="700" fill="#0284c7">Fetch → Decode → Execute</text>

      <!-- Shared Bus (Bottleneck) -->
      <line x1="214" y1="92" x2="346" y2="92" stroke="#e11d48" stroke-width="4"/>
      <polygon points="346,92 336,86 336,98" fill="#e11d48"/>
      <polygon points="214,92 224,86 224,98" fill="#e11d48"/>
      <rect x="224" y="42" width="112" height="40" rx="8" fill="rgba(244,63,94,0.14)" stroke="#e11d48" stroke-width="1.4"/>
      <text x="280" y="59" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" font-weight="800" fill="#be123c">1 Đường Bus Chung</text>
      <text x="280" y="74" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10" font-weight="700" fill="#be123c">Von Neumann Bottleneck</text>

      <!-- Memory -->
      <rect x="346" y="24" width="198" height="108" rx="14" fill="rgba(16,185,129,0.12)" stroke="#059669" stroke-width="2"/>
      <text x="445" y="46" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="13" font-weight="800" fill="#047857">Main Memory (RAM)</text>
      <rect x="362" y="56" width="166" height="28" rx="6" fill="#ffffff" stroke="#10b981" stroke-width="1.2"/>
      <text x="445" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#0f172a">Instructions (Binary)</text>
      <rect x="362" y="92" width="166" height="28" rx="6" fill="#ffffff" stroke="#10b981" stroke-width="1.2"/>
      <text x="445" y="110" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#0f172a">Data (Binary) · 2^k cells</text>

      <!-- I/O -->
      <rect x="346" y="146" width="198" height="50" rx="12" fill="rgba(245,158,11,0.14)" stroke="#d97706" stroke-width="1.8"/>
      <text x="445" y="168" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#b45309">Input / Output (I/O)</text>
      <text x="445" y="185" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" fill="#78350f">Keyboard, Display, Disk</text>
      <line x1="214" y1="170" x2="346" y2="170" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5 3"/>
    `);
  }

  function renderMemoryHierarchy() {
    return svgWrap(520, 215, `
      <polygon points="220,16 286,58 154,58" fill="#0284c7" opacity="0.90"/>
      <text x="220" y="47" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11.5" font-weight="800" fill="#ffffff">Registers (~1 ns)</text>

      <polygon points="150,64 290,64 328,106 112,106" fill="#0ea5e9" opacity="0.82"/>
      <text x="220" y="90" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#ffffff">Cache L1/L2/L3 (Locality)</text>

      <polygon points="108,112 332,112 370,154 70,154" fill="#14b8a6" opacity="0.82"/>
      <text x="220" y="138" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#ffffff">Main Memory — RAM (~50 ns)</text>

      <polygon points="66,160 374,160 412,202 28,202" fill="#64748b" opacity="0.84"/>
      <text x="220" y="186" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#ffffff">Secondary Storage — SSD / HDD (~10 ms)</text>

      <!-- Side arrows -->
      <line x1="448" y1="192" x2="448" y2="28" stroke="#059669" stroke-width="2.5"/>
      <polygon points="448,22 442,34 454,34" fill="#059669"/>
      <text x="458" y="64" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="800" fill="#059669">Nhanh hơn</text>
      <text x="458" y="80" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="800" fill="#059669">Đắt / Nhỏ</text>
      <text x="458" y="172" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="800" fill="#64748b">Lớn hơn</text>
      <text x="458" y="188" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="800" fill="#64748b">Rẻ / Chậm</text>
    `);
  }

  function renderSqlPipeline() {
    const steps = [
      { k: '1. FROM', d: 'Chọn bảng', c: '#0284c7' },
      { k: '2. WHERE', d: 'Lọc từng dòng', c: '#e11d48' },
      { k: '3. GROUP BY', d: 'Gom nhóm', c: '#d97706' },
      { k: '4. HAVING', d: 'Lọc nhóm (Agg)', c: '#059669' },
      { k: '5. SELECT', d: 'Chọn cột/Agg', c: '#0284c7' },
      { k: '6. ORDER BY', d: 'Sắp kết quả', c: '#475569' }
    ];
    const boxes = steps.map((s, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = 18 + col * 182;
      const y = 26 + row * 82;
      return `
        <rect x="${x}" y="${y}" width="160" height="58" rx="12" fill="#ffffff" stroke="${s.c}" stroke-width="2.2"/>
        <text x="${x + 80}" y="${y + 25}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="800" fill="${s.c}">${s.k}</text>
        <text x="${x + 80}" y="${y + 44}" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11.5" font-weight="600" fill="#334155">${s.d}</text>
      `;
    }).join('');
    return svgWrap(560, 198, `
      <text x="280" y="16" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#0f172a">Thứ tự thực thi SQL chuẩn (Aggregate CẤM nằm trong WHERE!)</text>
      ${boxes}
      <text x="280" y="188" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="700" fill="#be123c">Lưu ý: COUNT(*) đếm cả NULL • COUNT(col)/AVG/SUM bỏ qua NULL • ORDER BY KHÔNG sửa bảng gốc</text>
    `);
  }

  function renderKeysVenn() {
    return svgWrap(500, 190, `
      <ellipse cx="170" cy="98" rx="150" ry="76" fill="rgba(2,132,199,0.12)" stroke="#0284c7" stroke-width="2"/>
      <text x="170" y="42" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#0369a1">Superkey (Siêu khóa)</text>
      <text x="170" y="57" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" fill="#475569">Định danh duy nhất (có thể dư cột)</text>

      <ellipse cx="170" cy="112" rx="112" ry="50" fill="rgba(16,185,129,0.16)" stroke="#059669" stroke-width="2"/>
      <text x="170" y="84" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11.5" font-weight="800" fill="#047857">Candidate Key (Tối tiểu)</text>

      <ellipse cx="170" cy="126" rx="72" ry="26" fill="rgba(245,158,11,0.24)" stroke="#d97706" stroke-width="2.2"/>
      <text x="170" y="123" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11.5" font-weight="800" fill="#b45309">Primary Key</text>
      <text x="170" y="138" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="9.5" font-weight="700" fill="#78350f">Chọn 1 • NOT NULL</text>

      <rect x="348" y="64" width="136" height="68" rx="12" fill="rgba(244,63,94,0.12)" stroke="#e11d48" stroke-width="2"/>
      <text x="416" y="88" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#be123c">Foreign Key</text>
      <text x="416" y="105" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" fill="#334155">Trỏ tới PK bảng khác</text>
      <text x="416" y="120" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10" font-weight="700" fill="#be123c">Sai giá trị → REJECT</text>
      <line x1="348" y1="120" x2="244" y2="124" stroke="#e11d48" stroke-width="2" stroke-dasharray="5 3"/>
      <polygon points="242,124 252,119 252,129" fill="#e11d48"/>
    `);
  }

  function renderGradientDescent() {
    return svgWrap(520, 190, `
      <!-- Left: Good LR -->
      <rect x="14" y="14" width="236" height="162" rx="12" fill="#ffffff" stroke="#10b981" stroke-width="1.8"/>
      <text x="132" y="34" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#059669">Learning Rate vừa đủ (Hội tụ)</text>
      <path d="M40,56 Q132,190 224,56" fill="none" stroke="#94a3b8" stroke-width="2"/>
      <polyline points="62,84 88,116 112,130 132,134" fill="none" stroke="#059669" stroke-width="2.4"/>
      <circle cx="62" cy="84" r="4" fill="#059669"/><circle cx="88" cy="116" r="4" fill="#059669"/><circle cx="112" cy="130" r="4" fill="#059669"/><circle cx="132" cy="134" r="5" fill="#0284c7"/>
      <text x="132" y="160" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" fill="#334155">Loss giảm đều về cực tiểu</text>

      <!-- Right: Too Large LR -->
      <rect x="270" y="14" width="236" height="162" rx="12" fill="#ffffff" stroke="#e11d48" stroke-width="1.8"/>
      <text x="388" y="34" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#e11d48">Learning Rate quá lớn (Bùng nổ!)</text>
      <path d="M296,56 Q388,190 480,56" fill="none" stroke="#94a3b8" stroke-width="2"/>
      <polyline points="358,128 424,114 328,84 466,58" fill="none" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="4 3"/>
      <circle cx="358" cy="128" r="4" fill="#e11d48"/><circle cx="424" cy="114" r="4" fill="#e11d48"/><circle cx="328" cy="84" r="4" fill="#e11d48"/><circle cx="466" cy="58" r="5" fill="#be123c"/>
      <text x="388" y="160" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="700" fill="#be123c">Overshoot → Giảm learning rate!</text>
    `);
  }

  function renderOverfittingCurve() {
    return svgWrap(520, 195, `
      <rect x="16" y="14" width="488" height="168" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6"/>
      <line x1="60" y1="152" x2="470" y2="152" stroke="#475569" stroke-width="1.8"/>
      <line x1="60" y1="36" x2="60" y2="152" stroke="#475569" stroke-width="1.8"/>
      <text x="265" y="172" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11.5" font-weight="700" fill="#475569">Độ phức tạp mô hình / Số vòng huấn luyện (Epochs)</text>
      <text x="26" y="96" transform="rotate(-90 26 96)" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11.5" font-weight="700" fill="#475569">Sai số (Error)</text>

      <!-- Training Error (drops monotonically) -->
      <path d="M72,56 C160,112 280,136 458,144" fill="none" stroke="#0284c7" stroke-width="3"/>
      <text x="456" y="136" text-anchor="end" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="800" fill="#0284c7">Train Error (rất thấp)</text>

      <!-- Test / Field Error (U-shape) -->
      <path d="M72,64 C160,110 230,112 276,104 C340,92 400,66 458,44" fill="none" stroke="#e11d48" stroke-width="3"/>
      <text x="456" y="38" text-anchor="end" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="800" fill="#e11d48">Test/Field Error (tăng vọt)</text>

      <line x1="252" y1="36" x2="252" y2="152" stroke="#059669" stroke-width="1.8" stroke-dasharray="5 4"/>
      <text x="155" y="48" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="800" fill="#64748b">Underfitting</text>
      <text x="360" y="114" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#be123c">OVERFITTING GAP</text>
    `);
  }

  function renderLlmPipeline() {
    return svgWrap(560, 170, `
      <rect x="14" y="36" width="114" height="68" rx="12" fill="rgba(2,132,199,0.12)" stroke="#0284c7" stroke-width="1.8"/>
      <text x="71" y="62" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#0369a1">1. Tokenizer</text>
      <text x="71" y="80" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" fill="#334155">"Hà Nội" → 9 tokens</text>
      <text x="71" y="95" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="9.5" fill="#be123c">(Dấu tốn token)</text>

      <line x1="128" y1="70" x2="152" y2="70" stroke="#0284c7" stroke-width="2"/>
      <rect x="152" y="36" width="114" height="68" rx="12" fill="rgba(16,185,129,0.12)" stroke="#059669" stroke-width="1.8"/>
      <text x="209" y="62" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#047857">2. Embeddings</text>
      <text x="209" y="82" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" fill="#334155">Vector số học</text>

      <line x1="266" y1="70" x2="290" y2="70" stroke="#059669" stroke-width="2"/>
      <rect x="290" y="36" width="120" height="68" rx="12" fill="rgba(245,158,11,0.14)" stroke="#d97706" stroke-width="1.8"/>
      <text x="350" y="62" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#b45309">3. Attention</text>
      <text x="350" y="80" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" fill="#334155">Gắn trọng số ngữ cảnh</text>
      <text x="350" y="95" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="9.5" fill="#78350f">(Giới hạn Context Window)</text>

      <line x1="410" y1="70" x2="434" y2="70" stroke="#d97706" stroke-width="2"/>
      <rect x="434" y="36" width="112" height="68" rx="12" fill="rgba(244,63,94,0.12)" stroke="#e11d48" stroke-width="1.8"/>
      <text x="490" y="62" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#be123c">4. Next Token</text>
      <text x="490" y="82" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" fill="#334155">Nối đuôi &amp; Lặp lại</text>

      <path d="M490,104 L490,136 L71,136 L71,106" fill="none" stroke="#e11d48" stroke-width="2" stroke-dasharray="5 3"/>
      <polygon points="71,104 65,114 77,114" fill="#e11d48"/>
      <text x="280" y="154" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="700" fill="#be123c">Autoregressive Generation Loop: Append token → Feed back into Context Window</text>
    `);
  }

  function renderCiaTriad() {
    return svgWrap(460, 195, `
      <polygon points="230,26 88,162 372,162" fill="rgba(2,132,199,0.08)" stroke="#0284c7" stroke-width="2.2"/>
      <rect x="148" y="10" width="164" height="44" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
      <text x="230" y="29" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#0369a1">Confidentiality (C)</text>
      <text x="230" y="45" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10" fill="#475569">Chống đọc trộm / rò rỉ</text>

      <rect x="16" y="136" width="166" height="46" rx="10" fill="#ffffff" stroke="#059669" stroke-width="2"/>
      <text x="99" y="156" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#047857">Integrity (I)</text>
      <text x="99" y="172" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10" fill="#475569">Chống sửa đổi trái phép</text>

      <rect x="278" y="136" width="166" height="46" rx="10" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
      <text x="361" y="156" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#b45309">Availability (A)</text>
      <text x="361" y="172" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10" fill="#475569">Sẵn sàng, chống sập/DDoS</text>

      <text x="230" y="114" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="13" font-weight="800" fill="#0f172a">CIA Triad</text>
    `);
  }

  function renderYoloTiming() {
    return svgWrap(540, 175, `
      <rect x="16" y="34" width="120" height="72" rx="12" fill="rgba(2,132,199,0.14)" stroke="#0284c7" stroke-width="2"/>
      <text x="76" y="60" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="800" fill="#0369a1">setup()</text>
      <text x="76" y="80" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="700" fill="#0f172a">Chạy ĐÚNG 1 LẦN</text>
      <text x="76" y="96" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10" fill="#475569">khi bật mạch</text>

      <line x1="136" y1="70" x2="176" y2="70" stroke="#0284c7" stroke-width="2.4"/>
      <polygon points="176,70 166,64 166,76" fill="#0284c7"/>

      <rect x="176" y="24" width="348" height="94" rx="14" fill="rgba(16,185,129,0.12)" stroke="#059669" stroke-width="2"/>
      <text x="350" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="800" fill="#047857">loop() — Lặp vô hạn (Pass 1 → Pass 2 → ...)</text>
      <rect x="192" y="54" width="148" height="50" rx="8" fill="#ffffff" stroke="#e11d48" stroke-width="1.6"/>
      <text x="266" y="74" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="800" fill="#be123c">Biến cục bộ trong loop()</text>
      <text x="266" y="92" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" fill="#334155">Bị RESET mỗi lượt!</text>

      <rect x="354" y="54" width="154" height="50" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/>
      <text x="431" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="800" fill="#b45309">delay(ms)</text>
      <text x="431" y="92" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="10.5" fill="#334155">Motor &amp; LED VẪN CHẠY!</text>

      <text x="270" y="152" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">Biến toàn cục (ngoài setup/loop) giữ nguyên giá trị giữa các vòng loop()</text>
    `);
  }

  function renderCallStack() {
    return svgWrap(480, 185, `
      <text x="240" y="18" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#0f172a">Call Stack — Truyền tham trị (Copy) vs Tham chiếu (&amp; Alias)</text>
      <rect x="24" y="34" width="196" height="136" rx="12" fill="rgba(2,132,199,0.10)" stroke="#0284c7" stroke-width="1.8"/>
      <text x="122" y="56" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="800" fill="#0369a1">main() Frame</text>
      <rect x="42" y="68" width="160" height="36" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.4"/>
      <text x="122" y="90" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#0f172a">x = 1   (addr 0x10)</text>
      <rect x="42" y="116" width="160" height="36" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>
      <text x="122" y="138" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#047857">y = 2 → 12 (0x14)</text>

      <rect x="260" y="34" width="196" height="136" rx="12" fill="rgba(245,158,11,0.12)" stroke="#d97706" stroke-width="1.8"/>
      <text x="358" y="56" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="800" fill="#b45309">bump(int a, int &amp;b)</text>
      <rect x="278" y="68" width="160" height="36" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/>
      <text x="358" y="90" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" fill="#475569">a = 1 → 11 (bản sao)</text>
      <rect x="278" y="116" width="160" height="36" rx="8" fill="rgba(16,185,129,0.18)" stroke="#059669" stroke-width="1.8"/>
      <text x="358" y="138" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="800" fill="#047857">&amp;b → trỏ thẳng y!</text>

      <line x1="278" y1="134" x2="206" y2="134" stroke="#059669" stroke-width="2.5"/>
      <polygon points="202,134 212,128 212,140" fill="#059669"/>
    `);
  }

  function renderHk221Q10Flowchart() {
    return svgWrap(480, 250, `
      <defs>
        <marker id="arr10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L9,5 L0,9 z" fill="#334155"/>
        </marker>
      </defs>
      <line x1="240" y1="8" x2="240" y2="26" stroke="#334155" stroke-width="1.8" marker-end="url(#arr10)"/>
      <rect x="115" y="28" width="250" height="44" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
      <text x="240" y="47" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">Declare integer variable a</text>
      <text x="240" y="63" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" fill="#334155">Read value of a from user input</text>

      <line x1="240" y1="72" x2="240" y2="92" stroke="#334155" stroke-width="1.8" marker-end="url(#arr10)"/>
      <polygon points="240,94 316,120 240,146 164,120" fill="rgba(245,158,11,0.16)" stroke="#d97706" stroke-width="2"/>
      <text x="240" y="124" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11.5" font-weight="800" fill="#92400e">Is a even?</text>

      <!-- True branch (left) -->
      <polyline points="164,120 106,120 106,154" fill="none" stroke="#059669" stroke-width="1.8" marker-end="url(#arr10)"/>
      <text x="135" y="113" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="800" fill="#059669">True</text>
      <rect x="16" y="156" width="180" height="46" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>
      <text x="106" y="175" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="700" fill="#0f172a">1. Increment a by 1</text>
      <text x="106" y="192" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" fill="#334155">2. Print value of a</text>

      <!-- False branch (right) -->
      <polyline points="316,120 374,120 374,154" fill="none" stroke="#e11d48" stroke-width="1.8" marker-end="url(#arr10)"/>
      <text x="345" y="113" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="800" fill="#e11d48">False</text>
      <rect x="284" y="156" width="180" height="46" rx="8" fill="#ffffff" stroke="#e11d48" stroke-width="1.8"/>
      <text x="374" y="175" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="700" fill="#0f172a">1. Print value of a</text>
      <text x="374" y="192" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" fill="#334155">2. Increment a by 1</text>

      <!-- Merge -->
      <polyline points="106,202 106,226 232,226" fill="none" stroke="#334155" stroke-width="1.8"/>
      <polyline points="374,202 374,226 248,226" fill="none" stroke="#334155" stroke-width="1.8"/>
      <circle cx="240" cy="226" r="7" fill="#ffffff" stroke="#334155" stroke-width="2"/>
      <line x1="240" y1="233" x2="240" y2="248" stroke="#334155" stroke-width="1.8"/>
    `);
  }

  function renderHk221Q39Flowchart() {
    return svgWrap(360, 316, `
      <defs>
        <marker id="arr39" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L9,5 L0,9 z" fill="#334155"/>
        </marker>
      </defs>
      <!-- Start -->
      <ellipse cx="176" cy="22" rx="46" ry="16" fill="rgba(2,132,199,0.12)" stroke="#0284c7" stroke-width="2"/>
      <text x="176" y="26" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#0369a1">Start</text>

      <!-- Edge 1 -->
      <line x1="176" y1="38" x2="176" y2="66" stroke="#334155" stroke-width="1.8" marker-end="url(#arr39)"/>
      <circle cx="176" cy="50" r="4" fill="#0f172a"/>
      <circle cx="196" cy="52" r="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
      <text x="196" y="56" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#0369a1">1</text>

      <!-- exp1 -->
      <rect x="128" y="68" width="96" height="30" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
      <text x="176" y="87" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#0f172a">exp1</text>

      <!-- Edge 2 -->
      <line x1="176" y1="98" x2="176" y2="122" stroke="#334155" stroke-width="1.8" marker-end="url(#arr39)"/>
      <circle cx="196" cy="110" r="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
      <text x="196" y="114" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#0369a1">2</text>

      <!-- exp2 diamond -->
      <polygon points="176,124 234,148 176,172 118,148" fill="rgba(245,158,11,0.16)" stroke="#d97706" stroke-width="2"/>
      <text x="176" y="152" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="800" fill="#92400e">exp2</text>

      <!-- Edge 3 (True) -->
      <line x1="176" y1="172" x2="176" y2="196" stroke="#059669" stroke-width="1.8" marker-end="url(#arr39)"/>
      <text x="148" y="185" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="800" fill="#059669">True</text>
      <circle cx="196" cy="184" r="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
      <text x="196" y="188" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#0369a1">3</text>

      <!-- stmt -->
      <rect x="128" y="198" width="96" height="28" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
      <text x="176" y="216" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#0f172a">stmt</text>

      <!-- Edge 4 -->
      <line x1="176" y1="226" x2="176" y2="246" stroke="#334155" stroke-width="1.8" marker-end="url(#arr39)"/>
      <circle cx="196" cy="236" r="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
      <text x="196" y="240" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#0369a1">4</text>

      <!-- exp3 -->
      <rect x="128" y="248" width="96" height="28" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
      <text x="176" y="266" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#0f172a">exp3</text>

      <!-- Edge 5 (buggy back-edge to connector on edge 1) -->
      <polyline points="176,276 176,292 64,292 64,50 170,50" fill="none" stroke="#e11d48" stroke-width="2" marker-end="url(#arr39)"/>
      <circle cx="84" cy="148" r="10" fill="#ffffff" stroke="#e11d48" stroke-width="1.8"/>
      <text x="84" y="152" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#be123c">5</text>

      <!-- Edge 6 (False -> End) -->
      <polyline points="234,148 286,148 286,274" fill="none" stroke="#334155" stroke-width="1.8" marker-end="url(#arr39)"/>
      <text x="262" y="140" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="11" font-weight="800" fill="#e11d48">False</text>
      <circle cx="306" cy="222" r="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
      <text x="306" y="226" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#0369a1">6</text>

      <!-- End -->
      <ellipse cx="286" cy="292" rx="44" ry="16" fill="rgba(16,185,129,0.14)" stroke="#059669" stroke-width="2"/>
      <text x="286" y="296" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" font-weight="800" fill="#047857">End</text>
    `);
  }

  function get(spec) {
    if (!spec) return '';
    if (typeof spec === 'string') {
      switch (spec) {
        case 'von_neumann_arch': return renderVonNeumann();
        case 'memory_hierarchy': return renderMemoryHierarchy();
        case 'sql_pipeline': return renderSqlPipeline();
        case 'keys_venn': return renderKeysVenn();
        case 'gradient_descent': return renderGradientDescent();
        case 'overfitting_curve': return renderOverfittingCurve();
        case 'llm_pipeline': return renderLlmPipeline();
        case 'cia_triad': return renderCiaTriad();
        case 'yolo_timing': return renderYoloTiming();
        case 'call_stack': return renderCallStack();
        case 'hk221_q10_flowchart': return renderHk221Q10Flowchart();
        case 'hk221_q39_flowchart': return renderHk221Q39Flowchart();
        default: return '';
      }
    }
    if (typeof spec === 'object' && spec.type === 'yolo_line') {
      return renderYoloLine(spec.eyes);
    }
    return '';
  }

  global.CS_SVG = { get };
})(window);
