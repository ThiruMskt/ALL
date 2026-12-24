/* ============================================================
   ORIEL — motion & interaction
   GSAP + ScrollTrigger + Lenis
   ============================================================ */
(function () {
  'use strict';

  var html    = document.documentElement;
  var REDUCE  = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE    = window.matchMedia('(hover:hover) and (pointer:fine)').matches;

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Sticky nav — native scroll, works with or without GSAP/Lenis. */
  var navEl = $('#nav');
  function syncNav() {
    if (navEl) navEl.classList.toggle('is-stuck', window.scrollY > 70);
  }
  window.addEventListener('scroll', syncNav, { passive: true });
  syncNav();

  /* Bail out gracefully: without GSAP the page renders statically. */
  if (!window.gsap || !window.ScrollTrigger) {
    html.classList.remove('js');
    wireBasics();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ----------------------------------------------------------
     Helpers
     ---------------------------------------------------------- */

  /* Wrap every word in <span class="w"><i>word</i></span> while
     preserving inline markup such as <em>. Returns the <i> nodes. */
  function splitWords(el) {
    var out = [];
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          if (!n.textContent.trim()) return;
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            var w = document.createElement('span'); w.className = 'w';
            var i = document.createElement('i'); i.textContent = p;
            w.appendChild(i); frag.appendChild(w); out.push(i);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') {
          walk(n);
        }
      });
    })(el);
    return out;
  }

  /* Group word nodes into visual lines (by viewport top). */
  function groupLines(els) {
    var lines = [], last = null;
    els.forEach(function (el) {
      var t = Math.round(el.getBoundingClientRect().top);
      if (last === null || Math.abs(t - last) > 3) { lines.push([]); last = t; }
      lines[lines.length - 1].push(el);
    });
    return lines;
  }

  /* ----------------------------------------------------------
     Smooth scroll
     ---------------------------------------------------------- */
  var lenis = null;
  if (!REDUCE && window.Lenis) {
    lenis = new Lenis({
      duration: 1.15,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  function scrollTo(target) {
    var el = typeof target === 'string' ? $(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -10, duration: 1.35 });
    else el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'start' });
  }

  /* ----------------------------------------------------------
     Navigation — sticky state + anchors
     ---------------------------------------------------------- */
  function wireBasics() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var el = $(id);
      if (!el) return;
      e.preventDefault();
      if (window.__lenis) window.__lenis.scrollTo(el, { offset: -10 });
      else el.scrollIntoView({ behavior: 'smooth' });
      closeMenu();
    });
  }

  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var el = $(id);
      if (!el) return;
      e.preventDefault();
      var wasOpen = menuOpen;
      if (wasOpen) closeMenu();
      setTimeout(function () { scrollTo(el); }, wasOpen ? 650 : 40);
    });
  });

  /* ----------------------------------------------------------
     Fullscreen index
     ---------------------------------------------------------- */
  var menu = $('#menu'), menuBtn = $('#menuBtn'), menuClose = $('#menuClose');
  var menuOpen = false, lastFocus = null;

  function openMenu() {
    if (menuOpen || !menu) return;
    menuOpen = true;
    lastFocus = document.activeElement;
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('menu-open');
    if (navEl) navEl.style.opacity = '0';   /* beat the loader's inline opacity */
    if (lenis) lenis.stop();

    if (REDUCE) {
      menu.hidden = false;
      menu.classList.add('is-open');
      if (menuClose) menuClose.focus();
      return;
    }

    /* set first-frame states before the panel becomes visible */
    gsap.set('.menu__bg', { scaleY: 0, transformOrigin: 'bottom' });
    gsap.set('.menu__t', { yPercent: 115 });
    gsap.set('.menu__eyebrow, .menu__close, .menu__n', { opacity: 0, y: 18 });
    gsap.set('.menu__fig', { clipPath: 'inset(100% 0 0 0)' });
    menu.hidden = false;

    gsap.timeline()
      .to('.menu__bg', { scaleY: 1, duration: .7, ease: 'power4.inOut' })
      .add(function () { menu.classList.add('is-open'); }, '-=.35')
      .to('.menu__t', { yPercent: 0, duration: .9, ease: 'power4.out', stagger: .07 }, '-=.35')
      .to('.menu__n', { opacity: 1, y: 0, duration: .6, ease: 'power3.out', stagger: .05 }, '<.1')
      .to('.menu__eyebrow', { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, '<.15')
      .to('.menu__close', { opacity: 1, duration: .4 }, '<.1')
      .to('.menu__fig', { clipPath: 'inset(0% 0 0 0)', duration: 1, ease: 'power4.inOut' }, '-=.85');

    setTimeout(function () { if (menuClose) menuClose.focus(); }, 400);
  }

  function closeMenu() {
    if (!menuOpen || !menu) return;
    menuOpen = false;
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    menu.classList.remove('is-open');

    var done = function () {
      menu.hidden = true;
      document.body.style.overflow = '';
      document.body.classList.remove('menu-open');
      if (navEl) navEl.style.opacity = '';
      if (lenis) lenis.start();
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };

    if (REDUCE) { done(); return; }

    gsap.timeline({ onComplete: done })
      .to('.menu__t', { yPercent: -115, duration: .5, ease: 'power3.in', stagger: .04 }, 0)
      .to('.menu__eyebrow, .menu__close, .menu__n',
          { opacity: 0, duration: .3, ease: 'power2.in' }, 0)
      .to('.menu__fig', { clipPath: 'inset(100% 0 0 0)', duration: .55, ease: 'power4.in' }, 0)
      .to('.menu__bg', { scaleY: 0, duration: .7, ease: 'power4.inOut' }, .18);
  }

  if (menuBtn) menuBtn.addEventListener('click', function () { menuOpen ? closeMenu() : openMenu(); });
  if (menuClose) menuClose.addEventListener('click', closeMenu);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ----------------------------------------------------------
     Custom cursor
     ---------------------------------------------------------- */
  if (FINE && !REDUCE) {
    html.classList.add('has-cursor');
    var cursor = $('#cursor');
    var dot  = $('.cursor__dot');
    var ring = $('.cursor__ring');
    var lbl  = $('.cursor__label');

    var dx = gsap.quickTo(dot,  'x', { duration: .10, ease: 'power3' });
    var dy = gsap.quickTo(dot,  'y', { duration: .10, ease: 'power3' });
    var rx = gsap.quickTo(ring, 'x', { duration: .55, ease: 'power3' });
    var ry = gsap.quickTo(ring, 'y', { duration: .55, ease: 'power3' });

    window.addEventListener('mousemove', function (e) {
      cursor.classList.add('is-seen');
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
    }, { passive: true });

    document.addEventListener('mouseover', function (e) {
      var t = e.target.closest && e.target.closest('[data-cursor], a, button');
      if (!t) return;
      cursor.classList.add('is-active');
      var text = t.getAttribute('data-cursor');
      lbl.textContent = text || '';
      lbl.style.display = text ? 'block' : 'none';
    });
    document.addEventListener('mouseout', function (e) {
      var t = e.target.closest && e.target.closest('[data-cursor], a, button');
      if (!t) return;
      var to = e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('[data-cursor], a, button');
      if (to) return;
      cursor.classList.remove('is-active');
    });
    document.addEventListener('mouseleave', function () { cursor.classList.add('is-hidden'); });
    document.addEventListener('mouseenter', function () { cursor.classList.remove('is-hidden'); });
  }

  /* ----------------------------------------------------------
     Marquees
     ---------------------------------------------------------- */
  if (!REDUCE) $$('.marquee__track').forEach(function (track) {
    var half = track.scrollWidth / 2;
    if (!half) return;
    gsap.to(track, {
      x: -half,
      duration: Math.max(18, half / 55),
      ease: 'none',
      repeat: -1
    });
  });

  /* ----------------------------------------------------------
     Services — floating thumbnail follows the cursor
     ---------------------------------------------------------- */
  if (FINE && !REDUCE) {
    var thumb = $('#svcThumb');
    if (thumb) {
      var timgs = $$('img', thumb);
      var tx = gsap.quickTo(thumb, 'left', { duration: .55, ease: 'power3' });
      var ty = gsap.quickTo(thumb, 'top',  { duration: .55, ease: 'power3' });

      window.addEventListener('mousemove', function (e) {
        tx(e.clientX); ty(e.clientY);
      }, { passive: true });

      $$('[data-svc]').forEach(function (row) {
        row.addEventListener('mouseenter', function () {
          var i = parseInt(row.getAttribute('data-img'), 10) || 0;
          timgs.forEach(function (im, k) { im.classList.toggle('is-on', k === i); });
          thumb.classList.add('is-on');
        });
        row.addEventListener('mouseleave', function () { thumb.classList.remove('is-on'); });
      });
    }
  }

  /* ----------------------------------------------------------
     Reveals — set up once webfonts have settled
     ---------------------------------------------------------- */
  function setupReveals() {

    /* --- plain fade/rise ------------------------------------ */
    $$('[data-reveal]').forEach(function (el) {
      gsap.from(el, {
        y: 32, opacity: 0, duration: 1.05, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });

    /* --- word-by-word line reveals -------------------------- */
    $$('[data-lines]').forEach(function (el) {
      var words = splitWords(el);
      if (!words.length) return;
      gsap.set(words, { yPercent: 135 });

      var lines = groupLines(words);
      var tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 87%', once: true }
      });
      lines.forEach(function (line, i) {
        tl.to(line, { yPercent: 0, duration: 1.05, ease: 'power4.out', stagger: 0.03 },
              i * 0.085);
      });
    });

    /* --- image mask reveals --------------------------------- */
    $$('.work__mask').forEach(function (mask) {
      gsap.to(mask, {
        clipPath: 'inset(0% 0 0 0)',
        duration: 1.4, ease: 'power4.inOut',
        scrollTrigger: { trigger: mask, start: 'top 88%', once: true }
      });
    });

    /* --- parallax photography -------------------------------- */
    $$('.work__mask img').forEach(function (img) {
      gsap.fromTo(img, { yPercent: -6 }, {
        yPercent: 6, ease: 'none',
        scrollTrigger: {
          trigger: img.parentElement,
          start: 'top bottom', end: 'bottom top', scrub: true
        }
      });
    });

    var cbg = $('.contact__bg img');
    if (cbg) {
      gsap.fromTo(cbg, { yPercent: -6 }, {
        yPercent: 6, ease: 'none',
        scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom top', scrub: true }
      });
    }

    /* --- project rows: subtle stagger ----------------------- */
    $$('.work').forEach(function (w) {
      var meta = w.querySelector('.work__meta');
      if (!meta) return;
      gsap.from(meta, {
        y: 26, opacity: 0, duration: .9, ease: 'power3.out',
        scrollTrigger: { trigger: w, start: 'top 82%', once: true }
      });
    });

    /* --- services rows -------------------------------------- */
    if ($('.svc-list')) {
      gsap.from('.svc', {
        y: 40, opacity: 0, duration: .9, ease: 'power3.out', stagger: .07,
        scrollTrigger: { trigger: '.svc-list', start: 'top 84%', once: true }
      });
    }

    /* --- project page: gallery captions + fact rows ---------- */
    $$('.pj-cap').forEach(function (el) {
      gsap.from(el, {
        y: 18, opacity: 0, duration: .8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true }
      });
    });
    if ($('.pj-facts')) {
      gsap.from('.pj-facts li', {
        y: 20, opacity: 0, duration: .7, ease: 'power3.out', stagger: .05,
        scrollTrigger: { trigger: '.pj-facts', start: 'top 88%', once: true }
      });
    }
    $$('.pj-next__mask').forEach(function (mask) {
      gsap.to(mask, {
        clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'power4.inOut',
        scrollTrigger: { trigger: mask, start: 'top 90%', once: true }
      });
    });

    ScrollTrigger.refresh();
  }

  /* ----------------------------------------------------------
     Loader  →  hero entrance
     ---------------------------------------------------------- */
  function heroTimeline() {
    var tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.to('.nav', { y: 0, opacity: 1, duration: .95 }, 0)
      .to('.hero__eyebrow', { y: 0, opacity: 1, duration: .95 }, .05)
      .to('.hero__title .mask > span', { yPercent: 0, duration: 1.2, stagger: .09 }, .12)
      .to('.hero__figMask', { clipPath: 'inset(0% 0 0 0)', duration: 1.35, ease: 'power4.inOut' }, .32)
      .to('.hero__figMask img', { scale: 1, duration: 1.8, ease: 'power3.out' }, .32)
      .to('.hero__aside', { y: 0, opacity: 1, duration: 1 }, .72)
      .to('.hero__fig figcaption', { y: 0, opacity: 1, duration: .85 }, .95)
      .to('.hero__rail > *', { y: 0, opacity: 1, duration: .8, stagger: .08 }, .9)
      .to('.hero__ghost', { opacity: 1, duration: 1.6, ease: 'power2.out' }, .8)
      .to('.grid-lines span', { scaleY: 1, duration: 1.3, ease: 'power3.inOut', stagger: .07 }, .55)
      .to('.rail__item', { opacity: 1, duration: .9, stagger: .14 }, 1.1);

    return tl;
  }

  function boot() {
    var loader    = $('#loader');
    var pctEl     = $('#loaderPct');
    var barEl     = $('.loader__bar i');
    var heroImg   = $('.hero__figMask img');
    var state     = { p: 0 };

    /* ---- initial states (hidden behind the loader) --------- */
    gsap.set('.nav', { y: -44, opacity: 0 });
    gsap.set('.hero__eyebrow', { y: 28, opacity: 0 });
    gsap.set('.hero__aside', { y: 30, opacity: 0 });
    gsap.set('.hero__fig figcaption', { y: 16, opacity: 0 });
    gsap.set('.hero__rail > *', { y: 20, opacity: 0 });
    gsap.set('.hero__title .mask > span', { yPercent: 135 });

    /* ---- loader progress ----------------------------------- */
    var progress = gsap.timeline()
      .to('.loader__logo', { opacity: 1, y: 0, duration: .8, ease: 'power3.out' }, 0)
      .to('.loader__word', { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, .18)
      .to(state, {
        p: 100, duration: 1.3, ease: 'power2.inOut',
        onUpdate: function () {
          var v = Math.round(state.p);
          if (pctEl) pctEl.textContent = (v < 10 ? '0' : '') + v;
          if (barEl) gsap.set(barEl, { scaleX: v / 100 });
        }
      }, .18);

    /* ---- wait for fonts + hero image (with a hard cap) ----- */
    var fonts = (document.fonts && document.fonts.ready)
      ? document.fonts.ready.catch(function () {}) : Promise.resolve();
    var imgReady = (heroImg && heroImg.complete)
      ? Promise.resolve()
      : (heroImg && heroImg.decode ? heroImg.decode().catch(function () {}) : Promise.resolve());
    var cap = new Promise(function (r) { setTimeout(r, 2800); });

    Promise.race([ Promise.all([progress, fonts, imgReady]), cap ]).then(function () {
      var tl = gsap.timeline();
      tl.to(['.loader__logo', '.loader__word'], { opacity: 0, y: -14, duration: .4, ease: 'power2.in' })
        .to(loader, { yPercent: -100, duration: .9, ease: 'power4.inOut' }, '-=.15')
        .set(loader, { display: 'none' })
        .add(heroTimeline(), '-=.5');

      /* reveals are ready once fonts have settled */
      fonts.then(function () { setupReveals(); });
    });
  }

  /* ----------------------------------------------------------
     Reduced motion — show everything, wire only what is needed
     ---------------------------------------------------------- */
  if (REDUCE) {
    var ld = $('#loader');
    if (ld) ld.style.display = 'none';
    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
    return;
  }

  boot();

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  window.__lenis = lenis;

})();
