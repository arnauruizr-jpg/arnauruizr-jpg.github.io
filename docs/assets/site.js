/* Mejora progresiva: sin este archivo todo el contenido y los enlaces siguen disponibles. */
(function () {
  'use strict';
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  function home() {
    var sc = $('.scene'); if (!sc) return;
    var links = $$('.routes a');
    function on(n) { sc.setAttribute('data-on', n); links.forEach(function (a) { a.classList.toggle('on', a.dataset.peak === n); }); }
    $$('[data-peak]').forEach(function (e) {
      e.addEventListener('mouseenter', function () { on(e.dataset.peak); });
      e.addEventListener('focus', function () { on(e.dataset.peak); });
    });
  }

  function japan() {
    var line = $('.line'); if (!line) return;
    var stops = $$('.stop', line), tabs = $$('.sts a', line), prev = $('[data-prev]', line), next = $('[data-next]', line), all = $('.seeall', line), cur = 0;
    function show(i, push) {
      cur = i;
      stops.forEach(function (s, k) { s.classList.toggle('on', k === i); });
      tabs.forEach(function (t, k) { if (k === i) t.setAttribute('aria-current', 'step'); else t.removeAttribute('aria-current'); });
      $('.sts', line).style.setProperty('--p', i / (stops.length - 1));
      var t = tabs[i]; $('[data-kj]', line).textContent = t.dataset.kj; $('[data-nm]', line).textContent = t.dataset.nm;
      prev.disabled = i === 0; next.disabled = i === stops.length - 1;
      try { sessionStorage.setItem('arnau-jp', stops[i].id); } catch (e) {}
      if (push) { try { history.replaceState(null, '', '#' + stops[i].id); } catch (e) {} }
    }
    function idx(id) { for (var k = 0; k < stops.length; k++) if (stops[k].id === id) return k; return -1; }
    tabs.forEach(function (t, k) { t.addEventListener('click', function (e) { if (line.classList.contains('all')) { show(k); return; } e.preventDefault(); show(k, true); }); });
    prev.addEventListener('click', function () { if (cur) show(cur - 1, true); });
    next.addEventListener('click', function () { if (cur < stops.length - 1) show(cur + 1, true); });
    all.addEventListener('click', function () {
      var on = line.classList.toggle('all'); all.setAttribute('aria-expanded', on); all.textContent = on ? all.dataset.less : all.dataset.more;
    });
    window.addEventListener('hashchange', function () { var i = idx(location.hash.slice(1)); if (i >= 0) show(i); });
    var start = idx(location.hash.slice(1));
    show(start >= 0 ? start : 0);
  }

  function fold(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }

  function map() {
    var box = $('.atlas'); if (!box) return;
    var zones = $$('.z', box), pts = $$('.pt', box), q = $('input', box), yr = $('select', box), clear = $('[data-clear]', box), none = $('.none', box), view = $$('[data-view]', box);
    var st = { g: 'all', zone: zones[0].dataset.z, open: false, list: false };
    zones.forEach(function (z) { z.evs = $$('.ev', z); z.evs.forEach(function (e) { e.txt = fold(e.textContent + ' ' + z.dataset.t); }); });
    function apply() {
      var words = fold(q.value).split(/\s+/).filter(Boolean), total = 0, places = 0, book = 0, count = {};
      zones.forEach(function (z) {
        var n = 0;
        z.evs.forEach(function (e) {
          e.ok = (st.g === 'all' || (' ' + e.dataset.g + ' ').indexOf(' ' + st.g + ' ') >= 0) && (!yr.value || e.dataset.y === yr.value) && words.every(function (w) { return e.txt.indexOf(w) >= 0; });
          if (e.ok) { n++; if (/libro/.test(e.dataset.g)) book++; }
        });
        count[z.dataset.z] = n; total += n; if (n) places++;
      });
      if (!count[st.zone]) { var best = 0; Object.keys(count).forEach(function (k) { if (count[k] > best) { best = count[k]; st.zone = k; } }); }
      zones.forEach(function (z) {
        var n = count[z.dataset.z], here = st.list || z.dataset.z === st.zone, max = st.list || st.open ? 99 : 4, i = 0;
        z.hidden = !n || !here;
        z.evs.forEach(function (e) { e.hidden = !e.ok || i++ >= max; });
        $('[data-n]', z).textContent = n === 1 ? box.dataset.one : box.dataset.many.replace('#', n);
        var m = $('.more', z); m.hidden = st.list || n <= 4; m.textContent = st.open ? box.dataset.less : box.dataset.all.replace('#', n); m.setAttribute('aria-expanded', st.open);
      });
      pts.forEach(function (p) {
        var n = count[p.dataset.z]; p.hidden = !n; if (!n) return;
        p.style.setProperty('--r', (n === 1 ? 2.3 : 2.05 + .9 * Math.sqrt(n)) + 'cqw'); $('i', p).textContent = n;
        p.setAttribute('aria-pressed', p.dataset.z === st.zone); p.setAttribute('aria-label', p.dataset.name + ' · ' + (n === 1 ? box.dataset.one : box.dataset.many.replace('#', n)));
      });
      $('[data-total]', box).textContent = total; $('[data-places]', box).textContent = places; $('[data-book]', box).textContent = book;
      none.hidden = total > 0; clear.hidden = st.g === 'all' && !q.value && !yr.value;
      $$('[data-g]', $('.tabs', box)).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.g === st.g); });
      box.classList.toggle('islist', st.list); view.forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.view === 'list') === st.list); });
    }
    $$('.tabs [data-g]', box).forEach(function (b) { b.addEventListener('click', function () { st.g = b.dataset.g; st.open = false; apply(); }); });
    view.forEach(function (b) { b.addEventListener('click', function () { st.list = b.dataset.view === 'list'; apply(); }); });
    pts.forEach(function (p) { p.addEventListener('click', function () { st.zone = p.dataset.z; st.open = false; apply(); }); });
    $$('.more', box).forEach(function (m) { m.addEventListener('click', function () { st.open = !st.open; apply(); }); });
    q.addEventListener('input', function () { st.open = false; apply(); }); yr.addEventListener('change', function () { st.open = false; apply(); });
    clear.addEventListener('click', function () { st.g = 'all'; q.value = ''; yr.value = ''; st.open = false; apply(); q.focus(); });
    apply();
  }

  function network() {
    var box = $('.netbox'); if (!box) return;
    var tabs = $$('.tabs button', box);
    tabs.forEach(function (b) { b.addEventListener('click', function () {
      tabs.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      $$('.net li', box).forEach(function (l) { l.hidden = b.dataset.c !== 'all' && l.dataset.c !== b.dataset.c; });
    }); });
  }

  function lightbox() {
    var d = $('.lb'), items = $$('[data-full]'); if (!d || !items.length || !d.showModal) return;
    var i = 0, img = $('img', d), cap = $('[data-cap]', d);
    function set(k) { i = (k + items.length) % items.length; img.src = items[i].dataset.full; img.alt = $('img', items[i]).alt; cap.textContent = (i + 1) + ' / ' + items.length; }
    items.forEach(function (b, k) { b.addEventListener('click', function () { set(k); d.showModal(); }); });
    $('[data-p]', d).addEventListener('click', function () { set(i - 1); }); $('[data-nx]', d).addEventListener('click', function () { set(i + 1); });
    $('[data-x]', d).addEventListener('click', function () { d.close(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') set(i + 1); if (e.key === 'ArrowLeft') set(i - 1); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); }); d.addEventListener('close', function () { items[i].focus(); });
  }

  function init() {
    if (window.__arnau) return; if (!$('.site')) return; window.__arnau = true;
    document.documentElement.classList.add('js');
    [home, japan, map, network, lightbox].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  }
  window.ArnauSite = { init: init };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
