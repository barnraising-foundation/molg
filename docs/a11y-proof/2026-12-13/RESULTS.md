# Accessibility and launch checks, orchard-reskin, 2026-12-13

Build: branch orchard-reskin rebased on main (740010f). Local static build served on 127.0.0.1:3071; preview https://orchard-reskin.molg.pages.dev.

- `browsers.cjs`: Chromium, Firefox, WebKit × 1440 and 375 × light and dark, all 4 pages: status 200, no sideways scroll, no broken images, no console errors; axe (WCAG 2.1 A/AA) 0 violations. ALL PASS.
- `sr-kbd.cjs` → `sr-keyboard.txt`: virtual screen reader (@guidepup/virtual-screen-reader, reads each page to "end of document"; reading of the home page in `sr-keyboard-home-reading.txt`), one h1 and no skipped heading levels, no unnamed or vague links; keyboard: first Tab is the skip link and it moves to #main, every Tab stop has a visible focus style, a name and is not hidden; reduced motion leaves no running animation; axe with WCAG 2.2 AA + best practice: 0 on all 5 pages (incl. 404), light and dark, 1440 and 375; reflow at 320 px, 200% zoom, phone landscape and WCAG text spacing in all three engines: no sideways scroll or clipped text. ALL PASS.
- `lighthouse.txt`: Lighthouse accessibility 100 on all 5 pages.
- `speed-preview.txt`: Lighthouse mobile on the preview, LCP 1.5–1.9 s, CLS ≤ 0.003.
- `redirects-preview.txt`: `node scripts/check-redirects.mjs <preview>`, all 9 old URLs as planned.
- `link-crawl-preview.txt`: `crawl.mjs <preview>`, no broken internal links, anchors, files or outside links.

Not done by a person: VoiceOver or NVDA (virtual screen reader only), real iPhone and Mac Safari (WebKit engine only).
Re-run: `NODE_PATH=<dir with playwright 1.65 + @axe-core/playwright> node browsers.cjs <shots-dir>` with the build served on :3071.
