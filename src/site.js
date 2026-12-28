/* Mejora progresiva: sin este archivo todo el contenido y los enlaces siguen disponibles. */
(function () {
  'use strict';
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  function home() {
    var sc = $('.scene'); if (!sc) return;
    $$('[data-peak]').forEach(function (e) {
      function on() { sc.setAttribute('data-on', e.dataset.peak); $$('.sign').forEach(function (s) { s.classList.toggle('on', s.dataset.peak === e.dataset.peak); }); }
      e.addEventListener('mouseenter', on); e.addEventListener('focus', on);
    });
    trek();
  }

  /* La ruta: el scroll mueve la cámara de cumbre en cumbre sobre la misma ilustración. */
  function trek() {
    var box = $('.trek'), cam = $('.cam', box), pan = $('.pan', box), legs = $$('.leg', box), rail = $$('.rail a', box), num = $('[data-alt]', box), name = $('[data-altn]', box), sun = $('.psun', box);
    if (!cam) return;
    var P = legs.map(function (l, i) { return { x: +l.dataset.x, y: +l.dataset.y, a: +l.dataset.alt, n: l.dataset.n, s: [1.95, 1.95, 1.3, 1.6][i] }; });
    var lang = $('.site').lang, tick = 0, last = -1;
    function mix(a, b, t) { return a + (b - a) * t; }
    function draw() {
      tick = 0;
      var W = cam.clientWidth, H = cam.clientHeight, r = legs[0].getBoundingClientRect(), step = legs[0].offsetHeight || 1, c = cam.getBoundingClientRect();
      var f = Math.max(0, Math.min(P.length - 1, (c.top - r.top) / step)), i = Math.min(P.length - 2, Math.floor(f)), t = f - i;
      t = t < .3 ? 0 : t > .8 ? 1 : (t - .3) / .5; t = calm.matches ? Math.round(t) : t * t * (3 - 2 * t);
      var A = P[i], B = P[i + 1], x = mix(A.x, B.x, t), y = mix(A.y, B.y, t), narrow = W < 821, dip = narrow ? 0 : Math.sin(Math.PI * t) * .35;
      var s = (mix(A.s, B.s, t) - dip) * (narrow ? 2.1 : 1), h = W * 941 / 1672, tx = W * (narrow ? .5 : mix(.7, .74, x)), ty = H * (narrow ? .17 : .36);
      pan.style.transform = 'translate(' + (tx - x * W * s) + 'px,' + (ty - y * h * s) + 'px) scale(' + s + ')';
      sun.style.left = x * 100 + '%'; sun.style.top = (y - .02) * 100 + '%';
      num.textContent = Math.round(mix(A.a, B.a, t)).toLocaleString(lang === 'es' ? 'de' : 'en');
      var k = i + (t > .5 ? 1 : 0);
      if (k !== last) { last = k; name.textContent = P[k].n; rail.forEach(function (a, q) { if (q === k) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); a.classList.toggle('done', q <= k); }); }
    }
    function ask() { if (!tick) tick = requestAnimationFrame(draw); }
    window.addEventListener('scroll', ask, { passive: true, capture: true }); window.addEventListener('resize', ask);
    draw();
  }

  function posts() {
    var box = $('.visor'); if (!box) return;
    var th = $$('.ths button', box), ps = $$('.post', box), acs = $$('.acs button', box), gs = $$('.acg', box), vis = false;
    ps.forEach(function (p) {
      var sl = $('.sl', p), its = $$('li', sl), pv = $('.pv', p), nx = $('.nx2', p), n = $('[data-i]', p), cur = 0;
      function set(i) {
        cur = i; if (n) { n.textContent = i + 1; pv.disabled = i === 0; nx.disabled = i === its.length - 1; }
        its.forEach(function (li, k) { var v = $('video', li); if (!v) return; if (k === i && p.classList.contains('on') && vis && !calm.matches) { var q = v.play(); if (q) q.catch(function () {}); } else v.pause(); });
      }
      p.sync = function () { set(cur); };
      function go(i) { sl.scrollTo({ left: its[i].offsetLeft - its[0].offsetLeft, behavior: calm.matches ? 'auto' : 'smooth' }); }
      sl.addEventListener('scroll', function () { var i = Math.round(sl.scrollLeft / sl.clientWidth); if (i !== cur && its[i]) set(i); }, { passive: true });
      if (pv) pv.addEventListener('click', function () { if (cur) go(cur - 1); }); if (nx) nx.addEventListener('click', function () { if (cur < its.length - 1) go(cur + 1); });
      sl.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' && cur < its.length - 1) { e.preventDefault(); go(cur + 1); } if (e.key === 'ArrowLeft' && cur) { e.preventDefault(); go(cur - 1); } });
      set(0);
    });
    function open(k) { th.forEach(function (x, i) { x.setAttribute('aria-pressed', i === k); }); ps.forEach(function (p, i) { p.classList.toggle('on', i === k); }); ps.forEach(function (p) { p.sync(); }); }
    th.forEach(function (b, k) { b.addEventListener('click', function () { open(k); }); });
    acs.forEach(function (b) { b.addEventListener('click', function () {
      acs.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); gs.forEach(function (g) { g.classList.toggle('on', g.dataset.ac === b.dataset.ac); });
      open(ps.map(function (p) { return p.dataset.ac; }).indexOf(b.dataset.ac));
    }); });
    /* Los vídeos solo se cargan y reproducen con el visor en pantalla. */
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[es.length - 1].isIntersecting; ps.forEach(function (p) { p.sync(); }); }, { rootMargin: '-15% 0px' }).observe($('.posts', box)); else vis = true;
    $$('.play', box).forEach(function (b) { var v = $('video', b); b.addEventListener('click', function () { if (v.paused) { v.play(); b.classList.add('on'); } else { v.pause(); b.classList.remove('on'); } }); });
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
    var zones = $$('.z', box), pts = $$('.pt', box), q = $('input[type=search]', box), tl = $('input[type=range]', box), out = $('output', box), play = $('[data-play]', box), clear = $('[data-clear]', box), none = $('.none', box), view = $$('[data-view]', box), chip = $('.orgchip', box);
    var months = tl.dataset.months.split('|'), timer = 0;
    var st = { g: 'all', zone: zones[0].dataset.z, open: false, list: false, org: '', name: '' };
    zones.forEach(function (z) { z.evs = $$('.ev', z); z.evs.forEach(function (e) { e.txt = fold(e.textContent + ' ' + z.dataset.t); }); });
    function apply(follow) {
      var words = fold(q.value).split(/\s+/).filter(Boolean), M = +tl.value, total = 0, places = 0, book = 0, count = {}, newest = -1;
      zones.forEach(function (z) {
        var n = 0;
        z.evs.forEach(function (e) {
          var m = +e.dataset.m;
          e.ok = m <= M && (st.g === 'all' || (' ' + e.dataset.g + ' ').indexOf(' ' + st.g + ' ') >= 0) && (!st.org || (' ' + e.dataset.k + ' ').indexOf(' ' + st.org + ' ') >= 0) && words.every(function (w) { return e.txt.indexOf(w) >= 0; });
          if (e.ok) { n++; if (/libro/.test(e.dataset.g)) book++; if (follow && m === M && m > newest) { newest = m; st.zone = z.dataset.z; } }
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
        var n = count[p.dataset.z], was = p.hidden ? 0 : +$('i', p).textContent; p.hidden = !n; if (!n) return;
        p.style.setProperty('--r', (n === 1 ? 2.3 : 2.05 + .9 * Math.sqrt(n)) + 'cqw'); $('i', p).textContent = n;
        if (follow && n > was) { p.classList.remove('hit'); void p.offsetWidth; p.classList.add('hit'); }
        p.setAttribute('aria-pressed', p.dataset.z === st.zone); p.setAttribute('aria-label', p.dataset.name + ' · ' + (n === 1 ? box.dataset.one : box.dataset.many.replace('#', n)));
      });
      $('[data-total]', box).textContent = total; $('[data-places]', box).textContent = places; $('[data-book]', box).textContent = book; out.textContent = months[M];
      none.hidden = total > 0; clear.hidden = st.g === 'all' && !q.value && M === 24 && !st.org; chip.hidden = !st.org; $('[data-orgn]', chip).textContent = st.name;
      $$('.tabs [data-g]', box).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.g === st.g); });
      box.classList.toggle('islist', st.list); view.forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.view === 'list') === st.list); });
    }
    function stop() { clearInterval(timer); timer = 0; play.textContent = play.dataset.off; $('.lead', box).setAttribute('aria-live', 'polite'); }
    play.addEventListener('click', function () {
      if (timer) { stop(); return; }
      if (+tl.value >= 24) tl.value = 0; st.list = false; st.open = false; play.textContent = play.dataset.on; $('.lead', box).setAttribute('aria-live', 'off'); apply(true);
      timer = setInterval(function () { tl.value = +tl.value + 1; apply(true); if (+tl.value >= 24) stop(); }, 520);
    });
    tl.addEventListener('input', function () { stop(); st.open = false; apply(true); });
    $$('.tabs [data-g]', box).forEach(function (b) { b.addEventListener('click', function () { st.g = b.dataset.g; st.open = false; apply(); }); });
    view.forEach(function (b) { b.addEventListener('click', function () { st.list = b.dataset.view === 'list'; apply(); }); });
    pts.forEach(function (p) { p.addEventListener('click', function () { st.zone = p.dataset.z; st.open = false; apply(); }); });
    $$('.more', box).forEach(function (m) { m.addEventListener('click', function () { st.open = !st.open; apply(); }); });
    q.addEventListener('input', function () { st.open = false; apply(); });
    clear.addEventListener('click', function () { stop(); st.g = 'all'; st.org = ''; st.name = ''; q.value = ''; tl.value = 24; st.open = false; apply(); q.focus({ preventScroll: true }); });
    $$('.net [data-org]').forEach(function (b) { b.addEventListener('click', function () {
      stop(); st.g = 'all'; q.value = ''; tl.value = 24; st.org = b.dataset.org; st.name = b.dataset.name; st.open = false; apply();
      box.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }); clear.focus({ preventScroll: true });
    }); });
    apply();
  }

  function network() {
    var box = $('.netbox'); if (!box) return;
    var tabs = $$('.tabs button', box);
    tabs.forEach(function (b) { b.addEventListener('click', function () {
      tabs.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      $$('.net li', box).forEach(function (l) { l.hidden = b.dataset.c !== 'all' && l.dataset.c.indexOf(b.dataset.c) < 0; });
    }); });
  }

  /* Dibuja la línea de crecimiento al llegar a ella. */
  function seen() {
    var g = $$('.grow'); if (!g.length || !('IntersectionObserver' in window) || calm.matches) return;
    var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('go'); o.unobserve(e.target); } }); }, { threshold: .4 });
    g.forEach(function (x) { o.observe(x); });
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
    [home, japan, map, network, posts, seen, lightbox].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  }
  window.ArnauSite = { init: init };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
