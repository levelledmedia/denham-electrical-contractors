/*
 * Site behaviour (vanilla, no dependencies).
 * ?nostore in the URL makes the script ignore saved choices (used by automated checks so they never overwrite anything).
 */
(function () {
  var html = document.documentElement;
  var NOSTORE = /[?&]nostore\b/.test(location.search);
  var NOSAVE = NOSTORE || html.hasAttribute('data-final'); // the live site never reads or writes saved design picks
  function st(k, v) { if (NOSAVE) return; try { localStorage.setItem('wg-' + k, v); } catch (e) {} }
  function ld(k) { if (NOSAVE) return null; try { return localStorage.getItem('wg-' + k); } catch (e) { return null; } }
  var REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header ---------- */
  var header = document.querySelector('.site-header');
  function sc() { if (header) header.classList.toggle('scrolled', window.scrollY > 30); }
  sc();
  window.addEventListener('scroll', sc, { passive: true });
  var menu = document.querySelector('.menu'), nav = document.getElementById('nav');
  if (menu && nav) {
    menu.addEventListener('click', function () {
      var o = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', o);
    });
    // on a phone the Services link opens its list on the first tap (the list starts with "All services")
    nav.querySelectorAll('.dd > a').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (!window.matchMedia('(max-width:1020px)').matches) return;
        e.preventDefault();
        a.parentNode.classList.toggle('open');
      });
    });
  }

  /* ---------- "request callback" buttons: land just below the fixed header; on a phone go straight to the form itself ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="#quote"]');
    if (!a) return;
    var phone = window.matchMedia('(max-width:1020px)').matches;
    var forms = [].slice.call(document.querySelectorAll('#quote .qform')).filter(function (f) { return f.offsetParent !== null; });
    var t = (phone && forms[0]) || document.getElementById('quote');
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
  });

  /* ---------- variant switchers ---------- */
  function flipState(g, sec, v) {
    var fs = document.querySelector('.flipsw[data-flip-for="' + g + '"]');
    if (!fs || !sec) return;
    var act = sec.querySelector(':scope > .variant[data-v="' + v + '"]');
    fs.hidden = !(act && act.hasAttribute('data-flip'));
  }
  function mark(sw, v) {
    sw.querySelectorAll('button[data-v]').forEach(function (b) { b.classList.toggle('on', b.dataset.v === v); });
  }
  var defaults = {};
  try { defaults = JSON.parse(document.body.dataset.defaults || '{}'); } catch (e) {}
  document.querySelectorAll('.vsw[data-for]').forEach(function (sw) {
    var g = sw.dataset.for;
    var sec = g === 'hdr' ? null : document.querySelector('[data-vgroup="' + g + '"]');
    function apply(v) {
      if (g === 'hdr') {
        if ('abcd'.indexOf(v) < 0) v = defaults.hdr || 'a';
        document.body.dataset.header = v;
      } else if (sec) {
        if (!sec.querySelector(':scope > .variant[data-v="' + v + '"]')) v = defaults[g] || 'a';
        sec.querySelectorAll(':scope > .variant').forEach(function (x) { x.hidden = x.dataset.v !== v; });
        flipState(g, sec, v);
      }
      mark(sw, v);
    }
    apply(ld(g) || defaults[g] || 'a');
    sw.querySelectorAll('button[data-v]').forEach(function (b) {
      b.addEventListener('click', function () { st(g, b.dataset.v); apply(b.dataset.v); });
    });
  });
  document.querySelectorAll('.flipsw').forEach(function (fs) {
    var g = fs.dataset.flipFor;
    var sec = document.querySelector('[data-vgroup="' + g + '"]');
    var btn = fs.querySelector('[data-flip]');
    if (!sec || !btn) return;
    function setFlip(on) { sec.classList.toggle('flip', on); btn.classList.toggle('on', on); }
    var saved = ld('flip-' + g);
    if (saved !== null) setFlip(saved === '1'); else btn.classList.toggle('on', sec.classList.contains('flip'));
    btn.addEventListener('click', function () {
      var on = !sec.classList.contains('flip');
      st('flip-' + g, on ? '1' : '0');
      setFlip(on);
    });
  });
  document.querySelectorAll('.btnsw').forEach(function (bs) {
    var g = bs.dataset.btnFor;
    var sec = document.querySelector('[data-vgroup="' + g + '"]');
    var btn = bs.querySelector('[data-nobtn]');
    if (!sec || !btn) return;
    function setHide(on) { sec.classList.toggle('nobtn', on); btn.classList.toggle('on', !on); } // lit = buttons showing
    var saved = ld('nobtn-' + g);
    if (saved !== null) setHide(saved === '1'); else btn.classList.toggle('on', !sec.classList.contains('nobtn'));
    btn.addEventListener('click', function () {
      var on = !sec.classList.contains('nobtn');
      st('nobtn-' + g, on ? '1' : '0');
      setHide(on);
    });
  });
  // Switchers stay invisible until the pointer is near them.
  var last = 0;
  document.addEventListener('mousemove', function (e) {
    var n = Date.now();
    if (n - last < 40) return;
    last = n;
    document.querySelectorAll('.vsw-stack, .vsw[data-for]:not(.stacked)').forEach(function (s) {
      var r = s.getBoundingClientRect();
      s.classList.toggle('near', e.clientX > r.left - 130 && e.clientX < r.right + 30 && e.clientY > r.top - 80 && e.clientY < r.bottom + 30);
    });
  }, { passive: true });

  /* ---------- carousels ---------- */
  document.querySelectorAll('.car-ctl').forEach(function (ctl) {
    var v = ctl.closest('.variant');
    var car = v && v.querySelector('.car');
    if (!car) return;
    function step() { var c = car.children[0]; return c ? c.getBoundingClientRect().width + 20 : 400; }
    ctl.querySelector('.car-prev').addEventListener('click', function () { car.scrollBy({ left: -step(), behavior: 'smooth' }); });
    ctl.querySelector('.car-next').addEventListener('click', function () { car.scrollBy({ left: step(), behavior: 'smooth' }); });
  });

  /* ---------- reviews band on touch screens: drifts along by itself until the visitor touches it, then they are in control ---------- */
  var touchLike = window.matchMedia && matchMedia('(hover: none), (max-width: 1020px)');
  document.querySelectorAll('.marquee').forEach(function (m) {
    var cards = m.querySelectorAll('.review');
    if (!touchLike || !touchLike.matches || REDUCED || cards.length < 2) return;
    var half = cards[cards.length / 2].offsetLeft - cards[0].offsetLeft; // the track holds two identical copies
    var pos = 0, last = 0, stopped = false;
    function stop() { stopped = true; }
    ['touchstart', 'pointerdown', 'wheel', 'keydown'].forEach(function (ev) { m.addEventListener(ev, stop, { passive: true }); });
    function tick(t) {
      if (stopped) return;
      if (last) { pos += Math.min(t - last, 60) * 0.018; if (pos >= half) pos -= half; m.scrollLeft = pos; }
      last = t;
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });

  /* ---------- auto-rotating single reviews ---------- */
  document.querySelectorAll('[data-rot]').forEach(function (rot) {
    var v = rot.closest('.variant') || rot.parentNode;
    var slides = [].slice.call(rot.children);
    var dots = v.querySelector('.rot-dots');
    var bar = v.querySelector('.rbar');
    var i = 0, paused = false, iv = 6500;
    if (dots) {
      slides.forEach(function (_, k) {
        var b = document.createElement('button');
        b.setAttribute('aria-label', 'Review ' + (k + 1));
        b.addEventListener('click', function () { go(k); });
        dots.appendChild(b);
      });
    }
    function go(k) {
      i = (k + slides.length) % slides.length;
      slides.forEach(function (s, j) { s.classList.toggle('on', j === i); });
      if (dots) [].forEach.call(dots.children, function (b, j) { b.classList.toggle('on', j === i); });
      if (bar) {
        bar.style.transition = 'none';
        bar.style.width = '0';
        void bar.offsetWidth;
        if (!REDUCED) { bar.style.transition = 'width ' + iv + 'ms linear'; bar.style.width = '100%'; }
      }
    }
    // Swipe left/right on touch screens to move between reviews.
    var tx = null;
    rot.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; paused = true; }, { passive: true });
    rot.addEventListener('touchend', function (e) {
      if (tx !== null) { var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); }
      tx = null; paused = false;
    });
    rot.addEventListener('mouseenter', function () { paused = true; });
    rot.addEventListener('mouseleave', function () { paused = false; });
    go(0);
    if (!REDUCED) setInterval(function () { if (!paused && !v.hidden) go(i + 1); }, iv);
  });

  /* ---------- Our Work mosaic: two balanced columns, filters, show more ---------- */
  document.querySelectorAll('[data-gallery]').forEach(function (g) {
    var step = parseInt(g.dataset.step || '8', 10), limit = step, tag = 'all';
    var pool = g.querySelector('.mgrid');
    var items = [].slice.call(pool.children);
    var cols = document.createElement('div'); cols.className = 'mcols';
    var n = parseInt(g.dataset.cols || '2', 10), cs = [];
    if (window.innerWidth < 700) n = Math.min(n, 2);
    for (var k = 0; k < n; k++) { var c = document.createElement('div'); c.className = 'mcol'; cols.appendChild(c); cs.push(c); }
    g.insertBefore(cols, pool); g.classList.add('ready');
    var root = g.parentNode, more = root.querySelector('[data-more]'), filters = root.querySelectorAll('.filters button');
    function render() {
      var match = items.filter(function (it) { return tag === 'all' || it.dataset.tags.split(' ').indexOf(tag) > -1; });
      var show = match.slice(0, limit);
      items.forEach(function (it) { if (show.indexOf(it) < 0) pool.appendChild(it); });
      var h = cs.map(function () { return 0; });
      show.forEach(function (it) {
        var i = h.indexOf(Math.min.apply(null, h));
        cs[i].appendChild(it);
        h[i] += parseFloat(it.dataset.r || '0.75') + 0.02;
      });
      if (more) more.hidden = match.length <= limit;
    }
    filters.forEach(function (b) {
      b.addEventListener('click', function () {
        filters.forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on'); tag = b.dataset.f; limit = step; render();
      });
    });
    if (more) more.addEventListener('click', function () { limit += step; render(); });
    render();
  });


  /* ---------- GoHighLevel form: size the frame to whatever form is in it, whatever its fields: the embed reports its content height but under-counts the last row by about a dozen pixels, so add a small fixed allowance (no per-form measuring) and never show an inner scrollbar ---------- */
  /* ---------- GoHighLevel form: every copy is sized from its OWN content and shows a placeholder until the form is really drawn ----------
     The embed reports its content height by postMessage once the form has rendered. We match each message to the frame that sent it (e.source),
     so no copy ever carries another copy's height (that was the source of uneven gaps under the button). */
  // Maps: start loading a moment after the page is ready, and at the latest when one is within a few screens, so they are drawn before anyone scrolls to them.
  var maps = [].slice.call(document.querySelectorAll('iframe[data-src]'));
  var loadMaps = function () { maps.forEach(function (f) { if (f.dataset.src) { f.src = f.dataset.src; f.removeAttribute('data-src'); } }); };
  if (maps.length) {
    var go = function () { (window.requestIdleCallback || function (fn) { setTimeout(fn, 300); })(loadMaps); };
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go);
    if ('IntersectionObserver' in window) { var mo = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { loadMaps(); mo.disconnect(); } }, { rootMargin: '2500px 0px' }); maps.forEach(function (f) { mo.observe(f); }); }
  }
  var ghl = [].slice.call(document.querySelectorAll('.ghl-form iframe'));
  if (ghl.length) {
    var PAD = 10, known = 0;
    var setH = function (fr, h) { fr._want = (h + PAD) + 'px'; fr.style.setProperty('height', fr._want, 'important'); };
    var ready = function (fr) { var c = fr.closest('.ghl-clip'); if (c) c.classList.remove('is-loading'); };
    window.addEventListener('message', function (e) {
      if (typeof e.data !== 'string' || e.data.indexOf('[iFrameSizer]') !== 0) return;
      var h = parseInt(e.data.slice(13).split(':')[1], 10);
      if (!h) return;
      var fr = ghl.filter(function (f) { return f.contentWindow === e.source; })[0];
      if (!fr) return;
      fr._own = h; if (h > 200) known = h;
      setH(fr, h);
      if (h > 200) ready(fr);
    });
    // a copy that was hidden when the page loaded (another hero variant) borrows the last known height until it reports its own
    document.addEventListener('click', function (e) { if (e.target.closest('.vsw') && known) setTimeout(function () { ghl.forEach(function (x) { if (!x._own) setH(x, known); }); }, 30); });
    ghl.forEach(function (fr) {
      setTimeout(function () { ready(fr); }, 12000); // never leave the placeholder up for ever if the embed is blocked
      // the embed script rewrites the frame's style and scrolling attribute on its own timers: put our values back
      new MutationObserver(function () {
        if (fr.getAttribute('scrolling') !== 'no') fr.setAttribute('scrolling', 'no');
        if (fr._want && (fr.style.getPropertyValue('height') !== fr._want || fr.style.getPropertyPriority('height') !== 'important')) fr.style.setProperty('height', fr._want, 'important');
      }).observe(fr, { attributes: true, attributeFilter: ['scrolling', 'style'] });
    });
  }


  /* ---------- related photos: never repeat a picture already shown in the intro or the "more" section (whichever variant is chosen) ---------- */
  function dedupePhotos() {
    var used = {};
    document.querySelectorAll('.si-img img, .sm-rows .ph img, .sm-sticky .pics img').forEach(function (i) { if (i.offsetParent !== null) used[i.getAttribute('src')] = 1; });
    document.querySelectorAll('[data-vgroup="svphotos"] > .variant').forEach(function (v) {
      var imgs = [].slice.call(v.querySelectorAll('img'));
      imgs.forEach(function (im) { im.hidden = !!used[im.getAttribute('src')]; });
      var sec = v.querySelector('section'); if (sec) sec.hidden = !imgs.some(function (im) { return !im.hidden; });
    });
  }
  dedupePhotos();
  document.addEventListener('click', function (e) { if (e.target.closest('.vsw')) setTimeout(dedupePhotos, 60); });

  /* ---------- photo viewer: click a photo and it fades up in a clean full-screen view (arrows, swipe, Esc) ---------- */
  var ZOOM = '.mosaic .mi img, .photo-row img, .ph-feature img, .ph-stack img, .sm-rows .ph img, .sm-sticky .pics img';
  var zdlg = null, zlist = [], zi = 0, zthumb = null;
  function zVisible(im) { return im.offsetParent !== null && im.getBoundingClientRect().width > 0; }
  function zBuild() {
    zdlg = document.createElement('dialog'); zdlg.className = 'zoom-dlg'; zdlg.setAttribute('aria-label', 'Photo viewer');
    zdlg.innerHTML = '<img alt=""><button type="button" class="z-x" aria-label="Close">&times;</button><button type="button" class="z-n z-prev" aria-label="Previous photo">&#8249;</button><button type="button" class="z-n z-next" aria-label="Next photo">&#8250;</button><span class="z-ct"></span>';
    document.body.appendChild(zdlg);
    zdlg.addEventListener('click', function (e) { if (!e.target.closest('.z-n') ) zClose(); });
    zdlg.querySelector('.z-prev').addEventListener('click', function (e) { e.stopPropagation(); zGo(-1); });
    zdlg.querySelector('.z-next').addEventListener('click', function (e) { e.stopPropagation(); zGo(1); });
    zdlg.addEventListener('cancel', function (e) { e.preventDefault(); zClose(); });
    zdlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') zGo(-1); else if (e.key === 'ArrowRight') zGo(1); });
    var sx = null;
    zdlg.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    zdlg.addEventListener('touchend', function (e) { if (sx === null) return; var d = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(d) > 50) zGo(d < 0 ? 1 : -1); }, { passive: true });
  }
  function zShow(first) {
    var src = zlist[zi], big = zdlg.querySelector('img');
    big.src = src.currentSrc || src.src; big.alt = src.alt || '';
    zdlg.querySelector('.z-ct').textContent = zlist.length > 1 ? (zi + 1) + ' / ' + zlist.length : '';
    zdlg.classList.toggle('single', zlist.length < 2);
    // opening is a CSS animation (fade and small scale, no travel); moving between photos is a quick cross-fade
    if (!first && !REDUCED && big.animate) big.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
  }
  function zGo(d) { zi = (zi + d + zlist.length) % zlist.length; zthumb = zlist[zi]; zShow(false); }
  function zClose() {
    if (!zdlg || !zdlg.open || zdlg.classList.contains('out')) return;
    var done = function () { zdlg.close(); zdlg.classList.remove('out'); if (zthumb) zthumb.focus({ preventScroll: true }); };
    if (REDUCED) { done(); return; }
    zdlg.classList.add('out');
    setTimeout(done, 190);
  }
  function zOpen(im) {
    var scope = im.closest('.mosaic-wrap, .photo-row, .ph-feature, .ph-stack, .sm-rows, .sm-sticky') || document;
    zlist = [].slice.call(scope.querySelectorAll(ZOOM)).filter(zVisible);
    if (!zlist.length) zlist = [im];
    zi = Math.max(0, zlist.indexOf(im)); zthumb = im;
    if (!zdlg) zBuild();
    zdlg.showModal(); zShow(true);
  }
  document.addEventListener('click', function (e) {
    var im = e.target.closest && e.target.closest(ZOOM);
    if (im && im.tagName === 'IMG') { e.preventDefault(); zOpen(im); }
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches(ZOOM)) { e.preventDefault(); zOpen(e.target); }
  });
  document.querySelectorAll(ZOOM).forEach(function (im) { im.setAttribute('tabindex', '0'); im.setAttribute('role', 'button'); im.classList.add('zoomable'); });
  new MutationObserver(function () { document.querySelectorAll(ZOOM).forEach(function (im) { if (!im.classList.contains('zoomable')) { im.setAttribute('tabindex', '0'); im.setAttribute('role', 'button'); im.classList.add('zoomable'); } }); }).observe(document.body, { childList: true, subtree: true });

  /* ---------- "open now" label (contact hours) ---------- */
  document.querySelectorAll('[data-open-now]').forEach(function (el) {
    var hours = {};
    try { hours = JSON.parse(el.dataset.hours || '{}'); } catch (e) {}
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    var get = function (t) { return parts.filter(function (p) { return p.type === t; })[0].value; };
    var dayIdx = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[get('weekday')];
    var now = parseInt(get('hour'), 10) + parseInt(get('minute'), 10) / 60;
    var h = hours[dayIdx];
    var open = !!h && now >= h[0] && now < h[1];
    el.textContent = open ? 'Open now' : 'Closed now';
    el.classList.toggle('is-open', open);
  });

  /* ---------- highlight today in the seven-day hours strip ---------- */
  var days = document.querySelectorAll('.days > [data-day]');
  if (days.length) {
    var tn = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short' }).format(new Date());
    days.forEach(function (d) { d.classList.toggle('today', d.dataset.day === tn); });
  }


  /* ---------- reviews: clamp long text, click opens the full review ---------- */
  var dlg = document.getElementById('rev-dlg'), ldlg = document.getElementById('loc-dlg');
  var esc = function (t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  function initReviews() {
    document.querySelectorAll('.review, .rev-slide').forEach(function (card) {
      var q = card.querySelector('blockquote');
      if (!q) return;
      card.classList.add('clk');
      if (!q.dataset.full) q.dataset.full = q.textContent.trim();
      var full = q.dataset.full;
      q.style.flex = 'none';                                    // measure the text itself, not the stretched flex box
      q.classList.remove('fit'); q.textContent = full;
      var cs = getComputedStyle(q), lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.5;
      var max = Math.round(lh * (card.classList.contains('review') ? 6 : 5)) + 2;
      q.classList.add('fit');                                   // measure unclamped
      if (q.scrollHeight <= max) { card.classList.remove('trunc'); q.style.flex = ''; return; }
      var words = full.split(/\s+/), lo = 1, hi = words.length - 1;
      while (lo < hi) {                                         // longest text that fits
        var mid = (lo + hi + 1) >> 1;
        q.innerHTML = esc(words.slice(0, mid).join(' '));
        if (q.scrollHeight <= max) lo = mid; else hi = mid - 1;
      }
      q.innerHTML = esc(words.slice(0, lo).join(' '));
      card.classList.add('trunc'); q.style.flex = '';
    });
  }
  function openReview(card) {
    if (!dlg || !dlg.showModal) return;
    dlg.querySelector('blockquote').textContent = card.querySelector('blockquote').dataset.full;
    dlg.querySelector('cite').innerHTML = card.querySelector('cite').innerHTML;
    dlg.showModal();
  }
  document.addEventListener('click', function (e) {
    var card = e.target.closest && e.target.closest('.review.clk, .rev-slide.clk');
    if (card) { openReview(card); return; }
    var rv = e.target.closest && e.target.closest('[data-review]');
    if (rv && ldlg && ldlg.showModal) { e.preventDefault(); ldlg.showModal(); return; }
    [dlg, ldlg].forEach(function (d) { if (d && d.open && (e.target === d || e.target.closest('.rev-x'))) d.close(); });
    var tb = e.target.closest && e.target.closest('.ddm-tabs button');
    if (tb) { var m = tb.closest('.ddm-c'); m.querySelectorAll('.ddm-tabs button').forEach(function (b) { b.classList.toggle('on', b === tb); }); m.querySelectorAll('.ddm-pane').forEach(function (p) { p.hidden = p.dataset.pane !== tb.dataset.tab; }); }
  });
  initReviews();
  window.addEventListener('load', initReviews);
  window.addEventListener('resize', function () { clearTimeout(initReviews._t); initReviews._t = setTimeout(initReviews, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(initReviews);

  /* ---------- motion: one gentle fade-and-rise as sections scroll into view ---------- */
  var ANIM = document.body.hasAttribute('data-anim') && !REDUCED && !NOSTORE && !/[?&]noanim\b/.test(location.search) && 'IntersectionObserver' in window;
  if (!ANIM) document.body.removeAttribute('data-anim');
  /* hero entrance: photo settles, headline rises line by line, the rest fades up (same on every hero) */
  function splitLines(el) {
    var original = el.innerHTML, words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ');
    var spans = [].slice.call(el.querySelectorAll('.w')), lines = [], top = null;
    spans.forEach(function (sp) { var t = sp.offsetTop; if (top === null || Math.abs(t - top) > 3) { lines.push([]); top = t; } lines[lines.length - 1].push(sp.textContent); });
    el.innerHTML = lines.map(function (l, i) { return '<span class="ln"><span class="li" style="--i:' + i + '">' + l.join(' ') + '</span></span>'; }).join('');
    return { original: original, count: lines.length };
  }
  var heroes = document.querySelectorAll('.hero, .page-hero');
  if (!ANIM) {
    heroes.forEach(function (h) { h.classList.add('in'); });
  } else if (heroes.length) {
    var runHero = function () {
      var h1 = document.querySelector('.variant:not([hidden]) .hero h1, .variant:not([hidden]) .page-hero h1') || document.querySelector('.page-hero h1'), info = null;
      if (h1) { try { info = splitLines(h1); } catch (e) { info = null; } h1.classList.add('split-ready'); }
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        if (h1 && info) { h1.classList.add('split-go'); setTimeout(function () { h1.classList.remove('split-go'); h1.innerHTML = info.original; }, 1400 + info.count * 120); }
        heroes.forEach(function (x) { x.classList.add('in'); });
      }); });
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(runHero); else runHero();
  }
  if (ANIM) {
    var targets = [];
    document.querySelectorAll('main section:not(.hero):not(.page-hero) > .wrap, main section:not(.hero):not(.page-hero) > .wrap > *').forEach(function (el) {
      if (el.matches('.wrap') && el.children.length > 0) return;   // animate the container's children, not the container
      targets.push(el);
    });
    document.querySelectorAll('main section:not(.hero):not(.page-hero) > .wrap').forEach(function (w) {
      Array.prototype.forEach.call(w.children, function (el, i) { el.style.setProperty('--rvd', Math.min(i, 3) * 0.08 + 's'); });
    });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0, rootMargin: '0px 0px -6% 0px' });   // threshold 0: a tall block (a gallery) reveals as soon as its top enters, never waits for a share of its height
    targets.forEach(function (el) { el.setAttribute('data-rv', ''); io.observe(el); });
    // anything already on screen at load shows straight away (no empty first screen waiting for a scroll)
    requestAnimationFrame(function () { targets.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < window.innerHeight * 0.94 && r.bottom > 0) { el.classList.add('in'); io.unobserve(el); } }); });
  }


  /* ---------- accordions: short height + fade animation on every <details> ---------- */
  document.querySelectorAll('details').forEach(function (d) {
    var sum = d.querySelector('summary');
    if (!sum) return;
    if (d.open) d.setAttribute('data-open', '');
    if (REDUCED || !d.animate) { sum.addEventListener('click', function () { d.toggleAttribute('data-open'); }); return; }
    sum.addEventListener('click', function (e) {
      e.preventDefault();
      if (d._a) d._a.cancel();
      var opening = !d.open, start = d.offsetHeight, body = [].slice.call(d.children).filter(function (c) { return c !== sum; });
      d.style.overflow = 'hidden';
      if (opening) { d.open = true; d.setAttribute('data-open', ''); } else { d.removeAttribute('data-open'); }
      var end = opening ? d.offsetHeight : sum.offsetHeight;
      d._a = d.animate({ height: [start + 'px', end + 'px'] }, { duration: 340, easing: 'cubic-bezier(.2,.7,.2,1)' });
      body.forEach(function (c) { c.animate({ opacity: opening ? [0, 1] : [1, 0] }, { duration: 260, easing: 'ease-out', delay: opening ? 60 : 0, fill: 'backwards' }); });
      var a = d._a;
      a.finished.then(function () { if (!opening) d.open = false; d.style.overflow = ''; if (d._a === a) d._a = null; }, function () {});
    });
  });


  /* ---------- global style panel (design mode only) ---------- */
  var stp = document.querySelector('.vsw-style');
  if (stp) {
    var SK = ['font', 'corners', 'mood', 'hicon', 'btn', 'ddm'];
    SK.forEach(function (k) { var v = ld('style2-' + k); if (v) html.dataset[k] = v; });
    var stRead = function () {
      stp.querySelectorAll('.st-row button').forEach(function (b) { b.classList.toggle('on', html.dataset[b.dataset.k] === b.dataset.v); });
    };
    stp.querySelector('.st-toggle').addEventListener('click', function () { var b = stp.querySelector('.st-body'); b.hidden = !b.hidden; });
    // closes when you click anywhere else or press Esc
    document.addEventListener('click', function (e) { if (!stp.contains(e.target)) stp.querySelector('.st-body').hidden = true; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') stp.querySelector('.st-body').hidden = true; });
    stp.addEventListener('click', function (e) {
      var b = e.target.closest('.st-row button'); if (!b) return;
      html.dataset[b.dataset.k] = b.dataset.v; st('style2-' + b.dataset.k, b.dataset.v); stRead();
    });
    stRead();
  }

})();
