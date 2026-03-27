# Phase 3: Homepage - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-03-27
**Phase:** 03-homepage
**Areas discussed:** Hero presentation, Collection browsing grid, Testimonials format, Lookbook / editorial section

---

## Hero Presentation

### Hero Visual

| Option | Description | Selected |
|--------|-------------|----------|
| Full-bleed photo | Single high-res image of styled hair extensions, dark/moody tone, parallax scroll effect | ✓ |
| Hero slider / carousel | 2-3 rotating slides with Swiper.js, auto-advances with manual navigation | |
| Background video loop | Short ambient video with dark overlay, muted autoplay, falls back to static image | |

**User's choice:** Full-bleed photo
**Notes:** None

### Hero CTA

| Option | Description | Selected |
|--------|-------------|----------|
| Scroll to collections | Smooth-scrolls to collection grid section on same page | ✓ |
| Link to collection page | Navigates to /collection.html | |
| Link to contact / quote | Navigates to /contact.html for wholesale inquiry | |

**User's choice:** Scroll to collections
**Notes:** None

### Hero Height

| Option | Description | Selected |
|--------|-------------|----------|
| Full viewport (100vh) | Maximum visual impact, visitor scrolls to see rest | ✓ |
| Tall but not full (80vh) | Shows sliver of next section | |
| You decide | Claude picks | |

**User's choice:** Full viewport (100vh)
**Notes:** None

### Hero Copy Direction

| Option | Description | Selected |
|--------|-------------|----------|
| Premium positioning | Headline emphasizing quality/luxury, subline about premium sourcing | ✓ |
| Trust & credibility | Headline emphasizing track record, subline about salon partnerships | |
| You decide | Claude writes the copy direction | |

**User's choice:** Premium positioning
**Notes:** None

---

## Collection Browsing Grid

### Grid Type

| Option | Description | Selected |
|--------|-------------|----------|
| Category cards | One card per collection TYPE, links to filtered collection page | ✓ |
| Product cards from snippet | Reuse existing product card snippet for individual products | |
| Both: categories + featured | Two sections — category grid then featured products row | |

**User's choice:** Category cards
**Notes:** None

### Grid Columns

| Option | Description | Selected |
|--------|-------------|----------|
| 3 columns | 3 per row on desktop, 2 on tablet, 1 on mobile | ✓ |
| 4 columns | 4 per row on desktop, 2 on tablet, 1 on mobile | |
| You decide | Claude picks based on extension type count | |

**User's choice:** 3 columns
**Notes:** None

### Card Content

| Option | Description | Selected |
|--------|-------------|----------|
| Image + name only | Clean and minimal, styled photo with collection name | ✓ |
| Image + name + short description | Adds one-line tagline under name | |
| Image + name + product count | Shows number of products in collection | |

**User's choice:** Image + name only
**Notes:** None

### Card Aspect Ratio

| Option | Description | Selected |
|--------|-------------|----------|
| Square 1:1 | Equal width/height, distinct from 3:4 product cards | ✓ |
| Wide 16:9 | Landscape, more cinematic | |
| Portrait 3:4 | Same as product cards | |

**User's choice:** Square 1:1
**Notes:** None

---

## Testimonials Format

### Layout

| Option | Description | Selected |
|--------|-------------|----------|
| Carousel / slider | Swiper.js carousel, one testimonial visible at a time, dot indicators | ✓ |
| Static grid | 3 testimonials visible in a row, all shown at once | |
| Single featured quote | One large prominent testimonial with decorative quotation marks | |

**User's choice:** Carousel / slider
**Notes:** None

### Photos

| Option | Description | Selected |
|--------|-------------|----------|
| No photos | Text-only with name and salon affiliation, decorative quotation marks | ✓ |
| Small avatar photos | Circular headshot next to name | |
| You decide | Claude picks | |

**User's choice:** No photos
**Notes:** None

### Count

| Option | Description | Selected |
|--------|-------------|----------|
| 4-5 testimonials | Enough to feel credible, good balance for mock | ✓ |
| 3 testimonials | Minimal, quick to cycle | |
| You decide | Claude picks | |

**User's choice:** 4-5 testimonials
**Notes:** None

---

## Lookbook / Editorial Section

### Format

| Option | Description | Selected |
|--------|-------------|----------|
| Asymmetric image grid | Large hero image + 2-3 smaller images, staggered magazine layout | ✓ |
| Full-width image row | 3-4 full-width banner images stacked vertically | |
| Swiper image carousel | Horizontal carousel of editorial images | |

**User's choice:** Asymmetric image grid
**Notes:** None

### Message

| Option | Description | Selected |
|--------|-------------|----------|
| Finished styling results | Women wearing H&C extensions in professional salon settings | ✓ |
| Before/after transformations | Side-by-side showing natural hair vs extensions applied | |
| You decide | Claude picks editorial direction | |

**User's choice:** Finished styling results
**Notes:** None

### Heading / CTA

| Option | Description | Selected |
|--------|-------------|----------|
| Section heading + "View Gallery" link | Gold heading with subtle text link to future gallery page | ✓ |
| Images only, no heading/CTA | Pure visual, no text overlay | |
| You decide | Claude picks treatment | |

**User's choice:** Section heading + "View Gallery" link
**Notes:** None

---

## Claude's Discretion

- Hero brand statement exact copy (within "premium positioning" direction)
- Parallax scroll speed/intensity
- Collection type images (placeholder SVGs or gradient fills for mock)
- Testimonial quote content (realistic mock text for salon owners)
- Lookbook image placeholder treatment
- Exact spacing between sections
- Mobile adaptations for asymmetric lookbook grid
- Whether to add subtle section dividers between homepage sections
- Animation budget for scroll-triggered reveals

## Deferred Ideas

None — discussion stayed within phase scope
