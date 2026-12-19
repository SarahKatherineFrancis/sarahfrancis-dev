import type { ReactNode } from 'react'

type Props = {
  id?: string
  className?: string
  children: ReactNode
}

// Full-width cobalt band with the blueprint grid (used for the hero and the closing CTA).
export function BlueprintBand({ id, className = '', children }: Props) {
  return (
    <div id={id} className={`bg-blueprint scroll-mt-0 text-white ${className}`}>
      {children}
    </div>
  )
}
