---
phase: 01-foundation
plan: 01
subsystem: infra
tags: [vite, gsap, lenis, swiper, fontsource, npm, shopify]

# Dependency graph
requires: []
provides:
  - Vite 8.0.3 dev server and build pipeline configured for 4-page HTML project
  - npm project manifest with all animation, scroll, carousel, and typography dependencies
  - Shopify-mirrored src/ directory structure (layout/, sections/, snippets/, templates/, assets/, config/)
  - 4 placeholder HTML entry points at project root (index, collection, product, page)
  - Vite rolldownOptions multi-page config verified with successful dist/ build
affects: [02-foundation, 03-homepage, 04-collection, 05-product, 06-content, 07-polish]

# Tech tracking
tech-stack:
  added:
    - vite@8.0.3 (devDependency — build toolchain with Rolldown bundler)
    - gsap@3.14.2 (scroll-triggered animation, installed for all subsequent phases)
    - lenis@1.3.21 (smooth scroll momentum, installed for all subsequent phases)
    - swiper@12.1.3 (carousel/slider, installed for use from Phase 5+)
    - "@fontsource-variable/playfair-display@5.2.8 (self-hosted serif display font)"
    - "@fontsource-variable/dm-sans@5.2.8 (self-hosted sans-serif body font)"
  patterns:
    - "Vite 8 multi-page config uses rolldownOptions (not rollupOptions) — Rolldown bundler"
    - "HTML entry points live at project root, not inside src/"
    - "src/ directory mirrors Shopify theme architecture 1:1 for future Liquid conversion"

key-files:
  created:
    - package.json
    - package-lock.json
    - .gitignore
    - vite.config.js
    - index.html
    - collection.html
    - product.html
    - page.html
    - src/layout/.gitkeep
    - src/sections/.gitkeep
    - src/snippets/.gitkeep
    - src/templates/.gitkeep
    - src/assets/css/.gitkeep
    - src/assets/js/main.js
    - src/assets/fonts/.gitkeep
    - src/config/settings_schema.json
    - public/.gitkeep
  modified: []

key-decisions:
  - "DM Sans chosen over Inter as body font: warmer editorial feel pairs better with Playfair Display for luxury beauty context"
  - "rolldownOptions used (not rollupOptions): Vite 8 uses Rolldown bundler, this distinction is critical"
  - "HTML entry points at project root: Vite 8 resolves from root, src/ is for source assets only"
  - "All 6 animation/typography dependencies pre-installed in Phase 1 so all subsequent phases have access without additional npm steps"

patterns-established:
  - "Pattern 1: Vite multi-page config — each page template gets its own input entry in rolldownOptions.input"
  - "Pattern 2: Shopify-mirror structure — src/layout/, src/sections/, src/snippets/, src/templates/ mirror Shopify theme dirs exactly"
  - "Pattern 3: Static assets via public/ — files placed in public/ are copied to dist/ as-is by Vite"

requirements-completed: [FOUND-02]

# Metrics
duration: 4min
completed: 2026-03-26
---

# Phase 01 Plan 01: Vite 8 Project Scaffold Summary

**Vite 8.0.3 multi-page build toolchain with rolldownOptions, 6 npm dependencies (GSAP, Lenis, Swiper, Playfair Display, DM Sans), and Shopify-mirrored src/ directory structure producing a working dist/ from 4 HTML entry points**

## Performance

- **Duration:** 4 min
- **Started:** 2026-03-26T23:24:02Z
- **Completed:** 2026-03-26T23:28:00Z
- **Tasks:** 2
- **Files modified:** 17

## Accomplishments

- Vite 8 project scaffold with package.json (type: module), all 6 required dependencies installed, npm install exits 0
- 4 placeholder HTML pages at project root (index, collection, product, page) wired to /src/assets/js/main.js entry point
- src/ directory mirroring Shopify theme architecture: layout/, sections/, snippets/, templates/, assets/css/, assets/fonts/, config/
- vite build using rolldownOptions produces dist/ with all 4 pages — build pipeline verified working

## Task Commits

Each task was committed atomically:

1. **Task 1: Scaffold Vite 8 project with all dependencies** - `a41d6dc` (chore)
2. **Task 2: Create Vite config and Shopify-mirror directory structure** - `38119ee` (feat)

**Plan metadata:** (docs commit follows)

## Files Created/Modified

- `package.json` - Project manifest: name=haircompounds, type=module, 5 runtime deps + vite devDep
- `package-lock.json` - Lockfile for reproducible installs
- `.gitignore` - Excludes node_modules/ and dist/ from version control
- `vite.config.js` - Vite 8 multi-page config with rolldownOptions for 4 HTML entry points
- `index.html` - Homepage entry point (placeholder, wired to main.js)
- `collection.html` - Collection page entry point (placeholder)
- `product.html` - Product detail page entry point (placeholder)
- `page.html` - Generic page entry point (placeholder)
- `src/layout/.gitkeep` - Maps to Shopify layout/ directory
- `src/sections/.gitkeep` - Maps to Shopify sections/ directory
- `src/snippets/.gitkeep` - Maps to Shopify snippets/ directory
- `src/templates/.gitkeep` - Maps to Shopify templates/ directory
- `src/assets/css/.gitkeep` - Maps to Shopify assets/ for CSS files
- `src/assets/js/main.js` - Vite JS entry point (console.log placeholder)
- `src/assets/fonts/.gitkeep` - Maps to Shopify assets/ for font files
- `src/config/settings_schema.json` - Shopify theme settings schema placeholder
- `public/.gitkeep` - Static asset pass-through directory

## Decisions Made

- DM Sans chosen as body font over Inter — warmer editorial personality better suits a luxury beauty brand paired with Playfair Display
- rolldownOptions (not rollupOptions) used in vite.config.js — Vite 8 uses the Rolldown bundler and this key is mandatory
- HTML files placed at project root (not src/) per Vite 8 behavior where root is the serving base

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 2 - Missing Critical] Added .gitignore to prevent committing node_modules**
- **Found during:** Task 1 (npm install)
- **Issue:** No .gitignore existed; node_modules/ would have been committed to git
- **Fix:** Created .gitignore with node_modules/, dist/, .DS_Store, *.local exclusions
- **Files modified:** .gitignore
- **Verification:** git status confirmed node_modules/ no longer appears as untracked
- **Committed in:** a41d6dc (Task 1 commit)

---

**Total deviations:** 1 auto-fixed (1 missing critical)
**Impact on plan:** .gitignore is essential housekeeping for any npm project. No scope creep.

## Issues Encountered

- `npx vite build` CLI invocation failed due to Windows path with spaces in directory name ("Hugo's H&C Website"). Resolved by invoking `node node_modules/vite/bin/vite.js build` directly. This is a known Windows/bash shell quoting issue with spaces in paths — all future build commands should use the direct node invocation pattern.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- Vite 8 build pipeline operational — Phase 01 Plan 02 can immediately begin authoring CSS design tokens and HTML shell
- All 6 animation/typography dependencies pre-installed — Phases 3–7 can import gsap, lenis, swiper, and fontsource without additional npm steps
- src/ Shopify-mirror structure in place — all subsequent phases drop files into the correct directories
- No blockers — plan completed successfully

---
*Phase: 01-foundation*
*Completed: 2026-03-26*

## Self-Check: PASSED

All 17 created files verified present on disk. Both task commits (a41d6dc, 38119ee) confirmed in git log.
