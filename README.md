# CO1005 — Ôn Tập Nhập Môn Điện Toán (Introduction to Computing | HCMUT HK261)

Trang web luyện thi cuối kỳ môn **Nhập Môn Điện Toán (CO1005 — Introduction to Computing)** Trường ĐH Bách Khoa TP.HCM (HCMUT) HK261 với giao diện **Warmly Tactile Study Studio** (Sáng Warmly Apricot / Tối Smoked Espresso + 4 bảng màu không gian), đề thi **100% tiếng Anh** chuẩn lớp CC01/CC02/CC04 kèm **giải thích song ngữ Việt–Anh** và **Trace Table** chi tiết.

- **Web trực tuyến (GitHub Pages):** https://nguyengiaphu1.github.io/co1005-intro-computing-prep/

## Tính năng nổi bật
- **245 câu hỏi tuyển chọn (chuẩn Ma trận chính thức HK261):**
  - Đủ **20/20 câu Slide Final Exam Review HK261** (đã đối chiếu đáp án bản 65 slide).
  - Bám sát toàn bộ 10 chương cốt lõi từ trang web môn học CO1005 + **35 câu Hard Boss Vận dụng & Phân tích** nhắm vào 53,33% câu khó của đề năm nay.
  - Tô sáng cú pháp **C++17, SQL, Toy Machine ASM, YOLO UNO** và **12 loại sơ đồ SVG trực quan** (kèm SVG động 4 mắt xe dò line YOLO UNO).
- **Trang riêng Cẩm nang Bẫy (`Cẩm nang Bẫy 48` — `#guide`):**
  - Không còn nằm trong ngăn kéo phụ mà là **1 trang toàn màn hình riêng biệt** với 3 phân mục trượt mượt (`48 Bẫy S/A-Tier`, `Cú pháp & API`, `Ma trận & Công thức`).
  - Mổ xẻ trực diện **48 bẫy kinh điển** trên cả 7 chủ đề theo cấu trúc *Thí sinh hay nghĩ (Myth) vs Sự thật (Truth) + Code phản ví dụ + Phá bẫy 3 giây*, kèm Radar 7 chủ đề, tìm kiếm tức thì và nút luyện trực tiếp nhóm câu dính từng bẫy.
- **Thi thử bám sát Ma trận chính thức HK261 (45 câu · 60 phút):**
  - Tự động bốc đề khớp từng ô **7 Chủ đề × 4 Mức độ nhận thức (Ghi nhớ 8 · Thông hiểu 13 · Vận dụng 15 · Phân tích 9)**.
  - Hỗ trợ thêm 3 chế độ: Bộ 20 câu Revision, Đề Săn Bẫy 30 câu, và **Ma trận tùy chỉnh (Custom)**.
  - Tự động khóa Cẩm nang trong phòng thi, chấm thang điểm 10 làm tròn 0,25, phân tích điểm theo **cả 7 chủ đề lẫn 4 mức độ Bloom** và nút thi lại các câu sai.
- **Bộ sinh câu hỏi Vô hạn (∞) & AI Generator (Hybrid 2 chế độ):**
  - **13 Bộ sinh Biến thể Cấu trúc (100% Offline):** Không chỉ đổi số/chữ — tự tổng hợp và mô phỏng thật luồng điều khiển `switch`/ngắn mạch `&&`/`||`, `static`/shadowing/aliasing `&`, đệ quy pre/post/echo, Toy Machine ASM + `JPOS`, Mini SQL Engine có `NULL` + `WHERE`/`GROUP BY`/`HAVING`, hồi quy & Gradient Descent, mật khẩu/CIA/Prompt Injection, YOLO UNO 4 mắt + SVG động, và **Đột biến đề gốc (Structural Mutator)**.
  - **AI Generator (Tuỳ chọn Online):** Hỗ trợ nhập API Key riêng (**Gemini 2.5 Flash / OpenAI / Groq / OpenRouter**, chỉ lưu cục bộ trong `localStorage`) để sáng tạo đề mới hoàn toàn, đột biến sâu câu có sẵn hoặc tạo biến thể nhắm đúng câu bạn vừa làm sai.
- **Lịch sử học tập & Sao lưu JSON (`Lịch sử`):**
  - Tự động lưu trọn đời qua `localStorage`: **Lịch sử Thi thử** (tối đa 25 đề gần nhất, bấm vào để xem lại toàn bộ đề/lời giải hoặc thi lại câu sai), **Lịch sử Vô hạn ∞ & AI** (60 câu gần nhất kèm kỷ lục chuỗi đúng `Best Streak`), và **Nhật ký Luyện tập** (100 lượt làm bài gần nhất).
  - Hỗ trợ **Xuất / Nhập file sao lưu (.json)** để đồng bộ tiến độ giữa nhiều thiết bị hoặc tránh mất dữ liệu khi xóa cache trình duyệt.

## Chạy cục bộ & Kiểm thử
- Mở trực tiếp `index.html` trên trình duyệt (hoạt động 100% offline không cần build), hoặc chạy server tĩnh:
  ```bash
  python -m http.server 8766
  ```
- Chạy kiểm thử tự động 245 câu tĩnh + Ma trận 7×4 + 1.300 câu sinh động:
  ```bash
  node scripts/validate_bank.mjs
  ```
