// Photo strip: endless loop, flick to glide, moves one photo every second
(() => {
  const arc = document.querySelector(".arc");
  const set = [...arc.children], n = set.length;
  const copy = () => set.map(i => { const c = i.cloneNode(); c.alt = ""; return c; });
  arc.prepend(...copy());
  arc.append(...copy());
  const imgs = [...arc.children];
  const step = () => imgs[1].offsetLeft - imgs[0].offsetLeft;
  const width = () => step() * n;
  const curve = x => 12 * (1 - Math.min(1, x * x));
  let pos = 0, frame = 0, down = false, lastX = 0, lastT = 0, speed = 0, quietUntil = 0, tidy;

  function draw() {
    const half = arc.clientWidth / 2, mid = arc.scrollLeft + half;
    imgs.forEach(img => {
      const left = img.offsetLeft - arc.offsetLeft;
      const a = curve((left - mid) / half), b = curve((left + img.offsetWidth - mid) / half);
      img.style.clipPath = `polygon(0 ${a}%,100% ${b}%,100% ${100 - b}%,0 ${100 - a}%)`;
    });
  }
  // Keep the view inside the middle copy, so there is never an end
  function wrap(x) {
    const w = width();
    while (x < w * 0.5) x += w;
    while (x >= w * 1.5) x -= w;
    return x;
  }
  const set_ = x => { pos = wrap(x); arc.scrollLeft = pos; };
  const centred = i => imgs[i].offsetLeft - arc.offsetLeft - (arc.clientWidth - imgs[i].offsetWidth) / 2;
  const nearest = () => Math.round((arc.scrollLeft - centred(0)) / step());

  function glideTo(target, ms) {
    cancelAnimationFrame(frame);
    const from = arc.scrollLeft, t0 = performance.now();
    let prev = from;
    pos = from;
    const tick = t => {
      const p = Math.min(1, Math.max(0, (t - t0) / ms));
      const now = from + (target - from) * (1 - Math.pow(1 - p, 3));
      set_(pos + now - prev);
      prev = now;
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }
  const hold = () => quietUntil = performance.now() + 2000;

  // Mouse drag and flick (touch screens use the phone's own flick)
  arc.addEventListener("pointerdown", e => {
    cancelAnimationFrame(frame);
    hold();
    if (e.pointerType !== "mouse" || e.button) return;
    down = true; arc.dragged = 0; speed = 0;
    lastX = e.clientX; lastT = e.timeStamp; pos = arc.scrollLeft;
  });
  addEventListener("pointermove", e => {
    if (!down) return;
    const dx = lastX - e.clientX, dt = Math.max(8, e.timeStamp - lastT);
    arc.dragged += Math.abs(dx);
    if (arc.dragged > 5) arc.classList.add("drag");
    set_(pos + dx);
    speed = 0.6 * speed + 0.4 * (dx / dt);
    lastX = e.clientX; lastT = e.timeStamp;
  });
  addEventListener("pointerup", e => {
    if (!down) return;
    down = false; hold(); arc.classList.remove("drag");
    if (arc.dragged <= 5) return;
    const throwBy = e.timeStamp - lastT > 100 ? 0 : speed * 325;
    const i = Math.round((arc.scrollLeft + throwBy - centred(0)) / step());
    glideTo(centred(0) + i * step(), 900);
  });
  arc.addEventListener("touchstart", () => { down = false; cancelAnimationFrame(frame); hold(); }, { passive: true });
  arc.addEventListener("touchmove", hold, { passive: true });
  arc.addEventListener("touchend", hold, { passive: true });
  arc.addEventListener("wheel", () => { cancelAnimationFrame(frame); hold(); }, { passive: true });

  let drawFrame = 0;
  arc.addEventListener("scroll", () => {
    cancelAnimationFrame(drawFrame);
    drawFrame = requestAnimationFrame(draw);
    clearTimeout(tidy);
    tidy = setTimeout(() => { if (!down) arc.scrollLeft = wrap(arc.scrollLeft); }, 150);
  }, { passive: true });

  const start = () => { arc.scrollLeft = centred(n + 2); draw(); };
  addEventListener("resize", start);
  addEventListener("load", start);

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => {
    if (down || document.hidden || performance.now() < quietUntil || document.querySelector("dialog[open]")) return;
    if (arc.getBoundingClientRect().bottom < 0) return;
    glideTo(centred(0) + (nearest() + 1) * step(), 650);
  }, 3000);
})();
