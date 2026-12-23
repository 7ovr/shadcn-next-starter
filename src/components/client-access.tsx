import { CircleCheckIcon } from 'lucide-react'

import { AccessScene } from '@/components/access-scene'
import { ByrnessMark } from '@/components/icons'
import { Section, SectionEyebrow, SectionHeading } from '@/components/section'
import { SectionActions } from '@/components/section-actions'
import { Status } from '@/components/status'
import { clientAccess } from '@/content/client-access'

export function ClientAccess() {
  return (
    <Section id="client-access">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col items-start">
          <SectionHeading
            sectionId="client-access"
            eyebrow={
              <SectionEyebrow mark={<ByrnessMark className="size-5 shrink-0 rounded-md" />}>
                {clientAccess.eyebrow}
              </SectionEyebrow>
            }
            title={clientAccess.title}
            description={clientAccess.description}
          />
          <ul className="mt-8 flex flex-col gap-5">
            {clientAccess.points.map((point) => (
              <li key={point.title} className="flex items-start gap-3">
                <Status tone="success" className="mt-0.5">
                  <CircleCheckIcon aria-hidden="true" className="size-5" />
                </Status>
                <div className="flex flex-col gap-1">
                  <h3 className="font-heading font-semibold">{point.title}</h3>
                  <p className="text-sm text-muted-foreground">{point.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-10 w-full">
            <SectionActions
              primary={clientAccess.primaryAction}
              secondary={clientAccess.secondaryAction}
            />
          </div>
        </div>
        <AccessScene />
      </div>
    </Section>
  )
}
