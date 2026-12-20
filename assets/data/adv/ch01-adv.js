/**
 * assets/data/adv/ch01-adv.js — Chuyên Đề Nâng Cao 9–10đ Chương I: Tập Hợp Các Số Tự Nhiên
 * Chưng cất 5 chiêu cốt lõi từ hệ thống bài tập nâng cao Toán 6 (NSHM) — tự biên soạn số mới 100%.
 */
(function () {
  'use strict';
  window.TOAN6_CHAPTER_ADV = window.TOAN6_CHAPTER_ADV || {};

  window.TOAN6_CHAPTER_ADV.ch01 = [
    /* ===================== CHIÊU 1 ===================== */
    {
      id: 'c1-a1',
      badge: 'Dạng 1 · 8,5–9đ (Nâng cao Ch. I)',
      title: 'Đếm số phần tử & Tính tổng dãy số cách đều (Gauss)',
      signal: 'Đề cho tập hợp hoặc tổng có dấu ba chấm (…), trong đó hai số đứng liền nhau luôn hơn kém nhau đúng một khoảng cách d không đổi.',
      method:
        '<strong>Bước 1 (Tìm khoảng cách d):</strong> Lấy số đứng sau trừ số đứng ngay trước nó.<br/>' +
        '<strong>Bước 2 (Đếm số phần tử / số số hạng n):</strong> n = (Số cuối − Số đầu) : d + 1.<br/>' +
        '<strong>Bước 3 (Tính tổng Gauss):</strong> S = (Số đầu + Số cuối) · n : 2 (và số hạng thứ k là Số đầu + (k − 1) · d).',
      trap: 'Rất hay quên <strong>"+ 1"</strong> khi đếm số số hạng (chỉ lấy (Cuối − Đầu) : d sẽ thiếu đúng 1 số) hoặc nhầm số hạng thứ k thành Số đầu + k · d thay vì Số đầu + (k − 1) · d!',
      example: {
        problem: 'Tính hợp lí tổng sau: S = 4 + 9 + 14 + 19 + … + 149 + 154.',
        hint: 'Xác định khoảng cách d giữa hai số liên tiếp, đếm đủ số số hạng n rồi áp dụng công thức ghép cặp Gauss.',
        steps: [
          '<strong>Bước 1 (Nhận diện dãy cách đều):</strong> Số đầu là 4, số cuối là 154, khoảng cách giữa hai số liên tiếp là d = 9 − 4 = <strong>5</strong>.',
          '<strong>Bước 2 (Đếm số số hạng):</strong> n = (154 − 4) : 5 + 1 = 150 : 5 + 1 = 30 + 1 = <strong>31</strong> (số hạng).',
          '<strong>Bước 3 (Tính tổng Gauss):</strong> S = (4 + 154) · 31 : 2 = 158 · 31 : 2 = 79 · 31 = <strong>2 449</strong>.'
        ]
      },
      practice: {
        q: 'Tính tổng A = 6 + 10 + 14 + … + 82 + 86.',
        opts: ['920', '966', '946', '1 012'],
        ans: 1,
        exp: 'Khoảng cách d = 4 ⇒ n = (86 − 6) : 4 + 1 = 21 số hạng ⇒ A = (6 + 86) · 21 : 2 = 46 · 21 = 966.'
      }
    },

    /* ===================== CHIÊU 2 ===================== */
    {
      id: 'c1-a2',
      badge: 'Dạng 2 · 9đ (Nâng cao Ch. I)',
      title: 'Cấu tạo số có gạch ngang trên đầu (ab, abc) & Tìm chữ số',
      signal: 'Đề xuất hiện ký hiệu <span style="text-decoration: overline;">ab</span>, <span style="text-decoration: overline;">abc</span> hoặc yêu cầu <strong>thêm/xóa chữ số</strong>, <strong>đổi chỗ chữ số</strong> để số mới hơn kém hoặc gấp số cũ bao nhiêu lần.',
      method:
        '<strong>Bước 1 (Tách cấu tạo thập phân):</strong> Viết <span style="text-decoration: overline;">ab</span> = 10·a + b; <span style="text-decoration: overline;">abc</span> = 100·a + 10·b + c; thêm chữ số d vào bên phải số A được <span style="text-decoration: overline;">Ad</span> = 10·A + d.<br/>' +
        '<strong>Bước 2 (Khóa điều kiện chữ số):</strong> Chữ số đứng đầu khác 0 (1 ≤ a ≤ 9), các chữ số khác thuộc {0; 1; …; 9}.<br/>' +
        '<strong>Bước 3 (Rút gọn đẳng thức):</strong> Gom phần giống nhau để tìm trực tiếp số cần tìm hoặc tìm tổng/hiệu các chữ số.',
      trap: 'Dễ quên <strong>điều kiện chữ số là số tự nhiên từ 0 đến 9 với chữ số đầu khác 0</strong>, hoặc viết nhầm <span style="text-decoration: overline;">ab</span> = a · b thay vì 10 · a + b!',
      example: {
        problem: 'Tìm số tự nhiên có hai chữ số <span style="text-decoration: overline;">ab</span>, biết rằng nếu viết thêm chữ số 4 vào bên phải số đó thì được số mới lớn hơn số ban đầu là 337 đơn vị.',
        hint: 'Viết thêm chữ số 4 vào bên phải <span style="text-decoration: overline;">ab</span> tạo thành <span style="text-decoration: overline;">ab4</span> = 10 · <span style="text-decoration: overline;">ab</span> + 4!',
        steps: [
          '<strong>Bước 1 (Biểu diễn số mới):</strong> Gọi số cần tìm là <span style="text-decoration: overline;">ab</span> (a, b ∈ ℕ; 1 ≤ a ≤ 9; 0 ≤ b ≤ 9). Khi thêm chữ số 4 vào bên phải, ta được số mới <span style="text-decoration: overline;">ab4</span> = 10 · <span style="text-decoration: overline;">ab</span> + 4.',
          '<strong>Bước 2 (Lập đẳng thức theo đề):</strong> <span style="text-decoration: overline;">ab4</span> − <span style="text-decoration: overline;">ab</span> = 337 ⇒ (10 · <span style="text-decoration: overline;">ab</span> + 4) − <span style="text-decoration: overline;">ab</span> = 337.',
          '<strong>Bước 3 (Rút gọn và kết luận):</strong> 9 · <span style="text-decoration: overline;">ab</span> + 4 = 337 ⇒ 9 · <span style="text-decoration: overline;">ab</span> = 333 ⇒ <span style="text-decoration: overline;">ab</span> = 333 : 9 = <strong>37</strong> (thử lại: 374 − 37 = 337 ✓).'
        ]
      },
      practice: {
        q: 'Tìm số tự nhiên có hai chữ số <span style="text-decoration: overline;">ab</span> (với a > b), biết <span style="text-decoration: overline;">ab</span> + <span style="text-decoration: overline;">ba</span> = 132 và a − b = 4.',
        opts: ['48', '75', '84', '93'],
        ans: 2,
        exp: 'Tách <span style="text-decoration: overline;">ab</span> + <span style="text-decoration: overline;">ba</span> = (10a + b) + (10b + a) = 11 · (a + b) = 132 ⇒ a + b = 12. Kết hợp a − b = 4 (a > b) ⇒ a = 8, b = 4 ⇒ số đó là 84.'
      }
    },

    /* ===================== CHIÊU 3 ===================== */
    {
      id: 'c1-a3',
      badge: 'Dạng 3 · 9đ (Nâng cao Ch. I)',
      title: 'Lũy thừa đổi cơ số & Tìm x chứa tổng lũy thừa',
      signal: 'Đề cho tích/thương lũy thừa khác cơ số (4, 8, 16, 9, 27, 25, 125…) hoặc bài tìm x có tổng các lũy thừa cùng cơ số như aˣ + aˣ⁺¹ + aˣ⁺² = C.',
      method:
        '<strong>Bước 1 (Đổi về cùng cơ số nguyên tố nhỏ nhất):</strong> Nhớ nhanh 4 = 2², 8 = 2³, 16 = 2⁴, 9 = 3², 27 = 3³, 25 = 5², 125 = 5³ và công thức lũy thừa của lũy thừa (aᵐ)ⁿ = aᵐ·ⁿ.<br/>' +
        '<strong>Bước 2 (Đặt thừa số chung cho tổng lũy thừa):</strong> Tách aˣ⁺ᵏ = aˣ · aᵏ rồi đặt lũy thừa <strong>mũ nhỏ nhất</strong> ra ngoài dấu ngoặc.<br/>' +
        '<strong>Bước 3 (Cân bằng số mũ):</strong> Tính gọn trong ngoặc, chia hai vế rồi đưa về dạng aˣ = aᵐ ⇒ <strong>x = m</strong>.',
      trap: 'Hay tách sai <strong>aˣ + aˣ⁺¹ = a²ˣ⁺¹</strong> (nhầm cộng thành nhân!) hoặc đặt aˣ ra ngoài mà <strong>quên số 1</strong> ở số hạng đầu tiên (phải là aˣ · (1 + a¹ + …))!',
      example: {
        problem: 'Tìm số tự nhiên x biết: 2ˣ + 2ˣ⁺¹ + 2ˣ⁺³ = 11 · 4⁴.',
        hint: 'Đặt 2ˣ ra ngoài dấu ngoặc (nhớ vị trí đầu còn lại số 1!), rồi đổi 4⁴ về cơ số 2.',
        steps: [
          '<strong>Bước 1 (Tách mũ và đặt 2ˣ làm thừa số chung):</strong> 2ˣ · 1 + 2ˣ · 2¹ + 2ˣ · 2³ = 11 · 4⁴ ⇒ 2ˣ · (1 + 2 + 8) = 11 · 4⁴.',
          '<strong>Bước 2 (Thu gọn và chia hai vế cho 11):</strong> 2ˣ · 11 = 11 · 4⁴ ⇒ 2ˣ = 4⁴.',
          '<strong>Bước 3 (Đổi 4⁴ về cơ số 2):</strong> Vì 4 = 2² nên 4⁴ = (2²)⁴ = 2²·⁴ = 2⁸ ⇒ 2ˣ = 2⁸ ⇒ <strong>x = 8</strong> (thỏa mãn x ∈ ℕ).'
        ]
      },
      practice: {
        q: 'Tìm số tự nhiên x thỏa mãn: 3ˣ⁺¹ + 3ˣ⁺² = 324.',
        opts: ['x = 2', 'x = 3', 'x = 4', 'x = 5'],
        ans: 1,
        exp: 'Đặt 3ˣ⁺¹ ra ngoài: 3ˣ⁺¹ · (1 + 3) = 324 ⇒ 3ˣ⁺¹ · 4 = 324 ⇒ 3ˣ⁺¹ = 81 = 3⁴ ⇒ x + 1 = 4 ⇒ x = 3.'
      }
    },

    /* ===================== CHIÊU 4 ===================== */
    {
      id: 'c1-a4',
      badge: 'Dạng 4 · 9–9,5đ (Nâng cao Ch. I)',
      title: 'Tìm chữ số tận cùng của lũy thừa aⁿ (Chu kì 1 / 2 / 4)',
      signal: 'Đề hỏi chữ số tận cùng của lũy thừa có số mũ rất lớn (như 7²⁰²⁶, 2⁴³ − 9¹⁹…) hoặc chứng minh tổng/hiệu hai lũy thừa chia hết cho 10.',
      method:
        '<strong>Nhóm chu kì 1 (tận cùng 0, 1, 5, 6):</strong> Với mọi n ≥ 1, lũy thừa luôn giữ nguyên chữ số tận cùng đó.<br/>' +
        '<strong>Nhóm chu kì 2 (tận cùng 4, 9):</strong> Mũ lẻ → giữ nguyên (4 hoặc 9); mũ chẵn → 4²ᵏ tận cùng 6, 9²ᵏ tận cùng 1.<br/>' +
        '<strong>Nhóm chu kì 4 (tận cùng 2, 3, 7, 8):</strong> Chia số mũ n cho 4 viết n = 4k + r. Riêng 2⁴ᵏ, 8⁴ᵏ tận cùng <strong>6</strong>; 3⁴ᵏ, 7⁴ᵏ tận cùng <strong>1</strong>; còn dư r ∈ {1; 2; 3} thì lấy tận cùng của aʳ!',
      trap: 'Khi số mũ <strong>chia hết cho 4 (dư r = 0)</strong>, tuyệt đối KHÔNG nhầm lấy a⁰ = 1 cho mọi cơ số — vì <strong>2⁴ᵏ và 8⁴ᵏ tận cùng là 6</strong> (chỉ 3⁴ᵏ, 7⁴ᵏ mới tận cùng 1)!',
      example: {
        problem: 'Tìm chữ số tận cùng của biểu thức: M = 7²⁰²⁶ + 2⁴³ − 9¹⁹.',
        hint: 'Xét riêng từng lũy thừa: chia số mũ của 7 và 2 cho 4 để tìm số dư; còn cơ số 9 chỉ cần xem mũ chẵn hay lẻ.',
        steps: [
          '<strong>Bước 1 (Tận cùng của 7²⁰²⁶):</strong> Ta có 2026 = 4 · 506 + 2 ⇒ 7²⁰²⁶ = (7⁴)⁵⁰⁶ · 7² = 2 401⁵⁰⁶ · 49. Số tận cùng 1 nâng lũy thừa vẫn tận cùng 1 nên 7²⁰²⁶ tận cùng là 1 · 9 = <strong>9</strong>.',
          '<strong>Bước 2 (Tận cùng của 2⁴³):</strong> Ta có 43 = 4 · 10 + 3 ⇒ 2⁴³ = (2⁴)¹⁰ · 2³ = 16¹⁰ · 8. Vì 16¹⁰ tận cùng 6 nên 2⁴³ tận cùng là chữ số cuối của 6 · 8 = 48, tức <strong>8</strong>.',
          '<strong>Bước 3 (Tận cùng của 9¹⁹):</strong> Số mũ 19 là số lẻ ⇒ 9¹⁹ = (9²)⁹ · 9 = 81⁹ · 9 có chữ số tận cùng là <strong>9</strong>.',
          '<strong>Bước 4 (Kết hợp):</strong> Vì 7²⁰²⁶ > 9¹⁹, chữ số tận cùng của M là chữ số tận cùng của 9 + 8 − 9 = <strong>8</strong>.'
        ]
      },
      practice: {
        q: 'Chữ số tận cùng của tổng K = 28¹⁰⁰ + 33⁴¹ là:',
        opts: ['4', '9', '1', '7'],
        ans: 1,
        exp: '28¹⁰⁰ tận cùng giống (8⁴)²⁵ = (…6)²⁵ nên tận cùng 6 (nhớ 8⁴ᵏ tận cùng 6, không phải 1!); 33⁴¹ tận cùng giống (3⁴)¹⁰ · 3 nên tận cùng 3 ⇒ K tận cùng là 6 + 3 = 9.'
      }
    },

    /* ===================== CHIÊU 5 ===================== */
    {
      id: 'c1-a5',
      badge: 'Dạng 5 · 9,5–10đ (Nâng cao Ch. I)',
      title: 'So sánh lũy thừa & Rút gọn tổng lũy thừa A = 1 + p + p² + … + pⁿ',
      signal: 'Đề yêu cầu so sánh hai lũy thừa lớn khác cả cơ số lẫn số mũ (như 2³⁶ và 3²⁴) hoặc rút gọn/tìm n trong tổng lũy thừa liên tiếp A = 1 + p + p² + … + pⁿ.',
      method:
        '<strong>Chiêu 1 — So sánh lũy thừa:</strong> Đưa về <em>cùng cơ số</em> (aᵐ và aⁿ), hoặc đưa về <em>cùng số mũ</em> nhờ ƯCLN (aᵏ·ᵈ = (aᵏ)ᵈ), hoặc dùng <em>lũy thừa trung gian</em> để bắc cầu.<br/>' +
        '<strong>Chiêu 2 — Rút gọn tổng A = 1 + p + p² + … + pⁿ:</strong> Nhân cả hai vế với cơ số <strong>p</strong> để tạo dãy p · A dịch lên đúng 1 bậc mũ, rồi lấy <strong>p · A − A</strong> khử sạch mọi số hạng ở giữa!',
      trap: 'Khi tính <strong>p · A − A</strong> rất hay quên hệ số <strong>(p − 1)</strong> ở vế trái (viết nhầm thành A thay vì (p − 1) · A) hoặc khử nhầm dẫn đến thiếu số hạng đầu 1 hay số hạng cuối pⁿ⁺¹!',
      example: {
        problem: 'Cho tổng A = 1 + 3 + 3² + 3³ + … + 3⁵⁰. Hãy rút gọn A và tìm số tự nhiên n biết 2A + 1 = 3ⁿ.',
        hint: 'Nhân cả hai vế của A với 3 để xuất hiện dãy giống hệt bị dịch lên 1 bậc mũ, rồi lấy 3A trừ A.',
        steps: [
          '<strong>Bước 1 (Nhân hai vế với cơ số 3):</strong> 3A = 3 · (1 + 3 + 3² + … + 3⁵⁰) = 3 + 3² + 3³ + … + 3⁵⁰ + 3⁵¹.',
          '<strong>Bước 2 (Lấy 3A − A để khử sạch phần giữa):</strong> 3A − A = (3 + 3² + … + 3⁵⁰ + 3⁵¹) − (1 + 3 + 3² + … + 3⁵⁰) ⇒ <strong>2A = 3⁵¹ − 1</strong> ⇒ A = (3⁵¹ − 1) : 2.',
          '<strong>Bước 3 (Tìm số tự nhiên n):</strong> Thay 2A = 3⁵¹ − 1 vào 2A + 1 = 3ⁿ, ta có (3⁵¹ − 1) + 1 = 3ⁿ ⇒ 3⁵¹ = 3ⁿ ⇒ <strong>n = 51</strong>.'
        ]
      },
      practice: {
        q: 'So sánh hai lũy thừa P = 2³⁶ và Q = 3²⁴ (gợi ý: đưa về cùng số mũ 12). Kết luận đúng là:',
        opts: [
          'P > Q vì số mũ 36 > 24',
          'P < Q vì 8¹² < 9¹²',
          'P = Q vì 2 · 36 = 3 · 24',
          'Không so sánh được vì khác cơ số'
        ],
        ans: 1,
        exp: 'Đưa về cùng số mũ 12 = ƯCLN(36; 24): P = (2³)¹² = 8¹² và Q = (3²)¹² = 9¹². Vì 8 < 9 nên 8¹² < 9¹², tức P < Q!'
      }
    }
  ];
})();
