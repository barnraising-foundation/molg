import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Accessibility — AI Progress Tracker',
  description: 'How accessibility is handled on the AI Progress Tracker and how to report a barrier.',
}

export default function AccessibilityPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 leading-relaxed">
      <h1 className="text-3xl font-bold mb-2">Accessibility</h1>
      <p className="text-[var(--muted)] mb-8">Last updated: November 22, 2026</p>

      <p className="mb-6">
        We want the AI Progress Tracker to work for everyone, including people who use screen
        readers, keyboard navigation or other assistive technology.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">What we aim for</h2>
      <p className="mb-6">
        We build toward the Web Content Accessibility Guidelines (WCAG) 2.1 at the AA level.
        That means readable contrast in light and dark modes, controls you can operate by
        keyboard, real text alternatives for images and a logical heading order.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Where it stands</h2>
      <p className="mb-6">
        The tracker is a small project, part of Orchard, a Barnraising program. Treat it as a
        work in progress rather than a certified result. The tracker&apos;s interactive filters
        get the most attention. If any control is hard to reach or use without a mouse, we want
        to know.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Found a barrier?</h2>
      <p className="mb-6">
        If something here is hard to use with assistive technology, we&apos;d like to hear about
        it. Write to{' '}
        <a className="underline" href="mailto:hello@aiprogresstracker.com">hello@aiprogresstracker.com</a>,
        tell us which page and what got in your way, and we&apos;ll fix what we can.
      </p>

      <p className="mt-10">
        <Link className="underline" href="/">← Back to the tracker</Link>
      </p>
    </main>
  )
}
