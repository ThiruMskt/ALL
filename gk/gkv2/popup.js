// Full-screen photo viewer for the photo strip and the project grid
(() => {
  document.body.insertAdjacentHTML("beforeend", `<dialog id="view" aria-label="Photo viewer">
    <button class="x" aria-label="Close">×</button>
    <button class="side prev" aria-label="Previous">‹</button>
    <figure><img alt="" draggable="false"><figcaption><span></span><small></small></figcaption></figure>
    <button class="side next" aria-label="Next">›</button>
    <div class="thumbs"></div></dialog>`);
  const v = document.querySelector("#view"), big = v.querySelector("figure img"), strip = v.querySelector(".thumbs");
  let list = [], at = 0, x = null;

  function show(i, dir = 0) {
    at = (i + list.length) % list.length;
    const [src, title] = list[at];
    big.src = src; big.alt = title;
    v.querySelector("span").textContent = title;
    v.querySelector("small").textContent = `${at + 1} of ${list.length}`;
    big.animate([{ opacity: 0, transform: `translateX(${dir * 60}px) scale(${dir ? 1 : 0.92})` }, { opacity: 1, transform: "none" }],
      { duration: 350, easing: "cubic-bezier(.2,.7,.2,1)" });
    [...strip.children].forEach((t, k) => t.classList.toggle("on", k === at));
    strip.children[at].scrollIntoView({ block: "nearest", inline: "center" });
  }
  function open(items, i) {
    list = items;
    strip.replaceChildren(...items.map(([src, title], k) => {
      const b = document.createElement("button");
      b.innerHTML = `<img src="${src}" alt="">`;
      b.setAttribute("aria-label", title);
      b.onclick = () => show(k, Math.sign(k - at));
      return b;
    }));
    v.showModal();
    document.documentElement.style.overflow = "hidden";
    show(i);
  }

  const arc = document.querySelector(".arc"), photos = [...arc.children];
  const unique = photos.slice(photos.length / 3, photos.length * 2 / 3);
  const heroList = unique.map(i => [i.getAttribute("src"), i.alt]);
  arc.addEventListener("click", e => {
    if (e.target.tagName !== "IMG" || arc.dragged > 5) return;
    open(heroList, photos.indexOf(e.target) % heroList.length);
  });
  // Mouse clicks land on the strip when a drag has captured the pointer, so no capture is used
  document.querySelectorAll(".grid button").forEach(b => b.onclick = () => {
    const shown = [...document.querySelectorAll(".grid button")].filter(g => !g.hidden);
    open(shown.map(g => [g.querySelector("img").getAttribute("src"), g.textContent]), shown.indexOf(b));
  });

  v.querySelector(".x").onclick = () => v.close();
  v.querySelector(".prev").onclick = () => show(at - 1, -1);
  v.querySelector(".next").onclick = () => show(at + 1, 1);
  v.onclick = e => { if (e.target === v || e.target.tagName === "FIGURE") v.close(); };
  v.onclose = () => document.documentElement.style.overflow = "";
  v.onkeydown = e => {
    if (e.key === "ArrowLeft") show(at - 1, -1);
    if (e.key === "ArrowRight") show(at + 1, 1);
  };
  const fig = v.querySelector("figure");
  fig.onpointerdown = e => x = e.clientX;
  fig.onpointerup = e => {
    if (x !== null && Math.abs(e.clientX - x) > 45) show(at + (e.clientX < x ? 1 : -1), e.clientX < x ? 1 : -1);
    x = null;
  };
})();
