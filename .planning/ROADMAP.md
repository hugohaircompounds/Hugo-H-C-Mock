# Roadmap: Hair & Compounds Website Redesign

## Overview

Build a premium static HTML/CSS/JS mock of haircompounds.com — foundation first, then shared components, then pages from highest stakeholder visibility to highest complexity, with animation polish applied last to stable markup. Every phase delivers a coherent, verifiable capability. The final output is a Shopify-mirror-ready prototype that makes H&C feel like the premium wholesale brand it is.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Foundation** - Design token system, Vite build tooling, Shopify-mirror file structure, global shell (completed 2026-03-26)
- [x] **Phase 2: Global Components** - Sticky header, footer, product card snippet — shared across all pages (completed 2026-03-27)
- [ ] **Phase 3: Homepage** - Hero, collection grid, testimonials, lookbook — primary stakeholder review artifact
- [ ] **Phase 4: Collection Page** - Product grid with faceted filter controls
- [ ] **Phase 5: Product Detail Page** - Image gallery, variant pickers, mock add-to-cart
- [ ] **Phase 6: About & Education** - Brand story, lab showcase, private label page, color & texture guides
- [ ] **Phase 7: Animation Polish** - Scroll-triggered reveals, parallax, hover states, reduced-motion compliance

## Phase Details

### Phase 1: Foundation
**Goal**: The project's design system and build infrastructure are in place so that every subsequent component inherits consistent tokens, naming, and file structure
**Depends on**: Nothing (first phase)
**Requirements**: FOUND-01, FOUND-02, FOUND-03, FOUND-04
**Success Criteria** (what must be TRUE):
  1. Opening any page in a browser shows the correct dark background and gold accent colors defined by CSS custom properties — no hardcoded hex values in component files
  2. The file directory mirrors Shopify's sections/, snippets/, assets/, layout/ structure — a Shopify CLI init would slot these files in without renaming
  3. Every CSS class on the page carries the `hc-` namespace prefix — no class names match Shopify Dawn globals
  4. Headings render in the serif typeface and body text in the sans-serif typeface with no flash of unstyled text on page load
**Plans**: 2 plans

Plans:
- [x] 01-01-PLAN.md — Scaffold Vite 8 project with dependencies and Shopify-mirror directory structure
- [x] 01-02-PLAN.md — Design token system, typography, base CSS, and HTML page shells

### Phase 2: Global Components
**Goal**: Sticky header, footer, and reusable product card snippet are built once and shared across all pages so navigation and card UI are consistent everywhere
**Depends on**: Phase 1
**Requirements**: NAV-01, NAV-02, NAV-03, NAV-04
**Success Criteria** (what must be TRUE):
  1. Scrolling down any page transitions the navigation bar from transparent over the hero to solid dark — the transition is smooth and does not flicker
  2. Viewing the site on a 375px-wide phone, a 768px tablet, and a 1440px desktop produces a usable layout at all three breakpoints with no horizontal overflow
  3. The footer is visible at the bottom of every page with navigation links, social icons, and consistent dark & gold styling
  4. A "Get a Quote" CTA button remains visible while scrolling through any page
**Plans**: 2 plans
**UI hint**: yes

Plans:
- [x] 02-01-PLAN.md — Sticky header with scroll transition, desktop nav, mobile hamburger + overlay, CTA
- [x] 02-02-PLAN.md — Footer with 4-column grid and social icons, product card snippet, visual verification

### Phase 3: Homepage
**Goal**: A visitor landing on the homepage immediately experiences the luxury brand identity and can navigate to any key section of the site
**Depends on**: Phase 2
**Requirements**: HOME-01, HOME-02, HOME-03, HOME-04
**Success Criteria** (what must be TRUE):
  1. A visitor sees a full-bleed hero banner with a brand statement and a primary CTA — the background has a visible parallax effect when scrolling
  2. A visitor can visually browse all product extension types (Micro-Bead, Hand-Tied Weft, Poly, Curly, etc.) in a grid layout without leaving the homepage
  3. A visitor sees testimonials from named salon owners with their salon affiliations — not anonymous star ratings
  4. A visitor sees a lookbook or editorial section with styled looks that communicates the visual quality of H&C extensions
**Plans**: 2 plans
**UI hint**: yes

Plans:
- [ ] 03-01-PLAN.md — Hero banner with brand statement and CTA, collection browsing grid with 8 category cards
- [ ] 03-02-PLAN.md — Testimonials Swiper carousel, lookbook editorial grid, visual verification checkpoint

### Phase 4: Collection Page
**Goal**: A wholesale buyer can browse the product catalog and narrow it to exactly the extension type they need using filter controls
**Depends on**: Phase 3
**Requirements**: COLL-01, COLL-02, COLL-03
**Success Criteria** (what must be TRUE):
  1. A buyer sees a grid of product cards, each displaying a product image, name, and price range
  2. Color variant options are visible on each product card as circular swatch dots — without clicking into the product
  3. A buyer can apply filters by length, type, texture, and color and the product grid updates to show only matching products
**Plans**: TBD
**UI hint**: yes

### Phase 5: Product Detail Page
**Goal**: A buyer can fully evaluate a specific product — imagery, color and length options, and pricing — before requesting a quote
**Depends on**: Phase 4
**Requirements**: PDP-01, PDP-02, PDP-03
**Success Criteria** (what must be TRUE):
  1. A buyer can view multiple product images in a gallery and zoom into or open a lightbox for detail inspection
  2. A buyer can select color, length, and texture variants using visual pickers — selected state is clearly indicated
  3. A buyer sees a quantity selector, price display, and mock add-to-cart button — the UI is complete even though the cart is non-functional
**Plans**: TBD
**UI hint**: yes

### Phase 6: About & Education
**Goal**: A buyer skeptical of drop-shippers can verify H&C's legitimacy through brand story, lab imagery, and production documentation, and access educational color and texture guides
**Depends on**: Phase 2
**Requirements**: ABOUT-01, ABOUT-02, ABOUT-03, GUIDE-01, GUIDE-02, GUIDE-03
**Success Criteria** (what must be TRUE):
  1. A buyer can read the Hair & Compounds brand story on a dedicated Our Story page that communicates sourcing, values, and differentiation from drop-shippers
  2. A buyer sees a lab and production showcase with imagery and captions covering sourcing, processing, and QC stages
  3. A buyer can view the private label and custom design landing page with a clear process steps description and an inquiry form
  4. A buyer can browse an interactive color guide with swatches organized by color family (Ash, Natural, Warm, Blondes, Reds)
  5. A buyer can compare textures on a texture guide page with visual cards and access a guide index linking all educational content
**Plans**: TBD
**UI hint**: yes

### Phase 7: Animation Polish
**Goal**: Every page's scroll animations, parallax effects, and hover states are wired, tuned, and accessible — motion enhances the luxury feel without degrading performance or excluding users with vestibular disorders
**Depends on**: Phase 6
**Requirements**: ANIM-01, ANIM-02, ANIM-03, ANIM-04
**Success Criteria** (what must be TRUE):
  1. Scrolling through any page triggers smooth fade and slide-in reveals on each section — no janky or abrupt appearances
  2. Hero sections across the site show a parallax background effect that responds to scroll position at 60fps on desktop and mobile
  3. Hovering over product cards and interactive elements shows a subtle lift or glow effect
  4. Enabling `prefers-reduced-motion` in system accessibility settings disables all scroll and parallax animations while keeping the site fully functional
**Plans**: TBD

## Progress

**Execution Order:**
Phases execute in numeric order: 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation | 2/2 | Complete   | 2026-03-26 |
| 2. Global Components | 2/2 | Complete   | 2026-03-27 |
| 3. Homepage | 0/2 | Not started | - |
| 4. Collection Page | 0/TBD | Not started | - |
| 5. Product Detail Page | 0/TBD | Not started | - |
| 6. About & Education | 0/TBD | Not started | - |
| 7. Animation Polish | 0/TBD | Not started | - |
