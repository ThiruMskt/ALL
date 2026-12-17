# Focus Queen Photography — Website (rebranded)

Ippo `first_class` site **DON STUDIO** la irundhu **Focus Queen Photography**-ah
complete-a rebrand pannirukkom. Details + images ellam `C:\xampp\htdocs\ALL`-la
irundhu edukkapattadhu.

**Live reference (old site):** https://focusqueenphotography.vercel.app/

---

## ▶ Run (XAMPP)

1. Apache ON pannunga
2. Browser-la → `http://localhost/first_class/`
3. Done ✅

---

## 🔁 Rebrand — enna enna maathirukku

| Item | Old (DON STUDIO) | New (Focus Queen) |
|---|---|---|
| Brand (header/footer) | DON STUDIO | **FOCUS QUEEN** · Photography · Madurai |
| Titles / meta / OG | DON STUDIO | Focus Queen Photography |
| City | Puducherry | **Madurai** |
| Phone | 76398 89106 | **+91 97914 69345** · +91 99948 22903 |
| WhatsApp | wa.me/917639889106 | **wa.me/919342351491** |
| Address | Puducherry, India | 1/1, Sub-Collector Office Road, 80 Feet Rd, opp. Sundaram Park, KK Nagar, Madurai 625020 |
| Map | Puducherry | KK Nagar, Madurai (Google embed) |
| Instagram | # | https://www.instagram.com/focus_queen_photography/ |
| Studio hours | Mon–Sat 10am–7pm | Opens 11:00 AM · Mon–Sat |
| Favicon | inline SVG | `assets/logo/favicon.png` |
| Stat | 9+ years | **110K+ Instagram followers** |
| Images | Unsplash / Picsum | `assets/images/` (Focus Queen photos) |
| Logo | text only | `assets/logo/og-logo.jpg` in header + footer |
| 60-min album delivery | illa | Hero pill + Services #09 + About "Why choose us" #04 |
| theme-color | `#4B5A3E` sage | `#5D1420` wine |

`backup/` folder-la irukka files **touch pannala** (old DON STUDIO copy apdiye irukku).

---

## 🎨 Colour theme — Wine + Gold (brand)

Palette muzhuka `assets/styles.css` → `:root` variables-la irukku
(`--sage` = wine, `--gold` = gold, `--cream`, `--ink`, tints, hero gradients).

**Colors maathuradhu:** `assets/styles.css` top-la `:root { }` tokens mattum
maathunga — layout, fonts, animations touch pannavendam.

**Logo:** header + footer-la `assets/logo/og-logo.jpg` (`.brand__logo`),
favicon → `assets/logo/favicon.png`, OG image → `assets/logo/og-card.jpg`.

> ⚠️ `assets/logo/Gemini_Generated_Image_gziavsgziavsgzia.png` **logo alla** —
> adhu oru aaloda photo. Adha site-la use pannavendam.

---

## 📁 Folder structure

```
index.html          Home: hero, intro, stats, packages, testimonials, CTA
about.html          Story, team, why choose us
portfolio.html      12 photos + category filters + lightbox
packages.html       Silver → Elite tiers
build-package.html  Live package builder → WhatsApp estimate
services.html       9 services (+ 60-Min Album Delivery)
testimonials.html   9 reviews
contact.html        Enquiry form + contact card + map
assets/
  styles.css        Design system — wine + gold palette + tokens
  main.js           menu, lightbox, filters, counters, form
  build-package.js  estimator + WhatsApp send (WHATSAPP_NUMBER)
  images/           19 Focus Queen photos (from ALL/images)
  logo/             Logos, favicon, og-card (from ALL/logo)
  vid/wed.mp4       Hero video
backup/             Old DON STUDIO files — untouched
```

---

## ✏️ Easy edits

| Enna maathanum | Enga |
|---|---|
| Phone / WhatsApp | `contact.html`, all footers, `assets/build-package.js` → `WHATSAPP_NUMBER` |
| Address / map | `contact.html` → `.info-card` + `.map-embed` iframe |
| Colors | `assets/styles.css` → `:root` variables |
| Gallery photos | `assets/images/` add/delete + `portfolio.html` → `.gallery-grid` |
| Hero video | `assets/vid/wed.mp4` |
| Instagram | `contact.html` → `.social-links` |
| Prices | `packages.html` + `build-package.html` (`data-unit` / `<option value>`) |

> ⚠️ `assets/images/` photos **Google Maps / Instagram-la irundhu download** panninadhu.
> Demo/client review-ku mattum — production-ku client-oda **own photos**-ah use pannunga (copyright).
