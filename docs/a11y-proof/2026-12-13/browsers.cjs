const { chromium, firefox, webkit } = require('playwright');
const { AxeBuilder } = (() => { try { return { AxeBuilder: require('@axe-core/playwright').default }; } catch { return {}; } })();
const BASE = 'http://127.0.0.1:3071';
const OUT = process.argv[2];
const pages = ['/', '/privacy', '/terms', '/accessibility'];
(async () => {
  let fail = 0;
  for (const [name, bt] of [['chromium', chromium], ['firefox', firefox], ['webkit', webkit]]) {
    const b = await bt.launch();
    for (const vp of [{ w: 1440, h: 900, tag: 'desktop' }, { w: 375, h: 812, tag: 'phone' }]) {
      for (const scheme of ['light', 'dark']) {
        const ctx = await b.newContext({ viewport: { width: vp.w, height: vp.h }, colorScheme: scheme });
        const page = await ctx.newPage();
        const errs = [];
        page.on('pageerror', e => errs.push(e.message));
        page.on('console', m => m.type() === 'error' && errs.push(m.text()));
        for (const p of pages) {
          const r = await page.goto(BASE + p, { waitUntil: 'networkidle' }); await page.waitForTimeout(1500);
          const ovf = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
          const broken = await page.evaluate(() => [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src));
          let axeN = 'skip';
          if (AxeBuilder && name === 'chromium') {
            const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
            axeN = res.violations.length;
            if (axeN) { fail++; console.log('AXE', p, scheme, vp.tag, res.violations.map(v => v.id + ':' + v.nodes.length).join(',')); }
          }
          if (r.status() !== 200 || ovf || broken.length || errs.length) { fail++; console.log('FAIL', name, vp.tag, scheme, p, r.status(), { ovf, broken, errs }); }
          if (p === '/' && scheme === 'light' && (name === 'chromium' || vp.tag === 'phone')) await page.screenshot({ path: `${OUT}/${name}-${vp.tag}.png`, fullPage: false });
          errs.length = 0;
        }
        await ctx.close();
      }
    }
    await b.close();
    console.log('done', name);
  }
  const t = await (await fetch(BASE + '/')).text();
  console.log('marker', /Part of Orchard, a Barnraising program/.test(t), /Spring on the Hillside/.test(t), /Last checked/.test(t));
  console.log(fail ? `FAILURES ${fail}` : 'ALL PASS');
  process.exit(fail ? 1 : 0);
})();
