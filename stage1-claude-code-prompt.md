# Jayden Properties — Stage 1 Build Prompt for Claude Code
## Stage 1 of 8: Design Foundation

You are starting a full-stack real estate website build for **Jayden Properties** (Accra, Ghana). This is Stage 1 only — design foundation. Do not build listings, database, auth, or bookings yet; those are later stages.

---

## Before you write any code

1. **List every skill currently installed/available in this environment and use every one that's relevant to this task.** At minimum this includes `frontend-design` (mandatory for every visual/UI decision in this stage — do not skip it) — but check the full skills directory and use anything else installed that improves design quality (image handling, accessibility, etc.). Do not silently skip an installed skill that applies here.
2. **Always run every piece of user-facing text through the `/humanizer` skill before finalizing it** — headlines, subheadlines, nav labels, button copy, placeholder text, meta descriptions, everything. This applies for the rest of the project too, every stage, every time text is written or edited. No exceptions, no skipping it because the text seems short or simple.
3. Confirm both `jayden-properties-logo.jpeg` (the source logo file) and this brief are in the project folder before starting.

---

## Stack for this project (use from Stage 1 onward)

- Next.js (React, TypeScript) + Tailwind CSS
- Deployed later to Vercel — structure the project accordingly from the start

---

## Brand tokens (already approved — use exactly, do not reinterpret)

- **Background:** `#0A0A0A` (near-black)
- **Surface:** `#141414`
- **Accent orange:** `#F36C0C` — sampled directly from the source logo file, use this exact hex everywhere orange appears
- **Orange hover state:** `#FF8A3D`
- **White/text:** `#F7F7F5`
- **Muted text:** `#A3A29E`
- **Hairline/border color:** `#2A2A28`
- **Display font:** Space Grotesk (headings)
- **Body font:** Inter
- **Utility/data font:** IBM Plex Mono (prices, tags, location eyebrow text)

---

## Logo treatment (approved direction — follow exactly)

The source logo file has a white background and black linework, designed for light backgrounds. For this dark-themed site:

1. Isolate the icon mark (house/skyline + "JP" monogram) from `jayden-properties-logo.jpeg` — do not use the full lockup with "JAYDEN PROPERTY / PROPERTY MANAGEMENT..." text baked into the image.
2. Remove the white background entirely (transparent PNG/SVG) so it sits directly on the dark header with no visible box or edge.
3. Recolor the black linework elements to off-white (`#F7F7F5`) so they stay visible against the dark background. Keep the orange elements at the sampled `#F36C0C`.
4. In the header, place this icon next to a text lockup built in code (not baked into the image): "JAYDEN" in white + "PROPERTIES" in orange, with the tagline "Building Trust · Opening Doors" as a small mono subline underneath. This text lockup should be real HTML/CSS text, not part of the image, so it stays crisp and editable.
5. Use the same treatment for the favicon (icon mark only, simplified if needed for small sizes) and the footer logo placement.

---

## Header

- Sticky header, semi-transparent dark background with blur-backdrop on scroll
- Left: logo lockup (icon + "JAYDEN PROPERTIES" + tagline subline) as described above
- Center/right: nav links — Home, Buy, Rent, Land, Short Stays, About, Contact — muted color by default, white on hover, with an animated underline that grows from the left on hover
- Far right: **"Talk to Jayden" button** — solid orange, rounded/pill shape, small pulsing dot, links to `https://wa.me/233204021636` and opens in a new tab
- Below ~900px width: collapse nav into a hamburger icon that opens a right-side slide-in drawer (see below); keep the "Talk to Jayden" button visible in the header at all sizes

## Mobile / side navigation drawer

- Slides in from the right, dark surface background, subtle left border
- Full list of site sections, each on its own row with a hover state (color shifts to orange, slight left-indent animation):
  - Home
  - Property Rentals
  - Property Sales
  - Land Sales
  - Airbnb / Short Stays
  - Property Management
  - Property Development
  - Commercial Properties
  - About Us
  - Contact Us
  - Talk to Jayden (WhatsApp link, styled in orange to stand out from the rest)
- Dismiss via close button (X) or by clicking the dark overlay behind the drawer
- This same drawer should be available as an optional collapsible menu on desktop too, not just mobile, if you judge it improves navigation — use your design judgment here per the `frontend-design` skill.

## Hero section

This is the centerpiece of Stage 1 — spend real design effort here.

- **Animated real estate photo background:** a set of 3–5 high-quality property photos crossfading every ~5 seconds, each with a slow "Ken Burns" zoom (subtle scale from 1 → ~1.08 over the duration it's visible). Use placeholder stock photography for now (clearly marked as placeholder in code comments) — these get replaced by real Jayden Properties listing photos once the admin dashboard exists in a later stage.
- Dark radial/gradient overlay on top of the photos so text stays legible at every point in the crossfade cycle
- **Content is centered — horizontally and vertically — over the image**, not left- or bottom-aligned:
  - Small eyebrow label above the headline: "Accra · Ghana" (mono font, orange, letter-spaced, uppercase)
  - Headline: **"Building Trust. Opening Doors."** — the tagline itself is the hero headline, with "Opening Doors." in the orange accent color
  - One supporting sentence underneath (humanized copy — write something true to the brand, not filler, and run it through `/humanizer`)
  - A search bar below the text: property type (All / For Sale / For Rent / Land / Short Stay) / location text input / price range / Search button — styled as a frosted/blurred dark panel sitting on top of the photo
- Small progress-dot indicator at the bottom center of the hero showing which photo in the rotation is active, filling left-to-right in sync with the crossfade timing
- Entrance animation: eyebrow, headline, subtext, and search bar each fade up in a staggered sequence on page load (not all at once)
- Fully responsive: on narrow viewports, keep the same centered treatment but reduce headline size, hide the progress dots if they crowd the layout, and make sure the search bar wraps cleanly

## Footer (basic version for this stage — full footer comes later)

- Logo + tagline
- Contact line: `+233 20 402 1636` · `jaydenproperties188@gmail.com`
- Simple copyright line

---

## What NOT to build in this stage

- No real listings, listing grids, or property detail pages yet
- No database, backend, or auth yet
- No booking/payment flow yet
- Just the design foundation: header, drawer, hero, and footer stub, fully responsive and polished

---

## Deliverable for this stage

- A running Next.js project with this design foundation implemented
- Responsive down to mobile, visible keyboard focus states on interactive elements, reduced-motion preference respected (pause/simplify the Ken Burns and fade animations if the user has `prefers-reduced-motion` enabled)
- Append an entry to `log.md` at the project root documenting: what was built in this stage, any decisions made or deviations from this brief (and why), which skills were used, and what's left before Stage 2 (Core Pages & Layout) can start. Do not overwrite previous entries in this file — always append.
