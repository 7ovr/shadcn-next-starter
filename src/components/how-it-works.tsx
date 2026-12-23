import { CircleCheckIcon } from 'lucide-react'

import { WylamMark } from '@/components/icons'
import { InviteScene } from '@/components/invite-scene'
import { Section, SectionEyebrow, SectionHeading } from '@/components/section'
import { Status } from '@/components/status'
import { howItWorks } from '@/content/how-it-works'
import { richText } from '@/lib/rich-text'

export function HowItWorks() {
  return (
    <Section id="how-it-works">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-10">
          <SectionHeading
            sectionId="how-it-works"
            eyebrow={
              <SectionEyebrow mark={<WylamMark className="size-5 shrink-0 rounded-md" />}>
                {howItWorks.eyebrow}
              </SectionEyebrow>
            }
            title={howItWorks.title}
            description={howItWorks.description}
          />
          <ol className="flex flex-col">
            {howItWorks.steps.map((step, index) => (
              <Step key={step.title} {...step} last={index === howItWorks.steps.length - 1} />
            ))}
          </ol>
        </div>
        <InviteScene />
      </div>
    </Section>
  )
}

// The rail joins the steps, and the last one is still open: sharing the board is where the work begins.
function Step({ title, description, last }: { title: string; description: string; last: boolean }) {
  return (
    <li className="group relative flex gap-4 pb-7 last:pb-0">
      <span
        aria-hidden="true"
        className="absolute top-8 bottom-1 left-3 w-px bg-border group-last:hidden"
      />
      <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center">
        {last ? (
          <span className="size-2.5 rounded-full bg-primary ring-4 ring-primary/15" />
        ) : (
          <Status tone="success">
            <CircleCheckIcon className="size-5" />
          </Status>
        )}
      </span>
      <div className="flex min-w-0 flex-col gap-1">
        <h3 className="font-heading font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{richText(description)}</p>
      </div>
    </li>
  )
}
