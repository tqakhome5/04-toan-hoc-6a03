/**
 * assets/data/ch07-data.js — Dữ Liệu Ôn Nhanh 5 Phút Từng Bài (Chương VII · 4/4 Bài SGK Toán 6 KNTT Tập 2)
 * Chuẩn sgk-to-web v4.1: 100% kiến thức & quy ước SGK · 4 Sơ đồ SVG · 12 Dạng bài Phiếu tối · 8 Bẫy · 12 Câu Mini-Check
 */
(function () {
  'use strict';
  window.TOAN6_CHAPTER_LESSONS = window.TOAN6_CHAPTER_LESSONS || {};

  window.TOAN6_CHAPTER_LESSONS.ch07 = [
    /* ===================== BÀI 28 ===================== */
    {
      num: 'Bài 28',
      name: 'Số thập phân',
      pages: 'tr. 28–30',
      core: 'Mọi phân số thập phân (mẫu 10, 100, 1 000…) đều viết được thành số thập phân và ngược lại. Số thập phân âm nhỏ hơn 0 và nhỏ hơn số dương; hai số âm có phần số lớn hơn thì nhỏ hơn.',
      example: '−35/100 = −0,35 ; số đối là 0,35 ; −10,186 < −10,08.',
      hook: 'Nhiệt độ mùa đông ở đèo Pha Đin xuống tới <strong>−4,2°C</strong>: dấu <strong>"−"</strong> báo dưới 0 độ, còn phần sau dấu phẩy đo lẻ từng phần mười, phần trăm — đó chính là <strong>số thập phân âm</strong>!',
      whenUsed: 'Đổi phân số thập phân ↔ số thập phân · Nhận biết hàng phần nguyên & phần thập phân · Tìm số đối · So sánh và sắp xếp số thập phân âm–dương.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ cấu tạo số thập phân âm −215,417 và trục so sánh số thập phân">' +
          '<text x="160" y="18" text-anchor="middle" font-size="13" font-weight="800" fill="var(--page-accent)">CẤU TẠO SỐ THẬP PHÂN: −215,417</text>' +
          '<rect x="16" y="26" width="128" height="52" rx="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="1.8"/>' +
          '<text x="80" y="48" text-anchor="middle" font-size="18" font-weight="800" fill="var(--ink)">−215</text>' +
          '<text x="80" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Phần số nguyên</text>' +
          '<circle cx="160" cy="52" r="12" fill="var(--active-beacon)"/>' +
          '<text x="160" y="57" text-anchor="middle" font-size="18" font-weight="800" fill="var(--surface)">,</text>' +
          '<rect x="176" y="26" width="128" height="52" rx="9" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.8"/>' +
          '<text x="240" y="48" text-anchor="middle" font-size="18" font-weight="800" fill="var(--active-beacon)">417</text>' +
          '<text x="240" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Phần thập phân</text>' +
          '<line x1="16" y1="92" x2="304" y2="92" stroke="var(--border)" stroke-dasharray="4 4"/>' +
          '<text x="160" y="109" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">SO SÁNH: a &gt; b ⇒ −a &lt; −b (Đảo dấu!)</text>' +
          '<line x1="24" y1="128" x2="296" y2="128" stroke="var(--muted)" stroke-width="2"/>' +
          '<circle cx="62" cy="128" r="4.5" fill="var(--active-beacon)"/>' +
          '<text x="62" y="147" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--active-beacon)">−10,186</text>' +
          '<circle cx="138" cy="128" r="4.5" fill="var(--active-beacon)"/>' +
          '<text x="138" y="147" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--active-beacon)">−10,08</text>' +
          '<circle cx="206" cy="128" r="4.5" fill="var(--ink)"/>' +
          '<text x="206" y="147" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">0</text>' +
          '<circle cx="268" cy="128" r="4.5" fill="var(--page-accent)"/>' +
          '<text x="268" y="147" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">+1,7</text>' +
        '</svg>',
      points: [
        { label: 'Phân số thập phân & Số thập phân âm/dương', body: 'Các phân số có mẫu 10, 100, 1 000… (kể cả tử âm như −17/10 = −1,7 ; −34/100 = −0,34 ; −25/1 000 = −0,025) gọi là <strong>phân số thập phân</strong>. Mọi phân số thập phân đều viết được thành số thập phân và ngược lại.' },
        { label: 'Cấu tạo hai phần của số thập phân', body: 'Mỗi số thập phân gồm <strong>phần số nguyên</strong> (bên trái dấu ",") và <strong>phần thập phân</strong> (bên phải dấu ","). Với <strong>−215,417</strong>: bên trái gồm hàng trăm (2), chục (1), đơn vị (5); bên phải gồm hàng phần mười (4), phần trăm (1), phần nghìn (7).' },
        { label: 'Hai số đối nhau', body: 'Hai số thập phân chỉ khác nhau dấu "+" và "−" là <strong>hai số đối nhau</strong> (nằm cách đều số 0 về hai phía). Ví dụ: số đối của <strong>1,7</strong> là <strong>−1,7</strong>; số đối của <strong>−0,005</strong> là <strong>0,005</strong>.' },
        { label: 'Quy tắc so sánh hai số thập phân', body: '<strong>Số thập phân âm &lt; 0 &lt; Số thập phân dương</strong>. Với hai số thập phân âm −a và −b (a, b &gt; 0): <strong>nếu a &gt; b thì −a &lt; −b</strong> (so sánh phần dương trước rồi <strong>đảo ngược chiều dấu</strong>).' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Đổi phân số thập phân ↔ số thập phân & tìm số đối',
          problem: 'a) Viết −5/1 000 và −798/10 thành số thập phân rồi tìm số đối. b) Viết −4,2 và −2,4 thành phân số thập phân.',
          hint: 'Đếm số chữ số 0 ở mẫu (10 → 1 chữ số thập phân, 1 000 → 3 chữ số thập phân); tìm số đối chỉ cần đổi dấu!',
          steps: [
            '<strong>Câu a (Đổi phân số):</strong> −5/1 000 = <strong>−0,005</strong> (mẫu có ba chữ số 0 nên phần thập phân đủ 3 chữ số) ⇒ số đối là <strong>0,005</strong>.',
            '−798/10 = <strong>−79,8</strong> (lùi dấu phẩy 1 hàng) ⇒ số đối là <strong>79,8</strong>.',
            '<strong>Câu b (Đổi ngược lại):</strong> −4,2 = <strong>−42/10</strong> ; −2,4 = <strong>−24/10</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · So sánh hai số thập phân âm',
          problem: 'So sánh các cặp số sau: a) −10,186 và −10,08 ; b) −7,52 và −7,6.',
          hint: 'Thêm chữ số 0 tận cùng phần thập phân cho đều hàng, so sánh phần dương rồi đảo ngược chiều dấu!',
          steps: [
            '<strong>Câu a:</strong> So sánh hai số dương: 10,186 &gt; 10,080 (hàng phần mười 1 &gt; 0).',
            'Đảo ngược chiều dấu khi thêm dấu trừ: <strong>−10,186 &lt; −10,08</strong>.',
            '<strong>Câu b:</strong> Vì 7,52 &lt; 7,60 (hàng phần mười 5 &lt; 6) nên đảo chiều được <strong>−7,52 &gt; −7,6</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Sắp xếp thứ tự số thập phân âm–dương',
          problem: 'Sắp xếp các số sau theo thứ tự từ bé đến lớn: 0 ; −8,152 ; 0,12 ; −8,9.',
          hint: 'Chia thành 3 nhóm (số âm &lt; 0 &lt; số dương), sau đó so sánh riêng hai số âm.',
          steps: [
            '<strong>Bước 1 (Tách nhóm):</strong> Hai số âm là −8,152 và −8,9; ở giữa là 0; số dương là 0,12.',
            '<strong>Bước 2 (So sánh hai số âm):</strong> Vì 8,900 &gt; 8,152 nên <strong>−8,9 &lt; −8,152</strong>.',
            '<strong>Kết luận:</strong> Thứ tự từ bé đến lớn là: <strong>−8,9 ; −8,152 ; 0 ; 0,12</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhìn số chữ số thập phân dài hơn là tưởng số lớn hơn', wrong: 'Thấy 152 dài hơn 9 nên nghĩ 8,152 &gt; 8,9 rồi kết luận sai −8,152 &lt; −8,9.', right: 'Phải so sánh từng hàng từ trái sang phải: 8,9 = 8,900 &gt; 8,152 ⇒ đảo dấu được <strong>−8,9 &lt; −8,152</strong>!' },
        { title: 'Bẫy 2: Quên thêm chữ số 0 khi đổi phân số mẫu 100 hoặc 1 000', wrong: 'Viết −5/1 000 = −0,5 hoặc −89/1 000 = −0,89.', right: 'Mẫu 1 000 có <strong>3 chữ số 0</strong> nên phần thập phân phải đủ 3 chữ số: −5/1 000 = <strong>−0,005</strong> ; −89/1 000 = <strong>−0,089</strong>.' }
      ],
      quickCheck: [
        { q: 'Phân số thập phân −89/1 000 viết dưới dạng số thập phân là:', opts: ['−0,89', '−0,089', '−8,9', '−0,0089'], ans: 1, exp: 'Mẫu 1 000 có 3 chữ số 0 nên phần thập phân có đúng 3 chữ số: −89/1 000 = −0,089.' },
        { q: 'Số đối của số thập phân −4,15 là:', opts: ['−4,51', '−4,15', '4,15', '0,415'], ans: 2, exp: 'Hai số đối nhau chỉ khác dấu "+" và "−", nên số đối của −4,15 là 4,15.' },
        { q: 'Trong các so sánh sau, khẳng định nào ĐÚNG?', opts: ['−7,52 < −7,6', '−10,186 > −10,08', '−4,2 < −2,4', '−0,15 > 0'], ans: 2, exp: 'Vì 4,2 > 2,4 nên khi thêm dấu trừ ta đảo chiều dấu được −4,2 < −2,4.' }
      ]
    },

    /* ===================== BÀI 29 ===================== */
    {
      num: 'Bài 29',
      name: 'Tính toán với số thập phân',
      pages: 'tr. 31–34',
      core: 'Cộng, trừ, nhân, chia số thập phân áp dụng y hệt quy tắc dấu số nguyên ℤ: chốt dấu trước, tính phần dương sau. Vận dụng giao hoán, kết hợp, phân phối và mẹo dịch dấu phẩy với 0,1; 0,01 để tính nhanh.',
      example: '(−4,125) · (−2,14) = 8,8275 ; 24,25 : (−0,625) = −38,8.',
      hook: 'Mọi phép tính số thập phân có dấu đều chạy theo 2 bước: <strong>Bước 1 chốt DẤU như số nguyên ℤ</strong> → <strong>Bước 2 tính PHẦN DƯƠNG như Tiểu học</strong> (thẳng dấu phẩy khi cộng/trừ, bỏ dấu phẩy ở số chia khi chia)!',
      whenUsed: 'Cộng/trừ số thập phân âm–dương · Nhân/chia số thập phân có dấu · Tính nhẩm nhân/chia với 0,1; 0,01 · Tính hợp lí biểu thức & bài toán độ cao, nhiệt độ.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Bảng quy tắc dấu bốn phép tính số thập phân và mẹo dịch dấu phẩy với 0,1 và 0,01">' +
          '<rect x="12" y="10" width="144" height="76" rx="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="1.6"/>' +
          '<text x="84" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">CỘNG &amp; TRỪ</text>' +
          '<text x="84" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">(−a) + (−b) = −(a + b)</text>' +
          '<text x="84" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">a − b = a + (−b)</text>' +
          '<text x="84" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted)">Đặt thẳng dấu phẩy</text>' +
          '<rect x="164" y="10" width="144" height="76" rx="9" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.6"/>' +
          '<text x="236" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--active-beacon)">NHÂN &amp; CHIA</text>' +
          '<text x="236" y="49" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ok)">Cùng dấu ⇒ DƯƠNG (+)</text>' +
          '<text x="236" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">Khác dấu ⇒ ÂM (−)</text>' +
          '<rect x="12" y="96" width="296" height="50" rx="9" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>' +
          '<text x="160" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">MẸO DỊCH DẤU PHẨY VỚI 0,1 ; 0,01 ; 0,001</text>' +
          '<text x="86" y="135" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">· 0,01 ⇒ sang TRÁI 2</text>' +
          '<line x1="160" y1="120" x2="160" y2="142" stroke="var(--border)" stroke-width="1.5"/>' +
          '<text x="234" y="135" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--active-beacon)">: 0,01 ⇒ sang PHẢI 2</text>' +
        '</svg>',
      points: [
        { label: 'Cộng, trừ số thập phân có dấu', body: '<strong>Cùng âm:</strong> (−a) + (−b) = −(a + b). <strong>Khác dấu:</strong> lấy phần dương lớn trừ phần dương bé rồi đặt dấu của số có phần dương lớn hơn. <strong>Phép trừ:</strong> đổi thành cộng số đối <strong>a − b = a + (−b)</strong>. Khi đặt tính luôn xếp <strong>thẳng cột dấu phẩy</strong>.' },
        { label: 'Nhân, chia số thập phân có dấu', body: '<strong>Cùng dấu → kết quả DƯƠNG</strong>: (−a) · (−b) = a · b và (−a) : (−b) = a : b. <strong>Khác dấu → kết quả ÂM</strong>: (−a) · b = −(a · b) và (−a) : b = −(a : b) (a, b &gt; 0). Khi chia, dịch dấu phẩy cả hai số sang phải để số chia thành số tự nhiên.' },
        { label: 'Tính nhẩm nhân/chia với 0,1 ; 0,01 ; 0,001', body: '<strong>Nhân</strong> với 0,1; 0,01; 0,001… ⇒ dịch dấu phẩy sang <strong>TRÁI</strong> 1, 2, 3… hàng (VD: 2,057 · 0,1 = 0,2057). <strong>Chia</strong> cho 0,1; 0,01; 0,001… ⇒ dịch dấu phẩy sang <strong>PHẢI</strong> 1, 2, 3… hàng (VD: −31,025 : 0,01 = −3 102,5).' },
        { label: 'Tính hợp lí biểu thức thập phân', body: 'Áp dụng trọn vẹn tính chất <strong>giao hoán, kết hợp, phân phối</strong> và quy tắc dấu ngoặc. Mẹo nhanh: ghép các số cộng phần thập phân tròn nguyên (như 3,45 + 8,55 = 12 ; 2,86 + 3,14 = 6) và đặt thừa số chung!' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Trừ và chia số thập phân có dấu',
          problem: 'Tính: a) 24,716 − 327,5 ; b) 24,25 : (−0,625).',
          hint: 'Câu a đổi trừ thành cộng số đối rồi đặt dấu số lớn hơn; câu b chốt dấu âm trước rồi dịch dấu phẩy sang phải 3 hàng để bỏ dấu phẩy ở 0,625.',
          steps: [
            '<strong>Câu a:</strong> 24,716 − 327,5 = 24,716 + (−327,5) = −(327,500 − 24,716) = <strong>−302,784</strong>.',
            '<strong>Câu b (Chốt dấu):</strong> Chia hai số khác dấu cho kết quả âm: 24,25 : (−0,625) = −(24,250 : 0,625).',
            '<strong>Câu b (Bỏ dấu phẩy ở số chia):</strong> Dịch dấu phẩy sang phải 3 hàng ⇒ −(24 250 : 625) = <strong>−38,8</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Tính hợp lí bằng giao hoán, kết hợp, phân phối',
          problem: 'Tính hợp lí: a) 3,45 − 5,7 + 8,55 ; b) 2,86 · 4 + 3,14 · 4 − 6,01 · 5 + 3².',
          hint: 'Ghép các cặp cộng lại ra số tròn nguyên (0,45 + 0,55 = 1 ; 0,86 + 0,14 = 1) và đặt thừa số chung 4!',
          steps: [
            '<strong>Câu a:</strong> 3,45 − 5,7 + 8,55 = (3,45 + 8,55) − 5,7 = 12 − 5,7 = <strong>6,3</strong>.',
            '<strong>Câu b (Đặt thừa số chung):</strong> 4 · (2,86 + 3,14) − 30,05 + 9 = 4 · 6 − 30,05 + 9.',
            '<strong>Câu b (Tính tiếp):</strong> = 24 + 9 − 30,05 = 33 − 30,05 = <strong>2,95</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Bài toán thực tế có số thập phân âm (Tàu lặn)',
          problem: 'Từ độ cao −0,21 km (so với mực nước biển), tàu thăm dò lặn xuống sâu thêm mỗi phút 0,021 km. Tính độ cao của tàu sau 10 phút.',
          hint: 'Lặn xuống sâu thêm nghĩa là độ cao giảm đi (trừ thêm quãng đường đã lặn xuống).',
          steps: [
            '<strong>Bước 1 (Độ sâu lặn thêm sau 10 phút):</strong> 0,021 · 10 = <strong>0,21 (km)</strong>.',
            '<strong>Bước 2 (Độ cao mới của tàu):</strong> (−0,21) − 0,21 = (−0,21) + (−0,21) = <strong>−0,42 (km)</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm hướng dịch dấu phẩy khi chia cho 0,1 ; 0,01', wrong: 'Tính (−28,45) : (−0,01) = 0,2845 (dịch sang trái nhầm với phép nhân).', right: 'Chia cho 0,01 chính là <strong>nhân với 100</strong> nên phải dịch dấu phẩy sang <strong>PHẢI 2 hàng</strong>: (−28,45) : (−0,01) = <strong>2 845</strong>.' },
        { title: 'Bẫy 2: Quên đổi "−(−)" thành "+" khi trừ số thập phân âm', wrong: 'Tính (−11,254) − (−7,35) = −18,604.', right: 'Đổi trừ số âm thành cộng số dương: (−11,254) + 7,350 = −(11,254 − 7,350) = <strong>−3,904</strong>.' }
      ],
      quickCheck: [
        { q: 'Kết quả của phép tính (−12,245) + (−8,235) là:', opts: ['−20,48', '20,48', '−4,01', '−20,47'], ans: 0, exp: 'Cộng hai số âm: −(12,245 + 8,235) = −20,480 = −20,48.' },
        { q: 'Tính nhẩm (−4,125) · 0,01 được kết quả là:', opts: ['−412,5', '−0,4125', '−0,04125', '0,04125'], ans: 2, exp: 'Nhân với 0,01 thì dịch dấu phẩy sang TRÁI 2 hàng và giữ dấu âm: −0,04125.' },
        { q: 'Kết quả của phép chia (−4,625) : (−1,25) là:', opts: ['−3,7', '3,7', '37', '0,37'], ans: 1, exp: 'Chia hai số cùng dấu âm cho kết quả dương: 4,625 : 1,25 = 462,5 : 125 = 3,7.' }
      ]
    },

    /* ===================== BÀI 30 ===================== */
    {
      num: 'Bài 30',
      name: 'Làm tròn và ước lượng',
      pages: 'tr. 35–37',
      core: 'Nhìn chữ số ngay bên phải hàng làm tròn: nhỏ hơn 5 giữ nguyên, từ 5 trở lên cộng thêm 1. Các chữ số sau hàng làm tròn bỏ đi ở phần thập phân và thay bằng chữ số 0 ở phần nguyên.',
      example: '24,037 ≈ 24,0 (phần mười) ; 2 156,8 ≈ 2 160 (hàng chục).',
      hook: 'Báo viết Việt Nam xuất khẩu "gần 480 nghìn tấn gạo" thay vì 479 633 tấn, hay cân nhanh giỏ táo 2,8 kg là 3 kg để biết đủ tiền trả — đó chính là sức mạnh của <strong>làm tròn</strong> và <strong>ước lượng</strong>!',
      whenUsed: 'Làm tròn số thập phân dương & âm đến hàng phần mười, phần trăm, phần nghìn, đơn vị, chục, trăm, nghìn · Ước lượng nhanh kết quả phép tính, tiền mua hàng, tải trọng cầu.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ hai quy tắc làm tròn số phần thập phân 24,037 và phần nguyên 2156,8">' +
          '<rect x="12" y="10" width="296" height="62" rx="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="1.6"/>' +
          '<text x="24" y="29" font-size="11.5" font-weight="800" fill="var(--page-accent)">1) PHẦN THẬP PHÂN (đến hàng phần mười)</text>' +
          '<text x="24" y="56" font-size="17" font-weight="800" fill="var(--ink)">24,0</text>' +
          '<line x1="66" y1="36" x2="66" y2="63" stroke="var(--active-beacon)" stroke-width="2" stroke-dasharray="3 2"/>' +
          '<text x="72" y="56" font-size="17" font-weight="800" fill="var(--muted)">37</text>' +
          '<text x="166" y="47" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">3 &lt; 5 ⇒ giữ 0</text>' +
          '<text x="166" y="63" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">bỏ 37</text>' +
          '<rect x="234" y="34" width="64" height="30" rx="7" fill="var(--surface)" stroke="var(--page-accent)" stroke-width="1.6"/>' +
          '<text x="266" y="54" text-anchor="middle" font-size="15" font-weight="800" fill="var(--page-accent)">24,0</text>' +
          '<rect x="12" y="82" width="296" height="63" rx="9" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.6"/>' +
          '<text x="24" y="101" font-size="11.5" font-weight="800" fill="var(--active-beacon)">2) PHẦN NGUYÊN (đến hàng chục)</text>' +
          '<text x="24" y="129" font-size="16" font-weight="800" fill="var(--ink)">2 15</text>' +
          '<line x1="63" y1="109" x2="63" y2="136" stroke="var(--active-beacon)" stroke-width="2" stroke-dasharray="3 2"/>' +
          '<text x="69" y="129" font-size="16" font-weight="800" fill="var(--muted)">6,8</text>' +
          '<text x="166" y="119" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">6 ≥ 5 ⇒ 5 + 1</text>' +
          '<text x="166" y="135" text-anchor="middle" font-size="11" font-weight="700" fill="var(--active-beacon)">thay 6 → 0, bỏ ,8</text>' +
          '<rect x="234" y="106" width="64" height="30" rx="7" fill="var(--surface)" stroke="var(--active-beacon)" stroke-width="1.6"/>' +
          '<text x="266" y="126" text-anchor="middle" font-size="14.5" font-weight="800" fill="var(--active-beacon)">2 160</text>' +
        '</svg>',
      points: [
        { label: 'Quy tắc chữ số hàng làm tròn', body: 'Xác định <strong>hàng làm tròn</strong> rồi chỉ nhìn <strong>1 chữ số ngay bên phải nó</strong>: nếu chữ số đó <strong>&lt; 5 thì giữ nguyên</strong>; nếu chữ số đó <strong>≥ 5 thì cộng thêm 1</strong> vào chữ số hàng làm tròn.' },
        { label: 'Xử lý các chữ số đứng sau hàng làm tròn', body: 'Nếu ở <strong>phần thập phân thì bỏ đi</strong> (vẫn viết chữ số 0 tại chính hàng làm tròn, VD: 24,037 ≈ 24,0); nếu ở <strong>phần số nguyên thì thay bằng các chữ số 0</strong> để giữ đúng độ lớn (VD: 2 156,8 ≈ 2 160).' },
        { label: 'Làm tròn số thập phân âm', body: 'Bỏ dấu "−" đi, <strong>làm tròn số đối dương</strong> theo đúng quy tắc trên, sau đó <strong>đặt lại dấu "−"</strong> trước kết quả! Ví dụ: −3,146 làm tròn đến hàng phần trăm là <strong>−3,15</strong>.' },
        { label: 'Ước lượng kết quả phép tính & thực tế', body: 'Làm tròn các số hạng, thừa số thành số tròn dễ nhẩm (như 2,8 kg ≈ 3 kg ; 256,3 + 892,37 + 45 ≈ 260 + 890 + 50 = 1 200) để kiểm tra nhanh tiền mua hàng, tải trọng cầu hoặc loại đáp án sai trong 5 giây.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Làm tròn đến hàng phần thập phân, hàng nguyên & số âm',
          problem: 'a) Làm tròn 387,0094 đến hàng phần mười và đến hàng trăm. b) Làm tròn −3,14159 đến hàng phần nghìn.',
          hint: 'Vạch ranh giới ngay sau hàng làm tròn: phần thập phân bỏ đuôi, phần nguyên nhớ thay bằng chữ số 0!',
          steps: [
            '<strong>Câu a (Hàng phần mười):</strong> 387,0 | 094 — chữ số ngay sau là 0 &lt; 5 nên giữ nguyên 0, bỏ 094 ⇒ <strong>387,0</strong>.',
            '<strong>Câu a (Hàng trăm):</strong> 3 | 87,0094 — chữ số ngay sau là 8 ≥ 5 nên 3 + 1 = 4, thay 87 bằng 00 và bỏ phần thập phân ⇒ <strong>400</strong>.',
            '<strong>Câu b (Số âm · hàng phần nghìn):</strong> Xét số đối 3,141 | 59: chữ số ngay sau là 5 ≥ 5 nên 1 + 1 = 2 ⇒ 3,142. Đặt lại dấu "−" được <strong>−3,142</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Ước lượng khoanh vùng nhanh đáp án trắc nghiệm',
          problem: 'Bằng cách ước lượng, chọn kết quả đúng của 256,3 + 892,37 + 45 trong 4 số: 1 190,65 ; 2 356,67 ; 1 193,67 ; 128,67.',
          hint: 'Làm tròn từng số hạng đến hàng chục để khoanh vùng tổng, sau đó kiểm tra đuôi phần thập phân.',
          steps: [
            '<strong>Bước 1 (Ước lượng đến hàng chục):</strong> 256,3 ≈ 260 ; 892,37 ≈ 890 ; 45 ≈ 50.',
            '<strong>Bước 2 (Cộng nhẩm):</strong> 260 + 890 + 50 = <strong>1 200</strong> ⇒ loại ngay 2 356,67 (quá lớn) và 128,67 (quá bé).',
            '<strong>Bước 3 (Kiểm tra phần thập phân):</strong> 0,3 + 0,37 = 0,67 ⇒ loại 1 190,65, chọn ngay <strong>1 193,67</strong> ✓.'
          ]
        },
        {
          type: 'Dạng 3 · Ước lượng bài toán thực tế (Tải trọng qua cầu)',
          problem: 'Xe hàng không chở hàng nặng 12 tấn, chở 9 thùng hàng nặng 1,3 tấn/thùng. Cầu cho phép xe không quá 25 tấn. Hỏi xe có được qua cầu không?',
          hint: 'Ước lượng tăng nhẹ số thùng (9 thùng &lt; 10 thùng): nếu mức ước lượng tăng vẫn ≤ 25 tấn thì chắc chắn an toàn!',
          steps: [
            '<strong>Bước 1 (Ước lượng khối lượng hàng):</strong> 9 thùng hàng nặng 9 · 1,3 &lt; 10 · 1,3 = <strong>13 (tấn)</strong>.',
            '<strong>Bước 2 (Tổng khối lượng ước lượng):</strong> 12 + 13 = <strong>25 (tấn)</strong> (khối lượng thực tế là 12 + 11,7 = 23,7 tấn &lt; 25 tấn).',
            '<strong>Kết luận:</strong> Xe hàng <strong>được phép qua cầu</strong> an toàn ✓.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Quên thay chữ số 0 khi làm tròn phần nguyên', wrong: 'Làm tròn số 2 156,8 đến hàng chục viết thành 216 (làm số nhỏ đi 10 lần!).', right: 'Phải thay chữ số 6 ở hàng đơn vị bằng chữ số 0 để giữ nguyên độ lớn: 2 156,8 ≈ <strong>2 160</strong>.' },
        { title: 'Bẫy 2: Làm tròn từng nấc nối tiếp từ phải sang trái', wrong: 'Làm tròn 3,448 đến hàng phần mười bằng cách đổi 3,448 → 3,45 → 3,5.', right: 'Chỉ nhìn <strong>duy nhất 1 chữ số ngay bên phải</strong> hàng phần mười là số <strong>4 (&lt; 5)</strong> ⇒ giữ nguyên thành <strong>3,4</strong>!' }
      ],
      quickCheck: [
        { q: 'Làm tròn số 3,14159 đến hàng phần nghìn ta được:', opts: ['3,14', '3,141', '3,142', '3,15'], ans: 2, exp: 'Hàng phần nghìn là chữ số 1; chữ số ngay bên phải là 5 ≥ 5 nên cộng thêm 1 ⇒ 3,142.' },
        { q: 'Làm tròn số 479 633 đến hàng nghìn ta được:', opts: ['479 000', '480 000', '480', '479 600'], ans: 1, exp: 'Hàng nghìn là 9, chữ số ngay bên phải là 6 ≥ 5 ⇒ 479 + 1 = 480 và thay 3 chữ số sau bằng 000 → 480 000.' },
        { q: 'Chia đều thanh gỗ dài 6,32 m thành 4 đoạn bằng nhau. Độ dài mỗi đoạn làm tròn đến hàng phần mười là:', opts: ['1,5 m', '1,58 m', '1,6 m', '2,0 m'], ans: 2, exp: '6,32 : 4 = 1,58 (m). Chữ số hàng phần trăm là 8 ≥ 5 nên làm tròn đến hàng phần mười được 1,6 m.' }
      ]
    },

    /* ===================== BÀI 31 ===================== */
    {
      num: 'Bài 31',
      name: 'Tỉ số và tỉ số phần trăm',
      pages: 'tr. 38–40',
      core: 'Tỉ số của a và b (b ≠ 0) là a/b (đổi cùng đơn vị!). Tỉ số phần trăm là (a · 100 / b)%. Tìm m% của a: a · m/100; tìm số biết m% bằng b: b : (m/100).',
      example: '36/45 · 100% = 80% ; 7,8% của 500 triệu = 39 triệu.',
      hook: 'Từ tỉ lệ phiếu bầu Chi đội trưởng, % khí oxygen trong phòng, đến giảm giá siêu thị hay lãi suất ngân hàng — mọi bài toán đều xoay quanh <strong>3 công thức phần trăm</strong> gắn chặt mốc <strong>100%</strong>!',
      whenUsed: 'Tính tỉ số & tỉ số phần trăm của hai đại lượng · Tìm m% của một số cho trước (lãi suất, giảm giá, thành phần) · Tìm 100% ban đầu khi biết m% (giá vốn, tổng số phiếu).',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ 3 công thức cốt lõi về tỉ số phần trăm và hai bài toán thuận ngược">' +
          '<rect x="24" y="8" width="272" height="46" rx="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="1.8"/>' +
          '<text x="160" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">TỈ SỐ PHẦN TRĂM CỦA a VÀ b (CÙNG ĐƠN VỊ)</text>' +
          '<text x="160" y="45" text-anchor="middle" font-size="14.5" font-weight="800" fill="var(--ink)">(a : b) · 100% = (a · 100 / b)%</text>' +
          '<line x1="92" y1="54" x2="80" y2="72" stroke="var(--page-accent)" stroke-width="1.8"/>' +
          '<line x1="228" y1="54" x2="240" y2="72" stroke="var(--active-beacon)" stroke-width="1.8"/>' +
          '<rect x="10" y="72" width="145" height="74" rx="9" fill="var(--surface-soft)" stroke="var(--page-accent)" stroke-width="1.6"/>' +
          '<text x="82" y="91" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">BÀI TOÁN 1 (THUẬN)</text>' +
          '<text x="82" y="109" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--muted)">Tìm m% của số a:</text>' +
          '<text x="82" y="133" text-anchor="middle" font-size="15" font-weight="800" fill="var(--ink)">a · (m / 100)</text>' +
          '<rect x="165" y="72" width="145" height="74" rx="9" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.6"/>' +
          '<text x="237" y="91" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--active-beacon)">BÀI TOÁN 2 (NGƯỢC)</text>' +
          '<text x="237" y="109" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--muted)">Biết m% là b, tìm 100%:</text>' +
          '<text x="237" y="133" text-anchor="middle" font-size="15" font-weight="800" fill="var(--active-beacon)">b : (m / 100)</text>' +
        '</svg>',
      points: [
        { label: 'Tỉ số & Quy tắc cùng đơn vị đo', body: '<strong>Tỉ số</strong> của hai số a và b (b ≠ 0) là thương phép chia a cho b, kí hiệu <strong>a : b</strong> hoặc <strong>a/b</strong>. Khi tính tỉ số hai đại lượng (như kg và tấn, cm và m), <strong>bắt buộc đổi về cùng một đơn vị đo</strong> trước khi chia!' },
        { label: 'Tỉ số phần trăm của hai số', body: 'Tỉ số phần trăm của a và b là <strong>(a / b) · 100% = (a · 100 / b)%</strong>. Ví dụ: trong 200 g khoai lang có 57 g chất bột đường ⇒ tỉ số phần trăm là (57 · 100 / 200)% = <strong>28,5%</strong>.' },
        { label: 'Bài toán 1 (Thuận) — Tìm m% của số a', body: 'Đã biết trọn vẹn 100% là a, muốn tìm giá trị m% của nó ta tính: <strong>a · (m / 100)</strong>. Dùng để tính tiền lãi 1 năm (vốn · lãi suất%), tiền giảm giá, hay thể tích khí trong phòng.' },
        { label: 'Bài toán 2 (Ngược) — Tìm số biết m% của nó bằng b', body: 'Đã biết phần m% ứng với b, muốn tìm lại toàn bộ 100% ban đầu ta tính: <strong>b : (m / 100) = b · 100 / m</strong>. Dùng để tìm giá vốn từ tiền lãi, tìm tổng số phiếu bầu hoặc giá gốc trước giảm giá.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Tính tỉ số phần trăm (Lưu ý đổi cùng đơn vị đo)',
          problem: 'a) Xay 3 tấn thóc thu được 1 995 kg gạo. Tính tỉ số phần trăm số gạo thu được. b) Bạn Dũng đạt 36 phiếu trên tổng 45 đội viên, chiếm bao nhiêu phần trăm?',
          hint: 'Câu a có tấn và kg nên đổi cùng đơn vị trước; câu b áp dụng thẳng (a / b) · 100%.',
          steps: [
            '<strong>Câu a (Đổi cùng đơn vị):</strong> Đổi 1 995 kg = 1,995 tấn (hoặc 3 tấn = 3 000 kg).',
            '<strong>Câu a (Tính %):</strong> Tỉ số phần trăm số gạo thu được là (1,995 / 3) · 100% = (199,5 / 3)% = <strong>66,5%</strong>.',
            '<strong>Câu b:</strong> Tỉ số phần trăm phiếu bầu của bạn Dũng là (36 / 45) · 100% = 0,8 · 100% = <strong>80%</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Bài toán 1 — Lãi suất ngân hàng & Giảm giá',
          problem: 'a) Bác Đức gửi 150 triệu đồng kì hạn 1 năm, lãi suất 7,4%/năm. Sau 1 năm rút cả vốn lẫn lãi được bao nhiêu? b) Điện thoại giá 625 nghìn đồng giảm 10% thì giảm bao nhiêu tiền?',
          hint: 'Lãi suất 7,4% là tìm 7,4% của 150 triệu rồi CỘNG thêm 150 triệu vốn; giảm 10% là tìm 10% của 625 nghìn.',
          steps: [
            '<strong>Câu a (Tiền lãi sau 1 năm):</strong> 150 · (7,4 / 100) = <strong>11,1 (triệu đồng)</strong>.',
            '<strong>Câu a (Tổng cả vốn lẫn lãi):</strong> 150 + 11,1 = <strong>161,1 (triệu đồng)</strong>.',
            '<strong>Câu b (Số tiền được giảm):</strong> 625 · (10 / 100) = <strong>62,5 (nghìn đồng)</strong> = 62 500 đồng.'
          ]
        },
        {
          type: 'Dạng 3 · Bài toán 2 — Tìm 100% ban đầu (Giá vốn & Tổng số phiếu)',
          problem: 'a) Bán chiếc ti vi lãi 3 triệu đồng, bằng 25% giá vốn. Tính giá vốn. b) Bạn Tân nhận 120 phiếu, chiếm 60% tổng số phiếu. Hỏi có tất cả bao nhiêu người bình chọn?',
          hint: 'Đề đã cho giá trị của m% và hỏi lại 100% ban đầu ⇒ dùng phép CHIA: b : (m / 100)!',
          steps: [
            '<strong>Câu a:</strong> Vì 25% giá vốn bằng 3 triệu đồng nên giá vốn chiếc ti vi là: 3 : (25 / 100) = 3 · 100 / 25 = <strong>12 (triệu đồng)</strong>.',
            '<strong>Câu b:</strong> Tổng số người tham gia bình chọn là: 120 : (60 / 100) = 120 · 100 / 60 = <strong>200 (người)</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm Bài toán 1 (nhân) với Bài toán 2 (chia)', wrong: 'Biết 60% tổng số phiếu là 120 phiếu liền nhân 120 · 60% = 72 người (tổng số người lại bé hơn số phiếu!).', right: 'Luôn kiểm tra: đang tìm <strong>phần con (nhân)</strong> hay tìm <strong>100% ban đầu (chia)</strong> ⇒ 120 : (60/100) = <strong>200 người</strong>.' },
        { title: 'Bẫy 2: Quên đổi cùng đơn vị đo hoặc quên cộng lại tiền vốn', wrong: 'Lấy thẳng 1 995 / 3 · 100% (chưa đổi kg ra tấn), hoặc hỏi "cả vốn lẫn lãi" mà chỉ ghi 11,1 triệu tiền lãi.', right: 'Luôn đổi về cùng đơn vị (1 995 kg = 1,995 tấn) và đọc kỹ câu hỏi cuối (cả vốn lẫn lãi = 150 + 11,1 = <strong>161,1 triệu</strong>).' }
      ],
      quickCheck: [
        { q: 'Giá trị của 7,5% của 180 bằng bao nhiêu?', opts: ['13,5', '135', '1,35', '24'], ans: 0, exp: 'Áp dụng Bài toán 1: 180 · (7,5 / 100) = 1 350 / 100 = 13,5.' },
        { q: 'Căn phòng có thể tích 70,2 m³, khí oxygen chiếm 21% thể tích không khí. Thể tích khí oxygen trong phòng là:', opts: ['14,742 m³', '147,42 m³', '334,28 m³', '1,4742 m³'], ans: 0, exp: 'Thể tích khí oxygen = 70,2 · (21 / 100) = 1 474,2 / 100 = 14,742 m³.' },
        { q: 'Một chiếc áo sau khi giảm giá 20% được bán với giá 240 000 đồng. Giá gốc ban đầu của chiếc áo là:', opts: ['288 000 đồng', '300 000 đồng', '260 000 đồng', '192 000 đồng'], ans: 1, exp: 'Sau khi giảm 20%, giá bán 240 000đ ứng với 100% − 20% = 80% giá gốc ⇒ Giá gốc = 240 000 : (80 / 100) = 300 000 đồng.' }
      ]
    }
  ];
})();
