# Phase 2: Global Components - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-03-27
**Phase:** 02-global-components
**Areas discussed:** Navigation structure, Mobile menu behavior, "Get a Quote" CTA, Footer layout & content, Product card design

---

## Navigation Structure

### Logo Treatment

| Option | Description | Selected |
|--------|-------------|----------|
| Wordmark only | "HAIR & COMPOUNDS" in Playfair Display serif — clean, no image asset | ✓ |
| Logo image + wordmark | Brand logo icon next to the company name | |
| Logo image only | Just the brand mark/icon, no text | |

**User's choice:** Wordmark only
**Notes:** No logo asset needed, scales across breakpoints

### Nav Links

| Option | Description | Selected |
|--------|-------------|----------|
| Collections, About, Guides, Contact | Maps directly to Phases 3-6 page types | ✓ |
| Shop, Our Story, Education, Contact | More aspirational naming | |
| You decide | Claude picks labels | |

**User's choice:** Collections, About, Guides, Contact

### Scroll Transition

| Option | Description | Selected |
|--------|-------------|----------|
| Transparent → dark on scroll | Starts transparent over hero, transitions to solid on scroll | ✓ |
| Transparent → dark with blur | Same but adds backdrop-filter blur | |
| Always solid dark | No transparency effect | |

**User's choice:** Transparent → dark on scroll

### Dropdown Menus

| Option | Description | Selected |
|--------|-------------|----------|
| Simple link | Collections links directly to collection page | ✓ |
| Dropdown with collection types | Hover shows extension type dropdown | |
| You decide | Claude picks | |

**User's choice:** Simple link — no dropdowns

### Bottom Border

| Option | Description | Selected |
|--------|-------------|----------|
| Subtle gold accent line | 1px --color-accent-muted on bottom edge in solid state | ✓ |
| No border | Relies on background contrast alone | |
| You decide | Claude picks | |

**User's choice:** Subtle gold accent line

### Wordmark Home Link

| Option | Description | Selected |
|--------|-------------|----------|
| Yes | Standard convention — clicking wordmark returns to homepage | ✓ |
| You decide | Claude handles | |

**User's choice:** Yes

### Active Page State

| Option | Description | Selected |
|--------|-------------|----------|
| Gold underline accent | Active link gets gold underline | ✓ |
| Gold text color | Active link text turns gold | |
| You decide | Claude picks | |

**User's choice:** Gold underline accent

### Hover Effects

| Option | Description | Selected |
|--------|-------------|----------|
| Gold text on hover | Links shift to --color-accent with --transition-fast | ✓ |
| Underline reveal on hover | Gold underline slides in from left | |
| You decide | Claude picks | |

**User's choice:** Gold text on hover

### Visual Dividers

| Option | Description | Selected |
|--------|-------------|----------|
| Spacing only | Generous whitespace between wordmark and links | ✓ |
| Thin gold pipe divider | Vertical 1px gold line separator | |
| You decide | Claude picks | |

**User's choice:** Spacing only

### Nav Height

| Option | Description | Selected |
|--------|-------------|----------|
| Generous padding | --space-5 (20px) top/bottom | ✓ |
| Compact | --space-3 (12px) padding | |
| You decide | Claude picks | |

**User's choice:** Generous padding

### Drop Shadow

| Option | Description | Selected |
|--------|-------------|----------|
| Yes, subtle shadow | Soft box-shadow for depth when solid | ✓ |
| No shadow | Rely on gold border alone | |
| You decide | Claude picks | |

**User's choice:** Yes, subtle shadow

---

## Mobile Menu Behavior

### Menu Style

| Option | Description | Selected |
|--------|-------------|----------|
| Full-screen overlay | Menu takes over entire screen, centered links | ✓ |
| Slide-in drawer (right) | Panel slides in from right, ~80% width | |
| Drop-down panel | Menu drops down from header | |

**User's choice:** Full-screen overlay

### Breakpoint

| Option | Description | Selected |
|--------|-------------|----------|
| 768px / tablet | Desktop nav on tablets+, hamburger on phones | ✓ |
| 1024px | Hamburger on tablets too | |
| You decide | Claude picks | |

**User's choice:** 768px

### Open/Close Animation

| Option | Description | Selected |
|--------|-------------|----------|
| Fade in with staggered links | Overlay fades in 250ms, links stagger fade-up | ✓ |
| Instant appear | No animation | |
| You decide | Claude picks | |

**User's choice:** Fade in with staggered links

### Hamburger Animation

| Option | Description | Selected |
|--------|-------------|----------|
| Animated morph | Three bars morph into X smoothly | ✓ |
| Simple swap | Icon replaced with no animation | |
| You decide | Claude picks | |

**User's choice:** Animated morph

---

## "Get a Quote" CTA

### Placement

| Option | Description | Selected |
|--------|-------------|----------|
| In the header nav | Right-aligned button in sticky nav | ✓ |
| Floating bottom-right | Fixed-position floating button | |
| Both header + floating | Maximum visibility | |

**User's choice:** In the header nav

### Button Style

| Option | Description | Selected |
|--------|-------------|----------|
| Gold filled button | Solid gold bg with dark text | ✓ |
| Gold outline button | Transparent bg with gold border/text | |
| You decide | Claude picks | |

**User's choice:** Gold filled button

### Link Target

| Option | Description | Selected |
|--------|-------------|----------|
| Scrolls to contact/form section | Homepage: scroll to #contact; Others: navigate to contact page | ✓ |
| Opens a modal form | Lightbox with quote request form | |
| Links to Contact page always | Always navigates to contact page | |
| You decide | Claude picks | |

**User's choice:** Scrolls to contact/form section

---

## Footer Layout & Content

### Column Layout

| Option | Description | Selected |
|--------|-------------|----------|
| 4-column grid | Brand/tagline, Quick Links, Customer Care, Social & Contact | ✓ |
| 3-column grid | Brand, Navigation, Contact & Social | |
| Minimal single row | Copyright + key links + social in one row | |

**User's choice:** 4-column grid

### Social Platforms

| Option | Description | Selected |
|--------|-------------|----------|
| Instagram | Visual platform for hair extensions | ✓ |
| Facebook | Broad reach for B2B | ✓ |
| TikTok | Growing beauty content platform | ✓ |
| YouTube | Tutorial and demo videos | ✓ |

**User's choice:** All four platforms

### Newsletter Signup

| Option | Description | Selected |
|--------|-------------|----------|
| No newsletter signup | Aligns with luxury positioning; email capture out of scope | ✓ |
| Simple email input | Small email field with subscribe button | |
| You decide | Claude picks | |

**User's choice:** No newsletter signup

### Top Border

| Option | Description | Selected |
|--------|-------------|----------|
| Gold accent line | Mirrors header's gold bottom border | ✓ |
| No border | Different bg shade for separation | |
| You decide | Claude picks | |

**User's choice:** Gold accent line

---

## Product Card Design

### Card Information

| Option | Description | Selected |
|--------|-------------|----------|
| Product image | Main product photo | ✓ |
| Product name | Extension type name | ✓ |
| Price range | Wholesale price range | ✓ |
| Color swatches | Circular color dots | ✓ |

**User's choice:** All four elements

### Image Aspect Ratio

| Option | Description | Selected |
|--------|-------------|----------|
| 3:4 portrait | Tall crop, shows hair length | ✓ |
| 1:1 square | Instagram-style grid | |
| 4:5 portrait | Balanced compromise | |
| You decide | Claude picks | |

**User's choice:** 3:4 portrait

### Hover Effect

| Option | Description | Selected |
|--------|-------------|----------|
| Subtle lift + gold border glow | translateY -4px with gold shadow glow | ✓ |
| Image zoom on hover | Image scales 1.05x in container | |
| Both lift + image zoom | Combined effect | |
| You decide | Claude picks | |

**User's choice:** Subtle lift + gold border glow

### Card Background

| Option | Description | Selected |
|--------|-------------|----------|
| Elevated surface | --color-bg-elevated (#2a2925) | ✓ |
| Transparent / no card bg | Content on page background | |
| You decide | Claude picks | |

**User's choice:** Elevated surface

### Color Swatches

| Option | Description | Selected |
|--------|-------------|----------|
| Small circles with max 5 visible | 12px dots, "+N" overflow indicator | ✓ |
| Show all swatches | All colors visible, variable card height | |
| You decide | Claude picks | |

**User's choice:** Small circles with max 5 visible

### Card Click Behavior

| Option | Description | Selected |
|--------|-------------|----------|
| Links to product detail page | Entire card clickable, navigates to PDP | ✓ |
| No link yet | Static in mock | |
| You decide | Claude picks | |

**User's choice:** Links to product detail page

---

## Claude's Discretion

- Exact shadow values for header and card hover
- Hamburger icon dimensions and animation easing
- Footer column content distribution (Quick Links vs Customer Care)
- Card border-radius and internal padding
- Mobile menu link font size and spacing
- CTA button border-radius and padding

## Deferred Ideas

None — discussion stayed within phase scope
