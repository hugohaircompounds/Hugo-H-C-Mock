# Phase 1: Foundation - Research

**Researched:** 2026-03-26
**Domain:** Vite 8 build tooling, CSS design token systems, Shopify theme file architecture, self-hosted typography, FOUT prevention
**Confidence:** HIGH

---

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

- **D-01:** Dark background color is `#1f1e1b` — use as the primary background token
- **D-02:** Primary accent is warm gold — derive exact hex and tonal variations (hover, muted, border, active states)
- **D-03:** Secondary color is cream white — for body text, headings on dark backgrounds, and high-contrast elements
- **D-04:** Heading typeface is Playfair Display (serif), self-hosted via @font-face
- **D-05:** Body typeface confirmed from suggested pairing — DM Sans or Inter, Claude picks the final choice
- **D-06:** Font weight range and type scale are Claude's discretion — ensure FOUT prevention with `font-display: swap` and preload
- **D-07:** Strict 1:1 mirror of Shopify theme architecture — `sections/`, `snippets/`, `assets/`, `layout/` directories must exist and serve the same organizational purpose as in a Shopify theme
- **D-08:** All CSS classes carry the `hc-` namespace prefix (per FOUND-03)
- **D-09:** Global HTML shell includes structural regions: header zone, main content area, footer zone — empty but marked up and ready for Phase 2 components to drop in
- **D-10:** Design tokens loaded globally via a single CSS custom properties file on `:root`

### Claude's Discretion

- Number of warm gold accent tones (enough for hover, border, muted, and active states)
- Final body font choice between DM Sans and Inter
- Font weight range and typographic scale
- Spacing/sizing scale values
- Any additional utility tokens needed for the design system

### Deferred Ideas (OUT OF SCOPE)

None — discussion stayed within phase scope
</user_constraints>

---

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| FOUND-01 | Site uses a dark & gold design token system via CSS custom properties (backgrounds, accents, typography colors, spacing scale) | Two-tier token architecture (primitives + semantics), verified color system patterns, gold tonal scale derivation |
| FOUND-02 | File structure mirrors Shopify theme architecture (sections/, snippets/, assets/ pattern) for seamless future Liquid conversion | Shopify official docs confirm required dirs; vite.config.js rolldownOptions.input maps HTML entry points |
| FOUND-03 | All CSS classes use `hc-` namespace prefix to prevent collisions with Shopify theme globals | BEM naming with prefix convention established; Dawn uses plain CSS with BEM-like naming |
| FOUND-04 | Typography system uses premium font pairing (serif headings + sans-serif body) with FOUT prevention | Fontsource variable packages include font-display: swap; preload link tag pattern confirmed |
</phase_requirements>

---

## Summary

Phase 1 establishes the non-visual infrastructure that every subsequent phase builds on: a Vite 8 project scaffold, a two-tier CSS custom properties design token file, a Shopify-mirrored directory structure, and a typography system with FOUT prevention baked in. No visual components are built in this phase — only the foundations that make them possible.

The stack is completely determined by locked decisions from CONTEXT.md and CLAUDE.md. No technology choices remain open for this phase. The key research questions were: (1) how to structure the Vite 8 config for a multi-page vanilla HTML project, (2) how to design a token system that matches the luxury aesthetic, (3) exactly which Shopify directories are required vs optional, and (4) how to implement FOUT-free self-hosted fonts.

All four questions have HIGH confidence answers from official sources. The one remaining discretion item is DM Sans vs Inter — research recommends DM Sans based on its specific design as a high-legibility UI typeface with better editorial pairings against Playfair Display. Both ship as Fontsource variable font packages at version 5.2.8.

**Primary recommendation:** Scaffold with `npm create vite@latest` using the vanilla template, then immediately reorganize into Shopify-mirrored structure. Use the two-tier token pattern (primitives then semantics) in `assets/css/tokens.css`. Use `@fontsource-variable/playfair-display` and `@fontsource-variable/dm-sans` for zero-config self-hosted fonts with built-in `font-display: swap`.

---

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Vite | 8.0.3 | Dev server + production build | Rolldown bundler (Rust), 10–30x faster than prior versions; no-config vanilla JS MPA support; current ecosystem standard |
| GSAP | 3.14.2 | Animation (used from Phase 3 on) | Not used in Phase 1, but installed here so it's available globally |
| Lenis | 1.3.21 | Smooth scroll (used from Phase 3 on) | Not used in Phase 1, but installed here so it's available globally |
| Swiper.js | 12.1.3 | Carousel (used from Phase 5 on) | Not used in Phase 1, installed for completeness |

### Typography
| Package | Version | Purpose | Why |
|---------|---------|---------|-----|
| @fontsource-variable/playfair-display | 5.2.8 | Serif display heading font | Variable font, weights 400–900, font-display: swap built in, Latin subset only needed |
| @fontsource-variable/dm-sans | 5.2.8 | Sans-serif body font | Variable font, weights 100–700, designed for high-legibility at body sizes, pairs editorially with Playfair Display |

**Body font decision: DM Sans over Inter.** DM Sans is designed specifically for digital interfaces and small-size legibility. Its low-contrast geometric letterforms pair well editorially with Playfair Display's high-contrast serif drama — traditional/contemporary contrast that works for an upscale beauty brand. Inter is a strong alternative but has a more neutral tech personality. DM Sans has the slight warmth appropriate for a luxury beauty context.

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| @fontsource-variable (variable) | @fontsource (static weights) | Variable fonts are one file for all weights, smaller total payload |
| DM Sans | Inter | Inter is more neutral/tech; DM Sans has warmer, more editorial feel |
| Fontsource packages | Manual WOFF2 download + @font-face | Fontsource gives npm-managed updates, correct @font-face syntax, font-display: swap by default |

**Installation:**
```bash
# In project root after npm create vite@latest
npm install gsap lenis swiper
npm install @fontsource-variable/playfair-display @fontsource-variable/dm-sans
```

**Version verification (run on 2026-03-26, against npm registry):**
```
vite:                               8.0.3  (released 2026-03-12)
gsap:                               3.14.2
lenis:                              1.3.21  (note: 1.3.21, not 1.3.20 as previously noted in CLAUDE.md)
swiper:                             12.1.3
@fontsource-variable/playfair-display: 5.2.8
@fontsource-variable/dm-sans:          5.2.8
```

---

## Architecture Patterns

### Recommended Project Structure

This structure mirrors Shopify's theme architecture exactly. Development files live in `src/` and Vite builds into `dist/` which would map 1:1 to a Shopify theme upload.

```
haircompounds/                      ← project root
├── index.html                      ← Vite entry point (homepage)
├── vite.config.js                  ← Vite config with multi-page input
├── package.json
├── src/
│   ├── layout/                     ← Global page shells (→ Shopify layout/)
│   │   └── theme.html              ← Base HTML template / <head> shared structure
│   ├── sections/                   ← Page sections (→ Shopify sections/)
│   │   └── .gitkeep               ← Empty, populated in Phase 2+
│   ├── snippets/                   ← Reusable partials (→ Shopify snippets/)
│   │   └── .gitkeep
│   ├── templates/                  ← Page type templates (→ Shopify templates/)
│   │   ├── index.html              ← Homepage
│   │   ├── collection.html
│   │   ├── product.html
│   │   └── page.html
│   ├── assets/
│   │   ├── css/
│   │   │   ├── tokens.css          ← FOUND-01: CSS custom properties design tokens
│   │   │   ├── base.css            ← Reset + body/root styles
│   │   │   └── typography.css      ← Font imports + type scale
│   │   ├── js/
│   │   │   └── main.js             ← Vite entry JS (font imports + future init)
│   │   └── fonts/                  ← Static font files if NOT using Fontsource
│   └── config/                     ← Shopify theme settings schema placeholder
│       └── settings_schema.json
└── dist/                           ← Vite build output (maps to Shopify theme upload)
```

**Note on Vite entry points:** Vite needs HTML files at the root or discoverable via `rolldownOptions.input`. The cleanest pattern for a vanilla MPA is to keep HTML files at root level during dev (Vite serves from the project root) and configure the build output to mirror the expected structure.

### Pattern 1: Vite 8 Multi-Page Config

**What:** Configure Vite to treat multiple HTML files as independent entry points, each bundling its own JS/CSS.
**When to use:** Any vanilla HTML project with more than one page.

```javascript
// vite.config.js
// Source: https://vite.dev/guide/build#multi-page-app
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  root: '.',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    rolldownOptions: {
      input: {
        main:       resolve(import.meta.dirname, 'index.html'),
        collection: resolve(import.meta.dirname, 'collection.html'),
        product:    resolve(import.meta.dirname, 'product.html'),
        page:       resolve(import.meta.dirname, 'page.html'),
      },
    },
  },
})
```

**Note:** Vite 8 uses `rolldownOptions` (not `rollupOptions`) because Rolldown replaced Rollup. Existing `rollupOptions` configs are auto-converted, but new code should use `rolldownOptions`.

### Pattern 2: Two-Tier CSS Design Token System

**What:** Primitive tokens define raw values (never used directly in components). Semantic tokens alias primitives to functional roles (components reference only semantics).
**When to use:** Any design system that needs to remain maintainable across phases. Tier separation ensures one-line global rebrand.

```css
/* assets/css/tokens.css */
/* Source: https://penpot.app/blog/the-developers-guide-to-design-tokens-and-css-variables/ */

/* ============================================================
   TIER 1: PRIMITIVE TOKENS
   Raw values — never reference these directly in components.
   ============================================================ */
:root {
  /* Background primitives */
  --primitive-black-warm:    #1f1e1b;   /* D-01: primary dark background */
  --primitive-black-deep:    #161512;   /* deeper than primary, for overlays */

  /* Gold primitives — warm gold scale (derived from luxury gold analysis) */
  --primitive-gold-400:      #c9973a;   /* muted/subdued gold */
  --primitive-gold-500:      #c8943a;   /* base warm gold */
  --primitive-gold-600:      #b8831f;   /* hover state / darker gold */
  --primitive-gold-700:      #9e6e12;   /* active state / deep gold */
  --primitive-gold-200:      #e6c97a;   /* light gold / border highlight */

  /* Cream white primitives */
  --primitive-cream-100:     #f9f5ee;   /* warmest cream — D-03 primary text */
  --primitive-cream-200:     #e8e2d6;   /* muted cream — secondary text */
  --primitive-cream-300:     #c8bfaf;   /* faint cream — disabled / placeholder */

  /* Neutral primitives */
  --primitive-surface-1:     #2a2925;   /* card background, elevated surfaces */
  --primitive-surface-2:     #353330;   /* input backgrounds, subtle panels */
  --primitive-border:        #3d3b37;   /* dividers, borders */

  /* ============================================================
     TIER 2: SEMANTIC TOKENS
     Functional aliases — ALWAYS use these in component CSS.
     ============================================================ */

  /* Color — backgrounds */
  --color-bg-primary:        var(--primitive-black-warm);
  --color-bg-elevated:       var(--primitive-surface-1);
  --color-bg-input:          var(--primitive-surface-2);
  --color-bg-overlay:        var(--primitive-black-deep);

  /* Color — accent (gold) */
  --color-accent:            var(--primitive-gold-500);
  --color-accent-hover:      var(--primitive-gold-600);
  --color-accent-active:     var(--primitive-gold-700);
  --color-accent-muted:      var(--primitive-gold-400);
  --color-accent-border:     var(--primitive-gold-200);

  /* Color — text */
  --color-text-primary:      var(--primitive-cream-100);
  --color-text-secondary:    var(--primitive-cream-200);
  --color-text-muted:        var(--primitive-cream-300);
  --color-text-accent:       var(--primitive-gold-500);

  /* Color — borders */
  --color-border:            var(--primitive-border);
  --color-border-accent:     var(--primitive-gold-200);

  /* Typography — families */
  --font-display:            'Playfair Display Variable', Georgia, serif;
  --font-body:               'DM Sans Variable', system-ui, sans-serif;

  /* Typography — scale (Major Third: 1.25 ratio) */
  --text-xs:    0.64rem;   /*  ~10.2px */
  --text-sm:    0.8rem;    /*  ~12.8px */
  --text-base:  1rem;      /*   16px   */
  --text-md:    1.25rem;   /*   20px   */
  --text-lg:    1.563rem;  /*   25px   */
  --text-xl:    1.953rem;  /*   31.3px */
  --text-2xl:   2.441rem;  /*   39px   */
  --text-3xl:   3.052rem;  /*   48.8px */
  --text-4xl:   3.815rem;  /*   61px   */

  /* Typography — weights */
  --font-weight-light:       300;
  --font-weight-regular:     400;
  --font-weight-medium:      500;
  --font-weight-semibold:    600;
  --font-weight-bold:        700;

  /* Typography — line heights */
  --leading-tight:   1.15;
  --leading-snug:    1.35;
  --leading-normal:  1.55;
  --leading-relaxed: 1.75;

  /* Spacing scale (4px base) */
  --space-1:    0.25rem;  /*  4px */
  --space-2:    0.5rem;   /*  8px */
  --space-3:    0.75rem;  /* 12px */
  --space-4:    1rem;     /* 16px */
  --space-5:    1.25rem;  /* 20px */
  --space-6:    1.5rem;   /* 24px */
  --space-8:    2rem;     /* 32px */
  --space-10:   2.5rem;   /* 40px */
  --space-12:   3rem;     /* 48px */
  --space-16:   4rem;     /* 64px */
  --space-20:   5rem;     /* 80px */
  --space-24:   6rem;     /* 96px */
  --space-32:   8rem;     /* 128px */

  /* Layout */
  --container-max:   1440px;
  --container-inner: 1200px;

  /* Border radius */
  --radius-sm:   4px;
  --radius-md:   8px;
  --radius-lg:   12px;
  --radius-full: 9999px;

  /* Transitions */
  --transition-fast:    150ms ease;
  --transition-normal:  250ms ease;
  --transition-slow:    400ms ease;

  /* Z-index scale */
  --z-base:     0;
  --z-above:    10;
  --z-nav:      100;
  --z-modal:    1000;
  --z-toast:    9999;
}
```

### Pattern 3: CSS Namespace Convention (`hc-` prefix)

**What:** Every CSS class in this project is prefixed with `hc-`. This prevents any collision with Shopify Dawn's global class names when the static HTML is ported to Shopify Liquid.
**When to use:** Every single CSS class without exception.

```css
/* Correct — namespace applied */
.hc-nav { ... }
.hc-nav__item { ... }
.hc-nav__item--active { ... }
.hc-hero { ... }
.hc-hero__title { ... }
.hc-btn { ... }
.hc-btn--primary { ... }
.hc-btn--ghost { ... }

/* Wrong — no namespace, will collide with Shopify globals */
.nav { ... }
.hero { ... }
.btn { ... }
```

**BEM structure within the namespace:**
```
.hc-[block]
.hc-[block]__[element]
.hc-[block]--[modifier]
.hc-[block]__[element]--[modifier]
```

### Pattern 4: Self-Hosted Font Loading (FOUT-free)

**What:** Import Fontsource variable font CSS in the main JS entry; add `<link rel="preload">` for above-the-fold fonts in the `<head>`; use semantic font tokens in CSS.
**When to use:** All pages. The preload only targets fonts needed before first paint (headings and body visible in the viewport on load).

```javascript
// src/assets/js/main.js
// Source: fontsource.org/fonts/playfair-display/install
import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource-variable/dm-sans/wght.css';
import '../css/tokens.css';
import '../css/base.css';
import '../css/typography.css';
```

```html
<!-- In <head> of every page — preload the two woff2 files Vite will hash on build -->
<!-- Source: https://web.dev/articles/codelab-preload-web-fonts -->
<link
  rel="preload"
  href="/assets/playfair-display-latin-wght-normal.woff2"
  as="font"
  type="font/woff2"
  crossorigin
>
<link
  rel="preload"
  href="/assets/dm-sans-latin-wght-normal.woff2"
  as="font"
  type="font/woff2"
  crossorigin
>
```

**Important caveat on preload path:** Vite content-hashes filenames in the production build (e.g., `dm-sans-abc123.woff2`). The preload `href` in HTML will need to be updated after each build, OR the preload can be injected by a Vite plugin. For Phase 1 dev purposes, the preload works with unhashed dev-server paths. Track this as a known caveat for the Shopify handoff phase.

```css
/* assets/css/typography.css */
/* Font families via semantic tokens — no direct font name references in components */
body {
  font-family: var(--font-body);
  font-weight: var(--font-weight-regular);
  font-size: var(--text-base);
  line-height: var(--leading-normal);
  color: var(--color-text-primary);
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-display);
  font-weight: var(--font-weight-bold);
  line-height: var(--leading-tight);
  color: var(--color-text-primary);
}
```

### Pattern 5: Shopify-Compatible HTML Shell

**What:** A base HTML file with semantic structural regions — no content, just the skeleton that Shopify's `theme.liquid` would have.
**When to use:** Every page template.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hair & Compounds — Premium Wholesale Hair Extensions</title>

  <!-- Font preloads — must come before stylesheet link -->
  <link rel="preload" href="/assets/playfair-display-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/dm-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>

  <!-- Vite injects CSS/JS here in dev; build injects hashed bundle links -->
  <script type="module" src="/src/assets/js/main.js"></script>
</head>
<body class="hc-page">

  <!-- HEADER ZONE — Phase 2 nav slots here -->
  <header class="hc-site-header" role="banner">
    <!-- hc-nav section goes here -->
  </header>

  <!-- MAIN CONTENT — Phase 3+ sections slot here -->
  <main class="hc-main" id="main-content">
    <!-- Page sections go here -->
  </main>

  <!-- FOOTER ZONE — Phase 2 footer slots here -->
  <footer class="hc-site-footer" role="contentinfo">
    <!-- hc-footer section goes here -->
  </footer>

</body>
</html>
```

### Anti-Patterns to Avoid

- **Hardcoding hex values in component CSS:** Using `color: #c8943a` instead of `color: var(--color-accent)`. When the gold shade changes, every component needs updating. Always reference semantic tokens.
- **Using `--primitive-*` tokens in components:** Primitive tokens are for building the semantic layer only. Component CSS must reference `--color-*`, `--font-*`, `--space-*` semantics.
- **Skipping the namespace prefix on a single class:** One un-namespaced class can collide with Shopify's Dawn globals and silently break styling post-conversion. Zero exceptions.
- **Loading fonts from Google CDN:** Breaks GDPR compliance in some markets, introduces external dependency, and Shopify's asset pipeline expects all assets served from its CDN. Use Fontsource (npm-managed self-hosted) only.
- **Using `rollupOptions` in Vite 8 config:** Vite 8 uses Rolldown, the key is `rolldownOptions`. Old `rollupOptions` configs auto-convert, but new configs should use the correct key.
- **Placing Shopify-incompatible subdirectories:** Shopify's theme architecture explicitly states "subdirectories, other than the ones listed, aren't supported." Do not create arbitrary subdirectories inside `sections/`, `snippets/`, etc.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Font self-hosting | Manual WOFF2 download, hand-written `@font-face` | `@fontsource-variable/playfair-display` + `@fontsource-variable/dm-sans` | Fontsource handles subsetting, multiple weight variants, font-display: swap, and npm updates. Hand-rolled @font-face requires re-downloading files on font updates. |
| CSS reset | Custom reset stylesheet from scratch | Inline in `base.css` using modern CSS resets (`box-sizing: border-box`, `margin: 0`, `text-rendering`) | The project is too small for a full reset library but too complex to skip reset entirely — a minimal 20-line modern reset is the right scope. |
| Token naming | Ad-hoc variable names per component | Two-tier primitive + semantic system per Pattern 2 | Without a token hierarchy, Phase 3–7 components diverge on naming, making global rebrand impossible. |
| Multi-page HTML includes | Server-side includes or iframe includes for shared header/footer | Phase 1 uses standalone HTML shells; shared layout via copy-paste until Liquid conversion | Vite has no native HTML include system for vanilla projects. A Vite plugin (`vite-plugin-html-includes`) exists but adds complexity for Phase 1. Keep it simple now; Shopify Liquid handles includes natively. |

**Key insight:** The project's entire toolchain is already specified in CLAUDE.md. Phase 1's "don't hand-roll" risk is in the CSS token system — resist the temptation to create ad-hoc variables with component-scoped names instead of building the semantic abstraction layer once.

---

## Common Pitfalls

### Pitfall 1: Vite Serves `index.html` from Root, Not `src/`
**What goes wrong:** Developer puts `index.html` inside `src/` or a `templates/` subdirectory. Vite's dev server requires the HTML entry point to be discoverable from the project root. The MPA `rolldownOptions.input` paths must resolve to actual files Vite can find.
**Why it happens:** Confusion between "source code goes in `src/`" (true for JS/CSS) and "HTML entry points" (should be at project root or configured explicitly).
**How to avoid:** Keep all HTML page files at the project root level (or configure absolute paths in `rolldownOptions.input`). CSS and JS imports live inside `src/`.
**Warning signs:** `404 Not Found` errors when navigating to pages in dev mode.

### Pitfall 2: Fontsource Woff2 File Paths Differ Between Dev and Production Build
**What goes wrong:** `<link rel="preload">` paths work in dev server but break after `npm run build` because Vite content-hashes asset filenames (e.g., `dm-sans-latin-wght-normal.woff2` becomes `dm-sans-latin-wght-normal-Cx7HpaUr.woff2`).
**Why it happens:** Vite's asset fingerprinting is a feature (cache busting), but static HTML preload hints cannot predict the hash.
**How to avoid:** In Phase 1, accept that preload hints won't survive the production build — the fonts still load correctly via the CSS `@font-face` rule in the Fontsource package. The FOUT prevention is achieved by the browser's early discovery of the font via the stylesheet, not the preload. Flag this for the Shopify handoff phase where all assets are served from Shopify's CDN with its own fingerprinting.
**Warning signs:** CLS (Cumulative Layout Shift) on first load in production build preview. Run `vite preview` and check Network tab for font load timing.

### Pitfall 3: CSS Token Scope Creep — Components Using Primitives Directly
**What goes wrong:** Developer skips the semantic layer and writes `color: var(--primitive-gold-500)` in a component. Later, when the gold tones need to adjust for a new brand direction, every component that referenced the primitive must be updated individually.
**Why it happens:** The primitive name seems more intuitive in the moment ("I want the gold color") than the semantic name ("I want the accent color").
**How to avoid:** Document the rule explicitly in a CSS comment at the top of `tokens.css`: "Component CSS must ONLY reference `--color-*`, `--font-*`, `--space-*` semantic tokens." Primitives are namespaced `--primitive-*` specifically to make accidental direct use visually obvious during code review.
**Warning signs:** `grep -r "\-\-primitive-" src/` finds matches outside `tokens.css`.

### Pitfall 4: Missing `crossorigin` on Font Preload Link
**What goes wrong:** The `<link rel="preload">` for fonts is silently ignored by the browser. The font loads late, causing FOUT.
**Why it happens:** Font fetches are cross-origin even when self-hosted (because they're treated as anonymous CORS requests by the browser's font loader).
**How to avoid:** Always include the bare `crossorigin` attribute (no value needed) on every `<link rel="preload" as="font">` tag.
**Warning signs:** Browser console shows the preload resource was fetched but not used, or a duplicate font request appears in the Network tab.

### Pitfall 5: Shopify Sub-Directory Restriction
**What goes wrong:** A file placed in `sections/partials/header-nav.liquid` or `snippets/icons/arrow.liquid` is invisible to Shopify — it silently ignores files in non-standard subdirectories.
**Why it happens:** Developers assume Shopify's filesystem is flexible like a normal web server.
**How to avoid:** All files in `sections/`, `snippets/`, and `templates/` must be flat (no subdirectories). Use filename prefixes for organization: `hc-header-nav.liquid`, `hc-header-search.liquid`, not `header/nav.liquid`, `header/search.liquid`.
**Warning signs:** Shopify theme check returns file-not-found errors that don't match local file paths.

---

## Code Examples

Verified patterns from official sources:

### Vite 8 Multi-Page Config
```javascript
// vite.config.js
// Source: https://vite.dev/guide/build#multi-page-app
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    outDir: 'dist',
    rolldownOptions: {
      input: {
        main:       resolve(import.meta.dirname, 'index.html'),
        collection: resolve(import.meta.dirname, 'collection.html'),
        product:    resolve(import.meta.dirname, 'product.html'),
        page:       resolve(import.meta.dirname, 'page.html'),
      },
    },
  },
})
```

### @font-face Generated by Fontsource Variable Package
```css
/* This is what @fontsource-variable/playfair-display generates. */
/* Source: fontsource.org/fonts/playfair-display/install */
@font-face {
  font-family: 'Playfair Display Variable';
  font-style: normal;
  font-display: swap;
  font-weight: 400 900;
  src: url('./files/playfair-display-latin-wght-normal.woff2') format('woff2-variations');
}

/* DM Sans Variable */
@font-face {
  font-family: 'DM Sans Variable';
  font-style: normal;
  font-display: swap;
  font-weight: 100 1000;
  src: url('./files/dm-sans-latin-wght-normal.woff2') format('woff2-variations');
}
```

### Preload Link Tag (Required Attributes)
```html
<!-- Source: https://web.dev/articles/codelab-preload-web-fonts -->
<!-- All three attributes are required: as, type, crossorigin -->
<link
  rel="preload"
  href="/assets/playfair-display-latin-wght-normal.woff2"
  as="font"
  type="font/woff2"
  crossorigin
>
```

### Token Usage in Component CSS (Correct Pattern)
```css
/* Correct — semantic tokens only in component CSS */
.hc-btn {
  background-color: transparent;
  border: 1px solid var(--color-accent-border);
  color: var(--color-accent);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  padding: var(--space-3) var(--space-6);
  border-radius: var(--radius-sm);
  transition: background-color var(--transition-fast),
              border-color var(--transition-fast),
              color var(--transition-fast);
}

.hc-btn:hover {
  background-color: var(--color-accent-hover);
  border-color: var(--color-accent-hover);
  color: var(--color-bg-primary);
}

/* Wrong — primitive token referenced in component */
.hc-btn {
  color: var(--primitive-gold-500); /* BAD: breaks on gold palette change */
}
```

---

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Sass variables for design tokens | CSS custom properties on `:root` | 2022–2023 | Runtime theming, JS access, no build step needed |
| Static font weights (multiple @font-face rules) | Variable fonts (single woff2 for all weights) | 2020–2022 | Fewer requests, smoother intermediate weights, smaller total payload |
| Google Fonts CDN `<link>` | Self-hosted via Fontsource npm | 2021–2023 | GDPR compliance, no external DNS lookup, works in offline/Shopify context |
| `rollupOptions` in Vite config | `rolldownOptions` in Vite 8 | 2026-03-12 (Vite 8 release) | Rolldown replaces Rollup as bundler. Old key still works via compat layer. |
| `esbuild` internal Vite bundler | Rolldown (Rust-based) | 2026-03-12 (Vite 8 release) | 10–30x faster builds. No config change needed. |

**Deprecated/outdated:**
- `import.meta.env.__dirname`: Replaced by `import.meta.dirname` in Node.js 21.2+ (used in Vite 8 multi-page config examples)
- AOS (Animate on Scroll): Last meaningful release 2020 — not being used; GSAP is the choice
- Google Fonts `<link rel="stylesheet">`: Eliminated from this project per CLAUDE.md

---

## Open Questions

1. **Production build font preload path**
   - What we know: Fontsource WOFF2 paths are content-hashed by Vite on build, making static preload `href` values incorrect after build
   - What's unclear: Whether this will cause visible FOUT in production QA (`vite preview`) before Shopify handoff
   - Recommendation: Accept for Phase 1 (dev server has no hashing). Add to Phase 7 checklist to validate with `vite preview`. Shopify handles CDN delivery and the preload can be regenerated by Liquid.

2. **HTML include strategy for shared header/footer in multi-page dev**
   - What we know: Vite has no native HTML include/partial system for vanilla projects. A `vite-plugin-html-includes` plugin exists but adds setup cost.
   - What's unclear: Whether copy-paste HTML across 4 page templates is acceptable friction for Phase 1
   - Recommendation: Use copy-paste for Phase 1 (4 pages). The header/footer are empty structural zones at this stage — duplication cost is low. Revisit if the shared layout grows complex.

---

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Vite dev server, npm | Yes | v22.19.0 | — |
| npm | Package installation | Yes | 10.9.3 | — |
| Git | Version control | Yes | 2.51.0 | — |
| Vite 8 | Build + dev server | Not yet installed | 8.0.3 on npm | — (must be installed) |
| Shopify CLI | Shopify theme upload | Not installed | — | Not needed for Phase 1 (static mock only) |

**Node.js version vs. Vite 8 requirement:** Vite 8 requires Node.js 20.19+ or 22.12+. Node v22.19.0 is installed — satisfies both constraints.

**Missing dependencies with no fallback:**
- None — all Phase 1 dependencies are npm packages that will be installed as part of the scaffold task.

**Missing dependencies with fallback:**
- Shopify CLI: Not needed until the Shopify handoff phase (outside v1 scope per REQUIREMENTS.md). No action required.

---

## Validation Architecture

### Test Framework

Phase 1 is a build-tooling and static file scaffold phase. There is no runtime JavaScript logic to unit-test. Validation for this phase is visual inspection and build verification rather than automated assertions.

| Property | Value |
|----------|-------|
| Framework | None (no JS logic to test in Phase 1) |
| Config file | None required |
| Quick run command | `npx vite build && echo "Build OK"` |
| Full suite command | `npx vite build && npx vite preview` (visual inspection) |

### Phase Requirements to Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| FOUND-01 | Browser shows correct dark background (#1f1e1b) and gold accent from CSS custom properties — no hardcoded hex in component files | Visual / grep | `grep -r "#[0-9a-fA-F]\{3,6\}" src/assets/css/ --include="*.css" --exclude="tokens.css"` (expect 0 results) | N/A (command-based) |
| FOUND-02 | Directory structure has sections/, snippets/, assets/, layout/ mirroring Shopify | File existence | `ls src/sections src/snippets src/assets src/layout 2>&1` | N/A (command-based) |
| FOUND-03 | All CSS classes carry hc- prefix | Grep | `grep -rE "^\s+\.[^h][^c]" src/assets/css/ --include="*.css"` (expect 0 results outside tokens.css) | N/A (command-based) |
| FOUND-04 | Headings render in Playfair Display, body in DM Sans, no FOUT on page load | Visual / build check | `npx vite build` must succeed; then open index.html in browser and verify font rendering | N/A (visual) |

### Sampling Rate
- **Per task commit:** `npx vite build` (verifies no broken imports)
- **Per wave merge:** `npx vite build && npx vite preview` (verify visual rendering)
- **Phase gate:** All four FOUND requirements pass visual inspection before `/gsd:verify-work`

### Wave 0 Gaps
- [ ] No test files needed — Phase 1 validation is structural/visual
- [ ] `package.json` does not yet exist — must be created in Wave 0 scaffold task
- [ ] `vite.config.js` does not yet exist — created in Wave 0

---

## Project Constraints (from CLAUDE.md)

| Directive | Category | Impact on Phase 1 |
|-----------|----------|--------------------|
| Tech stack: HTML, CSS, JavaScript only | Hard constraint | No TypeScript, no framework code |
| Compatible: Chrome, Safari, Firefox, Edge | Compatibility | Use only CSS custom properties (universal support) |
| Performance: 60fps animations | Animation | Not applicable Phase 1; tokens must support GSAP integration in Phase 3+ |
| Branding: Dark backgrounds + gold/champagne accents | Design | `#1f1e1b` background, warm gold token scale derived |
| Animation style: Smooth scroll-triggered, not dramatic | Animation | Not applicable Phase 1 |
| Vite 8.0.3 | Build | Locked version, use `rolldownOptions` not `rollupOptions` |
| GSAP 3.14.2 + ScrollTrigger | Animation | Install in Phase 1 even if unused until Phase 3 |
| Lenis 1.3.21 | Smooth scroll | Install in Phase 1 |
| Swiper 12.1.3 | Carousel | Install in Phase 1 |
| Vanilla CSS with custom properties | CSS | No Tailwind, no Sass, no CSS modules |
| Self-hosted fonts via @font-face | Typography | Fontsource npm packages, not Google Fonts CDN |
| No Bootstrap | Rejected | Do not reference or install |
| No Tailwind | Rejected | Do not reference or install |
| No jQuery | Rejected | Do not reference or install |
| No TypeScript | Rejected | Vanilla JS with JSDoc comments if type hints needed |
| BEM-like CSS naming | Convention | All classes: `hc-[block]__[element]--[modifier]` |
| Shopify theme structure | Architecture | `sections/`, `snippets/`, `assets/`, `layout/` directories |
| GSD workflow: edit via `/gsd:execute-phase` | Process | Enforced at orchestration level, not at implementation |

---

## Sources

### Primary (HIGH confidence)
- [Vite 8 Announcement](https://vite.dev/blog/announcing-vite8) — confirmed version 8.0.3, release 2026-03-12, Node.js 22.12+ requirement, Rolldown bundler
- [Vite Multi-Page App Guide](https://vite.dev/guide/build#multi-page-app) — confirmed `rolldownOptions.input` syntax with `import.meta.dirname`
- [Shopify Theme Architecture](https://shopify.dev/docs/storefronts/themes/architecture) — confirmed required/optional directories, flat file constraint for sections/snippets
- [Fontsource Playfair Display](https://fontsource.org/fonts/playfair-display/install) — confirmed install command, import syntax, @font-face output with font-display: swap, weight range 400–900
- [Fontsource DM Sans](https://fontsource.org/fonts/dm-sans/install) — confirmed install command, import syntax, weight range 100–1000
- [web.dev Font Preloading Codelab](https://web.dev/articles/codelab-preload-web-fonts) — confirmed three required attributes on preload link tag (as, type, crossorigin)
- [web.dev Font Best Practices](https://web.dev/articles/font-best-practices) — confirmed font-display: swap guidance, preload strategy
- npm registry (verified 2026-03-26): vite@8.0.3, gsap@3.14.2, lenis@1.3.21, swiper@12.1.3, @fontsource-variable/*@5.2.8

### Secondary (MEDIUM confidence)
- [penpot.app Design Tokens Guide](https://penpot.app/blog/the-developers-guide-to-design-tokens-and-css-variables/) — two-tier token architecture, primitive vs semantic separation
- [FontFYI DM Sans Guide](https://fontfyi.com/blog/dm-sans-font-guide/) — DM Sans personality analysis, Playfair Display pairing recommendation
- [web.dev CSS Custom Properties Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties) — MDN official, token system patterns

### Tertiary (LOW confidence)
- Gold hex values derived from: [color-hex.com 24K palette](https://www.color-hex.com/color-palette/2799) and [color-name.com luxury gold](https://www.color-name.com/luxury-gold.color) — exact tonal scale is Claude's derivation from color theory; planner should flag for visual design review

---

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — all versions verified against npm registry on 2026-03-26
- Architecture: HIGH — Shopify dirs from official docs; Vite MPA config from official docs
- Font loading patterns: HIGH — official web.dev + Fontsource docs
- Token system structure: HIGH — two-tier pattern is industry standard per multiple sources
- Gold color tonal scale: MEDIUM — hex values derived from color analysis, not from an official H&C brand guide. Visual review required before Phase 3.

**Research date:** 2026-03-26
**Valid until:** 2026-04-26 for stack versions (npm registry can change). Color tokens are stable (design decision, not library). Shopify architecture is stable (changes rarely).
