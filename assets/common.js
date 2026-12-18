/**
 * assets/common.js — Thư viện dùng chung cho mọi môn học (Skill sgk-to-web)
 * Bao gồm:
 *  1. Dark Mode đồng bộ theo môn (đọc <meta name="subject-theme-key">, mặc định: lop6_theme)
 *  2. Bộ đọc giọng nói phân đoạn (Chunked Web Speech TTS < 170 ký tự) + thanh #ttsBar nổi
 *     Hỗ trợ mặc định Tiếng Việt ('vi-VN') và Tiếng Anh ('en-US' / 'en-GB')
 *  3. Sao chép link chia sẻ copyShareLink(btnId)
 */
(function () {
  'use strict';

  /* =========================================================================
   * 1. DARK MODE ĐỒNG BỘ THEO MÔN
   * ========================================================================= */
  function resolveThemeKey() {
    var meta = document.querySelector('meta[name="subject-theme-key"]');
    if (meta && meta.content && meta.content.trim()) {
      return meta.content.trim();
    }
    return 'lop6_theme';
  }

  var THEME_KEY = resolveThemeKey();

  function getPreferredTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {}
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function updateThemeUI(theme) {
    var isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);

    var icon = document.getElementById('themeIcon');
    var label = document.getElementById('themeLabel');
    var toggle = document.getElementById('themeToggle');

    if (icon) icon.textContent = isDark ? '☀️' : '🌙';
    if (label) label.textContent = isDark ? 'Sáng' : 'Tối';
    if (toggle) {
      toggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      toggle.title = isDark ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối';
    }
  }

  function applyTheme(theme) {
    var normalized = theme === 'dark' ? 'dark' : 'light';
    try {
      localStorage.setItem(THEME_KEY, normalized);
    } catch (e) {}
    updateThemeUI(normalized);
  }

  function toggleTheme() {
    var isDark = document.documentElement.classList.contains('dark');
    applyTheme(isDark ? 'light' : 'dark');
  }

  function initTheme() {
    updateThemeUI(getPreferredTheme());
    var toggle = document.getElementById('themeToggle');
    if (toggle && !toggle.dataset.subjectThemeBound) {
      toggle.dataset.subjectThemeBound = '1';
      toggle.addEventListener('click', toggleTheme);
    }
  }

  // Áp dụng sớm nhất có thể để tránh nhấp nháy giao diện
  document.documentElement.classList.toggle('dark', getPreferredTheme() === 'dark');

  /* =========================================================================
   * 2. BỘ ĐỌC GIỌNG NÓI PHÂN ĐOẠN (CHUNKED WEB SPEECH TTS — VI / EN)
   * ========================================================================= */
  var MAX_CHUNK_LEN = 165; // < 170 ký tự mỗi đoạn để tránh ngắt giọng trên Chrome/Edge
  var ttsState = {
    activeId: null,
    title: '',
    lang: 'vi-VN',
    chunks: [],
    index: 0,
    rate: 1.0,
    isPlaying: false,
    isPaused: false,
    sessionToken: 0,
    voice: null
  };

  function selectBestVoice(targetLang) {
    if (!('speechSynthesis' in window)) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;

    var langNorm = String(targetLang || 'vi-VN').toLowerCase();
    var langPrefix = langNorm.split('-')[0];

    var matched = voices.filter(function (v) {
      var vLang = (v.lang || '').toLowerCase();
      var vName = (v.name || '').toLowerCase();
      if (langPrefix === 'vi') {
        return vLang.indexOf('vi') === 0 || vName.indexOf('vietnam') !== -1 || vName.indexOf('tiếng việt') !== -1;
      }
      return vLang.indexOf(langPrefix) === 0;
    });

    if (!matched.length) return null;

    function scoreVoice(v) {
      var n = (v.name || '').toLowerCase();
      var vLang = (v.lang || '').toLowerCase();
      var score = 0;
      if (langPrefix === 'vi') {
        if (n.indexOf('hoaimy') !== -1 || n.indexOf('hoai my') !== -1) score += 100;
        if (n.indexOf('namminh') !== -1 || n.indexOf('nam minh') !== -1) score += 90;
      } else if (langPrefix === 'en') {
        if (n.indexOf('aria') !== -1 || n.indexOf('jenny') !== -1 || n.indexOf('guy') !== -1) score += 80;
        if (n.indexOf('samantha') !== -1) score += 60;
      }
      if (n.indexOf('natural') !== -1) score += 50;
      if (n.indexOf('google') !== -1) score += 45;
      if (n.indexOf('online') !== -1) score += 20;
      if (vLang === langNorm) score += 15;
      return score;
    }

    matched.sort(function (a, b) {
      return scoreVoice(b) - scoreVoice(a);
    });
    return matched[0];
  }

  function splitTextToChunks(rawText) {
    var cleaned = String(rawText || '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned) return [];

    var roughSentences = cleaned.match(/[^.!?;:]+[.!?;:]*/g) || [cleaned];
    var chunks = [];

    roughSentences.forEach(function (sentence) {
      var s = sentence.trim();
      if (!s) return;

      if (s.length <= MAX_CHUNK_LEN) {
        if (chunks.length && (chunks[chunks.length - 1].length + 1 + s.length) <= MAX_CHUNK_LEN) {
          chunks[chunks.length - 1] += ' ' + s;
        } else {
          chunks.push(s);
        }
        return;
      }

      var subParts = s.split(/,\s*/);
      var current = '';
      subParts.forEach(function (part, idx) {
        var piece = idx < subParts.length - 1 ? part + ',' : part;
        if (piece.length > MAX_CHUNK_LEN) {
          if (current) {
            chunks.push(current.trim());
            current = '';
          }
          var words = piece.split(' ');
          var buf = '';
          words.forEach(function (w) {
            if ((buf + ' ' + w).trim().length <= MAX_CHUNK_LEN) {
              buf = (buf ? buf + ' ' : '') + w;
            } else {
              if (buf) chunks.push(buf.trim());
              buf = w;
            }
          });
          if (buf) chunks.push(buf.trim());
        } else if ((current + ' ' + piece).trim().length <= MAX_CHUNK_LEN) {
          current = (current ? current + ' ' : '') + piece;
        } else {
          if (current) chunks.push(current.trim());
          current = piece;
        }
      });
      if (current) chunks.push(current.trim());
    });

    return chunks.filter(Boolean);
  }

  function ensureTTSBar() {
    var bar = document.getElementById('ttsBar');
    if (bar) return bar;
    if (!document.body) return null;

    bar = document.createElement('div');
    bar.id = 'ttsBar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Trình đọc giọng nói');
    bar.className = [
      'fixed bottom-4 left-1/2 -translate-x-1/2 z-50 hidden',
      'w-[94%] max-w-xl rounded-2xl border border-slate-200 dark:border-slate-700',
      'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-2xl',
      'px-4 py-3 text-slate-800 dark:text-slate-100 transition-opacity'
    ].join(' ');

    bar.innerHTML =
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<div class="flex items-center gap-2 min-w-0 flex-1">' +
          '<span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 text-base">🔊</span>' +
          '<div class="min-w-0">' +
            '<div id="ttsTitle" class="text-sm font-semibold truncate">Đang đọc...</div>' +
            '<div id="ttsProgress" class="text-xs text-slate-500 dark:text-slate-400">Đoạn 0/0</div>' +
          '</div>' +
        '</div>' +
        '<div class="flex items-center gap-1.5">' +
          '<button type="button" id="ttsPauseBtn" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition">⏸ Tạm dừng</button>' +
          '<button type="button" id="ttsStopBtn" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-100 hover:bg-rose-200 dark:bg-rose-900/40 dark:hover:bg-rose-900/70 text-rose-700 dark:text-rose-300 transition">⏹ Dừng</button>' +
        '</div>' +
      '</div>' +
      '<div class="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">' +
        '<span class="text-slate-500 dark:text-slate-400">Tốc độ đọc:</span>' +
        '<div class="flex items-center gap-1">' +
          '<button type="button" data-tts-rate="0.85" class="tts-rate-btn px-2 py-1 rounded-md font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition">0.85x</button>' +
          '<button type="button" data-tts-rate="1" class="tts-rate-btn px-2 py-1 rounded-md font-medium border border-emerald-500 bg-emerald-50 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 transition">1.0x</button>' +
          '<button type="button" data-tts-rate="1.15" class="tts-rate-btn px-2 py-1 rounded-md font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition">1.15x</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(bar);

    document.getElementById('ttsPauseBtn').addEventListener('click', togglePauseTTS);
    document.getElementById('ttsStopBtn').addEventListener('click', stopTTS);
    bar.querySelectorAll('.tts-rate-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setTTSRate(parseFloat(btn.getAttribute('data-tts-rate')));
      });
    });

    return bar;
  }

  function updateTTSBarUI() {
    var bar = ensureTTSBar();
    if (!bar) return;

    if (!ttsState.isPlaying && !ttsState.isPaused) {
      bar.classList.add('hidden');
      return;
    }

    bar.classList.remove('hidden');
    var titleEl = document.getElementById('ttsTitle');
    var progEl = document.getElementById('ttsProgress');
    var pauseBtn = document.getElementById('ttsPauseBtn');

    if (titleEl) titleEl.textContent = ttsState.title || 'Đang đọc bài giảng';
    if (progEl) {
      var cur = Math.min(ttsState.index + 1, ttsState.chunks.length);
      progEl.textContent = (ttsState.isPaused ? 'Đã tạm dừng · ' : 'Đang đọc · ') + 'Đoạn ' + cur + '/' + ttsState.chunks.length;
    }
    if (pauseBtn) {
      pauseBtn.textContent = ttsState.isPaused ? '▶ Tiếp tục' : '⏸ Tạm dừng';
    }

    bar.querySelectorAll('.tts-rate-btn').forEach(function (btn) {
      var r = parseFloat(btn.getAttribute('data-tts-rate'));
      var active = Math.abs(r - ttsState.rate) < 0.01;
      btn.className = active
        ? 'tts-rate-btn px-2 py-1 rounded-md font-semibold border border-emerald-500 bg-emerald-50 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 transition'
        : 'tts-rate-btn px-2 py-1 rounded-md font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition';
    });
  }

  function speakCurrentChunk(token) {
    if (token !== ttsState.sessionToken) return;
    if (ttsState.index >= ttsState.chunks.length) {
      stopTTS();
      return;
    }

    var utter = new SpeechSynthesisUtterance(ttsState.chunks[ttsState.index]);
    utter.lang = ttsState.lang || 'vi-VN';
    utter.rate = ttsState.rate;
    var voice = ttsState.voice || selectBestVoice(utter.lang);
    if (voice) {
      ttsState.voice = voice;
      utter.voice = voice;
    }

    utter.onend = function () {
      if (token !== ttsState.sessionToken || ttsState.isPaused) return;
      ttsState.index += 1;
      if (ttsState.index < ttsState.chunks.length) {
        updateTTSBarUI();
        speakCurrentChunk(token);
      } else {
        stopTTS();
      }
    };

    utter.onerror = function (ev) {
      if (token !== ttsState.sessionToken) return;
      if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
      stopTTS();
    };

    updateTTSBarUI();
    window.speechSynthesis.speak(utter);
  }

  function startTTS(id, title, text, lang) {
    if (!('speechSynthesis' in window)) {
      alert('Trình duyệt hiện tại không hỗ trợ đọc giọng nói (Web Speech API).');
      return;
    }

    if (ttsState.isPlaying && ttsState.activeId && id && ttsState.activeId === id) {
      stopTTS();
      return;
    }

    var chunks = splitTextToChunks(text);
    if (!chunks.length) return;

    var chosenLang = lang || 'vi-VN';
    window.speechSynthesis.cancel();
    ttsState.sessionToken += 1;
    ttsState.activeId = id || null;
    ttsState.title = title || 'Đang đọc nội dung';
    ttsState.lang = chosenLang;
    ttsState.chunks = chunks;
    ttsState.index = 0;
    ttsState.isPlaying = true;
    ttsState.isPaused = false;
    ttsState.voice = selectBestVoice(chosenLang);

    ensureTTSBar();
    speakCurrentChunk(ttsState.sessionToken);
  }

  function stopTTS() {
    ttsState.sessionToken += 1;
    ttsState.activeId = null;
    ttsState.chunks = [];
    ttsState.index = 0;
    ttsState.isPlaying = false;
    ttsState.isPaused = false;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    updateTTSBarUI();
  }

  function togglePauseTTS() {
    if (!('speechSynthesis' in window)) return;
    if (!ttsState.isPlaying && !ttsState.isPaused) return;

    if (!ttsState.isPaused) {
      ttsState.isPaused = true;
      ttsState.isPlaying = false;
      window.speechSynthesis.cancel();
      updateTTSBarUI();
    } else {
      ttsState.isPaused = false;
      ttsState.isPlaying = true;
      ttsState.sessionToken += 1;
      speakCurrentChunk(ttsState.sessionToken);
    }
  }

  function setTTSRate(r) {
    var rate = parseFloat(r);
    if (isNaN(rate) || rate < 0.5 || rate > 2.0) return;
    ttsState.rate = rate;
    updateTTSBarUI();

    if (ttsState.isPlaying && !ttsState.isPaused && ttsState.chunks.length) {
      window.speechSynthesis.cancel();
      ttsState.sessionToken += 1;
      speakCurrentChunk(ttsState.sessionToken);
    }
  }

  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = function () {
      ttsState.voice = selectBestVoice(ttsState.lang);
    };
    window.addEventListener('beforeunload', function () {
      window.speechSynthesis.cancel();
    });
  }

  /* =========================================================================
   * 3. SAO CHÉP LINK CHIA SẺ copyShareLink(btnId)
   * ========================================================================= */
  function copyShareLink(btnId) {
    var url = window.location.href;
    var btn = btnId ? document.getElementById(btnId) : null;

    function showCopiedFeedback() {
      if (!btn) return;
      if (!btn.dataset.origHtml) {
        btn.dataset.origHtml = btn.innerHTML;
      }
      btn.innerHTML = '✅ Đã sao chép link!';
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(function () {
        if (btn.dataset.origHtml) btn.innerHTML = btn.dataset.origHtml;
      }, 2000);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(showCopiedFeedback).catch(function () {
        fallbackCopy(url, showCopiedFeedback);
      });
    } else {
      fallbackCopy(url, showCopiedFeedback);
    }
  }

  function fallbackCopy(text, onDone) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      if (onDone) onDone();
    } catch (e) {
      window.prompt('Sao chép đường link bên dưới:', text);
    }
  }

  /* =========================================================================
   * 4. LƯU TIẾN ĐỘ XUYÊN TRANG (SubjectProgress — sgk-to-web v2.0)
   * ========================================================================= */
  var PROG_KEY = (function () {
    var meta = document.querySelector('meta[name="subject-theme-key"]');
    var base = meta && meta.content ? meta.content.replace(/_theme$/, '') : 'subject';
    return base + '_progress_v1';
  })();

  function readProgress() {
    try {
      var raw = localStorage.getItem(PROG_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          parsed.lessons = parsed.lessons || {};
          parsed.hk1Principles = parsed.hk1Principles || {};
          parsed.hk1Tasks = parsed.hk1Tasks || {};
          parsed.exams = parsed.exams || {};
          parsed.visitedNodes = parsed.visitedNodes || {};
          parsed.lastVisited = parsed.lastVisited || null;
          return parsed;
        }
      }
    } catch (e) {}
    return { lessons: {}, hk1Principles: {}, hk1Tasks: {}, exams: {}, visitedNodes: {}, lastVisited: null };
  }

  function writeProgress(data) {
    try { localStorage.setItem(PROG_KEY, JSON.stringify(data)); } catch (e) {}
    return data;
  }

  var SubjectProgress = {
    getAll: readProgress,
    saveLessonStars: function (lessonId, stars, total) {
      var data = readProgress();
      var prev = (data.lessons[lessonId] && data.lessons[lessonId].stars) || 0;
      data.lessons[lessonId] = { stars: Math.max(prev, Number(stars) || 0), total: Number(total) || 5, updatedAt: Date.now() };
      return writeProgress(data);
    },
    getLessonStars: function (lessonId) {
      var data = readProgress();
      return data.lessons[lessonId] || null;
    },
    setPrincipleDone: function (id, done) {
      var data = readProgress();
      if (done) data.hk1Principles[id] = true;
      else delete data.hk1Principles[id];
      return writeProgress(data);
    },
    togglePrinciple: function (id) {
      var data = readProgress();
      if (data.hk1Principles[id]) delete data.hk1Principles[id];
      else data.hk1Principles[id] = true;
      return writeProgress(data);
    },
    markTaskDone: function (taskId, done) {
      var data = readProgress();
      if (done === false) delete data.hk1Tasks[taskId];
      else data.hk1Tasks[taskId] = true;
      return writeProgress(data);
    },
    markNodeVisited: function (nodeKey) {
      if (!nodeKey) return null;
      var data = readProgress();
      data.visitedNodes[nodeKey] = true;
      return writeProgress(data);
    },
    getVisitedNodes: function () {
      var data = readProgress();
      return data.visitedNodes || {};
    },
    saveLastVisited: function (entry) {
      if (!entry || !entry.href) return null;
      var data = readProgress();
      data.lastVisited = { href: entry.href, title: entry.title || '', path: entry.path || '', ts: Date.now() };
      return writeProgress(data);
    },
    getLastVisited: function () {
      var data = readProgress();
      return data.lastVisited || null;
    },
    saveExamScore: function (examId, score10) {
      var data = readProgress();
      var val = Math.round(Math.max(0, Math.min(10, Number(score10) || 0)) * 10) / 10;
      var prev = (data.exams[examId] && data.exams[examId].best) || 0;
      data.exams[examId] = { best: Math.max(prev, val), last: val, updatedAt: Date.now() };
      return writeProgress(data);
    },
    getBestScore: function (examId) {
      var data = readProgress();
      return data.exams[examId] || null;
    },
    getSummary: function () {
      var data = readProgress();
      var totalStars = 0;
      Object.keys(data.lessons).forEach(function (k) { totalStars += Number(data.lessons[k].stars) || 0; });
      return {
        totalStars: totalStars,
        lessonsDone: Object.keys(data.lessons).length,
        visitedCount: Object.keys(data.visitedNodes || {}).length,
        hk1Principles: Object.keys(data.hk1Principles).length,
        hk1Tasks: Object.keys(data.hk1Tasks).length,
        hk1ExamBest: data.exams.hk1 ? data.exams.hk1.best : null,
        lastVisited: data.lastVisited || null
      };
    }
  };

  /* =========================================================================
   * KHỞI TẠO & XUẤT HÀM TOÀN CỤC
   * ========================================================================= */
  window.applyTheme = applyTheme;
  window.toggleTheme = toggleTheme;
  window.startTTS = startTTS;
  window.stopTTS = stopTTS;
  window.togglePauseTTS = togglePauseTTS;
  window.setTTSRate = setTTSRate;
  window.copyShareLink = copyShareLink;
  window.SubjectProgress = SubjectProgress;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initTheme();
      ensureTTSBar();
    });
  } else {
    initTheme();
    ensureTTSBar();
  }
})();
