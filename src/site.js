/* Mejora progresiva: sin este archivo todo el contenido y los enlaces siguen disponibles. */
(function () {
  'use strict';
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Portada: un día en cuatro cumbres. Un solo bucle mueve el sol, la cámara y la etiqueta y mezcla cielos y luces;
     todo persigue su destino con calma, así que se puede cambiar de montaña a medio camino sin saltos. */
  function home() {
    var c = $('.cima'); if (!c) return;
    var caps = $$('.cap4 a', c), sol = $('.sol', c), halo = $('.halo', c), astro = $('.astro', c), sierra = $('.sierra', c), rots = $$('.rot', c), den = $('.den', c), chip = $('.entra4', c), cielo = $$('.cielo i', c), foco = $$('.foco', c), disco = $$('.sol i', c), luces = $$('.halo i', c);
    /* x, y y tamaño del astro en cada momento; el 0 es el reposo */
    var D = [[57.4, 28, 1], [10, 46.5, 1.8], [31.4, 32.5, .8], [57.4, 29, 2.35], [84.5, 31, 1.3]];
    var w = [1, 0, 0, 0, 0], v = { x: D[0][0], y: D[0][1], k: 1, m: 0, z: 1, p: null, a: 0, hx: 0, hy: 0 }, ratX = 0, tx = 0, ty = 0, on = 0, raf = 0, last = 0, touch = false, T = [], espera = 0, L = [], G = {};
    function mide() { /* medidas en reposo, para no preguntar al navegador en cada fotograma */
      var a = window.innerWidth; G.w = c.offsetWidth; G.sw = astro.offsetWidth; G.sh = astro.offsetHeight; G.st = astro.offsetTop; G.d = sol.offsetWidth; G.rt = den.offsetTop; G.rh = den.offsetHeight; G.mov = a <= 820;
      L = [0, 1, 2, 3, 4].map(function (k) { return $$('.pal[data-k="' + k + '"] i', rots[0]).map(function (l) { return { e: l, x: l.offsetLeft + l.offsetWidth / 2, y: G.rt + l.offsetTop + l.offsetHeight / 2, h: l.offsetHeight / 2 }; }); });
    }
    function pan(k) { if (!G.mov) return 0; var max = G.sw - G.w; return -Math.max(0, Math.min(max, D[k][0] / 100 * G.sw - G.w * (k === 1 ? .3 : k === 4 ? .6 : .5))); }
    function pinta() {
      var s = 0, i, o;
      for (i = 0; i < 5; i++) { s += w[i]; if (i) cielo[i - 1].style.opacity = s ? (w[i] / s).toFixed(4) : 0; } /* mezcla exacta: nunca se cuela el fondo */
      cielo[4].style.opacity = (3 * w[3] * (1 - w[3])).toFixed(4); den.style.opacity = w[3].toFixed(4); /* entre el rojo y lo demás, un arrebol */
      for (i = 1; i < 5; i++) foco[i - 1].style.opacity = (w[0] * .78 + w[i] + (1 - w[0] - w[i]) * .2).toFixed(4);
      for (i = 1, o = w[0]; i < 5; i++) { o += w[i]; disco[i].style.opacity = o ? (w[i] / o).toFixed(4) : 0; }
      for (i = 0; i < 5; i++) luces[i].style.opacity = w[i].toFixed(4); /* cada astro se funde con el siguiente */
      var arco = v.a, X = v.x / 100 * G.sw, Y = (v.y - arco) / 100 * G.sh, mx = v.m * -9;
      sol.style.transform = 'translate3d(' + (X - .574 * G.sw).toFixed(2) + 'px,' + (Y - .28 * G.sh).toFixed(2) + 'px,0) scale(' + v.k.toFixed(4) + ')';
      halo.style.transform = 'translate3d(' + (X - .574 * G.sw).toFixed(2) + 'px,' + (Y - .28 * G.sh).toFixed(2) + 'px,0)';
      astro.style.transform = 'translate3d(' + v.p.toFixed(2) + 'px,0,0)';
      sierra.style.transform = 'translate3d(' + (v.p + v.m * 12).toFixed(2) + 'px,0,0) scale(' + v.z.toFixed(4) + ')';
      rots.forEach(function (r) { r.style.transform = 'translate3d(' + mx.toFixed(2) + 'px,0,0)'; });
      var cx = X + v.p, cy = Y + G.st, r = G.d / 2 * v.k, R = r + G.w * .13; /* dentro del disco, las letras cambian de tinta */
      den.style.clipPath = 'circle(' + r.toFixed(2) + 'px at ' + (cx - mx).toFixed(2) + 'px ' + (cy - G.rt).toFixed(2) + 'px)';
      L[on].forEach(function (l) { var dy = Math.max(0, Math.abs(l.y - cy) - l.h), q = Math.max(0, 1 - Math.hypot(l.x + mx - cx, dy * .55) / R); l.e.style.setProperty('--s', (q * q * (3 - 2 * q)).toFixed(3)); });
      chip.style.transform = 'translate3d(' + v.hx.toFixed(1) + 'px,' + v.hy.toFixed(1) + 'px,0)';
    }
    function paso(t) {
      var dt = Math.min(.05, (t - last) / 1000 || .016), quieto = true; last = t;
      function va(a, b, tau, eps) { var n = a + (b - a) * (1 - Math.exp(-dt / tau)); if (Math.abs(b - n) < eps) return b; quieto = false; return n; }
      for (var i = 0; i < 5; i++) w[i] = va(w[i], i === on ? 1 : 0, .42, .002);
      v.x = va(v.x, D[on][0], .48, .01); v.y = va(v.y, D[on][1], .5, .01); v.k = va(v.k, D[on][2], .5, .001);
      v.a = va(v.a, Math.min(9, Math.abs(D[on][0] - v.x) * .22), .3, .02);
      v.m = va(v.m, ratX, .6, .001); v.z = va(v.z, on ? 1.035 : 1, .7, .0001); v.p = va(v.p, pan(on), .42, .1);
      v.hx = va(v.hx, tx, .14, .1); v.hy = va(v.hy, ty, .14, .1);
      pinta(); raf = quieto ? 0 : requestAnimationFrame(paso);
    }
    function salta() { w = w.map(function (_, i) { return i === on ? 1 : 0; }); v.x = D[on][0]; v.y = D[on][1]; v.k = D[on][2]; v.p = pan(on); v.z = 1; v.a = 0; pinta(); }
    function anda() { if (calm.matches) { salta(); return; } if (!raf) { last = performance.now(); raf = requestAnimationFrame(paso); } }
    function light(k) { clearTimeout(espera); on = +k; c.dataset.on = k; caps.forEach(function (a) { a.classList.toggle('on', a.dataset.peak === String(k)); }); anda(); }
    function pronto(k, ms) { clearTimeout(espera); if (+k !== on) espera = setTimeout(function () { light(k); }, calm.matches ? 0 : ms); } /* un roce al pasar no cambia la escena */
    function stop() { T.forEach(clearTimeout); T = []; c.classList.remove('pase'); }
    function go(a, e) { /* la cámara se acerca a la montaña y entra en su página */
      if (a.dataset.va || e.metaKey || e.ctrlKey || e.shiftKey || e.button || calm.matches || /\.dc\.html$/.test(a.getAttribute('href'))) { delete a.dataset.va; return; }
      e.preventDefault(); if (c.classList.contains('sube')) return; stop(); light(a.dataset.peak); chip.classList.remove('ve');
      var k = +a.dataset.peak; $('.escena', c).style.transformOrigin = (D[k][0] / 100 * G.sw + pan(k)) + 'px ' + (G.st + G.sh * .5) + 'px'; c.classList.add('sube');
      var link = caps[k - 1]; setTimeout(function () { link.dataset.va = 1; link.click(); setTimeout(function () { c.classList.remove('sube'); }, 1200); }, 950);
    }
    window.addEventListener('pageshow', function (e) { if (e.persisted) { c.classList.remove('sube'); caps.forEach(function (a) { delete a.dataset.va; }); } });
    c.addEventListener('touchstart', function () { touch = true; }, { passive: true });
    $$('[data-peak]', c).forEach(function (a) {
      var mont = a.closest('.sierra');
      a.addEventListener('mouseenter', function () { if (touch || c.classList.contains('sube')) return; stop(); pronto(a.dataset.peak, 110); });
      a.addEventListener('focus', function () { if (!mont && a.matches(':focus-visible')) { stop(); light(a.dataset.peak); } });
      a.addEventListener('mousedown', function (e) { if (mont) e.preventDefault(); });
      a.addEventListener('dragstart', function (e) { e.preventDefault(); });
      a.addEventListener('click', function (e) { if (mont && touch && on !== +a.dataset.peak) { e.preventDefault(); stop(); light(a.dataset.peak); return; } go(a, e); });
      if (mont) {
        a.addEventListener('mousemove', function (e) {
          if (touch || c.classList.contains('sube')) return;
          var d = caps[a.dataset.peak - 1].dataset, b = c.getBoundingClientRect(), z = b.width / c.offsetWidth || 1;
          $('span', chip).textContent = d.hora; $('b', chip).textContent = d.nom + ' →';
          tx = (e.clientX - b.left) / z + 18; if (tx + chip.offsetWidth > c.offsetWidth - 10) tx -= chip.offsetWidth + 36; ty = (e.clientY - b.top) / z + 16;
          if (!chip.classList.contains('ve')) { v.hx = tx; v.hy = ty; chip.classList.add('ve'); } anda();
        });
        a.addEventListener('mouseleave', function () { chip.classList.remove('ve'); });
      }
    });
    c.addEventListener('mouseleave', function () { if (!c.classList.contains('sube')) { stop(); ratX = 0; pronto(0, 260); anda(); } });
    var x0 = null; c.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    c.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) { stop(); light(dx < 0 ? on % 4 + 1 : (on + 2) % 4 + 1); } }, { passive: true });
    function coloca() { mide(); v.p = pan(on); pinta(); }
    window.addEventListener('resize', coloca); coloca(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(coloca);
    if (calm.matches) return;
    c.classList.add('pase'); [1, 2, 3, 4, 0].forEach(function (k, i) { T.push(setTimeout(function () { light(k); if (!k) stop(); }, 900 + 2300 * i)); });
    if (window.matchMedia('(hover:hover)').matches) c.addEventListener('mousemove', function (e) { if (touch) return; ratX = e.clientX / window.innerWidth - .5; anda(); });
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
      $$('.net li', box).forEach(function (l) { l.hidden = b.dataset.c !== 'all' && l.dataset.c.indexOf(b.dataset.c) < 0; }); corta();
    }); });
    /* en el móvil salen 12 y un botón para ver el resto */
    var mov = window.matchMedia('(max-width:820px)'), todo = false, bt = document.createElement('button'), TX = { es: 'Ver las ', en: 'See all ', ja: 'すべて見る：' };
    bt.type = 'button'; bt.className = 'btn vermas'; $('.net', box).after(bt); bt.addEventListener('click', function () { todo = true; corta(); });
    function corta() { var v = $$('.net li', box).filter(function (l) { return !l.hidden; }), si = mov.matches && !todo && v.length > 15; $$('.net li', box).forEach(function (l) { l.classList.remove('mas'); }); if (si) v.slice(12).forEach(function (l) { l.classList.add('mas'); }); bt.hidden = !si; bt.style.display = si ? '' : 'none'; bt.textContent = (TX[(box.closest('[lang]') || document.documentElement).lang] || TX.es) + v.length; }
    mov.addEventListener('change', corta); corta();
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
      var ic = $('[data-app="' + k + '"]', nav); setTimeout(function () { ski(k === 'deporte' && !quiet); }, 0);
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
