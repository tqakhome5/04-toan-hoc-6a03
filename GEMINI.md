# GEMINI.md — Quy Tắc Fast-Path Dự Án Toán 6 (Lớp 6A03)

Dự án xây dựng học liệu tương tác môn **Toán 6 (Kết nối tri thức với cuộc sống + Tài liệu nội bộ Ngôi Sao Hoàng Mai)** cho **Lớp 6A03**. Mọi agent làm việc trên workspace này **BẮT BUỘC** tuân thủ 6 quy tắc tối ưu tốc độ & tiết kiệm token sau:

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

## Quy tắc 5: Chuẩn Hoá Sản Phẩm Với Global Skill `sgk-to-web` & `assets/common.js`
- Bắt buộc áp dụng Global Skill `sgk-to-web` và nhúng `<script src="assets/common.js"></script>` cùng `<meta name="subject-theme-key" content="toan_6_theme" />` cho mọi trang HTML mới.
- **CẤM** viết lặp lại logic Dark Mode, TTS (`#ttsBar`) hay `copyShareLink` trong từng file HTML.
- **CẤM** nhúng ảnh Base64 (`data:image/...`); ưu tiên vẽ **SVG tương tác gọn nhẹ** (trục số, hình học phẳng, phân số trực quan, biểu đồ).
- Sau khi tạo hoặc cập nhật sản phẩm mới, **LUÔN** cập nhật đồng bộ bảng sản phẩm trong `INDEX.md` và gắn liên kết trên `index.html`.

## Quy tắc 6: Quy Trình GitHub Pages & GitHub Issues (Bắt Buộc)
- **Kho GitHub (Public):** `tqakhome5/04-toan-hoc-6a03` (https://github.com/tqakhome5/04-toan-hoc-6a03)
- **Link Web GitHub Pages:** `https://tqakhome5.github.io/04-toan-hoc-6a03/`
- **BẢO VỆ BẢN QUYỀN:** Không bao giờ bỏ qua `.gitignore` hay đẩy file `.pdf`, thư mục `pages/`, hoặc các thư mục `.md` trích xuất sách (`00-mo-dau/`, `tap-*/`, `nang-cao/`, `chuong-*/`, `chu-de-*/`, `phu-luc/`) lên kho Public.
- Khi nhận nhiệm vụ mới (tạo bài giảng, tổng quan ôn thi, đề cương, sửa lỗi), thực hiện trọn gói 4 bước:
  1. **Tạo Issue:** `gh issue create --repo tqakhome5/04-toan-hoc-6a03 --title "<Tiêu đề>" --body "<Mô tả>"`
  2. **Thực hiện công việc**, đồng thời cập nhật `index.html` và `INDEX.md`.
  3. **Kiểm tra bản quyền (`git status --short`), Commit & đẩy lên GitHub:** `git add .` → `git commit -m "<Mô tả> (closes #<số>)"` → `git push`.
  4. **Bình luận link web đầu ra** (`https://tqakhome5.github.io/04-toan-hoc-6a03/<file>.html`) vào Issue bằng `gh issue comment` và gửi link đó cho người dùng.
