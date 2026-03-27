# Requirements: Hair & Compounds Website Redesign

**Defined:** 2026-03-26
**Core Value:** The site must make Hair & Compounds feel like the premium, trustworthy wholesale supplier it is — visitors should immediately feel they're dealing with a high-end, professional brand and be able to browse and understand the product catalog effortlessly.

## v1 Requirements

Requirements for the static mock release. Each maps to roadmap phases.

### Foundation

- [x] **FOUND-01**: Site uses a dark & gold design token system via CSS custom properties (backgrounds, accents, typography colors, spacing scale)
- [x] **FOUND-02**: File structure mirrors Shopify theme architecture (sections/, snippets/, assets/ pattern) for seamless future Liquid conversion
- [x] **FOUND-03**: All CSS classes use `hc-` namespace prefix to prevent collisions with Shopify theme globals
- [x] **FOUND-04**: Typography system uses premium font pairing (serif headings + sans-serif body) with FOUT prevention

### Navigation & Layout

- [ ] **NAV-01**: User sees a sticky navigation bar that is transparent over the hero and transitions to solid dark on scroll
- [x] **NAV-02**: Site is fully responsive across mobile (375px), tablet (768px), and desktop (1440px) breakpoints
- [x] **NAV-03**: User sees a footer with navigation links to all major sections, social media icons, and dark & gold styling
- [ ] **NAV-04**: User sees a persistent "Get a Quote" CTA button that remains visible while browsing

### Homepage

- [ ] **HOME-01**: User lands on a full-bleed hero banner with brand statement, primary CTA, and parallax background effect
- [ ] **HOME-02**: User can browse product collections by extension type (Micro-Bead, Hand-Tied Weft, Poly, Curly, etc.) via a visual grid
- [ ] **HOME-03**: User sees a testimonials section with salon owner quotes, names, and salon affiliations
- [ ] **HOME-04**: User sees a lookbook/editorial section showcasing styled looks with Hair & Compounds extensions

### Collection Page

- [ ] **COLL-01**: User sees a product grid with cards displaying product image, name, and price range
- [ ] **COLL-02**: User sees color variant swatches displayed as circular dots on each product card
- [ ] **COLL-03**: User can filter products by length, type, texture, and color using faceted filter controls

### Product Detail Page

- [ ] **PDP-01**: User can view multiple product images in a gallery with zoom/lightbox functionality
- [ ] **PDP-02**: User can select product variants (color, length, texture) via visual pickers
- [ ] **PDP-03**: User sees a mock add-to-cart button with quantity selector and price display

### About & Brand Story

- [ ] **ABOUT-01**: User can read the Hair & Compounds brand story on a dedicated Our Story page
- [ ] **ABOUT-02**: User sees a lab and production showcase with imagery and captions showing sourcing, processing, and QC stages
- [ ] **ABOUT-03**: User can view a private label / custom design landing page with process steps and inquiry form

### Guides & Education

- [ ] **GUIDE-01**: User can browse an interactive color guide page with swatches organized by color family (Ash, Natural, Warm, Blondes, Reds)
- [ ] **GUIDE-02**: User can compare hair textures on a dedicated texture guide page with visual cards (Silky, Wavy, Curly, Body Wave, etc.)
- [ ] **GUIDE-03**: User can access a guide index page that links to all available educational content

### Animation & Motion

- [ ] **ANIM-01**: Page sections animate in with smooth scroll-triggered fade and slide effects using GSAP ScrollTrigger
- [ ] **ANIM-02**: Hero sections feature a parallax background effect that responds to scroll position
- [ ] **ANIM-03**: Product cards and interactive elements have subtle hover lift/glow effects
- [ ] **ANIM-04**: All animations respect `prefers-reduced-motion` media query for accessibility

## v2 Requirements

Deferred to Shopify integration phase. Tracked but not in current roadmap.

### E-Commerce Integration

- **ECOM-01**: Working cart, checkout, and payment processing via Shopify
- **ECOM-02**: Trade account application and wholesale login
- **ECOM-03**: Wholesale pricing tiers displayed per product

### Content & Media

- **MEDIA-01**: Video integration on product detail pages (demo reels, installation guides)
- **MEDIA-02**: Before/after gallery with professional photography
- **MEDIA-03**: Blog / content pages

### Platform

- **PLAT-01**: Canadian locale (en-ca) with locale switcher
- **PLAT-02**: Dynamic product reviews with star ratings
- **PLAT-03**: Lookbook sections with Shopify metafield product tags

## Out of Scope

Explicitly excluded. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| Live chat widget | Visual noise, third-party script weight, requires staffing; wholesale buyers prefer async |
| Loyalty points / rewards | Consumer brand feature; doesn't map to wholesale bulk orders |
| Consumer quiz / AR try-on | Retail buyer feature; wholesale stylists know what they need |
| Popup email capture | Cheap DTC tactic; contradicts luxury positioning |
| Scroll-jacking / page transitions | Degrades performance, triggers motion sensitivity, reads as "trying too hard" |
| Working e-commerce (cart/checkout) | Mock phase only; real commerce via Shopify in v2 |
| CMS integration | Static content for mock phase |
| Mobile app | Web-first approach |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| FOUND-01 | Phase 1 | Complete |
| FOUND-02 | Phase 1 | Complete |
| FOUND-03 | Phase 1 | Complete |
| FOUND-04 | Phase 1 | Complete |
| NAV-01 | Phase 2 | Pending |
| NAV-02 | Phase 2 | Complete |
| NAV-03 | Phase 2 | Complete |
| NAV-04 | Phase 2 | Pending |
| HOME-01 | Phase 3 | Pending |
| HOME-02 | Phase 3 | Pending |
| HOME-03 | Phase 3 | Pending |
| HOME-04 | Phase 3 | Pending |
| COLL-01 | Phase 4 | Pending |
| COLL-02 | Phase 4 | Pending |
| COLL-03 | Phase 4 | Pending |
| PDP-01 | Phase 5 | Pending |
| PDP-02 | Phase 5 | Pending |
| PDP-03 | Phase 5 | Pending |
| ABOUT-01 | Phase 6 | Pending |
| ABOUT-02 | Phase 6 | Pending |
| ABOUT-03 | Phase 6 | Pending |
| GUIDE-01 | Phase 6 | Pending |
| GUIDE-02 | Phase 6 | Pending |
| GUIDE-03 | Phase 6 | Pending |
| ANIM-01 | Phase 7 | Pending |
| ANIM-02 | Phase 7 | Pending |
| ANIM-03 | Phase 7 | Pending |
| ANIM-04 | Phase 7 | Pending |

**Coverage:**
- v1 requirements: 28 total
- Mapped to phases: 28
- Unmapped: 0

---
*Requirements defined: 2026-03-26*
*Last updated: 2026-03-26 — traceability filled in after roadmap creation*
