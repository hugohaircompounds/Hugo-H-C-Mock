# Hair & Compounds Website Redesign

## What This Is

A complete visual redesign of haircompounds.com — the #1 wholesale hair extension supplier site. The redesign replaces the current outdated, static Shopify theme with a premium, motion-rich experience built as clean HTML/CSS/JS that can be ported to Shopify Liquid templates via the Shopify CLI. Target audience is salon owners, independent stylists, and resellers.

## Core Value

The site must make Hair & Compounds feel like the premium, trustworthy wholesale supplier it is — visitors should immediately feel they're dealing with a high-end, professional brand and be able to browse and understand the product catalog effortlessly.

## Requirements

### Validated

- [x] Premium dark & gold visual identity with luxurious aesthetic — Validated in Phase 1: Foundation (design token system with #1f1e1b background, gold accent scale, cream text)
- [x] Shopify-compatible HTML/CSS/JS structure for future Liquid conversion — Validated in Phase 1: Foundation (src/ mirrors Shopify theme architecture, hc- namespace prefix on all classes)

### Active

- [ ] Smooth scroll animations (parallax, fade/slide-in, hover states)
- [ ] Homepage with hero banner, collection browsing, about teaser, testimonials
- [ ] Collection page with product grid and filtering
- [ ] Product detail page with images, variants, and add-to-cart
- [ ] About / Our Story page with brand story, lab, production, quality messaging
- [x] Responsive design (mobile, tablet, desktop) — Validated in Phase 2: Global Components (header, footer, product card all responsive at 375px/768px/1440px)
- [x] Navigation with links to collections, guides, about, contact — Validated in Phase 2: Global Components (sticky header with nav links, hamburger mobile menu, footer nav)

### Out of Scope

- Shopify Liquid conversion — this phase is mock/prototype only
- E-commerce functionality (cart, checkout, payments) — mock UI only
- Blog/content pages — defer to later phase
- Canadian locale (en-ca) — handle during Shopify integration
- CMS integration — static content for now

## Context

- **Current site**: Shopify store at haircompounds.com with Bootstrap-based theme
- **Current workflow pain**: Figma designs can't be directly imported to Shopify, causing friction between design and implementation
- **Solution**: Code designs directly as HTML/CSS/JS, preview and iterate locally, then port to Shopify Liquid templates via Shopify CLI when approved
- **Product collections**: Micro-Bead, Hand-Tied Weft, Poly, Special, Curly, Extra Body Wave, Layered finish, Premium finish
- **Content pages**: Color Guide, Texture Guide, Lab Page, Production House, Private Label, Custom Design, FAQ, Reviews, various extension guides
- **International**: Has Canadian locale but out of scope for v1

## Constraints

- **Tech stack**: HTML, CSS, JavaScript — must be cleanly structured for future Shopify Liquid conversion
- **Compatibility**: Must work on modern browsers (Chrome, Safari, Firefox, Edge)
- **Performance**: Animations must be smooth (60fps), no heavy frameworks that slow page load
- **Branding**: Dark backgrounds with gold/champagne accents — luxury beauty aesthetic
- **Animation style**: Smooth scroll-triggered animations (parallax, fade-in, slide-in), subtle hover states — not over-the-top 3D or dramatic transitions

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Build as static HTML/CSS/JS, not directly in Shopify | Eliminates Figma-to-Shopify handoff pain; allows rapid iteration | Validated Phase 1 |
| Dark & gold color scheme | Premium luxury positioning for wholesale hair extension brand | Validated Phase 1 |
| Smooth scroll animations over dramatic 3D effects | Feels premium without being overwhelming; better performance | — Pending |
| 4 core pages for v1 mock | Homepage, Collection, Product Detail, About cover the key user journeys | — Pending |
| Guides + Contact stub shells | Each nav link needs its own page even before Phase 6 content | Added Phase 2 |
| data-nav active link detection | Pathname matching fails when multiple pages share href; data attributes disambiguate | Added Phase 2 |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd:transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd:complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-03-27 after Phase 2 completion*
