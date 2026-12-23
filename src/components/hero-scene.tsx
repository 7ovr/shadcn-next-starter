import { CircleCheckIcon } from 'lucide-react'

import { ByrnessMark, WylamMark } from '@/components/icons'
import { PersonPhoto } from '@/components/person-photo'
import { SceneCard } from '@/components/scene'
import { Status } from '@/components/status'
import { people } from '@/content/people'
import { cn } from '@/lib/utils'

// Built, approved, reviewed and paid: four cards around the headline, two of them under the buttons on a narrow screen.
export function HeroScene() {
  return (
    <div
      aria-hidden="true"
      data-nosnippet
      className="pointer-events-none relative mt-10 h-40 w-full max-w-84 text-left text-sm text-card-foreground lining-nums xl:absolute xl:inset-0 xl:mt-0 xl:h-auto xl:w-auto xl:max-w-none"
    >
      <Floating
        className="top-0 left-0 drift-12 xl:top-2 xl:left-2"
        cardClassName="w-44 -rotate-4 p-4 xl:w-54"
      >
        <div className="flex items-center gap-2.5">
          <WylamMark className="size-8 shrink-0 rounded-lg" />
          <div className="leading-tight">
            <p className="font-heading font-semibold">Booking Site</p>
            <p className="text-xs text-muted-foreground">Milestone 2 of 3</p>
          </div>
        </div>
        <div className="mt-4 flex gap-1">
          <span className="h-1.5 flex-1 rounded-full bg-primary" />
          <span className="h-1.5 flex-1 rounded-full bg-primary" />
          <span className="h-1.5 flex-1 rounded-full bg-primary/15" />
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs font-medium">
          <PersonPhoto person={people.milan} className="size-6 rounded-full" />
          Milan Is Building
        </div>
      </Floating>

      <Floating
        className="left-10 drift-28 max-xl:hidden xl:top-68"
        cardClassName="w-56 rotate-3 p-4"
      >
        <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <ByrnessMark className="size-5 rounded-md" />
          Change Request
        </p>
        <p className="mt-2 font-heading text-base font-semibold tracking-tight">
          Late Checkout Option
        </p>
        <div className="mt-3 flex items-center justify-between border-t pt-3">
          <span className="font-semibold tabular-nums">$540</span>
          <Status
            soft
            tone="success"
            className="items-center gap-1 rounded-4xl px-2.5 py-1 text-xs font-semibold"
          >
            <CircleCheckIcon className="size-3.5" />
            Approved
          </Status>
        </div>
      </Floating>

      <Floating
        className="right-10 drift-20 max-xl:hidden xl:top-0"
        cardClassName="w-52 rotate-4 p-2"
      >
        <Status soft edge tone="info" className="w-full flex-col rounded-lg px-3 py-2.5">
          <span className="font-semibold">Client Review</span>
          <span className="mt-0.5 text-xs text-card-foreground tabular-nums">
            10:00 to 11:45 AM
          </span>
          <span className="mt-3 flex -space-x-2">
            {[people.grace, people.milan, people.signe].map((person) => (
              <PersonPhoto
                key={person.name}
                person={person}
                className="size-8 rounded-full ring-2 ring-card"
              />
            ))}
          </span>
        </Status>
      </Floating>

      <Floating
        className="top-6 right-0 drift-16 xl:top-64 xl:right-0"
        cardClassName="w-37 rotate-4 p-4 xl:w-54 xl:-rotate-3"
      >
        <p className="text-xs text-muted-foreground">Invoice 041</p>
        <p className="mt-1 font-heading text-xl font-semibold tracking-tight tabular-nums xl:text-2xl">
          $1,200.00
        </p>
        <div className="mt-3 border-t pt-3">
          <Status tone="success" className="items-center gap-1.5 text-xs font-semibold">
            <CircleCheckIcon className="size-4" />
            Paid January 14
          </Status>
        </div>
      </Floating>
    </div>
  )
}

// The outer box drifts with the scroll and the card inside it rises in once, so the two moves never fight.
function Floating({
  className,
  cardClassName,
  children,
}: {
  className: string
  cardClassName: string
  children: React.ReactNode
}) {
  return (
    <div className={cn('absolute', className)}>
      <div className="animate-rise-fade delay-300 motion-reduce:animate-none">
        <SceneCard className={cardClassName}>{children}</SceneCard>
      </div>
    </div>
  )
}
