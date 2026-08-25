import { useCountUp } from '../../hooks/useCountUp.js'

/** A single proof number. Every value shown is measured, never estimated. */
export default function Metric({ value, suffix = '', label, sub }) {
  const { ref, value: current } = useCountUp(value)

  return (
    <div ref={ref} className="text-center sm:text-left">
      <div className="font-mono text-[2rem] font-semibold leading-none tracking-tight text-ink sm:text-[2.5rem]">
        {current}
        <span className="text-accent">{suffix}</span>
      </div>
      <div className="mt-2.5 text-sm font-medium text-ink">{label}</div>
      {sub && <div className="mt-0.5 font-mono text-[0.6875rem] uppercase tracking-wider text-ink-mute">{sub}</div>}
    </div>
  )
}
