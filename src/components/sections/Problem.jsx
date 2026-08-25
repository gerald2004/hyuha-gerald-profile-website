import { AlertTriangle } from 'lucide-react'
import { problems } from '../../content/profile.js'
import { Section, SectionHeader } from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function Problem() {
  return (
    <Section id="problem" className="border-t border-hairline bg-surface-1/30">
      <SectionHeader
        eyebrow="The problem"
        title="Most financial institutions are running on software that is quietly costing them."
        lead="Not because anyone was careless — because the tools available were never built for how a SACCO or a microfinance institution actually operates."
      />

      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2">
        {problems.map((p, i) => (
          <Reveal
            key={p.title}
            delay={i * 0.07}
            className="group bg-surface p-7 transition-colors duration-300 hover:bg-surface-1 sm:p-9"
          >
            <AlertTriangle
              aria-hidden="true"
              className="h-5 w-5 text-warm transition-transform duration-300 group-hover:scale-110"
            />
            <h3 className="mt-5 text-[1.0625rem] font-semibold sm:text-lg">{p.title}</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">{p.body}</p>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1} className="mt-12">
        <p className="max-w-2xl text-[length:var(--text-lead)] leading-relaxed text-ink">
          <span className="text-accent">None of this is a technology problem.</span> It is a
          problem of software built by people who did not have to live with the consequences of
          getting money wrong. I have spent three years inside a system where they do.
        </p>
      </Reveal>
    </Section>
  )
}
