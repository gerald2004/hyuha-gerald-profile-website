export default function Chip({ children, tone = 'default', className = '' }) {
  const tones = {
    default: 'border-hairline bg-surface-2 text-ink-soft',
    accent: 'border-accent/30 bg-accent-glow text-accent',
    warm: 'border-warm/30 bg-warm-glow text-warm',
  }
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-[0.6875rem] leading-none tracking-wide ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
