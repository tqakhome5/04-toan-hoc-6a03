/**
 * assets/data/ch08-data.js — Dữ Liệu Ôn Nhanh 5 Phút Từng Bài (Chương VIII · 6/6 Bài SGK Toán 6 Tập 2 KNTT)
 * Chuẩn sgk-to-web v4.1: 100% kiến thức & quy ước SGK · 6 Sơ đồ SVG · 18 Dạng bài Phiếu tối · 12 Bẫy · 18 Câu Mini-Check
 */
(function () {
  'use strict';
  window.TOAN6_CHAPTER_LESSONS = window.TOAN6_CHAPTER_LESSONS || {};

  window.TOAN6_CHAPTER_LESSONS.ch08 = [
    /* ===================== BÀI 32 ===================== */
    {
      num: 'Bài 32',
      name: 'Điểm và đường thẳng',
      pages: 'tr. 43–47',
      core: 'Qua 2 điểm phân biệt có <strong>duy nhất 1 đường thẳng</strong>. Điểm thuộc đường thẳng ghi <strong>∈</strong>, không thuộc ghi <strong>∉</strong>. Hai đường thẳng phân biệt chỉ có thể cắt nhau (1 điểm chung) hoặc song song (0 điểm chung).',
      example: 'M ∈ d, N ∉ d; a ∥ b (song song); a và b cắt nhau tại giao điểm P.',
      hook: 'Mỗi dấu chấm đầu bút chì là một <strong>điểm</strong> (tên in hoa: A, B, M), còn vạch thẳng kéo dài vô tận hai phía là một <strong>đường thẳng</strong> (tên chữ thường: d, a, xy). Nắm vững 3 quan hệ: thuộc/không thuộc, thẳng hàng và cắt nhau/song song.',
      whenUsed: 'Viết ký hiệu ∈ / ∉ · Kiểm tra và liệt kê bộ 3 điểm thẳng hàng · Nhận biết hai đường thẳng song song, cắt nhau, trùng nhau · Đếm số đường thẳng vẽ qua n điểm.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ điểm thuộc, không thuộc đường thẳng, ba điểm thẳng hàng, hai đường thẳng song song và cắt nhau">' +
          '<rect x="8" y="8" width="154" height="139" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="85" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">THUỘC &amp; THẲNG HÀNG</text>' +
          '<circle cx="90" cy="48" r="4.5" fill="var(--active-beacon)"/>' +
          '<text x="100" y="53" font-size="13" font-weight="800" fill="var(--active-beacon)">N ∉ d</text>' +
          '<line x1="20" y1="104" x2="150" y2="76" stroke="var(--page-accent)" stroke-width="2.6" stroke-linecap="round"/>' +
          '<text x="150" y="70" text-anchor="end" font-size="12.5" font-weight="800" fill="var(--page-accent)">d</text>' +
          '<circle cx="43" cy="99" r="4.5" fill="var(--page-accent)"/><text x="43" y="117" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">A</text>' +
          '<circle cx="82" cy="91" r="4.5" fill="var(--page-accent)"/><text x="82" y="109" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">B</text>' +
          '<circle cx="121" cy="82" r="4.5" fill="var(--page-accent)"/><text x="121" y="100" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">C</text>' +
          '<text x="85" y="137" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">A, B, C ∈ d (thẳng hàng)</text>' +
          '<rect x="170" y="8" width="142" height="65" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="241" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ok)">SONG SONG: a ∥ b</text>' +
          '<text x="181" y="43" font-size="12" font-weight="800" fill="var(--ok)">a</text>' +
          '<line x1="194" y1="39" x2="298" y2="33" stroke="var(--ok)" stroke-width="2.4" stroke-linecap="round"/>' +
          '<text x="181" y="61" font-size="12" font-weight="800" fill="var(--ok)">b</text>' +
          '<line x1="194" y1="57" x2="298" y2="51" stroke="var(--ok)" stroke-width="2.4" stroke-linecap="round"/>' +
          '<rect x="170" y="81" width="142" height="66" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="241" y="97" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--active-beacon)">CẮT NHAU TẠI P</text>' +
          '<line x1="192" y1="107" x2="290" y2="131" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>' +
          '<line x1="192" y1="131" x2="290" y2="107" stroke="var(--page-accent)" stroke-width="2.2" stroke-linecap="round"/>' +
          '<circle cx="241" cy="119" r="4.5" fill="var(--active-beacon)"/>' +
          '<text x="241" y="141" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--active-beacon)">P (giao điểm)</text>' +
        '</svg>',
      points: [
        { label: 'Điểm thuộc & không thuộc đường thẳng', body: 'Dùng <strong>chữ cái in hoa</strong> đặt tên điểm (A, M, P…) và <strong>chữ cái thường</strong> đặt tên đường thẳng (d, a, xy…). Điểm M nằm trên d viết <strong>M ∈ d</strong> (d đi qua M); điểm N không nằm trên d viết <strong>N ∉ d</strong>.' },
        { label: 'Đường thẳng đi qua hai điểm phân biệt', body: '<strong>Có một và chỉ một đường thẳng</strong> đi qua hai điểm phân biệt A và B — gọi là đường thẳng <strong>AB</strong> (hoặc <strong>BA</strong>). Đường thẳng kéo dài vô tận hai phía (thường đặt bằng 2 chữ thường như đường thẳng <strong>xy</strong>).' },
        { label: 'Ba điểm thẳng hàng', body: '<strong>Ba điểm thẳng hàng</strong> là ba điểm <strong>cùng thuộc một đường thẳng</strong> (VD: A, B, C ∈ d). Nếu không có đường thẳng nào đi qua cả ba điểm thì đó là <strong>ba điểm không thẳng hàng</strong>.' },
        { label: 'Hai đường thẳng song song, cắt nhau, trùng nhau', body: '• <strong>Song song (a ∥ b):</strong> không có điểm chung. • <strong>Cắt nhau tại P:</strong> có <strong>đúng 1 điểm chung P</strong> (gọi là <strong>giao điểm</strong>). • <strong>Trùng nhau:</strong> có từ 2 điểm chung trở lên (khi A, B, C thẳng hàng thì đường thẳng AB trùng BC).' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Viết ký hiệu ∈ / ∉, giao điểm & kiểm tra thẳng hàng (SGK 8.1)',
          problem: 'Cho hai đường thẳng a và b cắt nhau tại P. Lấy điểm A thuộc đường thẳng a (A khác P) và điểm B thuộc đường thẳng b (B khác P). Viết ký hiệu quan hệ giữa A, B, P với hai đường thẳng a, b và cho biết A, P, B có thẳng hàng không?',
          hint: 'Giao điểm P nằm trên cả hai đường thẳng; hai điểm A, B khác P nằm trên hai đường thẳng cắt nhau nên không thẳng hàng với P.',
          steps: [
            '<strong>Bước 1 (Giao điểm P):</strong> Vì a và b cắt nhau tại P nên P là điểm chung của cả hai đường thẳng ⇒ <strong>P ∈ a</strong> và <strong>P ∈ b</strong>.',
            '<strong>Bước 2 (Điểm A và B):</strong> Điểm A thuộc a (A ≠ P) nên <strong>A ∈ a, A ∉ b</strong>. Tương tự, <strong>B ∈ b, B ∉ a</strong>.',
            '<strong>Bước 3 (Kiểm tra thẳng hàng):</strong> Ba điểm A, P, B không cùng nằm trên một đường thẳng ⇒ <strong>A, P, B không thẳng hàng</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Liệt kê tất cả bộ 3 điểm thẳng hàng (SGK 8.3)',
          problem: 'Cho bốn điểm A, B, C, D cùng nằm trên một đường thẳng theo thứ tự đó. Hãy nêu tất cả các bộ ba điểm thẳng hàng.',
          hint: 'Từ 4 điểm thẳng hàng, mỗi lần bỏ bớt đúng 1 điểm ta thu được 1 bộ ba điểm thẳng hàng — liệt kê lần lượt để không sót!',
          steps: [
            '<strong>Bước 1:</strong> Vì cả 4 điểm A, B, C, D cùng thuộc một đường thẳng nên cứ chọn bất kỳ 3 trong 4 điểm đều thẳng hàng.',
            '<strong>Bước 2 (Liệt kê theo thứ tự):</strong> Bỏ D được <strong>(A, B, C)</strong>; bỏ C được <strong>(A, B, D)</strong>; bỏ B được <strong>(A, C, D)</strong>; bỏ A được <strong>(B, C, D)</strong>.',
            '<strong>Kết luận:</strong> Có tất cả <strong>4 bộ ba điểm thẳng hàng</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Đếm số đường thẳng vẽ qua n điểm phân biệt',
          problem: 'Cho 5 điểm phân biệt trong đó không có 3 điểm nào thẳng hàng. Cứ qua 2 điểm vẽ 1 đường thẳng, hỏi vẽ được tất cả bao nhiêu đường thẳng?',
          hint: 'Mỗi điểm nối với 4 điểm còn lại; nhớ chia cho 2 vì đường thẳng AB và đường thẳng BA chỉ là một!',
          steps: [
            '<strong>Bước 1:</strong> Chọn 1 trong 5 điểm nối với 4 điểm còn lại ta có 5 · 4 = 20 lượt nối.',
            '<strong>Bước 2:</strong> Mỗi đường thẳng AB đã bị đếm 2 lần (lượt A → B và lượt B → A) nên số đường thẳng thực tế là: <strong>(5 · 4) : 2 = 10 (đường thẳng)</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm đường thẳng AB và đường thẳng BA là hai đường khác nhau', wrong: 'Đếm qua 3 điểm không thẳng hàng A, B, C vẽ được 6 đường thẳng: AB, BA, AC, CA, BC, CB.', right: 'Đường thẳng AB và BA là <strong>cùng một đường thẳng</strong> ⇒ qua 3 điểm không thẳng hàng chỉ có <strong>3 đường thẳng</strong>: AB, BC, AC.' },
        { title: 'Bẫy 2: Tưởng hai vạch thẳng chưa chạm nhau trên giấy là song song', wrong: 'Nhìn hai đường thẳng hơi nghiêng chụm về nhau nhưng chưa cắt trong khung giấy rồi kết luận chúng song song.', right: 'Đường thẳng <strong>kéo dài vô hạn về hai phía</strong>! Nếu kéo dài mà chúng gặp nhau tại 1 điểm thì đó là <strong>hai đường thẳng cắt nhau</strong>.' }
      ],
      quickCheck: [
        { q: 'Cho đường thẳng d đi qua hai điểm A, B và không đi qua điểm C. Cách viết ký hiệu nào sau đây ĐÚNG?', opts: ['A ∈ d và C ∈ d', 'A ∈ d và C ∉ d', 'A ∉ d và B ∈ d', 'B ∉ d và C ∉ d'], ans: 1, exp: 'Đường thẳng d đi qua A, B nên A ∈ d, B ∈ d; không đi qua C nên C ∉ d.' },
        { q: 'Hai đường thẳng phân biệt a và b có thể có nhiều nhất bao nhiêu điểm chung?', opts: ['0 điểm chung', '1 điểm chung', '2 điểm chung', 'Vô số điểm chung'], ans: 1, exp: 'Nếu có từ 2 điểm chung trở lên thì chúng trùng nhau (qua 2 điểm phân biệt chỉ có 1 đường thẳng). Vậy hai đường thẳng phân biệt có nhiều nhất 1 điểm chung.' },
        { q: 'Qua 6 điểm phân biệt, trong đó không có 3 điểm nào thẳng hàng, ta vẽ được tất cả bao nhiêu đường thẳng đi qua hai điểm?', opts: ['12 đường thẳng', '15 đường thẳng', '30 đường thẳng', '18 đường thẳng'], ans: 1, exp: 'Áp dụng công thức n · (n − 1) : 2 = (6 · 5) : 2 = 15 đường thẳng.' }
      ]
    },

    /* ===================== BÀI 33 ===================== */
    {
      num: 'Bài 33',
      name: 'Điểm nằm giữa hai điểm. Tia',
      pages: 'tr. 48–50',
      core: 'Khi A, B, C thẳng hàng theo thứ tự ấy, B nằm giữa A và C. <strong>Tia Ox</strong> bắt đầu từ gốc O kéo dài vô tận về phía x. Hai tia chung gốc tạo thành một đường thẳng là <strong>hai tia đối nhau</strong>.',
      example: 'Điểm O trên đường thẳng xy tạo hai tia đối nhau Ox và Oy; nếu B ∈ tia Am thì tia Am trùng tia AB.',
      hook: 'Hãy hình dung chiếc <strong>đèn pin</strong>: bóng đèn là <strong>gốc O</strong>, chùm sáng bắn thẳng về một phía không dừng là <strong>tia Ox</strong>. Chập đuôi hai đèn pin ngược chiều thẳng tắp sẽ tạo thành <strong>hai tia đối nhau</strong>!',
      whenUsed: 'Xác định điểm nằm giữa, cùng phía, khác phía · Đọc và viết đúng tên tia (gốc đứng đầu) · Tìm hai tia đối nhau, hai tia trùng nhau · Bài toán thứ tự điểm (Nhật thực / Nguyệt thực).',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ điểm nằm giữa hai điểm, hai tia đối nhau Ox và Oy, và các tia trùng nhau chung gốc A">' +
          '<rect x="8" y="8" width="304" height="72" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="160" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">HAI TIA ĐỐI NHAU Ox &amp; Oy (O nằm giữa A, B)</text>' +
          '<line x1="160" y1="50" x2="26" y2="50" stroke="var(--active-beacon)" stroke-width="3.2" stroke-linecap="round"/>' +
          '<line x1="160" y1="50" x2="294" y2="50" stroke="var(--page-accent)" stroke-width="3.2" stroke-linecap="round"/>' +
          '<text x="22" y="42" font-size="12" font-weight="800" fill="var(--active-beacon)">x</text>' +
          '<text x="92" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--active-beacon)">Tia Ox</text>' +
          '<text x="228" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">Tia Oy</text>' +
          '<text x="292" y="42" font-size="12" font-weight="800" fill="var(--page-accent)">y</text>' +
          '<circle cx="84" cy="50" r="4.5" fill="var(--active-beacon)"/><text x="84" y="69" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">A</text>' +
          '<circle cx="160" cy="50" r="5.5" fill="var(--ink)"/><text x="160" y="69" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">O (gốc)</text>' +
          '<circle cx="236" cy="50" r="4.5" fill="var(--page-accent)"/><text x="236" y="69" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">B</text>' +
          '<rect x="8" y="88" width="304" height="59" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="160" y="104" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ok)">TIA TRÙNG NHAU: Tia Am, Tia AB, Tia AC</text>' +
          '<line x1="42" y1="122" x2="286" y2="122" stroke="var(--ok)" stroke-width="3.2" stroke-linecap="round"/>' +
          '<circle cx="42" cy="122" r="5.5" fill="var(--ok)"/><text x="42" y="140" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ok)">A (gốc)</text>' +
          '<circle cx="134" cy="122" r="4.5" fill="var(--ink)"/><text x="134" y="140" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">B</text>' +
          '<circle cx="216" cy="122" r="4.5" fill="var(--ink)"/><text x="216" y="140" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">C</text>' +
          '<text x="294" y="126" font-size="12.5" font-weight="800" fill="var(--ok)">m</text>' +
        '</svg>',
      points: [
        { label: 'Điểm nằm giữa · Cùng phía · Khác phía', body: 'Với 3 điểm thẳng hàng A, B, C theo thứ tự từ trái sang phải: • Điểm <strong>B nằm giữa</strong> A và C. • <strong>A và B nằm cùng phía</strong> đối với C (B và C cùng phía đối với A). • <strong>A và C nằm khác phía</strong> đối với B.' },
        { label: 'Khái niệm Tia (Gốc & Phía kéo dài)', body: 'Điểm O trên đường thẳng xy chia đường thẳng thành hai phần. Hình gồm <strong>điểm O</strong> và <strong>một phần đường thẳng</strong> bị chia bởi O gọi là <strong>tia gốc O</strong> (tia Ox hoặc tia Oy). Khi viết tên tia, <strong>tên điểm gốc luôn đứng đầu tiên</strong>!' },
        { label: 'Hai tia đối nhau', body: 'Hai tia <strong>chung gốc O</strong> và cùng tạo thành một đường thẳng gọi là <strong>hai tia đối nhau</strong> (VD: điểm O trên đường thẳng xy tạo hai tia đối nhau Ox và Oy). Nhớ kỹ: khác gốc thì không thể đối nhau!' },
        { label: 'Hai tia trùng nhau', body: 'Khi điểm B thuộc tia Am (B ≠ A) thì tia Am còn được gọi là <strong>tia AB</strong>. Hai tia Am và AB có <strong>chung gốc A</strong> và cùng hướng về một phía gọi là <strong>hai tia trùng nhau</strong>.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Xác định điểm nằm giữa, cùng phía, khác phía (SGK 8.6)',
          problem: 'Cho bốn điểm A, C, B, D cùng thuộc đường thẳng xy theo đúng thứ tự từ trái sang phải. a) Điểm nào nằm giữa A và B? b) Hai điểm A và C nằm cùng phía hay khác phía đối với D? c) Điểm B nằm giữa những cặp điểm nào?',
          hint: 'Viết nhanh thứ tự A — C — B — D trên trục ngang rồi chọn đúng điểm làm mốc để xét hai bên trái/phải!',
          steps: [
            '<strong>Bước 1 (Ghi thứ tự trên đường thẳng xy):</strong> Từ trái sang phải là <strong>A — C — B — D</strong>.',
            '<strong>Bước 2 (Câu a &amp; b):</strong> Giữa A và B có <strong>điểm C</strong>. Cả A và C đều ở bên trái điểm D nên <strong>A và C nằm cùng phía đối với D</strong>.',
            '<strong>Bước 3 (Câu c):</strong> Bên trái B có A, C; bên phải B có D ⇒ Điểm B nằm giữa hai cặp điểm là <strong>(C và D)</strong> và <strong>(A và D)</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Đếm tia phân biệt & tìm tia đối trên đường thẳng (SGK 8.7)',
          problem: 'Trên đường thẳng xy lấy hai điểm A và B (A bên trái B). a) Có tất cả bao nhiêu tia phân biệt? Kể tên các tia đó. b) Tìm tia đối của tia Ax và tia Bx.',
          hint: 'Mỗi điểm nằm trên đường thẳng làm gốc cho đúng 2 tia đối nhau hướng về phía x và phía y!',
          steps: [
            '<strong>Bước 1 (Đếm số tia phân biệt):</strong> Có 2 điểm A, B trên xy, mỗi điểm tạo ra 2 tia ⇒ tổng cộng 2 · 2 = <strong>4 tia phân biệt: Ax, Ay, Bx, By</strong> (chú ý: tia Ay trùng tia AB; tia Bx trùng tia BA).',
            '<strong>Bước 2 (Tìm tia đối):</strong> Tia đối của tia <strong>Ax</strong> là tia <strong>Ay</strong> (hay tia <strong>AB</strong>). Tia đối của tia <strong>Bx</strong> (hay tia <strong>BA</strong>) là tia <strong>By</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Suy luận thứ tự điểm trên tia (SGK 8.8)',
          problem: 'Cho điểm C nằm trên tia Ax, điểm B nằm trên tia Cx (ba điểm A, B, C phân biệt). Điểm nào nằm giữa hai điểm còn lại? Tia CA và tia Cx có phải là hai tia đối nhau không?',
          hint: 'Vẽ tia Ax hướng sang phải, chấm C trên Ax, rồi từ C hướng tiếp về phía x để chấm điểm B!',
          steps: [
            '<strong>Bước 1 (Xác định thứ tự):</strong> C nằm trên tia Ax, còn B nằm trên tia Cx (từ C đi tiếp ra phía x, xa gốc A hơn) ⇒ thứ tự từ gốc A là <strong>A — C — B</strong>.',
            '<strong>Bước 2 (Kết luận):</strong> Điểm <strong>C nằm giữa A và B</strong>. Hai tia <strong>CA</strong> (hướng sang trái) và <strong>Cx</strong> (hướng sang phải, trùng tia CB) chung gốc C và tạo thành đường thẳng AB ⇒ <strong>CA và Cx là hai tia đối nhau</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm tia AB và tia BA là giống nhau (hoặc là hai tia đối nhau)', wrong: 'Cho rằng tia AB giống tia BA, hoặc gọi tia AB và tia BA là hai tia đối nhau vì ngược chiều.', right: 'Tia AB có <strong>gốc A</strong>, tia BA có <strong>gốc B</strong> — chúng <strong>khác gốc</strong> nên KHÔNG trùng nhau và cũng KHÔNG đối nhau!' },
        { title: 'Bẫy 2: Viết ngược tên gốc của tia ra phía sau', wrong: 'Gọi tia gốc O đi về phía x là "tia xO".', right: 'Quy ước bắt buộc: <strong>tên điểm gốc luôn đứng đầu tiên</strong>, phía kéo dài viết sau ⇒ phải viết là <strong>tia Ox</strong>.' }
      ],
      quickCheck: [
        { q: 'Trên đường thẳng xy lấy ba điểm A, B, C theo thứ tự từ trái sang phải. Cặp tia nào sau đây là hai tia đối nhau?', opts: ['Tia AB và tia BA', 'Tia BA và tia BC', 'Tia AC và tia CA', 'Tia Ax và tia By'], ans: 1, exp: 'Tia BA và tia BC có chung gốc B và hợp thành đường thẳng xy nên là hai tia đối nhau. Các cặp khác đều khác gốc!' },
        { q: 'Trên đường thẳng xy lấy đúng 3 điểm phân biệt A, B, C. Có tất cả bao nhiêu tia phân biệt trong hình?', opts: ['3 tia', '4 tia', '6 tia', '9 tia'], ans: 2, exp: 'Mỗi điểm trên đường thẳng là gốc của 2 tia đối nhau ⇒ 3 điểm tạo ra 3 · 2 = 6 tia phân biệt (Ax, Ay, Bx, By, Cx, Cy).' },
        { q: 'Hiện tượng Nhật thực xảy ra khi Mặt Trời, Mặt Trăng và Trái Đất thẳng hàng và thiên thể nào nằm giữa?', opts: ['Trái Đất nằm giữa Mặt Trời và Mặt Trăng', 'Mặt Trời nằm giữa Trái Đất và Mặt Trăng', 'Mặt Trăng nằm giữa Mặt Trời và Trái Đất', 'Ba thiên thể không thẳng hàng'], ans: 2, exp: 'Nhật thực xảy ra khi Mặt Trăng đi vào giữa Mặt Trời và Trái Đất (còn Nguyệt thực là Trái Đất nằm giữa Mặt Trời và Mặt Trăng).' }
      ]
    },

    /* ===================== BÀI 34 ===================== */
    {
      num: 'Bài 34',
      name: 'Đoạn thẳng. Độ dài đoạn thẳng',
      pages: 'tr. 51–54',
      core: '<strong>Đoạn thẳng AB</strong> (hay BA) bị giới hạn bởi hai đầu mút A và B. Mỗi đoạn thẳng có một độ dài dương. Khi điểm M nằm giữa hai điểm A và B thì <strong>AM + MB = AB</strong>.',
      example: 'Trên đoạn AC dài 6 cm, điểm B nằm giữa A và C với AB = 4 cm ⇒ BC = 6 − 4 = 2 cm.',
      hook: 'Khác với đường thẳng kéo dài vô tận hay tia chỉ có 1 gốc, <strong>đoạn thẳng AB</strong> giống cây bút chì hay chiếc đũa có <strong>đủ 2 đầu mút A, B</strong> nên ta đo được chính xác độ dài (chính là khoảng cách giữa A và B).',
      whenUsed: 'Nhận biết & đếm số đoạn thẳng · Đo độ dài bằng thước thẳng (kể cả thước bị gãy đầu 0) · So sánh hai đoạn thẳng · Dùng công thức cộng độ dài AM + MB = AB tìm đoạn chưa biết.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Đoạn thẳng AB dài 6 cm với điểm M nằm giữa chia thành AM = 4 cm và MB = 2 cm">' +
          '<rect x="8" y="8" width="304" height="139" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="160" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">ĐOẠN THẲNG AB &amp; TÍNH CHẤT CỘNG ĐỘ DÀI</text>' +
          '<line x1="18" y1="68" x2="46" y2="68" stroke="var(--muted)" stroke-width="2" stroke-dasharray="4 4"/>' +
          '<line x1="274" y1="68" x2="302" y2="68" stroke="var(--muted)" stroke-width="2" stroke-dasharray="4 4"/>' +
          '<line x1="46" y1="68" x2="198" y2="68" stroke="var(--page-accent)" stroke-width="4.5"/>' +
          '<line x1="198" y1="68" x2="274" y2="68" stroke="var(--ok)" stroke-width="4.5"/>' +
          '<circle cx="46" cy="68" r="5" fill="var(--ink)"/><text x="46" y="51" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">A (mút)</text>' +
          '<circle cx="198" cy="68" r="5.5" fill="var(--active-beacon)"/><text x="198" y="51" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">M (giữa)</text>' +
          '<circle cx="274" cy="68" r="5" fill="var(--ink)"/><text x="274" y="51" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">B (mút)</text>' +
          '<text x="122" y="87" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">AM = 4 cm</text>' +
          '<text x="236" y="87" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ok)">MB = 2 cm</text>' +
          '<path d="M 46 93 L 46 103 L 274 103 L 274 93" fill="none" stroke="var(--muted)" stroke-width="1.6"/>' +
          '<rect x="36" y="111" width="248" height="27" rx="7" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="160" y="129" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">AB = AM + MB = 4 + 2 = 6 cm</text>' +
        '</svg>',
      points: [
        { label: 'Đoạn thẳng AB & Hai đầu mút', body: '<strong>Đoạn thẳng AB</strong> (hay <strong>BA</strong>) là hình gồm hai điểm A, B cùng tất cả các điểm nằm giữa A và B. Hai điểm A, B được gọi là <strong>hai đầu mút</strong> (hay mút) của đoạn thẳng AB.' },
        { label: 'Độ dài đoạn thẳng & Khoảng cách', body: 'Mỗi đoạn thẳng có một <strong>độ dài</strong> biểu diễn bởi một số dương (kèm đơn vị mm, cm, dm, m, km…). Độ dài đoạn thẳng AB còn gọi là <strong>khoảng cách giữa hai điểm A và B</strong> (khoảng cách giữa hai điểm trùng nhau bằng <strong>0</strong>).' },
        { label: 'So sánh hai đoạn thẳng', body: 'So sánh hai đoạn thẳng bằng cách so sánh độ dài của chúng (đã đổi về <strong>cùng đơn vị đo</strong>): bằng nhau viết <strong>AB = EG</strong> (đánh dấu số gạch ngắn giống nhau trên hình); ngắn hơn viết <strong>AB &lt; CD</strong>; dài hơn viết <strong>CD &gt; AB</strong>.' },
        { label: 'Tính chất cộng độ dài khi có điểm nằm giữa', body: 'Nếu điểm <strong>M nằm giữa hai điểm A và B</strong> thì <strong>AM + MB = AB</strong>. Nhờ đó ta tìm được đoạn còn lại (<strong>MB = AB − AM</strong>) và đo được đoạn dài hơn thước bằng cách nối hai lần đo.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Tính độ dài khi có điểm nằm giữa & So sánh đoạn thẳng',
          problem: 'Cho điểm B nằm giữa hai điểm A và C. Biết AC = 9 cm và AB = 3,5 cm. Tính độ dài đoạn thẳng BC rồi so sánh hai đoạn thẳng AB và BC.',
          hint: 'Viết ngay đẳng thức cộng đoạn thẳng khi B nằm giữa A và C: AB + BC = AC, rồi thay số tìm BC!',
          steps: [
            '<strong>Bước 1 (Áp dụng tính chất cộng):</strong> Vì điểm <strong>B nằm giữa A và C</strong> nên ta có: <strong>AB + BC = AC</strong>.',
            '<strong>Bước 2 (Tính BC):</strong> 3,5 + BC = 9 ⇒ BC = 9 − 3,5 = <strong>5,5 (cm)</strong>.',
            '<strong>Bước 3 (So sánh):</strong> Vì 3,5 cm &lt; 5,5 cm nên <strong>AB &lt; BC</strong> (đoạn AB ngắn hơn đoạn BC).'
          ]
        },
        {
          type: 'Dạng 2 · Tính độ dài khi dùng thước bị gãy đầu 0 (SGK 8.11)',
          problem: 'Việt dùng một chiếc thước bị gãy mất một mẩu để đo đoạn thẳng AB. Việt đặt điểm A trùng với vạch 3 cm thì thấy điểm B trùng với vạch 12 cm. Em hãy tính độ dài đoạn thẳng AB.',
          hint: 'Khi không đặt đầu mút tại vạch 0, độ dài đoạn thẳng bằng hiệu số vạch lớn trừ số vạch nhỏ!',
          steps: [
            '<strong>Bước 1:</strong> Trên cùng chiếc thước thẳng, đầu mút A ứng với vạch 3 cm, đầu mút B ứng với vạch 12 cm.',
            '<strong>Bước 2:</strong> Độ dài đoạn thẳng AB là: <strong>AB = 12 − 3 = 9 (cm)</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Đếm số đoạn thẳng tạo từ n điểm phân biệt (SGK Luyện tập 1)',
          problem: 'Cho 4 điểm phân biệt A, B, C, D (trong đó A, B, C thẳng hàng). Kể tên và đếm tất cả các đoạn thẳng có hai đầu mút là hai trong 4 điểm đã cho.',
          hint: 'Khác với đường thẳng, dù A, B, C thẳng hàng thì đoạn AB, BC và AC vẫn là 3 đoạn thẳng khác nhau vì khác cặp đầu mút!',
          steps: [
            '<strong>Bước 1 (Liệt kê theo thứ tự chữ cái):</strong> Nối từ A được <strong>AB, AC, AD</strong> (3 đoạn); nối tiếp từ B được <strong>BC, BD</strong> (2 đoạn); nối tiếp từ C được <strong>CD</strong> (1 đoạn).',
            '<strong>Bước 2 (Kết luận):</strong> Có tất cả 3 + 2 + 1 = <strong>6 đoạn thẳng</strong> (công thức cho n điểm luôn là <strong>n · (n − 1) : 2</strong>).'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Quên đổi cùng đơn vị đo trước khi so sánh hoặc cộng/trừ', wrong: 'Thấy AB = 4 cm và CD = 23 mm liền kết luận AB < CD vì 4 < 23.', right: 'Phải đổi về cùng đơn vị: AB = 4 cm = <strong>40 mm</strong> &gt; 23 mm ⇒ <strong>AB &gt; CD</strong>!' },
        { title: 'Bẫy 2: Dùng AM + MB = AB khi chưa kiểm tra M có nằm giữa A, B hay không', wrong: 'Biết AB = 7 cm, AM = 3 cm liền tính ngay MB = 7 − 3 = 4 cm dù đề chưa nói M nằm giữa A và B.', right: 'Nếu M nằm trên tia đối của tia AB thì A nằm giữa M và B, lúc đó MB = 7 + 3 = 10 cm! Luôn xác định rõ <strong>điểm nằm giữa</strong> trước.' }
      ],
      quickCheck: [
        { q: 'Điểm M nằm giữa hai điểm A và B. Biết AM = 4,5 cm và AB = 11 cm. Độ dài đoạn thẳng MB là:', opts: ['15,5 cm', '6,5 cm', '7,5 cm', '5,5 cm'], ans: 1, exp: 'Vì M nằm giữa A và B nên AM + MB = AB ⇒ MB = 11 − 4,5 = 6,5 cm.' },
        { q: 'Đặt thước thẳng đo đoạn thẳng PQ sao cho điểm P trùng vạch 2,5 cm và điểm Q trùng vạch 9 cm. Độ dài đoạn PQ bằng:', opts: ['9 cm', '11,5 cm', '6,5 cm', '7,5 cm'], ans: 2, exp: 'Độ dài đoạn PQ bằng hiệu hai vạch đo: 9 − 2,5 = 6,5 cm.' },
        { q: 'Trên một đường thẳng lấy 4 điểm phân biệt A, B, C, D. Số đoạn thẳng có hai đầu mút là hai trong 4 điểm đó là:', opts: ['3 đoạn thẳng', '4 đoạn thẳng', '6 đoạn thẳng', '12 đoạn thẳng'], ans: 2, exp: 'Các đoạn thẳng phân biệt là AB, AC, AD, BC, BD, CD ⇒ có tất cả (4 · 3) : 2 = 6 đoạn thẳng.' }
      ]
    },

    /* ===================== BÀI 35 ===================== */
    {
      num: 'Bài 35',
      name: 'Trung điểm của đoạn thẳng',
      pages: 'tr. 55–56',
      core: 'Điểm I là <strong>trung điểm của đoạn thẳng AB</strong> khi thỏa mãn ĐỦ 2 điều kiện: <strong>(1) I nằm giữa A và B</strong>, và <strong>(2) IA = IB</strong>. Khi đó <strong>IA = IB = AB : 2</strong>.',
      example: 'M là trung điểm đoạn AB = 8 cm ⇒ MA = MB = 8 : 2 = 4 cm.',
      hook: 'Hãy nhớ chiếc <strong>bập bênh cân bằng</strong>: trụ đỡ phải đặt đúng ở <strong>trung điểm</strong> của thanh gỗ — vừa nằm ngay giữa hai đầu mút, vừa chia thanh gỗ thành hai nửa <strong>dài bằng hệt nhau</strong>!',
      whenUsed: 'Tính nửa đoạn hoặc cả đoạn khi biết trung điểm · Bài toán trung điểm lồng nhau (trung điểm của một nửa) · Chứng minh điểm là trung điểm (dạng tự luận trọng tâm thi HK2).',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Trung điểm I của đoạn thẳng AB thỏa mãn đủ 2 điều kiện: I nằm giữa A, B và IA = IB = AB chia 2">' +
          '<rect x="8" y="8" width="304" height="84" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="160" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ok)">I LÀ TRUNG ĐIỂM CỦA ĐOẠN THẲNG AB</text>' +
          '<line x1="42" y1="50" x2="278" y2="50" stroke="var(--page-accent)" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="97" y1="58" x2="105" y2="42" stroke="var(--ok)" stroke-width="2.6"/>' +
          '<line x1="215" y1="58" x2="223" y2="42" stroke="var(--ok)" stroke-width="2.6"/>' +
          '<circle cx="42" cy="50" r="5" fill="var(--ink)"/><text x="42" y="70" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">A</text>' +
          '<circle cx="160" cy="50" r="6" fill="var(--ok)"/><text x="160" y="70" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ok)">I</text>' +
          '<circle cx="278" cy="50" r="5" fill="var(--ink)"/><text x="278" y="70" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">B</text>' +
          '<text x="101" y="83" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">IA = AB : 2</text>' +
          '<text x="219" y="83" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">IB = AB : 2</text>' +
          '<rect x="8" y="100" width="148" height="46" rx="9" fill="var(--page-accent-soft)" stroke="var(--page-accent)"/>' +
          '<text x="82" y="119" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">✓ ĐIỀU KIỆN 1</text>' +
          '<text x="82" y="137" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">I nằm giữa A và B</text>' +
          '<rect x="164" y="100" width="148" height="46" rx="9" fill="var(--page-accent-soft)" stroke="var(--ok)"/>' +
          '<text x="238" y="119" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ok)">✓ ĐIỀU KIỆN 2</text>' +
          '<text x="238" y="137" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">IA = IB = AB : 2</text>' +
        '</svg>',
      points: [
        { label: 'Định nghĩa Trung điểm (Đủ ĐÚNG 2 điều kiện)', body: 'Điểm <strong>I</strong> là <strong>trung điểm của đoạn thẳng AB</strong> nếu thỏa mãn cả 2 ý: • <strong>(1) I nằm giữa hai điểm A và B</strong> (tức IA + IB = AB), VÀ • <strong>(2) I cách đều A và B</strong> (tức <strong>IA = IB</strong>).' },
        { label: 'Công thức tính nhanh 2 chiều', body: 'Khi I là trung điểm của đoạn thẳng AB: • Biết cả đoạn AB ⇒ <strong>IA = IB = AB : 2</strong>. • Biết nửa đoạn IA (hoặc IB) ⇒ <strong>AB = 2 · IA = 2 · IB</strong>.' },
        { label: 'Cách xác định trung điểm trong thực tế', body: '• <strong>Bằng thước có vạch chia:</strong> đo AB, tính AB : 2 rồi chấm điểm M trên đoạn AB cách đầu mút A đúng bằng AB : 2. • <strong>Bằng sợi dây:</strong> gấp đôi sợi dây sao cho hai đầu trùng khít nhau, nếp gấp chính là trung điểm!' },
        { label: 'Chuẩn trình bày chứng minh trung điểm', body: 'Khi đề yêu cầu chứng minh M là trung điểm AB, <strong>tuyệt đối không chỉ viết MA = MB</strong>! Bắt buộc viết rõ đủ 2 dòng: <em>(1) M nằm giữa A và B</em> và <em>(2) MA = MB</em> ⇒ kết luận M là trung điểm AB.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Trung điểm của trung điểm (SGK Luyện tập & 8.17)',
          problem: 'Cho đoạn thẳng AB, gọi C là trung điểm của AB và D là trung điểm của AC. Biết CD = 2 cm, hãy tính độ dài đoạn thẳng AB.',
          hint: 'Đi ngược từ đoạn nhỏ nhất CD: tính AC trước (gấp đôi CD), rồi tính AB (gấp đôi AC)!',
          steps: [
            '<strong>Bước 1 (Tính AC):</strong> Vì D là trung điểm của đoạn thẳng AC nên <strong>AC = 2 · CD = 2 · 2 = 4 (cm)</strong>.',
            '<strong>Bước 2 (Tính AB):</strong> Vì C là trung điểm của đoạn thẳng AB nên <strong>AB = 2 · AC = 2 · 4 = 8 (cm)</strong>.',
            '<strong>Kết luận:</strong> Độ dài đoạn thẳng AB bằng <strong>8 cm</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Chứng minh một điểm là trung điểm (Chuẩn barem thi HK2)',
          problem: 'Trên tia Ox lấy hai điểm A và B sao cho OA = 3 cm, OB = 6 cm. Chứng tỏ điểm A là trung điểm của đoạn thẳng OB.',
          hint: 'Cần trình bày đủ 2 ý: (1) A nằm giữa O và B (nhờ OA < OB trên tia Ox); (2) tính AB rồi so sánh OA = AB.',
          steps: [
            '<strong>Bước 1 (Chứng minh nằm giữa):</strong> Trên tia Ox có <strong>OA = 3 cm &lt; OB = 6 cm</strong> nên điểm <strong>A nằm giữa hai điểm O và B</strong>.',
            '<strong>Bước 2 (Tính AB &amp; so sánh):</strong> Vì A nằm giữa O và B nên OA + AB = OB ⇒ AB = 6 − 3 = <strong>3 (cm)</strong>. Do đó <strong>OA = AB (= 3 cm)</strong>.',
            '<strong>Bước 3 (Kết luận đủ 2 ý):</strong> Vì điểm A nằm giữa O, B và OA = AB nên <strong>A là trung điểm của đoạn thẳng OB</strong> (đpcm).'
          ]
        },
        {
          type: 'Dạng 3 · Bài toán thực tế (Vòng quay mặt trời — SGK tr. 56)',
          problem: 'Vòng quay mặt trời trong khu vui chơi có điểm cao nhất là 60 m, điểm thấp nhất là 6 m (so với mặt đất). Hỏi trục của vòng quay nằm ở độ cao bao nhiêu mét?',
          hint: 'Trục nằm chính giữa điểm thấp nhất (6 m) và điểm cao nhất (60 m) — tính đường kính trước rồi chia đôi cộng với 6 m!',
          steps: [
            '<strong>Bước 1 (Khoảng cách từ điểm thấp nhất đến cao nhất):</strong> 60 − 6 = <strong>54 (m)</strong>.',
            '<strong>Bước 2 (Khoảng cách từ điểm thấp nhất lên đến trục):</strong> Vì trục là trung điểm nên cách điểm thấp nhất: 54 : 2 = <strong>27 (m)</strong>.',
            '<strong>Bước 3 (Độ cao của trục so với mặt đất):</strong> 6 + 27 = <strong>33 (m)</strong> (kiểm tra nhanh: (60 + 6) : 2 = 33 m ✓).'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Quên điều kiện "nằm giữa" khi chứng minh trung điểm', wrong: 'Chỉ chứng minh MA = MB = 5 cm rồi vội kết luận M là trung điểm của AB.', right: 'Nếu A, M, B tạo thành tam giác cân tại M thì vẫn có MA = MB nhưng M <strong>không nằm trên AB</strong>! Phải có đủ 2 ý: <strong>nằm giữa</strong> và <strong>MA = MB</strong>.' },
        { title: 'Bẫy 2: Nhầm chia 2 thay vì nhân 2 khi biết nửa đoạn', wrong: 'Biết trung điểm I của AB cách mút A một khoảng 4,5 cm lại chia đôi ra AB = 2,25 cm.', right: 'IA mới là <strong>nửa đoạn</strong> ⇒ cả đoạn AB phải <strong>gấp đôi</strong>: AB = 2 · 4,5 = <strong>9 cm</strong>!' }
      ],
      quickCheck: [
        { q: 'Biết điểm I là trung điểm của đoạn thẳng AB và IA = 4,5 cm. Độ dài đoạn thẳng AB bằng:', opts: ['2,25 cm', '4,5 cm', '9 cm', '13,5 cm'], ans: 2, exp: 'I là trung điểm AB nên AB = 2 · IA = 2 · 4,5 = 9 cm.' },
        { q: 'Cho đoạn thẳng PQ = 12 cm. Gọi E là trung điểm của PQ và F là trung điểm của PE. Độ dài đoạn thẳng EF là:', opts: ['6 cm', '3 cm', '4 cm', '2 cm'], ans: 1, exp: 'E là trung điểm PQ ⇒ PE = 12 : 2 = 6 cm. F là trung điểm PE ⇒ EF = 6 : 2 = 3 cm.' },
        { q: 'Điều kiện nào sau đây ĐỦ để khẳng định điểm M là trung điểm của đoạn thẳng AB?', opts: ['MA = MB', 'M nằm giữa hai điểm A và B', 'MA + MB = AB', 'M nằm giữa hai điểm A, B và MA = MB'], ans: 3, exp: 'Trung điểm M bắt buộc thỏa mãn ĐỒNG THỜI cả hai điều kiện: nằm giữa A, B và cách đều A, B (MA = MB).' }
      ]
    },

    /* ===================== BÀI 36 ===================== */
    {
      num: 'Bài 36',
      name: 'Góc',
      pages: 'tr. 58–60',
      core: '<strong>Góc</strong> là hình gồm <strong>hai tia chung gốc</strong>: gốc chung là <strong>đỉnh</strong>, hai tia là <strong>hai cạnh</strong>. Khi ghi ∠xOy, <strong>đỉnh O luôn ở giữa</strong>. Hai cạnh là hai tia đối nhau tạo thành <strong>góc bẹt</strong>.',
      example: '∠xOy (hay ∠AOB, ∠O) có đỉnh O, hai cạnh Ox, Oy; điểm M nằm trong góc xOy (không nằm trên cạnh).',
      hook: 'Mở hai chân chiếc <strong>compa</strong> hay ngắm <strong>góc sút bóng đá</strong> hướng tới hai cột khung thành: điểm chụm lại là <strong>đỉnh</strong>, hai đường mở rộng ra là <strong>hai cạnh</strong>, phần khoảng trống kẹp giữa hai cạnh chứa các <strong>điểm trong của góc</strong>.',
      whenUsed: 'Đọc và viết ký hiệu góc chuẩn (đỉnh đứng giữa) · Xác định đỉnh và hai cạnh · Nhận biết góc bẹt · Xác định điểm trong / điểm ngoài góc · Đếm số góc tạo bởi n tia chung gốc.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ góc xOy với đỉnh O, hai cạnh Ox Oy, điểm trong M, điểm ngoài N và góc bẹt mIn">' +
          '<rect x="8" y="8" width="188" height="139" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="102" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">GÓC ∠xOy &amp; ĐIỂM TRONG</text>' +
          '<path d="M 34 118 L 166 118 L 142 40 Z" fill="var(--page-accent-soft)"/>' +
          '<path d="M 62 118 A 28 28 0 0 0 56.6 101.5" fill="none" stroke="var(--page-accent)" stroke-width="2.2"/>' +
          '<line x1="34" y1="118" x2="178" y2="118" stroke="var(--page-accent)" stroke-width="2.8" stroke-linecap="round"/>' +
          '<line x1="34" y1="118" x2="146" y2="38" stroke="var(--page-accent)" stroke-width="2.8" stroke-linecap="round"/>' +
          '<circle cx="34" cy="118" r="4.5" fill="var(--ink)"/>' +
          '<text x="23" y="131" font-size="12.5" font-weight="800" fill="var(--ink)">O</text>' +
          '<text x="176" y="133" text-anchor="end" font-size="12.5" font-weight="800" fill="var(--page-accent)">x</text>' +
          '<text x="151" y="42" font-size="12.5" font-weight="800" fill="var(--page-accent)">y</text>' +
          '<circle cx="112" cy="92" r="4.5" fill="var(--ok)"/><text x="120" y="96" font-size="11.5" font-weight="800" fill="var(--ok)">M (trong)</text>' +
          '<circle cx="52" cy="58" r="4.5" fill="var(--active-beacon)"/><text x="60" y="62" font-size="11.5" font-weight="800" fill="var(--active-beacon)">N (ngoài)</text>' +
          '<text x="102" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Đỉnh O viết ở giữa: ∠xOy</text>' +
          '<rect x="204" y="8" width="108" height="139" rx="10" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="258" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--active-beacon)">GÓC BẸT</text>' +
          '<path d="M 236 86 A 22 22 0 0 1 280 86 Z" fill="var(--page-accent-soft)" stroke="var(--active-beacon)" stroke-width="2"/>' +
          '<line x1="214" y1="86" x2="302" y2="86" stroke="var(--ink)" stroke-width="2.8" stroke-linecap="round"/>' +
          '<circle cx="258" cy="86" r="4.5" fill="var(--active-beacon)"/>' +
          '<text x="218" y="104" font-size="12" font-weight="800" fill="var(--ink)">m</text>' +
          '<text x="258" y="104" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">I</text>' +
          '<text x="296" y="104" font-size="12" font-weight="800" fill="var(--ink)">n</text>' +
          '<text x="258" y="125" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">2 tia Im, In</text>' +
          '<text x="258" y="140" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--active-beacon)">đối nhau</text>' +
        '</svg>',
      points: [
        { label: 'Định nghĩa Góc, Đỉnh & Hai cạnh', body: '<strong>Góc</strong> là hình gồm <strong>hai tia chung gốc</strong>. Gốc chung là <strong>đỉnh</strong> của góc; hai tia là <strong>hai cạnh</strong> của góc. Ta thường vẽ một vòng cung nhỏ nối hai cạnh gần đỉnh để đánh dấu góc.' },
        { label: 'Cách gọi tên & Ký hiệu góc chuẩn', body: 'Góc tạo bởi hai tia Ox, Oy ký hiệu là <strong>∠xOy</strong> (hoặc <strong>∠yOx</strong>). Nếu A ∈ Ox, B ∈ Oy thì còn viết <strong>∠AOB</strong>, <strong>∠BOA</strong> (hoặc viết gọn <strong>∠O</strong> nếu tại đỉnh O chỉ có 1 góc). <strong>Luật vàng: tên ĐỈNH luôn đứng giữa!</strong>' },
        { label: 'Góc bẹt', body: 'Khi hai cạnh Ox và Oy là <strong>hai tia đối nhau</strong> (hợp thành một đường thẳng), ta có <strong>góc bẹt ∠xOy</strong>. Mỗi điểm nằm trên một đường thẳng đều tạo ra một góc bẹt tại điểm đó.' },
        { label: 'Điểm trong của một góc', body: 'Với góc xOy (không phải góc bẹt), điểm M nằm ở miền kẹp giữa hai tia Ox và Oy gọi là <strong>điểm trong</strong> của góc xOy. <strong>Lưu ý:</strong> Các điểm nằm <strong>trên hai cạnh</strong> của góc hoặc nằm bên ngoài <strong>KHÔNG</strong> phải là điểm trong!' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Đọc tên góc, đỉnh, cạnh & chỉ ra góc bẹt (SGK Luyện tập 1)',
          problem: 'Vẽ đường thẳng xy, lấy điểm A thuộc xy và điểm B không thuộc xy, rồi nối A với B. a) Kể tên tất cả các góc có đỉnh A trong hình. b) Trong các góc đó, góc nào là góc bẹt?',
          hint: 'Tại điểm A có 3 tia chung gốc: Ax, Ay và AB. Ghép từng cặp 2 tia ta được đủ 3 góc đỉnh A!',
          steps: [
            '<strong>Bước 1 (Tìm các tia chung gốc A):</strong> Tại đỉnh A có 3 tia là <strong>Ax, Ay, AB</strong>.',
            '<strong>Bước 2 (Kể tên 3 góc đỉnh A):</strong> Ghép từng cặp tia ta có 3 góc: <strong>∠xAB</strong> (cạnh Ax, AB), <strong>∠yAB</strong> (cạnh Ay, AB) và <strong>∠xAy</strong> (cạnh Ax, Ay).',
            '<strong>Bước 3 (Chỉ ra góc bẹt):</strong> Vì A thuộc đường thẳng xy nên hai tia <strong>Ax và Ay đối nhau</strong> ⇒ <strong>∠xAy là góc bẹt</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Nhận biết điểm trong của góc (Mặt đồng hồ — SGK 8.27)',
          problem: 'Khi đồng hồ chỉ đúng 8 giờ 15 phút, trong các vạch chỉ số từ 1 đến 12, những vạch số nào nằm trong góc tạo bởi kim giờ và kim phút?',
          hint: 'Lúc 8 giờ 15 phút, kim phút chỉ đúng số 3, còn kim giờ đã đi quá số 8 một chút (nằm giữa số 8 và số 9)!',
          steps: [
            '<strong>Bước 1 (Vị trí hai kim):</strong> Kim phút chỉ đúng <strong>vạch số 3</strong>; kim giờ nằm giữa <strong>số 8 và số 9</strong>.',
            '<strong>Bước 2 (Xác định các vạch ở miền trong góc):</strong> Đi theo chiều kim đồng hồ từ số 3 đến kim giờ (phần góc nhỏ hơn góc bẹt), ta đi qua các vạch số <strong>4, 5, 6, 7, 8</strong>.',
            '<strong>Kết luận:</strong> Các vạch số nằm trong góc là <strong>4; 5; 6; 7; 8</strong> (vạch số 3 nằm ngay trên kim phút nên không tính là điểm trong!).'
          ]
        },
        {
          type: 'Dạng 3 · Đếm số góc tạo bởi n tia chung gốc (SGK 8.28)',
          problem: 'Cho 4 tia chung gốc Oa, Ob, Oc, Od phân biệt. Hỏi có tất cả bao nhiêu góc có hai cạnh là hai trong 4 tia đã cho?',
          hint: 'Cứ ghép 2 tia chung gốc khác nhau ta được 1 góc — áp dụng đúng cách liệt kê theo thứ tự hoặc công thức n · (n − 1) : 2!',
          steps: [
            '<strong>Bước 1 (Liệt kê theo thứ tự):</strong> Ghép Oa với 3 tia còn lại được <strong>∠aOb, ∠aOc, ∠aOd</strong> (3 góc); ghép Ob với Oc, Od được <strong>∠bOc, ∠bOd</strong> (2 góc); ghép Oc với Od được <strong>∠cOd</strong> (1 góc).',
            '<strong>Bước 2 (Kết luận):</strong> Có tất cả 3 + 2 + 1 = <strong>6 góc</strong> (tổng quát với n tia chung gốc: <strong>n · (n − 1) : 2</strong> góc).'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Viết nhầm thứ tự đỉnh góc ra đầu hoặc cuối', wrong: 'Góc có đỉnh M và hai cạnh Mx, My nhưng viết ký hiệu là ∠Mxy hoặc ∠xyM.', right: 'Chữ cái chỉ <strong>đỉnh luôn phải đặt ở chính giữa</strong> ⇒ viết đúng là <strong>∠xMy</strong> (hoặc <strong>∠yMx</strong>).' },
        { title: 'Bẫy 2: Tính cả điểm nằm trên cạnh góc là điểm trong của góc', wrong: 'Thấy điểm A thuộc tia Ox của góc xOy rồi liệt kê A là điểm trong của góc xOy.', right: 'Theo SGK, <strong>các điểm nằm trên hai cạnh của góc KHÔNG phải là điểm trong</strong> của góc đó!' }
      ],
      quickCheck: [
        { q: 'Góc tạo bởi hai tia chung gốc Em và En có ký hiệu viết ĐÚNG là:', opts: ['∠Emn', '∠mnE', '∠mEn', '∠Emm'], ans: 2, exp: 'Gốc chung E là đỉnh của góc nên chữ E bắt buộc đứng ở chính giữa: ∠mEn (hoặc ∠nEm).' },
        { q: 'Cho 3 tia chung gốc Oa, Ob, Oc phân biệt (không có hai tia nào đối nhau). Có tất cả bao nhiêu góc được tạo thành?', opts: ['2 góc', '3 góc', '4 góc', '6 góc'], ans: 1, exp: 'Có đúng 3 góc là ∠aOb, ∠bOc và ∠aOc (công thức: 3 · 2 : 2 = 3 góc).' },
        { q: 'Phát biểu nào sau đây là SAI về góc xOy (không phải góc bẹt)?', opts: ['Đỉnh của góc là điểm O', 'Hai cạnh của góc là tia Ox và tia Oy', 'Điểm A thuộc tia Ox (A ≠ O) là điểm trong của góc xOy', '∠xOy và ∠yOx là cùng một góc'], ans: 2, exp: 'Các điểm nằm trên hai cạnh của góc không được gọi là điểm trong của góc.' }
      ]
    },

    /* ===================== BÀI 37 ===================== */
    {
      num: 'Bài 37',
      name: 'Số đo góc',
      pages: 'tr. 61–64',
      core: 'Mỗi góc có một số đo không vượt quá <strong>180°</strong>. Phân loại 4 góc đặc biệt: <strong>Nhọn</strong> (0° &lt; α &lt; 90°) · <strong>Vuông</strong> (α = 90°) · <strong>Tù</strong> (90° &lt; α &lt; 180°) · <strong>Bẹt</strong> (α = 180°).',
      example: '∠A = 63° (nhọn), ∠C = 90° (vuông), ∠B = 135° (tù), ∠D = 180° (bẹt).',
      hook: 'Chiếc <strong>thước đo góc</strong> là nửa hình tròn chia đều 180 vạch (mỗi vạch là <strong>1°</strong>). Chỉ cần đặt tâm thước khớp đỉnh O, căn 1 cạnh về vạch 0° và so kết quả với mốc vàng <strong>90°</strong> (góc vuông) là phân loại được ngay mọi góc!',
      whenUsed: 'Đặt thước đo góc & đọc đúng vòng cung · So sánh hai góc bằng số đo · Phân loại 4 góc đặc biệt (nhọn, vuông, tù, bẹt) · Tính nhanh góc tạo bởi kim giờ và kim phút lúc giờ đúng.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Bốn loại góc đặc biệt: góc nhọn nhỏ hơn 90 độ, góc vuông 90 độ, góc tù từ 90 đến 180 độ và góc bẹt 180 độ">' +
          '<rect x="6" y="10" width="74" height="135" rx="9" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="43" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--page-accent)">NHỌN</text>' +
          '<line x1="20" y1="96" x2="20" y2="50" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="3 3"/>' +
          '<path d="M 38 96 A 18 18 0 0 0 33 84 L 20 96 Z" fill="var(--page-accent-soft)"/>' +
          '<path d="M 38 96 A 18 18 0 0 0 33 84" fill="none" stroke="var(--page-accent)" stroke-width="1.8"/>' +
          '<line x1="20" y1="96" x2="68" y2="96" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/>' +
          '<line x1="20" y1="96" x2="54" y2="64" stroke="var(--page-accent)" stroke-width="2.6" stroke-linecap="round"/>' +
          '<circle cx="20" cy="96" r="3.5" fill="var(--ink)"/>' +
          '<text x="43" y="121" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">0° &lt; α &lt; 90°</text>' +
          '<text x="43" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">&lt; góc vuông</text>' +
          '<rect x="84" y="10" width="74" height="135" rx="9" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="121" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ok)">VUÔNG</text>' +
          '<rect x="100" y="82" width="14" height="14" fill="var(--page-accent-soft)" stroke="var(--ok)" stroke-width="1.8"/>' +
          '<line x1="100" y1="96" x2="146" y2="96" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/>' +
          '<line x1="100" y1="96" x2="100" y2="50" stroke="var(--ok)" stroke-width="2.6" stroke-linecap="round"/>' +
          '<circle cx="100" cy="96" r="3.5" fill="var(--ink)"/>' +
          '<text x="121" y="121" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ok)">α = 90°</text>' +
          '<text x="121" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">góc ê-ke</text>' +
          '<rect x="162" y="10" width="74" height="135" rx="9" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="199" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--active-beacon)">TÙ</text>' +
          '<line x1="196" y1="96" x2="196" y2="50" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="3 3"/>' +
          '<path d="M 212 96 A 16 16 0 0 0 185 84 L 196 96 Z" fill="var(--page-accent-soft)"/>' +
          '<path d="M 212 96 A 16 16 0 0 0 185 84" fill="none" stroke="var(--active-beacon)" stroke-width="1.8"/>' +
          '<line x1="196" y1="96" x2="229" y2="96" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/>' +
          '<line x1="196" y1="96" x2="171" y2="66" stroke="var(--active-beacon)" stroke-width="2.6" stroke-linecap="round"/>' +
          '<circle cx="196" cy="96" r="3.5" fill="var(--ink)"/>' +
          '<text x="199" y="120" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">90° &lt; α</text>' +
          '<text x="199" y="135" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">&lt; 180°</text>' +
          '<rect x="240" y="10" width="74" height="135" rx="9" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<text x="277" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">BẸT</text>' +
          '<path d="M 293 96 A 16 16 0 0 0 261 96 Z" fill="var(--page-accent-soft)" stroke="var(--ink)" stroke-width="1.8"/>' +
          '<line x1="248" y1="96" x2="306" y2="96" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round"/>' +
          '<circle cx="277" cy="96" r="3.5" fill="var(--active-beacon)"/>' +
          '<text x="277" y="121" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">α = 180°</text>' +
          '<text x="277" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">2 tia đối</text>' +
        '</svg>',
      points: [
        { label: 'Cách đo góc bằng thước đo góc (3 bước chuẩn)', body: '• <strong>Bước 1:</strong> Đặt <strong>tâm thước</strong> trùng đỉnh O của góc. • <strong>Bước 2:</strong> Căn một cạnh (tia Ox) đi qua <strong>vạch 0°</strong> của một vòng cung. • <strong>Bước 3:</strong> Đọc số đo tại cạnh kia (tia Oy) trên <strong>đúng vòng cung có vạch 0° vừa chọn</strong>!' },
        { label: 'Số đo góc & So sánh hai góc', body: 'Mỗi góc có một số đo xác định, <strong>không vượt quá 180°</strong> (đơn vị: <strong>độ</strong>, ký hiệu <strong>°</strong>). Ta so sánh hai góc qua số đo của chúng: bằng nhau (<strong>∠xAy = ∠mCn</strong>), lớn hơn (<strong>&gt;</strong>) hoặc nhỏ hơn (<strong>&lt;</strong>).' },
        { label: '4 loại góc đặc biệt (Theo mốc 90° & 180°)', body: '• <strong>Góc nhọn:</strong> 0° &lt; α &lt; 90° (nhỏ hơn góc vuông). • <strong>Góc vuông:</strong> α = 90° (đánh dấu ô vuông ở đỉnh). • <strong>Góc tù:</strong> 90° &lt; α &lt; 180°. • <strong>Góc bẹt:</strong> α = 180°. <em>(Góc 0° lúc 12 giờ gọi là góc không.)</em>' },
        { label: 'Mẹo tính góc kim đồng hồ lúc giờ đúng', body: 'Mặt đồng hồ tròn 360° chia đều 12 khoảng số ⇒ <strong>mỗi khoảng giữa 2 số liền kề ứng với 30°</strong>. Lúc 2 giờ: 60° (nhọn) · 3 giờ hoặc 9 giờ: 90° (vuông) · 4 giờ hoặc 8 giờ: 120° (tù) · 6 giờ: 180° (bẹt).' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân loại & Sắp xếp góc theo số đo (SGK 8.31)',
          problem: 'Cho các góc: ∠A = 63°, ∠B = 91°, ∠C = 90°, ∠M = 135°, ∠N = 180°, ∠T = 179°. Hãy chỉ ra góc nhọn, góc vuông, góc tù, góc bẹt và sắp xếp theo thứ tự tăng dần.',
          hint: 'Đối chiếu từng góc với hai mốc chuẩn 90° và 180° (cẩn thận với 91° và 179°!).',
          steps: [
            '<strong>Bước 1 (Phân loại):</strong> • <strong>Góc nhọn (&lt; 90°):</strong> ∠A = 63°. • <strong>Góc vuông (= 90°):</strong> ∠C = 90°. • <strong>Góc tù (90° &lt; α &lt; 180°):</strong> ∠B = 91°, ∠M = 135°, ∠T = 179°. • <strong>Góc bẹt (= 180°):</strong> ∠N = 180°.',
            '<strong>Bước 2 (Sắp xếp tăng dần):</strong> <strong>∠A (63°) &lt; ∠C (90°) &lt; ∠B (91°) &lt; ∠M (135°) &lt; ∠T (179°) &lt; ∠N (180°)</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Đọc số đo góc đúng vòng cung trên thước (SGK H.8.51–8.52)',
          problem: 'Đặt tâm thước đo góc trùng đỉnh O của ∠mOn sao cho tia On đi qua vạch 0° ở vòng cung trong. Tia Om đi qua vạch ghi 50° ở vòng ngoài và 130° ở vòng trong. Hỏi ∠mOn bằng bao nhiêu độ và là góc gì?',
          hint: 'Tia On bắt đầu ở vạch 0° của vòng nào thì phải đọc tia Om ở đúng vòng đó!',
          steps: [
            '<strong>Bước 1 (Xác định vòng đọc):</strong> Tia On trùng vạch 0° của <strong>vòng trong</strong> nên phải đọc số đo tia Om trên <strong>vòng trong</strong>.',
            '<strong>Bước 2 (Kết luận):</strong> Trên vòng trong, tia Om chỉ vạch <strong>130°</strong> ⇒ <strong>∠mOn = 130°</strong> (kiểm chứng bằng mắt: góc mở rộng hơn 90° nên là <strong>góc tù</strong>).'
          ]
        },
        {
          type: 'Dạng 3 · Tính góc tạo bởi kim giờ và kim phút (SGK Vận dụng & 8.33)',
          problem: 'Tính số đo và gọi tên loại góc tạo bởi kim giờ và kim phút khi đồng hồ chỉ đúng: a) 2 giờ; b) 8 giờ; c) 6 giờ.',
          hint: 'Đếm số khoảng giờ ngắn nhất giữa hai kim (tối đa 6 khoảng vì góc ≤ 180°) rồi nhân với 30°!',
          steps: [
            '<strong>Câu a (2 giờ đúng):</strong> Giữa số 12 và số 2 có 2 khoảng ⇒ 2 · 30° = <strong>60°</strong> (<strong>góc nhọn</strong>).',
            '<strong>Câu b (8 giờ đúng):</strong> Đi đường ngắn nhất từ số 12 ngược về số 8 có 4 khoảng ⇒ 4 · 30° = <strong>120°</strong> (<strong>góc tù</strong>).',
            '<strong>Câu c (6 giờ đúng):</strong> Từ số 12 đến số 6 có 6 khoảng (hai kim đối nhau) ⇒ 6 · 30° = <strong>180°</strong> (<strong>góc bẹt</strong>).'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Đọc nhầm vòng cung ngoài và vòng cung trong trên thước đo góc', wrong: 'Tia Ox trùng vạch 0° vòng trong nhưng lại nhìn sang vòng ngoài đọc ra 50° cho một góc tù 130°.', right: 'Luôn kiểm tra theo 2 bước: <strong>đọc cùng vòng với vạch 0°</strong> + <strong>ước lượng bằng mắt</strong> (rộng hơn góc vuông thì chắc chắn &gt; 90°).' },
        { title: 'Bẫy 2: Nhầm góc 91° là góc vuông hoặc góc 179° là góc bẹt', wrong: 'Thấy 91° sát 90° nên gọi là góc vuông, hoặc 179° sát 180° nên gọi là góc bẹt.', right: 'Góc vuông phải <strong>đúng bằng 90°</strong>, góc bẹt phải <strong>đúng bằng 180°</strong>. Cả <strong>91°</strong> và <strong>179°</strong> đều là <strong>góc tù</strong>!' }
      ],
      quickCheck: [
        { q: 'Cho bốn góc có số đo: 45°, 90°, 91°, 179°. Trong các góc đó có bao nhiêu góc tù?', opts: ['1 góc tù', '2 góc tù', '3 góc tù', '0 góc tù'], ans: 1, exp: 'Góc tù thỏa mãn 90° < α < 180° ⇒ có 2 góc tù là 91° và 179° (45° là nhọn, 90° là vuông).' },
        { q: 'Sắp xếp 4 loại góc theo thứ tự số đo TĂNG DẦN (từ bé đến lớn) là:', opts: ['Góc vuông, góc nhọn, góc tù, góc bẹt', 'Góc nhọn, góc tù, góc vuông, góc bẹt', 'Góc nhọn, góc vuông, góc tù, góc bẹt', 'Góc bẹt, góc tù, góc vuông, góc nhọn'], ans: 2, exp: 'Thứ tự tăng dần: Góc nhọn (< 90°) < Góc vuông (90°) < Góc tù (90°–180°) < Góc bẹt (180°).' },
        { q: 'Lúc 8 giờ đúng, góc tạo bởi kim giờ và kim phút trên mặt đồng hồ có số đo và tên gọi là:', opts: ['120° (góc tù)', '240° (góc tù)', '90° (góc vuông)', '150° (góc tù)'], ans: 0, exp: 'Từ số 8 đến số 12 cách nhau 4 khoảng số, mỗi khoảng 30° ⇒ 4 · 30° = 120° (góc tù; số đo góc không vượt quá 180°).' }
      ]
    }
  ];
})();
