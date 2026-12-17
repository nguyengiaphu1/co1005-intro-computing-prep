/* ==========================================================================
   CO1005 Introduction to Computing (HK261) — Question Bank Part 2 (IDs 61–120)
   Topic 3: Von Neumann Architecture & Memory (30 questions, incl. Q07–Q09)
   Topic 4: Databases & SQL (30 questions, incl. Q10–Q12)
   ========================================================================== */
(function (global) {
  'use strict';

  global.CS_QUESTIONS_P2 = [
    // ==================== TOPIC 3: VON NEUMANN ARCHITECTURE (IDs 61–90) ====================
    {
      id: 61, cat: 3, bloom: 'Apply', source: 'Final Review HK261 — Q07', isRevision: true, isTrap: true, trapTier: 'S', trapId: 'T18',
      hint: 'Each address bit doubles the number of cells.',
      stem: 'A memory uses 12-bit addresses and each cell holds one byte. How many cells can it address?',
      options: ['4096', '12', '144', '2048'],
      answer: 0,
      exp: {
        core: 'Với k bit địa chỉ, bộ nhớ định địa chỉ được tối đa 2^k ô khác nhau. Với k = 12: 2¹² = 4096 ô nhớ (với 1 byte/ô, dung lượng là 4096 bytes = 4 KB).',
        tip: 'Mỗi bit địa chỉ thêm vào nhân đôi số ô: 2¹⁰ = 1024, 2¹¹ = 2048, 2¹² = 4096!',
        distractors: 'D (2048) là 2¹¹; C (144) là 12² (bẫy nhầm lũy thừa); B (12) chỉ là số bit.'
      }
    },
    {
      id: 62, cat: 3, bloom: 'Apply', source: 'Final Review HK261 — Q08', isRevision: true, isTrap: true, trapTier: 'S', trapId: 'T17',
      codeLang: 'Toy ASM',
      code: 'ADD   30\nADD   30\nSTORE 31',
      hint: 'Keep one column for R and one for each memory cell.',
      stem: 'In the toy machine, ADD X does R ← R + M[X] and STORE X does M[X] ← R. Initially R = 6, M[30] = 4 and M[31] = 0. What are R and M[31] after the three instructions?',
      options: ['R = 10, M[31] = 10', 'R = 14, M[31] = 14', 'R = 4, M[31] = 4', 'R = 14, M[31] = 0'],
      answer: 1,
      exp: {
        core: 'ADD 30 lần 1: R = 6 + 4 = 10 (đọc M[30] KHÔNG làm thay đổi M[30], M[30] vẫn là 4). ADD 30 lần 2: R = 10 + 4 = 14. STORE 31 sao chép R vào M[31] ⇒ M[31] = 14 và R vẫn giữ nguyên 14!',
        tip: 'Đọc bộ nhớ không phá hủy dữ liệu; STORE chỉ sao chép R sang M[đích], không xóa R!',
        distractors: 'A tưởng ADD 30 lần đầu xóa M[30] về 0; D quên hiệu lực của lệnh STORE 31.',
        trace: [['Lệnh', 'R', 'M[30]', 'M[31]'], ['Ban đầu', '6', '4', '0'], ['ADD 30', '10', '4', '0'], ['ADD 30', '14', '4', '0'], ['STORE 31', '14', '4', '14']]
      }
    },
    {
      id: 63, cat: 3, bloom: 'Understand', source: 'Final Review HK261 — Q09', isRevision: true, isTrap: true, trapTier: 'S', trapId: 'T16',
      diagram: 'von_neumann_arch',
      hint: 'Track the PC through the fetch phase and then the execute phase.',
      stem: 'Each instruction fills one memory cell. The instruction at address 100 is JUMP 40. From which address does the CPU fetch the next instruction?',
      options: ['41', '100', '101', '40'],
      answer: 3,
      exp: {
        core: 'Trong pha Fetch, CPU nạp lệnh ở 100 vào IR và tăng PC từ 100 lên 101. Tuy nhiên, trong pha Execute, lệnh JUMP 40 GHI ĐÈ trực tiếp PC = 40. Do đó ở chu kỳ kế tiếp, CPU đọc PC và nạp lệnh tại ĐÚNG địa chỉ 40!',
        tip: 'JUMP X ghi đè PC ← X trong pha Execute, nên lệnh tiếp theo luôn lấy tại X (không phải X+1 hay 101)!',
        distractors: 'C (101) là giá trị PC nếu KHÔNG có lệnh JUMP; A (41) cộng thừa 1 sau khi nhảy.'
      }
    },
    {
      id: 64, cat: 3, bloom: 'Apply', source: 'Ch7 Von Neumann — Four Subsystems', isRevision: false, isTrap: false, trapTier: null, trapId: 'T21',
      diagram: 'von_neumann_arch',
      stem: 'Which four subsystems make up the classic Von Neumann computer model, and which two combine to form the CPU?',
      options: [
        'Memory, Input/Output, ALU, and Control Unit; ALU + Control Unit = CPU.',
        'Hard disk, Monitor, Keyboard, and Mouse; Hard disk + Monitor = CPU.',
        'Cache, RAM, ROM, and GPU; Cache + RAM = CPU.',
        'Compiler, Assembler, Linker, and Loader; Compiler + Assembler = CPU.'
      ],
      answer: 0,
      exp: {
        core: 'Slide 22: Mô hình Von Neumann gồm 4 hệ thống con: Memory (bộ nhớ), Input/Output (vào/ra), ALU (đơn vị số học-logic) và Control Unit (đơn vị điều khiển). Trong đó ALU + Control Unit tạo nên CPU.',
        tip: '4 khối Von Neumann: Memory + I/O + (ALU + CU = CPU).',
        distractors: 'B, C, D nhầm với thiết bị ngoại vi, phân cấp bộ nhớ hoặc chuỗi biên dịch.'
      }
    },
    {
      id: 65, cat: 3, bloom: 'Apply', source: 'Ch7 Von Neumann — Stored Program Concept', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T21',
      stem: 'Why did stored-program computers eliminate the need to physically rewire the machine (unlike ENIAC) when switching to a different program?',
      options: [
        'Because instructions and data are both stored in main memory as binary numbers, so loading another program only replaces memory contents.',
        'Because stored-program machines run C++ directly in hardware without binary instructions.',
        'Because instructions are permanently burned into the ALU.',
        'Because programs are stored exclusively on the keyboard controller.'
      ],
      answer: 0,
      exp: {
        core: 'Nguyên lý chương trình lưu trữ (Stored-program concept): cả lệnh (instructions) và dữ liệu (data) đều được biểu diễn dưới dạng số nhị phân trong CÙNG bộ nhớ chính → chạy chương trình mới chỉ cần nạp chuỗi nhị phân khác vào RAM, không cần cắm lại dây vật lý!',
        tip: 'Stored program = Instructions + Data cùng ở trong Memory dưới dạng nhị phân.',
        distractors: 'B, C, D đều sai bản chất phần cứng Von Neumann.'
      }
    },
    {
      id: 66, cat: 3, bloom: 'Understand', source: 'Ch7 Von Neumann — Von Neumann Bottleneck', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T21',
      stem: 'What causes the "Von Neumann bottleneck"?',
      options: [
        'The CPU has too few instructions in its ISA.',
        'CPU and main memory share a single communication path for both instructions and data, leaving a fast CPU waiting for memory transfers.',
        'The keyboard sends characters faster than the CPU can process them.',
        'The operating system deletes cache entries after every instruction.'
      ],
      answer: 1,
      exp: {
        core: 'CPU và bộ nhớ chính dùng chung một đường bus duy nhất để vừa tải lệnh vừa tải dữ liệu. Vì CPU xử lý nhanh hơn nhiều so với băng thông đường truyền và độ trễ RAM, CPU thường xuyên phải chờ dữ liệu (Von Neumann bottleneck).',
        tip: 'CPU nhanh + Memory chậm + Chung 1 đường truyền = Von Neumann Bottleneck. (Cache ra đời để giảm nhẹ nút cổ chai này!)',
        distractors: 'A, C, D không phải nguyên nhân của nút cổ chai Von Neumann.'
      }
    },
    {
      id: 67, cat: 3, bloom: 'Understand', source: 'Ch7 Von Neumann — MAR vs MDR Trap', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T19',
      stem: 'To read a value stored at memory address 250, what does the CPU place into MAR and where does the returned memory value arrive?',
      options: [
        'CPU puts 250 in MDR and receives the value in MAR.',
        'CPU puts 250 in MAR and receives the value in MDR.',
        'CPU puts 250 in IR and receives the value in PC.',
        'CPU puts the value in PC and receives 250 in ALU.'
      ],
      answer: 1,
      exp: {
        core: 'Slide 23: Để đọc bộ nhớ, CPU đặt ĐỊA CHỈ (250) vào MAR (Memory Address Register) và nhận DỮ LIỆU trả về trong MDR (Memory Data Register).',
        tip: 'Nhớ ký tự giữa: M[A]R = Address (địa chỉ); M[D]R = Data (dữ liệu)!',
        distractors: 'A đảo ngược hai thanh ghi MAR và MDR — bẫy rất hay ra thi!'
      }
    },
    {
      id: 68, cat: 3, bloom: 'Understand', source: 'Ch7 Von Neumann — PC vs IR Trap', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T19',
      stem: 'During the fetch–decode–execute cycle, which register holds the ADDRESS of the next instruction, and which register holds the CURRENT instruction being decoded?',
      options: [
        'IR holds the address of the next instruction; PC holds the current instruction.',
        'PC holds the address of the next instruction; IR holds the current instruction.',
        'MAR holds the current instruction; MDR holds the next address.',
        'R holds the current instruction; ALU holds the next address.'
      ],
      answer: 1,
      exp: {
        core: 'PC (Program Counter) chứa ĐỊA CHỈ của lệnh tiếp theo cần nạp. IR (Instruction Register) chứa BẢN THÂN LỆNH hiện tại vừa nạp từ bộ nhớ để Control Unit giải mã.',
        tip: 'PC = Address of NEXT instruction | IR = CURRENT instruction.',
        distractors: 'A tráo đổi vai trò PC và IR.'
      }
    },
    {
      id: 69, cat: 3, bloom: 'Apply', source: 'Ch7 Memory Arithmetic — Multi-byte Cell Trap', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T18',
      stem: 'A computer uses 16-bit addresses, and each addressable memory cell stores 4 bytes (one 32-bit word). What is the total memory capacity in KB (1 KB = 1024 bytes)?',
      options: ['64 KB', '256 KB', '16 KB', '128 KB'],
      answer: 1,
      exp: {
        core: 'Số ô nhớ = 2¹⁶ = 65,536 ô = 64K ô. Vì MỖI Ô chứa 4 bytes nên tổng dung lượng = 64K × 4 bytes = 256 KB!',
        tip: 'Đọc thật kỹ đơn vị của mỗi ô (1 byte/cell hay 2, 4 bytes/cell)! Tổng Bytes = 2^k × (bytes/cell).',
        distractors: 'A (64 KB) là bẫy quên nhân với 4 bytes/ô!'
      }
    },
    {
      id: 70, cat: 3, bloom: 'Apply', source: 'Ch7 Memory Arithmetic — Adding Address Bits', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T18',
      stem: 'A system upgrades its address bus from 20 bits to 22 bits (keeping 1 byte per cell). How does its maximum addressable memory change?',
      options: [
        'It increases from 1 MB to 1 MB + 2 bytes.',
        'It doubles from 1 MB to 2 MB.',
        'It quadruples (×4) from 1 MB to 4 MB.',
        'It increases from 20 MB to 22 MB.'
      ],
      answer: 2,
      exp: {
        core: '2²⁰ bytes = 1 MB. Mỗi bit địa chỉ thêm vào NHÂN ĐÔI số ô nhớ → thêm 2 bit địa chỉ (20 → 22) nhân bộ nhớ lên 2² = 4 lần ⇒ 4 MB!',
        tip: 'Thêm Δk bit địa chỉ → dung lượng tăng theo hệ số 2^(Δk) (thêm 1 bit = ×2, thêm 2 bit = ×4, thêm 3 bit = ×8).',
        distractors: 'B chỉ nhân đôi (tương ứng tăng 1 bit); A nhầm tăng cộng tuyến tính.'
      }
    },
    {
      id: 71, cat: 3, bloom: 'Apply', source: 'Ch7 Memory Arithmetic — Reverse Address Bits', isRevision: false, isTrap: false, trapTier: null, trapId: 'T18',
      stem: 'What is the minimum number of address bits needed to uniquely address 8 MB of byte-addressable memory (1 MB = 2²⁰ bytes)?',
      options: ['20 bits', '23 bits', '24 bits', '28 bits'],
      answer: 1,
      exp: {
        core: '8 MB = 8 × 2²⁰ bytes = 2³ × 2²⁰ = 2²³ bytes. Do đó cần tối thiểu 23 bit địa chỉ.',
        tip: 'Tách hệ số thành lũy thừa của 2 rồi cộng số mũ: 8 = 2³, MB = 2²⁰ ⇒ 3 + 20 = 23 bits.',
        distractors: 'D (28) cộng nhầm 20 + 8 thay vì 20 + log₂(8).'
      }
    },
    {
      id: 72, cat: 3, bloom: 'Understand', source: 'Ch7 Memory Hierarchy — Speed & Size Order', isRevision: false, isTrap: false, trapTier: null, trapId: 'T20',
      diagram: 'memory_hierarchy',
      stem: 'Which list orders the memory hierarchy correctly from FASTEST & SMALLEST to SLOWEST & LARGEST?',
      options: [
        'Disk → RAM → Cache → Registers',
        'Registers → Cache → Main Memory (RAM) → Disk',
        'Cache → Registers → RAM → Disk',
        'Registers → RAM → Cache → Disk'
      ],
      answer: 1,
      exp: {
        core: 'Slide 23: Phân cấp từ nhanh nhất/nhỏ nhất xuống chậm nhất/lớn nhất là: Registers → Cache → Main Memory (RAM, ~50 ns) → Disk (~10 ms).',
        tip: 'Càng gần lõi ALU của CPU thì càng nhanh, đắt và dung lượng càng nhỏ.',
        distractors: 'C đảo Cache lên trước Registers; D đảo RAM lên trước Cache.'
      }
    },
    {
      id: 73, cat: 3, bloom: 'Apply', source: 'Ch7 Cache — Temporal vs Spatial Locality Trap', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T20',
      codeLang: 'C++17',
      code: 'int sum = 0;\nfor (int i = 0; i < 1000; i++) {\n  sum += a[i];\n}',
      stem: 'In this loop, accessing a[0], a[1], a[2], ... in contiguous memory illustrates ______ locality, while repeatedly accessing the variable sum illustrates ______ locality.',
      options: [
        'temporal ; spatial',
        'spatial ; temporal',
        'virtual ; physical',
        'sequential ; random'
      ],
      answer: 1,
      exp: {
        core: 'Duyệt các phần tử nằm sát nhau trong bộ nhớ (a[0], a[1], a[2]...) là tính cục bộ KHÔNG GIAN (spatial locality — nearby addresses used soon). Truy cập lặp đi lặp lại chính biến sum ở cùng một địa chỉ là tính cục bộ THỜI GIAN (temporal locality — same data used again soon).',
        tip: 'Nearby addresses = Spatial (không gian). Same address again soon = Temporal (thời gian).',
        distractors: 'A đảo ngược hai khái niệm Temporal và Spatial!'
      }
    },
    {
      id: 74, cat: 3, bloom: 'Apply', source: 'Ch7 Memory Latency — RAM vs HDD Scale', isRevision: false, isTrap: false, trapTier: null, trapId: 'T20',
      stem: 'Using the course slide figures (RAM ≈ 50 ns, hard disk ≈ 10 ms), roughly how many times slower is a hard disk access than a RAM access?',
      options: ['20 times slower', '200 times slower', '200,000 times slower', '5 times slower'],
      answer: 2,
      exp: {
        core: '10 ms = 10 × 10⁻³ s = 10,000,000 ns. Chia cho 50 ns: 10,000,000 / 50 = 200,000 lần! Chênh lệch cực lớn này giải thích vì sao hệ thống phải giữ dữ liệu đang dùng trên RAM và Cache.',
        tip: '1 ms = 1,000,000 ns (10⁶ ns). Đừng quên đổi đơn vị ms sang ns trước khi chia!',
        distractors: 'B (200 lần) quên chênh lệch giữa milli (10⁻³) và nano (10⁻⁹).'
      }
    },
    {
      id: 75, cat: 3, bloom: 'Apply', source: 'Ch8 ISA & Assembly — Translation of A = B + C', isRevision: false, isTrap: false, trapTier: null, trapId: 'T22',
      codeLang: 'Toy ASM',
      code: 'LOAD  B\nADD   C\nSTORE A',
      stem: 'On the one-register toy machine (LOAD X: R←M[X], ADD X: R←R+M[X], STORE X: M[X]←R), what high-level C++ statement does this three-instruction sequence implement?',
      options: ['B = A + C;', 'A = B + C;', 'C = A + B;', 'A = B + B;'],
      answer: 1,
      exp: {
        core: 'LOAD B nạp M[B] vào R; ADD C cộng M[C] vào R (R = B + C); STORE A ghi R vào M[A] ⇒ A = B + C;.',
        tip: 'Đọc từ trên xuống: đích gán nằm ở lệnh STORE cuối cùng!',
        distractors: 'A và C nhầm vị trí toán hạng đích STORE A.'
      }
    },
    {
      id: 76, cat: 3, bloom: 'Apply', source: 'Ch8 Toy Machine — LOAD overwrites R', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T17',
      codeLang: 'Toy ASM',
      code: 'LOAD  10\nADD   11\nLOAD  12\nSTORE 13',
      stem: 'Initially R = 99, M[10] = 5, M[11] = 7, M[12] = 2, M[13] = 0. What is M[13] after executing all four instructions?',
      options: ['14', '12', '2', '113'],
      answer: 2,
      exp: {
        core: 'LOAD 10 → R = 5. ADD 11 → R = 12. Nhưng dòng 3 là LOAD 12 (KHÔNG PHẢI ADD 12!) nên nó GHI ĐÈ hoàn toàn thanh ghi R = M[12] = 2! Cuối cùng STORE 13 ghi 2 vào M[13].',
        tip: 'Phân biệt cực kỹ LOAD X (ghi đè R ← M[X]) với ADD X (cộng dồn R ← R + M[X])!',
        distractors: 'A (14 = 5+7+2) đọc nhầm LOAD 12 thành ADD 12!'
      }
    },
    {
      id: 77, cat: 3, bloom: 'Apply', source: 'Ch8 ISA — Portability of C++ vs Assembly', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T22',
      stem: 'Why can the same C++ source file run on both an x86 laptop and an ARM phone, whereas an x86 assembly program cannot run natively on ARM?',
      options: [
        'Because assembly is encrypted by Intel, while C++ is open source.',
        'Because assembly is tied to one processor family\'s ISA, whereas a compiler can translate the same C++ source into machine code for different target ISAs.',
        'Because ARM processors execute C++ source text directly without compiling.',
        'Because x86 and ARM share the exact same machine instruction encodings.'
      ],
      answer: 1,
      exp: {
        core: 'Slide 24: Assembly là dạng dễ đọc của mã máy thuộc ĐÚNG MỘT ISA cụ thể (gắn chặt với họ vi xử lý đó). Trình biên dịch (Compiler) có thể dịch cùng một tệp nguồn C++ sang mã máy x86 hoặc ARM tùy mục tiêu.',
        tip: 'High-level (C++) → Portable qua Compiler. Assembly/Machine code → Gắn chặt 1 ISA.',
        distractors: 'C và D sai bản chất ISA và quá trình biên dịch.'
      }
    },
    {
      id: 78, cat: 3, bloom: 'Understand', source: 'Ch8 ISA — RISC vs CISC', isRevision: false, isTrap: false, trapTier: null, trapId: 'T22',
      stem: 'Which statement accurately contrasts RISC and CISC instruction set architectures?',
      options: [
        'RISC has few, simple instructions; CISC has many, complex instructions.',
        'RISC has many complex variable-length instructions; CISC has only 4 instructions.',
        'RISC cannot use registers; CISC uses only registers.',
        'RISC is a programming language like C++, whereas CISC is a database model.'
      ],
      answer: 0,
      exp: {
        core: 'Slide 24: RISC (Reduced Instruction Set Computer) thiết kế ít lệnh và đơn giản (vd: ARM, RISC-V); CISC (Complex Instruction Set Computer) có nhiều lệnh phức tạp (vd: x86).',
        tip: 'RISC = Reduced (ít, đơn giản); CISC = Complex (nhiều, phức tạp).',
        distractors: 'B đảo ngược hoàn toàn hai khái niệm.'
      }
    },
    {
      id: 79, cat: 3, bloom: 'Apply', source: 'Ch8 Build Pipeline — Compiler vs Assembler', isRevision: false, isTrap: false, trapTier: null, trapId: 'T22',
      stem: 'What is the specific role of an assembler in the translation pipeline?',
      options: [
        'It translates C++ directly into SQL queries.',
        'It translates human-readable assembly mnemonics (like LOAD, ADD) into binary machine instructions for that ISA.',
        'It checks foreign-key integrity in memory.',
        'It executes machine instructions faster than the ALU.'
      ],
      answer: 1,
      exp: {
        core: 'Assembler dịch mã hợp ngữ (Assembly dạng ký hiệu gợi nhớ như LOAD, ADD, STORE) sang mã máy nhị phân (machine code) tương ứng gần như 1-1 cho ISA đó.',
        tip: 'Compiler: C++ → Assembly/Machine code. Assembler: Assembly → Binary machine code.',
        distractors: 'A, C, D không phải chức năng của assembler.'
      }
    },
    {
      id: 80, cat: 3, bloom: 'Understand', source: 'Ch8 Control Flow in Assembly — Loops & Branches', isRevision: false, isTrap: false, trapTier: null, trapId: 'T16',
      stem: 'How does a Von Neumann CPU implement high-level constructs such as if/else statements and while loops at the machine level?',
      options: [
        'By storing C++ keywords directly in the instruction register.',
        'By using compare instructions (setting flags) together with conditional and unconditional jump instructions that modify the PC.',
        'By adding a separate ALU for every loop iteration.',
        'By disabling main memory while inside a loop.'
      ],
      answer: 1,
      exp: {
        core: 'Ở mức máy, cả rẽ nhánh (if/else) và vòng lặp (while/for) đều được biên dịch thành các lệnh so sánh (COMPARE đặt cờ) kết hợp lệnh nhảy có điều kiện / không điều kiện (JUMP thay đổi PC về đầu vòng lặp hoặc bỏ qua nhánh)!',
        tip: 'Mọi cấu trúc điều khiển cấp cao xuống tới máy đều chỉ là Compare + Jump (thay đổi PC)!',
        distractors: 'A, C, D đều vô lý về kiến trúc phần cứng.'
      }
    },
    {
      id: 81, cat: 3, bloom: 'Remember', source: 'Ch7 Instruction Cycle — Correct Order', isRevision: false, isTrap: false, trapTier: null, trapId: 'T16',
      stem: 'What is the exact repeating three-step cycle executed by the CPU in a Von Neumann machine?',
      options: [
        'Decode → Fetch → Store',
        'Fetch → Decode → Execute',
        'Compile → Execute → Fetch',
        'Input → Cache → Output'
      ],
      answer: 1,
      exp: {
        core: 'CPU lặp vô tận chu trình 3 bước: Fetch (nạp lệnh từ địa chỉ trong PC vào IR và tăng PC) → Decode (CU giải mã lệnh trong IR) → Execute (ALU/CU thực thi lệnh).',
        tip: 'Nhớ bộ 3 kinh điển: F-D-E (Fetch → Decode → Execute).',
        distractors: 'A đảo ngược thứ tự Fetch và Decode.'
      }
    },
    {
      id: 82, cat: 3, bloom: 'Apply', source: 'Ch7 Toy Machine — PC Trace without Jump', isRevision: false, isTrap: false, trapTier: null, trapId: 'T16',
      stem: 'Each instruction occupies 1 memory cell. Initially PC = 50, where M[50] is LOAD 200 and M[51] is ADD 201. After the CPU completes executing the instruction at 50, what is the value of PC?',
      options: ['50', '51', '200', '201'],
      answer: 1,
      exp: {
        core: 'LOAD 200 không phải là lệnh nhảy (JUMP), nên nó không ghi đè PC. Trong pha Fetch của lệnh tại 50, PC đã tự động tăng lên 51 để trỏ tới lệnh tiếp theo (ADD 201).',
        tip: 'Địa chỉ dữ liệu (200) đi vào MAR, KHÔNG đi vào PC! Chỉ lệnh JUMP mới đổi PC sang toán hạng của nó.',
        distractors: 'C (200) là bẫy nhầm giữa địa chỉ dữ liệu (MAR) và địa chỉ lệnh kế tiếp (PC)!'
      }
    },
    {
      id: 83, cat: 3, bloom: 'Apply', source: 'Ch7 Binary Units — Bits vs Bytes Trap', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T18',
      stem: 'How many BITS are stored in 2 KB of memory (using 1 KB = 1024 bytes and 1 byte = 8 bits)?',
      options: ['2048 bits', '16,384 bits', '8192 bits', '16,000 bits'],
      answer: 1,
      exp: {
        core: '2 KB = 2 × 1024 = 2048 bytes. Vì 1 byte = 8 bits ⇒ 2048 × 8 = 16,384 bits.',
        tip: 'Đọc thật kỹ đề hỏi BYTES hay BITS (B hoa = Byte, b thường / bits = bit; 1 Byte = 8 bits)!',
        distractors: 'A (2048) mới là số BYTES, quên nhân 8 để ra BITS!'
      }
    },
    {
      id: 84, cat: 3, bloom: 'Understand', source: 'Ch7 Von Neumann — Same ISA, Different Microarchitecture', isRevision: false, isTrap: false, trapTier: null, trapId: 'T22',
      stem: 'Both Intel and AMD manufacture CPUs that run the same compiled x86 executable programs even though their internal transistor circuits differ. What makes this possible?',
      options: [
        'They implement the same Instruction Set Architecture (ISA).',
        'They use the exact same C++ compiler inside the ALU.',
        'They store all programs in the cloud instead of RAM.',
        'They disable the Control Unit when running external software.'
      ],
      answer: 0,
      exp: {
        core: 'ISA là bản hợp đồng/giao diện giữa phần cứng và phần mềm (tập lệnh mà bộ xử lý hiểu). Hai hãng có thể thiết kế mạch bên trong khác nhau hoàn toàn, nhưng chỉ cần cùng triển khai 1 ISA (x86) thì chạy được cùng tệp mã máy.',
        tip: 'ISA = cầu nối chuẩn hóa giữa phần mềm (compiler) và phần cứng (CPU).',
        distractors: 'B, C, D đều sai kiến trúc máy tính.'
      }
    },
    {
      id: 85, cat: 3, bloom: 'Apply', source: 'Ch7 Memory — Address vs Content Trap', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T17',
      codeLang: 'Toy ASM',
      code: 'LOAD  20\nADD   21\nSTORE 20',
      stem: 'Initially M[20] = 5 and M[21] = 9. After executing the code above, what are M[20] and M[21]?',
      options: ['M[20] = 41, M[21] = 9', 'M[20] = 14, M[21] = 9', 'M[20] = 14, M[21] = 0', 'M[20] = 5, M[21] = 14'],
      answer: 1,
      exp: {
        core: 'Con số 20 và 21 trong LOAD 20 / ADD 21 là ĐỊA CHỈ ô nhớ, KHÔNG phải giá trị cộng vào! LOAD 20 nạp M[20] = 5 vào R; ADD 21 cộng M[21] = 9 → R = 14; STORE 20 ghi 14 vào M[20]. M[21] không đổi vẫn là 9.',
        tip: 'Phân biệt ĐỊA CHỈ (20, 21) với NỘI DUNG ô nhớ (M[20]=5, M[21]=9)!',
        distractors: 'A (41 = 20 + 21) mắc bẫy cộng thẳng hai địa chỉ thay vì nội dung ô nhớ!'
      }
    },
    {
      id: 86, cat: 3, bloom: 'Understand', source: 'Ch7 ALU vs Control Unit Role', isRevision: false, isTrap: false, trapTier: null, trapId: 'T19',
      stem: 'Inside the CPU, which unit performs arithmetic and logical comparisons, and which unit fetches and decodes instructions to orchestrate the other components?',
      options: [
        'Control Unit performs arithmetic; ALU fetches instructions.',
        'ALU performs arithmetic and comparisons; Control Unit fetches, decodes, and directs signals.',
        'MDR performs arithmetic; MAR decodes instructions.',
        'Cache performs arithmetic; Disk decodes instructions.'
      ],
      answer: 1,
      exp: {
        core: 'ALU (Arithmetic Logic Unit) thực hiện các phép tính số học (+, −...) và logic/so sánh. Control Unit (CU) điều phối chu trình Fetch–Decode–Execute và phát tín hiệu điều khiển toàn máy.',
        tip: 'ALU = tính toán & so sánh | CU = nhạc trưởng điều phối lệnh.',
        distractors: 'A đảo ngược chức năng hai bộ phận của CPU.'
      }
    },
    {
      id: 87, cat: 3, bloom: 'Apply', source: 'Ch7 Toy Machine — Loop Execution Trace', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T16',
      codeLang: 'Toy ASM',
      code: 'Addr 10: LOAD  50\nAddr 11: ADD   51\nAddr 12: STORE 50\nAddr 13: JUMP  10',
      stem: 'Initially M[50] = 1 and M[51] = 3. The CPU starts at PC = 10 and executes exactly 7 instructions in total (counting JUMP as 1 instruction). What is M[50]?',
      options: ['4', '7', '10', '1'],
      answer: 1,
      exp: {
        core: 'Lần vết từng lệnh (1..7): (1) Addr 10 LOAD 50 → R=1; (2) Addr 11 ADD 51 → R=4; (3) Addr 12 STORE 50 → M[50]=4; (4) Addr 13 JUMP 10 → PC=10; (5) Addr 10 LOAD 50 → R=4; (6) Addr 11 ADD 51 → R=7; (7) Addr 12 STORE 50 → M[50]=7!',
        tip: 'Đếm chính xác số lệnh đã thực thi (mỗi vòng 4 lệnh gồm cả JUMP → 7 lệnh = 1 vòng trọn vẹn + 3 lệnh đầu vòng 2)!',
        distractors: 'A (4) chỉ tính 1 vòng; C (10) tính nhầm thành 3 lần cộng.',
        trace: [['Bước', 'PC chạy', 'Lệnh', 'R', 'M[50]'], ['1–3', '10→12', 'LOAD/ADD/STORE', '4', '4'], ['4', '13', 'JUMP 10', '4', '4'], ['5–7', '10→12', 'LOAD/ADD/STORE', '7', '7']]
      }
    },
    {
      id: 88, cat: 3, bloom: 'Understand', source: 'Ch7 Cache — Why Small Cache Helps So Much', isRevision: false, isTrap: false, trapTier: null, trapId: 'T20',
      stem: 'A CPU cache is thousands of times smaller than RAM. Why does it still achieve very high hit rates on real programs?',
      options: [
        'Because programs exhibit temporal and spatial locality, repeatedly accessing a small active working set of addresses.',
        'Because the cache compresses the entire hard disk into a few kilobytes.',
        'Because programs always access RAM addresses in uniformly random order.',
        'Because caches double the number of address bits in MAR.'
      ],
      answer: 0,
      exp: {
        core: 'Chương trình thực tế không truy cập bộ nhớ ngẫu nhiên mà có tính cục bộ rất mạnh (temporal: dùng lại biến cũ; spatial: duyệt mảng/lệnh kế tiếp nhau), nên phần lớn truy cập rơi trúng dữ liệu đã nằm sẵn trong cache nhỏ nhưng siêu nhanh.',
        tip: 'Cache hoạt động hiệu quả nhờ 2 nguyên lý Locality (Temporal + Spatial).',
        distractors: 'Nếu truy cập hoàn toàn ngẫu nhiên (C), cache sẽ miss liên tục và mất tác dụng!'
      }
    },
    {
      id: 89, cat: 3, bloom: 'Remember', source: 'Ch8 Machine Instruction Structure', isRevision: false, isTrap: false, trapTier: null, trapId: 'T22',
      stem: 'What are the two main parts of a binary machine-language instruction?',
      options: [
        'A variable name and a semicolon',
        'An opcode (what operation to perform) and operand(s) (which data/registers/addresses to act on)',
        'A table name and a primary key',
        'A prompt and a token embedding'
      ],
      answer: 1,
      exp: {
        core: 'Mỗi lệnh máy nhị phân gồm 2 phần cốt lõi: Opcode (mã thao tác: LOAD, ADD, JUMP...) và Operand (toán hạng: địa chỉ ô nhớ, thanh ghi hoặc hằng số).',
        tip: 'Machine Instruction = [Opcode | Operand(s)].',
        distractors: 'A là cú pháp C++, C là SQL, D là LLM.'
      }
    },
    {
      id: 90, cat: 3, bloom: 'Apply', source: 'Ch7 Memory Units — Binary Prefix KiB/MiB', isRevision: false, isTrap: false, trapTier: null, trapId: 'T18',
      stem: 'In computer memory sizing (power-of-two convention used in CO1005), how many bytes are in 1 MB (1 MiB)?',
      options: ['1,000,000 bytes', '1,048,576 bytes (2²⁰)', '65,536 bytes (2¹⁶)', '1,024,000 bytes'],
      answer: 1,
      exp: {
        core: 'Slide 23: Bộ nhớ máy tính tính theo lũy thừa của 2: 1 KB = 1024 bytes = 2¹⁰, 1 MB = 1024 KB = 1024 × 1024 = 2²⁰ = 1,048,576 bytes.',
        tip: 'Đừng nhân 1000 × 1000! Trong kiến trúc bộ nhớ RAM: 1 MB = 1024 × 1024 = 2²⁰ = 1,048,576 bytes.',
        distractors: 'A là hệ thập phân (SI) dùng trên vỏ ổ cứng, không phải bộ nhớ đánh địa chỉ nhị phân.'
      }
    },

    // ==================== TOPIC 4: DATABASES & SQL (IDs 91–120) ====================
    {
      id: 91, cat: 4, bloom: 'Apply', source: 'Final Review HK261 — Q10', isRevision: true, isTrap: true, trapTier: 'S', trapId: 'T25',
      diagram: 'keys_venn',
      codeLang: 'SQL',
      code: "INSERT INTO Enrol (sid, cid)\nVALUES (7, 'CO9999');",
      hint: 'What must exist in the referenced table?',
      stem: 'Table Course holds the ids CO1005 and CO2003. Enrol.cid is a foreign key to Course.id. What happens to this statement?',
      options: [
        'It is stored, and cid is set to NULL.',
        'It is stored; foreign keys are checked only on DELETE.',
        'It is rejected: no Course row has id CO9999.',
        'A Course row CO9999 is created automatically.'
      ],
      answer: 2,
      exp: {
        core: 'Ràng buộc toàn vẹn tham chiếu (Referential Integrity) yêu cầu mọi giá trị khóa ngoại phải khớp với một khóa chính đang tồn tại ở bảng tham chiếu. Vì Course không có id CO9999 nên DBMS TỪ CHỐI (reject) lệnh INSERT.',
        tip: 'DBMS KHÔNG bao giờ tự tạo dòng bên bảng cha và cũng KHÔNG tự đổi giá trị sai thành NULL!',
        distractors: 'A, B, D đều là những ngộ nhận phổ biến về khóa ngoại.'
      }
    },
    {
      id: 92, cat: 4, bloom: 'Apply', source: 'Final Review HK261 — Q11', isRevision: true, isTrap: true, trapTier: 'S', trapId: 'T23',
      codeLang: 'SQL',
      code: 'SELECT COUNT(*), COUNT(email)\nFROM Student;',
      hint: 'Which of the two counts looks at the values?',
      stem: 'Table Student has 8 rows. The email column is NULL in 2 of them. What does this query return?',
      options: ['8 and 6', '8 and 8', '6 and 8', '6 and 6'],
      answer: 0,
      exp: {
        core: 'COUNT(*) đếm TẤT CẢ các dòng bất kể nội dung là gì ⇒ 8. COUNT(email) chỉ đếm những dòng mà cột email KHÁC NULL ⇒ 8 − 2 = 6.',
        tip: 'COUNT(*) = tổng số dòng | COUNT(col) = số giá trị khác NULL trong cột đó!',
        distractors: 'B nhầm COUNT(email) đếm cả NULL; C đảo ngược thứ tự cột; D nhầm COUNT(*) bỏ qua dòng có ô NULL.'
      }
    },
    {
      id: 93, cat: 4, bloom: 'Apply', source: 'Final Review HK261 — Q12', isRevision: true, isTrap: true, trapTier: 'S', trapId: 'T24',
      diagram: 'sql_pipeline',
      codeLang: 'SQL',
      code: 'SELECT customer, COUNT(*)\nFROM Orders\nGROUP BY customer\nHAVING COUNT(*) >= 2\nORDER BY customer;',
      hint: 'Group first, then filter the groups.',
      stem: 'Orders(customer) has 7 rows: An, Binh, An, Chi, Binh, An, Dung. What does the query return?',
      options: [
        'Four rows: An 3, Binh 2, Chi 1, Dung 1.',
        'Seven rows, one per order.',
        'Two rows: (An, 3) and (Binh, 2).',
        'One row: (An, 3).'
      ],
      answer: 2,
      exp: {
        core: 'GROUP BY customer gom thành 4 nhóm: An (3), Binh (2), Chi (1), Dung (1). HAVING COUNT(*) >= 2 giữ lại các nhóm có từ 2 đơn trở lên ⇒ An (3) và Binh (2). ORDER BY customer sắp theo bảng chữ cái: An trước Binh.',
        tip: 'Gom nhóm trước (GROUP BY) → lọc nhóm sau (HAVING) → sắp xếp cuối cùng (ORDER BY).',
        distractors: 'A quên điều kiện HAVING; D đọc nhầm >= 2 thành > 2!'
      }
    },
    {
      id: 94, cat: 4, bloom: 'Apply', source: 'Ch10 Databases — Superkey vs Candidate Key Trap', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T26',
      diagram: 'keys_venn',
      stem: 'In Room(Building, Number, Seats), many rooms share a Building and many share a Number, but no two rooms share the same (Building, Number) pair. What is {Building, Number, Seats}?',
      options: [
        'A candidate key, because it uniquely identifies every room.',
        'A superkey that is NOT a candidate key, because removing Seats still leaves a unique identifier {Building, Number}.',
        'A foreign key referencing Seats.',
        'Not a superkey because Seats can repeat across rooms.'
      ],
      answer: 1,
      exp: {
        core: 'Slide 31: {Building, Number} đã đủ định danh duy nhất mỗi phòng (Candidate Key tối tiểu). Khi thêm cột Seats vào thành {Building, Number, Seats}, nó vẫn định danh duy nhất nên là SUPERKEY, nhưng KHÔNG TỐI TIỂU (vì bỏ Seats đi vẫn duy nhất) ⇒ KHÔNG phải Candidate Key!',
        tip: 'Candidate Key = Superkey TỐI TIỂU (bỏ bất kỳ thuộc tính nào cũng mất tính duy nhất)!',
        distractors: 'A nhầm mọi superkey đều là candidate key; D hiểu sai (thêm cột lặp vào 1 superkey vẫn tạo ra superkey!).'
      }
    },
    {
      id: 95, cat: 4, bloom: 'Remember', source: 'Ch10 Databases — Primary Key NULL Rule', isRevision: false, isTrap: false, trapTier: null, trapId: 'T26',
      stem: 'Which property MUST hold for the Primary Key of a relational table (Entity Integrity)?',
      options: [
        'It may contain NULL values as long as they are unique.',
        'It must be unique across all rows and CANNOT be NULL.',
        'It must always consist of exactly one integer column.',
        'It must always be sorted alphabetically on disk.'
      ],
      answer: 1,
      exp: {
        core: 'Primary Key (khóa chính) là một candidate key được chọn để định danh từng dòng: giá trị phải duy nhất và KHÔNG ĐƯỢC PHÉP NULL (Entity Integrity). Khóa chính có thể gồm nhiều cột (composite key như {Building, Number}).',
        tip: 'Primary Key = Unique + NOT NULL (có thể 1 cột hoặc ghép nhiều cột).',
        distractors: 'C sai vì Primary Key có thể là khóa kết hợp nhiều cột hoặc kiểu chuỗi (như Course.id = \'CO1005\').'
      }
    },
    {
      id: 96, cat: 4, bloom: 'Analyze', source: 'Ch10 Databases — Aggregate Forbidden in WHERE', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T24',
      codeLang: 'SQL',
      code: 'SELECT Dno, AVG(Salary)\nFROM Employee\nWHERE COUNT(*) >= 2\nGROUP BY Dno;',
      stem: 'Why is this SQL query INVALID?',
      options: [
        'Because AVG(Salary) cannot appear in SELECT.',
        'Because WHERE filters individual rows BEFORE grouping, so aggregate functions like COUNT(*) cannot appear in WHERE (use HAVING instead).',
        'Because GROUP BY must always be followed by ORDER BY.',
        'Because COUNT(*) can only be used without GROUP BY.'
      ],
      answer: 1,
      exp: {
        core: 'Slide 33: WHERE lọc các dòng riêng lẻ TRƯỚC khi GROUP BY tạo nhóm, nên hàm tổng hợp (COUNT, AVG, SUM, MIN, MAX) KHÔNG được phép xuất hiện trong WHERE. Phải chuyển COUNT(*) >= 2 sang mệnh đề HAVING sau GROUP BY.',
        tip: 'Thấy COUNT/SUM/AVG/MIN/MAX nằm trong WHERE ⇒ LỖI NGAY LẬP TỨC! Phải đưa vào HAVING.',
        distractors: 'A, C, D đều là phát biểu sai về cú pháp SQL chuẩn.'
      }
    },
    {
      id: 97, cat: 4, bloom: 'Apply', source: 'Ch10 Databases — AVG with NULL Trap', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T23',
      codeLang: 'SQL',
      code: 'SELECT AVG(score) FROM Quiz;',
      stem: 'Table Quiz has 4 rows with score values: 10, 8, NULL, 6. What does SELECT AVG(score) FROM Quiz; return?',
      options: ['6', '8', 'NULL', '24'],
      answer: 1,
      exp: {
        core: 'Các hàm tổng hợp cột (AVG, SUM, MIN, MAX, COUNT(col)) đều BỎ QUA hoàn toàn các giá trị NULL! Do đó AVG(score) = (10 + 8 + 6) / 3 = 24 / 3 = 8 (KHÔNG phải 24 / 4 = 6!).',
        tip: 'Bẫy chí mạng: AVG(col) chia cho số dòng KHÁC NULL (ở đây là 3), KHÔNG chia cho COUNT(*) (4)!',
        distractors: 'A (6 = 24/4) mắc bẫy coi NULL bằng 0 và chia cho cả 4 dòng!'
      }
    },
    {
      id: 98, cat: 4, bloom: 'Apply', source: 'Ch10 Databases — BETWEEN Inclusive Trap', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T27',
      codeLang: 'SQL',
      code: 'SELECT Name FROM Student\nWHERE GPA BETWEEN 3.0 AND 3.6;',
      stem: 'Four students have GPAs: An (2.9), Binh (3.0), Chi (3.4), Dung (3.6). Which students are returned?',
      options: ['Only Chi', 'Binh and Chi', 'Binh, Chi, and Dung', 'An, Binh, Chi, and Dung'],
      answer: 2,
      exp: {
        core: 'Slide 32: BETWEEN a AND b BAO GỒM CẢ HAI ĐẦU MÚT (GPA >= 3.0 AND GPA <= 3.6). Do đó Binh (3.0), Chi (3.4) và Dung (3.6) đều được chọn.',
        tip: 'BETWEEN a AND b tương đương đoạn đóng [a, b]!',
        distractors: 'A bỏ sót cả 2 biên; B bỏ sót biên trên 3.6.'
      }
    },
    {
      id: 99, cat: 4, bloom: 'Apply', source: 'Ch10 Databases — WHERE Before GROUP BY Effect', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T24',
      codeLang: 'SQL',
      code: 'SELECT Dno, COUNT(*)\nFROM Employee\nWHERE Salary > 20000\nGROUP BY Dno\nHAVING COUNT(*) >= 2;',
      stem: 'Department 1 has salaries {15000, 25000, 30000}. Department 2 has salaries {10000, 12000, 25000}. Which department(s) appear in the output?',
      options: ['Both Dno 1 and Dno 2', 'Only Dno 1 (with count 2)', 'Only Dno 1 (with count 3)', 'Neither department'],
      answer: 1,
      exp: {
        core: 'Bước 1 (WHERE Salary > 20000): Dno 1 còn {25000, 30000} (2 dòng); Dno 2 còn {25000} (1 dòng). Bước 2 (GROUP BY + HAVING COUNT(*) >= 2): chỉ Dno 1 có count = 2 ≥ 2 nên được giữ lại; Dno 2 bị loại!',
        tip: 'Lọc WHERE trước rồi mới đếm từng nhóm cho HAVING!',
        distractors: 'A đếm nhóm trước khi lọc WHERE; C quên trừ dòng 15000 bị WHERE loại.'
      }
    },
    {
      id: 100, cat: 4, bloom: 'Understand', source: 'Ch10 Databases — ORDER BY Side Effect Trap', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T28',
      stem: 'After running SELECT Name, GPA FROM Student ORDER BY GPA DESC;, what happens to the stored Student table in the database?',
      options: [
        'Its rows are permanently reordered on disk from highest GPA to lowest.',
        'The stored table does not change; ORDER BY only sorts the returned query result.',
        'All rows with low GPA are deleted.',
        'An index on GPA is automatically created and saved.'
      ],
      answer: 1,
      exp: {
        core: 'Slide 32: "ORDER BY sorts the result only; the stored table does not change." Câu lệnh SELECT chỉ đọc và trình bày kết quả, không làm biến đổi bảng lưu trữ.',
        tip: 'Mọi mệnh đề trong SELECT (WHERE, GROUP BY, ORDER BY) đều KHÔNG làm thay đổi dữ liệu gốc trong bảng.',
        distractors: 'A là hiểu lầm phổ biến nhất về ORDER BY.'
      }
    },
    {
      id: 101, cat: 4, bloom: 'Understand', source: 'Ch10 Databases — Index Trade-off', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T29',
      stem: 'What are the main benefit and main trade-offs of creating a database index on a column?',
      options: [
        'Benefit: faster selective lookups without scanning the whole table. Trade-offs: extra storage space and slower INSERT/UPDATE/DELETE operations.',
        'Benefit: reduces disk usage by half. Trade-offs: prevents using SELECT WHERE on that column.',
        'Benefit: speeds up INSERT operations. Trade-offs: makes SELECT slower.',
        'Benefit: removes duplicate primary keys automatically. Trade-offs: no cost at all.'
      ],
      answer: 0,
      exp: {
        core: 'Slide 33: Index lưu các giá trị cột theo thứ tự đã sắp xếp kèm vị trí dòng, giúp tìm kiếm chọn lọc (selective search) nhanh mà không cần quét toàn bảng (full table scan). Tuy nhiên index tốn thêm bộ nhớ/đĩa và làm chậm thao tác chèn/cập nhật/xóa vì phải bảo trì cấu trúc chỉ mục.',
        tip: 'Index: Nhanh SELECT chọn lọc ↔ Tốn dung lượng + Chậm ghi (INSERT/UPDATE).',
        distractors: 'C đảo ngược hoàn toàn ưu và nhược điểm của index.'
      }
    },
    {
      id: 102, cat: 4, bloom: 'Apply', source: 'Ch10 Databases — Atomic Cell Rule (1NF)', isRevision: false, isTrap: false, trapTier: null, trapId: 'T26',
      stem: 'A student has two phone numbers. Which relational design obeys the rule that every cell in a relation holds a single atomic value?',
      options: [
        'Store "090111, 090222" inside one phone cell of the Student row.',
        'Create a separate StudentPhone(student_id, phone) table with one row per phone number linked by a foreign key.',
        'Duplicate the student\'s row in Student with the same Primary Key student_id.',
        'Discard the second phone number.'
      ],
      answer: 1,
      exp: {
        core: 'Slide 31 & Ch10: Mỗi ô (cell) của bảng quan hệ chỉ chứa 1 giá trị nguyên tử (atomic value), không chứa danh sách ngăn cách dấu phẩy, và cũng không thể lặp trùng Primary Key. Giải pháp chuẩn là tách bảng phụ liên kết bằng khóa ngoại.',
        tip: 'Giá trị đa trị (nhiều SĐT/email) → Tách bảng con nối bằng Foreign Key!',
        distractors: 'A vi phạm tính nguyên tử; C vi phạm tính duy nhất của Primary Key.'
      }
    },
    {
      id: 103, cat: 4, bloom: 'Apply', source: 'Ch10 Databases — LIKE Pattern Matching', isRevision: false, isTrap: false, trapTier: null, trapId: null,
      codeLang: 'SQL',
      code: "SELECT Name FROM Student WHERE Name LIKE 'H%';",
      stem: 'Given names {Hai, Minh, Hoa, Anh, H}, how many rows match WHERE Name LIKE \'H%\' ?',
      options: ['2 (Hai, Hoa)', '3 (Hai, Hoa, H)', '1 (H)', '4 (Hai, Minh, Hoa, Anh)'],
      answer: 1,
      exp: {
        core: 'Trong SQL LIKE, ký tự đại diện % khớp với 0, 1 hoặc nhiều ký tự bất kỳ! Do đó \'H%\' khớp mọi chuỗi bắt đầu bằng chữ H — bao gồm Hai, Hoa, VÀ cả chuỗi chỉ có 1 ký tự "H" (vì % khớp 0 ký tự)!',
        tip: '% khớp ≥ 0 ký tự bất kỳ; dấu gạch dưới _ khớp ĐÚNG 1 ký tự bất kỳ!',
        distractors: 'A quên rằng % có thể khớp 0 ký tự nên bỏ sót "H"; D nhầm thành chứa chữ h bất kỳ vị trí (\'%h%\').'
      }
    },
    {
      id: 104, cat: 4, bloom: 'Apply', source: 'Ch10 Databases — IN Operator & Compound Logic', isRevision: false, isTrap: false, trapTier: null, trapId: null,
      codeLang: 'SQL',
      code: "SELECT Name FROM Student\nWHERE Faculty IN ('CSE', 'EE') AND GPA >= 3.2;",
      stem: 'Which condition is logically equivalent to Faculty IN (\'CSE\', \'EE\')?',
      options: [
        "Faculty = 'CSE' AND Faculty = 'EE'",
        "Faculty = 'CSE' OR Faculty = 'EE'",
        "Faculty <> 'CSE' AND Faculty <> 'EE'",
        "Faculty BETWEEN 'CSE' AND 'EE'"
      ],
      answer: 1,
      exp: {
        core: 'Toán tử IN (v1, v2, ...) khớp khi giá trị cột bằng BẤT KỲ phần tử nào trong danh sách ⇒ tương đương nối bằng OR!',
        tip: 'IN (...) = chuỗi các phép OR; NOT IN (...) = chuỗi các phép AND khác (<>).',
        distractors: 'A (AND) luôn sai vì một sinh viên không thể cùng lúc có 1 ô Faculty bằng cả hai chuỗi khác nhau.'
      }
    },
    {
      id: 105, cat: 4, bloom: 'Remember', source: 'Ch10 Databases — Relation Terminology', isRevision: false, isTrap: false, trapTier: null, trapId: null,
      stem: 'In formal relational database terminology, what are a table, a row, and a column respectively called?',
      options: [
        'Attribute, Relation, Tuple',
        'Relation, Tuple, Attribute',
        'Tuple, Attribute, Relation',
        'Index, Key, Record'
      ],
      answer: 1,
      exp: {
        core: 'Slide 31: Relation = bảng (table), Tuple = hàng/bộ (row), Attribute = cột/thuộc tính (column).',
        tip: 'Nhớ bộ ba R-T-A: Relation (Bảng) — Tuple (Hàng) — Attribute (Cột).',
        distractors: 'A và C đảo lộn tên gọi.'
      }
    },
    {
      id: 106, cat: 4, bloom: 'Understand', source: 'Ch10 Databases — Data vs Information', isRevision: false, isTrap: false, trapTier: null, trapId: null,
      stem: 'Which of the following is an example of INFORMATION rather than raw DATA?',
      options: [
        'A single raw number 7.5 written on an unlabeled sheet',
        'Student ID "2610042" stored in a text field',
        'A summary report showing "Class CO1005 has 120 students with an average final score of 7.85"',
        'A timestamp "2026-12-17"'
      ],
      answer: 2,
      exp: {
        core: 'Dữ liệu (Data) là các sự kiện/con số thô chưa có ngữ cảnh. Thông tin (Information) là dữ liệu đã được xử lý, tổ chức và mang ý nghĩa phục vụ ra quyết định.',
        tip: 'Raw facts = Data | Processed meaningful insight = Information.',
        distractors: 'A, B, D đều chỉ là các dữ kiện thô đơn lẻ.'
      }
    },
    {
      id: 107, cat: 4, bloom: 'Apply', source: 'Ch10 Databases — File Approach Weakness', isRevision: false, isTrap: false, trapTier: null, trapId: null,
      stem: 'A student updates their phone number with Student Affairs, but the Training Office file still stores the old number. Which weakness of file-based systems does this illustrate?',
      options: [
        'Data duplication leading to inconsistency',
        'Lack of SQL indexing',
        'Referential integrity enforcement',
        'Excessive metadata normalization'
      ],
      answer: 0,
      exp: {
        core: 'Trong hệ thống quản lý bằng tệp riêng lẻ, cùng một thông tin bị lưu trùng lặp ở nhiều nơi (duplication/redundancy); khi cập nhật không đồng bộ sẽ dẫn đến mâu thuẫn dữ liệu (inconsistency).',
        tip: 'Hai nơi lưu 2 số điện thoại khác nhau cho cùng 1 người = Redundancy → Inconsistency.',
        distractors: 'B, C, D không phải lỗi của hệ thống file rời rạc.'
      }
    },
    {
      id: 108, cat: 4, bloom: 'Remember', source: 'Ch10 Databases — Metadata & Data Independence', isRevision: false, isTrap: false, trapTier: null, trapId: null,
      stem: 'What is "metadata" in a DBMS, and what problem does storing it in the system catalogue solve?',
      options: [
        'It is compressed user images; it speeds up network transfers.',
        'It is data describing table structures, types, and constraints; it provides data independence so schema layouts are not hard-coded in every application.',
        'It is deleted rows waiting to be purged.',
        'It is a backup copy stored on a USB drive.'
      ],
      answer: 1,
      exp: {
        core: 'Metadata là "dữ liệu mô tả dữ liệu" (tên bảng, kiểu cột, ràng buộc khóa...) được lưu ngay trong danh mục hệ thống (system catalogue), giúp CSDL tự mô tả và tách cấu trúc dữ liệu khỏi mã nguồn ứng dụng (data independence).',
        tip: 'Metadata = Schema/Structure/Rules trong System Catalogue → giải quyết Data Dependence!',
        distractors: 'A, C, D đều sai định nghĩa metadata.'
      }
    },
    {
      id: 109, cat: 4, bloom: 'Remember', source: 'Ch10 Databases — Relational Model Origin', isRevision: false, isTrap: false, trapTier: null, trapId: null,
      stem: 'Who proposed the relational database model, and in which year?',
      options: ['Alan Turing, 1936', 'John von Neumann, 1945', 'E. F. Codd, 1970', 'Tim Berners-Lee, 1989'],
      answer: 2,
      exp: {
        core: 'Edgar F. Codd (IBM) công bố bài báo nền tảng về mô hình dữ liệu quan hệ vào năm 1970, thay thế các mô hình phân cấp (tree) và mạng phức tạp của thập niên 1960.',
        tip: 'Codd (1970) = Relational Model; Von Neumann (1945) = Stored-program architecture.',
        distractors: 'A, B, D là các nhà tiên phong ở những lĩnh vực khác.'
      }
    },
    {
      id: 110, cat: 4, bloom: 'Apply', source: 'Ch10 Databases — Multiple Candidate Keys', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T26',
      stem: 'Table Student(StudentID, CitizenID, Email, Name) guarantees that StudentID, CitizenID, and Email are each individually unique and non-null. How many single-attribute candidate keys exist, and how many primary keys can the table have?',
      options: [
        '3 candidate keys; 3 primary keys',
        '3 candidate keys; at most 1 primary key',
        '1 candidate key; 3 primary keys',
        '4 candidate keys; 1 primary key'
      ],
      answer: 1,
      exp: {
        core: 'Mỗi bảng có thể có NHIỀU Candidate Key (ở đây có 3: {StudentID}, {CitizenID}, {Email}), nhưng người thiết kế chỉ chọn ĐÚNG 1 trong số chúng làm Primary Key!',
        tip: 'Candidate Keys: có thể nhiều ≥ 1 | Primary Key: CHỈ CHỌN ĐÚNG 1 cho mỗi bảng!',
        distractors: 'A nhầm có thể đặt nhiều Primary Key trên cùng 1 bảng.'
      }
    },
    {
      id: 111, cat: 4, bloom: 'Apply', source: 'Ch10 Databases — SQL <> Inequality & NOT', isRevision: false, isTrap: false, trapTier: null, trapId: null,
      codeLang: 'SQL',
      code: "SELECT COUNT(*) FROM Student\nWHERE Faculty <> 'CSE' AND GPA > 3.0;",
      stem: 'Rows of Student(Faculty, GPA): (CSE, 3.8), (EE, 3.5), (ME, 3.0), (EE, 3.2). What does the query return?',
      options: ['1', '2', '3', '4'],
      answer: 1,
      exp: {
        core: '<> nghĩa là KHÁC (not equal). Kiểm tra từng dòng: (CSE, 3.8) loại vì Faculty = CSE; (EE, 3.5) giữ; (ME, 3.0) loại vì 3.0 KHÔNG lớn hơn hẳn 3.0 (> 3.0); (EE, 3.2) giữ. Tổng: 2 dòng.',
        tip: 'Soi kỹ > 3.0 (không lấy 3.0) vs >= 3.0 (lấy 3.0) và toán tử khác <> trong SQL!',
        distractors: 'C (3) tính nhầm (ME, 3.0) vào điều kiện GPA > 3.0.'
      }
    },
    {
      id: 112, cat: 4, bloom: 'Understand', source: 'Ch10 Databases — Foreign Key NULL vs Non-matching Value', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T25',
      stem: 'In Employee(eid, name, dno) where dno is a foreign key to Department(dno) (and dno is NOT marked NOT NULL), which INSERT is REJECTED by referential integrity if Department only contains dno = 1 and dno = 2?',
      options: [
        "INSERT INTO Employee VALUES (10, 'An', 1);",
        "INSERT INTO Employee VALUES (11, 'Binh', 2);",
        "INSERT INTO Employee VALUES (12, 'Chi', NULL);",
        "INSERT INTO Employee VALUES (13, 'Dung', 99);"
      ],
      answer: 3,
      exp: {
        core: 'Toàn vẹn tham chiếu cho phép khóa ngoại mang giá trị NULL (nếu cột không cấm NULL — ví dụ nhân viên chưa phân phòng ban) HOẶC khớp đúng một giá trị PK tồn tại (1 hoặc 2). Giá trị 99 không tồn tại trong Department → BỊ TỪ CHỐI!',
        tip: 'Khóa ngoại (FK) ≠ Khóa chính (PK): FK có thể lặp và có thể NULL (trừ khi có NOT NULL), nhưng đã có giá trị thì PHẢI tồn tại ở bảng cha!',
        distractors: 'C (NULL) thường bị nhầm là vi phạm khóa ngoại, nhưng SQL cho phép FK = NULL nếu không có ràng buộc NOT NULL.'
      }
    },
    {
      id: 113, cat: 4, bloom: 'Apply', source: 'Ch10 Databases — GROUP BY Row Count', isRevision: false, isTrap: false, trapTier: null, trapId: 'T24',
      codeLang: 'SQL',
      code: 'SELECT Faculty, MAX(GPA)\nFROM Student\nGROUP BY Faculty;',
      stem: 'Table Student has 50 rows across 4 distinct faculties (CSE, EE, ME, CE), with no NULL faculties. How many rows does this query return?',
      options: ['50 rows', '1 row', '4 rows', '200 rows'],
      answer: 2,
      exp: {
        core: 'Slide 33: "GROUP BY gives one result row per group." Có 4 khoa khác nhau ⇒ tạo ra đúng 4 nhóm ⇒ kết quả trả về đúng 4 dòng (mỗi khoa kèm 1 giá trị MAX(GPA)).',
        tip: 'Số dòng trả về của GROUP BY (không có HAVING) = số giá trị phân biệt của cột gom nhóm!',
        distractors: 'A quên tác dụng gom dòng của GROUP BY; B là số dòng khi không có GROUP BY.'
      }
    },
    {
      id: 114, cat: 4, bloom: 'Apply', source: 'Ch10 Databases — SUM & MIN Ignore NULL', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T23',
      codeLang: 'SQL',
      code: 'SELECT SUM(bonus), MIN(bonus) FROM Staff;',
      stem: 'Column bonus in Staff has values {NULL, 100, 250, NULL}. What does this query return?',
      options: ['NULL and NULL', '350 and 0', '350 and 100', '350 and NULL'],
      answer: 2,
      exp: {
        core: 'SUM và MIN đều bỏ qua NULL! SUM = 100 + 250 = 350; MIN của {100, 250} = 100 (KHÔNG phải 0 hay NULL!).',
        tip: 'NULL không phải là số 0! MIN/MAX/SUM/AVG/COUNT(col) đều lờ đi mọi ô NULL.',
        distractors: 'B (0) mắc bẫy coi NULL là 0; D tưởng MIN trả về NULL.'
      }
    },
    {
      id: 115, cat: 4, bloom: 'Apply', source: 'Ch10 Databases — AND vs OR Precedence in SQL', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T27',
      codeLang: 'SQL',
      code: "SELECT Name FROM Student\nWHERE Faculty = 'CSE' OR Faculty = 'EE' AND GPA >= 3.5;",
      stem: 'In SQL, AND has HIGHER precedence than OR. Given rows: (An, CSE, 2.5), (Binh, EE, 2.5), (Chi, EE, 3.8), who is returned?',
      options: ['Only Chi', 'An and Chi', 'An, Binh, and Chi', 'Only An'],
      answer: 1,
      exp: {
        core: 'Vì AND ưu tiên cao hơn OR, điều kiện được hiểu là: Faculty = \'CSE\' OR (Faculty = \'EE\' AND GPA >= 3.5)! Do đó An (CSE, 2.5) VẪN ĐƯỢC CHỌN dù GPA chỉ 2.5; Binh (EE, 2.5) bị loại; Chi (EE, 3.8) được chọn!',
        tip: 'Muốn áp dụng GPA >= 3.5 cho cả 2 khoa, BẮT BUỘC phải ngoặc: (Faculty = \'CSE\' OR Faculty = \'EE\') AND GPA >= 3.5 — hoặc dùng IN (\'CSE\', \'EE\')!',
        distractors: 'A (chỉ Chi) là kết quả nếu có dấu ngoặc đơn quanh phép OR!'
      }
    },
    {
      id: 116, cat: 4, bloom: 'Analyze', source: 'Ch10 Databases — When an Index Does NOT Help Much', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T29',
      stem: 'For which scenario is adding a B-tree index LEAST helpful (and potentially harmful to overall performance)?',
      options: [
        'Looking up a student by unique StudentID in a 1-million-row table.',
        'Finding orders within a narrow 1-day date range on a huge read-heavy table.',
        'A write-heavy logging table with millions of rapid INSERTs and a column that has only two equally common values (e.g., 50% True / 50% False) queried rarely.',
        'Joining a foreign key column to a large parent table.'
      ],
      answer: 2,
      exp: {
        core: 'Index chỉ thực sự tỏa sáng với tìm kiếm chọn lọc (selective search — lọc ra tỷ lệ nhỏ dòng) trên bảng đọc nhiều. Trên bảng ghi dày đặc (nhiều INSERT) hoặc cột ít chọn lọc (50%/50% gần như vẫn phải đọc nửa bảng), index vừa tốn dung lượng vừa làm chậm INSERT rõ rệt.',
        tip: 'Slide 33: Index giúp "selective search", nhưng tốn space và làm chậm INSERT.',
        distractors: 'A, B, D đều là những trường hợp điển hình mà index tăng tốc rất mạnh.'
      }
    },
    {
      id: 117, cat: 4, bloom: 'Understand', source: 'Ch10 Databases — Composite Key Uniqueness', isRevision: false, isTrap: false, trapTier: null, trapId: 'T26',
      stem: 'Table Enrol(sid, cid, grade) has Primary Key (sid, cid). Which pair of rows can validly coexist in Enrol?',
      options: [
        "(101, 'CO1005', 'A') and (101, 'CO1005', 'B')",
        "(101, 'CO1005', 'A') and (101, 'CO2003', 'A')",
        "(101, NULL, 'A') and (102, 'CO1005', 'A')",
        "(NULL, 'CO1005', 'A') and (101, 'CO1005', 'A')"
      ],
      answer: 1,
      exp: {
        core: 'Với khóa chính ghép (sid, cid), CẢ CẶP (sid, cid) phải duy nhất và KHÔNG cột nào trong cặp được phép NULL! Một sinh viên (101) hoàn toàn có thể học 2 môn khác nhau (\'CO1005\' và \'CO2003\') nên (101, CO1005) và (101, CO2003) hợp lệ.',
        tip: 'Composite PK (A, B): A có thể lặp nếu B khác, nhưng cả cặp (A, B) không được trùng và không phần tử nào được NULL!',
        distractors: 'A trùng cặp PK (101, CO1005); C và D chứa NULL trong thuộc tính của Primary Key.'
      }
    },
    {
      id: 118, cat: 4, bloom: 'Understand', source: 'Ch10 Databases — Deleting Referenced Parent Row', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T25',
      stem: 'Course(id) contains \'CO1005\', and Enrol(sid, cid) has 5 rows referencing cid = \'CO1005\' via a foreign key (with default RESTRICT/NO ACTION). What happens if you try to DELETE \'CO1005\' from Course?',
      options: [
        'It succeeds and leaves dangling cid = \'CO1005\' rows in Enrol.',
        'It is rejected by referential integrity because Enrol rows still reference \'CO1005\'.',
        'It automatically converts Enrol into a NoSQL table.',
        'It only deletes the column cid from Enrol.'
      ],
      answer: 1,
      exp: {
        core: 'Toàn vẹn tham chiếu ngăn việc để lại "con mồ côi" (dangling foreign key references). Khi vẫn còn dòng ở Enrol trỏ tới \'CO1005\', thao tác xóa \'CO1005\' ở bảng cha Course bị từ chối mặc định (trừ khi khai báo ON DELETE CASCADE/SET NULL).',
        tip: 'Referential Integrity bảo vệ cả 2 đầu: không INSERT khóa ngoại ma ở bảng con, và không DELETE khóa chính đang bị tham chiếu ở bảng cha!',
        distractors: 'A vi phạm toàn vẹn tham chiếu.'
      }
    },
    {
      id: 119, cat: 4, bloom: 'Apply', source: 'Ch10 Databases — Full Execution Order Trace', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T24',
      diagram: 'sql_pipeline',
      codeLang: 'SQL',
      code: 'SELECT dept, SUM(amt)\nFROM Sales\nWHERE amt >= 10\nGROUP BY dept\nHAVING SUM(amt) > 30\nORDER BY SUM(amt) DESC;',
      stem: 'Sales(dept, amt) has rows: (A, 5), (A, 20), (A, 15), (B, 50), (C, 25), (C, 5). What is the exact ordered result?',
      options: [
        '(B, 50) then (A, 35)',
        '(B, 50), (A, 40), (C, 30)',
        '(A, 35) then (B, 50)',
        '(B, 50), (A, 35), (C, 30)'
      ],
      answer: 0,
      exp: {
        core: '1. WHERE amt >= 10 loại (A, 5) và (C, 5) → còn (A,20), (A,15), (B,50), (C,25). 2. GROUP BY dept: A=35, B=50, C=25. 3. HAVING SUM(amt) > 30 loại C (25 ≤ 30) → còn A(35), B(50). 4. ORDER BY SUM(amt) DESC → (B, 50) trước rồi tới (A, 35)!',
        tip: 'Đi từng bước đúng đường ống FROM → WHERE → GROUP BY → HAVING → ORDER BY, không bỏ sót bất kỳ bộ lọc nào!',
        distractors: 'B quên WHERE; C quên DESC; D quên lọc (C, 5) và quên dấu > 30 (không lấy 30).'
      }
    },
    {
      id: 120, cat: 4, bloom: 'Understand', source: 'Ch10 Databases — SQL vs NoSQL Overview', isRevision: false, isTrap: false, trapTier: null, trapId: null,
      stem: 'Why do modern applications sometimes choose a NoSQL database instead of a traditional relational (SQL) database?',
      options: [
        'Because relational databases cannot store numbers or text.',
        'Because NoSQL systems relax fixed tabular schemas or support flexible document/key-value/graph models for massive scale and semi-structured data.',
        'Because NoSQL databases automatically guarantee zero bugs in C++ code.',
        'Because SQL databases do not support indexes.'
      ],
      answer: 1,
      exp: {
        core: 'Ch10.9: NoSQL (document, key-value, wide-column, graph) hữu ích khi dữ liệu bán cấu trúc/thay đổi lược đồ liên tục hoặc cần mở rộng ngang (horizontal scale) cực lớn, đánh đổi lại tính ràng buộc chặt của mô hình quan hệ truyền thống.',
        tip: 'SQL = lược đồ chặt, giao dịch & toàn vẹn quan hệ mạnh | NoSQL = lược đồ linh hoạt, mở rộng ngang dễ.',
        distractors: 'A, C, D đều sai hoàn toàn.'
      }
    }
  ];
})(window);
