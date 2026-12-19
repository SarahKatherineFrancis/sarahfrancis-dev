import type { ReactNode } from 'react'

type Props = {
  id?: string
  className?: string
  children: ReactNode
}

// Centres content at the site's max width with consistent side padding.
// Put background colours on a wrapper outside this, so they run edge to edge.
export function Section({ id, className = '', children }: Props) {
  return (
    <section id={id} className={`mx-auto w-full max-w-7xl scroll-mt-6 px-6 sm:px-8 ${className}`}>
      {children}
    </section>
  )
}
