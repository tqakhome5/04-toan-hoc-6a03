/**
 * assets/data/ch03-data.js — Dữ Liệu Ôn Nhanh 5 Phút Từng Bài (Chương III · 5/5 Bài SGK Toán 6 KNTT)
 * Chuẩn sgk-to-web v4.1: 100% kiến thức & quy ước SGK · 5 Sơ đồ SVG · 15 Dạng bài Phiếu tối · 10 Bẫy · 15 Câu Mini-Check
 */
(function () {
  'use strict';
  window.TOAN6_CHAPTER_LESSONS = window.TOAN6_CHAPTER_LESSONS || {};

  window.TOAN6_CHAPTER_LESSONS.ch03 = [
    /* ===================== BÀI 13 ===================== */
    {
      num: 'Bài 13',
      name: 'Tập hợp các số nguyên ℤ',
      pages: 'tr. 57–61',
      core: 'Tập <strong>ℤ</strong> gồm số nguyên âm, số 0 và số nguyên dương (số 0 không dương cũng không âm). Trên trục số nằm ngang, số bên trái luôn nhỏ hơn số bên phải.',
      example: 'ℤ = {…; −2; −1; 0; 1; 2; …}; −15 < −3 < 0 < 5.',
      hook: 'Nếu số dương chỉ nhiệt độ <strong>trên 0 °C</strong>, độ cao <strong>trên mực nước biển</strong> hay tiền <strong>lãi</strong>, thì <strong>số nguyên âm</strong> (có dấu "−" đằng trước) biểu thị chiều ngược lại: dưới 0 °C, sâu dưới biển hay tiền nợ!',
      whenUsed: 'Đọc/viết số nguyên âm từ tình huống thực tế · Biểu diễn điểm trên trục số ngang/đứng · So sánh & sắp xếp số nguyên (nhất là hai số âm) · Liệt kê phần tử tập hợp trong ℤ.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Trục số nguyên Z minh họa chiều âm, chiều dương, gốc O và quy tắc so sánh số nguyên âm">' +
          '<text x="160" y="19" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--page-accent)">TRỤC SỐ NGUYÊN ℤ (Trái &lt; Phải)</text>' +
          '<text x="72" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">← Chiều âm</text>' +
          '<text x="248" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">Chiều dương →</text>' +
          '<line x1="20" y1="68" x2="296" y2="68" stroke="var(--muted)" stroke-width="2.4"/>' +
          '<polygon points="304,68 293,63 293,73" fill="var(--muted)"/>' +
          '<line x1="48" y1="62" x2="48" y2="74" stroke="var(--active-beacon)" stroke-width="2.2"/>' +
          '<line x1="76" y1="64" x2="76" y2="72" stroke="var(--muted)" stroke-width="1.5"/>' +
          '<line x1="104" y1="64" x2="104" y2="72" stroke="var(--muted)" stroke-width="1.5"/>' +
          '<line x1="132" y1="62" x2="132" y2="74" stroke="var(--active-beacon)" stroke-width="2.2"/>' +
          '<line x1="160" y1="58" x2="160" y2="78" stroke="var(--ink)" stroke-width="2.6"/>' +
          '<line x1="188" y1="64" x2="188" y2="72" stroke="var(--muted)" stroke-width="1.5"/>' +
          '<line x1="216" y1="64" x2="216" y2="72" stroke="var(--muted)" stroke-width="1.5"/>' +
          '<line x1="244" y1="64" x2="244" y2="72" stroke="var(--muted)" stroke-width="1.5"/>' +
          '<line x1="272" y1="62" x2="272" y2="74" stroke="var(--page-accent)" stroke-width="2.2"/>' +
          '<circle cx="48" cy="68" r="4.5" fill="var(--active-beacon)"/>' +
          '<circle cx="132" cy="68" r="4.5" fill="var(--active-beacon)"/>' +
          '<circle cx="160" cy="68" r="5" fill="var(--ink)"/>' +
          '<circle cx="272" cy="68" r="4.5" fill="var(--page-accent)"/>' +
          '<text x="48" y="91" text-anchor="middle" font-size="13" font-weight="800" fill="var(--active-beacon)">−4</text>' +
          '<text x="104" y="91" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--muted)">−2</text>' +
          '<text x="132" y="91" text-anchor="middle" font-size="13" font-weight="800" fill="var(--active-beacon)">−1</text>' +
          '<text x="160" y="92" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ink)">0</text>' +
          '<text x="188" y="91" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--muted)">1</text>' +
          '<text x="216" y="91" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--muted)">2</text>' +
          '<text x="272" y="91" text-anchor="middle" font-size="13" font-weight="800" fill="var(--page-accent)">4</text>' +
          '<rect x="14" y="108" width="144" height="36" rx="8" fill="var(--surface-soft)" stroke="var(--active-beacon)"/>' +
          '<text x="86" y="131" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--active-beacon)">4 &gt; 1 ⇒ −4 &lt; −1</text>' +
          '<rect x="166" y="108" width="140" height="36" rx="8" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="236" y="131" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">Số âm &lt; 0 &lt; Số dương</text>' +
        '</svg>',
      points: [
        { label: 'Tập hợp số nguyên ℤ & Vị trí số 0', body: '<strong>ℤ = {…; −3; −2; −1; 0; 1; 2; 3; …}</strong> gồm các số nguyên âm (−1; −2; …), số 0 và các số nguyên dương (1; 2; …). <strong>Chú ý:</strong> Số 0 không là số nguyên dương, cũng không là số nguyên âm.' },
        { label: 'Ý nghĩa thực tế của số nguyên âm', body: 'Biểu thị các đại lượng <strong>đối lập / ngược hướng</strong>: nhiệt độ dưới 0 °C, độ sâu dưới mực nước biển, tiền nợ / tiền lỗ, độ cận thị (−1 đi-ốp), giao dịch rút tiền (−4 000 000 đ).' },
        { label: 'Trục số nằm ngang & Trục số thẳng đứng', body: 'Gốc O ứng với số 0. Trục <strong>nằm ngang</strong> có chiều dương từ trái sang phải; trục <strong>thẳng đứng</strong> (nhiệt kế, tàu ngầm) có chiều dương hướng lên trên. Điểm nằm trước (trái/dưới) biểu diễn số nhỏ hơn.' },
        { label: 'Quy tắc so sánh hai số nguyên', body: 'Mọi số nguyên âm < 0 < mọi số nguyên dương. Với hai số nguyên âm: <strong>nếu a > b > 0 thì −a < −b</strong> (phần số tự nhiên càng lớn thì số âm càng nhỏ, ví dụ 57 > 1 ⇒ −57 < −1). Ký hiệu <strong>a ≤ b</strong> nghĩa là a < b hoặc a = b.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Diễn tả thực tế bằng số nguyên âm & giải thích ý nghĩa',
          problem: 'a) Dùng số nguyên âm diễn tả: nhiệt độ trung bình tháng 1 ở Siberia là 25 °C dưới 0 °C và núi lửa phun từ độ sâu 700 m dưới mực nước biển. b) Tin nhắn ngân hàng ghi "−4 000 000 đồng" nghĩa là gì?',
          hint: 'Xác định mốc 0 (0 °C, mực nước biển, số dư ban đầu): dưới mốc 0 hoặc rút tiền ra thì gắn dấu "−".',
          steps: [
            '<strong>Câu a:</strong> Nhiệt độ 25 °C dưới 0 °C viết là <strong>−25 °C</strong>; độ sâu 700 m dưới mực nước biển là độ cao <strong>−700 m</strong>.',
            '<strong>Câu b:</strong> Số âm −4 000 000 đồng cho biết tài khoản vừa bị <strong>trừ (rút hoặc chuyển đi) 4 000 000 đồng</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Sắp xếp dãy số nguyên theo thứ tự tăng dần',
          problem: 'Sắp xếp các số sau theo thứ tự tăng dần: 2; −4; 0; 5; −11; −3; 9.',
          hint: 'Tách riêng nhóm số âm, số 0 và nhóm số dương; nhớ rằng với số âm thì phần số càng lớn lại càng bé!',
          steps: [
            '<strong>Bước 1 (Tách 3 nhóm):</strong> Số âm: −4; −11; −3 · Số 0 · Số dương: 2; 5; 9.',
            '<strong>Bước 2 (Xếp nhóm số âm):</strong> Vì 11 > 4 > 3 nên <strong>−11 < −4 < −3</strong>.',
            '<strong>Bước 3 (Ghép kết quả):</strong> Thứ tự tăng dần là: <strong>−11; −4; −3; 0; 2; 5; 9</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Liệt kê phần tử tập hợp số nguyên (Phân biệt < và ≤)',
          problem: 'Liệt kê các phần tử của tập hợp A = {x ∈ ℤ | −2 ≤ x < 4}.',
          hint: 'Dấu ≤ có lấy đầu mút −2 không? Dấu < có lấy đầu mút 4 không? Đếm từ trái sang phải nhớ đi qua số 0!',
          steps: [
            '<strong>Bước 1:</strong> Vì −2 ≤ x nên <strong>có lấy −2</strong>; vì x < 4 nên <strong>không lấy 4</strong>.',
            '<strong>Bước 2:</strong> Liệt kê lần lượt theo trục số: <strong>A = {−2; −1; 0; 1; 2; 3}</strong> (có 6 phần tử).'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: So sánh hai số nguyên âm bị ngược chiều', wrong: 'Thấy 54 > 39 nên viết −54 > −39 (hoặc nghĩ −12 °C ấm hơn −8 °C).', right: 'Với số nguyên âm, phần số càng lớn càng nằm xa về bên trái nên càng nhỏ: <strong>−54 < −39</strong> và −12 °C lạnh hơn −8 °C.' },
        { title: 'Bẫy 2: Gọi số 0 là số nguyên dương hoặc quên số 0 khi liệt kê', wrong: 'Xếp 0 vào nhóm số nguyên dương, hoặc liệt kê {x ∈ ℤ | −2 < x < 2} là {−1; 1}.', right: 'Số 0 <strong>không là số nguyên dương, cũng không là số nguyên âm</strong>, nhưng 0 ∈ ℤ nên {x ∈ ℤ | −2 < x < 2} = <strong>{−1; 0; 1}</strong>.' }
      ],
      quickCheck: [
        { q: 'Khẳng định nào sau đây là ĐÚNG về tập hợp số nguyên ℤ?', opts: ['Số 0 là số nguyên dương nhỏ nhất', 'Số 0 không là số nguyên dương cũng không là số nguyên âm', 'Mọi số nguyên âm đều lớn hơn 0', '−15 > −8 vì 15 > 8'], ans: 1, exp: 'Theo quy ước SGK, số 0 ∈ ℤ nhưng không là số nguyên dương cũng không là số nguyên âm; mọi số âm đều nhỏ hơn 0 và −15 < −8.' },
        { q: 'Nhiệt độ tháng Giêng tại Moscow (−9 °C), Saint Petersburg (−8 °C) và Vladivostok (−12 °C). Nơi nào lạnh nhất?', opts: ['Moscow (−9 °C)', 'Saint Petersburg (−8 °C)', 'Vladivostok (−12 °C)', 'Cả ba nơi lạnh như nhau'], ans: 2, exp: 'Vì 12 > 9 > 8 nên −12 < −9 < −8. Nhiệt độ thấp nhất là −12 °C nên Vladivostok lạnh nhất!' },
        { q: 'Tập hợp B = {x ∈ ℤ | −2 < x ≤ 2} gồm những phần tử nào?', opts: ['{−2; −1; 0; 1; 2}', '{−1; 0; 1; 2}', '{−1; 1; 2}', '{−2; −1; 0; 1}'], ans: 1, exp: 'Vì −2 < x (không lấy −2) và x ≤ 2 (có lấy 2), nhớ lấy cả số 0 ⇒ B = {−1; 0; 1; 2}.' }
      ]
    },

    /* ===================== BÀI 14 ===================== */
    {
      num: 'Bài 14',
      name: 'Phép cộng và phép trừ số nguyên',
      pages: 'tr. 62–66',
      core: 'Cộng cùng dấu: cộng phần số, giữ dấu chung. Cộng khác dấu: lấy phần số lớn trừ phần số bé, giữ dấu số lớn. Trừ số nguyên: <strong>a − b = a + (−b)</strong>.',
      example: '(−4) + (−5) = −9; (−12) + 9 = −3; 5 − (−3) = 5 + 3 = 8.',
      hook: 'Mỗi số nguyên gồm <strong>phần dấu</strong> và <strong>phần số tự nhiên</strong>. Trên trục số, cộng số dương là bước <strong>sang phải</strong>, cộng số âm là bước <strong>sang trái</strong>; còn <strong>phép trừ luôn biến thành cộng với số đối</strong>!',
      whenUsed: 'Tìm số đối của số nguyên · Cộng hai số nguyên cùng dấu / khác dấu · Tính hợp lí tổng nhiều số bằng giao hoán & kết hợp · Tính hiệu và bài toán chênh lệch nhiệt độ / độ cao.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ minh họa cộng khác dấu (−5) + 8 = 3 trên trục số và công thức trừ bằng cộng số đối">' +
          '<text x="160" y="19" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--page-accent)">CỘNG KHÁC DẤU: (−5) + 8 = 3</text>' +
          '<line x1="20" y1="68" x2="296" y2="68" stroke="var(--muted)" stroke-width="2.2"/>' +
          '<polygon points="304,68 293,63 293,73" fill="var(--muted)"/>' +
          '<path d="M 60 61 Q 152 20 244 60" fill="none" stroke="var(--ok)" stroke-width="2.8" stroke-dasharray="5 3"/>' +
          '<polygon points="248,62 238,54 236,63" fill="var(--ok)"/>' +
          '<rect x="114" y="29" width="76" height="21" rx="6" fill="var(--surface-soft)" stroke="var(--ok)"/>' +
          '<text x="152" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ok)">Sang phải +8</text>' +
          '<circle cx="60" cy="68" r="5" fill="var(--active-beacon)"/>' +
          '<line x1="175" y1="60" x2="175" y2="76" stroke="var(--ink)" stroke-width="2.4"/>' +
          '<circle cx="244" cy="68" r="5.5" fill="var(--ok)"/>' +
          '<text x="60" y="88" text-anchor="middle" font-size="13" font-weight="800" fill="var(--active-beacon)">−5</text>' +
          '<text x="175" y="88" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">0</text>' +
          '<text x="244" y="88" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ok)">+3</text>' +
          '<rect x="14" y="102" width="144" height="44" rx="8" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="86" y="121" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">Cùng dấu âm</text>' +
          '<text x="86" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">(−3) + (−5) = −8</text>' +
          '<rect x="166" y="102" width="140" height="44" rx="8" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="236" y="121" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">Trừ = Cộng số đối</text>' +
          '<text x="236" y="138" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">a − b = a + (−b)</text>' +
        '</svg>',
      points: [
        { label: 'Cộng hai số nguyên cùng dấu', body: 'Cộng hai số nguyên dương như số tự nhiên. <strong>Cộng hai số nguyên âm:</strong> cộng hai phần số tự nhiên của chúng rồi đặt dấu <strong>"−"</strong> trước kết quả. Ví dụ: (−28) + (−37) = −(28 + 37) = <strong>−65</strong>.' },
        { label: 'Hai số đối nhau & Tổng bằng 0', body: 'Hai số có điểm biểu diễn cách đều gốc O (như 3 và −3) là <strong>hai số đối nhau</strong>. Số đối của a là <strong>−a</strong>; số đối của −a là <strong>−(−a) = a</strong>; số đối của 0 là 0. Tổng hai số đối nhau luôn bằng 0: <strong>a + (−a) = 0</strong>.' },
        { label: 'Cộng hai số khác dấu & Tính chất phép cộng', body: 'Tìm hiệu hai phần số tự nhiên (<strong>số lớn trừ số nhỏ</strong>) rồi đặt dấu của số có phần số lớn hơn. Ví dụ: (−12) + 9 = −(12 − 9) = −3. Phép cộng có tính <strong>giao hoán</strong> (a + b = b + a), <strong>kết hợp</strong> và <strong>a + 0 = a</strong>.' },
        { label: 'Quy tắc trừ hai số nguyên', body: 'Muốn trừ số nguyên a cho số nguyên b, ta cộng a với <strong>số đối của b</strong>: <strong>a − b = a + (−b)</strong>. Đặc biệt: trừ một số âm trở thành cộng số dương, ví dụ 5 − (−3) = 5 + 3 = 8.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Cộng, trừ hai số nguyên (Đủ 3 tình huống dấu)',
          problem: 'Tính: a) (−12) + (−48);  b) (−137) + 86;  c) 5 − (−3);  d) (−7) − 8.',
          hint: 'Nhận diện cùng dấu hay khác dấu; gặp phép trừ thì đổi ngay sang cộng số đối trước khi tính!',
          steps: [
            '<strong>Câu a (Cùng dấu âm):</strong> (−12) + (−48) = −(12 + 48) = <strong>−60</strong>.',
            '<strong>Câu b (Khác dấu, 137 > 86):</strong> (−137) + 86 = −(137 − 86) = <strong>−51</strong>.',
            '<strong>Câu c &amp; d (Đổi trừ → cộng số đối):</strong> 5 − (−3) = 5 + 3 = <strong>8</strong>; (−7) − 8 = (−7) + (−8) = −(7 + 8) = <strong>−15</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Tính hợp lí tổng nhiều số nguyên (Ghép cặp đẹp)',
          problem: 'Tính một cách hợp lí: A = 137 + (−40) + 2 020 + (−157).',
          hint: 'Quan sát chữ số tận cùng: 137 với −157 cho hiệu tròn −20; −40 với 2 020 cho hiệu tròn chục!',
          steps: [
            '<strong>Bước 1 (Giao hoán &amp; Kết hợp):</strong> A = [137 + (−157)] + [(−40) + 2 020].',
            '<strong>Bước 2 (Tính từng ngoặc):</strong> 137 + (−157) = −(157 − 137) = −20; (−40) + 2 020 = 2 020 − 40 = 1 980.',
            '<strong>Bước 3 (Cộng kết quả):</strong> A = (−20) + 1 980 = 1 980 − 20 = <strong>1 960</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Toán thực tế chênh lệch nhiệt độ / độ cao',
          problem: 'Nhiệt độ bên ngoài máy bay ở độ cao 10 000 m là −48 °C, còn khi hạ cánh ở sân bay là 27 °C. Hỏi hai nhiệt độ chênh lệch bao nhiêu độ C?',
          hint: 'Độ chênh lệch = Nhiệt độ cao hơn trừ đi nhiệt độ thấp hơn (nhớ có dấu âm của −48)!',
          steps: [
            '<strong>Bước 1 (Lập phép trừ):</strong> Độ chênh lệch nhiệt độ là: 27 − (−48).',
            '<strong>Bước 2 (Đổi trừ → cộng số đối):</strong> 27 − (−48) = 27 + 48 = <strong>75 (°C)</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Cộng hai số nguyên âm lại nghĩ "âm cộng âm ra dương"', wrong: 'Tính (−7) + (−2) = +9 (nhầm sang quy tắc nhân hai số âm!).', right: 'Cộng hai số âm là lùi thêm về chiều âm nên kết quả vẫn <strong>âm</strong>: (−7) + (−2) = −(7 + 2) = <strong>−9</strong>.' },
        { title: 'Bẫy 2: Quên đổi dấu khi trừ một số âm hoặc tính sai (−7) − 8', wrong: 'Viết 9 − (−2) = 7 hoặc (−7) − 8 = 1.', right: 'Luôn chuyển về cộng số đối: 9 − (−2) = 9 + 2 = <strong>11</strong>; (−7) − 8 = (−7) + (−8) = <strong>−15</strong>.' }
      ],
      quickCheck: [
        { q: 'Kết quả của phép tính (−15) + 9 là bao nhiêu?', opts: ['−24', '6', '−6', '24'], ans: 2, exp: 'Cộng hai số khác dấu: lấy 15 − 9 = 6, vì 15 > 9 nên lấy dấu âm của −15 ⇒ kết quả là −6.' },
        { q: 'Kết quả của phép trừ 12 − (−8) bằng:', opts: ['4', '−4', '−20', '20'], ans: 3, exp: 'Áp dụng a − b = a + (−b): 12 − (−8) = 12 + 8 = 20.' },
        { q: 'Một tàu ngầm đang ở độ cao −135 m, lặn sâu thêm 45 m nữa thì ở độ cao nào?', opts: ['−90 m', '−180 m', '90 m', '−170 m'], ans: 1, exp: 'Lặn sâu thêm 45 m tức là cộng thêm −45 m: (−135) + (−45) = −(135 + 45) = −180 m.' }
      ]
    },

    /* ===================== BÀI 15 ===================== */
    {
      num: 'Bài 15',
      name: 'Quy tắc dấu ngoặc',
      pages: 'tr. 67–68',
      core: 'Trước ngoặc dấu <strong>"+"</strong>: bỏ ngoặc giữ nguyên dấu bên trong. Trước ngoặc dấu <strong>"−"</strong>: bỏ ngoặc phải <strong>đổi dấu tất cả</strong> số hạng bên trong.',
      example: '232 − (581 + 132 − 331) = 232 − 581 − 132 + 331 = −150.',
      hook: 'Hãy coi dấu <strong>"+"</strong> trước ngoặc là <em>tấm kính trong suốt</em> (bỏ ngoặc mọi dấu giữ y nguyên), còn dấu <strong>"−"</strong> trước ngoặc là <em>công tắc đảo ngược</em> (bỏ ngoặc là "+" thành "−", "−" thành "+" cho <strong>mọi số hạng bên trong</strong>)!',
      whenUsed: 'Viết tổng đại số bỏ ngoặc đơn giản · Phá ngoặc tròn/vuông để triệt tiêu cặp số đối nhau · Đổi chỗ và đặt ngoặc nhóm số hạng · Tính giá trị biểu thức chứa chữ.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ so sánh quy tắc bỏ dấu ngoặc có dấu cộng và dấu trừ đằng trước">' +
          '<rect x="14" y="10" width="292" height="58" rx="10" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<text x="160" y="31" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">TRƯỚC NGOẶC DẤU "+" → GIỮ NGUYÊN DẤU</text>' +
          '<text x="160" y="55" text-anchor="middle" font-size="15.5" font-weight="800" fill="var(--ink)">a + (b − c) = a + b − c</text>' +
          '<rect x="14" y="80" width="292" height="66" rx="10" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="2"/>' +
          '<text x="160" y="101" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--active-beacon)">TRƯỚC NGOẶC DẤU "−" → ĐỔI TẤT CẢ DẤU</text>' +
          '<text x="160" y="123" text-anchor="middle" font-size="15.5" font-weight="800" fill="var(--ink)">a − (b − c) = a − b + c</text>' +
          '<text x="160" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--active-beacon)">(+b → −b  và  −c → +c · Đặt ngoặc sau "−" cũng đổi dấu!)</text>' +
        '</svg>',
      points: [
        { label: 'Bỏ dấu ngoặc đơn giản (Tổng đại số)', body: 'Thu gọn hai dấu đứng sát nhau: <strong>+(−a) = −a</strong>; <strong>−(+a) = −a</strong>; <strong>−(−a) = +a</strong>. Ví dụ: 3 − (+7) + (−4) − (−8) = <strong>3 − 7 − 4 + 8</strong>. Các dãy cộng trừ như vậy gọi chung là một tổng.' },
        { label: 'Bỏ ngoặc có dấu "+" đằng trước', body: 'Khi bỏ dấu ngoặc có dấu <strong>"+"</strong> đằng trước, ta <strong>giữ nguyên dấu</strong> của tất cả các số hạng bên trong ngoặc: <strong>a + (b − c + d) = a + b − c + d</strong>.' },
        { label: 'Bỏ ngoặc có dấu "−" đằng trước', body: 'Khi bỏ dấu ngoặc có dấu <strong>"−"</strong> đằng trước, ta phải <strong>đổi dấu TẤT CẢ</strong> số hạng trong ngoặc ("+" đổi thành "−", "−" đổi thành "+"): <strong>a − (b − c + d) = a − b + c − d</strong>.' },
        { label: 'Đổi chỗ & Đặt dấu ngoặc để nhóm số hạng', body: 'Được đổi vị trí tùy ý các số hạng <strong>kèm theo dấu đứng ngay trước nó</strong>: a − b − c = −b + a − c. Khi đặt ngoặc có dấu <strong>"−"</strong> trước ngoặc, cũng phải <strong>đổi dấu</strong> mọi số hạng cho vào ngoặc: <strong>a − b − c = a − (b + c)</strong>.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Bỏ dấu ngoặc rồi triệt tiêu cặp số đối nhau',
          problem: 'Bỏ dấu ngoặc rồi tính hợp lí: A = (72 − 1 956) − (−1 956 + 28).',
          hint: 'Ngoặc đầu không có dấu trước hiểu là dấu "+"; ngoặc sau có dấu "−" trước nên phải đổi dấu CẢ −1 956 lẫn +28!',
          steps: [
            '<strong>Bước 1 (Bỏ dấu ngoặc):</strong> A = 72 − 1 956 + 1 956 − 28.',
            '<strong>Bước 2 (Nhóm cặp đối nhau &amp; cặp đẹp):</strong> A = (72 − 28) + (−1 956 + 1 956).',
            '<strong>Bước 3 (Tính gọn):</strong> A = 44 + 0 = <strong>44</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Phá ngoặc có dấu "−" rồi nhóm số tròn trăm',
          problem: 'Tính một cách hợp lí: B = 232 − (581 + 132 − 331).',
          hint: 'Đổi dấu cả 3 số hạng trong ngoặc (+581 → −581, +132 → −132, −331 → +331), rồi ghép đuôi 32 với nhau và đuôi 81/31 với nhau!',
          steps: [
            '<strong>Bước 1 (Bỏ ngoặc có dấu "−"):</strong> B = 232 − 581 − 132 + 331.',
            '<strong>Bước 2 (Đổi chỗ kèm dấu &amp; nhóm):</strong> B = (232 − 132) + (−581 + 331).',
            '<strong>Bước 3 (Tính gọn):</strong> B = 100 + (−250) = <strong>−150</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Bỏ ngoặc tính giá trị biểu thức chứa chữ',
          problem: 'Tính giá trị của biểu thức M = (23 + x) − (56 − x) khi x = 7.',
          hint: 'Bỏ ngoặc trước (chú ý −x đổi thành +x!) rồi thay x = 7 để tránh nhầm dấu.',
          steps: [
            '<strong>Bước 1 (Bỏ dấu ngoặc):</strong> M = 23 + x − 56 + x.',
            '<strong>Bước 2 (Thay x = 7 &amp; nhóm):</strong> M = 23 + 7 − 56 + 7 = 30 + 7 − 56 = 37 − 56 = <strong>−19</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Chỉ đổi dấu số đầu tiên trong ngoặc, quên đổi dấu các số sau', wrong: 'Viết 125 − (115 − 99) = 125 − 115 − 99 = −89.', right: 'Dấu "−" trước ngoặc đổi dấu <strong>MỌI</strong> số hạng bên trong: 125 − (115 − 99) = 125 − 115 <strong>+ 99</strong> = 10 + 99 = <strong>109</strong>.' },
        { title: 'Bẫy 2: Quên đổi dấu khi gom số hạng vào ngoặc có dấu "−" phía trước', wrong: 'Viết 50 − 90 − 30 = 50 − (90 − 30) = −10.', right: 'Gom vào ngoặc có dấu "−" trước phải đổi −30 thành +30: 50 − 90 − 30 = 50 − (90 <strong>+ 30</strong>) = 50 − 120 = <strong>−70</strong>.' }
      ],
      quickCheck: [
        { q: 'Sau khi bỏ dấu ngoặc, biểu thức 28 + (19 − 28) − (32 − 57) trở thành:', opts: ['28 + 19 − 28 − 32 − 57', '28 + 19 − 28 − 32 + 57', '28 − 19 + 28 − 32 + 57', '28 + 19 + 28 − 32 + 57'], ans: 1, exp: 'Ngoặc đầu có dấu "+" giữ nguyên (+19 − 28); ngoặc sau có dấu "−" đổi dấu cả hai (−32 + 57) ⇒ 28 + 19 − 28 − 32 + 57.' },
        { q: 'Giá trị của biểu thức 125 − (115 − 99) bằng bao nhiêu?', opts: ['−89', '109', '111', '−109'], ans: 1, exp: 'Bỏ ngoặc có dấu "−" trước: 125 − (115 − 99) = 125 − 115 + 99 = 10 + 99 = 109.' },
        { q: 'Cách đặt dấu ngoặc nào sau đây ĐÚNG với biểu thức a − b − c?', opts: ['a − (b − c)', 'a − (b + c)', 'a + (b − c)', '−(a − b − c)'], ans: 1, exp: 'Khi đặt dấu ngoặc có dấu "−" đằng trước, ta đổi dấu −b thành +b và −c thành +c ⇒ a − b − c = a − (b + c).' }
      ]
    },

    /* ===================== BÀI 16 ===================== */
    {
      num: 'Bài 16',
      name: 'Phép nhân số nguyên',
      pages: 'tr. 70–72',
      core: 'Nhân hai số <strong>cùng dấu</strong> ra kết quả <strong>dương (+)</strong>; nhân hai số <strong>khác dấu</strong> ra kết quả <strong>âm (−)</strong>. Dùng tính chất giao hoán, kết hợp, phân phối để tính hợp lí.',
      example: '(−4)·(−25) = 100; (−3)·7 = −21; a·(b − c) = a·b − a·c.',
      hook: 'Phép nhân số nguyên chỉ gói gọn trong đúng 1 câu thần chú: <strong>"Cùng dấu ra DƯƠNG · Khác dấu ra ÂM"</strong> — chốt xong dấu rồi cứ nhân hai phần số tự nhiên như tiểu học!',
      whenUsed: 'Nhân hai số nguyên cùng dấu / khác dấu · Xác định nhanh dấu tích nhiều thừa số · Đặt thừa số chung tính hợp lí · Giải toán điểm số và chi tiêu lặp lại.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Bảng quy tắc dấu phép nhân số nguyên cùng dấu ra dương, khác dấu ra âm">' +
          '<text x="160" y="19" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--page-accent)">QUY TẮC DẤU PHÉP NHÂN SỐ NGUYÊN</text>' +
          '<rect x="16" y="28" width="138" height="40" rx="8" fill="var(--page-accent-soft)" stroke="var(--ok)" stroke-width="1.8"/>' +
          '<text x="85" y="47" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ok)">(+) · (+) = (+)</text>' +
          '<text x="85" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Cùng dấu → Dương</text>' +
          '<rect x="166" y="28" width="138" height="40" rx="8" fill="var(--page-accent-soft)" stroke="var(--ok)" stroke-width="1.8"/>' +
          '<text x="235" y="47" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ok)">(−) · (−) = (+)</text>' +
          '<text x="235" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Cùng dấu → Dương</text>' +
          '<rect x="16" y="76" width="138" height="40" rx="8" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.8"/>' +
          '<text x="85" y="95" text-anchor="middle" font-size="14" font-weight="800" fill="var(--active-beacon)">(+) · (−) = (−)</text>' +
          '<text x="85" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Khác dấu → Âm</text>' +
          '<rect x="166" y="76" width="138" height="40" rx="8" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.8"/>' +
          '<text x="235" y="95" text-anchor="middle" font-size="14" font-weight="800" fill="var(--active-beacon)">(−) · (+) = (−)</text>' +
          '<text x="235" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Khác dấu → Âm</text>' +
          '<rect x="16" y="124" width="288" height="24" rx="7" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="160" y="140" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">Số CHẴN thừa số âm → (+)  ·  Số LẺ thừa số âm → (−)</text>' +
        '</svg>',
      points: [
        { label: 'Nhân hai số nguyên khác dấu', body: 'Nhân hai phần số tự nhiên của chúng với nhau rồi đặt dấu <strong>"−"</strong> trước kết quả: <strong>m · (−n) = (−n) · m = −(m · n)</strong> (m, n ∈ ℕ*). Tích hai số khác dấu luôn là số nguyên âm.' },
        { label: 'Nhân hai số nguyên cùng dấu & Nhân với 0', body: 'Nhân hai số nguyên âm: nhân hai phần số tự nhiên với nhau, kết quả mang dấu <strong>dương</strong>: <strong>(−m) · (−n) = m · n</strong>. Mọi số nguyên nhân với 0 đều bằng 0: <strong>a · 0 = 0 · a = 0</strong>.' },
        { label: 'Dấu của tích nhiều thừa số (Mẹo đếm số âm)', body: 'Trong tích các số nguyên khác 0: nếu có <strong>số chẵn</strong> thừa số âm (2, 4, 6…) thì tích <strong>dương (+)</strong>; nếu có <strong>số lẻ</strong> thừa số âm (1, 3, 5…) thì tích <strong>âm (−)</strong>.' },
        { label: 'Tính chất của phép nhân số nguyên', body: 'Có đủ 3 tính chất: <strong>Giao hoán</strong> (a·b = b·a), <strong>Kết hợp</strong> (a·(b·c) = (a·b)·c), và <strong>Phân phối</strong> đối với phép cộng &amp; phép trừ: <strong>a·(b + c) = a·b + a·c</strong>; <strong>a·(b − c) = a·b − a·c</strong>.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Ghép cặp tròn trăm tính tích nhiều thừa số',
          problem: 'Tính hợp lí: P = (−25) · (−17) · 4.',
          hint: 'Tìm ngay cặp tích đẹp 25 · 4 = 100 rồi đếm số thừa số âm để chốt dấu!',
          steps: [
            '<strong>Bước 1 (Giao hoán &amp; Kết hợp):</strong> P = [(−25) · 4] · (−17).',
            '<strong>Bước 2 (Tính trong ngoặc):</strong> (−25) · 4 = −100 (khác dấu ra âm).',
            '<strong>Bước 3 (Nhân kết quả):</strong> P = (−100) · (−17) = 100 · 17 = <strong>1 700</strong> (cùng dấu âm ra dương).'
          ]
        },
        {
          type: 'Dạng 2 · Đặt thừa số chung (Đổi dấu khéo léo chuẩn bài thi)',
          problem: 'Tính một cách hợp lí: Q = (−8) · 72 + 8 · (−19) − (−8).',
          hint: 'Thấy 8 và −8 ở cả 3 số hạng! Quy tất cả về thừa số chung dương 8: (−8)·72 = 8·(−72) và −(−8) = +8 = 8·1.',
          steps: [
            '<strong>Bước 1 (Đổi về chung thừa số 8):</strong> Q = 8 · (−72) + 8 · (−19) + 8 · 1.',
            '<strong>Bước 2 (Đặt 8 làm thừa số chung):</strong> Q = 8 · [(−72) + (−19) + 1].',
            '<strong>Bước 3 (Tính trong ngoặc rồi nhân):</strong> (−72) + (−19) + 1 = (−91) + 1 = −90 ⇒ Q = 8 · (−90) = <strong>−720</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Toán thực tế dùng phép nhân số nguyên',
          problem: 'Bạn Cao ghi chi tiêu bằng số âm; cuối tháng có 3 lần ghi −15 000 đồng. Dùng phép nhân tính tổng số tiền bạn Cao đã chi.',
          hint: '3 lần lặp lại cùng mức −15 000 đồng ⇒ lấy 3 nhân với (−15 000).',
          steps: [
            '<strong>Bước 1 (Lập phép nhân):</strong> 3 · (−15 000) = −(3 · 15 000) = <strong>−45 000 (đồng)</strong>.',
            '<strong>Kết luận:</strong> Trong 3 lần đó, bạn Cao đã chi tất cả <strong>45 000 đồng</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm (−3) · (−7) = −21 (lẫn với phép cộng hai số âm)', wrong: 'Nghĩ hai số đều có dấu "−" nên nhân lại vẫn mang dấu "−": (−3)·(−7) = −21.', right: 'Cộng hai số âm ra âm: (−3) + (−7) = −10; còn <strong>nhân hai số âm ra DƯƠNG</strong>: (−3)·(−7) = <strong>21</strong>.' },
        { title: 'Bẫy 2: Quên hệ số 1 khi đặt thừa số chung ở số hạng đứng một mình', wrong: 'Viết 8 · (−19) + 8 = 8 · (−19 + 0) = −152.', right: 'Số 8 đứng riêng chính là <strong>8 · 1</strong> nên 8·(−19) + 8 = 8·(−19 + 1) = 8·(−18) = <strong>−144</strong>.' }
      ],
      quickCheck: [
        { q: 'Tích (−25) · (−4) · (−7) có giá trị bằng bao nhiêu?', opts: ['700', '−700', '−70', '70'], ans: 1, exp: 'Tích có 3 thừa số âm (số lẻ) nên kết quả mang dấu âm: −(25 · 4 · 7) = −(100 · 7) = −700.' },
        { q: 'Một tích gồm 4 thừa số âm và 3 thừa số dương sẽ mang dấu gì?', opts: ['Dấu âm (−)', 'Dấu dương (+)', 'Bằng 0', 'Chưa xác định được'], ans: 1, exp: 'Số thừa số âm là 4 (số chẵn) và không có thừa số nào bằng 0 ⇒ tích luôn mang dấu dương (+).' },
        { q: 'Tính nhanh giá trị của biểu thức 4 · (−39) − 4 · (−14):', opts: ['−212', '100', '−100', '212'], ans: 2, exp: 'Đặt thừa số chung 4: 4 · [(−39) − (−14)] = 4 · (−39 + 14) = 4 · (−25) = −100.' }
      ]
    },

    /* ===================== BÀI 17 ===================== */
    {
      num: 'Bài 17',
      name: 'Phép chia hết. Ước và bội của một số nguyên',
      pages: 'tr. 73–74',
      core: 'Quy tắc dấu phép chia giống hệt phép nhân (cùng dấu ra +, khác dấu ra −). Đặc biệt: <strong>Ước và bội trong ℤ gồm cả số dương lẫn số âm đối của nó!</strong>',
      example: '12 : (−3) = −4; (−12) : (−3) = 4; Ư(6) = {−6; −3; −2; −1; 1; 2; 3; 6}.',
      hook: 'Phép chia hết trong ℤ mượn trọn <strong>quy tắc dấu của phép nhân</strong>, và mở ra bí kíp vàng cho mọi bài tìm x ∈ ℤ: <strong>tìm xong ước/bội dương là lấy thêm ngay cặp số đối âm của chúng!</strong>',
      whenUsed: 'Tính thương phép chia hết số nguyên · Liệt kê đủ tập hợp Ư(a), ƯC(a, b) trong ℤ · Tìm bội của số nguyên theo điều kiện · Giải bài tìm x ∈ ℤ dạng (x − k) ∈ Ư(n).',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ dấu phép chia hết và tập ước đối xứng âm dương của 6 trong tập số nguyên Z">' +
          '<rect x="14" y="10" width="142" height="36" rx="8" fill="var(--page-accent-soft)" stroke="var(--ok)" stroke-width="1.6"/>' +
          '<text x="85" y="33" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ok)">Cùng dấu chia → (+)</text>' +
          '<rect x="164" y="10" width="142" height="36" rx="8" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.6"/>' +
          '<text x="235" y="33" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--active-beacon)">Khác dấu chia → (−)</text>' +
          '<rect x="14" y="56" width="292" height="90" rx="10" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.6"/>' +
          '<text x="160" y="76" text-anchor="middle" font-size="13" font-weight="800" fill="var(--page-accent)">TẬP ƯỚC CỦA 6 TRONG ℤ (ĐỦ CẢ ±)</text>' +
          '<rect x="26" y="86" width="122" height="32" rx="7" fill="var(--surface-soft)" stroke="var(--active-beacon)"/>' +
          '<text x="87" y="107" text-anchor="middle" font-size="13" font-weight="800" fill="var(--active-beacon)">−6; −3; −2; −1</text>' +
          '<text x="160" y="107" text-anchor="middle" font-size="15" font-weight="800" fill="var(--muted)">↔</text>' +
          '<rect x="172" y="86" width="122" height="32" rx="7" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="233" y="107" text-anchor="middle" font-size="13" font-weight="800" fill="var(--page-accent)">1; 2; 3; 6</text>' +
          '<text x="160" y="137" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Mỗi ước dương d đều có cặp đôi −d · Bội luôn có số 0!</text>' +
        '</svg>',
      points: [
        { label: 'Định nghĩa phép chia hết trong ℤ', body: 'Cho a, b ∈ ℤ với <strong>b ≠ 0</strong>. Nếu có số nguyên q sao cho <strong>a = b · q</strong> thì ta có phép chia hết <strong>a : b = q</strong> và nói a chia hết cho b, ký hiệu <strong>a ⋮ b</strong>. Khi đó <strong>a là bội của b</strong> và <strong>b là ước của a</strong>.' },
        { label: 'Quy tắc dấu của thương (Giống hệt phép nhân)', body: 'Chia hai số <strong>cùng dấu</strong> ra thương <strong>dương</strong>: (+) : (+) → (+); (−) : (−) → (+). Chia hai số <strong>khác dấu</strong> ra thương <strong>âm</strong>: (+) : (−) → (−); (−) : (+) → (−). Ví dụ: (−12) : (−3) = 4; 12 : (−3) = −4.' },
        { label: 'Tìm Ước & Ước chung trong ℤ (Đủ cả ±)', body: 'Nếu b là ước của a thì <strong>−b cũng là ước của a</strong>. Để tìm tất cả ước của a (hoặc −a), ta tìm các ước dương rồi lấy thêm <strong>số đối âm</strong> của chúng: Ư(4) = Ư(−4) = <strong>{1; −1; 2; −2; 4; −4}</strong>.' },
        { label: 'Tìm Bội của số nguyên trong ℤ', body: 'Nếu a là bội của b thì <strong>−a cũng là bội của b</strong>. Nhân b lần lượt với 0; ±1; ±2; ±3; … sẽ được tất cả bội của b. Ví dụ: B(7) = <strong>{0; 7; −7; 14; −14; 21; −21; …}</strong> (nhớ luôn có số 0!).' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Tính thương phép chia hết số nguyên',
          problem: 'Tính các thương: a) 297 : (−3);  b) (−396) : (−12);  c) (−600) : 15.',
          hint: 'Chốt dấu thương trước (cùng dấu +, khác dấu −), sau đó lấy hai phần số tự nhiên chia cho nhau!',
          steps: [
            '<strong>Câu a (Khác dấu → −):</strong> 297 : 3 = 99 ⇒ 297 : (−3) = <strong>−99</strong>.',
            '<strong>Câu b (Cùng dấu → +):</strong> 396 : 12 = 33 ⇒ (−396) : (−12) = <strong>33</strong>.',
            '<strong>Câu c (Khác dấu → −):</strong> 600 : 15 = 40 ⇒ (−600) : 15 = <strong>−40</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Tìm tập hợp Ước trong ℤ & Liệt kê Bội theo điều kiện',
          problem: 'a) Tìm tất cả các ước của −9.  b) Liệt kê tập hợp M = {x ∈ ℤ | x ⋮ 4 và −16 ≤ x < 20}.',
          hint: 'Ư(−9) giống hệt Ư(9) (đủ cả dương và âm); với tập M chú ý có lấy −16 (vì ≤), không lấy 20 (vì <), và nhớ lấy cả số 0!',
          steps: [
            '<strong>Câu a:</strong> Các ước dương của −9 là 1; 3; 9 ⇒ Tất cả các ước của −9 là: <strong>1; −1; 3; −3; 9; −9</strong> (6 ước).',
            '<strong>Câu b:</strong> Các bội của 4 từ −16 đến nhỏ hơn 20 gồm cả âm, 0 và dương: <strong>M = {−16; −12; −8; −4; 0; 4; 8; 12; 16}</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Tìm cặp ước thỏa mãn điều kiện tổng (Chuẩn bài tập SGK)',
          problem: 'Tìm hai ước của 15 có tổng bằng −4 (Bài 3.42 SGK).',
          hint: 'Liệt kê đủ 8 ước của 15 trong ℤ rồi kiểm tra từng cặp có tổng bằng −4 (coi chừng có nhiều hơn 1 cặp!).',
          steps: [
            '<strong>Bước 1 (Liệt kê đủ ước của 15):</strong> Ư(15) = {−15; −5; −3; −1; 1; 3; 5; 15}.',
            '<strong>Bước 2 (Tìm các cặp tổng bằng −4):</strong> Ta thấy <strong>1 + (−5) = −4</strong> và <strong>(−1) + (−3) = −4</strong>.',
            '<strong>Kết luận:</strong> Có hai cặp ước của 15 thỏa mãn là <strong>(1 và −5)</strong> hoặc <strong>(−1 và −3)</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Chỉ liệt kê ước dương, bỏ sót toàn bộ ước âm trong ℤ', wrong: 'Viết tập hợp ước của 6 trong ℤ là {1; 2; 3; 6} (thiếu mất nửa số ước).', right: 'Trong tập số nguyên ℤ, mỗi ước dương đều đi kèm số đối âm: Ư(6) = <strong>{−6; −3; −2; −1; 1; 2; 3; 6}</strong> (đủ 8 ước!).' },
        { title: 'Bẫy 2: Quên số 0 khi liệt kê bội hoặc nghĩ không có a ≠ b mà a ⋮ b và b ⋮ a', wrong: 'Liệt kê bội của 4 lớn hơn −8 và nhỏ hơn 8 là {−4; 4} (bỏ quên số 0).', right: 'Số 0 luôn là bội của mọi số nguyên khác 0 nên phải là <strong>{−4; 0; 4}</strong>; và mọi cặp số đối nhau khác 0 (như 5 và −5) đều thỏa mãn a ⋮ b và b ⋮ a!' }
      ],
      quickCheck: [
        { q: 'Thương của phép chia (−63) : 9 và (−24) : (−8) lần lượt là:', opts: ['7 và −3', '−7 và 3', '−7 và −3', '7 và 3'], ans: 1, exp: 'Khác dấu ra âm: (−63) : 9 = −7; cùng dấu ra dương: (−24) : (−8) = +3.' },
        { q: 'Trong tập hợp số nguyên ℤ, số −4 có tất cả bao nhiêu ước?', opts: ['3 ước', '4 ước', '6 ước', '8 ước'], ans: 2, exp: 'Các ước dương của −4 là 1; 2; 4 ⇒ lấy thêm số đối âm được đủ 6 ước: {−4; −2; −1; 1; 2; 4}.' },
        { q: 'Cho hai số nguyên khác nhau a, b (khác 0) sao cho vừa a ⋮ b vừa b ⋮ a. Khi đó a và b có quan hệ gì?', opts: ['a và b là hai số đối nhau (a = −b)', 'a gấp đôi b', 'Không tồn tại hai số như vậy', 'a và b đều bằng 1'], ans: 0, exp: 'Hai số nguyên khác nhau mà chia hết cho nhau chính là hai số đối nhau (ví dụ 5 ⋮ (−5) và (−5) ⋮ 5)! (Tranh luận SGK tr. 74).' }
      ]
    }
  ];
})();
