import { motion, useReducedMotion } from 'framer-motion'

/**
 * Scroll-triggered fade-and-rise. Fires once. Collapses to a plain div when the
 * user prefers reduced motion, so no transform ever runs.
 */
export default function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const reduceMotion = useReducedMotion()
  const MotionTag = motion[as] ?? motion.div

  if (reduceMotion) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  )
}
