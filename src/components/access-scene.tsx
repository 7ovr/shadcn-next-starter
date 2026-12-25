import { LockKeyholeIcon } from 'lucide-react'

import { ByrnessMark } from '@/components/icons'
import { PersonPhoto } from '@/components/person-photo'
import { Scene } from '@/components/scene'
import { type Person, people } from '@/content/people'
import { cn } from '@/lib/utils'

export function AccessScene() {
  return (
    <Scene className="sm:h-104 lg:h-full">
      <div className="relative w-90 rounded-2xl border bg-card scene-lift">
        <div className="grid grid-cols-3 items-center rounded-t-2xl border-b scene-tint px-4 py-3.5">
          <div className="flex flex-col items-start gap-2">
            <ByrnessMark className="size-10 rounded-xl" />
            <p className="font-heading text-base leading-5 font-semibold">
              Project
              <br />
              Access
            </p>
          </div>
          <Member person={people.grace} />
          <Member person={people.signe} />
        </div>
        <div className="grid grid-cols-3 items-center justify-items-center gap-y-2.5 px-4 pt-3.5 pb-6">
          <p className="justify-self-start font-medium">Project Board</p>
          <AccessSwitch on />
          <AccessSwitch on />
          <p className="justify-self-start font-medium">Internal Notes</p>
          <AccessSwitch on />
          <AccessSwitch changed />
          <p className="justify-self-start font-medium">Hourly Rates</p>
          <AccessSwitch on />
          <span className="flex h-7 items-center gap-1 rounded-lg border border-dashed px-2 text-xs font-medium whitespace-nowrap text-muted-foreground">
            <LockKeyholeIcon className="size-3.5" />
            Studio Only
          </span>
        </div>
        <span className="absolute -bottom-3.5 left-1/2 flex h-7 -translate-x-1/2 items-center gap-1.5 rounded-4xl border bg-card pr-3 pl-0.5 text-xs whitespace-nowrap text-muted-foreground shadow-xs">
          <PersonPhoto person={people.grace} className="size-6 rounded-full" />
          <span>
            Changed by <span className="font-semibold text-foreground">Grace</span>, Just Now
          </span>
        </span>
      </div>
    </Scene>
  )
}

function Member({ person }: { person: Person }) {
  return (
    <div className="flex flex-col items-center">
      <PersonPhoto person={person} className="size-12 rounded-full" />
      <span className="mt-1.5 font-semibold">{person.name.split(' ')[0]}</span>
      {/* text-muted-foreground is too faint on the tinted band. */}
      <span className="text-xs text-foreground/70">{person.role}</span>
    </div>
  )
}

function AccessSwitch({ on = false, changed = false }: { on?: boolean; changed?: boolean }) {
  return (
    <span
      className={cn(
        'flex h-6 w-11 rounded-4xl p-0.5',
        on ? 'justify-end bg-primary' : 'bg-muted-foreground/40',
        changed && 'ring-4 ring-primary/15',
      )}
    >
      <span
        className={cn(
          'size-5 rounded-4xl shadow-sm',
          on ? 'bg-primary-foreground' : 'bg-background',
        )}
      />
    </span>
  )
}
