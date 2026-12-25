import {
  ArrowRightIcon,
  CaptionsIcon,
  CheckIcon,
  CircleCheckIcon,
  CoffeeIcon,
  FileTextIcon,
  FlaskConicalIcon,
  HistoryIcon,
  PlayIcon,
  SparklesIcon,
} from 'lucide-react'

import { ByrnessMark, MalhamMark } from '@/components/icons'
import { PersonPhoto } from '@/components/person-photo'
import { Scene, SceneCard, Waveform } from '@/components/scene'
import { Status } from '@/components/status'
import { type Person, people } from '@/content/people'
import { cn } from '@/lib/utils'

// All five drawings follow one project: Wylam builds the booking site of Byrness House.
const CALL = [4, 8, 14, 9, 18, 24, 16, 6, 9, 14, 6, 4, 10, 19, 23, 11, 7, 5, 12, 8, 4]

export function CallScene() {
  return (
    <Scene flush className="lg:h-full lg:min-h-96">
      <div className="flex w-90 flex-col">
        <div className="mr-5 flex items-center gap-3 rounded-xl border bg-card px-4 pt-3 pb-6 shadow-xs">
          <ByrnessMark className="size-8 rounded-lg" />
          <span className="font-heading text-base font-semibold">Byrness House</span>
          <Waveform levels={CALL} className="ml-auto h-6 w-20" />
          <span className="text-xs font-medium tabular-nums">48:16</span>
        </div>
        <SceneCard className="relative -mt-3 ml-4 px-5 py-4">
          <Status tone="info" className="items-center gap-2 font-heading text-base font-semibold">
            <SparklesIcon className="size-5" />
            Call Summary
          </Status>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-muted-foreground">
            <li>
              Booking opens on <Strong>February 3</Strong>.
            </li>
            <li>
              Guests pay a <Strong>20% deposit</Strong>.
            </li>
            <li>
              <Strong>Gift cards</Strong> follow in March.
            </li>
          </ul>
          <div className="mt-3 space-y-2 border-t pt-3">
            <Task title="Share Booking Flow" owner={people.ines} />
            <Task title="Connect Stripe" owner={people.milan} />
          </div>
        </SceneCard>
      </div>
    </Scene>
  )
}

function Strong({ children }: { children: React.ReactNode }) {
  return <span className="font-semibold text-card-foreground">{children}</span>
}

function Task({ title, owner }: { title: string; owner: Person }) {
  return (
    <div className="flex items-center gap-2">
      <span className="size-4 rounded-sm border border-muted-foreground" />
      <span className="flex-1 font-medium">{title}</span>
      <PersonPhoto person={owner} className="size-6 rounded-full" />
      <span className="w-24 text-xs font-medium">{owner.name}</span>
    </div>
  )
}

const HOURS = [
  { label: '9 AM', className: 'top-0' },
  { label: '10 AM', className: 'top-1/4' },
  { label: '11 AM', className: 'top-1/2' },
  { label: '12 PM', className: 'top-3/4' },
  { label: '1 PM', className: 'top-full' },
]

export function AgendaScene() {
  return (
    <Scene flush className="lg:h-96">
      <SceneCard className="w-86 px-5 pt-4 pb-6">
        <p className="font-heading text-xl leading-7 font-semibold tracking-tight">
          Thursday, January 14
        </p>
        <div className="relative mt-5 h-48 text-xs tabular-nums">
          {HOURS.map(({ label, className }) => (
            <div
              key={label}
              className={cn(
                'absolute inset-x-0 flex -translate-y-1/2 items-center gap-3 font-medium text-muted-foreground',
                className,
              )}
            >
              <span className="w-11 text-right">{label}</span>
              <span className="h-px flex-1 bg-border" />
            </div>
          ))}
          <div className="absolute inset-y-0 right-2 left-16 grid grid-rows-16 text-sm font-medium">
            <div className="row-span-3 flex items-center gap-2 rounded-lg border bg-card px-3">
              <FileTextIcon className="size-4 text-muted-foreground" />
              Fix Booking Form
            </div>
            <div className="row-span-7 row-start-5 grid rounded-lg bg-card">
              <Status
                soft
                edge
                tone="info"
                className="items-start justify-between rounded-lg px-3 py-2.5"
              >
                <span>
                  <span className="block font-semibold">Client Review</span>
                  <span className="mt-0.5 block text-xs text-card-foreground">
                    10:00 to 11:45 AM
                  </span>
                </span>
                <span className="flex -space-x-2">
                  {[people.grace, people.milan, people.signe].map((person) => (
                    <PersonPhoto
                      key={person.name}
                      person={person}
                      className="size-8 rounded-full ring-2 ring-card"
                    />
                  ))}
                </span>
              </Status>
            </div>
            <div className="row-span-3 row-start-14 flex items-center gap-2 rounded-lg border bg-card px-3">
              <CoffeeIcon className="size-4 text-muted-foreground" />
              Lunch Break
            </div>
          </div>
          <div className="absolute inset-x-0 top-5/8 flex -translate-y-1/2 items-center gap-3 scene-ink">
            <span className="w-11 rounded-4xl scene-tint py-0.5 text-center font-semibold">
              Now
            </span>
            <span className="relative h-0.5 flex-1 rounded-full bg-current">
              <span className="absolute top-1/2 left-0 size-2.5 -translate-1/2 rounded-full bg-current ring-4 ring-primary/15" />
            </span>
          </div>
        </div>
      </SceneCard>
    </Scene>
  )
}

export function ChangeScene() {
  return (
    <Scene flush>
      <div className="w-90">
        <SceneCard className="px-5 pt-4 pb-8">
          <div className="flex items-center gap-4 border-b pb-4">
            <div className="flex h-16 w-15 shrink-0 flex-col items-center justify-center rounded-xl border border-primary/25 bg-primary/5 scene-ink">
              <span className="font-heading text-2xl leading-6 font-bold tabular-nums">6</span>
              <span className="text-xs font-medium">Hours</span>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <ByrnessMark className="size-5 rounded-md" />
                Change Request
              </p>
              <p className="mt-1 font-heading text-xl font-semibold tracking-tight">
                Late Checkout Option
              </p>
            </div>
          </div>
          <div className="mt-4 space-y-3">
            <Comment person={people.signe}>Can guests ask for a late checkout?</Comment>
            <Comment person={people.milan}>Yes, 6 hours for $540. Shall we?</Comment>
          </div>
        </SceneCard>
        <SceneCard className="relative mx-auto -mt-4 flex w-fit -rotate-2 items-center gap-3 rounded-xl py-2 pr-2 pl-4 font-medium">
          <span className="text-muted-foreground">Requested</span>
          <ArrowRightIcon className="size-4 scene-ink" />
          <Status
            soft
            tone="success"
            className="items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold"
          >
            <CircleCheckIcon className="size-4" />
            Approved
          </Status>
        </SceneCard>
      </div>
    </Scene>
  )
}

function Comment({ person, children }: { person: Person; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <PersonPhoto person={person} className="size-10 rounded-full" />
      <div>
        <p className="font-semibold">{person.name}</p>
        <p className="text-muted-foreground">{children}</p>
      </div>
    </div>
  )
}

const VOICE_NOTE = [
  6, 10, 16, 8, 24, 32, 18, 40, 28, 12, 22, 10, 6, 12, 24, 34, 26, 38, 18, 24, 12, 6, 10, 22, 14,
  32, 46, 34, 20, 12, 22, 8, 6, 12, 18, 32, 20, 26, 14, 8, 6,
]

export function VoiceScene() {
  return (
    <Scene flush>
      <div className="w-88">
        <SceneCard className="px-5 pt-5 pb-10">
          <div className="flex items-center gap-2">
            <MalhamMark className="size-7 shrink-0 rounded-lg" />
            <p className="font-heading text-xl font-semibold tracking-tight">Transcripts</p>
            <span className="flex items-center gap-1 rounded-4xl bg-primary/10 px-2.5 py-1 text-xs font-semibold scene-ink">
              <FlaskConicalIcon className="size-4" />
              Beta
            </span>
            <span className="ml-auto flex h-7 w-12 items-center justify-end rounded-full bg-primary p-1">
              <span className="grid size-5 place-items-center rounded-full bg-primary-foreground text-primary">
                <CheckIcon className="size-3.5" />
              </span>
            </span>
          </div>
          <p className="mt-2 text-muted-foreground">
            Turn voice notes into <Strong>searchable text</Strong>.
          </p>
          <div className="mt-5 flex items-center gap-3 border-t pt-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10 scene-ink">
              <PlayIcon className="ml-0.5 size-5 fill-current" />
            </span>
            <Waveform levels={VOICE_NOTE} played={27} className="h-12 w-52" />
            <span className="text-xs font-medium tabular-nums">0:04</span>
          </div>
        </SceneCard>
        <SceneCard className="relative mx-3 -mt-5 flex -rotate-2 items-center gap-3 rounded-xl p-4">
          <CaptionsIcon className="size-7 shrink-0 scene-ink" />
          <p className="text-base leading-6">
            Please show the{' '}
            <span className="rounded-sm bg-primary/10 px-1 font-semibold">lake view</span> room
            first on the home page.
          </p>
        </SceneCard>
      </div>
    </Scene>
  )
}

export function RecordScene() {
  return (
    <Scene flush>
      <div className="relative w-88">
        <div className="absolute inset-0 translate-1.5 rounded-2xl border border-primary/15 scene-tint scene-lift" />
        <div className="relative rounded-2xl border bg-card px-5 shadow-xs">
          <div className="flex h-15 items-center gap-2.5 border-b">
            <MalhamMark className="size-7 rounded-lg" />
            <span className="font-heading text-lg font-semibold tracking-tight">Project Log</span>
            <span className="ml-auto flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <HistoryIcon className="size-4" />
              Kept For A Year
            </span>
          </div>
          <div className="divide-y">
            <LogEntry
              person={people.grace}
              field="Invoice"
              from="Draft"
              to="Sent"
              time="11:42 AM"
            />
            <LogEntry
              approved
              person={people.signe}
              field="Milestone"
              from="Sent"
              to="Approved"
              time="11:40 AM"
            />
            <LogEntry
              person={people.milan}
              field="Due Date"
              from="Feb 1"
              to="Feb 3"
              time="9:28 AM"
            />
          </div>
        </div>
      </div>
    </Scene>
  )
}

function LogEntry({
  person,
  field,
  from,
  to,
  time,
  approved = false,
}: {
  person: Person
  field: string
  from: string
  to: string
  time: string
  approved?: boolean
}) {
  return (
    <div className="flex h-17 items-center gap-3">
      <PersonPhoto person={person} className="size-10 rounded-full" />
      <div className="flex-1 space-y-1">
        <div className="flex items-center justify-between">
          <span className="font-semibold">{person.name}</span>
          <span className="text-xs text-muted-foreground tabular-nums">{time}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="w-15">{field}</span>
          <s className="w-9">{from}</s>
          <ArrowRightIcon className="size-3.5" />
          {approved ? (
            <Status tone="success" className="items-center gap-1 font-semibold">
              <CircleCheckIcon className="size-3.5" />
              {to}
            </Status>
          ) : (
            <span className="font-semibold scene-ink">{to}</span>
          )}
        </div>
      </div>
    </div>
  )
}
