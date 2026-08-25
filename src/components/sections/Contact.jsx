import { MessageCircle, Mail, Calendar, ArrowUpRight, Download, Clock } from 'lucide-react'
import { profile } from '../../content/profile.js'
import { Container, Eyebrow } from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import { whatsappLink, emailLink, bookingHref, bookingIsExternal } from '../../lib/links.js'

function Channel({ icon: Icon, label, value, href, external, primary, note }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group tap-target flex items-center gap-4 rounded-xl border p-5 transition-all duration-200 ${
        primary
          ? 'border-accent/40 bg-accent-glow hover:border-accent hover:bg-accent/[0.16]'
          : 'border-hairline bg-surface-1/60 hover:border-hairline-strong hover:bg-surface-1'
      }`}
    >
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
          primary ? 'bg-accent text-void' : 'border border-hairline bg-surface-2 text-accent'
        }`}
      >
        <Icon aria-hidden="true" className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-ink">{label}</span>
        <span className="block truncate font-mono text-[0.75rem] text-ink-mute">{value}</span>
        {note && <span className="mt-0.5 block text-[0.75rem] text-warm">{note}</span>}
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className="h-4 w-4 shrink-0 text-ink-mute transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
      />
    </a>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden border-t border-hairline">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0 opacity-60" />
        <div className="absolute left-1/2 top-0 h-[26rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.08] blur-[130px]" />
      </div>

      <Container className="relative py-20 sm:py-28 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Reveal>
            <Eyebrow>Get in touch</Eyebrow>
            <h2 className="mt-5 max-w-[16ch] text-[length:var(--text-h1)]">
              Tell me what your institution is struggling with.
            </h2>
            <p className="mt-6 max-w-lg text-[length:var(--text-lead)] leading-relaxed text-ink-soft">
              Thirty minutes, no cost, no pitch. Describe how you operate today and where it hurts.
              You will leave the call with a clearer view of your options — including, sometimes,
              the option of not building anything at all.
            </p>

            <ul className="mt-8 space-y-2.5 text-sm text-ink-soft">
              {[
                'I reply within one working day',
                'No obligation, and no follow-up sales messages',
                'Happy to sign an NDA before you share anything sensitive',
                'English and Runyankole',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-8 flex items-center gap-2 font-mono text-xs text-ink-mute">
              <Clock aria-hidden="true" className="h-3.5 w-3.5" />
              {profile.location} · {profile.timezone}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-3">
            <Channel
              icon={Calendar}
              label="Book a free 30-minute call"
              value={profile.calendly ? 'Pick a time that suits you' : 'Message me and we’ll find a time'}
              href={bookingHref}
              external={bookingIsExternal}
              primary
            />
            <Channel
              icon={MessageCircle}
              label="WhatsApp"
              value={`+${profile.whatsapp}`}
              href={whatsappLink()}
              external
              note={
                profile.whatsappIsPlaceholder
                  ? 'Placeholder number — update profile.js before sharing'
                  : null
              }
            />
            <Channel
              icon={Mail}
              label="Email"
              value={profile.email}
              href={emailLink()}
            />
            <Channel
              icon={Download}
              label="Download CV"
              value="For recruiters and hiring managers"
              href={profile.cv}
            />

            <div className="mt-3 rounded-xl border border-hairline bg-surface-1/60 p-5">
              <p className="text-sm leading-relaxed text-ink-soft">
                <span className="font-semibold text-ink">Hiring rather than contracting?</span>{' '}
                I&apos;m also open to senior full-stack roles — remote, or based in Uganda. The CV
                above has the full history.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
