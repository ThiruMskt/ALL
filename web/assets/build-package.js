/* Focus Queen Photography — Build Your Package
   Live estimate calculator + WhatsApp send.

   ------------------------------------------------------------------
   STUDIO OWNER: all prices are set as data-unit / <option value> in
   build-package.html. Edit the numbers there to change rates — this
   file does not need to change for price updates. WhatsApp number
   is set in the WHATSAPP_NUMBER constant below.
   ------------------------------------------------------------------ */
document.addEventListener('DOMContentLoaded', () => {
  const builder = document.querySelector('.builder-wrap');
  if (!builder) return;

  const WHATSAPP_NUMBER = '919342351491'; // country code 91 + studio number

  const LABELS = {
    traditionalPhoto: 'Traditional Photography',
    traditionalVideo: 'Traditional Videography',
    candidPhoto: 'Candid Photography',
    candidVideo: 'Candid Videography',
    drone: 'Drone Videography',
    cinematic: 'Cinematic Video',
    luxuryAlbum: 'Luxury Album',
    miniAlbum: 'Mini Album',
    print: '12x36 Print (sheets)',
    calendar: 'Calendar'
  };

  const state = {}; // itemKey -> { qty, unit, label }

  function fmt(n) {
    return '₹' + n.toLocaleString('en-IN');
  }

  function setRowPrice(rowEl, amount) {
    const priceEl = rowEl.querySelector('[data-price]:not([data-price="led"]):not([data-price="frame"]):not([data-price="pendrive"])');
    if (priceEl) priceEl.textContent = fmt(amount);
  }

  // ---- Steppers (qty +/-) ----
  document.querySelectorAll('.stepper[data-item]').forEach(stepper => {
    const key = stepper.dataset.item;
    const unit = parseInt(stepper.dataset.unit, 10) || 0;
    const qtyEl = stepper.querySelector('[data-qty]');
    const row = stepper.closest('.builder-row');

    state[key] = { qty: 0, unit, label: LABELS[key] || key };

    stepper.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const delta = btn.dataset.action === 'inc' ? 1 : -1;
        state[key].qty = Math.max(0, state[key].qty + delta);
        qtyEl.textContent = state[key].qty;
        if (row) setRowPrice(row, state[key].qty * state[key].unit);
        renderEstimate();
      });
    });
  });

  // ---- LED Wall (select only) ----
  const ledSelect = document.getElementById('ledSize');
  if (ledSelect) {
    ledSelect.addEventListener('change', () => {
      const amount = parseInt(ledSelect.value, 10) || 0;
      state.ledWall = amount > 0
        ? { qty: 1, unit: amount, label: `LED Wall (${ledSelect.selectedOptions[0].textContent.split(' —')[0]})` }
        : { qty: 0, unit: 0, label: 'LED Wall' };
      const priceEl = document.querySelector('[data-price="led"]');
      if (priceEl) priceEl.textContent = fmt(amount);
      renderEstimate();
    });
  }

  // ---- Frame (select size + stepper qty) ----
  const frameSelect = document.getElementById('frameSize');
  const frameStepper = document.getElementById('frameStepper');
  if (frameSelect && frameStepper) {
    const frameQtyEl = frameStepper.querySelector('[data-qty]');
    function updateFrame() {
      const unit = parseInt(frameSelect.value, 10) || 0;
      const qty = parseInt(frameQtyEl.textContent, 10) || 0;
      const label = `Frame ${frameSelect.value === '0' ? '' : frameSelect.selectedOptions[0].textContent.split(' —')[0]}`.trim();
      state.frame = qty > 0 && unit > 0 ? { qty, unit, label: `Frame ${frameSelect.selectedOptions[0].textContent.split(' —')[0]}` } : { qty: 0, unit: 0, label: 'Frame' };
      const priceEl = document.querySelector('[data-price="frame"]');
      if (priceEl) priceEl.textContent = fmt(qty * unit);
      renderEstimate();
    }
    frameSelect.addEventListener('change', updateFrame);
    frameStepper.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const delta = btn.dataset.action === 'inc' ? 1 : -1;
        const current = parseInt(frameQtyEl.textContent, 10) || 0;
        const next = Math.max(0, current + delta);
        frameQtyEl.textContent = next;
        updateFrame();
      });
    });
  }

  // ---- Pen Drive (select only) ----
  const pendriveSelect = document.getElementById('pendriveSize');
  if (pendriveSelect) {
    pendriveSelect.addEventListener('change', () => {
      const amount = parseInt(pendriveSelect.value, 10) || 0;
      state.pendrive = amount > 0
        ? { qty: 1, unit: amount, label: `Pen Drive (${pendriveSelect.selectedOptions[0].textContent.split(' —')[0]})` }
        : { qty: 0, unit: 0, label: 'Pen Drive' };
      const priceEl = document.querySelector('[data-price="pendrive"]');
      if (priceEl) priceEl.textContent = fmt(amount);
      renderEstimate();
    });
  }

  // ---- Render sticky estimate ----
  const estimateList = document.getElementById('estimateList');
  const estimateTotal = document.getElementById('estimateTotal');

  function renderEstimate() {
    const activeItems = Object.values(state).filter(i => i.qty > 0);
    estimateList.innerHTML = '';
    if (!activeItems.length) {
      estimateList.innerHTML = '<li class="estimate-list__empty">Pick your services on the left — they\'ll show up here.</li>';
      estimateTotal.textContent = '₹0';
      return;
    }
    let total = 0;
    activeItems.forEach(item => {
      const lineTotal = item.qty * item.unit;
      total += lineTotal;
      const li = document.createElement('li');
      const qtyLabel = item.unit && item.qty > 1 && !item.label.includes('(') ? ` × ${item.qty}` : (item.qty > 1 ? ` × ${item.qty}` : '');
      li.innerHTML = `<span>${item.label}${qtyLabel}</span><span>${fmt(lineTotal)}</span>`;
      estimateList.appendChild(li);
    });
    estimateTotal.textContent = fmt(total);
  }

  // ---- Send to WhatsApp ----
  const sendBtn = document.getElementById('sendWhatsapp');
  const toast = document.getElementById('builderToast');

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    setTimeout(() => toast.classList.remove('is-visible'), 3000);
  }

  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      const activeItems = Object.values(state).filter(i => i.qty > 0);
      if (!activeItems.length) {
        showToast('Pick at least one service first.');
        return;
      }
      let total = 0;
      const lines = activeItems.map(item => {
        const lineTotal = item.qty * item.unit;
        total += lineTotal;
        const qtyLabel = item.qty > 1 ? ` x${item.qty}` : '';
        return `• ${item.label}${qtyLabel} — ₹${lineTotal.toLocaleString('en-IN')}`;
      });
      const message = [
        'Hi Focus Queen Photography, I built a custom package on your website:',
        '',
        ...lines,
        '',
        `Estimated Total: ₹${total.toLocaleString('en-IN')}`,
        '',
        'Please confirm availability and final quote.'
      ].join('\n');
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank', 'noopener');
    });
  }

  renderEstimate();
});
