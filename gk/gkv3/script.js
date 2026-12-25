const EMAIL = "info@gkinterior.in";
const $ = s => document.querySelector(s);

/* GK Interior - 7 services, each with its own preview photo */
const services = [
  ["Modular kitchen","Sleek factory-finished kitchens in 710-grade waterproof ply, installed in days.","maps-01"],
  ["Wardrobes & storage","Loft wardrobes, study units and dressing areas detailed to the millimetre.","maps-06"],
  ["TV unit & hall","Living-area panelling and media units that hide the wiring.","maps-07"],
  ["Pooja unit","Compact pooja units to full prayer rooms in teak finish.","maps-08"],
  ["False ceiling","Cove lighting, recessed spots and clean shadow gaps.","maps-09"],
  ["Aluminium partitions","Slim powder-coated sections with clear, frosted or fluted glass.","maps-10"],
  ["A-Z turnkey","Free 3D design, carpentry, plumbing, electrical, painting, handover.","maps-02"]
];
services.forEach(([name, text, img], i) => {
  const b = document.createElement("button");
  b.innerHTML = `${name}<span>${text}</span>`;
  const pick = () => {
    document.querySelectorAll(".list button").forEach(x => x.classList.toggle("on", x === b));
    $("#preview").src = `images/${img}.jpg`;
    $("#preview").alt = name;
  };
  b.onclick = b.onmouseenter = pick;
  $("#list").append(b);
  $("#select").add(new Option(name));
  if (!i) pick();
});

/* Instagram feed - 40 posts from @gk_interiors_py, analysed in feed-data.js */
const DATA = (typeof FEED !== "undefined") ? FEED : [];
DATA.forEach(([file, title, cats]) => {
  const b = document.createElement("button");
  b.dataset.c = cats;
  b.innerHTML = `<img src="images/${file}" alt="" loading="lazy">${title}`;
  b.onclick = () => {
    $("#box img").src = `images/${file}`;
    $("#box img").alt = $("#box p").textContent = title;
    $("#box").showModal();
  };
  $("#grid").append(b);
});

/* Filters - a post can carry several categories (e.g. offer + kit) */
$("#filters").onclick = e => {
  const f = e.target.dataset.f;
  if (!f) return;
  [...$("#filters").children].forEach(x => x.classList.toggle("on", x === e.target));
  [...$("#grid").children].forEach(x => {
    const cats = (x.dataset.c || "").split(",");
    x.hidden = f !== "all" && !cats.includes(f);
  });
};

$("#box button").onclick = () => $("#box").close();
$("#box").onclick = e => { if (e.target === $("#box")) $("#box").close(); };
$("#menu").onclick = () => $("#menu").setAttribute("aria-expanded", $("header").classList.toggle("open"));
$("#nav").onclick = () => $("header").classList.remove("open");
addEventListener("scroll", () => $("header").classList.toggle("solid", scrollY > 40));

$("#form").onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Enquiry: " + d.service)}&body=${encodeURIComponent(`Name: ${d.name}\nPhone: ${d.phone}\n\n${d.message}`)}`;
  $("#note").textContent = "Your email app should open. Press send there to finish.";
};
$("#year").textContent = new Date().getFullYear();

document.body.insertAdjacentHTML("beforeend", '<div id="bar"></div><button id="up" class="btn">Back to top</button>');
$("#up").onclick = () => scrollTo({ top: 0 });
const links = [...document.querySelectorAll('nav a:not(.btn)')];
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#bar").style.transform = `scaleX(${scrollY / max})`;
  $("#up").classList.toggle("show", scrollY > 700);
  links.forEach(a => {
    const el = $(a.hash);
    if (!el) return;
    const r = el.getBoundingClientRect();
    a.classList.toggle("active", r.top < innerHeight / 2 && r.bottom > innerHeight / 2);
  });
}, { passive: true });

const seen = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
}));
document.querySelectorAll("h2, .split p, .services, .process li, form, .grid button").forEach(el => { el.classList.add("reveal"); seen.observe(el); });

const news = $("#news");
if (news) news.onsubmit = e => {
  e.preventDefault();
  $("#news-note").textContent = "Thank you - we will keep you posted.";
  news.reset();
};

new MutationObserver(() => {
  const p = $("#preview");
  p.classList.remove("swap"); void p.offsetWidth; p.classList.add("swap");
}).observe($("#preview"), { attributeFilter: ["src"] });

$("#box").insertAdjacentHTML("beforeend", '<div class="nav-img"><button data-d="-1" aria-label="Previous">&lsaquo;</button><button data-d="1" aria-label="Next">&rsaquo;</button></div>');
function step(d) {
  const list = [...$("#grid").children].filter(x => !x.hidden);
  if (!list.length) return;
  const i = list.findIndex(x => x.querySelector("img").getAttribute("src") === $("#box img").getAttribute("src"));
  list[(i + d + list.length) % list.length].click2();
}
[...$("#grid").children].forEach(b => b.click2 = () => {
  const img = b.querySelector("img").getAttribute("src");
  $("#box img").src = img;
  $("#box img").alt = $("#box p").textContent = b.textContent;
});
document.querySelectorAll("[data-d]").forEach(b => b.onclick = () => step(+b.dataset.d));
$("#box").onkeydown = e => {
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
};