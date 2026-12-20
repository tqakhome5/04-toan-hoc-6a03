/**
 * assets/data/ch06-data.js — Dữ Liệu Ôn Nhanh 5 Phút Từng Bài (Chương VI · 5/5 Bài SGK Toán 6 KNTT Tập 2)
 * Chuẩn sgk-to-web v4.1: 100% kiến thức & quy ước SGK · 5 Sơ đồ SVG · 15 Dạng bài Phiếu tối · 10 Bẫy · 15 Câu Mini-Check
 */
(function () {
  'use strict';
  window.TOAN6_CHAPTER_LESSONS = window.TOAN6_CHAPTER_LESSONS || {};

  window.TOAN6_CHAPTER_LESSONS.ch06 = [
    /* ===================== BÀI 23 ===================== */
    {
      num: 'Bài 23',
      name: 'Mở rộng khái niệm phân số. Phân số bằng nhau',
      pages: 'tr. 4–8',
      core: 'Phân số <strong>a/b</strong> có tử a, mẫu b ∈ ℤ và <strong>b ≠ 0</strong>. Quy tắc bằng nhau: <strong>a/b = c/d ⇔ a·d = b·c</strong>. Nhân hay chia cả tử và mẫu cho cùng số khác 0 đều được phân số bằng nó.',
      example: '(−9)/12 = (−3)/4 vì (−9)·4 = (−3)·12 = −36; 3/(−4) = −3/4.',
      hook: 'Lên lớp 6, <strong>phân số a/b</strong> mở rộng cho cả <strong>số nguyên âm</strong> (miễn mẫu b ≠ 0): chỉ cần nhớ phép <strong>nhân chéo</strong> để kiểm tra bằng nhau và mẹo <strong>nhân (−1)</strong> để luôn đưa mẫu về số dương!',
      whenUsed: 'Nhận biết phân số · Viết phép chia số nguyên & đưa về mẫu dương · Tìm x bằng tích chéo a·d = b·c · Rút gọn phân số về tối giản · Đổi phút ra giờ.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ cấu tạo phân số mở rộng a/b và quy tắc nhân chéo bằng nhau">' +
          '<rect x="10" y="14" width="128" height="128" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="74" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">PHÂN SỐ MỞ RỘNG</text>' +
          '<text x="48" y="68" text-anchor="middle" font-size="20" font-weight="800" fill="var(--ink)">a</text>' +
          '<line x1="30" y1="76" x2="66" y2="76" stroke="var(--ink)" stroke-width="2.5"/>' +
          '<text x="48" y="99" text-anchor="middle" font-size="20" font-weight="800" fill="var(--active-beacon)">b</text>' +
          '<text x="74" y="65" font-size="11.5" font-weight="700" fill="var(--muted)">tử ∈ ℤ</text>' +
          '<text x="74" y="96" font-size="11.5" font-weight="800" fill="var(--active-beacon)">mẫu ≠ 0</text>' +
          '<rect x="20" y="110" width="108" height="24" rx="6" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="74" y="126" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">3/(−4) = −3/4</text>' +
          '<rect x="150" y="14" width="160" height="128" rx="10" fill="var(--surface-soft)" stroke="var(--page-accent)"/>' +
          '<text x="230" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">TÍCH CHÉO BẰNG NHAU</text>' +
          '<text x="192" y="62" text-anchor="middle" font-size="15" font-weight="800" fill="var(--ink)">−9</text>' +
          '<line x1="176" y1="68" x2="208" y2="68" stroke="var(--ink)" stroke-width="2"/>' +
          '<text x="192" y="88" text-anchor="middle" font-size="15" font-weight="800" fill="var(--ink)">12</text>' +
          '<text x="230" y="74" text-anchor="middle" font-size="18" font-weight="800" fill="var(--ok)">=</text>' +
          '<text x="268" y="62" text-anchor="middle" font-size="15" font-weight="800" fill="var(--ink)">−3</text>' +
          '<line x1="252" y1="68" x2="284" y2="68" stroke="var(--ink)" stroke-width="2"/>' +
          '<text x="268" y="88" text-anchor="middle" font-size="15" font-weight="800" fill="var(--ink)">4</text>' +
          '<line x1="205" y1="58" x2="256" y2="83" stroke="var(--page-accent)" stroke-width="1.6" stroke-dasharray="3 2"/>' +
          '<line x1="205" y1="83" x2="256" y2="58" stroke="var(--active-beacon)" stroke-width="1.6" stroke-dasharray="3 2"/>' +
          '<rect x="160" y="104" width="140" height="28" rx="6" fill="var(--page-accent-soft)" stroke="var(--ok)"/>' +
          '<text x="230" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ok)">(−9)·4 = 12·(−3) = −36</text>' +
        '</svg>',
      points: [
        { label: 'Mở rộng khái niệm phân số', body: 'Với <strong>a, b ∈ ℤ</strong> và <strong>b ≠ 0</strong>, ta gọi <strong>a/b</strong> là một phân số (kết quả phép chia a : b), trong đó a là tử số, b là mẫu số. Mọi số nguyên a đều viết được thành phân số <strong>a/1</strong>.' },
        { label: 'Quy tắc bằng nhau của hai phân số', body: '<strong>a/b = c/d nếu a·d = b·c</strong>. Dùng tích chéo để kiểm tra hai phân số có bằng nhau không hoặc tìm nhanh số nguyên x chưa biết.' },
        { label: 'Hai tính chất cơ bản & Đưa về mẫu dương', body: 'Nhân cả tử và mẫu với cùng <strong>m ∈ ℤ (m ≠ 0)</strong> hoặc chia cả tử và mẫu cho cùng một <strong>ước chung n</strong> đều được phân số bằng nó. Nhân với <strong>−1</strong> giúp đổi mọi phân số mẫu âm sang <strong>mẫu dương</strong>: 3/(−4) = −3/4.' },
        { label: 'Rút gọn phân số & Phân số tối giản', body: 'Chia cả tử và mẫu cho ước chung khác ±1 (nhanh nhất là chia cho <strong>ƯCLN(|a|, |b|)</strong>). Phân số <strong>tối giản</strong> có tử và mẫu không còn ước chung nào khác 1 và −1.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Nhận biết phân số & Đưa về phân số mẫu dương',
          problem: 'a) Trong các cách viết 2,5/(−4); 0/7; 3/(−8); 4/0, cách viết nào cho ta phân số? b) Viết 8/(−11) và (−5)/(−9) thành phân số bằng nó có mẫu dương.',
          hint: 'Kiểm tra đủ 2 điều kiện: tử và mẫu đều là số nguyên (∈ ℤ), đồng thời mẫu khác 0. Mẫu âm thì nhân cả tử và mẫu với −1.',
          steps: [
            '<strong>Câu a:</strong> Các phân số là <strong>0/7</strong> (tử 0, mẫu 7) và <strong>3/(−8)</strong> (tử 3, mẫu −8). Loại 2,5/(−4) vì 2,5 ∉ ℤ và loại 4/0 vì mẫu bằng 0.',
            '<strong>Câu b:</strong> Nhân cả tử và mẫu với −1: 8/(−11) = [8·(−1)] / [(−11)·(−1)] = <strong>−8/11</strong>.',
            'Tương tự: (−5)/(−9) = [(−5)·(−1)] / [(−9)·(−1)] = <strong>5/9</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Tìm số nguyên x bằng quy tắc nhân chéo',
          problem: 'Tìm số nguyên x thích hợp: a) x/12 = −3/4; b) (−6)/9 = 18/x.',
          hint: 'Áp dụng a/b = c/d ⇔ a·d = b·c rồi tìm thừa số chưa biết.',
          steps: [
            '<strong>Câu a:</strong> Vì x/12 = −3/4 nên x·4 = 12·(−3) = −36 ⇒ x = (−36) : 4 = <strong>−9</strong>.',
            '<strong>Câu b:</strong> Vì (−6)/9 = 18/x nên (−6)·x = 9·18 = 162 ⇒ x = 162 : (−6) = <strong>−27</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Rút gọn tối giản & Đổi thời gian sang đơn vị giờ',
          problem: 'a) Rút gọn (−24)/15 và 7/(−35) về phân số tối giản có mẫu dương. b) Viết 15 phút và 90 phút theo đơn vị giờ (tối giản).',
          hint: 'Tìm ƯCLN của tử và mẫu để chia 1 phát ra ngay tối giản; nhớ 1 giờ = 60 phút.',
          steps: [
            '<strong>Câu a:</strong> ƯCLN(24, 15) = 3 ⇒ (−24)/15 = [(−24) : 3] / (15 : 3) = <strong>−8/5</strong>.',
            'Đổi mẫu dương rồi rút gọn: 7/(−35) = −7/35 = [(−7) : 7] / (35 : 7) = <strong>−1/5</strong>.',
            '<strong>Câu b:</strong> 15 phút = 15/60 giờ = <strong>1/4 giờ</strong>; 90 phút = 90/60 giờ = <strong>3/2 giờ</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm phân số có tử 0 với phân số có mẫu 0', wrong: 'Cho rằng 0/7 không phải phân số, còn 4/0 hoặc 2,5/(−4) lại là phân số.', right: 'Tử bằng 0 hoàn toàn hợp lệ (0/7 = 0 là phân số); mẫu phải KHÁC 0 và tử, mẫu đều là số nguyên (∈ ℤ).' },
        { title: 'Bẫy 2: Rút gọn chưa tối giản hoặc để sót dấu âm ở mẫu', wrong: 'Rút gọn (−12)/16 thành (−6)/8 rồi dừng lại, hoặc viết kết quả cuối cùng là 1/(−5).', right: 'Chia hẳn cho ƯCLN(12, 16) = 4 để ra tối giản −3/4, và luôn chuyển dấu trừ lên tử: −1/5.' }
      ],
      quickCheck: [
        { q: 'Cách viết nào sau đây cho ta một phân số?', opts: ['2,5 / (−4)', '4 / 0', '0 / (−7)', '−3 / 1,5'], ans: 2, exp: '0 / (−7) có tử 0 ∈ ℤ, mẫu −7 ∈ ℤ và −7 ≠ 0 nên là phân số. Các đáp án khác có số thập phân hoặc mẫu bằng 0.' },
        { q: 'Tìm số nguyên x thỏa mãn (−5)/8 = x/24:', opts: ['x = 15', 'x = −15', 'x = −10', 'x = −20'], ans: 1, exp: 'Nhân chéo: 8·x = (−5)·24 = −120 ⇒ x = −15 (hoặc nhân cả tử và mẫu với 3: −5·3 = −15).' },
        { q: 'Rút gọn phân số (−18)/42 về phân số tối giản có mẫu dương ta được:', opts: ['−9/21', '−3/7', '3/7', '−6/14'], ans: 1, exp: 'ƯCLN(18, 42) = 6 ⇒ (−18 : 6)/(42 : 6) = −3/7 (tối giản vì ƯCLN(3, 7) = 1).' }
      ]
    },

    /* ===================== BÀI 24 ===================== */
    {
      num: 'Bài 24',
      name: 'So sánh phân số. Hỗn số dương',
      pages: 'tr. 9–12',
      core: 'Đưa về <strong>cùng mẫu dương</strong> (chọn mẫu chung là BCNN) rồi so sánh tử: tử lớn hơn thì phân số lớn hơn. Hỗn số dương <strong>q r/b = q + r/b = (q·b + r)/b</strong> (với r < b).',
      example: '−7/12 = −21/36 > −22/36 = −11/18; 23/5 = 4 + 3/5 = 4 3/5.',
      hook: 'Muốn biết hai phân số ai lớn hơn, cứ biến chúng về <strong>cùng một mẫu dương (BCNN)</strong> rồi đọ tử; còn phân số lớn hơn 1 có thể tách gọn thành <strong>hỗn số dương</strong> (phần nguyên + phần phân số < 1).',
      whenUsed: 'Quy đồng mẫu nhiều phân số (có mẫu âm) · So sánh 2 phân số cùng/khác mẫu · Sắp xếp thứ tự phân số · Đổi phân số ↔ hỗn số dương · Chia đều đồ vật.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ so sánh hai phân số âm qua BCNN và đổi phân số 23/5 sang hỗn số dương">' +
          '<rect x="10" y="10" width="300" height="66" rx="10" fill="var(--surface-soft)" stroke="var(--page-accent)"/>' +
          '<text x="160" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">SO SÁNH QUA MẪU DƯƠNG CHUNG (BCNN = 36)</text>' +
          '<rect x="22" y="36" width="114" height="30" rx="7" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="79" y="55" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">−7/12 = −21/36</text>' +
          '<text x="160" y="57" text-anchor="middle" font-size="18" font-weight="800" fill="var(--ok)">&gt;</text>' +
          '<rect x="184" y="36" width="114" height="30" rx="7" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="241" y="55" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">−11/18 = −22/36</text>' +
          '<rect x="10" y="86" width="300" height="60" rx="10" fill="var(--surface-soft)" stroke="var(--active-beacon)"/>' +
          '<text x="160" y="104" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">HỖN SỐ DƯƠNG (PHẦN PHÂN SỐ &lt; 1)</text>' +
          '<text x="42" y="130" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ink)">23/5</text>' +
          '<text x="108" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--muted)">(23:5 = 4 dư 3)</text>' +
          '<text x="164" y="130" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ok)">=</text>' +
          '<rect x="178" y="112" width="122" height="26" rx="6" fill="var(--page-accent-soft)" stroke="var(--ok)"/>' +
          '<text x="239" y="129" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ok)">4 + 3/5 = 4 3/5</text>' +
        '</svg>',
      points: [
        { label: 'Quy đồng mẫu nhiều phân số (3 bước)', body: 'Đổi các phân số mẫu âm về <strong>mẫu dương</strong> trước. Sau đó: <strong>(1)</strong> Chọn mẫu chung là <strong>BCNN</strong> các mẫu dương; <strong>(2)</strong> Tìm thừa số phụ = MC : từng mẫu; <strong>(3)</strong> Nhân cả tử và mẫu mỗi phân số với thừa số phụ.' },
        { label: 'So sánh hai phân số cùng mẫu dương', body: 'Trong hai phân số có <strong>cùng một mẫu dương</strong>, phân số nào có <strong>tử lớn hơn</strong> thì phân số đó lớn hơn. Ví dụ: −7/21 &gt; −11/21 vì −7 &gt; −11.' },
        { label: 'So sánh khác mẫu & Mẹo qua số 0', body: 'Quy đồng về cùng mẫu dương rồi so sánh tử. <strong>Mẹo siêu nhanh:</strong> Mọi phân số âm đều <strong>&lt; 0</strong> và mọi phân số dương đều <strong>&gt; 0</strong> nên phân số âm luôn nhỏ hơn phân số dương (khỏi cần quy đồng!).' },
        { label: 'Hỗn số dương & Đổi 2 chiều', body: 'Phân số lớn hơn 1 (tử &gt; mẫu &gt; 0): chia tử cho mẫu được thương q, dư r (0 &lt; r &lt; b) ⇒ <strong>q + r/b = q r/b</strong> (phần nguyên q, phần phân số r/b luôn <strong>&lt; 1</strong>). Đổi ngược: <strong>q r/b = (q·b + r)/b</strong>.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Quy đồng mẫu các phân số có mẫu âm',
          problem: 'Quy đồng mẫu hai phân số 5/6 và 3/(−8).',
          hint: 'Bước 0: đưa 3/(−8) về mẫu dương trước khi tìm BCNN!',
          steps: [
            '<strong>Bước 1 (Đổi mẫu dương):</strong> 3/(−8) = −3/8.',
            '<strong>Bước 2 (Mẫu chung & Thừa số phụ):</strong> BCNN(6, 8) = 24. Thừa số phụ: 24 : 6 = 4 và 24 : 8 = 3.',
            '<strong>Bước 3 (Nhân quy đồng):</strong> 5/6 = (5·4)/(6·4) = <strong>20/24</strong> và 3/(−8) = −3/8 = [(−3)·3]/(8·3) = <strong>−9/24</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · So sánh hai phân số (Quy đồng & Mẹo qua số 0)',
          problem: 'So sánh: a) −7/12 và −11/18; b) −15/81 và 7/90 (không quy đồng).',
          hint: 'Câu a chọn mẫu chung là BCNN(12, 18) = 36; câu b nhìn ngay dấu âm và dấu dương!',
          steps: [
            '<strong>Câu a:</strong> BCNN(12, 18) = 36 ⇒ −7/12 = −21/36 và −11/18 = −22/36.',
            'Vì −21 &gt; −22 nên −21/36 &gt; −22/36. Vậy <strong>−7/12 &gt; −11/18</strong>.',
            '<strong>Câu b:</strong> Vì −15/81 &lt; 0 và 0 &lt; 7/90 nên theo tính chất bắc cầu: <strong>−15/81 &lt; 7/90</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Đổi phân số ↔ hỗn số dương',
          problem: 'a) Viết phân số 24/7 dưới dạng hỗn số. b) Viết hỗn số 5 2/3 (năm hai phần ba) dưới dạng phân số.',
          hint: 'Đổi sang hỗn số thì chia có dư; đổi sang phân số thì lấy (phần nguyên · mẫu + tử) / mẫu.',
          steps: [
            '<strong>Câu a:</strong> Chia 24 cho 7 được thương 3, dư 3 ⇒ 24/7 = 3 + 3/7 = <strong>3 3/7</strong> (đọc: ba ba phần bảy).',
            '<strong>Câu b:</strong> 5 2/3 = (5·3 + 2)/3 = <strong>17/3</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: So sánh trực tiếp khi mẫu âm hoặc nhầm chiều số âm', wrong: 'Thấy 3 &gt; −1 nên ghi 3/(−4) &gt; −1/4; hoặc thấy 21 &lt; 22 nên ghi −21/36 &lt; −22/36.', right: 'Đổi mẫu dương trước: 3/(−4) = −3/4 &lt; −1/4. Với số âm, phần số càng lớn thì giá trị càng nhỏ: −21 &gt; −22.' },
        { title: 'Bẫy 2: Nhận nhầm hỗn số có phần phân số lớn hơn 1', wrong: 'Cho rằng 2 5/4 là một hỗn số hợp lệ, hoặc đổi 3 4/5 thành (3·4 + 5)/5 = 17/5.', right: 'Phần phân số của hỗn số PHẢI nhỏ hơn 1 (2 5/4 không phải hỗn số vì 5/4 &gt; 1). Công thức đúng: 3 4/5 = (3·5 + 4)/5 = 19/5.' }
      ],
      quickCheck: [
        { q: 'Mẫu chung dương nhỏ nhất (BCNN) để quy đồng hai phân số −7/12 và 5/(−18) là:', opts: ['18', '24', '36', '72'], ans: 2, exp: 'Đưa về mẫu dương: 5/(−18) = −5/18. Ta có BCNN(12, 18) = 36.' },
        { q: 'So sánh hai phân số −3/4 và −5/6, khẳng định nào ĐÚNG?', opts: ['−3/4 < −5/6', '−3/4 > −5/6', '−3/4 = −5/6', 'Không so sánh được'], ans: 1, exp: 'Quy đồng mẫu chung 12: −3/4 = −9/12 và −5/6 = −10/12. Vì −9 > −10 nên −3/4 > −5/6.' },
        { q: 'Viết hỗn số dương 4 3/5 (bốn ba phần năm) dưới dạng phân số ta được:', opts: ['12/5', '17/5', '23/5', '19/5'], ans: 2, exp: '4 3/5 = (4·5 + 3)/5 = 23/5.' }
      ]
    },

    /* ===================== BÀI 25 ===================== */
    {
      num: 'Bài 25',
      name: 'Phép cộng và phép trừ phân số',
      pages: 'tr. 15–18',
      core: 'Cộng, trừ hai phân số: đưa về <strong>cùng mẫu dương</strong> rồi cộng hoặc trừ tử, giữ nguyên mẫu và <strong>rút gọn tối giản</strong>. Trừ phân số bằng cộng với <strong>số đối</strong>; kết hợp cặp cùng mẫu để tính nhanh.',
      example: '(−5/6) + 7/9 = −15/18 + 14/18 = −1/18; 8/9 − (−1/3) = 8/9 + 3/9 = 11/9.',
      hook: 'Phép cộng, trừ phân số chạy đúng <strong>1 đường ray 3 bước</strong>: Quy đồng mẫu dương → Cộng/trừ tử, giữ nguyên mẫu → Rút gọn tối giản; đặc biệt <strong>trừ một phân số chính là cộng số đối</strong> của nó!',
      whenUsed: 'Cộng/trừ phân số cùng mẫu và khác mẫu · Tìm số đối · Tính hợp lí bằng nhóm cặp cùng mẫu / đối nhau · Bài toán lời văn tìm phần còn lại của đơn vị (1).',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Quy trình 3 bước cộng trừ phân số và quy tắc số đối">' +
          '<rect x="10" y="10" width="300" height="72" rx="10" fill="var(--surface-soft)" stroke="var(--page-accent)"/>' +
          '<text x="160" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">3 BƯỚC CỘNG / TRỪ PHÂN SỐ</text>' +
          '<rect x="18" y="38" width="84" height="34" rx="7" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="60" y="53" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">1. Quy đồng</text>' +
          '<text x="60" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted)">mẫu dương</text>' +
          '<text x="110" y="59" text-anchor="middle" font-size="14" font-weight="800" fill="var(--page-accent)">→</text>' +
          '<rect x="118" y="38" width="84" height="34" rx="7" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="160" y="53" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">2. Cộng/Trừ tử</text>' +
          '<text x="160" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted)">giữ mẫu chung</text>' +
          '<text x="210" y="59" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ok)">→</text>' +
          '<rect x="218" y="38" width="84" height="34" rx="7" fill="var(--surface-soft)" stroke="var(--ok)"/>' +
          '<text x="260" y="53" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ok)">3. Rút gọn</text>' +
          '<text x="260" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ok)">tối giản</text>' +
          '<rect x="10" y="92" width="300" height="54" rx="10" fill="var(--surface-soft)" stroke="var(--active-beacon)"/>' +
          '<text x="160" y="110" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">SỐ ĐỐI &amp; PHÉP TRỪ</text>' +
          '<text x="86" y="133" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">a/b + (−a/b) = 0</text>' +
          '<line x1="164" y1="116" x2="164" y2="140" stroke="var(--border)" stroke-width="1.5"/>' +
          '<text x="237" y="133" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ok)">−(a/b) = (−a)/b = a/(−b)</text>' +
        '</svg>',
      points: [
        { label: 'Phép cộng hai phân số (cùng mẫu & khác mẫu)', body: 'Cùng mẫu: <strong>a/m + b/m = (a + b)/m</strong> (cộng tử, giữ nguyên mẫu). Khác mẫu: quy đồng về cùng <strong>mẫu dương</strong> rồi cộng như cùng mẫu và rút gọn tối giản.' },
        { label: 'Số đối của phân số', body: 'Hai số có tổng bằng 0 gọi là đối nhau: <strong>a/b + (−a/b) = 0</strong>. Ghi nhớ đẳng thức dấu: <strong>−(a/b) = (−a)/b = a/(−b)</strong>. Số đối của 0 là chính số 0.' },
        { label: 'Tính chất phép cộng phân số', body: 'Có đủ 3 tính chất: <strong>Giao hoán</strong> (đổi chỗ), <strong>Kết hợp</strong> (gom ngoặc) và <strong>Cộng với 0</strong> (a/b + 0 = a/b). Dùng để nhóm các phân số cùng mẫu hoặc đối nhau giúp tính cực nhanh.' },
        { label: 'Phép trừ hai phân số', body: 'Cùng mẫu: <strong>a/m − b/m = (a − b)/m</strong>. Khác mẫu: quy đồng mẫu dương rồi trừ tử. Hoặc dùng quy tắc vàng: <strong>trừ một phân số = cộng với số đối của nó</strong> (rất tiện khi trừ phân số âm!).' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Cộng, trừ phân số khác mẫu & Trừ phân số âm',
          problem: 'Tính: a) (−5/8) + (−7/20); b) 8/9 − (−1/3).',
          hint: 'Câu a chọn BCNN(8, 20) = 40; câu b đổi phép trừ (−1/3) thành cộng với số đối +1/3.',
          steps: [
            '<strong>Câu a:</strong> BCNN(8, 20) = 40 ⇒ (−5/8) + (−7/20) = (−25/40) + (−14/40) = [(−25) + (−14)] / 40 = <strong>−39/40</strong>.',
            '<strong>Câu b:</strong> 8/9 − (−1/3) = 8/9 + 1/3 = 8/9 + 3/9 = (8 + 3)/9 = <strong>11/9</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Tính hợp lí bằng giao hoán và kết hợp',
          problem: 'Tính một cách hợp lí: B = (−1/9) + 8/7 + 10/9 + (−29/7).',
          hint: 'Nhìn nhanh các mẫu giống nhau (mẫu 9 đi với mẫu 9, mẫu 7 đi với mẫu 7)!',
          steps: [
            '<strong>Bước 1 (Giao hoán & Kết hợp):</strong> B = [(−1/9) + 10/9] + [8/7 + (−29/7)].',
            '<strong>Bước 2 (Cộng từng ngoặc):</strong> B = 9/9 + (−21/7) = 1 + (−3).',
            '<strong>Kết quả:</strong> B = <strong>−2</strong> (không cần quy đồng mẫu 63!).'
          ]
        },
        {
          type: 'Dạng 3 · Bài toán lời văn tìm phần còn lại của đơn vị (1)',
          problem: 'Nhận tháng lương đầu tiên, chị Chi dành 2/5 tiền lương để chi tiêu và 1/4 tiền lương mua quà tặng bố mẹ. Hỏi chị Chi còn lại bao nhiêu phần tiền lương?',
          hint: 'Coi cả tháng lương là 1 đơn vị. Tính tổng phần đã dùng rồi lấy 1 trừ đi.',
          steps: [
            '<strong>Bước 1 (Tổng phần đã dùng):</strong> 2/5 + 1/4 = 8/20 + 5/20 = 13/20 (tiền lương).',
            '<strong>Bước 2 (Phần còn lại):</strong> 1 − 13/20 = 20/20 − 13/20 = <strong>7/20</strong> (tiền lương).'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Cộng hoặc trừ luôn cả mẫu số với nhau', wrong: 'Tính (−4/7) + 3/7 = (−4 + 3)/(7 + 7) = −1/14.', right: 'Tuyệt đối giữ nguyên mẫu chung, chỉ cộng/trừ tử: (−4 + 3)/7 = −1/7.' },
        { title: 'Bẫy 2: Quên đổi dấu khi trừ phân số âm', wrong: 'Tính 3/5 − (−1/3) = 3/5 − 1/3 = 9/15 − 5/15 = 4/15.', right: 'Trừ số âm là cộng số đối: 3/5 − (−1/3) = 3/5 + 1/3 = 9/15 + 5/15 = 14/15.' }
      ],
      quickCheck: [
        { q: 'Số đối của phân số 4/(−3) là phân số nào?', opts: ['−4/3', '4/3', '3/4', '−3/4'], ans: 1, exp: 'Vì 4/(−3) = −4/3 nên số đối của nó là 4/3 (ta kiểm tra: −4/3 + 4/3 = 0).' },
        { q: 'Kết quả rút gọn tối giản của phép tính 5/6 − 8/9 là:', opts: ['−3/3', '−1/18', '1/18', '−13/18'], ans: 1, exp: 'BCNN(6, 9) = 18 ⇒ 5/6 − 8/9 = 15/18 − 16/18 = −1/18.' },
        { q: 'Giá trị của biểu thức A = (−3/11) + 11/8 − 3/8 + (−8/11) bằng:', opts: ['0', '1', '−1', '2'], ans: 0, exp: 'Nhóm cùng mẫu: [(−3/11) + (−8/11)] + (11/8 − 3/8) = (−11/11) + (8/8) = −1 + 1 = 0.' }
      ]
    },

    /* ===================== BÀI 26 ===================== */
    {
      num: 'Bài 26',
      name: 'Phép nhân và phép chia phân số',
      pages: 'tr. 19–21',
      core: 'Nhân phân số: <strong>(a/b)·(c/d) = (a·c)/(b·d)</strong> (rút gọn chéo trước). Chia cho phân số khác 0: <strong>(a/b) : (c/d) = (a/b)·(d/c)</strong> (nhân nghịch đảo). Dùng tính chất phân phối để tính hợp lí.',
      example: '(−3/5) : (3/4) = (−3/5)·(4/3) = −4/5; (7/23)·(24/11) + (7/23)·(−2/11) = 14/23.',
      hook: 'Nhân phân số thì cứ <strong>tử nhân tử, mẫu nhân mẫu</strong> (nhớ rút gọn chéo cho nhẹ tay!); còn chia phân số chỉ cần <strong>"giữ nguyên số đầu, đổi chia thành nhân, lộn ngược số sau"</strong> (nghịch đảo)!',
      whenUsed: 'Nhân/chia phân số & số nguyên · Tìm phân số nghịch đảo · Tính nhanh bằng tính chất phân phối a·b + a·c = a·(b + c) · Tìm x · Tính diện tích hình chữ nhật, tam giác.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ phép nhân rút gọn chéo và phép chia nhân phân số nghịch đảo">' +
          '<rect x="10" y="10" width="300" height="62" rx="10" fill="var(--surface-soft)" stroke="var(--page-accent)"/>' +
          '<text x="160" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">PHÉP NHÂN: TỬ · TỬ / MẪU · MẪU (RÚT GỌN CHÉO)</text>' +
          '<text x="92" y="54" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ink)">(−2/5) · (5/4)</text>' +
          '<text x="168" y="54" text-anchor="middle" font-size="14" font-weight="800" fill="var(--page-accent)">=</text>' +
          '<rect x="184" y="36" width="114" height="28" rx="7" fill="var(--page-accent-soft)" stroke="var(--ok)"/>' +
          '<text x="241" y="55" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ok)">−1/2 (gạch 5 &amp; 2)</text>' +
          '<rect x="10" y="82" width="300" height="64" rx="10" fill="var(--surface-soft)" stroke="var(--active-beacon)"/>' +
          '<text x="160" y="100" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">PHÉP CHIA = NHÂN PHÂN SỐ NGHỊCH ĐẢO</text>' +
          '<rect x="20" y="108" width="84" height="28" rx="7" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="62" y="127" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ink)">a/b : c/d</text>' +
          '<text x="116" y="127" text-anchor="middle" font-size="15" font-weight="800" fill="var(--active-beacon)">=</text>' +
          '<rect x="128" y="108" width="88" height="28" rx="7" fill="var(--page-accent-soft)" stroke="var(--active-beacon)"/>' +
          '<text x="172" y="127" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--active-beacon)">a/b · d/c</text>' +
          '<text x="262" y="126" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ok)">(c/d)·(d/c) = 1</text>' +
        '</svg>',
      points: [
        { label: 'Phép nhân hai phân số & Nhân số nguyên', body: '<strong>(a/b) · (c/d) = (a·c)/(b·d)</strong>. Khi nhân một số nguyên với phân số, ta nhân số nguyên đó với tử và giữ nguyên mẫu: <strong>n · (a/b) = (n·a)/b</strong>. Mẹo: luôn <strong>rút gọn chéo</strong> trước khi nhân để số thật nhỏ!' },
        { label: 'Tính chất của phép nhân phân số', body: 'Gồm 4 tính chất: <strong>Giao hoán</strong>, <strong>Kết hợp</strong>, <strong>Nhân với 1</strong> (a/b · 1 = a/b) và <strong>Phân phối</strong>: <strong>a/b · c/d + a/b · e/f = a/b · (c/d + e/f)</strong> — vũ khí số 1 cho bài tính hợp lí!' },
        { label: 'Phân số nghịch đảo', body: 'Hai số có <strong>tích bằng 1</strong> gọi là nghịch đảo của nhau. Phân số nghịch đảo của c/d là <strong>d/c</strong> (c, d ≠ 0); nghịch đảo của số nguyên n ≠ 0 là <strong>1/n</strong>. Đặc biệt: <strong>số 0 không có phân số nghịch đảo</strong>.' },
        { label: 'Phép chia phân số', body: 'Muốn chia một phân số cho một phân số khác 0, ta nhân số bị chia với <strong>phân số nghịch đảo của số chia</strong>: <strong>(a/b) : (c/d) = (a/b) · (d/c) = (a·d)/(b·c)</strong>.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Thực hiện phép nhân, chia phân số & Rút gọn chéo',
          problem: 'Tính: a) (−2/5) · (5/4); b) (−8/9) : (4/3); c) (−2) : (2/5).',
          hint: 'Đổi phép chia thành nhân nghịch đảo trước, rồi chia nhẩm ước chung trên tử và dưới mẫu.',
          steps: [
            '<strong>Câu a:</strong> (−2/5)·(5/4) = [(−2)·5] / (5·4). Rút gọn 5 với 5 và −2 với 4 ⇒ <strong>−1/2</strong>.',
            '<strong>Câu b:</strong> (−8/9) : (4/3) = (−8/9)·(3/4) = [(−8)·3] / (9·4) = <strong>−2/3</strong>.',
            '<strong>Câu c:</strong> (−2) : (2/5) = (−2)·(5/2) = [(−2)·5] / 2 = <strong>−5</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Tính hợp lí bằng cặp nghịch đảo & tính chất phân phối',
          problem: 'Tính một cách hợp lí: a) (5/13)·(−3/10)·(−13/5); b) (3/4)·(1/13) − (3/4)·(14/13).',
          hint: 'Câu a ghép 5/13 với −13/5; câu b đặt thừa số chung 3/4 ra ngoài ngoặc!',
          steps: [
            '<strong>Câu a:</strong> [(5/13)·(−13/5)] · (−3/10) = (−1) · (−3/10) = <strong>3/10</strong>.',
            '<strong>Câu b:</strong> (3/4)·(1/13 − 14/13) = (3/4)·(−13/13) = (3/4)·(−1) = <strong>−3/4</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Thứ tự phép tính & Tìm x với nhân, chia phân số',
          problem: 'a) Tính 7/8 + (7/8) : (1/8) − 1/2. b) Tìm x, biết x · (7/2) = 7/9.',
          hint: 'Nhân chia làm trước, cộng trừ làm sau! Không được cộng 7/8 + 7/8 trước nhé.',
          steps: [
            '<strong>Câu a (Chia trước):</strong> (7/8) : (1/8) = (7/8)·8 = 7.',
            '<strong>Câu a (Cộng trừ sau):</strong> 7/8 + 7 − 1/2 = 7/8 + 56/8 − 4/8 = <strong>59/8</strong>.',
            '<strong>Câu b:</strong> x = (7/9) : (7/2) = (7/9)·(2/7) = <strong>2/9</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm phân số nghịch đảo với số đối', wrong: 'Tìm phân số nghịch đảo của −5/7 là 5/7 hoặc 7/5.', right: 'Nghịch đảo chỉ lật tử ↔ mẫu và GIỮ NGUYÊN DẤU: nghịch đảo của −5/7 là −7/5 (vì (−5/7)·(−7/5) = 1).' },
        { title: 'Bẫy 2: Nhân số nguyên vào cả mẫu hoặc lật ngược nhầm số bị chia', wrong: 'Tính (−5)·(6/13) = (−30)/(−65); hoặc tính (2/3) : (4/5) = (3/2)·(4/5).', right: 'Nhân số nguyên chỉ nhân với tử: (−5)·(6/13) = −30/13. Khi chia, giữ nguyên số bị chia và chỉ lật số chia: (2/3)·(5/4) = 5/6.' }
      ],
      quickCheck: [
        { q: 'Phân số nghịch đảo của phân số 7/(−5) là:', opts: ['7/5', '−5/7', '5/7', '−7/5'], ans: 1, exp: 'Ta kiểm tra tích: [7/(−5)] · (−5/7) = 1 nên phân số nghịch đảo của 7/(−5) là −5/7.' },
        { q: 'Giá trị của biểu thức (6/5)·(3/13) − (6/5)·(16/13) là:', opts: ['6/5', '−6/5', '−1', '19/13'], ans: 1, exp: 'Đặt 6/5 làm thừa số chung: (6/5)·(3/13 − 16/13) = (6/5)·(−13/13) = (6/5)·(−1) = −6/5.' },
        { q: 'Tìm x, biết x : (8/5) = 5/2:', opts: ['x = 4', 'x = 25/16', 'x = 16/25', 'x = 1/4'], ans: 0, exp: 'x là số bị chia nên x = (5/2)·(8/5) = 8/2 = 4.' }
      ]
    },

    /* ===================== BÀI 27 ===================== */
    {
      num: 'Bài 27',
      name: 'Hai bài toán về phân số',
      pages: 'tr. 22–24',
      core: '<strong>Bài toán 1 (Thuận):</strong> Tìm m/n của số a → tính <strong>a · (m/n)</strong>. <strong>Bài toán 2 (Ngược):</strong> Tìm một số biết m/n của nó bằng b → tính <strong>b : (m/n)</strong>. Tìm phần nhỏ → NHÂN, tìm tổng → CHIA!',
      example: '2/3 của 120 km/h = 120·(2/3) = 80 km/h; biết 4/5 số tiền là 400 nghìn ⇒ tổng = 400 : (4/5) = 500 nghìn.',
      hook: 'Cả bài chỉ xoay quanh <strong>2 chiều thuận – ngược</strong> trên sơ đồ đoạn thẳng: biết tổng cả đoạn, đi tìm vài phần nhỏ thì dùng <strong>NHÂN</strong>; biết giá trị vài phần nhỏ, đi tìm lại tổng cả đoạn thì dùng <strong>CHIA</strong>!',
      whenUsed: 'Tính m/n của số hoặc đại lượng (đổi giờ → phút, ha → m²) · Tìm tổng ban đầu khi biết một phần · Bài toán nhiều bước tìm phân số phần còn lại rồi chia ngược.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ đoạn thẳng phân biệt Bài toán 1 dùng phép nhân và Bài toán 2 dùng phép chia">' +
          '<rect x="10" y="8" width="300" height="66" rx="10" fill="var(--surface-soft)" stroke="var(--page-accent)"/>' +
          '<text x="20" y="24" font-size="11.5" font-weight="800" fill="var(--page-accent)">BÀI TOÁN 1 (THUẬN · NHÂN): Tìm 2/3 của 120</text>' +
          '<rect x="20" y="34" width="54" height="20" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="1.5"/>' +
          '<rect x="74" y="34" width="54" height="20" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="1.5"/>' +
          '<rect x="128" y="34" width="54" height="20" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>' +
          '<text x="74" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="var(--page-accent)">? (2 phần)</text>' +
          '<text x="101" y="67" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted)">Cả 3 phần = 120</text>' +
          '<rect x="192" y="33" width="110" height="30" rx="7" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="247" y="52" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">120 · (2/3) = 80</text>' +
          '<rect x="10" y="82" width="300" height="66" rx="10" fill="var(--surface-soft)" stroke="var(--active-beacon)"/>' +
          '<text x="20" y="98" font-size="11.5" font-weight="800" fill="var(--active-beacon)">BÀI TOÁN 2 (NGƯỢC · CHIA): 4/5 của ? là 400</text>' +
          '<rect x="20" y="108" width="32" height="20" fill="var(--page-accent-soft)" stroke="var(--active-beacon)" stroke-width="1.5"/>' +
          '<rect x="52" y="108" width="32" height="20" fill="var(--page-accent-soft)" stroke="var(--active-beacon)" stroke-width="1.5"/>' +
          '<rect x="84" y="108" width="32" height="20" fill="var(--page-accent-soft)" stroke="var(--active-beacon)" stroke-width="1.5"/>' +
          '<rect x="116" y="108" width="32" height="20" fill="var(--page-accent-soft)" stroke="var(--active-beacon)" stroke-width="1.5"/>' +
          '<rect x="148" y="108" width="32" height="20" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>' +
          '<text x="84" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="var(--active-beacon)">400 (4 phần)</text>' +
          '<text x="100" y="141" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted)">Tìm cả 5 phần = ?</text>' +
          '<rect x="192" y="107" width="110" height="30" rx="7" fill="var(--surface-soft)" stroke="var(--ok)"/>' +
          '<text x="247" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ok)">400 : (4/5) = 500</text>' +
        '</svg>',
      points: [
        { label: 'Bài toán 1 (Thuận) — Tìm giá trị phân số của một số', body: 'Muốn tìm <strong>m/n của một số a</strong> cho trước, ta tính <strong>a · (m/n)</strong> (với m ∈ ℕ, n ∈ ℕ*). Áp dụng cho mọi số a tùy ý (kể cả số âm, số đo độ dài, thời gian, khối lượng).' },
        { label: 'Bài toán 2 (Ngược) — Tìm một số biết giá trị phân số của nó', body: 'Muốn tìm một số biết <strong>m/n của số đó bằng b</strong>, ta tính <strong>b : (m/n) = b · (n/m)</strong> (với m, n ∈ ℕ*). Hiểu nhanh: chia m lấy 1 phần, rồi nhân n để ra cả tổng!' },
        { label: 'Bí kíp phân biệt NHÂN hay CHIA trong 3 giây', body: 'Đọc kỹ chữ <strong>"của"</strong>: sau chữ "của" là <strong>số đã biết</strong> ("tìm 2/3 của 120") → <strong>NHÂN</strong>; sau chữ "của" là <strong>số cần tìm</strong> ("biết 4/5 của tổng số tiền là 400") → <strong>CHIA</strong>.' },
        { label: 'Đổi đơn vị & Bài toán 2 bước (Phần còn lại)', body: 'Nhớ hệ đổi quen thuộc: <strong>1 giờ = 60 phút</strong>, <strong>1 ha = 10 000 m²</strong>. Nếu đề cho phần đã tiêu và giá trị phần còn lại, luôn tính <strong>phân số chỉ phần còn lại</strong> (lấy 1 trừ đi) trước rồi mới chia!' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Bài toán 1 (Thuận) & Đổi đơn vị đại lượng',
          problem: 'a) Tính 2/3 của 120 km/h và 1/4 của −8. b) Đổi 3/4 giờ ra phút và 3/4 ha ra mét vuông.',
          hint: 'Cả 4 ý đều đã biết số toàn phần sau chữ "của" ⇒ dùng phép NHÂN.',
          steps: [
            '<strong>Câu a:</strong> 2/3 của 120 km/h là 120 · (2/3) = <strong>80 (km/h)</strong>; 1/4 của −8 là (−8) · (1/4) = <strong>−2</strong>.',
            '<strong>Câu b (Giờ → Phút):</strong> Vì 1 giờ = 60 phút nên 3/4 giờ = 60 · (3/4) = <strong>45 phút</strong>.',
            '<strong>Câu b (ha → m²):</strong> Vì 1 ha = 10 000 m² nên 3/4 ha = 10 000 · (3/4) = <strong>7 500 m²</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Bài toán 2 (Ngược): Tìm tổng khi biết giá trị phân số',
          problem: 'a) Nga dùng 400 nghìn đồng mua quà, bằng 4/5 số tiền tiết kiệm của Nga. Hỏi Nga tiết kiệm được bao nhiêu? b) Tìm một số biết −36 là 3/8 của số đó.',
          hint: 'Số cần tìm đứng sau chữ "của" ⇒ dùng phép CHIA cho phân số tương ứng.',
          steps: [
            '<strong>Câu a:</strong> Số tiền Nga đã tiết kiệm được là: 400 : (4/5) = 400 · (5/4) = <strong>500 (nghìn đồng)</strong>.',
            '<strong>Câu b:</strong> Số cần tìm là: (−36) : (3/8) = (−36) · (8/3) = (−12)·8 = <strong>−96</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Bài toán 2 bước (Ghép phân số phần còn lại)',
          problem: 'Một xưởng mộc vay một khoản tiền không tính lãi. Sau tháng đầu đã trả được 4/7 số nợ, số nợ còn lại là 90 triệu đồng. Hỏi chủ xưởng đã vay bao nhiêu tiền?',
          hint: '90 triệu đồng không ứng với 4/7 mà ứng với phần CÒN LẠI! Hãy tìm phân số chỉ phần còn lại trước.',
          steps: [
            '<strong>Bước 1 (Phân số phần còn lại):</strong> Số nợ còn lại chiếm: 1 − 4/7 = <strong>3/7</strong> (số nợ ban đầu).',
            '<strong>Bước 2 (Tìm tổng bằng phép chia):</strong> Số tiền chủ xưởng đã vay là: 90 : (3/7) = 90 · (7/3) = <strong>210 (triệu đồng)</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm phép NHÂN khi đề yêu cầu Bài toán 2 (Ngược)', wrong: 'Biết 3/4 số mặt hàng là 6 000 chiếc lại tính 6 000 · (3/4) = 4 500 chiếc (nhỏ hơn cả phần giảm giá!).', right: 'Tổng cả siêu thị phải lớn hơn 6 000 nên dùng phép CHIA: 6 000 : (3/4) = 8 000 mặt hàng.' },
        { title: 'Bẫy 2: Chia nhầm phân số đã dùng thay vì phân số phần còn lại', wrong: 'Đề cho "đã trả 4/7 số nợ, còn lại 90 triệu" lại lấy ngay 90 : (4/7).', right: 'Phải ghép đúng cặp giá trị ↔ phân số cùng loại: 90 triệu ứng với 1 − 4/7 = 3/7 nên tính 90 : (3/7) = 210 triệu.' }
      ],
      quickCheck: [
        { q: 'Tàu ngầm lớp Kilo 636 có thể lặn tối đa 300 m. Khi lặn bằng 2/5 độ sâu tối đa, tàu cách mực nước biển bao nhiêu mét?', opts: ['750 m', '120 m', '150 m', '180 m'], ans: 1, exp: 'Bài toán 1 (thuận): 2/5 của 300 m là 300 · (2/5) = 120 m.' },
        { q: 'Tìm một số, biết −115 là 1/4 của số đó:', opts: ['−460', '460', '−28,75', '−119'], ans: 0, exp: 'Bài toán 2 (ngược): lấy (−115) : (1/4) = (−115) · 4 = −460.' },
        { q: 'Ngày Black Friday, có 3/4 số mặt hàng siêu thị được giảm giá, tương ứng 6 000 mặt hàng. Siêu thị có tất cả khoảng bao nhiêu mặt hàng?', opts: ['4 500 mặt hàng', '7 500 mặt hàng', '8 000 mặt hàng', '9 000 mặt hàng'], ans: 2, exp: 'Bài toán 2 (ngược): biết 3/4 tổng số là 6 000 ⇒ tổng số mặt hàng là 6 000 : (3/4) = 6 000 · (4/3) = 8 000.' }
      ]
    }
  ];
})();
