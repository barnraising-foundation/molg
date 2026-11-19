import type { Metadata } from 'next'
import Link from 'next/link'
import localFont from 'next/font/local'
import predictions from '../data/predictions.json'
import summary from '../data/last-run-summary.json'
import { formatDate } from '../components/format'
import { LINKS, external } from '../components/links'
import ErrorReporting from '../components/ErrorReporting'
import './globals.css'

const figtree = localFont({
  src: './fonts/figtree.woff2',
  variable: '--font-figtree',
  weight: '400 800',
  display: 'swap',
})
const plexMono = localFont({
  src: './fonts/plex-mono.woff2',
  variable: '--font-plex-mono',
  weight: '500',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://aiprogresstracker.com'),
  title: 'Machines of Loving Grace Tracker: Dario Amodei\'s AI Predictions',
  description: 'Tracking progress toward the predictions in Dario Amodei\'s essay Machines of Loving Grace on how AI could transform the world for the better.',
  openGraph: {
    title: 'Machines of Loving Grace Tracker: Dario Amodei\'s AI Predictions',
    description: 'Tracking progress toward the predictions in Dario Amodei\'s essay Machines of Loving Grace on how AI could transform the world for the better.',
    url: 'https://aiprogresstracker.com',
    siteName: 'AI Progress Tracker',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Machines of Loving Grace — AI Progress Tracker',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@AIProgressTrkr',
    title: 'Machines of Loving Grace Tracker: Dario Amodei\'s AI Predictions',
    description: 'Tracking progress toward the predictions in Dario Amodei\'s essay Machines of Loving Grace on how AI could transform the world for the better.',
    images: ['/og.png'],
  },
  alternates: {
    canonical: 'https://aiprogresstracker.com',
  },
  robots: {
    index: true,
    follow: true,
  },
}

// The tracker's own seal: AP letters in lamp gold (a Barnraising tool seal).
function Seal({ size }: { size: number }) {
  return (
    <svg className="seal" viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="24" fill="var(--lamp)" />
      <circle cx="24" cy="24" r="20.5" fill="none" stroke="var(--on-lamp)" strokeWidth="1.2" opacity=".55" />
      <text x="24" y="30.6" textAnchor="middle" fontWeight="800" fontSize="17.5" letterSpacing="-.4" fill="var(--on-lamp)">AP</text>
    </svg>
  )
}

// Small Barnraising seal (under 48px), drawn in ink so it flips with the theme.
function BarnraisingSeal() {
  return (
    <svg viewBox="0 0 96 96" width="18" height="18" aria-hidden="true" focusable="false"><circle cx="48" cy="48" r="48" fill="var(--ink)" /><g transform="translate(48 48) scale(1.13) translate(-48 -50.5)"><g fill="none" stroke="var(--raised)" strokeWidth="6.4" strokeLinecap="round" strokeLinejoin="round"><path d="M30 73V46" /><path d="M66 73V46" /><path d="M21.5 46H74.5" /><path d="M25.5 46.5L48 26" /><path d="M70.5 46.5L48 26" /></g><rect x="39.5" y="56" width="17" height="19.5" rx="1" fill="var(--raised)" /></g></svg>
  )
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${figtree.variable} ${plexMono.variable}`}>
      <body>
        <ErrorReporting />
        <a className="skip" href="#main">Skip to content</a>
        <header className="hd">
          <div className="wrap hd-in">
            <Link className="brand" href="/">
              <Seal size={44} />
              <span><b>AI Progress Tracker</b><small>Part of Orchard, a Barnraising program</small></span>
            </Link>
            <nav className="nav" aria-label="Primary">
              <Link href="/#how" className="opt">How scoring works</Link>
              <a href={LINKS.essay} {...external}>Read the essay</a>
            </nav>
          </div>
        </header>

        <div id="main">{children}</div>

        <footer className="ft">
          <div className="wrap">
            <div className="ft-grid">
              <div>
                <p className="name"><Seal size={32} />AI Progress Tracker</p>
                <p>An independent project tracking the predictions in Machines of Loving Grace. Not affiliated with Anthropic or Dario Amodei.</p>
              </div>
              <nav aria-labelledby="ft-tracker">
                <h2 id="ft-tracker">The tracker</h2>
                <ul>
                  <li><a href={LINKS.essay} {...external}>Read the essay</a></li>
                  <li><a href={LINKS.changeLog} {...external}>Full change log</a></li>
                  <li><a href={LINKS.github} {...external}>Source on GitHub</a></li>
                  <li><a href={LINKS.reddit} {...external}>Reddit community</a></li>
                </ul>
              </nav>
              <nav aria-labelledby="ft-site">
                <h2 id="ft-site">This site</h2>
                <ul>
                  <li><a href={LINKS.bluesky} {...external}>Bluesky</a></li>
                  <li><a href={LINKS.x} {...external}>X (Twitter)</a></li>
                  <li><Link href="/privacy">Privacy</Link></li>
                  <li><Link href="/terms">Terms</Link></li>
                  <li><Link href="/accessibility">Accessibility</Link></li>
                </ul>
              </nav>
            </div>
            <div className="ft-base">
              <p className="endorse"><a href="https://barnraising.foundation"><BarnraisingSeal />Part of Orchard, a Barnraising program</a></p>
              <p>Barnraising is a Pennsylvania nonprofit in formation.</p>
              <p>Painting: Charles Harold Davis, <a href="https://www.clevelandart.org/art/1938.132"><i>Spring on the Hillside</i></a>, c. 1920. The Cleveland Museum of Art, Bequest of Mrs. Henry A. Everett for the Dorothy Burnham Everett Memorial Collection, 1938.132. Open Access (CC0).</p>
              <p className="fine"><span>{`Scores updated ${formatDate(predictions.lastUpdated)} · Last checked ${formatDate(summary.generated_at.slice(0, 10))}`}</span><span>Code licensed GPL-3.0</span></p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
