/**
 * assets/data/ch01-data.js — Dữ Liệu Ôn Nhanh 5 Phút Từng Bài (Chương I · 7/7 Bài SGK Toán 6 KNTT)
 * Chuẩn sgk-to-web v4.1: 100% kiến thức & quy ước SGK · 7 Sơ đồ SVG · 17 Dạng bài Phiếu tối · 14 Bẫy · 21 Câu Mini-Check
 */
(function () {
  'use strict';
  window.TOAN6_CHAPTER_LESSONS = window.TOAN6_CHAPTER_LESSONS || {};

  window.TOAN6_CHAPTER_LESSONS.ch01 = [
    /* ===================== BÀI 1 ===================== */
    {
      num: 'Bài 1',
      name: 'Tập hợp',
      pages: 'tr. 5–8',
      core: 'Dùng chữ in hoa đặt tên tập hợp, ký hiệu <strong>∈</strong> (thuộc) và <strong>∉</strong> (không thuộc). Hai cách viết: liệt kê phần tử hoặc chỉ ra tính chất đặc trưng.',
      example: 'A = {x ∈ ℕ | 3 < x ≤ 7} = {4; 5; 6; 7}.',
      hook: '<strong>Tập hợp</strong> giống như một "chiếc hộp có tên in hoa" gom những vật xác định (gọi là <strong>phần tử</strong>): nằm trong hộp thì ghi <strong>∈</strong> (thuộc), nằm ngoài hộp thì ghi <strong>∉</strong> (không thuộc).',
      whenUsed: 'Điền ký hiệu ∈ / ∉ · Liệt kê phần tử từ điều kiện hoặc từ chữ cái · Mô tả tập hợp bằng tính chất đặc trưng · Phân biệt ℕ và ℕ*.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ Ven minh họa phần tử thuộc và không thuộc tập hợp M">' +
          '<ellipse cx="132" cy="82" rx="96" ry="56" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2.5"/>' +
          '<text x="26" y="34" font-size="18" font-weight="800" fill="var(--page-accent)">M</text>' +
          '<circle cx="88" cy="64" r="5" fill="var(--page-accent)"/><text x="98" y="69" font-size="15" font-weight="800" fill="var(--ink)">4</text>' +
          '<circle cx="152" cy="56" r="5" fill="var(--page-accent)"/><text x="162" y="61" font-size="15" font-weight="800" fill="var(--ink)">1</text>' +
          '<circle cx="102" cy="105" r="5" fill="var(--page-accent)"/><text x="112" y="110" font-size="15" font-weight="800" fill="var(--ink)">9</text>' +
          '<circle cx="168" cy="102" r="5" fill="var(--page-accent)"/><text x="178" y="107" font-size="15" font-weight="800" fill="var(--ink)">8</text>' +
          '<circle cx="268" cy="54" r="5.5" fill="var(--active-beacon)"/><text x="279" y="59" font-size="15" font-weight="800" fill="var(--active-beacon)">7</text>' +
          '<rect x="236" y="76" width="76" height="28" rx="8" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="274" y="95" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--active-beacon)">7 ∉ M</text>' +
          '<rect x="236" y="112" width="76" height="28" rx="8" fill="var(--surface-soft)" stroke="var(--page-accent)"/>' +
          '<text x="274" y="131" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--page-accent)">4 ∈ M</text>' +
        '</svg>',
      points: [
        { label: 'Ký hiệu tên & thuộc / không thuộc', body: 'Đặt tên tập hợp bằng <strong>chữ cái in hoa</strong> (A, B, M…). Phần tử x nằm trong A viết <strong>x ∈ A</strong> (x thuộc A); y không nằm trong A viết <strong>y ∉ A</strong> (y không thuộc A).' },
        { label: 'Cách 1 — Liệt kê phần tử', body: 'Viết tất cả phần tử trong cặp ngoặc nhọn <strong>{ }</strong>, ngăn cách nhau bởi dấu chấm phẩy <strong>";"</strong>. Thứ tự viết tùy ý, nhưng <strong>mỗi phần tử chỉ được viết đúng 1 lần</strong>!' },
        { label: 'Cách 2 — Chỉ ra tính chất đặc trưng', body: 'Viết dạng tổng quát <strong>A = {x ∈ ℕ | điều kiện của x}</strong>. Ví dụ: P = {n ∈ ℕ | n < 6} gồm các số tự nhiên nhỏ hơn 6.' },
        { label: 'Phân biệt tập hợp ℕ và ℕ*', body: '<strong>ℕ = {0; 1; 2; 3; …}</strong> (có số 0). <strong>ℕ* = {1; 2; 3; …}</strong> là tập hợp các số tự nhiên <strong>khác 0</strong> (KHÔNG có số 0).' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Liệt kê phần tử từ điều kiện (Phân biệt ℕ và ℕ*)',
          problem: 'Viết hai tập hợp sau bằng cách liệt kê phần tử: A = {x ∈ ℕ | x < 5} và B = {x ∈ ℕ* | x < 5}.',
          hint: 'Kiểm tra kỹ xem tập nào có số 0, tập nào bỏ số 0, và có lấy số 5 không?',
          steps: [
            '<strong>Bước 1 (Xét tập A):</strong> x ∈ ℕ nên bắt đầu từ 0; điều kiện x < 5 nên không lấy 5.',
            '<strong>Kết quả A:</strong> A = {0; 1; 2; 3; 4}.',
            '<strong>Bước 2 (Xét tập B):</strong> x ∈ ℕ* nên bỏ số 0, bắt đầu từ 1 ⇒ <strong>B = {1; 2; 3; 4}</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Tập hợp chữ cái trong một từ (Bẫy lặp chữ)',
          problem: 'Viết tập hợp L các chữ cái tiếng Việt trong từ "NHA TRANG" bằng cách liệt kê.',
          hint: 'Đọc từng chữ cái từ trái sang phải, gặp chữ nào đã viết rồi thì bỏ qua!',
          steps: [
            '<strong>Bước 1:</strong> Tách các chữ cái: N, H, A, T, R, A (lặp), N (lặp), G.',
            '<strong>Bước 2:</strong> Mỗi phần tử chỉ viết 1 lần, cách nhau bằng dấu ";": <strong>L = {N; H; A; T; R; G}</strong> (có đúng 6 phần tử).'
          ]
        },
        {
          type: 'Dạng 3 · Mô tả tập hợp bằng cả hai cách',
          problem: 'Gọi M là tập hợp các số tự nhiên lớn hơn 6 và nhỏ hơn 10. Mô tả M bằng 2 cách.',
          hint: 'Cách 1 ghi rõ từng số giữa 6 và 10; Cách 2 dùng dạng {x ∈ ℕ | 6 < x < 10}.',
          steps: [
            '<strong>Cách 1 (Liệt kê):</strong> M = {7; 8; 9}.',
            '<strong>Cách 2 (Tính chất đặc trưng):</strong> M = {x ∈ ℕ | 6 < x < 10}.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Viết lặp phần tử khi liệt kê chữ cái', wrong: 'Viết tập chữ cái của "NHA TRANG" là {N; H; A; T; R; A; N; G} (8 phần tử).', right: 'Mỗi phần tử chỉ viết 1 lần: {N; H; A; T; R; G} (chỉ có 6 phần tử).' },
        { title: 'Bẫy 2: Quên số 0 ở ℕ hoặc viết thừa số 0 ở ℕ*', wrong: 'Cho rằng 0 ∈ ℕ* hoặc viết {x ∈ ℕ | x < 3} = {1; 2}.', right: '0 ∈ ℕ nhưng 0 ∉ ℕ*. Do đó {x ∈ ℕ | x < 3} = {0; 1; 2}.' }
      ],
      quickCheck: [
        { q: 'Cho tập hợp U = {x ∈ ℕ | x chia hết cho 3}. Khẳng định nào sau đây ĐÚNG?', opts: ['5 ∈ U', '0 ∉ U', '6 ∈ U', '7 ∈ U'], ans: 2, exp: '6 chia hết cho 3 nên 6 ∈ U (chú ý 0 cũng chia hết cho 3 nên 0 ∈ U!).' },
        { q: 'Tập hợp M các chữ cái trong từ "QUANG NAM" (không tính dấu cách) có bao nhiêu phần tử?', opts: ['8 phần tử', '6 phần tử', '7 phần tử', '5 phần tử'], ans: 1, exp: 'Chữ A và chữ N đều lặp lại nên mỗi chữ chỉ viết 1 lần: M = {Q; U; A; N; G; M} ⇒ có đúng 6 phần tử.' },
        { q: 'Tập hợp K = {x ∈ ℕ* | x < 4} viết theo cách liệt kê là:', opts: ['{0; 1; 2; 3}', '{1; 2; 3}', '{1; 2; 3; 4}', '{0; 1; 2; 3; 4}'], ans: 1, exp: 'Vì x ∈ ℕ* nên không lấy 0, và x < 4 nên không lấy 4 ⇒ {1; 2; 3}.' }
      ]
    },

    /* ===================== BÀI 2 ===================== */
    {
      num: 'Bài 2',
      name: 'Cách ghi số tự nhiên',
      pages: 'tr. 9–12',
      core: 'Trong hệ thập phân, mỗi chữ số có giá trị gấp 10 lần hàng liền sau. Số La Mã cơ bản: I (1), V (5), X (10) ghép đến XXX (30).',
      example: '2 405 = 2·1000 + 4·100 + 5; XXIV = 24.',
      hook: 'Trong <strong>hệ thập phân</strong>, vị trí (hàng) quyết định giá trị của chữ số (gấp 10 lần hàng bên phải); còn trong <strong>số La Mã</strong>, chỉ cần cộng giá trị 5 mảnh ghép cơ bản <strong>I, V, X, IV, IX</strong>.',
      whenUsed: 'Đọc/viết số lớn tách lớp · Tìm giá trị chữ số theo hàng · Biểu diễn tổng giá trị chữ số & cấu tạo số có gạch ngang · Đọc/viết số La Mã từ 1 đến 30.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ cấu tạo thập phân 2405 và 5 thành phần số La Mã">' +
          '<text x="160" y="20" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--page-accent)">HỆ THẬP PHÂN: 2 405</text>' +
          '<rect x="24" y="30" width="60" height="44" rx="8" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="54" y="51" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ink)">2</text>' +
          '<text x="54" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Nghìn</text>' +
          '<rect x="94" y="30" width="60" height="44" rx="8" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="124" y="51" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ink)">4</text>' +
          '<text x="124" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Trăm</text>' +
          '<rect x="164" y="30" width="60" height="44" rx="8" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="194" y="51" text-anchor="middle" font-size="16" font-weight="800" fill="var(--muted)">0</text>' +
          '<text x="194" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Chục</text>' +
          '<rect x="234" y="30" width="60" height="44" rx="8" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="264" y="51" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ink)">5</text>' +
          '<text x="264" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Đơn vị</text>' +
          '<line x1="20" y1="88" x2="300" y2="88" stroke="var(--border)" stroke-dasharray="4 4"/>' +
          '<text x="160" y="106" text-anchor="middle" font-size="13" font-weight="800" fill="var(--active-beacon)">5 MẢNH GHÉP LA MÃ (1 → 30)</text>' +
          '<rect x="18" y="114" width="52" height="32" rx="7" fill="var(--surface-soft)" stroke="var(--border)"/><text x="44" y="135" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ink)">I = 1</text>' +
          '<rect x="76" y="114" width="52" height="32" rx="7" fill="var(--surface-soft)" stroke="var(--border)"/><text x="102" y="135" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ink)">V = 5</text>' +
          '<rect x="134" y="114" width="54" height="32" rx="7" fill="var(--surface-soft)" stroke="var(--border)"/><text x="161" y="135" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ink)">X = 10</text>' +
          '<rect x="194" y="114" width="54" height="32" rx="7" fill="var(--surface-soft)" stroke="var(--active-beacon)"/><text x="221" y="135" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--active-beacon)">IV = 4</text>' +
          '<rect x="254" y="114" width="54" height="32" rx="7" fill="var(--surface-soft)" stroke="var(--active-beacon)"/><text x="281" y="135" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--active-beacon)">IX = 9</text>' +
        '</svg>',
      points: [
        { label: 'Hệ thập phân & Quy ước tách lớp', body: 'Dùng 10 chữ số 0..9; cứ 10 đơn vị hàng sau bằng 1 đơn vị hàng liền trước. Số khác 0 có <strong>chữ số đầu tiên khác 0</strong>; từ 4 chữ số trở lên tách nhóm <strong>3 chữ số từ phải sang trái</strong> (lớp Đơn vị, Nghìn, Triệu, Tỉ).' },
        { label: 'Biểu diễn tổng giá trị các chữ số', body: 'Mỗi số tự nhiên đều viết được thành tổng giá trị các chữ số theo hàng: <strong>34 604 = 3·10 000 + 4·1 000 + 6·100 + 4</strong>.' },
        { label: 'Ký hiệu cấu tạo số có gạch ngang trên đầu', body: 'Số có 2 chữ số ký hiệu <span style="text-decoration: overline;">ab</span> = <strong>a·10 + b</strong> (a ≠ 0). Số có 3 chữ số ký hiệu <span style="text-decoration: overline;">abc</span> = <strong>a·100 + b·10 + c</strong> (a ≠ 0).' },
        { label: 'Số La Mã từ 1 đến 30', body: 'Ghép 5 thành phần <strong>I (1), V (5), X (10), IV (4), IX (9)</strong> rồi cộng giá trị. Thêm X bên trái cho 11–20, thêm XX cho 21–30. <strong>Đặc biệt: KHÔNG có số La Mã biểu diễn số 0!</strong>' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Viết số thành tổng giá trị các chữ số & Tạo số theo điều kiện',
          problem: 'Dùng 3 chữ số 0; 3; 5 viết số tự nhiên có 3 chữ số khác nhau sao cho chữ số 5 có giá trị bằng 50.',
          hint: 'Chữ số 5 có giá trị 50 ⇒ 5 phải đứng ở hàng nào? Chữ số 0 có đứng đầu được không?',
          steps: [
            '<strong>Bước 1:</strong> Chữ số 5 có giá trị là 50 nên 5 phải đứng ở <strong>hàng chục</strong>.',
            '<strong>Bước 2:</strong> Còn hai chữ số 0 và 3 cho hàng trăm và hàng đơn vị. Vì chữ số hàng trăm khác 0 nên hàng trăm là 3, hàng đơn vị là 0.',
            '<strong>Kết luận:</strong> Số cần tìm là <strong>350</strong> (= 3·100 + 5·10 + 0).'
          ]
        },
        {
          type: 'Dạng 2 · Đổi qua lại giữa số Thập phân và số La Mã',
          problem: 'a) Đọc các số La Mã: XIV và XXIX. b) Viết số 18 và 24 bằng số La Mã.',
          hint: 'Tách từng số thành chục (X = 10, XX = 20) cộng hàng đơn vị (1..9).',
          steps: [
            '<strong>Câu a:</strong> XIV = X + IV = 10 + 4 = <strong>14</strong>; XXIX = X + X + IX = 10 + 10 + 9 = <strong>29</strong>.',
            '<strong>Câu b:</strong> 18 = 10 + 8 = <strong>XVIII</strong>; 24 = 20 + 4 = <strong>XXIV</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm chữ số 0 đứng đầu khi lập số tự nhiên', wrong: 'Từ ba chữ số 0; 1; 2 lập được 6 số có 3 chữ số khác nhau (tính cả 012, 021).', right: 'Chữ số đầu tiên phải khác 0 nên chỉ lập được 4 số: 102, 120, 201, 210.' },
        { title: 'Bẫy 2: Viết sai số 4 (IIII) hoặc số 9 (VIIII) trong hệ La Mã', wrong: 'Viết 14 là XIIII hoặc 19 là XVIIII.', right: 'Không viết quá 3 chữ I liên tiếp: dùng IV (4) và IX (9) ⇒ 14 = XIV, 19 = XIX.' }
      ],
      quickCheck: [
        { q: 'Trong số 7 110 385, chữ số 7 có giá trị bằng bao nhiêu?', opts: ['700 000', '7 000 000', '70 000', '70 000 000'], ans: 1, exp: 'Tách lớp từ phải sang trái: 7 | 110 | 385 ⇒ chữ số 7 ở hàng triệu, giá trị là 7 000 000.' },
        { q: 'Số La Mã XXIV biểu diễn số tự nhiên nào?', opts: ['26', '16', '24', '25'], ans: 2, exp: 'XXIV = X (10) + X (10) + IV (4) = 24.' },
        { q: 'Phát biểu nào sau đây là ĐÚNG về hệ số La Mã?', opts: ['Số 0 viết là O trong hệ La Mã', '19 viết là XVIIII', 'Không có số La Mã nào biểu diễn số 0', 'IV có giá trị bằng 6'], ans: 2, exp: 'Hệ La Mã không có ký hiệu cho số 0; IV = 4 và 19 = XIX.' }
      ]
    },

    /* ===================== BÀI 3 ===================== */
    {
      num: 'Bài 3',
      name: 'Thứ tự trong tập hợp số tự nhiên',
      pages: 'tr. 13–14',
      core: 'Trên tia số nằm ngang, số đứng bên trái nhỏ hơn số đứng bên phải. Hai số tự nhiên liên tiếp hơn kém nhau đúng 1 đơn vị.',
      example: 'Số liền trước 100 là 99; {x ∈ ℕ | x ≤ 3} = {0; 1; 2; 3}.',
      hook: 'Hãy hình dung mọi số tự nhiên xếp hàng một trên <strong>tia số gốc O (số 0)</strong> hướng sang phải: <strong>càng sang trái càng nhỏ, càng sang phải càng lớn</strong>, mỗi bước nhảy liền kề cách nhau đúng 1 đơn vị.',
      whenUsed: 'So sánh hai số tự nhiên nhiều chữ số · Tìm số liền trước / liền sau · Vận dụng tính chất bắc cầu · Liệt kê tập hợp có ký hiệu <, ≤, >, ≥.',
      visualSvg:
        '<svg viewBox="0 0 320 145" class="w-full max-w-[320px] h-auto" role="img" aria-label="Tia số tự nhiên gốc O minh họa số liền trước 7 và số liền sau 9 của điểm 8">' +
          '<line x1="22" y1="86" x2="298" y2="86" stroke="var(--ink)" stroke-width="2.2"/>' +
          '<polygon points="298,86 288,80 288,92" fill="var(--ink)"/>' +
          '<circle cx="28" cy="86" r="4" fill="var(--active-beacon)"/><text x="28" y="108" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--active-beacon)">0 (O)</text>' +
          '<line x1="78" y1="80" x2="78" y2="92" stroke="var(--muted)" stroke-width="1.6"/><text x="78" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="var(--muted)">…</text>' +
          '<circle cx="132" cy="86" r="5" fill="var(--page-accent)"/><text x="132" y="108" text-anchor="middle" font-size="14" font-weight="800" fill="var(--page-accent)">7</text>' +
          '<circle cx="186" cy="86" r="6" fill="var(--active-beacon)"/><text x="186" y="108" text-anchor="middle" font-size="15" font-weight="800" fill="var(--active-beacon)">8</text>' +
          '<circle cx="240" cy="86" r="5" fill="var(--ok)"/><text x="240" y="108" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ok)">9</text>' +
          '<path d="M182,74 Q159,48 136,74" fill="none" stroke="var(--page-accent)" stroke-width="2" stroke-dasharray="3 2"/>' +
          '<text x="148" y="46" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">Liền trước (−1)</text>' +
          '<path d="M190,74 Q213,48 236,74" fill="none" stroke="var(--ok)" stroke-width="2" stroke-dasharray="3 2"/>' +
          '<text x="236" y="46" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ok)">Liền sau (+1)</text>' +
          '<text x="160" y="134" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--muted)">Bên trái nhỏ hơn (7 &lt; 8 &lt; 9) · Số 0 nhỏ nhất!</text>' +
        '</svg>',
      points: [
        { label: 'Thứ tự trên tia số gốc O', body: 'Nếu a < b thì trên tia số nằm ngang, <strong>điểm a nằm bên trái (nằm trước) điểm b</strong>. Để so sánh 2 số cùng số chữ số, so từng cặp chữ số từ <strong>trái sang phải</strong>.' },
        { label: 'Số liền trước, liền sau & Số 0 đặc biệt', body: 'Mỗi số tự nhiên a có đúng 1 <strong>số liền sau là a + 1</strong>. Với a > 0, <strong>số liền trước là a − 1</strong>. <strong>Số 0 là số tự nhiên nhỏ nhất và KHÔNG có số tự nhiên liền trước</strong> (không có số tự nhiên lớn nhất).' },
        { label: 'Tính chất bắc cầu', body: 'Nếu <strong>a < b và b < c thì a < c</strong> (tương tự với ≤). Dùng cực nhanh để so sánh gián tiếp hai đại lượng qua mốc trung gian!' },
        { label: 'Phân biệt chính xác < với ≤ (và > với ≥)', body: '<strong>a ≤ b</strong> nghĩa là "a < b <em>hoặc</em> a = b" (có lấy dấu bằng ở mốc b). Ví dụ: {x ∈ ℕ | x < 4} = {0; 1; 2; 3} nhưng {x ∈ ℕ | x ≤ 4} = {0; 1; 2; 3; 4}.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · So sánh số lớn & Xác định vị trí trên tia số',
          problem: 'So sánh m = 12 036 001 và n = 12 035 987. Điểm nào nằm trước trên tia số nằm ngang?',
          hint: 'Cả hai đều có 8 chữ số; so từng chữ số từ trái sang phải cho tới hàng đầu tiên khác nhau!',
          steps: [
            '<strong>Bước 1:</strong> So từ trái sang phải: 4 chữ số đầu đều là 1203 giống nhau.',
            '<strong>Bước 2:</strong> Đến hàng nghìn: m có chữ số 6, n có chữ số 5. Vì 6 > 5 nên <strong>m > n</strong> (hay n < m).',
            '<strong>Kết luận:</strong> Vì n < m nên trên tia số nằm ngang, <strong>điểm n nằm bên trái (nằm trước) điểm m</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Liệt kê tập hợp phân biệt <, ≤ và ℕ, ℕ*',
          problem: 'Liệt kê các phần tử của: a) M = {x ∈ ℕ | 10 ≤ x < 15}; b) K = {x ∈ ℕ* | x ≤ 3}.',
          hint: 'Gạch chân dấu có "gạch bằng" (≤ thì lấy mốc đó, < thì bỏ mốc đó).',
          steps: [
            '<strong>Câu a:</strong> Có dấu ≤ ở 10 (lấy 10) và dấu < ở 15 (bỏ 15) ⇒ <strong>M = {10; 11; 12; 13; 14}</strong>.',
            '<strong>Câu b:</strong> x ∈ ℕ* nên bỏ 0, có dấu ≤ ở 3 nên lấy 3 ⇒ <strong>K = {1; 2; 3}</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm lẫn khi có hoặc không có dấu "=" trong ≤, ≥', wrong: 'Viết {x ∈ ℕ | 10 ≤ x < 14} = {11; 12; 13; 14}.', right: 'Dấu ≤ ở 10 lấy số 10; dấu < ở 14 KHÔNG lấy 14 ⇒ {10; 11; 12; 13}.' },
        { title: 'Bẫy 2: Tưởng mọi số tự nhiên đều có số liền trước', wrong: 'Khẳng định "Mỗi số tự nhiên đều có đúng 1 số liền trước và 1 số liền sau".', right: 'SAI! Số 0 KHÔNG có số tự nhiên liền trước (chỉ có số liền sau là 1).' }
      ],
      quickCheck: [
        { q: 'Trong các số 3; 5; 8; 9, những số nào thuộc tập hợp B = {x ∈ ℕ | x ≤ 5}?', opts: ['Chỉ có số 3', 'Số 3 và số 5', 'Số 5, 8 và 9', 'Số 8 và số 9'], ans: 1, exp: 'Ký hiệu x ≤ 5 gồm cả trường hợp nhỏ hơn 5 (là 3) và bằng 5 (là 5).' },
        { q: 'Cho ba số tự nhiên a, b, c trong đó a nhỏ nhất và điểm b nằm giữa a và c trên tia số. Thứ tự đúng là:', opts: ['a < c < b', 'b < a < c', 'a < b < c', 'c < b < a'], ans: 2, exp: 'a nhỏ nhất nên ở ngoài cùng bên trái, b nằm giữa a và c ⇒ a < b < c.' },
        { q: 'Doanh thu buổi sáng nhiều hơn buổi chiều; buổi tối ít hơn buổi chiều. So sánh sáng và tối:', opts: ['Sáng < Tối', 'Sáng = Tối', 'Sáng > Tối', 'Không so sánh được'], ans: 2, exp: 'Theo tính chất bắc cầu: Tối < Chiều và Chiều < Sáng ⇒ Tối < Sáng (Sáng > Tối).' }
      ]
    },

    /* ===================== BÀI 4 ===================== */
    {
      num: 'Bài 4',
      name: 'Phép cộng và phép trừ số tự nhiên',
      pages: 'tr. 15–16',
      core: 'Tính chất giao hoán, kết hợp giúp ghép cặp tròn chục, tròn trăm để tính nhẩm siêu nhanh. Phép trừ a − b thực hiện trong ℕ khi a ≥ b.',
      example: '37 + 185 + 63 = (37 + 63) + 185 = 100 + 185 = 285.',
      hook: 'Cộng là <strong>nhảy tiến sang phải</strong> trên tia số (đổi chỗ hay ghép nhóm tùy thích để ra số tròn chục, tròn trăm); trừ là <strong>lùi sang trái</strong> và trong ℕ chỉ trừ được khi <strong>số bị trừ ≥ số trừ</strong>.',
      whenUsed: 'Tính hợp lý bằng ghép cặp tròn trăm/nghìn · Đặt tính cộng/trừ số lớn · Tìm x dạng cộng trừ (đặc biệt a − x = b và x − a = b) · Toán thực tế tăng/giảm.',
      visualSvg:
        '<svg viewBox="0 0 320 148" class="w-full max-w-[320px] h-auto" role="img" aria-label="Minh họa phép cộng 3 + 4 = 7 và phép trừ 7 - 4 = 3 trên tia số">' +
          '<text x="160" y="18" text-anchor="middle" font-size="13" font-weight="800" fill="var(--page-accent)">CỘNG (Tiến phải): 3 + 4 = 7</text>' +
          '<line x1="22" y1="58" x2="298" y2="58" stroke="var(--ink)" stroke-width="2"/>' +
          '<polygon points="298,58 290,53 290,63" fill="var(--ink)"/>' +
          '<circle cx="30" cy="58" r="3.5" fill="var(--ink)"/><text x="30" y="75" text-anchor="middle" font-size="12" font-weight="700" fill="var(--muted)">0</text>' +
          '<circle cx="120" cy="58" r="4" fill="var(--page-accent)"/><text x="120" y="75" text-anchor="middle" font-size="13" font-weight="800" fill="var(--page-accent)">3</text>' +
          '<circle cx="240" cy="58" r="4.5" fill="var(--ok)"/><text x="240" y="75" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ok)">7</text>' +
          '<path d="M30,52 Q75,26 118,52" fill="none" stroke="var(--page-accent)" stroke-width="2.2"/>' +
          '<text x="74" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">+3</text>' +
          '<path d="M122,52 Q180,22 238,52" fill="none" stroke="var(--ok)" stroke-width="2.2"/>' +
          '<text x="180" y="32" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ok)">+4</text>' +
          '<line x1="20" y1="88" x2="300" y2="88" stroke="var(--border)" stroke-dasharray="4 4"/>' +
          '<text x="160" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="var(--active-beacon)">TRỪ TRONG ℕ: a − b chỉ có khi a ≥ b</text>' +
          '<rect x="24" y="116" width="128" height="26" rx="7" fill="var(--surface-soft)" stroke="var(--ok)"/>' +
          '<text x="88" y="133" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ok)">7 − 4 = 3 (Được ✅)</text>' +
          '<rect x="168" y="116" width="128" height="26" rx="7" fill="var(--surface-soft)" stroke="var(--active-beacon)"/>' +
          '<text x="232" y="133" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--active-beacon)">7 − 8 (Vượt quá 0 ❌)</text>' +
        '</svg>',
      points: [
        { label: 'Tên gọi thành phần (Nhớ để tìm x chuẩn)', body: 'Phép cộng: <strong>Số hạng + Số hạng = Tổng</strong> (muốn tìm số hạng chưa biết lấy Tổng − Số hạng đã biết). Phép trừ: <strong>Số bị trừ − Số trừ = Hiệu</strong>.' },
        { label: 'Tính chất Giao hoán & Kết hợp của phép cộng', body: '<strong>a + b = b + a</strong> và <strong>(a + b) + c = a + (b + c)</strong>, và <strong>a + 0 = 0 + a = a</strong>. Mẹo vàng: nhìn chữ số tận cùng ghép cặp cộng thành 10 (1–9, 2–8, 3–7, 4–6, 5–5).' },
        { label: 'Điều kiện phép trừ trong ℕ', body: 'Phép trừ <strong>a − b = c</strong> (nghĩa là a = b + c) chỉ thực hiện được trong ℕ khi <strong>a ≥ b</strong>. Nếu a < b (như 7 − 8) thì lùi quá gốc 0 nên không có kết quả trong ℕ.' },
        { label: '3 công thức tìm x kinh điển', body: '• <strong>a + x = c ⇒ x = c − a</strong><br/>• <strong>x − b = c ⇒ x = c + b</strong> (tìm Số bị trừ → CỘNG)<br/>• <strong>a − x = c ⇒ x = a − c</strong> (tìm Số trừ → TRỪ)' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Tính một cách hợp lý (Ghép cặp tròn trăm)',
          problem: 'Tính hợp lý: 285 + 470 + 115 + 230.',
          hint: 'Quan sát tận cùng: 85 ghép với 15 (= 100); 70 ghép với 30 (= 100)!',
          steps: [
            '<strong>Bước 1 (Giao hoán):</strong> = 285 + 115 + 470 + 230',
            '<strong>Bước 2 (Kết hợp):</strong> = (285 + 115) + (470 + 230)',
            '<strong>Bước 3 (Tính nhanh):</strong> = 400 + 700 = <strong>1 100</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Tìm x (Phân biệt Số trừ và Số bị trừ)',
          problem: 'Tìm số tự nhiên x biết: a) 25 − x = 15; b) x − 56 = 4.',
          hint: 'Xác định x đang đóng vai Số trừ (đứng sau dấu −) hay Số bị trừ (đứng trước dấu −)?',
          steps: [
            '<strong>Câu a (x là Số trừ):</strong> x = 25 − 15 ⇒ <strong>x = 10</strong> (thử lại: 25 − 10 = 15 ✅).',
            '<strong>Câu b (x là Số bị trừ):</strong> x = 4 + 56 ⇒ <strong>x = 60</strong> (thử lại: 60 − 56 = 4 ✅).'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm công thức khi tìm Số trừ (a − x = c)', wrong: 'Gặp 25 − x = 15 lại tính x = 25 + 15 = 40.', right: 'Muốn tìm Số trừ lấy Số bị trừ TRỪ Hiệu: x = 25 − 15 = 10 (luôn thay ngược lại thử!).' },
        { title: 'Bẫy 2: Quên đọc kỹ từ "giảm so với năm trước"', wrong: 'Năm 2019 là 713 200 ha, giảm 14 500 ha so với 2018 → lấy 713 200 − 14 500.', right: 'Năm 2019 ít hơn 2018 ⇒ Năm 2018 nhiều hơn ⇒ phải CỘNG: 713 200 + 14 500 = 727 700 ha!' }
      ],
      quickCheck: [
        { q: 'Kết quả tính hợp lý biểu thức 571 + 216 + 129 + 124 là:', opts: ['1 030', '1 040', '940', '1 140'], ans: 1, exp: '(571 + 129) + (216 + 124) = 700 + 340 = 1 040.' },
        { q: 'Số tự nhiên x thỏa mãn 72 − x = 28 là:', opts: ['x = 100', 'x = 54', 'x = 44', 'x = 46'], ans: 2, exp: 'x là số trừ ⇒ x = 72 − 28 = 44.' },
        { q: 'Mai mua đồ hết 18 + 21 + 30 = 69 nghìn đồng, đưa tờ 100 nghìn đồng thì được trả lại:', opts: ['31 nghìn đồng', '41 nghìn đồng', '29 nghìn đồng', '39 nghìn đồng'], ans: 0, exp: '100 − 69 = 31 (nghìn đồng).' }
      ]
    },

    /* ===================== BÀI 5 ===================== */
    {
      num: 'Bài 5',
      name: 'Phép nhân và phép chia số tự nhiên',
      pages: 'tr. 17–19',
      core: 'Tính chất phân phối: <strong>a·(b + c) = a·b + a·c</strong>. Phép chia có dư: <strong>a = b·q + r</strong> với 0 ≤ r < b.',
      example: '25 · 47 + 25 · 53 = 25 · (47 + 53) = 2 500.',
      hook: 'Phép nhân tăng tốc tính nhẩm nhờ <strong>3 cặp số vàng (2·5, 4·25, 8·125)</strong> và <strong>tính chất phân phối</strong>; còn phép chia luôn viết gọn thành <strong>a = b·q + r</strong> với <strong>số dư r luôn bé hơn số chia b</strong>.',
      whenUsed: 'Tính nhẩm nhanh với 25, 125, 101, 49 · Đặt thừa số chung · Đặt tính chia hết / chia có dư · Bài toán thực tế chở người / chia hộp (cộng thêm 1 khi dư).',
      visualSvg:
        '<svg viewBox="0 0 320 150" class="w-full max-w-[320px] h-auto" role="img" aria-label="3 cặp số vàng tính nhẩm và công thức phép chia có dư">' +
          '<text x="160" y="18" text-anchor="middle" font-size="13" font-weight="800" fill="var(--page-accent)">3 CẶP SỐ VÀNG TÍNH NHẨM</text>' +
          '<rect x="14" y="26" width="90" height="40" rx="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="59" y="51" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ink)">2 · 5 = 10</text>' +
          '<rect x="114" y="26" width="94" height="40" rx="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="161" y="51" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ink)">4 · 25 = 100</text>' +
          '<rect x="216" y="26" width="92" height="40" rx="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="262" y="51" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ink)">8 · 125 = 1000</text>' +
          '<line x1="20" y1="79" x2="300" y2="79" stroke="var(--border)" stroke-dasharray="4 4"/>' +
          '<text x="160" y="97" text-anchor="middle" font-size="13" font-weight="800" fill="var(--active-beacon)">PHÉP CHIA CÓ DƯ (b ≠ 0)</text>' +
          '<rect x="22" y="106" width="276" height="36" rx="10" fill="var(--surface-soft)" stroke="var(--active-beacon)"/>' +
          '<text x="160" y="129" text-anchor="middle" font-size="14.5" font-weight="800" fill="var(--ink)">a = b · q + r   (0 ≤ r &lt; b)</text>' +
        '</svg>',
      points: [
        { label: 'Quy ước bỏ dấu nhân & số 0, số 1', body: 'Thay dấu × bằng dấu chấm <strong>"·"</strong>; giữa chữ và chữ (hoặc 1 số với chữ) có thể bỏ hẳn dấu nhân: <strong>a·b = ab; 2·m = 2m</strong>. Luôn có <strong>a·1 = a</strong> và <strong>a·0 = 0</strong>.' },
        { label: 'Giao hoán, Kết hợp & 3 cặp số vàng', body: '<strong>ab = ba</strong>, <strong>(ab)c = a(bc)</strong>. Khi tính nhẩm luôn săn 3 cặp: <strong>2·5 = 10</strong>, <strong>4·25 = 100</strong>, <strong>8·125 = 1 000</strong> (có thể tách 24·25 = 6·(4·25) = 600).' },
        { label: 'Tính chất phân phối (Cực hay ra phiếu!)', body: '<strong>a·(b + c) = a·b + a·c</strong> và <strong>a·(b − c) = a·b − a·c</strong>. Dùng 2 chiều: đặt thừa số chung ra ngoài, hoặc tách số gần tròn (<strong>101 = 100 + 1</strong>; <strong>49 = 50 − 1</strong>).' },
        { label: 'Phép chia hết & Phép chia có dư', body: 'Với b ≠ 0, luôn có <strong>a = b·q + r</strong> với <strong>0 ≤ r < b</strong>. Nếu r = 0: chia hết; nếu r ≠ 0: chia có dư r. <em>Số dư r luôn nhỏ hơn số chia b!</em>' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Tính nhẩm bằng tách số & phân phối (SGK Bài 1.25)',
          problem: 'Tính nhẩm nhanh: a) 125 · 101; b) 21 · 49.',
          hint: 'Viết 101 = 100 + 1 và 49 = 50 − 1 rồi áp dụng tính chất phân phối!',
          steps: [
            '<strong>Câu a:</strong> 125 · 101 = 125 · (100 + 1) = 125 · 100 + 125 · 1 = 12 500 + 125 = <strong>12 625</strong>.',
            '<strong>Câu b:</strong> 21 · 49 = 21 · (50 − 1) = 21 · 50 − 21 · 1 = 1 050 − 21 = <strong>1 029</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Phép chia có dư trong thực tế (Chở người / Xếp xe)',
          problem: 'Cần ít nhất bao nhiêu xe ô tô 45 chỗ ngồi để chở hết 487 cổ động viên?',
          hint: 'Thực hiện phép chia 487 : 45 xem được bao nhiêu xe đầy và còn dư bao nhiêu người?',
          steps: [
            '<strong>Bước 1 (Chia có dư):</strong> 487 = 45 · 10 + 37 (tức 487 : 45 = 10 dư 37).',
            '<strong>Bước 2 (Xử lý phần dư):</strong> Xếp đủ 10 xe thì còn thừa 37 người, nên bắt buộc phải thêm 1 xe nữa.',
            '<strong>Kết luận:</strong> Cần ít nhất 10 + 1 = <strong>11 xe</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Bỏ quên số dư khi hỏi "cần ít nhất mấy xe / mấy hộp"', wrong: 'Thấy 487 : 45 = 10 (dư 37) liền kết luận cần 10 xe.', right: '37 người dư ra vẫn phải đi nên phải cộng thêm 1 xe ⇒ 11 xe!' },
        { title: 'Bẫy 2: Số dư lớn hơn hoặc bằng số chia', wrong: 'Viết 215 = 18 · 11 + 17 rồi ghi tiếp phép khác có dư r = 20 khi chia cho 18.', right: 'Kiểm tra ngay điều kiện 0 ≤ r < b: số dư luôn phải NHỎ HƠN số chia b.' }
      ],
      quickCheck: [
        { q: 'Kết quả tính nhẩm nhanh 3 025 · 125 · 8 là:', opts: ['302 500', '3 025 000', '30 250', '3 250 000'], ans: 1, exp: 'Ghép cặp vàng 125 · 8 = 1 000 ⇒ 3 025 · 1 000 = 3 025 000.' },
        { q: 'Trong phép chia một số tự nhiên cho 12, số dư lớn nhất có thể là:', opts: ['12', '10', '11', '0'], ans: 2, exp: 'Vì 0 ≤ r < 12 nên số dư r lớn nhất là 11.' },
        { q: 'Tính nhanh 38 · 73 + 38 · 27 bằng cách đặt thừa số chung:', opts: ['380', '3 800', '3 700', '7 600'], ans: 1, exp: '38 · (73 + 27) = 38 · 100 = 3 800.' }
      ]
    },

    /* ===================== BÀI 6 ===================== */
    {
      num: 'Bài 6',
      name: 'Luỹ thừa với số mũ tự nhiên',
      pages: 'tr. 22–24',
      core: 'Nhân cùng cơ số → cộng mũ: <strong>aᵐ · aⁿ = aᵐ⁺ⁿ</strong>. Chia cùng cơ số → trừ mũ: <strong>aᵐ : aⁿ = aᵐ⁻ⁿ</strong> (a ≠ 0, m ≥ n). Quy ước <strong>a⁰ = 1</strong>.',
      example: '5⁴ · 5² = 5⁶ ; 7⁵ : 7² = 7³ = 343 ; 2026⁰ = 1.',
      hook: '<strong>Lũy thừa aⁿ</strong> là viết tắt của phép nhân lặp đúng <strong>n thừa số a</strong> (a là cơ số, n là số mũ): nhân cùng cơ số thì <strong>cộng mũ</strong>, chia cùng cơ số thì <strong>trừ mũ</strong>.',
      whenUsed: 'Viết tích thành lũy thừa (kể cả đổi cơ số) · Tính bình phương, lập phương, số chính phương · Viết số theo tổng lũy thừa của 10 · Nhân/chia cùng cơ số & Tìm x.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ giải phẫu cơ số và số mũ cùng lưới chấm số chính phương">' +
          '<rect x="14" y="18" width="136" height="120" rx="12" fill="var(--surface-soft)" stroke="var(--page-accent)"/>' +
          '<text x="82" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">GIẢI PHẪU LŨY THỪA</text>' +
          '<text x="72" y="92" text-anchor="middle" font-size="40" font-weight="800" fill="var(--ink)">a</text>' +
          '<text x="98" y="68" text-anchor="middle" font-size="24" font-weight="800" fill="var(--active-beacon)">n</text>' +
          '<text x="40" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">Cơ số</text>' +
          '<text x="116" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">Số mũ</text>' +
          '<text x="236" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ok)">SỐ CHÍNH PHƯƠNG (a²)</text>' +
          '<circle cx="176" cy="64" r="4" fill="var(--ok)"/><text x="176" y="88" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">1²=1</text>' +
          '<circle cx="212" cy="56" r="4" fill="var(--ok)"/><circle cx="224" cy="56" r="4" fill="var(--ok)"/><circle cx="212" cy="68" r="4" fill="var(--ok)"/><circle cx="224" cy="68" r="4" fill="var(--ok)"/><text x="218" y="88" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">2²=4</text>' +
          '<circle cx="258" cy="50" r="3.5" fill="var(--ok)"/><circle cx="270" cy="50" r="3.5" fill="var(--ok)"/><circle cx="282" cy="50" r="3.5" fill="var(--ok)"/>' +
          '<circle cx="258" cy="62" r="3.5" fill="var(--ok)"/><circle cx="270" cy="62" r="3.5" fill="var(--ok)"/><circle cx="282" cy="62" r="3.5" fill="var(--ok)"/>' +
          '<circle cx="258" cy="74" r="3.5" fill="var(--ok)"/><circle cx="270" cy="74" r="3.5" fill="var(--ok)"/><circle cx="282" cy="74" r="3.5" fill="var(--ok)"/><text x="270" y="92" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">3²=9</text>' +
          '<rect x="164" y="106" width="142" height="32" rx="8" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="235" y="126" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">a¹ = a  ·  a⁰ = 1 (a ≠ 0)</text>' +
        '</svg>',
      points: [
        { label: 'Định nghĩa, Bình phương, Lập phương & Số chính phương', body: '<strong>aⁿ = a·a·…·a</strong> (n thừa số, n ∈ ℕ*). <strong>a²</strong> đọc là a bình phương; <strong>a³</strong> là a lập phương. Các số <strong>0, 1, 4, 9, 16, 25, 36, 49, 64, 81, 100…</strong> là các <strong>số chính phương</strong>.' },
        { label: 'Hai quy ước vàng cực dễ mất điểm', body: '• <strong>a¹ = a</strong> (một số đứng một mình luôn có mũ ngầm bằng 1!).<br/>• <strong>a⁰ = 1</strong> với mọi a ≠ 0 (VD: 1 091¹⁰⁰ : 1 091¹⁰⁰ = 1 091⁰ = 1).' },
        { label: 'Nhân & Chia hai lũy thừa cùng cơ số', body: '• Nhân cùng cơ số → giữ nguyên cơ số, cộng mũ: <strong>aᵐ · aⁿ = aᵐ⁺ⁿ</strong>.<br/>• Chia cùng cơ số (a ≠ 0, m ≥ n) → giữ nguyên cơ số, trừ mũ: <strong>aᵐ : aⁿ = aᵐ⁻ⁿ</strong>.' },
        { label: 'Viết số tự nhiên theo lũy thừa của 10', body: 'Nhớ 10 = 10¹, 100 = 10², 1 000 = 10³ (số chữ số 0 chính bằng số mũ!). Ví dụ: <strong>4 257 = 4·10³ + 2·10² + 5·10 + 7</strong>.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Viết tích thành 1 lũy thừa (Có đổi cơ số — SGK 1.36)',
          problem: 'Viết gọn các tích sau dưới dạng một lũy thừa: a) 5 · 5 · 5 · 25; b) 3⁴ · 3 · 3².',
          hint: 'Đưa 25 về 5² và nhớ số 3 đứng một mình chính là 3¹!',
          steps: [
            '<strong>Câu a:</strong> Vì 25 = 5² nên 5 · 5 · 5 · 25 = 5³ · 5² = 5³⁺² = <strong>5⁵</strong>.',
            '<strong>Câu b:</strong> Nhớ 3 = 3¹ ⇒ 3⁴ · 3¹ · 3² = 3⁴⁺¹⁺² = <strong>3⁷</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Biểu diễn số theo tổng lũy thừa của 10 (SGK Vận dụng)',
          problem: 'Viết số 23 197 thành tổng giá trị các chữ số dùng lũy thừa của 10.',
          hint: 'Đếm số chữ số đứng sau mỗi chữ số để biết ngay số mũ của 10!',
          steps: [
            '<strong>Bước 1:</strong> Chữ số 2 có 4 số đứng sau (10⁴), 3 có 3 số (10³), 1 có 2 số (10²), 9 có 1 số (10¹), 7 hàng đơn vị.',
            '<strong>Kết quả:</strong> <strong>23 197 = 2·10⁴ + 3·10³ + 1·10² + 9·10 + 7</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Tìm số tự nhiên x có lũy thừa (Phiếu tối)',
          problem: 'Tìm số tự nhiên x biết: 2ˣ = 32.',
          hint: 'Phân tích 32 thành tích các thừa số 2 (2·2·2·2·2) để đưa hai vế về cùng cơ số 2!',
          steps: [
            '<strong>Bước 1:</strong> Ta có 32 = 2 · 2 · 2 · 2 · 2 = 2⁵.',
            '<strong>Bước 2:</strong> Suy ra 2ˣ = 2⁵ ⇒ <strong>x = 5</strong> (vì hai lũy thừa cùng cơ số 2 bằng nhau).'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm lũy thừa với phép nhân thường', wrong: 'Tính 2³ = 2 · 3 = 6 hoặc 4² = 4 · 2 = 8.', right: '2³ = 2 · 2 · 2 = 8; 4² = 4 · 4 = 16. Số mũ là số lần nhân lặp cơ số!' },
        { title: 'Bẫy 2: Quên mũ ngầm bằng 1 và nhầm a⁰ = 0', wrong: 'Tính 3⁴ · 3 = 3⁴ hoặc 2026⁰ = 0.', right: '3 = 3¹ nên 3⁴ · 3¹ = 3⁵; và với mọi a ≠ 0 thì a⁰ = 1 (2026⁰ = 1).' }
      ],
      quickCheck: [
        { q: 'Viết tích 2 · 2 · 2 · 8 dưới dạng một lũy thừa của 2:', opts: ['2⁴', '2⁵', '2⁶', '2⁷'], ans: 2, exp: '8 = 2³ nên 2³ · 2³ = 2³⁺³ = 2⁶.' },
        { q: 'Giá trị của thương 1 091¹⁰⁰ : 1 091¹⁰⁰ bằng:', opts: ['0', '1', '1 091', '100'], ans: 1, exp: '1 091¹⁰⁰ : 1 091¹⁰⁰ = 1 091¹⁰⁰⁻¹⁰⁰ = 1 091⁰ = 1.' },
        { q: 'Số nào dưới đây KHÔNG phải là số chính phương?', opts: ['49', '64', '81', '50'], ans: 3, exp: '49 = 7², 64 = 8², 81 = 9² đều là số chính phương; không có số tự nhiên nào bình phương bằng 50.' }
      ]
    },

    /* ===================== BÀI 7 ===================== */
    {
      num: 'Bài 7',
      name: 'Thứ tự thực hiện các phép tính',
      pages: 'tr. 25–26',
      core: 'Không ngoặc: <strong>Lũy thừa → ×, : → +, −</strong> (cùng bậc tính từ trái sang phải). Có ngoặc: phá theo thứ tự <strong>( ) → [ ] → { }</strong>.',
      example: '2³ · 3 − 5⁰ = 8 · 3 − 1 = 24 − 1 = 23.',
      hook: 'Để cả thế giới tính ra <strong>cùng 1 đáp số</strong>, mọi biểu thức phải tuân thủ Tháp ưu tiên: <strong>Trong ngoặc trước () → [] → {}</strong>, còn không ngoặc thì <strong>Lũy thừa → Nhân, Chia → Cộng, Trừ</strong> (ngang bậc đi từ <strong>trái sang phải</strong>).',
      whenUsed: 'Tính giá trị biểu thức không ngoặc & có đủ 3 lớp ngoặc · Thay số tính giá trị biểu thức chứa chữ · Lập biểu thức giải bài toán chi phí / quãng đường.',
      visualSvg:
        '<svg viewBox="0 0 320 154" class="w-full max-w-[320px] h-auto" role="img" aria-label="Tháp thứ tự ưu tiên thực hiện các phép tính">' +
          '<rect x="78" y="10" width="164" height="30" rx="8" fill="var(--active-beacon)" fill-opacity="0.16" stroke="var(--active-beacon)" stroke-width="2"/>' +
          '<text x="160" y="30" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--active-beacon)">① Ngoặc: ( ) → [ ] → { }</text>' +
          '<rect x="56" y="48" width="208" height="30" rx="8" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<text x="160" y="68" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--page-accent)">② Lũy thừa (aⁿ)</text>' +
          '<rect x="34" y="86" width="252" height="28" rx="8" fill="var(--surface-soft)" stroke="var(--ok)" stroke-width="1.8"/>' +
          '<text x="160" y="105" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ok)">③ Nhân, Chia (trái → phải)</text>' +
          '<rect x="14" y="122" width="292" height="26" rx="8" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.8"/>' +
          '<text x="160" y="140" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">④ Cộng, Trừ (trái → phải)</text>' +
        '</svg>',
      points: [
        { label: 'Biểu thức chỉ có +/− hoặc chỉ có ×/:', body: 'Thực hiện lần lượt từ <strong>trái sang phải</strong>. Ví dụ: 42 − 30 + 8 = 12 + 8 = 20; <strong>100 : 5 · 2 = 20 · 2 = 40</strong> (tuyệt đối không nhân 5·2 trước!).' },
        { label: 'Biểu thức không có dấu ngoặc (đủ các phép tính)', body: 'Thực hiện theo đúng thứ tự: <strong>Luỹ thừa → Nhân và chia → Cộng và trừ</strong>. Ví dụ: 1 + 2 · 3² = 1 + 2 · 9 = 1 + 18 = 19.' },
        { label: 'Biểu thức có nhiều dấu ngoặc', body: 'Làm trong ngoặc trước, ngoài ngoặc sau theo đúng thứ tự từ trong ra ngoài: <strong>( ) ngoặc tròn → [ ] ngoặc vuông → { } ngoặc nhọn</strong>.' },
        { label: 'Tính giá trị biểu thức chứa chữ (Chú ý SGK)', body: 'Khi đề cho giá trị của chữ (VD: a = 25, b = 9), <strong>thay trực tiếp giá trị vào biểu thức</strong> rồi tính theo đúng thứ tự phép tính ở trên.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phá đủ 3 lớp ngoặc kèm lũy thừa (SGK Bài 1.46c)',
          problem: 'Tính giá trị biểu thức: {2³ + [1 + (3 − 1)²]} : 13.',
          hint: 'Tính trong ngoặc tròn (3 − 1) trước, rồi nâng bình phương, xong đến ngoặc vuông [ ] và ngoặc nhọn { }.',
          steps: [
            '<strong>Bước 1 (Ngoặc tròn & lũy thừa):</strong> = {8 + [1 + 2²]} : 13 = {8 + [1 + 4]} : 13.',
            '<strong>Bước 2 (Ngoặc vuông):</strong> = {8 + 5} : 13.',
            '<strong>Bước 3 (Ngoặc nhọn & chia):</strong> = 13 : 13 = <strong>1</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Tính giá trị biểu thức chứa chữ (SGK Bài 1.47)',
          problem: 'Tính giá trị biểu thức A = 1 + 2·(a + b) − 4³ khi a = 25 và b = 9.',
          hint: 'Thay a = 25, b = 9 vào A trước, rồi tính trong ngoặc (25 + 9) và lũy thừa 4³.',
          steps: [
            '<strong>Bước 1 (Thay số):</strong> Thay a = 25, b = 9 ta được: A = 1 + 2 · (25 + 9) − 4³.',
            '<strong>Bước 2 (Ngoặc & Lũy thừa):</strong> A = 1 + 2 · 34 − 64.',
            '<strong>Bước 3 (Nhân trước, cộng trừ trái sang phải):</strong> A = 1 + 68 − 64 = 69 − 64 = <strong>5</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Cộng trước khi nhân (Lỗi mở đầu SGK)', wrong: 'Tính 5 + 3 · 2 = 8 · 2 = 16.', right: 'Nhân trước cộng sau: 5 + (3 · 2) = 5 + 6 = 11.' },
        { title: 'Bẫy 2: Thấy số đẹp phía sau liền nhân trước phép chia', wrong: 'Tính 100 : 5 · 2 = 100 : 10 = 10.', right: 'Chia và nhân cùng bậc phải tính từ trái sang phải: (100 : 5) · 2 = 20 · 2 = 40.' }
      ],
      quickCheck: [
        { q: 'Kết quả đúng của phép tính 8 + 36 : 3 · 2 là:', opts: ['14', '32', '29', '16'], ans: 1, exp: 'Chia trước rồi nhân từ trái sang phải: 36 : 3 = 12, 12 · 2 = 24, rồi 8 + 24 = 32.' },
        { q: 'Giá trị của biểu thức 14 + 2 · 8² là:', opts: ['270', '1 024', '142', '30'], ans: 2, exp: 'Lũy thừa trước: 8² = 64 ⇒ 14 + 2 · 64 = 14 + 128 = 142.' },
        { q: 'Một người đi 3 giờ đầu tốc độ 14 km/h và 2 giờ sau tốc độ 9 km/h. Biểu thức đúng tính tổng quãng đường là:', opts: ['(3 + 2) · (14 + 9)', '3 · 14 + 2 · 9 = 60 km', '3 · 9 + 2 · 14 = 55 km', '3 + 14 + 2 + 9 = 28 km'], ans: 1, exp: 'Quãng đường 3 giờ đầu là 3 · 14 = 42 km; 2 giờ sau là 2 · 9 = 18 km ⇒ Tổng 42 + 18 = 60 km.' }
      ]
    }
  ];
})();
