# Phase 3: Homepage - Context

**Gathered:** 2026-03-27
**Status:** Ready for planning

<domain>
## Phase Boundary

The homepage — hero banner, collection browsing grid, testimonials section, and lookbook/editorial section. This is the primary stakeholder review artifact and the visitor's first impression of the H&C luxury brand. The `<main>` content area of `index.html` is currently a placeholder; this phase replaces it with four content sections. Header, footer, and product card snippet already exist from Phase 2.

</domain>

<decisions>
## Implementation Decisions

### Hero Section
- **D-01:** Full-bleed background photo with parallax scroll effect — single high-res image of styled hair extensions in a dark/moody tone matching the brand palette
- **D-02:** Full viewport height (100vh) — maximum visual impact on landing
- **D-03:** Brand statement copy direction: premium positioning — headline emphasizing quality/luxury (e.g., "The Standard in Wholesale Hair") with a subline about premium sourcing, speaking to professionals
- **D-04:** Primary CTA button smooth-scrolls to the collection browsing grid section on the same page (anchor link to `#collections` or similar)
- **D-05:** Header overlays the hero in transparent state (already built in Phase 2) — hero must account for header height in content positioning

### Collection Browsing Grid
- **D-06:** Category cards — one card per extension TYPE (Micro-Bead, Hand-Tied Weft, Poly, Curly, Extra Body Wave, Layered, Premium, Special), NOT individual products. Each card links to the filtered collection page.
- **D-07:** 3-column grid on desktop, 2 on tablet, 1 on mobile
- **D-08:** Square 1:1 image aspect ratio — distinct from the 3:4 product cards
- **D-09:** Each card shows image + collection name only — no descriptions, no product counts. Clean and minimal.
- **D-10:** Hover effect: subtle gold border/glow consistent with product card hover treatment from Phase 2

### Testimonials
- **D-11:** Swiper.js carousel — one testimonial visible at a time, dot indicators, prev/next navigation
- **D-12:** Text-only testimonials — no photos/avatars. Decorative quotation marks and gold accents provide visual interest.
- **D-13:** Each testimonial includes: quote text, salon owner name, salon name and location
- **D-14:** 4-5 testimonials in the carousel (mock/placeholder content for the static prototype)

### Lookbook / Editorial
- **D-15:** Asymmetric image grid — one large hero-sized image + 2-3 smaller images in a staggered/magazine layout
- **D-16:** Content shows finished styling results — women wearing H&C extensions in professional salon settings. Communicates visual aspiration.
- **D-17:** Section heading (e.g., "The Look") in gold with a subtle "View Gallery" text link to a future gallery page
- **D-18:** Hover on images reveals a subtle caption overlay

### Section Ordering
- **D-19:** Top-to-bottom: Hero → Collection Grid → Testimonials → Lookbook → Footer (natural flow from brand → browse → trust → aspiration)

### Claude's Discretion
- Hero brand statement exact copy (within "premium positioning" direction)
- Parallax scroll speed/intensity
- Collection type images (placeholder SVGs or gradient fills for mock)
- Testimonial quote content (realistic mock text for salon owners)
- Lookbook image placeholder treatment
- Exact spacing between sections
- Mobile adaptations for asymmetric lookbook grid
- Whether to add a subtle section divider (gold line) between homepage sections
- Animation budget: which sections get scroll-triggered reveals vs static (per STATE.md flag — Claude can decide the initial approach; Phase 7 will refine)

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Specs
- `.planning/PROJECT.md` — Core value, constraints, branding direction, out-of-scope items
- `.planning/REQUIREMENTS.md` — HOME-01 through HOME-04 define this phase's acceptance criteria
- `.planning/ROADMAP.md` $$Phase 3 — Goal, dependencies, success criteria

### Phase 1 Foundation
- `.planning/phases/01-foundation/01-CONTEXT.md` — Design token decisions, file structure conventions, typography choices
- `src/assets/css/tokens.css` — Complete design token system (colors, typography, spacing, transitions, z-index)
- `src/assets/css/base.css` — CSS reset and global body defaults
- `src/assets/css/typography.css` — Font family assignments and type scale utility classes

### Phase 2 Global Components (depends on)
- `.planning/phases/02-global-components/02-CONTEXT.md` — Header, footer, product card decisions
- `src/sections/header.html` — Sticky header markup (transparent → solid scroll transition)
- `src/sections/footer.html` — Footer with 4-column grid and social icons
- `src/snippets/product-card.html` — Reusable product card snippet (NOT used on homepage — category cards are different)
- `src/assets/css/header.css` — Header styles including transparent/solid states
- `src/assets/css/footer.css` — Footer styles
- `src/assets/css/product-card.css` — Product card styles (reference for hover treatment consistency)
- `src/assets/js/header-scroll.js` — Scroll threshold logic for header transition
- `src/assets/js/mobile-menu.js` — Hamburger menu behavior

### HTML Shell
- `index.html` — Current homepage with header/footer already in place; `<main>` content is placeholder to be replaced

### Technology Stack
- `CLAUDE.md` $$Technology Stack — Swiper.js for testimonials carousel, GSAP+ScrollTrigger for parallax and scroll reveals, Lenis for smooth scroll
- `CLAUDE.md` $$CSS Naming Convention — `hc-` namespace prefix on all classes

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/assets/css/tokens.css` — Full token system including `--color-bg-elevated`, `--color-accent` scale, `--radius-*`, `--transition-*`, `--z-*` scale
- `src/assets/css/typography.css` — `.hc-text-display`, `.hc-text-body--large`, `.hc-text-accent` utility classes ready for hero text
- `src/assets/css/product-card.css` — Hover glow/lift pattern to replicate on category cards
- `src/assets/js/header-scroll.js` — Scroll threshold logic based on hero section `offsetHeight` — new hero section must have appropriate height for this to work

### Established Patterns
- Two-tier CSS tokens: `--primitive-*` for raw values, semantic `--color-*/--font-*/--space-*` for components
- `hc-` namespace prefix on all CSS classes
- DM Sans Variable (body) + Playfair Display Variable (display headings)
- Footer HTML inlined into each page shell (not JS-included)
- Header scroll threshold derived from first hero section `offsetHeight`
- Container max: 1440px, inner: 1200px

### Integration Points
- `index.html` `<main class="hc-main">` — Replace placeholder content with homepage sections
- New CSS file(s) go in `src/assets/css/` and get imported via `main.js`
- New section HTML files go in `src/sections/` (homepage sections)
- Swiper.js — already in `package.json` but not yet imported; first use will be testimonials carousel
- GSAP + ScrollTrigger — already in `package.json` but not yet imported; first use will be hero parallax
- Header scroll behavior reads hero height — new hero section with `100vh` will set this threshold

</code_context>

<specifics>
## Specific Ideas

- Hero parallax with dark/moody photography signals luxury immediately — the transparent header overlaying it creates a seamless, full-bleed experience
- Collection category cards are NOT product cards — they use square 1:1 ratio (vs 3:4 product cards) and show only image + name, creating a clear visual distinction
- Testimonials are text-focused (no photos) with decorative gold quotation marks — relies on salon name/location for credibility rather than headshots
- Asymmetric lookbook grid creates editorial magazine feel — NOT a uniform grid, deliberately varied sizes create visual interest
- The CTA smooth-scrolling to collections keeps visitors on the homepage exploring rather than immediately jumping to another page

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 03-homepage*
*Context gathered: 2026-03-27*
