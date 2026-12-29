/* KC Fotography — Design 2: NOIR interactions */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasG = typeof window.gsap !== 'undefined';
  var hasST = hasG && typeof window.ScrollTrigger !== 'undefined';
  if (hasST) gsap.registerPlugin(ScrollTrigger);

  $('#yr').textContent = new Date().getFullYear();

  /* ---------- preloader ---------- */
  var pre = $('#pre');
  function killPre() {
    document.body.classList.remove('loading');
    if (!pre) return;
    pre.classList.add('gone');
    setTimeout(function () { if (pre.parentNode) pre.parentNode.removeChild(pre); }, 700);
  }
  if (calm || !hasG) { killPre(); }
  else {
    gsap.timeline({ onComplete: killPre })
      .from('.pre-brand', { opacity: 0, y: 24, duration: .6 })
      .to('.pre-line i', { scaleX: 1, duration: .85, ease: 'power2.inOut' }, '-=.25')
      .from('.pre-cap', { opacity: 0, duration: .4 }, '-=.5')
      .to('.pre-in', { opacity: 0, y: -18, duration: .35 }, '+=.2');
    setTimeout(killPre, 4200);
  }

  /* ---------- ticker ---------- */
  var tk = $('#tick');
  if (tk) {
    tk.innerHTML = tk.innerHTML + tk.innerHTML;
    if (hasG && !calm) {
      gsap.to(tk, { xPercent: -50, duration: 34, ease: 'none', repeat: -1 });
    }
  }

  /* ---------- header ---------- */
  var hd = $('#hd');
  function head() { if (hd) hd.classList.toggle('sc', window.scrollY > 40); }
  head();
  window.addEventListener('scroll', head, { passive: true });

  /* ---------- overlay menu ---------- */
  var mtg = $('#mtg'), ovl = $('#ovl'), open = false;
  function setMenu(o) {
    open = o;
    ovl.classList.toggle('open', o);
    ovl.setAttribute('aria-hidden', String(!o));
    mtg.setAttribute('aria-expanded', String(o));
    mtg.classList.toggle('on', o);
    mtg.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('lock', o);
    if (o) { var a = ovl.querySelector('a'); if (a) a.focus({ preventScroll: true }); }
  }
  if (mtg) {
    mtg.addEventListener('click', function () { setMenu(!open); });
    $$('.ovl a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    window.addEventListener('resize', function () { if (innerWidth > 900 && open) setMenu(false); });
  }

  /* ---------- anchors ---------- */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var t = document.getElementById(id.slice(1));
      if (!t) return;
      e.preventDefault();
      if (open) setMenu(false);
      var top = t.getBoundingClientRect().top + window.scrollY - (hd ? hd.offsetHeight - 1 : 70);
      window.scrollTo({ top: Math.max(0, top), behavior: calm ? 'auto' : 'smooth' });
      history.replaceState(null, '', id);
    });
  });

  /* ---------- active nav ---------- */
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        $$('.lnk a').forEach(function (l) {
          l.classList.toggle('act', l.getAttribute('href') === '#' + e.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    ['work', 'services', 'process', 'pricing', 'contact'].forEach(function (id) {
      var el = document.getElementById(id); if (el) obs.observe(el);
    });
  }

  /* ---------- reveal ---------- */
  var rvs = $$('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .1, rootMargin: '0px 0px -4% 0px' });
    rvs.forEach(function (el, i) { el.style.setProperty('--d', (i % 5) * 0.07 + 's'); io.observe(el); });
  } else { rvs.forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- counters ---------- */
  var nums = $$('[data-count]');
  function runCount(el) {
    var end = parseFloat(el.dataset.count), div = parseFloat(el.dataset.div || 1),
      suf = el.dataset.suffix || '', t0 = null, dur = 1500;
    var dec = div !== 1 || end % 1 !== 0;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      var v = end * e / div;
      el.textContent = (dec ? v.toFixed(1) : Math.round(v)) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { runCount(e.target); cio.unobserve(e.target); } });
    }, { threshold: .5 });
    nums.forEach(function (n) { cio.observe(n); });
  } else { nums.forEach(runCount); }

  /* ---------- gallery filter ---------- */
  var fbtns = $$('.filt button'), items = $$('.it');
  fbtns.forEach(function (b) {
    b.addEventListener('click', function () {
      fbtns.forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      var f = b.dataset.f;
      items.forEach(function (it) {
        var show = f === 'all' || it.dataset.c === f;
        it.classList.toggle('hide', !show);
        if (show && hasG && !calm) {
          gsap.fromTo(it, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .5, overwrite: true });
        }
      });
      if (hasST) ScrollTrigger.refresh();
    });
  });

  /* ---------- lightbox ---------- */
  var lb = $('#lb'), lbimg = $('#lbimg'), lbcap = $('#lbcap'), lbcn = $('#lbcn');
  var shots = items.map(function (it) {
    var img = it.querySelector('img'), cap = it.querySelector('figcaption');
    return {
      src: img.getAttribute('src').replace('-t.webp', '-f.webp'),
      alt: img.getAttribute('alt') || '',
      cap: cap ? cap.querySelector('span').textContent + ' — ' + cap.querySelector('em').textContent : ''
    };
  });
  var li = 0, lbLast = null;
  function showLb(n) {
    li = (n + shots.length) % shots.length;
    var s = shots[li];
    lbimg.style.opacity = 0;
    var im = new Image();
    im.onload = function () { lbimg.src = s.src; lbimg.alt = s.alt; lbimg.style.opacity = 1; };
    im.src = s.src;
    lbcap.textContent = s.cap;
    lbcn.textContent = (li + 1) + ' / ' + shots.length;
  }
  function openLb(n) {
    lbLast = document.activeElement;
    showLb(n);
    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lb-lock');
    $('.lb-x').focus({ preventScroll: true });
  }
  function closeLb() {
    lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lb-lock');
    if (lbLast) lbLast.focus();
  }
  items.forEach(function (it, i) {
    it.querySelector('button').addEventListener('click', function () { openLb(i); });
  });
  $('[data-lbx]').addEventListener('click', closeLb);
  $('[data-lbp]').addEventListener('click', function () { showLb(li - 1); });
  $('[data-lbn]').addEventListener('click', function () { showLb(li + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (lb.classList.contains('open')) closeLb();
      else if (open) setMenu(false);
      return;
    }
    if (!lb.classList.contains('open')) return;
    if (e.key === 'ArrowRight') showLb(li + 1);
    if (e.key === 'ArrowLeft') showLb(li - 1);
  });

  /* ---------- service hover peek ---------- */
  var peek = $('#peek');
  if (peek && matchMedia('(hover:hover) and (min-width:901px)').matches) {
    var px = 0, py = 0, cx = 0, cy = 0, raf = null, on = false;
    function loop() {
      cx += (px - cx) * .14; cy += (py - cy) * .14;
      peek.style.left = cx + 'px'; peek.style.top = cy + 'px';
      raf = on ? requestAnimationFrame(loop) : null;
    }
    $$('#srv li').forEach(function (li2) {
      li2.addEventListener('mouseenter', function () {
        peek.src = li2.dataset.img; peek.classList.add('on'); on = true;
        if (!raf) raf = requestAnimationFrame(loop);
      });
      li2.addEventListener('mouseleave', function () {
        peek.classList.remove('on'); on = false;
      });
      li2.addEventListener('mousemove', function (e) { px = e.clientX + 150; py = e.clientY; });
    });
  }

  /* ---------- FAQ ---------- */
  $$('.fq').forEach(function (f) {
    var b = f.querySelector('.q'), a = f.querySelector('.a');
    b.addEventListener('click', function () {
      var isOpen = f.classList.contains('on');
      $$('.fq').forEach(function (x) {
        x.classList.remove('on');
        x.querySelector('.q').setAttribute('aria-expanded', 'false');
        x.querySelector('.a').style.height = '0px';
      });
      if (!isOpen) {
        f.classList.add('on');
        b.setAttribute('aria-expanded', 'true');
        a.style.height = a.scrollHeight + 'px';
      }
    });
  });
  window.addEventListener('resize', function () {
    var f = $('.fq.on'); if (f) f.querySelector('.a').style.height = f.querySelector('.a').scrollHeight + 'px';
  });

  /* ---------- GSAP ---------- */
  if (hasG && !calm) {
    gsap.defaults({ ease: 'power3.out' });

    // hero
    var lines = $$('.hero h1 span');
    lines.forEach(function (s) { s.innerHTML = '<i>' + s.innerHTML + '</i>'; });
    var tl = gsap.timeline({ delay: .35 });
    tl.from('.hero .eyebrow', { opacity: 0, y: 16, duration: .7 })
      .from('.hero h1 span > i', { yPercent: 112, duration: 1.15, stagger: .1, ease: 'power4.out' }, '-=.4')
      .from('.hero .lede', { opacity: 0, y: 24, duration: .85 }, '-=.65')
      .fromTo('.hero-btns .btn', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .7, stagger: .09 }, '-=.6')
      .from('.hero-meta > div', { opacity: 0, y: 22, duration: .7, stagger: .08 }, '-=.5')
      .from('.hero-col .hc', { opacity: 0, scale: 1.08, duration: 1.3, stagger: .12, ease: 'power2.out' }, .15)
      .from('.hero-badge', { opacity: 0, y: 18, duration: .7 }, '-=.5')
      .from('.hero-scroll', { opacity: 0, duration: .6 }, '-=.4');

    if (hasST) {
      gsap.to('.hero-col', {
        yPercent: -7, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
      });
      gsap.to('.cine-media', {
        yPercent: 12, ease: 'none',
        scrollTrigger: { trigger: '.cine', start: 'top bottom', end: 'bottom top', scrub: 1.1 }
      });
      gsap.from('.cine-body > *', {
        opacity: 0, y: 54, stagger: .12, duration: 1.1,
        scrollTrigger: { trigger: '.cine', start: 'top 62%', once: true }
      });
      gsap.from('.ft-mark', {
        yPercent: 40, opacity: 0, duration: 1.3,
        scrollTrigger: { trigger: '.ft', start: 'top 88%', once: true }
      });
      addEventListener('load', function () { ScrollTrigger.refresh(); });
    }
  } else {
    document.body.classList.remove('loading');
  }
})();
