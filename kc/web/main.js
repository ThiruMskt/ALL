/* KC Fotography — Design 1: Élan interactions */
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
    if (!pre) return;
    pre.classList.add('gone');
    setTimeout(function () { if (pre.parentNode) pre.parentNode.removeChild(pre); }, 600);
  }
  var heroTl = null, heroReady = false;
  function startHero() {
    heroReady = true;
    if (pre) pre.classList.add('ready');
    if (heroTl) heroTl.play();
  }
  if (calm || !hasG) { killPre(); }
  else {
    gsap.timeline({ onComplete: killPre })
      .from('.pre-brand', { opacity: 0, y: 30, duration: .7 })
      .from('.pre-cap', { opacity: 0, y: 10, duration: .45 }, '-=.3')
      .to('.pre-line i', { scaleX: 1, duration: .8, ease: 'power2.inOut' }, '-=.2')
      .to('.pre-in', { opacity: 0, y: -24, duration: .4 }, '+=.25')
      .add(startHero, '-=.15')
      .to(pre, { opacity: 0, duration: .5 }, '<');
    setTimeout(function () { startHero(); killPre(); }, 4200); // hard safety
  }

  /* ---------- marquee ---------- */
  var mt = $('#mt');
  if (mt) {
    var words = ['Wedding Photography', 'Candid & Traditional', 'Cinematic Videography',
      'Pre-Wedding Shoots', 'Drones & Cranes', 'Albums & Photobooth',
      'Pondicherry', 'Chennai', 'Across India'];
    var one = words.map(function (w) { return '<span>' + w + '<i>✦</i></span>'; }).join('');
    mt.innerHTML = one + one;
  }

  /* ---------- header state ---------- */
  var hd = $('#hd');
  function head() { if (hd) hd.classList.toggle('sc', window.scrollY > 60); }
  head();
  window.addEventListener('scroll', head, { passive: true });

  /* ---------- mobile menu ---------- */
  var mtg = $('#mtg'), mnav = $('#mnav'), menuOpen = false;
  function setMenu(o) {
    menuOpen = o;
    mnav.classList.toggle('open', o);
    mnav.setAttribute('aria-hidden', String(!o));
    mtg.setAttribute('aria-expanded', String(o));
    mtg.classList.toggle('on', o);
    document.body.classList.toggle('lock', o);
    if (o) { var a = mnav.querySelector('a'); if (a) a.focus({ preventScroll: true }); }
  }
  if (mtg) {
    mtg.addEventListener('click', function () { setMenu(!menuOpen); });
    $$('.mnav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    window.addEventListener('resize', function () { if (innerWidth > 900 && menuOpen) setMenu(false); });
  }

  /* ---------- anchor scroll ---------- */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var t = document.getElementById(id.slice(1));
      if (!t) return;
      e.preventDefault();
      if (menuOpen) setMenu(false);
      var top = t.getBoundingClientRect().top + window.scrollY - (hd ? hd.offsetHeight : 74);
      window.scrollTo({ top: Math.max(0, top), behavior: calm ? 'auto' : 'smooth' });
      history.replaceState(null, '', id);
    });
  });

  /* ---------- active nav ---------- */
  if ('IntersectionObserver' in window) {
    var secObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        $$('.lnk a').forEach(function (l) {
          l.classList.toggle('act', l.getAttribute('href') === '#' + e.target.id);
        });
      });
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });
    ['work', 'services', 'about', 'pricing', 'contact'].forEach(function (id) {
      var el = document.getElementById(id); if (el) secObs.observe(el);
    });
  }

  /* ---------- reveal on scroll ---------- */
  var rvs = $$('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .1, rootMargin: '0px 0px -5% 0px' });
    rvs.forEach(function (el, i) { el.style.setProperty('--d', (i % 6) * 0.08 + 's'); io.observe(el); });
  } else { rvs.forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- FAQ ---------- */
  $$('.fq').forEach(function (f) {
    var b = f.querySelector('.q');
    b.addEventListener('click', function () {
      var open = f.classList.contains('on');
      $$('.fq').forEach(function (x) { x.classList.remove('on'); x.querySelector('.q').setAttribute('aria-expanded', 'false'); });
      if (!open) { f.classList.add('on'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* ---------- story modal ---------- */
  var stories = [
    { k: 'STORY NO. 001 / THE WEDDING EDIT', t: 'A Love Written in Light',
      d: 'A cinematic collection inspired by the gentle beauty of an intimate wedding — fleeting gestures, meaningful connections and the kind of light that makes a memory feel eternal.',
      i: 'img/p01-f.webp', a: 'Muhurtham ceremony photographed by KC Fotography' },
    { k: 'STORY NO. 002 / THE QUIET MOMENTS', t: 'Softly, We Begin',
      d: 'A visual study of tenderness, anticipation and the beautifully understated details surrounding a celebration. An editorial story devoted to the poetry found between the big moments.',
      i: 'img/p17-f.webp', a: 'Beach photoshoot at sunset' },
    { k: 'STORY NO. 003 / THE CELEBRATION', t: 'The Joy of Us',
      d: 'An imagined celebration filled with movement, laughter and togetherness — reflecting the spontaneous energy of weddings and the lasting beauty of shared happiness.',
      i: 'img/p10-f.webp', a: 'Couple portrait outdoors' }
  ];
  var sm = $('#sm'), cur = 0, lastFocus = null;
  function render(i) {
    cur = (i + stories.length) % stories.length;
    var s = stories[cur];
    $('#smimg').src = s.i; $('#smimg').alt = s.a;
    $('#smk').textContent = s.k; $('#smt').textContent = s.t; $('#smd').textContent = s.d;
    $('#smn').textContent = '0' + (cur + 1) + ' / 0' + stories.length;
    if (hasG && !calm && sm.classList.contains('open')) {
      gsap.fromTo('.smc > *', { opacity: 0, y: 18 }, { opacity: 1, y: 0, stagger: .06, duration: .45, overwrite: true });
      gsap.fromTo('#smimg', { opacity: .4, scale: 1.05 }, { opacity: 1, scale: 1, duration: .6, overwrite: true });
    }
  }
  function openS(i) {
    lastFocus = document.activeElement; render(i);
    sm.classList.add('open'); sm.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-lock');
    $('.smp').focus({ preventScroll: true });
  }
  function closeS() {
    sm.classList.remove('open'); sm.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-lock');
    if (lastFocus) lastFocus.focus();
  }
  $$('.open-st').forEach(function (b) {
    b.addEventListener('click', function () { var n = parseInt(b.dataset.story, 10); if (!isNaN(n)) openS(n); });
  });
  $$('[data-close]').forEach(function (b) { b.addEventListener('click', closeS); });
  $('#smp').addEventListener('click', function () { render(cur - 1); });
  $('#smnx').addEventListener('click', function () { render(cur + 1); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (sm.classList.contains('open')) closeS(); else if (menuOpen) setMenu(false); return; }
    if (!sm.classList.contains('open')) return;
    if (e.key === 'ArrowRight') render(cur + 1);
    if (e.key === 'ArrowLeft') render(cur - 1);
    if (e.key === 'Tab') {
      var f = $$('button:not([disabled]),a[href],[tabindex="0"]', $('.smp')).filter(function (el) { return el.getClientRects().length; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === $('.smp'))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- GSAP choreography ---------- */
  if (hasG && !calm) {
    gsap.defaults({ ease: 'power3.out' });

    // hero headline rise
    var lines = $$('.hero h1 span');
    lines.forEach(function (s) { var t = s.innerHTML; s.innerHTML = '<i style="display:block">' + t + '</i>'; });
    heroTl = gsap.timeline({ paused: true });
    heroTl
      .fromTo('.himg img', { scale: 1.22, filter: 'brightness(.7)' },
        { scale: 1.12, filter: 'brightness(1)', duration: 2.2, ease: 'power2.out' }, 0)
      .from('.hero h1 span > i', { yPercent: 115, duration: 1.2, stagger: .12, ease: 'power4.out' }, .25)
      .from('.hline', { opacity: 0, duration: .9 }, '-=.8');
    if (heroReady) heroTl.play();

    if (hasST) {
      // parallax hero
      gsap.to('.himg', {
        yPercent: 16, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
      });

      // reveal text blocks
      $$('.rv').forEach(function (el) {
        if (el.classList.contains('in')) return;
      });

      // intro photo
      gsap.timeline({ scrollTrigger: { trigger: '.ied', start: 'top 85%', once: true } })
        .fromTo('.ifram', { clipPath: 'inset(100% 0 0 0)', opacity: .7 },
          { clipPath: 'inset(0 0 0 0)', opacity: 1, duration: 1.3, ease: 'power4.inOut' })
        .fromTo('.ifram img', { scale: 1.18 }, { scale: 1, duration: 1.7 }, 0)
        .from('.inote', { opacity: 0, x: 40, y: 30, rotation: 6, duration: .9 }, '-=.55')
        .from('.icap', { opacity: 0, y: 14, duration: .6 }, '-=.55');

      gsap.fromTo('.ifram img', { yPercent: -6 }, {
        yPercent: 6, ease: 'none',
        scrollTrigger: { trigger: '.ied', start: 'top bottom', end: 'bottom top', scrub: 1.1 }
      });
      gsap.fromTo('.inote', { y: 18 }, {
        y: -26, ease: 'none',
        scrollTrigger: { trigger: '.ied', start: 'top bottom', end: 'bottom top', scrub: 1 }
      });

      /* ===== pinned floating gallery ===== */
      var gm = gsap.matchMedia();
      gm.add('(min-width: 651px)', function () {
        var gsec = $('.gsec'), pin = $('.gpin'), head2 = $('.ghb');
        var one = $('.f1'), center = $('.f2'), three = $('.f3'), four = $('.f4'), five = $('.f5');
        var entering = [one, three, four, five];
        var counter = $('#gcn'), fill = $('#gfill');

        gsap.set(head2, { autoAlpha: 0, y: -24, scale: .95, transformOrigin: 'center top' });
        gsap.set(center, { autoAlpha: 1, x: 0, y: 0, xPercent: 0, yPercent: 0, rotation: 1.4, scale: 1 });
        gsap.set(entering, { opacity: 0, transformOrigin: 'center center' });
        gsap.set(one, { xPercent: -150, yPercent: 10, rotation: -12, scale: .75 });
        gsap.set(three, { xPercent: 130, yPercent: -35, rotation: 13, scale: .8 });
        gsap.set(four, { xPercent: -105, yPercent: 80, rotation: -15, scale: .72 });
        gsap.set(five, { xPercent: 110, yPercent: 120, rotation: 12, scale: .75 });

        var tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: {
            trigger: gsec, start: 'top top', end: function () { return '+=' + (innerHeight * 4.1); },
            pin: pin, scrub: 1.1, anticipatePin: 1, invalidateOnRefresh: true,
            onUpdate: function (self) {
              var p = self.progress, c;
              if (p < .15) c = 1; else if (p < .31) c = 2; else if (p < .47) c = 3;
              else if (p < .63) c = 4; else c = 5;
              counter.textContent = c < 10 ? '0' + c : '' + c;
              fill.style.transform = 'scaleY(' + p + ')';
            }
          }
        });
        tl.to({}, { duration: .5 })
          .to(one, { opacity: 1, xPercent: 0, yPercent: 0, rotation: -5, scale: 1, duration: 1.15, ease: 'power3.out' })
          .to(one, { y: -12, rotation: -3, duration: .3 })
          .to(three, { opacity: 1, xPercent: 0, yPercent: 0, rotation: 5, scale: 1, duration: 1.15, ease: 'power3.out' })
          .to(three, { y: 10, rotation: 3, duration: .3 })
          .to(four, { opacity: 1, xPercent: 0, yPercent: 0, rotation: -4, scale: 1, duration: 1.15, ease: 'power3.out' })
          .to(four, { y: -10, rotation: -2, duration: .3 })
          .to(five, { opacity: 1, xPercent: 0, yPercent: 0, rotation: 4, scale: 1, duration: 1.15, ease: 'power3.out' })
          .to(five, { y: -12, rotation: 2, duration: .3 })
          .to(entering, { y: function (i) { return [-9, -6, 11, -12][i]; },
              rotation: function (i) { return [-2, 2, -1, 1][i]; },
              duration: .8, stagger: .06, ease: 'sine.inOut' })
          .to(center, { rotation: 0, duration: .7, ease: 'sine.inOut' }, '<')
          .to(head2, { autoAlpha: 1, y: 0, scale: 1, duration: 1.2, ease: 'power3.out' })
          .to({}, { duration: 1.15 });

        return function () {
          gsap.set([one, center, three, four, five, head2], { clearProps: 'all' });
          fill.style.transform = ''; counter.textContent = '01';
        };
      });

      gm.add('(max-width: 650px)', function () {
        var head2 = $('.ghb'), center = $('.f2');
        gsap.set(head2, { clearProps: 'all' });
        gsap.set(center, { opacity: 1, clearProps: 'transform' });
        [$('.f1'), $('.f3'), $('.f4'), $('.f5')].forEach(function (im, i) {
          gsap.from(im, {
            opacity: 0, y: 70, x: i % 2 === 0 ? -24 : 24,
            rotation: i % 2 === 0 ? -6 : 6, scale: .88, duration: 1,
            scrollTrigger: { trigger: im, start: 'top 95%', once: true }
          });
        });
        return function () { gsap.set(head2, { clearProps: 'all' }); };
      });

      // statement lines
      gsap.from('.sl', {
        opacity: 0, y: 96, stagger: .17, duration: 1.25, ease: 'power4.out',
        scrollTrigger: { trigger: '.stmt', start: 'top 70%', once: true }
      });

      // work header + featured story
      gsap.from('.whd', { opacity: 0, y: 70, duration: 1,
        scrollTrigger: { trigger: '.whd', start: 'top 86%', once: true } });
      gsap.from('.fim.si', { xPercent: -18, opacity: 0, duration: 1.3,
        scrollTrigger: { trigger: '.fstory', start: 'top 85%', once: true } });
      gsap.from('.fcon', { y: 70, opacity: 0, duration: 1.2, delay: .1,
        scrollTrigger: { trigger: '.fstory', start: 'top 85%', once: true } });
      gsap.from('.fim.si2', { xPercent: 24, opacity: 0, duration: 1.2, delay: .2,
        scrollTrigger: { trigger: '.fstory', start: 'top 85%', once: true } });
      $$('.sart').forEach(function (c, i) {
        gsap.from(c, { opacity: 0, y: 100, duration: 1.2, delay: i * .12,
          scrollTrigger: { trigger: c, start: 'top 90%', once: true } });
      });

      // about
      gsap.from('.avis', { opacity: 0, x: -80, rotation: -2.5, duration: 1.35,
        scrollTrigger: { trigger: '.about', start: 'top 75%', once: true } });
      gsap.from('.acopy > *', { opacity: 0, y: 46, stagger: .11, duration: .9,
        scrollTrigger: { trigger: '.acopy', start: 'top 78%', once: true } });
      $$('.st2').forEach(function (s, i) {
        gsap.from(s, { opacity: 0, y: 40, duration: .8, delay: i * .1,
          scrollTrigger: { trigger: '.stats', start: 'top 88%', once: true } });
      });

      // cinematic parallax
      gsap.fromTo('.cim img', { yPercent: -8 }, {
        yPercent: 8, ease: 'none',
        scrollTrigger: { trigger: '.cine', start: 'top bottom', end: 'bottom top', scrub: 1.2 }
      });
      gsap.from('.cct > *', { opacity: 0, y: 70, stagger: .18, duration: 1.25,
        scrollTrigger: { trigger: '.cine', start: 'top 62%', once: true } });

      // services rows
      $$('.svi').forEach(function (r, i) {
        gsap.from(r, { opacity: 0, x: -40, duration: .8, delay: (i % 4) * .07,
          scrollTrigger: { trigger: r, start: 'top 92%', once: true } });
      });

      // pricing cards
      $$('.pk').forEach(function (c, i) {
        gsap.from(c, { opacity: 0, y: 70, duration: .95, delay: i * .12,
          scrollTrigger: { trigger: '.pgr', start: 'top 85%', once: true } });
      });

      // contact
      gsap.from('.cci > *', { opacity: 0, y: 46, stagger: .14, duration: .95,
        scrollTrigger: { trigger: '.ctc', start: 'top 75%', once: true } });
      $$('.ctlinks > *').forEach(function (r, i) {
        gsap.from(r, { opacity: 0, x: 56, duration: .95, delay: i * .1,
          scrollTrigger: { trigger: '.ctlinks', start: 'top 88%', once: true } });
      });
      gsap.from('.ctcard', { opacity: 0, y: 60, duration: 1,
        scrollTrigger: { trigger: '.ctc', start: 'top 70%', once: true } });

      // footer brand
      gsap.from('.ftb', { opacity: 0, y: 110, scale: .96, duration: 1.4,
        scrollTrigger: { trigger: '.ft', start: 'top 85%', once: true } });

      addEventListener('load', function () { ScrollTrigger.refresh(); });
      if (document.fonts) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
    }
  }
})();
