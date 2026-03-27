---
phase: 2
slug: global-components
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-27
---

# Phase 2 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | None — static HTML/CSS/JS project, no JS test framework |
| **Config file** | none |
| **Quick run command** | `node node_modules/vite/bin/vite.js build` |
| **Full suite command** | Manual visual verification in browser at 375px / 768px / 1440px |
| **Estimated runtime** | ~5 seconds (build), manual verification varies |

---

## Sampling Rate

- **After every task commit:** Run `node node_modules/vite/bin/vite.js build` (build smoke test)
- **After every plan wave:** Build passes + open in browser, check at all 3 breakpoints
- **Before `/gsd:verify-work`:** All 4 NAV requirements visually verified
- **Max feedback latency:** 5 seconds (build)

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 02-01-01 | 01 | 1 | NAV-01 | manual + build | `node node_modules/vite/bin/vite.js build` | N/A — manual | ⬜ pending |
| 02-01-02 | 01 | 1 | NAV-02 | manual + build | `node node_modules/vite/bin/vite.js build` | N/A — manual | ⬜ pending |
| 02-01-03 | 01 | 1 | NAV-03 | manual + build | `node node_modules/vite/bin/vite.js build` | N/A — manual | ⬜ pending |
| 02-01-04 | 01 | 1 | NAV-04 | manual + build | `node node_modules/vite/bin/vite.js build` | N/A — manual | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `src/assets/images/placeholder-product.jpg` — required by product card snippet; create before implementing the card
- [ ] `src/sections/` — directory exists but empty; header.html and footer.html go here
- [ ] `src/snippets/` — directory exists but empty; product-card.html goes here

No test framework install needed — static project uses build-smoke + manual browser verification.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Header transparent at top, solid after scroll | NAV-01 | Visual transition timing and smoothness cannot be verified by build command | Open page, scroll down — header should transition from transparent to solid dark with no flicker |
| Responsive at 375px / 768px / 1440px | NAV-02 | Layout and overflow are visual properties | Open browser devtools, resize to each breakpoint — no horizontal scrollbar, usable layout |
| Footer with links, social icons, gold styling | NAV-03 | Visual styling and icon rendering are browser-visual | Scroll to bottom of any page — footer visible with correct links, icons, dark & gold theme |
| CTA visible while scrolling | NAV-04 | Sticky behavior is a visual test | Scroll through any page — "Get a Quote" button remains visible in header |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 5s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
