import { profile } from '../content/profile.js'

/** Prefilled WhatsApp deep link. Works in-app on mobile, WhatsApp Web on desktop. */
export const whatsappLink = (message = profile.whatsappMessage) =>
  `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(message)}`

/** mailto with a subject that makes the enquiry easy to spot in an inbox. */
export const emailLink = (subject = 'Project enquiry from your website', body = '') =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}` +
  (body ? `&body=${encodeURIComponent(body)}` : '')

/**
 * The primary "Book a call" destination.
 * Uses Calendly when configured; otherwise sends people to the contact section,
 * so the button is never dead.
 */
export const bookingHref = profile.calendly || '#contact'
export const bookingIsExternal = Boolean(profile.calendly)

/** Service-specific quote request — carries context into the first message. */
export const quoteLink = (serviceTitle) =>
  whatsappLink(
    `Hello Gerald, I found your website. I'd like a quote for: ${serviceTitle}.`,
  )
