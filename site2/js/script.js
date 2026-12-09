/* =========================================================
   Focus Queen Photography — site interactions
   header · mobile menu · gallery filters · lightbox ·
   reveal-on-scroll · auto year
   ========================================================= */

// 1) Sticky header: solid hairline state on scroll
const header = document.getElementById('header');
const onScroll = () => header && header.classList.toggle('solid', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// 2) Mobile burger menu
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    nav.classList.toggle('open');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open');
    nav.classList.remove('open');
  }));
}

// 3) Gallery filters (gallery.html) — show/hide by data-cat
const filterBtns = document.querySelectorAll('.filters button');
const gItems = Array.from(document.querySelectorAll('.g-item'));
const gCount = document.getElementById('gCount');
if (filterBtns.length && gItems.length) {
  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    const cat = btn.dataset.filter;
    filterBtns.forEach(b => b.classList.toggle('on', b === btn));
    let shown = 0;
    gItems.forEach(item => {
      const match = cat === 'all' || item.dataset.cat === cat;
      item.classList.toggle('hide', !match);
      if (match) shown++;
    });
    if (gCount) gCount.textContent = shown + ' photo' + (shown === 1 ? '' : 's');
  }));
  const allBtn = document.querySelector('.filters button[data-filter="all"]');
  if (allBtn && gCount) gCount.textContent = gItems.length + ' photos';
}

// 4) Lightbox — click image → fullscreen, ESC / ✕ / backdrop to close, arrows to browse
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCap = document.getElementById('lbCap');
const lbClose = document.getElementById('lbClose');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');
let lbIndex = 0;

const visibleItems = () => gItems.filter(i => !i.classList.contains('hide'));

function openLb(i) {
  const list = visibleItems();
  if (!list.length) return;
  lbIndex = (i + list.length) % list.length;
  const img = list[lbIndex].querySelector('img');
  lbImg.src = img.currentSrc || img.src;
  lbImg.alt = img.alt || '';
  if (lbCap) lbCap.textContent = img.alt || '';
  lb.classList.add('on');
  document.body.style.overflow = 'hidden';
}
function closeLb() {
  lb.classList.remove('on');
  document.body.style.overflow = '';
}
gItems.forEach(item => item.addEventListener('click', () => {
  openLb(visibleItems().indexOf(item));
}));
if (lb) {
  lbClose && lbClose.addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  lbPrev && lbPrev.addEventListener('click', e => { e.stopPropagation(); openLb(lbIndex - 1); });
  lbNext && lbNext.addEventListener('click', e => { e.stopPropagation(); openLb(lbIndex + 1); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('on')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') openLb(lbIndex - 1);
    if (e.key === 'ArrowRight') openLb(lbIndex + 1);
  });
}

// 5) Reveal on scroll (subtle)
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document
  .querySelectorAll('.section-head, .card, .quote, .info-card, .g-item, .about-text, .about-media, .value, .team-card, .svc, .plan, .why div, .hero-content, .hero-media, .strip-inner div, .wa-cta')
  .forEach(el => { el.classList.add('reveal'); io.observe(el); });

// 6) Auto year in footer
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
