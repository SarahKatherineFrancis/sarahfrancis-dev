import { BlueprintBand } from '../components/layout/BlueprintBand'
import { ButtonLink } from '../components/layout/ButtonLink'
import { Nav } from '../components/layout/Nav'
import { Section } from '../components/layout/Section'

export function NotFound() {
  return (
    <BlueprintBand className="min-h-screen">
      <Nav tone="blueprint" />
      <Section className="py-24">
        <p className="font-mono text-sm tracking-wider text-cobalt-100 uppercase">Error 404</p>
        <h1 className="mt-3 text-6xl font-extrabold tracking-tighter">
          Have you tried turning it off and on again?
        </h1>
        <p className="mt-6 text-xl text-cobalt-200">This page doesn't exist.</p>
        <ButtonLink to="/" className="mt-10">
          Back to the homepage
        </ButtonLink>
      </Section>
    </BlueprintBand>
  )
}
