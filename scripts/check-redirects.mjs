// Checks every old URL in docs/REDIRECTS.md against a base URL in one hop. Usage: node scripts/check-redirects.mjs https://aiprogresstracker.com
import { readFileSync } from 'node:fs';

const base = process.argv[2]?.replace(/\/$/, '');
if (!base) throw new Error('usage: node scripts/check-redirects.mjs <base-url>');
const rows = readFileSync(new URL('../docs/REDIRECTS.md', import.meta.url), 'utf8')
  .split('\n')
  .filter(l => l.startsWith('| /'))
  .map(l => l.split('|').map(c => c.trim()))
  .map(([, path, plan, status]) => ({ path, status: Number(status), to: plan.match(/moves to (\/\S*)/)?.[1] }));

let fail = 0;
for (const r of rows) {
  const res = await fetch(base + r.path, { redirect: 'manual' });
  const loc = res.headers.get('location');
  const dest = loc ? new URL(loc, base + r.path).pathname : null;
  let ok = res.status === r.status && (!r.to || dest === r.to);
  if (ok && r.to) ok = (await fetch(base + r.to, { redirect: 'manual' })).status === 200; // one hop: destination is final
  if (!ok) fail++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${r.path} -> ${res.status}${dest ? ' ' + dest : ''} (planned ${r.status}${r.to ? ' ' + r.to : ''})`);
}
console.log(fail ? `${fail} of ${rows.length} failed` : `all ${rows.length} old URLs as planned`);
process.exit(fail ? 1 : 0);
