/**
 * assets/data/adv/ch09-adv.js — Chuyên đề Nâng cao 9–10đ (Chương IX: Dữ liệu và xác suất thực nghiệm)
 * Chưng cất phương pháp cốt lõi chuẩn Toán 6 (Lớp 6A03) · 4 Chiêu 9–10đ · Số liệu tự biên soạn hoàn toàn
 */
(function () {
  'use strict';
  window.TOAN6_CHAPTER_ADV = window.TOAN6_CHAPTER_ADV || {};

  window.TOAN6_CHAPTER_ADV.ch09 = [
    /* ===================== CHIÊU 1 ===================== */
    {
      id: 'c9-a1',
      badge: 'Chiêu 1 · Thống kê & Biểu đồ · 9 điểm',
      title: 'Phát hiện dữ liệu phi lí & Phân tích chênh lệch, tỉ số % tăng/giảm từ Biểu đồ tranh và Biểu đồ cột kép',
      signal: 'Đề bài cho bảng thống kê, biểu đồ tranh (có nửa biểu tượng) hoặc biểu đồ cột kép so sánh 2 năm / 2 nhóm rồi yêu cầu <strong>tìm dữ liệu phi lí</strong>, <strong>kiểm chứng nhận xét Đúng/Sai</strong> hoặc tính <strong>tỉ số % tăng/giảm</strong> so với mốc ban đầu.',
      method: '<strong>Quy tắc 3 chốt đọc biểu đồ 10 điểm:</strong> (1) Đọc ngay <strong>chú giải quy ước &amp; đơn vị trục tung</strong> (nửa hình = nửa hệ số quy ước). (2) Kiểm tra tính hợp lí bằng 2 chốt: đúng đối tượng phân loại và tổng các mục khớp tổng sĩ số. (3) Tính <strong>% tăng/giảm so với mốc gốc</strong> = <strong>(Chênh lệch : Giá trị mốc gốc) · 100%</strong> — luôn lấy giá trị đứng sau chữ "so với" làm mẫu số!',
      trap: 'Nhầm <strong>mức tăng tuyệt đối</strong> (hiệu hai cột) với <strong>tỉ lệ % tăng</strong> (hiệu chia cho mốc ban đầu), hoặc chỉ thấy 2 nhóm tăng mà vội kết luận "tất cả các nhóm đều tăng" mà quên soát hết mọi cặp cột.',
      example: {
        problem: 'Biểu đồ cột kép thống kê số lượt mượn sách tại thư viện trường của 3 khối lớp năm 2024 và năm 2025: Khối 6 (400 | 500 lượt), Khối 7 (600 | 720 lượt), Khối 8 (320 | 300 lượt). a) Nhận xét "Năm 2025, lượt mượn sách ở cả 3 khối đều tăng so với năm 2024" đúng hay sai? b) So với năm 2024, giữa Khối 6 và Khối 7, khối nào có mức tăng tuyệt đối lớn hơn và khối nào có tỉ lệ % tăng cao hơn?',
        hint: 'Câu a chỉ cần tìm 1 khối bị giảm để bác bỏ. Câu b nhớ tính riêng: Hiệu = Năm 2025 − Năm 2024, rồi chia cho đúng số liệu năm 2024!',
        steps: [
          '<strong>Bước 1 (Kiểm chứng câu a):</strong> Xét Khối 8: năm 2024 có 320 lượt, năm 2025 chỉ còn 300 lượt (giảm 20 lượt vì 300 &lt; 320) ⇒ Nhận xét đó <strong>SAI</strong>.',
          '<strong>Bước 2 (Tính mức tăng tuyệt đối):</strong> Khối 6 tăng 500 − 400 = <strong>100 lượt</strong>; Khối 7 tăng 720 − 600 = <strong>120 lượt</strong> ⇒ Về số lượng tuyệt đối, <strong>Khối 7 tăng nhiều hơn</strong> (120 &gt; 100).',
          '<strong>Bước 3 (Tính tỉ lệ % tăng so với năm 2024):</strong> Khối 6 tăng (100 : 400) · 100% = <strong>25%</strong>; Khối 7 tăng (120 : 600) · 100% = <strong>20%</strong>.',
          '<strong>Bước 4 (Kết luận so sánh):</strong> Tính theo tỉ số phần trăm, <strong>Khối 6 tăng cao hơn</strong> (25% &gt; 20%) dù mức tăng tuyệt đối nhỏ hơn Khối 7!'
        ]
      },
      practice: {
        q: 'Trên biểu đồ tranh quy ước 1 biểu tượng cuốn vở ứng với 10 quyển (nửa biểu tượng = 5 quyển), tháng 1 tổ 6A03 góp 2 hình đầy và 1 nửa hình; tháng 2 góp 3 hình đầy và 1 nửa hình. So với tháng 1, số quyển vở tháng 2 tăng thêm bao nhiêu phần trăm?',
        opts: ['28,6%', '40%', '10%', '140%'],
        ans: 1,
        exp: 'Tháng 1 góp 2 · 10 + 5 = 25 quyển; tháng 2 góp 3 · 10 + 5 = 35 quyển (tăng 10 quyển). Tỉ lệ % tăng so với tháng 1 là (10 : 25) · 100% = 40%.'
      }
    },

    /* ===================== CHIÊU 2 ===================== */
    {
      id: 'c9-a2',
      badge: 'Chiêu 2 · Đếm không gian kết quả · 9–10 điểm',
      title: 'Đếm đầy đủ không gian kết quả có thể bằng Bảng lưới & Sơ đồ cây',
      signal: 'Thí nghiệm gồm <strong>2 bước liên tiếp</strong> hoặc <strong>chọn đồng thời 2 đối tượng</strong> (tung 2 đồng xu, rút 2 thẻ từ hộp có hoàn lại hay không hoàn lại, ghép 2 món ăn, chọn đường đi nhiều chặng) và yêu cầu <strong>đếm đủ, không sót, không trùng</strong>.',
      method: '<strong>Phân biệt rõ 2 tình huống:</strong> (1) <strong>Có thứ tự / Có hoàn lại</strong> (tung 2 xu, rút thẻ ghi số rồi trả lại hộp, ghép 1 món chính + 1 đồ uống): lập <strong>Bảng lưới</strong> hoặc <strong>Sơ đồ cây</strong> ⇒ Tổng kết quả = <strong>m · n</strong>. (2) <strong>Lấy cùng lúc 2 vật khác nhau / Không tính thứ tự</strong>: chỉ ghép mỗi phần tử với các phần tử đứng sau nó từ trái sang phải ⇒ Tổng kết quả = <strong>n · (n − 1) : 2</strong>.',
      trap: 'Đếm trùng hai cặp đảo vị trí như <strong>(A; B) và (B; A)</strong> khi lấy đồng thời không tính thứ tự, hoặc quên phân biệt <strong>có hoàn lại</strong> (có thể ra 2 thẻ giống nhau) với <strong>không hoàn lại</strong> (không bao giờ lặp lại cùng 1 thẻ).',
      example: {
        problem: 'Trong hộp có 4 chiếc thẻ đánh số 1, 2, 3, 4. a) Nếu rút ngẫu nhiên 1 thẻ, ghi số rồi trả lại hộp, sau đó rút tiếp thẻ thứ hai thì có bao nhiêu kết quả có thể dạng (a; b)? b) Nếu rút ngẫu nhiên cùng lúc 2 thẻ (không tính thứ tự), hãy liệt kê tất cả kết quả có thể và đếm số kết quả có tổng 2 số là số chẵn.',
        hint: 'Câu a lập Bảng lưới 4 hàng × 4 cột. Câu b ghép từ trái sang phải (1 đi với 2, 3, 4; 2 đi với 3, 4; 3 đi với 4) để tuyệt đối không trùng!',
        steps: [
          '<strong>Bước 1 (Câu a — Có hoàn lại &amp; có thứ tự):</strong> Lần rút 1 có 4 khả năng (1, 2, 3, 4); vì trả thẻ lại hộp nên lần rút 2 vẫn có 4 khả năng. Lập Bảng lưới 4 × 4 ta có 4 · 4 = <strong>16 kết quả có thể</strong> (gồm cả 4 cặp trùng nhau (1; 1), (2; 2), (3; 3), (4; 4)).',
          '<strong>Bước 2 (Câu b — Rút đồng thời 2 thẻ, không tính thứ tự):</strong> Ghép lần lượt với các số lớn hơn đứng sau: {1; 2}, {1; 3}, {1; 4}, {2; 3}, {2; 4}, {3; 4} ⇒ có tất cả 3 + 2 + 1 = <strong>6 kết quả có thể</strong> (khớp công thức 4 · 3 : 2 = 6).',
          '<strong>Bước 3 (Lọc tổng 2 số là số chẵn):</strong> Tổng 2 số chẵn khi cả 2 cùng lẻ hoặc cả 2 cùng chẵn ⇒ chỉ có <strong>{1; 3}</strong> (tổng 4) và <strong>{2; 4}</strong> (tổng 6). Vậy có <strong>2 kết quả</strong> thỏa mãn.'
        ]
      },
      practice: {
        q: 'Trong túi có 5 viên bi khác màu (Xanh, Đỏ, Vàng, Tím, Trắng). Nếu lấy ngẫu nhiên cùng lúc 2 viên bi (không tính thứ tự), có tất cả bao nhiêu kết quả có thể xảy ra?',
        opts: ['25 kết quả', '20 kết quả', '10 kết quả', '9 kết quả'],
        ans: 2,
        exp: 'Vì lấy cùng lúc 2 viên bi khác nhau không tính thứ tự, ghép từ trái sang phải có 4 + 3 + 2 + 1 = 10 kết quả (hay 5 · 4 : 2 = 10; tránh lấy 5 · 4 = 20 vì bị đếm trùng cặp ngược).'
      }
    },

    /* ===================== CHIÊU 3 ===================== */
    {
      id: 'c9-a3',
      badge: 'Chiêu 3 · 2 xúc xắc & Sự kiện ghép · 9–10 điểm',
      title: 'Xác suất thực nghiệm với 2 xúc xắc & sự kiện ghép điều kiện',
      signal: 'Đề bài cho <strong>bảng tần số gieo 2 con xúc xắc</strong> (hoặc bảng chia khoảng) và hỏi xác suất thực nghiệm của <strong>sự kiện ghép điều kiện</strong> như tổng số chấm chẵn, chia hết cho 3, lớn hơn mốc k, hoặc sự kiện phủ định ("không nhỏ hơn", "không quá").',
      method: '<strong>3 bước lọc điều kiện chuẩn xác:</strong> (1) Dịch lời văn sang tập giá trị chính xác (<strong>lớn hơn 8</strong> là 9, 10, 11, 12; <strong>không nhỏ hơn 9</strong> tức ≥ 9 gồm cả 9; <strong>không quá 4</strong> tức ≤ 4). (2) Cộng tổng số lần xuất hiện <strong>k</strong> của đúng các giá trị thỏa mãn (hoặc dùng <strong>phần bù</strong>: k = n − số lần không thỏa). (3) Tính <strong>P = k / n</strong> rồi rút gọn tối giản hoặc đổi sang %.',
      trap: 'Nhầm lẫn giữa <strong>"lớn hơn k"</strong> (không tính mốc k) với <strong>"không nhỏ hơn k / ít nhất k"</strong> (tính cả mốc k); hoặc khi gieo 2 xúc xắc lại quên rằng tổng số chấm luôn nằm trong đoạn <strong>từ 2 đến 12</strong>.',
      example: {
        problem: 'Nam gieo đồng thời 2 con xúc xắc 60 lần và ghi bảng số lần xuất hiện của tổng số chấm: Tổng 2 (2 lần), Tổng 3 (4), Tổng 4 (5), Tổng 5 (6), Tổng 6 (9), Tổng 7 (10), Tổng 8 (9), Tổng 9 (6), Tổng 10 (4), Tổng 11 (3), Tổng 12 (2). Tính xác suất thực nghiệm của sự kiện A: "Tổng số chấm chia hết cho 3" và sự kiện B: "Tổng số chấm không nhỏ hơn 9".',
        hint: 'Kiểm tra tổng số lần gieo n = 60. Liệt kê đúng các tổng chia hết cho 3 trong đoạn 2..12, còn "không nhỏ hơn 9" là lấy từ 9 trở lên!',
        steps: [
          '<strong>Bước 1 (Kiểm tra tổng số lần thử n):</strong> n = 2 + 4 + 5 + 6 + 9 + 10 + 9 + 6 + 4 + 3 + 2 = <strong>60 lần</strong>.',
          '<strong>Bước 2 (Tính P(A) — Tổng chia hết cho 3):</strong> Các tổng từ 2 đến 12 chia hết cho 3 là <strong>3; 6; 9; 12</strong>. Số lần xuất hiện: k = 4 + 9 + 6 + 2 = <strong>21 lần</strong> ⇒ P(A) = 21 / 60 = <strong>7 / 20 = 35%</strong>.',
          '<strong>Bước 3 (Tính P(B) — Tổng không nhỏ hơn 9, tức ≥ 9):</strong> Các tổng thỏa mãn là <strong>9; 10; 11; 12</strong>. Số lần xuất hiện: k = 6 + 4 + 3 + 2 = <strong>15 lần</strong> ⇒ P(B) = 15 / 60 = <strong>1 / 4 = 25%</strong>.'
        ]
      },
      practice: {
        q: 'Minh gieo 2 con xúc xắc 50 lần, trong đó số lần ra tổng số chấm bằng 2; 3; 4; 5 lần lượt là 1; 3; 4; 5 lần, các lần còn lại đều có tổng từ 6 trở lên. Xác suất thực nghiệm của sự kiện "Tổng số chấm lớn hơn 4" là:',
        opts: ['74% (hay 37 / 50)', '84% (hay 21 / 25)', '16% (hay 4 / 25)', '86% (hay 43 / 50)'],
        ans: 1,
        exp: 'Dùng phần bù: các tổng KHÔNG lớn hơn 4 (tức ≤ 4) chỉ gồm tổng 2; 3; 4 với số lần là 1 + 3 + 4 = 8 lần (không loại tổng 5 vì 5 > 4). Suy ra số lần tổng > 4 là 50 − 8 = 42 lần ⇒ P = 42 / 50 = 21 / 25 = 84%.'
      }
    },

    /* ===================== CHIÊU 4 ===================== */
    {
      id: 'c9-a4',
      badge: 'Chiêu 4 · Bài toán ngược & Dự báo · 10 điểm',
      title: 'Bài toán ngược tìm số lần xảy ra / tổng số lần thử từ xác suất thực nghiệm & Quy luật ổn định khi tăng N',
      signal: 'Đề bài <strong>cho sẵn xác suất thực nghiệm P</strong> (dạng phân số, số thập phân hoặc %) rồi yêu cầu <strong>tìm ngược số lần xảy ra k</strong>, <strong>tìm tổng số lần thử n</strong>, tính <strong>xác suất sự kiện đối</strong>, hoặc <strong>dự báo số lần xuất hiện</strong> khi lặp lại thí nghiệm N lần lớn.',
      method: '<strong>Xoay 4 công thức từ gốc P = k / n:</strong> (1) Tìm số lần xảy ra: <strong>k = P · n</strong>. (2) Tìm tổng số lần thử: <strong>n = k : P</strong>. (3) Xác suất sự kiện đối (không xảy ra A): <strong>P(không A) = 1 − P(A)</strong>. (4) Quy luật ổn định khi tăng N lớn: xác suất thực nghiệm dao động rất gần P nên số lần xuất hiện dự báo ≈ <strong>P · N</strong>.',
      trap: 'Quên đổi <strong>P(%) sang phân số hoặc số thập phân</strong> trước khi chia (VD lấy k : 35 thay vì k : 0,35), hoặc nhầm chiều phép tính: lấy <strong>k · P</strong> thay vì <strong>k : P</strong> khi đi tìm tổng số lần thử n!',
      example: {
        problem: 'Trong buổi tập bóng rổ của lớp 6A03, xác suất thực nghiệm ném trúng rổ của Khải là 0,65 (tức 65%). a) Biết Khải đã ném trượt 14 quả, hỏi Khải đã ném tổng cộng bao nhiêu lần (n) và ném trúng bao nhiêu quả (k)? b) Theo quy luật ổn định, nếu Khải giữ phong độ này và ném 120 quả ở tuần sau thì dự báo Khải ném trúng khoảng bao nhiêu quả?',
        hint: 'Đề cho số quả TRƯỢT nên trước hết phải tính P(trượt) = 1 − P(trúng), rồi mới lấy 14 chia cho P(trượt) để ra tổng số lần ném n!',
        steps: [
          '<strong>Bước 1 (Tính xác suất sự kiện đối — ném trượt):</strong> P(trượt) = 1 − 0,65 = <strong>0,35</strong> (hay 35% = 7 / 20).',
          '<strong>Bước 2 (Tìm ngược tổng số lần ném n):</strong> Vì 14 quả trượt ứng với P(trượt) = 0,35 nên tổng số lần ném là: n = 14 : 0,35 = 14 : (7 / 20) = <strong>40 (lần ném)</strong>.',
          '<strong>Bước 3 (Tìm số quả ném trúng k):</strong> k = 40 − 14 = <strong>26 (quả)</strong> (kiểm lại: 26 / 40 = 0,65 = 65% ✓).',
          '<strong>Bước 4 (Dự báo khi tăng N = 120 quả):</strong> Với quy luật ổn định quanh xác suất 0,65, số quả ném trúng dự báo ≈ 0,65 · 120 = <strong>78 (quả)</strong>.'
        ]
      },
      practice: {
        q: 'Kiểm tra chất lượng một lô bóng đèn, nhà máy thấy xác suất thực nghiệm lấy được bóng đạt chuẩn là 0,96 (96%). Biết trong đợt kiểm tra đó có 12 bóng bị lỗi (không đạt chuẩn), hỏi nhà máy đã kiểm tra tổng cộng bao nhiêu bóng đèn?',
        opts: ['125 chiếc', '288 chiếc', '300 chiếc', '480 chiếc'],
        ans: 2,
        exp: 'Xác suất thực nghiệm bóng bị lỗi là P(lỗi) = 1 − 0,96 = 0,04 (tức 4% = 1 / 25). Tổng số bóng đèn đã kiểm tra là n = 12 : 0,04 = 300 chiếc (trong đó có 288 bóng đạt chuẩn và 12 bóng lỗi).'
      }
    }
  ];
})();
