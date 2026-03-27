---
phase: 02-global-components
plan: 01
subsystem: header
tags: [navigation, header, css, javascript, responsive, mobile-menu, accessibility]
dependency_graph:
  requires: [01-foundation]
  provides: [sticky-header, scroll-transition, mobile-menu, header-css, header-scroll-js, mobile-menu-js]
  affects: [index.html, collection.html, product.html, page.html, src/assets/js/main.js]
tech_stack:
  added: []
  patterns: [sticky-positioning, scroll-class-toggle, css-custom-properties, aria-state-management, css-keyframe-stagger]
key_files:
  created:
    - src/assets/css/header.css
    - src/sections/header.html
    - src/assets/js/header-scroll.js
    - src/assets/js/mobile-menu.js
  modified:
    - src/assets/js/main.js
    - index.html
    - collection.html
    - product.html
    - page.html
decisions:
  - "Mobile overlay uses CSS display:none->flex toggle (not visibility) because the stagger animation keyframes must re-fire on each open — opacity transition alone on display:none does not replay animations in all browsers"
  - "Scroll threshold derived from first hero section offsetHeight (falls back to 80px) so the transparent state persists across the full hero viewport on any page, regardless of hero height"
  - "About/Guides/Contact nav links all point to /page.html — dedicated pages deferred to Phase 6 per plan spec"
metrics:
  duration: 2min
  completed: 2026-03-27
  tasks_completed: 2
  files_created: 4
  files_modified: 5
---

# Phase 02 Plan 01: Sticky Header Component Summary

**One-liner:** Sticky header with transparent-to-solid 250ms scroll transition, gold CTA, hamburger morph-to-X, and full-screen mobile overlay with CSS stagger animation — injected into all 4 page shells via inline HTML and wired in main.js.

## What Was Built

A complete sticky header component delivering the primary navigation chrome for the Hair & Compounds site. The header establishes the luxury brand identity (Playfair Display wordmark, gold CTA) while providing persistent wayfinding across all four page shells.

### Components delivered

**`src/assets/css/header.css`** — 247 lines of component CSS covering:
- Transparent base state with smooth 250ms transition on scroll
- `.hc-site-header--scrolled` solid dark state with gold border and shadow
- Desktop nav links with hover (gold) and active (underline + cream) states
- Gold CTA button with hover state overriding base.css link color
- 44px WCAG touch-target hamburger with 3-line to X morph animation
- Full-screen mobile overlay with CSS keyframe stagger animation (`hcLinkFadeUp`)
- Responsive breakpoint at 767px hiding desktop nav and CTA

**`src/sections/header.html`** — Reference template with wordmark, nav (4 links), CTA, hamburger button (with `type="button"` and ARIA), mobile overlay (5 links with `--stagger-index` CSS custom properties)

**`src/assets/js/header-scroll.js`** — Passive scroll listener that toggles `.hc-site-header--scrolled`, calls `onScroll()` immediately for mid-page-refresh correctness, active nav link detection via pathname matching, CTA smart scroll (smooth scrolls to `#contact` on homepage, navigates normally elsewhere)

**`src/assets/js/mobile-menu.js`** — Hamburger click handler toggling `is-open` on both button and overlay, updates `aria-label`, `aria-expanded`, `aria-hidden`, body scroll lock for iOS Safari

**All 4 page shells** — Header HTML inlined, `<header class="hc-site-header" role="banner">` wrapper preserved

**`src/assets/js/main.js`** — Updated import chain: fonts → tokens → base → typography → header.css → header-scroll.js → mobile-menu.js

## Verification

Vite build: **15 modules transformed, 0 errors**
- `dist/assets/main-Bec6ILRE.css` — 9.67 kB (gzip: 2.50 kB)
- `dist/assets/main-B8R0SyUw.js` — 1.87 kB (gzip: 0.86 kB)
- All 4 HTML shells output to dist/

## Commits

| Task | Commit | Description |
|------|--------|-------------|
| Task 1 | cf0286f | feat(02-01): create header CSS with all visual states and responsive breakpoints |
| Task 2 | 9f60388 | feat(02-01): inject header into all shells, wire scroll and mobile menu JS |

## Deviations from Plan

None — plan executed exactly as written.

## Known Stubs

None — all header links point to real page shells. About/Guides/Contact all point to `/page.html` as documented in the plan (dedicated pages are a Phase 6 deliverable, intentional stub).

## Self-Check: PASSED

Files verified:
- `src/assets/css/header.css` — FOUND (247 lines, contains `.hc-site-header--scrolled`, `@keyframes hcLinkFadeUp`, `@media (max-width: 767px)`)
- `src/sections/header.html` — FOUND (contains `HAIR &amp; COMPOUNDS`, `hc-hamburger`, `hc-mobile-menu`, 5 `--stagger-index` attributes)
- `src/assets/js/header-scroll.js` — FOUND (contains `hc-site-header--scrolled`, `{ passive: true }`, `onScroll()` initial call, `hc-nav__link--active`, `aria-current`)
- `src/assets/js/mobile-menu.js` — FOUND (contains `is-open` toggle, `document.body.style.overflow`, `aria-expanded`)
- `src/assets/js/main.js` — FOUND (header.css after typography.css, header-scroll.js and mobile-menu.js imported)
- Commits cf0286f and 9f60388 — FOUND
