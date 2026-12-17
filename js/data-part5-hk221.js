/* ==========================================================================
   CO1005 Introduction to Computing — Part 5 (IDs 246–310)
   - IDs 246–295: Full HK221 Final Exam (Code 2211, 27-12-2022, 50 Questions)
                  Translated 100% into English + Official Solution 2211 keys
   - IDs 296–310: 15 Gap-Closing High-Trap Questions from Ngũ Âm Điện Toán
                  (CO1005 HK241 Review) — 100% English MCQs + VI–EN Exp
   ========================================================================== */
(function (global) {
  'use strict';

  global.CS_QUESTIONS_P5 = [
    // ==================== HK221 FINAL EXAM — CODE 2211 (Q01–Q50, IDs 246–295) ====================
    {
      id: 246, cat: 2, bloom: 'Apply', examSet: 'hk221', examQNum: 1,
      isTrap: true, trapTier: 'S', trapId: 'T55',
      source: 'HK221 Final Exam (Code 2211) — Q01',
      stem: 'What is the result of compiling and running the following C++ program?',
      code: '#include <iostream>\nusing namespace std;\nvoid car{\n    cout << "Audi R8";\n}\nint main() {\n    car();\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['Audi R8', 'Audi R8Audi R8', 'Compilation error', 'Runtime error'],
      answer: 2,
      exp: {
        core: 'Dòng `void car{` THIẾU cặp ngoặc tròn `()` sau tên hàm (đúng phải là `void car()`). Trình biên dịch báo lỗi cú pháp ngay lập tức (Compilation error).',
        tip: 'Mọi khai báo và định nghĩa hàm C++ đều BẮT BUỘC có cặp ngoặc tròn `()` dù không nhận tham số nào!',
        distractors: 'A/B bẫy người đọc lướt không để ý thiếu `()`; D sai vì lỗi cú pháp bị chặn ngay ở giai đoạn biên dịch, chương trình chưa kịp chạy.'
      }
    },
    {
      id: 247, cat: 1, bloom: 'Understand', examSet: 'hk221', examQNum: 2,
      isTrap: true, trapTier: 'S', trapId: 'T51',
      source: 'HK221 Final Exam (Code 2211) — Q02',
      stem: 'Which of the following C++ variable declaration statements causes a compilation ERROR?',
      options: [
        'int x, y, z = 1;',
        'int x = 0, y = 1, z;',
        'int x = 0, y, z = 1;',
        'int x = 0, y = z = 1;'
      ],
      answer: 3,
      exp: {
        core: 'Trong `int x = 0, y = z = 1;`, trình biên dịch phân tích từ trái sang phải: khi khởi tạo `y = z = 1`, biến `z` CHƯA ĐƯỢC KHAI BÁO (not declared in this scope) nên gây lỗi biên dịch!',
        tip: 'Không được viết gán chuỗi `y = z = 1` ngay trong câu lệnh khai báo nếu `z` chưa tồn tại trước đó. Phải viết `int x = 0, y = 1, z = 1;`.',
        distractors: 'A, B, C đều hợp lệ trong C++ (các biến không có `=` chỉ đơn giản là chưa được khởi tạo giá trị).'
      }
    },
    {
      id: 248, cat: 7, bloom: 'Remember', examSet: 'hk221', examQNum: 3, isLegacyArduino: true,
      source: 'HK221 Final Exam (Code 2211) — Q03',
      stem: 'On an Arduino Uno robot, to set a motor (e.g., the right motor) to maximum speed using analogWrite(pin, val), what value should val have?',
      options: ['255', '256', '0', '127'],
      answer: 0,
      exp: {
        core: 'Trên Arduino Uno (PWM 8-bit như giáo trình HK221), `analogWrite` nhận giá trị từ `0` (0% — dừng) đến `255` (100% — tốc độ tối đa). Lưu ý cho HK261: trên YOLO UNO Simulator (PWM 10-bit), dải giá trị tối đa là `1023`!',
        tip: 'Arduino Uno 8-bit PWM = `0..255` (max 255). YOLO UNO HK261 Simulator 10-bit PWM = `0..1023` (max 1023).',
        distractors: '256 bị tràn 8-bit (wrap về 0); 127 chỉ là ~50% tốc độ; 0 là tắt hẳn.'
      }
    },
    {
      id: 249, cat: 1, bloom: 'Analyze', examSet: 'hk221', examQNum: 4,
      isTrap: true, trapTier: 'A', trapId: 'T05',
      source: 'HK221 Final Exam (Code 2211) — Q04',
      stem: 'Consider a 4-digit year ABCD. A century year AB00 is a leap year if AB is divisible by 4 (i.e., ABCD is divisible by 400). Any other year is a leap year if it is divisible by 4. What is the MINIMUM number of conditional branches (if expressions) required to determine whether a year is a leap year?',
      options: ['1', '2', '3', '4'],
      answer: 0,
      exp: {
        core: 'Chỉ cần ĐÚNG 1 biểu thức điều kiện duy nhất trong 1 nhánh `if` bằng cách ghép toán tử logic: `if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0))` (kết hợp nhánh `else` không cần biểu thức điều kiện).',
        tip: 'Bài toán kiểm tra đúng/sai (boolean) luôn có thể gộp thành 1 nhánh `if (cond)` duy nhất nhờ `&&`, `||`, `!`.',
        distractors: '2 hoặc 3 nhánh là cách viết tách rời `if/else if`, chưa phải số nhánh có điều kiện tối thiểu.'
      }
    },
    {
      id: 250, cat: 1, bloom: 'Remember', examSet: 'hk221', examQNum: 5,
      source: 'HK221 Final Exam (Code 2211) — Q05',
      stem: 'Which of the following is a VALID identifier (variable name) in C++?',
      options: ['_Bai1', 'Bai@1', '1Bai 1', 'Bai 1'],
      answer: 0,
      exp: {
        core: 'Quy tắc đặt tên biến (identifier) trong C++: chỉ gồm chữ cái (`a–z`, `A–Z`), chữ số (`0–9`) và dấu gạch dưới (`_`), KHÔNG bắt đầu bằng chữ số, KHÔNG chứa khoảng trắng hay ký tự đặc biệt (`@`). Do đó `_Bai1` là hợp lệ duy nhất.',
        tip: 'Bắt đầu bằng `_` là hoàn toàn hợp lệ trong C++; bắt đầu bằng số hoặc có khoảng trắng / `@` đều lỗi biên dịch.',
        distractors: 'Bai@1 chứa `@`; 1Bai 1 vừa bắt đầu bằng số vừa có khoảng trắng; Bai 1 có khoảng trắng.'
      }
    },
    {
      id: 251, cat: 1, bloom: 'Understand', examSet: 'hk221', examQNum: 6,
      isTrap: true, trapTier: 'A', trapId: 'T06', noShuffleOpts: true,
      source: 'HK221 Final Exam (Code 2211) — Q06',
      stem: 'Identify the syntax errors in the following C++ do-while statement: `do stmt while exp` (where `do` and `while` are keywords, `stmt` is a single statement, and `exp` is an expression):',
      options: [
        'Missing semicolon ; after exp',
        'Missing parentheses ( and ) around exp',
        'Missing braces { and } around stmt',
        'Both (A) and (B) are correct',
        '(A), (B), and (C) are all correct'
      ],
      answer: 3,
      exp: {
        core: 'Cú pháp chuẩn của `do-while` là `do stmt while (exp);`. Do đó câu trên thiếu cặp ngoặc tròn `(...)` quanh `exp` (B) VÀ thiếu dấu chấm phẩy `;` kết thúc sau `(exp)` (A). Với 1 lệnh đơn `stmt`, cặp ngoặc nhọn `{ }` KHÔNG bắt buộc!',
        tip: '`do-while` là vòng lặp DUY NHẤT bắt buộc có dấu `;` ở cuối `while (exp);`! Thân 1 lệnh đơn không bắt buộc có `{ }`.',
        distractors: 'Chọn (E) bị bẫy vì tưởng thân `do` bắt buộc phải có `{ }` ngay cả khi chỉ có 1 lệnh đơn.'
      }
    },
    {
      id: 252, cat: 2, bloom: 'Remember', examSet: 'hk221', examQNum: 7, noShuffleOpts: true,
      source: 'HK221 Final Exam (Code 2211) — Q07',
      stem: 'Which parameter passing method in a C++ function does NOT change the value of the original variable in main()?',
      options: [
        'Pass by value',
        'Pass by address / reference',
        'Both (A) and (B) are correct',
        'Both (A) and (B) are incorrect'
      ],
      answer: 0,
      exp: {
        core: 'Truyền bằng trị (Pass by value) tạo một bản sao cục bộ cho hàm, nên mọi thay đổi bên trong hàm không ảnh hưởng đến biến gốc ở `main()`. Truyền bằng địa chỉ/tham chiếu cho phép sửa trực tiếp ô nhớ của biến gốc.',
        tip: 'Value = Copy (gốc giữ nguyên). Reference (`&`) / Pointer (`*`) = Truy cập thẳng biến gốc.',
        distractors: 'B sai vì truyền địa chỉ/tham chiếu làm thay đổi trực tiếp biến gốc.'
      }
    },
    {
      id: 253, cat: 1, bloom: 'Remember', examSet: 'hk221', examQNum: 8,
      source: 'HK221 Final Exam (Code 2211) — Q08',
      stem: 'In a C++ `if ... else if ... else` construct, what is the maximum number of `else if` clauses that can appear?',
      options: ['1', '2', '4', 'Unlimited'],
      answer: 3,
      exp: {
        core: 'Chuỗi `if ... else if ... else` trong C++ cho phép có số lượng nhánh `else if` KHÔNG GIỚI HẠN (Unlimited), và tối đa 1 nhánh `else` ở cuối cùng.',
        tip: 'Chỉ có `else` cuối cùng là tối đa 1 lần; còn `else if` có thể viết bao nhiêu nhánh tùy ý.',
        distractors: 'Các con số 1, 2, 4 đều là phương án gây nhiễu.'
      }
    },
    {
      id: 254, cat: 1, bloom: 'Understand', examSet: 'hk221', examQNum: 9,
      source: 'HK221 Final Exam (Code 2211) — Q09',
      stem: 'Which types of expressions can be used as the condition inside a C++ `if` statement?',
      options: [
        'Arithmetic and logical expressions',
        'Logical and relational (comparison) expressions',
        'Relational (comparison) and arithmetic expressions',
        'Arithmetic, logical, and relational (comparison) expressions'
      ],
      answer: 3,
      exp: {
        core: 'Trong C++, điều kiện trong `if (cond)` chấp nhận CẢ 3 loại biểu thức: số học (vd `if (a - b)` hoặc `if (j % 2)` — khác 0 là true, 0 là false), luận lý (`&&`, `||`, `!`) và so sánh (`<`, `==`, `!=`, ...).',
        tip: 'Mọi biểu thức số học đều ép kiểu ngầm sang `bool`: `0` → `false`, mọi số khác `0` → `true`!',
        distractors: 'B là đáp án dễ chọn nhầm nhất nếu quen các ngôn ngữ chặt kiểu như Java/C# (không cho `if (x + 1)`).'
      }
    },
    {
      id: 255, cat: 1, bloom: 'Apply', examSet: 'hk221', examQNum: 10,
      diagram: 'hk221_q10_flowchart', isTrap: true, trapTier: 'S', trapId: 'T51',
      source: 'HK221 Final Exam (Code 2211) — Q10',
      stem: 'Given the flowchart below (read int a; if a is even: increment a by 1 then print a; otherwise: print a then increment a by 1), which C++ snippet is equivalent (for non-negative integer inputs)?',
      options: [
        'int a; cin >> a; if (a % 2 == 0) cout << a++; else cout << ++a;',
        'int a; cin >> a; if (a % 2 != 1) cout << ++a; else cout << a++;',
        'int a; cin >> a; if (a % 2 != 1) { a += 1; cout << a; } else { a =+ 1; cout << a; }',
        'int a; cin >> a; if (a % 2 == 0) { a += 1; cout << a; } else { cout << a; a =+ 1; }'
      ],
      answer: 1,
      exp: {
        core: 'Nhánh Đúng (chẵn): tăng `a` trước rồi in → `cout << ++a;`. Nhánh Sai (lẻ): in `a` trước rồi mới tăng → `cout << a++;`. Phương án B khớp chính xác (`a % 2 != 1` đúng với số chẵn không âm). Phương án D là BẪY CỰC GẮT: nhìn thoáng tưởng đúng nhưng nhánh `else` viết `a =+ 1;` (gán `a = +1`), KHÔNG phải `a += 1;`!',
        tip: 'Soi kính lúp giữa `+=` (cộng thêm) và `=+` (gán dấu dương)! Đồng thời nhớ `++a` = tăng trước in sau, `a++` = in trước tăng sau.',
        distractors: 'A bị đảo ngược `a++` và `++a`; C sai cả thứ tự in lẫn lỗi `a =+ 1`; D sập bẫy `a =+ 1` ở nhánh `else`.'
      }
    },
    {
      id: 256, cat: 3, bloom: 'Remember', examSet: 'hk221', examQNum: 11,
      trapId: 'T22',
      source: 'HK221 Final Exam (Code 2211) — Q11',
      stem: 'What does the acronym RISC stand for in computer architecture?',
      options: [
        'Reduced Instruction Set Computer',
        'Random Instruction Set Computer',
        'Rapid Instruction Set Computer',
        'Register Instruction Set Computer'
      ],
      answer: 0,
      exp: {
        core: 'RISC = Reduced Instruction Set Computer (Máy tính tập lệnh rút gọn — vd: ARM, RISC-V), đối lập với CISC = Complex Instruction Set Computer (vd: x86).',
        tip: 'R trong RISC = Reduced (rút gọn); C trong CISC = Complex (phức tạp).',
        distractors: 'Random / Rapid / Register đều là các từ nhiễu bắt đầu bằng chữ R.'
      }
    },
    {
      id: 257, cat: 2, bloom: 'Remember', examSet: 'hk221', examQNum: 12,
      source: 'HK221 Final Exam (Code 2211) — Q12',
      stem: 'What are the mandatory components required when declaring a function in C++?',
      options: [
        'Return type, function name',
        'Return type, function name, parameters',
        'Parameters, function name',
        'Parameters, variables'
      ],
      answer: 0,
      exp: {
        core: 'Khi khai báo hàm C++, hai thành phần BẮT BUỘC là kiểu trả về (return type, kể cả `void`) và tên hàm (function name) kèm cặp `()`. Danh sách tham số (parameters) là TÙY CHỌN — có thể rỗng như `void hello();`.',
        tip: 'Tham số có thể rỗng → KHÔNG phải phần bắt buộc! Bắt buộc chỉ có: Return type + Function name.',
        distractors: 'B là bẫy phổ biến nhất vì quên mất hàm không tham số (`void setup()`).'
      }
    },
    {
      id: 258, cat: 2, bloom: 'Remember', examSet: 'hk221', examQNum: 13,
      source: 'HK221 Final Exam (Code 2211) — Q13',
      stem: 'Which standard C++ library function returns the absolute value of an integer x?',
      options: ['abs(x)', 'sqrt(x)', 'cbrt(x)', 'floor(x)'],
      answer: 0,
      exp: {
        core: '`abs(x)` trả về giá trị tuyệt đối $|x|$ của số nguyên `x` (trong `<cstdlib>` / `<cmath>`).',
        tip: '`abs` = absolute value; `sqrt` = căn bậc 2; `cbrt` = căn bậc 3; `floor` = làm tròn xuống.',
        distractors: 'sqrt (căn bậc 2), cbrt (căn bậc 3), floor (làm tròn xuống số nguyên gần nhất ≤ x).'
      }
    },
    {
      id: 259, cat: 2, bloom: 'Analyze', examSet: 'hk221', examQNum: 14,
      isTrap: true, trapTier: 'S', trapId: 'T13',
      source: 'HK221 Final Exam (Code 2211) — Q14',
      stem: 'What is the result of compiling and running the following C++ program?',
      code: '#include <iostream>\nusing namespace std;\nvoid mani()\nvoid mani()\n{\n    cout << "hi";\n}\nint main()\n{\n    main();\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['hi', 'hihi', 'Compilation error', 'Runtime error'],
      answer: 2,
      exp: {
        core: 'Dòng 3 viết `void mani()` THIẾU dấu chấm phẩy `;` kết thúc prototype trước khi định nghĩa `void mani() { ... }` ở dòng 4 → trình biên dịch báo lỗi cú pháp ngay lập tức (Compilation error)! (Ngoài ra `main()` tự gọi `main()` cũng vi phạm chuẩn ISO C++ và sẽ tràn stack nếu biên dịch được).',
        tip: 'Luôn kiểm tra dấu `;` sau prototype và lỗi gõ nhầm tên hàm (`mani` vs `main`) trước khi trace!',
        distractors: 'D là bẫy nếu chỉ nhìn `main();` gọi đệ quy vô tận mà quên soi lỗi thiếu `;` ở dòng `void mani()`.'
      }
    },
    {
      id: 260, cat: 7, bloom: 'Remember', examSet: 'hk221', examQNum: 15,
      trapId: 'T48',
      source: 'HK221 Final Exam (Code 2211) — Q15',
      stem: 'Every Arduino IDE sketch must include two mandatory functions. What are they?',
      options: [
        'setup() and loop()',
        'build() and loop()',
        'loop() and build()',
        'setup() and build()'
      ],
      answer: 0,
      exp: {
        core: 'Mọi chương trình Arduino / YOLO UNO bắt buộc phải có hai hàm: `void setup()` (chạy đúng 1 lần lúc khởi động) và `void loop()` (lặp vô tận).',
        tip: 'C++ chuẩn cần `int main()`, còn Arduino/YOLO UNO cần `void setup()` + `void loop()`.',
        distractors: '`build()` không phải hàm chuẩn của Arduino.'
      }
    },
    {
      id: 261, cat: 2, bloom: 'Apply', examSet: 'hk221', examQNum: 16,
      isTrap: true, trapTier: 'A', trapId: 'T09',
      source: 'HK221 Final Exam (Code 2211) — Q16',
      stem: 'What is the output of the following C++ program?',
      code: '#include <iostream>\nusing namespace std;\nvoid fun(int x, int y)\n{\n    x = 20;\n    y = 10;\n}\nint main()\n{\n    int x = 10;\n    fun(x, x);\n    cout << x;\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['10', '20', 'Compilation error', 'Runtime error'],
      answer: 0,
      exp: {
        core: 'Cả hai tham số `int x` và `int y` của `fun` đều truyền theo THAM TRỊ (không có dấu `&`). Việc truyền `fun(x, x)` hoàn toàn hợp lệ và chỉ tạo 2 bản sao riêng biệt; biến `x = 10` trong `main()` không hề thay đổi → in `10`.',
        tip: 'Không có `&` trong tham số → biến gốc ở `main()` giữ nguyên 100%!',
        distractors: '20 là bẫy nếu tưởng `x = 20` đổi biến `x` ở `main()`; Compilation error là bẫy nếu tưởng không được truyền cùng biến `x` hai lần.'
      }
    },
    {
      id: 262, cat: 1, bloom: 'Remember', examSet: 'hk221', examQNum: 17,
      trapId: 'T54',
      source: 'HK221 Final Exam (Code 2211) — Q17',
      stem: 'Given two integer variables `a` and `b`, which statement prints both values `a` and `b` to the screen?',
      options: [
        'cout << "Two numbers are: a, b";',
        'cout << "Two numbers are: " << a + b;',
        'cout << "Two numbers are: " << a, b;',
        'cout << "Two numbers are: " << a << b;'
      ],
      answer: 3,
      exp: {
        core: 'Để in lần lượt nhiều giá trị với `cout`, phải nối liên tiếp bằng toán tử chèn dòng `<<`: `cout << "Two numbers are: " << a << b;`.',
        tip: 'Mỗi giá trị in ra bằng `cout` đều phải có toán tử `<<` đứng trước — KHÔNG dùng dấu phẩy `,`!',
        distractors: 'A in chuỗi chữ "a, b" theo nghĩa đen; B in tổng `a + b`; C dùng toán tử dấu phẩy `,` nên chỉ in `a` rồi bỏ qua `b`.'
      }
    },
    {
      id: 263, cat: 1, bloom: 'Understand', examSet: 'hk221', examQNum: 18, noShuffleOpts: true,
      source: 'HK221 Final Exam (Code 2211) — Q18',
      stem: 'Which statement is TRUE about the following C++ code fragment?',
      code: 'int i = 0;\nwhile (i < 10) {\n    if (i == 5) break;\n    cout << i;\n    i++;\n}',
      codeLang: 'C++17',
      options: [
        'Equivalent to: for (int i = 0; i < 10; ) { if (i == 5) break; cout << i; i++; }',
        'Equivalent to: for (int i = 0; i < 10; i++) { if (i == 5) break; cout << i; }',
        'Prints 01234',
        'Both (A) and (C) are correct',
        '(A), (B), and (C) are all correct'
      ],
      answer: 4,
      exp: {
        core: 'Vòng lặp chạy với `i = 0, 1, 2, 3, 4` (in `01234`), đến `i = 5` gặp `break` thì thoát hẳn vòng lặp. Vì dùng `break` (chứ không phải `continue` như Q43!), cả vòng `for` ở (A) và (B) đều cho kết quả giống hệt và đều dừng ngay ở `i == 5` → (A), (B), (C) đều đúng!',
        tip: 'Phân biệt cực kỹ cặp bài kinh điển HK221: Q18 dùng `break` (cả A, B, C đều đúng) vs Q43 dùng `continue` (`while` lặp vô tận nên B sai!).',
        distractors: 'Chọn D là do nhầm với trường hợp `continue` ở Q43.'
      }
    },
    {
      id: 264, cat: 1, bloom: 'Remember', examSet: 'hk221', examQNum: 19,
      source: 'HK221 Final Exam (Code 2211) — Q19',
      stem: 'Which header/library contains the `cout` output stream object?',
      options: ['iostream.h', 'conio.h', 'stdio.h', 'dos.h'],
      answer: 0,
      exp: {
        core: '`cout` và `cin` nằm trong thư viện `iostream` (chuẩn C++ hiện đại viết `#include <iostream>`, một số đề cũ vẫn ghi `iostream.h`).',
        tip: 'Nhớ: `cout`/`cin` → `<iostream>`; `printf`/`scanf` (C) → `<stdio.h>`; `setprecision`/`setw` → `<iomanip>`.',
        distractors: '`stdio.h` là thư viện nhập xuất của C (`printf/scanf`), không chứa `cout`.'
      }
    },
    {
      id: 265, cat: 1, bloom: 'Understand', examSet: 'hk221', examQNum: 20,
      source: 'HK221 Final Exam (Code 2211) — Q20',
      stem: 'What does the following C++ code print?',
      code: '#include <iostream>\nusing namespace std;\nint main()\n{\n    if (0)\n        cout << "Hi";\n    else\n        cout << "Hello";\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['Hi', 'Hello', 'Compilation error', 'Runtime error'],
      answer: 1,
      exp: {
        core: 'Trong C++, giá trị số nguyên `0` tương đương với `false`. Do đó nhánh `if (0)` bị bỏ qua và nhánh `else` chạy → in `Hello`.',
        tip: '`0` = `false`; mọi giá trị khác `0` (kể cả số âm như `-1`) = `true`.',
        distractors: 'Compilation error là bẫy nếu tưởng C++ không cho đặt số `0` làm điều kiện `if`.'
      }
    },
    {
      id: 266, cat: 7, bloom: 'Apply', examSet: 'hk221', examQNum: 21, isLegacyArduino: true, noShuffleOpts: true,
      source: 'HK221 Final Exam (Code 2211) — Q21',
      stem: 'On an Arduino Uno (8-bit PWM range 0–255), which statement sets a motor on pin 9 to approximately 50% of its maximum speed?',
      options: ['ledOn(9, 0.5)', 'digitalWrite(9, 128)', 'analogWrite(9, 127)', 'All of the above'],
      answer: 2,
      exp: {
        core: 'Để điều chỉnh tốc độ động cơ bằng PWM trên Arduino Uno (0–255), ta dùng `analogWrite(pin, value)`. Mức ~50% của 255 là `127` (hoặc 128) → `analogWrite(9, 127)`. (Trên YOLO UNO HK261 Simulator 0–1023, 50% là `~512`).',
        tip: '`digitalWrite` chỉ xuất 2 mức HIGH/LOW (bật/tắt 100%), muốn điều tốc 50% phải dùng `analogWrite`!',
        distractors: '`ledOn` không tồn tại; `digitalWrite(9, 128)` coi mọi số khác 0 là HIGH (100% tốc độ).'
      }
    },
    {
      id: 267, cat: 1, bloom: 'Remember', examSet: 'hk221', examQNum: 22,
      source: 'HK221 Final Exam (Code 2211) — Q22',
      stem: 'How many basic forms of the `if` statement exist in C++ (excluding nested `if` statements)?',
      options: ['1', '2', '3', '4'],
      answer: 2,
      exp: {
        core: 'Theo giáo trình Nhập môn Điện toán (CO1005), câu lệnh rẽ nhánh `if` có 3 dạng cơ bản (không tính lồng nhau): (1) `if`, (2) `if ... else`, và (3) `if ... else if ... else`.',
        tip: '3 dạng `if`: đơn (`if`), hai nhánh (`if-else`), nhiều nhánh (`if-else if-else`).',
        distractors: 'Dễ nhầm thành 2 (quên `else if`) hoặc 4 (tính nhầm `nested if` hoặc `switch`).'
      }
    },
    {
      id: 268, cat: 1, bloom: 'Apply', examSet: 'hk221', examQNum: 23,
      source: 'HK221 Final Exam (Code 2211) — Q23',
      stem: 'Choose the correct expressions to fill in lines 8 and 9 so the C++ code computes n! = 1 × 2 × ... × n (for n >= 1):',
      code: 'int i = 1, n;\nint gt = 1;\ncin >> n;\nif (n > 1) {\n    while (________) {   // line 8\n        gt = ________;   // line 9\n        i++;\n    }\n}\ncout << gt;',
      codeLang: 'C++17',
      options: [
        'line 8: i < n,   line 9: i * gt',
        'line 8: i <= n,  line 9: i * gt',
        'line 8: i < n,   line 9: n * gt',
        'line 8: i <= n,  line 9: n * gt',
        'line 8: i < n,   line 9: i * n'
      ],
      answer: 1,
      exp: {
        core: 'Biến chạy `i` bắt đầu từ `1` và phải nhân ĐẾN CẢ `n` (bao gồm `i == n`), nên điều kiện lặp phải là `i <= n` và phép nhân tích lũy là `gt = i * gt`. Thử `n = 4`: `gt = 1×1×2×3×4 = 24`.',
        tip: 'Luôn thử tay với `n = 3`: nếu dùng `i < n` sẽ chỉ tính `1×2 = 2` (thiếu nhân `3`)!',
        distractors: 'A tính `(n-1)!`; C/D nhân `n` lặp lại nên ra `n^n` hoặc `n^(n-1)`; E không tích lũy `gt`.'
      }
    },
    {
      id: 269, cat: 2, bloom: 'Remember', examSet: 'hk221', examQNum: 24,
      source: 'HK221 Final Exam (Code 2211) — Q24',
      stem: 'If a parameter in a C++ function parameter list is declared as a constant (`const`), then:',
      options: [
        'It can be modified inside the function',
        'It cannot be modified inside the function',
        'An error always occurs when calling the function',
        'A segmentation fault occurs'
      ],
      answer: 1,
      exp: {
        core: 'Từ khóa `const` ở tham số (vd: `void f(const int x)` hoặc `const int &x`) cấm hàm thay đổi giá trị tham số đó; nếu cố gán lại bên trong hàm sẽ báo lỗi biên dịch.',
        tip: '`const` = read-only (chỉ đọc, không thể sửa đổi bên trong hàm).',
        distractors: 'Khai báo `const` hoàn toàn hợp lệ và là best practice — không gây lỗi nếu chỉ đọc.'
      }
    },
    {
      id: 270, cat: 2, bloom: 'Remember', examSet: 'hk221', examQNum: 25,
      trapId: 'T13',
      source: 'HK221 Final Exam (Code 2211) — Q25',
      stem: 'Which punctuation symbol is used to terminate a C++ function prototype declaration?',
      options: [':', ')', ';', ']'],
      answer: 2,
      exp: {
        core: 'Khai báo hàm nguyên mẫu (function prototype) kết thúc bằng dấu chấm phẩy `;`, ví dụ: `int sum(int, int);`.',
        tip: 'Prototype kết thúc bằng `;`; còn định nghĩa hàm (definition) theo sau bởi khối thân `{ ... }` và không cần `;`.',
        distractors: 'Dấu `)` chỉ đóng danh sách tham số, vẫn phải có `;` phía sau.'
      }
    },
    {
      id: 271, cat: 1, bloom: 'Apply', examSet: 'hk221', examQNum: 26,
      isTrap: true, trapTier: 'S', trapId: 'T49',
      source: 'HK221 Final Exam (Code 2211) — Q26',
      stem: 'What is the exact output printed by the following C++ program?',
      code: '#include <iostream>\nusing namespace std;\nint main() {\n    int num1, num2;\n    num1 = 17.87;\n    num2 = num1 % 4;\n    cout << num1 << ", " << num2 << endl;\n    cout << num1++ << ", " << ++num2 << endl;\n    num1 -= num2;\n    num2 *= 3;\n    cout << num1 << ", " << num2 << endl;\n    num1 /= --num2;\n    cout << num1 << ", " << num2 << endl;\n    return 0;\n}',
      codeLang: 'C++17',
      options: [
        '17, 1  |  17, 2  |  16, 6  |  3, 5',
        '18, 2  |  18, 3  |  16, 9  |  2, 8',
        '17, 1  |  18, 1  |  16, 3  |  3, 4',
        '18, 2  |  18, 3  |  15, 9  |  1, 8'
      ],
      answer: 0,
      exp: {
        core: 'Câu tổng hợp 4 bẫy kinh điển: (1) `int num1 = 17.87` CẮT CỤT (truncate) thành `17`, KHÔNG làm tròn thành 18 → `num2 = 17 % 4 = 1` (dòng 1: `17, 1`). (2) `num1++` in `17` rồi tăng lên 18; `++num2` tăng lên `2` rồi in `2` (dòng 2: `17, 2`). (3) `num1 -= 2` → `16`; `num2 *= 3` → `6` (dòng 3: `16, 6`). (4) `--num2` giảm thành `5`; chia nguyên `16 / 5 = 3` (dòng 4: `3, 5`).',
        trace: [
          ['Step', 'num1', 'num2', 'Printed line'],
          ['num1 = 17.87; num2 = num1 % 4', '17', '1', '17, 1'],
          ['cout << num1++ << ", " << ++num2', '17→18', '1→2', '17, 2'],
          ['num1 -= num2; num2 *= 3', '16', '6', '16, 6'],
          ['num1 /= --num2', '16/5 = 3', '5', '3, 5']
        ],
        tip: 'Gán số thực vào `int` LUÔN cắt bỏ phần thập phân (17.87 → 17), không bao giờ làm tròn!',
        distractors: 'B/D sập bẫy làm tròn 17.87 thành 18; C nhầm lẫn giữa tiền tố `++` và hậu tố `++`.'
      }
    },
    {
      id: 272, cat: 1, bloom: 'Apply', examSet: 'hk221', examQNum: 27,
      isTrap: true, trapTier: 'S', trapId: 'T50',
      source: 'HK221 Final Exam (Code 2211) — Q27',
      stem: 'What does the following C++ code print?',
      code: '#include <iostream>\nusing namespace std;\nint main()\n{\n    int x = 6; int y = 4;\n    if (x > 5)\n    if (y > 5)\n    cout << x;\n    else\n    cout << y;\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['6', '4', 'Nothing is printed', 'Compilation error'],
      answer: 1,
      exp: {
        core: 'Quy tắc Dangling `else`: `else` LUÔN gắn với lệnh `if` gần nhất chưa có `else` (`if (y > 5)`). Vì `x > 5` (6 > 5) là TRUE → đi vào `if (y > 5)`; vì `y > 5` (4 > 5) là FALSE → chạy nhánh `else` → in `y` = `4`!',
        tip: 'Khi không có `{ }`, ghép cặp `else` với `if` gần nhất đứng ngay trên nó.',
        distractors: 'C ("Nothing is printed") là bẫy nếu ghép nhầm `else` với `if (x > 5)`.'
      }
    },
    {
      id: 273, cat: 1, bloom: 'Apply', examSet: 'hk221', examQNum: 28,
      isTrap: true, trapTier: 'S', trapId: 'T08',
      source: 'HK221 Final Exam (Code 2211) — Q28',
      stem: 'What does the following C++ program print?',
      code: '#include <iostream>\n#include <string>\nusing namespace std;\nint main()\n{\n    string str1("The quick brown fox jumps over the lazy dog");\n    string str2(str1, 10, 20);\n    string str3(str2, 10);\n    cout << str3;\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['brown fox', 'fox jumps', 'jumps over', 'lazy dog'],
      answer: 2,
      exp: {
        core: 'Constructor `string str2(str1, pos, len)` cắt từ chỉ số `pos` (đánh từ 0, tính cả khoảng trắng!) và lấy ĐÚNG `len` ký tự. Trong `str1`, vị trí `10` là chữ `b` của `"brown"`; lấy 20 ký tự (chỉ số 10..29) được `str2 = "brown fox jumps over"`. Sau đó `string str3(str2, 10)` lấy từ chỉ số `10` của `str2` (`"brown fox "` dài đúng 10 ký tự!) đến hết → `"jumps over"`.',
        trace: [
          ['String', 'Slice rule', 'Result'],
          ['str1[0..9]', '10 chars', '"The quick "'],
          ['str2(str1, 10, 20)', 'pos 10, len 20', '"brown fox jumps over"'],
          ['str3(str2, 10)', 'pos 10 to end', '"jumps over"']
        ],
        tip: 'Luôn đếm cả dấu cách (space)! `"The quick "` = 3+1+5+1 = 10 ký tự; `"brown fox "` = 5+1+3+1 = 10 ký tự!',
        distractors: 'Quên đếm khoảng trắng sẽ lệch vị trí sang `fox jumps` hoặc `brown fox`.'
      }
    },
    {
      id: 274, cat: 7, bloom: 'Remember', examSet: 'hk221', examQNum: 29,
      source: 'HK221 Final Exam (Code 2211) — Q29',
      stem: 'What does the statement `pinMode(pinLED, OUTPUT);` do in Arduino?',
      options: [
        'Configures pinLED as an input pin',
        'Configures pinLED as an output pin',
        'Turns off the LED',
        'Turns on the LED'
      ],
      answer: 1,
      exp: {
        core: '`pinMode(pin, mode)` thiết lập chế độ hoạt động cho chân số là đầu vào (`INPUT` / `INPUT_PULLUP`) hoặc đầu ra (`OUTPUT`). Lệnh này CHỈ cấu hình chiều chân, không tự bật hay tắt LED.',
        tip: '`pinMode` = chọn chiều INPUT/OUTPUT (thường đặt trong `setup()`); `digitalWrite` mới là lệnh bật/tắt mức HIGH/LOW.',
        distractors: 'C và D là chức năng của `digitalWrite(pinLED, LOW/HIGH)`, không phải `pinMode`.'
      }
    },
    {
      id: 275, cat: 1, bloom: 'Remember', examSet: 'hk221', examQNum: 30,
      source: 'HK221 Final Exam (Code 2211) — Q30',
      stem: 'Consider the following four tokens: `if`, `IF`, `iff`, `If`. How many of them are valid C++ branching keywords?',
      options: ['1', '2', '3', '4'],
      answer: 0,
      exp: {
        core: 'C++ phân biệt chữ hoa và chữ thường (case-sensitive). Chỉ có duy nhất từ khóa viết thường hoàn toàn `if` là từ khóa hợp lệ (`IF`, `If`, `iff` đều không phải từ khóa C++).',
        tip: 'Tất cả từ khóa chuẩn trong C++ (`if`, `else`, `for`, `while`, `return`, `int`...) đều viết chữ thường 100%!',
        distractors: 'Chọn 2 hoặc 3 là do quên C++ phân biệt hoa/thường.'
      }
    },
    {
      id: 276, cat: 1, bloom: 'Apply', examSet: 'hk221', examQNum: 31,
      isTrap: true, trapTier: 'S', trapId: 'T50',
      source: 'HK221 Final Exam (Code 2211) — Q31',
      stem: 'What does the following C++ code print? (Watch the indentation trap carefully!)',
      code: '#include <iostream>\nusing namespace std;\nint main()\n{\n    int a = 3, b = 2, c = 3, d = 5;\n    if (a > b)\n        if (a > c)\n            d = a;\n    else if (b > 4)\n        d = b;\n    else\n        d = c;\n    cout << d;\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['2', '4', '3', 'Compilation error'],
      answer: 2,
      exp: {
        core: 'Bẫy Dangling `else` kết hợp thụt lề đánh lừa! Dù `else if (b > 4)` và `else` được thụt thẳng hàng với `if (a > b)`, C++ KHÔNG dùng thụt lề — chúng gắn với lệnh `if (a > c)` gần nhất ở bên trong! Trace: `a > b` (3 > 2) TRUE → vào trong; `a > c` (3 > 3) FALSE → kiểm tra `else if (b > 4)` (2 > 4) FALSE → chạy `else` → `d = c = 3` → in `3`.',
        tip: 'Bỏ qua hoàn toàn khoảng trắng thụt đầu dòng! Ghép `else if` và `else` với `if` gần nhất bên trên.',
        distractors: 'Nếu nhìn theo thụt lề sẽ tưởng `d` giữ nguyên `5` (không có trong đáp án) hoặc nhầm sang `2`.'
      }
    },
    {
      id: 277, cat: 7, bloom: 'Remember', examSet: 'hk221', examQNum: 32,
      source: 'HK221 Final Exam (Code 2211) — Q32',
      stem: 'In Industry 4.0, what is the name of the interconnected network of physical devices, sensors, and embedded systems?',
      options: [
        'Internet of Machines',
        'Internet of Things',
        'Internet of People',
        'Internet of Everything'
      ],
      answer: 1,
      exp: {
        core: 'Internet of Things (IoT — Internet vạn vật) là trụ cột mạng lưới kết nối các thiết bị vật lý, cảm biến và vi điều khiển trong Cách mạng Công nghiệp 4.0.',
        tip: 'IoT = Internet of Things.',
        distractors: 'Internet of Machines / People / Everything không phải thuật ngữ chuẩn cho trụ cột này trong giáo trình CO1005.'
      }
    },
    {
      id: 278, cat: 1, bloom: 'Apply', examSet: 'hk221', examQNum: 33,
      trapId: 'T02',
      source: 'HK221 Final Exam (Code 2211) — Q33',
      stem: 'What is the output of the following C++ code fragment?',
      code: 'int a = 241;\ncout << (a % 100) / 10;',
      codeLang: 'C++17',
      options: ['0', '1', '2', '4'],
      answer: 3,
      exp: {
        core: '`241 % 100 = 41` (lấy 2 chữ số cuối), sau đó chia nguyên `41 / 10 = 4` (tách chữ số hàng chục).',
        tip: 'Mẹo tách chữ số của số nguyên `a`: hàng đơn vị = `a % 10`, hàng chục = `(a / 10) % 10` hoặc `(a % 100) / 10`.',
        distractors: '1 là hàng đơn vị (`a % 10`); 2 là hàng trăm (`a / 100`).'
      }
    },
    {
      id: 279, cat: 7, bloom: 'Remember', examSet: 'hk221', examQNum: 34,
      trapId: 'T48',
      source: 'HK221 Final Exam (Code 2211) — Q34',
      stem: 'In the Arduino IDE, which function repeatedly executes the instructions inside it for as long as the board remains powered?',
      options: ['setup()', 'None of the above', 'loop()', 'main()'],
      answer: 2,
      exp: {
        core: 'Hàm `loop()` chạy lặp đi lặp lại liên tục sau khi `setup()` hoàn tất, cho đến khi mạch mất nguồn hoặc reset.',
        tip: '`setup()` = chạy 1 lần lúc khởi động; `loop()` = lặp vô tận khi còn điện.',
        distractors: '`setup()` chỉ chạy 1 lần; người lập trình Arduino sketch không tự viết `main()`.'
      }
    },
    {
      id: 280, cat: 1, bloom: 'Analyze', examSet: 'hk221', examQNum: 35,
      isTrap: true, trapTier: 'S', trapId: 'T49',
      source: 'HK221 Final Exam (Code 2211) — Q35',
      stem: 'What is the result of executing the following C++ program?',
      code: '#include <iostream>\nusing namespace std;\nint main()\n{\n    int i = 0;\n    while (i++ < 10) ;\n    cout << i;\n    return 0;\n}',
      codeLang: 'C++17',
      options: [
        'The while loop runs infinitely',
        'The while loop causes a compilation error',
        'It prints 10',
        'It prints 11',
        'It prints 9'
      ],
      answer: 3,
      exp: {
        core: 'Bẫy kinh điển S-Tier! Dấu `;` sau `while (i++ < 10) ;` tạo thân rỗng hợp lệ. Khi `i = 9`: `9 < 10` TRUE và `i` tăng thành `10`. Ở lần kiểm tra tiếp theo khi `i = 10`: phép so sánh `10 < 10` trả về FALSE để thoát vòng lặp, NHƯNG toán tử hậu tố `i++` VẪN TĂNG `i` LÊN `11`! Vì vậy `cout << i` in `11`!',
        trace: [
          ['Check #', 'i before check', 'Condition (old i < 10)', 'i after i++'],
          ['10th', '9', '9 < 10 (true)', '10'],
          ['11th (exit)', '10', '10 < 10 (false → exit)', '11 (printed!)']
        ],
        tip: 'Công thức phản xạ: `while (i++ < N);` luôn kết thúc với `i == N + 1` (khác với `while (++i < N);` kết thúc với `i == N`)!',
        distractors: 'C ("It prints 10") là đáp án sập bẫy của hơn 70% thí sinh vì quên `i++` vẫn chạy ở lần kiểm tra FALSE cuối cùng!'
      }
    },
    {
      id: 281, cat: 1, bloom: 'Understand', examSet: 'hk221', examQNum: 36,
      source: 'HK221 Final Exam (Code 2211) — Q36',
      stem: 'When a `continue` statement is executed inside the body of a `do-while` loop, what is executed next?',
      options: [
        'The first statement of the do-while body',
        'The last statement of the do-while body',
        'The loop condition expression of the do-while loop',
        'The statement immediately after the do-while loop'
      ],
      answer: 2,
      exp: {
        core: 'Khi gặp `continue` trong thân vòng `do-while`, phần còn lại của thân lặp bị bỏ qua và chương trình nhảy thẳng xuống kiểm tra BIỂU THỨC ĐIỀU KIỆN `while (cond)` ở cuối vòng lặp!',
        tip: '`continue` trong `while`/`do-while` → nhảy tới điều kiện; trong `for` → nhảy tới bước cập nhật (`exp3`) rồi mới tới điều kiện (`exp2`).',
        distractors: 'A sai vì không nhảy về đầu thân mà bỏ qua kiểm tra điều kiện; D là tác dụng của `break`.'
      }
    },
    {
      id: 282, cat: 1, bloom: 'Apply', examSet: 'hk221', examQNum: 37,
      isTrap: true, trapTier: 'A', trapId: 'T05',
      source: 'HK221 Final Exam (Code 2211) — Q37',
      stem: 'What does the following C++ code print?',
      code: '#include <iostream>\nusing namespace std;\nint main()\n{\n    bool a = 1;\n    if (a > 0)\n        cout << "Hi";\n        cout << "Hello";\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['Hi', 'Hello', 'HiHello', 'Compilation error'],
      answer: 2,
      exp: {
        core: '`bool a = 1;` lưu giá trị `true` (khi so sánh số học `a > 0`, `true` chuyển thành `1 > 0` là TRUE). Do đó `cout << "Hi";` chạy, và `cout << "Hello";` nằm ngoài `if` (không có `{ }`) nên cũng luôn chạy → in `HiHello`.',
        tip: 'Chú ý nếu `a = 0` thì `cout << "Hi"` bỏ qua nhưng `cout << "Hello"` VẪN chạy vì thiếu ngoặc nhọn `{ }`!',
        distractors: 'Compilation error là bẫy nếu tưởng không thể so sánh biến `bool` với `0`.'
      }
    },
    {
      id: 283, cat: 1, bloom: 'Apply', examSet: 'hk221', examQNum: 38,
      isTrap: true, trapTier: 'S', trapId: 'T52',
      source: 'HK221 Final Exam (Code 2211) — Q38',
      stem: 'Assuming `<iostream>` and `<iomanip>` are included, what does the following C++ statement print?',
      code: 'cout << setprecision(5) << 58.6793;',
      codeLang: 'C++17',
      options: ['59.000', '58.67930', '58.6793', '58.679'],
      answer: 3,
      exp: {
        core: 'Khi KHÔNG có `std::fixed`, `setprecision(5)` quy định TỔNG SỐ CHỮ SỐ CÓ NGHĨA (significant digits) chứ KHÔNG phải số chữ số sau dấu thập phân! Số `58.6793` làm tròn còn đúng 5 chữ số có nghĩa (`5, 8, 6, 7, 9`) → `58.679`!',
        tip: 'Không có `fixed`: `setprecision(k)` = tổng `k` chữ số (trước + sau dấu chấm). Có `fixed`: `setprecision(k)` = đúng `k` chữ số sau dấu chấm!',
        distractors: 'B (`58.67930`) là bẫy của `cout << fixed << setprecision(5)`!'
      }
    },
    {
      id: 284, cat: 1, bloom: 'Analyze', examSet: 'hk221', examQNum: 39,
      diagram: 'hk221_q39_flowchart', isTrap: true, trapTier: 'A', trapId: 'T06',
      source: 'HK221 Final Exam (Code 2211) — Q39',
      stem: 'The flowchart below attempts to model the C++ loop `for (exp1; exp2; exp3) stmt;`, but contains one bug (edge 5 loops back to edge 1, before exp1). How should the flowchart be corrected?',
      options: [
        'Place exp3 on edge 3',
        'Change the destination of edge 5 to a connector on edge 2',
        'Label edge 3 as False and edge 6 as True',
        'Place exp3 on edge 2',
        'Swap exp2 (diamond) and exp3 (bottom box)'
      ],
      answer: 1,
      exp: {
        core: 'Trong vòng lặp `for (exp1; exp2; exp3) stmt;`, biểu thức khởi tạo `exp1` chỉ chạy ĐÚNG 1 LẦN duy nhất lúc đầu! Sau khi chạy `stmt` và `exp3`, cạnh quay lui (cạnh 5) phải nối vào cạnh 2 (NGAY TRƯỚC `exp2`), không được nối lên cạnh 1 (sẽ chạy lại `exp1` và lặp vô tận).',
        tip: 'Thứ tự vòng `for`: `exp1` (1 lần) → `[exp2? → stmt → exp3 → quay lại exp2?]`.',
        distractors: 'Đặt `exp3` ở cạnh 2 hoặc 3 sẽ làm cập nhật chạy TRƯỚC thân lặp `stmt`, sai ngữ nghĩa `for`.'
      }
    },
    {
      id: 285, cat: 1, bloom: 'Analyze', examSet: 'hk221', examQNum: 40,
      isTrap: true, trapTier: 'S', trapId: 'T50',
      source: 'HK221 Final Exam (Code 2211) — Q40',
      stem: 'What is the result of compiling and running the following C++ program?',
      code: '#include <iostream>\nusing namespace std;\nint main()\n{\n    int a = 0;\n    if (a == 0) {\n        cout << "Hello";\n        break;\n    }\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['Hello', 'Infinite "Hello"', 'Prints nothing', 'Compilation error'],
      answer: 3,
      exp: {
        core: 'Câu lệnh `break;` CHỈ được phép đặt bên trong vòng lặp (`for`, `while`, `do-while`) hoặc câu lệnh `switch`. Đặt `break;` bên trong một lệnh `if` độc lập không nằm trong loop/switch nào sẽ gây LỖI BIÊN DỊCH (`break statement not within loop or switch`)!',
        tip: '`if` KHÔNG phải vòng lặp hay `switch` → đặt `break;` hay `continue;` trong `if` trần là Compilation error!',
        distractors: 'A ("Hello") là bẫy lớn nhất vì nghĩ `break;` chỉ thoát khối `if` sau khi in `"Hello"`.'
      }
    },
    {
      id: 286, cat: 3, bloom: 'Remember', examSet: 'hk221', examQNum: 41,
      trapId: 'T21',
      source: 'HK221 Final Exam (Code 2211) — Q41',
      stem: 'What was John von Neumann’s primary contribution to computer architecture?',
      options: [
        'Integrating ALU and CU onto a single CPU chip',
        'Designing the RISC instruction set',
        'Dedicated I/O controllers that transfer RAM independently of the CPU',
        'The stored-program concept: both program code (instructions) and data are stored in the same memory'
      ],
      answer: 3,
      exp: {
        core: 'Đóng góp nền tảng của kiến trúc Von Neumann là nguyên lý Chương trình lưu trữ (Stored-Program Concept): cả mã lệnh (instructions) và dữ liệu (data) đều được lưu chung trong cùng một bộ nhớ chính dưới dạng nhị phân.',
        tip: 'Hễ thấy "John Von Neumann" → chốt ngay "Stored-Program: Code + Data trong cùng 1 bộ nhớ"!',
        distractors: 'A là phát minh vi xử lý (microprocessor) thập niên 1970; B là RISC (thập niên 1980); C là DMA.'
      }
    },
    {
      id: 287, cat: 3, bloom: 'Understand', examSet: 'hk221', examQNum: 42,
      trapId: 'T19',
      source: 'HK221 Final Exam (Code 2211) — Q42',
      stem: 'Which of the following statements is TRUE about RAM in the Von Neumann memory model?',
      options: [
        'Memory cells have variable sizes depending on whether int or long is stored',
        'Memory cell width (W) is typically larger than total memory size (N)',
        'Cells with higher addresses take longer to access than cells with lower addresses',
        'Data is copied between RAM and the MDR (Memory Data Register) during read/write operations'
      ],
      answer: 3,
      exp: {
        core: 'Trong mô hình bộ nhớ Von Neumann, mọi phép đọc/ghi RAM đều đi qua thanh ghi địa chỉ MAR và thanh ghi dữ liệu MDR (dữ liệu được sao chép từ RAM vào MDR khi đọc, và từ MDR vào RAM khi ghi).',
        tip: 'RAM = Random Access Memory → mọi ô có kích thước W cố định (thường 1 byte) và thời gian truy cập NHƯ NHAU bất kể địa chỉ lớn hay nhỏ!',
        distractors: 'A sai (mọi ô cố định độ rộng W); B sai (N >> W); C sai (truy cập ngẫu nhiên O(1), địa chỉ lớn không chậm hơn).'
      }
    },
    {
      id: 288, cat: 1, bloom: 'Analyze', examSet: 'hk221', examQNum: 43,
      isTrap: true, trapTier: 'S', trapId: 'T53', noShuffleOpts: true,
      source: 'HK221 Final Exam (Code 2211) — Q43',
      stem: 'Which statement is TRUE about the following C++ code fragment?',
      code: 'int i = 0;\nwhile (i < 10) {\n    if (i == 5) continue;\n    cout << i;\n    i++;\n}',
      codeLang: 'C++17',
      options: [
        'Equivalent to: for (int i = 0; i < 10; ) { if (i == 5) continue; cout << i; i++; }',
        'Equivalent to: for (int i = 0; i < 10; i++) { if (i == 5) continue; cout << i; }',
        'Results in an infinite loop',
        'Both (A) and (C) are correct',
        '(A), (B), and (C) are all correct'
      ],
      answer: 3,
      exp: {
        core: 'Khi `i == 5`, lệnh `continue;` nhảy thẳng lên kiểm tra `while (i < 10)` và BỎ QUA dòng `i++;` ở cuối thân! Biến `i` kẹt mãi ở `5` → LẶP VÔ TẬN (C đúng). Vòng `for` ở (A) để trống bước update nên `continue` cũng bỏ qua `i++` → tương đương (A đúng). Ngược lại, vòng `for` ở (B) đặt `i++` trên header nên `continue` VẪN tăng `i` lên 6 và kết thúc bình thường → (B) SAI!',
        tip: 'So sánh vàng: `continue` trong `for(;; i++)` VẪN chạy `i++`, còn `continue` trong `while` nhảy qua `i++` ở cuối thân → rất dễ treo vô hạn!',
        distractors: 'E là bẫy nếu tưởng (B) tương đương (giống Q18 dùng `break`).'
      }
    },
    {
      id: 289, cat: 1, bloom: 'Remember', examSet: 'hk221', examQNum: 44,
      trapId: 'T52',
      source: 'HK221 Final Exam (Code 2211) — Q44',
      stem: 'Which preprocessor directive is required in C++ to use output stream formatting manipulators (such as `setprecision` and `setw`)?',
      options: [
        '#include <outputformat>',
        '#include <ioformat>',
        '#include <iomanip>',
        '#include <streammanip>'
      ],
      answer: 2,
      exp: {
        core: 'Các bộ định dạng luồng nhập/xuất (I/O manipulators như `setprecision`, `setw`, `setfill`) nằm trong thư viện chuẩn `#include <iomanip>`.',
        tip: '`io` + `manip` (manipulators) = `<iomanip>`.',
        distractors: '`outputformat`, `ioformat`, `streammanip` đều không tồn tại trong thư viện chuẩn C++.'
      }
    },
    {
      id: 290, cat: 1, bloom: 'Understand', examSet: 'hk221', examQNum: 45,
      isTrap: true, trapTier: 'A', trapId: 'T06', noShuffleOpts: true,
      source: 'HK221 Final Exam (Code 2211) — Q45',
      stem: 'According to the HK221 exam rubric, identify the syntax/style issues in the C++ while statement: `while exp { stmt } ;` (where `exp` is an expression and `stmt` is a single statement):',
      options: [
        'Missing parentheses ( and ) around exp',
        'Unnecessary trailing semicolon ;',
        'Unnecessary braces { and } around a single stmt',
        'Both (A) and (B) are correct',
        '(A), (B), and (C) are all correct'
      ],
      answer: 4,
      exp: {
        core: 'Đáp án chính thức Solution 2211 chọn (E): thiếu `(...)` quanh `exp` (lỗi biên dịch bắt buộc), thừa dấu `;` sau dấu `}` (tạo thêm lệnh rỗng) và thừa cặp `{ }` khi chỉ có 1 lệnh đơn `stmt`. (Lưu ý theo chuẩn ISO C++ nghiêm ngặt: chỉ có (A) là lỗi biên dịch thật sự, còn `{ stmt }` và `;` thừa vẫn biên dịch được nhưng bị đề HK221 tính là dư thừa).',
        tip: 'Phân biệt Q6 (`do stmt while exp` — KHÔNG thừa `{ }` nên chọn D) với Q45 (`while exp { stmt } ;` — Solution 2211 chọn E).',
        distractors: 'D là đáp án hay chọn nếu chỉ tính lỗi bắt buộc và dấu `;` thừa.'
      }
    },
    {
      id: 291, cat: 3, bloom: 'Apply', examSet: 'hk221', examQNum: 46,
      isTrap: true, trapTier: 'S', trapId: 'T56',
      source: 'HK221 Final Exam (Code 2211) — Q46',
      stem: 'Given an 8-bit address field, what is the LARGEST valid memory address?',
      options: ['7', '8', '255', '256'],
      answer: 2,
      exp: {
        core: 'Trường địa chỉ 8-bit biểu diễn được $2^8 = 256$ ô nhớ khác nhau, được đánh số từ `0` đến `2^8 - 1 = 255`. Vì vậy ĐỊA CHỈ LỚN NHẤT là `255` (nhị phân `11111111`), KHÔNG phải `256`!',
        tip: 'Phân biệt cực kỹ: Số lượng ô nhớ = $2^k$ (256), còn Địa chỉ lớn nhất = $2^k - 1$ (255)!',
        distractors: '256 là TỔNG SỐ Ô NHỚ (tính từ 0), không phải địa chỉ lớn nhất — bẫy kinh điển nhất Chương 3!'
      }
    },
    {
      id: 292, cat: 1, bloom: 'Remember', examSet: 'hk221', examQNum: 47, noShuffleOpts: true,
      source: 'HK221 Final Exam (Code 2211) — Q47',
      stem: 'Choose the TRUE statement about variable declarations in C++:',
      options: [
        'A variable must be declared before it is used.',
        'A variable can be assigned an initial value directly in its declaration statement.',
        'Multiple variables of the same data type can be declared in a single declaration statement.',
        'All of the above.'
      ],
      answer: 3,
      exp: {
        core: 'Cả 3 phát biểu đều đúng trong C++: (A) phải khai báo biến trước khi dùng; (B) có thể khởi tạo ngay khi khai báo (`int x = 5;`); (C) có thể khai báo nhiều biến cùng kiểu trên một dòng (`int a, b, c;`).',
        tip: 'Kiểm tra cả 3 phát biểu A, B, C đều đúng thì chọn "All of the above".',
        distractors: 'Chọn riêng A, B hoặc C là thiếu.'
      }
    },
    {
      id: 293, cat: 2, bloom: 'Apply', examSet: 'hk221', examQNum: 48,
      isTrap: true, trapTier: 'S', trapId: 'T55',
      source: 'HK221 Final Exam (Code 2211) — Q48',
      stem: 'What value of `x` is printed by `main()` in the following C++ program?',
      code: '#include <iostream>\nusing namespace std;\nvoid mysterious(int i, int &k)\n{\n    i++;\n    k++;\n}\nint main()\n{\n    int x = 0;\n    mysterious(x, x);\n    cout << x << endl;\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['0', '1', '2', 'Runtime error'],
      answer: 1,
      exp: {
        core: 'Khi gọi `mysterious(x, x)`: tham số `int i` nhận BẢN SAO của `x` (0 → 1, không ảnh hưởng `x`), còn tham số `int &k` là THAM CHIẾU trực tiếp tới `x` (`k++` tăng `x` từ 0 lên `1`). Do đó `main()` in ra `1`!',
        tip: 'Chỉ những tham số có dấu `&` mới sửa được biến gốc ở `main()`! Nếu cả 2 đều là `(int &i, int &k)` thì mới in `2`.',
        distractors: '2 là bẫy nếu tưởng cả `i++` và `k++` cùng tăng `x`; 0 là bẫy nếu quên dấu `&` ở `k`.'
      }
    },
    {
      id: 294, cat: 2, bloom: 'Remember', examSet: 'hk221', examQNum: 49,
      trapId: 'T10',
      source: 'HK221 Final Exam (Code 2211) — Q49',
      stem: 'What is the scope of a local variable declared inside a user-defined function?',
      options: [
        'The entire program',
        'Only inside that function body',
        'Inside main()',
        'In the header section'
      ],
      answer: 1,
      exp: {
        core: 'Biến cục bộ (local variable) khai báo trong thân hàm chỉ có phạm vi hiệu lực (scope) bên trong thân hàm đó (chính xác hơn là trong khối `{ }` chứa nó) và bị hủy khi hàm kết thúc.',
        tip: 'Biến khai báo ngoài mọi hàm = Global scope; bên trong hàm = Local scope (chỉ trong hàm đó).',
        distractors: 'A là phạm vi của biến toàn cục (global variable).'
      }
    },
    {
      id: 295, cat: 1, bloom: 'Understand', examSet: 'hk221', examQNum: 50,
      isTrap: true, trapTier: 'S', trapId: 'T50',
      source: 'HK221 Final Exam (Code 2211) — Q50',
      stem: 'Suppose two nested loops (`while` outer, `for` inner) contain a `switch` statement with `case 1: if (a < 3) break;`. When `break` executes, control transfers to:',
      code: 'while (a < 10) {\n    for (i = 0; i < 10; i++) {\n        switch (i) {\n            case 1: if (a < 3) break;\n            ...\n        }\n        ...\n    }\n    ...\n}',
      codeLang: 'C++17',
      options: [
        'The next case branch',
        'The statement immediately after the switch statement',
        'The statement immediately after the inner for loop',
        'The statement immediately after the outer while loop',
        'The statement immediately after the if statement containing break'
      ],
      answer: 1,
      exp: {
        core: 'Câu lệnh `break` LUÔN thoát khỏi ĐÚNG 1 cấu trúc vòng lặp HOẶC `switch` gần nhất bao quanh nó. Ở đây, cấu trúc gần nhất là `switch (i)` (chứ không phải `if`, cũng không phải `for` hay `while`), nên điều khiển nhảy tới lệnh ngay sau khối `switch`!',
        tip: 'Luật sắt: `break` chỉ nhảy ra khỏi 1 lớp `loop` HOẶC `switch` trong cùng! Không bao giờ thoát `if` và không thoát 2 lớp cùng lúc.',
        distractors: 'C (thoát `for`) và E (thoát `if`) là hai cái bẫy phổ biến nhất khi thấy `break` nằm trong `if` lồng trong `switch`.'
      }
    },

    // ==================== NGŨ ÂM ĐIỆN TOÁN (CO1005 HK241) — 15 GAP-CLOSING TRAPS (IDs 296–310) ====================
    {
      id: 296, cat: 1, bloom: 'Apply', examSet: 'nguam', examQNum: 1,
      isTrap: true, trapTier: 'S', trapId: 'T49',
      source: 'Ngũ Âm Điện Toán (CO1005 HK241) — Sec 1 Q1',
      stem: 'What is the output printed by the following C++ program?',
      code: '#include <iostream>\nusing namespace std;\nint main() {\n    int a = 10, b = 1.0;\n    int result;\n    result = a++ + ++b;\n    cout << result << endl;\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['11', '12', '13', 'Compilation error'],
      answer: 1,
      exp: {
        core: '`a` = 10, `b` = 1 (1.0 ép sang `int` thành 1). Trong `a++ + ++b`: hậu tố `a++` trả về giá trị cũ `10` (sau đó `a` mới lên 11), tiền tố `++b` tăng `b` lên `2` trước rồi trả về `2`. Vậy `result = 10 + 2 = 12`.',
        trace: [
          ['Expression', 'Value used', 'Variable after'],
          ['a++', '10 (old)', 'a = 11'],
          ['++b', '2 (new)', 'b = 2'],
          ['result = 10 + 2', '12', 'Printed: 12']
        ],
        tip: '`a++` = dùng cũ rồi tăng; `++b` = tăng trước rồi dùng mới.',
        distractors: '11 quên tăng `++b`; 13 tưởng `a++` lấy giá trị mới 11.'
      }
    },
    {
      id: 297, cat: 1, bloom: 'Apply', examSet: 'nguam', examQNum: 2,
      isTrap: true, trapTier: 'S', trapId: 'T49',
      source: 'Ngũ Âm Điện Toán (CO1005 HK241) — Sec 1 Q2',
      stem: 'If `b` is initialized to `2.5` in `int a = 10, b = 2.5;`, what does the program print?',
      code: '#include <iostream>\nusing namespace std;\nint main() {\n    int a = 10, b = 2.5;\n    int result = a++ + ++b;\n    cout << result << endl;\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['11', '12', '13', '14'],
      answer: 2,
      exp: {
        core: 'Khi khởi tạo bằng dấu `=`, `int b = 2.5;` tự động CẮT CỤT phần thập phân thành `b = 2` (KHÔNG làm tròn thành 3!). Sau đó `a++` dùng `10`, `++b` tăng `2 → 3` → `result = 10 + 3 = 13`.',
        tip: 'Ép kiểu `double → int` luôn cắt cụt phần thập phân (2.5 → 2, 2.99 → 2).',
        distractors: '14 là bẫy nếu làm tròn `2.5` lên `3` trước khi `++b`.'
      }
    },
    {
      id: 298, cat: 1, bloom: 'Analyze', examSet: 'nguam', examQNum: 3,
      isTrap: true, trapTier: 'S', trapId: 'T51',
      source: 'Ngũ Âm Điện Toán (CO1005 HK241) — Sec 1 Q3',
      stem: 'What happens if line 5 is changed to `int a, b = 10;` in the following C++ program?',
      code: '#include <iostream>\nusing namespace std;\nint main() {\n    int a, b = 10;\n    int result = a++ + ++b;\n    cout << result << endl;\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['11', '21', '22', 'Undefined behavior'],
      answer: 3,
      exp: {
        core: 'Trong `int a, b = 10;`, CHỈ CÓ `b` được khởi tạo bằng `10`, còn biến cục bộ `a` KHÔNG được khởi tạo (chứa giá trị rác). Đọc giá trị của biến cục bộ chưa khởi tạo trong `a++` gây ra **Undefined behavior**!',
        tip: 'Đừng bao giờ tưởng `int a, b = 10;` khởi tạo cả hai bằng 10 — phải viết `int a = 10, b = 10;`!',
        distractors: '11 tưởng `a` mặc định bằng 0 (chỉ đúng với biến toàn cục/static!); 21 tưởng cả `a` và `b` đều bằng 10.'
      }
    },
    {
      id: 299, cat: 1, bloom: 'Understand', examSet: 'nguam', examQNum: 4,
      isTrap: true, trapTier: 'S', trapId: 'T52',
      source: 'Ngũ Âm Điện Toán (CO1005 HK241) — Sec 1 Q4',
      stem: 'If the data type of `result` is changed from `int` to `double`, what does `cout << result << endl;` print?',
      code: '#include <iostream>\nusing namespace std;\nint main() {\n    int a = 10, b = 1.0;\n    double result = a++ + ++b;\n    cout << result << endl;\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['11', '11.0', '12', '12.0'],
      answer: 2,
      exp: {
        core: 'Giá trị của `result` là `12.0` (kiểu `double`), NHƯNG mặc định trong C++, `cout` KHÔNG in phần `.0` thừa của số thực nguyên (trừ khi bật `std::fixed` hoặc `std::showpoint`) → màn hình in chính xác `12`, KHÔNG phải `12.0`!',
        tip: 'Mặc định `cout << 12.0` in `12` (bỏ `.0`)! Chỉ khi có `fixed << setprecision(1)` mới in `12.0`.',
        distractors: 'D (`12.0`) là cái bẫy kinh điển nhất khi sinh viên quen với Python (`print(12.0)` in `12.0`).'
      }
    },
    {
      id: 300, cat: 1, bloom: 'Analyze', examSet: 'nguam', examQNum: 5,
      isTrap: true, trapTier: 'S', trapId: 'T53',
      source: 'Ngũ Âm Điện Toán (CO1005 HK241) — Sec 1 Q5*',
      stem: 'What is the result of compiling and running the following C++ program using `auto`?',
      code: '#include <iostream>\n#include <typeinfo>\nusing namespace std;\nint main() {\n    int a = 10, b = 1.0;\n    auto result;\n    result = a++ + ++b;\n    cout << result << " " << typeid(result).name() << endl;\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['12 i', '12 d', '12 f', 'Compilation error'],
      answer: 3,
      exp: {
        core: 'Biến khai báo bằng từ khóa `auto` BẮT BUỘC phải được khởi tạo NGAY TẠI DÒNG KHAI BÁO để trình biên dịch suy luận kiểu dữ liệu. Viết `auto result;` tách riêng rồi mới gán ở dòng sau gây **Compilation error**!',
        tip: '`auto x = expr;` → hợp lệ; `auto x;` (không có `=`) → LỖI BIÊN DỊCH ngay lập tức!',
        distractors: '12 i / 12 d là bẫy nếu tưởng trình biên dịch nhìn xuống dòng 7 để suy kiểu.'
      }
    },
    {
      id: 301, cat: 1, bloom: 'Analyze', examSet: 'nguam', examQNum: 6,
      isTrap: true, trapTier: 'S', trapId: 'T54',
      source: 'Ngũ Âm Điện Toán (CO1005 HK241) — Sec 2 Q4',
      stem: 'What does the following nested loop print? (Notice that the inner loop modifies the outer loop variable `i`!)',
      code: '#include <iostream>\nusing namespace std;\nint main() {\n    int count = 0;\n    for (int i = 0; i < 5; i++) {\n        for (int j = 0; j < 5; j++) {\n            if (j % 2) i++;\n            count++;\n        }\n    }\n    cout << count << endl;\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['10', '15', '25', '55'],
      answer: 0,
      exp: {
        core: 'Điều kiện `if (j % 2)` đúng khi `j` lẻ (`j = 1, 3`), mỗi lượt vòng trong làm `i` tăng thêm 2! Lần 1 (`i = 0`): vòng `j = 0..4` chạy 5 lần (`count = 5`), `i` tăng thành `2`, rồi `i++` của vòng ngoài đẩy `i = 3`. Lần 2 (`i = 3 < 5`): vòng `j = 0..4` chạy thêm 5 lần (`count = 10`), `i` tăng thành `5`, rồi `i++` đẩy `i = 6` (dừng!). Kết quả = `10`. (Biến thể đổi `j = i` sẽ ra `5 + 2 = 7`!).',
        trace: [
          ['Outer iter', 'i start', 'j runs (count+=)', 'i after inner (+2)', 'i after outer i++'],
          ['1', '0', 'j=0,1,2,3,4 (+5 → 5)', '2 (at j=1,3)', '3 (< 5, continue)'],
          ['2', '3', 'j=0,1,2,3,4 (+5 → 10)', '5 (at j=1,3)', '6 (≥ 5, stop!)']
        ],
        tip: 'Mỗi khi thấy vòng trong thay đổi biến `i` của vòng ngoài, BẮT BUỘC kẻ bảng trace từng vòng ngoài — đừng nhẩm `5 × 5 = 25`!',
        distractors: '25 bỏ quên `if (j % 2) i++;`; 15 quên cộng thêm `i++` của vòng ngoài.'
      }
    },
    {
      id: 302, cat: 1, bloom: 'Analyze', examSet: 'nguam', examQNum: 7,
      isTrap: true, trapTier: 'S', trapId: 'T54',
      source: 'Ngũ Âm Điện Toán (CO1005 HK241) — Sec 2 Q6',
      stem: 'What is the result of compiling and running the following C++ program?',
      code: '#include <iostream>\nusing namespace std;\nint main() {\n    int i, j;\n    for (i = 0, j = 0; i < 5; i++) {\n        cout << i, j << "--";\n    }\n    return 0;\n}',
      codeLang: 'C++17',
      options: [
        '0--01--12--23--34--',
        '00--10--20--30--40--',
        '00--01--02--03--04--',
        'Compilation error'
      ],
      answer: 3,
      exp: {
        core: 'Toán tử dấu phẩy `,` có độ ưu tiên THẤP NHẤT trong C++, nên dòng 6 được hiểu là `(cout << i), (j << "--");`. Vế phải `j << "--"` cố áp dụng phép dịch bit trái `<<` giữa số nguyên `int j` và con trỏ chuỗi `const char*` → **Compilation error**!',
        tip: 'Không bao giờ dùng dấu phẩy `,` để in nhiều biến trong `cout` — phải dùng `cout << i << j << "--";`!',
        distractors: 'B là đáp án bẫy nếu tưởng `cout << i, j << "--"` in cả `i`, `j` và `"--"`.'
      }
    },
    {
      id: 303, cat: 1, bloom: 'Apply', examSet: 'nguam', examQNum: 8,
      isTrap: true, trapTier: 'S', trapId: 'T02',
      source: 'Ngũ Âm Điện Toán (CO1005 HK241) — Sec 3 Q3',
      stem: 'What does the following C++ program print?',
      code: '#include <iostream>\nusing namespace std;\nint main() {\n    int arr[5] = {1, 2, 3, 4, 5};\n    float average = 0;\n    for (int i = 0; i < 5; i++) {\n        average += arr[i] / 5;\n    }\n    cout << average << endl;\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['0', '1', '3', '3.0'],
      answer: 1,
      exp: {
        core: 'Dù `average` có kiểu `float`, biểu thức `arr[i] / 5` là phép CHIA HAI SỐ NGUYÊN (`int / int`) thực hiện TRƯỚC khi cộng vào `average`! Do đó: `1/5 = 0`, `2/5 = 0`, `3/5 = 0`, `4/5 = 0`, `5/5 = 1` → tổng `average = 0+0+0+0+1 = 1`!',
        trace: [
          ['i', 'arr[i]', 'arr[i] / 5 (int div)', 'average'],
          ['0..3', '1, 2, 3, 4', '0, 0, 0, 0', '0'],
          ['4', '5', '1', '1']
        ],
        tip: 'Muốn chia thực trong vòng lặp, phải viết `arr[i] / 5.0` hoặc cộng tổng trước rồi mới chia `5.0`!',
        distractors: '3 / 3.0 là bẫy nếu quên `arr[i] / 5` cắt cụt về 0 với mọi phần tử < 5.'
      }
    },
    {
      id: 304, cat: 1, bloom: 'Analyze', examSet: 'nguam', examQNum: 9,
      isTrap: true, trapTier: 'S', trapId: 'T53',
      source: 'Ngũ Âm Điện Toán (CO1005 HK241) — Sec 3 Q4',
      stem: 'Under modern C++11/C++17 rules, what happens when compiling the following program?',
      code: '#include <iostream>\nusing namespace std;\nint main() {\n    int arr[5] = {1, 2, 3, 4, 5.0};\n    float sum = 0;\n    for (int i = 0; i < 5; i++) {\n        sum += arr[i];\n    }\n    cout << sum / 5 << endl;\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['1', '3', '3.0', 'Compilation error (narrowing conversion in braced list)'],
      answer: 3,
      exp: {
        core: 'Từ chuẩn C++11 trở đi, danh sách khởi tạo ngoặc nhọn `{ ... }` CẤM ép kiểu thu hẹp (narrowing conversion) từ `double` (`5.0`) sang `int`! Do đó `int arr[5] = {1, 2, 3, 4, 5.0};` báo **Compilation error** (`narrowing conversion of 5.0 from double to int`).',
        tip: 'Chú ý sự khác biệt: `int b = 5.0;` hợp lệ (cắt cụt ngầm), nhưng `int arr[5] = {..., 5.0};` (trong `{ }`) là lỗi narrowing conversion trong C++11+!',
        distractors: '3 là bẫy nếu bỏ qua hậu tố `.0` trong phần tử cuối `5.0`.'
      }
    },
    {
      id: 305, cat: 1, bloom: 'Analyze', examSet: 'nguam', examQNum: 10,
      isTrap: true, trapTier: 'S', trapId: 'T53',
      source: 'Ngũ Âm Điện Toán (CO1005 HK241) — Sec 3 Q5',
      stem: 'Assuming GCC/Clang where `typeid(int).name()` is `"i"` and `typeid(double).name()` is `"d"`, what does the following C++ program print?',
      code: '#include <iostream>\n#include <typeinfo>\nusing namespace std;\nint main() {\n    double arr[5] = {1, 2, 3, 4, 5.0};\n    auto sum = 0;\n    for (int i = 0; i < 5; i++) {\n        sum += arr[i];\n    }\n    cout << sum / 5 << " " << typeid(sum).name() << endl;\n    return 0;\n}',
      codeLang: 'C++17',
      options: ['3 i', '3 d', '3.0 d', 'Compilation error'],
      answer: 0,
      exp: {
        core: 'Dòng `auto sum = 0;` khởi tạo bằng số nguyên `0` nên trình biên dịch chốt cứng kiểu của `sum` là `int` (`typeid(sum).name()` là `"i"`). Dù vòng lặp cộng `double arr[i]` vào `sum`, kiểu của `sum` KHÔNG BAO GIỜ tự đổi thành `double`! Vậy `sum = 15` (int), `sum / 5 = 3`, in ra `3 i`.',
        tip: '`auto` chỉ suy kiểu ĐÚNG 1 LẦN từ vế phải lúc khởi tạo! Muốn `sum` là `double`, phải viết `auto sum = 0.0;`.',
        distractors: '3 d là bẫy nếu tưởng cộng `double` vào biến `auto` sẽ tự đổi kiểu sang `double` (kiểu Python).'
      }
    },
    {
      id: 306, cat: 2, bloom: 'Understand', examSet: 'nguam', examQNum: 11,
      isTrap: true, trapTier: 'S', trapId: 'T55',
      source: 'Ngũ Âm Điện Toán (CO1005 HK241) — Sec 3 Q9',
      stem: 'What is the result of compiling and running the following C++ program where `void foo();` is declared inside `main()`?',
      code: '#include <iostream>\nusing namespace std;\nint main() {\n    void foo();\n    cout << "1 ";\n    foo();\n    return 0;\n}\nvoid foo() {\n    cout << "2 ";\n}',
      codeLang: 'C++17',
      options: ['1 2 ', '1 2 1 2 ', 'Compilation error', 'Depends on the compiler'],
      answer: 0,
      exp: {
        core: 'C++ HOÀN TOÀN CHO PHÉP khai báo function prototype (nguyên mẫu hàm) ở phạm vi cục bộ bên trong `main()`, miễn là xuất hiện TRƯỚC lời gọi `foo()`! (Chỉ có ĐỊNH NGHĨA thân hàm lồng trong hàm mới bị cấm trong C++ chuẩn). Chương trình biên dịch và in `1 2 ` bình thường!',
        tip: 'Khai báo prototype `void foo();` trong `main()` = HỢP LỆ! Định nghĩa `void foo() { ... }` trong `main()` = LỖI!',
        distractors: 'Compilation error là bẫy của đa số thí sinh vì nhầm giữa "khai báo prototype" và "định nghĩa hàm lồng nhau".'
      }
    },
    {
      id: 307, cat: 2, bloom: 'Analyze', examSet: 'nguam', examQNum: 12,
      isTrap: true, trapTier: 'A', trapId: 'T14',
      source: 'Ngũ Âm Điện Toán (CO1005 HK241) — Sec 3 Q10 & Q11*',
      stem: 'For non-negative integers `a` and `b`, what mathematical formula does the recursive function `fun2(a, b)` compute?',
      code: 'int fun(int x, int y) {\n    if (y == 0) return 0;\n    return x + fun(x, y - 1);\n}\nint fun2(int a, int b) {\n    if (b == 0) return 1;\n    return fun(a, fun2(a, b - 1));\n}',
      codeLang: 'C++17',
      options: ['a + b', 'a * b', 'a^b (a raised to the power b)', 'b^a (b raised to the power a)'],
      answer: 2,
      exp: {
        core: 'Trước hết `fun(x, y)` cộng `x` đúng `y` lần nên `fun(x, y) = x * y`. Thay vào `fun2(a, b)`: base case `fun2(a, 0) = 1`, bước đệ quy `fun2(a, b) = a * fun2(a, b - 1)` → nhân `a` đúng `b` lần = $a^b$!',
        trace: [
          ['Call', 'Expansion', 'Result'],
          ['fun(2, 3)', '2 + 2 + 2 + 0', '6 (= 2 * 3)'],
          ['fun2(2, 3)', '2 * (2 * (2 * 1))', '8 (= 2^3)']
        ],
        tip: 'Thử thay số nhỏ không đối xứng (`a = 2, b = 3`) để phân biệt ngay $a^b = 8$ với $b^a = 9$ và $a \times b = 6$!',
        distractors: 'a * b là kết quả của `fun`, không phải `fun2`; b^a bị đảo ngược cơ số và số mũ.'
      }
    },
    {
      id: 308, cat: 1, bloom: 'Apply', examSet: 'nguam', examQNum: 13,
      isTrap: true, trapTier: 'A', trapId: 'T50',
      source: 'Ngũ Âm Điện Toán (CO1005 HK241) — Sec 2 Q2 & Q8',
      stem: 'How many times is `"Hello"` printed by the nested loop below, and what `for` header is equivalent to `while (true)`?',
      code: 'for (int i = 0; i < 10; i++) {\n    for (int j = 0; j < 10; j++) {\n        if (i + j > 12) break;\n        cout << "Hello" << endl;\n    }\n}',
      codeLang: 'C++17',
      options: [
        '78 times; equivalent to for (;;)',
        '79 times; equivalent to for (;;)',
        '80 times; equivalent to for (;;)',
        '79 times; equivalent to for (true)'
      ],
      answer: 1,
      exp: {
        core: '`break` chỉ thoát vòng lặp `j` bên trong. Đếm số giá trị `j` (0..9) thỏa `i + j <= 12`: với `i = 0, 1, 2, 3` (3+9=12 ≤ 12!) đều chạy đủ 10 lần (4×10 = 40); với `i = 4..9`, số lần giảm dần `9 + 8 + 7 + 6 + 5 + 4 = 39`. Tổng = `40 + 39 = 79` lần! Và vòng lặp vô tận `while (true)` tương đương `for (;;)` (3 phần rỗng).',
        trace: [
          ['i', 'Valid j (i+j <= 12)', 'Count'],
          ['0, 1, 2, 3', '0..9 (all 10)', '10 × 4 = 40'],
          ['4, 5, 6, 7, 8, 9', '0..8, 0..7, ..., 0..3', '9+8+7+6+5+4 = 39'],
          ['Total', 'Sum', '79']
        ],
        tip: 'Kiểm tra kỹ biên `i = 3, j = 9`: `3 + 9 = 12` KHÔNG lớn hơn 12 nên vẫn in (đủ 10 lần)! `for (;;)` có 2 dấu `;` chứ không viết `for (true)`.',
        distractors: '78 là lỗi đếm nhầm `i = 3` chỉ có 9 lần; `for (true)` là lỗi cú pháp C++.'
      }
    },
    {
      id: 309, cat: 3, bloom: 'Remember', examSet: 'nguam', examQNum: 14,
      trapId: 'T56',
      source: 'Ngũ Âm Điện Toán (CO1005 HK241) — Sec 4 Q5',
      stem: 'What is the fundamental difference between RAM and ROM in primary computer memory?',
      options: [
        'RAM is non-volatile and read-only; ROM is volatile and stores running applications',
        'RAM is volatile (loses data when power is turned off) and supports fast read/write; ROM is non-volatile (retains firmware/boot code without power)',
        'RAM is slower than ROM and is only used for long-term file backups',
        'Both RAM and ROM lose all stored data immediately when power is turned off'
      ],
      answer: 1,
      exp: {
        core: 'Hai loại bộ nhớ chính cơ bản: **RAM** (Random Access Memory) là bộ nhớ **khả biến (volatile)** — mất toàn bộ dữ liệu khi tắt nguồn, cho phép đọc/ghi rất nhanh để lưu chương trình đang chạy; **ROM** (Read-Only Memory) là bộ nhớ **bất biến (non-volatile)** — giữ nguyên dữ liệu (như BIOS/UEFI firmware) ngay cả khi mất điện.',
        tip: 'RAM = Volatile (mất khi tắt điện, đọc/ghi nhanh). ROM = Non-volatile (giữ mã khởi động khi tắt điện).',
        distractors: 'A đảo ngược hoàn toàn RAM và ROM; C/D sai bản chất khả biến và tốc độ.'
      }
    },
    {
      id: 310, cat: 7, bloom: 'Understand', examSet: 'nguam', examQNum: 15,
      isTrap: true, trapTier: 'A', trapId: 'T45',
      source: 'Ngũ Âm Điện Toán (CO1005 HK241 Sec 5) vs HK261 YOLO UNO',
      stem: 'Which statement accurately describes Arduino and compares a classic Arduino Uno with the CO1005 HK261 YOLO UNO simulator?',
      options: [
        'Arduino is a closed-source software-only platform; both boards use 12V digital pins',
        'Arduino is an open-source hardware and software platform; Arduino Uno uses 5V digital logic (8-bit PWM 0–255), whereas the HK261 YOLO UNO simulator uses 12-bit ADC (0–4095) and 10-bit PWM (0–1023)',
        'Arduino Uno and YOLO UNO both use 0–255 for analogRead and 0–4095 for analogWrite',
        'Arduino digital pins operate at 1.8V by default and cannot be configured with pinMode()'
      ],
      answer: 1,
      exp: {
        core: 'Arduino là nền tảng **mã nguồn mở về CẢ phần cứng lẫn phần mềm**. Trên **Arduino Uno** (tài liệu cũ HK221/HK241): chân số mặc định **5V**, `analogWrite(pin, 0..255)` (8-bit). Còn trên **YOLO UNO Simulator (ESP32-S3, HK261)**: logic 3.3V, `analogRead` = **0–4095** (12-bit) và `analogWrite` = **0–1023** (10-bit)!',
        tip: 'Đọc kỹ đề đang hỏi Arduino Uno (5V, PWM 0–255) hay YOLO UNO Simulator HK261 (ADC 0–4095, PWM 0–1023)! Cú pháp chuẩn luôn là `analogWrite(pin, value)` (tham số 1 là chân pin, tham số 2 là giá trị).',
        distractors: 'A sai (Arduino là open-source cả HW & SW); C đảo ngược Read/Write; D sai mức điện áp.'
      }
    }
  ];
})(window);
