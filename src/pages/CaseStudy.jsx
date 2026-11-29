import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects, getProject, projectLabel, NAME_WORK } from '../content/projects.js'
import { profile } from '../content/profile.js'
import { useSeo } from '../hooks/useSeo.js'
import { Container, Eyebrow, Rule } from '../components/ui/Section.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Chip from '../components/ui/Chip.jsx'
import { bookingHref, bookingIsExternal } from '../lib/links.js'

export default function CaseStudy() {
  const { slug } = useParams()
  const project = getProject(slug)

  // Unknown slug → 404 route rather than a blank page.
  if (!project) return <Navigate to="/404" replace />

  const isWarm = project.accent === 'amber'
  const accentText = isWarm ? 'text-warm' : 'text-accent'
  const next = projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length]

  return (
    <article>
      <CaseStudySeo project={project} />

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className="relative overflow-hidden border-b border-hairline pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="bg-grid mask-radial absolute inset-0" />
          <div
            className={`absolute left-1/2 top-[-12rem] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full blur-[120px] ${
              isWarm ? 'bg-warm/[0.07]' : 'bg-accent/[0.07]'
            }`}
          />
        </div>

        <Container className="relative" size="narrow">
          <Link
            to="/#work"
            className="tap-target -ml-1 inline-flex items-center gap-2 text-sm font-medium text-ink-mute transition-colors hover:text-accent"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            All work
          </Link>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Chip tone={isWarm ? 'warm' : 'accent'}>{project.kicker}</Chip>
            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-mute">
              {project.period}
            </span>
            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-mute">
              {project.role}
            </span>
          </div>

          {/* Capability is the headline; the product name is a credit beneath it. */}
          <h1 className="mt-6 text-[length:var(--text-h1)]">{project.capability}</h1>
          {NAME_WORK && (
            <p className="mt-4 font-mono text-sm text-ink-mute">
              {project.title} · {project.employer}
            </p>
          )}

          <p className="mt-6 max-w-2xl text-[length:var(--text-lead)] leading-relaxed text-ink-soft">
            {project.summary}
          </p>

          {/* My role, stated up front rather than buried at the bottom. */}
          <div
            className={`mt-10 rounded-2xl border p-7 sm:p-8 ${
              isWarm ? 'border-warm/25 bg-warm-glow' : 'border-accent/25 bg-accent-glow'
            }`}
          >
            <Eyebrow>My role</Eyebrow>
            <ul className="mt-5 space-y-3">
              {project.myRole.map((r) => (
                <li key={r} className="flex items-start gap-3.5 leading-relaxed text-ink">
                  <span
                    aria-hidden="true"
                    className={`mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full ${
                      isWarm ? 'bg-warm' : 'bg-accent'
                    }`}
                  />
                  {r}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-hairline pt-4 text-sm leading-relaxed text-ink-mute">
              {project.teamNote}
            </p>
          </div>

          <p className="mt-12 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-mute">
            Platform scale
          </p>
          <div className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-4">
            {project.stats.map((s) => (
              <div key={s.label} className="bg-surface-1 px-5 py-6">
                <div className={`font-mono text-xl font-semibold leading-none sm:text-2xl ${accentText}`}>
                  {s.value}
                </div>
                <div className="mt-2 text-[0.8125rem] leading-snug text-ink-soft">{s.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </header>

      <Container size="narrow" className="py-16 sm:py-20">
        {/* ── Context ──────────────────────────────────────────────────────── */}
        <Reveal>
          <Eyebrow>Context</Eyebrow>
          <p className="mt-5 text-[length:var(--text-lead)] leading-relaxed text-ink">
            {project.context}
          </p>
        </Reveal>

        {/* ── The problem ──────────────────────────────────────────────────── */}
        <Reveal className="mt-16">
          <Eyebrow>The problem</Eyebrow>
          <ul className="mt-6 space-y-4">
            {project.problem.map((p) => (
              <li key={p} className="flex items-start gap-3.5 leading-relaxed text-ink-soft">
                <span
                  aria-hidden="true"
                  className={`mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full ${
                    isWarm ? 'bg-warm' : 'bg-accent'
                  }`}
                />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <Rule className="my-16" />

        {/* ── What I built ─────────────────────────────────────────────────── */}
        <Reveal>
          <Eyebrow>The platform</Eyebrow>
          <h2 className="mt-5 text-[length:var(--text-h2)]">The system, module by module</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-ink-soft">
            The full scope of what the platform does — so you can judge the kind of system I work
            in day to day. My own contribution is the list at the top of this page.
          </p>
        </Reveal>

        <div className="mt-10 space-y-px overflow-hidden rounded-2xl border border-hairline bg-hairline">
          {project.built.map((b, i) => (
            <Reveal key={b.title} delay={Math.min(i * 0.05, 0.25)} className="bg-surface p-7 sm:p-8">
              <div className="flex items-baseline gap-4">
                <span className={`font-mono text-sm font-semibold ${accentText} opacity-40`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-[1.0625rem] font-semibold sm:text-lg">{b.title}</h3>
              </div>
              <p className="mt-3 leading-relaxed text-ink-soft sm:pl-10">{b.body}</p>
            </Reveal>
          ))}
        </div>

        <Rule className="my-16" />

        {/* ── Hard parts ───────────────────────────────────────────────────── */}
        <Reveal>
          <Eyebrow>The hard parts</Eyebrow>
          <h2 className="mt-5 text-[length:var(--text-h2)]">
            Where the real engineering was
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-ink-soft">
            Any system looks simple in a feature list. These are the problems that decided whether
            it would hold up.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {project.challenges.map((c, i) => (
            <Reveal
              key={c.title}
              delay={i * 0.07}
              className="rounded-2xl border border-hairline bg-surface-1/50 p-7"
            >
              <h3 className="text-[1.0625rem] font-semibold leading-snug">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{c.body}</p>
            </Reveal>
          ))}
        </div>

        <Rule className="my-16" />

        {/* ── Stack, contribution, outcome ─────────────────────────────────── */}
        <div className="grid gap-12 sm:grid-cols-2 sm:gap-10">
          <Reveal>
            <Eyebrow>Stack</Eyebrow>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <Eyebrow>What this means for you</Eyebrow>
            <p className="mt-5 leading-relaxed text-ink-soft">{project.takeaway}</p>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mt-14">
          <div
            className={`rounded-2xl border p-8 sm:p-10 ${
              isWarm ? 'border-warm/25 bg-warm-glow' : 'border-accent/25 bg-accent-glow'
            }`}
          >
            <Eyebrow>Outcome</Eyebrow>
            <p className="mt-5 text-[length:var(--text-lead)] leading-relaxed text-ink">
              {project.outcome}
            </p>
          </div>
        </Reveal>

        {/* ── Next project ─────────────────────────────────────────────────── */}
        <Reveal delay={0.06} className="mt-16">
          <Link
            to={`/work/${next.slug}`}
            className="group flex items-center justify-between gap-6 rounded-2xl border border-hairline bg-surface-1/50 p-7 transition-colors hover:border-hairline-strong hover:bg-surface-1"
          >
            <span>
              <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-mute">
                Next case study
              </span>
              <span className="mt-2 block text-lg font-semibold">{next.capability}</span>
              <span className="mt-0.5 block text-sm text-ink-soft">
                {NAME_WORK ? next.title : next.kicker}
              </span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>

        {/* ── CTA ──────────────────────────────────────────────────────────── */}
        <Reveal delay={0.08} className="mt-10 text-center">
          <h2 className="text-[length:var(--text-h2)]">Need something like this built?</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-ink-soft">
            Tell me how your organisation runs today and where it breaks down. Thirty minutes, no
            cost, no obligation.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={bookingHref}
              {...(bookingIsExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="tap-target inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-void transition-all hover:bg-white"
            >
              Book a free call
              <ArrowUpRight aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
            </a>
            <Link
              to="/#services"
              className="tap-target inline-flex items-center justify-center rounded-full border border-hairline-strong px-7 py-3.5 font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              See all services
            </Link>
          </div>
        </Reveal>
      </Container>
    </article>
  )
}

function CaseStudySeo({ project }) {
  useSeo({
    title: `${projectLabel(project)} — case study | ${profile.name} (${profile.alternateName})`,
    description: project.summary,
    url: `${profile.siteUrl}/work/${project.slug}`,
  })
  return null
}
