import type { ReactNode } from 'react'
import { Link } from 'react-router'

type Variant = 'ink' | 'light' | 'outline-light' | 'outline-ink'

const VARIANTS: Record<Variant, string> = {
  ink: 'bg-ink text-white hover:bg-black',
  light: 'bg-white text-ink hover:bg-cobalt-50',
  'outline-light': 'border-2 border-white text-white hover:bg-white/10',
  'outline-ink': 'border-2 border-ink text-ink hover:bg-ink hover:text-white',
}

type Props = {
  to: string
  variant?: Variant
  className?: string
  children: ReactNode
}

// A link styled as a button. Internal paths use the router; external,
// mailto: and tel: links fall back to a plain <a>.
export function ButtonLink({ to, variant = 'ink', className = '', children }: Props) {
  const classes = [
    'inline-flex items-center justify-center px-7 py-4 font-bold transition-colors',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current',
    VARIANTS[variant],
    className,
  ].join(' ')

  const isExternal = /^(https?:|mailto:|tel:)/.test(to)

  if (isExternal) {
    return (
      <a href={to} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <Link to={to} className={classes}>
      {children}
    </Link>
  )
}
