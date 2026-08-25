import { Link } from 'react-router-dom'
import { profile } from '../content/profile.js'
import { useSeo } from '../hooks/useSeo.js'
import { Container } from '../components/ui/Section.jsx'

export default function NotFound() {
  useSeo({
    title: `Page not found — ${profile.name}`,
    description: 'That page does not exist.',
  })

  return (
    <Container size="narrow" className="flex min-h-[70vh] flex-col justify-center py-24 text-center">
      <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent">Error 404</p>
      <h1 className="mt-5 text-[length:var(--text-h1)]">This page does not exist.</h1>
      <p className="mx-auto mt-5 max-w-md leading-relaxed text-ink-soft">
        The link may be out of date. Everything worth seeing is on the home page.
      </p>
      <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          to="/"
          className="tap-target inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 font-semibold text-void transition-colors hover:bg-white"
        >
          Back to home
        </Link>
        <Link
          to="/#work"
          className="tap-target inline-flex items-center justify-center rounded-full border border-hairline-strong px-7 py-3.5 font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
        >
          See the work
        </Link>
      </div>
    </Container>
  )
}
