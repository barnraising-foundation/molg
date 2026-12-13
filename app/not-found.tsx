import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page not found — AI Progress Tracker',
  description: 'There is no page at this address on the AI Progress Tracker.',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 leading-relaxed">
      <h1 className="text-3xl font-bold mb-6">Page not found</h1>
      <p className="mb-6">There&apos;s no page at this address.</p>
      <p>
        <Link className="underline" href="/">← Back to the tracker</Link>
      </p>
    </main>
  )
}
