# Hyuha Gerald — Personal Site

A fast, self-contained React site positioning Hyuha Gerald as a senior full-stack engineer
specialising in core banking, SACCO and fintech systems.

**Stack:** Vite 7 · React 19 · Tailwind CSS v4 · React Router 7 · Framer Motion · Lucide icons.
No backend, no database, no third-party form service — it deploys as static files.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # → dist/
npm run preview    # serve the production build locally
```

---

## Editing content

**Almost everything you will want to change lives in `src/content/`.** You should not need to
touch a component to update the site.

| File | What it holds |
|---|---|
| `src/content/profile.js` | Your name, contact details, socials, metrics, process steps, problem statements, About copy, FAQ |
| `src/content/services.js` | The five service cards |
| `src/content/projects.js` | Both case studies |

### ⚠️ Placeholders to replace

Search the codebase for `TODO` — every one is in `src/content/profile.js`.

1. **WhatsApp number** — `profile.whatsapp`, digits only in international format
   (e.g. `256772123456`). Then set `whatsappIsPlaceholder: false` to remove the warning shown
   on the contact card.
2. **CV** — drop your PDF at `public/cv.pdf`, then set `profile.cvAvailable = true`.
   The flag matters: the SPA rewrite makes *any* unmatched path return `index.html`, so a
   missing `/cv.pdf` would download a renamed HTML file rather than 404. While the flag is
   `false` the button stays visible but asks for the CV by email instead, so nothing on the
   live site is ever broken.
3. **Headshot** — drop a photo at `public/headshot.jpg`, then set
   `profile.headshot = '/headshot.jpg'`. Until then the About section renders an `HG` monogram.
4. **Calendly** — set `profile.calendly` to your booking URL. While it is `null`, every
   "Book a call" button scrolls to the contact section instead, so nothing is ever dead.
5. **GitHub** — uncomment the GitHub entry in `profile.socials`.
6. **Domain** — if you buy one, update `profile.siteUrl` **and** the absolute URLs in
   `index.html` (canonical, OG, JSON-LD), `public/robots.txt` and `public/sitemap.xml`.

### Review before publishing

- `src/content/projects.js` — the **Agritungo Dairy** entry was written from a description, not
  from the codebase. Read it and correct anything inaccurate.
- `src/content/profile.js` — the `about` section is written to be true as far as it is known;
  make it yours. Specific personal detail converts far better than generic professional copy.
### Framing: your capability, not your employer's products

The work section is deliberately built so it does **not** read as a showcase of Ahuriire's
products. In each case study:

- the **capability** is the headline ("A core banking platform for SACCOs and microfinance") —
  that is what a prospective client is buying;
- the **product name is attribution** — smaller, secondary, an employment credit;
- **`myRole`** sits directly under the headline, listing what was specifically yours;
- platform-wide metrics are labelled *"Platform scale — scale of the system, not a personal
  output claim"*, and `teamNote` states plainly that these are team codebases.

Keep that shape when you edit. Describe **what you built and can build again**, not what the
product does.

### Naming your employer's work

`projects.js` exports a single switch:

```js
export const NAME_WORK = true   // → false hides every product and employer name
```

Set it to `false` and "Irembo Banking", "Agritungo Dairy" and "Ahuriire Uganda Limited"
disappear from the entire site — headings, links, footer, page titles and metadata. The
capability, role, architecture and metrics all remain, so every page still reads correctly.
Both modes are covered by `npm run smoke`.

No screenshots, customer data or source code appear anywhere regardless of the setting.

---

## Deploying to Vercel

1. Push this repo to GitHub.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Vercel detects Vite automatically. Build command `npm run build`, output directory `dist`.
4. Deploy.

`vercel.json` already contains the SPA rewrite, so deep links like `/work/irembo-banking`
resolve instead of 404-ing on refresh.

**Custom domain:** Vercel → Project → Settings → Domains. Then update the absolute URLs listed
under "Domain" above.

### Deploying anywhere else

`npm run build` produces a static `dist/`. Any host works, but the server must rewrite unknown
paths to `index.html` or client-side routes will 404 on direct load.

<details>
<summary>Apache <code>.htaccess</code></summary>

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```
</details>

---

## Regenerating the share image

`public/og-image.svg` is the source. WhatsApp, LinkedIn and X need a raster image, so
`public/og-image.png` (1200×630) is generated from it:

```bash
npm install --no-save sharp
node scripts/og.mjs
```

Re-run it after editing the SVG.

---

## Structure

```
src/
├─ content/        ← all copy and data (edit here)
├─ components/
│  ├─ layout/      Nav, Footer, MobileCta, ScrollToTop
│  ├─ ui/          Button, Section, Chip, Accordion, Metric, Reveal
│  └─ sections/    Hero, Problem, Services, Work, Process, About, Faq, Contact
├─ pages/          Home, CaseStudy, NotFound
├─ hooks/          useSeo, useCountUp
├─ lib/links.js    WhatsApp / mailto / booking link builders
└─ index.css       design tokens (@theme) + base styles
```

## Design and accessibility notes

- Dark "engineered" palette defined as tokens in `src/index.css` under `@theme` — change the
  accent in one place and it propagates everywhere.
- Built mobile-first from 375px. All interactive elements are at least 44×44px.
- A sticky WhatsApp / Book-a-call bar appears on phones only.
- Every animation is wrapped in `prefers-reduced-motion` and stills completely when set.
- Keyboard operable throughout, with a skip link and visible focus rings.
- `Person` and `ProfessionalService` JSON-LD in `index.html` for search engines.
