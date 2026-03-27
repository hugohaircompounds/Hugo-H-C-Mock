---
phase: 02-global-components
plan: 02
subsystem: footer, product-card
tags: [footer, product-card, responsive, svg-icons, accessibility, css, snippets]
dependency_graph:
  requires: [02-01]
  provides: [footer-component, footer-css, product-card-snippet, product-card-css, placeholder-image]
  affects: [index.html, collection.html, product.html, page.html, src/assets/js/main.js]
tech_stack:
  added: []
  patterns: [css-grid-responsive, inline-svg-social-icons, css-aspect-ratio, reusable-snippet-pattern, css-custom-properties]
key_files:
  created:
    - src/assets/css/footer.css
    - src/sections/footer.html
    - src/assets/css/product-card.css
    - src/snippets/product-card.html
    - src/assets/images/placeholder-product.svg
  modified:
    - src/assets/js/main.js
    - index.html
    - collection.html
    - product.html
    - page.html
decisions:
  - "Footer HTML inlined into each page shell (not included via JS) to maintain zero-JS-dependency for content and align with Shopify Liquid section pattern"
  - "Instagram SVG uses stroke (not fill) icons for the ring and lens circle to match the visual convention of the Instagram brand mark"
  - "YouTube play triangle uses fill=var(--color-bg-primary) for legibility against the filled red/dark background shape"
  - "Product card swatch color values are hardcoded hex in style= attributes (not CSS classes) because swatches are data-driven in production — the snippet is a reference template only"
metrics:
  duration: 3min
  completed: 2026-03-27
  tasks_completed: 2
  tasks_total: 3
  checkpoint_status: awaiting-human-verify
  files_created: 5
  files_modified: 5
---

# Phase 02 Plan 02: Footer Component + Product Card Snippet Summary

**One-liner:** Footer with 4-column responsive CSS grid, inline SVG social icons (Instagram/Facebook/TikTok/YouTube) with gold hover, and reusable product card snippet with 3:4 aspect ratio image, hover lift, and color swatches — injected into all 4 page shells, all Phase 2 CSS wired in main.js.

## What Was Built

### Task 1: Footer component

**`src/assets/css/footer.css`** — 9 rule sections covering:
- `.hc-site-footer`: gold top accent border (`border-top: 1px solid var(--color-accent-muted)`) and elevated background
- `.hc-footer__grid`: 4-column CSS grid (`grid-template-columns: repeat(4, 1fr)`)
- `.hc-footer__heading`: uppercase letter-spaced column titles (`letter-spacing: 0.08em`)
- `.hc-footer__link` + `:hover`: cream text default, white on hover — semantic tokens only
- `.hc-footer__social-link` + `:hover`: secondary text default, gold accent on hover
- `.hc-footer__social-link svg`: `fill: currentColor` inherits CSS color for hover transitions
- Responsive: 2-col at ≤1199px, 1-col centered at ≤767px

**`src/sections/footer.html`** — 4-column footer with:
- Column 1: Brand wordmark (Playfair), tagline, copyright
- Column 2: Quick Links (Home, Collections, About, Guides)
- Column 3: Customer Care (Contact, Get a Quote, Wholesale Inquiry, Shipping & Returns)
- Column 4: Connect — 4 inline SVG social icons (Instagram, Facebook, TikTok, YouTube) each with `aria-label` and `aria-hidden="true"` on SVGs; email address

**All 4 page shells** — Footer HTML inlined, placeholder comment replaced.

### Task 2: Product card snippet + remaining CSS wiring

**`src/assets/css/product-card.css`** — 7 rule sections:
- `.hc-product-card`: `display: block` wrapper, `border-radius: var(--radius-md)`, smooth transition
- `.hc-product-card:hover`: `translateY(-4px)` lift, `box-shadow: 0 8px 32px rgba(200, 148, 58, 0.18)` gold glow, `color: inherit` prevents base.css link hover override
- `.hc-product-card__image-wrap`: `aspect-ratio: 3 / 4` enforced
- `.hc-product-card__image`: `object-fit: cover` for fill
- `.hc-product-card__swatch`: 12x12px circles with `border-radius: var(--radius-full)`
- `.hc-product-card__overflow`: muted color for "+N" indicator

**`src/snippets/product-card.html`** — Self-contained reference template:
- `<a>` wrapper linking to `/product.html`
- Placeholder SVG image with `loading="lazy"`
- "Silky Straight Extensions" / "From $85.00"
- 5 swatch spans + 1 overflow span ("+3")

**`src/assets/images/placeholder-product.svg`** — 300×400 dark rectangle with gold "Product Image" text

**`src/assets/js/main.js`** — Import chain updated:
`fonts → tokens → base → typography → header → footer → product-card → JS modules`

## Verification

**Vite build (after Task 1):** 0 errors, CSS 9.67 kB
**Vite build (after Task 2):** 0 errors, CSS 12.92 kB (gzip: 3.03 kB) — delta confirms both component CSS files bundled

## Commits

| Task | Commit | Description |
|------|--------|-------------|
| Task 1 | 67492b7 | feat(02-02): create footer CSS, footer HTML with inline SVG social icons, inject into all shells |
| Task 2 | c92e7bf | feat(02-02): create product card CSS/snippet, placeholder image, wire remaining CSS imports in main.js |

## Checkpoint Status

**Task 3 (Visual Verification):** AWAITING HUMAN VERIFY

The plan has a `checkpoint:human-verify` gate at Task 3. The automated build passes. Visual verification at 3 breakpoints (375px, 768px, 1440px) is required before this plan can be marked complete.

**To verify:** Run `node node_modules/vite/bin/vite.js` from the project root and open http://localhost:5173.

**Verification checklist:**
- [ ] NAV-01: Header scroll transition (transparent → solid dark with gold border)
- [ ] NAV-02: Responsive layout at 375px, 768px, 1440px — no horizontal scrollbar
- [ ] NAV-03: Footer has gold top accent, 4 columns, social icons turn gold on hover
- [ ] NAV-04: "Get a Quote" CTA visible while scrolling
- [ ] Mobile menu opens/closes with stagger animation

## Deviations from Plan

None — plan executed exactly as written.

## Known Stubs

- `src/snippets/product-card.html`: Swatch background colors are hardcoded hex values in `style=` attributes. This is intentional — swatches are product-data-driven in production. The snippet is a reference template; Phase 3/4 pages will replace these with real product color values. Not a functional blocker.
- `src/sections/footer.html` and all page shell footers: Social media links point to real platform URLs with `haircompounds` handle (not verified as live accounts). This is a content concern, not a structural stub.

## Self-Check: PASSED

Files verified:
- `src/assets/css/footer.css` — FOUND
- `src/sections/footer.html` — FOUND (contains "QUICK LINKS", "CUSTOMER CARE", "CONNECT", 4 SVG icons)
- `src/assets/css/product-card.css` — FOUND
- `src/snippets/product-card.html` — FOUND (contains "hc-product-card__swatch", "+3")
- `src/assets/images/placeholder-product.svg` — FOUND (300x400)
- `index.html` — contains `hc-footer__grid`
- `collection.html` — contains `hc-footer__grid`
- `product.html` — contains `hc-footer__grid`
- `page.html` — contains `hc-footer__grid`
- Commits 67492b7 and c92e7bf — FOUND
