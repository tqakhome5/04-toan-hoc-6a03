/**
 * assets/chapter-engine.js — Động Cơ Chương Dùng Chung Đa Môn (sgk-to-web v4.0 · Atlas v3.3.2)
 * Áp dụng đồng nhất cho mọi môn lớp 6A03 (Toán, KHTN, Tin học, Lịch sử & Địa lí, Ngữ văn, Tiếng Anh):
 * - 1 Màn hình = 1 Chặng bất biến (#ly-thuyet | #lab | #tu-luan | #quiz) nối 2 chiều với Cây Tri Thức dọc + Bottom Pager
 * - Nhịp 1 (Ôn nhanh 5 phút trước khi làm phiếu): Dải Nhảy nhanh theo Bài (.ch-lesson-jump) + Thanh Cầu nối nhân–quả Chương (.ch-bridge-bar)
 * - Nhịp 2 (Chốt cả Chương): Nguyên lý gốc + Bảng Che ô + Lab Split-Workbench + Bẫy & Tự luận song song (SGK + Nâng cao) + Quiz 5 sao
 * - 0 thanh tab ngang trùng lặp, Typography 16px / sàn >= 14px, SubjectProgress lưu bền vững xuyên trang
 */
(function () {
  'use strict';

  var PANELS = ['ly-thuyet', 'lab', 'tu-luan', 'quiz'];
  var state = {
    cfg: null,
    essaySteps: {},
    maskOn: false,
    quizAnswers: {},
    quizGraded: false,
    activeQuizIdxList: [],
    focusedLessonIdx: -1
  };

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function resolvePanel(rawHash) {
    var clean = String(rawHash || '').replace(/^#/, '').trim();
    if (clean.indexOf('bai-') === 0) return 'ly-thuyet';
    return PANELS.indexOf(clean) !== -1 ? clean : 'ly-thuyet';
  }

  function showPanel(panelKey) {
    var target = resolvePanel(panelKey);
    PANELS.forEach(function (key) {
      var el = document.getElementById('panel-' + key);
      if (el) el.classList.toggle('hidden', key !== target);
    });
    if (target === 'lab' && state.cfg && typeof state.cfg.onLabShow === 'function') {
      state.cfg.onLabShow();
    }
  }

  function focusLessonByIndex(idx, shouldScroll) {
    var box = document.getElementById('chTheoryMount');
    if (!box) return;
    state.focusedLessonIdx = idx;

    box.querySelectorAll('.ch-jump-pill').forEach(function (btn) {
      var bi = parseInt(btn.getAttribute('data-jump-lesson'), 10);
      var active = bi === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    box.querySelectorAll('.ch-lesson-card').forEach(function (card) {
      var ci = parseInt(card.getAttribute('data-lesson-idx'), 10);
      card.classList.toggle('is-jump-focus', ci === idx);
    });

    var targetCard = document.getElementById('ch-bai-' + idx);
    if (targetCard && shouldScroll) {
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function renderHeaderStats() {
    var cfg = state.cfg;
    var api = window.SubjectProgress;
    var starEl = document.getElementById('chStarStatus');
    var prinBtn = document.getElementById('chPrincipleBtn');
    if (api && starEl) {
      var rec = api.getLessonStars(cfg.id);
      var totalQ = (cfg.quiz && cfg.quiz.length) ? cfg.quiz.length : 5;
      starEl.textContent = rec && rec.stars > 0 ? ('⭐ ' + rec.stars + ' / ' + totalQ + ' sao') : ('Chưa làm Quiz (0/' + totalQ + ' ⭐)');
    }
    if (api && prinBtn) {
      var all = api.getAll();
      var done = !!(all.hk1Principles && all.hk1Principles[cfg.id + '-prin']);
      prinBtn.className = (done ? 'khtn-cta' : 'khtn-cta-subtle') + ' min-h-[44px]';
      prinBtn.textContent = done ? '✅ Đã thông Nguyên lý gốc' : '○ Đánh dấu đã thông';
    }
  }

  function renderBridgeHtml(cfg) {
    var br = cfg.bridge;
    if (!br) return '';
    var prevHtml = br.prev
      ? '<a href="' + esc(br.prev.href) + '" class="ch-bridge-link"><span class="ch-bridge-meta">← Nền tảng trước</span><span class="ch-bridge-label">' + esc(br.prev.label) + '</span></a>'
      : '<div class="ch-bridge-edge"><span class="ch-bridge-meta">🚩 Điểm xuất phát</span><span class="ch-bridge-label">Chương mở đầu năm học</span></div>';
    var nextHtml = br.next
      ? '<a href="' + esc(br.next.href) + '" class="ch-bridge-link ch-bridge-link-right"><span class="ch-bridge-meta">Mở đường sang →</span><span class="ch-bridge-label">' + esc(br.next.label) + '</span></a>'
      : '<div class="ch-bridge-edge ch-bridge-link-right"><span class="ch-bridge-meta">🏆 Chặng về đích</span><span class="ch-bridge-label">Tổng ôn &amp; Luyện thi 10đ</span></div>';
    var midHtml =
      '<div class="ch-bridge-center">' +
        '<span class="ch-bridge-meta">🧭 Vị trí trên Cây Tri Thức · ' + esc(cfg.code) + '</span>' +
        '<p class="text-base font-semibold leading-snug">' + esc(br.why) + '</p>' +
      '</div>';

    return '<section aria-label="Cầu nối liên chương" class="ch-bridge-bar">' + prevHtml + midHtml + nextHtml + '</section>';
  }

  function renderTheory() {
    var cfg = state.cfg;
    var box = document.getElementById('chTheoryMount');
    if (!box) return;

    var lessons = cfg.lessons || [];
    var ttsFull = cfg.ttsSummary || (cfg.title + '. Nguyên lý gốc: ' + cfg.principle);

    var jumpHtml = lessons.length > 1 ? (
      '<div class="ch-lesson-jump" role="region" aria-label="Nhảy nhanh tới bài học tối nay">' +
        '<div class="ch-lesson-jump-head">' +
          '<span class="text-sm font-extrabold" style="color: var(--page-accent);">⚡ Ôn nhanh 5 phút trước khi làm phiếu:</span>' +
          '<span class="text-sm khtn-muted">Bấm đúng bài học hôm nay để nhảy thẳng tới khung kiến thức</span>' +
        '</div>' +
        '<div class="ch-lesson-jump-list">' +
          lessons.map(function (ls, idx) {
            return '<button type="button" class="ch-jump-pill" data-jump-lesson="' + idx + '" aria-pressed="false" title="' + esc(ls.num + ': ' + ls.name) + '">' + esc(ls.num) + '</button>';
          }).join('') +
        '</div>' +
      '</div>'
    ) : '';

    var lessonsHtml = lessons.map(function (ls, idx) {
      return (
        '<article id="ch-bai-' + idx + '" data-lesson-idx="' + idx + '" class="khtn-surface ch-lesson-card p-4 sm:p-5 space-y-2.5" style="border-top: 2.5px solid var(--page-accent);">' +
          '<div class="flex flex-wrap items-baseline justify-between gap-2">' +
            '<h3 class="text-lg font-extrabold leading-snug"><span style="color: var(--page-accent);">' + esc(ls.num) + '.</span> ' + esc(ls.name) + '</h3>' +
            '<span class="text-sm font-semibold khtn-muted">' + esc(ls.pages ? ('SGK ' + ls.pages) : '') + '</span>' +
          '</div>' +
          '<p class="text-base">' + ls.core + '</p>' +
          '<div class="khtn-surface-soft p-3 text-base"><strong>Ví dụ mẫu:</strong> ' + ls.example + '</div>' +
        '</article>'
      );
    }).join('');

    var maskRows = (cfg.formulaTable || []).map(function (row) {
      return (
        '<tr>' +
          '<td class="font-bold">' + row[0] + '</td>' +
          '<td class="khtn-mask-cell" data-ch-mask-cell="1">' + row[1] + '</td>' +
          '<td class="khtn-mask-cell" data-ch-mask-cell="1">' + row[2] + '</td>' +
        '</tr>'
      );
    }).join('');

    var formulaHeading = cfg.formulaHeading || '🙈 Bảng Công thức nhanh — Chế độ Che ô tự kiểm tra';
    var formulaCols = cfg.formulaCols || ['Nội dung', 'Công thức / Quy tắc chuẩn', 'Ghi nhớ nhanh'];

    box.innerHTML =
      '<div class="khtn-masthead space-y-3">' +
        '<div class="flex flex-wrap items-start justify-between gap-3">' +
          '<div class="space-y-1.5 khtn-prose">' +
            '<div class="text-sm font-extrabold" style="color: var(--page-accent);">🔑 Nguyên lý gốc 1 câu · ' + esc(cfg.code) + '</div>' +
            '<h2 class="text-xl sm:text-2xl font-extrabold">' + esc(cfg.principleTitle) + '</h2>' +
            '<p class="text-base">' + cfg.principle + '</p>' +
          '</div>' +
          '<div class="flex flex-wrap gap-2 shrink-0">' +
            '<button id="chPrincipleBtn" type="button" class="khtn-cta-subtle min-h-[44px]">○ Đánh dấu đã thông</button>' +
            '<button type="button" id="chTtsBtn" class="khtn-cta-subtle min-h-[44px]">🔊 Nghe tóm tắt</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      renderBridgeHtml(cfg) +
      '<div class="space-y-3">' +
        '<h2 class="text-xl font-extrabold">📖 Hệ thống kiến thức cốt lõi (' + lessons.length + ' bài SGK)</h2>' +
        jumpHtml +
        '<div class="grid md:grid-cols-2 gap-4">' + lessonsHtml + '</div>' +
      '</div>' +
      (maskRows ? (
        '<div class="khtn-surface p-5 space-y-3">' +
          '<div class="khtn-mask-bar">' +
            '<div>' +
              '<h2 class="text-xl font-extrabold">' + formulaHeading + '</h2>' +
              '<p class="text-base khtn-muted">Bật che ô, tự nhẩm rồi chạm từng ô để mở đáp án.</p>' +
            '</div>' +
            '<div class="flex flex-wrap gap-2">' +
              '<button id="chMaskToggle" type="button" class="khtn-cta min-h-[44px]">🙈 Bật Che ô</button>' +
              '<button id="chMaskRevealAll" type="button" class="hidden khtn-cta-subtle min-h-[44px]">👁️ Mở hết</button>' +
            '</div>' +
          '</div>' +
          '<div class="overflow-x-auto">' +
            '<table id="chMaskTable" class="toan-table">' +
              '<thead><tr><th>' + esc(formulaCols[0]) + '</th><th>' + esc(formulaCols[1]) + '</th><th>' + esc(formulaCols[2]) + '</th></tr></thead>' +
              '<tbody>' + maskRows + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>'
      ) : '');

    box.querySelectorAll('.ch-jump-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-jump-lesson'), 10);
        focusLessonByIndex(idx, true);
      });
    });

    var pBtn = document.getElementById('chPrincipleBtn');
    if (pBtn) {
      pBtn.addEventListener('click', function () {
        if (window.SubjectProgress && window.SubjectProgress.togglePrinciple) {
          window.SubjectProgress.togglePrinciple(cfg.id + '-prin');
        }
        renderHeaderStats();
        if (window.SubjectAtlas && window.SubjectAtlas.refresh) window.SubjectAtlas.refresh();
      });
    }

    var tBtn = document.getElementById('chTtsBtn');
    if (tBtn) {
      tBtn.addEventListener('click', function () {
        if (window.startTTS) window.startTTS('ch-tts-' + cfg.id, cfg.code + ' · ' + cfg.title, ttsFull);
      });
    }

    var mToggle = document.getElementById('chMaskToggle');
    var mReveal = document.getElementById('chMaskRevealAll');
    var mTable = document.getElementById('chMaskTable');
    if (mToggle && mTable) {
      mToggle.addEventListener('click', function () {
        state.maskOn = !state.maskOn;
        mTable.classList.toggle('khtn-mask-active', state.maskOn);
        mTable.querySelectorAll('[data-ch-mask-cell]').forEach(function (c) { c.classList.remove('is-revealed'); });
        mToggle.textContent = state.maskOn ? '🔓 Tắt Che ô' : '🙈 Bật Che ô';
        if (mReveal) mReveal.classList.toggle('hidden', !state.maskOn);
      });
      if (mReveal) {
        mReveal.addEventListener('click', function () {
          mTable.querySelectorAll('[data-ch-mask-cell]').forEach(function (c) { c.classList.add('is-revealed'); });
        });
      }
      mTable.querySelectorAll('[data-ch-mask-cell]').forEach(function (c) {
        c.addEventListener('click', function () {
          if (state.maskOn) c.classList.toggle('is-revealed');
        });
      });
    }

    renderHeaderStats();
  }

  function renderTrapsAndEssays() {
    var cfg = state.cfg;
    var box = document.getElementById('chEssayMount');
    if (!box) return;

    var trapsHeading = cfg.trapsHeading || ('⚠️ Bẫy hay mất điểm ở ' + esc(cfg.code));
    var essaysHeading = cfg.essaysHeading || '✍️ Tự luận chuẩn Barem (SGK &amp; Nâng cao 9–10đ)';

    var trapsHtml = (cfg.traps || []).map(function (t) {
      return (
        '<article class="khtn-surface p-5 space-y-3">' +
          '<h3 class="text-lg font-extrabold">' + esc(t.title) + '</h3>' +
          '<div class="rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-3 text-base text-rose-900 dark:text-rose-100">' +
            '<strong>❌ Hay nhầm:</strong> ' + t.wrong +
          '</div>' +
          '<div class="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-3 text-base text-emerald-900 dark:text-emerald-100">' +
            '<strong>✅ Nhớ chuẩn:</strong> ' + t.right +
          '</div>' +
        '</article>'
      );
    }).join('');

    var allProg = window.SubjectProgress ? window.SubjectProgress.getAll() : { hk1Tasks: {} };
    var tasks = allProg.hk1Tasks || {};

    var essaysHtml = (cfg.essays || []).map(function (e, idx) {
      var shown = state.essaySteps[e.id] || 0;
      var total = e.steps.length;
      var isAdv = e.level === 'adv';
      var mastered = !!tasks['ch-es-' + e.id];

      var bodyHtml = shown === 0
        ? '<div class="khtn-surface-soft p-4 text-base khtn-muted">💡 <strong>Gợi ý nháp trước khi mở:</strong> ' + e.hint + '</div>'
        : '<div class="space-y-2.5">' + e.steps.slice(0, shown).map(function (st) {
            return '<div class="khtn-lab-readout">' + st + '</div>';
          }).join('') + '</div>';

      return (
        '<article class="khtn-surface p-5 space-y-4" style="border-top: 3px solid ' + (isAdv ? 'var(--sub-nangcao, var(--active-beacon))' : 'var(--page-accent)') + ';">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<span class="text-sm font-extrabold" style="color: ' + (isAdv ? 'var(--sub-nangcao, var(--active-beacon))' : 'var(--page-accent)') + ';">Bài ' + (idx + 1) + ' · ' + esc(e.badge) + (mastered ? ' · ✅ Đã vững' : '') + '</span>' +
            '<button type="button" data-es-tts="' + idx + '" class="khtn-cta-subtle min-h-[44px]">🔊 Nghe gợi ý</button>' +
          '</div>' +
          '<h3 class="text-lg font-extrabold leading-snug">' + e.title + '</h3>' +
          bodyHtml +
          '<div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t khtn-divider">' +
            '<div class="flex flex-wrap gap-2">' +
              (shown < total
                ? '<button type="button" data-es-next="' + esc(e.id) + '" data-es-total="' + total + '" class="khtn-cta min-h-[44px]">👉 Mở Bước ' + (shown + 1) + '/' + total + '</button>'
                : '<button type="button" data-es-done="' + esc(e.id) + '" class="' + (mastered ? 'khtn-cta-subtle' : 'khtn-cta') + ' min-h-[44px]">' + (mastered ? '✅ Đã vững dạng này' : '😎 Đánh dấu đã vững') + '</button>') +
              (shown < total ? '<button type="button" data-es-all="' + esc(e.id) + '" data-es-total="' + total + '" class="khtn-cta-subtle min-h-[44px]">🔓 Mở hết</button>' : '') +
              (shown > 0 ? '<button type="button" data-es-reset="' + esc(e.id) + '" class="khtn-cta-subtle min-h-[44px]">↺ Ẩn làm lại</button>' : '') +
            '</div>' +
            '<span class="text-sm font-semibold khtn-muted khtn-nums">' + shown + '/' + total + ' bước</span>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    box.innerHTML =
      '<div class="space-y-4">' +
        '<div>' +
          '<h2 class="text-xl sm:text-2xl font-extrabold">' + trapsHeading + '</h2>' +
          '<p class="text-base khtn-muted">Nhìn kỹ điểm dễ nhầm để tránh mất điểm oan khi làm bài kiểm tra.</p>' +
        '</div>' +
        '<div class="grid md:grid-cols-2 gap-4">' + trapsHtml + '</div>' +
      '</div>' +
      '<div class="space-y-4 pt-2">' +
        '<div>' +
          '<h2 class="text-xl sm:text-2xl font-extrabold">' + essaysHeading + '</h2>' +
          '<p class="text-base khtn-muted">Khải tự nháp ra giấy trước rồi bấm mở từng bước một để kiểm tra cách trình bày nhé!</p>' +
        '</div>' +
        '<div class="space-y-4">' + essaysHtml + '</div>' +
      '</div>';

    box.querySelectorAll('[data-es-next]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-es-next');
        var tot = parseInt(btn.getAttribute('data-es-total'), 10);
        state.essaySteps[id] = Math.min(tot, (state.essaySteps[id] || 0) + 1);
        renderTrapsAndEssays();
      });
    });
    box.querySelectorAll('[data-es-all]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-es-all');
        state.essaySteps[id] = parseInt(btn.getAttribute('data-es-total'), 10);
        renderTrapsAndEssays();
      });
    });
    box.querySelectorAll('[data-es-reset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.essaySteps[btn.getAttribute('data-es-reset')] = 0;
        renderTrapsAndEssays();
      });
    });
    box.querySelectorAll('[data-es-done]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-es-done');
        var cur = !!(tasks['ch-es-' + id]);
        if (window.SubjectProgress && window.SubjectProgress.markTaskDone) {
          window.SubjectProgress.markTaskDone('ch-es-' + id, !cur);
        }
        renderTrapsAndEssays();
      });
    });
    box.querySelectorAll('[data-es-tts]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-es-tts'), 10);
        var e = cfg.essays[idx];
        if (e && window.startTTS) {
          window.startTTS('ch-es-tts-' + e.id, 'Gợi ý Bài ' + (idx + 1), e.title.replace(/<[^>]+>/g, '') + '. Gợi ý: ' + e.hint.replace(/<[^>]+>/g, ''));
        }
      });
    });
  }

  function renderQuiz() {
    var cfg = state.cfg;
    var box = document.getElementById('chQuizMount');
    if (!box) return;
    var letters = ['A', 'B', 'C', 'D'];
    var list = state.activeQuizIdxList.map(function (i) { return { idx: i, item: cfg.quiz[i] }; });
    var answered = list.filter(function (x) { return state.quizAnswers[x.idx] !== undefined; }).length;
    var totalQ = cfg.quiz.length;

    var bannerHtml = '';
    if (state.quizGraded) {
      var correct = 0;
      var wrongIdx = [];
      list.forEach(function (x) {
        if (state.quizAnswers[x.idx] === x.item.ans) correct++;
        else wrongIdx.push(x.idx);
      });
      var starStr = correct > 0 ? '⭐'.repeat(correct) : '';
      bannerHtml =
        '<div class="khtn-surface p-5 space-y-3" style="border: 2px solid ' + (correct === list.length ? 'var(--sub-tap2, #059669)' : 'var(--sub-nangcao, #D97706)') + ';">' +
          '<div class="flex flex-wrap items-center justify-between gap-3">' +
            '<div>' +
              '<div class="text-sm font-bold khtn-muted">Kết quả Thử thách ' + esc(cfg.code) + '</div>' +
              '<div class="text-2xl font-extrabold khtn-nums">' + (starStr ? starStr + ' ' : '') + correct + ' / ' + list.length + ' câu đúng</div>' +
              '<p class="text-base khtn-muted mt-1">' + (correct === list.length ? 'Xuất sắc! Khải đã chinh phục trọn vẹn ' + totalQ + ' sao chương này!' : 'Xem giải thích nhanh bên dưới rồi bấm Làm lại câu sai để gom đủ ' + totalQ + ' sao nhé!') + '</p>' +
            '</div>' +
            '<div class="flex flex-wrap gap-2">' +
              (wrongIdx.length > 0 ? '<button id="chQuizRetryWrong" type="button" class="khtn-cta min-h-[44px]">🔁 Làm lại ' + wrongIdx.length + ' câu sai</button>' : '') +
              '<button id="chQuizReset" type="button" class="khtn-cta-subtle min-h-[44px]">🔄 Làm lại đủ ' + totalQ + ' câu</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    var cardsHtml = list.map(function (entry, pos) {
      var q = entry.item;
      var chosen = state.quizAnswers[entry.idx];
      var isOk = state.quizGraded && chosen === q.ans;
      var isErr = state.quizGraded && chosen !== q.ans;
      return (
        '<article class="khtn-surface p-5 space-y-3.5" style="border-left: 3.5px solid ' + (isOk ? 'var(--sub-tap2, #059669)' : isErr ? 'var(--active-beacon)' : 'var(--page-accent)') + ';">' +
          '<div class="flex items-center justify-between gap-2 text-sm font-extrabold">' +
            '<span style="color: var(--page-accent);">Câu ' + (pos + 1) + ' / ' + list.length + (q.tag ? ' · ' + esc(q.tag) : '') + '</span>' +
            (state.quizGraded ? '<span style="color: ' + (isOk ? 'var(--sub-tap2, #059669)' : 'var(--active-beacon)') + ';">' + (isOk ? '✅ +1 ⭐' : '❌ Chưa đúng') + '</span>' : '') +
          '</div>' +
          '<div class="text-base sm:text-lg font-bold leading-snug">' + q.q + '</div>' +
          '<div class="grid sm:grid-cols-2 gap-2.5">' +
            q.opts.map(function (opt, oi) {
              var cls = 'toan-exam-opt';
              if (!state.quizGraded && chosen === oi) cls += ' is-chosen';
              else if (state.quizGraded) {
                if (oi === q.ans) cls += ' is-ok';
                else if (chosen === oi) cls += ' is-err';
              }
              return '<button type="button" ' + (state.quizGraded ? 'disabled ' : '') + 'data-q-idx="' + entry.idx + '" data-q-opt="' + oi + '" class="' + cls + '"><span class="font-extrabold">' + letters[oi] + '.</span><span>' + opt + '</span></button>';
            }).join('') +
          '</div>' +
          (state.quizGraded ? '<div class="khtn-lab-readout"><strong>💡 Chốt nhanh:</strong> ' + q.exp + '</div>' : '') +
        '</article>'
      );
    }).join('');

    box.innerHTML =
      '<div class="khtn-surface p-5 flex flex-wrap items-center justify-between gap-3">' +
        '<div>' +
          '<h2 class="text-xl sm:text-2xl font-extrabold">⭐ Thử thách ' + totalQ + ' câu kiếm ' + totalQ + ' sao — ' + esc(cfg.code) + '</h2>' +
          '<p class="text-base khtn-muted">Kiểm tra hiểu bản chất (có đổi bối cảnh thực tế). Điểm sao tự lưu bền vững lên Cây Tri Thức!</p>' +
        '</div>' +
        '<div class="flex items-center gap-3">' +
          '<span class="text-base font-extrabold khtn-nums" style="color: var(--page-accent);">' + answered + ' / ' + list.length + ' câu</span>' +
          '<button id="chQuizSubmitTop" type="button" class="khtn-cta min-h-[44px]">✅ Chấm ' + totalQ + ' sao ngay</button>' +
        '</div>' +
      '</div>' +
      bannerHtml +
      '<div class="space-y-4">' + cardsHtml + '</div>' +
      '<div class="flex flex-wrap justify-center gap-3 pt-2">' +
        '<button id="chQuizSubmitBot" type="button" class="khtn-cta min-h-[44px] text-base">⭐ Nộp bài &amp; Nhận sao</button>' +
      '</div>';

    box.querySelectorAll('[data-q-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.quizGraded) return;
        var qi = parseInt(btn.getAttribute('data-q-idx'), 10);
        var oi = parseInt(btn.getAttribute('data-q-opt'), 10);
        state.quizAnswers[qi] = oi;
        renderQuiz();
      });
    });

    function grade() {
      state.quizGraded = true;
      var totalCorrectAll = 0;
      cfg.quiz.forEach(function (q, idx) {
        if (state.quizAnswers[idx] === q.ans) totalCorrectAll++;
      });
      if (window.SubjectProgress && window.SubjectProgress.saveLessonStars) {
        window.SubjectProgress.saveLessonStars(cfg.id, totalCorrectAll, cfg.quiz.length);
      }
      if (window.SubjectAtlas && window.SubjectAtlas.refresh) {
        window.SubjectAtlas.refresh();
      }
      renderHeaderStats();
      renderQuiz();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    var sTop = document.getElementById('chQuizSubmitTop');
    var sBot = document.getElementById('chQuizSubmitBot');
    if (sTop) sTop.addEventListener('click', grade);
    if (sBot) sBot.addEventListener('click', grade);

    var rWrong = document.getElementById('chQuizRetryWrong');
    if (rWrong) {
      rWrong.addEventListener('click', function () {
        var wrongs = state.activeQuizIdxList.filter(function (i) { return state.quizAnswers[i] !== cfg.quiz[i].ans; });
        if (!wrongs.length) return;
        state.activeQuizIdxList = wrongs;
        wrongs.forEach(function (i) { delete state.quizAnswers[i]; });
        state.quizGraded = false;
        renderQuiz();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    var rAll = document.getElementById('chQuizReset');
    if (rAll) {
      rAll.addEventListener('click', function () {
        state.activeQuizIdxList = cfg.quiz.map(function (_, i) { return i; });
        state.quizAnswers = {};
        state.quizGraded = false;
        renderQuiz();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function handleQueryOrHashLesson() {
    var cfg = state.cfg;
    if (!cfg || !cfg.lessons || !cfg.lessons.length) return;
    var targetNum = null;
    var hash = String(window.location.hash || '').replace(/^#/, '').trim();
    var hm = hash.match(/^bai-(\d+)$/);
    if (hm) targetNum = parseInt(hm[1], 10);
    if (targetNum === null && window.URLSearchParams) {
      var qp = new URLSearchParams(window.location.search).get('bai');
      if (qp && /^\d+$/.test(qp)) targetNum = parseInt(qp, 10);
    }
    if (targetNum !== null) {
      var matchIdx = -1;
      cfg.lessons.forEach(function (ls, i) {
        var lm = String(ls.num || '').match(/(\d+)/);
        if (lm && parseInt(lm[1], 10) === targetNum) matchIdx = i;
      });
      if (matchIdx !== -1) {
        showPanel('ly-thuyet');
        setTimeout(function () { focusLessonByIndex(matchIdx, true); }, 140);
      }
    }
  }

  function initChapter(cfg) {
    state.cfg = cfg;
    state.activeQuizIdxList = (cfg.quiz || []).map(function (_, i) { return i; });

    renderTheory();
    renderTrapsAndEssays();
    renderQuiz();

    window.onAtlasRoute = function (hash) {
      showPanel(hash);
      handleQueryOrHashLesson();
    };

    showPanel(window.location.hash || '#ly-thuyet');
    handleQueryOrHashLesson();
    if (typeof cfg.onLabInit === 'function') cfg.onLabInit();
  }

  window.ChapterEngine = {
    init: initChapter,
    showPanel: showPanel,
    focusLesson: focusLessonByIndex
  };
})();
