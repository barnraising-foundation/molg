import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy — AI Progress Tracker',
  description: 'What the AI Progress Tracker collects (almost nothing).',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 leading-relaxed">
      <h1 className="text-3xl font-bold mb-2">Privacy</h1>
      <p className="text-[var(--muted)] mb-8">Last updated: December 13, 2026</p>

      <p className="mb-6">
        The AI Progress Tracker is a static site. It doesn&apos;t ask for your information, and
        there&apos;s nothing to sign up for here.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">What we collect</h2>
      <p className="mb-6">
        Almost nothing. There&apos;s no account, no newsletter and no contact form on this site.
        For traffic numbers we use Cloudflare Web Analytics. It counts visits in total,
        doesn&apos;t use cookies and doesn&apos;t build a profile of you. Our host, Cloudflare,
        also keeps standard server logs for security and performance.
      </p>
      <p className="mb-6">
        If a page breaks in your browser, the site sends a short JavaScript error report (what
        failed and which page, without the part of the address after a &ldquo;?&rdquo;) to an
        error tracker we run ourselves. It doesn&apos;t include your name, email, IP address or
        anything you typed.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Cookies</h2>
      <p className="mb-6">
        We set no cookies of our own. Cloudflare may set a short-lived security cookie.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Do Not Track and Global Privacy Control</h2>
      <p className="mb-6">
        We don&apos;t track you across other sites, and we don&apos;t sell or share your
        information, so we already do what these browser signals ask. Your browser doesn&apos;t
        need to send them, and nothing changes if it does.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">No ad networks</h2>
      <p className="mb-6">
        We don&apos;t run ads, and we don&apos;t sell or share data about visitors. There
        isn&apos;t any to sell.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Links out</h2>
      <p className="mb-6">
        The tracker links to source material: essays, news and reports. Those sites have their
        own privacy policies.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Seeing or changing your information</h2>
      <p className="mb-6">
        We hold nothing about you beyond the server logs and error reports described above. To
        ask what we hold, or to have it corrected or deleted, write to{' '}
        <a className="underline" href="mailto:hello@aiprogresstracker.com">hello@aiprogresstracker.com</a>.
        We&apos;ll answer within 45 days.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Changes to this page</h2>
      <p className="mb-6">
        When we change this page, we update the date at the top.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Contact</h2>
      <p className="mb-6">
        Questions? Write to{' '}
        <a className="underline" href="mailto:hello@aiprogresstracker.com">hello@aiprogresstracker.com</a>.
        Mail sent there is forwarded to Jordan Krueger.
      </p>
    </main>
  )
}
