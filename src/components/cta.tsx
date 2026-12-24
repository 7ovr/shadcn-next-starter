import { MalhamMark } from '@/components/icons'
import { SectionDescription, SectionEyebrow, SectionTitle } from '@/components/section'
import { SectionActions } from '@/components/section-actions'
import { UpgradeScene } from '@/components/upgrade-scene'
import { cta } from '@/content/cta'

export function Cta() {
  return (
    <section
      id="start"
      aria-labelledby="start-title"
      className="px-4 pb-16 text-pretty sm:px-6 sm:pb-24"
    >
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border bg-card p-2 text-card-foreground lg:grid-cols-2">
        <div className="flex min-w-0 flex-col justify-center gap-5 px-5 py-8 sm:px-10 sm:py-14">
          <SectionEyebrow mark={<MalhamMark className="size-5 shrink-0 rounded-md" />}>
            {cta.eyebrow}
          </SectionEyebrow>
          <SectionTitle sectionId="start">
            {cta.title} <span className="scene-ink">{cta.titleEmphasis}</span>
          </SectionTitle>
          <SectionDescription>{cta.description}</SectionDescription>
          <div className="mt-3">
            <SectionActions prominent primary={cta.primaryAction} secondary={cta.secondaryAction} />
          </div>
        </div>
        <UpgradeScene />
      </div>
    </section>
  )
}
