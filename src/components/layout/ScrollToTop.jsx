import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Route changes start at the top. When the location carries a hash we scroll to
 * that section instead — this is what makes `<Link to="/#services">` work from a
 * case-study page without a full page reload. The rAF gives a lazily-loaded
 * route one frame to mount before we look for the target element.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const frame = requestAnimationFrame(() => {
        const el = document.querySelector(hash)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
      return () => cancelAnimationFrame(frame)
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}
