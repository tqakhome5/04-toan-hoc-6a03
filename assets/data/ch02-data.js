/**
 * assets/data/ch02-data.js — Dữ Liệu Ôn Nhanh 5 Phút Từng Bài (Chương II · 5/5 Bài SGK Toán 6 KNTT)
 * Chuẩn sgk-to-web v4.1: 100% kiến thức & quy ước SGK · 5 Sơ đồ SVG · 15 Dạng bài Phiếu tối · 10 Bẫy · 15 Câu Mini-Check
 */
(function () {
  'use strict';
  window.TOAN6_CHAPTER_LESSONS = window.TOAN6_CHAPTER_LESSONS || {};

  window.TOAN6_CHAPTER_LESSONS.ch02 = [
    /* ===================== BÀI 8 ===================== */
    {
      num: 'Bài 8',
      name: 'Quan hệ chia hết và tính chất',
      pages: 'tr. 29–33',
      core: 'Nếu a ⋮ b (b ≠ 0) thì b là <strong>ước</strong> của a, a là <strong>bội</strong> của b. Nếu mọi số hạng của tổng đều chia hết cho m thì tổng chia hết cho m.',
      example: '15 ⋮ 3 ⇒ 3 ∈ Ư(15), 15 ∈ B(3); (12 + 18) ⋮ 3.',
      hook: '<strong>Chia hết</strong> là phép chia không còn dư: nếu <strong>a ⋮ b</strong> thì b đóng vai <strong>ước</strong> (chia gọn được a), còn a đóng vai <strong>bội</strong> (gấp k lần b); và hễ mọi số hạng cùng chia hết cho m thì tổng hay hiệu cũng chia hết cho m.',
      whenUsed: 'Điền ký hiệu chia hết / không chia hết · Tìm tập hợp Ư(a), B(b) có điều kiện · Xét tính chia hết của tổng, hiệu, tích không cần tính kết quả · Tìm x để tổng/hiệu chia hết hoặc không chia hết.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ quan hệ ước bội từ 15 chia hết cho 3 và tính chất chia hết của tổng">' +
          '<rect x="112" y="8" width="96" height="30" rx="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<text x="160" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="var(--page-accent)">15 ⋮ 3</text>' +
          '<line x1="132" y1="38" x2="82" y2="56" stroke="var(--page-accent)" stroke-width="1.8"/>' +
          '<line x1="188" y1="38" x2="238" y2="56" stroke="var(--ok)" stroke-width="1.8"/>' +
          '<rect x="14" y="56" width="136" height="32" rx="8" fill="var(--surface-soft)" stroke="var(--page-accent)"/>' +
          '<text x="82" y="77" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ink)">3 là Ước của 15</text>' +
          '<rect x="170" y="56" width="136" height="32" rx="8" fill="var(--surface-soft)" stroke="var(--ok)"/>' +
          '<text x="238" y="77" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ink)">15 là Bội của 3</text>' +
          '<line x1="16" y1="99" x2="304" y2="99" stroke="var(--border)" stroke-dasharray="4 4"/>' +
          '<rect x="14" y="109" width="140" height="38" rx="8" fill="var(--surface-soft)" stroke="var(--ok)" stroke-width="1.6"/>' +
          '<text x="84" y="125" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--muted)">a ⋮ m và b ⋮ m</text>' +
          '<text x="84" y="141" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ok)">⇒ (a ± b) ⋮ m</text>' +
          '<rect x="166" y="109" width="140" height="38" rx="8" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.6"/>' +
          '<text x="236" y="125" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--muted)">a ⋮ m · b không ⋮ m</text>' +
          '<text x="236" y="141" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--active-beacon)">⇒ (a ± b) không ⋮ m</text>' +
        '</svg>',
      points: [
        { label: 'Quan hệ chia hết & Tính chia hết của tích', body: 'Cho a, b ∈ ℕ (b ≠ 0). Nếu có số tự nhiên k sao cho <strong>a = k · b</strong> thì a chia hết cho b, ký hiệu <strong>a ⋮ b</strong>; ngược lại a không chia hết cho b (ký hiệu dấu ⋮ gạch chéo). Trong một tích, chỉ cần <strong>1 thừa số chia hết cho m</strong> thì cả tích chia hết cho m.' },
        { label: 'Ước, Bội & Cách tìm Ư(a), B(b)', body: 'Nếu a ⋮ b thì <strong>b là ước của a</strong> (ký hiệu tập hợp <strong>Ư(a)</strong>) và <strong>a là bội của b</strong> (ký hiệu tập hợp <strong>B(b)</strong>). Tìm Ư(a) bằng cách chia a lần lượt cho 1 đến a (hữu hạn); tìm B(b) (b ≠ 0) bằng cách nhân b lần lượt với <strong>0; 1; 2; 3; …</strong> (vô hạn, luôn có số 0).' },
        { label: 'Tính chất 1 (Tất cả số hạng cùng chia hết)', body: 'Nếu mọi số hạng của một tổng đều chia hết cho cùng một số m thì tổng chia hết cho m: <strong>a ⋮ m, b ⋮ m ⇒ (a + b) ⋮ m</strong> (tương tự với tổng 3 số hạng). Tính chất 1 cũng đúng với <strong>một hiệu</strong>: (a − b) ⋮ m (với a ≥ b).' },
        { label: 'Tính chất 2 (Đúng 1 số hạng không chia hết)', body: 'Nếu có <strong>đúng một số hạng</strong> không chia hết cho m và tất cả các số hạng còn lại đều chia hết cho m thì tổng (hoặc hiệu) <strong>không chia hết cho m</strong>. Nếu có từ 2 số hạng trở lên không chia hết cho m thì KHÔNG vội áp dụng Tính chất 2!' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Tìm ước và bội theo điều kiện (Bài 2.3 SGK)',
          problem: 'Tìm các số tự nhiên x, y sao cho: a) x ∈ B(7) và x < 40; b) y ∈ Ư(30) và y > 5.',
          hint: 'Tìm B(7) bằng cách nhân 7 với 0; 1; 2; … Tìm Ư(30) bằng cách chia 30 từ 1 đến 30 theo cặp ước.',
          steps: [
            '<strong>Câu a:</strong> Nhân 7 với 0; 1; 2; 3; 4; 5; 6… ta được B(7) = {0; 7; 14; 21; 28; 35; 42; …}.',
            'Vì x < 40 nên <strong>x ∈ {0; 7; 14; 21; 28; 35}</strong>.',
            '<strong>Câu b:</strong> Chia 30 theo cặp (30 = 1·30 = 2·15 = 3·10 = 5·6) ⇒ Ư(30) = {1; 2; 3; 5; 6; 10; 15; 30}.',
            'Vì y > 5 nên <strong>y ∈ {6; 10; 15; 30}</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Không tính kết quả, xét tính chia hết của tổng, hiệu, tích',
          problem: 'Không thực hiện phép tính, cho biết: a) 48 + 12 − 36 có chia hết cho 6 không? b) 219 · 7 + 8 có chia hết cho 7 không?',
          hint: 'Kiểm tra từng số hạng xem có chia hết cho số chia không, rồi gọi tên Tính chất 1 hoặc Tính chất 2.',
          steps: [
            '<strong>Câu a:</strong> Vì 48 ⋮ 6, 12 ⋮ 6 và 36 ⋮ 6 nên theo Tính chất 1 ta có <strong>(48 + 12 − 36) ⋮ 6</strong>.',
            '<strong>Câu b:</strong> Vì tích 219 · 7 có thừa số 7 chia hết cho 7 nên (219 · 7) ⋮ 7; còn 8 không chia hết cho 7.',
            'Theo Tính chất 2, tổng <strong>(219 · 7 + 8) không chia hết cho 7</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Tìm x thuộc tập cho trước để tổng/hiệu chia hết (Vận dụng SGK)',
          problem: 'Cho tập A = {22; 24; 35; 48}. Tìm x ∈ A sao cho: a) (56 − x) chia hết cho 8; b) (60 + x) không chia hết cho 6.',
          hint: 'Kiểm tra số đã biết (56 và 60) đã chia hết chưa, rồi suy ra điều kiện của x.',
          steps: [
            '<strong>Câu a:</strong> Vì 56 ⋮ 8 nên để (56 − x) ⋮ 8 thì <strong>x phải chia hết cho 8</strong>. Trong tập A có 24 ⋮ 8 và 48 ⋮ 8 ⇒ <strong>x ∈ {24; 48}</strong>.',
            '<strong>Câu b:</strong> Vì 60 ⋮ 6 nên để (60 + x) không chia hết cho 6 thì <strong>x phải không chia hết cho 6</strong>.',
            'Trong tập A, loại 24 và 48 (cùng ⋮ 6) ⇒ <strong>x ∈ {22; 35}</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm vai trò Ước – Bội hoặc bỏ quên số 0 trong B(b)', wrong: 'Thấy 15 ⋮ 3 lại viết 15 là ước của 3, hoặc liệt kê B(6) = {6; 12; 18; …} (thiếu số 0).', right: 'Số chia là Ước (3 ∈ Ư(15)), số bị chia là Bội (15 ∈ B(3)). Số 0 chia hết cho mọi số khác 0 nên B(6) luôn bắt đầu từ 0: {0; 6; 12; 18; …}.' },
        { title: 'Bẫy 2: Vội kết luận khi có 2 số hạng không chia hết', wrong: 'Thấy 7 không chia hết cho 4 và 9 không chia hết cho 4 liền kết luận (7 + 9) không chia hết cho 4.', right: 'Tính chất 2 chỉ dùng khi có ĐÚNG 1 số hạng không chia hết. Ở đây 7 + 9 = 16 vẫn chia hết cho 4!' }
      ],
      quickCheck: [
        { q: 'Tập hợp tất cả các ước của 20 là:', opts: ['{1; 2; 4; 5; 10}', '{1; 2; 4; 5; 10; 20}', '{0; 1; 2; 4; 5; 10; 20}', '{2; 4; 5; 10; 20}'], ans: 1, exp: '20 = 1·20 = 2·10 = 4·5 nên Ư(20) = {1; 2; 4; 5; 10; 20}. Chú ý: số 0 không bao giờ là ước của một số khác 0.' },
        { q: 'Không thực hiện phép tính, biểu thức nào sau đây chia hết cho 5?', opts: ['15 + 45 + 2 019', '20 + 90 + 2 025', '5 · 17 + 12', '45 − 7'], ans: 1, exp: '20 ⋮ 5, 90 ⋮ 5 và 2 025 ⋮ 5 nên tổng 20 + 90 + 2 025 chia hết cho 5 theo Tính chất 1.' },
        { q: 'Hai số 7 và 9 đều không chia hết cho 4. Tổng (7 + 9) có chia hết cho 4 không?', opts: ['Không, vì cả hai số hạng đều không chia hết cho 4', 'Không, vì 7 và 9 đều là số lẻ', 'Có, vì 7 + 9 = 16 chia hết cho 4', 'Không xác định được'], ans: 2, exp: '7 chia 4 dư 3 và 9 chia 4 dư 1, cộng phần dư 3 + 1 = 4 ⋮ 4 nên 7 + 9 = 16 ⋮ 4.' }
      ]
    },

    /* ===================== BÀI 9 ===================== */
    {
      num: 'Bài 9',
      name: 'Dấu hiệu chia hết',
      pages: 'tr. 34–37',
      core: 'Chia hết cho <strong>2</strong>: tận cùng 0, 2, 4, 6, 8. Chia hết cho <strong>5</strong>: tận cùng 0 hoặc 5. Chia hết cho <strong>9 / 3</strong>: tổng các chữ số chia hết cho 9 / 3.',
      example: '2 340 tận cùng 0 (⋮ 2, 5) và tổng chữ số 2 + 3 + 4 + 0 = 9 (⋮ 3, 9).',
      hook: 'Để nhận biết chia hết trong 2 giây: bộ đôi <strong>2 và 5</strong> chỉ cần liếc <strong>chữ số tận cùng</strong> (vì 10 ⋮ 2 và 5); bộ đôi <strong>9 và 3</strong> chỉ cần cộng <strong>tổng các chữ số</strong> (vì phần còn lại luôn chia hết cho 9).',
      whenUsed: 'Kiểm tra nhanh chia hết cho 2, 5, 3, 9 · Xét chia hết của tổng/hiệu không cần tính · Tìm chữ số * thỏa mãn 1 hoặc nhiều dấu hiệu · Ghép số có 3 chữ số khác nhau theo điều kiện chia hết.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ hai nhóm dấu hiệu chia hết: nhóm tận cùng 2 và 5, nhóm tổng chữ số 3 và 9">' +
          '<rect x="10" y="10" width="144" height="135" rx="11" fill="var(--surface-soft)" stroke="var(--page-accent)" stroke-width="1.8"/>' +
          '<text x="82" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">NHÌN TẬN CÙNG</text>' +
          '<rect x="20" y="40" width="124" height="28" rx="7" fill="var(--page-accent-soft)"/>' +
          '<text x="82" y="59" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">⋮ 2 → 0, 2, 4, 6, 8</text>' +
          '<rect x="20" y="75" width="124" height="28" rx="7" fill="var(--page-accent-soft)"/>' +
          '<text x="82" y="94" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">⋮ 5 → 0 hoặc 5</text>' +
          '<rect x="20" y="110" width="124" height="26" rx="7" fill="var(--surface-soft)" stroke="var(--ok)" stroke-width="1.5"/>' +
          '<text x="82" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ok)">⋮ cả 2 &amp; 5 → đuôi 0</text>' +
          '<rect x="166" y="10" width="144" height="135" rx="11" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.8"/>' +
          '<text x="238" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--active-beacon)">TỔNG CHỮ SỐ</text>' +
          '<rect x="176" y="40" width="124" height="28" rx="7" fill="var(--page-accent-soft)"/>' +
          '<text x="238" y="59" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">⋮ 3 → Tổng ⋮ 3</text>' +
          '<rect x="176" y="75" width="124" height="28" rx="7" fill="var(--page-accent-soft)"/>' +
          '<text x="238" y="94" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">⋮ 9 → Tổng ⋮ 9</text>' +
          '<rect x="176" y="110" width="124" height="26" rx="7" fill="var(--surface-soft)" stroke="var(--active-beacon)" stroke-width="1.5"/>' +
          '<text x="238" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">⋮ 9 ⇒ luôn ⋮ 3</text>' +
        '</svg>',
      points: [
        { label: 'Dấu hiệu chia hết cho 2 và cho 5', body: 'Các số có chữ số tận cùng là <strong>0; 2; 4; 6; 8</strong> (chữ số chẵn) thì <strong>chia hết cho 2</strong> và chỉ những số đó mới chia hết cho 2. Các số có chữ số tận cùng là <strong>0 hoặc 5</strong> thì <strong>chia hết cho 5</strong>. Do đó số chia hết cho cả 2 và 5 có tận cùng là <strong>0</strong>.' },
        { label: 'Dấu hiệu chia hết cho 9 và cho 3', body: 'Các số có <strong>tổng các chữ số chia hết cho 9</strong> thì chia hết cho 9 (và chỉ những số đó). Các số có <strong>tổng các chữ số chia hết cho 3</strong> thì chia hết cho 3. Đặc biệt: mọi số chia hết cho 9 đều chia hết cho 3, nhưng chiều ngược lại KHÔNG luôn đúng.' },
        { label: 'Bản chất gốc (Em có biết SGK)', body: 'Mọi số tự nhiên luôn tách được thành <strong>tổng các chữ số + một số chia hết cho 9</strong>. Ví dụ: 234 = 2·(99 + 1) + 3·(9 + 1) + 4 = <strong>(2 + 3 + 4)</strong> + (2·99 + 3·9). Vì phần sau luôn ⋮ 9 và ⋮ 3 nên tính chia hết chỉ phụ thuộc tổng các chữ số!' },
        { label: 'Thứ tự vàng khi giải bài tìm chữ số *', body: 'Khi đề cho nhiều điều kiện cùng lúc (ví dụ vừa ⋮ 5, vừa ⋮ 9, không ⋮ 2): <strong>luôn chốt điều kiện chữ số tận cùng (⋮ 2, ⋮ 5) trước</strong> để khoanh gọn 1–2 trường hợp, sau đó mới thay vào tính <strong>tổng các chữ số (⋮ 3, ⋮ 9)</strong>.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Tìm chữ số * theo dấu hiệu chia hết cho 3 (Luyện tập 3 SGK)',
          problem: 'Thay dấu * bởi một chữ số để số <span style="text-decoration: overline;">12*5</span> chia hết cho 3.',
          hint: 'Tính tổng các chữ số đã biết trước, rồi thử * trong tập {0; 1; 2; …; 9} để tổng chia hết cho 3.',
          steps: [
            '<strong>Bước 1:</strong> Tổng các chữ số của <span style="text-decoration: overline;">12*5</span> là 1 + 2 + * + 5 = <strong>8 + *</strong>.',
            '<strong>Bước 2:</strong> Vì * ∈ {0; 1; 2; …; 9} nên 8 ≤ 8 + * ≤ 17. Để (8 + *) ⋮ 3 thì 8 + * ∈ {9; 12; 15}.',
            '<strong>Kết luận:</strong> <strong>* ∈ {1; 4; 7}</strong> (ta được 3 số: 1 215; 1 245; 1 275).'
          ]
        },
        {
          type: 'Dạng 2 · Tìm chữ số kết hợp nhiều dấu hiệu cùng lúc',
          problem: 'Tìm các chữ số a, b để số <span style="text-decoration: overline;">2a5b</span> chia hết cho cả 5 và 9 nhưng KHÔNG chia hết cho 2.',
          hint: 'Chốt chữ số tận cùng b từ điều kiện ⋮ 5 và không ⋮ 2 trước, rồi mới tìm a theo điều kiện ⋮ 9!',
          steps: [
            '<strong>Bước 1 (Chốt b):</strong> Để số chia hết cho 5 thì b ∈ {0; 5}. Vì số KHÔNG chia hết cho 2 nên b phải là chữ số lẻ ⇒ <strong>b = 5</strong>.',
            '<strong>Bước 2 (Tìm a):</strong> Số trở thành <span style="text-decoration: overline;">2a55</span>, có tổng các chữ số là 2 + a + 5 + 5 = <strong>12 + a</strong>.',
            '<strong>Bước 3:</strong> Vì a ∈ {0; 1; …; 9} nên 12 ≤ 12 + a ≤ 21. Để (12 + a) ⋮ 9 thì 12 + a = 18 ⇒ <strong>a = 6</strong>.',
            '<strong>Kết luận:</strong> Số cần tìm là <strong>2 655</strong> (kiểm lại: tận cùng 5 lẻ, tổng 2 + 6 + 5 + 5 = 18 ⋮ 9 ✓).'
          ]
        },
        {
          type: 'Dạng 3 · Ghép các số có 3 chữ số khác nhau chia hết cho 3 (Bài 2.16 SGK)',
          problem: 'Từ bốn chữ số 5; 0; 4; 2, viết tất cả các số tự nhiên có 3 chữ số khác nhau và chia hết cho 3.',
          hint: 'Chọn bộ 3 chữ số có tổng chia hết cho 3 trước, sau đó sắp xếp thành số (nhớ chữ số hàng trăm khác 0!).',
          steps: [
            '<strong>Bước 1 (Chọn bộ 3 chữ số):</strong> Thử tổng các bộ 3 từ {5; 0; 4; 2}, chỉ có hai bộ có tổng chia hết cho 3: <strong>{0; 2; 4}</strong> (tổng 6 ⋮ 3) và <strong>{0; 4; 5}</strong> (tổng 9 ⋮ 3).',
            '<strong>Bước 2 (Ghép số, hàng trăm ≠ 0):</strong> Từ {0; 2; 4} ghép được <strong>204; 240; 402; 420</strong>.',
            'Từ {0; 4; 5} ghép được <strong>405; 450; 504; 540</strong>. Tổng cộng có <strong>8 số</strong> thỏa mãn.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm dấu hiệu chia hết cho 3, 9 là nhìn chữ số tận cùng', wrong: 'Thấy 13 tận cùng là 3 hoặc 19 tận cùng là 9 nên cho rằng 13 ⋮ 3 và 19 ⋮ 9.', right: 'Chỉ có 2 và 5 mới xét chữ số tận cùng! Với 3 và 9 PHẢI cộng tổng các chữ số: 1 + 3 = 4 (không ⋮ 3), 1 + 9 = 10 (không ⋮ 9).' },
        { title: 'Bẫy 2: Suy ngược "⋮ 3 ⇒ ⋮ 9" hoặc bỏ sót nghiệm * = 0', wrong: 'Thấy 123 ⋮ 3 liền ghi 123 ⋮ 9; hoặc giải 345* ⋮ 3 lại chỉ lấy * ∈ {3; 6; 9} mà quên * = 0.', right: 'Chia hết cho 9 luôn suy ra chia hết cho 3, nhưng ngược lại thì KHÔNG (123 có tổng 6 ⋮ 3 nhưng không ⋮ 9). Khi * không đứng đầu, nhớ kiểm tra cả * = 0!' }
      ],
      quickCheck: [
        { q: 'Số nào dưới đây chia hết cho cả 2, 3, 5 và 9?', opts: ['2 025', '2 020', '450', '1 230'], ans: 2, exp: '450 tận cùng là 0 (chia hết cho cả 2 và 5) và có tổng các chữ số 4 + 5 + 0 = 9 (chia hết cho cả 3 và 9).' },
        { q: 'Có bao nhiêu chữ số * để số 345* chia hết cho 3?', opts: ['1 chữ số', '2 chữ số', '3 chữ số', '4 chữ số'], ans: 3, exp: 'Tổng chữ số 3 + 4 + 5 + * = 12 + *. Để (12 + *) ⋮ 3 thì * ∈ {0; 3; 6; 9} ⇒ có đúng 4 chữ số (đừng quên * = 0!).' },
        { q: 'Khẳng định nào sau đây là SAI?', opts: ['Mọi số chia hết cho 9 đều chia hết cho 3', 'Số chia hết cho cả 2 và 5 có chữ số tận cùng là 0', 'Mọi số chia hết cho 3 đều chia hết cho 9', 'Hiệu 1 968 − 1 930 chia hết cho 2'], ans: 2, exp: 'Mọi số chia hết cho 3 chưa chắc chia hết cho 9 (ví dụ 12 ⋮ 3 nhưng 12 không chia hết cho 9).' }
      ]
    },

    /* ===================== BÀI 10 ===================== */
    {
      num: 'Bài 10',
      name: 'Số nguyên tố',
      pages: 'tr. 38–42',
      core: '<strong>Số nguyên tố</strong> (> 1) chỉ có đúng 2 ước là 1 và chính nó; <strong>hợp số</strong> (> 1) có nhiều hơn 2 ước. Mọi số tự nhiên > 1 đều phân tích duy nhất ra thừa số nguyên tố.',
      example: '24 = 2³ · 3; các số nguyên tố nhỏ hơn 20: 2; 3; 5; 7; 11; 13; 17; 19.',
      hook: 'Hãy xem <strong>số nguyên tố</strong> như các "viên gạch Lego nguyên bản" không thể bẻ nhỏ hơn nữa, còn mọi <strong>hợp số</strong> đều ghép từ chúng — dù phân tích bằng <strong>sơ đồ cây</strong> hay <strong>sơ đồ cột</strong> cũng cho đúng một công thức duy nhất!',
      whenUsed: 'Phân loại số nguyên tố và hợp số · Dùng dấu hiệu chia hết chứng minh một số là hợp số · Phân tích một số ra thừa số nguyên tố (sơ đồ cây / cột) · Liệt kê ước nguyên tố · Đưa biểu thức lũy thừa về dạng TSNT.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="So sánh sơ đồ cây và sơ đồ cột cùng phân tích số 24 ra thừa số nguyên tố">' +
          '<text x="84" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">SƠ ĐỒ CÂY</text>' +
          '<rect x="66" y="24" width="36" height="22" rx="6" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="84" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">24</text>' +
          '<line x1="76" y1="46" x2="50" y2="62" stroke="var(--border)" stroke-width="1.6"/>' +
          '<line x1="92" y1="46" x2="118" y2="62" stroke="var(--border)" stroke-width="1.6"/>' +
          '<rect x="36" y="62" width="28" height="22" rx="6" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="50" y="78" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">4</text>' +
          '<rect x="104" y="62" width="28" height="22" rx="6" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="118" y="78" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">6</text>' +
          '<line x1="45" y1="84" x2="30" y2="98" stroke="var(--page-accent)" stroke-width="1.4"/>' +
          '<line x1="55" y1="84" x2="68" y2="98" stroke="var(--page-accent)" stroke-width="1.4"/>' +
          '<line x1="113" y1="84" x2="100" y2="98" stroke="var(--page-accent)" stroke-width="1.4"/>' +
          '<line x1="123" y1="84" x2="138" y2="98" stroke="var(--page-accent)" stroke-width="1.4"/>' +
          '<circle cx="30" cy="108" r="11" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/><text x="30" y="112" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">2</text>' +
          '<circle cx="68" cy="108" r="11" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/><text x="68" y="112" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">2</text>' +
          '<circle cx="100" cy="108" r="11" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/><text x="100" y="112" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">2</text>' +
          '<circle cx="138" cy="108" r="11" fill="var(--page-accent-soft)" stroke="var(--ok)"/><text x="138" y="112" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ok)">3</text>' +
          '<line x1="168" y1="14" x2="168" y2="120" stroke="var(--border)" stroke-dasharray="4 4"/>' +
          '<text x="242" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ok)">SƠ ĐỒ CỘT</text>' +
          '<line x1="242" y1="26" x2="242" y2="118" stroke="var(--ink)" stroke-width="1.8"/>' +
          '<text x="232" y="40" text-anchor="end" font-size="13" font-weight="700" fill="var(--ink)">24</text><text x="252" y="40" font-size="13" font-weight="800" fill="var(--page-accent)">2</text>' +
          '<text x="232" y="59" text-anchor="end" font-size="13" font-weight="700" fill="var(--ink)">12</text><text x="252" y="59" font-size="13" font-weight="800" fill="var(--page-accent)">2</text>' +
          '<text x="232" y="78" text-anchor="end" font-size="13" font-weight="700" fill="var(--ink)">6</text><text x="252" y="78" font-size="13" font-weight="800" fill="var(--page-accent)">2</text>' +
          '<text x="232" y="97" text-anchor="end" font-size="13" font-weight="700" fill="var(--ink)">3</text><text x="252" y="97" font-size="13" font-weight="800" fill="var(--ok)">3</text>' +
          '<text x="232" y="116" text-anchor="end" font-size="13" font-weight="700" fill="var(--muted)">1</text>' +
          '<rect x="34" y="127" width="252" height="23" rx="7" fill="var(--surface-soft)" stroke="var(--active-beacon)"/>' +
          '<text x="160" y="143" text-anchor="middle" font-size="13" font-weight="800" fill="var(--active-beacon)">Kết quả duy nhất: 24 = 2³ · 3</text>' +
        '</svg>',
      points: [
        { label: 'Số nguyên tố, Hợp số & Hai số đặc biệt 0, 1', body: '<strong>Số nguyên tố</strong> là số tự nhiên lớn hơn 1, chỉ có 2 ước là 1 và chính nó. <strong>Hợp số</strong> là số tự nhiên lớn hơn 1, có nhiều hơn 2 ước. <strong>ĐẶC BIỆT:</strong> Số <strong>0</strong> và số <strong>1</strong> không là số nguyên tố, cũng không là hợp số. Số <strong>2</strong> là số nguyên tố nhỏ nhất và là số nguyên tố chẵn duy nhất.' },
        { label: '10 Số nguyên tố đầu tiên & Mẹo kiểm tra hợp số', body: 'Nên thuộc ngay dãy số nguyên tố nhỏ hơn 30 (từ Sàng Eratosthenes): <strong>2; 3; 5; 7; 11; 13; 17; 19; 23; 29</strong>. Để khẳng định một số lớn là hợp số, dùng dấu hiệu chia hết chỉ ra <strong>1 ước khác 1 và chính nó</strong> (ví dụ 1 975 tận cùng 5 ⇒ ⋮ 5 ⇒ hợp số).' },
        { label: 'Phân tích ra thừa số nguyên tố (Sơ đồ cây & Cột)', body: 'Mọi hợp số đều phân tích được thành tích các thừa số nguyên tố (quy ước: dạng phân tích của một số nguyên tố là chính nó, ví dụ 7 = 7). <strong>Sơ đồ cột</strong> rất tiện cho phiếu tối: chia liên tiếp cho ước nguyên tố nhỏ nhất (2 → 3 → 5 → 7…) đến khi thương bằng 1.' },
        { label: 'Quy tắc viết chuẩn & Tính duy nhất', body: 'Dù dùng sơ đồ cây hay sơ đồ cột, khi xếp các thừa số nguyên tố theo thứ tự <strong>từ bé đến lớn</strong> và viết thừa số lặp bằng <strong>lũy thừa</strong> (ví dụ 24 = 2³ · 3), ta luôn nhận được <strong>duy nhất một kết quả</strong>. Luôn kiểm tra lại: mọi cơ số trong kết quả PHẢI là số nguyên tố!' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân tích ra thừa số nguyên tố theo sơ đồ cột (Luyện tập 3 SGK)',
          problem: 'Phân tích các số 36 và 105 ra thừa số nguyên tố theo sơ đồ cột, rồi chỉ ra các ước nguyên tố của mỗi số.',
          hint: 'Chia lần lượt cho các số nguyên tố từ bé đến lớn: 2, 3, 5, 7… cho đến khi còn thương bằng 1.',
          steps: [
            '<strong>Số 36:</strong> 36 : 2 = 18; 18 : 2 = 9; 9 : 3 = 3; 3 : 3 = 1 ⇒ <strong>36 = 2² · 3²</strong>. Các ước nguyên tố của 36 là 2 và 3.',
            '<strong>Số 105:</strong> 105 không ⋮ 2; tổng chữ số 1 + 0 + 5 = 6 ⋮ 3 nên 105 : 3 = 35; 35 : 5 = 7; 7 : 7 = 1.',
            '<strong>Kết luận:</strong> <strong>105 = 3 · 5 · 7</strong>. Các ước nguyên tố của 105 là 3; 5 và 7.'
          ]
        },
        {
          type: 'Dạng 2 · Sửa lỗi phân tích & Phân tích biểu thức lũy thừa (Bài 2.18 & 2.21 SGK)',
          problem: 'a) Nam phân tích 120 = 2 · 3 · 4 · 5 và 102 = 2 · 51. Kết quả đúng hay sai? Sửa lại. b) Phân tích A = 4⁴ · 9⁵ ra thừa số nguyên tố.',
          hint: 'Kiểm tra từng thừa số xem đã là số nguyên tố chưa; nếu còn là hợp số (4, 9, 51…) phải tách tiếp!',
          steps: [
            '<strong>Câu a:</strong> Cả hai đều <strong>sai</strong> vì 4 và 51 là hợp số (4 = 2² và 51 = 3 · 17).',
            '<strong>Sửa đúng:</strong> <strong>120 = 2³ · 3 · 5</strong> và <strong>102 = 2 · 3 · 17</strong>.',
            '<strong>Câu b:</strong> Vì 4 = 2² nên 4⁴ = 2² · 2² · 2² · 2² = 2⁸; vì 9 = 3² nên 9⁵ = 3² · 3² · 3² · 3² · 3² = 3¹⁰.',
            '<strong>Kết luận:</strong> <strong>A = 2⁸ · 3¹⁰</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Kiểm tra số nguyên tố hay hợp số bằng dấu hiệu chia hết',
          problem: 'Giải thích vì sao 2 013 và 125 là hợp số, còn 23 là số nguyên tố.',
          hint: 'Chỉ cần tìm ra một ước khác 1 và chính nó bằng dấu hiệu chia hết cho 2, 3, 5, 9.',
          steps: [
            '<strong>Số 2 013:</strong> Có tổng các chữ số 2 + 0 + 1 + 3 = 6 ⋮ 3 nên ngoài 1 và 2 013 còn có ước là 3 ⇒ <strong>hợp số</strong>.',
            '<strong>Số 125:</strong> Có tận cùng là 5 nên chia hết cho 5 ⇒ ngoài 1 và 125 còn có ước là 5 ⇒ <strong>hợp số</strong>.',
            '<strong>Số 23:</strong> Lớn hơn 1 và chỉ có đúng hai ước là 1 và 23 ⇒ <strong>số nguyên tố</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm số 1, 9, 51 là số nguyên tố hoặc nghĩ mọi số chẵn đều là hợp số', wrong: 'Kể 1 là số nguyên tố nhỏ nhất; thấy 51 lẻ nên tưởng là số nguyên tố; cho rằng mọi số chẵn đều là hợp số.', right: '0 và 1 không là số nguyên tố; 2 là số chẵn NHƯNG là số nguyên tố; 9 = 3² và 51 = 3 · 17 đều chia hết cho 3 nên là hợp số!' },
        { title: 'Bẫy 2: Dừng phân tích TSNT khi vẫn còn hợp số (4, 6, 9, 51…)', wrong: 'Viết 60 = 3 · 4 · 5 hoặc 102 = 2 · 51 rồi chốt kết quả.', right: 'Mọi cơ số trong kết quả PHẢI là số nguyên tố: tách tiếp 4 = 2² và 51 = 3 · 17 ⇒ 60 = 2² · 3 · 5; 102 = 2 · 3 · 17.' }
      ],
      quickCheck: [
        { q: 'Phân tích số 120 ra thừa số nguyên tố, kết quả đúng là:', opts: ['2 · 3 · 4 · 5', '2³ · 3 · 5', '2² · 3 · 10', '2³ · 15'], ans: 1, exp: '2³ · 3 · 5 = 8 · 3 · 5 = 120 và tất cả cơ số 2, 3, 5 đều là số nguyên tố (4, 10, 15 là hợp số).' },
        { q: 'Khẳng định nào sau đây là ĐÚNG?', opts: ['Số 1 là số nguyên tố nhỏ nhất', 'Mọi số chẵn đều là hợp số', 'Số 2 là số nguyên tố chẵn duy nhất', 'Mọi bội của 3 đều là hợp số'], ans: 2, exp: '2 là số nguyên tố chẵn duy nhất (1 không là SNT; 3 là bội của 3 nhưng là SNT).' },
        { q: 'Số 210 có bao nhiêu ước nguyên tố?', opts: ['3 ước nguyên tố', '4 ước nguyên tố', '5 ước nguyên tố', '2 ước nguyên tố'], ans: 1, exp: 'Phân tích 210 = 2 · 3 · 5 · 7 ⇒ có đúng 4 ước nguyên tố là 2; 3; 5 và 7.' }
      ]
    },

    /* ===================== BÀI 11 ===================== */
    {
      num: 'Bài 11',
      name: 'Ước chung. Ước chung lớn nhất',
      pages: 'tr. 44–48',
      core: '<strong>ƯCLN(a, b)</strong> tìm bằng TSNT: chọn thừa số nguyên tố <strong>chung</strong>, mỗi thừa số lấy <strong>số mũ nhỏ nhất</strong>. Nếu ƯCLN(a, b) = 1 thì a, b <strong>nguyên tố cùng nhau</strong> và a/b tối giản.',
      example: '24 = 2³·3, 60 = 2²·3·5 ⇒ ƯCLN(24, 60) = 2²·3 = 12; ƯC(24, 60) = Ư(12).',
      hook: '<strong>Ước chung lớn nhất (ƯCLN)</strong> là "chiếc thước dài nhất" chia vừa khít mọi phần không thừa mẩu nào: chỉ chọn các <strong>thừa số nguyên tố chung</strong> với <strong>số mũ nhỏ nhất</strong>, rồi mọi ước chung khác đều là ước của ƯCLN!',
      whenUsed: 'Tìm ƯCLN và tập hợp ƯC của 2 hoặc 3 số · Nhẩm nhanh trường hợp a ⋮ b · Bài toán chia đều vào nhiều nhóm / phần quà nhất · Rút gọn một bước về phân số tối giản & nhận biết hai số nguyên tố cùng nhau.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ 3 bước tìm ƯCLN của 24 và 60 rồi rút gọn phân số tối giản">' +
          '<rect x="14" y="10" width="292" height="54" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="28" y="32" font-size="14" font-weight="800" fill="var(--ink)">24 =</text>' +
          '<rect x="68" y="16" width="38" height="22" rx="6" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="87" y="32" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--page-accent)">2³</text>' +
          '<text x="115" y="32" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ink)">·</text>' +
          '<rect x="124" y="16" width="34" height="22" rx="6" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="141" y="32" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--page-accent)">3</text>' +
          '<text x="28" y="56" font-size="14" font-weight="800" fill="var(--ink)">60 =</text>' +
          '<rect x="68" y="40" width="38" height="22" rx="6" fill="var(--page-accent-soft)" stroke="var(--active-beacon)" stroke-width="1.6"/>' +
          '<text x="87" y="56" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--active-beacon)">2²</text>' +
          '<text x="115" y="56" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ink)">·</text>' +
          '<rect x="124" y="40" width="34" height="22" rx="6" fill="var(--page-accent-soft)" stroke="var(--active-beacon)" stroke-width="1.6"/>' +
          '<text x="141" y="56" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--active-beacon)">3</text>' +
          '<text x="167" y="56" text-anchor="middle" font-size="14" font-weight="800" fill="var(--muted)">· 5</text>' +
          '<text x="242" y="32" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--active-beacon)">CHUNG · MŨ NHỎ</text>' +
          '<text x="242" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--muted)">(bỏ thừa số riêng 5)</text>' +
          '<rect x="34" y="75" width="252" height="32" rx="9" fill="var(--page-accent-soft)" stroke="var(--active-beacon)" stroke-width="2"/>' +
          '<text x="160" y="96" text-anchor="middle" font-size="14" font-weight="800" fill="var(--active-beacon)">ƯCLN(24, 60) = 2² · 3 = 12</text>' +
          '<rect x="10" y="116" width="166" height="30" rx="8" fill="var(--surface-soft)" stroke="var(--page-accent)"/>' +
          '<text x="93" y="135" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--ink)">ƯC = Ư(12) = {1;2;3;4;6;12}</text>' +
          '<rect x="184" y="116" width="126" height="30" rx="8" fill="var(--surface-soft)" stroke="var(--ok)"/>' +
          '<text x="247" y="135" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--ok)">24/60 = 2/5 (tối giản)</text>' +
        '</svg>',
      points: [
        { label: 'Ước chung, ƯCLN & Trường hợp đặc biệt', body: '<strong>ƯC(a, b)</strong> là tập hợp các ước chung của cả a và b (a, b ≠ 0); <strong>ƯCLN(a, b)</strong> là số lớn nhất trong tập ƯC(a, b). Nhẩm cực nhanh: nếu <strong>a ⋮ b</strong> thì <strong>ƯCLN(a, b) = b</strong> (ví dụ ƯCLN(90, 10) = 10); với mọi số tự nhiên a, b ta có <strong>ƯCLN(a, 1) = 1</strong>.' },
        { label: 'Quy tắc 3 bước tìm ƯCLN bằng thừa số nguyên tố', body: '<strong>Bước 1:</strong> Phân tích mỗi số ra thừa số nguyên tố. <strong>Bước 2:</strong> Chọn các thừa số nguyên tố <strong>CHUNG</strong>. <strong>Bước 3:</strong> Lập tích các thừa số đã chọn, mỗi thừa số lấy với <strong>số mũ NHỎ nhất</strong>. (Nếu không có thừa số chung nào thì ƯCLN = 1).' },
        { label: 'Tìm tập hợp Ước chung từ ƯCLN', body: 'Để tìm <strong>ƯC(a, b)</strong> gọn gàng nhất mà không bỏ sót: <strong>(1)</strong> Tìm d = ƯCLN(a, b); <strong>(2)</strong> Liệt kê tất cả các ước của d, nghĩa là <strong>ƯC(a, b) = Ư(ƯCLN(a, b))</strong>.' },
        { label: 'Hai số nguyên tố cùng nhau & Phân số tối giản', body: 'Nếu <strong>ƯCLN(a, b) = 1</strong> thì a và b là <strong>hai số nguyên tố cùng nhau</strong> (cả hai vẫn có thể là hợp số, ví dụ 8 và 9). Phân số a/b là <strong>phân số tối giản</strong> khi ƯCLN(a, b) = 1; muốn rút gọn 1 bước về tối giản, chia cả tử và mẫu cho <strong>ƯCLN(a, b)</strong>.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Tìm ƯCLN rồi suy ra tập hợp ƯC (Bài 2.33 SGK)',
          problem: 'Cho hai số a = 72 và b = 96. Tìm ƯCLN(72, 96), rồi tìm tập hợp ƯC(72, 96).',
          hint: 'Phân tích 72 và 96 ra thừa số nguyên tố → chọn thừa số chung mũ nhỏ nhất → lấy tập ước của ƯCLN.',
          steps: [
            '<strong>Bước 1 (Phân tích TSNT):</strong> 72 = 2³ · 3² và 96 = 2⁵ · 3.',
            '<strong>Bước 2 (Tìm ƯCLN):</strong> Thừa số chung là 2 (mũ nhỏ nhất 3) và 3 (mũ nhỏ nhất 1) ⇒ <strong>ƯCLN(72, 96) = 2³ · 3 = 24</strong>.',
            '<strong>Bước 3 (Tìm ƯC):</strong> <strong>ƯC(72, 96) = Ư(24) = {1; 2; 3; 4; 6; 8; 12; 24}</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Toán lời văn chia đều nhiều nhóm/hàng nhất (Vận dụng 2 SGK)',
          problem: 'Ba trung đội có 24, 28 và 36 chiến sĩ. Khi diễu binh, cả ba trung đội xếp thành các hàng dọc đều nhau, không lẻ ai. Hỏi xếp được nhiều nhất bao nhiêu hàng dọc?',
          hint: 'Số hàng dọc phải là ước chung của 24, 28 và 36; vì hỏi "nhiều nhất" nên chính là ƯCLN!',
          steps: [
            '<strong>Bước 1 (Gọi ẩn):</strong> Gọi số hàng dọc nhiều nhất có thể xếp là x (x ∈ ℕ*). Vì 24 ⋮ x, 28 ⋮ x, 36 ⋮ x và x lớn nhất nên <strong>x = ƯCLN(24, 28, 36)</strong>.',
            '<strong>Bước 2 (Phân tích TSNT):</strong> 24 = 2³ · 3; 28 = 2² · 7; 36 = 2² · 3².',
            '<strong>Bước 3 (Kết luận):</strong> Thừa số chung của cả ba số chỉ có 2 (mũ nhỏ nhất là 2) ⇒ ƯCLN(24, 28, 36) = 2² = 4. Vậy xếp được nhiều nhất <strong>4 hàng dọc</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Rút gọn một bước về phân số tối giản (Ví dụ 5 & Luyện tập 3 SGK)',
          problem: 'Rút gọn các phân số 36/54 và 50/125 về phân số tối giản.',
          hint: 'Tìm ƯCLN của tử và mẫu rồi chia cả tử lẫn mẫu cho đúng ƯCLN đó.',
          steps: [
            '<strong>Phân số 36/54:</strong> 36 = 2² · 3², 54 = 2 · 3³ ⇒ ƯCLN(36, 54) = 2 · 3² = 18. Chia cả tử và mẫu cho 18: 36/54 = (36 : 18)/(54 : 18) = <strong>2/3</strong>.',
            '<strong>Phân số 50/125:</strong> 50 = 2 · 5², 125 = 5³ ⇒ ƯCLN(50, 125) = 5² = 25. Chia cả tử và mẫu cho 25: 50/125 = (50 : 25)/(125 : 25) = <strong>2/5</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Chọn nhầm thừa số chỉ chung của 2 trong 3 số, hoặc lấy mũ lớn nhất', wrong: 'Với 24 = 2³ · 3, 28 = 2² · 7, 36 = 2² · 3² lại chọn cả số 3 vào ƯCLN vì thấy 24 và 36 cùng có 3.', right: 'Thừa số chung phải có mặt ở TẤT CẢ các số! Vì 28 không chứa thừa số 3 nên chỉ chọn số 2 (mũ nhỏ nhất là 2) ⇒ ƯCLN = 2² = 4.' },
        { title: 'Bẫy 2: Tưởng "hai số nguyên tố cùng nhau" thì từng số phải là số nguyên tố', wrong: 'Cho rằng 8 và 15 không phải hai số nguyên tố cùng nhau vì 8 và 15 đều là hợp số.', right: 'Chỉ cần ƯCLN(a, b) = 1 là hai số nguyên tố cùng nhau! Vì 8 = 2³ và 15 = 3 · 5 không có thừa số chung nên ƯCLN(8, 15) = 1.' }
      ],
      quickCheck: [
        { q: 'Cho a = 2⁴ · 3; b = 2² · 3² · 5 và c = 2⁴ · 11. ƯCLN(a, b, c) bằng:', opts: ['2⁴', '2² · 3 = 12', '2² = 4', '2² · 3 · 5 · 11'], ans: 2, exp: 'Thừa số chung của cả ba số chỉ có 2 (c không có thừa số 3), lấy số mũ nhỏ nhất là 2 ⇒ ƯCLN = 2² = 4.' },
        { q: 'Cặp số nào sau đây là hai số nguyên tố cùng nhau?', opts: ['12 và 15', '14 và 21', '8 và 15', '18 và 27'], ans: 2, exp: '8 = 2³ và 15 = 3 · 5 không có thừa số nguyên tố chung nên ƯCLN(8, 15) = 1.' },
        { q: 'Biết ƯCLN(75, 105) = 15. Tập hợp ƯC(75, 105) là:', opts: ['{1; 3; 5; 15}', '{3; 5; 15}', '{0; 1; 3; 5; 15}', '{1; 5; 15}'], ans: 0, exp: 'Mọi ước chung của 75 và 105 đều là ước của ƯCLN(75, 105) = 15 ⇒ Ư(15) = {1; 3; 5; 15}.' }
      ]
    },

    /* ===================== BÀI 12 ===================== */
    {
      num: 'Bài 12',
      name: 'Bội chung. Bội chung nhỏ nhất',
      pages: 'tr. 49–53',
      core: '<strong>BCNN(a, b)</strong> là số nhỏ nhất khác 0 trong BC(a, b): chọn thừa số nguyên tố <strong>chung và riêng</strong>, mỗi thừa số lấy <strong>số mũ lớn nhất</strong>. Dùng quy đồng mẫu phân số và tìm chu kì gặp lại.',
      example: '18 = 2·3², 24 = 2³·3 ⇒ BCNN(18, 24) = 2³·3² = 72; BC = {0; 72; 144; …}.',
      hook: '<strong>Bội chung nhỏ nhất (BCNN)</strong> là "nhịp đập đầu tiên" (khác 0) mà nhiều chu kì khác nhau gặp lại nhau: ta gom đủ <strong>cả thừa số chung lẫn riêng</strong> với <strong>số mũ lớn nhất</strong> để số mới chia hết cho mọi số ban đầu!',
      whenUsed: 'Tìm BCNN và BC nhỏ hơn giới hạn · Toán xếp hàng vừa đủ / thừa thiếu · Bài toán chu kì gặp lại cùng lúc (lịch bảo dưỡng, xe buýt, Can Chi) · Quy đồng mẫu số & cộng, trừ phân số.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ 3 bước tìm BCNN của 8 và 12 rồi ứng dụng tìm bội chung và quy đồng mẫu phân số">' +
          '<rect x="14" y="10" width="292" height="54" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="28" y="32" font-size="14" font-weight="800" fill="var(--ink)">8  =</text>' +
          '<rect x="68" y="16" width="38" height="22" rx="6" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="1.6"/>' +
          '<text x="87" y="32" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--page-accent)">2³</text>' +
          '<text x="28" y="56" font-size="14" font-weight="800" fill="var(--ink)">12 =</text>' +
          '<rect x="68" y="40" width="38" height="22" rx="6" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="87" y="56" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--muted)">2²</text>' +
          '<text x="115" y="56" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ink)">·</text>' +
          '<rect x="124" y="40" width="34" height="22" rx="6" fill="var(--page-accent-soft)" stroke="var(--ok)" stroke-width="1.6"/>' +
          '<text x="141" y="56" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ok)">3</text>' +
          '<text x="236" y="32" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">CHUNG &amp; RIÊNG</text>' +
          '<text x="236" y="51" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ok)">LẤY MŨ LỚN NHẤT</text>' +
          '<rect x="34" y="75" width="252" height="32" rx="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<text x="160" y="96" text-anchor="middle" font-size="14" font-weight="800" fill="var(--page-accent)">BCNN(8, 12) = 2³ · 3 = 24</text>' +
          '<rect x="14" y="116" width="136" height="30" rx="8" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="82" y="136" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">BC = {0; 24; 48; …}</text>' +
          '<rect x="158" y="116" width="148" height="30" rx="8" fill="var(--surface-soft)" stroke="var(--ok)"/>' +
          '<text x="232" y="136" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ok)">5/8 + 7/12 → mẫu 24</text>' +
        '</svg>',
      points: [
        { label: 'Bội chung, BCNN & Trường hợp đặc biệt', body: '<strong>BC(a, b)</strong> là tập hợp các bội chung của cả a và b (a, b ≠ 0; luôn chứa số 0). <strong>BCNN(a, b)</strong> là số nhỏ nhất <strong>khác 0</strong> trong tập BC(a, b). Nhẩm nhanh: nếu <strong>a ⋮ b</strong> thì <strong>BCNN(a, b) = a</strong> (ví dụ BCNN(36, 9) = 36); với mọi a ≠ 0 có <strong>BCNN(a, 1) = a</strong>.' },
        { label: 'Quy tắc 3 bước tìm BCNN bằng thừa số nguyên tố', body: '<strong>Bước 1:</strong> Phân tích mỗi số ra thừa số nguyên tố. <strong>Bước 2:</strong> Chọn tất cả các thừa số nguyên tố <strong>CHUNG và RIÊNG</strong>. <strong>Bước 3:</strong> Lập tích các thừa số đã chọn, mỗi thừa số lấy với <strong>số mũ LỚN nhất</strong>.' },
        { label: 'Tìm tập hợp Bội chung từ BCNN', body: 'Muốn tìm <strong>BC(a, b)</strong> nhanh và không sót số: <strong>(1)</strong> Tìm m = BCNN(a, b); <strong>(2)</strong> Lấy tất cả các bội của m (nhân m lần lượt với 0; 1; 2; 3; …), tức là <strong>BC(a, b) = B(BCNN(a, b))</strong>.' },
        { label: 'Quy đồng mẫu phân số & Cộng, trừ phân số', body: 'Chọn <strong>mẫu chung = BCNN của các mẫu</strong> để tính toán gọn nhất. Tìm thừa số phụ bằng cách lấy <strong>(Mẫu chung) : (Mẫu riêng)</strong>, nhân cả tử và mẫu của mỗi phân số với thừa số phụ tương ứng, rồi cộng hoặc trừ tử số và giữ nguyên mẫu chung.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Toán xếp hàng tìm Bội chung trong khoảng (Bài 2.40 SGK)',
          problem: 'Học sinh lớp 6A khi xếp thành 3 hàng, 4 hàng hay 9 hàng đều vừa đủ. Biết số học sinh của lớp từ 30 đến 40. Tính số học sinh lớp 6A.',
          hint: 'Số học sinh chia hết cho cả 3, 4 và 9 ⇒ thuộc BC(3, 4, 9). Tìm BCNN rồi lọc trong đoạn 30..40.',
          steps: [
            '<strong>Bước 1 (Gọi ẩn):</strong> Gọi số học sinh lớp 6A là x (x ∈ ℕ*, 30 ≤ x ≤ 40). Vì x ⋮ 3, x ⋮ 4, x ⋮ 9 nên <strong>x ∈ BC(3, 4, 9)</strong>.',
            '<strong>Bước 2 (Tìm BCNN):</strong> 3 = 3; 4 = 2²; 9 = 3² ⇒ <strong>BCNN(3, 4, 9) = 2² · 3² = 36</strong>.',
            '<strong>Bước 3 (Lọc điều kiện):</strong> BC(3, 4, 9) = B(36) = {0; 36; 72; …}. Vì 30 ≤ x ≤ 40 nên chọn <strong>x = 36 học sinh</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Bài toán chu kì gặp lại cùng lúc (Vận dụng SGK)',
          problem: 'Lịch bảo dưỡng định kì của máy A là 6 tháng/lần, máy B là 9 tháng/lần. Hai máy vừa cùng bảo dưỡng vào tháng 5. Hỏi sau ít nhất bao nhiêu tháng nữa hai máy lại cùng bảo dưỡng?',
          hint: 'Thời gian gặp lại nhỏ nhất khác 0 chính là BCNN của hai chu kì!',
          steps: [
            '<strong>Bước 1:</strong> Gọi số tháng ít nhất cần tìm là x (x ∈ ℕ*). Vì x ⋮ 6, x ⋮ 9 và x nhỏ nhất nên <strong>x = BCNN(6, 9)</strong>.',
            '<strong>Bước 2:</strong> 6 = 2 · 3; 9 = 3² ⇒ <strong>BCNN(6, 9) = 2 · 3² = 18</strong>.',
            '<strong>Kết luận:</strong> Sau ít nhất <strong>18 tháng</strong> nữa hai máy lại cùng được bảo dưỡng trong cùng một tháng.'
          ]
        },
        {
          type: 'Dạng 3 · Quy đồng mẫu và cộng, trừ phân số bằng BCNN (Ví dụ 6 SGK)',
          problem: 'Thực hiện phép tính: 11/12 − 3/8.',
          hint: 'Tìm mẫu chung bằng BCNN(12, 8), tìm thừa số phụ từng phân số rồi quy đồng và trừ tử số.',
          steps: [
            '<strong>Bước 1 (Tìm mẫu chung):</strong> 12 = 2² · 3; 8 = 2³ ⇒ <strong>BCNN(12, 8) = 2³ · 3 = 24</strong>.',
            '<strong>Bước 2 (Quy đồng):</strong> Thừa số phụ: 24 : 12 = 2 và 24 : 8 = 3. Ta có 11/12 = (11 · 2)/(12 · 2) = 22/24 và 3/8 = (3 · 3)/(8 · 3) = 9/24.',
            '<strong>Bước 3 (Trừ phân số):</strong> 11/12 − 3/8 = 22/24 − 9/24 = <strong>13/24</strong> (đã tối giản).'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Ghi BCNN(a, b) = 0 vì thấy số 0 đứng đầu tập BC', wrong: 'Thấy BC(4, 6) = {0; 12; 24; …} liền chọn BCNN(4, 6) = 0.', right: 'Định nghĩa BCNN bắt buộc là số nhỏ nhất KHÁC 0 trong tập BC ⇒ BCNN(4, 6) = 12 (còn khi liệt kê BC nhỏ hơn 30 thì nhớ vẫn giữ số 0: {0; 12; 24}).' },
        { title: 'Bẫy 2: Nhầm đề toán ƯCLN với BCNN khi làm toán có lời văn', wrong: 'Gặp đề xếp hàng vừa đủ lại đi tìm ƯCLN, hoặc chia quà lại đi tìm BCNN.', right: 'Mẹo phân biệt: Chia đống đồ có sẵn vào nhiều nhóm nhất (kết quả ≤ số cho trước) ⇒ ƯCLN. Xếp hàng vừa đủ / chu kì gặp lại (kết quả ≥ số cho trước) ⇒ BCNN.' }
      ],
      quickCheck: [
        { q: 'BCNN(18, 24, 40) bằng bao nhiêu?', opts: ['2', '120', '360', '720'], ans: 2, exp: '18 = 2 · 3², 24 = 2³ · 3, 40 = 2³ · 5 ⇒ BCNN = 2³ · 3² · 5 = 8 · 9 · 5 = 360.' },
        { q: 'Biết BCNN(6, 8) = 24. Tập hợp các bội chung nhỏ hơn 80 của 6 và 8 là:', opts: ['{24; 48; 72}', '{0; 24; 48; 72}', '{0; 12; 24; 48; 72}', '{0; 24; 48; 72; 96}'], ans: 1, exp: 'BC(6, 8) = B(24) = {0; 24; 48; 72; 96; …}. Lấy các phần tử nhỏ hơn 80 gồm {0; 24; 48; 72} (nhớ có số 0!).' },
        { q: 'Mẫu chung nhỏ nhất khi quy đồng ba phân số 3/8, 5/9 và 1/6 là:', opts: ['24', '36', '72', '144'], ans: 2, exp: '8 = 2³, 9 = 3², 6 = 2 · 3 ⇒ BCNN(8, 9, 6) = 2³ · 3² = 72.' }
      ]
    }
  ];
})();
