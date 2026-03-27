# Phase 2: Global Components - Research

**Researched:** 2026-03-27
**Domain:** Vanilla HTML/CSS/JS — sticky header, footer, mobile menu, product card
**Confidence:** HIGH

---

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

- **D-01:** Wordmark-only logo — "HAIR & COMPOUNDS" in Playfair Display serif, no image asset. Links to homepage on click.
- **D-02:** Nav links: Collections, About, Guides, Contact — simple direct links, no dropdowns or mega-menus.
- **D-03:** Transparent → solid dark on scroll — starts fully transparent over hero, transitions to solid `--color-bg-primary` when user scrolls past hero area. Uses `--transition-normal` (250ms).
- **D-04:** Solid state has a 1px gold accent line on the bottom edge (`--color-accent-muted`) plus a subtle drop shadow for depth separation.
- **D-05:** Active page link indicated by gold underline accent (`--color-accent`).
- **D-06:** Nav link hover: text shifts to `--color-accent` with `--transition-fast` (150ms).
- **D-07:** Spacing only between wordmark and nav links — no visual dividers.
- **D-08:** Generous vertical padding (`--space-5` / 20px top and bottom) for luxury feel.
- **D-09:** Full-screen overlay menu triggered by hamburger icon. Dark background, centered large links.
- **D-10:** Hamburger → X icon animated morph on open/close.
- **D-11:** Menu animation: overlay fades in (250ms), then links stagger fade-up (100ms intervals, starting at t+100ms).
- **D-12:** Desktop nav switches to hamburger menu at 768px breakpoint.
- **D-13:** CTA positioned in the header nav bar, right-aligned — always visible since nav is sticky.
- **D-14:** Gold filled button style — solid `--color-accent` background with dark text. Hover shifts to `--color-accent-hover`.
- **D-15:** On homepage: smooth-scrolls to `#contact` section. On other pages: navigates to contact page.
- **D-16:** 4-column grid layout: Brand/tagline | Quick Links | Customer Care | Social & Contact.
- **D-17:** Social media icons: Instagram, Facebook, TikTok, YouTube.
- **D-18:** No newsletter/email signup.
- **D-19:** Gold accent line at top of footer.
- **D-20:** Each card displays: product image, product name, price range, color swatches.
- **D-21:** Image aspect ratio: 3:4 portrait — `aspect-ratio: 3/4`.
- **D-22:** Card background: `--color-bg-elevated` (#2a2925).
- **D-23:** Hover effect: `translateY(-4px)` with soft gold border/shadow glow.
- **D-24:** Color swatches: 12px circles, max 5 visible with "+N" overflow indicator.
- **D-25:** Entire card is clickable — `<a>` wrapper links to product detail page.

### Claude's Discretion

- Exact shadow values for header solid state and card hover glow
- Hamburger icon line spacing and animation easing
- Footer column content details (which links under "Quick Links" vs "Customer Care")
- Card border-radius and internal padding values
- Mobile menu link font size and spacing
- CTA button border-radius and padding

### Deferred Ideas (OUT OF SCOPE)

None — discussion stayed within phase scope

</user_constraints>

---

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| NAV-01 | User sees a sticky navigation bar that is transparent over the hero and transitions to solid dark on scroll | scroll-state class toggle pattern via `window.scrollY`, CSS transition on `.hc-site-header--scrolled` |
| NAV-02 | Site is fully responsive across mobile (375px), tablet (768px), and desktop (1440px) breakpoints | CSS Grid for footer, flexbox for nav, media queries at 768px and 1200px, no horizontal overflow |
| NAV-03 | User sees a footer with navigation links to all major sections, social icons, and dark & gold styling | 4-col → 2-col → 1-col grid, inline SVG social icons, tokens throughout |
| NAV-04 | User sees a persistent "Get a Quote" CTA button that remains visible while browsing | CTA lives inside sticky header — always visible; smooth-scroll on homepage, href on other pages |

</phase_requirements>

---

## Summary

Phase 2 builds the global chrome that frames every page: a sticky header with transparent-to-solid scroll transition, a responsive footer, a full-screen mobile overlay menu, and a reusable product card snippet. All work is pure vanilla HTML/CSS/JS using the design token system established in Phase 1. No new libraries are needed — GSAP is installed but not used in this phase (animations are reserved for Phase 7). The only JavaScript patterns needed are: scroll detection with `window.scrollY`, DOM class toggling, CSS transition for smooth states, and vanilla staggered animation for the mobile menu overlay.

The UI-SPEC (approved 2026-03-27) is the definitive visual contract for this phase. All measurements, colors, typographic roles, interaction states, breakpoints, and copy are already specified. Research confirms all specified patterns are standard, well-supported, and require no third-party libraries beyond what is already installed.

The product card snippet is a self-contained HTML fragment that will be consumed verbatim (copy-paste or include) by Phase 3 (homepage) and Phase 4 (collection). It must be authored as a standalone file in `src/snippets/product-card.html` with a static placeholder image for now.

**Primary recommendation:** Follow the UI-SPEC exactly. The planning task is task decomposition and sequencing, not design decisions — all design decisions are locked.

---

## Standard Stack

### Core (already installed — Phase 1)

| Library | Version | Purpose | Why |
|---------|---------|---------|-----|
| Vite | 8.0.3 | Dev server, HMR, production build | Already installed and confirmed working |
| Vanilla CSS + custom properties | CSS3 / native | Component styles, all token references | tokens.css provides complete design token system |
| Vanilla JS (ESM) | native | Scroll detection, mobile menu, class toggling | No framework overhead; the interactions are simple |

### Not needed in Phase 2

| Library | Installed | Used in Phase 2 | When it enters |
|---------|-----------|-----------------|----------------|
| GSAP 3.14.2 | Yes | No — CSS transitions handle all Phase 2 animations | Phase 7 (scroll-triggered animations) |
| Lenis 1.3.21 | Yes | No | Phase 7 |
| Swiper 12.1.3 | Yes | No — no carousels in Phase 2 | Phase 5 (PDP gallery) |

**Key insight:** Every Phase 2 animation (header fade, hamburger morph, overlay stagger) is achievable with CSS transitions and `setTimeout`/inline JS delays. Pulling in GSAP for 250ms transitions would be premature and contradicts the performance constraint.

---

## Architecture Patterns

### Established File Structure (Phase 1 output — confirmed)

```
src/
├── assets/
│   ├── css/
│   │   ├── tokens.css          (complete design token system — DO NOT MODIFY)
│   │   ├── base.css            (CSS reset + body defaults)
│   │   ├── typography.css      (font utility classes)
│   │   ├── header.css          (NEW — Phase 2)
│   │   ├── footer.css          (NEW — Phase 2)
│   │   └── product-card.css    (NEW — Phase 2)
│   └── js/
│       ├── main.js             (Vite entry point — import new CSS and JS here)
│       ├── header-scroll.js    (NEW — Phase 2)
│       └── mobile-menu.js      (NEW — Phase 2)
├── sections/
│   ├── header.html             (NEW — Phase 2)
│   └── footer.html             (NEW — Phase 2)
└── snippets/
    └── product-card.html       (NEW — Phase 2)
```

HTML shells (`index.html`, `collection.html`, `product.html`, `page.html`) already have `<header class="hc-site-header">` and `<footer class="hc-site-footer">` zones. Phase 2 fills them by including the section HTML inside those zones.

### Pattern 1: Scroll-State Class Toggle (NAV-01)

**What:** JavaScript listens to `scroll` event; adds/removes `.hc-site-header--scrolled` on `<header>`. CSS transitions handle the visual change. Scroll threshold is based on the hero section height.

**When to use:** Any time a UI element needs a different visual state based on scroll position, without complex scrubbing or parallax (which would warrant GSAP ScrollTrigger).

```javascript
// Source: MDN Web Docs — Window: scroll event + Element.classList
// src/assets/js/header-scroll.js

const header = document.querySelector('.hc-site-header');
const hero   = document.querySelector('.hc-main > section:first-child');

function onScroll() {
  const threshold = hero ? hero.offsetHeight : 80;
  header.classList.toggle('hc-site-header--scrolled', window.scrollY > threshold);
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll(); // set correct initial state on page load (e.g. refreshing mid-page)
```

**CSS side:**
```css
/* src/assets/css/header.css */
.hc-site-header {
  position: sticky;
  top: 0;
  z-index: var(--z-nav);
  background-color: transparent;
  transition:
    background-color var(--transition-normal),
    border-color var(--transition-normal),
    box-shadow var(--transition-normal);
  border-bottom: 1px solid transparent;
}

.hc-site-header--scrolled {
  background-color: var(--color-bg-elevated);
  border-bottom-color: var(--color-accent-muted);
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.4);
}
```

**Critical:** `{ passive: true }` on the scroll listener prevents the browser from blocking scroll on the main thread. Omitting it causes a browser warning and can degrade scroll performance.

### Pattern 2: Sticky Header with `position: sticky`

**What:** CSS `position: sticky; top: 0` keeps the header at the top of the viewport once the user scrolls past it. No JavaScript required for stickiness itself.

**Why not `position: fixed`:** Fixed positioning removes the element from document flow, causing a content jump equal to the header height. Sticky stays in flow and only pins when the scroll threshold is crossed — zero layout shift.

**Caveat:** Parent elements must not have `overflow: hidden` or `overflow: auto` — these break sticky positioning silently. The `<body>` and `<html>` elements in base.css are clean (no overflow set).

### Pattern 3: Mobile Menu — Full-Screen Overlay

**What:** A `<div>` with `position: fixed; inset: 0; z-index: var(--z-modal)` overlays the entire viewport. Hamburger button toggles an `.is-open` class on both the button (triggers morph) and the overlay (triggers fade-in + stagger).

```javascript
// Source: standard DOM pattern — src/assets/js/mobile-menu.js
const btn     = document.querySelector('.hc-hamburger');
const overlay = document.querySelector('.hc-mobile-menu');
const links   = overlay.querySelectorAll('.hc-mobile-menu__link');

btn.addEventListener('click', () => {
  const isOpen = overlay.classList.toggle('is-open');
  btn.classList.toggle('is-open', isOpen);
  btn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  btn.setAttribute('aria-expanded', String(isOpen));
  // Prevent body scroll while overlay is open
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Stagger: links start at opacity 0 / translateY 16px; CSS does the animation
// when .is-open is set on the overlay. Each link has --stagger-index set inline.
```

**CSS stagger via `--stagger-index`:**
```css
/* Each .hc-mobile-menu__link gets style="--stagger-index: N" in HTML */
.hc-mobile-menu.is-open .hc-mobile-menu__link {
  animation: linkFadeUp 300ms ease both;
  animation-delay: calc(100ms + var(--stagger-index, 0) * 100ms);
}

@keyframes linkFadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

**Why CSS custom property stagger instead of JS `setTimeout`:** CSS handles timing declaratively; JS is just toggling a class. This is simpler, easier to test, and avoids timer cleanup logic.

### Pattern 4: Hamburger → X Morph

CSS transform on the three `<span>` child elements of the button. No JavaScript geometry calculation.

```css
/* src/assets/css/header.css */
.hc-hamburger__line { display: block; width: 20px; height: 2px; background: var(--color-text-primary); transition: transform var(--transition-normal), opacity var(--transition-normal); }
.hc-hamburger__line + .hc-hamburger__line { margin-top: 8px; }

.hc-hamburger.is-open .hc-hamburger__line:nth-child(1) { transform: translateY(10px) rotate(45deg); }
.hc-hamburger.is-open .hc-hamburger__line:nth-child(2) { opacity: 0; }
.hc-hamburger.is-open .hc-hamburger__line:nth-child(3) { transform: translateY(-10px) rotate(-45deg); }
```

**Math:** Line height 2px + gap 8px = 10px center-to-center. Top line shifts down 10px before rotating; bottom line shifts up 10px. This makes the X cross at the center of the button area.

### Pattern 5: CSS Grid Footer — 4 → 2 → 1 Column

```css
/* src/assets/css/footer.css */
.hc-footer__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-8);
}

@media (max-width: 1199px) {
  .hc-footer__grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 767px) {
  .hc-footer__grid { grid-template-columns: 1fr; }
}
```

### Pattern 6: Product Card as Self-Contained Snippet

The card is a `<a>` element wrapping the entire card, making the full card clickable (D-25). `display: block` on the `<a>` is required because `<a>` is inline by default.

```html
<!-- src/snippets/product-card.html — parameterized via template variables in later phases -->
<a class="hc-product-card" href="/product.html">
  <div class="hc-product-card__image-wrap">
    <img class="hc-product-card__image"
         src="/src/assets/images/placeholder-product.jpg"
         alt="Product Name">
  </div>
  <div class="hc-product-card__content">
    <p class="hc-product-card__name">Product Name</p>
    <p class="hc-product-card__price">From $85.00</p>
    <div class="hc-product-card__swatches">
      <span class="hc-product-card__swatch" style="background-color: #3b1f0e;"></span>
      <!-- ... max 5 ... -->
      <span class="hc-product-card__overflow">+3</span>
    </div>
  </div>
</a>
```

**Key CSS:**
```css
.hc-product-card {
  display: block;           /* <a> is inline by default */
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: transform var(--transition-normal), box-shadow var(--transition-normal), border-color var(--transition-normal);
}

.hc-product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 32px rgba(200, 148, 58, 0.18);
  border-color: var(--color-accent-muted);
}

.hc-product-card__image-wrap {
  aspect-ratio: 3 / 4;
  overflow: hidden;
}

.hc-product-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

### Pattern 7: CTA Smart Navigation (D-15)

The CTA must smooth-scroll on the homepage and navigate on other pages. Detect by checking `window.location.pathname`.

```javascript
// Inline in header.html or in header-scroll.js
const cta = document.querySelector('.hc-cta-btn');
if (cta) {
  cta.addEventListener('click', (e) => {
    const isHome = window.location.pathname === '/' || window.location.pathname.endsWith('index.html');
    if (isHome) {
      e.preventDefault();
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    }
    // else: let default <a href="/contact"> navigate
  });
}
```

### Pattern 8: Inline SVG Social Icons

Social icons (Instagram, Facebook, TikTok, YouTube) are inline SVG — not icon fonts, not `<img>` tags. Inline SVG allows CSS `color` / `fill: currentColor` control, hover transitions, and is accessible via `aria-label` on the wrapping `<a>`.

```html
<a href="https://instagram.com/haircompounds" aria-label="Instagram" class="hc-footer__social-link">
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <!-- Instagram path data -->
  </svg>
</a>
```

```css
.hc-footer__social-link { color: var(--color-text-secondary); transition: color var(--transition-fast); }
.hc-footer__social-link:hover { color: var(--color-accent); }
.hc-footer__social-link svg { fill: currentColor; }
```

`aria-hidden="true"` on the SVG suppresses it from screen readers since the `<a>` already has an `aria-label`.

### Anti-Patterns to Avoid

- **Setting `overflow: hidden` on a sticky parent:** Silently breaks `position: sticky`. Never add `overflow: hidden` to `<body>`, `<html>`, or any ancestor of `.hc-site-header` in the normal document flow.
- **Using `position: fixed` for the header:** Causes layout shift (content overlaps header). Use `position: sticky`.
- **Adding scroll listener without `{ passive: true }`:** Browser warning; potential scroll jank on mobile.
- **Forgetting `document.body.style.overflow = 'hidden'` when overlay opens:** Page scrolls under the fixed overlay on iOS Safari.
- **Using `color` property on `<svg>` with `fill` hardcoded:** Must use `fill: currentColor` on SVG paths to inherit CSS `color` for hover states to work.
- **Importing new CSS files in HTML rather than in `main.js`:** This project's pattern is to import all CSS via `main.js` (Vite bundles it). New CSS files (`header.css`, `footer.css`, `product-card.css`) must be imported in `main.js`, not via `<link>` tags.
- **Not importing JS modules in `main.js`:** Same applies to `header-scroll.js` and `mobile-menu.js`.
- **Using `<button type="submit">` for hamburger:** Must be `type="button"` to prevent any accidental form submission if ever wrapped.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Scroll-triggered class change | Custom rAF scroll watcher | `window.addEventListener('scroll', fn, { passive: true })` | Native scroll event is sufficient for binary state toggle; rAF is only needed for frame-perfect animation |
| Staggered link animation | JS setTimeout chain | CSS `animation-delay` with `--stagger-index` custom property | Declarative, no timer cleanup, testable with static class |
| Hamburger → X morph | SVG path morphing | CSS `transform` on `<span>` elements | SVG morphing requires GSAP MorphSVG plugin; pure CSS transform is simpler and sufficient |
| Icon system | Font Awesome or icon font | Inline SVG | Icon fonts block rendering; inline SVG is accessible and CSS-controllable |
| Sticky header | JS `position: fixed` + scroll offset | `position: sticky; top: 0` | CSS sticky is layout-aware; JS fixed causes content jump |
| Color swatch overflow logic | Complex React-style slot render | Max 5 static `<span>` elements + one overflow span | Phase 2 uses static placeholder data; no dynamic rendering needed |

**Key insight:** Every interaction in this phase is achievable with CSS transitions + vanilla DOM manipulation. Reaching for GSAP, React, or utility libraries would add complexity without benefit. The premium feel comes from careful CSS values (timing, easing, token colors), not from framework choice.

---

## Common Pitfalls

### Pitfall 1: Sticky Header Broken by Ancestor Overflow

**What goes wrong:** Header appears to scroll off the page instead of sticking.
**Why it happens:** Any ancestor element with `overflow: hidden`, `overflow: auto`, or `overflow: scroll` creates a new scroll container, making `position: sticky` stick relative to that container (which is usually invisible).
**How to avoid:** Never add overflow to `<body>`, `<html>`, or `.hc-main`. When temporarily hiding body scroll during mobile menu open, use `overflow: hidden` on `body` only — this is intentional and managed by the JS toggle.
**Warning signs:** Sticky works in isolation but breaks when other CSS is added.

### Pitfall 2: Initial Scroll State Not Set

**What goes wrong:** User refreshes the page at a scrolled position; header appears transparent despite being scrolled.
**Why it happens:** Scroll listener only fires on subsequent scrolls, not on page load.
**How to avoid:** Call `onScroll()` once immediately after attaching the listener (Pattern 1 code above already does this).

### Pitfall 3: iOS Safari Body Scroll Under Fixed Overlay

**What goes wrong:** Mobile menu overlay is open but user can still scroll the background page (visible through the overlay gaps).
**Why it happens:** iOS Safari treats `position: fixed` differently — body scroll is not stopped by the fixed element.
**How to avoid:** Toggle `document.body.style.overflow = 'hidden'` when overlay opens; restore on close. Must be reversed on overlay close or the page will remain unscrollable.

### Pitfall 4: CTA Smart Nav Breaks on Direct File Open

**What goes wrong:** On localhost with `file://` protocol, `window.location.pathname` returns the full filesystem path, not `/`.
**Why it happens:** Dev server (Vite) serves on `localhost`, so this is a non-issue during development. But if someone opens the HTML file directly from Explorer, the detection breaks.
**How to avoid:** Use the pathname `endsWith('index.html')` fallback (already in Pattern 7 above). This covers both `/` and `/index.html`.

### Pitfall 5: Hamburger Morph Math Wrong

**What goes wrong:** Top and bottom lines don't form a clean X — they cross above or below center.
**Why it happens:** The `translateY` offset must exactly equal the distance from the center line to the top/bottom line. With 2px lines and 8px gap: center to top = 2/2 + 8 = 9px? No — the measurement is center-to-center, which is line-height/2 + gap + line-height/2 = 1 + 8 + 1 = 10px.
**How to avoid:** Use `translateY(10px)` for top line down, `translateY(-10px)` for bottom line up (Pattern 4 above).

### Pitfall 6: `aspect-ratio` Image Distortion

**What goes wrong:** Product card image is stretched or letter-boxed instead of cropped to 3:4.
**Why it happens:** `aspect-ratio` on the wrapper sets the box size but the `<img>` fills it with default `object-fit: fill` (stretches).
**How to avoid:** Always pair `aspect-ratio` wrapper with `object-fit: cover` on the `<img>`. Pattern 6 above shows the correct implementation.

### Pitfall 7: `<a>` Card with Block Children Keyboard Focus

**What goes wrong:** Nested interactive elements inside the card `<a>` (e.g. swatch links) create nested focusable elements, which is invalid HTML.
**Why it happens:** Spec prohibits interactive content (`<a>`, `<button>`) inside `<a>`.
**How to avoid:** Swatches in Phase 2 are non-interactive `<span>` elements — no nested `<a>` or `<button>`. This is correct per D-24 and D-25.

### Pitfall 8: CSS Import Order in `main.js`

**What goes wrong:** Component CSS overrides tokens because it loads before `tokens.css`, causing custom property cascades to fail.
**Why it happens:** CSS custom properties are resolved at reference time; if `header.css` loads before `tokens.css`, `var(--color-accent)` resolves to an empty string.
**How to avoid:** Import order in `main.js` must be: tokens → base → typography → components. New imports go at the end.

---

## Code Examples

Verified patterns from spec and token system:

### Complete `main.js` after Phase 2 additions

```javascript
// src/assets/js/main.js
import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource-variable/dm-sans/wght.css';

// CSS — order is load order, tokens must come first
import '../css/tokens.css';
import '../css/base.css';
import '../css/typography.css';
import '../css/header.css';
import '../css/footer.css';
import '../css/product-card.css';

// JS modules
import './header-scroll.js';
import './mobile-menu.js';
```

### Nav link active state

Detect active page by comparing `window.location.pathname` to link href. Applied in `header-scroll.js` or inline in header HTML.

```javascript
document.querySelectorAll('.hc-nav__link').forEach(link => {
  if (link.getAttribute('href') === window.location.pathname ||
      window.location.pathname.endsWith(link.getAttribute('href').replace('/', ''))) {
    link.classList.add('hc-nav__link--active');
    link.setAttribute('aria-current', 'page');
  }
});
```

### Placeholder image requirement

Phase 2 needs a placeholder product image for the card snippet demo. Path: `src/assets/images/placeholder-product.jpg`. The `src/assets/images/` directory does not exist yet — it must be created in Wave 0. A simple 300×400 dark placeholder (matching the gold aesthetic) is sufficient. Can be created by copying any image or using a CSS-only placeholder div as fallback.

---

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `position: fixed` + JS scroll offset | `position: sticky; top: 0` | CSS3 / 2017+ all browsers | Zero layout shift, no JS needed for stickiness |
| JS `setTimeout` stagger chains | CSS `animation-delay` + custom property | ~2020 | Declarative, no cleanup, better separation |
| Icon fonts (Font Awesome) | Inline SVG | ~2018 | No render blocking, accessible, CSS-controllable |
| `overflow: hidden` on body for modal | Modern approach still uses this | — | Still correct; no native API replaces it on iOS |

**Deprecated/outdated:**
- `position: fixed` headers: Still works but causes layout shift — avoid.
- `classList.add/remove` manual toggle: Use `classList.toggle(class, condition)` — cleaner one-liner.
- SVG `<use>` sprite technique: Still valid but inline SVG is simpler when icons are few.

---

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Vite dev server | Yes | v22.19.0 | — |
| npm | Package install | Yes | 10.9.3 | — |
| Vite | Build + dev server | Yes | 8.0.3 | — |
| GSAP | Phase 7 (not Phase 2) | Yes (installed) | 3.14.2 | Not needed in Phase 2 |
| Lenis | Phase 7 (not Phase 2) | Yes (installed) | 1.3.21 | Not needed in Phase 2 |
| Swiper | Phase 5 (not Phase 2) | Yes (installed) | 12.1.3 | Not needed in Phase 2 |
| Placeholder image | Product card demo | Missing | — | Must create `src/assets/images/` directory and add placeholder-product.jpg |

**Missing dependencies with no fallback:**
- `src/assets/images/placeholder-product.jpg` — required by product card snippet for visual demo. Must be created in Wave 0.

**Missing dependencies with fallback:**
- None.

**Note:** `src/sections/` and `src/snippets/` directories exist in the filesystem but are empty — verified. All new HTML components must be created as new files in these directories.

---

## Validation Architecture

### Test Framework

| Property | Value |
|----------|-------|
| Framework | None installed — this is a static HTML/CSS/JS project |
| Config file | none |
| Quick run command | `node node_modules/vite/bin/vite.js build` (build smoke test) |
| Full suite command | Manual visual verification in browser at 375px / 768px / 1440px |

### Phase Requirements → Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| NAV-01 | Header transparent at top, solid after scroll | manual-only | `node node_modules/vite/bin/vite.js build` (build passes) | N/A — manual |
| NAV-02 | Responsive at 375px / 768px / 1440px, no overflow | manual-only | Build passes; visual check in browser | N/A — manual |
| NAV-03 | Footer visible with links, social icons, gold styling | manual-only | Build passes; visual check | N/A — manual |
| NAV-04 | "Get a Quote" CTA visible while scrolling | manual-only | Follows from NAV-01 sticky implementation | N/A — manual |

**Justification for manual-only:** There is no JS test framework installed (no Jest, Vitest, Playwright, or Cypress). Phase 2 deliverables are visual UI components — correct rendering, animation timing, and hover states cannot be verified by a build command alone. The success criteria in the roadmap (375px / 768px / 1440px responsive check, scroll transition, footer visibility) are browser-visual tests by nature.

### Sampling Rate

- **Per task commit:** `node node_modules/vite/bin/vite.js build` — confirms Vite can bundle all imports without error
- **Per wave merge:** Build passes + open in browser, check at all 3 breakpoints
- **Phase gate:** All 4 NAV requirements visually verified before `/gsd:verify-work`

### Wave 0 Gaps

- [ ] `src/assets/images/placeholder-product.jpg` — required by product card snippet; create before implementing the card
- [ ] `src/sections/` — directory exists but empty; header.html and footer.html go here
- [ ] `src/snippets/` — directory exists but empty; product-card.html goes here

No test framework install needed — static project uses build-smoke + manual browser verification.

---

## Project Constraints (from CLAUDE.md)

| Directive | Applies to Phase 2 |
|-----------|-------------------|
| Tech stack: HTML, CSS, JS only — no frameworks | All Phase 2 components must be vanilla; no React, Vue, jQuery |
| `hc-` namespace prefix on all CSS classes | Every new class must start with `hc-` |
| Vite build command: `node node_modules/vite/bin/vite.js build` (not npx) | Use this exact command in all plan verification steps |
| `rolldownOptions` in vite.config.js (not `rollupOptions`) | Already set in Phase 1 — do not change |
| Font preload `crossorigin` attribute: bare, no value | Already in all HTML shells — do not modify |
| GSAP free for commercial use (Webflow 2024 acquisition) | No licensing concern for Phase 7 |
| Smooth scroll animations, not over-the-top 3D | Phase 2 interactions are subtle transitions — correct |
| Dark backgrounds with gold/champagne accents | Enforced by token system — all Phase 2 CSS must reference tokens |
| `gsap.matchMedia()` for `prefers-reduced-motion` | Not applicable in Phase 2 — GSAP not used yet |
| Two-tier token system: `--primitive-*` → semantic `--color-*` | Never reference `--primitive-*` directly in component CSS |
| Windows path with spaces: use `node node_modules/vite/bin/vite.js` | Applies to all build/dev commands |

---

## Open Questions

1. **Placeholder image for product card**
   - What we know: `src/assets/images/` directory does not exist; Phase 2 needs `placeholder-product.jpg`
   - What's unclear: Whether to create a minimal 300×400 dark JPEG, use a CSS-only placeholder div, or use a free stock photo
   - Recommendation: Create the `src/assets/images/` directory and add a simple 300×400 dark placeholder. A CSS-only fallback (no `<img>`) breaks the card layout since the 3:4 aspect-ratio wrapper relies on an image. Use any freely available placeholder or a simple generated solid-color JPEG.

2. **Active nav link detection across pages**
   - What we know: `window.location.pathname` varies between `/, /index.html, /collection.html` etc.
   - What's unclear: Exact pathname values in Vite dev vs production build vs direct file open
   - Recommendation: Use the pattern in the Code Examples section above — compare both exact pathname and the `endsWith` fallback. This covers all three serving scenarios.

3. **Header height for hero threshold**
   - What we know: Hero section is the first `<section>` inside `<main>` — Phase 2 has a placeholder demo section, not a real hero
   - What's unclear: When Phase 3 adds the real hero, will the threshold detection still work?
   - Recommendation: Use `hero.offsetHeight` dynamically (not a hardcoded pixel value). The scroll JS should query `.hc-main > section:first-child` — as long as Phase 3 puts the hero as the first section in `<main>`, this will work without modification.

---

## Sources

### Primary (HIGH confidence)
- `tokens.css` (confirmed read 2026-03-27) — complete token values used throughout
- `02-UI-SPEC.md` (confirmed read 2026-03-27) — all measurements, colors, copy, interactions locked
- `02-CONTEXT.md` (confirmed read 2026-03-27) — all 25 decisions locked
- `package.json` (confirmed read 2026-03-27) — all library versions verified from installed packages
- `vite.config.js` (confirmed read 2026-03-27) — rolldownOptions pattern confirmed
- MDN Web Docs — `position: sticky`, `classList.toggle`, `scroll` event, `aspect-ratio`, `object-fit` — all are stable CSS3/Web API features with full cross-browser support
- WCAG 2.5.5 AA — 44px minimum touch target (hamburger button)
- WCAG 4.1.2 Name, Role, Value — `aria-label` on icon-only interactive elements

### Secondary (MEDIUM confidence)
- CSS stagger animation via `animation-delay` + CSS custom property — widely used pattern across production sites; no single authoritative source but multiple verified implementations

### Tertiary (LOW confidence)
- None — all findings in this research are based on the project's own locked spec, installed packages, and stable browser APIs.

---

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — all libraries verified from installed `package.json`
- Architecture: HIGH — patterns derived directly from Phase 1 output files and locked UI-SPEC
- Pitfalls: HIGH — all pitfalls are either verified from the codebase structure (import order, sticky parent overflow) or well-documented browser behaviors (iOS scroll, passive listener)

**Research date:** 2026-03-27
**Valid until:** 2026-04-27 (stable — no fast-moving dependencies; all libraries already installed)
