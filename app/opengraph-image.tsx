// Social preview card, drawn at build time so the score always matches data/predictions.json.
// Mirrors the home page hero: the Davis painting, the score card over its lower edge, the AP seal.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import predictionsData from '../data/predictions.json';
import { headline } from '../components/copy';

export const dynamic = 'force-static';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

type Section = { predictions: { progress: number }[] };
const { lastUpdated: _, ...sections } = predictionsData as unknown as { lastUpdated: string } & Record<string, Section>;
const all = Object.values(sections).flatMap((s) => s.predictions);
const score = Math.round(all.reduce((sum, p) => sum + p.progress, 0) / all.length);

export const alt = `${score}% ${headline(all.length)} AI Progress Tracker, part of Orchard, a Barnraising program.`;

const INK = '#1b1f24';
const MUTED = '#5b6470';
const LAMP = '#7a5700';

export default async function Image() {
  const file = (p: string) => readFile(join(process.cwd(), 'app', p));
  const [painting, bold, semi] = await Promise.all([file('og-painting.jpg'), file('fonts/figtree-800.ttf'), file('fonts/figtree-600.ttf')]);

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#ffffff', fontFamily: 'Figtree', color: INK }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={`data:image/jpeg;base64,${painting.toString('base64')}`} width={1200} height={430} style={{ position: 'absolute', top: 0, left: 0 }} />

        <div style={{ position: 'absolute', left: 64, top: 150, width: 580, display: 'flex', flexDirection: 'column', background: '#ffffff', borderRadius: 24, padding: '34px 40px 38px', boxShadow: '0 14px 40px rgba(17, 20, 24, 0.22)' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', fontWeight: 800, fontSize: 168, lineHeight: 0.86, letterSpacing: '-0.05em' }}>
            {score}
            <span style={{ fontSize: 70, color: LAMP, letterSpacing: '-0.01em', marginLeft: 4 }}>%</span>
          </div>
          <div style={{ fontWeight: 800, fontSize: 40, lineHeight: 1.14, letterSpacing: '-0.02em', marginTop: 18 }}>{headline(all.length)}</div>
        </div>

        <div style={{ position: 'absolute', left: 684, right: 64, top: 462, display: 'flex', alignItems: 'center' }}>
          <div style={{ width: 84, height: 84, flexShrink: 0, borderRadius: 42, background: LAMP, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 72, height: 72, borderRadius: 36, border: '2px solid rgba(255,255,255,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontWeight: 800, fontSize: 31, letterSpacing: '-0.02em' }}>AP</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', marginLeft: 20 }}>
            <div style={{ fontWeight: 800, fontSize: 36, lineHeight: 1.1 }}>AI Progress Tracker</div>
            <div style={{ fontWeight: 600, fontSize: 20, lineHeight: 1.3, color: MUTED, marginTop: 6 }}>Part of Orchard, a Barnraising program</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Figtree', data: bold, weight: 800, style: 'normal' },
        { name: 'Figtree', data: semi, weight: 600, style: 'normal' },
      ],
    },
  );
}
