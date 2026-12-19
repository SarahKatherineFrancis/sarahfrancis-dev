import { BlueprintBand } from '../components/layout/BlueprintBand'
import { ButtonLink } from '../components/layout/ButtonLink'
import { Footer } from '../components/layout/Footer'
import { Nav } from '../components/layout/Nav'
import { Section } from '../components/layout/Section'
import { SITE } from '../content/site'

// Homepage skeleton. Each TODO below is a section to build on its own branch
// (feat/hero, feat/services, ...), following the final design on the canvas.
export function Home() {
  return (
    <>
      <BlueprintBand>
        <Nav tone="blueprint" />

        {/* TODO(feat/hero): headline, intro, buttons and the "Fig. 1" diagram */}
        <Section className="py-24">
          <p className="text-2xl font-medium text-cobalt-200">
            Have you tried turning it off and on again?
          </p>
          <h1 className="mt-3 text-6xl leading-[0.9] font-extrabold tracking-tighter sm:text-8xl">
            Less tech hassle.
            <br />
            More business.
          </h1>
        </Section>
      </BlueprintBand>

      {/* TODO(feat/services): four service cards, rendered from src/content/services.ts */}
      <Section id="services" className="py-24">
        <h2 className="border-t-2 border-ink pt-4 text-5xl font-extrabold tracking-tight">
          What I can do for you
        </h2>
      </Section>

      {/* TODO(feat/before-after): two-column before/after comparison */}

      {/* TODO(feat/process): Talk / Plan / Fixed rows on a light-blue background */}
      <div className="bg-cobalt-50">
        <Section id="process" className="py-24">
          <h2 className="border-t-2 border-ink pt-4 text-5xl font-extrabold tracking-tight">
            How it works
          </h2>
        </Section>
      </div>

      {/* TODO(feat/testimonial): client quote */}

      {/* TODO(feat/contact): closing CTA, later the contact form */}
      <BlueprintBand id="contact">
        <Section className="flex flex-wrap items-end justify-between gap-8 pt-24 pb-20">
          <h2 className="max-w-3xl text-5xl leading-[0.92] font-extrabold tracking-tighter sm:text-7xl">
            Still broken? Let's fix it properly.
          </h2>
          <ButtonLink to={`mailto:${SITE.email}`}>Email {SITE.email}</ButtonLink>
        </Section>
        <Footer tone="blueprint" />
      </BlueprintBand>
    </>
  )
}
