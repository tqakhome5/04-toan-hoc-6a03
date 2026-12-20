/**
 * assets/data/ch09-data.js — Dữ Liệu Ôn Nhanh 5 Phút Từng Bài (Chương IX · 6/6 Bài SGK Toán 6 KNTT Tập 2)
 * Chuẩn sgk-to-web v4.1: 100% kiến thức & quy ước SGK · 6 Sơ đồ SVG · 17 Dạng bài Phiếu tối · 12 Bẫy · 18 Câu Mini-Check
 */
(function () {
  'use strict';
  window.TOAN6_CHAPTER_LESSONS = window.TOAN6_CHAPTER_LESSONS || {};

  window.TOAN6_CHAPTER_LESSONS.ch09 = [
    /* ===================== BÀI 38 ===================== */
    {
      num: 'Bài 38',
      name: 'Dữ liệu và thu thập dữ liệu',
      pages: 'tr. 68–72',
      core: 'Dữ liệu gồm <strong>số liệu</strong> (dữ liệu là số) và <strong>dữ liệu không phải số</strong>. Luôn kiểm tra tính hợp lí và chọn cách thu thập khách quan.',
      example: 'Nhiệt độ 26°C là số liệu; "Hà Nội, Cà Mau" là dữ liệu không phải số.',
      hook: '<strong>Dữ liệu</strong> giống như mọi thông tin Khải gom về từ thế giới quanh mình: nếu đo đếm ra con số gọi là <strong>số liệu</strong>, còn tên gọi/sở thích là <strong>dữ liệu không phải số</strong> — trước khi dùng luôn phải lọc bỏ dữ liệu vô lí!',
      whenUsed: 'Phân loại số liệu vs không phải số liệu · Tìm dữ liệu không hợp lí trong dãy hoặc bảng · Chọn phương pháp thu thập dữ liệu (quan sát, thí nghiệm, phiếu hỏi, sách báo/Internet) · Lập phiếu hỏi.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ phân loại dữ liệu thành số liệu và không phải số liệu kèm bộ lọc tính hợp lí">' +
          '<rect x="92" y="8" width="136" height="28" rx="8" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<text x="160" y="27" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--page-accent)">DỮ LIỆU THỐNG KÊ</text>' +
          '<line x1="125" y1="36" x2="78" y2="54" stroke="var(--border)" stroke-width="2"/>' +
          '<line x1="195" y1="36" x2="242" y2="54" stroke="var(--border)" stroke-width="2"/>' +
          '<rect x="12" y="54" width="138" height="58" rx="10" fill="var(--sub-sohoc-soft)" stroke="var(--sub-sohoc)" stroke-width="1.8"/>' +
          '<text x="81" y="73" text-anchor="middle" font-size="13" font-weight="800" fill="var(--sub-sohoc)">SỐ LIỆU (Là số)</text>' +
          '<text x="81" y="91" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">26°C · 35 HS · 145 cm</text>' +
          '<text x="81" y="106" text-anchor="middle" font-size="11" font-weight="600" fill="var(--muted)">Đo đếm được bằng số</text>' +
          '<rect x="170" y="54" width="138" height="58" rx="10" fill="var(--sub-tap2-soft)" stroke="var(--sub-tap2)" stroke-width="1.8"/>' +
          '<text x="239" y="73" text-anchor="middle" font-size="13" font-weight="800" fill="var(--sub-tap2)">KHÔNG PHẢI SỐ</text>' +
          '<text x="239" y="91" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Bóng đá · Mưa · Hà Nội</text>' +
          '<text x="239" y="106" text-anchor="middle" font-size="11" font-weight="600" fill="var(--muted)">Tên gọi, phân loại, chữ</text>' +
          '<rect x="24" y="122" width="272" height="26" rx="8" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.5"/>' +
          '<text x="160" y="139" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">⚠ Lọc tính hợp lí: Sĩ số 87 HS? Vi khuẩn là cây? ⇒ LOẠI!</text>' +
        '</svg>',
      points: [
        { label: 'Dữ liệu & Số liệu', body: 'Các thông tin thu thập được gọi là <strong>dữ liệu</strong>. Dữ liệu viết dưới dạng con số (nhiệt độ, cân nặng, số học sinh…) gọi là <strong>số liệu</strong>; còn tên món ăn, quốc tịch, địa danh là <strong>dữ liệu không phải là số</strong>.' },
        { label: 'Tính hợp lí của dữ liệu', body: 'Dữ liệu hợp lí phải đúng với <strong>đối tượng quy định</strong> (VD: danh sách thủ đô châu Á không thể có Paris hay Đà Nẵng) và <strong>phù hợp thực tế / đúng tổng sĩ số</strong> (VD: 1 lớp 6 không thể có 87 học sinh).' },
        { label: 'Các phương pháp thu thập dữ liệu', body: 'Có 4 cách chính: <strong>quan sát</strong> (đếm số bạn đeo kính), <strong>làm thí nghiệm</strong> (tung đồng xu), <strong>lập phiếu hỏi</strong> (khảo sát ý kiến) và <strong>thu thập từ nguồn có sẵn</strong> (sách, báo, trang web uy tín).' },
        { label: 'Chọn cách thu thập khách quan', body: 'Phải chọn cách phù hợp để dữ liệu chính xác, không sai lệch. Ví dụ: thống kê xe vượt đèn đỏ nên <strong>đặt máy quay / quan sát</strong> thay vì hỏi miệng người đi đường (dễ bị giấu sự thật).' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân loại dữ liệu & Tìm dữ liệu không hợp lí',
          problem: 'Cho hai dãy dữ liệu: (1) Số học sinh các lớp 6: 35; 42; 87; 38; 40; 41; 38. (2) Thủ đô một số nước châu Á: Hà Nội, Bắc Kinh, Paris, Tokyo, Đà Nẵng. Dãy nào là số liệu? Tìm dữ liệu không hợp lí ở mỗi dãy.',
          hint: 'Kiểm tra hai điều: có phải số không? Có giá trị nào vượt thực tế hoặc sai đối tượng không?',
          steps: [
            '<strong>Bước 1 (Phân loại):</strong> Dãy (1) gồm các con số nên là <strong>dãy số liệu</strong>. Dãy (2) gồm tên các thành phố nên <strong>không phải dãy số liệu</strong>.',
            '<strong>Bước 2 (Tìm dữ liệu không hợp lí ở dãy 1):</strong> Số <strong>87</strong> không hợp lí vì sĩ số một lớp 6 thông thường khoảng 30–45 học sinh.',
            '<strong>Bước 3 (Tìm dữ liệu không hợp lí ở dãy 2):</strong> <strong>Paris</strong> (thuộc châu Âu, không phải châu Á) và <strong>Đà Nẵng</strong> (không phải thủ đô).'
          ]
        },
        {
          type: 'Dạng 2 · Kiểm tra tính hợp lí bằng tổng sĩ số trong bảng',
          problem: 'Bảng thống kê số anh chị em ruột của 35 học sinh lớp 6A ghi: 0 anh chị em (18 bạn), 1 anh chị em (12 bạn), 2 anh chị em (5 bạn), 3 anh chị em (1 bạn). Hãy tìm điểm không hợp lí trong bảng.',
          hint: 'Cộng tổng số học sinh ở tất cả các cột rồi so sánh với sĩ số 35 học sinh của lớp 6A!',
          steps: [
            '<strong>Bước 1:</strong> Tính tổng số học sinh được thống kê trong bảng: 18 + 12 + 5 + 1 = <strong>36 (học sinh)</strong>.',
            '<strong>Bước 2:</strong> So sánh với sĩ số lớp 6A là 35 học sinh: vì <strong>36 ≠ 35</strong> (thừa 1 bạn) nên bảng thống kê trên <strong>không hợp lí</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm "số thứ tự" hay "mã số" với số liệu đo đếm', wrong: 'Thấy tên nhóm Tổ 1, Tổ 2 hoặc Lớp 6A, 6B liền xếp vào loại số liệu.', right: 'Tên lớp, tên tổ, số báo danh chỉ để phân loại đối tượng (không phải số liệu đo đếm); còn "số lượng học sinh" của từng lớp mới là số liệu.' },
        { title: 'Bẫy 2: Quên cộng tổng để kiểm tra tính hợp lí của bảng', wrong: 'Thấy từng số 18, 12, 5, 1 đều dương nên kết luận bảng hoàn toàn hợp lí.', right: 'Luôn kiểm tra cả tổng: 18 + 12 + 5 + 1 = 36 ≠ 35 sĩ số lớp ⇒ phát hiện ngay lỗi đếm thừa!' }
      ],
      quickCheck: [
        { q: 'Trong các dữ liệu sau, dữ liệu nào là SỐ LIỆU?', opts: ['Tên các môn học lớp 6', 'Cân nặng của trẻ sơ sinh (đơn vị gam)', 'Quốc tịch của học sinh', 'Tên món ăn yêu thích'], ans: 1, exp: 'Cân nặng đo bằng gam biểu diễn bằng các con số nên là số liệu.' },
        { q: 'Trong dãy "Tên các loài thực vật: Dương xỉ, thông, dừa, rêu, đậu, bưởi, vi khuẩn", dữ liệu nào KHÔNG hợp lí?', opts: ['Dương xỉ', 'Rêu', 'Vi khuẩn', 'Thông'], ans: 2, exp: 'Vi khuẩn không phải là loài thực vật (thuộc giới Khởi sinh), nên là dữ liệu không hợp lí.' },
        { q: 'Để thống kê số người vượt đèn đỏ trong một ngày tại một ngã tư, cách thu thập nào tốt và khách quan nhất?', opts: ['Hỏi trực tiếp người đi đường xem họ có vượt đèn đỏ không', 'Đặt máy quay hoặc quan sát đếm trực tiếp tại ngã tư', 'Tự đoán theo cảm tính', 'Tra trong sách giáo khoa'], ans: 1, exp: 'Quan sát trực tiếp hoặc đặt máy quay ghi nhận đúng thực tế, tránh việc người được hỏi trả lời thiếu trung thực.' }
      ]
    },

    /* ===================== BÀI 39 ===================== */
    {
      num: 'Bài 39',
      name: 'Bảng thống kê và biểu đồ tranh',
      pages: 'tr. 73–76',
      core: 'Bảng thống kê gom dữ liệu gọn gàng theo hàng–cột. Biểu đồ tranh dùng <strong>biểu tượng quy ước</strong> (có thể dùng <strong>nửa biểu tượng</strong>) giúp nhìn nhanh số lượng.',
      example: 'Quy ước 1 ✿ = 2 bông, nửa ✿ = 1 bông ⇒ 2,5 biểu tượng = 5 bông.',
      hook: 'Thay vì nhìn cả "rừng" chữ cái lộn xộn M, S, L…, <strong>bảng thống kê</strong> gom chúng thành từng ô gọn gàng, còn <strong>biểu đồ tranh</strong> biến con số thành hàng biểu tượng trực quan — chỉ cần đọc đúng <strong>chú giải 1 hình bằng bao nhiêu</strong>!',
      whenUsed: 'Đếm dãy dữ liệu thô lập bảng thống kê · Đọc bảng thống kê & đơn vị đo · Đọc biểu đồ tranh (kể cả nửa biểu tượng) · Chọn hệ số quy ước (ƯCLN) để vẽ biểu đồ tranh.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Biểu đồ tranh minh họa số bông hoa của Quỳnh, Minh và Tiến có quy ước nửa biểu tượng">' +
          '<text x="160" y="18" text-anchor="middle" font-size="13" font-weight="800" fill="var(--page-accent)">BIỂU ĐỒ TRANH · SỐ BÔNG HOA</text>' +
          '<rect x="14" y="26" width="292" height="84" rx="10" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
          '<line x1="82" y1="26" x2="82" y2="110" stroke="var(--border)" stroke-width="1.5"/>' +
          '<line x1="14" y1="54" x2="306" y2="54" stroke="var(--border)" stroke-width="1"/>' +
          '<line x1="14" y1="82" x2="306" y2="82" stroke="var(--border)" stroke-width="1"/>' +
          '<text x="48" y="45" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Quỳnh</text>' +
          '<circle cx="106" cy="40" r="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<circle cx="134" cy="40" r="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<text x="294" y="45" text-anchor="end" font-size="12" font-weight="800" fill="var(--muted)">= 4 bông</text>' +
          '<text x="48" y="73" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Minh</text>' +
          '<circle cx="106" cy="68" r="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<circle cx="134" cy="68" r="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<path d="M 162 59 A 9 9 0 0 0 162 77 Z" fill="var(--active-beacon)" fill-opacity="0.25" stroke="var(--active-beacon)" stroke-width="2"/>' +
          '<text x="294" y="73" text-anchor="end" font-size="12" font-weight="800" fill="var(--active-beacon)">= 5 bông (2,5 hình)</text>' +
          '<text x="48" y="101" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Tiến</text>' +
          '<circle cx="106" cy="96" r="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<circle cx="134" cy="96" r="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<circle cx="162" cy="96" r="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<text x="294" y="101" text-anchor="end" font-size="12" font-weight="800" fill="var(--muted)">= 6 bông</text>' +
          '<rect x="14" y="118" width="292" height="29" rx="8" fill="var(--surface-soft)" stroke="var(--page-accent)" stroke-width="1.5"/>' +
          '<circle cx="34" cy="132" r="7" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="1.8"/>' +
          '<text x="48" y="137" font-size="12" font-weight="800" fill="var(--ink)">= 2 bông</text>' +
          '<path d="M 134 125 A 7 7 0 0 0 134 139 Z" fill="var(--active-beacon)" fill-opacity="0.25" stroke="var(--active-beacon)" stroke-width="1.8"/>' +
          '<text x="145" y="137" font-size="12" font-weight="800" fill="var(--active-beacon)">= 1 bông (nửa hình)</text>' +
        '</svg>',
      points: [
        { label: 'Bảng thống kê', body: 'Giúp sắp xếp dữ liệu theo hàng và cột một cách khoa học. Khi đọc bảng, luôn chú ý <strong>tiêu đề hàng/cột</strong> và <strong>đơn vị đo</strong> (VD: nghìn người, km², chiếc…).' },
        { label: 'Biểu đồ tranh & Chú giải quy ước', body: 'Dùng <strong>biểu tượng giống nhau</strong> xếp thành hàng (hoặc cột) để biểu diễn số liệu. Mọi biểu đồ tranh <strong>bắt buộc có dòng chú giải</strong> cho biết 1 biểu tượng ứng với bao nhiêu đơn vị.' },
        { label: 'Quy ước nửa biểu tượng', body: 'Khi số liệu bằng một nửa hệ số quy ước (hoặc lẻ nửa đơn vị), ta dùng <strong>nửa biểu tượng</strong>. Công thức đọc: <strong>Số lượng = Số biểu tượng · Giá trị 1 biểu tượng</strong>.' },
        { label: 'Cách chọn hệ số khi vẽ biểu đồ tranh', body: 'Tìm <strong>ƯCLN</strong> (hoặc ước chung tròn đẹp như 2, 5, 10) của các số liệu để làm giá trị 1 biểu tượng, rồi tính: <strong>Số biểu tượng cần vẽ = Số lượng : Giá trị quy ước</strong>.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Đọc biểu đồ tranh có nửa biểu tượng (SGK Ví dụ 3)',
          problem: 'Biểu đồ tranh số bông hoa quy ước: 1 ✿ = 2 bông hoa, nửa ✿ = 1 bông hoa. Biết Quỳnh có 2 ✿, Minh có 2 ✿ và nửa ✿, Giang có 5 ✿, Tiến có 3 ✿. Lập bảng thống kê số bông hoa mỗi bạn làm được.',
          hint: 'Lấy số biểu tượng của từng bạn nhân với 2 (nhớ nửa biểu tượng là 0,5 ⇒ cộng thêm 1 bông).',
          steps: [
            '<strong>Bước 1 (Tính số bông hoa từng bạn):</strong> Quỳnh: 2 · 2 = <strong>4</strong>; Minh: 2 · 2 + 1 = <strong>5</strong>; Giang: 5 · 2 = <strong>10</strong>; Tiến: 3 · 2 = <strong>6</strong> (bông).',
            '<strong>Bước 2 (Lập bảng thống kê):</strong> Hàng 1 ghi tên: Quỳnh | Minh | Giang | Tiến; Hàng 2 ghi Số bông hoa: <strong>4 | 5 | 10 | 6</strong> (tổng 25 bông).'
          ]
        },
        {
          type: 'Dạng 2 · Chọn quy ước & Vẽ biểu đồ tranh (SGK Ví dụ 2)',
          problem: 'Trong giải bóng đá trường, Khanh ghi 3 bàn, Tùng ghi 9 bàn, Thắng ghi 12 bàn. Chọn quy ước hợp lí và tính số biểu tượng ⚽ cần vẽ cho mỗi bạn.',
          hint: 'Tìm ƯCLN(3, 9, 12) để chọn giá trị cho 1 biểu tượng ⚽ sao cho số hình vẽ vừa gọn vừa đẹp.',
          steps: [
            '<strong>Bước 1 (Chọn quy ước):</strong> Vì ƯCLN(3, 9, 12) = 3 nên chọn mỗi biểu tượng ⚽ ứng với <strong>3 bàn thắng</strong>.',
            '<strong>Bước 2 (Tính số biểu tượng):</strong> Khanh: 3 : 3 = <strong>1</strong> ⚽; Tùng: 9 : 3 = <strong>3</strong> ⚽; Thắng: 12 : 3 = <strong>4</strong> ⚽.',
            '<strong>Bước 3 (Vẽ hoàn thiện):</strong> Kẻ bảng 2 cột (Tên | Số bàn thắng), vẽ đúng số biểu tượng cho từng hàng và ghi rõ dòng chú giải <em>1 ⚽ = 3 bàn thắng</em>.'
          ]
        },
        {
          type: 'Dạng 3 · Đếm phân loại từ dãy dữ liệu lập bảng thống kê (SGK Luyện tập 1)',
          problem: 'Điểm thi quốc tế của 6 bạn là: 26; 18; 36; 28; 21; 32. Biết từ 15 đến dưới 24 là Đồng, từ 24 đến dưới 31 là Bạc, từ 31 trở lên là Vàng. Lập bảng thống kê số huy chương.',
          hint: 'Xếp từng con điểm vào đúng khoảng huy chương, cuối cùng cộng lại xem có đủ 6 bạn không!',
          steps: [
            '<strong>Bước 1 (Phân nhóm):</strong> Vàng (≥ 31): 36; 32 ⇒ <strong>2</strong> bạn. Bạc (24 đến dưới 31): 26; 28 ⇒ <strong>2</strong> bạn. Đồng (15 đến dưới 24): 18; 21 ⇒ <strong>2</strong> bạn.',
            '<strong>Bước 2 (Kiểm tra & Lập bảng):</strong> Tổng 2 + 2 + 2 = 6 bạn (đủ!). Bảng thống kê: Vàng: <strong>2</strong> | Bạc: <strong>2</strong> | Đồng: <strong>2</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Đếm số hình rồi quên nhân với hệ số chú giải', wrong: 'Thấy hàng của Thứ Ba có 7 biểu tượng 🚗 (chú giải 1 🚗 = 3 ô tô) liền ghi đáp án là 7 ô tô.', right: 'Luôn đọc chú giải trước khi tính: 7 · 3 = <strong>21 ô tô</strong>!' },
        { title: 'Bẫy 2: Vẽ biểu đồ tranh nhưng quên ghi dòng chú giải quy ước', wrong: 'Vẽ đủ số hình ngôi sao nhưng không ghi 1 ngôi sao bằng mấy đơn vị.', right: 'Không có chú giải thì người đọc không biết số liệu thật — luôn ghi rõ chú giải ở cuối biểu đồ.' }
      ],
      quickCheck: [
        { q: 'Trên biểu đồ tranh, quy ước 1 biểu tượng 🚗 ứng với 3 ô tô. Thứ Ba có 7 biểu tượng 🚗 thì số ô tô gửi vào Thứ Ba là:', opts: ['7 ô tô', '10 ô tô', '21 ô tô', '24 ô tô'], ans: 2, exp: 'Số ô tô = Số biểu tượng · Hệ số quy ước = 7 · 3 = 21 ô tô.' },
        { q: 'Quy ước 1 biểu tượng ngôi sao ứng với 10 quyển sách. Để biểu diễn 35 quyển sách, ta cần vẽ:', opts: ['3 ngôi sao đầy và 1 nửa ngôi sao', '4 ngôi sao đầy', '3 ngôi sao đầy', '35 ngôi sao đầy'], ans: 0, exp: '3 ngôi sao đầy = 30 quyển, thêm 1 nửa ngôi sao = 5 quyển ⇒ 30 + 5 = 35 quyển.' },
        { q: 'Bảng thống kê số tin nhắn các ngày là 6; 4; 4; 2; 8. Nếu quy ước 1 biểu tượng ✉ = 2 tin nhắn thì ngày có 8 tin nhắn cần vẽ mấy biểu tượng?', opts: ['2 biểu tượng', '4 biểu tượng', '6 biểu tượng', '8 biểu tượng'], ans: 1, exp: 'Số biểu tượng cần vẽ = 8 : 2 = 4 biểu tượng ✉.' }
      ]
    },

    /* ===================== BÀI 40 ===================== */
    {
      num: 'Bài 40',
      name: 'Biểu đồ cột',
      pages: 'tr. 77–81',
      core: 'Biểu đồ cột biểu diễn số liệu bằng các <strong>hình chữ nhật có chiều rộng bằng nhau</strong>, chiều cao tỉ lệ với số liệu trên trục dọc chia khoảng đều.',
      example: 'Lì xì khối 6: 6A (32), 6B (27), 6C (35), 6D (30) ⇒ Cột 6C cao nhất.',
      hook: 'Khi số liệu lẻ hoặc lớn (như 27, 32, 35) khiến biểu đồ tranh khó vẽ, <strong>biểu đồ cột</strong> ra tay: đặt các cột chữ nhật <strong>rộng bằng nhau</strong> lên trục ngang — cột nào cao hơn nhìn phát biết ngay số liệu lớn hơn!',
      whenUsed: 'Vẽ biểu đồ cột từ bảng thống kê hoặc bảng kiểm đếm · Đọc số liệu và tính tổng/so sánh trên biểu đồ cột · Nhận biết xu hướng tăng/giảm · Đọc biểu đồ cắt trục và biểu đồ có giá trị âm.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Biểu đồ cột chuẩn minh họa số phong bao lì xì của các lớp 6A, 6B, 6C, 6D">' +
          '<text x="168" y="16" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">BIỂU ĐỒ CỘT · LÌ XÌ KHỐI 6</text>' +
          '<line x1="46" y1="26" x2="46" y2="128" stroke="var(--ink)" stroke-width="1.8"/>' +
          '<line x1="46" y1="128" x2="300" y2="128" stroke="var(--ink)" stroke-width="1.8"/>' +
          '<line x1="46" y1="103" x2="296" y2="103" stroke="var(--border)" stroke-dasharray="3 3"/>' +
          '<line x1="46" y1="78" x2="296" y2="78" stroke="var(--border)" stroke-dasharray="3 3"/>' +
          '<line x1="46" y1="53" x2="296" y2="53" stroke="var(--border)" stroke-dasharray="3 3"/>' +
          '<line x1="46" y1="28" x2="296" y2="28" stroke="var(--border)" stroke-dasharray="3 3"/>' +
          '<text x="40" y="132" text-anchor="end" font-size="11" font-weight="700" fill="var(--muted)">0</text>' +
          '<text x="40" y="107" text-anchor="end" font-size="11" font-weight="700" fill="var(--muted)">10</text>' +
          '<text x="40" y="82" text-anchor="end" font-size="11" font-weight="700" fill="var(--muted)">20</text>' +
          '<text x="40" y="57" text-anchor="end" font-size="11" font-weight="700" fill="var(--muted)">30</text>' +
          '<text x="40" y="32" text-anchor="end" font-size="11" font-weight="700" fill="var(--muted)">40</text>' +
          '<rect x="68" y="48" width="38" height="80" rx="5" fill="var(--sub-sohoc)" fill-opacity="0.82"/>' +
          '<text x="87" y="43" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">32</text>' +
          '<text x="87" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">6A</text>' +
          '<rect x="128" y="60.5" width="38" height="67.5" rx="5" fill="var(--sub-sohoc)" fill-opacity="0.65"/>' +
          '<text x="147" y="55.5" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">27</text>' +
          '<text x="147" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">6B</text>' +
          '<rect x="188" y="40.5" width="38" height="87.5" rx="5" fill="var(--active-beacon)" fill-opacity="0.86"/>' +
          '<text x="207" y="35.5" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">35</text>' +
          '<text x="207" y="144" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">6C</text>' +
          '<rect x="248" y="53" width="38" height="75" rx="5" fill="var(--sub-sohoc)" fill-opacity="0.75"/>' +
          '<text x="267" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">30</text>' +
          '<text x="267" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">6D</text>' +
        '</svg>',
      points: [
        { label: 'Cấu tạo biểu đồ cột chuẩn', body: 'Gồm <strong>trục ngang</strong> (ghi các đối tượng), <strong>trục dọc</strong> (ghi số liệu chia khoảng đều nhau từ 0) và các cột hình chữ nhật có <strong>chiều rộng bằng nhau</strong>, chiều cao ứng với số liệu.' },
        { label: '3 bước vẽ biểu đồ cột', body: '<strong>Bước 1:</strong> Vẽ trục ngang và trục dọc chia vạch đều. <strong>Bước 2:</strong> Vẽ các cột rộng bằng nhau, cao đúng số liệu. <strong>Bước 3:</strong> Đặt tên biểu đồ, ghi đơn vị trục và số liệu trên đỉnh cột.' },
        { label: 'Mở rộng: Cắt trục, Thanh ngang & Số âm', body: 'Có thể dùng <strong>nét cắt trục</strong> khi các số liệu đều lớn (VD từ 0 nhảy lên 20), vẽ dạng <strong>biểu đồ thanh ngang</strong>, hoặc vẽ <strong>cột hướng xuống dưới trục 0</strong> khi số liệu mang giá trị âm (như tiền lỗ).' },
        { label: 'Phân tích số liệu từ biểu đồ cột', body: 'Đọc đúng giá trị từng cột (cẩn thận khi cột có giá trị 0 thì không có hình chữ nhật), tìm lớn nhất/nhỏ nhất, gộp nhóm tính tổng và nhận xét <strong>xu hướng tăng hay giảm</strong>.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Đọc & phân tích nhóm trên biểu đồ cột (SGK Ví dụ Hình 9.8)',
          problem: 'Biểu đồ cột hoạt động giờ ra chơi lớp Nam cho biết: Đọc sách (11), Chơi cờ vua (2), Nhảy dây (8), Đá cầu (12). Hoạt động nào nhiều bạn tham gia nhất? So sánh nhóm tại chỗ và nhóm vận động.',
          hint: 'Phân nhóm: Tại chỗ gồm Đọc sách + Chơi cờ vua; Vận động gồm Nhảy dây + Đá cầu.',
          steps: [
            '<strong>Bước 1:</strong> Cột cao nhất là <strong>Đá cầu (12 học sinh)</strong> ⇒ Đá cầu thu hút nhiều bạn nhất.',
            '<strong>Bước 2:</strong> Số học sinh hoạt động tại chỗ: 11 + 2 = <strong>13 (học sinh)</strong>.',
            '<strong>Bước 3:</strong> Số học sinh hoạt động vận động: 8 + 12 = <strong>20 (học sinh)</strong>. Vì 20 > 13 nên số bạn tham gia hoạt động vận động nhiều hơn 7 bạn.'
          ]
        },
        {
          type: 'Dạng 2 · Từ bảng kiểm đếm sang vẽ biểu đồ cột (SGK Luyện tập 1)',
          problem: 'Phiếu khảo sát thể loại văn học dân gian yêu thích ghi được: Thần thoại (10 bạn), Truyền thuyết (20 bạn), Cổ tích (15 bạn). Nêu các bước vẽ biểu đồ cột biểu diễn số liệu này.',
          hint: 'Vì các số 10, 15, 20 đều chia hết cho 5 nên chia vạch trục dọc theo bước nhảy 5 đơn vị là đẹp nhất!',
          steps: [
            '<strong>Bước 1 (Vẽ hệ trục):</strong> Trục ngang ghi 3 thể loại (Thần thoại, Truyền thuyết, Cổ tích); trục dọc ghi <em>Số học sinh</em> chia đều các vạch 0; 5; 10; 15; 20.',
            '<strong>Bước 2 (Vẽ cột):</strong> Vẽ 3 hình chữ nhật có chiều rộng bằng nhau, chiều cao lần lượt đạt vạch <strong>10, 20 và 15</strong>.',
            '<strong>Bước 3 (Hoàn thiện):</strong> Đặt tên biểu đồ <em>"Thể loại văn học dân gian yêu thích"</em> và ghi số 10, 20, 15 ngay trên đỉnh mỗi cột.'
          ]
        },
        {
          type: 'Dạng 3 · Tính tổng thời gian có ngày bằng 0 (SGK Bài 9.11–9.15)',
          problem: 'Thời gian tự học ở nhà của An các ngày Thứ Hai đến Chủ nhật lần lượt là: 80; 100; 60; 80; 120; 90; 0 (phút). Ngày nào An học nhiều nhất, ngày nào không tự học, và tổng cả tuần là bao nhiêu phút?',
          hint: 'Cộng lần lượt từng ngày (nhớ cộng ghép tròn trăm cho nhanh: 80 + 120 = 200!).',
          steps: [
            '<strong>Bước 1:</strong> Ngày An tự học nhiều nhất là <strong>Thứ Sáu (120 phút)</strong>; ngày không tự học là <strong>Chủ nhật (0 phút)</strong>.',
            '<strong>Bước 2:</strong> Tổng thời gian tự học cả tuần: 80 + 100 + 60 + 80 + 120 + 90 + 0 = <strong>530 (phút)</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Chia khoảng trên trục dọc không đều nhau', wrong: 'Đặt vạch 0 → 10 cách 1 ô ly, nhưng từ 10 → 30 cũng chỉ cách 1 ô ly.', right: 'Mọi khoảng chia liên tiếp trên trục dọc phải có độ dài và bước nhảy bằng nhau (trừ khi có ký hiệu nét gấp khúc cắt trục từ 0).' },
        { title: 'Bẫy 2: Nhìn chiều cao cột bị cắt trục rồi kết luận gấp đôi sai', wrong: 'Thấy trên biểu đồ cắt trục từ 20, cột 35 cao gấp đôi cột 27 nên nói 35 gấp đôi 27.', right: 'Khi trục bị cắt, luôn đọc <strong>con số thật</strong> ghi trên trục hoặc đỉnh cột để so sánh tỉ lệ, không ước lượng bằng mắt thường!' }
      ],
      quickCheck: [
        { q: 'Khi vẽ một biểu đồ cột chuẩn, quy tắc nào sau đây là ĐÚNG?', opts: ['Cột có số liệu lớn hơn phải vẽ rộng hơn', 'Các cột hình chữ nhật phải có chiều rộng bằng nhau', 'Trục dọc có thể chia khoảng không đều tùy ý', 'Không cần ghi tên biểu đồ và đơn vị đo'], ans: 1, exp: 'Trong biểu đồ cột, mọi cột đều có chiều rộng bằng nhau; chỉ chiều cao của cột biểu thị độ lớn số liệu.' },
        { q: 'Số phong bao lì xì bán được của 4 lớp là: 6A (32), 6B (27), 6C (35), 6D (30). Tổng số phong bao cả 4 lớp bán được là:', opts: ['114 phong bao', '124 phong bao', '134 phong bao', '120 phong bao'], ans: 1, exp: 'Tổng số phong bao = 32 + 27 + 35 + 30 = 124 phong bao.' },
        { q: 'Trên biểu đồ cột lợi nhuận quý I (triệu đồng), cột Tháng 1 vẽ hướng xuống dưới trục ngang tới vạch −10 biểu thị điều gì?', opts: ['Cửa hàng lãi 10 triệu đồng', 'Cửa hàng hòa vốn', 'Cửa hàng bị lỗ 10 triệu đồng', 'Biểu đồ vẽ nhầm chiều'], ans: 2, exp: 'Lợi nhuận âm (−10 triệu đồng) biểu diễn bằng cột hướng xuống dưới trục 0, nghĩa là cửa hàng bị lỗ 10 triệu đồng.' }
      ]
    },

    /* ===================== BÀI 41 ===================== */
    {
      num: 'Bài 41',
      name: 'Biểu đồ cột kép',
      pages: 'tr. 82–86',
      core: 'Biểu đồ cột kép ghép <strong>2 cột khác màu đứng sát nhau</strong> cho từng đối tượng để so sánh trực tiếp 2 tập dữ liệu cùng tiêu chí, bắt buộc có <strong>chú giải màu</strong>.',
      example: 'Học lực 6A (xanh) vs 6B (cam): Giỏi (13 | 9), Khá (16 | 18).',
      hook: 'Muốn so sánh điểm lớp 6A với lớp 6B hay lượng mưa 2 thành phố, đặt 2 biểu đồ rời rất khó liếc qua lại — <strong>biểu đồ cột kép</strong> kéo từng cặp cột đứng ngay sát vai nhau, tô 2 màu riêng để so sánh trong 1 giây!',
      whenUsed: 'Vẽ biểu đồ cột kép từ bảng 2 dòng số liệu · Đọc giá trị theo đúng màu chú giải · Tính chênh lệch và tổng giữa 2 nhóm · Nhận xét xu hướng & chọn cách ghép cặp trục ngang tối ưu.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Biểu đồ cột kép so sánh học lực lớp 6A và lớp 6B kèm chú giải hai màu">' +
          '<text x="122" y="16" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">BIỂU ĐỒ CỘT KÉP · 6A &amp; 6B</text>' +
          '<rect x="220" y="6" width="90" height="36" rx="7" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<rect x="228" y="13" width="10" height="10" rx="2" fill="var(--sub-tap2)"/>' +
          '<text x="244" y="22" font-size="11" font-weight="700" fill="var(--ink)">Lớp 6A</text>' +
          '<rect x="228" y="27" width="10" height="10" rx="2" fill="var(--page-accent)"/>' +
          '<text x="244" y="36" font-size="11" font-weight="700" fill="var(--ink)">Lớp 6B</text>' +
          '<line x1="38" y1="30" x2="38" y2="128" stroke="var(--ink)" stroke-width="1.8"/>' +
          '<line x1="38" y1="128" x2="306" y2="128" stroke="var(--ink)" stroke-width="1.8"/>' +
          '<line x1="38" y1="84" x2="302" y2="84" stroke="var(--border)" stroke-dasharray="3 3"/>' +
          '<line x1="38" y1="40" x2="302" y2="40" stroke="var(--border)" stroke-dasharray="3 3"/>' +
          '<text x="32" y="132" text-anchor="end" font-size="11" font-weight="700" fill="var(--muted)">0</text>' +
          '<text x="32" y="88" text-anchor="end" font-size="11" font-weight="700" fill="var(--muted)">10</text>' +
          '<text x="32" y="44" text-anchor="end" font-size="11" font-weight="700" fill="var(--muted)">20</text>' +
          '<rect x="58" y="70.8" width="24" height="57.2" rx="4" fill="var(--sub-tap2)" fill-opacity="0.88"/>' +
          '<text x="70" y="66" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sub-tap2)">13</text>' +
          '<rect x="84" y="88.4" width="24" height="39.6" rx="4" fill="var(--page-accent)" fill-opacity="0.88"/>' +
          '<text x="96" y="83.5" text-anchor="middle" font-size="11" font-weight="800" fill="var(--page-accent)">9</text>' +
          '<text x="83" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Giỏi</text>' +
          '<rect x="144" y="57.6" width="24" height="70.4" rx="4" fill="var(--sub-tap2)" fill-opacity="0.88"/>' +
          '<text x="156" y="53" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sub-tap2)">16</text>' +
          '<rect x="170" y="48.8" width="24" height="79.2" rx="4" fill="var(--page-accent)" fill-opacity="0.88"/>' +
          '<text x="182" y="44" text-anchor="middle" font-size="11" font-weight="800" fill="var(--page-accent)">18</text>' +
          '<text x="169" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Khá</text>' +
          '<rect x="230" y="88.4" width="24" height="39.6" rx="4" fill="var(--sub-tap2)" fill-opacity="0.88"/>' +
          '<text x="242" y="83.5" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sub-tap2)">9</text>' +
          '<rect x="256" y="84" width="24" height="44" rx="4" fill="var(--page-accent)" fill-opacity="0.88"/>' +
          '<text x="268" y="79" text-anchor="middle" font-size="11" font-weight="800" fill="var(--page-accent)">10</text>' +
          '<text x="255" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Trung bình</text>' +
        '</svg>',
      points: [
        { label: 'Mục đích của biểu đồ cột kép', body: 'Ghép 2 biểu đồ cột cùng tiêu chí vào chung 1 hệ trục giúp <strong>so sánh trực tiếp hai tập dữ liệu</strong> (VD: lớp 6A vs 6B, Nam vs Nữ, năm 2015 vs 2016) và thấy ngay tương quan hơn–kém.' },
        { label: '3 bước vẽ biểu đồ cột kép', body: '<strong>Bước 1:</strong> Vẽ trục ngang & trục dọc chung. <strong>Bước 2:</strong> Tại mỗi đối tượng, vẽ 2 cột đứng cạnh nhau có chiều rộng bằng nhau. <strong>Bước 3:</strong> Tô 2 màu (hoặc gạch chéo khác nhau), lập <strong>bảng chú giải</strong> và đặt tên biểu đồ.' },
        { label: 'Đọc tương quan & xu hướng', body: 'So sánh 2 cột trong cùng 1 cặp để tìm <strong>chênh lệch</strong>; quét theo cùng một màu từ trái sang phải để nhận ra <strong>xu hướng tăng dần hay giảm dần</strong> theo thời gian.' },
        { label: 'Chọn cách ghép cặp thông minh', body: 'Muốn so sánh 2 năm tại mỗi địa điểm (như độ mặn năm 2015 và 2016 ở từng trạm sông Vàm Cỏ), đặt <strong>tên trạm trên trục ngang</strong> và ghép 2 cột năm 2015–2016 kề nhau sẽ dễ nhìn hơn hẳn!' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · So sánh & nhận xét xu hướng (SGK Ví dụ Hình 9.19)',
          problem: 'Số bàn thắng của Messi và Ronaldo qua 3 năm: 2016 (59 | 55), 2017 (54 | 53), 2018 (51 | 49). So sánh mỗi năm và nêu xu hướng từ 2016 đến 2018.',
          hint: 'So sánh hai cột kề nhau ở từng năm, rồi nhìn độ cao từng màu từ trái sang phải.',
          steps: [
            '<strong>Bước 1 (So sánh từng năm):</strong> Năm 2016: 59 > 55; năm 2017: 54 > 53; năm 2018: 51 > 49 ⇒ Trong cả 3 năm, số bàn thắng của <strong>Messi luôn nhiều hơn Ronaldo</strong>.',
            '<strong>Bước 2 (Nhận xét xu hướng):</strong> Messi giảm 59 → 54 → 51; Ronaldo giảm 55 → 53 → 49 ⇒ Số bàn thắng của <strong>cả hai cầu thủ đều có xu hướng giảm dần</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Tìm chênh lệch lớn nhất giữa 2 nhóm (SGK Luyện tập 2)',
          problem: 'Chiều cao trung bình (cm) của Nam và Nữ ở 4 nước: Việt Nam (162,1 | 152,2), Singapore (171 | 160), Nhật Bản (172 | 158), Hàn Quốc (170,7 | 157,4). Chênh lệch chiều cao giữa nam và nữ ở nước nào lớn nhất?',
          hint: 'Tính hiệu (Nam − Nữ) của từng nước rồi so sánh 4 kết quả vừa tìm được.',
          steps: [
            '<strong>Bước 1 (Tính hiệu từng nước):</strong> Việt Nam: 162,1 − 152,2 = <strong>9,9</strong> cm; Singapore: 171 − 160 = <strong>11</strong> cm.',
            '<strong>Bước 2 (Tiếp tục):</strong> Nhật Bản: 172 − 158 = <strong>14</strong> cm; Hàn Quốc: 170,7 − 157,4 = <strong>13,3</strong> cm.',
            '<strong>Bước 3 (Kết luận):</strong> Vì 14 > 13,3 > 11 > 9,9 nên chênh lệch chiều cao giữa nam và nữ ở <strong>Nhật Bản lớn nhất (14 cm)</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Cộng gộp cả hai loại theo mùa (SGK Bài 9.20)',
          problem: 'Số quạt trần và quạt cây bán được: Tháng 5 (35 | 51), Tháng 6 (41 | 49), Tháng 7 (37 | 32); Tháng 10 (15 | 13), Tháng 11 (17 | 23), Tháng 12 (20 | 17). So sánh tổng số quạt bán được trong 3 tháng 5, 6, 7 và 3 tháng 10, 11, 12.',
          hint: 'Tính tổng quạt trần + quạt cây ở từng cụm 3 tháng rồi so sánh.',
          steps: [
            '<strong>Bước 1 (Tháng 5, 6, 7):</strong> Quạt trần: 35 + 41 + 37 = 113; Quạt cây: 51 + 49 + 32 = 132 ⇒ Tổng = 113 + 132 = <strong>245 (chiếc)</strong>.',
            '<strong>Bước 2 (Tháng 10, 11, 12):</strong> Quạt trần: 15 + 17 + 20 = 52; Quạt cây: 13 + 23 + 17 = 53 ⇒ Tổng = 52 + 53 = <strong>105 (chiếc)</strong>.',
            '<strong>Bước 3 (Kết luận):</strong> Ba tháng mùa hè (5, 6, 7) bán nhiều hơn ba tháng cuối năm là 245 − 105 = <strong>140 chiếc</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhìn lộn màu hai nhóm vì không đọc hộp chú giải', wrong: 'Mặc định cột bên trái luôn là Nam hoặc luôn là nhóm lớn hơn mà không kiểm tra chú giải màu.', right: 'Luôn đọc hộp <strong>Chú giải</strong> đầu tiên, rồi đối chiếu đúng màu cột trái và cột phải.' },
        { title: 'Bẫy 2: Vẽ khoảng cách giữa 2 cột trong cùng 1 cặp quá xa', wrong: 'Tách rời tất cả các cột cách đều nhau khiến người xem không phân biệt được đâu là một cặp.', right: 'Hai cột cùng một đối tượng vẽ <strong>dính sát nhau</strong>, giữa hai cặp khác nhau mới chừa khoảng trống đều.' }
      ],
      quickCheck: [
        { q: 'Lớp 6A có học lực: Giỏi 13, Khá 16, TB 9, Yếu 2; lớp 6B có: Giỏi 9, Khá 18, TB 10, Yếu 5. Lớp nào có sĩ số nhiều hơn và nhiều hơn mấy bạn?', opts: ['Lớp 6A nhiều hơn 2 bạn', 'Lớp 6B nhiều hơn 2 bạn', 'Hai lớp bằng nhau (40 bạn)', 'Lớp 6B nhiều hơn 4 bạn'], ans: 1, exp: 'Sĩ số 6A = 13 + 16 + 9 + 2 = 40 bạn; sĩ số 6B = 9 + 18 + 10 + 5 = 42 bạn ⇒ Lớp 6B nhiều hơn 2 bạn.' },
        { q: 'Thành phần nào BẮT BUỘC phải có trên biểu đồ cột kép để phân biệt 2 nhóm số liệu?', opts: ['Chú giải màu sắc (hoặc ký hiệu gạch chéo) của 2 nhóm', 'Nét gấp khúc cắt trục', 'Biểu tượng hình vẽ thay cho cột', 'Đường cong nối các đỉnh cột'], ans: 0, exp: 'Biểu đồ cột kép luôn cần bảng chú giải màu sắc/hoa văn để biết mỗi màu đại diện cho nhóm dữ liệu nào.' },
        { q: 'Muốn so sánh trực tiếp độ mặn năm 2015 và 2016 tại mỗi trạm (Cầu Nối, Bến Lức), cách vẽ nào thuận tiện nhất?', opts: ['Đặt hai năm 2015, 2016 trên trục ngang', 'Đặt tên trạm (Cầu Nối, Bến Lức) trên trục ngang và ghép 2 cột năm 2015–2016 kề nhau', 'Vẽ 2 biểu đồ cột đơn tách riêng', 'Chỉ vẽ biểu đồ năm 2016'], ans: 1, exp: 'Đặt từng trạm trên trục ngang để cột năm 2015 và 2016 đứng sát nhau tại mỗi trạm sẽ so sánh tăng/giảm dễ nhất.' }
      ]
    },

    /* ===================== BÀI 42 ===================== */
    {
      num: 'Bài 42',
      name: 'Kết quả có thể và sự kiện',
      pages: 'tr. 89–93',
      core: 'Mọi khả năng xảy ra của trò chơi/thí nghiệm là <strong>kết quả có thể</strong>. Phân biệt 3 loại sự kiện: <strong>Chắc chắn</strong>, <strong>Có thể</strong> và <strong>Không thể</strong>.',
      example: 'Gieo xúc xắc: mặt 7 chấm là Không thể; nhỏ hơn 7 là Chắc chắn.',
      hook: 'Khi tung đồng xu, gieo xúc xắc hay quay chiếc nón kì diệu, không ai đoán chắc trước lượt tới ra gì — nhưng ta liệt kê được hết các <strong>kết quả có thể</strong> và biết ngay một <strong>sự kiện</strong> là Chắc chắn, Có thể hay Không thể!',
      whenUsed: 'Liệt kê tập hợp các kết quả có thể · Tìm kết quả thuận lợi cho một sự kiện · Xét sự kiện xảy ra hay không từ kết quả cụ thể · Phân loại sự kiện Chắc chắn / Có thể / Không thể.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ 3 loại sự kiện Không thể, Có thể và Chắc chắn khi gieo con xúc xắc 6 mặt">' +
          '<text x="160" y="18" text-anchor="middle" font-size="13" font-weight="800" fill="var(--page-accent)">GIEO XÚC XẮC · 6 KẾT QUẢ {1; 2; 3; 4; 5; 6}</text>' +
          '<rect x="10" y="30" width="94" height="92" rx="10" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="2"/>' +
          '<text x="57" y="50" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--active-beacon)">KHÔNG THỂ</text>' +
          '<text x="57" y="70" text-anchor="middle" font-size="15" font-weight="800" fill="var(--active-beacon)">0%</text>' +
          '<text x="57" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Ra mặt 7 chấm</text>' +
          '<text x="57" y="108" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--muted)">Không bao giờ</text>' +
          '<rect x="113" y="30" width="94" height="92" rx="10" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<text x="160" y="50" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">CÓ THỂ</text>' +
          '<text x="160" y="70" text-anchor="middle" font-size="14" font-weight="800" fill="var(--page-accent)">0% → 100%</text>' +
          '<text x="160" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Ra số chẵn</text>' +
          '<text x="160" y="108" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--muted)">Tùy lần gieo</text>' +
          '<rect x="216" y="30" width="94" height="92" rx="10" fill="var(--sub-tap2-soft)" stroke="var(--sub-tap2)" stroke-width="2"/>' +
          '<text x="263" y="50" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--sub-tap2)">CHẮC CHẮN</text>' +
          '<text x="263" y="70" text-anchor="middle" font-size="15" font-weight="800" fill="var(--sub-tap2)">100%</text>' +
          '<text x="263" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Nhỏ hơn 7</text>' +
          '<text x="263" y="108" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--muted)">Luôn xảy ra</text>' +
          '<rect x="24" y="129" width="272" height="20" rx="6" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="160" y="143" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Mẹo: Từ "hoặc" chỉ cần ĐÚNG 1 TRONG 2 là sự kiện xảy ra!</text>' +
        '</svg>',
      points: [
        { label: 'Tính không đoán trước & Kết quả có thể', body: 'Trong trò chơi, thí nghiệm ngẫu nhiên (chọn mà không nhìn trước), ta không đoán chắc kết quả từng lượt. Mọi kết quả có thể xảy ra gọi là <strong>kết quả có thể</strong> (VD: oẳn-tù-tì có 3 kết quả: Búa, Giấy, Kéo).' },
        { label: 'Liệt kê đủ tất cả kết quả có thể', body: 'Tập kết quả có thể phải chứa <strong>đủ mọi khả năng của dụng cụ thí nghiệm</strong>, không phụ thuộc vài lần thử đầu (VD: gieo xúc xắc 7 lần chưa ra mặt 2, 6 nhưng tập kết quả có thể vẫn là <strong>{1; 2; 3; 4; 5; 6}</strong>).' },
        { label: 'Sự kiện xảy ra hay không xảy ra', body: 'Tùy kết quả cụ thể của lần thử mà một sự kiện <strong>xảy ra</strong> hay <strong>không xảy ra</strong>. Đọc kỹ từ khóa: <em>"hoặc"</em> (đúng 1 trong 2 là xảy ra), <em>"không phải"</em>, <em>"số nguyên tố"</em>.' },
        { label: 'Phân loại 3 mức độ sự kiện', body: '<strong>Sự kiện chắc chắn:</strong> luôn xảy ra với mọi kết quả. <strong>Sự kiện không thể:</strong> không bao giờ xảy ra. <strong>Sự kiện có thể:</strong> có lúc xảy ra, có lúc không xảy ra.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Liệt kê kết quả thuận lợi & Xét sự kiện (SGK Bài 9.25)',
          problem: 'Gieo một con xúc xắc 6 mặt. a) Liệt kê các kết quả có thể để sự kiện "Số chấm xuất hiện là số nguyên tố" xảy ra. b) Nếu ra mặt 5 chấm, sự kiện "Số chấm xuất hiện không phải là 6" có xảy ra không?',
          hint: 'Kiểm tra từng số 1, 2, 3, 4, 5, 6 xem số nào là số nguyên tố (cẩn thận số 1!).',
          steps: [
            '<strong>Bước 1 (Câu a):</strong> Các mặt xúc xắc là 1; 2; 3; 4; 5; 6. Trong đó các số nguyên tố là <strong>2; 3; 5</strong> (số 1 không phải số nguyên tố, 4 và 6 là hợp số).',
            '<strong>Bước 2 (Câu b):</strong> Vì mặt xuất hiện là 5 và 5 ≠ 6 nên sự kiện "Số chấm xuất hiện không phải là 6" <strong>CÓ xảy ra</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Sự kiện có từ khóa "không" và "hoặc" (SGK Bài 9.26)',
          problem: 'Quay tấm bìa có các ô ghi Cáo, Gấu, Nai. a) Liệt kê kết quả có thể của thí nghiệm và kết quả để "Mũi tên không chỉ vào ô Nai" xảy ra. b) Nếu mũi tên chỉ vào ô Nai thì sự kiện "Chỉ vào ô Gấu hoặc Nai" có xảy ra không?',
          hint: 'Chú ý: mỗi loại kết quả chỉ liệt kê 1 lần; từ "hoặc" chỉ cần khớp 1 trong 2 ô là đủ!',
          steps: [
            '<strong>Bước 1 (Câu a):</strong> Các kết quả có thể gồm 3 loại: <strong>Cáo, Gấu, Nai</strong>. Sự kiện "không chỉ vào ô Nai" xảy ra khi mũi tên chỉ vào <strong>Cáo hoặc Gấu</strong>.',
            '<strong>Bước 2 (Câu b):</strong> Mũi tên chỉ vào ô Nai khớp với điều kiện "Gấu hoặc Nai" ⇒ Sự kiện này <strong>CÓ xảy ra</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Tính điểm trò chơi để xét sự kiện thắng (SGK Bài 9.27)',
          problem: 'Mỗi lượt gieo xúc xắc trúng số đã chọn được +10 điểm, trượt bị trừ 5 điểm. An chọn số 3 và gieo được 2; 3; 6; 4; 3. Bình chọn số 4 và gieo được 4; 3; 4; 5; 4. Ai thắng cuộc?',
          hint: 'Đếm số lần trúng và số lần trượt của mỗi bạn rồi tính tổng điểm.',
          steps: [
            '<strong>Bước 1 (Điểm của An):</strong> Số 3 xuất hiện 2 lần (trúng 2, trượt 3) ⇒ Điểm An = 2 · 10 − 3 · 5 = 20 − 15 = <strong>5 (điểm)</strong>.',
            '<strong>Bước 2 (Điểm của Bình):</strong> Số 4 xuất hiện 3 lần (trúng 3, trượt 2) ⇒ Điểm Bình = 3 · 10 − 2 · 5 = 30 − 10 = <strong>20 (điểm)</strong>.',
            '<strong>Bước 3 (Kết luận):</strong> Vì 20 > 5 nên <strong>Bình thắng cuộc</strong> (sự kiện "Bình thắng" xảy ra).'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm kết quả đã thử vài lần thành toàn bộ kết quả có thể', wrong: 'Gieo xúc xắc 7 lần chỉ ra các số 1; 3; 4; 5 rồi kết luận tập kết quả có thể là {1; 3; 4; 5}.', right: 'Phải liệt kê đủ mọi mặt của xúc xắc: <strong>{1; 2; 3; 4; 5; 6}</strong> dù mặt 2 và 6 chưa xuất hiện trong 7 lần thử.' },
        { title: 'Bẫy 2: Tính nhầm số 1 là số nguyên tố khi xét sự kiện xúc xắc', wrong: 'Ghi các kết quả ra số nguyên tố là 1; 2; 3; 5 (4 kết quả).', right: 'Số 1 KHÔNG phải số nguyên tố (cũng không là hợp số) ⇒ chỉ có <strong>3 kết quả là 2; 3; 5</strong>!' }
      ],
      quickCheck: [
        { q: 'Gieo một con xúc xắc 6 mặt. Sự kiện nào sau đây là sự kiện KHÔNG THỂ?', opts: ['Số chấm xuất hiện là số nguyên tố', 'Số chấm xuất hiện nhỏ hơn 7', 'Số chấm xuất hiện lớn hơn 6', 'Số chấm xuất hiện là số chẵn'], ans: 2, exp: 'Xúc xắc chỉ có từ 1 đến 6 chấm nên không bao giờ xuất hiện mặt lớn hơn 6.' },
        { q: 'Tròn gieo xúc xắc 7 lần được các mặt: 1; 4; 5; 1; 1; 3; 5. Tập hợp tất cả các kết quả có thể của thí nghiệm gieo xúc xắc là:', opts: ['{1; 3; 4; 5}', '{1; 2; 3; 4; 5; 6}', '{1; 4; 5}', '{2; 6}'], ans: 1, exp: 'Kết quả có thể của phép gieo xúc xắc luôn là đủ 6 mặt {1; 2; 3; 4; 5; 6}.' },
        { q: 'Gieo một con xúc xắc 6 mặt. Có bao nhiêu kết quả có thể làm sự kiện "Số chấm xuất hiện là số nguyên tố" xảy ra?', opts: ['2 kết quả (3; 5)', '3 kết quả (2; 3; 5)', '4 kết quả (1; 2; 3; 5)', '3 kết quả (1; 3; 5)'], ans: 1, exp: 'Trong 6 mặt từ 1 đến 6, các số nguyên tố là 2, 3, 5 (nhớ số 1 không phải số nguyên tố) ⇒ có 3 kết quả.' }
      ]
    },

    /* ===================== BÀI 43 ===================== */
    {
      num: 'Bài 43',
      name: 'Xác suất thực nghiệm',
      pages: 'tr. 94–96',
      core: 'Thực hiện thí nghiệm <strong>n</strong> lần, sự kiện A xảy ra <strong>k</strong> lần ⇒ Xác suất thực nghiệm <strong>P(A) = k / n</strong>, giá trị luôn nằm từ <strong>0 đến 1</strong>.',
      example: 'Đo 40 lần, thành công 35 lần ⇒ P = 35 / 40 = 7 / 8 = 87,5%.',
      hook: 'Để đo xem một sự kiện "dễ xảy ra" hay "hiếm xảy ra" bằng con số cụ thể từ <strong>0 đến 1</strong>, chỉ cần làm thí nghiệm thật <strong>n lần</strong>, đếm xem sự kiện xuất hiện <strong>k lần</strong> rồi lập tỉ số <strong>k / n</strong>!',
      whenUsed: 'Tính xác suất thực nghiệm P = k / n (rút gọn phân số hoặc đổi %) · Cộng nhiều nhóm trong bảng tần số/kiểm đếm tìm k và n · Tính xác suất sự kiện phủ định "Không xảy ra" · Giải thích vì sao hai lần thí nghiệm cho kết quả khác nhau.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Công thức xác suất thực nghiệm P bằng k chia n và thang đo từ 0 đến 1">' +
          '<rect x="18" y="8" width="284" height="58" rx="12" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<text x="72" y="43" text-anchor="middle" font-size="16" font-weight="800" fill="var(--page-accent)">P(A) =</text>' +
          '<text x="196" y="29" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">k (Số lần A xảy ra)</text>' +
          '<line x1="112" y1="37" x2="280" y2="37" stroke="var(--ink)" stroke-width="2"/>' +
          '<text x="196" y="55" text-anchor="middle" font-size="13" font-weight="800" fill="var(--active-beacon)">n (Tổng số lần thử)</text>' +
          '<text x="160" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="var(--muted)">THANG ĐO KHẢ NĂNG XẢY RA (0 ≤ P ≤ 1)</text>' +
          '<line x1="34" y1="104" x2="286" y2="104" stroke="var(--border)" stroke-width="5" stroke-linecap="round"/>' +
          '<line x1="34" y1="104" x2="254" y2="104" stroke="var(--sub-tap2)" stroke-width="5" stroke-linecap="round"/>' +
          '<circle cx="34" cy="104" r="6" fill="var(--active-beacon)"/>' +
          '<circle cx="160" cy="104" r="5" fill="var(--page-accent)"/>' +
          '<circle cx="254" cy="104" r="6" fill="var(--sub-tap2)"/>' +
          '<circle cx="286" cy="104" r="6" fill="var(--sub-sohoc)"/>' +
          '<text x="34" y="124" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">0 (0%)</text>' +
          '<text x="160" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">1/2 (50%)</text>' +
          '<text x="286" y="124" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sub-sohoc)">1 (100%)</text>' +
          '<text x="160" y="145" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sub-tap2)">VD: k = 35, n = 40 ⇒ P = 35/40 = 87,5%</text>' +
        '</svg>',
      points: [
        { label: 'Thang đo khả năng từ 0 đến 1', body: 'Khả năng xảy ra một sự kiện là con số từ <strong>0 đến 1</strong> (hay 0% đến 100%): bằng <strong>0</strong> là không bao giờ xảy ra, bằng <strong>1</strong> là chắc chắn xảy ra, trong khoảng giữa là có thể xảy ra.' },
        { label: 'Công thức xác suất thực nghiệm', body: 'Thực hiện thí nghiệm <strong>n lần</strong>, sự kiện A xảy ra <strong>k lần</strong> ⇒ Xác suất thực nghiệm của A là <strong>P(A) = k / n</strong>. Nên rút gọn phân số tối giản hoặc đổi sang số thập phân / phần trăm.' },
        { label: 'Tính chất & Sự phụ thuộc thực nghiệm', body: 'Vì 0 ≤ k ≤ n nên luôn có <strong>0 ≤ P(A) ≤ 1</strong> (không bao giờ lớn hơn 1 hay âm). Xác suất thực nghiệm phụ thuộc vào <strong>người thực hiện</strong> và <strong>số lần thử n</strong>.' },
        { label: 'Cộng nhóm & Sự kiện phủ định "Không A"', body: 'Nếu đề cho bảng nhiều giá trị, cộng các ô thỏa điều kiện để tìm k và cộng hết bảng để tìm n. Với sự kiện <em>"không xảy ra A"</em>: số lần là <strong>n − k</strong> ⇒ <strong>P(không A) = (n − k) / n</strong>.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Tính xác suất từ bảng nhiều giá trị (SGK Bài 9.29)',
          problem: 'Minh gieo xúc xắc 100 lần thu được số lần xuất hiện các mặt 1; 2; 3; 4; 5; 6 lần lượt là: 15; 20; 18; 22; 10; 15. Tính xác suất thực nghiệm của sự kiện: a) Số chấm là số chẵn; b) Số chấm lớn hơn 2.',
          hint: 'Số chẵn gồm mặt 2, 4, 6; số lớn hơn 2 gồm mặt 3, 4, 5, 6 (không tính mặt 2!).',
          steps: [
            '<strong>Bước 1 (Câu a — Số chẵn):</strong> Số lần ra mặt chẵn (2, 4, 6) là k = 20 + 22 + 15 = <strong>57</strong> ⇒ P = 57 / 100 = <strong>0,57 (hay 57%)</strong>.',
            '<strong>Bước 2 (Câu b — Lớn hơn 2):</strong> Số lần ra mặt 3, 4, 5, 6 là k = 18 + 22 + 10 + 15 = <strong>65</strong>.',
            '<strong>Bước 3 (Rút gọn):</strong> P = 65 / 100 = <strong>13 / 20 (hay 65%)</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Tìm tổng n từ bảng kiểm đếm rồi tính xác suất (SGK Bài 9.30)',
          problem: 'An quay tấm bìa một số lần, đếm được 17 lần mũi tên chỉ ô màu Xanh và 7 lần chỉ ô màu Vàng. Hỏi An đã quay bao nhiêu lần và tính xác suất thực nghiệm mũi tên chỉ ô màu Xanh?',
          hint: 'Đừng chia 17 cho 7! Phải cộng cả hai màu để ra tổng số lần quay n trước.',
          steps: [
            '<strong>Bước 1 (Tìm tổng số lần quay n):</strong> n = 17 + 7 = <strong>24 (lần)</strong>.',
            '<strong>Bước 2 (Tính xác suất thực nghiệm):</strong> Số lần chỉ ô Xanh là k = 17 ⇒ P(Xanh) = <strong>17 / 24</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Tính xác suất sự kiện phủ định "Không là…" (SGK Bài 9.32)',
          problem: 'Bình rút ngẫu nhiên bóng (có hoàn lại) 100 lần được: Xanh 43, Đỏ 22, Tím 18, Vàng 17. Tính xác suất thực nghiệm của sự kiện: a) Lấy được bóng màu xanh; b) Bóng lấy ra không phải màu đỏ.',
          hint: 'Cách nhanh cho câu b: lấy tổng 100 trừ đi số lần ra bóng đỏ (22)!',
          steps: [
            '<strong>Bước 1 (Câu a):</strong> P(Xanh) = 43 / 100 = <strong>0,43 (hay 43%)</strong>.',
            '<strong>Bước 2 (Câu b):</strong> Số lần lấy bóng không phải màu đỏ là k = 100 − 22 = <strong>78 (lần)</strong> (kiểm tra: 43 + 18 + 17 = 78 ✓).',
            '<strong>Bước 3 (Kết quả):</strong> P(Không đỏ) = 78 / 100 = <strong>39 / 50 (hay 78%)</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Chia cho số lần còn lại thay vì tổng số lần thử n', wrong: 'Quay 17 lần Xanh và 7 lần Vàng rồi tính P(Xanh) = 17 / 7 (ra kết quả lớn hơn 1!).', right: 'Mẫu số LUÔN là tổng số lần thử n = 17 + 7 = 24 ⇒ <strong>P(Xanh) = 17 / 24</strong> (nhỏ hơn 1!).' },
        { title: 'Bẫy 2: Nghĩ xác suất thực nghiệm của hai người phải giống hệt nhau', wrong: 'Cho rằng Vuông tung 50 lần được P = 30/50 còn Tròn tung 100 lần được P = 55/100 nên có một bạn tính sai.', right: '<strong>Cả hai bạn đều đúng</strong> vì xác suất thực nghiệm phụ thuộc vào người thực hiện và số lần thử của mỗi thí nghiệm.' }
      ],
      quickCheck: [
        { q: 'Khoa lấy ngẫu nhiên 1 viên bi (có hoàn lại) 30 lần, trong đó có 13 lần lấy được bi đỏ. Xác suất thực nghiệm của sự kiện "Khoa lấy được bi đỏ" là:', opts: ['13 / 17', '17 / 30', '13 / 30', '30 / 13'], ans: 2, exp: 'Tổng số lần thử n = 30, số lần lấy được bi đỏ k = 13 ⇒ P = k / n = 13 / 30.' },
        { q: 'Vuông tung đồng xu 50 lần thấy 30 lần sấp (P = 30/50); Tròn tung đồng xu đó 100 lần thấy 55 lần sấp (P = 55/100). Kết luận nào ĐÚNG?', opts: ['Chỉ Vuông đúng', 'Chỉ Tròn đúng', 'Cả hai bạn đều đúng với thí nghiệm của mình', 'Cả hai đều sai vì phải đúng 1/2'], ans: 2, exp: 'Xác suất thực nghiệm phụ thuộc vào người thực hiện và số lần thử nên cả Vuông và Tròn đều tính đúng.' },
        { q: 'Bình rút bóng 100 lần, trong đó có 22 lần ra bóng đỏ. Xác suất thực nghiệm của sự kiện "Bóng lấy ra KHÔNG phải màu đỏ" là:', opts: ['22 / 100', '78 / 100', '22 / 78', '100 / 78'], ans: 1, exp: 'Số lần lấy bóng không phải màu đỏ là 100 − 22 = 78 ⇒ P = 78 / 100 (= 39 / 50 = 78%).' }
      ]
    }
  ];
})();
