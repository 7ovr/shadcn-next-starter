import { CircleCheckIcon, MailIcon } from 'lucide-react'

import { WylamMark } from '@/components/icons'
import { PersonPhoto } from '@/components/person-photo'
import { Scene, SceneCard } from '@/components/scene'
import { Status } from '@/components/status'
import { type Person, people } from '@/content/people'

export function InviteScene() {
  return (
    <Scene className="sm:h-96 lg:h-full">
      <div className="w-86">
        <SceneCard className="px-5 pt-4 pb-10">
          <div className="flex items-center gap-3 border-b pb-4">
            <WylamMark className="size-11 rounded-xl" />
            <div>
              <p className="font-heading text-xl leading-6 font-semibold tracking-tight">Wylam</p>
              <p className="text-muted-foreground">wylam.example</p>
            </div>
          </div>
          <Member person={people.grace} />
          <Member person={people.milan} />
        </SceneCard>
        <SceneCard className="relative mx-1 -mt-8 translate-x-3 -rotate-2 px-4">
          <Member person={people.ines} pending />
        </SceneCard>
      </div>
    </Scene>
  )
}

function Member({ person, pending = false }: { person: Person; pending?: boolean }) {
  return (
    <div className="flex h-15 items-center gap-3">
      <PersonPhoto person={person} className="size-10 rounded-full" />
      <div>
        <p className="font-semibold">{person.name}</p>
        <p className="text-xs text-muted-foreground">{person.role}</p>
      </div>
      <span className="ml-auto text-xs font-semibold">
        <Status
          soft
          tone={pending ? 'info' : 'success'}
          className="items-center gap-1.5 rounded-4xl px-2.5 py-1.5"
        >
          {pending ? <MailIcon className="size-4" /> : <CircleCheckIcon className="size-4" />}
          {pending ? 'Invited' : 'Joined'}
        </Status>
      </span>
    </div>
  )
}
