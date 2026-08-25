import { useState, useId } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'

/**
 * Keyboard-operable disclosure list. Uses real <button> elements with
 * aria-expanded/aria-controls rather than <details>, so the open/close
 * transition can be animated and still announce correctly.
 */
export default function Accordion({ items }) {
  const [open, setOpen] = useState(0)
  const baseId = useId()
  const reduceMotion = useReducedMotion()

  return (
    <div className="divide-y divide-hairline border-y border-hairline">
      {items.map((item, i) => {
        const isOpen = open === i
        const panelId = `${baseId}-panel-${i}`
        const buttonId = `${baseId}-button-${i}`

        return (
          <div key={item.q}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="tap-target flex w-full items-start justify-between gap-5 py-5 text-left transition-colors hover:text-accent sm:py-6"
              >
                <span className="text-[1.0625rem] font-semibold leading-snug sm:text-lg">
                  {item.q}
                </span>
                <Plus
                  aria-hidden="true"
                  className={`mt-0.5 h-5 w-5 shrink-0 text-accent transition-transform duration-300 ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                />
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-6 pr-8 leading-relaxed text-ink-soft">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
