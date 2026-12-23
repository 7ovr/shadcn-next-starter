import {
  AgendaScene,
  CallScene,
  ChangeScene,
  RecordScene,
  VoiceScene,
} from '@/components/feature-scenes'
import { LogoMark } from '@/components/icons'
import { Section, SectionEyebrow, SectionHeading } from '@/components/section'
import { type FeatureScene, features } from '@/content/features'
import { richText } from '@/lib/rich-text'
import { cn } from '@/lib/utils'

const SCENES = {
  call: CallScene,
  agenda: AgendaScene,
  change: ChangeScene,
  voice: VoiceScene,
  record: RecordScene,
} satisfies Record<FeatureScene, React.ComponentType>

export function Features() {
  return (
    <Section id="features">
      <SectionHeading
        sectionId="features"
        eyebrow={
          <SectionEyebrow mark={<LogoMark className="size-4 shrink-0 text-foreground" />}>
            {features.eyebrow}
          </SectionEyebrow>
        }
        title={features.title}
        description={features.description}
      />
      <div className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-3">
        {features.items.map((item, index) => (
          <FeatureTile key={item.scene} {...item} lead={index === 0} />
        ))}
      </div>
    </Section>
  )
}

// The leading tile puts its words beside the drawing on a wide screen; the rest keep them below.
function FeatureTile({
  scene,
  title,
  description,
  lead,
}: (typeof features.items)[number] & { lead: boolean }) {
  const Drawing = SCENES[scene]
  return (
    <article
      className={cn(
        'overflow-hidden rounded-3xl border bg-card',
        lead && 'md:col-span-2 lg:grid lg:grid-cols-5',
      )}
    >
      <div
        className={cn(
          'border-b',
          lead && 'lg:order-last lg:col-span-3 lg:grid lg:border-b-0 lg:border-l',
        )}
      >
        <Drawing />
      </div>
      <div
        className={cn(
          'flex flex-col gap-2 p-6',
          lead && 'lg:col-span-2 lg:justify-end lg:gap-3 lg:p-8',
        )}
      >
        <h3
          className={cn(
            'font-heading text-lg font-semibold tracking-tight',
            lead && 'text-balance lg:text-3xl',
          )}
        >
          {title}
        </h3>
        <p className={cn('text-sm text-muted-foreground', lead && 'lg:text-base')}>
          {richText(description)}
        </p>
      </div>
    </article>
  )
}
