/**
 * assets/atlas-data.js — Cấu Hình Cây Tri Thức & Chỉ Mục Bài Học SGK (Toán học 6 · 6A03)
 * Chuẩn Atlas v3.3.2 Data-Driven (tương tự sidebars.js của Meta Docusaurus):
 * Tách sạch dữ liệu riêng của môn Toán 6 khỏi động cơ dùng chung assets/atlas-nav.js.
 */
window.SUBJECT_ATLAS_CONFIG = {
  subjectTitle: 'Toán học 6',
  subjectShort: 'Toán 6',
  subjectClass: 'Lớp 6A03',
  currentSlug: 'toan-hoc-6',
  storagePrefix: 'toan6',
  homeLabel: '🏠 Bản đồ tổng Toán học 6',
  sectionLabel: 'Cây Tri Thức Toán học 6',
  searchPlaceholder: 'Tìm chương, bài, công thức...',
  searchModalPlaceholder: 'Gõ số bài (VD: Bài 11), ƯCLN, phân số, góc, trung điểm...',
  searchFootHint: 'Cây Tri Thức & 43 Bài SGK + 8 Chuyên đề Nâng cao Toán 6',
  searchFilters: [
    { key: 'all', label: 'Tất cả' },
    { key: 'on-thi', label: '🏆 Ôn thi 10 điểm' },
    { key: 'so-hoc', label: '🔢 Số học & Đại số' },
    { key: 'hinh-hoc', label: '📐 Hình học & XS' },
    { key: 'interactive', label: '🧪 Mô phỏng & Quiz' }
  ],
  branchShortTitles: {
    'on-thi': '🏆 Ôn thi 10 điểm',
    'so-hoc': '🔢 Số học & Đại số',
    'hinh-hoc': '📐 Hình học & XS'
  },
  flattenPagerFiles: ['toan-tong-quan-on-thi.html'],

  /* Cây Tri Thức 4 Tầng (section: 'core' mở sẵn trên index.html; 'subjects' thu gọn mặc định) */
  atlas: [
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
          title: '🗺️ Mind Map & 4 Nguyên lý gốc',
          href: 'toan-tong-quan-on-thi.html#tab-mindmap',
          kind: 'hub',
          keywords: 'mind map so do tu duy nguyen ly goc tong quan 9 chuong toan 6 cap bac'
        },
        {
          key: 'tq-blitz',
          trackKey: 'toan6-tab-blitz',
          title: '⚡ Đấu Phản xạ 60s (Combo Streak)',
          href: 'toan-tong-quan-on-thi.html#tab-blitz',
          kind: 'quiz',
          keywords: 'dau phan xa 60s combo streak tinh nham dau ngoac chia het sieu toc'
        },
        {
          key: 'tq-sim',
          trackKey: 'toan6-tab-sim',
          title: '🧪 5 Phòng Lab SVG Toán học',
          href: 'toan-tong-quan-on-thi.html#tab-sim',
          kind: 'lab',
          keywords: 'mo phong svg truc so nguyen thua so nguyen to ucln bcnn phan so thuoc do goc doi xung'
        },
        {
          key: 'tq-traps',
          trackKey: 'toan6-tab-traps',
          title: '⚠️ 6 Bẫy, Bảng Che Ô & 16 Flashcard',
          href: 'toan-tong-quan-on-thi.html#tab-traps',
          kind: 'guide',
          keywords: 'bay mat diem flashcard cong thuc che o tu kiem tra active recall dau hieu chia het'
        },
        {
          key: 'tq-essay',
          trackKey: 'toan6-tab-essay',
          title: '✍️ 9 Tự luận (Từng bước & Flashcard)',
          href: 'toan-tong-quan-on-thi.html#tab-essay',
          kind: 'guide',
          keywords: 'tu luan step by step flashcard dang bai nang cao diem 9 10 khu lien tiep dem duong thang'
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
      key: 'so-hoc',
      section: 'subjects',
      title: 'Số học & Đại số',
      icon: '🔢',
      accent: 'var(--sub-sohoc)',
      items: [
        {
          key: 'sh-tap1',
          title: 'Tập 1 · Số tự nhiên & Số nguyên',
          href: 'index.html#ch1',
          keywords: 'so hoc tap 1 so tu nhien chia het so nguyen',
          children: [
            {
              key: 'sh-ch1',
              trackKey: 'toan6-ch1',
              title: 'Ch. I · Tập hợp số tự nhiên ℕ (Bài 1–7)',
              href: 'index.html#ch1',
              keywords: 'chuong 1 tap hop so tu nhien ghi so la ma luy thua thu tu phep tinh'
            },
            {
              key: 'sh-ch2',
              trackKey: 'toan6-ch2',
              title: 'Ch. II · Tính chia hết & ƯCLN–BCNN (Bài 8–12)',
              href: 'index.html#ch2',
              keywords: 'chuong 2 chia het dau hieu 2 3 5 9 so nguyen to phan tich thua so ucln bcnn'
            },
            {
              key: 'sh-ch3',
              trackKey: 'toan6-ch3',
              title: 'Ch. III · Số nguyên ℤ (Bài 13–17)',
              href: 'index.html#ch3',
              keywords: 'chuong 3 so nguyen am duong truc so quy tac dau ngoac uoc boi so nguyen'
            }
          ]
        },
        {
          key: 'sh-tap2',
          title: 'Tập 2 · Phân số & Số thập phân',
          href: 'index.html#ch6',
          keywords: 'so hoc tap 2 phan so so thap phan ti so phan tram',
          children: [
            {
              key: 'sh-ch6',
              trackKey: 'toan6-ch6',
              title: 'Ch. VI · Phân số (Bài 23–27)',
              href: 'index.html#ch6',
              keywords: 'chuong 6 phan so bang nhau quy dong hon so hai bai toan ve phan so'
            },
            {
              key: 'sh-ch7',
              trackKey: 'toan6-ch7',
              title: 'Ch. VII · Số thập phân & Tỉ số % (Bài 28–31)',
              href: 'index.html#ch7',
              keywords: 'chuong 7 so thap phan lam tron uoc luong ti so phan tram giam gia lai suat'
            }
          ]
        },
        {
          key: 'sh-nc',
          trackKey: 'toan6-nangcao',
          title: '🚀 8 Chuyên đề Nâng cao (9–10đ)',
          href: 'index.html#khu-vuc-nang-cao',
          keywords: 'chuyen de nang cao ngoi sao hoang mai diem 9 10 khu lien tiep nghiem nguyen'
        }
      ]
    },
    {
      key: 'hinh-hoc',
      section: 'subjects',
      title: 'Hình học & Thống kê–Xác suất',
      icon: '📐',
      accent: 'var(--sub-hinhhoc)',
      items: [
        {
          key: 'hh-trucquan',
          title: 'Hình học trực quan (Tập 1)',
          href: 'index.html#ch4',
          keywords: 'hinh hoc truc quan hinh phang doi xung',
          children: [
            {
              key: 'hh-ch4',
              trackKey: 'toan6-ch4',
              title: 'Ch. IV · Hình phẳng thực tiễn (Bài 18–20)',
              href: 'index.html#ch4',
              keywords: 'chuong 4 tam giac deu hinh vuong luc giac hinh chu nhat hinh thoi binh hanh thang can dien tich chu vi'
            },
            {
              key: 'hh-ch5',
              trackKey: 'toan6-ch5',
              title: 'Ch. V · Tính đối xứng (Bài 21–22)',
              href: 'index.html#ch5',
              keywords: 'chuong 5 tinh doi xung truc doi xung tam doi xung quay 180 do'
            }
          ]
        },
        {
          key: 'hh-coban-xs',
          title: 'Hình cơ bản & Xác suất (Tập 2)',
          href: 'index.html#ch8',
          keywords: 'hinh hoc co ban diem duong thang tia doan thang trung diem goc xac suat bieu do',
          children: [
            {
              key: 'hh-ch8',
              trackKey: 'toan6-ch8',
              title: 'Ch. VIII · Hình học cơ bản (Bài 32–37)',
              href: 'index.html#ch8',
              keywords: 'chuong 8 diem duong thang tia doan thang trung diem goc so do goc nhon vuong tu bet'
            },
            {
              key: 'hh-ch9',
              trackKey: 'toan6-ch9',
              title: 'Ch. IX · Dữ liệu & Xác suất (Bài 38–43)',
              href: 'index.html#ch9',
              keywords: 'chuong 9 du lieu bang thong ke bieu do tranh bieu do cot cot kep xac suat thuc nghiem'
            }
          ]
        }
      ]
    }
  ],

  /* Chỉ mục sâu đủ 43 Bài học SGK Toán 6 (Tập 1 & Tập 2) + 8 Chuyên đề Nâng cao NSHM */
  lessonsIndex: [
    /* Chương I */
    { title: 'Bài 1. Tập hợp', cat: 'so-hoc', path: 'Số học · Ch. I (SGK Tập 1 tr. 5–8)', href: 'index.html#ch1', keywords: 'bai 1 tap hop phan tu thuoc khong thuoc liet ke tinh chat' },
    { title: 'Bài 2. Cách ghi số tự nhiên', cat: 'so-hoc', path: 'Số học · Ch. I (SGK Tập 1 tr. 9–12)', href: 'index.html#ch1', keywords: 'bai 2 cach ghi so tu nhien he thap phan so la ma' },
    { title: 'Bài 3. Thứ tự trong tập hợp các số tự nhiên', cat: 'so-hoc', path: 'Số học · Ch. I (SGK Tập 1 tr. 13–14)', href: 'index.html#ch1', keywords: 'bai 3 thu tu so tu nhien tia so so sanh' },
    { title: 'Bài 4. Phép cộng và phép trừ số tự nhiên', cat: 'so-hoc', path: 'Số học · Ch. I (SGK Tập 1 tr. 15–16)', href: 'index.html#ch1', keywords: 'bai 4 phep cong phep tru giao hoan ket hop tinh nham' },
    { title: 'Bài 5. Phép nhân và phép chia số tự nhiên', cat: 'so-hoc', path: 'Số học · Ch. I (SGK Tập 1 tr. 17–19)', href: 'index.html#ch1', keywords: 'bai 5 phep nhan phep chia phan phoi chia co du' },
    { title: 'Bài 6. Luỹ thừa với số mũ tự nhiên', cat: 'so-hoc', path: 'Số học · Ch. I (SGK Tập 1 tr. 22–24)', href: 'toan-tong-quan-on-thi.html#tab-traps', keywords: 'bai 6 luy thua so mu tu nhien co so binh phuong lap phuong' },
    { title: 'Bài 7. Thứ tự thực hiện các phép tính', cat: 'so-hoc', path: 'Số học · Ch. I (SGK Tập 1 tr. 25–26)', href: 'toan-tong-quan-on-thi.html#tab-mindmap', keywords: 'bai 7 thu tu thuc hien phep tinh ngoac tron vuong nhon' },
    /* Chương II */
    { title: 'Bài 8. Quan hệ chia hết và tính chất', cat: 'so-hoc', path: 'Số học · Ch. II (SGK Tập 1 tr. 29–33)', href: 'index.html#ch2', keywords: 'bai 8 quan he chia het tinh chat chia het cua mot tong uoc boi' },
    { title: 'Bài 9. Dấu hiệu chia hết', cat: 'so-hoc', path: 'Số học · Ch. II (SGK Tập 1 tr. 34–37)', href: 'toan-tong-quan-on-thi.html#tab-traps', keywords: 'bai 9 dau hieu chia het cho 2 3 5 9 tong chu so tan cung' },
    { title: 'Bài 10. Số nguyên tố', cat: 'so-hoc', path: 'Số học · Ch. II (SGK Tập 1 tr. 38–42)', href: 'toan-tong-quan-on-thi.html#tab-sim', keywords: 'bai 10 so nguyen to hop so phan tich thua so nguyen to' },
    { title: 'Bài 11. Ước chung. Ước chung lớn nhất', cat: 'so-hoc', path: 'Số học · Ch. II (SGK Tập 1 tr. 44–48)', href: 'toan-tong-quan-on-thi.html#tab-sim', keywords: 'bai 11 uoc chung lon nhat ucln rut gon phan so toi gian chia nhom' },
    { title: 'Bài 12. Bội chung. Bội chung nhỏ nhất', cat: 'so-hoc', path: 'Số học · Ch. II (SGK Tập 1 tr. 49–53)', href: 'toan-tong-quan-on-thi.html#tab-sim', keywords: 'bai 12 boi chung nho nhat bcnn quy dong mau so xep hang chu ki' },
    /* Chương III */
    { title: 'Bài 13. Tập hợp các số nguyên', cat: 'so-hoc', path: 'Số học · Ch. III (SGK Tập 1 tr. 57–61)', href: 'toan-tong-quan-on-thi.html#tab-sim', keywords: 'bai 13 tap hop so nguyen z so doi truc so am duong' },
    { title: 'Bài 14. Phép cộng và phép trừ số nguyên', cat: 'so-hoc', path: 'Số học · Ch. III (SGK Tập 1 tr. 62–66)', href: 'toan-tong-quan-on-thi.html#tab-sim', keywords: 'bai 14 cong tru so nguyen cung dau khac dau so doi' },
    { title: 'Bài 15. Quy tắc dấu ngoặc', cat: 'so-hoc', path: 'Số học · Ch. III (SGK Tập 1 tr. 67–68)', href: 'toan-tong-quan-on-thi.html#tab-traps', keywords: 'bai 15 quy tac dau ngoac pha ngoac doi dau tru' },
    { title: 'Bài 16. Phép nhân số nguyên', cat: 'so-hoc', path: 'Số học · Ch. III (SGK Tập 1 tr. 70–72)', href: 'toan-tong-quan-on-thi.html#tab-blitz', keywords: 'bai 16 phep nhan so nguyen cung dau duong khac dau am' },
    { title: 'Bài 17. Phép chia hết. Ước và bội của một số nguyên', cat: 'so-hoc', path: 'Số học · Ch. III (SGK Tập 1 tr. 73–74)', href: 'toan-tong-quan-on-thi.html#tab-essay', keywords: 'bai 17 phep chia het uoc boi so nguyen am duong' },
    /* Chương IV */
    { title: 'Bài 18. Hình tam giác đều. Hình vuông. Hình lục giác đều', cat: 'hinh-hoc', path: 'Hình học · Ch. IV (SGK Tập 1 tr. 77–82)', href: 'index.html#ch4', keywords: 'bai 18 tam giac deu hinh vuong luc giac deu 60 90 120 do' },
    { title: 'Bài 19. Hình chữ nhật. Hình thoi. Hình bình hành. Hình thang cân', cat: 'hinh-hoc', path: 'Hình học · Ch. IV (SGK Tập 1 tr. 83–89)', href: 'index.html#ch4', keywords: 'bai 19 hinh chu nhat hinh thoi hinh binh hanh hinh thang can duong cheo' },
    { title: 'Bài 20. Chu vi và diện tích của một số tứ giác đã học', cat: 'hinh-hoc', path: 'Hình học · Ch. IV (SGK Tập 1 tr. 90–94)', href: 'toan-tong-quan-on-thi.html#tab-traps', keywords: 'bai 20 chu vi dien tich tu giac hinh thoi hinh thang hinh binh hanh' },
    /* Chương V */
    { title: 'Bài 21. Hình có trục đối xứng', cat: 'hinh-hoc', path: 'Hình học · Ch. V (SGK Tập 1 tr. 98–102)', href: 'toan-tong-quan-on-thi.html#tab-sim', keywords: 'bai 21 hinh co truc doi xung gap doi trung khit' },
    { title: 'Bài 22. Hình có tâm đối xứng', cat: 'hinh-hoc', path: 'Hình học · Ch. V (SGK Tập 1 tr. 103–107)', href: 'toan-tong-quan-on-thi.html#tab-sim', keywords: 'bai 22 hinh co tam doi xung quay 180 do tam o' },
    /* Chương VI */
    { title: 'Bài 23. Mở rộng khái niệm phân số. Phân số bằng nhau', cat: 'so-hoc', path: 'Số học · Ch. VI (SGK Tập 2 tr. 4–8)', href: 'toan-tong-quan-on-thi.html#tab-sim', keywords: 'bai 23 mo rong phan so phan so bang nhau tich cheo' },
    { title: 'Bài 24. So sánh phân số. Hỗn số dương', cat: 'so-hoc', path: 'Số học · Ch. VI (SGK Tập 2 tr. 9–12)', href: 'toan-tong-quan-on-thi.html#tab-sim', keywords: 'bai 24 so sanh phan so hon so duong mau duong quy dong' },
    { title: 'Bài 25. Phép cộng và phép trừ phân số', cat: 'so-hoc', path: 'Số học · Ch. VI (SGK Tập 2 tr. 15–18)', href: 'toan-tong-quan-on-thi.html#tab-sim', keywords: 'bai 25 cong tru phan so quy dong so doi' },
    { title: 'Bài 26. Phép nhân và phép chia phân số', cat: 'so-hoc', path: 'Số học · Ch. VI (SGK Tập 2 tr. 19–21)', href: 'index.html#ch6', keywords: 'bai 26 nhan chia phan so nghich dao' },
    { title: 'Bài 27. Hai bài toán về phân số', cat: 'so-hoc', path: 'Số học · Ch. VI (SGK Tập 2 tr. 22–24)', href: 'toan-tong-quan-on-thi.html#tab-essay', keywords: 'bai 27 hai bai toan ve phan so tim gia tri phan so tim mot so' },
    /* Chương VII */
    { title: 'Bài 28. Số thập phân', cat: 'so-hoc', path: 'Số học · Ch. VII (SGK Tập 2 tr. 28–30)', href: 'index.html#ch7', keywords: 'bai 28 so thap phan am duong phan so thap phan' },
    { title: 'Bài 29. Tính toán với số thập phân', cat: 'so-hoc', path: 'Số học · Ch. VII (SGK Tập 2 tr. 31–34)', href: 'index.html#ch7', keywords: 'bai 29 tinh toan so thap phan cong tru nhan chia' },
    { title: 'Bài 30. Làm tròn và ước lượng', cat: 'so-hoc', path: 'Số học · Ch. VII (SGK Tập 2 tr. 35–37)', href: 'toan-tong-quan-on-thi.html#tab-traps', keywords: 'bai 30 lam tron uoc luong hang phan muoi hang tram' },
    { title: 'Bài 31. Một số bài toán về tỉ số và tỉ số phần trăm', cat: 'so-hoc', path: 'Số học · Ch. VII (SGK Tập 2 tr. 38–40)', href: 'index.html#ch7', keywords: 'bai 31 ti so ti so phan tram giam gia lai suat' },
    /* Chương VIII */
    { title: 'Bài 32. Điểm và đường thẳng', cat: 'hinh-hoc', path: 'Hình học · Ch. VIII (SGK Tập 2 tr. 43–47)', href: 'index.html#ch8', keywords: 'bai 32 diem duong thang thang hang cat nhau song song' },
    { title: 'Bài 33. Điểm nằm giữa hai điểm. Tia', cat: 'hinh-hoc', path: 'Hình học · Ch. VIII (SGK Tập 2 tr. 48–50)', href: 'index.html#ch8', keywords: 'bai 33 diem nam giua tia doi nhau trung nhau' },
    { title: 'Bài 34. Đoạn thẳng. Độ dài đoạn thẳng', cat: 'hinh-hoc', path: 'Hình học · Ch. VIII (SGK Tập 2 tr. 51–54)', href: 'index.html#ch8', keywords: 'bai 34 doan thang do dai am mb ab' },
    { title: 'Bài 35. Trung điểm của đoạn thẳng', cat: 'hinh-hoc', path: 'Hình học · Ch. VIII (SGK Tập 2 tr. 55–56)', href: 'toan-tong-quan-on-thi.html#tab-essay', keywords: 'bai 35 trung diem doan thang nam giua cach deu' },
    { title: 'Bài 36. Góc', cat: 'hinh-hoc', path: 'Hình học · Ch. VIII (SGK Tập 2 tr. 58–60)', href: 'toan-tong-quan-on-thi.html#tab-sim', keywords: 'bai 36 goc dinh hai canh diem nam trong goc' },
    { title: 'Bài 37. Số đo góc', cat: 'hinh-hoc', path: 'Hình học · Ch. VIII (SGK Tập 2 tr. 61–64)', href: 'toan-tong-quan-on-thi.html#tab-sim', keywords: 'bai 37 so do goc thuoc do goc nhon vuong tu bet 90 180' },
    /* Chương IX */
    { title: 'Bài 38. Dữ liệu và thu thập dữ liệu', cat: 'hinh-hoc', path: 'Thống kê–XS · Ch. IX (SGK Tập 2 tr. 68–72)', href: 'index.html#ch9', keywords: 'bai 38 du lieu thu thap so lieu hop li' },
    { title: 'Bài 39. Bảng thống kê và biểu đồ tranh', cat: 'hinh-hoc', path: 'Thống kê–XS · Ch. IX (SGK Tập 2 tr. 73–76)', href: 'index.html#ch9', keywords: 'bai 39 bang thong ke bieu do tranh quy uoc' },
    { title: 'Bài 40. Biểu đồ cột', cat: 'hinh-hoc', path: 'Thống kê–XS · Ch. IX (SGK Tập 2 tr. 77–81)', href: 'index.html#ch9', keywords: 'bai 40 bieu do cot truc ngang truc doc' },
    { title: 'Bài 41. Biểu đồ cột kép', cat: 'hinh-hoc', path: 'Thống kê–XS · Ch. IX (SGK Tập 2 tr. 82–86)', href: 'index.html#ch9', keywords: 'bai 41 bieu do cot kep so sanh hai nhom' },
    { title: 'Bài 42. Kết quả có thể và sự kiện trong trò chơi, thí nghiệm', cat: 'hinh-hoc', path: 'Thống kê–XS · Ch. IX (SGK Tập 2 tr. 89–93)', href: 'index.html#ch9', keywords: 'bai 42 ket qua co the su kien chac chan khong the' },
    { title: 'Bài 43. Xác suất thực nghiệm', cat: 'hinh-hoc', path: 'Thống kê–XS · Ch. IX (SGK Tập 2 tr. 94–96)', href: 'toan-tong-quan-on-thi.html#tab-exam', keywords: 'bai 43 xac suat thuc nghiem tung dong xu xuc xac k chia n' },
    /* 8 Chuyên đề Nâng cao NSHM */
    { title: 'CĐ1. Luỹ thừa, Chữ số tận cùng & Số chính phương', cat: 'on-thi', path: 'Nâng cao 9–10đ · Ch. I (NSHM)', href: 'toan-tong-quan-on-thi.html#tab-essay', keywords: 'nang cao luy thua chu so tan cung so chinh phuong mod 10' },
    { title: 'CĐ2. ƯCLN, BCNN ngược & Hai số nguyên tố cùng nhau', cat: 'on-thi', path: 'Nâng cao 9–10đ · Ch. II (NSHM)', href: 'toan-tong-quan-on-thi.html#tab-essay', keywords: 'nang cao ucln bcnn nguoc nguyen to cung nhau 9n+24 3n+4' },
    { title: 'CĐ3. Chia hết trong ℤ & Phương trình nghiệm nguyên tích', cat: 'on-thi', path: 'Nâng cao 9–10đ · Ch. III (NSHM)', href: 'toan-tong-quan-on-thi.html#tab-essay', keywords: 'nang cao chia het so nguyen phuong trinh nghiem nguyen tich' },
    { title: 'CĐ4. Cắt ghép hình phẳng, Lát gạch & Tỉ lệ diện tích', cat: 'on-thi', path: 'Nâng cao 9–10đ · Ch. IV–V (NSHM)', href: 'index.html#khu-vuc-nang-cao', keywords: 'nang cao cat ghep hinh phang lat gach dien tich loi di' },
    { title: 'CĐ5. Tổng phân số khử liên tiếp & Bất đẳng thức 1/k²', cat: 'on-thi', path: 'Nâng cao 9–10đ · Ch. VI (NSHM)', href: 'toan-tong-quan-on-thi.html#tab-essay', keywords: 'nang cao tong phan so khu lien tiep bat dang thuc binh phuong' },
    { title: 'CĐ6. Hai bài toán phân số ngược & Phần trăm nhiều bước', cat: 'on-thi', path: 'Nâng cao 9–10đ · Ch. VI–VII (NSHM)', href: 'toan-tong-quan-on-thi.html#tab-essay', keywords: 'nang cao phan so nguoc tam vai phan tram nhieu buoc' },
    { title: 'CĐ7. Đếm đường thẳng / giao điểm n(n−1)/2 & Trung điểm', cat: 'on-thi', path: 'Nâng cao 9–10đ · Ch. VIII (NSHM)', href: 'toan-tong-quan-on-thi.html#tab-essay', keywords: 'nang cao dem duong thang giao diem trung diem thang hang' },
    { title: 'CĐ8. Phân tích biểu đồ cột kép & Xác suất thực nghiệm', cat: 'on-thi', path: 'Nâng cao 9–10đ · Ch. IX (NSHM)', href: 'index.html#khu-vuc-nang-cao', keywords: 'nang cao bieu do cot kep xac suat thuc nghiem' }
  ],

  /* Cầu nối liên kết nhanh ở đầu trang chuyên đề */
  crossLinks: {
    'toan-tong-quan-on-thi.html': {
      href: 'index.html#khu-vuc-nang-cao',
      label: 'Xem bản đồ 9 chương SGK & 8 chuyên đề Nâng cao'
    }
  },

  autoCollapsePages: [],

  /* Ánh xạ hash tương thích ngược (0 link chết) */
  legacyHashMap: {
    'toan-tong-quan-on-thi.html': {
      '': '#tab-mindmap',
      '#mindmap': '#tab-mindmap',
      '#blitz': '#tab-blitz',
      '#sim': '#tab-sim',
      '#traps': '#tab-traps',
      '#essay': '#tab-essay',
      '#exam': '#tab-exam',
      '#tab-1': '#tab-mindmap',
      '#tab-2': '#tab-sim',
      '#tab-3': '#tab-traps',
      '#tab-4': '#tab-essay',
      '#tab-5': '#tab-exam'
    }
  }
};
