/**
 * assets/data/ch05-data.js — Dữ Liệu Ôn Nhanh 5 Phút Từng Bài (Chương V · 2/2 Bài SGK Toán 6 KNTT)
 * Chuẩn sgk-to-web v4.1: 100% kiến thức & quy ước SGK · 2 Sơ đồ SVG · 6 Dạng bài Phiếu tối · 4 Bẫy · 6 Câu Mini-Check
 */
(function () {
  'use strict';
  window.TOAN6_CHAPTER_LESSONS = window.TOAN6_CHAPTER_LESSONS || {};

  window.TOAN6_CHAPTER_LESSONS.ch05 = [
    /* ===================== BÀI 21 ===================== */
    {
      num: 'Bài 21',
      name: 'Hình có trục đối xứng',
      pages: 'tr. 98–102',
      core: 'Đường thẳng d chia hình thành hai nửa mà khi <strong>gấp đôi theo d thì chồng khít</strong> lên nhau gọi là <strong>trục đối xứng</strong>. Hình tròn có vô số trục; hình bình hành có 0 trục.',
      example: 'Chữ in hoa có trục ĐX: A, B, C, D, E, H, I, M, O, T, U, V, W, X, Y.',
      hook: 'Phép thử duy nhất không bao giờ sai: tưởng tượng <strong>gấp đôi hình theo một đường thẳng d</strong> — nếu hai nửa <strong>chồng khít hoàn toàn lên nhau</strong> thì d là <strong>trục đối xứng</strong> của hình.',
      whenUsed: 'Nhận biết hình / chữ cái / biển báo có trục đối xứng · Đếm chính xác số trục đối xứng của tứ giác & đa giác đều · Đoán chữ cái khi gấp đôi tờ giấy để cắt.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Minh họa số trục đối xứng của hình chữ nhật, hình vuông và hình thang cân">' +
          '<text x="160" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">GẤP ĐÔI TRÙNG KHÍT = TRỤC ĐỐI XỨNG (d)</text>' +
          '<rect x="18" y="34" width="84" height="58" rx="4" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<line x1="60" y1="26" x2="60" y2="100" stroke="var(--active-beacon)" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<line x1="10" y1="63" x2="110" y2="63" stroke="var(--active-beacon)" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<text x="60" y="118" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">HCN: 2 trục</text>' +
          '<text x="60" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="var(--active-beacon)">(Chéo ❌)</text>' +
          '<rect x="132" y="34" width="58" height="58" rx="4" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<line x1="161" y1="26" x2="161" y2="100" stroke="var(--ok)" stroke-width="1.8" stroke-dasharray="4 3"/>' +
          '<line x1="124" y1="63" x2="198" y2="63" stroke="var(--ok)" stroke-width="1.8" stroke-dasharray="4 3"/>' +
          '<line x1="126" y1="28" x2="196" y2="98" stroke="var(--active-beacon)" stroke-width="1.8" stroke-dasharray="4 3"/>' +
          '<line x1="196" y1="28" x2="126" y2="98" stroke="var(--active-beacon)" stroke-width="1.8" stroke-dasharray="4 3"/>' +
          '<text x="161" y="118" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">Vuông: 4 trục</text>' +
          '<text x="161" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok)">(2 giữa + 2 chéo)</text>' +
          '<polygon points="244,36 286,36 306,92 224,92" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<line x1="265" y1="26" x2="265" y2="100" stroke="var(--active-beacon)" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<text x="265" y="118" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">Thang cân: 1</text>' +
          '<text x="265" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">(Qua 2 đáy)</text>' +
        '</svg>',
      points: [
        { label: 'Định nghĩa Hình có trục đối xứng', body: 'Hình có một đường thẳng <strong>d</strong> chia hình thành hai phần mà nếu <strong>gấp hình theo d</strong> thì hai phần đó <strong>chồng khít</strong> lên nhau. Đường thẳng d gọi là <strong>trục đối xứng</strong> (một hình có thể có 0, 1, 2, 3, 4, 6 hoặc vô số trục).' },
        { label: 'Vị trí trục ĐX của 3 hình cơ bản (Nhận xét SGK)', body: '• <strong>Hình tròn:</strong> mọi đường thẳng đi qua tâm (vô số trục).<br/>• <strong>Hình thoi:</strong> 2 đường chéo (2 trục).<br/>• <strong>Hình chữ nhật:</strong> 2 đường thẳng đi qua trung điểm hai cạnh đối diện (2 trục).' },
        { label: 'Bảng đếm nhanh số trục ĐX của các hình còn lại', body: '• <strong>Hình thang cân:</strong> 1 trục (qua trung điểm 2 đáy).<br/>• <strong>Tam giác đều:</strong> 3 trục · <strong>Hình vuông:</strong> 4 trục · <strong>Lục giác đều:</strong> 6 trục (3 đường chéo chính + 3 đường qua trung điểm cạnh đối).<br/>• <strong>Hình bình hành:</strong> <strong>0 trục</strong>!' },
        { label: 'Ứng dụng gấp giấy cắt chữ & biển báo', body: 'Gấp đôi giấy theo trục đối xứng rồi chỉ cần cắt <strong>một nửa chữ</strong> (như A, E, T, H, M, O, V, X), mở ra sẽ được chữ cân đối. Những chữ không có trục ĐX: <strong>F, G, J, L, N, P, Q, R, S, Z</strong>.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Chỉ đúng vị trí & đếm số trục đối xứng (SGK 5.1, 5.2, Tranh luận 1)',
          problem: 'Cho 4 hình: hình thang cân, hình chữ nhật, hình vuông, hình lục giác đều. Mỗi hình có bao nhiêu trục đối xứng và trục nằm ở đâu?',
          hint: 'Kiểm tra hai nhóm đường thẳng: đường qua trung điểm cạnh đối diện và đường nối hai đỉnh đối diện!',
          steps: [
            '<strong>Hình thang cân:</strong> có đúng <strong>1 trục ĐX</strong> là đường thẳng đi qua trung điểm hai đáy.',
            '<strong>Hình chữ nhật:</strong> có đúng <strong>2 trục ĐX</strong> đi qua trung điểm hai cặp cạnh đối diện (đường chéo không phải trục ĐX).',
            '<strong>Hình vuông:</strong> có <strong>4 trục ĐX</strong> (2 đường qua trung điểm cạnh đối + 2 đường chéo).',
            '<strong>Hình lục giác đều:</strong> có <strong>6 trục ĐX</strong> (3 đường chéo chính qua 2 đỉnh đối + 3 đường qua trung điểm 2 cạnh đối).'
          ]
        },
        {
          type: 'Dạng 2 · Nhận biết chữ cái & biển báo có trục đối xứng (SGK Luyện tập & 5.3)',
          problem: 'Trong các chữ cái in hoa A, B, G, H, E, F và Quốc kì Việt Nam (sao vàng 5 cánh chính giữa), những hình nào có trục đối xứng?',
          hint: 'Thử vẽ đường thẳng đứng hoặc đường nằm ngang qua chính giữa mỗi chữ/hình xem hai nửa có soi gương khớp nhau không!',
          steps: [
            '<strong>Chữ A:</strong> có 1 trục thẳng đứng ✅ · <strong>Chữ B, E</strong> (nét đều): có 1 trục nằm ngang ✅.',
            '<strong>Chữ H:</strong> có 2 trục (1 thẳng đứng và 1 nằm ngang) ✅ · <strong>Chữ G, F:</strong> không có trục ĐX nào ❌.',
            '<strong>Quốc kì Việt Nam:</strong> có 1 trục ĐX thẳng đứng đi qua đỉnh trên của ngôi sao vàng và chia đôi lá cờ ✅.'
          ]
        },
        {
          type: 'Dạng 3 · Gấp đôi giấy cắt nửa hình rồi đoán chữ (SGK Tranh luận 2)',
          problem: 'Tròn gấp đôi mảnh giấy theo nếp gấp thẳng đứng ở cạnh phải, rồi cắt 1 thanh ngang phía trên chạm nếp gấp và nửa thanh dọc sát nếp gấp. Khi mở tờ giấy ra, Tròn thu được chữ gì?',
          hint: 'Lật đối xứng phần giấy đã cắt sang phía bên phải qua nếp gấp thẳng đứng!',
          steps: [
            '<strong>Bước 1:</strong> Thanh ngang bên trái khi mở sang bên phải tạo thành một thanh ngang dài đối xứng ở trên đỉnh.',
            '<strong>Bước 2:</strong> Nửa thanh dọc sát nếp gấp mở ra ghép thành một thân dọc đứng thẳng ở chính giữa.',
            '<strong>Kết luận:</strong> Khi mở giấy ra, Tròn thu được chữ cái in hoa <strong>T</strong>.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Tưởng đường chéo hình chữ nhật là trục đối xứng', wrong: 'Cho rằng hình chữ nhật có 4 trục đối xứng giống hình vuông.', right: 'Chỉ hình vuông mới gấp trùng theo đường chéo! Gấp hình chữ nhật theo đường chéo hai đỉnh sẽ bị lệch ⇒ HCN chỉ có đúng <strong>2 trục ĐX</strong>.' },
        { title: 'Bẫy 2: Nhầm hình bình hành có trục đối xứng hoặc ngôi sao 4 cánh chong chóng có trục', wrong: 'Thấy hình bình hành cân đối nên đoán có 2 trục đối xứng.', right: 'Hình bình hành không có đường gấp nào trùng khít (<strong>0 trục ĐX</strong>) — nó chỉ có <strong>tâm đối xứng</strong> ở Bài 22!' }
      ],
      quickCheck: [
        { q: 'Hình nào dưới đây có ĐÚNG 6 trục đối xứng?', opts: ['Hình vuông', 'Hình tam giác đều', 'Hình lục giác đều', 'Hình tròn'], ans: 2, exp: 'Hình lục giác đều có 6 trục đối xứng (3 đường chéo chính + 3 đường qua trung điểm cạnh đối); hình tròn có vô số trục.' },
        { q: 'Trong dãy chữ cái in hoa A, E, F, G, H (kiểu chữ đều), có bao nhiêu chữ cái có trục đối xứng?', opts: ['2 chữ cái', '3 chữ cái', '4 chữ cái', '5 chữ cái'], ans: 1, exp: 'A (1 trục dọc), E (1 trục ngang), H (2 trục) đều có trục ĐX; F và G không có ⇒ 3 chữ cái.' },
        { q: 'Phát biểu nào sau đây là SAI?', opts: ['Mỗi đường chéo là một trục đối xứng của hình thoi', 'Mỗi đường thẳng đi qua tâm là một trục đối xứng của hình tròn', 'Mỗi đường chéo là một trục đối xứng của hình chữ nhật', 'Hình thang cân có 1 trục đối xứng đi qua trung điểm hai đáy'], ans: 2, exp: 'Đường chéo hình chữ nhật (khi không phải hình vuông) KHÔNG phải trục đối xứng!' }
      ]
    },

    /* ===================== BÀI 22 ===================== */
    {
      num: 'Bài 22',
      name: 'Hình có tâm đối xứng',
      pages: 'tr. 103–107',
      core: 'Điểm O là <strong>tâm đối xứng</strong> nếu khi <strong>quay hình nửa vòng (180°) quanh O</strong> thì hình thu được chồng khít với chính nó ở vị trí ban đầu.',
      example: 'Chữ in hoa có tâm ĐX: H, I, N, O, S, X, Z (N, S, Z chỉ có tâm, 0 trục!).',
      hook: 'Phép thử bằng tay siêu dễ: ghim một chiếc đinh tại điểm <strong>O</strong> rồi <strong>lật ngược hình đúng nửa vòng (180°)</strong> — nếu hình mới <strong>khớp 100% vào khung cũ</strong> thì O là <strong>tâm đối xứng</strong>.',
      whenUsed: 'Kiểm tra hình / chữ cái / hoa văn / biển báo có tâm đối xứng · Chỉ đúng vị trí tâm O của hình bình hành, HCN, thoi, vuông, lục giác đều · Vẽ thêm nửa hình đối xứng qua tâm O trên giấy kẻ ô vuông.',
      visualSvg:
        '<svg viewBox="0 0 320 155" class="w-full max-w-[320px] h-auto" role="img" aria-label="Minh họa phép quay 180 độ quanh tâm O của hình bình hành và so sánh với tam giác đều">' +
          '<text x="160" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--page-accent)">QUAY NỬA VÒNG 180° QUANH TÂM O</text>' +
          '<polygon points="44,44 148,44 126,102 22,102" fill="var(--page-accent-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<line x1="44" y1="44" x2="126" y2="102" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="3 3"/>' +
          '<line x1="148" y1="44" x2="22" y2="102" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="3 3"/>' +
          '<circle cx="85" cy="73" r="4.5" fill="var(--ok)"/><text x="95" y="70" font-size="12.5" font-weight="800" fill="var(--ok)">O</text>' +
          '<path d="M58,34 Q85,22 112,34" fill="none" stroke="var(--ok)" stroke-width="1.8"/>' +
          '<text x="85" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ok)">Hình bình hành ✅</text>' +
          '<text x="85" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Quay 180° khớp 100%</text>' +
          '<line x1="170" y1="30" x2="170" y2="142" stroke="var(--border)" stroke-dasharray="4 4"/>' +
          '<polygon points="246,38 292,102 200,102" fill="var(--surface-soft)" stroke="var(--page-accent)" stroke-width="2"/>' +
          '<polygon points="246,114 292,50 200,50" fill="none" stroke="var(--active-beacon)" stroke-width="1.8" stroke-dasharray="4 3"/>' +
          '<circle cx="246" cy="76" r="4" fill="var(--active-beacon)"/>' +
          '<text x="246" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="var(--active-beacon)">Tam giác đều ❌</text>' +
          '<text x="246" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">Quay 180° bị chổng ngược</text>' +
        '</svg>',
      points: [
        { label: 'Định nghĩa Hình có tâm đối xứng', body: 'Hình có một điểm <strong>O</strong> mà khi <strong>quay hình quanh O đúng một nửa vòng (180°)</strong> thì hình thu được chồng khít với chính nó lúc ban đầu. Điểm O gọi là <strong>tâm đối xứng</strong>.' },
        { label: 'Vị trí tâm đối xứng của các hình phẳng quen thuộc', body: '• <strong>Đoạn thẳng:</strong> trung điểm · <strong>Hình tròn:</strong> tâm hình tròn.<br/>• <strong>Hình bình hành, hình thoi, hình vuông, hình chữ nhật:</strong> giao điểm của <strong>hai đường chéo</strong>.<br/>• <strong>Hình lục giác đều:</strong> giao điểm của <strong>các đường chéo chính</strong>.' },
        { label: 'Mẹo nhận diện nhanh Hình CÓ vs. KHÔNG có tâm ĐX', body: 'Cánh/cạnh đều <strong>số chẵn</strong> (2 cánh, 4 cánh, 6 cánh, 8 cánh…) thường CÓ tâm ĐX; còn <strong>số lẻ</strong> (<strong>tam giác đều, ngũ giác đều, chong chóng 3 cánh, bông hoa 5 cánh</strong>) và <strong>hình thang cân</strong> đều <strong>KHÔNG có tâm ĐX</strong>!' },
        { label: 'Mối quan hệ độc lập giữa Trục ĐX & Tâm ĐX', body: '• <strong>Có cả hai:</strong> hình vuông, HCN, hình thoi, lục giác đều, hình tròn, chữ <strong>H, I, O, X</strong>.<br/>• <strong>Chỉ có tâm (0 trục):</strong> hình bình hành, chong chóng 4 cánh xiên, chữ <strong>N, S, Z</strong>.<br/>• <strong>Chỉ có trục (0 tâm):</strong> tam giác đều, hình thang cân, chữ <strong>A, M, T, V</strong>.' }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Nhận biết hình có tâm đối xứng & chỉ rõ tâm O (SGK HĐ3, HĐ4, 5.5)',
          problem: 'Trong 5 hình: hình bình hành, hình tam giác đều, bông hoa 5 cánh đều, bông hoa 8 cánh đều, hình lục giác đều — hình nào có tâm đối xứng? Chỉ rõ vị trí tâm O.',
          hint: 'Lật ngược 180° từng hình: để ý số cánh/cạnh chẵn hay lẻ!',
          steps: [
            '<strong>Hình bình hành:</strong> CÓ tâm ĐX O là giao điểm của hai đường chéo ✅.',
            '<strong>Hình lục giác đều:</strong> CÓ tâm ĐX O là giao điểm các đường chéo chính ✅.',
            '<strong>Bông hoa 8 cánh đều:</strong> CÓ tâm ĐX O là nhụy chính giữa (8 chẵn nên quay 180° cánh đối diện khớp nhau) ✅.',
            '<strong>Tam giác đều &amp; Bông hoa 5 cánh:</strong> KHÔNG có tâm ĐX ❌ (số đỉnh/cánh lẻ nên quay 180° bị đảo ngược).'
          ]
        },
        {
          type: 'Dạng 2 · Kiểm tra chữ cái & biển báo có tâm đối xứng (SGK Luyện tập 1)',
          problem: 'Trong các chữ cái in hoa H, K, M, N, X, những chữ cái nào có tâm đối xứng? Chữ nào CHỈ có tâm mà không có trục?',
          hint: 'Tưởng tượng xoay ngược tờ giấy 180° xem chữ nào vẫn đọc y nguyên!',
          steps: [
            '<strong>Bước 1 (Xoay 180°):</strong> H → H ✅ · K → ngược ❌ · M → W ❌ · N → N ✅ · X → X ✅.',
            '<strong>Bước 2 (Kiểm tra trục ĐX):</strong> H và X có cả trục lẫn tâm; riêng chữ <strong>N</strong> gấp dọc hay ngang đều lệch nên không có trục ĐX.',
            '<strong>Kết luận:</strong> Các chữ có tâm ĐX là <strong>H, N, X</strong>; trong đó <strong>N</strong> chỉ có tâm đối xứng.'
          ]
        },
        {
          type: 'Dạng 3 · Vẽ thêm hình nhận điểm O làm tâm đối xứng trên lưới ô vuông (SGK LT2 & 5.9)',
          problem: 'Trên giấy kẻ ô vuông, cho tâm O và một đỉnh A nằm lệch sang trái 3 ô, lên trên 2 ô so với O. Tìm vị trí đỉnh A\' đối xứng với A qua tâm O để vẽ tiếp hình.',
          hint: 'Đi từ A đến O theo hướng nào thì từ O đi tiếp đúng bấy nhiêu ô theo cùng hướng đó!',
          steps: [
            '<strong>Bước 1 (Đọc bước đi từ A đến O):</strong> Từ A sang phải 3 ô và xuống dưới 2 ô thì chạm điểm O.',
            '<strong>Bước 2 (Đi tiếp đúng như vậy từ O):</strong> Từ O đi tiếp sang phải 3 ô và xuống dưới 2 ô sẽ được đỉnh <strong>A\'</strong>.',
            '<strong>Bước 3 (Hoàn thiện):</strong> Lặp lại cho mọi đỉnh của phần hình đã cho rồi nối liền các đỉnh mới theo đúng thứ tự.'
          ]
        }
      ],
      pitfalls: [
        { title: 'Bẫy 1: Thấy hình đều (tam giác đều, hoa 5 cánh) liền tưởng có tâm đối xứng', wrong: 'Cho rằng mọi đa giác đều và mọi bông hoa đều đều có tâm đối xứng.', right: 'Chỉ các hình đều có <strong>số cạnh / số cánh CHẴN</strong> (4, 6, 8…) mới có tâm ĐX; tam giác đều (3), ngũ giác đều (5) KHÔNG có tâm ĐX!' },
        { title: 'Bẫy 2: Nghĩ có tâm đối xứng thì chắc chắn phải có trục đối xứng', wrong: 'Loại hình bình hành, chữ N, chữ S hoặc chong chóng 4 cánh xiên khi tìm hình có tâm ĐX.', right: 'Trục ĐX và Tâm ĐX hoàn toàn độc lập! Hình bình hành, chữ N, S, Z và chong chóng 4 cánh xiên đều <strong>CÓ tâm ĐX</strong> dù có 0 trục ĐX.' }
      ],
      quickCheck: [
        { q: 'Tâm đối xứng của hình bình hành là điểm nào?', opts: ['Trung điểm một cạnh bất kì', 'Giao điểm hai đường chéo', 'Một đỉnh của hình bình hành', 'Hình bình hành không có tâm đối xứng'], ans: 1, exp: 'Quay hình bình hành 180° quanh giao điểm hai đường chéo, hình trùng khít hoàn toàn với chính nó.' },
        { q: 'Trong 4 hình sau: hình vuông, hình thoi, hình bình hành, hình thang cân — hình nào KHÔNG có tâm đối xứng?', opts: ['Hình vuông', 'Hình thoi', 'Hình bình hành', 'Hình thang cân'], ans: 3, exp: 'Khi quay hình thang cân 180°, đáy nhỏ và đáy lớn đổi chỗ nhau nên không chồng khít!' },
        { q: 'Chữ cái in hoa nào sau đây có TÂM đối xứng nhưng KHÔNG có trục đối xứng?', opts: ['Chữ H', 'Chữ O', 'Chữ S', 'Chữ M'], ans: 2, exp: 'Chữ S xoay 180° vẫn là S (có tâm ĐX), nhưng không có trục gấp nào trùng khít.' }
      ]
    }
  ];
})();
