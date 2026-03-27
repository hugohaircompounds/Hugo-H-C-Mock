# Phase 3: Homepage — Research

**Researched:** 2026-03-27
**Domain:** HTML/CSS layout + Swiper.js carousel integration + GSAP-ready markup structure
**Confidence:** HIGH

---

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

**Hero Section**
- D-01: Full-bleed background photo with parallax scroll effect — single high-res image of styled hair extensions in a dark/moody tone matching the brand palette
- D-02: Full viewport height (100vh) — maximum visual impact on landing
- D-03: Brand statement copy direction: premium positioning — headline emphasizing quality/luxury ("The Standard in Wholesale Hair") with a subline about premium sourcing, speaking to professionals
- D-04: Primary CTA button smooth-scrolls to the collection browsing grid section on the same page (anchor link to `#collections` or similar)
- D-05: Header overlays the hero in transparent state (already built in Phase 2) — hero must account for header height in content positioning

**Collection Browsing Grid**
- D-06: Category cards — one card per extension TYPE (Micro-Bead, Hand-Tied Weft, Poly, Curly, Extra Body Wave, Layered, Premium, Special), NOT individual products. Each card links to the filtered collection page.
- D-07: 3-column grid on desktop, 2 on tablet, 1 on mobile
- D-08: Square 1:1 image aspect ratio — distinct from the 3:4 product cards
- D-09: Each card shows image + collection name only — no descriptions, no product counts
- D-10: Hover effect: subtle gold border/glow consistent with product card hover treatment from Phase 2

**Testimonials**
- D-11: Swiper.js carousel — one testimonial visible at a time, dot indicators, prev/next navigation
- D-12: Text-only testimonials — no photos/avatars
- D-13: Each testimonial includes: quote text, salon owner name, salon name and location
- D-14: 4-5 testimonials in the carousel (mock/placeholder content)

**Lookbook / Editorial**
- D-15: Asymmetric image grid — one large hero-sized image + 2-3 smaller images in a staggered/magazine layout
- D-16: Content shows finished styling results — women wearing H&C extensions in professional salon settings
- D-17: Section heading ("The Look") in gold with a subtle "View Gallery" text link to a future gallery page
- D-18: Hover on images reveals a subtle caption overlay

**Section Ordering**
- D-19: Top-to-bottom: Hero → Collection Grid → Testimonials → Lookbook → Footer

### Claude's Discretion
- Hero brand statement exact copy (within "premium positioning" direction)
- Parallax scroll speed/intensity
- Collection type images (placeholder SVGs or gradient fills for mock)
- Testimonial quote content (realistic mock text for salon owners)
- Lookbook image placeholder treatment
- Exact spacing between sections
- Mobile adaptations for asymmetric lookbook grid
- Whether to add a subtle section divider (gold line) between homepage sections
- Animation budget: which sections get scroll-triggered reveals vs static (RESOLVED in UI-SPEC: Phase 3 is static markup; no GSAP imports; Phase 7 wires animations)

### Deferred Ideas (OUT OF SCOPE)
None — discussion stayed within phase scope
</user_constraints>

---

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| HOME-01 | User lands on a full-bleed hero banner with brand statement, primary CTA, and parallax background effect | Hero section: 100vh full-bleed photo, overlay, flexbox layout, anchor CTA. Parallax deferred to Phase 7 per animation budget — markup prepared with static background |
| HOME-02 | User can browse product collections by extension type (Micro-Bead, Hand-Tied Weft, Poly, Curly, etc.) via a visual grid | CSS Grid 3/2/1 responsive layout with square 1:1 cards matching product-card hover pattern |
| HOME-03 | User sees a testimonials section with salon owner quotes, names, and salon affiliations | Swiper.js carousel (Navigation + Pagination + A11y modules) — first Swiper use in project; CSS customization patterns documented |
| HOME-04 | User sees a lookbook/editorial section showcasing styled looks with Hair & Compounds extensions | Asymmetric CSS Grid layout: 2fr/1fr columns, caption overlay on hover |
</phase_requirements>

---

## Summary

Phase 3 builds the homepage `<main>` content — four sections (Hero, Collection Grid, Testimonials, Lookbook) inlined into `index.html` following the Phase 2 footer pattern. The design system (tokens, typography, hover patterns) is fully established. The primary new technical work is the **first use of Swiper.js** in the project (testimonials carousel) and the **asymmetric CSS Grid layout** for the lookbook section.

Animation budget is resolved: Phase 3 delivers static markup with CSS-only interactions (hover transitions). No GSAP imports are required in Phase 3. The hero background image remains static — the parallax `backgroundPositionY` scrub is wired in Phase 7. This decision is locked in the UI-SPEC animation budget table.

The critical integration constraint is the **header scroll threshold**: `header-scroll.js` reads `hero.offsetHeight` from `.hc-main > section:first-child`. The hero section must be the first child of `.hc-main` and carry a class that the script can detect. Since the hero is `100vh`, the header will remain transparent for the full viewport height before transitioning — the exact behavior intended.

**Primary recommendation:** Build all four sections as static HTML files in `src/sections/`, inline them into `index.html <main>`, add one CSS file per section imported via `main.js`, and initialize Swiper in a dedicated `testimonials-swiper.js` module. No GSAP imports this phase.

---

## Standard Stack

### Core (already installed in package.json — confirmed)

| Library | Installed Version | Purpose | Why Standard |
|---------|------------------|---------|--------------|
| Swiper.js | 12.1.3 | Testimonials carousel | D-11 locked decision; already in package.json; modular — import only Navigation, Pagination, A11y |
| Vanilla CSS + Custom Properties | native | All section styles | Established in Phase 1; tokens.css provides full design token system |
| GSAP + ScrollTrigger | 3.14.2 (installed, NOT imported this phase) | Parallax + scroll reveals | Deferred to Phase 7 per animation budget decision |

### Supporting

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Lenis | 1.3.21 (installed, NOT imported this phase) | Smooth scroll | Phase 7 wires Lenis + GSAP ScrollTrigger integration |
| CSS `aspect-ratio` | native | Square 1:1 category cards, asymmetric lookbook images | Supported in all target browsers (Chrome, Safari, Firefox, Edge) |
| CSS Grid | native | Collection grid + lookbook asymmetric layout | `grid-template-columns`, `grid-row` span — no polyfill needed |

### No New Installs Required

All dependencies for Phase 3 are already in `package.json`. The planner must NOT add install steps.

---

## Architecture Patterns

### Recommended Project Structure (extending existing)

```
src/
├── sections/
│   ├── header.html         (Phase 2 — exists)
│   ├── footer.html         (Phase 2 — exists)
│   ├── hero.html           (Phase 3 — new)
│   ├── collection-grid.html (Phase 3 — new)
│   ├── testimonials.html   (Phase 3 — new)
│   └── lookbook.html       (Phase 3 — new)
├── snippets/
│   └── product-card.html   (Phase 2 — exists, NOT used this phase)
└── assets/
    ├── css/
    │   ├── tokens.css       (Phase 1)
    │   ├── base.css         (Phase 1)
    │   ├── typography.css   (Phase 1)
    │   ├── header.css       (Phase 2)
    │   ├── footer.css       (Phase 2)
    │   ├── product-card.css (Phase 2)
    │   ├── hero.css         (Phase 3 — new)
    │   ├── collection-grid.css (Phase 3 — new)
    │   ├── testimonials.css (Phase 3 — new)
    │   └── lookbook.css     (Phase 3 — new)
    └── js/
        ├── main.js          (Phase 1 — will be extended with new CSS imports)
        ├── header-scroll.js (Phase 2)
        ├── mobile-menu.js   (Phase 2)
        └── testimonials-swiper.js (Phase 3 — new)
```

### Pattern 1: Section HTML Inline Pattern (established in Phase 2)

**What:** Section HTML files are authored in `src/sections/` but their content is inlined directly into `index.html` `<main>` at build time — NOT loaded via JavaScript fetch or dynamic import.

**When to use:** Every page section in this project.

**Why:** Matches Shopify Liquid section model. Footer already follows this pattern. Zero JS dependency for content delivery.

**Example:**
```html
<!-- index.html — sections inlined into <main> -->
<main class="hc-main" id="main-content">

  <!-- Hero section — from src/sections/hero.html -->
  <section class="hc-hero" id="hc-hero" aria-label="Hero banner">
    <!-- ... -->
  </section>

  <!-- Collection grid — from src/sections/collection-grid.html -->
  <section class="hc-collections" id="hc-collections" aria-labelledby="hc-collections-heading">
    <!-- ... -->
  </section>

  <!-- Testimonials — from src/sections/testimonials.html -->
  <section class="hc-testimonials" aria-labelledby="hc-testimonials-heading">
    <!-- ... -->
  </section>

  <!-- Lookbook — from src/sections/lookbook.html -->
  <section class="hc-lookbook" aria-labelledby="hc-lookbook-heading">
    <!-- ... -->
  </section>

</main>
```

**Critical:** Hero must be `.hc-main > section:first-child` because `header-scroll.js` targets exactly that selector to read `offsetHeight` for the transparent-to-solid header threshold.

### Pattern 2: CSS Import Order in main.js

**What:** New CSS files are added to the import chain in `main.js` after existing component CSS.

**Current state of main.js:**
```javascript
import '../css/tokens.css';
import '../css/base.css';
import '../css/typography.css';
import '../css/header.css';
import '../css/footer.css';
import '../css/product-card.css';
// Phase 3 adds:
import '../css/hero.css';
import '../css/collection-grid.css';
import '../css/testimonials.css';
import '../css/lookbook.css';
import './testimonials-swiper.js';
```

**Why order matters:** Tokens and base must load first. Component CSS builds on top.

### Pattern 3: Swiper.js Initialization (first project use)

**What:** Swiper is initialized in a dedicated JS module, importing only the three required modules per CLAUDE.md directive.

**Swiper 12.x modular import pattern:**
```javascript
// src/assets/js/testimonials-swiper.js
import Swiper from 'swiper';
import { Navigation, Pagination, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const swiper = new Swiper('.hc-testimonials__swiper', {
  modules: [Navigation, Pagination, A11y],
  slidesPerView: 1,
  loop: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  a11y: {
    prevSlideMessage: 'Previous testimonial',
    nextSlideMessage: 'Next testimonial',
  },
});
```

**Critical Swiper CSS import note:** Swiper 12.x exports CSS from `swiper/css`, `swiper/css/navigation`, `swiper/css/pagination`. These must be imported in the JS module (not as separate link tags) so Vite bundles them correctly.

**Swiper CSS override pattern:** Swiper injects default button colors and sizes via CSS custom properties. Override in `testimonials.css` using the Swiper CSS custom property API:
```css
.hc-testimonials__swiper {
  --swiper-navigation-color: var(--color-text-muted);
  --swiper-pagination-color: var(--color-text-accent);
  --swiper-pagination-bullet-inactive-color: var(--color-border);
  --swiper-pagination-bullet-inactive-opacity: 1;
  --swiper-navigation-size: 28px;
}
```

This approach keeps brand colors in sync with design tokens without `!important` overrides.

### Pattern 4: Full-bleed Hero with Dark Overlay

**What:** Hero uses a background image with an absolutely-positioned dark overlay `div` to ensure text contrast. Content sits in a flex container above the overlay.

**Why not CSS `background-color` on the image:** A separate overlay `div` allows the opacity to be controlled independently and enables a smooth GSAP fade-in in Phase 7 without touching the image layer.

**Structure:**
```html
<section class="hc-hero" id="hc-hero">
  <div class="hc-hero__bg" aria-hidden="true">
    <img src="/assets/hero-bg.jpg" alt="" class="hc-hero__image" fetchpriority="high">
    <div class="hc-hero__overlay"></div>
  </div>
  <div class="hc-hero__content">
    <h1 class="hc-text-display">The Standard in Wholesale Hair</h1>
    <p class="hc-text-body">Premium sourcing. Salon-grade results. Built for professionals.</p>
    <a href="#hc-collections" class="hc-btn hc-btn--primary">Browse Collections</a>
  </div>
</section>
```

**CSS:**
```css
.hc-hero {
  position: relative;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.hc-hero__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}
.hc-hero__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}
.hc-hero__overlay {
  position: absolute;
  inset: 0;
  background: var(--color-bg-overlay);
  opacity: 0.55;
}
.hc-hero__content {
  position: relative;
  z-index: 1;
  text-align: center;
  padding-top: var(--space-20); /* clears transparent header */
  max-width: var(--container-inner);
  padding-left: var(--space-6);
  padding-right: var(--space-6);
}
```

**Phase 7 note:** The `hc-hero__image` element receives GSAP's `backgroundPositionY` scrub — having the image as a real `<img>` tag rather than a CSS `background-image` is intentional. Phase 7 uses `gsap.to('.hc-hero__image', { y: '30%', ease: 'none', scrollTrigger: { scrub: true } })` with `object-fit: cover` maintaining framing.

### Pattern 5: Asymmetric CSS Grid for Lookbook

**What:** A two-column grid where the left column spans two rows for the large image.

**Desktop layout:**
```css
.hc-lookbook__grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  grid-template-rows: auto auto;
  gap: var(--space-4);
}
.hc-lookbook__img--large {
  grid-row: 1 / 3;
  aspect-ratio: 2 / 3;
}
.hc-lookbook__img--small {
  aspect-ratio: 1 / 1;
}
```

**Mobile adaptation (stacks to 2-col with large on top):**
```css
@media (max-width: 767px) {
  .hc-lookbook__grid {
    grid-template-columns: 1fr;
  }
  .hc-lookbook__img--large {
    grid-row: auto;
    aspect-ratio: 4 / 3; /* wider crop on mobile */
  }
  /* Two small images side by side below large */
  .hc-lookbook__small-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-4);
  }
}
```

**Caption overlay pattern (CSS-only hover):**
```css
.hc-lookbook__item {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius-md);
}
.hc-lookbook__caption {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: var(--space-4);
  background: rgba(22, 21, 18, 0.70); /* --color-bg-overlay at 70% */
  color: var(--color-text-primary);
  font-size: var(--text-sm);
  opacity: 0;
  transition: opacity var(--transition-normal);
}
.hc-lookbook__item:hover .hc-lookbook__caption {
  opacity: 1;
}
```

### Pattern 6: Collection Category Card

**What:** Square-ratio card with gradient placeholder, name label, and hover glow matching product card.

**HTML structure:**
```html
<a href="/collection.html?type=micro-bead" class="hc-category-card" aria-label="Micro-Bead extensions collection">
  <div class="hc-category-card__image-wrap">
    <!-- Gradient placeholder until real photography -->
    <div class="hc-category-card__placeholder" aria-hidden="true">
      <span class="hc-category-card__initial">M</span>
    </div>
  </div>
  <p class="hc-category-card__name">Micro-Bead</p>
</a>
```

**CSS — hover pattern mirrors product-card.css exactly:**
```css
.hc-category-card {
  display: block;
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition:
    transform var(--transition-normal),
    box-shadow var(--transition-normal),
    border-color var(--transition-normal);
}
.hc-category-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 32px rgba(200, 148, 58, 0.18);
  border-color: var(--color-accent-muted);
}
.hc-category-card__image-wrap {
  aspect-ratio: 1 / 1; /* square — distinct from 3:4 product card */
  overflow: hidden;
}
```

### Anti-Patterns to Avoid

- **Importing GSAP in Phase 3:** Animation budget is resolved — Phase 3 is static. GSAP import belongs in Phase 7.
- **Using `<link>` tags to load Swiper CSS:** Import via JS module so Vite bundles and fingerprints correctly.
- **Hardcoding hex values in component CSS:** All values must reference `--color-*`, `--space-*`, `--text-*` tokens.
- **Using `scrollIntoView()` for hero CTA:** The CTA is an `<a href="#hc-collections">` anchor link — browser native smooth scroll is sufficient and Lenis (when added in Phase 7) will intercept it automatically. No JS needed.
- **Hero not as first child of `.hc-main`:** `header-scroll.js` uses `.hc-main > section:first-child` — if hero is not first child, header never goes transparent.
- **Adding `autoplay` to Swiper:** Autoplay is not in D-11 and can cause accessibility issues (WCAG 2.1 SC 2.2.2). Use only Navigation + Pagination + A11y.
- **Swiper CSS custom property overrides with `!important`:** Swiper 12.x exposes override variables natively — use `--swiper-*` custom properties scoped to the swiper container instead.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Touch-enabled carousel with keyboard navigation | Custom JS slider | Swiper.js (already installed) | Touch momentum, keyboard nav, ARIA roles, loop logic — all built in. Building it introduces dozens of edge cases. |
| Smooth scroll to anchor | Custom JS scroll | Native `<a href="#id">` + Lenis (Phase 7) | Native anchor links with Lenis interception is the standard pattern for this stack. |
| CSS parallax | `transform: translateY` on scroll via JS | GSAP ScrollTrigger scrub (Phase 7) | GSAP's RAF loop + will-change optimization guarantees 60fps; hand-rolled scroll listeners cause jank at 60fps. |
| Image aspect ratio enforcement | Padding-top hack (old pattern) | CSS `aspect-ratio` property | `aspect-ratio` is supported in all target browsers. The padding-top percentage hack is obsolete. |

**Key insight:** Every interactive/animated behavior in this phase either uses a library already installed (Swiper) or is CSS-only (hover transitions, caption overlays). No new JS logic beyond Swiper initialization is needed.

---

## Common Pitfalls

### Pitfall 1: Header Becomes Permanently Opaque

**What goes wrong:** Hero section exists but the header stays solid-dark immediately on page load.

**Why it happens:** `header-scroll.js` targets `.hc-main > section:first-child` — if any wrapper div or non-section element is placed before the hero section inside `.hc-main`, the querySelector returns `null` or the wrong element, causing the threshold to fall back to `80px`.

**How to avoid:** Hero section must be the direct first-child `<section>` of `.hc-main`. No wrapper divs between `<main class="hc-main">` and `<section class="hc-hero">`.

**Warning signs:** Header is solid on page load; dev tools show `hero` is `null` in header-scroll.js.

### Pitfall 2: Swiper CSS Not Loading / Flash of Unstyled Carousel

**What goes wrong:** Swiper renders but has no navigation arrows, dots are unstyled, or layout breaks.

**Why it happens:** Swiper CSS is imported as a `<link>` tag or not imported at all — Vite only bundles CSS that is imported through the JS module graph.

**How to avoid:** Import `swiper/css`, `swiper/css/navigation`, `swiper/css/pagination` inside `testimonials-swiper.js`. Then override with `--swiper-*` custom properties in `testimonials.css`.

**Warning signs:** Swiper instance created but pagination dots and arrows missing from DOM; browser network tab shows Swiper CSS not loading.

### Pitfall 3: Hero Image Not Full-Bleed on Mobile

**What goes wrong:** On iOS Safari, `height: 100vh` is the full viewport including the browser chrome (address bar), causing the hero to overflow and trigger horizontal scroll or clip.

**Why it happens:** iOS Safari's "100vh includes the URL bar" bug — addressed since iOS 15.4+ via `svh`/`lvh`/`dvh` units, but `100dvh` is the safe replacement.

**How to avoid:** Use `height: 100svh` (small viewport height, excludes browser chrome) with a fallback:
```css
.hc-hero {
  height: 100vh;           /* fallback */
  height: 100svh;          /* modern — safe viewport height */
}
```
`100svh` is supported in Chrome 108+, Safari 15.4+, Firefox 101+ — all target browsers.

**Warning signs:** Hero clips on iOS; developer can test in Chrome DevTools with mobile device simulation.

### Pitfall 4: Category Card Images Stretching to Fill Non-Square Container

**What goes wrong:** When only a CSS gradient placeholder is used (no real image), the 1:1 aspect ratio is set on the image wrapper but the placeholder div inside fills space differently on different browsers.

**How to avoid:** Set `aspect-ratio: 1 / 1` on `.hc-category-card__image-wrap` AND ensure the placeholder `div` inside is `width: 100%; height: 100%` with `display: flex; align-items: center; justify-content: center`.

### Pitfall 5: Swiper Loop Mode with Fewer Slides than Slides Per View

**What goes wrong:** `loop: true` with only 4 slides and `slidesPerView: 1` works fine in Swiper 12, but if the slide count is ever reduced to 1 during testing, Swiper throws a warning in console.

**How to avoid:** Keep all 4 testimonial slides per D-14. If loop causes any visual duplication artifacts during development, use `loop: false` and re-enable before final QA.

### Pitfall 6: `fetchpriority="high"` on Hero Image

**What goes wrong:** Hero image is the Largest Contentful Paint (LCP) element. Without `fetchpriority="high"`, the browser deprioritizes it behind other resources, causing visible load delay.

**How to avoid:** Add `fetchpriority="high"` to the hero `<img>` tag. This is especially important because the image is not in a background-image CSS property (which doesn't support priority hints) — it's an `<img>` element, which does.

---

## Runtime State Inventory

Step 2.5: SKIPPED — Phase 3 is a greenfield content build (new sections), not a rename/refactor/migration. No runtime state audit required.

---

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Vite dev server | Assumed available (project running since Phase 1) | — | — |
| Vite | Build / dev server | Confirmed in package.json scripts (`node node_modules/vite/bin/vite.js`) | 8.0.3 | — |
| Swiper.js | Testimonials carousel | Confirmed in node_modules via package.json | 12.1.3 | — |
| GSAP | Hero parallax | Confirmed in package.json (NOT imported this phase) | 3.14.2 | — |
| Lenis | Smooth scroll | Confirmed in package.json (NOT imported this phase) | 1.3.21 | — |
| Placeholder images | Hero + cards + lookbook | CSS gradient fills — no external image files required | — | Built-in |

**Missing dependencies with no fallback:** None — all runtime dependencies are installed.

**Note on Windows path:** Per STATE.md decision from Phase 1 — always use `node node_modules/vite/bin/vite.js` (not `npx vite`) for dev/build commands on this Windows machine with spaces in the path.

---

## Validation Architecture

**nyquist_validation: true** — validation section is included.

### Test Framework

| Property | Value |
|----------|-------|
| Framework | Manual visual QA (no automated test framework detected in project) |
| Config file | None — static HTML project |
| Quick run command | `node node_modules/vite/bin/vite.js` (dev server) then browser visual check |
| Full suite command | `node node_modules/vite/bin/vite.js build && node node_modules/vite/bin/vite.js preview` |

### Phase Requirements → Test Map

| Req ID | Behavior | Test Type | Verification Method | Automatable |
|--------|----------|-----------|---------------------|-------------|
| HOME-01 | Full-bleed hero with brand statement and CTA visible at page load | Visual | Dev server: hero fills viewport, headline readable, CTA button present, clicking CTA scrolls to `#hc-collections` | Manual |
| HOME-01 | Header remains transparent over hero, transitions to solid on scroll | Visual | Scroll past hero: header background changes | Manual |
| HOME-02 | 8 collection type cards visible in correct grid layout | Visual | Desktop: 3-col grid; tablet: 2-col; mobile: 1-col | Manual (resize) |
| HOME-02 | Category card hover shows gold glow matching product card pattern | Visual | Hover over category cards: translateY(-4px) + gold shadow | Manual |
| HOME-03 | Swiper testimonials carousel loads with 4 slides, navigation buttons, and pagination dots | Visual | Carousel renders; prev/next arrows work; dots update on slide change | Manual |
| HOME-03 | Each testimonial shows quote, name, and "Salon Name, City, Province" format | Content | Inspect each slide content | Manual |
| HOME-04 | Lookbook asymmetric grid: large image left spanning 2 rows, 2 small images right | Visual | Desktop layout matches asymmetric spec | Manual |
| HOME-04 | Lookbook image caption overlay appears on hover | Visual | Hover over lookbook images: caption fades in | Manual |

### Sampling Rate

- **Per task commit:** Run `node node_modules/vite/bin/vite.js` and verify in browser (Chrome + Safari if available)
- **Per wave merge:** Full build via `node node_modules/vite/bin/vite.js build && node node_modules/vite/bin/vite.js preview`
- **Phase gate:** All 8 verification items above pass before `/gsd:verify-work`

### Wave 0 Gaps

None — no automated test framework required for this phase. The project is a static HTML/CSS prototype; all verification is visual in-browser. No test files to create.

---

## Code Examples

### Verified Pattern: Swiper.js Modular Import (Swiper 12.x)

Source: npmjs.com/package/swiper v12 documentation pattern

```javascript
// testimonials-swiper.js
import Swiper from 'swiper';
import { Navigation, Pagination, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const testimonialSwiper = new Swiper('.hc-testimonials__swiper', {
  modules: [Navigation, Pagination, A11y],
  slidesPerView: 1,
  loop: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  a11y: {
    prevSlideMessage: 'Previous testimonial',
    nextSlideMessage: 'Next testimonial',
  },
});
```

### Verified Pattern: Swiper CSS Custom Property Override

Source: Swiper 12.x documentation — CSS variables approach

```css
/* testimonials.css */
.hc-testimonials__swiper {
  /* Override Swiper default colors with project design tokens */
  --swiper-navigation-color: var(--color-text-muted);
  --swiper-pagination-color: var(--color-text-accent);
  --swiper-pagination-bullet-inactive-color: var(--color-border);
  --swiper-pagination-bullet-inactive-opacity: 1;
  --swiper-pagination-bullet-size: 8px;
  --swiper-navigation-size: 28px;
}

/* Hover state for nav buttons — not covered by Swiper CSS vars */
.hc-testimonials .swiper-button-next:hover,
.hc-testimonials .swiper-button-prev:hover {
  color: var(--color-accent);
}

/* Minimum touch target for accessibility */
.hc-testimonials .swiper-button-next,
.hc-testimonials .swiper-button-prev {
  min-width: 44px;
  min-height: 44px;
}
```

### Verified Pattern: CSS `aspect-ratio` for Cards

Source: MDN Web Docs — aspect-ratio property (all target browsers)

```css
/* 1:1 square for category cards */
.hc-category-card__image-wrap {
  aspect-ratio: 1 / 1;
  overflow: hidden;
}

/* 2:3 portrait for lookbook large image */
.hc-lookbook__img--large {
  aspect-ratio: 2 / 3;
}

/* 1:1 for lookbook small images */
.hc-lookbook__img--small {
  aspect-ratio: 1 / 1;
}
```

### Verified Pattern: Viewport Height — svh fallback

Source: MDN Web Docs — svh unit; CSS Values Level 4

```css
.hc-hero {
  height: 100vh;    /* fallback for browsers without svh */
  height: 100svh;   /* safe viewport height — excludes iOS Safari chrome */
}
```

### Verified Pattern: Product Card Hover (reference from product-card.css)

Source: `src/assets/css/product-card.css` lines 27-32 — exact values to replicate on category cards

```css
/* Category card hover mirrors product card hover exactly */
.hc-category-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 32px rgba(200, 148, 58, 0.18);
  border-color: var(--color-accent-muted);
}
```

---

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `padding-top: 56.25%` hack for aspect ratio | `aspect-ratio: 1/1` CSS property | Widespread support ~2022 | Cleaner markup, no wrapper needed |
| `height: 100vh` (includes iOS chrome) | `height: 100svh` with `100vh` fallback | iOS 15.4 / CSS Values 4 | Prevents iOS hero overflow bug |
| Swiper CSS via CDN `<link>` | Swiper CSS imported via JS module | Swiper v7+ modular era | Vite bundles/fingerprints correctly |
| `background-image: url()` for hero | `<img>` element + absolute positioning | Design decision for GSAP compatibility | Enables `y` transform for parallax in Phase 7 |

**Deprecated/outdated in this project:**
- `scrollIntoView({ behavior: 'smooth' })` for CTA: Not needed — native anchor link `<a href="#id">` + Lenis (Phase 7) handles it
- `@import url('https://fonts.googleapis.com/')`: Already replaced with self-hosted Fontsource variable packages in Phase 1

---

## Open Questions

1. **Hero background image placeholder**
   - What we know: No actual photography exists yet; the design system uses gradient fills as documented in UI-SPEC
   - What's unclear: Whether the planner should create a specific gradient or an SVG placeholder image file
   - Recommendation: Use a CSS `background: linear-gradient()` on `.hc-hero__bg` as the Phase 3 placeholder, keeping the `<img>` tag with `src=""` and `alt=""`. Phase 3 success criteria does not require real photography.

2. **`src/sections/` file authoring vs. inline in index.html**
   - What we know: UI-SPEC file output plan lists both `src/sections/hero.html` etc. AND says content is inlined into `index.html`
   - What's unclear: Should the planner create both the section file AND update index.html, or just update index.html directly?
   - Recommendation: The planner should follow the established Phase 2 footer pattern — the content lives in `index.html` directly (inlined). Creating separate `src/sections/*.html` files is optional reference files, not functional files. The canonical working file is always `index.html`.

3. **`.hc-btn` and `.hc-btn--primary` classes**
   - What we know: The hero CTA uses `class="hc-btn hc-btn--primary"` per UI-SPEC, and Phase 2 has a `hc-cta-btn` class for the header CTA
   - What's unclear: Whether `.hc-btn` / `.hc-btn--primary` is already defined in an existing CSS file
   - Recommendation: Grep existing CSS for `.hc-btn` before adding it. If not present, define it in `hero.css` as the first occurrence, or create a dedicated `buttons.css`. This is critical — if it already exists, adding a duplicate definition would override it.

---

## Project Constraints (from CLAUDE.md)

All of these are active enforcement constraints the planner must verify compliance with:

| Constraint | Source | Impact on Phase 3 |
|------------|--------|-------------------|
| All CSS classes use `hc-` namespace prefix | CLAUDE.md + FOUND-03 | Every new class: `.hc-hero`, `.hc-hero__content`, `.hc-category-card`, etc. |
| No hardcoded hex values in component CSS | CLAUDE.md + tokens.css conventions | All colors via `var(--color-*)` tokens |
| No hardcoded px values for spacing | tokens.css, UI-SPEC | All spacing via `var(--space-*)` tokens |
| DM Sans Variable (body) + Playfair Display Variable (display) | CLAUDE.md Typography | `var(--font-display)` and `var(--font-body)` only |
| Swiper — import only Navigation, Pagination, A11y modules | CLAUDE.md directive | No autoplay, no effect modules |
| GSAP `matchMedia()` for prefers-reduced-motion | CLAUDE.md | Phase 3 has no GSAP — this applies from Phase 7 onward |
| No scroll-jacking | REQUIREMENTS.md out-of-scope | Native anchor scroll is compliant; Lenis in Phase 7 is not scroll-jacking |
| Windows: use `node node_modules/vite/bin/vite.js` not `npx vite` | STATE.md Phase 1 decision | All npm scripts and plan commands |
| Vite config uses `rolldownOptions` (not `rollupOptions`) | STATE.md Phase 1 decision | Not relevant to Phase 3 CSS/HTML changes |
| Section HTML inlined into page shell (not JS-included) | STATE.md Phase 2 decision | Section files inline into index.html `<main>` |

---

## Sources

### Primary (HIGH confidence)

- `src/assets/css/tokens.css` — Complete verified token system used in this research
- `src/assets/css/product-card.css` — Hover glow pattern replicated for category cards (exact values from lines 27-32)
- `src/assets/js/header-scroll.js` — Confirms `.hc-main > section:first-child` selector for hero height detection
- `src/assets/js/main.js` — Confirms CSS import order and Swiper/GSAP not yet imported
- `package.json` — Confirms installed versions: Swiper 12.1.3, GSAP 3.14.2, Lenis 1.3.21, Vite 8.0.3
- `index.html` — Confirms current `<main>` placeholder and existing header/footer structure
- `03-CONTEXT.md` — All locked decisions D-01 through D-19
- `03-UI-SPEC.md` — Full visual contract including animation budget resolution

### Secondary (MEDIUM confidence)

- Swiper 12.x modular import pattern — npm documentation pattern for v12 modular imports; verified against installed version
- CSS `aspect-ratio` browser support — MDN Web Docs; all target browsers (Chrome, Safari 15+, Firefox, Edge) support it
- `100svh` unit — MDN Web Docs CSS Values Level 4; iOS 15.4+ fix for 100vh chrome inclusion bug

### Tertiary (LOW confidence)

- None — all findings verified against project files or widely-supported CSS specifications

---

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — all packages confirmed in package.json with exact versions
- Architecture: HIGH — patterns derived directly from existing project code (header-scroll.js, product-card.css, main.js)
- Pitfalls: HIGH for project-specific (header selector, Swiper CSS import); MEDIUM for browser-specific (svh unit — well-documented but not testable without device)

**Research date:** 2026-03-27
**Valid until:** 2026-05-27 (stable stack; Swiper and GSAP APIs are stable)
