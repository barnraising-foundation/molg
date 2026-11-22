import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms — AI Progress Tracker',
  description: 'The common-sense terms for using the AI Progress Tracker.',
}

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 leading-relaxed">
      <h1 className="text-3xl font-bold mb-2">Terms</h1>
<<<<<<< HEAD
=======
      <p className="text-[var(--muted)] mb-8">Last updated: November 22, 2026</p>
>>>>>>> 1269bcc (Policy pages: we voice, Orchard program, hello@ contact, CC BY 4.0 text)

      <p className="mb-6">
        The AI Progress Tracker is a free, read-only project. A few common-sense notes.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">The content</h2>
      <p className="mb-6">
        This is an independent scorecard tracking the predictions in Dario Amodei&apos;s essay
        &ldquo;Machines of Loving Grace.&rdquo; It isn&apos;t affiliated with or endorsed by
        Anthropic or Dario Amodei. We assess progress as best we can from public sources, so
        treat it as informed opinion, not authoritative fact.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Using what is here</h2>
      <p className="mb-6">
        The tracker&apos;s text and scores are licensed under{' '}
        <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">Creative Commons Attribution 4.0</a>.
        You may copy and reuse them if you credit AI Progress Tracker, link to the license and
        say whether you changed anything. The code that runs the site is licensed separately,
        under the{' '}
        <a className="underline" href="https://www.gnu.org/licenses/gpl-3.0.html">GNU General Public License version 3</a>{' '}
        (GPL-3.0).
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">No warranty</h2>
      <p className="mb-6">
        The tracker is part of Orchard, a Barnraising program, and it&apos;s provided as is.
        Statuses and evidence can be incomplete or out of date, and links to other sites are
        their authors&apos; responsibility, not ours.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Contact</h2>
      <p className="mb-6">
        Write to{' '}
        <a className="underline" href="mailto:hello@aiprogresstracker.com">hello@aiprogresstracker.com</a>.
      </p>
    </main>
  )
}
