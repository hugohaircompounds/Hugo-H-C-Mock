---
phase: 1
slug: foundation
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-26
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | None (no JS logic to test in Phase 1 — structural/visual validation) |
| **Config file** | None required |
| **Quick run command** | `npx vite build && echo "Build OK"` |
| **Full suite command** | `npx vite build && npx vite preview` (visual inspection) |
| **Estimated runtime** | ~5 seconds (build only) |

---

## Sampling Rate

- **After every task commit:** Run `npx vite build` (verifies no broken imports)
- **After every plan wave:** Run `npx vite build && npx vite preview` (verify visual rendering)
- **Before `/gsd:verify-work`:** Full suite must be green — all four FOUND requirements pass visual inspection
- **Max feedback latency:** 5 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 01-01-01 | 01 | 1 | FOUND-01 | grep | `grep -r "#[0-9a-fA-F]\{3,6\}" src/assets/css/ --include="*.css" --exclude="tokens.css"` (expect 0 results) | N/A | ⬜ pending |
| 01-01-02 | 01 | 1 | FOUND-02 | file existence | `ls src/sections src/snippets src/assets src/layout 2>&1` | N/A | ⬜ pending |
| 01-01-03 | 01 | 1 | FOUND-03 | grep | `grep -rE "^\s+\.[^h][^c]" src/assets/css/ --include="*.css"` (expect 0 outside tokens.css) | N/A | ⬜ pending |
| 01-01-04 | 01 | 1 | FOUND-04 | visual + build | `npx vite build` must succeed; verify font rendering in browser | N/A | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `package.json` does not yet exist — must be created in Wave 0 scaffold task
- [ ] `vite.config.js` does not yet exist — created in Wave 0
- [ ] No test files needed — Phase 1 validation is structural/visual

*Existing infrastructure covers all phase requirements via build verification and grep commands.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Headings render in Playfair Display serif | FOUND-04 | Font rendering requires visual browser check | Open index.html in browser, verify headings use serif typeface |
| Body text renders in DM Sans | FOUND-04 | Font rendering requires visual browser check | Open index.html in browser, verify body text uses sans-serif |
| No FOUT on page load | FOUND-04 | Flash of unstyled text is a visual timing issue | Hard refresh (Ctrl+Shift+R) in browser, observe no text style flash |
| Dark background and gold accents appear correct | FOUND-01 | Color correctness requires visual confirmation | Open any page, confirm dark `#1f1e1b` background and gold accent rendering |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 5s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
