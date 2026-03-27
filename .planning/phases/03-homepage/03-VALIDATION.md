---
phase: 03
slug: homepage
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-27
---

# Phase 03 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Manual visual QA (no automated test framework — static HTML project) |
| **Config file** | None — static HTML project |
| **Quick run command** | `node node_modules/vite/bin/vite.js` (dev server + browser check) |
| **Full suite command** | `node node_modules/vite/bin/vite.js build && node node_modules/vite/bin/vite.js preview` |
| **Estimated runtime** | ~5 seconds (build) |

---

## Sampling Rate

- **After every task commit:** Run `node node_modules/vite/bin/vite.js` then browser visual check
- **After every plan wave:** Run `node node_modules/vite/bin/vite.js build && node node_modules/vite/bin/vite.js preview`
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 10 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 03-01-01 | 01 | 1 | HOME-01 | visual | Dev server: hero fills viewport, headline readable, CTA present | N/A | ⬜ pending |
| 03-01-02 | 01 | 1 | HOME-01 | visual | Scroll past hero: header background changes, CTA scrolls to #hc-collections | N/A | ⬜ pending |
| 03-02-01 | 02 | 1 | HOME-02 | visual | Desktop: 3-col grid; tablet: 2-col; mobile: 1-col of category cards | N/A | ⬜ pending |
| 03-02-02 | 02 | 1 | HOME-02 | visual | Hover over category cards: translateY(-4px) + gold shadow | N/A | ⬜ pending |
| 03-03-01 | 03 | 2 | HOME-03 | visual | Swiper carousel renders; prev/next arrows work; dots update on slide | N/A | ⬜ pending |
| 03-03-02 | 03 | 2 | HOME-03 | content | Each slide: quote text, salon owner name, "Salon Name, City, Province" | N/A | ⬜ pending |
| 03-04-01 | 04 | 2 | HOME-04 | visual | Desktop: asymmetric grid — large image + 2 smaller images | N/A | ⬜ pending |
| 03-04-02 | 04 | 2 | HOME-04 | visual | Hover lookbook images: caption overlay fades in | N/A | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

Existing infrastructure covers all phase requirements. No automated test framework required — the project is a static HTML/CSS prototype; all verification is visual in-browser.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Hero fills viewport with background and text overlay | HOME-01 | Visual layout check — no DOM assertion framework | Open dev server, verify hero is 100vh with headline, subline, CTA |
| Header transparent → solid transition over hero | HOME-01 | Requires scroll interaction | Scroll past hero height, observe header background change |
| Collection grid responsive columns | HOME-02 | Requires viewport resize | Resize: 3-col (>1024px), 2-col (768-1024px), 1-col (<768px) |
| Category card hover gold glow | HOME-02 | Requires mouse interaction | Hover each card: translateY(-4px) + gold box-shadow |
| Swiper carousel navigation | HOME-03 | Requires click/swipe interaction | Click prev/next arrows, verify slide changes; click dots |
| Testimonial content format | HOME-03 | Content inspection | Each slide: quote, name, salon name + location |
| Lookbook asymmetric layout | HOME-04 | Visual layout check | Desktop: 1 large image spanning 2 rows + 2 small images |
| Lookbook caption hover overlay | HOME-04 | Requires mouse interaction | Hover images: caption fades in with semi-transparent background |

---

## Validation Sign-Off

- [ ] All tasks have visual verification instructions
- [ ] Sampling continuity: every task has a browser check method
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 10s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
