/**
 * assets/data/adv/ch02-adv.js — Kho Chuyên Đề Nâng Cao 9–10đ (Chương II: Tính chia hết trong ℕ)
 * Chưng cất 5 chiêu cốt lõi từ hệ thống bài tập nâng cao Toán 6 (Ngôi Sao Hoàng Mai) · Biên soạn số liệu mới 100%
 */
(function () {
  'use strict';
  window.TOAN6_CHAPTER_ADV = window.TOAN6_CHAPTER_ADV || {};

  window.TOAN6_CHAPTER_ADV.ch02 = [
    /* ===================== CHIÊU 1 ===================== */
    {
      id: 'c2-a1',
      badge: 'Chiêu 1 · Quan hệ chia hết (9–9,5đ)',
      title: 'Tách bội để khử n trong bài toán chia hết chứa ẩn',
      signal: 'Đề yêu cầu tìm <strong>n ∈ ℕ</strong> sao cho biểu thức chứa n chia hết cho một biểu thức khác cũng chứa n, dạng <strong>(a·n + b) ⋮ (c·n + d)</strong> hoặc <strong>(c·n + d) ∈ Ư(a·n + b)</strong>.',
      method: 'Tách số bị chia thành <strong>bội của số chia cộng (hoặc trừ) một hằng số r</strong> để triệt tiêu hoàn toàn n, suy ra <strong>(c·n + d) ∈ Ư(r)</strong>. Nếu hệ số a không chia hết cho c, nhân số bị chia với c để cùng đưa về (a·c)·n rồi <strong>nhớ thử lại</strong> giá trị n tìm được vào đề gốc.',
      trap: 'Lấy trọn mọi ước của r mà quên lọc điều kiện <strong>n ∈ ℕ</strong> (ví dụ n + 2 ≥ 2 nên phải loại ước bằng 1), hoặc quên thử lại khi đã nhân thêm hệ số vào số bị chia.',
      example: {
        problem: 'Tìm tất cả các số tự nhiên n sao cho (3n + 11) chia hết cho (n + 2).',
        hint: 'Biến đổi 3n + 11 thành 3·(n + 2) cộng thêm mấy để khử sạch ẩn n?',
        steps: [
          '<strong>Bước 1 (Tách bội của n + 2):</strong> Ta viết 3n + 11 = 3n + 6 + 5 = <strong>3·(n + 2) + 5</strong>.',
          '<strong>Bước 2 (Khử n bằng tính chất chia hết của tổng):</strong> Vì 3·(n + 2) ⋮ (n + 2) nên để (3n + 11) ⋮ (n + 2) thì <strong>5 ⋮ (n + 2)</strong>.',
          '<strong>Bước 3 (Liệt kê ước và lọc điều kiện n ∈ ℕ):</strong> Suy ra (n + 2) ∈ Ư(5) = {1; 5}. Vì n ∈ ℕ nên n + 2 ≥ 2, ta loại trường hợp n + 2 = 1.',
          '<strong>Bước 4 (Kết luận):</strong> Chỉ nhận n + 2 = 5 ⇒ <strong>n = 3</strong>. (Kiểm tra lại: 3·3 + 11 = 20 chia hết cho 3 + 2 = 5 ✓).'
        ]
      },
      practice: {
        q: 'Tập hợp tất cả các số tự nhiên n sao cho (2n + 14) chia hết cho (n + 3) là:',
        opts: [
          '{0; 1; 5}',
          '{1; 5}',
          '{1; 2; 4; 8}',
          '{4; 8}'
        ],
        ans: 1,
        exp: 'Tách 2n + 14 = 2·(n + 3) + 8. Để (2n + 14) ⋮ (n + 3) thì 8 ⋮ (n + 3) ⇒ (n + 3) ∈ Ư(8) = {1; 2; 4; 8}. Vì n ∈ ℕ nên n + 3 ≥ 3, suy ra n + 3 ∈ {4; 8} ⇒ n ∈ {1; 5}.'
      }
    },

    /* ===================== CHIÊU 2 ===================== */
    {
      id: 'c2-a2',
      badge: 'Chiêu 2 · Dấu hiệu chia hết ghép (9đ)',
      title: 'Ghép nhiều dấu hiệu chia hết (2, 3, 5, 9, 4, 25) tìm chữ số ẩn',
      signal: 'Đề cho số có gạch ngang chứa 1–2 chữ số ẩn (như <span style="text-decoration: overline;">a74b</span>, <span style="text-decoration: overline;">5a7b</span>) đồng thời thỏa mãn nhiều điều kiện chia hết (hoặc chia có dư) cho <strong>2, 5, 4, 25, 3, 9</strong>.',
      method: 'Luôn theo <strong>thứ tự khóa đuôi trước — cộng tổng sau</strong>: chốt trước các dấu hiệu nhìn chữ số tận cùng (⋮ 2, ⋮ 5 nhìn 1 chữ số cuối; <strong>⋮ 4</strong> nhìn 2 chữ số cuối ⋮ 4; <strong>⋮ 25</strong> thì 2 chữ số cuối là 00, 25, 50 hoặc 75) để khoanh gọn b, sau đó thay từng giá trị b vào tổng các chữ số để tìm a (⋮ 3 hoặc ⋮ 9).',
      trap: 'Quên điều kiện chữ số đứng đầu <strong>a ≠ 0</strong> (a ∈ {1; 2; …; 9}), hoặc nhầm dấu hiệu chia hết cho 25 với chia hết cho 5 (số tận cùng 70 chia hết cho 5 nhưng KHÔNG chia hết cho 25).',
      example: {
        problem: 'Tìm tất cả các chữ số a, b để số có bốn chữ số <span style="text-decoration: overline;">a74b</span> chia hết cho cả 4 và 9.',
        hint: 'Chốt dấu hiệu chia hết cho 4 ở hai chữ số cuối 4b trước (chỉ có 3 giá trị của b), rồi xét tổng chữ số chia hết cho 9!',
        steps: [
          '<strong>Bước 1 (Khóa đuôi bằng dấu hiệu ⋮ 4):</strong> Để <span style="text-decoration: overline;">a74b</span> ⋮ 4 thì số hai chữ số <span style="text-decoration: overline;">4b</span> phải chia hết cho 4 ⇒ <span style="text-decoration: overline;">4b</span> ∈ {40; 44; 48} ⇒ <strong>b ∈ {0; 4; 8}</strong>.',
          '<strong>Bước 2 (Điều kiện của a và tổng chữ số ⋮ 9):</strong> Vì a đứng đầu nên a ∈ {1; 2; …; 9}. Tổng các chữ số là a + 7 + 4 + b = <strong>a + b + 11</strong> phải chia hết cho 9.',
          '<strong>Bước 3 (Xét từng trường hợp của b):</strong><br/>• Với b = 0: (a + 11) ⋮ 9 ⇒ a + 11 = 18 ⇒ <strong>a = 7</strong> (số 7 740).<br/>• Với b = 4: (a + 15) ⋮ 9 ⇒ a + 15 = 18 ⇒ <strong>a = 3</strong> (số 3 744).<br/>• Với b = 8: (a + 19) ⋮ 9 ⇒ a + 19 = 27 ⇒ <strong>a = 8</strong> (số 8 748).',
          '<strong>Bước 4 (Kết luận):</strong> Có 3 cặp chữ số (a; b) thỏa mãn là <strong>(7; 0), (3; 4) và (8; 8)</strong>.'
        ]
      },
      practice: {
        q: 'Số tự nhiên có dạng <span style="text-decoration: overline;">5a7b</span> chia hết cho cả 25 và 9 là số nào dưới đây?',
        opts: [
          '5 275',
          '5 670',
          '5 175',
          '5 472'
        ],
        ans: 2,
        exp: 'Để <span style="text-decoration: overline;">5a7b</span> ⋮ 25 thì hai chữ số tận cùng <span style="text-decoration: overline;">7b</span> phải là 75 ⇒ b = 5. Tổng chữ số là 5 + a + 7 + 5 = 17 + a; để (17 + a) ⋮ 9 (0 ≤ a ≤ 9) thì a = 1 ⇒ số cần tìm là 5 175.'
      }
    },

    /* ===================== CHIÊU 3 ===================== */
    {
      id: 'c2-a3',
      badge: 'Chiêu 3 · Số nguyên tố (9,5–10đ)',
      title: 'Xét số dư khi chia cho 3 để tìm bộ số nguyên tố p',
      signal: 'Đề yêu cầu tìm <strong>số nguyên tố p</strong> sao cho một bộ biểu thức như <strong>(p + 2, p + 4)</strong>, <strong>(p + 4, p + 8)</strong> hay <strong>(p + 14, p + 16)</strong> đồng thời là số nguyên tố.',
      method: 'Thử riêng <strong>p = 2</strong> và <strong>p = 3</strong>. Với mọi số nguyên tố <strong>p > 3</strong>, vì p không chia hết cho 3 nên p chỉ có 2 dạng: <strong>p = 3k + 1</strong> hoặc <strong>p = 3k + 2</strong> (k ∈ ℕ*). Thay từng dạng vào sẽ luôn xuất hiện một số trong bộ <strong>chia hết cho 3 và lớn hơn 3</strong> ⇒ là hợp số (loại sạch mọi p > 3!).',
      trap: 'Chỉ thay thử p = 3 thấy đúng rồi vội kết luận mà <strong>không chứng minh p > 3 đều vô nghiệm</strong> (mất hơn nửa số điểm barem), hoặc quên khẳng định biểu thức ⋮ 3 đó <strong>lớn hơn 3</strong> mới suy ra được là hợp số.',
      example: {
        problem: 'Tìm số nguyên tố p sao cho cả hai số p + 4 và p + 8 đều là số nguyên tố.',
        hint: 'Thử lần lượt p = 2, p = 3; sau đó chia mọi số nguyên tố p > 3 thành hai dạng 3k + 1 và 3k + 2!',
        steps: [
          '<strong>Bước 1 (Thử p = 2 và p = 3):</strong><br/>• Với p = 2: p + 4 = 6 là hợp số (loại).<br/>• Với p = 3: p + 4 = 7 và p + 8 = 11 đều là số nguyên tố (<strong>thỏa mãn</strong>).',
          '<strong>Bước 2 (Xét mọi số nguyên tố p > 3):</strong> Vì p là số nguyên tố lớn hơn 3 nên p không chia hết cho 3 ⇒ p có dạng <strong>3k + 1</strong> hoặc <strong>3k + 2</strong> (k ∈ ℕ*).',
          '<strong>Bước 3 (Chỉ ra hợp số ở cả hai trường hợp):</strong><br/>• Nếu p = 3k + 1 thì p + 8 = 3k + 9 = 3·(k + 3) ⋮ 3 và p + 8 > 3 ⇒ là hợp số (loại).<br/>• Nếu p = 3k + 2 thì p + 4 = 3k + 6 = 3·(k + 2) ⋮ 3 và p + 4 > 3 ⇒ là hợp số (loại).',
          '<strong>Bước 4 (Kết luận):</strong> Số nguyên tố duy nhất thỏa mãn đề bài là <strong>p = 3</strong>.'
        ]
      },
      practice: {
        q: 'Tìm số nguyên tố p sao cho p + 14 và p + 16 đều là số nguyên tố. Khi đó tổng của ba số p, p + 14 và p + 16 bằng:',
        opts: [
          '39',
          '36',
          '45',
          '51'
        ],
        ans: 0,
        exp: 'Thử p = 2 ⇒ 16 là hợp số (loại). Thử p = 3 ⇒ 3; 17; 19 đều là số nguyên tố (nhận). Với mọi p > 3: p = 3k + 1 ⇒ (p + 14) ⋮ 3; p = 3k + 2 ⇒ (p + 16) ⋮ 3 (đều > 3, hợp số). Vậy p = 3 và tổng 3 + 17 + 19 = 39.'
      }
    },

    /* ===================== CHIÊU 4 ===================== */
    {
      id: 'c2-a4',
      badge: 'Chiêu 4 · ƯCLN & BCNN nâng cao (9–9,5đ)',
      title: 'Bài toán ƯCLN/BCNN ngược (đặt a = d·m, b = d·n) & Chia có dư',
      signal: 'Hai bài toán tủ 9+ điểm: (1) Tìm <strong>a, b ∈ ℕ*</strong> biết tổng hoặc tích cùng <strong>ƯCLN(a, b) / BCNN(a, b)</strong>; (2) Tìm x chia cho nhiều số có <strong>cùng số dư</strong> hoặc <strong>số dư cùng kém số chia một lượng k</strong>.',
      method: '<strong>Với bài ƯCLN/BCNN ngược:</strong> Đặt <strong>a = d·m, b = d·n</strong> với d = ƯCLN(a, b) và <strong>ƯCLN(m, n) = 1</strong> (kết hợp tích vàng a·b = ƯCLN·BCNN) rồi lọc đúng các cặp nguyên tố cùng nhau. <strong>Với bài chia có dư:</strong> cùng dư r thì <strong>(x − r) ∈ BC</strong>; cùng thiếu k (dư a − k, b − k, c − k) thì <strong>(x + k) ∈ BC</strong>.',
      trap: 'Quên điều kiện <strong>ƯCLN(m, n) = 1</strong> nên nhận nhầm cả cặp có ước chung (ví dụ m = 2, n = 6 làm ƯCLN thực tế tăng gấp đôi!), hoặc ở bài chia thiếu k lại lấy BCNN <strong>cộng</strong> k thay vì <strong>trừ</strong> k.',
      example: {
        problem: 'Tìm hai số tự nhiên a, b (a ≤ b) biết a + b = 192 và ƯCLN(a, b) = 24.',
        hint: 'Đặt a = 24·m và b = 24·n (m ≤ n, ƯCLN(m, n) = 1) rồi rút gọn phương trình tổng!',
        steps: [
          '<strong>Bước 1 (Đặt ẩn chuẩn):</strong> Vì ƯCLN(a, b) = 24 và a ≤ b nên đặt <strong>a = 24·m, b = 24·n</strong> với m, n ∈ ℕ*, m ≤ n và <strong>ƯCLN(m, n) = 1</strong>.',
          '<strong>Bước 2 (Tìm tổng m + n):</strong> Thay vào a + b = 192 ta được 24·(m + n) = 192 ⇒ <strong>m + n = 192 : 24 = 8</strong>.',
          '<strong>Bước 3 (Liệt kê và lọc cặp nguyên tố cùng nhau):</strong> Các cặp (m; n) có m ≤ n, m + n = 8 là (1; 7), (2; 6), (3; 5), (4; 4). Vì ƯCLN(m, n) = 1 nên loại (2; 6) và (4; 4), chỉ giữ <strong>(1; 7)</strong> và <strong>(3; 5)</strong>.',
          '<strong>Bước 4 (Tính lại a, b):</strong><br/>• (m; n) = (1; 7) ⇒ <strong>a = 24, b = 168</strong>.<br/>• (m; n) = (3; 5) ⇒ <strong>a = 72, b = 120</strong>.'
        ]
      },
      practice: {
        q: 'Tìm số tự nhiên x nhỏ nhất khác 0 sao cho x chia cho 6 dư 5, chia cho 8 dư 7 và chia cho 9 dư 8.',
        opts: [
          '73',
          '72',
          '35',
          '71'
        ],
        ans: 3,
        exp: 'Vì 6 − 5 = 8 − 7 = 9 − 8 = 1 (đều thiếu 1 để chia hết) nên (x + 1) chia hết cho cả 6, 8, 9. Ta có BCNN(6, 8, 9) = 2³ · 3² = 72. Vì x nhỏ nhất khác 0 nên x + 1 = 72 ⇒ x = 71.'
      }
    },

    /* ===================== CHIÊU 5 ===================== */
    {
      id: 'c2-a5',
      badge: 'Chiêu 5 · Điểm 10 chứng minh (10đ)',
      title: 'Nhân khử ẩn n chứng minh hai biểu thức nguyên tố cùng nhau',
      signal: 'Câu chốt điểm 10: <strong>"Chứng minh với mọi n ∈ ℕ, hai biểu thức (a·n + b) và (c·n + d) là hai số nguyên tố cùng nhau"</strong> (hoặc chứng minh phân số chứa n luôn tối giản).',
      method: 'Đặt <strong>d = ƯCLN(a·n + b, c·n + d)</strong> (d ∈ ℕ*). Nhân biểu thức thứ nhất với c, nhân biểu thức thứ hai với a để <strong>hệ số của n bằng nhau</strong> (đều là a·c·n), rồi <strong>lấy hiệu hai biểu thức</strong> để khử sạch n ⇒ thu được <strong>1 ⋮ d ⇒ d = 1</strong>.',
      trap: 'Khi hiệu hai biểu thức không ra 1 mà ra <strong>2 ⋮ d</strong> (hoặc 3 ⋮ d), đừng bỏ cuộc! Hãy xét tính <strong>chẵn – lẻ</strong> (hoặc số dư khi chia cho 3) của một trong hai biểu thức ban đầu để loại d = 2 (ví dụ 2n + 3 luôn lẻ nên không chia hết cho 2 ⇒ d = 1).',
      example: {
        problem: 'Chứng minh rằng với mọi số tự nhiên n, hai số (4n + 3) và (5n + 4) luôn là hai số nguyên tố cùng nhau.',
        hint: 'Đặt d = ƯCLN(4n + 3, 5n + 4), rồi nhân chéo với 5 và 4 để cùng biến thành 20n!',
        steps: [
          '<strong>Bước 1 (Gọi ước chung lớn nhất):</strong> Đặt d = ƯCLN(4n + 3, 5n + 4) (d ∈ ℕ*). Khi đó (4n + 3) ⋮ d và (5n + 4) ⋮ d.',
          '<strong>Bước 2 (Nhân chéo đưa về cùng hệ số 20n):</strong><br/>• Nhân (4n + 3) với 5 ⇒ 5·(4n + 3) = <strong>(20n + 15) ⋮ d</strong>.<br/>• Nhân (5n + 4) với 4 ⇒ 4·(5n + 4) = <strong>(20n + 16) ⋮ d</strong>.',
          '<strong>Bước 3 (Lấy hiệu khử sạch ẩn n):</strong> Suy ra [(20n + 16) − (20n + 15)] ⋮ d ⇒ <strong>1 ⋮ d</strong>.',
          '<strong>Bước 4 (Kết luận):</strong> Vì d ∈ ℕ* và 1 ⋮ d nên <strong>d = 1</strong>. Vậy (4n + 3) và (5n + 4) luôn là hai số nguyên tố cùng nhau với mọi n ∈ ℕ.'
        ]
      },
      practice: {
        q: 'Để chứng minh (3n + 2) và (5n + 3) luôn nguyên tố cùng nhau (n ∈ ℕ), sau khi đặt d = ƯCLN(3n + 2, 5n + 3), ta nhân hai biểu thức với cặp số nào rồi lấy hiệu để khử gọn n và ra ngay 1 ⋮ d?',
        opts: [
          'Nhân (3n + 2) với 3 và nhân (5n + 3) với 5',
          'Nhân (3n + 2) với 5 và nhân (5n + 3) với 3',
          'Nhân (3n + 2) với 2 và nhân (5n + 3) với 3',
          'Cộng thẳng (3n + 2) với (5n + 3) không cần nhân'
        ],
        ans: 1,
        exp: 'Nhân (3n + 2) với 5 được 15n + 10; nhân (5n + 3) với 3 được 15n + 9. Lấy hiệu: (15n + 10) − (15n + 9) = 1 ⋮ d ⇒ d = 1 ngay lập tức!'
      }
    }
  ];
})();
