/**
 * assets/data/adv/ch06-adv.js — Chuyên Đề Nâng Cao 9–10đ Chương VI: Phân Số (5 Chiêu Cốt Lõi)
 * Chưng cất phương pháp cốt lõi Toán 6 nâng cao (NSHM) · Biên soạn bộ ví dụ & bài thực chiến hoàn toàn mới
 * Chuẩn sgk-to-web v4.2 · 9 Luật Thép (0 LaTeX thô · 0 Markdown thô · Unicode chuẩn)
 */
(function () {
  'use strict';
  window.TOAN6_CHAPTER_ADV = window.TOAN6_CHAPTER_ADV || {};

  window.TOAN6_CHAPTER_ADV.ch06 = [
    /* ===================== CHIÊU 1 ===================== */
    {
      id: 'c6-a1',
      badge: 'Chiêu 1 · Bài 23 · Giá trị nguyên & Tối giản',
      title: 'Tìm n ∈ ℤ để phân số nguyên & Chứng minh phân số tối giản',
      signal: 'Phân số có ẩn <strong>n</strong> ở cả tử và mẫu (như (2n + 7)/(n + 1)), yêu cầu tìm <strong>n ∈ ℤ</strong> để phân số nhận giá trị nguyên, hoặc chứng minh phân số tối giản với mọi n ∈ ℤ.',
      method: '<strong>Giá trị nguyên:</strong> Tách tử theo mẫu để đưa về <em>số nguyên + hằng số / mẫu</em>, rồi ép mẫu thuộc tập ước <strong>Ư(hằng số)</strong>. <strong>Tối giản:</strong> Đặt d = ƯCLN(tử, mẫu) (d ∈ ℕ*), nhân hệ số rồi trừ nhau để <strong>khử sạch n</strong> ⇒ 1 ⋮ d ⇒ d = 1.',
      trap: 'Khi tìm n ∈ ℤ rất hay <strong>bỏ sót ước âm</strong> (chỉ lấy ước dương nên thiếu nửa đáp số), hoặc quên kiểm tra điều kiện <strong>mẫu khác 0</strong> trước khi kết luận!',
      example: {
        problem: 'a) Tìm các số nguyên n để phân số A = (2n + 7)/(n + 1) có giá trị nguyên (n ≠ −1).   b) Chứng minh phân số B = (3n + 4)/(2n + 3) tối giản với mọi n ∈ ℤ.',
        hint: 'Ý a tách 2n + 7 = 2(n + 1) + 5 để tách phần nguyên 2. Ý b gọi d = ƯCLN(3n + 4, 2n + 3), nhân 2 và 3 để cùng tạo 6n rồi trừ khử n.',
        steps: [
          '<strong>Bước 1 (Ý a — Tách phần nguyên):</strong> Với n ≠ −1, ta viết A = [2(n + 1) + 5] / (n + 1) = <strong>2 + 5/(n + 1)</strong>.',
          '<strong>Bước 2 (Ý a — Xét đủ ước âm &amp; dương):</strong> Để A ∈ ℤ thì 5 ⋮ (n + 1) ⇒ n + 1 ∈ Ư(5) = {−5; −1; 1; 5} ⇒ n ∈ <strong>{−6; −2; 0; 4}</strong> (đều thỏa n ≠ −1).',
          '<strong>Bước 3 (Ý b — Đặt ƯCLN và nhân khử n):</strong> Gọi d = ƯCLN(3n + 4, 2n + 3) (d ∈ ℕ*). Ta có (3n + 4) ⋮ d ⇒ <strong>(6n + 8) ⋮ d</strong>; và (2n + 3) ⋮ d ⇒ <strong>(6n + 9) ⋮ d</strong>.',
          '<strong>Bước 4 (Ý b — Chốt d = 1):</strong> Suy ra [(6n + 9) − (6n + 8)] ⋮ d ⇒ <strong>1 ⋮ d</strong> ⇒ d = 1. Vậy phân số B tối giản với mọi n ∈ ℤ ✓.'
        ]
      },
      practice: {
        q: 'Có bao nhiêu số nguyên n để phân số M = (3n + 8)/(n + 2) có giá trị là một số nguyên?',
        opts: ['2 giá trị', '3 giá trị', '4 giá trị', '6 giá trị'],
        ans: 2,
        exp: 'Tách M = [3(n + 2) + 2]/(n + 2) = 3 + 2/(n + 2) (n ≠ −2). Để M ∈ ℤ thì (n + 2) ∈ Ư(2) = {−2; −1; 1; 2} ⇒ n ∈ {−4; −3; −1; 0}: có đúng 4 giá trị nguyên.'
      }
    },

    /* ===================== CHIÊU 2 ===================== */
    {
      id: 'c6-a2',
      badge: 'Chiêu 2 · Bài 24 · So sánh siêu tốc',
      title: 'So sánh bằng Phần bù với 1, Phần hơn với 1 & Phân số trung gian',
      signal: 'Hai phân số có tử và mẫu lớn khiến việc quy đồng mẫu số rất cồng kềnh, nhưng có <strong>hiệu giữa tử và mẫu bằng nhau</strong> hoặc có thể kẹp qua một phân số gọn ở giữa.',
      method: '<strong>1. Phần bù (PS &lt; 1):</strong> Tính 1 − a/b; <strong>phần bù bé hơn thì phân số LỚN hơn</strong>. <strong>2. Phần hơn (PS &gt; 1):</strong> Tính a/b − 1; <strong>phần hơn lớn hơn thì phân số LỚN hơn</strong>. <strong>3. Trung gian:</strong> Ghép <em>tử phân số này với mẫu phân số kia</em> (hoặc mốc 1/2) để bắc cầu.',
      trap: 'Rất dễ <strong>ngược chiều ở Phần bù với 1</strong>: thấy 1/98 &gt; 1/2026 lại kết luận 97/98 &gt; 2025/2026! Nhớ mẹo: chiếc bánh bị thiếu <em>ít hơn</em> thì phần còn lại <em>lớn hơn</em>.',
      example: {
        problem: 'Không quy đồng mẫu, hãy so sánh: a) 97/98 và 2025/2026;   b) 47/43 và 65/61;   c) 23/59 và 29/53.',
        hint: 'Ý a cả hai bé hơn 1 → dùng phần bù với 1; Ý b cả hai lớn hơn 1 → dùng phần hơn với 1; Ý c ghép tử 23 với mẫu 53 làm phân số trung gian.',
        steps: [
          '<strong>Bước 1 (Ý a — Phần bù với 1):</strong> Ta có 1 − 97/98 = <strong>1/98</strong> và 1 − 2025/2026 = <strong>1/2026</strong>. Vì 1/98 &gt; 1/2026 (phần bù lớn hơn) nên <strong>97/98 &lt; 2025/2026</strong>.',
          '<strong>Bước 2 (Ý b — Phần hơn với 1):</strong> Ta có 47/43 − 1 = <strong>4/43</strong> và 65/61 − 1 = <strong>4/61</strong>. Vì 4/43 &gt; 4/61 (phần hơn lớn hơn) nên <strong>47/43 &gt; 65/61</strong>.',
          '<strong>Bước 3 (Ý c — Phân số trung gian 23/53):</strong> Vì 59 &gt; 53 nên 23/59 &lt; <strong>23/53</strong>; lại vì 23 &lt; 29 nên <strong>23/53</strong> &lt; 29/53. Bắc cầu suy ra <strong>23/59 &lt; 29/53</strong> ✓.'
        ]
      },
      practice: {
        q: 'Cho ba phân số A = 95/97, B = 2023/2025 và C = 19/21. Thứ tự sắp xếp ĐÚNG từ bé đến lớn là:',
        opts: ['B &lt; A &lt; C', 'A &lt; B &lt; C', 'C &lt; A &lt; B', 'C &lt; B &lt; A'],
        ans: 2,
        exp: 'Tính phần bù với 1: 1 − C = 2/21; 1 − A = 2/97; 1 − B = 2/2025. Vì 2/21 &gt; 2/97 &gt; 2/2025 nên phần bù càng bé thì phân số càng lớn ⇒ C &lt; A &lt; B.'
      }
    },

    /* ===================== CHIÊU 3 ===================== */
    {
      id: 'c6-a3',
      badge: 'Chiêu 3 · Bài 25 · Tổng khử liên tiếp',
      title: 'Tính nhanh Tổng phân số quy luật khử liên tiếp',
      signal: 'Tổng kéo dài gồm nhiều phân số dạng <strong>a/[n(n + k)]</strong>: mỗi mẫu là tích hai số cách đều k đơn vị, thừa số sau của mẫu này lặp lại thành thừa số đầu của mẫu tiếp theo.',
      method: 'Dùng công thức lõi <strong>k/[n(n + k)] = 1/n − 1/(n + k)</strong>. Nếu tử số a ≠ k, rút hệ số <strong>a/k</strong> ra ngoài ngoặc để biến tử đúng bằng khoảng cách k, sau đó <strong>khử sạch mọi số hạng ở giữa</strong>, chỉ còn số đầu trừ số cuối!',
      trap: 'Quên kiểm tra khoảng cách k ở mẫu: thấy 1/(1·4) lại tách thành 1/1 − 1/4 là <strong>SAI</strong> vì 1/1 − 1/4 = <strong>3</strong>/(1·4) — bắt buộc phải đặt hệ số <strong>1/3</strong> ra ngoài!',
      example: {
        problem: 'Tính giá trị biểu thức: M = 5/(2·5) + 5/(5·8) + 5/(8·11) + … + 5/(29·32).',
        hint: 'Khoảng cách hai thừa số ở mẫu là k = 3, còn tử là 5 → rút 5/3 ra ngoài để tử bên trong đều bằng 3!',
        steps: [
          '<strong>Bước 1 (Chỉnh hệ số tử khớp khoảng cách k = 3):</strong> Rút 5/3 ra ngoài ngoặc: M = (5/3) · [3/(2·5) + 3/(5·8) + 3/(8·11) + … + 3/(29·32)].',
          '<strong>Bước 2 (Tách hiệu từng phân số):</strong> Áp dụng 3/[n(n + 3)] = 1/n − 1/(n + 3), ta được M = (5/3) · (1/2 − 1/5 + 1/5 − 1/8 + 1/8 − … + 1/29 − 1/32).',
          '<strong>Bước 3 (Khử liên tiếp &amp; Rút gọn):</strong> Mọi cặp đối nhau ở giữa triệt tiêu hết, còn lại M = (5/3) · (1/2 − 1/32) = (5/3) · (15/32) = <strong>25/32</strong> ✓.'
        ]
      },
      practice: {
        q: 'Giá trị rút gọn của tổng N = 1/(1·4) + 1/(4·7) + 1/(7·10) + … + 1/(37·40) bằng:',
        opts: ['39/40', '13/40', '13/37', '1/40'],
        ans: 1,
        exp: 'Khoảng cách mẫu k = 3 nên rút 1/3 ra ngoài: N = (1/3)·(1 − 1/4 + 1/4 − … − 1/40) = (1/3)·(1 − 1/40) = (1/3)·(39/40) = 13/40.'
      }
    },

    /* ===================== CHIÊU 4 ===================== */
    {
      id: 'c6-a4',
      badge: 'Chiêu 4 · Ôn Chương VI · Bất đẳng thức 1/k²',
      title: 'Chứng minh bất đẳng thức tổng phân số dạng 1/k² bằng kỹ thuật kẹp',
      signal: 'Tổng các phân số có mẫu là <strong>bình phương liên tiếp</strong> S = 1/a² + 1/(a + 1)² + … + 1/b² yêu cầu chứng minh S bé hơn hoặc lớn hơn một phân số cho trước (không tính trực tiếp được!).',
      method: 'Với mọi số tự nhiên k ≥ 2, thay mẫu k² = k·k bằng tích hai số liên tiếp để <strong>kẹp hai đầu</strong>: <strong>1/[k(k + 1)] &lt; 1/k² &lt; 1/[(k − 1)k]</strong>. Sau đó tách hiệu khử liên tiếp 1/n − 1/(n + 1) để chặn gọn cả cận trên lẫn cận dưới!',
      trap: 'Nhầm chiều khi đổi mẫu dương: mẫu <strong>càng lớn thì phân số càng bé</strong> (k(k + 1) &gt; k² ⇒ 1/[k(k + 1)] <strong>&lt;</strong> 1/k²). Nếu tổng bắt đầu từ 1/1² = 1 thì giữ nguyên số 1, chỉ kẹp từ 1/2² trở đi!',
      example: {
        problem: 'Cho S = 1/3² + 1/4² + 1/5² + … + 1/10². Chứng minh rằng 8/33 &lt; S &lt; 2/5.',
        hint: 'Chứng minh cận trên bằng 1/k² &lt; 1/[(k − 1)k], rồi chứng minh cận dưới bằng 1/k² &gt; 1/[k(k + 1)] với k từ 3 đến 10.',
        steps: [
          '<strong>Bước 1 (Thiết lập kẹp trên):</strong> Với mọi k ∈ {3; 4; …; 10}, vì k² &gt; (k − 1)·k nên <strong>1/k² &lt; 1/[(k − 1)k] = 1/(k − 1) − 1/k</strong>.',
          '<strong>Bước 2 (Khử liên tiếp ra cận trên):</strong> Cộng các bất đẳng thức từ k = 3 đến 10: S &lt; (1/2 − 1/3) + (1/3 − 1/4) + … + (1/9 − 1/10) = 1/2 − 1/10 = 4/10 = <strong>2/5</strong>.',
          '<strong>Bước 3 (Thiết lập kẹp dưới):</strong> Tương tự, vì k² &lt; k·(k + 1) nên <strong>1/k² &gt; 1/[k(k + 1)] = 1/k − 1/(k + 1)</strong>.',
          '<strong>Bước 4 (Khử liên tiếp ra cận dưới):</strong> Cộng từ k = 3 đến 10: S &gt; (1/3 − 1/4) + (1/4 − 1/5) + … + (1/10 − 1/11) = 1/3 − 1/11 = <strong>8/33</strong>. Vậy <strong>8/33 &lt; S &lt; 2/5</strong> (đpcm) ✓.'
        ]
      },
      practice: {
        q: 'Cho P = 1/2² + 1/3² + 1/4² + … + 1/20². Dùng đánh giá chặn trên 1/k² &lt; 1/[(k − 1)k], ta suy ra P bé hơn phân số nào sau đây?',
        opts: ['19/42', '19/20', '20/21', '1/20'],
        ans: 1,
        exp: 'Với k từ 2 đến 20: 1/k² &lt; 1/(k − 1) − 1/k ⇒ P &lt; (1 − 1/2) + (1/2 − 1/3) + … + (1/19 − 1/20) = 1 − 1/20 = 19/20.'
      }
    },

    /* ===================== CHIÊU 5 ===================== */
    {
      id: 'c6-a5',
      badge: 'Chiêu 5 · Bài 27 · Quy về đơn vị & Làm chung',
      title: 'Toán lời văn Hai bài toán phân số quy về đơn vị (Đọc sách · Vòi nước)',
      signal: 'Bài toán đọc sách nhiều ngày xuất hiện cụm <strong>"của phần CÒN LẠI"</strong>, hoặc bài toán <strong>hai vòi nước / hai đội cùng làm chung</strong> một công việc mà không cho tổng khối lượng.',
      method: 'Coi cả cuốn sách hoặc cả bể nước là <strong>1 đơn vị</strong>. <strong>Đọc sách:</strong> Quy mỗi ngày về <em>phân số của cả cuốn</em> rồi dùng phép CHIA tìm tổng trang. <strong>Hai vòi nước:</strong> Tính phần bể chảy trong <strong>1 giờ</strong> mỗi vòi, cộng ra năng suất chung rồi lấy <strong>1 : năng suất chung</strong>.',
      trap: 'Ở bài đọc sách, cấm cộng thẳng hai phân số khi ngày 2 tính trên <strong>"phần còn lại"</strong> (khác đơn vị gốc!). Ở bài 2 vòi nước, tuyệt đối không lấy trung bình cộng (a + b)/2 thời gian của hai vòi!',
      example: {
        problem: 'a) Minh đọc một cuốn truyện trong 3 ngày: ngày 1 đọc 1/5 số trang, ngày 2 đọc 3/8 số trang còn lại, ngày 3 đọc nốt 90 trang thì hết. Cuốn truyện có bao nhiêu trang?   b) Vòi I chảy riêng đầy bể trong 6 giờ, vòi II chảy riêng đầy bể trong 4 giờ. Mở cùng lúc cả hai vòi thì sau bao lâu đầy bể?',
        hint: 'Ý a quy ngày 2 về phân số của CẢ CUỐN trước khi tìm phân số ứng với 90 trang. Ý b tính phần bể mỗi vòi chảy trong 1 giờ rồi cộng lại.',
        steps: [
          '<strong>Bước 1 (Ý a — Quy ngày 2 về cả cuốn):</strong> Sau ngày 1 còn lại 1 − 1/5 = <strong>4/5</strong> cuốn truyện ⇒ Ngày 2 Minh đọc (3/8)·(4/5) = <strong>3/10</strong> cuốn truyện.',
          '<strong>Bước 2 (Ý a — Tìm tổng trang):</strong> Ngày 3 ứng với 1 − 1/5 − 3/10 = <strong>1/2</strong> cuốn truyện ⇒ Cả cuốn truyện có: 90 : (1/2) = <strong>180 trang</strong>.',
          '<strong>Bước 3 (Ý b — Năng suất chung 1 giờ):</strong> Trong 1 giờ, vòi I chảy 1/6 bể, vòi II chảy 1/4 bể ⇒ Cả hai vòi chảy được: 1/6 + 1/4 = <strong>5/12 bể</strong>.',
          '<strong>Bước 4 (Ý b — Thời gian đầy bể):</strong> Mở cùng lúc hai vòi thì bể đầy sau: 1 : (5/12) = <strong>12/5 giờ</strong> (tức <strong>2 giờ 24 phút</strong>) ✓.'
        ]
      },
      practice: {
        q: 'Vòi A chảy riêng đầy bể trong 10 giờ, vòi B chảy riêng đầy bể trong 15 giờ. Nếu mở cả hai vòi cùng lúc thì sau bao lâu đầy bể?',
        opts: ['5 giờ', '6 giờ', '12,5 giờ', '25 giờ'],
        ans: 1,
        exp: 'Trong 1 giờ, cả hai vòi chảy được 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6 bể ⇒ Thời gian đầy bể là 1 : (1/6) = 6 giờ (cẩn thận bẫy lấy trung bình cộng 12,5 giờ!).'
      }
    }
  ];
})();
