import { Link } from 'react-router-dom'

const base =
  'tap-target inline-flex items-center justify-center gap-2 rounded-full font-semibold ' +
  'transition-all duration-200 ease-out select-none whitespace-nowrap'

const variants = {
  primary:
    'bg-accent text-void hover:bg-white hover:shadow-[0_0_32px_-6px_var(--color-accent-glow)] active:scale-[0.98]',
  ghost:
    'border border-hairline-strong text-ink hover:border-accent hover:text-accent hover:bg-accent-glow active:scale-[0.98]',
  subtle:
    'bg-surface-2 text-ink hover:bg-surface-3 border border-hairline active:scale-[0.98]',
  link: 'text-accent hover:text-white underline-offset-4 hover:underline px-0',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-[0.9375rem]',
  lg: 'px-7 py-3.5 text-base sm:px-8 sm:py-4',
}

/**
 * One button for every destination type: react-router link, anchor, or <button>.
 * External links get rel="noreferrer" automatically.
 */
export default function Button({
  children,
  href,
  to,
  variant = 'primary',
  size = 'md',
  external = false,
  className = '',
  ...props
}) {
  const cls = `${base} ${variants[variant]} ${variant === 'link' ? 'text-sm' : sizes[size]} ${className}`

  if (to) {
    return (
      <Link to={to} className={cls} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={cls} {...props}>
      {children}
    </button>
  )
}
