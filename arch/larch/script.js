const EMAIL = "hello@example.com"; // Replace with the studio's email address
const $ = s => document.querySelector(s);

const services = [
  ["Architectural Design","Concepts and drawings that shape form, light and function.","elevation"],
  ["Building Design","Complete design for homes, from structure layout to facade.","manor"],
  ["Floor Plan","Clear, practical layouts with 3D views of every room.","plan"],
  ["Home Renovation & Remodeling","Fresh life for existing homes, with better layouts and finishes.","ceiling"],
  ["Kitchen Renovation","Efficient modular kitchens with storage where you need it.","kitchen"],
  ["Landscape Plan","Entrances, planting and outdoor areas that frame your home.","porch"],
  ["Universal Design","Comfortable, accessible spaces for every age and ability.","bedreal"],
  ["Space Planning","Furniture and circulation arranged to use every square foot well.","dining"]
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

[["manor","The Mitzy Manor","ext"],["living","Lotus feature wall","live"],["bed3","Window seat bedroom","bed"],["kitchen","Teak finish kitchen","kit"],
["porch","Entrance and car porch","ext"],["swing","Living room with swing","live"],["bed1","Calm master bedroom","bed"],["teal","Aqua gloss kitchen","kit"],
["skylight","Skylight hall","more"],["elevation","Contemporary elevation","ext"],["dining","Dining and wash area","live"],["bed2","Sage wardrobe bedroom","bed"],
["pooja","Carved pooja unit","more"],["bedreal","Bedroom with blue storage","bed"],["steps","Lit entry steps","ext"],["ceiling","Fluted wood ceiling","more"],
["plan","3D floor plan","more"],["theatre","Home theatre","live"]].forEach(([img, title, cat]) => {
  const b = document.createElement("button");
  b.dataset.c = cat;
  b.innerHTML = `<img src="images/${img}.jpg" alt="" loading="lazy">${title}`;
  b.onclick = () => {
    $("#box img").src = `images/${img}.jpg`;
    $("#box img").alt = $("#box p").textContent = title;
    $("#box").showModal();
  };
  $("#grid").append(b);
});

$("#filters").onclick = e => {
  const f = e.target.dataset.f;
  if (!f) return;
  [...$("#filters").children].forEach(x => x.classList.toggle("on", x === e.target));
  [...$("#grid").children].forEach(x => x.hidden = f !== "all" && x.dataset.c !== f);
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

// Progress bar, back to top and active menu link
document.body.insertAdjacentHTML("beforeend", '<div id="bar"></div><button id="up" class="btn dark">Back to top</button>');
$("#up").onclick = () => scrollTo({ top: 0 });
const links = [...document.querySelectorAll('nav a:not(.btn)')];
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#bar").style.transform = `scaleX(${scrollY / max})`;
  $("#up").classList.toggle("show", scrollY > 700);
  links.forEach(a => {
    const r = $(a.hash).getBoundingClientRect();
    a.classList.toggle("active", r.top < innerHeight / 2 && r.bottom > innerHeight / 2);
  });
}, { passive: true });

// Reveal content as it scrolls into view
const seen = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
}));
document.querySelectorAll(".reveal").forEach(el => seen.observe(el));

// Newsletter sign-up (demo — swap in a real endpoint later)
const news = $("#news");
if (news) news.onsubmit = e => {
  e.preventDefault();
  $("#news-note").textContent = "Thank you — we will keep you posted.";
  news.reset();
};

// Fade the service image when it changes
new MutationObserver(() => {
  const p = $("#preview");
  p.classList.remove("swap"); void p.offsetWidth; p.classList.add("swap");
}).observe($("#preview"), { attributeFilter: ["src"] });

// Previous / next in the image viewer (buttons and arrow keys)
$("#box").insertAdjacentHTML("beforeend", '<div class="nav-img"><button data-d="-1" aria-label="Previous">‹</button><button data-d="1" aria-label="Next">›</button></div>');
function step(d) {
  const list = [...$("#grid").children].filter(x => !x.hidden);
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
