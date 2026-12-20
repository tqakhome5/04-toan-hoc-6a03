/**
 * assets/data/adv/ch08-adv.js — Chuyên Đề Nâng Cao 9–10đ (Chương VIII · Những Hình Hình Học Cơ Bản)
 * Chưng cất phương pháp cốt lõi từ hệ thống bài tập nâng cao lớp 6 (Ngôi Sao Hoàng Mai) · Biên soạn số mới độc lập
 * 5 Chiêu cốt lõi (c8-a1 → c8-a5) · Chuẩn sgk-to-web v4.2 & 9 Luật Thép
 */
(function () {
  'use strict';
  window.TOAN6_CHAPTER_ADV = window.TOAN6_CHAPTER_ADV || {};

  window.TOAN6_CHAPTER_ADV.ch08 = [
    /* ===================== CHIÊU 1 (c8-a1) ===================== */
    {
      id: 'c8-a1',
      badge: 'Chiêu 1 · Đếm Đường Thẳng & Giao Điểm (9–10đ)',
      title: 'Đếm số đường thẳng qua n điểm & số giao điểm (có k điểm thẳng hàng / đồng quy)',
      signal:
        'Đề cho <strong>n điểm phân biệt</strong> (hoặc <strong>n đường thẳng đôi một cắt nhau</strong>) kèm điều kiện <em>"không có 3 điểm thẳng hàng"</em> hay <em>"có đúng k điểm thẳng hàng / k đường thẳng đồng quy"</em>, hỏi tổng số đường thẳng, số giao điểm, hoặc tìm ngược n.',
      method:
        '• <strong>Không có 3 điểm thẳng hàng (hoặc 3 đường đồng quy):</strong> dùng ngay công thức <strong>S = n · (n − 1) : 2</strong>.<br>' +
        '• <strong>Có đúng k điểm thẳng hàng (hoặc k đường đồng quy):</strong> trừ phần bị trùng <strong>k · (k − 1) : 2</strong> rồi <strong>cộng lại đúng 1</strong> đường thẳng (hoặc 1 giao điểm) duy nhất: <strong>S = n · (n − 1) : 2 − k · (k − 1) : 2 + 1</strong>.<br>' +
        '• <strong>Tìm ngược n khi biết S:</strong> tính <strong>n · (n − 1) = 2 · S</strong> rồi tách 2 · S thành tích hai số tự nhiên liên tiếp.',
      trap:
        'Quên <strong>+ 1</strong> sau khi trừ phần bị trùng k · (k − 1) : 2! Nhớ kỹ: k điểm thẳng hàng không biến mất hết mà chập lại thành <strong>đúng 1 đường thẳng</strong>; k đường đồng quy cũng chập lại thành <strong>đúng 1 giao điểm</strong> chung.',
      example: {
        problem:
          'Cho 25 điểm phân biệt trong đó có đúng 6 điểm thẳng hàng, ngoài ra không có 3 điểm nào thẳng hàng. Cứ qua 2 điểm vẽ một đường thẳng, hỏi vẽ được tất cả bao nhiêu đường thẳng?',
        hint:
          'Tính số đường thẳng qua 25 điểm khi giả sử không có 3 điểm thẳng hàng, trừ số đường ảo do 6 điểm tạo ra, rồi cộng lại đúng 1 đường thẳng đi qua cả 6 điểm ấy!',
        steps: [
          '<strong>Bước 1 (Giả sử không có 3 điểm thẳng hàng):</strong> Số đường thẳng vẽ được qua 25 điểm là: (25 · 24) : 2 = <strong>300 (đường thẳng)</strong>.',
          '<strong>Bước 2 (Xử lý 6 điểm thẳng hàng):</strong> Nếu 6 điểm đó không thẳng hàng thì vẽ được (6 · 5) : 2 = <strong>15 đường thẳng</strong>, nhưng thực tế chúng chập lại thành duy nhất <strong>1 đường thẳng</strong>.',
          '<strong>Bước 3 (Kết luận):</strong> Tổng số đường thẳng thực tế vẽ được là: 300 − 15 + 1 = <strong>286 (đường thẳng)</strong>.'
        ]
      },
      practice: {
        q: 'Cho 15 đường thẳng đôi một cắt nhau, trong đó có đúng 4 đường thẳng cùng đi qua một điểm, ngoài ra không có 3 đường nào đồng quy. Hỏi có tất cả bao nhiêu giao điểm?',
        opts: ['99 giao điểm', '100 giao điểm', '105 giao điểm', '101 giao điểm'],
        ans: 1,
        exp: 'Giả sử không có 3 đường đồng quy ta có (15 · 14) : 2 = 105 giao điểm. Bốn đường đồng quy làm giảm từ (4 · 3) : 2 = 6 giao điểm xuống còn đúng 1 giao điểm ⇒ 105 − 6 + 1 = <strong>100 giao điểm</strong>.'
      }
    },

    /* ===================== CHIÊU 2 (c8-a2) ===================== */
    {
      id: 'c8-a2',
      badge: 'Chiêu 2 · Chia 2 Trường Hợp Vị Trí Điểm (9–10đ)',
      title: 'Tính độ dài đoạn thẳng xét đủ 2 trường hợp (cùng phía vs khác phía)',
      signal:
        'Đề viết <em>"Trên <strong>đường thẳng</strong> xy lấy ba điểm A, B, C…"</em> (hoặc <em>"Cho ba điểm thẳng hàng…"</em>) mà <strong>KHÔNG nói rõ "tia"</strong> hay điểm nào nằm giữa hai điểm còn lại.',
      method:
        '• <strong>Bước 1 (Soi từ khóa):</strong> Thấy <strong>"đường thẳng"</strong> (mở ra 2 phía) thay vì <strong>"tia"</strong> (chỉ 1 phía) ⇒ lập tức chia đủ <strong>2 trường hợp</strong>!<br>' +
        '• <strong>TH1 (Cùng phía so với điểm gốc A):</strong> Hai điểm B, C cùng thuộc một tia gốc A ⇒ so sánh AB với AC để biết điểm nằm giữa ⇒ lấy <strong>hiệu</strong> hai độ dài.<br>' +
        '• <strong>TH2 (Khác phía so với điểm gốc A):</strong> Hai điểm B, C thuộc hai tia đối nhau gốc A ⇒ điểm A nằm giữa ⇒ lấy <strong>tổng</strong> hai độ dài.',
      trap:
        'Vẽ vội một hình theo thói quen rồi chỉ tính ra 1 đáp số sẽ mất ngay nửa số điểm tự luận! Gặp chữ <strong>đường thẳng</strong> mà chưa chốt thứ tự điểm, Khải luôn kiểm tra xem điểm thứ ba có thể nhảy sang phía đối diện không nhé.',
      example: {
        problem:
          'Trên đường thẳng d lấy ba điểm A, B, C sao cho AB = 5 cm và AC = 9 cm. Tính độ dài đoạn thẳng BC.',
        hint:
          'Đề cho đường thẳng d (không nói tia) nên lấy điểm A làm mốc, xét riêng TH1 (B, C cùng phía với A) và TH2 (B, C khác phía với A)!',
        steps: [
          '<strong>Trường hợp 1 (B và C nằm cùng phía đối với A):</strong> B, C cùng nằm trên một tia gốc A. Vì AB = 5 cm &lt; AC = 9 cm nên <strong>B nằm giữa A và C</strong> ⇒ AB + BC = AC ⇒ BC = 9 − 5 = <strong>4 (cm)</strong>.',
          '<strong>Trường hợp 2 (B và C nằm khác phía đối với A):</strong> B, C nằm trên hai tia đối nhau gốc A nên <strong>A nằm giữa B và C</strong> ⇒ BC = BA + AC = 5 + 9 = <strong>14 (cm)</strong>.',
          '<strong>Kết luận:</strong> Độ dài đoạn thẳng BC là <strong>4 cm hoặc 14 cm</strong>.'
        ]
      },
      practice: {
        q: 'Trên đường thẳng xy lấy ba điểm P, Q, R sao cho PQ = 6 cm và PR = 10 cm. Gọi I là trung điểm của đoạn thẳng PQ. Độ dài đoạn thẳng IR có thể nhận những giá trị nào?',
        opts: ['Chỉ có 7 cm', '4 cm hoặc 16 cm', '7 cm hoặc 13 cm', '8 cm hoặc 13 cm'],
        ans: 2,
        exp: 'I là trung điểm PQ nên PI = 6 : 2 = 3 cm. • TH1 (R cùng phía Q đối với P): PI = 3 cm &lt; PR = 10 cm ⇒ I nằm giữa P, R ⇒ IR = 10 − 3 = <strong>7 cm</strong>. • TH2 (R khác phía Q đối với P): P nằm giữa R, I ⇒ IR = 10 + 3 = <strong>13 cm</strong>.'
      }
    },

    /* ===================== CHIÊU 3 (c8-a3) ===================== */
    {
      id: 'c8-a3',
      badge: 'Chiêu 3 · Khoảng Cách Hai Trung Điểm (9–10đ)',
      title: 'Khoảng cách giữa hai trung điểm MN = AB : 2 (không phụ thuộc độ dài chi tiết)',
      signal:
        'Đề cho hai đoạn thẳng chung gốc OA, OB với <strong>M là trung điểm OA</strong>, <strong>N là trung điểm OB</strong>, hỏi độ dài MN khi chỉ biết AB hoặc yêu cầu <em>"chứng tỏ MN không phụ thuộc vào vị trí điểm O"</em>.',
      method:
        '• <strong>Khi O nằm giữa A và B (hai tia OA, OB đối nhau):</strong> O nằm giữa M và N ⇒ <strong>MN = OM + ON = (OA + OB) : 2 = AB : 2</strong>.<br>' +
        '• <strong>Khi O nằm ngoài đoạn AB (A, B cùng thuộc một tia gốc O):</strong> M và N cùng nằm trên tia đó ⇒ <strong>MN = |OA − OB| : 2 = AB : 2</strong>.<br>' +
        '• <strong>Chốt bất biến:</strong> Miễn ba điểm O, A, B thẳng hàng thì khoảng cách giữa hai trung điểm M, N <strong>luôn đúng bằng AB : 2</strong>!',
      trap:
        'Thấy đề không cho số đo riêng của OA, OB liền tưởng thiếu dữ kiện! Cứ viết OM = OA : 2 và ON = OB : 2 rồi đặt phép chia 2 chung ra ngoài, OA và OB sẽ tự ghép thành đúng đoạn AB.',
      example: {
        problem:
          'Cho đoạn thẳng AB = 14 cm. Lấy điểm O bất kỳ thuộc tia đối của tia AB (O ≠ A). Gọi M, N lần lượt là trung điểm của OA và OB. Tính MN và chứng tỏ MN không phụ thuộc vị trí điểm O.',
        hint:
          'Xác định thứ tự O — A — B, biểu diễn OM = OA : 2 và ON = OB : 2, chứng minh M nằm giữa O và N rồi tính ON − OM!',
        steps: [
          '<strong>Bước 1 (Thứ tự điểm):</strong> Vì O thuộc tia đối của tia AB nên <strong>A nằm giữa O và B</strong> ⇒ OA &lt; OB và <strong>OB − OA = AB = 14 cm</strong>.',
          '<strong>Bước 2 (Tính OM, ON theo OA, OB):</strong> M, N lần lượt là trung điểm OA, OB nên OM = OA : 2 và ON = OB : 2 (cả M, N đều thuộc tia OB).',
          '<strong>Bước 3 (Tính MN):</strong> Vì OA &lt; OB ⇒ OM &lt; ON ⇒ điểm <strong>M nằm giữa O và N</strong> ⇒ MN = ON − OM = (OB − OA) : 2 = AB : 2 = 14 : 2 = <strong>7 (cm)</strong>.',
          '<strong>Bước 4 (Kết luận):</strong> Luôn có <strong>MN = 7 cm</strong> (bằng nửa độ dài AB), không phụ thuộc vị trí điểm O (đpcm).'
        ]
      },
      practice: {
        q: 'Cho đoạn thẳng AB = 18 cm và điểm C bất kỳ nằm giữa A và B. Gọi M là trung điểm của đoạn AC, N là trung điểm của đoạn BC. Độ dài đoạn thẳng MN bằng bao nhiêu?',
        opts: ['9 cm', 'Chưa đủ dữ kiện vì không biết AC', '6 cm', '12 cm'],
        ans: 0,
        exp: 'Vì C nằm giữa A và B nên hai tia CA, CB đối nhau ⇒ C nằm giữa M và N. Khi đó MN = CM + CN = AC : 2 + BC : 2 = (AC + BC) : 2 = AB : 2 = 18 : 2 = <strong>9 cm</strong>.'
      }
    },

    /* ===================== CHIÊU 4 (c8-a4) ===================== */
    {
      id: 'c8-a4',
      badge: 'Chiêu 4 · Chứng Minh Trung Điểm & 2 · OM = OA + OB (9–10đ)',
      title: 'Chứng minh trung điểm đủ 2 điều kiện & Hệ thức 2 · OM = OA + OB',
      signal:
        'Đề yêu cầu <em>"Chứng minh M là trung điểm đoạn thẳng…"</em> hoặc <em>"Cho M là trung điểm AB, điểm O nằm trên đường thẳng AB (ngoài đoạn AB), chứng tỏ 2 · OM = OA + OB"</em>.',
      method:
        '• <strong>Chứng minh trung điểm:</strong> Luôn trình bày khóa chặt <strong>đủ 2 điều kiện</strong>: <strong>(1) M nằm giữa hai đầu mút</strong> (nhờ so sánh độ dài trên cùng tia hoặc hai tia đối nhau) và <strong>(2) MA = MB</strong>.<br>' +
        '• <strong>Chứng minh 2 · OM = OA + OB:</strong> Tách đoạn ngắn <strong>OA = OM − MA</strong> và đoạn dài <strong>OB = OM + MB</strong>, cộng vế theo vế rồi triệt tiêu nhờ giả thiết <strong>MA = MB</strong>!',
      trap:
        'Chỉ chứng minh MA = MB mà quên chỉ ra <strong>M nằm giữa A và B</strong> (bị trừ ngay nửa số điểm barem!). Với hệ thức 2 · OM = OA + OB, hãy tách cả OA lẫn OB theo điểm trung gian M thay vì biến đổi vòng vo.',
      example: {
        problem:
          'Cho đoạn thẳng AB và trung điểm M của AB. Trên tia đối của tia AB lấy điểm O bất kỳ (O ≠ A). Chứng tỏ rằng 2 · OM = OA + OB.',
        hint:
          'Xếp thứ tự bốn điểm O — A — M — B trên cùng đường thẳng, rồi biểu diễn OA và OB theo OM và hai nửa bằng nhau MA = MB!',
        steps: [
          '<strong>Bước 1 (Thứ tự điểm):</strong> Vì O thuộc tia đối của tia AB và M là trung điểm AB nên thứ tự bốn điểm thẳng hàng là <strong>O — A — M — B</strong>.',
          '<strong>Bước 2 (Tách OA và OB qua M):</strong> Vì A nằm giữa O và M nên OA + MA = OM ⇒ <strong>OA = OM − MA</strong>. Vì M nằm giữa O và B nên <strong>OB = OM + MB</strong>.',
          '<strong>Bước 3 (Cộng hai vế):</strong> OA + OB = (OM − MA) + (OM + MB) = 2 · OM + (MB − MA).',
          '<strong>Bước 4 (Dùng tính chất trung điểm):</strong> Vì M là trung điểm AB nên <strong>MA = MB</strong> ⇒ MB − MA = 0 ⇒ <strong>2 · OM = OA + OB</strong> (đpcm).'
        ]
      },
      practice: {
        q: 'Trên tia Ox lấy hai điểm A và B sao cho OA = 4 cm, OB = 10 cm. Gọi M là trung điểm của đoạn thẳng AB. Độ dài đoạn thẳng OM bằng:',
        opts: ['6 cm', '8 cm', '5 cm', '7 cm'],
        ans: 3,
        exp: 'Trên tia Ox có OA = 4 cm &lt; OB = 10 cm nên A nằm giữa O và B (O nằm ngoài đoạn AB). Áp dụng ngay hệ thức <strong>2 · OM = OA + OB = 4 + 10 = 14 cm</strong> ⇒ <strong>OM = 7 cm</strong>.'
      }
    },

    /* ===================== CHIÊU 5 (c8-a5) ===================== */
    {
      id: 'c8-a5',
      badge: 'Chiêu 5 · Đếm Góc n Tia & Góc Đồng Hồ (9–10đ)',
      title: 'Đếm số góc tạo bởi n tia chung gốc & Tính góc kim giờ – kim phút đồng hồ',
      signal:
        'Đề cho <strong>n tia chung gốc O phân biệt</strong> hỏi tổng số góc tạo thành (hoặc tìm n), hoặc hỏi số đo / loại góc (nhọn, vuông, tù, bẹt) giữa <strong>kim giờ và kim phút</strong> lúc h giờ m phút.',
      method:
        '• <strong>Đếm góc từ n tia chung gốc:</strong> Cứ ghép 2 tia bất kỳ trong n tia tạo ra 1 góc ∠xOy ⇒ <strong>Số góc = n · (n − 1) : 2</strong>.<br>' +
        '• <strong>Góc đồng hồ lúc h giờ m phút (tính từ mốc số 12):</strong> Mỗi khoảng giờ = <strong>30°</strong>, kim phút quay <strong>6°/phút</strong>, còn <strong>kim giờ dịch thêm 0,5°/phút</strong>!<br>' +
        '• <strong>Tính nhanh:</strong> Góc kim giờ = <strong>30° · h + 0,5° · m</strong>; góc kim phút = <strong>6° · m</strong> ⇒ lấy hiệu số lớn trừ số nhỏ (nếu lớn hơn 180° thì lấy 360° trừ kết quả).',
      trap:
        'Sai lầm kinh điển ở bài đồng hồ: tưởng lúc <strong>h giờ 30 phút</strong> kim giờ vẫn đứng yên ở vạch số h! Sau 30 phút, kim giờ đã đi đúng <strong>nửa chặng</strong> sang số tiếp theo (dịch thêm 30 · 0,5° = 15°).',
      example: {
        problem:
          'a) Cho 12 tia chung gốc O phân biệt, hỏi có tất cả bao nhiêu góc tạo thành? b) Tính số đo góc tạo bởi kim giờ và kim phút lúc 4 giờ 30 phút và cho biết đó là góc loại nào?',
        hint:
          'Câu a áp dụng n · (n − 1) : 2. Câu b tính vị trí mỗi kim từ mốc số 12: kim phút chỉ đúng số 6 (180°), còn kim giờ nằm chính giữa số 4 và số 5!',
        steps: [
          '<strong>Bước 1 (Câu a — Đếm góc):</strong> Với n = 12 tia chung gốc phân biệt, số góc tạo thành là: (12 · 11) : 2 = <strong>66 (góc)</strong>.',
          '<strong>Bước 2 (Câu b — Vị trí hai kim từ mốc số 12):</strong> Lúc 4 giờ 30 phút, kim phút ở số 6 nên ứng với 6 · 30° = <strong>180°</strong>. Kim giờ đã dịch quá số 4 một nửa khoảng số nên ứng với 4 · 30° + 30 · 0,5° = 120° + 15° = <strong>135°</strong>.',
          '<strong>Bước 3 (Kết luận câu b):</strong> Góc giữa hai kim là 180° − 135° = <strong>45°</strong>. Vì 0° &lt; 45° &lt; 90° nên đó là <strong>góc nhọn</strong>.'
        ]
      },
      practice: {
        q: 'Khi đồng hồ chỉ đúng 2 giờ 30 phút, góc tạo bởi kim giờ và kim phút có số đo bằng bao nhiêu độ?',
        opts: ['120°', '90°', '105°', '115°'],
        ans: 2,
        exp: 'Tính từ mốc số 12: kim phút ở số 6 ứng với 180°; kim giờ dịch giữa số 2 và số 3 nên ứng với 2 · 30° + 30 · 0,5° = 75°. Vậy góc giữa hai kim bằng 180° − 75° = <strong>105°</strong> (góc tù).'
      }
    }
  ];
})();
