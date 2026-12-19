import { Link } from 'react-router'
import { SITE } from '../../content/site'

type Tone = 'blueprint' | 'light' | 'dark'

const TONES: Record<Tone, string> = {
  blueprint: 'border-white text-white',
  light: 'border-ink text-subtle',
  dark: 'border-paper/30 text-paper/70',
}

export function Footer({ tone = 'blueprint' }: { tone?: Tone }) {
  const year = new Date().getFullYear()

  return (
    <footer className="mx-auto w-full max-w-7xl px-6 pb-10 sm:px-8">
      <div
        className={`flex flex-wrap justify-between gap-4 border-t-2 pt-5 font-mono text-[13px] uppercase ${TONES[tone]}`}
      >
        <span>
          © {year} {SITE.name}
        </span>
        <span className="flex flex-wrap gap-6">
          <a href={SITE.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
            LinkedIn
          </a>
          <a href={SITE.github} target="_blank" rel="noreferrer" className="hover:underline">
            GitHub
          </a>
          <Link to="/about" className="hover:underline">
            About
          </Link>
        </span>
      </div>
    </footer>
  )
}
