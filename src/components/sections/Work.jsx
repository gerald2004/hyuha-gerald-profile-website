import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { projects } from '../../content/projects.js'
import { Section, SectionHeader } from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import Chip from '../ui/Chip.jsx'

export default function Work() {
  return (
    <Section id="work" className="border-t border-hairline bg-surface-1/30">
      <SectionHeader
        eyebrow="Selected work"
        title="Two production platforms, running with real money and real users."
        lead="Not side projects or tutorials — systems that institutions and farmers depend on being correct."
      />

      <div className="mt-14 flex flex-col gap-6">
        {projects.map((p, i) => {
          const isWarm = p.accent === 'amber'

          return (
            <Reveal key={p.slug} delay={i * 0.08}>
              <Link
                to={`/work/${p.slug}`}
                className="group relative block overflow-hidden rounded-2xl border border-hairline bg-surface transition-all duration-300 hover:border-hairline-strong"
              >
                <div
                  aria-hidden="true"
                  className={`bg-grid-fine pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-500 group-hover:opacity-70`}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full blur-[100px] transition-opacity duration-500 ${
                    isWarm ? 'bg-warm/[0.07]' : 'bg-accent/[0.07]'
                  }`}
                />

                <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:p-12">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Chip tone={isWarm ? 'warm' : 'accent'}>{p.kicker}</Chip>
                      <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-mute">
                        {p.period}
                      </span>
                    </div>

                    <h3 className="mt-5 text-[length:var(--text-h2)] font-bold tracking-tight">
                      {p.title}
                    </h3>
                    <p className="mt-1 font-mono text-[0.8125rem] text-ink-mute">{p.role}</p>

                    <p className="mt-5 max-w-xl text-[length:var(--text-lead)] leading-relaxed text-ink-soft">
                      {p.summary}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {p.stack.slice(0, 7).map((t) => (
                        <Chip key={t}>{t}</Chip>
                      ))}
                      {p.stack.length > 7 && (
                        <Chip>+{p.stack.length - 7} more</Chip>
                      )}
                    </div>

                    <span
                      className={`mt-8 inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
                        isWarm ? 'text-warm' : 'text-accent'
                      }`}
                    >
                      Read the case study
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </div>

                  {/* Measured figures, presented as a readout */}
                  <div className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-xl border border-hairline bg-hairline">
                    {p.stats.map((s) => (
                      <div key={s.label} className="bg-surface-1 px-5 py-6">
                        <div
                          className={`font-mono text-xl font-semibold leading-none sm:text-2xl ${
                            isWarm ? 'text-warm' : 'text-accent'
                          }`}
                        >
                          {s.value}
                        </div>
                        <div className="mt-2 text-[0.8125rem] leading-snug text-ink-soft">
                          {s.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            </Reveal>
          )
        })}
      </div>

      <Reveal delay={0.1} className="mt-10">
        <p className="max-w-2xl text-sm text-ink-mute">
          Client systems are described in architecture and outcomes only — no screenshots, customer
          data or source code appear anywhere on this site. That discretion applies to your project
          too.
        </p>
      </Reveal>
    </Section>
  )
}
