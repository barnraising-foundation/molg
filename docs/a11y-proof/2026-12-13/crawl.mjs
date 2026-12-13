// Crawl a site from / : every internal link, anchor and asset must load; outside links are checked too. Usage: node crawl.mjs <base>
const base = process.argv[2].replace(/\/$/, '');
const seen = new Map(); const queue = ['/']; const external = new Set(); const anchors = [];
const pages = new Map();
while (queue.length) {
  const path = queue.shift(); if (seen.has(path)) continue;
  const res = await fetch(base + path, { redirect: 'follow' }); seen.set(path, res.status);
  const type = res.headers.get('content-type') || '';
  if (!type.includes('text/html')) continue;
  const html = await res.text(); pages.set(path, html);
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    let u = m[1].replace(/&amp;/g, '&');
    if (u.startsWith('mailto:') || u.startsWith('data:')) continue;
    if (u.startsWith('https://aiprogresstracker.com')) u = u.slice('https://aiprogresstracker.com'.length) || '/';
    if (/^https?:/.test(u)) { external.add(u); continue; }
    const url = new URL(u, base + path);
    if (url.hash) anchors.push([url.pathname, url.hash.slice(1), path]);
    if (!seen.has(url.pathname) && !url.pathname.startsWith('/cdn-cgi/')) queue.push(url.pathname);
  }
  for (const m of html.matchAll(/srcSet="([^"]+)"|srcset="([^"]+)"/gi)) for (const part of (m[1] || m[2]).split(',')) queue.push(new URL(part.trim().split(' ')[0], base + path).pathname);
}
let fail = 0;
for (const [p, s] of seen) if (s !== 200) { fail++; console.log('BROKEN internal', p, s); }
for (const [p, id, from] of anchors) { const h = pages.get(p); if (h && !new RegExp(`id="${id}"`).test(h)) { fail++; console.log('BROKEN anchor', p + '#' + id, 'from', from); } }
const extRes = [];
for (const u of external) {
  let s; try { const r = await fetch(u, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 link-check' } }); s = r.status; } catch (e) { s = 'ERR ' + e.cause?.code; }
  extRes.push([u, s]);
}
for (const [u, s] of extRes) if (s !== 200) console.log('outside', s, u);
console.log(`internal ${seen.size} ok=${[...seen.values()].filter(s => s === 200).length}, anchors ${anchors.length}, outside ${external.size} (non-200: ${extRes.filter(([, s]) => s !== 200).length})`);
console.log(fail ? `FAIL ${fail}` : 'internal links, anchors and files: all load');
process.exit(fail ? 1 : 0);
