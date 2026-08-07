# Jayden Properties — Build Log

## Stage 1: Design Foundation — 2026-08-06

### What was built

- Scaffolded the project with `create-next-app` (Next.js 16, React 19, TypeScript, Tailwind v4, App Router, ESLint, `src/` dir, `@/*` import alias) so it's Vercel-ready from the start.
- Processed the source logo (`jayden-properties-logo.jpeg`) into a dark-theme icon mark: isolated the roofline/skyscraper/"JP" monogram from the full lockup, dropped the white background to transparency, and recolored the black linework to `#F7F7F5` while keeping the sampled `#F36C0C` orange untouched. Done via a one-off script (`scripts/process-logo.mjs`, uses `sharp`) rather than by hand, since there's no Photoshop/Pillow in this environment. Exported `public/logo-icon.png`, `public/icon-512.png`, `public/apple-touch-icon.png`, and `src/app/icon.png` (Next's App Router favicon convention).
- Brand tokens and fonts wired into `src/app/globals.css` via Tailwind v4's `@theme inline`, and Space Grotesk / Inter / IBM Plex Mono loaded through `next/font/google` in `src/app/layout.tsx`.
- Header (`src/components/Header.tsx`): sticky, transparent at the top of the page, transitions to a semi-transparent blurred dark bar on scroll; nav links with a grow-from-left underline on hover; "Talk to Jayden" pill button (WhatsApp, new tab, pulsing dot); hamburger below 900px.
- Nav drawer (`src/components/NavDrawer.tsx`): right slide-in, dark surface, overlay-click/Escape/X to close, focus trap, focus returns to the trigger on close, uses the `inert` attribute (not just `aria-hidden`) so the closed drawer is genuinely unreachable by keyboard, not just visually hidden.
- Hero (`src/components/Hero.tsx`): 5-photo crossfade with a Ken Burns zoom, dark gradient + radial overlay, centered content, staggered fade-up entrance, progress dots that fill in sync with the rotation.
- Search bar (`src/components/SearchBar.tsx`): frosted/blurred panel with type, location, and price fields plus a Search button. UI only, no backend yet, matching this stage's scope.
- Footer stub (`src/components/Footer.tsx`): logo, contact line, copyright.
- Shared nav data centralized in `src/lib/nav.ts` so the header and drawer can't drift out of sync.

### Decisions and deviations from the brief (and why)

- **Skill substitution:** the brief calls for a `frontend-design` skill, which isn't installed in this environment. Used `ui-ux-pro-max` (design system / spacing / contrast guidance, pulled via its search CLI) plus `ui-styling` conventions for the Tailwind implementation, and the `animate` skill's motion vocabulary (easing, duration, entrance/exit) for the Ken Burns, crossfade, drawer, and stagger animations. `humanizer` was used as directed, and is installed.
- **Desktop drawer trigger:** the brief left this to judgment. Added a compact menu-icon trigger next to "Talk to Jayden" on desktop (≥900px) that opens the same drawer. The drawer's list has 10 items (including Property Management, Property Development, Commercial Properties) versus 7 in the main desktop nav, so it's a genuinely fuller site map, not redundant chrome.
- **Logo crop boundary:** found by scanning the source image's pixel rows for the whitespace gap between the monogram and the wordmark below it (icon ends around y=690, wordmark starts at y=721 in the 591×1280 source), rather than by eye. First pass included a couple of decorative hairline strokes that beonged to the wordmark lockup, not the icon; recropped tighter to exclude them per the brief's "icon mark only" instruction.
- **Hero images all set to `priority`:** initially only the first slide was `priority`, but since the crossfade starts cycling within 5 seconds, the other four were still lazy-loading (verified via network requests in the browser tool: some returned before completing) and would have flashed blank on their first turn. All 5 are small enough in count that eager-loading all of them was the simpler, correct fix over adding intersection-based preloading logic.
- **Reduced motion:** implemented as a single global CSS rule (`prefers-reduced-motion: reduce` collapses all animation/transition durations to ~0) rather than a JS `matchMedia` hook per component. Covers the Ken Burns, crossfade, entrance stagger, underline, pulse dot, and drawer slide uniformly without extra state.

### Skills used

`ui-ux-pro-max` (design system search: dark real-estate palette/contrast guidance, glassmorphism blur values, spacing/animation-duration checklist), `humanizer` (all drafted copy: meta description, hero supporting line, aria-labels), `animate` vocabulary applied inline during implementation (no separate invocation needed beyond the guidance already folded into the Tailwind keyframes).

### Verified

- `npm run build` and `npm run lint` both pass clean.
- Checked in-browser (Claude Browser tool) at 375px, 800px, and 1440px: no horizontal scroll, search bar collapses to a column on mobile, progress dots hide below `sm`, desktop nav swaps for the hamburger below 900px.
- Confirmed via DOM inspection: `inert` and `aria-hidden` correctly toggle on the drawer, focus moves to the close button on open and back to the trigger on close, Escape closes it, body scroll locks while open.
- Confirmed all three fonts (Space Grotesk, Inter, IBM Plex Mono) resolve correctly via computed styles.
- Confirmed sticky header background/blur correctly activates on scroll.
- Could not capture a pixel screenshot in this session (the Browser pane wasn't compositing frames on this run); verification instead relied on the accessibility tree, computed styles, console/network inspection, and the production build. Worth a manual visual pass before Stage 2.

### What's left before Stage 2 (Core Pages & Layout)

- No listings, listing grids, property detail pages, database, auth, or booking flow yet — all out of scope for this stage, as specified.
- The hero photos are placeholder stock images (marked with a `PLACEHOLDER` comment in `Hero.tsx`) and need to be swapped for real Jayden Properties listing photos once the admin dashboard exists.
- The search bar is UI only; no query params, routing, or results page wired up yet.
- Nav links (`Buy`, `Rent`, `Land`, etc.) point to routes that don't exist yet (`/buy`, `/rent`, `/land`, ...) — expected to 404 until those pages are built in later stages.
- A manual visual/pixel review of the hero, header blur, and drawer animation in an actual browser window is worth doing before moving on, since this session's automated checks were structural/computed-style based rather than a direct screenshot.

## Stage 1 Correction — 2026-08-06

Follow-up pass fixing the two open items from the Stage 1 review, plus establishing the ongoing Lighthouse requirement.

### Fix 1: Hero image loading strategy

Previously all 5 hero photos were `priority` (eager-loaded on first paint). Changed `Hero.tsx` so only slide 1 is `priority`; each other slide's `<Image>` doesn't mount (and therefore doesn't fetch) until ~1.5s before its turn in the 5s rotation, via a `loaded` index set advanced by a scheduled `setTimeout` keyed off the active slide.

Verified with a real, foregrounded Chrome instance (`scripts/verify-hero-loading.mjs`, using `playwright-core` against the system Chrome install rather than this session's Browser pane tool, which turned out to be running the tab in a backgrounded/throttled state that made timing measurements unreliable — see note below). Network log, timestamps relative to navigation start:

```
Network: first request per hero photo
     451ms  photo-1600585154340-be6161a56a0c   (slide 1, eager)
    5719ms  photo-1600596542815-ffad4c1539a9   (slide 2)
   10715ms  photo-1512917774080-9991f1c4c750   (slide 3)
   15713ms  photo-1600607687939-ce8a6c25118c   (slide 4)

Rotation: incoming slide state at the moment it becomes active
  t=  1954ms  activeIndex=0  naturalWidth=1440  complete=true
  t=  7206ms  activeIndex=1  naturalWidth=1440  complete=true   (requested at 5719ms, ~1.5s lead)
  t= 12215ms  activeIndex=2  naturalWidth=1440  complete=true   (requested at 10715ms, ~1.5s lead)
```

Only slide 1 fetches on initial load; each subsequent slide's fetch starts almost exactly 1.5s (the configured `PRELOAD_LEAD_MS`) before it's due on screen; at every observed rotation boundary the incoming image was already fully decoded (`naturalWidth` > 0, `complete: true`) — no blank flash.

### Fix 2: Manual visual review

Got real pixel screenshots via the same Playwright-against-system-Chrome approach (`scripts/screenshot-review.mjs`), at 1440px and 375px, of the hero, header (top and scrolled), and open drawer — bypassing this session's Browser pane, which was not compositing frames (confirmed via `document.hidden === true` in that tab; it was running backgrounded regardless of navigation).

The screenshots caught two real visual bugs that the earlier structural checks had missed:

1. **Search bar location placeholder was clipped.** "Search by city or neighborhood" overflowed its field and was cut off to "Search by city or neighborh...". Fixed by shortening the placeholder to "City or neighborhood" (the "Search by" was redundant with the "LOCATION" label above it anyway) and giving that field more flex share (`flex-[1.4]` vs `flex-1`) plus `min-w-0` on all three fields so they can actually shrink instead of overflowing.
2. **"Talk to Jayden" button text wrapped mid-phrase on narrow phones** ("Talk to" / "Jayden" on two lines inside the pill), and the logo's tagline wrapped to four cramped lines competing for the same header row. Fixed by making the button `whitespace-nowrap` with tighter mobile padding/type size, and adding a `taglineResponsive` prop to `Logo` so the tagline subline drops below 480px in the header specifically (where it's competing with the button and hamburger for space) while still always showing in the footer (which has the full row to itself and has no such constraint) — the brief requires "Logo + tagline" in the footer, so a blanket hide would have broken that.

Re-verified with fresh screenshots after each fix; both now render correctly at 375px and 1440px, and `npm run build` / `npm run lint` still pass clean.

### New standing requirement: Lighthouse audit

Added `scripts/screenshot-review.mjs` and `scripts/verify-hero-loading.mjs` as reusable tooling (both drive the system-installed Chrome via `playwright-core`, sidestepping the Browser pane's backgrounding issue) so this manual-review step is repeatable in later stages, not a one-off.

Audited the **production build** (`next build` + `next start`), not the dev server, since dev mode's bundle size and hydration cost aren't representative of what a real visitor gets.

| | Desktop | Mobile (Lighthouse default throttling) |
|---|---|---|
| Performance | 93 | 82 |
| Accessibility | 100 | 100 |
| Best Practices | 96 | 96 |
| SEO | 100 | 100 |
| LCP | 0.8s | 3.4s |
| CLS | 0 | 0 |
| TBT | 60ms | 270ms |

While digging into the mobile numbers, found the nav drawer's JS (focus trap, keydown handling) was loading eagerly despite being closed by default and not needed until the user opens it. Code-split it with `next/dynamic` in `Header.tsx`. That alone took mobile Total Blocking Time from 530ms to 270ms and mobile Performance from 71 to 82, with no visual change.

Mobile LCP (3.4s) is in the "needs improvement" range, not "poor," but is worth flagging rather than quietly carrying forward: the `lcp-breakdown-insight` audit points to the header logo text as the actual LCP element (not the hero headline), with ~1.25s of "element render delay" under mobile CPU/network throttling — most likely hydration and web-font-loading cost on the client-rendered header, rather than anything specific to the hero. This is a reasonable candidate to revisit once Stage 2 adds more interactive surface area: consider whether the header needs to be a client component in as much of its tree as it currently is, and double-check the font-loading strategy. Not fixing it now since it would mean restructuring Header's server/client boundary, which is a bigger change than this correction pass should be making unprompted.

CLS is 0 on both, and accessibility/SEO/best-practices are already maxed out or close to it, so those weren't touched.

## Stage 2: Core Pages & Layout — 2026-08-06

### What was built

- **Header LCP fix** (carried over from the Stage 1 correction flag, explicitly requested this stage): split `Header.tsx` into a server component plus two client islands — `StickyHeaderShell.tsx` (scroll-driven background only) and `MenuTriggers.tsx` (drawer state + trigger buttons). The logo text, nav links, and WhatsApp anchor now ship as plain server-rendered HTML with no client JS attached to them directly. See Verification below for before/after numbers.
- **Site-wide floating WhatsApp bubble** (`WhatsAppBubble.tsx`): fixed bottom-right, scale/fade entrance ~1s after load, gentle idle pulse, respects `prefers-reduced-motion` via the existing global rule, and hides itself via `IntersectionObserver` when the footer scrolls into view so it never sits on top of footer content.
- **Home page** (`src/app/page.tsx`): existing Hero unchanged, then Featured Listing spotlight, four listing grids (Rent / Sale / Land / Short Stays, each with a "View All" link), Services (6 cards), Trust Band (stats), Popular Areas (5 Accra neighborhoods), Testimonial carousel, and a closing CTA banner.
- **Category pages**: `/buy`, `/rent`, `/land`, `/short-stays`, `/commercial` — page header, a visual-only filter bar styled like the hero search bar, and a listing grid filtered by category.
- **Service pages**: `/property-management`, `/property-development` — page header, a feature list of what's included, and a CTA banner. No listing grid, per the brief (these are service-description pages, not inventory).
- **About page** (`/about`): story and values built around "Building Trust. Opening Doors.", reuses the Trust Band, and a placeholder team block (initials avatars, explicitly labeled, no invented names or photos).
- **Contact page** (`/contact`): contact form (UI only, no submission handler yet), phone/email/WhatsApp, a placeholder for TikTok (see deviations), and a placeholder map panel instead of a guessed office location.
- New shared components: `ListingCard`, `SectionHeader`, `FeaturedListing`, `ServiceCard`, `TrustBand`, `AreaCard`, `TestimonialCarousel`, `CTABanner`, `PageHeader`, `FilterBar`, `ContactForm`, `MapPlaceholder`, `FeatureList`, `TeamPlaceholder`.
- New dependency: `lucide-react`, for service/contact icons (SVG, matches the "no emoji icons" rule from `ui-ux-pro-max`). TikTok isn't in that set, so it's a small hand-written SVG.

### Placeholder data (all clearly marked in code)

- `src/lib/listings.ts` — ~23 sample listings across sale/rent/land/short-stay/commercial, stock Unsplash photos (verified reachable with `curl` before use, the same way Stage 1 verified the hero photos), standing in until Stage 3's database exists.
- `src/lib/services.ts`, `areas.ts`, `testimonials.ts` — service copy, 5 Accra neighborhoods, 4 illustrative testimonials (not real client quotes).
- `src/lib/stats.ts` — trust-band figures (years active, properties sold/let, clients, areas covered) are placeholder numbers with a code comment that they need client sign-off before launch. Kept the same approach as Stage 1's placeholder photos: marked in code, not visibly watermarked on the page, since this is pre-launch internal review, not a public site yet.
- Team block, TikTok link, and office map are all left as explicit "not yet available" states instead of invented content — no fake agent names, no guessed TikTok handle, no guessed address.

### Deviations and decisions (and why)

- **`frontend-design` skill still isn't installed.** Continued with `ui-ux-pro-max` + `humanizer`, same as Stage 1 and the correction.
- **Listing cards don't link anywhere individually.** No per-listing detail route exists yet this stage (not in scope per the brief), so linking a card to a route that 404s would be worse than not linking it. Only "View All" links, which go to category pages that do exist.
- **TikTok link is inert** (`href="#"` replaced with a plain non-interactive `<span>`, styled as pending) rather than pointing at a guessed handle, and the **office map is a styled placeholder**, not an embed at a guessed address. Both follow the brief's own caution about the address; treated the TikTok handle the same way since neither was ever provided.

### A real bug the pixel review caught

Screenshot review (`scripts/screenshot-review.mjs`, driving the system Chrome directly, since this session's Browser pane tab has repeatedly run backgrounded/non-compositing) caught a real stacking bug: the WhatsApp bubble rendered visually on top of the open nav drawer, violating the brief's "should not overlap... any modal/drawer when open." Root cause: the Stage 2 Header refactor nested `NavDrawer` inside the `<header>` element (via `MenuTriggers`), and since `StickyHeaderShell` renders `<header>` with its own `z-40`, everything nested inside it — including the drawer's internal `z-50` — was capped at the header's stacking priority relative to page-level siblings like the bubble. `z-50` inside a `z-40` box still loses to a `z-40` sibling of that box.

Fixed by portaling `NavDrawer` to `document.body` with `createPortal` (`react-dom`), so it's always a true page-level sibling and its `z-index` means what it says, regardless of where in the component tree it's invoked from. Set the drawer's `next/dynamic` import to `ssr: false` as part of the same change, since a `document.body` portal can't render during SSR anyway, and there's nothing worth prerendering in a closed-by-default drawer. Verified via `elementFromPoint` at the bubble's screen coordinates with the drawer open: before the fix, the bubble's own `<a>`; after, the drawer's nav content.

Also caught by the same review: `FilterBar` and `ContactForm` needed their own `"use client"` directive. They both have `onSubmit` handlers but, unlike Stage 1's `SearchBar` (always reached through the already-client `Hero`), these are rendered directly by server-component pages this time, so they don't inherit client status automatically. Next.js's build correctly refused to prerender them until fixed ("Event handlers cannot be passed to Client Component props").

### Verification

- `npm run build` and `npm run lint` pass clean.
- Real pixel screenshots (desktop 1440px, mobile 375px) of Home, a category page, a service page, About, Contact, scrolled header, and the open drawer, via `scripts/screenshot-review.mjs` against the system Chrome (the Browser pane tool was unusable again this session — confirmed via `document.hidden === true` on that tab, same issue as the Stage 1 correction).
- Two accessibility regressions caught by Lighthouse and fixed: a heading-order skip (`h1` straight to `h3`, from `FeaturedListing` and every category page's listing grid having no `h2` between the page title and the first card) — fixed by adding a proper `h2` above each grid; and a label/content name mismatch on the footer's `Logo` link (its `aria-label` didn't include the visible tagline text) — fixed by dropping the redundant `aria-label` entirely, since the link's own visible text already describes it. Accessibility is back to 100 on every page checked.
- `prefers-reduced-motion` confirmed (via Playwright's `reducedMotion: 'reduce'` context) to collapse the WhatsApp bubble's entrance and idle pulse, and the header's pulse dot, to near-zero duration. Keyboard focus confirmed on the new contact form fields (accent-colored 2px outline, matching the Stage 1 global style).

**Lighthouse, production build (`next build && next start`), Home page and `/buy`:**

| | Home (desktop) | Home (mobile) | Buy (mobile) |
|---|---|---|---|
| Performance | 90 | 53 | 57 |
| Accessibility | 100 | 100 | 100 |
| Best Practices | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 |
| LCP | 1.2s | 4.5s | 4.5s |
| CLS | 0 | 0 | 0 |
| TBT | 180ms | ~2,400–3,000ms | 1,010ms |

Note on measurement conditions: mid-audit, discovered this session had accumulated 22 orphaned Chrome processes from every prior `lighthouse`/Playwright invocation (a Windows-specific `EPERM` cleanup bug in `chrome-launcher` kills the report generation cleanly but throws before it can delete the temp profile, and evidently doesn't always fully release the process either). Killed them all and re-ran; desktop scores improved substantially (Performance 54 → 90), confirming that noise was real and affecting earlier readings. Mobile stayed consistently poor even after cleanup and a second re-run, so that part is a genuine finding, not test noise.

While investigating, found `backdrop-blur-sm` applied to every listing card's category badge — 16+ repeated `backdrop-filter` regions on the Home page alone (one per card), one of the most expensive CSS properties to composite. Removed it from `ListingCard` and `FeaturedListing` (the badges are opaque enough at `bg-bg/80` without it; kept `backdrop-blur` on the large, single-instance frosted panels — header, search bar, filter bar, drawer overlay — where it's a deliberate, brief-specified effect). That change alone took Home's mobile Total Blocking Time from ~2,900ms to ~1,000ms in a controlled before/after comparison, though the fully-cleaned-up final reading above still shows ~2,400–3,000ms; see below.

**Flagging, not fixing further:** Home's mobile TBT remains high even after the backdrop-blur fix and a clean environment. `mainthread-work-breakdown` shows the cost spread broadly across style/layout (3.2s), rendering/paint (2.7s), and script (2.5s), with no single dominant offender the way the backdrop-filter issue was, and `dom-size` (768 elements), image byte-weight, and unused-CSS all come back clean. This isn't a bug so much as Home now being a genuinely large, image-heavy page under Lighthouse's aggressive default 4x-CPU mobile throttle, and desktop performance (a reasonable proxy for a decent modern mid-range phone) is strong at 90. Worth a dedicated performance pass in a future stage: candidates are lazy-mounting below-the-fold sections (Services/Areas/Testimonials/CTA don't need to be in the initial render), and re-examining whether every section needs its own client-side carousel or whether some could be simplified.

### What's left before Stage 3 (Database & Backend)

- No real database-backed listings, admin dashboard, or auth yet, as specified for this stage.
- Contact form, filter bars, and hero search bar are all UI only, no submission or query wiring yet.
- Nav and listing data are static TypeScript files; Stage 3 replaces these with real data sources.
- Team photos, TikTok handle, and office address are all open items for the client to provide.
- Trust-band figures need the client's real numbers before this can go live.
- Home page mobile performance (flagged above) is worth a dedicated look once there's bandwidth for a performance-focused pass, separate from feature work.

## Pre-Stage 3 Correction — 2026-08-07

Two small fixes before Stage 3 starts. Nav structure itself confirmed correct as-is, no changes there.

### Fix 1: Removed the header "Talk to Jayden" button

Now that the site-wide floating WhatsApp bubble exists (Stage 2), the header pill button was redundant. Removed it entirely from `Header.tsx`, along with its now-unused `WHATSAPP_URL` import. The drawer's own "Talk to Jayden" link (styled in orange) is untouched, since the drawer is only open briefly and isn't redundant with a bubble that's always on screen.

Rebalanced the header now that the right side is just the menu trigger: bumped vertical padding (`py-3` → `py-4`) and nav link spacing (`gap-7` → `gap-8`) slightly, since the header reads as a touch tighter with one less element competing for space. Verified with real screenshots (system Chrome, same approach as prior corrections since this session's Browser pane tab was non-compositing again) at 1440px and 375px — header looks intentional at both, the floating bubble still appears correctly bottom-right ~1s after load, and the drawer's WhatsApp link is unchanged.

### Fix 2: Home mobile performance

**Lazy-mounted the below-the-fold sections** (Services, Popular Areas, Testimonials, CTA banner) via a new `LazyMount.tsx` client component: an `IntersectionObserver` with a 200px bottom-only `rootMargin` defers mounting each section's real content until it's about to scroll into view, reserving its approximate height (`minHeight`) up front so revealing it doesn't shift layout. Server-rendered content is passed through as `children`, same pattern as the Stage 2 header fix, so there's no extra client bundle cost for the sections themselves, just the small observer shell.

Verified functionally (not just by reading the code) with a scripted scroll-through: all 4 sections confirmed still collapsed to their placeholder height 4 seconds after load with zero scrolling, and all 4 confirmed fully revealed after a simulated scroll through the page. First attempt at verifying this gave false "already visible" readings; that turned out to be a flawed test (searching page text for strings like "Property Sales," which also appears in the always-mounted, portaled nav drawer, not a real bug) — corrected by checking actual DOM state instead of text content.

**Investigated the Stage 2 measurement gap directly, per the correction's request, before trusting any number.** Confirmed the Stage 1 correction's orphaned-Chrome-process issue was very much still in play: killed Chrome fully before every single Lighthouse run this time (not just periodically), across four separate conditions, all against a production build (`next build && next start`):

| Condition | Performance | LCP | TBT |
|---|---|---|---|
| Stage 2's final reading (dirty environment) | 53 | 4.5s | ~2,400–3,000ms |
| Clean environment, lazy-mount **enabled** (3 runs) | 67 / 74 / 74 | 3.3–4.1s | 550 / 620 / 820ms |
| Clean environment, lazy-mount **bypassed** (isolation test, 2 runs) | 69 / 75 | 3.6–4.2s | 570 / 660ms |
| Final confirmation (lazy-mount restored, clean) | 71 | 4.0s | 650ms |

The isolation test (temporarily forcing `LazyMount` to always render, i.e. Stage 2's original eager behavior, but measured cleanly) landed in the same 570–660ms band as with lazy-mount enabled. That answers the question directly: the gap between the Stage 2 log's ~1,000ms isolated test and its ~2,400–3,000ms "final" reading was almost entirely the orphaned-Chrome measurement noise, not genuine irreducible mainthread work. Lazy-mounting is still worth keeping — it's the architecturally correct choice for a page this size, and it measurably helps real users who don't scroll to the bottom — but it isn't what closed most of the gap; a clean test environment is what did. Desktop, checked for completeness: Performance 97, LCP 1.1s, TBT 40ms. CLS held at 0 throughout every condition, confirming the `minHeight` placeholders aren't introducing layout shift.

### Verification

`npm run build` and `npm run lint` pass clean. Real screenshots confirmed the header change visually. Functional DOM-state checks (not text-content, per the false-positive above) confirmed lazy-mount's defer/reveal behavior. Four-condition Lighthouse comparison above, all against a production build with Chrome fully killed before each run.

### What's left before Stage 3

Nothing blocking. Stage 3 (Database & Backend) needs a Supabase project and its keys before real schema/CRUD work can start — flagged separately, not a blocker for anything done in this correction.
