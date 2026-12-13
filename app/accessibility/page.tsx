import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Accessibility — AI Progress Tracker',
  description: 'How accessibility is handled on the AI Progress Tracker and how to report a barrier.',
  alternates: { canonical: '/accessibility' },
}

export default function AccessibilityPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 leading-relaxed">
      <h1 className="text-3xl font-bold mb-2">Accessibility</h1>
      <p className="text-[var(--muted)] mb-8">Last updated: December 13, 2026</p>

      <p className="mb-6">
        We want the AI Progress Tracker to work for everyone, including people who use a screen
        reader, a keyboard or screen magnification.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">What we aim for</h2>
      <p className="mb-6">
        We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. That
        means enough text contrast in light and dark mode and a clear outline on whatever has
        keyboard focus. Pages should also work zoomed to 200% and on a phone.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">How we check</h2>
      <p className="mb-6">
        Before this design went live, we tested every page in three browsers, at desktop and
        phone widths, in light and dark mode. Every page passed axe, a tool that finds common
        accessibility problems, and scored 100 for accessibility in Lighthouse. We also tested
        the pages with screen-reader testing tools and with the keyboard alone.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Known problems</h2>
      <p className="mb-6">
        We don&apos;t know of any problems right now. When we find one, we&apos;ll list it here
        until it&apos;s fixed.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Tell us about a problem</h2>
      <p className="mb-6">
        If something here is hard to use with assistive technology, we&apos;d like to hear about
        it. Write to{' '}
        <a className="underline" href="mailto:hello@aiprogresstracker.com">hello@aiprogresstracker.com</a>,
        tell us which page and what got in your way, and we&apos;ll fix what we can.
      </p>

      <p className="mb-6">Last checked December 13, 2026. Next review by June 2027.</p>

      <p className="mt-10">
        <Link className="underline" href="/">← Back to the tracker</Link>
      </p>
    </main>
  )
}
