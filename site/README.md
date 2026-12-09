# Focus Queen Photography — Demo Website (P2)

**Client:** Focus Queen Photography · Madurai
**Location:** `C:\xampp\htdocs\GPD\p2\site\`

---

## ▶ Run (XAMPP)

1. Apache ON pannunga (XAMPP Control Panel)
2. Browser-la open pannunga → **http://localhost/GPD/p2/site/**
3. Done ✅

Plain static site — PHP/laravel **venm**. Copy-paste folder-la work aagum.

---

## 📁 Folder structure (multi-page now)

```
site/
├── index.html        ← Home: hero, about, services preview, gallery preview, reviews, CTA
├── about.html        ← About: story, reach (110K), why choose us
├── services.html     ← 12 services + booking process + promo work
├── gallery.html      ← 19 photos + category filters + lightbox
├── contact.html      ← contact cards + Google map + CTA
├── css/style.css     ← colors, fonts, layout (+ multi-page styles)
├── ./js/script.js      ← menu, lightbox, filters, scroll effects (multi-page safe)
├── images/           ← gallery + hero images
├── logo/             ← 3 Focus Queen logos (site logo: Gemini_..._gziavsgziavsgzia.png)
└── README.md
```

**Logo:** header + footer + favicon-la `logo/Gemini_Generated_Image_gziavsgziavsgzia.png` use aagudhu.
Maathanum na → `index.html`/`about.html`/`services.html`/`gallery.html`/`contact.html`-la
`brand-logo` src-ah vera logo-ah point pannunga.

**P2-ku 3 design variations:**
| Site | URL | Theme |
|---|---|---|
| site (1) | `/GPD/p2/site/` | Wine + gold classic |
| site2 | `/GPD/p2/site2/` | Modern minimal light |
| site3 | `/GPD/p2/site3/` | Dark luxury black+gold |

---

## ✏️ Easy edits (idhu mattum pothum)

| Enna maathanum | Enga |
|---|---|
| **Phone number** | `index.html` → `tel:+919791469345` (3-4 places) |
| **WhatsApp number** | `index.html` → `phone=919342351491` (5 places) |
| **Address** | `index.html` → `📍 Studio Address` block |
| **Map location** | `index.html` → `<iframe src="https://www.google.com/maps?q=...">` |
| **Gallery images** | `images/` folder-la photo add/delete + `index.html` → `.gallery` div |
| **Colors (wine/gold)** | `css/style.css` → top-la `:root{ }` variables |
| **Services text** | `index.html` → `#services` → `.cards` |
| **Reviews** | `index.html` → `#reviews` → `.quotes` |
| **Hero image** | `images/hero-endless.jpg`-ah replace pannunga |
| **Instagram link** | `https://www.instagram.com/focus_queen_photography/` |

> ⚠️ `images/`-la irukka ella photos-um **Google Maps / Instagram-la irundhu download** panninadhu.
> **Demo/client review-ku mattum.** Production-ku client-oda **own photos**-ah use pannunga
> (copyright).

---

## 🔁 Instagram images eppdi add pannradhu

1. Instagram-ah **close** pannunga (cookie DB locked aagum)
2. `C:\Users\ASUS\AppData\Local\Temp\opencode\p2\`-la `get_cookies.py` run pannunga
3. Download aana images-ah `site/images/`-ku copy pannunga
4. `index.html` gallery-la `<figure class="g-item"><img src="images/NAME.jpg"></figure>` add pannunga

---

## 📋 Client details used (verified source: Google Maps + Instagram bio)

| Field | Value |
|---|---|
| Name | Focus Queen Photography (போக்கஸ் குயின் போட்டோகிராபி) |
| Category | Wedding photographer · Photography studio · Wedding planner |
| Address | 1/1, Sub-Collector Office Road, 80 Feet Rd, opp. to Sundaram Park, KK Nagar, Madurai, TN 625020 |
| Phone | +91 97914 69345 · +91 99948 22903 |
| WhatsApp | +91 93423 51491 |
| Website | focusqueenphotography.in *(DNS resolve aagala — domain expired/paused nu irukkalam)* |
| Instagram | @focus_queen_photography — **110K followers, 1,964 posts** |
| Google rating | ★ 4.6 (229 reviews) |
| Hours | Closed · Opens 11:00 AM |
| Tags | Destination Weddings, Newborn, Maternity, Candid, Traditional, LGBTQ+ friendly |

---

## 📄 Docs

| Doc | Path |
|---|---|
| Business info (JSON) | `C:\Users\ASUS\AppData\Local\Temp\opencode\p2\business_info.json` |
| GMB images + manifest | `...\Temp\opencode\p2\images\gmb\` |
| Contact sheet preview | `...\Temp\opencode\p2\contact_sheet.jpg` |
