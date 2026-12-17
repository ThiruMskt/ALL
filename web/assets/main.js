/* Focus Queen Photography — shared site behavior */
document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const isHome = document.body.classList.contains('body--home');
  const toggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');

  // Solidify nav on scroll (only meaningful on the home page,
  // where the nav starts transparent over the video hero)
  function handleScroll() {
    if (!isHome) return;
    if (window.scrollY > 40) {
      header.classList.add('is-solid');
    } else {
      header.classList.remove('is-solid');
    }
  }
  if (isHome) {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // Mobile menu toggle
  if (toggle && mobileMenu) {
    toggle.addEventListener('click', () => {
      const open = toggle.classList.toggle('is-open');
      mobileMenu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('is-open');
        mobileMenu.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  // Mark active nav link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path) link.classList.add('is-active');
  });

  // ---- Scroll-triggered reveal ----
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            // small stagger for elements revealing together
            setTimeout(() => entry.target.classList.add('is-visible'), i * 60);
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
      revealEls.forEach(el => io.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add('is-visible'));
    }
  }

  // ---- Hero parallax (home page only) ----
  const heroMedia = document.getElementById('heroMedia');
  if (heroMedia) {
    let ticking = false;
    function updateParallax() {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight;
      if (scrollY < heroHeight) {
        heroMedia.style.transform = `translateY(${scrollY * 0.35}px)`;
      }
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
  }

  // ---- Animated counters ----
  const counters = document.querySelectorAll('.stat__num');
  if (counters.length && 'IntersectionObserver' in window) {
    const countIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 1400;
        const start = performance.now();
        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * target) + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        countIo.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(el => countIo.observe(el));
  }

  // ---- Portfolio filter ----
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (filterBtns.length && galleryItems.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const filter = btn.dataset.filter;
        galleryItems.forEach(item => {
          const match = filter === 'all' || item.dataset.category === filter;
          item.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  // ---- Hero video: skip on slow connections / save-data / very small screens ----
  const heroVideo = document.querySelector('.hero__video');
  if (heroVideo) {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const isSlow = conn && (conn.saveData || /2g/.test(conn.effectiveType || ''));
    const tooSmall = window.innerWidth < 150;
    // if (isSlow || tooSmall) {
    //   heroVideo.remove(); // CSS .hero__fallback background image takes over seamlessly
    // }
  }

  // ---- Packages toggle (Engagement / Wedding) ----
  const pkgToggleBtns = document.querySelectorAll('.pkg-toggle__btn');
  if (pkgToggleBtns.length) {
    const panels = {
      engagement: document.getElementById('panel-engagement'),
      wedding: document.getElementById('panel-wedding')
    };
    pkgToggleBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.target;
        pkgToggleBtns.forEach(b => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
        });
        Object.keys(panels).forEach(key => {
          if (!panels[key]) return;
          panels[key].classList.toggle('is-hidden', key !== target);
        });
        // re-trigger reveal for newly shown cards
        if (panels[target]) {
          panels[target].querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-visible'));
        }
      });
    });
  }

  // ---- Enquiry form (Contact page) ----
  const enquiryForm = document.getElementById('enquiryForm');
  if (enquiryForm) {
    const successBox = document.getElementById('formSuccess');
    const toast = document.getElementById('toast');

    function showToast(msg) {
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.add('is-visible');
      setTimeout(() => toast.classList.remove('is-visible'), 3200);
    }

    function validateField(field) {
      const group = field.closest('.form-group');
      if (!group) return true;
      let valid = field.checkValidity();
      // Optional email: only validate pattern if a value was entered
      if (field.type === 'email' && field.value.trim() === '') valid = true;
      group.classList.toggle('has-error', !valid);
      return valid;
    }

    enquiryForm.querySelectorAll('input, select, textarea').forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.closest('.form-group').classList.contains('has-error')) validateField(field);
      });
    });

    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = enquiryForm.querySelectorAll('input, select, textarea');
      let formValid = true;
      fields.forEach(field => {
        if (!validateField(field)) formValid = false;
      });

      if (!formValid) {
        showToast('Please check the highlighted fields.');
        const firstError = enquiryForm.querySelector('.has-error input, .has-error select, .has-error textarea');
        if (firstError) firstError.focus();
        return;
      }

      if (successBox) successBox.classList.add('is-visible');
      showToast('Enquiry sent — thank you!');
      enquiryForm.reset();
      setTimeout(() => {
        if (successBox) successBox.classList.remove('is-visible');
      }, 6000);
    });
  }

  // ---- Lightbox ----
  const lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    const lightboxImg = lightbox.querySelector('img');
    const closeBtn = lightbox.querySelector('.lightbox__close');
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        let fullSrc = img.src;
        if (/[?&]w=\d+/.test(fullSrc)) {
          fullSrc = fullSrc.replace(/([?&]w=)\d+/, '$11400');
        } else {
          fullSrc = fullSrc.replace(/\/\d+\/\d+$/, '/1400/1000');
        }
        lightboxImg.src = fullSrc;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('is-open');
      });
    });
    function closeLightbox() { lightbox.classList.remove('is-open'); }
    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
  }
});