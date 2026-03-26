# Architecture Patterns

**Domain:** Multi-page static HTML/CSS/JS mock for wholesale e-commerce, structured for Shopify Liquid conversion
**Researched:** 2026-03-26

---

## Recommended Architecture

The mock is organized to mirror the Shopify theme directory structure exactly. Every HTML file, CSS rule, and JS behavior is authored with its future Liquid equivalent in mind. When conversion begins, the mapping is file-for-file — no structural rework required.

### Shopify Theme Directory Model (Target)

```
shopify-theme/
  assets/          ← CSS, JS, fonts, images (flat — no subdirectories allowed)
  config/          ← settings_schema.json, settings_data.json
  layout/          ← theme.liquid (global shell: <head>, header, footer, <body>)
  locales/         ← en.default.json (translation strings)
  sections/        ← one .liquid file per reusable page component
  snippets/        ← small reusable partials (product-card, price, icon, badge)
  templates/       ← one .json file per page type (index, collection, product, page)
```

**The critical Shopify constraint:** The `assets/` directory is flat — no subdirectories. All CSS, JS, images, and fonts must live at the top level of `assets/`. This must be reflected in the mock's build process.

### Static Mock Directory Model (This Phase)

The mock mirrors Shopify's structure during build so conversion is a rename-and-annotate task, not a refactor.

```
/
  pages/
    index.html            → templates/index.json + sections/main-home-*.liquid
    collection.html       → templates/collection.json + sections/main-collection.liquid
    product.html          → templates/product.json + sections/main-product.liquid
    about.html            → templates/page.about.json + sections/main-about.liquid

  sections/               ← Component HTML partials, named to match future section files
    header.html           → layout/theme.liquid (header region) + sections/header.liquid
    footer.html           → layout/theme.liquid (footer region) + sections/footer.liquid
    hero-banner.html      → sections/hero-banner.liquid
    collection-grid.html  → sections/collection-grid.liquid
    product-gallery.html  → sections/main-product.liquid (gallery block)
    testimonials.html     → sections/testimonials.liquid
    about-teaser.html     → sections/about-teaser.liquid

  snippets/               ← Reusable micro-components
    product-card.html     → snippets/product-card.liquid
    price.html            → snippets/price.liquid
    nav-link.html         → snippets/nav-link.liquid
    badge.html            → snippets/badge.liquid

  assets/
    theme.css             → assets/theme.css
    animations.css        → assets/animations.css
    theme.js              → assets/theme.js
    animations.js         → assets/animations.js
    fonts/                ← Flatten into assets/ before Shopify upload
    images/               ← Flatten into assets/ before Shopify upload

  layout/
    base.html             → layout/theme.liquid
```

---

## Component Boundaries

| Component | File(s) | Responsibility | Communicates With |
|-----------|---------|----------------|-------------------|
| Global Shell | `layout/base.html` | `<html>`, `<head>`, meta, CSS/JS links, opens/closes `<body>` | All pages (every page extends this) |
| Header | `sections/header.html` | Navigation bar, logo, CTA links (Collections, About, Contact) | Global Shell (rendered inside it) |
| Footer | `sections/footer.html` | Links, social icons, trust badges, copyright | Global Shell |
| Hero Banner | `sections/hero-banner.html` | Full-width homepage hero with heading, subheading, CTA button | Homepage only |
| Collection Grid | `sections/collection-grid.html` | Grid of collection cards (Micro-Bead, Hand-Tied Weft, etc.) | Product Card snippet |
| Product Card | `snippets/product-card.html` | Single product tile (image, name, price, swatch dots) | Collection Grid, Homepage featured section |
| Product Gallery | `sections/product-gallery.html` | Main product images, thumbnail rail, zoom behavior | Product Detail page |
| Variant Picker | `snippets/variant-picker.html` | Color/length/texture selectors, updates gallery on change | Product Gallery (JS event) |
| Product Info | `sections/product-info.html` | Product name, price, description, add-to-cart (mock UI) | Variant Picker (JS event) |
| Testimonials | `sections/testimonials.html` | Quote carousel or grid of customer testimonials | Homepage only |
| About Teaser | `sections/about-teaser.html` | Short brand story block with CTA linking to About page | Homepage only |
| About Story | `sections/about-story.html` | Full brand narrative, lab imagery, quality messaging | About page only |
| Animation Layer | `assets/animations.js` | Scroll-triggered fade/slide-in, parallax, hover states | Reads DOM, no component coupling |

---

## Data Flow

In the static mock, "data" means hard-coded HTML values. In the Shopify conversion, each piece of static text/image becomes a Liquid variable. Designing the mock with this in mind prevents rework.

```
Static mock data flow:
  Hard-coded HTML content
    → Rendered by browser directly

Future Shopify data flow:
  Shopify product/collection objects
    → Liquid template renders into HTML
    → Section schema settings override defaults
    → Merchant can edit via Theme Editor
```

### Mapping: Hard-coded values → Liquid replacements

| Static Mock (HTML) | Shopify Liquid Equivalent |
|--------------------|--------------------------|
| `<h1>Micro-Bead Extensions</h1>` | `{{ collection.title }}` |
| `<img src="hero.jpg">` | `{{ section.settings.hero_image | img_url: 'master' }}` |
| `<p>$299.00</p>` | `{{ product.price | money }}` |
| `<a href="/collection">Shop Now</a>` | `{{ section.settings.cta_link }}` |
| Product card loop (copy-pasted x8) | `{% for product in collection.products %}` |
| Testimonial items (copy-pasted x4) | `{% for block in section.blocks %}` (schema blocks) |

**Design rule for the mock:** Every repeated element (product cards, nav links, testimonial quotes, collection tiles) must be built as a snippet or component partial — not inline copy-pasted HTML. This forces the loop-ready structure Shopify requires.

---

## Suggested Build Order

Dependencies determine order. Each layer must exist before the next can be built on top of it.

### Phase 1 — Foundation (no dependencies)
1. `layout/base.html` — Global shell, all pages depend on this
2. `assets/theme.css` — Design tokens (colors, typography, spacing), imported by everything
3. `assets/animations.css` — Animation classes used by all page components

**Rationale:** Every subsequent component inherits from the shell and imports the CSS. These must be stable before building pages.

### Phase 2 — Global Components (depend on Phase 1)
4. `sections/header.html` — Navigation is on every page
5. `sections/footer.html` — Footer is on every page
6. `snippets/product-card.html` — Used on both Homepage and Collection page; build once, reuse

**Rationale:** Header and footer are included in the base shell. Product card is the most-reused snippet — building it early forces the reuse pattern to be established before pages are written.

### Phase 3 — Homepage (depends on Phases 1-2)
7. `sections/hero-banner.html`
8. `sections/collection-grid.html` (uses product-card snippet)
9. `sections/about-teaser.html`
10. `sections/testimonials.html`
11. `pages/index.html` — Assembles all homepage sections

**Rationale:** Homepage is the visual centerpiece and the first page stakeholders review. Build it third so core components are stable.

### Phase 4 — Collection Page (depends on product-card snippet)
12. `sections/collection-header.html` (title, breadcrumb, filter bar)
13. `pages/collection.html` — Assembles collection sections

**Rationale:** Directly reuses product-card snippet from Phase 2. Light lift if snippet is solid.

### Phase 5 — Product Detail Page (most complex)
14. `sections/product-gallery.html`
15. `snippets/variant-picker.html`
16. `sections/product-info.html`
17. `assets/theme.js` — Gallery interactions, variant switching JS
18. `pages/product.html` — Assembles product sections

**Rationale:** Most interactive page; most JS complexity. Build last in the page sequence so animation and CSS patterns are proven.

### Phase 6 — About Page (standalone)
19. `sections/about-story.html`
20. `pages/about.html`

**Rationale:** No shared components except header/footer. Can be built in parallel with Phase 5 if needed.

### Phase 7 — Animation Polish (depends on all pages)
21. `assets/animations.js` — Scroll observers, parallax, entrance animations wired to all pages

**Rationale:** Animations are applied as a final layer to stable HTML. Wiring them before markup is finalized causes rework.

---

## Patterns to Follow

### Pattern 1: Snippet-First for Repeated Elements

Any HTML block appearing more than once must become a snippet file. In the mock this is achieved with HTML partials loaded via JS fetch or SSI (or simply copy-reference-noted in comments). In Shopify this becomes `{% render 'product-card', product: product %}`.

```html
<!-- SNIPPET: snippets/product-card.html -->
<!-- Shopify conversion: {% render 'product-card', product: product %} -->
<article class="product-card">
  <img src="[product-image]" alt="[product-title]">
  <h3>[product-title]</h3>
  <span class="price">[price]</span>
</article>
```

### Pattern 2: CSS Custom Properties for Theme Tokens

All colors, font sizes, and spacing values are defined as CSS custom properties at the `:root` level. In Shopify these become `{{ settings.color_primary }}` driven by `settings_schema.json`.

```css
/* assets/theme.css */
:root {
  --color-primary: #1a1a1a;       /* → settings.color_primary */
  --color-gold: #c9a84c;           /* → settings.color_accent */
  --font-heading: 'Playfair Display', serif;
  --spacing-section: 5rem;
}
```

### Pattern 3: Section-Level BEM Class Naming

CSS classes are namespaced by section name using BEM. This prevents style bleed between sections and maps cleanly to Shopify's scoped section classes.

```css
/* Good: section-namespaced */
.hero-banner__title { }
.hero-banner__cta { }
.product-card__price { }

/* Bad: global, causes bleed */
.title { }
.price { }
```

### Pattern 4: Schema-Comment Annotations

Add comments in section HTML marking which values will become Liquid variables. This is the conversion guide embedded in the code.

```html
<!-- LIQUID: {{ section.settings.heading }} -->
<h2 class="hero-banner__title">Premium Wholesale Hair Extensions</h2>

<!-- LIQUID: {{ section.settings.hero_image | img_url: 'master' }} -->
<img src="../assets/images/hero.jpg" alt="Hero">
```

### Pattern 5: JSON Template Mapping in page files

Each page HTML file includes a comment block at the top that maps the future Shopify template JSON structure. This documents exactly which sections go in which template file.

```html
<!--
  SHOPIFY TEMPLATE: templates/index.json
  Sections in order:
    - sections/hero-banner.liquid
    - sections/collection-grid.liquid
    - sections/about-teaser.liquid
    - sections/testimonials.liquid
  Section group (layout):
    - sections/header.liquid  (header group)
    - sections/footer.liquid  (footer group)
-->
```

---

## Anti-Patterns to Avoid

### Anti-Pattern 1: Nested asset subdirectories

**What it looks like:** `assets/css/theme.css`, `assets/js/theme.js`, `assets/images/hero.jpg`

**Why bad:** Shopify's `assets/` directory does not support subdirectories. Every file must be at the root of `assets/`. If the mock uses nested paths, every CSS `url()` reference and every `<img>` `src` must change during conversion.

**Instead:** Keep all asset files flat. Use a naming prefix convention: `theme-hero.jpg`, `icon-arrow.svg`, `section-hero-bg.jpg`.

---

### Anti-Pattern 2: Inline styles and one-off CSS

**What it looks like:** `style="color: #c9a84c; font-size: 24px"` scattered throughout HTML

**Why bad:** Shopify settings-driven theming requires all customizable values to flow from CSS custom properties or Liquid variables. Inline styles can't be driven by `settings_schema.json`.

**Instead:** All styling goes through the design token system in `theme.css`. No inline styles.

---

### Anti-Pattern 3: Page-level CSS and JS

**What it looks like:** `<style>` blocks inside individual page HTML files, or `<script>` tags with page-specific logic inline

**Why bad:** Shopify section files each have their own stylesheet and script tags via the `{% stylesheet %}` and `{% javascript %}` Liquid tags. Mixing page-level and section-level styles in the mock creates a messy conversion.

**Instead:** CSS lives in `assets/theme.css` or section-level files in `sections/`. JS lives in `assets/theme.js` or section-level files. No `<style>` or `<script>` inside page HTML files.

---

### Anti-Pattern 4: Hard-coded loops

**What it looks like:** 8 product card `<article>` elements copy-pasted, each with different image/text values

**Why bad:** In Shopify these become `{% for product in collection.products %}` loops around one snippet. Copy-pasted HTML hides this structure and requires a rewrite.

**Instead:** Even in the static mock, build one product card snippet and reference it (with a comment or JS include). Make the loop structure visible in the mock HTML via `<!-- REPEAT: product-card.html x8 -->` annotations if true includes aren't used.

---

### Anti-Pattern 5: Using a CSS framework with global class names

**What it looks like:** Bootstrap classes like `col-md-4`, `btn-primary`, `container-fluid` throughout the markup

**Why bad:** Bootstrap's global resets and utility classes conflict with Shopify's own base styles in Dawn and other themes. Migrating away from Bootstrap classes during conversion is a significant markup rework.

**Instead:** Write custom CSS scoped to BEM-namespaced component classes. The mock owns its entire CSS surface — no third-party framework globals. Utility-first CSS (like minimal Tailwind utility classes as a PostCSS build) is acceptable if compiled to a static file before Shopify upload.

---

## Scalability Considerations

| Concern | Static Mock Phase | Shopify Conversion Phase | At Scale (multi-currency, multi-locale) |
|---------|-------------------|--------------------------|----------------------------------------|
| New page type | Add `pages/page-name.html` + sections | Add `templates/page.name.json` + sections | Section architecture unchanged |
| New collection | Duplicate product-card snippet call | Shopify collection metafield/object | No structural change |
| Brand color change | Edit `--color-gold` in theme.css | Edit `settings_data.json` or Theme Editor | Merchant-editable via schema settings |
| Canadian locale | Out of scope for v1 | Add `locales/en-ca.json`, locale URL routing | Already isolated if i18n keys used |
| Animation performance | Use `IntersectionObserver`, CSS transitions | No change — same JS/CSS assets | Monitor with Shopify performance score |

---

## Sources

- [Shopify Theme Architecture (official docs)](https://shopify.dev/docs/storefronts/themes/architecture) — HIGH confidence
- [Shopify Sections documentation](https://shopify.dev/docs/storefronts/themes/architecture/sections) — HIGH confidence
- [Shopify Section Groups documentation](https://shopify.dev/docs/storefronts/themes/architecture/section-groups) — HIGH confidence
- [Shopify Snippets documentation](https://shopify.dev/docs/storefronts/themes/architecture/snippets) — HIGH confidence
- [Shopify JavaScript and Stylesheet Best Practices](https://shopify.dev/docs/storefronts/themes/best-practices/javascript-and-stylesheet-tags) — HIGH confidence
- [Dawn Theme GitHub Repository](https://github.com/Shopify/dawn) — HIGH confidence (reference implementation)
- [Shopify Snippets vs Sections — EComposer](https://ecomposer.io/blogs/news/shopify-snippet-vs-section) — MEDIUM confidence
- [Shopify Theme Developer Cheatsheet 2025 — Codilar](https://www.codilar.com/shopify-theme-developer-cheatsheet-2025-edition/) — MEDIUM confidence
