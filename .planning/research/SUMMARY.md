# Project Research Summary

**Project:** Hugo's H&C Website — Premium Wholesale Hair Extension E-Commerce Mockup
**Domain:** B2B wholesale e-commerce — static HTML/CSS/JS mock targeting Shopify Liquid conversion
**Researched:** 2026-03-26
**Confidence:** HIGH (stack) / MEDIUM (features) / HIGH (architecture)

## Executive Summary

This project is a premium wholesale hair extension e-commerce site targeting salon owners and professional stylists, built as a static HTML/CSS/JS mockup designed from day one for direct conversion to a Shopify Liquid theme. The recommended approach is: Vite 8 as build tooling, GSAP 3 + ScrollTrigger for scroll animations, Lenis for smooth scrolling, and Swiper.js for product carousels — all over a vanilla CSS architecture with BEM-style class naming scoped to a `hc-` namespace prefix. The critical architectural decision is that the static mock must mirror Shopify's exact directory structure (sections/, snippets/, assets/, layout/), so conversion is a rename-and-annotate operation, not a rewrite.

The recommended build sequence is foundation-first: design tokens and global shell before any page, shared snippets before pages that use them, homepage before collection page, product detail page last due to interaction complexity, and animation polish applied as a final layer once markup is stable. The feature scope for the static mock is deliberately bounded: establish luxury brand credibility on first impression, enable the full browse-to-inquiry journey, demonstrate production-ready Shopify structure. Video on product pages, trade account/B2B login, dynamic reviews, and multi-locale support are all Shopify-phase concerns.

The dominant risk across all research areas is the same: design decisions made without thinking about Shopify conversion will cause rewrites. This manifests as monolithic HTML (no section boundaries), generic CSS class names (colliding with Dawn's globals), nested asset directories (illegal in Shopify), copy-pasted product card markup (obscuring the Liquid loop structure), and custom filter categories that don't match Shopify's product tag structure. Every pattern in this project should be evaluated against the question: "Will this be hard to convert to Liquid?"

---

## Key Findings

### Recommended Stack

The stack is lean and purposeful. Vite 8 (released 2026-03-12) provides instant HMR and produces fingerprinted CSS/JS bundles suitable for Shopify's `/assets/` folder with no additional configuration. GSAP 3.14.2 — now 100% free for commercial use following Webflow's 2024 acquisition — handles all scroll-triggered animations, timelines, and parallax via the bundled ScrollTrigger plugin. Lenis 1.3.20 provides buttery smooth-scroll momentum at 3KB, with native GSAP ScrollTrigger integration. Swiper.js 12.1.3 handles product image carousels on PDP and collection hero sliders with full mobile touch support. CSS is written as vanilla CSS with custom properties organized in a three-layer token architecture (primitive → semantic → component). No CSS frameworks, no React, no TypeScript, no jQuery.

The stack is specifically optimized for the Shopify handoff: Vite outputs flat asset bundles, CSS custom properties map directly to `settings_schema.json` values, BEM class names map to Shopify's section/snippet file structure, and self-hosted fonts (loaded via Vite as static assets, not Google Fonts CDN) survive Shopify's asset pipeline without modification.

**Core technologies:**
- Vite 8.0.3: build tooling — fastest build pipeline for vanilla JS, outputs Shopify-compatible bundles
- GSAP 3.14.2 + ScrollTrigger: scroll animation — industry standard, 60fps guaranteed, free commercial use
- Lenis 1.3.20: smooth scroll — 3KB, integrates with GSAP ScrollTrigger natively
- Swiper.js 12.1.3: carousel — best-in-class touch slider, vanilla JS compatible, modular
- Vanilla CSS + custom properties: styling — three-layer token system, zero build dependency, Shopify-ready
- Self-hosted @font-face: typography — Playfair Display (headings) + DM Sans (body), no CDN latency or GDPR risk

### Expected Features

The target audience — salon owners and professional stylists buying wholesale — has specific expectations. They filter by specification (length, texture, color), not by aesthetics. They need variant swatches on product cards before they click. They need social proof from peer buyers, not review star counts. They need a brand story that distinguishes H&C from generic drop-shippers. The site must signal B2B positioning immediately in the hero copy and navigation labels.

**Must have (table stakes) — static mock v1:**
- Hero banner with brand statement — full-bleed, dark + gold, single CTA; absence signals amateur design
- Product collection grid with product cards — primary browse surface for wholesale buyers
- Product detail page — image gallery, variant selector (color/length/texture), mock add-to-cart UI
- Color variant swatches on product cards — buyers match shades before clicking; critical for wholesale
- Length + texture filtering on collection page — wholesale buyers filter by spec; absent = abandoned browse
- Sticky navigation — transparent on hero, solid on scroll
- Testimonials section — named salon owners, not star ratings; peer validation for wholesale commitment
- About / brand story page — lab, sourcing, production imagery; establishes legitimacy over drop-shippers
- Contact / inquiry form — wholesale buyers have questions before committing; async preferred over live chat
- Footer with navigation links — collections, guides, about, contact, social icons

**Should have (differentiators) — include in static mock:**
- Color guide page — static swatch grid organized by family; reduces mis-orders, high trust signal
- Smooth scroll-triggered animations — GSAP ScrollTrigger; premium dark aesthetic requires purposeful motion
- Lab / production showcase section — "we make this ourselves" is the dominant trust signal in wholesale
- Private label / custom design landing page — high-margin B2B upsell, poorly executed on competitor sites
- Sticky "Get a Quote / Apply for Wholesale" CTA — converts first-visit stylists to leads

**Defer (Shopify phase):**
- Video integration on PDPs — requires hosting + Shopify Liquid; highest complexity, clearest ROI
- Trade account application + B2B login — requires Shopify B2B features
- Dynamic product reviews — requires Shopify app + real data
- Lookbook with product tags — requires Shopify metafields
- Multi-locale (Canadian) — deferred to Shopify integration

**Defer (content production dependency):**
- Before/after gallery — requires professional photography
- Texture guide with macro imagery — requires specialized photography assets

### Architecture Approach

The architecture is Shopify-mirror-first. Every file in the static mock maps to a named file in a Shopify theme — directory by directory, component by component. Pages are assembled from discrete `<section>` blocks, each of which will become a `sections/*.liquid` file. Repeated elements (product cards, nav links, testimonial items) are built as snippet partials, mapping to `snippets/*.liquid`. The build output uses a flat asset structure, matching Shopify's constraint that `assets/` allows no subdirectories. HTML files include schema-comment annotations marking which values will become Liquid variables, turning the conversion into a mechanical find-and-replace rather than a design exercise.

**Major components:**
1. Global Shell (`layout/base.html`) — `<html>`, `<head>`, meta, CSS/JS links; every page extends this
2. Header + Footer (`sections/`) — navigation, logo, CTA; rendered inside shell on every page
3. Product Card snippet (`snippets/product-card.html`) — image, name, price, swatch dots; used in collection grid and homepage
4. Hero Banner section — full-bleed homepage hero with GSAP animation entry point
5. Collection Grid section — grid of product cards with filter chips (Length, Type, Color)
6. Product Detail sections — gallery, variant picker, product info; most JS-complex component
7. Animation Layer (`assets/animations.js`) — decoupled from component HTML, applied as final layer

### Critical Pitfalls

1. **Monolithic HTML with no section boundaries** — Build each logical page block as a self-contained `<section>` from day one, pre-mapped to its future `.liquid` filename. Retrofitting section structure into a monolithic file requires a near-complete rewrite at conversion time.

2. **CSS class names colliding with Shopify Dawn globals** — Use `hc-` prefix on every project-specific class from the first CSS file. Common names like `.container`, `.btn`, `.card`, `.grid` are already defined in Dawn and will cause specificity battles during conversion. This cannot be retrofitted cheaply.

3. **Scroll event listeners causing mobile animation jank** — Use `IntersectionObserver` for fade-in/slide-in animations; use `transform: translateY()` only (never `top`/`left`) for parallax; add `will-change: transform` to animated elements. Salon owners browsing on iPhone are the primary audience — choppy animations on mobile directly contradict the luxury positioning.

4. **Hero image lazy-loaded, destroying LCP** — Never apply `loading="lazy"` to above-the-fold images. Use `fetchpriority="high"` on the hero image. Lazy loading the hero causes a flash of broken content on slow connections and tanks Core Web Vitals scores.

5. **Dark background contrast failures on functional UI** — The dark + gold aesthetic looks stunning at headline scale but fails WCAG AA minimums on small UI text (prices, filter labels, badges). Set text token values with verified 4.5:1 contrast ratios during design system setup, before any page-level work. Use `#1a1a1a` for surfaces (not pure black), and reserve deep gold for large decorative type only.

---

## Implications for Roadmap

Based on research, the architecture file provides an explicit dependency-ordered build sequence that maps cleanly to phases. The recommended phase structure is:

### Phase 1: Foundation — Design System and Global Shell
**Rationale:** Every subsequent component inherits from the global shell and imports the token system. Nothing can be built until this layer is stable. This is also where the most expensive pitfalls (class naming, contrast ratios, font loading) must be addressed — retrofitting them later is disproportionately costly.
**Delivers:** Vite project scaffolded, `hc-` namespaced CSS token system (primitive → semantic → component), self-hosted fonts with preload, `layout/base.html`, flat asset directory structure mirroring Shopify, GSAP + Lenis initialized in `main.js`.
**Addresses:** Hero banner foundation, sticky nav shell, footer
**Avoids:** CSS class collision (Pitfall 2), dark contrast failures (Pitfall 5), FOUT on dark backgrounds (Pitfall 9), nested asset directories (Architecture anti-pattern 1)
**Research flag:** Standard patterns — well-documented Vite setup, skip research-phase

### Phase 2: Global Components — Header, Footer, Product Card Snippet
**Rationale:** Header and footer appear on every page; building them early means all subsequent page builds inherit the correct navigation. Product card is the most-reused snippet in the entire project — establishing it as a reusable partial forces the loop-ready structure before any page is authored.
**Delivers:** `sections/header.html` (sticky, transparent-to-solid scroll behavior), `sections/footer.html`, `snippets/product-card.html` (image, name, price, 8-12 color swatches, unavailable state)
**Uses:** Lenis scroll integration for nav state, GSAP for nav entrance animation
**Avoids:** Hard-coded loops (Architecture anti-pattern 4), insufficient variant depth in product card (Pitfall 7)
**Research flag:** Standard patterns — skip research-phase

### Phase 3: Homepage
**Rationale:** Homepage is the visual centerpiece, the first page stakeholders review, and the primary vehicle for luxury positioning. Build it third so core components are stable. This is also where the brand's scroll animation identity is established.
**Delivers:** `sections/hero-banner.html` (full-bleed, GSAP entrance animation, parallax), `sections/collection-grid.html` (product card grid, featured), `sections/about-teaser.html`, `sections/testimonials.html` (data-driven render, not hard-coded HTML), `pages/index.html`
**Implements:** GSAP ScrollTrigger for scroll-triggered section reveals, Lenis + ScrollTrigger integration
**Avoids:** Hard-coded testimonials (Pitfall 13), overbuilt animation fatigue (Pitfall 6), hero lazy load (Pitfall 4)
**Research flag:** Animation sequencing may benefit from research-phase — GSAP ScrollTrigger + Lenis integration has known configuration subtleties

### Phase 4: Collection Page
**Rationale:** Directly reuses the product card snippet from Phase 2. The primary new work is the filter UI. Filter categories must be validated against Hair & Compounds' actual Shopify product tag structure before the filter UI is finalized.
**Delivers:** `sections/collection-header.html` (breadcrumb, filter chips: Length, Type, Texture, Color), `pages/collection.html`
**Avoids:** Filter categories incompatible with Shopify product tags (Pitfall 12)
**Research flag:** Needs one check against live H&C Shopify product data before filter UI is finalized — not a full research-phase, but a targeted data validation step

### Phase 5: Product Detail Page
**Rationale:** Most interactive page, most JS complexity. Build after animation and CSS patterns are proven in earlier phases. Variant complexity is the highest risk: the mock must use realistic data (8-12 swatches, 4-6 lengths, texture option) from the start.
**Delivers:** `sections/product-gallery.html` (Swiper.js carousel, thumbnail rail, zoom), `snippets/variant-picker.html` (swatch grid, length selector, out-of-stock states), `sections/product-info.html`, `assets/theme.js` (variant switching, gallery interaction), `pages/product.html`
**Avoids:** Variant UI insufficient for real catalog (Pitfall 7), mobile jank on gallery interactions
**Research flag:** Swiper.js + GSAP integration on PDP has specific implementation patterns — brief research-phase recommended

### Phase 6: About Page and Education Content
**Rationale:** No shared components beyond header/footer. Can run in parallel with Phase 5 if resources allow. Education pages (Color Guide, Texture Guide) are key differentiators and follow a simple static pattern — no dynamic data required.
**Delivers:** `sections/about-story.html` (lab imagery, sourcing narrative), `pages/about.html`, Color Guide page (static swatch grid), Private Label landing page
**Avoids:** Generic about page that fails to differentiate from drop-shippers
**Research flag:** Standard patterns — skip research-phase

### Phase 7: Animation Polish
**Rationale:** Animations are applied as a final layer to stable HTML. Wiring them before markup is finalized causes rework when DOM structure changes. This phase also includes the full `prefers-reduced-motion` pass.
**Delivers:** `assets/animations.js` (all scroll-triggered reveals, parallax, hover states wired to all pages), `gsap.matchMedia()` for reduced-motion compliance, iOS parallax fallbacks, full mobile animation testing
**Avoids:** Scroll jank on mobile (Pitfall 3), overbuilt animation fatigue (Pitfall 6), iOS parallax breakage (Pitfall 11)
**Research flag:** Standard patterns — GSAP documentation is comprehensive; skip research-phase

### Phase Ordering Rationale

- Foundation before everything: token system and shell must be stable before any component is authored; changing tokens after pages are built cascades across the entire project
- Snippet before pages: product card is used in both homepage and collection page; building it once in Phase 2 prevents duplication and enforces the Shopify loop pattern
- Homepage before collection: homepage is the primary stakeholder review artifact; getting sign-off on it validates the luxury aesthetic before building functional browse pages
- Collection before PDP: collection page is simpler and exercises the product card snippet; finding issues with the snippet before PDP is built saves rework
- About/Education parallel or last: no shared components; flexible scheduling
- Animation last: the most common cause of rework is animating elements that later get restructured; animate stable HTML

### Research Flags

Phases likely needing deeper research during planning:
- **Phase 3 (Homepage):** GSAP ScrollTrigger + Lenis integration requires specific `scrollerProxy` configuration; the interaction between Lenis's virtual scroll and ScrollTrigger's scroll position calculation has known gotchas
- **Phase 5 (Product Detail Page):** Swiper.js configuration for a product gallery with thumbnail sync, zoom behavior, and GSAP-coordinated transitions has specific implementation patterns worth researching before building

Phases with standard patterns (skip research-phase):
- **Phase 1 (Foundation):** Vite + vanilla CSS setup is fully documented and low-risk
- **Phase 2 (Global Components):** Header/footer/snippet patterns are established; no novel integrations
- **Phase 4 (Collection Page):** Only novel element is filter UI; data validation (not research) is the needed step
- **Phase 6 (About/Education):** Static content pages with no dynamic behavior
- **Phase 7 (Animation Polish):** GSAP documentation is comprehensive; implementation details clear

---

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | All version numbers verified from official sources (npm, vite.dev, gsap.com) within days of research date; GSAP free licensing confirmed from official Webflow/GSAP documentation |
| Features | MEDIUM | Table stakes verified across 4+ live competitor sites; differentiator value inferred from B2B conversion research and industry blogs — not A/B tested; feature scope recommendations are defensible but not empirically validated |
| Architecture | HIGH | Based entirely on official Shopify documentation (shopify.dev) and Dawn reference theme; section/snippet/template constraints are hard technical requirements, not conventions |
| Pitfalls | HIGH | Critical pitfalls (Pitfall 1-5) are based on documented Shopify constraints, Core Web Vitals specifications, and WCAG requirements — not opinions; moderate pitfalls draw on multiple corroborating sources |

**Overall confidence:** HIGH — the technical foundation is well-documented and the architecture constraints are deterministic. Feature prioritization has some MEDIUM-confidence elements that can be validated during content/design review rather than requiring further research.

### Gaps to Address

- **Live H&C Shopify product data structure:** Filter categories (length, texture, color, method) in Phase 4 must be validated against the actual product tag or metafield structure in the live Shopify store before the filter UI is finalized. A single afternoon of checking the live store will resolve this.
- **Asset photography inventory:** Several differentiator features (lab showcase, color guide swatches, texture guide imagery) depend on existing photography assets. The project should audit available photography before committing to which differentiator features are in-scope for the static mock.
- **Gold color calibration across devices:** The gold accent color should be verified on a standard Windows laptop display and an Android phone, not just the design monitor. This is a low-effort check that should happen during Phase 1 before the token values are committed.
- **Animation budget agreement:** The decision of which sections get entrance animations vs. static presentation should be agreed with the stakeholder before Phase 3, not during animation polish. Retro-fitting "remove this animation" feedback in Phase 7 is avoidable.

---

## Sources

### Primary (HIGH confidence)
- [GSAP Documentation v3](https://gsap.com/docs/v3/) — confirmed version 3.14.2, ScrollTrigger API
- [GSAP Pricing](https://gsap.com/pricing/) — confirmed 100% free commercial use post-Webflow acquisition
- [Vite 8.0 Release Announcement](https://vite.dev/blog/announcing-vite8) — confirmed stable 2026-03-12
- [Shopify Theme Architecture](https://shopify.dev/docs/storefronts/themes/architecture) — sections, snippets, templates, assets constraints
- [Shopify Sections Documentation](https://shopify.dev/docs/storefronts/themes/architecture/sections)
- [Shopify Section Groups Documentation](https://shopify.dev/docs/storefronts/themes/architecture/section-groups)
- [Shopify JavaScript and Stylesheet Best Practices](https://shopify.dev/docs/storefronts/themes/best-practices/javascript-and-stylesheet-tags)
- [Dawn Theme GitHub](https://github.com/Shopify/dawn) — reference implementation, CSS naming conventions
- [lenis on npm](https://www.npmjs.com/package/lenis) — version 1.3.20, confirmed 3 days prior
- [Swiper on npm](https://www.npmjs.com/package/swiper) — version 12.1.3, confirmed 2 days prior
- [Performant Parallaxing — Chrome for Developers](https://developer.chrome.com/blog/performant-parallaxing) — transform-only parallax requirement
- [LCP Optimization Guide 2025](https://digitalthriveai.com/en-us/resources/guides/lcp-optimization-guide/) — hero image eager loading

### Secondary (MEDIUM confidence)
- Superior Hair Extensions live site — feature audit for table stakes validation
- Hair & Compounds live site — private label page, color swatch product structure
- Triss Shopify Theme documentation — B2B beauty feature set reference
- Shopify Enterprise: B2B Beauty wholesale commerce guide — wholesale buyer behavior
- Web Animation Performance Tier List — Motion.dev — mobile animation performance constraints
- Dark Mode UI Best Practices 2025 — Graphic Eagle — contrast on dark backgrounds
- CSS Custom Properties Guide 2025 — FrontendTools — token architecture patterns

### Tertiary (LOW confidence / needs validation)
- Shopify theme editor Custom CSS character limit (500/section, 1500 global) — sourced from Blackbelt Commerce, not official Shopify docs; verify before Shopify conversion phase
- Filter category alignment with H&C Shopify product data — not yet verified; requires direct store audit

---

*Research completed: 2026-03-26*
*Ready for roadmap: yes*
