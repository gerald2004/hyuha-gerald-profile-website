import { Download, Briefcase } from 'lucide-react'
import { profile, about } from '../../content/profile.js'
import { Section, Eyebrow } from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import { cv } from '../../lib/links.js'

function Portrait() {
  if (profile.headshot) {
    return (
      <img
        src={profile.headshot}
        alt={`${profile.name}, ${profile.role}`}
        width="432"
        height="432"
        loading="lazy"
        decoding="async"
        className="aspect-square w-full rounded-2xl border border-hairline object-cover"
      />
    )
  }

  // Monogram fallback — ships well before a photo exists.
  return (
    <div
      role="img"
      aria-label={`${profile.name} monogram`}
      className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-2xl border border-hairline bg-surface-1"
    >
      <div aria-hidden="true" className="bg-grid-fine absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[-6rem] h-64 bg-accent/[0.09] blur-[90px]"
      />
      <span className="relative font-mono text-[6rem] font-bold leading-none tracking-tighter text-ink/90 sm:text-[7rem]">
        {profile.initials}
      </span>
      <span className="absolute bottom-6 left-0 right-0 text-center font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-ink-mute">
        {profile.location}
      </span>
    </div>
  )
}

export default function About() {
  return (
    <Section id="about" className="border-t border-hairline bg-surface-1/30">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.55fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <Portrait />

          <dl className="mt-7 divide-y divide-hairline border-y border-hairline">
            {about.facts.map((f) => (
              <div key={f.k} className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-mute">
                  {f.k}
                </dt>
                <dd className="text-right text-sm font-medium text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow>About</Eyebrow>
            <h2 className="mt-5 text-[length:var(--text-h2)]">
              Three years building software where being nearly right is the same as being wrong.
            </h2>
            <p className="mt-6 text-[length:var(--text-lead)] leading-relaxed text-ink">
              {about.lead}
            </p>
          </Reveal>

          <div className="mt-7 space-y-5">
            {about.body.map((para, i) => (
              <Reveal key={i} delay={0.05 + i * 0.05}>
                <p className="leading-relaxed text-ink-soft">{para}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={cv.href}
              {...(cv.download ? { download: true } : {})}
              className="tap-target inline-flex items-center justify-center gap-2 rounded-full border border-hairline-strong px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              {cv.label}
            </a>
            <span className="flex items-center gap-2 font-mono text-xs text-ink-mute">
              <Briefcase aria-hidden="true" className="h-3.5 w-3.5" />
              Also open to senior full-stack roles, remote or Uganda-based
            </span>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
