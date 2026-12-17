/* ==========================================================================
   CO1005 Introduction to Computing (HK261) — Question Bank Part 1 (IDs 1–60)
   Topic 1: C++ Basics (30 questions, incl. Revision Q01–Q03)
   Topic 2: Functions in C++ (30 questions, incl. Revision Q04–Q06)
   ========================================================================== */
(function (global) {
  'use strict';

  global.CS_QUESTIONS_P1 = [
    // ==================== TOPIC 1: C++ BASICS (IDs 1–30) ====================
    {
      id: 1, cat: 1, bloom: 'Apply', source: 'Final Review HK261 — Q01', isRevision: true, isTrap: true, trapTier: 'S', trapId: 'T01',
      codeLang: 'C++17',
      code: 'int day = 2;\nswitch (day) {\n  case 1: cout << "Mon ";\n  case 2: cout << "Tue ";\n  case 3: cout << "Wed "; break;\n  default: cout << "Other";\n}',
      hint: 'Find where execution enters, then keep going until a break.',
      stem: 'What does this code print?',
      options: ['Tue', 'Mon Tue Wed', 'Tue Wed Other', 'Tue Wed'],
      answer: 3,
      exp: {
        core: 'day = 2 nên luồng nhảy vào case 2 và in "Tue ". Vì case 2 KHÔNG có break nên luồng rơi thẳng (fall-through) xuống case 3 và in thêm "Wed ". Sau đó gặp break ở cuối case 3 nên thoát switch trước khi chạm default.',
        tip: 'Gặp switch là phải quét xem có chữ break ở cuối mỗi case không! Rơi cho tới khi đụng break đầu tiên.',
        distractors: 'A quên fall-through; B sai vì nhảy thẳng vào case 2 không chạy case 1; C sai vì case 3 có break nên không chạy default.'
      }
    },
    {
      id: 2, cat: 1, bloom: 'Apply', source: 'Final Review HK261 — Q02', isRevision: true, isTrap: false, trapTier: null, trapId: 'T02',
      codeLang: 'C++17',
      code: 'int n = 4071, s = 0;\nwhile (n > 0) {\n  s += n % 10;\n  n /= 10;\n}\ncout << s;',
      hint: 'Write n and s after every pass.',
      stem: 'What does this code print?',
      options: ['8', '1704', '12', '0'],
      answer: 2,
      exp: {
        core: 'n % 10 tách chữ số cuối cùng, còn n /= 10 (chia nguyên) bỏ chữ số cuối đi. Tổng các chữ số của 4071 là 1 + 7 + 0 + 4 = 12.',
        tip: 'Mẫu kinh điển while (n > 0) { s += n % 10; n /= 10; } luôn tính tổng các chữ số của số nguyên dương n.',
        distractors: 'A (8) bỏ sót chữ số 4; B (1704) là số đảo ngược; D (0) là giá trị cuối của n chứ không phải s.',
        trace: [['Lượt', 'n % 10', 's mới', 'n mới'], ['Ban đầu', '—', '0', '4071'], ['1', '1', '1', '407'], ['2', '7', '8', '40'], ['3', '0', '8', '4'], ['4', '4', '12', '0 (dừng)']]
      }
    },
    {
      id: 3, cat: 1, bloom: 'Apply', source: 'Final Review HK261 — Q03', isRevision: true, isTrap: true, trapTier: 'S', trapId: 'T08',
      codeLang: 'C++17',
      code: 'string code = "CO1005";\nstring part = code.substr(2, 3);\ncout << code.size() << " "\n     << part << code[0];',
      hint: 'Number the characters from 0 before cutting.',
      stem: 'What does this code print?',
      options: ['6 O10C', '5 100C', '6 1005O', '6 100C'],
      answer: 3,
      exp: {
        core: 'code = "CO1005" có 6 ký tự (chỉ số 0:C, 1:O, 2:1, 3:0, 4:0, 5:5). code.size() = 6. code.substr(2, 3) bắt đầu từ vị trí 2 (\'1\') và lấy 3 ký tự liên tiếp ⇒ "100". code[0] là \'C\'. Ghép lại: "6 100C".',
        tip: 'Trong C++, substr(pos, len) lấy ĐỘ DÀI len ký tự, KHÔNG phải chỉ số kết thúc!',
        distractors: 'A đánh chỉ số sai từ 1; B đếm size sai thành 5; C lấy nhầm 4 ký tự và in code[1].'
      }
    },
    {
      id: 4, cat: 1, bloom: 'Apply', source: 'Ch2 Basic Elements — Trap', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T02',
      codeLang: 'C++17',
      code: 'int a = 7, b = 2;\ndouble r1 = a / b;\ndouble r2 = a / 2.0;\ncout << r1 << " " << r2;',
      stem: 'What is printed by this C++17 snippet?',
      options: ['3.5 3.5', '3 3.5', '3 3', '3.5 3'],
      answer: 1,
      exp: {
        core: 'a / b là phép chia 2 số int (7 / 2) nên thực hiện chia nguyên cho kết quả 3 trước, rồi mới gán vào double r1 (giá trị 3.0, cout mặc định in "3"). Còn a / 2.0 có 2.0 là double nên chia thực ra 3.5.',
        tip: 'Kiểu biến đích (double r1) KHÔNG thay đổi phép chia nguyên ở vế phải!',
        distractors: 'A là bẫy nghĩ gán cho double thì 7/2 tự thành 3.5.'
      }
    },
    {
      id: 5, cat: 1, bloom: 'Apply', source: 'Ch3 Selection — Short-Circuit Trap', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T03',
      codeLang: 'C++17',
      code: 'int x = 0, y = 5;\nif (x != 0 && ++y > 5) {\n  cout << "Yes ";\n}\ncout << y;',
      stem: 'What does this code print?',
      options: ['Yes 6', '6', '5', 'Yes 5'],
      answer: 2,
      exp: {
        core: 'Vế trái (x != 0) là false (vì x = 0). Do toán tử && dùng ngắn mạch (short-circuit), C++ KHÔNG BAO GIỜ thực thi vế phải (++y > 5). Nhánh if bị bỏ qua và y vẫn giữ nguyên 5!',
        tip: 'Gặp (false && ...) hoặc (true || ...) → gạch bỏ vế phải ngay lập tức, mọi ++/-- bên phải không chạy!',
        distractors: 'B (6) là bẫy thí sinh tưởng ++y vẫn chạy dù điều kiện sai.'
      }
    },
    {
      id: 6, cat: 1, bloom: 'Apply', source: 'Ch3 Selection — Short-Circuit OR Trap', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T03',
      codeLang: 'C++17',
      code: 'int a = 3, b = 10;\nif (a == 3 || (b = 0) == 0) {\n  a += 2;\n}\ncout << a << " " << b;',
      stem: 'What does this code print?',
      options: ['5 0', '5 10', '3 10', '3 0'],
      answer: 1,
      exp: {
        core: 'Vế trái (a == 3) đã là true. Với toán tử ||, chỉ cần vế trái true thì toàn bộ biểu thức lập tức true mà KHÔNG đánh giá vế phải (b = 0). Vậy b giữ nguyên 10, vào thân if làm a = 5.',
        tip: 'Toán tử || ngắn mạch khi vế trái TRUE; toán tử && ngắn mạch khi vế trái FALSE.',
        distractors: 'A (5 0) mắc bẫy vì cho rằng phép gán (b = 0) ở vế phải vẫn chạy.'
      }
    },
    {
      id: 7, cat: 1, bloom: 'Apply', source: 'Ch3 Selection — Assignment vs Equality', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T04',
      codeLang: 'C++17',
      code: 'int x = 10;\nif (x = 0) {\n  cout << "A";\n} else {\n  cout << "B" << x;\n}',
      stem: 'What is the output of this code?',
      options: ['A', 'B10', 'B0', 'Compile error'],
      answer: 2,
      exp: {
        core: 'Trong ngoặc là phép GÁN (x = 0), KHÔNG phải so sánh (x == 0)! Biểu thức x = 0 gán 0 vào x và trả về giá trị 0 (tương đương false). Chương trình nhảy sang nhánh else và in "B0".',
        tip: 'Soi cực kỹ = và == trong mọi điều kiện if/while! Một dấu = vừa đổi giá trị biến vừa quyết định đúng/sai.',
        distractors: 'B (B10) đọc nhầm thành x == 0; D sai vì gán trong if hoàn toàn hợp lệ trong C++17.'
      }
    },
    {
      id: 8, cat: 1, bloom: 'Apply', source: 'Ch3 Selection — Separate ifs vs else if', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T05',
      codeLang: 'C++17',
      code: 'int score = 88;\nif (score >= 85) cout << "A";\nif (score >= 70) cout << "B";\nelse cout << "C";',
      stem: 'What does this code print?',
      options: ['A', 'AB', 'ABC', 'B'],
      answer: 1,
      exp: {
        core: 'Lệnh if thứ nhất (score >= 85) ĐỘC LẬP với lệnh if thứ hai (không có else ở trước!). 88 >= 85 đúng → in "A". Tiếp tục kiểm tra if thứ hai: 88 >= 70 đúng → in "B" và bỏ qua else "C". Kết quả: "AB".',
        tip: 'Chỉ khi nối bằng "else if" thì mới dừng ở nhánh đúng đầu tiên!',
        distractors: 'A là bẫy của thí sinh đọc lướt tưởng dòng 2 là else if.'
      }
    },
    {
      id: 9, cat: 1, bloom: 'Apply', source: 'Ch3 Selection — Fall-through into default', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T01',
      codeLang: 'C++17',
      code: 'int k = 3;\nswitch (k) {\n  case 1: k += 1; break;\n  case 3: k += 2;\n  default: k *= 2;\n}\ncout << k;',
      stem: 'What is the printed value of k?',
      options: ['5', '6', '10', '3'],
      answer: 2,
      exp: {
        core: 'k = 3 nhảy vào case 3: k = 3 + 2 = 5. Vì thiếu break sau case 3 nên luồng RƠI THẲNG vào default: k = 5 * 2 = 10!',
        tip: 'Nhãn default cũng bị fall-through vào như mọi case bình thường nếu case phía trên nó thiếu break!',
        distractors: 'A (5) quên rằng default vẫn bị chạy khi thiếu break.'
      }
    },
    {
      id: 10, cat: 1, bloom: 'Apply', source: 'Ch4 Repetition — do-while vs while', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T06',
      codeLang: 'C++17',
      code: 'int x = 10, c = 0;\ndo {\n  x += 5;\n  c++;\n} while (x < 10);\ncout << x << " " << c;',
      stem: 'What does this code print?',
      options: ['10 0', '15 1', '15 0', 'Infinite loop'],
      answer: 1,
      exp: {
        core: 'do-while kiểm tra điều kiện SAU thân vòng lặp (post-test). Lượt 1 chạy trước: x thành 15, c thành 1. Sau đó kiểm tra 15 < 10 (false) nên dừng. In "15 1".',
        tip: 'while có thể chạy 0 lần; do-while LUÔN chạy ít nhất 1 lần dù điều kiện sai ngay từ đầu!',
        distractors: 'A (10 0) là kết quả nếu đổi thành vòng while kiểm tra trước.'
      }
    },
    {
      id: 11, cat: 1, bloom: 'Apply', source: 'Ch4 Repetition — Null Statement Semicolon Trap', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T06',
      codeLang: 'C++17',
      code: 'int sum = 0;\nfor (int i = 1; i <= 4; i++);\n  sum += 10;\ncout << sum;',
      stem: 'What does this code print?',
      options: ['40', '50', '10', '0'],
      answer: 2,
      exp: {
        core: 'Chú ý dấu chấm phẩy ; nằm ngay sau for (int i = 1; i <= 4; i++);! Dấu ; tạo thành thân vòng lặp RỖNG (null statement), chạy rỗng 4 lần. Dòng sum += 10; nằm NGOÀI vòng lặp nên chỉ chạy ĐÚNG 1 LẦN ⇒ sum = 10.',
        tip: 'Thụt lề (indentation) trong C++ KHÔNG quyết định khối lệnh! Soi kỹ dấu ; sau for/while/if!',
        distractors: 'A (40) bị đánh lừa bởi cách thụt lề của dòng sum += 10.'
      }
    },
    {
      id: 12, cat: 1, bloom: 'Apply', source: 'Ch4 Repetition — continue inside for loop', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T06',
      codeLang: 'C++17',
      code: 'int s = 0;\nfor (int i = 1; i <= 5; i++) {\n  if (i % 2 == 0) continue;\n  s += i;\n}\ncout << s;',
      stem: 'What does this code print?',
      options: ['15', '9', '6', '1'],
      answer: 1,
      exp: {
        core: 'Khi i là số chẵn (2, 4), continue bỏ qua phần còn lại của lượt hiện tại (s += i) và nhảy sang phần update i++ của vòng for. Vậy s cộng các số lẻ 1 + 3 + 5 = 9.',
        tip: 'Trong vòng for, continue VẪN chạy biểu thức cập nhật (i++); khác với break là thoát hẳn vòng lặp.',
        distractors: 'A (15) cộng cả số chẵn; C (6) là tổng số chẵn; D (1) nhầm continue thành break.'
      }
    },
    {
      id: 13, cat: 1, bloom: 'Apply', source: 'Ch4 Repetition — break in nested loop', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T06',
      codeLang: 'C++17',
      code: 'int count = 0;\nfor (int i = 0; i < 3; i++) {\n  for (int j = 0; j < 4; j++) {\n    if (j == 2) break;\n    count++;\n  }\n}\ncout << count;',
      stem: 'What does this code print?',
      options: ['2', '6', '12', '9'],
      answer: 1,
      exp: {
        core: 'break CHỈ thoát khỏi vòng lặp trong cùng (vòng j), KHÔNG thoát vòng ngoài (vòng i). Với mỗi i ∈ {0, 1, 2}, j chạy 0 và 1 (tăng count 2 lần) rồi gặp j == 2 thì break. Tổng count = 3 × 2 = 6.',
        tip: 'break chỉ thoát ĐÚNG 1 tầng vòng lặp trong cùng (innermost loop)!',
        distractors: 'A (2) nhầm tưởng break thoát luôn cả 2 vòng lặp; C (12) quên mất lệnh break.'
      }
    },
    {
      id: 14, cat: 1, bloom: 'Apply', source: 'Ch4 Repetition — Slide 5 Worked Variant', isRevision: false, isTrap: false, trapTier: null, trapId: null,
      codeLang: 'C++17',
      code: 'int n = 2, steps = 0;\nwhile (n < 30) {\n  n = n * 2;\n  steps++;\n}\ncout << n << " " << steps;',
      stem: 'What does this code print?',
      options: ['16 3', '32 4', '32 5', '64 5'],
      answer: 1,
      exp: {
        core: 'Lần vết: n = 2 → 4 (steps=1) → 8 (2) → 16 (3) → 32 (4). Khi n = 32, điều kiện 32 < 30 sai nên dừng. In "32 4".',
        tip: 'Lập bảng (n, steps) qua từng lượt để không bao giờ bị lệch 1 bước (off-by-one).',
        distractors: 'A dừng quá sớm lúc n=16; C đếm nhầm bước ban đầu vào steps.',
        trace: [['Lượt', 'n trước', 'n < 30?', 'n sau', 'steps'], ['1', '2', 'True', '4', '1'], ['2', '4', 'True', '8', '2'], ['3', '8', 'True', '16', '3'], ['4', '16', 'True', '32', '4'], ['5', '32', 'False (dừng)', '32', '4']]
      }
    },
    {
      id: 15, cat: 1, bloom: 'Analyze', source: 'Ch5 Arrays — Negative Max Trap', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T07',
      codeLang: 'C++17',
      code: 'int a[] = {-12, -5, -19, -8};\nint best = 0;\nfor (int i = 0; i < 4; i++)\n  if (a[i] > best) best = a[i];\ncout << best;',
      stem: 'What does this buggy maximum-finding code print?',
      options: ['-5', '-19', '0', '-12'],
      answer: 2,
      exp: {
        core: 'Do best được khởi tạo sai bằng 0 và mọi phần tử trong mảng đều âm (< 0), điều kiện a[i] > best luôn FALSE. Sau vòng lặp best vẫn là 0 (một giá trị không hề có trong mảng!). Cách sửa đúng: int best = a[0];.',
        tip: 'Mảng có thể chứa số âm → KHÔNG BAO GIỜ khởi tạo max = 0! Phải dùng best = a[0]!',
        distractors: 'A (-5) là max thật sự của mảng nếu code đúng; nhưng đề hỏi code LỖI này in ra gì!'
      }
    },
    {
      id: 16, cat: 1, bloom: 'Remember', source: 'Ch5 Arrays — Out-of-Bounds Behavior', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T07',
      stem: 'Given the declaration int a[5]; in C++17, what happens if a program reads or writes a[5]?',
      options: [
        'The compiler always rejects the code with an index-out-of-bounds syntax error.',
        'C++ automatically resizes the array to 6 elements at runtime.',
        'It accesses memory out of bounds, producing undefined behavior without a compiler stop.',
        'It safely wraps around and accesses a[0].'
      ],
      answer: 2,
      exp: {
        core: 'int a[5] chỉ có 5 phần tử hợp lệ từ a[0] đến a[4]. Truy cập a[5] là vượt biên (out of bounds): trình biên dịch C++ KHÔNG ngăn cản và kết quả là hành vi không xác định (undefined behavior — rác bộ nhớ hoặc crash).',
        tip: 'Slide 6 nhấn mạnh: "Using a[5] is out of bounds: the compiler does not stop you and the result is undefined."',
        distractors: 'Mảng tĩnh C++ không tự mở rộng, không bọc vòng và trình biên dịch không kiểm tra biên lúc chạy.'
      }
    },
    {
      id: 17, cat: 1, bloom: 'Apply', source: 'Ch5 Strings — substr & concatenation', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T08',
      codeLang: 'C++17',
      code: 'string s = "HCMUT261";\nstring t = s.substr(5, 2) + s[0];\ncout << t << " " << t.size();',
      stem: 'What does this code print?',
      options: ['26H 3', 'T2H 3', '261H 4', '26H 8'],
      answer: 0,
      exp: {
        core: 'Chỉ số của "HCMUT261": 0:H, 1:C, 2:M, 3:U, 4:T, 5:2, 6:6, 7:1. s.substr(5, 2) lấy 2 ký tự bắt đầu từ vị trí 5 ⇒ "26". Nối với s[0] (\'H\') thành "26H", có độ dài t.size() = 3.',
        tip: 'Đánh số 0..n-1 dưới từng chữ cái trước khi gọi substr(pos, len).',
        distractors: 'B nhầm chỉ số từ 1; C lấy hết tới cuối chuỗi; D nhầm t.size() thành s.size().'
      }
    },
    {
      id: 18, cat: 1, bloom: 'Apply', source: 'Ch2 Basic Elements — Pre vs Post Increment', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T02',
      codeLang: 'C++17',
      code: 'int a = 5;\nint b = a++;\nint c = ++a;\ncout << a << " " << b << " " << c;',
      stem: 'What does this code print?',
      options: ['7 5 7', '7 6 7', '6 5 6', '7 5 6'],
      answer: 0,
      exp: {
        core: 'Ban đầu a = 5. b = a++ (hậu tố): dùng giá trị cũ của a (5) gán cho b, rồi mới tăng a lên 6. c = ++a (tiền tố): tăng a lên 7 trước, rồi gán 7 cho c. Kết quả: a=7, b=5, c=7.',
        tip: 'a++ = dùng trước, tăng sau. ++a = tăng trước, dùng sau.',
        distractors: 'B nhầm b = a++ tăng trước khi gán; D quên a đã lên 6 trước dòng 3.'
      }
    },
    {
      id: 19, cat: 1, bloom: 'Understand', source: 'Ch2 Basic Elements — Floating Point == Trap', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T02',
      stem: 'Why should C++ programs avoid testing exact equality (==) directly between computed floating-point values such as (0.1 + 0.2 == 0.3)?',
      options: [
        'Because C++ forbids using == on double variables and fails to compile.',
        'Because IEEE 754 floating-point values store binary approximations, so tiny rounding errors can make == return false.',
        'Because floating-point comparisons always truncate to integers before comparing.',
        'Because == only compares the exponent bits and ignores the mantissa.'
      ],
      answer: 1,
      exp: {
        core: 'Số thực dấu phẩy động (IEEE 754) biểu diễn xấp xỉ nhị phân nên 0.1 + 0.2 có thể lệch rất nhỏ so với 0.3, khiến phép == trả về false. Cách an toàn là kiểm tra |a - b| < eps.',
        tip: 'Cẩn thận bẫy Chapter 2: Không bao giờ tin tuyệt đối vào phép == giữa hai số float/double đã qua tính toán!',
        distractors: 'A sai vì == hoàn toàn biên dịch được trên double.'
      }
    },
    {
      id: 20, cat: 1, bloom: 'Apply', source: 'Ch2 Basic Elements — Modulo & Precedence', isRevision: false, isTrap: false, trapTier: null, trapId: 'T02',
      stem: 'What is the value of the C++ expression: 10 + 17 % 5 * 2 - 7 / 2 ?',
      options: ['11', '10.5', '12', '7'],
      answer: 0,
      exp: {
        core: '*, /, % có cùng độ ưu tiên (cao hơn +, -) và kết hợp từ trái sang phải: 17 % 5 = 2 → 2 * 2 = 4; 7 / 2 = 3 (chia nguyên). Cuối cùng: 10 + 4 - 3 = 11.',
        tip: 'Nhóm nhân/chia/chia-dư (*, /, %) chạy trước từ trái sang phải, sau đó mới tới cộng/trừ (+, -).',
        distractors: 'B (10.5) quên chia nguyên 7/2 = 3; D tính nhầm cộng trước chia dư.'
      }
    },
    {
      id: 21, cat: 1, bloom: 'Remember', source: 'Ch2 Basic Elements — Preprocessor & I/O', isRevision: false, isTrap: false, trapTier: null, trapId: null,
      stem: 'When does the C++ preprocessor run, and what does #include <iostream> do?',
      options: [
        'After linking; it downloads the iostream library from the operating system.',
        'Before compilation; it inserts the contents of the iostream header into the source file.',
        'During program execution; it opens the console window on demand.',
        'Only when a syntax error occurs; it supplies missing semicolons.'
      ],
      answer: 1,
      exp: {
        core: 'Bộ tiền xử lý (preprocessor) chạy TRƯỚC trình biên dịch (compiler) và thay chỉ thị #include <iostream> bằng toàn bộ nội dung tệp tiêu đề iostream để chương trình dùng được cin/cout.',
        tip: 'Thứ tự chuỗi build C++: Preprocessor → Compiler → Assembler → Linker → Loader.',
        distractors: 'Các đáp án khác sai giai đoạn chạy của preprocessor.'
      }
    },
    {
      id: 22, cat: 1, bloom: 'Understand', source: 'Ch3 Selection — Logical Precedence Trap', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T03',
      codeLang: 'C++17',
      code: 'bool r = true || false && false;\ncout << r;',
      stem: 'What does this code print? (Hint: check operator precedence and default bool output.)',
      options: ['0', '1', 'true', 'false'],
      answer: 1,
      exp: {
        core: 'Thứ tự ưu tiên logic: ! > && > ||. Do đó biểu thức được nhóm thành true || (false && false) = true || false = true. Khi in bool bằng cout mặc định (không dùng boolalpha), true in ra số 1!',
        tip: 'Hai bẫy kép: (1) && ưu tiên cao hơn ||; (2) cout mặc định in true là 1, false là 0!',
        distractors: 'A (0) nhóm sai từ trái sang phải thành (true || false) && false; C ("true") chỉ in khi có std::boolalpha.'
      }
    },
    {
      id: 23, cat: 1, bloom: 'Apply', source: 'Ch3 Selection — Dangling else', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T05',
      codeLang: 'C++17',
      code: 'int a = 1, b = 0;\nif (a > 0)\n  if (b > 0)\n    cout << "X";\nelse\n  cout << "Y";',
      stem: 'Despite the indentation, what does this code actually print?',
      options: ['Nothing (empty output)', 'X', 'Y', 'XY'],
      answer: 2,
      exp: {
        core: 'Quy tắc "dangling else" trong C++: một else không có dấu ngoặc nhọn { } luôn gắn với lệnh if GẦN NHẤT phía trên nó chưa có else — tức là gắn với if (b > 0)! Vì a > 0 (true) nhưng b > 0 (false), chương trình nhảy vào nhánh else và in "Y".',
        tip: 'C++ bỏ qua thụt lề! Không có { } thì else luôn ghép với if gần nhất bên trong.',
        distractors: 'A (không in gì) là bẫy cực hiểm của thí sinh nhìn thụt lề tưởng else thuộc về if (a > 0)!'
      }
    },
    {
      id: 24, cat: 1, bloom: 'Apply', source: 'Ch5 Arrays — 2D Array Indexing', isRevision: false, isTrap: false, trapTier: null, trapId: 'T07',
      codeLang: 'C++17',
      code: 'int m[2][3] = { {1, 2, 3}, {4, 5, 6} };\ncout << m[1][0] + m[0][2];',
      stem: 'What does this code print?',
      options: ['5', '7', '6', '8'],
      answer: 1,
      exp: {
        core: 'Mảng 2 chiều int m[2][3] có 2 hàng (0, 1) và 3 cột (0, 1, 2). Hàng 1 cột 0 là m[1][0] = 4; hàng 0 cột 2 là m[0][2] = 3. Tổng 4 + 3 = 7.',
        tip: 'Chỉ số đầu là Hàng (row), chỉ số sau là Cột (col), đều đánh từ 0.',
        distractors: 'A/C/D đến từ việc đổi thứ tự hàng-cột hoặc đánh chỉ số từ 1.'
      }
    },
    {
      id: 25, cat: 1, bloom: 'Apply', source: 'Ch5 Arrays — First vs Last Match Search', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T07',
      codeLang: 'C++17',
      code: 'int a[] = {4, 9, 2, 9, 5};\nint pos = -1;\nfor (int i = 0; i < 5; i++) {\n  if (a[i] == 9) pos = i;\n}\ncout << pos;',
      stem: 'What does this loop print?',
      options: ['1', '3', '-1', '2'],
      answer: 1,
      exp: {
        core: 'Vòng lặp KHÔNG có break sau khi gán pos = i. Do đó tại i = 1 nó gán pos = 1, nhưng tiếp tục duyệt tới i = 3 gặp lại 9 nên GHI ĐÈ pos = 3 (vị trí khớp CUỐI CÙNG). Muốn tìm vị trí đầu tiên phải thêm break;',
        tip: 'Không có break ⇒ lưu vị trí khớp cuối cùng (last match); có break ⇒ lưu vị trí đầu tiên (first match)!',
        distractors: 'A (1) là kết quả nếu có thêm lệnh break; ngay sau pos = i;.'
      }
    },
    {
      id: 26, cat: 1, bloom: 'Analyze', source: 'Ch4 Repetition — Infinite Loop via continue in while', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T06',
      codeLang: 'C++17',
      code: 'int i = 0;\nwhile (i < 4) {\n  if (i == 2) continue;\n  cout << i << " ";\n  i++;\n}',
      stem: 'What happens when this while loop executes?',
      options: [
        'It prints 0 1 3 and terminates.',
        'It prints 0 1 and then enters an infinite loop.',
        'It prints 0 1 2 3 and terminates.',
        'It prints nothing and terminates immediately.'
      ],
      answer: 1,
      exp: {
        core: 'Với i = 0 in "0 " rồi i=1; với i = 1 in "1 " rồi i=2. Khi i == 2, lệnh continue nhảy thẳng về điều kiện while (i < 4) và BỎ QUA dòng i++ phía dưới! Do đó i mãi mãi bằng 2 → VÒNG LẶP VÔ HẠN!',
        tip: 'Khác biệt chí mạng: Trong for, continue VẪN chạy bước cập nhật i++; trong while, continue bỏ qua luôn i++ nếu i++ đặt bên dưới!',
        distractors: 'A là bẫy kinh điển của bạn nào quen continue trong vòng for.'
      }
    },
    {
      id: 27, cat: 1, bloom: 'Apply', source: 'Ch2 Basic Elements — Chained Comparison Trap', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T04',
      codeLang: 'C++17',
      code: 'int x = 15;\nif (1 <= x <= 10)\n  cout << "In";\nelse\n  cout << "Out";',
      stem: 'What does this C++ code print? (Watch how C++ parses 1 <= x <= 10!)',
      options: ['Out', 'In', 'Compile error', '15'],
      answer: 1,
      exp: {
        core: 'C++ KHÔNG hiểu khoảng toán học 1 ≤ x ≤ 10! Toán tử <= kết hợp từ trái sang phải: (1 <= 15) trả về true (tức là số nguyên 1). Tiếp theo so sánh (1 <= 10) → TRUE! Vì vậy in ra "In" dù x = 15! Cách viết đúng phải là (1 <= x && x <= 10).',
        tip: 'KHÔNG BAO GIỜ viết a <= x <= b trong C++ — luôn tách thành (a <= x && x <= b)!',
        distractors: 'A ("Out") là điều lập trình viên mong muốn, không phải điều C++ thực thi!'
      }
    },
    {
      id: 28, cat: 1, bloom: 'Understand', source: 'Ch5 Strings — Character vs String Literal & ASCII', isRevision: false, isTrap: false, trapTier: null, trapId: 'T08',
      codeLang: 'C++17',
      code: 'string w = "abc";\nint cnt = 0;\nfor (int i = 0; i < (int)w.size(); i++) {\n  if (w[i] >= \'b\') cnt++;\n}\ncout << cnt;',
      stem: 'What does this code print?',
      options: ['1', '2', '3', '0'],
      answer: 1,
      exp: {
        core: 'So sánh ký tự trong C++ dựa trên mã ASCII (\'a\' < \'b\' < \'c\'). Các ký tự thỏa >= \'b\' là \'b\' và \'c\' ⇒ cnt = 2.',
        tip: 'Ký tự đơn dùng nháy đơn \'b\', chuỗi dùng nháy kép "b". Các chữ cái a..z có mã ASCII liên tiếp tăng dần.',
        distractors: 'A đếm thiếu \'b\' (nhầm thành > \'b\').'
      }
    },
    {
      id: 29, cat: 1, bloom: 'Remember', source: 'Ch4 Repetition — Sentinel Loop Concept', isRevision: false, isTrap: false, trapTier: null, trapId: null,
      stem: 'When reading an unknown number of exam scores until the user types −1, which kind of loop control is being used?',
      options: [
        'A fixed-count (counter-controlled) loop',
        'A sentinel-controlled loop',
        'A switch fall-through structure',
        'An unconditional infinite loop with no exit'
      ],
      answer: 1,
      exp: {
        core: 'Giá trị đặc biệt (như −1, không nằm trong miền điểm hợp lệ) dùng để báo hiệu dừng nhập dữ liệu khi chưa biết trước số lượng phần tử được gọi là giá trị canh gác (sentinel value) → vòng lặp điều khiển bằng sentinel.',
        tip: 'Biết trước số lần lặp → Counter-controlled (for). Dừng khi gặp giá trị đặc biệt → Sentinel-controlled (while).',
        distractors: 'A chỉ dùng khi đã biết trước chính xác số lần lặp.'
      }
    },
    {
      id: 30, cat: 1, bloom: 'Apply', source: 'Ch2 Basic Elements — char & integer promotion', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T02',
      codeLang: 'C++17',
      code: 'char ch = \'A\';\ncout << char(ch + 2) << " " << (int)(\'5\' - \'0\');',
      stem: 'What does this code print?',
      options: ['C 5', '67 5', 'C 53', 'B 5'],
      answer: 0,
      exp: {
        core: '\'A\' + 2 = \'C\' (vì bảng chữ cái ASCII liên tiếp: A, B, C) và ép kiểu về char nên in \'C\'. Còn \'5\' - \'0\' trừ hai mã ASCII (53 - 48) cho đúng giá trị số nguyên 5!',
        tip: 'Mẹo cực hay trong C++: chuyển ký tự chữ số c sang số nguyên dùng (c - \'0\')!',
        distractors: 'B quên ép kiểu char(ch+2); C lấy thẳng mã ASCII của \'5\' (53) mà quên trừ \'0\'.'
      }
    },

    // ==================== TOPIC 2: FUNCTIONS IN C++ (IDs 31–60) ====================
    {
      id: 31, cat: 2, bloom: 'Apply', source: 'Final Review HK261 — Q04', isRevision: true, isTrap: true, trapTier: 'S', trapId: 'T09',
      diagram: 'call_stack',
      codeLang: 'C++17',
      code: 'void bump(int a, int &b) {\n  a += 10;\n  b += 10;\n}\nint main() {\n  int x = 1, y = 2;\n  bump(x, y);\n  cout << x << " " << y;\n}',
      hint: 'Mark which parameter has an &.',
      stem: 'What does this program print?',
      options: ['11 12', '11 2', '1 2', '1 12'],
      answer: 3,
      exp: {
        core: 'a là tham số truyền bằng GIÁ TRỊ (bản sao của x) nên a += 10 không làm đổi x (x vẫn là 1). b có dấu & (tham chiếu tới y) nên b += 10 trực tiếp sửa y thành 12. In ra "1 12".',
        tip: 'Chỉ tham số có dấu & mới làm thay đổi biến của hàm gọi (caller)!',
        distractors: 'A nhầm cả hai là tham chiếu; B đảo ngược vị trí dấu &; C nhầm cả hai là tham trị.'
      }
    },
    {
      id: 32, cat: 2, bloom: 'Apply', source: 'Final Review HK261 — Q05', isRevision: true, isTrap: true, trapTier: 'S', trapId: 'T10',
      codeLang: 'C++17',
      code: 'int x = 5;\nvoid g() {\n  int x = 1;\n  x++;\n}\nint main() {\n  g();\n  x += 2;\n  cout << x;\n}',
      hint: 'Ask which x each line refers to.',
      stem: 'What does this program print?',
      options: ['8', '7', '3', '4'],
      answer: 1,
      exp: {
        core: 'Bên trong g(), dòng "int x = 1;" khai báo một biến cục bộ x MỚI che khuất (shadow) biến toàn cục x = 5. Lệnh x++ chỉ tăng biến cục bộ lên 2 rồi biến này bị hủy khi g() kết thúc. Trong main(), x += 2 tác động lên biến toàn cục: 5 + 2 = 7.',
        tip: 'Nếu trong g() chỉ viết "x = 1; x++;" (không có chữ int) thì mới sửa biến toàn cục (lúc đó main in 4)!',
        distractors: 'A (8) tưởng x++ tăng global x lên 6; D (4) bỏ qua từ khóa int trước x = 1 trong g().'
      }
    },
    {
      id: 33, cat: 2, bloom: 'Apply', source: 'Final Review HK261 — Q06', isRevision: true, isTrap: false, trapTier: null, trapId: 'T15',
      codeLang: 'C++17',
      code: 'int twice(int n)   { return 2 * n; }\nint plusOne(int n) { return n + 1; }\nint main() {\n  cout << twice(plusOne(3))\n       + plusOne(twice(3));\n}',
      hint: 'Evaluate each call from the inside out.',
      stem: 'What does this program print?',
      options: ['16', '13', '14', '15'],
      answer: 3,
      exp: {
        core: 'Tính từ trong ra ngoài: plusOne(3) = 4 → twice(4) = 8. Vế sau: twice(3) = 6 → plusOne(6) = 7. Tổng: 8 + 7 = 15.',
        tip: 'Thứ tự hợp hàm thay đổi kết quả: f(g(x)) thường khác g(f(x)).',
        distractors: 'A (16 = 8+8) và C (14 = 7+7) nhầm rằng hai biểu thức cho kết quả giống nhau.'
      }
    },
    {
      id: 34, cat: 2, bloom: 'Apply', source: 'Ch6 Functions — static local variable', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T11',
      codeLang: 'C++17',
      code: 'int nextId() {\n  static int c = 10;\n  c += 3;\n  return c;\n}\nint main() {\n  cout << nextId() << " " << nextId() << " " << nextId();\n}',
      stem: 'What does this program print?',
      options: ['13 13 13', '13 16 19', '10 13 16', '10 10 10'],
      answer: 1,
      exp: {
        core: 'static int c = 10; chỉ khởi tạo ĐÚNG 1 LẦN ở lần gọi đầu tiên và giữ nguyên giá trị giữa các lần gọi! Lần 1: 10+3=13; Lần 2: 13+3=16; Lần 3: 16+3=19.',
        tip: 'Gặp static local: bỏ qua dòng khởi tạo từ lần gọi thứ 2 trở đi!',
        distractors: 'A (13 13 13) là kết quả nếu KHÔNG có từ khóa static.'
      }
    },
    {
      id: 35, cat: 2, bloom: 'Apply', source: 'Ch6 Functions — static vs ordinary local', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T11',
      codeLang: 'C++17',
      code: 'void step() {\n  static int s = 0;\n  int a = 0;\n  s += 2;\n  a += 2;\n  cout << s << ":" << a << " ";\n}\nint main() { step(); step(); }',
      stem: 'What does this program print?',
      options: ['2:2 4:4', '2:2 4:2', '2:2 2:2', '0:0 2:0'],
      answer: 1,
      exp: {
        core: 's là static nên giữ giá trị (lượt 1 thành 2, lượt 2 thành 4). a là biến cục bộ thường nên mỗi lần gọi đều khởi tạo lại bằng 0 rồi cộng 2 thành 2. In "2:2 4:2".',
        tip: 'So sánh trực diện: static tích lũy qua các lần gọi; local thường reset sạch mỗi lần gọi.',
        distractors: 'A tưởng cả a cũng giữ giá trị; C quên hiệu ứng của static.'
      }
    },
    {
      id: 36, cat: 2, bloom: 'Apply', source: 'Ch6 Functions — Array parameter mutates caller', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T12',
      codeLang: 'C++17',
      code: 'void scale(int a[], int n) {\n  for (int i = 0; i < n; i++) a[i] *= 2;\n}\nint main() {\n  int v[3] = {1, 3, 5};\n  scale(v, 3);\n  cout << v[0] + v[2];\n}',
      stem: 'What does this program print?',
      options: ['6', '12', '10', 'Compile error because & is missing'],
      answer: 1,
      exp: {
        core: 'Mảng truyền vào hàm trong C++ luôn cho phép hàm thay đổi trực tiếp phần tử của mảng gốc (dù không ghi dấu &). Sau scale(v, 3), mảng v trở thành {2, 6, 10}, nên v[0] + v[2] = 2 + 10 = 12.',
        tip: 'Slide 14: "An array parameter also lets the function change the caller\'s elements."',
        distractors: 'A (6 = 1+5) mắc bẫy nghĩ mảng truyền bằng bản sao giống int đơn.'
      }
    },
    {
      id: 37, cat: 2, bloom: 'Understand', source: 'Ch6 Functions — Prototype Requirement', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T13',
      codeLang: 'C++17',
      code: 'int main() {\n  cout << triple(4);\n}\nint triple(int n) {\n  return 3 * n;\n}',
      stem: 'What happens when you compile this C++17 file?',
      options: [
        'It compiles and prints 12.',
        'It fails to compile because triple is called before it is declared.',
        'It compiles and prints 0.',
        'It causes an infinite recursion at runtime.'
      ],
      answer: 1,
      exp: {
        core: 'Trình biên dịch C++ đọc từ trên xuống dưới. Tại dòng gọi triple(4) trong main(), trình biên dịch chưa từng thấy khai báo (prototype) hay định nghĩa của triple → báo lỗi biên dịch ("was not declared in this scope"). Muốn chạy phải đặt prototype "int triple(int);" phía trên main() hoặc chuyển định nghĩa lên trên.',
        tip: 'Luôn kiểm tra: Hàm định nghĩa phía dưới main() đã có prototype khớp chữ ký phía trên chưa?',
        distractors: 'A nhầm với JavaScript/Java (hoisting/class scope).'
      }
    },
    {
      id: 38, cat: 2, bloom: 'Remember', source: 'Ch6 Functions — Prototype Mismatch Trap', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T13',
      stem: 'Which function prototype correctly matches the definition: double area(int w, double h) { return w * h; } ?',
      options: [
        'double area(int, double);',
        'int area(int w, double h);',
        'double area(int, int);',
        'void area(int, double);'
      ],
      answer: 0,
      exp: {
        core: 'Prototype bắt buộc phải khớp kiểu trả về (double) và thứ tự kiểu các tham số (int, double) với phần định nghĩa; tên tham số trong prototype có thể bỏ qua.',
        tip: 'Prototype không cần tên biến tham số, nhưng PHẢI kết thúc bằng dấu chấm phẩy ; và khớp hoàn toàn kiểu dữ liệu!',
        distractors: 'B, C, D đều sai kiểu trả về hoặc kiểu tham số thứ hai.'
      }
    },
    {
      id: 39, cat: 2, bloom: 'Apply', source: 'Ch6 Functions — Recursion Pre vs Post Print Trap', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T14',
      codeLang: 'C++17',
      code: 'void show(int n) {\n  if (n == 0) return;\n  show(n - 1);\n  cout << n;\n}\nint main() { show(3); }',
      stem: 'What does this recursive program print?',
      options: ['321', '123', '3210', '0123'],
      answer: 1,
      exp: {
        core: 'Lệnh cout << n nằm SAU lời gọi đệ quy show(n - 1). Do đó các lời gọi đi xuống: show(3) → show(2) → show(1) → show(0) (dừng). Khi quay ngược (unwind) từ đáy stack lên: show(1) in 1, show(2) in 2, show(3) in 3 ⇒ "123".',
        tip: 'In TRƯỚC gọi đệ quy → giảm dần (321). In SAU gọi đệ quy → tăng dần (123)!',
        distractors: 'A (321) là kết quả nếu đổi cout << n lên trước show(n - 1).'
      }
    },
    {
      id: 40, cat: 2, bloom: 'Apply', source: 'Ch6 Functions — Recursion Base Case & Sum', isRevision: false, isTrap: false, trapTier: null, trapId: 'T14',
      codeLang: 'C++17',
      code: 'int f(int n) {\n  if (n <= 1) return 2;\n  return n + f(n - 2);\n}\nint main() { cout << f(6); }',
      stem: 'What does this program print?',
      options: ['12', '14', '10', '8'],
      answer: 1,
      exp: {
        core: 'Lần vết chuỗi gọi: f(6) = 6 + f(4) = 6 + (4 + f(2)) = 6 + 4 + (2 + f(0)). Với n = 0 <= 1, base case trả về 2! Tổng = 6 + 4 + 2 + 2 = 14.',
        tip: 'Đừng bao giờ đoán giá trị base case là 0 hay 1 — luôn đọc kỹ dòng return trong if base case (ở đây return 2)!',
        distractors: 'A (12) tưởng base case trả về 0; C (10) dừng sớm ở f(2).',
        trace: [['Lời gọi', 'Điều kiện n<=1?', 'Biểu thức'], ['f(6)', 'False', '6 + f(4)'], ['f(4)', 'False', '4 + f(2)'], ['f(2)', 'False', '2 + f(0)'], ['f(0)', 'True → return 2', '2 → Tổng = 14']]
      }
    },
    {
      id: 41, cat: 2, bloom: 'Understand', source: 'Ch6 Functions — Missing Base Case Trap', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T14',
      codeLang: 'C++17',
      code: 'int fact(int n) {\n  if (n == 0) return 1;\n  return n * fact(n - 1);\n}\nint main() { cout << fact(-1); }',
      stem: 'What happens when fact(-1) is called?',
      options: [
        'It returns 1 immediately.',
        'It returns -1.',
        'The base case n == 0 is never reached, causing infinite recursion / stack overflow.',
        'It fails to compile.'
      ],
      answer: 2,
      exp: {
        core: 'Với n = -1, các lời gọi đi xuống fact(-2), fact(-3), fact(-4)... ngày càng đi XA khỏi base case n == 0 nên đệ quy vô tận gây tràn ngăn xếp (stack overflow).',
        tip: 'Đệ quy an toàn đòi hỏi: (1) có base case VÀ (2) bước đệ quy luôn tiến tới chạm được base case!',
        distractors: 'Nếu viết điều kiện (n <= 0) thì mới trả về 1.'
      }
    },
    {
      id: 42, cat: 2, bloom: 'Apply', source: 'Ch6 Functions — Reference Swap Trap (By Value)', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T09',
      codeLang: 'C++17',
      code: 'void swapBad(int a, int b) {\n  int t = a; a = b; b = t;\n}\nint main() {\n  int x = 3, y = 8;\n  swapBad(x, y);\n  cout << x << " " << y;\n}',
      stem: 'What does this program print?',
      options: ['8 3', '3 8', '3 3', '8 8'],
      answer: 1,
      exp: {
        core: 'swapBad nhận tham số truyền bằng GIÁ TRỊ (không có &). Nó chỉ hoán đổi hai bản sao a, b bên trong hàm rồi hủy đi; x và y ở main() hoàn toàn KHÔNG đổi → in "3 8".',
        tip: 'So sánh trực tiếp với Slide 14: swapRef(int &a, int &b) mới in "8 3"!',
        distractors: 'A (8 3) là bẫy cực phổ biến vì nhìn tên hàm swap nên chủ quan bỏ qua thiếu dấu &.'
      }
    },
    {
      id: 43, cat: 2, bloom: 'Analyze', source: 'Ch6 Functions — Global Modified (No Shadowing)', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T10',
      codeLang: 'C++17',
      code: 'int x = 5;\nvoid h() {\n  x = 1;\n  x += 3;\n}\nint main() {\n  h();\n  x += 2;\n  cout << x;\n}',
      stem: 'Compare carefully with Revision Q05! What does THIS program print?',
      options: ['7', '6', '10', '4'],
      answer: 1,
      exp: {
        core: 'Khác với Q05, trong h() viết "x = 1;" (KHÔNG có từ khóa int!). Do đó h() trực tiếp sửa biến toàn cục x: từ 5 thành 1, rồi cộng 3 thành 4. Về main(), x += 2 nâng x lên 6.',
        tip: 'Có "int x = 1;" = tạo biến mới (global giữ nguyên). Chỉ "x = 1;" = ghi đè thẳng lên global!',
        distractors: 'A (7) là đáp án của Q05 khi có "int x = 1;" che biến toàn cục!'
      }
    },
    {
      id: 44, cat: 2, bloom: 'Apply', source: 'Ch6 Functions — Block Scope Shadowing', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T10',
      codeLang: 'C++17',
      code: 'int main() {\n  int a = 4;\n  {\n    int a = 9;\n    a++;\n  }\n  cout << a;\n}',
      stem: 'What does this code print?',
      options: ['10', '9', '4', '5'],
      answer: 2,
      exp: {
        core: 'Cặp ngoặc nhọn { } tạo ra một block scope mới. Biến int a = 9 bên trong che biến a = 4 bên ngoài, tăng lên 10 rồi bị hủy ngay khi ra khỏi dấu }. Lệnh cout << a in biến a của main() = 4.',
        tip: 'Phạm vi biến cục bộ sống đúng trong cặp ngoặc nhọn { } gần nhất chứa khai báo của nó.',
        distractors: 'A (10) quên rằng int a = 9 là biến cục bộ khác hoàn toàn.'
      }
    },
    {
      id: 45, cat: 2, bloom: 'Apply', source: 'Ch6 Functions — Return exits immediately', isRevision: false, isTrap: false, trapTier: null, trapId: null,
      codeLang: 'C++17',
      code: 'int check(int n) {\n  if (n > 0) return 10;\n  return 20;\n  return 30;\n}\nint main() { cout << check(5) + check(-2); }',
      stem: 'What does this program print?',
      options: ['30', '40', '50', '60'],
      answer: 0,
      exp: {
        core: 'Lệnh return lập tức gửi giá trị về và KẾT THÚC lời gọi hàm. check(5) gặp return 10 rồi thoát ngay; check(-2) bỏ qua if, gặp return 20 rồi thoát ngay (return 30 không bao giờ chạy). Tổng 10 + 20 = 30.',
        tip: 'Ngay khi gặp return đầu tiên, toàn bộ code phía sau trong hàm đó bị bỏ qua.',
        distractors: 'B/C/D cộng nhầm return 30.'
      }
    },
    {
      id: 46, cat: 2, bloom: 'Apply', source: 'Ch6 Functions — Reference Aliasing Same Variable', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T09',
      codeLang: 'C++17',
      code: 'void mix(int &a, int &b) {\n  a += 3;\n  b *= 2;\n}\nint main() {\n  int k = 4;\n  mix(k, k);\n  cout << k;\n}',
      stem: 'What does this program print when the SAME variable k is passed to both reference parameters?',
      options: ['8', '14', '11', '7'],
      answer: 1,
      exp: {
        core: 'Cả a và b đều là bí danh trỏ tới CÙNG một biến k! Ban đầu k = 4. Dòng a += 3 đổi k thành 7 (do đó b cũng đang nhìn thấy 7!). Tiếp theo b *= 2 nhân k lên 14!',
        tip: 'Bẫy aliasing: hai tham chiếu & trỏ cùng 1 biến thì thay đổi ở tham số đầu lập tức cập nhật giá trị của tham số sau!',
        distractors: 'C (11 = 4*2 + 3) hoặc A (8) tính như thể b vẫn giữ giá trị ban đầu 4.'
      }
    },
    {
      id: 47, cat: 2, bloom: 'Analyze', source: 'Ch6 Functions — Integer Division Inside Double Function', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T02',
      codeLang: 'C++17',
      code: 'double avg(int a, int b) {\n  return (a + b) / 2;\n}\nint main() {\n  cout << avg(3, 4);\n}',
      stem: 'Compare with Slide 13! What does THIS version of avg(3, 4) print?',
      options: ['3.5', '3', '4', '3.05'],
      answer: 1,
      exp: {
        core: 'Ở Slide 13 thầy viết (a + b) / 2.0 nên ra 3.5. Ở đây viết (a + b) / 2: cả (3+4)=7 và 2 đều là int ⇒ chia nguyên ra 3 trước khi ép thành double trả về! cout in ra "3".',
        tip: 'Kiểu trả về double của hàm KHÔNG cứu được phép chia nguyên (a + b) / 2 bên trong return!',
        distractors: 'A (3.5) là đáp án của phiên bản đúng chia cho 2.0.'
      }
    },
    {
      id: 48, cat: 2, bloom: 'Analyze', source: 'Ch6 Functions — Reference Parameter Cannot Bind Literal', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T09',
      codeLang: 'C++17',
      code: 'void inc(int &x) { x++; }\nint main() {\n  inc(5);\n}',
      stem: 'What happens when compiling this program?',
      options: [
        'It compiles and does nothing.',
        'It fails to compile because a non-const reference parameter (int &x) cannot bind to a literal constant like 5.',
        'It compiles and changes the constant 5 into 6.',
        'It prints 6.'
      ],
      answer: 1,
      exp: {
        core: 'Tham số tham chiếu không hằng (int &x) cần một biến có địa chỉ bộ nhớ (lvalue) để làm bí danh và sửa đổi. Hằng số 5 không phải là biến nên trình biên dịch báo lỗi!',
        tip: 'Gọi hàm có tham chiếu int &x bắt buộc phải truyền tên BIẾN (lvalue), không được truyền hằng số (5) hay biểu thức (a + b)!',
        distractors: 'A sai vì C++ cấm gắn non-const reference vào rvalue/literal.'
      }
    },
    {
      id: 49, cat: 2, bloom: 'Apply', source: 'Ch6 Functions — Argument Matching by Position', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T09',
      codeLang: 'C++17',
      code: 'int sub(int a, int b) { return a - b; }\nint main() {\n  int a = 2, b = 10;\n  cout << sub(b, a);\n}',
      stem: 'What does this program print?',
      options: ['-8', '8', '12', 'Compile error (name clash)'],
      answer: 1,
      exp: {
        core: 'Đối số được ghép với tham số theo VỊ TRÍ, không phải theo tên biến! sub(b, a) truyền b=10 vào tham số đầu (a của sub) và a=2 vào tham số thứ hai (b của sub) → trả về 10 - 2 = 8.',
        tip: 'Slide 13: "Arguments are matched to parameters by position." Đừng bị tên biến trùng ngược nhau đánh lừa!',
        distractors: 'A (-8) bị lừa bởi tên biến a, b trong main() trùng ngược với tham số hàm.'
      }
    },
    {
      id: 50, cat: 2, bloom: 'Apply', source: 'Ch6 Functions — Recursive Call Count', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T14',
      codeLang: 'C++17',
      code: 'int calls = 0;\nint fib(int n) {\n  calls++;\n  if (n <= 1) return n;\n  return fib(n - 1) + fib(n - 2);\n}\nint main() { fib(3); cout << calls; }',
      stem: 'How many times is fib() called in total when running fib(3)?',
      options: ['3', '4', '5', '6'],
      answer: 2,
      exp: {
        core: 'Cây lời gọi của fib(3): fib(3) gọi fib(2) và fib(1). fib(2) gọi tiếp fib(1) và fib(0). Tổng cộng: fib(3), fib(2), fib(1), fib(0), fib(1) ⇒ 5 lời gọi!',
        tip: 'Với đệ quy phân nhánh, luôn vẽ cây đầy đủ và đếm TỔNG SỐ NÚT (kể cả gốc và các lá base case)!',
        distractors: 'A (3) đếm nhầm bằng giá trị n; B (4) quên đếm chính lời gọi gốc fib(3).',
        trace: [['Nút gọi', 'Trả về', 'calls tích lũy'], ['fib(3)', 'fib(2)+fib(1)', '1'], ['fib(2)', 'fib(1)+fib(0)', '2'], ['fib(1)', '1', '3'], ['fib(0)', '0', '4'], ['fib(1)', '1', '5']]
      }
    },
    {
      id: 51, cat: 2, bloom: 'Remember', source: 'Ch6 Functions — void Function Usage', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T13',
      stem: 'Given void greet() { cout << "Hi"; }, which statement inside main() is INVALID in C++17?',
      options: [
        'greet();',
        'int x = greet();',
        'for (int i = 0; i < 2; i++) greet();',
        'if (true) greet();'
      ],
      answer: 1,
      exp: {
        core: 'Hàm void không trả về bất kỳ giá trị nào, nên không thể gán lời gọi hàm void cho biến (int x = greet();) hoặc đặt trong biểu thức (cout << greet();).',
        tip: 'Slide 13: "A void function returns no value; a call that returns a value can be used inside an expression."',
        distractors: 'A, C, D đều gọi hàm void như một câu lệnh độc lập (hợp lệ).'
      }
    },
    {
      id: 52, cat: 2, bloom: 'Apply', source: 'Ch6 Functions — Static Inside Recursive Function', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T11',
      codeLang: 'C++17',
      code: 'int countUp(int n) {\n  static int total = 0;\n  if (n == 0) return total;\n  total += n;\n  return countUp(n - 1);\n}\nint main() {\n  cout << countUp(3) << " " << countUp(2);\n}',
      stem: 'What does this program print? (Watch the static variable across BOTH main calls!)',
      options: ['6 3', '6 9', '3 2', '6 6'],
      answer: 1,
      exp: {
        core: 'Lần 1 countUp(3): total cộng 3+2+1 = 6 và trả về 6. Vì total là STATIC, nó KHÔNG reset về 0 khi gọi countUp(2)! Lần 2 countUp(2): total (đang là 6) cộng tiếp 2+1 = 9! In "6 9".',
        tip: 'Bẫy kết hợp static + đệ quy: sau lời gọi đầu tiên ở main(), biến static vẫn giữ nguyên giá trị cũ cho lời gọi thứ hai!',
        distractors: 'A (6 3) quên mất total là static nên tưởng lần 2 bắt đầu lại từ 0.'
      }
    },
    {
      id: 53, cat: 2, bloom: 'Apply', source: 'Ch6 Functions — Default Parameters', isRevision: false, isTrap: false, trapTier: null, trapId: null,
      codeLang: 'C++17',
      code: 'int add(int a, int b = 5) { return a + b; }\nint main() {\n  cout << add(3) << " " << add(3, 10);\n}',
      stem: 'What does this program print?',
      options: ['8 13', '3 13', '8 8', 'Compile error'],
      answer: 0,
      exp: {
        core: 'Tham số mặc định b = 5 được dùng khi lời gọi bỏ qua đối số thứ 2: add(3) = 3 + 5 = 8. Khi truyền đủ add(3, 10), b nhận 10 → 3 + 10 = 13.',
        tip: 'Tham số mặc định chỉ áp dụng khi người gọi không truyền giá trị tương ứng.',
        distractors: 'C sai vì đối số 10 ghi đè giá trị mặc định 5.'
      }
    },
    {
      id: 54, cat: 2, bloom: 'Apply', source: 'Ch6 Functions — Mixed Value, Reference & Return', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T09',
      codeLang: 'C++17',
      code: 'int calc(int a, int &b) {\n  a = a + b;\n  b = b * 2;\n  return a;\n}\nint main() {\n  int x = 3, y = 4;\n  int z = calc(x, y);\n  cout << x << " " << y << " " << z;\n}',
      stem: 'What does this program print?',
      options: ['7 8 7', '3 8 7', '3 4 7', '3 8 11'],
      answer: 1,
      exp: {
        core: 'x=3 truyền tham trị vào a; y=4 truyền tham chiếu vào b. Dòng a = a + b → a = 3 + 4 = 7 (x vẫn là 3). Dòng b = b * 2 → y = 8. Hàm trả về a = 7 gán vào z. In "3 8 7".',
        tip: 'Chú ý thứ tự 2 dòng trong hàm: a tính TRƯỚC khi b bị nhân đôi, và x không đổi vì không có &!',
        distractors: 'A nhầm x bị đổi thành 7; D nhầm a cộng b sau khi b đã nhân đôi.'
      }
    },
    {
      id: 55, cat: 2, bloom: 'Remember', source: 'Ch6 Functions — Formal vs Actual Parameters', isRevision: false, isTrap: false, trapTier: null, trapId: null,
      stem: 'In C++ terminology, what is the difference between formal parameters and actual arguments?',
      options: [
        'Formal parameters are variables listed in the function header; actual arguments are the expressions passed in a function call.',
        'Formal parameters must be constants; actual arguments must be global variables.',
        'Formal parameters only exist in void functions; actual arguments only exist in int functions.',
        'There is no difference; both terms refer only to the return value.'
      ],
      answer: 0,
      exp: {
        core: 'Tham số hình thức (formal parameters) là các biến khai báo trong đầu hàm (vd: int a, int &b). Đối số thực tế (actual arguments) là các giá trị/biến được truyền vào lúc gọi hàm (vd: bump(x, y)).',
        tip: 'Formal = trong định nghĩa hàm (header). Actual = trong lời gọi hàm (call).',
        distractors: 'B, C, D đều mô tả sai định nghĩa chuẩn của Chapter 6.'
      }
    },
    {
      id: 56, cat: 2, bloom: 'Apply', source: 'Ch6 Functions — Pass Array Element by Value vs Whole Array', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T12',
      codeLang: 'C++17',
      code: 'void setZero(int x) { x = 0; }\nint main() {\n  int arr[3] = {5, 6, 7};\n  setZero(arr[1]);\n  cout << arr[1];\n}',
      stem: 'Watch carefully! What does this program print?',
      options: ['0', '6', '5', 'Compile error'],
      answer: 1,
      exp: {
        core: 'Bẫy ngược siêu hiểm! Tuy arr là mảng, nhưng lời gọi setZero(arr[1]) chỉ truyền MỘT PHẦN TỬ ĐƠN (kiểu int) vào tham số truyền tham trị (int x — không có &)! Do đó chỉ bản sao x thành 0, còn arr[1] vẫn nguyên là 6!',
        tip: 'Truyền CẢ MẢNG (int a[]) → sửa được gốc. Truyền 1 PHẦN TỬ (arr[i]) vào (int x) → truyền tham trị (KHÔNG sửa gốc trừ khi dùng int &x)!',
        distractors: 'A (0) là bẫy thí sinh nhớ máy móc "cứ dính đến mảng là bị sửa".'
      }
    },
    {
      id: 57, cat: 2, bloom: 'Understand', source: 'Ch6 Functions — Global Initialization & Lifetime', isRevision: false, isTrap: false, trapTier: null, trapId: 'T10',
      stem: 'Which statement accurately compares the lifetime of a local automatic variable and a static local variable?',
      options: [
        'Both are destroyed as soon as the function returns.',
        'An automatic local is created and destroyed on every call; a static local is initialized once and lives until the program ends.',
        'A static local can be accessed directly by name from any other function in the file.',
        'An automatic local keeps its previous value unless explicitly set to 0.'
      ],
      answer: 1,
      exp: {
        core: 'Biến cục bộ thường (automatic) được tạo mới mỗi lần vào hàm và hủy khi thoát hàm. Biến static cục bộ khởi tạo 1 lần và tồn tại suốt thời gian chạy chương trình, nhưng phạm vi tên (scope) vẫn chỉ nằm trong hàm khai báo nó!',
        tip: 'Phân biệt 2 khái niệm: Scope (tầm vực tên) vs Lifetime (thời gian tồn tại). static local có scope cục bộ nhưng lifetime toàn chương trình!',
        distractors: 'C nhầm static local với biến toàn cục (global).'
      }
    },
    {
      id: 58, cat: 2, bloom: 'Apply', source: 'Ch6 Functions — Recursive Digit Sum', isRevision: false, isTrap: false, trapTier: null, trapId: 'T14',
      codeLang: 'C++17',
      code: 'int dsum(int n) {\n  if (n < 10) return n;\n  return (n % 10) + dsum(n / 10);\n}\nint main() { cout << dsum(3052); }',
      stem: 'What does this recursive function print?',
      options: ['10', '352', '2', '3'],
      answer: 0,
      exp: {
        core: 'dsum(3052) = 2 + dsum(305) = 2 + 5 + dsum(30) = 2 + 5 + 0 + dsum(3) = 2 + 5 + 0 + 3 = 10.',
        tip: 'Đây là phiên bản đệ quy của bài toán tính tổng chữ số (Revision Q02).',
        distractors: 'C/D chỉ trả về một chữ số đơn lẻ.'
      }
    },
    {
      id: 59, cat: 2, bloom: 'Apply', source: 'Ch6 Functions — Multiple Calls with Reference in Loop', isRevision: false, isTrap: true, trapTier: 'A', trapId: 'T09',
      codeLang: 'C++17',
      code: 'void step(int &v, int d) {\n  v += d;\n  d += 10;\n}\nint main() {\n  int total = 1, delta = 2;\n  for (int i = 0; i < 3; i++)\n    step(total, delta);\n  cout << total << " " << delta;\n}',
      stem: 'What does this program print?',
      options: ['7 2', '37 32', '7 32', '1 2'],
      answer: 0,
      exp: {
        core: 'v là tham chiếu tới total (nên total tăng thêm delta mỗi lượt), còn d là tham trị (nên d += 10 KHÔNG làm thay đổi delta ở main()!). Sau 3 lượt: total = 1 + 2 + 2 + 2 = 7, và delta vẫn là 2.',
        tip: 'Kiểm tra kỹ xem tham số thứ hai có & không trước khi nhân dồn qua các vòng lặp!',
        distractors: 'B (37 32) tưởng delta tăng lên 12, 22, 32 sau mỗi lượt gọi.'
      }
    },
    {
      id: 60, cat: 2, bloom: 'Apply', source: 'Ch6 Functions — Nested Function Evaluation with Reference', isRevision: false, isTrap: true, trapTier: 'S', trapId: 'T15',
      codeLang: 'C++17',
      code: 'int bump(int &x) { x += 2; return x; }\nint main() {\n  int a = 3;\n  int r1 = bump(a);\n  int r2 = bump(a);\n  cout << r1 << " " << r2 << " " << a;\n}',
      stem: 'What does this program print?',
      options: ['5 5 3', '5 7 7', '5 5 7', '3 5 7'],
      answer: 1,
      exp: {
        core: 'bump nhận tham chiếu &x: lần gọi 1 tăng a từ 3 lên 5 và trả về 5 (r1 = 5); lần gọi 2 tăng a từ 5 lên 7 và trả về 7 (r2 = 7). Cuối cùng a = 7 → in "5 7 7".',
        tip: 'Khi hàm có side-effect lên tham chiếu &, mỗi lần gọi nối tiếp sẽ nhận giá trị mới vừa bị sửa!',
        distractors: 'A quên dấu & nên tưởng a vẫn là 3.'
      }
    }
  ];
})(window);
