/**
 * assets/data/adv/ch05-adv.js — Chuyên Đề Nâng Cao 9–10đ Chương V: Tính Đối Xứng Hình Phẳng (3 Chiêu Cốt Lõi)
 * Chưng cất phương pháp an toàn bản quyền từ hệ thống bài tập nâng cao Toán 6 (Ngôi Sao Hoàng Mai)
 */
(function () {
  'use strict';
  window.TOAN6_CHAPTER_ADV = window.TOAN6_CHAPTER_ADV || {};

  window.TOAN6_CHAPTER_ADV.ch05 = [
    {
      id: 'c5-a1',
      badge: 'Dạng 1 · 8,5–9đ (Nâng cao Ch. V)',
      title: 'Phân loại nhanh hệ thống Hình phẳng, Chữ cái & Biển báo vào 3 nhóm Đối xứng',
      signal: 'Đề cho danh sách nhiều hình phẳng, hoa văn, chữ cái hoặc biển báo giao thông và yêu cầu tách rõ: chỉ có trục ĐX, chỉ có tâm ĐX, hay có cả hai.',
      method: '<strong>① Quy tắc 2 phép thử:</strong> Gấp đôi (trục ĐX) và Xoay ngược 180° (tâm ĐX).<br/><strong>② Mẹo chẵn – lẻ:</strong> Đa giác đều / bông hoa / chong chóng có <strong>số đỉnh hoặc số cánh CHẴN</strong> luôn có tâm ĐX; <strong>số LẺ</strong> (3, 5, 7…) luôn KHÔNG có tâm ĐX.<br/><strong>③ Chốt 2 cặp phản ví dụ vàng:</strong> Hình bình hành & chữ N, S, Z (chỉ có tâm, 0 trục); Tam giác đều, thang cân & chữ A, M, T (chỉ có trục, 0 tâm).',
      trap: 'Thấy biển báo cấm đỗ xe (1 vạch chéo) tưởng không có trục ĐX — thực ra nó có 2 trục ĐX (dọc vạch chéo & vuông góc vạch chéo) và CÓ cả tâm ĐX!',
      example: {
        problem: 'Cho 5 hình: (1) Biển cấm đi ngược chiều (tròn có thanh ngang trắng chính giữa), (2) Chong chóng 3 cánh đều, (3) Hình bình hành, (4) Ngôi sao 5 cánh đều, (5) Hình lục giác đều. Hãy phân loại hình nào có tâm đối xứng, hình nào có trục đối xứng.',
        hint: 'Kiểm tra số cánh/cạnh chẵn–lẻ cho tâm ĐX, và thử gấp ngang/dọc cho trục ĐX!',
        steps: [
          '<strong>Hình (1) Biển cấm ngược chiều:</strong> Có <strong>2 trục ĐX</strong> (ngang & dọc qua tâm) và <strong>CÓ tâm ĐX</strong> (chính tâm hình tròn).',
          '<strong>Hình (2) Chong chóng 3 cánh đều:</strong> 3 cánh lẻ xoay 180° bị đảo chiều (không tâm ĐX); các cánh cong xoáy 1 chiều nên không có trục ĐX.',
          '<strong>Hình (3) Hình bình hành:</strong> 0 trục ĐX, <strong>CÓ tâm ĐX</strong> (giao 2 đường chéo).',
          '<strong>Hình (4) Ngôi sao 5 cánh đều:</strong> Có <strong>5 trục ĐX</strong> (đi qua 5 đỉnh), nhưng 5 lẻ nên <strong>KHÔNG có tâm ĐX</strong>.',
          '<strong>Hình (5) Lục giác đều:</strong> Có <strong>6 trục ĐX</strong> và <strong>CÓ tâm ĐX</strong> ✓.'
        ]
      },
      practice: {
        q: 'Trong 4 hình: hình bình hành, hình ngôi sao 5 cánh đều, bông hoa 6 cánh đều, biển báo cấm đi ngược chiều — có bao nhiêu hình CÓ tâm đối xứng?',
        opts: ['2 hình', '3 hình', '4 hình', '1 hình'],
        ans: 1,
        exp: 'Hình bình hành, bông hoa 6 cánh đều (6 chẵn) và biển cấm đi ngược chiều đều CÓ tâm ĐX; riêng ngôi sao 5 cánh (5 lẻ) không có tâm ĐX ⇒ 3 hình.'
      }
    },
    {
      id: 'c5-a2',
      badge: 'Dạng 2 · 9–9,5đ (Nâng cao Ch. V)',
      title: 'Chiêu tọa độ đếm ô vuông — Vẽ điểm & hoàn thiện hình đối xứng qua trục d hoặc tâm O',
      signal: 'Đề cho một phần hình vẽ trên giấy kẻ ô vuông kèm đường thẳng d (hoặc điểm O) và yêu cầu vẽ thêm phần còn lại để tạo thành hình đối xứng hoàn chỉnh.',
      method: '<strong>① Đối xứng qua tâm O (Chiêu đi-tiếp-như-cũ):</strong> Đếm từ đỉnh A đến tâm O phải đi ngang mấy ô, dọc mấy ô → từ O đi tiếp đúng bấy nhiêu ô theo <strong>cùng hướng</strong> đó sẽ ra ảnh A\'.<br/><strong>② Đối xứng qua trục d:</strong> Từ đỉnh A kẻ vuông góc tới trục d đếm k ô → đi tiếp sang phía bên kia trục d đúng k ô.<br/><strong>③ Nối đỉnh theo đúng thứ tự</strong> của phần gốc để không bị chéo nét.',
      trap: 'Khi lấy đối xứng qua tâm O lại chỉ đổi chiều ngang mà quên đổi chiều dọc (biến thành đối xứng trục dọc thay vì đối xứng tâm!).',
      example: {
        problem: 'Trên lưới ô vuông đánh tọa độ (cột; hàng), cho tâm đối xứng O(4; 3) và đoạn gấp khúc nối từ P(1; 5) đến Q(2; 2). Tìm tọa độ hai điểm ảnh P\', Q\' đối xứng với P, Q qua tâm O.',
        hint: 'Từ P(1; 5) đi tới O(4; 3): sang phải mấy ô, đi xuống mấy ô? Đi tiếp y hệt từ O!',
        steps: [
          '<strong>Bước 1 (Tìm ảnh P\' của P):</strong> Từ P(1; 5) đến O(4; 3) đi sang phải 4 − 1 = 3 ô và đi xuống 5 − 3 = 2 ô. Đi tiếp từ O(4; 3) sang phải 3 ô, xuống 2 ô ⇒ <strong>P\'(7; 1)</strong>.',
          '<strong>Bước 2 (Tìm ảnh Q\' của Q):</strong> Từ Q(2; 2) đến O(4; 3) đi sang phải 4 − 2 = 2 ô và đi lên 3 − 2 = 1 ô. Đi tiếp từ O(4; 3) sang phải 2 ô, lên 1 ô ⇒ <strong>Q\'(6; 4)</strong>.',
          '<strong>Kiểm tra nhanh (Công thức trung điểm):</strong> (1 + 7)/2 = 4, (5 + 1)/2 = 3 (đúng tâm O); (2 + 6)/2 = 4, (2 + 4)/2 = 3 ✓.'
        ]
      },
      practice: {
        q: 'Trên giấy kẻ ô vuông, tâm O ở vị trí (5; 4). Điểm M nằm ở (2; 6). Tọa độ điểm M\' đối xứng với M qua tâm O là:',
        opts: ['(8; 6)', '(8; 2)', '(2; 2)', '(7; 2)'],
        ans: 1,
        exp: 'Từ M(2; 6) tới O(5; 4) tăng 3 cột, giảm 2 hàng ⇒ từ O(5; 4) tăng tiếp 3 cột, giảm 2 hàng được M\'(8; 2).'
      }
    },
    {
      id: 'c5-a3',
      badge: 'Dạng 3 · 9,5–10đ (Nâng cao Ch. V)',
      title: 'Thêm ít đoạn thẳng nhất vào hình bất đối xứng để tạo hình có trục hoặc tâm đối xứng',
      signal: 'Đề cho sẵn một tam giác thường (không cân) hoặc hình gấp khúc bất đối xứng và yêu cầu vẽ thêm đúng 2 đoạn thẳng (hoặc ít nhất) để hình mới có trục ĐX hoặc tâm ĐX.',
      method: '<strong>① Muốn tạo hình có TRỤC đối xứng từ tam giác thường ABC:</strong> Chọn cạnh lớn nhất BC làm trục đối xứng d, rồi lấy ảnh A\' của đỉnh A qua BC → nối A\'B và A\'C (chỉ thêm đúng <strong>2 đoạn thẳng</strong>, tạo ra hình cánh diều có trục ĐX là BC!).<br/><strong>② Muốn tạo hình có TÂM đối xứng từ tam giác thường ABC:</strong> Chọn trung điểm M của 1 cạnh (VD cạnh BC) làm tâm ĐX, lấy ảnh A\' của A qua M → nối A\'B và A\'C (thêm đúng <strong>2 đoạn thẳng</strong>, tạo thành <strong>hình bình hành ABA\'C</strong> có tâm ĐX là M!).',
      trap: 'Cố gắng kéo dài cạnh biến thành tam giác cân sẽ phải xóa/thay đổi hình gốc thay vì chỉ vẽ thêm đoạn thẳng giữ nguyên tam giác ban đầu.',
      example: {
        problem: 'Cho một tam giác thường ABC (3 cạnh khác nhau). Trình bày cách vẽ thêm đúng 2 đoạn thẳng để tạo thành: a) Hình có trục đối xứng; b) Hình có tâm đối xứng.',
        hint: 'Đừng sửa tam giác ABC! Hãy phản chiếu đỉnh A qua 1 cạnh (câu a) hoặc qua trung điểm 1 cạnh (câu b).',
        steps: [
          '<strong>Câu a (Tạo trục ĐX — Hình cánh diều):</strong> Chọn đường thẳng BC làm trục đối xứng. Lấy điểm A\' đối xứng với A qua BC (AB = A\'B và AC = A\'C). Vẽ thêm 2 đoạn thẳng <strong>A\'B</strong> và <strong>A\'C</strong> ⇒ tứ giác ABA\'C nhận BC làm trục đối xứng.',
          '<strong>Câu b (Tạo tâm ĐX — Hình bình hành):</strong> Gọi O là trung điểm cạnh BC. Lấy điểm D sao cho O cũng là trung điểm đoạn AD. Vẽ thêm 2 đoạn thẳng <strong>DB</strong> và <strong>DC</strong> ⇒ tứ giác ABDC là hình bình hành nhận O làm tâm đối xứng ✓.'
        ]
      },
      practice: {
        q: 'Từ một tam giác thường ABC, nếu gọi M là trung điểm cạnh BC rồi lấy điểm D đối xứng với A qua M và nối DB, DC thì hình tứ giác ABDC thu được là hình gì và có tính đối xứng nào?',
        opts: ['Hình thang cân · chỉ có trục ĐX', 'Hình bình hành · có tâm ĐX M', 'Hình thoi · có 2 trục ĐX', 'Hình chữ nhật · có cả trục và tâm ĐX'],
        ans: 1,
        exp: 'Hai đường chéo AD và BC cắt nhau tại trung điểm M của mỗi đường nên ABDC là hình bình hành — luôn nhận M làm tâm đối xứng!'
      }
    }
  ];
})();
