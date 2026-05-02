# Ship Pack — Commercial Intelligence OS

Everything needed to put this in front of an audience.

---

## 1. One-command deploy

### Vercel (recommended)

```bash
cd prototypes/commercial-intelligence-os
npx vercel --prod
```

Follow the prompts (login → confirm project name → confirm root). The build runs on Vercel's infra and you get a public URL in ~60 seconds.

After first deploy, set this env var in the Vercel dashboard for correct OG / Twitter share previews:

```
NEXT_PUBLIC_SITE_URL = https://your-vercel-url.vercel.app
```

Then redeploy: `npx vercel --prod`.

### Local preview before deploy

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve production build locally
```

---

## 2. LinkedIn share copy

Three variants. Pick one.

### Variant A — short, system-builder framing

> I have been building a prototype of an AI-native Commercial Intelligence OS for energy services.
>
> It converts public tender, award, EOI, and competitor documents into structured commercial intelligence — bid/no-bid logic, win/loss memory, competitor positioning, executive briefs, and sales actions.
>
> Demo dataset is built from public award documents only (Oil India, Invictus / Baker Hughes, SLB / Petrobras, Halliburton Guyana). No confidential RFPs.
>
> Live: [your-vercel-url]
>
> The direction: commercial teams will not just search for opportunities — they will operate through intelligence systems.

### Variant B — outcome-first

> Five public energy tender documents → structured commercial intelligence in one prototype.
>
> What it produces from public-source signals alone:
> – tender intelligence board (5 sources, 3 service lines)
> – competitor radar (Big-3 positioning)
> – win/loss memory (5 patterns detected)
> – executive briefs (decision-required format)
> – sales action library (account briefs, comparisons, cross-sell scans)
>
> Built as a working prototype to test one thesis: a single intelligence system can replace ad-hoc tender research, manual competitor tracking, and improvised executive reporting in energy services.
>
> Live: [your-vercel-url]

### Variant C — engineering / technical framing

> A weekend build: Commercial Intelligence OS for energy services.
>
> Stack: Next.js 16, TypeScript, Tailwind. Pure static SSG — no backend in v1. Vault-wired: tender ingest pages flow automatically from the underlying knowledge graph.
>
> What's interesting:
> – schema-driven extraction (every tender lands in the same 30-field shape)
> – decision engine on 4 axes × 5 levels
> – persistent corp memory pattern (filter + memory + retrieval triad)
> – DISA loop architecture (Discover → Ingest → Synthesize → Apply) explicit in the UI
> – public-source-only demo data (no NDA exposure)
>
> Live: [your-vercel-url]

---

## 3. Demo flow for screen-recording (60 seconds)

1. **Open dashboard** (5s) — let viewer see KPIs + 6 module cards
2. **Tender Intelligence** (10s) — table view, scroll the 5 tenders
3. **Open Oil India — Wireline Logging** (15s) — show field grid, scoring matrix, win themes, **coverage radar** (this is the "wow" element)
4. **Open executive brief** (10s) — show decision-required format + approve/reject
5. **Click Approve** (5s) — show persistent localStorage state-change feedback
6. **Back to Memory** (10s) — scroll patterns detected
7. **Competitors** (5s) — quick scroll Big-3 cards

Tools that work well: Loom, CleanShot X, Vercel's built-in screen recording on the deployment preview page.

---

## 4. What's solid (you can defend it)

- **Public-source-only data** — no NDA exposure, no fake confidentiality
- **Honest evidence labels** — every brief has "Pending — bid director review required"
- **Real audit trail** — Approve/Reject persists per-brief in localStorage with reset
- **Vault wiring** — when you ingest a real tender via [`system/prompts/ingest-tender-source.md`](../../system/prompts/ingest-tender-source.md), it flows to the UI automatically (badge: `LIVE VAULT · N INGESTED`)
- **Accessibility** — `:focus-visible`, skip-link, reduced-motion, semantic landmarks, aria-current on nav, aria-pressed on toggles
- **Responsive** — mobile drawer, table degrades to card view, radar chart stacks vertically on narrow screens
- **Branded** — auto-generated 1200×630 OG image + 32×32 favicon + 180×180 apple-icon via `next/og`

## 5. What you should NOT claim

- **Not predictive** — scores are heuristic, label them as such ("prototype logic")
- **Not multi-tenant** — single-user demo
- **No real backend** — local JSON / vault read at build time; no DB, no auth
- **No real ingest pipeline** — the `system/prompts/ingest-tender-source.md` is the agent prompt, not an automated crawler
- **5 sources is a tiny sample** — patterns are baselines, not validated insights

If asked "is this real?" → "It's a working prototype demonstrating one workflow end-to-end on public data. The architecture is real. The dataset is intentionally small to keep the demo honest."

---

## 6. Quick post-deploy checklist

After `npx vercel --prod` succeeds:

- [ ] Open the production URL
- [ ] Click through: dashboard → tenders → tender detail → brief → memory → competitors
- [ ] Toggle approve/reject on a brief, refresh, confirm state persists
- [ ] Open dev tools, check Network tab — confirm `/opengraph-image` and `/icon` resolve as PNG
- [ ] Test mobile: open the URL on phone, confirm hamburger drawer works
- [ ] Run [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) on the URL — confirm OG image renders
- [ ] Set `NEXT_PUBLIC_SITE_URL` env var in Vercel dashboard if not done at first deploy
- [ ] Re-deploy if env var was just added: `npx vercel --prod`

---

## 7. If something breaks

- **Build fails on Vercel** — check `package.json` Node version: needs 18.17+ or 20+. Vercel defaults to current.
- **OG image returns 500** — check `next/og` is correctly imported and runtime is `"edge"` (string literal, not variable)
- **Vault wiring not picking up tenders** — check `wiki/sources/tenders/` exists at deploy root + each `.md` has frontmatter with `slug` and `title`
- **Tabs/spaces look wrong on mobile** — clear browser cache; CSS shipped fine
- **localStorage state lost** — that's the design; there's no server-side persistence in v1

---

That's the ship pack. Deploy, share, iterate.
