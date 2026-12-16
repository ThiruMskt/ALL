/* ===== Focus Queen Photography — demo interactions (multi-page safe) ===== */

// 1) Header solid on scroll
const header = document.getElementById('header');
if (header) {
  const onScroll = () => header.classList.toggle('solid', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// 2) Mobile menu
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  burger.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
}

// 3) Gallery lightbox (gallery page-la mattum irukkum)
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
if (lb && lbImg) {
  document.querySelectorAll('.g-item img').forEach(img => {
    img.parentElement.addEventListener('click', () => {
      lbImg.src = img.src;
      lbImg.alt = img.alt || '';
      lb.classList.add('on');
      document.body.style.overflow = 'hidden';
    });
  });
  const closeLb = () => { lb.classList.remove('on'); document.body.style.overflow = ''; };
  document.getElementById('lbClose').addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
}

// 4) Gallery category filters (gallery page)
const fbtns = document.querySelectorAll('.filters button');
if (fbtns.length) {
  fbtns.forEach(btn => btn.addEventListener('click', () => {
    fbtns.forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
    const cat = btn.dataset.f;
    document.querySelectorAll('.g-item').forEach(it => {
      it.classList.toggle('hide', cat !== 'all' && it.dataset.cat !== cat);
    });
  }));
}

// 5) Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.section-head, .card, .quote, .info-card, .g-item, .about-text, .about-media, .step, .reach-media, .reach-text')
  .forEach(el => { el.classList.add('reveal'); io.observe(el); });

// 6) Auto year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
