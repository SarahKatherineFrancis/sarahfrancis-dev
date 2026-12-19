import { ButtonLink } from '../layout/ButtonLink'
import { Section } from '../layout/Section'

type DiagramStep = {
  label: string
  connector?: string
}

const STEPS: DiagramStep[] = [
  { label: 'Website', connector: 'enquiry' },
  { label: 'CRM', connector: 'follow-up' },
  { label: 'Email + booking' },
]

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
          Still broken? I set up, fix and look after the tech your business runs on, from your
          website and email to the automations between them.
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
      <figure className="min-w-[280px] flex-[0_1_360px] border-[1.5px] border-dashed border-cobalt-100 p-7 font-mono text-sm">
        <figcaption className="mb-3 text-xs text-cobalt-100">
          FIG. 1 — YOUR BUSINESS, WIRED UP
        </figcaption>

        {STEPS.map((step) => (
          <div key={step.label}>
            <div className="border-[1.5px] border-white px-4 py-3 uppercase">{step.label}</div>

            {step.connector && <p className="py-2 pl-5 text-cobalt-100">│ {step.connector}</p>}
          </div>
        ))}

        <p className="py-2 pl-5 text-cobalt-100" aria-hidden="true">
          │
        </p>
        <div className="bg-ink px-4 py-3 font-bold">NEW CUSTOMER ✓</div>
      </figure>
    </Section>
  )
}
