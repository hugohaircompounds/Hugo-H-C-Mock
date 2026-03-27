# Phase 2: Global Components - Context

**Gathered:** 2026-03-27
**Status:** Ready for planning

<domain>
## Phase Boundary

Sticky header with transparent-to-solid scroll transition, responsive footer, persistent "Get a Quote" CTA, and reusable product card snippet. These shared components appear on every page and must be built once for consistency. No page-specific content — only the global chrome and card primitive.

</domain>

<decisions>
## Implementation Decisions

### Navigation Structure
- **D-01:** Wordmark-only logo — "HAIR & COMPOUNDS" in Playfair Display serif, no image asset. Links to homepage on click.
- **D-02:** Nav links: Collections, About, Guides, Contact — simple direct links, no dropdowns or mega-menus.
- **D-03:** Transparent → solid dark on scroll — starts fully transparent over hero, transitions to solid `--color-bg-primary` when user scrolls past hero area. Uses `--transition-normal` (250ms).
- **D-04:** Solid state has a 1px gold accent line on the bottom edge (`--color-accent-muted`) plus a subtle drop shadow for depth separation.
- **D-05:** Active page link indicated by gold underline accent (`--color-accent`).
- **D-06:** Nav link hover: text shifts to `--color-accent` with `--transition-fast` (150ms).
- **D-07:** Spacing only between wordmark and nav links — no visual dividers.
- **D-08:** Generous vertical padding (`--space-5` / 20px top and bottom) for luxury feel.

### Mobile Menu
- **D-09:** Full-screen overlay menu triggered by hamburger icon. Dark background, centered large links.
- **D-10:** Hamburger → X icon animated morph on open/close.
- **D-11:** Menu animation: overlay fades in (250ms), then links stagger fade-up (100ms intervals, starting at t+100ms).
- **D-12:** Desktop nav switches to hamburger menu at 768px breakpoint. Desktop nav visible on tablets and up, hamburger on phones.

### "Get a Quote" CTA
- **D-13:** Positioned in the header nav bar, right-aligned — always visible since nav is sticky.
- **D-14:** Gold filled button style — solid `--color-accent` background with dark text. Hover shifts to `--color-accent-hover`.
- **D-15:** On homepage: smooth-scrolls to `#contact` section. On other pages: navigates to contact page.

### Footer
- **D-16:** 4-column grid layout: Brand/tagline | Quick Links | Customer Care | Social & Contact.
- **D-17:** Social media icons: Instagram, Facebook, TikTok, YouTube.
- **D-18:** No newsletter/email signup — aligns with luxury positioning (email capture explicitly out of scope per REQUIREMENTS.md).
- **D-19:** Gold accent line at top of footer — mirrors header's gold bottom border for visual bookending.

### Product Card Snippet
- **D-20:** Each card displays: product image, product name, price range, color swatches.
- **D-21:** Image aspect ratio: 3:4 portrait — shows hair extension length well, standard for beauty/fashion e-commerce.
- **D-22:** Card background: `--color-bg-elevated` (#2a2925) — slightly lighter than page for depth.
- **D-23:** Hover effect: subtle lift (translateY -4px) with soft gold border/shadow glow.
- **D-24:** Color swatches: small circles (12px), max 5 visible with "+N" overflow indicator for additional colors.
- **D-25:** Entire card is clickable — links to product detail page.

### Claude's Discretion
- Exact shadow values for header solid state and card hover glow
- Hamburger icon line spacing and animation easing
- Footer column content details (which links under "Quick Links" vs "Customer Care")
- Card border-radius and internal padding values
- Mobile menu link font size and spacing
- CTA button border-radius and padding

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Specs
- `.planning/PROJECT.md` — Core value, constraints, branding direction, out-of-scope items
- `.planning/REQUIREMENTS.md` — NAV-01 through NAV-04 define this phase's acceptance criteria; ANIM-03 informs card hover behavior
- `.planning/ROADMAP.md` §Phase 2 — Goal, dependencies, success criteria

### Phase 1 Foundation (depends on)
- `.planning/phases/01-foundation/01-CONTEXT.md` — Design token decisions, file structure conventions, typography choices
- `src/assets/css/tokens.css` — Complete design token system (colors, typography, spacing, transitions, z-index)
- `src/assets/css/base.css` — CSS reset and global body defaults
- `src/assets/css/typography.css` — Font family assignments and type scale utility classes
- `src/assets/js/main.js` — Vite entry point with font and CSS imports

### HTML Page Shells
- `index.html` — Homepage shell with header/main/footer zones ready for component insertion
- `collection.html` — Collection page shell
- `product.html` — Product detail page shell
- `page.html` — Generic page shell

### Technology Stack
- `CLAUDE.md` §Technology Stack — Vite 8, GSAP, Lenis, Swiper, vanilla CSS with custom properties
- `CLAUDE.md` §CSS Naming Convention — `hc-` namespace prefix on all classes

### External References
- [Shopify Theme Architecture](https://shopify.dev/docs/storefronts/themes/architecture) — Sections/snippets structure for component organization

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/assets/css/tokens.css` — Full design token system including `--z-nav: 100`, `--transition-fast/normal/slow`, `--color-bg-elevated`, `--color-accent` scale, `--radius-*` scale
- `src/assets/css/typography.css` — `.hc-text-display`, `.hc-text-body`, `.hc-text-accent`, `.hc-text-muted` utility classes
- `src/assets/css/base.css` — CSS reset, link color defaults (`--color-accent` with hover)

### Established Patterns
- Two-tier token system: `--primitive-*` for raw values, semantic `--color-*/--font-*/--space-*` for components
- `hc-` namespace prefix on all CSS classes (enforced by FOUND-03)
- DM Sans Variable (body) + Playfair Display Variable (display) loaded via Fontsource

### Integration Points
- HTML shells have `<header class="hc-site-header">` and `<footer class="hc-site-footer">` placeholder elements ready to fill
- `src/sections/` directory exists but is empty — header and footer sections go here
- `src/snippets/` directory exists but is empty — product card snippet goes here
- `src/assets/js/main.js` is the Vite entry point — header scroll behavior JS will be imported here
- Container max: 1440px, inner: 1200px — nav content should respect these widths

</code_context>

<specifics>
## Specific Ideas

- Gold accent lines bookend the page — 1px gold at bottom of header (scrolled state) and top of footer creates visual framing
- Full-screen mobile overlay with staggered link animations signals premium quality — not a cheap slide-in drawer
- Product card is a reusable snippet that will be consumed by homepage (Phase 3) and collection page (Phase 4) — must be self-contained
- Wordmark in Playfair Display serif reinforces the luxury positioning without requiring a logo image asset
- No dropdowns keeps the nav clean and pushes product discovery to the collection page where filters handle it

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 02-global-components*
*Context gathered: 2026-03-27*
