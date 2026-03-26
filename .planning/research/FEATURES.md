# Feature Landscape

**Domain:** Premium Wholesale Hair Extension E-Commerce
**Project:** Hair & Compounds Website Redesign
**Researched:** 2026-03-26
**Overall Confidence:** MEDIUM (competitive landscape verified via live sites + Shopify theme research; exact conversion impact from industry blogs only)

---

## Table Stakes

Features users (salon owners, stylists, resellers) expect. Missing = product feels incomplete or untrustworthy.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Hero banner with brand statement | Every premium brand site has a full-bleed hero; absence signals amateur design | Low | Dark full-bleed image, gold headline, single CTA |
| Product collection grid | Buyers need to see the full catalog at a glance; this is the primary browse surface | Low-Med | Grid with product card: image, name, price range |
| Product detail page | Can't buy without it; needs image gallery, variant selector, description, add-to-cart | Med | Variants = length + texture + color; mock cart state only |
| Color variant swatches on product cards | Hair extension buyers match shades before clicking; swatches reduce dead-end browsing | Med | Display as circular color dots on hover or always-visible |
| Length + texture filtering on collection page | Wholesale buyers filter by spec, not aesthetics; absent filters = abandoned browse | Med | Faceted sidebar or horizontal chip filters: Length, Type, Texture, Color |
| Sticky navigation | Scroll depth on luxury sites is high; users need persistent wayfinding | Low | Transparent on hero, solid dark on scroll |
| Mobile-responsive layout | Significant traffic from stylists browsing on phones | Low-Med | Bootstrap grid or CSS Grid/Flexbox; test at 375px, 768px, 1440px |
| High-quality product photography | Hair texture and color accuracy is the entire purchase decision; blurry photos = no trust | Low (design concern) | Horizontal scroll gallery on PDP; lightbox zoom |
| Testimonials / social proof section | Wholesale buyers are committing to inventory; they need validation from peers | Low | Star rating summary + 3-4 quote cards with buyer title/salon name |
| About / brand story page | Establishes legitimacy of wholesale supplier; absence raises quality questions | Low | Lab, production, sourcing story; not a generic "about us" |
| Contact / inquiry form | Wholesale buyers frequently have custom order questions before committing | Low | Email + form; not live chat required at this stage |
| Clear wholesale positioning | Salon buyers must immediately know this is a B2B supplier, not a consumer brand | Low | Tagline, hero copy, navigation labels |
| Footer with navigation links | Standard UX expectation; collections, guides, about, contact, social | Low | Dark footer, gold text links, social icons |

---

## Differentiators

Features that set Hair & Compounds apart from generic wholesalers. Not universally expected, but valued and trust-building for the salon professional audience.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Interactive color guide page | Stylists need to match client hair; a visual shade grid with level/tone labels reduces costly mis-orders | Med | Grid of color swatches organized by family (Ash, Natural, Warm, Blondes, Reds); static HTML/CSS is sufficient at mock stage |
| Texture guide page | Hair extension texture is hard to evaluate from photos alone; a dedicated comparison page with descriptions + macro imagery builds confidence | Med | Comparison table or visual cards: Silky, Wavy, Curly, Body Wave, etc. |
| Private label / custom design landing page | High-margin B2B upsell for salons wanting branded extensions; competitors advertise this but rarely explain it well | Med | Hero + step-by-step process + inquiry form; no dynamic backend needed |
| Lab / production showcase section | Differentiates from generic drop-shippers; "we make this ourselves" is a massive trust signal in wholesale | Med | Image-heavy section with captions: raw hair sourcing, processing, QC stages |
| Smooth scroll-triggered animations | The dark & gold aesthetic demands motion-rich presentation; static luxury sites feel dated | Med | GSAP ScrollTrigger for fade-in + slide-up on section entry; parallax on hero; subtle hover lift on product cards |
| Lookbook / editorial imagery section | Positions brand as premium, not just utilitarian; competitors like Bellami use this to aspirational effect | Med | Horizontal scroll or masonry grid of styled looks with product tags |
| Education content surface | "Extension Guides" navigation item signals expertise; salon buyers trust suppliers who teach them | Med | Static guide index page linking to content pages (Color Guide, Texture Guide, Install guides) |
| Video integration on product pages | 40+ product demo reels on competitor sites (Superior Hair) directly reduce return rates by showing real texture + installation | High | Out of scope for v1 static mock; flag for Shopify phase |
| Sticky "Get a Quote / Apply for Wholesale" CTA | Converts first-visit browsing stylists into leads; removes friction for bulk inquiry | Low | Floating button or persistent nav CTA; links to contact/inquiry form |
| Before/after gallery | Converts visitors emotionally; visual proof of transformation | Med | Lightbox gallery grid; requires client photography |

---

## Anti-Features

Features to deliberately NOT build in this phase (or ever, given the positioning).

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| Live chat widget | Adds visual noise, third-party script weight, and requires staffing; wholesale buyers prefer async communication | Simple contact form + email address displayed prominently |
| Loyalty points / rewards system | Consumer brand feature; doesn't map to wholesale buyers placing bulk orders | Wholesale pricing tiers communicated on a dedicated trade account page (Phase 2+) |
| Consumer-focused "quiz" or AR try-on | Designed for retail buyers choosing their own hair; wholesale buyers are professionals who know what they need | Color guide + texture guide serve the same knowledge need without gimmickry |
| Popup email capture with countdown timer | Cheap DTC tactic that signals low-end brand; directly contradicts luxury positioning | Newsletter signup in footer; opt-in on contact form |
| Excessive micro-animations (scroll-jacking, full-page transitions) | Degrades performance, triggers motion sensitivity, and reads as "trying too hard"; 60fps requirement in PROJECT.md | Use scroll-triggered fade/slide animations (GSAP ScrollTrigger) — purposeful, not theatrical |
| Drop-shipping / marketplace framing | Language like "find suppliers" or "compare prices" undermines the "we are the supplier" positioning | Position H&C as the authoritative source, not an intermediary |
| Customer review star ratings per product (dynamic) | Requires Shopify app + real data; mock phase should not fake ratings as real social proof | Testimonials section with named salon owners serves trust-building without fake metrics |
| Blog / content pages | Out of scope per PROJECT.md; adds significant content maintenance burden | Surface education content via static guide pages only (Color Guide, Texture Guide, etc.) |
| Multi-language / locale selector | Canadian locale deferred to Shopify integration phase | Note in nav comments where locale switcher will live; don't build the UI |

---

## Feature Dependencies

```
Color swatch display on product cards  →  Color variant data on products
Faceted filtering on collection page   →  Consistent product tagging structure
Scroll-triggered animations            →  GSAP (or equivalent) loaded in base layout
Color guide page                       →  Swatch visual assets (images or CSS swatches)
Texture guide page                     →  Macro texture photography
Private label landing page             →  Brand story / about page credibility (read first)
Lookbook section                       →  Editorial photography (separate shoot or sourced)
Video on PDP                           →  Shopify Liquid + video hosting (deferred to Phase 2)
Trade account / wholesale pricing UI   →  Shopify B2B features (deferred to Phase 2)
```

---

## MVP Recommendation

For the static mock (v1), prioritize features that:
1. Establish luxury brand credibility on first impression
2. Enable complete browse → product discovery → inquiry journey
3. Demonstrate Shopify-ready structure for future Liquid conversion

**Prioritize:**
1. Hero banner with scroll-triggered animation (gold + dark, strong brand statement)
2. Collection page with product grid + filter chips (Length, Type, Color)
3. Product detail page with image gallery, variant swatches, color/length selector
4. About / Our Story page with lab + production imagery
5. Color guide page (static swatch grid) — high differentiator, low complexity
6. Sticky nav + footer

**Defer to Phase 2+ (Shopify integration):**
- Video integration on product pages (requires hosting + Liquid)
- Trade account application + login (requires Shopify B2B)
- Dynamic product reviews (requires app)
- Lookbook with product tags (requires Shopify metafields)
- Multi-locale (Canadian)

**Defer to Phase 3+ (content production dependency):**
- Before/after gallery (requires professional photography)
- Texture guide with macro imagery (requires assets)

---

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Table stakes | HIGH | Verified across 4+ live competitor sites + Shopify theme feature sets |
| Differentiators | MEDIUM | Competitor sites confirm education + color tools; luxury scroll animations confirmed via GSAP community + design case studies |
| Anti-features | MEDIUM | Informed by B2B conversion research + direct conflict with PROJECT.md luxury positioning |
| Feature dependencies | HIGH | Technical dependencies are deterministic; content dependencies from site structure analysis |

---

## Sources

- Superior Hair Extensions live site — feature audit (superiorhairextensions.com)
- Hair & Compounds live pages — private label, color swatch product (haircompounds.com)
- Triss Shopify Theme feature documentation (inspireui.com)
- Shopify Enterprise: B2B Beauty wholesale commerce guide
- GSAP ScrollTrigger documentation and showcase (gsap.com)
- Turis.app: B2B e-commerce for hair & beauty supply industry — anti-pattern analysis
- Shopify Enterprise: Beauty e-commerce trends 2024
- Private Label Branding: luxury hair extension positioning strategy
- WebSearch: "wholesale hair extension B2B features trade accounts color guides 2025" (MEDIUM confidence — industry blog sources)
- WebSearch: "premium hair extension brand website differentiators luxury positioning 2025" (MEDIUM confidence)
