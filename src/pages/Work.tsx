import { Footer } from '../components/layout/Footer'
import { Nav } from '../components/layout/Nav'
import { Section } from '../components/layout/Section'
import { CaseStudy } from '../components/work/CaseStudy'
import { PipelineDiagram } from '../components/work/PipelineDiagram'

// Developer case studies. Kept dark (theme-dark) to set it apart from the client-facing pages.
export function Work() {
  return (
    <div className="theme-dark min-h-screen bg-ink text-paper">
      <Nav tone="dark" />

      <Section className="pt-20">
        <p className="font-mono text-xs tracking-[0.25em] text-accent uppercase">work</p>
        <h1 className="mt-4 font-heading text-4xl font-medium sm:text-5xl">Things I've built</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/75">
          Backend systems that hold up under real conditions: conflict-safe bookings, automated
          reminders, scheduling logic that actually runs on time.
        </p>
        <div className="mt-16">
          <PipelineDiagram />
        </div>
      </Section>

      <CaseStudy />

      <Footer tone="dark" />
    </div>
  )
}
