import { process } from '../../content/profile.js'
import { Section, SectionHeader } from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function Process() {
  return (
    <Section id="process">
      <SectionHeader
        eyebrow="How I work"
        title="You will always know what is being built, what it costs, and where it stands."
        lead="The most common thing I hear about past developers is not that the code was bad — it is that the client stopped being able to see what was happening. This is how I prevent that."
      />

      <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline lg:grid-cols-2">
        {process.map((s, i) => (
          <Reveal
            key={s.step}
            delay={i * 0.07}
            as="li"
            className="relative bg-surface p-7 sm:p-9"
          >
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-2xl font-bold text-accent/25 sm:text-3xl">
                {s.step}
              </span>
              <div>
                <h3 className="text-[1.0625rem] font-semibold sm:text-lg">{s.title}</h3>
                <p className="mt-0.5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-mute">
                  {s.duration}
                </p>
              </div>
            </div>
            <p className="mt-4 leading-relaxed text-ink-soft">{s.body}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
