/**
 * assets/data/adv/ch03-adv.js — Phòng Luyện Nâng Cao 9–10đ (Chương III: Số nguyên ℤ)
 * Chưng cất 4 chiêu cốt lõi từ hệ thống bài tập nâng cao Toán 6 (biên soạn mới 100%).
 */
(function () {
  'use strict';
  window.TOAN6_CHAPTER_ADV = window.TOAN6_CHAPTER_ADV || {};

  window.TOAN6_CHAPTER_ADV.ch03 = [
    /* ===================== CHIÊU 1/4 ===================== */
    {
      id: 'c3-a1',
      badge: 'Chiêu 1/4 · Tổng dãy số nguyên đan dấu',
      title: 'Tính nhanh tổng dãy số nguyên đan dấu (Nhóm 2 hoặc Nhóm 4 số hạng)',
      signal: 'Tổng kéo dài gồm các số nguyên cách đều có dấu <strong>+ / − đan xen tuần hoàn</strong> (như 1 − 2 + 3 − 4 + … hoặc nhóm 4 dấu + − − +).',
      method: '<strong>Bước 1:</strong> Đếm số số hạng = (số cuối − số đầu) : khoảng cách + 1. <strong>Bước 2:</strong> Ghép từng <strong>nhóm 2 số</strong> hoặc <strong>nhóm 4 số</strong> có cùng giá trị, rồi cộng riêng số lẻ dư ở cuối (nếu có).',
      trap: 'Đếm nhầm số cặp hoặc bỏ quên số hạng đứng lẻ cuối dãy khi tổng số số hạng là <strong>số lẻ</strong>!',
      example: {
        problem: 'Tính nhanh tổng: S = 1 − 4 + 7 − 10 + 13 − 16 + … + 97 − 100.',
        hint: 'Xác định khoảng cách giữa phần số tự nhiên (1; 4; 7; …; 100), đếm tổng số số hạng rồi ghép từng cặp 2 số liên tiếp.',
        steps: [
          '<strong>Bước 1 (Đếm số số hạng):</strong> Dãy 1; 4; 7; …; 100 cách đều 3 đơn vị nên có (100 − 1) : 3 + 1 = <strong>34 số hạng</strong>.',
          '<strong>Bước 2 (Ghép nhóm 2 số):</strong> Chia 34 số hạng thành 34 : 2 = <strong>17 cặp</strong>: S = (1 − 4) + (7 − 10) + … + (97 − 100).',
          '<strong>Bước 3 (Tính kết quả):</strong> Mỗi cặp đều bằng <strong>−3</strong> ⇒ S = 17 · (−3) = <strong>−51</strong>.'
        ]
      },
      practice: {
        q: 'Tính nhanh tổng A = 1 − 2 + 3 − 4 + 5 − 6 + … + 99 − 100 + 101. Giá trị của A là:',
        opts: ['−50', '50', '51', '−51'],
        ans: 2,
        exp: 'Ghép 100 số đầu thành 50 cặp: (1 − 2) + (3 − 4) + … + (99 − 100) = 50 · (−1) = −50. Cộng thêm số lẻ cuối cùng +101 ⇒ A = −50 + 101 = 51.'
      }
    },

    /* ===================== CHIÊU 2/4 ===================== */
    {
      id: 'c3-a2',
      badge: 'Chiêu 2/4 · Tích bằng 0 & Lũy thừa chẵn trong ℤ',
      title: 'Tìm x ∈ ℤ với tích bằng 0 và lũy thừa bậc chẵn (Đủ 2 dấu âm & dương)',
      signal: 'Phương trình tìm x ∈ ℤ có dạng <strong>A · B = 0</strong> hoặc chứa <strong>bình phương / lũy thừa mũ chẵn</strong> như (x − a)² = k², (x + a)⁴ = 16.',
      method: 'Áp dụng 2 nguyên tắc: <strong>① A · B = 0 ⇔ A = 0 hoặc B = 0</strong> (giải từng thừa số rồi lọc x ∈ ℤ). <strong>② Mũ chẵn: A² = k² (k > 0) ⇔ A = k hoặc A = −k</strong>.',
      trap: 'Quên <strong>nghiệm âm</strong> khi hạ mũ chẵn (thấy (x − 2)² = 16 chỉ lấy x − 2 = 4 mà bỏ sót −4), hoặc quên loại kết quả không chia hết khi cần x ∈ ℤ!',
      example: {
        problem: 'Tìm tất cả các số nguyên x thỏa mãn: (3x + 9) · [(x − 2)² − 16] = 0.',
        hint: 'Tích bằng 0 khi từng thừa số bằng 0. Ở thừa số thứ hai, viết 16 = 4² = (−4)² để lấy đủ cả 2 trường hợp.',
        steps: [
          '<strong>Bước 1 (Tách tích bằng 0):</strong> (3x + 9) · [(x − 2)² − 16] = 0 ⇒ 3x + 9 = 0 hoặc (x − 2)² − 16 = 0.',
          '<strong>Bước 2 (Giải TH1):</strong> 3x + 9 = 0 ⇒ 3x = −9 ⇒ <strong>x = −3</strong> (nhận vì −3 ∈ ℤ).',
          '<strong>Bước 3 (Giải TH2 — Mũ chẵn đủ 2 dấu):</strong> (x − 2)² = 16 = 4² = (−4)² ⇒ x − 2 = 4 (được <strong>x = 6</strong>) hoặc x − 2 = −4 (được <strong>x = −2</strong>).',
          '<strong>Bước 4 (Kết luận):</strong> Vậy tập các số nguyên x cần tìm là <strong>x ∈ {−3; −2; 6}</strong>.'
        ]
      },
      practice: {
        q: 'Có bao nhiêu số nguyên x thỏa mãn (2x − 5) · [(x + 1)² − 25] = 0?',
        opts: ['1 giá trị (x = 4)', '2 giá trị (x = −6; x = 4)', '3 giá trị (kể cả 5 : 2)', 'Không có số nguyên nào'],
        ans: 1,
        exp: '2x − 5 = 0 ⇒ 2x = 5 không có nghiệm nguyên x ∈ ℤ (loại). (x + 1)² = 25 cho đúng 2 nghiệm đối dấu: x + 1 = 5 ⇒ x = 4 và x + 1 = −5 ⇒ x = −6. Vậy có 2 giá trị!'
      }
    },

    /* ===================== CHIÊU 3/4 ===================== */
    {
      id: 'c3-a3',
      badge: 'Chiêu 3/4 · Phương trình nghiệm nguyên dạng tích',
      title: 'Tìm cặp (x; y) ∈ ℤ dạng tích (x − a)(y + b) = k (Lập bảng ước âm & dương)',
      signal: 'Tìm các cặp số nguyên <strong>(x; y) ∈ ℤ</strong> thỏa mãn tích hai biểu thức bậc nhất bằng hằng số nguyên: <strong>(x − a)(y + b) = k</strong>.',
      method: 'Vì x, y ∈ ℤ nên mỗi thừa số là một <strong>ước nguyên của k</strong>. Liệt kê đủ <strong>cả cặp ước dương lẫn cặp ước âm</strong>, tận dụng tính chẵn/lẻ (nếu có 2x ± 1) để lọc nhanh rồi giải từng cặp.',
      trap: 'Chỉ xét các ước dương mà bỏ sót <strong>các cặp ước âm</strong> (như (−1) · (−6) = 6), làm mất một nửa số cặp nghiệm!',
      example: {
        problem: 'Tìm tất cả các cặp số nguyên (x; y) thỏa mãn: (2x − 1)(y + 4) = −6.',
        hint: 'Vì x ∈ ℤ nên 2x − 1 luôn là số nguyên LẺ. Hãy chọn đủ các ước lẻ (cả âm và dương) của −6 để lập bảng thật gọn!',
        steps: [
          '<strong>Bước 1 (Lọc ước lẻ của −6):</strong> Ư(−6) = {−6; −3; −2; −1; 1; 2; 3; 6}. Vì <strong>2x − 1 luôn lẻ</strong> nên 2x − 1 ∈ {−3; −1; 1; 3}.',
          '<strong>Bước 2 (2 cặp với 2x − 1 âm):</strong> • 2x − 1 = −3 và y + 4 = 2 ⇒ <strong>(x; y) = (−1; −2)</strong>. • 2x − 1 = −1 và y + 4 = 6 ⇒ <strong>(x; y) = (0; 2)</strong>.',
          '<strong>Bước 3 (2 cặp với 2x − 1 dương):</strong> • 2x − 1 = 1 và y + 4 = −6 ⇒ <strong>(x; y) = (1; −10)</strong>. • 2x − 1 = 3 và y + 4 = −2 ⇒ <strong>(x; y) = (2; −6)</strong>.',
          '<strong>Bước 4 (Kết luận):</strong> Có 4 cặp thỏa mãn: <strong>(x; y) ∈ {(−1; −2); (0; 2); (1; −10); (2; −6)}</strong>.'
        ]
      },
      practice: {
        q: 'Có tất cả bao nhiêu cặp số nguyên (x; y) thỏa mãn (x + 3)(y − 1) = −5?',
        opts: ['2 cặp', '3 cặp', '4 cặp', '6 cặp'],
        ans: 2,
        exp: 'Số −5 có 4 cặp ước nguyên có thứ tự: (1; −5), (−1; 5), (5; −1) và (−5; 1). Mỗi cặp cho 1 cặp (x; y) ∈ ℤ khác nhau ⇒ có đúng 4 cặp: (−2; −4), (−4; 6), (2; 0) và (−8; 2).'
      }
    },

    /* ===================== CHIÊU 4/4 ===================== */
    {
      id: 'c3-a4',
      badge: 'Chiêu 4/4 · Chia hết chứa ẩn n trong ℤ',
      title: 'Tìm n ∈ ℤ để (an + b) ⋮ (cn + d) (Khử n & Xét đủ ước âm/dương)',
      signal: 'Tìm <strong>n ∈ ℤ</strong> sao cho biểu thức chứa n chia hết cho biểu thức khác cũng chứa n: <strong>(an + b) ⋮ (cn + d)</strong> hoặc "cn + d là ước của an + b".',
      method: '<strong>Khử ẩn n bằng cách tách bội mẫu:</strong> Viết an + b = k · (cn + d) + r (nếu cần thì nhân thêm hệ số rồi thử lại cuối bài). Khi đó <strong>r ⋮ (cn + d)</strong> ⇒ cn + d ∈ Ư(r) gồm đủ <strong>ước âm &amp; ước dương</strong>.',
      trap: 'Quên xét <strong>các ước âm của số dư r</strong> nên thiếu nửa số nghiệm! Nếu bước khử n có nhân thêm thừa số, nhớ <strong>thử lại vào đề gốc</strong>.',
      example: {
        problem: 'Tìm tất cả các số nguyên n sao cho (4n − 3) ⋮ (2n + 1).',
        hint: 'Nhận xét 4n gấp đôi 2n: hãy tách 4n − 3 theo bội 2 · (2n + 1) để khử sạch ẩn n ở phần dư.',
        steps: [
          '<strong>Bước 1 (Tách bội mẫu để khử n):</strong> Ta viết 4n − 3 = (4n + 2) − 5 = <strong>2(2n + 1) − 5</strong>.',
          '<strong>Bước 2 (Đưa về ước hằng số):</strong> Vì 2(2n + 1) ⋮ (2n + 1) nên để (4n − 3) ⋮ (2n + 1) thì <strong>5 ⋮ (2n + 1)</strong> ⇒ 2n + 1 ∈ Ư(5) = {−5; −1; 1; 5}.',
          '<strong>Bước 3 (Giải 4 trường hợp):</strong> • 2n + 1 = −5 ⇒ n = −3 · • 2n + 1 = −1 ⇒ n = −1 · • 2n + 1 = 1 ⇒ n = 0 · • 2n + 1 = 5 ⇒ n = 2.',
          '<strong>Bước 4 (Kết luận):</strong> Cả 4 giá trị đều nguyên, vậy <strong>n ∈ {−3; −1; 0; 2}</strong>.'
        ]
      },
      practice: {
        q: 'Tìm tất cả các số nguyên n sao cho (2n + 7) ⋮ (n + 2). Tập hợp các giá trị n thỏa mãn là:',
        opts: ['{−1; 1}', '{−5; −3; −1; 1}', '{−3; −1; 1; 3}', '{−5; −1; 1; 5}'],
        ans: 1,
        exp: 'Tách 2n + 7 = 2(n + 2) + 3. Để (2n + 7) ⋮ (n + 2) thì 3 ⋮ (n + 2) ⇒ n + 2 ∈ {−3; −1; 1; 3}. Trừ 2 ở cả 4 giá trị ta được n ∈ {−5; −3; −1; 1}.'
      }
    }
  ];
})();
