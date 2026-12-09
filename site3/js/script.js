/* =========================================================
   Focus Queen Photography — Dark Luxury · site interactions
   1) Sticky header (transparent → solid)
   2) Mobile burger menu
   3) Reveal on scroll
   4) Auto year
   5) Gallery lightbox (optional — only if #lightbox exists)
   6) Gallery category filters (optional — only on gallery.html)
   7) Contact form → pre-filled WhatsApp message
   ========================================================= */

/* ---- 1) Header solid on scroll ---- */
const header = document.getElementById('header');
if (header) {
  const onScroll = () => header.classList.toggle('solid', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---- 2) Mobile menu ---- */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));
}

/* ---- 3) Reveal on scroll (subtle) ---- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document
  .querySelectorAll('.section-head, .card, .quote, .info-card, .g-item, .about-text, .about-media, .value-card, .team-card, .why-item, .svc-item, .pkg, .hours-card, .cta-band, .strip-inner > div, .contact-form')
  .forEach(el => { el.classList.add('reveal'); io.observe(el); });

/* ---- 4) Auto year ---- */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---- 5) Gallery lightbox ---- */
const lb = document.getElementById('lightbox');
if (lb) {
  const lbImg = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');

  const openLb = (src, alt) => {
    lbImg.src = src;
    lbImg.alt = alt || '';
    if (lbCaption) lbCaption.textContent = alt || '';
    lb.classList.add('on');
    document.body.style.overflow = 'hidden';
  };
  const closeLb = () => {
    lb.classList.remove('on');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.g-item img').forEach(img => {
    img.parentElement.addEventListener('click', () => openLb(img.currentSrc || img.src, img.alt));
  });

  document.getElementById('lbClose').addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
}

/* ---- 6) Gallery category filters ---- */
const filterBar = document.getElementById('filterBar');
if (filterBar) {
  const items = document.querySelectorAll('#galleryMasonry .g-item');
  const countEl = document.getElementById('filterCount');
  const total = items.length;

  const applyFilter = cat => {
    let shown = 0;
    items.forEach(item => {
      const match = cat === 'all' || item.dataset.cat === cat;
      item.classList.toggle('hide', !match);
      if (match) shown++;
    });
    if (countEl) countEl.textContent = `Showing ${shown} of ${total} photographs`;
  };

  filterBar.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter(btn.dataset.filter);
    });
  });

  applyFilter('all');
}

/* ---- 7) Contact form → WhatsApp ---- */
const waForm = document.getElementById('waForm');
if (waForm) {
  waForm.addEventListener('submit', e => {
    e.preventDefault();
    const g = n => (waForm.elements[n] ? waForm.elements[n].value.trim() : '');
    const msg =
      `Hi Focus Queen Team, I am contacting you from online.%0A%0A` +
      `Name: ${encodeURIComponent(g('name') || '-')}` +
      `%0APhone: ${encodeURIComponent(g('phone') || '-')}` +
      `%0AShoot: ${encodeURIComponent(g('shoot') || '-')}` +
      `%0ADate: ${encodeURIComponent(g('date') || '-')}` +
      `%0AMessage: ${encodeURIComponent(g('message') || '-')}`;
    window.open(
      `https://api.whatsapp.com/send?phone=919342351491&text=${msg}`,
      '_blank',
      'noopener'
    );
  });
}
