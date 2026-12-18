# Bear Builders — site decisions

A **demo** site (not launched) for Bear Builders, Inc. — a wood **prefinishing** shop
in Fairview, Michigan. They finish raw wood (barnwood, stains, clear coat) in a
controlled shop and deliver it ready to install. Family business since 1993 (Lew &
Deb Krupinski). Audiences: contractors, lumberyards, homeowners; also distributors.

Built on the shared Kindling base: Next.js 16 App Router, Tailwind v4, TypeScript,
`next/font`. Read `~/.claude/CLAUDE.md` and this file before working.

## Brand (decided with Chris, 2026-12-14)

- **Name:** "Bear Builders" (what they're known by). We **kept their brand** — colors,
  theme and the bear are drawn from their existing site, then modernized. No new logo.
- **Palette: "Walnut & Charcoal"** — warm brown page + fade, near-black charcoal ink,
  charcoal/warm-grey sections, warm **amber gold** as the one pop, white/cream.
  Keeps their yellow + white + grey/black. Exact tokens live in `app/globals.css`.
- **Type: "Craftsman"** — **Fraunces** display (soft serif, craft feel), **Caveat**
  hand accent (used sparingly), **Nunito Sans** body.
- **Signature system (two parts):**
  1. **Raw → Finished** — the running thread: one plank crossing from raw/natural wood
     into stained-and-sheened finish ("Nature starts, we finish"). Used as the hero
     device, section dividers and footer edge; the three services each show a finished
     sample. This runs through the whole site, not just the hero.
  2. **The Bear badge** — the mark/stamp: the bear on **growth rings** (log cross-section),
     carrying "Bear Builders · EST 1993". Used as the logo and as a seal on finished work
     (photo corners, the gallery frame).
  - Dropped: a branding-seal without rings, a "grain bear", and growth rings as a
    standalone element. (Chris chose #1 + a ring-badge, 2026-12-14.)
- **Divider restraint (Chris, 2026-12-14):** at most **2 seam dividers per page** — don't
  seam every section. Like the other sites, most section breaks are just a background-color
  change with generous padding; the seam is saved for the key transitions. (The footer's
  `FinishedEdge` — finished T&G boards — and the hero's full raw→finished plank are separate
  signature pieces, not seam dividers, and don't count toward the two.)
- **Mark the dividers' two forms:** `components/Seam.tsx` = the raw→finished *transition*
  plank (mid-page); `components/FinishedEdge.tsx` = the *finished* T&G board cap (footer).
  Siblings, deliberately not identical.

## Demo rules in force
- **Contact is DEMO:** 555 phone + example.com email in `lib/bear-builders.ts`, marked
  `// DEMO`. Real ones (989-848-5830 / info@bearbuilders.com) swap in at launch. Address
  and map stay real.
- No Pilot Light, no site module. Forms work but send nothing — end on a branded thank-you.
- Nothing on a page says "demo/placeholder/sample". ~6 pages.

## Pages
Home · Services · Why Prefinishing · About · Contact. Nav: 4 links + logo→Home, main
button "Request a quote".
- **Services + Our Work are merged (Chris, 2026-12-14):** since each finish shows a full
  gallery of their real work, a separate Our Work page is redundant. `/services` has, per
  finish, their exact copy + a branded gallery (`components/FinishGallery.tsx`) crowned by
  the **bear badge tinted to that finish's color**, with swipe/arrows/dots/tap-to-zoom
  (`components/Zoom.tsx`). Photos are their own, pulled from bearbuilders.com/installations
  into `public/photos/{barnwood,stains,clearcoat}/NN.webp`. Nav label kept as "Services".

## Status
Done: Home, Services (with the merged galleries). Why Prefinishing next, then About,
Contact. Chris reviews each before the next.
