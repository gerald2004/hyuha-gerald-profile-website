import { Link } from 'react-router-dom'
import { Linkedin, Twitter, Github, Mail, MapPin } from 'lucide-react'
import { profile } from '../../content/profile.js'
import { projects, projectLabel } from '../../content/projects.js'
import { Container } from '../ui/Section.jsx'
import { emailLink, cv } from '../../lib/links.js'

const icons = { linkedin: Linkedin, twitter: Twitter, github: Github }

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    /* pb-safe-cta clears the fixed mobile CTA bar so footer links stay tappable */
    <footer className="pb-safe-cta border-t border-hairline bg-void">
      <Container className="py-12 sm:py-14">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <Link to="/" className="flex items-center gap-2.5">
              {profile.headshot ? (
                <img
                  src={profile.headshot}
                  alt=""
                  width="32"
                  height="32"
                  loading="lazy"
                  className="h-8 w-8 rounded-full border border-accent/40 object-cover"
                />
              ) : (
                <span className="flex h-8 w-8 items-center justify-center rounded-md border border-accent/40 bg-accent-glow font-mono text-[0.6875rem] font-bold text-accent">
                  {profile.initials}
                </span>
              )}
              <span className="font-semibold tracking-tight">{profile.name}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-ink-mute">
              {profile.role} — {profile.specialism}. Building financial software that holds up
              under audit, from {profile.location}.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-ink-mute">
              <span className="flex items-center gap-1.5">
                <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                {profile.location}
              </span>
              <span>{profile.timezone}</span>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:gap-x-14">
            <div className="flex flex-col gap-2">
              <span className="mb-1 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink-mute">
                Site
              </span>
              <Link to="/#services" className="text-ink-soft transition-colors hover:text-accent">Services</Link>
              <Link to="/#work" className="text-ink-soft transition-colors hover:text-accent">Work</Link>
              <Link to="/#about" className="text-ink-soft transition-colors hover:text-accent">About</Link>
              <Link to="/#faq" className="text-ink-soft transition-colors hover:text-accent">FAQ</Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="mb-1 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink-mute">
                Work
              </span>
              {projects.map((p) => (
                <Link
                  key={p.slug}
                  to={`/work/${p.slug}`}
                  className="text-ink-soft transition-colors hover:text-accent"
                >
                  {projectLabel(p)}
                </Link>
              ))}
              <a href={emailLink()} className="text-ink-soft transition-colors hover:text-accent">
                Email
              </a>
              <a
                href={cv.href}
                {...(cv.download ? { download: true } : {})}
                className="text-ink-soft transition-colors hover:text-accent"
              >
                {cv.label}
              </a>
            </div>
          </nav>
        </div>

        <div className="mt-12 flex flex-col-reverse items-start gap-6 border-t border-hairline pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-ink-mute">
            © {year} {profile.name}. Built with React.
          </p>

          <ul className="flex items-center gap-2">
            {profile.socials.map((s) => {
              const Icon = icons[s.icon] ?? Mail
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="tap-target flex items-center justify-center rounded-lg border border-hairline text-ink-soft transition-colors hover:border-accent hover:text-accent"
                  >
                    <Icon aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
                  </a>
                </li>
              )
            })}
            <li>
              <a
                href={emailLink()}
                aria-label="Email"
                className="tap-target flex items-center justify-center rounded-lg border border-hairline text-ink-soft transition-colors hover:border-accent hover:text-accent"
              >
                <Mail aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
              </a>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  )
}
