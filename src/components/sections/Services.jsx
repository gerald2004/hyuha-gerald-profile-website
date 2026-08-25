import {
  Landmark, Smartphone, LayoutDashboard, ShieldCheck, Globe, ArrowUpRight,
} from 'lucide-react'
import { services } from '../../content/services.js'
import { Section, SectionHeader } from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import { quoteLink } from '../../lib/links.js'

const icons = {
  landmark: Landmark,
  smartphone: Smartphone,
  'layout-dashboard': LayoutDashboard,
  'shield-check': ShieldCheck,
  globe: Globe,
}

function ServiceCard({ service }) {
  const Icon = icons[service.icon]

  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-hairline bg-surface-1/50 p-7 transition-all duration-300 hover:border-hairline-strong hover:bg-surface-1 sm:p-9">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/[0.06] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent-glow">
          <Icon aria-hidden="true" className="h-5 w-5 text-accent" />
        </span>
      </div>

      <h3 className="relative mt-6 text-[length:var(--text-h3)] font-bold tracking-tight">
        {service.title}
      </h3>
      <p className="relative mt-2 font-mono text-[0.8125rem] leading-relaxed text-accent">
        {service.promise}
      </p>
      <p className="relative mt-4 leading-relaxed text-ink-soft">{service.body}</p>

      <ul className="relative mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {service.capabilities.map((c) => (
          <li key={c} className="flex items-start gap-2.5 text-sm text-ink-soft">
            <span
              aria-hidden="true"
              className="mt-[0.4rem] h-1 w-1 shrink-0 rounded-full bg-accent"
            />
            {c}
          </li>
        ))}
      </ul>

      <div className="relative mt-8 pt-1">
        <a
          href={quoteLink(service.title)}
          target="_blank"
          rel="noopener noreferrer"
          className="tap-target inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
        >
          Request a quote
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </article>
  )
}

export default function Services() {
  return (
    <Section id="services">
      <SectionHeader
        eyebrow="What I do"
        title="Systems that handle money, and the reporting that proves they did it right."
        lead="Five things I build. All of them shipped, all of them running with real users and real transactions behind them."
      />

      {/* 6-column grid: the two flagship services take half each, the rest a third. */}
      <div className="mt-14 grid gap-5 lg:grid-cols-6">
        {services.map((s, i) => (
          <Reveal
            key={s.id}
            delay={Math.min(i * 0.06, 0.24)}
            className={`flex ${s.featured ? 'lg:col-span-3' : 'lg:col-span-2'}`}
          >
            <ServiceCard service={s} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1} className="mt-10">
        <p className="text-sm text-ink-mute">
          Pricing is quoted per project after a discovery call — the scope of a single USSD module
          and a full core banking platform are not comparable, and neither should their price be.
        </p>
      </Reveal>
    </Section>
  )
}
