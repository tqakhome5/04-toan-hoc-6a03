/**
 * assets/atlas-data.js — Cấu Hình Cây Tri Thức 3 Nhánh Sống & Chỉ Mục 1-1 Toán Học 6 (Lớp 6A03)
 * Chuẩn sgk-to-web v4.1 + Atlas v3.3.2 Data-Driven (Bản Mẫu Chuẩn Vàng):
 * - Nhánh B (section: 'core'): Trọng tâm & Các đợt Ôn thi (ghim on-tap-<dot>.html khi có đề cương trường) + Đấu trường 10 điểm
 * - Nhánh A (section: 'subjects'): Khung sách cố định 9 Chương (Tập 1 Ch. I–V · Tập 2 Ch. VI–IX), mỗi chương 4 chặng bất biến + 43/43 Bài Ôn Nhanh 5 Phút (?bai=N#ly-thuyet)
 * - Nhánh C (tùy chọn khi có chuyên đề lẻ): 💡 Chuyên đề Mở rộng & Giải đáp (chuyen-de-<slug>.html)
 */
(function () {
  function makeChapterNode(ch) {
    return {
      key: ch.id,
      lessonId: ch.id,
      title: ch.shortTitle,
      href: ch.file + '#ly-thuyet',
      keywords: ch.keywords,
      children: [
        {
          key: ch.id + '-lt',
          trackKey: 'toan6-' + ch.id + '-lt',
          title: '📖 Lý thuyết cốt lõi (' + ch.lessonRange + ')',
          href: ch.file + '#ly-thuyet',
          kind: 'guide',
          keywords: ch.keywords + ' ly thuyet cong thuc nguyen ly goc'
        },
        {
          key: ch.id + '-lab',
          trackKey: 'toan6-' + ch.id + '-lab',
          title: '🧪 Lab SVG: ' + ch.labShort,
          href: ch.file + '#lab',
          kind: 'lab',
          keywords: ch.keywords + ' mo phong lab svg tuong tac ' + ch.labShort
        },
        {
          key: ch.id + '-tl',
          trackKey: 'toan6-' + ch.id + '-tl',
          title: '⚠️ Bẫy & Tự luận 9–10đ',
          href: ch.file + '#tu-luan',
          kind: 'guide',
          keywords: ch.keywords + ' bay de tu luan nang cao diem 9 10 nshm'
        },
        {
          key: ch.id + '-quiz',
          trackKey: 'toan6-' + ch.id + '-quiz',
          lessonId: ch.id,
          title: '⭐ Quiz 5 sao',
          href: ch.file + '#quiz',
          kind: 'quiz',
          keywords: ch.keywords + ' quiz 5 sao trac nghiem luyen tap'
        }
      ]
    };
  }

  var TAP1_CHAPTERS = [
    {
      id: 'ch01', file: 'chuong-01-so-tu-nhien.html',
      shortTitle: 'Ch. I · Số tự nhiên & Lũy thừa', lessonRange: 'Bài 1–7',
      labShort: 'Tháp Lũy thừa & Bóc ngoặc',
      keywords: 'chuong 1 tap hop so tu nhien la ma luy thua thu tu phep tinh'
    },
    {
      id: 'ch02', file: 'chuong-02-chia-het.html',
      shortTitle: 'Ch. II · Chia hết & ƯCLN–BCNN', lessonRange: 'Bài 8–12',
      labShort: 'Thừa số NT · ƯCLN–BCNN',
      keywords: 'chuong 2 chia het dau hieu 2 3 5 9 so nguyen to ucln bcnn'
    },
    {
      id: 'ch03', file: 'chuong-03-so-nguyen.html',
      shortTitle: 'Ch. III · Số nguyên ℤ', lessonRange: 'Bài 13–17',
      labShort: 'Trục số nguyên ℤ',
      keywords: 'chuong 3 so nguyen am duong truc so dau ngoac uoc boi nguyen'
    },
    {
      id: 'ch04', file: 'chuong-04-hinh-phang.html',
      shortTitle: 'Ch. IV · Hình phẳng thực tiễn', lessonRange: 'Bài 18–20',
      labShort: 'Diện tích & Cắt ghép tứ giác',
      keywords: 'chuong 4 hinh phang tam giac deu vuong luc giac hinh thoi binh hanh thang can dien tich chu vi'
    },
    {
      id: 'ch05', file: 'chuong-05-doi-xung.html',
      shortTitle: 'Ch. V · Tính đối xứng', lessonRange: 'Bài 21–22',
      labShort: 'Gấp trục & Quay 180° Tâm O',
      keywords: 'chuong 5 tinh doi xung truc doi xung tam doi xung quay 180'
    }
  ];

  var TAP2_CHAPTERS = [
    {
      id: 'ch06', file: 'chuong-06-phan-so.html',
      shortTitle: 'Ch. VI · Phân số', lessonRange: 'Bài 23–27',
      labShort: 'Cắt chia Phân số & BCNN',
      keywords: 'chuong 6 phan so bang nhau quy dong hon so hai bai toan phan so khu lien tiep'
    },
    {
      id: 'ch07', file: 'chuong-07-so-thap-phan.html',
      shortTitle: 'Ch. VII · Số thập phân & Tỉ số %', lessonRange: 'Bài 28–31',
      labShort: 'Làm tròn & Giảm giá %',
      keywords: 'chuong 7 so thap phan lam tron uoc luong ti so phan tram giam gia lai suat'
    },
    {
      id: 'ch08', file: 'chuong-08-hinh-co-ban.html',
      shortTitle: 'Ch. VIII · Hình học cơ bản', lessonRange: 'Bài 32–37',
      labShort: 'Thước góc 180° & Trung điểm',
      keywords: 'chuong 8 diem duong thang tia doan thang trung diem goc nhon vuong tu bet dem duong thang'
    },
    {
      id: 'ch09', file: 'chuong-09-xac-suat.html',
      shortTitle: 'Ch. IX · Dữ liệu & Xác suất', lessonRange: 'Bài 38–43',
      labShort: 'Tung xu, Xúc xắc & Biểu đồ',
      keywords: 'chuong 9 du lieu bang thong ke bieu do tranh cot kep su kien xac suat thuc nghiem'
    }
  ];

  var legacyMap = {
    'toan-tong-quan-on-thi.html': {
      '': '#tab-mindmap',
      '#mindmap': '#tab-mindmap', '#tab-1': '#tab-mindmap',
      '#blitz': '#tab-blitz',
      '#sim': '#tab-mindmap', '#tab-sim': '#tab-mindmap', '#tab-2': '#tab-mindmap',
      '#traps': '#tab-essay', '#tab-traps': '#tab-essay', '#tab-3': '#tab-essay',
      '#essay': '#tab-essay', '#tab-4': '#tab-essay',
      '#exam': '#tab-exam', '#tab-5': '#tab-exam'
    }
  };
  TAP1_CHAPTERS.concat(TAP2_CHAPTERS).forEach(function (ch) {
    legacyMap[ch.file] = { '': '#ly-thuyet' };
  });

  window.SUBJECT_ATLAS_CONFIG = {
    subjectTitle: 'Toán học 6',
    subjectShort: 'Toán 6',
    subjectClass: 'Lớp 6A03',
    currentSlug: 'toan-hoc-6',
    storagePrefix: 'toan6',
    homeLabel: '🏠 Bản đồ tổng Toán học 6',
    sectionLabel: 'Chương trình Toán học 6 (9 Chương)',
    searchPlaceholder: 'Tìm bài học, chương, Lab...',
    searchModalPlaceholder: 'Gõ số bài (VD: Bài 11), ƯCLN, phân số, góc, xác suất...',
    searchFootHint: '9 Chương · 43 Bài Ôn 5 Phút · 9 Lab SVG · 39 Chiêu Nâng cao 9–10đ',
    searchFilters: [
      { key: 'all', label: 'Tất cả' },
      { key: 'tap-1', label: '📘 Tập 1 (Ch. I–V)' },
      { key: 'tap-2', label: '📗 Tập 2 (Ch. VI–IX)' },
      { key: 'nang-cao', label: '🚀 Nâng cao 9–10đ' },
      { key: 'on-thi', label: '🏆 Ôn thi 10đ' },
      { key: 'interactive', label: '🧪 Lab & Quiz' }
    ],
    branchShortTitles: {
      'on-thi': '🏆 Ôn thi 10 điểm',
      'tap-1': '📘 Tập 1',
      'tap-2': '📗 Tập 2',
      'nang-cao': '🚀 Nâng cao 9–10đ'
    },
    flattenPagerFiles: ['toan-tong-quan-on-thi.html'],

    /* Cây Tri Thức 3 Nhánh Sống v4.0 chuẩn tiến trình học trên lớp */
    atlas: [
      /* ===== NHÁNH B: TRỌNG TÂM & 6+ ĐỢT ÔN THI (section: 'core') =====
       * Khi có đề cương đợt mới (on-tap-gk1.html, on-tap-hk1.html, on-tap-gk2.html, on-tap-hk2.html...),
       * ghim đợt sắp thi lên đầu mục này theo chuẩn sgk-to-web v4.0 (02b-exam-sprint-workflow.md). */
      {
        key: 'on-thi',
        section: 'core',
        title: 'Trung tâm Ôn thi 10 điểm',
        icon: '🏆',
        accent: 'var(--accent)',
        items: [
          {
            key: 'tq-mindmap',
            trackKey: 'toan6-tab-mindmap',
            title: '🔑 4 Nguyên lý gốc & Bảng Che Ô',
            href: 'toan-tong-quan-on-thi.html#tab-mindmap',
            kind: 'hub',
            keywords: 'nguyen ly goc kiem chung doi boi canh bang che o cong thuc tong hop cap bac 9 lab'
          },
          {
            key: 'tq-blitz',
            trackKey: 'toan6-tab-blitz',
            title: '⚡ Đấu Phản xạ 60s (24 câu)',
            href: 'toan-tong-quan-on-thi.html#tab-blitz',
            kind: 'quiz',
            keywords: 'dau phan xa 60s combo streak tinh nham dau ngoac chia het sieu toc'
          },
          {
            key: 'tq-essay',
            trackKey: 'toan6-tab-essay',
            title: '🃏 16 Flashcard & 9 Tự luận 9–10đ',
            href: 'toan-tong-quan-on-thi.html#tab-essay',
            kind: 'guide',
            keywords: 'flashcard 16 cong thuc 6 bay kinh dien 9 tu luan step by step nang cao diem 9 10 nshm'
          },
          {
            key: 'tq-exam',
            trackKey: 'toan6-tab-exam',
            progType: 'exam-tong-quan',
            title: '📝 Đề thi thử 20 câu (Thang 10)',
            href: 'toan-tong-quan-on-thi.html#tab-exam',
            kind: 'quiz',
            keywords: 'de thi thu 20 cau thang 10 lam lai cau sai trac nghiem tong hop'
          }
        ]
      },
      {
        key: 'tap-1',
        section: 'subjects',
        title: 'Tập 1 (Ch. I–V)',
        icon: '📘',
        accent: 'var(--sub-sohoc)',
        items: TAP1_CHAPTERS.map(makeChapterNode)
      },
      {
        key: 'tap-2',
        section: 'subjects',
        title: 'Tập 2 (Ch. VI–IX)',
        icon: '📗',
        accent: 'var(--sub-tap2)',
        items: TAP2_CHAPTERS.map(makeChapterNode)
      },
      {
        key: 'nang-cao',
        section: 'subjects',
        title: 'Nâng cao 9–10đ (9 CĐ)',
        icon: '🚀',
        accent: 'var(--sub-nangcao)',
        items: TAP1_CHAPTERS.concat(TAP2_CHAPTERS).map(function (ch) {
          return {
            key: ch.id + '-adv',
            trackKey: 'toan6-' + ch.id + '-adv',
            title: ch.shortTitle,
            href: ch.file + '#nang-cao',
            kind: 'guide',
            keywords: ch.keywords + ' nang cao diem 9 10 chuyen de nshm phuong phap thuc chien'
          };
        })
      }
      /* ===== NHÁNH C: CHUYÊN ĐỀ MỞ RỘNG & GIẢI ĐÁP RỜI RẠC (Mở khi tạo trang chuyen-de-<slug>.html đầu tiên) =====
      ,{
        key: 'chuyen-de-mo-rong',
        section: 'subjects',
        title: 'Chuyên đề Mở rộng & Giải đáp',
        icon: '💡',
        accent: 'var(--sub-nangcao)',
        items: []
      }
      */
    ],

    /* Chỉ mục sâu 1-1 đủ 43 Bài học SGK + 8 Chuyên đề Nâng cao NSHM */
    lessonsIndex: [
      /* Chương I — Trỏ thẳng Không gian Ôn Nhanh 5 Phút từng Bài (v4.1) */
      { title: 'Bài 1. Tập hợp', cat: 'tap-1', path: 'Tập 1 · Ch. I · Ôn nhanh 5 phút (tr. 5–8)', href: 'chuong-01-so-tu-nhien.html?bai=1#ly-thuyet', keywords: 'bai 1 tap hop phan tu thuoc khong thuoc liet ke so do ven' },
      { title: 'Bài 2. Cách ghi số tự nhiên', cat: 'tap-1', path: 'Tập 1 · Ch. I · Ôn nhanh 5 phút (tr. 9–12)', href: 'chuong-01-so-tu-nhien.html?bai=2#ly-thuyet', keywords: 'bai 2 cach ghi so tu nhien he thap phan so la ma tach lop' },
      { title: 'Bài 3. Thứ tự trong tập hợp các số tự nhiên', cat: 'tap-1', path: 'Tập 1 · Ch. I · Ôn nhanh 5 phút (tr. 13–14)', href: 'chuong-01-so-tu-nhien.html?bai=3#ly-thuyet', keywords: 'bai 3 thu tu so tu nhien tia so so sanh lien truoc lien sau bac cau' },
      { title: 'Bài 4. Phép cộng và phép trừ số tự nhiên', cat: 'tap-1', path: 'Tập 1 · Ch. I · Ôn nhanh 5 phút (tr. 15–16)', href: 'chuong-01-so-tu-nhien.html?bai=4#ly-thuyet', keywords: 'bai 4 phep cong phep tru giao hoan ket hop tinh nham tim x' },
      { title: 'Bài 5. Phép nhân và phép chia số tự nhiên', cat: 'tap-1', path: 'Tập 1 · Ch. I · Ôn nhanh 5 phút (tr. 17–19)', href: 'chuong-01-so-tu-nhien.html?bai=5#ly-thuyet', keywords: 'bai 5 phep nhan phep chia phan phoi chia co du cap so vang' },
      { title: 'Bài 6. Luỹ thừa với số mũ tự nhiên', cat: 'tap-1', path: 'Tập 1 · Ch. I · Ôn nhanh 5 phút (tr. 22–24)', href: 'chuong-01-so-tu-nhien.html?bai=6#ly-thuyet', keywords: 'bai 6 luy thua so mu tu nhien co so binh phuong lap phuong so chinh phuong' },
      { title: 'Bài 7. Thứ tự thực hiện các phép tính', cat: 'tap-1', path: 'Tập 1 · Ch. I · Ôn nhanh 5 phút (tr. 25–26)', href: 'chuong-01-so-tu-nhien.html?bai=7#ly-thuyet', keywords: 'bai 7 thu tu thuc hien phep tinh ngoac tron vuong nhon bieu thuc chua chu' },
      /* Chương II — Trỏ thẳng Không gian Ôn Nhanh 5 Phút từng Bài (v4.1) */
      { title: 'Bài 8. Quan hệ chia hết và tính chất', cat: 'tap-1', path: 'Tập 1 · Ch. II · Ôn nhanh 5 phút (tr. 29–33)', href: 'chuong-02-chia-het.html?bai=8#ly-thuyet', keywords: 'bai 8 quan he chia het tinh chat chia het cua tong uoc boi' },
      { title: 'Bài 9. Dấu hiệu chia hết', cat: 'tap-1', path: 'Tập 1 · Ch. II · Ôn nhanh 5 phút (tr. 34–37)', href: 'chuong-02-chia-het.html?bai=9#ly-thuyet', keywords: 'bai 9 dau hieu chia het cho 2 3 5 9 tong chu so' },
      { title: 'Bài 10. Số nguyên tố', cat: 'tap-1', path: 'Tập 1 · Ch. II · Ôn nhanh 5 phút (tr. 38–42)', href: 'chuong-02-chia-het.html?bai=10#ly-thuyet', keywords: 'bai 10 so nguyen to hop so phan tich thua so nguyen to' },
      { title: 'Bài 11. Ước chung. Ước chung lớn nhất', cat: 'tap-1', path: 'Tập 1 · Ch. II · Ôn nhanh 5 phút (tr. 44–48)', href: 'chuong-02-chia-het.html?bai=11#ly-thuyet', keywords: 'bai 11 uoc chung lon nhat ucln rut gon chia nhom' },
      { title: 'Bài 12. Bội chung. Bội chung nhỏ nhất', cat: 'tap-1', path: 'Tập 1 · Ch. II · Ôn nhanh 5 phút (tr. 49–53)', href: 'chuong-02-chia-het.html?bai=12#ly-thuyet', keywords: 'bai 12 boi chung nho nhat bcnn quy dong xep hang' },
      /* Chương III — Trỏ thẳng Không gian Ôn Nhanh 5 Phút từng Bài (v4.1) */
      { title: 'Bài 13. Tập hợp các số nguyên', cat: 'tap-1', path: 'Tập 1 · Ch. III · Ôn nhanh 5 phút (tr. 57–61)', href: 'chuong-03-so-nguyen.html?bai=13#ly-thuyet', keywords: 'bai 13 tap hop so nguyen z so doi truc so am duong' },
      { title: 'Bài 14. Phép cộng và phép trừ số nguyên', cat: 'tap-1', path: 'Tập 1 · Ch. III · Ôn nhanh 5 phút (tr. 62–66)', href: 'chuong-03-so-nguyen.html?bai=14#ly-thuyet', keywords: 'bai 14 cong tru so nguyen cung dau khac dau so doi' },
      { title: 'Bài 15. Quy tắc dấu ngoặc', cat: 'tap-1', path: 'Tập 1 · Ch. III · Ôn nhanh 5 phút (tr. 67–68)', href: 'chuong-03-so-nguyen.html?bai=15#ly-thuyet', keywords: 'bai 15 quy tac dau ngoac pha ngoac doi dau tru' },
      { title: 'Bài 16. Phép nhân số nguyên', cat: 'tap-1', path: 'Tập 1 · Ch. III · Ôn nhanh 5 phút (tr. 70–72)', href: 'chuong-03-so-nguyen.html?bai=16#ly-thuyet', keywords: 'bai 16 phep nhan so nguyen cung dau khac dau' },
      { title: 'Bài 17. Phép chia hết. Ước và bội số nguyên', cat: 'tap-1', path: 'Tập 1 · Ch. III · Ôn nhanh 5 phút (tr. 73–74)', href: 'chuong-03-so-nguyen.html?bai=17#ly-thuyet', keywords: 'bai 17 phep chia het uoc boi so nguyen am duong' },
      /* Chương IV — Trỏ thẳng Không gian Ôn Nhanh 5 Phút từng Bài (v4.1) */
      { title: 'Bài 18. Tam giác đều. Hình vuông. Lục giác đều', cat: 'tap-1', path: 'Tập 1 · Ch. IV · Ôn nhanh 5 phút (tr. 77–82)', href: 'chuong-04-hinh-phang.html?bai=18#ly-thuyet', keywords: 'bai 18 tam giac deu hinh vuong luc giac deu 60 90 120' },
      { title: 'Bài 19. HCN. Hình thoi. Bình hành. Thang cân', cat: 'tap-1', path: 'Tập 1 · Ch. IV · Ôn nhanh 5 phút (tr. 83–89)', href: 'chuong-04-hinh-phang.html?bai=19#ly-thuyet', keywords: 'bai 19 hinh chu nhat hinh thoi hinh binh hanh thang can' },
      { title: 'Bài 20. Chu vi và diện tích một số tứ giác', cat: 'tap-1', path: 'Tập 1 · Ch. IV · Ôn nhanh 5 phút (tr. 90–94)', href: 'chuong-04-hinh-phang.html?bai=20#ly-thuyet', keywords: 'bai 20 chu vi dien tich tu giac hinh thoi hinh thang' },
      /* Chương V — Trỏ thẳng Không gian Ôn Nhanh 5 Phút từng Bài (v4.1) */
      { title: 'Bài 21. Hình có trục đối xứng', cat: 'tap-1', path: 'Tập 1 · Ch. V · Ôn nhanh 5 phút (tr. 98–102)', href: 'chuong-05-doi-xung.html?bai=21#ly-thuyet', keywords: 'bai 21 hinh co truc doi xung gap doi trung khit' },
      { title: 'Bài 22. Hình có tâm đối xứng', cat: 'tap-1', path: 'Tập 1 · Ch. V · Ôn nhanh 5 phút (tr. 103–107)', href: 'chuong-05-doi-xung.html?bai=22#ly-thuyet', keywords: 'bai 22 hinh co tam doi xung quay 180 do tam o' },
      /* Chương VI — Trỏ thẳng Không gian Ôn Nhanh 5 Phút từng Bài (v4.1) */
      { title: 'Bài 23. Mở rộng khái niệm phân số. Phân số bằng nhau', cat: 'tap-2', path: 'Tập 2 · Ch. VI · Ôn nhanh 5 phút (tr. 4–8)', href: 'chuong-06-phan-so.html?bai=23#ly-thuyet', keywords: 'bai 23 mo rong phan so phan so bang nhau tich cheo' },
      { title: 'Bài 24. So sánh phân số. Hỗn số dương', cat: 'tap-2', path: 'Tập 2 · Ch. VI · Ôn nhanh 5 phút (tr. 9–12)', href: 'chuong-06-phan-so.html?bai=24#ly-thuyet', keywords: 'bai 24 so sanh phan so hon so duong mau duong' },
      { title: 'Bài 25. Phép cộng và phép trừ phân số', cat: 'tap-2', path: 'Tập 2 · Ch. VI · Ôn nhanh 5 phút (tr. 15–18)', href: 'chuong-06-phan-so.html?bai=25#ly-thuyet', keywords: 'bai 25 cong tru phan so quy dong so doi' },
      { title: 'Bài 26. Phép nhân và phép chia phân số', cat: 'tap-2', path: 'Tập 2 · Ch. VI · Ôn nhanh 5 phút (tr. 19–21)', href: 'chuong-06-phan-so.html?bai=26#ly-thuyet', keywords: 'bai 26 nhan chia phan so nghich dao' },
      { title: 'Bài 27. Hai bài toán về phân số', cat: 'tap-2', path: 'Tập 2 · Ch. VI · Ôn nhanh 5 phút (tr. 22–24)', href: 'chuong-06-phan-so.html?bai=27#ly-thuyet', keywords: 'bai 27 hai bai toan ve phan so tim gia tri' },
      /* Chương VII — Trỏ thẳng Không gian Ôn Nhanh 5 Phút từng Bài (v4.1) */
      { title: 'Bài 28. Số thập phân', cat: 'tap-2', path: 'Tập 2 · Ch. VII · Ôn nhanh 5 phút (tr. 28–30)', href: 'chuong-07-so-thap-phan.html?bai=28#ly-thuyet', keywords: 'bai 28 so thap phan am duong phan so thap phan' },
      { title: 'Bài 29. Tính toán với số thập phân', cat: 'tap-2', path: 'Tập 2 · Ch. VII · Ôn nhanh 5 phút (tr. 31–34)', href: 'chuong-07-so-thap-phan.html?bai=29#ly-thuyet', keywords: 'bai 29 tinh toan so thap phan cong tru nhan chia' },
      { title: 'Bài 30. Làm tròn và ước lượng', cat: 'tap-2', path: 'Tập 2 · Ch. VII · Ôn nhanh 5 phút (tr. 35–37)', href: 'chuong-07-so-thap-phan.html?bai=30#ly-thuyet', keywords: 'bai 30 lam tron uoc luong hang phan muoi' },
      { title: 'Bài 31. Tỉ số và tỉ số phần trăm', cat: 'tap-2', path: 'Tập 2 · Ch. VII · Ôn nhanh 5 phút (tr. 38–40)', href: 'chuong-07-so-thap-phan.html?bai=31#ly-thuyet', keywords: 'bai 31 ti so ti so phan tram giam gia lai suat' },
      /* Chương VIII — Trỏ thẳng Không gian Ôn Nhanh 5 Phút từng Bài (v4.1) */
      { title: 'Bài 32. Điểm và đường thẳng', cat: 'tap-2', path: 'Tập 2 · Ch. VIII · Ôn nhanh 5 phút (tr. 43–47)', href: 'chuong-08-hinh-co-ban.html?bai=32#ly-thuyet', keywords: 'bai 32 diem duong thang thang hang cat nhau song song' },
      { title: 'Bài 33. Điểm nằm giữa hai điểm. Tia', cat: 'tap-2', path: 'Tập 2 · Ch. VIII · Ôn nhanh 5 phút (tr. 48–50)', href: 'chuong-08-hinh-co-ban.html?bai=33#ly-thuyet', keywords: 'bai 33 diem nam giua tia doi nhau trung nhau' },
      { title: 'Bài 34. Đoạn thẳng. Độ dài đoạn thẳng', cat: 'tap-2', path: 'Tập 2 · Ch. VIII · Ôn nhanh 5 phút (tr. 51–54)', href: 'chuong-08-hinh-co-ban.html?bai=34#ly-thuyet', keywords: 'bai 34 doan thang do dai am mb ab' },
      { title: 'Bài 35. Trung điểm của đoạn thẳng', cat: 'tap-2', path: 'Tập 2 · Ch. VIII · Ôn nhanh 5 phút (tr. 55–56)', href: 'chuong-08-hinh-co-ban.html?bai=35#ly-thuyet', keywords: 'bai 35 trung diem doan thang nam giua cach deu' },
      { title: 'Bài 36. Góc', cat: 'tap-2', path: 'Tập 2 · Ch. VIII · Ôn nhanh 5 phút (tr. 58–60)', href: 'chuong-08-hinh-co-ban.html?bai=36#ly-thuyet', keywords: 'bai 36 goc dinh hai canh diem nam trong goc' },
      { title: 'Bài 37. Số đo góc', cat: 'tap-2', path: 'Tập 2 · Ch. VIII · Ôn nhanh 5 phút (tr. 61–64)', href: 'chuong-08-hinh-co-ban.html?bai=37#ly-thuyet', keywords: 'bai 37 so do goc thuoc do goc nhon vuong tu bet' },
      /* Chương IX — Trỏ thẳng Không gian Ôn Nhanh 5 Phút từng Bài (v4.1) */
      { title: 'Bài 38. Dữ liệu và thu thập dữ liệu', cat: 'tap-2', path: 'Tập 2 · Ch. IX · Ôn nhanh 5 phút (tr. 68–72)', href: 'chuong-09-xac-suat.html?bai=38#ly-thuyet', keywords: 'bai 38 du lieu thu thap so lieu hop li' },
      { title: 'Bài 39. Bảng thống kê và biểu đồ tranh', cat: 'tap-2', path: 'Tập 2 · Ch. IX · Ôn nhanh 5 phút (tr. 73–76)', href: 'chuong-09-xac-suat.html?bai=39#ly-thuyet', keywords: 'bai 39 bang thong ke bieu do tranh' },
      { title: 'Bài 40. Biểu đồ cột', cat: 'tap-2', path: 'Tập 2 · Ch. IX · Ôn nhanh 5 phút (tr. 77–81)', href: 'chuong-09-xac-suat.html?bai=40#ly-thuyet', keywords: 'bai 40 bieu do cot truc ngang truc doc' },
      { title: 'Bài 41. Biểu đồ cột kép', cat: 'tap-2', path: 'Tập 2 · Ch. IX · Ôn nhanh 5 phút (tr. 82–86)', href: 'chuong-09-xac-suat.html?bai=41#ly-thuyet', keywords: 'bai 41 bieu do cot kep so sanh hai nhom' },
      { title: 'Bài 42. Kết quả có thể và sự kiện', cat: 'tap-2', path: 'Tập 2 · Ch. IX · Ôn nhanh 5 phút (tr. 89–93)', href: 'chuong-09-xac-suat.html?bai=42#ly-thuyet', keywords: 'bai 42 ket qua co the su kien chac chan khong the' },
      { title: 'Bài 43. Xác suất thực nghiệm', cat: 'tap-2', path: 'Tập 2 · Ch. IX · Ôn nhanh 5 phút (tr. 94–96)', href: 'chuong-09-xac-suat.html?bai=43#ly-thuyet', keywords: 'bai 43 xac suat thuc nghiem tung dong xu xuc xac k chia n' },
      /* 9 Chuyên đề Nâng cao 9–10đ (Chưng cất NSHM) trỏ thẳng #nang-cao của từng Chương */
      { title: 'CĐ1. Luỹ thừa, Chữ số tận cùng & Tổng dãy (Nâng cao)', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Ch. I (5 chiêu)', href: 'chuong-01-so-tu-nhien.html#nang-cao', keywords: 'nang cao luy thua chu so tan cung so chinh phuong tong day nshm' },
      { title: 'CĐ2. ƯCLN, BCNN ngược & SNT cùng nhau (Nâng cao)', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Ch. II (5 chiêu)', href: 'chuong-02-chia-het.html#nang-cao', keywords: 'nang cao ucln bcnn nguoc nguyen to cung nhau chia co du nshm' },
      { title: 'CĐ3. Chia hết trong ℤ & Nghiệm nguyên tích (Nâng cao)', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Ch. III (4 chiêu)', href: 'chuong-03-so-nguyen.html#nang-cao', keywords: 'nang cao chia het so nguyen nghiem nguyen tich dan dau nshm' },
      { title: 'CĐ4. Cắt ghép hình phẳng, Lối đi & Lát gạch (Nâng cao)', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Ch. IV (4 chiêu)', href: 'chuong-04-hinh-phang.html#nang-cao', keywords: 'nang cao cat ghep hinh phang lat gach dien tich loi di nshm' },
      { title: 'CĐ5. Đối xứng trục & tâm trên lưới ô vuông (Nâng cao)', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Ch. V (3 chiêu)', href: 'chuong-05-doi-xung.html#nang-cao', keywords: 'nang cao doi xung truc tam luoi o vuong canh dieu nshm' },
      { title: 'CĐ6. Tổng phân số khử liên tiếp & 1/k² (Nâng cao)', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Ch. VI (5 chiêu)', href: 'chuong-06-phan-so.html#nang-cao', keywords: 'nang cao tong phan so khu lien tiep bat dang thuc phan bu nshm' },
      { title: 'CĐ7. Tăng giảm % kép & Tỉ lệ nước – chất khô (Nâng cao)', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Ch. VII (4 chiêu)', href: 'chuong-07-so-thap-phan.html#nang-cao', keywords: 'nang cao phan tram tang giam lien tiep dua hau lai suat nshm' },
      { title: 'CĐ8. Đếm đường thẳng n(n−1)/2, Trung điểm & Đồng hồ (Nâng cao)', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Ch. VIII (5 chiêu)', href: 'chuong-08-hinh-co-ban.html#nang-cao', keywords: 'nang cao dem duong thang giao diem trung diem goc dong ho nshm' },
      { title: 'CĐ9. Biểu đồ cột kép & Xác suất 2 xúc xắc (Nâng cao)', cat: 'nang-cao', path: '🚀 Nâng cao 9–10đ · Ch. IX (4 chiêu)', href: 'chuong-09-xac-suat.html#nang-cao', keywords: 'nang cao bieu do cot kep xac suat hai xuc xac so do cay nshm' }
    ],

    crossLinks: {
      'toan-tong-quan-on-thi.html': { href: 'index.html', label: 'Về Bản đồ 9 Chương Toán 6 (45 ⭐)' },
      'chuong-01-so-tu-nhien.html': { href: 'toan-tong-quan-on-thi.html#tab-exam', label: 'Vào Đấu trường Ôn thi 10 điểm' },
      'chuong-02-chia-het.html': { href: 'toan-tong-quan-on-thi.html#tab-exam', label: 'Vào Đấu trường Ôn thi 10 điểm' },
      'chuong-03-so-nguyen.html': { href: 'toan-tong-quan-on-thi.html#tab-exam', label: 'Vào Đấu trường Ôn thi 10 điểm' },
      'chuong-04-hinh-phang.html': { href: 'toan-tong-quan-on-thi.html#tab-exam', label: 'Vào Đấu trường Ôn thi 10 điểm' },
      'chuong-05-doi-xung.html': { href: 'toan-tong-quan-on-thi.html#tab-exam', label: 'Vào Đấu trường Ôn thi 10 điểm' },
      'chuong-06-phan-so.html': { href: 'toan-tong-quan-on-thi.html#tab-exam', label: 'Vào Đấu trường Ôn thi 10 điểm' },
      'chuong-07-so-thap-phan.html': { href: 'toan-tong-quan-on-thi.html#tab-exam', label: 'Vào Đấu trường Ôn thi 10 điểm' },
      'chuong-08-hinh-co-ban.html': { href: 'toan-tong-quan-on-thi.html#tab-exam', label: 'Vào Đấu trường Ôn thi 10 điểm' },
      'chuong-09-xac-suat.html': { href: 'toan-tong-quan-on-thi.html#tab-exam', label: 'Vào Đấu trường Ôn thi 10 điểm' }
    },

    autoCollapsePages: [],
    legacyHashMap: legacyMap
  };
})();
