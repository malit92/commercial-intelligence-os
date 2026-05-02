# LIVE — Commercial Intelligence OS

Everything needed to put this in front of an audience: pre-flight checks, two deployment paths, LinkedIn description, elevator pitch.

---

## 1. Pre-flight verification (already done)

| Check | Method | Result |
|---|---|---|
| Production build compiles | `npm run build` | ✅ 16 routes generated, TypeScript strict passes |
| Production server boots | `npm start` then `curl /` | ✅ HTTP 200, 64 KB rendered HTML, correct title/H1 |
| All 8 main routes | `curl` smoke test | ✅ /, /tenders, /tenders/[id], /briefs, /briefs/[id], /competitors, /memory, /sales-actions all 200 |
| 404 page works | `curl /not-existing` | ✅ Returns 404, custom not-found page |
| OG image generates | `curl /opengraph-image` | ✅ 180 KB PNG, content-type image/png |
| Favicon generates | `curl /icon` | ✅ 1.4 KB PNG, 32×32 |
| Apple touch icon | `curl /apple-icon` | ✅ 27 KB PNG, 180×180 |
| Twitter card | `curl /twitter-image` | ✅ 180 KB PNG (same as OG) |
| Mobile responsive markers in HTML | grep `md:` `lg:` `xs:` | ✅ 8 md-grid + 8 lg-grid + 2 xs breakpoints |
| Hamburger menu (mobile) | grep `aria-controls="mobile-nav"` | ✅ Present, with aria-expanded toggle |
| Skip-to-content link | grep `class="skip-link"` | ✅ Present in body |
| Active route indicator | grep `aria-current="page"` | ✅ Present on dashboard nav |
| Reduced-motion support | grep `motion-safe` | ✅ 12 occurrences in dashboard HTML |
| React errors / hydration warnings | grep `Hydration|Error|Warning` | ✅ None found |
| Static export build (for GH Pages) | `npm run build:pages` | ✅ `out/` directory with 17 HTML pages |
| Premium look | dark navy + teal/blue/amber accents, stagger entrance, CSS-shimmer skeletons, SVG coverage radar, line-art empty states, OG image with brand chips | ✅ |

### What "looks premium" actually means in this build

- Dark navy (#050d1f) base + radial teal/blue gradients
- Subtle 32px grid texture overlay
- Stagger fade-in on every card grid (0/40/80/120/...ms delays)
- CSS-shimmer skeletons on route transitions
- SVG coverage radar on tender detail (the visual hook)
- Line-art empty-state illustrations (search / no-data / no-briefs / off-map)
- Branded 1200×630 OG image with module chips
- Filled primary CTA + outlined secondary + ghost tertiary hierarchy
- `:focus-visible` outline (teal 2px) on every interactive element
- `prefers-reduced-motion` honoured everywhere

---

## 2. About `index.html` — important clarification

There is **no static `index.html` in the source tree** when you run `npm run dev` or `npm run build` (the standard Vercel path) — Next.js renders pages on demand or at build time as Server Components.

**Three ways to "open the site":**

### A. Local dev server (the usual way)
```bash
npm run dev
# Opens at http://localhost:3000
```

### B. Local production preview
```bash
npm run build
npm start
# Same URL, runs the production build
```

### C. Static HTML files (only after `npm run build:pages`)
```bash
npm run build:pages
# Generates fully static HTML in `out/`
ls out/
# index.html, 404.html, briefs/, competitors/, memory/, ...
```

After option C, `out/index.html` is a real file. But — opening it via `file://` in a browser will mostly work, but `_next/...` asset paths assume HTTP serving. For a faithful local preview of static export:

```bash
npx serve out
# or
npx http-server out -p 8080
# Opens at http://localhost:8080
```

---

## 3. Deploy path A — Vercel (recommended, 60 seconds)

### Why Vercel
- **Dynamic OG image works** (LinkedIn / Twitter share preview)
- Per-tender pages stay SSG, image routes stay edge-runtime
- Free tier covers a personal demo
- Auto-deploys on git push

### Steps

```bash
cd prototypes/commercial-intelligence-os
npx vercel
```

First time it asks:

| Prompt | Answer |
|---|---|
| Log in to Vercel | Continue with GitHub (or Email) |
| Set up and deploy? | `Y` |
| Which scope? | your username (Enter) |
| Link to existing project? | `N` |
| Project name | `commercial-intelligence-os` (Enter) |
| Directory | `./` (Enter) |
| Override settings? | `N` |

In ~60 seconds you get:

```
✅ Production: https://commercial-intelligence-os-xxxx.vercel.app
```

**That URL is the one you put in the LinkedIn post.**

### After first deploy — set env var for OG share preview

Vercel dashboard → Settings → Environment Variables:

```
NEXT_PUBLIC_SITE_URL = https://commercial-intelligence-os-xxxx.vercel.app
```

Then redeploy:
```bash
npx vercel --prod
```

### Verify OG works after deploy
```
https://www.linkedin.com/post-inspector/inspect/<your-vercel-url>
```

Should show the 1200×630 brand image with CI logo + module chips.

---

## 4. Deploy path B — GitHub Pages

### Why GH Pages (and the trade-offs)
- ✅ Free, runs on existing GH account
- ✅ Site itself works perfectly as static HTML
- ⚠️ **Dynamic OG image / favicon don't generate at build time** — LinkedIn share preview will be missing the brand image, just text
- ⚠️ All routes work, but image routes 404
- ✅ Acceptable if you mostly share screenshots / a video on LinkedIn rather than the URL itself

### Option B.1 — Manual (one-shot deploy)

```bash
cd prototypes/commercial-intelligence-os
npm run build:pages
# Builds to ./out/

# Copy out/ contents to your gh-pages branch
git checkout --orphan gh-pages
git rm -rf .
cp -r out/* .
touch .nojekyll
git add .
git commit -m "Deploy static export"
git push origin gh-pages

# In GitHub repo settings → Pages → Source: branch `gh-pages`, folder `/`
```

After 30–60 seconds: `https://<username>.github.io/<repo-name>/`

### Option B.2 — Automated via GitHub Actions

Already shipped at [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml). To activate:

1. Push the entire `Jarvis-test/` repo to GitHub (or just `prototypes/commercial-intelligence-os/` as its own repo)
2. Repo Settings → Pages → **Source: GitHub Actions**
3. Push to `main` → workflow auto-builds + deploys
4. URL appears in the Actions tab after deploy

### Important: `basePath` for repo-name URL

If your repo is `username/my-prototype` (not `username/username.github.io`), the deploy URL will be `https://username.github.io/my-prototype/`. The provided workflow handles this automatically by setting `BASE_PATH=/my-prototype`. For manual deploy, set the env var before building:

```bash
BASE_PATH=/my-prototype DEPLOY_TARGET=github-pages npm run build:pages
```

---

## 5. LinkedIn description — pick one

Three calibrations of the same message. Drop in whichever sounds like you.

### Variant A — short, system-builder framing

> I have been building a prototype of an AI-native Commercial Intelligence OS for energy services.
>
> It converts public tender, award, EOI, and competitor documents into structured commercial intelligence — bid/no-bid logic, win/loss memory, competitor positioning, executive briefs, and sales actions.
>
> Demo dataset is built from public award documents only (Oil India, Invictus / Baker Hughes, SLB / Petrobras, Halliburton Guyana). No confidential RFPs.
>
> Live: ▸ [your-deploy-url]
>
> The direction: commercial teams will not just search for opportunities — they will operate through intelligence systems.

### Variant B — outcome-first listicle

> Five public energy tender documents → structured commercial intelligence in one prototype.
>
> What it produces from public-source signals alone:
> – tender intelligence board (5 sources, 3 service lines, 4-axis decision engine)
> – competitor radar (Big-3 positioning from public award patterns)
> – win/loss memory (5 patterns detected, persistent corp memory model)
> – executive briefs (decision-required format, approve/reject persists in browser)
> – sales action library (account briefs, comparisons, cross-sell scans)
>
> Built as a working prototype to test one thesis: a single intelligence system can replace ad-hoc tender research, manual competitor tracking, and improvised executive reporting in energy services.
>
> Live: ▸ [your-deploy-url]

### Variant C — engineering / technical framing

> A weekend build: Commercial Intelligence OS for energy services.
>
> Stack: Next.js 16, TypeScript, Tailwind. Pure SSG — no backend in v1. Vault-wired: tender ingest pages flow automatically from the underlying knowledge graph.
>
> What's interesting:
> – schema-driven extraction (every tender lands in the same 30-field shape)
> – decision engine on 4 axes × 5 levels with coverage radar visualization
> – persistent corp memory pattern (filter + memory + retrieval triad)
> – DISA loop architecture (Discover → Ingest → Synthesize → Apply) explicit in the UI
> – public-source-only demo data (no NDA exposure)
>
> Live: ▸ [your-deploy-url]

---

## 6. Elevator pitch — one sentence variants

Pick the one that matches the room.

### To a sales / commercial director

> A commercial intelligence system for energy services that turns every public tender, award, and EOI document into structured win/loss memory, executive briefs, and bid/no-bid logic — so your sales team operates through one source of truth instead of twelve scattered spreadsheets.

### To a CTO / engineering audience

> An AI-native operating system that ingests unstructured tender documents into a 30-field schema, scores them on a 4-axis decision engine, and surfaces persistent competitor + win/loss memory through a Next.js front-end wired directly to a markdown knowledge graph.

### To an investor / business audience

> The "Bloomberg Terminal" for energy-services commercial teams: every public tender signal in your category, structured, scored, memorized, and turned into executive briefs — so bid directors stop researching and start deciding.

### To a recruiter / job interview

> A working prototype I built end-to-end — Next.js, TypeScript, Tailwind, vault-wired data pipeline — that demonstrates how AI-native systems can replace fragmented commercial workflows in energy services.

### To a peer / generalist

> A single dashboard that turns every public energy-services tender into structured intelligence — winners, competitors, win patterns, and decision-ready briefs.

---

## 7. The single command to put this live

```bash
cd c:/Users/ildmu/Jarvis-test/prototypes/commercial-intelligence-os && npx vercel --prod
```

Run it. Copy the `Production:` URL it prints. Paste into the LinkedIn variant of your choice. Done.

If you'd rather GitHub Pages: push the repo, enable Pages with GitHub Actions source, get URL from the Actions tab. Same shape, different host.

---

## 8. Honest scope (don't over-claim)

When asked "is this real?" — answer: it is a **working prototype demonstrating one workflow end-to-end on public data**. The architecture is real. The dataset is intentionally small (5 sources) to keep the demo honest.

Do **not** claim:
- Predictive accuracy (scores are heuristic, labelled "Prototype Logic")
- Multi-tenant production system
- Real-time crawler / ingest pipeline (the ingest is an agent prompt, not autonomous yet)
- Validated competitive moat (sample is too small)

Do claim:
- Public-source-only ethics
- Schema-driven extraction (30 fields)
- Vault-wired data flow (when you ingest a tender, it appears in the UI automatically)
- DISA loop architecture as the operating model
- Accessibility (focus-visible, skip link, reduced-motion, semantic landmarks)
