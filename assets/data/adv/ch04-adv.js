/**
 * assets/data/adv/ch04-adv.js — Chuyên đề Nâng cao 9–10đ Chương IV: Một số hình phẳng trong thực tiễn
 * Chưng cất phương pháp cốt lõi từ hệ thống bài tập nâng cao Toán 6 (Ngôi Sao Hoàng Mai) · Tự biên soạn số liệu mới.
 */
(function () {
  'use strict';
  window.TOAN6_CHAPTER_ADV = window.TOAN6_CHAPTER_ADV || {};

  window.TOAN6_CHAPTER_ADV.ch04 = [
    /* ===================== CHIÊU 1: ĐẾM HÌNH LỒNG GHÉP ===================== */
    {
      id: 'c4-a1',
      badge: 'Chiêu 1/4 · Đếm hình theo kích cỡ & hướng (9–10đ)',
      title: 'Đếm số hình lồng ghép trong lưới ô vuông và lục giác đều không bỏ sót',
      signal: 'Đề cho một <strong>lưới ô vuông/hình chữ nhật m × n</strong> (nguyên vẹn hoặc cắt khuyết góc), hoặc một <strong>lục giác đều có kẻ 3 đường chéo chính</strong> rồi hỏi: "Trong hình có tất cả bao nhiêu hình vuông, hình chữ nhật, hình thoi, hình thang cân hay tam giác?"',
      method: 'Tuyệt đối không đếm nhảy cóc bằng mắt! Hãy chia nhóm gọn theo <strong>kích cỡ</strong> (cỡ 1×1, 2×2, 3×3...) hoặc theo <strong>hướng quay</strong> quanh tâm. Với lưới <strong>m hàng × n cột</strong>: số hình vuông = <strong>m·n + (m − 1)·(n − 1) + ...</strong> (lùi đến khi có thừa số bằng 1); số hình chữ nhật (tính cả hình vuông) = <strong>[m·(m + 1) : 2] · [n·(n + 1) : 2]</strong>. Nếu lưới khuyết 1 ô góc, tính lưới nguyên vẹn rồi <strong>trừ đúng số hình chứa ô góc đó</strong>.',
      trap: 'Quên rằng <strong>hình vuông cũng là một hình chữ nhật</strong> nên đếm thiếu khi đề hỏi tổng số hình chữ nhật; hoặc trong lục giác đều chỉ đếm các tam giác đều đơn mà bỏ sót các hình thoi ghép từ 2 tam giác đều kề nhau!',
      example: {
        problem: 'Cho một lưới ô vuông kích thước 3 hàng × 5 cột (gồm 15 ô vuông nhỏ bằng nhau). a) Có tất cả bao nhiêu hình vuông trong lưới? b) Có tất cả bao nhiêu hình chữ nhật (tính cả hình vuông)? c) Nếu cắt bỏ đúng 1 ô vuông ở góc dưới bên phải thì còn lại bao nhiêu hình vuông?',
        hint: 'Câu a đếm lần lượt hình vuông cỡ 1×1, 2×2, 3×3. Câu b chọn 2 trong 4 đường kẻ ngang và 2 trong 6 đường kẻ dọc. Câu c chỉ cần đếm xem mỗi cỡ có mấy hình vuông chứa ô góc bị cắt!',
        steps: [
          '<strong>Bước 1 (Câu a — Đếm hình vuông theo kích cỡ):</strong><br>• Cỡ 1×1: 3 · 5 = 15 hình.<br>• Cỡ 2×2: 2 · 4 = 8 hình.<br>• Cỡ 3×3: 1 · 3 = 3 hình.<br>⇒ Tổng số hình vuông = 15 + 8 + 3 = <strong>26 hình vuông</strong>.',
          '<strong>Bước 2 (Câu b — Đếm hình chữ nhật bằng chọn cặp đường kẻ):</strong><br>Lưới 3 hàng × 5 cột có 4 đường kẻ ngang và 6 đường kẻ dọc.<br>• Số cách chọn 1 cặp cạnh ngang (trên–dưới): (4 · 3) : 2 = 6 cách.<br>• Số cách chọn 1 cặp cạnh dọc (trái–phải): (6 · 5) : 2 = 15 cách.<br>⇒ Tổng số hình chữ nhật = 6 · 15 = <strong>90 hình chữ nhật</strong>.',
          '<strong>Bước 3 (Câu c — Trừ hình vuông chứa ô góc dưới bên phải):</strong><br>Ô góc dưới bên phải thuộc đúng 1 hình vuông cỡ 1×1, 1 hình vuông cỡ 2×2 và 1 hình vuông cỡ 3×3 ⇒ mất tổng cộng 1 + 1 + 1 = 3 hình vuông.<br>⇒ Số hình vuông còn lại = 26 − 3 = <strong>23 hình vuông</strong> ✓.'
        ]
      },
      practice: {
        q: 'Cho hình lục giác đều ABCDEF có tâm O và kẻ đủ 3 đường chéo chính AD, BE, CF (chia lục giác đều thành 6 tam giác đều nhỏ bằng nhau). Hỏi trong hình có tất cả bao nhiêu hình thoi tạo bởi việc ghép 2 tam giác đều nhỏ kề nhau?',
        opts: ['3 hình thoi', '6 hình thoi', '9 hình thoi', '12 hình thoi'],
        ans: 1,
        exp: 'Mỗi đoạn nối từ tâm O ra 1 đỉnh (OA, OB, OC, OD, OE, OF) là cạnh chung ghép 2 tam giác đều nhỏ kề nhau thành 1 hình thoi có 4 cạnh bằng nhau. Có 6 đoạn bán kính quanh tâm O nên có đúng 6 hình thoi: OABC, OBCD, OCDE, ODEF, OEFA và OFAB!'
      }
    },

    /* ===================== CHIÊU 2: CẮT NHỎ & BÙ TRỪ ===================== */
    {
      id: 'c4-a2',
      badge: 'Chiêu 2/4 · Cắt nhỏ & Bù trừ diện tích (9–10đ)',
      title: 'Tính chu vi và diện tích hình phức hợp (chữ L, chữ U, cắt góc) bằng chiêu Cắt nhỏ & Bù trừ',
      signal: 'Đề cho mảnh đất, mặt sàn hoặc tấm bìa có dạng <strong>hình chữ L, chữ U, hình bị khoét lõi hoặc cắt 4 góc</strong>, yêu cầu tính cả <strong>chu vi</strong> lẫn <strong>diện tích</strong> phần còn lại.',
      method: '• <strong>Tính Diện tích:</strong> Dùng <strong>Chiêu Bù trừ</strong> (bao khung thành 1 hình chữ nhật/hình vuông lớn nguyên vẹn rồi lấy <strong>S hình lớn − S phần khuyết</strong>) hoặc <strong>Chiêu Cắt nhỏ</strong> (kẻ nét đứt tách thành các hình chữ nhật rời rồi cộng lại).<br>• <strong>Tính Chu vi siêu tốc (Chiêu Đẩy cạnh ra viền):</strong> Cắt bỏ góc hình chữ nhật không làm đổi chu vi vì 2 đoạn lõm bằng đúng 2 đoạn góc bị cắt; riêng khoét lõm ở <strong>giữa cạnh</strong> (dạng chữ U) sẽ làm chu vi <strong>tăng thêm đúng 2 lần chiều sâu vết lõm</strong>!',
      trap: 'Thấy diện tích giảm khi cắt bỏ 4 góc của tấm bìa hình vuông nên đoán nhầm <strong>chu vi cũng giảm đi</strong>; hoặc khi tính chu vi hình chữ U lại quên cộng thêm 2 cạnh đứng của vết khoét lõm.',
      example: {
        problem: 'Một sân chơi hình chữ nhật có chiều dài 26 m, chiều rộng 14 m. Ở chính giữa cạnh đáy dưới, người ta khoét lõm vào một khoảng hình chữ nhật nhỏ rộng 8 m, sâu 5 m để làm bậc thềm (tạo thành sân hình chữ U ngược). Tính: a) Diện tích phần sân còn lại; b) Chu vi phần sân còn lại.',
        hint: 'Câu a bù thành hình chữ nhật lớn 26 m × 14 m rồi trừ phần khoét 8 m × 5 m. Câu b đẩy cạnh ngang 8 m của vết lõm xuống khớp viền đáy, chú ý còn thừa thêm 2 cạnh đứng sâu 5 m!',
        steps: [
          '<strong>Bước 1 (Câu a — Chiêu Bù trừ tính diện tích):</strong><br>• Diện tích hình chữ nhật lớn nguyên vẹn: S lớn = 26 · 14 = 364 (m²).<br>• Diện tích phần khoét bậc thềm: S khoét = 8 · 5 = 40 (m²).<br>⇒ Diện tích phần sân còn lại = 364 − 40 = <strong>324 (m²)</strong>.',
          '<strong>Bước 2 (Câu b — Chiêu Đẩy cạnh ra viền tính chu vi):</strong><br>Chu vi khung hình chữ nhật lớn là: C lớn = 2 · (26 + 14) = 80 (m).<br>Khi đẩy cạnh ngang 8 m của vết lõm ra mép đáy dưới, nó lấp vừa khít phần đáy bị hụt, nhưng vẫn sinh thêm <strong>2 cạnh đứng</strong> ở hai bên vết lõm (mỗi cạnh dài 5 m).',
          '<strong>Bước 3 (Chốt chu vi & kiểm chứng):</strong><br>Chu vi phần sân còn lại = 80 + 2 · 5 = <strong>90 (m)</strong>.<br><em>(Kiểm tra từng đoạn: mỗi đoạn đáy còn lại = (26 − 8) : 2 = 9 m ⇒ 26 + 14 + 9 + 5 + 8 + 5 + 9 + 14 = 90 m ✓.)</em>'
        ]
      },
      practice: {
        q: 'Một tấm bìa hình vuông có cạnh 50 cm. Người ta cắt bỏ ở 4 góc bốn hình vuông nhỏ giống hệt nhau, mỗi hình vuông nhỏ có cạnh 10 cm. Chu vi và diện tích phần bìa còn lại lần lượt là:',
        opts: [
          'Chu vi 120 cm · Diện tích 2 100 cm²',
          'Chu vi 200 cm · Diện tích 2 100 cm²',
          'Chu vi 200 cm · Diện tích 2 400 cm²',
          'Chu vi 160 cm · Diện tích 2 100 cm²'
        ],
        ans: 1,
        exp: 'Diện tích phần còn lại = 50² − 4 · 10² = 2 500 − 400 = 2 100 (cm²). Khi cắt 1 hình vuông nhỏ ở góc, ta mất 2 đoạn viền dài 10 cm nhưng lộ ra đúng 2 đoạn lõm dài 10 cm ⇒ Chu vi không đổi, vẫn bằng 4 · 50 = 200 (cm)!'
      }
    },

    /* ===================== CHIÊU 3: LỐI ĐI CHỮ THẬP & ĐƯỜNG VIỀN ===================== */
    {
      id: 'c4-a3',
      badge: 'Chiêu 3/4 · Lối đi chữ thập & Đường viền (9–10đ)',
      title: 'Tính diện tích lối đi chữ thập và đường viền bao quanh vườn bằng chiêu Dồn mép & Trừ ô giao nhau',
      signal: 'Đề cho một <strong>mảnh vườn/công viên hình chữ nhật</strong> mở <strong>2 lối đi vuông góc cắt nhau hình chữ thập</strong> ở giữa, hoặc mở <strong>đường viền rộng đều d chạy sát 4 mép</strong> bên trong, rồi hỏi diện tích lối đi hay phần đất trồng cây.',
      method: '• <strong>Chiêu 1 — Trừ đúng 1 lần ô vuông giao nhau (lối đi chữ thập):</strong> S lối đi = <strong>S dải ngang + S dải dọc − S ô vuông ngã tư</strong> (vì ô ngã tư bị tính trùng 2 lần!).<br>• <strong>Chiêu 2 — Dồn lối đi về mép (siêu nhanh):</strong> Trượt lối đi ngang sát xuống đáy và lối đi dọc sát sang phải ⇒ 4 mảnh vườn chập khít thành 1 hình chữ nhật duy nhất cỡ <strong>(a − d) × (b − d)</strong>.<br>• <strong>Đường viền bao quanh cả 4 mép bên trong:</strong> Mỗi chiều bị bớt <strong>2 lần bề rộng lối đi</strong> ⇒ phần lõi ở giữa cỡ <strong>(a − 2d) × (b − 2d)</strong>.',
      trap: 'Cộng diện tích dải ngang với dải dọc mà <strong>quên trừ ô vuông giao nhau d²</strong> ở ngã tư; hoặc với đường viền chạy quanh 4 phía lại chỉ trừ 1·d thay vì trừ 2·d ở mỗi chiều dài và chiều rộng!',
      example: {
        problem: 'Một công viên hình chữ nhật có chiều dài 32 m, chiều rộng 22 m. Người ta mở hai lối đi rộng 2 m cắt vuông góc nhau tạo thành hình chữ thập chia công viên thành 4 thảm cỏ. Tính: a) Diện tích phần lối đi chữ thập; b) Diện tích 4 thảm cỏ còn lại.',
        hint: 'Câu a cộng diện tích dải ngang (32·2) và dải dọc (22·2) rồi trừ 1 ô vuông ngã tư 2·2. Câu b dùng chiêu Dồn mép để ghép 4 thảm cỏ thành 1 hình chữ nhật cỡ (32 − 2) × (22 − 2)!',
        steps: [
          '<strong>Bước 1 (Câu a — Chiêu Trừ ô giao nhau):</strong><br>• Diện tích dải lối đi ngang: 32 · 2 = 64 (m²).<br>• Diện tích dải lối đi dọc: 22 · 2 = 44 (m²).<br>• Diện tích ô vuông giao nhau ở ngã tư (bị tính 2 lần): 2 · 2 = 4 (m²).<br>⇒ Diện tích lối đi chữ thập = 64 + 44 − 4 = <strong>104 (m²)</strong>.',
          '<strong>Bước 2 (Câu b — Chiêu Dồn lối đi về mép):</strong><br>Đẩy lối đi ngang sát mép dưới và lối đi dọc sát mép phải, 4 thảm cỏ ghép khít thành 1 hình chữ nhật có chiều dài 32 − 2 = 30 (m) và chiều rộng 22 − 2 = 20 (m).<br>⇒ Diện tích 4 thảm cỏ = 30 · 20 = <strong>600 (m²)</strong>.',
          '<strong>Bước 3 (Kiểm tra chéo 100% chắc chắn):</strong><br>S lối đi + S cỏ = 104 + 600 = 704 (m²), khớp đúng bằng S cả công viên = 32 · 22 = 704 (m²) ✓.'
        ]
      },
      practice: {
        q: 'Một mảnh vườn hình chữ nhật dài 20 m, rộng 14 m. Người ta làm một lối đi chạy viền sát cả 4 mép bên trong khu vườn, bề rộng lối đi đều là 2 m; phần lõi ở giữa dùng để trồng rau. Diện tích phần lối đi chạy viền xung quanh là:',
        opts: ['64 m²', '120 m²', '136 m²', '160 m²'],
        ans: 1,
        exp: 'Lối đi bao quanh cả 4 mép nên mỗi chiều bị bớt 2 · 2 = 4 m ⇒ phần trồng rau ở giữa dài 20 − 4 = 16 m, rộng 14 − 4 = 10 m ⇒ S rau = 16 · 10 = 160 m². Suy ra S lối đi = 20 · 14 − 160 = 280 − 160 = 120 (m²)!'
      }
    },

    /* ===================== CHIÊU 4: LÁT GẠCH, CHI PHÍ & BIẾN ĐỔI KÍCH THƯỚC ===================== */
    {
      id: 'c4-a4',
      badge: 'Chiêu 4/4 · Lát gạch, Chi phí & Tăng/giảm cạnh (9–10đ)',
      title: 'Giải bài toán Lát gạch — Chi phí thực tế và Tìm kích thước khi tăng/giảm cạnh hình chữ nhật',
      signal: 'Đề cho nền nhà/hội trường (đơn vị <strong>m</strong>) cần lát <strong>gạch vuông (đơn vị cm hoặc dm)</strong> kèm <strong>giá tiền mỗi viên</strong>; hoặc cho chu vi và dữ kiện <strong>tăng/giảm một chiều</strong> làm diện tích thay đổi thêm một lượng biết trước.',
      method: '• <strong>Tìm cạnh khi tăng/giảm 1 chiều:</strong> Vẽ phác dải hình chữ nhật tăng thêm ⇒ lấy <strong>S tăng thêm : độ dài tăng thêm</strong> sẽ ra ngay <strong>cạnh giữ nguyên</strong>!<br>• <strong>Lát gạch & Chi phí (3 bước chắc ăn):</strong> ① <strong>Đổi ngay chiều dài, chiều rộng nền sang cùng đơn vị cm hoặc dm với viên gạch</strong>. ② <strong>Kiểm tra chia hết theo từng cạnh</strong> (số viên dọc chiều dài = dài : cạnh gạch; số viên dọc chiều rộng = rộng : cạnh gạch) rồi nhân hai kết quả để ra tổng số viên. ③ Nhân số viên với đơn giá.',
      trap: 'Đổi sai đơn vị diện tích (nhầm 1 m² = 100 cm² thay vì <strong>1 m² = 10 000 cm²</strong> và <strong>1 m² = 100 dm²</strong>), hoặc lấy chu vi chia thẳng cho chiều dài tăng thêm thay vì lấy <strong>nửa chu vi</strong> (dài + rộng)!',
      example: {
        problem: 'Một hội trường hình chữ nhật có chu vi 48 m. Biết rằng nếu giữ nguyên chiều rộng và tăng chiều dài thêm 3 m thì diện tích hội trường tăng thêm 27 m². a) Tính chiều rộng và chiều dài ban đầu của hội trường; b) Cần lát kín nền hội trường ban đầu bằng gạch vuông cạnh 50 cm, giá 65 000 đồng/viên. Tính tổng tiền mua gạch (coi mạch vữa không đáng kể).',
        hint: 'Câu a phần diện tích tăng 27 m² là 1 hình chữ nhật có 1 cạnh là 3 m và cạnh kia chính là chiều rộng! Câu b đổi 15 m và 9 m sang cm rồi chia từng cạnh cho 50 cm.',
        steps: [
          '<strong>Bước 1 (Câu a — Tìm chiều rộng từ phần diện tích tăng thêm):</strong><br>Vì giữ nguyên chiều rộng và tăng chiều dài thêm 3 m nên phần diện tích tăng thêm là một hình chữ nhật rộng 3 m, dài đúng bằng chiều rộng hội trường.<br>⇒ Chiều rộng ban đầu = 27 : 3 = <strong>9 (m)</strong>.',
          '<strong>Bước 2 (Tìm chiều dài ban đầu từ nửa chu vi):</strong><br>Nửa chu vi (tổng chiều dài và chiều rộng) = 48 : 2 = 24 (m).<br>⇒ Chiều dài ban đầu = 24 − 9 = <strong>15 (m)</strong>.',
          '<strong>Bước 3 (Câu b — Đổi đơn vị & kiểm tra chia hết từng cạnh):</strong><br>Đổi 15 m = 1 500 cm; 9 m = 900 cm.<br>• Số viên gạch lát dọc chiều dài: 1 500 : 50 = 30 (viên, chia hết).<br>• Số viên gạch lát dọc chiều rộng: 900 : 50 = 18 (viên, chia hết).<br>⇒ Tổng số viên gạch = 30 · 18 = <strong>540 (viên)</strong>.',
          '<strong>Bước 4 (Tính tổng chi phí):</strong><br>Tổng số tiền mua gạch = 540 · 65 000 = <strong>35 100 000 đồng</strong> ✓.'
        ]
      },
      practice: {
        q: 'Bác Minh cần lát nền một căn phòng hình chữ nhật dài 12 m, rộng 8 m bằng các viên gạch hình vuông cạnh 4 dm (mạch vữa không đáng kể). Biết mỗi viên gạch giá 55 000 đồng. Tổng số tiền bác Minh cần trả để mua gạch là:',
        opts: ['3 300 000 đồng', '13 200 000 đồng', '33 000 000 đồng', '66 000 000 đồng'],
        ans: 2,
        exp: 'Đổi cùng đơn vị dm: 12 m = 120 dm; 8 m = 80 dm. Dọc chiều dài lát được 120 : 4 = 30 viên, dọc chiều rộng lát được 80 : 4 = 20 viên ⇒ cần tất cả 30 · 20 = 600 viên gạch. Tổng chi phí = 600 · 55 000 = 33 000 000 đồng!'
      }
    }
  ];
})();
