import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { projects, projectLabel, NAME_WORK } from '../../content/projects.js'
import { Section, SectionHeader } from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import Chip from '../ui/Chip.jsx'

export default function Work() {
  return (
    <Section id="work" className="border-t border-hairline bg-surface-1/30">
      <SectionHeader
        eyebrow="Proof"
        title="What I have already built, with real money moving through it."
        lead="Not side projects or tutorials. These are systems institutions and farmers depend on being correct — and below each one is the part that was mine."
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

                    {/* Capability leads — this is what a client is buying. */}
                    <h3 className="mt-5 text-[length:var(--text-h2)] font-bold tracking-tight">
                      {p.capability}
                    </h3>

                    {/* Product name is attribution: smaller, secondary, clearly a credit. */}
                    <p className="mt-2 font-mono text-[0.8125rem] text-ink-mute">
                      {p.role}
                      {NAME_WORK && (
                        <>
                          {' · '}
                          {p.title} at {p.employer}
                        </>
                      )}
                    </p>

                    <p className="mt-5 max-w-xl text-[length:var(--text-lead)] leading-relaxed text-ink-soft">
                      {p.summary}
                    </p>

                    {/* The part that stops this reading as a product page. */}
                    <div className="mt-6 rounded-xl border border-hairline bg-surface-1/60 p-5">
                      <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-mute">
                        My role
                      </p>
                      <ul className="mt-3 space-y-2">
                        {p.myRole.slice(0, 3).map((r) => (
                          <li key={r} className="flex items-start gap-2.5 text-sm text-ink-soft">
                            <span
                              aria-hidden="true"
                              className={`mt-[0.45rem] h-1 w-1 shrink-0 rounded-full ${
                                isWarm ? 'bg-warm' : 'bg-accent'
                              }`}
                            />
                            {r}
                          </li>
                        ))}
                      </ul>
                      {p.myRole.length > 3 && (
                        <p className="mt-3 font-mono text-[0.6875rem] text-ink-mute">
                          +{p.myRole.length - 3} more in the case study
                        </p>
                      )}
                    </div>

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

                  {/* Measured figures. Labelled as platform scale, not personal
                      output — these are team codebases and the copy says so. */}
                  <div className="self-start">
                    <p className="mb-3 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-mute">
                      Platform scale
                    </p>
                    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline">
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
                    <p className="mt-3 text-[0.75rem] leading-relaxed text-ink-mute">
                      Scale of the system, not a personal output claim.
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          )
        })}
      </div>

      <Reveal delay={0.1} className="mt-10">
        <p className="max-w-2xl text-sm text-ink-mute">
          Both platforms were built by engineering teams
          {NAME_WORK ? ` at ${projects[0].employer}` : ' at my employer'}; each case study states
          plainly which parts were mine. Systems are described in architecture and outcomes only —
          no screenshots, customer data or source code appear anywhere on this site, and that
          discretion would apply to your project too.
        </p>
      </Reveal>
    </Section>
  )
}
