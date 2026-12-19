// Site-wide content in one place, so copy changes don't mean hunting through components.

export const SITE = {
  name: 'Sarah Francis',
  tagline: 'Tech & automation for small businesses',
  email: 'hello@sarahfrancis.dev',
  linkedin: 'https://www.linkedin.com/in/sarah-kfrancis/',
  github: 'https://github.com/SarahKatherineFrancis',
}

export type NavItem = {
  label: string
  to: string
}

// Hash links (/#services) scroll to a section on the homepage; see ScrollToHash.
export const NAV_ITEMS: NavItem[] = [
  { label: 'Services', to: '/#services' },
  { label: 'Process', to: '/#process' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
]

export const CTA = {
  label: 'Book a free call →',
  to: '/#contact',
}
