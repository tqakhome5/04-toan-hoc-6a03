# GEMINI.md — Quy Tắc Fast-Path, Chuẩn `sgk-to-web` v4.1 & Atlas v3.3.2 Dự Án Toán 6 (Bản Mẫu Chuẩn Vàng · Lớp 6A03)

Dự án xây dựng học liệu tương tác môn **Toán 6 (Kết nối tri thức với cuộc sống + Tài liệu nội bộ Ngôi Sao Hoàng Mai)** cho **Lớp 6A03**. Mọi agent làm việc trên workspace này **BẮT BUỘC** tuân thủ 6 quy tắc tối ưu tốc độ, sư phạm & xuất bản sau:

---

## Quy tắc 1: CẤM Quét Thư Mục Mù & CẤM Đọc File PDF Gốc
- **CẤM** chạy `Get-ChildItem -Recurse` (hoặc tương đương) vào thư mục ảnh `pages/` (`pages/tap-1/`, `pages/tap-2/`, `pages/nang-cao/`).
- **CẤM** mở hoặc đọc trực tiếp 3 file PDF gốc (`01-Toán-6-tap-1.pdf`, `01-Toán-6-tap-2.pdf`, `01-Toán-NSHM-6-Nội Bộ.pdf`) sau khi đã tách ảnh sang `pages/`.

## Quy tắc 2: Định Tuyến Đầu Vào (SGK & Sách Nâng Cao) Trong 1 Bước Qua `INDEX.md`
- Mọi tra cứu nội dung SGK / sách nâng cao phải đi từ [INDEX.md](INDEX.md) → mở thẳng file `.md` tương ứng của bài học trong `00-mo-dau/`, `tap-1/`, `tap-2/`, hoặc `nang-cao/`.
- Chỉ mở ảnh trang gốc (`pages/tap-1/page-XXX.jpg`, `pages/tap-2/page-XXX.jpg`, `pages/nang-cao/page-XXX.jpg`) khi **thật sự cần** quan sát chi tiết hình vẽ/biểu đồ để mô phỏng lại bằng SVG.

## Quy tắc 3: Định Tuyến Đầu Ra Qua Sổ Cái Trong `INDEX.md`
- Trước khi sửa hoặc mở rộng sản phẩm HTML/JS, luôn tra bảng **DANH MỤC SẢN PHẨM ĐẦU RA & CODE MAP** ngay đầu [INDEX.md](INDEX.md) để đi thẳng tới file và đúng vùng dòng cần sửa.

## Quy tắc 4: CẤM Đọc Tuần Tự File HTML Lớn (>500 Dòng)
- Với các file `.html` dài hơn 500 dòng, **CẤM** đọc từ đầu đến cuối.
- Bắt buộc tra **Code Map** trong `INDEX.md` hoặc dùng `Select-String` tìm số dòng chính xác rồi gọi `read_file(StartLine, EndLine)`.

## Quy tắc 5: Chuẩn Hoá Sản Phẩm Với Global Skill `sgk-to-web` v4.1, Atlas v3.3.2 & 9 Luật Thép
- Bắt buộc áp dụng Global Skill `sgk-to-web` v4.1 (`02a-curriculum-extraction-standard.md`, `02b-exam-sprint-workflow.md`, `02-web-pedagogy-and-ui.md`) và `gemini-frontend-design`:
  - **Chuẩn Nội dung v4.1 (`CURRICULUM-MAP` + 3 Nhánh Sống + Không gian Ôn Nhanh 5 Phút 5 Mảnh + `chapter-engine.js` v4.1):** Mọi chương bám chặt bản thiết kế [00-mo-dau/CURRICULUM-MAP.md](00-mo-dau/CURRICULUM-MAP.md), tách dữ liệu bài học vào `assets/data/ch0X-data.js`, dùng chung động cơ `assets/chapter-engine.js` v4.1 với đủ **4 chặng bất biến** (`#ly-thuyet` Progressive Disclosure 2 tầng Tổng quan Chương ↔ Không gian Ôn Nhanh 5 Phút 5 Mảnh `?bai=N#ly-thuyet` + SVG + Dạng bài mở từng bước + 3 Mini-Check lưu dấu ✓ · `#lab` Split-Workbench · `#tu-luan` gộp song song SGK + Nâng cao NSHM · `#quiz` 5 sao); hỗ trợ sẵn **Nhánh B** (6+ đợt ôn thi `on-tap-<dot>.html` ghim đầu `section: 'core'`) và **Nhánh C** (Chuyên đề giải đáp trực quan rời rạc `chuyen-de-<slug>.html`).
  - **Luật #0 — Atlas v3.3.2 & `Adaptive Dual-Axis`:** Sidebar liền mạch `100vh` có tay kéo giãn `#atlasResizeHandle` (`256–390px`, mặc định `280px`, nhớ `localStorage`), Cây 1 dòng thẳng hàng có dây dẫn dọc mảnh `1px` thuần khiết (`0` gạch ngang `├─`), Active Path Beacon đỏ trầm (`#C83E2B` Light / `#F87171` Dark), Mindmap Stage `.khtn-mindmap-stage`; **CẤM** thanh `<nav class="sticky ...">` tab ngang trùng lặp với Cây dọc. Trong `<main>` trên Desktop (`≥ 1024px`), đọc sâu/tự luận dùng trục dọc `≤ 65ch`; các phòng Lab Toán học SVG dùng bố cục **NGANG 2 cột Split-Workbench (`.khtn-lab-split`)**.
  - **Luật #1–#8:** Nguyên lý gốc đi đầu; thân bài đọc chính `16px` (`text-base`), sàn `≥ 14px` ở cả HTML tĩnh lẫn JS động (`0` `text-xs`/`text-[<13px]`); `≤ 45 chữ/thẻ` & mô phỏng SVG thật; 3 Lớp Gây Hứng Thú Tuổi 11 giữ 100% chi tiết barem (*Thanh Cấp bậc 4 hạng · Đấu Phản xạ 60s Combo Streak · Active Recall Che ô & Flashcard Tự luận song song Step-by-step*); `SubjectProgress` v3.1+ bền vững; `0` LaTeX thô (`\times`, `\frac`, `$...$`), `0` Markdown thô, `0` `font-mono` (dùng `tabular-nums` / `.khtn-nums`), `0` ảnh Base64, `0` `transition-all`, `0` thẻ chết; giọng đồng hành thân thiện lớp 6A03).
- Mọi trang HTML bắt buộc nhúng đủ bộ 4 tệp chuẩn: `<link rel="stylesheet" href="assets/theme-warm-lab.css" />`, `<script src="assets/common.js"></script>`, `<script src="assets/atlas-data.js"></script>`, `<script src="assets/atlas-nav.js"></script>` (và `<script src="assets/chapter-engine.js"></script>` cho các trang Chương) cùng `<meta name="subject-theme-key" content="toan_6_theme" />`.
- **CẤM** viết lặp lại logic Dark Mode, TTS (`#ttsBar`), `copyShareLink`, `SubjectProgress` hay Sidebar Cây Tri Thức trong từng file HTML.
- Chỉ coi là "Hoàn thành" sau khi vượt đủ **3 Cổng Nghiệm Thu**: Cổng 1 (`audit_pedagogy.ps1` đạt 100% PASS), Cổng 2 (kiểm thử trình duyệt thật Desktop `1280×800` & Mobile `390×844` ở cả Light/Dark Mode), Cổng 3 (sạch bản quyền & xuất bản GitHub Pages).
- Sau khi tạo hoặc cập nhật sản phẩm mới, **LUÔN** cập nhật đồng bộ bảng sản phẩm & Code Map trong `INDEX.md`, cấu hình Cây & `lessonsIndex` trong `assets/atlas-data.js` và gắn liên kết trên `index.html`.

## Quy tắc 6: Quy Trình GitHub Pages & GitHub Issues (Bắt Buộc)
- **Kho GitHub (Public):** `tqakhome5/04-toan-hoc-6a03` (https://github.com/tqakhome5/04-toan-hoc-6a03)
- **Link Web GitHub Pages:** `https://tqakhome5.github.io/04-toan-hoc-6a03/`
- **BẢO VỆ BẢN QUYỀN & QUYỀN RIÊNG TƯ:** Không bao giờ bỏ qua `.gitignore` hay đẩy file `.pdf`, thư mục `pages/`, các thư mục `.md` trích xuất sách (`00-mo-dau/`, `tap-*/`, `nang-cao/`, `noi-bo/`, `chuong-*/`, `chu-de-*/`, `phu-luc/`), kho đề cương nội bộ & vở viết tay (`*-on-tap-de-cuong/`) hay `.agent-state/` lên kho Public.
- Khi nhận nhiệm vụ mới (tạo bài giảng, tổng quan ôn thi, đề cương, sửa lỗi), thực hiện trọn gói 4 bước:
  1. **Tạo Issue:** `gh issue create --repo tqakhome5/04-toan-hoc-6a03 --title "<Tiêu đề>" --body "<Mô tả>"`
  2. **Thực hiện công việc**, đồng thời cập nhật `index.html`, `INDEX.md` và `assets/atlas-data.js`.
  3. **Kiểm tra bản quyền (`git status --short`), Commit & đẩy lên GitHub:** `git add .` → `git commit -m "<Mô tả> (closes #<số>)"` → `git push`.
  4. **Bình luận link web đầu ra** (`https://tqakhome5.github.io/04-toan-hoc-6a03/<file>.html`) vào Issue bằng `gh issue comment` và gửi link đó cho người dùng.
