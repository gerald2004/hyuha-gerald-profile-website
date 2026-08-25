import { MessageCircle, Calendar } from 'lucide-react'
import { profile } from '../../content/profile.js'
import { whatsappLink, bookingHref, bookingIsExternal } from '../../lib/links.js'

/**
 * Persistent bottom bar on phones only. Most visitors here arrive from a
 * WhatsApp link on a phone, so the contact action should never be more than
 * one thumb-reach away.
 */
export default function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-surface/92 px-4 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
      <div className="flex items-center gap-3 py-3">
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="tap-target flex flex-1 items-center justify-center gap-2 rounded-full border border-hairline-strong px-4 py-3 text-sm font-semibold text-ink"
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4 text-accent" />
          WhatsApp
        </a>
        <a
          href={bookingHref}
          {...(bookingIsExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="tap-target flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-semibold text-void"
        >
          <Calendar aria-hidden="true" className="h-4 w-4" />
          Book a call
        </a>
      </div>
      <span className="sr-only">{profile.availabilityNote}</span>
    </div>
  )
}
