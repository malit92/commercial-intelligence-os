# CLAUDE.md — Commercial Intelligence OS

**Persistent project context. Future AI sessions read this first, before any file.**

This file documents the soul of the project: visual identity, architecture, conventions, philosophy. It is not a TODO list — it is a continuity contract. Edits to this file require strong reason and must be reflected across the codebase.

> **Relationship to parent vault.** This prototype lives inside the larger `Jarvis-test/` knowledge vault. The parent vault has its own `CLAUDE.md` at the repo root that governs the wiki / sources / synthesize operations. **Do not confuse the two.** This `CLAUDE.md` governs only `prototypes/commercial-intelligence-os/`.

---

## 1. PROJECT OVERVIEW

### What this is

**Commercial Intelligence OS** — an AI-native prototype web application that converts public tender, award, EOI, and competitor documents from the **energy services** industry into structured commercial intelligence: bid/no-bid logic, win/loss memory, competitor positioning, executive briefs, and sales actions.

It is a single-page Next.js dashboard (multi-route, but one continuous experience) wired to a markdown knowledge vault. Each tender source flows from raw document → structured 30-field schema → multi-axis scoring → executive brief → persistent corp memory.

### Purpose

To demonstrate one workflow end-to-end on public data:

```
Source → Intelligence → Decision → Action → Memory
```

The prototype is a **proof-of-concept** that a single intelligence system can replace ad-hoc tender research, manual competitor tracking, and improvised executive reporting in energy services. It is not a finished product. The architecture is real; the dataset is intentionally small (5 sources) to keep the demo honest.

### Target audience

Three concentric circles, ranked by importance:

1. **Bid directors / commercial directors / sales operations leads** in energy services (oilfield service companies, drilling-services subcontractors, completions vendors). They are the buyer persona.
2. **CTOs / heads of digital** in the same companies. They evaluate the architecture.
3. **The wider public** on LinkedIn / X who see the deployed URL as a portfolio piece — engineers, AI practitioners, recruiters, peers.

Every UI decision must work for circle 1 first, circle 2 second, circle 3 last.

### Emotional feeling

The interface should feel like **a serious internal commercial intelligence platform**, not a marketing site or developer demo. Adjacent reference points:

- Bloomberg Terminal (for the dense numeric / mono-typeface vibe — but lighter, less hostile)
- Linear / Vercel dashboard (for the dark-navy + accent-gradient palette — but more domain-specific)
- Palantir Foundry screenshots (for the "intelligence platform" gravitas — but stripped of corporate overload)

The user should feel: **this team knows the energy-services domain and ships software**. Not: this is a flashy AI demo.

### UX philosophy

- **Information density over whitespace minimalism.** Bid directors live in spreadsheets and 80-page RFPs. They are not afraid of dense data; they are afraid of imprecise data.
- **Honest scope is a feature.** Stub buttons are visibly disabled with a "Planned" badge. Heuristic scores are labeled "Prototype Logic". Every analysis cites a public source. The design states what it knows and what it doesn't.
- **Decisions stay explicit.** Every decision-required surface has a `Human approval required` badge with a pulsing dot. Approve / Reject buttons persist their state in `localStorage` so the demo feels real even without a backend.
- **One workflow, not five.** Dashboard → tender detail → brief → memory → competitor radar. The user can stray, but the canonical path is one straight line.

### Interaction philosophy

- **Server-first.** The vast majority of the UI is server-rendered. Client components are surgical: navigation, search filter, approval state. There is no SPA-style fetching.
- **Static first, then dynamic.** Routes are static (`○`) or SSG (`●`) by default. Edge runtime (`ƒ`) is reserved for image generation only.
- **Animation is structure, not decoration.** Stagger entrance animations communicate hierarchy (top-level KPIs render first, then modules). Skeletons communicate work-in-progress. Pulse-dots communicate live attention. There are no purely decorative animations.

### Overall aesthetic direction

Dark navy base + radial teal/blue gradients + amber/red accent for warnings + monospace numerics. Mid-density layouts. Small subtle borders (alpha-channel, never solid bright). Subtle 32px grid texture overlay on body. No drop shadows beyond gradient-button glow. Border-radius is consistent (`rounded-md` / `rounded-lg`).

---

## 2. CORE PROJECT RULES

### What must remain consistent (visual + structural identity)

These are **load-bearing decisions**. Do not change them without explicit user instruction.

1. **Color palette** — exact hex values defined in `tailwind.config.ts`. `accent.teal` is the primary action color. `accent.blue` is secondary / informational. `accent.amber` is warning / attention. `accent.red` is danger / lost.
2. **Border-on-dark style** — every container is `bg-graphite-900/60` (semi-transparent) on `border-graphite-700` (solid muted). Never `bg-white` or `bg-{color}-50`.
3. **Section labels** — uppercase 10px tracking-widest in `text-slate-500`. This is the visual fingerprint of every secondary heading.
4. **Card structure** — `rounded-lg border bg-graphite-900/60 p-5` is the default. Variants change accent color, never the base.
5. **Stagger entrance animation** — every grid of cards uses `.stagger-grid` class. Delays at 40ms intervals. `motion-safe:` prefix on all transforms.
6. **HITL approval badges** — every decision-required surface includes `<ApprovalGateBadge />`. The pulse dot is the visual signal of attention.
7. **Mobile drawer** — sticky nav with hamburger ≤md, full nav ≥md. `aria-current="page"` on active route.
8. **Skip-to-content link** — first child of `<body>`. Visible on focus.
9. **`prefers-reduced-motion`** — hard-disabled in `globals.css`. Never override.
10. **OG / favicon / apple-icon** — generated programmatically via `next/og` `ImageResponse`. Never replace with static images unless deploying to GitHub Pages.

### What must NEVER be changed without strong reason

- **Tailwind config color names** (`navy`, `graphite`, `accent.*`). Components reference these by name across 40+ files.
- **`SignalType` / `SourceType` string literals.** Used in `TenderCard`, `SourceTypeBadge`, filter logic, and JSON data shape. Renaming requires touching many files.
- **`Tender` / `Brief` / `Competitor` / `Pattern` types in `lib/types.ts`.** Used by both runtime data and `lib/vault-reader.ts`. Schema changes propagate.
- **Folder layout under `app/`.** Routes are public URLs. Renaming `tenders` → `bids` would break shareable links and the vault wiring path conventions.
- **`stagger-grid` CSS class name.** Used in 9 places. Renaming requires tracking every grid.

### Continuity over novelty (operating principle)

When a new feature seems to need a new pattern, default to **extending an existing system** instead. Examples:

- New page header? Use the same `text-2xl md:text-3xl font-semibold tracking-tight text-slate-100` h1 + `text-[10px] uppercase tracking-widest text-slate-500` module label.
- New card type? Use `<Card accent="...">` first. Only create a new component if the variants don't compose.
- New CTA? Use `<Button variant="...">`. Adding a 5th variant is a last resort.
- New empty state? Add a 5th illustration to `EmptyState.tsx`, don't create a new component.

The product should feel like one designer iterating, not five designers contributing.

---

## 3. DESIGN SYSTEM

### Colors

All hex values authoritative. Defined in `tailwind.config.ts` under `theme.extend.colors`.

#### Surface (background)

| Token | Hex | Use |
|---|---|---|
| `navy.950` | `#050d1f` | Body base background. The deepest layer. |
| `navy.900` | `#0a1628` | Elevated container background (rare; section frames like "What this prototype proves") |
| `navy.800` | `#101e36` | Reserved (currently unused) |
| `navy.700` | `#172a48` | Reserved (currently unused) |
| `graphite.900` | `#0f1419` | Card / panel base — used at `/60` opacity over body |
| `graphite.800` | `#1a2128` | Hover state for cards / buttons; also for "ghost" button base at `/60` |
| `graphite.700` | `#262d36` | Muted border (default card border) |

**Pattern:** body is `navy.950`, cards are `graphite.900/60` (alpha so the body texture shows through), borders are `graphite.700`. Hover deepens cards to `graphite.800/60`.

#### Accent (action)

| Token | Hex | Semantic role |
|---|---|---|
| `accent.teal` | `#14b8a6` | **Primary action.** Approve. Open. Active route. Coverage radar fill. CI logo. Live vault badge. |
| `accent.blue` | `#3b82f6` | **Information / secondary.** Brief decision banner. Competitor radar links. SLB / mega-tier signals. CI logo gradient end. |
| `accent.amber` | `#f59e0b` | **Warning / attention.** ApprovalGateBadge pulse dot. Risk numbering. EOI signal type. Pending status. |
| `accent.red` | `#ef4444` | **Danger / loss.** Reject button. Past lost / competitor signal type. Weakness markers. |
| `accent.green` | `#10b981` | Reserved (currently unused — kept for future "approved + executed" state) |

**Opacity convention.** Accents are used at three opacities:
- `/10` — subtle background tint behind text (e.g., `bg-accent-teal/10`)
- `/40` — border (e.g., `border-accent-teal/40`)
- `/60` — stronger border on hover (e.g., `hover:border-accent-teal/60`)
- (full) — solid fill for primary buttons (e.g., `bg-accent-teal`)

This 10/40/60/100 scale is the visual rhythm. Don't use `/20`, `/30`, `/50`, `/80` unless explicitly needed.

#### Text

Tailwind's `slate` palette is used directly:

| Token | Hex | Use |
|---|---|---|
| `slate-100` | `#f1f5f9` | Primary headings, h1 text |
| `slate-200` | `#e2e8f0` | Body emphasis, h2 |
| `slate-300` | `#cbd5e1` | Body default |
| `slate-400` | `#94a3b8` | Subdued body, descriptions |
| `slate-500` | `#64748b` | Section labels, captions, footer |
| `slate-600` | `#475569` | Decorative dots, italic notes |
| `slate-700` | `#334155` | Mute borders for non-accent badges |

**Never** use `text-white`, `text-black`, `text-gray-*`. Slate-only.

#### Background gradients (subtle, only on body)

Defined in `globals.css` as `body::before`:

```css
radial-gradient(circle at 20% 0%, rgba(20, 184, 166, 0.08), transparent 50%),
radial-gradient(circle at 80% 100%, rgba(59, 130, 246, 0.06), transparent 50%),
linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px),  /* horizontal grid */
linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px); /* vertical grid */
```

Two 8% radial gradients (teal top-left + blue bottom-right) plus a 32px grid texture at 1.5% white. **Do not move these into individual pages.** They are body-level only.

#### Glow / shadow

There are no traditional drop shadows. The only "glow" is on the apple-icon CI mark via `box-shadow: 0 8px 24px rgba(20, 184, 166, 0.25)` and on `<Button variant="primary">` implicitly through the bright teal color contrast against navy background. **Avoid adding `shadow-md` / `shadow-lg` to cards** — it breaks the flat-but-luminous aesthetic.

#### Selection

`::selection { background: rgba(20, 184, 166, 0.3); color: #f0fdfa; }` — selected text gets a teal highlight. This carries brand identity into native browser behavior.

---

### Typography

#### Fonts

```ts
fontFamily: {
  sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
  mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "monospace"],
}
```

System fonts only. **No web fonts.** This keeps bundle small and rendering instant.

#### Numeric features

Body has `font-feature-settings: "cv02", "cv03", "cv04", "cv11", "tnum"` and `font-variant-numeric: tabular-nums`. All numbers align by column. **Always use `font-mono` for scores, KPI values, percentages, and IDs** — it doubles down on the data-platform feel.

#### Hierarchy

| Level | Tailwind classes | Pixel size (default → md) | Use |
|---|---|---|---|
| `h1` | `text-2xl md:text-3xl font-semibold tracking-tight text-slate-100 leading-tight` | 24px → 30px | Page titles only. One per route. |
| `h2` (visible) | `text-sm font-semibold text-slate-200` or `text-lg font-semibold text-slate-100` | 14–18px | Card group headings, section explainers |
| `h2` (label-only, sr-only-equivalent) | `text-[10px] uppercase tracking-widest text-slate-500` | 10px | Section labels (most common pattern) |
| Card title | `font-semibold text-slate-100 tracking-tight` (size inherited) | 14–16px | Card-level headings |
| Body | `text-sm text-slate-300 leading-relaxed` | 14px | Default reading text |
| Body emphasis | `text-base text-slate-200 leading-relaxed` | 16px | TL;DR, brief subjects, hero copy |
| Caption | `text-xs text-slate-500` | 12px | Footnotes, evidence captions |
| Tag / micro | `text-[10px] uppercase tracking-widest` | 10px | Section labels, badges, status text |

**`tracking-widest` (0.1em) is reserved for the 10px micro-tag style.** It's the visual fingerprint of "this is a label, not a heading."

#### Line heights

- `leading-tight` (1.25) — h1, page titles, multi-line card titles
- `leading-relaxed` (1.625) — body paragraphs, descriptions
- Default — short labels, single-line elements

#### Density

Cards are mid-dense: 5–8 lines of content max. The dashboard KPI tile is "label / number / hint" three-line minimum (96px enforced via `min-h-[96px]`). **Do not pack more than 8 lines into a single card** — it breaks scanability.

---

### Spacing system

#### Container

```tsx
<main className="max-w-7xl mx-auto px-6 py-8 md:py-10 lg:py-12">
```

`max-w-7xl` (1280px) horizontal, `px-6` (24px) consistent on all breakpoints. Vertical padding scales: 32px / 40px / 48px.

#### Section spacing

Pages use `space-y-8 md:space-y-10` (32 / 40px between major sections) or `space-y-8 md:space-y-10 lg:space-y-12` for the dashboard (extra breathing room).

#### Card padding

| Padding | Use |
|---|---|
| `p-3` | Field tiles in tender detail (compact info-pairs) |
| `p-4` | KPI tiles (dense numeric) |
| `p-5` | **Default card padding.** Most cards. |
| `p-6` | CompetitorRadar cards (denser internal content needs more breathing room) |

The `<Card>` component takes `padding="sm" | "md" | "lg"` mapping to `p-4 / p-5 / p-6`. Default is `md`.

#### Grid gaps

| Gap | Use |
|---|---|
| `gap-1.5` | Tight badge groups |
| `gap-2` | Button bars |
| `gap-3` | KPI grids, badge clusters, dense info |
| `gap-4` | Card grids (most common) |
| `gap-6` | Section-level (e.g., competitor cards stacked vertically) |

Grids use `auto-rows-fr` to enforce equal row heights when card content varies.

#### Vertical rhythm inside cards

```tsx
<Card>
  <CardLabel>...</CardLabel>     {/* mb-3 baked in */}
  <p className="text-sm text-slate-300">body</p>
  <div className="mt-3 sm:mt-4">subordinate content</div>
</Card>
```

`mb-3` is the canonical label-to-content gap. `mt-3` / `mt-4` is the canonical content-block separator.

---

### Component style language

#### Border radius

- `rounded` (4px) — micro elements (focus outline)
- `rounded-md` (6px) — buttons, badges, tags
- `rounded-lg` (8px) — cards, panels, sections
- `rounded-full` — pulse dots, decorative circles
- `rounded-[N]` — only the CI logo (28px on apple-icon, 12px on OG)

**All cards are `rounded-lg`. Never `rounded-xl` or `rounded-2xl`.**

#### Borders

```
border-graphite-700      → default neutral
border-graphite-800      → muted (less prominent than 700? actually 800 is darker = less prominent; used for inner separators)
border-{accent}/40       → accent border (default highlighting)
border-{accent}/60       → accent border on hover
border-dashed border-graphite-700  → empty states only
```

Border width is always `1px` (Tailwind default `border`). Never `border-2`.

#### Backdrop blur

Reserved for the sticky `<Nav>`: `backdrop-blur-sm bg-navy-950/80`. This creates a subtle translucent header that lets body texture show through during scroll. Never use blur elsewhere.

#### Hover behavior (canonical pattern)

```tsx
className="motion-safe:transition-all motion-safe:hover:-translate-y-0.5 hover:border-{accent}/60 hover:bg-graphite-800/60 transition-colors"
```

Three concurrent effects:
1. `-translate-y-0.5` (2px lift) — only when motion-safe
2. `border` color intensifies
3. `bg` deepens slightly

For non-card elements (links, plain buttons): only color change, no transform.

#### Transitions

- `transition-colors` — default (150ms, ease)
- `motion-safe:transition-all` — when transform is involved
- `transition-[max-height] duration-200 ease-out` — for the mobile drawer collapse

Never use `transition-transform` alone. Always pair with motion-safe.

#### Animations

Three custom animations defined in `globals.css`:

1. **`fadeInUp`** — 8px translateY + opacity, 360ms `cubic-bezier(0.22, 0.61, 0.36, 1)`, `animation-fill-mode: backwards`. Used via `.fade-in-up` class on single elements.

2. **`stagger-grid`** — children of `.stagger-grid` get `fadeInUp` with delays at 40ms intervals (0 / 40 / 80 / 120 / ... / 440ms for up to 12 children). Used on every card grid.

3. **`skeleton-shimmer`** — `background-position: -200% 0 → 200% 0`, 1.6s ease-in-out infinite. The `.skeleton` class applies a 90deg gradient and runs this animation. Used by `<Skeleton>`, `<SkeletonText>`, `<SkeletonCard>` in `loading.tsx` files.

**`prefers-reduced-motion: reduce`** is a hard cut: animation duration becomes 0.01ms, transform is forced to none, opacity to 1. The `motion-safe:` prefix is a belt-and-braces redundancy.

---

## 4. UI/UX PHILOSOPHY

### Information density

Bid directors and CTOs need data. The dashboard shows 6 KPIs + 6 modules above the fold on desktop. The tender detail page has 8 fact tiles + 4-axis scoring + win themes + risks + coverage radar + evidence panel + 4 CTAs — all on a single scrollable page.

**Don't hide data behind tabs / accordions / modals.** If it's important enough to render, it's important enough to scroll past.

### Information hierarchy

Three levels:

1. **Page-defining** — h1 + decision-required banner (if applicable) + KPIs. Above the fold.
2. **Body content** — multi-section flow. Each section starts with a 10px uppercase label.
3. **Footnotes / evidence** — at the bottom of the section or page. Always cited, never hidden.

Section labels (10px uppercase) are the bones. They tell the user "you're in section X." Without them, dense pages feel undifferentiated.

### Animation behavior

Animations communicate **structure**, not flair:

- **Stagger entrance** on grids tells the user "these items are siblings, here they come in order."
- **Skeleton shimmer** during route transitions tells the user "work is happening."
- **Pulse dot** on approval badges tells the user "attention here."
- **Hover lift** on cards tells the user "this is interactive, you can click."

Avoid: parallax, scroll-driven animations, easter eggs, marquee text, "wow" entrances, hero reveals. The product is for serious work.

### Layouts scale responsively

Mobile-first, but content is the same. We don't hide content on mobile. We restack:

- Tables: hide non-critical columns (`hidden md:table-cell`)
- Grids: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Coverage radar: side-by-side legend → stacked vertically on `<md`
- Nav: full inline ≥md → hamburger drawer ≤md

### Emotional tone

- **Calm.** Dark navy background, no flashy colors competing for attention.
- **Confident.** Section labels are crisp. Numbers are mono. No exclamation marks anywhere.
- **Honest.** "Prototype Logic" labels. "Public-source demo" badges. "Not disclosed in public source" instead of fake numbers.
- **Technical.** Score values like `4/5`. Coverage percentages like `93%`. SVG radar with mathematical polygon math, not a charting library.

### Perceived intelligence

The product should feel like the team understands the problem. Three signals:

1. **Specific terminology.** "Bid director", "win/loss memory", "incumbent", "pre-qualification". Not generic "user", "data point", "results".
2. **Public-source ethics surfaced as a feature.** Empty contract values say "Not disclosed in public source" — the product knows what it doesn't know.
3. **Multi-axis decision logic.** 4-axis × 5-level scoring is a real bid-management pattern (analogous to MEDDIC, BANT). It's not invented for the demo.

### Perceived premium level

Mid-premium. Not Apple-luxury (which would be wasteful whitespace). Not budget (which would be flat colors, sans depth). The reference is "I built my own internal terminal at a serious shop."

### Perceived speed

Pure SSG means every route is instant on subsequent loads. Stagger animations are 360ms — fast enough not to feel laggy, slow enough to register. Skeleton shimmer never lasts long because the build is static. The product should feel "always already loaded."

### Perceived modernity

Next.js 16 + Turbopack + edge-rendered images + Tailwind 3 + TypeScript strict. The stack itself signals contemporary. Stagger animations + reduced-motion support + focus-visible rings + skip-to-content + active-route ARIA all signal "built by someone who reads MDN in 2026, not 2018."

---

## 5. FRONTEND ARCHITECTURE

### Framework

**Next.js 16.2.4** (App Router, Turbopack). React 18.3. TypeScript strict.

### Folder organization

```
prototypes/commercial-intelligence-os/
├── app/                          ← Next.js App Router. One folder per route.
│   ├── layout.tsx                ← Root layout (skip link + Nav + main + footer)
│   ├── page.tsx                  ← Dashboard (/)
│   ├── globals.css               ← Tailwind base + custom CSS (animations, focus)
│   ├── error.tsx                 ← Global error boundary (client component)
│   ├── not-found.tsx             ← Custom 404 (uses EmptyState illustration)
│   ├── loading.tsx               ← Root loading skeleton
│   ├── opengraph-image.tsx       ← 1200×630 OG image (next/og, edge runtime)
│   ├── twitter-image.tsx         ← Re-exports OG composition (different metadata)
│   ├── icon.tsx                  ← 32×32 favicon
│   ├── apple-icon.tsx            ← 180×180 home-screen icon
│   ├── tenders/
│   │   ├── page.tsx              ← Tender Intelligence Board (/tenders)
│   │   └── [id]/
│   │       ├── page.tsx          ← Tender detail (/tenders/[id]) — SSG via generateStaticParams
│   │       └── loading.tsx       ← Skeleton matching the detail layout
│   ├── briefs/
│   │   ├── page.tsx              ← Briefs index
│   │   ├── loading.tsx
│   │   └── [id]/
│   │       ├── page.tsx          ← Brief detail — SSG
│   │       └── loading.tsx
│   ├── competitors/page.tsx      ← Big-3 radar
│   ├── memory/page.tsx           ← Win/Loss + patterns
│   └── sales-actions/page.tsx    ← Action library
├── components/                   ← 18 components, all PascalCase, all default-export
│   ├── Nav.tsx                   ← "use client" — usePathname + mobile drawer
│   ├── Button.tsx                ← Variants: primary | secondary | ghost | danger
│   ├── Card.tsx                  ← Generic + CardLabel sub-component
│   ├── DashboardCard.tsx         ← Module navigation cards on /
│   ├── KpiTile.tsx               ← KPI numeric tiles
│   ├── TenderCard.tsx            ← Card variant for tender list
│   ├── TenderFilter.tsx          ← "use client" — search + signal-type filter
│   ├── ScoreMatrix.tsx           ← 4-axis bar visual
│   ├── RiskPanel.tsx
│   ├── WinThemesPanel.tsx
│   ├── EvidencePanel.tsx         ← Source URL + secondary refs
│   ├── CompetitorRadar.tsx       ← Big-3 profile card
│   ├── CoverageRadar.tsx         ← SVG radar chart (no charting library)
│   ├── ApprovalActions.tsx       ← "use client" — localStorage state
│   ├── ApprovalGateBadge.tsx     ← Pulse-dot badge
│   ├── EmptyState.tsx            ← 4 illustrations (search/no-data/no-briefs/off-map)
│   ├── Skeleton.tsx              ← Skeleton + SkeletonText + SkeletonCard
│   └── SourceTypeBadge.tsx       ← Color-coded type badge
├── data/                         ← Static JSON fixtures (fallback when vault is empty)
│   ├── tenders.json              ← 5 tender objects (Tender[])
│   ├── competitors.json          ← 3 competitor objects (Big-3)
│   ├── briefs.json               ← 3 brief objects
│   ├── patterns.json             ← Win/loss patterns + buckets (PatternsBundle)
│   └── sales-actions.json        ← 6 action templates
├── lib/                          ← Server-only utilities
│   ├── types.ts                  ← All TypeScript types (single source)
│   ├── data.ts                   ← Vault-first → JSON fallback loader; KPI computation
│   ├── vault-reader.ts           ← Reads ../../wiki/sources/tenders/*.md via gray-matter
│   └── cn.ts                     ← classNames composer (5 lines)
├── .github/workflows/
│   └── deploy-pages.yml          ← Optional GH Pages deploy via static export
├── package.json
├── tsconfig.json                 ← Strict mode, paths: { "@/*": ["./*"] }
├── next.config.mjs               ← Conditional `output: 'export'` for GH Pages
├── tailwind.config.ts            ← Color tokens (navy / graphite / accent)
├── postcss.config.js
├── README.md                     ← User-facing project description
├── SHIP.md                       ← Final shipping pack (deploy + LinkedIn copy)
├── LIVE.md                       ← Pre-flight checks + 5-variant elevator pitch
└── .gitignore
```

### Component hierarchy

Three layers:

1. **Primitives** (no domain knowledge): `Button`, `Card`, `KpiTile`, `Skeleton`, `EmptyState`, `cn`.
2. **Domain badges/atoms** (small, single-purpose): `ApprovalGateBadge`, `SourceTypeBadge`.
3. **Domain composites** (use primitives + business logic): `TenderCard`, `ScoreMatrix`, `RiskPanel`, `WinThemesPanel`, `EvidencePanel`, `CompetitorRadar`, `CoverageRadar`, `ApprovalActions`, `TenderFilter`, `DashboardCard`, `Nav`.

Pages compose level-3 components. Pages do not contain heavy logic; they orchestrate.

### Reusable systems

- **`<Card>` + `<CardLabel>`** — every panel uses these. Five accent variants (`neutral / teal / blue / amber / red`), three padding sizes.
- **`<Button>`** — four variants × two sizes. Auto-renders as `<Link>` when `href` prop is passed, else `<button type="button">`.
- **`<EmptyState>`** — four illustrations covering search-empty, no-data, no-briefs, off-map.
- **`<Skeleton>` + `<SkeletonText>` + `<SkeletonCard>`** — three primitives composed into route-specific `loading.tsx`.

### State management

There is no Redux, Zustand, Jotai, Context, or external state manager. State strategies in order of preference:

1. **No state** — server component renders from data.
2. **`useState` local** — for filter, mobile drawer toggle.
3. **`localStorage` via `useEffect`** — for approval persistence in `<ApprovalActions>`.
4. **URL params** (future) — for sharable filtered views (not yet implemented).

**Never reach for a state library for this project.** The data flow is too small.

### Hooks philosophy

- `useState` — minimal, never derived state.
- `useEffect` — only for `localStorage` hydration, escape-key listeners, route-change side effects in Nav.
- `useMemo` — only when filter/sort logic is on the hot path (used in `TenderFilter`).
- `usePathname` — for active-route detection in Nav.
- **No custom hooks** yet. Don't add one until two components share the same hook.

### Utilities

- `cn(...inputs)` — joins className parts, filters falsy. Used everywhere instead of template strings or `clsx`. Five lines, zero deps.
- No date utilities (use ISO date strings as `<time dateTime>`).
- No formatting utilities — values are already formatted in JSON or formatted inline.

### Design patterns

- **Server-first composition.** Pages are server components; client components are leaf nodes.
- **Props down, no events up.** Children receive data via props. Interactivity is local to client leaves.
- **Slot pattern via children.** `<Card>` accepts arbitrary children. `<CardLabel>` is a sibling sub-component, not a prop.
- **Variant via discriminated string union.** `accent: "teal" | "blue" | ...` — never booleans.
- **Defaults explicit.** `accent = "neutral"`, `padding = "md"`, `variant = "secondary"` — never `undefined` semantically distinguished.

### Rendering strategy

| Route type | Strategy | Examples |
|---|---|---|
| `○ Static` | Pre-rendered HTML at build time | `/`, `/tenders`, `/briefs`, `/competitors`, `/memory`, `/sales-actions` |
| `● SSG` | Pre-rendered with `generateStaticParams()` | `/tenders/[id]`, `/briefs/[id]` |
| `ƒ Dynamic` | Edge runtime, render on demand | `/icon`, `/apple-icon`, `/opengraph-image`, `/twitter-image` |

There are no `'force-dynamic'` server components. There is no `unstable_noStore`. There is no DB call.

### Responsiveness architecture

Mobile-first Tailwind with **only four breakpoints** in active use:

- (default) — ≤419px
- `xs:` — ≥420px (only used in Nav for "CI OS" → "Commercial Intelligence OS" transition)
- `sm:` — ≥640px (almost unused; Tailwind default)
- `md:` — ≥768px (the main desktop breakpoint)
- `lg:` — ≥1024px (denser layouts on real screens)

**Don't introduce `xl:`, `2xl:`** unless a specific layout demands it. The `max-w-7xl` container caps everything at 1280px.

### Why the architecture exists this way

- **Server-first** because the data is small and fetching at build is faster than at runtime.
- **No state library** because adding one is a maintenance liability for a prototype.
- **JSON in repo** because vault wiring is the future and we shouldn't over-engineer for it before it has data.
- **Edge-runtime images** because dynamic OG generation is a wow-factor with low complexity.
- **Tailwind tokens not CSS variables** because Tailwind's compilation is faster and tooling (autocomplete, IntelliSense) is better than custom-property design tokens.

---

## 6. CODING STANDARDS

### Naming conventions

| Kind | Convention | Example |
|---|---|---|
| Component file | PascalCase + `.tsx` | `TenderCard.tsx`, `ApprovalGateBadge.tsx` |
| Page route | Folder + `page.tsx` (Next.js convention) | `app/tenders/page.tsx` |
| Lib file | kebab-case + `.ts` | `vault-reader.ts`, `cn.ts` |
| Type | PascalCase | `Tender`, `Brief`, `SignalType` |
| Field | camelCase | `serviceLine`, `winThemes`, `strategicRelevance` |
| Boolean prop | Positive form | `comingSoon`, `disabled`, `stub` (not `isHidden`) |
| Constant | SCREAMING_SNAKE_CASE | `STORAGE_KEY`, `SITE_URL`, `DEFAULT_VAULT_PATH` |
| CSS class | kebab-case | `.stagger-grid`, `.skeleton`, `.skip-link` |

### Component creation rules

1. **Default export.** `export default function ComponentName(...) {}`. Never named exports for components.
2. **Co-located types in `lib/types.ts`.** Types used in JSON or shared across components live there.
3. **Inline `interface Props {}` above the component.** Prefix is `Props` (not `IProps`, not `ComponentNameProps`).
4. **`"use client"` directive** at the very top of file, only when needed (state, hooks, browser APIs).
5. **Prefer composition over configuration.** A 6th button variant should be a wrapper, not a flag on `Button`.

### File organization rules

- `app/` is for routes only. No reusable logic.
- `components/` is for UI. No data fetching (pages do that).
- `lib/` is for utilities, types, data loaders.
- `data/` is for JSON fixtures.
- `.github/` is for CI/CD.
- Top-level docs (README, LIVE, SHIP, CLAUDE) are flat in project root.

### TypeScript conventions

- **Strict mode on.** No `any`, no `@ts-ignore`. Use `as` cast at JSON boundaries (`as Tender[]`).
- **Discriminated unions for variants.** `type Accent = "teal" | "blue" | ...`, never `string`.
- **`interface` for object shapes, `type` for unions/aliases.** Both are fine; preference is `interface` for "data shapes" and `type` for "value spaces."
- **Optional fields end with `?`.** Don't union with `| undefined`.
- **`null` vs `undefined`.** Use `null` for "absent value with intent" (e.g., `winner: string | null` for pre-tender). Use `undefined` for "field not set."

### Prop structure philosophy

```tsx
interface Props {
  // Required first
  title: string;
  description: string;

  // Optional second
  href?: string;
  comingSoon?: boolean;

  // Variants third (with explicit default)
  accent?: "teal" | "blue" | "amber";
}

export default function Component({
  title,
  description,
  href,
  comingSoon = false,
  accent = "teal",
}: Props) {
  // ...
}
```

Rules:
- Required props before optional.
- Optional flag props have explicit defaults.
- Variant props default to the most common case.

### Styling conventions

1. **Tailwind classes inline.** No CSS-in-JS, no styled-components, no CSS modules (except `globals.css`).
2. **Multi-line className when >5 classes.** Use `cn(...)` to compose:
   ```tsx
   className={cn(
     "rounded-lg border bg-graphite-900/60 p-5",
     "transition-colors motion-safe:transition-all motion-safe:hover:-translate-y-0.5",
     "hover:border-accent-teal/60 hover:bg-graphite-800/60"
   )}
   ```
3. **Group classes by concern** within a string: layout → spacing → typography → color → state.
4. **No arbitrary values unless necessary.** `text-[10px]` is a project standard for the micro-tag style. `min-h-[96px]` is acceptable when no Tailwind scale fits. `w-[417px]` is not acceptable.
5. **Order: base → modifier → state.** `text-slate-300 hover:text-slate-100`, not the reverse.

### Abstraction rules

1. **Three uses justify abstraction.** If the same JSX pattern appears in three places, extract a component.
2. **Don't abstract for hypothetical reuse.** Two uses with subtle differences? Inline is OK.
3. **Variants are abstractions.** `<Card accent="teal">` is the abstraction over five card-with-accent patterns.
4. **Helpers in `lib/`.** Helpers used in one file live in that file. Helpers used in multiple files move to `lib/`.

### "Prefer consistency over cleverness"

Examples:

- All grids that mount on page-render use `.stagger-grid`. Even if a clever `useEffect` would let us skip animations on Hot-Module-Reload, we don't bother — consistent UX trumps clever optimization.
- All cards use `<Card>` even if a simple `<div>` would do. Consistency of structure beats lines saved.
- All buttons use `<Button>`. The 4 variants cover 95% of needs. The 5% that don't get inline `<button>` with project's standard classes.

### "Avoid overengineering"

- No global state management. Components own their state.
- No custom hooks unless two components share logic.
- No JSON schema validation unless the data crosses a trust boundary.
- No formatter helpers for one-off transforms — inline them.
- No `index.ts` barrel files in components/. Direct imports.

### "Keep components composable"

`<Card>` accepts `children`, not `header={...}` + `body={...}`. This lets pages compose freely without forcing the component author to predict every layout.

### "Avoid introducing conflicting paradigms"

- We use Tailwind. Don't add CSS Modules.
- We use server components. Don't reach for client-side data fetching.
- We use TypeScript. Don't write `.js` files.
- We use App Router. Don't add `pages/`.

---

## 7. REUSABLE PATTERNS

### Section header pattern (every route uses this)

```tsx
<header>
  <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-2">
    Module · Tender Intelligence
  </div>
  <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-100">
    Tender Intelligence Board
  </h1>
  <p className="mt-2 text-slate-400 max-w-3xl text-sm leading-relaxed">
    Public-source tender, award, and EOI signals from energy services...
  </p>
</header>
```

Module label → page title → 1–3 sentence subtitle. Used on /tenders, /briefs, /competitors, /memory, /sales-actions.

### Section label pattern (between cards)

```tsx
<h2 className="text-[10px] uppercase tracking-widest text-slate-500 mb-3">
  Active intelligence
</h2>
```

`<h2>` for semantic structure (often `aria-labelledby`-paired with the section), styled as a 10px uppercase label.

### Card grid pattern

```tsx
<div className="stagger-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
  {items.map((item) => <Card key={item.id}>...</Card>)}
</div>
```

`stagger-grid` for entrance animation, `grid-cols-{1,2,3}` responsive, `gap-4` consistent, `auto-rows-fr` equal heights.

### Field tile pattern (for fact pairs)

```tsx
<div className="rounded-lg border border-graphite-800 bg-graphite-900/30 p-3 min-w-0">
  <div className="text-[10px] uppercase tracking-widest text-slate-500">{label}</div>
  <div className="mt-1 text-sm text-slate-200 break-words">{value}</div>
</div>
```

Used 8× in tender detail page. Also embodied as `<Field>` helper inside that page (not extracted to `components/` because it's used in only one route).

### Button bar pattern

```tsx
<section className="flex flex-wrap gap-2 pt-4 border-t border-graphite-800">
  <Button variant="primary" href={...}>Open executive brief</Button>
  <Button variant="ghost">Save to vault</Button>
  <Button variant="ghost" href={...}>Compare similar tenders</Button>
</section>
```

Primary button first, ghost buttons after. Wrapping enabled. `border-t` separator.

### Data-source badge (dashboard)

```tsx
<span
  className={
    dataSource.source === "vault"
      ? "text-[10px] uppercase tracking-widest text-accent-teal border border-accent-teal/40 bg-accent-teal/10 rounded px-2 py-0.5"
      : "text-[10px] uppercase tracking-widest text-slate-500 border border-graphite-700 bg-graphite-800/40 rounded px-2 py-0.5"
  }
  title={`Data source: ${dataSource.vaultDir}`}
>
  {dataSource.source === "vault" ? `Live vault · ${dataSource.count} ingested` : "Demo fixtures · vault empty"}
</span>
```

Status badge with conditional styling. Same pattern (10px uppercase + accent border + colored bg) used in 5+ places.

### Stub button pattern

```tsx
{stub ? (
  <Button variant="ghost" size="sm" disabled>
    {cta}
  </Button>
) : (
  <Button variant="secondary" size="sm" href={href}>
    {cta}
  </Button>
)}
```

Disabled when stub. Combined with a "Planned" badge in the title row — never let a stub look like a working button.

### When to reuse, when not to create new

- **Use existing pattern** when the new use case differs only in content / accent color / size.
- **Add a variant** when ≥3 use cases share the same base but vary in one structural way.
- **Create new component** only when the new pattern is functionally distinct (e.g., `CoverageRadar` is its own thing because no other component renders SVG charts).

Example: A "vendor comparison card" should not be a new component. It's a `<Card accent="blue">` with a domain-specific layout inside.

### Animation patterns

| Pattern | Where used | Class |
|---|---|---|
| Page entrance | Single elements that mount with the route | `.fade-in-up` |
| Grid stagger | Card grids on every page | `.stagger-grid` (parent wrapper) |
| Loading shimmer | All `loading.tsx` files | `.skeleton` |
| Hover lift | Cards and dashboard tiles | `motion-safe:hover:-translate-y-0.5` |
| Pulse attention | Approval gate badges | `motion-safe:animate-pulse` |

Never invent a 6th animation pattern.

### Business logic patterns

- **Scoring is heuristic, not predictive.** Always labeled "Prototype Logic." Always 1–5 scale on 4 axes.
- **Coverage is computed from data, not stored.** `lib/CoverageRadar.tsx::computeCoverage()` evaluates field presence.
- **KPIs are derived in `lib/data.ts::kpis`.** Centralized so all surfaces stay consistent.
- **Vault first → JSON fallback** is the canonical data-loading pattern in `lib/data.ts`. Any new dataset (competitors, briefs) should follow the same shape: vault reader returns `T[] | null`, fallback constant is `T[]`, exported is `vault ?? fallback`.

---

## 8. RESPONSIVENESS RULES

### Breakpoints

```ts
screens: {
  xs: "420px",
  // sm: 640px (Tailwind default)
  // md: 768px (Tailwind default)
  // lg: 1024px (Tailwind default)
  // xl: 1280px (Tailwind default — but unused)
}
```

Active breakpoints: `xs` (rare), `md` (primary desktop transition), `lg` (denser layouts). `sm` and `xl` exist but are not used by project code.

### Mobile behavior (default, ≤md)

- Nav collapses to hamburger drawer.
- Grids stack to single column.
- Tables hide columns: `hidden md:table-cell` on Service Line, Region, Signal Type.
- Coverage radar legend stacks below the chart.
- Brief Key Facts: rows go from `flex-row` (label left) to `flex-col` (label above value).
- Padding scales: `py-8` instead of `py-10`.

### Desktop scaling (≥md)

- Nav inline.
- Grids show 2–3 columns.
- All table columns visible.
- Coverage radar side-by-side legend.
- Padding `py-10`.

### Larger desktop (≥lg)

- KPI grid expands to 6 columns.
- Module grid expands to 3 columns.
- Padding `py-12`.

### Spacing adaptation

```tsx
className="space-y-8 md:space-y-10 lg:space-y-12"
```

Section spacing grows with screen size. Card padding does not.

### Typography adaptation

H1 only: `text-2xl md:text-3xl`. All other typography is breakpoint-stable.

### Interaction adaptation

- Hover effects (`-translate-y-0.5`) apply on touchscreens too — they're tap responses. Acceptable.
- Mobile drawer: tap toggle. Esc key closes (desktop), tap outside not implemented (acceptable for this UX).
- Tap targets are min 40×40 (Tailwind defaults exceed this).

---

## 9. PERFORMANCE PHILOSOPHY

### Optimization philosophy

**Default to static.** Every route that doesn't need server-side computation is `○ Static`. SSG (`●`) is used for `[id]` routes via `generateStaticParams`. Edge runtime (`ƒ`) is reserved for image generation.

### Rendering philosophy

- **Server components by default.** Client components are surgical (Nav, ApprovalActions, TenderFilter, error.tsx).
- **No `'use client'` for purely-presentational components.** Cards, badges, panels stay server.
- **Hydration is minimal.** The page renders fully on the server; client JS only attaches handlers to ~5 components.

### Lazy loading rules

- Routes are code-split automatically by Next.js.
- Components are eagerly imported (the bundle is small enough; tree-shaking handles the rest).
- No `dynamic(() => import(...))` calls.
- Images: `next/image` is not currently used. If added later, set `unoptimized: true` for static export compatibility.

### Animation performance rules

- Only `transform` and `opacity` are animated (GPU-accelerated).
- No `animate-bounce`, `animate-spin` (except as `motion-safe:animate-pulse` on approval dot).
- Stagger uses CSS keyframes + nth-child delays — no JavaScript animation libraries.
- `will-change` is not used (rarely needed for these short animations).

### Bundle discipline

Dependencies (production):
- `next` 16.x
- `react` + `react-dom` 18.x
- `gray-matter` 4.x (vault-reader only)

That's it. No charting libraries. No date libraries. No state management. No icon library. No utility libraries (we have `cn.ts`).

**Adding a runtime dependency requires explicit justification.** Bundle size is ~140 KB gzip including framework — keep it that way.

### Image handling

- OG image / favicon / apple-icon: programmatic via `next/og` `ImageResponse`. Edge runtime, generated on demand on Vercel.
- Static export (GH Pages): image routes 404 because edge runtime is not exported. Acceptable trade-off — site works, just no LinkedIn share preview.
- No `<img>` or `next/image` for content images. There are no content images.

### State efficiency philosophy

- Don't store derived state. Compute on render.
- Don't sync state between components. Lift to nearest common parent or use URL.
- `localStorage` for cross-session state, not for cross-component.

---

## 10. FUTURE DEVELOPMENT RULES

### When adding features

1. **Read this file fully.** No exceptions.
2. **Find the existing pattern.** Search for similar UI / logic in the codebase. 90% of the time there's a precedent.
3. **Extend, don't replace.** Add a variant to `<Button>` rather than a new `<ActionButton>`. Add an illustration to `<EmptyState>` rather than a new `<NoXState>`.
4. **Match the rhythm.** Use `text-[10px] uppercase tracking-widest text-slate-500` for section labels. Use `motion-safe:hover:-translate-y-0.5` for card hovers. Use `border-graphite-700` for default borders.
5. **Stagger your grids.** New card grid? Wrap it in `.stagger-grid`.
6. **Mind the breakpoints.** Mobile-first. Test at default (320px), `md` (768px), `lg` (1024px).
7. **Update this file.** If the new feature introduces a new pattern, document it here under section 7.

### When refactoring

- Don't refactor for fun. Refactor when an existing pattern becomes a liability.
- Preserve external contracts: types in `lib/types.ts`, JSON shapes in `data/*.json`, route URLs.
- If a refactor changes 5+ files, write a brief commit message explaining why.

### When fixing bugs

- Reproduce first. Then fix.
- Smallest possible change. Don't refactor while fixing.
- Add a comment if the fix is non-obvious (e.g., why `aria-hidden` is on a specific element).

### Visual identity preservation rules

- **Colors.** Never introduce a new accent color. Never use `text-white` / `text-black`. Never use `bg-gray-*`.
- **Borders.** Always 1px. Always alpha-blended on accent.
- **Radius.** `rounded-md` for buttons/badges, `rounded-lg` for cards, `rounded-full` for dots. Nothing else.
- **Typography.** System fonts. Mono for numbers. 10px uppercase for section labels. `text-2xl md:text-3xl` for h1.
- **Animation.** 360ms entrance with cubic-bezier(0.22, 0.61, 0.36, 1). 40ms stagger steps. `motion-safe:` prefix.
- **Spacing.** `px-6` container. `py-8 md:py-10 lg:py-12` sections. `gap-4` card grids.

### Architecture preservation rules

- **App Router only.** No `pages/`.
- **Server-first.** `"use client"` only when state / hooks / browser APIs.
- **No external state library.**
- **No CSS-in-JS / CSS Modules.** Tailwind only.
- **TypeScript strict.** No `any`.
- **Vault-first → JSON fallback** is the data pattern.

### UX consistency rules

- Every page has the section header pattern (label → h1 → subtitle).
- Every grid uses `stagger-grid`.
- Every decision-required surface has `<ApprovalGateBadge>`.
- Every empty state uses `<EmptyState>` with one of the 4 illustrations.
- Every route has a `loading.tsx` if it has dynamic content.
- Every route has the same Nav, footer, skip link via root `layout.tsx`.

---

## 11. AI SESSION CONTINUATION PROTOCOL

### Before writing any code

1. **Read this file (`CLAUDE.md`) fully.** Do not skim.
2. **Read the parent `Jarvis-test/CLAUDE.md`** to understand the vault context (operations: discover / ingest / synthesize / lint).
3. **Read `lib/types.ts`** to understand the data model.
4. **Read `app/layout.tsx` + `app/page.tsx`** to understand the canonical page structure.
5. **Read at least one of `app/tenders/[id]/page.tsx` or `app/briefs/[id]/page.tsx`** to understand the detail-page pattern.
6. **Read `tailwind.config.ts` + `app/globals.css`** to understand the design tokens.
7. **Read all 18 files in `components/`** before creating a new component.

### Before creating a new component

1. **Search `components/` for similar patterns.** Use Grep.
2. **Can `<Card>` + `<CardLabel>` express it?** If yes, don't create a new component.
3. **Is it a variant of an existing component?** Add the variant.
4. **Is it used in 3+ places?** Then extract.
5. **Is it used in 1 place?** Inline as a helper inside the page (like `<Field>` and `<Row>` in detail pages).

### Before changing styling

1. **Check `tailwind.config.ts` for an existing color token.** Probably one fits.
2. **Check `globals.css` for an existing animation / utility.** Probably one fits.
3. **Check 5 other components for similar styling.** Match it.

### Before introducing a dependency

1. **Question whether it's necessary.** The bundle is small. Adding deps adds maintenance.
2. **Check whether the standard library or a 5-line helper handles it.**
3. **If genuinely needed**, add the smallest possible package, document why in a code comment, and update this file's section 9 (Bundle discipline).

### Before changing data shape

1. **Update `lib/types.ts` first.** TypeScript will fail-fast everywhere it propagates.
2. **Update `data/*.json` to match.**
3. **Update `lib/vault-reader.ts` mapping if vault-sourced.**
4. **Test build with both vault populated and vault empty.**

### Before adding a new page

1. **Decide the URL.** Match the project's noun-based pattern (`/tenders`, `/briefs`, `/competitors`).
2. **Use the section header pattern.** Module label + h1 + subtitle.
3. **Add `loading.tsx` matching the page structure.**
4. **Add the route to `Nav.tsx` `items` array.**
5. **Update `app/layout.tsx` metadata if the page deserves a unique title** (use the template `%s · Commercial Intelligence OS`).

### Decision tree for "should I do X?"

```
Is X already documented as a rule in this file?
├── Yes → Follow the rule.
└── No → Is X a deviation from an existing pattern?
    ├── Yes → Don't do X. Use the existing pattern.
    └── No → Is X visually / behaviorally consistent with the project's identity?
        ├── Yes → Do X. Update this file's section 7 (Reusable patterns).
        └── No → Don't do X.
```

### What requires explicit user approval

Per the parent `Jarvis-test/CLAUDE.md` Autonomous Runtime Protocol, applied to this prototype:

- **Editing this file (`CLAUDE.md`)** — requires explicit user instruction.
- **Adding production dependencies** — requires explicit user instruction.
- **Renaming routes / changing URL structure** — requires explicit user instruction.
- **Changing color tokens** — requires explicit user instruction.
- **Removing existing components** — requires explicit user instruction.
- **Deploying** (Vercel `vercel --prod`, GH Pages workflow trigger) — requires explicit user instruction. Token-based deploys especially need explicit credentials provided in the conversation.

---

## 12. DESIGN DNA SUMMARY

### What defines the soul of this project

**Visual:** Dark navy. Teal accent. Mono numbers. 10px uppercase labels. Subtle stagger entrances. No drop shadows. Border-on-dark with alpha. Radial gradient texture.

**Engineering:** Server-first Next.js App Router. Tailwind tokens. TypeScript strict. JSON fallback for empty vault. Edge-rendered images. No external state library. No charting library.

**UX:** Honest scope. Public-source-only data. HITL approval gates everywhere decisions live. Information density over whitespace. One canonical user journey from dashboard → tender → brief → memory.

**Ethics:** No NDA exposure. Heuristics labeled as heuristics. "Not disclosed in public source" instead of fabricated numbers. Approval state persists in localStorage to feel real without pretending to be a backend.

### Core visual traits (don't change without strong reason)

1. `#050d1f` body. `#14b8a6` primary action. `#3b82f6` secondary. `#f59e0b` warning.
2. `rounded-lg` cards on `border-graphite-700` borders.
3. `text-[10px] uppercase tracking-widest text-slate-500` micro-labels.
4. Stagger fade-in entrance on every grid.
5. Sticky nav with backdrop-blur and active-route ARIA highlight.

### Core engineering traits (don't change without strong reason)

1. Next.js App Router with server-first composition.
2. TypeScript strict, no `any`, types in `lib/types.ts`.
3. Tailwind 3 with custom navy/graphite/accent tokens.
4. Vault-first → JSON fallback data pipeline.
5. Edge-runtime image generation via `next/og` `ImageResponse`.

### Core UX traits (don't change without strong reason)

1. Decision-required surfaces always show `<ApprovalGateBadge>`.
2. Heuristic scores always labeled "Prototype Logic".
3. Public-source data always cited (Evidence Base section).
4. Stub buttons always visibly disabled with "Planned" badge.
5. Mobile drawer + skip-to-content + `:focus-visible` rings — accessibility is non-negotiable.

### The one-sentence soul

> A serious-looking commercial intelligence dashboard for energy-services bid teams that turns public tender data into structured decisions, built with mid-density layouts, honest heuristics, and dark-navy executive aesthetics.

---

## APPENDIX A — File-by-file map (current state)

| Path | Role | Notes |
|---|---|---|
| `app/layout.tsx` | Root layout | Skip link, Nav, main, footer. Sets metadata + viewport. Uses `NEXT_PUBLIC_SITE_URL` for OG URL. |
| `app/page.tsx` | Dashboard `/` | KPI grid (6) + module grid (6) + "What this prototype proves" section. Surfaces `dataSource` badge. |
| `app/globals.css` | Global styles | Tailwind base + focus-visible + skip-link + skeleton-shimmer + fadeInUp + stagger-grid + reduced-motion. |
| `app/error.tsx` | Error boundary | Client component. Custom retry / return UI. |
| `app/not-found.tsx` | Custom 404 | Uses `<EmptyState illustration="off-map">`. |
| `app/loading.tsx` | Root loading | Skeleton matching dashboard layout. |
| `app/opengraph-image.tsx` | 1200×630 OG | Edge runtime + force-static. Brand-styled with module chips. |
| `app/twitter-image.tsx` | Twitter card | Re-imports OG composition. Same dimensions. |
| `app/icon.tsx` | 32×32 favicon | Gradient teal→blue square with "CI". |
| `app/apple-icon.tsx` | 180×180 home-screen | Navy bg + radial gradients + 124px CI mark + corner orbit decoration. |
| `app/tenders/page.tsx` | Tender index | Table view + filtered card view (`<TenderFilter>`). |
| `app/tenders/[id]/page.tsx` | Tender detail | 8 fact tiles + scoring + win themes + risks + coverage radar + evidence + button bar. |
| `app/tenders/[id]/loading.tsx` | Tender skeleton | Matches detail layout. |
| `app/briefs/page.tsx` | Briefs index | Card grid of all briefs. |
| `app/briefs/[id]/page.tsx` | Brief detail | Decision banner + TL;DR + key facts + signal + implication + risks + themes + recommendation + `<ApprovalActions>`. |
| `app/briefs/[id]/loading.tsx` | Brief skeleton | Matches detail layout. |
| `app/briefs/loading.tsx` | Briefs index skeleton | 4 card skeletons. |
| `app/competitors/page.tsx` | Competitor radar | Stack of 3 `<CompetitorRadar>` cards. |
| `app/memory/page.tsx` | Win/Loss Memory | 4 buckets (won/lost/eoi/award) + patterns list. |
| `app/sales-actions/page.tsx` | Action library | 6 action cards from `data/sales-actions.json`. |
| `components/Nav.tsx` | `"use client"` nav | Active route highlight + mobile drawer + Esc-close + route-change-close. |
| `components/Button.tsx` | Button primitive | 4 variants × 2 sizes. Renders Link or button. |
| `components/Card.tsx` | Card primitive | 5 accents × 3 paddings. Includes `CardLabel` sub-component. |
| `components/DashboardCard.tsx` | Module nav card | Used on dashboard. Supports `comingSoon`. |
| `components/KpiTile.tsx` | KPI tile | Min-h-96 enforces consistent height. |
| `components/TenderCard.tsx` | Tender list card | Used in `<TenderFilter>` results. |
| `components/TenderFilter.tsx` | `"use client"` filter | Search + signal-type select. Stagger replays on filter change via `key`. |
| `components/ScoreMatrix.tsx` | 4-axis decision viz | 5 bars per axis with color thresholds. |
| `components/RiskPanel.tsx` | Ranked risk list | Numbered, mono index. |
| `components/WinThemesPanel.tsx` | Win themes list | Teal arrow bullets. |
| `components/EvidencePanel.tsx` | Source citations | Primary URL + secondary refs. |
| `components/CompetitorRadar.tsx` | Big-3 profile | Won / lost / procurement-side examples + strengths / weaknesses. |
| `components/CoverageRadar.tsx` | SVG radar chart | Pure SVG math, no chart lib. Computes coverage heuristic per axis. |
| `components/ApprovalActions.tsx` | `"use client"` approval | Approve/Reject/Annotate/Export with localStorage state. |
| `components/ApprovalGateBadge.tsx` | Pulse-dot badge | Used on every decision-required surface. |
| `components/EmptyState.tsx` | Empty state | 4 SVG illustrations: search / no-data / no-briefs / off-map. |
| `components/Skeleton.tsx` | Skeleton primitives | Skeleton + SkeletonText + SkeletonCard. CSS shimmer. |
| `components/SourceTypeBadge.tsx` | Type-color badge | Maps SignalType / SourceType to color + label. |
| `lib/types.ts` | Type definitions | `Tender`, `Brief`, `Competitor`, `Pattern`, `PatternsBundle`, `Scores`, `SignalType`, `SourceType`. |
| `lib/data.ts` | Data loaders | Vault-first → JSON fallback. Computes `kpis` and exports `dataSource`. |
| `lib/vault-reader.ts` | Vault reader | gray-matter parsing of `wiki/sources/tenders/*.md`. Maps to `Tender[]`. |
| `lib/cn.ts` | className util | 5 lines. Filters falsy. |
| `data/tenders.json` | Demo tenders | 5 sources (Oil India × 2, Invictus, SLB, Halliburton EOI). |
| `data/competitors.json` | Demo competitors | Big-3 profiles. |
| `data/briefs.json` | Demo briefs | 3 executive briefs (top-3 sources). |
| `data/patterns.json` | Demo patterns | 4 buckets + 5 detected patterns. |
| `data/sales-actions.json` | Demo actions | 6 action templates with stub flags. |
| `tailwind.config.ts` | Tailwind config | Color tokens + `xs` breakpoint. |
| `next.config.mjs` | Next config | Conditional `output: 'export'` for GH Pages via `DEPLOY_TARGET=github-pages`. |
| `tsconfig.json` | TS config | Strict, paths `@/*`. |
| `package.json` | Package config | Scripts: dev, build, build:pages, start, lint. |
| `.github/workflows/deploy-pages.yml` | GH Pages deploy | Runs on push to main. Builds static export and publishes. |
| `README.md` | User-facing docs | Project overview + tech stack + run instructions. |
| `SHIP.md` | Shipping pack | LinkedIn copy + demo flow + deploy instructions. |
| `LIVE.md` | Live deploy guide | Pre-flight checks + Vercel + GH Pages + elevator pitch variants. |
| `CLAUDE.md` | This file | Persistent project context. Read first. |

---

## APPENDIX B — Operational tasks left undone (acknowledged technical debt)

These are known and intentional. Don't "fix" them without explicit instruction — they're trade-offs.

1. **NFT trace warning during build.** Turbopack warns about whole-project tracing because `vault-reader.ts` calls `process.cwd()`. Build still succeeds. The `turbopackIgnore` comment helps somewhat but doesn't eliminate it. Acceptable.
2. **Image routes 404 in static export.** Edge runtime + `force-static` is incompatible. GH Pages users lose dynamic OG. Documented in `LIVE.md`.
3. **Competitors / Briefs / Patterns are still static fixtures.** Only Tenders are vault-wired. When ≥3 real tenders are ingested, derive competitors from `past_winner_history` aggregation across vault tenders.
4. **No real PDF export.** "Export PDF" button calls `window.print()`. Real generation requires server-side puppeteer or client-side `react-to-pdf`. Documented as future work.
5. **Approve/Reject is local-only.** No server persistence in v1. Documented in the status banner copy.
6. **No comparison page.** "Compare similar tenders" CTA links to `/tenders` (the index). A dedicated `/compare/[a]/[b]` route is a future feature.
7. **No keyboard shortcuts.** `g+t` style nav shortcuts are a future P13 feature.
8. **No URL-state for filters.** TenderFilter state is component-local; doesn't persist to URL. Future P15.

---

**End of CLAUDE.md.** Read this file again before making large changes.
