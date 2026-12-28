/* Mejora progresiva: sin este archivo todo el contenido y los enlaces siguen disponibles. */
(function () {
  'use strict';
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Portada: el sol recorre las cuatro cumbres y después sigue al cursor, al teclado o al dedo. */
  function home() {
    var sc = $('.scene'); if (!sc) return;
    var caps = $$('.caps a'), T = [];
    function light(k) { sc.setAttribute('data-on', k); caps.forEach(function (c) { c.classList.toggle('on', c.dataset.peak === String(k)); }); }
    function stop() { T.forEach(clearTimeout); T = []; }
    $$('[data-peak]').forEach(function (e) {
      function on() { stop(); light(e.dataset.peak); }
      e.addEventListener('mouseenter', on); e.addEventListener('focus', on); e.addEventListener('touchstart', on, { passive: true });
    });
    if (calm.matches) return;
    light(1); [2, 3, 4, 3].forEach(function (k, i) { T.push(setTimeout(function () { light(k); }, 1100 * (i + 1))); });
    var word = $('.word', sc), mt = $('.mt', sc);
    if (window.matchMedia('(hover:hover)').matches) sc.addEventListener('mousemove', function (e) {
      var x = e.clientX / window.innerWidth - .5; word.style.transform = 'translateX(' + x * -18 + 'px)'; mt.style.transform = 'translateX(' + x * 10 + 'px) scale(1.012)';
    });
  }

  function posts() {
    var box = $('.visor'); if (!box) return;
    var th = $$('.ths button', box), ps = $$('.post', box), acs = $$('.acs button', box), gs = $$('.acg', box), vis = false;
    ps.forEach(function (p) {
      var sl = $('.sl', p), its = $$('li', sl), pv = $('.pv', p), nx = $('.nx2', p), n = $('[data-i]', p), cur = 0;
      function set(i) {
        cur = i; if (n) { n.textContent = i + 1; pv.disabled = i === 0; nx.disabled = i === its.length - 1; }
        its.forEach(function (li, k) { var v = $('video', li); if (!v) return; if (k === i && p.classList.contains('on') && vis && !calm.matches && !v.held) { var q = v.play(); if (q) q.catch(function () {}); } else v.pause(); });
      }
      /* Un mismo botón para todos los vídeos, sean reels o diapositivas. */
      its.forEach(function (li) { var v = $('video', li), b = $('.vp', li); if (!v) return;
        function st() { b.classList.toggle('on', !v.paused); b.setAttribute('aria-label', v.paused ? b.dataset.off : b.dataset.on); }
        v.addEventListener('play', st); v.addEventListener('pause', st);
        b.addEventListener('click', function () { if (v.paused) { v.held = false; v.play(); } else { v.held = true; v.pause(); } });
      });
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
  }

  function japan() {
    var line = $('.linea'); if (!line) return;
    var par = $$('.par', line), tabs = $$('.via a', line), via = $('.via', line), lab = $('[data-lab]', line), act = $('[data-act]', line), tick = false;
    function upd() {
      tick = false;
      var y = window.innerHeight * .45, i = 0, f = 0, r = par.map(function (s) { return s.getBoundingClientRect(); });
      par.forEach(function (s, k) { if (r[k].top <= y) i = k; });
      if (i < par.length - 1) { var a = r[i].top + r[i].height * .8, b = r[i + 1].top; f = Math.max(0, Math.min(1, (y - a) / (b - a))); }
      via.style.setProperty('--p', (i + f) / (par.length - 1));
      var go = f > .15, k = go ? i + 1 : i;
      tabs.forEach(function (t, x) { if (x === k) t.setAttribute('aria-current', 'step'); else t.removeAttribute('aria-current'); t.classList.toggle('ya', x <= i); });
      lab.textContent = go ? lab.dataset.sig : lab.dataset.en; act.textContent = tabs[k].dataset.nm;
    }
    function ask() { if (!tick) { tick = true; requestAnimationFrame(upd); } }
    window.addEventListener('scroll', ask, { passive: true }); window.addEventListener('resize', ask); upd();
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

  /* Foto o pieza en grande: flechas, teclado y clic para acercar. */
  function lightbox() {
    var d = $('.lb'), items = $$('[data-full]'); if (!d || !items.length || !d.showModal) return;
    var i = 0, img = $('img', d), cap = $('[data-cap]', d), box = $('.zoom', d), z = $('[data-z]', d);
    function zoom(on, x, y) {
      if (!box) return; box.classList.toggle('in', on); z.textContent = on ? z.dataset.on : z.dataset.off;
      if (on) { box.scrollLeft = (box.scrollWidth - box.clientWidth) * x; box.scrollTop = (box.scrollHeight - box.clientHeight) * y; }
    }
    function set(k) { i = (k + items.length) % items.length; zoom(false); d.classList.toggle('mia', !!items[i].closest('.gal')); img.src = items[i].dataset.full; img.alt = $('img', items[i]).alt; cap.textContent = (items[i].dataset.txt ? items[i].dataset.txt + ' · ' : '') + (i + 1) + ' / ' + items.length; }
    items.forEach(function (b, k) { b.addEventListener('click', function () { set(k); d.showModal(); }); });
    if (box) {
      img.addEventListener('click', function (e) { var r = img.getBoundingClientRect(); zoom(!box.classList.contains('in'), (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); });
      z.addEventListener('click', function () { zoom(!box.classList.contains('in'), .5, .5); });
    }
    var x0 = null; img.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 && !(box && box.classList.contains('in')) ? e.touches[0].clientX : null; }, { passive: true });
    img.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 45) { e.preventDefault(); set(i + (dx < 0 ? 1 : -1)); } });
    $('[data-p]', d).addEventListener('click', function () { set(i - 1); }); $('[data-nx]', d).addEventListener('click', function () { set(i + 1); });
    $('[data-x]', d).addEventListener('click', function () { d.close(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') set(i + 1); if (e.key === 'ArrowLeft') set(i - 1); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); }); d.addEventListener('close', function () { items[i].focus(); });
  }

  function mapamundi() {
    var m = $('.mm'); if (!m) return;
    var f = $$('.sit', m), b = $$('.mpin', m), box = $('.sits', m); m.classList.add('js');
    /* La foto sale junto al punto y se queda dentro del mapa. Medidas con offset: valen aunque la página esté escalada. */
    function show(p) {
      var n = p ? +p.dataset.s : -1;
      f.forEach(function (x, k) { x.classList.toggle('on', k === n); }); b.forEach(function (x) { x.classList.toggle('on', x === p); });
      if (!p) return;
      var c = p.parentNode, x = c.offsetLeft + p.offsetLeft + 11, y = c.offsetTop + p.offsetTop + 11, w = box.offsetWidth, h = f[n].offsetHeight, l = x + 22;
      if (l + w > m.offsetWidth) l = x - 22 - w;
      box.style.left = Math.max(0, l) + 'px'; box.style.top = Math.max(0, Math.min(y - h / 2, m.offsetHeight - h)) + 'px';
    }
    b.forEach(function (x) {
      x.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') show(x); });
      x.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') show(); });
      x.addEventListener('click', function (e) { /* con el dedo, el punto más cercano */
        var t = x, best = 1e9; if (e.detail) b.forEach(function (q) { var r = q.getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY); if (d < best) { best = d; t = q; } }); show(t);
      });
      x.addEventListener('focus', function () { if (x.matches(':focus-visible')) show(x); });
      x.addEventListener('blur', function () { show(); });
      x.addEventListener('keydown', function (e) { if (e.key === 'Escape') show(); });
    });
    document.addEventListener('pointerdown', function (e) { if (!e.target.closest('.mpin')) show(); });
  }
  /* Galería de fotos: se abre a pantalla completa; cada foto se amplía con lightbox(). */
  function gallery() {
    var d = $('.gal'), last; if (!d || !d.showModal) return;
    $$('[data-gal]').forEach(function (b) { b.addEventListener('click', function () { last = b; d.showModal(); d.scrollTop = 0; }); });
    $('[data-gx]', d).addEventListener('click', function () { d.close(); }); d.addEventListener('close', function () { if (last) last.focus(); });
  }

  /* Aficiones: cada una se abre como una app. Sin JavaScript salen todas seguidas. */
  function apps() {
    var nav = $('.apps'), ps = $$('.ap'); if (!nav || !ps.length) return;
    var sk = $('.ski video'), sb = $('.vps'), quiet = calm.matches;
    function ski(on) { if (!sk) return; if (on) { var q = sk.play(); if (q) q.catch(function () {}); } else sk.pause(); }
    if (sk && sb) {
      sb.addEventListener('click', function () { quiet = !sk.paused; ski(sk.paused); });
      ['play', 'pause'].forEach(function (t) { sk.addEventListener(t, function () { var on = t === 'play'; sb.classList.toggle('on', on); sb.setAttribute('aria-label', on ? sb.dataset.on : sb.dataset.off); }); });
    }
    function open(k, user) {
      var p = ps.filter(function (x) { return x.id === k; })[0]; if (!p) return false;
      var ic = $('[data-app="' + k + '"]', nav); setTimeout(function () { ski(k === 'montana' && !quiet); }, 0);
      ps.forEach(function (x) { x.hidden = x !== p; x.classList.remove('abre'); });
      $$('a', nav).forEach(function (a) { if (a === ic) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      if (user) {
        nav.scrollIntoView({ behavior: 'auto', block: 'start' }); $('h2', p).focus({ preventScroll: true });
        try { history.replaceState(null, '', '#' + k); } catch (e) { /* vista incrustada */ }
      }
      return true;
    }
    /* La app crece desde su icono hasta llenar la pantalla y se funde con el contenido. */
    var busy = false;
    function launch(a) {
      var k = a.dataset.app, ic = $('[data-app="' + k + '"]', nav), im = $('img', ic), from = $('.ico', a) || a;
      if (calm.matches || !im || !im.animate) { open(k, true); return; }
      if (busy) return; busy = true;
      var v = document.createElement('div'), pic = im.cloneNode(); v.className = 'vuelo'; v.style.setProperty('--c', getComputedStyle(ic).getPropertyValue('--c')); v.setAttribute('aria-hidden', 'true');
      v.style.width = v.style.height = '100px'; v.appendChild(pic); $('.site').appendChild(v);
      var o = v.getBoundingClientRect(), z = o.width / 100 || 1, r = from.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight, T = 0;
      if (H > W * 1.3 && W > 820) { H = W * .75; T = Math.max(0, r.top - H / 2); } /* lienzo muy alto: solo la zona visible */
      var w = r.width / z, h = r.height / z, x = (r.left - o.left) / z, y = (r.top - o.top) / z, X = -o.left / z, Y = (T - o.top) / z; W /= z; H /= z;
      if (from === a) { x += w / 2 - 20; y += h / 2 - 20; w = h = 40; }
      var e = 'cubic-bezier(.3,.05,.1,1)', big = Math.min(W, H) * .34;
      v.animate([{ transform: 'translate(' + x + 'px,' + y + 'px)', width: w + 'px', height: h + 'px', borderRadius: w * .23 + 'px' }, { borderRadius: '44px', offset: .6 }, { transform: 'translate(' + X + 'px,' + Y + 'px)', width: W + 'px', height: H + 'px', borderRadius: '0px' }], { duration: 480, easing: e, fill: 'forwards' });
      pic.animate([{ width: w + 'px', height: w + 'px', transform: 'translate(-50%,-50%)', borderRadius: '0px' }, { width: big + 'px', height: big + 'px', transform: 'translate(-50%,-50%)', borderRadius: big * .23 + 'px' }], { duration: 480, easing: e, fill: 'forwards' });
      setTimeout(function () {
        open(k, true); var p = $('.ap:not([hidden])'); p.classList.add('abre');
        v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 340, easing: 'ease-out', fill: 'forwards' });
        pic.animate([{ transform: 'translate(-50%,-50%)' }, { transform: 'translate(-50%,-50%) scale(1.25)' }], { duration: 340, easing: 'ease-out', fill: 'forwards' });
        setTimeout(function () { v.remove(); busy = false; }, 350);
      }, 640);
    }
    nav.classList.add('entra');
    $$('[data-app]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); launch(a); }); });
    window.addEventListener('hashchange', function () { open(location.hash.slice(1), true); });
    if (!open(location.hash.slice(1))) open(ps[0].id);
  }

  function init() {
    if (window.__arnau) return; if (!$('.site')) return; window.__arnau = true;
    document.documentElement.classList.add('js');
    [home, japan, map, network, posts, seen, lightbox, gallery, mapamundi, apps].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  }
  window.ArnauSite = { init: init };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
