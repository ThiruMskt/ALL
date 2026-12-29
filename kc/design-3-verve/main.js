/* KC Fotography — Design 3: VERVE interactions */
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

  /* ---------- header ---------- */
  var hd = $('#hd');
  function head() { if (hd) hd.classList.toggle('sc', window.scrollY > 30); }
  head();
  window.addEventListener('scroll', head, { passive: true });

  /* ---------- mobile menu ---------- */
  var mtg = $('#mtg'), mnav = $('#mnav'), open = false;
  function setMenu(o) {
    open = o;
    mnav.classList.toggle('open', o);
    mnav.setAttribute('aria-hidden', String(!o));
    mtg.setAttribute('aria-expanded', String(o));
    mtg.classList.toggle('on', o);
    mtg.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('lock', o);
    if (o) { var a = mnav.querySelector('a'); if (a) a.focus({ preventScroll: true }); }
  }
  if (mtg) {
    mtg.addEventListener('click', function () { setMenu(!open); });
    $$('.mnav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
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
      var top = t.getBoundingClientRect().top + window.scrollY - (hd ? hd.offsetHeight + 10 : 80);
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
    ['work', 'services', 'pricing', 'faq'].forEach(function (id) {
      var el = document.getElementById(id); if (el) obs.observe(el);
    });
  }

  /* ---------- reveal ---------- */
  var rvs = $$('.rv');
  function stagger(list) {
    list.forEach(function (el, i) { el.style.setProperty('--d', Math.min(i, 8) * 0.07 + 's'); });
  }
  // hero reveals immediately so nothing is left hidden above the fold
  var heroRv = $$('.hero .rv');
  stagger(heroRv);
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { heroRv.forEach(function (el) { el.classList.add('in'); }); });
  });

  var rest = rvs.filter(function (el) { return !el.classList.contains('in'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .1, rootMargin: '0px 0px -4% 0px' });
    rest.forEach(function (el, i) { el.style.setProperty('--d', (i % 6) * 0.07 + 's'); io.observe(el); });
  } else { rest.forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- counters ---------- */
  var nums = $$('[data-count]');
  function runCount(el) {
    var end = parseFloat(el.dataset.count), div = parseFloat(el.dataset.div || 1),
      suf = el.dataset.suffix || '', t0 = null, dur = 1500;
    var dec = div !== 1;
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

  /* ---------- testimonial slider ---------- */
  var track = $('#saysTrack');
  if (track) {
    var slides = track.children.length, si = 0;
    function go(n) {
      si = (n + slides) % slides;
      track.style.transform = 'translateX(' + (-si * 100) + '%)';
    }
    $('#sPrev').addEventListener('click', function () { go(si - 1); });
    $('#sNext').addEventListener('click', function () { go(si + 1); });
    var auto = null;
    function start() { if (!calm) auto = setInterval(function () { go(si + 1); }, 6500); }
    function stop() { if (auto) { clearInterval(auto); auto = null; } }
    start();
    track.addEventListener('mouseenter', stop);
    track.addEventListener('mouseleave', start);
    var x0 = null;
    track.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; stop(); }, { passive: true });
    track.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 45) go(si + (dx < 0 ? 1 : -1));
      x0 = null; start();
    });
  }

  /* ---------- GSAP ---------- */
  if (hasG && !calm) {
    gsap.defaults({ ease: 'power3.out' });

    // marquee
    var mq = $('#mq');
    if (mq) {
      mq.innerHTML = mq.innerHTML + mq.innerHTML;
      gsap.to(mq, { xPercent: -50, duration: 26, ease: 'none', repeat: -1 });
    }

    if (hasST) {
      // hero blobs drift
      gsap.to('.b1', {
        yPercent: 34, xPercent: -8, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
      });
      gsap.to('.b2', {
        yPercent: -30, xPercent: 10, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
      });
      gsap.from('.hero-shot', {
        scale: 1.1, duration: 1.6, ease: 'power2.out'
      });

      // horizontal gallery (desktop only)
      var mm = gsap.matchMedia();
      mm.add('(min-width: 901px)', function () {
        var gal = $('#hgal'), tr = $('#htrack');
        if (!gal || !tr) return;
        var dist = function () { return Math.max(0, tr.scrollWidth - window.innerWidth + 40); };
        var tw = gsap.to(tr, {
          x: function () { return -dist(); },
          ease: 'none',
          scrollTrigger: {
            trigger: gal,
            start: 'top 96px',
            end: function () { return '+=' + (dist() + 200); },
            pin: true,
            scrub: .8,
            anticipatePin: 1,
            invalidateOnRefresh: true
          }
        });
        return function () { tw.scrollTrigger && tw.scrollTrigger.kill(); tw.kill(); gsap.set(tr, { clearProps: 'transform' }); };
      });

      // footer wordmark
      gsap.from('.ft-mark', {
        yPercent: 34, opacity: 0, duration: 1.2,
        scrollTrigger: { trigger: '.ft', start: 'top 92%', once: true }
      });

      // counter cards pop
      gsap.from('.ct', {
        y: 44, opacity: 0, duration: .8, stagger: .09,
        scrollTrigger: { trigger: '.counters', start: 'top 88%', once: true },
        onComplete: function () { gsap.set('.ct', { clearProps: 'all' }); }
      });

      addEventListener('load', function () { ScrollTrigger.refresh(); });
    }
  }
})();
