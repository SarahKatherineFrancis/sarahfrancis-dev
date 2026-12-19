import { ButtonLink } from '../layout/ButtonLink'
import { Section } from '../layout/Section'

export function Hero() {
  return (
    <Section className="flex flex-wrap items-end gap-14 pt-16 pb-24">
      {/* Left column: text */}
      <div className="min-w-0 flex-[1_1_640px]">
        <p className="text-2xl font-medium text-cobalt-200">
          Have you tried turning it off and on again?
        </p>

        <h1 className="mt-3 text-6xl leading-[0.9] font-extrabold tracking-tighter sm:text-8xl">
          Less tech hassle.
          <br />
          More business.
        </h1>

        <p className="mt-8 max-w-xl text-xl font-medium">
          Still broken? I set up, fix and look after the tech your
          business runs on, from your website and email to the automations between them.
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink to="/#contact" variant="ink">
            Book a free 20-min call
          </ButtonLink>

          <ButtonLink to="/#services" variant="outline-light">
            What I do
          </ButtonLink>
        </div>
      </div>

      {/* Right column: Fig. 1 diagram */}
      {/* TODO */}
    </Section>
  )
}
