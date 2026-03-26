# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Hugo's H&C Website — project is in early initialization stage with no source code yet.

## Tooling

- GSD (Get Shit Done) workflow plugin is installed in `.claude/get-shit-done/`
- Use `/gsd:help` to see available GSD workflow commands

<!-- GSD:project-start source:PROJECT.md -->
## Project

**Hair & Compounds Website Redesign**

A complete visual redesign of haircompounds.com — the #1 wholesale hair extension supplier site. The redesign replaces the current outdated, static Shopify theme with a premium, motion-rich experience built as clean HTML/CSS/JS that can be ported to Shopify Liquid templates via the Shopify CLI. Target audience is salon owners, independent stylists, and resellers.

**Core Value:** The site must make Hair & Compounds feel like the premium, trustworthy wholesale supplier it is — visitors should immediately feel they're dealing with a high-end, professional brand and be able to browse and understand the product catalog effortlessly.

### Constraints

- **Tech stack**: HTML, CSS, JavaScript — must be cleanly structured for future Shopify Liquid conversion
- **Compatibility**: Must work on modern browsers (Chrome, Safari, Firefox, Edge)
- **Performance**: Animations must be smooth (60fps), no heavy frameworks that slow page load
- **Branding**: Dark backgrounds with gold/champagne accents — luxury beauty aesthetic
- **Animation style**: Smooth scroll-triggered animations (parallax, fade-in, slide-in), subtle hover states — not over-the-top 3D or dramatic transitions
<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->
## Technology Stack

## Recommended Stack
### Build Tooling
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Vite | 8.0.3 (stable, released 2026-03-12) | Dev server + production build | Hot module replacement, instant dev server, no framework required. Outputs plain HTML/CSS/JS. Rolldown bundler (Rust-based) delivers 10–30x faster builds than prior versions. The current ecosystem standard — Vite 6 is outdated. |
- Live Server (VS Code extension): Fine for zero-setup demos, but no asset bundling, no CSS pre-processing, no cache-busting hashes on output files.
- BrowserSync: Dev-only, no build pipeline — leaves you with unbundled assets that won't match Shopify's asset pipeline expectations.
- Webpack: Vastly more complex configuration for zero additional benefit on a vanilla JS project.
### Animation — Core
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| GSAP | 3.14.2 (current stable) | Scroll-triggered animations, timeline sequences, parallax, hover states | Industry standard for complex scroll animations. Entire library — including all plugins (ScrollTrigger, SplitText, DrawSVG, Flip, Draggable) — is 100% free for commercial use since Webflow's 2024 acquisition. 60fps guaranteed via optimised RAF loop. |
| GSAP ScrollTrigger | (bundled with GSAP 3.14.2) | Trigger animations based on scroll position; parallax; pin sections | Far more capable than IntersectionObserver for position-aware animations (fade-in at entry, scrub between two scroll positions, pin hero panels). 48KB gzipped — acceptable given the project's animation requirements. |
- **CSS Scroll-Driven Animations (native):** Browser support is still incomplete as of 2026 (Safari lags). Cannot do complex timeline sequences. Not viable for a production-grade premium feel.
- **IntersectionObserver + CSS:** Sufficient for simple fade-in-on-scroll reveals, but cannot do parallax scrubbing, staggered sequences, or position-relative animation between scroll points. Use *alongside* GSAP for performance-critical simple reveals only.
- **Motion (Framer Motion):** React-only. Introduces a full React dependency for a vanilla JS project. Rejected.
- **AOS (Animate on Scroll):** Abandoned library. Last meaningful release 2020. Rejected.
### Smooth Scrolling
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Lenis | 1.3.20 (current stable) | Buttery momentum-based smooth scroll | 3KB bundle. Standardises scroll momentum across browsers. Integrates natively with GSAP's ScrollTrigger (pass Lenis's scroll values to ScrollTrigger's `scrollerProxy`). Industry choice for premium/luxury sites. |
- **ScrollSmoother (GSAP):** Now free, but heavier and wraps the DOM in a specific structure that complicates Shopify Liquid conversion. Lenis is framework-agnostic with zero DOM wrapping.
- **Native browser smooth-scroll CSS:** No momentum, no control, no GSAP integration.
- **Locomotive Scroll:** Heavier, less actively maintained than Lenis. Lenis is the current community standard.
### Image Carousel / Slider
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Swiper.js | 12.1.3 (current stable) | Product image gallery on PDP, collection hero sliders | Best-in-class touch slider. Vanilla JS compatible (no React dependency). Mobile-first with swipe gestures. 3,369+ npm dependents. Modular — import only what you use. |
- **Splide:** Good alternative, but smaller ecosystem and less battle-tested on mobile.
- **Glide.js:** Lighter but lacks touch momentum that luxury sites require.
- **Custom CSS scroll snap:** No navigation controls, no keyboard support, no lazy loading. Fine for MVP deferral but Swiper is standard.
### CSS Architecture
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Vanilla CSS with Custom Properties | CSS3 / native | Design tokens, theming, component styles | CSS custom properties are the 2025–2026 standard for theming. Define a single `:root` token layer (colors, spacing, typography) and Shopify's Liquid can override them via `{% style %}` tags without touching CSS files. Zero build dependency. |
- Tailwind v4 utility classes generate class names (`bg-gold-400`, `text-sm`) that are meaningless during Shopify Liquid conversion — you end up removing and rewriting class lists.
- Requires a build pipeline inside Shopify's theme, which adds complexity (two terminal processes: Tailwind watcher + Shopify CLI).
- Luxury e-commerce aesthetics require highly customised, named component styles — `hero__title`, `product-card__price` — not utility composition.
- The Shopify Dawn reference theme uses plain CSS with BEM-like naming. This keeps the porting mental model consistent.
### CSS Naming Convention
### Typography
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Google Fonts (self-hosted via @font-face) | — | Brand typography: serif display + clean sans | Load fonts as static assets via Vite, not via `<link>` to Google CDN. Eliminates render-blocking external request, works offline, and survives Shopify's asset pipeline. For a luxury brand: Playfair Display (display headings) + DM Sans or Inter (body). |
- External request adds latency.
- Shopify themes should serve all assets from Shopify CDN (via `/assets/`).
- Privacy regulations (GDPR) require user consent for third-party font tracking in some markets.
### Supporting Utilities
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `npm run build` → Vite | 8.0.3 | Bundle and fingerprint CSS/JS for Shopify `/assets/` | Every production deploy |
| `vite preview` | 8.0.3 | Serve production build locally for final QA | Before Shopify handoff |
| Swiper.js (modular imports) | 12.1.3 | Import only `Navigation`, `Pagination`, `A11y` modules | PDP and hero carousel only |
| GSAP `gsap.matchMedia()` | 3.14.2 | Disable/modify animations for `prefers-reduced-motion` | All animated sections |
## What NOT to Use
| Rejected Technology | Reason |
|---------------------|--------|
| Bootstrap | Class-naming collision with Shopify's built-in classes. Opinionated grid system fights Shopify's section model. The current site already uses Bootstrap — this redesign intentionally moves away from it. |
| React / Vue / Svelte | Zero benefit for a static mockup. Adds compilation step and framework abstraction that makes Liquid conversion harder, not easier. |
| jQuery | Shopify Dawn has zero jQuery dependency. No modern browser requires it. 87KB of dead weight. |
| Locomotive Scroll | Less actively maintained than Lenis. Heavier DOM wrapping complicates Liquid conversion. |
| Anime.js | GSAP is strictly superior for scroll-triggered work. Anime.js has no ScrollTrigger equivalent. |
| AOS (Animate on Scroll) | Effectively abandoned (last meaningful update 2020). |
| Webpack | Configuration complexity entirely disproportionate to a vanilla JS project. Vite supersedes it. |
| Tailwind CSS | See CSS Architecture section above. Utility classes are hostile to the Shopify Liquid conversion workflow. |
| TypeScript | Adds a compilation layer with no runtime benefit for a static mockup. Vanilla JS with JSDoc comments gives type hints without the build complexity. |
## Alternatives Considered
| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| Build tool | Vite 8 | Webpack 5 | Vite is faster, simpler config, better DX for vanilla JS |
| Scroll animation | GSAP + ScrollTrigger | CSS Scroll-Driven Animations | Browser support gaps (Safari), limited to CSS-expressible animations |
| Smooth scroll | Lenis | ScrollSmoother (GSAP) | ScrollSmoother wraps DOM, complicates Liquid structure |
| Carousel | Swiper.js | Splide | Swiper has larger ecosystem and better touch momentum |
| CSS architecture | Vanilla CSS + custom properties | Tailwind CSS v4 | Tailwind class soup is hostile to Liquid conversion |
| Font loading | Self-hosted @font-face | Google Fonts CDN | CDN introduces external request, GDPR risk, and breaks Shopify asset pipeline |
| Simple reveals | IntersectionObserver (native) | GSAP for everything | Use IO for basic fade-in-on-scroll, reserve GSAP for complex sequences |
## Installation
# Scaffold vanilla JS project
# Core animation stack
# Carousel
# Dev dependencies
## Confidence Assessment
| Technology | Confidence | Source | Notes |
|------------|------------|--------|-------|
| GSAP 3.14.2 | HIGH | gsap.com/docs/v3/ official documentation | Version confirmed from official docs |
| GSAP free commercial use | HIGH | gsap.com/pricing/ + Webflow blog | Webflow acquisition removed all paid tiers in 2024 |
| Lenis 1.3.20 | HIGH | npmjs.com/package/lenis (verified 3 days ago) | Current stable, @studio-freight namespace deprecated |
| Vite 8.0.3 | HIGH | vite.dev/blog/announcing-vite8 + npm (released 2026-03-12) | Current stable, Vite 6 is outdated |
| Swiper 12.1.3 | HIGH | npmjs.com/package/swiper (verified 2 days ago) | Current stable |
| CSS custom properties for theming | HIGH | MDN + CSS-Tricks + Shopify Dawn reference | Industry standard since 2022, no alternatives recommended |
| Shopify section/snippet structure | HIGH | shopify.dev/docs/storefronts/themes/architecture | Official Shopify documentation |
| Anti-Tailwind rationale | MEDIUM | Shopify community forums + Dawn theme source | Dawn uses plain CSS; community reports build pipeline friction |
## Sources
- [GSAP Documentation v3](https://gsap.com/docs/v3/) — confirmed version 3.14.2
- [GSAP Pricing](https://gsap.com/pricing/) — confirmed 100% free post-Webflow acquisition
- [GSAP ScrollTrigger Docs](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [Vite 8.0 Release Announcement](https://vite.dev/blog/announcing-vite8) — stable 2026-03-12
- [lenis on npm](https://www.npmjs.com/package/lenis) — version 1.3.20
- [Swiper on npm](https://www.npmjs.com/package/swiper) — version 12.1.3
- [Shopify Theme Architecture](https://shopify.dev/docs/storefronts/themes/architecture)
- [Shopify Sections](https://shopify.dev/docs/storefronts/themes/architecture/sections)
- [Webflow makes GSAP free](https://webflow.com/blog/gsap-becomes-free)
- [Dawn Theme GitHub](https://github.com/Shopify/dawn)
- [CSS Custom Properties Guide 2025](https://www.frontendtools.tech/blog/css-variables-guide-design-tokens-theming-2025)
- [Lenis GitHub](https://github.com/darkroomengineering/lenis)
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd:quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd:debug` for investigation and bug fixing
- `/gsd:execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->

<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd:profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
