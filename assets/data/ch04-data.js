/**
 * assets/data/ch04-data.js — Dữ Liệu Ôn Nhanh 5 Phút Từng Bài (Chương IV · 3/3 Bài SGK Toán 6 KNTT)
 * Chuẩn sgk-to-web v4.1: 100% kiến thức & quy ước SGK · 3 Sơ đồ SVG · 9 Dạng bài Phiếu tối · 6 Bẫy · 9 Câu Mini-Check
 */
(function () {
  'use strict';
  window.TOAN6_CHAPTER_LESSONS = window.TOAN6_CHAPTER_LESSONS || {};

  window.TOAN6_CHAPTER_LESSONS.ch04 = [
    /* ===================== BÀI 18 ===================== */
    {
      num: 'Bài 18',
      name: 'Hình tam giác đều. Hình vuông. Hình lục giác đều',
      pages: 'tr. 77–82',
      core: 'Cả ba hình đều có <strong>các cạnh bằng nhau và các góc bằng nhau</strong>: Tam giác đều góc <strong>60°</strong>; Hình vuông góc <strong>90°</strong> (2 đường chéo bằng nhau); Lục giác đều ghép từ 6 tam giác đều, góc <strong>120°</strong> (3 đường chéo chính bằng nhau).',
      example: 'Hình lục giác đều cạnh 4 cm có 6 cạnh = 4 cm, mỗi góc = 120° và 3 đường chéo chính bằng nhau (= 8 cm).',
      hook: 'Hãy coi <strong>tam giác đều</strong>, <strong>hình vuông</strong> và <strong>lục giác đều</strong> là "bộ ba đa giác hoàn hảo": mọi cạnh đều tăm tắp, mọi góc bằng nhau y đúc — lát kín tổ ong hay nền nhà không chừa một kẽ hở nào!',
      whenUsed: 'Nhận dạng hình phẳng trong thực tế · Gọi tên đỉnh, cạnh, góc, đường chéo · Vẽ tam giác đều, hình vuông bằng thước & ê ke · Ghép 6 tam giác đều thành lục giác đều · Bài toán cắt bánh & đặt trạm cách đều 6 đỉnh.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="So sánh trực quan Hình tam giác đều góc 60 độ, Hình vuông góc 90 độ và Hình lục giác đều góc 120 độ">' +
          '<text x="160" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">BỘ BA HÌNH ĐỀU: CẠNH BẰNG NHAU · GÓC BẰNG NHAU</text>' +
          '<polygon points="52,44 20,100 84,100" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2.4"/>' +
          '<path d="M31,100 A11,11 0 0,0 25.5,90.5" fill="none" stroke="var(--active-beacon)" stroke-width="1.8"/>' +
          '<text x="52" y="88" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">60°</text>' +
          '<text x="52" y="122" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">Tam giác đều</text>' +
          '<text x="52" y="139" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">3 cạnh = · góc 60°</text>' +
          '<rect x="128" y="44" width="56" height="56" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2.4"/>' +
          '<line x1="128" y1="44" x2="184" y2="100" stroke="var(--active-beacon)" stroke-width="1.6" stroke-dasharray="4 3"/>' +
          '<line x1="184" y1="44" x2="128" y2="100" stroke="var(--active-beacon)" stroke-width="1.6" stroke-dasharray="4 3"/>' +
          '<rect x="128" y="90" width="10" height="10" fill="none" stroke="var(--ink)" stroke-width="1.5"/>' +
          '<circle cx="156" cy="72" r="3" fill="var(--active-beacon)"/>' +
          '<text x="156" y="122" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">Hình vuông</text>' +
          '<text x="156" y="139" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">90° · 2 chéo =</text>' +
          '<polygon points="246,44 278,44 294,72 278,100 246,100 230,72" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2.4"/>' +
          '<line x1="246" y1="44" x2="278" y2="100" stroke="var(--active-beacon)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<line x1="278" y1="44" x2="246" y2="100" stroke="var(--active-beacon)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<line x1="230" y1="72" x2="294" y2="72" stroke="var(--active-beacon)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<circle cx="262" cy="72" r="3.5" fill="var(--active-beacon)"/>' +
          '<text x="262" y="122" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--ink)">Lục giác đều</text>' +
          '<text x="262" y="139" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">120° · 3 chéo =</text>' +
        '</svg>',
      points: [
        { label: 'Hình tam giác đều', body: 'Có <strong>3 cạnh bằng nhau</strong>, <strong>3 góc bằng nhau và đều bằng 60°</strong>. Cách vẽ cạnh a: vẽ đoạn AB = a, dùng ê ke có góc 60° kẻ hai tia Ax, By tạo với AB góc 60°, hai tia cắt nhau tại C (hoặc dùng compa mở khẩu độ a quay 2 cung tròn tâm A, B cắt nhau tại C).' },
        { label: 'Hình vuông', body: 'Có <strong>4 cạnh bằng nhau</strong>, <strong>4 góc bằng nhau và bằng 90°</strong>, <strong>2 đường chéo bằng nhau</strong> (cắt nhau tại trung điểm O). Cách vẽ cạnh a: vẽ AB = a, dùng ê ke dựng hai đoạn vuông góc AD = a và BC = a cùng phía rồi nối C với D.' },
        { label: 'Hình lục giác đều', body: 'Tạo thành khi ghép <strong>6 tam giác đều bằng nhau</strong> chung đỉnh tại tâm O. Có <strong>6 cạnh bằng nhau</strong>, <strong>6 góc bằng nhau và mỗi góc bằng 120°</strong>, <strong>3 đường chéo chính bằng nhau</strong> (AD = BE = CF) và cắt nhau tại tâm O.' },
        { label: 'Đường chéo chính vs. Đường chéo phụ', body: 'Trong lục giác đều ABCDEF: <strong>3 đường chéo chính</strong> nối 2 đỉnh đối diện (AD, BE, CF — dài gấp đôi độ dài cạnh); <strong>6 đường chéo phụ</strong> nối cách 1 đỉnh (AC, BD, CE, DF, EA, FB) ghép thành 2 tam giác đều lớn ACE và BDF.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Vẽ hình tam giác đều và hình vuông bằng thước thẳng & ê ke (SGK Bài 4.2, 4.3)',
          problem: 'Trình bày các bước vẽ hình tam giác đều ABC có cạnh 3 cm và hình vuông MNPQ có cạnh 4 cm.',
          hint: 'Tam giác đều dùng góc 60° của ê ke ở hai đầu đoạn AB; hình vuông dùng góc vuông 90° của ê ke dựng hai cạnh đứng bằng nhau.',
          steps: [
            '<strong>Vẽ tam giác đều ABC (cạnh 3 cm):</strong> Vẽ đoạn AB = 3 cm → dùng ê ke có góc 60° vẽ góc BAx = 60° và góc ABy = 60° cùng một phía → hai tia Ax, By cắt nhau tại C ⇒ được ΔABC đều.',
            '<strong>Vẽ hình vuông MNPQ (cạnh 4 cm):</strong> Vẽ MN = 4 cm → dùng ê ke vẽ đường vuông góc với MN tại M lấy MQ = 4 cm, tại N lấy NP = 4 cm cùng một phía → nối P với Q.',
            '<strong>Bước kiểm tra:</strong> Dùng thước đo lại các cạnh và dùng thước đo góc (hoặc ê ke) kiểm tra các góc 60° / 90°.'
          ]
        },
        {
          type: 'Dạng 2 · Tính độ dài cạnh, góc & đường chéo chính của hình lục giác đều',
          problem: 'Cho hình lục giác đều ABCDEF có cạnh AB = 5 cm và tâm O là giao điểm ba đường chéo chính AD, BE, CF. Tính độ dài cạnh DE, số đo góc BCD và độ dài đường chéo chính AD.',
          hint: 'Lục giác đều ghép từ 6 tam giác đều chung đỉnh O nên khoảng cách từ tâm O đến mỗi đỉnh đúng bằng cạnh lục giác đều!',
          steps: [
            '<strong>Bước 1 (Cạnh & góc):</strong> Vì ABCDEF là hình lục giác đều nên 6 cạnh bằng nhau ⇒ <strong>DE = AB = 5 cm</strong>; 6 góc bằng nhau ⇒ <strong>góc BCD = 120°</strong>.',
            '<strong>Bước 2 (Độ dài đoạn từ tâm O):</strong> Lục giác đều gồm 6 tam giác đều cạnh 5 cm chung đỉnh O nên OA = OD = 5 cm.',
            '<strong>Kết luận:</strong> Đường chéo chính <strong>AD = OA + OD = 5 + 5 = 10 cm</strong> (gấp đôi cạnh lục giác đều).'
          ]
        },
        {
          type: 'Dạng 3 · Toán thực tế: Đặt trạm biến áp & Chia bánh lục giác đều (SGK Bài 4.8)',
          problem: 'Sáu ngôi nhà ở vị trí 6 đỉnh A, B, C, D, E, F của một hình lục giác đều. Phải đặt trạm biến áp ở đâu để khoảng cách đến 6 ngôi nhà bằng nhau? Muốn chia đều mặt bánh lục giác đều cho 6 bạn thì cắt thế nào?',
          hint: 'Điểm nào nằm trên cả 3 đường chéo chính và tạo thành 6 tam giác đều bằng nhau?',
          steps: [
            '<strong>Bước 1 (Vị trí trạm biến áp):</strong> Kẻ 3 đường chéo chính AD, BE, CF cắt nhau tại tâm O.',
            '<strong>Bước 2 (Giải thích):</strong> Do 6 tam giác OAB, OBC, OCD, ODE, OEF, OFA đều là tam giác đều bằng nhau nên OA = OB = OC = OD = OE = OF ⇒ đặt trạm biến áp tại <strong>tâm O (giao điểm 3 đường chéo chính)</strong>.',
            '<strong>Bước 3 (Chia bánh cho 6 bạn):</strong> Cắt thẳng theo đúng <strong>3 đường chéo chính</strong> đi qua tâm O sẽ được 6 phần tam giác đều bằng nhau y hệt.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm mỗi góc của hình lục giác đều bằng 60°', wrong: 'Thấy lục giác đều ghép từ tam giác đều nên ghi mỗi góc lục giác đều bằng 60°.', right: 'Tại mỗi đỉnh lục giác đều có 2 góc tam giác đều ghép sát nhau ⇒ 60° + 60° = <strong>120°</strong>.' },
        { title: 'Bẫy 2: Đếm nhầm đường chéo phụ thành đường chéo chính', wrong: 'Cho rằng hình lục giác đều có 6 hoặc 9 đường chéo chính.', right: 'Hình lục giác đều chỉ có <strong>3 đường chéo chính</strong> đi qua tâm (AD, BE, CF); 6 đoạn còn lại là đường chéo phụ.' }
      ],
      quickCheck: [
        { q: 'Khẳng định nào sau đây là SAI về hình lục giác đều ABCDEF?', opts: ['Có 6 cạnh bằng nhau', 'Mỗi góc bằng 120°', 'Có 3 đường chéo chính bằng nhau', 'Có 6 góc đều bằng 60°'], ans: 3, exp: 'Hình lục giác đều có 6 góc bằng nhau và mỗi góc bằng 120° (60° là số đo góc của tam giác đều!).' },
        { q: 'Cho hình lục giác đều ABCDEF có cạnh bằng 4 cm. Độ dài mỗi đường chéo chính bằng:', opts: ['4 cm', '6 cm', '8 cm', '12 cm'], ans: 2, exp: 'Lục giác đều ghép từ 6 tam giác đều cạnh 4 cm nên OA = OD = 4 cm ⇒ đường chéo chính AD = 4 + 4 = 8 cm.' },
        { q: 'Hình nào sau đây có BỐN cạnh bằng nhau, BỐN góc bằng nhau bằng 90° và hai đường chéo bằng nhau?', opts: ['Hình tam giác đều', 'Hình vuông', 'Hình lục giác đều', 'Hình chữ nhật bất kỳ'], ans: 1, exp: 'Hình vuông có đủ 4 cạnh bằng nhau, 4 góc vuông 90° và 2 đường chéo bằng nhau.' }
      ]
    },

    /* ===================== BÀI 19 ===================== */
    {
      num: 'Bài 19',
      name: 'Hình chữ nhật. Hình thoi. Hình bình hành. Hình thang cân',
      pages: 'tr. 83–89',
      core: '<strong>HCN:</strong> 4 góc 90°, cạnh đối =, 2 chéo =. <strong>Hình thoi:</strong> 4 cạnh =, 2 chéo ⊥. <strong>Bình hành:</strong> cạnh đối ∥ và =, 2 chéo cắt tại trung điểm. <strong>Thang cân:</strong> 2 đáy ∥, 2 cạnh bên =, 2 chéo =.',
      example: 'Hình bình hành ABCD có AB = 5 cm, BC = 3 cm ⇒ CD = 5 cm, AD = 3 cm và OA = OC, OB = OD.',
      hook: 'Bốn tứ giác quen thuộc đều mang "dấu vân tay" riêng ở <strong>cạnh, góc và hai đường chéo</strong>: chỉ cần nhìn nhanh cặp đường chéo (bằng nhau? vuông góc? cắt ở trung điểm?) là nhận diện chính xác ngay!',
      whenUsed: 'So sánh đặc điểm 4 tứ giác · Tính độ dài cạnh, đường chéo chưa biết · Vẽ HCN, hình thoi, hình bình hành bằng thước & ê ke · Gấp cắt giấy tạo hình thoi, thang cân · Đếm hình trong lục giác đều.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Bảng trực quan 4 tứ giác: Hình chữ nhật, Hình thoi, Hình bình hành và Hình thang cân kèm ký hiệu đường chéo">' +
          '<rect x="6" y="6" width="150" height="68" rx="8" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<rect x="16" y="20" width="60" height="38" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2.2"/>' +
          '<line x1="16" y1="20" x2="76" y2="58" stroke="var(--active-beacon)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<line x1="76" y1="20" x2="16" y2="58" stroke="var(--active-beacon)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<rect x="16" y="50" width="8" height="8" fill="none" stroke="var(--ink)" stroke-width="1.4"/>' +
          '<text x="84" y="28" font-size="12" font-weight="800" fill="var(--ink)">HCN</text>' +
          '<text x="84" y="45" font-size="11" font-weight="700" fill="var(--muted)">4 góc 90°</text>' +
          '<text x="84" y="61" font-size="11" font-weight="700" fill="var(--active-beacon)">2 chéo =</text>' +
          '<rect x="164" y="6" width="150" height="68" rx="8" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<polygon points="204,18 234,40 204,62 174,40" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2.2"/>' +
          '<line x1="174" y1="40" x2="234" y2="40" stroke="var(--active-beacon)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<line x1="204" y1="18" x2="204" y2="62" stroke="var(--active-beacon)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<rect x="204" y="33" width="7" height="7" fill="none" stroke="var(--ink)" stroke-width="1.4"/>' +
          '<text x="241" y="28" font-size="12" font-weight="800" fill="var(--ink)">Hình thoi</text>' +
          '<text x="241" y="45" font-size="11" font-weight="700" fill="var(--muted)">4 cạnh =</text>' +
          '<text x="241" y="61" font-size="11" font-weight="700" fill="var(--active-beacon)">2 chéo ⊥</text>' +
          '<rect x="6" y="81" width="150" height="68" rx="8" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<polygon points="28,96 80,96 68,134 16,134" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2.2"/>' +
          '<line x1="28" y1="96" x2="68" y2="134" stroke="var(--active-beacon)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<line x1="80" y1="96" x2="16" y2="134" stroke="var(--active-beacon)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<circle cx="48" cy="115" r="3.2" fill="var(--active-beacon)"/>' +
          '<text x="85" y="103" font-size="12" font-weight="800" fill="var(--ink)">Bình hành</text>' +
          '<text x="85" y="120" font-size="11" font-weight="700" fill="var(--muted)">đối ∥ &amp; =</text>' +
          '<text x="85" y="136" font-size="11" font-weight="700" fill="var(--active-beacon)">cắt ở TĐ</text>' +
          '<rect x="164" y="81" width="150" height="68" rx="8" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<polygon points="186,96 222,96 236,134 172,134" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2.2"/>' +
          '<line x1="186" y1="96" x2="236" y2="134" stroke="var(--active-beacon)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<line x1="222" y1="96" x2="172" y2="134" stroke="var(--active-beacon)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<text x="241" y="103" font-size="12" font-weight="800" fill="var(--ink)">Thang cân</text>' +
          '<text x="241" y="120" font-size="11" font-weight="700" fill="var(--muted)">2 đáy ∥</text>' +
          '<text x="241" y="136" font-size="11" font-weight="700" fill="var(--active-beacon)">bên, chéo =</text>' +
        '</svg>',
      points: [
        { label: 'Hình chữ nhật (ABCD)', body: 'Có <strong>4 góc bằng nhau và bằng 90°</strong>, <strong>các cạnh đối bằng nhau</strong> (AB = CD, AD = BC) và <strong>2 đường chéo bằng nhau</strong> (AC = BD). Vẽ bằng thước & ê ke: vẽ AB, dựng hai đoạn vuông góc AD = BC cùng phía rồi nối C với D.' },
        { label: 'Hình thoi (ABCD)', body: 'Có <strong>4 cạnh bằng nhau</strong>, <strong>2 đường chéo vuông góc với nhau</strong> (AC ⊥ BD), <strong>các cạnh đối song song</strong> và <strong>các góc đối bằng nhau</strong>. Vẽ cạnh 3 cm: vẽ 2 cạnh kề AB = BC = 3 cm, kẻ đường qua C song song AB cắt đường qua A song song BC tại D.' },
        { label: 'Hình bình hành (ABCD)', body: 'Có <strong>các cạnh đối bằng nhau và song song</strong>, <strong>các góc đối bằng nhau</strong>, và <strong>2 đường chéo cắt nhau tại trung điểm của mỗi đường</strong> (OA = OC, OB = OD). Chú ý: 2 đường chéo hình bình hành nói chung <strong>KHÔNG bằng nhau</strong>.' },
        { label: 'Hình thang cân (ABCD)', body: 'Có <strong>2 cạnh đáy song song</strong> (AB ∥ DC), <strong>2 cạnh bên bằng nhau</strong> (AD = BC), <strong>2 đường chéo bằng nhau</strong> (AC = BD) và <strong>2 góc kề một đáy bằng nhau</strong> (góc A = góc B; góc C = góc D). Gấp đôi tờ giấy HCN rồi cắt xiên 1 đường nối 2 cạnh đối diện sẽ mở ra hình thang cân!' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Dùng tính chất cạnh & đường chéo tìm độ dài chưa biết',
          problem: 'Cho hình bình hành ABCD có AB = 7 cm, BC = 4 cm; hai đường chéo AC, BD cắt nhau tại O biết OA = 5 cm, OB = 3 cm. Tính độ dài các đoạn CD, AD, AC và BD.',
          hint: 'Trong hình bình hành: các cạnh đối bằng nhau và O là trung điểm của cả hai đường chéo AC, BD.',
          steps: [
            '<strong>Bước 1 (Tính các cạnh đối):</strong> Vì ABCD là hình bình hành nên các cạnh đối bằng nhau ⇒ <strong>CD = AB = 7 cm</strong> và <strong>AD = BC = 4 cm</strong>.',
            '<strong>Bước 2 (Tính nửa đường chéo còn lại):</strong> Vì hai đường chéo cắt nhau tại trung điểm O của mỗi đường nên OC = OA = 5 cm và OD = OB = 3 cm.',
            '<strong>Kết luận:</strong> <strong>AC = 2 · OA = 10 cm</strong> và <strong>BD = 2 · OB = 6 cm</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Vẽ hình chữ nhật, hình thoi, hình bình hành bằng thước & ê ke (SGK Bài 4.9–4.11)',
          problem: 'Nêu quy trình vẽ hình chữ nhật ABCD có AB = 6 cm, AD = 4 cm và hình bình hành MNPQ có MN = 6 cm, NP = 3 cm.',
          hint: 'HCN dùng ê ke dựng 2 góc vuông 90°; Hình bình hành dùng ê ke tịnh tiến kẻ 2 đường song song cắt nhau tại đỉnh thứ tư.',
          steps: [
            '<strong>Vẽ HCN ABCD:</strong> Vẽ AB = 6 cm → dùng ê ke vẽ 2 đường vuông góc với AB tại A và B → trên 2 đường đó lấy AD = 4 cm, BC = 4 cm cùng một phía → nối C với D.',
            '<strong>Vẽ hình bình hành MNPQ:</strong> Vẽ MN = 6 cm → qua N kẻ đường thẳng xiên lấy NP = 3 cm → kẻ đường qua P song song MN cắt đường qua M song song NP tại Q.',
            '<strong>Kiểm tra:</strong> Đo lại các cạnh đối bằng thước (HCN: CD = 6 cm; HBH: PQ = 6 cm, MQ = 3 cm) và kiểm tra góc vuông của HCN.'
          ]
        },
        {
          type: 'Dạng 3 · Đếm hình thang cân & hình chữ nhật trong lục giác đều (SGK Bài 4.12)',
          problem: 'Cho hình lục giác đều ABCDEF (các đỉnh lần lượt theo vòng tròn). Hãy kể tên các hình thang cân (nửa lục giác) và các hình chữ nhật có đỉnh là các đỉnh của lục giác đều đó.',
          hint: 'Mỗi đường chéo chính chia đôi lục giác đều thành 2 hình thang cân; bỏ 2 đỉnh đối diện sẽ còn 4 đỉnh tạo thành hình chữ nhật!',
          steps: [
            '<strong>6 hình thang cân (mỗi đường chéo chính chia đôi thành 2 hình):</strong> <strong>ABCD, ADEF</strong> (theo AD); <strong>BCDE, BEFA</strong> (theo BE); <strong>CDEF, CFAB</strong> (theo CF).',
            '<strong>3 hình chữ nhật (bỏ 2 đỉnh đối diện):</strong> <strong>ABDE, BCEF, CDFA</strong>.',
            '<strong>Mẹo kiểm tra:</strong> 3 hình chữ nhật này đều có 2 đường chéo chính của lục giác đều bằng nhau và 4 góc vuông 90°.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Nhầm hình bình hành có hai đường chéo bằng nhau', wrong: 'Cho rằng hình bình hành có AC = BD giống hình chữ nhật.', right: 'Hình bình hành chỉ có hai đường chéo <strong>cắt nhau tại trung điểm mỗi đường</strong> (OA = OC, OB = OD). Chỉ <strong>HCN, Hình vuông và Hình thang cân</strong> mới có 2 đường chéo bằng nhau!' },
        { title: 'Bẫy 2: Nhầm góc của hình thoi và góc của hình thang cân', wrong: 'Nghĩ hình thoi có 4 góc 90°, hoặc nghĩ 2 góc đối của hình thang cân bằng nhau.', right: 'Hình thoi chỉ có <strong>các góc đối bằng nhau</strong> và <strong>2 đường chéo vuông góc</strong>. Hình thang cân có <strong>2 góc kề một đáy bằng nhau</strong> (không phải góc đối!).' }
      ],
      quickCheck: [
        { q: 'Hình nào sau đây KHÔNG nhất thiết có hai đường chéo bằng nhau?', opts: ['Hình vuông', 'Hình chữ nhật', 'Hình thang cân', 'Hình bình hành'], ans: 3, exp: 'Hình bình hành chỉ có hai đường chéo cắt nhau tại trung điểm mỗi đường; hình vuông, hình chữ nhật và hình thang cân luôn có hai đường chéo bằng nhau.' },
        { q: 'Cho hình thoi MNPQ có MN = 6 cm và hai đường chéo MP, NQ cắt nhau tại O. Phát biểu nào sau đây ĐÚNG?', opts: ['MP = NQ', 'NP = 6 cm và MP ⊥ NQ', 'Góc MNP = 90°', 'MN không song song với PQ'], ans: 1, exp: 'Trong hình thoi, 4 cạnh bằng nhau (nên NP = MN = 6 cm) và 2 đường chéo vuông góc với nhau (MP ⊥ NQ).' },
        { q: 'Trong hình thang cân ABCD (đáy nhỏ AB, đáy lớn DC), khẳng định nào sau đây ĐÚNG?', opts: ['AB = DC', 'AD = BC và AC = BD', 'AC ⊥ BD', 'Góc A = góc C'], ans: 1, exp: 'Hình thang cân có 2 cạnh bên bằng nhau (AD = BC), 2 đường chéo bằng nhau (AC = BD), 2 đáy song song và 2 góc kề một đáy bằng nhau.' }
      ]
    },

    /* ===================== BÀI 20 ===================== */
    {
      num: 'Bài 20',
      name: 'Chu vi và diện tích của một số tứ giác đã học',
      pages: 'tr. 90–94',
      core: '<strong>Chu vi (C)</strong> là tổng độ dài các cạnh bao quanh. <strong>Diện tích (S):</strong> Vuông a² · HCN a·b · Bình hành a·h · <strong>Hình thoi ½·m·n</strong> · <strong>Hình thang ½·(a + b)·h</strong>. Luôn đổi cùng đơn vị trước khi tính!',
      example: 'Hình thoi có hai đường chéo 8 cm và 6 cm ⇒ S = ½ · 8 · 6 = 24 cm².',
      hook: 'Mọi công thức diện tích tưởng khó đều sinh ra từ <strong>một nhát kéo cắt ghép về hình chữ nhật</strong>: cắt tam giác góc hình bình hành ghép sang bên kia ra HCN (a·h); cắt nửa hình thoi ghép lại ra HCN có 1 cạnh bằng nửa đường chéo (½·m·n)!',
      whenUsed: 'Tính chu vi hàng rào, khung thép, đèn viền · Tính diện tích mảnh vườn, thửa ruộng, sàn nhà · Bài toán cắt ghép hình (lối đi, vườn hoa) · Đổi đơn vị m/cm và tính số viên gạch lát nền.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Sơ đồ 3 công thức diện tích trọng tâm: Hình bình hành a nhân h, Hình thoi nửa tích hai đường chéo, Hình thang nửa tổng hai đáy nhân chiều cao">' +
          '<text x="160" y="17" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">3 CÔNG THỨC DIỆN TÍCH TRỌNG TÂM</text>' +
          '<rect x="6" y="25" width="98" height="124" rx="8" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<polygon points="30,43 92,43 78,91 16,91" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2.2"/>' +
          '<line x1="30" y1="43" x2="30" y2="91" stroke="var(--active-beacon)" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<rect x="30" y="83" width="8" height="8" fill="none" stroke="var(--active-beacon)" stroke-width="1.4"/>' +
          '<text x="37" y="72" font-size="12" font-weight="800" fill="var(--active-beacon)">h</text>' +
          '<text x="50" y="105" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">a</text>' +
          '<text x="55" y="124" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--muted)">Hình bình hành</text>' +
          '<text x="55" y="141" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">S = a · h</text>' +
          '<rect x="111" y="25" width="98" height="124" rx="8" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<polygon points="160,41 196,67 160,93 124,67" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2.2"/>' +
          '<line x1="124" y1="67" x2="196" y2="67" stroke="var(--active-beacon)" stroke-width="1.8" stroke-dasharray="4 3"/>' +
          '<line x1="160" y1="41" x2="160" y2="93" stroke="var(--page-accent)" stroke-width="1.8" stroke-dasharray="4 3"/>' +
          '<rect x="160" y="60" width="7" height="7" fill="none" stroke="var(--ink)" stroke-width="1.3"/>' +
          '<text x="178" y="63" font-size="11.5" font-weight="800" fill="var(--active-beacon)">m</text>' +
          '<text x="148" y="57" font-size="11.5" font-weight="800" fill="var(--page-accent)">n</text>' +
          '<text x="160" y="124" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--muted)">Hình thoi</text>' +
          '<text x="160" y="141" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--active-beacon)">S = ½ · m · n</text>' +
          '<rect x="216" y="25" width="98" height="124" rx="8" fill="var(--surface-soft)" stroke="var(--border)"/>' +
          '<polygon points="246,45 284,45 302,91 228,91" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2.2"/>' +
          '<line x1="246" y1="45" x2="246" y2="91" stroke="var(--active-beacon)" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<rect x="246" y="83" width="8" height="8" fill="none" stroke="var(--active-beacon)" stroke-width="1.4"/>' +
          '<text x="265" y="40" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">a</text>' +
          '<text x="265" y="105" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">b</text>' +
          '<text x="253" y="72" font-size="12" font-weight="800" fill="var(--active-beacon)">h</text>' +
          '<text x="265" y="124" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--muted)">Hình thang</text>' +
          '<text x="265" y="141" text-anchor="middle" font-size="12" font-weight="800" fill="var(--page-accent)">S = ½·(a+b)·h</text>' +
        '</svg>',
      points: [
        { label: 'Hình vuông & Hình chữ nhật', body: '<strong>Hình vuông</strong> cạnh a: C = 4a, S = a² = a·a. <strong>Hình chữ nhật</strong> rộng a, dài b: C = 2(a + b), S = a·b. Bài toán làm hàng rào có chừa cửa cổng: lấy <strong>chu vi C trừ đi độ rộng cổng</strong>.' },
        { label: 'Hình bình hành & Hình thang', body: '<strong>Hình bình hành</strong> hai cạnh kề a, b và đường cao h ứng với đáy a: C = 2(a + b), <strong>S = a·h</strong> (chú ý nhân đúng đường cao h, không nhân cạnh bên xiên!). <strong>Hình thang</strong> đáy a, b, hai cạnh bên c, d, cao h: C = a + b + c + d, <strong>S = ½·(a + b)·h</strong>.' },
        { label: 'Hình thoi (Hai cách tính diện tích)', body: 'Hình thoi cạnh m, hai đường chéo a và b: Chu vi <strong>C = 4m</strong>; Diện tích <strong>S = ½·a·b</strong> (nửa tích hai đường chéo). Ngoài ra, vì hình thoi cũng là hình bình hành nên còn tính được <strong>S = m·h</strong> khi biết cạnh và chiều cao.' },
        { label: 'Chiến thuật Toán thực tế (Lát gạch & Cắt ghép)', body: '① Luôn <strong>đổi về cùng đơn vị đo</strong> trước khi tính (1 m = 100 cm ⇒ <strong>1 m² = 10 000 cm²</strong>). ② Số viên gạch = S nền : S một viên gạch. ③ Hình phức tạp (sàn nhà, lối đi, bồn hoa): tách thành tổng các hình quen hoặc lấy <strong>S hình lớn trừ S phần bỏ đi</strong>.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Tính chu vi hàng rào có chừa cổng vào (SGK Bài 4.18)',
          problem: 'Một khu vườn hình chữ nhật dài 15 m, rộng 10 m. Cổng vào có độ rộng bằng 1/3 chiều dài, phần còn lại là hàng rào. Hỏi hàng rào của khu vườn dài bao nhiêu mét?',
          hint: 'Hàng rào chạy dọc quanh mép khu vườn nên bằng Chu vi khu vườn trừ đi phần độ rộng của cổng!',
          steps: [
            '<strong>Bước 1 (Chu vi khu vườn):</strong> C = 2 · (15 + 10) = 2 · 25 = 50 (m).',
            '<strong>Bước 2 (Độ rộng cổng vào):</strong> 15 : 3 = 5 (m).',
            '<strong>Bước 3 (Chiều dài hàng rào):</strong> 50 − 5 = <strong>45 (m)</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Lát gạch nền nhà & Đổi đơn vị m sang cm (SGK Ví dụ 2 & Bài 4.22)',
          problem: 'Bác Khôi lát nền một căn phòng hình chữ nhật dài 8 m, rộng 6 m bằng gạch vuông cạnh 40 cm (coi mạch vữa không đáng kể). Hỏi bác Khôi cần dùng bao nhiêu viên gạch?',
          hint: 'Đổi chiều dài 8 m và chiều rộng 6 m sang cm ngay từ Bước 1 để tính bằng số tự nhiên cho chắc ăn!',
          steps: [
            '<strong>Bước 1 (Đổi cùng đơn vị cm):</strong> 8 m = 800 cm; 6 m = 600 cm.',
            '<strong>Bước 2 (Tính diện tích):</strong> S nền phòng = 800 · 600 = 480 000 (cm²); S một viên gạch = 40 · 40 = 1 600 (cm²).',
            '<strong>Bước 3 (Số viên gạch cần dùng):</strong> 480 000 : 1 600 = <strong>300 (viên)</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Cắt ghép vườn hoa hình bình hành trong mảnh đất HCN (SGK Luyện tập 2)',
          problem: 'Trên mảnh đất hình chữ nhật dài 12 m, rộng 10 m, người ta trồng hoa trong khu vực hình bình hành có cạnh đáy 6 m, chiều cao 10 m; phần đất còn lại trồng cỏ. Tính diện tích trồng hoa và diện tích trồng cỏ.',
          hint: 'Tính S cả mảnh đất HCN và S hình bình hành trồng hoa, sau đó lấy hiệu hai diện tích.',
          steps: [
            '<strong>Bước 1 (Diện tích cả mảnh đất):</strong> S đất = 12 · 10 = 120 (m²).',
            '<strong>Bước 2 (Diện tích trồng hoa hình bình hành):</strong> S hoa = 6 · 10 = <strong>60 (m²)</strong>.',
            '<strong>Bước 3 (Diện tích trồng cỏ):</strong> S cỏ = 120 − 60 = <strong>60 (m²)</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Quên chia 2 ở hình thoi/hình thang hoặc nhân cạnh bên ở hình bình hành', wrong: 'Tính S hình thoi = 8 · 6 = 48 cm² (quên ½), hoặc lấy đáy hình bình hành nhân với cạnh bên xiên.', right: 'Hình thoi: <strong>S = ½ · 8 · 6 = 24 cm²</strong>. Hình thang: <strong>S = ½ · (a + b) · h</strong>. Hình bình hành luôn nhân <strong>đáy với đường cao vuông góc h</strong>!' },
        { title: 'Bẫy 2: Quên đổi đơn vị đo hoặc đổi nhầm 1 m² = 100 cm²', wrong: 'Đổi 48 m² = 4 800 cm² rồi chia cho 1 600 cm² ra 3 viên gạch (vô lý!).', right: '1 m = 100 cm ⇒ <strong>1 m² = 100 · 100 = 10 000 cm²</strong>. Cách an toàn nhất: đổi chiều dài & rộng sang cm trước khi nhân!' }
      ],
      quickCheck: [
        { q: 'Trong mảnh vườn hình chữ nhật dài 8 m, rộng 5 m có bồn hoa hình thoi với 4 đỉnh nằm ở trung điểm 4 cạnh hình chữ nhật. Diện tích bồn hoa là:', opts: ['40 m²', '20 m²', '26 m²', '10 m²'], ans: 1, exp: 'Hai đường chéo hình thoi lần lượt bằng chiều dài 8 m và chiều rộng 5 m ⇒ S = ½ · 8 · 5 = 20 m².' },
        { q: 'Hình bình hành có cạnh đáy 12 cm, cạnh bên 7 cm và chiều cao ứng với đáy là 5 cm. Chu vi và diện tích lần lượt là:', opts: ['38 cm và 84 cm²', '38 cm và 60 cm²', '19 cm và 60 cm²', '24 cm và 35 cm²'], ans: 1, exp: 'Chu vi C = 2 · (12 + 7) = 38 cm; Diện tích S = đáy · chiều cao = 12 · 5 = 60 cm² (không nhân cạnh bên 7 cm!).' },
        { q: 'Một mảnh ruộng hình thang có đáy nhỏ 15 m, đáy lớn 25 m và chiều cao 10 m. Diện tích mảnh ruộng là:', opts: ['400 m²', '200 m²', '250 m²', '150 m²'], ans: 1, exp: 'S = ½ · (15 + 25) · 10 = ½ · 40 · 10 = 200 m².' }
      ]
    }
  ];
})();
