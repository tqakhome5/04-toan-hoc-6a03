/**
 * assets/data/adv/ch07-adv.js — Chuyên Đề Nâng Cao 9–10đ · Chương VII: Số Thập Phân & Tỉ Số Phần Trăm
 * Chưng cất phương pháp cốt lõi (4 chiêu) từ hệ thống bài tập nâng cao lớp 6 (Ngôi Sao Hoàng Mai)
 * Biên soạn ví dụ & câu thực chiến đổi số mới 100% · Chuẩn sgk-to-web v4.2 · 9 Luật Thép
 */
(function () {
  'use strict';
  window.TOAN6_CHAPTER_ADV = window.TOAN6_CHAPTER_ADV || {};

  window.TOAN6_CHAPTER_ADV.ch07 = [
    /* ===================== CHIÊU 1: TÍNH HỢP LÝ HỖN HỢP ===================== */
    {
      id: 'c7-a1',
      badge: 'Chiêu 1/4 · Tính hợp lý hỗn hợp',
      title: 'Đổi đồng nhất thập phân – phân số – % & đặt thừa số chung khử dấu âm',
      signal: 'Biểu thức trộn lẫn <strong>số thập phân âm–dương, phân số, tỉ số %</strong> kèm các thừa số "giống nhau nhưng lệch dấu phẩy" (như <strong>−3,6</strong> và <strong>−36</strong>) hoặc lệch dấu trừ.',
      method: '<strong>3 bước dọn gọn:</strong> (1) Đổi tất cả về cùng 1 dạng gọn nhất (<em>25% = 0,25 ; 75% = 0,75 ; 18/5 = 3,6</em>). (2) Dùng quy tắc dịch dấu phẩy <strong>a · b = (a : 10) · (b · 10)</strong> và chuyển dấu <strong>(−a) · b = a · (−b)</strong> để lộ thừa số chung. (3) Đặt thừa số chung để ngoặc tròn về <strong>10, −10, 100</strong>.',
      trap: 'Quên hệ số <strong>1</strong> khi một số hạng đứng một mình (ví dụ <strong>− 3/4 = 0,75 · (−1)</strong>) hoặc dịch dấu phẩy cả hai thừa số cùng một chiều làm sai giá trị tích!',
      example: {
        problem: 'Tính hợp lý: A = (−3,6) · 4,7 + (−36) · 0,38 − 18/5 · 150%',
        hint: 'Đổi 18/5 và 150% ra số thập phân, rồi dịch dấu phẩy ở (−36) · 0,38 để cả 3 tích đều có thừa số chung (−3,6)!',
        steps: [
          '<strong>Bước 1 (Đổi đồng nhất về số thập phân):</strong> Ta có 18/5 = 3,6 và 150% = 1,5. Biểu thức trở thành: A = (−3,6) · 4,7 + (−36) · 0,38 + (−3,6) · 1,5.',
          '<strong>Bước 2 (Dịch dấu phẩy tạo thừa số chung −3,6):</strong> Vì (−36) · 0,38 = (−3,6) · 10 · 0,38 = (−3,6) · 3,8, ta viết lại: A = (−3,6) · 4,7 + (−3,6) · 3,8 + (−3,6) · 1,5.',
          '<strong>Bước 3 (Đặt thừa số chung &amp; chốt kết quả):</strong> A = (−3,6) · (4,7 + 3,8 + 1,5) = (−3,6) · 10 = <strong>−36</strong> ✓.'
        ]
      },
      practice: {
        q: 'Giá trị của biểu thức B = (−0,75) · 12,8 + 75% · 3,8 − 3/4 là:',
        opts: ['−6,75', '−7,5', '7,5', '−13,2'],
        ans: 1,
        exp: 'Đổi 75% = 0,75 và 3/4 = 0,75. Đặt thừa số chung 0,75 (nhớ giữ hệ số −1 ở cuối!): B = 0,75 · (−12,8 + 3,8 − 1) = 0,75 · (−10) = −7,5.'
      }
    },

    /* ===================== CHIÊU 2: TĂNG / GIẢM % LIÊN TIẾP ===================== */
    {
      id: 'c7-a2',
      badge: 'Chiêu 2/4 · Tăng / Giảm % liên tiếp',
      title: 'Nhân chuỗi hệ số (1 ± p%) — Chống bẫy cộng trừ phần trăm thẳng',
      signal: 'Giá bán, sản lượng hay kích thước hình chữ nhật <strong>tăng/giảm từ 2 lần liên tiếp trở lên</strong> (VD: giảm 20% rồi giảm tiếp 10% trên giá đã giảm; hoặc dài tăng 25%, rộng giảm 20%).',
      method: 'Coi giá trị ban đầu là <strong>100%</strong> (hệ số 1). Tăng p% ⇒ nhân <strong>(100% + p%)</strong>; giảm q% ⇒ nhân <strong>(100% − q%)</strong>. Giá trị cuối cùng bằng giá trị ban đầu nhân với <strong>tích chuỗi hệ số</strong> đó, rồi so sánh tích với 100%!',
      trap: 'Tuyệt đối <strong>KHÔNG</strong> cộng/trừ trực tiếp các số % (giảm 20% rồi giảm tiếp 10% <strong>≠</strong> giảm 30%) vì phần trăm lần 2 tính trên <strong>mốc mới sau lần 1</strong> chứ không tính trên mốc gốc!',
      example: {
        problem: 'Một chiếc xe đạp có giá niêm yết 2 500 000 đồng. Cửa hàng giảm 20% dịp lễ, sau đó khách thanh toán sớm được giảm tiếp 10% trên giá đã giảm. Tính giá cuối cùng và tổng mức giảm thực tế theo %.',
        hint: 'Coi giá niêm yết là 100%. Sau lần 1 còn 80%, lần 2 lấy 90% của chính 80% đó!',
        steps: [
          '<strong>Bước 1 (Nhân chuỗi hệ số %):</strong> Sau lần giảm 20% giá còn 100% − 20% = 80%. Giảm tiếp 10% trên giá đã giảm thì giá cuối còn: 80% · (100% − 10%) = 80% · 90% = 0,8 · 0,9 = <strong>72%</strong> giá niêm yết.',
          '<strong>Bước 2 (Tổng mức giảm thực tế):</strong> So với giá niêm yết 100%, cửa hàng đã giảm thực chất: 100% − 72% = <strong>28%</strong> (chứ không phải 30%!).',
          '<strong>Bước 3 (Tính giá cuối cùng):</strong> 2 500 000 · 72% = 2 500 000 · 0,72 = <strong>1 800 000 (đồng)</strong> ✓.'
        ]
      },
      practice: {
        q: 'Một mảnh vườn hình chữ nhật mở rộng chiều dài thêm 25% và thu hẹp chiều rộng bớt 20%. So với ban đầu, diện tích mảnh vườn thay đổi thế nào?',
        opts: ['Tăng 5%', 'Giảm 5%', 'Không thay đổi', 'Giảm 4%'],
        ans: 2,
        exp: 'Dài mới = 125% = 1,25 lần cũ; Rộng mới = 80% = 0,8 lần cũ ⇒ Diện tích mới = 1,25 · 0,8 = 1,00 = 100% diện tích ban đầu (không thay đổi!).'
      }
    },

    /* ===================== CHIÊU 3: BẤT BIẾN NƯỚC – CHẤT KHÔ ===================== */
    {
      id: 'c7-a3',
      badge: 'Chiêu 3/4 · Bất biến Nước – Chất khô',
      title: 'Phơi khô hạt tươi & pha loãng dung dịch: Bám khối lượng chất khô KHÔNG ĐỔI',
      signal: 'Bài toán <strong>phơi nắng hạt tươi / dưa hấu</strong> (nước bay hơi) hoặc <strong>đổ thêm nước tinh khiết</strong> vào dung dịch nước muối/đường làm tỉ lệ % nước hoặc % muối thay đổi.',
      method: '<strong>Quy trình 3 bước "Bám Bất Biến":</strong> (1) Tính <strong>khối lượng chất khô</strong> (hoặc muối nguyên chất) ban đầu — đại lượng này <strong>KHÔNG HỀ ĐỔI</strong>. (2) Tìm tỉ lệ % mà chất khô chiếm ở trạng thái mới (<em>100% − % nước mới</em>). (3) Lấy khối lượng chất khô <strong>chia cho % mới</strong> để ra tổng khối lượng mới.',
      trap: 'Lấy trực tiếp hiệu hai tỉ lệ % nước để nhân với khối lượng ban đầu (sai nặng vì tỉ lệ % nước lúc sau tính trên <strong>tổng khối lượng mới</strong> đã thay đổi!).',
      example: {
        problem: 'Bác nông dân có 400 kg thóc tươi chứa 28% nước. Sau khi phơi nắng, tỉ lệ nước trong thóc khô chỉ còn 10%. Hỏi bác thu được bao nhiêu ki-lô-gam thóc khô?',
        hint: 'Khi phơi nắng, chỉ có nước bay hơi còn khối lượng phần "hạt thóc khô" thì giữ nguyên!',
        steps: [
          '<strong>Bước 1 (Tìm khối lượng chất khô — bất biến):</strong> Trong thóc tươi, phần chất khô chiếm 100% − 28% = 72% ⇒ Khối lượng chất khô là: 400 · 72% = 400 · 0,72 = <strong>288 (kg)</strong>.',
          '<strong>Bước 2 (Tỉ lệ chất khô trong thóc sau khi phơi):</strong> Nước bay hơi nhưng 288 kg chất khô không đổi. Trong thóc khô, nước chiếm 10% nên 288 kg chất khô ứng với 100% − 10% = <strong>90%</strong> khối lượng thóc khô.',
          '<strong>Bước 3 (Tính khối lượng thóc khô):</strong> 288 : 90% = 288 : 0,9 = <strong>320 (kg)</strong> ✓.'
        ]
      },
      practice: {
        q: 'Có 40 kg dung dịch nước muối chứa 5% muối. Phải đổ thêm bao nhiêu ki-lô-gam nước tinh khiết để được dung dịch mới chứa 2% muối?',
        opts: ['100 kg', '60 kg', '80 kg', '20 kg'],
        ans: 1,
        exp: 'Khối lượng muối không đổi: 40 · 5% = 2 (kg). Ở dung dịch mới, 2 kg muối chiếm 2% ⇒ tổng khối lượng mới = 2 : 2% = 100 (kg) ⇒ cần thêm 100 − 40 = 60 (kg) nước.'
      }
    },

    /* ===================== CHIÊU 4: LÃI SUẤT & GIÁ BÁN – GIÁ VỐN ===================== */
    {
      id: 'c7-a4',
      badge: 'Chiêu 4/4 · Lãi suất & Giá bán – Giá vốn',
      title: 'Phân biệt mốc 100% (Giá vốn vs Giá niêm yết vs Giá bán) & Lãi suất tiết kiệm',
      signal: 'Bài toán <strong>gửi tiết kiệm ngân hàng</strong> (gốc + lãi sau 1 năm) hoặc <strong>cửa hàng hạ giá so với giá niêm yết nhưng vẫn lãi theo giá vốn</strong>, hay đổi % lãi từ giá bán sang giá vốn.',
      method: '<strong>Khóa chặt mốc 100%:</strong> Với tiết kiệm: <strong>Tổng nhận = Gốc · (100% + Lãi suất%)</strong>. Với mua bán: giảm giá tính theo <strong>giá niêm yết</strong>, lãi thường tính theo <strong>giá vốn</strong> (nếu lãi theo <em>giá bán</em> thì <em>Giá vốn = 100% − % lãi</em>). Khi nối Giá niêm yết ↔ Giá vốn, coi <strong>Giá vốn = 100%</strong> rồi bắc cầu qua <strong>Giá bán thực tế</strong>!',
      trap: 'Nhầm lẫn cộng thẳng <strong>% hạ giá + % lãi</strong> (VD: hạ 10% vẫn lãi 8% ≠ không hạ thì lãi 18%) hoặc đánh đồng <em>"lãi 20% so với giá bán"</em> với <em>"lãi 20% so với giá vốn"</em>!',
      example: {
        problem: 'Nhân dịp khai trương, một hiệu sách giảm giá 10% so với giá niêm yết nhưng vẫn lãi 8% so với giá vốn. Hỏi nếu bán đúng giá niêm yết thì hiệu sách lãi bao nhiêu phần trăm so với giá vốn?',
        hint: 'Coi giá vốn = 100%. Biểu diễn "Giá bán thực tế" theo cả giá vốn (108%) lẫn giá niêm yết (90%) để nối cầu!',
        steps: [
          '<strong>Bước 1 (Giá bán thực tế theo giá vốn):</strong> Coi giá vốn là 100%. Vì vẫn lãi 8% so với giá vốn nên Giá bán thực tế = 100% + 8% = <strong>108% giá vốn</strong>.',
          '<strong>Bước 2 (Bắc cầu tìm giá niêm yết theo giá vốn):</strong> Do giảm 10% so với giá niêm yết nên Giá bán thực tế cũng bằng 100% − 10% = <strong>90% giá niêm yết</strong>. Suy ra Giá niêm yết = 108% : 90% = (108 : 90) · 100% = <strong>120% giá vốn</strong>.',
          '<strong>Bước 3 (Kết luận % lãi khi không giảm giá):</strong> Bán đúng giá niêm yết thì hiệu sách lãi: 120% − 100% = <strong>20% so với giá vốn</strong> ✓.'
        ]
      },
      practice: {
        q: 'Một cửa hàng bán một chiếc ba lô và thu được tiền lãi bằng 20% giá bán. Hỏi cửa hàng đó đã lãi bao nhiêu phần trăm so với giá vốn?',
        opts: ['20%', '16%', '25%', '30%'],
        ans: 2,
        exp: 'Coi giá bán là 100%. Tiền lãi bằng 20% giá bán nên Giá vốn = 100% − 20% = 80% giá bán ⇒ Tỉ số % tiền lãi so với giá vốn = (20% / 80%) · 100% = 25%.'
      }
    }
  ];
})();
