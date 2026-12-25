import { StripeMark } from '@/components/icons'
import { HouseScene, StarterScene, StudioScene } from '@/components/plan-scenes'
import { PricingPlans } from '@/components/pricing-plans'
import { Section, SectionDescription, SectionEyebrow, SectionTitle } from '@/components/section'
import { type PlanScene, plans, pricing } from '@/content/pricing'

const SCENES = {
  starter: StarterScene,
  studio: StudioScene,
  house: HouseScene,
} satisfies Record<PlanScene, React.ComponentType>

export function Pricing() {
  return (
    <Section id="pricing">
      <PricingPlans
        plans={plans.map((plan) => {
          const Drawing = SCENES[plan.scene]
          return { plan, drawing: <Drawing /> }
        })}
        heading={
          <div className="flex max-w-xl reveal flex-col gap-4">
            <SectionEyebrow mark={<StripeMark className="size-5 shrink-0" />}>
              {pricing.eyebrow}
            </SectionEyebrow>
            <SectionTitle sectionId="pricing">{pricing.title}</SectionTitle>
          </div>
        }
        description={<SectionDescription>{pricing.description}</SectionDescription>}
      />
    </Section>
  )
}
