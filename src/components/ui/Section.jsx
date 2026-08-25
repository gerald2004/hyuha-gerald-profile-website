import Reveal from './Reveal.jsx'

export function Container({ children, className = '', size = 'default' }) {
  const widths = {
    default: 'max-w-6xl',
    narrow: 'max-w-4xl',
    prose: 'max-w-3xl',
    wide: 'max-w-7xl',
  }
  return (
    <div className={`mx-auto w-full px-5 sm:px-6 lg:px-8 ${widths[size]} ${className}`}>
      {children}
    </div>
  )
}

/** Consistent vertical rhythm between sections — 96px mobile, 128px+ desktop. */
export function Section({ id, children, className = '', size = 'default' }) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 lg:py-32 ${className}`}>
      <Container size={size}>{children}</Container>
    </section>
  )
}

/** Monospace, accent-dotted label that opens every section. */
export function Eyebrow({ children, className = '' }) {
  return (
    <div
      className={`flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-accent ${className}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
      {children}
    </div>
  )
}

export function SectionHeader({ eyebrow, title, lead, align = 'left', className = '' }) {
  const centered = align === 'center'
  return (
    <Reveal className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      {eyebrow && <Eyebrow className={centered ? 'justify-center' : ''}>{eyebrow}</Eyebrow>}
      <h2 className="mt-5 text-[length:var(--text-h2)] text-ink">{title}</h2>
      {lead && <p className="mt-5 text-[length:var(--text-lead)] leading-relaxed text-ink-soft">{lead}</p>}
    </Reveal>
  )
}

export function Rule({ className = '' }) {
  return <div aria-hidden="true" className={`rule-fade ${className}`} />
}
