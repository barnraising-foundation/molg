// Virtual screen reader + keyboard + reflow + reduced-motion checks for P1. Usage: node sr-kbd.cjs <base> <outfile>
const fs = require('fs');
const { chromium, webkit, firefox } = require('playwright');
const AxeBuilder = require('@axe-core/playwright').default;
const SR = fs.readFileSync('/Users/jordankrueger/ClaudeCode/side-hustle/civic/barnraising/site/node_modules/@guidepup/virtual-screen-reader/lib/esm/index.browser.js', 'utf8');
const BASE = process.argv[2], OUT = process.argv[3];
const PAGES = ['/', '/privacy', '/terms', '/accessibility', '/404'];
const log = []; let fail = 0;
const bad = (m) => { fail++; log.push('FAIL ' + m); };

async function reader(page) {
  await page.route('**/__sr__.js', r => r.fulfill({ contentType: 'text/javascript', body: SR }));
  return page.evaluate(async () => {
    const { virtual } = await import('/__sr__.js');
    await virtual.start({ container: document.body });
    for (let i = 0; i < 3000; i++) {
      await virtual.next();
      if ((await virtual.lastSpokenPhrase()) === 'end of document') break;
    }
    const all = (await virtual.spokenPhraseLog()).filter(l => !l.startsWith('<'));
    await virtual.stop();
    return all;
  });
}

async function keyboard(page, label) {
  const stops = [];
  for (let i = 0; i < 200; i++) {
    await page.keyboard.press('Tab');
    const info = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const visible = (parseFloat(cs.outlineWidth) > 0 && cs.outlineStyle !== 'none') || cs.boxShadow !== 'none';
      const hd = document.querySelector('header');
      const hb = hd && getComputedStyle(hd).position.match(/sticky|fixed/) ? hd.getBoundingClientRect().bottom : 0;
      const obscured = r.bottom <= hb || r.bottom < 0 || r.top > innerHeight;
      return { tag: el.tagName, name: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 50), visible, obscured, w: r.width, h: r.height, key: el.outerHTML.slice(0, 80) };
    });
    if (!info) break;
    if (stops.length && info.key === stops[0].key) break; // wrapped around
    stops.push(info);
  }
  if (!stops.length) bad(`${label}: no focus stops`);
  if (stops[0] && !/skip/i.test(stops[0].name)) bad(`${label}: first Tab is not the skip link (${stops[0].name})`);
  for (const s of stops) {
    if (!s.visible) bad(`${label}: no visible focus on ${s.tag} "${s.name}"`);
    if (s.obscured) bad(`${label}: focus obscured on ${s.tag} "${s.name}"`);
    if (!s.name) bad(`${label}: unnamed focus stop ${s.key}`);
  }
  return stops.length;
}

(async () => {
  // Screen reader + keyboard, Chromium, light and dark, desktop and phone.
  const b = await chromium.launch();
  for (const [w, h] of [[1440, 900], [375, 812]]) for (const scheme of ['light', 'dark']) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, colorScheme: scheme, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    for (const p of PAGES) {
      const label = `${p} ${w} ${scheme}`;
      await page.goto(BASE + p, { waitUntil: 'networkidle' });
      if (w === 1440 && scheme === 'light') {
        const spoken = await reader(page);
        if (spoken.at(-1) !== 'end of document') bad(`${label}: reader did not reach the end`);
        const h1 = await page.locator('h1').allInnerTexts();
        if (h1.length !== 1) bad(`${label}: ${h1.length} h1`);
        if (!spoken.some(l => l.includes(h1[0]?.trim().slice(0, 20)))) bad(`${label}: h1 not spoken`);
        const outline = await page.evaluate(() => [...document.querySelectorAll('h1,h2,h3,h4')].map(e => +e.tagName[1]));
        outline.forEach((lv, i) => { if (i && lv > outline[i - 1] + 1) bad(`${label}: heading level skips ${outline[i - 1]}->${lv}`); });
        const links = await page.evaluate(() => [...document.querySelectorAll('a,button')].map(a => ({ n: (a.getAttribute('aria-label') || a.innerText || '').trim(), h: a.getAttribute('href') })));
        const unnamed = links.filter(l => !l.n); if (unnamed.length) bad(`${label}: ${unnamed.length} unnamed links`);
        const vague = links.filter(l => /^(click here|read more|here|more)$/i.test(l.n)); if (vague.length) bad(`${label}: vague link text`);
        const byName = {}; links.forEach(l => { (byName[l.n] ||= new Set()).add(l.h); });
        Object.entries(byName).forEach(([n, hs]) => { if (hs.size > 1) log.push(`note ${label}: link "${n}" goes to ${[...hs].join(' , ')}`); });
        log.push(`${label}: reader ${spoken.length} phrases; outline ${outline.join('')}; ${links.length} links`);
        if (p === '/') fs.writeFileSync(OUT.replace(/\.txt$/, '-home-reading.txt'), spoken.join('\n'));
      }
      // skip link moves focus to main
      await page.goto(BASE + p, { waitUntil: 'networkidle' });
      const n = await keyboard(page, label);
      await page.goto(BASE + p, { waitUntil: 'networkidle' });
      await page.keyboard.press('Tab'); await page.keyboard.press('Enter');
      const hash = await page.evaluate(() => location.hash);
      if (hash !== '#main') bad(`${label}: skip link did not go to #main (${hash})`);
      // reduced motion: no running animations
      const anim = await page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running' && (a.effect?.getTiming().duration || 0) > 0).length);
      if (anim) bad(`${label}: ${anim} animations run with reduced motion`);
      // axe including WCAG 2.2 (target size)
      await page.waitForTimeout(200);
      const ax = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
      if (ax.violations.length) bad(`${label}: axe ${ax.violations.map(v => v.id + ':' + v.nodes.length).join(',')}`);
      log.push(`${label}: ${n} tab stops, axe ${ax.violations.length}`);
    }
    await ctx.close();
  }
  // Reflow at 320 px, 200% text (zoom via 720px viewport at deviceScaleFactor 2 ~ 1440 at 200%), and landscape phone.
  for (const [bt, bn] of [[chromium, 'chromium'], [webkit, 'webkit'], [firefox, 'firefox']]) {
    const br = bn === 'chromium' ? b : await bt.launch();
    for (const [w, h, tag] of [[320, 640, 'reflow-320'], [720, 450, 'zoom-200'], [812, 375, 'phone-landscape'], [1280, 800, 'text-spacing']]) {
      const ctx = await br.newContext({ viewport: { width: w, height: h } });
      const page = await ctx.newPage();
      for (const p of PAGES) {
        await page.goto(BASE + p, { waitUntil: 'networkidle' });
        if (tag === 'text-spacing') await page.addStyleTag({ content: '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }' });
        const r = await page.evaluate(() => {
          const over = document.documentElement.scrollWidth > innerWidth + 1;
          const clipped = [...document.querySelectorAll('p,h1,h2,h3,a,li,small,b,span')].filter(e => {
            const cs = getComputedStyle(e); return (cs.overflow === 'hidden' || cs.textOverflow === 'ellipsis') && e.scrollWidth > e.clientWidth + 1 && !e.closest('.sr-only') && !e.classList.contains('sr-only');
          }).map(e => e.tagName + ':' + e.textContent.trim().slice(0, 30));
          return { over, clipped };
        });
        if (r.over) bad(`${bn} ${tag} ${p}: sideways scroll`);
        if (r.clipped.length) bad(`${bn} ${tag} ${p}: clipped ${r.clipped.join(' | ')}`);
      }
      log.push(`${bn} ${tag}: checked ${PAGES.length} pages`);
      await ctx.close();
    }
    if (bn !== 'chromium') await br.close();
  }
  await b.close();
  log.push(fail ? `FAILURES ${fail}` : 'ALL PASS');
  fs.writeFileSync(OUT, log.join('\n') + '\n');
  console.log(log.filter(l => /FAIL|PASS|note/.test(l)).join('\n'));
  process.exit(fail ? 1 : 0);
})();
