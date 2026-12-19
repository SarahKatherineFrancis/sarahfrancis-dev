import { BlueprintBand } from '../components/layout/BlueprintBand'
import { Footer } from '../components/layout/Footer'
import { Nav } from '../components/layout/Nav'
import { Section } from '../components/layout/Section'

// About page skeleton. Build the sections from the "Final · About" design.
export function About() {
  return (
    <>
      <BlueprintBand>
        <Nav tone="blueprint" />
        <Section className="py-20">
          <p className="font-mono text-sm tracking-wider text-cobalt-100 uppercase">About</p>
          <h1 className="mt-3 text-6xl leading-[0.92] font-extrabold tracking-tighter sm:text-8xl">
            Hi, I'm Sarah.
          </h1>
        </Section>
      </BlueprintBand>

      {/* TODO(feat/about): intro, timeline (from a data file), tools, projects */}

      <div className="pt-24">
        <Footer tone="light" />
      </div>
    </>
  )
}
