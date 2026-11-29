import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { profile } from '../../content/profile.js'
import { bookingHref, bookingIsExternal } from '../../lib/links.js'

const links = [
  { label: 'Services', to: '/#services' },
  { label: 'Work', to: '/#work' },
  { label: 'Process', to: '/#process' },
  { label: 'About', to: '/#about' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on navigation, and lock body scroll while it's open.
  useEffect(() => setMenuOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-hairline bg-surface/85 backdrop-blur-xl'
          : 'border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:h-[4.5rem] sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          className="tap-target group flex items-center gap-2.5"
          aria-label={`${profile.name} — home`}
        >
          {profile.headshot ? (
            <img
              src={profile.headshot}
              alt=""
              width="32"
              height="32"
              className="h-8 w-8 rounded-full border border-accent/40 object-cover"
            />
          ) : (
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-accent/40 bg-accent-glow font-mono text-[0.6875rem] font-bold tracking-tight text-accent">
              {profile.initials}
            </span>
          )}
          <span className="text-[0.9375rem] font-semibold tracking-tight">{profile.name}</span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={bookingHref}
            {...(bookingIsExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="tap-target ml-3 inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-void transition-all hover:bg-white"
          >
            Book a call
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="tap-target -mr-2 flex items-center justify-center rounded-lg text-ink md:hidden"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-hairline bg-surface md:hidden"
          >
            <div className="flex flex-col px-5 py-3">
              {links.map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  onClick={() => setMenuOpen(false)}
                  className="tap-target flex items-center border-b border-hairline py-4 text-base font-medium text-ink-soft"
                >
                  {l.label}
                </Link>
              ))}
              <a
                href={bookingHref}
                {...(bookingIsExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                onClick={() => setMenuOpen(false)}
                className="tap-target mt-4 mb-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-accent px-6 py-3.5 text-base font-semibold text-void"
              >
                Book a call
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
