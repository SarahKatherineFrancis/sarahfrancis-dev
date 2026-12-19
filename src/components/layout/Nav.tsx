import { Link, NavLink } from 'react-router'
import { CTA, NAV_ITEMS, SITE } from '../../content/site'

type Tone = 'blueprint' | 'light' | 'dark'

// Colours for each background the nav can sit on.
const TONES: Record<Tone, { text: string; rule: string; label: string; cta: string }> = {
  blueprint: {
    text: 'text-white',
    rule: 'border-white',
    label: 'text-cobalt-100',
    cta: 'bg-ink text-white hover:bg-black',
  },
  light: {
    text: 'text-ink',
    rule: 'border-ink',
    label: 'text-subtle',
    cta: 'bg-cobalt text-white hover:bg-ink',
  },
  dark: {
    text: 'text-paper',
    rule: 'border-paper/30',
    label: 'text-paper/60',
    cta: 'bg-periwinkle text-ink hover:bg-white',
  },
}

export function Nav({ tone = 'blueprint' }: { tone?: Tone }) {
  const t = TONES[tone]

  return (
    <header className={`mx-auto w-full max-w-7xl px-6 pt-7 sm:px-8 ${t.text}`}>
      <div
        className={`flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b-2 pb-4 ${t.rule}`}
      >
        <div className="flex flex-wrap items-center gap-x-10 gap-y-1">
          <Link to="/" className="text-lg font-extrabold">
            {SITE.name}
          </Link>
          <span
            className={`hidden font-mono text-xs leading-snug tracking-wider uppercase md:block ${t.label}`}
          >
            Tech &amp; automation
            <br />
            for small businesses
          </span>
        </div>

        <nav aria-label="Main" className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `font-medium underline-offset-4 hover:underline ${
                  isActive && !item.to.includes('#') ? 'underline' : ''
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link to={CTA.to} className={`px-4 py-3 font-bold transition-colors ${t.cta}`}>
            {CTA.label}
          </Link>
        </nav>
      </div>
    </header>
  )
}
