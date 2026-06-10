# Kash General Suppliers Limited — Marketing Website

A fast, SEO-optimized static marketing site built with **Astro 5** + **Tailwind CSS 4**.
Zero JavaScript by default, fully responsive, and designed to load well on poor networks.

Services covered: **Hospitality** (Airbnb, hotels, lodges), **Food Products** (butchery, farm
produce, restaurants/eateries) and **Transport** (long & short distance, cab hailing, car hire).

---

## 🚀 Quick start

```bash
npm install      # install dependencies
npm run dev      # local dev server → http://localhost:4321
npm run build    # production build → ./dist
npm run preview  # preview the production build locally
```

---

## ✅ Before you go live — 3 things to set

All site-wide content lives in **`src/data/site.ts`**. Update these:

### 1. Web3Forms key (makes the contact form actually send email)
The contact form posts to **Web3Forms**, which relays submissions to `info@shopinn.co.ke`
(your test inbox — change `email` in `site.ts` to the real address later).

1. Go to <https://web3forms.com>, enter the destination email, get a **free access key**.
2. Open `src/data/site.ts` and replace:
   ```ts
   web3formsKey: 'YOUR-WEB3FORMS-ACCESS-KEY',
   ```
   with your real key. That's it — no backend required.

### 2. Real contact details
In `src/data/site.ts`, the phone/WhatsApp numbers are **dummy placeholders**
(`+254 700 000 000`, etc.). Replace them with the real ones.

### 3. The live domain
Currently set to `https://kashgeneralsuppliers.co.ke` in two places — update both when
the real domain is known:
- `astro.config.mjs` → `SITE_URL`
- `public/robots.txt` → the `Sitemap:` line

Then rebuild so the sitemap, canonical URLs and Open Graph tags point at the live domain.

---

## 🖼️ Images

Placeholder photos come from **Pexels** — premium, polished imagery per section:
upscale hospitality (luxury suite, infinity-pool resort, modern skyline); real raw food
supply (raw beef cuts, fresh market produce) plus a plated dish for restaurants; and a sleek
transport fleet (executive sedan, luxury coach for long-distance, SUVs and a G-Wagon).
They're referenced by stable photo IDs and sized on the fly. Pexels photos are free for
commercial use with no attribution required. Each image sits on a **branded gradient
placeholder**, so even on a very slow connection the layout looks intentional while photos
stream in. Swap any photo by changing its ID in `src/data/site.ts`.

When the client provides real images:
- Drop them in `src/assets/` or `public/`.
- Swap the `img(...)` URLs in `src/data/site.ts` (and the few inline ones in `about.astro`).
- For best performance, prefer importing local images so Astro can optimize them.

---

## 📈 SEO features built in

- Per-page `<title>`, meta description, keywords, canonical URLs
- Open Graph + Twitter Card tags (with a branded `og-image.png`)
- JSON-LD structured data: `LocalBusiness`, `WebSite`, `Service`, `OfferCatalog`,
  `BreadcrumbList`, `ContactPoint`
- Auto-generated `sitemap-index.xml` + `robots.txt`
- Semantic HTML, descriptive alt text, skip-to-content link
- `lang="en-KE"` + Kenya-wide `areaServed` targeting
- Fast Core Web Vitals: static HTML, inlined critical CSS, lazy images, preconnect hints

To regenerate the OG image after editing `public/og-image.svg`:
```bash
# renders the SVG to a 1200×630 PNG (used by social scrapers)
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless --force-device-scale-factor=2 --window-size=1200,630 \
  --default-background-color=00000000 \
  --screenshot="$(pwd)/public/og-image.png" "$(pwd)/public/og-image.svg"
```

---

## ☁️ Deploy to Vercel

This is a **static** site — no adapter needed. Vercel auto-detects Astro.

1. Push the repo to GitHub/GitLab.
2. Import it in Vercel → it detects Astro and uses `npm run build` → output `dist`.
3. Add your domain. `vercel.json` already sets caching + security headers.

(Works identically on Netlify or Cloudflare Pages if you change your mind.)

---

## 🗂️ Project structure

```
src/
  components/    Logo, Header, Footer, SEO, SmartImage, ContactForm, CTASection, ServiceDetail
  data/site.ts   ← all copy, contacts, services, testimonials (single source of truth)
  layouts/       BaseLayout (head, SEO, header/footer, reveal + image scripts)
  pages/         index, about, contact, hospitality, food-products, transport, 404
  styles/        global.css (design tokens derived from the KASH logo)
public/          favicon.svg, og-image.png/svg, robots.txt
```

## 🎨 Brand colors (from the KASH logo)

| Token | Hex | From |
|-------|-----|------|
| Blue | `#2C5F8A` | K tile |
| Teal | `#4FB8A8` | A tile |
| Amber | `#E8A33D` | S tile |
| Crimson | `#C8443A` | H tile |
| Ink (text) | `#16242E` | — |
| Sand (background) | `#E9E2D0` | logo backdrop |
