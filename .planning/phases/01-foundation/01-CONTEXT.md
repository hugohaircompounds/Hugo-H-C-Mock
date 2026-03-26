# Phase 1: Foundation - Context

**Gathered:** 2026-03-26
**Status:** Ready for planning

<domain>
## Phase Boundary

Design token system (CSS custom properties for colors, typography, spacing), Vite 8 build tooling, Shopify-mirror file structure (`sections/`, `snippets/`, `assets/`, `layout/`), and a global HTML page shell with structural regions ready for Phase 2 components. No visual components — only the infrastructure every subsequent phase builds on.

</domain>

<decisions>
## Implementation Decisions

### Color Palette
- **D-01:** Dark background color is `#1f1e1b` — use as the primary background token
- **D-02:** Primary accent is warm gold — derive exact hex and tonal variations (hover, muted, border, active states)
- **D-03:** Secondary color is cream white — for body text, headings on dark backgrounds, and high-contrast elements

### Typography
- **D-04:** Heading typeface is Playfair Display (serif), self-hosted via @font-face
- **D-05:** Body typeface confirmed from suggested pairing — DM Sans or Inter, Claude picks the final choice
- **D-06:** Font weight range and type scale are Claude's discretion — ensure FOUT prevention with `font-display: swap` and preload

### File Structure
- **D-07:** Strict 1:1 mirror of Shopify theme architecture — `sections/`, `snippets/`, `assets/`, `layout/` directories must exist and serve the same organizational purpose as in a Shopify theme
- **D-08:** All CSS classes carry the `hc-` namespace prefix (per FOUND-03)

### Base Page Template
- **D-09:** Global HTML shell includes structural regions: header zone, main content area, footer zone — empty but marked up and ready for Phase 2 components to drop in
- **D-10:** Design tokens loaded globally via a single CSS custom properties file on `:root`

### Claude's Discretion
- Number of warm gold accent tones (enough for hover, border, muted, and active states)
- Final body font choice between DM Sans and Inter
- Font weight range and typographic scale
- Spacing/sizing scale values
- Any additional utility tokens needed for the design system

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Specs
- `.planning/PROJECT.md` — Core value, constraints, branding direction, out-of-scope items
- `.planning/REQUIREMENTS.md` — FOUND-01 through FOUND-04 define this phase's acceptance criteria
- `.planning/ROADMAP.md` §Phase 1 — Goal, dependencies, success criteria

### Technology Stack
- `CLAUDE.md` §Technology Stack — Vite 8, GSAP, Lenis, Swiper, vanilla CSS with custom properties, self-hosted fonts. Full version pins and rationale.
- `CLAUDE.md` §What NOT to Use — Rejected technologies and reasons (Bootstrap, Tailwind, jQuery, etc.)

### External References
- [Shopify Theme Architecture](https://shopify.dev/docs/storefronts/themes/architecture) — Canonical reference for sections/snippets/assets/layout structure
- [Dawn Theme GitHub](https://github.com/Shopify/dawn) — Reference implementation for Shopify file conventions

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- None — greenfield project, no existing code

### Established Patterns
- None yet — this phase establishes the patterns all subsequent phases follow

### Integration Points
- Vite dev server serves all pages during development
- `npm run build` outputs production-ready assets to a dist/ folder
- File structure must allow future Shopify CLI to slot files without renaming

</code_context>

<specifics>
## Specific Ideas

- Dark background `#1f1e1b` is a warm near-black (not cool/blue-black) — the gold accents should feel cohesive with this warm base
- "Luxury beauty aesthetic" is the north star — tokens should enable that feel across all phases
- Cream white (not pure `#fff`) for text to maintain the warm, premium tone

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 01-foundation*
*Context gathered: 2026-03-26*
