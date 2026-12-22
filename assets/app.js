(function () {
  'use strict';

  var grid = document.getElementById('grid');
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var search = document.getElementById('search');
  var emptyTip = document.getElementById('empty-tip');
  var toast = document.getElementById('toast');
  var toastTimer = null;
  var state = { filter: 'all', query: '' };

  function applyFilters() {
    var shown = 0;
    var q = state.query.trim().toLowerCase();
    cards.forEach(function (card) {
      var cat = card.getAttribute('data-cat');
      var status = card.getAttribute('data-status');
      var key = (card.getAttribute('data-key') || '').toLowerCase();
      var okFilter = state.filter === 'all' ||
        (state.filter === 'planned' ? status === 'planned' : cat === state.filter);
      var okQuery = !q || key.indexOf(q) !== -1;
      var show = okFilter && okQuery;
      card.hidden = !show;
      if (show) shown += 1;
    });
    if (emptyTip) emptyTip.hidden = shown !== 0;
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      state.filter = chip.getAttribute('data-filter') || 'all';
      applyFilters();
    });
  });

  if (search) {
    search.addEventListener('input', function () {
      state.query = search.value || '';
      applyFilters();
    });
  }

  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 1800);
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest ? ev.target.closest('[data-copy]') : null;
    if (!btn) return;
    var text = btn.getAttribute('data-copy') || '';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast('已复制到剪贴板');
      }, function () {
        showToast(fallbackCopy(text) ? '已复制到剪贴板' : '复制失败，请手动复制');
      });
    } else {
      showToast(fallbackCopy(text) ? '已复制到剪贴板' : '复制失败，请手动复制');
    }
  });

  var navToggle = document.getElementById('nav-toggle');
  var nav = document.querySelector('.nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (ev) {
      if (ev.target && ev.target.tagName === 'A') {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
})();
