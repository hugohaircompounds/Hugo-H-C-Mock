# Domain Pitfalls

**Domain:** Wholesale hair extension e-commerce — static HTML/CSS/JS mock targeting Shopify Liquid conversion
**Researched:** 2026-03-26
**Project:** Hair & Compounds Website Redesign

---

## Critical Pitfalls

Mistakes that cause rewrites, block the Shopify migration, or permanently undermine the luxury feel.

---

### Pitfall 1: HTML Structure That Cannot Map to Shopify Sections

**What goes wrong:** The static mock is built as monolithic page files — one large `index.html` per page — with no logical section boundaries. When it comes time to convert to Shopify Liquid, there is no clean place to split the file into `sections/` and `snippets/`. The port either requires a full rewrite or results in one gigantic, unmaintainable `.liquid` file.

**Why it happens:** Static HTML prototyping naturally flows without stopping to think about section boundaries. Developers write `<!-- hero -->`, `<!-- products -->`, `<!-- about -->` as comments but do not enforce those as discrete structural units.

**Consequences:** The conversion phase (next milestone) hits a wall. Every section must be carved out manually. Shopify's template limit of 25 sections per page means poorly planned sections get merged awkwardly.

**Warning signs:**
- HTML files exceed 300 lines without a clear conceptual boundary in the markup
- CSS classes refer to page-level IDs (`#homepage-hero`) rather than component-level classes (`.hero-section`)
- JavaScript targets full-page selectors rather than section-scoped elements

**Prevention:** Structure the mock HTML now as if sections already exist. Each logical page block (hero, collection grid, testimonials, about teaser, footer) should live in a semantically self-contained `<section>` with its own scoped CSS class namespace. When writing the mock, mentally map each `<section>` to the future `sections/[name].liquid` file it will become.

**Phase:** Address from the first day of HTML scaffolding. Retrofitting this is expensive.

---

### Pitfall 2: CSS Class Names That Collide with Shopify Dawn/Horizon Theme Globals

**What goes wrong:** The static mock uses common class names (`container`, `btn`, `card`, `header`, `product-title`, `grid`) that are already defined in Shopify's base theme stylesheets. When CSS from the mock is imported into Shopify, these names collide, producing unexpected overrides in both directions.

**Why it happens:** Generic names feel natural when building in isolation. The conflict is invisible until you land inside an actual Shopify theme environment.

**Consequences:** Debugging specificity battles during conversion. Styles that looked correct in the static mock break inside Shopify. Visual regressions appear on pages you did not touch.

**Warning signs:**
- Class names match any class used in Dawn's `base.css` or `theme.css` (e.g., `.container`, `.section`, `.grid`, `.card`, `.button`, `.badge`)
- No namespace prefix on project-specific components

**Prevention:** Use a project-specific namespace prefix on every component class from day one. Recommended prefix: `hc-` (for Hair & Compounds). Examples: `.hc-hero`, `.hc-product-card`, `.hc-nav`. This makes every class instantly distinguishable from theme globals and eliminates collision risk at conversion time.

**Phase:** Must be enforced in the CSS architecture phase (early). Cannot be retrofitted cheaply.

---

### Pitfall 3: JavaScript Scroll Events Causing Animation Jank on Mobile

**What goes wrong:** Scroll-triggered animations are implemented using `window.addEventListener('scroll', ...)` handlers that read `getBoundingClientRect()` or `scrollTop` on every scroll tick. On mobile — especially iOS Safari — this causes dropped frames, stuttering parallax, and the "janky luxury" problem: the premium aesthetic actively feels broken.

**Why it happens:** Scroll event listeners fire on the main thread at variable rates. When they trigger layout reads (`getBoundingClientRect()`), they force synchronous style/layout recalculations, which block the compositor. Mobile CPUs cannot sustain this.

**Consequences:** The most visible degradation happens on the audience this project most needs to impress: salon owners browsing on iPhone. Parallax that looks buttery on a MacBook looks choppy on an iPhone 13.

**Warning signs:**
- `window.addEventListener('scroll', handler)` without throttling
- `element.getBoundingClientRect()` called inside a scroll handler
- CSS `top`/`left` properties animated instead of `transform`
- No `will-change: transform` on parallax elements

**Prevention:**
1. Use `IntersectionObserver` for fade-in and slide-in animations (fires once at threshold, never on main thread scroll ticks)
2. Use `transform: translateY()` — never `top` — for parallax elements
3. Add `will-change: transform` to elements that will animate
4. For parallax specifically, use CSS `animation-timeline: scroll()` where browser support allows (Chrome 115+, Safari 18+); fall back to transform-only JS approach
5. Test animations on a mid-range Android and an iPhone before signing off on any scroll effect

**Phase:** Animation implementation phase. Cannot be assumed to work without mobile device testing.

---

### Pitfall 4: Hero Image LCP Destruction via Lazy Loading

**What goes wrong:** The hero banner image — the single most important visual element for the luxury first impression — gets `loading="lazy"` applied to it either directly or via a blanket JavaScript lazy-load library that targets all images. The browser delays loading the hero, LCP (Largest Contentful Paint) scores tank, and the above-the-fold content flickers or loads late.

**Why it happens:** Developers apply lazy loading globally after noticing image performance advice, or use a library that wraps all `<img>` tags without excluding above-the-fold content.

**Consequences:** Google Core Web Vitals score drops. The hero animation triggers before the image loads, causing a flash of unstyled content. On slow connections — common for stylists browsing between client appointments — the page opening looks broken.

**Warning signs:**
- `loading="lazy"` on any image that appears in the first viewport
- A JavaScript lazy-load library initialized on `document.querySelectorAll('img')` without exclusions
- Hero background image loaded via CSS `background-image` without `fetchpriority="high"` on a preload link

**Prevention:**
- Never lazy-load the hero image. Use `loading="eager"` (the default) or add `fetchpriority="high"` for critical above-the-fold images
- Lazy-load everything below the fold
- If a JS lazy-load library is used, explicitly exclude `.hc-hero img` from its scope

**Phase:** Applies from first image implementation. Easy to check with Chrome DevTools LCP inspector.

---

### Pitfall 5: Dark Background Contrast Failures at Scale

**What goes wrong:** The dark & gold color scheme looks stunning in hero sections with large, spaced typography. But product grids, filter labels, small badge text, price tags, and body copy on dark backgrounds fail WCAG contrast minimums. The site looks inaccessible, and on cheaper or older phone screens, text becomes unreadable.

**Why it happens:** Designers optimize for the hero hero and call-to-action elements. Functional UI elements (prices, lengths, stock status badges) are styled as an afterthought and receive muted mid-grey text on dark backgrounds that "looks elegant" but fails at small sizes.

**Consequences:** Accessibility failures, potential legal risk for a commercial B2B site, unreadable prices on mobile (directly blocking purchase intent for wholesale buyers).

**Warning signs:**
- Using `#888888` or similar mid-grey for body text on `#111111` or `#0a0a0a` backgrounds
- Pure black `#000000` backgrounds (causes halation — text appears to glow/blur)
- Gold accent text below 14px on dark backgrounds (gold-on-dark has poor contrast at small sizes)
- No contrast ratio check performed on secondary text elements

**Prevention:**
- Use `#1a1a1a` or `#181818` for dark surfaces, not pure `#000000`
- Maintain minimum 4.5:1 contrast ratio for body text (WCAG AA)
- For gold accents: use lighter gold (`#d4af37` → `#e8c75a`) for small text; reserve deep gold for large decorative type only
- Run every text style through a contrast checker before finalizing the design system
- The checkout/cart area (when built) should switch to a light neutral background — dark checkout increases abandonment

**Phase:** Design system / color variables phase. Set the token values correctly upfront.

---

## Moderate Pitfalls

---

### Pitfall 6: Overbuilt Animations That Cannot Be Toned Down

**What goes wrong:** Every element on the page has an entrance animation — hero text slides in, product cards fade up staggered, section headings typewrite, gold lines draw themselves. The cumulative effect is exhausting rather than luxurious. Wholesale buyers visiting the collection page to place an order are fighting the animations to access product information.

**Why it happens:** Building animations in isolation, each one looks good. The compounding effect only becomes visible when viewing the whole page.

**Consequences:** High bounce rates on collection/product pages, exactly where conversion matters most. Animation overkill actively undermines the "premium professional" positioning.

**Warning signs:**
- More than 2-3 distinct animation types on a single page
- Animations on product card elements inside scrollable grids
- No `prefers-reduced-motion` media query check anywhere in the codebase
- Stagger delays that push content visibility past 500ms

**Prevention:**
- Limit entrance animations to section-level containers, not individual cards in a grid
- Product grid items: use a single subtle fade-in on the grid container, not per-card staggered animations
- Always implement `@media (prefers-reduced-motion: reduce)` from the start, not as an afterthought
- Test the full page as a user journey, not section by section

**Phase:** Animation implementation. Establish an animation budget rule: max 2 animation types per page, max 1 per section component.

---

### Pitfall 7: Product Variant Complexity Invisible in the Mock

**What goes wrong:** The static mock shows a clean product page with a color swatch and a length selector. In reality, Hair & Compounds products have up to 3 variant axes (color/shade, length, texture/method). The mock UI handles the "happy path" 2-variant product. When this gets ported to Shopify with real product data (possibly 30+ variants per product), the UI breaks — swatches overflow, selectors become unwieldy, and out-of-stock variant combinations are not visually indicated.

**Why it happens:** Mocks use fake data. The designer picks 4 swatches and 3 lengths and it all looks fine. Real catalog data is messier.

**Consequences:** The Shopify conversion phase requires redesigning the variant selector. The mock's product page is effectively throwaway.

**Warning signs:**
- Product page mock has fewer than 6 color swatches and 3 length options
- No visual treatment for "out of stock" variant combinations
- No design for a product with all 3 variant dimensions simultaneously

**Prevention:**
- Build the mock product page with realistic data: 8-12 color swatches, 4-6 length options, a texture/method option
- Include an "unavailable" swatch state (crossed out or greyed) in the mock
- Design both the desktop and mobile variant selector with a full realistic variant set

**Phase:** Product detail page build. Use real Hair & Compounds product data (Micro-Bead, Hand-Tied Weft collections) as reference for variant depth.

---

### Pitfall 8: Shopify CSS Character Limit Surprises During Conversion

**What goes wrong:** During Shopify conversion, custom CSS added via the theme editor's "Custom CSS" field per section is limited to 500 characters per section and 1500 characters globally in the editor. Extensive per-section styling in the static mock will not fit.

**Why it happens:** Developers write CSS directly in the theme editor for convenience during development and hit limits they were not expecting.

**Consequences:** Styles silently truncate or the theme editor refuses to save. The conversion phase stalls while CSS is refactored into assets.

**Warning signs:**
- Planning to copy section-level CSS into the Shopify theme editor inline boxes
- CSS for a single section exceeds 200 characters (50 chars buffer for safety)

**Prevention:**
- All CSS belongs in a dedicated stylesheet asset (`hc-theme.css` or similar) linked from `layout/theme.liquid`, not in section schema `{% stylesheet %}` tags or the theme editor boxes
- Section-scoped CSS should be treated as a convenience for trivial overrides only (< 100 chars)
- Design the static mock CSS already organized into a single stylesheet, so the conversion is a file copy, not a refactor

**Phase:** Initial CSS architecture phase. This is a file organization decision, not a late-stage concern.

---

### Pitfall 9: Font Loading Causing Flash of Unstyled Text on Dark Backgrounds

**What goes wrong:** The luxury aesthetic depends heavily on the typography — likely a high-end serif or elegant sans-serif. On dark backgrounds, the flash of unstyled text (FOUT) is far more visually jarring than on light backgrounds because the fallback system font (usually a chunky sans-serif in default weight) bears no resemblance to the final font and sits awkwardly on the dark surface for 200-800ms.

**Why it happens:** Web fonts load asynchronously. Without a font display strategy, browsers render a fallback until the font file arrives.

**Consequences:** The first impression — the moment that determines whether a salon owner stays or leaves — involves broken typography. Premium positioning evaporates in 300ms.

**Warning signs:**
- Google Fonts or Adobe Fonts linked with no `font-display` setting
- No font preload `<link rel="preload">` for the primary heading font
- Fallback font stack does not approximate the target font's metrics

**Prevention:**
- Use `font-display: swap` for body text (acceptable flash, recovers quickly)
- Use `font-display: optional` for decorative heading fonts if a brief render delay is acceptable
- Add `<link rel="preload" as="font" crossorigin>` for the primary heading font in the `<head>`
- Define a fallback font stack whose metrics approximate the web font (adjust `size-adjust`, `ascent-override` if needed)

**Phase:** Typography/design system setup, before any page-level work.

---

## Minor Pitfalls

---

### Pitfall 10: Gold Color Renders Differently Across Screens

**What goes wrong:** The gold/champagne accent color looks warm and premium on a calibrated design monitor but shifts green-yellow or washed-out on typical consumer laptop displays and phones. The "luxury feel" test is implicitly being done on the best screen in the room.

**Prevention:** Test the color palette on a MacBook Air (P3 gamut), a standard Windows laptop (sRGB), and an Android phone. Define gold using `oklch()` or `hsl()` values and verify across devices early. Accept that one of several gold variants may need to be used depending on context.

**Phase:** Design system definition.

---

### Pitfall 11: Parallax Disabled on iOS But Not Gracefully Degraded

**What goes wrong:** iOS Safari throttles or disables `position: fixed` and certain scroll-driven effects. Parallax elements jump or are static in ways that look broken, not like a graceful fallback.

**Prevention:** Test every parallax effect in iOS Safari before considering it done. Define an explicit mobile-off strategy: use `@media (max-width: 768px)` or a touch-device detection to replace parallax transforms with simple static positioning. The element should look intentional, not broken.

**Phase:** Animation implementation.

---

### Pitfall 12: Collection Filtering That Cannot Map to Shopify Native Filtering

**What goes wrong:** The mock implements a custom JavaScript filter UI (filter by texture, length, method). When converted to Shopify, this must map to either Shopify's native product filtering (Storefront API predicates) or metafield-based filtering. If the mock filter categories do not match how Shopify organizes product tags or metafields, the whole filter must be rebuilt.

**Prevention:** Use filter category names in the mock that are valid Shopify product tags or metafield keys. Before finalizing the filter UI, check Hair & Compounds' actual Shopify product data structure and align the mock filter to it.

**Phase:** Collection page build. Requires one check against the live Shopify store's product data structure.

---

### Pitfall 13: Testimonials and Social Proof Built as Hard-Coded HTML

**What goes wrong:** Testimonials are written directly into the HTML. In Shopify, this content will need to be editable by non-developers via the theme editor. Hard-coded content requires a developer edit for every update.

**Prevention:** Even in the static mock, structure testimonials as a JavaScript array or data object (a simple JSON block in a `<script type="application/json">` tag) that renders into the DOM. This pattern maps cleanly to a Shopify section schema with blocks, where each testimonial is a block with text and attribution fields.

**Phase:** Homepage build. Small structural decision with outsized conversion impact.

---

## Phase-Specific Warnings

| Phase Topic | Likely Pitfall | Mitigation |
|-------------|----------------|------------|
| HTML scaffolding | Monolithic files with no section boundaries (Pitfall 1) | Pre-map each `<section>` to its future `.liquid` filename |
| CSS architecture | Class name collisions with Shopify globals (Pitfall 2) | Enforce `hc-` prefix from first CSS file |
| CSS architecture | Character limit surprises at conversion time (Pitfall 8) | Single external stylesheet, never inline section CSS |
| Typography setup | FOUT on dark backgrounds (Pitfall 9) | Font preload + font-display before any page is built |
| Design system | Gold contrast failures on small UI elements (Pitfall 5) | Contrast check every text token in the color system |
| Animation implementation | Scroll jank on mobile (Pitfall 3) | IntersectionObserver + transform only, no scroll event reads |
| Animation implementation | Overbuilt animation fatigue (Pitfall 6) | Animation budget rule, test full-page journey |
| Animation implementation | iOS parallax breakage (Pitfall 11) | Explicit mobile fallback for every parallax effect |
| Product detail page | Variant UI insufficient for real catalog depth (Pitfall 7) | Use realistic variant counts in mock from day one |
| Homepage build | Hard-coded testimonials (Pitfall 13) | Use data-driven render pattern |
| Collection page | Custom filter incompatible with Shopify product structure (Pitfall 12) | Validate filter categories against live product data |
| Image handling | Hero image lazy-loaded, LCP destroyed (Pitfall 4) | `loading="eager"` + `fetchpriority="high"` on hero |

---

## Sources

- [Common Pitfalls in Debugging Liquid Loops](https://moldstud.com/articles/p-common-pitfalls-in-debugging-liquid-loops-solutions-for-shopify-developers)
- [Shopify Theme Architecture](https://shopify.dev/docs/storefronts/themes/architecture)
- [Shopify Section Schema](https://shopify.dev/docs/storefronts/themes/architecture/sections/section-schema)
- [Advanced Shopify Liquid Optimization (2025)](https://speedboostr.com/advanced-shopify-liquid-optimization-speed-up-your-theme-by-40-2025-guide/)
- [Shopify Theme Architecture Best Practices - Capaxe Labs](https://www.capaxe.com/blog/shopify-theme-architecture)
- [10 Common E-commerce Redesign Mistakes](https://www.explorewebstore.com/10-common-e-commerce-website-redesign-mistakes-to-avoid/)
- [E-commerce Redesign Common Mistakes - Noibu](https://www.noibu.com/blog/ecommerce-website-redesign-common-mistakes)
- [Scroll Animations Techniques 2025 - MROY Club](https://mroy.club/articles/scroll-animations-techniques-and-considerations-for-2025)
- [Web Animation Performance Tier List - Motion.dev](https://motion.dev/magazine/web-animation-performance-tier-list)
- [Performant Parallaxing - Chrome for Developers](https://developer.chrome.com/blog/performant-parallaxing)
- [CSS Scroll-Driven Animations Guide](https://devtoolbox.dedyn.io/blog/css-scroll-animations-guide)
- [Use Intersection Observer Instead of Scroll Events](https://blog.jonathanlau.io/posts/use-intersection-observer-instead/)
- [Dark Mode UI Best Practices 2025 - Graphic Eagle](https://www.graphiceagle.com/dark-mode-ui/)
- [Dark Mode in E-commerce - Toptal](https://www.toptal.com/designers/ui/dark-ui-design)
- [Image Optimization 2025 - FrontendTools](https://www.frontendtools.tech/blog/modern-image-optimization-techniques-2025)
- [LCP Optimization Guide 2025](https://digitalthriveai.com/en-us/resources/guides/lcp-optimization-guide/)
- [Shopify Custom CSS Guide - Blackbelt Commerce](https://www.blackbeltcommerce.com/custom-css-shopify-theme-guide/)
- [B2B Beauty Wholesale Commerce - Shopify](https://www.shopify.com/enterprise/blog/b2b-beauty)
- [Color Swatches UX for Shopify - Searchanise](https://searchanise.io/blog/color-swatches/)
- [CSS Naming Conventions BEM 2025](https://medium.com/@wmukhtar/master-css-naming-conventions-in-2025-bem-oocss-smacss-suit-css-and-beyond-c3afe583c92b)
