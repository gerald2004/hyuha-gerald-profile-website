import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ArrowDown, MapPin } from 'lucide-react'
import { profile, metrics, stack } from '../../content/profile.js'
import { Container } from '../ui/Section.jsx'
import Metric from '../ui/Metric.jsx'
import { bookingHref, bookingIsExternal } from '../../lib/links.js'

export default function Hero() {
  const reduceMotion = useReducedMotion()

  const rise = (delay) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
        }

  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-28">
      {/* Engineered backdrop: grid + a single accent bloom, both purely decorative */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid mask-radial absolute inset-0" />
        <div className="absolute left-1/2 top-[-14rem] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[120px]" />
        <div className="absolute right-[-8rem] top-[24rem] hidden h-[22rem] w-[22rem] rounded-full bg-warm/[0.05] blur-[110px] lg:block" />
      </div>

      <Container className="relative">
        {/* Availability pill — the first thing that says "you can hire me now" */}
        <motion.div {...rise(0)} className="flex">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface-1/70 px-3.5 py-1.5 backdrop-blur">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-pulse-slow absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-soft">
              {profile.availabilityNote}
            </span>
          </div>
        </motion.div>

        <motion.h1
          {...rise(0.08)}
          className="mt-7 max-w-[19ch] text-[length:var(--text-display)] font-extrabold leading-[1.02] tracking-[-0.03em]"
        >
          I build the banking systems{' '}
          <span className="relative whitespace-nowrap">
            <span className="text-gradient">institutions</span>
          </span>{' '}
          run their <span className="text-accent">money</span> through.
        </motion.h1>

        <motion.p
          {...rise(0.16)}
          className="mt-7 max-w-[62ch] text-[length:var(--text-lead)] leading-relaxed text-ink-soft"
        >
          I&apos;m {profile.name} — a senior full-stack engineer in {profile.location}. For{' '}
          {profile.yearsExperience} years I&apos;ve shipped production core-banking, SACCO and
          agri-supply-chain software: double-entry ledgers, loan books, USSD, mobile money, AML
          monitoring, and the regulatory reports auditors actually accept.
        </motion.p>

        <motion.div {...rise(0.24)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={bookingHref}
            {...(bookingIsExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="tap-target inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-base font-semibold text-void transition-all duration-200 hover:bg-white hover:shadow-[0_0_40px_-8px_var(--color-accent-glow)] active:scale-[0.98]"
          >
            Book a free 30-min call
            <ArrowUpRight aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
          </a>
          <a
            href="#work"
            className="tap-target inline-flex items-center justify-center gap-2 rounded-full border border-hairline-strong px-7 py-4 text-base font-semibold text-ink transition-all duration-200 hover:border-accent hover:text-accent active:scale-[0.98]"
          >
            See the work
            <ArrowDown aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
          </a>
        </motion.div>

        <motion.p
          {...rise(0.3)}
          className="mt-5 flex items-center gap-2 font-mono text-xs text-ink-mute"
        >
          <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
          {profile.location} · {profile.timezone} · Remote across East Africa &amp; beyond
        </motion.p>

        {/* Proof strip — measured figures, not adjectives */}
        <motion.div
          {...rise(0.38)}
          className="mt-16 grid grid-cols-2 gap-x-6 gap-y-9 border-t border-hairline pt-10 sm:mt-20 sm:grid-cols-4 sm:gap-8"
        >
          {metrics.map((m) => (
            <Metric key={m.label} {...m} />
          ))}
        </motion.div>
      </Container>

      {/* Technology marquee — duplicated once so the loop is seamless */}
      <div
        aria-hidden="true"
        className="relative mt-14 overflow-hidden border-y border-hairline bg-surface-1/40 py-3.5 sm:mt-16"
      >
        <div className="animate-marquee flex w-max items-center gap-8">
          {[...stack, ...stack].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="flex shrink-0 items-center gap-8 font-mono text-xs uppercase tracking-[0.16em] text-ink-mute"
            >
              {tech}
              <span className="h-1 w-1 rounded-full bg-accent/40" />
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-surface to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-surface to-transparent sm:w-24" />
      </div>
      <span className="sr-only">
        Technologies: {stack.join(', ')}.
      </span>
    </section>
  )
}
